// 北门针织厂的纳凉夜。楼上收空碗，掌勺的人沿折返楼梯把热饭端到树下。
(()=>{
 'use strict';
 const W=window.QCWorld;
 const {round,max,min,floor,sin,cos,PI}=Math;
 const ink='#161735',night='#262143',tile='#3b466b',wine='#52294a',oak='#804044',wood='#a75642',flat='#c36b44',amber='#ff9154',
       red='#bd333e',pink='#f36654',pale='#ffdd83',gold='#ffbc50',sun='#fff3ba',milk='#fff8dc',dark='#1e344c',aqua='#98e7c6',green='#267269',blue='#4795ad';
 const titles=['葱油面','小馄饨','什锦炒饭','桂花小圆子'];
 const colors=[
  ['#747cb4','#f69e75','#ffdc84','#5c485f','#c56153','#1e344e','#3e7873','#529776'],
  ['#5a447f','#c26683','#fd9755','#47385b','#a04a55','#1b2742','#2a5256','#66814e'],
  ['#141942','#354789','#af6891','#35264c','#743858','#121934','#263657','#366764'],
  ['#221735','#7e3859','#dc5d6a','#432848','#93424c','#211838','#3c2f55','#823c59']
 ];
 const backdrops=[];
 function stair(n){
  if(n<=12)return [347+7*n,64+4*n];
  return [431-(n-12)*7,112+(n-12)*4]
 }
 function stairs(g){
  const {r,line,panel}=g;
  for(let x of [344,431])panel(x,61,5,115,wine,oak,ink);
  for(let i=0;i<=24;i++){
   const [x,y]=stair(i);
   if(i%3===0)r(x,y-17,2,17,tile);
   r(x-5,y,11,6,ink);r(x-4,y,9,2,flat);r(x-3,y,8,1,pale)
  }
  for(let [x,y,w] of [[330,64,21],[427,112,31],[318,160,34]])panel(x,y,w,7,oak,flat,ink);
  r(443,76,5,98,tile);r(444,80,1,88,flat);
  for(let x of [367,399])line(x,174,441,122,wine,3)
 }
 function leaves(g,n){
  const {poly,line,r,p,oval,rand,pick,panel}=g;
  const [,,,,,base,mid,bright]=colors[n];
  oval(54,195,44,7,ink+'a0');
  poly(ink,19,196,37,157,19,115,20,78,-2,50,10,46,30,64,48,54,83,21,94,30,63,75,61,97,91,78,66,114,64,146,79,183,87,196);
  poly(wine,29,190,42,162,25,110,27,76,40,82,84,32,55,90,57,145,64,178);
  line(65,143,85,191,flat,2);line(36,135,50,171,tile,3);
  for(let j=0;j<150;j++){
   const x=rand(258)-84,y=rand(93)-19;
   if(x+y>195)continue;
   const d=rand(17)+7;
   oval(x,y,d,round(d*.68),j<60?base:mid);
   if(j>75)for(let k=0;k<6;k++){
    const x1=x+rand(d)-d*.5,y1=y-d*.65+rand(12);
    r(x1,y1,2+rand(5),2,pick([bright,base,mid,bright]));p(x1+2,y1-1,pick([bright,bright,amber]))
   }
  }
  // 香樟树干上绑着木梆和旧饭勺。
  for(let y of [123,132])line(26,y-1,62,y+4,gold,2);
  panel(36,126,16,42,wood,amber,wine);r(39,136,9,2,oak);
  line(61,136,66,158,pale,2);oval(66,161,4,3,milk)
 }
 function background(n){
  if(backdrops[n])return backdrops[n];
  const a=W.paperCanvas(),g=W.ink(a.getContext('2d'),603);
  const {p,r,glow,grad,line,panel,poly,label,oval,pick,rand}=g;
  const [high,mid,low,building,brick,shade,stand,leaf]=colors[n];
  r(0,0,480,180,grad(0,159,high,mid,low));
  glow(389,44,53,low+'cd');oval(389,44,n>1?14:20,n>1?14:20,milk);
  for(let i=0;i<87;i++){
   const x=rand(480),y=rand(88);
   if(n<2)r(x,y,11+rand(53),2,pale+'37');
   else{p(x,y,pale);if(i%13===2)r(x-1,y,3,1,pale)}
  }
  for(let x=0;x<479;){
   const w=12+rand(22),h=36+rand(53);
   r(x,168-h,w,h,building);r(x-1,166-h,w+2,3,brick);
   for(let y=174-h;y<162;y+=10)for(let xx=x+4;xx<x+w-4;xx+=7)r(xx,y,4,5,pick([shade,pale,shade,mid]));
   x+=w+1
  }
  for(let i=0;i<100;i++)oval(rand(480),160-rand(18),rand(21)+2,6+rand(17),pick([shade,stand,shade]));
  r(0,166,480,104,grad(166,104,building,brick,building,night));
  for(let i=0;i<570;i++)r(rand(480),165+rand(102),3+rand(17),1,pick([oak,flat,night,pale])+'5c');
  for(let x=-28;x<480;x+=39)line(x,180,x+(x-241)*.25,270,ink+'70');
  for(let y of [180,196,219,247]){r(0,y,480,1,ink+'ab');r(0,y+1,480,1,pale+'49')}
  // 三层老楼、蓝玻璃排气扇、从风里翻起的蓝布帘。
  r(73,24,262,148,ink);r(76,27,256,143,building);
  for(let j=0;j<520;j++)r(78+rand(244),30+rand(138),3+rand(9),3,pick([shade,oak,brick,brick])+'a0');
  for(let i=0;i<3;i++){
   const base=32+i*47;
   r(76,base-4,257,4,ink);r(78,base-3,253,1,flat);
   for(let k=0;k<5;k++){
    const x=84+k*49;
    panel(x,base,42,36,oak,flat,shade);
    r(x+3,base+3,36,29,grad(base+4,28,i===0?gold:tile,i===0?amber:brick,oak));
    for(let j=0;j<6;j++){
     const h=5+rand(12);r(x+4+5*j,base+32-h,4,h,pick([shade,wine,wood]))
    }
    r(x+19,base+2,3,31,ink);r(x+3,base+9,36,2,wine);
    r(x-2,base+34,46,4,ink);r(x-1,base+34,44,1,amber)
   }
   r(74,base+39,262,4,shade)
  }
  panel(180,124,45,45,ink,wood,shade);
  r(185,128,34,41,grad(128,41,amber,flat,wine));r(198,128,21,41,deepBlue);
  for(let x of [90,105,145,247,256,285]){
   panel(x,55,11,10,blue,aqua,pineBlue);r(x+3,50,6,7,tealPot);p(x+4,51,pale)
  }
  // 楼顶水箱和烟囱。
  panel(71,19,269,11,brick,amber,wine);r(74,19,263,2,ink);
  for(let x=80;x<340;x+=9)r(x,22,4,5,shade);
  panel(142,6,36,14,tile,blue,night);r(145,4,28,2,ink);
  for(let x of [253,265])panel(x,5,7,18,brick,flat,shade);
  stairs(g);
  leaves(g,n);
  // 屋檐与树干之间的两串小灯。
  for(let j=0;j<2;j++){
   const a=j?319:56,w=j?147:226,y0=j?60:70;
   for(let i=0;i<w;i++){
    const x=a+i,y=y0+17*sin(i*PI/w);
    r(x,y,1,2,ink);
    if(i%22===10){
     r(x-1,y+1,3,4,wine);
     const color=pick([pink,pale,sun,aqua]);
     glow(x,y+6,13,color+'ac');oval(x,y+6,3,4,color);r(x-1,y+4,2,3,milk)
    }
   }
  }
  panel(161,95,116,21,red,amber,wine);
  label('八一八　纳凉夜',219,106,12,sun);
  // 胶合板做的吊篮小楼，真勺子当把手。
  for(let x of [94,151])panel(x,157,7,43,oak,flat,ink);
  panel(87,120,79,60,flat,pale,barkColor);
  panel(92,124,69,50,shade,wood,ink);
  for(let x of [97,128]){
   for(let k=0;k<3;k++)for(let j=0;j<3;j++){
    const u=x+k*9,y=134+11*j;
    r(u,y,7,9,ink);r(u+1,y+1,5,6,pick([amber,wood,tile,brick]))
   }
  }
  r(96,129,60,2,pale);r(99,130,2,31,gold);r(146,130,2,11,aqua);
  panel(94,158,15,10,gold,sun,wood);panel(140,141,15,9,tealPot,aqua,night);
  oval(149,175,5,4,milk);p(149,172,blue);
  panel(100,180,58,5,wine,flat,ink);
  for(let j=0;j<2;j++){
   const x=j?457:15;
   for(let i=0;i<7;i++){
    line(x,269,x+(i-3)*7,245+rand(20),tealPot,3);r(x+rand(30)-15,259-rand(17),5,4,j%2?amber:pink)
   }
  }
  backdrops[n]=a;return a
 }
 const deepBlue='#2e2544',pineBlue='#214363',tealPot='#177671',barkColor='#532a3a';
 function pot(g,x,y,n,t){
  const {r,p,poly,oval,line}=g;
  const food=[oak,amber,flat,'#c06b4f'][n],soup=[gold,'#f5b454',amber,'#d68a4d'][n];
  oval(x+1,y+11,21,4,ink+'8c');
  poly(ink,x-20,y-3,x+20,y-3,x+14,y+10,x+9,y+14,x-10,y+14,x-16,y+9);
  poly(milk,x-19,y-2,x+19,y-2,x+12,y+9,x+6,y+12,x-8,y+12,x-13,y+8);
  r(x-15,y+4,31,2,blue);r(x-9,y+11,19,2,pineBlue);
  oval(x,y-3,19,6,ink);oval(x,y-4,18,5,milk);oval(x,y-4,16,4,soup);
  if(n===0){
   for(let i=-11;i<=11;i+=5){
    g.path(milk,x+i,y-4,x+i+2,y-7,x+i+5,y-6,x+i+1,y-4,x+i-1,y-2)
   }
  }else if(n===2){
   oval(x,y-7,14,6,pale);
   for(let i=0;i<33;i++)r(x+round(11*sin(i*2.1)),y-8+round(4*cos(i*1.7)),3,2,[amber,red,gold,milk,green][i%5])
  }else{
   for(let i of [-1,1])for(let k of [-1,0,1]){
    const u=x+10*k+2*i,v=y-5+i*2;
    if(n===1)poly(milk,u-5,v+1,u-3,v-4,u,v-1,u+3,v-4,u+5,v+2,u,v+3);
    else oval(u,v,4,3,milk);
    r(u-1,v-2,3,1,pale)
   }
  }
  for(let j=0;j<8;j++){
   const u=x+round(10*sin(j*2)),v=y-6+round(3*sin(j));
   r(u,v,2,2,n===3?gold:green);p(u,v+1,n===3?food:aqua)
  }
  if(n%2===0)for(let i of [10,14])line(x+i,y-6,x+i+5,y-25,oak,2);
  else{line(x+8,y-4,x+18,y-13,pineBlue,4);line(x+8,y-3,x+19,y-14,milk,2)}
  for(let j=0;j<3;j++){
   for(let i=0;i<15;i++){
    const u=x-9+j*7+2*cos(j+t*3.7+i*.5);
    r(u,y-13-i,2,1,i<9?'#fffde8ac':'#fffde85a')
   }
  }
 }
 function clock(g,n,t){
  const {r,line,oval,p}=g;
  oval(301,49,14,14,tile);oval(301,49,12,12,dark);
  for(let k=0;k<4;k++){
   const a=PI*k/2+t*2;
   line(300,48,300+8*cos(a),48+8*sin(a),blue,3)
  }
  oval(301,49,3,3,aqua);
  // 蒸汽沿烟囱升起来。
  for(let j=0;j<11;j++){
   const v=(j+t*3)%11;
   r(255+v+3*cos(v+t),8-v,3+v*.5,2,v<7?'#fffae598':'#fffada48')
  }
 }
 function string(g,opened){
  const {r,poly,p,line}=g;
  const len=opened?7:33;
  r(178,32,49,len,pineBlue);
  for(let j=0;j<4;j++)r(179+j*12,32,8,len,blue);
  r(178,32+len,49,2,aqua);
  if(opened){r(184,48,34,15,milk);r(190,52,22,3,tile);r(188,58,11,1,pink);return}
  for(let j=0;j<3;j++){
   const x=187+15*j;
   poly(j===2?aqua:pale,x,42,x+2,46,x+7,46,x+4,50,x+5,55,x,53,x-4,55,x-3,50,x-6,46,x-2,46);
   p(x,48,milk)
  }
 }
 const dishes=new Map();
 function serve(g,x,y,n,t){
  const phase=round(t*8)%14,id=n*14+phase;
  if(!dishes.has(id)){
   const a=W.paperCanvas(52,53);
   pot(W.ink(a.getContext('2d')),26,31,n,phase/8);dishes.set(id,a)
  }
  g.c.drawImage(dishes.get(id),x-18,y-21,36,37)
 }
 function downstairs(g,s,n,play){
  const t=s.still?0:s.t,{r,line,oval,panel}=g,a=W.dumbwaiter;
  const got=s.tasks.pul?.got||0;
  const progress=play==null?1:play;
  const steps=min(24,floor(progress*32));
  const [x,y]=stair(steps),u=x-max(0,progress-.75)*145,h=y+max(0,progress-.75)*40;
  if(play!=null&&progress<.97){
   a.peep(g,u,h,3,t);r(u-11,h-13,19,2,pale);
   oval(u-8,h-19,7,4,milk);oval(u-8,h-20,7,2,amber);
   for(let i=0;i<6;i++)r(u-8+2*cos(t*3+i),h-22-i,2,1,'#ffeebda6')
  }
  // 一根楼梯扶手从端盘人的前面穿过。
  for(let i=0;i<24;i++){
   const [x,y]=stair(i),[u,h]=stair(i+1);
   line(x,y-10,u,h-10,ink,3);line(x,y-10,u,h-10,amber)
  }
  const seats=got===1?[1,2]:got===2?[0,1,2]:got>=3?[0,1,2,3]:[];
  for(let i=0;i<4;i++){
   const x=215+i*43;
   panel(x-4,170,9,18,oak,amber,wine);
   if(seats.includes(i)){
    a.peep(g,x,169,i+1,t,progress>.78)
   }
  }
  for(const x of [210,279,349])panel(x-4,184,9,21,wine,wood,ink);
  panel(191,171,178,19,flat,pale,oak);
  r(196,175,167,12,red);
  for(let x=199;x<360;x+=9)r(x,178,4,6,pink);
  panel(192,188,175,5,wood,gold,ink);
  for(let i=0;i<4;i++){
   const x=216+i*43;
   if(seats.includes(i)&&progress>=.75+.04*(3-i))serve(g,x,179,n,t);
   else{oval(x,179,15,3,oak);r(x-9,176,18,2,pale)}
  }
 }
 function live(c,s,progress=null){
  const a=s.tasks.pul,n=a?.dish||0;
  const g=W.ink(c,18),t=s.still?0:s.t;
  c.drawImage(background(n),0,0);
  clock(g,n,t);string(g,s.flags?.pulBlue);
  for(let i=0;i<3;i++){
   const lit=a?.got>i;
   g.r(104+i*13,183,9,2,lit?pale:ink);
   if(lit)g.glow(109+i*13,184,8,'#ffbc50a0')
  }
  downstairs(g,s,n,progress);
  // 左边孩子守着梆子，后边的人坐到桌前。
  W.actor(c,70,199,{look:'kid',dir:'right',phase:n<2?'dusk':'night',actorScale:1,t,still:s.still});
  W.actor(c,408,184,{look:'vendor',dir:'left',phase:n<2?'dusk':'night',actorScale:1,t,still:s.still});
  if(a?.got>=6){
   W.actor(c,183,201,{look:'aunt',dir:'right',phase:'dusk',actorScale:1,t,still:s.still});
   W.actor(c,379,200,{look:'student',dir:'left',phase:'dusk',actorScale:1,t,still:s.still})
  }
  for(let j=0;j<24;j++){
   const x=g.rand(450)+13+4*cos(t+j),y=g.rand(130)+84+6*sin(t+j);
   if(cos(t*1.4+j)>.22){g.glow(x,y,6,'#ffdb6886');g.r(x,y,2,1,sun)}
  }
 }
 function supper(canvas,d,progress=1,still=true){
  const c=canvas.getContext('2d'),g=W.ink(c,62),{panel,r,line,oval,label}=g;
  c.imageSmoothingEnabled=false;
  live(c,{tasks:{pul:d},flags:{},t:progress*4,still},progress);
  // 桌边压着那把旧钥匙。一人来接，身后多带了几只勺子。
  panel(66,217,347,40,'#251838',amber,wine);
  line(57,211,75,237,ink,4);line(57,211,75,237,gold,2);
  oval(78,231,14,14,ink);oval(78,231,12,12,gold);oval(78,231,9,9,wine);
  for(let i=0;i<3;i++){
   const x=68+i*11;line(78,236,x,253,ink,4);line(79,236,x+1,253,milk,2);
   oval(x+1,255,4,5,blue);oval(x+1,254,3,4,milk)
  }
  label(progress<.75?'热的走楼梯':titles[d.dish],109,236,19,sun,'left');
  label(d.got>=6?'你坐这儿，给你留的':'厂庆夜　·　第 '+Math.min(3,d.got)+' 桌',391,237,14,milk,'right');
  return canvas
 }
 function print(d){return supper(W.paperCanvas(),d)}
 W.canteen={live,supper,print,titles}
})();
