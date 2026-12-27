// 沿江大楼 · 五分钟站。桌面、幕布、楼下的车同在一间屋里。
(()=>{
 'use strict';
 const W=window.QCWorld,M=Q.ehtRoom;
 const {main,button:b,row,prop,slip}=W;
 const ink='#121830',sea='#18395a',haze='#426b81',glass='#66c4bb',shine='#b9edcf',
  paper='#fff2ce',lamp='#ffcf76',clay='#bb6556',wood='#865062',deep='#352645',red='#de5e52';
 const layout={
  spawn:[145,237],walk:[18,182,462,252],
  blocks:[[18,182,260,202],[276,182,389,195]],
  spots:{eht:[126,131],clock:[273,62],man:[43,135],lens:[213,145],wall:[349,107],exit:[450,111]},
  approach:{eht:[127,219],clock:[268,212],man:[43,220],lens:[213,220],wall:[349,213],exit:[446,194]},
  zones:{eht:[84,90,174,158],clock:[250,27,293,74],man:[23,80,74,158],lens:[183,91,246,158],wall:[300,37,417,165],exit:[431,50,472,169]}
 };
 const grape='#4b2e50',violet='#614866',rose='#f89572',mint='#9fdfbc',gold='#ffe787',
  cream='#f6d9a6',copper='#ad6750',umber='#563142',jade='#286471',aqua='#47978c',celadon='#85b79a';
 function star(g,x,y,tone=lamp){
  g.poly(tone,x,y-5,x+2,y-2,x+6,y-1,x+2,y+1,x+3,y+5,x,y+3,x-3,y+5,x-2,y+1,x-6,y-1,x-2,y-2)
 }
 function reel(g,x,y,u,v,tint=umber){
  const {r,oval}=g;
  oval(x,y,u,u,ink);oval(x,y,u-1,u-1,tint);oval(x,y,u-3,u-3,wood);
  for(let j=0;j<5;j++){
   const a=j*Math.PI*2/5+v;
   oval(x+(u-5)*Math.cos(a),Math.round(y+(u-5)*Math.sin(a)),2,2,ink)
  }
  r(x-1,y-1,3,3,lamp)
 }
 function vista(g,phase){
  const {r,p,oval,poly,line,glow,grad,rand,pick}=g,night=phase==='night';
  r(18,23,214,92,grad(23,92,'#191d53','#744e89','#ec8c82'));
  if(night){
   glow(71,51,34,'#efbc995f');oval(71,51,11,11,cream);oval(75,47,11,11,'#53417a');
   for(let i=0;i<42;i++){const x=20+rand(207),y=25+rand(35);p(x,y,pick([lamp,mint,cream]))}
   for(let i=0;i<14;i++)r(17+rand(210),40+rand(22),5+rand(24),1,'#ffdfaf48')
  }
  W.hourSky?.(g.c,'signalroom',phase);
  poly(night?violet:haze,17,85,17,66,41,62,59,69,96,55,127,63,159,52,188,66,202,57,237,65,237,85);
  for(let x=17;x<236;){
   const w=4+rand(7),y=56+rand(17);
   r(x,y,w,40,pick(night?[grape,deep,violet]:[haze,wood,celadon]));
   for(let k=x+1;k<x+w-1;k+=3)for(let j=y+2;j<74;j+=3)if(!rand(3))r(k,j,1,2,night?lamp:sea);
   x+=w+1
  }
  for(let x=13;x<236;){
   const y=63+rand(13),w=9+rand(13),c=pick(night?[jade,deep,ink,sea]:[jade,haze,sea,aqua]);
   r(x,y,w,35,c);r(x+2,y-2,w-5,2,c);r(x,y,w,1,wood);
   if(!rand(3)){r(x+5,y-11,1,12,c);r(x+3,y-10,5,1,c)}
   for(let a=x+2;a<x+w-2;a+=4)for(let k=y+3;k<82;k+=5)r(a,k,2,3,pick(night?[lamp,cream,pinkTone,haze,sea]:[ink,jade,haze,mint]));
   x+=w+1
  }
  r(15,83,222,33,grad(83,32,night?sea:aqua,night?jade:haze,night?deep:sea));
  for(let i=0;i<108;i++)r(17+rand(214),85+rand(30),rand(10)+1,1,pick([wood,haze,glass,celadon,sea]));
  for(let i=0;i<6;i++){
   const x=25+rand(190);
   for(let n=0;n<7;n++)r(x+rand(6)-3,85+n*3,3+rand(6),1,n%2?rose:lamp)
  }
  // 桥面的小车和旧站里的一样，顶子一线乳白。
  for(const x of [57,182]){
   r(x,49,3,48,sea);r(x,48,3,2,lamp);r(x-2,92,7,4,deep);
   for(let i=1;i<=3;i++){
    line(x+1,50+i*6,x+34,79,sea);line(x+1,50+i*6,x-31,79,sea)
   }
  }
  r(17,78,221,5,ink);r(17,79,221,1,rose);r(17,81,221,1,jade);
  for(let x=23;x<238;x+=11)r(x,77,3,1,paper);
  for(let k=0;k<4;k++)poly('#abfff611',22+k*68,21,31+k*68,21,67+k*68,112,60+k*68,112)
 }
 const pinkTone='#f98f7d';
 function paving(g){
  const {r,line,grad,poly,glow,rand,pick}=g;
  r(0,163,480,107,grad(163,107,ink,sea,deep));
  const rows=[165,176,189,205,224,245,270];
  for(let j=0;j<6;j++){
   const y=rows[j],b=rows[j+1],first=35+j*j,second=35+(j+1)**2;
   for(let i=-8;i<8;i++){
    const x=234+i*first,z=234+i*second;
    poly((i+j)%2?'#5c759326':'#843d6c35',x,y,x+first,y,z+second,b,z,b);
    line(x,y,z,b,ink);line(x+1,y+1,z+1,b,'#426b8177')
   }
   r(0,y,480,1,ink);r(0,y+1,480,1,'#758bc643')
  }
  poly('#8addd91b',39,169,157,169,82,270,0,270,0,231);
  poly('#ef80621f',176,170,214,170,197,270,114,270);
  poly('#ffbc6c3b',428,169,471,169,476,187,414,270,313,270);
  for(let x=125;x<430;x+=67)poly('#ffd19c0e',x,174,x+17,174,x+38,270,x-23,270);
  for(let i=0;i<109;i++){
   const x=rand(480),y=183+rand(86);
   r(x,y,2+rand(13),1,pick(x>360?['#eca66339','#fbce8d5c']:['#4683813d','#22376674']))
  }
  glow(125,184,81,'#52bdac2c');glow(440,181,65,'#ffe5882e');
  poly('#080e239e',0,166,248,166,273,202,254,211,0,216);
  poly('#130d2377',272,172,409,172,393,195,278,204);
  // 一截扎过的电源线伏在桌脚，留出整条过道。
  g.path(ink,22,190,21,207,40,214,59,214,79,207,94,208,105,220,124,222,141,215,156,203,168,194);
  r(95,210,6,2,copper);r(82,207,8,1,cream);
  for(let u=0;u<2;u++){
   g.oval(26+u*7,205+u*4,19,6,ink);g.oval(26+u*7,205+u*4,17,5,sea)
  }
 }
 function doorway(g){
  const {r,panel,poly,glow,label,line}=g;
  panel(427,27,50,150,wood,copper,ink);r(431,31,42,142,ink);
  r(434,40,38,132,cream);r(439,47,32,125,lamp);
  for(let j=0;j<7;j++){r(433,158-j*8,38,7,copper);r(434,158-j*8,38,1,gold)}
  poly(ink,436,39,464,35,464,176,436,171);
  poly(jade,437,41,462,37,462,173,437,170);
  r(461,38,1,134,glass);
  panel(440,47,19,55,sea,haze,ink);r(442,49,14,50,deep);
  for(let j=0;j<10;j++)r(442,49+j*5,14,2,brickTint);
  panel(441,126,17,32,tealShadow,jade,sea);
  panel(454,107,6,14,wood,cream,ink);r(449,112,10,2,lamp);
  panel(427,10,50,20,jade,mint,sea);label('电台 →',452,20,11,paper);
  glow(470,103,32,'#f2a25930');line(466,46,466,171,gold)
 }
 const brickTint='#b9554a',tealShadow='#25515d';
 function face(g){
  const {r,oval,p,line,poly,panel,label,glow}=g;
  line(246,0,246,80,ink,3);line(248,0,248,76,jade);
  panel(266,7,14,14,copper,lamp,umber);r(268,14,10,11,ink);
  oval(273,53,24,24,ink);oval(273,51,23,23,umber);oval(273,50,21,21,copper);
  oval(273,50,19,19,deep);oval(273,50,17,17,cream);
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6;r(273+Math.sin(a)*14,50-Math.cos(a)*14,1,i%3?1:2,umber)
  }
  poly(ink,272,46,264,31,273,28);
  line(273,50,270,39,ink,2);line(273,51,285,44,brickTint,2);
  r(271,49,5,5,copper);r(272,50,2,2,gold);p(264,59,gold);
  r(259,76,21,24,ink);r(260,77,19,20,cream);r(260,77,19,5,red);label('17',270,90,10,umber);
  r(271,95,9,3,rose);star(g,287,83,gold);
  glow(272,48,33,'#f8b46031')
 }
 function room(g,phase){
  const {r,panel,poly,grad,windowBox,line,oval,label,glow,pick,rand}=g;
  r(0,0,480,270,grad(0,183,ink,'#233456',grape,deep));
  for(let x=0;x<480;x+=21){r(x,0,1,183,ink);r(x+1,0,1,183,'#71639d33')}
  panel(-6,133,492,35,grape,wood,deep);
  for(let x=0;x<477;x+=10){r(x,137,2,32,umber);r(x+3,137,1,32,wood)}
  r(0,0,480,7,ink);r(0,8,480,1,wood);
  paving(g);doorway(g);
  panel(8,13,234,112,wood,copper,ink);
  panel(13,18,224,102,sea,glass,ink);
  g.windowBox(18,23,214,92,()=>vista(g,phase));
  for(const x of [85,162]){r(x,17,6,103,ink);r(x+1,17,2,103,wood);r(x+4,17,1,103,copper)}
  for(const y of [38,104]){r(17,y,218,3,deep);r(17,y,218,1,haze)}
  r(12,118,227,4,copper);r(14,118,224,1,cream);
  // 百叶窗一半没收上去。右边有位子放旧幻灯片。
  for(let i=0;i<5;i++){
   r(17,15+i*4,217,4,deep);r(17,16+i*4,217,2,i%2?jade:haze);
   for(const x of [35,209])r(x,15+i*4,1,4,ink)
  }
  line(226,29,226,68,cream);line(228,29,228,64,wood);oval(227,68,2,4,lamp);
  for(let i=0;i<8;i++)r(174+i*4,110-rand(7),3,12,pick([gold,red,aqua,wood]));
  panel(127,11,82,22,ink,glass,deep);label('五分钟站',168,22,14,paleSign);
  r(130,15,3,15,red);r(203,15,3,15,red);
  glow(168,22,49,'#facd723d');
  face(g);
  // 升降幕有卷边、裂开的折缝和下边压住纸的两枚夹子。
  for(const x of [313,402]){line(x,0,x,39,ink,2);line(x+2,0,x+2,39,wood)}
  panel(292,28,132,99,deep,wood,ink);
  panel(296,32,125,90,wood,cream,grape);r(300,37,117,81,ink);
  panel(291,25,136,10,tealShadow,glass,ink);panel(291,119,136,9,umber,lamp,deep);
  for(const x of [303,408]){panel(x,117,6,14,jade,mint,ink);r(x+1,127,3,4,ink)}
  panel(269,151,144,44,grape,copper,ink);r(271,153,139,4,wood);
  for(let i=0;i<3;i++){
   const x=273+i*46;
   panel(x,158,44,31,ink,wood,ink);
   for(let k=0;k<12;k++)r(x+4+k*3,163+rand(5),2,21-rand(5),pick([haze,jade,wood,copper,grape]));
   r(x+3,181,38,5,deep);r(x+2,188,39,1,copper)
  }
  // 场边的两只空片箱和一只闸盒。
  for(const [x,y,w] of [[278,141,33],[282,134,30],[374,144,23]]){
   panel(x,y,w,9,tealShadow,glass,ink);r(x+4,y+3,11,3,cream);r(x+w-7,y+4,4,1,rose)
  }
  r(307,146,40,5,deep);r(309,146,34,2,paper);r(323,148,28,2,copper);
  r(256,145,9,11,cream);r(258,147,4,7,wood);
  g.path(ink,252,160,254,172,262,175,267,167,267,159,261,153)
 }
 const paleSign='#fbedbf';
 function counter(g){
  const {r,line,poly,panel}=g;
  panel(12,149,238,54,umber,copper,ink);
  for(const x of [15,69,179,236])panel(x,168,8,38,grape,wood,ink);
  r(75,169,106,35,ink);r(82,169,89,27,deep);
  for(let j=0;j<7;j++)r(88+j*11,170,2,23,grape);
  for(const x of [21,186])for(let k=0;k<2;k++){
   const y=169+15*k;
   panel(x,y,48,15,wood,copper,deep);panel(x+16,y+3,17,6,umber,lamp,ink);r(x+19,y+4,10,2,cream)
  }
  r(79,195,98,2,umber);r(79,195,98,1,wood);
  poly(ink,18,136,244,136,257,160,7,160);
  poly(copper,19,137,241,137,254,158,9,158);
  for(let i=0;i<6;i++)r(20+i%3*8,139+i*3,203-i*5,1,i%2?wood:rose);
  panel(7,157,250,10,wood,lamp,ink);r(8,160,246,1,umber);
  r(91,162,77,3,copper);r(118,163,32,1,rose);
  // 一只靠背椅。旧筐早还给食堂了。
  panel(22,97,45,48,umber,red,ink);r(28,99,28,39,wood);r(31,102,21,30,brickTint);
  for(const x of [27,57])r(x,103,1,25,rose);
  line(33,107,45,124,umber)
 }
 function keeper(g,t,after){
  const {r,p,line,oval,poly,panel}=g,blink=t%4.5<.14;
  const y=105+(Math.sin(2*t)>.3?1:0),wave=Math.round(Math.sin(5*t)*2);
  // 蓝绿短袖、工号绳和一只弯在领边的星。写字时手腕压着旧日历。
  poly(ink,26,146,27,126,41,117,57,118,71,124,76,140,63,145);
  poly(jade,28,143,29,126,43,119,57,119,70,126,73,140,61,143);
  poly(aqua,36,128,44,120,62,123,65,143,40,143);
  r(43,114,12,10,copper);poly(rose,42,118,54,119,55,124,50,128);
  poly(mint,39,119,47,125,43,130,35,123);
  poly(mistTone,57,120,52,126,57,129,60,123);
  line(44,126,50,138,deep);line(56,127,50,138,deep);r(48,137,6,5,cream);
  star(g,36,133,cream);
  oval(47,y-2,18,19,ink);oval(48,y-2,17,17,umber);oval(50,y,14,14,copper);
  oval(52,y-1,13,14,rose);oval(53,y-1,11,13,'#ffc889');
  r(62,y,4,5,'#ffc889');r(64,y+3,2,1,copper);
  oval(34,y+1,4,5,copper);oval(35,y+1,3,3,rose);r(34,y,3,1,wood);
  poly(ink,30,y-4,28,y-15,36,y-19,35,y-23,45,y-21,52,y-23,62,y-19,68,y-10,65,y-6,
   60,y-9,60,y-5,53,y-10,52,y-6,47,y-9,42,y-2,39,y-5,36,y+1);
  poly(deep,30,y-14,40,y-18,48,y-19,60,y-16,62,y-12,53,y-15,51,y-12,40,y-14,40,y-10);
  r(36,y-16,7,2,wood);r(45,y-17,6,1,wood);r(30,y-9,2,6,grape);
  for(const x of [48,60]){
   r(x-2,y-5,5,1,umber);r(x,y-1,2,blink?1:3,ink);
   if(!blink)p(x,y-1,paper)
  }
  r(43,y+4,6,2,rose);r(53,y+7,6,1,wood);
  if(after){r(54,y+8,4,1,red);p(59,y+6,wood)}
  // 大格日历和铅笔。
  poly(ink,25,141,71,141,84,159,29,159);
  poly(cream,27,140,70,140,82,157,30,157);
  for(let j=0;j<4;j++)r(34,142+4*j,38+j,1,rose);
  for(let j=0;j<6;j++)line(34+j*7,141,36+j*7,155,copper);
  r(57,147,5,3,brickTint);
  line(30,128,26,140,ink,9);line(30,128,26,140,aqua,7);
  line(27,140,38,144,copper,6);line(27,140,38,144,rose,5);oval(43,147,5,3,'#ffc889');
  if(!after){
   line(65,125,67,137,jade,8);line(68,137,56+wave,141,copper,7);line(68,137,56+wave,141,rose,6);
   oval(56+wave,143,5,4,'#ffc889');line(51+wave,149,63+wave,130,ink,2);line(52+wave,148,63+wave,130,gold);
   r(62+wave,130,3,3,red)
  }else{
   line(63,125,72,130,jade,8);line(73,131,72+wave,114,rose,6);
   oval(74+wave,114,4,5,'#ffc889');
   for(let i=0;i<3;i++)r(71+i*2+wave,105+Math.abs(i-1)*2,1,7,'#ffc889');
   line(68+wave,110,70+wave,116,'#ffc889',2);
   line(48,154,69,145,ink,2);line(48,154,69,145,gold)
  }
 }
 const mistTone='#84d1ab';
 function monitor(g,t,d){
  const {r,p,panel,poly,line,label,glow,oval}=g,full=M.won(d);
  panel(99,130,65,17,wood,cream,deep);
  poly(ink,83,91,91,85,165,85,173,93,173,145,84,145);
  poly(copper,84,90,92,86,164,86,171,94,163,104,84,95);
  poly(umber,165,91,172,93,172,141,162,145,159,101);
  for(let j=0;j<12;j++)r(167,100+j*3,5,1,ink);
  panel(83,90,83,54,cream,paper,wood);r(86,140,76,2,copper);
  panel(88,94,64,45,umber,wood,paper);panel(90,96,60,41,ink,jade,deep);
  r(92,98,56,37,sea);
  if(full){
   const x=98+Math.round(t%7*6);
   for(let j=0;j<5;j++){
    const u=94+j*11,y=119-(d.ticket[j]||0)*4;
    r(u,106+j%2,9,20,j%2?tealShadow:grape);
    r(u+2,y,4,3,gold);r(u+2,y,1,3,paper)
   }
   r(93,127,55,1,lamp);r(x,122,9,4,red);r(x,122,8,2,cream);
   label('夜车',120,103,10,paper);
   glow(121,120,39,'#ffd77850')
  }else{
   label('five.qc',120,109,13,mint);
   for(let i=0;i<3;i++)r(98+i*16,121,12,5,M.got(d,i)?lamp:haze);
   if(t%3<2)r(98,129,5,1,glass)
  }
  for(let j=0;j<9;j++)r(92,98+j*4,56,1,'#1021392d');
  r(93,98,53,1,glass);r(92,99,1,18,glass);
  for(let j=0;j<5;j++)r(155,99+j*3,7,1,wood);
  panel(155,118,7,11,copper,paper,umber);r(157,120,3,4,wood);r(156,134,5,2,glass);p(159,134,paper);
  poly(ink,94,145,150,145,158,156,88,156);
  poly(cream,96,145,149,145,155,154,90,154);
  for(let j=0;j<3;j++)for(let k=0;k<12;k++)r(96+k*4-j,146+2*j,3,1,umber);
  r(111,152,22,1,wood);
  g.path(ink,165,138,177,140,181,144,178,148,168,150);
  oval(167,151,5,4,deep);oval(167,150,4,3,cream);r(167,147,1,4,copper)
 }
 function projector(g,t,n){
  const {r,panel,oval,line,glow,label}=g,col=[lamp,mistTone,pinkTone][n];
  r(190,151,8,4,ink);r(228,151,8,4,ink);
  line(194,105,211,136,ink,4);line(227,104,216,134,ink,3);
  reel(g,198,104,14,t*1.4,rose);reel(g,226,103,13,t*1.4,copper);
  line(197,90,226,90,deep);line(185,104,191,129,ink);line(239,104,232,128,ink);
  panel(186,117,50,35,tealShadow,celadon,ink);
  r(189,121,39,25,haze);r(190,122,35,12,sea);
  for(let x=192;x<205;x+=2)r(x,122,1,13,ink);
  for(let i=0;i<3;i++)r(193+i*5,139,3,3,i===n?col:deep);
  oval(210,127,7,7,deep);oval(210,127,5,5,cream);oval(210,127,3,3,col);
  glow(210,127,11,'#ffdd7884');
  panel(219,122,24,16,umber,copper,ink);
  for(let j=0;j<4;j++)r(227+j*4,121,2,17,ink);
  oval(244,129,5,10,ink);oval(245,129,4,9,col);r(246,122,2,15,paper);
  r(217,141,9,3,ink);r(218+Math.round(n*2),140,3,5,col);
  glow(245,129,23,col+'64');glow(211,149,29,'#ff964739');
  // 开机时纸签夹在桌沿，投影仍可独立转动。
  panel(192,160,44,17,cream,paper,wood);label('三格',214,169,10,umber);
  r(195,158,3,5,glass);r(232,159,2,6,wood)
 }
 function shadow(g,d,t,lens){
  const {c,r,p,poly,line,oval,glow,windowBox,grad,rand}=g;
  const full=M.won(d),col=[lamp,mistTone,pinkTone][lens];
  poly(col+'19',247,123,301,41,415,41,416,116,301,116,247,136);
  poly(col+'15',247,125,305,50,305,110,247,134);
  for(let i=0;i<21;i++){
   const x=256+rand(44);p(x+Math.sin(t+i)*2,130-(x-254)*.83+rand(11)+Math.sin(t*1.7+i)*3,col+'ab')
  }
  windowBox(301,39,115,77,()=>{
   r(301,39,115,77,grad(39,77,sea,deep,ink));
   const x=(t*12)%111;
   if(lens===0){
    // 胶片里的街道，灯位取自上一趟车票。
    r(301,39,115,77,grad(39,61,nightBlue,violet,copper));
    oval(324,56,10,10,paper);oval(328,53,10,10,violet);
    for(let i=0;i<11;i++){
     const u=302+i*11;
     r(u,61+rand(10),8,34,sea);r(u+2,66,1,3,brickTint)
    }
    for(let i=0;i<5;i++){
     const u=306+i*22,v=80-(full?d.ticket[i]:1)*8;
     r(u,61+i%3*3,17,33,i%2?tealShadow:grape);
     for(let j=0;j<3;j++)r(u+3,64+8*j,10,5,nightBlue);
     if(full||M.got(d,i%3)){r(u+3,v,10,5,lamp);r(u+7,v,1,5,brickTint)}
    }
    line(301,92,415,92,gold,2);r(301,95,115,21,ink);
    for(let q=0;q<27;q++)r(301+rand(106),98+rand(16),2+rand(6),1,q%3?aqua:copper);
    const cx=299+Math.round(x);
    r(cx,83,18,7,red);r(cx,83,17,3,cream);r(cx+1,90,3,2,ink);r(cx+13,90,3,2,ink);
    for(let q=0;q<4;q++)r(cx+2+q*4,84,2,3,tealShadow);
    p(cx+17,88,paper)
   }else if(lens===1){
    // 镜筒转到第二个缺口，桌上的旧胶圈放大到整面墙。
    for(let i=0;i<2;i++)for(let j=0;j<5;j++)r(305+j*24,44+60*i,11,6,tealShadow);
    reel(g,361,77,26,t,glass);
    oval(361,77,14,14,navyTone);oval(361,77,11,11,mistTone);
    g.label('5′',362,77,15,deep);
    r(311,78,20,2,mint);r(392,78,16,2,mint);
    for(let j=0;j<5;j++)r(308+j*22,97,9,2,full?lamp:glass)
   }else{
    for(let j=0;j<18;j++)p(302+rand(114),39+rand(67),paper);
    for(let j=0;j<5;j++){
     const u=314+j*22,v=70-Math.sin(j*2+t*.56)*16;
     star(g,u,v,j%2?lamp:rose);glow(u,v,12,rose+'50')
    }
    for(let j=0;j<8;j++){
     const u=301+j*16;r(u,96-j%3*3,14,27,nightBlue);
     poly(ink,u-2,98-j%3*3,u+8,88-j%3*3,u+16,98-j%3*3);
     r(u+3,100,4,7,aqua);r(u+9,100,3,6,full?lamp:rose)
    }
   }
   for(let j=0;j<19;j++)r(301,40+j*4,115,1,'#1b183632');
   for(const x of [338,377]){r(x,39,1,77,'#fde8bf41');r(x+1,39,1,77,'#1c172259')}
  });
  glow(348,72,60,col+'21')
 }
 const nightBlue='#161737',navyTone='#284760';
 let base,phase;
 function paint(c,s){
  if(s.layer==='front')return;
  if(!base||phase!==s.phase){
   base=W.paperCanvas();phase=s.phase;room(W.ink(base.getContext('2d'),141),phase)
  }
  c.drawImage(base,0,0);
  const g=W.ink(c,927),{r,p,oval,poly,glow,rand}=g;
  const t=s.still?2:s.t,d=!S.guest&&s.tasks?.eht||M.blank(),lens=!S.guest&&[1,2].includes(s.flags.ehtLens)?s.flags.ehtLens:0,full=M.won(d);
  const x=19+Math.round((t*7)%194);
  r(x,74,12,4,red);r(x,74,12,2,cream);
  for(let n=0;n<4;n++)p(x+n*3,75,ink);
  for(const a of [85,162])r(a,74,6,4,wood);
  counter(g);keeper(g,t,full);monitor(g,t,d);
  shadow(g,d,t,lens);projector(g,t,lens);
  if(full){
   // 撕孔后的副联落在片箱上，五个孔按车票位置打。
   poly(cream,315,132,362,135,360,164,312,159);
   r(318,139,39,2,rose);r(318,154,36,1,copper);
   for(let j=0;j<5;j++)oval(321+j*7,151-d.ticket[j]*3,2,2,ink);
   r(333,130,6,8,wood);r(335,130,2,7,lamp);
   glow(337,143,34,'#ffd37744')
  }
  for(let i=0;i<18;i++){
   const u=17+rand(217),v=12+rand(96);p(u+Math.sin(t+i)*2,v+Math.cos(t*.65+i)*2,paper+'80')
  }
 }
 const inRoom=()=>!S.guest&&W.live()&&S.river.scene==='signalroom';
 function silverScreen(){
  if(!inRoom())return;
  const pass=Q.ehtPrint();
  if(pass){
   W.pop('片箱上夹的车票','<figure class="eht-slip"></figure>'+row(main('reply:eht','半个钟的回信'),W.challenge('eht','再坐一趟')));
   const sheet=document.querySelector('#rvPanel .eht-slip');
   pass.setAttribute('role','img');pass.setAttribute('aria-label',pass.dataset.caption);sheet.append(pass)
  }else W.pop('隔两扇窗的银幕',slip('纸上还留着一道折痕。')+row(b('page:srfShoal-6','顺着折痕看'),b('page:ehtReel','看看剪下来的胶片')))
 }
 function play(){
  const d=S.tasks.eht||M.blank();
  W.pop('五分钟站 · 旧电脑',slip(M.won(d)?'窗里有人看见了你点的灯。':d.online?'有人在等夜车。':'车头在，后头的街道没了。')+
   row(W.challenge('eht',d.online?'开夜车':'拨旧站'),W.original('eht','读小格本的求助信'),d.bits?b('reply:eht','读回信'):''))
 }
 W.handlers.ehtLens=()=>{
  if(!inRoom())return;
  const n=((Number(W.flags().ehtLens)||0)+1)%3;
  W.remember('ehtLens',n);W.dismiss();W.hud();W.note(['夜车又回到江边。','胶圈转起来了，正中是五分钟。','屋顶冒出一排星。'][n])
 };
 W.scenery.signalroom={layout,paint};
 W.addPlace('signalroom',{
  title:'五分钟站',area:4,phase:'night',keys:['eht'],date:'2023 / 08 / 17　沿江大楼',
  env:()=>({actorScale:2}),
  spots:[
   {id:'eht',label:'旧电脑',story:true,action:play},
   prop('clock','缺口钟',()=>W.pop('半个钟的表盘',slip('表盘缺了一小块。搁在车窗上，那道口子刚好五分钟。')+row(b('page:ehtRide','听听那天的早班来电')))),
   prop('man','半个钟',()=>W.pop('半个钟',slip(M.won(S.tasks.eht)?'坐我的车吧，替你把靠背上的垫子立起来了。':'早班坐过了头，我就在窗上多写了一个字。')+row(W.challenge('eht','坐到窗边'),b('page:wbkShift-5','车窗上写的字')))),
   prop('lens','转镜筒',()=>W.pop('借来的投影机',slip('镜筒外面贴着三颗小星星。')+row(main('ehtLens','转一格'),b('page:ehtWide','看散场后的银幕')))),
   prop('wall','白纸银幕',silverScreen),
   W.walkTo('studio','回江面电台')
  ],
  hint(){return M.won(S.tasks.eht)?'幕布下夹着车票。':S.tasks.eht?.online?'夜车等你点灯。':'找回夜车残页。'}
 })
})();
