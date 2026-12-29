
'use strict';


const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let seed=42;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const int=(a,b)=>Math.floor(a+rand()*(b-a+1)),pick=a=>a[int(0,a.length-1)];
function art(c,w,h){
 if(!c)c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d',{alpha:true});ctx.imageSmoothingEnabled=false;
 function box(x,y,b,d,col){ctx.fillStyle=col;ctx.fillRect(Math.round(x),Math.round(y),Math.round(b),Math.round(d))}
 function pt(x,y,col){box(x,y,1,1,col)}
 function line(x,y,X,Y,col,k=1){const n=Math.max(Math.abs(x-X),Math.abs(y-Y),1);for(let i=0;i<=n;i++)box(x+(X-x)*i/n,y+(Y-y)*i/n,k,k,col)}
 function dot(x,y,rx,ry,col){for(let k=-ry;k<=ry;k++){let n=Math.round(rx*Math.sqrt(Math.max(0,1-k*k/ry/ry)));box(x-n,y+k,2*n+1,1,col)}}
 function poly(col,a){let y0=h,y1=0;for(let i=1;i<a.length;i+=2){y0=Math.min(y0,a[i]);y1=Math.max(y1,a[i])}
  for(let y=y0;y<=y1;y++){const ix=[];for(let i=0;i<a.length;i+=2){let j=(i+2)%a.length;if((a[i+1]>y)!=(a[j+1]>y))ix.push(a[i]+(a[j]-a[i])*(y-a[i+1])/(a[j+1]-a[i+1]))}ix.sort((a,b)=>a-b);for(let i=0;i+1<ix.length;i+=2)box(ix[i],y,Math.round(ix[i+1])-Math.round(ix[i])+1,1,col)}}
 function glow(x,y,r,col){let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');box(x-r,y-r,r*2,r*2,g)}
 function grad(y,H,...cols){let g=ctx.createLinearGradient(0,y,0,y+H);cols.forEach((s,i)=>g.addColorStop(i/(cols.length-1),s));box(0,y,w,H,g)}
 function star(x,y,col,k=2){line(x,y-k,x,y+k,col);line(x-k,y,x+k,y,col);if(k>2)box(x-1,y-1,3,3,col)}
 function wire(x,y,X,Y,a,col){let n=X-x,prior=y;for(let b=1;b<=n;b++){let t=b/n;let yy=Math.round((1-t)*y+t*Y+a*4*t*(1-t));line(x+b-1,prior,x+b,yy,col);prior=yy}}
 function cloud(x,y,r,col,lit,deep){let lobes=[];for(let i=0;i<22;i++){let q=(rand()-.5)*2,R=Math.floor(r*(.18+rand()*.44)*(1-.68*Math.abs(q)));lobes.push([Math.round(x+q*r),Math.round(y+q*q*r*.2),R])}
  for(let [a,b,z] of lobes)dot(a,b,z+2,Math.max(1,Math.floor(z*.77)),lit);
  for(let [a,b,z] of lobes)dot(a,b+2,z+1,Math.max(1,Math.floor(z*.75)),col);
  for(let [a,b,z] of lobes)dot(a,b+Math.floor(z*.36)+2,z,Math.max(1,Math.floor(z*.62)),deep);
  for(let i=0;i<36;i++){let l=int(x-r,x+r);box(l,y+int(-3,Math.round(r*.28)),int(1,Math.ceil(r*.52)),1,pick([col,deep,lit+'80']))}}
 function bush(x,y,rad,cols){for(let k=0;k<rad*7;k++){let r=rand()**.5*rad,a=rand()*Math.PI*2,X=Math.round(x+Math.cos(a)*r),Y=Math.round(y+Math.sin(a)*r*.7);let q=(Y-y)/rad+.5+rand()*.6;let col=cols[Math.max(0,Math.min(cols.length-1,Math.floor(q*cols.length*.7)))];box(X,Y,int(1,4),int(1,3),col);if(rand()>.7)pt(X+4,Y+2,col)}}
 return {c,ctx,box,line,dot,pt,grad,glow,wire,cloud,bush,star,poly}
}
const ink='#2b2350';
function desktop(morning=false){
 $('twinkle').replaceChildren();
 seed=401;
 let w=540,h=310;const {c,ctx,box,line,dot,pt,grad,glow,wire,cloud,bush,star,poly}=art($('sky'),w,h);
 if(morning){
  grad(0,200,'#4a90bc','#73c6ca','#b8e3cd','#fce6b3','#fff4cc');
  glow(451,38,44,'#fff9d6cc');glow(451,38,22,'#fffef0ee');dot(451,38,13,13,'#fff9d0');dot(451,38,9,9,'#fffef2');
  cloud(394,81,87,'#d3e9ea','#fff9e1','#9ec5d1');cloud(55,119,86,'#dceee9','#fffbe6','#a8ccda');cloud(553,121,58,'#f8ebd2','#fffbe9','#c4d8de');cloud(341,154,106,'#e7ece1','#fff8dd','#b2cfd6');cloud(138,156,87,'#f2ecd7','#fff8e0','#b8d1d8');
  for(let i=0;i<85;i++)box(int(0,w),int(59,197),int(3,26),1,pick(['#fffbe466','#ffe9be55','#d2f1ef51']));
  for(let k=0;k<3;k++){
   let fill=['#9ec2bf','#7aa9b1','#5a889e'][k];
   for(let x=0;x<w;x++){let y=Math.floor(173+k*12+Math.sin((x+70*k)/45)*11+Math.sin((x-12+k*30)/11)*3+rand()*1.4);box(x,y,1,250-y,fill)}
  }
  for(let k=0;k<3;k++){
   for(let x=-5;x<w;x+=int(11,24)+k*4){
    let y=int(148,201)+k*22,ww=int(12,27)+k*7,hh=h-y;
    let stone=['#7f9ab0','#5e7e99','#44617f'][k],side=['#a6bcc6','#7fa1b5','#61829c'][k];box(x,y,ww,hh,stone);box(x+ww-5,y,6,hh,side);box(x+2,y-4,8,4,stone);box(x,y,ww,1,pick(['#ffe9bd','#fff3cc','#b8d7dd']));
    if(rand()>.48){box(x+4,y-14,1,12,stone);line(x+2,y-12,x+7,y-12,stone);pt(x+4,y-15,'#ffe8b2')}
    for(let v=y+4;v<h;v+=6)for(let b=x+2;b<x+ww-5;b+=5){
     let col=rand()>.72?pick(['#fff3c7','#e5f4f7','#cce5ee']):pick(['#4d6b87','#5d7b97','#3f5a75','#6e8ea8']);box(b,v,3,k+1,col)
    }
   }
  }
  for(let i=0;i<6;i++){
   let x=-10+i*94,y=250+int(-18,17);box(x,y,101,h-y,'#36516d');box(x-3,y,108,2,'#7398ad');box(x,y+3,104,2,'#2a4159');
   for(let j=0;j<5;j++){let X=x+4+j*19;box(X,y+10,13,18,'#4a6885');for(let r=0;r<2;r++){for(let u=0;u<3;u++)box(X+1+6*r,y+11+5*u,5,4,pick(['#d5edf4','#fff0be','#6989a3','#a8cad9','#5a7894']))}}
   for(let j=0;j<3;j++){let X=x+int(0,68);box(X,y-11,16,11,'#2d445d');box(X,y-11,16,2,'#7d9db0');box(X+2,y-7,9,1,'#587892');box(X+2,y-5,9,1,'#587892')}}
  const cable='#2c3d59';
  for(let j=0;j<5;j++){let y=int(-8,21);wire(-10,y,505,63+7*j,35+5*j,cable);wire(505,63+7*j,561,33+7*j,8,cable)}
  for(let j=0;j<3;j++){wire(-6,65+8*j,112,6+8*j,17,cable);wire(112,6+8*j,435,-45+8*j,48,cable)}
  box(110,1,5,305,cable);box(114,2,1,300,'#7290a8');
  for(let y of [6,14,22]){box(99,y,28,2,cable);for(let x of [101,107,117,123])box(x,y-3,2,3,cable)}
  for(let x of [99,116]){box(x,37,10,17,cable);box(x-1,37,12,2,'#4d6580');box(x,40,3,10,'#627c96')}
  wire(103,50,122,50,13,cable);wire(103,53,122,53,16,cable);
  for(let [x,y] of [[136,63],[145,60],[155,68],[222,89],[228,85],[338,117]]){line(x-3,y,x,y+2,'#46617d');line(x,y+2,x+3,y-1,'#46617d')}
  box(501,49,6,260,'#2e415e');box(506,50,1,260,'#7c9cb3');
  for(let y of [62,82,99]){box(480,y,49,3,cable);for(let x of [484,495,512,522]){box(x,y-4,3,5,cable);box(x-1,y-4,5,1,'#587490')}}
  for(let x of [490,508]){box(x,112,11,21,'#445d79');box(x,115,3,16,'#7b99b0');box(x-1,112,13,2,cable);box(x-1,129,13,3,cable)}
  for(let t=0;t<5;t++){wire(492+t,130,517+t,130+t,20-2*t,cable)}
  line(503,158,482,146,cable,2);box(466,145,21,3,cable);box(467,148,17,2,'#d9e3e8');
  for(let x=-10;x<560;x+=22){let y=227+int(3,39);if(x<92||x>467){bush(x,y,30,['#6da689','#4a8376','#336264','#244752']);bush(x,y+15,33,['#538e7d','#3a6f6b','#285258','#1f3e48'])}}
  for(let x=-10;x<85;x+=13)bush(x,0,20,['#5e9581','#3f736d','#2d575b','#22424d']);
  return
 }
 grad(0,200,'#293877','#4556b0','#9373cc','#e888bd','#ffbc90','#ffd698');
 for(let i=0;i<175;i++){let x=int(0,w),y=int(0,140);if(x<68)continue;pt(x,y,pick(['#fcdfcd','#fffcec','#a3b9ff','#a791ed']));if(i%30===0)star(x,y,'#fceee5')}
 glow(451,36,33,'#ffe1ff63');dot(451,36,12,12,'#fffae8');dot(446,32,11,11,'#4256a8');
 star(464,27,'#ffeabf');star(391,41,'#fefbd4',3);
 cloud(394,81,87,'#aa7ad0','#ffbcb7','#786ab9');cloud(55,119,86,'#ba86d8','#ffc1bd','#8f77c7');cloud(553,121,58,'#ffb6ad','#ffdab2','#d587c0');cloud(341,154,106,'#db90c4','#ffd390','#d68ec9');cloud(138,156,87,'#ea8cb8','#ffd396','#e381ae');
 for(let i=0;i<115;i++)box(int(0,w),int(59,197),int(3,26),1,pick(['#ffe0b44d','#ffbaa455','#bbc5fc51']));
 for(let k=0;k<3;k++){
  let fill=['#c282b0','#9476b1','#645ca3'][k];
  for(let x=0;x<w;x++){let y=Math.floor(173+k*12+Math.sin((x+70*k)/45)*11+Math.sin((x-12+k*30)/11)*3+rand()*1.4);box(x,y,1,250-y,fill)}
 }
 for(let k=0;k<3;k++){
  for(let x=-5;x<w;x+=int(11,24)+k*4){
   let y=int(148,201)+k*22,ww=int(12,27)+k*7,hh=h-y;
   let stone=['#8268a5','#484684','#2d326d'][k],side=['#a86599','#624980','#474280'][k];box(x,y,ww,hh,stone);box(x+ww-5,y,6,hh,side);box(x+2,y-4,8,4,stone);box(x,y,ww,1,pick(['#ffa294','#fd8197','#8164a2']));
   if(rand()>.48){box(x+4,y-14,1,12,stone);line(x+2,y-12,x+7,y-12,stone);pt(x+4,y-15,'#ffc790')}
   for(let v=y+4;v<h;v+=6)for(let b=x+2;b<x+ww-5;b+=5){
    let col=rand()>.66?pick(['#ffc483','#ffab86','#ffc888','#fff2b2','#e889a6']):pick(['#384488','#4a4d93','#34386d','#7c60ac']);box(b,v,3,k+1,col);
    if(col.startsWith('#ff')&&k===2)glow(b+1,v,5,'#ff955a44')
   }
  }
 }
 for(let i=0;i<6;i++){
  let x=-10+i*94,y=250+int(-18,17);box(x,y,101,h-y,'#222557');box(x-3,y,108,2,'#4c4790');box(x,y+3,104,2,'#181945');
  for(let j=0;j<5;j++){let X=x+4+j*19;box(X,y+10,13,18,'#333574');for(let r=0;r<2;r++){for(let u=0;u<3;u++)box(X+1+6*r,y+11+5*u,5,4,pick(['#ff967d','#ffdb9a','#555495','#ffb984','#6d5a95']))}}
  for(let j=0;j<3;j++){let X=x+int(0,68);box(X,y-11,16,11,'#161d4c');box(X,y-11,16,2,'#625293');box(X+2,y-7,9,1,'#443a78');box(X+2,y-5,9,1,'#443a78')}}
 const cable='#211a48';
 for(let j=0;j<5;j++){let y=int(-8,21);wire(-10,y,505,63+7*j,35+5*j,cable);wire(505,63+7*j,561,33+5*j,8,cable)}
 for(let j=0;j<3;j++){wire(-6,65+8*j,112,6+8*j,17,cable);wire(112,6+8*j,435,-45+8*j,48,cable)}
 box(110,1,5,305,cable);box(114,2,1,300,'#665083');
 for(let y of [6,14,22]){box(99,y,28,2,cable);for(let x of [101,107,117,123])box(x,y-3,2,3,cable)}
 for(let x of [99,116]){box(x,37,10,17,cable);box(x-1,37,12,2,'#353054');box(x,40,3,10,'#473867')}
 wire(103,50,122,50,13,cable);wire(103,53,122,53,16,cable);
 for(let [x,y] of [[136,63],[145,60],[155,68],[222,89],[228,85],[338,117]]){line(x-3,y,x,y+2,'#513976');line(x,y+2,x+3,y-1,'#513976')}
 box(501,49,6,260,'#221f4f');box(506,50,1,260,'#594481');
 for(let y of [62,82,99]){box(480,y,49,3,cable);for(let x of [484,495,512,522]){box(x,y-4,3,5,cable);box(x-1,y-4,5,1,'#3c325b')}}
 for(let x of [490,508]){box(x,112,11,21,'#353166');box(x,115,3,16,'#5f4776');box(x-1,112,13,2,'#221a48');box(x-1,129,13,3,'#221a48')}
 for(let t=0;t<5;t++){wire(492+t,130,517+t,130+t,20-2*t,cable)}
 line(503,158,482,146,cable,2);box(466,145,21,3,cable);box(467,148,17,2,'#ffcf97');glow(478,149,23,'#ffc06880');
 for(let x=-10;x<560;x+=22){let y=227+int(3,39);if(x<92||x>467){bush(x,y,30,['#91548a','#373567','#221f54','#141842']);bush(x,y+15,33,['#4c3b76','#2e2964','#191b47','#17133d'])}}
 for(let x=-10;x<85;x+=13)bush(x,0,20,['#4f427b','#2b2755','#20204e','#1a1846']);
 if(!reduce){for(let k=0;k<22;k++){let s=document.createElement('i');s.style.cssText='left:'+int(13,99)+'%;top:'+int(1,25)+'%;animation-delay:-'+rand()*4+'s';$('twinkle').append(s)}}
 for(let i=0;i<65;i++){let x=int(9,525),y=int(205,285);if(x<68)continue;if(i%6===0){star(x,y,'#ffcc86');glow(x,y,7,'#ffad6750')}else pt(x,y,'#f8a785')}
}
function jewel(type){
 let {c,ctx,box,line,dot,pt,grad,glow,wire,cloud,bush,star,poly}=art(null,24,24);
 const r=(x,y,w,h,col)=>{box(x,y,w,h,ink);box(x+1,y+1,w-2,h-2,col)};
 function crab(){box(6,10,13,8,ink);box(4,12,17,5,ink);box(4,11,2,2,ink);box(19,11,2,2,ink);for(let u of [0,1]){ctx.save();if(u){ctx.translate(24,0);ctx.scale(-1,1)}
  for(let i=0;i<3;i++){box(4+i*2,15+i,3,2,ink);box(3+i*2,16+i,2,2,ink)}
  r(1,5,6,6,'#fd6856');box(2,4,1,2,ink);box(5,4,1,2,ink);box(4,5,1,2,ink);box(2,6,1,2,'#ffefaa');box(4,10,3,2,'#ff786a');ctx.restore()}
 box(7,10,11,8,ink);box(6,12,13,4,'#fd7469');box(8,11,9,6,'#ff9465');box(7,9,4,4,ink);box(14,9,4,4,ink);box(8,9,2,3,'#fffbd5');box(15,9,2,3,'#fffbd5');box(11,14,3,1,ink);pt(6,14,'#ffcb9a');pt(18,14,'#ffcb9a')}
 if(type==='pc'){
 r(3,2,18,15,'#e9dcf8');r(5,4,14,10,'#413f86');box(6,5,12,7,'#72d7ff');poly('#577bd8',[6,12,6,10,8,10,10,8,13,11,15,10,18,8,18,12]);box(7,6,3,1,'#fbffff');box(7,7,2,1,'#fbffff');pt(17,15,'#0d8274');r(7,16,10,3,'#b9a8ce');r(2,18,20,4,'#d3c2df');box(4,19,10,1,'#7e70ae');pt(18,19,'#cd4873');box(4,3,16,1,'#fff')
 }else if(type==='folder'){
 r(2,5,10,6,'#ffcb55');r(2,7,19,13,'#ef9653');r(5,6,14,12,'#c9f1ff');box(6,8,9,1,'#8276a3');poly(ink,[2,20,4,10,24,10,21,21,1,21]);poly('#ffcc56',[3,20,5,11,22,11,20,20]);box(5,11,17,1,'#fff6bd');box(13,14,6,3,'#fff6cf');box(4,19,16,1,'#ec9253')
 }else if(type==='mail'){
 r(2,5,20,15,'#fff3bb');line(2,18,11,11,'#be7892');line(20,18,12,11,'#be7892');poly('#fff4ed',[3,6,20,6,12,14]);line(3,6,11,13,ink);line(12,13,20,6,ink);box(10,11,5,4,'#ef6772');pt(12,15,'#ef6772');pt(12,11,'#fffbd7');star(20,4,'#fff7b4')
 }else if(type==='fish'){
 poly(ink,[8,12,1,7,1,17,8,15]);poly('#ff6b85',[6,12,2,9,2,16,6,14]);poly(ink,[6,9,10,6,16,6,21,10,21,14,17,17,10,17,6,15]);poly('#ff9164',[7,10,11,7,16,7,20,10,20,14,16,16,10,16,7,14]);box(11,7,2,9,'#fffad1');box(10,8,2,6,'#fffbd5');box(16,10,2,3,ink);pt(16,10,'#fff');line(13,14,16,14,'#ef4775');box(7,12,3,1,'#fa6758');box(14,8,3,1,'#ffeb89');box(20,6,2,2,'#bafcee');pt(18,3,'#fff4d1')
 }else if(type==='ship'){
 poly(ink,[1,14,23,14,18,20,6,20]);poly('#f77355',[3,15,21,15,17,19,7,19]);r(5,8,14,7,'#fffada');box(7,10,3,2,'#409ee0');box(11,10,2,2,'#409ee0');box(14,10,3,2,'#409ee0');box(8,4,6,4,ink);box(9,4,4,3,'#ff9473');box(5,20,16,1,'#2c7ccc');box(2,21,9,1,'#5ed2ff')
 }else if(type==='cabbage'){
 dot(11,14,9,7,ink);dot(11,13,8,7,'#7fbb65');dot(12,12,7,8,ink);dot(12,12,6,7,'#d0e874');dot(12,14,5,5,'#fffbdf');box(9,12,1,2,ink);box(14,12,1,2,ink);box(11,15,2,1,ink);box(8,14,2,1,'#f69e9c');box(14,14,2,1,'#f69e9c');box(9,7,2,1,'#fff');pt(8,8,'#fff');line(4,14,6,16,'#416a51');line(19,14,17,16,'#416a51')
 }else if(type==='star'){
 poly(ink,[11,1,15,8,23,9,17,15,19,23,11,19,4,23,6,15,0,9,8,8]);poly('#ffb23a',[11,4,14,9,20,10,16,14,17,20,11,17,6,20,7,14,3,10,9,9]);box(9,11,1,3,ink);box(14,11,1,3,ink);box(10,8,2,2,'#fff8ca')
 }else if(type==='crab'){crab()}
 else if(type==='moon'){dot(11,12,9,9,ink);dot(11,12,8,8,'#ffcb5f');ctx.globalCompositeOperation='destination-out';dot(15,8,7,8,'#fff');ctx.globalCompositeOperation='source-over';star(16,8,'#fff9d0',3)}
 else if(type==='sun'){for(const [rx,ry,rw,rh] of [[11,1,2,3],[11,20,2,3],[1,11,3,2],[20,11,3,2]]){box(rx-1,ry-1,rw+2,rh+2,ink);box(rx,ry,rw,rh,'#ffba42')}for(const [dx,dy] of [[4,4],[18,4],[4,18],[18,18]]){box(dx,dy,3,3,ink);pt(dx+1,dy+1,'#ffe985')}dot(12,12,6,6,ink);dot(12,12,5,5,'#ffba42');dot(11,11,4,4,'#ffe985');box(9,9,2,2,'#fffde0')}
 else{r(2,4,20,17,'#fff');box(4,6,16,12,'#77dfff');dot(15,9,2,2,'#fff6a1');poly('#4a967d',[4,18,4,14,8,11,14,17,18,12,20,15,20,18])}
 c.className='ico';c.setAttribute('aria-hidden','true');return c;
}
function icons(){document.querySelectorAll('[data-ico]').forEach(s=>s.replaceWith(jewel(s.dataset.ico)))}


function pierTicket({ctx,box,poly,line},x,y){
 ctx.save();ctx.translate(Math.round(x)-145,Math.round(y)-140);
 // 保留票心的原片坐标。深色纸影、浅边和翘角让缩小后的红票也能和木纹分开。
 poly('#4d2042',[126,136,156,131,164,142,133,148]);
 poly('#fff1c3',[127,136,156,132,162,141,133,146]);
 poly('#e51238',[129,137,155,133,161,140,134,145]);
 line(134,138,145,136,'#fffacc',2);line(137,142,144,141,'#ffca89');
 for(let i=0;i<3;i++)box(148+i*2,135+i*3,2,1,'#ffd69d');
 poly('#9e1336',[155,132,161,139,155,139]);poly('#fff7c5',[156,132,162,139,156,137]);
 ctx.restore()
}
function pier(old,side='L'){
 seed=716;
 const {c,ctx,box,line,dot,pt,grad,glow,wire,cloud,bush,star,poly}=art(null,432,182);
 const D='#232040',M='#403762',L='#fcc28a',Y='#fff2b1';
 grad(0,85,'#456cc8','#9793dc','#f696ad','#ffc585','#ffdfa2');
 cloud(48,30,65,'#eda1ba','#ffccaa','#9872b7');
 cloud(196,37,38,'#f598ab','#ffd6ad','#c276a9');
 cloud(424,50,66,'#f799ad','#ffe6b8','#b66faa');
 for(let i=0;i<49;i++)box(int(0,432),int(11,72),int(1,44),1,pick(['#ffe7be6a','#ffbdaa6a','#ffeab25f']));
 glow(281,54,49,'#ffe594b5');dot(281,54,15,15,'#fff7bd');box(261,60,24,1,'#ffe2a1');box(274,64,30,1,'#ffe2a1');
 for(let n of [0,1])for(let i=0;i<432;i++){let v=Math.floor((n?74:68)+Math.sin(i/26+n)*4+Math.sin(i/7+n)*2+rand()*1.5);box(i,v,1,91-v,n?'#9a6592':'#dc89a2')}
 for(let i=0;i<48;i++){let x=int(0,431),y=int(67,79),w=int(5,14);box(x,y,w,84-y,pick(['#8b608d','#805984','#634f81']));box(x+w-2,y,2,84-y,'#cf7896');for(let q=0;q<4;q++)box(x+int(1,w-2),int(y+2,81),1,1,'#ffbb8d')}
 if(!old){
  for(let [x,y,b] of [[11,49,15],[25,39,12],[85,40,19],[107,55,12],[131,49,13],[145,23,12],[158,35,13],[181,53,12],[306,42,12],[320,34,15],[351,49,16],[383,31,12]]){
   box(x,y,b,82-y,'#694f89');box(x+b-4,y,4,82-y,'#cc7499');box(x,y,b,1,'#ffa392');box(x+3,y-3,5,3,'#695081');box(x+5,y-7,1,5,'#695081');pt(x+5,y-8,'#ff817a');for(let k=y+4;k<80;k+=4)for(let i=x+1;i<x+b-5;i+=3)box(i,k,2,2,pick(['#68447a','#7d619e','#de8ca0','#ffc38b']))
  }
 }else{
   for(let x of [114,175,331]){box(x,49,3,34,'#785482');line(x-11,54,x+25,50,'#71507e',2);line(x+1,44,x+25,50,'#805881');line(x+1,44,x-10,54,'#805881');box(x+20,51,1,9,'#805881');box(x-3,48,4,5,'#9e5e86')}
 }
 box(0,81,432,4,'#654a7e');box(0,84,432,1,'#ffbb8c');
 grad(85,42,'#e889a3','#997fba','#4b5792','#3f487e');
 for(let i=0;i<320;i++)box(int(0,430),int(85,128),int(2,15),1,pick(['#ffbc9d','#a690bf','#b282ae','#5f659e','#e394ab','#7964a1']));
 for(let i=0;i<92;i++){let d=int(-40,40);box(276+d,85+int(0,37),int(3,21),1,Math.abs(d)<22?pick([L,Y,'#ffaa7e']):'#ffa689')}
 if(old){
  const x=174,y=65;
  box(x-2,y+32,88,2,'#754879');box(x+2,y+35,64,1,'#96669d');poly(D,[x-4,y+22,x+88,y+22,x+77,y+33,x+2,y+33]);poly('#c35763',[x,y+26,x+82,y+26,x+75,y+30,x+3,y+30]);box(x+5,y+8,73,14,'#ffe4bb');box(x+14,y+1,50,8,'#f5b689');box(x+13,y,53,2,D);box(x+30,y-6,7,7,D);box(x+31,y-5,5,3,'#dc524f');box(x+49,y-10,1,12,D);box(x+45,y-6,8,1,D);
  for(let v=0;v<10;v++)box(x+7+v*7,y+11,5,5,v===6?'#ff9166':'#56416e');
  for(let v=0;v<6;v++)box(x+16+v*8,y+3,6,4,'#81516c');
  box(x+3,y+8,76,2,D);box(x+3,y+18,75,2,'#cc5b57');dot(x+10,y+24,3,3,D);dot(x+10,y+24,1,1,'#cf89a4');dot(x+64,y+24,3,3,D);dot(x+64,y+24,1,1,'#cf89a4')
 }
 seed=841;
 for(let i=0;i<4;i++){let x=[207,221,232,200][i],y=[21,15,19,30][i];line(x-3,y,x,y+2,M);line(x,y+2,x+3,y-1,M)}
 grad(123,60,'#ffba8c','#b57093','#6f5588','#403568');
 for(let y of [126,135,149,170]){line(0,y,432,y,'#514373');line(0,y+1,432,y+1,'#ffad8e')}
 for(let i=-7;i<7;i++)line(200+i*29,123,200+i*71,181,'#644672');
 for(let j=0;j<120;j++){let x=int(0,432),y=int(124,182);box(x,y,int(1,12),1,pick(['#c9718a','#704c7c','#ffa18c','#6d578a']))}
 for(let i=0;i<13;i++){box(i*39+7,97,3,27,D);box(i*39+9,97,1,27,'#be7491');box(i*39+6,121,5,3,D)}
 box(0,98,432,3,D);box(0,98,432,1,'#ffb777');box(0,112,432,2,M);
 for(let i=0;i<3;i++)wire(-4,-28+i*6,388,2+i*5,32+i*3,D);
 wire(385,11,442,-12,6,D);wire(387,21,449,-2,6,D);wire(-10,13,116,-17,10,D);
 box(386,0,6,140,D);box(386,0,1,140,'#905b83');box(381,127,15,14,D);box(365,8,46,3,D);
 line(386,59,353,38,D,2);box(345,36,42,2,D);poly(D,[332,41,339,35,352,35,359,41]);box(333,41,25,2,'#ff9866');box(335,42,21,2,Y);glow(345,43,23,'#ffc65991');
 for(let x of [371,382,396,405])box(x,4,3,5,D);
 const S=['#a58087','#6c5683','#383661','#23204d'];
 for(let i=0;i<8;i++){bush(int(-10,9),int(5,147),int(17,31),S);bush(int(422,437),int(-5,127),int(15,26),S)}
 bush(36,0,31,S);bush(79,4,16,S);bush(61,18,21,S);
 line(24,124,30,0,D,8);line(26,77,68,4,D,4);line(29,37,54,10,D,3);
 box(66,40,5,97,D);box(66,70,1,66,'#7e527a');box(43,43,52,32,D);box(45,45,48,27,'#ffeca7');box(46,46,46,25,'#24557c');
 ctx.font='17px "Microsoft YaHei","PingFang SC",sans-serif';ctx.fillStyle='#fff5ce';ctx.textAlign='center';ctx.fillText('北',59,64);ctx.fillText('栈',79,64);box(54,68,30,1,'#aacdbf');
 // Slats, ironwork, shadows and a ticket
 poly('#392858',[49,158,247,158,304,178,12,178]);line(82,162,290,162,'#724575',2);
 for(let x of [117,255]){box(x,103,6,59,D);box(x+2,141,5,24,D);line(x+2,143,x-7,164,D,4);box(x-9,165,13,3,D);line(x+2,149,x+10,158,M,3)}
 for(let j=0;j<4;j++){let y=106+7*j;box(94,y,184,7,D);box(95,y,182,5,'#9c5866');box(95,y,182,1,'#ffbd80');box(95,y+2,182,2,'#c77362');for(let k=0;k<10;k++)box(int(98,260),y+int(1,4),int(3,14),1,pick(['#9b5260','#e58f71']));box(118,y+2,2,2,M);box(257,y+2,2,2,M)}
 poly(D,[95,133,277,133,289,145,289,149,83,149,83,145]);poly('#ee9873',[96,133,276,133,287,145,85,145]);box(91,137,191,1,'#9a5264');box(86,142,200,1,'#915262');box(85,145,202,2,'#9a5063');
 line(86,141,86,127,D,3);line(86,127,104,124,D,3);line(281,142,281,126,D,3);line(267,124,281,126,D,3);
 if(!old){
  pierTicket({ctx,box,poly,line},side==='R'?234:145,140)
 }else{
  // A yellow raincoat turned towards a stack of nested stools
  poly(D,[295,163,359,159,385,171,284,171]);poly(D,[332,127,345,130,336,162,325,162,319,137]);poly(D,[344,132,356,131,360,159,348,159]);
  box(320,161,17,6,D);box(347,159,17,5,D);box(323,161,9,1,'#c17b7d');box(348,161,12,1,'#9d637d');
  poly(D,[321,83,326,69,338,63,351,66,358,87,351,94,356,99,365,139,349,145,313,143,316,117,304,122,300,106,322,93]);
  poly('#ec8d28',[323,81,329,70,338,65,350,68,356,86,350,94,354,100,363,137,349,143,315,141,318,113,305,120,302,106,325,94]);
  poly('#ffe157',[327,75,333,68,340,66,350,69,353,85,338,91,324,82]);poly('#442944',[324,79,333,84,331,93,323,89]);poly('#ffc225',[323,94,341,99,352,94,355,115,348,111,355,131,362,138,337,140,317,138]);
  poly('#ffe660',[323,94,335,98,325,103,321,116,306,120,304,106]);line(315,131,358,134,'#fff6be',2);line(327,97,343,99,'#d78037');box(300,107,8,6,'#ffb683');
  // 面铺的八只套凳。叠高后稍向左倾，最下面的凳脚与长椅之间透出栈道。
  const red='#db2742',rim='#ff7150',dark='#8c2449';
  for(const dir of [-1,1]){
   const x=306+dir*8,foot=x+dir*3;
   line(x,125,foot,161,D,5);line(x+1,128,foot+1,159,red,3);
   line(x+1,132,foot+1,158,rim);box(foot+1,153,3,3,'#fff3be');
   box(foot-1,161,7,3,D);box(foot,160,5,2,dark)
  }
  box(296,148,24,4,D);box(298,148,19,2,rim);
  for(let i=0;i<8;i++){
   const x=286+i,y=79+i*7;
   box(x+1,y+2,28,6,D);box(x+3,y+4,24,3,dark);
   box(x,y,30,6,D);box(x+1,y+1,28,4,red);box(x+2,y+1,25,1,rim);box(x+8,y+6,14,1,D);
   box(x+3,y+2,4,2,'#ff915f');box(x+22,y+2,5,3,dark)
  }
  poly(D,[286,79,290,75,311,75,315,80]);
  poly('#f54a42',[288,79,291,76,310,76,314,79]);box(292,76,12,1,'#ffb07a');
  box(298,77,6,2,dark);
  poly(D,[310,104,319,100,322,109,312,114,307,111]);
  poly('#ffdf4f',[316,100,327,99,320,112,310,111]);box(313,105,2,6,'#fffa94');
  box(307,105,6,6,'#d56344');box(306,105,6,4,'#ffb484');box(309,103,4,2,'#ffc188');pt(306,107,'#cd6359')
 }
 for(let x of [-6,8,28,63,405,422])bush(x,int(161,183),int(17,35),['#966680','#544071','#292455','#211d47']);
 for(let i=0;i<20;i++){let x=int(8,69),y=int(144,182);box(x,y,2,2,pick([L,'#e76e76','#ad91db']))}
 return c
}
function aquarium(){
 seed=3;const {c,ctx,box,line,dot,pt,grad,glow,wire,cloud,bush,star,poly}=art(null,340,88);
 grad(0,88,'#93ffe2','#21bfc8','#298cbe','#2e649f');
 for(let i=0;i<11;i++){let x=int(0,369);poly('#dbfff143',[x,-3,x+int(1,22),-3,x-49,88,x-68,88])}
 for(let i=0;i<100;i++)box(int(0,340),int(1,6),int(1,14),1,'#e0ffecb0');
 for(let j=0;j<72;j++){let x=int(0,355),y=int(3,85),r=int(1,3);dot(x,y,r,r,'#9effef88');pt(x-r+1,y-r+1,'#e3ffeb')}
 for(let j=0;j<6;j++){let x=int(0,340);bush(x,90,19,['#22b8b4','#185583','#13578c'])}
 ctx.drawImage(jewel('fish'),219,10,71,71);ctx.drawImage(jewel('fish'),276,36,39,39);
 for(let [x,y] of [[201,41],[304,24],[170,14],[36,67]])star(x,y,'#ffffcd',3);
 c.id='seaart';return c
}


