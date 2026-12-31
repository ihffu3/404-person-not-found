'use strict';
const deskDrawer=$('drawer'),startKey=document.querySelector('#tray [data-act=start]');
startKey.setAttribute('aria-controls',deskDrawer.id);
startKey.setAttribute('aria-expanded',String(!deskDrawer.hidden));
function drawerEntries(){
 return [...deskDrawer.querySelectorAll('button:enabled')].filter(el=>el.getClientRects().length)
}
function setDrawer(open,restore=false){
 deskDrawer.hidden=!open;startKey.setAttribute('aria-expanded',String(open));
 if(open){
  deskDrawer.scrollTop=0;drawerEntries()[0]?.focus({preventScroll:true})
 }else if(restore)startKey.focus({preventScroll:true})
}
function hideWindow(){
 rememberScroll();S.hidden=!S.hidden;
 if(S.hidden)plug('leave');
 else render();
 main.hidden=S.hidden;window.QCWorld?.cardSync?.();badge();persist(false);Q.audio?.mode?.();
}
function resumeFrom(c){
 if(!c)return;
 if(Q.tapeClipAllowed&&!Q.tapeClipAllowed(c))return go('deck');
 if(c.id==='deck'&&Number.isFinite(c.head))Object.assign(S.track,{head:c.head,offset:c.offset,channel:c.channel});
 if(c.pagePos)go(c.id,{...c.pagePos});
 else go(c.id,{anchor:c.id,full:c.id==='photo'||R[c.id]?.page==='photo'});
}
function clickGeneral(key,val,btn,evt){
 const v=here();
 switch(key){
 case 'start':setDrawer(deskDrawer.hidden,true);break;
 case 'skip':if(S.hidden)hideWindow();paper.focus();break;
 case 'dismiss':noticeRead=true;$('warning').hidden=true;loadReport='';break;
 case 'close':shut();break;
 case 'hide':hideWindow();break;
 case 'wide':S.wide=!S.wide;refresh();break;
 case 'back':travel(-1);break;
 case 'forward':travel(1);break;
 case 'history':shut();travel(+val);break;
 case 'switch':switchTab(+val);break;
 case 'newtab':go('start',{},true);break;
 case 'closeTab':closeTab(val===''?S.active:+val);break;
 case 'restore':restoreTab(+val);break;
 case 'star':{
  const key=visitKey(v);
  if(S.guest||key==='dead')return;
  S.stars=S.stars.includes(key)?S.stars.filter(x=>x!==key):[...S.stars,key];
  badge();persist();
  if(dlg.open)more();
  if(Q.offerStory?.(S.stars.includes(key)))break;
  if(!dlg.open)notify(S.stars.includes(key)?(key===v.id?'已放进收藏夹。':'已收藏这一楼。'):'已取消收藏。');
  break;
 }
 case 'more':more();break;
 case 'last':returnToSource();break;
 case 'whole':go(val,{full:true,qrFull:true});break;
 case 'top':paper.scrollTop=0;paper.focus();break;
 case 'siteSearch':searchFor('',{site:val});break;
 case 'author':searchFor('',{author:val});break;
 case 'page':go('search',{...v,n:+val,top:0});break;
 case 'hit':{
  Q.openSearchHit(cacheResults[+val],evt);break
 }
 case 'flip':case 'moveTicket':{
  const before=chosenSide();
  v.chosen=key==='flip'?(before==='L'?'R':'L'):val;
  refresh();
  if(v.chosen!==before&&!S.quiet&&!reduce)$('view').dataset.aim=v.chosen;
  break
 }
 case 'skipShot':case 'shoot':
  if(key==='shoot'&&window.QCWorld?.webShot?.())return;
  if(key==='shoot'){Q.audio?.camera?.();S.shot=true;S.side=chosenSide();if(S.wall==='now')wallpaper()}
  go('photo');
  if(key==='shoot'&&!S.quiet&&!reduce){
   $('view')?.classList.add('expose');
   if($('receipt').getClientRects().length)$('receipt').classList.add('fresh')
  }
  break;
 case 'folder':album();break;
 case 'pair':savePhotoPair();break;
 case 'zoom':showZoom(val);break;
 case 'compare':compare();break;
 case 'crop':showZoom(val,true);break;
 case 'cropAt':{const [id,x,y]=val.split(':');clipImage(id,+x,+y);break}
 case 'clip':{
  const restored=window.QCWorld?.restoreQuote?.(val);
  // 生活帖的短读版不会进入剪贴簿。摘录前先换回原文，选词也只能来自原楼。
  const t=!restored&&selectedText&&selectedText.id===val?selectedText.text:'';
  clip(val,t,{pagePos:{full:!!v.full,anchor:val}});
  selectedText=null;btn.classList.add('clipped');btn.textContent='已摘录 ＋';break;
 }
 case 'pin':pin(+val);break;
 case 'clearPins':S.pins=[];persist();album();break;
 case 'origin':resumeFrom(S.clips[+val]);break;
 case 'discard':{
  const [cut]=S.clips.splice(+val,1);S.pins=S.pins.filter(k=>k!==cut.key);persist();badge();album();break
 }
 case 'adopt':
  if(S.pet){touchPet();break}
  S.pet=true;badge();persist();notify('小蟹住下了。点它可以记住这里，或去补一笔。');break;
 case 'touch':touchPet();break;
 case 'rest':S.pet=false;badge();persist();settings();break;
 case 'wall':S.wall=val;wallpaper();persist();notify('壁纸换好了。最小化浏览器看看。');break;
 case 'settings':settings();break;
 case 'savePreferences':QCWorld.savePreferences();break;
 case 'replayOpening':shut();QCWorld.act('replay');break;
 case 'originalFile':downloadGame(true);break;
 case 'mute':S.sound.all=!S.sound.all;Q.audio?.update?.();badge();persist();settings();break;
 case 'motion':S.quiet=!S.quiet;navUI();persist();settings();break;
 case 'size':S.size=+val;refresh();settings();break;
 case 'storage':storage();break;
 case 'export':downloadGame();break;
 case 'freshCopy':if(conflict)confirmAction('载入最新进度','这会丢弃本窗口未导出的临时进度，重新载入浏览器里最新的存档。','freshOK','载入最新进度');break;
 case 'freshOK':if(conflict)location.reload();break;
 case 'import':$('import').click();break;
 case 'loadOK':
  if(imported)try{replaceGame(imported.desk,imported.postbox,imported.endings);imported=null;notify('备份已经恢复。')}catch(e){notify(e.message)}
  break;
 case 'before':case 'beforeOK':Q.routeAction(key);break;
 case 'reset':confirmAction('新开一夜',storageOK?'当前进度和发布前存档会收进「上一夜」，替换那里原来的一份。已见回访和另存的路线仍在。':'这里无法存档，新开会丢失当前进度。请先导出备份。','resetOK','从昨天傍晚开始');break;
 case 'resetOK':switchNight(false);break;
 case 'restoreNight':confirmAction('接着上一夜','把当前进度和「上一夜」对换。两份进度和各自的发布前存档都会保留。','exchangeNight','交换进度');break;
 case 'exchangeNight':switchNight(true);break;
 default:
  if(!addOns.some(m=>m.action?.(key,val,btn))&&storyAction(key,val,btn)===false)notify('这个入口暂时打不开。');
 }
}
let selectedText=null;
document.addEventListener('selectionchange',()=>{
 const s=getSelection();if(!s?.toString().trim())return;
 const find=node=>node?.parentElement?.closest('[data-record]');
 const r=find(s.anchorNode);
 if(r&&r===find(s.focusNode))selectedText={id:r.dataset.record,text:s.toString().trim().slice(0,800)};
});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('[data-act=clip]'))selectedText=null});
function saveLastFloor(el){
 const row=el.closest('[data-record]');
 if(row&&paper.contains(row)&&(row.classList.contains('reply')||P[here().id]?.site==='forum')){
  S.lastFloor={...here(),top:paper.scrollTop,anchor:row.dataset.record}
 }
}
function follow(btn,other){
 const target=btn.dataset.go;
 if(btn.dataset.latest){
  const latest=Q.endingReply(target);
  if(latest?.id===btn.dataset.latest&&pageAllowed(P[target])&&pageAllowed(latest))
   return go(target,{anchor:latest.id,all:true},other);
 }
 if(Q.followMemberCard?.(btn,other))return;
 if(target==='ponyBoard'&&btn.hasAttribute('data-pony-invite')&&Q.ponyInvite?.(other))return;
 if((target==='labSheet'||target==='labPress')&&Q.labRoute?.follow?.(btn,other))return;
 const sheet=btn.closest('.inq[data-step=time] .inq-reading')?.closest('.inq');
 if(sheet&&!S.guest&&!practice&&!S.ending&&['sub','print'].includes(sheet.dataset.file)&&S.clues[sheet.dataset.file])
  return go(target,{titleSource:sheet.dataset.file,all:!!R[target]&&target!==R[target].page},other);
 if(target==='seek'&&!S.guest&&!S.ending&&!practice&&hasRead('seek')&&
    btn.closest('.parcel-ways,#clip,#also,#taskDock,#jobTitle,.duty-item,.duty-hint,.duty-answer')&&Q.relayStep().action==='only')
  return go('seek',{only:true},other);
 if(Q.resumePaper?.(target,btn,other))return;
 if(target==='show'&&btn.closest('#r-stool,#r-blue'))return go('show',{focusCamera:true},other);
 if(target==='l62'&&window.QCWorld?.modern?.()&&btn.closest('.relay-list,#clip,#taskDock,#jobTitle,.duty-step'))return go('l62',{optBack:true},other);
 if(target==='seek'&&['cs','ch'].includes(S.ending)&&(btn.closest('.archive-correction,.public-receipt,.mail-story,.ed-claim-fold')||here().id==='correction'||here().id==='topic'||btn.closest('[data-record^=dawn]')))
  return go('seek',{only:true,lastReply:true},other);
 if(!S.guest&&Q.hasEcho?.(target)&&btn.closest('.off-echo,.postRow,.at-letter,.job-row,.job-link'))
  return go(target,{toReply:true,all:target!==R[target]?.page},other);
 if(target==='almanac'&&btn.dataset.date&&Q.almanac)return go('almanac',{alcDate:btn.dataset.date,alcRow:btn.dataset.row||''},other);
 if(target==='search'&&btn.closest('.site-mast'))return go('search',{site:P[here().id]?.site||''},other);
 if(target==='search')return go('search',{},other);
 go(target,{full:R[target]?.page==='photo'&&target!=='photo',all:!!R[target]&&target!==R[target].page},other)
}
// 题目所在的帖子会整个换掉。留在这一楼，先找刚出现的选择，再找原按钮。
const nextInRecord={
 path:'button[data-focus-next],[data-focus-next] button',
 absence:'[data-act=strike],[data-act=caption]',
 fold:'[data-go=copies-note]',
 unfold:'[data-act=fold]',
 erase:'[data-act=intent]',
 intent:'.proofbox [data-go]',
 revoke:'[data-act=strike],[data-act=caption],.verdict button'
};
function sameButton(root,btn){
 const {act,val,go}=btn.dataset;
 return [...root.querySelectorAll('button:enabled')].find(el=>
  (act?el.dataset.act===act&&el.dataset.val===val:go&&el.dataset.go===go)&&el.getClientRects().length)
}
function focusChoice(el){
 if(!el)return;
 el.focus({preventScroll:true});
 el.scrollIntoView({block:'nearest',inline:'nearest'})
}
function afterButton(btn,visit,keyboard,fromDialog){
 const act=btn.dataset.act,active=document.activeElement;
 if(dlg.open){
  if(!fromDialog||btn.isConnected||active!==dlg.querySelector('[data-act=close]'))return;
  if(act==='crop')focusChoice(ins.querySelector('[data-act=cropAt]'));
  else if(keyboard&&act==='hint')focusChoice(ins.querySelector('[data-act=hint],[data-go]'));
  else if(keyboard&&['mute','motion','size','pin','star'].includes(act))focusChoice(sameButton(ins,btn));
  else if(keyboard&&act==='clearPins')focusChoice(ins.querySelector('.scrap [data-act=pin]'));
  return
 }
 if(S.hidden){
  if(keyboard&&(main.contains(btn)||active===document.body))$('task').focus({preventScroll:true});
  return
 }
 if(visit!==here()){
  if(active===document.body||fromDialog&&active===oldFocus||act==='last'&&active===btn)paper.focus({preventScroll:true});
  return
 }
 if(keyboard&&act==='hide'&&btn===$('task'))paper.focus({preventScroll:true});
 if(!keyboard||btn.isConnected||active!==document.body)return;
 const row=btn.closest('[data-record]'),scope=row&&$(row.id)||paper;
 const next=owns(nextInRecord,act)&&scope.querySelector(nextInRecord[act]);
 if(next)focusChoice(next);
 else (sameButton(scope,btn)||paper).focus({preventScroll:true})
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');
 if(!deskDrawer.hidden&&btn!==startKey)setDrawer(false,deskDrawer.contains(e.target));
 if(!btn||btn.disabled)return;
 const visit=here(),fromDialog=dlg.open;
 const {act,go:id,val=''}=btn.dataset;
 if(S.guest&&['letter','mail','folder','hint','clip','crop','cropAt','pair','origin','compare','touch','adopt','intent','greet'].includes(act)){
  modal('访客身份',privateDesk(true));return
 }
 Q.audio?.key?.(act);
 if(id||['hit','author','adopt','search','whole'].includes(act))saveLastFloor(btn);
 if(id)follow(btn,e.ctrlKey||e.metaKey);
 else if(act)clickGeneral(act,val,btn,e);
 afterButton(btn,visit,!e.detail,fromDialog)
});
document.addEventListener('auxclick',e=>{
 const link=e.target.closest('[data-go]');if(!link||e.button!==1)return;
 e.preventDefault();saveLastFloor(link);follow(link,true)
});
document.addEventListener('keydown',e=>{
 if(dlg.open)return;
 if(!deskDrawer.hidden){
  if(e.key==='Escape'){e.preventDefault();setDrawer(false,true);return}
  if(deskDrawer.contains(e.target)){
   const items=drawerEntries(),i=items.indexOf(e.target),last=items.length-1;
   if(e.key==='Tab'&&(e.shiftKey?i===0:i===last)){e.preventDefault();setDrawer(false,true);return}
   if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){
    e.preventDefault();
    const next=e.key==='Home'?0:e.key==='End'?last:(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;
    focusChoice(items[next]);return
   }
  }
 }
 if(e.altKey&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){
  e.preventDefault();const visit=here();travel(e.key==='ArrowLeft'?-1:1);
  if(visit!==here()&&!paper.contains(document.activeElement))paper.focus({preventScroll:true})
 }
 if(e.key==='F6'||e.key==='/'&&!e.target.closest('input,textarea,select')){
  e.preventDefault();if(S.hidden)hideWindow();const field=$(e.key==='F6'?'address':'query');field.focus();field.select()
 }
});
document.addEventListener('focusin',e=>{
 if(!deskDrawer.hidden&&e.target!==startKey&&!deskDrawer.contains(e.target))setDrawer(false)
});
document.addEventListener('submit',e=>{
 e.preventDefault();const id=e.target.id;
 if(id==='urlbar')lookupUrl($('address').value);
 else if(id==='lookup')searchFor($('query').value);
 else if(id==='filter'){
  const fd=new FormData(e.target);
  searchFor(fd.get('q')||'',{site:fd.get('site'),year:fd.get('year'),author:fd.get('author').trim(),fold:fd.has('fold')});
 }else plug('submit',e.target)
});
document.addEventListener('input',e=>{
 const control=e.target,key=control.dataset.volume;
 if(key){S.sound[key]=+control.value;control.nextElementSibling.textContent=control.value+'%';Q.audio?.update?.();persist()}
});
// 只在快门落下时飞入一次。收起窗口或切换动效时保留已贴好的凭条。
$('receipt').onanimationend=$('receipt').onanimationcancel=()=>$('receipt').classList.remove('fresh');
$('import').onchange=e=>{readGame(e.target.files[0]);e.target.value=''};
dlg.addEventListener('close',()=>{
 if(dlg.open)return;
 ++fxId;$('spark').width=1;$('insideToast').textContent='';ins.replaceChildren();
 // close 事件晚于跳页。触屏有时仍停在已关闭窗口的关闭键，此时也要补位，不能覆盖新页或用户刚选的控件。
 if(document.activeElement===document.body||dlg.contains(document.activeElement)){
  const trigger=oldFocus!==document.body&&oldFocus?.getClientRects().length?oldFocus:null;
  if(trigger?.matches('.paper-turn,.proof-tray .primary'))focusChoice(trigger);
  else (trigger||(S.hidden?$('task'):paper)).focus({preventScroll:true})
 }
 oldFocus=null
});
dlg.addEventListener('click',e=>{
 // 双击桌面图标时第一下已打开窗口，别让第二下落在遮罩上又关掉它。
 if(e.target!==dlg||e.detail>1&&oldFocus?.classList.contains('shortcut'))return;
 const r=dlg.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)shut()
});
// 只记录亲手打开的附件。站内搜索命中、重绘和后退也会触发原生 toggle。
// 进机位图时节目单常折在背面。能读到票根或代读全文时才记住楼号。
Q.notePostSource=id=>{
 if(!flag('postNo'))return;
 S.story.postSource=id;
 setDutyNote();QCWorld.desktop?.()
};
Q.readPostNumber=()=>{
 if(here().id!=='show'||S.clues.postNo||S.guest||practice||S.hidden||S.ending)return;
 const shown=[...paper.querySelectorAll('.gate-stub,.gate-notes blockquote')].some(el=>
  !el.closest('details:not([open])')&&el.getClientRects().length&&el.textContent.includes('3716'));
 if(shown)Q.notePostSource('show')
};
const pendingFolds=new Map();
paper.addEventListener('click',e=>{
 const el=e.target.closest('summary')?.parentElement;
 if(el?.dataset.expand)pendingFolds.set(el,el.open)
},true);
function recordFold(el){
 const openedByHand=pendingFolds.get(el)===false;
 pendingFolds.delete(el);
 if(!el.dataset.expand||!paper.contains(el))return false;
 const id=el.dataset.expand,v=here();
 if(!Array.isArray(v.open))v.open=[];
 v.open=v.open.filter(k=>k!==id);
 // 展开原件只是阅读。只有把留底与原帖、题名版本对上，才能带去校样。
 if(el.open){
  v.open.push(id);
  if(openedByHand&&!S.guest&&!practice){
   if(id==='transfer'&&v.id==='migrate'&&el.closest('[data-record="migrate-3"]'))S.story.sawTransfer=true;
   if(v.id==='show')Q.readPostNumber();
   else if(['source','print','sub'].includes(id))Q.notePostSource(id)
  }
 }
 return true
}
// 原生 toggle 可能晚于下一次取卡或跳转。只补记已经实际改变的折页。
Q.rememberFolds=()=>{
 for(const [el,wasOpen] of pendingFolds){
  if(!paper.contains(el))pendingFolds.delete(el);
  else if(wasOpen!==el.open)recordFold(el)
 }
};
paper.addEventListener('toggle',e=>{
 if(recordFold(e.target))persist()
},true);
paper.addEventListener('scroll',()=>{
 if(S.hidden)return;
 clearTimeout(throttle);throttle=setTimeout(()=>persist(),300)
},{passive:true});
window.addEventListener('pagehide',()=>persist());
document.addEventListener('visibilitychange',()=>{
 document.body.classList.toggle('asleep',document.hidden);
 if(document.hidden){++fxId;$('spark').width=1;persist()}
});
registerColumns();boot();desktopStart();
function desktopStart(){
 const previousSave=S.savedAt;
 wallpaper();warnSave();recordVisit();render();window.QCWorld?.resume?.();
 window.QCWorld?.recall?.(previousSave);
 window.QCWorld?.checkPreferences?.();
}
