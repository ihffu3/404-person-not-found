// 白鹭汀 · 旧渡口保留的一截木桩。退回栈道时，最新选中的照片留在左边的小相框内。
(()=>{
 'use strict';
 const W=window.QCWorld,{prop,main,button:b,slip,row}=W;
 const A=W.herons,L=Q.egretLens;
 const layout={
  spawn:[237,228],walk:[19,179,463,251],
  blocks:[[19,179,91,195],[117,179,182,196],[275,179,310,188],[332,179,387,197]],
  spots:{egr:[150,119],sign:[49,119],guest:[293,127],time:[365,63],boots:[302,240],exit:[443,126]},
  approach:{egr:[150,207],sign:[48,209],guest:[263,193],time:[355,213],boots:[305,215],exit:[442,187]}
 };
 const tones=['morning','dusk','night'],names=['晨光','晚霞','月色'];
 const time=f=>tones.includes(f.streetHour)?tones.indexOf(f.streetHour):[1,2].includes(f.marshTime)?f.marshTime:0;
 const rust='#ae5345',ochre='#dd8650',apricot='#ffcb70',sun='#fff094',snow='#fffddd',oak='#55304b',
       ink='#161934',teal='#1f675e',mint='#92e2bf',iron='#333354',blue='#397b99';
 const decks=[],smallBird=W.paperCanvas(480,256);
 function platform(n){
  if(decks[n])return decks[n];
  const a=W.paperCanvas(),g=W.ink(a.getContext('2d'),5684);
  const {r,line,oval,poly,p,panel,grad,pick,rand}=g;
  const dark=n===2?iron:oak,brown=[rust,oak,iron][n],warm=[ochre,rust,'#67455c'][n];
  r(0,177,480,94,grad(177,95,dark,brown,warm,brown));
  for(let j=0;j<19;j++){
   const x=j*29-22,t=(x-240)*.36;
   line(x,177,x+t,270,dark,2);
   line(x+2,178,x+2+t,270,warm);
   for(let i=0;i<20;i++){
    const y=178+rand(89),u=x+5+rand(20)+t*(y-177)/93;
    line(u,y,u+3+t*.12,y+12,rand(4)?dark+'62':apricot+'40')
   }
   for(let y of [189,252])for(let v of [6,24]){
    const u=x+v+t*(y-177)/93;
    oval(u,y,1,1,ink);p(u,y-1,apricot)
   }
  }
  // 两道粗缆让看鸟的人留在栏杆后面。
  for(let x=-10;x<480;x+=82){
   for(let y of [149,162]){
    for(let i=0;i<82;i++){
     const h=y+6*Math.sin(i/82*Math.PI);
     r(x+i,h,1,4,dark);p(x+i,h,apricot);if(i%3===1)p(x+i,h+1,ochre)
    }
   }
  }
  for(let x=-10;x<480;x+=82){
   oval(x+1,184,12,3,ink+'7e');panel(x-5,141,12,43,dark,warm,ink);
   oval(x,141,6,2,brown);r(x-4,141,8,1,apricot);
   for(let y of [146,160])panel(x-7,y,16,6,rust,apricot,dark)
  }
  // 装裱框，靠近取景的地方还留着一张老洗印单。
  for(let x of [19,77])panel(x,130,7,61,brown,ochre,ink);
  panel(7,93,85,70,dark,apricot,ink);
  panel(12,97,75,61,warm,apricot,dark);
  panel(16,100,67,56,snow,sun,oak);
  // 投币望远镜。黄铜边、蓝玻璃、铸铁支架。
  oval(149,190,31,5,ink+'b2');oval(148,187,22,4,iron);
  panel(140,136,17,52,teal,mint,iron);
  panel(134,181,30,6,teal,mint,ink);
  for(let y of [150,176])panel(137,y,23,5,ochre,sun,rust);
  panel(132,124,35,21,teal,mint,ink);
  for(const x of [135,163]){
   panel(x-11,103,23,30,teal,mint,ink);
   panel(x-12,117,25,7,ochre,apricot,oak);
   oval(x,131,12,12,ink);oval(x,131,10,10,apricot);oval(x,131,9,9,iron);
   oval(x-1,130,6,6,blue);oval(x-4,128,3,2,mint);r(x-4,126,3,2,snow);
   line(x+3,135,x+6,131,mint)
  }
  panel(144,115,11,23,iron,blue,ink);
  panel(145,123,9,5,rust,apricot,ink);
  // 角落的小桌，玻璃杯、蘸水笔、在风里卷起边的一张纸。
  for(const x of [342,381])panel(x,164,6,32,dark,warm,ink);
  panel(330,150,68,19,warm,apricot,dark);panel(333,165,63,6,dark,ochre,ink);
  r(339,152,37,11,snow);r(340,151,3,13,apricot);r(350,156,9,2,rust);
  panel(375,141,13,15,blue,mint,iron);
  for(let i=0;i<3;i++)line(379+i,149,374+9*i,129+i,ink,2);
  // 挑杆上的小铜钟。
  panel(391,60,8,123,dark,warm,ink);panel(352,55,53,8,dark,apricot,ink);
  line(378,62,393,80,ink,3);r(362,61,2,9,ink);r(362,91,2,16,dark);r(359,103,7,18,rust);
  oval(363,81,16,16,ink);oval(363,81,14,14,rust);oval(363,81,12,12,sun);
  for(let j=0;j<12;j++)p(363+10*Math.cos(j*Math.PI/6),81+10*Math.sin(j*Math.PI/6),ink);
  line(363,81,[372,363,355][n],[77,90,76][n],oak,2);
  panel(439,133,8,49,dark,ochre,ink);
  poly(ink,411,119,452,119,452,113,472,130,452,146,452,141,411,141);
  poly(teal,413,121,454,121,454,117,469,130,454,142,454,139,413,139);
  g.label('江堤',434,130,12,snow);
  for(let j=0;j<23;j++)A.reed(g,rand(53)+(j%2?436:-10),270,27+rand(26),rand(16)-11,pick([teal,iron,ink]),j%4?null:ochre,sun);
  decks[n]=a;return a
 }
 function tracks(g,scattered){
  const {r,oval,panel}=g;
  if(scattered){
   for(let j=0;j<8;j++){
    const x=260-23*j,y=233-(j%2)*11;
    oval(x,y,7,4,'#32254499');r(x+6,y-2,4,5,'#32254499');r(x-4,y-2,5,1,'#96edef77')
   }
  }
  for(let x of [289,305]){
   const y=x===289?244:246;
   oval(x,y+1,13,3,ink+'8d');
   panel(x-4,y-22,12,23,'#b52d40','#f8765c',oak);
   panel(x-6,y-24,16,6,ochre,sun,oak);oval(x+1,y-24,7,2,ink);
   oval(x-5,y-5,10,5,ink);oval(x-5,y-6,9,4,'#d44140');r(x-13,y-8,4,2,apricot);
   r(x-13,y,21,2,ink);r(x-13,y-2,21,2,ochre)
  }
 }
 function paint(c,s){
  const g=W.ink(c,709),{r,p,glow,oval}=g;
  const n=tones.includes(s.phase)?tones.indexOf(s.phase):time(s.flags),t=s.still?2.75:s.t;
  if(s.layer==='front'){
   if(n===2){
    glow(363,81,39,'#ffe377bd');
    for(let i=0;i<15;i++){
     const x=61+g.rand(370)+7*Math.sin(t+i),y=144+g.rand(63)+4*Math.cos(t*.9+i);
     if(Math.sin(t+i*2)>.2){glow(x,y,6,'#cff974bb');r(x,y,2,1,sun)}
    }
   }
   return
  }
  const f=Math.floor(t*16)%256;
  c.drawImage(A.shore(n),0,0);
  A.visitors(g,f);
  const k=A.pose(f);
  const ctx=smallBird.getContext('2d');
  ctx.clearRect(0,0,480,256);A.bird(W.ink(ctx),k);
  c.drawImage(smallBird,Math.round(k.x)-100,0,200,224,Math.round(k.x)-62,21,124,139);
  oval(k.x,140,23,2,oak+'68');
  r(k.x-18,139,31,1,snow);r(k.x-11,141,36,1,mint);
  for(let j=0;j<87;j++){
   const h=t*2+j,x=87+g.rand(280)+Math.cos(h)*6,y=88+g.rand(57);
   if(Math.sin(h)>.1)r(x,y,7,1,j%2?'#ffffff9b':apricot+'8c')
  }
  c.drawImage(platform(n),0,0);
  const state=s.tasks.egr,photo=state&&A.print(state);
  c.drawImage(photo||A.still(A.example(1,1)),19,103,61,44);
  for(let j=0;j<3;j++)r(27+j*16,149,12,3,state?.roll[j]?'#bd3744':'#ad91a6');
  tracks(g,s.flags.egrMud);
  W.actor(c,294,185,{look:'student',actorScale:2,t,dir:Math.sin(t*.48)>.4?'right':'left',phase:tones[n]});
  g.line(283,167,271,144,ink,2);r(274,149,4,4,apricot);p(271,143,snow)
 }
 function pier(){
  const total=L.count(L.read());
  W.pop('白鹭汀 · 观鸟镜',slip(total===3?'三张都贴好啦。试过把镜头挪向水草和木桩吗？':
   total?'洗印单还差 '+(3-total)+' 张。按住胶片条，想看哪一格就停在哪一格。':'替画画的人拍三张白鹭，抬脚、俯身、展翅。取景框会跟着它走。')+
   row(main('egrGo',total===3?'看照片，接着拍':'拿起观鸟镜'),b('game:egr','玩网页版'),b('look:egr','谁想借张照片'))+
   (total?row(b('reply:egr','看回信')):''))
 }
 function sign(){
  const s=L.read();
  W.pop('手写的洗印单',slip(s.roll.some(Boolean)?'你挑的照片已经装框了。牌子下面压着一张白纸，背面有两道铅笔印。':'白鹭抬脚、俯身、展翅，各一张。左边画了个方框，旁边写着「放你拍的」。')+
   row(main('egrGo','翻翻底片'),b('page:egrBag','看字典里的清单'),b('page:egrHide','旧堤改造的剪报')))
 }
 W.handlers.egrGo=()=>L.open(time(W.flags()));
 W.handlers.egrDay=()=>{
  if(S.river.scene!=='marsh')return;
  const n=(time(W.flags())+1)%3;
  if(tones.includes(W.flags().streetHour))W.flags().streetHour=tones[n];
  W.remember('marshTime',n);Q.audio?.tapeSwitch?.();W.dismiss();W.hud();W.note(names[n]+'里的白鹭汀')
 };
 W.handlers.egrBoot=()=>{
  if(S.river.scene!=='marsh')return;
  W.remember('egrMud',!W.flags().egrMud);W.dismiss();W.hud();
  W.note(W.flags().egrMud?'两排鞋印，一直通到观鸟镜。':'你拿拖把走了个来回。')
 };
 W.scenery.marsh={layout,paint};
 W.addPlace('marsh',{
  title:'白鹭汀',area:4,phase:'morning',water:.68,keys:['egr'],
  date:()=>names[time(W.flags())]+'　/　西塘旧堤',
  env:r=>({actorScale:2,phase:tones[time(r.flags)]}),
  spots:[
   {id:'egr',label:'观鸟镜',story:true,action:pier},
   prop('sign','洗印单',sign),
   prop('guest','鹭鸶脚',()=>W.pop('鹭鸶脚 · 码头边磨笔',slip(L.count(L.read())===3?'三张里我最喜欢第一只脚。你要不要拿张明信片，也来试试？':'你一会儿要是看见了，别喊。帮我照下来。')+
    row(main('egrGo','去拍白鹭'),b('page:pcdLeg','十三年前的画'),b('page:pcdPost','去画来回片')))),
   prop('time','拨时钟',W.handlers.egrDay),
   prop('boots','小雨靴',()=>W.pop('红雨靴 · 晾一晾',slip(W.flags().egrMud?'一道深，一道浅。你刚才也跟着它抬了几下脚。':'有一只沾着泥。鞋筒里塞着从前放学写的名字。')+
    row(main('egrBoot',W.flags().egrMud?'擦净鞋印':'穿上走两步'),b('page:pcdPair','雨靴寄给谁了')))),
   W.walkTo('bank','回西塘江堤')
  ],
  hint(){return L.count(L.read())===3?'洗印单上有你挑的照片。':'到观鸟镜前，帮鹭鸶脚拍三张照片。'}
 })
})();
