'use strict';
// 只记页内位置。输入、卡片和选段由原工作台保存，回到材料时不创建第二份答案。
(()=>{
 const W=QCWorld;
 const trail=new Set(('camera photo quote ledger old offline now show seek missing migrate rules copies topic source reprint proof sub print claim errata l62 '+
  'relay guest retire blue deck register terms release correction').split(' '));
 const recording=()=>!S.guest&&!practice&&!S.hidden;
 const active=v=>recording()&&trail.has(v.id)&&paper.dataset.page===v.id;
 const point=el=>{
  if(!el||!el.dataset)return '';
  const d=el.dataset;
  if(d.go||d.act==='clip'||d.act==='author'||d.act==='last')return '';
  const target=d.tape?'tape/'+d.tape:d.act?'button/'+d.act+'/'+(d.val||''):d.w?'scene/'+d.w:
   el.tagName==='SUMMARY'&&el.parentElement.dataset.expand?'fold/'+el.parentElement.dataset.expand:
   el.id&&el.matches('button,input,textarea,select')?'field/'+el.id:'';
  return target?(el.closest('[data-record]')?.dataset.record||'')+'|'+target:''
 };
 paper.addEventListener('focusin',e=>{
  const v=here();
  if(!active(v))return;
  const key=point(e.target);
  if(key&&key.length<150)v.deskFocus=key
 });
 // 原件可能因被全文检索命中而自动打开。曾亲手合上的页面仍应保持合上。
 const byHand=new WeakSet();
 paper.addEventListener('click',e=>{
  const el=e.target.closest('summary')?.parentElement;
  if(el&&active(here())&&el.dataset.expand)byHand.add(el)
 },true);
 paper.addEventListener('toggle',e=>{
  const el=e.target,v=here();
  if(!byHand.has(el)||!el.isConnected||!active(v))return;
  byHand.delete(el);
  const key=el.dataset.expand;
  const was=v.folds||[];
  v.folds=was.filter(k=>k!==key);
  if(!el.open)v.folds.push(key);
  persist()
 },true);
 const seen=new WeakSet();
 Q.restoreReading=(v,target)=>{
  if(!active(v)||dlg.open||W.live())return;
  const old=seen.has(v);
  seen.add(v);
  const closed=v.folds;
  if(closed?.length)for(const el of paper.querySelectorAll('details[open][data-expand]')){
   if(closed.includes(el.dataset.expand)&&!el.querySelector('.located'))el.open=false
  }
  if(old&&!target&&previous===v)return;
  previous=v;
  const hasFocus=document.activeElement;
  if(hasFocus!==paper&&hasFocus!==document.body&&hasFocus?.isConnected)return;
  // 不把外部内容当选择器解释，检测不到已离开的控件时让键盘留在正文。
  if(v.deskFocus){
   const control=[...paper.querySelectorAll('input,select,textarea,button,summary')].find(el=>
     point(el)===v.deskFocus&&!el.disabled&&!el.closest('details:not([open])>*:not(summary)')&&!!el.getClientRects().length);
   if(control){
    const view=paper.getBoundingClientRect(),rect=control.getBoundingClientRect();
    if(rect.bottom>=view.top&&rect.top<=view.bottom)control.focus({preventScroll:true});
    return
   }
  }
  if(!target||v.anchor||v.top||v.q||v.id==='missing'||v.hits?.length)return;
  const head=paper.querySelector('h1,[role=heading]');
  if(head&&head.getClientRects().length){head.tabIndex=-1;head.focus({preventScroll:true})}
 };
 let previous;
 // “沿途材料”回到引用，“去看看”回到动作。后退和从历史记录进来，仍照原位置读。
 function land(id,anchor,fact){
  if(S.ending||here().id!==id)return;
  if(!fact&&Q.focusPaperPart(taskNote(stage()).selector))return;
  if(fact){
   const primary={
    quote:'.ticketSources [data-act=compare]',photo:'#view',
    seek:S.clues.memberSeek?'[data-act=member][data-val=seek]':'.rvYearsLead,.lead h1',
    ledger:W.photoReturned()?'.ticketFragment,.ticketFiled button':S.clues.path?'[data-w=returnPhoto]':'.ticketTask [data-act=path],[data-w=replacement]',
    sub:'[data-act=original]',print:'[data-act=original]',source:'.proof-source',reprint:'.proof-source',
    relay:'.parcel-ways button,.parcel-letter button',rules:'.lead h1',migrate:'.lead h1',
    copies:'.inq h2,.rvChain,.lead h1',proof:'.rvStamped,.rvType',
    deck:'[data-tape=start],[data-tape=offset]'
   };
   if(!anchor&&Q.focusPaperPart(primary[id]))return
  }
  if(anchor&&R[anchor]&&pageAllowed(R[anchor])&&Q.focusPaperPart('#r-'+CSS.escape(anchor)+' .quote-text'))return;
  Q.focusPaperPart('h1,[role=heading]')
 }
 // 未翻完、未滑开和已分拣都能从桌面续做，不改变“回原楼”的历史。
 Q.pressResume=()=>{
  if(!recording()||S.ending||S.clues.fold||!hasRead('copies'))return '';
  if(!Q.compactReading())return Q.pressProgress()?'.proof-tray [data-act=fold]':'';
  return hasRead('source')&&hasRead('reprint')?'.proof-tray [data-act=fold]':'.two-papers .paper-turn'
 };
 Q.resumePaper=(target,btn,other)=>{
  if(!recording()||other||!btn.closest('#deskReturn,.ticketFiled,#clip,#also,#taskDock,#jobTitle,#rvFact,.duty-item,.duty-facts,.duty-answer,.duty-hint'))return false;
  const id=R[target]?.page||target;
  if(!trail.has(id))return false;
  const anchor=id===target?'':target;
  const fact=!!btn.closest('#rvFact,.duty-facts');
  const same=here().id===id&&(!anchor||anchor===here().anchor);
  const paused=!!(fact&&btn.closest('#rvFact')&&W.pausedWork()?.[0]===target);
  const cutting=id==='copies'&&!anchor&&btn.closest('#rvFact,#deskReturn,.duty-item,#taskDock,#clip')&&Q.pressResume();
  if(same&&fact){
   if(cutting){shut();Q.focusPaperPart(cutting);return true}
   shut();
   if(paused&&Q.focusPaperPart(taskNote(stage()).selector))return true;
   land(id,anchor,true);return true
  }
  const t=tab(),history=t.stack.slice(0,t.at).reverse();
  const entry=history.find(v=>v.id===id&&(!anchor||v.anchor===anchor)&&!v.viewOnly&&!v.guest);
  if(!entry)return false;
  if(P[id]&&!pageAllowed(P[id]))return false;
  if(entry.anchor&&(!R[entry.anchor]||!pageAllowed(R[entry.anchor]))){
   go(id);notify('这层在当前版本里看不到了。已回到原帖。');return true
  }
  const copy={};
  for(const field of ['top','anchor','open','folds','only','lays','optBack','geometry','deskFocus','cat','all','full','qrFull','qrLong','qrExcerpts','moreLedger','fromPier','focusCamera']){
   if(owns(entry,field))copy[field]=Array.isArray(entry[field])?[...entry[field]]:entry[field]
  }
  if(anchor)copy.anchor=anchor;
  if(cutting){delete copy.anchor;delete copy.top;delete copy.deskFocus}
  go(id,copy);
  // 工作入口落在尚未分完的纸上。显式的楼层链接、地址和后退仍回到原楼。
  if(cutting)Q.focusPaperPart(cutting);
  else if(!paused&&!btn.closest('#deskReturn,.ticketFiled'))land(id,anchor,fact);
  return true
 };
 // 进度只叙述玩家亲手做过的事，不把半成品当作已核实的材料。
 W.pausedWork=(current=stage())=>{
  const {track:t,story:s,clues:c}=S,f=S.river.flags;
  if(current==='spread'&&Q.pressProgress())return ['copies',Q.pressProgress()];
  if(current==='sync'&&!c.sync){
   if(t.offset>0)return ['deck','乙卷已左移 '+t.offset.toFixed(1)+' 秒'];
   if(t.markA&&t.markB)return ['deck','两轨都标了第一声'];
   if(t.markA||t.markB)return ['deck',(t.markA?'甲片':'乙卷')+'已标了第一声']
  }
  if(current==='cut'&&t.tail&&c.terms&&c.consent&&c.sync&&!canSend()){
   if(t.start&&t.end)return ['deck','试剪 '+t.start.toFixed(1)+' 至 '+t.end.toFixed(1)+' 秒'];
   if(t.start||t.end)return ['deck',(t.start?'起点 ':'终点 ')+(t.start||t.end).toFixed(1)+' 秒']
  }
  if(current==='caption'&&!c.inked&&s.struck?.length)return ['topic','清样划了 '+s.struck.length+' 处'];
  if(current==='proof'&&!c.proof&&oldTitle()){
   if(!Q.foldHead()&&Number.isInteger(s.erase))return ['proof','试取了第 '+(s.erase+1)+' 个字'];
   if(Q.foldHead()&&Number.isInteger(f.slug)&&f.slug>=0)return ['proof',f.gap>=0?'七格旁留着试排样':'手里还有一枚铅字']
  }
  if(current==='relay'&&s.parcel?.question&&!c.consent&&!received('request')){
   const d=s.parcel;
   return ['relay',d.paper&&d.title?'随信凭据已夹好':d.title?'原题已夹进信封':'信里的问题已写好']
  }
  if(current==='finish'&&(s.public||s.envelope))return ['release',s.public&&s.envelope?'两份草稿还在桌上':s.public?'报样已摆好':'信封已摆好'];
  return null
 };
 W.material=()=>{
  const c=S.clues,f=S.river.flags;
  const current=stage(),work=W.pausedWork(current);
  if(work)return work;
  if(current==='paired'&&f.replacement)return ['ledger','继续判断换图原因'];
  if(current==='deliverPhoto')return ['ledger',W.photoAction()];
  if(current==='find'&&W.photoReturned()){
   if(c.postNo){
    const id=['source','print','sub','show'].includes(S.story.postSource)?S.story.postSource:'';
    return id?[id,({source:'B4 引文',print:'节目单背页',sub:'订阅信',show:'放映单'})[id]+' · 失物版 3716']:['seek','失物版 · 3716']
   }
   return f.gate?['show','闸口 · 散场代读']:['ledger','剪报 · 失物版 37□□']
  }
  if(current==='renew')return ['seek',c.only?'楼主的回执':'失物版 · 3716'];
  if(current==='relay'){
   if(c.number){
    const s=Q.relayStep();
    if(s.action==='years')return ['relay',f.crossYears?'代转单 · 收件栏':'续挂底单'];
    const papers={migrate:'迁站公告',rules:'续挂版规',sub:'0817 订阅原信',print:'节目单背页',
     seek:'楼主的旧帖',l62:'五寸印样与背签',relay:'代转单'};
    if(owns(papers,s.target))return [s.target,papers[s.target]];
    return [Q.relaySourceId()||'relay',Q.relaySource()]
   }
   if(c.memberSeek)return ['seek','原楼会员卡'];
   if(c.memberSlip)return [c.memberSlip,Q.relaySource()];
   return Q.hasPostNumber()?['seek','失物版 · 3716']:['seek','版主查到的北栈启事']
  }
  if(current==='spread'){
   if(hasRead('copies')&&S.tasks.inquiry?.press?.cards?.length)return ['copies','桌上的两张剪报'];
   if(hasRead('reprint'))return ['reprint','港口快讯 · 08:25'];
   if(hasRead('source'))return ['source','B4 原刊 · 06:30'];
   return ['seek','失物版原话']
  }
  if(current==='assess'||current==='caption')return c.fold?['copies','已核的同源剪报']:['source','晚报原刊'];
  if(current==='proof')return oldTitle()?[c.sub?'sub':'print','核过的八字题']:['proof','七格校样'];
  if(current==='catalog'&&S.clips.some(k=>k.id==='guest-blue'))return ['guest-blue','小半卷的留言'];
  if(current==='cut')return ['deck','乙卷 · 核听席'];
  if(current==='sync')return ['deck','甲片与乙卷'];
  return dutyFacts().at(-1)
 };
})();
