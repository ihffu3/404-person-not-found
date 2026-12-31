'use strict';
const main=$('main'),paper=$('paper'),dlg=$('popup'),ins=$('inside');
const iconsBySite={forum:'ship',pic:'image',home:'fish',press:'mail',dv:'star',radio:'moon',room:'folder'};
const domains={forum:'bbs.qc',pic:'img.xg',home:'u.wind',press:'paper.qc',dv:'dv.qc',radio:'fm.qc',room:'archive.qc'};
const builtins={camera:'同一把长椅',start:'栖川导航',search:'搜全城',missing:'个人主页',dead:'没有这个地址',correction:'游客版',mailbox:'值班信箱',roll:'街坊通讯录',den:'我的风铃小屋'};
const paths={ehtDesk:'five.qc',photo:'bbs.qc/photo/2180',quote:'bbs.qc/photo/2180/7',seek:'bbs.qc/lost/3716',now:'img.xg/beizhan/today.jpg',camera:'img.xg/summer/0816',missing:'u.wind/05173',dead:'nav.qc/404',start:'nav.qc',search:'find.qc',roll:'u.wind/roll',den:'u.wind/me'};
// 三个站内栏目不算历史记录。共用一份名称和访问规则，搜到的工具也能从站标旁边打开。
const webColumns=[
 {id:'gallery',site:'pic',name:'图床壁纸',tab:'壁纸',words:/壁[纸紙]|[桌卓]布|桌[面靣]背景|背景[图圖]|壁[指止]|换桌面|換桌面|桌面[图圖]|wallpaper/i},
 {id:'almanac',site:'press',name:'往年今日',tab:'往年今日',words:/日[历曆]表|[日月台臺周][历曆]|[万萬]年[历曆]|历史上的今天|歷史上的今天|往年今[日天]|日厉|那年今天|同一天|同月同日|按日期|今[天日]往事|历史今天|这一天|旧报[纸刊]|翻[旧舊]報/},
 {id:'badges',site:'forum',name:'论坛勋章',tab:'勋章盒',private:true,words:/[勋勳熏徽奖獎纪紀]章|纪念章|[勋勳徽]张|荣誉|胸章|胸針|胸针|佩戴|论坛[头頭]衔/}
];
function columnOpen(item){return typeof Q[item.id]==='function'&&(!item.private||!S.guest)}
function registerColumns(){
 for(const item of webColumns)if(typeof Q[item.id]==='function'){
  builtins[item.id]=item.name;
  paths[item.id]=domains[item.site]+'/'+item.id
 }
}
Q.columnTab=site=>{
 const item=webColumns.find(c=>c.site===site);
 return item&&columnOpen(item)?a(item.id,item.tab,'station-tab'):''
};
function columnButtons(q,site){
 const date=typeof q==='string'&&q.normalize('NFKC').trim().match(/^((?:19|20)\d\d)[.\/年-](0?[1-9]|1[0-2])[.\/月-](0?[1-9]|[12]\d|3[01])日?$/);
 const make=item=>{
  if(date&&item.id==='almanac'){
   const stamp=date[1]+'-'+date[2].padStart(2,'0')+'-'+date[3].padStart(2,'0'),d=new Date(stamp+'T00:00:00Z');
   if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==stamp||+date[1]<2007||+date[1]>2023)return '';
   return `<button class="jump" data-go="almanac" data-date="${stamp}">在日历上看 ${stamp}</button>`
  }
  if(q!=null&&(!q||(site&&item.site!==site)||!item.words.test(q)))return '';
  return a(item.id,item.name)
 };
 const tools=webColumns.filter(columnOpen).map(make).filter(Boolean).join('');
 return tools?`<nav class="station-links" aria-label="站内栏目">${tools}</nav>`:''
}
function dateLink(r){
 const time=esc(r.at);
 if(!Q.inAlmanac?.(r))return time;
 return `<button type="button" class="by-date" data-go="almanac" data-date="${r.at.slice(0,10)}" data-row="${esc(r.id)}" title="看这一天别处的消息" aria-label="${time}，打开往年今日">${time}</button>`
}
const imgSets={L:pier(false,'L'),R:pier(false,'R'),old:pier(true)};
const addOns=Q.modules=[];
let toastTimer,fxId=0,activeHit=[],cacheResults=[],oldFocus;
function plug(fn,...args){return addOns.map(m=>m[fn]?.(...args)||'').join('')}
function a(id,label,cls='jump'){return `<button type="button" class="${cls}" data-go="${esc(id)}">${esc(label||pageTitle(id))}</button>`}
function b(key,label,val='',cls='tool',props=''){return `<button type="button" class="${cls}" data-act="${key}" data-val="${esc(val)}" ${props}>${esc(label)}</button>`}
function icon(k){return `<i data-ico="${esc(k)}"></i>`}
function chosenSide(){return ['L','R'].includes(here().chosen)?here().chosen:S.side}
function pic(old=false,label='',side=S.side){
 return `<canvas data-image="${old?1:0}" data-side="${side==='R'?'R':'L'}" width="432" height="182" role="img" aria-label="${esc(label||(old?'蓝色北栈牌，渡船和抱着一摞红凳子的黄雨衣':'蓝色北栈牌，灯下空长椅'+(side==='L'?'左':'右')+'边有一张红票'))}"></canvas>`;
}
function hydrate(el){
 for(const c of el.querySelectorAll('canvas[data-image]'))c.getContext('2d').drawImage(imgSets[c.dataset.image==='1'?'old':c.dataset.side],0,0);
 for(const sea of el.querySelectorAll('[data-sea]'))sea.prepend(aquarium());
 icons();plug('hydrate',el);
}
function visitKey(v=here()){
 const row=R[v.anchor];
 return row&&row.page===v.id&&pageAllowed(row)?row.id:v.id
}
function visitAddress(v){
 const last=v.anchor&&Q.endingReply?.(v.id);
 return address(visitKey(v))+(last&&last.id===v.anchor?'#'+last.id:'')
}
function address(id){
 const r=R[id];
 if(r&&r.page!==id)return address(r.page)+'#'+r.id;
 return paths[id]||(P[id]?domains[P[id].site]+(P[id].site===id?'':'/'+id):'nav.qc/'+id)
}
// 旧文仍能按原话检索。更正以后的普通访问只展示编后说明，精确查旧句才摊开原件。
Q.archivedPress=id=>(id==='source'||id==='reprint')&&['ch','cs'].includes(S.ending);
Q.lookingUpOldCopy=hits=>hits.some(word=>/北浅|失踪|疑似|身穿|知情者/.test(word));
function pageTitle(id){
 if(id==='reprint'&&Q.archivedPress(id))return '北栈旧网摘 · 原刊已更正';
 if(id==='topic'&&S.guest)return Q.visitorTitle();
 if(id==='correction')return S.guest?'游客读者版':S.ending?'校对席 · 交班回执':'校对席 · 游客版试样';
 if(id==='seek')return seekHeading();
 if(owns(builtins,id))return builtins[id];
 const r=R[id];if(!r)return '找不到这页';
 if(r.page===id)return r.title;
 return pageTitle(r.page)+' · '+floorNumber(r)+' 楼　'+r.author
}
// 状态栏优先回到离开的那一楼。还没点过楼层时，写明实际的上一页。
function returnPoint(){
 const t=tab(),v=here(),prev=t.stack[t.at-1],floor=S.guest?null:S.lastFloor;
 const seat=window.QCWorld?.streetSeat?.();
 if(seat&&seat.v!==v)return {label:seat.v.id==='proof'?'回到校样':'回电脑',title:'接着看 · '+pageTitle(seat.v.id),seat:true};
 const k=Q.titleReturn?.();
 if(k)return {label:'回 3716 题名沿革',title:'继续核四版 · '+S.tasks.inquiry[k].line.length+'/4',desk:k};
 const row=floor&&R[floor.anchor];
 if(row&&row.page===floor.id&&pageAllowed(row)&&!(v.id===floor.id&&v.anchor===floor.anchor)){
  const n=row.id==='quote'?7:floorNumber(row);
  if(row.id==='photo-6'&&!floor.full&&v.id!=='quote'&&prev?.id==='quote')
   return {label:'回 7 楼留底',target:prev};
  if(v.id==='quote'&&row.id==='photo-6'&&!floor.full)return {label:'回摄影原帖',target:floor};
  const source={photo:'摄影帖',seek:'失物帖',source:'晚报',reprint:'快讯',show:'放映单',copies:'剪报桌',
   claim:'取片簿',ledger:'交接簿',rules:'版规',guest:'后排',migrate:'迁站公告',stlLost:'面馆',
   sgnBook:'搬家单',sgnThread:'签名帖',sgnDoor:'门牌',sgnAlbum:'换图底板',sgnKeeper:'值班抽屉',
   l62:'试印',imprRun:'试色帖',imprLight:'灯箱',rodPost:'钓鱼帖',kalTube:'万花筒',ndlSign:'面摊'}[floor.id];
  const place=source||({forum:'论坛',pic:'图床',home:'小屋',press:'报社',room:'资料室',dv:'社团',radio:'电台'}[row.site]||'原帖');
  const label=row.id==='quote'?'回 7 楼留底':'回'+place+' '+n+' 楼';
  return {label,target:floor,title:pageTitle(floor.id)+' · '+n+' 楼　'+row.author}
 }
 if(prev&&!S.guest){
  const labels={search:'回搜索结果',photo:'回摄影版',camera:'回到长椅',quote:'回 7 楼留底',start:'回栖川导航',mailbox:'回信箱'};
  return {label:labels[prev.id]||'回上一页',title:pageTitle(prev.id),delta:-1}
 }
 return v.id==='photo'?{label:'去栖川导航',target:{id:'start'}}:{label:'去摄影版',target:{id:'photo'}}
}
// 走进街坊故事两页以后，仍能翻回这个标签刚才摊开的那一页。
// 只认已经走过的历史，前进栈、别的标签和下一步的答案都不借用。
const deskLabels={photo:'摄影帖',quote:'七楼',ledger:'交接簿',show:'放映单',seek:'3716',
 sub:'订阅信',print:'节目单',source:'B4 原刊',reprint:'快讯',copies:'剪报桌',proof:'校样',
 claim:'取片簿',errata:'勘误',l62:'试印',migrate:'迁站记录',rules:'版规'};
