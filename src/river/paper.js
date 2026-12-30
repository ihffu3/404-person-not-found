'use strict';
// 西门早市、晚报印刷间和夜班编辑室。只读现场状态，结局演出可按秒定位。
(()=>{
 const W=window.QCWorld ||= {},scenes=W.scenery ||= {};
 const {round,sin,cos,min,max,PI}=Math;
 const ink='#232040',dark='#332643',red='#b33e41',paper='#fff0bb',gold='#ffbf63',sky='#8ee3dc';
 const kiosk={
  spawn:[233,207],walk:[22,155,456,247],
  blocks:[[22,155,111,170],[118,155,167,163],[258,155,338,161],[344,155,395,170],
   [22,199,95,247],[96,220,123,247],[377,219,456,247],[417,192,456,218]],
  spots:{ped:[75,211],bkf:[73,119],wed:[147,128],paper:[220,94],vendor:[297,120],typo:[369,121],exit:[433,113]},
  approach:{ped:[76,191],bkf:[73,177],wed:[147,170],paper:[220,166],vendor:[297,169],typo:[369,176],exit:[433,163]}
 };
 const press={
  spawn:[230,201],walk:[22,151,457,249],
  blocks:[[22,151,106,165],[155,151,256,166],[280,151,315,158],[334,151,398,157],
   [22,208,123,249],[371,207,457,249],[345,230,370,249]],
  spots:{type:[62,128],set:[208,125],copies:[127,83],source:[371,93],master:[296,132],exit:[431,116]},
  approach:{type:[62,172],set:[208,173],copies:[127,158],source:[371,164],master:[296,165],exit:[431,158]}
 };
 const editor={
  spawn:[225,201],walk:[22,149,457,247],
  blocks:[[22,149,51,161],[104,149,175,166],[189,149,254,171],[264,149,317,160],
   [337,149,386,162],[22,206,132,247],[355,215,457,247]],
  spots:{layout:[216,132],mail:[295,132],desk:[145,109],phone:[364,128],window:[78,75],exit:[434,111]},
  approach:{layout:[216,178],mail:[295,167],desk:[145,172],phone:[364,169],window:[78,154],exit:[434,156]}
 };
 const clamp=t=>max(0,min(t,1)),progress=(t,a,b)=>clamp((t-a)/(b-a));
 const mix=(a,b,t)=>round(a+(b-a)*t);
 const correction=s=>s.ending==='cs'||s.ending==='ch';
 const withdrawn=s=>s.ending==='xs'||s.ending==='xh';
 const closing=s=>s.finale&&s.ending==='cs';

 // 招牌、报头和铅字用本机中文字形生成硬边像素，避免小号字二次插值。
 const glyphs=new Map();
 function textTile(c,text,x,y,size,color){
  const key=[text,size,color].join('|');
  let tile=glyphs.get(key);
  if(!tile){
   tile=W.paperCanvas((text.length+1)*size,size+5);
   const q=tile.getContext('2d');
   q.font=size+'px SimSun,"Microsoft YaHei",serif';
   q.textBaseline='middle';q.textAlign='center';q.fillStyle=color;
   q.fillText(text,round(tile.width/2),round(tile.height/2));
   const image=q.getImageData(0,0,tile.width,tile.height);
   for(let i=3;i<image.data.length;i+=4)image.data[i]=image.data[i]>93?255:0;
   q.putImageData(image,0,0);glyphs.set(key,tile);
  }
  c.drawImage(tile,round(x-tile.width/2),round(y-tile.height/2));
 }
 function art(c,seed=43){
  const g=W.ink(c,seed);
  g.word=(...args)=>textTile(c,...args);
  g.band=(x,y,w,h,...colors)=>g.r(x,y,w,h,g.grad(y,h,...colors));
  g.light=(x,y,size,stretch,col)=>{
   c.save();c.translate(round(x),round(y));c.scale(1,stretch);
   g.glow(0,0,size,col);c.restore();
  };
  g.arc=(x,y,rx,ry,col)=>{
   const count=round(max(rx,ry)*7);
   for(let j=0;j<count;j++){
    const a=j*2*PI/count;g.p(x+rx*cos(a),y+ry*sin(a),col);
   }
  };
  g.wire=(x,y,u,v,d,col)=>{
   const h=a=>{const q=(a-x)/(u-x);return round(y+(v-y)*q+4*d*q*(1-q))};
   for(let a=x;a<u;a++)g.line(a,h(a),a+1,h(a+1),col);
   return h;
  };
  g.shadow=(x,y,w,h)=>{g.oval(x,y,w,h,'#1c143e50');g.oval(x,y,w-4,max(1,h-2),'#21153750')};
  return g;
 }
 function sheet(paint,e,seed){
  const canvas=W.paperCanvas();
  paint(art(canvas.getContext('2d'),seed),e);
  return canvas;
 }
 function scene(id,layout,base,front,animate){
  let current,backLayer,frontLayer;
  const paint=(c,opt={})=>{
   const s={...opt,done:opt.done||{},flags:opt.flags||{},tasks:opt.tasks||{}};
   const cinematic=closing(s);
   s.t=cinematic?(s.still?12:max(0,min(12,s.t||0))):s.still?0:s.t||0;
   const key=[s.phase,s.ending,!!cinematic,s.people!==false,s.level>=3,!!s.flags.got_leadType,!!s.borrowed,!!s.flags.lentType,!!s.done.bkf,!!s.done.wed,
    !!s.done.ped,s.done.ped?s.tasks.ped?.gift:-1,s.done.bkf?s.tasks.bkf?.planted?.[0]:0,s.done.wed?s.tasks.wed?.gift:0,
    ...Object.keys(layout.spots).map(k=>!!s.flags[id+'_'+k])].join('|');
   if(key!==current){
    backLayer=sheet(base,s,1708);frontLayer=sheet(front,s,815);current=key;
   }
   c.save();c.imageSmoothingEnabled=false;
   if(s.layer==='front')c.drawImage(frontLayer,0,0);
   else{c.drawImage(backLayer,0,0);animate(art(c),s)}
   c.restore();
  };
  return {layout,paint};
 }
 function actor(g,x,y,look,dir='down',t=0,walking=false,phase='morning'){
  W.actor(g.c,round(x),round(y),{look,dir,t,walking,phase,still:!walking});
 }
 function paperStack(g,x,y,w,n,cord=false){
  const {r,p,line,poly,rand,pick}=g;
  for(let i=0;i<n;i++){
   const a=x+rand(3),b=y-3*i-3;
   r(a,b,w,4,ink);r(a+1,b+1,w-2,2,pick(['#e6be88','#fada9f','#b89082']));
   r(a+3,b+1,w-6,1,'#fff1b2');p(a+4,b+2,'#875666');
  }
  const b=y-3*n;
  poly('#ffe4a7',x+1,b+1,x+5,b-4,x+w-1,b-4,x+w,b+1);
  r(x+6,b-3,w-9,1,'#bd6a54');r(x+4,b-1,w-7,1,'#937071');
  if(cord){
   for(const d of [5,w-7]){
    line(x+d,b,x+d+2,b-4,'#745161');r(x+d,b,2,3*n,'#885865');r(x+d,b,1,3*n,gold);
   }
  }
 }
 function paperPage(g,x,y,w,h,heading,aged=false){
  const {r,p,rand}=g;
  r(x+1,y+1,w,h,'#2a213386');r(x,y,w,h,aged?'#ddb67d':'#ffe6aa');
  r(x+2,y+2,w-4,2,heading);r(x+2,y+5,w-4,1,'#ad7863');
  const mid=round(w/2);
  for(let a=x+2;a<x+w-3;a+=mid){
   for(let b=y+7;b<y+h-1;b+=2)r(a,b,max(1,mid-3-rand(3)),1,'#96706d');
  }
  p(x+2,y+h-2,red);
 }
 function tree(g,x,y,size,colors,n=130){
  const {r,p,rand,pick}=g;
  for(let i=0;i<n;i++){
   const a=rand(629)*.01,d=Math.sqrt(rand(101)/100),u=cos(a)*d,v=sin(a)*d;
   const px=round(x+u*size),py=round(y+v*size*.7),k=rand(5)+2;
   const j=max(0,min(colors.length-1,Math.floor((v+1)*1.2+rand(2)*.7)));
   r(px,py,k,2,colors[j]);r(px+1,py-1,max(2,k-2),4,colors[j]);
   if(!rand(4))r(px+1,py-1,2,1,colors[max(0,j-1)]);
   if(!rand(3))p(px+rand(7),py-3,pick(colors));
  }
 }
 function skyline(g,mode,base){
  const {r,p,band,glow,oval,rand,pick,line,poly,wire}=g;
  const day=mode==='morning',night=mode==='night';
  const colors=day?['#3998b7','#6bc9cc','#c3e7c1','#ffcf8d']:
   night?['#0d1a52','#263c98','#7354ad','#eb759c']:['#463777','#925b9c','#fb8c82','#ffdf8c'];
  band(0,0,480,base,...colors);
  const x=day?348:night?94:267,y=day?24:night?31:45;
  glow(x,y,47,day?'#fff79ac4':'#ffb3928f');
  for(let u=-10;u<=10;u++)for(let v=-10;v<=10;v++)
   if(u*u+v*v<=100&&(!night||(u+4)**2+(v+4)**2>88))p(x+u,y+v,'#fffad0');
  for(let i=0;i<134;i++){
   const a=rand(480),b=rand(base*.63);
   if(night)p(a,b,pick(['#ffffde','#8bb9df','#b1a8f1']));
   else r(a,b,rand(18)+1,1,'#fff8c554');
  }
  for(const [a,b,w] of [[58,18,45],[128,31,51],[292,29,39],[404,42,49]]){
   for(let i=0;i<23;i++){
    const d=rand(w*2)-w,h=round((3+rand(13))*(1-Math.abs(d)/w*.55)),px=a+d,py=b+rand(6);
    oval(px,py,h,max(1,round(h*.56)),day?'#fff9d6':night?'#a66fbc':'#ffb286');
    oval(px,py+2,h,max(1,round(h*.55)),day?'#b6e0d6':night?'#64559f':'#cd6d8a');
   }
  }
  for(let i=0;i<2;i++){
   for(let a=-10;a<480;a+=14+rand(17)){
    const b=round(base*.41)+8+rand(24)+i*14,w=17+rand(17),col=day?['#83aeb2','#597f93'][i]:
     night?['#4e478b','#282959'][i]:['#955b86','#593e6c'][i];
    r(a,b,w,base-b,col);r(a+3,b-4,8,4,col);r(a,b,w,1,day?'#ffebae':'#d97692');
    r(a+w-5,b+1,5,base-b-1,'#e89b7c3f');
    if(rand(2)){r(a+4,b-12,1,10,col);r(a,b-10,9,1,col);p(a+4,b-12,'#ffbf70')}
    for(let j=b+4;j<base-4;j+=6)for(let k=a+2;k<a+w-6;k+=5){
     r(k,j,3,3,'#21295d50');
     const lit=rand(4);
     if(lit===0||night&&lit===2)r(k,j+1,3,2,pick([gold,'#fffba2','#ffa07a','#ffdbc3']));
    }
   }
  }
  for(const pole of [70,399]){
   r(pole-1,14,4,base-14,ink);r(pole,15,1,base-15,'#69546d');
   for(let i=0;i<3;i++){
    r(pole-13,18+i*7,28,2,ink);
    for(let a=pole-10;a<=pole+10;a+=5)r(a,15+i*7,2,3,ink);
   }
   r(pole-7,40,8,12,ink);r(pole+4,40,7,13,ink);
   wire(pole-4,51,pole+8,51,8,ink);
  }
  for(let i=0;i<3;i++){
   wire(-5,4+i*6,70,18+i*7,9,ink);wire(70,18+i*7,400,18+i*7,30+4*i,ink);
   wire(400,18+i*7,485,-4+i*5,8,ink);
  }
 }
 function ground(g,y,inside=false){
  const {r,p,line,poly,rand,pick,band,glow}=g;
  const shades=inside?['#764e59','#65506a','#804d56','#875352']:['#e6a579','#deb180','#d99771','#d19b79','#e9b984'];
  r(0,y,480,270-y,inside?'#3c3049':'#976269');
  for(let j=0,b=y;b<270;j++){
   const h=inside?14+j*2:8+j,w=inside?36+j*4:30+j*3;
   for(let a=-(j%2)*round(w/2);a<480;a+=w){
    const dx=round((a-240)*h/560);
    poly(pick(shades),a+1,b,a+w,b,a+w+dx,b+h-1,a+1+dx,b+h-1);
    line(a+2,b,a+w-1,b,inside?'#ffc59156':'#fff0ad8a');
    for(let i=0;i<8;i++)r(a+rand(w-4),b+1+rand(h-3),1+rand(5),1,i%2?'#ffe0a735':'#40224825');
    if(!rand(9))p(a+3,b+3,inside?'#332346':'#75404b');
   }
   b+=h;
  }
  band(0,y,480,270-y,inside?'#241539ae':'#42294952',inside?'#23194333':'#ffdb7023',inside?'#1c12398a':'#58405b5d');
  glow(0,223,135,'#1b1a475a');glow(480,250,139,'#18183666');
 }

 // 公示窗只刊文字，撤下后空出原来的纸位。旧报架始终保留旧刊。
 function notice(g,s){
  const {r,p,poly,panel,line,word,rand}=g;
  panel(175,69,91,67,'#6f4b50','#f8b56d','#392441');
  panel(178,72,85,60,'#a47359','#39263a','#ffcc84');
  for(let i=0;i<200;i++)r(180+rand(78),74+rand(54),1+rand(3),1,i%2?'#70404753':'#f8a6757a');
  for(const [x,y,w,h] of [[181,76,20,26],[183,104,18,22],[242,76,18,24],[241,104,19,23]]){
   paperPage(g,x,y,w,h,red,s.ending==='ch');
   r(x+2,y+7,w-5,1,'#745760');p(x+w-2,y+1,'#bb5043');
  }
  r(202,76,38,51,'#83584b');r(203,77,36,49,'#cd9266');
  if(withdrawn(s)||closing(s)){
   r(205,80,32,43,'#d7a16f');
   for(const a of [206,235])for(const b of [81,120])r(a,b,2,1,'#83564b');
   r(205,79,9,3,'#f9c17e9c');r(228,120,10,3,'#fcc9808c');
  }else if(correction(s))correctSheet(g,1,4,s.ending==='ch');
  else{
   paperPage(g,204,78,34,46,'#8e4c4b');
   r(206,84,30,13,'#ffe6aa');word('北栈',221,90,12,'#442c45');
   r(207,97,28,1,'#b83e46');r(213,117,16,2,'#b84a45');
  }
  poly('#ffe6bb27',178,74,202,74,178,112);
  poly('#fffbe632',260,92,260,101,242,131,235,131);
  line(179,73,260,73,'#ffc981');r(181,129,79,2,'#682f41');
  for(const a of [179,261])for(const b of [73,130])p(a,b,'#fff5ba');
 }
 function correctSheet(g,q,tacks,aged=false){
  const {r,p,line,poly,word,windowBox}=g;
  const bottom=124,y=bottom-round(q*42);
  windowBox(202,y,38,125-y,()=>{
   r(204,83,35,42,'#76424b');r(204,82,34,42,aged?'#f5d69e':'#fff5cb');
   r(206,84,30,1,red);word('更正',221,92,12,'#ac3036');r(206,99,30,1,red);
   for(let i=0;i<6;i++)r(207,102+i*3,[26,21,27,25,20,14][i],1,'#79565a');
   r(225,119,9,1,'#c35d53');
  });
  if(q<1)r(204,y,34,2,'#eba65e');
  if(tacks>0){
   poly('#fff6d934',206,82,217,82,203,109,203,92);
   line(202,80,239,80,'#bde4dd');line(239,80,239,124,'#efe8bb');
  }
  for(const [x,y] of [[205,83],[234,83],[205,121],[234,121]].slice(0,tacks)){
   r(x,y,3,1,ink);r(x,y-1,3,1,'#fff8db');p(x,y,'#b07567');
  }
 }
 const canopy=['#cbda6a','#7fab63','#447d62','#2f5c5b'];
 const shade=['#588466','#306563','#234356','#212f47'];
 function books(g,x,y,w,h){
  const {r,p,pick,rand}=g;
  for(let a=x;a<x+w-2;){
   const b=min(3+rand(5),x+w-a),H=h-rand(6);
   r(a,y-H,b,H,ink);r(a+1,y-H,b-1,H,pick(['#397875','#ae4e50','#cf9554','#5582a1','#da7960','#665378']));
   r(a+1,y-H,1,H,'#fff1c248');r(a+1,y-H+1,b-1,1,'#ffe3ac9c');
   if(b>3){r(a+2,y-H+3,b-3,3,'#f9d296');r(a+1,y-3,b-2,1,'#f6b178')}
   p(a+1,y-1,'#58404d');a+=b;
  }
 }
 function bookFair(g,s){
  const {r,p,line,path,poly,panel,oval,glow,word,wire,shadow}=g;
  shadow(62,166,65,9);r(67,56,5,95,ink);r(68,56,2,94,'#aa6857');
  // 双层旧书桌，右腿垫铁盒。屋檐下夹着晾干的书衣。
  for(const x of [22,102]){
   r(x,126,8,42,ink);r(x+1,127,5,39,'#805055');r(x+1,134,1,29,'#c58358');
  }
  panel(98,163,17,7,'#468b8c','#ade0c1','#1c4e61');
  r(23,131,84,23,'#493448');r(24,146,82,11,'#6c414d');
  books(g,31,153,25,17);books(g,65,153,34,19);
  panel(22,153,88,5,'#ae6c50','#e59a56','#69314a');
  poly(ink,26,116,102,116,114,129,114,136,13,136,13,129);
  poly('#bd7052',27,117,101,117,112,130,15,130);
  panel(15,130,98,5,'#975554','#ffbf6e','#592d45');
  panel(34,98,59,22,'#78504c','#ce8157','#3a2545');books(g,37,117,54,17);
  paperStack(g,19,129,21,4);paperStack(g,91,128,18,4);
  panel(51,109,24,20,'#326c64','#88ce90','#1c454e');
  r(55,111,15,3,'#f5d883');r(54,115,18,1,'#78aa74');r(59,118,6,7,'#7ba567');
  line(58,118,65,124,'#becc79');r(53,127,20,1,'#ffe6a4');
  r(76,119,13,10,'#76384e');r(76,119,12,8,'#f9d889');r(78,121,7,1,'#af6759');
  if(s.flags.kiosk_bkf||s.done.bkf){
   r(64,112,2,17,'#de484c');r(63,124,4,3,'#ef7754');p(65,124,'#fff1bc');
  }
  if(s.done.bkf){
   // 西窗回条夹进交换书里，跟着读者翻到的那一页换图。
   r(70,109,21,19,'#603744');r(70,109,20,17,'#ffe8a7');
   r(72,111,16,1,'#ae4e42');r(75,121,12,3,'#995144');
   if(s.tasks.bkf?.planted?.[0]===2){
    path('#623d44',75,121,80,113,85,121,80,121,80,113);
    for(const [a,b] of [[77,117],[79,114],[82,116],[83,119]]){
     r(a,b,3,2,'#41845e');p(a+2,b-1,'#7dad61');
    }
   }else{
    for(const x of [76,80,84]){
     line(x,121,x-2,114,'#468465');line(x,121,x+1,113,'#65a150');p(x+1,115,'#387861');
    }
   }
   r(76,107,6,4,'#5c4952');r(77,108,4,1,'#c0d9b3');
   glow(74,120,11,'#ffea7e7e');
  }
  panel(29,133,66,16,'#ffe4a0','#ffeeb9','#ac6e52');word('一本换一本',62,140,12,'#693043');
  // 大伞的八根伞骨朝不同方向收束。
  poly(ink,-14,78,6,61,37,49,68,43,100,49,127,62,143,78,140,84,-14,84);
  const ribs=[[-13,78],[9,74],[33,72],[57,71],[81,72],[105,73],[125,75],[142,78]];
  for(let i=0;i<7;i++){
   const [a,b]=ribs[i],[u,v]=ribs[i+1];
   const color=i%2?'#f9bc5d':'#eb7651';
   poly(color,68,45,u,v,a,b+1);
   poly(i%2?'#e2994b':'#c25248',a,b,u,v,u-1,v+6,a+2,b+6);
   line(68,45,a,b,'#ffc980');line(a,b,u,v,'#984553');
   oval(round((a+u)/2),b+5,round((u-a)/2)-1,3,i%2?'#eaa250':'#c7584c');
  }
  r(65,41,7,5,ink);r(66,41,5,3,'#ffe499');
  wire(11,77,128,77,6,ink);
  for(let i=0;i<5;i++){
   const a=19+i*22,b=80+round(5*sin(i*.75));
   const color=['#6782a4','#f0b978','#5e9681','#db7166','#b48bb1'][i];
   r(a,b,14,14,'#49284491');r(a,b,13,13,color);r(a+2,b+2,9,2,paper);
   r(a+2,b+6,5,1,'#754b61');r(a+5,b+8,6,2,'#e6ba8a');
   r(a+5,b-3,2,5,'#6c4749');p(a+5,b-3,paper);
  }
  path('#ffb37c',19,78,34,72,57,71,80,72,104,73,125,75);
  glow(63,62,58,'#ffd26b44');
 }
 function sugarCart(g,s){
  const {r,p,line,path,poly,oval,arc,panel,word,glow,shadow}=g;
  shadow(144,161,27,5);
  for(const x of [128,154]){
   oval(x,156,8,8,ink);oval(x,156,6,6,'#c79973');arc(x,156,4,4,'#6f4451');
   r(x-1,155,3,3,ink);p(x,155,'#ffe49d');
  }
  r(123,132,38,20,ink);panel(124,134,36,17,'#b33f4c','#f69558','#802c43');
  for(let x=127;x<158;x+=7)r(x,137,2,11,'#e76b51');
  line(119,124,124,139,ink,3);r(114,122,8,4,ink);r(114,122,7,2,gold);
  poly(ink,126,120,157,120,165,130,164,134,120,134,120,130);
  poly('#ffa76e',127,121,156,121,162,131,122,131);r(121,131,42,2,'#cb4140');
  r(125,120,11,10,ink);r(126,121,9,8,'#fff1c3');oval(130,120,5,2,'#fcc67f');
  r(129,117,3,2,ink);r(128,124,5,2,'#da574a');
  oval(148,127,14,4,'#83304a');oval(148,125,13,4,'#ffe3a2');
  for(let i=0;i<9;i++){
   const x=139+(i%3)*7+(i%2),y=121+round(i/3)*2;
   const tone=['#df414e','#e98361','#e95676','#de9953'][i%4];
   r(x+1,y,4,3,tone);r(x,y-1,1,4,'#e34452');r(x+5,y-1,1,4,'#e3544f');p(x+2,y,paper);
  }
  r(143,95,2,28,'#933245');poly('#79203e',144,93,159,105,144,117,129,105);
  poly('#e13140',144,94,158,105,144,116,130,105);
  word('囍',144,105,12,'#ffe58b');
  for(const x of [137,150]){r(x,113,2,8,'#df3441');p(x,118,gold)}
  panel(135,134,15,15,'#972338','#e76c49','#75354a');word('8',142,142,10,paper);
  if(s.flags.kiosk_wed||s.done.wed){
   r(128,122,7,6,paper);r(129,124,4,1,red);r(129,126,3,1,'#cf7d56');
  }
  if(s.done.wed){
   // 用第八桌合照选中的装饰布置茶车。
   const decor=s.tasks.wed?.gift;
   if(decor===1){
    const garland=g.wire(125,110,163,110,7,'#ac3443');
    for(let x=126;x<163;x+=5){
     const y=garland(x);
     poly(x%2?'#f54466':'#fcb957',x,y,x+5,y,x+2,y+5);p(x+2,y+1,paper);
    }
   }else{
    for(const x of [129,160]){
     if(decor===2){
      const d=x<145?1:-1;
      line(x,118,x-6*d,122,ink,2);oval(x,117,4,3,ink);oval(x+d*3,114,3,3,ink);
      r(x-1,116,4,3,'#daf2d6');r(x+d*4-1,115,2,1,gold);p(x+d*3,113,paper);
     }else{
      r(x,103,1,10,'#734449');r(x,117,2,6,gold);
      oval(x,115,5,5,'#ab2139');oval(x,114,4,5,'#f64246');
      r(x-3,109,7,1,gold);r(x-3,119,7,1,gold);r(x-1,111,2,7,'#ffaf5a');
     }
    }
   }
   glow(145,124,15,'#ff8e5488');
  }
 }
 function stall(g,s){
  const {r,p,line,path,poly,panel,word,glow,oval,shadow,rand,pick}=g;
  shadow(255,149,107,12);
  r(170,52,177,99,ink);r(173,53,172,96,'#246269');r(173,134,172,15,'#2d525b');
  for(let i=0;i<27;i++)r(175+i*6,122,1,26,'#183d56');
  for(const x of [172,265,337]){
   panel(x,62,8,90,'#206066','#5aa781','#112d4b');r(x,72,2,60,'#ffb8795e');
  }
  r(272,74,65,52,'#31243e');r(275,75,59,47,'#483344');
  for(let j=0;j<3;j++){
   for(let i=0;i<7;i++){
    const x=276+i*8,y=78+j*14,col=pick(['#af5f5a','#587495','#be8559','#d7895e','#587678']);
    r(x,y,7,11,col);r(x+1,y+1,5,2,'#f9d898');r(x+1,y+4,3,1,ink);r(x+1,y+6,4,4,'#3d294768');
   }
   r(274,89+j*14,60,3,'#733d45');r(274,89+j*14,60,1,'#d89061');
  }
  notice(g,s);
  if(!closing(s)&&s.people!==false)actor(g,297,135,'vendor');
  poly(ink,269,124,340,124,345,136,345,158,264,158,264,136);
  poly('#ca8157',270,125,339,125,343,136,266,136);
  panel(265,135,79,23,'#884345','#ed915c','#583146');
  for(const x of [268,292,316])panel(x,138,24,16,'#74374b','#924945','#4f2d42');
  paperStack(g,269,134,17,3);paperStack(g,316,134,19,4,true);
  r(291,127,18,7,paper);r(293,128,14,1,red);r(294,130,7,1,'#966368');
  line(300,132,308,127,'#305879');
  if(s.flags.kiosk_vendor)r(302,128,5,3,'#c04141');
  // 青色铁皮屋顶、红报头和褪色的条纹遮阳棚。
  poly(ink,166,28,176,19,340,19,353,30,353,57,165,57);
  poly('#4e8e84',168,29,177,20,340,20,350,29);
  for(let x=176;x<344;x+=8)line(x,20,x-4,29,'#2f616a');
  r(167,28,184,26,'#21535c');panel(173,30,172,23,'#b23141','#ef8a58','#7f2541');
  r(176,32,166,1,'#ffc55d');r(176,50,166,1,'#ffac62');
  word('栖 川 晚 报',260,41,16,'#81203b');word('栖 川 晚 报',259,40,16,'#fff4b3');
  for(const x of [187,330]){
   for(let i=0;i<3;i++)r(x-i*2,37+i*4,10+i*4,1,'#fbb266');
   oval(x+5,41,3,3,'#ffd887');
  }
  poly(ink,166,54,352,54,358,65,356,71,161,71,159,66);
  for(let i=0;i<16;i++){
   const a=166+11.55*i,b=161+12.15*i,col=i%2?'#f4c97f':'#ce4745';
   poly(col,a,54,a+12,54,b+13,66,b,66);
   r(b,65,12,4,i%2?'#d5956b':'#a9313d');oval(round(b)+6,68,6,2,i%2?'#e7a862':'#bd3941');
   line(round(a),54,round(b),64,i%2?'#ffeca1':'#f27453');
  }
  r(166,53,185,1,'#ffce7a');r(162,64,193,1,'#6f343f6e');
  // 贴在窗沿的铅笔和小铁夹。
  r(179,133,85,3,'#814743');r(179,133,85,1,'#facb8a');
  for(const x of [188,224,256]){r(x,130,3,5,'#6e4553');p(x,131,'#e9e2a8')}
  glow(329,92,41,'#ff9d5432');
 }
 function newspaperRack(g,s){
  const {r,p,line,poly,panel,word,shadow}=g;
  shadow(371,166,26,6);
  for(const x of [347,385]){line(x+4,89,x,167,ink,3);line(x+5,90,x+1,165,'#a56050')}
  panel(347,83,45,16,'#1f696a','#a5bf7b','#313e59');word('旧报',369,90,12,paper);
  for(let i=0;i<3;i++){
   const x=350-i*2,y=100+i*19;
   r(x-1,y,43,21,'#53314a');
   for(let j=0;j<3;j++)paperPage(g,x+j*14,y+(j+i)%3,13,18,[red,'#476877','#9b5340'][j],i!==1);
   r(x-2,y+15,45,5,'#a0594f');r(x-2,y+15,45,1,'#f5b969');r(x-1,y+20,43,1,ink);
  }
  if(s.flags.kiosk_typo){r(363,116,15,19,paper);r(365,119,11,2,red);r(366,124,7,1,'#795360')}
 }
 function kioskStreet(g,s){
  const {r,p,line,path,poly,panel,word,shadow,band,glow,rand,pick}=g;
  skyline(g,s.phase||'morning',152);
  ground(g,144);
  // 清晨街口的自行车道和印厂门头。
  r(0,135,480,16,'#665469');r(0,145,480,4,'#a57668');r(0,150,480,3,'#ffe0a0');
  poly('#875665',393,150,451,150,478,119,439,116);
  poly('#ffd598',398,149,451,149,478,119,439,117);
  for(let x=400;x<470;x+=13)line(x,149,x+32,120,'#ca895f');
  panel(414,51,65,77,'#b65b4a','#efad69','#653245');
  for(let j=0;j<14;j++)for(let i=0;i<5;i++){
   const x=415+i*15+j%2*6,y=53+j*5;
   r(x,y,14,4,pick(['#b9604e','#c86e53','#bd6955','#ad5b53']));r(x,y,14,1,'#ec9463');
  }
  r(415,70,39,69,ink);r(418,71,32,68,'#493f54');
  poly('#7b715f',418,138,450,138,450,92,428,110);
  for(let x=417;x<451;x+=6)r(x,71,2,65,'#24243c');
  r(415,74,38,2,'#995451');r(415,107,38,2,'#bd6958');
  panel(407,59,54,17,'#275063','#75b390','#202f46');word('印刷间',434,67,12,paper);
  r(442,113,13,3,'#fdd57d');path('#fff2b6',450,109,456,114,450,119);
  // 成排的梧桐。树冠疏密和树影使用不同的种子。
  for(let x=-7;x<398;x+=37)tree(g,x,61+rand(23),26,canopy,54);
  for(const x of [8,407,472]){
   poly(ink,x-6,147,x-3,66,x-11,36,x-4,38,x+2,62,x+11,30,x+14,34,x+5,68,x+6,147);
   poly('#81504c',x-4,145,x-1,65,x-8,40,x+1,62,x+11,36,x+4,73,x+3,145);
   r(x-2,77,1,65,'#bc784e');r(x-3,125,7,17,'#d2b490');
   tree(g,x,x===8?43:32,34,canopy);tree(g,x-15,x===472?32:53,23,canopy,76);
  }
  for(let x=0;x<480;x+=53){
   for(let j=0;j<24;j++){
    const a=x+rand(33),b=157+rand(49);
    r(a,b,rand(15)+3,1,'#7846601d');
   }
  }
  poly('#56385642',18,151,339,148,403,181,71,189);
  poly('#4936534d',10,147,31,147,145,254,117,246);
  poly('#53335d3d',403,146,420,146,480,210,470,224);
  for(const x of [0,481])for(let i=0;i<76;i++){
   const a=x+(x?-1:1)*rand(130),b=170+rand(100);
   r(a,b,4+rand(12),2+rand(4),'#45395d23');
  }
  stall(g,s);bookFair(g,s);sugarCart(g,s);newspaperRack(g,s);
  for(let i=0;i<28;i++){
   const x=48+rand(370),y=170+rand(88);
   line(x,y,x+2,y+1,pick(['#d27445','#ad7248','#7c804e','#e6b969']));
   p(x+1,y+2,'#65394471');
  }
  glow(353,40,97,'#fff4904a');glow(29,124,69,'#ffac5e4a');
  band(0,205,480,65,'#2c184600','#2c184631');
 }
 function bike(g){
  const {r,p,line,path,poly,oval,arc,shadow}=g;
  shadow(45,260,71,11);
  for(const x of [8,83]){
   for(let j=0;j<16;j++)line(x,242,x+cos(PI*j/8)*19,242+sin(PI*j/8)*19,'#59394e');
   for(let i=18;i<=22;i++)arc(x,242,i,i,i===19?'#dc9663':ink);
   oval(x,242,4,4,dark);oval(x,242,2,2,'#da8b5c');p(x,241,paper);
  }
  const frame=(x,y,u,v)=>{
   line(x-1,y-1,u-1,v-1,ink,5);line(x,y,u,v,'#326261',3);line(x,y,u,v,'#dbb867');
  };
  frame(8,242,29,214);frame(8,242,43,242);frame(29,214,43,242);
  frame(43,242,71,216);frame(31,218,70,216);frame(65,202,83,242);
  oval(43,242,7,7,ink);arc(43,242,5,5,'#b77b59');
  line(43,242,52,232,ink,3);r(48,230,12,3,ink);r(49,230,10,1,'#f2ad6a');
  oval(28,212,11,4,ink);r(21,209,14,1,'#ffb477');
  path(ink,65,202,62,197,51,197,53,200);r(48,197,10,3,ink);
  r(49,197,8,1,'#f0b368');r(0,215,21,4,ink);paperStack(g,-5,215,24,5,true);
  paperStack(g,71,212,21,4,true);
  poly(ink,69,204,94,204,92,220,74,220);
  for(let i=0;i<5;i++)line(70+5*i,205,75+4*i,218,'#a97157');
  for(let i=0;i<4;i++)r(70+i,205+3*i,23-i,1,'#d6935b');
  r(69,203,25,2,'#ffcc7e');
 }
 function kioskFront(g,s){
  const {r,line,poly,band,glow,rand,pick}=g;
  band(0,213,480,57,'#1e183600','#2015346b');
  poly(ink,0,0,64,0,31,13,0,49);poly(ink,480,0,400,0,452,18,480,58);
  for(const [x,y,w] of [[8,8,55],[45,0,38],[89,-7,31],[474,21,29],[461,1,40],[424,-10,42]]){
   tree(g,x,y,w,shade,165);
  }
  bike(g);
  if(s.flags.kiosk_ped||s.done.ped){
   r(69,201,25,15,ink);r(70,202,23,12,'#307a76');r(70,202,23,3,'#97dbc4');r(80,209,4,6,gold)
  }
  if(s.done.ped){
   if(s.tasks.ped?.gift===1){
    for(const [u,v] of [[62,186],[66,184],[72,187]])line(66,199,u,v,'#acd968',2);
    r(62,193,9,3,paper)
   }else{
    for(const [u,v] of [[66,190],[66,198],[62,194],[70,194]])g.oval(u,v,3,3,'#ff6556');
    g.oval(66,194,3,3,'#ffde62')
   }
  }
  r(388,229,96,46,ink);r(390,230,90,36,'#743e4b');
  for(let i=0;i<4;i++){r(390,232+9*i,90,7,'#8d4d48');r(390,232+9*i,90,1,'#b77150')}
  for(const x of [394,435,473])r(x,228,6,40,dark);
  paperStack(g,390,229,28,4,true);paperStack(g,428,229,37,8,true);
  for(const [x,y,w] of [[457,203,27],[476,197,21],[431,228,18],[382,266,41],[460,252,58],[2,263,46]]){
   tree(g,x,y,w,shade,143);
  }
  glow(430,24,68,'#ffcf6348');glow(4,251,80,'#15103c52');
 }
 function breeze(g,t){
  const {r,p,line,glow}=g;
  for(let i=0;i<9;i++){
   const v=(t*.082+i*.217)%1,y=round(v*211);
   const x=round((i*76+sin(t*1.7+i)*12+v*74)%492);
   const d=round(sin(i*2.7+t*3));
   if(x>145&&x<358&&y<140)continue;
   line(x,y,x+3,y+d,i%2?'#c87842':'#98ad43');r(x+1,y-1,2,1,'#ffdd7a');
   if(y>155)r(x+2,y+round((211-y)*.3),4,1,'#66284c33');
  }
  for(let i=0;i<3;i++){
   const x=round((80+t*12+i*13)%465),y=round(12+i*3+sin(t+i)*3);
   const h=round(sin(7*t+i)*2);
   line(x-3,y+h,x,y,ink);line(x,y,x+3,y+h,ink);
  }
  if(sin(t*2.4)>.8){glow(148,124,5,'#ffef8da1');p(148,124,'#fffbc9')}
 }
 // 0–12 秒的动作以绝对时间取样，暂停、跳帧和低动态模式都落在同一张终帧。
 function townMorning(g,t){
  const {r,p,oval,line,glow,shadow}=g;
  const q=(a,b)=>progress(t,a,b),walk=(a,b)=>t>a&&t<b;
  const step=q(3.1,3.8)-q(8.1,8.7),rise=q(4.4,5.9);
  const x=mix(277,232,q(1.2,3.3)-q(8.5,10.8)),y=mix(165,131,step);
  const times=[6,6.65,7.3,7.95],tacks=times.filter(v=>t>=v).length;
  shadow(234,153,13,4);
  for(const a of [226,239]){r(a,134,3,17,ink);r(a+1,136,1,14,'#b96040')}
  r(225,142,16,2,'#794047');r(223,131,21,4,ink);r(224,131,19,2,gold);
  if(t>=4.4)correctSheet(g,rise,tacks);
  actor(g,x,y,'vendor',t<3.2?'left':t<8.6?'up':t<10.8?'right':'left',t,
   walk(1.2,3.8)||walk(8.1,10.8));
  if(walk(3.1,4.4)){
   const d=q(3.1,4.4),u=mix(205,218,d),v=mix(148,122,d);
   line(x-4,y-12,u,v,ink,3);line(x-4,y-12,u,v,'#ffc58e',2);
   r(u-7,v-4,16,8,paper);r(u-6,v-2,14,1,red);r(u-5,v,11,1,'#946254');
  }
  if(walk(4.4,8.1)){
   const k=max(0,tacks-1),u=[205,234,205,234][k],v=k<2?83:121;
   const a=t<6?214:u,b=t<6?mix(124,85,rise):v;
   const hx=mix(227,a,.29),hy=mix(118,b,.25);
   line(hx,hy,a,b,ink,2);line(hx,hy,a,b,'#e9a965');
   r(a-2,b-1,6,3,ink);r(a-2,b-1,5,1,'#bbded1');
   line(228,118,hx,hy,ink,4);line(228,118,hx,hy,'#4c887c',3);
   oval(hx,hy,2,2,'#ffd5a1');
   if(tacks&&t-times[k]<.23){
    r(a-3,b,8,1,paper);r(a,b-3,1,8,paper);glow(a,b,9,'#ffdf7dba');
   }
  }
  const dx=mix(-24,204,q(0,3)-q(4.2,7.8)),dy=mix(186,165,q(0,3))+round(q(4.2,7.8)*22);
  actor(g,dx,dy,'worker',t<4.2?'right':'left',t,t<3||t>4.2);
  paperStack(g,dx+(t<4.2?-2:-19),dy-7,18,t<3.15?4:3,true);
  const readers=[['coat',495,254,181,162,6,10.6],['kid',494,210,188,159,4.2,9.8],
   ['aunt',-16,187,188,157,7.55,11.4],['student',-28,166,199,174,8.2,12]];
  for(const [look,a,b,u,v,start,end] of readers){
   const d=q(start,end);
   const detour=look==='student'?1:look==='aunt'?8:11;
   const feet=mix(u,v,d)+round(detour*sin(d*PI));
   actor(g,mix(a,b,d),feet,look,d===1?'up':a<b?'right':'left',t,walk(start,end));
  }
  if(t>10.6){
   line(248,150,228,131,ink,2);line(248,150,228,131,gold);r(246,148,3,3,'#fdb680');
  }
  if(t>9.5){
   const up=round((1+sin((t-9.5)*8))*2);
   line(214,149,218,142-up,ink,3);line(214,149,218,142-up,'#f9b271',2);
  }
 }
 function kioskMotion(g,s){
  breeze(g,s.t);
  if(closing(s))townMorning(g,s.t);
 }
 scenes.kiosk=scene('kiosk',kiosk,kioskStreet,kioskFront,kioskMotion);

 function interior(g,night,phase){
  const {r,p,line,poly,band,rand,pick,light,windowBox,wire,glow}=g;
  const frame=night?'#514279':'#825064',base=night?'#352e56':'#59384f';
  band(0,0,480,155,night?'#171636':'#2e213f',frame,base);
  if(!night){
   for(let j=0;j<20;j++)for(let i=0;i<27;i++){
    const x=(i-1)*19+j%2*9,y=j*6;
    r(x,y,18,5,pick(['#834251','#713855','#9b4d50','#75394d','#613b58']));
    r(x+1,y,16,1,'#f889692f');
   }
  }
  for(let x=0;x<480;x+=12){
   r(x,100,11,40,base);r(x,103,2,32,night?'#28254d':'#432843');
  }
  for(let i=0;i<430;i++)r(rand(480),rand(133),rand(6)+1,1,i%2?'#e9958527':'#11113326');
  for(const y of [97,135]){
   r(0,y,480,6,ink);r(0,y,480,1,night?'#a6698e':'#e88468');r(0,y+1,480,3,frame);
  }
  if(!night)ground(g,141,true);
  else{
   r(0,141,480,129,'#1b1a3d');
   for(let y=141,h=7;y<270;y+=h,h++){
    for(let x=-rand(63),w;x<480;x+=w){
     w=45+rand(45);
     r(x,y,w-1,h-1,pick(['#623453','#543259','#643657','#583954','#533756']));
     r(x+1,y,w-3,1,'#9c63804c');
     for(let i=0;i<9;i++)r(x+rand(w-15),y+1+rand(h-2),3+rand(10),1,i%2?'#f8b4812b':'#251d4928');
    }
   }
   band(0,141,480,129,'#15143fc2','#25215373','#1c133cbe');
   light(74,185,127,.4,'#5fc6e262');light(294,191,127,.62,'#a566c349');
  }
  const end=night?390:321,top=night?15:12,bottom=night?99:103;
  r(12,top-5,end-8,bottom-top+10,ink);
  r(15,top-2,end-13,bottom-top+4,frame);
  windowBox(17,top,end-17,bottom-top,()=>skyline(g,night?'night':phase||'dusk',114));
  if(night){
   // 江面和桥身从城市灯火下面穿过。
   band(17,78,373,22,'#4c3c91','#152958');
   for(let i=0;i<350;i++){
    const x=17+rand(364),y=79+rand(20);
    r(x,y,1+rand(6),1,pick(['#6765b8','#9955a1','#f5978645','#415da5','#ac90df56']));
   }
   for(const x of [34,50,73,95,124,146,224,256,292,313,374]){
    const c=pick(['#f08f80','#698ace','#febd85']);
    for(let i=0;i<7;i++)r(x+rand(4),79+i*2,2+rand(3),1,c);
   }
   for(const x of [38,84,130,176,222,268,314,360]){
    r(x,70,4,13,ink);r(x-1,72,6,4,ink);
    for(let i=0;i<4;i++){r(x+i*11,66,1,4,ink);p(x+i*11,66,gold)}
   }
   r(17,69,373,3,ink);r(17,70,373,1,'#7b4e77');
   for(const x of [112,176]){
    r(x,45,4,36,ink);r(x+1,46,1,31,'#a67091');r(x,43,3,2,'#f17a67');
    for(let i=0;i<7;i++)line(x+1,48+i*3,x-31+i*5,69,ink);
    for(let i=0;i<7;i++)line(x+2,48+i*3,x+34-i*5,69,ink);
   }
   r(17,top,373,bottom-top,'#3832751e');
  }else{
   // 印厂对岸的烟囱和锅炉房。
   for(const [x,y] of [[45,28],[58,41],[145,51],[228,33],[239,39],[306,46]]){
    poly('#593652',x-4,100,x-1,y,x+3,y,x+6,100);
    r(x-2,y,7,3,ink);r(x-1,y,6,1,'#f49378');
    r(x,y+7,4,4,'#e28b73');r(x-1,y+16,6,4,'#a85861');
   }
   for(let x=17;x<313;x+=27){
    poly('#553251',x,100,x,85,x+24,73,x+27,73,x+27,100);
    r(x+9,84,14,4,'#e99876');r(x+14,84,1,4,ink);r(x+19,84,1,4,ink);
    line(x,85,x+24,73,'#ffaf7d');
   }
  }
  for(let x=17;x<end;x+=night?53:43){
   const w=min(night?53:43,end-x);
   if(w<5)break;
   poly(night?'#a8e6ff14':'#faca8429',x,top,x+w-3,top,x,top+64);
   if(rand(2))poly('#fffaca19',x+8,top+47,x+w-7,top+4,x+w-3,top+4,x+9,top+56);
   r(x,top,4,bottom-top,ink);r(x+3,top,1,bottom-top,night?'#767ca6':'#e08368');
  }
  for(const y of night?[36]:[36,69]){
   r(17,y,end-17,3,ink);r(17,y+3,end-17,1,night?'#564e90':'#b7645a');
  }
  r(10,bottom,end-4,6,ink);r(10,bottom,end-4,2,night?'#7976b7':'#ed956a');
  r(11,bottom+2,end-6,2,frame);
  if(!night){
   poly('#ffab5d2a',207,38,319,38,180,221,13,221);
   poly('#ffe39c22',220,48,247,48,136,191,83,191);
   poly('#ffd56d20',281,58,321,58,196,216,134,216);
   for(let i=0;i<7;i++){
    const x=59+i*40;
    poly('#ffc87525',x,157,x+27,157,x-30,199,x-68,199);
   }
   glow(269,45,69,'#ffc86b9b');light(132,201,117,.42,'#ffa26148');
  }
  for(let i=0;i<2;i++)wire(4,i*3,477,-2+i*4,22+i*9,ink);
  band(0,0,480,22,'#15102fcf','#15102f0a');r(0,0,480,6,'#181630');
  r(0,6,480,3,ink);r(0,8,480,1,night?'#533b71':'#bb5650');
 }
 function exitDoor(g,night,title){
  const {r,p,line,poly,panel,word,glow,shadow}=g;
  shadow(434,146,37,6);
  panel(404,39,62,106,night?'#614763':'#924950',night?'#aa7090':'#fd9d6d',ink);
  const base=night?'#444564':'#20616b',hi=night?'#957092':'#639077';
  r(409,45,51,96,ink);r(412,48,45,91,base);
  panel(414,54,41,45,ink,hi,'#31203f');
  g.band(417,57,35,39,night?'#543b77':'#9e4b55',night?'#d47184':'#ff9c59','#ffd48a');
  for(const x of [420,434,448])r(x,57,2,39,ink);
  r(417,76,35,2,ink);r(417,64,35,2,'#ffdab283');
  poly('#fff5cb54',419,58,431,58,418,84);poly('#fff5cb44',432,95,450,61,450,75,440,95);
  panel(416,103,36,29,base,ink,hi);
  r(443,110,6,13,ink);r(444,111,4,10,'#ba724e');
  r(437,113,12,4,ink);r(438,113,10,2,gold);p(446,119,ink);
  r(411,141,47,1,'#ffdc8c');
  poly('#ffb56220',411,142,457,142,479,188,395,188);
  panel(408,31,53,18,'#892f47','#eb945a','#532444');word(title,434,39,12,paper);
  for(const x of [408,459])for(const y of [69,116])r(x,y,3,6,'#c37d63');
  r(423,25,22,3,ink);r(424,28,20,2,'#fff2a2');glow(434,30,27,'#ff97356f');
  glow(435,83,37,night?'#e59c772e':'#ffd27843');
 }
 function shadeLamp(g,x,y){
  const {r,p,line,poly,oval}=g;
  r(x-1,0,3,y,ink);r(x,4,1,y-9,'#805460');
  r(x-5,y-11,11,8,ink);r(x-3,y-10,7,7,'#804852');
  poly(ink,x-18,y+2,x-14,y-5,x-6,y-8,x+7,y-8,x+14,y-5,x+18,y+2);
  poly('#276267',x-16,y,x-13,y-4,x-6,y-7,x+6,y-7,x+14,y-3,x+16,y);
  line(x-13,y-3,x-5,y-6,'#79ac84');r(x+2,y-6,5,4,'#23405b');
  oval(x,y+2,18,3,ink);oval(x,y+2,16,2,'#e68444');oval(x,y+2,9,2,'#ffe481');
  r(x-5,y+2,10,2,'#fffad1');
 }
 function dust(g,t,night){
  const {r,p}=g;
  for(let i=0;i<25;i++){
   const a=i*.91,x=round((i*67+sin(a+t*.45)*6+480)%463);
   const y=22+round((i*17+t*(1+i%3)*1.6)%157);
   if(x<8||x>410||sin(a+t)>.53)continue;
   p(x,y,night?'#fcc3839d':'#ffeb92ae');
   if(!(i%5))p(x+1,y,'#fbdea87c');
  }
 }
 function pipes(g){
  const {r,p,line,path,arc,oval,panel}=g;
  for(const [y,stop] of [[5,331],[14,322]]){
   r(0,y,stop+6,8,ink);r(0,y+1,stop+4,5,'#924b49');r(0,y+1,stop+4,2,'#eb905d');
   r(stop,y+4,7,99-y,ink);r(stop+1,y+3,5,97-y,'#88434d');r(stop+1,y+2,2,96-y,'#e99063');
   for(let i=0;i<4;i++){
    panel(27+i*85,y-2,7,12,'#89504e','#f59966','#4e2e48');
    panel(stop-2,31+i*22,11,5,'#9d554d','#f2aa62','#5c384a');
   }
  }
  for(const x of [0,457]){
   r(x,4,20,141,ink);r(x+3,6,11,137,'#3b344c');r(x+4,8,2,133,'#794054');r(x+14,9,3,132,'#8e4a4d');
   for(let y=11;y<141;y+=29){
    panel(x,y,20,7,'#624056','#ac6555','#302941');
    for(let i=4;i<20;i+=9)p(x+i,y+2,'#ffc576');
   }
  }
  arc(326,60,10,10,ink);arc(326,60,9,9,'#d54542');arc(326,60,8,8,'#ac3940');
  for(let i=0;i<3;i++)line(325,59,325+cos(i*2.094)*8,59+sin(i*2.094)*8,ink,2);
  oval(326,60,3,3,'#ed8a4f');r(325,59,3,3,ink);
 }
 function clippings(g,s){
  const {r,p,line,arc,panel,word,shadow}=g;
  panel(95,51,66,66,'#764549','#ffc475','#4f2c42');panel(98,54,60,60,'#a76650','#542c43','#c88a5d');
  for(const [x,y,w,h] of [[101,66,26,24],[131,59,24,23],[128,87,25,23],[104,92,20,18]]){
   paperPage(g,x,y,w,h,red,true);r(x+3,y+7,round(w/3),7,'#694855');r(x+3,y+12,4,2,'#8a5755');
   r(x+5,y-1,8,2,'#ffcd819b');p(x+9,y,red);
  }
  for(const [x,y] of [[111,77],[143,68],[142,96],[114,96]]){
   line(x,y,126,82,'#a12c44');r(x-1,y-1,3,3,'#be4342');p(x-1,y-1,'#ffce8b');
  }
  panel(117,72,22,22,paper,'#fff7bf','#a37259');
  word('B4',128,80,12,ink);r(120,87,16,1,red);r(121,90,9,1,'#9c685d');
  if(s.flags.press_copies){arc(128,81,10,8,red);line(121,90,136,88,'#c63a45')}
  r(95,115,66,4,ink);r(95,115,66,1,'#f3975d');
  for(const x of [106,151]){r(x,119,4,5,ink);p(x+1,120,'#c96342')}
  shadow(131,142,22,4);paperStack(g,113,142,21,2,true);paperStack(g,134,142,17,4,true);
 }
 function archives(g,s){
  const {r,p,line,panel,word,shadow,poly,rand,pick}=g;
  shadow(367,151,39,9);
  panel(335,43,64,111,'#28575d','#fbab64','#292342');
  panel(339,49,56,71,'#192b42','#1c203a','#74a582');
  for(let row=0;row<3;row++){
   const y=70+row*23;
   for(let x=341;x<387;){
    const w=rand(3)+5,h=13+rand(6);
    r(x,y-h,w,2+h,ink);
    r(x,y-h,w-1,h,pick(['#ab5847','#b78954','#356269','#975a58','#816154']));
    r(x,y-h,1,h,'#f7b85f88');r(x+1,y-h+1,w-3,6,paper);
    r(x+2,y-h+2,1,4,ink);r(x+2,y-4,2,2,ink);
    x+=w;
   }
   r(340,y,54,4,'#173948');r(340,y,54,1,'#679682');
  }
  for(const x of [341,368])for(const y of [122,136]){
   panel(x,y,25,13,'#2f6061','#55867d','#202744');
   r(x+7,y+3,12,5,ink);r(x+8,y+3,10,3,'#f0c681');r(x+10,y+4,5,1,'#97605c');
   r(x+8,y+8,10,2,ink);r(x+9,y+8,8,1,'#bf7651');
  }
  panel(334,41,66,6,'#27575e','#ffbd70','#254557');paperStack(g,336,41,27,4,true);paperStack(g,364,41,25,3);
  panel(349,34,37,17,'#7f3443','#e88c51','#56213f');word('原刊',367,42,12,paper);
  panel(350,79,33,20,paper,'#fff6bf','#bb8462');word('B4',366,88,14,red);
  r(354,95,25,1,'#925653');
  if(s.flags.press_source){r(373,92,12,15,red);r(376,94,7,12,'#ffdc94');r(378,95,1,7,ink)}
 }
 function typeTray(g,s){
  const {r,p,line,panel,word,poly,shadow,rand,pick}=g;
  shadow(63,161,52,8);
  panel(22,91,79,68,'#723747','#e89156','#35223e');
  for(let row=0;row<4;row++){
   const y=95+row*16;
   for(let x=26;x<96;x+=24){
    panel(x,y,23,14,'#874750','#be6949','#40233d');
    r(x+5,y+3,12,5,ink);r(x+6,y+3,10,3,'#edba77');
    r(x+9,y+4,5,1,'#82585b');r(x+7,y+8,9,2,ink);
   }
  }
  r(20,88,84,5,ink);r(20,88,84,2,'#e8995c');
  paperStack(g,27,88,28,3,true);
  panel(57,75,40,15,'#583046','#eda261','#2f2446');word('铅字',77,82,12,paper);
  // 拉出的字盘靠近玩家。缺字位置、字面和字脚分开画。
  poly(ink,25,107,96,107,108,140,108,149,13,149,13,140);
  poly('#82494a',26,108,95,108,106,140,15,140);
  for(let j=0;j<5;j++){
   for(let i=0;i<12;i++){
    const x=round(27+i*5.7+(i/6-1)*1.92*j),y=110+j*6,w=j<2?5:6;
    r(x,y,w,5,ink);
    if(rand(6)){
     r(x,y,w-1,4,'#4c5164');r(x,y,w-1,3,pick(['#99989c','#d5ae8b','#859297','#bda08c']));
     r(x+rand(2)+1,y+1,1+rand(2),1,'#2e3448');p(x+1,y+2,'#3e4353');
    }
   }
  }
  panel(14,140,94,8,'#91464a','#f5aa5e','#542842');r(52,142,20,4,ink);r(53,142,18,1,'#ffc577');
  const x=s.flags.press_type?49:54;
  if(s.level>=3&&s.flags.got_leadType){
   // 交班前原格空着，取字条跟着铅字换人。交还后仍留下向晚的字迹。
   if(s.ending&&s.borrowed){
    panel(49,116,17,19,'#dcc09a',paper,'#985854');
    word('拍',57,124,12,ink);r(51,130,13,2,'#765164')
   }else panel(49,116,18,19,'#281d36','#583955','#c28b5b');
   panel(68,109,19,25,'#ffedb7',paper,'#996254');
   word(s.borrowed?'晚':'借',77,120,12,'#653143');
   r(70,129,15,2,s.flags.lentType?'#ab3242':'#277779')
  }else{
   panel(x,116,17,19,'#dcc09a',paper,'#985854');
   word('川',x+8,124,12,ink);r(x+2,130,13,2,'#765164')
  }
  line(85,139,97,120,ink,3);line(86,139,98,120,gold);line(89,138,97,121,'#f0af63');
 }
 function proofDesk(g,s){
  const {r,p,line,path,poly,panel,word,arc,shadow,glow}=g;
  shadow(207,161,62,10);
  panel(157,133,100,30,'#215161','#7c9981','#19213e');
  for(let x=161;x<252;x+=18){
   panel(x,139,17,20,'#2d635e','#748976','#21233e');
   r(x+4,145,9,4,ink);r(x+5,145,7,2,'#efb066');
  }
  poly(ink,160,108,254,108,262,137,262,142,150,142,150,137);
  poly('#ce774f',161,109,253,109,260,137,152,137);
  panel(150,136,112,8,'#7b404e','#ffd786','#4f2b43');
  poly('#fff0bd',161,112,252,112,256,135,157,135);
  r(164,114,85,1,'#bd7059');r(162,132,89,1,'#cb8f69');
  const chars=[...'找黄雨衣的姑娘'];
  for(let i=0;i<7;i++){
   const x=161+i*13;
   r(x,116,13,16,'#9a6056');r(x+1,117,12,14,'#ffe4a4');
   word(chars[i],x+7,123,12,'#322640');
  }
  r(166,110,14,4,'#315158');r(168,110,10,2,'#7e9b83');r(239,110,8,4,'#97545a');
  if(s.level>=3){
   path('#c42840',170,134,174,129,178,134);line(176,135,218,133,'#e42e38');
   line(177,136,217,134,'#bb3343');arc(233,138,6,4,'#ee6454');r(230,137,7,2,'#e04240');
  }else if(s.flags.press_set){r(208,134,22,1,'#597b8b')}
  line(242,142,261,127,ink,3);line(242,142,261,127,'#d9323e',2);line(243,142,259,129,'#ff7650');
  glow(201,113,43,'#ffd55e21');
 }
 function flywheel(g,x,y,size,a){
  const {r,p,line,oval,arc}=g;
  for(let i=0;i<16;i++){
   const t=a+i*PI/8,u=round(x+size*cos(t)),v=round(y+size*sin(t));
   r(u-2,v-2,5,5,ink);r(u-1,v-1,3,3,'#845248');r(u-1,v-1,3,1,'#e39758');
  }
  oval(x,y,size,size,ink);arc(x,y,size-1,size-1,'#b36850');arc(x,y,size-2,size-2,'#ffb761');
  arc(x,y,size-3,size-3,'#734151');
  for(let i=0;i<6;i++){
   const t=a+i*PI/3,u=x+(size-3)*cos(t),v=y+(size-3)*sin(t);
   line(x-1,y-1,u-1,v-1,'#573143',3);line(x,y,u,v,'#ad684e');
  }
  oval(x,y,5,5,ink);oval(x,y,4,4,'#bc7249');oval(x,y,3,3,'#643945');
  r(x-1,y-1,3,3,'#ffbd66');p(x,y,ink);
 }
 function pressMachine(g){
  const {r,p,path,poly,band,line,oval,arc,word,panel,shadow,glow,rand}=g;
  shadow(230,143,90,10);
  for(const [x,y] of [[164,137],[245,137],[295,137]]){
   panel(x,y-24,19,32,'#164551','#5c877a','#1a2039');r(x-2,y,23,7,ink);r(x-1,y,20,2,'#945448');
  }
  panel(163,68,145,63,'#19465a','#50a083','#121b35');
  for(let i=0;i<13;i++){
   const x=179+i*9;
   r(x,85,5,39,'#122537');r(x,85,1,39,'#3a766a');
  }
  panel(164,41,92,66,'#1b3146','#ffa662','#151936');
  for(const x of [167,239]){
   panel(x,38,13,74,'#226164','#6b9886','#161a35');
   for(let j=0;j<4;j++){
    const y=46+j*18;
    oval(x+6,y,5,5,ink);oval(x+6,y,4,4,'#914a4a');oval(x+6,y,3,3,'#c47c48');
    r(x+4,y-1,5,2,ink);p(x+5,y-2,'#ffdc7f');
   }
  }
  r(180,45,59,61,ink);
  for(const y of [52,85,98]){
   band(180,y,59,10,'#38324a','#e7ac71','#8e5962','#453454','#2a233e');
   r(180,y+2,59,1,'#f7c280');r(181,y,2,10,'#43334a');r(236,y,2,10,'#43334a');
  }
  r(183,63,53,20,'#ffd793');r(184,63,2,20,'#cb8260');r(232,63,3,20,'#ffeeb5');
  panel(185,32,49,19,'#245e60','#d3a568','#183144');
  r(188,35,43,13,'#773649');word('轮转',209,41,12,paper);
  // 墨斗漏下的墨点和布满油渍的钢架。
  for(let i=0;i<16;i++)r(164+rand(14),63+rand(39),rand(3)+1,1,'#15182f88');
  for(let i=0;i<3;i++){
   const x=267+i*15,y=60-i*4;
   r(x-3,y,7,43,ink);r(x-2,y-16,5,19,ink);r(x-1,y-16,2,19,'#dc9366');
   oval(x,y-14,4,4,ink);oval(x,y-15,3,3,['#e0503f','#eb8443','#ffb54e'][i]);
   p(x-1,y-16,'#fff6ad');
  }
  panel(260,57,48,47,'#236161','#69a382','#14243e');
  panel(266,59,34,10,'#171e36','#803b4b','#3e766b');
  for(const x of [269,276,283,290]){r(x,62,5,4,'#9c493f');r(x+1,62,3,1,'#ffb45b')}
  for(let j=0;j<5;j++){
   const y=73+j*5;
   r(266,y,34,3,ink);r(266,y,34,1,'#54967b');
  }
  r(307,92,9,25,ink);r(309,93,2,22,'#ac6844');
  oval(311,91,11,11,ink);oval(311,91,9,9,'#b66b51');oval(311,91,8,8,'#ffe3a4');
  for(let i=0;i<9;i++)p(311+6*cos(i*PI/8),91-6*sin(i*PI/8),ink);
  line(311,91,315,86,red);oval(311,91,1,1,ink);
  panel(158,103,105,9,'#28625e','#8bb078','#171f36');
  panel(260,111,65,12,'#274952','#879677','#201c37');
  paperStack(g,270,111,26,3,true);paperStack(g,296,111,21,2);
  glow(310,71,24,'#ffb35b31');
 }
 function pressMotion(g,s){
  const {r,p,line,glow,light,windowBox,oval}=g,t=s.t;
  flywheel(g,263,85,17,t*1.24);flywheel(g,282,100,8,-t*2.64);
  windowBox(186,63,46,20,()=>{
   for(let i=0;i<2;i++){
    const y=45+i*21+round((t*15)%21);
    r(186,y,46,1,'#d78964');r(190,y+3,38,3,'#ac3e3e');
    for(let j=0;j<5;j++)for(let k=0;k<3;k++)r(190+k*13,y+8+j*2,11-j%3,1,'#8e5557');
   }
  });
  const n=Math.floor(t*3)%4;
  r(269+n*7,62,5,4,'#ff983e');r(270+n*7,62,3,1,'#fff5a6');
  glow(271+n*7,64,8,'#ffab507b');r(216,98+round((t*9)%10),16,1,'#faac7653');
  dust(g,t,false);
 }
 function pressBase(g,s){
  const {r,p,line,path,poly,panel,band,oval,arc,shadow,light,glow,rand,pick}=g;
  interior(g,false,s.phase);pipes(g);exitDoor(g,false,'编辑室');
  // 机房安全线与滚轮压出的车辙。
  for(let x=9;x<469;x+=21)r(x,180,12,2,'#f6b55549');
  for(const x of [242,288]){
   line(x,166,x-91,269,'#21163b28',5);
   for(let j=0;j<26;j++)line(x-j*3.6,167+j*4,x-j*3.6+4,167+j*4,'#f4bb7852');
  }
  for(let i=0;i<90;i++){
   const x=42+rand(399),y=142+rand(121);
   r(x,y,rand(3)+1,1,pick(['#ba6e52','#342041','#826056','#fab16c89']));
  }
  for(const [x,y] of [[104,184],[319,195],[339,177],[60,205],[372,188],[194,241],[282,161]]){
   poly('#38204154',x-1,y+3,x+5,y,x+13,y+5,x+4,y+8);
   poly('#e7af79',x-1,y+1,x+5,y-1,x+12,y+4,x+4,y+6);
   line(x+2,y+1,x+6,y+4,'#9b5d55');line(x+5,y+1,x+9,y+3,'#67404c');
  }
  light(212,170,95,.38,'#ffa53b63');
  clippings(g,s);pressMachine(g);typeTray(g,s);proofDesk(g,s);archives(g,s);
  shadow(295,154,17,4);
  if(s.people!==false){
   actor(g,296,153,'worker','down',0,false,'dusk');
   // 老师傅的鬓角、老花眼镜和围裙口袋。
   for(const x of [289,301])r(x,133,2,4,'#e4b995');
   for(const x of [291,297]){r(x,134,4,3,ink);r(x,134,3,2,'#bad6c6');p(x+1,135,'#534152')}
   r(295,135,2,1,ink);r(292,141,8,7,'#2b4e60');r(293,143,6,1,'#9b8580');
   r(297,141,1,4,red);
   if(s.flags.press_master){r(298,141,8,7,paper);r(299,143,6,1,red);r(299,145,4,1,'#7f5c5a')}
  }
  // 版车挂着师傅用来擦墨的毛巾。
  panel(308,132,20,20,'#274c59','#be8264','#20203b');
  for(const x of [310,323])oval(x,154,3,3,ink);
  r(306,130,23,4,ink);r(307,130,21,1,gold);
  r(316,130,9,16,'#b8ac8a');r(317,131,7,12,'#ded299');r(319,138,3,3,'#654756');
  for(const x of [310,319]){oval(x,128,4,2,ink);r(x-4,122,9,6,'#7b4651');oval(x,122,4,2,'#ec9656');oval(x,122,3,1,ink)}
  for(const [x,y] of [[67,31],[199,20],[374,22]]){
   shadeLamp(g,x,y);poly('#ffd06b19',x-12,y+4,x+12,y+4,x+54,148,x-57,148);
   glow(x,y+7,39,'#ffc66072');light(x,148,55,.46,'#ffb75121');
  }
 }
 function roll(g,x,y,w,h){
  const {r,p,oval,arc,band,shadow}=g;
  shadow(x,y,w+7,7);
  oval(x,y,w,7,ink);r(x-w,y-h,w*2+1,h,ink);
  oval(x,y-2,w-1,6,'#c4896d');band(x-w+1,y-h,w*2-1,h-2,'#c8856c','#db9f73','#ac725f');
  r(x-w+3,y-h,4,h,'#eaa96e');r(x-w+7,y-h,2,h,'#ffd888');
  r(x+w-6,y-h,5,h,'#804254');r(x+w-11,y-h,4,h,'#a8584a');
  oval(x,y-h,w,7,ink);oval(x,y-h,w-1,6,'#f5bf82');
  for(const size of [.5,.75,.9])arc(x,y-h,round((w-1)*size),round(6*size),'#ca8764');
  oval(x,y-h,6,3,'#86514f');oval(x,y-h,4,2,ink);
  r(x-w+4,y-h+11,12,9,'#fbdc92');r(x-w+5,y-h+13,9,2,red);r(x-w+6,y-h+16,7,1,'#976456');
 }
 function pressFront(g){
  const {r,p,line,poly,oval,panel,word,band,shadow,glow}=g;
  band(0,199,480,71,'#110b2800','#1711328b');
  shadow(36,251,112,19);roll(g,30,239,29,34);roll(g,78,246,24,34);
  roll(g,3,272,32,40);roll(g,57,274,25,34);roll(g,94,280,26,46);
  shadow(418,258,90,13);
  panel(380,225,106,42,'#274259','#b87053','#191832');
  panel(374,222,109,9,'#325962','#d09953','#12223e');
  for(const x of [387,422,461]){
   panel(x,235,27,25,'#21565c','#2f7267','#182139');r(x+3,241,21,4,ink);r(x+5,241,17,1,'#bc7353');
  }
  paperStack(g,377,222,28,5,true);paperStack(g,408,222,41,6,true);paperStack(g,448,222,33,6,true);
  paperStack(g,351,264,66,9,true);paperStack(g,388,268,39,8,true);
  panel(427,246,45,19,'#82464d','#ce8052','#532a44');word('留样',448,255,12,'#ffd490');
  glow(56,280,91,'#1510359f');glow(448,270,85,'#1710396f');
 }
 scenes.press=scene('press',press,pressBase,pressFront,pressMotion);

 function newsroomWall(g){
  const {r,p,line,path,poly,oval,arc,panel,word,band,rand,pick,glow,wire,light}=g;
  // 窗帘、百叶、拉绳与江上的反光。
  for(const x of [0,14,380,391]){
   poly(ink,x-3,2,x+14,2,x+8,74,x+14,113,x-3,117,x,71);
   poly('#553363',x-1,2,x+12,2,x+6,74,x+11,111,x-1,114,x+2,71);
   line(x+2,16,x+4,106,'#855080');line(x+7,17,x+4,80,'#3a2a58');
   r(x,72,10,4,'#c1795f');r(x+2,72,6,1,'#ffd17e');
  }
  for(let j=0;j<4;j++){
   const y=9+j*5;
   r(25,y,358,5,'#24213f');r(26,y+1,356,2,j<2?'#4d395d':'#78527b');
   r(26,y+3,356,1,'#977297');
  }
  for(const x of [35,120,283,372])r(x,8,1,21,'#191831');
  r(35,24,1,45,'#de8778');oval(35,69,2,3,'#ffb277');p(34,68,paper);
  poly('#9addff13',24,29,57,29,26,81);poly('#a8cbfd17',101,29,117,29,80,91,66,91);
  for(const x of [131,239,345]){
   panel(x,25,6,75,'#292448','#745784','#101530');
  }
  for(const [x,y,w] of [[28,96,28],[74,100,46],[56,94,27]])light(x,y,w,.38,'#70f4ff3f');
  // 稿签、传真的旧样张和贴在玻璃上的值班表。
  panel(160,47,79,58,'#814455','#c47a74','#392040');
  panel(163,50,73,52,'#996052','#582944','#efaa6b');
  for(let i=0;i<96;i++)r(166+rand(68),52+rand(46),rand(3)+1,1,'#6d33424d');
  for(const [x,y,w,h] of [[166,56,20,20],[185,60,23,26],[207,53,25,28],[214,79,18,19],[167,78,21,19]]){
   paperPage(g,x,y,w,h,red,true);r(x+4,y-1,w-11,2,'#ffc26eac');p(x+7,y-1,'#ffebc5');
  }
  panel(191,76,18,24,'#cd8385','#ffe2a3','#9d5363');
  for(let y=79;y<96;y+=3)r(193,y,12-rand(4),1,'#783951');
  // 台历的年份留在档案层，桌边撕到八月十七日。
  r(264,29,1,18,ink);panel(248,40,32,39,paper,'#fff9cb','#a96b68');
  r(249,41,30,10,'#c3374f');word('08',264,45,10,'#ffedac');
  word('17',264,61,17,'#4d3047');r(253,71,20,1,'#aa5260');r(256,74,14,1,'#a47968');
  for(const x of [252,274]){r(x,38,2,6,ink);r(x,38,1,4,'#efb980')}
  panel(301,47,91,73,'#613950','#a86d68','#342245');
  panel(304,49,85,68,'#241e3d','#12122b','#ad6357');
  for(let j=0;j<3;j++){
   const y=70+j*22;
   for(let x=307;x<380;){
    const w=rand(4)+6,h=12+rand(6);
    r(x,y-h,w,h,ink);
    r(x+1,y-h,w-2,h-1,pick(['#824764','#986b53','#366977','#60467b','#526389','#ba585a']));
    r(x+2,y-h+1,w-4,6,'#ffe1a1');r(x+3,y-h+2,1,3,'#9a5a56');
    r(x+2,y-4,w-5,1,'#302645');
    x+=w;
   }
   r(303,y,87,5,'#382444');r(304,y,85,2,'#945360');r(303,y,87,1,'#ed9471');
  }
  paperStack(g,307,47,36,4,true);paperStack(g,345,47,28,3);
  // 天花板上悬挂双管灯，光照在大样和编辑桌中间。
  for(const x of [158,240]){r(x,2,2,21,ink);r(x,5,1,16,'#a6657d')}
  panel(147,18,103,12,'#68455f','#c37b77','#2b2147');
  for(const y of [24,28]){r(149,y,99,4,ink);r(152,y+1,93,2,'#edffd6')}
  light(199,28,85,.47,'#9ffdd957');light(198,32,111,.78,'#feb1a92e');
  wire(12,-5,142,1,16,ink);wire(260,2,430,0,20,ink);
 }
 function worktable(g,x,y,w,h){
  const {r,p,poly,panel,line,shadow,rand}=g;
  shadow(x+w/2,y+h-1,w*.6,6);
  for(const u of [x+4,x+w-10]){panel(u,y+9,7,h-9,'#663653','#9a5554','#301d40');r(u-1,y+h-3,9,4,ink)}
  r(x+5,y+11,w-10,h-19,'#342141');
  for(let i=0;i<3;i++){
   const px=x+6+i*round((w-12)/3),b=round((w-12)/3);
   panel(px,y+19,b,h-22,'#7b3c4d','#be7053','#482041');r(px+3,y+25,b-6,3,ink);r(px+4,y+25,b-8,1,'#efa96c');
  }
  poly(ink,x+5,y,x+w-5,y,x+w,y+15,x+w,y+21,x,y+21,x,y+15);
  poly('#b15d55',x+6,y+1,x+w-6,y+1,x+w-1,y+16,x+1,y+16);
  for(let i=0;i<18;i++)r(x+5+rand(w-15),y+2+rand(13),rand(6)+2,1,'#ffa56a36');
  panel(x,y+15,w,7,'#82384b','#fa9762','#552240');
 }
 function bankLamp(g,x,y,flip){
  const {r,line,arc,oval,poly,glow,light}=g;
  const d=flip?-1:1;
  oval(x,y,12,3,ink);oval(x,y-1,10,2,'#9b5846');r(x-8,y-2,14,1,'#ffb962');
  r(x-2,y-31,6,30,ink);r(x-1,y-30,3,27,'#a35743');r(x-1,y-30,1,27,'#ffca73');
  oval(x,y-31,4,4,ink);oval(x,y-31,3,3,'#e49a53');
  line(x,y-32,x+d*13,y-40,ink,4);line(x,y-32,x+d*13,y-40,'#edad64',2);
  const a=x+d*14,b=y-36;
  poly(ink,a-15,b+4,a-12,b-4,a-6,b-7,a+7,b-7,a+13,b-4,a+16,b+4);
  poly('#2a776a',a-13,b+3,a-10,b-3,a-5,b-6,a+6,b-6,a+11,b-3,a+14,b+3);
  r(a-9,b-3,9,2,'#73c690');r(a-8,b-4,6,1,'#cef19b');r(a+6,b-2,4,4,'#22515d');
  r(a-15,b+3,31,3,ink);r(a-12,b+4,25,2,'#ffce62');r(a-9,b+5,19,2,'#ffffb1');
  r(a-10,b+6,1,9,'#e3945e');oval(a-10,b+15,1,2,gold);
  poly('#ffbb4930',a-12,b+7,a+12,b+7,a+32,y+9,a-34,y+9);
  glow(a,b+7,24,'#ffb63a85');light(a,y,39,.57,'#ffc45163');
 }
 function writer(g,s){
  const {r,p,line,path,oval,panel,poly,band,glow,light,word}=g;
  r(144,92,5,38,ink);panel(136,107,21,26,'#472752','#87425e','#25193b');
  if(s.people!==false){
   glow(148,99,21,'#ffbd7852');
   r(146,104,7,8,'#c56b57');
   poly(ink,136,118,137,112,143,108,154,108,162,112,163,118);
   poly('#2b707e',137,117,138,112,144,109,154,109,161,112,162,117);
   r(138,112,5,2,sky);r(156,111,3,2,'#ebb478');
   poly(paper,143,109,148,112,153,108,151,114,148,113,146,115);
   r(148,114,1,4,'#55beba');p(152,115,gold)
  }
  worktable(g,99,117,79,45);
  // 老式白色显示器、状态栏和输入法的小浮窗。
  r(108,118,24,5,ink);r(109,118,20,3,'#b08c88');
  panel(101,93,34,27,'#bda68e','#ffdfa2','#786576');panel(104,95,27,21,'#295287','#372f57','#f8c990');
  band(106,97,23,17,'#284c96','#48a8b7','#9bd9c8');
  r(108,99,17,11,'#d5efd9');r(108,99,17,2,'#5268a4');
  for(let j=0;j<3;j++)r(109,102+j*2,11+j%2*3,1,'#588f9b');
  r(117,108,10,4,'#345997');r(119,109,5,1,'#e9e6b3');r(106,112,22,2,'#234e6a');
  r(124,117,3,1,'#62f3af');r(131,97,2,15,'#907376');
  poly(ink,110,123,136,123,141,131,109,131);
  poly('#f0ca91',111,124,135,124,139,130,110,130);
  for(let j=0;j<3;j++)for(let i=0;i<8;i++)r(112+i*3,124+j*2,2,1,'#947771');
  r(125,128,8,1,paper);r(145,123,16,8,paper);r(146,124,11,1,red);r(146,127,7,1,'#985059');
  if(s.people===false){line(152,128,160,121,'#324560',2);line(152,128,160,121,'#579fb1')}
  panel(122,136,40,18,'#813045','#d7835e','#512042');word('向晚',142,144,12,paper);
  r(162,115,11,12,ink);r(163,116,8,10,'#fff1bc');r(164,121,6,2,'#3d6980');
  oval(166,116,4,2,'#ffd996');oval(166,116,3,1,'#713344');
  if(s.flags.editor_desk)r(145,126,9,2,red);
  glow(118,105,21,'#63fdf549');light(118,131,26,.46,'#4cceda6c');
 }
 function layoutDesk(g,s){
  const {r,p,line,path,poly,oval,arc,panel,word,glow,light,rand}=g;
  worktable(g,183,119,74,49);
  bankLamp(g,180,123,false);
  paperStack(g,224,121,26,4,true);
  poly(ink,191,110,245,110,255,144,181,144);
  poly('#593049',192,111,244,111,253,142,183,142);
  poly('#ffeab3',194,113,242,113,250,140,186,140);
  r(195,115,47,3,'#b63244');r(194,119,48,1,'#423346');
  r(196,115,4,2,paper);r(203,115,2,2,paper);r(206,115,8,2,paper);
  for(let i=0;i<4;i++){
   for(let j=0;j<8;j++)r(194+i*13-(j>>2),122+j*2,10-rand(4),1,'#8d6156');
  }
  r(204,121,22,13,'#966564');r(205,122,20,10,'#659091');
  r(205,129,20,3,'#35465f');r(206,130,17,1,'#b68d70');
  r(211,123,2,10,'#463755');r(209,125,9,2,'#5c4055');r(218,123,4,3,'#ffc773');
  r(207,135,18,1,'#49455c');
  for(const x of [192,237]){r(x,111,5,5,'#184656');r(x+1,111,2,3,'#7fcca9')}
  if(s.level>=3){
   // 红笔核过题名。只有玩家真的借出铅字，实物才压在这张大样上。
   line(194,137,224,134,red);path(red,197,135,199,131,201,134);
   if(s.borrowed&&s.flags.got_leadType&&!s.ending){
    r(218,122,19,18,'#58354d');panel(217,119,18,18,'#efc690','#fff8c4','#734451');
    word('拍',226,127,12,'#352741');r(218,137,16,2,'#a15c52')
    if(s.flags.lentType){r(217,142,16,3,'#ffebb2');r(218,143,12,1,'#a84041')}
   }
   arc(241,134,5,4,'#cf3740');r(239,133,5,2,'#ad393b');
  }else if(s.flags.editor_layout)arc(215,128,14,10,'#be4854');
  line(238,142,256,122,ink,3);line(238,142,256,122,'#f03041',2);p(238,142,'#f3cf94');
  r(196,146,44,15,'#49213f');r(197,147,42,13,'#67314b');
  word('大样',218,153,12,'#ffcc83');
  light(203,125,39,.69,'#ffcb642e');
 }
 function mailTable(g,s){
  const {r,p,line,path,poly,oval,arc,panel,word,glow,light}=g;
  worktable(g,261,117,60,41);
  panel(266,89,46,34,'#503059','#ae6674','#231c3e');
  for(const y of [92,102,112]){
   r(269,y,40,8,ink);
   for(let i=0;i<3;i++)r(271+i,y+2*i+1,32,1,['#c18882','#e6bf9a','#fcd793'][i]);
   r(301,y+1,5,3,y===102?red:'#3a7488');
  }
  panel(270,82,37,14,'#305961','#81a9a8','#273451');word('来信',288,88,12,paper);
  paperStack(g,266,132,16,3);
  r(280,125,30,14,ink);r(280,124,29,13,'#dcab89');
  if(s.ending==='xs'||s.ending==='cs'){
   r(282,126,25,9,'#824255');arc(295,130,6,4,'#b85b5d');r(291,129,9,2,red);
   r(296,102,10,5,'#ffdc99');r(297,103,8,1,'#d85744');
  }else{
   const kept=s.ending==='ch'||s.ending==='xh';
   r(279,120,31,17,ink);r(280,121,29,15,'#ffd39a');
   path('#8f5052',280,135,295,125,308,135);
   poly('#fff4bb',280,121,309,121,296,130,294,130);
   path('#c17056',280,121,294,130,296,130,308,121);
   oval(295,130,3,3,'#bd3342');r(294,129,3,1,'#f97e5c');
   if(kept||s.flags.editor_mail){r(282,122,3,10,'#4f7292');r(302,122,4,4,'#c45654')}
   glow(295,126,19,'#ffb35d42');
  }
  panel(277,141,33,12,'#be795c','#ebce8c','#67334f');
  r(281,144,25,5,'#fff1ba');r(283,146,15,1,'#a05d58');
  light(289,129,28,.66,'#e98b773e');
 }
 function phoneTable(g,s){
  const {r,p,line,path,poly,oval,panel,arc,glow,word,shadow}=g;
  worktable(g,331,116,62,45);
  paperStack(g,339,131,28,2);
  for(let i=0;i<9;i++){
   const t=i*.48,x=338+Math.sin(t)*5,y=113+i*3;
   arc(x,y,3,2,ink);p(x-1,y-2,'#daa56f');
  }
  path(ink,334,138,334,149,340,151,349,145,351,136);
  oval(364,135,23,4,'#392143');
  poly(ink,350,115,378,115,384,131,384,136,343,136,343,131);
  poly('#c3354b',351,116,377,116,382,131,345,131);
  r(345,131,37,4,'#88233d');r(346,131,35,1,'#ff7065');
  oval(364,125,10,6,'#702038');oval(364,125,9,6,'#fbd18c');oval(364,125,4,3,'#b03542');
  for(let i=0;i<10;i++)r(363.5+7*cos(i*.59),124+4*sin(i*.59),2,2,ink);
  r(362,124,5,2,'#ffe699');
  // 话筒的两端略向下垂，卷线垂在桌沿。
  for(const x of [347,372]){oval(x+4,114,6,5,ink);oval(x+4,113,5,4,'#c53046');r(x,115,9,2,'#901f40')}
  r(348,106,32,8,ink);r(349,107,30,6,'#ce2d46');r(350,107,27,2,'#ff7159');r(355,112,17,2,'#83203c');
  r(349,109,3,2,'#ffb174');r(371,108,3,1,'#ffc38b');
  panel(345,139,36,16,'#49213e','#a75055','#341330');word('版务',363,146,12,paper);
  if(s.flags.editor_phone){r(336,122,14,9,paper);r(338,124,8,1,red);r(338,127,5,1,'#775053')}
  glow(378,117,30,'#ff365329');
 }
 function plant(g,x,y,size){
  const {r,p,line,poly,oval,shadow,rand,pick}=g;
  shadow(x,y,size*.6,4);
  poly(ink,x-10,y,x-14,y-23,x+14,y-23,x+11,y);
  poly('#93445c',x-9,y-2,x-12,y-21,x+12,y-21,x+9,y-2);
  line(x-10,y-18,x-8,y-3,'#d57564',2);r(x+4,y-19,4,16,'#653555');
  oval(x,y-22,15,5,ink);oval(x,y-23,14,4,'#d28171');oval(x,y-23,12,3,'#45213c');
  for(let i=0;i<12;i++){
   const a=PI+i/11*PI,d=size*(.5+rand(5)*.13);
   const u=round(x+cos(a)*d*.66),v=round(y-29+sin(a)*d);
   const k=mix(x,u,.33),h=mix(y-26,v,.55);
   line(x,y-23,k,h,'#224350',2);
   poly(ink,k,h,(k+u)/2-7,(h+v)/2-7,u,v-4,u+3,v+4,(k+u)/2+5,(v+h)/2+5);
   poly(pick(['#235556','#2e6d6a','#294c5f','#448679']),k,h,(k+u)/2-6,(h+v)/2-6,u,v-3,u+2,v+3,(k+u)/2+4,(h+v)/2+4);
   line(k,h,u,v,i%3?'#6bb586':'#77bca6');
  }
 }
 function editorBase(g,s){
  const {r,p,line,path,poly,panel,word,glow,light,band,rand,pick}=g;
  interior(g,true);newsroomWall(g);exitDoor(g,true,'报亭');
  for(const [x,y,w] of [[36,157,19],[59,152,39],[100,155,21],[138,154,32]]){
   poly('#7395d924',x,y,x+w,y,x+w+31,y+50,x+13,y+50);
   line(x+2,y+36,x+12+w,y+36,'#90cbe63b');
  }
  light(209,189,99,.38,'#ff8a6c42');
  r(0,114,97,9,'#262045');
  for(let x=30;x<93;x+=7){r(x,109,5,26,'#503c65');r(x,109,1,25,'#8d7291')}
  panel(23,134,73,5,'#614968','#a27588','#25173c');
  plant(g,28,155,36);
  for(let i=0;i<26;i++){
   const a=25+rand(437),b=157+rand(100);
   r(a,b,rand(7)+1,1,pick(['#d78b7b42','#34223f51','#eda48d39']));
  }
  // 从编辑桌旁延伸出去的电话线压在地毯边的线槽里。
  path(ink,379,151,409,157,416,167,414,176,403,182,399,192,424,208,445,212,472,226);
  path('#874c74',379,152,409,158,416,168,414,177,403,183,399,193,424,209,445,213,472,227);
  panel(452,145,22,9,'#766782','#f6b18c','#35264f');
  for(const x of [455,461,467]){r(x,147,4,4,ink);r(x+1,148,1,2,'#edc788')}
  writer(g,s);layoutDesk(g,s);mailTable(g,s);phoneTable(g,s);
  for(const x of [174,322]){r(x,157,6,4,ink);r(x+1,157,4,2,'#764466')}
  light(158,170,53,.43,'#ee916f30');light(364,163,43,.34,'#ee4b5761');
  glow(94,43,52,'#c286c920');glow(18,160,81,'#6e8bed1f');
 }
 function editorFront(g){
  const {r,p,line,path,poly,panel,oval,band,shadow,glow,light}=g;
  band(0,200,480,70,'#140e2f00','#100b2c7a');
  // 前排工位。屏幕后壳的散热孔和条码朝向玩家。
  shadow(33,256,112,18);
  poly(ink,-3,219,107,219,131,251,131,270,-4,270);
  poly('#673957',0,220,106,220,130,254,0,254);
  panel(-4,254,137,14,'#4a2749','#915369','#291737');
  panel(18,232,45,11,'#62506c','#e5a282','#352846');
  poly(ink,1,204,11,197,61,197,72,204,71,236,2,236);
  poly('#774e64',3,204,12,198,60,198,69,204);
  panel(2,203,69,34,'#76607a','#d69578','#352649');
  panel(9,209,55,25,'#664a65','#8c6a7c','#402743');
  for(let i=0;i<16;i++){
   r(12+i*3,212,2,7,'#34223f');r(12+i*3,219,2,1,'#a07989');
  }
  r(16,223,20,7,'#dfa37e');for(let i=0;i<8;i++)r(18+i*2,224,1,4,'#724056');
  r(49,225,10,5,ink);path(ink,54,226,60,239,68,248,89,253,116,270);
  path('#d37a76',55,226,61,239,69,248,90,253,117,270);
  paperStack(g,72,239,33,5,true);
  r(106,228,12,18,ink);r(107,229,10,15,'#1c585c');r(108,230,2,13,'#559582');
  oval(112,229,6,2,'#417585');oval(112,229,4,1,'#1a213b');
  for(let i=0;i<4;i++)line(110+i,230,106+i*4,212+i%2*6,[red,gold,sky,'#df4677'][i],2);
  // 右侧一排暖色木椅和打好包的晚班稿样。
  shadow(412,262,72,12);
  panel(360,240,128,30,'#6a3652','#df806a','#3a2041');
  panel(356,234,130,12,'#844260','#ea986c','#3c1f41');
  paperStack(g,360,235,39,7,true);paperStack(g,396,235,31,6);
  for(const x of [389,401,414]){r(x,236,7,31,ink);r(x+1,237,3,30,'#75415a')}
  panel(374,228,58,26,'#6a324f','#cc6d60','#2a1d3d');
  panel(377,231,52,19,'#9b4d58','#e9986c','#612545');
  for(const x of [387,402,416]){oval(x,240,2,2,'#773a50');p(x,241,'#f4a26c')}
  plant(g,463,278,35);
  glow(410,280,99,'#140f3284');glow(23,246,87,'#150d395a');
 }
 // 她坐在显示器右边。手腕落在校样上，抬眼时笔跟着停。
 function editProof(g,s){
  if(s.people===false)return;
  const {c,r,p,line,oval,poly}=g;
  const t=s.t%5.6,up=t>3.45&&t<5,blink=t>3.25&&t<3.45||t>4.96&&t<5.12;
  const skin='#ffc38b',lit='#fff1be',shade='#d4735b';
  // 反光在左，台灯的暖边在右。发髻别着红头铅笔。
  c.save();c.translate(0,up?-2:0);
  oval(154,87,6,6,ink);oval(154,87,5,5,'#543554');
  r(154,82,4,1,'#b96a68');r(157,83,2,3,'#ed9d67');
  line(148,91,162,82,ink,3);line(148,91,162,82,gold);
  r(161,81,3,2,'#ef5a51');
  oval(149,97,12,12,ink);oval(149,96,11,10,'#442b50');
  r(141,88,7,2,'#745173');r(139,91,4,2,'#7f6584');
  r(138,93,1,6,'#92cbcd');r(156,89,2,2,'#b45b55');
  r(158,91,1,6,'#f39261');r(159,98,1,6,'#cb7961');
  oval(148,100,9,8,shade);oval(147,100,8,7,skin);
  r(140,98,2,5,lit);r(143,105,7,2,skin);
  r(155,99,3,4,skin);p(157,102,shade);r(156,104,2,2,gold);
  poly('#402744',139,96,140,92,150,89,156,93,157,100,151,94,143,97,145,94);
  r(144,92,4,1,'#935c68');r(152,94,2,1,'#a05d5e');
  // 蓝光只压在镜框上沿，露出眼睛。
  for(const x of [140,148]){
   r(x,97,7,5,ink);r(x+1,98,5,3,lit);
   line(x+1,97,x+3,97,sky);p(x+1,98,'#fff');
   if(blink)r(x+2,100,3,1,ink);
   else r(x+(up?3:2),up?98:99,2,2,ink);
   r(x+2,103,3,1,'#f39475')
  }
  r(146,98,3,1,ink);r(155,98,2,1,ink);
  r(146,104,3,1,'#ac4e50');if(up)p(149,103,shade);
  c.restore();
  const stroke=up?0:round(2*sin(t*7)),x=147+stroke,y=up?119:123;
  // 两边的袖口搭在桌沿，左手按着稿，右手改字。
  line(140,114,139,120,ink,5);line(140,114,139,120,'#358790',3);
  line(139,120,x-2,y-1,ink,5);line(139,120,x-2,y-1,'#85d6bd',3);
  line(158,114,159,121,ink,5);line(158,114,159,121,'#338493',3);
  r(156,120,6,3,'#a2e6c6');r(156,123,5,3,shade);r(156,123,5,2,skin);
  line(x-5,y-9,x+3,y+4,ink,3);line(x-5,y-9,x+3,y+4,'#fa4e42');
  p(x+3,y+4,'#762537');r(x-3,y-2,5,4,shade);r(x-3,y-2,5,3,skin);r(x-2,y-2,3,1,lit)
 }
 function editorMotion(g,s){
  editProof(g,s);
  const {r,p,line,poly,glow,light,windowBox}=g,t=s.t;
  windowBox(37,35,92,63,()=>{
   const boat=round(139-(t*6)%124);
   poly(ink,boat-8,86,boat+9,86,boat+6,89,boat-5,89);
   r(boat-3,82,8,4,ink);r(boat-1,83,4,2,'#ffcb6c');r(boat,79,1,4,ink);
   p(boat,80,'#ff704a');r(boat+8,90,9,1,'#f2c8b4');r(boat+10,92,6,1,'#947dcf');
   for(let i=0;i<17;i++){
    const a=43+(i*17)%73,u=round(a+sin(t*2+i)*3),y=80+i%8*2;
    if(u<70||u>=74)r(u,y,2+i%4,1,i%3?'#ffddb660':'#8ea8edb8');
   }
   const x=round(27+t*14%108);
   r(x,66,6,3,ink);r(x+4,67,2,1,paper);p(x,67,'#ff4759');
   if(sin(t*3)>.3){p(113,43,'#ff9271');glow(113,43,4,'#ff785fb3')}
  });
  const u=round(109+(t*6)%10);
  r(u,107,1,1,'#378a80');r(106,98+round((t*7)%14),23,1,'#b3fffb28');
  if(sin(t*4)>.3)r(124,117,3,1,'#adff95');
  for(let j=0;j<3;j++){
   const y=round((t*7+j*5)%15);
   r(166+sin(y*.65)*1.5,113-y,2,2,y>10?'#ffdfb020':'#ffe9bd65');
  }
  const on=!s.flags.editor_phone&&sin(t*3.2)>.61;
  r(378,125,2,2,on?'#f6fc82':'#bc693d');
  if(on)glow(378,125,8,'#ffc645a7');
  dust(g,t,true);
 }
 scenes.editor=scene('editor',editor,editorBase,editorFront,editorMotion);
})();
