// 等边三角形的三面镜。先在彩片盒中安放碎片，再由每一束入眼的光反找它落在盒底的格子。
(()=>{
 'use strict';
 const W=window.QCWorld;
 const {abs,round,sqrt,PI,cos,sin,floor,min,max,hypot}=Math;
 const tau=PI*2,root=sqrt(3),step=tau/12,mod=(x,n)=>(x%n+n)%n;
 const ink='#211730',mulberry='#512743',slate='#45345e',cerise='#b53d59',amber='#d66a3c',brass='#e8a34a',
       pale='#ffdc80',milk='#fff6cf',aqua='#87faf4',mint='#66cdb4',fern='#297a72',berry='#ea5367';
 const palettes=[
  ['#10205a','#154ea1','#19abe6','#63f4f5','#ffe392','#ef538a','#98ffd5','#8b78fe'],
  ['#45163f','#ad3345','#ffa336','#fff4ad','#ffe97c','#fc6568','#54dbc5','#f89550'],
  ['#30135d','#6a2fc0','#f6529c','#ffbdde','#8affe8','#f6ae36','#80abff','#b1fa83']
 ];
 const T=112,C=T/2,R=110,D=R*2+1;
 const samples=[],packed=new Map(),frozen=new Map();
 function physics(seed,tilt){
  const cache=seed*12+mod(tilt,12);
  if(packed.has(cache))return packed.get(cache);
  // 彩片盒里有固定的衬纸和一圈会滚动的散珠。每一档先算安稳后的落点。
  let s=seed*1787+31;
  const u=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
  const a=mod(tilt,12)*step;
  const beads=Array.from({length:18},(_,i)=>{
   const b=u()*tau,d=sqrt(u())*41;
   return {x:d*cos(b),y:d*sin(b),r:4.2+u()*5.5,theta:u()*tau,n:i%8,color:2+floor(u()*6)}
  });
  const gx=-sin(a)*.69,gy=cos(a)*.69;
  for(let pass=0;pass<58;pass++){
   for(let i=0;i<beads.length;i++){
    const b=beads[i];
    if(pass<50){b.x+=gx;b.y+=gy}
    for(let k=i+1;k<beads.length;k++){
     const q=beads[k],x=b.x-q.x,y=b.y-q.y,d2=x*x+y*y,r=b.r+q.r+.6;
     if(d2>=r*r)continue;
     const f=.5*(r/sqrt(d2||.00001)-1),x1=x*f,y1=y*f;
     b.x+=x1;b.y+=y1;q.x-=x1;q.y-=y1
    }
    const m=49-b.r,len=hypot(b.x,b.y);
    if(len>m){b.x*=m/len;b.y*=m/len}
   }
  }
  if(packed.size>=36)packed.clear();
  packed.set(cache,beads);return beads
 }
 function mirror(n){
  if(samples[n])return samples[n];
  // 网格中任意两片相邻的三角形共用一边。按三个顶点的编号重排重心坐标即可镜射。
  const out=new Uint16Array(D*D),side=[104,74,53][n];
  for(let y=-R;y<=R;y++)for(let x=0;x<=R;x++){
   if(x*x+y*y>R*R)continue;
   const u=(y-x/root)/side,v=2*x/(root*side);
   const i=floor(u),j=floor(v),a=u-i,b=v-j;
   const k=mod(i+j*2,3),upper=a+b>1;
   const w0=abs(1-a-b),w1=upper?1-b:a,w2=upper?1-a:b;
   const tx=k===0?w1-w2:k===1?w0-w1:w2-w0;
   const ty=k===0?w0:k===1?w2:w1;
   const p=round(C+44*root*.5*tx)+T*round(C+22-66*ty);
   const l=(y+R)*D+R;out[l+x]=p;out[l-x]=p
  }
  samples[n]=out;
  return out
 }
 function scrap(g,x,y,r,a,shape,col,bg,light){
  const {c,r:box,line,oval,poly,p}=g;
  c.save();c.translate(round(x),round(y));c.rotate(a);r=round(r);
  if(shape===0||shape===4){
   oval(0,0,r,r,bg);oval(0,-1,r-1,r-1,col);
   oval(1,0,round(r*.45),round(r*.45),bg);oval(-r*.4,-r*.6,1,1,milk);p(-1,-r,light)
  }else if(shape===1||shape===5){
   poly(bg,-r,0,r,-r,r-1,r);
   poly(col,1-r,0,r-2,1-r,r-2,r-2);
   line(2-r,0,r-2,1-r,milk);
   poly(light,-r+2,0,r-2,0,r-1,r-3)
  }else if(shape===2){
   poly(bg,-r,0,0,-r-1,r,0,0,r+1);poly(col,1-r,0,0,1-r,r-1,0,0,r-1);
   poly(light,0,-r,r-1,0,0,r);line(1-r,0,0,-r,milk);p(1,-1,milk)
  }else if(shape===3||shape===6){
   c.rotate(.4);box(-r,-r*.5,2*r,r+2,bg);box(1-r,1-r*.5,2*r-2,r,col);box(1-r,-r*.5,2*r-2,1,milk);
   box(0,-r*.5,3,r,light)
  }else{
   oval(0,0,r,r,bg);oval(-1,-1,r-1,r-1,col);oval(0,1,r-2,r-2,light);oval(-2,-3,2,2,milk)
  }
  c.restore()
 }
 let layer,texture,ctx;
 function fill({angle,seed,pal}){
  if(!texture){
   const scratch=document.createElement('canvas');scratch.width=scratch.height=T;
   texture=scratch.getContext('2d',{willReadFrequently:true});
   layer=W.paperCanvas(D,D);ctx=layer.getContext('2d')
  }
  const c=texture,g=W.ink(c,(seed+1)*1391);
  const {r,line,oval,poly,grad,rand,glow,pick,p}=g;
  const colors=palettes[pal],[base,shadow,body,bright,rim]=colors;
  r(0,0,T,T,grad(0,T,shadow,base,shadow));
  glow(C+20*cos(step*angle),C+16*sin(step*angle),38,body+'c2');
  // 压在透明伞料下面的铅笔线、小孔和花纸。三只盒子各有自己的轮廓。
  c.save();c.translate(C,C);c.rotate(angle*step);
  for(let i=0;i<14;i++){
   const a=rand(100)*.07,d=rand(45),x=d*cos(a),y=d*sin(a);
   poly(pick([body,bright,rim,colors[6]])+'89',x,y,x-12,y+14,x+22,y+8);
   line(x,y,x+7,y+3,bright+'a1')
  }
  if(pal===0){
   oval(-10,-17,17,17,base);oval(-10,-17,15,15,bright);oval(-10,-17,12,12,body);oval(-10,-17,6,6,rim);
   for(let i=0;i<9;i++){
    const x=-10+13*cos(i*tau/9),y=-17+13*sin(i*tau/9);
    oval(x,y,2,2,base);p(x-1,y,milk)
   }
   for(let i=-25;i<30;i+=4)r(i-2*cos(i*.6),2,2,7,bright+'ba')
  }else if(pal===1){
   for(let i=0;i<5;i++){
    c.rotate(tau/5);poly(i%2?body:rim,0,0,10,-31,-10,-15);
    poly(base,-2,-8,0,-18,5,-14);line(0,0,9,-31,milk)
   }
   oval(0,0,6,6,base);oval(0,0,4,4,rim)
  }else{
   for(let j=0;j<4;j++){
    c.rotate(PI/2);
    line(3,-9,26,-30,bright,5);line(9,9,8,-24,body,4);
    oval(6,-28,7,6,body);oval(6,-28,4,4,rim);oval(6,-28,2,2,base)
   }
  }
  c.restore();
  const n=floor(angle),f=angle-n;
  const low=physics(seed,n),high=physics(seed,n+1);
  for(let i=0;i<low.length;i++){
   const b=low[i],h=high[i],x=b.x+(h.x-b.x)*f,y=b.y+(h.y-b.y)*f;
   const color=colors[b.color],light=colors[2+(b.color-1)%6]+'ce';
   scrap(g,x+C,y+C,b.r,b.theta+x*.06+y*.03,b.n,color,base,light)
  }
  for(let i=0;i<45;i++){
   const x=7+rand(96),y=7+rand(96);
   p(x,y,rand(3)?bright:milk)
  }
  return new Uint32Array(c.getImageData(0,0,T,T).data.buffer)
 }
 const stamp=t=>[t.pal,t.scale,t.angle,t.seed].join('.');
 function bloom(t){
  const cache=Number.isInteger(t.angle)?stamp(t):'';
  if(cache&&frozen.has(cache))return frozen.get(cache);
  const source=fill(t),idx=mirror(t.scale),image=ctx.createImageData(D,D);
  const out=new Uint32Array(image.data.buffer);
  for(let i=0;i<idx.length;i++)if(idx[i])out[i]=source[idx[i]];
  const result=cache?W.paperCanvas(D,D):layer;
  result.getContext('2d').putImageData(image,0,0);
  if(cache){
   if(frozen.size>=12)frozen.delete(frozen.keys().next().value);
   frozen.set(cache,result)
  }
  return result
 }
 const cx=184,cy=132,wide=368,tall=264,frames=[];
 function rim(n){
  if(frames[n])return frames[n];
  const a=W.paperCanvas(wide,tall),g=W.ink(a.getContext('2d'),202);
  const {r,p,grad,glow,line,oval,pick,panel,poly,rand}=g,[low,mid,top,shine]=palettes[n];
  r(0,0,wide,tall,grad(0,tall,ink,slate,mulberry,ink));
  for(let i=0;i<370;i++)r(rand(wide),rand(264),rand(12)+1,1,pick([brass,mid,top])+'40');
  for(let x=0;x<wide;x+=48){
   line(x,0,x-100,264,'#110d2650',2);
   line(x,0,x+100,264,'#f3bc7328')
  }
  // 纸筒两端的锁扣。黄铜圈上十二道粗刻痕，细纹与手上的转动同心。
  for(let dir of [-1,1]){
   const x=cx+153*dir;
   panel(x-21,17,43,230,mulberry,amber,ink);
   panel(x-17,21,35,222,low,brass,ink);
   r(x-14,25,29,212,grad(25,210,mid,low,slate,low,mid));
   for(let y of [0,248]){
    panel(x-17,y,35,16,amber,pale,ink);
    for(let i=-13;i<15;i+=4)r(x+i,y+2,2,12,brass)
   }
   for(let y of [37,226]){
    oval(x,y,7,7,ink);oval(x,y,6,6,brass);oval(x-1,y-1,5,5,pale);
    line(x-4,y+2,x+4,y-2,mulberry,2);p(x-2,y-4,milk)
   }
   for(let y of [66,196]){
    poly(ink,x-11,y,x,y-14,x+11,y,x,y+14);
    poly(brass,x-9,y,x,y-12,x+9,y,x,y+12);
    poly(top,x-6,y,x,y-9,x+6,y,x,y+9);poly(shine,x-5,y,x-1,y-7,x-1,y+8);
    line(x-5,y,x,y-7,milk)
   }
   for(let i=0;i<9;i++)r(x-12,96+i*9,25,2,top+'70');
   glow(x,cy,18,brass+'95');
   poly(ink,x+dir*13,cy,x-dir*7,cy-18,x-dir*7,cy+18);
   poly(pale,x+dir*10,cy,x-dir*5,cy-14,x-dir*5,cy+14);
   line(x-dir*4,cy-12,x+dir*8,cy-1,milk,2)
  }
  for(const [d,v,col] of [[131,2,ink],[129,0,amber],[128,0,pale],[126,1,amber],[124,0,mulberry],[118,0,ink],[116,0,brass],[114,0,pale],[112,1,mulberry],[111,0,ink]]){
   oval(cx,cy+v,d,d,col)
  }
  for(let j=0;j<96;j++){
   const a=j*tau/96,x=sin(a),y=-cos(a),bold=j%8===0;
   line(cx+x*123,cy+y*123,cx+x*(bold?118:121),cy+y*(bold?118:121),bold?milk:brass,bold?2:1)
  }
  for(let i of [3,5,14,18,27,33,86,89]){
   const a=i*tau/96,x=cx+127*sin(a),y=cy-127*cos(a);
   r(x-1,y-1,3,3,milk)
  }
  frames[n]=a;return a
 }
 function scene(canvas,current,target,progress=0){
  const c=canvas.getContext('2d'),g=W.ink(c,401),{r,oval,poly,line,glow}=g;
  c.drawImage(rim(target?.pal??current.pal),0,0);
  const x=cx-R,y=cy-R,split=!!target;
  if(split){
   c.drawImage(bloom(target),0,0,R+1,D,x,y,R+1,D);
   c.drawImage(bloom(current),R+1,0,R,D,cx+1,y,R,D);
   r(cx-1,y,3,D,ink);r(cx,y,1,D,milk);
   for(let h of [cy-92,cy,cy+92]){
    poly(ink,cx,h-7,cx+7,h,cx,h+7,cx-7,h);
    poly(pale,cx,h-4,cx+4,h,cx,h+4,cx-4,h)
   }
  }else c.drawImage(bloom(current),x,y);
  const a=current.angle*step,u=cx+sin(a)*121,v=cy-cos(a)*121;
  oval(u,v,7,7,ink);oval(u,v,6,6,pale);oval(u,v,4,4,cerise);r(u-2,v-2,2,2,milk);
  if(progress>0&&progress<1){
   const t=progress;
   for(let i=0;i<12;i++){
    const a=(i+t*.24)*tau/12,d=65+t*62*(1-(i%2)*.34),x=cx+sin(a)*d,y=cy-cos(a)*d;
    const z=round(sin(t*PI)*6);
    if(!z)continue;
    glow(x,y,3*z+3,pale+'b8');
    line(x,y-z,x,y+z,milk);line(x-z,y,x+z,y,milk)
   }
  }
 }
 // 阁楼与照片用同一枚玻璃挂饰。导入的旧档如果没有个人花样就沿用老窗。
 function charm(g,t,x,y,radius,top){
  const {c,r,p,oval,line,glow}=g;
  line(x,top,x,y-radius,ink,2);line(x,top,x,y-radius,pale);
  const big=radius>30,size=big?4:2;
  oval(x,y-radius-size,size+2,size+3,ink);oval(x,y-radius-size,size+1,size+2,brass);r(x,y-radius-size-2,1,3,milk);
  glow(x,y,1.5*radius,palettes[t.pal][2]+'6a');
  oval(x,y,radius+size,radius+size,ink);
  oval(x,y,radius+size-1,radius+size-1,pale);
  oval(x,y-1,radius,radius,ink);
  c.drawImage(bloom(t),x-radius+1,y-radius+1,2*radius-1,2*radius-1);
  for(let i=0;i<6;i++){
   const x1=x+round(sin(i*PI/3)*(radius+1)),y1=y+round(cos(i*PI/3)*(radius+1));
   if(big)oval(x1,y1,4,4,mulberry);
   oval(x1,y1,big?3:1,big?3:1,brass);
   p(x1-1,y1-1,milk)
  }
  const stop=y+radius+size;
  line(x,stop,x,stop+size*3,brass);
  for(const i of [-1,0,1])line(x,stop+size*2,x+size*i,stop+size*5,cerise,big?3:1);
  oval(x,stop+size*2,size,size,ink);oval(x,stop+size*2,size-1,size-1,pale);
  p(x-1,stop+size*2,milk)
 }
 function print(t){
  const a=W.paperCanvas(380,254),g=W.ink(a.getContext('2d'),4110);
  const {r,p,poly,line,oval,panel,grad,rand,pick,glow}=g;
  const [low,mid,coral,shine]=palettes[t.pal];
  r(0,0,380,254,grad(0,200,low,mid,coral,pale));
  for(let i=0;i<90;i++){
   const x=rand(380),y=rand(126);
   p(x,y,i%2?milk:shine);
   if(i%17===1){r(x-2,y,5,1,milk);r(x,y-2,1,5,milk)}
  }
  glow(310,76,41,'#ffebaa80');oval(310,76,19,19,milk);
  for(let i=0;i<2;i++){
   for(let u=0;u<380;){
    const h=35+rand(50)-i*12,w=12+rand(20),y=165-h;
    const wall=i?slate:'#80508b';
    r(u,y,w,h,wall);r(u-1,y-2,w+2,2,low);r(u+3,y-6,6,5,wall);
    for(let yy=y+4;yy<162;yy+=6)for(let xx=u+2;xx<u+w-3;xx+=5)r(xx,yy,3,4,pick([low,low,pale,mid,milk]));
    u+=w+1
   }
  }
  r(0,163,380,67,grad(163,67,mid,low));
  for(let i=0;i<360;i++){
   const x=rand(380),y=165+rand(63);
   r(x,y,1+rand(15),1,abs(x-304)<20?milk+'a4':shine+'54')
  }
  // 躲在雨棚下面的自行车，车铃上填过的一小块胶泥还亮着。
  for(const x of [28,93]){
   oval(x,211,21,21,ink);oval(x,211,18,18,slate);
   for(let j=0;j<12;j++){
    const v=j*PI/6;line(x,211,x+16*cos(v),211+16*sin(v),mulberry)
   }
   oval(x,211,3,3,brass)
  }
  for(const [x,y,u,v] of [[28,211,52,188],[52,188,61,212],[28,211,61,212],[51,189,83,188],[82,188,61,212],[93,211,79,166],[52,188,48,177]]){
   line(x-1,y,u-1,v,ink,5);line(x,y,u,v,mint,2)
  }
  r(36,175,22,5,ink);r(68,165,17,4,ink);oval(78,163,5,3,amber);r(74,161,5,1,milk);
  panel(83,165,31,17,amber,pale,mulberry);r(86,159,24,11,milk);r(88,162,18,2,slate);r(86,166,24,2,berry);
  for(let x of [8,122,252,367])panel(x,4,6,225,mulberry,brass,ink);
  for(let y of [12,144,229])panel(0,y,380,8,mulberry,brass,ink);
  charm(g,t,188,117,88,0);
  // 修伞铺的伞，留了一片透明的晴天。
  poly(ink,260,221,268,198,290,185,312,177,351,189,365,210,371,221);
  poly(cerise,264,219,271,200,290,187,312,179,350,191,365,217);
  poly(amber,285,213,311,180,339,215);
  for(let x of [264,285,339,366])line(312,178,x,219,mulberry,2);
  oval(287,202,7,7,ink);oval(287,202,5,5,shine);oval(286,201,3,3,milk);
  line(312,176,312,234,ink,3);
  r(0,235,380,19,ink);
  g.label(['小小的雨窗','茶色的晚霞','第六扇窗'][t.pal],14,245,12,milk,'left');
  g.label('栖川　·　'+String(1+t.scale*96+t.angle*8+t.seed).padStart(3,'0'),365,245,12,pale,'right');
  return a
 }
 W.prism={scene,print,charm,stamp,bloom}
})();
