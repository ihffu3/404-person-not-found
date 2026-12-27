// 灶台上的搪瓷家什。壶口碰到液面时才有水流，倒出的份数和另一边涨起的水位一致。
(()=>{
 'use strict';
 const W=window.QCWorld;
 const {min,max,sin,cos,PI,round,abs,atan}=Math;
 const ink='#211d36',dusk='#3a2847',bark='#643444',clay='#994644',orange='#eb7142',apricot='#ffa553',gold='#ffc85e',cream='#ffecac',
  paper='#fffbdd',teal='#276873',blue='#368a99',plum='#855171',green='#51814a',spring='#a2c154',jade='#7fd2b1',red='#e24b42',
  scarlet='#be343a',cocoa='#a45a46',oak='#c77b55',milk='#f4d99c';
 const cache=[];
 const between=(n,a,b)=>max(0,min(1,(n-a)/(b-a)));
 const ease=n=>n*n*(3-n*2);
 const lerp=(a,b,t)=>a+(b-a)*t;
 function kitchen(n){
  if(cache[n])return cache[n];
  const canvas=cache[n]=W.paperCanvas(480,254),c=canvas.getContext('2d');
  const {r,p,line,path,poly,oval,panel,glow,label,grad,pick,rand}=W.ink(c,567);
  const morning=!n,dark=n===2;
  const sky=morning?['#6397c8','#b3e2d6','#fff3af']:dark?['#211e53','#554792','#de8193']:['#86589b','#fc997e','#ffda75'];
  const river=morning?['#547dae','#67aaae','#96cba7']:dark?['#39376a','#242554','#422758']:['#995275','#c36c66','#feae72'];
  const shades=morning?['#6980a0','#46646e']:dark?['#493966','#28224e']:['#924964','#62345a'];
  r(0,0,480,97,grad(0,97,...sky));
  const sun=dark?304:122;
  glow(sun,38,dark?31:69,dark?'#ffc9cf65':'#fff5ab9f');
  oval(sun,38,dark?13:20,dark?13:20,dark?'#fff8b9':'#ffed91');
  for(let i=0;i<30;i++){
   const x=rand(380)+40,y=rand(45)+3;
   r(x,y,10+rand(43),2,dark?'#f9b9ba25':'#fff2c454');
   if(i%4===1)r(x+7,y-2,18,2,dark?'#e6a2cd33':'#fff5ce74')
  }
  for(let j=0;j<2;j++){
   for(let x=0;x<486;){
    const w=16+rand(35),y=j*22+32+rand(24);
    r(x,y,w,90-y,shades[j]);r(x-1,y,w+3,2,j?ink:shades[1]);
    r(x+3,y-3,5,4,shades[j]);
    if(rand(3)===1)path(shades[j],x+13,y,x+13,y-11,x+17,y-12,x+17,y);
    for(let u=x+2;u<x+w-2;u+=6)for(let v=y+5;v<87;v+=7)r(u,v,3,4,pick([shades[j],shades[1],j?bark:plum,dark?gold:apricot]));
    x+=w
   }
  }
  r(0,86,480,44,grad(86,44,...river));
  for(let i=0;i<610;i++)r(rand(480),86+rand(36),1+rand(10),1,pick(['#ffc2863d','#3a204c40','#ffeeac30']));
  for(let i=0;i<75;i++)r(sun+rand(61)-29,86+rand(28),1+rand(12),1,'#fff8b778');
  for(let x of [93,312]){
   r(x,34,3,66,shades[1]);r(x-10,33,21,3,shades[1]);r(x+1,33,1,52,oak);
   r(x+9,30,1,4,ink);r(x-6,28,2,6,ink);
   if(dark)glow(x-8,35,15,'#fff09d91')
  }
  for(let i=0;i<2;i++)for(let x=0;x<480;x++){
   const t=(x-93)/219;
   p(x,31+i*3+46*t*(1-t),dusk)
  }
  // 从桥后折过来的白船。
  const x=211,y=86;
  poly(ink,x-42,y+4,x+38,y+4,x+30,y+13,x-35,y+13);
  r(x-36,y+6,69,3,red);panel(x-34,y-9,66,14,milk,paper,clay);panel(x-21,y-19,25,11,clay,cream,bark);
  r(x-13,y-24,2,6,ink);r(x-9,y-23,5,2,red);
  for(let u=-27;u<29;u+=7)r(x+u,y-5,4,5,dark&&u%3?gold:teal);
  for(let j=-19;j<1;j+=6)r(x+j,y-17,4,5,dark?gold:dusk);
  r(36,109,419,7,dusk);r(36,109,419,2,oak);r(36,116,419,12,bark);r(36,121,419,3,clay);
  // 窗扇、半截挡雨布和吊在横杆上的漏勺。
  for(let x of [0,56,173,330,407,458]){
   const w=x===0||x===458?30:10;
   r(x,0,w,131,ink);r(x+2,0,w-4,119,bark);r(x+4,0,2,119,oak)
  }
  r(0,0,480,9,ink);r(0,5,480,3,clay);r(0,0,480,1,milk);
  for(let x=0;x<480;x+=24){
   const col=x%48?dark?bark:scarlet:dark?'#d88d66':cream;
   r(x,8,24,10,col);oval(x+12,17,12,6,col);r(x+6,19,11,1,oak)
  }
  for(let j=0;j<3;j++){
   const x=354+j*18,h=60+j%2*13;
   r(x,19,3,h-23,ink);r(x+1,22,1,h-30,oak);r(x-1,27,5,5,clay);
   oval(x+1,h,j===1?9:6,9,ink);oval(x+1,h,j===1?7:5,7,j?oak:teal);
   r(x-3,h-6,3,4,cream);
   if(j===1)for(let i=0;i<9;i++)p(x-2+(i%3)*3,h-3+Math.floor(i/3)*3,bark)
  }
  r(0,123,480,131,grad(123,131,dark?'#895059':'#d4875d',cocoa,bark));
  for(let i=0;i<1260;i++){
   const y=124+rand(130);
   r(rand(480),y,1+rand(17),1,pick(['#6a173929','#ffd27432','#3c213a26']))
  }
  for(let y of [140,174,217,245]){r(0,y,480,2,bark);r(0,y+2,480,1,oak)}
  for(let x of [15,89,402,455])for(let y of [136,170,213,241]){oval(x,y,2,1,dusk);p(x,y,apricot)}
  // 拌菜的钵子和瓶里留长的葱。
  for(let i=0;i<2;i++){
   const x=15+i*32;
   panel(x,80+i*14,25,52-i*14,teal,jade,ink);r(x+3,90+i*14,17,24-i*6,cream);
   label(i?'盐':'葱',x+11,102+i*11,13,clay);
   r(x-1,77+i*14,27,6,plum);
   r(x,78+i*14,25,1,gold);
   if(i===0){
    for(let k=0;k<8;k++){
     const u=x+2+rand(21),v=x-14+rand(43),b=34+rand(35);
     line(u,79,v,b,teal,4);line(u+1,79,v+1,b+2,k%2?green:spring,2);r(v,b,4,2,cream)
    }
    path(jade,9,86,24,89,39,86,47,88);
    line(12,88,5,107,blue,2);line(11,88,16,103,blue,2)
   }
  }
  panel(416,81,50,41,clay,apricot,bark);
  for(let x=419;x<464;x+=5){const y=37+rand(27);line(x,95,x+rand(14)-6,y,pick([dusk,oak,milk]),3)}
  panel(414,89,53,25,scarlet,gold,bark);label('北栈',440,102,13,cream);
  r(0,233,480,21,'#361d4052');
  return canvas
 }
 const xs=[80,240,400],wide=[112,86,68],sides=[84,67,52],base=210;
 const vesselTypes=[
  [cocoa,apricot,scarlet,bark],['#24618b',jade,'#93e6ed',dusk],[milk,paper,cream,teal]
 ];
 function shape(i,cap){
  const w=wide[i],h=sides[i]+(cap===10||cap===7?14:0);
  return {w,h,x:xs[i],y:base-h}
 }
 function stream(g,x,y,stop,broth,q){
  if(q<=0||q>=1)return;
  const {r,p,line,oval}=g,color=broth?apricot:'#93e8ef';
  const width=round(4+sin(q*PI)*4);
  for(let z=0;z<stop-y;z+=2)r(x-round(width*.5)+sin(z*.3+q*18),y+z,width,3,color);
  line(x,y,x-1,stop,broth?cream:paper,2);
  for(let t=0;t<6;t++){
   const u=(q*3+t*.23)%1,dir=t%2?1:-1;
   r(x+dir*(4+u*18),stop-13*sin(u*PI),3,4,color)
  }
  oval(round(x),round(stop),round(7+sin(q*PI)*10),3,paper)
 }
 // 以嘴为原点，斜面上方留空的截面积决定倾角。
 function pose(v,i){
  const {x,y,w,h}=shape(i,v.cap[i]),m=v.motion,q=m?.q??0;
  const moving=m&&i===m.from,drink=m&&i===m.to;
  const dir=moving?Math.sign(m.to-i):1;
  const weight=ease(between(q,.26,.76));
  const before=v.fill[i]+(moving?m.litres:drink?-m.litres:0);
  const f=lerp(before,v.fill[i],weight)/v.cap[i];
  let dx=x+dir*w/2,dy=y,angle=0;
  if(moving){
   const move=q<.26?ease(q/.26):q>.76?ease((1-q)/.24):1;
   const b=shape(m.to,v.cap[m.to]);
   dx=lerp(dx,b.x-dir*(b.w/2-23),move);
   dy=lerp(dy,max(w+8,b.y-37),move);
   const height=h/w;
   angle=dir*move*(f>.5?atan(2*height*(1-f)):f>0?atan(height/(2*f)):PI/2)
  }
  return {x,y,w,h,dx:round(dx),dy:round(dy),dir,angle,f,weight,moving,drink}
 }
 function crock(g,i,o,v){
  const {c,r,line,path,poly,panel,oval}=g;
  const {w,h,f,dx,dy,angle,dir,moving,drink}=o,[dark,bright,trim,low]=vesselTypes[i];
  c.save();c.translate(dx,dy);c.rotate(angle);c.translate(dir>0?-w:0,0);
  if(i===0){
   for(const x of [-17,w-2]){
    panel(x,9,19,11,dusk,apricot,ink);
    r(x+3,11,13,3,cocoa)
   }
  }else{
   const x=w+1;
   r(x,12,20,6,ink);r(x,38,20,7,ink);r(x+15,14,7,27,ink);
   r(x,14,18,3,dark);r(x,40,18,3,dark);r(x+16,16,4,25,dark);
   r(x+9,12,11,2,'#93e6ed');r(x+16,14,5,7,blue);
   if(i===1)poly(ink,-12,0,0,0,2,13,-5,13)
  }
  panel(-4,-2,w+8,h+7,dark,bright,low);
  oval(w/2,h-1,w/2+3,6,low);
  r(-1,h-3,w+2,5,dark);
  r(3,3,w-6,h-10,'#362b4c');r(6,4,w-12,h-14,'#594164');
  // 看得见水位的剖面。正在倒的杯子里，水一直平着。
  if(f>0){
   const y=h-f*h,t=v.motion?.q||0;
   c.save();c.beginPath();c.rect(1,1,w-2,h-2);c.clip();
   const sine=sin(abs(angle)),cosine=cos(angle);
   const level=dy+(f*h*cosine<w*sine*.5?
    h*cosine-Math.sqrt(2*f*w*h*sine*cosine):(1-f)*h*cosine-.5*w*sine);
   const top=moving?max(dy,level):dy+y;
   const shade=v.round?['#ffe291','#f4963b','#c14837']:['#9ef5e4','#48b1b7','#287396'];
   c.setTransform(1,0,0,1,0,0);
   r(0,top,480,250,g.grad(top,max(10,base-top),...shade));
   const off=drink?sin(t*53):0;
   for(let n=0;n<5;n++){
    const a=round(off*(n%2===0?1:-1));
    r(o.x-w/2+n*23,top+a,24,4,shade[0])
   }
   r(0,top,480,2,paper);
   for(let k=0;k<23;k++){
    const x=o.x-45+(73*k)%98,yy=top+7+(k*43)%75;
    oval(round(x),round(yy),2+k%2,1,k%3?'#ffffff5a':shade[0])
   }
   c.restore()
  }
  const full=v.cap[i];
  for(let a=0;a<full;a++){
   const y=round(h*(1-(a+1)/full));
   r(4,y,9,2,dusk);r(4,y,7,1,cream);
   if(a%2===1)r(12,y,4,1,cream)
  }
  r(w-11,7,4,h-17,'#fff8cb57');r(w-6,7,2,h-16,'#ffe8ad6b');
  r(0,h-5,w,4,low);r(0,h-5,w,1,bright);
  r(-5,-4,w+10,7,ink);r(-4,-3,w+8,4,i===2?teal:low);
  r(-4,-3,w+8,1,cream);r(-3,-1,w+6,2,trim);
  // 两根蓝毛线。小瓶的线头绕在把上。
  if(i!==2){
   line(-2,h-9,w+1,h-9,teal,3);line(-1,h-8,w+1,h-8,'#93e6ed');
   const xx=w-17;
   oval(xx,h-8,5,4,teal);line(xx,h-8,xx+4,h+2,'#93e6ed',2);line(xx,h-7,xx-4,h+2,teal,2)
  }
  c.restore()
 }
 function view(c,v){
  const g=W.ink(c,923),{r,p,oval,line,panel,glow,label}=g,m=v.motion;
  c.imageSmoothingEnabled=false;
  c.drawImage(kitchen(v.round),0,0);
  const items=[0,1,2].map(i=>pose(v,i));
  for(const [i,o] of items.entries()){
   const x=o.x,lit=v.pick===i,mark=v.over===i;
   const shadow=lit||mark?'#ffdb74':'#4024468d';
   oval(x-3,base+6,round(o.w*.62),10,shadow);
   oval(x,base+5,round(o.w*.52),8,'#291533c6');
   if(lit||mark)glow(x,base-16,85,lit?'#ffe78885':'#76ffb853');
   if(!o.moving)crock(g,i,o,v)
  }
  if(m){
   const f=items[m.from],d=items[m.to];
   const stop=d.y+(1-d.f)*d.h;
   stream(g,f.dx,f.dy-1,max(f.dy+3,stop),v.round,f.weight);
   crock(g,m.from,f,v)
  }
  if(!m&&v.pick>=0){
   const o=items[v.pick];
   const x=o.x,y=o.y-23;
   panel(x-24,y-14,48,25,ink,gold,dusk);label('倒出',x,y-1,14,cream);
   g.poly(gold,x-8,y+13,x+9,y+13,x,y+20);
   if(v.over>=0&&v.pick!==v.over){
    const b=items[v.over],xx=b.x,yy=b.y-15;
    line(x+26*Math.sign(xx-x),y,xx,yy,cream,2);
    g.poly(cream,xx-7,yy,xx+8,yy,xx,yy+8)
   }
  }
  for(const [i,o] of items.entries()){
   const x=o.x,count=round(o.f*v.cap[i]);
   const right=count===v.goal[i];
   panel(x-45,220,91,29,right?teal:dusk,right?jade:gold,ink);
   label(count+' / '+v.cap[i],x-5,235,19,cream);
   if(right){line(x+27,233,x+31,237,paper,2);line(x+31,237,x+38,228,paper,2)}
  }
 }
 function table(g,night){
  const {grad,r,poly,line,oval,p,rand,glow}=g;
  for(let i of [0,1]){
   const x=i?344:134;
   oval(x,137,66,25,'#41224480');
   poly(ink,x-59,176,x-55,125,x-37,107,x-15,100,x+18,98,x+43,109,x+57,122,x+66,176);
   poly(i?blue:clay,x-55,172,x-50,127,x-34,111,x-13,104,x+17,102,x+39,112,x+54,125,x+61,172);
   for(let j=0;j<6;j++){
    if(i)line(x-44,123+j*8,x+43,126+j*8,jade,3);
    else for(let u=0;u<8;u++){
     const a=x-39+u*10,b=118+8*j;
     r(a,b,4,3,j%2?apricot:milk);p(a+2,b-1,cream);p(a-1,b+1,gold)
    }
   }
   poly(ink,x-18,96,x+22,99,x+4,128);
   poly('#ffad68',x-14,96,x+18,98,x+3,123);
   if(i){
    poly(teal,x-29,121,x+25,122,x+37,176,x-42,176);
    line(x+19,124,x+32,109,teal,6);line(x-27,123,x-32,111,teal,6);
    r(x-14,127,24,13,cream);r(x-9,129,14,4,red);r(x-6,134,10,3,apricot)
   }
  }
  // 左手捏着票纸的妈妈，这回终于没去摸漏勺。
  for(let k=0;k<12;k++){
   const v=k/12*PI*2;
   oval(round(132+32*cos(v)),round(77+28*sin(v)),15,14,ink)
  }
  oval(134,79,40,35,dusk);oval(139,84,33,31,ink);oval(139,84,31,29,'#ed8b59');
  oval(141,80,30,29,'#ffc180');oval(118,92,11,13,'#ffc180');
  oval(104,85,9,10,'#f39b69');oval(103,86,4,6,clay);r(101,95,6,6,cream);
  for(let k=0;k<8;k++){
   const x=97+k*10,y=58-round(sin(k*.4)*12);
   oval(x,y,14,14,ink);oval(x,y,11,11,k%2?dusk:'#443852');r(x-6,y-5,6,2,'#9b7283')
  }
  oval(106,64,13,12,ink);oval(98,68,8,7,dusk);
  line(109,49,121,60,'#d9ac92',3);line(109,52,116,59,'#988695',2);
  for(let x of [120,149]){
   oval(x+11,82,14,11,dusk);oval(x+11,82,12,9,milk);oval(x+11,82,10,8,'#ffc77c');
   line(x+5,84,x+9,80,ink,2);line(x+9,80,x+14,83,ink,2);r(x+2,76,4,3,cream)
  }
  r(143,79,5,2,dusk);line(107,77,119,81,dusk,2);
  r(120,93,10,3,'#ed825f');r(156,92,7,3,'#ed825f');r(145,88,4,2,cocoa);
  line(136,98,151,97,bark,2);r(138,99,11,3,red);r(137,97,12,2,paper);
  // 摊主摘了厨帽，耳朵后仍夹着点菜单的小铅笔。
  oval(346,76,42,39,ink);oval(341,80,37,36,ink);oval(341,80,34,33,'#e78a57');
  oval(338,77,33,32,'#ffac6c');oval(377,83,8,10,ink);oval(376,83,6,8,'#ffa468');
  for(let j=0;j<8;j++){
   const x=307+j*9,y=51-round(14*sin(j*.44));
   oval(x+4,y,13,13,ink);r(x,y-6,6,3,dusk)
  }
  poly(ink,302,51,362,38,383,69,366,81,356,57,347,68,343,57,329,66,326,60,312,66);
  r(365,63,10,15,ink);line(367,80,389,51,dusk,5);line(369,79,388,53,gold,3);
  r(384,56,4,3,red);
  for(let x of [311,339]){
   line(x,71,x+13,71,ink,3);r(x+2,78,5,7,ink);p(x+4,78,cream);r(x,88,9,3,orange)
  }
  r(325,89,4,2,cocoa);poly(bark,322,94,342,94,337,103,329,103);r(325,94,14,3,cream);r(329,100,7,3,red);
  r(346,94,3,2,cream);
  // 两人各占一边，筷子和汤碗都已经上桌。
  r(0,156,480,95,grad(156,90,oak,cocoa,bark));
  for(let y of [161,182,219]){r(0,y,480,2,bark);r(0,y+1,480,1,apricot)}
  for(let i=0;i<520;i++)r(rand(480),157+rand(86),2+rand(13),1,i%2?'#ffdfa92e':'#54224037');
  for(let [x,y,u,v] of [[89,132,114,168],[168,131,212,143],[300,132,284,166],[396,127,359,149]]){
   line(x-11,y-11,u-10,v-10,ink,23);line(x-9,y-9,u-8,v-8,milk,19);
   oval(u,v,13,12,ink);oval(u,v,11,10,x<240?'#ffc17e':'#f89c56');
   line(u-5,v-4,u+4,v-5,cocoa);line(u-4,v,u+6,v-1,cocoa)
  }
  line(366,141,334,183,ink,3);line(370,139,339,184,ink,3);
  line(367,141,334,183,gold,2);line(371,139,340,183,gold,2);
  line(205,140,173,183,dusk,5);line(206,141,173,183,jade,2);oval(173,179,7,4,blue);
  if(night){
   line(237,0,237,22,ink,3);
   poly(dusk,220,22,251,22,268,43,207,43);
   r(206,42,63,4,ink);r(212,41,51,2,gold);oval(237,47,11,9,cream);
   glow(237,48,61,'#ffca6d7a')
  }
 }
 function food(g,x,y,kind){
  const {r,p,line,oval,poly,rand}=g;
  oval(x+4,y+39,65,10,'#33163b7a');oval(x,y+35,28,9,ink);
  r(x-25,y+31,50,8,teal);r(x-20,y+36,39,3,blue);
  poly(ink,x-60,y,x+60,y,x+51,y+21,x+24,y+36,x-22,y+36,x-51,y+20);
  poly(cream,x-55,y+2,x+55,y+2,x+47,y+19,x+23,y+32,x-22,y+32,x-48,y+19);
  for(let i=0;i<7;i++){r(x-33+i*10,y+21,5,4,teal);p(x-31+i*10,y+20,teal)}
  r(x-25,y+28,52,2,blue);oval(x,y,61,19,ink);oval(x,y-1,58,17,paper);
  oval(x,y-1,55,15,teal);oval(x,y,53,13,milk);oval(x,y+1,50,12,orange);oval(x,y-2,47,9,gold);
  for(let i=0;i<22;i++){
   const u=x-37+rand(73),v=y-6+rand(12);
   r(u,v,rand(5)+2,2,i%2?apricot:cream)
  }
  for(let j=0;j<4;j++){
   const u=x-29+19*j,v=y-4+rand(8);
   oval(u,v,8,4,cocoa);oval(u,v-2,9,5,milk);
   line(u-6,v-2,u+2,v-5,paper,2);line(u-4,v-3,u-2,v-1,gold)
  }
  if(kind!==0)for(let i=0;i<22;i++){
   const u=x-37+rand(73),v=y-9+rand(17);
   if(kind===1){oval(u,v,3,2,green);r(u,v-1,2,2,spring)}
   else{r(u,v,5,4,apricot);r(u+1,v-1,3,4,paper);p(u+3,v,cream)}
  }
  for(let i=0;i<3;i++){
   const u=x-20+i*24;
   for(let j=0;j<31;j++){const xx=u+sin(j*.34+i*1.7)*4;r(xx,y-21-j,4,1,'#fffcda5c');p(xx,y-21-j,'#fffad47c')}
  }
 }
 function shoots(g){
  const {r,p,line,poly,oval,rand,panel}=g;
  for(let i=0;i<2;i++){
   const x=i?312:157;
   oval(x-10,222,67,11,'#3714396b');
   poly(ink,x-50,152,x+50,152,x+38,217,x-38,217);
   poly(i?clay:teal,x-47,155,x+47,155,x+36,214,x-35,214);
   r(x-31,208,59,3,ink);r(x-25,170,12,35,cream+'3d');
   panel(x-54,147,108,16,i?red:blue,gold,bark);
   r(x-49,151,99,4,bark);
   for(let n=0;n<16;n++){
    const dx=rand(66)-33;
    let u=x+dx,v=152;
    const h=rand(88)+36;
    for(let j=1;j<h;j++){
     if(i){
      const b=round(dx*j*.008)+round(sin(j*.08)*2);
      r(u+b,v-j,5,2,green);r(u+b+1,v-j,2,2,spring)
     }else{
      const w=u+round(j*dx*.016);
      if(j===h-1){oval(w,v-j,10,6,teal);oval(w,v-j-2,8,6,spring);p(w,v-j,cream)}
      r(w,v-j,3,1,green)
     }
    }
   }
   for(let n=0;n<5;n++)r(x-32+n*14,184,8,5,i?apricot:jade)
  }
  panel(208,159,55,65,teal,jade,ink);r(212,173,46,39,blue);
  r(214,175,6,35,jade);r(247,181,7,5,cream);r(240,192,4,4,cream);
  panel(204,154,63,7,teal,paper,ink);line(206,166,271,165,'#8dbfeb',3);r(262,164,9,15,teal);
  line(265,167,271,182,jade,2)
 }
 function dinner(s,n=s.got-1){
  const sheet=W.paperCanvas(480,254),c=sheet.getContext('2d'),g=W.ink(c,144);
  c.drawImage(kitchen(n),0,0);
  if(!n)shoots(g);
  else{
   table(g,n===2);food(g,157,183,s.taste[0]);food(g,320,182,s.taste[1]);
   g.panel(19,141,39,70,bark,apricot,ink);g.panel(27,123,24,24,clay,cream,ink);
   g.panel(25,159,27,33,milk,gold,red);g.label('醋',39,175,16,bark);
   g.oval(410,195,23,12,bark);g.oval(410,193,22,10,cream);g.oval(410,193,18,7,red);
   if(s.best[n]===(n===1?7:9))g.label('喜',410,193,11,cream)
  }
  g.r(0,232,480,22,ink);g.label(['浇葱、浇花，最后洗泥脚','第一桌 · 这回一起吃热的','打烊喽 · 两个掌勺的都下了班'][n],14,243,14,cream,'left');
  g.label(s.best[n]+' 次',465,243,14,gold,'right');
  return sheet
 }
 W.soupArt={view,dinner};
})();
