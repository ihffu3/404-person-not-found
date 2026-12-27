'use strict';
// 座位图不是答案。背对背的两排共用一只插线板，最后一笔留在还书卡后面。
(()=>{
 const W=window.QCWorld,{button:b,main,slip,row,prop,board,road,flags:f}=W;
 const s=()=>S.tasks.lab||{},n=()=>s().pass||0;
 const flags=()=>f().seatMode;
 const instructions=['第一排挨着过道的那台，存着上一棒的画。','把画交给背后的同学。','沿第二排传到最靠门的座位。','蓝本夹在最后一台的键盘下。'];
 const doodle=['','椅背蹭上了刚刷的油漆。桌边留了一张「别坐」的纸条。','鼠标球下面压着一片紫藤叶。','点那间粉笔画的小屋，蟹钳会跟着鼠标走。','小光圈的合照上，只拍到十一号的后脑勺。','屏幕边缘吸着一个开口笑的冰箱贴。','一根鼠标线绕着隔壁的插座。','过道边的插线板「咔哒」一声。两台机器都闪了一下。','鼠标线翻过了插线板。背后那台机的灯也亮着。','旧报纸垫着一条短腿，不然机箱一直会响。','桌上写着一个小小的「下课见」。','转过头，就能和第四台的人撞个后脑勺。','笔盒上描了一只泡在墨水里的海鸥。','草稿上写着一行「钳子空出来，等最后一个人来画」。','窗缝夹着一把折断的尺。按下回车，抽屉里有纸响。'];
 const close=()=>b('resume','回座位');
 function computer(i){
  const point=n()===3&&i===14;
  const card=point?main('blueNote','拿出小蓝本'):flags()&&n()<3?main('seat:'+i,'在这台机传图'):main('seats','沿座位传下去');
  const label=String(i).padStart(2,'0');
  const screen=`<div class="rvMonitor"><div><small>QC-NIGHT　/　${label}</small>${icon(i===3||i===14&&point?'crab':'pc')}<b>${i===3?'主页又被换成了一只螃蟹。':doodle[i]}</b></div></div>`;
  W.pop(label+' 号机',screen+slip(flags()?instructions[n()]:'「下一位，请往右传。到过道尽头就回头。」')+
   row(card,i===3?W.original('lab'):'',b('game:lab','看全班座位图'),close()));
  hydrate(W.panel)
 }
 W.handlers.seats=()=>{
  if(n()===3){W.act('blueNote');return}
  W.dismiss();W.remember('seatMode');W.hud();W.note('机位号刻在桌沿上。')
 };
 W.moves.seat=q=>{
  if(!/^([1-9]|1[0-4])$/.test(q))return;
  const wrong=Q.labRoute.seat(+q);
  persist(false);W.hud();
  if(wrong)W.pop(q+' 号机的屏幕',slip(wrong)+row(main('resume','再找一台'),b('game:lab','看平面图')));
  else{
   Q.audio?.tapeSwitch?.();
   W.pop(q+' 号机　·　已存好',slip(instructions[n()])+
    row(n()===3?main('blueNote','看看借阅卡'):main('resume','起身'),b('page:labSheet','看这一笔画了什么')),'rvLow')
  }
 };
 function notes(){
  const folded=s().stamp;
  const raw=Q.labRoute.card(),box=document.createElement('div');box.innerHTML=raw;
  box.querySelector('.choices')?.remove();
  W.pop('《楼下的生物课》　·　还书卡',box.innerHTML+
   slip(folded?'最后两道红印分开看，像不像一只举起钳子的螃蟹？':'还书戳盖在纸缝两边。折起来，看光从哪儿透出来。')+
   row(folded?main('showCrab','送它去坐渡船'):main('bend','沿折痕对齐'),b('page:labCard','看登记记录'),close()));
  hydrate(W.panel)
 }
 W.handlers.blueNote=notes;
 W.handlers.bend=()=>{Q.labRoute.stamp();Q.audio?.snip?.();persist(false);notes()};
 W.handlers.showCrab=()=>{
  if(!s().stamp||n()!==3)return;
  W.pop('十四格接力　·　最后一笔',slip('白菜帮　「给它一张票吧。要带它回家吗？」')+
    `<div class="rvPairs">${crabPoses.map(([name],i)=>`<button data-w="claw:${i+1}"><canvas width="24" height="24"></canvas>${name}</button>`).join('')}</div>`+
    row(b('page:relayPic','先看别人的画'),close()));
  [...W.panel.querySelectorAll('.rvPairs canvas')].forEach((can,i)=>paintPet(can,{pose:crabPoses[i],claw:Q.petClaw(),label:crabPoses[i][0]}))
 };
 let crossing=false;
 W.moves.claw=k=>{
  if(!s().stamp||n()!==3||!['1','2','3'].includes(k)||crossing)return;
  S.tasks.crab=+k;S.pet=true;f().seatMode=false;f().crabHome=true;
  const source=$('rvPlane').getBoundingClientRect();
  const a=W.paperCanvas(24,24);a.id='rvCrab';a.setAttribute('aria-hidden','true');paintPet(a);
  const start=[source.left+source.width*190/480,source.top+source.height*108/270];
  const middle=[innerWidth*.36,innerHeight*.64];
  const transform=([x,y],scale=1)=>`translate3d(${Math.round(x)-24}px,${Math.round(y)-24}px,0) scale(${scale})`;
  crossing=true;W.dismiss(false);W.hud();persist(false);Q.audio?.ping?.();
  const crossed=()=>{
   crossing=false;
   if(!W.live()||S.river.scene!=='classroom'||!S.pet||dlg.open){a.remove();return}
   W.web('labPress',{fromScene:'classroom'});
   notify('小蟹夹着船票住到了你的桌面上。');
   if(!a.isConnected)return;
   const dest=[$('pet'),$('petHome'),$('labTask')].find(el=>el?.offsetWidth)?.getBoundingClientRect();
   const target=dest?[dest.left+dest.width/2,dest.top+dest.height/2]:[50,innerHeight-60];
   const task=a.animate([{transform:transform(middle,2)},{transform:transform([innerWidth*.17,innerHeight*.56],1.5)},{transform:transform(target,.8)}],{duration:750,easing:'ease-in',fill:'forwards'});
   task.onfinish=task.oncancel=()=>a.remove()
  };
  if(W.still()){crossed();return}
  document.body.append(a);
  const task=a.animate([{transform:transform(start,.3)},{transform:transform([start[0]+42,start[1]+48],1.5)},{transform:transform(middle,2)}],{duration:720,easing:'ease-out',fill:'forwards'});
  task.onfinish=task.oncancel=crossed
 };
 const station=i=>{
  const [x,y]=W.scenery.classroom.layout.spots['pc'+i];
  return prop('pc'+i,i+' 号机',()=>computer(i),{face:i>7?'down':'up',radius:17,bounds:[x-19,y-16,x+19,y+17]})
 };
 function desk(){
  const s0=n();
  if(!flags()||s0===3)W.pop('借盘登记　·　换班时',slip('桌上有张还书卡。你带来的旧站登记册，刚好能放进旁边这台读卡器。')+
    row(s0===3?main('blueNote','拿出还书卡'):main('seats','查接力画'),b('page:migrate','核对迁站通知'),b('page:relay','用旧机查两份署名'),close()));
  else W.examine('还没传到门口',instructions[n()],b('game:lab','看座位图'))
 }
 W.addPlace('classroom',{title:'夜校 · 十四台电脑',area:3,keys:['lab','blb'],year:2009,phase:'morning',date:'2009 / 05 / 04　午休',
  zones:{lab:[171,90,209,124],blb:[47,41,111,81],book:[354,65,398,91],wall:[143,29,313,77],exit:[8,102,45,174]},
  spots:()=>[
   prop('lab','三号机',()=>computer(3),{story:true}),
   ...Array.from({length:14},(_,i)=>i+1).filter(i=>i!==3&&flags()).map(station),
   board('blb','靠窗的同学','屏幕上的花，怎么跑到教室的窗台上了？你也来种一朵。','放学前记得给你的纸花浇水。蓝本里的那一朵开了。','窗台的纸花'),
   prop('book','借盘登记',desk),prop('wall','黑板',()=>W.pop('黑板左下角',slip('班规第四条。下课前存好自己的画再传给右手边的人，靠过道的同学记得转身。')+row(main('seats','回到电脑前'),b('page:labPost','看三号机的帖子')))),
   prop('exit','学校走廊',()=>W.pop('走廊尽头',row(road('arcade','去雨棚网吧',true),road('oldgate',S.tasks.mtg?.done?'2023 · 回去吃下课饭':'2023 · 去找旧校门'),b('places','街坊图'),close())),{face:'left'})
  ],
  hint:()=>flags()?instructions[n()]:'',
  init(r,opt){if(opt.meet==='lab'&&n()===3)r.flags.seatMode=true}
 });
 // 零号机的上机小票和柜台照片在 2008 年四月，2021 年店里已交还钥匙。
 W.addPlace('arcade',{title:'雨棚网吧',area:3,keys:['arc','wbk'],phase:'night',date:'2008 / 04　阵雨　复原',sound:'tapeSwitch',
  zones:{arc:[213,87,273,145],wbk:[90,82,148,153],host:[320,81,365,148],disk:[397,70,438,123],
   window:[119,35,198,79],exit:[20,53,72,139]},
  spots:[
   board('arc','值班的小师傅','那个叫「开水」的，连最高分也没拿过。给我倒杯热水的功夫，你试试能消几对？','看，榜上那几个字又热起来了。','连连看'),
   board('wbk','网吧常客','零号机没键盘也能上网。要找的地址还留在这张旧卡上。','门外那张旧卡能认出字了。你也得了一张。','坐到零号机'),
   prop('host','问问柜台',()=>W.examine('柜台上的暖水壶','「门口第一台别给我搬走。有人特意来找它呢。」',W.challenge('wbk'))),
   prop('disk','角落里的上机卡',()=>W.examine('星期三 · 失物盒','两张软盘，一张贴着「功课」，另一张卷了边。',main('work:dkp','读软盘'))),
   prop('window','雨打蓝布棚',()=>W.examine('雨棚下面','水滴落在搪瓷盆里，叮，咚。有人把雨声收进了小盒子。',main('work:pkt','打开声音盒'))),
   W.walkTo('classroom','回夜校')
  ]})
})();
