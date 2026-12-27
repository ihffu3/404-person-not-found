'use strict';
// 雨夜十六路。站牌、车窗和论坛里的乘车记录彼此连续。到错的一岸可以原路退回。
(()=>{
 const W=QCWorld,{main,button:b,prop,walkTo,slip,row,flags:f,road}=W;
 const route=Q.lastBus,{read,clock,ways,stop,current,cross,nearSide,stations}=route;
 const time=s=>clock(current(s)),leg=s=>s.stage===3&&cross(s)>ways[s.dir].last||s.stage===2&&s.stay?3:stop(s)===4?nearSide(s)?1:2:0;
 const target=s=>s.dir?'夜校':'月牙里';
 const bank=s=>s.dir?'东':'西';
 const routeName=s=>s.stage===0?'站台':(s.stage<3||s.stage===3&&leg(s)===3?ways[s.dir].first:ways[s.dir].second)+' 路';
 const ask=(title,msg,...controls)=>W.pop(title,slip(msg)+row(...controls),'rvLow');
 const close=()=>b('resume','看窗外'),book=()=>b('game:bus','翻公交手册');
 const stamp=()=>W.has('horsePass');
 W.pack.horsePass=['会跑的蓝车票','天蓝票根把马画在车票背面。出发和回来各打一孔，便有了两只透光的眼睛。'];
 W.pack.seatPhoto=['六扇卷帘','晒纸街打烊后的连拍。马没离开店门，是六幅不同的画在车窗里接成了一场小跑。'];
 function schedule(s=read()){
  const w=ways[s.dir];
  const bus=way=>`<div><b>${way} 路</b><span>出发</span><span>终点</span></div>`;
  const line=(id,x,y)=>`<div><span>${id}</span><time>${clock(x)}</time><time>${clock(y)}</time></div>`;
  W.pop('纸坊桥　/　夜间两段发车',`<section class="rvBusTable">${bus(w.first)}
    ${w.depart.map((d,i)=>line(i?'末班':'前一班',d,d+w.mins)).join('')}
    <strong>桥${bank(s)}下车　·　木廊 4 分　石桥 9 分</strong>${bus(w.second)}
    ${line('接驳',w.last,w.last+w.ride)}</section>`+
    row(S.river.scene==='bus'?main('seek:bus','去车门边'):main('resume','收好'),book(),b('page:busNotice','核对改道通知')))
 }
 function board(){
  const s=read(),w=ways[s.dir];
  if(s.stage>0&&s.stage!==5){
   ask('站牌　/　票还在你手里','上次到这里时是 '+time(s)+'。从'+stations[stop(s)]+'接着走吗？',main('walk:carriage','回到车厢'),b('busReset','回起点选车'),book());return
  }
  if(s.stage===5){arrival(s);return}
  ask(w.first+' 路　/　'+(s.dir?'月牙里':'夜校')+'站　'+time(s),'要赶上桥那头 '+clock(w.last)+' 的末班车。到桥头 '+w.mins+' 分钟。',...w.depart.map((d,i)=>b('busBoard:'+i,clock(d)+' 上车')),b('busSchedule','看换乘时刻'),book())
 }
 function transfer(s=read()){
  const w=ways[s.dir];
  if(s.stage===2){
   ask('纸坊桥'+bank(s)+'　/　'+time(s),s.stay?'师傅把牌翻成了「收车」。夜间要自己过桥。':'司机拿起座下那块旧牌子。要不要跟车过桥？',s.stay?'':b('busStay','留在车上'),b('busWalk:4','上游木廊 · 4 分'),b('busWalk:9','下游石桥 · 9 分'),b('busSchedule','看站牌'));return
  }
  if(s.stage!==3)return;
  const left=w.last-cross(s),name='桥'+(s.dir?'西':'东')+'站　/　'+time(s);
  if(left<0){
   ask(name,'迟了 '+(-left)+' 分钟。'+(s.late?'换条路也赶不上。刚才还有一班更早的。':'石桥绕远了，木廊能省五分钟。'),s.late?'':main('busAgain','退回桥头'),b('busReset','重选出发时间'),b('busSchedule','看时刻表'));return
  }
  ask(name,'还剩 '+left+' 分钟。天蓝票根把沾了雨水的书包从靠窗位置挪开了。',main('busNext','换乘 '+w.second+' 路'),b('busAgain','回桥头'))
 }
 function arrival(s){
  const both=s.stamps===3;
  W.pop(target(s)+'　/　'+time(s),`<div class="rvWindowTicket"><canvas width="292" height="88" role="img" aria-label="红马蓝票，${both?'两':'一'}个孔"></canvas></div>`+
    slip(both?'又是一声轻响。两只马眼都透光了。':f().sawHorse?'「看见它啦？拿好，回来能再给它添一只眼睛。」':'天蓝票根给你打了一个孔。「另一边还有风景。回去时，记得换边。」')+
    row(main('busReturn',both?'再坐一程':'换个方向，再打一孔'),book(),b('page:busNight','回帖报信'),road('street','下车')),'rvPrints');
  route.ticket(W.panel.querySelector('canvas'),s,s.pose)
 }
 function proceed(){
  const s=read();
  if(!s.stage)return board();
  if(s.stage===2||s.stage===3)return transfer(s);
  if(s.stage===5)return arrival(s);
  ask(routeName(s)+'　/　'+stations[stop(s)]+'　'+time(s),s.stage===1?'司机向桥头指了一下。挂在窗边的新站牌上只有半个桥名。':'玻璃上有谁画的四条腿。灯一亮，窗外就换了一张画。',main('busNext',s.stage===1?'坐到纸坊桥'+bank(s):'坐到'+target(s)),b('seek:seat','挪到窗边'),close())
 }
 function windowSeat(){
  const s=read(),street=stop(s)===4;
  if(s.stage===5)return arrival(s);
  if(!s.stage)return board();
  if(s.stage===2||s.stage===3)return transfer(s);
  const text=street?(nearSide(s)?'卷帘从车头退向车尾。第一扇，红马抬起前蹄。第五扇，它又落下来了。':'一艘七扇窗都亮着的灯船，水上没有马蹄印。'):route.scenery(s);
  ask((s.left?'左窗':'右窗')+'　/　'+stations[stop(s)],text,street&&nearSide(s)?main('catchHorse','连拍六扇店门'):'',b('busSide:0','坐右边','',`aria-pressed="${!s.left}"`),b('busSide:1','坐左边','',`aria-pressed="${s.left}"`),b('seek:bell','听报站'))
 }
 W.handlers.busSchedule=()=>schedule();
 W.handlers.catchHorse=()=>{
  const s=read();if(stop(s)!==4||!nearSide(s))return;
  W.remember('sawHorse');W.pickup('seatPhoto');Q.audio?.camera?.();
  ask('车窗连拍　/　六次快门','第一张的后蹄悬着，最后一张的前蹄刚落地。每家店只画了一步。',main('busNext',s.stage===1?'坐到纸坊桥东':'到月牙里下车'),b('page:busRoll','翻骑楼燕拍的底片'),close())
 };
 function advance(k,v){
  if(!['bus','carriage'].includes(S.river.scene))return;
  const s=route.take(k,v);if(!s)return;
  f().busLeg=leg(s);
  if(k==='busSide'){W.dismiss();W.redraw();persist(false);W.note(route.scenery(s));return}
  if(s.stage===5){
   f().got_horsePass=true;Q.latestEcho?.();Q.audio?.snip?.()
  }
  const place=s.stage||s.dir?'carriage':'bus';
  if(place!==S.river.scene||s.stage===5)W.enter(place,{at:place==='carriage'&&S.river.scene==='carriage'?[S.river.x,S.river.y]:undefined});
  else{W.dismiss();W.hud();persist(false)}
  if(s.stage===1||s.stage===4){Q.audio?.door?.();W.note(stop(s)===4?'晒纸街到了。坐在窗边看看。':'车开了。下一站，纸坊桥'+bank(s)+'。');return}
  if(s.stage===5)return arrival(s);
  if(s.dir&&s.stage===0||k==='busReturn')return board();
  if(s.stage)transfer(s)
 }
 for(const k of ['busStay','busReturn','busNext','busReset','busAgain'])W.handlers[k]=()=>advance(k);
 for(const k of ['busWalk','busBoard','busSide'])W.moves[k]=v=>advance(k,v);
 W.addPlace('bus',{title:'夜校站 · 末班车',sub:'过桥找红马',area:8,phase:'night',year:2022,date:'2022 / 09 / 16　雨夜',keys:['bus'],water:.08,
  zones:{bus:[102,92,155,164],sign:[203,84,236,156],route:[255,93,304,145],bench:[319,132,386,168],
   rider:[37,126,75,178],exit:[418,110,459,164]},
  focus:()=>f().bus_sign?'bus':'sign',spots:[
   prop('bus','十六路车门',board,{story:true}),prop('sign','站牌',()=>schedule()),
   prop('route','黄纸换乘图',()=>ask('贴在直达线上的告示','过了九点，桥西下车。走上游有顶木廊四分钟，绕下游石桥九分钟。',main('seek:sign','看末班时间'),b('page:busNotice','翻原告示'))),
   prop('bench','雨棚长椅',()=>ask('潮湿的蓝车票',stamp()?'长椅上多了一张票，马眼里漏出来一点路灯的光。':'有人在椅背写了「去坐右边，回坐左边」。',book(),b('look:bus','看昨夜的帖子'))),
   prop('rider','抱着书的同学',()=>ask('天蓝票根','「昨晚有匹红马，一路跑到车前头。今天再陪我去一趟？」',main('seek:bus','一起上车'),b('look:bus','看看他发的帖子'),road('classroom','回夜校')),{face:'left'}),
   walkTo('street','穿回街口')
  ]});
 W.addPlace('carriage',{title:'末班车厢',sub:'桥西到月牙里',area:8,phase:'night',year:2022,date:()=>{const s=read();return '2022 / 09 / 16　'+routeName(s)+'　'+time(s)},sound:'door',listed:false,
  zones:{seat:[99,106,181,164],rear:[14,53,85,140],pole:[198,87,217,154],driver:[389,102,455,166],
   bell:[272,98,301,124],exit:[313,189,378,239]},
  init(){f().busLeg=leg(read())},
  focus:()=>{const s=read();return !s.stage||s.stage===2||s.stage===3?'driver':s.stage===5?'exit':stop(s)===4?'seat':'bell'},
  hint:()=>{const s=read();return !s.stage?'向司机问问开车时间。':s.stage===5?'天蓝票根在车门边等你。':stop(s)===4?'晒纸街的店都关了。哪扇窗外有马？':s.stage===3&&leg(s)===3?'车开走了。找司机重选。':''},
  spots:[
   prop('seat','靠窗座位',windowSeat),
   prop('rear','后窗',()=>ask('雨刷旁的指印',f().sawHorse?'蹄印似的小圆点沿着玻璃滑下来，快碰到椅背才散开。':'雨珠把后面的路灯串起来。有人在车窗下面画了匹小马。',main('seek:seat','换个座位'),b('page:busGlass','翻早班车的照片'))),
   prop('driver','问路',proceed),prop('bell','听报站',proceed),
   prop('pole','扶手上的纸片',()=>ask('两段车资','有顶木廊四分钟。走远一点，就是下游石桥。',main('busSchedule','对照站牌'),b('seek:driver','问司机'))),
   prop('exit','下车',()=>ask('后门',read().stage===5?'门开了，台阶上印着半枚湿鞋印。':'这趟车的记录夹在手册里。回头还能接着坐。',road('street','回西堤街口',true),b('seek:driver','接着坐'),book()),{face:'down'})
  ]});
 W.pack.laces=['半双鞋带','教练说，旧鞋在场外也会唱。先把右边松动的金属扣系紧。'];
 W.handlers.paperSail=()=>{
  W.remember('sailingPaper');W.dismiss();W.note(W.has('letterboat')?'甲板上学的折法，两个船头轮流往前跑。':'纸船从孩子脚边转了个弯，漂进雨棚的倒影。')
 };
 W.handlers.skateShoes=()=>{
  W.pickup('laces',true);W.dismiss();W.note('一边的扣子响，一边没响。去试试脚下的轮子。')
 };
 W.addPlace('street',{title:'西堤街口',area:8,date:'下午　 /　太阳雨',phase:'dusk',water:.18,keys:['umb','pen'],
  zones:{umb:[21,80,111,163],pen:[126,121,195,179],photo:[275,98,348,163],cart:[359,132,409,185],
   child:[222,137,262,185],exit:[422,92,457,168]},
  spots:[
   prop('umb','借伞亭',()=>W.tell('umb','雨中借伞','八根伞骨间有两扇小窗。伞一转，店名和小孩的影子都换了位置。','店主把借伞牌翻了个面。你给他们挑的颜色都还留着。',b('seek:child','问小朋友')),{story:true}),
   prop('pen','冰棍车',()=>W.tell('pen','车上的小风旗','天一放晴，大家就把手帕扎成小伞。篮子在这头，两面风旗在那头。','你那条手帕成了冰棍车的队旗。',b('work:sod','压一把汽水盖')),{story:true}),
   prop('photo','旧照相馆',()=>ask('玻璃下的六张试色','老板拿旧窗格做成一块试色框。靠里的暗房还亮着红灯。',road('darkroom','到暗房找照相丁',true),b('work:impr','拼回试样里的花窗'))),
   prop('cart','旧货摊',()=>ask('雨棚下的旧货','风扇一响，旧电视也亮了。挡住画面右下角的，像一双旱冰鞋。',road('rink','钻进后面的旱冰场',true),b('work:ocm','拿起那台相机'),b('work:frq','调旧收音机'))),
   prop('child','黄伞下的孩子',()=>ask('放船的小孩',f().sailingPaper?'「到那盏灯了！你看，它过桥了。」':W.has('letterboat')?'「你的船怎么两边都是尖的？也教我折一个！」':'「每回下雨，雨水从这里一直走到车站。我想让它带一条船去。」',main('paperSail',f().sailingPaper?'再放一只':'和他放船'),b('seek:umb','去借伞'),b('work:kal','转转伞铺的万花筒'),road('court','水塔下踢毽子')),{face:'right'}),
   walkTo('bus','走到夜班车站')
  ],
  overlay(c,e){
   if(!e.flags.sailingPaper)return;
   const {poly,r}=W.ink(c),t=e.still?5:e.t,x=246+((t*12)%144),y=229+4*Math.sin(t);
   r(x,y+2,17,1,'#5a527b');poly('#fbefc9',x,y-5,x+9,y-2,x+18,y-5,x+14,y+1,x+5,y+1);
   poly('#ffc091',x+4,y-3,x+8,y-8,x+12,y-3)
  }});
 W.addPlace('rink',{title:'半首旱冰场',area:8,date:'街口二楼　 /　夜场',phase:'night',keys:['rsk'],sound:'door',
  spots:[
   prop('rsk','滑进场里',()=>W.tell('rsk','旱冰场的教练',W.has('laces')?'「金属扣系好啦？灯球一亮就出发。等乐声停了，听听哪双鞋还在响。」':'「有些鞋子，曲子停了还得自己响半首。想滑个圈吗？」','照片贴在鞋柜旁。你看，第一排谁的脚还没收稳？',b('seek:locker','在鞋柜前坐下')),{story:true}),
   prop('music','点唱机',()=>ask('丢了一颗钮的机器','三颗钮，四个名字。有人在纸上留了半首歌的位置。',main('look:juk','看看蓬蓬茶室的歌单'),b('seek:rsk','回到场上'))),
   prop('locker','鞋柜',()=>ask('六号柜和九号柜','一副鞋带，两个金属扣。一边的声音闷，另一边特别脆。',main('skateShoes','把鞋系紧'),b('look:rsk','看半首舞曲的来历'))),
   prop('light','灯球',()=>ask('天花板上的星星','亮点贴着墙根走。你站着不动，也像跟它们滑了一圈。',b('look:glw','让签名栏的灯也亮起来'),b('seek:rsk','滑一圈'))),
   prop('coach','教练',()=>ask('扶栏边的教练',W.earned('rsk')?'「下回教我那一下，转过来刚好能照到毕业照。」':'「先看前面两个人的影子。站得稳，再试着转。」',main('seek:rsk','试一试'),b('seek:locker','先穿鞋')),{face:'right'}),
   walkTo('street','下楼到街口')
  ]});
})();
