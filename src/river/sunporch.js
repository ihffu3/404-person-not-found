// 西巷晒相台。窗边有一根通到巷口的环绳。
(()=>{
 'use strict';
 const W=QCWorld,{row,slip,button:b,main,prop}=W,L=Q.lgnWindow;
 const layout={
  spawn:[241,227],walk:[15,171,465,251],
  blocks:[[15,171,72,196],[79,171,230,188],[236,171,339,189],[345,171,396,205]],
  spots:{lgn:[149,50],host:[290,125],slats:[38,61],plane:[365,141],exit:[440,104]},
  approach:{lgn:[150,199],host:[286,203],slats:[48,208],plane:[370,219],exit:[437,188]},
  zones:{lgn:[75,41,226,144],host:[251,89,327,168],slats:[10,24,58,96],plane:[344,113,393,161],exit:[409,37,470,166]}
 };
 const ink='#2c2239',wine='#6e3540',oak='#a75739',copper='#d78248',gold='#ffd582',cream='#fff5d3',jade='#26817b';
 const plum='#422649',deep='#312442',panelRed='#8b4540',cedar='#b36243',honey='#f5a15b',leaf='#18465b',teal='#206e70',aqua='#5cb09b',foam='#a6e2c0',milk='#ffdb92',orange='#ee6a45';
 let shutter=false,base,baseKey,flight;
 function sky(g,phase){
  const {c,line,r,p,poly,oval,grad,glow,rand,pick}=g;
  const dark=phase==='night';
  r(60,12,329,113,grad(12,107,'#544791','#e77382','#ffbd6e','#ffdd98'));
  glow(270,44,57,'#ffc16bdb');oval(270,44,15,15,'#ffffd4');
  for(const [x,y,w] of [[92,42,63],[141,26,38],[179,51,48],[317,41,26],[240,31,31],[253,63,46]]){
   for(let j=0;j<20;j++){
    const k=rand(w),h=1+rand(7)*(1-Math.abs(k/w-.5)*1.6);
    r(x+k,y-h,10+rand(9),h+1,'#bd6080');
    r(x+k,y-h-1,10+rand(9),1,'#ffba84')
   }
   r(x-9,y+2,w+27,1,'#ffcc957a')
  }
  W.hourSky?.(c,'sunporch',phase);
  // 晚场快开时，远处的水塔和旧厂都在窗外。
  g.windowBox(60,12,329,113,()=>{
   for(let i=0;i<31;i++){
    const x=58+i*11,y=62+rand(17);
    r(x,y,13,60,dark?'#2e315e':'#935374');r(x,y,13,1,dark?'#624a80':'#ec8970');
    if(i%3===1)r(x+3,y-7,3,7,dark?'#2a2754':'#945571')
   }
   const dusk=dark?'#282346':'#633960';
   const tower=176;
   for(let i=-1;i<=1;i+=2)line(tower+6*i,50,tower+11*i,89,dusk,3);
   for(let j=0;j<2;j++){
    const y=56+13*j;
    line(tower-8,y,tower+9,y+12,dusk);line(tower+9,y,tower-8,y+12,dusk)
   }
   r(165,39,24,14,dusk);r(165,51,25,2,'#573357');r(178,40,11,10,'#aa5266');
   poly(plum,162,39,175,32,192,39);line(175,32,191,38,'#e79256');p(174,31,cream);
   for(let i=0;i<12;i++){
    const x=53+i*29,y=67+rand(22),roof=pick([wine,plum,teal]);
    r(x,y,29,63,pick(['#563051','#3a375c','#693953']));
    r(x+19,y,10,60,'#312747');r(x-2,y,33,4,deep);r(x-2,y,33,1,roof);
    if(i%3===2){r(x+5,y-5,10,5,deep);r(x+5,y-5,11,1,'#ae6866')}
    for(let j=0;j<3;j++)for(let k=0;k<3;k++){
     const a=x+3+k*8,b=y+6+j*10;
     r(a,b,5,7,ink);r(a+1,b+1,3,5,rand(4)?pick([orange,milk,'#e59262','#7da799']):'#4b4763')
    }
   }
   for(let i=0;i<4;i++){
    const x=42+i*103,y=106+rand(10);
    poly(deep,x-9,y,x+6,y-11,x+82,y-11,x+104,y);r(x,y,104,31,plum);
    for(let j=0;j<25;j++)line(x-8+4*j,y-1,x+5+3.45*j,y-10,'#8d475f');
    r(x+3,y-12,82,2,'#3b2b4d');r(x-6,y,109,3,ink);r(x,y+4,105,1,panelRed)
   }
   r(327,37,4,89,deep);r(322,47,18,2,deep);r(322,56,18,2,deep);
   for(const x of [324,336])for(const y of [44,53]){r(x,y,2,4,plum);p(x,y,milk)}
   for(let j=0;j<2;j++)for(let x=62;x<389;x++){
    const h=x<328?(328-x)/266:(x-328)/61,y=45+9*j+(x<328?45:9)*h*(1-h);
    p(x,y,'#332342b5')
   }
   for(let i=0;i<6;i++){
    const x=228+i*16,y=49+11*Math.sin((328-x)/266*3);
    poly([teal,cedar,cream,wine,honey,aqua][i],x,y,x+9,y-1,x+3,y+9);p(x,y-1,ink)
   }
   r(60,12,329,110,dark?'#28205d37':phase==='morning'?'#ffeabc26':'#f2953920')
  })
 }
 function boards(g,phase){
  const {r,p,line,panel,poly,oval,rand,pick}=g;
  // 由近到远压窄木地板，在上面留一整道窗光。
  r(0,155,480,115,ink);
  for(let y=156,j=0;y<270;j++){
   const h=8+j;
   for(let x=-j*31%124;x<480;x+=124){
    r(x,y,123,h-1,pick(['#894444','#964841','#a95645','#8b474a']));
    r(x,y,123,1,'#d67a55');r(x,y+1,1,h-2,'#e6845ba0');
    for(let k=0;k<9;k++)r(x+4+rand(79),y+2+rand(h-4),3+rand(31),1,rand(2)?'#67375088':'#ef9a5e55');
    for(const u of [3,119]){p(x+u,y+3,ink);p(x+u,y+4,honey)}
   }
   y+=h
  }
  const shift=phase==='morning'?42:-70;
  if(!shutter&&phase!=='night'){
   for(const [x,w] of [[72,142],[237,141]]){
    poly('#ffae544c',x,164,x+w,164,x+w+shift,260,x+shift,260);
    for(let i=0;i<6;i++)line(x+shift+i*2,259,x+i*2,164,'#ffdf7222',2)
   }
   for(let i=0;i<3;i++)poly('#5a214547',112+48*i,216,153+48*i,216,143+48*i,228,100+48*i,228)
  }
  if(shutter)for(let j=0;j<7;j++)r(0,165+j*16,395,7,'#391f4266');
  poly('#3c183d66',0,162,409,162,375,199,0,207);
  for(const [x,y,w,h] of [[28,196,51,6],[153,185,89,7],[290,190,60,8],[365,200,49,6]])oval(x,y,w,h,'#2a193f88');
  panel(5,133,393,33,oak,gold,wine);r(9,144,384,19,panelRed);
  for(let i=0;i<19;i++){r(9+i*20,145,1,19,wine);r(10+i*20,145,1,19,oak)}
  poly('#3b1e4559',413,164,472,164,479,204,400,204);
  panel(406,183,66,16,teal,aqua,ink);
  for(let x=410;x<470;x+=3)r(x,185,1,12,leaf);
  for(const y of [186,194])r(409,y,60,1,foam)
 }
 function door(g){
  const {r,p,poly,grad,label,panel,line}=g;
  panel(398,12,82,167,oak,honey,ink);
  r(405,21,68,149,ink);r(410,25,60,142,grad(21,144,plum,deep,'#be6454'));
  for(let i=0;i<5;i++){
   const y=111+i*12;
   r(409,y,63,9,'#472949');r(409,y,63,2,cedar);r(410,y+1,43,1,honey)
  }
  poly(leaf,407,23,437,23,433,97,407,110);
  poly(jade,442,23,472,23,474,106,448,99);
  for(let i=0;i<3;i++){r(411+7*i,24,3,74-i*2,teal);r(449+7*i,24,3,72+i*2,'#14425d')}
  g.path(gold,408,104,433,94,436,30);g.path(aqua,444,31,450,95,471,102);
  line(417,50,440,31,ink);line(440,31,463,50,ink);
  panel(409,49,62,29,'#164653',aqua,ink);label('影院',440,63,16,cream);
  for(const x of [413,466])for(let y=52;y<75;y+=5)r(x,y,2,2,gold);
  panel(396,168,84,10,cedar,honey,wine);r(404,169,67,1,gold);
  for(const x of [401,475])for(const y of [37,93,147])p(x,y,milk)
 }
 function frame(g,phase){
  const {r,p,panel,poly,line,rand,pick,oval}=g;
  r(0,0,480,170,wine);sky(g,phase);
  for(const x of [5,51,225,386]){
   panel(x,4,x===225?7:11,129,oak,copper,ink);r(x+2,6,1,119,honey);
   for(let i=0;i<10;i++)r(x+3+rand(3),9+rand(102),1,5,'#63314477')
  }
  r(60,12,325,5,'#40204a55');panel(0,0,480,12,wine,copper,ink);
  r(4,2,472,1,'#ed9a5d99');
  for(let j=0;j<50;j++)r(rand(463),3+rand(6),5+rand(15),1,rand(2)?'#381d4140':'#e9885677');
  panel(10,16,42,113,leaf,aqua,ink);
  for(let i=0;i<10;i++){
   const y=21+i*10;
   r(9,y,44,8,teal);r(9,y,44,2,aqua);r(9,y+7,44,2,deep);
   r(13,y,13,1,foam);r(21,y+3,28,1,jade)
  }
  r(47,26,1,67,milk);oval(47,95,3,5,honey);p(46,93,cream);
  if(shutter)for(let i=0;i<10;i++){
   const y=16+i*11;
   r(62,y,324,8,'#13364fe3');r(62,y,324,2,'#489b99ce');r(62,y+2,324,1,'#ffd46767')
  }
  panel(0,124,401,11,oak,copper,ink);r(6,125,385,2,gold);
  boards(g,phase);door(g);
  // 老挂钩、绿萝和两只铁皮罐。
  for(const x of [73,208,273,348]){r(x,9,3,9,ink);r(x+2,16,5,2,ink);p(x,10,gold)}
  for(let i=0;i<6;i++){
   const x=63+i*20,h=26+rand(31),f=x+rand(8);
   line(x,7,f,h,deep,1);
   for(let y=13;y<h;y+=8){
    const u=x+Math.round((f-x)*(y-7)/(h-7)),d=rand(2)?1:-1;
    poly(leaf,u,y,u+d*9,y-2,u+d*7,y+7,u+d*4,y+10);
    poly(pick([jade,teal,aqua]),u,y,u+d*8,y-2,u+d*5,y+7);
    p(u+d*3,y+1,foam)
   }
  }
  for(const [x,y] of [[15,140],[30,145],[47,139]]){
   panel(x,y,13,26,pick([leaf,jade,wine]),copper,ink);
   r(x+1,y+7,11,10,cream);r(x+3,y+9,7,3,orange);r(x+4,y+14,5,1,oak)
  }
  panel(5,162,59,30,oak,copper,ink);r(8,166,53,19,panelRed);
  for(let j=0;j<3;j++){r(9,166+6*j,49,1,ink);r(9,167+6*j,48,1,copper)}
  panel(22,170,21,10,milk,cream,wine);r(26,173,12,1,wine);r(26,175,10,1,oak);
  for(const x of [79,202,241,325]){
   panel(x,146,11,42,oak,honey,ink);r(x+3,157,2,26,panelRed);r(x,183,11,3,wine)
  }
  panel(68,140,159,15,oak,gold,ink);panel(233,144,106,13,oak,gold,ink);
  for(let j=0;j<24;j++)r(70+rand(244),147+rand(5),5+rand(13),1,wine+'70');
  panel(89,158,110,8,oak,gold,ink);
  // 穿过眼镜铺的麻绳从左边的木轮绕回来。
  for(const x of [68,230]){
   panel(x-5,48,11,96,oak,honey,ink);
   oval(x,63,9,9,deep);oval(x,63,7,7,copper);oval(x,63,4,4,oak);oval(x,63,2,2,milk);
   r(x-3,76,1,58,copper);r(x-3,83,6,2,wine)
  }
  for(let x=68;x<231;x++){
   const y=55+9*Math.sin((x-68)/162*Math.PI);
   p(x,y+2,ink);p(x,y+1,oak);p(x,y,cream);p(x,y+14,wine)
  }
  panel(95,115,109,22,'#164752',gold,ink);g.label('窗台第四排',150,126,14,cream);
  for(const x of [99,198])r(x,120,2,2,milk);
  // 飞机窝。抽屉上是收回来的相片袋。
  panel(341,146,54,52,teal,foam,ink);
  for(let i=0;i<2;i++){
   panel(344,149+22*i,48,21,jade,aqua,ink);panel(357,153+22*i,22,8,cream,milk,leaf);
   r(361,156+22*i,14,1,oak);r(362,162+22*i,12,2,leaf);r(363,162+22*i,10,1,gold)
  }
  panel(338,143,60,6,oak,gold,ink);
  for(let i=0;i<7;i++){r(345+i,140-i,30,1,cream);p(352+i,140-i,teal)}
  for(let x=12;x<60;x+=10){panel(x,116+rand(10),12,13,wine,honey,ink);r(x+2,118,10,2,cream)}
 }
 function clip(g,t,d){
  const {r,p,panel,oval,line,poly}=g;
  const y=105+Math.round(Math.sin(t*1.75)),head=d?.done?1:0;
  // 铅笔落到相纸上时，两只手一按一写。
  panel(264,112,50,26,'#6c3241',copper,ink);
  poly(ink,267,144,266,125,275,115,289,111,305,115,313,123,314,144);
  poly(teal,269,142,270,124,277,115,291,114,304,117,311,125,311,143);
  poly(foam,273,116,287,128,291,120,296,128,305,117,295,115);
  poly(leaf,273,119,287,133,291,126,300,133,308,118,310,144,271,144);
  for(const x of [275,302]){r(x,119,4,21,cedar);r(x,119,1,19,gold);p(x+2,132,cream)}
  oval(290,y-3,18,18,ink);r(271,y-7,37,18,ink);
  oval(274,y+3,4,5,honey);oval(306,y+3,4,5,honey);
  oval(290,y+2,14,13,'#d57954');oval(290,y+1,14,12,'#ffbb7f');
  r(279,y-5,21,3,'#ed8d61');
  poly(ink,272,y-6,275,y-16,281,y-21,299,y-21,305,y-16,310,y-3,306,y+8,302,y+5,300,y-6,296,y-2,285,y-5,280,y,280,y-4,275,y+6);
  poly(plum,272,y-8,276,y-16,285,y-21,300,y-18,302,y-12,293,y-15,282,y-14);
  r(278,y-15,9,2,'#735071');r(287,y-16,5,1,'#935f7e');r(272,y-9,1,6,honey);
  const blink=t%4.4<.18;
  for(const x of [282,295]){
   r(x-1,y-1,5,1,'#883f37');
   r(x,y+2-head,3,blink?1:4,ink);if(!blink)p(x,y+2-head,cream);
   r(x-2,y+7,5,1,'#ef7658')
  }
  r(288,y+9,5,1,wine);if(head)r(289,y+10,3,1,wine);
  panel(299,y-13,11,7,'#e65337',gold,ink);
  g.path(milk,301,y-13,299,y-17,305,y-18,307,y-13);
  g.path(cream,302,y-6,302,y-3,306,y-3,307,y-6);
  panel(248,137,82,16,cedar,milk,ink);
  r(254,138,17,3,cream);r(301,143,27,4,cream);
  const hand=295+Math.floor(4*Math.sin(t*4));
  poly(cream,274,134,304,135,311,150,268,149);
  for(let i=0;i<3;i++)r(278,138+i*3,13+2*i,1,oak);
  line(265,123,274,139,ink,9);line(266,123,275,138,aqua,7);
  line(309,124,hand,138,ink,9);line(310,123,hand+1,138,teal,7);
  for(const [x,v] of [[277,140],[hand+1,141]]){
   oval(x,v,5,4,oak);oval(x,v-1,5,3,'#ffd184');r(x-1,v,1,3,copper)
  }
  line(hand,141,hand+9,125,ink,3);line(hand+1,141,hand+10,125,'#ee8e32',2);r(hand+8,125,4,4,orange);
  panel(244,111,14,28,leaf,foam,ink);r(246,115,8,20,jade);r(244,118,14,3,cream);
  for(let i=0;i<3;i++){r(248+2*i,103+i*3,2,12,cream);r(248+2*i,103+i*3,2,3,orange)}
  panel(318,125,12,14,cream,milk,plum);r(318,128,12,2,jade);g.path(milk,330,127,333,127,333,135,330,135);
  if(d?.done){
   r(248,158,38,15,cream);for(let i=0;i<4;i++)r(252,161+i*3,17+i*3,1,oak);
   r(262,150,8,11,ink);r(263,150,6,10,orange);r(265,151,2,5,cream);
   oval(278,164,4,3,orange);r(273,160,11,4,cream);r(273,163,11,1,wine);r(276,167,5,1,wine)
  }
 }
 function kite(g,x,y,z,face=1){
  const {poly,line,r}=g;
  const u=x+face*z*39;
  poly(ink,x-1,y+13*z,u,y-2,x+22*z*face,y+22*z,x+16*z*face,y+15*z);
  poly('#fffadd',x,y+12*z,u,y,x+22*z*face,y+20*z,x+16*z*face,y+14*z);
  line(x+16*z*face,y+14*z,u,y,leaf);
  poly('#98c9be',x+16*z*face,y+14*z,x+13*z*face,y+18*z,x+21*z*face,y+13*z);
  for(let i=0;i<4;i++)line(x+face*z*(9+4*i),y+z*(10-i),x+face*z*(10+4*i),y+z*(13-i),'#70aeae');
  r(x+face*z*12-3*z,y+9*z,6*z,2*z,orange);r(x+face*z*12-2*z,y+11*z,4*z,z,orange)
 }
 function paint(c,s){
  if(s.layer==='front')return;
  const key=s.phase+Number(shutter);
  if(!base||baseKey!==key){
   base=W.paperCanvas();frame(W.ink(base.getContext('2d'),508),s.phase);baseKey=key
  }
  c.drawImage(base,0,0);
  const g=W.ink(c,219),{r,panel,oval,poly,line,glow,rand}=g;
  const t=s.still?1:s.t,d=S.guest?null:s.tasks?.lgn;
  const prints=d?.done?d.print:[d?.level>=2?6:1,3,d?.level>=3?2:0];
  const rim=d?.done?[wine,teal,'#414977'][d.trim]:null;
  for(let i=0;i<3;i++){
   const x=75+51*i,y=Math.round(59+(i===1?5:0)+Math.sin(t*1.7+i)*1.4);
   r(x+2,y+3,46,46,'#301f406e');r(x,y,46,46,cream);
   if(rim)panel(x+1,y+1,44,44,cream,rim,rim);
   c.drawImage(L.image(prints[i]),x+3,y+5,40,30);
   r(x+9,y+39,26,2,rim||'#d6a77f');r(x+16,y+39,1,2,cream);
   panel(x+20,y-7,6,13,i===1?jade:oak,gold,ink);r(x+21,y,3,2,ink)
  }
  clip(g,t,d);
  // 台下的鞋总是鞋尖朝窗。整理完相片，多一只给新客坐的矮凳。
  for(let j=0;j<(d?.level?2:1);j++)for(let i=0;i<2;i++){
   const x=104+(14+3*j)*i+j*52,y=177+i*2,h=9+2*j;
   oval(x,y+2,6+j,h,ink);oval(x,y,5+j,h-1,j?teal:orange);
   oval(x,y+1,4+j,h-2,j?leaf:wine);r(x-6-j,y-5,13+j*2,7,ink);
   r(x-5-j,y-5,11+j*2,5,j?aqua:honey);r(x-4-j,y-4,9+j*2,1,cream);
   r(x-3-j,y+5+j,6+2*j,2,j?aqua:honey)
  }
  if(d?.done){
   for(const x of [41,70])panel(x,170,7,28,cedar,honey,ink);
   panel(36,167,48,12,oak,gold,ink);r(39,168,42,3,honey)
  }
  kite(g,345,120,1);
  if(flight&&s.name==='sunporch'){
   const amount=s.still?1:Math.min(1,Math.max(0,(t-flight.start)/2.6));
   const x=365+(flight.end-365)*amount,y=124-81*Math.sin(amount*Math.PI)+12*amount;
   kite(g,x,y,.75,-1)
  }
  r(367,0,3,41,ink);r(369,4,1,33,cedar);panel(361,24,14,13,panelRed,copper,ink);
  oval(368,50,9,10,cream);
  poly(ink,341,51,358,32,378,32,395,51,395,54,341,54);
  poly(wine,343,50,359,33,377,33,393,50);
  poly(orange,345,49,359,33,368,33,367,49);r(344,49,48,3,honey);r(348,49,31,1,cream);
  line(359,35,348,48,gold);line(377,34,391,49,copper);
  glow(368,53,50+2*Math.sin(t*2),'#ffe5989c');
  poly('#ffe58730',347,54,387,54,405,143,332,143);
  for(let j=0;j<21;j++)g.p(324+rand(79)+3*Math.sin(j+t),68+rand(68)+Math.cos(t*2+j),'#fff5d7bf')
 }
 W.handlers.lgnSlats=()=>{
  if(!W.live()||S.guest||S.river.scene!=='sunporch')return;
  shutter=!shutter;W.dismiss();W.redraw();W.note(shutter?'一排排窗影落在相纸上。':'绳子晒着了。')
 };
 W.moves.lgnFly=kind=>{
  if(!W.live()||S.guest||S.river.scene!=='sunporch'||!['near','far'].includes(kind))return;
  flight={start:W.elapsed(),end:kind==='near'?255:51};
  W.dismiss();W.redraw();
  W.note(kind==='near'?'机头一低，刚好停在铅笔筒边。':'机翼往上翘，果然飞过了两张桌子。')
 };
 function host(){
  const d=L.read();
  if(d.done){
   W.pop('燕尾夹',slip('你写的「'+L.dedication()+'」他念了两遍。还要我把凳子搬近点儿，说怕别人看不清他的字。')+
    row(main('reply:lgn','看他添了什么'),b('game:lgn',d.editing?'接着排照片':'换一排相片')));
   return
  }
  const [line,dest,where]=[
   ['还记得纸飞机的窗子吗？玻璃有两层。一到夜里，连月亮都能照出一对来。','lgnHome','看停更的相册'],
   ['第一回差点摔了相机。你找找第二回的，他跑到最右边，两只手举得老高。','lgnTimer','看合影的拍法'],
   ['你瞧，机翼上还有三丝热气。谁家摊上的碗，隔了十几年还印得这么红？','lgnPaper','认一认旧纸袋'],
   ['阿公每天坐在这儿看。你挑一排，我把边框裁出来，题字都给你留好了。','lgnSill','听一听窗边的动静']
  ][d.level];
  W.pop('燕尾夹',slip(line)+row(W.challenge('lgn',d.level===3?'给阿公排照片':'拉晒相绳'),b('page:'+dest,where)))
 }
 function use(){
  const d=L.read();
  W.pop('燕尾夹 · 晒相绳',slip(d.done?'三张都挂好了，阿公拿着铅笔来了。':'照片正面给街上看。谁天天把它翻过来？')+
   row(W.challenge('lgn',d.done?'换一排相片':'拉晒相绳'),W.original('lgn','看求助帖'),d.level?b('reply:lgn','看回话'):''))
 }
 W.scenery.sunporch={layout,paint};
 W.addPlace('sunporch',{
  title:'西巷晒相台',area:5,keys:['lgn'],phase:'dusk',date:'西巷　 /　晚场前',
  env:()=>({actorScale:2}),
  spots:[
   {id:'lgn',label:'晒相绳',story:true,action:use},
   prop('host','燕尾夹',host),
   prop('slats','百叶窗',()=>W.pop('木百叶',slip('往下压一压，逆光也能认得清。')+row(main('lgnSlats',shutter?'转开叶片':'合上叶片')))),
   prop('plane','蓝格飞机',()=>W.pop('红碗的翅膀',slip('桌子有两张。阿公说机翼得往上折一点，试试能不能飞到最那头。')+row(main('lgnFly:near','平着飞'),b('lgnFly:far','翘起机翼飞'),b('page:lgnPaper','看机翼上的碗'),b('page:hutplane','最早的折法')))),
   W.walkTo('screen','回西巷露天影院')
  ],
  leave(){flight=null;shutter=false},
  hint(){return ['拉过靠街的晒相绳，找纸飞机的两个月亮。','窗台合影，最右边的人赶上了吗？','看看今早的蓝格机翼，再翻一面。','给阿公挑三张，夹到街边。','窗边还夹着你那排相片。'][L.read().level]}
 })
})();
