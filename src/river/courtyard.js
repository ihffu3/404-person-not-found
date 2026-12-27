'use strict';
// 桥湾家属楼。巷子朝东，天台隔着一条街能望见针织厂的灶间。
(()=>{
 const W=window.QCWorld ||= {};
 const scenes=W.scenery ||= {};
 const yard={
  spawn:[227,195],walk:[20,137,460,246],
  blocks:[[20,137,216,152],[253,137,460,147],[271,148,460,152],[20,153,42,167],
   [20,171,144,213],[333,170,460,212],[20,230,44,246],[406,233,460,246],[435,222,460,233]],
  spots:{paw:[142,106],mlk:[324,107],slv:[393,178],box:[89,187],glass:[63,100],exit:[422,106]},
  approach:{paw:[142,160],mlk:[324,163],slv:[393,223],box:[91,223],glass:[63,160],exit:[422,157]}
 };
 const roof={
  spawn:[230,197],walk:[21,145,459,246],
  blocks:[[21,145,162,154],[359,145,459,152],[258,145,278,147],[21,169,153,213],
   [325,167,459,215],[303,193,324,215],[21,232,45,246],[58,244,95,246],[372,237,459,246]],
  spots:{sht:[120,121],win:[314,98],sky:[213,46],rope:[72,182],shade:[391,175],exit:[437,118]},
  approach:{sht:[120,161],win:[314,155],sky:[213,151],rope:[72,223],shade:[391,225],exit:[437,159]}
 };
 const {sin,cos,round,min,max,abs,floor,sqrt}=Math;
 const ink='#241e41',plum='#49345a',paper='#fff6d2',sun='#ffe39a',ice='#c7faff',blue='#355a86';
 // 所有纹理使用独立的定值种子。虚光由渐变铺底，轮廓和线条按整数像素落笔。
 function pen(c,seed=328){
  const rand=n=>floor(((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)*n);
  const pick=a=>a[rand(a.length)];
  function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(round(x),round(y),round(w),round(h))}
  const p=(x,y,col)=>r(x,y,1,1,col);
  function l(x,y,u,v,col,w=1){
   const n=max(1,round(max(abs(u-x),abs(v-y))));
   if(y===v||x===u){r(min(x,u),min(y,v),abs(u-x)+w,abs(v-y)+w,col);return}
   for(let i=0;i<=n;i++)r(x+(u-x)*i/n,y+(v-y)*i/n,w,w,col);
  }
  function path(col,...a){
   for(let i=2;i<a.length;i+=2)l(a[i-2],a[i-1],a[i],a[i+1],col);
  }
  function poly(col,...a){
   const h=a.filter((_,i)=>i%2),last=max(...h);
   for(let y=Math.ceil(min(...h));y<last;y++){
    const xs=[];
    for(let i=0;i<a.length;i+=2){
     const j=(i+2)%a.length;
     if((a[i+1]>y)!==(a[j+1]>y))xs.push(round(a[i]+(a[j]-a[i])*(y-a[i+1])/(a[j+1]-a[i+1])));
    }
    xs.sort((a,b)=>a-b);for(let i=1;i<xs.length;i+=2)r(xs[i-1],y,xs[i]-xs[i-1]+1,1,col);
   }
  }
  function o(x,y,w,h,col){
   for(let i=-h;i<=h;i++){const k=round(w*sqrt(1-(i/(h+.18))**2));r(x-k,y+i,2*k+1,1,col)}
  }
  function band(x,y,w,h,...colors){
   const g=c.createLinearGradient(0,y,0,y+h);
   colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));r(x,y,w,h,g);
  }
  function glow(x,y,w,col,f=1){
   c.save();c.translate(round(x),round(y));c.scale(1,f);
   const g=c.createRadialGradient(0,0,0,0,0,w);
   g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
   r(-w,-w,w*2,w*2,g);c.restore();
  }
  function wire(x,y,u,v,dip,col){
   const h=i=>{const t=(i-x)/(u-x);return round(y+(v-y)*t+4*t*(1-t)*dip)};
   for(let i=x;i<=u;i++)p(i,h(i),col);
   return h;
  }
  function star(x,y,col,k=2){r(x-k,y,2*k+1,1,col);r(x,y-k,1,2*k+1,col)}
  function bevel(x,y,w,h,col,up,low){
   r(x,y,w,h,col);r(x,y,1,h-1,up);r(x,y,w-1,1,up);
   r(x+w-1,y,1,h,low);r(x,y+h-1,w,1,low);
  }
  return {c,r,p,l,path,poly,o,band,glow,star,wire,bevel,rand,pick};
 }
 function canvas(draw,seed){
  const image=document.createElement('canvas');image.width=480;image.height=270;
  draw(pen(image.getContext('2d'),seed));return image;
 }

 // 树冠分小团明暗。枝下留碎光，近处叶丛略偏蓝。
 const greens=['#193757','#245665','#3d7972','#79a671','#b6d57b'];
 const twilight=['#151935','#1b2143','#283459','#3b5275','#62769d'];
 function leaves(g,x,y,w,h,pal=greens){
  const {p,r,o,rand}=g;
  for(let pass=0;pass<3;pass++){
   for(let i=0;i<w*1.1;i++){
    const u=rand(2*w)-w,k=sqrt(1-u*u/(w*w)),v=round(k*(rand(h)-h*.48)-pass*h*.25);
    o(x+u,y+v,3+rand(5),2+rand(4),pal[pass]);
    for(let j=0;j<5;j++){
     const a=x+u+rand(15)-7,b=y+v+rand(9)-6;
     r(a,b,1+rand(4),2,pal[pass+1]);p(a+1,b-1,pal[pass+2]);
    }
   }
  }
 }
 function pot(g,x,y,k=1,dark=false){
  const {r,l,poly,o,rand,pick}=g,pal=dark?twilight:greens;
  const w=round(7*k),h=round(9*k);
  o(x,y,w+4,2,'#20193980');
  poly(ink,x-w-1,y-h,x+w+1,y-h,x+w-1,y+1,x-w+1,y+1);
  poly(dark?'#523758':'#b6534b',x-w,y-h,x+w,y-h,x+w-2,y,x-w+2,y);
  r(x-w+2,y-h,3,h-1,dark?'#a76165':'#ea895b');
  r(x-w-1,y-h-2,2*w+3,4,ink);r(x-w,y-h-1,2*w+1,2,dark?'#9c606e':'#e87a55');
  r(x-w,y-h-1,w,1,dark?'#eda57c':'#ffd188');
  for(let i=0;i<16;i++){
   const a=x+rand(w*4)-w*2,b=y-h-3-rand(h*2);
   l(x,y-h-2,a,b,pal[1],2);l(a,b,a+(a<x?-3:3),b-2,pick(pal.slice(1,4)),2);
   l(a,b-1,a+(a<x?-2:2),b-3,pal[4]);
   if(!(i%4)){o(a,b-3,2,2,pick(['#f66e72','#b94b67','#ff9b68']));r(a-1,b-4,2,1,sun)}
  }
 }
 function aerial(g,x,y,h,col){
  const {l,r}=g;r(x,y-h,1,h,col);l(x-11,y-h+4,x+12,y-h-2,col);
  for(let i=-9;i<=9;i+=6)l(x+i-2,y-h+round(1-i*.25)-3,x+i+2,y-h+round(1-i*.25)+3,col);
 }
 function town(g,x0,x1,y,night){
  const {r,p,rand,pick}=g;
  for(let j=0;j<3;j++){
   const fill=(night?['#805588','#55447c','#343465']:['#b8b3ba','#869fae','#5b7893'])[j];
   const shade=(night?['#724e80','#483c70','#292955']:['#a6a2af','#718ba3','#4b6086'])[j];
   for(let x=x0;x<x1;){
    const w=7+rand(15)+j*4,top=y-19-rand(20)+j*8;
    r(x,top,w,y-top,fill);r(x+w-4,top,4,y-top,shade);
    r(x-1,top,w+2,1,night?'#ea8c9766':'#ffefc1bb');
    if(rand(2))r(x+2,top-3,6,3,fill);
    if(!rand(5))aerial(g,x+w-6,top,9,shade);
    for(let a=x+2;a<x+w-4;a+=4)for(let b=top+3;b<y;b+=5){
     r(a,b,2,2,rand(3)?shade:pick(night?['#f99778','#ffe8a7','#79b0d7','#c894ae']:['#f0ca9e','#bed7d2','#ffe6b2']));
     if(night&&!rand(13))p(a,b,paper);
    }
    x+=w+1+rand(3);
   }
  }
 }
 function cloud(g,x,y,w,h,pal){
  const {o,r,rand}=g;
  const lobes=[];
  for(let i=0;i<w;i++){
   const a=rand(2*w)-w,b=round((1-abs(a)/w)*h*(.3+rand(8)*.1));
   lobes.push([x+a,y-b,4+rand(8),1+rand(4)]);
  }
  for(let j=0;j<pal.length;j++){
   for(const [a,b,u,v] of lobes){o(a+j*2,b+j*2,u,v,pal[j]);r(a-u,b+j*2,u*2,max(1,y-b),pal[j])}
  }
  for(let j=0;j<30;j++)r(x+rand(w*3)-w*1.5,y+rand(7),3+rand(20),1,pal.at(-1));
 }

 // 水泥板向后收窄，天光落在两幢楼之间。留出碎石、补丁、积水和粉笔跳房子。
 function tiles(g,night){
  const {r,l,p,path,poly,rand,pick,band,glow,o}=g;
  const rows=night?[133,143,155,170,188,210,236,267,305]:[111,119,129,141,157,176,199,226,257,298];
  if(night){
   band(0,133,480,137,'#685781','#564f83','#423d72','#272952');
   poly('#8871a577',176,134,308,134,425,270,42,270);
   glow(277,198,148,'#8f87ff45',.44);glow(432,162,69,'#f484726f',.53);
  }else{
   band(0,111,480,159,'#fff0b3','#f4c694','#dc9c83','#916f83');
   poly('#6a538683',0,111,216,111,12,270,0,270);
   poly('#423b7387',266,111,480,111,480,270,380,270);
   glow(233,151,117,'#fff4a995',.62);
  }
  const seam=night?'#221f4980':'#563e6466',lit=night?'#a7a9e86b':'#ffefb2c4';
  for(let j=0;j<rows.length-1;j++){
   const y=rows[j],v=rows[j+1],w=night?49+j*6:22+j*8;
   r(0,y,480,1,seam);r(0,y+1,480,1,lit);
   for(let i=-12;i<12;i++){
    const a=i+(j%2)*.5,x=round(230+a*w),u=round(230+a*(w+(night?6:8)));
    if(x< -90||x>500)continue;
    l(x,y+1,u,v-1,seam);l(x-1,y+2,u-1,v-1,lit);
    if(!rand(3))poly(pick(['#fbcbd619','#211d5015']),x+1,y+2,x+w-2,y+2,u+w+3,v,u+1,v);
    if(!rand(5))path(seam,x+3,y+2,x+7,y+4,x+4,y+6,x+13,y+8);
   }
  }
  for(let i=0;i<1100;i++){
   const x=rand(480),y=rows[0]+rand(270-rows[0]);
   r(x,y,1+rand(4),1,pick([lit,seam,'#f1dcc83a','#42295922']));
   if(!rand(9))p(x+3,y+1,lit);
  }
  if(!night){
   const chalk='#fff3cebd';
   for(let j=0;j<5;j++){
    const y=162+j*10,x=256+j*7;
    for(const k of j%2?[0]:[-8,8]){
     path(chalk,x+k,y,x+k+15,y,x+k+22,y+9,x+k+7,y+9,x+k,y);
     if(!k){r(x+9,y+3,2,4,chalk);r(x+8,y+6,5,1,chalk)}
     else o(x+k+11,y+4,2,1,j===4?'#cf695c':'#f8d670');
    }
   }
   poly('#32285869',22,249,37,241,245,170,139,214,126,218);
   l(0,232,174,174,'#4b346075',2);l(0,241,177,177,'#4b346050');
  }
 }
 function wet(g,x,y,w){
  const {r,rand,pick,glow,l}=g;
  for(let i=-7;i<=7;i++){
   const width=round(w*sqrt(1-(i/8)**2)),a=x-width+rand(6);
   r(a,y+i,2*width-rand(8),1,'#6a659061');
   if(i!==7)r(a,y+i,2*width-3-rand(6),1,pick(['#86b4c9','#90b6c7','#c6c9be']));
  }
  l(x-w+9,y+2,x+w-9,y-2,'#fff2c9');
  for(let i=0;i<18;i++)r(x+rand(w*2)-w,y-6+rand(14),rand(12)+2,1,pick([paper,'#2673978c',sun]));
  glow(x,y,w,'#fff1ac99',.25);
 }

 // 巷心给清晨的太阳和桥留一道口。两栋楼的侧面、排水管都朝这道口收。
 function lane(g){
  const {r,p,l,o,path,poly,band,glow,wire,rand,pick}=g;
  band(0,0,480,120,'#409ac4','#8bd7df','#fff2bd','#f9b189');
  cloud(g,198,32,32,16,['#ffffd9','#f2ecd1','#bce2e4']);
  cloud(g,270,50,29,17,['#fffedd','#fff2c7','#ffdfaf']);
  W.hourSky?.(g.c,'yard',g.phase);
  town(g,174,295,103,false);
  r(198,101,100,11,'#8bb9c3');r(202,103,98,2,'#ffe2a2');
  for(let x=205;x<275;x+=3)r(x,104+rand(6),1+rand(5),1,pick(['#fff0c1','#6c8ca2']));
  if(!g.phase||g.phase==='morning'){
   glow(230,52,67,'#fff6bbce');glow(230,52,38,'#fff2a9dc');
   o(230,52,13,13,'#fff5ba');o(230,52,11,11,'#ffffe0');
   for(let i=0;i<9;i++)r(213+rand(22),52+rand(10),10+rand(23),1,'#fff9d4bb');
  }else for(let i=0;i<9;i++){rand(22);rand(10);rand(23)}
  for(let x=208;x<=266;x+=10)r(x,103,1,8,blue);
  r(199,103,80,1,'#5c6690');r(199,102,80,1,paper);r(205,110,73,1,'#9e7776');
  tiles(g,false);wet(g,184,177,25);wet(g,308,228,32);
  for(const mirror of [false,true]){
   g.c.save();if(mirror){g.c.translate(480,0);g.c.scale(-1,1)}
   const edge=mirror?190:177,tail=mirror?217:211;
   poly(mirror?'#dda177':'#a27782',edge,0,tail,48,tail,117,edge,141);
   poly(mirror?'#ffce8c':'#cf8980',edge,0,tail,48,tail,79,edge,68);
   for(let i=0;i<3;i++){
    const x=edge+i*9+3,h=i*11;
    poly('#615578',x,16+h,x+5,23+h,x+5,47+h*.65,x,42+h*.65);
    l(x+2,21+h,x+2,42+h*.65,'#6cabbb',2);
    poly('#594969',x,72+i*2,x+5,73+i*2,x+5,98-i*2,x,101-i*2);
    l(x+1,73+i*2,x+1,95-i*2,'#648596',2);
   }
   for(const [y,v] of [[51,73],[56,77],[124,108],[138,116]]){
    l(edge,y,tail,v,plum,2);l(edge,y,tail,v,mirror?sun:'#e8a678');
   }
   r(tail-1,44,2,73,'#9c6d69');r(tail-1,44,1,73,sun);
   l(edge-2,141,tail+2,118,plum,2);l(edge-2,142,tail+2,119,'#fff0b9');
   for(let x=0;x<4;x++){
    const y=100+x*6;
    l(edge+9,y,edge+21,y-2,'#73576a');p(edge+19,y-2,sun);
   }
   leaves(g,tail-6,90,10,11,greens);leaves(g,edge+8,117,11,9,greens);
   g.c.restore();
  }
  r(200,44,3,82,plum);r(202,44,1,80,'#ffd899');r(194,47,15,2,plum);
  for(let x=195;x<=207;x+=4)r(x,44,2,4,ink);
  for(const [x,y,u,v,k] of [[170,-3,304,24,17],[169,3,309,26,23],[165,24,200,46,6],[200,46,307,14,20],[202,47,304,21,22],[203,48,265,78,6]])wire(x,y,u,v,k,'#453e64');
  for(let i=0;i<2;i++){
   const x=212+6*i,y=49+1*i;
   o(x,y,2,2,plum);r(x-1,y-3,2,3,ink);l(x+1,y,x+4,y,ink);
  }
  if(g.phase!=='night')glow(228,57,57,'#fff5a756');
  // 一路到台阶的砖沿，楼底有几块被树荫压暗的地方。
  for(const [x,w] of [[0,178],[290,190]]){
   r(x,139,w,7,'#8c6976');r(x,140,w,2,'#ecc183');r(x,138,w,2,'#ffdea2');
   for(let i=x+7;i<x+w;i+=16)r(i,140,1,5,plum);
   r(x,145,w,3,'#4730596b');
  }
  for(let i=0;i<120;i++){
   const x=rand(480),y=151+rand(115);
   if(abs(x-235)<74+rand(70)&&y<234)continue;
   o(x,y,1+rand(8),1+rand(2),pick(['#26295333','#fff2a92a','#40306145']));
   if(i%3===0)l(x,y,x+3,y-1,'#e1a957',2);
  }
 }
 function wall(g,x,w){
  const {r,p,rand,pick,band}=g;
  band(x,0,w,139,'#e0a278','#ffd699','#efb480','#ce8870');
  for(let y=4;y<136;y+=7)for(let a=x+2-rand(6);a<x+w-14;a+=14){
   if(!rand(4))r(a,y,13,6,pick(['#b3605844','#de7a574d','#ffeab744']));
   if(!rand(4))r(a,y,13,1,'#fff3b74f');
  }
  for(let i=0;i<w*2;i++)r(x+rand(w-3),rand(135),rand(4)+1,1,pick(['#974a4c46','#fff3b878']));
  r(x,118,w,21,'#7e6578');r(x,118,w,2,'#ffd18d');r(x,121,w,1,'#60526a');
  for(let i=0;i<w;i++){const a=x+rand(w-6),b=122+rand(15);r(a,b,rand(6)+1,1,'#b68a84');p(a,b,'#64566d')}
  r(x,135,w,4,plum);r(x,135,w,1,'#ba7974');
 }
 function pipe(g,x,y,h,dark=false){
  const {r}=g;
  r(x+3,y,5,h,'#3f24555a');r(x,y,5,h,ink);r(x+1,y,3,h,dark?'#625489':'#ac7980');
  r(x+1,y,1,h,dark?'#f59e83':'#ffda98');
  for(let i=y+9;i<y+h;i+=34){r(x-1,i,7,4,ink);r(x,i,5,2,dark?'#8e82b3':'#f0b97b')}
 }
 function windowPane(g,x,y,w,h){
  const {r,poly,band}=g;
  r(x-2,y-2,w+6,h+8,'#a8645d');r(x-2,y-2,w+4,h+5,ink);
  band(x,y,w,h,'#444773','#5a90af','#b4d5c8');
  poly('#beeeda54',x,y+h*.5,x+w*.4,y,x+w*.7,y,x,y+h);
  for(let i=x+4;i<x+w;i+=8){r(i,y,1,h,plum);r(i+1,y,1,h,'#9fb6be')}
  r(x,y+5,w,1,ink);r(x,y+6,w,1,'#ede6be');
  r(x-5,y+h+2,w+10,4,plum);r(x-5,y+h+1,w+10,2,sun);
 }
 function balcony(g,x,y,w){
  const {r,l}=g;
  r(x,y+1,w,9,'#552e506b');r(x,y-2,w,7,plum);r(x+2,y,w-3,3,'#b8665d');r(x,y-2,w,2,sun);
  for(let i=x+3;i<x+w;i+=6){
   r(i,y-14,2,12,plum);r(i,y-14,1,11,'#da966d');
   if((i-x-3)%12===0)l(i+1,y-4,i+6,y-11,'#855364');
  }
  r(x,y-15,w,2,ink);r(x,y-16,w,1,paper);
 }
 // 理发店玻璃里的那张小纸来自对街，和实物共用爪印与猫的图案。
 function tabbyPrint(g,x,y,red){
  const {r,o}=g;
  o(x,y+2,2,1,red);r(x-1,y+1,3,2,red);
  for(const a of [-3,0,3])r(x+a-1,y+(a?-1:-2),2,2,red);
 }
 function paperCat(g,x,y,col,k=0){
  const {r,l,p}=g;
  r(x,y,5,4,col);p(x,y-1,col);p(x+4,y-1,col);
  r(x+3,y+2,7,3,col);l(x+9,y+2,x+12,y+k-1,col);
  for(let j=0;j<2;j++){
   l(x+4+j*4,y+4,x+4+j*4+(k%3-1)*(j?2:-2),y+6,col);
  }
  p(x+1,y+1,paper);
 }
 function notice(g,x,y,done){
  const {r,p,o,poly}=g;
  if(done){
   for(let i=0;i<4;i++){
    const a=x-13+(i%2)*23,b=y+floor(i/2)*18;
    r(a+2,b+2,21,16,plum);r(a,b,21,16,i===3?'#c9ead8':paper);
    paperCat(g,a+4,b+4,'#665071',i);
    r(a+4,b+12,13,1,'#e4b279');r(a+9,b-1,3,3,'#df4852');p(a+9,b,paper);
   }
   return;
  }
  r(x+2,y+2,22,31,'#281c3d88');r(x,y,22,31,paper);
  r(x+9,y+4,10,2,'#ae5149');r(x+10,y+7,8,1,'#c38b71');
  tabbyPrint(g,x+4,y+4,'#df3e4f');o(x+11,y+15,8,6,'#f7cc92');
  paperCat(g,x+5,y+12,'#6a4656');
  for(let i=0;i<3;i++)r(x+3,y+23+i*2,i===2?10:16,1,'#ae795f');
  poly('#dbb184',x+21,y+25,x+21,y+31,x+15,y+31);
 }
 function barber(g,done){
  const {r,l,o,p,band,bevel,poly,glow,path}=g;
  r(2,45,106,94,plum);r(5,75,99,59,'#513750');
  // 玻璃门上沿是卷帘，门后暖色的灯映在朝北的冷玻璃上。
  r(10,78,88,58,ink);band(13,80,82,53,'#36416a','#41799a','#92c5c5');
  for(let x=13;x<=90;x+=13){r(x,79,9,3,'#618eac');r(x,84,11,2,'#f3c79380')}
  r(16,102,21,24,'#384762');r(17,104,16,17,'#476883');r(13,123,82,9,'#5e7b90');
  for(let i=0;i<3;i++){r(18+5*i,115-i*2,3,6+i*2,'#ffc88f');p(19+5*i,114-i*2,paper)}
  r(55,100,30,23,'#345877');
  for(let i=0;i<3;i++)for(let j=0;j<2;j++){
   r(56+i*9,101+j*10,8,9,'#528e92');r(57+i*9,103+j*10,6,1,'#304966');
  }
  if(!done){
   r(62,98,12,18,'#dddcb5');r(64,103,8,7,'#76a5a6');r(64,112,8,1,'#72889a');
   r(67,105,4,3,blue);p(70,104,blue);p(69,100,'#d75c68');r(68,100,3,2,'#d75c68');
  }else for(let i=0;i<4;i++)r(57+i%2*12,101+floor(i/2)*10,10,8,'#efcf99');
  poly('#c0ffff55',13,112,39,80,50,80,13,126);
  poly('#f5fff954',44,117,75,80,80,80,44,124);
  poly('#ceffff6e',54,132,94,84,94,96,64,132);
  l(72,129,94,103,'#e7ffeb8a');
  for(const x of [11,39,86,94]){
   r(x,78,4,57,ink);r(x+1,79,2,55,'#837386');r(x+1,79,1,54,'#f7c99a');
  }
  r(42,89,46,2,plum);r(40,129,50,6,plum);r(43,129,43,2,'#d39479');
  r(78,104,4,13,ink);r(79,104,2,12,sun);p(79,105,paper);
  r(33,135,64,5,ink);r(33,135,64,2,'#facb94');r(35,137,59,2,'#a26969');
  // 店招用手排点阵，避免依赖系统字体。
  r(9,41,90,27,ink);bevel(11,43,86,23,'#175568','#98cfc2','#0e374c');
  r(14,45,80,1,'#3c8b8e');r(15,61,78,1,'#3c8b8e');
  const glyphs=[
   ['11110111111','01000100101','01000100101','01000111111','11100100101','01000100101','01000111111','01000001000','01110111110','11000001000','00001111111'],
   ['00010001000','01010000100','10010000000','11111111111','00100000000','00111111100','01010001000','01001010000','10000100000','00011011000','01100000111']
  ];
  glyphs.forEach((a,i)=>a.forEach((s,j)=>[...s].forEach((bit,k)=>{if(bit==='1')r(42+i*18+k,48+j,1,1,paper)})));
  for(const y of [51,57]){o(25,y,3,3,paper);o(25,y,2,2,'#175568')}
  l(28,51,37,57,paper);l(28,57,37,50,paper);
  for(let j=0;j<4;j++)l(77+j*4,56,80+j*4,50,j%2?'#eda585':paper,2);
  poly('#49274d78',3,64,106,64,119,90,8,90);
  for(let i=0;i<11;i++){
   const x=i*10;
   poly(i%2?'#d65852':'#ffedbc',x+4,64,x+13,64,x+9,75,x,75);
   r(x,75,10,4,i%2?'#b3454c':'#f5bc8b');r(x+1,79,8,1,plum);r(x,74,10,1,i%2?'#ff9d68':paper);
  }
  r(3,63,110,2,ink);r(4,63,108,1,sun);
  r(95,89,11,40,ink);r(96,90,9,38,'#515677');
  for(const y of [91,120]){bevel(92,y,14,5,'#606f8e',ice,ink);r(94,y+1,4,2,'#efecbb')}
  o(99,88,5,4,ink);o(99,88,4,3,sun);p(98,87,paper);glow(98,88,12,'#ffcc6966');
  // 右边一排信箱。白纸用四枚图钉压住。
  r(112,79,61,50,'#60354f8a');r(110,77,61,50,ink);
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
   const x=112+i*14,y=79+j*15;
   bevel(x,y,14,15,'#32696f','#92c9ae','#183b56');
   r(x+2,y+3,10,2,ink);r(x+3,y+7,6,3,'#d6c694');r(x+4,y+8,4,1,plum);p(x+10,y+8,sun);
  }
  path('#7f474d',109,77,115,73,170,73,173,77);
  r(108,75,65,3,ink);r(109,75,63,1,'#7eaf98');
  notice(g,131,84,done);r(117,137,44,2,'#46314a55');
 }
 function bottle(g,x,y,buttons=false){
  const {r,p}=g;
  r(x-3,y-9,7,10,ink);r(x-2,y-12,5,4,ink);
  r(x-2,y-8,5,8,buttons?'#7cb9c8':paper);r(x-1,y-11,3,4,'#b3e4dd');
  r(x-2,y-12,5,2,buttons?sun:'#ed755c');r(x-2,y-8,1,5,'#ffffff');
  if(buttons){
   for(let k=0;k<5;k++){r(x-1+k%2*2,y-2-k,2,2,['#ef7560',sun,'#65ad79','#f3f3d9','#664d94'][k])}
  }else{r(x-2,y-6,5,3,'#436f99');p(x,y-5,paper)}
 }
 function dairy(g,done){
  const {r,p,o,l,bevel,poly}=g;
  r(296,88,61,39,'#77375473');
  for(let i=0;i<3;i++){
   const x=293+i*21,y=87;
   const [base,hi,shade]=[['#426dae','#8ad1dd','#3c426f'],['#cf4d54','#ff9782','#863f56'],['#368574','#99c76d','#244b5b']][i];
   r(x,y,21,35,ink);bevel(x+1,y+1,19,33,base,hi,shade);
   r(x-1,y-2,23,4,ink);r(x,y-1,21,2,hi);
   const open=i===1&&done;
   if(open){
    r(x+2,y+13,17,18,ink);r(x+3,y+15,15,15,'#62425d');
    bottle(g,x+7,y+29,true);bottle(g,x+14,y+29,true);
    r(x+2,y+30,17,2,hi);
   }else{
    r(x+3,y+4,15,22,shade);bevel(x+4,y+5,13,20,base,hi,shade);
    r(x+5,y+21,11,2,shade);for(let j=0;j<3;j++)r(x+5+j*4,y+28,2,3,ink);
   }
   const a=x+10,b=y+(open?6:13);
   if(open){r(x-2,y-4,25,16,ink);bevel(x-1,y-3,23,14,'#ef7e73','#ffd49e',shade)}
   o(a,b,6,6,shade);o(a,b-1,5,5,paper);
   if(i===0){l(a,b-5,a,b+2,blue);poly('#61a8ae',a-4,b+1,a-1,b-3,a-1,b+1);r(a-3,b+2,7,1,plum)}
   if(i===1){
    for(const s of [-1,1]){
     r(a+(s>0?0:-3),b+s*3-2,4,2,'#e33846');
     r(a+s*3-1,b+(s>0?-4:-1),2,4,'#e33846');
    }
    r(a-1,b-2,3,3,'#bf344e');p(a,b-1,sun);
   }
   if(i===2){o(a,b,3,3,'#f6ab48');r(a-1,b-4,3,3,'#f6ab48');r(a+1,b-5,2,2,'#568862')}
  }
  r(291,122,67,3,plum);r(290,122,66,1,sun);
  if(done){
   r(302,132,43,8,ink);bevel(303,133,41,6,'#806474','#facd8a','#554362');
   for(let i=0;i<4;i++)bottle(g,308+i*9,132,true);
  }else{
   r(306,128,31,11,ink);bevel(307,129,29,9,'#367187','#7cc7bb','#314361');
   for(let i=0;i<3;i++)bottle(g,312+i*9,134);
   r(308,132,27,5,'#49828e');r(308,132,27,1,'#9fc9c2');
  }
 }
 function bike(g){
  const {r,l,p,o,path}=g;
  o(190,148,30,3,'#2119426c');
  for(const x of [177,205]){
   o(x,139,10,10,ink);o(x,139,8,8,'#a9bdbe');o(x,139,7,7,'#8a7480');
   for(let j=0;j<8;j++)l(x,139,x+7*cos(j*.785),139+7*sin(j*.785),'#c6c6b6');
   o(x,139,2,2,ink);p(x,139,paper);
  }
  const frame=[177,139,182,121,184,125,196,125,205,139,191,139,182,126,191,139,196,125,195,120];
  for(let j=2;j<frame.length;j+=2)l(frame[j-2],frame[j-1],frame[j],frame[j+1],ink,2);
  path('#56aaa5',...frame);r(191,119,10,4,ink);r(192,119,8,1,'#db935b');
  r(180,117,7,3,ink);r(179,116,6,1,ice);r(168,120,13,8,ink);
  r(169,121,11,6,'#577aa8');
  for(let j=0;j<3;j++){r(169+j*4,121,1,6,'#b6dcf3');r(169,121+j*2,11,1,'#b6dcf3')}
  r(200,126,15,3,ink);r(201,126,13,1,'#ffbc7f');
  o(191,139,3,3,ink);o(191,139,2,2,'#8891a2');l(191,139,194,144,ink);r(192,143,5,2,ink);
 }
 function steps(g,x,y,night){
  const {r,l,poly,band,glow,bevel}=g;
  r(x-4,y-6,60,66,ink);
  band(x,y,52,57,night?'#ffc272':'#4d3e64',night?'#b65152':'#846173','#31264d');
  r(x+12,y+3,23,15,plum);band(x+14,y+4,19,13,'#fff7b0','#f89a5e');
  r(x+23,y+4,1,13,'#864754');r(x+14,y+9,19,1,'#864754');
  poly('#20193699',x,y,x+11,y+3,x+11,y+44,x,y+56);
  poly('#42244c83',x+52,y,x+40,y+3,x+40,y+47,x+52,y+56);
  for(let i=0;i<7;i++){
   const a=x+12-i*2,b=y+22+i*5,w=28+i*4;
   r(a,b,w,5,ink);r(a+1,b+1,w-2,3,night?'#a25865':'#80677b');
   r(a,b,w,1,night?'#ffd48a':'#f1ad7a');
  }
  for(const j of [0,1]){
   const a=x+(j?50:1),s=j?-1:1;
   for(let i=0;i<5;i++)r(a+i*s*3,y+39-i*7,2,15,ink);
   l(a,y+37,a+12*s,y+9,ink,3);l(a,y+37,a+12*s,y+9,sun);
  }
  bevel(x-7,y+57,66,4,night?'#994e62':'#c68168',sun,plum);
  r(x-9,y-8,70,6,ink);r(x-8,y-8,68,2,night?'#d98d84':'#ffd387');
  r(x+19,y-3,14,3,ink);r(x+20,y-2,12,2,paper);glow(x+26,y+1,29,'#ffa25691');
  bevel(x+15,y-21,22,12,'#305870','#88cab8',ink);
  // 八号楼的蓝底搪瓷门牌。
  for(let i=0;i<3;i++)r(x+24,y-19+i*3,5,1,paper);
  for(let i=0;i<2;i++)r(x+23+i*5,y-18,1,5,paper);
  r(x+18,y-16,2,1,sun);r(x+33,y-16,2,1,sun);
 }
 // 把布的每一行沿风向错开，夹子夹住的上缘保持固定。
 function linen(g,x,y,w,h,t,night,quilt=false){
  const {r,p,l}=g;
  const [cloth,shine,fold,hem,shade]=night?
   ['#a1b0e3','#d7e8fc','#7f83c1','#4261a0','#555895']:
   ['#fff3d5','#fffde1','#ffcb9e','#477ca2','#d38e7a'];
  const swing=i=>round(i/h*(sin(t*1.8+x*.05+i*.084)*2.5+1));
  for(let i=0;i<=h;i++){
   const a=x+swing(i),b=y+i;
   r(a-1,b,w+2,1,plum);r(a,b,w,1,cloth);r(a+1,b,2,1,shine);
   r(a+w-4,b,4,1,fold);p(a+w-1,b,shade);
   for(let j=8;j<w-8;j+=14){
    const z=a+j+round(sin(t+i*.17)*i/h*2);
    r(z,b,3,1,fold);r(z+3,b,2,1,shine);
   }
   if(quilt){
    r(a+4,b,2,1,hem);r(a+w-7,b,2,1,hem);
    if(i%10<5)for(let j=10;j<w-7;j+=12){
     const size=2-abs(2-i%10);r(a+j-size,b,1+2*size,1,night?'#6685bd':'#d96e65');
    }
   }
   if(i===0||i===h||i===h-3)r(a,b,w,1,hem);
  }
  for(const j of [4,w-6]){
   l(x+j,y-3,x+j+1,y+3,plum,3);l(x+j+1,y-3,x+j+2,y+3,night?'#ee8977':'#c55b43');
  }
 }
 function tenement(g,done){
  const {r,l,wire,poly,band,glow,rand}=g;
  lane(g);wall(g,0,177);wall(g,290,190);
  for(const [x,w,h] of [[9,42,33],[68,33,33],[117,44,52],[301,46,41],[367,34,41],[423,38,41]]){
   windowPane(g,x,-5,w,h);
  }
  pipe(g,170,0,136);pipe(g,362,0,137);pipe(g,473,0,133);
  for(const [x,y,w] of [[0,35,107],[108,59,60],[290,46,73],[366,46,113]]){
   balcony(g,x,y,w);
  }
  for(const [x,y,k] of [[19,20,.8],[85,22,.8],[154,45,.8],[378,32,.8],[454,32,.8]])pot(g,x,y,k);
  // 窗机和套在它外面的滴水管。
  r(293,49,44,24,'#672e5259');r(295,51,39,20,plum);r(296,52,37,17,'#b68a79');
  r(297,52,34,15,'#f5d3a2');g.o(307,59,7,7,plum);g.o(307,59,6,6,'#8d8392');
  for(let i=0;i<5;i++){r(301,54+2*i,13,1,'#edd4af');r(316,55+2*i,12,1,'#986b6c')}
  g.path('#68425b',331,64,341,64,345,69,345,76,361,76);
  r(352,58,7,11,'#af5e5c');r(353,59,5,9,sun);r(354,60,3,5,plum);
  barber(g,done.paw);dairy(g,done.mlk);steps(g,396,81,false);
  // 旧报箱下的小雨篷。
  poly(ink,288,73,359,73,362,80,286,80);
  poly('#498875',289,74,358,74,360,79,287,79);
  for(let x=290;x<=354;x+=6)l(x,74,x-2,78,'#8fc194',2);
  r(285,79,77,3,plum);r(285,79,77,1,sun);
  wire(359,12,487,9,7,plum);
  r(377,79,10,39,'#87424e66');r(376,78,10,35,'#9f314b');r(377,79,8,33,'#d8514c');
  for(let i=0;i<5;i++){r(379,82+i*6,4,1,sun);r(380+i%2,81+i*6,1,4,sun);r(378,84+i*6,5,1,sun)}
  for(const [x,y,k] of [[9,143,1.4],[116,144,.76],[148,143,.6],[284,144,.8],[365,142,1],[382,144,.7],[463,145,1.2]])pot(g,x,y,k);
  bike(g);
  for(let j=0;j<32;j++){
   const x=rand(70)+12,y=140+rand(18);g.o(x,y,rand(8)+1,1,'#35224b46');
  }
  for(const [x,y,w,h] of [[-4,25,27,29],[24,9,40,24],[76,-3,26,17],[108,-4,14,10],[485,64,15,29],[461,9,41,18],[420,-6,29,15],[307,-4,18,9]])leaves(g,x,y,w,h);
  for(let i=0;i<18;i++){
   const x=i*5+rand(5),y=8+rand(22);
   l(x,y,x-4,y+8,'#335e66');r(x-6,y+7,3,3,'#5e9273');r(x-5,y+7,1,1,'#e3d473');
  }
  wire(-5,-9,181,12,17,ink);wire(300,-4,480,12,10,plum);
  // 两边的投影把木架和纸箱压在地上。
  poly('#35234f7a',0,183,146,199,134,214,0,221);
  poly('#2d204584',334,202,442,181,480,184,480,220,397,214);
  band(0,0,480,270,'#3c24501c','#ffb33e0c','#ef9f3a09','#28173726');
  glow(221,70,96,'#fff8bd3a');
 }
 function cartons(g){
  const {r,l,poly,bevel,o,rand}=g;
  function carton(x,y,w,h,open){
   r(x,y,w,h,ink);bevel(x+1,y+1,w-2,h-2,'#c98156','#ffe6a1','#8d4c4f');
   r(x+3,y+2,w-6,1,'#f2ac6c');r(x+3,y+h-4,w-8,2,'#b0634e');
   r(x+w-8,y+1,5,h-2,'#a45649');r(x+w-8,y+1,1,h-2,'#844952');
   if(open){
    poly(ink,x,y,x+4,y-9,x+w+2,y-9,x+w-1,y);
    poly('#753c4b',x+2,y,x+5,y-8,x+w,y-8,x+w-2,y);
    poly(ink,x-1,y,x+w-7,y,x+w-12,y+9,x-6,y+9);
    poly('#f4bb72',x,y+1,x+w-9,y+1,x+w-13,y+8,x-5,y+8);
    poly(ink,x+w-8,y,x+w+3,y-8,x+w+9,y-1,x+w-2,y+6);
    poly('#ce7a57',x+w-6,y,x+w+3,y-6,x+w+7,y-1,x+w-2,y+5);
   }else{
    poly(ink,x,y,x+7,y-5,x+w+4,y-5,x+w,y);poly('#f0b974',x+2,y,x+8,y-4,x+w+2,y-4,x+w-1,y);
    r(x+11,y,6,h-1,'#fdca81');l(x+11,y-1,x+17,y-4,sun,3);
   }
   r(x+7,y+h-11,13,7,paper);r(x+9,y+h-9,9,1,'#be6c55');r(x+9,y+h-7,6,1,'#944c4b');
  }
  carton(12,188,41,24,false);carton(58,187,45,25,true);
  r(102,193,34,15,plum);
  for(let i=0;i<7;i++){
   const x=100+rand(4),y=192+i*2;
   r(x,y,33,2,i%2?'#b8978c':'#dcba99');r(x+2,y,26,1,'#ffe2b7');
  }
  l(110,190,113,207,plum,2);l(122,190,125,207,plum,2);
  r(111,191,11,1,'#ae604d');r(99,206,40,3,ink);
  o(112,186,5,4,ink);o(112,186,3,2,'#afa1a4');o(121,186,5,4,ink);o(121,186,3,2,'#afa1a4');
  l(115,188,126,192,ink,2);l(119,188,110,192,ink,2);
  pot(g,5,213,1.5);
 }
 function balance(g,done){
  const {r,l,bevel,poly,o,p}=g;
  for(const x of [344,441]){
   r(x-3,152,6,58,ink);r(x-2,152,3,57,'#994e48');r(x-2,153,1,56,'#ffca75');
   r(x-7,206,16,5,ink);bevel(x-6,207,14,3,'#965353','#da855a','#673953');
   l(x,172,x+(x===344?15:-15),154,ink,4);l(x+1,172,x+(x===344?16:-14),154,'#ad6655',2);
  }
  r(336,151,115,7,ink);bevel(337,152,113,5,'#ac5c42','#ffc57b','#703648');
  for(let i=0;i<10;i++)r(341+i*11,154,3+i%6,1,'#d58355');
  // 秤纽挂住同一个支点。旧熨斗被认领以后，秤砣回到端平的一格。
  o(377,160,5,5,ink);o(377,160,4,4,'#d68148');o(377,160,2,2,plum);
  l(377,162,372,172,ink,2);l(377,162,383,172,ink,2);
  const dy=x=>done?0:round((377-x)*.14), y=x=>172+dy(x);
  for(let x=351;x<=432;x++){
   const b=y(x);
   r(x,b-2,1,7,ink);r(x,b-1,1,5,'#ac5441');r(x,b-1,1,1,'#ffe791');p(x,b+3,'#7a3a4e');
   if(x%4===0)r(x,b,1,x%12?2:3,sun);
  }
  const h=y(360);
  l(360,h+3,360,h+9,ink,2);
  for(const k of [-1,1])l(360,h+8,360+k*12,h+22,ink,2);
  r(346,h+21,30,5,ink);r(348,h+22,26,2,'#c27c59');r(346,h+21,30,1,sun);
  if(!done){
   bevel(350,h+12,21,9,'#d28959',sun,'#743b50');r(358,h+12,3,9,'#83404d');
   r(350,h+16,21,1,'#f1b676');r(363,h+13,5,3,paper);
  }else{
   r(385,201,49,8,ink);bevel(385,201,48,6,'#5a9c92',paper,'#275568');r(390,203,40,2,paper);
   poly(ink,396,201,401,193,419,189,425,191,425,201);
   poly('#81738a',398,200,403,194,420,190,423,192,423,200);
   r(407,187,15,4,ink);r(408,187,12,2,'#b5674b');r(399,197,24,2,'#f2ac68');p(402,198,sun);
  }
  for(const j of [386,397]){
   const a=done?j+11:j;
   l(a,149,a+2,160,ink,3);l(a+1,150,a+3,159,done?'#65b69c':'#e6544c');
  }
  pot(g,461,211,1.3);
 }
 function weight(g,t,done){
  const {l,o,r,p}=g;
  const x=done?409:419,y=done?172:166,v=x+round(2.5*sin(1.7*t));
  l(x,y-2,v,y+18,ink,2);l(x+1,y,v+1,y+18,sun);
  o(v,y+21,5,5,ink);o(v,y+21,4,4,'#6d526b');r(v-2,y+17,3,5,'#ae8581');r(v-4,y+23,9,1,'#d99d6e');
  p(v-2,y+19,ice);
 }
 const cats=[[132,54],[37,183],[195,120]];
 function cat(g,x,y,t){
  const {l,r,p,o,poly}=g,a=round(sin(t*1.1)*3),sleep=sin(t*2.1)>.91;
  o(x,y+1,11,2,'#21173670');
  for(const [col,width] of [[ink,5],['#ffefcc',3]]){
   const d=width===3?1:0;
   l(x+3+d,y-5+d,x+10+d,y-7+d,col,width);
   l(x+10+d,y-7+d,x+13+d,y-13+d+a,col,width);
  }
  o(x+2,y-5,7,6,ink);o(x+2,y-5,6,5,'#d69b94');o(x+1,y-5,5,5,'#fff0d2');
  const b=y+round(sin(t*1.5)*.6);
  poly(ink,x-9,b-6,x-10,b-17,x-5,b-14,x-2,b-14,x+3,b-17,x+3,b-7,x,b-4,x-6,b-4);
  poly('#fff9df',x-8,b-7,x-9,b-15,x-5,b-12,x-2,b-12,x+2,b-15,x+2,b-8,x,b-6,x-6,b-6);
  p(x-8,b-13,'#e2988b');p(x+1,b-13,'#e2988b');
  for(const j of [-7,-2])r(x+j,b-10,sleep?2:1,sleep?1:2,ink);
  p(x-4,b-8,'#af5862');r(x-8,b-5,9,2,'#d34851');p(x-4,b-4,sun);
  r(x-7,y-2,4,2,paper);r(x-2,y-2,3,2,paper);
 }
 function pawTrail(g){
  const {o,p}=g;
  for(const [x,y] of [[158,169],[151,173],[149,178],[139,181],[135,187]]){
   o(x,y,2,1,'#704e6199');p(x-2,y-2,plum);p(x-3,y-1,plum);p(x,y-2,plum);
  }
 }
 function dayLife(g,t,e){
  const {r,p,l,o,star,glow}=g;
  weight(g,t,e.done?.slv);
  linen(g,390,18,55,30,t,false,true);linen(g,449,14,18,24,t+2,false);
  // 理发灯连续向上转。玻璃门上的亮带和转灯不同步。
  for(let y=96;y<120;y++)for(let x=95;x<104;x++){
   const k=(y+floor(t*7)-floor(x*.62)+64)%16;
   p(x,y,k<4?'#df4250':k>=8&&k<12?'#426eb4':paper);
  }
  r(96,96,2,24,'#ffffff7a');r(102,96,2,24,'#2c305944');
  const b=round(9*sin(.8*t));l(48+b,116,67+b,93,'#bfffff99',2);
  if(sin(.8*t)>.1){star(53+b,111,paper);glow(53+b,111,8,'#fffaca99')}
  if(e.people!==false){
   W.actor?.(g.c,263,144,{look:'aunt',dir:sin(t*.52)>.6?'down':'left',t,phase:'morning'});
   const a=round(sin(2*t));
   l(257,130,253,134+a,ink,2);o(253,136+a,5,4,ink);o(253,136+a,4,3,'#db8855');r(249,135+a,8,1,'#ffd688');
   for(let j=0;j<3;j++)r(250+j*2,131+a+j%2,2,4,j===1?'#479575':'#a8cb68');
  }
  for(let i=0;i<5;i++){
   const x=160+i*43+cos(t+i)*6,y=146+((t*5+i*37)%104);
   l(x,y,x+3,y+sin(t+i)*2,i%2?'#e4a953':'#97a35d',2);p(x,y,sun);
  }
  const seat=e.flags?.yardCat;
  if(e.done?.paw)cat(g,...(Number.isInteger(seat)&&cats[seat]||cats[1]),t);
  else{
   pawTrail(g);
   // 箱沿只露出一截尾巴，留下几步浅爪印。
   const x=40+round(sin(1.45*t)*5),y=174+round(cos(1.6*t)*2);
   l(46,184,48,177,ink,5);l(48,177,x,y,ink,5);
   l(47,185,49,178,paper,3);l(49,178,x+1,y+1,paper,3);
  }
 }
 function nearDay(g){
  const {r,poly,band,wire,glow}=g;
  poly(ink,402,270,410,232,480,210,480,270);
  const h=wire(371,243,492,207,6,ink);
  for(let x=386;x<=479;x++)r(x,h(x),1,55,x%18<5?'#8a7f9c':'#d8bfac');
  for(let x=386;x<=479;x++){r(x,h(x)+2,1,2,'#3e6181');r(x,h(x)+6,1,1,'#758faf')}
  for(const x of [394,462]){r(x,h(x)-3,3,10,ink);r(x+1,h(x)-2,1,8,'#ed9471')}
  for(const [x,y,w,h] of [[0,238,34,21],[39,263,34,20],[99,274,37,14],[447,273,37,14],[480,238,14,23]])leaves(g,x,y,w,h);
  band(0,223,480,47,'#1b173600','#29204837','#161437a8');
  glow(14,261,110,'#22143c73');glow(470,265,84,'#16204658');
 }

 // 每景只保留最近一次的静态底画和前景。时钟和玩家坐标不使缓存失效。
 function painter(keys,base,life,foreground){
  let key,back,front;
  return (ctx,env={})=>{
   const e={done:{},flags:{},...env},next=(e.phase||'')+keys.map(k=>+!!e.done?.[k]).join('');
   if(key!==next){
    back=canvas(g=>base({...g,phase:e.phase},e.done||{}),417);
    front=canvas(foreground,739);key=next;
   }
   ctx.save();ctx.imageSmoothingEnabled=false;
   if(e.layer==='front'){
    ctx.drawImage(front,0,0);
   }else{
    ctx.drawImage(back,0,0);
    life(pen(ctx),e.still?1.4:e.t||0,e);
   }
   ctx.restore();
  };
 }
 function day(g,d){tenement(g,d);cartons(g);balance(g,d.slv)}
 scenes.yard={layout:yard,cats,paint:painter(['paw','mlk','slv'],day,dayLife,nearDay)};

 // 天台。银河的碎星比近处的灯小，云的暖边朝下，给晚归街坊留一片亮天。
 function summer(g){
  const {r,p,l,o,band,glow,star,rand,pick}=g;
  band(0,0,480,135,'#101540','#232965','#414899','#8558a5','#de709a','#ffaf8c');
  glow(144,60,123,'#2aaac34a',.58);glow(200,106,138,'#ff848d85',.25);
  for(let i=0;i<120;i++){
   const x=rand(321),y=round(76-.34*x+.00012*x*x+rand(24)-12);
   o(x,y,4+rand(15),2+rand(5),pick(['#e5acfd0e','#6ec9e51a','#cbaaff12']));
  }
  for(let i=0;i<690;i++){
   const x=rand(305),v=rand(16)+rand(16)-15,y=round(76-.34*x+.00012*x*x+v);
   p(x,y,pick(['#b9c9fa88','#a5a7eb59','#d3eced77','#9fddfa8d','#e1b7ff76']));
  }
  for(let i=0;i<370;i++){
   const x=rand(480),y=rand(85);
   p(x,y,pick(['#a49ddb','#797fd2','#9fbbe1','#cad8ef','#fbdfb9']));
   if(!rand(18)){star(x,y,ice,1);glow(x,y,6,'#98cbff77')}
  }
  for(const [x,y] of [[96,36],[154,15],[190,57],[119,62],[307,43],[356,17],[392,33]]){
   star(x,y,ice);p(x,y,paper);glow(x,y,9,'#a8caff83');
  }
  // 新月内侧沿用暗面的天色，星点不会穿过月面。
  glow(267,30,65,'#b5dffb56');glow(267,30,30,'#9af0fc6b');
  o(267,30,13,13,'#5868ad');
  for(let i=-13;i<=13;i++){
   const a=round(sqrt(169-i*i)),b=round(sqrt(max(0,196-(i+5)**2)));
   if(i+5<=14&&6-b<=-a)continue;
   r(267-a,30+i,i+5>14?2*a+1:min(2*a+1,6-b+a),1,'#fff9d6');
  }
  glow(267,32,21,'#fffdd739');
  for(const [x,y,w,h] of [[117,79,44,13],[246,87,39,21],[332,60,43,14],[445,46,42,13]]){
   cloud(g,x,y,w,h,['#494893','#6956a2','#956098','#ef8398']);
  }
  for(let j=0;j<3;j++){
   const h=92+j*7;
   for(let x=0;x<=480;x++){
    const y=round(h+sin(x*.048+j*.38)*4+sin(x*.017+j*.52)*6+cos(x*.2)*1.5);
    r(x,y,1,123-y,['#8f5c99','#6d528d','#594985'][j]);
   }
  }
  town(g,0,480,119,true);
  band(60,119,232,15,'#c575a1','#645195','#394a8b');
  for(let i=0;i<124;i++){
   const x=70+rand(205);r(x,119+rand(13),1+rand(7),1,pick(['#745b9e','#ffc293','#f68f89','#a890cf']));
  }
  for(let x=151;x<256;x+=4){
   const y=round(118+sin((x-151)*.066)*2);
   l(x,123,x,y,'#463966');r(x,y,4,1,'#473561');p(x,y-1,paper);
  }
  r(125,123,143,2,'#372d5b');r(125,123,143,1,'#b485a2');
  for(let x=148;x<254;x+=24)r(x,125,3,6,'#463766');
  glow(195,101,67,'#ffb47530',.42);
 }
 function showers(g,t){
  const {l,star,glow,p}=g;
  for(let i=0;i<23;i++){
   const x=83+(i*113)%293,y=7+(i*41)%49;
   if(abs(x-268)<20||sin(t*(1+i%3)+i)<.61)continue;
   star(x,y,i%4?ice:paper,i%7===0?2:1);glow(x,y,5,'#7febfc66');
  }
  // 每条光迹从同一方向掠过，亮点领先，尾部逐段降亮度。
  const streaks=[[248,11,0,1],[237,4,.78,.8],[186,1,1.34,.6],[369,1,2.45,.76],[214,13,3.26,.8],[183,8,4.7,.67]];
  for(const [x,y,delay,k] of streaks){
   const f=((t+6.8-delay)%6.8)/1.83;
   if(f>1)continue;
   const a=round(x-(90*f-10)*k),b=round(y+44*f*k),w=round(sin(f*Math.PI)*49*k);
   if(w<=1)continue;
   for(let j=0;j<5;j++){
    const z=w*j/5,u=w*(j+1)/5;
    l(a+z,b-z*.48,a+u,b-u*.48,['#fffbd9','#b8f9ff','#8dddfb','#80bef9a6','#88a5ff65'][j]);
    l(a+z,b+1-z*.48,a+u,b+1-u*.48,'#abccff57');
   }
   star(a,b,paper,1);glow(a,b,8,'#b9eaffbc');p(a+4,b-1,paper);
  }
 }
 function tower(g){
  const {r,l,p,o,poly,glow,rand,pick}=g;
  // 四腿、交叉撑、弯头和独立检修梯。
  for(const x of [11,22,58,71]){
   l(x,71,x+(x<40?-5:5),141,ink,5);
   l(x+1,73,x+1+(x<40?-5:5),141,'#485686',2);
   l(x+4,73,x+4+(x<40?-5:5),141,'#ae7598');
  }
  for(const y of [83,107]){
   for(const [x,u] of [[14,68],[68,14]]){l(x,y,u,y+23,ink,4);l(x,y,u,y+23,'#5f6591')}
   r(7,y,68,5,ink);r(7,y,68,1,'#8b78af');
  }
  r(38,85,8,52,ink);r(40,85,4,51,'#3b4e7c');r(42,86,1,51,'#938cac');
  r(35,114,14,4,ink);r(36,114,11,1,'#cb87a0');
  poly(ink,3,74,81,73,71,88,18,88);
  poly('#313057',6,74,78,74,68,85,19,85);
  o(41,74,40,7,ink);o(41,73,40,6,'#505987');
  r(1,30,82,44,ink);r(3,30,78,42,'#335477');o(42,71,39,6,'#335477');
  // 水箱的弧形边缘接住西边楼窗的橙光。
  for(let x=3;x<=80;x++){
   const k=(x-42)/39,v=round(7*sqrt(max(0,1-k*k)));
   const col=pick(x<15?['#292c59']:x<39?['#304167','#32476e']:x<55?['#41648b','#425f8b']:
    x<66?['#5481a2','#4c7498']:x<76?['#527090','#50678d']:['#805f89','#996688']);
   r(x,29+v,1,40,col);r(x,61+v,1,9,'#1d2b5e33');
   if(!(x%9)){r(x,30+v,1,39,'#233061a6');r(x+1,30+v,1,38,'#8abed16e')}
   for(const y of [35,55,70]){
    r(x,y+v,1,4,ink);p(x,y+v,x>72?'#ffbd91':'#828dbc');p(x,y+v+1,'#485881');
    if(!(x%7))p(x,y+v+2,ice);
   }
   if(!(x%5))r(x,38+v,1,rand(12),'#18205169');
  }
  // 顶盖、浮球检修口、红色示障灯。
  o(42,29,41,8,ink);
  poly(ink,1,28,33,14,51,14,83,28,74,32,42,36,12,33);
  poly('#526099',4,28,34,15,50,15,81,28,70,31,42,34,9,31);
  poly('#354373',4,28,34,15,44,15,30,33,9,31);poly('#8878a6',50,15,81,28,68,31);
  for(const [x,y] of [[5,28],[18,31],[44,33],[68,30],[80,28]])l(43,15,x,y,'#a7bdd8');
  o(42,14,11,3,ink);r(32,10,21,5,ink);o(42,10,10,2,'#7b7caf');r(44,5,2,5,ink);o(45,5,2,2,'#e14a67');p(45,4,paper);
  glow(45,5,10,'#ff3b6a68');
  for(const x of [65,77]){r(x,22,3,115,ink);r(x+1,22,1,115,'#99abcc')}
  for(let y=24;y<=133;y+=7){r(65,y,14,2,ink);r(66,y,12,1,'#7e91bc')}
  l(66,22,70,18,ink,2);l(78,22,74,18,ink,2);r(70,18,6,2,ink);
  r(27,47,21,12,plum);r(28,48,19,10,'#a5bdcb');r(29,49,17,8,blue);
  for(const y of [50,53,56])r(35,y,6,1,ice);
  for(const x of [34,41])r(x,51,1,5,ice);
 }
 function opposite(g){
  const {r,p,l,poly,bevel,band,rand,pick,wire}=g;
  // 三扇厨房窗并排。中间一户的落水管在换气扇前拐出去。
  aerial(g,357,63,25,ink);aerial(g,282,65,19,'#302451');
  r(337,53,31,13,ink);bevel(339,54,26,11,'#564479','#e59699','#30234b');
  r(345,58,12,5,ink);r(347,59,3,3,'#fdb472');r(352,59,3,3,'#a26590');
  r(364,48,7,16,ink);r(365,49,3,15,'#98648a');r(364,48,7,1,sun);
  poly('#312752',247,76,264,62,384,62,401,75,401,137,248,138);
  band(254,67,127,72,'#604574','#554372','#3b3768');
  for(let y=70;y<130;y+=6)for(let x=254+(y%4)*3;x<372;x+=11){
   if(!rand(3))r(x,y,10,5,pick(['#db8ca51c','#291c4f37']));
   if(!rand(4))r(x,y,5,1,'#b6739b66');
  }
  r(248,62,138,6,ink);r(248,62,138,1,'#ffb08d');r(250,64,134,2,'#a5668d');
  r(254,68,126,4,'#34265380');r(254,70,2,59,'#b67893');
  for(const x of [263,300,347]){
   r(x-2,77,33,37,ink);band(x,79,29,30,'#30497b','#5264a1');
   poly('#89b9de56',x,88,x+8,79,x+17,79,x,99);
   r(x+14,78,2,33,ink);r(x,87,30,2,ink);
   for(let j=0;j<2;j++){
    const a=x+j*15;
    bevel(a,118,14,17,'#4a5487','#986b99',ink);r(a+6,119,1,13,plum);
   }
   r(x-4,110,38,5,ink);r(x-4,110,38,1,'#d48495');r(x-3,111,36,1,'#8a668b');
  }
  pipe(g,332,67,10,true);l(332,75,339,82,ink,5);l(333,75,340,82,'#c3829a',2);pipe(g,339,82,49,true);
  pipe(g,379,66,69,true);
  wire(376,54,480,20,10,ink);wire(375,57,480,23,13,ink);
  for(let i=0;i<2;i++){
   const x=381+i*7;r(x,48,2,31,ink);r(x-3,51,8,2,ink);
  }
 }
 function kitchen(g,t,done){
  const {r,o,p,l,poly,band,glow,star}=g;
  const lit=done?'#ffc35b':'#efa067';
  glow(315,90,46,done?'#ff924867':'#fb874636');
  r(296,75,38,38,ink);band(298,77,34,33,done?paper:'#ffd99a',lit,done?'#ff9956':'#b95e5b');
  r(299,78,32,3,done?paper:'#ffe1a4');
  for(let i=0;i<4;i++){
   const a=299+i*4,b=100+i%2*2;
   r(a,b,3,8,'#964557');r(a,b,3,1,sun);
  }
  r(297,106,35,4,'#803f57');r(297,106,35,1,sun);
  r(318,101,10,5,'#b04451');r(317,100,12,1,paper);r(321,98,4,2,plum);
  for(let i=0;i<2;i++)for(let j=0;j<5;j++)p(321+i*3+sin(t*3+i+j*.5),97-j-(t*4+i)%3,paper);
  r(315,76,2,35,'#82405a');r(298,87,34,2,'#794158');
  o(326,82,5,5,plum);o(326,82,4,4,'#fff0ac');
  for(let j=0;j<3;j++){
   const a=j*2.094+t*3.51;
   l(326,82,326+3*cos(a),82+3*sin(a),'#9c4857',2);
  }
  p(326,82,ink);
  const a=round(1.3*sin(t*1.5));
  poly('#334e9a',298,77,312,77,305,97,310+a,109,298,109);
  poly('#5386cf',300,77,308,77,303,97,306+a,109,300,109);
  r(298,96,8,2,'#db6563');r(299,96,4,1,sun);
  if(done){
   for(const [x,y,k] of [[305,81,2],[301,90,1],[303+a,103,2]])star(x,y,paper,k);
   glow(317,84,17,'#ffe8826e');
   // 挥手的影子只在收到回信之后出现。
   const b=round(sin(3*t)*3);
   l(319,108,312+b,94,'#85405a',3);o(313+b,94,2,3,'#85405a');p(315+b,92,'#85405a');
  }else for(let j=0;j<3;j++)l(299,80+j*5,308-j*2,80+j*5,'#b8cef1');
  r(295,110,40,2,lit);r(299,110,32,1,sun);
  // 邻居开关灯、楼下的电视换台。
  if(sin(t*.69)>.35){
   glow(270,95,21,'#fc8b666b');band(263,79,13,30,'#ffce86','#c1635e');
   r(263,87,13,2,plum);r(263,105,13,4,'#8e4359');r(270,101,4,7,'#723e62');
  }
  if(cos(t*.81)>.42){r(362,90,14,19,'#98cee6');r(362,90,3,19,'#797fc1');glow(369,97,15,'#7bcaf989')}
  r(347,89,3,20,'#956d94');r(348,104,8,5,'#4f3559');
 }
 function roofEdge(g){
  const {r,l,p,poly,band,glow,rand,pick}=g;
  tiles(g,true);
  band(0,129,480,15,'#716388','#4b4976','#3c3961');r(0,143,480,2,ink);
  r(0,128,480,4,ink);r(0,127,480,2,'#928ac2');r(0,127,480,1,'#f1afaa');
  for(let i=0;i<60;i++){
   const x=rand(480),y=134+rand(8);
   r(x,y,2+rand(6),1,pick(['#34285877','#e8839944']));
   if(!rand(4))l(x,y,x+4,y+3,'#343054');
  }
  for(let x=8;x<411;x+=48){r(x,127,1,16,'#322956');r(x+1,133,1,10,'#716b97')}
  poly('#231e4b6e',0,145,90,145,147,179,48,164,0,168);
  poly('#21183e7d',399,144,480,144,480,225,335,211);
  poly('#fda7764d',408,143,459,143,426,176,346,176);
  glow(419,150,71,'#ff946571',.43);
  // 楼梯间的外墙、灯罩、通风砖。
  r(393,59,87,86,ink);band(397,62,83,81,'#544578','#774868','#49325b');
  r(388,54,92,8,ink);r(388,54,92,1,'#efa499');r(389,56,91,3,'#85527a');
  r(395,62,85,5,'#26153794');
  pipe(g,396,64,78,true);pipe(g,474,64,78,true);
  for(let j=0;j<3;j++)r(448,67+j*4,15,2,ink);
  steps(g,410,85,true);
  r(403,69,8,3,ink);r(404,71,6,8,plum);r(405,72,4,6,sun);r(403,79,8,2,ink);
  glow(407,75,23,'#ff9b48a0');r(406,72,2,5,paper);
  for(const [x,y,w,h] of [[13,125,18,13],[84,130,11,10],[381,128,12,10]])leaves(g,x,y,w,h,twilight);
  pot(g,386,148,.9,true);pot(g,475,146,1.2,true);
  // 女儿墙上留下了一只搪瓷碗。
  r(228,126,21,2,plum);bowl(g,239,125);
  for(const [x,y] of [[196,136],[338,141],[183,138]])p(x,y,'#d68c93');
 }
 function bowl(g,x,y){
  const {r,o}=g;
  o(x,y,6,3,ink);o(x,y-1,5,3,'#7e9ed3');r(x-5,y-3,11,2,ice);r(x-2,y+2,5,1,ink);
 }
 // 星图沿用放映小票的十二个孔，幕上出现的船和档案中的连线一致。
 const holes=[[50,58],[102,24],[163,11],[221,24],[273,14],[273,96],[221,92],[163,105],[102,92],[163,58],[221,58],[273,58]];
 function starPrint(g,x,y,s,done){
  const {l,star,p}=g;
  const points=holes.map(([a,b])=>[round(x+(a-163)*s),round(y+(b-58)*s)]);
  if(done){
   const boat=[1,9,7,12,10,3,2,10,1];
   for(let i=1;i<boat.length;i++)l(...points[boat[i-1]-1],...points[boat[i]-1],s>.2?'#ffe987':'#b6f8fc');
  }
  points.forEach(([a,b],i)=>{
   if(i%4&&s<.2)p(a,b,sun);else star(a,b,i%2?ice:paper,1);
  });
 }
 function scope(g,done){
  const {r,l,o,poly,bevel,p,glow}=g;
  o(119,150,39,4,'#2119417e');
  for(const a of [99,114,137]){
   l(118,128,a,150,ink,4);l(119,128,a+1,149,'#c4866f',2);r(a-1,149,6,3,ink);
  }
  // 木绘图架上垫一张靛蓝色的打孔卡。
  r(96,106,47,29,ink);bevel(97,107,45,27,'#a46971','#eeb18f','#623952');
  r(99,109,41,23,'#213162');r(100,110,39,21,'#344584');r(113,105,11,5,ink);r(114,106,9,2,sun);
  starPrint(g,119,120,.154,done);
  for(const a of [133,136,139])r(a,129,2,2,sun);
  r(140,136,20,12,ink);bevel(141,137,18,10,'#734868','#ce8065','#4e315d');
  r(148,141,5,4,ink);r(149,141,3,2,sun);
  // 一架朝向东南的短筒望远镜，转轴旁吊着镜头盖。
  for(const a of [128,148,161]){
   l(146,111,a,149,ink,4);l(147,112,a+1,148,'#7f84ac',2);l(147,114,a+1,148,'#9bb4d8');
   r(a-1,148,6,3,ink);
  }
  l(139,114,155,114,ink,3);l(144,114,151,122,ink,3);l(157,119,158,126,ink);o(158,127,3,3,ink);
  l(129,112,164,91,ink,8);l(131,113,165,92,'#6b83ad',4);
  poly(ink,133,107,165,87,174,99,142,118);
  poly('#7e88bd',135,107,165,89,172,98,142,116);
  l(136,106,165,89,ice,2);l(140,112,168,95,'#c4c6da',2);
  for(const a of [136,143,161,165]){
   const b=106-round((a-136)*.6);
   l(a,b,a+7,b+10,ink,3);l(a+1,b,a+8,b+9,'#ba7876');
  }
  l(166,87,174,99,ink,3);l(168,88,174,96,'#65d2e4');p(169,90,paper);
  o(147,113,5,5,ink);o(147,113,3,3,'#c28c7f');p(146,112,paper);
  glow(166,91,9,'#95e7ff63');
 }
 function melon(g,x,y){
  const {r,o,p}=g;
  // 西瓜瓤和三道瓜皮分开画，朝上的切口留一线白。
  for(let j=0;j<=7;j++){
   const w=round(sqrt(1-(j/7.1)**2)*12);
   r(x-w,y+j,w*2+1,1,ink);
   if(j<7)r(x-w+1,y+j,w*2-1,1,'#349977');
   if(j<6)r(x-w+2,y+j,w*2-3,1,'#d2ed9f');
   if(j<5)r(x-w+3,y+j,w*2-5,1,'#e9555d');
  }
  for(const a of [-5,0,5])p(x+a,y+2+(a?0:1),plum);
  o(x,y,11,2,ink);o(x,y,10,1,'#ffb56f');r(x-7,y,15,1,'#fa6874');
 }
 function washing(g){
  const {r,l,p,poly,o,wire}=g;
  poly('#20183f76',0,179,138,197,162,215,0,228);
  for(const x of [21,144]){
   const h=x===21?145:163;
   r(x-2,h,5,211-h,ink);r(x-1,h+1,2,209-h,'#727aa3');
   r(x-1,h+1,1,209-h,'#c2c2dd');r(x-6,207,13,5,ink);r(x-5,207,11,2,'#717196');
   for(let j=0;j<2;j++)r(x-3,h+2+j*3,7,2,plum);
  }
  const h=wire(21,151,144,169,6,ink);
  wire(21,150,144,168,6,'#9ba6d8');
  for(const x of [57,60,94,129]){r(x,h(x)-3,3,7,ink);r(x+1,h(x)-2,1,5,'#ed9471')}
  // 搪瓷盆和一把竹夹。
  o(116,205,15,5,ink);o(116,204,14,5,'#5e69a9');o(116,201,16,4,ink);o(116,201,15,3,'#9bb9db');
  o(116,201,13,2,'#4d619a');r(108,204,13,1,ice);
  for(let j=0;j<5;j++){l(109+j*3,200,111+j*3,196,ink,2);p(112+j*3,196,'#e49276')}
  pot(g,11,211,1.4,true);
 }
 function clothes(g,t){
  const {r,p,l}=g;
  linen(g,31,154,24,34,t,true);linen(g,66,163,27,32,t+.6,true,true);
  // 布衫的短袖、领口和下缘随风鼓起。
  const a=round(sin(1.8*t)*2);
  for(let j=0;j<26;j++){
   const x=102+round(a*j/22),w=j<4?j:j<12?4:0;
   r(x-w,168+j,20+w*2,1,ink);r(x-w+1,168+j,18+w*2,1,'#6489ad');r(x+4,168+j,12,1,'#68b6bd');
   r(x+5,168+j,1,1,'#9ad5d4');
   if(j%5===1)p(x+10,168+j,sun);
  }
  l(107,168,111,172,ice,2);l(111,172,115,168,ice,2);r(103,166,2,6,'#dc785e');r(118,166,2,6,'#eca46d');
 }
 function showStand(g){
  const {r,l,o,poly,bevel,glow}=g;
  poly('#22153f94',325,208,449,190,477,209,455,221,352,218);
  for(const x of [345,438]){
   r(x-2,143,5,68,ink);r(x-1,143,2,65,'#966778');r(x-1,143,1,65,'#ffd18c');
   r(x-3,148,7,4,ink);r(x-6,207,14,5,ink);r(x-5,207,12,2,'#8b6580');
   for(const a of [-1,1])l(x,191,x+a*11,210,ink,2);
  }
  r(341,147,103,3,ink);r(342,147,101,1,'#ffc18e');r(346,151,92,49,ink);
  // 矮凳盛着瓜皮船。投影片插在手电筒前。
  for(const x of [317,454]){
   for(const a of [-8,6]){r(x+a,201,5,12,ink);r(x+a+1,201,2,10,'#986074')}
   r(x-12,196,26,7,ink);bevel(x-11,197,24,5,'#a65c61','#ecad72','#5f3356');
  }
  melon(g,454,189);
  o(447,184,2,3,sun);l(447,185,454,192,'#f7c87e');
  r(308,189,17,7,ink);r(309,190,15,3,'#59679e');r(311,191,12,1,ice);
  r(321,188,4,8,'#ccb6b6');r(322,189,3,5,paper);
  r(330,178,2,19,ink);r(329,179,4,12,'#73abc0');r(330,180,2,9,ice);
  glow(331,190,18,'#72baf781');
 }
 function show(g,t,done){
  const {r,p,l,poly,band,glow,star}=g;
  const a=round(sin(t*1.6)*2);
  band(348,152,88,46,'#a0acd9','#d5d5d4','#b6abbc');
  for(let y=0;y<45;y++){
   const k=round(sin(y*.1+t*1.7)*y/26);
   r(349+k,152+y,3,1,'#938eb8');r(352+k,152+y,2,1,'#d8dfdf');
   r(429+k,152+y,3,1,'#b2acca');
   for(let i=0;i<4;i++)r(359+i*19+k,152+y,4,1,'#796db21a');
  }
  if(done){
   poly('#fbd77933',323,191,352,156,352,195);
   band(355,156,74,38,'#23336a','#42599d','#765fa9');
   starPrint(g,392,175,.267,true);
   for(let i=0;i<3;i++){
    const x=376+((17*i+floor(t*3))%38);
    r(x,188+i,6,1,'#a0ceff');
   }
   glow(392,171,40,'#7fb4ee33');glow(331,189,14,'#fff89688');
  }else{
   // 手电光擦过布面，手指拨一下透明片，接连落三回。
   for(let j=0;j<3;j++){
    const f=(t+7-j*.64)%7/1.64;if(f>1)continue;
    const x=415-round(f*48),y=158+round(f*31);
    l(x,y,x+12,y-7,'#ffefb696',2);star(x,y,paper);glow(x,y,9,'#fff4a9a3');
   }
  }
  r(348,196+a,88,1,'#8b83ac');
  for(const x of [350,374,405,430]){
   r(x,146,4,10,ink);r(x+1,146,2,8,'#d88265');p(x+1,146,paper);
  }
 }
 function mats(g){
  const {r,p,l,poly,wire,o,glow,rand}=g;
  // 两张避风的藤椅和竹席把前景压住，给中间的路留出入口。
  poly(ink,332,274,373,235,488,235,488,274);
  poly('#74506f',338,270,374,237,480,237,480,270);
  for(let y=238;y<271;y+=3)r(373-(y-237),y,123,1,'#b07886');
  for(let x=380;x<=490;x+=10)l(x,238,x-32,270,'#533d69');
  for(let i=0;i<14;i++){const a=394+rand(65),b=240+rand(20);p(a,b,ink)}
  melon(g,418,245);melon(g,444,243);
  for(const x of [7,60]){
   const y=x===7?234:249;
   for(const j of [0,32]){
    r(x+j,y,7,38,ink);r(x+j+1,y+1,3,35,'#815571');
    o(x+j+3,y,3,3,ink);o(x+j+3,y-1,1,1,'#b07c82');
   }
   r(x+3,y+3,31,25,ink);r(x+4,y+5,29,21,'#5b4269');
   for(let j=0;j<4;j++)r(x+4,y+5+j*6,29,2,'#996579');
   for(let j=0;j<5;j++)r(x+7+j*5,y+7,2,19,'#362953');
  }
  for(const [x,y,w,h] of [[0,263,17,20],[59,270,21,10],[110,274,22,13],[479,248,28,28],[447,275,32,12]])leaves(g,x,y,w,h,twilight);
  g.band(0,232,480,38,'#1c183d00','#2019417c','#141536cc');
  glow(468,269,57,'#20164188');
 }
 function lookout(g,t,e){
  showers(g,t);kitchen(g,t,e.done?.win);
  clothes(g,t);show(g,t,e.done?.sht);
  const {o,r,l,p,glow}=g;
  if(e.people!==false){
   W.actor?.(g.c,268,142,{look:'student',dir:'up',t,phase:'night'});
   const k=round(2*sin(3*t));
   l(274,132,280+k,124+k,ink,2);o(280+k,123+k,5,5,ink);o(280+k,123+k,4,4,'#f3c686');
   l(279+k,126+k,281+k,122+k,'#b45866');p(280+k,122+k,'#db5069');
  }
  // 水塔红灯缓慢呼吸，屋顶边上有细小飞虫。
  if(sin(t*2)>.45){glow(45,5,9,'#ff695bbb');p(45,5,paper)}
  for(let i=0;i<16;i++){
   const x=218+round(118*cos(.34*t+i*17.5)),y=137+round(10*sin(.73*t+i*2.1));
   if(sin(t+i*2)>.39){p(x,y,i%2?paper:'#a2ffbd');glow(x,y,4,'#cfff856b')}
  }
 }
 function night(g,d){
  summer(g);opposite(g);roofEdge(g);tower(g);scope(g,d.sht);washing(g);showStand(g);
 }
 scenes.roof={layout:roof,paint:painter(['sht'],night,lookout,mats)};
})();
