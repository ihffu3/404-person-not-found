'use strict';
// 夜校机房与雨棚网吧。每一张桌子有自己的屏幕、机号和停靠点。
(()=>{
 const W=window.QCWorld ||= {};
 const scenes=W.scenery ||= {};
 const {abs,round,cos,sin,PI,min,max}=Math;
 const ink='#171935',wine='#513552',paper='#fff0bd',gold='#ffbe68',ice='#b4f5ff';
 const classroom={
  spawn:[210,172],walk:[25,86,455,247],
  blocks:[[58,102,422,150],[54,192,429,247],[25,86,119,92],[350,86,415,95],
   [443,110,455,145],[417,86,442,93],[120,86,137,90]],
  spots:{blb:[80,64],wall:[229,49],book:[379,80],exit:[27,154]},
  approach:{blb:[80,97],wall:[229,91],book:[379,98],exit:[34,177]}
 };
 const seatId=n=>n===3?'lab':'pc'+n, seatX=n=>90+50*(n<=7?n-1:14-n);
 for(let i=1;i<=14;i++){
  classroom.spots[seatId(i)]=[seatX(i),i<=7?108:213];
  classroom.approach[seatId(i)]=[seatX(i),i<=7?157:182];
 }
 const arcade={
  spawn:[219,192],walk:[23,143,456,247],
  blocks:[[77,143,167,170],[211,143,276,162],[289,143,450,159],
   [23,214,182,247],[272,214,456,247],[23,170,43,195],[429,174,456,205],
   [113,202,134,213],[316,200,336,213],[40,208,61,213],[420,205,443,213]],
  spots:{arc:[244,112],wbk:[119,114],host:[343,112],disk:[418,92],window:[183,68],exit:[48,103]},
  approach:{arc:[244,169],wbk:[119,176],host:[342,164],disk:[418,165],window:[183,149],exit:[48,151]}
 };

 function brush(c,seed=104){
  const rand=n=>Math.floor(((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)*n);
  const pick=arr=>arr[rand(arr.length)];
  function r(x,y,w,h,color){c.fillStyle=color;c.fillRect(round(x),round(y),round(w),round(h))}
  const p=(x,y,col)=>r(x,y,1,1,col);
  function line(x,y,u,v,col,w=1){
   if(x===u||y===v){r(min(x,u),min(y,v),abs(x-u)+w,abs(y-v)+w,col);return}
   const n=max(1,round(max(abs(u-x),abs(v-y))));
   for(let i=0;i<=n;i++)r(x+(u-x)*i/n,y+(v-y)*i/n,w,w,col);
  }
  function path(col,...pts){
   for(let i=2;i<pts.length;i+=2)line(pts[i-2],pts[i-1],pts[i],pts[i+1],col);
  }
  function poly(col,...pts){
   const ys=pts.filter((_,i)=>i%2),bottom=max(...ys);
   for(let y=Math.ceil(min(...ys));y<bottom;y++){
    const hits=[];
    for(let i=0;i<pts.length;i+=2){
     const j=(i+2)%pts.length;
     if((pts[i+1]>y)!==(pts[j+1]>y))
      hits.push(round(pts[i]+(pts[j]-pts[i])*(y-pts[i+1])/(pts[j+1]-pts[i+1])));
    }
    hits.sort((a,b)=>a-b);
    for(let i=1;i<hits.length;i+=2)r(hits[i-1],y,hits[i]-hits[i-1]+1,1,col);
   }
  }
  function oval(x,y,w,h,col){
   for(let i=-h;i<=h;i++){
    const q=round(w*Math.sqrt(1-i*i/(h+.22)**2));
    r(x-q,y+i,2*q+1,1,col);
   }
  }
  function bevel(x,y,w,h,col,lit,shade=ink){
   r(x,y,w,h,col);r(x,y,w,1,lit);r(x,y,1,h,lit);
   r(x+w-1,y+1,1,h-1,shade);r(x+1,y+h-1,w-1,1,shade);
  }
  function band(x,y,w,h,...colors){
   const g=c.createLinearGradient(0,y,0,y+h);
   colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));r(x,y,w,h,g);
  }
  function glow(x,y,w,col,stretch=1){
   c.save();c.translate(round(x),round(y));c.scale(1,stretch);
   const g=c.createRadialGradient(0,0,0,0,0,w);
   g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');r(-w,-w,2*w,2*w,g);c.restore();
  }
  function wire(x,y,u,v,dip,col){
   const pos=a=>{const t=(a-x)/(u-x);return round(y+t*(v-y)+4*dip*t*(1-t))};
   for(let i=x;i<u;i++)line(i,pos(i),i+1,pos(i+1),col);
  }
  function clip(x,y,w,h,fn){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();fn();c.restore()}
  function stamp(x,y,pattern,palette){
   pattern.split('/').forEach((row,j)=>{
    for(let i=0;i<row.length;i++)if(palette[row[i]])p(x+i,y+j,palette[row[i]]);
   });
  }
  function digits(x,y,text,col,scale=1){
   for(const char of String(text)){
    const n=numerals[char];
    for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(n[j]&(4>>i))r(x+i*scale,y+j*scale,scale,scale,col);
    x+=4*scale;
   }
  }
  function word(x,y,text,col){
   for(const ch of text){
    const rows=han[ch];
    rows.forEach((row,j)=>{for(let i=0;i<9;i++)if(row&(256>>i))p(x+i,y+j,col)});
    x+=11;
   }
  }
  return {c,r,p,line,path,poly,oval,bevel,band,glow,wire,clip,stamp,digits,word,rand,pick};
 }
 const numerals=[[7,5,5,5,7],[2,6,2,2,7],[7,1,7,4,7],[7,1,7,1,7],[5,5,7,1,1],
  [7,4,7,1,7],[7,4,7,5,7],[7,1,2,2,2],[7,5,7,5,7],[7,5,7,1,7]];
 // 9 点阵招牌，不调用系统字体，以免浏览器替换成抗锯齿小字。
 const han={
  夜:[0x010,0x1ff,0x048,0x09e,0x1a2,0x0d6,0x08c,0x08c,0x0b3],
  校:[0x088,0x09f,0x1c0,0x095,0x1a2,0x194,0x088,0x094,0x0a2],
  上:[0x010,0x010,0x010,0x01e,0x010,0x010,0x010,0x010,0x1ff],
  机:[0x080,0x0bc,0x1d4,0x094,0x1d4,0x194,0x094,0x0a5,0x0c3],
  开:[0x0fe,0x044,0x044,0x044,0x1ff,0x044,0x044,0x084,0x104],
  水:[0x010,0x010,0x012,0x1d4,0x058,0x094,0x112,0x011,0x030],
  卡:[0x010,0x01e,0x010,0x1ff,0x010,0x018,0x014,0x010,0x010]
 };
 function surface(draw,env,seed){
  const canvas=document.createElement('canvas');canvas.width=480;canvas.height=270;
  draw(brush(canvas.getContext('2d'),seed),env);
  return canvas;
 }
 function classroomState(env){
  return [env.phase,env.people,!!env.done.lab,!!env.done.blb,
   ...Object.keys(classroom.spots).map(id=>!!env.flags['classroom_'+id])].join('|');
 }
 function arcadeState(env){
  return [env.phase,env.people,!!env.done.arc,!!env.done.wbk,
   ...Object.keys(arcade.spots).map(id=>!!env.flags['arcade_'+id])].join('|');
 }
 function renderer(layout,stateKey,build){
  let key,scene;
  return (c,opts={})=>{
   const env={x:layout.spawn[0],y:layout.spawn[1],phase:'dusk',people:true,t:0,flags:{},done:{},...opts};
   if(env.still)env.t=0;
   const next=stateKey(env);
   if(key!==next){scene=build(env);key=next}
   c.save();c.imageSmoothingEnabled=false;scene(c,env);c.restore();
  };
 }
 function child(g,s,x,y,look,dir='down'){
  if(s.people)W.actor(g.c,x,y,{look,dir,phase:s.phase,still:true});
 }
 function cable(g,x,y,u,v,d){
  g.wire(x,y,u,v,d,ink);g.wire(x,y-1,u,v-1,d,'#60506c');
 }
 function clock(g,x,y,h,m){
  const {p,oval,line}=g;
  oval(x+1,y+2,10,10,'#25163882');oval(x,y,10,10,ink);oval(x,y,9,9,'#83545c');
  oval(x,y,8,8,'#ffebac');
  for(let i=0;i<12;i++)p(x+7*sin(i*PI/6),y-7*cos(i*PI/6),'#9a544d');
  for(const [a,l] of [[h*PI/6,4],[m*PI/30,6]])line(x,y,round(x+l*sin(a)),round(y-l*cos(a)),ink);
  p(x,y,'#df5052');
 }
 function bulletin(g,x,y,w,h){
  const {r,p,bevel,rand,pick}=g;
  bevel(x,y,w,h,'#ab675a','#f4b077');r(x+2,y+2,w-4,h-4,'#6f434b');
  for(let i=0;i<7;i++){
   const a=x+3+rand(w-14),b=y+3+rand(h-13);
   r(a,b,8,9,pick(['#efaa7e','#e7d1a1','#bab9ae','#a5c7bc']));p(a+4,b,'#e84f4d');
   r(a+1,b+3,5,1,'#9b6a72');r(a+1,b+5,4,1,'#af8274');
  }
 }

 // 沿街的窗。不同开间看到同一排砖楼与架空电线。
 function skyline(g,x,y,w,h,phase){
  const {r,p,line,wire,band,glow,oval,rand,pick,clip}=g;
  const day=phase==='morning',night=phase==='night';
  clip(x,y,w,h,()=>{
   band(x,y,w,h,...(day?['#398dc9','#75d2df','#ffe8a8','#f5c77e']:
    night?['#111b55','#344490','#744e9d','#ec7a92']:['#453992','#9562bf','#ff929a','#ffcf85']));
   const moonX=x+round(w*.63),moonY=y+round(h*.29);
   if(x<240){
    glow(moonX,moonY,23,'#ffd39c89');oval(moonX,moonY,6,6,'#fff4c1');
   }else{
    for(const [u,v] of [[moonX+3,moonY],[moonX-6,moonY+4],[moonX-15,moonY-2]]){
     line(u-3,v,u,v+2,ink);line(u,v+2,u+3,v-1,ink);
    }
   }
   for(let i=0;i<47;i++)r(x+rand(w),y+rand(h*.57),2+rand(15),1,day?'#fff6cc79':night?'#d19be63d':'#ffd7b65c');
   for(let k=0;k<2;k++){
    for(let a=x-5;a<x+w;a+=10+rand(9)){
     const b=y+round(h*.52)+rand(16)+k*10,l=14+rand(8);
     const col=day?(k?'#3a5876':'#62959e'):k?'#32315d':night?'#3e3b82':'#8d6091';
     r(a,b,l,h,col);r(a+2,b-3,5,4,col);r(a,b,l,1,night?'#7661ad':'#ffc394');
     if(!rand(3)){r(a+3,b-9,1,8,col);r(a,b-7,7,1,col);p(a+3,b-10,'#ff9865')}
     for(let i=a+2;i<a+l-2;i+=4)for(let j=b+3;j<y+h;j+=5)
      r(i,j,2,2,pick(['#ffac6f','#fee599','#8669a3','#55447f']));
    }
   }
   const pole=x+round(w*(x<240 ? .25 : .78)),top=y+round(h*(x<240 ? .31 : .19));
   r(pole,top-4,3,h,ink);
   for(let i=0;i<3;i++){
    const j=top+i*5;r(pole-7,j,17,1,ink);
    for(let a=pole-5;a<=pole+7;a+=4)r(a,j-2,1,3,ink);
    wire(x-4,j-7,pole,j,4,ink);wire(pole,j,x+w+6,j-12,11+i*2,ink);
   }
   line(pole,top+20,pole+9,top+16,ink,2);r(pole+9,top+16,6,2,ink);
   r(pole+9,top+18,5,1,'#ffdf72');if(!day)glow(pole+11,top+18,9,'#ffb341b0');
  });
 }
 function windowPane(g,x,y,w,h,s){
  const {r,p,path,poly,bevel,glow}=g;
  r(x-2,y-2,w+4,h+5,ink);bevel(x,y,w,h,'#764f60','#d49278','#3b294c');
  skyline(g,x+3,y+3,w-6,h-6,s.phase);
  for(let i=1;i<3;i++){
   const a=x+round(w*i/3);
   r(a-1,y+1,3,h-2,'#452f52');r(a+1,y+3,1,h-5,'#ffc291');
   r(a-2,y+round(h*.66),5,2,'#4c3450');p(a,y+round(h*.66),'#d58d69');
  }
  r(x+1,y+14,w-2,3,'#48375b');r(x+1,y+17,w-2,1,'#f6ab90');
  poly('#ffedc828',x+33,y+18,x+39,y+18,x+11,y+h-4,x+5,y+h-4);
  poly('#ffedc81c',x+76,y+18,x+91,y+18,x+65,y+h-4,x+50,y+h-4);
  bevel(x-4,y+h,w+8,4,'#9e6867','#ffc888','#382849');
  for(const flip of [0,1]){
   g.c.save();g.c.translate(flip?x+w:x,y);if(flip)g.c.scale(-1,1);
   poly(ink,-4,-1,20,-1,16,21,5,42,11,h,-4,h);
   poly('#526887',-2,0,18,0,14,21,4,42,9,h-2,-3,h-2);
   poly('#7794a4',5,1,10,1,4,28,2,40,-1,40);
   poly('#33446c',0,1,4,1,2,21,0,44,-2,30);
   path('#ffb995',18,1,15,19,5,42,10,h-1);
   r(-3,39,10,3,'#b56256');r(-2,39,9,1,'#ffcd7c');r(5,41,1,5,'#ffcc7c');
   g.c.restore();
  }
  glow(x+round(w*.6),y+round(h*.7),54,s.phase==='night'?'#7182ff24':'#ffba683a');
 }
 function tileFloor(g,y,cafe=false){
  const {r,p,line,poly,band,rand,pick,glow}=g;
  const shades=cafe?['#41365c','#46416a','#3a3c60','#484265']:['#82727b','#8f7980','#89747a','#897583'];
  band(0,y,480,270-y,cafe?'#171933':'#382a46',cafe?'#2e264b':'#5b4356');
  for(let a=y,row=0;a<270;row++){
   const b=a+12+row*2;
   const col=(i,k)=>240+round(i*(29+(k-y)*.12));
   for(let i=-10;i<10;i++){
    const l=col(i,a),u=col(i+1,a),v=col(i,b),w=col(i+1,b);
    poly(pick(shades),l+1,a+1,u-1,a+1,w-1,b,v+1,b);
    line(l+2,a+1,u-2,a+1,'#ffe6b350');
    if(i<0)line(l+1,a+2,v+1,b-1,'#f3cdc432');else line(u-1,a+2,w-1,b-1,'#efb4ab2a');
    for(let j=0;j<24;j++)r(l+rand(u-l),a+2+rand(b-a-3),1+rand(3),1,pick(['#16143a19','#ffe0ac20']));
    if(!rand(13))line(l+6,b-4,l+10,b-6,'#35233c3e');
   }
   a=b;
  }
  if(!cafe){
   for(let i=0;i<3;i++){
    const x=72+36*i;
    poly('#ffd68636',x,y,x+30,y,x+130,229,x+91,229);
   }
   glow(69,126,90,'#ffc77a60');glow(374,96,110,'#ff99573d');
   band(0,86,480,184,'#6435584d','#38264b0e','#30416d30','#1d163e8f');
  }else{
   poly('#71d8ff24',70,145,205,145,274,252,58,257);
   for(let i=0;i<6;i++){
    const a=118+rand(103);
    poly(i%2?'#6fcbed1a':'#c974cf17',a,153,a+8,153,a+31,234,a+15,233);
   }
   for(let i=0;i<115;i++){
    const a=24+rand(419),b=145+rand(107);
    r(a,b,2+rand(14),1,pick(['#75baf82d','#f09ec32e','#ce8e5e1e']));
   }
   glow(84,184,88,'#3b91c469',.69);glow(251,176,58,'#ed4e8346',.82);
   glow(362,168,100,'#ff97664f',.62);
   band(0,143,480,127,'#0b193734','#17193906','#17153788');
  }
  for(let x=0;x<480;x+=89)p(x,y+3,'#ffdf9546');
 }
 function chalkboard(g,s){
  const {r,p,line,path,bevel,word,digits,oval,rand,stamp}=g;
  r(147,21,190,62,'#321e416b');r(144,18,190,60,ink);
  bevel(145,19,188,58,'#9a5b50','#efab6d');
  bevel(148,22,181,51,'#255659','#482938','#d29064');
  for(let i=0;i<360;i++)r(149+rand(161),23+rand(48),rand(17)+1,1,i%2?'#c9ffc112':'#1016391e');
  r(235,23,2,49,'#29444c');r(237,23,1,49,'#7a9680');
  const chalk='#e4e9be';
  word(162,29,'夜校',chalk);r(161,40,22,1,'#ffb68c');
  word(192,29,'上机',chalk);r(191,40,21,1,'#ffb68c');
  digits(251,29,'2009','#fad58d');r(268,33,1,1,'#fad58d');digits(271,29,'05',chalk);
  r(280,33,1,1,'#fad58d');digits(283,29,'04',chalk);
  for(let i=0;i<6;i++){
   r(155,48+i*3,8+rand(10),1,chalk+'80');r(178,48+i*3,15+rand(13),1,chalk+'73');
  }
  path(chalk,210,52,217,46,224,52,222,52,222,60,212,60,212,52,210,52);
  r(216,56,3,4,chalk);p(224,62,'#ffb686');
  line(209,66,226,66,'#e5c884');line(223,64,226,66,'#e5c884');
  // 右半块的两列座次用粉笔框出，接力完成后才添箭头。
  for(let j=0;j<2;j++)for(let i=0;i<7;i++){
   const n=j?14-i:i+1,x=244+i*11,y=43+j*13;
   const color=n===3?'#fbd675':chalk;
   r(x,y,10,9,color);r(x+1,y+1,8,7,'#265353');
   digits(x+(n<10?3:1),y+2,n,color);
  }
  if(s.flags.classroom_wall||s.done.lab){
   path('#ffb58c',223,56,226,59,231,51);
   path('#ff9b84',246,40,320,40,322,42,322,67,318,69,245,69);
   path('#ffd87b',249,67,245,69,249,71);r(270,39,2,2,'#fff8cd');
  }
  stamp(300,26,'x.x.......x.x/xxx.o...o.xxx/.x.ooooooo.x./..oooxxxooo../...ooooooo.../..x..x.x..x..',{x:chalk,o:'#f2a992'});
  bevel(140,74,197,5,'#885256','#efaf73');
  for(const [x,y,col] of [[160,73,paper],[170,73,'#ff9b88'],[252,73,'#93d6eb']])r(x,y,6,1,col);
  bevel(290,70,17,5,'#9a6150','#ffd278');r(290,73,16,1,'#483646');
  oval(219,75,2,1,'#b76855');
 }
 function flowers(g,x,y,bloom=false){
  const {r,p,line,poly,oval,rand}=g;
  oval(x,y,15,3,'#36204390');
  for(let i=0;i<12;i++){
   const a=x-12+rand(25),b=y-12-rand(17);
   line(x,y-5,a,b,i%2?'#235553':'#598a59',2);
   poly(i%2?'#3e7b61':'#6a9f63',x,y-5,a+2,b+5,a,b,a-3,b+4);
   p(a,b,'#b3ca6b');
  }
  for(const [a,b] of [[x+1,y-31],[x-10,y-24],[x+10,y-21]]){
   line(x,y-5,a,b,'#55724a');
   if(bloom){
    for(let i=0;i<5;i++)oval(a+round(cos(i*1.257)*3),b+round(sin(i*1.257)*3),2,2,'#fffad5');
    oval(a,b,2,2,'#f5a33d');p(a-1,b-1,'#ffe784');
   }else{oval(a,b,2,3,'#8bc576');p(a,b-2,paper)}
  }
  poly(ink,x-12,y-11,x+12,y-11,x+8,y,x-8,y);
  poly('#cc6850',x-11,y-10,x+11,y-10,x+7,y-1,x-7,y-1);
  r(x-12,y-11,25,3,'#813948');r(x-11,y-11,23,1,'#ffc372');
  line(x-9,y-7,x-7,y-2,'#f3975a');r(x-4,y-7,8,4,'#ffc487');
 }
 function lectern(g,s){
  const {r,p,line,poly,bevel,oval,glow,digits}=g;
  oval(378,92,36,5,'#34203c75');
  r(351,76,60,19,ink);bevel(352,78,58,16,'#985056','#da845f');
  r(357,84,47,8,'#723848');r(374,85,13,2,'#efaa5f');
  poly(ink,354,68,406,68,414,78,414,82,347,82,347,78);
  poly('#d5845a',355,69,405,69,412,79,349,79);r(348,78,65,1,'#ffc477');
  // 夹在值日夹上的三格借盘簿。翻阅后露出红戳和海绿色磁盘。
  const seen=s.flags.classroom_book;
  bevel(361,70,35,11,'#45677d','#90bcbe');r(362,70,32,9,'#ffdfa5');
  r(377,70,1,9,'#c98769');r(378,70,1,9,'#f8b977');
  for(let i=0;i<3;i++){
   r(363,72+i*2,12-i,1,'#938079');r(380,72+i*2,10,1,'#917278');
  }
  r(360,68,5,5,'#473a59');r(361,68,3,4,'#c0bbab');
  if(seen){
   oval(389,76,3,2,'#d8484b');p(388,75,'#ffca80');
   bevel(393,71,8,8,'#4b9a8c','#c7dca4');r(395,72,3,3,'#243b54');r(395,76,4,2,paper);
  }
  line(365,76,374,72,'#c2614b');p(365,76,ink);
  // 柜台的蓝印台和笔筒。
  bevel(351,74,9,4,'#324376','#a39baf');r(352,74,7,1,'#a6797d');
  for(let i=0;i<3;i++)line(399+i,70,395+i*4,59+i, i===1?ink:'#c35054',2);
  bevel(396,66,10,10,'#43858a','#8aceaf');r(397,69,8,2,'#f8df90');
  digits(396,86,'14','#db9665');glow(369,72,27,'#ffbb7545');
 }
 function classroomWall(g,s){
  const {r,p,line,path,poly,band,bevel,glow,wire,rand,pick}=g;
  band(0,0,480,88,'#59465f','#ac8178','#ebaa78','#956568');
  for(let i=0;i<800;i++)r(rand(480),rand(83),1+rand(4),1,pick(['#fecca822','#50325624']));
  tileFloor(g,84);
  r(0,66,480,17,'#45636c');r(0,65,480,2,'#734a53');r(0,66,480,1,'#ffe0a3');
  r(0,81,480,4,ink);r(0,81,480,1,'#a07466');
  r(0,0,480,7,'#31263e');r(0,6,480,3,'#824e59');r(0,8,480,1,'#cc7b5c');
  for(const x of [0,1]){
   g.c.save();if(x){g.c.translate(480,0);g.c.scale(-1,1)}
   poly('#352540',0,0,18,0,18,85,0,132);poly('#583650',0,15,17,8,17,80,0,120);
   g.c.restore();
  }
  windowPane(g,26,14,106,59,s);windowPane(g,348,14,106,59,s);
  chalkboard(g,s);clock(g,238,15,12.5,31);
  for(const x of [179,259]){
   r(x,4,43,4,ink);r(x+1,6,41,2,'#fff2c1');
   glow(x+21,8,39,'#fbf5ce6b',.4);
  }
  wire(21,3,135,13,6,'#2a1d3d');wire(338,13,466,1,7,ink);
  for(let i=0;i<5;i++){
   const x=39+i*16,y=11+round(5*sin(i*.55));
   poly(['#ea665b','#fec267','#8ccfba','#ff9872','#a696d1'][i],x,y,x+10,y+1,x+4,y+10);
  }
  // 窗下的花盆和折角洒水壶。
  bevel(47,79,60,12,'#895053','#efad75');r(46,78,63,3,'#ad6858');r(46,78,63,1,'#ffd697');
  flowers(g,80,80,s.done.blb||s.flags.classroom_blb);
  path('#31414b',54,73,49,69,50,65,54,65);
  bevel(53,68,12,10,'#397875','#7bc394');line(63,73,69,65,'#397875',3);
  r(67,65,5,2,'#f8c86b');
  // 窗边的同学和负责借盘的图书角。
  child(g,s,128,89,'student','left');child(g,s,429,91,'coat','left');
  lectern(g,s);
  // 左手走廊，开着的墨绿木门。门框正对十四号座位。
  poly(ink,0,61,43,80,43,158,0,192);
  poly('#5d4556',0,65,40,82,40,157,0,188);
  poly('#e79661',0,76,35,87,35,155,0,182);
  poly('#784655',0,80,28,90,28,152,0,168);
  poly('#fcb768',0,85,23,94,23,138,0,146);
  for(let a=0;a<25;a+=5)r(a,94,2,47,'#db8254');
  poly('#384956',7,79,36,86,36,154,7,172);
  poly('#547679',9,83,34,89,34,152,9,168);
  poly(ink,13,89,30,93,30,119,13,123);
  poly('#f4b373',15,92,28,95,28,117,15,121);
  line(21,94,21,119,'#57344e');line(14,105,29,105,'#67404e');
  poly('#345260',13,128,30,123,30,150,13,160);
  r(11,124,4,4,'#ffbe69');p(11,124,paper);
  poly('#ffd06a3c',0,176,34,154,127,179,88,202);
  glow(15,129,46,'#ffab5a54');
  bulletin(g,444,77,34,36);
  // 过道角的有线集线盒。
  bevel(443,113,29,29,'#6f5b6f','#dda67a');
  for(let i=0;i<3;i++){
   const y=116+i*7;r(446,y,22,6,'#362d4d');
   for(let j=0;j<6;j++)p(448+j*3,y+2,j%3?'#c8cb73':'#fc895f');
  }
  r(470,11,3,105,ink);r(471,11,1,103,'#995459');
  cable(g,418,139,453,133,14);
  glow(90,84,84,'#ff9d6243');glow(413,64,69,'#ffbc7844');
  if(s.phase==='morning'){
   glow(90,71,96,'#ffe7945a');glow(404,59,82,'#96f6ff32');
   poly('#fff49520',39,72,85,72,215,190,164,190);
   poly('#ffe3732b',92,72,123,72,264,190,222,190);
   glow(143,152,87,'#ffdf7959',.48);
  }
 }
 function fans(g,t){
  const {r,p,line,oval,poly}=g;
  for(const x of [119,358]){
   const a=t*3.05+(x===119?0:1.45);
   r(x-2,0,5,20,ink);r(x-1,0,2,18,'#957880');
   oval(x,3,8,3,ink);oval(x,2,6,2,'#88696b');
   for(let j=0;j<3;j++){
    const b=a+2*PI*j/3;
    const corner=(dx,dy)=>[x+round(dx*cos(b)-dy*sin(b)),20+round((dx*sin(b)+dy*cos(b))*.29)];
    poly('#201832',...corner(1,-3),...corner(33,-6),...corner(37,-4),...corner(37,3),...corner(31,6),...corner(2,4));
    poly('#50475f',...corner(4,-2),...corner(34,-4),...corner(36,2),...corner(30,4),...corner(4,3));
    line(...corner(6,3),...corner(34,3),'#b97865');
   }
   oval(x,20,8,5,ink);oval(x,20,7,4,'#544758');oval(x,22,5,2,'#bb7d61');p(x-3,22,'#fbc576');
   r(x+3,24,1,8,'#5b4150');r(x+2,31,3,3,'#ffbb68');
  }
 }
 function pad(g,x,y,w=24){
  const {r}=g;
  r(x,y,w,6,ink);r(x+1,y,w-2,5,'#d2b4a5');
  for(let j=0;j<3;j++)for(let i=1;i<w-1;i+=2)
   r(x+i,y+j*2,1,1,j===0?'#845d75':'#765d73');
  r(x+5,y+4,8,1,'#fff4cb');r(x+w-5,y+1,1,4,'#997a86');
 }
 function mouse(g,x,y){
  g.oval(x,y,3,4,ink);g.oval(x,y-1,2,3,'#dbac8f');
  g.r(x,y-4,1,3,'#6c4c65');g.p(x-1,y-2,paper);
 }
 function pixelCrab(g,x,y,green=false){
  g.stamp(x-7,y-5,'o.o.........o.o/ooo.........ooo/+oo..##.##..oo+/..o..x#.x#..o../...ooooooooo.../..o+++++++++o../..oooooxooooo../.o.o.ooooo.o.o./o.o..o...o..o.o',
   {o:green?'#83e98f':'#ef5454','+':green?'#cbffa4':'#ffac58','#':paper,x:ink});
 }
 function screen(g,x,y,n,done,seen){
  const {r,p,line,path,poly,band,glow,stamp,digits}=g;
  const green=n===3;
  const bg=['#355299','#297987','#554b91','#175457','#515295','#414f84','#2a7485'];
  const selected=seen||green;
  const tint=green?'#9affac':ice;
  r(x-13,y-8,26,17,'#162646');
  band(x-12,y-7,24,15,bg[n%7],green?'#328b70':'#79a5cc');
  if(done){
   pixelCrab(g,x-1,y,green);r(x-11,y+5,n*3,1,gold);p(x+9,y+4,paper);
   path(paper,x+7,y-3,x+10,y,x+7,y+3);
  }else if(green){
   r(x-10,y-6,20,1,'#52b48d');
   path('#c9ff9f',x-5,y,x,y-4,x+5,y,x+4,y,x+4,y+5,x-4,y+5,x-4,y,x-5,y);
   r(x-1,y+2,3,3,'#a7ec89');p(x+9,y+5,'#ffb47c');
   if(seen)pixelCrab(g,x,y,true);
  }else if(n===2||n===7){
   for(let i=0;i<4;i++){r(x-9,y-5+i*3,7+(i+n)%4*3,1,'#a5eac0');p(x-11,y-5+i*3,'#60c49f')}
   r(x+1,y+5,3,1,paper);
  }else if(n===4){
   r(x-10,y-6,19,13,'#b0d5c7');r(x-10,y-6,19,2,'#5158a3');
   for(let i=0;i<4;i++)for(let j=0;j<3;j++)
    r(x-9+i*4,y-3+j*3,3,2,['#eb6e57','#617b9d','#fff6c9','#eca44e'][(i+j)%4]);
  }else if(n===6){
   r(x-7,y-5,15,11,'#ffd5a0');r(x-6,y-4,13,8,'#fcce87');
   line(x-6,y-3,x,y+1,'#ab6479');line(x,y+1,x+6,y-3,'#ab6479');r(x-1,y,3,3,'#ed7359');
  }else{
   poly('#406aa0',x-12,y+4,x-4,y-2,x,y+2,x+6,y-3,x+11,y+3,x+11,y+7,x-12,y+7);
   r(x-11,y+6,22,1,'#80d8e9');
   for(let i=0;i<3;i++)r(x-10,y-5+4*i,2,2,i===1?'#ffd273':'#ddf9ed');
   r(x-5,y-4,14,9,'#d5f2de');r(x-5,y-4,14,2,'#497bbe');
   r(x-4,y,11,1,'#799cb2');r(x-4,y+2,7,1,'#a37c87');
  }
  if(seen&&!done){
   stamp(x+5,y+1,'#..../##.../###../####./#.#../...#.',{'#':'#fffce6'});
  }
  for(let i=-6;i<8;i+=2)r(x-12,y+i,24,1,'#0d285729');
  poly('#eafffe24',x-12,y-7,x-6,y-7,x-12,y+2);
  glow(x,y,selected?25:20,green?'#5cff9059':'#45d9ff33',.8);
 }
 function monitor(g,x,y,n,done,seen){
  const {r,p,line,bevel,oval,poly}=g;
  const base=n===3?'#bad6ac':'#e5c49c';
  oval(x,y+15,20,3,'#3a22497b');
  r(x-10,y+10,20,6,ink);bevel(x-9,y+11,18,4,'#aa8792','#fbc998');
  poly(ink,x-17,y-10,x-12,y-15,x+13,y-15,x+17,y-10,x+17,y+13,x-17,y+13);
  poly('#e7bd9b',x-16,y-10,x-11,y-14,x+12,y-14,x+16,y-10);
  for(let k=-8;k<=7;k+=3)line(x+k,y-13,x+k-1,y-11,'#946e80');
  bevel(x-16,y-11,33,23,base,'#fff0c2','#7b546c');
  r(x-14,y-9,29,19,'#956e7c');r(x-14,y-9,28,18,'#51445d');
  screen(g,x,y,n,done,seen);
  r(x-11,y+10,6,1,'#8c656f');r(x+8,y+10,2,1,'#915a6c');p(x+12,y+10,'#7eda80');
 }
 function chair(g,x,y,variant){
  const {r,p,line,bevel,oval,poly}=g;
  const colors=['#ac6752','#4c847e','#b75351','#8a6366'],col=colors[variant%4];
  oval(x,y,13,3,'#35244282');
  for(const a of [x-8,x+7]){
   r(a,y-17,3,17,ink);r(a+1,y-15,1,14,'#9d8191');p(a+1,y-2,'#ce9d8d');
  }
  poly(ink,x-7,y-14,x+7,y-14,x+11,y-9,x+10,y-5,x-10,y-5,x-11,y-9);
  poly(col,x-7,y-13,x+7,y-13,x+10,y-8,x-10,y-8);
  line(x-9,y-8,x+10,y-8,'#f3a869');
  r(x-10,y-21,21,10,ink);bevel(x-9,y-20,19,8,col,'#ffbd78');
  r(x-5,y-18,11,1,'#5838527a');r(x-3,y-17,7,1,'#ffba79a5');
  for(const a of [x-7,x+7])p(a,y-16,'#fbe097');
 }
 function tag(g,x,y,n,seen){
  g.r(x-6,y-4,13,9,ink);g.r(x-5,y-3,11,7,seen?'#e97b54':'#314875');
  g.digits(x-3,y-2,String(n).padStart(2,'0'),seen?paper:'#ffeec4');
 }
 function upperDesks(g,s){
  const {r,p,line,poly,bevel,oval,glow,rand}=g;
  poly('#2016377b',59,128,419,128,433,154,50,154);
  for(let n=1;n<=7;n++){
   const x=seatX(n),seen=s.flags['classroom_'+seatId(n)];
   r(x-25,111,50,34,ink);r(x-23,116,46,27,'#4e4156');
   r(x-23,137,46,3,'#795663');r(x-23,141,46,2,'#251d3e');
   for(const a of [x-24,x+21]){
    r(a,124,4,24,ink);r(a+1,126,2,20,'#9e5c56');p(a+2,145,gold);
   }
   cable(g,x-17,130,x+15,132,7);
   bevel(x+7,129,13,17,'#86728a','#d89776');r(x+9,132,9,3,'#46384e');p(x+16,138,'#9fe47e');
   for(let i=0;i<2;i++)r(x+9,140+i*2,8,1,'#634653');
   bevel(x-25,108,50,24,'#af6d59','#e3a06c');
   for(let i=0;i<24;i++)r(x-23+rand(38),109+rand(19),2+rand(8),1,'#e997674f');
   r(x-24,127,48,1,'#ffbc79');r(x-24,128,48,3,'#7f464d');r(x-23,129,47,1,'#a45e50');
   // 各台边角的物件和线头让相同型号的屏幕仍可辨认。
   if(n===1||n===5){
    bevel(x-23,113,10,7,'#8f5970','#ebaa87');r(x-22,116,8,2,'#ffdea5');
    r(x-21,111,10,4,'#4a5d79');r(x-20,112,8,1,paper);
   }
   if(n===4||n===7){
    r(x+18,111,6,10,ink);r(x+19,112,4,8,n===4?'#5e9b8c':'#b7514c');
    r(x+19,114,4,3,'#ffcf84');r(x+20,108,2,4,'#ffd797');
   }
   monitor(g,x,108,n,s.done.lab,seen);
   cable(g,x+10,119,x+18,123,1);
   pad(g,x-12,121,24);mouse(g,x+18,124);
   tag(g,x+15,131,n,seen);
   if(n===5){
    oval(x+13,98,3,3,'#ffe785');p(x+12,97,ink);p(x+14,97,ink);r(x+12,99,3,1,'#c45557');
   }
   if(n===3||seen)glow(x,126,24,n===3?'#53ff8936':'#ffbd4a35',.58);
   chair(g,x-7,150,n===1?2:n);
   if(n===1){poly(paper,x-16,128,x-6,127,x-4,135,x-15,136);r(x-13,130,6,1,'#bf594d');r(x-12,133,5,1,'#bf594d')}
   if(n===2||n===6){
    poly(ink,x-15,129,x-5,129,x-2,137,x-4,146,x-12,144);
    poly(n===2?'#44708d':'#9d4947',x-14,130,x-6,130,x-3,137,x-5,145,x-11,143);
    line(x-11,131,x-10,142,'#efb477');line(x-8,131,x-5,140,'#68495d');
   }
  }
  bevel(411,144,11,7,'#b8a489','#f8d2a0');
  for(let i=0;i<3;i++)r(412+i*3,146,2,2,ink);
  r(419,149,2,1,'#ff8261');
  // 七号和八号的插排固定在过道边，两根线沿桌外侧回去。
  cable(g,406,135,417,146,3);
 }
 function lowerDesks(g,s){
  const {r,p,line,poly,oval,bevel,glow,rand}=g;
  poly('#2016377b',56,222,426,222,443,263,41,263);
  for(let n=14;n>7;n--){
   const x=seatX(n);
   chair(g,x+7,211,n);
   glow(x,194,26,'#5fcfde3e',.46);
  }
  for(let n=14;n>7;n--){
   const x=seatX(n),seen=s.flags['classroom_pc'+n];
   r(x-25,201,50,47,ink);
   bevel(x-24,220,49,26,'#6d4054','#bd6658');
   bevel(x-21,226,42,15,'#59394e','#995653','#402941');
   for(let j=0;j<8;j++)r(x-19+rand(27),228+rand(11),2+rand(11),1,'#f4a17624');
   for(const a of [x-24,x+21]){
    r(a,223,4,27,ink);r(a+1,224,2,23,'#86515a');
   }
   bevel(x-25,195,50,31,'#a46357','#f3ab71');r(x-23,222,47,2,'#6d364d');
   pad(g,x-9,195,24);mouse(g,x-17,198);
   if(n===14){
    r(x-23,202,12,13,'#224368');r(x-22,203,10,10,'#4488ab');r(x-20,205,7,4,'#ffdaa3');
    if(seen){r(x-20,205,8,7,paper);oval(x-16,209,2,2,'#d96054')}
   }
   if(n===12){
    bevel(x+15,199,8,19,'#486b91','#90d7c6');r(x+17,201,4,15,'#234979');
    p(x+17,208,paper);p(x+19,208,paper);p(x+18,209,paper);
   }
   if(n===9){
    r(x+17,248,16,5,'#91696c');r(x+16,248,15,3,'#cdc1a2');r(x+18,249,10,1,'#8c7380');
   }
   oval(x,220,20,4,'#573450a3');
   r(x-13,214,26,8,ink);bevel(x-11,217,22,4,'#896575','#db9875');
   // 反排面对门，露出的是真实机壳的后背、散热栅和信号线。
   poly(ink,x-18,202,x-15,199,x+16,199,x+18,202,x+17,216,x+12,222,x-11,222,x-18,216);
   bevel(x-17,201,35,14,'#a58585','#f4c7a3','#453551');
   r(x-15,200,31,2,'#e8c1a2');r(x-13,199,27,1,'#b2daea');
   for(let j=0;j<9;j++)line(x-12+j*3,202,x-11+j*3,205,'#685169');
   poly('#bf9485',x-16,207,x+16,207,x+12,218,x-11,218);
   bevel(x-11,208,24,13,'#a17578','#e5ad91','#50344e');
   for(const side of [-1,1])for(let i=0;i<4;i++)
    r(x+(side<0?-15:12),208+i*2,4,1,'#654859');
   tag(g,x,212,n,seen);
   r(x-7,217,14,2,'#53405c');r(x-3,217,3,2,'#332639');
   if(s.done.lab){
    r(x+7,205,8,8,'#fbd383');r(x+8,206,6,5,'#d85650');
    p(x+9,207,paper);p(x+12,207,paper);r(x+10,209,2,1,ink);
   }
   cable(g,x,218,x+19,222,7+rand(5));line(x+19,222,x+19,228,ink);
   if(n===13||n===10){
    r(x-18,222,14,14,'#302441');bevel(x-17,223,12,12,'#465981','#84a1ae');
    r(x-15,225,8,5,'#736684');r(x-14,227,6,1,paper);
   }
  }
 }
 function paperPlane(g,x,y,lit){
  const {p,poly,line,oval}=g;
  oval(x,y+2,10,2,'#221c3b66');
  poly('#a9a2a6',x-10,y-3,x+10,y-5,x-4,y+4);
  poly(paper,x-10,y-3,x+10,y-5,x-5,y);
  poly('#ffe5a9',x-3,y,x+10,y-5,x-7,y+3);
  line(x-4,y,x+8,y-5,'#947779');
  if(lit)oval(x-4,y-2,2,1,'#e65a4e');else p(x-4,y-2,'#e65a4e');
 }
 function classTrim(g,s){
  const {r,poly,band,glow,rand,bevel,line}=g;
  // 近景下沿只落在桌区内，不碰两端过道。
  poly('#21162f',61,270,71,256,146,252,179,270);
  poly('#674157',65,270,74,257,146,253,175,270);
  bevel(83,255,30,13,'#466682','#81909b');r(84,256,27,8,'#ddd2af');
  for(let i=0;i<3;i++)r(85,257+2*i,21-i*4,1,'#a46672');
  for(let i=0;i<5;i++)line(116+i*3,264,114+i*3,251+rand(5),'#d8895f',2);
  bevel(113,260,18,10,'#497976','#91a683');
  paperPlane(g,137,262,s.flags.classroom_pc14);
  band(0,228,480,42,'#16143100','#1d123865','#1a1132ac');
  for(const x of [0,480])glow(x,251,85,'#1312369e');
 }
 function makeClassroom(s){
  const wall=surface(classroomWall,s,905),upper=surface(upperDesks,s,733),lower=surface(lowerDesks,s,126);
  const trim=surface(classTrim,s,140);
  return (c,e)=>{
   const g=brush(c),t=e.t,behind=e.y<102;
   if(e.layer==='front'){
    if(behind)c.drawImage(upper,0,0);
    c.drawImage(lower,0,0);c.drawImage(trim,0,0);
    return;
   }
   c.drawImage(wall,0,0);
   fans(g,t);
   const {r,p,path,line,glow}=g;
   path(ink,418,146,427,150,427,181,418,196);
   path('#695471',418,145,428,149,428,181,419,196);
   paperPlane(g,92,171,s.flags.classroom_pc14);
   if(!behind)c.drawImage(upper,0,0);
   if(!behind){
    const n=1+Math.floor(t*2)%7,x=seatX(n);
    if(s.done.lab){
     glow(x,108,22,'#ffbe4e55');r(x-3,113,7,1,'#fff19f');
    }else if(sin(t*3)>.14)r(198,113,2,1,'#fff886');
   }
   for(let i=0;i<26;i++){
    const a=i+t*.7,x=round(52+i*13+sin(a)*3),y=43+round((i*37+t*3)%131);
    if(sin(a*1.5)>.25)p(x,y,'#ffe6a191');
   }
  };
 }
 scenes.classroom={layout:classroom,paint:renderer(classroom,classroomState,makeClassroom)};

 // 雨棚。玻璃后的街道、雨与行人、室内物件分开合成，雨水不会落到柜台上。
 function rainyStreet(g){
  const {r,p,line,poly,glow,band,wire,bevel,rand,pick,word}=g;
  band(0,0,480,270,'#0c1237','#33448a','#266892','#6a60ac','#222252');
  for(let k=0;k<2;k++){
   for(let x=-16;x<290;x+=15+rand(17)){
    const y=12+rand(32)+k*20,w=19+rand(16),col=k?'#232451':'#39478b';
    r(x,y,w,90-y,col);r(x+2,y-4,8,4,col);r(x,y,w,1,k?'#7766a3':'#785a9b');
    if(!rand(3)){r(x+5,y-13,1,10,col);r(x+3,y-11,5,1,col)}
    for(let a=x+3;a<x+w-3;a+=5)for(let b=y+3;b<88;b+=7){
     const glass=pick(['#ffd67b','#c68eb2','#4662a7','#76b4cc','#435591','#ed8779']);
     r(a,b,3,4,'#13214d');r(a,b,3,2,glass);r(a,b+3,3,1,glass+'90');
     if(glass==='#ffd67b')glow(a+1,b+1,5,'#ff9a5a52');
    }
   }
  }
  for(let x=0;x<275;x+=49){
   r(x,77,50,21,'#171d41');r(x,76,49,3,'#816293');
   r(x+3,81,41,14,'#1a3f69');r(x+4,82,40,12,'#5281ad');
   for(let a=x+5;a<x+44;a+=7){r(a,82,5,11,pick(['#2f6490','#d59a87','#466795','#c57b84']));r(a+4,82,1,11,ink)}
   r(x,78,46,2,'#7bdde7');r(x+16,86,6,9,ink);
  }
  r(0,96,285,3,ink);r(0,96,279,1,'#4b85c0');
  band(0,99,285,48,'#316496','#385288','#1d3866','#454583');
  for(const [x,width,col] of [[24,16,'#ecc582'],[56,13,'#88e6ef'],[87,14,'#dae8f1'],
    [115,7,'#ffba6a'],[145,18,'#f97f9a'],[193,18,'#53e6e1'],[210,13,'#dc9eea']]){
   poly(col+'28',x,99,x+width,99,x+width+9,142,x-9,142);
   for(let i=0;i<23;i++)r(x-3+rand(width+5),100+rand(40),2+rand(width),1,col+'6d');
  }
  // 对街蓝霓虹，沿电杆淌下来的雨线和亮灯的热水铺。
  bevel(137,47,18,33,'#632157','#d56987');r(139,49,14,29,'#a4326a');
  word(142,52,'开','#ffd7aa');word(142,65,'水','#ffd7aa');glow(145,64,27,'#ff4e9780');
  r(172,73,43,5,'#264082');r(173,74,41,2,'#48f9f0');glow(191,76,33,'#68d7fc76',.65);
  for(let k=0;k<4;k++)wire(0,14+k*5,222,35+k*4,18-k*2,'#17193d');
  for(const x of [82,220]){
   r(x,29,4,71,ink);r(x+3,30,1,70,'#465787');
   for(let i=0;i<3;i++){r(x-8,37+i*5,21,2,ink);r(x-5,35+i*5,1,2,ink)}
   line(x,70,x+12,62,ink,2);r(x+11,62,9,3,ink);r(x+12,65,7,1,'#fff3b0');
   glow(x+15,68,17,'#ff9d4eac');p(x+15,66,'#fffee1');
  }
 }
 function rainfall(g,t){
  const {r,p,line,path,oval,poly,clip,glow}=g;
  clip(17,20,260,124,()=>{
   // 小伞沿对面人行道匀速走过。
   const x=round(267-((t*14+51)%282)),y=98+round(sin(t*9)*.55),step=round(sin(t*9)*2);
   line(x-1,y-6,x-1-step,y,ink,2);line(x+2,y-6,x+1+step,y,ink,2);
   r(x-3,y-13,7,10,'#21264c');oval(x,y-14,3,3,ink);
   r(x+4,y-18,1,10,'#a9bddd');
   poly('#803956',x-10,y-13,x-7,y-18,x,y-20,x+8,y-18,x+11,y-13);
   poly('#f47472',x-10,y-14,x-6,y-18,x,y-20,x+7,y-18,x+11,y-14);
   path('#ffd281',x-9,y-15,x-5,y-18,x,y-20,x+4,y-18,x+6,y-15);
   oval(x,y+2,7,1,'#23356190');
   for(let i=0;i<124;i++){
    const y=20+((i*41+t*(48+(i%7)*9))%127);
    const x=20+((i*73+273-y*.18)%261);
    const a=round(x),b=round(y);
    line(a,b,a-1,b+3+i%5,i%4?'#b2e9ff54':'#dce9ffad');
   }
   for(let i=0;i<45;i++){
    const a=19+(i*109)%256,b=28+(i*47+t*(2+i%3))%90;
    r(a,b,1,3,'#e8ffffa2');p(a-1,b+1,'#61b6d9b0');p(a,b+3,'#454979a6');
   }
   for(let i=0;i<12;i++){
    const x=26+i*20,y=102+i%6*5,w=round(((t*6+i*1.9)%4));
    r(x-w,y,2*w+1,1,'#a7e5ff8f');p(x,y-1,'#c8edffd6');
   }
   glow(130,122,33,'#55d4f431',.44);
  });
 }
 function awning(g,s){
  const {r,p,line,path,poly,oval,bevel,band,glow,wire,rand}=g;
  r(0,0,15,152,'#171731');r(276,0,204,146,'#221c37');
  r(75,0,5,141,ink);r(77,0,2,141,'#675073');r(79,23,1,120,'#bbe5ff');
  for(const x of [16,72,157,211,272]){
   r(x,19,4,125,ink);r(x+2,22,1,119,'#756b8a');r(x+3,23,1,118,'#6496c1');
  }
  r(80,44,196,4,ink);r(80,47,196,1,'#668abf');
  r(75,111,200,35,'#272445');r(75,112,203,3,'#486a8d');r(78,114,200,1,'#9eb1ce');
  r(75,115,204,4,'#191732');r(82,119,195,21,'#302f52');
  for(let a=84;a<275;a+=6)r(a,119,1,22,'#212044');
  r(75,139,203,3,ink);
  poly('#92eeff1b',134,49,148,49,106,110,90,110);
  poly('#92eeff17',190,49,208,49,171,110,161,110);
  // 左侧外拉玻璃门与门底的旧铁皮。
  bevel(18,28,57,6,'#294771','#61a8cb');
  r(19,35,5,106,'#243356');r(19,35,1,105,'#77bcd2');
  r(25,36,1,101,'#689fbb');r(67,34,4,105,'#35486e');r(67,35,1,104,'#87cee0');
  r(22,121,48,17,'#37517a');r(24,123,44,13,'#435d82');
  for(let i=0;i<13;i++)r(25+rand(31),124+rand(12),1+rand(7),1,'#c6e4fa32');
  r(17,138,60,5,'#17203a');r(20,138,54,1,'#99bcc9');
  r(58,85,6,19,ink);r(60,86,2,17,'#cf978d');r(60,87,1,12,'#ffeead');
  r(57,85,8,2,'#cf8b7c');r(57,102,8,2,'#a86d76');
  line(30,39,16,62,'#aee8ef54');line(30,45,23,57,'#aee8ef2a');
  // 蓝帆布一格格压缝，中央稍沉，外沿滴水。
  for(let i=0;i<15;i++){
   const x=i*19,low=22+round(6*sin(i*.25));
   const col=i%2?'#315d9d':'#367db4';
   poly(col,x+2,0,x+21,0,x+19,low,x,low);
   oval(x+9,low,10,5,'#19264b');oval(x+9,low-1,9,4,col);
   line(x+2,0,x,low,'#182751');line(x+4,0,x+2,low,'#759bcd');
   r(x,low-4,19,2,'#244578');r(x+1,low-2,16,1,'#73b4e5');
   p(x+10,low+3,'#a2dcff');
   for(let j=0;j<7;j++)r(x+rand(18),rand(19),2+rand(4),1,'#a9d2e623');
  }
  band(0,0,280,18,'#121733b0','#15163500');
  wire(11,11,276,8,9,ink);
  for(let i=0;i<9;i++){
   const x=24+29*i,y=12+round(sin(i*.38)*8);
   r(x,y,2,4,'#1e2541');oval(x+1,y+4,2,2,i%3?'#fbc487':'#91e6ff');glow(x+1,y+4,9,i%3?'#ff966d96':'#64bcff8d');
  }
  // 窗户上的旧值班表撕开后，底下还有一张褪色的纸。
  const open=s.flags.arcade_window;
  const x=173,y=open?55:58;
  r(x+1,y+2,20,21,'#2423427a');r(x,y,20,21,open?'#ffe0a0':'#c7c9b2');
  r(x-2,y,6,2,'#f5cd87');r(x+15,y-1,7,3,'#f7cc8b');
  for(let i=0;i<4;i++)r(x+3,y+5+i*3,14-i%2*4,1,'#77718a');
  if(open){
   oval(x+10,y+11,5,5,'#dd6359');oval(x+10,y+11,4,4,'#ffdfa0');
   poly('#b5bac1',x+9,y+21,x+19,y+12,x+19,y+21);
  }
  glow(140,86,116,'#62bafa31');
 }
 function blueCrate(g,x,y){
  const {r,p,poly,bevel,oval}=g;
  oval(x,y,15,3,'#18152f9c');
  poly(ink,x-11,y-18,x+10,y-18,x+14,y-12,x+14,y,x-14,y,x-14,y-12);
  poly('#397ab4',x-10,y-17,x+9,y-17,x+12,y-12,x-12,y-12);
  bevel(x-13,y-12,26,12,'#2b6298','#65bad8','#17274c');
  for(let i=0;i<7;i++)for(let j=0;j<2;j++)
   r(x-10+i*3,y-9+j*4,2,3,'#182c5b');
  r(x-12,y-2,24,1,'#488dc5');r(x-4,y-11,8,2,'#14274e');
  for(let a=x-9;a<x+9;a+=3)r(a,y-16,1,3,'#214981');
  p(x-10,y-14,'#a9d6ed');
 }
 function thermos(g,x,y){
  const {r,p,line,poly,oval,bevel}=g;
  oval(x,y,9,3,'#41253d91');r(x+3,y-19,8,13,ink);r(x+4,y-18,6,11,'#cc6553');
  r(x+5,y-16,3,7,'#7f4053');
  poly(ink,x-4,y-24,x+4,y-24,x+7,y-20,x+7,y,x-7,y,x-7,y-20);
  bevel(x-6,y-20,13,19,'#ae3c46','#f28858','#79314b');
  r(x-4,y-22,9,3,'#ee8552');r(x-4,y-26,9,5,ink);r(x-3,y-25,7,4,'#e7d592');
  r(x-5,y-21,11,2,'#f9c771');r(x-5,y-3,12,2,'#e36a52');
  line(x-4,y-16,x-4,y-6,'#ff9872');r(x+4,y-17,1,13,'#702344');
  oval(x,y-11,3,4,'#fcbe68');oval(x,y-11,2,3,'#d76d51');p(x,y-11,'#fffac2');
 }
 function freePC(g,s){
  const {r,p,line,poly,oval,bevel,glow,stamp}=g;
  oval(124,161,50,9,'#16152f80');
  for(const x of [83,156]){
   r(x,132,6,27,ink);r(x+1,135,3,23,'#895361');r(x+1,136,1,21,'#bd8068');
  }
  r(83,136,77,15,'#613c53');r(87,138,67,12,'#493550');
  cable(g,109,141,146,135,16);cable(g,88,146,127,134,12);
  poly(ink,86,112,158,112,166,132,165,138,77,138,76,132);
  poly('#98585b',87,113,157,113,164,132,78,132);
  bevel(78,131,87,6,'#7a4254','#edad72');
  // 零号机没有键盘。暖瓶压着旧卡，只有鼠标与一扇开机小窗。
  monitor(g,116,111,1,false,false);
  r(104,104,24,15,'#3286a9');r(105,117,22,1,'#6be3da');
  bevel(107,106,18,10,'#c8eddd','#fffac8','#284d85');
  r(108,107,16,2,'#585cb8');p(122,107,'#ff9c7a');
  r(109,111,11,1,'#6795ab');r(109,113,8,1,'#7b9aaf');
  if(s.done.wbk||s.flags.arcade_wbk){
   stamp(111,106,'....+..../...###.../...###.../#########/.#++#++#./..####.../..#..##../.#.....#.',{'#':'#ffcc48','+':'#fff8a0'});
   glow(116,111,19,'#ffd84f70');
  }
  r(138,119,12,6,'#75cfea');r(140,121,8,1,'#325c8e');thermos(g,150,120);
  cable(g,126,120,134,124,2);mouse(g,134,127);
  r(90,126,17,4,'#965a50');r(89,125,17,4,'#7ccbe1');r(91,127,11,1,'#616d8c');
  r(119,131,7,6,'#5f3946');p(122,132,gold);
  // 一双晾着的棉纱手套。
  stamp(83,112,'.#..#....#..#./.####....####./.####....####./#####....#####/.####....####./..###....###../..ooo....ooo..',
   {'#':'#ebdebe',o:'#cb7361'});
  blueCrate(g,102,165);blueCrate(g,142,168);
  glow(115,128,36,'#68e8ee49');
 }
 function gameCabinet(g,s){
  const {r,p,line,path,poly,bevel,oval,band,glow,digits,rand}=g;
  oval(244,158,38,7,'#10142f94');
  poly(ink,217,63,269,63,273,69,270,116,276,125,274,134,269,138,270,159,
   216,159,217,136,212,131,212,124,217,114,213,69);
  poly('#753065',219,65,268,65,271,70,268,116,273,125,273,131,267,136,267,157,
   219,157,218,136,214,130,214,124,219,115,216,70);
  bevel(217,66,53,13,'#cf4766','#ffba71','#792d57');
  r(219,68,49,8,'#2c254b');r(222,70,43,4,'#972e66');
  for(let i=0;i<8;i++){
   const x=221+i*6;r(x,69,3,6,i%2?'#ffb154':'#ff8360');
   p(x+1,69,paper);r(x+1,71,2,2,'#e15459');
  }
  r(221,80,45,38,'#212440');bevel(224,82,39,34,'#123a57','#563062','#cd5d76');
  band(226,84,35,30,'#246187','#283262','#412858');
  r(221,82,2,32,'#5fb9bd');r(264,82,2,32,'#e05775');
  // 课件是六列四行的图标。配对后保留拐过外沿的光线。
  const won=s.done.arc;
  const colors=['#f56f68','#6ee5e6','#f9b350','#85c47b','#eba0ce','#9497f2'];
  for(let row=0;row<4;row++)for(let col=0;col<6;col++){
   const a=229+col*5,b=88+row*6;
   if(won&&(row===1&&[0,3].includes(col)||row===3&&[2,5].includes(col)))continue;
   const k=(col+row*3)%6;
   r(a-1,b-1,5,6,'#173452');r(a,b,4,4,colors[k]);
   r(a,b,3,1,'#f9ffd2');p(a+1,b+2,'#57517a');p(a+2,b+1,k%2?paper:ink);
  }
  if(won){
   path('#ffe272',230,95,226,95,226,111,240,111,240,107);
   digits(237,101,'120',paper);glow(244,102,20,'#ffbf585b');
  }
  poly(ink,220,116,267,116,274,126,273,132,214,132,214,125);
  poly('#c74767',221,117,266,117,272,126,215,126);
  r(216,126,56,1,'#ff9c77');r(218,128,52,2,'#743650');
  r(221,132,45,22,'#2a2449');r(223,134,41,19,'#51315a');
  r(228,137,30,14,'#281c3d');r(229,138,28,12,'#352547');
  for(let j=0;j<4;j++)r(232,140+j*2,9+rand(3),1,'#675076');
  bevel(246,138,9,11,'#a34355','#e78464');r(249,140,2,6,ink);p(249,141,gold);
  oval(227,122,5,2,ink);r(226,114,3,8,ink);r(227,115,1,6,'#c49788');
  oval(227,114,4,4,ink);oval(227,113,3,3,'#f56957');p(226,111,paper);
  for(const [x,y,col] of [[250,122,'#feb741'],[257,120,'#6cdcd9'],[264,122,'#ef5a63']]){
   oval(x,y,3,2,ink);oval(x,y-1,2,1,col);p(x-1,y-2,paper);
  }
  glow(244,100,39,'#47daec40');glow(244,72,42,'#ff49614a',.52);
 }
 function gameBlink(g,s){
  const {p,r,line,glow}=g,t=s.t;
  const k=Math.floor(t*3)%10,x=229+(k<6?k:10-k)*5;
  for(const y of [99,104])r(x-1,y,6,1,'#fff5a6');
  for(const a of [x-1,x+4])r(a,99,1,5,'#fff5a6');
  const phase=round(4*sin(t*3));
  r(242+phase*4,69,4,1,'#fff3ab');glow(244+phase*4,71,7,'#ffda769f');
  if(s.done.arc||s.flags.arcade_arc){
   p(250,142,paper);glow(250,143,5,'#ff6c427a');
  }
 }
 function neon(g){
  const {c,r,p,line,bevel,glow,wire}=g;
  r(288,8,137,35,ink);bevel(289,9,135,33,'#473367','#9170ae','#241632');
  bevel(291,11,131,29,'#29224d','#fc638b','#c23b79');
  r(293,13,127,1,'#59d8ec');r(293,37,127,1,'#59d8ec');
  // 灯牌的四个字按 18 点阵逐笔排，窄缝里的两个月也能分开。
  function sign(x,y,col){
   c.save();c.translate(x,y);
   r(0,0,18,2,col);r(8,0,2,17,col);r(1,4,16,2,col);r(1,5,2,12,col);r(15,5,2,12,col);
   r(13,15,4,2,col);
   for(const a of [4,11])for(const b of [7,11])line(a,b,a+1,b+1,col,2);
   r(22,5,6,2,col);r(24,0,2,17,col);line(24,6,21,12,col);line(25,7,27,10,col);
   for(const a of [28,35]){
    r(a,1,5,2,col);r(a,1,1,13,col);r(a+4,1,1,16,col);
    r(a,6,5,1,col);r(a,10,5,1,col);r(a+2,16,3,1,col);line(a,13,a-1,16,col);
   }
   r(45,1,17,2,col);r(45,1,2,16,col);r(60,1,2,16,col);r(58,15,4,2,col);
   for(const a of [48,54]){line(a,5,a+4,13,col);line(a+4,5,a,13,col)}
   r(67,3,6,2,col);r(67,3,2,11,col);r(71,3,2,10,col);r(67,11,6,2,col);
   r(75,1,10,2,col);r(75,1,2,15,col);r(79,1,2,8,col);r(83,1,2,9,col);
   r(75,8,10,2,col);r(76,15,10,2,col);r(84,13,2,3,col);
   c.restore();
  }
  sign(314,17,'#91266a');sign(313,16,'#ffe2b0');
  for(const x of [300,412]){
   r(x-3,24,7,3,'#f05c8a');r(x-1,22,3,7,'#ff7189');p(x,25,'#ffe09e');
   glow(x,24,12,'#f7669370');
  }
  for(const x of [324,346,368,390])glow(x,24,23,'#ff7d6c54',.73);
  wire(423,18,468,5,16,'#0c1030');
  line(468,4,469,71,ink,2);
 }
 function drinks(g,x,y){
  const {r,p,line,bevel,rand,pick,glow}=g;
  bevel(x,y,39,102,'#624064','#a26b73');
  r(x+2,y+3,34,95,'#2a2347');
  for(let i=0;i<5;i++){
   const b=y+20+i*18;
   for(let j=0;j<4;j++){
    const a=x+5+j*7,h=8+rand(5),col=pick(['#cd6a51','#b74a56','#e89a55','#48917f','#406897','#c45d63']);
    r(a,b-h,6,h,col);r(a+1,b-h,1,h,'#fcdcb146');r(a,b-5,6,3,'#e3ba8a');
    r(a+1,b-4,3,1,col);r(a+1,b-h-2,4,3,'#b89b8f');p(a+1,b-h-2,paper);
   }
   r(x+3,b,33,3,'#734356');r(x+4,b,30,1,'#e29671');
  }
  line(x+4,y+4,x+4,y+94,'#87dbd980');r(x+34,y+5,1,87,'#509098');
  glow(x+20,y+29,31,'#63d9d936');
 }
 function scoreBoard(g,s){
  const {r,p,path,word,digits,oval,bevel}=g;
  r(287,53,65,44,ink);bevel(288,54,63,42,'#9b5856','#e19b66');
  r(291,57,57,35,'#203e46');r(292,58,55,1,'#18253c');
  word(295,62,'开水','#fbe893');digits(320,61,'360','#fbd66d',2);
  r(294,73,49,1,'#8aa688');
  for(let i=0;i<3;i++){
   r(296,77+i*5,12+i*3,1,'#c0c6a0');r(321,77+i*5,18-i*2,1,'#a4b99d');
  }
  if(s.done.arc){
   for(let i=0;i<3;i++){oval(304+i*12,83,5,5,'#dc9667');oval(304+i*12,83,4,4,'#7c5248');p(304+i*12,82,paper)}
   path('#ffd576',326,86,329,88,334,81);
  }
 }
 function cardRack(g,s){
  const {r,p,line,bevel,word,oval}=g;
  r(396,60,39,55,ink);bevel(397,61,37,53,'#754058','#c78072');
  r(399,63,33,12,'#282248');word(400,64,'上机卡','#ffdc8f');
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   const a=399+j*11,b=78+i*12;
   r(a,b,10,10,'#312947');
   bevel(a+1,b+1,8,8,i===2&&j===1?'#df8867':'#4e83a8','#a3d6df');
   r(a+2,b+3,6,1,'#edd8ae');r(a+3,b+5,4,1,'#82a5b6');
   r(a,b+8,10,2,'#9f5a5b');p(a+8,b+8,'#ffd89e');
  }
  if(s.flags.arcade_disk){
   bevel(409,84,20,13,'#307fbb','#87e9ff','#102045');
   r(411,86,16,2,'#9ce1fd');r(411,90,7,1,paper);r(411,92,6,1,paper);
   oval(423,91,2,2,paper);p(423,91,'#4167a0');
   line(412,95,418,89,'#9bfbff88');
  }
 }
 function counter(g,s){
  const {r,p,line,path,poly,bevel,glow,oval,rand}=g;
  oval(369,157,86,9,'#19142f97');
  // 交班人背后的备件架和一罐长键帽。
  bevel(356,56,37,55,'#64415a','#bb6b61');
  for(let i=0;i<3;i++){
   r(359,59+i*16,31,14,'#241b3e');
   for(let j=0;j<5;j++){
    const x=360+j*6,y=72+i*16,h=8+rand(5);
    r(x,y-h,5,h,['#6b6393','#b9705d','#628781','#8d5161'][(j+i)%4]);
    r(x+1,y-h+1,3,2,'#ffdea4');r(x+1,y-2,3,1,'#d6a185');
   }
  }
  r(312,107,113,18,'#492a47');r(313,107,110,2,'#975a60');
  child(g,s,343,121,'student','down');
  poly(ink,297,115,442,115,449,126,449,158,288,158,288,126);
  poly('#ab5961',298,116,441,116,446,127,291,127);
  r(291,126,155,31,'#6a3855');r(290,126,157,1,'#ffbe7a');r(290,129,157,2,ink);
  for(const x of [294,371])bevel(x,132,73,20,'#462a49','#9e5d5c');
  // 玻璃柜里的旧票、杯垫和备用软盘。
  for(let i=0;i<3;i++){
   const x=300+i*22;
   r(x,136,16,11,'#9a696e');r(x+1,136,14,10,'#d39480');r(x+3,138,8,1,'#91546a');
   oval(x+10,142,6,4,'#854049');oval(x+10,141,5,3,'#bd705c');p(x+10,140,'#f5c183');
  }
  for(let i=0;i<4;i++){
   const x=378+i*15;
   bevel(x,135,12,13,i===1?'#387d7c':'#39315a','#9e889e');
   r(x+2,136,7,5,'#9c9daa');r(x+4,137,2,4,'#544360');r(x+2,143,8,3,'#dfbc96');
  }
  for(const x of [294,371]){
   r(x+1,133,70,18,'#82deea20');r(x+1,133,70,1,'#90ccdd6b');
   poly('#d8ffff32',x+21,134,x+31,134,x+15,150,x+5,150);
   poly('#fff4dd52',x+36,134,x+38,134,x+22,150,x+20,150);
  }
  // 收银显示器背面、滚纸机、三张用软木垫压住的上机小票。
  r(303,117,25,5,ink);bevel(304,117,22,4,'#8a7586','#cc9c88');
  poly(ink,296,99,328,99,329,111,324,118,300,118,295,111);
  bevel(297,100,31,12,'#a58486','#f3c0a0');bevel(301,106,23,11,'#8e6e7a','#bf9b8d');
  for(let i=0;i<9;i++)r(300+i*3,102,1,3,'#594869');
  r(307,110,12,4,'#ddaf8a');r(309,111,7,1,'#a56a68');
  cable(g,322,116,342,117,6);
  bevel(359,107,20,14,'#985f6c','#ffb581');r(361,109,16,3,ink);r(363,103,12,8,'#ffe6a6');
  for(let i=0;i<3;i++)r(364,104+i*2,9-i,1,'#9e6872');
  r(362,115,9,3,'#49324f');p(375,116,'#adff9c');
  for(let i=0;i<3;i++){
   const x=382+i*12;
   r(x,117,9,8,'#e5b688');r(x+1,118,5,1,'#955968');oval(x+6,122,5,2,'#713c52');oval(x+6,121,4,2,'#c67a54');
  }
  r(423,105,12,15,'#402343');r(424,107,10,12,'#5e8782');r(425,109,2,8,'#a2bcc1');
  for(let i=0;i<3;i++)line(425+i*3,108,419+i*6,100+i,'#cba889',2);
  if(s.flags.arcade_host){
   r(335,114,16,9,'#fff0b9');r(337,116,9,1,'#975163');r(337,118,7,1,'#975163');
   oval(347,120,3,2,'#e65650');r(345,119,2,1,paper);
  }
  // 柜台罩灯。
  r(351,40,2,8,ink);oval(352,49,5,4,'#a55253');
  poly(ink,347,46,357,46,366,56,339,56);
  poly('#e36848',348,46,356,46,364,55,341,55);
  r(341,54,23,2,'#ffac54');oval(352,56,4,3,paper);
  poly('#ffba4933',343,56,362,56,401,125,304,125);
  glow(352,59,26,'#ffd76194');glow(349,95,72,'#ff994353');glow(358,124,63,'#ffc06a45',.35);
 }
 function cafefloor(g,s){
  const {r,p,line,path,poly,oval,bevel,band,glow,rand}=g;
  awning(g,s);
  tileFloor(g,143,true);
  r(276,0,204,144,'#4e2c4c');
  for(let i=0;i<17;i++)for(let j=0;j<8;j++){
   const x=277+j*29-i%2*15,y=i*9,a=max(277,x);
   r(a,y,28+x-a,8,i%2?'#59334b':'#56324e');r(a,y,24+x-a,1,'#86506969');
   r(a+rand(12),y+rand(6),1+rand(14),1,'#f0b17214');
  }
  r(276,0,5,145,'#181432');r(277,10,2,132,'#925573');
  r(271,0,209,5,'#171630');r(276,4,204,1,'#aa5965');
  r(434,8,46,136,'#1b192f');
  neon(g);clock(g,455,24,10.25,16);
  drinks(g,439,42);scoreBoard(g,s);cardRack(g,s);counter(g,s);
  // 门口湿透的布垫和寄放的雨伞。
  poly('#151431',20,146,69,146,73,162,13,162);
  poly('#6a3d56',22,147,68,147,71,161,15,161);
  for(let i=0;i<5;i++)r(22-i,149+i*2,46+i*2,1,'#b56662');
  path('#e3aa74',36,153,44,150,52,153,44,158,36,153);
  for(let i=0;i<9;i++){
   const a=51+i*5,b=164+i*3;
   oval(a+(i%2?4:-2),b,2,1,'#21163899');p(a,b,'#99edff35');
  }
  for(const x of [10,19,26]){
   const c=x===10?'#d85164':x===19?'#448db5':'#ca754f',dx=x-17;
   path('#deb478',x+dx,123,x+dx-2,118,x+dx-1,115,x+dx+3,115,x+dx+4,121,x,143);
   poly(ink,x-5+dx,126,x+dx+5,126,x+2,166,x-2,166);
   poly(c,x-4+dx,127,x+dx+4,127,x+2,165,x-1,165);
   line(x-2+dx,128,x,161,'#ffb8888c');
  }
  oval(17,188,26,8,'#191731a5');
  poly(ink,0,152,39,152,33,184,1,184);
  poly('#324777',1,155,37,155,31,182,2,182);
  r(0,152,38,4,'#688ca9');r(1,154,36,1,'#95ced8');
  for(let i=0;i<5;i++)line(4+i*7,158,6+i*6,180,'#22294f',2);
  // 靠墙的一台落地电扇。
  oval(455,201,24,5,'#191435a1');oval(455,199,16,4,ink);oval(455,198,13,2,'#576279');
  r(452,165,6,33,ink);r(454,170,2,28,'#9d7f8d');
  oval(455,166,19,19,ink);oval(455,165,17,17,'#334771');
  freePC(g,s);gameCabinet(g,s);
  glow(199,161,121,'#5a97ed22');glow(15,206,104,'#151d5580');glow(467,209,98,'#15103983');
  band(0,195,480,75,'#16163400','#18143372');
 }
 function standFan(g,t){
  const {r,p,line,poly,oval}=g;
  for(let j=0;j<3;j++){
   const a=j*2*PI/3+t*4.8;
   const vertex=(u,v)=>[455+round(cos(a)*u-sin(a)*v),165+round(sin(a)*u+cos(a)*v)];
   poly('#548ba3',...vertex(0,0),...vertex(9,-6),...vertex(14,-3),...vertex(13,4),...vertex(6,4));
  }
  for(let i=0;i<12;i++){
   const a=i*PI/6;line(455,165,455+round(17*cos(a)),165+round(17*sin(a)),'#202745');
  }
  for(let i=0;i<94;i++){
   const a=i*PI/47;p(455+round(16*cos(a)),165+round(16*sin(a)),'#71839a');
  }
  oval(455,165,5,5,ink);oval(455,165,4,4,'#927089');r(453,163,4,1,'#e89382');
 }
 function nearStation(g,s,x,y,n){
  const {r,p,poly,line,bevel,oval,glow,rand,digits}=g;
  // 由一排普通机的背面看出去，给中间留出通往柜台的走道。
  oval(x,y+7,20,5,'#15132db2');
  const user={2:'coat',4:'worker',7:'aunt',10:'student'}[n];
  if(user)child(g,s,x+2,y+12,user);
  poly(ink,x-17,y+5,x+17,y+5,x+20,y+17,x+20,270,x-20,270,x-20,y+17);
  poly('#6b4058',x-16,y+6,x+16,y+6,x+19,y+17,x-19,y+17);
  r(x-18,y+17,37,40,'#402442');r(x-17,y+18,35,2,'#a4515a');
  pad(g,x-11,y+6,22);mouse(g,x-14,y+8);
  bevel(x-15,y+12,31,19,'#987b8a','#bba9ac');
  r(x-12,y+11,25,2,'#78a7bb');
  poly('#af8e8b',x-14,y+14,x+14,y+14,x+10,y+21,x-10,y+21);
  for(let j=0;j<7;j++)r(x-10+j*3,y+15,1,4,'#63506d');
  bevel(x-10,y+20,21,17,'#765f74','#c59b8d');
  r(x-6,y+23,13,8,'#362642');digits(x-3,y+24,String(n).padStart(2,'0'),'#e5c1a0');
  r(x-5,y+33,9,2,'#2a223c');
  cable(g,x,y+34,x+16,y+30,4+rand(8));
  glow(x,y+5,20,n%3?'#47c4ec44':'#fa8f7540');
  if(n===1||n===9){
   r(x+11,y-1,8,15,ink);r(x+12,y+1,6,11,'#a25258');r(x+12,y+5,6,4,'#d3a178');r(x+14,y-3,3,4,'#677da3');
  }
 }
 function cafeFront(g,s){
  const {r,poly,band,glow}=g;
  for(let i=0;i<5;i++)nearStation(g,s,159-i*36,216+i*3,5-i);
  for(let i=0;i<6;i++)nearStation(g,s,292+i*34,216+i*2,6+i);
  // 两排机子之间的暗地反射雨棚上的灯。
  band(0,230,480,40,'#11112900','#140f3680','#0a0b24d4');
  glow(0,255,106,'#0e1031b2');glow(480,255,112,'#171235c7');
 }
 function makeCafe(s){
  const outside=surface(rainyStreet,s,207),inside=surface(cafefloor,s,811),front=surface(cafeFront,s,306);
  return (c,e)=>{
   if(e.layer==='front'){c.drawImage(front,0,0);return}
   const g=brush(c),t=e.t;
   c.drawImage(outside,0,0);rainfall(g,t);c.drawImage(inside,0,0);
   gameBlink(g,e);standFan(g,t);
   const {p,r,line,glow}=g;
   // 布棚水线与热瓶壶口的薄汽。
   for(let i=0;i<6;i++){
    const x=34+38*i,y=29+round((t*25+11*i)%15);
    r(x,y,1,3,'#a8e8ffbd');p(x,y+3,ice);
   }
   for(let i=0;i<8;i++){
    const x=round(149+sin(i*.7+t*2.6)),y=93-i;
    r(x,y,2,1,'#ffe6b479');
   }
   if(sin(t*2.1)>.12)glow(114,110,17,'#b7fcff2b');
   if(e.done.wbk)glow(116,110,8,'#ffe55a85');
   if(e.done.arc){
    const x=387+12*(Math.floor(t*1.9)%3);
    line(x-3,120,x+3,120,'#ffe591');glow(x,120,7,'#ffbf5a77');
   }
  };
 }
 scenes.arcade={layout:arcade,paint:renderer(arcade,arcadeState,makeCafe)};
})();
