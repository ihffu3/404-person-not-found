'use strict';
// 栖川 · 阁楼。坐标为 480 × 270 的整数像素，行走、碰撞和停靠均以脚底为准。
(()=>{
 const world=window.QCWorld ||= {};
 world.roomLayout={
  spawn:[213,196], walk:[25,148,455,248],
  blocks:[[25,148,83,156],[93,148,133,160],[173,148,304,164],[235,161,267,181],
   [313,148,355,159],[25,171,59,205],[25,205,119,248],[366,215,455,248],
   [393,199,455,214],[400,191,455,198]],
  spots:{pc:[217,101],window:[152,68],board:[366,79],shelf:[53,88],
   drawer:[334,135],radio:[113,117],door:[424,107],lamp:[280,95],cat:[69,219]},
  approach:{pc:[217,170],window:[152,153],board:[366,155],shelf:[53,162],
   drawer:[334,165],radio:[113,166],door:[424,155],lamp:[280,170],cat:[73,201]}
 };

 const ink='#211933', round=Math.round;
 // 所有描边和色块都落在网格上。软光只用于灯和大面积环境光。
 function pen(c,seed=411){
  const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296*n)|0;
  const pick=a=>a[rand(a.length)];
  function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(round(x),round(y),round(w),round(h))}
  function p(x,y,col){r(x,y,1,1,col)}
  function line(x,y,X,Y,col,w=1){
   const n=Math.max(Math.abs(x-X),Math.abs(y-Y),1);
   for(let i=0;i<=n;i++)r(x+(X-x)*i/n,y+(Y-y)*i/n,w,w,col);
  }
  function path(col,...pts){
   for(let i=2;i<pts.length;i+=2)line(pts[i-2],pts[i-1],pts[i],pts[i+1],col);
  }
  function poly(col,...pts){
   let lo=999,hi=-999;
   for(let i=1;i<pts.length;i+=2){lo=Math.min(lo,pts[i]);hi=Math.max(hi,pts[i])}
   for(let y=lo;y<hi;y++){
    const edges=[];
    for(let i=0;i<pts.length;i+=2){
     const j=(i+2)%pts.length;
     if((pts[i+1]>y)!==(pts[j+1]>y))edges.push(round(pts[i]+(pts[j]-pts[i])*(y-pts[i+1])/(pts[j+1]-pts[i+1])));
    }
    edges.sort((a,b)=>a-b);
    for(let i=0;i+1<edges.length;i+=2)r(edges[i],y,edges[i+1]-edges[i]+1,1,col);
   }
  }
  function oval(x,y,w,h,col){
   for(let i=-h;i<=h;i++){
    const k=round(w*Math.sqrt(1-i*i/((h+.25)**2)));r(x-k,y+i,k*2+1,1,col);
   }
  }
  function bevel(x,y,w,h,col,top,shade){
   r(x,y,w,h,col);
   r(x,y,w,1,top);r(x,y,1,h-1,top);
   r(x+w-1,y+1,1,h-1,shade);r(x+1,y+h-1,w-2,1,shade);
  }
  function band(x,y,w,h,...cols){
   const g=c.createLinearGradient(0,y,0,y+h);
   cols.forEach((col,i)=>g.addColorStop(i/(cols.length-1),col));r(x,y,w,h,g);
  }
  function glow(x,y,size,col,stretch=1){
   c.save();c.translate(round(x),round(y));c.scale(1,stretch);
   const g=c.createRadialGradient(0,0,0,0,0,size);
   g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');r(-size,-size,size*2,size*2,g);c.restore();
  }
  function star(x,y,col,w=2){r(x-w,y,w*2+1,1,col);r(x,y-w,1,w*2+1,col)}
  function wire(x,y,X,Y,dip,col){
   const point=t=>round(y+(Y-y)*t+dip*4*t*(1-t));
   for(let a=x+1;a<=X;a++)line(a-1,point((a-1-x)/(X-x)),a,point((a-x)/(X-x)),col);
   return a=>point((a-x)/(X-x));
  }
  function clip(x,y,w,h,paint){
   c.save();c.beginPath();c.rect(x,y,w,h);c.clip();paint();c.restore();
  }
  return {c,r,p,line,path,poly,oval,bevel,band,glow,star,wire,clip,rand,pick};
 }

 // 头发、反光、上衣、褶皱、高光、领口、裤子、肤色。侧身的近手近脚反向摆。
 const people={
  hero:['#352643','#6a4964','#f2a24b','#b65443','#ffe28d','#d44a4b','#394373','#ffcc9e'],
  coat:['#363551','#9684a2','#598c9d','#364c78','#99d4cf','#f2ae4d','#303357','#dc986c'],
  aunt:['#682f41','#b86452','#c85979','#82365c','#ffa387','#fff0a7','#514171','#f7ba8c'],
  student:['#252647','#54557e','#7387ce','#434584','#dbedfc','#e0526a','#343860','#ffcf9d'],
  worker:['#342941','#846051','#47768f','#2e4969','#7cbbb7','#ffba4c','#3a476c','#d58860'],
  vendor:['#603e4b','#b88069','#639669','#37655d','#b4d486','#fff0c7','#65445a','#efaf74'],
  kid:['#492b47','#92646a','#ed6272','#a73b5a','#ffa78b','#9bf3df','#535593','#ffcb9c']
 };
 function sprite(g,look,dir,step,blink,phase){
  const {c,r,p,line,path,oval}=g;
  const [hair,shine,shirt,shade,light,trim,pants,skin]=people[look];
  const back=dir==='up',side=dir==='right'||dir==='left',kid=look==='kid';
  const stride=[0,2,3,2,0,-2,-3,-2][step],rise=step%4===2?1:0;
  const rim=phase==='night'?'#9bd8fc':phase==='morning'?'#fff6c6':'#ffcb98';
  if(dir==='left')c.scale(-1,1);
  function shoe(s){
   const offset=s*stride, lift=offset<0?(step%4===3?2:1):step===4&&s===1?1:0;
   const x=side?round(offset*1.3)-2:s*3-2,y=side?-4-lift:-4-Math.max(lift,-offset);
   line(side?-2:x,-9+rise,x,y,ink,4);
   line(side?-1:x+1,-8+rise,x+1,y,pants,2);
   r(x,y,side?6:5,4,ink);r(x+1,y,3,2,pants);
   r(x+1,y+2,side?4:3,1,side&&s<0?'#a77785':'#ecc3a2');
   if(!back)p(x+3,y+1,light);
  }
  shoe(-1);shoe(1);
  c.translate(0,rise+(kid?3:0));
  const hem=kid?-10:-7;
  function arm(s){
   const a=side?-s*stride:s*6;
   const b=(kid?-12:-10)+(side?Math.abs(stride)>2?-1:0:round(-s*stride/2));
   line(side?-2:s*4-2,-15,a-2,b-2,ink,4);
   r(a-2,b-1,4,4,ink);r(a-1,b,2,2,skin);
   line(side?-1:s*4-1,-14,a-1,b-1,s<0&&side?shade:shirt,2);
   r(a-1,b-1,2,1,shade);p(a-1,b-2,light);
  }
  arm(-1);if(!side)arm(1);
  r(-5,-16,10,hem+17,ink);r(-4,-15,8,hem+15,shade);r(-3,-15,6,hem+14,shirt);
  r(-4,-14,1,4,light);
  if(!back&&!side){r(-1,-14,2,hem+13,shade);r(0,-14,1,hem+13,light)}
  if(look==='coat'||look==='aunt'){
   r(-6,-9,12,4,ink);r(-5,-10,10,4,shade);r(-4,-10,8,3,shirt);r(-5,-9,1,3,light);
   if(!side){r(-2,-9,1,3,shade);r(1,-9,1,3,light)}
  }
  if(look==='student'||look==='kid'||look==='hero'){
   if(back||side){
    const x=side?-7:-4,y=kid?-15:-14;
    r(x,y,7,7,ink);r(x+1,y,5,6,look==='kid'?'#73a69d':'#874150');
    r(x,y,6,3,'#be6b4b');r(x+1,y,4,1,'#ffa970');r(x+3,y+2,1,2,'#ffd978');
   }else{
    line(3,-15,-4,hem-1,'#673449',2);line(3,-15,-4,hem-1,'#a95345');
    r(-6,hem-3,5,4,ink);r(-5,hem-3,4,3,'#ac5341');r(-4,hem-2,2,1,'#ffcb66');
   }
  }
  if(look==='vendor'&&!back){
   r(-3,-13,7,7,'#efa974');r(-3,-12,6,5,'#f7e7ad');r(-1,-10,3,2,'#d58759');
  }
  if(look==='worker'){r(-4,-12,8,1,trim);r(-4,-8,8,1,trim)}
  if(side)arm(1);
  r(-4,-16,8,2,trim);r(-2,-14,side?4:3,2,trim);
  if(look==='hero'){
   r(-5,-15,3,1,'#ff8963');r(-3,-13,2,2,trim);
   if(side){r(-7,-16,4,1,trim);p(-7,-16,'#ff9962')}
  }
  // 刘海与后脑的轮廓分开画，正反向不共用脸。
  r(-5,-27,10,13,ink);r(-7,-25,14,9,ink);r(-6,-26,12,11,ink);
  r(-5,-26,10,10,hair);r(-6,-24,12,7,hair);
  if(look==='aunt'||look==='student'){
   const x=side?-6:-4;
   oval(x,-26,3,3,ink);oval(x,-26,2,2,hair);r(x-1,-28,3,1,shine);
   r(x,-24,2,1,trim);
   if(look==='student'){r(-7,-22,3,8,ink);r(-6,-21,2,6,hair)}
  }
  if(!back){
   r(side?-1:-4,-22,side?7:9,7,'#cf7c66');r(side?0:-4,-21,side?6:9,5,skin);
   r(side?1:-3,-16,side?4:7,1,skin);r(side?-2:-5,-19,2,2,skin);
   if(side)p(6,-18,skin);
   for(const x of side?[4]:[-3,3]){
    r(x,-19,1,blink?1:2,ink);p(x<0?x-1:x+1,-17,'#ed8a72');
    if(look==='coat'||look==='vendor'){
     r(x-1,-20,3,3,'#63435e');r(x-1,-20,2,2,'#b5dcda');p(x,-19,ink);
    }
   }
   if(look==='coat'||look==='vendor')r(side?0:-2,-19,side?3:4,1,'#63435e');
   p(side?4:0,-16,'#b9615e');
   r(-5,-24,11,3,hair);r(-4,-22,3,2,hair);r(0,-22,2,2,hair);
   if(side){r(-5,-22,5,3,hair);p(0,-19,hair);r(-5,-18,3,2,hair)}
   else{r(-5,-22,1,3,hair);r(5,-22,1,3,hair)}
  }else{r(-4,-17,8,2,hair);r(-4,-16,2,1,shine);r(3,-18,2,1,shine)}
  r(-5,-24,3,1,shine);r(-1,-25,3,1,shine);p(-4,-23,shine);p(-5,-25,rim);
  if(look==='worker'||look==='kid'||look==='vendor'){
   const hat=look==='worker'?'#ef9d3c':look==='kid'?'#55a794':'#e6b169';
   r(-6,-27,12,4,ink);r(-4,-28,8,4,ink);r(-5,-26,10,3,hat);r(-4,-27,8,4,hat);
   r(-7,-24,side?16:14,2,ink);r(-6,-24,side?14:12,1,hat);r(-4,-26,4,1,rim);
   if(look==='vendor'){r(-8,-24,17,1,hat);r(-5,-25,10,1,'#a74f4f')}
   if(look==='kid')r(-1,-29,2,2,trim);
  }else if(look==='hero'){
   path(ink,-2,-26,-3,-28,0,-27,2,-28,2,-26);
   r(-2,-27,4,2,hair);r(-7,-22,2,3,hair);p(-7,-23,shine);
   r(-6,-20,2,1,'#f89d65');p(-5,-20,'#ffe49b');
   // 屏幕和窗上的轮廓光能把背影从深色地毯上分开。
   r(-4,-26,2,1,rim);p(-6,-24,rim);p(4,-25,shine);
   if(back){r(-6,-14,2,1,'#ffe5a3');r(4,-14,2,1,'#ffdf8f')}
  }
 }
 // 街上居民多时只拷贝已经画过的帧。
 const frames=new Map();
 world.actor=function(c,x,y,opts={}){
  const {dir='down',look='hero',still=false,t=0,phase='dusk',walking=false}=opts;
  const step=walking&&!still?Math.floor(t*12)%8:0,blink=!walking&&!still&&t%4.7>4.52;
  const key=[look,dir,step,blink,phase].join(':');
  let frame=frames.get(key);
  if(!frame){
   frame=document.createElement('canvas');frame.width=24;frame.height=35;
   const ctx=frame.getContext('2d'),g=pen(ctx);
   ctx.translate(12,32);g.oval(0,-1,8,2,'#1f143658');g.oval(0,-1,5,1,'#2116307e');
   sprite(g,people[look]?look:'hero',dir,step,blink,phase);frames.set(key,frame);
  }
  const z=opts.actorScale||1;
  c.drawImage(frame,round(x)-12*z,round(y)-32*z,24*z,35*z);
 };
 const walls={
  sky:['#292d5e','#666391','#4b4c7d','#aaa6cd'],
  old:['#503341','#a36a62','#7a4952','#d49c78'],
  rose:['#582f51','#b16176','#99516b','#f6a494'],
  mint:['#2b3751','#608387','#505e77','#b4cfa7'],
  lilac:['#442e5b','#9465a0','#744e88','#e0a7ca']
 };
 function shell(g,s){
  const {r,p,path,line,poly,glow,band,rand,pick}=g;
  const [deep,mid,low,pattern]=walls[s.wall]||walls.sky;
  band(0,0,480,150,deep,mid,mid,low);
  for(let x=0;x<480;x+=14){
   r(x,0,2,125,'#23163113');r(x+2,0,1,125,pattern+'26');
   for(let y=(x%28?17:7);y<120;y+=20){
    const a=x+8;
    if(s.wall==='rose'){
     r(a-1,y-2,3,5,pattern+'4f');r(a-2,y-1,5,3,pattern+'52');p(a,y,pattern+'84');
    }else if(s.wall==='mint'){
     path(pattern+'65',a-2,y-2,a+1,y+2,a+2,y-3);r(a-2,y,2,2,pattern+'4f');
    }else if(s.wall==='old'){
     r(a-4,y-10,1,20,pattern+'29');r(a+1,y-10,3,20,'#22173318');
    }else{
     path(pattern+'4d',a-2,y,a,y-3,a+2,y,a,y+3,a-2,y);
     p(a,y,pattern+'9d');p(a-4,y,pattern+'4d');p(a+4,y,pattern+'4d');
     if(s.wall==='lilac')r(a-1,y+3,3,3,pattern+'45');
    }
   }
  }
  for(let i=0;i<1600;i++)r(rand(480),rand(135),1+rand(4),1,pick(['#291d3921','#fff5d915']));
  r(0,116,480,27,'#503551');r(0,114,480,2,'#352541');r(0,113,480,1,'#af6d67');
  for(let x=0;x<480;x+=8){r(x,118,1,22,'#39263f');r(x+1,118,1,22,'#825062')}
  r(0,137,480,6,'#392340');r(0,137,480,1,'#a36461');r(0,141,480,3,ink);
  for(const side of [0,1]){
   g.c.save();if(side){g.c.translate(480,0);g.c.scale(-1,1)}
   poly('#271f40',0,0,22,0,22,144,0,174);
   poly('#422d50',0,0,19,0,19,143,0,164);
   poly('#583956',13,0,20,0,20,143,13,152);
   for(let y=12;y<145;y+=18)line(0,y+18,20,y,'#231a3c36');
   r(20,0,2,142,'#332542');r(22,0,3,138,'#33254265');
   line(0,166,21,138,'#8d4c5d');line(0,169,21,141,ink);
   g.c.restore();
  }
  r(0,0,480,7,'#1f1b38');r(17,5,445,3,'#583450');r(22,7,438,1,'#995465');
  r(20,8,441,3,'#21193541');
  glow(180,71,156,s.phase==='morning'?'#ffcca77a':'#a99cff6a');
  glow(271,102,113,s.lamp?'#ff9b5ab8':'#837ede44');
  if(s.lamp) glow(291,89,60,'#ffbf7670');
  glow(426,100,55,'#ff996f54');
 }

 function floor(g,s){
  const {r,p,line,poly,band,glow,rand,pick}=g;
  r(0,143,480,130,'#56344b');
  // 越靠近脚边，木板的宽度和板缝的错位都加大。
  for(let y=144,row=0;y<270;row++){
   const h=9+row,w=61+row*6;
   for(let x=-(row%3)*round(w*.34);x<487;x+=w){
    const dx=round((x-240)/210*h*.55),end=round((x+w-240)/210*h*.55);
    const col=pick(['#a75f5b','#99545b','#ac6560','#a1595b','#ab6060','#90515c','#985460']);
    poly(col,x,y,x+w-2,y,x+w-2+end,y+h-1,x+dx,y+h-1);
    line(x,y,x+dx,y+h-1,'#59354e');r(x+1,y,w-2,1,'#ef986b96');
    for(let i=0;i<15;i++){
     const X=x+rand(w-12),Y=y+2+rand(h-4);
     r(X,Y,1+rand(Math.min(28,w+x-X)),1,pick(['#ed995947','#ec91753b','#732f482f','#642e4348']));
    }
    if(rand(6)===0){
     const X=x+6+rand(w-30),Y=y+round(h/2);
     r(X,Y,6,1,'#713c50');r(X+2,Y-1,3,1,'#794252');r(X-7,Y-2,14,1,'#79384d75');
     r(X+1,Y+1,14,1,'#ef94696b');r(X-4,Y+2,11,1,'#77354b60');
    }
    if(rand(3)){p(x+3,y+2,'#563751cf');p(x+dx+3,y+h-3,'#67374fb0')}
   }
   y+=h;
  }
  band(0,143,480,128,'#25193a9e','#33235532','#28183844','#211636ae');
  for(const x of [0,480])glow(x,196,134,'#191935a3');
  glow(406,163,81,'#ffad6052',.54);
  glow(237,158,104,'#ff906c49',.8);
  const sun=s.phase==='morning'?'#ffec9a47':s.phase==='night'?'#85baff32':'#ffb48632';
  poly(sun,112,144,152,144,105,210,50,210);
  poly(sun,159,144,205,144,165,210,115,210);
  poly(sun,48,214,101,214,71,246,4,246);
  poly(sun,112,214,162,214,142,246,81,246);
  // 窗格投影下沿在木地板上断成细亮片。
  for(let i=0;i<112;i++){
   const y=152+rand(57),x=107-round((y-148)*.83)+rand(43)+rand(2)*54;
   r(x,y,1+rand(8),1,s.phase==='night'?'#b4cbff27':'#ffd09637');
  }
  for(const x of [97,123,178,296,320,349]){
   const y=x===178||x===296?162:156,d=round((x-201)*.18);
   poly('#2916354e',x,y,x+5,y,x+5+d,y+13,x+d,y+13);
  }
  rug(g);
  if(s.lamp)glow(298,167,85,'#ffad5742',.64);
  glow(185,201,83,s.phase==='night'?'#6ebaff21':'#ffd17d28',.42);
  // 木踢脚线沿斜向侧墙折返。
  for(const flip of [false,true]){
   g.c.save();if(flip){g.c.translate(480,0);g.c.scale(-1,1)}
   poly('#392541',0,143,21,143,0,172);
   poly('#533650',0,134,20,112,20,143,0,169);
   line(0,134,20,111,'#a5686e');line(0,167,20,141,'#784056');g.c.restore();
  }
 }

 function rug(g){
  const {r,p,line,path,poly,rand,pick}=g;
  const rose='#c27469',gold='#e99e78',indigo='#373451',teal='#4c586c';
  function mat(n,col){
   poly(col,143+n,170+n,321-n,170+n,338-n,236-n,124+n,236-n);
  }
  poly('#2b1a39ad',140,175,323,175,343,240,119,240);
  for(let i=0;i<64;i++){
   const x=142-round(i*.3);
   if(i%3!==0){
    line(x-6+rand(3),171+i,x,171+i,pick([rose,'#ab6261','#bb7d6f']));
    line(320+round(i*.28),171+i,325+round(i*.28)+rand(3),171+i,'#ce8770');
   }
  }
  mat(0,indigo);mat(1,rose);mat(2,indigo);mat(4,'#855060');mat(8,indigo);
  mat(9,'#c97b64');mat(10,indigo);mat(11,teal);
  for(let i=0;i<2;i++){
   const y=i?229:175;
   for(let x=i?136:150;x<(i?327:318);x+=8){
    path(gold,x-3,y+1,x,y-1,x+3,y+1);r(x-1,y+1,3,1,indigo);p(x,y+2,gold);
   }
  }
  for(let i=0;i<7;i++){
   for(const x of [146-i*2,318+i*2]){
    const y=181+i*7;path(gold,x-2,y,x,y-2,x+2,y,x,y+2,x-2,y);
   }
  }
  const motif=(x,y,a,b,tone)=>path(tone,x-a,y,x,y-b,x+a,y,x,y+b,x-a,y);
  for(let i=0;i<5;i++){
   const x=167+i*32;
   motif(x,202,24,17,'#617083');motif(x,202,19,13,'#434460');motif(x,202,14,10,'#6d6973');
   motif(x,202,6,5,'#90636b');
   path('#776e7a',x-7,202,x,197,x+7,202,x,207,x-7,202);
   r(x-2,201,5,3,'#aa786e');r(x,199,1,7,'#bb8573');
   for(const y of [188,217]){motif(x,y,4,2,'#9f6c6b');p(x,y,gold)}
  }
  for(let i=0;i<380;i++)r(147+rand(166),182+rand(40),rand(4)+1,1,pick(['#cfb3a118','#1f1a391a']));
 }

 // 推窗可见北栈外的河面。楼房明暗、江上反光和电线均独立于室内时间。
 const skies={
  dusk:['#303f89','#695cbd','#df7eaf','#ffba8b','#ffe393','#8766ad','#524e91','#323369','#ed90ae'],
  night:['#0b1b59','#1844a2','#5159bd','#a462c2','#fd9ba3','#654f98','#373b8d','#191d4d','#7f68c9'],
  morning:['#4f9ccc','#75cecf','#c5ebce','#ffe5b2','#ffe6a1','#98b0bb','#678ca7','#475776','#89ced0']
 };
 function town(g,s){
  const {r,p,line,path,poly,oval,band,glow,star,wire,rand,pick}=g;
  const [sky,blue,pink,sun,rim,far,mid,near,river]=skies[s.phase]||skies.dusk;
  const morning=s.phase==='morning',night=s.phase==='night';
  band(86,14,188,64,sky,blue,pink,sun,rim);
  // 白天也取同样的随机序列，避免时段切换时远处楼群和天线换位置。
  for(let i=0;i<64;i++){
   const x=93+rand(167),y=16+rand(36),tone=pick(['#ffe5dc','#aeb8ef','#fff9bd','#ffffff70']);
   if(!morning)p(x,y,tone);
  }
  if(!morning){
   star(139,31,'#ffecaa');star(197,43,'#fff1bc',1);star(237,25,'#fff0c0',1);
  }
  const mx=night?202:157,my=night?33:39;
  glow(mx,my,25,'#ffde985d');glow(mx,my,14,'#ffe7aa5c');
  if(!morning){
   for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++)
    if(x*x+y*y<52&&(x+3)**2+(y+2)**2>42)p(mx+x,my+y,'#fffaca');
   star(mx+10,my-6,'#fffbc9',1);
  }else oval(mx,my,7,7,'#fffde4');
  // 成团的晚云有一圈朝向水面的亮边。
  for(const [x,y,w] of [[109,40,21],[126,54,28],[211,51,30],[246,36,18],[173,60,24]]){
   const tops=[];
   for(let j=0;j<13;j++){
    const d=rand(w*2)-w,radius=round((2+rand(7))*(1-Math.abs(d)*.5/w));
    tops.push([x+d,y+rand(4),radius]); 
   }
   for(const [a,b,k] of tops)oval(a,b,k,Math.max(1,round(k*.55)),night?'#c97ba7':morning?'#fffad9':'#ffbc9c');
   for(const [a,b,k] of tops)oval(a,b-1,k,Math.max(1,round(k*.55)),night?'#755399':morning?'#e6f6e1':'#d87fae');
   for(const [a,b,k] of tops)oval(a,b-2,k,Math.max(1,round(k*.46)),night?'#594fa5':morning?'#b9e3da':'#aa71b8');
  }
  for(let i=0;i<56;i++)r(94+rand(155),39+rand(31),2+rand(13),1,morning?'#fffddd7a':'#ffb69170');
  for(let k=0;k<2;k++){
   for(let x=89;x<270;x++){
    const y=round(68+4*k+Math.sin(x/19)*3+Math.sin((x+k*2)/7)*2+rand(2));
    r(x,y,1,80-y,k?mid:far);
   }
  }
  // 对岸屋顶、水箱、天线和窄窄的亮窗。
  for(let x=92;x<266;){
   const w=5+rand(10),y=58+rand(15)+((x>135&&x<181)?5:0),wall=pick([far,mid,mid,near]);
   r(x,y,w,81-y,wall);r(x+w-2,y,2,80-y,'#f28e8f5a');r(x,y,w,1,'#fcb791db');
   if(rand(2)){r(x+2,y-2,3,2,wall);r(x+2,y-3,3,1,mid)}
   if(!rand(4)){r(x+3,y-7,1,7,wall);r(x+1,y-6,5,1,mid);p(x+3,y-8,'#ff9d7e')}
   for(let u=x+1;u<x+w-2;u+=3)for(let v=y+2;v<80;v+=3)
    r(u,v,rand(2)+1,1,rand(3)===0?pick(['#ffdc91','#fff598','#ffa77e']):pick([blue,near,'#8770bb']));
   x+=w;
  }
  r(90,79,184,3,near);
  band(89,82,189,25,river,mid,near);
  for(let i=0;i<100;i++)r(96+rand(165),82+rand(20),rand(8)+1,1,pick([river+'99',mid+'93',sun+'72']));
  for(const x of [131,143,159,174,180,211,229]){
   for(let y=83;y<102;y+=2+rand(3))r(x-2+rand(4),y,rand(5)+1,1,pick(['#ffda859e','#ffae89bf','#fcde9e6b']));
   p(x,79,'#ffe5af');glow(x,79,4,'#ffa5527b');
  }
  // 货驳仍在江心航道通行，停航的客渡不在这里。
  poly(near,138,91,158,91,154,94,141,94);r(140,88,6,3,'#ffe3ac');r(140,87,6,1,near);
  r(141,85,1,2,near);p(141,85,'#ffb562');r(147,88,5,3,'#d06c6d');r(153,89,3,2,'#cb9983');
  r(148,89,3,1,'#ffb082');r(141,89,2,1,near);p(144,89,near);
  r(141,94,12,1,'#ffd69998');r(131,93,8,1,'#ffdfc59b');
  for(const x of [93,179,229,253]){
   const y=x===179?86:73;
   r(x,y,25,35,near);r(x+2,y-4,7,4,near);r(x-1,y,27,1,mid);r(x,y+1,25,1,'#1a1a49');
   for(let i=0;i<2;i++)for(let j=0;j<3;j++){
    const a=x+3+j*7,b=y+4+i*8;
    r(a,b,5,6,'#191a44');
    for(let u=0;u<4;u++)r(a+1+(u%2)*2,b+1+Math.floor(u/2)*2,2,1,pick(['#ffc07d','#ffdf9a',mid,mid]));
   }
  }
  const cable='#252048';
  for(let b=0;b<2;b++){
   wire(92,29+b*4,121,41+b*5,4,cable);
   wire(121,41+b*5,242,24+b*5,13+b,cable);
   wire(242,24+b*5,276,41+b*3,3,cable);
  }
  wire(88,55,242,34,13,cable);
  for(const [x,y] of [[121,41],[242,24]]){
   r(x-1,y-4,3,70,cable);r(x+1,y-3,1,70,mid);
   for(let i=0;i<3;i++){
    r(x-7,y+i*5,15,1,cable);
    for(const j of [-6,-3,3,6])r(x+j,y-2+i*5,1,2,cable);
   }
   r(x-5,y+16,5,7,cable);r(x-4,y+16,1,6,mid);r(x+2,y+16,4,8,cable);
   wire(x-3,y+22,x+4,y+23,5,cable);
  }
  path(cable,120,72,126,69,130,69);r(128,70,5,1,'#ffea9d');
  if(!morning)glow(130,71,9,'#ff975890');
  for(const [x,y] of [[110,35],[113,37],[187,57]]){
   p(x,y,near);r(x-1,y+1,3,1,near);p(x-2,y,near);
  }
 }
 function windowFrame(g,s){
  const {c,r,p,line,path,poly,oval,bevel,glow,clip}=g;
  r(83,11,194,103,'#31213faa');r(88,13,183,94,ink);
  clip(92,16,176,88,()=>town(pen(c,702),s));
  const flower=s.prints?.includes('kal')&&s.tasks?.kal?.kept;
  if(flower)world.prism.charm(g,flower,215,43,16,16);
  for(const x of [92,182,266]){
   r(x-3,14,6,93,'#291e48');r(x-2,14,2,91,'#685280');
   r(x+2,17,1,88,'#ffd4a797');r(x-3,17,1,86,'#dd988d');
  }
  r(94,15,171,4,'#261f4a');r(94,18,171,1,'#b294d2');
  r(94,63,171,2,'#423261');r(94,63,171,1,'#33285a');
  r(94,65,171,1,'#fab99999');r(179,57,6,14,'#32244b');
  bevel(179,67,6,4,'#94678b','#f7bc95','#432d54');r(181,68,1,5,'#e5a27f');
  poly('#ffedc419',110,20,121,20,94,59,94,43);poly('#ffedc426',125,20,128,20,100,61,97,61);
  poly('#ffedc414',253,20,265,20,228,61,216,61);poly('#fff0b41c',233,66,239,66,206,104,200,104);
  r(90,103,181,4,'#372b59');r(93,104,175,1,'#b694ab');
  r(87,112,189,9,'#39254091');
  poly(ink,89,106,270,106,278,112,278,116,82,116,82,112);
  poly('#a47483',90,106,269,106,276,112,84,112);
  r(85,111,190,1,'#efae99');r(85,112,190,3,'#754b67');r(87,114,185,1,'#4b345a');
  r(93,106,170,1,'#ffc890');
  // 蓝紫布帘收在窗框两边，褶边用同一条腰带扎起。
  r(78,10,203,3,ink);r(78,10,203,1,'#bf7b69');
  for(const a of [78,281]){oval(a,11,3,3,ink);oval(a,10,2,2,'#c77b60');p(a-1,9,'#ffe199')}
  for(const flip of [false,true]){
   c.save();if(flip){c.translate(359,0);c.scale(-1,1)}
   for(let x=88;x<117;x+=5){r(x,9,3,6,'#4e3858');r(x,10,1,5,'#ebb28e')}
   poly('#282044',87,13,119,13,116,32,112,50,101,68,103,83,109,106,102,110,97,108,93,111,86,108,80,110,83,77);
   poly('#4c487e',88,14,117,14,114,34,111,49,99,68,102,83,107,105,101,108,97,106,93,109,87,106,82,108,85,67);
   poly('#7662a1',91,14,97,14,95,44,90,67,93,75,91,90,86,106,83,106,87,70);
   poly('#9c79b3',109,14,116,14,111,46,97,68,101,86,106,105,102,107,95,70,104,43);
   poly('#352e61',98,14,103,14,101,37,93,69,98,101,94,107,91,72);
   poly('#554681',105,14,110,14,107,35,96,64,100,43);
   path('#fab3b7',117,14,113,36,110,47,99,68,102,87,107,105);
   path('#c59ad1',91,15,89,45,87,66);path('#c59ad1',100,73,102,91,104,102);
   path('#eaaa98',82,102,88,101,94,103,98,101,105,102);
   for(const [x,y] of [[93,24],[109,31],[91,43],[101,49],[88,86],[98,94]]){
    p(x,y-1,'#efb2b1');r(x-1,y,3,1,'#d597ac');p(x,y+1,'#efa6a5');
   }
   poly('#382246',83,65,101,67,100,72,83,70);poly('#d38565',84,66,100,68,100,71,84,69);
   line(84,66,100,68,'#ffe295');line(98,70,102,80,'#f9b664');
   oval(100,69,2,2,'#ffd673');r(101,80,3,4,'#bf6a57');r(101,79,2,4,'#ffd285');
   c.restore();
  }
  // 透明玻璃风铃与纸签，避开窗外月牙。
  r(165,17,1,31,'#fcdbad99');
  oval(165,48,4,5,'#d9ebff51');path('#ffeebf',161,50,161,47,163,44,167,44,169,48,169,50);
  r(160,50,11,1,'#f8e4bf');r(164,49,2,3,'#ffc964');r(165,52,1,4,'#fff1bd');
  poly('#f5827f',164,55,167,55,166,68,163,68);r(165,57,1,4,'#ffe6ba');
  glow(167,49,6,'#ffcc7259');
 }

 function leaf(g,x,y,dx,dy,palette){
  const {poly,line,p}=g,[base,top,vein]=palette;
  const a=x+round(dx*.52),b=y+round(dy*.66),w=Math.max(2,round(Math.hypot(dx,dy)*.2));
  const u=round(-dy*w/Math.max(1,Math.hypot(dx,dy))),v=round(dx*w/Math.max(1,Math.hypot(dx,dy)));
  poly(base,x,y,a+u,b+v,x+dx,y+dy,a-u,b-v);
  poly(top,x,y,a-u,b-v,x+dx,y+dy,a,b);
  line(x,y,a,b,vein);p(x+dx,y+dy,top);
 }
 const jade=['#244050','#428578','#76bf88'],fern=['#293052','#35605f','#679877'];
 function plant(g,x,y,size,light=true){
  const {r,line,poly,oval,rand,pick}=g,k=round(size*.32);
  for(let i=0;i<11;i++){
   const a=x+rand(size+1)-round(size/2),b=y-k-rand(size);
   line(x,y-k,a,b,'#22434c');
   const u=rand(size)-round(size/2),v=-rand(size*.7);
   leaf(g,a,b,u,v,light&&i%2===1?jade:pick([fern,['#34365f','#468480','#83af78']]));
  }
  poly(ink,x-k-1,y-k-2,x+k+1,y-k-2,x+k-1,y,x-k+1,y);
  poly('#a35357',x-k,y-k-1,x+k,y-k-1,x+k-2,y-1,x-k+2,y-1);
  r(x-k-1,y-k-3,k*2+3,3,ink);r(x-k,y-k-3,k*2+1,2,'#cf7860');
  r(x-k,y-k-3,k+2,1,'#ffbe82');line(x-k+1,y-k,x-k+2,y-2,'#e48a66');
  if(k>5){r(x-k+2,y-4,k*2-3,1,'#ffaf73');oval(x+1,y-6,2,1,'#7f3d50')}
 }
 function vine(g,x,y,end,offset=0){
  const {line,rand}=g;
  let last=x;
  for(let b=y;b<end;b+=4){
   const next=x+round(Math.sin((b+offset)*.28)*3);
   line(last,b,next,b+4,'#354556');last=next;
   const sign=rand(2)?1:-1;
   leaf(g,next,b+2,sign*(3+rand(4)),2+rand(4),rand(3)?jade:fern);
  }
 }
 function bookRow(g,x,y,w,max){
  const {r,p,rand,pick}=g;
  const colors=['#a54b58','#477689','#b97058','#d7a361','#70568a','#539685','#4e527f','#bb7068'];
  for(let a=x;a<x+w-2;){
   const b=Math.min(3+rand(5),x+w-a),h=max-rand(6),col=pick(colors);
   r(a,y-h,b,h,ink);r(a+1,y-h,b-1,h,col);r(a+1,y-h,1,h,'#ffdfae46');
   r(a+1,y-h+1,b-1,1,'#ffdb9f9c');r(a+1,y-3,b-1,1,'#5c385d8f');
   if(b>3){r(a+2,y-h+4,b-3,2+rand(3),'#ffe5ad98');p(a+2,y-2,'#efbf87')}
   a+=b;
  }
 }
 function pile(g,x,y,w,n){
  const {r,pick,rand}=g;
  for(let i=0;i<n;i++){
   const a=x+rand(4),b=y-4*(i+1),col=pick(['#c36763','#645387','#426873','#a86a54']);
   r(a,b,w,4,ink);r(a,b,w-1,3,col);r(a+2,b+1,w-4,2,'#d7a880');r(a+4,b+1,w-5,1,'#facc98');
  }
 }
 function shelf(g){
  const {r,p,line,path,poly,bevel,oval,glow}=g;
  poly('#21163177',13,142,76,143,91,157,78,162,10,162);
  r(24,31,61,113,'#24173478');r(26,36,54,116,ink);
  poly('#52314c',27,36,20,44,20,155,28,151);
  r(21,42,60,113,ink);r(24,45,53,103,'#372040');
  for(const y of [48,69,90,111,132]){
   r(25,y,52,17,'#3b2443');r(27,y+4,48,12,'#5c354c');r(27,y+4,48,2,'#482842');
  }
  poly('#865265',27,35,77,35,82,42,19,42);r(20,42,62,4,ink);
  bevel(20,42,62,4,'#8a4d56','#d68467','#492945');
  for(const x of [22,75])bevel(x,46,4,105,'#704058','#ba6c5d','#3e2340');
  for(const y of [66,87,108,129,149]){
   r(24,y-1,53,1,'#4a253e');bevel(25,y,51,4,'#77405a','#ce7961','#472646');
  }
  bookRow(g,28,66,25,16);pile(g,54,66,16,3);
  // 旧胶片机和没有塞满的两格书。
  bevel(31,76,19,11,'#483557','#bb846b','#21182e');
  r(34,74,5,2,'#d29c82');r(45,75,3,2,'#925863');r(31,78,19,2,'#cd987a');
  oval(41,82,5,5,ink);oval(41,82,4,4,'#9c8290');oval(41,82,3,3,'#323352');
  r(39,80,2,1,'#b7e1db');p(42,83,'#839ec5');r(33,81,2,1,'#fe9069');
  bookRow(g,55,87,18,15);
  pile(g,27,108,18,2);bookRow(g,52,108,19,16);
  poly('#272040',50,108,47,96,50,95,54,108);line(48,96,51,107,'#d89a5d',2);
  // 鱼形摆件。
  oval(39,96,6,3,ink);oval(39,96,5,2,'#ee8965');r(32,94,2,5,'#eb9b67');
  r(38,94,2,5,'#ffe6b0');p(42,95,ink);p(42,96,ink);p(43,96,'#ffe0ae');
  for(const x of [28,51]){
   bevel(x,116,21,13,'#946057','#c78262','#492c43');r(x+1,119,19,2,'#754352');
   r(x+5,118,11,5,'#d99972');r(x+7,120,7,1,'#875366');r(x+9,125,3,1,ink);
  }
  bookRow(g,27,149,30,15);
  for(let k=0;k<3;k++){
   bevel(59,136+k*4,13,4,'#615277','#ad7982',ink);
   r(62,137+k*4,6,1,'#c69998');
  }
  plant(g,39,41,16);
  vine(g,27,37,82);vine(g,45,39,50,17);
  pile(g,55,41,16,2);
  // 玻璃瓶与纸星。
  r(60,25,9,8,'#483359');r(61,25,7,7,'#6e91a4');r(60,23,9,2,'#ab624e');
  r(62,26,1,4,'#b3dcdf');r(65,27,2,2,'#ffe193');p(64,30,'#fff6c6');glow(65,28,7,'#ffa24d66');
  // 样本册上斜靠的停航纪念光盘。
  r(53,54,13,12,ink);r(54,55,11,10,'#674166');
  oval(59,60,5,5,'#a38eb5');oval(59,60,4,4,'#e4bca4');
  line(56,58,58,59,'#bbffff');line(60,61,62,63,'#c490bd');line(61,59,63,58,'#9cd1c9');
  oval(59,60,1,1,'#734569');p(59,60,ink);
 }
 function radio(g){
  const {r,p,poly,line,path,oval,bevel,glow}=g;
  oval(111,157,26,6,'#21163288');
  for(const x of [97,123]){
   r(x,134,5,24,ink);r(x+1,134,3,22,'#8d4c57');r(x+1,136,1,19,'#bd6d5a');
  }
  r(99,145,27,3,'#402748');r(100,145,28,1,'#b66559');
  poly(ink,98,124,128,124,133,131,133,135,92,135,92,131);
  poly('#ba695b',99,125,127,125,131,131,94,131);
  bevel(94,131,38,4,'#814155','#f09c6e','#482847');
  line(120,112,135,88,ink,2);line(120,112,135,88,'#dcbbc1');p(136,87,'#ffe6b7');
  for(let i=0;i<3;i++)line(128+i,96-i*2,131+i,98-i*2,'#f06860');
  path('#fd826b',130,96,134,98,137,96,136,100,137,102);
  p(137,103,'#ffe290');
  r(104,103,17,6,ink);r(106,105,13,4,'#825676');
  r(98,108,29,20,ink);bevel(99,109,27,18,'#be5352','#ffbb70','#71354c');
  r(102,107,5,2,'#deb19a');r(119,107,4,2,'#d9b299');
  r(101,111,23,4,'#492542');r(102,112,21,2,'#f6b15f');
  for(let x=103;x<124;x+=3)p(x,112,'#af5f4d');
  r(115,111,1,4,'#ed4c52');glow(113,112,9,'#ffaf3966');
  r(101,116,14,9,'#42253e');
  for(let y=117;y<125;y+=2)r(102,y,12,1,'#92545b');
  for(let x=103;x<115;x+=3)r(x,117,1,7,'#6c384c');
  oval(120,120,4,4,ink);oval(120,120,3,3,'#ce9e84');oval(120,120,2,2,'#ffe2a4');
  line(120,120,121,118,'#743447');p(116,125,'#facd93');p(118,125,'#facd93');
 }
 function postcard(g,x,y,kind=0){
  const {r,p,poly,line,oval}=g;
  r(x+1,y+1,18,15,'#35233b94');r(x,y,18,15,'#ffe3ad');
  r(x+1,y+1,16,10,['#9a6e96','#77b0af','#7586b4'][kind]);r(x+1,y+7,16,4,'#52637b');
  oval(x+5+kind*3,y+4,2,2,'#ffd47e');
  poly('#494161',x+1,y+7,x+6,y+4,x+10,y+7,x+15,y+5,x+16,y+8,x+1,y+8);
  r(x+2,y+8,5,1,'#ee9b77');r(x+4,y+10,3,1,'#ffcf84');
  if(kind===0){line(x+12,y+3,x+12,y+9,ink);r(x+10,y+3,4,1,ink);p(x+10,y+4,'#ffce7d')}
  if(kind===1){r(x+9,y+7,5,2,'#ffdf95');r(x+8,y+9,7,1,'#963e55')}
  r(x+7,y+12,5,1,'#ae6b62');
 }
 function pinboard(g,s){
  const {r,p,line,path,bevel,oval,rand,pick,glow,poly}=g;
  // 黄铜边挂钟。
  oval(296,50,14,14,'#2b193c6e');oval(295,48,13,13,ink);
  oval(295,48,12,12,'#925056');oval(295,47,11,11,'#f1a465');oval(295,48,10,10,'#764357');
  oval(295,48,9,9,'#ffda9c');
  for(let i=0;i<12;i++)p(round(295+8*Math.cos(i*Math.PI/6)),round(48+8*Math.sin(i*Math.PI/6)),'#7d4350');
  const morning=s.phase==='morning';
  line(295,48,morning?291:293,morning?51:53,'#38233d');
  line(295,48,morning?298:288,morning?42:50,'#42223a');p(295,48,'#ef6757');
  // 老软木板的图钉按照已取得的证物逐一加上。
  r(315,43,82,62,'#30203d87');r(311,38,82,62,ink);
  bevel(312,39,80,60,'#9a5051','#ffc478','#593145');
  bevel(314,41,76,56,'#cc7959','#623342','#f2a86a');
  for(let i=0;i<390;i++)r(315+rand(74),42+rand(53),rand(2)+1,1,pick(['#87445162','#ffd57a46']));
  const pin=(x,y,color='#db4b4f')=>{
   oval(x+1,y+1,2,2,'#653547a8');oval(x,y,2,2,'#673448');oval(x,y,1,1,color);p(x,y-1,'#fff2b2');
  };
  // 市街草图。
  r(317,47,34,25,'#814347');r(317,46,33,24,'#f6cb8b');
  for(let x=319;x<346;x+=5)r(x,48,1,20,'#ce886b');
  for(let y=50;y<69;y+=5)r(319,y,29,1,'#ce886b');
  for(let i=0;i<3;i++)path('#6da29d',317,61+i,329,61+i,335,54+i,342,54+i,349,50+i);
  r(320,48,8,3,'#bb685c');r(338,63,9,4,'#7da087');
  path('#864459',321,55,323,53,325,55,323,57,321,55);
  pin(331,46,'#61b3ae');
  postcard(g,355,47);postcard(g,365,55,2);
  pin(362,47);pin(378,55,'#e5994d');
  poly('#ffda87',318,77,336,74,339,91,321,94);
  for(let i=0;i<3;i++)line(322,81+i*3,332-i*2,79+i*3,'#995456');
  r(323,74,8,4,'#ffba6c');pin(327,76,'#6b8fab');
  r(345,73,38,18,'#92445266');r(344,72,38,18,'#ffd79b');r(347,75,17,2,'#d37960');
  for(let i=0;i<4;i++)r(348,79+i*2,16-rand(7),1,'#bd755f');
  r(367,75,11,11,'#8e5262');r(368,76,9,9,'#fb9973');r(371,78,4,4,'#fcd879');
  pin(359,72,'#5a9c90');
  const nodes=[[323,55],[345,59],[366,53],[375,65],[354,83],[327,85],[335,64]];
  if(s.side){
   const x=s.side==='L'?345:365;
   postcard(g,x,74,2);
   r(x+2,81,14,3,ink);r(x+3,81,12,1,'#eba668');
   r(x+(s.side==='L'?3:11),82,4,2,'#ef343b');pin(x+8,74,'#d94a43');
  }
  // 红线只穿过已经钉好的照片。先拿到后窗图时，从底图直连到取景架。
  const seen=nodes.filter((_,i)=>s.evidence[i]);
  for(let i=1;i<seen.length;i++){
   const [x,y]=seen[i-1],[X,Y]=seen[i];
   line(x,y+1,X,Y+1,'#925052');line(x,y,X,Y,'#f24a44');
  }
  if(s.evidence[1]){
   r(337,60,5,2,'#ffefbf');r(335,62,9,1,'#843d4a');r(336,63,7,1,'#b35049')
  }
  if(s.evidence[2]){
   r(357,49,7,7,ink);
   for(let y=49;y<=53;y+=2)r(358,y,5,1,'#ff7b56');
   r(358,55,1,1,'#ffffbf');r(362,55,1,1,'#ffffbf')
  }
  if(s.evidence[3]){
   r(367,58,6,4,ink);r(373,59,2,2,'#fff2a8');p(368,59,'#a9e5e2');
   line(370,62,368,65,ink);line(370,62,372,65,ink)
  }
  if(s.evidence[4]){
   r(358,76,11,7,ink);
   for(let x of [361,366]){oval(x,79,2,2,'#ffcc82');p(x,79,ink)}
  }
  if(s.evidence[5]){
   r(330,82,3,3,ink);poly(ink,332,82,336,80,336,86,332,84);
   r(335,81,1,5,'#fff0b3')
  }
  if(s.evidence[6]){oval(328,65,3,3,'#f49656');oval(328,64,2,2,'#fff69e')}
  if(seen.length>1)seen.forEach(([x,y],i)=>pin(x,y,i===seen.length-1?'#ffae41':'#d54d4e'));
  if(s.lamp)glow(320,80,36,'#ffb35333');
 }

 // 纪念相片的图案占 9 × 8，按原纪念物选形状。同题材的相片用不同底片颜色。
 const miniatures=new Map();
 for(const [ids,rows] of Object.entries({
  'cnd tgm':'........./..o...o../#..###..#/##o#o#o##/.##ooo##./#..###..#/..o...o..',
  'jog dlx':'..#####../.oo###oo./.oo###oo./.o#x#x#o./..##x##../...ooo.../..o###o../..#...#..',
  'cht srf sht spn':'....#..../...##..../..###.#../.####.##./........./o#######o/.ooooooo./..#####..',
  'rbl crn cln paw':'.o.....o./.oo...oo./.ooooooo./.o#ooo#o./.#x###x#./..##x##../...###...',
  'mdm lft ocm rod fin mth':'...##..../#..oooo../##o#o#oo./.#o#o#oxo/##o#o###./#..oooo../...##....',
  sbt:'..#...#../..#...#../.#.#.#.#./#.o.#.o.#/#########/.#.....#./.o..oo.o.',
  'nph umb':'....#..../..ooooo../.oo###oo./ooo###ooo/.o..#..o./....#..../..#.#..../...##....',
  'dkp nct':'...##..../..##...../.##....o./.##....../.###...#./..#####../...###...',
  nbg:'..a.aa.../...aaa.../.oooaooo./.o#ooooo./.o#ooooo./..ooooo../...ooo...',
  cmb:'........./....##.../...####../.#######./#########/..o...o../....o....',
  'flr frq':'.oo...oo./..#####../.#oo#oo#./.#oo#oo#./.#ooo#o#./..#####../..o...o..',
  drf:'#########/#o#####o#/#.o###o.#/#..ooo..#/#.o###o.#/#o#####o#/#########',
  ped:'..##..##./...#..#../.###oo#../o.o.#o.oo/#x#oo.#x#/o.o...o.o/.o.....o.',
  rfl:'..#...#../.#.#.#.#./.ooo.###./.oxo.#x#./..o...#../.###.ooo./#o#o.o#o#',
  wnd:'....#..../..#####../.#o#o#o#./.oxoxo#o./.xaaaaax./.x.o.#.x./.x.o.##x./.#######.',
  elp:'....o..../..ooooo../.o#ooo#o./....#..../.aaaa.#../a.#aa.#../.aa.aaa../.##.#....',
  ses:'....o..../..ooo#o../##oooo.o./.o#aaa.../..ooaa.../...##..../..#..#.../.........',
  skf:'....o..../.aaa.ooo./.a#a.o#o./.aaa.ooo./.a#a.o#o./.aaa.ooo./.###.###./.........',
  jzi:'...a.o.../..aa.oo../..aaaoo../...aoo.../...oo..../..#####../..ooooo../...###...',
  jug:'..o..o.../...oo..../..o##o.../.oooooo../########./.a.oo.a../.aaaaaa../..####...',
  kal:'...ooo.../..oa#ao../.oa#o#ao./.o#o#o#o./.oa#o#ao./..oa#ao../...ooo.../....o....',
  egr:'..o....../.o#o...../..o....../...o..oo./...oooo../..ooooo../...a.a.../..aa.aa..',
  pul:'ooooooooo/.o.....o./.o....#o#/.o....ooo/.o.....a./#o#....../ooo....../.a.......',
  bkp:'....a..../...aaa.../..aaaaa../.a..o..a./###.o.###/o..###..o/o...#...o/oooo#oooo',
  rly:'..#oo#.../..o##o.../..o..o.../..o..o.../..o..ooo./..ooooooo/..#######/..aaaaaaa',
  wve:'..ooooo../..#a#a#../..###aa../..aa###../..a###a../..###aa../..ooooo../..a.a.a..',
  lgn:'..ooooo../ooxxxxxoo/o#oaaao#o/oxoaxao#o/oxo###oxo/ooo###ooo/..ooooo../...a.a...',
  smm:'........./ooooooooo/oaaaaa##o/oaoooa#xo/oaoxoaaao/oaaaoooao/ooooooooo/.........',
  mdr:'.ooooooo./.o##x##o./.o#ax##o./.oxxxaao./.ooooooo./....o..../.ooooooo./oaaaxaaao',
  mtg:'ooooooooo/oaaaaaaao/oaoooooao/oxo...oxo/oxo.aooxo/oxoooooxo/oxo.#.oxo/ooo...ooo',
  eht:'........./.ooooooo./oaaaoaaao/o####xxxo/o#axa#xao/o####xxxo/.ooooooo./.........',
  'glw wbk fly rhs win sew':'....#..../...###.../#########/.##ooo##./..#####../..##.##../.##...##.',
  'nws wed blb lkr':'...###.../.#.###.#./###ooo###/.#.ooo.#./...###.../..a.#.a../...aaa...',
  'grt reu mlk kpsTag typ':'..ooooo../.#######./.##xxx##./.#######./.##xxx##./.#######./..ooooo..',
  'rsk cnr':'........./..ooo..../..o#o..../..o#ooo../.ooooooo./.#######./..x...x..',
  dpl:'..#..#.../...##..../..#xx#.../..####.#./.o###o#o./..ooooo..',
  'inkb wth impr':'#########/#...#...#/#.o.#...#/#...#...#/#########/#..o#ooo#/#ooo#ooo#/#########',
  'sod btl juk':'...ooo.../...###.../...#.#.../..#...#../..#ooo#../..#o#o#../..#ooo#../..#####..',
  'ime dyr hct ktf':'........./##.....##/.##...##./..#####../...##x#o./....##.../...#.....',
  lio:'.....aaa./.aa.aaa../..aaaa.../..aaaaaa./.aaa#aa../...###.../....#....',
  'lex brf':'....#..../...###.../..#####../..#####../.##xxx##./.##xxx##./..#####..',
  'trn mov bus clk':'........./.oooooo../.######o./.#x#x#x#o/.ooooooo./..x...x../..#...#..',
  'pgr plum pkt':'........./.oooooo../.######../.#oooo#.#/.#o#oo#.#/.#oooo##./..####...',
  stl:'.ooo...../ooooo..../ooooo..../.o.o.ooo./.#.#ooooo/.o.oooooo/.....#.#./.....o.o.',
  abc:'........./x#xx#xx#x/.o..#..o./.#..o..#./.#..o..#./.o..o..o./x#xx#xx#x',
  ndl:'#########/#oo.#.oo#/#o.###.o#/#.#.o.#.#/#o.###.o#/#oo.#.oo#/#########',
  'ltn oac':'....#..../..ooooo../.oo###oo./.oo###oo./..ooooo../...###.../...o.o...',
  pony:'..o....../.ooo...../o#oo...../..ooooo.o/..oooooo./..#...#../.##...##.',
  mrb:'...###.../..#...#../.#..a..#./.#.aaa.#./.#..a..#./..#.#.#../...###...',
  lab:'#.#...#.#/ooo...ooo/.o.#.#.o./..ooooo../.oo#o#oo./..ooooo../.o.o.o.o.',
  'kpsNib pcd pen':'......o../.....o#o./....o#o../...o#o.../..o#o..../.##o...../.x.......',
  pxd:'..aa..aa./...a.aa../....#..../...ooo.../...o#o.../...ooo.../...o#o.../...ooo...',
  arc:'.....###./....#...#/....#...#/....####./...#...../..#....../.###...../..#......',
  'sgn kpsSill race':'........./ooooooooo/#..###..#/#.#...#.#/#..###..#/ooooooooo/...#.#...',
  'wani vot':'......#../....##.../ooooooooo/o#######o/o###oxxxo/o###oxxxo/ooooooooo',
  cho:'...o...../..#####../.#.....#./o##...##o/.#######./..#...#../...###...',
  cap:'..o....../.#######./.#..o..#./.#.oxo.#./.#.ooo.#./.#######.',
  bkf:'........./###...###/#..###..#/#...#...#/#...#..o#/#...#.oo#/####.####',
  'bth slv':'.......#./......#../.....#.../..###..../.#ooo#.../.#o#o#.../..###....',
  cbx:'....#..../.#######./..#.#.#../.#..#..#./ooo.#.ooo/....#..../...###...',
  vcr:'..o...o../.o....o../.a....a../.a....a../.a....a../..aaaa...',
  tos:'.##...##./.#x...x#./.aaaaaaa./a#aaaaa#a/a#######a/.a.###.a./aa.....aa'
 })){
  ids.split(' ').forEach((id,index)=>miniatures.set(id,{rows:rows.split('/'),index}));
 }
 function memento(g,x,y,key){
  const {r,p,oval,star,poly}=g;
  if(!key)return;
  oval(x,y,6,1,'#502541aa');
  if(key==='leaf'){
   leaf(g,x,y-4,-4,-5,jade);leaf(g,x,y-5,4,-6,jade);leaf(g,x,y-6,0,-6,fern);
   r(x-3,y-5,6,5,'#9ac8ba');r(x-2,y-4,1,3,'#fff5bd');
  }else if(key==='mug'){
   r(x-4,y-7,8,7,ink);r(x+3,y-6,3,4,'#ffeab4');r(x+3,y-5,2,2,'#763d49');
   r(x-3,y-6,6,6,'#ffe7a6');r(x-3,y-6,6,1,'#bd685b');r(x-2,y-3,4,2,'#e3544c');
   p(x-2,y-4,'#e3544c');p(x+1,y-4,'#e3544c');
  }else if(key==='fan'){
   r(x,y-10,1,10,'#ffe3a0');r(x-2,y-1,5,1,'#ffbe72');
   poly('#e84956',x-5,y-11,x-1,y-11,x,y-7,x+5,y-3,x+1,y-3,x,y-7);
   poly('#8be1cf',x+4,y-12,x+4,y-8,x,y-7,x-3,y-3,x-3,y-7,x,y-7);star(x,y-7,'#fff694',1);
  }else{
   const {index,rows}=miniatures.get(key)||miniatures.get('grt');
   const bg=['#4b5086','#457077','#774069','#395f96','#915456','#584276'][index];
   const color={'#':'#ffefba',o:index%2?'#ffad4e':'#ff7058',x:ink,a:'#88d395'};
   r(x-6,y-12,13,13,ink);r(x-5,y-11,11,11,'#ffce93');r(x-4,y-10,9,8,bg);
   rows.forEach((row,j)=>{
    for(let i=0;i<row.length;i++)if(color[row[i]])p(x-4+i,y-10+j,color[row[i]]);
   });
   r(x-2,y-1,5,1,'#db926b');
  }
 }
 world.drawKeepsake=(ctx,key)=>memento(pen(ctx),8,14,key);
 function dresser(g,s){
  const {r,p,line,poly,oval,bevel}=g;
  oval(335,156,26,6,'#311a3b87');
  r(316,121,38,37,ink);r(320,153,30,6,'#36213d');
  r(317,151,4,6,'#864351');r(349,151,4,6,'#864351');
  for(let i=0;i<3;i++){
   const y=123+i*10;
   bevel(318,y,34,9,'#995257','#e68961','#613149');
   r(321,y+2,27,5,'#8b424d');r(322,y+3,26,4,'#a75a54');r(323,y+6,10,1,'#c56a58');
   r(331,y+3,8,4,'#6f3247');r(331,y+3,8,1,'#f7ac61');r(332,y+4,6,1,'#e8955a');
   for(const x of [331,338])p(x,y+3,'#ffe591');
  }
  poly(ink,318,115,352,115,356,120,356,124,313,124,313,120);
  poly('#bf755f',319,116,351,116,354,121,315,121);
  r(314,120,41,1,'#f9a96e');r(314,121,41,2,'#90464c');
  // 柜顶向右伸出的小托架正好放五件。空位保留褪色的杯垫。
  r(313,111,77,6,ink);r(315,114,73,2,'#8f4750');r(313,111,76,2,'#d38461');
  r(314,113,74,1,'#ffb76f');
  for(let i=0;i<5;i++){
   const x=322+i*15;
   r(x-5,111,11,1,'#fbb375');r(x-4,112,9,1,'#b96055');
   memento(g,x,111,s.prints?.[i]);
  }
  // 挂在托架下的邮差包。
  line(377,117,365,134,'#34203c',2);line(377,117,383,134,'#34203c',2);
  line(376,119,366,134,'#bd6659');line(377,118,382,133,'#bd6659');
  r(364,132,22,13,ink);bevel(365,132,20,12,'#8c4551','#d67b5c','#573049');
  r(365,136,20,2,'#653145');r(369,134,12,1,'#b15a53');
  for(const x of [367,380]){
   r(x,132,3,10,'#713348');r(x,136,3,3,'#e59653');p(x+1,137,'#6e3643');
  }
 }

 function entry(g,s){
  const {r,p,line,path,poly,oval,band,bevel,glow}=g;
  r(399,35,56,111,'#281e3d7d');r(399,32,53,114,ink);
  bevel(400,33,51,112,'#704252','#ab655f','#402140');
  r(402,35,47,109,'#452644');r(404,37,43,107,ink);
  bevel(405,38,41,105,'#66435b','#b8645a','#3a2448');
  const glass=s.phase==='morning'?'#ffe7ad':'#ffa276';
  bevel(409,43,33,37,'#352643','#442440','#be7462');
  band(411,45,29,33,'#925472',glass,'#ec8a64');
  for(let i=0;i<7;i++){
   r(411+i*4,45,1,33,'#7f375331');r(412+i*4,45,1,33,'#ffe09765');
  }
  for(const x of [419,430])bevel(x,44,2,35,'#6f3d4d','#8e4d54','#492749');
  for(const y of [55,66])bevel(410,y,31,2,'#6f3d4d','#95525b','#4f2947');
  glow(426,61,31,'#ff9a5c4d');
  for(let x=410;x<442;x+=16){
   bevel(x,85,14,51,'#4a304d','#382341','#995460');bevel(x+2,87,10,47,'#5e4059','#a25a59','#3a294a');
   r(x+4,88,1,44,'#b26a5b36');
  }
  for(const y of [48,124]){r(444,y,4,8,'#33243f');r(446,y,1,7,'#b46b5f')}
  r(406,94,6,14,ink);bevel(407,95,4,12,'#a7614b','#f9bb65','#78404a');
  oval(410,98,4,4,'#422340');oval(410,97,3,3,'#bc8050');oval(409,96,2,2,'#efb25e');p(409,95,'#fff0ac');
  r(409,103,1,2,ink);
  // 反挂的钥匙，门槛上漏进一线楼道的灯光。
  oval(410,109,2,2,'#f2a751');r(409,110,2,5,'#f5bd6d');p(408,114,'#ffd384');
  r(404,143,43,2,'#ffd788');r(398,145,56,2,'#bb6e5b');
  poly('#ffd37838',404,147,448,147,472,184,416,184);
  glow(428,146,38,'#ffbd6059',.44);
  poly('#38203f',402,149,448,149,457,162,407,162);
  poly('#744051',403,149,447,149,455,160,408,160);
  for(let i=0;i<4;i++)r(406+i,151+i*2,41+i,1,'#ad605a');
  path('#e0926d',422,154,425,152,429,154,432,152,436,154,431,157,427,157,422,154);
  // 门边的长柄伞和一双门口便鞋。沿右墙向镜头错开，留出开门的地方。
  oval(469,165,12,5,'#21183396');oval(468,142,8,4,ink);
  path(ink,462,134,458,103,457,99,459,96,463,95,465,98,465,102);
  path('#df8b69',463,134,459,103,458,99,460,97,463,97,464,101);
  poly(ink,455,106,465,105,469,148,465,152);
  poly('#8e455c',456,107,464,106,468,143,465,144);
  line(458,107,466,139,'#e06b63');line(462,107,467,138,'#a45561');
  r(460,116,5,2,'#ffa366');
  poly(ink,460,142,477,142,475,165,462,165);
  poly('#405070',461,142,476,142,474,164,463,164);
  r(460,141,17,2,'#76939c');r(462,144,2,16,'#56718a');r(467,145,1,16,'#74728a');
  for(const x of [449,458]){
   const y=x===449?169:172;
   oval(x,y,4,7,'#301d3d95');oval(x,y-1,4,6,ink);oval(x,y-2,3,5,'#c49887');
   oval(x,y-4,3,3,'#783d5a');r(x-2,y-1,5,2,'#bc625f');r(x-2,y-3,4,1,'#ef9b78');
  }
 }
 function desk(g,s){
  const {r,p,line,poly,oval,wire,bevel,glow,rand}=g;
  oval(241,160,79,10,'#3c213f5d');
  poly('#24183788',181,138,294,138,313,163,180,163);
  // 桌后排插与垂下来的几根机箱线。
  r(188,134,102,9,'#62334d');r(192,142,21,6,'#463056');r(193,143,18,3,'#b88f86');
  for(let x=194;x<211;x+=5)r(x,143,2,2,ink);
  for(let i=0;i<4;i++)wire(193+5*i,145,280,135+i,12+i*2,'#2b1c36');
  wire(188,128,198,145,11,ink);wire(200,126,226,130,19,ink);
  for(const x of [177,296]){
   r(x,132,8,32,ink);bevel(x+1,136,6,26,'#733650','#ba6756','#45253f');
   r(x+2,161,4,1,'#b15951');
  }
  // 浅米色卧式时代的立式机箱，前面板有光驱、软驱和电源灯。
  r(268,132,24,32,ink);bevel(269,134,20,28,'#a4777b','#e2ad8b','#63405b');
  r(289,137,2,24,'#664058');r(271,137,16,7,'#593550');
  bevel(271,137,16,4,'#b78782','#f1b691','#7b4d66');r(272,138,11,1,'#50324b');
  r(273,142,12,1,ink);p(285,139,'#afdf80');
  r(271,146,16,1,'#7b505e');r(272,149,3,3,'#526292');p(273,149,'#abe9ff');
  oval(283,150,2,2,'#6d4154');oval(283,149,1,1,'#e6a772');p(283,149,'#ceef98');
  for(let j=0;j<3;j++)r(272,155+j*2,14,1,'#774760');
  // 桌沿、透视台面、鼠标垫。
  poly(ink,181,109,297,109,306,131,306,137,171,137,171,131);
  poly('#b96955',182,110,296,110,304,132,173,132);
  poly('#dc835c',183,112,295,112,302,131,174,131);
  for(let i=0;i<56;i++)r(183+rand(102),113+rand(18),3+rand(12),1,i%2?'#b64b4b65':'#fcc07873');
  bevel(173,131,132,5,'#9f5151','#ffbc79','#69304a');r(177,136,124,3,'#73374b');
  r(184,139,112,1,ink);
  poly('#5f4569',241,122,263,122,265,131,241,131);
  poly('#7c617f',242,122,262,122,264,130,242,130);
  wire(235,117,252,122,2,'#44334a');oval(253,126,4,4,'#442747');
  oval(253,125,3,3,'#e9b893');r(252,122,1,3,'#745069');p(254,124,'#fff6c8');
  // 小音箱和装笔的搪瓷杯。
  for(const x of [180,245]){
   r(x,105,11,17,ink);bevel(x+1,106,9,15,'#c18e7e','#ffcd99','#845165');
   oval(x+5,113,4,5,'#54425f');oval(x+5,113,2,3,'#303455');p(x+5,111,'#8a82ab');
   r(x+3,119,5,1,'#966068');
  }
  for(let i=0;i<4;i++)line(289+i,119,285+i*4,102+i*2,['#615985','#b94e56','#357d80','#844d5a'][i],2);
  r(285,113,13,12,ink);bevel(286,114,11,10,'#eea573','#ffdea0','#8c4050');
  r(286,115,10,2,'#ab4552');r(288,119,5,1,'#d46756');p(290,120,'#b6434e');
  // 台灯玻璃罩。灯光在屏幕前分两层，避免把显示器洗白。
  if(s.lamp){
   glow(278,103,51,'#ffa64c95',.87);
   poly('#ffda634a',266,92,288,92,302,126,247,126);
   glow(273,119,35,'#ffe98eab',.37);
  }
  oval(279,119,11,4,ink);oval(279,118,10,3,'#446069');oval(279,117,7,2,'#72a582');
  r(277,114,4,3,'#6ba184');p(285,118,'#ffbf77');
  line(278,115,289,100,ink,3);line(289,100,280,85,ink,3);
  line(279,115,290,100,'#e89b61');line(290,100,281,85,'#ffd78b');
  oval(290,101,3,3,ink);oval(290,101,2,2,'#c37755');p(290,100,'#ffe199');
  oval(277,87,10,8,ink);oval(277,87,9,7,'#288478');
  r(274,77,7,4,ink);r(275,77,5,3,'#db8552');
  poly(ink,267,86,287,86,291,93,264,93);
  poly('#31736a',269,84,285,84,289,91,266,91);
  poly('#55a980',270,83,276,81,273,90,267,90);r(270,85,3,1,'#c0d58f');
  oval(277,92,13,2,'#5c3748');oval(277,92,12,1,s.lamp?'#fff2a1':'#b77c60');
  r(286,93,1,7,'#754b46');r(285,99,3,3,'#dc8347');
  if(s.lamp){
   oval(277,93,5,2,'#fffbd5');glow(277,96,15,'#ffdb6992');
   r(268,91,19,1,'#ffe693');r(271,92,12,1,'#ffffdb');r(269,87,3,1,'#c6e4a5');
  }
  crt(g,s);
  // 斜边键盘，一颗空格键磨掉了字。
  poly(ink,194,123,237,123,240,131,192,131);
  poly('#c9a4a1',195,124,236,124,238,130,193,130);
  for(let y=124;y<130;y+=2)for(let x=196;x<236;x+=3){
   r(x,y,2,2,'#80566e');r(x,y,2,1,y===124?'#bca4af':'#fbe2b7');
  }
  r(206,128,13,1,'#fff5cd');r(230,126,4,1,'#ffe18d');r(226,124,1,5,'#9d7c92');
  mug(g,264,126);
  chair(g);
 }
 function crt(g,s){
  const {r,p,line,poly,oval,bevel,band,glow}=g;
  oval(218,120,28,4,'#562f4980');r(201,114,34,8,ink);bevel(202,116,32,5,'#af8281','#ffe4ae','#7c5265');
  poly(ink,190,82,197,73,239,73,245,81,245,116,241,119,190,119);
  poly('#b78c89',191,82,198,74,238,74,244,82);
  poly('#ecc59f',192,81,198,74,236,74,241,81);
  for(let x=203;x<228;x+=3)line(x,75,x-1,77,'#996978');
  r(190,81,54,36,ink);bevel(191,80,52,37,'#e4b592','#fff5c6','#83576b');
  r(192,81,48,34,'#f4d3a7');r(192,81,1,31,'#ffeed0');
  r(193,83,47,29,'#9c7480');r(194,84,45,27,'#4c405c');
  r(195,85,43,25,'#22334f');r(196,86,41,23,'#122644');
  // 旧桌面上的海湾、两列图标和蓝色标题栏。
  band(197,87,39,21,'#2e73ad','#64d7e9','#fee3a6');
  poly('#3c86a3',197,104,201,101,207,99,211,101,222,96,230,99,235,94,235,107,197,107);
  poly('#256688',197,103,207,104,223,99,231,102,235,100,235,107,197,107);
  r(197,106,39,2,'#62abd8');r(197,106,6,2,'#75d793');r(205,106,13,1,'#a0e6f2');
  for(let y=88;y<105;y+=5){
   r(199,y,3,3,'#336c88');r(199,y,2,2,y===93?'#ffe184':'#e1ffff');r(198,y+3,4,1,'#9df8ff');
  }
  bevel(207,90,23,14,'#bee8e8','#fffce0','#3a6e9e');r(208,91,21,2,'#4658b6');
  r(209,91,8,1,'#9eddff');p(227,91,'#ffceb6');r(209,94,19,1,'#80c3d9');
  for(let i=0;i<3;i++){
   r(210,96+i*2,2,1,'#5596c5');r(213,96+i*2,11-i*2,1,'#819cbb');
  }
  if(s.mail){
   r(215,95,12,8,'#453660');r(216,96,10,6,'#fff6b1');
   line(216,96,221,100,'#d2785e');line(225,96,221,100,'#d2785e');
   r(220,99,2,2,'#ee5c54');r(225,94,3,3,'#fb5f4b');p(226,95,'#ffed95');
  }
  poly('#ffffff22',197,87,212,87,201,104,197,104);
  for(let y=88;y<108;y+=2)r(197,y,39,1,'#3366b020');
  r(195,113,7,1,'#8a6370');r(212,113,9,1,'#ad827d');
  r(228,112,4,2,'#956c75');r(235,112,4,3,'#85596c');r(236,112,2,2,'#93f398');
  glow(214,98,35,s.phase==='morning'?'#7ed9fa34':'#52eaff5c',.87);
  glow(208,127,32,'#78deff36',.6);
  // 贴在机壳边角的小黄便签。
  poly('#885060',234,105,244,104,245,112,235,114);
  poly('#ffe281',233,104,243,103,244,111,234,113);
  line(235,106,241,105,'#d7765a');line(236,108,240,107,'#d7765a');p(237,110,'#ba664c');
 }
 function mug(g,x,y){
  const {r,oval}=g;
  oval(x,y,7,2,'#592a45a0');r(x+3,y-8,5,6,ink);r(x+4,y-7,3,4,'#f8dfa6');r(x+4,y-6,2,2,'#bc6f56');
  r(x-5,y-9,10,9,ink);r(x-4,y-8,8,7,'#ffdda5');r(x-4,y-6,1,5,'#fff1b9');
  oval(x,y-8,5,2,'#ebe0ad');oval(x,y-8,4,1,'#713447');
  r(x+2,y-5,2,4,'#d18a6d');r(x-3,y-4,4,2,'#c55b54');
 }
 function chair(g){
  const {r,p,line,poly,bevel,oval}=g;
  oval(251,177,21,6,'#22183882');
  r(249,151,6,23,ink);r(250,153,3,18,'#654258');r(250,166,2,5,'#bb7969');
  for(const [x,y] of [[236,174],[247,179],[265,178],[259,171]]){
   line(250,170,x,y-1,ink,3);line(250,170,x,y-1,'#805067');
   oval(x+1,y,2,2,ink);p(x+2,y,'#8a6478');
  }
  poly(ink,238,144,257,144,266,154,265,160,235,160,233,155);
  poly('#803c57',239,145,256,145,265,154,263,158,236,158,234,154);
  poly('#ca6359',239,145,256,145,263,154,236,154);
  r(236,154,27,1,'#ffc07a');r(242,156,16,1,'#ac4c54');
  for(const x of [238,260]){
   r(x,139,4,19,ink);r(x+1,142,1,13,'#c07969');
  }
  r(236,132,29,15,ink);r(238,131,25,17,ink);
  bevel(237,133,27,13,'#a84950','#f69461','#58283e');
  r(239,132,23,13,'#b65355');r(241,132,19,1,'#f89c6b');
  r(240,135,20,8,'#8c3f50');r(241,135,19,7,'#a74e50');r(246,137,9,1,'#e17659');
  // 搭在椅背上的针织外套。
  poly(ink,253,131,262,131,266,135,265,157,257,154,253,145);
  poly('#49637a',254,132,261,132,265,135,264,155,258,153,254,146);
  poly('#609297',255,132,260,132,258,141,261,152,258,150);
  line(261,134,262,150,'#36405d');r(255,132,6,1,'#a1b8aa');r(260,152,4,1,'#79988d');
 }
 function garland(g,s){
  const {r,p,line,wire,oval,glow}=g;
  for(const [x,y,X,Y,d] of [[0,5,96,6,16],[96,6,266,5,15],[266,5,375,10,19],[375,10,479,2,14]]){
   const point=wire(x,y,X,Y,d,ink);
   for(let i=x+11,k=0;i<X-4;i+=17,k++){
    const a=point(i),b=a+4+(k%3);
    line(i,a,i,b,'#362243');
    const gold=k%3!==1,on=s.phase!=='morning';
    r(i-1,b-2,3,2,'#54354c');oval(i,b+1,2,2,gold?'#dd7859':'#9993c7');
    oval(i,b+1,1,2,on?(gold?'#ffd97e':'#b7ecff'):'#c99797');
    if(on){
     glow(i,b+1,12,gold?'#ffac4487':'#66c8fc66');
     glow(i,b+1,5,gold?'#ffce7788':'#81e6fe80');p(i,b,'#fffbd3');
    }
   }
  }
 }
 function bed(g){
  const {r,p,line,path,poly,oval,bevel}=g;
  poly('#1916329e',0,207,108,211,128,260,118,270,0,270);
  r(0,187,58,68,ink);bevel(2,190,55,57,'#673750','#a96062','#3d2241');
  r(4,194,49,28,'#452d4d');r(5,195,47,26,'#764050');
  for(let x=8;x<50;x+=8)r(x,194,2,22,'#8c4954');
  oval(52,189,5,5,'#3a233f');oval(51,187,4,4,'#b3615e');oval(51,186,3,2,'#ec916a');
  poly(ink,0,205,86,205,118,245,115,270,0,270);
  // 阴面床单与堆起的枕头。
  poly('#8e7599',0,207,84,207,113,244,92,259,0,259);
  poly('#b396ad',0,206,77,206,102,240,0,240);
  poly('#594367',0,208,32,194,51,205,45,221,20,231,0,225);
  poly('#d0979e',0,207,30,193,49,205,42,221,18,228,0,222);
  poly('#f5c19e',0,207,28,193,35,199,46,205,39,214,14,222,0,219);
  poly('#da9f95',8,205,26,198,27,204,43,207,35,212,19,216);
  path('#ffe0b5',0,207,27,194,38,202,45,204);
  path('#b97486',12,217,25,212,31,213);path('#af7483',29,196,27,201,34,203);
  // 拼花被角垂到床侧，每片由同一组斜纹接起来。
  poly('#28203f',0,232,36,210,90,207,115,236,118,270,0,270);
  poly('#3a3b61',0,234,40,211,88,208,113,236,116,270,0,270);
  poly('#59598a',0,234,42,212,87,209,111,236,104,246,0,253);
  poly('#65669a',1,235,43,213,83,210,98,234,79,242,1,248);
  for(let i=0;i<5;i++){
   const x=5+i*22;
   path('#a98aa093',x,233-i*4,x+4,242-i,x+2,251,x+6,268);
   path('#30274f91',x+2,233-i*4,x+6,242-i,x+5,251,x+9,268);
  }
  path('#b58a99',0,245,45,241,83,235,104,226);path('#af8193',0,247,45,243,83,237,106,228);
  for(const [x,y] of [[10,238],[33,230],[57,226],[86,231],[96,247],[76,254],[26,255],[51,249],[106,261]]){
   r(x-2,y,5,1,'#b79799');r(x,y-2,1,5,'#ce9f95');p(x,y,'#ffd48e');p(x+3,y+2,'#deac89');
  }
  poly('#34284d',0,228,29,212,45,208,90,206,94,211,77,216,48,216,8,238,0,241);
  poly('#ca9298',0,227,29,211,45,208,90,206,93,210,76,215,47,215,7,236,0,239);
  path('#ffd4a5',0,227,30,211,46,208,89,206);
  path('#ab728a',0,234,26,219,53,212,76,213,91,209);
  // 床尾木框。
  poly('#241834',0,265,86,253,115,235,119,235,119,270,0,270);
  poly('#613550',0,266,87,254,116,237,116,270,0,270);
  path('#bb6661',1,266,85,254,116,237);
  oval(115,237,4,5,ink);oval(115,236,3,4,'#8a4857');r(113,233,3,1,'#eba572');
 }
 function cat(g,t){
  const {r,p,line,path,poly,oval}=g,breath=round(Math.sin(t*2.1)*.65);
  const rust='#bd5e47',cream='#ffe2ae';
  oval(72,225,20,5,'#34223d91');
  const y=218+breath;
  oval(75,y,14,8,ink);oval(75,y,13,7,'#dd8d63');
  oval(76,y-1,12,6,cream);oval(80,y-2,8,5,rust);oval(85,y,3,4,'#613954');
  oval(67,y-3,5,3,'#5c4255');
  // 尾巴贴在被面，末梢偶尔抬一下。
  const end=225+round(Math.sin(t*1.8)*1.5);
  for(const [col,w] of [[ink,5],[rust,3]]){
   const offset=w===5?0:1;
   line(84+offset,217+offset,85+offset,222+offset,col,w);
   line(85+offset,222+offset,78+offset,225+offset,col,w);
   line(78+offset,225+offset,68+offset,end+offset,col,w);
  }
  r(69,end+1,4,3,cream);r(79,226,2,2,'#683b4e');
  poly(ink,53,222,52,210,58,214,63,213,69,210,68,222);
  poly('#d57f5d',54,219,53,212,59,216,63,215,68,212,66,221);
  oval(60,220,8,6,ink);oval(60,220,7,5,cream);
  oval(56,217,3,3,rust);oval(64,217,3,3,'#5e4056');
  r(55,219,3,1,ink);r(62,219,3,1,ink);p(60,221,'#b94d52');
  for(const x of [50,66]){r(x,221,4,1,'#ffcf95');r(x,223,4,1,'#f6ad7b')}
  oval(56,225,4,2,ink);oval(56,225,3,1,cream);p(55,226,'#d18a6c');
  oval(64,225,4,2,ink);oval(64,225,3,1,cream);p(65,226,'#d18a6c');
 }

 // 画心按原比例落在硬纸衬上。小像素画保留硬边，大片缩成小照时合并相邻像素。
 function print(g,src,x,y,w,h){
  const {c,r}=g,scale=Math.min(w/src.width,h/src.height);
  const a=Math.max(1,round(src.width*scale)),b=Math.max(1,round(src.height*scale));
  const u=x+round((w-a)/2),v=y+round((h-b)/2);
  r(x,y,w,h,'#ffebc3');r(u-1,v-1,a+2,b+2,'#79474a');r(u,v,a,b,'#fff9dd');
  c.save();c.imageSmoothingEnabled=scale<.65;
  if(c.imageSmoothingEnabled)c.imageSmoothingQuality='low';
  c.drawImage(src,u,v,a,b);c.restore()
 }
 function hangingPrints(g,art){
  const {r,p,line,bevel,oval}=g;
  if(art?.Book){
   // 两只铜钩扣住书架顶板，取下后露出原来的相机和样本册。
   r(21,39,66,43,'#21163692');r(18,36,66,43,ink);
   bevel(19,37,64,41,'#934451','#ffbf73','#642e45');
   r(21,39,60,37,'#532a43');r(22,40,58,35,'#ffc881');
   print(g,art.Book,23,41,56,33);
   for(const x of [24,74]){
    r(x,33,5,6,ink);r(x+1,34,3,4,'#cd7850');p(x+1,34,'#ffe297');
    line(x+1,35,x+3,35,'#ffbe78');p(x+2,37,'#743947');
    r(x-3,75,8,1,'#d87c55')
   }
   r(45,75,12,2,'#642e45');r(46,75,10,1,'#ffcb77');p(47,76,'#ce8354');p(54,76,'#ce8354')
  }
  if(art?.Pane){
   // 细绳从窗钩垂下，留出右扇窗的万花筒、风铃和月亮。
   for(const x of [114,145]){
    r(x,14,1,16,ink);r(x+1,14,1,16,'#ffd591');oval(x,16,2,1,'#ac6957')
   }
   r(108,30,49,34,'#24193d66');r(106,28,49,34,ink);
   r(107,29,47,32,'#ffedd2');print(g,art.Pane,110,32,41,25);
   r(139,59,9,1,'#b77c78');p(150,59,'#df6863');
   for(const x of [114,145]){
    r(x-2,24,5,8,ink);r(x-1,25,3,6,'#cd6460');r(x-1,25,1,4,'#ffc579');p(x,27,'#fff0c6')
   }
  }
 }
 function tablePrint(g,src){
  const {r,p,line,oval,bevel}=g;
  // 画心高 24 格，正好保住画板上的每一针。上沿在可走区域的人物脚边以下。
  oval(393,239,17,4,'#4d223dac');
  for(const x of [382,400]){
   line(x,238,x+1,232,ink,4);line(x+1,238,x+2,233,'#eb955c',2)
  }
  r(375,207,44,31,'#371c39aa');r(373,205,44,32,ink);
  bevel(374,206,42,30,'#397577','#a7d1af','#274255');
  print(g,src,377,209,36,24);
  for(const x of [375,414])for(const y of [207,234])p(x,y,'#ffe886')
 }
 function loveseat(g,s){
  const {r,p,line,poly,path,oval,bevel}=g;
  oval(433,253,72,18,'#2016318c');
  poly(ink,393,204,402,191,457,188,480,205,480,270,391,270,379,236);
  poly('#763857',395,205,403,193,457,190,480,207,480,270,394,270,381,236);
  poly('#aa4f61',397,205,404,193,458,192,477,206,460,231,404,236);
  poly('#c96465',402,204,405,194,454,193,463,200,448,220,405,224);
  path('#eb916e',398,202,405,193,455,192,465,197);
  for(const x of [412,428,445]){
   line(x,198,x-4,219,'#a34b5c');r(x-1,207,3,2,'#8a3f54');p(x,209,'#f99471');
  }
  poly('#4e2a48',398,222,450,220,477,241,409,255,381,241);
  poly('#a04d5f',399,224,450,222,469,239,409,251,383,241);
  poly('#d16a65',400,224,448,223,462,236,411,246,385,240);
  path('#ffa477',386,241,411,247,462,237);
  // 靠枕和从扶手滑下的条纹披毯。
  poly('#5e3046',425,221,436,198,459,204,451,226);
  poly('#548080',427,220,437,199,457,205,450,225);
  poly('#72a38b',432,217,438,200,456,205,448,222);
  path('#afc290',434,215,443,205,452,212,444,219,434,215);
  path('#d5ce8a',439,212,444,208,448,212,444,216,439,212);
  oval(466,223,13,11,ink);oval(466,222,12,10,'#934453');oval(465,219,10,5,'#d16b60');
  poly('#382345',447,229,460,216,480,216,480,270,441,270);
  poly('#49466a',448,230,459,217,480,217,480,270,443,270);
  for(let i=0;i<4;i++){
   const x=445+i*8;
   path('#ae7780',x+14,218,x+3,231,x+1,247,x+6,269);
   path('#da9b79',x+16,218,x+5,231,x+3,247,x+8,269);
  }
  oval(391,228,10,11,ink);oval(391,227,9,10,'#9a4759');oval(391,223,8,5,'#da7768');
  // 圆边桌、压着旧信件的翻盖手机。
  for(const x of [374,404]){
   r(x,237,5,24,ink);r(x+1,238,2,21,'#804056');
  }
  oval(392,240,25,10,ink);oval(392,237,25,10,'#793e53');oval(392,235,25,10,'#cb715e');
  oval(392,235,23,9,'#a95755');
  poly('#683248',378,234,400,228,409,236,390,243);
  poly('#ecaf84',378,233,400,227,409,235,390,241);
  path('#a25a56',378,233,396,235,400,227);r(394,233,3,2,'#c05658');
  r(385,225,10,13,ink);bevel(386,225,8,12,'#706281','#cf8f8e','#49405d');
  bevel(387,226,6,5,'#59869a','#353759','#994f60');r(388,227,4,1,'#81d8c3');
  for(let i=0;i<3;i++)r(387,232+i*2,6,1,'#c69f96');
  if(s.art?.Table)tablePrint(g,s.art.Table)
 }
 // 一张折过两次的旧船票。七个小孔朝屋里，右边给小蟹留出伸钳子的地方。
 function paperFerry(g,lit){
  const {r,p,oval,poly,glow,path}=g;
  oval(140,110,9,1,'#30204390');
  if(lit)glow(140,106,13,'#ffb53b8c');
  poly(ink,131,102,136,104,140,99,144,104,149,102,146,110,134,110);
  poly('#ffd3a1',136,105,140,100,144,105);
  poly(lit?'#ffec84':'#cd605f',140,100,144,105,140,105);
  poly('#cf5c57',132,103,140,105,148,103,146,109,134,109);
  poly('#f2a37a',132,103,145,108,134,109);
  path('#fff2bf',132,103,140,106,148,103);
  r(134,108,13,1,'#d0604f');r(135,109,11,1,'#ffe0a7');
  for(let x=134;x<=146;x+=2)p(x,x===146?106:107,lit?'#ffffa3':'#762846');
  if(lit)r(136,110,9,1,'#ffc86b');
 }
 function crab(g,t){
  const {r,p,oval,line}=g;
  const a=round(Math.sin(t*2.7)),b=round(Math.sin(t*2.7+.7));
  oval(160,110,11,2,'#3e234b96');
  for(const sign of [-1,1]){
   const y=sign<0?a:b,x=160+sign*8;
   for(let i=0;i<3;i++)line(160+sign*(3+i),107,160+sign*(4+i*2),110-i,ink,2);
   r(x-2,100+y,6,6,ink);r(x-1,101+y,4,4,'#f36a56');r(x,100+y,1,2,ink);p(x-1,102+y,'#ffc570');
   line(x,104+y,160+sign*5,106,ink,2);p(x,105+y,'#fc7052');
  }
  oval(160,106,7,4,ink);oval(160,106,6,3,'#f46850');oval(160,105,5,2,'#ff9356');
  for(const x of [156,162]){r(x,100,4,5,ink);r(x+1,101,2,3,'#fff6d0');p(x+1,103,ink)}
  r(159,106,3,1,ink);p(155,106,'#ffd687');p(165,106,'#ffd687');
 }
 function scenery(g,s){
  const {r,p,oval,poly,glow,band,line,wire}=g;
  shell(g,s);floor(g,s);
  windowFrame(g,s);
  plant(g,127,110,10);
  // 窗台上留下几本翻过的杂志。
  pile(g,225,110,17,2);
  pinboard(g,s);entry(g,s);dresser(g,s);
  shelf(g);radio(g);desk(g,s);
  garland(g,s);
  hangingPrints(g,s.art);
  if(s.art?.boat)paperFerry(g,s.art.boat==='lit');
  // 窗下垂落的插头线与墙角的盆栽。
  r(144,125,11,8,ink);r(145,126,9,6,'#c58674');r(147,128,2,2,ink);r(151,128,2,2,ink);
  wire(131,126,147,129,16,ink);wire(151,129,181,130,21,ink);
  oval(33,197,27,8,'#241a37a5');
  plant(g,32,195,35);
  // 两侧墙边的阴影和窗后的散射光。
  glow(173,137,81,s.phase==='morning'?'#ffdc8933':'#a197ed22');
  if(s.phase==='night'){
   band(0,0,480,270,'#0e15411a','#2117510b','#14154848');
   glow(209,104,55,'#58e5ff25');
   glow(131,133,73,'#779dfa26');
   glow(116,183,74,'#5c76e53b',.72);
   glow(328,180,75,'#56348222');
   glow(14,170,105,'#14144a65');glow(481,170,85,'#1518406e');
  }
  if(s.phase==='morning')band(0,0,480,270,'#c3f4ff24','#ffe69222','#ffc77e20');
  if(s.lamp)glow(275,105,87,'#ffb04817');
  glow(-18,228,114,'#151431aa');glow(493,208,107,'#151431bb');
  glow(8,16,87,'#23163665');glow(473,11,105,'#1514316d');
 }
 function foreground(g,s){
  const {r,p,line,poly,glow,band,rand}=g;
  bed(g);loveseat(g,s);
  // 画框下边靠近镜头的木台和枝叶只在人物之后出现。
  poly('#17142f',74,270,88,262,157,257,176,270);
  poly('#60334e',81,270,91,263,156,258,169,270);
  pile(g,114,270,25,3);plant(g,102,266,16);
  for(const flip of [false,true]){
   g.c.save();if(flip){g.c.translate(480,0);g.c.scale(-1,1)}
   for(let i=0;i<16;i++){
    const x=rand(58),y=245+rand(25);
    line(16,270,x,y,'#201b39');
    leaf(g,x,y,rand(36)-18,-4-rand(24),['#211b40','#303356','#3c4d65']);
   }
   for(let x=0;x<24;x+=5)vine(g,x,-5,22+rand(58),rand(20));
   g.c.restore();
  }
  band(0,232,480,38,'#22163a00','#21173542','#17112d9a');
  for(const x of [0,480])glow(x,261,115,'#161331aa');
  if(s.phase==='night')band(0,225,480,45,'#15155300','#17144742');
 }
 function movement(g,s){
  const {r,p,line,path,glow,star}=g,t=s.still?0:s.t||0;
  if(s.pet)crab(g,t);
  // 倒影独立漂移，保留玻璃边框与驳船上的固定高光。
  for(let i=0;i<18;i++){
   const y=83+i%6*3+Math.floor(i/6),x=round(135+((i*19)%38)+Math.sin(t*1.7+i*1.3)*2);
   if(y>=87&&y<=94&&x<159)continue;
   const w=1+round((1+Math.sin(t*1.2+i))*(i%3+1));
   r(x,y,w,1,i%3?'#f2cd9d87':'#a5c5ff9b');
  }
  if(s.phase!=='morning'){
   const x=s.phase==='night'?212:167;
   if(Math.sin(t*3)>.34)star(x,s.phase==='night'?27:33,'#fff7bd',2);
   p(130,71,'#fff69b');
   for(const [i,j] of [[45,26],[141,25],[294,27],[362,23],[420,24]]){
    if(Math.sin(t*2+i)>.08)glow(i,j,10,'#ffc96738');
   }
   for(const [i,j] of [[136,72],[144,70],[156,77],[173,72],[193,69],[219,66]]){
    if(Math.sin(.9*t+i)>.6){r(i,j,2,1,'#ffdd84');glow(i,j,4,'#ff9f5266')}
   }
  }
  // 热气、显示器指示灯、机箱读盘和窗边的浮尘。
  for(let i=0;i<2;i++){
   let X,Y;
   for(let n=0;n<7;n++){
    const x=round(262+i*4+Math.sin(t*2.3+n*.8+i)),y=round(115-n-(t*4+i)%3);
    if(n)line(X,Y,x,y,n>4?'#fff3bd54':'#fff5cb9e');X=x;Y=y;
   }
  }
  if(Math.sin(t*4)>.6)r(281,145,3,1,'#f6b36b');
  if(s.mail&&Math.sin(t*3)>0)glow(226,95,6,'#ffdc6080');
  for(let i=0;i<32;i++){
   const a=i*1.7+t*.37,x=round(86+((i*127)%232)+Math.cos(a)*4);
   const y=round(43+((i*59+t*2.4)%143)+Math.sin(a)*3);
   if(Math.sin(a*3)>.38)p(x,y,i%3?'#ffeda677':'#fff6bc9e');
  }
 }
 // 缓存只存当前房间的两层，换时段、改墙纸、添摆件才需要重画木纹与城市。
 let cacheKey='',mounted,back,front;
 function layer(draw,s){
  const frame=document.createElement('canvas');frame.width=480;frame.height=270;
  draw(pen(frame.getContext('2d')),s);
  return frame;
 }
 world.roomPaint=function(c,env={}){
  const s={phase:'dusk',wall:'sky',lamp:true,prints:[],level:0,...env};
  // 独立画室可传入指定的一组底片；游戏内取和复原相册相同的依据。
  s.evidence=env.evidence||(typeof S!=='undefined'&&world.pierEvidence?.(env.level))||
   Array.from({length:7},(_,i)=>i<=s.level);
  s.art=world.atticFrames?.(s);
  const key=JSON.stringify([s.phase,s.wall,s.lamp,s.evidence,s.side,s.prints,s.mail,s.prints?.includes('kal')&&s.tasks?.kal?.kept]);
  if(cacheKey!==key||mounted!==s.art){
   back=layer(scenery,s);front=layer(foreground,s);cacheKey=key;mounted=s.art;
  }
  c.save();
  if(s.layer==='front'){
   c.drawImage(front,0,0);cat(pen(c),s.still?0:s.t||0);
  }else{
   c.drawImage(back,0,0);movement(pen(c),s);
  }
  c.restore();
 };
})();
