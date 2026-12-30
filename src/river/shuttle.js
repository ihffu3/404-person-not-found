// 水塔下的操场。三次曝光，三种天色。角色的肩、膝和鞋面随传球方向变化。
(()=>{
 'use strict';
 const W=window.QCWorld;
 const {PI,sin,cos,round,abs,max,min,floor,sqrt}=Math;
 const ink='#221b3a',plum='#402845',clay='#9f4850',rose='#ed5a55',rust='#ae423b',apricot='#ff9d5c',
  sand='#ffcd7d',cream='#ffedb0',chalk='#fff6dd',moss='#24564e',leaf='#389068',mint='#92de9f',
  teal='#277771',sky='#82d8dd',blue='#394678',violet='#584879',red='#d64546',skin='#ffb672';
 const tones=[
  ['#4598ce','#94ded6','#ffe8b2','#ae8e93','#65798c','#416980','#52a66d','#82bb68','#c6d56c','#9cc7aa','#ffa66e','#843756'],
  ['#7863aa','#f8888f','#ffcf76','#ba6471','#935173','#50456c','#ac583a','#dc793f','#ffc061','#b48788','#e17e54','#712f4b'],
  ['#272653','#525294','#ba7596','#624987','#4e426f','#282e5f','#334166','#37736b','#789769','#5e6480','#855472','#412850']
 ];
 const backgrounds=[];
 function backdrop(j){
  if(backgrounds[j])return backgrounds[j];
  const canvas=W.paperCanvas(),g=W.ink(canvas.getContext('2d'),318);
  const {r,p,line,poly,path,oval,panel,glow,grad,rand,pick,label}=g;
  const [s0,s1,s2,far,mid,near,a,b,d,fence,brick,shade]=tones[j];
  const sunny=j===0,dusk=j===1,night=j===2;
  r(0,0,480,146,grad(0,132,s0,s1,s2));
  if(night)for(let n=0;n<92;n++)p(rand(480),rand(98),pick([sky,cream,s1]));
  const sx=[203,242,273][j],sy=[36,75,49][j];
  glow(sx,sy,67,night?'#dfdaff51':'#fffa9d93');
  oval(sx,sy,night?11:18,night?11:18,night?'#fffbd5':'#fff5b0');
  for(let i=0;i<11;i++){
   const x=rand(460),y=18+rand(74);
   const color=night?'#fa88be21':dusk?'#ffe3867a':'#fff8e09a';
   for(let u=0;u<8;u++)r(x-26+rand(59),y+rand(7),10+rand(42),rand(3)+1,color);
   r(x-26,y+5,60,1,night?'#7c659f':cream)
  }
  for(let n=0;n<2;n++){
   for(let x=-4;x<488;){
    const w=12+rand(27),h=rand(28)+n*10,y=82+h,col=n?mid:far;
    r(x,y,w,142-y,col);r(x+4,y-4,7,5,col);r(x-1,y,w+2,1,n?near:mid);
    if(rand(3)===1){line(x+8,y,x+8,y-12,col);r(x+6,y-9,6,1,col);r(x+5,y-11,7,1,col)}
    for(let yy=y+4;yy<129;yy+=7)for(let xx=x+3;xx<x+w-3;xx+=7)
     r(xx,yy,3+rand(2),4,night&&rand(6)<2?pick([apricot,cream,sky]):n?near:mid);
    x+=w+rand(3)
   }
  }
  // 锥底混凝土水塔。左侧铁爬梯上有补焊的两级台阶。
  r(152,77,27,57,near);r(163,76,12,52,mid);r(174,76,5,56,far);r(177,74,2,56,brick);
  for(let y=88;y<=109;y+=11){r(154,y,12,4,shade);r(167,y,6,4,near)}
  poly(near,133,60,199,60,180,86,152,86);poly(mid,152,65,199,65,179,84,165,84);
  poly(brick,181,64,198,64,179,83,175,83);
  r(135,37,62,28,near);r(145,38,42,26,mid);r(163,38,30,26,brick);
  r(183,38,12,26,sand);r(189,40,2,20,apricot);
  r(133,45,66,5,clay);r(133,46,66,1,apricot);
  r(130,64,71,4,near);r(130,64,71,1,night?sky:cream);
  r(131,34,69,4,near);r(131,34,70,1,cream);
  for(let x=134;x<199;x+=8)r(x,26,1,9,near);
  r(134,26,65,1,mid);r(158,17,2,16,near);line(157,19,149,28,mid);
  r(134,33,1,94,near);r(140,34,1,84,near);
  for(let y=34;y<115;y+=5)r(133,y,9,1,y>66&&y<80?apricot:near);
  r(163,57,18,3,far);r(163,55,16,1,near);
  // 窗外的老式住宅，凉席、花盆和晾晒的篮球衣。
  r(402,30,78,116,near);r(431,33,49,111,far);r(402,29,78,4,shade);r(404,27,76,2,brick);
  for(let y of [39,75,111]){
   for(let x of [405,435,461]){
    r(x,y,14,22,plum);r(x+2,y+2,10,15,night&&rand(5)<4?cream:mid);
    r(x+6,y+2,1,16,plum);r(x+1,y+6,11,1,plum)
   }
   r(422,y+16,58,8,brick);r(423,y+17,56,2,near);r(451,y+20,17,4,near);
   for(let x=425;x<478;x+=8)r(x,y+12,1,6,near);
   r(424,y+11,56,1,near);
   r(438,y+6,7,13,j===1?apricot:sky);r(443,y+8,2,9,teal);
   r(457,y+7,8,9,rust);r(459,y+7,3,4,cream);
   for(let i=0;i<8;i++)oval(459+rand(9),y+2+rand(5),3,3,pick([moss,b,a]))
  }
  // 两排杨树和斑驳的矮围墙。
  for(let x=-11;x<500;x+=11){
   const y=104+rand(24);
   for(let u=0;u<10;u++)oval(x+rand(20),y+rand(20),6+rand(8),7+rand(12),pick([near,near,a]));
   for(let u=0;u<33;u++)r(x+rand(22),y-9+rand(31),rand(6)+1,rand(4)+1,pick([b,near,a,d]))
  }
  r(0,129,480,40,fence);r(0,155,480,14,near);r(0,126,480,3,mid);r(0,126,480,1,sand);
  for(let i=0;i<510;i++){
   const y=130+rand(34);
   r(rand(480),y,rand(7)+1,rand(2)+1,pick(['#32225732','#fffdc027','#27164416']))
  }
  for(let x=22;x<480;x+=72){
   r(x,124,9,45,mid);r(x,125,3,42,near);r(x+6,126,2,42,fence);r(x-1,122,11,4,far);r(x-1,122,11,1,cream)
  }
  panel(190,132,55,24,teal,sand,near);label('西堤',217,144,15,cream);
  for(let x=249;x<262;x+=3)line(x,148,x+13,137,cream);
  const pole=(x,width)=>{
   r(x,42,width,121,plum);r(x+1,42,1,121,mid);r(x+width-1,42,1,121,brick);r(x-4,58,13,2,shade)
  };
  pole(306,5);pole(75,4);
  for(const y of [42,47]){
   let a=-1,u=y-13;
   for(let x=1;x<488;x+=4){
    const t=(x-75)/233,h=y+round(34*t*(1-t));
    line(a,u,x,h,near);u=h;a=x
   }
  }
  for(let x of [75,306]){
   panel(x-13,34,31,11,near,mid,ink);
   for(let i=0;i<4;i++)r(x-11+i*7,36,6,6,sunny?fence:cream);
   if(!sunny)glow(x+2,39,35,night?'#fff3b8b8':'#ffefb25f')
  }
  // 浮土、白线、树影，球场南边还留着半只七巧板猫。
  r(0,166,480,104,grad(166,104,sunny?'#d6ab76':dusk?'#db805e':'#806988',brick,shade));
  for(let x=-280;x<700;x+=102)line(193+(x-192)*.43,167,x,270,plum+'47');
  for(let y of [172,186,207,238])r(0,y,480,1,plum+'51');
  for(let i=0;i<1760;i++)r(rand(480),166+rand(105),1+rand(4),1,pick(['#fff2c735','#3c254739','#43194a1c']));
  path(cream,13,218,81,180,422,180,479,210);r(0,226,480,2,cream);
  for(let y=193;y<274;y+=5)r(233,y,4,3,cream);
  for(let x=8;x<142;x+=5){
   const y=213+rand(38);
   r(x,y,rand(4)+1,1,plum+'73')
  }
  path('#fbfff898',136,264,161,235,190,260,159,260,167,245,172,260);
  path('#fbfff898',162,235,157,229,166,231,177,227,174,239,162,235);
  path('#fbfff898',186,259,193,249,209,248,201,255,191,255);
  if(sunny){
   poly('#25245344',0,164,94,165,305,270,0,270);
   poly('#29245729',107,167,119,167,318,270,300,270)
  }else if(dusk){
   poly('#95295646',305,164,480,162,480,270,147,270);
   poly('#ffce7254',65,167,137,167,182,270,0,270)
  }else{
   for(let x of [75,306])poly('#ffda8721',x-8,44,x+11,44,x+112,224,x-110,224)
  }
  // 球场出口、板凳、玻璃汽水瓶和旅行袋。
  panel(404,106,52,63,near,brick,plum);panel(409,112,40,57,shade,mid,ink);
  r(412,115,35,32,night?far:brick);r(426,114,2,32,near);r(412,130,35,2,near);
  r(413,117,11,10,fence);r(426,150,3,5,sand);
  panel(418,104,23,11,teal,cream,plum);label('出口',429,110,9,cream);
  poly('#321f525c',407,171,455,171,406,191,380,188);
  for(let x of [6,40,195]){
   poly('#25153c47',x,188,x+33,188,x+7,197,x-24,197);
   r(x+4,175,4,14,plum);r(x+26,175,4,14,plum);
   r(x+3,183,6,7,moss);r(x+25,183,6,7,leaf);r(x+3,184,6,2,mint);r(x+26,184,5,1,cream);
   panel(x,171,33,6,brick,cream,rust);
   if(x===40){r(x+3,158,22,13,ink);r(x+4,160,20,6,teal);r(x+11,162,6,3,sand);path(ink,x+8,158,x+8,154,x+16,154,x+16,158)}
  }
  for(let x of [244,252]){
   r(x,156,4,8,mint);r(x,156,4,3,teal);panel(x-2,161,8,15,leaf,sky,teal);r(x-1,166,6,5,cream);r(x,168,4,1,red)
  }
  // 树冠只围住边角，给毽子的飞行弧线让位。
  const limb=(x,y,X,Y,w)=>{
   line(x,y,X,Y,ink,w);line(x+w*.24,y,X+w*.24,Y,plum,round(w*.72));line(x+w*.77,y,X+w*.77,Y,clay,max(1,round(w*.14)))
  };
  limb(17,151,28,59,16);limb(31,79,3,0,10);limb(31,58,89,25,8);
  limb(77,33,80,1,5);limb(63,47,112,38,3);limb(38,62,43,15,4);
  limb(466,156,448,54,16);limb(455,81,414,37,9);limb(455,68,474,1,10);limb(435,52,388,40,5);limb(409,44,389,2,5);
  for(let j=0;j<2;j++){
   for(let i=0;i<52;i++){
    const dx=rand(154),x=j?480-dx:dx,y=rand(75)-15-dx*.34;
    const shade=pick([near,moss,a,a]);
    oval(x,y,9+rand(16),8+rand(12),shade);
    for(let z=0;z<35;z++){
     const u=rand(43)-21,v=rand(24)-10;
     r(x+u,y+v,3+rand(6),rand(4)+1,v<0?pick([shade,a,b,d]):pick([near,a,b]))
    }
   }
  }
  for(let n=0;n<28;n++){
   const x=n%2?rand(101):480-rand(113),y=9+rand(52)-min(x,480-x)*.18;
   line(x,y-8,x,y,plum);oval(x,y,5,5,clay);oval(x+1,y-1,4,4,apricot);
   r(x,y-3,3,2,sand);r(x-2,y-6,6,2,moss)
  }
  for(let z=0;z<120;z++){
   const x=rand(480),y=173+rand(98);
   if(x>82&&x<416&&rand(5))continue;
   const col=pick([a,b,moss,brick,sand]);
   r(x,y,3+rand(5),2,col);r(x+1,y+2,5,1,'#37254591');p(x-1,y-1,col)
  }
  if(dusk)glow(196,92,153,'#ffad6438');
  if(night)r(0,0,480,270,'#18144d22');
  backgrounds[j]=canvas;return canvas
 }
 function wind(g,t,j){
  const {r,p,oval}=g;
  for(let i=0;i<6;i++){
   const y=(i*36+t*24)%180+34,x=(i%2?417:42)+(sin(t*1.7+i)*19+12*sin(y*.07));
   const w=round(2.5*abs(cos(t*2.4+i)));
   oval(round(x),round(y),w,1,j===2?mint:i%2?apricot:sand);p(x+w+1,y-1,cream)
  }
 }
 const yard={grand:105,kid:352,hits:[299,405],pass:156,feet:216,under:178};
 function shoe(g,x,y,d,old,up){
  const {r,line,poly,p}=g,base=old?teal:red,shine=old?mint:apricot,sole=up?2:0;
  g.c.save();g.c.translate(round(x),round(y));g.c.scale(d,1);
  poly(ink,-6,-8,3,-8,9,-6,14,-6-sole,16,-4-sole,16,1-sole,9,3-sole,-6,3);
  poly(base,-4,-7,3,-7,9,-5,13,-5-sole,14,-2-sole,7,-1,-4,0);
  line(-4,0,13,-sole,cream,2);line(0,-3,8,-3,shine);
  r(1,-6,3,2,chalk);r(5,-5,2,3,chalk);r(-5,-4,2,3,shine);p(14,-3-sole,cream);g.c.restore()
 }
 // 两节腿用髋、踝定膝盖，鞋带随脚尖抬起。
 function leg(g,hip,foot,d,old,up,j){
  const {line,oval,p}=g;
  const [x,y]=hip,[u,v]=foot,dx=u-x,dy=v-y,t=max(1,Math.hypot(dx,dy));
  const bend=min(13,sqrt(max(0,(old?23:21+j)**2-t*t*.25)));
  const k=round((x+u)/2+dy/t*bend*d),b=round((y+v)/2-dx/t*bend*d);
  const cloth=old?'#393450':j===2?teal:blue,trim=old?'#565072':j===2?mint:sky;
  const sock=old||j===2?.76:.32;
  for(let pass=0;pass<2;pass++){
   const shade=pass?cloth:ink,w=pass?8:12;
   line(x-w/2,y-w/2,k-w/2,b-w/2,shade,w);oval(k,b,w/2,w/2,shade);
   line(k-w/2,b-w/2,u-w/2,v-w/2,shade,w);
   if(pass){
    line(x+d*3,y,k+d*3,b,trim,2);
    line(k+d*3,b,u+d*3,v,trim);
    const a=round(k+(u-k)*sock),e=round(b+(v-b)*sock);
    line(a-3,e-3,u-3,v-3,chalk,7);
    if(!old&&j!==2){line(a-2,e-2,a+3,e-1,red,2);p(a+1,e-1,cream)}
   }
  }
  shoe(g,u,v,d,old,up)
 }
 const mix=(x,u,q)=>round(x+(u-x)*q);
 function turn(g,old,j,t,k,pose,smile){
  const {r,p,line,path,poly,oval}=g;
  const d=old?1:-1,dir=pose||d,hair=old?'#665270':ink;
  const cloth=old?'#962e4b':j===2?'#407d79':'#258593',hi=old?'#d75455':j===2?'#a7d196':sky;
  const w=old?18:j===0?14:16;
  const home=old?yard.grand:yard.kid,foot=yard.feet;
  const beat=round(1.1*sin(t*3+(old?1:3)));
  const x=home+round(dir*(6*k)),hip=foot-(old?43:40+j*2)+round(k*4)+beat;
  const y=hip-(old?32:27+j*2),h=x-round(dir*k*10),lift=round(k*3);
  const hx=h+2*d,hy=y-(old?16:15)+lift;
  const step=(side)=>{
   const q=side===dir?k:0;
   const target=old?yard.pass:yard.hits[dir<0?0:1];
   const ux=mix(home+side*13,target-10*side,q);
   const uy=mix(foot,yard.under+6,q)-round(sin(q*PI)*9);
   leg(g,[x+side*6,hip],[ux,uy],side,old,q>.45,j)
  };
  const arm=(side,front)=>{
   const start=h+side*(w-4),ax=start+side*(6+round(8*k)),ay=y+16-round(k*9)+(front?0:2);
   const u=ax+side*(4+round(10*k)),v=ay+7-round(k*16)-(side===d?6:0);
   for(let i=0;i<2;i++){
    const wide=i?6:10,b=i?cream:ink;
    line(start-wide/2,y+3-wide/2,ax-wide/2,ay-wide/2,b,wide);
    line(ax-wide/2,ay-wide/2,u-wide/2,v-wide/2,i?old?cream:skin:ink,wide)
   }
   oval(u,v,5,5,ink);oval(u+1,v,4,4,skin);r(u+1,v-2,2,2,cream);
   if(!old){line(start-3,y,ax-4*side-3,ay-6,hi,7);line(start+side*3,y,ax,ay-6,chalk,2)}
   else{line(u-2,v-4,u+2,v-4,'#d4986b');r(ax-2,ay-3,5,1,skin)}
  };
  step(-dir);step(dir);arm(-d,false);
  poly(ink,x-w,hip+3,h-w+1,y+1,h-6,y-6,h+7,y-6,h+w-1,y,h+w,y+10,x+w,hip+4,x+3,hip+6);
  poly(cloth,x-w+3,hip,h-w+3,y+3,h-6,y-4,h+6,y-4,h+w-3,y+2,x+w-3,hip+1,x+4,hip+3);
  line(h-w+5,y+4,x-w+5,hip-1,hi,2);
  line(h+w-5,y+4,x+w-5,hip-1,old?clay:teal,3);
  line(x-w+3,hip-3,x+w-4,hip-2,hi,2);
  poly(cream,h-7,y-3,h+6,y-3,h+2*d,y+8);poly(skin,h-5,y-5,h+4,y-5,h+d,y+3);
  if(old){
   for(let b=-8;b<10;b+=7)for(let a=0;a<3;a++){
    const l=mix(h,x,.45+a*.22)+b,v=y+11+a*5;
    path(hi,l-1,v,l+2,v+2,l+5,v);p(l+3,v+3,apricot)
   }
  }else if(j===2){
   r(h-2,y+12,11,7,sand);r(h,y+13,8,2,clay);r(h+2,y+15,5,3,cream);
   r(x-12,hip-4,25,3,ink)
  }else{
   poly(rose,h-8,y-2,h+7,y-2,h-2,y+6,h+3,y+16,h-3,y+13);
   r(h+4,y+9,6,5,cream);line(h+5,y+10,h+5,y+12,red)
  }
  arm(d,true);
  // 外婆一只银发髻。女孩从双辫到扎起头发、穿上面包店围裙。
  g.c.save();g.c.translate(hx,hy);g.c.scale(d,1);
  if(old){
   oval(-15,-11,10,10,ink);oval(-14,-12,8,7,hair);
   line(-21,-14,-18,-18,'#bd97a5',2);line(-14,-19,-10,-14,cream);
   line(-20,-5,-12,-10,apricot,3)
  }else{
   const y=-8-round(9*k),xx=-22-round(5*k);
   line(-14,-11,xx,y,hair,6);oval(xx,y,6,8,hair);
   const n=j===2?5:3;
   for(let i=0;i<n;i++){
    oval(xx-1+round(i*(.3-k)),y+i*5,5-i%2,5,hair);
    r(xx-4+round(i*(.3-k)),y+i*5-2,3,2,violet)
   }
   r(xx-4,y+n*5-1,7,3,rose);oval(-16,-13,4,3,sand);
   if(!j){oval(10,7,6,10,ink);r(8,13,6,3,red)}
  }
  oval(-1,-1,18,18,ink);oval(3,3,15,14,ink);
  oval(5,5,12,11,skin);oval(2,5,13,11,skin);r(11,1,6,9,skin);
  poly('#f6985d',-10,8,-2,12,12,13,9,16,-2,15);
  oval(-6,-7,12,10,hair);oval(2,-10,13,9,hair);r(-16,-5,8,13,hair);
  oval(4,5,10,8,skin);r(6,-3,9,9,skin);
  if(old){
   for(let i=0;i<6;i++)line(-12+i*3,-11-i%3,-10+i*3,-4-i*2,'#baa2ae',2);
   oval(4,-9,11,7,'#af98a5');r(12,-9,3,3,cream);
   line(-11,1,1,2,'#262241',2);r(-7,0,6,4,skin);
   for(let a of [1,12]){
    r(a,0,9,8,ink);r(a+1,1,7,5,cream);r(a+1,1,4,2,chalk);
    r(a+4,3,2,3,ink)
   }
   r(9,2,4,2,ink);line(-5,8,-2,9,'#d67356');
   r(10,8,4,1,'#cc7256')
  }else{
   r(-11,-15,14,3,violet);r(-4,-13,10,2,plum);r(6,-13,3,1,violet);
   poly(hair,-9,-6,14,-9,16,-1,10,-5,9,0,3,-6,-1,1,-3,-4,-8,4);
   for(let a of [2,13]){
    if(smile||sin(t*2.7)>.993)path(ink,a,4,a+1,2,a+3,4);
    else{r(a,0,3,6,ink);p(a+1,0,chalk);p(a+2,1,blue)}
   }
   r(-3,6,6,2,'#f37560');r(13,7,3,1,'#f37560')
  }
  oval(-8,5,4,4,'#f59963');p(-9,5,cream);
  if(smile){r(4,9,8,3,ink);r(6,11,4,3,rose);r(5,9,6,1,chalk)}
  else r(7,11,4,1,rust);
  if(old)r(-9,8,3,3,sand);
  g.c.restore()
 }
 // 操场全景与值班员共用地面和像素尺度。接球、回放与照片仍用近景的骨架。
 function sideline(g,j,t,won){
  const {c,r,p,line,path,poly,oval}=g;
  const swing=round(1.4*sin(t*3)),braid=round(1.5*sin(t*2.2));
  for(const old of [true,false]){
   const x=old?110:350,h=old?0:2-j,beat=round(.7*sin(t*3+(old?0:2)));
   const cloth=old?'#962e4b':j===2?'#407d79':'#258593',trim=old?'#e86a55':j===2?'#a7d196':sky;
   c.save();c.translate(x,183);if(!old)c.scale(-1,1);
   oval(-3,1,19,3,'#28183369');oval(-2,1,12,2,'#221b3a80');
   // 支撑脚踩住底线，另一只脚托着毽子。抬脚时髋关节的位置不动。
   function leg(kx,ky,ax,ay,toe){
    for(const back of [true,false]){
     const width=back?8:4,off=width/2,color=back?ink:old?violet:teal;
     line((kx<0?-3:3)-off,-19-off+h,kx-off,ky-off,color,width);
     line(kx-off,ky-off,ax-off,ay-off,color,width)
    }
    line(ax,ay-2,kx+1,ky,old?'#725c87':mint);
    c.save();c.translate(ax,ay);if(toe<0)c.scale(-1,1);
    r(-4,-2,10,6,ink);r(4,0,5,4,ink);r(-3,-1,8,3,old?teal:red);
    r(-2,-3,5,2,cream);r(-2,0,3,1,sand);r(-3,2,11,1,chalk);r(4,1,3,1,apricot);
    c.restore()
   }
   leg(-7,-12,-10,-4,old?1:-1);
   if(old)leg(12,-25,21,-20+swing,1);else leg(8,-13+beat,9,-4,1);
   c.save();c.translate(old?-1:1,h+beat);
   for(const side of [-1,1]){
    const u=side*12,v=old?-29:-23,hand=side*(old?19:14),y=old?(side>0?-36:-31)+swing:-18;
    line(side*6-3,-34,u-3,v-3,ink,7);line(u-3,v-3,hand-3,y-3,ink,7);
    line(side*6-2,-33,u-2,v-2,old?cream:trim,5);
    line(u-2,v-2,hand-2,y-2,old?cream:skin,5);
    oval(hand,y,3,3,ink);oval(hand,y-1,2,2,skin);p(hand+1,y-2,chalk)
   }
   poly(ink,-10,-33,-3,-36,6,-36,10,-33,11,-15,-10,-15);
   r(-8,-32,17,15,cloth);r(-8,-33,15,3,cloth);r(-7,-31,2,12,trim);r(-7,-19,15,1,trim);
   poly(cream,-4,-33,6,-33,1,-28);
   if(old){
    for(const y of [-27,-23])for(const xx of [-4,0,4]){
     path(trim,xx,y,xx+1,y+1,xx+3,y);p(xx+1,y+2,sand)
    }
   }else if(j===2){
    r(-3,-27,8,5,sand);r(0,-26,4,1,clay);r(-2,-24,4,1,chalk);r(-8,-18,17,2,ink)
   }else{
    poly(rose,-5,-32,1,-29,7,-33,1,-26,4,-22,0,-23);r(4,-26,3,3,cream)
   }
   c.translate(old?-2:1,-44);
   if(old){
    oval(-9,-7,6,6,ink);oval(-9,-7,5,5,'#736080');
    r(-12,-10,5,2,'#b99ee2');r(-14,-5,6,2,sand)
   }else{
    const n=j===2?4:3;
    for(let k=0;k<n;k++){
     oval(-12-k%2+braid,-4+4*k,4-k%2,5,ink);r(-14+braid,-6+4*k,2,2,violet)
    }
    r(-15+braid,n*4-5,5,2,rose);
    if(j===0){oval(7,7,4,7,ink);r(5,11,6,2,rose)}
   }
   oval(0,-1,12,12,ink);oval(3,3,10,9,ink);
   oval(3,3,9,8,skin);r(8,0,4,6,skin);
   oval(2,-6,10,5,old?'#ab96b3':ink);oval(-6,-3,5,7,old?'#80688a':ink);
   oval(-5,4,2,3,'#f99862');p(-6,3,chalk);
   if(old){
    r(-4,-10,8,2,'#eed8c2');r(5,-9,5,2,cream);r(-7,0,10,1,ink);
    for(const a of [0,8]){
     r(a,0,7,6,ink);r(a+1,1,5,4,cream);r(a+1,1,3,1,chalk);r(a+3,2,2,3,ink)
    }
    r(6,1,3,2,ink);r(-6,6,2,2,sand);r(-1,6,3,1,rose)
   }else{
    r(-8,-9,9,2,violet);r(-3,-7,6,1,plum);r(-12,-7,4,3,sand);
    poly(ink,-5,-4,11,-5,12,0,8,-2,7,0,4,-3,1,1,0,-2,-4,3);
    for(const a of [1,9]){
     if(won||sin(t*2.7)>.993)path(ink,a-1,4,a,3,a+2,4);
     else{r(a,1,2,4,ink);p(a,1,chalk)}
    }
    r(-2,5,4,2,rose)
   }
   if(won){r(4,7,5,2,ink);r(5,8,3,2,rose)}else r(5,8,3,1,rust);
   c.restore();c.restore();c.restore()
  }
  // 小尺寸单独点羽毛，细线不会在缩小时被吃掉。
  c.save();c.translate(136,160+swing);
  for(const i of [-1,1,0]){
   const h=i?-10:-13;
   line(-2,-5,5*i-2,h,ink,5);line(-1,-4,5*i-1,h+1,i?[cream,mint,sky][j]:red,3);
   line(0,-4,5*i,h+2,chalk)
  }
  r(-5,-5,11,6,ink);r(-4,-4,9,2,sand);r(-2,-1,6,1,cream);c.restore()
 }
 function players(g,j,t,liftL=0,liftR=0,side=-1,grin=false){
  for(const x of [yard.grand,yard.kid]){
   g.oval(x-6,218,40,6,'#27193459');g.oval(x,219,26,4,'#27193488')
  }
  turn(g,true,j,t,liftL,1,grin);turn(g,false,j,t,liftR,side,grin)
 }
 const sweep=(t,a,b)=>max(0,min(1,(t-a)/(b-a)));
 const flight=(from,to,q,h=120)=>{
  // 离脚时最快，受阻后往下落。小铁片总比羽毛先转向。
  const x=from+(to-from)*(q*(1.33-.33*q)),y=yard.under-4*h*q*(1-q);
  const angle=-(to>from?1:-1)*(.23+sweep(q,1,0)*.74)*PI+sweep(q,.84,1)*(to>from?1:-1)*.47;
  return [x,y,angle]
 };
 function bird(g,x,y,angle=0,tint=0,size=1){
  const {r,p,line,oval,poly}=g,c=g.c;
  c.save();c.translate(round(x),round(y));c.scale(size,size);
  // 白羽、染色鸡毛与垫圈。羽毛只绕底座旋转。
  const pt=(u,v)=>[round(u*cos(angle)-v*sin(angle)),round(u*sin(angle)+v*cos(angle))];
  const tri=(s,...coords)=>poly(s,...coords.flatMap(pair=>pt(...pair)));
  oval(0,-1,9,6,'#3e163b44');
  const highlight=[cream,mint,sky][tint];
  for(const i of [-1,1,0]){
   const w=i===0?0:7*i,a=i===0?23:18;
   tri(ink,[-2,-2],[w-5,5-a],[w-2,-a],[w+2,-a],[w+5,5-a],[2,-1]);
   tri(i===0?rose:highlight,[-1,-3],[w-4,5-a],[w-2,1-a],[w+2,1-a],[w+3,5-a],[1,-4]);
   line(...pt(0,-4),...pt(w,2-a),chalk);
   line(...pt(w-2,6-a),...pt(w+1,4-a),i===0?cream:apricot)
  }
  line(...pt(0,-8),...pt(0,-2),plum,3);
  oval(0,-2,8,4,ink);oval(0,-3,6,2,sand);r(-6,-1,12,1,clay);
  r(-5,-4,10,1,chalk);p(-5,0,sand);c.restore()
 }
 function crescent(g,x,y,hot,dir,t,press){
  const {oval,r,line,poly}=g;
  const bright=press?mint:cream,border=hot?bright:'#efd3af',color=hot?(press?teal:rust):'#54334c';
  oval(x,y+2,29,10,ink);oval(x,y,30,10,border);oval(x,y-2,27,8,color);
  oval(x+dir*4,y-4,23,6,hot?press?'#1e625f':red:plum);
  if(hot){
   const k=y+18+round(sin(t*7));
   r(x-23,k-4,47,12,ink);r(x-21,k-3,43,9,color);
   r(x-9,k,19,3,chalk);
   for(let p=0;p<5;p++)r(x+dir*(6+p)-(dir>0?0:1),k-3+p,2,9-p*2,chalk);
   line(x+dir*12,k+1,x+dir*15,k+1,bright);
   for(const d of [-1,1]){line(x+d*30,y-6,x+d*34,y-10,border,2);r(x+d*34-1,y,4,2,border)}
  }
 }
 function match(c,v){
  const {j,side,t,phase,u,live,choice,streak=0}=v,g=W.ink(c,65),{r,p,oval,line,label,panel}=g;
  c.imageSmoothingEnabled=false;c.drawImage(backdrop(j),0,0);wind(g,t,j);
  const target=yard.hits[side],aim=side===0?-1:1,forward=phase==='serve',back=phase==='back',halt=phase==='hold',miss=phase==='miss';
  const out=forward||halt||miss,q=halt?1:u;
  const playerReady=choice>=0&&forward,stand=phase==='ready';
  const high=live?104+(streak*17)%34:[106,119,128][j];
  const shot=back?flight(target,yard.pass,q,115):flight(yard.pass,target,q,high);
  let [x,y,angle]=shot;
  if(stand){x=yard.pass;y=yard.under-1;angle=.18}
  if(miss){x=target+aim*8*sin(PI*q);y=yard.under+round(33*q-33*sin(q*PI));angle=aim*q*1.1}
  if(!live||!stand)for(let i=0;i<2;i++)crescent(g,yard.hits[i],210,out&&i===side,i?1:-1,t,choice===i);
  if(forward||back){
   const a=back?target:yard.pass,b=back?yard.pass:target;
   for(let i=1;i<9;i++){
    const q2=q-.025*i;if(q2<=0)break;
    const [x0,y0]=flight(a,b,q2,back?115:high);
    oval(round(x0),round(y0),i>5?1:2,i>3?1:2,i>4?'#fff4a690':'#fff4aa')
   }
  }
  const toss=stand?1:forward?sweep(q,.27,0):back?sweep(q,.73,1):0;
  const kick=back?sweep(q,.34,0):halt?.23:playerReady?.28*sweep(q,.35,.95):0;
  players(g,j,t,toss,kick,playerReady?(choice===0?-1:1):aim,back&&q<.53);
  if(halt){y-=4;angle=aim*-.2}
  const w=round(6+sweep(y,58,180)*5);
  oval(round(x),212,w,3,'#22183c81');
  bird(g,x,y,angle,j);
  if((forward||back)&&q<.19){
   const x0=forward?yard.pass:target;
   for(let i=0;i<7;i++){
    const a=i*.91,d=11+q*85;
    r(x0+d*cos(a),yard.under+d*sin(a),3,3,i%2?cream:mint)
   }
  }
  if(!live){
   panel(8,8,74,24,ink,apricot,plum);
   label(['2010','2014','2023'][j],45,20,14,cream);
   for(let i=0;i<3;i++){
    const x=401+25*i;
    oval(x,20,11,11,ink);oval(x,20,9,9,i<j+(back?1:0)?mint:plum);
    if(i<j+(back?1:0)){line(x-4,19,x-1,23,ink,2);line(x-1,23,x+5,16,ink,2)}
    else label(''+(i+1),x,21,13,i===j?sand:chalk)
   }
  }else{
   panel(8,8,92,26,ink,sky,plum);label('连踢 '+streak,54,21,15,cream)
  }
  if(halt){
   const xx=target-4,yy=126;
   panel(xx-25,yy-15,50,28,ink,cream,plum);r(xx-13,yy-2,26,4,sand);
   for(let i=0;i<9;i++)r(xx+aim*(7+i),yy-8+i,3,17-i*2,chalk)
  }
 }
 const cache=[];
 function souvenir(n){
  if(cache[n])return cache[n];
  const out=W.paperCanvas(),c=out.getContext('2d'),g=W.ink(c,5302);
  const {r,p,line,oval,label,poly,rand,windowBox,panel}=g;
  const vintage=n===3,j=vintage?0:n;
  r(0,0,480,270,'#ffe5bb');r(6,6,468,237,ink);
  windowBox(10,10,460,227,()=>{
   c.drawImage(backdrop(j),0,0);
   if(!vintage){
    const k=j===1?1:0;
    players(g,j,2.2,.1,.98,k?1:-1,true);
    bird(g,yard.hits[k],169,-.7,j);
    for(let i=0;i<6;i++)line(yard.hits[k]+9+i*3,150+i*4,yard.hits[k]+12+i*4,140+i*4,cream)
   }else{
    // 旧底片。有人一手还攥着毽子，另一只手已经开始记数。
    c.save();c.translate(78,0);turn(g,true,0,3,.9,1,true);c.restore();
    c.save();c.translate(-75,-4);turn(g,false,0,5,.85,-1,true);c.restore();
    oval(200,218,46,4,'#2719344a');oval(262,218,39,4,'#2719344a');
    // 挡住镜头的红手指恰好竖成一个「一」。
    poly('#922843',-1,106,17,85,47,74,65,85,70,102,61,145,80,165,122,180,128,210,120,249,0,249);
    poly('#ef6f51',0,122,21,89,44,79,58,87,62,103,55,142,71,169,119,188,122,216,101,242,0,242);
    oval(36,105,14,21,'#ffb175');r(24,104,3,10,sand);
    line(52,176,88,164,clay,4);line(88,164,126,177,clay,4);oval(84,202,34,23,'#e36543');
    bird(g,381,170,.28,1,2);
    poly(plum,340,270,351,205,337,194,331,162,346,151,380,165,395,151,426,158,442,219,469,270);
    poly(skin,344,270,357,206,344,189,336,165,347,156,379,170,398,157,422,162,437,221,461,270);
    for(let i=0;i<3;i++){
     const x=372+i*16;oval(x,171-i*3,10,19,clay);oval(x+1,169-i*3,8,17,apricot);r(x-3,160-i*3,8,10,sand)
    }
    line(352,171,368,192,'#e08453',3);
    line(351,226,437,219,plum,6);line(352,227,438,220,teal,4);line(351,228,440,221,sky,2);
    oval(365,226,5,5,teal);oval(355,217,8,5,moss);oval(355,217,5,2,skin);
    oval(368,215,4,8,teal);oval(368,215,2,5,skin);line(363,228,350,236,moss,3);
    r(0,0,480,237,'#ff83343b');
    for(let i=0;i<3200;i++)p(rand(480),rand(237),i%2?'#ffffe22d':'#76301d1e');
    for(let x of [36,111,335,407])r(x,20+rand(87),1,12+rand(62),'#fffedf53')
   }
  });
  const heading=['2010 · 第一次碰到鞋帮','2014 · 右边的小月亮','2023 · 面包师下班以后','2010 · 谁先数了个一'][n];
  label(heading,21,256,14,plum,'left');label('西堤  /  '+(n+1),451,256,13,rust,'right');
  for(let i=0;i<19;i++)r(14+25*i,7,6,2,'#ffeedc');
  cache[n]=out;return out
 }
 W.courtArt={backdrop,wind,players,sideline,yard,bird,match,souvenir};
})();
