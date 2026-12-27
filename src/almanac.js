// 旧报的日历只存选日和翻页位置。条目每次都从七站可见的原楼取。
(() => {
 'use strict';
 const firstYear=2007, today='2023-08-17', lastYear=Number(today.slice(0,4)), limit=10;
 const protectedPages=new Set([
  'photo','quote','seek','rules','migrate','sub','claim','now','old','ledger','help',
  'l62','show','print','guest','topic','source','proof','reprint','errata','offline','copies',
  'relayPic','register','blue','terms','relay','release','schedule','deck','retire','cabbage','rumor'
 ]);
 const days='日一二三四五六', two=n=>String(n).padStart(2,'0');
 const stamp=d=>d.toISOString().slice(0,10);
 const dayText=date=>Number(date.slice(5,7))+'月'+Number(date.slice(8,10))+'日';
 const ymd=(year,month,day)=>stamp(new Date(Date.UTC(year,month-1,Math.min(day,new Date(Date.UTC(year,month,0)).getUTCDate()))));
 const inRange=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&s>=firstYear+'-01-01'&&s<=lastYear+'-12-31'&&ymd(...s.split('-').map(Number))===s;
 // 当年写下、后来才开放的材料、另版引文和委托线共用的楼，均不在旧日历下列出。
 function ordinary(t){
  return t&&R[t.id]===t&&t.visibility==='public'&&t.version===1&&t.at===t.publicAt&&
    !t.renew&&!t.afterMail&&!t.cnrNew&&!t.spnNew&&!t.manualOpen&&!t.teaser&&!t.titleAt&&
    !t.hideList&&!t.grant&&!t.member&&!t.citedMember&&!t.citation&&!t.via&&t.root===t.id&&
    t.at>='2007-01-01'&&t.at.slice(0,10)<=today&&pageAllowed(t)
 }
 function source(p){
  return p&&p.site!==p.id&&!protectedPages.has(p.id)&&ordinary(p)
 }
 Q.inAlmanac=r=>{
  const p=r&&P[r.page];
  return !!(source(p)&&(p===r||ordinary(r)))
 };
 // 编辑手记只指向已经发出的同日异年两条。月、日、年份乃至钟点都取自原文。
 const tips=[
  ['夹子','ndlSign-7','capFoley-5','翻到面摊那页，我记下一只夹小广告的夹子。再往后翻六年，隔壁楼晒衣绳上，整整一排黑的。'],
  ['铅笔','busPass','pgrBand','下午两点刚过，有人往铅笔盒里收车票。两年后，有人翻出了铅笔圈过的节目单。拿手指遮住年份，两篇帖子只差三分钟。'],
  ['翻个面','capCut','umbLetter','一把尺子背后有字，一片圆剪报背后也有字。剪报那一笔是从另一面透过来的。'],
  ['尾巴','tgmYard-1','votFootplate-5','在操场边争过尾巴往哪儿翘，翻过三张年历，鼠标的尾巴又来碍扣眼了。'],
  ['半张纸','cbxAsk-5','hutplum-4','一张纸条借出去半张。第二年这天，写一个“梅”，又去掉半张。这版倒该留一半空白。'],
  ['零钱','slvNews-6','penSugar-3','一份旧报垫零钱，后来又翻到一个抽屉，一半装零钱，另一半装橘子糖。翻完想吃块糖。'],
  ['耳朵','sewfair-3','brfCurtain-4','一只绿耳朵，能穿进一条细鞋带。隔年的两只耳朵缝在竹篮上，能从二楼一直垂到楼下。']
 ];
 function edition(v){
  const supplied=inRange(v.alcDate);
  const date=supplied?v.alcDate:today;
  const [year,month,day]=date.split('-').map(Number);
  const site=typeof v.alcSite==='string'&&owns(Q.sites,v.alcSite)?v.alcSite:'', main=v.alcMain===true;
  const cross=v.alcMode==='anniv'||!supplied&&v.alcMode!=='day';
  const byDate=new Map(), totals=new Map();
  function add(r){
   const full=r.at.slice(0,10), key=cross?full.slice(5):full;
   if(!byDate.has(full))byDate.set(full,[]);
   byDate.get(full).push(r);
   totals.set(key,(totals.get(key)||0)+1)
  }
  for(const p of Object.values(P)){
   if(site&&p.site!==site||!source(p))continue;
   add(p);
   if(!main)for(const r of p.rows)if(ordinary(r))add(r)
  }
  const key=cross?date.slice(5):date;
  const dates=[...byDate.keys()].filter(d=>cross?d.slice(5)===key:d===key).sort().reverse();
  for(const d of dates){
   byDate.get(d).sort((a,b)=>Number(a.page!==a.id)-Number(b.page!==b.id)||a.at.localeCompare(b.at))
  }
  const sorted=[...totals.keys()].sort();
  const back=sorted.filter(t=>t<key).pop()||sorted.at(-1), next=sorted.find(t=>t>key)||sorted[0];
  function destination(k){
   if(!k||k===key)return '';
   if(!cross)return k;
   const same=year+'-'+k;
   return inRange(same)?same:[...byDate.keys()].filter(d=>d.endsWith('-'+k)).sort().pop()
  }
  const notes=tips.flatMap(([name,left,right,text])=>{
   const r=R[left],s=R[right];
   if(!Q.inAlmanac(r)||!Q.inAlmanac(s)||r.at.slice(5,10)!==s.at.slice(5,10)||r.at.slice(0,4)===s.at.slice(0,4))return [];
   return [{name,text,r,s,date:s.at.slice(0,10)}]
  });
  return {site,main,cross,date,year,month,day,notes,byDate,totals,key,dates,count:totals.get(key)||0,back:destination(back),next:destination(next)}
 }
 function selector(id,label,list,value){
  return `<label>${label}<select aria-label="${{Year:'选择年份查看当年',Month:'月份',Page:'当日页码',Site:'查阅站点'}[id]}" id="alc${id}">${list.map(([k,name])=>`<option value="${esc(k)}"${k===value?' selected':''}>${esc(name)}</option>`).join('')}</select></label>`
 }
 const button=(act,text,value='',extra='')=>b('alc'+act,text,value,'alc-btn',extra);
 const mode=(text,value,on)=>button('Mode',text,value,`id="alcMode${value}" aria-pressed="${on}"`);
 function turning(date,amount){
  const [y,m,d]=date.split('-').map(Number), dest=ymd(y,m+amount,d);
  return inRange(dest)?dest:''
 }
 function calendar(x){
  const {year,month,day,date,cross,count,totals}=x;
  const first=year+'-'+two(month)+'-', start=new Date(first+'01T00:00:00Z').getUTCDay();
  const n=new Date(Date.UTC(year,month,0)).getUTCDate();
  const yearList=Array.from({length:lastYear-firstYear+1},(_,i)=>[lastYear-i,(lastYear-i)+' 年']);
  const monthList=Array.from({length:12},(_,i)=>[i+1,(i+1)+' 月']);
  let cells='<i></i>'.repeat(start);
  for(let i=1;i<=n;i++){
   const full=first+two(i), stock=totals.get(cross?full.slice(5):full)||0;
   const label=`${year}年${month}月${i}日，星期${days[(start+i-1)%7]}，${cross?'历年同日':'当天'}${stock?stock+'条':'无稿'}`;
   cells+=b('alcDate',i,full,'alc-day'+(stock?' alc-ink':''),`id="alcD${i}" title="${label}" aria-label="${label}" aria-pressed="${day===i}" tabindex="${day===i?0:-1}"`)
  }
  const monthBtn=(delta,text,id)=>button('Month',text,delta,`id="alc${id}"${turning(date,delta)?'':' disabled'}`);
  const dayBtn=(val,text,id)=>button(id,text,val,`id="alc${id}"${val?' title="转到'+(cross?dayText(val):val)+'"':' disabled'}`);
  return `<section class="alc-calendar" aria-label="按日翻阅">
   <div class="alc-mode">${mode('历年同日','anniv',cross)}${mode('只看这天','day',!cross)}</div>
   <div class="alc-month">${monthBtn(-1,'上月','PrevMonth')}${selector('Year','',yearList,year)}${selector('Month','',monthList,month)}${monthBtn(1,'下月','NextMonth')}</div>
   <div class="alc-grid" role="group" aria-label="${year}年${month}月，方向键按日或按周移动，翻页键换月">
    ${[...days].map(d=>`<span aria-hidden="true">${d}</span>`).join('')}${cells}
   </div>
   <div class="alc-legend"><span><i></i> ${cross?'历年同日':'这一天'}有稿</span>${button('Read',count?'看 '+count+' 条 ↓':'找有稿日 ↓')}</div>
   <div class="alc-turn">${dayBtn(x.back,'上个有稿日','Prev')}${dayBtn(x.next,'下个有稿日','Next')}</div>
   <small>方向键移日，选年份看当年。翻到头，接着从另一头找。</small>
  </section>`
 }
 function entry(r,origin){
  const p=P[r.page], lead=r===p;
  const floor=lead?'原稿':floorNumber(r)+' 楼';
  return `<button type="button" class="alc-entry" data-go="${esc(r.id)}" id="alcRow-${esc(r.id)}"${r.id===origin?' aria-current="true"':''}>
   <span class="alc-meta"><time>${esc(r.at.slice(11))}</time> · ${esc(Q.sites[r.site])} · ${esc(r.author)} · ${floor}${r.id===origin?' <em>来处</em>':''}</span>
   <strong>${esc(p.title)}</strong>
  </button>`
 }
 function noteCard(x){
  if(x.site||x.main||!x.cross)return '';
  const note=x.notes.find(t=>t.date.slice(5)===x.key);
  if(!note)return '';
  const original=r=>a(r.id,`${r.at.slice(0,4)} 年 ${r.at.slice(11)} · ${r.author} ↗`,'alc-ref');
  return `<aside class="alc-note"><h3>编辑手记　·　${note.name}</h3><p>${note.text}</p><div>${original(note.r)}${original(note.s)}</div></aside>`
 }
 function clippings(x,v){
  const {dates,count,byDate,date,site,main,cross}=x;
  if(!count){
   const sameDay=cross?0:[...byDate.keys()].filter(k=>k.slice(5)===date.slice(5)).length;
   return `<div class="alc-blank"><p>这页留白。${sameDay?'同月同日还有 '+sameDay+' 个年份能翻。':x.next?'翻到邻近有稿的日子看看。':'这份目录暂时没有收录。'}</p>
    <div>${sameDay?button('Mode','读历年同日','anniv'):''}${x.back?button('Prev','往前 · '+(cross?dayText(x.back):x.back),x.back):''}
     ${x.next&&x.next!==x.back?button('Next','往后 · '+(cross?dayText(x.next):x.next),x.next):''}
     ${main||site?button('Clear','查看七站原稿和回帖'):''}${button('Today','翻回今日')}</div></div>`
  }
  if(cross){
   return `<p class="alc-guide">每年先摘两条，点年份读完当天。原稿排在回帖前。</p>`+
    dates.map(d=>{
     const records=byDate.get(d);
     return `<section class="alc-bundle"><h3>${button('Open',d.slice(0,4)+' 年　'+records.length+' 条 ›',d)}<span>星期${days[new Date(d+'T00:00:00Z').getUTCDay()]}</span></h3>${records.slice(0,2).map(r=>entry(r)).join('')}</section>`
    }).join('')
  }
  const records=byDate.get(date), from=records.findIndex(r=>r.id===v.alcRow);
  const pages=Math.ceil(count/limit);
  const number=from!==-1?Math.floor(from/limit):Math.max(0,Math.min(pages-1,Number.isInteger(v.alcPage)?v.alcPage:0));
  const nav=pages>1?`<nav class="alc-pages" aria-label="当天稿件分页">
   ${button('Page','上一页',number-1,number?'':'disabled')}
   ${selector('Page','',Array.from({length:pages},(_,i)=>[i,`${i+1} / ${pages}`]),number)}
   ${button('Page','下一页',number+1,number<pages-1?'':'disabled')}
  </nav>`:'';
  return `<div class="alc-exact">${button('Mode','对照历年同日','anniv')}<span>星期${days[new Date(date+'T00:00:00Z').getUTCDay()]} · 原稿在前</span></div>
   ${nav}${records.slice(number*limit,(number+1)*limit).map(r=>entry(r,v.alcRow)).join('')}
   ${pages>1?button('List','回本日分页 ↑'):''}`
 }
 function handlist(x){
  if(!x.notes.length)return '';
  return `<aside class="alc-list"><h3 id="alcPicks" tabindex="-1">编辑挑的日子</h3><p>选一篇，翻开七站的历年同日。</p>
   <div>${x.notes.map(n=>button('Note',dayText(n.date)+' · '+n.name,n.date)).join('')}</div>
  </aside>`
 }
 Q.almanac=(v=here())=>{
  const x=edition(v);
  const title=(x.cross?'':x.year+'年')+dayText(x.date);
  const sites=[['','七站合订'],['press','只看晚报'],...Object.entries(Q.sites).filter(([id])=>id!=='press')];
  const scope=sites.find(([id])=>id===x.site)[1]+(x.main?' · 只看原稿':'');
  return frame('press',`<article class="alc-book" data-date="${x.date}" data-mode="${x.cross?'anniv':'day'}">
   <header class="alc-head"><h1>往年今日</h1><span>栖 川 晚 报　·　旧 稿 索 引</span>${button('Today','回到 8 月 17 日')}</header>
   <div class="alc-tools">${selector('Site','查阅 ',sites,x.site)}
    ${button('Main','只看原稿','',`id="alcMain" aria-pressed="${x.main}"`)}
    ${x.notes.length?button('Picks','编辑手记 ↓'):''}
    <span>按原发日期编排，点篇名回原楼。</span>
   </div>
   <div class="alc-spread">
    ${calendar(x)}
    <section class="alc-ledger" aria-label="所选日期的稿件">
     <h2 id="alcStatus" aria-live="polite" tabindex="-1"><span>${title}</span><small>${scope}　${x.cross?x.dates.length+' 个年份 · ':''}${x.count} 条</small></h2>
     ${noteCard(x)}${clippings(x,v)}
     <div class="alc-foot">${button('Top','回日历 ↑')}${a('press','晚报首页','alc-ref')}</div>
    </section>
    ${handlist(x)}
   </div>
   <footer>本栏收录七站的公开街谈。值班材料、后来补登的旧件和校对专题另存。</footer>
  </article>`)
 }
 function focus(id,scroll){
  const el=$(id);
  if(!el)return;
  el.focus({preventScroll:true});
  if(scroll)el.scrollIntoView({block:scroll,inline:'nearest',behavior:'instant'})
 }
 function change(fields={},id='alcStatus'){
  const book=document.querySelector('.alc-book');
  if(!book||here().id!=='almanac'||S.hidden||dlg.open)return;
  Object.assign(here(),{alcDate:book.dataset.date,alcMode:book.dataset.mode,alcPage:0,alcRow:'',alcFocus:''},fields);
  refresh();
  focus(id==='grid'?'alcD'+Number(here().alcDate.slice(8)):id,id==='alcStatus'?'start':'nearest');
  persist()
 }
 function action(key,val,btn){
  if(!key.startsWith('alc')||here().id!=='almanac')return false;
  if(S.hidden||dlg.open)return true;
  const book=document.querySelector('.alc-book'),date=book.dataset.date;
  switch(key){
   case 'alcDate':case 'alcPrev':case 'alcNext':
    if(inRange(val))change({alcDate:val},key==='alcDate'?'grid':btn?.id||'alcStatus');break;
   case 'alcMonth':{
    const dest=turning(date,Number(val));if(dest)change({alcDate:dest},turning(dest,Number(val))?btn.id:'grid');break
   }
   case 'alcMode':change({alcMode:val},btn.id||'alcStatus');break;
   case 'alcOpen':if(inRange(val))change({alcDate:val,alcMode:'day'});break;
   case 'alcToday':case 'alcNote':change({alcMode:'anniv',alcDate:key==='alcToday'?today:val,alcSite:'',alcMain:false});break;
   case 'alcMain':change({alcMain:!here().alcMain},'alcMain');break;
   case 'alcClear':change({alcMain:false,alcSite:''});break;
   case 'alcPage':change({alcPage:Number(val)});break;
   case 'alcPicks':focus('alcPicks','start');break;
   case 'alcRead':case 'alcList':focus('alcStatus','start');break;
   case 'alcTop':focus('alcD'+Number(date.slice(8)),'center');break;
   default:return false
  }
  return true
 }
 Q.modules.push({
  action,
  hydrate(el){
   const book=el.querySelector('.alc-book');
   if(!book)return;
   const date=book.dataset.date,[year,month,day]=date.split('-').map(Number);
   book.onchange=e=>{
    const {id,value}=e.target;
    if(id==='alcSite')change({alcSite:value},id);
    if(id==='alcYear')change({alcDate:ymd(+value,month,day),alcMode:'day'},id);
    if(id==='alcMonth')change({alcDate:ymd(year,+value,day)},id);
    if(id==='alcPage')change({alcPage:+value},id)
   };
   book.onkeydown=e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||!e.target.matches('.alc-day'))return;
    const move={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7};
    let dest='';
    if(owns(move,e.key))dest=stamp(new Date(Date.UTC(year,month-1,day+move[e.key])));
    else if(e.key==='Home'||e.key==='End')dest=ymd(year,month,e.key==='Home'?1:31);
    else if(e.key==='PageUp'||e.key==='PageDown')dest=turning(date,e.key==='PageUp'?-1:1);
    else return;
    e.preventDefault();
    if(inRange(dest))change({alcDate:dest},'grid')
   };
   book.querySelectorAll('button[data-go]').forEach((button,i)=>{if(!button.id)button.id='alcLink'+i});
   book.onclick=e=>{
    const link=e.target.closest('button[data-go]');
    if(link)here().alcFocus=link.id
   }
  },
  after(v){
   if(v.id!=='almanac'||dlg.open||S.hidden)return;
   if(typeof v.alcFocus==='string'&&/^alc(Link\d+|Row-[\w-]+)$/.test(v.alcFocus))focus(v.alcFocus);
   else if(typeof v.alcRow==='string'&&v.alcRow&&!v.top&&Q.inAlmanac(R[v.alcRow]))focus('alcRow-'+v.alcRow,'nearest')
  }
 })
})();
