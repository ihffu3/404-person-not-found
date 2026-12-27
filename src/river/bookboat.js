// 船舱与画册共用一段水路。远岸、近岸、窗框和水面各自移动。
(()=>{
 'use strict';
 const W=window.QCWorld;
 const {sin,cos,round,floor,max,min}=Math;
 const ink='#1c1838',violet='#352849',plum='#51314e',bark='#783957',tea='#a3554d',
  brass='#d9884f',rose='#f66c59',gold='#ffbf63',cream='#fff2b0',paper='#fff7d9',
  blue='#275281',jade='#177b79',mint='#82decc',rust='#9b3a38';
 const palettes=[
  ['#5a6daa','#f68785','#ffe596','#ba6266','#934864','#e6855a','#f7b75c'],
  ['#3a387f','#cc7798','#ffb880','#814a7b','#5a4170','#bb5471','#ffa76b'],
  ['#111843','#363d87','#9a72aa','#422c67','#302658','#453970','#ff935e']
 ];
 const skies=[],shores=[];
 function skyline(i){
  const a=W.paperCanvas(440,216);
  const g=W.ink(a.getContext('2d'),1309),{r,p,poly,oval,glow,grad,rand,pick}=g;
  const [top,middle,low,roof]=palettes[i];
  r(0,0,440,147,grad(0,142,top,middle,low));
  for(let j=0;j<165;j++){
   const x=rand(440),y=rand(94);
   if(i&&y<60){p(x,y,pick([cream,'#ffeecc96','#fff5d941']));if(j%16===0)r(x-1,y,3,1,'#ffeebb80')}
   else if(i<2)r(x,y+21,rand(13)+1,1,'#ffedc125')
  }
  for(let j=0;j<15;j++){
   const x=rand(448),y=rand(86)+12;
   for(let k=0;k<4;k++)r(x-17+rand(13),y-rand(5),24+rand(27),rand(2)+1,i===2?'#9770b026':'#ffeed057')
  }
  const x=[310,94,218][i],y=[61,102,38][i];
  glow(x,y,65,i===2?'#8996ff7d':'#ffdf88a5');
  oval(x,y,i===2?13:21,i===2?13:21,i===2?'#dcedff':'#ffefaa');
  if(i===2)oval(x-5,y-4,12,12,'#242766');
  else for(let j=0;j<4;j++)r(x-28+rand(20),y+6+j*3,35+rand(15),1,middle+'60');
  for(let j=0;j<14;j++){
   const x=j*42-30,y=62+rand(39);
   poly(roof+'70',x-58,136,x-15,y+9,x,y,x+19,y+14,x+27,y+8,x+66,138)
  }
  for(let j=0;j<47;j++){
   const x=j*10,y=85+rand(45),h=145-y;
   r(x,y,14,h,roof);r(x+1,y+1,2,h,'#ffc19560');r(x+2,y-4,5,4,roof);
   if(j%6===3)r(x+9,y-12,1,13,roof);
   for(let k=0;k<3;k++)for(let m=0;m<4;m++){
    r(x+3+k*4,y+5+7*m,2,3,pick([roof,'#fdbd8b9c',i===2?cream:'#77435c88']))
   }
  }
  return a
 }
 function bird(g,x,y,d=1,wing=0,col=paper){
  const {line,path,oval,r,p}=g;
  oval(x,y,8,3,col);line(x-3*d,y-2,x-10*d,y-4,col,2);
  if(wing){
   line(x,y,x-3*d,y+wing,col,3);line(x-3*d,y+wing,x-9*d,y+wing*1.32,col,2)
  }else{
   line(x-4*d,y+2,x-5*d,y+12,ink);line(x+2*d,y+2,x+2*d,y+11,ink)
  }
  path(col,x+5*d,y,x+8*d,y-6,x+6*d,y-10,x+10*d,y-11);
  path(col,x+4*d,y,x+7*d,y-6,x+5*d,y-10,x+9*d,y-11);
  oval(x+9*d,y-11,3,2,col);p(x+10*d,y-11,ink);line(x+12*d,y-11,x+18*d,y-10,gold)
 }
 function wires(g,x,y,a,b,drop,count=3,col=ink){
  for(let j=0;j<count;j++)for(let k=0;k<=a-x;k++){
   const t=k/(a-x);
   g.p(x+k,y+t*(b-y)+drop*t*(1-t)*4+j*3,col)
  }
 }
 function shed(g,x,y,w,h,c,lit){
  const {r,poly,line,rand,pick}=g;
  r(x,y,w,h,c);r(x,y,2,h,bark);r(x+w-4,y,4,h,plum);
  poly(ink,x-6,y+1,x+3,y-10,x+w-5,y-10,x+w+6,y+1);
  line(x-4,y-2,x+w+3,y-2,bark,2);line(x,y-10,x+w-4,y-10,brass);
  for(let j=0;j<floor((w-6)/13);j++){
   const u=x+4+13*j;
   r(u,y+6,10,h-10,ink);
   r(u+1,y+7,8,h-13,lit||pick([gold,cream,blue,jade,'#ffd58a']));
   r(u+4,y+7,1,h-11,plum);r(u,y+13,9,1,plum);
   if(rand(3)===1)r(u+6,y+8,3,h-12,'#e86a5277')
  }
 }
 function oak(g,x,y,s=1){
  const {r,oval,line,rand,pick}=g;
  r(x-3,y-43*s,6,45*s,violet);
  line(x,y-14*s,x-14*s,y-34*s,ink,3);line(x,y-24*s,x+16*s,y-45*s,plum,3);
  for(let j=0;j<38;j++){
   const u=x+(rand(39)-19)*s,v=y-(33+rand(23))*s;
   oval(u,v,round(s*(7+rand(8))),round(s*(5+rand(8))),pick([ink,'#173150','#244567','#294869','#2f676d']));
   r(u,v-5,6,1,'#ffd08b7a')
  }
 }
 function tower(g){
  const {r,p,line,poly,oval,glow}=g;
  for(let x of [72,313,369,426])oak(g,x,146,x===313?1.35:.82);
  shed(g,29,104,103,41,tea);shed(g,237,114,90,32,plum);
  for(let i=0;i<3;i++){
   let x=148+29*i;
   r(x,74,7,71,plum);r(x,78,2,66,brass);
   if(i<2)for(let y of [78,110]){
    line(x+3,y,x+27,y+28,bark,3);line(x+27,y,x+3,y+28,tea,2)
   }
  }
  poly(bark,141,69,222,69,207,87,157,87);r(143,36,75,38,rust);
  r(148,40,49,31,rose);r(150,40,13,31,'#ff9670');
  for(let j=0;j<6;j++)r(141,40+6*j,79,1,'#50234565');
  r(141,52,80,10,cream);r(199,52,21,10,brass);
  for(let i=0;i<5;i++)r(154+5*i,54,3,6,tea);
  poly(ink,136,38,181,21,226,38);poly('#783853',141,36,181,22,188,36);
  r(135,36,93,3,plum);r(140,35,57,1,cream);r(180,14,2,9,plum);p(180,14,cream);
  r(139,72,85,4,ink);r(139,72,85,1,gold);
  for(let j=0;j<16;j++)r(139+j*5,64,1,8,ink);
  r(139,64,85,1,ink);r(212,39,2,102,ink);r(221,39,2,102,ink);
  for(let j=0;j<19;j++)r(212,44+5*j,11,1,violet);
  for(let x of [80,284]){r(x,79,3,63,ink);r(x-5,79,13,3,plum)}
  wires(g,80,80,284,80,14,2);wires(g,284,80,461,55,28,2);
  for(let j=0;j<6;j++){
   const x=237+j*21,t=(x-80)/204,y=round(x<284?80+56*t*(1-t):80+(x-284)*.36);
   r(x,y,2,4,ink);r(x-1,y+4,4,4,gold);glow(x+1,y+6,10,'#ffb03bae')
  }
  r(98,133,48,12,ink);r(109,109,4,29,jade);r(134,109,4,26,jade);
  poly(cream,91,115,117,104,144,104,155,115);r(92,115,64,4,rose);
  for(let x of [102,123,145])r(x,115,5,4,cream)
 }
 function crane(g){
  const {r,line,poly,glow,path}=g;
  for(let i=0;i<3;i++)shed(g,37+146*i,112-i*3,104,36+i*3,i%2?bark:plum);
  for(let i=0;i<3;i++){
   const x=51+68*i,y=87-i*5;
   r(x,y,4,61,ink);r(x+1,y,1,57,cream);
   poly(i%2?tea:plum,x+4,y,x+35,y+28,x+4,y+28);
   line(x,y,x-22,y+44,ink);r(x-15,y+40,66,3,ink);
   poly(jade,x-13,y+43,x+47,y+43,x+39,y+51,x-1,y+51)
  }
  poly(violet,223,147,249,66,262,66,286,147,270,147,254,89,236,147);
  path(brass,222,146,247,65,261,65,287,147);
  r(238,104,36,4,bark);r(243,85,25,5,violet);
  line(235,78,138,36,ink,11);line(238,81,137,37,tea,8);
  for(let i=0;i<10;i++){
   let u=139+10*i,v=37+4.35*i;
   line(u,v,u+4,v+9,ink,2);line(u+4,v+9,u+10,v+4,ink)
  }
  path(ink,137,36,267,45,300,75,239,78,267,45);
  r(223,71,78,16,violet);r(232,64,34,12,tea);r(232,66,23,10,brass);r(233,66,14,6,'#3d6584');
  r(291,74,6,11,rust);r(266,43,2,15,plum);r(265,42,4,3,rose);glow(267,42,9,'#ff8250cc');
  for(let x of [139,143])line(x,39,x,85,plum);
  r(137,85,9,5,rust);path(ink,141,89,141,95,146,95,147,92);
  bird(g,196,49,-1);bird(g,237,51);bird(g,319,93,-1)
 }
 function bridge(g){
  const {r,line,poly,glow,oval}=g;
  for(let x=-17;x<450;x+=86){
   const y=82;
   r(x-10,y,25,66,violet);r(x-9,y+23,7,43,bark);r(x+3,y+18,6,51,plum);
   r(x-14,134,33,10,ink);r(x-12,130,28,5,plum);
   for(let j=0;j<87;j++){
    const t=2*j/86-1,h=round(23-20*Math.sqrt(max(0,1-t*t)));
    r(x+j,y,1,h+1,ink)
   }
   r(x-17,86,37,7,ink);r(x-13,92,31,3,bark);r(x-8,96,21,3,violet);
   r(x,97,5,6,gold);glow(x+3,99,15,'#ffb355ca')
  }
  r(0,76,448,11,ink);r(0,80,448,4,'#6f425e');r(0,79,448,1,brass);
  for(let i=1;i<450;i+=7)r(i,70,2,9,plum);r(0,70,448,2,ink);
  for(let i=0;i<7;i++){
   const x=i*72+9;
   line(x,68,x+32,40,plum,3);line(x+32,40,x+70,69,plum,3);
   r(x,39,3,38,ink);r(x,39,73,3,plum);r(x+36,42,2,30,violet);
   line(x,40,x+35,75,violet,2);line(x+35,75,x+70,40,violet,2)
  }
  for(let j=0;j<5;j++){
   const x=37+j*71;
   r(x,53,66,18,ink);r(x+3,50,61,4,ink);r(x,54,66,13,'#166270');
   r(x,65,66,2,cream);r(x+4,69,58,2,jade);r(x-6,65,6,3,plum);
   for(let k=0;k<7;k++){
    const a=x+3+k*8;
    r(a,56,6,7,k===3?brass:gold);
    if(k%3===1){oval(a+3,60,1,1,plum);r(a+1,61,4,2,plum)}
   }
   r(x+60,55,4,13,blue)
  }
  r(383,62,7,5,cream);glow(389,65,30,'#ffcd77ce');
  for(let i=6;i<450;i+=67){r(i,21,2,55,ink);r(i-5,23,13,2,ink)}
  for(let i=6;i<420;i+=67)wires(g,i,23,i+67,23,6,2,plum)
 }
 function lamp(g,x,y,col=rose){
  const {r,oval,glow}=g;
  r(x-3,y-9,7,3,ink);oval(x,y,6,7,col);r(x-4,y+6,9,2,ink);
  r(x-2,y+8,4,5,brass);r(x-3,y-5,2,10,gold);glow(x,y,16,col+'8c')
 }
 function bazaar(g){
  const {r,line,oval,poly,label,p,pick,rand}=g;
  for(let x of [52,179,312,410])oak(g,x,134,1.35);
  for(let i=0;i<6;i++){
   const x=i*76;
   r(x+2,71,69,73,plum);r(x+5,73,64,67,ink);r(x+9,84,56,44,brass);r(x+12,88,50,31,gold);
   for(let a=x+14;a<x+68;a+=16)r(a,88,4,29,bark);
   for(let k=0;k<8;k++){
    let xx=x+9*k+1,col=k%2?cream:[jade,rust,rose][i%3];
    poly(col,xx+2,68,xx+11,68,xx+9,85,xx,85);oval(xx+4,85,4,4,col)
   }
   r(x+16,53,44,16,plum);r(x+18,55,40,12,[rust,jade,violet][i%3]);
   label(['面','灯','茶','饼','糖','鞋'][i],x+38,61,10,cream);
   r(x+6,117,66,20,bark);r(x+9,119,62,13,tea);
   for(let j=0;j<5;j++)oval(x+15+j*12,114,5,4,pick([cream,rose,gold]));
   for(let j=0;j<3;j++){
    const u=x+17+22*j,h=rand(8),col=pick([jade,bark,plum,blue]);
    oval(u,h+108,5,6,ink);r(u-5,h+114,11,16,col);r(u-4,h+130,3,10,ink);r(u+2,h+130,3,10,ink)
   }
  }
  for(let i=0;i<=450;i+=145){
   r(i,12,3,130,ink);wires(g,i,13,i+145,13,19,1);
   for(let j=1;j<6;j++)lamp(g,i+j*24,18+76*j/6*(1-j/6),j%2?rose:gold)
  }
 }
 function screen(g){
  const {r,line,path,oval,poly,glow,rand,pick}=g;
  for(let x of [67,108,327,389])oak(g,x,143,x===389?1.35:1);
  for(let x of [139,305]){r(x,35,5,106,ink);r(x+2,37,1,73,tea)}
  r(133,41,182,85,ink);r(136,43,176,80,tea);r(138,44,171,79,'#f4ad55');
  glow(218,83,70,'#fffbc9');poly('#fffabe53',159,148,135,46,304,46,197,148);
  // 幕上的象伸鼻子去够雨点。
  const shadow='#652740';
  oval(198,93,22,15,shadow);oval(216,84,13,13,shadow);
  for(let x of [184,192,209,217])r(x,99,5,15,shadow);
  oval(206,85,8,9,tea);oval(219,81,2,2,cream);
  path(shadow,178,89,173,92,173,100);r(171,99,4,4,shadow);
  for(let x=224;x<=251;x++){
   const h=94+sin((x-225)*.157)*8;
   r(x,h-6,1,5,shadow)
  }
  poly(shadow,229,70,235,62,249,56,268,56,282,62,289,70);
  r(257,55,3,26,shadow);path(shadow,257,80,253,84,250,84,248,81);
  for(let i=0;i<56;i++){
   const x=rand(163)+140,y=rand(23)+46;
   if(x<226||y<56)line(x,y,x-2,y+3,shadow)
  }
  for(let i=0;i<33;i++){
   const x=99+i*8,y=118+rand(13);
   oval(x,y,5,5,ink);r(x-5,y+5,11,14,pick([plum,violet,blue,ink]))
  }
  for(let x of [123,321])lamp(g,x,91);
  for(let x=0;x<450;x+=8)r(x,135,4,10,ink);
  r(0,134,450,2,plum)
 }
 function fish(g,x,y,size,col,drift=0){
  const {r,line,poly,oval,p,glow}=g,w=round(24*size),h=round(13*size);
  poly(col,x+w-4,y,x+w+14*size,y-h*1.24+drift,x+w+12*size,y+h*1.24+drift);
  poly(col,x-3,y-h+2,x+12*size,y-h-8*size,x+17*size,y-1);
  oval(x,y,w,h,rust);oval(x,y,w-1,h-1,col);
  for(let j=0;j<4;j++)for(let k=0;k<4;k++){
   const u=x+round((j*6-5+2*(k%2))*size),v=y+round((k*5-7)*size);
   line(u,v,u+1,v+1,cream);p(u,v+2,brass)
  }
  oval(x-round(w*.6),y-1,max(2,round(4*size)),max(2,round(4*size)),cream);
  oval(x-round(w*.58),y-1,2,2,ink);
  r(x-w,y+1,5,1,plum);glow(x,y,w*1.8,col+'76')
 }
 function lanterns(g){
  const {r,line,poly,oval,glow,pick,rand}=g;
  for(let j=0;j<6;j++)shed(g,j*80,103,73,44,plum,brass);
  for(let x of [37,380,429])oak(g,x,142,1.7);
  for(let j=0;j<3;j++){
   const x=126+94*j,y=j===1?62:86;
   r(x-1,y,3,84,ink);
   for(let k=0;k<4;k++){r(x-5,y+32+k*6,11,3,k%2?gold:rose)}
   fish(g,x,y,j===1?1.65:1.05,[rose,gold,'#ee5864'][j]);
   r(x-12,130,20,12,jade);oval(x,129,6,6,ink);
   line(x,127,x+5,138,bark,2)
  }
  for(let j=0;j<38;j++){
   const x=45+rand(350),y=rand(84)+35;
   r(x,y,2,2,cream);glow(x,y,7,'#ffe487bc')
  }
 }
 const art=[tower,crane,bridge,bazaar,screen,lanterns];
 function shore(i){
  const base=W.paperCanvas(440,144),g=W.ink(base.getContext('2d'),428+i);
  art[i](g);g.r(0,138,440,6,ink);g.r(0,139,440,2,plum);
  for(let j=0;j<17;j++)g.r(j*28,141,18,2,tea);
  return base
 }
 function passage(c,i,t=2,drift=0){
  const n=floor(i/2),g=W.ink(c,412),{r,oval,p,path,poly,grad,glow,line,rand}=g;
  const u=round(29+drift*22),v=round(29+drift*9);
  const [,,,,deep,dusk,spark]=palettes[n];
  const sky=skies[n]||=skyline(n),town=shores[i]||=shore(i);
  c.save();c.imageSmoothingEnabled=false;
  c.drawImage(sky,-v,0);
  c.drawImage(town,-u,0);
  if(i===0||i===1){
   const x=100+sin(t*.16)*61;
   bird(g,x,35+sin(t*2)*2,1,cos(t*5)*11);bird(g,x-34,27+sin(t*2)*2,1,cos(t*5-2)*9)
  }
  if(i===2){
   const x=385-u;
   if(cos(t*2)>.6)glow(x,65,26,'#fffab5ee')
  }
  if(i===3)for(let j=0;j<4;j++){
   const x=111+j*76-u;
   for(let k=0;k<8;k++){
    r(x+sin(t*2+k*.4)*4,105-k*2,3+k*.4,2,'#ffedd1a8')
   }
  }
  if(i===4)glow(250-u,86,38+cos(t*3)*7,'#fff7ae69');
  if(i===5)for(let j=0;j<24;j++){
   const x=47+rand(296)+sin(t+j)*6,y=(132+rand(92)-t*(1+j%3))%130;
   p(x,y,cream);glow(x,y,5,'#ffdc968f')
  }
  r(0,144,384,72,grad(144,216,dusk,deep,ink));
  c.globalAlpha=.52;
  for(let k=0;k<72;k+=2){
   const dx=round(sin(k*1.38+t*1.8)*3+sin(k*.4-t)*(1+k/14));
   c.drawImage(town,u+dx,141-k,384,2,0,144+k,384,2)
  }
  c.globalAlpha=1;
  for(let j=0;j<120;j++){
   const x=rand(395)+sin(t+j)*7,y=145+rand(70);
   r(x,y,rand(9)+1,1,j%4?spark+'66':'#321d488d')
  }
  for(let k=1;k<30;k++){
   const x=[313,91,218][n]-v+(rand(30)-15)*(1+k/20)+sin(t*1.7+k)*4;
   r(x,146+2*k,rand(13)+1,1,n===2?'#ffbab573':'#ffeba8bb')
  }
  if(i===5||i===3)for(let k=0;k<16;k++){
   const x=(rand(392)+t*(.67+k*.03))%410-13,y=149+rand(52)+sin(t+k);
   poly(rose,x-5,y-2,x,y,x+6,y-2,x+4,y+2,x-3,y+2);
   r(x-1,y-3,3,3,cream);glow(x,y,7,'#ffbf6aad')
  }
  const x=263+sin(t*.12+i*1.9)*52-drift*28,y=162+sin(t*1.8);
  oval(x,y+4,51,3,'#17193478');
  poly(ink,x-53,y-7,x+57,y-7,x+43,y+4,x-36,y+4);
  r(x-49,y-5,101,2,brass);r(x-23,y-22,52,15,ink);
  for(let j=0;j<5;j++)r(x-19+j*9,y-20,7,11,j%2?gold:cream);
  poly(jade,x-31,y-21,x-24,y-26,x+32,y-26,x+38,y-21);
  r(x+26,y-35,2,11,plum);oval(x+27,y-35,2,2,cream);glow(x+27,y-35,14,'#ffb965bb');
  path(ink,x-31,y-7,x-36,y-18,x-40,y-12);oval(x-36,y-20,2,3,ink);
  for(let j=0;j<5;j++)line(x-49-j*6,y+2+j,x-42-j*6,y+2+j,'#faecba85');
  c.restore()
 }
 const names=['红水塔','吊臂上的鹭','桥上的末车','夜市开张','象和纸伞','鱼灯入水'];
 const volumes=['上','中','下'];
 const view=i=>{
  const v=W.paperCanvas(384,216);
  passage(v.getContext('2d'),i,4,0);
  return v
 };
 function books(s,covers=s.covers){
  const page=W.paperCanvas(384,216);
  const {c,r,p,line,oval,poly,label,rand,pick}=W.ink(page.getContext('2d'),728);
  r(0,0,384,216,plum);
  for(let j=0;j<9;j++){
   r(0,j*26,384,24,j%3?bark:'#6d344d');
   for(let i=0;i<14;i++)r(rand(382),j*26+rand(23),rand(58)+7,1,'#faac7450')
  }
  for(let j=0;j<3;j++){
   const i=covers[j],x=10+123*j,y=17+[1,3,0][j],tint=['#993d35','#16605e','#3b376f'][j];
   r(x+3,y+5,115,183,'#281733bd');r(x-1,y,115,184,ink);r(x+4,y+3,108,179,'#d59a62');
   for(let k=0;k<3;k++)r(x+6,y+177+2*k,105,1,cream);
   r(x,y,112,177,tint);r(x+1,y+1,110,175,cream);r(x+3,y+3,106,171,tint);
   r(x+6,y,1,176,'#33234c');r(x+7,y,1,176,brass);
   for(let k=0;k<5;k++)for(let l=0;l<2;l++)r(x,y+6+k*39+6*l,6,2,paper);
   r(x+12,y+26,93,117,'#f4d49d');
   if(i>=0){
    c.drawImage(view(i),[65,94,126,109,127,128][i],7,133,170,x+13,y+27,91,115);
    r(x+92,y+122,16,17,rust);label('渡',x+100,y+131,11,cream);
    label(names[i],x+59,y+158,12,paper)
   }else{
    for(let k=0;k<50;k++)r(x+13+rand(85),y+28+rand(111),rand(5)+1,1,'#ae694135');
    label('留给江岸',x+59,y+85,13,bark);
    label('第'+['一','二','三'][j]+'册',x+59,y+158,12,cream)
   }
   label('河里的门牌',x+47,y+15,12,paper);r(x+84,y+7,18,15,cream);label(volumes[j],x+93,y+15,11,tint)
  }
  return page
 }
 // 父亲在旧票背面画的同一扇船窗。只翻纸，不会改动玩家刚选好的三幅封面。
 const ease=x=>max(0,min(1,x))**2*(3-2*max(0,min(1,x)));
 const heads=[];
 function drawing(c,t){
  const g=W.ink(c,121),{r,p,path,poly,line,oval,glow,label,rand,pick}=g;
  const d='#493456',f='#915456',cloth='#317087',skin='#f9ad71',lit='#ffe4a4',grass='#628277';
  r(0,0,384,216,'#533248');r(14,10,358,201,'#351e36');
  r(10,6,362,200,'#e9b36e');r(11,7,359,197,'#ffe2ad');
  for(let k=0;k<20;k++){
   oval(10,10+10*k,2,3,'#533248');oval(371,10+k*10,2,3,'#533248');
   r(26,10+k*10,1,5,f);r(355,10+k*10,1,5,f)
  }
  r(34,13,310,182,'#984852');r(35,14,308,180,'#ffdc9a');
  // 舱窗和远处被太阳染红的水面。
  r(45,23,288,121,d);r(48,26,282,114,'#d27657');r(52,30,274,104,'#f79368');
  oval(103,79,30,30,'#ffe098');glow(103,80,68,'#fff3bba3');
  for(let j=0;j<27;j++)r(56+rand(214),36+rand(50),rand(24)+3,1,'#ffeaba90');
  for(let i=0;i<29;i++){
   const x=52+9*i,y=88+rand(16);
   r(x,y,11,115-y,pick([f,bark,tea]));r(x+3,y+4,3,4,gold)
  }
  r(52,112,274,23,'#b85048');
  for(let j=0;j<77;j++)r(53+rand(249),114+rand(19),rand(19)+1,1,pick([gold,cream,brass]));
  r(262,26,7,109,d);r(265,27,2,107,brass);r(40,141,301,6,tea);r(39,142,302,1,cream);
  // 木凳、前襟、书本与两只手。
  r(232,74,93,100,d);r(234,76,87,95,'#734462');r(235,78,85,2,'#cd7855');
  for(let j=0;j<6;j++)r(242+12*j,83,2,90,plum);
  poly(d,149,188,171,129,201,111,225,107,253,121,272,145,275,188);
  poly(cloth,153,188,174,131,201,114,220,109,251,125,269,146,271,188);
  poly('#599596',160,188,177,136,204,119,229,145,224,188);
  for(let x=177;x<253;x+=12)r(x,148,2,31,'#a5ddbb78');
  r(40,175,298,13,brass);r(40,175,298,3,d);
  poly(d,106,159,141,141,200,161,233,154,272,174,192,183,162,173,122,170);
  poly(paper,109,159,142,144,199,163,240,156,267,172,192,180,162,170,123,168);
  line(195,162,187,180,tea,2);
  for(let j=0;j<5;j++)line(139-j*3,149+j*3,172-j,161+j*2,brass);
  // 发梢、眼睛和脸庞沿后颈轻轻转动，伏到书上。
  const tilt=ease((t-1.1)/3.1),breathe=sin(t*3)*.68;
  const x=207-27*tilt,y=105+32*tilt+breathe;
  const pose=t>=2?2:t<.55||t>.76?0:1;
  if(!heads[pose]){
   const a=heads[pose]=W.paperCanvas(108,104),fc=a.getContext('2d');
   const {r,oval,poly,path,line}=W.ink(fc,7);
   fc.translate(51,58);
  poly(d,-18,24,-15,-10,14,-8,19,20,9,29);
  poly(skin,-15,22,-12,-12,11,-6,15,18,7,26);
  oval(-6,-9,34,37,d);
  oval(-12,-6,29,30,skin);
  poly(skin,-39,-15,-47,0,-39,3,-35,15,-30,20,-15,19,8,3,7,-20);
  line(-44,-3,-39,-15,lit,2);path(d,-39,-15,-47,0,-40,3,-37,13,-32,19,-20,20);
  poly(d,-45,-27,-30,-44,-15,-51,-23,-53,6,-50,15,-55,15,-48,28,-46,25,-40,35,-35,36,-27,40,-19,36,-6,38,4,31,2,27,15,16,7,4,10,-1,-10,-6,-12,-9,-22,-19,-12,-18,-23,-28,-13,-29,-20,-37,-14,-38,-22,-45,-19);
  path('#ee8854',-40,-27,-31,-40,-17,-46);path('#91616a',-30,-35,-20,-41,-9,-42);
  for(let i=0;i<4;i++)line(15+i*4,-19,16+i*4,-9,'#68445a');
  oval(4,-4,8,10,d);oval(3,-4,7,8,skin);path(f,1,-4,3,-7,5,-6,5,-3,1,-2);
  path(d,-37,-9,-31,-11,-26,-10);
  if(pose===0){
   oval(-32,-4,3,5,d);r(-34,-7,2,2,paper)
  }else{path(d,-37,-4,-33,-2,-29,-2,-26,-4);r(-34,-2,5,2,d)}
  r(-30,4,7,2,'#de7758');path(d,-38,10,-35,11,-32,10);
  if(pose!==2)line(-41,-16,-37,-20,'#ffe79c',2);
  }
  c.save();c.translate(round(x),round(y));c.rotate(-.63*tilt);
  c.drawImage(heads[pose],-51,-58);
  c.restore();
  poly(d,192,159,231,131,248,143,225,169,187,171);
  poly(cloth,193,162,231,134,245,144,224,166,188,169);
  oval(171,165,22,7,d);oval(170,164,21,6,skin);r(182,160,20,8,skin);
  line(151,165,164,165,f);line(155,168,166,167,f);
  // 最后一页才看清，是画外有人放下书去挡光。
  const shade=ease((t-3.8)/2.35);
  if(shade){
   c.save();c.beginPath();c.rect(35,14,308,180);c.clip();
   c.translate(round((shade-1)*133)-15,round((1-shade)*69)+7);
   poly(d,38,141,92,99,124,38,137,32,145,46,139,88,116,105,96,133,50,169,38,169);
   poly(skin,39,143,93,101,116,58,132,49,139,78,132,92,114,106,90,135,46,166,39,166);
   for(let j=0;j<4;j++){
    const u=112+j*8,v=[43,34,30,35][j];
    oval(u+5,v,5,6,d);r(u,v,11,35,d);oval(u+5,v,4,5,skin);r(u+1,v,9,36,skin);
    line(u+3,v-2,u+3,v+12,lit);
    r(u+2,v+14,4,1,brass)
   }
   poly(skin,107,71,128,60,145,64,140,81,125,94,106,102);
   poly(d,129,76,148,64,155,64,159,69,141,90,128,95);
   poly(skin,124,77,149,66,154,66,156,69,140,88,126,95,114,85);
   path(brass,117,74,123,72,129,75);
   poly(d,37,136,65,118,88,145,54,178,37,177);
   poly(grass,39,137,65,121,85,145,53,175,39,175);
   line(64,123,82,145,paper,3);
   c.restore()
  }
  for(let i=0;i<680;i++)r(13+rand(354),9+rand(192),rand(2)+1,1,pick(['#52203416','#ffe7a830']));
  c.save();c.translate(360,138);c.rotate(-Math.PI/2);label('芦桥 · 半小时',0,0,10,bark,'left');c.restore()
 }
 W.boatArt={passage,drawing,view,books,names,volumes};
})();
