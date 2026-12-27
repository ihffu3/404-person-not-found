'use strict';
// 南门夜修铺。左窗临蓝棚，右门回夜市；柜台上的空格键车可以单独推着玩。
(()=>{
 const W=QCWorld,M=Q.midnight,{prop,row,slip,main,button:b}=W;
 const ink='#10132d',indigo='#242545',deep='#163245',teal='#28606a',sea='#459b9a',ice='#9cede1',
  lamp='#ffe6a1',cream='#fff5dc',gold='#ffaa55',rust='#a9513b',oak='#76404a',wine='#482a42',red='#ef6651';
 const layout={
  spawn:[248,235],walk:[16,177,464,251],
  blocks:[[16,177,70,201],[73,177,189,211],[193,177,288,199],[292,177,393,210]],
  spots:{mdr:[134,113],keeper:[223,127],toy:[346,142],film:[42,139],shade:[266,38],exit:[433,115]},
  approach:{mdr:[133,220],keeper:[230,210],toy:[345,221],film:[43,215],shade:[266,210],exit:[431,187]},
  zones:{mdr:[77,69,191,168],keeper:[196,75,246,151],toy:[297,119,387,162],film:[10,116,69,160],shade:[247,31,287,62],exit:[402,32,475,168]}
 };
 function walls(g,phase){
  const {r,oval,panel,path,grad,rand,line,poly,label}=g;
  r(0,0,480,270,grad(0,172,ink,deep,teal));
  for(let y=10;y<157;y+=12)for(let x=-35;x<480;x+=35){
   const a=x+(y%24===10?0:16);
   r(a,y,34,11,'#13234066');r(a+1,y+1,32,1,'#84e3cc1b')
  }
  r(0,151,480,18,ink);r(0,169,480,101,grad(169,101,oak,'#674052','#292342'));
  for(let j=0;j<7;j++){
   const y=168+j*11+j*j;
   r(0,y,480,2,indigo);r(0,y+2,480,1,'#ffbc702e');
   for(let i=0;i<7;i++)r(i*76+33*(j%2),y,2,13+2*j,indigo)
  }
  for(let i=0;i<230;i++)r(rand(480),173+rand(97),rand(17)+2,1,i%2?'#ffac6733':'#10183e33');
  panel(10,11,180,105,oak,gold,indigo);r(17,17,166,90,grad(17,90,'#18214d','#564384','#e4726e'));
  oval(54,37,11,11,lamp);oval(57,34,10,10,'#322e60');
  W.hourSky?.(g.c,'worklight',phase);
  for(let i=0;i<13;i++){
   const x=17+i*13,y=53+rand(15);
   r(x,y,10,104-y,indigo);r(x+1,y-1,7,1,sea);
   for(let j=0;j<4;j++)r(x+2,y+4+j*6,3,3,rand(4)?teal:lamp)
  }
  for(let x=17;x<176;x+=10){
   poly(x%20===7?'#4391b3':'#235f88',x,74,x+10,74,x+15,90,x+5,90);
   r(x+5,90,10,3,'#80d9d9')
  }
  path(ink,19,34,30,39,55,50,95,57,137,52,166,40,180,33);
  poly('#fff4ab19',34,67,48,67,64,49,64,34);
  poly('#fff4ab13',69,65,75,65,120,20,114,20);
  for(const x of [16,66,125,179])panel(x,15,6,95,oak,gold,wine);
  r(14,68,169,3,oak);r(8,108,185,6,indigo);r(10,108,181,2,gold);
  // 柜台墙上夹着两张同名灯片。白纸边一边是蓝的，一边是橙的。
  panel(194,16,44,55,wine,oak,ink);
  for(let i=0;i<2;i++){
   const x=197+i*16,y=22+i*12;
   panel(x,y,22,29,i?gold:ice,cream,ink);r(x+3,y+3,16,20,deep);
   r(x+6,y+24,10,2,indigo);
   if(i){
    poly(gold,x+4,y+12,x+8,y+7,x+14,y+7,x+18,y+12);r(x+10,y+11,2,8,lamp);
    r(x+13,y+12,2,2,red)
   }else{
    panel(x+5,y+11,12,6,ice,cream,sea);
    for(const u of [x+7,x+14])oval(u,y+18,1,1,lamp)
   }
   r(x+7,y-2,8,5,'#f3de9eaa')
  }
  for(let i=0;i<3;i++){
   const y=45+i*25;
   r(283,y,110,20,ink);
   for(let j=0;j<6;j++){
    const x=286+j*18;
    const open=i===1&&j===3;
    panel(x,y+2,16,15,i%2?oak:teal,i%2?gold:sea,deep);
    if(open){
     r(x+1,y+2,14,6,indigo);r(x+3,y+3,5,3,ice);r(x+9,y+4,3,4,lamp);
     panel(x-1,y+7,18,13,rust,gold,wine)
    }
    r(x+4,y+(open?10:6),7,3,open?red:lamp);r(x+6,y+(open?15:11),4,2,ink);
    r(x+5,y+(open?11:7),2+rand(5),1,oak)
   }
   r(282,y+19,111,3,rust);r(282,y+19,111,1,gold)
  }
  panel(267,14,121,24,deep,gold,ink);label('南门夜修铺',323,28,14,lamp);
  panel(395,20,85,158,oak,gold,wine);r(403,28,69,143,grad(30,137,indigo,'#574568',red));
  for(let i=0;i<4;i++){
   const y=116+i*15;r(404,y,67,10,oak);r(404,y,67,2,gold)
  }
  for(let j=0;j<4;j++){
   const x=403+17*j;
   r(x,28,16,64+j%2*7,j%2?teal:sea);r(x+2,30,2,61,'#93ffdc44');r(x+12,29,3,61,deep)
  }
  label('夜',423,66,17,lamp);label('市',454,66,17,lamp);
  for(let i=0;i<3;i++){
   const x=422+16*i,y=98+i%2*4;
   oval(x,y,3,5,rust);oval(x-1,y,2,4,gold);
   r(x-1,y-6,3,2,ink);r(x,y+5,1,4,red)
  }
  poly('#ffb65738',404,172,472,172,442,270,291,270);
  for(let i=0;i<3;i++)line(411+i*17,173,313+i*45,267,'#ffec9227',2);
  r(0,0,480,8,ink);r(0,8,480,2,rust);
  r(9,157,378,48,indigo);
  for(let x=12;x<386;x+=54){
   panel(x,165,51,34,teal,sea,deep);r(x+15,171,21,4,ink);r(x+15,171,21,1,gold);
   panel(x+18,181,15,9,sea,deep,sea);r(x+20,184,10,3,'#e9d5a5');
   r(x+21,185,2+rand(7),1,teal)
  }
  r(5,198,385,5,ink);
  for(let x=11;x<386;x+=47)r(x,203,9,6,ink)
 }
 function string(g,d){
  const {oval,r,glow}=g,places=[[30,39],[55,50],[95,57],[137,52],[166,40]];
  for(let i=0;i<places.length;i++){
   const [x,y]=places[i],on=!M.home(d)||M.glows(d,i),col=M.home(d)?M.bulbs[i]:lamp;
   r(x-1,y,3,4,ink);oval(x,y+5,3,3,ink);oval(x,y+5,2,3,on?col:teal);
   if(on){r(x-1,y+4,2,2,cream);glow(x,y+5,15,col+'80')}
  }
 }
 function keeper(g,t,d){
  const {r,line,oval,poly,panel}=g,x=221,y=100+Math.round(Math.sin(t*2));
  panel(202,y+16,43,38,teal,sea,ink);
  poly(lamp,211,y+16,222,y+26,233,y+16);
  r(212,y+26,19,24,deep);r(218,y+31,9,3,gold);
  oval(x,y,19,20,ink);oval(x-1,y+2,16,16,'#ed975e');oval(x-3,y,14,15,'#ffd287');
  for(let i=0;i<2;i++){
   const u=x-13+i*13;
   panel(u,y-2,12,8,'#fbb67e',gold,oak,indigo);
   r(u+5,y+1,2,t%4<.15?1:3,ink);r(u+2,y-1,4,1,cream)
  }
  r(x-2,y+1,3,1,ink);r(x-4,y+10,7,1,wine);
  r(x-11,y+8,4,2,'#f69064');r(x+7,y+8,4,2,'#f69064');
  if(d.step>=2){r(x-5,y+9,1,1,wine);r(x+3,y+9,1,1,wine);r(x-3,y+11,5,1,cream)}
  oval(x+2,y-13,18,10,ink);r(x-17,y-17,33,12,'#355a78');r(x-22,y-9,31,4,'#608eae');
  r(x-22,y-5,31,1,ink);panel(x-8,y-16,13,6,cream,lamp,red);
  const a=Math.round(3*Math.sin(t*3));
  line(202,y+22,198,y+38,ink,9);line(203,y+22,199,y+38,sea,7);
  oval(201,144,6,5,'#f2a461');
  if(d.step>=2){
   line(235,y+23,247,y+29,ink,9);line(236,y+23,248,y+29,sea,7);
   line(248,y+27,250+a,y+14,ink,9);line(249,y+28,251+a,y+15,sea,7);
   panel(244+a,y-3,21,20,cream,lamp,oak);r(247+a,y,15,11,teal);
   poly(gold,249+a,y+7,252+a,y+2,257+a,y+2,260+a,y+7);
   r(257+a,y+6,2,2,red);oval(254+a,y+15,6,5,'#ffc27a')
  }else{
   line(235,y+22,245,y+35,ink,9);line(236,y+22,246,y+35,sea,7);
   oval(246,140+a,6,5,'#ffe294');line(239,149,250,128+a,gold,2)
  }
 }
 function machine(g,d,t){
  const {r,panel,oval,label,glow,grad}=g;
  panel(80,72,110,83,'#d9b787',cream,'#916455');panel(98,80,74,57,'#604451',oak,lamp);
  r(102,84,66,50,d.step?grad(84,49,'#153850','#18665f'):ink);
  if(d.step){
   glow(130,109,45,'#7fffc733');
   if(d.step===4){
    const x=133+Math.round(12*Math.sin(t*1.5));
    for(let i=0;i<5;i++)oval(111+i*12,91,2,2,M.glows(d,i)?M.bulbs[i]:teal);
    panel(x-11,100,22,11,sea,ice,indigo);r(x-9,102,7,6,deep);r(x+1,102,8,6,deep);
    panel(x-15,110,30,6,lamp,cream,ink);
    for(const k of [-8,8])oval(x+k,116,3,3,ink);
    r(108,120,52,1,ice);r(118,125,26,2,teal)
   }else{
    for(let i=0;i<9;i++)r(106+i*6,126-i%3*4,4,3,ice);
    label('回家',135,103,16,lamp);
    r(117,116,9+7*d.step,2,ice)
   }
  }else{
   r(111,121,7,2,Math.sin(t*5)>0?ice:teal);
   for(let i=0;i<3;i++)r(111+i*16,100,12,8,d.slots[i]<0?deep:gold)
  }
  for(let x=85;x<94;x+=3)r(x,88,1,24,oak);
  for(let i=0;i<3;i++)oval(180,92+12*i,3,3,M.fits(d,i)?ice:d.slots[i]<0?oak:red);
  g.poly('#b5ffcd14',104,85,132,85,104,114);
  for(let y=86;y<133;y+=4)r(102,y,66,1,'#17264131');
  r(83,135,12,3,oak);r(84,136,5,1,gold);
  panel(175,125,9,11,d.step?ice:red,cream,rust);
  panel(92,141,78,18,'#554b5b',cream,ink);
  for(let j=0;j<3;j++)for(let i=0;i<12;i++)r(95+i*6,143+j*5,5,4,i===11?red:lamp);
  r(116,153,29,4,cream)
 }
 let slideStart=-10,pullStart=-10;
 function toy(g,n,t,d){
  const p=Math.max(0,Math.min(1,(t-slideStart)/.56)),previous=(n+2)%3;
  const {r,panel,oval,glow,poly}=g,x=315+Math.round(27*(n+(previous-n)*(1-p)**2)),y=137;
  r(294,153,96,2,ink);r(294,156,96,1,rust);
  panel(x-15,y-5,30,13,'#79d1cb',cream,teal);
  r(x-11,y-3,8,6,deep);r(x+2,y-3,9,6,deep);
  if(d.step>=3)r(x+4,y-2,4,4,gold);
  if(M.home(d)){
   r(x-8,y-14,2,10,gold);poly(lamp,x-14,y-10,x-9,y-16,x-5,y-16,x,y-10);
   r(x-3,y-11,2,2,red);r(x-9,y-2,5,5,lamp)
  }
  panel(x-20,y+5,40,8,red,lamp,rust);r(x-12,y+6,24,3,cream);
  for(const u of [x-12,x+12]){oval(u,y+13,4,4,ink);oval(u,y+13,2,2,gold)}
  if(n||p<1){
   const a=n?1:-1;
   poly('#ffdd7451',x+a*20,y+8,x+a*55,y-8,x+a*55,y+19,x+a*20,y+10);
   glow(x+a*20,y+8,24,'#ffe49b83');
   r(x+a*19-1,y+7,3,3,cream)
  }
 }
 let fixed,season;
 function paint(c,e){
  if(e.layer==='front')return;
  if(!fixed||season!==e.phase){
   season=e.phase;fixed=W.paperCanvas();walls(W.ink(fixed.getContext('2d'),36),season)
  }
  c.drawImage(fixed,0,0);
  const g=W.ink(c,49),{r,poly,panel,label,glow,oval,line}=g,d=!S.guest&&e.tasks?.mdr||M.blank(),t=e.still?1:e.t;
  string(g,d);
  keeper(g,t,d);
  panel(5,146,389,20,oak,gold,ink);r(7,147,385,9,rust);r(7,148,384,2,gold);
  machine(g,d,t);
  panel(11,125,54,32,deep,sea,ink);
  for(let j=0;j<2;j++){
   const x=14+j*24;
   panel(x,119+j*5,22,25,j?gold:ice,cream,oak);r(x+5,126+j*5,11,2,ink);r(x+5,130+j*5,7,1,indigo)
  }
  panel(13,136,51,20,wine,rust,indigo);label(d.step>=3?'归还':'送修',38,146,12,lamp);
  toy(g,e.flags.mdrCart||0,e.still?Infinity:t,d);
  const on=!e.flags.mdrDim;
  r(254,3,3,27,ink);panel(251,20,12,12,rust,lamp,indigo);
  poly(ink,237,49,248,29,265,29,283,45,283,52,237,52);
  poly(red,239,47,249,30,263,30,281,46,281,49,239,49);
  oval(260,50,14,3,on?cream:oak);
  const tug=e.still?1:Math.max(0,Math.min(1,(t-pullStart)/.7));
  const fx=272+Math.round(Math.sin(tug*10)*(1-tug)*12),fy=87+Math.round(6*(1-tug));
  line(271,51,fx,fy,ink,2);line(272,51,fx+1,fy,lamp);
  oval(fx,fy,3,3,ink);oval(fx,fy,2,2,gold);
  oval(271,50,3,3,ink);oval(271,50,2,2,on?'#ff362e':rust);
  if(on){
   poly('#ffca5530',248,52,274,52,297,174,120,174);
   glow(260,52,51,'#ffc67489');glow(218,149,85+Math.sin(t*1.5)*3,'#ffa84957')
  }
  if(d.step===4){
   panel(298,99,84,21,deep,ice,ink);label(M.stops[d.stop],340,110,12,lamp)
  }
 }
 const game=()=>W.challenge('mdr','修旧电脑');
 function desk(){
  const n=S.tasks.mdr?.step||0;
  W.pop('空格帽 · 双窗机',slip(['柜台上两张画都叫「回家」。先把三块灯片插回去。','我要灯绳甩回来的那一格。','老师在等他那辆车。','两张描片，能借玻璃比一比吗？','收车了。想把小车开去别的地方吗？'][n])+
   row(game(),W.original('mdr','看送修单'),n>=2?b('reply:mdr','读回信'):''))
 }
 W.handlers.mdrSlide=()=>{
  if(S.guest||!W.live()||S.river.scene!=='worklight')return;
  const n=((W.flags().mdrCart||0)+1)%3;
  slideStart=W.elapsed();
  W.remember('mdrCart',n);W.dismiss();W.hud();W.note(['到站。车灯灭了。','小车滑过一截，照亮了柜台。','开到抽屉边上，再推就得倒回来。'][n])
 };
 W.handlers.mdrLight=()=>{
  if(S.guest||!W.live()||S.river.scene!=='worklight')return;
  pullStart=W.elapsed();
  W.remember('mdrDim',!W.flags().mdrDim);W.dismiss();W.hud();
  W.note(W.flags().mdrDim?'灯绳往回一甩，那颗红点也跟着暗了。':'亮了。灯罩里头，绳结上有一点红。')
 };
 W.scenery.worklight={layout,paint};
 W.addPlace('worklight',{title:'南门夜修铺',area:2,phase:'night',date:'2023 / 08 / 17　夜班',keys:['mdr'],env:()=>({actorScale:2}),
  init(){slideStart=pullStart=-10},
  spots:[
   prop('mdr','双窗机',desk,{story:true}),
   prop('keeper','空格帽',()=>W.pop('空格帽',slip(S.tasks.mdr?.step===4?'看窗户。我照着你那张归途灯片，给小孩排了一串灯。':'硬盘我不翻。你看，打开柜台那两个小窗就够了。')+row(game(),b('page:arcKey','看小屋里的键帽')))),
   prop('toy','键帽车',()=>W.pop('空格键车',slip('两扇门，后排坐着个攥粉笔的小人。')+row(main('mdrSlide','推一程'),b('page:typRide-7','是谁捏的')))),
   prop('film','送修袋',()=>W.pop('两个纸袋',slip('两张都写着「回家」。橙纸边磨掉一点，蓝的那张上面有粉笔灰。')+row(b('page:mdrName','同名的来历'),b('page:mdrGlass','老师的杯子'),game()))),
   prop('shade','吊灯',()=>W.pop('借过的灯罩',slip('拉绳垂到一半，打了个小小的结。')+row(main('mdrLight',W.flags().mdrDim?'开灯':'关灯'),b('page:mdrLamp','看薄纸上的红点')))),
   W.walkTo('market','回南门夜市')
  ],
  hint:()=>S.tasks.mdr?.step===4?'推推键帽车。':'窗边修电脑。'
 })
})();