function lastDesk(point){
 const {stack,at}=tab(),v=here();
 if(S.guest||S.ending||Q.practicing?.()||point.seat||point.desk||v.missing||v.viewOnly)return;
 for(let i=at-1;i>=0;i--){
  const h=stack[i],id=h.id;
  if(!owns(deskLabels,id)||h.missing||h.viewOnly||!pageAllowed(P[id]))continue;
  if(i<at-1&&id!==v.id)return id;
  return
 }
}
function markDesk(id){
 let key=$('deskReturn');
 if(!id)return key?.remove();
 if(!key){
  key=document.createElement('button');
  key.id='deskReturn';
  $('where').before(key)
 }
 key.dataset.go=id;
 key.textContent='回'+deskLabels[id];
 key.title='刚才在看 · '+pageTitle(id)
}
function returnToSource(){
 const pt=returnPoint();
 if(pt.seat)return QCWorld.returnToSeat();
 if(pt.desk)return Q.openInquiry(pt.desk);
 if(pt.delta)return travel(pt.delta);
 const {id,...rest}=pt.target;
 const resume=id==='copies'&&rest.anchor==='copies'&&Q.pressResume?.();
 go(id,rest);
 if(resume)Q.focusPaperPart(resume)
}
// 允许 F6 修正站内拼写。陌生域、认证信息、查询串和自由文本不写进地址历史。
function editableAddress(value){
 if(typeof value!=='string'||!value||!/^[\w./#\-\u3400-\u9fff]+$/u.test(value))return '';
 const host=value.split(/[\/#]/,1)[0].toLowerCase();
 return (host==='nav.qc'||host==='find.qc'||Object.values(domains).includes(host))?value.slice(0,100):''
}
const retiredLinks=new Map();
function fadedLink(v){
 const entry=retiredLinks.get(v.faded);
 return entry&&v.id==='dead'&&entry.site===v.site&&pageAllowed(R[entry.to])?entry:null
}
function lookupUrl(str){
 const raw=str.trim().replace(/^[a-z]+:\/\//i,'').replace(/^www\./i,'');
 const [base,...marks]=raw.split('#');
 const key=base.replace(/\/$/,'').toLowerCase();
 const site=Object.keys(domains).find(id=>key.split('/')[0]===domains[id]);
 const lost=()=>go('dead',{site:site||'forum',missing:true,fromStation:!!site,
  faded:!marks.length&&retiredLinks.has(key)?key:undefined,typed:editableAddress(raw)||undefined});
 const jump=id=>{
  if(!marks.length||marks.length===1&&!marks[0])return go(id);
  if(!P[id]||marks.length!==1||!pageAllowed(P[id]))return lost();
  const token=marks[0].toLowerCase(),rows=P[id].rows.filter(pageAllowed);
  const last=Q.endingReply?.(id);
  if(last&&(token===last.id||token===String(last.floor)))return go(id,{anchor:last.id,all:true});
  const row=rows.find(r=>r.id.toLowerCase()===token)||(/^\d{1,5}$/.test(token)&&rows[+token-2]);
  if(!row)return lost();
  return go(row.id,{all:true})
 };
 const exact=Object.keys(paths).find(id=>paths[id]===key);
 if(exact)return jump(exact);
 // 五分钟站的三个旧地址都要回到借出链接的那一楼。只有翻开过的实物能带走页片。
 if(!marks.length&&key.startsWith('five.qc/')&&Q.ehtRoom?.follow?.(key.slice(8)))return;
 if(key.startsWith('nav.qc/')&&owns(builtins,key.slice(7)))return jump(key.slice(7));
 if(key==='/beizhan/today.jpg')return jump('now');
 if(site){
  const bits=key.split('/'),slug=bits[1]||site;
  if(bits.length>2)return lost();
  const id=Object.keys(P).find(k=>k.toLowerCase()===slug&&P[k].site===site);
  if(id)return jump(id);
  return lost()
 }
 if(key.includes('.')&&!key.includes(' '))return lost();
 searchFor(str)
}
function pageAllowed(r){
 if(!r)return false;
 if(S.guest&&(r.page==='relay'||P[r.page]?.visibility==='desk'))return false;
 if(r.visibility!=='public'&&(r.visibility!=='desk'||S.guest))return false;
 if(S.guest&&r.page==='offline'&&r.id!=='offline')return false;
 if(S.guest&&r.page==='topic'&&(r.id!=='topic'||S.ending.startsWith('x')))return false;
 return addOns.every(m=>!m.allowed||m.allowed(r)!==false)
}
function placeToast(){
 const toast=$('toast');
 if(!toast.textContent)return;
 const top=Math.min(...[$('tray'),$('status')].filter(el=>el.offsetHeight).map(el=>el.getBoundingClientRect().top));
 toast.style.setProperty('--above-tools',Math.max(12,Math.ceil(innerHeight-top)+9)+'px')
}
window.addEventListener('resize',placeToast);
if(typeof ResizeObserver!=='undefined'){
 const toolsObserver=new ResizeObserver(placeToast);
 for(const el of [$('tray'),$('status')])toolsObserver.observe(el)
}
function notify(text,ms=3400){
 clearTimeout(toastTimer);const el=$(dlg.open?'insideToast':'toast');
 el.textContent=text;if(!dlg.open)placeToast();
 toastTimer=setTimeout(()=>el.textContent='',ms)
}
function modal(title,body,cls=''){
 ++fxId;$('spark').width=1;$('toast').textContent=$('insideToast').textContent='';
 if(!dlg.open)oldFocus=document.activeElement;
 dlg.className='win '+cls;$('wtitle').textContent=title;ins.innerHTML=body;
 hydrate(ins);if(!dlg.open)dlg.showModal();else dlg.querySelector('[data-act=close]').focus({preventScroll:true});
 dlg.scrollTop=0;
}
function shut(){if(dlg.open)dlg.close()}
function confirmAction(title,question,key,label){
 modal(title,`<p>${esc(question)}</p><div class="splitfoot">${b('close','取消')}${b(key,label,'','primary')}</div>`);
}
function reward(){
 if(reduce||S.quiet||!dlg.open)return;
 const W=innerWidth,H=innerHeight,{ctx,star}=art($('spark'),Math.round(W/2),Math.round(H/2));
 seed=77;const points=Array.from({length:58},()=>[int(-88,88),int(-105,-15),int(1,3),pick(['#ff7673','#ffd46e','#8e77ee','#39c8bb'])]);
 const start=performance.now(),token=++fxId;
 function fx(time){
  if(token!==fxId||!dlg.open||document.hidden)return;ctx.clearRect(0,0,W,H);
  const t=(time-start)/600;if(t>1.5)return;
  for(const [u,v,r,c] of points)star(W/4+u*t*2.5,H/4+v*t+200*t*t-21,c,r);
  requestAnimationFrame(fx);
 }
 requestAnimationFrame(fx)
}
function wallpaper(){
 desktop(!!Q.morningSky?.());
 const c=$('sky');
 delete c.dataset.ticketWall;
 if(S.wall==='old'||S.wall==='now'){
  const photo=imgSets[S.wall==='old'?'old':S.side];
  c.dataset.ticketWall=S.wall;c.width=photo.width;c.height=photo.height;
  c.getContext('2d').drawImage(photo,0,0);
  $('twinkle').replaceChildren()
 }
 plug('wall')
}
function badge(){
 const current=here(),unread=S.guest?0:S.mail.filter(k=>!S.read.includes(k)).length+(Q.doorUnread?.()||0);
 $('mailKey').classList.toggle('new',unread>0);$('mailLabel').textContent='信箱'+(unread?' ('+unread+')':'');
 $('task').classList.toggle('on',!S.hidden);
 const fullTitle=pageTitle(current.id);
 $('taskLabel').textContent=['photo','quote'].includes(current.id)?'摄影版':(Q.sites[P[current.id]?.site]||fullTitle).slice(0,6).replace(/[\s·]+$/,'');
 const shortTitle=$('taskLabel').textContent;
 $('task').title=fullTitle;
 $('task').setAttribute('aria-label',fullTitle.includes(shortTitle)?fullTitle:shortTitle+' · '+fullTitle);
 $('count').textContent=S.guest?'剪贴簿':'剪贴簿 ('+S.clips.length+')';
 $('guestSeat').hidden=!S.guest;
 const point=returnPoint(),back=$('status').querySelector('[data-act=last]');
 back.classList.toggle('rvSeat',!!point.seat);
 back.textContent='↩ '+point.label;back.title=point.title||point.label;
 $('pet').hidden=!S.pet||S.wide&&!S.hidden;
 if($('petHome'))$('petHome').hidden=!S.pet||S.guest;
 if($('localMail'))$('localMail').hidden=S.guest;
 $('pet').classList.toggle('carry2',S.tasks.crab===2);$('pet').classList.toggle('carry3',S.tasks.crab===3);
 $('pet').classList.toggle('ticket',!!S.tasks.crab);
 Q.updatePet?.();
 $('soundKey').textContent=S.sound.all?'静音':'♫';
 $('time').textContent=Q.playerStamp().slice(11)||gameTime();
 const starKey=visitKey(current),saved=!S.guest&&S.stars.includes(starKey),starLabel=S.guest?'回校对席后可收藏':(saved?'取消收藏':'收藏')+(starKey===current.id?'当前页':'这一楼');
 $('star').textContent=saved?'★':'☆';$('star').setAttribute('aria-pressed',saved);
 $('star').title=starLabel;$('star').setAttribute('aria-label',starLabel);$('star').disabled=S.guest||current.id==='dead';
 const glow=S.loops>=4&&here().id!=='missing';
 $('light').classList.toggle('lit',glow);
 $('light').textContent=glow?'✦ 提示':'提示';
 $('receipt').hidden=!S.shot||here().id==='camera'||!S.clues.path||S.guest;
 $('receipt').textContent=$('receipt').hidden?'':'08.16　收件照 · 票在'+(S.side==='L'?'左':'右');
 setDutyNote();
 $('where').textContent=S.guest?'游客浏览中':S.ending?'回访 · '+endingNames[S.ending]:(P[current.id]?.board||Q.sites[P[current.id]?.site]||'栖川 · 本地');
 const sideStory=Q.sideStory?.();
 const desk=sideStory&&lastDesk(point);
 // 同一页保留原楼的锚点。手机收到相册礼物后，也别把这一楼藏回箭头里。
 const work=desk==='copies'&&Q.pressResume?.();
 const same=!!desk&&point.target?.id===desk&&!(work&&point.target.anchor!=='copies');
 back.classList.toggle('rvFromDesk',same);
 markDesk(!same&&desk);
 $('where').classList.toggle('side-visit',!!sideStory);
 if(sideStory)$('where').textContent='街坊故事 · '+sideStory;
 else if(!S.guest&&!S.ending&&!Q.practicing?.()&&current.id==='photo'&&!S.clues.path)$('where').textContent='替向晚核对停航当天的照片';
 $('where').title=$('where').textContent;
 plug('clock');window.QCWorld?.desktop?.();warnSave()
}
function navUI(){
 const v=here(),id=v.id,t=tab(),photo=['photo','quote','camera'].includes(id)&&!v.full;
 main.hidden=S.hidden;window.QCWorld?.cardSync?.();
 main.classList.toggle('wide',S.wide);main.classList.toggle('short',photo&&!S.wide);
 main.classList.toggle('large-copy',S.size>1);
 $('enlarge').textContent=S.wide?'❐':'□';$('enlarge').setAttribute('aria-label',S.wide?'还原窗口':'最大化');
 $('receipt').classList.remove('fresh');
 document.body.classList.toggle('stationary',S.quiet);
 document.documentElement.style.setProperty('--sz',S.size);
 $('caption').textContent=(S.guest?'游客 ｜ ':'')+(photo?'栖川在线 · 夏末机房':pageTitle(id));
 $('address').value=fadedLink(v)?v.faded:(id==='dead'&&editableAddress(v.typed))||visitAddress(v);$('query').value=String(v.q||'').slice(0,120);
 $('tabs').innerHTML=S.tabs.length<2?'':S.tabs.map((item,i)=>{
  const name=pageTitle(item.stack[item.at].id);
  return `<div class="tab ${i===S.active?'sel':''}">${b('switch',name,i,'','title="'+esc(name)+'" aria-pressed="'+(i===S.active)+'"')}${b('closeTab','×',i,'','aria-label="关闭 '+esc(name)+'"')}</div>`
 }).join('')+b('newtab','＋','','','aria-label="新标签"');
 $('tabs').querySelector('.sel')?.scrollIntoView({block:'nearest',inline:'nearest'});

}
function render(target=false,locateAnchor=true){
 const v=here(),id=v.id;
 plug('leave');plug('arrive',v);navUI();badge();
 document.querySelector('[data-act=back]').disabled=tab().at===0;
 document.querySelector('[data-act=forward]').disabled=tab().at===tab().stack.length-1;
 activeHit=Array.isArray(v.hits)?v.hits.filter(x=>typeof x==='string'):[];cacheResults=[];
 const guestBar=S.guest?`<div class="visitor"><span>游客浏览 · 只读</span>${b('exitGuest',privateVisit(id)?'回校对席':'用校对席打开本页')}${privateVisit(id)||id==='correction'?'':b('exitGuest','回读者版','return')}</div>`:'';
 let html='';
 if(id==='start')html=directory();
 else if(id==='roll'&&Q.roll)html=Q.roll(v);
 else if(id==='den'&&Q.den)html=S.guest?privateDesk():Q.den(v);
 else if(id==='atlas'&&Q.atlas)html=Q.atlas(v);
 else if(id==='gallery'&&Q.gallery)html=frame('pic',Q.gallery(v));
 else if(id==='badges'&&Q.badges)html=S.guest?privateDesk():frame('forum',Q.badges(v));
 else if(id==='almanac'&&Q.almanac)html=Q.almanac(v);
 else if(id==='search')html=searchView(v);
 else if(id==='missing'||id==='dead')html=missing(id==='dead'?{...v,missing:true}:v);
 else if(S.guest&&(P[id]?.visibility==='desk'||['camera','release','relay'].includes(id)))html=privateDesk();
 else if((id==='photo'||id==='quote'||id==='camera')&&!v.full)html=front(id);
 else if(id==='correction')html=visitorPage();
 else if(id==='mailbox')html=S.guest?privateDesk():inbox();
 else if(P[id]&&pageAllowed(P[id]))html=readPage(P[id]);
 else html=missing({site:P[id]?.site||'forum',missing:true});
 paper.dataset.page=id;paper.innerHTML=guestBar+html;
 hydrate(paper);
 window.QCWorld?.decorate?.(paper,v);
 window.QCWorld?.readPage?.(paper,v);
 window.QCWorld?.yearsPage?.(paper,v);
 window.QCWorld?.casePage?.(paper,v);
 // 游客看到的楼层较短。先去掉校对席控件，避免刷新时按另一种高度定位。
 if(S.guest){
  for(const item of paper.querySelectorAll('[data-go=release],[data-go=mailbox],[data-go=sub],[data-go=relay],[data-go=camera],[data-act=clip],[data-act=member],[data-act=original],[data-act=relay],[data-act=match],[data-act=wrongAvatar]'))item.remove();
 }
 if(S.guest&&S.ending.startsWith('x'))for(const link of paper.querySelectorAll('[data-go=topic]'))link.remove();
 paper.scrollTop=v.top||0;
 if(target&&v.anchor&&locateAnchor){
  const el=document.getElementById('r-'+v.anchor);
  if(el&&paper.contains(el))paper.scrollTop+=el.getBoundingClientRect().top-paper.getBoundingClientRect().top-12;
 }
 if(target&&locateAnchor&&v.toReply&&!S.guest&&Q.hasEcho?.(v.anchor||id)){
  // 一页可能收到好几封信。只为点开的那一封找邮戳，按楼号来的读者仍从原文读起。
  const note=paper.querySelector('[data-echo-for="'+(v.anchor||id)+'"]');
  if(note){
   const box=paper.getBoundingClientRect(),card=note.getBoundingClientRect();
   const stamp=note.querySelector('.post-received,.nws-letter');
   const spot=stamp&&card.height>paper.clientHeight-24?stamp.getBoundingClientRect():card;
   if(spot.top<box.top||spot.bottom>box.bottom)
    paper.scrollTop+=spot.top-box.top-Math.max(12,(paper.clientHeight-spot.height)/2)
  }
 }
 if(target&&v.lastReply&&id==='seek'){
  const last=$('r-seek-end');
  if(last){
   const start=$('r-renew-2022'),dy=last.getBoundingClientRect().bottom-paper.getBoundingClientRect().bottom;
   if(start)paper.scrollTop+=Math.max(dy+14,start.getBoundingClientRect().top-paper.getBoundingClientRect().top-12)
  }
 }
 if(target&&!S.hidden&&document.activeElement!==$('query'))paper.focus({preventScroll:true});
 if(!cacheResults.length&&v.id==='search'&&v.q&&!v.emptySeen&&!paper.querySelector('.station-links,.den-way [data-go]')){v.emptySeen=true;S.loops+=2;badge()}
 plug('after',v);
 if(target&&locateAnchor)Q.revealPlay?.(v);
 Q.restoreReading?.(v,target);
 if(id==='show')Q.readPostNumber?.();
 persist()
}
function refresh(){
 rememberScroll();render()
}
function frame(site,body,attr=''){
 return `<section class="web ${site}" id="web" ${attr}>${Q.mast(site)}<div class="sheet">${body}</div></section>`;
}
function links(data){
 return data?.length?`<div class="choices">${data.filter(([id])=>!R[id]||pageAllowed(R[id])).map(([id,label])=>a(id,label)).join('')}</div>`:'';
}
function directory(){
 const desc={forum:'随便聊聊  /  摄影  /  跳蚤市场',pic:'每晨换图，旧底片请在交接簿查询',home:'串门踩一踩，别忘了带走小蟹',dv:'露天放映 · 借一把折椅给你',press:'找旧新闻、剪报与读者来信',radio:'内河频率 · 留言点歌和后台带',room:'北栈渡口 · 馆藏开放目录'};
 return `<section class="local"><h1>栖川上网导航</h1>${Q.atlasCard?.()||''}${Q.denWay?.()||''}${columnButtons()}<div class="shelf">${Object.entries(Q.sites).map(([id,name])=>`<button data-go="${id}">${icon(iconsBySite[id])}<span><b>${name}</b><small>${desc[id]}</small></span></button>`).join('')}</div><h2>常用地址</h2>${links([['photo','北栈 · 摄影帖'],['camera','我的投稿'],['search','搜全城'],['correction','看看今天的专题']])}<div class="choices">${b('newtab','另开一页')}${b('more','收藏夹 / 最近关闭')}${b('storage','存档与重玩')}</div></section>`
}
// 游客可以留在所读的楼层切回校对席。把同一楼的位置作为基准，避免交互区展开后跳位。
function privateVisit(id){
 return P[id]?.visibility==='desk'||['camera','release','relay','mailbox','badges','den'].includes(id)
}
function exitVisitor(mode){
 if(!S.guest)return;
 const v=here(),id=v.id;
 const top=paper.getBoundingClientRect().top;
 const mark=[...paper.querySelectorAll('[data-record]')].find(el=>el.getBoundingClientRect().bottom>top+10);
 const dy=mark?.getBoundingClientRect().top-top;
 const oldTop=paper.scrollTop;
 shut();S.guest=false;
 if(S.guestReading){
  for(const page of S.guestReading)if(!S.visited.includes(page))S.visited.push(page);
  delete S.guestReading
 }
 if(['nws','sbt','pcd'].includes(S.wall))wallpaper();
 if(mode==='return'||privateVisit(id)||!R[id]&&!owns(builtins,id)||id==='topic'&&S.ending.startsWith('x'))return go('correction');
 S.hidden=false;
 // “在本页摆机位”明确要求操作相机。只读工具栏切换身份时，仍以原楼为准。
 const toMap=mode==='here'&&id==='show';
 if(toMap)v.focusCamera=true;
 v.top=toMap?0:oldTop;
 recordVisit();render();
 const target=!toMap&&mark&&$(mark.id);
 if(target&&oldTop>0)paper.scrollTop+=target.getBoundingClientRect().top-paper.getBoundingClientRect().top-dy;
 const first=mode==='here'&&paper.querySelector('[data-act=pawPeek],[data-act=optFlip],[data-act=optCheck],[data-act=optRoll],[data-act=original]');
 if(first)focusChoice(first);else paper.focus({preventScroll:true});
 persist()
}
function visitorTip(r){
 if(!S.guest||r.id!==r.page)return '';
 const pair={
  pawLane:['游客只能看复绘图。','在本页揭纸'],
  l62:['游客只能读印样说明。','回本页翻看背签'],
  show:['这里只能看放映单。','在本页摆机位'],
  blue:['游客只能看目录。','在本页核对蓝单'],
  print:['游客可以展开原件，核对题名要回校对席。','在本页核原件'],
  copies:['游客可以翻阅摘抄。','在本页核对出处'],
  proof:['游客看到的是付印记录。','在本页试排标题'],
  deck:['游客可以翻看公开资料。','回本页核听']
 }[r.id];
 if(!pair&&!Q.streetPage?.(r.id))return '';
 const [note,verb]=pair||['游客只能浏览，操作进度留在校对席。','回本页继续'];
 return `<div class="guest-action"><span>${note}</span>${b('exitGuest',verb,'here','tool')}</div>`
}
function pressCorrected(){return S.guest&&S.ending[0]==='c'}
// 档案标题保留迁站时的文字，校记与原档分栏，互不覆盖。
function seekHeading(){return pressCorrected()?'找拍黄雨衣的姑娘':P.seek.title}
function privateDesk(overlay=false){
 const stay=overlay&&!privateVisit(here().id)&&here().id!=='correction';
 const actions=stay?b('exitGuest','切回校对身份')+b('exitGuest',S.ending?'回交班回执':'回游客版试样','return','jump'):b('exitGuest','回校对席');
 return '<section class="local"><h1>这是值班席的页面。</h1><p>访客只能看公开内容。</p><div class="choices">'+actions+'</div></section>';
}
// 只给输错的站内地址指路。迁站的旧小屋另有原帖和核验入口。
const lostStops={
 forum:['这条帖子找不着了。回版上翻翻？',['badges','论坛勋章'],['photo','摄影版'],['copies','读者剪报桌']],
 home:['门牌没对上。可以先找找邻居。',['den','我的风铃小屋'],['roll','街坊通讯录'],['home','小屋首页']],
 pic:['相册里没这一页。来看看别的底片吧。',['gallery','图床壁纸'],['ledger','图栏交接簿'],['finDesk','小窗看图']],
 dv:['这卷片子不在架上。后排还有空位。',['show','放映单'],['guest','后排留言板'],['capDesk','借一阵风 · 接片头']],
 press:['这页没装订进来。去报社翻翻旧刊吧。',['almanac','往年今日'],['offline','晚班图袋'],['errata','读者勘误']],
 radio:['这个频率收不到。试试隔壁的台？',['schedule','节目表'],['jukPlay','蓬蓬点唱机'],['frqDial','旧收音机']],
 room:['目录里没有这个号。来窗口问问吧。',['register','馆藏目录'],['pcdPair','九号窗口'],['room','资料室首页']]
};
function missing(v){
 const site=owns(Q.sites,v.site)?v.site:'home';
 const entry=fadedLink(v);
 const repair=entry?`<div class="lost-repair">${a(entry.to,entry.label+' ↗')}</div>`:'';
 const [note,...stops]=v.missing&&v.fromStation&&owns(lostStops,site)?lostStops[site]:[];
 const offers=stops.filter(([id])=>!(S.guest&&['den','badges'].includes(id))&&(owns(builtins,id)||pageAllowed(R[id])));
 const more=offers.length?`<nav class="lost-links" aria-label="站内去处">${offers.map(([id,title])=>a(id,title+' ↗')).join('')}</nav>`:'';
 return frame(site,`<article class="lead"><div class="error404">404</div><h1>${v.missing?'没找到这个地址。':'此人不存在。'}</h1><p>${entry?.why||note||(v.missing?'这台电脑只连着栖川七站。试试站内检索，或从导航页重新找起。':'风铃小屋 · 主页未能载入。')}</p>${repair}${more}<div class="choices">${v.missing?a('start','栖川导航'):a('migrate','查迁站说明')+a('seek','回 3716')+a('rules','续挂规则')}${b('siteSearch','站内搜索',site)}</div></article>`)
}
function floorNumber(r){
 const rows=P[r.page].rows;
 return rows.filter(pageAllowed).indexOf(r)+2
}
function searchFor(q='',opt={}){
 const term=q.trim().slice(0,100);
 Q.noteSearch?.(term,opt);
 go('search',{q:term,...opt,findGuest:!!S.guest})
}
function searchView(v){
 if(S.guest&&!v.findGuest){v={id:'search',findGuest:true};$('query').value=''}
 const q=String(v.q||''),site=owns(Q.sites,v.site)?v.site:'',year=v.year||'',author=v.author||'',fold=v.fold!==false;
 const has=!!(q||site||year||author),res=has?Q.find(q,{site,year,author,fold,allowed:pageAllowed}):[];
 Q.orderSearchPage(v,res);
 cacheResults=res;
 const n=Math.max(0,Math.min(Math.floor((res.length-1)/10),Number(v.n)||0));
 const suggestions=res.length?[]:Q.suggest(q);
 const pickOpt=(entries,chosen)=>entries.map(([key,val])=>`<option value="${esc(key)}" ${key==chosen?'selected':''}>${esc(val)}</option>`).join('');
 const changed=Q.searchNotices(q,v,res),extra=columnButtons(q,site);
 const direct=!site&&!author&&!year&&Q.deskQuery?.(q);
 const place=!site&&!author&&!year&&!direct&&window.QCWorld?.photoShop?.(q,'jump');
 const direction=direct==='duty'?dutyAnswer():place&&!res.length?'<div class="rack station-links">'+place+'</div>':'';
 const foldFilters=Q.compactReading?.()||innerWidth<=620||S.size>=1.5;
 const filtersOpen=v.open?.includes('find/filters')||site||year||author||!fold;
 const inner=`<header class="find-head"><h1>${site?esc(Q.sites[site])+'　/　站内检索':'栖川在线　/　搜全城'}</h1>${Q.searchTrail(v)}</header>
 <form id="filter" class="filters" role="search">
 <input type="search" aria-label="关键词" name="q" placeholder="词语、帖号、@网友" maxlength="100" value="${esc(q)}">
 <button class="primary">查找</button>
 ${foldFilters?`<details class="find-filters" data-expand="find/filters" ${filtersOpen?'open':''}><summary>筛选与合并</summary>`:''}
 <div class="find-options">
 <select name="site" aria-label="网站"><option value="">全部网站</option>${pickOpt(Object.entries(Q.sites),site)}</select>
 <select name="year" aria-label="年份"><option value="">全部年份</option>${pickOpt(Q.searchYears(pageAllowed).map(y=>[y,y]),year)}</select>
 <input aria-label="作者昵称" name="author" placeholder="作者昵称" size="8" maxlength="36" value="${esc(author)}">
 <label><input type="checkbox" name="fold" ${fold?'checked':''}> 合并重复项</label></div>${foldFilters?'</details>':''}</form>
 ${changed}${direction}
 ${!direct?Q.searchExtras(v,res,n):''}
 ${extra}${!extra&&!direct?(Q.atlasSuggest?.(q,site,res.length)||'')+(Q.denFind?.(q,site,author,res.length)||''):''}
 ${has&&(!direction||res.length)?`<div class="rack" role="status"><span class="byline">${res.length?'找到 '+res.length+' 项 · 第 '+(n+1)+' 页':extra?'上面可以直接打开栏目。原帖和回帖里没找到同名内容。':'这组条件没有找到记录。'}</span>${site||year||author?b('search','清掉筛选',q):place||''}</div>`:''}
 ${Q.searchRows(v,res,n)}
 ${!res.length&&!extra&&!direction?`<p>${has?'换个叫法，或只留一个词。':'也可以搜年份、楼主名字，或加空格同时查几个词。'}</p><div class="choices">${suggestions.map(x=>b('search',x,x)).join('')}</div>`:''}
 <div class="threadEnd">${n>0?b('page','← 上页',n-1):''}${(n+1)*10<res.length?b('page','下一页 →',n+1):''}</div>`;
 return site&&!res.length?frame(site,`<article class="lead find-page">${inner}</article>`):`<section class="local find-page">${inner}</section>`;
}

function who(name){
 return Q.people[name]?.id||(name==='二两冰'?'missing':'')
}
function pinButton(r){
 const picture=(r.id==='old'||r.id==='now')&&here().id===r.id;
 const has=S.clips.some(c=>c.id===r.id&&(!picture||!savedPhotoVia(c)||savedPhotoVia(c)===r.id));
 const hint=picture?'夹整张和图注。只摘一句时先选中文字。':'可以先选中一段文字';
 return b('clip',has?'已摘录 ＋':picture?'＋ 夹图文':'＋ 摘录',r.id,has?'chip clipped':'chip','title="'+hint+'"');
}
function byline(r,n){
 const id=who(r.author),ico=Q.people[r.author]?.ico||iconsBySite[r.site];
 const author=`<button class="signed" ${id?'data-go="'+esc(id)+'"':'data-act="author" data-val="'+esc(r.author)+'"'}>${icon(ico)}${Q.highlight(r.author,activeHit)}</button>`;
 const cats=r.id==='migrate-1'&&!S.guest&&!practice?b('wrongAvatar','两姐妹的会员号','','chip'):'';
 return `<div class="by">${author}${cats}${n?'<span>'+n+' 楼</span>':''}${r.member?b('member','会员号',r.id,'chip'):''}<time>${dateLink(r)}</time>${pinButton(r)}</div>`
}
// 多年后的补链与当时发帖人给出的地址分开显示，不把修复记录写成历史发言。
function archiveLinks(r){
 const original=[],later=[],seen=new Set();
 function add(pair,extra){
  const [id]=pair,doc=R[id];
  if(seen.has(id)||doc&&!pageAllowed(doc))return;
  seen.add(id);
  // 原帖嵌入的固定图址随帖发出。该地址当前提供的文件可以晚许多年。
  const fixedImage=r.imageRef===id&&r.url&&r.url===doc?.url;
  const when=fixedImage?r.at:doc&&[doc.publicAt,P[doc.page]?.publicAt].sort().at(-1);
  if(extra||when&&when>r.at&&r.id!==r.site)later.push(pair);
  else original.push(pair)
 }
 for(const pair of r.links){
  // 读者给编辑部的是剪下来的报角。完整的号码要到原刊、节目单或原楼里查。
  if(r.id==='topic'&&pair[0]==='seek'&&!Q.hasPostNumber()&&!S.guest&&!S.ending&&!practice)
   add(['show','失物版 37□□ · 查代读记录 ↗'],false);
  else add(pair,false)
 }
 for(const pair of Q.more[r.id]||[])add(pair,true);
 if(r.id===r.site&&Q.shopfront)return links(original)+Q.shopfront(r,later)+(r.id==='home'?(Q.denWay?.()||''):'');
 const title=r.id===r.site?'街坊推荐':'旧站补链';
 return links(original)+(later.length?'<aside class="added-links" aria-label="'+title+'"><span>'+title+'</span>'+links(later)+'</aside>':'')
}
// 让人知道翻开后能读到什么。旧站杂页沿用站内通用的折页名。
// 附件不是楼主原话。把借据、台本等写在封套上，免得和「原帖和回复」混在一起。
const pageDetailNames={
 pktFirst:'夜班记录',ponyStall:'桌边棋谱',slvGone:'架子底下',dplTurn:'格子笔迹',
 btlFloatPic:'试色纸背面',votPlans:'图样细节',tosPhoto:'相片背注',finPocket:'小图栏第七格',brfSign:'夹子的位置',
 slvPrint:'桥湾相册',hctSample:'栗色线样',ponySlip:'周三寄存簿',rskFloor:'镜头方位',dplRoll:'布光手记',
 arcLeaf:'杯垫背面',ltnMarket:'沿街手记',mlkPhoto:'旧箱尺寸',help:'贴图与图号',brfSlip:'两张纸头',
 lkrPair:'扇面合照',trnWindow:'相片时刻',cnrEdge:'广告编号',mdmCard:'垫纸上的时间',
 tosWindow:'镜头外的摊位',tosRush:'小样画幅',oacStitch:'银幕正背',rhsLine:'五月排练单',votStill:'样片留言',
 rhsClass:'四月试映',lioCheck:'机位手记',reutable:'拍摄手记',pktLesson:'接球动作',tosFrame:'元宵侧拍',
 hctCut:'逐秒看画面',rhsMark:'社课日记',
 ponyRoom:'木马旧事',ltnSock:'去年那双袜子',
 pxdRoll:'围裙针脚',movKitchen:'借用存根',dplPouch:'三张背面',sodEast:'棚里的纸片',dyrCopy:'借展清单',
 lkrTear:'余纸背记',spnParcel:'当日存件',mrbSheet:'雨天班手抄页',arcRule:'鼠标课规则',lkrTags:'两种纸签',
 slvRods:'用秤方法',sbtClock:'停表记录',imeFind:'展台附条',lexClass:'手写说明',ocmCard:'两卷袋签',
 pktList:'三格抄本',pcdStamp:'木柄来历',trnPlan:'第七柜展签',pgrSheet:'夹页原话',lkrList:'六窗登记',
 mlkStub:'骑缝印',mlkCopy:'交车簿原文',pgrBook:'抄本说明',frqMap:'三张图的位置',slvYard:'三包纸签',
 mrbClass:'复写纸用法',rskBulb:'失物簿',clnBill:'修补单摹本',movRule:'随车借物册',penStub:'捐件记事',
 pktFold:'放假步骤',typBook:'上机练习',clnList:'九号封登记',sodFlip:'正反抄件',dyrSleeve:'随箱旧纸',
 lkrPeg:'银杏叶编号',
 clnErr:'借阅页',clnNews:'九月二日原报',lexFood:'油条摊的说法',cnrOrders:'B4付印登记',oacWest:'报亭转贴',
 cbxRing:'亭里的声音',wedPaper:'茶馆请帖',mlkRetire:'旧箱交接',ktfPress:'另一封信',wthFold:'十二月剪报',
 penMeet:'摄影手记',rskSlip:'街角一课',slvPickup:'收条存根',wedInk:'桌牌原样',ponyPress:'D3原版',
 clnFine:'第一张条子',mlkErr:'展板说明',pcdAd:'五月摊期',bkfFair:'换书会启事',choPaper:'小报付印记',
 mlkPaper:'退瓶通知',clnOpen:'医院地址',trnBox:'厂志杂记',ndlPrint:'夜市联办启事',bkfError:'读者手稿',
 cbxAsk:'亭里人原话',cnrSlip:'补条交付簿',dyrCall:'读者会启事',pgrBand:'九月节目单',slvNews:'收纸手记',
 bthRoll:'两条底片',brfAnswers:'早饭问答',btlNotice:'旧台历',dyrColumn:'报尾存样',frqPay:'补扇摊的回话',
 nctClip:'节目小报',penPair:'照片背题',clnAsk:'来信节选',bthNews:'小启下方',slvNotice:'收旧规矩',
 lkrPress:'另一份招领',frqNote:'来稿角',crnFair:'摊主的办法',
 imeTin:'两遍播词',blbAir:'大姐的原话',reusignal:'值班时刻表',tosMic:'话筒架借条',mlkTips:'来信附图',
 nctList:'六格台本',ktfCast:'当班记录',votOld:'旧投票办法',blbRadio:'试音记录',mlkWake:'早班征集',
 btlLamp:'试灯手记',cbxReplay:'碰面记录',lexVoices:'图书角来信',wedCast:'节目单',rodSound:'听写纸',
 nctShow:'九月六日台本',hctClose:'合片手记',tosBack:'展品交还单',votNew:'图样来信',rskLine:'临时节目',
 mlkClick:'准播范围',lexReplay:'话筒前原话',spnRead:'早班抄本',tosTin:'袋口清单',pcdRead:'小画家回话',
 blbTape:'带头声音',lexAir:'两次试念',wedCall:'收市后短讯',pgrRain:'听写页',trnChime:'节目手记',
 imeWire:'话筒外的对话',pcdSlip:'拆信清单',
 sub:'展开原件',print:'展开原件',migrate:'会员号与旧帖标题',rules:'结帖和代转办法',
 source:'B4 版署名与引文号',reprint:'网摘稿源与原栏',proof:'付印单上的三个时间',
 errata:'读者附签与原话',topic:'旧版资料袋',offline:'当晚的存图记录',show:'完整节目单'
};
function article(r,n,isFirst=false){
 if(r.id==='topic'&&S.guest)return `<article class="lead ed-reader" id="r-topic" data-record="topic">${visitorNotice()}</article>`;
 if(r.id==='offline'&&S.guest){
  const catalog=Q.visitorRecord(r);
  return `<article class="lead" id="r-offline" data-record="offline">
   <h1>${Q.highlight(catalog.title,activeHit)}</h1>${byline(r,n)}
   <p class="quote-text">${Q.highlight(catalog.text,activeHit)}</p>
   <div class="choices">${S.ending.startsWith('c')?a('correction','读本期更正 ↗'):a('press','翻当日晚报 ↗')}</div></article>`
 }
 const showDetail=here().open?.includes?.(r.id);
 const sealed=r.manualOpen&&!showDetail&&(S.guest||Q.foldHead());
 const archived=Q.archivedPress(r.id),oldIssue=archived&&r.id==='source';
 const reveal=!archived||Q.lookingUpOldCopy(activeHit);
 const mark=sealed?'':Q.highlight(r.detail,reveal||showDetail?activeHit:[]);
 const expand=r.detail&&(showDetail||!r.manualOpen&&mark.includes('<mark>'));
 const detailName=oldIssue?'旧图注已撤 · 查看 2011 年 B4 原件':pageDetailNames[r.id]||(r.site==='pic'?'查看详细参数':'展开全文');
 const extra=r.detail?`<details data-expand="${r.id}" ${expand?'open':''}><summary>${detailName}</summary><blockquote ${sealed?'data-find-sealed':''}>${mark}</blockquote></details>`:'';
 const title=isFirst?`<h1>${Q.highlight(archived?pageTitle(r.id):r.title,activeHit)}${r.id==='seek'?Q.seekMark():''}</h1>${r.id==='seek'?Q.seekCorrection():''}`:'';
 const note=r.id==='migrate-3';
 let quote=`<p class="quote-text">${Q.highlight(r.text,activeHit)}</p>`;
 if(r.id==='reprint'&&archived){
  const open=here().open?.includes('oldWire')||reveal&&quote.includes('<mark>');
  quote=`<details class="ed-archive" data-expand="oldWire"${open?' open':''}><summary>查看 2011 年网摘原文（更正前）</summary><b>${Q.highlight(r.title,activeHit)}</b>${quote}</details>`
 }
 // 从一般的搬家公告来，只先读到通则。亲自敲过门或搜到对应原话，才把旧地址的解释摊开。
 if(r.id==='migrate'&&Q.compactReading()&&!Q.knowsDoor()){
  const split=r.text.indexOf('。')+1;
  const rule=r.text.slice(0,split),body=Q.highlight(r.text.slice(split),activeHit);
  const full=body.includes('<mark>')||here().open?.includes('addressRules');
  const open=full||here().open?.includes('oldAddresses');
  quote=`<p class="quote-text">${Q.highlight(rule,activeHit)}</p>
   <details data-expand="oldAddresses" ${open?'open':''}><summary>风铃小屋迁站说明</summary>
    <p>小屋另办搬家。查个人页，先试旧门牌。</p>
    <details data-expand="addressRules" ${full?'open':''}><summary>查报错原因</summary><p>${body}</p></details>
   </details>`
 }
 const special=storyBlock(r,n);
 const more=plug('block',r,n);
 const linked=archiveLinks(r);
 const sig=Q.people[r.author]?.sig;
 return `<article class="${isFirst?'lead':'reply'} ${here().anchor===r.id?'located':''}" id="r-${r.id}" data-record="${r.id}">
 ${title}${byline(r,n)}
 ${plug('visual',r)}
 ${note?`<details class="archive-supplement" data-expand="transfer"${here().open?.includes('transfer')?' open':''}><summary>老贺补记 · 失物版 3716</summary>${quote}</details>`:quote}${extra}
 ${special}${visitorTip(r)}${more}${linked}
 ${!isFirst&&sig&&r.site==='forum'&&!r.renew?'<div class="signature">'+esc(sig)+'</div>':''}
 </article>`;
}
function readPage(p){
 let html=plug('before',p)+article(p,p.site==='forum'?1:0,true);
 if(p.id===p.site)html+=Q.portal(p);
 const seek=p.id==='seek',merged=!S.guest&&p.id==='copies'&&S.clues.fold&&!here().all;
 const visible=p.rows.filter(pageAllowed);
 const floors=new Map(visible.map((r,i)=>[r,i+2]));
 let rows=visible.filter(r=>(!here().only||r.author===p.author)&&(!merged||r.root!=='source'));
 if(S.ending==='cs'&&seek)rows=rows.filter(r=>!r.renew||r.at.slice(0,4)<='2023');
 if(merged&&!Q.compactReading())html+=`<div class="found">收起同源剪报 10 张。${b('unfold','摊开原件')}</div>`;
 if(seek&&here().only)html+=`<div class="rack"><b>只看楼主 · 续挂记录</b>${a('rules','续挂版规')}</div>`;
 html+=rows.map(r=>article(r,floors.get(r))).join('');
 html+=afterThread(p)+plug('tail',p);
 html+=`<div class="threadEnd">${a(p.site,'↑ '+Q.sites[p.site])}${b('siteSearch','在本站找',p.site)}${b('top','回页首')}</div>`;
 return frame(p.site,html,`data-skin="${esc(p.skin||'sea')}" ${p.id==='reprint'?'data-edition="reprint"':''}`)
}
function front(id){
 if(id==='camera')return ticketShot();
 const old=id==='quote',r=old?P.quote:P.photo,reply=old?'quote':'photo-6';
 const [attachment,...original]=P.quote.detail.split('\n');
 const checked=old&&!S.guest&&(S.clues.compared||S.clues.pair||S.clues.path);
 const caption=Q.highlight(P.photo.text,activeHit);
 const source=old?`<p class="ticketAttachment"><b>附件说明</b>${Q.highlight(attachment.replace(/^附件说明\s*/,''),activeHit)}</p>`:
  Q.compactReading()?`<details class="ticketOriginal" data-expand="postCaption"${here().open?.includes('postCaption')||caption.includes('<mark>')?' open':''}>
   <summary>图注</summary><blockquote class="quote-text">${caption}</blockquote></details>`:`<p class="quote-text">${caption}</p>`;
 const previous=tab().stack[tab().at-1];
 const backToPost=previous?.id==='photo'&&!previous.full&&!previous.viewOnly?
  b('back','回 1 楼','','jump'):a('photo','回 1 楼');
 const action=!old?a('quote','看他存下的小图　→','rise'):S.guest?a('old','看小图出处　↗','rise'):
  !checked?b('compare','叠图对照　→','','rise'):
  previous?.id==='ledger'&&!previous.viewOnly?b('back','回图栏交接簿','','rise'):a('ledger','查看图栏交接簿　↗','rise');
 const author=a('cabbage',P.quote.author,'link');
 return `<section class="front ticketPost">
  <div class="forum-bar">${icon('ship')}<strong>${a('forum','栖川在线','')}</strong><span>摄影版 · 2180</span>
   <div class="smallnav">${b('whole','读整帖','photo','')}${a('pic','图床','')}</div></div>
  <div class="content">
   <div class="subject"><b role="heading" aria-level="1">${old?'第 7 楼 · 引用留底':P.photo.title}</b>
    <time class="rvDateStamp" datetime="${r.at.replace(' ','T')}" data-record="${id}"><span>${r.at.slice(0,10).replaceAll('-','.')}</span> <span>${r.at.slice(-5)}</span> <span>${old?author:r.author}</span></time></div>
   <div class="ticketColumn" data-record="${id}">
    <button id="view" data-act="zoom" data-val="${old?'old':'now'}" aria-label="放大看图">${pic(old)}
     <span class="loupe">放大</span><span id="stamp">${old?'2008.08.16':'2023.08.16'}</span></button>
    ${source}
    <div class="ticketSources">${!old?a('now','1 楼图址　'+P.photo.url+' ↗','jump ticketRef'+(previous?.id==='now'?' ticketRefBack':'')):S.guest?'':a('old','小图出处　↗')}${old?backToPost:''}
     ${checked?b('compare','重看叠图','','jump'):''}</div>
    ${old?`<details class="ticketOriginal" data-expand="quoteSource"${here().open?.includes('quoteSource')?' open':''}>
     <summary>原始引用</summary><blockquote>${Q.highlight(original.join('\n'),activeHit)}</blockquote></details>`:''}
   </div>
   <div class="post" data-record="${reply}" id="r-${reply}">
    <div class="speech">${old?'':`<div>${author}<span>7 楼</span>　${R[reply].at.slice(-5)}</div>`}
     <span id="line" class="quote-text">${Q.highlight(R[reply].text,activeHit)}</span></div>${action}
   </div>
  </div></section>`
}
function ticketShot(){
 const f=S.river?.flags||{},done=S.shot,s=done?S.side:chosenSide();
 const shot=`<div id="cameraControls"><strong>把手里的红票放在长椅上。</strong>${['L','R'].map((k,i)=>b('moveTicket',i?'右端':'左端',k,'tool','aria-pressed="'+(s===k)+'"')).join('')}<button data-act="shoot" class="rise">${icon('image')}按快门</button></div>`;
 const outcome=!done?shot:f.webMessage?QCWorld.ticketMessage()+QCWorld.button('openTicket','摄影版 · 北栈，最后一班　↗','rise'):
  QCWorld.ticketReceipt()+(f.webReceipt?QCWorld.button('webTomorrow','次日　读值班消息　›','rise'):a('photo','回到摄影帖　↗','rise'));
 return `<section class="front ticketShot">
  <div class="forum-bar">${icon('image')}<strong>小港图床</strong><span>重拍组${done?' · 投稿回放':''}</span></div>
  <div class="content">
   <div class="subject"><b role="heading" aria-level="1">同一把长椅</b>${!done||f.webMessage?'<time>2023.08.16　18:52</time>':''}</div>
   ${!done?'<p>北栈停航十五年，小港征片。拍下长椅，带件自己的东西入镜。</p>':''}
   <button id="view" data-act="${done?'zoom':'flip'}" data-val="now" aria-label="红票在${s==='L'?'左':'右'}边，点击${done?'放大':'换边'}">${pic(false,'',s)}<span class="loupe">${done?'放大':'换边'}</span><span id="stamp">2023.08.16</span></button>
   ${outcome}
  </div></section>`
}
function more(){
 if(S.guest)return modal('游客浏览中',`<p>收藏夹和访问记录留在校对席。这里能逛街坊公开的网页。</p><div class="choices">${b('exitGuest','回校对席')}${a('start','上网导航')}${b('newtab','＋ 新标签')}${b('settings','字号与声音')}</div>${Q.atlasQuick?.()||''}${Q.denWay?.()||''}`);
 const key=visitKey();
 const shelf=(xs,make)=>xs.length?'<div class="shelf">'+xs.map(make).join('')+'</div>':'<small>暂无记录</small>';
 modal('收藏夹与历史',`<div class="choices">${b('newtab','＋ 新标签')}${key==='dead'?'':b('star',$('star').title)}${b('settings','字号与声音')}${b('storage','存档')}</div>
 ${Q.doorLink?.()||''}${Q.atlasQuick?.()||''}${Q.denWay?.()||''}<h3>我的收藏</h3>${shelf(S.stars.filter(id=>!R[id]||pageAllowed(R[id])&&pageAllowed(P[R[id].page])),id=>a(id,pageTitle(id),''))}
 <h3>最近关闭</h3>${shelf(S.closed,(t,i)=>b('restore',pageTitle(visitKey(t.stack[t.at])),i,''))}
 <h3>最近访问</h3>${shelf(tab().stack.slice(0,tab().at).reverse().slice(0,8),(v,i)=>b('history',pageTitle(visitKey(v)),-1-i,''))}`)
}
function settings(){
 const desktop=S.river?.flags?.pc||hasRead('photo')||S.clues.path||S.ending||
  S.wall!=='sky'||S.pet||(!window.QCWorld?.live()&&here().id!=='camera');
 const sliders=Object.entries({music:'配乐',world:'环境与船钟',keys:'按键与提示'}).map(([key,name])=>`<label for="s-${key}">${name}</label><input id="s-${key}" data-volume="${key}" type="range" min="0" max="100" value="${S.sound[key]}"><output for="s-${key}">${S.sound[key]}%</output>`).join('');
 modal('值班电脑　/　声音与显示',`${window.QCWorld?.preferencePanel?.()||''}<div class="choices">${b('mute',S.sound.all?'取消静音':'全部静音')}${b('motion',S.quiet?'恢复动画':'暂停动画')}</div>
 <div class="controls">${sliders}</div>${plug('soundPanel')}
 <h3>网页字号</h3><div class="choices">${[1,1.25,1.5,2].map(n=>b('size',n*100+'%',n,'tool','aria-pressed="'+(n===S.size)+'"')).join('')}</div>
 ${desktop?`<div class="choices">${b('wall','夏末机房','sky')}${a(Q.gallery?'gallery':'pic','去图床挑壁纸')}${S.pet?b('rest','让小蟹回家'):a('cabbage','去领小蟹')}</div>`:''}`)
}
function endingBook(){
 if(S.guest||Q.practicing?.())return '';
 const all=Object.keys(endingNames);
 const marks=all.map(k=>seenEndings.has(k)?
  `<li class="seen">${QCWorld.filmButton(k)}</li>`:'<li>未见</li>').join('');
 const tip=endingsTemporary||!storageOK?'临时记录，离开前请导出备份。':'点片名重看。回到发布前或重新开始，已见记录都会保留。';
 return `<section class="ending-book"><h3>已见过的回访<span>${seenEndings.size} / ${all.length}</span></h3>
  <ul>${marks}</ul><small>${tip}</small></section>`
}
function storage(){
 modal('我的存档',`<p>${conflict?'另一个窗口已更新进度。这里仍可继续玩、导出备份，关闭后临时进度会丢失。':storageOK?'自动存档已启用。当前进度保存在这台电脑的这个浏览器中。':'当前只能临时保存。离开前请导出备份。'}</p>
 <p>浏览到「${esc(pageTitle(here().id))}」 · ${S.clips.length} 份摘录</p>
 <div class="choices">${b('export','导出个人备份','','primary')}${b('import','导入备份')}${conflict?b('freshCopy','改读其他窗口的存档'):''}</div>
 ${endingBook()}
 ${Q.routeShelf()}
 <h3>发布前的独立存档</h3><p>${before?'还记得信封没封口的时候。':'进入最后的发布预览时自动留一份。'}</p>
  <div class="choices">${before?b('before','回到发布前'):''}${b('reset','新开一夜')}${S.guest||practice?'':b('replayOpening','重看片头')}${nightCopies()}</div>`)
}
