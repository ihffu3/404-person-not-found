'use strict';
// 红票与长椅。初次进入、重看片头与读档分别落在原来的时刻。
(()=>{
 const W=window.QCWorld,{button:b,main,keycap:place}=W;
 const R=()=>S.river, flags=()=>R().flags;
 const back=()=>b('web','回电脑');
 const mapKey=()=>b('places','街坊图');
 const discover=()=>b('discover','环顾');
 const inspectHint=()=>W.still()?'点物件直接调查。':Q.inputHint('轻点物件走近调查，连点两下可直达。','单击物件走近调查，双击可直达。');
 const actions=()=>discover()+(flags().returned||flags().met||flags().got_coupon?W.bagBtn?.()||'':'')+((S.clues.path&&flags().gate||flags().met||W.classic()||flags().free||S.ending||W.streets?.[R().scene])?mapKey():'')+back();
 const pier=(ctx,env)=>W.pierPaint(ctx,env);
 const jetty=()=>({...W.pierLayout,approach:{
  bench:[189,213],gate:[273,180],boat:[249,179],window:[75,200],stools:[319,209],rail:[389,178]}});
 const slip=(text,cls='')=>`<p class="rvLine ${cls}">${esc(text)}</p>`;
 const row=(...items)=>`<div class="rvButtons">${items.join('')}</div>`;
 const photo=(old=false,side=S.side)=>`<div class="rvPhoto">${pic(old,'',side)}<time>${old?'2008.08.16':'2023.08.16'}</time></div>`;
 function flash(){
  if(W.still())return;
  W.root.classList.remove('expose');
  requestAnimationFrame(()=>{if(W.live())W.root.classList.add('expose')})
 }
 let beat=0,held=null,delay=0;
 const captions=['「各位旅客，请带好随身物品。」','咔嚓。','十五年过去，长椅还在。'];
 const manual=()=>W.still()||W.classic();
 const watch=()=>!!flags().replay;
 function begin(){
  if(watch()){
   const f=flags(),scene=f.replayScene,at=[f.replayX/100,f.replayY/100],minimized=f.replayHidden;
   for(const k of ['replay','replayScene','replayX','replayY','replayHidden'])delete f[k];
   if(scene&&scene!=='opening'&&owns(W.maps,scene)&&at.every(Number.isFinite))W.enter(scene,{at});
   else{W.web();if(minimized&&!S.hidden)hideWindow()}
   return
  }
  if(W.classic()){W.web(here().id==='camera'?null:'camera');return}
  W.enter('jetty')
 }
 function replay(){
  const r=R();
  if(r.scene==='opening')return;
  persist();
  Object.assign(r.flags,{replay:true,replayScene:r.scene,replayX:Math.round(r.x*100),replayY:Math.round(r.y*100),replayHidden:!!S.hidden});
  W.enter('opening')
 }
 W.replayOpening=replay;
 W.resumeWebStart=()=>{
  const r=R(),f=r.flags;
  if(!W.classic()||!W.live())return false;
  if(r.scene==='opening'){
   W.enter('opening');
   return true
  }
  if(r.scene==='jetty'){
   if(f.receiptPending){delete f.receiptPending;f.webReceipt=true}
   const aim=f.aim;
   delete f.aim;
   W.web('camera',{chosen:aim||S.side});
   return true
  }
  if(r.scene==='room'&&!f.pc&&S.shot){
   f.webMessage=true;W.web('camera');return true
  }
  return false
 };
 // 同一机位的十五年。远岸先盖起高楼，接着水面空下来，最后关上票窗。近处的长椅始终压在原位。
 const clamp=t=>Math.max(0,Math.min(1,t));
 function seasons(ctx,env){
  if(env.t<12.8){pier(ctx,env);return}
  const age=clamp((env.t-12.8)/2.8);
  const today={...env,intro:false,year:2023,level:0,boat:1,t:Math.max(0,env.t-15.6)};
  if(age>=1){pier(ctx,today);return}
  pier(ctx,env);
  ctx.save();ctx.beginPath();
  // 楼房从江面向上露出，不拉长像素。新旧画面分别由原来的两张布景绘制。
  for(let x=0;x<480;x+=12){
   const lifted=clamp((age-(x*13%41)/138)/.35);
   const height=Math.round(lifted*104);
   ctx.rect(x,104-height,12,height);
   ctx.rect(x,104,12,Math.round(166*clamp((age-.24-(x*3%53)/355)/.52)))
  }
  ctx.clip();pier(ctx,today);ctx.restore();
  // 春天的花、冬天的细雪和夏末落叶只经过一次，时间来自场景钟，打开菜单也会停下。
  ctx.save();
  const colors=['#ffb1b8','#fff0f1','#f2a962'];
  for(let n=0;n<105;n++){
   const season=n%3,d=age*2.2-season*.55-(n*17%19)/57;
   if(d<0||d>1)continue;
   const x=Math.round((n*137+d*111+Math.cos(n+12*d)*17)%510)-15;
   const y=Math.round(-15+315*d+9*Math.sin(n+7*d));
   ctx.fillStyle=colors[season];ctx.globalAlpha=Math.min(.83,(1-age)*9,d*6);
   ctx.fillRect(x,y,season===1?1:3,1);
   if(season!==1)ctx.fillRect(x+1,y+(Math.sin(n+d*20)>0?1:-1),2,1)
  }
  ctx.restore()
 }
 const movieTime=t=>manual()?[4.2,10.3,16.45][beat]:(held??t)-delay;
 function pauseFrame(){
  if(manual())return advance();
  if(held===null)held=W.elapsed();
  else{delay+=W.elapsed()-held;held=null}
  W.hud()
 }
 W.maps.opening={
  init(){beat=0;held=null;delay=0},paint:seasons,front:false,whole:true,focus:()=>240,
  env:(r,elapsed)=>{
   // 快门响时把人和凳脚留在画面里一瞬。三张停格也用同一时刻的原始像素。
   const t=movieTime(elapsed),time=t<=10.3?t:Math.max(10.3,t-.85);
   // 拍完才离泊。快门停格和重新开动的第一帧共享同一个船位。
   const leaving=clamp((time-10.3)/5.3);
   return {phase:'dusk',year:2008,intro:true,level:6,side:'',still:false,
    t:time,boat:leaving*leaving*(3-2*leaving)}
  },
  header:()=>`<div class="rvPlace"><time>${beat===2?'2023':'2008'} / 08 / 16</time><strong>栖川 · 北栈</strong></div>
   <div class="rvTools">${b('skip',watch()?'回到原处':'跳过片头')}</div>`,
  story:()=>`<div class="rvFilm ticketFilm"><div id="rvSubtitle" aria-live="polite">${captions[beat]}</div>
    ${manual()?main('nextBeat',beat===2?watch()?'回到原处':'去长椅边　›':'下一张　›'):held!==null?main('nextBeat','继续播放'):''}</div>`,
  tick(t){
   if(manual()||held!==null)return;
   const stamp=movieTime(t);
   if(stamp>=16.8){begin();return}
   if(beat===0&&stamp>=10.3||beat===1&&stamp>=14.25)advance()
  },
  idle:()=>held!==null||manual(),fieldTap:pauseFrame,key:pauseFrame,
  back:'pause'
 };
 function advance(){
  if(beat===2){begin();return}
  beat++;W.hud();
  if(manual())$('rvStory').querySelector('[data-w=nextBeat]')?.focus({preventScroll:true});
  if(beat===1){Q.audio?.camera?.();if(!manual())flash()}
 }
 function examine(title,quote,other=''){
  W.pop(title,slip(quote)+row(other,b('resume',R().scene==='room'?'回阁楼':'回渡口')))
 }
 function ticketWindow(){
  const where=flags().receiptPending||flags().aim?'长椅上':'你手里';
  W.pop('停售的红票',`<div class="ticketSpecimen" role="img" aria-label="北栈渡船票样，五角">
   <span><svg width="72" height="22" viewBox="0 0 72 22" fill="currentColor" aria-hidden="true" shape-rendering="crispEdges">
    <path d="M1 14h70l-7 6H9zM10 7h52v6H10zM18 3h35v3H18zM28 0h2v4h-2zM44 0h2v4h-2z"/>
    <path d="M13 10h46" fill="none" stroke="#ac3032" stroke-width="3" stroke-dasharray="4 2"/>
   </svg>北栈渡船</span><b>五角</b></div>`+
   slip('玻璃后面压着一张旧票样，跟'+where+'那张一模一样。')+
   row(main('seek:bench','去长椅边'),b('resume','再逛逛')),'ticketWindow')
 }
 function camera(){
  if(S.shot&&flags().receiptPending)return receipt();
  const s=R().flags.aim||S.side;
  W.pop('小港征片　/　同一把长椅',
   photo(false,s)+`<div class="rvShutter"><strong>「带件自己的东西入镜。」红票放哪边？</strong>${row(
   ...['L','R'].map(k=>b('side'+k,k==='L'?'左端':'右端','',`aria-pressed="${k===s}"`)),main('shutter','按快门'))}</div>`,'rvWide');
  hydrate(W.panel);
  placeTicket(W.panel.querySelector('.rvPhoto'))
 }
 // 取景器里先移票，松手才改落点。拖出照片、竖向滚动和来电中断都还原原片。
 function placeTicket(frame){
  let held,preview;
  frame.classList.add('ticketFinder');
  Q.dragSurface(frame);
  function at(e){
   const box=frame.firstElementChild.getBoundingClientRect();
   return [(e.clientX-box.left)*432/box.width,(e.clientY-box.top)*182/box.height]
  }
  frame.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||held)return;
   const [x,y]=at(e),side=frame.firstElementChild.dataset.side;
   const center=side==='L'?145:234;
   held={id:e.pointerId,x,y,side,center,onTicket:Math.abs(x-center)<=29&&Math.abs(y-140)<=22};
   frame.setPointerCapture(e.pointerId)
  };
  frame.onpointermove=e=>{
   if(e.pointerId!==held?.id||!held.onTicket)return;
   const [x,y]=at(e);
   if(!held.moved&&Math.hypot(x-held.x,y-held.y)<4)return;
   held.moved=true;
   // 合上两张重拍照的空半边，票底仍是这把椅子的木纹。
   preview??=art(null,432,182);
   preview.ctx.drawImage(imgSets.L,0,0);
   preview.ctx.drawImage(imgSets.R,0,0,190,182,0,0,190,182);
   pierTicket(preview,x-held.x+held.center,y-held.y+140);
   frame.firstElementChild.getContext('2d').drawImage(preview.c,0,0)
  };
  frame.onlostpointercapture=frame.onpointercancel=frame.onpointerup=e=>{
   if(e.pointerId!==held?.id)return;
   const start=held;
   held=null;
   if(!frame.isConnected)return;
   if(start.moved)hydrate(frame);
   if(e.type!=='pointerup'||start.side!==frame.firstElementChild.dataset.side)return;
   const [x,y]=at(e);
   if(x<0||x>432||y<0||y>182)return;
   if(start.moved){
    const cx=x-start.x+start.center,cy=y-start.y+140;
    if(cx<78||cx>294||cy<100||cy>168)return;
    W.act(cx<190?'sideL':'sideR')
   }else if(Math.hypot(x-start.x,y-start.y)<8)W.act(x<216?'sideL':'sideR')
  }
 }
 const receiptLine=()=>`<div class="ticketSlip"><time>2023.08.16　18:52</time><b>红票在${S.side==='L'?'左':'右'}</b></div>`;
 const stub=()=>`<p class="ticketShift">你的照片已投到小港图床，等早班选图。明晚轮你去晚报值班，校对十五周年版。</p>
  <details class="ticketStub"><summary>小港图床　/　重拍组收件联</summary>
  <p>「同一把长椅」　北栈组<br>来稿已收到。</p></details>`;
 const message=()=>`<div class="ticketMsg"><b>向晚　8 月 17 日　18:42</b>
  <p>今晚你值班吧？十五周年版要用停航那天的照片，替我把把关。</p></div>`;
 function receipt(){
  W.pop('小港图床　/　收到了',photo(false)+receiptLine()+stub()+row(main('nextDay','次日　去值班阁楼　›')),'rvWide ticketPrint');
  hydrate(W.panel)
 }
 W.ticketReceipt=()=>receiptLine()+stub();
 W.ticketMessage=message;
 W.maps.jetty={
  layout:jetty,paint:pier,dir:'left',
  env:r=>({phase:'dusk',year:2023,side:r.flags.aim||(r.flags.receiptPending?S.side:''),boat:1,level:0}),
  header:()=>place('2023 / 08 / 16　18:52','十五年后 · 北栈',discover()),
  story:()=>flags().receiptPending?`<div class="rvMission">${main('nextDay','次日　去值班阁楼　›')}</div>`:
   flags().aim?`<div class="rvMission"><b>小港图床征片</b>红票在长椅${flags().aim==='L'?'左':'右'}端。${b('seek:bench','回到取景框','ticketInHand')}</div>`:
   `<div class="rvMission"><b>北栈停航十五年</b>小港图床征片。<span>把${b('seek:bench','手里的红票','ticketInHand')}</span>放上长椅，给今天拍张照。</div>`,
  ready(){if(flags().receiptPending&&W.panel.hidden)receipt()},
  key(k){if(k==='e'&&$('rvNearby').querySelector('[data-w=use]'))W.act('use');else W.choose('bench')},
  spots:()=>[
   {id:'bench',main:true,label:flags().receiptPending?'再看收件照':flags().aim?'取景框':'放下船票',face:'up',act:camera},
   {id:'window',label:'售票窗',face:'up',act:ticketWindow},
   {id:'gate',label:'停航告示',bounds:[245,128,300,178],face:'up',act:()=>examine('停航十五周年','小港图床在征集重拍照片。「拍下北栈长椅，带件自己的东西入镜。」',b('seek:bench','去长椅边'))},
   {id:'rail',label:'救生圈',face:'up',sound:'door',act:()=>examine('江边的救生圈','绳子都晒白了。过桥到对岸只要十分钟，长椅上再没人等船了。')}
  ]
 };
 const roomStatus=()=>!flags().pc;
 function contact(){
  W.pop('栖川晚报　/　值班消息',(S.shot?photo(false)+receiptLine():'')+
   message()+row(main('link','摄影版 · 北栈，最后一班　↗')),'rvChatbox ticketPrint');
  hydrate(W.panel)
 }
 W.maps.room={
  layout:()=>W.roomLayout,paint:(c,e)=>W.roomPaint(c,e),dir:'up',
  env:r=>({phase:roomStatus()?'night':Q.morningSky?.()?'morning':'night'}),
  header:()=>place(roomStatus()?'2023 / 08 / 17　18:42':Q.playerStamp().slice(0,16).replaceAll('-',' / '),roomStatus()?'第二天 · 值班阁楼':'我的阁楼',roomStatus()?discover():actions()),
  story:()=>roomStatus()?'<div class="rvMission"><b>向晚</b>　发来一条消息。</div>':
    W.showIceShop()?'<div class="rvMission">江堤冰室收桌子前，想把两张明信片摆回老座位。</div>':'',
  spots:()=>[
   {id:'pc',label:roomStatus()?'读向晚的消息':'坐到电脑前',main:roomStatus(),face:'up',act:()=>roomStatus()?contact():W.web()},
   {id:'window',label:W.has('letterboat')?'窗外 · 窗台':'窗外',face:'up',
    bounds:W.has('letterboat')?[124,35,179,114]:undefined,
    act:()=>examine('沿江路','从这里能看见亮灯的楼房。把目光再往东移一点，就是那把长椅。',(W.boatButton?.()||'')+(S.clues.path?b('past','看北栈旧景'):''))},
   W.boatSpot?.(),
   {id:'cat',label:flags().purring?'听呼噜':'床边的三花',face:'down',act:()=>{
    const familiar=flags().purring;
    W.pop('阁楼的三花',slip(familiar?(flags().got_pawSlip?'它拨了拨你挎包里那张白猫的照片，把爪子收到了肚皮底下。':'细细的呼噜声。耳朵跟着楼下车灯的影子转了一圈。'):'尾巴横在床沿。你挪一步，它的尾巴也挪一寸。')+
     row(main('stroke',familiar?'挠挠下巴':'伸手摸摸'),roomStatus()?b('seek:pc','去听消息'):''))
   }},
   {id:'lamp',label:R().lamp?'关台灯':'开台灯',face:'up',act:()=>{R().lamp=!R().lamp;W.hud();persist()}},
   ...(!roomStatus()?[
    (W.access().folder||W.access().location)&&{id:'board',label:'软木板',face:'up',act:()=>W.act('board')},
    (W.access().gift||W.has('letterboat'))&&{id:'drawer',label:W.atticLabel?.()||'抽屉',face:'up',act:()=>W.act('curios')},
    W.access().radio&&{id:'radio',label:'收音机',sound:'tapeSwitch',face:'up',act:()=>W.act('radio')},
    W.access().street&&{id:'door',label:W.showIceShop()?'出门 · 去江堤':'出门',main:!!W.streetSeat(),face:'up',act:()=>W.act('places')},
    W.access().gift&&{id:'shelf',label:'书架',face:'up',act:()=>W.act('roomStyle')},
    ...(W.access().gift&&W.atticSpots?.()||[])
   ]:[])
  ]
 };
 Object.assign(W.handlers,{
  skip:begin,nextBeat:pauseFrame,
  classic(){
   delete flags().replay;R().mode='classic';W.enter('opening')
  },
  sideL:()=>aim('L'),sideR:()=>aim('R'),
  shutter(){
   if(R().scene!=='jetty'||flags().receiptPending)return;
   S.side=flags().aim||S.side;S.shot=true;delete flags().aim;
   flags().receiptPending=true;Q.audio?.camera?.();flash();W.hud();receipt();persist(false)
  },
  nextDay(){
   if(!S.shot||!flags().receiptPending)return;
   delete flags().receiptPending;W.enter('room');Q.audio?.ping?.()
  },
  stroke(){
   if(R().scene!=='room')return;
   flags().purring=true;W.dismiss();W.hud();persist(false);
   W.note(roomStatus()?'呼噜，呼噜。桌上的电脑又响了一声。':'它把头搁在你掌心里。')
  },
  link(){
   if(!roomStatus()||R().scene!=='room')return;
   flags().pc=true;
   if(!S.read.includes('hello'))S.read.push('hello');
   S.story.questionsOnly??=true;
   W.web('photo')
  },
  room(){
   if(!S.shot&&!hasRead('photo')&&W.classic()){W.enter('jetty');return}
   W.keepSeat?.();flags().pc=true;W.enter('room')
  },
  replay,
  past(){if(S.clues.path||S.ending||evidencePath())W.enter('past')},
  discover(){
   const items=W.current()?.spots?.(R())||[];
   W.pop('环顾四周',`<div class="rvPoints">${items.filter(Boolean).map(t=>b('seek:'+t.id,t.label,t.main?'rvAccept':'')).join('')}</div>`+
   '<small>'+inspectHint()+'</small>')
  },
  pause(){
   const opening=R().scene==='opening';
   W.pop('栖川 · 夏末',row(main('resume','继续'),b('openSave','存档与重玩'),b('openSettings','声音与显示'))+
    (opening?'<p class="rvLine">'+(manual()?Q.inputHint('轻点画面翻到下一张。','点画面或按回车翻到下一张。'):
     Q.inputHint('轻点画面暂停，再点继续。','点画面或按空格，可以停下来读字幕。'))+'</p>':
     '<p class="rvHow">'+inspectHint()+Q.inputHint('点地面移动，点右上角的叉返回。','方向键或 WASD 行走，E 调查，Esc 返回。')+'</p>')+
    (loadReport||!storageOK?slip($('warningText').textContent):'')+
    (opening?row(b('skip',watch()?'回到原处':'跳过片头')):flags().pc?row(b('web','回电脑'),b('room','回阁楼'),b('replay','重看片头')):''))
  },
  openSettings:()=>settings(),openSave:()=>storage()
 });
 function aim(k){
  if(flags().receiptPending||R().scene!=='jetty')return;
  flags().aim=k;
  const frame=W.panel.querySelector('.rvPhoto');
  frame.firstElementChild.outerHTML=pic(false,'',k);hydrate(frame);
  for(const choice of W.panel.querySelectorAll('.rvShutter [aria-pressed]'))
   choice.setAttribute('aria-pressed',String(choice.dataset.w==='side'+k));
  W.hud();persist(false)
 }
 W.route=(key,el)=>{
  const [verb,...args]=key.split(':');
  if(verb==='seek'){W.dismiss();W.choose(args[0]);return}
  if(verb==='page'){
   const id=args[0];
   // 保留回帖的楼号，交给浏览器的 splitPlace 定位。街坊图和读者版另列在内置页里。
   if(!owns(Q.records,id)&&!owns(builtins,id))return;
   const options={};
   if(id==='l62'&&el?.hasAttribute('data-reverse')){
    options.optBack=true;
    if(!S.guest&&!practice)flags().turned=true
   }
   if(el?.hasAttribute('data-return'))options.fromScene=R().scene;
   return W.web(id,options)
  }
  if(owns(W.moves,verb))W.moves[verb](...args)
 };
 W.pier=pier;W.jetty=jetty;W.examine=examine;W.slip=slip;W.row=row;W.photo=photo;W.actions=actions
})();
