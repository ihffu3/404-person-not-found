// 芦桥夜校的小摆渡。坐在窗边可慢慢看两岸，合上书能继续在船舱里走。
(()=>{
 'use strict';
 const W=window.QCWorld,R=Q.skiff,{prop,main,button:b,row,slip}=W;
 const layout={
  spawn:[229,228],walk:[18,160,462,251],
  blocks:[[18,160,197,198],[266,160,377,204],[392,160,462,171],[18,238,112,251],[326,237,462,251]],
  spots:{skf:[227,86],bkp:[58,225],dad:[132,148],lamp:[45,85],shelf:[320,148],dial:[409,122],exit:[445,59]},
  approach:{skf:[223,170],bkp:[98,215],dad:[171,218],lamp:[54,211],shelf:[274,224],dial:[402,189],exit:[447,184]}
 };
 const ink='#1c1838',violet='#352849',plum='#4d3450',wine='#783959',tea='#a35251',
  wood='#af644c',brass='#da8454',rose='#f66451',gold='#ffbf63',cream='#fff2b0',paper='#fff7d9',
  blue='#275281',jade='#1e726e',mint='#82decc',rust='#9b3a38';
 const {sin,cos,floor,round}=Math;
 function bench(g,x,y,w,seat){
  const {r,line,poly,oval}=g;
  const light=seat?'#42807d':tea;
  r(x-1,y+49,w+3,9,ink);r(x+7,y+58,8,14,violet);r(x+w-14,y+58,8,14,violet);
  r(x,y,w,36,ink);r(x+2,y+2,w-4,34,seat?jade:wine);
  r(x+3,y+3,w-5,2,light);r(x+4,y+8,w-9,19,seat?'#255361':'#63354b');
  for(let u=10;u<w-4;u+=13){
   r(x+u,y+9,2,17,light);r(x+u+2,y+9,1,17,'#2b1f3891');r(x+u,y+17,2,2,ink)
  }
  poly(ink,x,y+33,x+w-1,y+33,x+w+9,y+52,x-6,y+52);
  poly(light,x+2,y+34,x+w-3,y+34,x+w+5,y+48,x-3,y+48);
  line(x+1,y+41,x+w,y+41,seat?'#aab683':'#f08260');
  r(x-4,y+49,w+11,2,brass);r(x-2,y+52,w+5,3,plum);
  for(let a of [x+1,x+w-4]){r(a,y+23,4,32,ink);r(a+1,y+24,2,22,tea);r(a-2,y+21,8,3,brass)}
 }
 function wall(g){
  const {r,p,oval,panel,poly,path,glow,line,rand,pick,grad,label}=g;
  r(0,0,480,270,ink);
  r(0,0,480,176,grad(0,170,'#261d3b','#784051','#5c3a50','#331f3a'));
  for(let x=0;x<480;x+=11){
   r(x+2,0,8,163,pick(['#ffa05c2e','#44244850','#2d1e3996']));
   r(x+1,18,1,147,'#f691516f')
  }
  // 舷窗，右边过道的木门和嵌铜框的座号。
  panel(59,16,339,127,brass,gold,plum,ink);panel(62,19,333,121,tea,brass,plum,ink);
  r(66,23,325,113,ink);
  for(let x of [1,52,396,465]){
   panel(x,5,10,175,violet,tea,ink);
   for(let j=0;j<6;j++)r(x+4,26+j*27,2,2,brass)
  }
  panel(401,12,65,156,wine,brass,ink,ink);panel(408,17,52,140,wood,brass,plum);
  panel(414,22,40,134,tea,gold,ink);panel(419,33,30,63,ink,brass,violet);
  r(422,36,24,55,grad(35,93,blue,jade,'#f0bd85'));
  for(let y=69;y<95;y+=4)r(423+rand(9),y,12+rand(4),1,cream);
  r(445,102,4,23,ink);r(446,103,2,19,brass);r(439,105,8,3,gold);
  r(421,129,22,18,plum);for(let j=0;j<4;j++)r(422,131+j*4,20,2,tea);
  panel(11,45,38,29,ink,brass,violet);label('芦桥',30,55,11,cream);label('03',30,66,9,gold);
  r(0,0,480,10,ink);r(0,8,480,5,tea);r(0,10,480,1,brass);r(0,13,480,5,plum);
  for(const x of [7,106,208,301,394,461]){
   r(x,4,11,16,violet);r(x+1,11,9,6,ink);r(x+3,12,5,3,brass)
  }
  // 木地板，两条窄黄线以内是过道。
  r(0,164,480,106,grad(162,270,'#3c2338','#934749','#bc6b4d','#542c44'));
  for(let j=0;j<10;j++){
   const y=163+j*12;
   r(0,y,480,1,ink);r(0,y+1,480,1,plum);r(0,y+2,480,1,'#f9bc6e78');
   for(let k=0;k<32;k++)r(rand(480),y+3+rand(8),3+rand(31),1,pick(['#f6b97c24','#381c3a40']));
   for(let u=0;u<5;u++){
    const x=rand(80)+u*99;r(x,y,1,12,'#2517378f');p(x+3,y+5,brass);p(x-2,y+8,ink)
   }
  }
  for(const y of [201,245]){
   r(0,y,480,2,'#ffca6480');r(0,y+3,480,1,'#50233780')
  }
  for(let u=0;u<4;u++){
   const x=76+u*80;
   poly('#f9b46445',x,165,x+52,165,x+99,259,x-39,259)
  }
  // 脚边的行李和座位。
  oval(106,193,92,10,'#372039c9');oval(320,202,62,10,'#372039c9');
  bench(g,21,122,146,true);bench(g,272,132,97,false);
  const parcel=(x,y)=>{
   panel(x,y,31,24,rust,brass,plum);r(x+5,y+4,3,19,gold);r(x+22,y+4,3,19,gold);
   path(ink,x+10,y,x+10,y-5,x+20,y-5,x+20,y);r(x+10,y-5,10,1,cream);
   r(x+11,y+7,9,6,paper);r(x+13,y+8,5,3,jade)
  };
  parcel(39,150);parcel(270,171);
  panel(393,154,39,19,ink,brass,plum);label('出口',412,164,10,cream);
  return g.c.canvas
 }

 function man(g,awake){
  const {r,line,path,oval,poly,p}=g;
  // 手腕上的老夹子和一副银边眼镜。
  for(let x of [119,139]){
   r(x-3,168,10,21,ink);r(x-2,167,7,16,blue);
   r(x-3,184,9,4,paper);r(x-5,188,14,4,ink);r(x+1,189,6,1,wood)
  }
  poly(ink,104,165,108,134,124,121,142,126,152,151,145,173,119,175);
  poly('#326682',107,163,110,136,124,124,139,128,149,151,143,171,120,172);
  for(let j=0;j<5;j++)r(113+j*6,141,2,18,'#9fcee17f');
  poly(cream,117,127,126,140,136,129,127,123);
  const y=awake?109:115,x=awake?125:127;
  oval(x,y,16,18,ink);oval(x+2,y+2,13,15,'#f3ac6e');
  oval(x-2,y-8,15,10,plum);r(x-16,y-7,7,13,plum);
  r(x-9,y-12,6,11,'#8f7385');r(x-6,y-13,9,3,'#bb8d87');r(x-10,y-4,3,8,'#af8e8e');
  r(x+5,y-7,6,4,'#f3ac6e');r(x-6,y-3,2,5,'#f3ac6e');r(x+12,y+3,5,4,brass);
  for(let a of [x-4,x+8]){
   r(a,y,9,6,ink);r(a+1,y+1,7,4,cream);
   if(awake)r(a+3,y+2,2,3,ink);else r(a+2,y+3,5,1,ink)
  }
  r(x+4,y+2,5,1,ink);path(tea,x+5,y+10,x+8,y+11,x+11,y+10);
  r(x-9,y+1,6,2,ink);oval(x-10,y+5,3,4,brass);
  line(113,143,105,159,ink,5);line(113,142,105,158,jade,4);
  line(107,158,123,157,gold,5);r(110,155,3,10,brass);r(115,157,2,9,cream);
  line(143,140,149,148,'#316777',6);line(148,151,143,158,gold,5);
  poly(ink,117,135,136,141,158,137,153,159,136,166,120,159);
  poly(paper,119,137,136,143,156,139,152,157,136,164,122,158);
  line(136,144,136,162,brass);for(let i=0;i<5;i++){
   line(123,142+i*3,133,145+i*3,wood);line(139,146+i*3,151,143+i*3,wood)
  }
  r(117,153,9,6,'#f3a35f');r(149,150,7,6,'#f3a35f')
 }
 function light(g,on,t){
  const {r,poly,oval,glow}=g,x=30+round(sin(t*.77)*2);
  r(29,16,3,15,brass);r(28,40,3,52,ink);
  poly(ink,x-12,84,x+12,84,x+20,95,x-20,95);
  poly(on?gold:tea,x-10,85,x+10,85,x+17,93,x-17,93);
  r(x-17,94,34,1,cream);oval(x,99,6,5,on?cream:plum);
  if(on){
   glow(x,99,37,'#ffbc467a');poly('#ffbe6131',x-12,96,x+12,96,x+80,180,x-30,180);
   glow(69,157,86,'#ffd7664f')
  }
 }
 function radio(g,s){
  const {r,p,panel,oval,line,poly}=g,i=s.tasks.vot?.vote;
  r(381,146,57,5,ink);r(384,144,53,2,cream);
  line(418,110,430,73,ink,2);line(418,108,430,72,cream);r(429,70,4,5,gold);
  panel(386,111,46,33,wood,brass,violet);
  panel(391,115,35,9,ink,brass,tea);r(393,117,30,4,mint);r(404,116,1,6,rose);
  for(let x=393;x<411;x+=3)r(x,127,2,11,plum);
  for(let x of [417,425]){oval(x,132,4,4,ink);oval(x,131,3,3,cream);p(x,129,plum)}
  if([0,1,2].includes(i)&&!s.flags.cabinUnmask){
   const col=['#236184','#8d3f51','#338060'][i];
   panel(384,109,49,35,col,gold,brass);r(401,106,14,4,col);r(403,107,10,2,cream);
   for(let x=388;x<430;x+=3)p(x,139,gold);
   if(i===0){
    poly(cream,392,127,423,127,417,135,398,135);r(398,120,18,7,wood);r(404,116,2,7,cream);r(402,115,6,4,gold)
   }else if(i===1){
    oval(404,129,10,5,cream);line(410,128,414,119,cream,3);oval(415,117,4,3,cream);p(416,116,ink);r(418,118,5,1,gold)
   }else{
    oval(408,128,13,7,mint);
    for(let x of [402,413]){oval(x,120,4,5,paper);r(x,118,2,4,ink)}
    line(402,129,414,129,ink)
   }
  }
 }
 function foreground(g,s){
  const {r,p,oval,panel,poly,line,label,glow}=g;
  bench(g,-6,223,116,true);bench(g,338,228,154,false);
  panel(0,253,480,18,plum,brass,ink);r(0,258,480,4,ink);r(19,265,348,2,tea);
  for(const x of [13,86,154,311,385,469]){r(x,2,8,13,ink);r(x+1,9,5,3,brass)}
  for(const x of [89,193,357]){
   r(x-2,11,4,18,ink);r(x-1,11,2,17,tea);
   line(x,29,x-8,43,ink,3);line(x,29,x+8,43,ink,3);
   r(x-8,43,19,4,ink);r(x-6,44,15,2,brass)
  }
  // 书包、铅笔和搪瓷杯，全在玩家经过的前景。
  panel(361,219,51,25,tea,brass,ink);r(368,219,3,24,gold);r(401,219,3,24,gold);
  r(381,211,12,4,ink);r(381,214,3,5,ink);r(390,214,3,5,ink);r(381,226,10,6,ink);r(383,227,6,3,gold);
  r(376,247,52,2,brass);r(384,246,34,1,cream);r(425,247,6,2,rose);
  panel(424,225,21,23,cream,paper,brass);r(424,228,21,3,rust);r(427,237,13,5,rose);
  r(446,229,7,4,ink);r(449,232,4,9,ink);r(445,241,8,3,ink);
  W.foldBook.bench(g,s.tasks.bkp);
  if(s.flags.cabinLamp)glow(51,231,57,'#ffa75023')
 }
 // 把两种坐姿先画成像素图，再缩进整格船舱，书页与眼镜不产生半透明边缘。
 const poses=[];
 function reader(c,awake){
  const j=awake?1:0;
  if(!poses[j]){
   const sheet=poses[j]=W.paperCanvas(70,110),ctx=sheet.getContext('2d');
   ctx.translate(-95,-85);man(W.ink(ctx,918),awake)
  }
  c.drawImage(poses[j],102,104,56,88)
 }
 let back=null,sky=null,clock=0;
 const route=n=>Number.isInteger(n)&&n>=0&&n<6?n:0;
 function segment(t,s){
  const stop=s.still||s.flags.cabinStop,base=route(s.flags.cabinStart);
  const u=stop?0:Math.max(0,t-clock),part=floor(u/13),dt=u%13;
  return {i:(base+part)%6,dt,stop}
 }
 function paint(c,s){
  const g=W.ink(c,150),{r,p,line,poly,oval,glow,panel,label}=g;
  if(s.layer==='front'){foreground(g,s);return}
  if(!back)back=wall(W.ink(W.paperCanvas(480,270).getContext('2d'),4516));
  c.drawImage(back,0,0);
  if(!sky)sky=W.paperCanvas(384,216);
  const t=s.still?1:s.t,{i,dt,stop}=segment(t,s);
  const z=stop?0:dt/6.5-1;
  W.boatArt.passage(sky.getContext('2d'),i,t,z);
  c.drawImage(sky,0,17,384,169,68,24,320,111);
  if(!stop&&dt>12)r(68,24,320,111,'#14162b'+Math.round((dt-12)*255).toString(16).padStart(2,'0'));
  if(!stop&&dt<1&&t-clock>1)r(68,24,320,111,'#14162b'+Math.round((1-dt)*255).toString(16).padStart(2,'0'));
  for(let x of [86,168,289,345]){
   poly('#d5f3ff22',x,24,x+12,24,x-7,135,x-21,135);line(x+17,26,x-1,132,'#d4ecff48')
  }
  for(let x of [162,301]){panel(x,21,8,116,plum,brass,ink);r(x+2,39,2,3,cream)}
  r(61,134,332,7,ink);r(62,134,330,2,brass);r(67,137,320,2,wood);
  r(194,144,69,15,ink);label(W.boatArt.names[i],228,152,10,cream);
  reader(c,s.flags.cabinLamp||s.tasks.skf?.sent);
  light(g,s.flags.cabinLamp!==false,t);radio(g,s);
  panel(285,150,81,34,wood,brass,violet);r(287,184,75,4,ink);r(292,188,5,16,ink);r(354,188,5,16,ink);
  for(let j=0;j<3;j++){
   const x=293+j*22,v=s.tasks.skf?.covers?.[j]??-1;
   panel(x,155,20,24,v<0?cream:[rust,jade,blue][j],cream,ink);
   r(x+2,157,1,21,brass);
   if(v<0){r(x+6,159,11,1,wood);r(x+6,162,8,1,wood);r(x+14,173,3,3,rust)}
   else{r(x+5,160,12,12,[rose,mint,jade,gold,rose,brass][v]);r(x+6,168,10,3,plum);r(x+5,174,8,1,cream)}
  }
  if(s.tasks.skf?.sent){r(170,123,32,12,cream);r(173,125,18,2,rust);r(179,129,17,1,brass);oval(198,129,2,2,rust)}
 }

 const hereNow=()=>segment(W.elapsed(),{still:W.still(),flags:W.flags()});
 function travel(){
  const {i,stop}=hereNow();
  W.pop('芦桥 · '+W.boatArt.names[i],
   slip('六段水路。想多看一会儿，就停在这儿。')+
   row(main('cabinPaint','给爸爸画书皮'),b('game:skf','用网页画册'),b('look:skf','夜渡招贴'))+
   row(b('cabStep:-1','上一段'),!W.still()?b('cabStop',stop?'继续航行':'停船'):'',b('cabStep:1','下一段'))+
   (R.read().sent?row(b('reply:skf','取回眼镜')):''))
 }
 W.handlers.cabinPaint=()=>R.open();
 W.moves.cabStep=d=>{
  if(S.river.scene!=='cabin'||![1,-1].includes(+d))return;
  const i=W.flags().cabinStart=(hereNow().i+6+Number(d))%6;
  clock=W.elapsed();W.flags().cabinStop=true;W.dismiss();W.hud();persist(false);
  W.note(W.boatArt.names[i]+'　·　再点船窗，能接着走。')
 };
 W.handlers.cabStop=()=>{
  if(S.river.scene!=='cabin')return;
  const {i,stop}=hereNow();
  W.flags().cabinStart=i;W.flags().cabinStop=!stop;clock=W.elapsed();
  W.dismiss();W.hud();persist(false);W.note(stop?'开船喽。':'停在'+W.boatArt.names[i]+'。')
 };
 function lightSwitch(){
  const on=W.flags().cabinLamp===false;
  W.remember('cabinLamp',on);Q.audio?.tapeSwitch?.();
  W.note(on?'他睁开眼，说这页已经看了半个钟头。':'灯灭了。书还摊在膝盖上。')
 }
 function reading(){
  const s=R.read(),n=s.covers.filter(i=>i>=0).length;
  W.pop(s.sent?'半截天线 · 带着三本书回来':'半截天线 · 一双手压不住三册书',
   slip(s.sent?'他画完就睡了。我醒来一数，手里多了一叠船票。':
     n?'画好了 '+n+' 册。能帮忙照看另一边的窗户么？':'爸的书放大印成三本，封面都空着。帮我挑三幅岸景吧。')+
   row(main('cabinPaint',s.sent?'翻开船上的画':'坐下来擦窗'),b('cabOld:votWire-7','翻旧日记'))+
   (s.sent?row(b('reply:skf','回去找眼镜')):''))
 }
 W.moves.cabOld=id=>{
  if(S.river.scene==='cabin'&&['votStill-3','votWire-7'].includes(id))W.web(id,{fromScene:'cabin'})
 };
 function tune(){
  const s=S.tasks.vot,v=s?.vote;
  const name=['小夜渡','卷毛鹭','汽水蛙'][v];
  W.pop('收音机 · 两层布罩',
   slip(name?'你投过的「'+name+'」也上船啦。':'扬声器旁还压着一张没填的选票。')+
   row(name?main('cabRadio',W.flags().cabinUnmask?'把罩子盖上':'揭开布罩'):'',
    W.challenge('vot',name?'改一次票':'去投一票'),b('cabOld:votStill-3','放映社的那件')))
 }
 W.handlers.cabRadio=()=>{
  if(S.river.scene!=='cabin')return;
  W.remember('cabinUnmask',!W.flags().cabinUnmask);Q.audio?.tapeSwitch?.();W.dismiss();W.hud()
 };
 function paperBook(){
  const n=Q.popupBook.read().done;
  W.pop('绿长凳 · 蓝皮书',slip(n===4?'你选的伞已经撑好了。还想换个颜色吗？':'小孩第一次来剪头发，到底是谁在打伞？书页能立起来，换个角度看看。')+
   row(main('cabBook',n===4?'再翻翻':n?'接着翻':'翻立体书'),b('game:bkp','用网页看'),b('look:bkp','听他说当年'),n===4?b('reply:bkp','读回信'):''))
 }
 W.handlers.cabBook=()=>Q.popupBook.open();
 W.scenery.cabin={layout,paint};
 W.addPlace('cabin',{
  title:'芦桥夜渡',sub:'擦船窗，翻开长凳上的立体书',area:1,keys:['skf','bkp'],phase:'dusk',water:.72,
  date:'2023 / 08 / 17　夜校包船',
  init(){clock=0},env:()=>({actorScale:2}),
  spots:[
   {id:'skf',label:'看船窗',story:true,action:travel},
   {id:'bkp',label:'立体书',story:true,action:paperBook},
   prop('dad','读书人',reading),prop('lamp','拉灯线',lightSwitch),
   prop('shelf','三本书',()=>R.open()),prop('dial','收音机',tune),W.walkTo('rails','回芦桥')],
  hint(){
   if(R.read().sent)return '书在右手那把长凳上。翻翻爸爸留下的票。';
   if(W.still())return '去看船窗，手动换景。右边长凳上有三本书。';
   return '坐到窗边，替读书人的三册书各画一幅岸景。'
  }
 });
})();
