// 正面是提起的经线。绕书签的长边翻到背面，左右和压在上面的线都会互换。
(()=>{
 'use strict';
 const W=window.QCWorld,m=Q.weaving;
 const ink='#211b36',night='#322542',plum='#58304a',cherry='#923d48',wine='#6a3845',
  oak='#98503f',wood='#bc6845',rim='#eb9a57',glint='#ffe393',paper='#ffeec0',white='#fffbe8',
  page='#efc58d',deep='#114654',lake='#116078',aqua='#6fcbc0',light='#cef1d3',sun='#ffbc55';
 // 暗、亮两纱各有阴面、主色和反光。竖纹和横纹即使只看明暗也分得清。
 const inks=[
  ['#153451','#176d94','#77d6ed','#ae5926','#ffc553','#fff1a0'],
  ['#352044','#6d326e','#ca76a2','#b28162','#fff0cb','#ffffff'],
  ['#17383a','#186153','#74cba2','#ae4229','#ff9843','#ffde87'],
  ['#2a1f5b','#54459a','#ac99df','#338978','#9af2c7','#e2ffe1'],
  ['#55192d','#ab3040','#ff8164','#c57c85','#ffe1ce','#fff7ec'],
  ['#17234e','#2b4084','#7395ce','#b75765','#ffa8a0','#ffdee0']
 ];
 function face(bits,back){
  if(!back)return bits;
  let rev=0;
  for(let i=0;i<12;i++)rev=rev*2+1-(bits>>i&1);
  return rev
 }
 function boards(g,w,h){
  const {r,line,rand,pick,grad,oval}=g;
  r(0,0,w,h,grad(0,h,wine,cherry,oak,plum));
  for(let y=-12;y<h;y+=38){
   r(0,y,w,2,night);r(0,y+2,w,1,rim);
   for(let j=0;j<27;j++){
    const a=rand(w);
    r(a,y+rand(32)+4,rand(84)+3,1,pick(['#ffe49838','#53224550','#35164478']))
   }
   const x=rand(w);oval(x,y+21,9,3,'#59204560');r(x-9,y+21,18,1,'#3a1d40a0')
  }
  for(const x of [14,w-15])for(const y of [15,h-13]){
   oval(x,y,5,5,night);oval(x,y,4,4,rim);oval(x-1,y-1,3,2,glint);line(x-2,y+2,x+2,y-2,wine,2)
  }
 }
 function cell(g,b,x,y,w,h,inks){
  const {r}=g,i=b?0:3;
  r(x,y,w,h,inks[i]);r(x,y,w-1,h-1,inks[i+1]);
  if(b){
   r(x+1,y,1,h-1,inks[2]);
   if(w>7)r(x+w-4,y,1,h-1,inks[0]+'88')
  }else{
   r(x,y+1,w-1,1,inks[5]);
   if(h>7)r(x,y+h-4,w-1,1,inks[3]+'88')
  }
 }
 function fabric(g,d,x,y,w,h,rows,back=d.flip){
  const dyes=inks[d.palette],{r,line,oval}=g;
  r(x-3,y-3,12*w+6,rows.length*h+6,ink);
  r(x-2,y-2,12*w+4,rows.length*h+4,dyes[3]);
  for(let j=0;j<rows.length;j++){
   const bits=face(rows[j],back);
   for(let i=0;i<12;i++)cell(g,bits>>i&1,x+i*w,y+j*h,w,h,dyes)
  }
  for(let j=0;j<rows.length*h;j+=4){
   for(let k of [-2,12*w])r(x+k,y+j,2,2,dyes[2])
  }
  for(let j=0;j<12;j++){
   const a=x+j*w+w/2,b=y+rows.length*h+3,mid=a+(j%2?-1:1)*w*.36;
   const z=b+4+(j*7)%4;
   line(a,b,mid,b+3,dyes[0],2);
   for(let i=-1;i<2;i++)line(mid,b+3,a+i+1,z+5+i,dyes[i===0?2:1],1);
   oval(mid,b+3,1,1,dyes[4])
  }
 }
 function yardage(d){
  const rows=m.ribbon(d);
  if(!rows.length)return [];
  if(rows.length>=14)return rows;
  return [...rows,...Array.from({length:14-rows.length},(_,i)=>rows[i%rows.length])]
 }
 function tab(canvas,d){
  const g=W.ink(canvas.getContext('2d'));
  g.c.clearRect(0,0,canvas.width,canvas.height);
  fabric(g,d,5,3,4,6,yardage(d));
  g.r(4,2,50,3,ink);g.r(6,3,46,1,glint)
 }
 function shuttle(g,x,y,dir,colors){
  const {poly,r,oval,line}=g;
  oval(x,y+9,35,6,'#1a142994');
  poly(ink,x-37,y,x-23,y-12,x+23,y-12,x+37,y,x+23,y+13,x-23,y+13);
  poly(wood,x-34,y,x-22,y-10,x+22,y-10,x+34,y,x+22,y+10,x-22,y+10);
  r(x-21,y-10,43,3,glint);r(x-21,y+7,43,2,rim);r(x-20,y-6,41,12,ink);
  r(x-23,y,46,2,page);
  for(let j=-14;j<=14;j+=2){
   r(x+j,y-5+(j%3===0?1:0),2,11,colors[4]);
   r(x+j,y-4,1,8,colors[3]);r(x+j,y-3,1,3,colors[5])
  }
  for(const a of [-1,1]){oval(x+25*a,y,3,3,ink);oval(x+25*a,y,1,1,glint)}
  line(x+dir*26,y,x+dir*32,y,white)
 }
 // 上栏是样卡，中栏是当前梭口，最下方卷入已织好的布。
 function board(canvas,d,opt={}){
  const g=W.ink(canvas.getContext('2d'),181),{r,p,oval,path,panel,line,poly,label,glow,grad}=g;
  const t=d.table,plan=m.plans[t],n=plan.count,rows=m.sample(d),steps=rows.length;
  const ready=m.ready(d),target=plan.picks[d.n],back=steps%2,free=t===3;
  const dyes=inks[d.palette],step=26,x0=84,y0=100;
  const hidden=t===2&&d.n>3&&!opt.peek;
  const fold=6-d.n,preview=m.expand(t,d.lift),answer=free?0:m.expand(t,target);
  const dx=opt.x??(back?437:43),beat=opt.beat||0;
  boards(g,480,270);
  r(0,0,480,220,'#1c12354d');glow(124,17,228,'#ffcf7c59');
  panel(16,16,448,193,plum,wood,ink);
  r(24,28,432,171,grad(28,171,ink,night,plum,ink));
  for(const x of [48,401]){
   r(x,8,31,204,ink);r(x+2,9,26,203,oak);r(x+4,9,16,204,wood);
   r(x+4,9,3,202,rim);r(x+8,9,1,202,glint);r(x+18,9,3,202,oak);
   for(let j=65;j<=184;j+=13)r(x+11,j,j%3?8:14,2,rim)
  }
  // 侧边两只线轮和梭槽。
  for(let j=0;j<2;j++){
   const x=j?434:46,i=j?3:0;
   panel(x-13,132,26,61,wood,glint,wine);
   r(x-16,139,33,46,ink);r(x-14,139,29,46,dyes[i]);
   for(let y=140;y<185;y+=3){
    r(x-13,y,22,2,dyes[i+1]);r(x-8,y,7,2,dyes[i+2])
   }
   for(const y of [133,185])panel(x-20,y,40,6,rim,glint,wine)
  }
  for(let j=0;j<12;j++){
   const x=x0+j*step+12,up=preview>>j&1;
   r(x-3,37,8,125,ink);
   for(let k=-2;k<=2;k++)r(x+k,40,1,112,dyes[up?(k===-1?2:1):0]);
   panel(x-5,up?58:71,11,12,up?sun:wood,glint,wine);
   r(x-2,up?61:74,5,4,up?ink:plum)
  }
  panel(21,9,438,44,ink,rim,plum);
  panel(26,12,428,37,paper,white,page);
  label(free?'花样':'纸样',54,31,18,plum);
  if(free){
   if(rows.length)for(let j=0;j<12;j++)cell(g,rows.at(-1)>>j&1,x0+step*j,19,step,23,dyes);
   else label('挑几块踏板，织你自己的花样',240,31,17,wine);
   label(steps+'/12',424,31,15,deep)
  }else{
   for(let j=0;j<12;j++){
    const x=x0+step*j,up=answer>>j&1;
    if(hidden){
     r(x,19,25,23,page);r(x+4,23,16,15,'#faddaa');
     if(j===5||j===6)label('?',x+12,31,18,wine)
    }else{
     cell(g,up,x,19,step,23,dyes);
     if(up)r(x+10,22,5,15,white);else r(x+5,28,15,5,wine)
    }
   }
   label((steps+1)+'/'+plan.picks.length,425,31,17,plum)
  }
  const edge=back?396:84;
  r(0,87,480,37,ink);r(0,89,480,28,wine);
  r(0,90,480,2,rim);r(0,117,480,3,wood);
  for(let j=0;j<12;j++){
   const x=x0+step*j,up=preview>>j&1;
   cell(g,up,x,y0-9,step,25,dyes);
   if(up)r(x+10,y0-6,5,18,white);else r(x+5,y0+1,15,5,wine);
   const diff=!free&&!hidden&&!ready&&(preview^answer)>>j&1;
   if(diff){
    const xx=x+12;
    poly('#ff7871',xx-6,84,xx+7,84,xx,90)
   }
   const selected=opt.hint===j%n;
   const yy=up?62:75;
   oval(x+12,yy,10,10,ink);
   oval(x+12,yy,9,9,selected?white:up?light:'#eed199');
   label(String(j%n+1),x+12,yy+1,15,ink)
  }
  // 同一根线从纡管里走出来。提起的经线压在它上面，梭子经过后不会全变成一片黄。
  if(opt.x!=null){
   const left=Math.max(84,Math.min(edge,dx)),right=Math.min(396,Math.max(edge,dx));
   g.windowBox(left,90,Math.max(0,right-left),27,()=>{
    r(84,101,312,9,dyes[4]);r(84,102,312,2,dyes[5]);
    for(let j=0;j<12;j++)if(preview>>j&1)cell(g,1,84+step*j,91,step,25,dyes)
   })
  }
  shuttle(g,dx,104,back?-1:1,dyes);
  if(ready&&opt.x==null){
   const sign=back?-1:1;
   const x=back?437:43;
   r(x-16,68,32,5,white);poly(white,x+20*sign,70,x+7*sign,60,x+7*sign,82)
  }
  // 每次过梭都把织物卷下一格。倒织时保留已织好的对称行作参照。
  const seen=rows.slice(-7);
  for(let j=0;j<seen.length;j++){
   const y=140+(seen.length-j-1)*9,bit=seen[j];
   for(let i=0;i<12;i++)cell(g,bit>>i&1,84+step*i,y,step,9,dyes);
   if(hidden&&j===fold){
    for(const x of [81,398]){
     const side=x<200?1:-1;
     poly(white,x,y+4,x-11*side,y-2,x-11*side,y+11)
    }
    r(84,y,312,1,white);r(84,y+8,312,1,white)
   }
  }
  if(!steps)label(free?'自由织带':'已织好的花纹会留在这里',240,170,16,'#e4b38f');
  const shaft=122+beat*9;
  panel(63,shaft,354,16,wood,glint,wine);r(68,shaft+4,343,2,rim);
  for(let i=0;i<25;i++)r(83+13*i,shaft+8,2,5,ink);
  for(const x of [72,407]){oval(x,shaft+7,5,5,ink);oval(x,shaft+7,3,3,sun)}
  panel(29,204,422,52,night,rim,ink);
  for(let j=0;j<n;j++){
   const gap=Math.min(404/n,97),x=240+gap*(j-(n-1)/2),on=d.lift>>j&1,y=on?215:208;
   const f=opt.hint===j;
   if(f)r(x-31,y-3,62,46,white);
   panel(x-28,y,56,41,on?deep:wood,on?aqua:glint,ink);
   r(x-24,y+4,48,29,on?lake:rim);r(x-23,y+32,46,2,on?aqua:page);
   label(String(j+1),x,y+19,23,on?white:ink);
   if(on)for(const a of [-1,1])r(x+17*a-1,y+7,3,20,light);
   else for(const a of [-1,1])r(x+17*a-4,y+16,8,3,oak)
  }
  for(let j=0;j<2;j++){
   const x=j?466:14;panel(x-7,215,14,34,wine,glint,ink);
   r(x-3,219,6,26,ready?light:wood)
  }
 }
 function pageScene(g,x,y,atSea,on){
  const {r,p,line,poly,oval,grad,windowBox}=g;
  windowBox(x,y,126,97,()=>{
   r(x,y,126,97,grad(y,97,'#865e88','#ff8960',glint));
   oval(x+(atSea?95:27),y+25,16,16,paper);
   for(let i=0;i<4;i++){
    const u=x+18+i*35;
    r(u-35,y+15+i*8,31,2,'#ffe3a7aa');r(u-20,y+11+i*8,14,5,'#ffe3a7aa')
   }
   poly('#87617e',x,y+67,x,y+36,x+29,y+53,x+85,y+36,x+126,y+46,x+126,y+69);
   r(x,y+57,126,40,grad(y+57,40,'#648992',lake,deep));
   for(let i=0;i<60;i++)r(x+g.rand(124),y+58+g.rand(40),g.rand(18)+2,1,g.pick([aqua,light,'#ffab71','#473361']));
   const u=x+(atSea?58:73),v=y+65;
   poly(ink,u-42,v,u+42,v,u+30,v+14,u-29,v+14);
   poly(wood,u-37,v+2,u+36,v+2,u+29,v+9,u-29,v+9);
   r(u-40,v+1,81,2,sun);r(u-16,v+15,48,1,glint);
   r(u+6,v-53,3,54,ink);r(u+4,v-54,6,3,ink);
   poly(cherry,u+9,v-52,u+25,v-48,u+9,v-44);
   poly(ink,u+4,v-48,u-23,v-7,u+4,v-7);poly(paper,u+3,v-44,u-20,v-9,u+3,v-9);
   poly(page,u+10,v-39,u+27,v-9,u+10,v-9);
   for(let i=0;i<3;i++)r(u-9+i*4,v-20,2,1,oak);
   if(!atSea){
    r(x,y+70,55,6,ink);r(x,y+70,54,2,rim);
    for(const z of [11,42]){r(x+z,y+64,4,32,wine);r(x+z-1,y+63,6,4,ink)}
   }
   const a=x+31,b=y+(atSea?64:69);
   r(a-5,b-13,11,13,ink);r(a-4,b-13,9,10,'#bd3e40');oval(a,b-16,5,5,ink);
   r(a+1,b-17,4,4,glint);r(a-4,b-22,8,3,lake);
   if(atSea){
    r(a+8,b-6,12,7,plum);r(a+9,b-5,10,4,aqua);r(a+14,b-5,2,4,white)
   }else{
    line(a+3,b-8,a+12,b-13,paper,2);line(a+12,b-13,u-18,v-12,white)
   }
   if(!on)r(x,y,126,97,'#e6ae7bb8')
  });
  r(x,y+96,126,2,wine)
 }
 // 书签的两面分别指向同一页跨版上的两幅插图。
 function photo(d,c=W.paperCanvas(),turn=1){
  const g=W.ink(c.getContext('2d'),304),{r,p,poly,line,panel,oval,label,glow,grad}=g;
  boards(g,480,270);glow(110,4,220,'#ffe79d52');
  panel(20,26,440,228,deep,aqua,ink);panel(27,23,426,222,page,glint,oak);
  for(let i=0;i<4;i++){
   const y=238-i*3;r(31+i*2,y,417-i*4,1,paper);
   r(34+i*2,y+1,411-i*4,1,wood)
  }
  for(let i=0;i<2;i++){
   const a=i?1:-1;
   poly(ink,240,32,240+a*63,18,240+a*202,18,240+a*202,229,240+a*57,229,240,243);
   poly(i?'#ffe8b0':paper,240,35,240+a*62,21,240+a*199,21,240+a*199,226,240+a*56,226,240,240);
   const x=i?297:57,on=!!i===d.flip;
   label(i?'带布上船':'留下缝帆',x+63,45,18,on?deep:oak);
   if(on)r(x+17,56,92,2,cherry);
   pageScene(g,x,65,!!i,on);
   for(let j=0;j<3;j++){
    r(x,175+j*10,115-j*14,2,i?wood:oak);
    r(x+23+j*4,175+j*10,5,2,paper)
   }
   r(x+11,210,99,1,wood);oval(x+61,210,4,4,on?cherry:page)
  }
  const rows=yardage(d);
  r(176,17,128,230,'#59263c17');
  g.c.save();g.c.translate(240,0);g.c.scale(Math.max(.03,turn),1);
  r(-44,22,99,204,'#32163e50');
  fabric(g,d,-48,15,8,14,rows);
  panel(-53,7,106,14,plum,glint,ink);r(-45,11,90,3,sun);
  for(const x of [-48,48])oval(x,13,2,2,paper);
  g.c.restore();
  return c
 }
 function piece(canvas,d,level){
  if(level>=3){photo(d,canvas);return}
  const g=W.ink(canvas.getContext('2d'),71),{r,oval,panel,label,poly,glow}=g;
  boards(g,480,270);glow(56,0,288,'#feca7b66');
  panel(57,29,366,214,page,white,wine);r(63,34,354,202,paper);
  r(74,48,2,174,cherry);
  for(let i=0;i<8;i++)r(81,48+i*24,323,1,'#d1a099');
  label(level===1?'留一指宽':'斜纹接上了',240,66,21,deep);
  const rows=[0,1].slice(0,level).flatMap(t=>m.ptn(t));
  const y=142-rows.length*7;
  r(122,y,247,rows.length*14+7,'#48223d62');fabric(g,d,120,y,20,14,rows,false);
  for(let j=0;j<2;j++){
   const x=89+j*302,y=90+j*109;
   oval(x,y,11,11,plum);oval(x,y-1,9,9,j?lake:cherry);
   for(let a=-1;a<=1;a+=2)for(let b=-1;b<=1;b+=2)oval(x+3*a,y-1+3*b,1,1,paper)
  }
  for(let y=75;y<214;y+=5)r(389,y,4,2,wood);
 }
 W.warp={face,board,photo,tab,piece,inks,fabric,yardage}
})();
