'use strict';
// 后窗只播放玩家亲手封存的七秒。画面为校对席的复原图，字幕从乙卷取，绝不另拼旁人的声音。
(()=>{
 const W=window.QCWorld,{button:b,main}=W;
 const round=Math.round;
 const allowed=()=>!practice&&Q.mayRewind(S);
 let clock=0,last=0,step=0,silent=false,finished=false,home=false;
 // 留在私人校对席的纸夹。只有原带、剪口与授权都在时才读，不给旧档补观察。
 function observations(){
  if(!allowed())return 0;
  const f=W.flags();
  return f.frameLatch!==true?0:f.frameKnock!==true?1:f.frameReply!==true?2:3
 }
 const interval=rows=>(rows[3][0]-rows[2][0]).toFixed(1)+' 秒';
 W.frameReceipt=desk=>{
  const segment=desk?.querySelector('[data-tape=segment]');
  segment?.replaceChildren();
  const note=desk?.querySelector('[data-frame-result]');
  if(!note)return;
  const seen=observations();
  const rows=seen>=2?Q.recoveredCues():[];
  note.hidden=!seen;
  note.textContent=seen===3?'凳脚声 → '+interval(rows)+' → 回应':['','窗扣已对准','已夹住凳脚声'][seen];
  // 纸夹只别在已展开的私人选段上，不能借它窥见封条外的时刻。
  if(!segment||segment.hidden)return;
  for(const [when] of rows.slice(2,seen+1)){
   const clip=document.createElement('i');
   clip.className='tape-frame';clip.style.left=(when-rows[0][0])*1000/divisions+'%';
   segment.append(clip)
  }
 };
 // 复原的动作只用来对照机位。声音落点取自封存选段，画面不作为当年的录像证据。
 // 雨衣从右侧木扣后走出。走动时两脚交替落地，袖口托着凳沿，凳腿和鞋底各有支点。
 function carryStools(g,n,knock,reply){
  const {box,line,poly,dot}=g;
  const edge='#211b39',night='#42324e',shade='#d77a25',yellow='#ffc52d',lit='#ffec72';
  const part=Math.min(1,n/knock),walk=Math.PI*6*part;
  const x=round(248-94*part),swing=round(8*Math.cos(walk));
  const drop=Math.max(0,1-Math.abs(n-knock)/5);
  const nod=Math.max(0,1-Math.abs(n-reply)/4);
  const sway=round(2*Math.cos(walk)),bend=round(4*drop)-round(2*nod);
  const hip=138-round(Math.abs(2*Math.sin(walk)))+bend;
  const shoulder=hip-43,head=x+sway-round(2*drop),hood=shoulder-29-round(3*nod);
  const stool=x-40+sway,foot=154+round(11*drop+2*Math.sin(walk));
  const hand=foot-49;
  dot(x-12,165,48,3,'#281a446b');
  for(const side of [-1,1]){
   const heel=x+side*swing,y=162-round(5*Math.max(0,side*Math.sin(walk)));
   const knee=x+side*5-round(3*Math.max(0,side*Math.sin(walk)));
   line(x+side*8-4,hip-5,knee-4,148,edge,9);
   line(knee-4,148,heel-4,y-6,edge,9);
   line(knee+1,149,heel+1,y-3,night,2);
   box(heel-9,y-1,15,6,edge);box(heel-8,y,7,1,'#cf8d84');box(heel-9,y+3,13,1,night)
  }
  poly(edge,[head-14,shoulder-2,head+13,shoulder-3,x+21,hip-4,x+26,hip+6,x+9,hip+11,
    x-25,hip+7,x-22,shoulder+22,x-33,hand+11,x-38,hand+2]);
  poly(shade,[head-12,shoulder,head+12,shoulder-1,x+19,hip-4,x+23,hip+5,x+9,hip+9,
    x-22,hip+5,x-20,shoulder+18,x-32,hand+8,x-35,hand+3]);
  poly(yellow,[head-8,shoulder+1,head+9,shoulder,x+15,hip-18,x+9,hip-24,x+12,hip-6,
    x+22,hip+4,x-18,hip+3,x-15,shoulder+25]);
  line(x-19,hip-3,x+17,hip-1,'#fff2bd',2);line(x+10,hip-18,x+15,hip-7,'#ee912a',2);
  // 帽檐朝外，只留背影和那道接缝。
  poly(edge,[head-18,hood+18,head-13,hood+5,head-4,hood,head+8,hood+2,head+14,hood+8,
    head+18,hood+25,head+12,shoulder+1,head-3,shoulder+5,head-16,shoulder-1]);
  poly(shade,[head-16,hood+17,head-11,hood+6,head-3,hood+2,head+8,hood+4,head+12,hood+8,
    head+16,hood+24,head+11,shoulder-1,head-3,shoulder+3,head-13,shoulder-2]);
  poly(yellow,[head-14,hood+14,head-9,hood+6,head-2,hood+3,head+10,hood+7,head+14,hood+21,
    head-3,hood+26,head-16,hood+18]);
  poly(lit,[head-11,hood+10,head-4,hood+4,head+7,hood+6,head-1,hood+7,head-12,hood+15]);
  poly(night,[head-16,hood+17,head-7,hood+21,head-9,shoulder,head-15,shoulder-3]);
  line(head+8,hood+9,head+12,hood+19,'#ffde56');
  // 同 L62 印样的八道坐沿，叠放在同一副可见的前脚上。
  for(const d of [-1,1]){
   line(stool+10*d,foot-72,stool+15*d,foot-1,edge,3);
   line(stool+10*d+1,foot-21,stool+15*d+1,foot-3,'#b94e48');
   box(stool+15*d-1,foot-2,5,3,edge);box(stool+15*d,foot-2,3,1,'#fff2bc')
  }
  line(stool-13,foot-12,stool+14,foot-12,edge,2);
  for(let j=0;j<8;j++){
   const y=foot-79+j*8;
   box(stool-15,y,32,7,edge);box(stool-14,y+1,29,4,'#b8434a');
   box(stool-14,y+1,29,1,'#ffa672');box(stool-12,y+2,3,2,'#ff7160');box(stool+8,y+3,7,2,'#933245')
  }
  line(head-11,shoulder+5,stool+11,hand,edge,10);
  line(head-11,shoulder+5,stool+12,hand,yellow,8);
  line(head-10,shoulder+5,stool+13,hand,lit,3);
  box(stool+8,hand+2,8,6,edge);box(stool+9,hand+2,6,4,'#ffbb85');
  if(n===knock){
   line(stool-20,161,stool-26,157,'#fffacd',2);
   line(stool-22,165,stool-29,165,'#ffdd64',2);
   line(stool-16,158,stool-17,155,'#fffacd')
  }
  return {foot:[stool-13,foot],hood:[head,hood+12]}
 }
 // 同一扇窗的风景和五金只画一次。拖动时重画中间那层，手和凳脚会被扣柄与木板遮住。
 function makeView(canvas,knock,reply){
  const glass=document.createElement('canvas'),outside=document.createElement('canvas');
  Q.windowView(outside,'window');Q.windowMask(glass);
  const g=art(canvas,300,210),{ctx,box}=g;
  return n=>{
   ctx.drawImage(outside,0,0);
   for(let i=0;i<8;i++)box(167+(i*31+n*2)%78,86+i*3%12,3+i%4,1,'#fff4ba90');
   const subject=carryStools(g,n,knock,reply);
   ctx.drawImage(glass,0,0);
   box(0,0,300,10,'#fff9ea');box(0,186,300,24,'#fff9ea');
   box(0,0,11,210,'#fff9ea');box(289,0,11,210,'#fff9ea');
   ctx.font='bold 9px Consolas,monospace';ctx.fillStyle='#6f4c49';
   ctx.fillText('B-02',13,201);ctx.fillText('08  08  16',231,201);
   return subject
  }
 }
 // 七秒用校对席的十分之一秒刻度，末端为开区间。按钮、拖动和按键共用这把尺。
 const divisions=70;
 const printedTime=n=>'00:'+n.toFixed(1);
 function viewerHTML(){
  const move=(key,text,label)=>`<button type="button" data-frame="${key}" aria-label="${label}">${text}</button>`;
  return `<section class="rvFrameStudy" data-frame-view aria-label="校对席逐格查看">
   <div class="rvFramePrint">
    <div class="rvFrameBy" data-frame="by"><span>L62 · 照相丁试印</span><span>后窗 · 动作复原</span></div>
    <div class="rvFrameGlass" data-frame="glass">
     <canvas data-frame="picture" role="img"></canvas>
     <canvas data-frame="print" role="img" aria-label="L62 试印。黄雨衣扶着一摞凳子，右侧窗扣遮住了雨衣一角。"></canvas>
     <i class="rvFrameLine" aria-hidden="true"><b>↔</b></i>
     <i class="rvFrameTarget" data-frame="target" aria-hidden="true" hidden></i>
     <input data-frame="wipe" aria-label="移动印样与复原图的分界" aria-describedby="frame-note"
      type="range" min="0" max="300" step="1" value="143">
    </div>
    <div class="rvFramePair" data-frame="pair" hidden></div>
   </div>
   <div class="rvFrameConsole">
    <div class="rvFrameReadout"><time data-frame="stamp"></time><span>乙卷原时 · 每格 0.1 秒</span></div>
    <div class="rvFrameWords" data-frame="caption" role="status"></div>
    <div class="rvFrameRuler" data-frame="ruler">
     <i data-frame="gap" hidden></i><i data-frame="flag-knock" hidden></i><i data-frame="flag-reply" hidden></i>
     <i data-frame="head"></i><i data-frame="missed" hidden>×</i>
     <input data-frame="position" type="range" aria-label="逐格回放位置" min="0" max="${divisions-1}" step="1" value="0">
    </div>
    <div class="rvFrameMove">
     ${move('back','−1 格','倒回一格')}${move('forward','+1 格','前进一格')}
     <button type="button" data-frame="cue"></button>
    </div>
    <div class="rvFrameCheck">
     <div id="frame-note" data-frame="note" role="status"></div>
     <button type="button" data-frame="check" aria-describedby="frame-note"></button>
    </div>
   </div>
  </section>`
 }
 function viewer(el){
  if(!allowed()||!el?.isConnected||dlg.open)return;
  const film=W.current()===W.maps.windowTape;
  if(film?W.paused()||!$('rvStory').contains(el):
     S.hidden||W.live()||here().id!=='deck'||!paper.contains(el)||!el.closest('[data-tape=done]'))return;
  const rows=Q.recoveredCues();
  const times=rows.map(row=>round((row[0]-rows[0][0])*10));
  const knock=times[2],reply=times[3],lastFrame=divisions-1;
  const title='乙卷 B-02　/　私人逐格复原';
  if(film)W.pop(title,viewerHTML(),'rvWide rvFramePanel');
  else{
   modal(title,viewerHTML(),'rvFramePanel');
   dlg.addEventListener('close',()=>{
    if(!dlg.open&&dlg.classList.contains('rvFramePanel')){
     $('wtitle').textContent='';dlg.classList.remove('rvFramePanel')
    }
   },{once:true})
  }
  const root=(film?W.panel:ins).querySelector('[data-frame-view]');
  const ui=Object.fromEntries([...root.querySelectorAll('[data-frame]')].map(node=>[node.dataset.frame,node]));
  const at=i=>100*i/lastFrame+'%';
  const stamp=i=>printedTime(rows[0][0]+i/10);
  const render=makeView(ui.picture,knock,reply);
  Q.opticalPrint(ui.print,'front');
  for(const n of times){
   const tick=document.createElement('span');
   tick.style.left=at(n);ui.ruler.prepend(tick)
  }
  ui['flag-knock'].style.left=at(knock);ui['flag-reply'].style.left=at(reply);
  ui.gap.style.left=at(knock);ui.gap.style.width=at(reply-knock);
  const progress=observations();
  let figure,paired=!film&&progress===3;
  let n=film?Math.min(lastFrame,Math.floor(clock*10+.00001)):progress>=2?times[progress]:0;
  // 窗口只借用原带当前位置。改分界、走带、夹纸片都不写回校时台或放映时钟。
  function usable(){
   return root.isConnected&&allowed()&&
    (film?W.current()===W.maps.windowTape&&!W.panel.hidden:!S.hidden&&dlg.open&&!W.live()&&here().id==='deck')
  }
  function compare(){
   if(ui.pair.children.length)return;
   for(const [key,label,index] of [['knock','凳脚声',knock],['reply','回应',reply]]){
    const scene=render(index),foot=key==='knock';
    const [x,y]=foot?scene.foot:scene.hood;
    const button=document.createElement('button');
    button.type='button';button.dataset.frame='go-'+key;
    button.setAttribute('aria-label',label+'，'+stamp(index)+'，回看这一格');
    button.setAttribute('aria-describedby','frame-note');
    const {c,ctx}=art(null,112,120);
    ctx.drawImage(ui.picture,x-56,y-(foot?100:38),112,120,0,0,112,120);
    c.setAttribute('aria-hidden','true');
    const slip=document.createElement('span'),time=document.createElement('time');
    time.textContent=stamp(index);
    slip.append(label,time);button.append(c,slip);
    button.onclick=()=>{
     if(usable()){
      seek(index);ui.position.focus()
     }
    };
    ui.pair.append(button)
   }
  }
  function showPair(){
   seek(n===knock?knock:reply,true);
   ui.pair.firstElementChild.focus({preventScroll:true});
   (film?root.closest('.rvBody'):dlg).scrollTop=0
  }
  // 错格时把取景角落在当时那只凳脚或帽沿上。纸边盖住细节时，把印样退到左边。
  function pointAt(x,y,miss){
   ui.target.style.left=x/3+'%';
   ui.target.style.top=y/2.1+'%';
   ui.target.classList.toggle('rvFrameMiss',miss);
   ui.target.hidden=false
  }
  function refresh(error=''){
   const seen=observations(),latch=seen===0;
   ui.target.hidden=true;
   if(error&&!latch){
    const [x,y]=seen===1?figure.foot:figure.hood;
    if(+ui.wipe.value>x-20)ui.wipe.value=12;
    pointAt(x,y-3,true)
   }
   const x=+ui.wipe.value,onLatch=x>=246&&x<=282;
   if(latch&&(onLatch||error))pointAt(264,95,!!error);
   const place=onLatch?'木窗扣':x>282?'相纸右边':x>184?'红凳和雨衣':x>64?'长椅和渡船':'窗框左边';
   ui.glass.style.setProperty('--divide',x/3+'%');
   ui.wipe.setAttribute('aria-valuetext','分界在'+place);
   ui['flag-knock'].hidden=seen<2;
   ui.gap.hidden=ui['flag-reply'].hidden=seen<3;
   ui.missed.hidden=!error||latch;
   ui.ruler.style.setProperty('--at',at(n));
   ui.glass.classList.toggle('rvFrameMiss',!!error&&latch);
   ui.note.classList.toggle('rvFrameMiss',!!error);
   ui.check.textContent=['对窗扣','夹住凳脚声','夹住回应',paired?'回到逐格':'并看两格'][seen];
   ui.note.textContent=error||[
    '拖动纸边，对齐两幅图里的窗扣。',
    '窗扣对齐了。凳脚在哪一格碰响？',
    '再往后一点。她在哪一格应了声？',
    seen===3?'凳脚声和回应相隔 '+interval(rows)+'。':''
   ][seen];
   ui.pair.hidden=!paired;
   ui.glass.hidden=ui.note.hidden=paired;
   if(paired)compare();
   const labels=ui.by.children;
   labels[0].textContent=paired?'相隔 '+interval(rows):'L62 · 照相丁试印';
   labels[1].textContent=paired?'点图回到那一格':'后窗 · 动作复原'
  }
  function seek(index,compareFirst=false){
   n=Math.max(0,Math.min(lastFrame,index));
   paired=compareFirst;
   const row=times.reduce((prev,when,i)=>when<=n?i:prev,0);
   ui.position.value=n;
   ui.position.setAttribute('aria-valuetext',stamp(n)+'，第 '+(n+1)+' 格');
   ui.stamp.textContent=stamp(n);
   if(ui.caption.textContent!==rows[row][1])ui.caption.textContent=rows[row][1];
   ui.cue.textContent=n<reply?'下一声':'回片头';
   if(!paired)figure=render(n);
   ui.picture.setAttribute('aria-label','后窗动作复原。木窗扣固定在右边。'+
    (n<knock?'黄雨衣抱着红凳往左走，凳脚悬着。':n===knock?'红凳的左脚刚碰下去。':
     n<reply?'凳脚弹开。':'黄雨衣的帽沿抬了一下。'));
   refresh()
  }
  function mark(){
   if(!usable())return;
   const seen=observations();
   if(seen===3)return paired?seek(n):showPair();
   if(!seen){
    if(+ui.wipe.value<246||+ui.wipe.value>282)
     return refresh(+ui.wipe.value>282?'纸边越过了窗扣。往左退一点。':'窗扣还在纸边右侧。找木框上两颗铜螺丝。');
    ui.wipe.value=12
   }else if(seen===1&&n!==knock){
    return refresh(n<knock?'凳脚还悬着。往后看。':'凳脚已经弹开。倒到刚碰响的那一格。')
   }else if(seen===2&&n!==reply){
    return refresh(n<=knock?'回应在碰响之后。第一只夹子还在。':
      n<reply?'她还没出声。回应就在后面。':'已经听见回应了。倒回刚出声的那一格。')
   }
   W.flags()[['frameLatch','frameKnock','frameReply'][seen]]=true;
   W.frameReceipt(paper);
   if(film)$('rvStory').querySelector('.rvTapeKeys>span').textContent=tapeStamp(rows[step]);
   Q.audio?.snip?.();persist(false);
   if(seen===2)showPair();else seek(n)
  }
  ui.wipe.oninput=()=>{if(usable())refresh()};
  ui.position.oninput=()=>{if(usable())seek(+ui.position.value)};
  ui.back.onclick=()=>{if(usable())seek(n-1)};
  ui.forward.onclick=()=>{if(usable())seek(n+1)};
  ui.cue.onclick=()=>{if(usable())seek(times.find(i=>i>n)??0)};
  ui.check.onclick=mark;
  ui.check.onkeydown=e=>{if(e.key==='Enter'&&e.repeat)e.preventDefault()};
  if(progress)ui.wipe.value=12;
  if(paired)showPair();
  else{
   seek(n);
   (progress?ui.position:ui.wipe).focus({preventScroll:true})
  }
 }
 W.handlers.frameDesk=viewer;

 function studio(ctx,t,ended){
  // 窗外仍然是同一天的北栈，机位挪到窗框内。保留渡船、乘客、黄雨衣的原生像素。
  ctx.save();ctx.translate(-83,-29);ctx.scale(1.175,1.175);
  W.pier(ctx,{year:2008,phase:'dusk',level:6,people:true,intro:true,fromWindow:true,t:7.8+t*.79,boat:0,side:'',layer:'back'});
  ctx.restore();
  const edge='#241c3a',dark='#352844',berry='#654061',cedar='#9d555c',sun='#fab16f',shine='#ffe8a3',milk='#fff3ce',cool='#525184';
  const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(round(x),round(y),w,h)};
  const disc=(x,y,r,c)=>{
   for(let j=-r;j<=r;j++){
    const n=round(Math.sqrt(r*r-j*j));box(x-n,y+j,2*n+1,1,c)
   }
  };
  const line=(x,y,u,v,c,k=1)=>{
   const n=Math.max(Math.abs(x-u),Math.abs(y-v),1);
   for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,k,k,c)
  };
  // 双扇木窗、玻璃里的斜光、窗扣。
  for(const start of [-18,191,459]){
   box(start-4,0,30,200,edge);box(start,0,21,200,berry);box(start,0,4,200,cedar);box(start+4,0,2,200,sun);
   box(start+13,0,5,200,dark);box(start+24,0,2,200,sun);
   for(let j=0;j<11;j++)box(start+7+(j*3)%6,(j*59)%190,1,4+(j*3)%19,dark)
  }
  for(const x of [51,64,324,331,389]){
   line(x,0,x-62,119,'#fffbd124',x%4+1)
  }
  box(0,0,480,11,edge);box(0,11,480,5,dark);box(0,16,480,2,cedar);
  box(191,112,18,10,edge);box(192,113,16,7,cedar);box(193,113,14,2,sun);box(184,115,17,4,edge);box(184,115,16,1,shine);
  for(let i=0;i<18;i++){
   const k=(37+i*77+Math.sin(t*.6+i)*5)%430;
   box(25+k,55+(i*57-t*4+142)%137,i%2+1,1,'#ffe7ad9e')
  }
  // 机架和窗台。
  box(0,193,480,77,edge);box(0,193,480,3,sun);box(0,196,480,5,cedar);box(0,201,480,5,berry);
  box(0,211,480,59,dark);
  for(let i=0;i<55;i++)box(i*71%478,214+(i*13%56),i*7%28+4,1,berry);
  // 收班的麦克风，开关已经弹起。
  line(39,269,40,218,edge,3);line(40,219,90,211,edge,3);
  for(const side of [0,1]){
   const x=60+side*11;
   box(x-2,130,5,62,edge);box(x,131,2,51,cedar);box(x,147,2,8,sun)
  }
  box(43,189,47,11,edge);box(45,188,43,6,berry);box(49,187,35,3,cedar);box(56,185,21,3,sun);
  box(50,91,33,47,edge);disc(66,92,16,edge);disc(66,134,16,edge);
  box(53,91,27,42,berry);disc(66,92,13,berry);disc(66,132,13,berry);
  box(55,91,9,45,cedar);box(55,90,2,40,sun);box(62,82,8,2,shine);
  for(let j=0;j<10;j++)box(55,91+j*4,23,2,edge);
  box(47,107,5,13,cool);box(81,107,5,13,cool);box(90,198,52,14,edge);box(92,197,46,6,berry);
  box(100,194,20,8,edge);box(102,193,16,5,'#78bcc8');box(102,193,16,2,milk);
  // 放音机。卷盘、磁带走向和两列指针都跟着七秒片段走。
  box(341,153,130,80,edge);box(343,151,125,76,berry);box(343,150,123,2,sun);box(346,154,119,69,dark);
  box(348,161,115,41,edge);box(349,162,113,37,'#171831');
  for(const [i,x] of [374,437].entries()){
   disc(x,179,20,cedar);disc(x,179,19,edge);disc(x,179,round(i?10+t*.86:16-t*.86),berry);
   disc(x,179,10,'#9292b8');disc(x,179,8,'#c3bad3');
   for(let n=0;n<3;n++){
    const a=t*2.2+n*Math.PI*2/3;
    disc(x+round(6*Math.cos(a)),179+round(6*Math.sin(a)),2,dark)
   }
   disc(x,179,3,edge);box(x-1,177,3,2,milk);
   line(x,198,405,197,'#cd846a',1)
  }
  for(let j=0;j<2;j++){
   const x=353+j*34;box(x,205,31,14,edge);box(x+1,206,29,11,sun);
   for(let i=0;i<7;i++)box(x+3+i*4,207,1,2,berry);
   line(x+15,216,x+(ended?3:round(14+Math.cos(t*11+j)*6)),208,edge)
  }
  box(426,207,30,10,edge);box(427,208,28,7,cool);disc(445,211,2,ended?'#bc7b89':'#a0f8be');
  for(let x=360;x<=446;x+=13){box(x,224,11,7,edge);box(x+1,224,9,4,cedar)}
  // 手写交接号的纸盒、窗上的两张贴签。
  box(105,221,62,12,edge);box(102,215,63,12,'#94708b');box(103,214,60,9,'#eabe9d');box(107,217,36,4,'#f9deac');
  box(24,40,56,24,'#4a2f5ecc');box(22,38,56,24,'#fff1c6');box(43,35,12,6,'#cab491bf');
  ctx.fillStyle=dark;ctx.font='bold 11px monospace';ctx.fillText('B · 02',28,54);
  box(309,227,54,18,milk);box(308,226,52,2,'#db8991');box(311,231,37,1,berry);box(311,236,29,1,cedar)
 }
 function title(){
  return W.keycap('2008 / 08 / 16　原带回放','候船室后窗 · 乙卷 B-02',b('closeTape',home?'回阁楼':'回校时台'))
 }
 function tapeStamp(entry){
  const clip=step===2&&observations()>=2||step===3&&observations()===3;
  return (clip?'✓ ':'')+printedTime(entry[0])
 }
 function story(){
  const entry=Q.recoveredCues()[step];
  if(!entry)return '';
  const control=finished?main('replayCut','再放一遍'):silent?main('tapeNext','下一处　›'):b('tapeNext','下一处');
  const line=step===3?entry[1].split('　').map(part=>`<span>${esc(part)}</span>`).join('　'):esc(entry[1]);
  const memory=finished?'摄影版七楼　「'+esc(R['photo-6'].text)+'」':'私下复原　·　人声以字幕呈现';
  return `<div class="rvFilm rvReel rvListen"><div class="rvDate">${memory}</div>
   <div id="rvSubtitle" role="status">${line}</div>
   <div class="rvTapeKeys"><span>${tapeStamp(entry)}</span>${control}${b('frameDesk','逐格看')}${finished?b('closeTape',home?'收好磁带':'回到剪辑'):''}</div></div>`
 }
 function refreshFrame(focus=false){
  const wrap=$('rvStory'),active=document.activeElement;
  const back=focus||wrap.contains(active);
  const keep=!focus&&active?.dataset.w;
  wrap.innerHTML=story();W.redraw();
  if(back)([...wrap.querySelectorAll('button')].find(el=>el.dataset.w===keep)||wrap.querySelector('button'))?.focus({preventScroll:true})
 }
 function change(index,focus=false){
  step=index;
  if(step===2)Q.audio?.stool?.();
  // 留下最后半秒的回答，直到玩家收好它。
  finished=step===3&&(silent||clock>=7);
  refreshFrame(focus)
 }
 function restart(){
  clock=step=0;last=W.elapsed();finished=false;silent=W.still();
  Q.audio?.tapeSwitch?.();refreshFrame(true)
 }
 function advance(){
  if(W.current()!==W.maps.windowTape||W.paused()||!allowed())return;
  if(finished)return restart();
  clock=step===3?7:Q.recoveredCues()[step+1][0]-49;
  last=W.elapsed();change(Math.min(3,step+1),true)
 }
 W.maps.windowTape={
  front:false,water:.16,idle:()=>finished,back:'closeTape',focus:()=>284,
  init(r,opts){
   home=opts.restore?!!r.flags.tapeFromRoom:!!opts.home;
   r.flags.tapeFromRoom=home;
   clock=step=last=0;finished=false;silent=W.still();Q.audio?.tapeSwitch?.()
  },
  header:title,story,key:advance,
  env:()=>({noActor:true,phase:'dusk',year:2008}),
  paint(ctx){studio(ctx,clock,finished)},
  tick(t){
   const dt=Math.max(0,t-last);last=t;
   if(silent!==W.still()){silent=W.still();refreshFrame()}
   if(silent||finished)return;
   clock=Math.min(7,clock+dt);
   const index=clock>=6.5?3:clock>=5.8?2:clock>=2.8?1:0;
   if(step!==index||clock>=7)change(index)
  },
  exit(){
   Q.audio?.studioPause?.();
   // 网页可能马上切换为游客。隐藏的放映层不留字幕、标记、最后一格或私人按钮。
   $('rvStory').replaceChildren();$('rvHeader').replaceChildren();
   const screen=$('rvScene');
   screen.getContext('2d').clearRect(0,0,screen.width,screen.height)
  }
 };
 W.handlers.listenDesk=()=>{
  if(allowed())W.enter('windowTape',{home:S.river?.scene==='room'})
 };
 W.handlers.closeTape=()=>{
  if(W.current()!==W.maps.windowTape)return;
  if(home)W.enter('room');
  else{
   // 放映是剪辑台的临时视图。出门前留在别的标签的座位，等真正收工回去再用。
   W.web(undefined,{keepTab:true});
   paper.querySelector('[data-w=listenDesk]')?.focus({preventScroll:true})
  }
 };
 W.handlers.tapeNext=advance;
 W.handlers.replayCut=()=>{if(W.current()===W.maps.windowTape&&allowed())restart()}
})();
