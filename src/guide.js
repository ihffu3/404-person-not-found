// 各站的索引只从本站已开放的原页生成。时间栏使用站内原始日期，不替转载推算新日期。
(() => {
 'use strict';
 const names={forum:'主题索引',pic:'缩略图簿',home:'挨家敲门',press:'旧报合订本',dv:'放映室 · 带盒架',radio:'播出间 · 旧稿架',room:'开架原件'};
 const ranks={forum:['最后回复','最早开帖','只看版主置顶'],pic:['新片在前','从旧底片翻起','底片清单'],home:['最近有动静','只看小屋','相册与游艺'],press:['从新到旧','从旧到新'],dv:['新带在前','老带在前'],radio:['新稿在前','老稿在前','按一天的时间'],room:['原件从新到旧','原件从旧到新','附有全文']};
 const sticky=new Set(['rules','migrate','photo','seek']);
 const cover=Q.covers={
  now:()=>pic(),old:()=>pic(true),l62:()=>print('l62'),ledger:()=>print('ledger'),help:()=>print('help'),
  stlPair:()=>small('data-stl="out"',300,128),stlTag:()=>print('tag'),
  rodMat:()=>small('data-rod-mat',296,94),labSheet:()=>small('data-lab-claw="1"',72,72),labMap:()=>print('lab'),
  plummenu:()=>print('plum'),plumwalk:()=>small('data-plum-art="street"',330,136),
  sgnAlbum:()=>small('data-sgn="lamp"',88,31),capStrip:()=>small('data-cap-print="2"',256,126),capSign:()=>small('data-cap-print="5"',256,126)
 };
 function small(attr,w,h){return '<canvas width="'+w+'" height="'+h+'" '+attr+' aria-hidden="true"></canvas>'}
 Q.coverCanvas=small;
 function print(id){return small('data-proofprint="'+id+'"',144,76)}
 function formBtn(name,val,title,active){
  return b('guide'+name,title,val,'g-tab','aria-pressed="'+!!active+'"')
 }
 function sites(p,mode){
  const v=here(),year=String(v.binder||''),list=[];
  for(const m of Object.values(P)){
   if(m.site!==p.id||m===p||m.hideList||!pageAllowed(m))continue;
   const person=Q.people[m.author];
   const home=person?.id===m.id?person:null, rows=m.rows.filter(pageAllowed);
   const receipt=p.id==='forum'&&Q.endingReply(m.id);
   if(receipt&&pageAllowed(receipt))rows.push(receipt);
   const last=rows[rows.length-1]||m, date=m.at.slice(0,10);
   list.push({p:m,home,rows,last,date,top:sticky.has(m.id)});
  }
  const years=[...new Set(list.map(x=>x.date.slice(0,4)))].sort().reverse();
  if(!years.includes(year))v.binder='';
  let shelf=list.filter(x=>(!v.binder||x.date.startsWith(year))&&(!v.unread||!hasRead(x.p.id)));
  const byDate=(x,y)=>y.p.at.localeCompare(x.p.at);
  shelf.sort(byDate);
  if(p.id==='forum'){
   if(mode===2)shelf=shelf.filter(x=>x.top);
   else if(!mode)shelf.sort((x,y)=>Number(y.top)-Number(x.top)||y.last.at.localeCompare(x.last.at));
   else shelf.reverse();
  }else if(p.id==='home'){
   if(mode)shelf=shelf.filter(x=>mode===1?!!x.home:!x.home);
   shelf.sort((x,y)=>y.last.at.localeCompare(x.last.at));
  }else if(p.id==='room'&&mode===2)shelf=shelf.filter(x=>x.p.detail);
  else if(p.id==='radio'&&mode===2)shelf.sort((x,y)=>x.p.at.slice(-5).localeCompare(y.p.at.slice(-5)));
  else if(mode===1)shelf.reverse();
  return {list,shelf,years};
 }
 function excerpt(p,num=32){
  const txt=(p.teaser||p.text).replace(/\s+/gu,' ').trim();
  return esc(txt.length<=num?txt:txt.slice(0,num).replace(/[，。！？、：]$/u,'')+'…')
 }
 function entry(id,label,cls='g-title',etc=''){
  return `<button type="button" data-go="${id}" class="${cls}" ${etc}>${label}</button>`;
 }
 function coverFor(p){
  const item=cover[p.id];
  return item?item():print('extra')
 }
 function row(id,x,mode,i){
  const {p:m,home,rows,last,date,top}=x;
  const title=esc(m.title),author=esc(m.author),by=esc(last.author),ico=icon(home?.ico||Q.people[m.author]?.ico||iconsBySite[id]);
  const anchor=last.endReply?' data-latest="'+last.id+'"':'';
  const lastLink=last===m?'':entry(last.endReply?m.id:last.id,`<time>${last.at.slice(0,10)}</time><span>${by} ›</span>`,'g-recent','aria-label="直达最后一楼，'+by+'，'+last.at+'"'+anchor);
  const newMark=!S.guest&&hasRead(m.id)?'<span class="g-eye">看过</span>':'';
  switch(id){
   case 'forum': return `<div class="g-row">
    ${entry(m.id,`<span class="g-board">${top?'<i>顶</i>':''}${esc(m.board||'本地茶馆')}</span><b>${title}</b>${newMark}<time class="g-origin" datetime="${date}">${date}</time><small>${excerpt(m,29)}</small>`)}
    <span class="g-number" aria-label="${rows.length} 条回帖">${rows.length}</span>
    <span class="g-owner">${who(m.author)?a(who(m.author),m.author):b('author',m.author,m.author,'jump')}<time>${date}</time></span>
    ${lastLink||'<span class="g-quiet">还没人回</span>'}</div>`;
   case 'pic': return entry(m.id,`${mode===2?'':`<span class="g-proof" aria-hidden="true">${coverFor(m)}</span>`}<b>${title}</b><small><time>${date}</time>　${author}</small>`,'g-photo');
   case 'home': return entry(m.id,`<span class="g-portrait" data-gskin="${esc(m.skin||'sea')}">${ico}</span><span><b>${home?author:title}</b>${newMark}<small>${home?esc(home.hobby):excerpt(m,22)}</small><span class="g-hours">${home?esc(home.online):author}</span></span>`,'g-door');
   case 'press': return entry(m.id,`<time>${date.replaceAll('-','.')}</time><b>${title}</b><span>${excerpt(m,34)}</span><small>${author}　${esc(m.board||'旧刊摘阅')}</small>`,'g-paper');
   case 'dv': return entry(m.id,`<span class="g-code">${String(i+1).padStart(2,'0')}<i>SP</i></span><span><b>${title}</b><span>${excerpt(m)}</span><small>${author}　<time>${date}</time>　${rows.length} 则留言</small></span>`,'g-tape');
   case 'radio': return entry(m.id,`<time>${m.at.slice(-5)}</time><span><b>${title}</b><time class="g-origin" datetime="${date}">${date}</time><small>${author}　${excerpt(m,20)}</small></span>`,'g-tune');
   case 'room': return entry(m.id,`<time>${date}</time><span><b>${title}</b><small>${excerpt(m,32)}</small></span><span>${author}</span>`,'g-file');
  }
 }
 function group(site,items,mode,offset){
  const list=items.map((x,i)=>row(site,x,mode,i+offset)).join('');
  switch(site){
   case 'forum':return '<div class="g-header"><b>主题</b><span>回帖</span><span>发帖人</span><span>最后一楼</span></div>'+list;
   case 'room':return '<div class="g-header"><b>原件日期</b><span>题名与摘要</span><span>登记人</span></div>'+list;
   case 'radio':return '<small class="g-clock">按发稿时间标记。播出时间见'+a('schedule','节目表')+'。</small>'+list;
   default:return list
  }
 }
 Q.portal=p=>{
  const id=p.id,v=here(),mode=Number.isInteger(v.guide)&&ranks[id][v.guide]?v.guide:0;
  const {shelf,years}=sites(p,mode);
  const cap=id==='home'||id==='pic'?12:15;
  const limit=Math.max(1,Math.ceil(shelf.length/cap)),index=Math.min(Math.max(0,Number(v.list)||0),limit-1);
  const cur=shelf.slice(index*cap,(index+1)*cap);
  const options=years.map(y=>`<option value="${y}" ${v.binder===y?'selected':''}>${y} 年</option>`).join('');
  const pager=limit<=1?'':`<div class="threadEnd">${index?b('guidePage','‹ 上一页',index-1):''}<span>${index+1} / ${limit}</span>${index<limit-1?b('guidePage','下一页 ›',index+1):''}</div>`;
  const stamp=id==='press'?'刊期':id==='home'?'开门年份':id==='forum'?'开帖年份':'原件年份';
  return `<section class="guide" aria-label="${names[id]}" tabindex="-1">
   <div class="g-tools"><strong>${names[id]}</strong>${id==='home'?b('guideDoor',Object.values(Q.people).some(h=>pageAllowed(P[h.id])&&!hasRead(h.id))?'敲一扇没去过的门':'随便敲一扇门','','tool'):''}${b('siteSearch','查本站',id)}</div>
   <div class="g-tabs">${ranks[id].map((t,i)=>formBtn('Mode',i,t,i===mode)).join('')}
   ${id!=='home'&&years.length>1?`<label>${stamp} <select class="g-year" aria-label="${stamp}"><option value="">全部</option>${options}</select></label>`:''}
   ${!S.guest?formBtn('New','','只看未读',v.unread):''}</div>
   <div class="g-list ${id==='pic'&&mode===2?'g-plain':''}">
   ${cur.length?group(id,cur,mode,index*cap):`<p class="g-empty">这一栏暂时空着。${b('guideReset','看全部')}</p>`}
   </div>${pager}</section>`;
 };
 function reloadList(focus){
  refresh();
  const g=paper.querySelector('.guide');if(!g)return;
  const target=g.querySelector(focus)||g;
  const options=target.closest('.qr-options');
  if(options)options.open=true;
  target.focus({preventScroll:true});
  g.scrollIntoView({block:'start'});
  target.scrollIntoView({block:'nearest',inline:'nearest'})
 }
 // 没有直接展示原图的纸本，缩略图画纸张与装订法。解题信息仅出现在原件上。
 function draw(c){
  const id=c.dataset.proofprint,{box,dot,line,poly,ctx}=art(c,144,76);
  const bg={ledger:'#778597',l62:'#765649',help:'#1a5274',lab:'#514778',tag:'#9c6a5b',plum:'#b76d55',extra:'#70658f'};
  box(0,0,144,76,bg[id]||bg.extra);
  for(let y=1;y<76;y+=5)box(0,y,144,1,'#ffffff14');
  if(id==='lab'){
   box(29,3,88,70,'#d6bf97');box(34,8,78,60,'#6c5063');box(37,11,72,54,'#dbf0e5');
   for(let x=44;x<108;x+=16)for(let y=17;y<=54;y+=17){
    box(x,y,9,9,'#41476d');box(x+1,y+1,7,5,'#72afc3');box(x-1,y+10,11,2,'#736182')
   }
   box(94,49,16,16,'#ffd48a');box(97,52,11,11,'#cd553f');return
  }
  if(id==='help'){
   box(28,10,91,61,'#102448');box(25,7,91,61,'#d5e5ec');box(27,9,87,9,'#21368c');
   box(105,10,7,7,'#fff');box(33,21,50,34,'#fff');box(34,22,48,32,'#85c0e8');
   dot(68,31,5,5,'#fff4bc');poly('#288084',[34,45,51,29,68,45,81,37,81,53,34,53]);
   for(let j=0;j<4;j++)box(87,24+j*8,20-j*3,2,'#506590');box(67,58,15,6,'#76869c');return
  }
  if(id==='l62'){
   box(26,8,98,64,'#412931');box(22,5,99,63,'#ffebc8');box(26,9,91,45,'#9f7b66');
   for(let j=0;j<3;j++){box(32+j*29,14,19,35,'#2f2838');box(33+j*29,17,17,17,'#ba9882');box(33+j*29,35,17,10,'#766456')}
   ctx.font='bold 10px Consolas';ctx.fillStyle='#71473f';ctx.fillText('L 62',89,65);return
  }
  if(id==='plum'){
   box(33,5,83,67,'#724632');box(30,3,83,67,'#ffe8b7');box(34,7,75,59,'#a03b37');box(35,8,73,57,'#ffe8b7');
   for(let i=0;i<4;i++){box(42,17+i*11,21-i*2,2,'#823543');box(42,21+i*11,12,1,'#a95d4a')}
   box(73,24,26,22,'#aa4339');box(74,25,24,20,'#fff3d5');box(76,27,20,3,'#873948');
   box(99,28,5,14,'#893842');box(99,30,3,10,'#fff5d5');box(77,47,18,2,'#ac634d');
   poly('#cb9a74',[94,69,113,52,113,69]);return
  }
  const ticket=id==='tag';
  box(19,12,109,58,'#0004');box(16,9,109,58,'#fff2cd');box(19,12,103,52,'#be9d76');box(20,13,101,50,'#fff2cd');
  for(let j=0;j<6;j++){box(22,23+j*7,96,1,'#ae927e');box(37,15,1,46,'#c26058');box(44,19+j*7,17+(j*27)%29,2,'#594b60')}
  if(ticket){dot(20,38,4,4,'#714c43');line(20,38,0,57,'#fff6ce',2);box(90,36,20,20,'#a14d4e');box(92,38,16,16,'#fff2cd');box(96,41,7,10,'#a14d4e')}
  else{box(87,14,1,47,'#b59773');line(75,70,137,4,'#422d48',4);line(81,64,137,4,'#74779c',2)}
 }
 Q.modules.push({
  hydrate(el){
   const menu=el.querySelector('.g-year');
   if(menu)menu.onchange=()=>{here().binder=menu.value;here().list=0;reloadList('.g-year')};
   for(const c of el.querySelectorAll('canvas[data-proofprint]'))draw(c)
  },
  action(key,val,btn){
   if(!key.startsWith('guide')||!btn.closest('.guide'))return false;
   const v=here();
   if(key==='guideDoor'){
    const all=Object.values(Q.people).map(h=>h.id).filter(id=>pageAllowed(P[id])),pool=all.filter(id=>!hasRead(id)),choices=pool.length?pool:all;
    if(choices.length)go(choices[Math.floor(Math.random()*choices.length)]);
    return true
   }
   v.list=0;
   if(key==='guideMode')v.guide=+val;
   else if(key==='guideNew')v.unread=!v.unread;
   else if(key==='guidePage')v.list=+val;
   else if(key==='guideReset'){v.guide=0;v.unread=false;v.binder=''}
   else return false;
   reloadList(key==='guidePage'?'.g-list button':key==='guideReset'?'.g-tabs button':'[data-act="'+key+'"][data-val="'+val+'"]');
   return true
  }
 });
})();
