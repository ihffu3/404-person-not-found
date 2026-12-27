'use strict';
// 潮湿的老候船室。从后窗望出去，用的是玩家此前核实过的同一段江面。
(()=>{
 const W=window.QCWorld;
 const edge='#271c3b',wine='#54314d',wood='#ad5b4d',sun='#ffca82',paper='#fff0bf',teal='#24626c';
 const layout={
  spawn:[243,211],walk:[20,163,459,247],
  blocks:[[25,172,114,208],[146,156,207,184],[333,156,432,191],[362,212,454,243],[229,156,253,183]],
  spots:{exit:[36,103],stack:[169,151],lens:[244,122],clock:[309,63],steward:[365,121],book:[410,170],parcel:[310,137]},
  approach:{exit:[22,166],stack:[184,195],lens:[247,190],clock:[296,176],steward:[356,198],book:[407,200],parcel:[316,171]}
 };
 const fixed={},glass=[108,44,226,69];
 function radiator(g,x,y,w){
  const {r,p,line,panel,rand}=g;
  panel(x,y,w,19,'#6d4453','#df9376',wine);
  for(let u=x+5;u<x+w-2;u+=4){
   r(u,y+3,2,13,'#47334b');r(u+1,y+3,1,12,'#935759');p(u+1,y+4,sun);
   if(rand(2))line(u,y+17,u+1,y+19,'#52334e')
  }
 }
 function chair(g,x,y,count=1,facing=false){
  const {r,line,panel,oval}=g;
  const w=count*28;
  oval(x+w/2,y+6,Math.round(w/2)+4,5,'#28203788');
  for(let i=0;i<=count;i++){
   const t=x+i*28;
   r(t,y-12,3,20,edge);r(t+1,y-11,1,18,'#ae7990');r(t-1,y+7,6,2,edge);
   r(t+2,y+7,2,1,sun)
  }
  for(let i=0;i<count;i++){
   const t=x+i*28;
   panel(t+1,y-9,29,9,'#b45348','#ffb66e','#732e45');
   for(let j=0;j<3;j++){
    const h=y-24+j*6+(facing?10:0);
    panel(t,h,29,7,facing?'#764057':'#bf6451',facing?'#c86f54':'#ffc47d',wine);
    line(t+5,h+2,t+11,h+2,'#ffe39172');r(t+24,h+3,2,1,edge)
   }
  }
  r(x,y-3,w,2,'#321e3a');
  for(const u of [x,x+w-2]){
   r(u,y-17,4,9,edge);r(u-1,y-17,6,2,'#c89577');r(u+1,y-15,1,5,sun)
  }
 }
 function flower(g,x,y,seed){
  const {r,panel,line,rand,pick,oval}=g;
  oval(x,y,13,2,'#261e3990');
  for(let i=0;i<seed;i++){
   const a=x-13+rand(27),b=y-14-rand(19);
   line(x,y-7,a,b,'#373957',2);oval(a,b,3+rand(3),2+rand(3),pick(['#38525d','#44827b','#567970','#6c816a']));
   r(a-2,b-2,4,1,'#b5bc79')
  }
  panel(x-8,y-11,17,12,'#835057','#ffc679','#562d44');
  panel(x-10,y-12,21,5,'#bd6f59','#ffd792','#643449')
 }
 function walls(){
  const pic=W.paperCanvas(),g=W.ink(pic.getContext('2d'));
  const {r,p,line,path,poly,oval,glow,panel,label,rand,pick,grad}=g;
  r(0,0,480,270,grad(0,255,'#241d40','#c37668','#493c5f'));
  for(let x=0;x<480;x+=6){
   r(x,24,2,125,'#341f4066');r(x+2,24,1,125,'#ffbf766f')
  }
  r(0,118,480,41,'#325265');
  for(let y=120;y<153;y+=11)for(let x=-8;x<480;x+=17){
   const u=x+((y/11|0)%2)*8;
   r(u,y,16,10,pick(['#517780','#6f8184','#536579','#6b7d88']));
   line(u,y,u+15,y,'#d0c6a0');line(u,y+1,u,y+9,'#9999a1');p(u+2+rand(10),y+rand(10),'#e6bf9799')
  }
  r(0,151,480,11,edge);r(0,152,480,4,wine);r(0,151,480,1,'#df8974');
  r(0,160,480,110,grad(160,110,'#64465a','#91626e','#44395c'));
  for(let y=160;y<270;y+=17){
   r(0,y,480,1,'#392943');r(0,y+1,480,1,'#edbd8c85');
  }
  for(let x=-420;x<420;x+=30){
   const x1=240+x,x2=240+x*1.45;
   line(x1,161,x2,270,'#422e4b');line(x1+1,161,x2+1,270,'#ffc1837b')
  }
  for(let i=0;i<400;i++){
   const x=rand(480),y=162+rand(109);
   r(x,y,1+rand(7),1,pick(['#44274780','#ffbf7260','#ffe9ad54','#ae495236']))
  }
  for(let i=0;i<4;i++){
   const x=111+i*55;
   poly(i===2?'#ffc5786e':'#ffb77c46',x,160,x+50,160,x+78+i*7,270,x+12+i*7,270);
   line(x+2,162,x+21+i*7,268,'#ffca7e59');
   for(let j=0;j<26;j++)r(x+8+rand(51),166+rand(91),1+rand(9),1,'#ffe39c6e')
  }
  for(const y of [173,187,197,221,239])r(96,y,263,3,'#472e5461');
  panel(98,40,244,83,'#865062','#ffc783',wine);
  r(106,43,230,72,edge);
  panel(94,113,258,7,wood,sun,wine);
  r(93,120,257,4,'#35203c8f');
  radiator(g,113,128,67);radiator(g,259,128,70);
  // 老油漆门，内侧两张学生票和一只半撕的福字
  panel(10,49,65,106,'#343554','#bd7570','#312448');
  for(let i=0;i<2;i++){
   const x=15+i*28;
   panel(x,53,28,100,'#566b76','#d99c79','#362442');
   panel(x+4,58,20,55,'#472947','#8e646a','#b89380');
   for(let j=0;j<3;j++){r(x+5,61+j*17,18,14,'#c48678');r(x+6,62+j*17,16,12,grad(58,55,'#b9777e','#ffcc80'))}
   r(x+4,120,20,25,'#384761');r(x+5,122,18,22,'#425d6b');r(x+3,118,21,2,'#d89e77');
   r(x+7,126,1,12,'#e6976b69');r(x+14,120,2,23,'#2415315e')
  }
  r(34,103,11,2,edge);r(36,103,7,1,sun);
  panel(12,32,62,16,'#24545a','#d5df9b','#0d304d');label('← 面 馆',43,40,9,paper);
  panel(32,81,26,14,'#eea757','#ffe79d',wine);label('推',45,88,8,edge);
  line(32,81,44,73,edge);line(44,73,57,81,edge);
  // 出票处
  panel(345,39,129,121,'#5a394d','#d78c6b','#2c2343');
  r(349,42,117,110,grad(40,94,'#62384f','#f09864','#8a4e56'));
  r(350,71,117,3,edge);r(350,74,117,1,sun);
  for(let x=355;x<456;x+=14){
   panel(x,51+rand(7),11,15,'#f2c180','#fff8b3','#af645b');
   for(let i=0;i<3;i++)r(x+3,61+i*3,5,1,'#a35451')
  }
  r(352,76,112,48,'#442840');
  panel(395,80,66,38,teal,'#edb16d','#0f263b');
  label('末班　19:30',428,89,9,paper);r(399,96,57,1,'#d5b076');
  for(let j=0;j<4;j++){
   r(400,100+j*4,16+rand(16),1,'#89a487');r(443,100+j*4,10,1,'#8cc1b4')
  }
  r(357,77,35,46,grad(77,44,'#ed8853','#833a42'));
  glow(365,88,40,'#ffdb6973');
  for(let x=347;x<480;x+=16){r(x,122,16,37,wood);r(x,124,2,35,wine);r(x+2,124,1,35,'#e69b6e')}
  panel(338,116,140,9,'#a04c48',sun,wine);
  panel(341,28,124,19,'#1d555f','#e9b773','#153044');
  label('东 窗   ·   售 票',403,37,11,paper);
  for(let x of [344,462])for(let y of [31,43])p(x,y,sun);
  for(const x of [81,333,467]){
   panel(x,0,14,155,'#743e54','#ce8666','#40283f');r(x+4,27,2,125,'#c77a6d');r(x+7,29,3,119,'#41243c');
   for(const y of [32,46,104,138,149])panel(x-3,y,20,7,'#6f4557','#df9469','#35253f')
  }
  for(let i=0;i<5;i++){
   const x=75+rand(340),y=202+rand(49);
   line(x-1,y+2,x+6,y+3,'#342340');poly('#f4d391',x-3,y+2,x-1,y-1,x+5,y,x+4,y+3);r(x+2,y,2,2,'#bc4a49')
  }
  // 横梁与告示牌
  r(0,0,480,30,grad(0,30,'#191830','#50304d'));
  for(let x=0;x<525;x+=31){
   line(x-20,0,x+18,29,'#150f26',4);line(x-16,0,x+18,27,'#73445a')
  }
  panel(-1,19,482,9,wine,wood,'#151430');r(0,28,480,3,'#21153298');
  for(let x=2;x<480;x+=18){r(x,22,2,2,'#20192e');p(x,22,'#c18070')}
  path('#2a203b',84,0,113,19,136,29,190,34,224,30,232,4);
  for(const x of [136,269])r(x,23,3,15,edge);
  panel(127,31,151,24,'#274c65','#ffd493','#173647');
  panel(130,34,145,18,'#2b596f','#5f9390','#214157');
  label('北 栈   ◆   候 船 室',202,43,12,paper);
  for(const x of [10,104,287,461]){
   r(x,3,2,29,edge);r(x+2,3,1,28,'#b06e62');
   r(x-7,30,17,3,edge);oval(x+1,34,9,3,'#d67857');r(x-7,34,17,1,sun);
   oval(x+1,36,4,2,'#fff5c2');glow(x+1,39,30,'#ffcc6981')
  }
  // 电子章复印纸、墙扇，窗下长凳
  panel(62,65,32,44,'#d8ac82',paper,'#86515e');r(65,69,26,5,'#b23e46');
  for(let j=0;j<8;j++)r(66,78+j*3,10+rand(15),1,'#725165');
  r(74,63,7,4,'#f1d790');path('#fff6ca',89,107,93,102,93,106,89,107);
  chair(g,29,196,3);flower(g,96,159,20);
  oval(164,177,34,6,'#2f1e3980');
  return pic
 }
 function table(g){
  const {r,p,line,panel,label,poly,oval}=g;
  for(let x of [338,423]){panel(x,158,9,34,'#834b57','#d68d69','#362140')}
  oval(392,190,55,5,'#29143174');panel(338,162,94,22,wood,sun,wine);
  for(let i=0;i<4;i++){r(344,166+i*4,82,1,'#5a3045');r(345,167+i*4,80,1,'#db7a58')}
  poly(edge,340,140,425,140,437,163,330,163);
  poly('#c16d53',341,141,424,141,435,161,332,161);
  panel(329,161,110,7,wood,sun,wine);
  line(339,146,423,146,'#ffbf7b');r(345,143,67,1,'#9d5248');
  panel(343,141,23,13,'#45566b','#719299','#202138');r(345,143,18,2,'#8bad9c');
  for(let i=0;i<3;i++)panel(346+i*5,147,6,5,'#e6bb8d','#ffea9e',wine);
  panel(357,134,10,12,'#a53543',sun,wine);panel(359,128,6,9,'#81234a','#ff9a64','#55223b');
  poly(wine,378,144,398,144,401,158,374,158);poly(paper,379,145,397,145,400,157,375,157);
  r(385,147,9,1,'#972c40');for(let j=0;j<3;j++)r(379,150+j*2,16,1,'#d7ac7d');
  panel(402,137,24,22,'#1e5c63','#c49c6d','#23415c');r(404,139,3,17,'#132e48');
  r(410,139,10,17,'#edcf97');label('借',415,147,8,wine);
  line(371,144,368,158,'#efbc5a',2);p(368,160,edge)
 }
 function lens(g){
  const {r,line,panel,label}=g;
  for(let x of [226,241,257]){
   line(242,133,x,178,edge,3);line(242,134,x,178,'#be7a6e');r(x-1,178,5,2,edge)
  }
  panel(227,111,31,20,'#483953','#8e839a','#141329');
  panel(231,108,16,6,'#544555','#b06965','#2f2344');
  panel(254,113,10,13,'#55455c','#d49773','#352841');r(261,112,3,15,edge);
  panel(224,118,6,5,'#29253e','#996462','#15162c');
  panel(236,130,14,6,'#684554','#bc7c66','#2d223f');
  r(231,114,4,2,'#ec605a');r(238,117,12,10,'#edc289');label('乙',244,122,8,edge)
 }
 function stack(g){
  const {r,line,panel}=g;
  for(const x of [145,190]){
   for(const s of [-1,1]){
    const l=x+s*9;
    line(x,161,l,175,edge,4);line(x+1,161,l+1,175,'#c34945',2);r(l+1,171,3,3,paper)
   }
   for(let i=0;i<4;i++){
    const y=157-i*6;
    panel(x-14,y,32,7,'#db3b43','#ffa264','#8e243e');
    r(x-11,y+1,9,1,'#ffe3aa');r(x+10,y+2,3,2,'#fd8854')
   }
  }
 }
 // 队伍沿着暖气片，从面馆门边排到领章处。两摞凳、摄影机和纸箱都在前面。
 const lineUp=[
  [57,164,'vendor'],[76,161,'aunt'],[110,162,'student'],[127,163,'kid'],
  [145,161,'coat'],[166,162,'worker'],[188,160,'student'],[212,163,'aunt'],
  [269,161,'kid'],[285,163,'coat'],[327,163,'student']
 ];
 function queue(g,e,t){
  const {c,r,p,line,panel,label}=g;
  r(323,115,3,43,edge);r(324,115,1,43,sun);
  panel(304,104,33,18,'#913749','#ffcd7f',wine);label('领章',320,113,11,paper);
  for(const [x,y,look] of lineUp){
   const wait=t+x*.31;
   W.actor(c,x,y,{phase:e.phase,still:e.still,t:wait,look,dir:look==='coat'?'left':'right'});
   // 孩子踮着脚举票，前排学生把集章册摊在手上。
   if(look==='kid'||x===327){
    const high=look==='kid',ty=y-(high?20:13)-Math.round(Math.sin(wait*1.5));
    line(x+2,y-11,x+8,ty,edge,3);line(x+3,y-11,x+9,ty,'#f5af80');
    r(x+6,ty-4,high?7:10,5,edge);r(x+7,ty-3,high?5:8,3,paper);
    r(x+8,ty-2,2,1,'#bd3e40');p(x+10,ty-2,wood);
    if(!high)r(x+11,ty-3,1,3,'#d29470')
   }
  }
 }
 function foreground(){
  const img=W.paperCanvas(),g=W.ink(img.getContext('2d'));
  const {r,line,oval,panel,rand,pick}=g;
  chair(g,362,229,3,true);flower(g,464,236,22);
  r(0,252,480,18,'#211a38');r(0,252,480,1,'#f3aa76');
  for(let x=-20;x<480;x+=23)panel(x,254,23,18,'#433350','#744c63','#35243b');
  for(const x of [32,92,328,463]){r(x,229,5,33,edge);r(x+1,229,1,29,'#996176')}
  for(const x of [-8,321]){
   r(x,231,170,6,edge);r(x,232,170,1,'#b97872');r(x+1,233,169,2,'#5c4664')
  }
  for(let i=0;i<56;i++){
   const x=rand(58),y=219+rand(59),u=rand(2)?x:479-x;
   line(u,y,u+2,269,edge);oval(u,y,rand(7)+2,rand(5)+2,pick(['#18182e','#292643','#3a3952','#293448','#3e3c58']));r(u-2,y-3,4,1,'#997189')
  }
  return img
 }
 function paint(c,e){
  if(e.layer==='front'){c.drawImage(fixed.front||=foreground(),0,0);return}
  const g=W.ink(c,61),{r,oval,windowBox,glow,p,line,poly,panel,label,rand}=g;
  const t=e.still?2:e.t,after=e.done.stl||e.flags.noodleAfter;
  c.drawImage(fixed.wall||=walls(),0,0);
  windowBox(...glass,()=>{
   c.save();c.translate(0,-24);
   W.pierPaint(c,{...e,people:false,phase:'dusk',year:2008,level:2,boat:after?.6:0});c.restore();
   for(let x of [114,145,199,262,320]){
    poly('#fff0bc30',x,44,x+10,44,x-25,114,x-32,114);
    line(x+12,44,x-21,114,'#fff3d35c')
   }
   r(108,44,226,4,'#4a2b42ac');r(108,48,226,6,'#30183567');
   for(let x of [109,164,220,276,330]){
    panel(x,44,5,71,'#603346','#c67960','#3d233a');r(x+1,57,1,55,'#f39d71')
   }
   r(107,64,229,3,edge);r(107,66,229,1,'#efae73');
   r(113,109,224,3,'#462237');r(113,109,221,1,sun);
   panel(127,43,151,12,'#2b596f','#5f9390','#214157');
   label('北 栈   ◆   候 船 室',202,43,12,paper)
  });
  panel(130,34,145,18,'#2b596f','#5f9390','#214157');label('北 栈   ◆   候 船 室',202,43,12,paper);
  r(128,52,149,2,edge);r(128,54,149,1,wood);
  for(let j=0;j<3;j++){
   const w=[17,15,13][j];oval(309,63,w,w,[edge,'#bb765e',paper][j])
  }
  for(let i=0;i<12;i++)p(309+11*Math.sin(i*Math.PI/6),63+11*Math.cos(i*Math.PI/6),wine);
  line(309,63,303,68,edge,2);line(309,63,after?300:317,after?59:56,edge);
  p(309,63,'#ac363e');
  glow(288,87,77,'#fc9b4a76');
  // 她站在内间。售票窗只露到台面，木裙板挡住双腿和脚边的影子。
  windowBox(357,77,35,39,()=>W.actor(c,375,123,{...e,look:'worker',walking:false,dir:'down'}));
  panel(338,116,140,9,'#a04c48',sun,wine);
  r(362,115,8,3,wine);r(362,114,7,3,paper);r(363,115,3,1,'#cf5344');
  if(!after){queue(g,e,t);stack(g)}
  else{
   for(const x of [147,189])for(const y of [163,175])oval(x,y,4,1,'#fde3b689');
   if(e.done.stl)W.actor(c,148,170,{...e,look:'aunt',walking:false,dir:'right'})
  }
  lens(g);table(g);
  panel(294,128,32,28,'#a96e55','#f6c77a',wine);
  r(300,131,18,13,paper);r(301,133,13,1,wood);r(303,136,9,1,wood);r(314,139,2,3,'#c33b48');
  r(307,129,2,26,'#f4ba68');r(294,147,31,1,wine);r(295,148,30,1,sun);
  if(e.level>=4)for(let i=0;i<4;i++)r(299+5*i,151,2,2,i===Math.floor(t*3)%4?'#f9dd71':'#63494a');
  for(let i=0;i<46;i++){
   const x=115+rand(207),y=54+(rand(172)+t*(3+i%5))%166;
   p(x+Math.sin(t*.7+i)*4,y,i%3===0?'#fff4baae':'#ffcb8170')
  }
 }
 (W.scenery||={}).hall={layout,paint}
})();
