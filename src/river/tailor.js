// 北门改衣铺。窗外是工厂的晾衣绳，桌上放着两个同学没读完的书。
(()=>{
 'use strict';
 const W=window.QCWorld,M=Q.weaving,G=W.warp;
 const {prop,main,button:b,slip,row,road}=W;
 const ink='#1a1833',navy='#262043',grape='#3e2c52',plum='#67384c',tea='#8c4945',
  oak='#b76344',clay='#d37748',rim='#ffa954',sand='#ffce79',gold='#ffe59b',cream='#fff0c3',
  ivory='#fff6dc',salmon='#f57156',wine='#9c3744',red='#d64343',peach='#ffac7c',
  dark='#133846',deep='#195561',sea='#238283',jade='#5fb3a0',frost='#c6edc2',lake='#386791';
 const layout={
  spawn:[224,233],walk:[17,177,463,253],
  blocks:[[17,177,82,198],[86,177,201,211],[205,177,307,195],[313,177,394,207]],
  spots:{wve:[139,127],lamp:[42,46],box:[43,152],owner:[266,114],book:[353,158],sign:[291,31],exit:[441,120]},
  approach:{wve:[140,222],lamp:[67,213],box:[41,211],owner:[245,206],book:[355,219],sign:[300,201],exit:[438,193]},
  zones:{wve:[82,74,196,184],lamp:[22,25,72,53],box:[9,125,72,165],owner:[213,77,272,162],
   book:[325,133,385,166],sign:[289,22,386,41],exit:[400,30,473,169]}
 };
 function spool(g,x,y,col,hi){
  const {r,p}=g;
  r(x-1,y-1,11,13,ink);r(x,y,9,11,tea);r(x,y,8,1,gold);
  r(x+1,y+2,7,7,col);r(x+2,y+2,2,7,hi);
  for(let i=0;i<3;i++)r(x+1,y+3+i*2,7,1,ink+'56');
  r(x,y+9,9,1,rim);p(x+3,y,cream)
 }
 function jacket(g,x,y,c1,c2,c3){
  const {r,poly,oval,path,p}=g;
  path(ink,x-1,y-3,x-1,y-5,x+2,y-5,x+2,y-3,x,y-1,x,y+2,x-14,y+11,x+13,y+11,x,y+2);
  poly(c1,x-13,y+9,x-5,y+5,x,y+11,x+5,y+5,x+14,y+9,x+19,y+39,x+13,y+42,x+10,y+32,x+12,y+55,x-11,y+55,x-10,y+32,x-12,y+42,x-18,y+39);
  poly(c2,x-11,y+9,x-5,y+6,x+1,y+12,x+5,y+7,x+10,y+10,x+9,y+49,x-9,y+49);
  r(x-7,y+25,3,27,c1);r(x+5,y+18,2,34,c1);r(x-9,y+48,17,2,c3);
  path(c3,x-6,y+7,x-4,y+14,x,y+11,x+4,y+14,x+6,y+7);
  for(let j=0;j<5;j++)r(x,y+16+j*6,2,2,c3)
 }
 function room(g,phase){
  const {r,p,oval,line,poly,glow,grad,panel,rand,pick,label}=g;
  r(0,0,480,270,grad(0,190,navy,tea,plum,grape));
  // 木地板上的斜光
  r(0,165,480,105,grad(165,105,grape,tea,plum,navy));
  for(let i=0;i<8;i++){
   const y=167+10*i+.65*i*i;
   r(0,y,480,2,navy);r(0,y+2,480,1,oak);
   for(let j=0;j<8;j++)r((j*78+(i%2)*34)-25,y+1,2,11+i,grape)
  }
  for(let i=0;i<183;i++)r(rand(480),169+rand(98),3+rand(20),1,pick(['#ffc57440','#3423428f']));
  poly('#fcb36345',95,166,209,166,342,270,148,270);
  line(170,172,271,269,plum+'8d',4);
  panel(0,144,405,23,plum,oak,ink);
  // 临街的天井与晾衣绳。
  panel(72,12,207,112,oak,rim,navy);
  r(79,18,194,96,grad(18,96,'#b46384','#f58a65',sand,cream));
  oval(192,57,18,18,gold);oval(192,57,16,16,cream);
  for(let i=0;i<10;i++){
   const x=83+rand(142),y=22+rand(38);r(x,y,15+rand(22),2,'#fff6c68a')
  }
  W.hourSky?.(g.c,'tailor',phase);
  for(let i=0;i<11;i++){
   const x=78+i*18,y=71+rand(22);
   r(x,y,18,26,pick([plum,tea,'#885773']));r(x,y-2,19,3,grape);
   if(i%3===0){r(x+7,y-12,5,11,grape);r(x+6,y-14,7,3,plum)}
   for(let j=0;j<3;j++)r(x+2+j*5,y+5,3,7,pick([sand,grape,deep]))
  }
  for(let j=0;j<4;j++)for(let i=0;i<10;i++)oval(85+i*20,101+j*4,8+rand(6),6+rand(6),pick([deep,dark,sea,grape]));
  r(77,111,206,7,navy);
  for(let x=79;x<269;x++){
   const y=47-10*((x-174)/95)**2;p(x,y,plum)
  }
  for(const [x,y,c] of [[104,42,red],[129,45,cream],[151,46,sea],[221,44,wine],[243,41,cream]]){
   poly(c,x,y,x+17,y,x+11,y+23,x-7,y+25);
   r(x+2,y-2,2,6,oak);r(x+14,y-2,2,6,tea);r(x-2,y+20,11,2,plum+'66')
  }
  r(79,66,195,5,tea);r(79,66,195,1,sand);
  for(const x of [82,162,223,266])panel(x,17,6,96,oak,rim,plum);
  r(69,110,211,5,rim);r(69,115,211,8,tea);
  glow(191,62,87,'#fff3a781');
  // 线轴格、待取的衣裳和配线卡。
  panel(0,38,78,127,tea,oak,ink);
  const hues=[[jade,frost],[wine,salmon],[clay,gold],[lake,'#75bdcf'],[grape,'#dc8eb2'],[oak,sand]];
  for(let j=0;j<5;j++){
   const y=45+j*20;r(4,y,70,18,navy);
   for(let k=0;k<5;k++)spool(g,8+k*13,y+5,...pick(hues));
   r(6,y+18,69,2,oak)
  }
  panel(276,16,124,119,oak,rim,ink);r(282,38,112,94,navy);
  panel(289,22,97,19,deep,jade,ink);label('北门改衣铺',337,31,14,cream);
  r(281,51,116,5,tea);r(281,51,116,1,rim);
  jacket(g,300,57,grape,lake,frost);jacket(g,329,57,tea,rim,cream);
  jacket(g,350,57,plum,red,peach);jacket(g,373,57,deep,sea,frost);
  for(let j=0;j<9;j++)panel(284+j*12,116,10,14,pick([gold,peach,cream]),ivory,oak);
  // 后门挂布帘
  r(400,22,81,151,ink);r(408,30,66,140,grad(30,140,navy,grape,tea,rim));
  for(let i=0;i<3;i++){
   r(413,121+i*19,56,4,plum);r(413,121+i*19,56,1,rim)
  }
  for(let j=0;j<2;j++){
   const x=408+34*j;
   r(x,30,32,81,deep);r(x+3,30,6,81,sea);r(x+16,30,2,81,jade);r(x,103,32,3,frost);
   label(j?'厂':'回',x+16,72,19,cream)
  }
  r(396,166,84,11,ink);r(398,166,82,3,oak);
  for(let j=0;j<2;j++)panel(399+j*72,14,9,160,tea,oak,ink);
  r(0,0,480,10,ink);r(0,8,480,3,oak);r(0,11,480,3,plum);
 }
 function desk(g,x,y,w,h){
  const {r,panel,oval,poly}=g;
  oval(x+w/2,y+h,Math.floor(w*.56),8,'#201835ae');
  for(const a of [x+5,x+w-16])panel(a,y+5,11,h,tea,oak,ink);
  panel(x,y,w,18,tea,rim,ink);r(x+2,y+3,w-4,5,oak);r(x+3,y+5,w-7,2,sand);
  for(let i=x+13;i<x+w-10;i+=w-23)oval(i,y+12,2,2,ink)
 }
 function worker(g,t){
  const {p,r,path,line,oval,poly,panel}=g;
  const x=248,y=99+(Math.sin(2*t)>.25?1:0),k=Math.round(2*Math.cos(3*t));
  oval(x-10,y-14,8,8,ink);oval(x-10,y-16,6,4,plum);line(x-20,y-14,x-3,y-19,sand,2);
  oval(x,y+1,17,18,ink);oval(x,y-4,16,13,plum);
  panel(x-17,y+12,36,39,deep,jade,ink);
  poly(sand,x-7,y+12,x+8,y+12,x,y+22);
  r(x-9,y+19,19,23,wine);r(x-7,y+21,15,19,salmon);
  r(x-8,y+15,2,14,cream);r(x+8,y+15,2,14,cream);
  oval(x-1,y,13,13,peach);oval(x-3,y,10,12,sand);
  poly(ink,x-16,y,x-16,y-10,x-8,y-16,x+5,y-15,x+13,y-7,x+15,y+8,x+8,y+4,x+5,y-8,x,y-5,x+1,y-9,x-7,y-4,x-8,y-8);
  for(const a of [-1,1]){
   const u=x-1+a*6;
   r(u-4,y-1,9,7,wine);r(u-3,y,7,5,peach);r(u-1,y+2,2,t%3.7<.15?1:3,ink);
   r(u-3,y,3,1,cream);
  }
  r(x-3,y+1,5,1,wine);r(x-3,y+8,4,1,wine);p(x+2,y+7,red);
  for(const a of [-1,1]){
   const z=x+a*18;
   line(z-4,y+20,z-6,y+32,ink,10);line(z-3,y+20,z-5,y+32,sea,8);
   line(z-5,y+32,x+a*8-4,y+35+k,ink,9);line(z-4,y+32,x+a*8-4,y+35+k,jade,7)
  }
  desk(g,199,146,109,47);
  poly(cream,221,137,249,137,260,144,256,161,223,161,215,146);
  for(let j=0;j<7;j++)r(233+j,139+j*3,1,2,wine);
  oval(x-11,y+41,6,5,peach);oval(x+9,y+42+k,5,5,sand);
  line(x+6,y+43+k,x+3,y+37+k,ink);spool(g,202,136,red,peach);
  panel(278,111,23,33,tea,rim,plum);r(281,115,17,21,deep);
  for(let j=0;j<5;j++)r(284,j*3+118,j%2?5:10,1,frost);
  r(285,144,10,2,ink)
 }
 function loom(g,s,d){
  const {p,r,line,oval,panel,poly,glow}=g;
  desk(g,83,158,114,48);
  for(const x of [84,182])panel(x,77,13,84,tea,rim,ink);
  panel(91,85,99,72,plum,ink,ink);
  panel(81,73,119,14,oak,sand,ink);
  for(let i=0;i<12;i++){
   const x=100+i*7;
   r(x,86,4,67,ink);r(x+1,86,2,67,i%2?jade:lake);r(x+1,86,1,67,i%2?frost:cream);
   panel(x-1,94+(i%2)*6,6,8,rim,gold,tea)
  }
  panel(95,109,88,7,oak,rim,ink);
  for(let j=0;j<6;j++){
   const x=99+j*14,y=191+(d.lift>>j&1?4:0);
   line(x+4,166,x+2,y,ink,2);panel(x,y,10,15,oak,rim,ink)
  }
  const full=M.won(d),rows=full?G.yardage(d):[...M.ribbon(d),...(d.table<0?[]:M.sample(d))];
  if(rows.length){
   const strip=rows.slice(-13);
   G.fabric(g,d,104,126,6,4,strip)
  }
  const a=s.still?0:Math.round(Math.sin(s.t*1.2)*6);
  panel(85,118,109,10,tea,rim,ink);
  const cx=134+(s.flags.tailor_wve?a:0);
  poly(ink,cx-21,125,cx-12,117,cx+13,117,cx+22,125,cx+12,131,cx-11,131);
  poly(sand,cx-18,124,cx-10,119,cx+11,119,cx+18,124,cx+10,129,cx-10,129);
  r(cx-9,121,19,6,tea);r(cx-7,123,14,3,salmon);
  for(const x of [89,191]){oval(x,80,4,4,ink);oval(x,80,2,2,sand)}
  if(full)glow(142,147,72,'#ffea8645')
 }
 function book(g,d){
  const {r,panel,poly,oval,line}=g;
  desk(g,309,161,85,40);spool(g,314,149,lake,jade);
  panel(325,137,60,28,wine,peach,ink);
  for(const j of [-1,1]){
   const a=355,x=a+26*j;
   poly(cream,a,139,a+7*j,134,x,134,x,158,a+7*j,158,a,163);
   for(let i=0;i<5;i++)r(j<0?331:361,139+i*3,14+i%2*3,1,oak)
  }
  if(M.won(d)){
   G.fabric(g,d,343,137,2,2,G.yardage(d));
   const x=d.flip?377:333;
   oval(x,149,5,5,red);r(x-3,149,7,1,cream)
  }else{
   line(355,138,355,162,tea);r(352,158,6,14,salmon)
  }
 }
 let base,basePhase;
 function paint(c,s){
  if(s.layer==='front')return;
  if(!base||s.phase!==basePhase){
   basePhase=s.phase;
   base=W.paperCanvas();room(W.ink(base.getContext('2d'),228),s.phase)
  }
  c.drawImage(base,0,0);
  const g=W.ink(c,909),{r,label,line,oval,panel,poly,glow,p,rand}=g;
  const t=s.still?2:s.t,lit=s.flags.wveLight,d=s.tasks?.wve||M.blank();
  desk(g,5,153,70,42);
  panel(9,129,63,26,plum,rim,ink);r(12,130,56,8,oak);r(13,135,56,2,sand);
  for(let i=0;i<5;i++)r(16+i*11,122+(i%3)*2,9,13,i%2?peach:cream);
  r(32,136,13,11,ink);r(34,137,9,7,rim);r(37,140,3,3,plum);
  panel(17,144,44,20,sand,cream,tea);label('线卡',39,154,13,ink);
  worker(g,t);loom(g,s,d);book(g,d);
  // 小灯泡能在窗台上投出一层明暗会呼吸的光。
  r(45,0,3,28,ink);panel(40,18,13,13,plum,rim,ink);
  oval(46,44,8,10,lit?ivory:sand);
  poly(ink,21,44,35,25,56,25,72,44,72,48,21,48);
  poly(lit?salmon:deep,23,43,36,27,55,27,69,43);
  r(23,43,47,3,lit?gold:jade);
  if(lit){
   poly('#ffe19727',27,48,67,48,184,206,0,206,0,87);
   glow(46,48,68+Math.sin(t*2)*3,'#ffe8a89a');glow(71,145,117,'#ffca6259')
  }
  for(let i=0;i<25;i++){
   const x=71+rand(203),y=20+rand(113);
   p(x+Math.sin(t*.8+i)*3,y+Math.sin(t+i)*2,'#fffaccad')
  }
 }
 function useLoom(){
  const d=M.read(),finish=M.won(d);
  let txt='同一条书签，她记得蓝箭头，他记得黄的。织一回看看。';
  if(finish)txt='这条书签还留在书里。换个颜色，或织一条自己的。';
  else if(d.level===3)txt='还差一步。把那道蓝箭头翻过来。';
  else if(d.level||d.n||d.lift)txt='线还绷着。上一梭停在哪儿，就从哪儿接。';
  W.pop('卷线卡 · 窗边的小木织机',slip(txt)+row(
   main('wveGo',d.table===-1&&finish?'翻书签':d.level||d.n||d.lift?'接着织':'织书签'),
   b('game:wve','玩网页版'),b('look:wve','看求助信'),d.level?b('reply:wve','读回信'):''))
 }
 W.handlers.wveGo=()=>M.open();
 W.handlers.wveLight=()=>{
  if(S.river.scene!=='tailor')return;
  W.remember('wveLight',!W.flags().wveLight);W.dismiss();W.hud();
  W.note(W.flags().wveLight?'灯底下，线卡背面露出一行小字。':'窗外还剩一线太阳。')
 };
 W.handlers.wveSide=()=>{
  if(S.river.scene!=='tailor'||!M.won(M.read()))return;
  M.flipPage();W.dismiss();W.hud();
  W.note(M.read().flip?'裁缝上了船。布也买了票。':'裁缝留下缝帆。针脚一直伸进水里。')
 };
 W.scenery.tailor={layout,paint};
 W.addPlace('tailor',{
  title:'北门改衣铺',area:6,keys:['wve'],phase:'dusk',date:'2023 / 08 / 17　合刊装订',
  env:()=>({actorScale:2}),
  spots:[
   {id:'wve',label:'木织机',story:true,action:useLoom},
   prop('lamp','机头灯',()=>W.pop('旧机头灯',slip(W.flags().wveLight?'来回用过八回的卡片，透着光还能读。':'从旧缝纫机上拆下来的。灯绳末端打了个结。')+
    row(main('wveLight',W.flags().wveLight?'拉灭':'拉亮'),b('page:wveTin','看倒放的录像')))),
   prop('box','线卡箱',()=>W.pop('线卡箱 · 按姓排',slip(W.flags().wveLight?'背面有人替师傅写了个姓。正面三个大字，灯芯绒。':'班里借来的小抽屉，缝隙里掉出来一张卡。背面好像写了什么。')+
    row(W.flags().wveLight?'':main('wveLight','拉亮小灯'),b('page:wveSpool','看卡片的主人'),b('page:typThread-2','那堂打字课','','data-return')))),
   prop('owner','卷线卡',()=>W.pop('卷线卡',slip(M.won(M.read())?'我还欠这本书一个结尾。要不你给我念前半段，我把后半段织出来。':'我改衣服的时候，就爱听食堂那位念书。他往后读一句，我拆掉一针。')+
    row(main('wveGo','坐到织机前'),b('page:wveAsk','她昨天的来信'),b('page:typSlip','去看夜校的照片','','data-return')))),
   prop('book','合刊',()=>{
    const d=M.read();
    W.pop('窗缝小报 · 合刊',slip(M.won(d)?'书签指着「'+M.side(d)+'」。翻过来，还能再看另一个结尾。':'左页沾了一点油，右页有根线头。中间这一条还空着。')+
     row(M.won(d)?main('wveSide','翻到另一面'):main('wveGo','给书织条带子'),b('page:wvePage','小裁缝上船了吗'),b('page:wveRain','借书凭条')))
   }),
   prop('sign','改衣铺招牌',()=>W.pop('北门改衣铺',slip('招牌底下夹了张纸条。今晚装订合刊，借来的小木织机就在窗下。')+
    row(main('seek:wve','去窗下看织机'),b('seek:book','翻一翻合刊')))),
   W.walkTo('mill','回针织厂')
  ],
  hint(){return M.won(M.read())?'桌上摊着合刊，可以换一页看。':'去窗下的木织机，替两个同桌找回书签。'}
 })
})();
