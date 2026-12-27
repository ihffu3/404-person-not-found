// 南门。傍晚从蓝棚子望见晚霞，绕过路口就是元宵的灯街。
(()=>{
 'use strict';
 const W=window.QCWorld ||= {},scenery=W.scenery ||= {};
 const market={
  spawn:[237,196],walk:[20,140,460,247],
  blocks:[[20,140,176,151],[281,140,460,151],[20,172,156,214],[313,171,460,215],
          [20,234,58,247],[423,235,460,247]],
  spots:{ndl:[369,121],mrb:[141,133],wash:[54,87],sew:[73,182],guest:[388,174],exit:[224,109]},
  approach:{ndl:[350,159],mrb:[150,161],wash:[54,156],sew:[77,224],guest:[388,225],exit:[224,154]}
 };
 const fair={
  spawn:[230,199],walk:[19,147,461,247],
  blocks:[[19,147,143,155],[149,147,267,162],[331,147,461,157],[19,174,150,213],
          [341,172,461,214],[19,237,58,247],[431,237,461,247]],
  spots:{ltn:[80,106],tos:[94,184],lio:[216,116],toy:[386,107],sugar:[406,177],exit:[305,119]},
  approach:{ltn:[80,162],tos:[94,224],lio:[216,169],toy:[386,164],sugar:[406,224],exit:[305,152]}
 };
 const {sin,cos,round,abs,min,max,floor,sqrt,PI}=Math;
 const ink='#201838',plum='#563050',brown='#914449',red='#da3c47',gold='#ffaf4d',
  sun='#ffdf87',milk='#fff6d1',aqua='#aff4e8',jade='#277a81',navy='#30325d';
 const valid=(n,length=3)=>Number.isInteger(n)&&n>=0&&n<length?n:0;
 // 沿用桌面的离屏画布和整数像素画笔。摊位的纹理另用自己的种子，避免影响旧站。
 function surface(){
  const a=art(null,480,270),{ctx:c,box:r,pt:p,dot:o,line:l,star,glow}=a;
  let seed=331;
  const roll=n=>floor(n*((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  const pick=arr=>arr[roll(arr.length)];
  const shape=(color,...v)=>a.poly(color,v);
  function path(color,...v){for(let i=2;i<v.length;i+=2)l(v[i-2],v[i-1],v[i],v[i+1],color)}
  function wire(x,y,X,Y,dip,col=ink){
   a.wire(x,y,X,Y,dip,col);
   return u=>{const t=(u-x)/(X-x);return round((1-t)*y+t*Y+dip*4*t*(1-t))};
  }
  function band(x,y,w,h,...cols){
   const g=c.createLinearGradient(0,y,0,y+h);
   cols.forEach((col,i)=>g.addColorStop(i/(cols.length-1),col));r(x,y,w,h,g);
  }
  function halo(x,y,w,h,color){
   c.save();c.translate(round(x),round(y));c.scale(1,h/w);
   const g=c.createRadialGradient(0,0,0,0,0,w);
   g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');r(-w,-w,2*w,2*w,g);c.restore();
  }
  function panel(x,y,w,h,col,top=gold,low=ink){
   r(x-1,y-1,w+2,h+2,low);r(x,y,w,h,col);r(x,y,w,1,top);r(x,y,1,h,top+'ad');
  }
  function bead(x,y,w,h,col,edge=ink){
   o(x,y,w,h,edge);o(x,y,max(1,w-1),max(1,h-1),col);
  }
  return {c,r,p,o,l,star,glow,roll,pick,shape,path,wire,band,halo,panel,bead};
 }
 // 字模是招牌的一部分。小字和图标一样逐点上色。
 const signs={
  '洗':['100100100','010111111','000100100','101111111','010010100','000010100','010100101','100100101','101000111'],
  '衣':['000010000','111111111','000010000','000110001','001011010','010010100','100010010','000011001','000010000'],
  '面':['111111111','000010000','111111111','101000101','101111101','101000101','101111101','101000101','111111111'],
  '南':['000010000','111111111','000010000','111111111','101000101','111111111','100010001','101111101','100010011'],
  '門':['111101111','100101001','111101111','100101001','111101111','100000001','100000001','100000001','100000011']
 };
 function glyph(g,word,x,y,col,k=1){
  [...word].forEach((letter,n)=>signs[letter].forEach((row,j)=>{
   for(let i=0;i<row.length;i++)if(row[i]==='1')g.r(x+(i+n*12)*k,y+j*k,k,k,col);
  }));
 }
 function garland(g,x,y,X,Y,dip,step,night){
  const {r,p,o,halo,wire}=g,h=wire(x,y,X,Y,dip);
  for(let a=x+8,i=0;a<=X-3;a+=step,i++){
   const b=h(a),tone=i%3===1&&night?'#fa795a':'#ffb65f';
   r(a-1,b,3,4,ink);o(a,b+5,3,4,plum);o(a,b+5,2,3,tone);r(a-1,b+3,2,3,sun);p(a,b+5,milk);
   halo(a,b+5,12,14,night?'#ff774ba0':'#ff9d5178');
  }
 }
 function roundLight(g,x,y,w,h,shade=red){
  const {o,r,l,p,halo}=g;
  o(x,y,w+1,h+1,ink);o(x,y,w,h,shade);o(x,y,round(w*.74),h,'#ff5a3d');
  o(x,y,round(w*.42),h-1,'#ffa14a');
  for(const dir of [-1,1]){
   const a=x+round(w*.46)*dir;l(x+dir*2,y-h,a,y,'#b9403a');l(a,y,x+dir*2,y+h,'#b9403a');
  }
  r(x-4,y-h-2,9,3,ink);r(x-3,y-h-1,7,1,gold);r(x-4,y+h,9,3,ink);
  r(x-3,y+h,7,1,gold);p(x-1,y-2,milk);r(x-1,y-1,2,4,sun);
  halo(x,y,w*2.3,h*2.3,'#ff815779');
 }
 function tassel(g,x,y,length,k){
  const {r,l,o}=g;
  l(x,y,x+k,y+length,plum,3);l(x+1,y,x+k+1,y+length,'#f86046');
  o(x+1,y+2,2,2,ink);o(x+1,y+2,1,1,gold);
  r(x+k,y+length-2,3,5,red);r(x+k,y+length-2,3,1,sun);
 }
 function canopy(g,x,y,w,h,night=false){
  const {r,p,o,pick,roll}=g;
  const colors=night?['#171332','#252043','#31234d','#60325b','#a84a63']:
   ['#221e44','#302b59','#38516a','#576e74','#bd876e'];
  for(let i=0;i<w*3;i++){
   const a=roll(2*w)-w,b=round((roll(2*h)-h)*sqrt(1-a*a/w/w)),k=roll(2);
   o(x+a,y+b,3+roll(6),2+roll(4),colors[k]);
   for(let j=0;j<9;j++){
    const u=x+a-6+roll(12),v=y+b-6+roll(9);
    r(u,v,1+roll(5),2,pick(colors.slice(1,4)));p(u+1,v-1,colors[3+k]);
   }
  }
 }
 // 云层、江面和老城的外轮廓。两侧屋瓦、招幌和电线依次盖上去。
 function horizon(g,night,phase){
  const {r,p,l,o,band,halo,roll,pick,star}=g;
  const palette=night?['#131637','#20205d','#364699','#975b9e','#f47b95']:
   ['#444d9b','#956cc5','#f38ab3','#ffb576','#ffdc92'];
  band(0,0,480,113,...palette);
  for(let j=0;j<155;j++){
   const x=roll(480),y=roll(61);
   if(night||y<28)p(x,y,pick(['#f8e3ed','#b9bae3','#ffcca8','#f9b4c5']));
   if(!roll(23))star(x,y,milk,1);
  }
  if(!night){
   halo(216,69,103,91,'#ffc166da');halo(216,69,56,51,'#fff39cb0');o(216,69,17,17,'#fff9ca');
   for(let i=0;i<20;i++)r(175+roll(62),69+roll(16),10+roll(21),1,'#ffc8717a');
  }else{
   halo(332,13,38,35,'#f3baff69');o(332,13,10,10,'#fef1c1');
   o(329,8,3,2,'#ecd6c2');o(337,16,2,2,'#edd3bb');o(332,19,2,1,'#fff8eb');
  }
  for(const [x,y,w,h] of [[22,27,54,10],[145,47,42,14],[301,44,47,11],[411,19,44,10]]){
   const clouds=[];
   for(let i=0;i<34;i++){
    const a=roll(2*w)-w,b=round(h*(1-abs(a)/w)*(.5+roll(7)/10));
    clouds.push([x+a,y-b,roll(13)+6,roll(5)+2]);
   }
   for(let j=0;j<3;j++)for(const [a,b,u,v] of clouds){
    o(a+2*j,b-j*2,u,v,(night?['#c66b9e','#4f3f80','#39377d']:['#ffcf84','#ed89a3','#b969ac'])[j]);
   }
  }
  W.hourSky?.(g.c,night?'fair':'market',phase);
  if(phase)night=phase==='night';
  for(let j=0;j<3;j++)for(let x=0;x<480;x++){
   const y=round(84+sin(j+x*.054)*4+cos(x*.022-j*.48)*6+sin(x*.3)*.7+j*6);
   r(x,y,1,116-y,(night?['#75518d','#514182','#38376c']:['#d97783','#a35e85','#774c82'])[j]);
  }
  for(let j=0;j<2;j++)for(let x=67;x<406;){
   const w=8+roll(12),y=80+roll(18)+j*5,wall=(night?['#413674','#2b285b']:['#935487','#523f72'])[j];
   r(x,y,w,33,wall);r(x,y,3,33,'#ed888553');r(x-1,y,w+2,1,night?'#a76d90':'#ffa07f');
   if(!roll(4)){r(x+3,y-6,1,6,wall);l(x,y-4,x+7,y-5,wall);p(x+4,y-7,sun)}
   for(let u=x+3;u<x+w-1;u+=4)for(let v=y+3;v<110;v+=5)
    r(u,v,2,2,pick([gold,'#f9bda5','#655481','#392857',sun]));
   x+=w+1;
  }
  band(0,107,480,21,night?'#925688':'#ffa17c',night?'#4e458e':'#c16f95','#624776');
  for(let i=0;i<230;i++){
   const x=104+roll(265),y=107+roll(19);
   r(x,y,1+roll(10),1,pick([sun,'#e78690','#8c5186','#e78690','#8e6eac']));
  }
  if(!night)halo(216,84,95,56,'#ffd07879');
  for(let x=128;x<341;x+=12){r(x,115,2,14,navy);r(x,115,1,14,'#db8995')}
  r(128,115,215,2,navy);r(128,114,215,1,'#fcb49c');r(128,121,215,1,navy);
 }
 function flagstones(g,night){
  const {r,l,shape,p,band,halo,roll,pick}=g;
  const base=night?['#844c76','#60416e','#473761','#28244e']:['#de8d87','#b56c80','#856185','#4c436f'];
  band(0,125,480,145,...base);
  let h=7;
  for(let y=125;y<270;y+=h,h+=2){
   for(let x=-roll(29);x<480;){
    const w=roll(h*2)+h*2+8;
    r(x,y,w-1,h-1,pick(['#ffcb9a19','#29154622','#9a72b829','#3c31671a']));
    r(x+1,y,w-2,1,'#ffd7b34f');r(x+1,y+h-1,w,1,'#261b4b83');
    l(x,y,x+round((x-240)*.03),y+h-2,'#2a1a514c');
    for(let i=0;i<w*.19;i++){
     const a=x+roll(w),b=y+roll(h-3)+2;
     r(a,b,1+roll(6),1,pick(['#341a483b','#281c4429','#ffd3953a','#f6bdd733']));
     if(!roll(13))p(a-2,b+1,sun);
    }
    x+=w;
   }
  }
  shape('#23174769',0,134,173,141,108,203,71,270,0,270);
  shape('#2a194854',280,142,480,127,480,270,414,270);
  for(const [x,y,w,h,col] of [[67,168,91,36,'#fd8759a3'],[223,160,65,99,night?'#ff6b5379':'#ffb96fb0'],
   [380,173,103,54,'#ff8159af'],[365,229,62,34,'#f87d6289'],[115,230,64,30,'#ffc66561']])halo(x,y,w,h,col);
  for(const [x,y,w] of [[242,173,30],[372,235,39],[156,231,40],[44,157,23]]){
   for(let i=0;i<54;i++){
    const a=x+roll(w)-roll(w),b=y+roll(14)-7;
    r(a,b,1+roll(10),1,pick(['#fff6ce4f','#ff856970','#f4918173','#2f25594a']));
   }
  }
  for(let j=0;j<32;j++){
   const x=roll(480),y=146+roll(124);
   if(abs(x-242)>115||!roll(3)){
    l(x,y,x+3,y+1,plum);l(x,y-1,x+2,y,pick(night?['#f5ab6c',red,'#da617b']:['#f28570','#ffc06f','#6f6782']));
   }
  }
  band(0,220,480,50,'#26183a00','#1c163256');
 }
 function awning(g,x,y,w,h,colors){
  const {shape,r,l,o}=g;
  const n=round(w/16),col=w/n;
  shape(ink,x-2,y+h,x+14,y-2,x+w-14,y-2,x+w+1,y+h+2);
  for(let j=0;j<n;j++){
   const a=round(x+j*col),b=round(x+(j+1)*col),u=round(x+14+j*(w-28)/n),v=round(x+14+(j+1)*(w-28)/n);
   shape(colors[j%2],u,y,v,y,b-1,y+h,a,y+h);l(u,y,a,y+h,colors[3]);
   l(u+1,y,a+1,y+h,colors[2]);r(a,y+h,b-a,6,colors[3]);
   o(round((a+b)/2),y+h+5,floor((b-a)/2),4,ink);o(round((a+b)/2),y+h+4,floor((b-a)/2),4,colors[j%2]);
   r(a,y+h,b-a,1,colors[2]);r(a+2,y+h+4,b-a-4,1,'#eae6e045');
  }
  r(x+12,y-2,w-22,3,ink);r(x+14,y-2,w-26,1,colors[2]);
 }
 function poster(g,x,y,w,h){
  const {r,p}=g;
  r(x-1,y-1,w+3,h+3,plum);r(x,y,w,h,milk);
  for(let i=3;i<w-2;i+=4)r(x+i,y+4,2,3,red);
  for(let j=9;j<h-2;j+=3)r(x+2,y+j,w-5-(j%2)*3,1,brown);
  p(x+1,y+1,red);p(x+w-2,y+1,red);
 }
 function laundry(g){
  const {r,band,l,p,o,bead,shape,panel,wire,halo}=g;
  r(0,12,144,128,ink);band(0,13,140,122,'#995477','#cf7b7b','#624674');
  shape('#3a2858',134,14,159,45,159,128,135,140);
  for(let i=0;i<3;i++){
   const x=137+i*7;
   l(x,40+i*7,x,92+i*3,ink,5);l(x+1,43+i*7,x+1,91+i*3,'#c38881',2);
  }
  for(let x=7;x<137;x+=27){
   r(x,15,22,34,ink);band(x+1,16,20,30,'#4a467d','#e88280');
   r(x+10,14,2,34,plum);r(x,26,22,1,plum);r(x+2,17,4,2,'#ffde95');
  }
  r(0,38,145,8,ink);r(0,38,142,2,'#ffa975');
  for(let x=0;x<140;x+=7)r(x,25,2,14,plum);r(0,25,142,2,ink);r(0,25,141,1,'#f79676');
  r(0,49,133,83,plum);band(4,61,123,69,'#4b3768','#95687e','#cd8878');
  for(const x of [1,89,125]){
   r(x,55,5,85,ink);r(x+1,58,2,76,'#6a516c');r(x+1,63,1,68,'#faad84');
  }
  r(0,134,135,9,ink);r(0,134,133,3,'#eba16f');r(0,137,133,3,'#84506b');
  r(12,83,73,48,ink);panel(13,85,33,44,'#6580a2','#e4ecd6');
  panel(50,85,33,44,'#b59aab','#fbebc3');
  for(const x of [29,66]){
   r(x-15,87,31,8,'#cbc4c1');r(x-15,94,32,1,plum);
   r(x-13,89,13,4,'#715771');r(x-12,89,4,1,'#99cbd4');
   bead(x+10,90,3,3,milk);p(x+10,89,red);
   bead(x,110,14,14,'#cde3d6');bead(x,110,11,11,'#273a65');
   r(x-11,126,13,1,plum);r(x+5,126,6,1,plum);
  }
  for(let x=14;x<84;x+=15){
   const end=x+5;
   r(x,81,11,3,x%2?'#d56773':'#5d89b4');r(x+1,80,12,1,x%2?'#ffa885':aqua);
   r(x+3,77,10,3,x%2?'#f4ba94':'#c0c8df');r(end,77,3,1,milk);
  }
  panel(94,73,27,56,'#35617d','#e6bb9d');
  shape('#72b1b7',95,98,118,78,120,83,95,108);
  r(95,116,25,10,'#415379');r(116,96,3,10,ink);r(117,97,1,8,sun);
  poster(g,100,80,14,16);poster(g,131,80,12,27);
  r(29,38,50,19,ink);panel(30,39,48,16,'#236578',aqua);
  glyph(g,'洗衣',44,43,milk);o(37,47,2,2,aqua);o(71,47,2,2,aqua);
  awning(g,-12,58,151,10,['#419696','#5ab6aa','#c9eac5','#2b596e']);
  wire(133,61,182,51,4,ink);
  r(177,39,4,96,ink);r(179,40,1,94,'#bc7b7f');
  r(171,42,16,3,ink);for(let x=172;x<186;x+=5)r(x,39,2,3,ink);
  r(175,107,8,24,plum);r(176,108,6,14,milk);r(177,110,4,3,red);r(177,114,4,1,brown);
  halo(38,80,55,32,'#76d6cb44');
 }
 function rinse(g,t,checked){
  const {r,o,l,p,star,glow}=g;
  for(const [i,x] of [29,66].entries()){
   const a=t*(i?1.7:-1.35)+i;
   for(let j=0;j<4;j++){
    const k=a+PI*j*.5;
    o(x+round(5*cos(k)),110+round(5*sin(k)),4,3,['#628fc2','#80c5cf','#3b5882','#d28b9f'][j]);
   }
   for(let j=0;j<5;j++){
    const k=t+j*1.257;
    p(x+round(8*cos(k)),110+round(8*sin(k)),milk);
   }
   l(x-7,108,x-3,104,aqua,2);p(x-6,106,milk);r(x+2,117,3,1,'#98abbd');
   r(x+4,90,2,2,sin(t*2+i)>0?'#ed5d6d':jade);
  }
  if(checked){r(106,100,8,10,milk);r(107,103,6,1,red);r(107,105,5,1,brown);star(113,100,sun,1)}
  // 两件待取的衣服随风摆动，领子固定在钢丝衣架上。
  for(let i=0;i<2;i++){
   const x=143+i*17,y=65-i*4;
   l(x+6,y-5,x+6,y,ink);l(x+6,y,x,y+4,ink);l(x+6,y,x+13,y+4,ink);
   for(let j=0;j<18;j++){
    const v=round(sin(t*2+i+j*.1)*j/7),w=j<6?3:0;
    r(x+v-w,y+j+4,14+w*2,1,plum);r(x+v-w+1,y+j+4,12+w*2,1,i?'#8ac1ca':'#ffdaa2');
    r(x+v+2,y+j+4,3,1,i?'#bce9d9':milk);p(x+v+8,y+j+4,i?'#58a1b3':'#e69b79');
   }
  }
  if(sin(t)>0)glow(36,105,12,'#9bdff948');
 }
 function bench(g,x,y,w,h){
  const {r,l,panel,o,shape}=g;
  o(x+w/2,y+h+1,w/2+4,3,'#1a163869');
  for(const u of [x+6,x+w-10]){
   r(u-2,y,7,h,ink);r(u-1,y,4,h-2,'#a35b54');r(u-1,y,1,h-2,'#cf8860');
  }
  r(x+3,y+8,w-6,4,ink);r(x+4,y+8,w-8,2,'#985757');
  shape(ink,x-2,y,x+6,y-10,x+w-6,y-10,x+w+2,y);
  shape('#c97754',x,y,x+7,y-9,x+w-7,y-9,x+w,y);
  for(let j=1;j<3;j++)l(x+3*j,y-j*3,x+w-3*j,y-j*3,'#92504d');
  panel(x,y,w,6,'#974754','#ffbe74');
 }
 function marbles(g,s){
  const {r,l,bead,p,o,shape,panel}=g;
  bench(g,104,135,68,15);
  // 鞋盒盖上是雨天班的样盘，洗衣店收到的两颗失物仍在笔筒玻璃下面。
  panel(111,120,52,17,'#708b9e','#efba7b');
  panel(112,121,50,14,'#26586e','#c6795a');
  r(111,134,52,4,'#954c4c');r(111,134,52,1,'#ffcca0');
  o(143,129,8,4,'#f4db96');o(143,129,7,3,'#26586e');
  for(const [x,y,c,d] of [[121,126,'#2584d8',aqua],[140,124,'#ef8148',sun]]){
   bead(x,y,5,5,c);o(x,y-1,3,3,d);o(x+1,y,2,2,c);p(x-1,y-3,milk);
  }
  if(!s.mrb)return;
  const [col,high]=[['#24527a','#b6e9eb'],['#a14448','#ffdaaf'],['#216455','#a6eeae']][s.band];
  for(let j=0;j<5;j++){
   const x=152+j*4;
   l(x,103+j%3*2,156+j*2,125,ink,3);l(x+1,104+j%3*2,157+j*2,124,[sun,'#55dec6',red,'#e9caca',gold][j],2);
   r(x,102+j%3*2,3,2,milk);
  }
  panel(151,117,20,20,'#7497b2',aqua);panel(150,119,22,11,col,high);
  for(let j=0;j<4;j++)r(152+j*5,128,3,1,high);
  for(let j=0;j<18;j++)p(152+j,123+2*cos(j*.35),milk);
  for(const x of [157,165]){bead(x,133,3,3,'#9cb9cf');p(x-1,132,milk)}
 }
 const swatches=[
  ['#fff0c8','#b73458','#145f6b','#f39c38'],['#fff5dc','#235598','#4fa597','#e86a51'],['#fff1ce','#de761d','#41754d','#782f4b']
 ];
 function stool(g,x,y,color,white=false){
  const {r,l,o}=g;
  o(x,y,13,2,'#1e133c83');
  for(const k of [-1,1]){
   l(x+5*k-2,y-12,x+8*k-2,y-2,ink,4);l(x+5*k-1,y-11,x+8*k-1,y-2,color,2);
   if(white)r(x+7*k-1,y-5,3,2,milk);
  }
  r(x-10,y-14,21,6,ink);r(x-9,y-13,19,4,color);r(x-8,y-13,17,1,'#ffb888');
  r(x-7,y-15,15,2,ink);r(x-7,y-14,15,1,color);
 }
 function needleStall(g,s){
  const {r,l,o,shape,panel,bead,halo,p}=g;
  // 修伞摊和借针桌挤在一块儿，姜黄皮尺挂在伞骨上。
  r(14,129,5,84,ink);r(15,132,2,79,'#bd7459');r(14,122,4,9,ink);
  for(let j=0;j<5;j++){
   const x=-29+j*18;
   shape(ink,16,126,x+19,146,x+7,151,x-2,146);
   shape(j%2?'#b72d4c':'#df554d',16,128,x+17,146,x+7,149,x,146);
   l(16,128,x+1,146,'#ef9865');
  }
  bead(16,127,3,3,gold);
  for(let j=0;j<2;j++){
   const x=20+j*5;
   r(x,148,4,25,ink);r(x+1,148,2,24,sun);for(let k=0;k<6;k++)p(x+1,150+k*4,brown);
  }
  r(47,145,1,15,ink);roundLight(g,47,167,6,7);halo(47,172,25,21,'#fd804497');
  for(let j=0;j<2;j++){
   const x=120+j*25;
   stool(g,x,211,red);
   if(s.sew){
    const colors=swatches[s.palette];
    r(x-11,188,22,13,ink);r(x-10,189,20,11,milk);
    for(let y=0;y<5;y++)for(let u=0;u<5;u++)
     r(x-10+4*u,189+2*y,4,2,colors[+s.motif[y*5+(j?4-u:u)]]);
    r(x-10,199,20,1,'#703b6385');
    for(let u=0;u<5;u++)r(x-9+4*u,199,2,1,milk);
   }
  }
  // 缝纫台前有蓝布包、橘子罐、白扣和剪刀。
  bench(g,18,194,87,18);
  panel(26,175,15,17,'#ef9454',gold);r(27,178,13,11,'#ffd898');o(33,184,5,4,'#da5e3e');
  r(32,180,4,1,'#548561');r(25,174,17,3,ink);r(26,174,15,1,milk);
  for(let j=0;j<4;j++)l(30+j*4,167-j%2*2,32+j*2,173,'#9ab8ca',2);
  if(s.sew){l(37,173,45,161,aqua,2);g.path('#75cc84',45,161,48,164,53,161,57,161,57,173);p(45,160,sun)}
  for(const [x,y] of [[49,183],[61,186],[70,182]]){
   panel(x,y,13,8,'#41529a','#91b2d7');r(x+1,y+2,10,1,'#708eb8');o(x+6,y+4,2,2,milk);r(x+5,y+4,3,1,plum);
  }
  for(let j=0;j<3;j++){
   const x=86+j*6;
   panel(x,181,5,11,[red,'#49a098','#e89541'][j],milk);r(x,191,5,1,sun);r(x+1,184,1,4,'#ffe3ab90');
  }
  for(let j=0;j<6;j++)r(22+13*j,197,4,1,'#ffc7848a');
 }
 function seamstress(g,t){
  const {r,l,o,p,bead}=g,k=round(sin(t*3)*2);
  // 顶针婆婆在伞下穿线。两边的手各自往外一拉。
  r(66,173,19,9,ink);r(67,174,17,7,'#7375a8');
  l(67,174,64-k,179,ink,4);l(68,174,65-k,179,'#aa82a8',2);
  l(83,174,85+k,178,ink,4);l(84,174,86+k,178,'#aa82a8',2);
  bead(75,164,10,10,'#b0a1a5');bead(69,155,4,4,'#a7a4ab');
  r(70,161,13,10,'#efaf81');r(71,162,10,7,'#ffcb94');
  for(const x of [73,80]){
   bead(x,166,3,3,'#fae3ad');p(x,166,ink);p(x-1,165,milk);
  }
  r(76,165,2,1,plum);r(75,170,3,1,brown);
  o(76,158,7,3,'#8a7389');r(70,157,7,1,'#ecdfc6');
  r(64-k,178,4,4,'#efbe96');r(85+k,178,4,4,'#efbe96');
  l(66-k,179,76,177,'#97efba');l(76,177,85+k,179,'#97efba');p(76,177,milk);
 }
 const blues=['#2e6097','#477eb5','#8bd1dc','#203c75'];
 function kettle(g,x,y){
  const {o,l,r,bead}=g;
  bead(x-10,y-5,5,3,plum);r(x+7,y-7,8,4,ink);l(x+9,y-3,x+14,y-9,ink,3);
  l(x+10,y-3,x+14,y-8,sun,2);
  o(x,y-4,10,7,ink);o(x,y-4,9,6,'#8da4b7');o(x-2,y-5,6,5,'#b9cdc9');
  r(x-5,y-7,3,5,milk);bead(x,y-10,7,3,'#c7d8d3');r(x-2,y-14,5,3,ink);r(x-1,y-14,3,1,red);
 }
 function tableFan(g,x,y,t){
  const {o,r,l,p,bead}=g;
  r(x-2,y,5,20,ink);r(x-1,y,2,19,'#b1cca9');r(x-8,y+17,17,4,ink);r(x-7,y+17,15,2,aqua);
  bead(x,y,13,13,'#538690');o(x,y,10,10,'#344062');
  for(let j=0;j<3;j++){
   const a=t*5.5+j*PI*2/3;
   o(x+round(6*cos(a)),y+round(6*sin(a)),3,4,'#87d0b8');
   l(x,y,x+7*cos(a),y+7*sin(a),aqua);
  }
  for(let j=0;j<8;j++)l(x,y,x+11*cos(j*PI/4),y+11*sin(j*PI/4),'#95b6be9c');
  bead(x,y,3,3,'#f59769');p(x-1,y-1,milk);
 }
 function stall(g,s){
  const {r,p,l,o,bead,panel,band,shape,wire,halo}=g;
  // 暖棚里一半备料，一半下面。沿街只挂「面」字，不把广告语写成店名。
  r(290,32,190,113,ink);band(294,47,186,83,'#4f264d','#ad4a4d','#fa9246','#76334b');
  for(let x=300;x<480;x+=24){r(x,49,3,71,'#713552');r(x,50,1,66,'#ffb366')}
  r(294,85,186,3,'#422349');r(294,85,186,1,sun);
  for(let x=327;x<473;x+=12){
   const y=88+x%5;
   panel(x,y,8,107-y,x%5?'#b44d43':'#6e976e','#ffab64');
   r(x+2,y+4,5,6,'#ffdda1');r(x+2,y+6,5,1,red);r(x+2,y-3,5,3,plum);
  }
  for(const x of [325,341,394,410,426,442])poster(g,x,66+x%4,13,16);
  for(const x of [287,458]){
   r(x,28,7,116,ink);r(x+1,29,4,112,'#a75951');r(x+1,29,1,111,'#ffac64');
   r(x-1,70,9,6,ink);r(x-1,71,9,2,gold);
  }
  r(300,102,171,14,ink);r(303,102,166,6,'#94414c');r(303,102,166,1,sun);
  r(280,24,200,7,ink);r(282,25,198,3,'#415783');
  for(let x=292;x<480;x+=17){r(x,19,3,8,ink);r(x+1,20,1,5,'#f1aa7c')}
  r(285,18,195,3,ink);r(286,18,194,1,'#e6907c');
  awning(g,268,30,226,26,blues);
  garland(g,284,54,470,50,13,27,false);
  wire(274,23,484,9,16);
  for(const [x,y] of [[314,36],[414,37],[453,33]]){l(x,y-3,x,y+8,ink);r(x-4,y+8,8,3,ink)}
  r(291,54,2,20,ink);roundLight(g,292,83,13,17);glyph(g,'面',288,79,plum);
  halo(292,83,25,26,'#ff8e604e');
  r(308,113,154,32,ink);panel(309,114,152,29,'#ad5756','#ffaf58');
  for(let x=314;x<455;x+=13){
   r(x,117,10,24,'#964b51');r(x,117,1,24,'#d46e52');
   r(x+4,126,1,6,'#754553');p(x+3,119,sun);
  }
  r(309,139,151,3,'#713652');r(307,143,157,2,ink);
  panel(304,110,163,7,'#784155','#ffc66d');r(305,110,161,2,'#fd9c4e');
  // 炉膛、汤锅、竹筷筒和小料。
  panel(314,117,34,24,'#66516c','#d88872');panel(318,123,26,15,'#5d2a47','#aa625a');
  for(let i=0;i<6;i++)r(320+4*i,125,2,7,red);
  r(314,92,35,4,ink);r(318,91,25,19,ink);band(319,92,23,16,'#9ba7b4','#575075');
  r(321,93,3,13,'#c8d9cd');r(327,94,1,12,'#e7cbaf');
  bead(330,92,15,4,'#98b5c1');o(330,92,12,2,'#d99755');p(334,92,milk);
  r(347,103,8,7,ink);r(348,104,6,5,red);r(349,104,4,1,gold);
  for(let j=0;j<4;j++){
   const x=386+j*10;
   panel(x,103,9,7,['#af5451',jade,'#d89957','#f58761'][j],sun);
   o(x+4,103,5,2,ink);o(x+4,102,4,1,[red,'#8cc16b',milk,gold][j]);
  }
  for(let j=0;j<6;j++)l(428+j*3,87+j%3,432+j*2,104,j%2?sun:'#954247',2);
  panel(431,98,13,13,'#9b3d45',gold);r(432,102,11,2,sun);
  kettle(g,460,106);
  r(369,124,23,12,plum);r(370,124,21,10,milk);r(372,126,14,2,brown);r(372,130,10,1,'#a16268');
  if(s.ndl){
   // 旧报角上的一圈红笔和今天的拼桌单。
   poster(g,393,119,23,20);bead(403,130,8,6,milk,red);r(399,127,9,2,'#98605c');r(398,131,11,1,plum);
   gift(g,430,125,s);
  }
  if(s.stl){
   for(let i=0;i<3;i++)stool(g,300,151-7*i,'#cb4052',true);
  }
  halo(361,77,59,48,'#ffb65246');halo(432,83,40,37,'#ffcf744b');
 }
 const rims=['#3a79b0','#248679','#cf475b'];
 function gift(g,x,y,s){
  const {r,l,o,bead,shape,p}=g,c=rims[s.rim];
  shape(ink,x-15,y,x+15,y,x+10,y+11,x+6,y+14,x-5,y+14,x-10,y+11);
  shape(milk,x-13,y+1,x+13,y+1,x+9,y+10,x+5,y+12,x-5,y+12,x-9,y+10);
  r(x-12,y+3,25,2,c);r(x-6,y+11,13,2,c);bead(x,y,15,3,milk);
  o(x,y,12,1,c);
  if(!s.flower){o(x,y+7,4,3,red);r(x-2,y+4,5,2,jade);p(x-2,y+7,sun)}
  if(s.flower===1){bead(x,y+7,4,3,'#c98344');r(x-2,y+6,4,2,milk);p(x,y+7,plum)}
  if(s.flower===2){l(x-4,y+10,x+4,y+4,jade);l(x,y+7,x-5,y+6,jade,2);l(x+1,y+7,x+6,y+6,jade,2)}
 }
 function soup(g,x,y,j,base,top){
  const {r,l,o,bead,p}=g;
  o(x,y+6,12,4,'#381c426d');bead(x,y+3,10,6,'#abbcd1');r(x-5,y+7,11,2,rims[j]);
  bead(x,y,12,6,milk);o(x,y,10,4,rims[j]);o(x,y,9,3,['#f5ad59','#cb6841','#a9804c'][base]);
  for(let i=-6;i<7;i++)p(x+i,y+round(sin(i*1.03)*2),base===2?'#ffe19b':milk);
  if(top===0){o(x-4,y-2,4,3,milk);o(x-4,y-2,2,2,'#ffa526')}
  if(top===1)for(const a of [-4,1]){o(x+a,y-2,3,2,brown);r(x+a,y-3,1,3,sun);r(x+a-1,y-2,3,1,sun)}
  if(top===2)for(let k=0;k<3;k++)l(x-6+k*3,y-2,x-4+k*3,y+1,sun,2);
  r(x+4,y,3,1,'#5d9147');p(x+3,y+2,jade);
 }
 function table(g,s){
  const {r,o,shape,l,bead}=g;
  o(378,205,75,10,'#23143472');
  bench(g,325,194,99,18);
  shape(ink,322,195,333,173,414,173,427,195);shape('#34897c',324,194,335,174,413,174,425,194);
  for(let j=0;j<9;j++)l(338+j*9,174,329+j*11,193,'#66ae91');
  r(325,194,99,3,'#286264');r(325,194,99,1,'#8fd595');
  // 桌上留出的第三个位子，拼桌后添上第三碗面。
  soup(g,346,181,0,s.base[0],s.top[0]);soup(g,399,180,1,s.base[1],s.top[1]);
  if(s.ndl)soup(g,370,188,2,s.base[2],s.top[2]);
  else{r(360,184,20,9,milk);r(362,185,7,2,red);r(362,189,13,1,brown);r(362,191,8,1,brown)}
  bead(375,178,9,3,milk);for(let j=0;j<4;j++)l(370+j*3,177,371+j*3,179,j%2?jade:'#79ae4b',2);
  for(const x of [330,406]){l(x,191,x+10,189,gold);l(x,193,x+10,191,milk)}
  stool(g,436,208,red,s.stl);stool(g,353,214,'#d14650',s.stl);
 }
 function steam(g,x,y,t,h){
  const {l}=g;
  for(let j=0;j<2;j++){
   let a=x+j*6,b=y;
   for(let i=1;i<=h;i++){
    const u=x+j*6+2*sin(i*.7+t*3+j)+i*i*.023,v=y-i-(t*4+j)%3;
    l(a,b,u,v,i<h*.37?'#fff7d5cf':i<h*.75?'#fff3b877':'#fff6c842');
    a=u;b=v;
   }
  }
 }
 function dinner(g,t,e,s){
  const {c,r,p,l,bead,halo}=g;
  tableFan(g,438,79,t);
  for(let j=0;j<7;j++){
   const x=321+j*3,h=round(5+3*sin(j*13+t*7));
   r(x,135-h,2,h,'#ff663c');r(x,135-h*.6,1,h*.6,sun);
  }
  halo(331,131,19,15,'#ff623c9e');
  if(e.people!==false){
   // 摊主从滚水里挑起一筷子面，另一只手扶着碗。
   c.save();c.beginPath();c.rect(342,69,49,41);c.clip();
   W.actor(c,359,112,{look:'vendor',dir:'down',phase:'dusk',t});c.restore();
   r(351,82,17,5,ink);r(352,82,15,4,milk);r(354,80,11,3,'#ffdbb0');r(361,84,6,1,red);
   r(356,98,8,11,milk);r(357,102,6,1,'#d5a97b');r(358,103,4,3,'#d6574c');
   const b=round(8*(1+sin(t*2.13))),u=346,v=96-b;
   l(354,98,u,v,ink,5);l(354,99,u+1,v+1,'#79a66b',3);
   bead(u+1,v+1,3,3,'#f9b474');l(u,v,334,v-2,ink,2);l(u,v+1,334,v-1,gold);
   for(let j=0;j<4;j++){
    const x=334+j*2;
    for(let y=v-1;y<94;y++)p(x+sin(j+y*.74+t*3.5),y,j%2?sun:milk);
   }
   c.save();c.beginPath();c.rect(376,147,25,30);c.clip();
   W.actor(c,388,180,{look:'worker',dir:sin(t*.7)>.5?'down':'right',phase:'dusk',t});c.restore();
   const h=round(4*(1+sin(t*3.24)));
   l(392,168,399,173-h,ink,4);l(393,169,399,174-h,'#e39f72',2);
   l(404,171-h,394,169-h,sun);l(404,173-h,394,169-h,sun);
   for(let j=0;j<3;j++)l(395+j*2,172-h,397+j,178,'#ffe1a876');
  }
  steam(g,324,91,t,19);steam(g,456,93,t+.7,12);
  const poses=[[341,177],[396,176],[365,184]];
  poses.forEach(([x,y],i)=>{if((i<2||s.ndl)&&s.base[i]!==2)steam(g,x,y,t+.6*i,9)});
  if(s.stl)halo(299,143,14,13,'#ff794843');
 }
 function lane(g){
  const {r,l,o,p,shape,wire}=g;
  for(const [x,y] of [[196,102],[251,102]]){
   r(x-2,y,5,34,ink);r(x-1,y,2,33,brown);r(x-1,y,1,32,'#fab872');
   r(x-5,y+28,11,5,plum);r(x-4,y+28,9,2,'#e4977c');
   roundLight(g,x,y+8,6,7);
  }
  r(192,101,64,4,ink);r(192,101,64,1,gold);
  shape(ink,184,103,193,100,209,93,236,93,254,100,262,103);
  shape('#6c4472',190,101,208,94,238,94,256,101);
  for(let j=0;j<9;j++)l(207+j*4,94,195+j*7,100,'#d77678');
  p(223,96,sun);
  r(183,99,5,3,ink);r(259,99,5,3,ink);
  for(let i=0;i<4;i++){
   const x=184+i*8,y=117+3*(i%2);
   o(x,y,2,3,plum);r(x-2,y+3,5,7,i%2?'#8a3c57':'#425073');r(x-1,y+8,1,4,ink);r(x+2,y+8,1,4,ink);
  }
  r(265,102,2,28,plum);l(264,103,278,101,plum);r(268,103,9,18,'#c44450');
  for(let j=0;j<3;j++)r(270,105+j*5,5,3,sun);
  wire(130,6,180,41,4);wire(132,11,180,44,7);
  wire(179,40,331,18,20);wire(179,43,327,18,19);wire(177,42,342,19,26);
  garland(g,95,-3,338,5,24,20,false);
 }
 function lateMarket(g,s){
  horizon(g,false,s.phase);flagstones(g,false);lane(g);laundry(g);marbles(g,s);stall(g,s);table(g,s);needleStall(g,s);
  for(const [x,y,w,h] of [[10,5,77,13],[118,-4,35,13],[350,-5,34,11],[455,11,51,18]])canopy(g,x,y,w,h);
  if(s.phase!=='night')g.halo(215,67,77,64,'#ffd0754a');
 }
 function breeze(g,t,e,s){
  rinse(g,t,e.flags?.market_wash);
  if(e.people!==false)seamstress(g,t);
  dinner(g,t,e,s);
  const {l,star,p,r}=g;
  tassel(g,291,102,7,round(2*sin(t*2)));
  for(let j=0;j<4;j++){
   const x=140+floor((j*41+t*9)%164),y=35+j*6+round(3*cos(t*1.6+j)),b=round(2*sin(t*5+j));
   l(x-3,y+b,x,y+1,plum);l(x,y+1,x+3,y+b,plum);
  }
  for(const [x,y] of [[220,111],[211,118],[238,109],[144,122],[390,212]]){
   if(sin(t*2+x)>0)star(x,y,milk,1);
  }
  for(let j=0;j<7;j++){
   const x=156+23*j+round(6*sin(t+j*10)),y=138+(t*8+13*j)%114;
   r(x,y,2,1,'#f9c87e');p(x+2,y+sin(t*3+j),sun);
  }
 }
 function nearMarket(g){
  const {r,l,band,o,bead,halo}=g;
  // 走近才看得出老梧桐下的凉茶和白瓷碗。
  bench(g,-19,265,116,18);kettle(g,48,252);
  for(let j=0;j<3;j++){
   const y=256-j*4;
   bead(76,y,11,5,'#6493b9');o(76,y-2,10,3,milk);o(76,y-2,7,1,'#416181');
  }
  for(let j=0;j<6;j++){
   const x=417+j*13,y=248+(j%4)*5;
   l(468,273,x,y-10,ink,3);l(468,273,x,y-10,'#937c73');
   o(x,y-12,3,6,ink);o(x,y-12,2,5,'#ca936d');
  }
  for(const [x,y,w,h] of [[23,254,44,18],[2,233,20,16],[104,271,39,13],[467,267,57,17],[478,242,21,19]])canopy(g,x,y,w,h);
  band(0,233,480,37,'#1e163900','#1f133cb3');halo(0,249,166,62,'#17163885');halo(467,270,121,64,'#2514307c');
 }
 // 只取已经拿到的回信款式，未完成的试样不能提前铺到街上。
 function keepsakes({done={},tasks={}}){
  const pad=tasks.sew?.history?.[0],card=tasks.ndl?.cards?.[0];
  const order=(key,defaults)=>defaults.map((n,i)=>!done.ndl||!Number.isInteger(card?.[key]?.[i])?n:valid(card[key][i]));
  return {
   ndl:!!done.ndl,mrb:!!done.mrb,sew:!!done.sew,stl:!!done.stl,
   palette:valid(pad?.p),motif:typeof pad?.m==='string'&&/^[0-3]{25}$/.test(pad.m)?pad.m:'0101011311033301131101012',
   base:order('base',[0,1,2]),top:order('top',[0,1,2]),rim:valid(card?.rim),flower:valid(card?.flower),
   band:valid(tasks.mrb?.band?.style)
  };
 }
 function paint(prepare,draw,motion,near){
  let key,base,front,frame;
  return (ctx,e={})=>{
   const state={...prepare(e),phase:e.phase},next=JSON.stringify(state);
   if(key!==next){
    base=surface();draw(base,state);
    if(!front){front=surface();near(front);frame=surface()}
    key=next;
   }
   ctx.save();ctx.imageSmoothingEnabled=false;
   if(e.layer==='front')ctx.drawImage(front.c.canvas,0,0);
   else{
    frame.c.drawImage(base.c.canvas,0,0);
    motion(frame,e.still?1.5:e.t||0,e,state);
    ctx.drawImage(frame.c.canvas,0,0);
   }
   ctx.restore();
  };
 }
 scenery.market={layout:market,paint:paint(keepsakes,lateMarket,breeze,nearMarket)};

 // 元宵灯街，歇山顶两边挑起。屋脊、瓦当、斗拱、横梁逐层叠放。
 function eaves(g,x,y,w,h){
  const {r,l,shape,p,bead}=g;
  const peak=x+floor(w/2),rise=round(h/3);
  const level=a=>y+h-round(rise*(abs(a-peak)*2/w)**5);
  for(let a=x;a<=x+w;a++){
   const v=level(a),b=y+round(h*.72*max(0,abs(a-peak)*2/w-.32));
   r(a,b,1,max(1,v-b+3),ink);r(a,b+2,1,max(1,v-b-3),'#343467');
   p(a,b,a%2?'#e58f82':'#c9787d');p(a,v-2,'#8d73a5');p(a,v+1,'#ee8468');
  }
  const n=floor(w/9);
  for(let i=0;i<n;i++){
   const u=x+4+round(i*(w-8)/(n-1)),b=level(u);
   l(peak+round((u-peak)*.37),y+2,u,b-3,'#171835',2);
   l(peak+1+round((u-peak)*.37),y+2,u+1,b-3,'#7377aa');
   bead(u,b-1,3,2,'#675083');p(u,b-2,'#d5a3af');
  }
  for(const side of [-1,1]){
   const a=side===1?x+w:x;
   l(a,y+h-rise+1,a+side*4,y+h-rise-11,ink,3);
   l(a,y+h-rise,a+side*4,y+h-rise-10,'#bc6b84');
   l(peak,y,a,y+h-rise-4,ink,2);
   l(peak,y,a,y+h-rise-4,'#d48d87');
   bead(a+4*side,y+h-rise-10,2,3,gold);
  }
  const u=peak-floor(w*.16),v=peak+floor(w*.16);
  r(u,y-3,v-u,6,ink);r(u+1,y-3,v-u-2,2,'#f79d7e');r(u+1,y,v-u-2,1,'#826994');
  for(const a of [u,v]){
   r(a-2,y-7,5,8,ink);bead(a,y-7,3,3,'#a26a87');p(a,y-8,sun);
  }
 }
 function gateway(g){
  const {r,p,l,o,bead,panel,shape,halo,band,wire}=g;
  // 门洞那头能看见江上的船灯。近处红砖每四行留出一道浅色压缝。
  for(const x of [124,255]){
   r(x,47,30,95,ink);band(x+1,48,28,90,'#682b4c','#ac4551','#562d55');
   for(let j=0;j<13;j++){
    r(x+1,54+j*6,28,1,'#3a2347');r(x+8+j%2*11,54+j*6,1,6,'#572745');
   }
   for(let i=0;i<2;i++){
    const a=x+i*23;
    r(a-2,47,9,96,ink);r(a,48,5,94,'#ab3847');r(a,49,2,92,'#f47944');
    for(const y of [57,65,116,130]){
     r(a-2,y,9,4,ink);r(a-1,y,7,2,'#ff9b4c');r(a,y,5,1,sun);
    }
    panel(a-4,133,14,11,'#725379','#d68483');
   }
  }
  r(117,38,173,26,ink);r(119,41,169,19,'#9b3b4c');r(118,52,171,6,'#523358');
  for(let x=119;x<282;x+=9){
   r(x,43,7,7,'#ca4142');r(x+1,44,4,3,gold);
   l(x,52,x+4,56,'#f4aa54');l(x+4,56,x+8,52,'#f4aa54');
  }
  r(121,59,165,3,red);r(121,59,165,1,gold);
  for(const x of [123,152,252,277]){
   for(let i=0;i<4;i++){
    const a=5+i*2;
    panel(x-a,56-i*4,a*2,3,i%2?'#387480':'#bd5440',sun);
   }
   bead(x,60,3,3,'#e9714e');
  }
  eaves(g,101,16,204,29);
  panel(182,39,46,26,'#974135',gold);panel(185,41,40,22,'#174454','#ffb256');
  glyph(g,'南門',195,47,sun);
  for(const x of [189,220]){r(x,45,1,13,'#477575');p(x,50,sun)}
  for(const x of [162,246]){
   r(x,62,2,8,ink);roundLight(g,x,77,10,12);
  }
  for(const x of [126,269]){
   r(x+4,72,9,42,'#eda854');r(x+5,73,7,40,'#c33845');
   for(let j=0;j<6;j++){
    const y=75+6*j;r(x+6,y+1,5,1,sun);r(x+8,y,1,4,sun);r(x+7,y+3,3,1,sun);
   }
  }
  // 返场时青菜已经摘过，只剩一截红结。
  wire(166,60,245,61,5);r(225,65,1,13,ink);
  halo(218,100,72,56,'#ffac644d');
  shape(ink,119,146,150,134,255,134,289,146,284,156,119,156);
  shape('#b45b66',120,146,151,135,255,135,286,146,284,153,119,153);
  r(128,145,152,4,plum);r(127,145,154,2,'#fbb284');
  r(122,151,164,3,'#754763');r(121,151,166,1,'#e58669');
  // 镜头旁用作记步的缺口白砖、小鼓和蓝虫灯。
  panel(208,145,23,6,'#ded1be',milk);r(212,145,3,2,brown);
  bead(151,135,13,10,red);r(138,127,27,14,'#bf3440');
  for(let j=0;j<6;j++)p(141+4*j,137,sun);
  bead(151,127,14,5,'#d27152');o(151,126,12,3,'#ffdd8b');l(143,125,154,127,brown);l(146,128,157,125,brown);
  r(260,78,2,9,ink);panel(256,85,10,14,'#3c9dd2',aqua);r(259,86,3,11,'#ddfaff');
  halo(261,91,18,23,'#5ebfffa3');
 }
 function blueCorner(g){
  const {r,l,o,p,halo,shape}=g;
  // 过门洞右手边，蓝棚方向留出一条能看见台阶的路。
  r(288,105,51,15,plum);r(288,104,51,3,ink);
  for(let j=0;j<5;j++){
   const x=290+j*9;
   shape(j%2?'#4a98be':'#3865ac',x+2,92,x+10,92,x+11,104,x,104);
   r(x,104,9,4,j%2?'#4a98be':'#335689');r(x,106,9,1,'#9ecdd1');
  }
  for(const x of [289,332]){r(x,107,3,28,ink);r(x+1,107,1,26,'#b75967')}
  for(let i=0;i<4;i++){r(290-i,126+i*4,44+2*i,3,'#673952');r(290-i,126+i*4,44+2*i,1,'#e48a75')}
  r(311,98,1,11,ink);roundLight(g,312,113,5,7);
  for(let j=0;j<3;j++){o(298+j*4,119,2,2,ink);r(297+j*4,120,4,7,plum)}
  halo(312,124,22,24,'#ff984961');
 }
 function spectator(g,x,y,a,t){
  const {r,o,p,bead,l}=g;
  const k=round(.7*cos(3*t+a));
  r(x-5,y-10,10,10,ink);r(x-4,y-10,8,8,a%2?'#9f3d5d':'#475c87');
  bead(x,y-13+k,6,6,ink);r(x-4,y-13+k,8,5,'#ecc087');
  const face=a<2?1:-1;
  p(x-2+face,y-12+k,ink);p(x+1+face,y-12+k,ink);
  r(x-4,y-14+k,8,1,'#76536d');
  if(a%2){r(x-4,y-17+k,7,2,'#ac485b');r(x-5,y-16+k,10,1,'#ff946b')}
  else{r(x-3,y-16+k,4,1,'#624e73');r(x-3,y-7,6,2,'#719fbc')}
  l(x-4,y-8,x-6,y-5+k,ink,2);l(x+4,y-7,x+6,y-9+k,ink,2);
  r(x+5,y-9+k,2,2,sun);
  r(x-4,y-2,3,2,'#f0a37d');r(x+1,y-2,3,2,'#f0a37d');
 }
 function crowd(g,t){
  const {r}=g;
  for(const x of [105,245]){
   r(x,139,40,6,ink);r(x,139,40,2,'#c5775b');
  }
  for(const [i,x] of [110,125,255,269,283].entries())spectator(g,x,144,i,t);
  r(102,144,32,4,ink);r(248,144,44,4,ink);
  r(103,144,30,1,gold);r(249,144,42,1,gold);
 }
 // 灯片是一对相背的纸，筒转过半圈，同一幅套色画又从另一面转出来。
 const papers=new Map(),frames=[
  ['#782441','#ce3444','#ff8050'],['#194d68','#249795','#73edbd'],['#4c326e','#8156ad','#efa4cd']
 ];
 function tile(id){
  if(papers.has(id))return papers.get(id);
  const {c,box:r,line:l,pt:p,dot:o,grad,poly}=art(null,32,35);
  grad(0,35,'#ee7d4e','#ffe18a','#fff0b0','#ff9c55');
  for(const y of [2,30]){
   r(0,y,32,3,brown);for(let j=0;j<4;j++){l(j*8,y,j*8+4,y+2,sun);l(j*8+4,y+2,j*8+8,y,sun)}
  }
  if(id<2){
   o(15,22,11,6,plum);o(15,22,10,5,gold);o(19,18,8,7,plum);
   poly(plum,[11,18,10,7,18,11,26,7,26,20]);o(19,18,7,6,gold);
   poly(gold,[12,18,11,9,18,13,25,9,25,18]);
   if(id){
    for(const [x,y] of [[16,16],[23,18]]){
     o(x,y,4,4,plum);o(x,y,3,3,milk);p(x,y,ink);
    }
    r(18,21,3,1,red);
   }else{r(14,17,4,1,plum);r(21,17,3,1,plum);p(19,20,brown)}
   l(5,20,7,15,plum,2);l(6,15,10,16,brown,2);
  }else if(id<4){
   for(const x of [16,23]){
    o(x,13,3,7,plum);o(x,13,2,6,milk);r(x,10,1,7,'#db8275');
   }
   o(15,21,11,7,plum);o(15,21,10,6,milk);o(11,19,7,6,plum);o(11,19,6,5,milk);
   o(10,18,3,3,plum);o(10,18,2,2,id===2?'#32be8f':red);p(9,17,milk);p(5,20,red);
   r(12,23,8,2,red);
  }else{
   if(id===5){
    o(11,17,8,8,brown);o(20,17,8,8,brown);
    poly(brown,[4,19,15,29,27,19]);o(11,17,7,7,'#ff7864');o(20,17,7,7,'#ef5b55');
    poly('#fb7968',[5,19,15,27,26,19]);l(7,13,11,11,sun,2);
    for(const d of [-1,1])l(15,26,15+d*10,23,jade,3);
   }else{
    o(16,17,10,9,plum);o(16,17,9,8,red);o(16,17,5,8,'#ef703e');r(13,8,7,2,brown);r(13,25,7,2,brown);r(15,26,3,3,gold);
   }
  }
  papers.set(id,c);return c;
 }
 function lampStand(g,s){
  const {r,l,o,bead,band,panel,shape,halo}=g,[low,color,edge]=frames[s.tone];
  r(0,52,118,100,ink);band(1,57,113,88,'#48254d','#9b3453','#4b2c53');
  for(let x=3;x<115;x+=10){
   r(x,55,2,91,'#8c4151');r(x+1,57,1,85,'#cd5555');
  }
  eaves(g,-17,32,143,32);r(0,64,118,4,ink);r(0,65,118,1,'#eb825e');
  for(const [x,y,j] of [[10,81,8],[31,96,11],[14,122,9],[116,84,5]]){
   r(x,66,1,y-66,ink);roundLight(g,x,y,j,j+2,j===11?'#a92942':red);tassel(g,x-1,y+j+4,j-1,1);
  }
  for(const x of [1,46,110]){
   panel(x,69,4,76,'#9f3e53','#d6896f');r(x-1,135,7,5,ink);r(x-1,135,7,1,sun);
  }
  r(0,142,116,11,ink);r(0,143,115,4,'#ab4654');r(0,142,115,1,gold);
  r(75,51,3,21,ink);r(81,51,3,21,ink);
  bead(79,67,5,5,gold);
  shape(ink,43,85,60,78,75,68,84,68,101,78,116,85,116,90,43,90);
  shape(low,46,85,63,78,76,70,83,70,99,78,113,85);
  for(let i=0;i<6;i++){
   const x=45+11*i;
   shape(i%2?color:low,74+i*2,70,76+i*2,70,x+11,85,x,85);l(74+i*2,70,x,85,edge);
  }
  panel(43,84,72,4,color,gold);r(47,86,65,1,edge);panel(50,122,59,5,low,edge);
  l(50,126,79,133,ink,2);l(79,133,109,126,ink,2);
  shape(color,51,127,80,133,108,127);
  if(s.ltn){halo(79,103,61,58,'#ffb84a99');o(79,133,3,3,sun)}
 }
 function carousel(g,t,s){
  const {c,r,l,p,halo,star}=g,[low,col,high]=frames[s.tone];
  const phase=t*.42+s.front;
  for(let i=0;i<6;i++){
   const a=(i-phase)*PI/3,h=a-PI/6,k=a+PI/6;
   const x=round(79+31*sin(h)),u=round(79+31*sin(k));
   if(u<=x)continue;
   const v=round(86+cos(h)*4),w=round(86+cos(k)*4);
   const noticeTile=tile(s.pages[i%3]);
   for(let j=x;j<u;j++){
    const f=(j-x)/(u-x),y=round(v+(w-v)*f);
    c.drawImage(noticeTile,floor(32*f),0,1,35,j,y,1,35);
    r(j,y,1,35,s.ltn?(cos(a)<.66?'#78203852':'#ffdf5314'):(cos(a)<.66?'#371636a6':'#66334864'));
   }
   for(const [b,q] of [[x,v],[u,w]]){
    r(b-1,q,3,36,low);r(b,q,1,35,s.ltn?high:col);p(b,q+4,sun);p(b,q+30,sun);
   }
   for(const m of [0,35]){l(x,v+m,u,w+m,ink,2);l(x,v+m,u,w+m,s.ltn?sun:col)}
  }
  for(const x of [55,78,101])tassel(g,x,x===78?132:126,8,round(sin(t*2+x)*2));
  if(s.ltn){
   halo(79,106,38,31,'#ffae3935');
   for(const a of [52,107])if(sin(a+t*2.5)>0)star(a,92,sun,1);
  }
 }
 function prize(g,x,y,k){
  const {r,p,l,bead,o,shape}=g;
  if(k===0){
   bead(x,y-5,8,6,'#55ac73');bead(x,y-8,8,5,'#7dcc73');
   for(const d of [-1,1]){bead(x+d*4,y-12,3,3,milk);o(x+d*4,y-12,1,1,ink);r(x+d*5-2,y-2,5,2,jade)}
   r(x-4,y-6,9,1,'#922846');
  }else if(k===1){
   r(x-1,y-10,3,11,ink);r(x,y-10,1,10,gold);bead(x,y-12,7,7,red);
   o(x,y-12,5,5,milk);o(x,y-12,2,2,red);
   for(const d of [-1,1]){l(x+d*6,y-12,x+d*9,y-8,brown);bead(x+d*9,y-8,2,2,gold)}
  }else if(k===2){
   bead(x+6,y-6,5,5,gold);o(x+6,y-6,2,2,plum);bead(x,y-5,8,5,'#ffb63c');
   bead(x-4,y-10,5,5,sun);p(x-5,y-11,ink);r(x-11,y-10,4,2,red);r(x+1,y-6,4,2,milk);
  }else if(k===3){
   r(x-7,y-9,14,7,ink);r(x-6,y-9,12,5,'#cf8057');
   l(x-4,y-5,x-6,y-13,ink,4);bead(x-6,y-14,5,4,'#c8784c');p(x-7,y-15,ink);
   for(const d of [-1,1])bead(x+d*5,y-2,3,3,'#e2ad66');
   r(x-1,y-10,6,3,red);l(x+6,y-10,x+9,y-13,plum,2);
  }else if(k===4){
   r(x-1,y-15,3,16,ink);r(x,y-10,1,10,gold);
   for(let j=0;j<4;j++){
    const a=PI*j/2,k=.68;
    shape(j%2?red:gold,x,y-12,x+round(10*cos(a)),y-12+round(10*sin(a)),x+round(9*cos(a+k)),y-12+round(9*sin(a+k)));
   }
   bead(x,y-12,3,3,milk);p(x,y-12,ink);
  }else{
   for(const d of [-1,1]){bead(x+3*d,y-13,3,7,milk);r(x+3*d,y-17,1,5,'#ed807c')}
   bead(x,y-5,8,6,milk);bead(x,y-9,7,6,milk);r(x-3,y-10,1,2,red);p(x+3,y-10,red);r(x-6,y-5,12,2,red);p(x,y-4,sun);
  }
 }
 function rings(g,s){
  const {r,l,o,p,shape,bead,wire}=g;
  shape('#21143d76',10,164,128,164,162,211,147,220,5,220);
  shape(ink,28,165,131,165,153,209,9,209);
  shape('#a0475b',29,167,129,167,150,207,12,207);
  for(let j=0;j<12;j++){
   const y=168+j*3;
   r(29-j,y,100+j*2,1,j%3?'#b55c6877':'#e29b7055');
   for(let i=0;i<9;i++)p(35+11*i-j,y+1,'#ffc079');
  }
  // 后排三件高玩具，前排三件低玩具；红扣小凳留在白线旁。
  for(const [i,x] of [50,81,111,48,80,113].entries()){
   const y=i<3?180:200,k=[3,4,5,0,1,2][i];
   o(x,y,11,3,ink);o(x,y-1,10,2,'#e7ae75');prize(g,x,y-2,k);
  }
  wire(14,209,151,209,2,milk);wire(14,210,151,210,2,'#e0b18d');
  stool(g,15,210,'#b47552');r(10,199,6,3,milk);r(10,202,5,2,red);
  for(let j=0;j<5;j++)ring(g,19,192-j*3,10,3);
  if(s.tos){
   shape(ink,121,180,151,180,148,205,124,205);
   shape('#258b86',122,181,149,181,146,203,125,203);
   for(let j=0;j<4;j++)r(127+5*j,182,1,21,'#abd18b');
   r(124,184,24,2,sun);r(125,201,21,1,'#3c575f');
   r(127,174,18,5,ink);r(128,175,15,3,gold);
   prize(g,136,195,s.bag);p(129,198,sun);
  }
 }
 function ring(g,x,y,w,h){
  for(let i=0;i<2*w+1;i++){
   const u=x-w+i,b=round(h*sqrt(max(0,1-((i-w)/w)**2)));
   for(const v of [y-b,y+b]){
    g.r(u,v-1,1,3,brown);g.p(u,v,gold);if(i<w)g.p(u,v-1,milk);
   }
  }
 }
 function toyShop(g){
  const {r,o,bead,l,p,panel,band,shape,wire,halo}=g;
  r(333,51,147,101,ink);band(335,56,145,94,'#8e3757','#d96247','#743957');
  for(let i=0;i<5;i++){
   const x=338+28*i;
   panel(x,63,25,66,'#643853','#e79468');
   for(let j=0;j<2;j++){
    const y=70+32*j;
    panel(x+2,y,20,24,'#a35154','#ffb55a');r(x+3,y+19,18,4,'#5b2546');
   }
  }
  for(const y of [95,127]){
   panel(336,y,144,5,'#b14f4c',sun);r(336,y+4,144,1,plum);
  }
  for(const x of [336,469])panel(x,49,6,102,'#913253','#e7746f');
  for(const [j,k] of [2,3,1,5,0].entries()){
   const x=350+28*j;
   prize(g,x,92,k);prize(g,x,123,(k+3)%6);
   r(x-5,96,10,3,milk);r(x-2,97,4,1,red);
  }
  // 纸鱼、拨浪鼓和风筝挂在檐下。
  eaves(g,318,31,190,30);
  r(327,61,153,8,ink);r(329,62,151,4,'#9e494c');r(327,61,153,1,sun);
  for(let j=0;j<7;j++){
   const x=339+j*22;
   r(x,63,5,1,gold);r(x+2,63,1,3,sun);
  }
  for(const [x,y] of [[344,76],[457,74]]){
   r(x,62,1,11,ink);roundLight(g,x,y,9,10);
  }
  panel(334,132,148,19,red,gold);
  for(let j=0;j<10;j++){
   const x=341+13*j;
   panel(x,134,10,14,'#9d3651','#de6250');
   l(x,141,x+4,136,'#e7835c');l(x+4,136,x+8,141,'#e7835c');p(x+4,142,sun);
  }
  for(const [j,x] of [369,399,426].entries()){
   r(x,49,1,23,ink);shape(ink,x-12,65,x,53,x+12,65,x,84);
   shape(j%2?'#cd465f':'#277e8e',x-10,65,x,55,x,82);
   shape(j%2?'#ff9953':'#69c0af',x+10,65,x,55,x,82);
   l(x-10,65,x+10,65,sun);r(x,55,1,27,sun);p(x+3,62,milk);
   bead(x,85,2,2,red);
  }
  halo(383,106,49,38,'#ffad5a49');
 }
 function hawthorn(g,x,y,k){
  const {l,o,p}=g;
  l(x,y,x+k,y-27,ink,2);l(x,y,x+k,y-27,sun);
  for(let j=0;j<4;j++){
   const a=x+round(k*(j+1)/4),b=y-8-j*6;
   o(a,b,4,4,ink);o(a,b,3,3,'#b22945');o(a-1,b-1,2,2,'#f35040');p(a-1,b-2,milk);
  }
 }
 function cart(g){
  const {r,l,o,bead,shape,panel,halo}=g;
  o(401,209,68,5,'#1e153985');
  for(const x of [367,440]){
   bead(x,206,9,9,'#776087');o(x,206,6,6,'#292445');
   for(let j=0;j<6;j++)l(x,206,x+6*cos(j*PI/3),206+6*sin(j*PI/3),'#b697a4');
   o(x,206,2,2,gold);
  }
  panel(351,185,106,19,'#bb4250',gold);panel(354,188,100,13,'#98344d','#ff9e53');
  for(let i=0;i<6;i++){
   const x=358+i*16;
   l(x,194,x+6,189,'#f16950');l(x+6,189,x+12,194,'#f16950');
   l(x,194,x+6,199,'#f16950');l(x+6,199,x+12,194,'#f16950');r(x+5,193,3,3,gold);
  }
  panel(347,181,113,6,'#984350',sun);
  // 草把上排满糖球。右边的小锅里留一点糖浆。
  for(const k of [-14,-7,0,7,14])hawthorn(g,364,175+abs(k)*.5,k);
  shape(ink,350,167,377,167,372,184,355,184);
  shape('#ba7650',352,168,375,168,371,183,356,183);
  for(let j=0;j<5;j++)l(354+j*4,168,357+j*3,181,'#f9bb6f');
  r(353,172,21,3,red);r(354,173,20,1,'#ff935e');
  bead(437,177,15,7,'#b86652');bead(437,174,16,5,'#97354c');o(437,174,13,3,'#efa444');
  l(424,177,447,173,sun);r(448,166,3,10,ink);
  r(452,144,4,40,ink);r(452,146,1,35,gold);
  roundLight(g,454,149,9,12);halo(440,170,31,22,'#fe94467a');
 }
 function sugar(g,t,people){
  const {c,r,p,l,o,halo}=g;
  if(people){
   c.save();c.beginPath();c.rect(377,146,55,35);c.clip();
   W.actor(c,405,185,{look:'aunt',dir:sin(t*.67)<-.5?'right':'down',phase:'night',t});c.restore();
   const a=round(3*sin(t*2));
   l(411,169,417,174+a,ink,4);l(412,169,417,174+a,'#d2636b',3);
   l(417,174+a,438,174,ink,2);l(418,174+a,438,174,sun);o(417,174+a,2,2,'#f8b46f');
   hawthorn(g,396,179,-6+a);
  }
  steam(g,434,172,t,12);
  if(sin(t*1.6)>.1){r(436,173,4,1,milk);halo(436,173,9,8,'#ffd0789d')}
  tassel(g,453,163,8,round(sin(t*2)*2));
 }
 const coats=[
  ['#852342','#d8343f','#ff7053','#ffc34f'],
  ['#203970','#3379c5','#72b7f2','#ffce67'],
  ['#a04228','#f28a24','#ffb52c','#fff39c']
 ];
 function feet(g,x,y,pace,back){
  const {r,l,o}=g;
  for(const d of [-1,1]){
   const a=x+5*d+round(2*pace*d),b=y-round(3*max(0,pace*d));
   o(a,y,6,1,'#31153783');
   l(x+d*4-3,y-16,a-3,b-4,ink,6);
   l(x+d*4-2,y-15,a-2,b-5,back?'#31649f':'#bb3152',4);
   r(a-3,b-6,7,2,back?aqua:gold);r(a-3,b-4,10,5,ink);
   r(a-2,b-4,6,3,back?'#5084c5':'#e74244');r(a-2,b-2,8,1,milk);
  }
 }
 function lion(g,t,s){
  const {c,r,p,l,o,bead,shape,star,halo}=g;
  const [deep,color,lighter,trim]=coats[s.coat];
  const step=sin(t*3.4),lift=(1-cos(t*3.4))*.5;
  // 前脚和后脚各自换重心。返场时蓝鞋先动，狮尾先起，白砖仍在原地。
  const lead=s.lio?1:-1,k=sin(t*2.54+.8);
  const x=218+round(3*k),y=113-round(4*lift+2*sin(t*1.7));
  const a=178+round(2*sin(2.54*t+.4)),b=120-round(3*(1+sin(t*3.4+.7*lead)));
  o(200,145,37,3,'#2614347d');
  feet(g,a+5,143,sin(t*3.4+.5*lead),true);feet(g,x-5,144,sin(t*3.4-.5*lead),false);
  // 绣球尾、肩背起伏、白毛下两层云纹。
  const tail=b+round(3*sin(t*2.7));
  l(a-6,b,a-11,tail-10,ink,6);l(a-5,b,a-10,tail-10,trim,4);
  bead(a-10,tail-11,6,6,milk);o(a-10,tail-11,4,4,color);p(a-11,tail-13,milk);
  for(let i=0;i<10;i++){
   const f=i/9,u=round(a+(x-6-a)*f),v=round(b+(y+4-b)*f+2*sin(PI*f+t*3));
   r(u-5,v-6,11,17,deep);
   bead(u,v+11,6,6,milk,plum);o(u,v+9,5,4,'#ffc99b');
   bead(u,v+6,6,6,color,deep);o(u,v+4,5,4,lighter);o(u,v+3,3,3,deep);
   o(u,v,5,6,color);o(u,v-4,5,4,trim);o(u,v-6,5,4,color);
   p(u+2,v-8,milk);
  }
  // 额镜、独角、绣眉和能开合的下颌。
  c.save();c.translate(x,y);
  const ears=round(k*2),open=round(2+2*sin(t*3.4+.58));
  for(const d of [-1,1]){
   const u=d*18,v=-13+d*ears;
   bead(u,v,6,8,trim);o(u,v,4,6,deep);o(u,v,3,4,color);r(u-1,v-2,2,3,lighter);
  }
  bead(0,-3,21,17,deep);o(0,-5,19,14,color);o(0,-8,16,9,lighter);
  for(let i=0;i<11;i++){
   const th=PI*i/10;
   bead(round(19*cos(th)),round(-4+13*sin(th)),4,5,milk,plum);
  }
  shape(ink,-6,-16,-9,-27,-1,-25,4,-17);
  shape(trim,-5,-17,-8,-25,-2,-24,2,-17);
  l(-5,-24,-2,-19,milk);bead(-8,-26,3,3,color);
  for(let d=-2;d<=2;d++)bead(5*d,-16+abs(d),3,3,d%2?jade:trim,plum);
  bead(0,-16,6,6,trim);bead(0,-16,4,4,jade);o(1,-17,2,2,aqua);star(-1,-18,milk,1);
  for(const d of [-1,1]){
   const u=d*10,v=-4;
   bead(u,v,9,9,trim);o(u,v,7,7,milk);
   const shut=cos(t*2.13)>.969;
   if(!shut){
    o(u-d,v,5,6,ink);o(u-d,v,3,4,'#3b3760');o(u-d,v,2,3,ink);
    o(u-d-1,v-2,2,2,milk);p(u+2,v+3,sun);
   }else{l(u-4,v,u+4,v,deep,2);p(u+4,v-1,deep)}
   for(let j=0;j<4;j++){
    const h=-10-(j%3)+(shut?2:0)+round(sin(t*3+d)*.8);
    bead(u+d*(3*j-5),h,3,3,milk,brown);
   }
   r(u+d*4-2,5,5,3,color);p(u+d*4,6,sun);
  }
  for(let j=-3;j<=3;j++){
   const a=j*3,k=round(1.4*sin(j+t*3));
   l(a-1,10+open,a-1+k,19+open-abs(j),plum,3);l(a,10+open,a+k,18+open-abs(j),milk,2);
  }
  bead(0,8+open,13,6,color);o(0,8+open,11,4,ink);
  for(let i=-2;i<=2;i++)r(i*4-1,8+open,3,2,milk);
  o(0,10+open,5,2,red);bead(0,5,13,5,trim);o(0,5,11,3,deep);
  bead(0,1,7,5,color);o(0,0,4,2,lighter);
  for(const d of [-1,1]){o(d*3,2,2,1,ink);p(d*4,0,milk);r(d*7-2,6,4,2,milk)}
  c.restore();
  const sway=round(sin(2.3*t)*3);
  l(225,74,225+sway,79,ink);bead(225+sway,79,4,3,red);
  if(!s.lio){
   for(const d of [-1,0,1]){
    const u=225+sway+d*4,v=83+(d?0:3);
    bead(u,v,4,4,'#40915e');o(u,v-1,2,2,'#9bd552');p(u+1,v-2,milk);
   }
  }else{
   l(223+sway,80,221+sway,86,red,2);l(227+sway,80,229+sway,85,'#ff7961',2);
   for(let j=0;j<19;j++){
    const u=154+(j*37)%100+3*sin(j+t),v=79+(t*12+j*29)%72;
    r(u,v,2,1,[sun,'#ff6063',aqua][j%3]);
   }
   halo(183,137,20,12,'#73b4ed55');halo(218,139,18,14,'#f56f3958');
  }
 }
 function nightMarket(g,s){
  horizon(g,true,s.phase);flagstones(g,true);blueCorner(g);gateway(g);
  lampStand(g,s);toyShop(g);rings(g,s);cart(g);
  garland(g,-6,-4,139,24,13,22,true);garland(g,294,14,482,1,15,21,true);
  g.wire(-2,8,136,34,18);g.wire(345,21,480,9,12);
  for(const [x,y,w,h] of [[14,8,38,14],[92,-5,33,11],[418,-4,32,13],[479,24,29,15]])canopy(g,x,y,w,h,true);
  g.halo(214,105,93,68,'#ffc46531');
 }
 function celebration(g,t,e,s){
  const {r,p,o,l,star,halo}=g;
  if(e.people!==false)crowd(g,t);
  carousel(g,t,s);lion(g,t,s);sugar(g,t,e.people!==false);
  for(const x of [162,246])tassel(g,x-1,90,9,round(2*sin(2.6*t+x)));
  // 沿白线抛出的空竹圈。它是表演动作，不会替玩家写入套中的结果。
  const f=(t%5)/1.6;
  if(f<1){
   const x=63+round(43*f),y=213-round(25*f+28*sin(PI*f));
   o(x,213-25*f,11,2,'#1e143a58');ring(g,x,y,11,3+round(2*sin(PI*f)));
  }
  if(s.tos)ring(g,136,199,14,3);
  for(let j=0;j<24;j++){
   const x=20+j*73%444,y=4+j*31%33;
   if(sin(t*1.9+j)>.53&&!(x>105&&x<300))star(x,y,milk,1);
  }
  for(const [x,y] of [[140,191],[244,165],[178,226],[296,220],[419,232]]){
   const a=round(6*sin(t*.81+x));
   l(x+a,y,x+a+5,y,'#ffb48578');p(x+a+2,y-1,sun);halo(x+a,y,14,4,'#ffc48044');
  }
 }
 function closeLights(g){
  const {r,l,band,wire,halo}=g;
  for(const [x,y,w,h] of [[16,256,50,22],[108,268,44,11],[389,273,44,11],[474,247,45,17]])canopy(g,x,y,w,h,true);
  for(const x of [6,473]){
   const k=x<240?1:-1;
   r(x,214,5,56,ink);l(x,215,x+25*k,220,ink,3);l(x+20*k,219,x+20*k,232,ink);
   roundLight(g,x+20*k,241,12,14);tassel(g,x+20*k-1,257,10,1);
  }
  band(0,239,480,31,'#1d102900','#1d133980');
  halo(18,252,61,55,'#ff4b3866');halo(461,251,56,51,'#fc433e5c');
 }
 function souvenirs({done={},tasks={}}){
  const card=tasks.ltn?.saved;
  const pages=[1,2,5].map((n,i)=>done.ltn&&[2*i,2*i+1].includes(card?.pages?.[i])?card.pages[i]:n);
  return {pages,ltn:!!done.ltn,lio:!!done.lio,tos:!!done.tos,
   tone:done.ltn?valid(card?.tone):0,front:done.ltn?valid(card?.front):0,
   coat:done.lio?valid(tasks.lio?.coat):0,bag:valid(tasks.tos?.bag,6)};
 }
 scenery.fair={layout:fair,paint:paint(souvenirs,nightMarket,celebration,closeLights)};
})();
