'use strict';
// 西巷。银幕上放《借我两寸天》，隔壁放映室的机器还留着《借一阵风》的片头。
(()=>{
 const W=window.QCWorld ||= {}, scenes=W.scenery ||= {};
 const screen={
  spawn:[202,222],walk:[18,138,462,247],
  blocks:[[18,138,118,145],[123,138,346,143],[347,138,462,146],
   [18,169,106,214],[134,167,315,189],[340,168,462,214],[18,230,48,247],[427,234,462,247]],
  spots:{oac:[271,76],mth:[152,95],cnd:[395,184],screen:[61,93],vendor:[239,166],exit:[421,108]},
  approach:{oac:[271,153],mth:[152,152],cnd:[395,224],screen:[61,154],vendor:[239,204],exit:[421,154]}
 };
 const booth={
  spawn:[221,207],walk:[20,141,460,246],
  blocks:[[20,141,122,153],[210,141,394,159],[403,141,460,147],[20,172,164,213],
   [339,196,460,246],[20,230,75,246],[258,159,287,181]],
  spots:{elp:[375,216],cap:[265,109],rhs:[93,181],lkr:[66,98],reel:[352,100],projectionist:[313,141],window:[179,77],exit:[427,107]},
  approach:{elp:[322,217],cap:[247,167],rhs:[93,224],lkr:[66,159],reel:[352,168],projectionist:[308,176],window:[179,149],exit:[427,158]}
 };
 const {round,sin,cos,floor,sqrt,PI,abs,max,min}=Math;
 const ink='#1d1735',cold='#30305b',wood='#724253',plum='#563455',rose='#d45352',
  cream='#fff4cc',yellow='#ffe598',gold='#ffb65c',mint='#98edce',blue='#416594',sky='#abddf5',
  brownLight='#b06662',sunlit='#ffce8a';
 const number=(v,a,b,alt=a)=>Number.isInteger(v)&&v>=a&&v<=b?v:alt;
 // 纹理和建筑在回访状态改变时重画。影片的时钟由现场控制，切出和暂停都不再计时。
 function tools(c,seed){
  const g=W.ink(c,seed),{r,p,line:l,oval:o,poly,rand,grad}=g;
  function stripe(x,y,w,h,...colors){r(x,y,w,h,grad(y,h,...colors))}
  function light(x,y,w,h,color){
   c.save();c.translate(round(x),round(y));c.scale(1,h/w);g.glow(0,0,w,color);c.restore();
  }
  function orb(x,y,w,h,col,border=ink){o(x,y,w,h,border);o(x,y,max(1,w-1),max(1,h-1),col)}
  function star(x,y,col,k=2){r(x-k,y,2*k+1,1,col);r(x,y-k,1,2*k+1,col)}
  function arc(x,y,X,Y,sag,col=ink){
   const at=i=>{const f=(i-x)/(X-x);return round(y+(Y-y)*f+sag*4*f*(1-f))};
   for(let j=x+1;j<=X;j++)l(j-1,at(j-1),j,at(j),col);
   return at;
  }
  function woodwork(x,y,w,h,base,shine,shade){
   g.panel(x,y,w,h,base,shine,shade);
   for(let j=0;j<w*h/47;j++){
    const u=x+rand(w-5)+2,v=y+rand(h-4)+2;
    r(u,v,min(x+w-u-2,rand(10)+1),1,rand(2)?shade+'55':shine+'54');
   }
  }
  function figure(x,y,draw,flip=false){
   c.save();c.translate(round(x),round(y));if(flip)c.scale(-1,1);draw();c.restore();
  }
  return {...g,l,o,stripe,light,orb,star,arc,woodwork,figure};
 }
 function layer(draw,seed){
  const c=W.paperCanvas();draw(tools(c.getContext('2d'),seed));return c;
 }
 function scene(state,back,motion,props,near,depth){
  let latest,base,edge,items;
  return (ctx,e={})=>{
   const s={...state(e.done||{},e.tasks||{}),phase:e.phase},key=JSON.stringify(s);
   if(latest!==key){
    base=layer(g=>back(g,s),739);items=layer(g=>props.fixed(g,s),443);
    edge ||= layer(near,913);latest=key;
   }
   const g=tools(ctx,234),t=e.still?2.2:e.t||0,front=e.layer==='front';
   ctx.save();ctx.imageSmoothingEnabled=false;
   if(!front){ctx.drawImage(base,0,0);motion(g,t,s,e)}
   // 脚底在椅背前方时，人物遮住椅背；沿着舞台边走时，扶手只遮住脚尖。
   if(front===((e.y??200)<depth)){
    ctx.drawImage(items,0,0);props.animate(g,t,s,e);
   }
   if(front)ctx.drawImage(edge,0,0);
   ctx.restore();
  }
 }

 function chain(g,x,y,u,v,k,step){
  const {r,orb,arc,light,p}=g,h=arc(x,y,u,v,k);
  for(let a=x+9,i=0;a<u-3;a+=step,i++){
   const b=h(a);
   r(a-1,b,3,4,ink);r(a,b+1,1,2,'#b18174');orb(a,b+5,3,4,i%3===1?'#ff8365':'#ffc469',wood);
   r(a-1,b+3,2,3,yellow);p(a,b+4,cream);light(a,b+5,12,14,'#ff9c5675');
  }
 }
 function branch(g,x,y,w,h,lit=false){
  const {o,r,rand,p,pick}=g;
  const pal=lit?['#251b39','#303452','#395168','#618279','#c38f6d']:['#131632','#201d40','#292e55','#3b4a70','#77789d'];
  for(let i=0;i<w*2;i++){
   const u=rand(w*2)-w,v=round((rand(h*2)-h)*sqrt(1-u*u/w/w)),k=rand(2);
   o(x+u,y+v,3+rand(5),2+rand(5),pal[k]);
   for(let j=0;j<8;j++){
    const a=x+u+rand(13)-6,b=y+v+rand(10)-7;
    r(a,b,2+rand(4),1+rand(3),pick(pal.slice(1,4)));p(a+1,b-1,pal[3+k]);
   }
  }
 }
 function label(g,x,y,w,h,color=cream){
  const {r,p}=g;
  r(x-1,y,w+2,h+2,plum);r(x,y,w,h,color);r(x+2,y+2,w-4,2,'#bb5752');
  for(let i=6;i<h-2;i+=3)r(x+2,y+i,w-4-i%3,1,'#9d6660');
  p(x+1,y+1,rose);
 }
 function skyline(g,x,y,width,y0,night){
  const {r,p,l,rand,pick}=g;
  const tones=night?['#474477','#2e325f','#24234e']:['#ae6087','#7b517b','#544476'];
  g.windowBox(x,y,width,y0-y,()=>{
   for(let d=0;d<3;d++)for(let a=x;a<x+width;){
    const w=6+rand(13)+d*3,b=y+rand(16)+d*6;
    r(a,b,w,y0-b,tones[d]);r(a,b,3,y0-b,'#cc72902b');
    r(a,b,w,1,night?'#a96389':'#ffab89');
    if(!rand(4)){
     r(a+3,b-6,1,6,tones[d]);l(a,b-5,a+7,b-4,tones[d]);p(a+3,b-6,rose);
    }
    for(let u=a+2;u<a+w-3;u+=4)for(let v=b+4;v<y0;v+=5)
     r(u,v,2,2,pick(['#c57785',gold,'#5e5886',tones[d],yellow]));
    a+=w+1;
   }
  });
 }
 function can(g,x,y,w,color){
  const {r,o,orb,p}=g;
  orb(x,y,w,4,color);r(x-w+1,y-5,2*w-1,6,color);
  r(x-w+2,y-3,2*w-4,1,ink);orb(x,y-5,w,4,'#90819a');
  o(x,y-5,w-3,2,color);p(x+2,y-5,cream);r(x-5,y-6,8,2,'#e0b08c');
 }
 function reel(g,x,y,w,t,col='#6d6797'){
  const {orb,o,p,l}=g;
  orb(x,y,w,w,col);o(x,y,w-2,w-2,ink);o(x,y,w-3,w-3,col);
  for(let j=0;j<5;j++){
   const a=j*PI*.4+t,u=x+round(cos(a)*w*.55),v=y+round(sin(a)*w*.55);
   o(u,v,max(1,round(w*.20)),max(1,round(w*.20)),ink);
   p(u-1,v+round(w*.22),'#c69a9b');
  }
  orb(x,y,3,3,gold);p(x,y,ink);l(x-4,y-w+1,x+2,y-w+1,'#a9accf');
 }
 // 露天舞台西头的旧牌子和影戏票。
 function ticket(g,x,y){
  const {r,p,o}=g;
  r(x,y,37,19,ink);r(x+1,y+1,35,17,'#dd6b58');r(x+3,y+2,30,14,'#ffd58e');
  o(x,y+9,2,2,plum);o(x+36,y+9,2,2,plum);
  for(let j=0;j<4;j++)r(x+27,y+2+4*j,1,2,wood);
  for(const [i,digit] of ['111001111001111','111101111001111'].entries()){
   for(let j=0;j<15;j++)if(digit[j]==='1')r(x+7+9*i+(j%3)*2,y+4+floor(j/3)*2,2,2,wood);
  }
  r(x+30,y+4,2,10,rose);p(x+33,y+14,brownLight);
 }
 function moth(g,x,y,k,pose,open,col,eye){
  const {r,l,o,poly,p}=g;
  for(const d of [-1,1]){
   const scale=k*d*(pose===1?.56:pose===2&&d<0?.67:1)*open;
   const at=(u,v)=>[round(x+u*scale),round(y+(v+(pose===2?u*d*.2:0))*k)];
   // 后画的纸蛾，前翅缺齿，前后两片翅上各有一个针眼。
   poly(col,...at(0,-1),...at(5,-5),...at(12,-7),...at(10,-4),...at(13,-4),...at(9,1),...at(1,3));
   poly(col,...at(0,0),...at(9,0),...at(10,4),...at(8,7),...at(3,6),...at(0,3));
   l(...at(0,-2),...at(3,-7),col);
   if(eye){p(...at(8,-3),eye);p(...at(6,4),eye)}
  }
  o(x,y,1,max(2,round(5*k)),col);r(x-1,y-2,3,3,col);
 }
 function poster(g,s){
  const {r,woodwork,orb,poly,o,star,p,l,stripe,light}=g;
  woodwork(5,42,103,105,'#774456','#bc7167','#402747');
  for(const x of [11,94])woodwork(x,38,9,110,'#843b56','#e07857','#492846');
  woodwork(0,38,115,8,'#c05452','#fcac66','#6d2741');
  r(3,37,109,2,ink);r(7,37,102,1,gold);
  r(15,49,83,70,ink);r(18,53,77,63,'#f3ac76');
  r(19,54,75,61,'#56254f');
  orb(57,43,12,7,wood);r(47,42,21,2,gold);r(52,45,11,1,cream);
  for(let j=0;j<9;j++){
   const x=21+j*9;
   orb(x,49,2,2,gold);p(x,48,cream);light(x,49,7,8,'#ffad5377');
  }
  if(!s.mth){
   label(g,23,59,43,50,'#fbc88b');
   stripe(26,65,36,22,'#424976','#a86786','#ff9769');
   for(let i=0;i<3;i++){r(28+i*9,82-i*3,8,6+i*3,'#36325e');p(30+i*9,83-i*3,sunlit)}
   moth(g,47,74,.9,0,1,ink,yellow);
   for(const x of [71,82]){r(x,61,9,47,'#f4c289');r(x+2,63,5,3,rose);r(x+2,103,5,2,wood)}
   reel(g,60,97,10,0,'#91647a');r(27,91,20,3,'#ab4944');r(27,97,16,1,wood);
  }else{
   const palettes=[['#523d80','#f89292','#ffdf8a'],['#192353','#4e5396','#7bc1d5'],['#89adbd','#ffd78a','#fcb08b']];
   stripe(22,57,70,54,...palettes[s.tone]);
   if(s.lit){
    const x=s.tone===2?72:38;
    o(x,72,7,7,s.tone===2?rose:yellow);
    if(s.tone===1)o(x+3,70,6,6,'#354483');
    for(let i=0;i<8;i++)r(24+i*8,98-i%3*3,7,11+i%3*3,'#393763');
    r(22,102,70,9,'#33638a');r(35,104,42,1,gold);
    if(s.hand){
     poly(plum,22,110,22,99,36,91,43,84,46,86,42,92,56,89,56,92,41,98,35,110);
     l(41,96,50,94,plum,3);
    }
    moth(g,22+round((s.mx-30)*70/240),57+round((s.my-20)*54/110),[.48,.73,1][s.size],s.pose,1,ink,yellow);
   }else{
    r(22,57,70,54,'#776a83');
    for(let x=24;x<91;x+=8)r(x,57,2,54,'#968593');
   }
   poly(cream,80,109,92,104,92,110);star(86,62,cream,1);
  }
  ticket(g,34,122);
  r(74,125,16,9,'#e0be98');r(76,126,11,2,wood);r(76,130,8,1,rose);
  light(45,73,51,42,'#ffaf5649');
 }
 function exitDoor(g,x,y,w,h){
  const {r,l,woodwork,panel,stripe,light,orb,o,poly,p}=g;
  woodwork(x-5,y-6,w+11,h+9,'#79474f','#d18b65','#301b35');
  panel(x,y,w,h,'#472039','#a45150',ink);panel(x+3,y+4,w-6,h-8,'#793744','#ce7359','#4a263a');
  stripe(x+7,y+8,w-14,28,'#e87c54','#ffcc72','#cc6049');
  for(let j=0;j<4;j++)r(x+10+7*j,y+9,2,26,'#eebf8459');
  for(const i of [16,27,38])r(x+i,y+7,2,30,'#744052');
  r(x+6,y+21,w-12,2,'#81444b');r(x+5,y+35,w-10,3,'#522541');
  for(let j=0;j<2;j++)panel(x+7+j*22,y+42,18,h-52,'#773b48','#a75a50','#50263a');
  r(x+w-5,y+9,2,h-10,'#fcac58');r(x+3,y+h-3,w-6,2,gold);
  orb(x+w-9,y+43,3,3,gold);p(x+w-10,y+42,cream);
  panel(x-8,y+h-1,w+16,6,'#9c4d49','#ffb76b','#5a2c3d');
  panel(x-10,y+h+4,w+21,5,'#643044','#c57559','#3b243d');
  const cx=x+round(w/2);
  l(cx,y-24,cx,y-10,ink,2);o(cx,y-8,6,5,cream);
  poly(ink,cx-12,y-9,cx-4,y-17,cx+5,y-17,cx+13,y-9);
  poly('#a94c42',cx-10,y-10,cx-4,y-16,cx+5,y-16,cx+11,y-10);
  r(cx-10,y-10,21,1,sunlit);light(cx,y-5,44,47,'#fe9938b5');
  light(cx,y+22,w,44,'#ffaf4460');light(cx,y+h-1,w+7,20,'#fc7f4554');
 }
 function stones(g){
  const {r,l,poly,p,rand,pick,stripe,light}=g;
  stripe(0,122,480,148,'#796391','#534471','#322a55','#221e41');
  poly('#7cb1e829',122,126,334,126,415,245,32,245);
  poly('#e3796547',394,127,460,127,425,219,298,219);
  light(219,163,146,64,'#abbaff4c');light(420,148,73,33,'#ff96587d');
  light(46,148,77,27,'#ff88536e');
  for(let i=0;i<7;i++){
   const y=127+i*11+i*i*2,h=13+i*4;
   r(0,y,480,1,'#281e497d');r(0,y+1,480,1,'#b2b0e33d');
   for(let x=(i%2)*24-32;x<480;x+=40+7*i){
    l(x,y+2,x+(x-240)/17,y+h-1,'#2f205674');
    if(!rand(5))r(x+6,y+3,5+rand(8),1,'#f5bab743');
   }
  }
  for(let j=0;j<1070;j++){
   const x=rand(480),y=126+rand(145);
   r(x,y,1+rand(5),1,pick(['#3c2c5338','#debdef2e','#21183e47','#fac1a637']));
   if(!rand(24)){l(x,y,x+2,y-1,'#322249');p(x,y-1,'#ffb767')}
  }
  for(const [x,y,w] of [[68,207,70],[393,206,71],[224,182,96]])g.o(x,y,w,8,'#1f123b8c');
 }
 function boothHouse(g){
  const {r,l,p,o,poly,woodwork,panel,stripe,rand,arc,light}=g;
  poly(ink,359,37,422,10,480,34,480,142,362,142);
  stripe(364,36,116,104,'#47355a','#85506b','#563558');
  for(let y=44;y<136;y+=8)for(let x=361+y%16;x<482;x+=16){
   if(rand(3))r(x,y,15,7,rand(2)?'#d5655f36':'#311d3b3d');
   if(!rand(3))r(x,y,15,1,'#f4886c51');
  }
  for(let j=0;j<4;j++){
   const a=358+j*4,b=33-j*5;
   r(a,b,122-j*4,6,ink);r(a+1,b,122-j*4,1,'#8c6491');
   for(let u=a;u<480;u+=9)r(u,b,4,4,'#584b7a');
  }
  woodwork(357,38,124,6,'#683849','#a9636a','#341d3d');
  panel(367,70,19,31,'#392646','#87516b',ink);
  for(let j=0;j<7;j++)r(370,73+4*j,14,1,j%3?'#ff9f52':'#ef6952');
  panel(367,108,20,19,'#73536c','#ba786d','#402039');r(370,111,9,6,mint);r(382,114,2,7,rose);
  arc(378,127,391,123,9);p(372,112,cream);
  exitDoor(g,395,58,53,79);
  for(const x of [456,467]){
   r(x,43,5,99,ink);r(x+1,45,2,97,'#8d5472');
   for(const y of [75,101,130])r(x-1,y,7,3,plum);
  }
  r(458,52,18,41,'#733458');r(460,54,14,36,gold);
  for(let i=0;i<3;i++){o(467,61+11*i,4,4,plum);p(467,61+11*i,sunlit)}
  light(375,91,22,26,'#fe794749');
 }
 function arch(g){
  const {r,l,p,orb}=g;
  for(let i=0;i<=90;i++){
   const x=42+i,a=round(37+12*((i-45)/45)**2),b=round(72-22*sqrt(max(0,1-((i-45)/36)**2)));
   r(x,a,1,b-a,cold);p(x,a,'#ff9182');r(x,a+1,1,3,'#bc5d6c');r(x,b-3,1,2,'#e49179');
   p(x,a-5,cold);
   if(!(i%6)){r(x,a-5,1,6,ink);p(x,a-6,yellow)}
  }
  for(const x of [48,86,125]){
   const y=x===86?36:45;
   l(x,y-9,x,y,ink);orb(x,y-10,2,3,sunlit);p(x,y-10,cream);
  }
 }
 const filmWidth=212;
 function film(g){
  const {r,o,p,poly,star,light,rand,stripe}=g;
  stripe(0,0,filmWidth,67,'#293a84','#6a68b7','#eb889c','#ffba73','#ffdb8c');
  light(167,21,47,40,'#ffbb76c0');o(167,21,16,16,'#fff6c4');
  for(const [x,y,k] of [[159,17,3],[175,20,2],[166,30,2]])o(x,y,k,k,'#ffe59f');
  for(let j=0;j<70;j++){
   const x=rand(filmWidth),y=rand(34);
   if((x-167)**2+(y-21)**2<350)continue;
   if(j%10)p(x,y,j%2?cream:sky);else star(x,y,yellow,1);
  }
  for(let j=0;j<19;j++){
   const x=rand(199),y=28+rand(14);r(x,y,7+rand(21),1,'#ffddaa85');r(x+3,y-1,8,1,'#ffe2b571');
  }
  for(let j=0;j<2;j++)for(let x=0;x<filmWidth;x++){
   const y=round(47+3*cos(x*.09)+3*sin(x*.16+j)+j*4);
   r(x,y,1,66-y,j?'#875581':'#be7084');
  }
  for(let x=0;x<filmWidth;x+=8){
   const b=48+rand(13);
   r(x,b,7,17,'#554875');r(x,b,7,1,'#ffba7f');
   for(let j=0;j<3;j++)r(x+1+4*(j%2),b+3+j*2,2,1,j===2?gold:yellow);
  }
  stripe(0,62,filmWidth,40,'#f5a579','#85619a','#354779');
  for(let j=0;j<160;j++){
   const x=rand(filmWidth),y=64+rand(32);r(x,y,1+rand(8),1,j%3?'#fee09559':'#742d7166');
  }
  light(167,68,27,33,'#ffd88197');
  arch(g);
  poly('#28375c',0,63,37,64,60,77,64,94,0,94);
  poly('#293557',176,86,197,65,212,64,212,94,168,94);
  for(const a of [5,37])r(a,31,2,45,cold);
  g.arc(6,34,37,34,5,cold);r(12,38,9,14,'#eee7c3');r(25,37,7,11,'#ea7883');
  // 缺漆的红凳子。
  for(const x of [190,203]){r(x,73,4,14,ink);r(x+1,74,2,12,rose)}
  g.panel(187,69,23,7,rose,sunlit,'#942953');r(200,71,3,1,cream);
 }
 const marks=[[0,18,49],[16,40,27],[31,60,38],[43,74,62],[53,96,68],[64,118,57],
  [77,142,38],[87,155,27],[96,167,21],[104,178,21],[116,193,32],[129,203,48],[144,204,66]];
 function fly(g,frame){
  let i=0;while(i<marks.length-2&&frame>marks[i+1][0])i++;
  const [f,x,y]=marks[i],[F,X,Y]=marks[i+1],u=(frame-f)/(F-f);
  const k=(Y-y)/max(X-x,5),a=frame>129?.4*(144-frame)/15:max(-.4,min(.5,k*.58));
  const {poly,l,p}=g;
  g.figure(x+u*(X-x),y+u*(Y-y),()=>{
   const at=(x,y)=>[round(x*cos(a)-y*sin(a)),round(y*cos(a)+x*sin(a))];
   const h=round(sin(frame*.22));
   poly(cold,...at(0,0),...at(-27,-9-h),...at(-20,0),...at(-23,7));
   poly(cream,...at(-1,0),...at(-25,-8-h),...at(-19,-1));
   poly(sky,...at(-2,0),...at(-19,0),...at(-22,6));
   g.path(cold,...at(0,0),...at(-27,-9-h),...at(-20,0),...at(-23,7),...at(0,0));
   l(...at(-22,5),...at(-4,0),cream);l(...at(-17,-4),...at(-14,-3),rose);p(...at(-17,-3),rose);
   if(frame>=87&&frame<=105)g.star(...at(-14,-3),cream);
  });
 }
 function curtain(g,s){
  const {r,l,p,orb,woodwork,arc,light,figure}=g;
  const b=s.oac?130:111;
  for(const x of [111,347]){
   woodwork(x,21,9,122,'#894858','#ed996f','#322044');
   r(x-4,136,17,7,ink);r(x-3,137,15,3,'#98647c');
   for(let j=0;j<4;j++)r(x-1,31+j*30,11,3,plum);
  }
  arc(116,28,351,28,5,ink);r(106,29,256,5,ink);r(108,29,252,1,'#8386a4');
  for(let x=129;x<344;x+=23)r(x,30,2,8,plum);
  r(120,34,226,b-33,ink);r(122,35,222,b-35,'#edc7b8');
  r(123,36,220,b-37,'#ffe6bd');r(124,37,218,b-38,'#ecd7be');
  g.windowBox(127,39,filmWidth,b-42,()=>figure(s.rev?339:127,39,()=>film(g),s.rev));
  for(let i=38;i<b;i+=5){r(123,i,2,2,'#a96667');r(341,i,2,2,'#a96667')}
  woodwork(117,b-3,232,6,'#a8645e','#ffd997','#4b2747');
  for(const x of [124,338])r(x,b-4,4,7,plum);
  const q=s.rev?333:133;
  g.o(q,45,4,4,mint);g.o(q+1,44,3,3,'#425896');
  l(352,26,359,28,ink,2);r(358,28,2,100,sunlit);
  for(let i=0;i<5;i++){
   const y=71+i*12;orb(358,y,4,3,i===2?rose:gold);
   if(i===2){l(359,y+1,362,y+8,rose,2);l(359,y+1,356,y+8,rose,2)}
   if(i===(s.oac?2:1)){r(351,y,5,2,cream);p(355,y-1,cream)}
  }
  light(232,100,132,90,'#ffddb21e');
 }
 function openAir(g,s){
  const {r,l,p,arc,rand,stripe,light,star}=g;
  stripe(0,0,480,137,'#10153f','#293574','#6d508a','#bc6085');
  for(let i=0;i<190;i++){
   const x=rand(480),y=rand(97);if(i%13)p(x,y,i%4?sky:cream);else star(x,y,cream,1);
  }
  W.hourSky?.(g.c,'screen',s.phase);
  skyline(g,0,59,480,129,true);
  stones(g);
  for(let x=0;x<481;x+=32){r(x,122,31,13,'#443760');r(x,122,31,1,'#9e729c');r(x,128,30,2,'#382955')}
  // 两旁的旧树沿银幕背面向上长。墙头的灯线在顶杆上方交叉。
  for(const [x,d] of [[26,1],[473,-1]]){
   for(let j=0;j<6;j++){
    const u=x+d*(32+16*j);
    l(x,101,u,33-j*4,ink,7);l(x+1,95,u+1,34-j*4,'#573750',2);
    branch(g,u,26-j*3,24,15);
   }
  }
  for(const [x,y,k] of [[42,25,15],[111,119,19],[358,116,13],[424,21,20]])branch(g,x,y,k,13);
  poster(g,s);boothHouse(g);curtain(g,s);
  arc(19,-14,460,7,20,ink);arc(114,-5,367,4,18,'#725475');
  chain(g,15,6,473,-7,23,23);
  for(const [x,y,w,h] of [[0,15,42,22],[85,0,30,14],[155,-4,25,11],[329,-5,19,8],[454,6,51,19]])branch(g,x,y,w,h);
  light(216,90,160,91,'#ffe19e10');
 }
 function show(g,t,s,e){
  const {r,p,l,poly,o,light,star}=g;
  // 放映灯漏出的扇面和胶片浮尘。远端略亮，光束只擦过幕边。
  poly('#e1eaff1f',85,178,128,39,336,39,336,s.oac?125:106,87,182);
  poly('#d6f0ff16',85,178,142,49,300,96,84,182);
  l(86,177,129,39,'#f3f8ff24');
  const frame=s.oac?s.frame:floor(t*12)%145;
  g.windowBox(127,39,filmWidth,s.oac?88:69,()=>g.figure(s.rev?339:127,39,()=>{
   for(let j=0;j<63;j++){
    const x=(j*97+floor(t*7/(j%3+1)))%filmWidth,y=63+(j*7)%22;
    r(x,y,1+j%6,1,abs(x-167)<11?yellow:'#ffd89d81');
   }
   fly(g,frame);
   if(frame>=23&&frame<=82)arch(g);
   for(const [x,y] of [[40,15],[85,27],[121,11],[192,15]])if(sin(t*3+x)>.2)star(x,y,cream,1);
  }));
  // 票上的纸翅静止，脚灯前的活蛾投下另一个影子。
  const x=150+round(7*cos(t*1.1)),y=93+round(5*sin(t*1.4));
  moth(g,x,y,.85,0,.77+.22*cos(t*7),'#331f45',yellow);
  if(s.mth)light(66,89,41,29,'#ffb74220');
  for(let i=0;i<27;i++){
   const a=93+i*13%115+round(7*sin(i+t*.8)),b=45+round((i*47+t*4)%101);
   if(sin(i+t)>0&&a+b>202)p(a,b,'#fff4c399');
  }
  for(let i=0;i<14;i++){
   const u=35+i*83%422+round(6*sin(t+i)),v=133+round(8*sin(.7*t+i*3.8));
   if(cos(t*2+i)>.25){p(u,v,yellow);light(u,v,5,5,'#ffcf5264')}
  }
  if(e.flags?.screen_screen){r(23,124,7,9,cream);r(24,126,5,1,rose);p(27,129,plum)}
 }
 function folding(g,x,y,i){
  const {r,o,l,panel}=g;
  o(x,y+1,13,3,'#16153390');
  for(const d of [-1,1]){
   const a=x+8*d;
   l(a-2,y-11,x-6*d-2,y-2,ink,3);l(a-1,y-11,x-6*d-1,y-2,'#b96855');
  }
  panel(x-11,y-13,23,6,i===3?'#cd3f4b':'#a34650','#f99368','#64294a');
  r(x-6,y-9,11,1,'#ea7862');
 }
 function cameraStand(g){
  const {r,l,orb,panel,o}=g;
  o(60,209,39,7,'#171534a8');
  for(const x of [33,58,81]){
   l(54,176,x,207,ink,6);l(55,176,x+1,207,'#5c5579',3);l(55,177,x+1,207,'#af8f9e');
   r(x-1,207,9,4,ink);
  }
  panel(34,170,42,18,'#3a3e68','#9b87a7','#181831');
  panel(76,173,13,10,'#716480','#c3b698','#242143');
  r(87,172,4,12,ink);r(88,173,2,10,cream);
  for(let j=0;j<6;j++)r(39+j*3,175,2,8,ink);
  orb(66,178,4,4,mint);r(63,184,9,1,gold);
  l(43,192,77,192,ink,3);l(43,192,77,192,'#ae7a74');
  can(g,99,206,12,'#425986');can(g,99,198,12,'#656389');
 }
 function moviegoer(g,x,y,i,t){
  const {r,l,o,p,orb}=g;
  const colors=['#be6159','#4d8c9e','#5879bb','#bb7858','#28877e','#be556a','#7e65a0'];
  const v=i===2||i===5?4:0,h=round(sin(t*1.5+i)*.8);
  r(x-7,y-23+v,15,11-v,ink);r(x-6,y-22+v,13,9-v,colors[i]);
  for(const d of [-1,1]){
   l(x+d*6-1,y-21+v,x+d*9-1,y-15,ink,3);
   l(x+d*6,y-21+v,x+d*9,y-15,colors[i]);
   r(x+d*8-2,y-13,4,2,ink);
  }
  r(x-5,y-15,10,1,'#24184166');r(x-4,y-23+v,9,2,i%2?sky:gold);
  orb(x+h,y-28+v,8,7,i%3===0?'#633950':'#342547');
  r(x-7+h,y-27+v,15,3,ink);r(x-5+h,y-33+v,7,1,'#926174');
  r(x-8+h,y-28+v,2,3,'#e3947e');r(x+6+h,y-28+v,2,3,'#e3947e');
  if(i===1||i===5){orb(x-5+h,y-34+v,4,4,'#563450');r(x-7,y-32+v,5,1,rose)}
  if(i===0){
   const w=x-11+round(3*sin(t*3));
   l(x-9,y-15,w,y-20,ink,2);orb(w,y-23,5,5,mint);p(w,y-23,rose);
   r(w-2,y-24,2,1,cream);r(w+1,y-22,2,1,rose);
  }
  if(i===4){
   // 第五个座位的叔叔回头看看，膝盖旁拴着一个搪瓷缸。
   const turns=cos(t*1.31)>.15;
   if(turns){r(x-1+h,y-30,8,7,'#f0b281');p(x+4+h,y-28,ink);r(x+5+h,y-25,3,1,wood)}
   r(x-7+h,y-36,15,5,ink);r(x-6+h,y-35,13,4,'#bd5d4c');
   r(x-8+h,y-32,19,2,ink);r(x-8+h,y-32,19,1,sunlit);
   r(x+9,y-12,7,7,ink);r(x+10,y-11,5,5,cream);r(x+9,y-11,7,1,blue);
  }
 }

 // 三十二格扫描记录直接投进车上的灯箱，哪一格扫到哪扇窗就保留哪扇窗。
 function panorama(g,s){
  const {r,l,orb,panel,woodwork,light,o,poly,p,star}=g;
  o(398,210,57,7,'#1411308c');
  for(const x of [359,431]){
   orb(x,204,10,10,'#6a668f');o(x,204,7,7,cold);
   for(let i=0;i<6;i++)l(x,204,x+7*cos(i*PI/3),204+7*sin(i*PI/3),'#ab889b');
   o(x,204,2,2,gold);
  }
  woodwork(341,181,108,21,'#ac5b4a','#ffb968','#57334c');
  panel(344,185,101,13,'#984952','#ef845d',wood);
  for(let j=0;j<9;j++)r(350+10*j,187,2,7,'#c37b63');
  panel(360,187,48,9,'#faf0c1',yellow,plum);r(364,190,9,2,rose);r(376,190,28,2,wood);
  panel(449,185,15,6,'#626482','#bdb8c7',ink);
  panel(340,146,111,41,'#793c58','#ffd188',ink);
  panel(344,150,103,32,ink,'#b0655c',ink);
  g.stripe(347,152,96,27,'#604479','#ffab70','#fdda8d');
  for(let j=0;j<12;j++)r(347+j*8,162-j%3*3,8,12+j%3*3,j%2?'#8e6076':'#af766d');
  r(366,160,57,16,'#99485a');r(363,157,64,5,ink);r(365,158,60,3,'#ce6751');
  panel(386,161,18,12,'#ffc879','#ffdf91',ink);r(390,167,9,1,rose);p(394,165,plum);
  for(const x of [369,414]){r(x,164,7,9,plum);r(x+1,165,4,4,'#f2c691')}
  r(347,173,96,6,'#6e4c6f');r(347,176,96,1,'#e89973');
  if(s.cnd){
   light(395,166,63,34,'#ffd38154');
   for(let j=0;j<32;j++)trainSlice(g,j,s.print[j]);
   for(const x of [349,441])star(x,153,cream,1);
   r(421,184,16,13,cream);r(424,186,10,2,rose);r(424,190,8,1,plum);r(424,193,6,1,wood);
  }
 }
 function trainSlice(g,i,start){
  const {r,p}=g,j=i-start,x=347+i*3;
  if(j<0||j>=8)return;
  r(x,163,3,13,ink);r(x,164,3,9,'#187476');r(x,164,3,1,sky);
  r(x,166,2,4,j%2?yellow:mint);p(x+1,166,cream);r(x,171,3,1,gold);
  if(j===1||j===6)r(x,175,3,3,ink);
 }
 function fixedYard(g,s){
  cameraStand(g);panorama(g,s);
  for(let i=0;i<7;i++)folding(g,135+26*i,182+round((i-3)**2*.47),i);
 }
 function movingYard(g,t,s,e){
  const {r,l,p,star,light}=g;
  for(const x of [42,69])reel(g,x,161,13,t*2.9,'#696387');
  light(89,179,19,16,'#ffe882a5');star(89,178,cream,2);
  if(e.people!==false)for(let i=0;i<7;i++){
   moviegoer(g,135+26*i,182+round((i-3)**2*.47),i,t);
  }
  if(!s.cnd){
   const q=12+round(10*cos(t*.86));
   for(let j=0;j<32;j++)trainSlice(g,j,q);
   const x=347+floor(t*21%95);
   r(x,152,2,27,'#8afdefbf');r(x,152,1,27,cream);light(x,166,7,18,'#a5eaff9d');
  }
  if(sin(t*2.17)>.13){r(410,190,4,2,mint);p(413,190,cream)}
 }
 function nearYard(g){
  const {o,r,l,arc,light,stripe}=g;
  for(let i=0;i<2;i++){
   const x=i?469:8;
   r(x,205,6,65,ink);r(x+1,206,1,64,'#8c5572');o(x+2,209,5,6,ink);
   for(let j=0;j<4;j++)l(x+3,249,x+(i?-1:1)*(12+11*j),214+j*10,ink,2);
  }
  for(const [x,y,w,h] of [[0,231,26,18],[34,253,29,22],[91,263,45,14],[148,271,32,10],[382,270,46,12],[445,250,39,22],[477,216,14,20]])branch(g,x,y,w,h,true);
  stripe(0,217,480,53,'#1e143600','#19133355','#121030c4');
  for(const x of [1,479])light(x,254,83,63,'#130f32a1');
 }
 function souvenirs(d,t){
  const saved=t.oac?.saved,m=t.mth?.gift,strip=t.cnd?.print;
  const print=Array.isArray(strip)&&strip.length===32&&strip.every(q=>number(q,0,24,-1)===q)?strip:Array(32).fill(2);
  return {oac:!!d.oac,mth:!!d.mth,cnd:!!d.cnd,rev:!!d.oac&&saved?.side!==0,frame:number(saved?.frame,0,144,96),
   tone:number(m?.tone,0,2),lit:m?.lit!==false,mx:number(m?.x,60,240,128),my:number(m?.y,41,110,50),
   size:number(m?.size,0,2,1),pose:number(m?.pose,0,2),hand:m?.hand!==false,print};
 }
 scenes.screen={layout:screen,paint:scene(souvenirs,openAir,show,{fixed:fixedYard,animate:movingYard},nearYard,187)};

 // 放映室。西门搬来的寄存柜、旧式剪接台和朝北栈开的窗分占三段墙。
 function roomBase(g){
  const {r,p,l,o,poly,rand,pick,light,stripe,woodwork}=g;
  stripe(0,0,480,151,'#2b203b','#66415a','#784a5a','#422c4c');
  for(let i=0;i<640;i++){
   const x=rand(475),y=rand(138);
   r(x,y,1+rand(7),1,pick(['#3720362b','#e09a8047','#2417383e']));if(!rand(6))p(x+3,y-1,'#b07a7a');
  }
  for(let y=13;y<133;y+=11)for(let x=rand(18)-8;x<480;x+=22){
   if(!rand(5)){r(x,y,21,10,'#d8765f29');r(x,y,21,1,'#eaaa7952')}
  }
  for(let x=0;x<480;x+=13){
   r(x,113,13,31,plum);r(x+1,113,11,31,pick(['#57354d','#6b3d4b','#583857']));
   r(x+1,114,1,30,'#975c55');
  }
  woodwork(0,110,480,6,'#683849','#bd7654','#372038');
  woodwork(0,139,480,7,'#51304c','#a76255','#2b2037');
  const rows=[146,153,162,173,186,201,218,237,259,282];
  stripe(0,146,480,124,'#754653','#9e5e57','#744950','#372945');
  for(let i=0;i<rows.length-1;i++){
   const y=rows[i],h=rows[i+1]-y,w=45+i*6;
   for(let x=-w+rand(w);x<480;x+=w){
    r(x,y,w,h-1,pick(['#2d143f24','#f3ad7930','#42214528','#f18c511e']));
    r(x,y,w,1,'#fab17775');r(x,y+1,1,h-1,'#32193780');
    r(x,y+h-1,w,1,'#26143299');p(x+3,y+3,'#3819378c');
    r(x+5,y+round(h/2),rand(w-6),1,'#ed925846');
    for(let j=0;j<h*.5;j++)r(x+rand(w-10),y+2+rand(h-3),3+rand(14),1,j%2?'#24153242':'#ffb37438');
   }
  }
  // 被窗格截成三道的余晖，光束沿木地板一直走到画面下缘。
  for(const j of [0,1,2]){
   const a=120+j*30,b=57+j*66;
   poly('#ffbd6940',a,137,a+27,137,b+56,270,b,270);
  }
  poly('#3c204846',0,146,120,146,62,259,0,266);
  poly('#26173670',203,151,396,145,466,206,236,176);
  poly('#ff974f4d',406,144,451,144,382,207,304,207);
  light(161,174,115,67,'#f89b4d6e');light(430,146,50,37,'#ffa45163');
  light(280,166,115,48,'#65365a62');light(136,243,116,41,'#ffa56335');
  for(const [x,y,w,h] of [[65,152,63,5],[95,206,81,12],[269,173,31,11],[333,156,62,7],[416,220,75,22]])o(x,y,w,h,'#2114336e');
  for(const x of [4,111,217,388,468])woodwork(x,0,9,145,'#613646','#ba6750','#2b1d37');
  for(const y of [0,9])woodwork(0,y,480,12,'#46253f','#935450','#231b36');
  for(let j=0;j<6;j++){
   const x=9+j*94;l(x,0,x+19,21,ink,4);l(x,1,x+18,19,'#8b4c54',2);
  }
  for(const x of [0,480])light(x,38,101,187,'#100f3261');
 }
 function harborWindow(g,phase){
  const {r,p,o,l,arc,poly,stripe,woodwork,light,rand,pick}=g;
  woodwork(112,22,111,93,'#854749','#cb7c59','#2f1b30');
  r(117,26,101,86,ink);
  stripe(120,28,95,80,'#495b9b','#c373a0','#ff9675','#ffcd7b','#947299');
  o(168,61,12,12,'#fff2be');light(168,61,35,35,'#ffd87677');
  for(let i=0;i<25;i++)r(121+rand(73),42+rand(24),2+rand(18),1,'#ffc68c86');
  W.hourSky?.(g.c,'booth',phase);
  skyline(g,120,61,95,88,phase==='night');
  stripe(120,84,95,23,'#f4877a','#ae678d','#5b5383');
  for(let i=0;i<66;i++){
   const x=121+rand(86),y=85+rand(20);r(x,y,rand(7)+1,1,abs(x-168)<11?yellow:pick(['#f99280','#ffe99985','#7d6c91']));
  }
  r(120,98,55,5,cold);r(120,98,56,1,gold);
  for(let j=0;j<5;j++)r(125+j*11,101,2,6,ink);
  r(134,85,21,13,plum);r(137,87,15,8,sunlit);r(140,88,9,5,ink);
  poly(ink,130,86,139,80,153,80,160,86);
  l(131,85,138,81,'#ff9169');
  r(181,71,2,32,cold);r(171,72,14,2,cold);r(171,74,6,1,cream);
  arc(123,33,184,47,13,cold);arc(123,39,185,48,15,cold);arc(181,47,217,36,11,cold);
  r(159,27,4,82,plum);r(160,28,1,82,'#fdc07c');
  r(119,49,98,3,plum);r(119,50,97,1,'#e78e68');
  // 打开的半扇玻璃。窗外灯映在朝里的一面。
  poly(ink,193,19,218,27,218,110,193,115);
  poly('#967494af',196,23,215,29,215,108,196,112);
  poly('#ffdda460',196,63,215,35,215,46,196,75);
  l(196,24,196,111,'#e59565');l(196,48,215,51,wood,2);
  r(194,73,4,7,ink);r(194,74,2,5,yellow);
  woodwork(108,109,118,8,'#92494b','#ffb773','#40263e');
  r(109,109,112,1,yellow);
  poly('#ffc87221',121,31,214,30,209,109,269,208,96,208,120,109);
  light(163,67,75,79,'#ffa75939');
 }
 function deskFan(g,x,y,blueSilk){
  const {r,l,p,poly,o,star}=g;
  // 七号扇有黄丝三道和尖山，十二号的蓝丝只有两道。
  for(let j=0;j<10;j++){
   const angle=(j-5)*.215;
   const corner=f=>[round(x+14*sin(f)),round(y-14*cos(f))];
   const a=corner(angle),b=corner(angle+.23);
   poly(j%2?cream:'#dca777',x,y,...a,...b);
   l(x,y,...a,'#985653');l(...a,...b,blueSilk?blue:'#418072',2);
  }
  if(blueSilk){o(x+4,y-7,3,2,'#588abc');star(x+4,y-7,cream,1)}
  else{poly('#27715f',x-8,y-5,x-5,y-11,x-2,y-5);star(x+4,y-9,rose,1)}
  for(let j=0;j<(blueSilk?2:3);j++)r(x-3+j*2,y-2,1,4,blueSilk?'#5fbce0':gold);
  p(x,y,ink);
 }
 function cubby(g,x,y,id,s){
  const {r,p,l,o,orb,arc,light,panel,poly,star}=g;
  const returned=id===7?s.seven:id===12&&s.twelve;
  panel(x-15,y-19,31,34,'#603c51','#bf8468','#3e263c');
  r(x-13,y-17,27,22,returned?'#664765':'#2f203d');
  r(x-13,y+4,27,2,'#e59767');panel(x-7,y+6,15,9,'#ffd076','#ffecb0',plum);
  const code=['111001010010010','111101111101111','111101111001111','010110010010111','111101101101111','111001111100111'];
  const digit=(n,a)=>{for(let i=0;i<15;i++)if(code[n][i]==='1')p(a+i%3,y+8+floor(i/3),ink)};
  if(id<10)digit(id-7,x-1);else{digit(3,x-3);digit(id===10?4:id===11?3:5,x+1)}
  if(returned){
   light(x,y-6,21,20,'#ffcf7095');
   r(x-12,y-16,25,1,gold);
  }
  if(id===7){
   if(s.seven){
    orb(x,y,8,4,'#c34545');r(x-6,y-4,13,3,'#fc9e59');
    for(let j=0;j<5;j++){
     const a=x-10+5*j,b=y-9-abs(2-j)*2;
     l(x,y-3,a,b,'#5a9365');o(a,b,3,2,'#79b876');p(a,b-1,yellow);
    }
   }else deskFan(g,x,y+1,false);
  }
  if(id===8){arc(x-8,y-9,x+8,y-9,-6,gold);panel(x-10,y-9,21,11,'#c57748','#ffc789',plum);for(let j=-8;j<9;j+=4)r(x+j,y-6,2,6,'#985044')}
  if(id===9){orb(x,y-3,12,4,gold);orb(x,y-8,7,6,'#e8ad59');r(x-7,y-6,15,3,rose)}
  if(id===10){
   orb(x+6,y-5,6,5,'#8fbcb9');o(x+6,y-5,4,3,plum);
   orb(x-2,y-5,7,7,'#639ca9');l(x-5,y-2,x-12,y-11,sky,2);r(x-6,y-14,10,4,ink);p(x-2,y-13,cream);
  }
  if(id===11){
   orb(x,y-4,10,7,'#f79084');orb(x+4,y-7,7,6,'#ffac8f');r(x+2,y-13,4,3,rose);
   r(x+6,y-6,5,3,rose);p(x+7,y-9,ink);r(x-6,y,3,3,'#f9af85');
  }
  if(id===12){
   if(s.twelve){orb(x,y-7,8,8,mint);r(x-1,y-3,3,8,plum);star(x-2,y-8,rose);r(x+3,y+1,8,4,cream);r(x+5,y+2,4,1,rose)}
   else deskFan(g,x,y+1,true);
  }
 }
 function locker(g,s){
  const {r,p,l,woodwork,panel,orb,poly,light}=g;
  for(const x of [21,99])woodwork(x,138,9,15,'#76404d','#b97b5d',ink);
  woodwork(12,34,102,110,'#884849','#d37a54','#42213a');
  woodwork(8,32,109,8,'#9e544b','#ed975c','#43223a');
  for(let i=0;i<6;i++)cubby(g,31+i%3*32,61+floor(i/3)*36,i+7,s);
  for(const x of [16,64]){
   woodwork(x,115,46,24,'#854555','#c28067','#4f2641');
   panel(x+16,120,15,6,'#c28557','#ffd16e','#7d4451');
   r(x+18,123,11,2,wood);p(x+18,121,cream);
   orb(x+23,131,2,2,ink);p(x+22,130,cream);
  }
  for(const x of [19,27]){r(x,26,49-x,6,ink);r(x+1,27,47-x,4,'#63759b');r(x+3,28,2,3,cream)}
  can(g,76,28,14,'#656489');can(g,98,28,11,'#7f717c');
  // 两张同号牌。挂外套的木牌像半片银杏，纸牌打了孔。
  l(64,41,60,46,ink);l(60,46,58,54,gold);
  poly('#e7a854',52,51,58,53,61,50,68,53,64,58,60,58);
  l(71,41,74,49,plum);panel(71,48,7,11,cream,yellow,gold);p(74,50,wood);r(73,52,3,2,rose);
  r(11,32,98,1,'#ffd481');
  light(103,72,51,78,'#ffaa5336');
 }
 function splicer(g,s){
  const {r,l,p,o,orb,woodwork,panel,poly,arc,light}=g;
  for(const x of [214,376]){
   woodwork(x,125,13,34,'#704153','#df915e','#362040');
   r(x+1,152,11,4,ink);
  }
  woodwork(216,130,173,13,'#774050','#dd9168','#381f36');
  panel(217,143,30,12,'#663149','#ac6758',ink);r(227,146,11,3,gold);
  can(g,350,151,14,blue);can(g,347,143,14,'#915e71');
  woodwork(209,119,186,13,'#8f4a47','#e18451','#452037');
  r(210,120,181,5,'#eb9c60');r(212,125,178,1,yellow);
  r(227,122,71,2,ink);r(232,123,55,1,'#92859c');
  // 老监看器，右边一列机械键。签名片剪好以后，蓝边发亮。
  panel(224,72,77,50,'#60526a','#b38c86',ink);
  panel(227,75,60,44,s.cap?'#7d849d':'#443758','#ccb999',ink);
  r(230,78,54,38,ink);
  for(let i=0;i<2;i++){
   orb(293,84+i*12,5,5,'#81768d');l(293,84+i*12,295,81+i*12,cream);
  }
  for(let j=0;j<3;j++)r(290,104+j*3,7,2,ink);
  r(291,115,5,2,s.cap?mint:rose);
  if(s.cap){
   r(232,116,50,1,sky);light(258,98,56,45,'#5eefee32');
   label(g,305,99,13,18,cream);r(307,98,8,2,mint);
  }
  panel(224,130,75,9,'#4a3754','#b67561','#372138');
  for(let j=0;j<18;j++)r(227+j*4,132,2,4,j%3?'#a17377':gold);
  arc(293,107,330,105,21,ink);arc(292,108,331,106,22,wood);
  // 放映机的双臂、皮带和取景筒，胶片绕过窗下的检片灯。
  arc(368,108,384,84,24,ink);arc(377,105,392,82,26,ink);
  l(333,63,346,98,ink,5);l(370,64,354,98,ink,5);
  l(334,64,347,97,'#818098',2);l(370,64,355,97,'#818098',2);
  l(329,59,365,59,plum,2);l(337,84,370,84,ink);
  panel(325,88,51,29,'#435379','#97889d','#292340');
  panel(330,93,34,19,'#675c75','#ac9892',ink);
  for(let i=0;i<5;i++)r(334+i*3,96,2,13,ink);
  orb(357,102,6,6,'#808797');o(357,102,3,3,ink);p(357,100,cream);
  r(336,116,32,5,ink);r(331,120,41,3,'#43456a');
  panel(374,94,11,15,'#785d78','#e6b396',ink);r(383,93,4,17,ink);r(385,94,1,15,yellow);
  poly('#fddf7138',386,95,399,86,399,116,386,108);
  for(const x of [355,367])r(x,114,5,2,x===355?gold:rose);
  // 四脚圆凳和伸到桌下的脚踏板。
  o(271,177,21,5,'#271438ac');r(273,148,17,6,ink);
  for(const d of [-1,1]){
   l(271+6*d,157,271+10*d,177,ink,4);
   l(272+6*d,157,272+10*d,176,'#ba7869');
  }
  r(261,170,24,2,wood);orb(272,158,16,6,'#60253e');orb(272,155,16,6,'#be5152');
  r(261,153,21,1,'#ff9051');r(268,156,13,1,'#983748');
 }
 function inside(g,s){
  const {r,o,p,l,poly,arc,orb,panel,light,woodwork}=g;
  roomBase(g);harborWindow(g,s.phase);locker(g,s);
  // 剪辑台上方悬着几张分镜和留样，边缘留着晒褪色的针孔。
  arc(220,12,389,8,28,ink);arc(221,14,392,12,16,ink);
  woodwork(231,26,151,40,'#804450','#b76d5e','#301937');
  for(let i=0;i<7;i++){
   const x=237+i*20,y=i%2?35:31;
   label(g,x,y,16,25,i%2?'#eac6a2':sunlit);p(x+9,y,rose);
   r(x+1,y+3,14,12,['#bf6b6a','#af5b79','#996582','#796395','#645d91','#484e89','#2e396b'][i]);
   o(x+5+i,y+11-i,2,2,yellow);
   if(i>3)o(x+4+i,y+10-i,2,2,'#645d91');
   poly(cold,x+1,y+15,x+5,y+10,x+14,y+15);
   l(x+1,y+11,x+6,y+8-i%3,cream);p(x+5,y+10-i%3,cream);
   if(i>4)g.star(x+3,y+5,cream,1);
  }
  r(278,0,3,39,ink);r(280,1,1,36,'#a56d54');
  panel(274,36,11,8,'#472a40','#905553',ink);
  orb(279,46,6,8,gold);o(278,46,4,6,cream);
  poly(ink,262,43,271,36,287,36,297,43);
  poly('#458181',264,42,272,37,286,37,294,42);
  r(265,42,28,1,'#f0c776');
  light(279,46,69,68,'#ffa235b0');light(279,46,22,24,'#ffda75dc');
  poly('#ffad452a',271,45,286,45,346,128,218,128);
  splicer(g,s);exitDoor(g,401,54,53,83);
  arc(393,11,476,24,13,ink);
  arc(392,8,480,20,18,ink);
  // 标签卷和场次牌。
  for(const x of [408,448]){r(x,22,10,24,wood);r(x+1,23,8,20,sunlit);r(x+3,25,4,9,rose);p(x+4,38,wood)}
  for(const x of [461,468]){
   r(x,64,5,80,ink);r(x+1,65,2,77,'#95616a');r(x-1,90,7,3,plum);
  }
  light(15,182,76,125,'#23113075');
 }
 function pinwheel(g,x,y,z,t){
  const {r,l,o,poly}=g;
  l(x,y,x+4,y+z*2,ink,2);l(x+1,y,x+5,y+z*2,sunlit);
  for(let j=0;j<4;j++){
   const a=j*PI/2+t*1.75,at=(k,b)=>[x+round(k*z*cos(a+b)),y+round(k*z*sin(a+b))];
   const end=at(1,0),corner=at(.78,.87);
   poly([rose,'#418899','#d35a41','#6ba483'][j],x,y,...at(.56,-.33),...end);
   poly(['#ff6172','#68e6e4',yellow,'#cdfe86'][j],x,y,...end,...corner);
   l(...end,...corner,cream);
  }
  o(x,y,1,1,ink);r(x,y,1,1,cream);
 }
 function monitor(g,t,s){
  const {r,p,l,o,orb,poly,stripe,star,light}=g;
  const n=(s.end-s.start)*6,step=floor(t*6)%n;
  const sec=s.cap?s.start+(s.rev?n-1-step:step)/6:t%12;
  const covered=s.front&&sec<9;
  g.windowBox(231,79,52,36,()=>{
   if(covered){
    r(231,79,52,36,'#111328');star(256,96,'#807492',3);pinwheel(g,236,109,3,sec);
   }else{
    stripe(231,79,52,36,'#6c65b8','#f09695','#ffc77b','#88759f');
    o(271,89,6,6,yellow);r(231,102,52,13,'#4a4277');
    for(let j=0;j<10;j++){
     const y=99+j%3; r(232+j*5,y,4,6,'#585790');p(233+j*5,y+1,sunlit);
    }
    r(237,86,7,6,cold);r(238,87,3,4,'#8c567f');
    for(const x of [238,242])r(x,91,1,12,cold);
    l(238,91,242,102,plum);l(242,91,238,102,plum);
    if(s.front)pinwheel(g,257+round(sin(sec)),96,15,sec+3);
    else{
     pinwheel(g,277,96,6,sec+3);
     orb(241,96,7,6,ink);r(243,94,4,6,sunlit);p(245,95,ink);r(237,101,10,14,rose);
     r(235,106,13,2,sunlit);
     for(const x of [251,263])l(257,102,x,115,ink,2);
     r(247,92,15,10,ink);r(250,93,10,7,blue);r(252,90,9,3,ink);p(257,95,rose);
     r(261,94,7,7,ink);r(266,94,2,7,sky);
     const lift=min(1,max(0,(sec-8.6)*2.5));
     const x=267+round(5*lift),y=97+round(9*lift);
     g.arc(260,99,x,y,6,ink);orb(x,y,3,5,cold);star(x,y,yellow,1);
     if(sec>6&&sec<11.5){
      const w=round(12*max(0,min(1,(sec-6)/2.5,(11.5-sec)/2)));
      r(285-w,y-1,w,4,mint);r(282-w,y-1,5,4,sunlit);
     }
     if(sec<3){
      const y=96+round(max(0,sec-1.5)*24);
      r(244,y,26,15,ink);r(245,y+2,24,1,cream);r(246,y+10,22,1,cream);
      for(let i=0;i<4;i++)l(246+i*6,y,249+i*6,y-2,cream);
     }
    }
   }
   for(let j=0;j<9;j++)r(231,81+j*4,52,1,'#3f31642c');
   r(233,81,3,2,'#fa5055');r(238,81,4,1,cream);
   if(s.cap){
    r(231,110,52,5,'#1c1737c9');
    if(s.caption!==3)for(let j=0;j<4+s.caption;j++)r(237+j*4,112,3,1,cream);
    poly(mint,s.rev?274:279,112,s.rev?279:274,110,s.rev?279:274,115);
    r(231,114,round(52*(sec-s.start)/(s.end-s.start)),1,mint);
   }else r(231,114,round(sec*52/12),1,gold);
  });
  if(!covered)light(258,107,43,35,s.cap?'#7fe2ff44':'#ffd99923');
 }
 function editing(g,t,s,e){
  const {r,l,p,poly,star,light}=g;
  // 远处的小渡船在窗后往北栈去。玻璃没有打开的一边，只露半截船尾。
  g.windowBox(163,79,30,27,()=>{
   const x=197-round(t*4%53);
   poly(cold,x,95,x+16,95,x+12,99,x+3,99);r(x+2,94,12,1,cream);
   r(x+5,91,6,3,wood);r(x+7,92,3,1,yellow);r(x+8,86,1,5,ink);p(x+8,86,rose);
   r(x+15,97,5,1,'#ffecad9c');r(x+17,99,7,1,'#ffe497aa');
   for(let i=0;i<6;i++)r(164+round((t*5+i*5)%30),101+i%4,2,1,sunlit);
  });
  if(e.flags?.booth_window){r(171,102,11,6,cream);r(173,104,6,1,rose)}
  monitor(g,t,s);
  reel(g,335,70,16,t*1.8,'#747590');reel(g,370,70,16,t*1.7,'#787fa0');
  light(386,101,17,23,'#feb7446e');if(sin(t*2)>.04)star(386,99,cream,1);
  if(e.flags?.booth_reel)r(357,114,14,2,mint);
  for(let j=0;j<79;j++){
   const x=104+(j*71)%234+round(4*sin(t*.68+j)),y=58+round((j*61+t*(3+j%3))%138);
   if(sin(j+t)>.25&&(x<207||y<74||y>143))p(x,y,j%3?'#ffe4ae8a':'#ffc172c7');
  }
  light(280,49,35,37,'#ffe47b36');
  if(e.people!==false){
   const left=cos(t*.72)<0;
   W.actor(g.c,313,155,{look:'worker',dir:left?'left':'right',t,phase:'dusk'});
   const x=left?300:319,y=137+round(2*sin(t*2.1));
   r(x,y,9,5,'#25203e');l(x+1,y-1,x+5,y-1,gold);
   for(const i of [1,4,7])r(x+i,y+1,1,3,'#a4dbd3');
  }
 }
 // 桌上戏。纸板景片保留最后一场的终点。给第八颗星留一盏车灯。
 function miniature(g,s){
  const {r,o,l,orb,woodwork,panel,poly,light,stripe,rand}=g;
  for(const x of [29,145])woodwork(x,196,10,18,'#7e3951','#c47059','#39172c');
  woodwork(23,151,135,60,'#88394b','#de7757','#391631');
  stripe(29,156,125,43,...(s.rhs?['#232465','#585fa2','#f18876']:['#291e47','#574575','#8d5778']));
  for(let x=33;x<153;x+=7){
   const b=184+rand(8);r(x,b,6,197-b,cold);r(x+2,b+2,2,1,s.rhs?yellow:rose);
  }
  for(const x of [24,144]){
   for(let j=0;j<47;j++){
    const w=9+round(3*cos(j*.13)),a=x===24?x:x+12-w;
    r(a,151+j,w,1,'#7c1f42');r(a+1,151+j,2,1,rose);r(a+4,151+j,1,1,'#c13752');
   }
   r(x,178,12,3,gold);r(x+2,180,1,6,yellow);r(x+3,184,2,3,gold);
  }
  r(20,149,142,5,ink);
  for(let i=0;i<8;i++){
   const x=31+i*17;
   orb(x,153,10,6,gold);o(x,152,9,5,'#9d2444');o(x-2,152,6,3,'#da4749');
   r(x-5,151,4,1,'#f8895e');
  }
  r(22,148,137,3,plum);r(24,148,133,1,gold);
  woodwork(18,196,146,13,'#85404e','#ffb451','#4b1f39');
  r(19,196,144,1,'#ffd985');r(21,207,141,1,'#37152f');
  for(const x of [75,96,117])panel(x-6,198,13,9,'#482a49','#bf6460',ink);
  r(73,200,5,5,sky);r(74,201,3,3,ink);poly(yellow,96,199,93,205,100,205);
  orb(117,202,3,3,sky);o(117,202,1,1,ink);
  for(const x of [24,35,46,57,132,143,154]){
   orb(x,202,3,3,s.rhs?yellow:'#ab554c');
   if(s.rhs)light(x,202,9,11,'#ffae568d');
  }
  const x=42;
  panel(x,187,18,9,'#782e34',gold,ink);r(x+4,189,10,3,yellow);r(x+8,189,1,3,rose);
  poly(rose,x-2,187,x+3,183,x+15,183,x+20,187);r(x+1,186,15,1,sunlit);
  r(137,182,2,14,ink);orb(138,182,4,4,yellow);r(135,181,6,2,rose);
 }
 function terminal(g,t,s){
  const {r,l,o,orb,poly,arc}=g;
  if(s.stop===0){
   for(const x of [116,124])r(x,177,2,12,ink);
   l(116,177,124,188,wood);l(124,177,116,188,wood);
   r(113,170,15,10,ink);r(114,171,13,7,'#a75f75');r(122,171,3,7,'#f3a372');
   r(114,174,13,1,plum);orb(120,170,7,2,'#ed8171');
   return [120,168];
  }
  if(s.stop===1){
   for(const x of [114,126])l(120,176,x,191,ink,2);
   for(let j=0;j<8;j++){
    const a=t*.36+PI*j*.25,x=120+round(10*cos(a)),y=176+round(10*sin(a));
    l(120,176,x,y,gold);orb(x,y+1,2,2,j%2?rose:mint);
   }
   orb(120,176,2,2,yellow);
   return [120,176];
  }
  for(const x of [108,134])r(x,168,2,19,ink);
  const wire=arc(109,170,135,170,2,ink);
  for(let j=0;j<3;j++){
   const x=111+j*8,y=wire(x),col=[rose,cream,mint][j];
   for(let i=0;i<9;i++)r(x+round(sin(t*1.9+j)*i/6),y+i,5,1,col);
   if(j===1)r(x-2,y+1,9,3,col);
   r(x+2,y-1,1,3,gold);
  }
  return [122,171];
 }
 function toyBus(g,t,s,e){
  const {r,l,p,orb,o,star,light}=g;
  if(e.still&&s.rhs)t=8.2;
  const [u,v]=terminal(g,t,s);
  for(let i=0;i<7;i++){
   const x=46+i*14,y=163+(i*11)%9,w=x+round(1.5*sin(t*1.9+i));
   l(x,159,w,y-1,'#c4928c');star(w,y,s.rhs?yellow:'#efa67a',i%2?1:2);
  }
  const at=t%12,step=min(1,at/3.5),x=52+round((1-cos(step*PI))*4);
  const lit=s.rhs&&at>6.4;
  for(const w of [8,36]){
   orb(x+w,194,4,4,cream);l(x+w,194,x+w+2*cos(x*.4),194+2*sin(x*.4),wood);
  }
  r(x,179,44,13,ink);r(x+4,177,37,4,ink);r(x+4,178,36,2,cream);
  r(x+1,180,42,10,gold);r(x+1,188,42,3,rose);r(x+1,187,42,1,cream);
  for(const d of [2,8,14,20,37]){
   r(x+d,181,5,6,cold);r(x+d+1,182,3,2,d%4?mint:sky);p(x+d+1,184,cream);
  }
  r(x+26,180,10,11,ink);
  const shift=at>3.5&&at<8.6?2:0;
  for(const w of [27-shift,31+shift]){
   r(x+w,181,4,9,sunlit);r(x+w+1,182,2,4,blue);r(x+w+1,187,2,2,rose);
  }
  r(x+28,191,7,1,ink);
  r(x+42,187,2,2,lit?cream:wood);
  if(lit){
   const k=min(1,(at-6.4)/3.2),a=x+42+(u-x-42)*k,b=187+(v-187)*k-6*sin(PI*k);
   star(a,b,cream,3);light(a,b,13,13,'#ffce709e');light(x+43,187,8,9,'#ffa9537b');
  }
 }
 function flightCase(g){
  const {r,o,l,woodwork,panel,poly,orb,arc,light}=g;
  // 拆下来的旧放映盘，两箱节目和卷起来的海报。最上面那只还没合上。
  for(const x of [351,403])orb(x,232,5,4,cold);
  woodwork(342,189,74,41,'#70334a','#b56657','#38213b');
  r(345,192,67,19,ink);r(346,193,65,16,'#453048');
  for(let i=0;i<3;i++){
   const x=351+17*i,y=183+i%2*4;
   label(g,x,y,24,30,[sunlit,sky,cream][i]);r(x+3,y+6,17,10,'#815979');
   o(x+10,y+12,4,4,gold);r(x+5,y+14,14,2,cold);
  }
  reel(g,391,194,17,.45,'#696a8b');
  woodwork(340,204,77,26,'#8e4550','#d48055','#331935');
  for(const x of [345,403]){
   r(x,205,7,24,ink);r(x+1,205,5,23,'#50617e');r(x+2,205,1,23,'#a5818a');
   panel(x-1,208,9,9,'#ce8663',yellow,wood);
  }
  r(341,203,74,2,gold);r(353,218,50,2,wood);
  panel(368,212,18,10,'#553149','#f2ab5c',ink);r(371,216,12,3,ink);
  arc(370,217,383,217,5,gold);
  for(let j=0;j<4;j++)can(g,434+j%2*2,234-j*9,18,j%2?'#816d87':'#505481');
  for(let j=0;j<3;j++){
   const x=456+j*4;
   l(x,239,x+j*3,179-j*10,ink,6);l(x+1,239,x+1+j*3,180-j*10,j%2?'#dc8170':sunlit,4);
   r(x+3+j,201,5,4,plum);
  }
  panel(448,221,30,24,'#864c57','#ab7067',plum);
  r(449,226,28,4,'#422343');r(451,227,20,1,rose);
  light(451,225,62,60,'#24143560');
 }
 function paperTrunk(g,s){
  const {r,l,o,poly,orb}=g;
  if(!s.elp){
   r(354,207,42,19,ink);r(355,208,40,17,cream);
   for(let i=0;i<3;i++)r(359,211+i*4,25-i*3,2,wood);
   o(388,219,3,3,rose);l(384,216,390,211,wood);return
  }
  const x=s.toCart?417:345,y=204;
  g.light(x+9,y-11,38,38,'#ffb8496d');
  r(x-4,y-10,4,11,ink);r(x+7,y-10,4,11,ink);
  orb(x+2,y-12,11,7,'#319f91');orb(x+10,y-15,7,8,'#3dad9d');
  orb(x+7,y-15,5,6,rose);r(x+6,y-17,3,4,gold);r(x+12,y-18,2,2,ink);
  l(x+14,y-14,x+19,y-9,mint,3);l(x+19,y-9,x+25,y-13,mint,3);
  l(x+25,y-10,x+25,y-25,cream);
  poly(rose,x+11,y-22,x+14,y-27,x+24,y-31,x+32,y-28,x+38,y-22);
  l(x+24,y-30,x+19,y-22,gold);l(x+24,y-30,x+29,y-22,gold);r(x+23,y-33,3,3,gold)
 }
 function fixedBooth(g,s){miniature(g,s);flightCase(g);paperTrunk(g,s)}
 function nearBooth(g){
  const {r,l,poly,arc,stripe,light,woodwork}=g;
  stripe(0,231,480,39,'#16142f00','#210f305e','#160f2ebd');
  for(const x of [4,475])light(x,239,92,75,'#1c102fac');
  woodwork(-10,237,89,39,'#4d2947','#9f5d5d',ink);
  can(g,55,244,20,'#66557a');reel(g,21,246,28,.68,'#504768');
  // 两条漏到桌沿的底片，每格边上有方齿。
  for(let j=0;j<2;j++){
   const at=arc(26,248+j*6,157,279+j*9,-8-j*12,ink);
   for(let x=26;x<157;x++){
    const y=at(x);r(x,y,1,9,ink);
    if(x%4===0){r(x,y+1,2,1,'#99666d');r(x,y+7,2,1,'#93676f')}
    if(x%10>1)r(x,y+2,1,5,j?'#62374d':'#4c3a63');
   }
  }
  poly('#1e1534',329,270,419,251,480,249,480,270);
  arc(347,270,479,230,9,ink);
 }
 function memories(d,t){
  const sig=t.cap?.sig,task=t.lkr;
  const start=number(sig?.start,0,11,9),end=number(sig?.end,1,12,12);
  const valid=end-start>=2&&end-start<=5;
  const has=(k,n)=>Array.isArray(task?.[k])&&task[k].includes(n);
  const seven=has('saved',7)||has('issued',7),twelve=has('saved',12)||has('issued',12);
  return {elp:!!d.elp,toCart:!!d.elp&&t.elp?.last===1,cap:!!d.cap,front:!!d.cap&&(!sig||sig.source==='front'),rev:!!d.cap&&sig?.reverse===true,
   start:valid?start:9,end:valid?end:12,caption:number(sig?.caption,0,3),
   rhs:!!d.rhs,stop:d.rhs?number(t.rhs?.seen?.[0],0,2):0,
   seven:!!d.lkr&&(seven||!twelve),twelve:!!d.lkr&&(twelve||!seven)};
 }
 scenes.booth={layout:booth,paint:scene(memories,inside,editing,{fixed:fixedBooth,animate:toyBus},nearBooth,211)};
})();
