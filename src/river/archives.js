'use strict';
// 北栈冲印店与资料室。相纸只在暗房显影，资料室里留下的是取件底联。
(()=>{
 const W=window.QCWorld ||= {},scenery=W.scenery ||= {};
 const darkroom={
  spawn:[355,223],walk:[22,134,457,247],
  blocks:[[22,134,309,143],[321,134,365,141],[383,134,457,142],
   [22,166,97,210],[137,163,317,211],[396,203,457,247],[22,234,80,247]],
  spots:{bath:[232,183],clip:[131,74],lamp:[251,54],tin:[60,188],ding:[343,127],exit:[430,98]},
  approach:{bath:[232,224],clip:[131,151],lamp:[251,151],tin:[60,223],ding:[343,151],exit:[430,151]}
 };
 const archive={
  spawn:[164,224],walk:[22,135,458,246],
  blocks:[[22,135,195,145],[209,135,232,154],[339,135,458,143],[22,172,109,211],
   [237,166,359,210],[387,196,458,246],[22,232,83,246]],
  spots:{case:[66,92],paper:[60,184],box:[295,182],wang:[220,139],tape:[159,92],exit:[384,101]},
  approach:{case:[66,155],paper:[60,224],box:[295,224],wang:[220,175],tape:[159,155],exit:[384,155]}
 };
 const {sin,cos,PI,floor,round,min,max,abs,sqrt}=Math;
 const ink='#19162e',violet='#33213e',blue='#36395a',wine='#612746',cherry='#ac3948',red='#e95147',
  gold='#ffaa58',peach='#ffce88',cream='#fff4cd',paper='#eac495',teal='#36817c',mint='#97e2ca',
  sky='#a4d4ec',wood='#764052',sun='#ffe387',roseTint='#ff7166';
 const clamp=(a,l=0,h=1)=>max(l,min(h,a));
 const ease=(t,a,b)=>{const k=clamp((t-a)/(b-a));return k*k*(3-2*k)};
 const blend=(x,y,k)=>round(x+k*(y-x));
 function pen(c,seed){
  const g=W.ink(c,seed),{p,r,line:l,oval:o,grad,panel,rand}=g;
  function roundel(x,y,w,h,bg,edge=ink){
   o(x,y,w,h,edge);o(x,y,max(1,w-1),max(1,h-1),bg);
  }
  function stripe(x,y,w,h,...colors){r(x,y,w,h,grad(y,h,...colors))}
  function light(x,y,w,h,col){
   c.save();c.translate(round(x),round(y));c.scale(1,h/w);g.glow(0,0,w,col);c.restore();
  }
  function spark(x,y,size,col){r(x-size,y,2*size+1,1,col);r(x,y-size,1,2*size+1,col)}
  function lineSag(x,y,u,v,k,col=ink){
   const h=i=>{const q=(i-x)/(u-x);return round(y+q*(v-y)+k*4*q*(1-q))};
   for(let j=x+1;j<=u;j++)l(j-1,h(j-1),j,h(j),col);
   return h;
  }
  function plank(x,y,w,h,bg,hi,lo){
   panel(x,y,w,h,bg,hi,lo);
   for(let j=0;j<w*h/51;j++){
    const a=x+rand(w-5)+2,b=y+rand(h-4)+2;
    r(a,b,min(x+w-a-2,2+rand(10)),1,j%3?lo+'60':hi+'70');
   }
  }
  function at(x,y,fn){
   c.save();c.translate(round(x),round(y));fn();c.restore();
  }
  return {...g,l,o,roundel,stripe,light,spark,lineSag,plank,at};
 }
 function surface(draw,seed,s){
  const el=W.paperCanvas();
  draw(pen(el.getContext('2d'),seed),s);return el;
 }
 // 按脚底和工作台前沿分层。演出独立计时，拖动到任意时刻都能重新绘制同一帧。
 function room(layout,state,background,life,furniture,table,edge,depth,finalShot){
  let current,back,desk,near,outside;
  function paint(c,e={}){
   const s=state(e),key=JSON.stringify(s);
   if(key!==current){
    back=surface((g,state)=>{outside=background(g,state)},1221,s);
    desk=surface(furniture,96,s);near=surface(edge,2206,s);
    current=key;
   }
   const t=s.finale?clamp(e.still?14:e.t||0,0,14):e.still?2.3:e.t||0;
   const g=pen(c,215),front=e.layer==='front';
   c.save();c.imageSmoothingEnabled=false;
   if(!front){outside?.(g,t);c.drawImage(back,0,0);life(g,t,s,e)}
   if(front===(s.finale||(e.y??layout.spawn[1])<depth)){
    c.drawImage(desk,0,0);table(g,t,s,e);
   }
   if(front){c.drawImage(near,0,0);if(s.finale)finalShot(g,t)}
   c.restore();
  }
  return {layout,paint};
 }
 function pin(g,x,y,col){
  g.roundel(x,y,2,2,col,wood);g.p(x,y-1,cream);
 }
 function slip(g,x,y,w,h,bg=paper,color=wood){
  const {r,p}=g;
  r(x-1,y,w+2,h+1,ink);r(x,y,w,h,bg);
  r(x+2,y+2,w-4,2,color);
  for(let j=6;j<h-1;j+=3)r(x+2,y+j,w-4-j%5,1,blue+'a3');
  p(x+1,y+1,cream);
 }
 function filmReel(g,x,y,w,a=0,base='#686588'){
  const {o,roundel,p}=g;
  roundel(x,y,w,w,base);o(x,y,w-2,w-2,ink);o(x,y,w-3,w-3,base);
  for(let i=0;i<5;i++){
   const u=x+round(.56*w*cos(a+i*PI*.4)),v=y+round(.56*w*sin(a+i*PI*.4));
   o(u,v,round(w*.2),round(w*.2),ink);p(u,v+round(.2*w)+1,peach);
  }
  roundel(x,y,3,3,gold);p(x,y,ink);
 }
 function receiptClip(g,x,y){
  const {r,p,l}=g;
  r(x-2,y-3,6,10,ink);r(x-1,y-2,4,8,'#d0614e');
  r(x,y-2,2,7,peach);p(x+1,y+1,wood);l(x-1,y+5,x-2,y+7,gold);
 }
 // 墙脚透视砖缝向前变疏。亮处能看到釉面，暗处只有地缝与划痕。
 function tiles(g,night){
  const {r,p,l,poly,rand,pick,stripe}=g;
  const colors=night?['#71314a','#52223d','#301c36','#271934']:['#ac8171','#b8866e','#815568','#583f5d'];
  stripe(0,129,480,141,...colors);
  for(let i=0;i<8;i++){
   const y=130+i*9+i*i*2,h=11+4*i;
   r(0,y,480,1,night?'#4d1530':'#49354cb0');r(0,y+1,480,1,night?'#ef6d5d48':'#fcd3977c');
   for(let j=-10;j<10;j++){
    const x=240+j*(33+5*i),w=33+i*5,a=x+5*j;
    poly(pick(['#33133922','#f6845b20','#30163224','#ffdd8d12']),x,y+1,x+w,y+1,a+w+5,y+h,a,y+h);
    l(x,y+1,a,y+h,night?'#260f2d93':'#49273f61');
    if(!rand(5))l(x+6,y+2,x+10,y+5,night?'#5d2545':'#745368');
   }
  }
  for(let i=0;i<770;i++){
   const x=rand(477),y=130+rand(141);
   r(x,y,rand(6)+1,1,pick(['#38193f47','#fee0b327','#250f2c30']));
   if(!rand(7))p(x+1,y+1,'#ffc2844b');
  }
 }
 function glints(g,t,x,y,w,h,bright,amount){
  const {p,l}=g;
  for(let j=0;j<amount;j++){
   if(sin(t*1.35+j)<.05)continue;
   const u=x+(j*59)%w+round(4*sin(t*.4+j)),v=y+floor((j*61+t*(2+j%4))%h);
   if(j%5)p(u,v,bright);else l(u,v,u+1,v,bright);
  }
 }

 // 暗房，沿着相纸的去向，从放大机到显影盆，最后到晾片绳。
 function labShell(g){
  const {r,p,l,o,poly,rand,pick,plank,lineSag,stripe,light}=g;
  stripe(0,0,480,138,'#1e122c','#4f1934','#771f3a','#401835');
  for(let j=0;j<630;j++){
   const x=rand(478),y=rand(131);
   r(x,y,rand(5)+1,1,pick(['#15162e69','#c165692e','#d84d553b']));
  }
  for(let y=73;y<137;y+=11)for(let x=(y%2)*8-16;x<479;x+=16){
   r(x,y,15,10,pick(['#66213d','#6b2441','#54213b','#7e2441']));
   r(x+1,y+1,12,1,'#f85a553a');p(x+1,y+2,'#e1544d80');
  }
  tiles(g,true);
  poly('#af323941',0,130,307,130,348,203,60,201);
  poly('#e2363543',204,132,295,132,326,270,127,270);
  light(243,169,193,84,'#ff4d3860');
  light(255,106,193,155,'#ef323a8a');light(163,104,119,103,'#d1323f82');
  light(355,145,69,56,'#f05d4546');
  for(const [x,y,w,h] of [[157,139,161,9],[49,202,64,12],[224,208,113,11],[436,239,53,14]])o(x,y,w,h,'#200d26a8');
  for(const x of [5,95,211,307,379,466])plank(x,2,9,132,'#4f1738','#a24152','#311729');
  for(const y of [0,10])plank(0,y,480,11,'#3a1933','#833053','#191226');
  for(const x of [2,23,372]){
   r(x,0,5,129,ink);r(x+1,0,3,127,'#82324b');r(x+3,1,1,126,'#c23e47');
   for(let y=18;y<124;y+=49){r(x-2,y,9,5,ink);r(x-1,y+1,7,2,'#a9595a')}
  }
  lineSag(0,8,220,1,20,ink);lineSag(94,1,311,5,20,wine);lineSag(253,9,479,-13,41,ink);
  lineSag(17,1,284,1,29,ink);
  for(let j=0;j<3;j++){
   const x=225+19*j;
   l(x+3,136,x-38,217,'#eb49352d',7);
  }
 }
 // 五寸试印按后窗的构图重画。船和椅背在远处，右边的窗扣挡住一截雨衣。
 function proof(g,stage){
  const {r,o,p,l,poly,stripe}=g;
  r(-1,-1,98,43,'#602442');r(0,0,96,41,stage===3?cream:'#ffc397');
  if(!stage){
   stripe(2,2,92,35,'#ffd29e','#ffe0ae','#f5ac83');return;
  }
  stripe(2,2,92,34,'#46529e','#b36e98','#ffa776','#ffe48e');
  o(46,10,5,5,sun);
  for(let i=0;i<5;i++)r(7+i*14,7+i*4%6,9,1,'#ffdb966b');
  g.lineSag(2,2,91,4,4,blue);g.lineSag(2,4,91,6,4,blue);
  stripe(2,16,91,16,'#f89778','#79548c','#674569');
  for(let i=0;i<30;i++)r(3+i*19%85,17+i*7%8,1+i%4,1,'#ffdf928e');
  poly(ink,22,20,51,20,48,23,25,23);r(25,18,23,3,cream);r(28,16,17,3,'#fdba7e');
  r(33,14,2,3,cherry);r(41,13,1,3,blue);
  for(let j=0;j<7;j++)r(26+j*3,18,2,1,blue);
  r(2,23,91,13,'#6d486d');r(2,23,90,1,ink);
  for(let x=9;x<90;x+=10)r(x,22,1,4,blue);
  for(const x of [7,49])r(x,24,2,12,ink);
  for(let j=0;j<4;j++){
   r(2,25+j*2,53,2,ink);r(2,25+j*2,53,1,j===3?'#ed9c67':'#c36b61');
  }
  if(stage>=2){
   for(const x of [70,78])r(x,31,4,4,ink);
   poly(ink,68,32,70,21,69,17,72,13,78,13,81,19,80,21,83,32);
   poly(gold,69,31,72,20,70,17,73,14,78,14,80,19,79,20,82,31);
   o(75,17,4,3,'#ffde42');r(71,19,2,2,violet);
   poly('#ffca2b',72,21,75,23,79,21,82,30,70,30);
   l(70,29,80,29,cream);l(70,20,76,21,cherry);
   l(61,17,59,35,ink,2);l(67,17,68,34,ink);
   for(let y=17;y<31;y+=2){r(58,y,11,2,ink);r(58,y,10,1,'#ff5749');p(60,y,sun)}
   l(72,22,67,24,'#ffdc53',2);p(66,24,peach);
  }
  r(2,2,2,34,ink);r(87,2,7,34,ink);r(88,2,5,34,wood);r(88,2,1,33,'#cf7844');
  r(85,14,7,12,ink);r(86,15,5,10,wood);r(78,18,14,4,ink);
  r(79,19,12,2,'#ab684e');r(80,19,10,1,peach);
  for(const y of [16,23]){o(88,y,1,1,gold);p(88,y,ink)}
  r(2,33,92,3,ink);r(2,33,92,1,'#8e574f');r(7,34,17,1,violet);
  if(stage===1)r(2,2,92,34,'#ffa17abe');
  if(stage===2)r(2,2,92,34,'#c643466c');
  r(3,38,6,1,wood);for(let x=12;x<18;x+=2)r(x,37,1,2,violet);
 }
 let printCopy;
 function printOnLine(g,i,t,stage){
  const {r,l,p,o,poly,stripe}=g;
  const x=84+i*31,y=57-round(((x-115)/21)**2);
  const offset=round(1.7*sin(t*1.7+i*2));
  g.at(x+offset,y,()=>{
   r(-13,1,29,26,ink);r(-13,1,28,25,stage===3?cream:'#ffba8c');
   if(stage===3&&(i===1||i===2)){
    if(!printCopy){
     printCopy=W.paperCanvas(96,41);proof(pen(printCopy.getContext('2d'),26),3);
    }
    g.c.drawImage(printCopy,-12,4,26,18);
   }else{
    stripe(-11,3,24,18,i%2?'#702348':blue,i%2?'#b33353':'#c44858','#ff895c');
    o(6,9,3,3,sun);r(-11,16,24,5,violet);
    if(i===1){
     for(const a of [-8,-1,6]){o(a,12,3,3,ink);r(a-2,14,5,5,'#a43452');p(a,11,peach)}
    }else if(i===2){
     for(const a of [-7,1])r(a,7,2,12,ink);
     l(-6,8,1,16,blue);l(-6,16,1,8,blue);r(-9,6,14,5,wine);
    }else if(i===3){
     r(-7,8,2,10,violet);r(7,7,1,11,violet);g.lineSag(-7,9,8,8,2,violet);
     r(-4,11,4,6,cream);r(2,11,3,4,cherry);r(-11,19,24,2,ink);
    }else{
     poly(violet,-11,16,-4,11,4,17,13,12,13,21,-11,21);
     r(-6,15,7,3,cream);r(-7,18,10,1,cherry);p(-4,16,blue);
    }
    r(-10,23,8,1,'#b66664');
   }
   poly('#cc7464',9,25,15,21,15,26);p(-12,2,cream);
  });
  receiptClip(g,x,y);
 }
 function bottle(g,x,y,h,col,label,large=false){
  const {r,l,p,o,poly}=g;
  const w=large?9:6;
  poly(ink,x-w,y,x-w,y-h+7,x-4,y-h+3,x+4,y-h+3,x+w,y-h+7,x+w,y);
  r(x-w+1,y-h+7,2*w-2,h-8,col);r(x-4,y-h+3,8,6,col);
  r(x-5,y-h,10,5,ink);r(x-4,y-h+1,8,2,label);
  r(x-w+1,y-h+8,2*w-2,h-10,'#210d2a63');
  r(x-w+2,y-h+7,2,h-10,'#ffe88e4e');p(x-3,y-h+6,cream);
  r(x-w+2,y-11,2*w-4,7,label);r(x-w+3,y-10,2*w-6,2,wine);
  if(large)r(x-w+5,y-7,5,1,violet);
 }
 function enlarger(g){
  const {r,p,l,o,roundel,panel,poly,lineSag,light}=g;
  lineSag(6,39,54,53,30,ink);lineSag(6,40,54,54,30,'#8b465b');
  panel(27,37,10,79,blue,'#ac7381',ink);
  for(let y=45;y<113;y+=4)r(29,y,3,1,ink);
  panel(19,108,60,10,'#60223f','#e77e60',ink);
  panel(40,107,31,7,peach,'#ffdd9a',wine);
  panel(24,52,36,13,'#633761','#c06163',ink);
  roundel(26,58,6,6,'#a54759');o(26,58,3,3,ink);
  roundel(55,48,13,9,'#8c4a61');panel(39,47,33,20,blue,'#ac7280',ink);
  r(41,51,5,13,'#574960');r(61,51,8,12,ink);
  for(let i=0;i<4;i++)r(62,52+i*3,5,1,'#b55364');
  for(let y=67;y<85;y+=4){
   r(43,y,25,5,ink);r(44,y,23,2,'#69566c');r(46,y,4,1,'#b47574');
  }
  panel(36,84,40,7,wine,'#a96873',ink);r(45,89,21,5,ink);
  r(46,92,19,5,blue);r(44,95,23,3,ink);r(46,97,19,1,peach);
  poly('#ffd98365',46,98,65,98,78,112,33,112);
  light(55,109,32,18,'#ff994f7a');
 }
 function redLight(g){
  const {r,l,p,o,roundel,poly,light,stripe}=g;
  r(248,0,5,37,ink);r(251,0,1,35,cherry);
  for(const y of [18,25,31])r(246,y,9,3,wine);
  roundel(250,54,14,18,'#be2c39');o(250,55,12,15,'#ff3b32');
  stripe(240,49,20,14,'#ff3636','#ff5941','#ffbc71');
  o(248,55,4,8,'#ff8649');r(244,51,2,7,peach);
  for(const x of [237,242,257,262]){
   l(x,46,x+(x<250?4:-4),66,ink,2);
  }
  r(237,64,27,3,wine);r(242,67,17,3,ink);
  poly(ink,221,48,238,35,242,29,259,29,263,35,280,48);
  poly('#772947',225,46,240,35,243,30,258,30,261,35,276,46);
  poly('#cd3547',231,45,241,36,249,35,246,45);
  r(223,46,55,2,cherry);r(226,48,49,1,gold);
  light(250,55,111,106,'#fe15246b');light(250,56,58,68,'#fe332cb7');light(251,59,21,25,'#ffe38b6a');
  poly('#ff402135',230,50,270,50,329,146,157,146);
 }
 function drape(g){
  const {r,p,o,l,poly,stripe,plank,light}=g;
  plank(386,33,79,109,'#71334b','#c44c4e',ink);
  stripe(392,39,66,96,'#1b172e','#351b38','#77405c','#ef7756');
  poly('#849cdf24',416,132,437,132,351,246,325,241);
  for(let i=0;i<2;i++){
   for(let j=0;j<96;j++){
    const w=34-round(3*sin(j*.031))+(i?-1:2),x=i?458-w:392;
    r(x,39+j,w,1,ink);
    const d=round(2*sin(j*.06+i));
    for(let k=0;k<4;k++){
     const a=x+3+k*6+round(d*k/3);
     r(a,39+j,4,1,i?'#31223f':'#472342');p(a,39+j,i?'#67415c':'#86304b');
    }
    p(i?x:x+w-1,39+j,j<58?'#72527b':j<82?'#bb5a69':'#ffad83');
   }
   const x=i?445:407;
   l(x,43,x+4,88,ink,2);r(x-4,87,11,6,ink);r(x-3,88,9,3,'#ac665d');
   r(x-2,91,7,4,wine);p(x,90,peach);
  }
  r(384,38,84,5,ink);
  for(let i=0;i<7;i++){
   const x=396+10*i;r(x,37,4,8,wine);p(x,38,gold);
  }
  plank(384,134,83,8,'#804056','#da6b66',ink);r(392,135,65,1,peach);
  light(425,132,30,32,'#ff8c4c44');
 }
 function workbench(g){
  const {r,p,l,o,plank,panel,poly,roundel,lineSag,light}=g;
  for(const x of [19,140,283])plank(x,119,13,25,'#7c2840','#d97553',ink);
  plank(9,111,292,17,'#76213e','#d76b53',ink);r(11,113,288,5,'#a13c4c');
  plank(41,126,82,15,'#63223e','#af555a',ink);panel(75,129,14,6,'#e19162',sun,wine);
  for(let i=0;i<6;i++){
   const x=157+i*19;panel(x,127,17,13,i%2?'#76213d':'#432440','#ba585a',ink);
   r(x+5,129,8,5,'#e58365');r(x+7,131,5,1,wood);
  }
  enlarger(g);
  for(const [x,y,h,col,b] of [[87,116,22,red,gold],[104,114,27,teal,mint],[116,117,21,blue,peach],[134,115,23,cherry,'#a5dace']]){
   bottle(g,x,y,h,col,b,x===104);
  }
  // 双镜头老相机，留着给来店里写招牌的小朋友看。
  panel(151,89,26,27,blue,'#e39b78',ink);
  for(const y of [96,108]){
   roundel(164,y,6,6,'#9f616f');o(164,y,4,4,ink);o(164,y,2,2,teal);p(163,y-1,cream);
  }
  r(152,87,17,3,wine);r(154,86,5,2,'#bf7673');lineSag(176,94,188,105,13,ink);
  panel(205,101,63,17,'#79374d','#fa8054',ink);r(208,104,57,10,wine);
  r(211,105,51,4,'#e86251');r(217,108,37,1,peach);
  panel(222,80,14,25,'#723949','#e89173',ink);
  l(224,81,237,81,ink,4);l(225,82,237,82,peach);r(232,83,6,14,wine);
  poly('#f4a37e',230,92,238,92,238,96,232,96);p(233,93,cream);
  // 水龙头的弯颈和十字阀门。
  l(236,99,256,99,'#ad5452',3);r(251,86,6,15,ink);r(252,86,3,12,'#ae6467');
  r(248,88,13,3,wine);r(248,88,12,1,peach);
  for(const a of [272,288])bottle(g,a,115,a===272?26:32,blue,a===272?cream:roseTint);
  light(239,102,67,36,'#ff913731');
 }
 function lab(g,s){
  const {r,l,o,plank,roundel,panel,lineSag,light}=g;
  labShell(g);drape(g);
  plank(313,25,56,72,'#672749','#a94853',ink);
  roundel(341,49,22,22,'#aa4a54');roundel(341,49,19,19,'#ffb279');
  for(let j=0;j<12;j++){
   const a=j*PI/6;l(341+13*cos(a),49+13*sin(a),341+16*cos(a),49+16*sin(a),wine,2);
  }
  l(341,49,331,44,ink,2);l(341,49,345,37,ink);
  o(341,49,2,2,wine);
  for(const x of [316,338,353])slip(g,x,73,13,21,x===338?sky:paper);
  lineSag(20,31,209,31,23,ink);lineSag(21,34,212,34,23,'#be5151');
  for(const x of [39,199])receiptClip(g,x,44);
  workbench(g);redLight(g);
  if(s.asked)slip(g,181,108,14,12,cream);
  light(50,129,80,32,'#8a192746');light(34,17,76,80,'#1b123b61');
 }
 function darkLife(g,t,s,e){
  const {r,p,o,l,spark,light}=g;
  for(let i=0;i<4;i++)printOnLine(g,i,t,s.dev);
  const fall=t*1.4%1,y=96+round(fall*fall*11);
  r(234,y,1,2,mint);p(235,y+1,cream);
  if(fall>.78){o(234,108,2+round(3*fall),1,peach);r(231,108,7,1,red)}
  const clock=t*PI/30;
  l(341,49,341+round(15*sin(clock)),49-round(15*cos(clock)),cherry);
  glints(g,t,175,57,138,77,'#ffd27873',38);
  r(248,56,4,6,'#fff488a1');light(250,58,36,44,'#ffde691c');
  if(e.people!==false){
   // 丁师傅手边一条还没剪齐的白边，夹在木夹下看是否留足。
   const left=sin(t*.93)>.15;
   W.actor(g.c,343,141,{look:'vendor',t,dir:left?'left':'down',phase:'dusk'});
   const x=left?330:345,y=126+round(2*cos(t*1.2));
   l(339,131,x+5,y+4,ink,3);l(340,131,x+6,y+4,gold);
   r(x,y,10,8,cream);r(x+1,y+1,8,5,wine);r(x+2,y+4,6,2,red);
   r(x+4,y-2,2,4,peach);p(x+5,y-1,wine);
  }
  if(cos(t*1.7)>.2)spark(104,96,1,cream);
 }
 function canister(g,x,y,h,col){
  const {r,p,o,roundel}=g;
  roundel(x,y,9,4,ink);r(x-9,y-h,19,h,ink);
  r(x-7,y-h+2,15,h-1,col);o(x,y+1,7,2,col);
  r(x-6,y-h+1,3,h,'#ffe09f55');r(x+5,y-h,2,h,wood+'90');
  roundel(x,y-h,9,4,'#524160');o(x,y-h,5,2,ink);
  r(x-3,y-h-4,7,5,ink);r(x-2,y-h-3,4,3,'#bd7d7c');
  r(x-7,y-h+6,15,6,wine);r(x-4,y-h+7,6,2,cream);p(x+3,y-h+9,peach);
  for(let j=0;j<5;j++)r(x-6+j*2,y-3,1,j%2?2:3,blue);
 }
 function trays(g,s){
  const {r,p,l,o,poly,plank,panel,roundel,light}=g;
  // 最左端的胶卷，卷尾从罐里跑出来一小截。
  for(const x of [18,81,149,297])plank(x,188,11,23,'#5c1e3b','#ba413e',ink);
  plank(10,172,89,30,'#7b233e','#c75b4f',ink);
  poly('#b5424c',11,177,20,161,88,161,98,177);
  r(13,177,83,2,'#ef6655');
  for(let i=0;i<3;i++){
   const x=17+i*24;
   panel(x,181,22,18,'#562345','#ab514f',ink);r(x+4,184,13,6,'#ee8766');r(x+6,186,8,1,wine);
  }
  filmReel(g,38,155,17,.3,'#845473');
  canister(g,63,166,20,red);canister(g,81,172,19,teal);canister(g,49,176,20,gold);
  for(let x=54;x<99;x++){
   const a=round(167+(x-54)*.57+4*sin((x-54)*.13));
   r(x,a,1,10,ink);
   if(x%4===0){p(x,a+1,peach);p(x,a+8,peach)}
   if(x%10<8)r(x,a+2,1,6,s.open?'#d87b65':wood);
  }
  if(s.open){slip(g,26,165,15,15,cream);pin(g,34,166,red)}
  // 双层托盘，胶片夹斜搭在右手边的清水盘。
  panel(137,189,180,15,'#71223e','#f3714a',ink);r(140,191,174,4,'#d0534e');
  poly(ink,138,192,145,147,307,147,317,192);
  poly('#b4404c',140,191,147,149,305,149,315,191);
  for(const [x,w] of [[146,26],[174,112],[287,21]]){
   panel(x,149,w,44,'#b4666a','#f49973',ink);r(x+3,152,w-6,37,'#702643');
   r(x+4,155,w-8,32,x===174?'#732d4f':'#3e2a4a');
   r(x+4,154,w-8,1,'#ffce85');r(x+4,187,w-8,1,'#f77957');
  }
  g.at(182,150,()=>proof(g,s.dev));
  for(const j of [0,1]){
   l(294+j*4,182,307+j*2,151,ink,3);l(295+j*4,182,308+j*2,151,j?cream:'#e7a57c');
   r(294+j*4,181,3,4,roseTint);
  }
  for(const j of [0,1,2]){
   const x=153+j*58;
   panel(x,194,31,7,'#52223e','#a34d52',ink);r(x+6,196,17,2,'#c76b5a');
   if(j<s.dev)r(x+2,196,3,2,mint);
  }
  r(142,191,169,1,peach);light(230,173,83,56,'#ff896427');
  // 墙根的搪瓷水桶与叠架，不挡住穿堂的小路。
  panel(398,211,76,24,'#472342','#c45452',ink);
  for(const x of [401,455])r(x,227,9,18,ink);
  plank(395,205,83,9,'#672648','#c34749',ink);
  for(const x of [407,425,442])bottle(g,x,206,24+(x%3)*4,wine,x===425?gold:roseTint,true);
  roundel(434,240,23,7,blue);poly(blue,407,218,461,218,456,241,412,241);
  roundel(434,218,28,9,'#b76565');o(434,218,24,6,ink);o(434,219,22,4,'#692549');
  r(419,230,5,10,'#9d6d80');r(414,231,2,5,'#ec825e');
  l(438,217,466,169,ink,6);l(440,217,467,170,'#9b564d',3);
  g.lineSag(411,224,457,224,13,wine);
 }
 function ripple(g,t,s){
  const {r,p,spark,light}=g;
  for(let i=0;i<14;i++){
   const x=151+round(3*sin(i+t*2))+i%4*3,y=159+i*17%28;
   r(x,y,2+i%3,1,i%3?'#93667d':'#e08470');
  }
  for(let i=0;i<4;i++){
   const x=199+i*18+round(6*sin(t*.9+i));
   r(x,154+i*7,8,1,'#fffbe85c');p(x-1,153+i*7,'#ffc299ba');
  }
  const q=floor(t*10)%54,x=176+q*2;
  r(x,186,2,1,peach);
  if(sin(t*3)>.25)spark(67,148,1,cream);
  light(227,172,64,39,'#ff8e5e16');
 }
 function nearLab(g){
  const {r,p,o,poly,plank,stripe,light}=g;
  stripe(0,229,480,41,'#1d143000','#140f2e78','#110e24d8');
  plank(0,243,91,31,'#441934','#962f43',ink);filmReel(g,21,258,31,.3,'#573750');
  for(const x of [56,75])canister(g,x,258,22,x===56?'#b9414d':'#ab6349');
  for(const x of [4,476])light(x,214,72,114,'#0e0c2670');
  for(let j=0;j<2;j++){
   const a=342+j*15,b=471+j*25;
   const h=g.lineSag(a,282,b,247+j*7,2,violet);
   for(let x=a;x<b;x++){
    const y=h(x);
    r(x,y,1,11,ink);if(x%3===1){p(x,y+1,wood);p(x,y+9,wood)}
    if(x%11>1)r(x,y+2,1,6,'#49213f');
   }
  }
 }
 function labState(e){
  const f=e.flags||{},n=f.develop;
  return {dev:Number.isInteger(n)&&n>=0&&n<=3?n:0,open:!!f.darkroom_tin,asked:!!f.darkroom_ding};
 }
 scenery.darkroom=room(darkroom,labState,lab,darkLife,trays,ripple,nearLab,210);

 // 资料室。三号柜和录音柜沿墙摆，报架与借阅桌之间只留一条过人的窄道。
 function archiveShell(g,s){
  const {r,l,p,o,poly,rand,pick,plank,lineSag,stripe,light}=g;
  stripe(0,0,480,138,'#3f4160','#788f97','#d6b78b','#628189');
  for(let j=0;j<780;j++){
   const x=rand(480),y=rand(130);
   r(x,y,rand(7)+1,1,pick(['#3340534f','#ffedb940','#2e445642']));
  }
  for(let j=0;j<34;j++){
   const x=j*15;r(x,97,15,34,'#6d504e');r(x+1,98,13,32,pick(['#62515e','#8b5b52','#705768']));
   r(x+2,99,1,29,'#e5a0659c');
  }
  plank(0,93,480,6,'#965846','#ffc777','#3d3446');
  plank(0,126,480,8,'#765055','#cb8865','#43243b');
  tiles(g,false);
  if(s.night){
   stripe(0,128,480,142,'#3226549e','#201c5394','#181634ad');
   light(236,141,106,58,'#839de677');
   light(63,154,76,41,'#e9a14c6e');
   light(325,188,103,60,'#ffc06394');
  }else{
   poly('#fbd58991',202,131,329,131,228,270,0,270);
   for(let j=0;j<3;j++){
    const x=202+41*j;poly('#fff0a251',x,130,x+28,130,45+j*78,270,-18+j*78,270);
   }
  }
  poly('#39224558',0,137,186,134,139,185,0,206);
  poly('#3d24434c',232,168,354,180,303,240,157,240);
  poly('#51334a39',429,135,480,126,480,267,349,233);
  if(!s.night)light(219,155,121,72,'#ffcf6e6a');
  light(76,202,100,71,'#73576363');
  if(!s.night)light(274,222,114,60,'#ff9e5f3b');
  for(const [x,y,w,h] of [[91,142,112,11],[67,207,64,13],[291,206,76,15],[426,236,54,10]])o(x,y,w,h,'#32204377');
  for(const x of [4,100,187,337,421,468]){
   plank(x,0,9,132,'#624855','#df986f','#393047');
   l(x,4,x+19,26,ink,4);l(x+2,7,x+20,25,'#af735d');
  }
  for(const y of [0,8])plank(0,y,480,10,'#543443','#a96952','#2b253f');
  lineSag(29,-4,318,10,14,ink);lineSag(1,1,477,5,12,'#514559');
  for(const x of [10,465])light(x,28,79,133,'#1a183956');
 }
 function leaves(g,x,y,w,h){
  const {p,r,o,rand,pick}=g;
  for(let j=0;j<w;j++){
   const u=rand(2*w)-w,v=round((rand(h*2)-h)*sqrt(1-u*u/w/w));
   const a=x+u,b=y+v;
   o(a,b,3+rand(4),3+rand(4),pick(['#2c6f68','#3f8a70','#538f74']));
   for(let i=0;i<5;i++){
    const x=a-4+rand(9),y=b-5+rand(7);
    r(x,y,1+rand(4),1+rand(3),pick(['#66af6b','#447a63','#9eb65a','#77b473']));
    if(i%2)p(x+1,y-1,'#f7da69');
   }
  }
 }
 function canal(g,s){
  const {r,l,o,p,plank,lineSag,poly,rand,pick,stripe,light}=g;
  const water=W.paperCanvas(132,16);
  const night=s.night;
  plank(192,19,146,90,'#8a594e','#eda96c','#52394a');r(197,24,136,80,ink);
  g.windowBox(199,26,132,76,()=>{
   if(night)stripe(199,26,132,76,'#201945','#49489e','#d97988','#523656');
   else stripe(199,26,132,76,'#619ada','#92dcee','#ffe1ac','#f89f69');
   for(let i=0;i<37;i++){
    const x=200+rand(126),y=30+rand(24),w=7+rand(18);
    if(night)p(x,y,i%3?'#96c5ff':cream);
    else{r(x,y,w,1,'#fef2c78a');r(x+2,y-1,8,1,'#fff5ce82')}
   }
   if(night){
    light(270,50,19,14,'#edc7fd82');o(270,50,5,5,cream);o(272,48,4,4,'#575498');
   }
   for(let j=0;j<2;j++)for(let x=198;x<331;x+=9){
    const h=6+rand(18)-4*j,k=75-h;
    if(night){
     r(x,k,9,h,j?'#322953':'#4a4176');r(x,k,8,1,'#ce7575');
     r(x+6,k+1,3,h-1,j?'#1d2049':'#2e3158');
     for(let i=0;i<h-3;i+=3){
      if((x+i)%5)r(x+2,k+i+2,2,1,(x/9+i/3)%3?'#ffbe64':'#9fcbff')
     }
     continue
    }
    r(x,k,9,h,j?'#8292a8':'#8caebe');r(x,k,8,1,'#fcd299');
    r(x+6,k+1,3,h-1,j?'#6977a0':'#7d9fbc');
    for(let i=0;i<h-3;i+=4)r(x+2,k+i+2,2,1,j?paper:cream);
   }
   if(night)stripe(199,73,132,27,'#2a3571','#342d66','#473568');
   else stripe(199,73,132,27,'#85c7cc','#6eb0c0','#847eaa');
   const ripples=night?['#909de27d','#b970939c','#42519f']:['#ffebaf82','#7ad1dc','#5d91b4'];
   for(let j=0;j<93;j++)r(199+rand(128),74+rand(25),1+rand(9),1,pick(ripples));
   if(night)for(const x of [216,250,268,298,325]){
    for(let j=0;j<6;j++)r(x+(j*5+x)%4,73+2*j,2+(j+x)%5,1,j%2?'#de849d':'#ffe092')
   }
   // 缓存栏杆以上的一段河面。树、窗框、拉绳和两年不同的盆栽都留在前一层。
   water.getContext('2d').drawImage(g.c.canvas,199,73,132,16,0,0,132,16);
   g.c.clearRect(199,73,132,16);
   for(const x of [224,281,311])r(x,89,3,16,blue);
   r(199,89,132,4,blue);r(199,90,132,1,peach);
   l(255,42,266,44,blue);l(266,44,272,40,blue);
   l(266,35,271,37,blue);l(271,37,276,34,blue);
   l(204,104,214,35,blue,5);l(205,99,216,34,'#995f50',2);
   l(208,73,232,34,blue,4);l(212,67,231,32,'#855d52',2);
   leaves(g,207,33,31,16);leaves(g,234,28,19,13);leaves(g,213,51,14,10);
   if(s.year)leaves(g,328,48,14,11);
   lineSag(245,24,333,35,10,blue);
  });
  for(const x of [238,286]){r(x,24,6,80,'#56394b');r(x+3,25,2,78,'#f7ae6c')}
  r(198,58,134,4,'#4f4054');r(199,59,132,1,sun);
  for(let i=0;i<4;i++){
   const y=25+5*i;r(196,y,138,4,'#52475a');r(196,y,137,2,'#cc916a');r(198,y,134,1,'#f7be79');
  }
  for(const x of [203,230,294,324])r(x,24,1,22,'#815963');
  r(324,40,1,47,cream);o(324,88,2,3,wood);
  plank(188,101,153,8,'#84504b','#efb968','#4f384c');r(189,101,149,2,sun);
  if(night){
   light(258,61,111,74,'#7e93ee32');
   for(const x of [238,286])r(x+1,63,1,37,'#b4c7ff');
  }else{
   poly('#ffeb962f',201,47,330,47,330,100,205,174,72,175,199,103);
   light(258,61,101,82,'#fbe98e3d');
  }
  return water
 }
 function potted(g,x,y,tall){
  const {r,l,o,p,poly,rand}=g;
  for(let j=0;j<11;j++){
   const a=rand(28)-14,b=y-17-rand(tall);
   l(x,y-5,x+a,b,'#244958',2);l(x,y-5,x+a,b,'#629063');
   o(x+a,b,4,3,blue);o(x+a,b-1,4,3,j%3?'#317365':'#4f964f');
   r(x+a-1,b-2,3,1,'#a8c560');
   if(j%4===0){o(x+a,b-4,2,2,red);p(x+a-1,b-5,cream)}
  }
  poly(ink,x-11,y-14,x+12,y-14,x+8,y,x-7,y);
  poly('#cb6048',x-9,y-12,x+10,y-12,x+7,y-1,x-6,y-1);
  r(x-11,y-15,23,4,ink);r(x-10,y-14,21,2,gold);r(x-5,y-11,3,8,'#e99755');
 }
 function files(g,x,y,w,h,washed){
  const {r,p,rand,pick}=g;
  const colors=washed?['#d5a46b','#db7460','#cb9259','#d8c997','#6c789f']:['#3e7784','#b56562','#f7bb6a','#acc59a','#719db9'];
  for(let i=x;i<x+w-5;){
   const a=min(x+w-i,6+rand(6)),b=h-2-rand(5);
   r(i,y-b,a,b,ink);r(i+1,y-b+1,a-2,b-2,pick(colors));
   r(i+1,y-b+2,1,b-4,'#ffe29a66');r(i+2,y-b+3,a-4,8,'#eddaac');
   r(i+2,y-b+6,a-4,1,'#975151');p(i+3,y-4,blue);i+=a;
  }
 }
 function drawer(g,x,y,w,h,bg,hi,lo){
  const {r,p,panel}=g,u=x+round(w/2);
  panel(x,y,w,h,bg,hi,lo);
  r(u-10,y+4,21,8,ink);r(u-9,y+5,19,6,paper);
  r(u-6,y+7,12,1,wood);p(u+7,y+6,cherry);
  panel(u-8,y+h-10,17,7,lo,gold,ink);r(u-5,y+h-7,10,2,ink);
 }
 function casework(g,s){
  const {r,o,p,l,poly,plank,panel,light}=g;
  const [base,lit,low]=s.year?['#397178','#95c3b4','#213c55']:['#835154','#e0986c','#40273d'];
  for(const x of [18,85])r(x,135,10,11,ink);
  plank(13,29,90,111,base,lit,low);
  plank(9,26,97,8,base,lit,low);
  r(17,36,82,27,ink);files(g,19,61,77,25,!s.year);
  for(const x of [18,59]){
   drawer(g,x,64,40,27,base,lit,low);
   drawer(g,x,110,40,26,base,lit,low);
  }
  panel(18,91,81,20,base,lit,low);r(26,93,65,14,low);
  r(32,97,49,8,ink);r(35,98,15,6,'#e8ae68');r(55,98,24,6,'#82b2c2');
  for(const x of [38,44,59,65,71])p(x,99,peach);
  // 三条铜嵌线就是三号柜，换柜时沿用了旧牌。
  panel(46,25,27,13,'#b0683d','#ffce75',wine);
  for(const x of [53,58,63]){r(x,28,3,7,wine);r(x,28,2,6,sun)}
  for(const x of [28,73]){r(x,18,21,9,ink);r(x+1,19,19,6,wood);r(x+2,21,15,3,peach)}
  if(s.year){
   panel(12,42,7,28,teal,sky,blue);r(14,44,2,22,cream);
   light(60,73,49,81,'#7ce5cd1f');
  }else{
   for(let j=0;j<18;j++)r(14+j*13%76,64+j*19%70,1+j%5,1,j%2?'#d8855f8e':'#40163750');
  }
 }
 function cassette(g,x,y,w,base){
  const {r,p,o,panel,poly}=g;
  panel(x,y,w,21,base,'#aaa89b',ink);
  r(x+3,y+3,w-6,12,'#e7ac78');r(x+4,y+4,w-8,2,cherry);
  for(const u of [x+9,x+w-10]){
   o(u,y+10,4,4,ink);o(u,y+10,2,2,'#c4ada4');p(u,y+10,ink);
  }
  r(x+14,y+8,w-28,4,wood);
  poly(ink,x+4,y+20,x+7,y+16,x+w-7,y+16,x+w-4,y+20);
  for(const u of [x+9,x+w-10])p(u,y+18,peach);
 }
 function soundShelf(g,s){
  const {r,p,l,o,panel,plank,roundel,lineSag}=g;
  plank(104,36,85,107,'#774b49','#dd9c6a','#3b233c');
  r(108,40,77,96,'#29243c');r(109,41,73,95,'#46364b');
  files(g,110,67,71,26,false);
  for(const y of [67,105,136])plank(104,y,85,6,'#a75b47','#ffd078','#632e43');
  cassette(g,112,79,38,blue);r(109,100,50,4,'#985659');
  r(110,99,43,2,peach);r(113,88,1,10,cream);
  for(let j=0;j<4;j++){
   const x=153+j*7;
   panel(x,75+j%2*3,7,28-j%2*3,j%2?'#608895':wood,'#e6b085',ink);r(x+2,81,3,12,cream);
   p(x+3,86,red);r(x+1,96,5,2,j?peach:mint);
  }
  for(let j=0;j<2;j++)drawer(g,108+j*38,111,38,25,'#725361','#bb8b75','#39344a');
  // 旧广播台的两把话筒，一把套着红海绵，另一把短线还绕在底座上。
  for(const [x,y,col] of [[129,17,red],[160,23,teal]]){
   r(x-9,34,18,3,ink);l(x,35,x+4,y+3,ink,3);l(x+1,35,x+5,y+3,peach);
   roundel(x+5,y,6,7,col);r(x+2,y-3,4,1,cream);r(x+4,y+4,4,2,ink);
  }
  lineSag(160,30,177,32,8,ink);
  if(s.tape){slip(g,164,87,17,15,sky);pin(g,171,86,cherry)}
 }
 function journalStack(g,x,y,w,n){
  const {r,p,pick,rand,poly,l}=g;
  for(let j=0;j<n;j++){
   const a=x+rand(3),b=y-3*j;
   r(a,b,w,4,ink);r(a+1,b,w-2,3,pick(['#d8986f',paper,'#e2be84','#b48f7a']));
   r(a+3,b,w-7,1,'#fbe4ae');p(a+w-4,b+2,'#9d6a65');
  }
  const b=y-3*n;
  poly(paper,x+1,b+4,x+5,b-2,x+w-1,b-2,x+w+1,b+3);
  for(const a of [x+7,x+w-10]){
   l(a+1,b-2,a,b+3,wood,2);r(a,b+3,2,y-b,wood);r(a,b+3,1,y-b,gold);
  }
  r(x+11,b+1,w-23,1,cherry);
 }
 function archiveLights(g){
  const {r,o,poly,light,panel,stripe}=g;
  stripe(0,0,480,270,'#1c143f85','#21194c57','#22164c24');
  // 窗上的日光管照出小汪手里的蓝联。柜沿是暖灯，便于从暗处辨认标签。
  light(243,126,117,76,'#84bfff48');
  for(const x of [231,298])r(x,0,2,14,ink);
  panel(222,10,86,9,'#514967','#a78e96',ink);
  r(225,14,80,4,'#9ad0ed');r(227,15,76,2,'#f5fff6');
  light(265,16,94,32,'#94d8ff89');light(265,16,63,9,'#cefffc9d');
  r(24,35,69,3,ink);r(26,36,65,1,'#ffedb3');
  poly('#ffb25222',26,38,90,38,109,136,8,136);
  light(58,44,49,25,'#ffd07a91');light(58,79,64,83,'#ffc47147');
  light(159,98,48,46,'#e6775a42');
  panel(367,18,32,7,'#63425c','#b46d5a','#382640');
  r(369,21,28,3,'#ffa145');r(371,22,24,2,cream);
  light(383,24,48,33,'#ffa9688f');
  o(340,157,44,9,'#ffc07829')
 }
 function archiveBase(g,s){
  const {r,plank,panel,light}=g;
  archiveShell(g,s);
  const water=canal(g,s);
  casework(g,s);soundShelf(g,s);
  plank(416,38,60,104,'#71505a','#b37e63','#32213f');r(420,41,52,96,ink);
  for(const [j,y] of [70,102,135].entries()){
   if(j===1)files(g,424,102,42,25,true);
   else journalStack(g,422,y-4,45,7);
   plank(416,y,60,6,'#815256','#ce8a5c','#37203a');
  }
  potted(g,444,39,14);
  if(s.year)potted(g,309,100,17);else potted(g,309,100,5);
  journalStack(g,201,98,34,2);
  plank(344,24,75,119,'#70424b','#e09d68','#402b41');r(350,30,63,104,ink);
  plank(342,135,78,8,'#84524e','#d69461','#432641');
  r(344,135,72,2,peach);
  // 阅览台靠窗的一侧压着蓝色复写联，年份变了，颜色还在。
  panel(247,113,55,15,'#cb9568','#f5d585',wood);
  r(252,117,38,6,sky);r(256,119,20,1,'#356286');
  if(s.night)archiveLights(g);
  else light(202,123,73,79,'#ffe89738');
  return (brush,t)=>passingBoat(brush,t,water,s.night)
 }
 function openDoor(g,q,night){
  const {r,l,o,p,plank,panel,poly,roundel,light,stripe}=g;
  g.windowBox(351,31,61,104,()=>{
   stripe(351,31,61,103,'#77cced','#f5e09d','#fff3bc','#feb567');
   r(351,75,61,24,'#85a7b3');r(351,75,61,2,'#82d4da');
   for(let i=0;i<16;i++)r(351+i*13%56,78+i*17%20,4,1,'#ffe9a7');
   for(const u of [356,379,402]){
    r(u,93,3,20,blue);r(u+2,93,1,20,peach);r(u,92,4,2,wood);
   }
   r(351,96,61,2,blue);
   for(const y of [106,114,126])r(351,y,61,1,'#a06f78');
   l(398,38,405,101,teal,5);
   for(let i=0;i<36;i++){
    const x=406-i*7%23,y=38+i*17%26;
    o(x,y,5,4,i%2?'#6f9c6b':'#83b571');p(x,y-3,sun);
   }
   if(night)stripe(351,31,61,104,'#221b43','#393263','#875568');
   const x=351+round(q*58);
   plank(x,31,61,104,'#925851','#eeaf68','#562d44');
   panel(x+6,37,49,47,'#527782','#eab369','#382a3f');
   if(night){
    stripe(x+9,40,43,41,'#191839','#3e4072','#704872');
    for(let i=0;i<8;i++)r(x+11+i*5,69+(i*7)%9,3,1,i%2?'#ffac6a':'#9fcaff');
    r(x+11,43,15,1,'#fff5af');r(x+31,43,17,1,'#fff5af')
   }else stripe(x+9,40,43,41,'#66749c','#9eb4b3','#c9e1bc');
   poly('#ffe7b456',x+9,64,x+35,40,x+43,40,x+9,73);
   r(x+8,59,45,3,wood);r(x+28,39,4,42,wood);
   for(const u of [x+6,x+31])panel(u,88,23,42,'#7f4d4d','#b7765b','#4b2c40');
   r(x+4,79,3,29,ink);r(x+6,82,2,18,'#ffb875');roundel(x+8,90,4,4,gold);
   p(x+7,89,cream);
   if(night){r(x,31,61,104,'#2a174042');light(x+27,36,46,43,'#ffae713b')}
  });
  if(q>0&&!night){
   g.c.save();g.c.globalAlpha*=q;
   poly('#ffdd805a',351,134,351+q*56,134,390,195,282,195);
   light(374,86,52,79,'#fff3aa51');light(361,132,66,39,'#ffe48b91');g.c.restore();
  }
 }
 function passingBoat(g,t,water,night){
  const {r,poly}=g;
  g.windowBox(199,73,132,16,()=>{
   g.c.drawImage(water,199,73);
   for(let i=0;i<18;i++)r(200+floor((t*4+i*51)%130),76+i*11%13,i%5+1,1,i%2?sun:night?'#83acff':'#ade4d0');
   const x=338-round((t*6)%175);
   poly(night?ink:blue,x,82,x+27,82,x+23,86,x+3,86);r(x+3,78,20,4,night?'#50416c':cream);r(x+6,76,13,2,'#ee9162');
   for(let j=0;j<5;j++)r(x+5+j*3,79,2,2,night?sun:blue);
   r(x+15,73,1,4,ink);r(x+15,73,4,2,cherry);r(x+26,85,6,1,night?'#9cbbff':cream);
   if(night){r(x+2,82,2,1,'#ff875e');r(x+5,87,15,1,'#ffbc745a')}
  });
 }
 function canalLife(g,t){
  const {r,p,o}=g;
  // 窗外的叶子扫过窗格，墙上的影子跟着走。
  for(let i=0;i<12;i++){
   const x=201+i*9%32+round(2*sin(t*1.7+i)),y=48+i*7%10;
   r(x,y,4,2,i%3?'#569877':'#b3cf72');p(x,y-1,'#ffea87');
   const v=round(5*sin(t*.86+i*.2));
   o(108+i*41%150+v,157+i*57%70,5+i%5,3,'#5946342c');
  }
  glints(g,t,167,64,152,112,'#fff1bca0',72);
 }
 function caseDrawer(g,q){
  const {r,l,p,poly,panel}=g;
  const a=round(20*q);
  r(19,92,77,16+a,ink);
  r(21,94,73,9+a,'#23364a');
  if(q>.05){
   for(let j=0;j<3;j++){
    const x=22+j*21,y=96+j*2;
    r(x,y,24,round(8*q),j?paper:'#67bdb8');r(x+2,y-2,9,3,j?gold:sky);
   }
   const b=96+round(9*q);
   r(35,b,43,round(10*q),sky);r(39,b+2,30,1,'#495589');r(38,b+5,13,1,wood);
   r(64,b+6,11,4,paper);
   l(19,92,17,92+a,blue,3);l(93,92,95,92+a,'#65818a',3);
  }
  panel(18,93+a,80,16,'#397485','#a4e1cb','#234258');
  panel(40,96+a,37,9,'#ddad6d',sun,wood);r(49,99+a,18,3,'#5b3a43');p(45,99+a,cream);
 }
 function sealSlip(g,x,y,w,bg){
  const {r,p,o,l}=g;
  r(x-1,y,w+2,13,ink);r(x,y,w,12,bg);r(x+1,y+1,w-2,1,cream);
  for(let j=0;j<3;j++)r(x+3,y+4+2*j,w-11-j,1,'#865367');
  o(x+w-5,y+7,3,3,cherry);o(x+w-5,y+7,2,2,bg);p(x+w-5,y+7,red);
  for(const v of [2,9])p(x+1,y+v,wood);
 }
 function wang(g,x,y,t,dir,walking,carrying=false){
  const {r,l,p,roundel}=g;
  x=round(x);y=round(y);
  W.actor(g.c,x,y,{look:'coat',dir,walking,t,phase:'morning'});
  const shift=walking&&floor(t*12)%4===2?1:0;
  if(dir==='down'||dir==='up'){
   r(x+2,y-25+shift,4,1,mint);
   if(dir==='down'){
    l(x-3,y-14,x,y-10,peach);l(x+3,y-14,x,y-10,peach);
    r(x-2,y-10,5,4,ink);r(x-1,y-10,3,3,cream);p(x,y-9,teal);
   }
  }else{
   const side=dir==='left'?-1:1;
   r(x-(side>0?5:-1),y-24+shift,4,1,mint);
   if(carrying){
    const u=x+side*8,v=y-12+shift;
    l(x,y-13,u,v,ink,3);l(x+1,y-13,u,v,gold);
    r(u-5,v-4,12,8,ink);r(u-4,v-3,10,6,sky);r(u-3,v-2,8,1,blue);p(u+2,v+1,red);
   }
  }
 }
 function openingShift(g,t){
  const {r,l,p,o,poly,light}=g;
  if(t<1.15)return;
  if(t<2.5){
   const k=ease(t,1.15,2.5);
   g.windowBox(351,30,round(58*ease(t,.58,2.1)),135,()=>wang(g,390-14*k,120+28*k,t,'down',true));
  }else if(t<5.9){
   const k=(t-2.5)/3.4;
   wang(g,blend(376,80,k),148+round(8*sin(k*PI)),t,'left',true);
  }else if(t<8.7){
   // 先把落灰扫离底联，拉开夹层才去拿蓝纸。
   const take=ease(t,8.05,8.65);
   wang(g,80,148,t,t<7.78?'up':t<8.48?'left':'right',false);
   if(t<7.8){
    const u=57+round(14*sin((t-6.12)*7.1)),v=112+round(4*cos(t*5));
    l(73,135,u,v,ink,3);l(74,135,u+1,v,gold);
    r(73,133,3,3,peach);
    poly(ink,u-8,v-5,u+6,v-7,u+5,v,u-5,v+3);
    for(let i=0;i<10;i++)r(u-6+i,v-5+i%2,1,6,i%3?'#ce8666':peach);
   }
   if(t>=7.8){
    const x=blend(69,87,take),y=blend(114,133,take);
    l(77,135,x+1,y+3,ink,4);l(78,135,x+2,y+4,teal,2);
    r(x,y+3,5,3,peach);
    r(x-7,y-5,15,10,ink);r(x-6,y-4,13,8,sky);r(x-4,y-2,7,1,blue);p(x+4,y+1,cherry);
   }
   for(let i=0;i<67;i++){
    const age=t-6.04-i/47;
    if(age<0||age>1.18)continue;
    const x=72+round(24*sin(i*.17)+19*age),y=116-round(i%5+age*(13+i%19));
    if(i%8)p(x,y,cream);else r(x,y,2,2,'#ffe085c5');
   }
  }else if(t<10.75){
   const k=(t-8.7)/2.05;
   wang(g,blend(80,290,k),148+round(k*19),t,'right',true,true);
  }else{
   wang(g,290,167,t,'down',false);
  }
 }
 function archiveLife(g,t,s,e){
  const {r,p,l,o,light}=g;
  const door=s.finale?ease(t,.58,2.1):s.year?1:.08;
  openDoor(g,door,s.night);canalLife(g,t);
  const q=s.finale?ease(t,7.45,8.03)-ease(t,8.55,9.05):(s.view ? .8 : 0);
  caseDrawer(g,q);
  if(s.finale){
   if(t<7.8){
    for(let j=0;j<61;j++){
     const x=25+j*23%72,y=103+j*17%11;
     if(t<6.2+((x+3*j)%21)*.064)r(x,y,1+j%3,1,'#e4c9a573');
    }
   }
   openingShift(g,t);
  }else if(e.people!==false){
   const dir=sin(t*.7)>0?'right':'down';
   wang(g,220,153,t,dir,false);
   const x=dir==='right'?224:211,y=137+round(2*cos(t));
   l(219,142,x+5,y,ink,3);l(219,142,x+5,y,gold);
   r(x,y,10,8,ink);r(x+1,y+1,8,6,sky);r(x+2,y+3,4,1,blue);p(x+7,y+5,red);
  }
 }
 function gazette(g,x,y,w,h,old){
  const {r,o,p,poly}=g;
  const bg=old?'#d8a06d':'#fff0bf';
  r(x-1,y,w+2,h+1,ink);r(x,y,w,h,bg);
  r(x+2,y+2,w-4,4,old?'#9a4e52':cherry);
  r(x+2,y+7,w-4,1,wood);r(x+2,y+9,w-15,10,old?'#8f6473':'#747fa0');
  o(x+8,y+12,2,2,gold);r(x+3,y+16,w-17,3,blue);
  for(let i=0;i<4;i++)r(x+w-11,y+9+i*3,9,1,wood);
  for(let i=21;i<h-2;i+=3){
   r(x+2,y+i,w/2-3,1,wood);r(x+round(w/2)+1,y+i,w/2-4,1,'#764356');
  }
  poly('#a77769',x+w-6,y+h,x+w,y+h-6,x+w,y+h);
 }
 function papers(g,s){
  const {r,l,poly,panel,plank,light}=g;
  for(const x of [24,95]){
   l(x,165,x+3,208,ink,6);l(x+1,165,x+4,209,'#826776',3);
   r(x-2,205,12,5,ink);
  }
  plank(16,155,94,43,'#81514a','#db9257','#3e223b');
  plank(11,151,102,8,'#75444d','#ffcb72','#432745');
  for(const x of [21,38,62,78])gazette(g,x,157,27,33,true);
  gazette(g,s.year?62:40,159,34,36,s.year);
  if(s.year){
   gazette(g,31,154,32,41,false);
   pin(g,47,155,cherry);
   // 去年的纸黄了，勘误还在同一个角。新旧两张都留着那颗订书钉。
   for(const x of [27,68]){
    slip(g,x,166,22,14,cream,cherry);r(x+7,165,7,2,blue);r(x+9,165,5,1,paper);
   }
   light(61,170,41,35,'#ffbf5759');
  }
  plank(14,191,98,8,'#9e5547','#ffba69','#51223d');
  for(const x of [17,52,94])panel(x,187,12,12,'#ad724d','#ffd787',wood);
  if(s.browsed)r(23,184,20,4,mint);
 }
 function readingDesk(g,s){
  const {r,l,o,p,roundel,panel,poly,plank,light}=g;
  for(const x of [242,343]){
   plank(x,184,10,27,'#613842','#b7765f','#37213c');r(x,206,10,4,blue);
  }
  panel(239,181,117,22,'#74414c','#d49267','#4d263e');
  for(const x of [242,298]){
   plank(x,185,55,16,'#9e574d','#ed9264','#5e2741');
   panel(x+20,188,16,7,'#ca8956','#ffdb76',wood);r(x+23,191,10,2,ink);
  }
  poly(ink,233,184,242,160,350,160,360,184);
  poly('#db8a55',235,184,243,161,348,161,358,184);
  poly('#4a7777',245,181,248,162,340,162,344,181);
  r(235,183,124,3,ink);r(236,183,122,1,sun);
  // 三联单的存件盒。剪辑带仍封着，外面只夹底联。
  panel(273,160,45,21,'#63334a','#fda458',ink);r(276,163,39,11,ink);
  r(280,165,32,10,'#d98256');r(282,166,27,9,sky);
  if(s.year||s.viewBox){
   r(278,164,35,14,paper);
   poly('#a6635b',278,164,296,175,313,164);poly(cream,278,164,296,173,313,164);
   roundel(296,173,3,3,red);p(296,172,sun);
  }
  r(275,177,41,3,'#b76250');r(277,177,36,1,'#ffb75f');
  panel(287,178,15,5,'#b57851','#ffe289','#633443');
  // 墨水、铅笔、翻开的登记本。
  for(const x of [244,256]){
   r(x,163,13,14,ink);r(x+1,164,11,12,x===244?paper:cream);
   for(let j=0;j<3;j++)r(x+3,166+3*j,7,1,wood);
  }
  r(341,170,9,8,ink);r(342,172,6,5,blue);p(343,173,mint);
  l(342,166,353,179,wood,2);l(343,166,353,178,gold);
  // 绿罩台灯。
  roundel(329,173,10,4,blue);roundel(329,171,8,3,teal);
  r(327,145,5,26,ink);r(328,145,3,25,'#ab784d');r(328,147,1,22,peach);
  roundel(329,145,14,8,ink);o(329,144,13,7,'#18555d');o(326,142,8,4,'#297e70');
  r(321,140,9,1,mint);r(315,148,29,4,ink);r(317,150,25,2,sun);r(322,151,13,2,cream);
  r(340,152,1,10,ink);o(340,163,1,2,gold);
  poly('#ffe77147',317,152,340,152,355,181,295,181);
  light(328,159,37,36,'#ffda755a');light(326,174,35,14,'#ffdb6a59');
  if(s.night){
   light(315,170,87,45,'#ffad4779');light(328,153,22,9,'#fff4bba0');
   r(317,150,25,2,cream);r(320,151,19,1,'#fffef2')
  }
 }
 function cart(g,s){
  const {r,l,panel,plank,roundel,poly}=g;
  for(const x of [395,453])roundel(x,239,6,6,blue);
  for(const x of [386,461]){
   r(x,173,7,64,ink);r(x+1,174,3,57,'#615371');r(x+2,178,1,36,'#c89384');
  }
  r(386,171,82,7,ink);r(389,173,76,3,'#856677');
  plank(388,197,80,39,'#4b526b','#bab3a5','#392844');
  journalStack(g,391,228,34,9);
  for(const x of [429,447])panel(x,205,16,25,x===429?'#925950':teal,peach,ink);
  r(388,229,79,6,ink);r(389,230,77,2,'#967387');
  plank(384,192,84,9,'#6d5866','#efa971','#493751');
  panel(393,168,66,27,'#b57f59','#f9b871',wood);
  panel(391,166,69,8,'#df9c65','#ffcd8a',wood);
  poly('#d0905c',392,166,401,159,455,159,459,166);
  r(417,178,21,6,ink);r(418,179,18,3,wood);
  slip(g,439,175,14,17,cream);
  journalStack(g,399,160,31,4);
  if(s.year)bottle(g,442,166,24,teal,mint);
 }
 function furniture(g,s){papers(g,s);readingDesk(g,s);cart(g,s)}
 function paperLife(g,t,s){
  const {r,p,l,o,poly,light}=g;
  // 风把日期下方的报角卷起来，稍后又轻轻落回去。
  const curl=4+round(4*cos(t*1.26)),x=s.year?61:73;
  poly('#824d4b',x-curl-2,190,x,190-curl-2,x,190);
  poly(cream,x-curl,188,x,188-curl,x,188);
  if(!s.finale){
   if(s.year)sealSlip(g,283,164,26,sky);
   if(s.wrote){r(258,173,7,1,'#295b93');r(258,171,4,1,'#295b93')}
  }else if(t>=10.75){
   const q=ease(t,10.75,11.32),x=284,y=blend(151,164,q);
   sealSlip(g,x,y,26,sky);
   if(t<12.6){
    const k=ease(t,11.3,12.45),a=round(x+1+7*k),b=round(y+7+sin(29*t));
    l(a,b,a+8,b-11,ink,3);l(a+1,b-1,a+9,b-12,gold);
    l(292,154,a+6,b-8,blue,3);o(a+6,b-7,2,2,peach);
   }
   light(298,165,37,24,'#ffe49647');
  }
 }
 function nearArchive(g){
  const {r,l,o,stripe,light,plank,poly}=g;
  stripe(0,222,480,48,'#23173200','#2616362f','#201231b5');
  plank(-8,243,101,33,'#543548','#bf7050',ink);
  journalStack(g,12,245,63,5);potted(g,18,246,22);
  journalStack(g,66,269,59,4);
  for(const x of [0,479])light(x,245,101,81,'#1513336f');
  poly('#261934',358,270,437,252,480,249,480,270);
  journalStack(g,415,273,59,5);
 }

 // 次年八月十六。旧联和新联的折角、骑缝印相对应，镜头里不出现姓名和号码。
 function carbon(g,x,y,w,h,newer,count){
  const {r,p,l,o,poly,roundel}=g;
  const shade=newer?'#5391a9':'#ae704b',bg=newer?'#bce5df':'#e5b779';
  r(x+2,y+3,w,h,'#26153490');r(x-1,y,w+2,h+1,ink);
  r(x,y,w,h,shade);r(x+1,y+1,w-2,h-2,bg);
  r(x+2,y+2,w-4,1,cream);r(x+3,y+4,w-6,2,shade);
  for(let i=0;i<5;i++){
   const a=x+5+i*5;
   r(a,y+9,3,2,shade);r(a,y+12,3,1,shade);
   if(i<count){
    l(a,y+17+i%2,a+2,y+16+(i+1)%3,blue);r(a,y+19,3-i%2,1,blue);
   }
  }
  for(let i=0;i<3;i++){
   const a=x+5,y0=y+24+i*4;
   r(a,y0,w-22,1,shade);r(a+2,y0+1,w-26,1,newer?'#c5ffe5':'#eec58b');
  }
  for(let i=0;i<5;i++)r(x+w-14,y+8+i*5,1,3,shade);
  for(const b of [9,h-7]){
   roundel(x+w-7,y+b,3,3,shade);o(x+w-7,y+b,1,1,ink);p(x+w-8,y+b+1,cream);
  }
  r(x+3,y+h-6,w-6,2,shade);
  poly(cream,x+1,y+h-9,x+1,y+h-1,x+9,y+h-1);
  l(x+1,y+h-9,x+8,y+h-2,shade);
  const a=x+w-20,b=y+h-12;
  roundel(a,b,8,8,bg,cherry);roundel(a,b,6,6,bg,cherry);
  g.path(cherry,a-4,b,a-2,b-2,a+1,b+1,a+4,b-1);r(a-3,b+3,6,1,red);
 }
 function keeperHand(g,x,y){
  const {r,l,o,p,poly}=g;
  g.at(x,y,()=>{
   poly(ink,9,-6,13,-14,26,-18,46,-7,42,9,27,6,16,4);
   poly('#ff9769',10,-7,15,-13,26,-16,46,-5,41,6,27,4,18,3);
   poly(ink,42,-11,75,-3,74,16,35,9);
   poly('#338c92',43,-9,74,-2,74,15,37,7);l(44,-8,73,0,sky,2);
   poly(cream,41,-7,46,-6,41,7,36,5);
   poly(ink,-1,1,2,-6,22,-30,28,-25,5,0);
   poly(gold,1,0,3,-5,23,-28,26,-25,4,-1);
   l(5,-4,23,-26,sun);l(21,-24,24,-21,wood,2);
   p(0,0,ink);l(4,-5,7,-3,wood);
   for(let i=0;i<3;i++){
    const u=9+i*5,v=-11+i*3;
    l(u,v,u+6,v-5,ink,5);l(u+1,v,u+6,v-4,'#ffc887',4);
    r(u+2,v,3,1,cream);
   }
   o(20,-2,5,3,'#f8ad71');r(19,-2,4,1,'#ffce99');
   l(14,-11,21,-7,wood,5);l(14,-11,21,-7,'#ffbc84',4);r(15,-11,3,2,cream);
  });
 }
 function detail(g,t){
  const {r,p,l,o,poly,stripe,light,panel,roundel}=g;
  // 先露出封口，再把上一年的存件联抄到新联上，最后夹回簿子。
  const written=ease(t,11.55,12.85),slide=ease(t,11.15,11.64),clip=ease(t,13.01,13.68);
  stripe(-102,-51,208,104,'#49253e','#71404c','#48213d');
  r(-100,-49,203,99,'#317173');r(-99,-48,202,4,'#81ba9c');r(-98,45,201,4,'#1e4c60');
  for(let i=-92;i<=98;i+=7){r(i,-47,4,1,'#f8d581');r(i,46,4,1,'#91bc9b')}
  for(const x of [-92,5]){
   panel(x,-42,89,84,'#b18363','#edc385','#552644');
   r(x+2,-40,84,78,cream);r(x+5,-39,79,75,'#ffdf9c');
   for(let i=0;i<9;i++)r(x+5,-28+i*7,76,1,'#a58676a0');
   r(x+14,-38,1,73,'#bf696aaa');
  }
  r(-2,-43,6,87,'#4c3243');
  for(let j=-36;j<43;j+=13){
   r(-8,j,18,6,ink);r(-7,j+1,16,4,'#a47255');r(-6,j+1,14,2,sun);p(2,j+1,cream);
  }
  // 私人录音只露信封和蜡印，留存的是资料室自己的旧联。
  r(-87,-27,72,42,wood);r(-86,-26,70,40,'#c78658');
  poly('#855050',-86,-26,-16,-26,-51,1);
  poly('#ffdfa0',-86,-26,-16,-26,-51,-2);
  roundel(-50,-7,10,9,'#c73745',wine);roundel(-50,-7,7,6,cherry,roseTint);
  g.path('#ffe0a3',-54,-7,-52,-9,-49,-6,-46,-8);
  r(-85,3,55,30,paper);r(-84,3,53,2,cream);
  // 带孔的存件底联只折开下半页，好让信封的封口一直看得见。
  g.windowBox(-83,2,68,33,()=>carbon(g,-82,1,65,43,false,5));
  const x=blend(26,13,slide),y=blend(-28,-23,slide);
  carbon(g,x,y,70,52,true,floor(written*5));
  // 两只存件角，夹好后新联与旧联露出的部分同样宽。
  for(const u of [-85,13]){
   poly('#d0905a',u,21,u,35,u+15,35);
   poly('#c47a4e',u+70,21,u+70,35,u+55,35);
   l(u,21,u+15,35,peach);l(u+70,21,u+55,35,peach);
  }
  const a=blend(-42,-31,clip);
  panel(32,a,31,13,'#c47b42','#ffe092','#713741');
  r(35,a+7,25,3,ink);r(36,a+8,23,1,gold);
  roundel(47,a+3,3,3,'#ffda69');p(47,a+3,wood);
  if(t<13.33){
   const k=1-ease(t,11.3,11.65)+ease(t,12.87,13.33);
   g.windowBox(-102,-51,208,104,()=>keeperHand(g,x+5+round(written*21)+round(99*k),y+18+round(1.2*sin(t*25))-round(29*k)));
  }
  light(0,0,106,80,'#ffdf8236');
 }
 function chShot(g,t){
  const {r,c,light,at}=g;
  const dim=(1-ease(t,.5,2.44))*.61;
  if(dim>0){
   c.save();c.globalAlpha*=dim;r(0,0,480,270,'#140f30');c.restore();
   light(259,73,88,80,'#dff9ef23');
  }
  const enter=ease(t,10.87,11.54);
  if(!enter)return;
  c.save();c.globalAlpha*=enter;
  r(0,0,480,270,'#160f2e65');
  const y=blend(82,69,enter);
  light(242,y,175,123,'#e9a85945');
  at(239,y,()=>{
   r(-100,-47,211,105,'#2717379a');
   detail(g,t);
  });
  c.restore();
 }
 function archiveState(e){
  const f=e.flags||{},year=e.ending==='ch',finale=year&&e.finale===true;
  return {year,finale,night:!year&&e.phase==='night',view:!finale&&!!f.archive_case,tape:!finale&&!!f.archive_tape,
   browsed:!finale&&!!f.archive_paper,viewBox:!finale&&!!f.archive_box,wrote:!finale&&!!f.archive_wang};
 }
 scenery.archive=room(archive,archiveState,archiveBase,archiveLife,furniture,paperLife,nearArchive,211,chShot);
})();
