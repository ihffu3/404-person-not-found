// 卡纸先在各自的平面内画好。沿书脊翻转，竖片跟着立起，超过书边的灯牌另有一道反折。
(()=>{
 'use strict';
 const W=window.QCWorld,A=W.popBookArt,{paperCut:cut}=A;
 const {cos,sin,round,PI,abs,min,max,floor}=Math;
 const {dark,ink,violet,hair,wood,cedar,ochre,scarlet,rose,peach,skin,paper,cream,sheet,gold,lemon,sky,sea,mint,leaf,deep,blue,azure,silver,gray,white}=A.colors;
 const easing=x=>x*x*(3-2*x);
 const binding=['理发椅上的报纸','绕灯走一圈','玻璃门的背后','换我来接你'];
 const length=184,pw=404;
 let desk,ground,cover;
 function linen(){
  return cut(480,308,g=>{
   const {r,oval,line,panel,poly,rand,pick,glow}=g;
   for(let v=-2;v<320;v+=44){
    r(0,v,480,44,g.grad(v,44,wood,cedar,hair,ink));
    r(0,v+1,480,2,ochre);
    for(let i=0;i<130;i++){
     const u=rand(560)-69;
     r(u,v+3+rand(41),4+rand(72),1,pick([peach,hair,ink,skin])+'37')
    }
   }
   for(let v of [10,142,230])for(let u of [5,471]){
    oval(u,v,3,3,dark);line(u-2,v,u+2,v,gray)
   }
   // 船上蓝布和压着书角的两支铅笔。
   for(let u=13;u<471;u++)r(u,0,1,308,(u%6?blue:sea)+'a5');
   for(let v=0;v<308;v+=4)r(12,v,462,1,sky+'42');
   for(let u of [16,24,453,461])for(let i=-8;i<308;i+=10){
    r(u,i,2,6,cream+'ae');r(u+1,i-1,2,1,silver)
   }
   oval(8,80,37,36,ink+'84');oval(8,74,34,33,cream);oval(8,74,30,29,sky);
   oval(8,74,28,26,paper);oval(8,75,22,21,deep);oval(8,76,20,19,wood);oval(15,77,9,5,ochre);
   for(let j of [0,1]){
    const x=452+16*j,y=j?89:72;
    line(x-4,y,477+16*j,y+93,ink,12);
    line(x-3,y+1,478+16*j,y+93,j?rose:gold,10);
    line(x,y+3,481+16*j,y+93,j?peach:cream,2);
    poly(skin,x-5,y+3,x-3,y-13,x+7,y);r(x-4,y-15,3,5,ink)
   }
   glow(90,14,137,'#ffbf4f55')
  })
 }
 function board(){
  return cut(pw,length,g=>{
   const {r,line,panel,poly,oval,rand,pick}=g;
   panel(0,0,pw,length,deep,mint,ink);panel(4,1,396,178,sheet,paper,wood);
   for(let i=0;i<4;i++)r(6,166+i*3,392,2,i%2?ochre:paper);
   r(5,0,394,168,g.grad(0,168,ochre,peach,sheet,paper));
   for(let i=0;i<800;i++)r(rand(392)+6,rand(164)+1,rand(7)+1,2,pick([paper,ochre,cedar])+'32');
   for(let y of [5,11,155,160])r(12,y,378,2,wood+'67');
   for(let x of [12,388])r(x,8,2,152,wood);
   for(let i of [-1,1])for(let j of [-1,1]){
    const x=202+i*186,y=84+j*66;
    poly(scarlet,x,y,x-20*i,y,x,y-20*j);
    r(x-i*5-1,y-j*5-1,3,3,lemon)
   }
   // 右下角没有压好的纸，露出夹在两页间的红绳。
   r(353,121,12,55,scarlet);poly(scarlet,353,174,365,174,365,184,359,178,353,184);
   r(95,116,213,3,wood+'6e');r(107,127,187,2,wood+'4f');r(125,138,152,2,wood+'33')
  })
 }
 function front(){
  return cut(pw,length,g=>{
   const {r,panel,line,poly,label,oval}=g;
   panel(0,0,pw,length,blue,sky,dark);
   for(let i=0;i<200;i++)r(6+2*i,1,1,length-1,sky+'19');
   for(let x of [12,20,382,391])r(x,9,2,165,lemon);
   for(let y of [10,18,164,173])r(11,y,382,2,gold);
   for(let x of [31,371])for(let y of [30,151])oval(x,y,6,6,gold);
   panel(90,55,225,71,paper,lemon,wood);
   label('他记得自己撑伞',202,90,25,ink)
  })
 }
 function camera(turn,open){
  const yaw=.68*turn/6,a=sin(yaw),b=cos(yaw);
  const e=.45-.143*a,c=Math.sqrt(1-e*e),k=1-.39*abs(a);
  const alpha=PI*.5*easing(open),h=sin(alpha),m=cos(alpha);
  function at(x,z,y=0){
   return [240+k*(x*b+(z-90)*a),172+k*(e*(90+(z-90)*b-x*a)-y*c)]
  }
  return {at,h,m,span:k*b,side:-k*e*a}
 }
 function stage(c,v,j,d,t){
  const {at,h,m,span,side}=v;
  const g=W.ink(c,96),{poly}=g;
  function face(img,x,z,dy,depth,from=0,size=img.height,H=size,tall=0,opacity=1){
   const [u,y]=at(x,z,tall);
   const tip=at(x,z+depth*H,tall+dy*H);
   const sx=(tip[0]-u)/size,sy=(tip[1]-y)/size;
   c.save();c.globalAlpha=opacity;
   c.setTransform(span,side,-sx,-sy,u+sx*size,y+sy*size);
   c.drawImage(img,0,from,img.width,size,0,0,img.width,size);
   c.restore()
  }
  function card(img,x,z,hg=img.height){
   const w=img.width;
   const p=x-w/2,r=min(length-z,hg),safe=round(img.height*r/hg);
   const top=img.height-safe;
   // 书合上时下半段沿纸面压平，上半段反向躺下。
   if(r>0)face(img,p,z,h,m,top,safe,r);
   if(top)face(img,p,z+r*m,h,-m,0,top,hg-r,r*h)
  }
  function crease(x,z,w){
   poly(ink+'55',...at(x-w,z),...at(x+w,z),...at(x+w+20,z+25*h),...at(x-w+9,z+25*h));
   poly(cedar+'7d',...at(x-w,z),...at(x+w,z),...at(x+w,z+5),...at(x-w,z+5));
   for(let i of [-1,1]){
    const u=x+i*(w-5),y=min(22,z);
    poly(wood,...at(u-2,z),...at(u+4,z),...at(u+4,z-y),...at(u+4,z+y*m,y*h));
    poly(paper,...at(u,z),...at(u+4,z),...at(u+4,z+y*m,y*h))
   }
  }
  // 后页与被竖片挡住的底纸保持共用一条折痕。
  const bg=A.shop(j);
  const y=length-8;
  const page=ground||(ground=board());
  poly('#1c132fa8',...at(-207,-3,-3),...at(211,-3,-6),...at(213,191,-14),...at(-207,191,-10));
  for(let i=3;i>0;i--)face(page,-202,length,0,-1,0,length,length,-i*2.3);
  face(page,-202,length,0,-1);
  face(cover||(cover=front()),-202,0,h,m);
  face(bg,-197,0,h,m,0,bg.height,y,3*h);
  if(j===0){
   crease(101,26,74);card(A.mirror(d.lift,d.done>0),101,26);
   crease(-103,43,77);card(A.barber(d.lift,d.done>0),-103,43);
  }else if(j===1){
   crease(0,33,69);card(A.lamp(d.turn),0,33)
  }else if(j===2){
   crease(-140,49,30);card(A.postbox(),-140,49);
   crease(0,29,59);card(A.walk(true),0,29);
   crease(39,123,25);card(A.pole(),39,123,173)
  }else{
   crease(141,29,19);card(A.landing(),141,29);
   crease(0,30,88);card(A.today(d.ink,d.lean,d.done>=4),0,30);
   const kitty=cut(64,47,g=>A.cat(g,23,44,t));
   crease(-112,92,15);card(kitty,-112,92)
  }
  // 外封面未掀到眼睛上方时，从桌前只看到封皮。
  if(m*.45>h*.89)face(cover,-202,length*m,-h,-m,0,length,length,length*h)
 }
 function pair(c,d){
  const g=W.ink(c,745),{r,panel,poly,line,oval,label}=g;
  panel(10,13,459,281,blue,sky,dark);
  panel(14,16,451,272,paper,cream,wood);
  r(238,18,3,267,ochre);r(241,18,4,268,sheet);r(230,18,5,266,cream);
  for(let y=31;y<275;y+=17)for(let x of [19,244])r(x,y,213,1,'#dc786057');
  for(let i=0;i<2;i++){
   const home=d.first===i?false:true,u=i?253:26;
   const x=u+99;
   panel(u,54,199,181,cream,white,wood);r(u+6,60,187,152,home?sea:blue);
   const sand=home?sky:mint;
   for(let y=72;y<203;y+=14)r(u+10,y,177,1,sand+'59');
   c.drawImage(A.walk(home),u+5,60);
   for(let a of [-1,1]){
    const p=round(x+a*96);
    poly(a<0?scarlet:deep,p,53,p-a*29,53,p,79);
    poly(a<0?deep:scarlet,p,234,p-a*29,234,p,205)
   }
   label(i?'离开理发店':'去理发店',x,37,18,ink);
   label(home?'红 伞':'蓝 伞',x,224,14,home?scarlet:blue);
   if(d.done>=3){
    oval(u+160,188,19,19,scarlet);oval(u+160,188,17,17,cream);oval(u+160,188,15,15,scarlet);
    label(i?'回':'来',u+160,188,18,white)
   }
  }
  panel(66,244,349,34,deep,lemon,dark);
  label(d.done>=3?'他一个人来，奶奶接他走。':'哪一张，刘海还没剪短？',240,262,17,cream)
 }
 const names=['lift','turn','look','lean'];
 const limits=[6,15,6,6];
 const ready=d=>[d.lift===4,d.turn===4,d.look>=4,true][d.j];
 const xstep=(i,max)=>51+round(i*378/max);
 function strip(g,d){
  const {r,poly,line,oval,panel,label}=g;
  const n=limits[d.j],u=d[names[d.j]],x=xstep(u,n),hot=ready(d);
  panel(17,263,446,39,ink,skin,dark);panel(45,277,390,12,cedar,gray,dark);
  for(let i=0;i<=n;i++){
   const x=xstep(i,n);
   oval(x,282,4,4,dark);oval(x,282,3,3,i<u?gold:paper)
  }
  const edge=hot?mint:lemon;
  for(const s of [-1,1]){
   const a=240+s*205;
   poly(edge,a+s*6,282,a-s*3,276,a-s*3,288)
  }
  panel(x-12,267,25,31,hot?sea:scarlet,edge,dark);
  r(x-8,274,17,17,hot?leaf:rose);r(x-6,276,13,13,edge);
  for(let i=0;i<3;i++)r(x-4+i*4,278,1,9,wood)
 }
 function render(canvas,d,opt={}){
  const c=canvas.getContext('2d');
  c.imageSmoothingEnabled=false;
  c.drawImage(desk||(desk=linen()),0,0);
  if(opt.pair){pair(c,d);return}
  const open=opt.open??1,yaw=d.j===2?d.look:0;
  const v=camera(yaw,open);
  stage(c,v,d.j,d,opt.t||0);
  const g=W.ink(c,602);
  if(!opt.photo){
   strip(g,d)
  }else{
   g.panel(96,265,288,34,ink,gold,dark);
   g.label('芦桥　·　'+binding[d.j],240,283,17,paper)
  }
 }
 const print=(d,opt={})=>{
  const a=W.paperCanvas(480,308);
  render(a,d,{...opt,photo:true});return a
 };
 // 船舱的绿长凳上有一本蓝封面的立体书。完篇后成品一直摊在这里。
 function bench(g,d){
  const {r,panel,poly,line,oval}=g;
  if(d?.done!==4){
   panel(35,210,46,28,blue,sky,dark);panel(38,211,42,24,paper,white,wood);
   panel(34,207,46,27,blue,sky,dark);r(39,208,3,25,deep);r(67,232,3,9,scarlet);
   r(46,214,28,13,gold);r(47,215,26,11,cream);r(50,218,20,2,wood);r(52,222,12,1,wood);
   return
  }
  const x=57;
  panel(29,204,59,34,blue,mint,dark);panel(31,206,55,29,sheet,paper,wood);
  panel(30,196,57,29,deep,sky,dark);r(32,197,53,23,blue);oval(76,202,4,4,lemon);
  r(32,219,53,3,sea);
  const a=(d.lean-3)*2;
  const u=x+a;
  line(x,219,u,197,wood,2);poly([sky,rose,mint][d.ink],u-18,207,u-11,200,u,196,u+9,199,u+18,207);
  for(let i=-1;i<=1;i++)line(u,198,u+i*10,206,gold);
  for(let i of [-1,1]){
   const y=i<0?213:216;
   r(x+i*7-5,y+2,11,10,i<0?leaf:scarlet);oval(x+i*7,y,5,6,ink);oval(x+i*7,y+1,4,4,skin);
   r(x+i*7-4,y-5,9,4,i<0?hair:gray)
  }
 }
 W.foldBook={render,print,bench,binding,names,limits,ready}
})();
