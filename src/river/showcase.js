'use strict';
// 桥湾旧百货的临街展柜。招牌与网页共用一套小画。灯灭时，玻璃里映出 2012 年经过的手推车。
(()=>{
 const W=window.QCWorld,Shelf=Q.shopWindow;
 const {prop,main,button:b,row,slip}=W;
 const layout={
  spawn:[218,227],walk:[22,183,455,251],
  blocks:[[22,183,105,212],[112,183,368,189],[358,230,455,251],[409,183,455,202],[22,235,84,251]],
  spots:{wnd:[236,110],front:[70,85],box:[61,180],pull:[380,113],year:[427,76],exit:[410,220]},
  approach:{wnd:[236,195],front:[112,192],box:[83,219],pull:[378,192],year:[411,207],exit:[407,221]}
 };
 const ink='#201e3e',lilac='#5e5988',plum='#503252',timber='#844559',dusk='#b05354',
  coral='#f37b58',gold='#ffbd62',pale='#fff0b5',blue='#576e9c',mint='#80c5af',teal='#2e6875';
 function oak(g,x,y,tall){
  const {r,line,oval,rand,pick}=g;
  line(x,y-tall,x,y,ink,5);
  for(let i=0;i<8;i++){
   const u=x+rand(34)-14,v=y-tall+rand(24);
   line(x+1,y-4,u,v,teal,2);oval(u,v,7,6,ink);
   oval(u-1,v-2,6,5,i%3?teal:'#428977');
   r(u+1,v-7,4,2,pick([mint,'#bada7e']))
  }
  r(x-11,y-11,25,12,ink);r(x-9,y-9,21,8,timber);r(x-13,y-14,29,5,ink);
  r(x-12,y-13,27,3,coral);r(x-7,y-9,3,7,dusk)
 }
 function building(g,restored,phase){
  const {r,p,line,path,poly,oval,grad,glow,rand,pick,label,panel}=g;
  r(0,0,480,190,grad(0,150,'#484f90','#aa6f9e','#ffad7b'));
  for(let i=0;i<56;i++)p(rand(480),rand(77),pick(['#f0e6ff','#b2b4eb','#d7baea']));
  W.hourSky?.(g.c,'store',phase);
  for(let x=-9;x<490;x+=19){
   const y=61+rand(44);
   r(x,y,17,122,blue);r(x+2,y-3,9,3,lilac);
   for(let j=0;j<10;j++)for(let k=1;k<4;k++)r(x+k*4-2,y+4+j*8,2,4,pick([gold,pale,lilac,lilac]))
  }
  for(const [x,w] of [[4,3],[476,3]]){
   r(x,28,w,158,ink);r(x-6,31,15,2,plum);r(x-6,36,15,2,plum);
   line(x,30,x>200?335:105,54,ink);line(x,36,x>200?329:118,70,ink)
  }
  r(0,136,480,47,ink);r(0,139,480,44,lilac);
  for(let i=0;i<91;i++)r(3+i*6,142,1,38,blue);
  for(let y=0;y<22;y++){
   r(25,y*9,429,9,ink);r(27,y*9+1,424,8,y%4===2?'#723950':'#81455c');
   for(let x=29+(y%2)*12;x<442;x+=24){
    r(x,y*9+1,1,8,plum);
    if(!rand(4))r(x+1,y*9+2,6+rand(10),1,dusk)
   }
  }
  // 旧水磨石门框、百叶窗和玻璃上的红招工纸。
  for(const x of [31,395]){
   panel(x,27,55,153,plum,lilac,ink);
   r(x+5,32,45,141,ink);
   for(let y=0;y<24;y++){
    r(x+6,34+y*5,43,4,y%4===1?lilac:'#605681');r(x+6,35+y*5,42,1,'#807098')
   }
   panel(x+5,156,45,18,blue,lilac,ink);r(x+18,162,17,4,ink);
   for(let k=0;k<3;k++)r(x-2,177+k*3,60,3,[lilac,blue,plum][k])
  }
  panel(100,5,281,178,timber,'#d7765d',ink);
  r(104,8,273,170,'#bc6857');r(106,8,269,1,gold);
  for(const x of [104,355]){
   panel(x,35,22,144,'#974d53',coral,plum);
   for(let j=0;j<11;j++)r(x+3,42+j*12,16,2,timber);
   r(x+5,38,2,134,coral)
  }
  panel(29,-1,422,32,plum,coral,ink);
  for(const x of [32,329]){
   for(let i=0;i<5;i++){
    r(x+22*i,3,20,23,'#242949');r(x+22*i,4,18,21,lilac);r(x+22*i,6,12,19,blue);
    r(x+22*i+9,4,2,22,plum);r(x+22*i,12,19,3,ink)
   }
   r(x,24,109,3,coral)
  }
  for(const x of [129,351])glow(x,39,54,'#ff935857');
  panel(141,-4,195,41,'#883746',dusk,ink);
  panel(144,-1,189,36,'#c44a46',coral,timber);
  for(let i=0;i<5;i++){
   const x=166+i*36,letter='桥湾百货店'[i];
   if(!restored&&i===3){
    r(x-14,2,30,28,'#9e4149');r(x-8,7,2,2,ink);r(x+9,21,2,2,ink);continue
   }
   label(letter,x+2,18,24,timber);label(letter,x,16,24,pale)
  }
  panel(15,33,81,24,teal,mint,ink);label('门 面 铺',55,45,13,pale);
  panel(41,62,35,56,'#aa544e',coral,ink);
  r(45,64,27,52,'#f9d895');label('换',58,79,17,ink);label('画',58,100,17,ink);
  panel(398,44,46,65,timber,coral,ink);r(402,48,37,57,'#f0d294');
  label('旧招牌',421,60,11,ink);r(406,69,28,2,'#cc4c46');
  label(restored?'2012':'2011',420,83,13,plum);r(408,96,26,2,dusk);
  // 层层瓦片与边灯。右侧长绳的黄结可直接拉。
  r(115,36,251,8,ink);r(116,36,249,4,timber);
  for(let i=0;i<35;i++){
   r(119+7*i,36,6,4,dusk);r(118+7*i,40,6,1,coral)
  }
  for(const x of [96,380]){
   r(x-5,30,9,5,ink);r(x-1,34,1,8,ink);
   oval(x,50,10,13,plum);oval(x,50,9,12,'#db4a49');
   for(let i=-2;i<=2;i++)line(x+i*3,41,x+i*3,59,i%2?coral:gold);
   r(x-4,37,9,4,ink);r(x-5,59,11,4,timber);r(x-1,63,3,9,coral);
   glow(x,51,29,'#ff904b80')
  }
  line(381,66,381,114,ink,2);line(381,67,381,110,pale);
  oval(381,114,7,8,ink);oval(381,114,6,7,gold);oval(381,114,3,5,timber);
  oak(g,437,196,58)
 }

 function cart(g,x,y,street){
  const {c,r,line,oval,panel}=g;c.save();c.translate(x,y);
  oval(0,5,47,5,'#271b3c9e');
  for(const u of [-26,23]){
   oval(u,-5,9,10,ink);oval(u,-5,7,8,mint);oval(u,-5,6,7,plum);
   for(let k=-1;k<=1;k++)line(u+5*k,-11,u-5*k,1,blue);
   r(u-2,-7,4,4,gold)
  }
  line(-50,-29,-28,-22,ink,3);r(-51,-30,10,3,dusk);
  panel(-39,-30,79,24,teal,mint,ink);r(-37,-16,75,3,ink);r(-39,-32,79,4,dusk);r(-38,-32,77,1,gold);
  for(let i=0;i<9;i++)r(-32+i*8,-26,1,9,ink);
  panel(-12,-22,24,13,'#edc693',pale,plum);g.label(street?'小物':'豆花',0,-15,10,plum);
  if(street){
   r(-30,-38,60,5,ink);r(-28,-37,56,4,timber);
   for(let i=0;i<3;i++){
    c.save();c.translate(-22+i*22,-43);c.scale(.78,.78);Shelf.marks[i](g,0,0);c.restore()
   }
  }else{
   for(const u of [-20,18]){
    panel(u-14,-53,29,22,'#bf7550',gold,plum);
    for(let i=0;i<5;i++)r(u-12+5*i,-53,2,20,dusk);
    r(u-14,-49,28,2,plum);r(u-14,-38,28,2,plum);oval(u,-53,14,4,ink);oval(u,-53,12,3,pale);
    r(u-3,-58,7,4,dusk)
   }
  }
  c.restore()
 }
 function road(g,lit){
  const {r,line,oval,poly,panel,rand,pick,grad}=g;
  r(0,184,480,86,grad(184,86,'#5a4b6a','#4d3b65','#303055'));
  for(let i=0;i<8;i++){
   const v=185+i*12;
   r(0,v,480,1,plum);
   for(let x=7-i%2*18;x<480;x+=37){
    r(x,v,2,12,plum);r(x+2,v+1,33,1,pick([lilac,blue,timber]));
    if(rand(4)===0)r(x+3,v+2,32,7,'#efa98a16')
   }
  }
  for(let i=0;i<5;i++)line(22,201+i*15,124,189+i*13,'#21183742',4);
  for(const x of [61,238,379]){
   oval(x,209,46,5,'#352e5370');
   for(let i=0;i<30;i++)r(x+rand(74)-38,197+rand(18),2+rand(14),1,pick(['#e8896177','#ebc37975','#ce707577']))
  }
  for(let i=0;i<13;i++){
   const x=103+i*21;r(x,182,21,6,plum);r(x,182,20,1,coral);r(x+1,184,18,3,timber)
  }
  if(lit){
   poly('#ff9b4a24',129,184,352,184,433,239,51,239);
   for(let i=0;i<110;i++)r(125+rand(225),192+rand(43),rand(24)+4,1,pick(['#ffb64e3a','#ffd58b28','#feba8630']))
  }
  // 右边回家属楼的小路，台阶上的箭头。
  for(let i=0;i<3;i++){
   line(404+8*i,216,408+8*i,220,pale,2);line(408+8*i,220,404+8*i,224,pale,2)
  }
 }
 function lampPost(g){
  const {r,line,oval,panel,glow}=g;
  oval(24,199,14,4,'#20193890');r(19,56,8,142,ink);r(20,56,2,138,lilac);r(24,57,1,125,coral);
  r(15,184,16,15,ink);panel(17,182,12,15,plum,blue,ink);
  r(12,52,22,24,ink);r(14,54,18,19,gold);r(16,55,14,12,pale);r(22,53,2,19,coral);
  r(10,49,26,5,ink);r(17,45,12,4,ink);glow(23,65,48,'#ffbd5d99');
  r(17,78,12,3,ink);r(21,81,4,3,dusk)
 }
 function fore(g){
  const {r,panel,oval}=g;
  for(const x of [-48,361]){
   r(x,245,165,25,ink);r(x,245,165,3,blue);r(x,254,165,2,timber);
   for(let i=0;i<5;i++){
    r(x+6+i*32,233,6,37,ink);r(x+6+i*32,233,2,19,teal);
    oval(x+8+i*32,232,5,4,ink);r(x+6+i*32,229,4,2,mint)
   }
  }
  oak(g,456,258,59);oak(g,22,256,48);oak(g,53,279,45)
 }
 let glassStart=-10;
 function mirror(g,t,still){
  const {r,line,poly,c}=g;
  g.windowBox(141,83,196,72,()=>{
   r(141,83,196,72,'#293051ed');
   for(let i=0;i<19;i++){
    r(139+11*i,85,10,57,'#48436b');
    for(let j=0;j<3;j++)r(141+11*i,89+j*11,6,5,i%5===0?gold:'#77628a')
   }
   r(141,114,196,38,'#715273');r(141,119,196,3,ink);
   // 从左边推到玻璃中间，再停下看橱窗。停住时把手也留在车把上。
   const dt=Math.max(0,t-glassStart),move=still?0:-Math.round(54*Math.max(0,1-dt/1.6)**2);
   c.save();c.translate(211+move,144);c.scale(1.52,1.52);
   W.actor(c,0,0,{look:'vendor',dir:'right',walking:move<0,t,phase:'dusk'});c.restore();
   c.save();c.translate(267+move,141);c.scale(.82,.82);cart(g,0,0,false);c.restore();
   c.save();c.translate(211+move,120);
   for(const [n,col] of [[5,ink],[3,'#639669']]){
    line(-1,1,6,4,col,n);line(6,4,13,-3,col,n)
   }
   r(11,-3,5,5,ink);r(12,-2,3,3,'#ffb467');r(11,0,2,2,pale);
   c.restore();
   poly('#ffd8c42e',170,82,186,82,145,150,129,150);
   poly('#aadee927',278,82,311,82,269,150,236,150);
   r(141,82,196,72,'#8fa0ee23');r(147,113,22,2,'#e8f8ff61')
  })
 }
 let key='',back;
 function paint(c,s){
  const g=W.ink(c,1711);
  if(s.layer==='front'){fore(g);return}
  const item=s.tasks.wnd||{front:1,toy:0,last:-1,book:0},done=Shelf.live(item),dark=done&&!!s.flags.storeGlass;
  const lit=done&&!dark,t=s.still?0:s.t,cache=[s.phase,item.front,item.toy,done,lit,s.flags.storePlate].join('/');
  if(key!==cache||!back){
   key=cache;back=W.paperCanvas(480,270);
   const k=W.ink(back.getContext('2d'),2011);
   building(k,s.flags.storePlate,s.phase);road(k,lit);
   k.r(120,41,240,142,ink);k.c.drawImage(Shelf.paint(item,done),128,42);
   if(dark)k.r(128,42,224,140,'#231b46a3');
   lampPost(k);cart(k,61,207,true);
   if(lit){
    k.glow(180,171,95,'#ffe27226');k.glow(305,167,88,'#ffb25329');
    k.r(381,118,2,8,coral);k.r(379,124,6,3,pale)
   }
  }
  c.drawImage(back,0,0);
  if(dark)mirror(g,t,s.still);
  if(lit){
   const x=[158,290,321][item.front];
   W.actor(c,x,191,{look:['aunt','vendor','kid'][item.toy],dir:'up',phase:'dusk',still:s.still,t});
   const bounce=Math.round(Math.sin(t*2));
   for(let i=0;i<3;i++){
    const u=144+(Math.floor(t*6)+i*7)%19*10;g.r(u,77+bounce,2,1,pale)
   }
   g.glow(379,116,16+2*bounce,'#ffc2675e')
  }
  for(let i=0;i<4;i++){
   const y=198+i*9,x=120+i*47+Math.round(Math.cos(t*1.75+i)*6);
   g.r(x,y,8+i*3,1,'#ffcc8855')
  }
 }


 function current(){
  const s=Shelf.read(),g=Shelf.absent(s);
  return (g?g.name+' 「'+g.wish+'」':'三位老主顾都认出了自己的店。')
 }
 const dark=()=>Shelf.live(Shelf.read())&&W.flags().storeGlass;
 function stall(){
  const lit=Shelf.live(Shelf.read());
  W.pop('桥湾百店 · 纸橱窗',
   slip(current())+
   row(main('game:wnd','坐下摆橱窗'),b('look:wnd','看第一张收据'))+
   row(b('seek:front','挑门面'),b('seek:box','移摆件'),b('seek:pull',lit?'再拉一次灯绳':'拉灯绳开张'))+
   (W.earned('wnd')?row(b('reply:wnd','翻一封新回信')):''))
 }
 function choose(which){
  const front=which==='front',s=Shelf.read(),names=front?Shelf.shops:Shelf.bits;
  W.pop(front?'门面铺 · 换画':'小推车 · 拿一件摆上',
   slip(current())+row(...names.map((name,i)=>b('shopPick:'+which+':'+i,name,'','aria-pressed="'+(s[which]===i)+'"')))+
   row(b('seek:'+(front?'box':'front'),front?'去选摆件':'去挑门面'),b('seek:pull','去拉灯绳')))
 }
 W.moves.shopPick=(which,i)=>{
  if(S.river.scene!=='store'||!['front','toy'].includes(which)||!Shelf.change(which,Number(i)))return;
  W.flags().storeGlass=false;W.dismiss();W.hud();W.redraw();persist(false);
  const s=Shelf.read();Q.audio?.snip?.();
  W.note(Shelf.shops[s.front]+'　×　'+Shelf.bits[s.toy]+'　　灯绳在右边')
 };
 function pull(){
  const s=Shelf.read();
  if(Shelf.live(s)){
   glassStart=W.elapsed();W.remember('storeGlass',!dark());Q.audio?.tapeSwitch?.();
   W.note(dark()?'玻璃上多了个人。看，他正推着豆花车过马路。':'橱窗亮了。那个人又走了。',4200);
   W.hud();return
  }
  const shop=Shelf.change('light');W.flags().storeGlass=false;
  // 重读街坊图，让只在街上开张、还未开电脑的玩家也能当场翻信。
  W.enter('store',{restore:true});
  const who=Shelf.guests.find(g=>g.n===shop.last);
  W.note(Shelf.names[shop.last]+' 开张　·　'+(who?who.name:'红圆点')+'捎来一张字条。',4100)
 }
 function oldSign(){
  const fixed=!!W.flags().storePlate;
  W.pop('纸板上的旧招牌 · '+(fixed?'2012':'2011'),
   slip(fixed?'师傅把补好漆的字挂回去。底下的小店只剩一块黑影，你看他在哪儿开了洞？':'有人在空当里塞了一张纸，写着「第一家卖豆花」。')+
   row(main('shopPlate',fixed?'翻回上一年':'翻到第二年'),b('page:wndLeft','看红圆点当年的图')))
 }
 W.handlers.shopPlate=()=>{
  W.remember('storePlate',!W.flags().storePlate);W.dismiss();Q.audio?.snip?.();
  W.note(W.flags().storePlate?'2012 · 师傅补上了一个「货」字。':'2011 · 桥湾百店，第一家卖豆花。')
 };
 W.scenery.store={layout,paint};
 W.addPlace('store',{
  title:'桥湾百货',area:6,keys:['wnd'],phase:'dusk',date:'临街展柜　/　暮色',sound:'door',
  init(){glassStart=-10},
  spots:[
   {id:'wnd',label:'纸橱窗',story:true,action:stall},
   prop('front','门面铺',()=>choose('front')),prop('box','小推车',()=>choose('toy')),
   prop('pull','灯绳',pull),prop('year','旧招牌',oldSign),W.walkTo('yard','去家属楼')],
  hint(){
   if(dark())return '隔了十一年，还是那辆豆花车。';
   if(Shelf.live(Shelf.read()))return '再拉一次灯绳，看看玻璃那边。';
   return W.flags().store_front||W.flags().store_box?current():'左边换门面和摆件，右边拉灯绳。'
  }
 });
})();
