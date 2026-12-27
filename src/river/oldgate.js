// 夜校西边的小门。站在今天的街口，看得见2015年描在书皮上的那根水塔针。
(()=>{
 'use strict';
 const W=QCWorld,{prop,main,button:b,row,slip}=W,M=Q.mtg;
 const night='#211c38',steel='#383858',blue='#2a5868',sea='#1f6d70',jade='#53a88f',sky='#96cead',
  plum='#70415a',red='#b6484e',tile='#a76958',clay='#da805e',salmon='#ff9659',gold='#ffbe61',milk='#fff0c1';
 const layout={
  spawn:[245,229],walk:[12,165,469,253],
  blocks:[[12,165,102,182],[108,165,192,193],[194,165,211,177],[285,165,303,177],[310,165,465,200]],
  spots:{mtg:[156,150],tree:[62,89],owner:[228,133],blind:[390,94],table:[380,168],exit:[275,81]},
  approach:{mtg:[153,209],tree:[69,193],owner:[226,183],blind:[434,212],table:[371,215],exit:[267,172]},
  zones:{mtg:[108,109,193,193],tree:[18,32,110,126],owner:[211,114,247,174],blind:[336,65,451,141],
   table:[312,143,450,200],exit:[249,53,305,126]}
 };
 function outside(g,phase){
  const {r,p,line,path,oval,poly,panel,glow,grad,pick,rand,label}=g,isNight=phase==='night',early=phase==='morning';
  r(0,0,480,270,grad(0,130,...(isNight?['#181a48','#414184','#a9658a']:early?['#447daa','#aee2ce','#ffe8a4']:['#493b7e','#d87382','#ffcf80'])));
  const sx=early?189:251,sy=isNight?34:64;
  glow(sx,sy,67,isNight?'#badffff0':'#ffd36fce');oval(sx,sy,17,17,milk);
  for(let i=0;i<54;i++)r(rand(480),rand(97),isNight?1:10+rand(37),1,isNight?milk:'#fff6c55e');
  for(let j=0;j<2;j++){
   let x=-7;
   while(x<480){
    const w=13+rand(22),y=48+rand(32)+24*j;
    r(x,y,w,99,j?steel:isNight?'#332853':'#865471');
    r(x,y,w,1,j?plum:'#eca069');
    if(rand(3)===1){r(x+3,y-9,2,9,steel);r(x,y-7,9,1,steel)}
    for(let u=x+3;u<x+w-3;u+=6)for(let v=y+6;v<133;v+=9)r(u,v,3,4,pick([plum,plum,clay,isNight?milk:gold]));
    x+=w
   }
  }
  path(night,91,22,172,38,229,43,287,38,389,13);
  path(plum,95,23,170,48,226,52,277,46,401,18);
  // 门的右手，书皮上的水塔尖从屋檐后探出来。
  M.tower(g,309,23);
  if(isNight)glow(308,12,12,'#ff8b535c');
  // 石板越近越宽。西边小门已拆，巷子向纵深敞开。
  r(0,145,480,125,grad(145,125,...(isNight?['#685574','#443958','#221d41']:['#d78265','#a8605f','#5f405d'])));
  poly(isNight?'#887888':'#ffd18c',219,133,254,133,391,270,103,270);
  for(let x=-520;x<1010;x+=75)line(239+(x-239)*.09,143,x,269,'#2c1d4373');
  for(let y of [148,154,163,175,192,215,243,266]){
   r(0,y,480,1,'#40294a91');r(0,y+1,480,1,'#ffe3a642')
  }
  for(let i=0;i<290;i++)r(rand(480),147+rand(122),2+rand(12),1,pick(['#ffe79d66','#371a4166']));
  for(const [x,w] of [[0,201],[294,186]]){
   panel(x,108,w,64,plum,clay,steel,night);
   for(let y=112;y<170;y+=8)for(let j=x-(y%16);j<x+w-2;j+=20)r(j,y,19,7,pick([tile,clay,plum,'#b35f52']));
   r(x,104,w,8,steel);r(x,106,w,2,gold);r(x,160,w,10,blue)
  }
  // 两根门柱保留旧门槛的长度，空出来的门框里看见二楼机房。
  for(let x of [204,293]){
   panel(x-10,84,21,90,'#a8634f','#eca76a',plum,night);
   r(x-6,87,2,60,salmon);panel(x-13,148,27,25,steel,tile,night);
   panel(x-12,82,25,6,steel,salmon,plum);
   panel(x-6,68,13,15,early?gold:milk,milk,clay);panel(x-9,65,19,5,sea,sky,blue);
   r(x,68,1,15,plum);r(x-6,76,13,1,plum);
   if(!early)glow(x,76,isNight?35:23,'#ffd46e98')
  }
  panel(214,90,69,55,blue,sky,steel);
  for(let x=219;x<281;x+=16){
   panel(x,95,13,18,isNight?gold:'#e8be7d',milk,tile);r(x,101,13,2,steel);r(x+5,96,1,17,steel)
  }
  panel(229,118,34,28,steel,sky,night);r(232,121,28,10,'#a56c6b');r(245,120,2,26,night);
  for(let j=0;j<3;j++)r(225-j*4,143+3*j,42+j*8,2,plum);
  panel(207,83,83,6,steel,clay,night);
  for(const [x,y] of [[217,83],[274,88]]){oval(x,y,3,3,night);oval(x,y,2,2,gold);p(x,y,milk)}
  for(let j=0;j<90;j++){
   let a=j*Math.PI/180;r(211+39*Math.cos(a),170+19*Math.sin(a),2,1,milk)
  }
  // 传达室的小饭窗与伸出来的瓦檐。
  panel(319,34,161,141,'#a55351',gold,plum);
  for(let x=323;x<480;x+=8)r(x,41,1,118,plum);
  panel(331,82,121,65,steel,tile,night);r(337,88,108,50,milk);
  r(341,99,100,2,salmon);r(412,95,3,32,red);r(341,118,102,4,tile);
  for(let x=348;x<410;x+=14){oval(x,113,6,5,red);r(x-4,107,9,1,gold)}
  for(let x=420;x<441;x+=5)r(x,106+rand(8),2,18,red);
  panel(325,136,134,8,red,milk,plum);
  poly(night,305,64,332,26,480,26,480,69,305,69);
  for(let i=0;i<18;i++){
   const x=308+11*i;
   line(x,59,x+26,28,sea,8);line(x,59,x+26,29,jade,2);
   oval(x+4,63,5,4,blue);r(x+1,63,6,1,sky)
  }
  panel(344,41,95,28,night,gold,plum);label('下课饭',391,55,16,milk);
  for(let x of [315,462]){
   r(x,65,2,22,night);oval(x,92,10,15,night);oval(x,92,9,14,red);
   oval(x,92,5,13,salmon);r(x-6,77,13,3,night);r(x-6,104,13,3,night);r(x-2,107,4,8,gold)
  }
  // 两只鞋挂在分叉的老树上。树干藏着当年压过书皮的木条。
  for(let i=0;i<88;i++){
   const x=rand(156)-9,y=rand(66)-1;
   oval(x,y,12+rand(20),9+rand(15),pick([night,blue,sea,'#154650']))
  }
  for(let i=0;i<210;i++){let x=rand(150),y=rand(64);r(x,y,2+rand(6),2,pick([jade,sea,blue,sky]))}
  poly(night,15,177,43,151,50,92,15,53,20,39,63,77,108,37,115,42,80,92,72,145,90,177);
  line(51,159,62,87,plum,14);line(60,89,104,44,tile,4);line(40,147,53,80,steel,7);
  line(35,50,57,86,plum,6);line(65,89,109,44,clay,2);
  panel(26,170,67,10,steel,'#c68b64',night);
  panel(20,94,44,28,milk,gold,tile);label('夜校',42,107,14,red);
  for(let i=0;i<50;i++)oval(12+rand(84),151+rand(19),4,2,pick([jade,sea,blue]));
  for(let i=0;i<20;i++)oval(337+rand(130),153+rand(24),4,3,pick([jade,sea,blue]))
 }
 const rolls=[43,25,4];
 let background,tint,roll;
 function blind(g,e,opening,lit,air){
  const {r,p,oval,line,poly,panel,glow,label}=g;
  let lift=rolls[opening];
  if(roll&&!e.still&&e.t>=roll.at&&opening===roll.next){
   const left=Math.max(0,1-(e.t-roll.at)/.42);
   lift=Math.round(lift+(roll.from-lift)*left*left)
  }
  // 半帘只看得见「双」。拉到头，才读得出整张粉笔单。
  panel(356,91,43,42,milk,gold,plum);label('多一',377,102,13,red);label('双',377,120,14,red);
  M.spareCutlery(g,425,120);
  for(let j=0;j<lift;j+=4){r(334,86+j,114,4,plum);r(335,86+j,112,3,tile);r(336,86+j,110,1,gold)}
  for(const x of [341,439])r(x,86,2,lift,plum);
  r(334,86+lift,114,3,steel);
  const tip=102+lift*.67;
  line(450,85,450+air,tip,night);oval(450+air,tip,2,4,gold);
  p(449+air,tip-2,milk);
  if(lit){
   glow(406,110,67,'#ffdc70ca');
   poly('#fff6d6c7',401,91,434,91,439,126,401,126);
   poly(plum,402,126,410,103,422,103,433,126);
   for(const x of [413,419]){r(x,111,3,4,milk);p(x-1,115,milk)}
  }
 }
 // 窗口只搬来三张凳。第四张藏在桌脚旁，等来找旧门的人。
 let seat;
 function guestAtTable(g,e,t){
  const {c,r,p,line,oval,panel,windowBox}=g;
  const lift=e.still?0:Math.round((1+Math.sin(t*2.5))*2);
  oval(362,215,24,4,'#29173977');
  // 弯着膝坐下，手里的筷子从碗边举起来。
  for(const side of [-1,1]){
   const x=362+side*13;
   line(360+side*3,188,x-3,185,night,8);line(x-3,185,x-3,201,night,7);
   line(x-1,187,x-1,200,steel,4);r(x-5,203,10,5,night);r(x-4,206,8,1,milk)
  }
  for(const x of [354,366]){r(x,192,5,23,night);r(x+1,195,2,16,red)}
  panel(346,190,32,8,tile,milk,red);
  windowBox(346,151,32,41,()=>W.actor(c,362,204,{...e,look:'hero',dir:'up',walking:false,actorScale:1.7}));
  line(371,182,374,172-lift,night,5);line(372,182,375,173-lift,salmon,3);
  for(let i=0;i<2;i++)line(374+i*2,177-lift,380+i*2,164-lift,gold);
  r(375,172-lift,4,3,milk);p(376,174-lift,clay)
 }
 function paint(c,e){
  if(e.layer==='front')return;
  if(!background||tint!==e.phase){
   tint=e.phase;background=W.paperCanvas();
   outside(W.ink(background.getContext('2d'),417),tint)
  }
  c.drawImage(background,0,0);
  const g=W.ink(c,617),{r,p,oval,line,poly,panel,label,rand}=g,t=e.still?1.8:e.t;
  const d=S.guest?{}:e.tasks?.mtg||{};
  const eating=d.done&&seat&&c.canvas===$('rvScene');
  const air=Math.round(2*Math.sin(1.4*t));
  for(const x of [93,104]){
   line(103,51,x+air,66,night);r(x+air-4,64,8,8,milk);r(x+air-4,68,11,4,red);r(x+air-4,71,11,2,milk)
  }
  blind(g,e,S.guest?0:e.flags?.mtgBlind||0,d.done&&d.signal===2,air);
  if(!eating){
   W.actor(c,229,169,{...e,look:'student',dir:d.done?'right':'left',walking:false,actorScale:1.65});
   M.pair(g,d.done?222:230,130,3,true)
  }
  if(!d.done){
   panel(212,145+air,14,8,milk,gold,red);
   M.pair(g,216,146+air,2)
  }
  // 三脚画夹前有一枚夹着树枝的透明片。
  for(let x of [119,184])line(149,123,x,189,night,6);
  panel(108,118,86,54,red,gold,plum);panel(112,122,78,46,milk,gold,clay);
  r(115,125,72,23,'#9ec4ae');r(118,141,66,8,jade);line(123,145,130,128,blue,2);
  line(127,136,122,131,blue,2);r(166,130,9,13,plum);r(165,129,12,4,red);r(170,125,1,6,red);
  label(d.level>=2?'旧门脚印':'街景夹',151,158,12,night);
  r(140,114,24,8,night);r(144,114,16,3,gold);
  for(let i=0;i<2;i++){
   panel(323+95*i,176,22,21,red,gold,plum);r(329+95*i,185,10,12,night)
  }
  if(d.done){
   const friends=eating?[[341,'aunt'],[381,'worker'],[423,'student']]:[[349,'aunt'],[392,'worker']];
   for(const [x,look] of friends)W.actor(c,x,177,{...e,look,dir:'down',actorScale:1.7,walking:false});
   if(eating)M.pair(g,424,137,3,true);
   panel(friends[0][0]+4,156,12,13,jade,milk,blue);
   const u=friends[1][0]-1;
   poly(gold,u,153,u,165,u+13,165);poly(red,u+2,158,u+2,163,u+7,163);
   r(326,197,12,3,red);r(326,197,12,1,gold);
   M.meal(g,d,380,174);
   if(d.signal===1){r(304,123,2,19,night);M.lamp(g,305,157)}
   for(let i=0;i<8&&d.dish!==2;i++)r(343+i*12+Math.sin(t+i)*2,158-((t*8+i*12)%23),1,4,'#fff3de99')
   if(eating)guestAtTable(g,e,t)
  }else{
   panel(326,166,108,9,tile,clay,plum);r(333,175,6,22,night);r(420,175,6,22,night);
   for(let i=0;i<4;i++){
    oval(405,161-i*4,11,5,night);oval(405,161-i*4,10,4,milk);oval(405,159-i*4,9,2,salmon)
   }
   for(let j=0;j<3;j++)M.spareCutlery(g,337+15*j,159)
  }
  for(let i=0;i<17;i++)p((rand(409)+t*6)%480,60+rand(114)+air,milk)
 }
 function desk(){
  const d=M.read(),lines=['把毕业册里的书皮摊开。树没挪过，校门去哪儿了？','这张门牌拍的是玻璃里的倒影。','还有谁没到？顺着门脚的划痕找找。','有人赶在收碗前，给那句话补了后半个引号。'];
  W.pop('透明书皮 · 街景夹',slip(lines[d.level])+row(W.challenge('mtg',d.done?'换一张饭桌照':'叠起三年的街景'),
   W.original('mtg','谁约了下课饭'),d.level?b('reply:mtg','读回信'):''))
 }
 function table(){
  const done=M.read().done;
  const note=done?'三角尺把桌签推到你面前。「晚班要进门，咱们挪到窗下了。来，你坐我旁边。」':
    '有一条桌腿略短。摊主拿着半块砖，等人告诉他往哪里垫。';
  W.pop('靠门这一桌',slip(note)+row(done?main('mtgSit','坐下吃饭'):'',
   W.challenge('mtg',done?'看看一桌人的合影':'找旧门脚底下那块砖'),b('page:mtgHinge','那天怎么卸的门')))
 }
 function atTable(event){
  if(!seat||event.altKey||event.ctrlKey||event.metaKey||dlg.open)return;
  const key=event.key.toLowerCase();
  if(!['enter',' ','escape','e','arrowleft','arrowright','arrowup','arrowdown','a','s','d','w','b','m','n'].includes(key))return;
  event.preventDefault();event.stopPropagation();
  if(!event.repeat&&!['b','m','n'].includes(key))rise()
 }
 function rise(focus=true){
  if(!seat)return;
  window.removeEventListener('keydown',atTable,true);
  seat.remove();seat=null;W.root.classList.remove('rvSitting');
  if(!focus)return;
  W.redraw();
  const stop=$('rvStops').querySelector('[data-stop=table]');
  (stop?.offsetWidth?stop:$('rvSites').querySelector('[data-spot=table]')||W.root).focus({preventScroll:true})
 }
 W.handlers.mtgSit=()=>{
  if(seat||!W.live()||W.current()!==W.maps.oldgate||!M.read().done||W.panel.hidden||
     !W.panel.querySelector('[data-w=mtgSit]'))return;
  W.dismiss(false);
  seat=document.createElement('button');seat.type='button';seat.className='rvRise';seat.dataset.w='mtgRise';
  seat.innerHTML='<span>'+Q.inputHint('点任意处起身','点任意处起身　·　Esc')+'</span>';
  seat.setAttribute('aria-label','起身，回到下课饭桌边');
  seat.setAttribute('aria-description','你坐下了。透明书皮、三角尺和双引号都在，一人一份晚饭。按回车、空格或 Esc 起身。');
  W.root.classList.add('rvSitting');W.root.append(seat);seat.focus({preventScroll:true});
  window.addEventListener('keydown',atTable,true);W.redraw()
 };
 W.handlers.mtgRise=()=>rise();
 W.moves.mtgBlind=v=>{
  if(!W.live()||W.current()!==W.maps.oldgate||W.panel.hidden||!['0','1','2'].includes(v)||
     !W.panel.querySelector('[data-w="mtgBlind:'+v+'"]'))return;
  roll={at:W.elapsed(),from:rolls[W.flags().mtgBlind||0],next:+v};
  W.remember('mtgBlind',+v);W.dismiss();W.hud();
  W.note(['竹帘落下了，窗口飘出葱花的香气。','一角白纸露了出来，写的是「双」。','「多一双」。碗架上留着没拆的筷子。'][+v])
 };
 W.scenery.oldgate={layout,paint};
 W.addPlace('oldgate',{
  title:'夜校旧门',keys:['mtg'],area:3,date:'2023 / 08 / 17　下课饭',year:2023,phase:'dusk',
  env:()=>({actorScale:1.65,noActor:!!seat}),
  leave(){rise(false);roll=null},
  spots:[
   prop('mtg','街景夹',desk,{story:true}),
   prop('tree','梧桐树',()=>W.pop('树上那双鞋',slip('树上又挂了一双鞋，右脚藏在树杈背面。站在这儿，刚好望得见水塔针。')+row(b('page:mtgTree','看看书皮上的画'),main('seek:mtg','去看街景夹')))),
   prop('owner','双引号',()=>W.pop('双引号',slip(M.read().done?'你问我为什么多摆一副筷子？坐吧。总不能你站着看我们吃。':'说好下课饭，三角尺还在教室挪桌子。咱们把位置找好，叫他一声。')+row(W.challenge('mtg','找一找老地方'),b('page:mtgTomorrow','那半个引号')))),
   prop('blind','饭窗竹帘',()=>{
    const n=W.flags().mtgBlind||0;
    W.pop('窗口 · 竹帘',slip(n===2?'柜台后头别着一张粉笔单。多一双，谁写的？':'帘后透着光。竹节边垂下来一个小铜坠。')+row(n<2?main('mtgBlind:'+(n+1),'拉高一截'):'',n?b('mtgBlind:0','放下帘子'):'',b('page:mtgCorner','没拆的筷子')))
   }),
   prop('table','下课饭',table),
   W.walkTo('classroom','进夜校')
  ],
  hint:()=>M.read().done?'窗下留了一桌下课饭。':'去树下翻街景夹，找毕业册里的校门。'
 })
})();
