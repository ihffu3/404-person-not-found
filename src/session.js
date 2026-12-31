'use strict';
// 游标与草稿一起入档。没有网络请求，页码与定位只在这台虚构电脑里解析。
const esc=Q.esc, R=Q.records, P=Q.pages;
const SLOT='qichuan.desk.1', FALLBACK=SLOT+'.previous', BEFORE=SLOT+'.postbox';
const LEGACY_COPY=SLOT+'.before-river-refit';
const endingNames={cs:'已解决',xs:'仅你可见',ch:'勘误',xh:'此人不存在'};
// 只收下已发布分支的代号。回到发布前时，信件、回帖和游客页仍完全由当前存档决定。
const ENDINGS=SLOT+'.endings',seenEndings=new Set();
let endingsTemporary=false;
function addSeen(ids){
 if(Array.isArray(ids))for(const k of Object.keys(endingNames))if(ids.includes(k))seenEndings.add(k)
}
function readSeen(raw){
 if(!raw||raw.length>1024)return;
 try{addSeen(JSON.parse(raw))}catch{} // 单独损坏的回访册不影响游戏进度。
}
function rememberEndings(extra){
 if(practice)return;
 addSeen(extra);addSeen([S.ending]);
 if(!storageOK)return;
 try{
  const old=localStorage.getItem(ENDINGS);
  readSeen(old);
  if(!seenEndings.size)return;
  const value=JSON.stringify([...seenEndings]);
  if(value!==old&&writable())localStorage.setItem(ENDINGS,value);
  endingsTemporary=false
 }catch{endingsTemporary=true}
}
const freshVisit=(id,options={})=>({id,top:0,anchor:'',...options});
const freshTab=(id,options)=>({stack:[freshVisit(id,options)],at:0});
function newState() {
 return {
  v:1,tabs:[freshTab('camera')],active:0,closed:[],lastFloor:null,visited:[],hidden:false,wide:false,
  river:{mode:'story',scene:'opening',x:240,y:212,flags:{preferences:1},picks:[],paper:'sky',lamp:true},
  side:'L',shot:false,clips:[],pins:[],stars:[],clues:{},tried:{},tasks:{},mail:['hello'],read:[],
  // talk 是第 1 版备份要求的预留音量。目前用逐时字幕，保留它供旧版本读档。
  sound:{all:false,music:23,world:35,keys:35,talk:50},size:1,quiet:reduce,
  wall:'sky',pet:false,lastSite:'',night:0,ending:'',guest:false,ink:{},hint:0,loops:0,
  track:{head:0,offset:0,start:45,end:50,channel:'A'},story:{},savedAt:0
 };
}
const tab=()=>S.tabs[S.active],here=()=>tab().stack[tab().at];
const owns=(obj,k)=>Object.prototype.hasOwnProperty.call(obj,k);
// 游客可以翻转照片、菜单和标尺。翻看的状态只留在这个历史页，不回写校对员的进度。
const visitorPreviews=new WeakMap();
function activityView(key){
 if(!S.guest)return S.tasks;
 const page=here();
 if(!visitorPreviews.has(page))visitorPreviews.set(page,{});
 const view=visitorPreviews.get(page);
 if(!owns(view,key)&&owns(S.tasks,key))view[key]=JSON.parse(JSON.stringify(S.tasks[key]));
 return view;
}
// 只记主线公开资料的页名。游客操作、校对答案和街坊进度都不随之转入。
const reportable=new Set(['seek','missing','migrate','rules','source','reprint','errata']);
function checkState(x){
 const dict=o=>o&&typeof o==='object'&&!Array.isArray(o);
 const word=s=>typeof s==='string'&&s.length<500;
 const goodVisit=o=>dict(o)&&word(o.id)&&/^[a-zA-Z0-9_-]+$/.test(o.id)&&word(o.anchor)&&Number.isFinite(o.top)
  &&(o.typed===undefined||o.id==='dead'&&word(o.typed)&&editableAddress(o.typed)===o.typed)
  &&(o.open==null||Array.isArray(o.open)&&o.open.every(word))
  &&(o.folds==null||Array.isArray(o.folds)&&o.folds.every(word))
  &&(o.deskFocus==null||word(o.deskFocus))
  &&(o.knewSlip===undefined||o.id==='ledger'&&o.knewSlip===true)
  &&(o.streetSeat===undefined||o.streetSeat===true)
  &&(o.fromParcel===undefined||o.id==='seek'&&o.fromParcel===true)
  &&(o.titleSource===undefined||o.titleSource==='sub'||o.titleSource==='print')
  &&(o.hits==null||Array.isArray(o.hits)&&o.hits.every(word))
  &&['q','author','year','site'].every(k=>o[k]===undefined||word(o[k]));
 const clipKey=k=>typeof k==='string'&&k.length<=5000;
 const goodTab=t=>dict(t)&&Array.isArray(t.stack)&&t.stack.length>0&&t.stack.length<=121&&t.stack.every(goodVisit)&&Number.isInteger(t.at)&&!!t.stack[t.at];
 if(!dict(x)||x.v!==1||!Array.isArray(x.tabs)||x.tabs.length>12||!x.tabs.every(goodTab)||!Number.isInteger(x.active)||!x.tabs[x.active]||
   !Array.isArray(x.closed)||!x.closed.every(goodTab)||(x.lastFloor&&!goodVisit(x.lastFloor))||
   ![1,1.25,1.5,2].includes(x.size)||!['L','R'].includes(x.side)||(x.ending&&!owns(endingNames,x.ending)))return false;
 for(const k of ['clips','stars','pins','mail','read','visited'])if(!Array.isArray(x[k]))return false;
 for(const k of ['track','tried','sound','story','ink','tasks','clues'])if(!dict(x[k]))return false;
 for(const k of ['mail','stars','read','visited'])if(!x[k].every(word))return false;
 if(owns(x,'guestReading')&&(!x.guest||!Array.isArray(x.guestReading)||x.guestReading.length>reportable.size||!x.guestReading.every(id=>reportable.has(id))))return false;
 if(x.mail.some(k=>!owns(letters,k))||x.pins.length>2||!x.pins.every(clipKey)||x.clips.length>200)return false;
 if(!['guest','shot','hidden','wide','pet','quiet'].every(k=>typeof x[k]==='boolean'))return false;
 if(![x.hint,x.loops,x.night].every(k=>Number.isSafeInteger(k)&&k>=0)||x.hint>3)return false;
 if(typeof x.sound.all!=='boolean'||!word(x.ending)||!word(x.wall)||!word(x.lastSite)||!['A','B'].includes(x.track.channel))return false;
 for(const k of ['lab','win','sgn','cap','rod','wani','reu','race','stl','plum','impr','mth','pen','sew','cnr','fin','bus','rhs','spn','arc','pony','nct','bell','echo','abc','bkf','ltn','cho','clk','ndl','typ','paw','oac','mov','mrb','umb','kps','atlas','pcd','bth','mlk','ktf','cbx','slv','pkt','tgm','vcr','vot','tos','juk','den','rsk','dpl','crn','pxd','trn','brf','pgr','btl','wth','hct','lkr','lex','bdg','gal','lio','sht','dyr','blb','cln','sod','ime','fly','wed','frq','ocm','inkb','grt','cnd','jog','cht','rbl','mdm','sbt','dlx','lft','nph','dkp','nbg','cmb','srf','flr','glw','wbk','drf','ped','rfl','wnd','elp','ses','skf','jzi','jug','kal','egr','pul','bkp','rly','wve','lgn','smm','mdr','mtg','eht','nws'])if(owns(x.tasks,k)&&!dict(x.tasks[k]))return false;
 if(owns(x.tasks,'incoming')&&(!dict(x.tasks.incoming)||!Object.entries(x.tasks.incoming).every(([k,v])=>x.mail.includes(k)&&word(v)&&/^2023-08-17 (?:1[89]|2[0-2]):[0-5][0-9]$/.test(v))))return false;
 if(owns(x,'river')&&window.QCWorld?.validate&&!window.QCWorld.validate(x.river,x))return false;
 if(owns(x.tasks,'inquiry')&&!Q.goodInquiry(x.tasks.inquiry))return false;
 if(owns(x.tasks,'pxd')&&!Q.goodDrawingNames(x.tasks.pxd))return false;
 if(owns(x.tasks,'echoStamp')&&(!dict(x.tasks.echoStamp)||!Object.values(x.tasks.echoStamp).every(t=>Q.goodReplyTime?.(t))))return false;
 if(owns(x.story,'questionsOnly')&&typeof x.story.questionsOnly!=='boolean')return false;
 for(const key of ['sawTransfer','sawFullTitle','returnNote','heldDraft','noteFolded','noteMuted']){
  if(owns(x.story,key)&&typeof x.story[key]!=='boolean')return false
 }
 if(owns(x.story,'parcel')&&!Q.goodParcel?.(x.story.parcel))return false;
 if(owns(x.story,'lastDesk')&&!['press','private'].includes(x.story.lastDesk))return false;
 if(owns(x.story,'postSource')&&!['source','print','sub','show'].includes(x.story.postSource))return false;
 for(const k of ['following','paused']){
  if(owns(x.story,k)&&(!Array.isArray(x.story[k])||x.story[k].length>160||!x.story[k].every(id=>word(id)&&/^[\w-]{1,48}$/.test(id))))return false
 }
 if(x.river){
  const flags=x.river.flags;
  if(flags.preferences!==1)return false;
  for(const key of ['confirmPreferences','fullWeb','free','returnedPhoto','onWalk','doorShown','leftStreet','markedLatch','bowlHome','numberAtHandover','copiesAtHandover']){
   if(owns(flags,key)&&typeof flags[key]!=='boolean')return false
  }
 }
 if(owns(x.story,'struck')&&!Q.goodPencil(x.story.struck))return false;
 if(owns(x.story,'taskPin')&&!word(x.story.taskPin))return false;
 if(owns(x.tasks,'edition')&&!Q.goodEdition(x.tasks.edition,x.ending,x.tasks.dawn))return false;
 if(x.tasks.cnd&&!Q.goodCnd(x.tasks.cnd))return false;
 if(x.tasks.jog&&!Q.goodJog(x.tasks.jog))return false;
 if(x.tasks.cht&&!Q.goodCht(x.tasks.cht))return false;
 if(x.tasks.rbl&&!Q.goodRibbon(x.tasks.rbl))return false;
 if(x.tasks.mdm&&!Q.goodMdm(x.tasks.mdm))return false;
 if(x.tasks.sbt&&!Q.goodSbt(x.tasks.sbt))return false;
 if(x.tasks.dlx&&!Q.goodDoll(x.tasks.dlx))return false;
 if(x.tasks.lft&&!Q.goodSerial(x.tasks.lft))return false;
 if(x.tasks.nph&&!Q.goodAlbum(x.tasks.nph))return false;
 if(x.tasks.dkp&&!Q.goodDisks(x.tasks.dkp))return false;
 if(x.tasks.nbg&&!Q.goodGarden(x.tasks.nbg))return false;
 if(x.tasks.cmb&&!Q.goodCloud(x.tasks.cmb))return false;
 if(x.tasks.srf&&!Q.goodSurf(x.tasks.srf))return false;
 if(x.tasks.flr&&!Q.goodFloor(x.tasks.flr))return false;
 if(x.tasks.glw&&!Q.goodLight(x.tasks.glw))return false;
 if(x.tasks.drf&&!Q.goodDrift(x.tasks.drf))return false;
 if(x.tasks.ped&&!Q.goodPedal(x.tasks.ped))return false;
 if(x.tasks.rfl&&!Q.goodReflection(x.tasks.rfl))return false;
 if(x.tasks.wnd&&!Q.goodShop(x.tasks.wnd))return false;
 if(x.tasks.elp&&!Q.goodShadow(x.tasks.elp))return false;
 if(x.tasks.ses&&!Q.goodSeeds(x.tasks.ses))return false;
 if(x.tasks.skf&&!Q.goodBookTrip(x.tasks.skf))return false;
 if(x.tasks.jzi&&!Q.goodJian(x.tasks.jzi))return false;
 if(x.tasks.jug&&!Q.goodLadle(x.tasks.jug))return false;
 if(x.tasks.kal&&!Q.goodPrism(x.tasks.kal))return false;
 if(x.tasks.egr&&!Q.goodEgret(x.tasks.egr))return false;
 if(x.tasks.pul&&!Q.goodPulley(x.tasks.pul))return false;
 if(x.tasks.bkp&&!Q.goodBookFold(x.tasks.bkp))return false;
 if(x.tasks.rly&&!Q.goodRelayRun(x.tasks.rly))return false;
 if(x.tasks.wve&&!Q.goodWeaving(x.tasks.wve))return false;
 if(x.tasks.lgn&&!Q.goodLgn(x.tasks.lgn))return false;
 if(x.tasks.smm&&!Q.goodSmm(x.tasks.smm))return false;
 if(x.tasks.mdr&&!Q.goodMdr(x.tasks.mdr))return false;
 if(x.tasks.mtg&&!Q.goodMtg(x.tasks.mtg))return false;
 if(x.tasks.eht&&!Q.goodEht(x.tasks.eht))return false;
 if(x.tasks.nws&&!Q.goodFlower(x.tasks.nws))return false;
 const card=x.tasks.wbk;
 if(card&&(typeof card.reverse!=='boolean'||typeof card.lit!=='boolean'||!['','rain','study','car'].includes(card.saved)))return false;
 const film=x.tasks.grt;
 if(film&&(![3,4,5].includes(film.pitch)||![0,1,2,3].includes(film.step)||typeof film.done!=='boolean'||
  !Number.isInteger(film.seen)||film.seen<0||film.seen>15||film.done&&film.seen!==15))return false;
 if(owns(x.tasks,'crab')&&![1,2,3].includes(x.tasks.crab)||owns(x.tasks,'crabHome')&&!word(x.tasks.crabHome))return false;
 if(!Object.values(x.ink).every(s=>typeof s==='string'&&s.length<=2000))return false;
 if(x.story.erase!=null&&(!Number.isInteger(x.story.erase)||x.story.erase<0||x.story.erase>7))return false;
 if(x.story.caption&&!['edit','wait'].includes(x.story.caption)||x.story.public&&!['c','x'].includes(x.story.public)||x.story.envelope&&!['s','h'].includes(x.story.envelope))return false;
 if(!x.clips.every(c=>dict(c)&&word(c.id)&&clipKey(c.key)&&typeof c.quote==='string'&&c.quote.length<=4800))return false;
 for(const k of ['music','world','keys','talk'])if(!Number.isFinite(x.sound[k])||x.sound[k]>100||x.sound[k]<0)return false;
 for(const k of ['head','offset','start','end'])if(!Number.isFinite(x.track[k])||Math.abs(x.track[k])>300)return false;
 return true;
}
// 旧版把排版、现场和工具栏绑在一起。只承认已经做完的事，不猜证据来源。
function migrateDesk(x){
 if(!x||x.v!==1||!x.clues||!x.story)return;
 if(!owns(x,'river'))x.river={...newState().river,scene:'',mode:'classic',flags:{}};
 const r=x.river,f=r?.flags;
 if(!f||typeof f!=='object'||Array.isArray(f)||owns(f,'preferences'))return;
 f.preferences=1;
 if(r.mode==='classic'){f.fullWeb=true;f.free=true;f.confirmPreferences=true}
 if(x.clues.path)f.returnedPhoto=true;
 if(r.scene==='windowTape'&&!x.guest&&x.clues.cut&&!x.clues.terms&&Q.mayRewind({...x,clues:{...x.clues,terms:true}})){
  r.scene='';
  const t=x.tabs?.[x.active];
  if(t?.stack?.[t.at])t.stack[t.at]=freshVisit('deck')
 }
}
function unpack(raw){
 if(!raw||raw.length>5e6)throw Error('这份备份为空或过大。');
 const x=JSON.parse(raw,(k,v)=>{
   if(['__proto__','constructor','prototype'].includes(k))throw Error('无法识别的字段。');
   return v;
 });
 migrateDesk(x);
 if(!checkState(x))throw Error('备份损坏或版本不匹配。');
 return x;
}
let storageOK=true,noticeRead=false,loadReport='',before=null,S=newState(),lastStable='',throttle=0;
let storedValue=null,conflict=false;
// 窗台重玩只借用显示与操作偏好。原桌面和发布前快照都不放进练习档。
let practice=null;
Q.practicing=()=>practice!==null;
function leavePracticeDesk(){
 // 让计时器、笔画和播放器在旧桌面收尾。钳子的像素画会直接改写常驻画布。
 shut();plug('leave');clearTimeout(throttle);
 $('pet').replaceChildren(jewel('crab'));
 $('toast').textContent='';selectedText=null;
}
function playPractice(row,fromDrawer=false){
 if(!practice){
  if(S.guest||here().id!=='den'||!row?.echo||!pageAllowed(P[row.play]))return;
  persist();
  practice={desk:S,postbox:before,row,fromDrawer};
 }else if(row)return;
 const {desk,row:game}=practice;
 leavePracticeDesk();
 before=null;
 S={...newState(),tabs:[freshTab(game.play)],read:['hello'],side:desk.side,shot:desk.shot,
  sound:{...desk.sound},size:desk.size,quiet:desk.quiet,wide:desk.wide};
 recordVisit();wallpaper();render(true)
}
Q.exitPractice=()=>{
 if(!practice)return;
 leavePracticeDesk();
 const {fromDrawer,row}=practice;
 S=practice.desk;before=practice.postbox;practice=null;
 wallpaper();render();
 const picked=fromDrawer&&[...paper.querySelectorAll('[data-act=denRun]')].find(el=>el.dataset.val===row.key);
 if(picked)focusChoice(picked);
 else (paper.querySelector('[data-act="denReplay"]')||paper).focus({preventScroll:true});
 notify('已回到窗台，重玩进度没有写入存档。')
};
// 另一个真实窗口写入时，当前窗口只保留内存进度，仍能另存自己的备份。
function pauseSaving(){
 if(conflict)return;
 storageOK=false;conflict=true;noticeRead=false;
 clearTimeout(throttle);warnSave();Q.audio?.mode?.();
}
function writable(){
 if(!storageOK)return false;
 if(localStorage.getItem(SLOT)!==storedValue){pauseSaving();return false}
 return !practice
}
window.addEventListener('storage',e=>{
 if(e.key===ENDINGS){readSeen(e.newValue);return}
 if(!storageOK||e.key!==SLOT&&e.key!==null)return;
 try{writable()}catch{storageOK=false;warnSave()}
});
function boot(){
 try{
  const t=SLOT+'.test';localStorage.setItem(t,'1');
  storageOK=localStorage.getItem(t)==='1';localStorage.removeItem(t);
  const raw=storedValue=localStorage.getItem(SLOT);
  if(raw){
   try{S=unpack(raw);lastStable=raw}
   catch{
    try{const old=localStorage.getItem(FALLBACK);S=unpack(old);lastStable=old;loadReport='上一次写入不完整，已恢复到前一个存档。'}
    catch{loadReport='自动存档无法打开。可从「开始」导入个人备份。'}
   }
  }
  const b=localStorage.getItem(BEFORE);
  if(b)try{before=unpack(b)}catch{loadReport+=' 发布前存档已损坏。'}
  if(lastStable&&JSON.parse(lastStable).river?.flags?.preferences===undefined&&!localStorage.getItem(LEGACY_COPY)){
   // 保留第一份旧档。上一份自动档仍按原来的规则滚动，不能承担这项工作。
   localStorage.setItem(LEGACY_COPY,JSON.stringify({desk:JSON.parse(lastStable),postbox:before?JSON.parse(b):null}))
  }
 }catch{storageOK=false}
 rememberEndings()
}
function rememberScroll(){
 if(!S.hidden && $('paper') && $('paper').dataset.page===here().id){
  Q.rememberFolds?.();
  here().top=$('paper').scrollTop;Q.atlasScroll?.(here())
 }
}
function persist(scroll=true){
 clearTimeout(throttle);
 if(S.river?.scene==='opening'&&S.river.flags.replay)return;
 if(scroll)rememberScroll();
 if(practice)return;
 Q.syncReceipt?.();
 if(!storageOK){S.savedAt=Date.now();return}
 try{
  if(!writable())return;
  if(lastStable===storedValue&&JSON.stringify(S)===lastStable)return;
  S.savedAt=Date.now();
  const raw=JSON.stringify(S);
  if(lastStable&&lastStable!==raw)localStorage.setItem(FALLBACK,lastStable);
  localStorage.setItem(SLOT,raw);
  storedValue=raw;
  if(!writable())return;
  lastStable=raw;
 }catch{storageOK=false;warnSave()}
}
function warnSave(){
 $('warning').hidden=noticeRead||(storageOK&&!loadReport);
 $('warningText').textContent=conflict?'其他窗口更新了存档。此处暂停自动保存，可先导出备份。':storageOK?loadReport:'无法自动存档，关闭前请导出个人备份。';
}
function checkpoint(){
 if(practice)return;
 rememberScroll();
 before=JSON.parse(JSON.stringify(S));
 before.guest=false;before.ending='';
 try{if(writable())localStorage.setItem(BEFORE,JSON.stringify(before))}
 catch{storageOK=false;warnSave()}
}
// 回访册只放影片。改走另一条路线前，另存整张桌面和它自己的封版前存档。
(()=>{
 const labels={...endingNames,draft:'未封版'},memory=new Map();
 const slot=k=>SLOT+'.route.'+k;
 const title=k=>'「'+labels[k]+'」';
 const raw=k=>{
  if(memory.has(k))return memory.get(k);
  try{return localStorage.getItem(slot(k))}catch{return null}
 };
 const active=()=>S.ending||'draft';
 let pending=null;
 Q.routeShelf=()=>{
  if(practice||S.guest)return '';
  const rows=Object.keys(labels).filter(k=>raw(k)).map(k=>
   '<div class="ed-route">'+b('edResume','接着玩 · '+labels[k],k,'tool')+
   (memory.has(k)?'<small>本窗口暂存</small>':'')+
   b('edDelete','删除',k,'jump','aria-label="删除'+title(k)+'的留档"')+'</div>');
  return rows.length?'<section class="ed-routes"><h3>另存的路线</h3><p>每种结局和未封版各留最近一份。新开一夜仍保留。导出个人备份只带当前路线和它的封版前存档。</p>'+rows.join('')+'</section>':''
 };
 function freshDesk(){
  const x=unpack(JSON.stringify(before));
  if(x.guest||x.ending||x.mail.some(id=>owns(endingNames,id)||id.startsWith('dawn')))throw Error();
  delete x.story.public;delete x.story.envelope;
  delete x.tasks.dawn;delete x.tasks.edition;
  delete x.river.flags.returnedBench;delete x.river.flags.reflection;
   for(const tag of Object.keys(endingNames))delete x.river.flags['readCall_'+tag];
  x.hidden=false;x.river.scene='';
  const t=x.tabs[x.active];
  t.stack[t.at]=freshVisit('release');
  return x
 }
 function loadRoute(k){
  const saved=JSON.parse(raw(k));
  const desk=unpack(JSON.stringify(saved.desk)),postbox=saved.postbox?unpack(JSON.stringify(saved.postbox)):null;
  if((desk.ending||'draft')!==k||postbox?.ending)throw Error();
  return {desk,postbox}
 }
 function archiveCurrent(desk,postbox){
  const temporary=!storageOK;
  persist();
  const k=active(),copy=JSON.stringify({desk:S,postbox:before}),old=raw(k);
  if(temporary&&!conflict){
   memory.set(k,copy);
   return ()=>{if(old==null)memory.delete(k);else memory.set(k,old)}
  }
  if(!writable())throw Error();
  // 大路线换回小路线后，仍须能放下下一次自动存档和封版前存档。
  // 先为增长部分试留空间。JSON 尾部空格不会改变内容，途中关窗也能读回。
  const growth=(id,n)=>Math.max(0,n-(localStorage.getItem(id)?.length||0));
  const n=JSON.stringify(desk).length+512;
  const pad=growth(BEFORE,postbox?JSON.stringify(postbox).length:0)+growth(SLOT,n)+growth(FALLBACK,Math.max(n,storedValue?.length||0));
  const undo=()=>{
   if(raw(k)?.trimEnd()!==copy)return;
   if(old==null)localStorage.removeItem(slot(k));else localStorage.setItem(slot(k),old)
  };
  try{
   if(pad)localStorage.setItem(slot(k),copy+' '.repeat(pad));
   localStorage.setItem(slot(k),copy);
   if(raw(k)!==copy)throw Error()
  }catch(e){undo();throw e}
  return undo
 }
 function actOnRoute(op,k){
  if(op==='edDelete'){
   if(memory.has(k))memory.delete(k);
   else{
    if(!writable())throw Error();
    localStorage.removeItem(slot(k))
   }
   storage();return
  }
  let dest;
  try{dest=op==='before'?{desk:freshDesk(),postbox:before}:loadRoute(k)}
  catch{shut();notify('这份留档不完整，已保留当前路线。');return}
  const {desk,postbox}=dest;
  // 声音、字号、减动效及现场偏好跟着玩家。信件、物件与进度只从选中的路线取。
  desk.size=S.size;desk.sound={...S.sound};desk.quiet=S.quiet;desk.river.mode=S.river.mode;
  for(const pref of ['fullWeb','free','confirmPreferences']){
   delete desk.river.flags[pref];
   if(owns(S.river.flags,pref))desk.river.flags[pref]=S.river.flags[pref]
  }
  const undo=archiveCurrent(desk,postbox);
  try{replaceGame(desk,postbox)}catch(e){undo();throw e}
 }
 Q.routeAction=(op,k)=>{
  if(S.guest||practice)return;
  if(conflict)return notify('其他窗口更新了存档，请先导出备份或读入最新进度。');
  if(op==='beforeOK'||op==='edRouteOK'){
   if(!pending||pending.key!==op||pending.owner!==S||!dlg.open||!ins.querySelector('[data-act="'+op+'"]'))return;
   const action=pending;pending=null;
   try{actOnRoute(action.op,action.k)}catch{
    shut();notify(action.op==='edDelete'?'这份留档未能删除，当前进度不变。':'路线没有切换。请检查本机存储空间或先导出当前备份。')
   }
   return
  }
  const back=op==='before',remove=op==='edDelete';
  if(back?!before:!owns(labels,k)||!raw(k))return;
  const key=back?'beforeOK':'edRouteOK',dest=active();
  const explain=(storageOK?'当前整份进度会存入本机':'当前整份进度只在本窗口暂存到')+
    title(dest)+(raw(dest)?'，替换同名留档':'')+'。';
  pending={op,k,owner:S,key};
  if(remove)confirmAction('删除'+title(k)+'的留档','只删除这份路线及其封版前存档。当前进度与已见片尾都会保留。',key,'删除留档');
  else if(back)confirmAction('回到发布前',explain+'回到封版前，报纸和信封重新选。原路线可以在「我的存档」里接着玩。',key,'另存并重选');
  else confirmAction('接着玩'+title(k),explain+'将读入所选路线的信件、夹页、现场和封版前存档。',key,'保存并切换')
 }
})();
const LAST_NIGHT=SLOT+'.lastNight';
function nightCopies(){
 if(!storageOK||practice)return '';
 try{
  return (localStorage.getItem(LAST_NIGHT)?b('restoreNight','接着上一夜'):'')+
         (localStorage.getItem(LEGACY_COPY)?b('originalFile','导出升级前的存档'):'')
 }catch{return ''}
}
function switchNight(restore){
 if(practice)return;
 if(conflict)return notify('请先读入另一个窗口的最新进度。');
 let next=null,prior=null,old;
 try{
  if(restore){
   const bundle=JSON.parse(localStorage.getItem(LAST_NIGHT));
   next=unpack(JSON.stringify(bundle.desk));
   prior=bundle.postbox?unpack(JSON.stringify(bundle.postbox)):null
  }else{
   next={...newState(),sound:{...S.sound},size:S.size,quiet:S.quiet};
   next.river.mode=S.river.mode;
   for(const k of ['fullWeb','free','confirmPreferences']){
    if(owns(S.river.flags,k))next.river.flags[k]=S.river.flags[k]
   }
  }
  if(storageOK){
   persist();
   if(!writable())throw Error();
   old=localStorage.getItem(LAST_NIGHT);
   const backup=JSON.stringify({desk:S,postbox:before});
   localStorage.setItem(LAST_NIGHT,backup);
   if(localStorage.getItem(LAST_NIGHT)!==backup)throw Error()
  }
  replaceGame(next,prior)
 }catch{
  try{if(old!==undefined){if(old===null)localStorage.removeItem(LAST_NIGHT);else localStorage.setItem(LAST_NIGHT,old)}}catch{}
  notify('上一夜未能保存或读回，当前进度已保留。请先导出备份。')
 }
}
function downloadGame(copy=false){
 if(practice)return;
 persist();
 const link=document.createElement('a');
 const raw=copy?localStorage.getItem(LEGACY_COPY):JSON.stringify({desk:S,postbox:before,endings:[...seenEndings]});
 if(!raw)return notify('没有找到升级前的存档。');
 link.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}));
 link.download=(copy?'栖川升级前备份-':'栖川值班备份-')+S.savedAt+'.json';link.click();
 setTimeout(()=>URL.revokeObjectURL(link.href),2000);
}
function replaceGame(x,b,endings){
 if(practice)return;
 const saved=S,oldBefore=before;
 try{
  S=x;before=b;checkState(S)||failRead();
  shut();wallpaper();render();window.QCWorld?.resume?.();
 }catch{
  S=saved;before=oldBefore;wallpaper();render();throw Error('这份备份无法在本机打开，已保留原有进度。');
 }
 try{
  if(writable()){
   if(before)localStorage.setItem(BEFORE,JSON.stringify(before));else localStorage.removeItem(BEFORE);
   localStorage.setItem(FALLBACK,JSON.stringify(S));
  }
 }catch{storageOK=false;warnSave()}
 persist(false);rememberEndings(endings);window.QCWorld?.checkPreferences?.();
}
function failRead(){throw Error('备份内容不完整。')}
let imported=null;
async function readGame(file){
 if(!file||practice)return;
 const owner=S;
 try{
  if(file.size>5e6)throw Error();
  const raw=await file.text();
  if(practice||S!==owner)return;
  const bundle=JSON.parse(raw);
  imported=bundle.desk?{desk:unpack(JSON.stringify(bundle.desk)),postbox:bundle.postbox?unpack(JSON.stringify(bundle.postbox)):null,endings:bundle.endings}:{desk:unpack(raw),postbox:null};
  confirmAction('导入个人备份','将替换本机当前进度和发布前存档。备份中有 '+imported.desk.clips.length+' 份摘录。已见的回访记录会合并。','loadOK','继续导入');
 }catch{imported=null;notify('备份损坏或版本不匹配，当前进度已保留。')}
}
function received(id){return S.mail.includes(id)}
function deliver(id){
 if(received(id))return;
 S.mail.unshift(id);S.night++;stampMail(id);Q.audio?.ping?.();
}
function flag(key,what=true){
 if(!owns(S.clues,key)){S.clues[key]=what;S.hint=0;S.loops=0;return true}
 return false;
}
function reject(key,text){
 S.tried[key]=(S.tried[key]||0)+1;S.loops+=2;
 persist();notify(text);badge();
}
function rememberPageRead(id){
 if(S.visited.includes(id))return false;
 S.visited.push(id);S.loops=Math.max(0,S.loops-1);
 return true
}
function recordVisit(){
 const id=here().id;
 if(S.guest){
  if(!S.ending&&!practice&&reportable.has(id)&&(id==='missing'||pageAllowed(P[id]))&&!S.visited.includes(id)){
   const pages=S.guestReading??=[];
   if(!pages.includes(id))pages.push(id)
  }
  return
 }
 if(!rememberPageRead(id))S.loops++;
 if(P[id])S.lastSite=id;
 Q.deskVisit?.(here())
}
function pushVisit(v){
 const t=tab();t.stack.splice(t.at+1);t.stack.push(v);
 if(t.stack.length>120)t.stack.shift();
 t.at=t.stack.length-1;
}
function splitPlace(id,options={}){
 const r=R[id];if(r&&r.id!==r.page){
  const v=freshVisit(r.page,{anchor:r.id,...options});
  if(['photo','quote'].includes(r.page))v.full=true;
  if(r.page==='copies'&&r.root==='source')v.all=true;
  return v;
 }
 return freshVisit(id,options);
}
function go(id,options={},other=false){
 if(!id)return;
 if(other&&S.tabs.length>=10){notify('标签栏放满了，请先关掉一张。');return}
 rememberScroll();
 if(id==='atlas')window.QCWorld?.keepSeat?.();
 const v=splitPlace(id,options);
 shut();
 if(other){S.tabs.push({stack:[v],at:0});S.active=S.tabs.length-1}
 else pushVisit(v);
 // 从街坊图接着看时，玩家最后读到的位置比最早进来的锚点更近。
 S.hidden=false;recordVisit();render(true,!owns(options,'top'));
}
function travel(delta){
 rememberScroll();
 if(!tab().stack[tab().at+delta])return;
 tab().at+=delta;S.hidden=false;recordVisit();render();
}
function closeTab(i){
 if(practice&&S.tabs.length===1)return Q.exitPractice();
 rememberScroll();S.closed.unshift(S.tabs.splice(i,1)[0]);S.closed=S.closed.slice(0,6);
 if(i<S.active||S.active===S.tabs.length)S.active--;
 if(!S.tabs.length){S.tabs=[freshTab('start')];S.active=0;S.hidden=true}
 render();
}
function switchTab(i){
 rememberScroll();S.active=i;S.hidden=false;render();
}
function restoreTab(i=0){
 if(!S.closed[i])return notify('还没有关闭的标签。');
 if(S.tabs.length>=10)return notify('标签栏已满，请先关掉一张。');
 S.tabs.push(S.closed.splice(i,1)[0]);shut();switchTab(S.tabs.length-1);
}
