'use strict';
(()=>{
 const W=window.QCWorld;
 const entry=(id,txt,ico)=>`<button type="button" data-w="${id}">${icon(ico)}${txt}</button>`;
  $('drawer').querySelector('.drawerHead').insertAdjacentHTML('afterend',entry('room','我的阁楼','pc')+entry('places','出门逛逛','ship')+entry('tools','显示全部工具','folder')+entry('simplify','网页排版','image')+'<button type="button" data-act="settings" id="rvMode">'+icon('pc')+'像素现场与片尾</button>'+entry('replay','重看片头','ship')+'<button type="button" data-act="reset" id="rvNew">'+icon('moon')+'新开一夜</button>');
 $('task').insertAdjacentHTML('afterend','<button data-w="room" id="rvHome">阁楼</button>');
 const decide=$('drawer').querySelector('[data-w=simplify]');
 const doc=document.body;
 W.access=()=>{
  const r=W.ensure(),all=!!practice||!!r.flags.free||!!S.ending||S.guest,lead=S.clues,id=here().id;
  const hasSlip=!!(r.flags.returnedPhoto||r.flags.explore||lead.only||hasRead('seek')||hasRead('show')||hasRead('topic')||S.story.heldDraft||r.flags.gate);
  const sites=all||hasSlip||!!lead.number||id==='start'||id==='atlas'||id==='search';
  const street=all||!!r.flags.explore||!!r.flags.met||!!r.flags.gate||id==='atlas'||!!lead.only||!!r.flags.returned||!!r.flags.leftStreet;
  const local=all||street||hasSlip||!!lead.number||!!r.flags.explore;
  const gift=all||seenEndings.size>0||r.picks.length>0||Object.keys(S.tasks.echo||{}).length>0||!!S.tasks.stl?.done||!!S.tasks.crab;
  return {
   all,sites,street,gift,local,paper:hasSlip,
   location:all||hasSlip||!!r.flags.returned||!!r.flags.tools,
   radio:all||lead.catalog||lead.consent||hasRead('radio')||hasRead('register')||hasRead('deck'),
   guest:all||lead.cut||lead.terms||hasRead('release'),
   folder:all||evidencePath()||S.clips.length>0,
   lookup:sites||!!r.flags.tools
  }
 };
 // 只在这一页发出一次邀请。读档和换模式不重播；旅途中用原页本身作书签。
 let offered=null;
 const offHours=()=>!S.guest&&!practice&&!S.ending;
 // 复原图能直达当年的面馆，没有经过今夜的街坊图。
 function firstWalk(){
  const f=W.flags();
  if(hasRead('atlas')||f.leftStreet)return false;
  const shop=id=>W.streets[id]?.keys?.length&&W.streets[id].year!==2008;
  return !shop(W.houses[f.met])&&!Object.keys(f).some(k=>k.startsWith('been_')&&f[k]&&shop(k.slice(5)))
 }
 function quietMoment(){
  if(!offHours()||S.hidden||W.live()||dlg.open||!W.access().street||!firstWalk())return false;
  const id=here().id;
  if(['seek','missing','proof','deck','release','mailbox','camera'].includes(id)||
     received('request')&&!S.clues.consent||S.clues.sync&&!S.clues.cut)return false;
  return W.flags().renewed||S.clues.proof
 }
 const iceOpen=()=>!W.flags().been_coolbox&&!hasRead('smmAsk')&&!S.tasks.smm?.done;
 W.doorLabel=()=>iceOpen()?'下楼看冰室的旧明信片 · 回来接着查':'下楼走走 · 回来接着查';
 function syncDoor(){
  const home=$('rvHome'),f=W.ensure().flags;
  if(offered&&(offered.page!==here()||offered.mode!==S.river.mode||!offHours()||W.live()))offered=null;
  if(!f.doorShown&&quietMoment()){
   offered={page:here(),mode:S.river.mode};f.doorShown=true;persist(false)
  }
  const invite=!!offered&&!S.hidden&&offHours()&&!W.live();
  const inBook=invite&&dlg.open&&!!ins.querySelector('[data-w=stepOut]');
  const button=invite&&!inBook&&!home.hidden&&home.offsetWidth>0;
  home.textContent=button?W.doorLabel():'阁楼';
  if(button)home.title='下楼走走，回来还在这一页。';
  else home.removeAttribute('title');
  home.classList.toggle('rvDoorLit',button);
  home.dataset.w=button?'stepOut':'room';
  let link=$('rvStreetNote');
  if(!link&&invite&&!button){
   $('sideNotes').insertAdjacentHTML('beforebegin',W.button('stepOut',W.doorLabel(),'jump','id="rvStreetNote"'));
   link=$('rvStreetNote')
  }
  if(link){
   link.hidden=!invite||button;
   if(invite)link.textContent=W.doorLabel()
  }
  // 窄屏不把邀请藏到任务本里。贴在窗口下沿，不挡住原页，也不接管焦点。
  const narrow=invite&&!button&&!inBook&&!link?.offsetWidth;
  let pocket=$('rvPocketInvite');
  if(narrow&&!pocket){
   $('paper').insertAdjacentHTML('afterend',W.button('stepOut',W.doorLabel(),'rvDoorLit','id="rvPocketInvite"'));
   pocket=$('rvPocketInvite')
  }
  if(pocket){
   pocket.hidden=!narrow;
   if(narrow)pocket.textContent=W.doorLabel()
  }
  $('logKey').classList.toggle('rvDoorLit',narrow&&!pocket?.offsetWidth)
 }
 W.doorNote=()=>offered&&offHours()&&!$('rvHome').offsetWidth;
 // 错过一次不再催。邀请夹在任务本，读到原信或进过冰室就取下。
 W.keptIce=()=>!offered&&!S.guest&&!practice&&!W.live()&&!!W.flags().doorShown&&W.access().street&&iceOpen();
 W.handlers.keptIce=()=>{
  if(!W.keptIce())return;
  W.keepSeat();
  if(W.classic()){shut();go('smmAsk')}
  else W.enter('coolbox')
 };
 W.streetSeat=()=>{
  if(!offHours()||!S.river?.flags?.onWalk)return null;
  for(const [i,t] of S.tabs.entries()){
   const at=t.stack.findIndex(v=>v.streetSeat===true);
   if(at!==-1)return {i,at,v:t.stack[at]}
  }
  return null
 };
 W.showIceShop=()=>!!W.streetSeat()&&iceOpen();
 // 没点临时邀请，稍后自己从阁楼、任务本或菜单出发，同样能接上桌面的活。
 W.keepSeat=()=>{
  if(!offHours()||W.live()||W.flags().onWalk||!W.access().street||here().id==='atlas')return;
  if(!offered&&!W.flags().doorShown&&!W.flags().renewed&&!S.clues.proof)return;
  if(!offered&&(hasRead('atlas')||W.flags().leftStreet))return;
  rememberScroll();offered=null;
  here().streetSeat=true;W.flags().onWalk=true
 };
 W.handlers.stepOut=()=>{
  if(!offered||!offHours()||!W.access().street||W.live())return;
  W.keepSeat();
  syncDoor();
  if(W.classic())go('atlas',{},S.tabs.length<10);
  else W.handlers.room()
 };
 W.returnToSeat=()=>{
  const seat=W.streetSeat();
  if(!seat)return;
  rememberScroll();shut();
  S.active=seat.i;tab().at=seat.at;S.hidden=false;render();
  paper.focus({preventScroll:true})
 };
 function endWalk(v){
  if(!offHours()||!W.flags().onWalk||W.live())return;
  const seat=W.streetSeat();
  if(!seat||seat.v===v){
   if(seat)delete v.streetSeat;
   delete W.flags().onWalk
  }
 }
 dlg.addEventListener('close',()=>{if(!dlg.open&&!W.live())syncDoor()});
 window.addEventListener('resize',()=>{if(offered)syncDoor()});
 W.handlers.tools=()=>{
  const r=W.ensure();r.flags.free=!r.flags.free;refresh();
  notify(r.flags.free?'全部工具已经放回桌面。':'只显示当前会用到的工具。')
 };
 function showTools(r){
  const a=W.access();
  for(const [name,key] of [['rvFullDesk','all'],['rvMoreSites','sites'],['rvNeighbours','street'],['rvGifts','gift'],['rvRadio','radio'],['rvPublish','guest']])doc.classList.toggle(name,!!a[key]);
  const tools=$('drawer').querySelector('[data-w=tools]');
  tools.lastChild.nodeValue=r.flags.free?'工具全开 · 按进度显示':'按进度 · 显示全部工具';
  tools.setAttribute('aria-pressed',String(!!r.flags.free));
  $('rvMode').lastChild.nodeValue=W.classic()?'纯网页 · 去设置':'像素现场与片尾 · 开';
  $('rvMode').hidden=practice||S.guest;
  $('rvNew').hidden=!!practice||S.guest;
  if(!W.classic()&&!S.guest&&S.clues.path&&!S.ending){
   let shot=$('rvHarbour');
   if(!shot){
    shot=document.createElement('button');shot.id='rvHarbour';shot.dataset.w='restoreScene';
    shot.innerHTML='<canvas width="240" height="58" aria-hidden="true"></canvas><span></span>';
    $('jobStep').before(shot)
   }
   const level=W.level(),text=['江边的长椅','渡船回来了','白杠凳','后窗亮了','广播间亮了','喇叭收班','完整的北栈'][level];
   const stamp=W.restored().map(Number).join('');
   if(shot.dataset.stamp!==stamp){
    shot.dataset.stamp=stamp;
    const img=W.stillFrame('past',[]),ctx=shot.firstChild.getContext('2d');
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(img,0,53,480,116,0,0,240,58);
    const grew=shot.dataset.level!=null&&Number(shot.dataset.level)<level;
    shot.lastChild.textContent=text+'　›';shot.dataset.level=level;
    if(grew&&!W.still())shot.animate([{transform:'rotate(-2deg) scale(.98)'},{transform:'rotate(1deg) scale(1.045)'},{transform:'none'}],{duration:540,easing:'ease-out'});
    shot.setAttribute('aria-label','北栈复原图 · '+text+'，查看变化')
   }
  }else $('rvHarbour')?.remove()
 }
 // 小屏和最大化只用一排。沿用相同按钮，读屏名、快捷键和当前任务保持一致。
 const lowDesk=matchMedia('(max-width:900px),(max-height:555px)');
 const joinBar=()=>{
  const join=!S.hidden&&(S.wide||lowDesk.matches);
  const status=$('status'),tray=$('tray'),dock=$('taskDock');
  if((status.parentElement===tray)===join)return;
  const focused=document.activeElement;
  if(join){
   status.prepend(dock);
   $('mailKey').before(status)
  }else{
   main.append(dock,status)
  }
  tray.classList.toggle('mergedBar',join);
  if(focused!==document.body&&focused.isConnected&&focused.getClientRects().length&&document.activeElement===document.body)focused.focus({preventScroll:true})
 };
 lowDesk.addEventListener('change',()=>{joinBar();if(offered)syncDoor()});
 function toggles(){
  joinBar();
  const r=W.ensure(),modern=!W.classic(),allow=!S.guest&&!practice,a=W.access();
  showTools(r);
  doc.classList.remove('rvAskURL');
  const start=allow&&!a.all&&!a.paper;
  const info=evidencePath()||S.clips.length>0;
  const early=start&&['photo','quote','ledger','camera','old','now','help','offline'].includes(here().id);
  doc.classList.toggle('rvModern',modern);
  doc.classList.toggle('rvPure',!modern);
  doc.classList.toggle('rvLocal',a.local);
  doc.classList.toggle('rvBeforeSlip',start);
  doc.classList.toggle('rvStillPage',here().id==='missing'&&!here().missing);
  doc.classList.toggle('rvBeginning',early&&!S.hidden);
  doc.classList.toggle('rvQuietDesk',!a.all&&!S.hidden);
  doc.classList.toggle('rvNoPhoto',!info);
  doc.classList.toggle('rvShortcuts',early&&!r.flags.tools);
  doc.classList.toggle('rvNoWorld',!allow);
  doc.classList.toggle('rvUnlocked',a.local);
  decide.lastChild.nodeValue=Q.compactReading()?'精简阅读 · 展开网页':'完整网页 · 精简阅读';
  decide.setAttribute('aria-pressed',String(!Q.compactReading()));
  $('rvHome').hidden=!allow||!modern||!a.local;
  syncDoor();
  W.refreshFact()
 }
 W.refreshFact=()=>{
  if(!S.guest&&!practice&&S.story.questionsOnly&&!S.ending){
   const fact=W.material?.();
   let tick=$('rvFact');
   if(!tick){tick=document.createElement('button');tick.type='button';tick.id='rvFact';$('prompt').after(tick)}
   tick.textContent=fact?fact[1]+' ↗':'';
   if(fact)tick.dataset.go=fact[0];else delete tick.dataset.go;
   tick.hidden=!fact;
  }else $('rvFact')?.remove();
 }
 W.desktop=toggles;
 // 只在冷启动时读前一次存盘时间。提示不要求确认，不改动手里的物件、选项或焦点。
 W.recall=saved=>{
  if(!Number.isFinite(saved)||saved<=0||Date.now()-saved<30*60000||!storageOK||loadReport||conflict||
    S.guest||practice||S.ending||!S.river?.flags.pc||dlg.open||S.river.flags.confirmPreferences)return;
  const scene=S.river.scene;
  if(['opening','jetty','windowTape','finale'].includes(scene))return;
  if(!scene&&(S.hidden||here().id==='missing'||here().id==='dead'))return;
  const work=W.pausedWork()?.[1];
  if(W.classic()&&!work)return;
  const spot=scene?$('rvHeader').querySelector('strong')?.innerText:Q.sideStory?.();
  const fact=work||dutyFacts().at(-1)?.[1];
  const question=$('prompt').textContent.trim();
  const start=spot?'上次停在「'+spot+'」':fact?'上次值班，'+fact:'向晚在等你核对旧照';
  const message=start+'。'+(spot&&fact?fact+'。':'')+(work?'':question);
  const el=$(scene?'rvCaption':'toast');
  if(scene)W.note(message,8500);else notify(message,8500);
  const clear=()=>{
   if(el.textContent===message)el.textContent='';
   for(const e of ['pointerdown','keydown','wheel'])document.removeEventListener(e,clear,true)
  };
  for(const e of ['pointerdown','keydown','wheel'])document.addEventListener(e,clear,{capture:true,passive:true});
  setTimeout(clear,9000)
 };
 W.handlers.simplify=()=>{
  const f=W.ensure().flags;f.fullWeb=!f.fullWeb;
  refresh();notify(f.fullWeb?'已展开完整网页。':'已切回精简阅读。')
 };
 // 排版、工具和演出互不推断。旧“经典”用户可一次确认，不替玩家改变剧情。
 const rows=(migration=false)=>{
  const r=W.ensure(),f=r.flags;
  const pair=(key,title,choices,selected)=>`<fieldset data-setting="${key}"><legend>${title}</legend>${choices.map(([id,label])=>
   `<label><input type="radio" name="${key}" value="${id}"${selected===id?' checked':''}> ${label}</label>`).join('')}</fieldset>`;
  return `<div class="rvPrefs">
   ${pair('webFormat','网页排版',[['short','精简阅读'],['full','完整网页']],f.fullWeb?'full':'short')}
   ${pair('pixelMode','像素现场与片尾',[['story','开启'],['classic','纯网页']],r.mode)}
   <p>纯网页以连照和回信代替现场与动画。切换保留进度。</p>
   ${pair('toolMode','桌面工具',[['auto','按进度显隐'],['all','全部显示']],f.free?'all':'auto')}
   ${migration?'<label><input type="checkbox" name="watchIntro"> 先重看片头，再回到这里</label>':''}
   ${b('savePreferences',migration?'按这些选择继续':'应用显示设置',migration?'old':'','primary')}
  </div>`
 };
 W.preferencePanel=()=>practice||S.guest?'':rows();
 W.checkPreferences=()=>{
  if(!S.river?.flags.confirmPreferences||S.guest||practice||conflict||dlg.open||W.live())return;
  modal('接着上次的进度',`<p>你停在《${esc(pageTitle(here().id))}》。旧版的“经典”设置可以分开选了。</p>${rows(true)}`)
 };
 W.savePreferences=()=>{
  const read=key=>ins.querySelector(`.rvPrefs input[name="${key}"]:checked`)?.value;
  const r=W.ensure(),f=r.flags,mode=read('pixelMode');
  const watch=f.confirmPreferences&&ins.querySelector('[name=watchIntro]')?.checked;
  if(!['story','classic'].includes(mode)||S.guest||practice)return;
  f.fullWeb=read('webFormat')==='full';
  if(read('toolMode'))f.free=read('toolMode')==='all';
  f.confirmPreferences=false;r.mode=mode;
  shut();
  if(W.live()&&W.classic()){if(!W.resumeWebStart?.())W.web()}
  else refresh();
  persist(false);
  if(watch)return W.replayOpening();
  notify([f.fullWeb?'完整网页':'精简阅读',W.classic()?'纯网页':'像素现场与片尾已开',f.free?'显示全部工具':'工具随进度显示'].join(' · '))
 };
 function openBar(address=false){
  if(address&&doc.classList.contains('rvQuietDesk'))doc.classList.add('rvAskURL');
  if(doc.classList.contains('rvShortcuts')){
   W.ensure().flags.tools=true;
   doc.classList.remove('rvShortcuts');
  }
 }
 document.addEventListener('keydown',e=>{
  if(!W.live()&&(e.key==='F6'||e.key==='/'&&!e.target.closest('textarea,input')))openBar(e.key==='F6')
 },true);
 W.handlers.bar=()=>{
  openBar();$('query').focus()
 };
 $('tools').insertAdjacentHTML('beforeend','<button id="rvSearch" type="button" data-w="bar">查找</button>');
 W.decorate=(box,v)=>{
  if(S.guest||!box)return;
  if(W.classic()){if(v.fromScene)W.street?.(box,v);return}
  W.chapter?.(box,v);W.street?.(box,v);
 };
 Q.modules.push({
  arrive:endWalk,
  after(){W.afterPage?.(here())}
 });
 W.handlers.now=()=>W.web('photo');
})();
