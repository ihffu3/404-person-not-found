// 白鹭汀。整条浅滩由一卷 16 秒的底片驱动，负片只记格数和取景位置。
(()=>{
 'use strict';
 const W=window.QCWorld;
 const {sin,cos,abs,sqrt,floor,round,min,max,PI}=Math;
 const mod=(n,m)=>(n%m+m)%m,clamp=(x,l,h)=>min(h,max(l,x));
 const blend=(a,b,t)=>a+(b-a)*t,soft=t=>(1-cos(clamp(t,0,1)*PI))*.5;
 const landscape=[],swatches=[
  ['#326392','#77bfd0','#ffe0a0','#ffb684','#968198','#655878','#464967','#f2b78d','#41a0ae','#306583','#173754','#ffcb8e'],
  ['#352455','#a34680','#f88263','#ffcc7d','#b05768','#7f465e','#573052','#eb8957','#a35479','#543b70','#302456','#ffc665'],
  ['#111338','#253974','#4574ae','#64c5c6','#456798','#2e487e','#1e2958','#4788ac','#35508a','#2b316c','#151939','#bcf7ef']
 ];
 const ink='#171638',bark='#4a2c41',wood='#8a4a41',clay='#c66a42',light='#ffbe68',gold='#ffe582',paper='#fffddc',dark='#102236',sea='#22505b',teal='#257571',aqua='#45dbbf';
 const names=['抬脚','俯身','展翅','翠鸟','野鸭','随拍'],shots=[44,112,191,33,127,203];
 const width=210,height=152,rx=width/2,ry=height/2;
 function reed(g,x,y,h,dx,tint,plume,brush){
  const {r,line,poly,p}=g,y0=y-h;
  line(x,y,x+dx,y0,tint,2);
  for(const d of [-1,1]){
   const u=x+dx*.4+d*h*.18;
   poly(tint,x,y-2,x+dx*.25+d*h*.08,y-h*.38,u+d*3,y-h*.5,u,y-h*.55,x+dx*.3+d*h*.14,y-h*.42)
  }
  if(plume){
   const u=x+dx,l=round(h*.22),a=round(dx*.52);
   line(u-1,y0,u+a-1,y0-l,tint,3);
   line(u-1,y0-1,u+a-1,y0-l,plume,2);
   for(let i=0;i<l;i+=2)r(u+a*i/l-2,y0-i,4+(i%4?1:-1),1,i%3?plume:brush);
   p(u+a,y0-l-2,brush)
  }
 }
 function shore(n){
  if(landscape[n])return landscape[n];
  const a=W.paperCanvas(),g=W.ink(a.getContext('2d'),6816);
  const {r,p,oval,poly,line,glow,path,rand,pick,grad}=g;
  const [high,middle,edge,land,far,ridge,pier,line0,lagoon,depth,bottom,bright]=swatches[n];
  const moon=n===2,sunX=[308,128,267][n],sunY=[39,52,27][n],size=[16,22,12][n];
  r(0,0,480,88,grad(0,88,high,middle,edge,land));
  if(moon)for(let i=0;i<80;i++){const x=rand(480),y=rand(55);p(x,y,bright);if(i%17===1)r(x-1,y,3,1,bright)}
  glow(sunX,sunY,78,bright+'91');glow(sunX,sunY,36,paper+'81');
  oval(sunX,sunY,size,size,moon?'#e9ffff':paper);
  for(let i=0;i<11;i++){
   const x=rand(460)-30,y=16+rand(46),w=12+rand(55);
   for(let j=0;j<9;j++)r(x+rand(w),y+rand(5)-j*.16,rand(w)+8,1+rand(2),bright+'56');
   r(x-9,y+5,w,1,bright+'7f')
  }
  // 天际线那头的老船台、江桥塔吊和机房的三扇窗。
  for(let j=0;j<2;j++)for(let x=0;x<480;){
   const w=6+rand(16),h=rand(18)+4+abs(x-226)*.06-j*12;
   const col=j?ridge:far;
   r(x,86-h,w,h+2,col);
   if(rand(3)===0)r(x+2,83-h,3,4,col);
   for(let y=89-h;y<82;y+=5)for(let u=x+1;u<x+w-1;u+=4)r(u,y,2,2,rand(3)?high+'5a':bright+'97');
   x+=w
  }
  for(const x of [63,188]){
   r(x-2,33,5,50,pier);r(x-4,38,9,2,pier);r(x,31,2,2,'#ff946a');
   for(let d of [-1,1])for(let i=0;i<3;i++)line(x,39+i*7,x+(27+i*16)*d,68,ridge)
  }
  r(0,68,253,3,pier);r(0,67,249,1,bright);
  for(let x=7;x<232;x+=41)r(x,70,3,13,pier);
  for(let x of [372,409]){
   r(x-2,34,6,51,pier);r(x-5,38,12,6,pier);r(x-9,40,18,2,pier);
   path(pier,x-32,30,x-29,27,x,35,x+13,38,x-32,30);
   line(x-32,30,x,22,pier);line(x+14,38,x,22,pier);
   r(x,21,2,14,pier);r(x-29,30,1,13,pier);r(x-30,43,3,2,pier)
  }
  for(let i=0;i<182;i++)oval(rand(480),84-rand(6),rand(12)+1,rand(7)+2,pier);
  for(let i=0;i<43;i++)r(rand(480),81-rand(5),2,1,bright);
  r(0,85,480,185,grad(85,169,line0,lagoon,depth,bottom));
  for(let i=0;i<2000;i++){
   const x=rand(480),y=85+rand(183);
   const reflection=abs(x-sunX)<rand(38)+13;
   r(x,y,rand(19)+1,rand(3)?1:2,reflection?bright+'73':pick([ridge,lagoon,bright,pier,depth])+'50')
  }
  for(let i=0;i<225;i++){
   const x=sunX+rand(36)-18,y=85+rand(130);
   r(x,y,1+rand(11),1,pick([bright,paper])+(y<134?'b8':'54'))
  }
  for(let d of [-1,1]){
   const island=d<0?41:430,y=d<0?117:136;
   oval(island,y,102,5,pier);oval(island-d*3,y-2,90,4,sea);
   for(let i=0;i<43;i++)reed(g,island+rand(140)-60,y-1,rand(17)+4,rand(8)-3,pick([pier,sea,teal]),i%4?null:bright,bright);
   r(island-82,y+5,181,2,pier+'cc');r(island-51,y+7,83,1,bright)
  }
  // 翠鸟歇在伸出水面的木桩上。
  oval(431,154,17,3,ink+'bf');
  poly(bark,422,153,424,99,436,98,433,153);
  poly(wood,425,151,427,100,432,102,429,151);
  line(424,99,422,149,light);line(427,109,427,130,clay);
  oval(430,100,6,2,clay);r(420,152,24,1,bright);r(417,155,9,1,bright);
  for(let d of [-1,1]){
   for(let i=0;i<67;i++){
    const x=d<0?rand(166):480-rand(139),y=222+rand(38);
    oval(x,y,7+rand(21),3,pick([bottom,sea,dark,teal]));
    r(x-4,y-1,9,1,lagoon)
   }
   for(let j=0;j<47;j++){
    const offset=rand(99),h=16+(99-offset)*.8+rand(32),x=d<0?offset:480-offset;
    reed(g,x,266,h,d*rand(17)-6,pick([bottom,sea,dark]),j%4?null:wood,light)
   }
  }
  for(const [x,y] of [[73,224],[394,229],[456,184],[108,238],[26,209]]){
   r(x,y,2,14,teal);
   for(let d of [-1,1]){
    poly('#e35269',x,y+8,x-5*d,y+7,x-11*d,y-4,x-3*d,y-1,x,y-8);
    poly('#ff9582',x,y+4,x-4*d,y+2,x-8*d,y-3,x-3*d,y,x,y-7)
   }
   oval(x,y+3,3,2,bright);p(x-1,y+2,paper)
  }
  landscape[n]=a;
  return a
 }
 // 迈步时只有一只脚离水。转弯时胸部收窄，长腿拖在身后，落地前再向前放。
 function pose(f){
  const step=clamp(f>238?f-256:f,-10,70);
  const rise=soft((f-144)/19)*(1-soft((f-212)/22));
  const lean=soft((f-73)/22)*(1-soft((f-121)/21));
  const strike=soft((f-100)/8)*(1-soft((f-112)/7));
  const x=f<144||f>=238?119+step*1.58:230+98*soft((f-145)/32)-225*soft((f-177)/56);
  const wave=cos((f-155)*PI/9);
  const y=142+lean*7-rise*(43+7*wave)+3*strike-1.7*abs(cos(step*PI/20));
  const flap=soft((f-139)/13)*(1-soft((f-225)/12));
  const dir=1-2*soft((f-172)/10)+2*soft((f-229)/9);
  const phase=mod((step+10)/20,2);
  const slot=flap>.62?2:lean>.51?1:abs(sin(phase*PI))>.42?0:5;
  const aim=[clamp(round(x+dir*(12+lean*17)),rx,480-rx),round(y-4+lean*18-rise*10)];
  return {f,x,y,dir,lean,strike,flap,wave,rise,phase,slot,aim}
 }
 function guests(f){
  return [[428,86],[49-round(19*cos(f*PI/128)),172+round(2*sin(f*PI/17))]]
 }
 function locate(f,i){
  const t=pose(f);
  if(i===3||i===4)return [i===3?480-rx:rx,guests(f)[i-3][1]];
  return t.aim
 }
 function inside(f,x,y){
  const t=pose(f),[a,b]=t.aim;
  const [c,d]=guests(f);
  const d1=max(abs(x-a)/53,abs(y-b)/29);
  if((x>=351&&abs(y-c[1])<=41)&&(d1>1||y<110&&t.slot!==2||abs(x-a)>9))return 3;
  if((x<=133&&abs(y-d[1])<=39)&&(d1>1||y>=163&&abs(y-b)>=16))return 4;
  return d1<=1?t.slot:5
 }
 function leg(g,t,side){
  const {p,line,oval}=g;
  const phase=mod(t.phase+side,2),lift=phase<1?sin(PI*phase):0;
  const shift=phase<1?soft(phase):2-phase;
  const from=side?-2:-8,fly=t.rise,ground=(side?194:190)-t.y;
  const u=blend(31*shift-17,-55+side*7,fly);
  const v=blend(ground-24*lift,10+5*side,fly);
  const kx=blend((from+u)*.5-11*lift-4,-29,fly),ky=blend(18-5*lift,5+side*3,fly);
  const col=side?'#231634':'#413256',border=side?'#673a4d':'#925053';
  line(from,-1,kx,ky,border,3);line(from,-2,kx,ky,col,2);
  oval(kx+1,ky,2,3,col);
  line(kx,ky,u,v,col,3);
  line(kx+1,ky+3,u+1,v,border);
  if(lift>.11||fly>.04){
   for(let d of [-1,0,1]){
    const x=u+blend(d<0?-5:d===0?10:7,-8+2*d,fly);
    const y=v+blend(5*d+4,3*d,fly);
    line(u,v,x,y,'#c56133',3);line(u,v-1,x,y-1,side?'#ffcd39':'#fb9d3d',2);
    p(x,y,ink)
   }
   line(u+1,v-2,u+3,v-1,paper,2)
  }
 }
 function wing(g,t,back){
  const {oval,poly,line,c}=g;
  const v=t.flap,a=v*(back?.59+.58*t.wave:.57+.83*t.wave);
  const rootX=11,rootY=-9;
  const elbowX=blend(-7,back?22:2,v),elbowY=blend(-13,-41,a*.82);
  const wristX=elbowX-13-(back?-14:3)*v,wristY=elbowY-a*11+3;
  const cold=back?'#928aa8':'#a8bece',mid=back?'#bebdd6':'#e2e9e5',lit=back?'#dfdee9':'#fffbea';
  poly(cold,rootX,rootY,elbowX,elbowY,wristX,wristY,wristX-14,wristY+18,-9,9);
  for(let i=0;i<9;i++){
   const k=i/8,x=blend(wristX,elbowX,k),y=blend(wristY,elbowY,k);
   const ex=blend(-23,back?-24:-44,v)+x+k*(16+v*11)+a*5;
   const ey=y+blend(6,23,v)*k+8+v*15*(1-t.wave)-a*15*(1-k);
   poly(cold,x,y-2,ex,ey,ex+2+4*v,ey+3+v,x+6,y+8,8,4);
   poly(mid,x,y-3,ex,ey,ex+4,ey+2,x+8,y+6,10,3);
   line(x,y-1,ex,ey,lit)
  }
  poly(lit,rootX+5,rootY+4,elbowX+1,elbowY-4,wristX-6,wristY-5,wristX-20,wristY-1,wristX-15,wristY+3,wristX+1,wristY+8,elbowX,elbowY+9,1,7);
  for(let i=0;i<6;i++){
   const x=blend(wristX+1,2,i/5),y=blend(wristY,1,i/5);
   line(x-10,y+1,x+1,y-2,mid,2);line(x-8,y,x+1,y-2,lit)
  }
  oval(3,-4,12,8,lit)
 }
 function bird(g,t){
  const {p,r,c,line,poly,oval}=g;
  const {lean:l,strike:a,flap:v}=t;
  const snow='#fffdf0',ice='#d9e4ea',shade='#99afc7';
  c.save();c.translate(round(t.x),round(t.y));
  c.scale((t.dir<0?-1:1)*(.22+.78*abs(t.dir)),1);
  leg(g,t,1);leg(g,t,0);
  if(v>.08)wing(g,t,true);
  poly(shade,-12,-9,-48,1,-38,5,-11,6);
  poly(ice,-14,-9,-48,-1,-36,3,-12,5);
  oval(-1,0,25,15,shade);oval(1,-2,26,15,ice);oval(5,-3,22,13,snow);
  oval(-6,10,8,6,ice);oval(-7,12,6,5,shade);
  const x0=22,y0=-4;
  const x1=43+l*7+v*3,y1=-21+18*l+9*v;
  const x2=7+l*42+v*15,y2=-35+21*l+6*v;
  const x3=35+l*27+v*12,y3=-55+45*l+21*a+35*v+1.6*sin(t.f*PI/20);
  for(let j=0;j<=36;j++){
   const q=j/36,u=1-q;
   const bez=(z,b,h,d)=>u*u*u*z+3*u*u*q*b+3*u*q*q*h+q*q*q*d;
   const x=bez(x0,x1,x2,x3),y=bez(y0,y1,y2,y3),w=round(3.3+6*u*u*u);
   oval(x,y,w+1,w+1,ice);oval(x+1,y-1,w,w,snow)
  }
  // 枕羽沿着颈后垂下去，嘴尖在第 108 格点到水。
  const x=x3,y=y3;
  for(let i=0;i<2;i++){
   const h=i*3;
   poly(i?snow:ice,x+2,y-6+h,x-15,y-7+h,x-28+i*4,y+3+h,x-15,y-4+h,x,y-1+h)
  }
  oval(x+2,y,11,7,ice);oval(x+3,y-2,10,6,snow);
  const beak=.12+l*.59+a*.62-v*.2,dx=cos(beak),dy=sin(beak);
  const tx=x+7+dx*32,ty=y+dy*32;
  poly(ink,x+8-3*dy,y+3*dx,tx,ty,x+8+3*dy,y-3*dx);
  line(x+8+2*dy,y-2*dx,tx,ty,bark);
  line(x+5,y,x+12+3*dx,y+8*dy,'#b08338',2);
  oval(x+6,y-2,3,3,'#efad3e');oval(x+6,y-2,2,2,ink);p(x+7,y-3,paper);
  if(t.f>110&&t.f<138){
   const z=soft((t.f-110)/15)*3,fish=sin(t.f*3.4)*2;
   line(tx-2,ty-3,tx+z,ty+5,'#507b86',4);
   oval(tx+1,ty+2,2,5,'#5fd6c8');p(tx+1,ty,paper);
   poly(aqua,tx+1,ty+6,tx+fish-3,ty+9,tx+fish+6,ty+10)
  }
  wing(g,t,false);c.restore()
 }
 function visitors(g,f){
  const {c,r,oval,line,poly,p}=g;
  const [[x,y],[a,b]]=guests(f);
  // 老木桩上那只翡翠色的小鸟不时往下打量。
  c.save();c.translate(x,y);
  const dip=soft((-cos(f*PI/64)-.42)*2);
  r(-4,9,2,5,clay);r(2,8,2,5,clay);
  r(-6,12,5,2,light);r(1,12,4,2,light);
  poly(ink,2,-4,17,15,4,11);line(6,3,15,12,'#16acf1',2);
  oval(1,1,10,11,ink);oval(0,1,9,10,'#177abc');oval(-2,3,6,8,'#fc9149');
  oval(-5,0,4,5,paper);oval(4,1,6,7,'#0b5598');r(5,-3,2,10,'#149fd1');
  for(let i=0;i<3;i++)r(1+i,1+i*2,2,1,aqua);
  c.rotate(-dip*.56);
  poly(ink,-9,-8,-31,-4,-7,-3);
  line(-10,-5,-22,-4,clay);
  oval(-5,-7,10,8,ink);oval(-5,-7,9,7,'#1b61a0');
  oval(-5,-8,9,5,'#11acf2');r(-14,-9,14,3,ink);r(-9,-6,6,4,light);
  oval(-10,-8,2,2,ink);p(-10,-9,paper);r(-2,-11,5,2,aqua);r(1,-9,4,2,paper);
  c.restore();
  // 鸭子身后拖着一串波纹。
  c.save();c.translate(a,b);
  for(let j=0;j<4;j++){
   const d=mod(f*.025+j*.25,1);
   r(-30-d*22,6+d*3,26,1,'#b4e9e999');r(16+d*19,8+d*6,10,1,'#b4e9e999')
  }
  oval(2,6,27,5,dark);poly(ink,-8,1,-28,-6,-21,3,-4,6);r(-26,-6,7,2,iceBlue);
  oval(0,-1,20,9,'#c2bbab');oval(9,-2,10,9,'#853a38');
  oval(-5,-2,14,6,'#817773');oval(-7,-2,8,3,'#33569c');r(-17,-4,13,1,paper);
  r(-1,2,7,1,light);r(-23,6,51,1,paper);
  const turn=soft((sin(f*PI/32)-.28)*2);
  c.translate(12,-5);c.rotate(turn*1.36);
  oval(1,-6,6,8,'#154449');r(-4,-2,11,2,paper);
  oval(1,-11,8,8,ink);oval(2,-11,7,7,'#116156');
  r(-4,-16,9,2,'#2ba980');r(-3,-6,8,2,'#15343a');
  poly('#ffb131',6,-11,17,-9,20,-6,7,-7);r(8,-10,5,1,gold);
  oval(5,-12,2,2,ink);p(6,-13,paper);
  c.restore()
 }
 const iceBlue='#bad3e0';
 let wash;
 function draw(canvas,f,n){
  const c=canvas.getContext('2d'),g=W.ink(c,317),{r,oval,p}=g;
  c.drawImage(shore(n),0,0);
  const t=pose(f),shine=swatches[n][11];
  for(let i=0;i<140;i++){
   const x=g.rand(480),y=90+g.rand(126),z=sin(f*PI/16+i);
   if(z<0)continue;
   r(x+z*7,y,2+g.rand(9),1,shine+(z>.9?'ea':'99'));
   if(i%8===1&&z>.88){r(x+z*7+2,y-2,1,5,paper);p(x+z*7+2,y-3,paper)}
  }
  visitors(g,f);
  if(!wash)wash=W.paperCanvas(480,256);
  const ctx=wash.getContext('2d');
  ctx.clearRect(0,0,480,256);
  bird(W.ink(ctx),t);
  c.save();c.globalAlpha=.36;
  for(let i=0;i<66;i+=2){
   const sx=round(t.x)-100;
   c.drawImage(wash,sx,189-i*2,200,4,sx+round(4*cos(i*1.5+f*PI/8)),193+i,200,i%10<4?1:2)
  }
  c.restore();
  oval(t.x,193,39-t.rise*19,4,ink+'64');
  c.drawImage(wash,0,0);
  if(t.rise<.66){
   const from=round(t.x);
   for(let i=0;i<3;i++){
    const z=mod((f+8*i)/24,1);
    for(let dir of [-1,1])r(from+dir*(9+34*z)-6,192+round(sin(z*PI)*6*dir),15+z*10,1,shine+'da')
   }
   r(from-26,193,40,1,iceBlue);r(from+6,191,29,1,shine)
  }
  if(f>106&&f<125||f>148&&f<170||f>219&&f<240){
   const x=f<135?300:f<193?224:115;
   const elapsed=f<135?f-106:f<193?f-148:f-219;
   for(let i=0;i<24;i++){
    const z=clamp((elapsed-g.rand(7))/(9+g.rand(12)),0,1);
    const a=x+z*(g.rand(72)-35),b=191-(16+g.rand(90))*z*(1-z);
    r(a,b,i%3?1:2,2,i%3?paper:aqua)
   }
  }
  return canvas
 }
 function frame(canvas,f,x,y,n){
  draw(canvas,f,n);
  const g=W.ink(canvas.getContext('2d')),{r}=g;
  const l=x-rx,u=y-ry;
  const slot=inside(f,x,y);
  for(const [i,j,w,h] of [[0,0,480,u],[0,u+height,480,256-u-height],[0,u,l,height],[l+width,u,480-l-width,height]]){
   if(w&&h)r(i,j,w,h,'#090b295f')
  }
  for(const i of [-1,1])for(const j of [-1,1]){
   const a=x+rx*i,b=y+ry*j;
   for(const [q,size,color] of [[2,4,ink],[1,2,slot===5?paper:gold]]){
    r(a-q-(i>0?16:0),b-q,16+size,size,color);r(a-q,b-q-(j>0?16:0),size,16+size,color)
   }
  }
  for(let i of [-1,1]){r(x-3,y+ry*i-1,6,2,paper);r(x+rx*i-1,y-3,2,6,paper)}
  return slot
 }
 const stills=new Map();
 function still(negative){
  const id=negative.join(':');
  if(stills.has(id))return stills.get(id);
  const [f,x,y,n]=negative;
  const a=W.paperCanvas(width,height),c=a.getContext('2d');
  c.drawImage(draw(W.paperCanvas(480,256),f,n),rx-x,ry-y);
  if(stills.size>=16)stills.delete(stills.keys().next().value);
  stills.set(id,a);return a
 }
 function example(i,n=i%3){
  const f=shots[i];
  return [f,...(i===5?[201,150]:locate(f,i)),n]
 }
 // 寄来的折页。左页依次贴玩家拍到的三张底片，右页的铅笔小画露出了藏在胶鞋里的脚。
 const folios=new Map();
 function folio(s,side){
  const current=side===7,token=current?s.roll.slice(0,3).join('|'):'old';
  if(folios.has(token))return folios.get(token);
  const a=W.paperCanvas(420,304),g=W.ink(a.getContext('2d'),325);
  const {c,r,line,poly,path,p,oval,rand,pick,panel,label,grad}=g;
  const pen='#3c3450',dusk='#844964',blue='#3d818d',red='#bd3e38',sun='#faba53',duck='#437a67';
  r(0,0,420,304,'#b8744f');
  panel(2,1,416,301,'#fff4cb','#fffde3','#be7c59','#975446');
  const left=current?146:16,wide=402-left,m=left+wide*(current?.46:.52);
  for(let j=0;j<203;j++)r(rand(400)+7,rand(292)+5,2+rand(11),1,'#b2754c19');
  const wash=grad(23,230,'#76bcca','#bce2d2','#fce59c','#63b3b7','#52819a');
  for(let y=34;y<252;y++){
   const x=left+rand(8)-2;
   r(x,y,wide-rand(12),1,y%7===1?rand(2)?'#ffd98e':'#bce2d2':wash)
  }
  // 两半纸上各自画了一段远处的岸。
  oval(left+48,81,24,24,'#f4a545');
  for(let i=0;i<5;i++)line(left+21,85+i*6,left+70,84+i*6,'#ffe397',2);
  for(let x=left+13;x<388;x+=8+rand(13)){
   const z=8+rand(34);
   r(x,181-z,13,z,blue);r(x+2,184-z,4,4,paper);
   line(x,181-z,x+14,182-z,pen)
  }
  for(let i=0;i<120;i++){
   const x=left+rand(wide-24),y=181+rand(65);line(x,y,x+rand(24),y-rand(2),pick([paper,blue,'#96ccc8',sun]))
  }
  for(let j=0;j<20;j++){
   const x=left+14+rand(39),y=238-rand(15);
   reed(g,x,y,rand(41)+9,rand(16)-10,duck,j%4?null:dusk,sun)
  }
  function boot(x,y){
   const outline=[x-12,y-44,x+12,y-44,x+11,y-19,x+24,y-17,x+30,y-11,x+30,y-2,x-12,y-2,x-12,y-44];
   poly(red,...outline);path(pen,...outline);
   r(x-14,y-45,29,8,sun);r(x-11,y-42,21,2,paper);
   r(x-13,y-4,44,5,pen);r(x-12,y-7,42,2,'#812f46');
   r(x-7,y-33,3,19,'#ff8762');r(x+15,y-15,9,3,'#ffc479');
   oval(x+3,y-25,4,4,sun);p(x+3,y-25,pen)
  }
  if(current){
   line(m-16,158,m-26,189,pen,5);line(m-26,189,m-22,220,pen,4);
   line(m-20,221,m-31,224,red,4);line(m-21,220,m-6,225,sun,4);line(m-20,220,m-2,219,sun,3);
   line(m+1,160,m-7,185,pen,5);line(m-7,185,m+32,193,pen,4);
   for(const d of [-1,0,1]){
    line(m+33,193,m+52,196+d*9,red,4);line(m+32,193,m+50,196+d*9,sun,3)
   }
   line(m+33,194,m+24,200,sun,5);
   boot(368,239);boot(335,249)
  }else{
   line(m-21,150,m-43,217,pen,6);line(m-1,160,m+23,215,pen,6);
   boot(m-43,235);boot(m+29,228)
  }
  // 小画家故意把脑袋画得大了一点，右边恰好留一寸给长嘴。
  const x=m-5,y=137;
  function body(){
   const bill=[x+50,62,x+103,67,x+52,74,x+50,62];
   poly(pen,...bill);line(x+58,66,x+94,67,red);
   const shape=[x-96,y-9,x-49,y-18,x+1,y-17,x+19,y-21,x+20,103,x+7,91,x+6,72,
    x+22,56,x+46,56,x+57,64,x+55,75,x+33,77,x+28,84,x+48,104,
    x+52,y-7,x+45,y+12,x+16,y+29,x-27,y+29,x-52,y+16,x-96,y-9];
   poly('#fffce2',...shape);path(pen,...shape);c.save();c.translate(1,1);path(dusk,...shape);c.restore();
   line(x+30,56,x+4,52,pen,2);line(x+29,59,x-3,55,paper,4);line(x+20,60,x-4,61,pen,2);
   oval(x+39,66,6,6,sun);oval(x+39,66,4,4,pen);r(x+40,64,2,2,paper);
   oval(x+37,75,4,2,'#f49572');
   for(let i=0;i<5;i++){
    const u=x-63+i*6,v=y-9+i*6;
    path(blue+'a1',x+1,y-12+i*4,u,v,u+13,v+6,x+8,y+7)
   }
   path(pen,x+6,y-14,x-38,y-10,x-43,y-14,x-69,y-12);
   path(blue,x+26,81,x+23,86,x+38,107,x+41,124)
  }
  body();
  const seal=current?379:352;
  c.save();c.translate(seal,41);c.rotate(.13);
  for(let j=0;j<2;j++){
   const w=21-j*4;
   path(red,-w,-w,w,-w,w,w,-w,w,-w,-w)
  }
  label(current?'回':'寄',0,1,22,red);c.restore();
  if(current){
   for(let i=0;i<3;i++){
    c.save();c.translate(75,55+97*i);c.rotate((i-1)*.041);
    r(-64,-45,134,98,'#694b584d');panel(-67,-48,134,98,'#ffffea',paper,'#bf865a','#c69060');
    c.drawImage(still(s.roll[i]),-63,-44,126,89);
    r(-22,-49,42,10,'#ffd87fcc');r(-19,-46,31,1,'#fff0c3');
    c.restore()
   }
  }else{
   for(let y=5;y<300;y++){
    const x=203+round(2*cos(y*.067));
    r(x,y,2,1,'#a95c45c2');r(x+2,y,2,1,'#fff9dcc9')
   }
   for(const y of [18,253]){
    r(174,y,61,13,'#efaa67b3');r(176,y+3,52,1,paper)
   }
  }
  label(current?'二〇二三　·　终于等到啦':'二〇一六　·　下了六天雨',current?275:112,276,15,pen);
  if(!current)label('鹭鸶脚　寄上',337,281,14,red);
  if(folios.size>=4)folios.delete(folios.keys().next().value);
  folios.set(token,a);return a
 }
 function print(s){
  return s.cover>=6?folio(s,s.cover):s.roll[s.cover]?still(s.roll[s.cover]):null
 }
 W.herons={print,folio,bird,visitors,pose,shore,reed,frame,draw,locate,inside,names,shots,still,example};
})();
