// 《他记得自己撑伞》纸样。每张纸片各自剪裁，和书页一起转动。
(()=>{
 'use strict';
 const W=window.QCWorld,{sin,cos,round,floor,min,max,PI}=Math;
 const dark='#251b35',ink='#32203e',violet='#544269',hair='#482939',wood='#935045',cedar='#643241',
       ochre='#dc8246',scarlet='#bf3840',rose='#f66a57',peach='#ffa579',skin='#ffcd92',
       paper='#fff1c8',cream='#fffada',sheet='#f6d591',gold='#ffc457',lemon='#ffe781',sky='#83c8d6',
       sea='#1e7781',mint='#8ce1c5',leaf='#42967a',deep='#184652',blue='#385b9b',azure='#4196bf',
       silver='#b1acc2',gray='#817a96',white='#ffffed';
 const colors={dark,ink,violet,hair,wood,cedar,ochre,scarlet,rose,peach,skin,paper,cream,sheet,gold,lemon,sky,sea,mint,leaf,deep,blue,azure,silver,gray,white};
 const memo=new Map();
 function paperCut(w,h,paint,seed=468){
  const a=W.paperCanvas(w,h);
  paint(W.ink(a.getContext('2d'),seed));
  return a
 }
 function keep(key,make){
  if(!memo.has(key))memo.set(key,make());
  return memo.get(key)
 }
 // 面孔各有自己的刘海。孩子剪掉一指长，镜子和玻璃门里同步变化。
 function head(g,x,y,who='boy',cut=false,smile=false,dir=0){
  const {r,oval,p,line,path}=g;
  const old=who==='gran',adult=who==='man',barber=who==='barber',kid=!(old||adult||barber);
  const base=old?silver:hair,shade=old?gray:cedar;
  const w=kid?16:15,h=kid?16:18,lip=y+(kid?9:10),f=x+dir*3;
  if(old){
   oval(x+11,y-17,10,9,ink);oval(x+11,y-18,8,7,gray);oval(x+11,y-20,6,3,cream);
   r(x+4,y-16,14,4,scarlet)
  }
  oval(x,y-4,w+3,h+4,dark);oval(x,y-5,w+2,h+2,base);
  for(let s of [-1,1]){
   const u=x+(w+1)*s;
   oval(u,y+4,4,5,ink);oval(u,y+4,3,4,peach);r(u-1,y+2,3,3,skin)
  }
  oval(x,y+2,w,h,ink);oval(x,y+1,w-1,h,peach);oval(x+1,y,w-2,h-1,skin);
  if(old){
   oval(x-6,y-13,10,6,silver);oval(x+7,y-15,10,7,silver);
   line(x+10,y-13,x+14,y-1,gray,3);line(x-4,y-18,x-13,y-7,cream,2);
   line(x+1,y-19,x+12,y-14,cream,2)
  }else if(kid){
   const m=cut?-8:-2;
   for(let j=-3;j<=3;j++){
    const u=x+j*4,top=m+(j%2?2:0)-(j===3||j===-3?3:0);
    r(u-2,y-13,5,top+14,dark);r(u-1,y-15,4,top+13,base);
    if(j%2===0)r(u,y-16,3,3,wood)
   }
   r(x-13,y-16,27,7,base);r(x-10,y-19,9,3,wood);r(x+4,y-21,5,2,wood);
   line(x-3,y-23,x+3,y-28,dark,3);line(x+3,y-28,x+9,y-26,dark,2)
  }else{
   for(let i=0;i<5;i++){
    const u=x-13+6*i,v=y-13+(i-1.5)**2;
    oval(u,v,5,5,base);r(u-3,v+1,4,1,dark)
   }
   r(x-10,y-18,8,2,wood);r(x-5,y-21,14,2,wood);
   if(barber){r(x-17,y-21,32,6,cream);r(x-12,y-19,22,2,sea)}
  }
  for(let i of [-1,1]){
   const u=f+7*i;
   if(!kid||cut)r(u-3,y-5,6,2,base);
   if(old||barber){
    oval(u,y+2,7,7,ink);oval(u,y+2,6,6,paper);
    r(f-1,y,3,2,ink);r(u-3,y-2,3,2,white)
   }
   if(smile)path(ink,u-3,y+3,u,y+1,u+3,y+3);
   else{oval(u,y+2,2,3,dark);p(u,y+1,white)}
   r(u-3,y+(old?9:6),6,2,old?'#f08e71':'#f58468')
  }
  if(smile){r(f-3,lip-1,7,4,cedar);r(f-2,lip-1,5,1,white);r(f-1,lip+1,4,1,rose)}
  else{r(f-2,lip,5,1,hair);r(f+2,lip-1,1,1,hair)}
  if(barber)for(let i of [-1,1])oval(f+4*i,lip-2,5,2,ink)
 }
 function coat(g,x,y,who='boy',dir=0,reach=0){
  const {r,oval,poly,line,p,panel}=g;
  const old=who==='gran',kid=who==='boy',haircut=who==='barber';
  const coat=old?scarlet:kid?azure:haircut?paper:sea;
  const trim=old?rose:kid?mint:haircut?gold:mint;
  const sh=old?cedar:kid?blue:haircut?wood:deep;
  const torso=kid?21:old?40:43,legs=kid?17:old?25:34,hem=y-legs,neck=hem-torso;
  for(let i of [-1,1]){
   const u=x+7*i;
   r(u-6,hem-4,12,legs+3,ink);r(u-4,hem+2,8,legs-5,violet);
   r(u-4,y-11,8,5,kid?cream:gray);
   panel(u-7+dir*3,y-7,15,8,old?wood:kid?gold:hair,old?peach:cream,cedar);
   r(u-7+dir*3,y-1,15,2,dark)
  }
  const w=old?23:kid?18:20;
  poly(ink,x-12,neck-4,x+12,neck-4,x+w,hem+3,x-w,hem+3);
  poly(sh,x-10,neck-3,x+11,neck-3,x+w-2,hem+1,x-w+2,hem+1);
  poly(coat,x-9,neck-2,x+9,neck-2,x+w-5,hem-3,x-w+3,hem-3);
  r(x-4,neck-7,9,8,peach);line(x+13,neck,x-10,neck+9,trim,3);
  line(x-10,neck,x+1,neck+6,cream,3);
  r(x+1,neck+8,2,torso-10,sh);
  for(let i=10;i<torso-1;i+=7)r(x+3,neck+i,2,2,gold);
  for(let i of [-1,1]){
   const a=x+i*13,b=neck+7,u=x+i*(reach===i?29:19),v=neck+(reach===i?3:kid?16:26);
   line(a-4,b-3,u-4,v-4,ink,10);line(a-3,b-2,u-3,v-4,coat,8);
   r(u-4,v-4,9,4,trim);
   oval(u,v+1,5,5,ink);oval(u,v+1,4,4,skin);
   if(old)for(let d=0;d<3;d++){r(a-1+i*d,neck+8+d*5,3,3,cream);p(a+i*d,neck+9+d*5,gold)}
  }
  if(old)for(let j=-1;j<=1;j++)for(let i=0;i<2;i++){
   const u=x+9*j,v=hem-10+i*6;
   r(u-2,v,5,1,paper);r(u,v-2,1,5,paper);p(u,v,rose)
  }
  return neck
 }
 function actor(g,x,y,who,dir,arm,smile=false,cut=false){
  const neck=coat(g,x,y,who,dir,arm);
  head(g,x,neck-(who==='boy'?16:17),who,cut,smile,dir)
 }
 const canopies=[[blue,azure,sky],[scarlet,rose,gold],[deep,leaf,mint]];
 function umbrella(g,x,y,w,n=0,side=1,len=74){
  const {r,path,line,oval,poly,p}=g;
  const [edge,a,b]=canopies[n];
  const h=round(w*.46),u=x+(w>68?4:2)*side;
  line(x-1,y-9,u-1,y+len-5,ink,4);line(x,y-8,u,y+len-4,ochre,2);
  path(ink,u-1,y+len-7,u,y+len-1,u+side*7,y+len,u+side*10,y+len-4);
  path(ink,u+1,y+len-7,u+1,y+len-3,u+side*7,y+len-2,u+side*9,y+len-5);
  for(let i=0;i<6;i++){
   let a0=-1+i/3,a1=a0+1/3;
   const base=y+h,u=x+w*a0,v=x+w*a1,m=(u+v)/2;
   const right=i>=3;
   const pt=f=>y+h*(1-Math.sqrt(1-f*f));
   poly(ink,u,base,u,pt(a0),m,pt((a0+a1)/2),v,pt(a1),v,base+2,m,base-3);
   poly(i%2?a:b,u+2,base-1,u+2,pt(a0)+1,m,pt((a0+a1)/2)+1,v-1,pt(a1)+1,v-1,base-1,m,base-5);
   line(x,y+1,x+(m-x)*.66,y+h*.3,edge);
   line(x+(m-x)*.66,y+h*.3,right?v:u,base-2,edge);
   r(u-1,base,3,3,ink);p(u,base+1,white)
  }
  const offset=round(w*.3);
  r(x-offset,y+5,offset-5,2,cream);r(x-3,y-5,7,6,ink);r(x-2,y-4,5,4,gold);
  if(n===1)for(let i=-2;i<=2;i++)oval(x+i*w/3.15,y+h-11,2,2,paper)
 }
 function boy(g,x,y,cut,smile){
  umbrella(g,x+26,y-111,48,0,1,82);actor(g,x,y,'boy',1,1,smile,cut)
 }
 function cat(g,x,y,t=0){
  const {r,oval,line,poly}=g;
  for(let i=0;i<20;i++){
   r(x+11+round(i*.8),y-8-round(7*sin(i*.3+t))-i,4,6,ink);
   r(x+12+round(i*.8),y-8-round(7*sin(i*.3+t))-i,2,4,cream)
  }
  oval(x,y-10,15,12,ink);oval(x,y-11,14,10,cream);
  for(let i of [-1,1]){
   poly(ink,x+i*11,y-20,x+i*10,y-35,x-2*i,y-24);
   poly(peach,x+i*9,y-19,x+i*9,y-31,x+i*4,y-26);
   r(x+i*7-4,y-4,8,4,white)
  }
  oval(x,y-18,12,10,ink);oval(x,y-18,11,9,white);
  for(let i of [-1,1])r(x+i*5-2,y-18,4,2,ink);
  r(x-2,y-15,4,2,rose)
 }
 // 三面小景共用的砖墙、招牌和对街的信箱。
 function blocks(g,w,h,night=false){
  const {r,p,oval,poly,panel,grad,rand,pick,line}=g;
  r(0,0,w,h,night?grad(0,h,violet,'#8768a0',peach):grad(0,h,azure,sky,paper));
  oval(w-61,30,21,21,night?lemon:cream);
  for(let i=0;i<23;i++){
   const u=rand(w),v=6+rand(38);
   if(night){r(u,v,2,2,paper);if(i%5===1){r(u-2,v,6,1,lemon);r(u,v-2,1,6,lemon)}}
   else{r(u,v,rand(45),1,paper+'be');r(u+6,v-1,rand(21),2,white+'87')}
  }
  for(let i=0;i<w+22;i+=22){
   const t=40+rand(45),col=pick([violet,night?wood:blue,night?cedar:sea])+'92';
   r(i,t,21,h-t,col);r(i+4,t-6,6,6,col);
   for(let j=1;j<15;j+=6)for(let y=t+5;y<h-10;y+=7)r(i+j+2,y,3,3,rand(5)?ink+'69':cream)
  }
  for(let j=0;j<6;j++){
   const u=j*71-5,v=h-59-rand(32);
   const wall=pick(night?[cedar,wood,violet,ink]:[peach,ochre,rose,sea]);
   panel(u,v,70,h-v,wall,cream,ink);
   r(u+44,v-14,12,15,hair);r(u+45,v-14,4,11,ochre);
   r(u-2,v-3,73,6,ink);r(u-1,v-4,72,2,paper);r(u+4,v+4,64,2,cedar);
   for(let i=0;i<4;i++){
    const a=u+4+16*i;
    panel(a,v+12,12,22,night?(i%2?gold:dark):(i%2?blue:sky),sheet,ink);
    r(a+5,v+13,2,19,wood);r(a,v+20,12,2,wood);
    r(a+2,v+37,9,28,ink);r(a+4,v+39,6,14,night?ochre:cream)
   }
   r(u-1,v+33,70,7,scarlet);
   for(let i=1;i<70;i+=10)r(u+i,v+33,5,6,cream)
  }
  for(let i=0;i<20;i++){
   const x=i*23,y=h*.24+16*sin(PI*i/20);
   line(x,y,x+23,h*.24+16*sin(PI*(i+1)/20),dark);
   if(i%2)continue;
   r(x,y,2,6,ink);
   poly(i%4?scarlet:ochre,x-4,y+4,x+5,y+4,x+4,y+14,x-3,y+14);
   r(x-2,y+5,5,8,i%4?rose:lemon);r(x-2,y+7,2,5,paper)
  }
  r(0,h-12,w,12,deep);r(0,h-11,w,2,mint);r(0,h-5,w,3,sea)
 }
 function shop(j){
  return keep('bg'+j,()=>paperCut(394,172,g=>{
   const {r,panel,label,poly,oval,pick,rand,line,grad}=g;
   blocks(g,394,172,j===3);
   if(j===0){
    for(let x=0;x<394;x+=12){
     if(x>=148&&x<=215)continue;
     r(x,0,12,172,x%24?ochre:peach);r(x+3,0,2,172,rose+'77');r(x+7,0,1,172,paper+'86')
    }
    for(let x of [144,182,214])panel(x,4,10,158,wood,paper,cedar);
    for(let y of [10,62,122,161])panel(143,y,84,7,wood,skin,cedar);
    for(let x=0;x<392;x+=19)r(x,119,18,51,cedar);
    r(0,119,394,8,wood);r(0,120,394,2,cream);
    panel(10,10,112,28,deep,paper,ink);label('北 门 理 发',65,24,15,lemon);
    for(let i of [18,35,51,76,93,114]){
     const h=9+rand(17);
     panel(i,78-h,11,h,pick([leaf,blue,rose,paper]),white,ink);r(i+3,73-h,6,5,cedar);r(i+2,80-h,7,4,cream)
    }
    panel(5,76,132,9,wood,paper,cedar);
    oval(180,26,14,14,ink);oval(180,26,12,12,paper);
    line(180,25,180,18,ink,2);line(180,25,187,29,ink,2)
   }else if(j===1){
    r(2,0,390,172,deep+'65');
    for(let x of [11,263]){
     panel(x,24,123,135,wood,paper,cedar);
     panel(x+5,29,113,125,deep,ochre,ink);
     for(let y=58;y<144;y+=12)r(x+11,y,101,1,sea);
     for(let i=0;i<3;i++){
      const u=x+21+32*i;
      panel(u,113-i*6,17,28+i*6,[scarlet,blue,ochre][i],cream,ink);
      r(u+6,108-i*6,6,7,paper);r(u+4,121-i*6,9,6,cream)
     }
    }
    label('蓝  纸',72,46,16,lemon);label('长  刘  海',324,46,16,lemon);
    for(let i=0;i<2;i++){
     const x=71+253*i;
     if(i===0){umbrella(g,x,69,39,0,1,38)}
     else{head(g,x,85,'boy',false)}
    }
   }else if(j===2){
    for(let x of [0,286]){
     panel(x,38,110,124,wood,sheet,dark);
     panel(x+7,46,96,110,blue,mint,ink);
     for(let i=0;i<2;i++){
      const u=x+12+i*44;panel(u,53,40,81,deep,sky,dark);
      poly(sky+'56',u,54,u+25,54,u+4,106,u,106);
      r(u,119,42,5,wood);r(u+22,50,3,75,hair)
     }
     panel(x+6,17,98,28,scarlet,lemon,hair);label(x?'收  信':'理  发',x+53,31,16,cream)
    }
    for(let j=0;j<82;j++){
     const x=rand(396),y=rand(164);line(x,y,x-3,y+8,cream+'aa')
    }
   }else{
    for(let y=105;y<171;y++){
     r(0,y,394,1,[deep,sea,blue][floor((y-105)/24)]);
     for(let j=0;j<3;j++)r(rand(394),y,rand(16),1,pick([mint,peach,deep,gray,sky]))
    }
    const x=76;
    r(x,54,5,63,dark);r(x-14,52,36,4,hair);
    for(let i of [0,5])poly(i?ink:dark,x-39+i,94-i,x+57-i,94-i,x+41,115,x-21,115);
    poly(paper,x-3,55,x-8,88,x-32,91);poly(gold,x+7,49,x+8,87,x+43,90);
    r(0,119,394,7,wood);r(0,119,394,2,paper);r(0,151,394,4,hair);
    for(let i=7;i<395;i+=37)panel(i,112,9,56,cedar,skin,dark)
   }
   for(let x of [0,388]){r(x,0,6,173,sheet);r(x+2,0,2,172,cream)}
   r(0,0,394,4,paper);r(0,168,394,4,sheet)
  }))
 }
 function barber(t,cut){
  return keep('bar'+t+cut,()=>paperCut(180,147,g=>{
   const {p,poly,r,panel,line,oval}=g;
   actor(g,37,142,'barber',1,1,cut);
   // 交叠的剪刀，中间留一枚黄铜铆钉。
   for(let i of [-1,1]){
    line(64,68+i*5,94,68-i*7,ink,3);line(64,68+i*5,94,68-i*7,sky);
    oval(63,68+i*6,5,5,dark);oval(63,68+i*6,4,4,cream);oval(63,68+i*6,2,2,violet)
   }
   oval(75,68,2,2,gold);
   panel(115,115,16,26,gray,cream,ink);oval(123,141,31,6,dark);r(99,138,49,4,gray);r(99,138,43,1,paper);
   panel(92,72,66,44,scarlet,peach,cedar);
   for(let y of [79,87,95])r(98,y,52,2,rose);
   panel(83,111,81,17,rose,peach,ink);
   for(let i=0;i<t;i++){
    const x=90+i%2*4,y=104-i*8;
    panel(x,y,65,9,paper,white,ochre);
    r(x+6,y+2,27,1,wood);r(x+18,y+5,33,1,cedar);r(x+45,y+2,11,2,scarlet)
   }
   const y=109-8*t;
   for(let i of [-1,1]){
    panel(119+10*i,y-7,11,17,blue,sky,ink);
    panel(116+10*i,y+4,16,8,gold,lemon,hair)
   }
   poly(ink,114,y-23,132,y-23,153,y+2,100,y+2);
   poly(azure,115,y-22,131,y-22,149,y,103,y);
   line(119,y-16,115,y-3,mint,2);line(130,y-14,134,y-2,sky,2);
   head(g,123,y-34,'boy',cut,cut,1);
   if(cut){
    r(121,y-17,5,3,gold);line(150,y-18,160,y-26,wood);
    for(let j=0;j<3;j++){r(160-j*7,133+j*4,5,2,hair);p(163-j*7,132+j*4,hair)}
   }
  }))
 }
 function mirror(t,cut){
  return keep('glass'+t+cut,()=>paperCut(166,152,g=>{
   const {r,panel,line,label,windowBox,poly}=g;
   panel(5,0,156,139,cedar,gold,dark);panel(10,5,146,128,ochre,paper,hair);
   panel(17,15,132,96,blue,cream,hair);r(22,20,122,86,deep);
   const y=101-t*8;
   windowBox(22,20,122,86,()=>{
    r(26,23,115,78,sea);r(37,25,74,80,sky);
    r(43,27,61,76,azure);r(49,28,53,73,deep);
    poly(cream+'47',27,24,45,24,27,75);
    poly(cream+'62',119,25,143,25,99,104,78,104);
    poly(sky,67,y+22,98,y+22,129,y+89,39,y+89);
    for(let i=0;i<124;i+=9)r(22+i,69,5,1,lemon);
    g.c.save();g.c.translate(83,y-1);g.c.scale(1.46,1.46);
    head(g,0,0,'boy',cut,cut,-1);g.c.restore()
   });
   for(let i of [1,-1]){
    const x=83+70*i;poly(dark,x,58,x,81,x-18*i,69);
    poly(t===4?mint:lemon,x-2*i,62,x-2*i,77,x-14*i,69)
   }
   panel(3,109,160,28,t===4?sea:ink,sheet,dark);
   label(cut?'耳朵出来了':t===4?'正 好':t<4?'再高一点':'太高啦',82,123,16,cream);
   for(let x of [21,137])panel(x,137,9,14,wood,sheet,ink)
  }))
 }
 function postbox(){
  return keep('mail',()=>paperCut(75,102,g=>{
   const {panel,r,oval,label}=g;
   panel(31,18,14,82,deep,mint,ink);panel(16,96,44,6,deep,mint,ink);
   oval(37,21,34,21,dark);oval(37,21,32,19,leaf);
   panel(2,16,71,63,leaf,mint,dark);
   panel(10,24,55,9,dark,sea,paper);r(14,27,46,4,hair);
   label('邮',38,55,19,cream);
   for(let x of [17,58]){r(x,71,3,3,gold);r(x,69,3,2,lemon)}
  }))
 }
 // 先把四张纸人画成一条，再把它卷起来。只取朝读者的一半弧面。
 function film(){
  return keep('reel',()=>paperCut(416,124,g=>{
   const {r,panel,poly,line,oval}=g;
   r(0,0,416,124,paper);
   for(let k=-3;k<8;k++){
    const x=k*104;
    poly(rose,x,0,x+27,0,x+133,124,x+106,124);
    poly(azure,x+51,0,x+78,0,x+184,124,x+157,124)
   }
   for(let k=0;k<4;k++){
    const u=k*104+52;
    panel(u-47,3,94,118,[wood,blue,sea,violet][k],white,cedar);
    for(let i=0;i<6;i++){r(u-37,18+i*18,74,1,paper+'46');r(u-1,17+i*18,3,3,gold)}
    g.c.save();g.c.translate(u,109);
    switch(k){
     case 0:
      g.c.scale(1.75,1.75);cat(g,-3,1);
      oval(-6,-44,7,7,dark);oval(-6,-45,6,6,lemon);line(-6,-38,-13,-15,cream);break;
     case 1:
      g.c.scale(.78,.78);boy(g,-17,0,false,false);break;
     case 2:
      g.c.scale(.78,.78);actor(g,1,3,'barber',0,0);r(-36,-45,75,6,wood);
      for(let i=0;i<12;i++)r(-34+i*6,-39,3,10,sheet);break;
     case 3:
      g.c.scale(.62,.62);
      umbrella(g,1,-145,67,1,-1,87);actor(g,27,2,'gran',-1,-1,true);break
    }
    g.c.restore()
   }
  }))
 }
 function lamp(t){
  const src=film(),N=src.width;
  return paperCut(156,172,g=>{
   const {r,c,oval,panel,poly}=g;
   const x=78,R=65,off=52+t*26;
   r(56,0,44,172,ink);
   for(let y of [11,161]){
    oval(x,y,74,10,ink);oval(x,y,72,8,ochre);oval(x,y,66,7,lemon);oval(x,y,62,4,cream)
   }
   panel(9,17,139,138,cedar,cream,dark);
   for(let i=-R;i<R;i++){
    const phase=Math.asin((i+.5)/R);
    const u=floor((off+phase*N/(PI*2)+N)%N);
    c.drawImage(src,u,0,1,124,x+i,24,1,124);
    const shade=1-cos(phase);
    if(shade>.07){
     c.globalAlpha=shade*.90;r(x+i,24,1,124,dark);c.globalAlpha=1
    }
   }
   for(let i of [-1,1]){
    const u=x+i*76;
    poly(dark,u,72,u-i*22,86,u,100);
    poly(t===4?mint:lemon,u-i*2,76,u-i*17,86,u-i*2,96);
    r(u-i*9,81,2,11,ochre)
   }
   for(let y of [14,147])panel(6,y,145,11,ochre,lemon,cedar);
   for(let i=15;i<141;i+=16)for(let y of [17,150]){
    r(i,y,4,4,cedar);r(i,y,3,2,paper)
   }
   r(30,26,8,117,white+'35');r(41,26,3,117,white+'67');r(113,25,5,119,white+'38')
  })
 }
 function pole(){
  return keep('pole',()=>paperCut(58,146,g=>{
   const {r,poly,oval,panel,windowBox}=g;
   panel(13,6,32,140,dark,cream,wood);
   oval(29,15,24,14,dark);oval(29,14,22,12,ochre);oval(29,10,19,8,lemon);
   oval(26,6,8,3,white);
   panel(3,14,52,124,paper,sheet,hair);
   windowBox(5,17,48,119,()=>{
    for(let i=-1;i<6;i++){
     const y=i*40;
     poly(rose,4,y+20,53,y,53,y+10,4,y+30);
     poly(blue,4,y+39,53,y+19,53,y+29,4,y+49)
    }
    r(7,17,7,119,wood+'76');r(15,17,4,119,white+'69');r(23,17,7,119,white+'a0');r(42,17,11,119,hair+'6e')
   });
   for(let y of [14,130])panel(1,y,56,11,ochre,lemon,ink)
  }))
 }
 function walk(home){
  return keep('walk'+home,()=>paperCut(189,151,g=>{
   if(home){
    umbrella(g,102,10,82,1,1,79);
    actor(g,134,147,'gran',-1,-1,false);
    actor(g,73,147,'boy',-1,0,true,true)
   }else boy(g,73,147,false,false)
  }))
 }
 function today(n,lean,wave=false){
  return keep('now'+n+':'+lean+wave,()=>paperCut(232,172,g=>{
   // 转轴落在手心，倾斜伞柄也能一直握住。
   const a=(lean-3)*.085;
   g.c.save();g.c.translate(116,93);g.c.rotate(a);
   const top=keep('top'+n,()=>paperCut(192,101,q=>umbrella(q,96,11,90,n,1,86)));
   g.c.drawImage(top,-101,-90);
   g.c.restore();
   actor(g,86,166,'man',1,1,wave);actor(g,147,166,'gran',-1,-1,true)
  }))
 }
 function landing(){
  return keep('landing',()=>paperCut(54,106,g=>{
   const {r,oval,panel,line,label}=g;
   panel(23,0,8,106,cedar,sheet,dark);panel(1,6,53,32,sea,paper,ink);
   label('芦桥',27,23,16,cream);
   line(30,54,47,54,ink,3);line(45,53,45,63,ink,2);
   oval(45,70,8,10,scarlet);oval(46,69,5,8,gold);r(45,80,2,8,scarlet)
  }))
 }
 W.popBookArt={colors,head,coat,actor,umbrella,boy,cat,shop,barber,mirror,postbox,film,lamp,pole,walk,today,landing,paperCut}
})();
