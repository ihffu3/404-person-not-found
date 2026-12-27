// 南堤跑道。用跑过的距离给落脚相位，分开算脚踝、膝、肘和交靴时的手心。
(()=>{
 'use strict';
 const W=window.QCWorld,Qr=W.relayCourse,{cos,sin,min,max,sqrt,hypot,PI,floor,round,abs}=Math;
 const ink='#191933',deep='#1e3554',navy='#213265',grape='#452846',wine='#672740',red='#b73341',
       clay='#8a423f',block='#c45e41',rust='#ad493e',hot='#ef4d42',salmon='#ff8260',amber='#f89546',
       gold='#ffbe47',lemon='#ffeb78',peach='#ffc482',rice='#ffefbc',milk='#fff8db',paper='#fffef0',
       jade='#237662',teal='#135260',mint='#88d991',leaf='#44a768',sea='#188a9a',aqua='#90e3e4',
       marine='#326eaf',ocean='#489dd1',pale='#8eafdb',dusk='#806195',gray='#79759b',wood='#723849';
 const colors={ink,deep,navy,grape,wine,red,clay,block,rust,hot,salmon,amber,gold,lemon,peach,rice,milk,paper,jade,teal,mint,leaf,sea,aqua,marine,ocean,pale,dusk,gray,wood};
 const runners=[
  {shirt:hot,shadow:red,band:lemon,hair:'#422143',tone:peach,shade:'#e27f57',number:17},
  {shirt:ocean,shadow:marine,band:milk,hair:'#28203f',tone:'#eea266',shade:'#c76844',number:17},
  {shirt:leaf,shadow:jade,band:gold,hair:'#7c3938',tone:'#ffcf92',shade:'#e68968',number:17},
  {shirt:amber,shadow:block,band:milk,hair:ink,tone:peach,shade:salmon,number:'08'}
 ];
 const mix=(a,b,t)=>a+(b-a)*t;
 const clamp=x=>max(0,min(1,x));
 const smooth=t=>t*t*(3-2*t);
 const lerp=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)];
 function elbow(p,q,length,direction){
  const x=q[0]-p[0],y=q[1]-p[1],k=max(.001,hypot(x,y));
  const h=direction*sqrt(max(0,length*length-.25*k*k))/k;
  return [(p[0]+q[0])*.5+h*y,(p[1]+q[1])*.5-h*x]
 }
 function boot(g,x,y,n=0){
  const {r,poly,p,line,oval}=g;
  const color=n?amber:gold;
  const tail=n?hot:jade;
  poly(ink,x-7,y-3,x+7,y-3,x+7,y+8,x+11,y+8,x+15,y+12,x+15,y+18,x-7,y+18);
  r(x-5,y-2,11,18,color);r(x+4,y+10,9,6,color);r(x+10,y+11,4,4,color);
  r(x-6,y+14,20,3,tail);r(x-5,y-2,12,3,tail);r(x-4,y+1,2,11,lemon);
  if(n){oval(x+2,y+5,3,3,red);r(x,y+2,2,2,mint)}
  else{r(x,y+4,4,4,wine);r(x-1,y+4,6,2,red);p(x+2,y+6,lemon)}
  line(x+8,y+11,x+10,y+11,milk)
 }
 function head(g,x,y,j,phase,smile=false,down=0){
  const {r,line,poly,oval,p,path}=g;
  const a=runners[j],trail=2*sin(phase*2+1.7);
  if(j===0){
   const u=x-14,v=y-7;
   oval(u,v,5,6,ink);
   poly(ink,u,v-6,u-8,v-4+trail,u-14,v+4+trail,u-19,v+6+trail,u-12,v+8+trail,u-3,v+6,u+3,v+1);
   r(u-9,v-1+trail,8,4,a.hair);r(u-12,v+3+trail,6,2,grape);
   r(u-1,v-5,4,10,hot);r(u,v-4,2,6,lemon)
  }else if(j===2){
   for(let i=0;i<3;i++)oval(x-8+7*i,y-10-(i%2)*3,6,6,ink)
  }
  oval(x-1,y-1,13,14,ink);oval(x-1,y-2,12,13,a.hair);
  oval(x+3,y+2,10,10,ink);oval(x+3,y+2,9,9,a.shade);oval(x+5,y+2,7,8,a.tone);
  r(x-1,y+5,13,3,a.tone);r(x-4,y,5,7,a.tone);
  oval(x-6,y+3,4,4,ink);oval(x-6,y+3,3,3,a.tone);r(x-7,y+3,2,2,a.shade);
  for(let i=-2;i<=2;i++)r(x+i*4-1,y-10,5,6+(i%2===0?2:0),a.hair);
  r(x-10,y-8,9,8,a.hair);
  if(j===1){
   // 第二棒：反戴的小蓝帽。
   r(x-14,y-9,28,6,ink);r(x-13,y-12,24,7,marine);r(x-10,y-15,20,5,ocean);
   r(x-5,y-17,8,2,deep);r(x-22,y-8,13,4,ink);r(x-21,y-7,13,2,ocean);
   r(x+3,y-13,6,3,aqua);r(x+11,y-10,2,5,marine);r(x-10,y-5,18,2,milk)
  }else{
   r(x-13,y-8,25,4,a.band);r(x-9,y-7,17,1,milk);
   line(x-12,y-6,x-22,y-10+trail,a.band,3);line(x-10,y-7,x-19,y-3+trail,hot,2)
  }
  const eye=y+1;
  if(smile)path(ink,x+4,eye+1,x+7,eye-1,x+9,eye);
  else{r(x+6,eye-1,3,5,ink);p(x+7,eye,milk)}
  r(x+1,y+5,4,2,salmon);
  r(x+9,y+6,4,smile?2:1,ink);
  if(down>.3)r(x+4,y-2,6,1,ink);
  if(j===3){r(x-5,y,17,2,ink);r(x+3,y-1,8,5,navy);r(x+4,y,4,2,aqua)}
 }
 function foot(f){
  // 足底触地的三分之一圈，地面恰好从正脚掌滑到脚尖。
  if(f<.32)return [14-f*94,0];
  const t=(f-.32)/.68,u=1-t;
  return [
   -16*u**3-3*27*t*u*u+3*25*t*t*u+14*t**3,
   3*u*t*(29*u+14*t)
  ]
 }
 function positions(x,y,d,j,o={}){
  const f=((d/94+j*.13)%1+1)%1,phi=f*PI*2;
  const {high=0,dip=0,reach=0,back=0,idle=0,cheer=0,tired=0}=o;
  const fly=clamp(high/45),move=1-max(idle,tired);
  const ground=y-high;
  const bob=(1-cos((f-.175)*4*PI))*1.7*move*(1-fly);
  const hip=[x-5*dip,ground-28-bob+15*dip+6*tired];
  const neck=[hip[0]+mix(8,0,idle)+10*dip+5*tired,hip[1]-21+14*dip+9*tired];
  const face=[neck[0]+3+4*dip,neck[1]-11+4*dip];
  const legs=[],arms=[];
  for(let i=0;i<2;i++){
   const side=i===1?1:-1,F=(f+i*.5)%1;
   const [a,h]=foot(F);
   let q=[x+a,ground-h-4];
   q=lerp(q,[x+side*8,y-4],1-move);
   q=lerp(q,[x+side*22,ground-(i?13:23)],fly);
   q=lerp(q,[x+(i?20:-26),y-(i?4:7)],dip);
   const knee=elbow(hip,q,16.5,1);
   legs.push([hip,knee,q]);
   const swing=cos((F+.15)*2*PI);
   const u=neck[0],v=neck[1]+4;
   let hand=[u-18*swing,v+9+7*sin(F*2*PI+.8)];
   hand=lerp(hand,[u+side*13,v+18],1-move);
   hand=lerp(hand,[u+side*16,v-22],cheer);
   hand=lerp(hand,[u+(i?-16:19),v+(i?10:-3)],fly);
   hand=lerp(hand,[u+(i?-22:11),v+3],dip);
   if(i)hand=lerp(hand,[x+30,ground-43],reach);
   else hand=lerp(hand,[x-26,ground-43],back);
   const shoulder=[u-2+side*2,v];
   const bend=elbow(shoulder,hand,12.4,-1);
   arms.push([shoulder,bend,hand])
  }
  return {hip,neck,face,legs,arms,phi}
 }
 function athlete(g,x,y,d,j,opts={}){
  const {line,r,oval,panel,p,poly,label}=g;
  const a=runners[j];
  const {hip,neck,face,legs,arms,phi}=positions(x,y,d,j,opts);
  const [hx,hy]=hip,[u,v]=neck;
  function bar(start,end,width,color){
   const h=floor(width/2);
   line(start[0]-h,start[1]-h,end[0]-h,end[1]-h,color,width)
  }
  function pair([s,b,e],w,col){bar(s,b,w,col);bar(b,e,w,col)}
  function leg(i){
   const [s,k,f]=legs[i];
   const [x,y]=f;
   pair(legs[i],9,ink);
   pair(legs[i],6,i?a.tone:a.shade);
   bar(s,lerp(s,k,.65),8,i?navy:grape);
   bar(s,lerp(s,k,.6),4,i?a.band:wood);
   bar(lerp(k,f,.55),f,6,i?milk:pale);
   r(x-5,y-3,11,7,ink);r(x+5,y,6,4,ink);
   r(x-3,y-2,8,5,i?a.shirt:a.shadow);r(x+4,y+1,5,2,a.band);r(x-4,y+2,13,1,milk)
  }
  function arm(i){
   const [s,b,e]=arms[i];
   pair(arms[i],8,ink);pair(arms[i],5,i?a.tone:a.shade);
   bar(s,lerp(s,b,.65),7,i?a.shirt:a.shadow);bar(lerp(s,b,.35),lerp(s,b,.63),6,a.band);
   oval(e[0],e[1],4,4,ink);oval(e[0],e[1],3,3,a.tone);
   r(e[0]-2,e[1]+1,5,1,a.shade)
  }
  leg(0);arm(0);leg(1);
  poly(ink,hx-10,hy+3,hx+11,hy+3,u+10,v,u-10,v-3);
  poly(a.shadow,hx-9,hy+1,hx+9,hy+1,u+9,v+1,u-8,v-1);
  poly(a.shirt,hx-5,hy-1,hx+8,hy-1,u+8,v+1,u-5,v);
  r(hx-9,hy-3,17,4,navy);r(hx-8,hy-4,16,2,a.band);
  r(u-3,v-5,7,8,a.shade);r(u-6,v+1,13,2,a.band);
  if(!opts.dip){
   const x=round((u+hx)/2)-8,y=round(v)+5;
   r(x,y,14,11,paper);label(a.number,x+7,y+6,9,navy)
  }
  head(g,...face,j,phi,opts.cheer||opts.smile,opts.dip);
  arm(1);
  if(opts.carry)boot(g,...arms[1][2],j===3?1:0);
  return arms
 }
 // 一棒留一件，三只小格可以各换一次。
 function token(g,x,y,j){
  const {r,line,p,oval,panel,poly}=g;
  switch(j){
   case 0:
    oval(x-10,y+1,5,6,ink);oval(x-10,y+1,4,5,gold);oval(x-10,y+1,3,4,wine);
    panel(x-6,y-7,20,11,gold,lemon,clay);
    oval(x,y+1,9,10,ink);oval(x,y,8,9,amber);oval(x-1,y-2,6,6,lemon);r(x-5,y-8,8,5,clay);r(x+7,y,8,3,wood);
    r(x-4,y-1,6,2,paper);break;
   case 1:
    oval(x,y+1,15,11,wood);oval(x,y,14,10,rice);
    oval(x-4,y-2,10,8,milk);oval(x+6,y+1,7,8,paper);oval(x+2,y,7,7,amber);oval(x+1,y-1,6,6,gold);oval(x,y-3,3,2,lemon);break;
   case 2:
    panel(x-13,y-10,26,21,paper,lemon,clay);
    line(x-12,y-8,x-1,y+3,wood);line(x,y+3,x+12,y-8,wood);
    oval(x+7,y+4,4,4,red);r(x+5,y+2,3,1,rice);break;
   case 3:
    panel(x-12,y-6,25,15,red,hot,clay);panel(x-15,y-9,31,8,hot,salmon,wine);
    r(x-8,y,12,6,rice);r(x-6,y+2,5,2,wood);r(x-11,y+8,24,1,amber);break;
   case 4:
    poly(ink,x-9,y-14,x+4,y-14,x+4,y,x+12,y+5,x+10,y+11,x-1,y+11,x-8,y+5);
    poly(ocean,x-7,y-13,x+2,y-13,x+2,y+1,x+10,y+6,x+9,y+9,x,y+9,x-6,y+4);
    r(x-7,y-11,10,4,milk);r(x-6,y-5,9,2,aqua);r(x+6,y+5,5,4,mint);break;
   default:
    panel(x-4,y-13,9,14,leaf,mint,navy);panel(x-8,y-6,17,20,amber,lemon,clay);
    r(x-5,y-14,11,4,hot);r(x-6,y-3,13,11,milk);
    oval(x,y+2,4,4,hot);r(x,y-3,4,2,jade);r(x-4,y+9,1,3,paper)
  }
 }
 function prize(g,x,y,j,on=true){
  const {oval,r,p,line,glow}=g;
  if(on)glow(x,y,35,'#fff39db7');
  oval(x,y,20,20,ink);oval(x,y,18,18,on?lemon:gray);oval(x,y,16,16,on?sea:deep);
  token(g,x,y,j);
  if(on){line(x-14,y-9,x-9,y-14,paper,2);p(x+13,y+11,milk)}
 }
 function shadow(g,x,y,k=1){g.oval(x,y,round(23*k),4,'#391b4387')}
 // 进入交接区两人的相对速度逐渐降到零。两只手离肩的最远距离相加正好 56。
 function pass(g,x,y,d,j,z,ok,carry=true){
  const u=smooth(clamp((z+40)/95));
  const left=x-56*u-max(0,z-28)*clamp((z-28)/148);
  const right=x+56*(1-u)+max(0,-z-32)*clamp((-z-32)/129);
  const reach=clamp((84-abs(z))/52);
  shadow(g,left,y);shadow(g,right,y);
  const a=athlete(g,left,y,d-max(0,z-30)*.9,j,{reach:ok?reach:0,smile:z>0,idle:clamp(z/110)});
  const b=athlete(g,right,y,d+max(0,-z-125),j+1,{back:reach,idle:clamp((-z-73)/83),smile:ok&&z>0});
  let at=a[1][2];
  if(!ok&&z>-90&&z<87){
   const k=clamp((z+90)/177);
   at=lerp(at,b[1][2],k);at[1]+=27*abs(sin(k*2*PI))
  }else if(z>=0){
   const k=smooth(clamp(z/72));
   at=lerp(b[0][2],b[1][2],k);at[1]-=sin(k*PI)*10
  }
  if(carry)boot(g,...at);
  if(ok&&abs(z)<30)for(let i=0;i<8;i++){
   const a=i*PI*.25,k=24-abs(z)*.38;
   g.r(at[0]+k*cos(a)-1,at[1]+k*sin(a)-1,3,3,i%2?lemon:paper)
  }
  return [a[1][2],b[0][2]]
 }
 // 完赛照转身看镜头，举起的是玩家沿途接到的东西。
 function victor(g,x,y,j,v=0){
  const {panel,r,oval,poly,line,label,p,path}=g,a=runners[j];
  const rise=round(v*3),ny=y-56-rise;
  const bent=j===0?-1:j===2?1:0;
  for(let s of [-1,1]){
   const tx=x+s*13,ty=y-(bent===s?8:0),dx=x+s*8;
   line(dx-4,ny+19,tx-4,ty-6,ink,9);
   line(dx-3,ny+19,tx-3,ty-6,a.tone,7);
   r(tx-4,ty-15,8,9,milk);r(tx-4,ty-15,8,2,a.shirt);
   panel(tx-7+(s*3),ty-7,15,8,a.shadow,a.band,ink);
   r(tx-6+s*3,ty-2,12,1,milk)
  }
  panel(x-14,ny+17,29,14,navy,marine,ink);
  r(x-2,ny+24,4,8,ink);r(x+8,ny+22,3,7,a.band);
  for(let i of [-1,1]){
   const u=x+13*i,p=x+28*i,b=ny+(i===1?-19:j===0?-14:j===1?16:-6);
   line(u-4,ny,p-4,b-4,ink,10);line(u-3,ny+1,p-3,b-3,a.tone,8);
   line(u-5,ny,(u+p)/2-6,(ny+b)*.5-3,a.shirt,11);
   oval(p,b,6,6,ink);oval(p,b,5,5,a.tone);r(p-3,b-2,5,1,milk)
  }
  panel(x-15,ny-1,31,28,a.shirt,a.band,a.shadow);
  r(x-6,ny,12,4,a.shadow);panel(x-11,ny+7,23,17,paper,milk,gray);
  label('17',x,ny+16,12,ink);
  const h=ny-15;
  if(!j){oval(x-15,h-5,8,9,ink);oval(x-18,h,6,6,grape)}
  if(j===2)for(let k=0;k<3;k++)oval(x-10+9*k,h-11-k%2*3,7,7,ink);
  oval(x,h-1,17,17,ink);oval(x,h-2,16,15,a.hair);
  for(let i of [-1,1]){oval(x+i*15,h+5,4,4,ink);oval(x+i*15,h+5,3,3,a.shade)}
  oval(x,h+2,14,14,ink);oval(x,h+3,13,12,a.tone);
  for(let i=-2;i<=2;i++)r(x+i*5-3,h-9,7,9-abs(i),a.hair);
  if(j===1){
   panel(x-16,h-19,33,14,ocean,aqua,navy);r(x-19,h-10,37,5,ink);r(x-17,h-10,33,3,marine);r(x-4,h-16,8,4,lemon)
  }else{
   r(x-17,h-9,35,5,a.band);r(x-13,h-8,22,1,milk);r(x-3,h-8,5,3,red)
  }
  for(let i of [-1,1]){
   const u=x+6*i;
   path(ink,u-3,h+5,u,h+2,u+3,h+5);
   r(u-3,h+7,6,2,salmon)
  }
  r(x-3,h+9,7,4,wine);r(x-2,h+9,5,1,milk);r(x-1,h+11,3,1,hot)
 }
 W.runner={victor,colors,clamp,smooth,lerp,token,prize,boot,shadow,positions,athlete,pass,head}
})();
