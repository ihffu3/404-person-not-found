// 南堤纳凉赛。远岸、江面、看台和近处跑道以不同速度向后退。
(()=>{
 'use strict';
 const W=window.QCWorld,R=W.runner,N=W.relayCourse,{sin,cos,abs,min,max,round,floor,PI}=Math;
 const {ink,deep,navy,grape,wine,red,clay,block,rust,hot,salmon,amber,gold,lemon,peach,rice,milk,paper,
  jade,teal,mint,leaf,sea,aqua,marine,ocean,pale,dusk,gray,wood}=R.colors;
 const days=[
  [marine,ocean,aqua,rice,milk,marine,sea,mint,teal,pale],
  ['#674985','#db6883',salmon,lemon,lemon,wood,grape,peach,grape,dusk],
  [ink,'#413d84','#8055a2','#fe9069',rice,navy,deep,ocean,ink,marine]
 ];
 const far=[],near=[];
 const buffer=(w,h,seed,draw)=>{
  const canvas=W.paperCanvas(w,h);draw(W.ink(canvas.getContext('2d'),seed));return canvas
 };
 function horizon(n){
  if(far[n])return far[n];
  const [sky,cloud,haze,light,sun,shade,building,splash,iron,mid]=days[n];
  return far[n]=buffer(976,171,3057,g=>{
   const {r,p,oval,line,poly,glow,panel,grad,pick,rand}=g;
   r(0,0,976,132,grad(0,128,sky,cloud,haze,light));
   const ux=[360,540,685][n],uy=[50,72,40][n];
   glow(ux,uy,101,light+'9c');oval(ux,uy,20,20,sun);oval(ux-2,uy-3,13,13,milk+'92');
   for(let j=0;j<96;j++){
    const x=rand(976),y=4+rand(67);
    if(n===2){
     r(x,y,1+rand(2),1+rand(2),paper);
     if(j%9===1){r(x-2,y,5,1,lemon);r(x,y-2,1,5,lemon)}
    }else{
     const w=rand(62)+6;
     r(x,y,w,1+rand(2),light+(j%2?'ad':'6e'));r(x+9,y-1,w*.45,1,light+'52')
    }
   }
   const ridge=(x,k)=>sin(x*.019+k)*8+cos(x*.049-k)*5+sin(x*.12)*1.8;
   for(let x=0;x<977;x++){
    const y=round(95+ridge(x,2));
    r(x,y,1,136-y,mid);r(x,105+ridge(x,0),1,21,shade)
   }
   for(let x=0;x<=974;){
    const width=10+rand(24),height=17+rand(45),y=130-height,col=pick([shade,building,iron]);
    r(x,y,width,height,col);r(x,y,width,2,haze);
    if(rand(3)){
     r(x+4,y-3,width/2,5,col);r(x+7,y-rand(16)-1,1,16,col)
    }
    for(let dx=3;dx<width-4;dx+=6)for(let j=6;j<height-4;j+=7){
     const bright=rand(4)<n+1;
     r(x+dx,y+j,3,4,bright?light:mid);
     if(bright)r(x+dx,y+j,3,1,paper)
    }
    x+=width+rand(5)
   }
   // 左岸的旧烟囱、拱桥、圆顶水塔。
   for(let k of [100,520,850]){
    for(let i of [0,1]){
     const x=k+20*i,y=54-10*i;
     r(x,y,9,80,iron);r(x+3,y,4,73,n===0?clay:wine);
     for(let z of [2,9,16])r(x,y+z,9,3,rice);
     r(x-1,y-2,11,3,ink)
    }
   }
   for(let x of [228,699]){
    for(let i of [-1,1]){
     line(x+8*i,61,x+15*i,125,ink,4);
     line(x+9*i,74,x-9*i,110,iron,2);
     line(x+14*i,60,x+17*i,124,mid)
    }
    panel(x-20,47,43,22,iron,light,ink);oval(x+1,48,21,5,shade);
    r(x-18,55,38,5,light);r(x-13,50,3,16,light+'8c');
    r(x+6,31,1,14,ink);p(x+6,30,hot)
   }
   r(0,121,976,52,grad(121,48,shade,mid,building,iron));
   for(let i=0;i<390;i++){
    const x=rand(976),y=rand(48)+124;
    r(x,y,2+rand(17),1,pick([splash,sun,mid,cloud])+'ad')
   }
   for(let i=0;i<37;i++)r(ux-19+rand(28),122+rand(48),rand(26),2,sun+'a2');
   for(let j=0;j<2;j++){
    const a=j*447+11;
    for(let i=0;i<390;i++){
     const x=a+i,y=113-39*sin(i*PI/390);
     r(x,y,1,5,iron);p(x,y,light);
     if(i%19===0)r(x,y+3,2,114-y,iron)
    }
    r(a,112,390,6,ink);r(a,112,390,1,rice);
    for(let u of [0,130,260,389])panel(a+u-5,117,11,24,building,mid,ink)
   }
   for(let i=0;i<17;i++){
    const x=67+rand(859),y=31+rand(41);
    line(x-4,y,x,y+3,ink);line(x,y+3,x+5,y+1,ink)
   }
  })
 }
 function spectators(n){
  if(near[n])return near[n];
  const [sky,cloud,haze,light,sun,shade,building,splash,iron,mid]=days[n];
  return near[n]=buffer(1008,183,12097,g=>{
   const {r,oval,p,poly,line,label,panel,pick,rand,glow}=g;
   for(let k=0;k<4;k++){
    const a=k*252;
    // 留出缺口，能从看台间看到江水。
    if(k===0||k===3){
     panel(a+5,63,5,119,iron,haze,ink);
     for(let i=0;i<3;i++){
      panel(a-6+11*i,49,11,17,mid,rice,ink);
      r(a-4+11*i,52,7,11,n?lemon:aqua)
     }
     if(n)glow(a+9,57,48,'#fff49b97')
    }
    if(k===1){
     for(let i=0;i<7;i++){
      const x=a+rand(215),y=123+rand(19);
      poly(iron,x,y,x+8,y-12,x+19,y-15,x+27,y-18,x+39,y+4,x,y+11);
      for(let j=0;j<60;j++)r(x+rand(45)-5,y-rand(16)-5,3,3,pick([teal,jade,building,ink]))
     }
     continue
    }
    for(let i=0;i<4;i++){
     const x=a+i*64+9,y=104+4*sin(i*.73);
     panel(x,74,4,92,clay,rice,ink);
     poly(ink,x,79,x+37,85,x,96);poly([hot,gold,ocean,leaf][(i+k)%4],x+1,80,x+32,85,x+1,94)
    }
    panel(a+8,126,239,46,ink,gray,deep);
    for(let i=0;i<23;i++){
     const x=a+14+(i%11)*21+rand(4),y=116+floor(i/11)*18+rand(8);
     const text=pick([milk,gold,salmon,aqua,hot,mint]);
     const skin=pick([peach,rice,salmon]);
     oval(x,y-5,8,8,ink);r(x-6,y-7,12,9,skin);r(x-7,y-11,14,4,iron);
     p(x-3,y-4,ink);p(x+2,y-4,ink);r(x-1,y-1,3,1,red);
     r(x-7,y+3,14,14,text);r(x-6,y+5,2,9,ink+'65');
     for(let s of [-1,1])if(rand(3)===0){
      line(x+6*s,y+3,x+10*s,y-6,skin,3);oval(x+10*s,y-9,3,3,skin)
     }
     if(i%3===0){r(x-8,y-10,17,3,text);r(x-4,y-13,8,3,text)}
    }
    r(a+8,145,238,23,red);r(a+8,145,238,1,lemon);
    for(let i=0;i<3;i++)label(['铜 哨 队','17','再 跑 一 棒'][i],a+48+72*i,156,13,paper);
    for(let i=0;i<9;i++)r(a+15+i*28,164,5,1,gold)
   }
   r(0,168,1008,12,building);r(0,163,1008,4,ink);r(0,164,1008,1,splash);
   for(let i=0;i<28;i++){r(36*i,154,3,27,iron);r(36*i,154,1,27,rice)}
   r(0,176,1008,5,teal);r(0,176,1008,2,mint)
  })
 }
 function backdrop(c,n,scroll){
  const g=W.ink(c,484),{r,p,oval,line,poly,panel,label,grad}=g;
  c.drawImage(horizon(n),-round((scroll*.084)%485),0);
  const v=round(scroll*.41)%1008;
  const stands=spectators(n);
  c.drawImage(stands,-v,0);
  if(v>528)c.drawImage(stands,1008-v,0);
  r(0,55,480,125,grad(55,125,'#30214300','#30214322','#20183254','#1018337e'));
  r(0,181,480,89,grad(181,90,wood,rust,block,rust,clay));
  for(let y of [181,191,233,260]){
   r(0,y,480,3,milk);r(0,y+3,480,1,wood)
  }
  for(let i=0;i<220;i++){
   const x=((g.rand(480)-round(scroll))%480+480)%480;
   r(x,181+g.rand(82),g.rand(5)+1,1,i%2?salmon+'79':wine+'76')
  }
  for(let i=0;i<8;i++){
   const x=i*84-94-round(scroll)%84;
   line(x+10,194,x+5,199,rice,2);line(x-15,224,x-20,230,rice,2);
   line(x+1,239,x-9,249,paper,2)
  }
 }
 const rider=112,ground=218;
 function obstacle(g,i,x,op){
  const {r,oval,panel,poly,label,line,p,glow}=g;
  const j=N.leg(i),type=N.course[i],event=op.trace[i],review=event==null?null:N.hit(i,event);
  const z=x-rider,crash=z<0&&review&&!review.ok;
  const y=ground;
  if(type==='U'){
   oval(x+4,y,25,4,wine+'96');
   const top=crash?y-10:y-30;
   panel(x-17,top+3,35,y-top-2,crash?wood:red,salmon,ink);
   panel(x-19,top,40,9,hot,lemon,wine);
   for(let u=-14;u<=8;u+=11)line(x+u,top+6,x+u+5,top+2,rice,2);
   if(!crash){
    r(x-13,top+12,25,13,paper);
    poly(wine,x-9,top+19,x,top+13,x+10,top+19,x+3,top+19,x+3,top+24,x-3,top+24,x-3,top+19)
   }else r(x+23,top+5,6,3,amber)
  }else if(type==='D'){
   const low=y-55-(crash?31:0);
   for(let u=-58;u<=58;u+=4){
    const v=y-128-round((u/16)**2);
    r(x+u,v,5,2,ink);p(x+u,v,rice)
   }
   for(let u of [-48,-34,34,48]){
    const v=y-126-round((u/16)**2);
    poly(u%8===0?gold:aqua,x+u-6,v,x+u+6,v,x+u,v+11)
   }
   panel(x-23,y-128,47,25,deep,mint,ink);
   label('低头',x,y-116,14,milk);
   for(const u of [-19,18])line(x+u,y-105,x+u,low-22,ink,2);
   poly(ink,x-25,low-24,x+25,low-24,x+17,low-2,x-24,low);
   poly(aqua,x-23,low-21,x+22,low-21,x+15,low-5,x-22,low-3);
   for(let a of [-12,0,12])poly(navy,x+a-5,low-14,x+a+5,low-14,x+a,low-8)
  }else if(type==='F'){
   for(let n=0;n<2;n++){
    if(z<0&&review?.prize===n)continue;
    const h=n?y-24:y-109;
    R.prize(g,x,h,2*j+n,z>0);
    if(z>36){
     panel(x+20,h-12,n===1&&j===2?85:70,23,deep,peach,ink);
     label((n?'↓':'↑')+' '+N.pickup(i,n),x+25,h,13,lemon,'left')
    }
   }
  }else{
   // 区内可交靴。只有最后一棒穿过红绸。
   const ribbon=N.goal(i);
   if(ribbon){
    for(let u of [-13,13]){
     panel(x+u,81,8,120,ink,milk,wood);
     for(let k=0;k<10;k++)r(x+u+2,84+k*12,4,6,milk)
    }
    panel(x-31,61,68,28,red,lemon,ink);label('终 点',x+3,75,15,milk);
    if(z>-4)poly(hot,x-14,159,x+16,151,x+10,163,x-16,172);
    else{line(x-14,160,x-24,177,hot,3);line(x+15,155,x+30,173,hot,3)}
    for(let k=0;k<11;k++)for(let u=0;u<3;u++){
     r(x+13+u*6-k*3,182+k*6,7,6,(k+u)%2?ink:milk)
    }
   }else{
    poly(lemon+'8e',x-12,194,x+88,194,x+52,233,x-48,233);
    panel(x+20,70,70,25,teal,mint,ink);label('交 靴',x+55,83,15,rice);
    for(let u of [27,66])poly(lemon,x+u,98,x+u+11,98,x+u+5,106)
   }
  }
 }
 function strip(g,i,x,dim){
  const {r,poly}=g;
  // 中间的细亮线是最稳的落点。两边的条纹是仍能通过的提前量。
  const w=[35,33,38,36]['UDHF'.indexOf(N.course[i])];
  const h=x-N.ideal;
  r(h-w-3,236,2*w+6,19,ink);
  r(h-w,239,2*w,13,dim?gray:leaf);
  for(let u=-w;u<w-5;u+=9)g.line(h+u+1,249,h+u+4,242,dim?navy:teal,2);
  r(h-12,238,25,14,dim?gray:gold);r(h-1,237,3,17,milk)
 }
 function cheer(g,x,y,t,col){
  const {r,p}=g;
  for(let i=0;i<12;i++){
   const a=PI*i/6;
   const u=x+cos(a)*(14+31*t),v=y+sin(a)*(20+30*t)-18*t;
   r(u,v,3,4,i%2?col:milk);p(u-2,v,col)
  }
 }
 function split(g,x,i,d,ok=true){
  const j=N.leg(i),z=d-N.station(i),y=ground;
  return R.pass(g,x,y,d,j,z,ok)
 }
 function froth(g,n,z){
  for(let j=0;j<n;j++){
   const a=(j+3)*.63,w=z*(j%5+5);
   g.r(104-w+3*cos(a),ground+sin(a)*w*.7,4,2,j%2?rice:amber)
  }
 }
 function normal(g,p,i,trace,y,ghost=false){
  const q=trace[i],hit=q!=null?N.hit(i,q):null;
  const z=p-N.station(i),t=z+(hit?.lead||0);
  const action=hit?N.shape(hit.ch,t):{};
  const tired=hit&&!hit.ok?max(0,1-abs(z-27)/45):0;
  const j=N.leg(i),k=N.course[i];
  if(!ghost){
   R.shadow(g,rider,y,1-(action.high||0)/152);
   if(0<t&&t<156&&(k==='D'||t<25||t>130))froth(g,5,1.2)
  }
  R.athlete(g,rider,y,p,j,{...action,carry:!ghost,tired,smile:hit?.ok&&z>0});
  if(!ghost&&hit&&z>0&&z<85){
   if(hit.ok&&k==='F'){
    const u=min(1,z/87);
    R.prize(g,rider+43-u*18,y-68-u*51,2*j+hit.prize);
   }
   if(hit.ok)cheer(g,rider+18,y-40-(action.high||0),z/85,lemon);
   else for(let n=0;n<4;n++){
    const a=z*.05+n*1.57;
    g.r(rider+16*cos(a),y-84+6*sin(a),4,4,lemon)
   }
  }
 }
 function header(g,o){
  const {panel,label,r,oval}=g;
  const i=min(14,max(0,floor((o.p-30)/N.span))),j=N.leg(i);
  panel(8,7,142,26,ink,peach,deep);label('第 '+(j+1)+' 棒　'+N.names[j],78,20,15,rice);
  panel(153,7,192,26,ink,peach,deep);
  for(let k=0;k<15;k++){
   const x=164+k*12,y=20;
   const v=o.trace[k],go=v!=null&&o.p>=N.station(k);
   const done=go&&N.hit(k,v);
   const col=done?done.ok?gold:salmon:k<N.leg(o.start||0)*5?leaf:gray;
   if(k%5===4){r(x-4,y-6,8,13,col);if(done?.ok)r(x-2,y-4,4,9,milk)}
   else{oval(x,y,4,5,col);if(done?.clean)oval(x,y,2,3,lemon)}
  }
  panel(348,7,124,26,ink,peach,deep);
  // 陪跑时停在每格起点等输入，末格跑到红绸，挑一棒只计这一棒的六十米。
  const a=o.start||0,b=o.end||N.count;
  const dist=12*(b-a),last=N.station(b-1)-N.ideal;
  const metres=o.p<last?(o.p-N.station(a)+N.ideal)/28:dist-12+12*(o.p-last)/N.ideal;
  label(o.challenge?N.score(o.trace.slice(0,floor(o.p/N.span))).total+' 分':
   min(dist,max(0,round(metres)))+' / '+dist+' 米',410,20,15,rice);
  if(o.word){
   panel(118,39,244,27,o.fail?wine:deep,o.fail?salmon:aqua,ink);
   label(o.word,240,53,15,milk)
  }
 }
 function draw(canvas,o){
  const c=canvas.getContext('2d'),g=W.ink(c,83);
  c.imageSmoothingEnabled=false;
  const p=o.p,i=max(0,min(14,round(p/N.span)-1));
  const z=p-N.station(i),handover=N.course[i]==='H'&&!N.goal(i);
  const phase=floor(p/(5*N.span)),sun=min(2,phase);
  backdrop(c,sun,p);
  // 交接后才换天色。背景淡出，前景中的人和交靴动作始终只画一次。
  if(phase>0&&phase<=2&&p<phase*5*N.span+130){
   c.globalAlpha=1-(p-phase*5*N.span)/130;backdrop(c,sun-1,p);c.globalAlpha=1
  }
  for(let k=max(0,i-1);k<=min(i+2,14);k++){
   const x=rider+N.station(k)-p;
   if(x<-90||x>610)continue;
   if(x<535)obstacle(g,k,x,o);
   if(k>=o.start&&k<o.end&&x<480)strip(g,k,x,z>20?k<=i:k<i)
  }
  // 上次计时赛只留一道淡淡的影子。
  if(o.ghost?.length&&!handover){
   c.save();c.globalAlpha=.33;normal(g,p,i,o.ghost,176,true);c.restore()
  }
  if(handover){
   const v=o.trace[i],ok=v==null?z<0:N.hit(i,v).ok;
   split(g,rider,i,p,ok);
   if(0<z&&z<88&&ok)cheer(g,rider+12,ground-48,z/88,lemon)
  }else{
   if(i%5===3&&i<13&&z>0){
    const next=rider+56+(336-z-32);
    R.shadow(g,next,ground);R.athlete(g,next,ground,p,N.leg(i)+1,{idle:1})
   }
   normal(g,p,i,o.trace,ground)
  }
  const {r,poly,line}=g;
  poly(ink,rider-12,266,rider,246,rider+12,266);
  poly(lemon,rider-8,264,rider,250,rider+8,264);
  r(rider-1,241,3,14,milk);
  header(g,o)
 }
 function flashes(g,t){
  const {r,p,rand,pick,line}=g;
  for(let k=0;k<4;k++){
   const x=[87,244,381,264][k],y=[52,81,57,23][k];
   const f=(.5+.23*k+.43*t)%1;
   for(let j=0;j<16;j++){
    const a=2*j*PI/16;
    const col=[lemon,aqua,salmon,milk][k];
    const d=f*(38-8*(j%2)),h=d-3;
    const v=y+22*f*f;
    if(f<.9){line(x+d*cos(a),v+d*sin(a),x+h*cos(a),v+h*sin(a),col,2);p(x+(d+4)*cos(a),v+(d+4)*sin(a),rice)}
   }
  }
  for(let i=0;i<106;i++){
   const x=7+rand(465),y=(rand(251)+t*(20+i%7))%248;
   r(x,y,i%2?2:4,i%2?4:2,pick([salmon,lemon,paper,mint,peach]))
  }
 }
 function finish(canvas,d,t=0){
  const c=canvas.getContext('2d'),g=W.ink(c,6889),{panel,poly,label,line,r}=g;
  c.imageSmoothingEnabled=false;
  backdrop(c,2,4140);
  r(0,0,480,270,'#201c3a55');
  flashes(g,t);
  for(let i=0;i<3;i++){
   const x=108+132*i,h=i===1?-8:0,y=206+h;
   R.shadow(g,x,y,1.4);
   panel(x-52,y+1,104,25,[red,marine,jade][i],rice,ink);
   label(N.names[i],x,y+14,14,paper);
   const v=sin(t*4+i);
   R.victor(g,x,y-4,i,v);
   const j=2*i+N.lowSide(d.shelf,i);
   R.prize(g,x+32,y-104-round(v*3),j);
   r(x-47,y-90,13,3,gold);r(x-42,y-95,3,13,milk)
  }
  for(const x of [16,421]){
   panel(x,156,43,24,hot,lemon,wine);panel(x+6,160,32,15,wood,peach,wine);
   panel(x+9,180,26,35,rice,milk,wood);r(x+12,186,18,5,red)
  }
  panel(55,13,370,39,wine,gold,ink);
  label('这 回 都 看 清 啦 ！',240,33,20,lemon);
  panel(27,235,423,28,ink,gold,navy);
  label('铜哨队 17　/　'+(d.bits===63?'六件都收到了':'二〇二三年夏'),240,249,16,paper);
  R.boot(g,76,28);R.boot(g,398,28,1)
 }
 function photo(d){
  const a=W.paperCanvas();finish(a,d);return a
 }
 function letter(canvas,d,i){
  if(i===3){finish(canvas,d);return}
  const trace=Array.from(d.path,ch=>N.encode(ch,N.ideal));
  const target=[4,9,14][i];
  draw(canvas,{p:N.station(target)+6,trace,start:0,end:15,
   word:['小满格等到第二棒了','纸条跟着靴子跑出去','带回第三棒的纪念物'][i]})
 }
 W.embank={backdrop,horizon,spectators,draw,finish,photo,letter,flashes}
})();
