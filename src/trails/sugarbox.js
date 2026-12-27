// 纸厂换糖口。旧票钳仍在展柜，逆光社借的是能平放在扫描板上的纸模型。
(()=>{
 'use strict';
 const A='横纹尺',B='灯管鱼',C='一角五',D='路由表',F='小枕木',G='向晚',third='三号机',J='照相丁';
 function page(id,site,title,who,at,text,board,tags,links,extra={}){
  Q.page(id,site,title,who,at,text,{board,tags,links,...extra});
  return (name,time,body,more=[])=>Q.reply(id,name,time,body,more)
 }
 (Q.more['trnRide-8']??=[]).push(['cndRoll','冲出来的照片有两节绿车']);
 (Q.more['trnBox-6']??=[]).push(['cndCab','隔着展柜量糖箱']);
 (Q.more['pxdPins-3']??=[]).push(['cndLine','纸厂师傅扫了一条长鱼']);
 Q.echoPlace(D,t=>!!t.cnd?.print,'trnRide-8','路由表把整张照片压在票夹里');
 Q.echoPlace(C,t=>!!t.cnd?.print,'trnBox-6','一角五来认糖箱上的牙印');

 const line=page('cndLine','pic','别送去补，玻璃底下那条鱼是我养的',B,'2007-06-19 17:20',
  '跟纸厂师傅学扫图。我拿根手指头追着那道亮光走，扫出来一条扁扁的东西，比我整只手还长。师傅问谁下班带了鱼来，怎么没拿盆。',
  '下班试机','拖影 走灯 平板扫描 玻璃鱼 长手指',[['cndFish','那条长鱼还在长'],['cndLesson','借来一节小绿车'],['pxdPins-3','后来有人问纸会不会漏色'],['cndDesk','请看新机子，手指换成车']]);
 line(A,'2007-06-19 17:38','三个指甲。中间那一个还带着半片蓝油墨。');
 line(B,'2007-06-19 17:52','师傅，我把第二个涂成眼睛了。');
 line(C,'2007-06-19 19:06','鱼，借我印两条。爸要贴在窗口那道划痕上。');
 line(B,'2007-06-19 19:10','头朝哪边？');
 line(C,'2007-06-19 19:17','都朝里。有条缝，正好撞个嘴。');
 line(third,'2019-06-16 12:35','寻着味过来的。请问当年玻璃上是有手指印，还是压了张纸？',[['pxdPins-3','图板上擦掉的那块']]);
 line(B,'2019-06-16 13:05','一张纸没压。隔着车票描图那位在楼下给你摆桌呢，我现在改扫底下带轮子的东西了。');

 const lesson=page('cndLesson','room','劳烦车务段，调一节车厢给我当尺用',A,'2011-01-04 09:51',
  '借橡皮刻的那节，两头的钩子先拆掉。我要教徒弟一件事。同样的车停在玻璃板上，一张能从头到尾数清窗户，一张全得眯着眼数。',
  '图像班资料','榆钱线 车厢 扫图 平板 走灯 绿皮车',[['trnBolt','刻车的人在这儿'],['cndLine','徒弟的第一张作业'],['cndRoll','那节车后来没还上']]);
 lesson(F,'2011-01-04 11:02','我车上七扇窗，你别把靠门那扇也刻开。');
 lesson(B,'2011-01-04 12:25','追着灯推，第三扇窗光顾着往右跑，我把纸接到床头去了。');
 lesson(A,'2011-01-04 12:39','把它摆右边试试，灯走过一半，车往左一推。');
 lesson(B,'2011-01-04 13:01','纸上没车。到底过没过站？');
 lesson(C,'2011-01-04 14:17','过了。我爸说站台上好些人刚把帽子摘下来挥。');
 lesson(F,'2011-01-05 07:10','还有个玩法。左边停到灯走开，赶紧把车推到右头。数票的时候别照着第二张照片来。');

 const cab=page('cndCab','room','纸厂小展柜的尺寸，差半个拳头',A,'2021-10-12 16:11',
  '木箱朝山的那一面，有个小口，能伸手进去摸糖。我从玻璃这边比，松松的。等做小样，照数裁了硬板，一试，换左手也伸不进去。',
  '借展登记','小木箱 糖纸 陈列柜 手掌 托板 孔 票钳 换糖口',[['trnBox-6','请别带新票来换'],['cndGauge','纸尺背面的铅笔线'],['cndRoll','把窗口放到纸面上']]);
 cab(G,'2021-10-12 16:42','立牌下面留的是当年孩子的手印。您比的是哪一圈？');
 cab(A,'2021-10-12 17:08','有颗尖牙的那圈。右下角，漆上缺了一小口。');
 cab(C,'2021-10-12 17:15','麻烦把那张纸带出来我看。');
 cab(C,'2021-10-12 18:27','看完了。我从小学换到初中，最后那阵子得叫跟我差四岁的妹妹帮忙。她拿了两块，给我一张包糖的。');
 cab(G,'2021-10-13 07:18','今天来的是妹妹，她说你咬过。');
 cab(C,'2021-10-13 07:39','等有张全的再说吧。');

 const roll=page('cndRoll','dv','车只有一节，谁给我洗出来两节的',D,'2023-08-17 11:12',
  '想把纸厂小窗口的全景收进票盒。摄影社拿来一张纸搭的门脸，前面摆了节绿车。等桌边传过来一张相纸，门左边一节，右边还有一节，窗户上各坐着个跟我一样的人。',
  '报废器材再开机','纸厂 糖箱 小火车 复制 绿车 全景 重影',[['trnRide-8','票盒里空着一格'],['cndLine','先认领一条鱼'],['cndLesson','一节车能拍出几节'],['cndDesk','把门脸扫全，寄回票夹']]);
 roll(F,'2023-08-17 11:19','不是洗的。去问门口那位，他往平板上铺的纸。');
 roll(B,'2023-08-17 11:23','板底下的灯一点点走。它只看得见头顶那一小截。我在右边等它，它就还会来找我。');
 roll(D,'2023-08-17 11:28','那让我也上去站一站。能不能一个替我在这儿占座，一个下班去修键盘？');
 roll(third,'2023-08-17 11:31','两个都留在这儿。我把垫脚的东西带来了。');
 roll(C,'2023-08-17 11:36','拜托扫清楚，取糖口右下角别裁。我今天一定要给我妹看一眼。');

 const show=page('cndAir','radio','纸厂门前停了几趟车，谁听出来了',B,'2011-01-06 18:20',
  '同事把我那张相纸钉在点播间门后，播音员走过来看了半天，问是不是车延点了。带子从头放，先一声长响，隔几秒又一声短的。',
  '车站报时','走灯 车声 短哨 平板 电机',[['cndLesson','没有车的那张相纸'],['trnChime','在桥上听到的八下']]);
 show(C,'2011-01-06 18:42','报过站没有？磨盘台进站一长，发车我得去问问。');
 show(J,'2011-01-06 19:05','听见一声短的就去拿照片吧。小心夹子，灯要回去了。');
 show(B,'2011-01-06 19:55','拿错啦。节目开头那段录在山上，后面那截，是电机回到玻璃板左边的响声。');
 show(F,'2011-01-06 20:29','山上那一截也录在我家饭桌上。麻烦把话筒架子还我，桌子短一条腿。');

 const desk=page('cndDesk','dv','纸厂换糖口　·　小火车过玻璃板',B,'2023-08-17 12:00',
  '帮路由表扫张全景。亮线从左往右走，照到哪儿就印到哪儿。推开车厢，给正中间换糖的小窗留个空。',
  '逆光社试机台','纸厂换糖 取糖口 换糖机 扫描仪 扫瞄仪 糖盒全景 糖箱扫描 绿皮车 换糖口 扫描线 老扫描仪 平板 扫图 纸厂门口',[['cndRoll','两节绿车怎么回事'],['cndCab','谁的手伸不进去'],['cndAir','下班的两声长短哨']]);
 desk(D,'2023-08-17 12:04','票夹和我都在。能看清小窗就给我寄来，车拍成什么样都好。');
 desk(B,'2023-08-17 12:08','灯走过的地方，拿手碰一碰。那一半已经是纸了。');
 desk(F,'2023-08-17 13:10','我在车尾贴了片糖纸。灯扫过第三扇窗的时候你也跟着推，试试能把这片纸带到哪儿去。');
 desk(A,'2023-08-17 13:38','把底下那条轨擦过一遍。现在推到尽头，贴着边还留得下一个钩子。');

 Q.people[A]={id:'cndGauge',ico:'folder',sig:'刻度从哪儿开始，先问过纸边。',online:'机器等着凉一凉',hobby:'在纸厂教扫图，拿边角料做能装进口袋的小屋',friends:[B,C,third,G],avatars:['2007 横着长的纸尺','2011 纸板站牌','2021 一双撞嘴的鱼']};
 Q.people[B]={id:'cndFish',ico:'image',sig:'游到玻璃板这头，就该回家了。',online:'在值班室照顾鱼',hobby:'拿旧平板扫描物件，专收叫人看错车次的照片',friends:[A,C,D,F],avatars:['2007 大拇指鱼','2011 流水的灯管','2023 车尾一张糖纸']};
 Q.doorbell.cndGauge=['站到门框边来，头顶夹着什么？','是我从票夹里抽出来的一根纸尺。','不动，正好拿笔比个记号。明年开门你再来量一回，凭这个还认得你。','cndCab-2','柜子里还有一道刻痕'];
 Q.doorbell.cndFish=['鱼贴在玻璃上，往哪儿游合适？','你把另一条也叫来，就让它们碰个嘴。','正巧它俩中间能插一张旧票。我把你那张摆好了，玻璃翻个面，座位朝着山。','cndLine-5','量好两条鱼的距离'];
 const gauge=page('cndGauge','home','厂里做的尺，最开头那一格是白的',A,'2007-03-09 07:55',
  '纸往刀口底下走，总得多留点。我那小徒弟一刀裁得干干净净，刻度起头就给削没了。今天他带着这把尺给我买布，我在后头紧赶。',
  '纸厂实习簿','纸尺 尺头 绿漆',[['cndLine','后来他也量过鱼'],['cndCab','盒子的尺寸我记下了']],{skin:'lemon'});
 gauge(B,'2007-03-09 18:00','多给您留了两格。这块黄的做个鱼尾巴成吗？');
 gauge(A,'2007-03-09 18:17','还没到家啊？布摊上那个人叫你从一开始数，记得把一还给他。');
 gauge(A,'2011-01-03 19:30','做了块站牌，背面贴从旧尺上剪下来的刻度。横过来看，一班车正好走到十六。');
 gauge(F,'2011-01-03 20:24','一共要跑三十二格。把车调过头我再送一趟。');
 gauge(A,'2021-10-13 16:25','箱子的小样交出去了。手印画在背面，妹妹在右边。我左手拿铅笔，还剩个大拇指自己量不着。');

 const fish=page('cndFish','home','给这条鱼报个到，喂饭归我，换水归谁',B,'2007-06-20 10:04',
  '窗户上留了一条大拇指鱼，晴天只有一个头，下雨尾巴能长到墙根。上头坐着个值班员，茶缸一放，鱼脑壳上就有个圈。',
  '水族箱','灯管鱼 手指 扫图员',[['cndLine','那几个指甲盖的来历'],['cndAir','过站前请叫醒我'],['cndDesk','我管开灯，你来推车']],{skin:'lotus'});
 fish(C,'2007-06-20 10:20','我家换糖的小窗收到了两条。寄鱼的信封里还多了粒发亮的东西。');
 fish(B,'2007-06-20 11:08','千万别含嘴里！是我师傅拿来压纸的玻璃珠子。');
 fish(A,'2007-06-20 12:33','缺它半天了，每回掀起机盖，票都往下掉。');
 fish(B,'2016-09-12 16:20','把鱼搬到摄影社，旁边贴了一张分成八个头的车票。灯一走，大家全跟着学会了横着走路。');
 fish(D,'2023-08-17 13:25','原来是你。上次学校下课，走廊里横着出来一排人，我抱着电脑箱子也跟着横过来。');

 const ink='#312644',amber='#ffca61',peach='#ff9870',wine='#994252',milk='#fff4cc',jade='#207177',aqua='#83d5c1',plum='#654574';
 function minnow(g,x,y,right=true,col=peach){
  const {ctx,dot,poly,pt,line}=g;ctx.save();ctx.translate(x,y);if(!right)ctx.scale(-1,1);
  poly(ink,[-9,-4,-2,0,-9,4]);poly(col,[-8,-2,-3,0,-8,2]);
  dot(0,0,6,4,ink);dot(0,0,5,3,col);line(-3,-2,2,-2,milk);line(-1,0,0,1,wine);pt(3,-1,ink);pt(4,-1,milk);ctx.restore()
 }
 Q.portrait('横着长的纸尺',g=>{
  g.box(2,6,27,20,ink);g.box(3,7,25,18,milk);g.box(7,9,1,14,wine);
  g.poly(ink,[0,21,27,6,31,15,4,30]);g.poly(amber,[1,22,26,8,29,15,4,28]);
  for(let i=0;i<8;i++)g.line(3+i*3,21-Math.floor(i*1.65),4+i*3,23-Math.floor(i*1.65)+i%2,ink)
 });
 Q.portrait('纸板站牌',g=>{
  g.box(13,2,5,28,ink);g.box(14,3,2,25,peach);g.box(3,5,26,16,ink);g.box(4,6,24,14,jade);
  g.line(6,13,24,13,milk,2);g.line(21,10,24,13,milk);g.line(21,17,24,14,milk);g.dot(11,13,4,4,ink);g.dot(11,13,3,3,amber);
  g.box(9,27,14,3,ink)
 });
 Q.portrait('一双撞嘴的鱼',g=>{
  g.box(0,5,32,24,ink);g.box(1,6,30,21,jade);g.box(15,7,2,20,ink);minnow(g,9,17);minnow(g,23,17,false,amber);g.star(16,10,milk)
 });
 Q.portrait('大拇指鱼',g=>{
  g.dot(15,16,14,14,ink);g.dot(15,16,13,13,jade);g.dot(15,16,11,11,aqua);
  g.ctx.save();g.ctx.translate(17,15);g.ctx.scale(1.6,1.6);minnow(g,0,0);g.ctx.restore();
  g.dot(23,8,2,2,milk);g.dot(22,8,1,1,aqua)
 });
 Q.portrait('流水的灯管',g=>{
  g.box(1,4,30,24,ink);g.box(3,6,26,17,plum);g.box(5,7,21,14,jade);minnow(g,16,14,true,amber);
  g.box(11,6,5,17,'#55e0fcbd');g.box(13,6,1,17,milk);g.box(5,25,13,1,aqua);g.box(25,24,3,2,peach)
 });
 Q.portrait('车尾一张糖纸',g=>{
  g.box(3,6,26,21,ink);g.box(4,8,24,15,jade);g.box(7,9,18,10,ink);g.box(8,10,16,8,amber);g.box(5,21,23,1,milk);
  for(const x of [8,23])g.dot(x,26,3,3,ink);
  g.poly(wine,[12,13,18,9,18,17]);g.poly(wine,[10,13,5,17,5,9]);g.dot(11,13,4,4,ink);g.dot(11,13,3,3,peach);g.star(11,12,milk,1)
 });

 const W=320,H=154,N=32,unit=10;
 // 背景和模型各画一次。每一列只抄当时停在灯上的那一截，移动滑块不会改动扫过的列。
 let scene,carriage;
 function hillside(){
  if(scene)return scene;
  const g=art(null,W,H),{box,pt,line,poly,dot,star,grad,wire}=g;
  grad(0,104,'#8e7aca','#ef92a8','#ffc38e','#ffe69c');
  dot(70,40,18,18,'#ffcf8d');dot(70,40,15,15,milk);
  for(const [x,y,w] of [[7,36,53],[22,33,32],[256,44,56],[234,47,51],[83,27,32],[4,14,14],[49,48,46]]){
   box(x,y,w,2,'#ffdbb6');box(x+4,y-2,w*.5,2,'#ffc7aa');box(x+12,y+4,w*.66,1,'#ffdeb8')
  }
  poly('#aa78a1',[0,46,27,59,61,51,100,63,139,43,164,45,215,61,242,50,284,62,320,41,320,106,0,106]);
  poly('#76578c',[0,62,25,58,36,70,82,62,106,67,188,76,257,67,289,77,320,60,320,110,0,110]);
  for(const x of [12,247,265]){
   box(x,32,8,67,plum);box(x,32,3,56,'#c2757b');box(x-1,30,10,3,ink);
   for(const y of [37,42,47])box(x,y,8,2,'#efad8a');
   for(let i=0;i<4;i++)dot(x+3+i*6,26-i*4,2+i,2+i,'#ffccbc')
  }
  for(let i=0;i<10;i++){
   const x=i*36-8,y=74+i%3*4;
   box(x,y,38,39,'#965469');poly('#4a395e',[x-2,y+1,x+30,y-15,x+33,y+1]);
   box(x+2,y+2,34,1,peach);
   for(let j=0;j<4;j++){
    box(x+3+j*8,y+5,6,15,ink);box(x+4+j*8,y+6,4,12,j%3===0?'#ce8191':amber);box(x+3+j*8,y+10,6,1,wine)
   }
  }
  for(const x of [36,284]){
   box(x,17,4,113,ink);box(x+1,18,1,98,'#945779');
   for(const y of [21,29]){
    box(x-11,y,26,2,ink);
    for(const a of [-8,-2,6,12]){box(x+a,y-4,2,5,ink);pt(x+a,y-4,milk)}
   }
   for(const side of [-1,1]){
    const end=x+side*139;
    wire(x-8,17,end,26,8,ink);wire(x+6,25,end,28,13,ink)
   }
  }
  for(const [x,y] of [[56,21],[226,31],[301,9],[91,10],[21,10]])star(x,y,milk,2);
  box(0,115,W,27,'#e4986c');box(0,118,W,4,'#c7655c');
  for(let j=0;j<50;j++)box(j*37%W,117+j%13,3+j%5,1,amber);
  // 木箱的边角保留钉头、退掉的红漆和一处被咬坏的漆口。
  box(96,57,128,74,ink);box(99,60,122,68,'#b85c40');
  for(let x=99;x<221;x+=11){box(x,61,9,65,'#dd8048');box(x,61,1,65,'#f4a35d');box(x+4,84+(x%9),1,20,'#bb6345')}
  box(89,53,142,10,ink);box(91,54,138,5,'#ffbf77');
  poly(ink,[85,54,105,30,215,30,235,54]);
  for(let j=0;j<11;j++){
   const x=105+10*j,X=88+13*j,col=j%2?milk:'#ca4254';
   poly(col,[x,32,x+9,32,X+12,52,X,52]);dot(X+6,54,6,5,col);box(X,51,13,4,col);
   line(X+2,53,X+9,53,j%2?'#f7bf92':'#f58158')
  }
  box(103,29,114,3,ink);box(104,29,111,1,'#ffdb96');
  box(136,16,48,30,ink);box(138,18,44,26,'#976051');box(140,20,40,22,jade);
  poly(milk,[145,25,157,31,145,37]);poly(milk,[175,25,163,31,175,37]);
  dot(160,31,10,10,ink);dot(160,31,8,8,peach);dot(157,29,3,2,milk);star(166,23,amber,2);
  box(125,66,70,59,ink);box(127,68,66,55,'#f3b05f');box(129,70,62,51,wine);
  box(132,73,56,45,ink);box(134,75,52,40,'#442849');box(136,77,48,14,'#553552');
  for(let i=0;i<8;i++){
   const x=138+(i*23%43),y=107-i%3*2;
   poly(amber,[x-6,y-4,x+6,y+4,x+6,y-4,x-6,y+4]);dot(x,y,4,4,ink);dot(x,y,3,3,[peach,aqua,milk][i%3]);pt(x-1,y-2,milk)
  }
  minnow(g,153,85);minnow(g,167,85,false,amber);
  box(124,115,72,7,ink);box(126,115,68,3,amber);box(181,115,4,2,ink);box(186,115,2,1,ink);
  for(const x of [102,199]){
   box(x,70,19,32,ink);box(x+1,71,17,30,milk);box(x+3,73,12,5,wine);
   for(let j=0;j<4;j++)box(x+4,81+j*4,9+j%2*3,1,plum);
   box(x+7,105,4,3,wine);pt(x+8,105,milk)
  }
  for(const x of [5,86,226,298]){
   box(x,99,2,25,ink);dot(x+1,99,6,8,ink);dot(x+1,98,5,7,'#36745f');
   dot(x,95,4,4,'#92b45d');dot(x+1,96,2,1,'#ffdda8');box(x-4,115,11,11,wine);box(x-5,114,13,3,peach)
  }
  box(0,129,W,25,'#633f57');
  for(let i=0;i<24;i++){let x=14*i-4;box(x,131,10,21,ink);box(x+1,132,8,19,'#96615c');box(x+1,132,2,19,'#b16a52')}
  for(const y of [135,146]){box(0,y,W,4,ink);box(0,y,W,1,milk);box(0,y+1,W,1,'#a788a3')}
  scene=g.c;return scene
 }
 function wagon(){
  if(carriage)return carriage;
  const g=art(null,80,48),{box,dot,pt}=g;
  for(const x of [14,24,56,66]){dot(x,40,6,6,ink);dot(x,40,4,4,plum);dot(x,40,1,1,amber)}
  box(0,33,80,4,ink);box(3,7,74,32,ink);box(5,9,70,27,'#12515b');box(5,10,70,19,jade);
  box(2,6,76,5,ink);box(5,4,70,4,ink);box(6,5,68,3,'#c6a3a3');box(7,5,66,1,milk);
  box(5,26,70,3,amber);box(5,31,70,1,aqua);
  for(let j=0;j<7;j++){
   const x=8+j*9;box(x,13,8,11,ink);box(x+1,14,6,9,'#ffa76a');box(x+1,14,6,5,milk);
   if(j===3||j===6){dot(x+3,18,2,2,ink);box(x+2,18,3,3,peach);box(x+1,21,5,2,wine)}
   else{box(x+1,14,2,7,aqua);pt(x+5,16,milk)}
  }
  box(11,33,5,2,peach);box(36,32,11,3,milk);box(38,33,6,1,wine);box(70,27,4,2,milk);
  carriage=g.c;return carriage
 }
 const positions=list=>Array.isArray(list)&&list.length<=N&&list.every(isPosition);
 function isPosition(n){return Number.isInteger(n)&&n>=0&&n<=24}
 const over=(x,car)=>x>=car&&x<car+8;
 const blocked=strip=>strip.some((car,x)=>x>=13&&x<19&&over(x,car));
 Q.goodCnd=s=>!!s&&isPosition(s.car)&&positions(s.strip)&&(s.print===null||positions(s.print)&&s.print.length===N&&!blocked(s.print));
 function state(){
  return !S.guest&&Q.goodCnd(S.tasks.cnd)?S.tasks.cnd:{car:12,strip:[],print:null}
 }
 // 从影院直接打开时，看不到原帖里路由表留的那句话。
 const inHolder=({strip,print})=>print&&print.every((x,i)=>strip[i]===x);
 function request(s){
  const {strip,print}=s;
  if(inHolder(s))return '路由表「收到啦，刚好夹进票夹里。」';
  if(strip.length===N)return blocked(strip)?
   '路由表「车挡住小窗了，能再扫一次吗？」':'路由表「这张清楚，寄到我票夹里吧。」';
  if(print)return '路由表「那张还在，想换就再寄一张。」';
  return strip.length?'路由表「接着扫吧，取糖口得露全。」':'路由表「帮我扫张糖箱全景，别挡住取糖口。」'
 }
 Q.cndRequest=()=>request(state());
 function describe(strip){
  const visible=strip.filter((pos,i)=>over(i,pos)).length;
  if(!visible)return '没车进画面';
  if(visible===16&&[0,7,24,31].every(i=>over(i,strip[i])))return '一节车变成了两节';
  if(visible>8)return '比原来长的绿车';
  if(visible<8)return '短了一截的绿车';
  return '一节绿车'
 }
 function draw(canvas,strip,car){
  const {ctx,box,poly}=art(canvas,W,H),n=strip.length;
  ctx.drawImage(hillside(),0,0);
  const train=wagon();
  for(let x=0;x<N;x++){
   const pos=x<n?strip[x]:car;
   if(over(x,pos))ctx.drawImage(train,(x-pos)*unit,0,unit,48,x*unit,89,unit,48)
  }
  if(n<N){
   const tip=n*unit;
   if(n)box(0,0,tip,H,'#ffdeb21f');
   box(tip,0,W-tip,H,'#1a1d4640');box(tip-1,0,4,H,'#67ffebb3');box(tip+1,0,1,H,'#faffde');
   poly(milk,[tip-5,0,tip+7,0,tip+1,7]);
   for(let x of [130,189])for(let y of [70,119]){
    box(x===130?x:x-9,y,10,2,amber);box(x,y===70?y:y-8,2,10,amber)
   }
  }
  canvas.setAttribute('aria-label',n<N?'灯已走过 '+n+' 格，'+where(car):'纸厂门口，'+describe(strip)+'，窗口'+(blocked(strip)?'被挡':'完整'))
 }
 Q.sugarPrint=()=>{
  const {print}=state();
  if(!print||Q.practicing())return null;
  const c=document.createElement('canvas');
  draw(c,print,0);
  c.dataset.caption='取糖口全景 · '+describe(print);
  return c
 };
 const where=car=>car<=5?'车停在左边':car>=19?'车停在右边':'车正挡着窗口';
 const printTag='<canvas width="320" height="154" role="img" aria-label="票夹里的糖箱全景" data-cnd-photo></canvas>';
 function table(){
  const key=(name,title,value='',cls='tool')=>b('cnd'+name,title,value,cls);
  return `<section class="cnd" aria-label="逆光社扫描台">
   <div class="cnd-meter"><span class="cnd-request"></span><span></span></div>
   <div class="cnd-stage">
    <div class="cnd-view">
     <div class="cnd-pane"><canvas width="320" height="154" role="img" aria-label="糖箱与绿车"></canvas></div>
     <label class="cnd-rail" for="cnd-car"><span>推车</span><input id="cnd-car" type="range" min="0" max="24" step="1" value="12"></label>
    </div>
    <div class="cnd-panel">
     <div class="cnd-parks" role="group" aria-label="车停在哪边">${key('Park','靠左',0)}${key('Park','居中',12)}${key('Park','靠右',24)}</div>
     <div class="cnd-keys">${key('Go','开灯扫图','','primary')}${key('Step','走四格')}${key('Back','退四格')}${key('Again','重新扫')}</div>
     <div class="cnd-status" role="status"></div>
     ${key('Submit','寄回票夹')}
    </div>
   </div>
   <div class="cnd-out"></div>
  </section>`
 }
 function block(r){
  if(r.id==='cndDesk')return S.guest?'<div class="cnd-return">'+printTag+'<span>玻璃板上的纸厂。回校对席可以借小车试扫。</span></div>':table();
  if(!['trnRide-8','trnBox-6'].includes(r.id))return '';
  const {print}=state();
  if(!print)return '';
  const isRide=r.id==='trnRide-8';
  const voices={'一节车变成了两节':'两张票都得我买啊？我把右边那节撕给机房的朋友，明天叫他自己来上班。',
   '没车进画面':'真替我把车开走了。站牌左边还有一盆花，原来天天被我坐在屁股底下。',
   '短了一截的绿车':'这么短，还不够我伸腿的。剩下那截我自己拿铅笔添上。',
   '比原来长的绿车':'我这儿一排座位连到墙上去啦！小枕木问你能不能把他那排也画大点。',
   '一节绿车':'窗口跟车都收下了。照片搁进票夹，关上盖，换糖的小口刚好能从上头看进去。'};
  return `<aside class="cnd-return">${printTag}<div><b>${isRide?'路由表 · 票盒合上了':'一角五 · 牙印找到了'}</b>
   <p>${isRide?voices[describe(print)]:'我把右下角放大给妹妹瞧。两个豁口，一个大一个小。她不响了，去端了碗糖来，一人分一半。'}</p>
   ${a('cndDesk','回玻璃板换一张')}${a(isRide?'trnBox-6':'trnRide-8',isRide?'看看那两个小豁口':'看看路由表的票夹')}</div></aside>`
 }

 let timer=0,active=null;
 function stop(){
  clearInterval(timer);timer=0;active=null
 }
 function printInto(out,print){
  out.innerHTML=print?`<div class="cnd-return cnd-receipt">${printTag}<div><b>票夹已收 · ${describe(print)}</b>
    <div class="choices">${a('trnRide-8','路由表收到了吗')}${a('trnBox-6','去看牙印')}${a('den','带回小屋')}${b('cndFetch','取回底稿','','jump')}</div>
    </div></div>`:'';
  if(print)draw(out.querySelector('canvas'),print,0)
 }
 function showDesk(root,s,msg=''){
  const n=s.strip.length,moving=root===active,done=n===N;
  draw(root.querySelector('.cnd-pane canvas'),s.strip,s.car);
  const rail=root.querySelector('#cnd-car');
  rail.value=s.car;rail.setAttribute('aria-valuetext',where(s.car)+'，第 '+(s.car+1)+' 档');
  const order=root.querySelector('.cnd-request'),line=request(s);
  if(order.textContent!==line)order.textContent=line;
  root.querySelector('.cnd-meter span:last-child').textContent=(done?'出片':moving?'正扫':'走灯')+'　'+n+' / 32';
  const button=name=>root.querySelector('[data-act=cnd'+name+']');
  const send=done&&!inHolder(s);
  button('Go').classList.replace(send?'primary':'tool',send?'tool':'primary');
  button('Submit').classList.replace(send?'tool':'primary',send?'primary':'tool');
  button('Go').textContent=moving?'暂停':done?'再扫一张':n?'接着扫':'开灯扫图';
  button('Submit').textContent=s.print?'再寄一张':'寄回票夹';
  button('Step').setAttribute('aria-disabled',done);
  button('Back').setAttribute('aria-disabled',!n);
  for(const node of root.querySelectorAll('[data-act=cndPark]'))node.setAttribute('aria-pressed',+node.dataset.val===s.car);
  const hint=inHolder(s)?describe(s.strip)+'。票夹里收着这张，想改就退几格。':
   done?blocked(s.strip)?'车挡住了小窗。先靠边，再扫一张。':describe(s.strip)+'。小窗拍全了，寄回去吧。':
   moving?'灯在往右走。亮线经过的地方已经印好了。':n?'灯停住了。推动车厢，再接着扫。':'把车推到一边，开灯扫图。也能每次慢走四格。';
  const status=root.querySelector('.cnd-status'),text=msg||hint;
  if(status.textContent!==text)status.textContent=text
 }
 function hydrate(el){
  const root=el.querySelector('.cnd'),s=state();
  for(const canvas of el.querySelectorAll('[data-cnd-photo]'))draw(canvas,s.print||Array(N).fill(0),0);
  if(!root)return;
  printInto(root.querySelector('.cnd-out'),s.print);showDesk(root,s);
  root.querySelector('#cnd-car').oninput=e=>move(root,'cndPark',e.target.value)
 }
 function move(root,key,val){
  if(S.guest||!root||here().id!=='cndDesk')return;
  const s=state(),n=s.strip.length;
  let say='',sent=false;
  const running=root===active;
  if(key!=='cndPark')stop();
  switch(key){
   case 'cndPark':
    if(!isPosition(+val))return;
    s.car=+val;
    if(!running)say=n===N?where(s.car)+'。已印的照片不变，开灯可以再拍。':where(s.car)+'。'+(n?'接着扫就能看出来。':'开灯扫图，或先走四格。');break;
   case 'cndGo':
    if(running)break;
    if(n===N)s.strip=[];
    active=root;
    timer=setInterval(()=>{
     if(!root.isConnected||here().id!=='cndDesk'||S.guest||S.tasks.cnd!==s){stop();return}
     if(S.hidden||document.hidden||dlg.open){leave();return}
     s.strip.push(s.car);
     if(s.strip.length===N)stop();
     persist();showDesk(root,s)
    },196);break;
   case 'cndStep':
    if(n===N){say='扫到头了，试试退四格，或重新扫。';break}
    s.strip.push(...Array(Math.min(4,N-n)).fill(s.car));break;
   case 'cndBack':s.strip.splice(Math.max(0,n-4));break;
   case 'cndAgain':s.strip=[];say=s.print?'玻璃板腾空了，寄出的照片还在。':'从左边重新开始。';break;
   case 'cndFetch':if(s.print){s.strip=s.print.slice();s.car=s.strip[N-1];say='取回票夹里那一张。退几格可以从中间改。'}break;
   case 'cndSubmit':
    if(n<N){say='还差 '+(N-n)+' 格。灯走到头再寄。';break}
    if(blocked(s.strip)){say='车挡住了取糖口。把车停靠在一边，再扫一张。';break}
    s.print=s.strip.slice();sent=true;say='路由表收好了。一角五也在等你。';break;
   default:return
  }
  S.tasks.cnd=s;persist();showDesk(root,s,say);
  if(sent){
   printInto(root.querySelector('.cnd-out'),s.print);
   focusChoice(root.querySelector('.cnd-receipt [data-go]'))
  }
 }
 function action(key,val,button){
  if(!key.startsWith('cnd'))return false;
  move(button.closest('.cnd'),key,val);return true
 }
 function leave(){
  if(!active)return;
  const root=active;stop();
  if(root.isConnected&&here().id==='cndDesk'&&!S.guest)showDesk(root,state())
 }
 Q.modules.push({block,hydrate,action,leave})
})();
