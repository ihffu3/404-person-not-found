// 五分钟站。留在三张旧网页上的都是本地链接。
(()=>{
 'use strict';
 const A='半个钟',B='蓝塑套',C='空格帽',D='小格本',F='方孔勺',K='扣子眼',P='跑掉一只',Y='画外雨';
 function post(id,site,author,at,title,text,board,tags,links){
  Q.page(id,site,title,author,at,text,{board,tags,links,skin:site==='home'?'pixel':undefined});
  return (who,time,words,refs=[])=>Q.reply(id,who,time,words,{links:refs})
 }
 for(const [id,to,words] of [
  ['wbkBox','ehtAsk','退房后，常有人来敲这扇玻璃'],
  ['wbkShift-5','ehtRide','他在车窗上写到星期几了'],
  ['wbkSleeve-4','ehtReel','钳子还咬掉过半盏灯'],
  ['srfShoal','ehtWide','散场后多放了一小段'],
  ['wbkSeat-2','ehtAsk','晚班换座时留的那几分钟']
 ])(Q.more[id]??=[]).push([to,words]);

 const ride=post('ehtRide','radio',A,'2016-11-16 06:03','报时能不能晚五分钟',
  '今天坐头班车，报星期三的时候，窗边刚写到「星」。拿手一擦，五盏灯从手心底下钻过去。我想明天多坐一站，把第三个字写完。',
  '清早来电','半个钟 夜班 早班 车窗 路灯 星期三 公共汽车 夜车',[['wbkShift-5','昨天只顾着看窗外'],['ehtReel','拿胶片给你比画']]);
 ride(F,'2016-11-16 06:17','明天你就得写四了。');
 ride(A,'2016-11-16 06:20','你怎么不提醒我，四笔画还多。');
 ride(C,'2016-11-16 10:32','上星期三谁在我那台机子上画过一辆车？还停在桌面，卸不下来。');
 ride(A,'2016-11-16 12:08','挪一挪鼠标。');
 ride(C,'2016-11-16 12:10','车开走了。司机你回来，我的鼠标呢？');

 const reel=post('ehtReel','pic',B,'2020-10-21 16:27','留在钳口的半盏灯',
  '剪了一排窄胶片，五个小孔，给柜台那位做车窗。第一回他嫌灯不亮。第二回他嫌灯都亮。第三回我把钳子递给他了。',
  '修车摊翻底片','五分钟站 胶圈 窄胶片 半盏灯 蓝塑套 门牌',[['wbkLamp-5','他当年叫我先别刮的那圈胶'],['ehtRide','有人在等车'],['ehtAsk','后来怎么关站了']]);
 reel(A,'2020-10-21 16:46','您给我剪成一排一样亮的，就分不出哪儿下车了。');
 reel(Y,'2020-10-21 17:28','我家那盏没开。怎么一晃也在里头？');
 reel(B,'2020-10-21 17:45','对楼的光，从你家玻璃里过了一趟。');
 reel(A,'2020-10-21 18:36','片子到了。有个孔正好套住那圈胶。往旁边一推，里头还藏着一行蓝字。');

 const wide=post('ehtWide','dv',D,'2021-06-06 10:26','请昨晚最后走的人来领半张银幕',
  '投在课桌上的那条河收了，白纸折到第三道，右边还有间小屋亮着。灯关了，小屋才灭。那位坐在门槛上的，片子是你带来的吗？',
  '散场以后','站头 放映 小格本 三道折痕 课桌 胶片 车窗',[['srfShoal-6','昨晚请他拿来的折纸'],['ehtReel','这排窗子眼熟吗'],['ehtBack','白纸后来寄回来了']]);
 wide(P,'2021-06-06 10:43','纸是我揣来的。还我时比原来宽了一截。');
 wide(A,'2021-06-06 10:57','我添的。座位坐满了，我在门口坐了一趟。');
 wide(D,'2021-06-06 11:16','屏幕上你那辆车，过了我的格子，怎么还往上开？');
 wide(A,'2021-06-06 11:30','我把窗台画在坡上面了。你把纸往两边抻开看看。');

 const back=post('ehtBack','press',K,'2022-04-26 17:10','关门半年，门口的玻璃有人来敲',
  '雨棚那间房如今摆着几排裁好的玻璃。有位客人照旧拿指节在上面点两下。师傅问他要多大一块，他说五分钟就行。',
  '街边小事','雨棚 五分钟站 第八个网站 门牌 旧网址 关站',[['wbkBox-5','那个人说过门牌怎么用'],['ehtWide','剪下来的纸寄回来了'],['ehtAsk','今年他又来了']]);
 back(F,'2022-04-26 18:33','我来拿饭筐。敲了半天，玻璃里头有辆小车一动不动。');
 back(A,'2022-04-26 18:51','门口那辆是我拿铅笔画的。能跑的那辆，跟着雨棚的机器一起关了。');
 back(K,'2022-04-26 19:06','我妹妹前天还问我，你怎么知道她那晚坐上了末班车。');
 back(A,'2022-04-26 19:12','我哪儿知道。我在那一页上等，每次车开到头，总有人替我把门前的灯点着。');

 const ask=post('ehtAsk','forum',D,'2023-08-16 20:36','第八个网站，有人留过它的地址吗',
  '本子上抄过七个站名。翻到封底，铅笔写着「第八个，留给下一位，五分钟」。半个钟把旧机子送到电台楼里了。插上电，车头在，后头一片黑。',
  '旧网寻物','第八个网站 五分钟站 隐藏网站 关站 死链 five.qc 残页 找回 修复旧站 半个钟 小格本',[['ehtDesk','去电台楼里试开旧站'],['ehtBack','有人来敲过门'],['ehtWide','散场时剩下半张纸']]);
 ask(A,'2023-08-16 20:40','别把车往回拖。我从前也以为，得坐回出发的地方，才算五分钟。');
 ask(C,'2023-08-16 20:54','拣出三张能点的东西。门牌、胶圈，还有一张叠得窄窄的纸。');
 ask(D,'2023-08-16 21:03','那是我画在折缝里的小手。食指伸得最长。');
 ask(K,'2023-08-17 08:25','两只蓝筐子还给食堂了。给你们搬了把有靠背的椅子。');

 const desk=post('ehtDesk','home',A,'2023-08-17 11:08','五分钟站 · 夜车停靠',
  '关站时没留底。顺着当年借出去的链接，或许还能把沿街的灯接回来。',
  '沿江大楼 · 寄放','第八个网站 第8个网站 五分钟站 five.qc 五分站 恢复 修复旧站 电台 夜车 隐藏网页 残链 谜站',[['ehtAsk','谁还记得这个站'],['ehtRide','从星期三坐过来的车']]);
 desk(K,'2023-08-17 11:23','靠背有点矮。你们谁下班晚，记得把坐垫立起来。');
 desk(B,'2023-08-17 11:46','拿小钳子给你修了三个长槽，上下都能走。');
 desk(D,'2023-08-17 12:14','那条亮线原来是一根。隔着两扇窗子，它还得接得上。');
 desk(A,'2023-08-17 12:35','我拿回头那趟试车。门先开着。');

 const pieces=[
  ['wbkBox-5',A,'公用门牌下还有一层','ehtBack','玻璃上的门牌','door'],
  ['wbkLamp-5',A,'胶圈里跑过一辆车','ehtReel','灯下的胶圈','ring'],
  ['srfShoal-6',D,'折痕往窗外又延了一格','ehtWide','课桌上的折纸','fold'],
  ['ehtAsk-1',A,'这回轮到你在窗边坐']
 ];
 // 从拨号盘进来的三页，各自的下一步都在另一家网站的原楼。
 for(const [target,,,article] of pieces)if(article)Q.pages[article].traceTo=target;
 // 身份始终随纸片走。左边的纸不一定是第一张找回来的。
 const start=[0,3,2],fit=[2,1,3],street=[2,0,1];
 const blank=()=>({freq:-1,bits:0,order:[],height:start.slice(),online:false,lamps:[],ticket:[]});
 const state=()=>S.tasks.eht||blank(),got=(d,i)=>!!(d.bits&(1<<i));
 const won=d=>d?.ticket?.length===5;
 const aligned=d=>d.bits===7&&street.every((id,i)=>d.order[i]===id&&d.height[id]===fit[id]);
 const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
 const number=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
 const keys=Object.keys(blank());
 function valid(d){
  if(!d||typeof d!=='object'||Array.isArray(d)||Object.keys(d).length!==keys.length||!keys.every(k=>Object.hasOwn(d,k)))return false;
  if(!number(d.freq,-1,2)||!number(d.bits,0,7)||d.freq<0&&!d.bits||typeof d.online!=='boolean')return false;
  if(!Array.isArray(d.order)||d.order.length>3||new Set(d.order).size!==d.order.length||
   !Array.from(d.order).every(i=>number(i,0,2))||d.order.reduce((m,id)=>m|1<<id,0)!==d.bits)return false;
  if(!Array.isArray(d.height)||d.height.length!==3||!start.every((n,i)=>number(d.height[i],0,4)&&
   (d.bits===7||n===d.height[i])))return false;
  if(d.online&&!aligned(d))return false;
  for(const sequence of [d.lamps,d.ticket]){
   if(!Array.isArray(sequence)||sequence.length>(d.online?5:0)||!Array.from(sequence).every(i=>number(i,0,2)))return false
  }
  return !d.ticket.length||won(d)
 }
 Q.goodEht=valid;
 Q.ehtRoom={blank,won,got,follow};
 for(const [i,[id,who,title]] of pieces.entries())Q.echoPlace(who,t=>valid(t.eht)&&(i===3?won(t.eht):got(t.eht,i)),id,title);
 const floors=['店门','窗口','屋顶'],names=['门牌','胶圈','折纸'];
 const clues=['退房时，玻璃上。','蓝塑套没刮掉的。','散场后，折痕里。'];
 const stops=['食堂','修车摊','雨棚','夜校','坡顶'];
 const query=['谁在敲玻璃','修车摊的照片','散场的留言'];
 const marks=['橙月','蓝星','粉花','绿叶'];
 const responses=[
  ['食堂收摊。方孔勺把两只筐倒扣在门口。','有人踩着蓝筐，往玻璃上哈了一口气。','天台晒着两条围裙。一条问另一条，明天早班？'],
  ['修车摊把最后一个轮胎挂回墙上。','蓝塑套又举起了那半盏灯。','轮圈滚过屋脊，惊起三只鸽子。'],
  ['门口那人，正捡他从前钉上去的门牌。','玻璃里闪过一辆一模一样的车。','空格帽在天台上晾拆下来的键帽。'],
  ['两把空椅子。一把放书，一把坐人。','小格本把你点的这盏也画进去了。','银幕卷起来，屋顶上多了一颗星。'],
  ['等末班的人从店里跑出来，手里还端着碗。','半个钟放下饭盒，腾出两只手朝你挥。','他摘下领口的夜光星。司机抬头，认出了站。']
 ];
 const letters=[
  '有个赶夜班的站起来，指指墙上的钟。「剩五分钟，留给下一个。」我把他那五分钟写在门牌背面。每天都有人等着坐。',
  '修车摊那位替我描圈，我顺手描了个车轮。等车开起来，一颠一颠的。刚才把胶揭掉才知道，底下压了半粒米。',
  '纸摊在窗台上，最后一格悬在半空。半个钟拿手接着，等车开过去才放下。我问他坐过几次，他说自己管着柜台，哪能跟客人抢。'
 ];
 function letter(d,i){
  if(i<3?!got(d,i):!won(d))return '';
  const [id,who,title]=pieces[i];
  const first=['第一盏在店门口，筐上果然还有两个位子。','第一盏照着玻璃。那一小片雾，我总算写完「星期三」了。','第一盏在屋顶上。还没上车，先看见了星星。'];
  const last=['车停稳，那碗面一滴也没洒。','我挥了两下手，你看见没？','司机说，星星他收到了。'];
  const note=i<3?letters[i]:first[d.ticket[0]]+last[d.ticket[4]]+' 坐到头才想起来，柜台都拆了，我也能当一回「下一个」了。你靠会儿。回程换我开。';
  return `<aside class="eht-note" data-echo-target>${Q.replyMark(id)}<b>${who} · ${title}</b><p>${note}</p>${a('ehtDesk','回五分钟站 ↗')}</aside>`
 }
 // 路面的高低和灯位都按同一张长卷计量。站内、车票和小银幕共用这一条街。
 const night='#101932',navy='#1f3056',brick='#9d5264',pale='#ffedbf',gold='#ffbd5c',
  teal='#26616b',mist='#67c7ba',deep='#332443',pink='#f38673';
 const seam=[gold,'#75dff9','#ff8eaa','#a7e596'];
 const road=[[0,122],[34,122],[62,116],[105,109],[155,109],[190,109],[242,118],[295,120],[339,120],[398,105],[450,105]];
 const pos=i=>55+85*i;
 function land(x){
  for(let i=1;i<road.length;i++){
   const [a,b]=road[i-1],[u,v]=road[i];
   if(x<=u)return Math.round(b+(v-b)*(x-a)/(u-a))
  }
  return 105
 }
 const at=(i,n)=>land(pos(i))-17-32*n;
 const north=()=>QCWorld;
 function bus(g,x,y,move=false){
  const {r,oval,p,poly}=g;
  if(move)poly('#ffd8956b',x+18,y-7,x+51,y-12,x+49,y+1,x+17,y-2);
  r(x-21,y-18,43,15,night);r(x-19,y-20,38,19,night);
  r(x-19,y-18,38,12,'#ffe0a6');r(x-18,y-19,34,1,pale);
  r(x-20,y-10,41,7,'#bc3d45');r(x-19,y-9,39,2,pink);r(x-20,y-5,41,1,gold);
  for(let i=0;i<5;i++){
   const j=x-17+i*7;
   r(j,y-16,6,6,teal);r(j+1,y-15,5,4,i===2?mist:gold);
   r(j+2,y-14,2,3,deep);p(j+2,y-14,brick)
  }
  r(x+14,y-17,5,8,navy);r(x+15,y-16,4,4,mist);
  r(x+19,y-7,2,2,pale);r(x-19,y-6,2,1,pale);
  for(const u of [-13,13]){oval(x+u,y-3,3,3,night);oval(x+u,y-3,1,1,'#8db5ae')}
  r(x-10,y-21,13,2,night);r(x-9,y-21,11,1,glassColor)
 }
 const glassColor='#89cfbc';
 function resident(g,x,y,n,motion){
  const {r,p,oval}=g;
  const cloth=['#e06b58','#2f9ca7','#6962ae','#4ca885','#bb4558'][n];
  r(x-3,y-11,7,6,deep);r(x-2,y-10,5,4,'#fab17d');r(x,y-9,1,1,deep);
  r(x-4,y-5,9,6,cloth);r(x-3,y-5,4,1,pale);
  if(n===2)r(x-5,y-12,9,2,glassColor);
  if(n===3){oval(x-3,y-11,2,2,deep);r(x-1,y-8,5,1,navy)}
  r(x+4,y-6,3,2,cloth);r(x+6,y-(motion?11:8),2,motion?6:3,'#f4b57c');
  p(x+5,y-(motion?10:8),pale)
 }
 function apartment(g,i){
  const {r,panel,line,poly,p,oval}=g,x=pos(i),y=land(x),wide=[32,26,35,31,29][i];
  const wall=[brick,teal,'#5b5083',brick,teal][i],trim=[pink,mist,'#a180a2',gold,mist][i];
  const top=y-67-(i%2)*3;
  r(x-wide-3,top,wide*2+5,y-top+6,night);
  r(x-wide-2,top+2,wide*2,y-top,wall);
  r(x+wide-8,top+3,9,y-top,deep);
  for(let j=0;j<5;j++)r(x+wide-6,top+8+j*11,5,5,navy);
  line(x-wide-4,top-1,x+wide-6,top-1,trim,2);
  r(x-wide+3,top-10,3,10,deep);r(x+wide-12,top-10,3,9,deep);
  r(x-wide+3,top-10,wide*2-13,1,night);
  for(let u=x-wide+6;u<x+wide-12;u+=4)r(u,top-6,1,6,night);
  const a=x-16,b=at(i,1);
  panel(a-4,b-11,37,23,deep,night,trim);
  for(let j=0;j<4;j++)r(a+j*8,b-8,6,15,navy);
  r(a-6,b+6,40,2,night);r(a-5,b+6,38,1,trim);
  r(x-wide-4,y-32,wide*2-1,4,deep);
  for(let u=x-wide-4;u<x+wide-8;u+=7){
   r(u,y-30,6,4,trim);r(u,y-28,6,3,(u%2)?deep:wall)
  }
  r(x-wide+2,y-24,wide*2-13,24,night);
  for(let j=0;j<4;j++)r(a+j*8,y-23,6,19,navy);
  r(x-wide+1,y-3,wide*2-10,3,deep);
  // 屋顶的笼屉、车轮、键帽、小银幕、从柜台带回家的那颗星。
  const h=at(i,2);
  if(!i){
   r(x-18,h-9,18,11,deep);r(x-16,h-8,14,2,brick);r(x-16,h-3,14,2,brick);
   r(x+13,h-9,5,9,deep);r(x+15,h-15,2,5,deep);r(x+12,h-15,10,1,deep)
  }else if(i===1){
   oval(x+14,h-3,10,10,deep);oval(x+14,h-3,7,7,brick);oval(x+14,h-3,5,5,deep);
   r(x-19,h-10,9,11,navy)
  }else if(i===2){
   for(let k=-1;k<2;k++)panel(x+12*k-5,h-9,10,9,navy,trim,night)
  }else if(i===3)panel(x-17,h-11,28,14,navy,trim,night);
  else{
   r(x-21,h-12,2,16,deep);r(x-27,h-10,14,1,deep);r(x-25,h-7,8,1,deep);
   p(x+7,h-8,gold);r(x+6,h-7,3,1,gold);p(x+7,h-6,gold)
  }
 }
 let plate;
 function skyline(){
  if(plate)return plate;
  plate=north().paperCanvas(450,168);
  const g=north().ink(plate.getContext('2d'),321),{r,p,poly,oval,line,pick,rand,glow,grad}=g;
  r(0,0,450,168,grad(0,112,night,'#483a75','#c7667b','#ffc467'));
  glow(65,30,49,'#f6bc7d60');oval(65,27,15,15,pale);oval(71,23,14,14,'#52417b');
  for(let i=0;i<71;i++)p(rand(450),rand(50),pick([pale,glassColor,'#c69eb6']));
  for(let i=0;i<24;i++)r(rand(450),24+rand(46),4+rand(30),2,'#fca69136');
  for(let k=0;k<2;k++){
   for(let x=-5;x<450;){
    const y=31+k*31+rand(34),w=6+rand(15);
    r(x,y,w,110,k?navy:'#54385a');r(x,y,w,1,k?teal:brick);
    if(rand(3)===1)r(x+3,y-7,2,7,deep);
    for(let u=x+2;u<x+w-2;u+=4)for(let j=y+3;j<114;j+=5)if(!rand(3))r(u,j,2,2,pick([mist,brick,deep,gold]));
    x+=w+2
   }
  }
  for(let i=0;i<5;i++)apartment(g,i);
  for(let x=12;x<450;x+=132){
   const y=land(x);
   r(x,y-85,3,88,night);r(x-3,y-82,9,2,night);
   line(x,y-83,x+63,y-71,deep);line(x+63,y-71,x+132,land(x+132)-83,deep)
  }
  line(-12,41,13,39,night);
  // 立交下是江面。灯光倒影在路肩底下断续接起来。
  for(let x=0;x<450;x++){
   const y=land(x);
   r(x,y,1,54,night);r(x,y,1,2,gold);r(x,y+2,1,2,brick);
   r(x,y+6,1,2,navy);r(x,y+9,1,1,mist);r(x,y+10,1,5,deep)
  }
  for(let i=0;i<275;i++){
   const x=rand(450),y=land(x)+16+rand(47);
   r(x,y,2+rand(16),1,pick([teal,deep,navy,navy,brick]))
  }
  for(let i=0;i<5;i++){
   const x=pos(i),y=land(x)+15;
   for(let q=0;q<14;q++)r(x+rand(20)-14,y+rand(34),rand(13),1,pick([brick,gold,mist]));
   poly(deep,x+19,y,x+44,y,x+35,y+5,x+34,169,x+27,169,x+26,y+5);
   r(x+28,y+5,2,33,navy)
  }
  return plate
 }
 function light(g,i,n,t=0){
  if(n==null)return;
  const {r,glow,line,oval,p}=g,x=pos(i),y=at(i,n),warm=['#ffbe55','#ffda7e','#9cf4d5'][n];
  glow(x,y,31,n===2?'#a7f3de4f':'#ffca6b42');
  if(n===2){
   r(x-17,y+7,34,1,warm);line(x-16,y+7,x-16,y-6,warm);line(x+16,y+7,x+16,y-6,warm);
   for(let j=-1;j<=1;j++){r(x+j*11-1,y-8,3,3,warm);p(x+j*11,y-9,pale)}
  }else{
   const b=y-(n?7:6);
   for(let j=0;j<4;j++){
    r(x-16+j*8,b,6,n?13:16,warm);r(x-16+j*8,b+1,6,3,pale)
   }
  }
  resident(g,x,y+(n===2?6:5),i,t>0);
  if(n===0){
   r(x-13,y,5,5,deep);r(x-14,y-1,7,1,teal)
  }
  if(n===1){r(x-18,y+6,36,2,deep);r(x-16,y+6,32,1,pale)}
  for(let j=0;j<6;j++)r(x-8+(j*5)%7,land(x)+18+j*4,6+j,1,warm)
 }
 function symbol(g,i,x,y){
  const {r,oval,poly,p}=g,v=seam[i];
  oval(x,y,10,10,night);
  if(i===0){oval(x,y,7,7,v);oval(x,y-3,5,5,night)}
  else if(i===1)poly(v,x,y-9,x+2,y-3,x+8,y-2,x+3,y+1,x+5,y+7,x,y+4,x-5,y+7,x-3,y+1,x-8,y-2,x-2,y-3);
  else if(i===2){
   for(const [u,w] of [[-4,-3],[4,-3],[-4,3],[4,3]])oval(x+u,y+w,3,3,v);
   oval(x,y,2,2,gold)
  }else{
   poly(v,x,y+4,x-8,y-4,x-2,y-4,x,y-1,x+2,y-4,x+8,y-4);
   r(x-1,y+1,3,5,v)
  }
 }
 function strip(g,n,i,d,extra=0){
  const {r,c,windowBox,label}=g,x=15+n*140;
  if(i==null){
   // 还没找回的纸片留下很浅的负影。缺口两边的路肩比负影亮。
   const need=[0,1,2].filter(j=>!got(d,j))[n-d.order.length],lit=d.freq===need;
   windowBox(x,0,140,168,()=>{
    c.drawImage(skyline(),x,0,140,168,x,0,140,168);
    r(x,0,140,168,lit?'#11324a87':'#112344a9');
    const cx=x+70,col=lit?pale:'#9fd8d5';
    for(const dx of [1,130])for(const dy of [3,154]){
     r(x+dx,dy,9,2,col);r(x+(dx<5?dx:dx+7),dy+(dy===3?0:-8),2,9,col)
    }
    g.oval(cx,60,42,42,'#10193299');g.oval(cx,60,34,34,navy);
    if(need===0){
     g.panel(cx-23,49,46,24,lit?pale:'#85aea6',pale,brick);r(cx-12,45,24,8,brick);
     r(cx-12,57,25,2,navy);r(cx-12,63,18,2,navy)
    }else if(need===1){
     g.panel(cx-23,47,46,26,teal,mist,night);g.oval(cx+6,60,18,18,brick);g.oval(cx+5,59,16,16,lit?gold:mist);g.oval(cx+5,59,11,11,navy)
    }else for(let j=-1;j<2;j++){
     const a=cx+j*16-8,b=j===0?48:45;
     g.poly(j===0?mist:col,a,b,a+16,b+(j===0?-3:3),a+16,b+32,a,b+30);
     g.line(a,b+20,a+15,b+15,navy,2)
    }
    r(cx-21,86,42,21,night);label(names[need],cx,97,15,col);
    for(let xx=x;xx<x+138;xx+=12)r(xx,land(xx),7,2,lit?gold:mist);
    g.oval(x+2,land(x),3,3,col);g.oval(x+137,land(x+140),3,3,col)
   });
   return
  }
  const j=street.indexOf(i),from=15+j*140,dy=(d.height[i]-fit[i])*13+extra;
  windowBox(x,0,140,168,()=>{
   r(x,0,140,168,night);
   c.drawImage(skyline(),from,0,140,168,x,Math.round(dy),140,168);
   symbol(g,j,x,land(from)+dy-20);
   symbol(g,j+1,x+140,land(from+140)+dy-20);
   r(x,0,1,168,'#c6e7cd44');r(x+139,0,1,168,'#c6e7cd44');
   r(x+42,0,56,21,navy);label(names[i],x+70,11,14,pale)
  })
 }
 function draw(c,d,opt={}){
  const g=north().ink(c.getContext('2d'),130),{r,label,panel}=g;
  r(0,0,450,168,night);
  if(!d.online){
   for(let n=0;n<3;n++)strip(g,n,d.order[n],d,opt.drag===n?opt.y||0:0);
   for(const [i,x] of [[0,15],[3,435]]){
    g.windowBox(i?x:0,0,15,168,()=>{
     r(0,land(x),450,3,gold);symbol(g,i,x,land(x)-20)
    })
   }
   if(opt.drag!=null){
    const x=15+140*opt.drag;
    r(x,0,140,3,gold);r(x,165,140,3,gold);
    if(opt.to!==opt.drag&&opt.to!=null)r(15+140*opt.to,0,140,168,'#a3f2cf47')
   }
   if(opt.test!=null){
    const x=opt.test;
    bus(g,x,land(x),true)
   }else if(d.order.length<3){
    bus(g,22,122,true);
    if(d.freq>=0){panel(133,137,184,25,navy,mist,teal);label(['退房玻璃','柜台照片','放映纸页'][d.freq],225,150,15,pale)}
   }
   return
  }
  g.c.drawImage(skyline(),0,0);
  for(let i=0;i<5;i++){
   if(opt.stop==null||i<=opt.stop)light(g,i,d.lamps[i],opt.stop===i?1:0);
   if(i===d.lamps.length&&opt.stop==null){
    for(let n=0;n<3;n++){
     const x=pos(i)-19,y=at(i,n)-12;
     for(const v of [0,22])r(x,y+v,37,2,pale);
     for(const v of [0,35])r(x+v,y,2,24,pale)
    }
   }
  }
  const cx=opt.x??(d.lamps.length?pos(d.lamps.length-1)+9:21);
  bus(g,cx,land(cx),opt.x!=null)
 }
 function ticket(d){
  const c=north().paperCanvas(450,204),g=north().ink(c.getContext('2d')),{r,oval,label}=g;
  r(0,0,450,204,'#ffe9bb');r(4,4,442,196,brick);r(6,6,438,192,'#ffeac3');
  label('五分钟站　·　夜车票',20,24,18,deep,'left');
  label('five.qc',305,24,16,teal);
  const view=north().paperCanvas(450,168);
  draw(view,{...d,lamps:d.ticket});
  g.c.drawImage(view,15,41,340,128);
  label(d.ticket.map(i=>floors[i]).join('　·　'),185,184,14,deep);
  for(let y=10;y<200;y+=8)r(365,y,1,5,brick);
  for(let i=0;i<5;i++){
   const y=89+i*17;
   for(let n=0;n<3;n++)oval(385+n*18,y,5,5,n===d.ticket[i]?night:'#cf9d78')
  }
  label('05',404,37,33,brick);label('换班',404,65,16,teal);
  label('留座',404,182,14,deep);
  c.dataset.caption='五分钟夜车票 · '+d.ticket.map(i=>floors[i]).join('、');return c
 }
 Q.ehtPrint=()=>S.guest||!valid(S.tasks.eht)||!won(state())?null:ticket(state());
 // 旧楼的余件没有单独的进度。翻开、挪到一半或折回都只动手中的东西，点到原链接才接回纸片。
 const handles=[['翻开门牌','翻回去'],['推开胶圈','推回去'],['掀起纸角','再展开一折','把纸叠好']];
 function source(i){
  const part=pieces[i][5];
  return `<aside class="eht-trace" data-eht-src="${i}">
   <small>补存 · 2023</small>
   <button type="button" class="eht-object" data-act="ehtTouch" data-val="${i}" aria-expanded="false">
    <canvas width="156" height="54" aria-hidden="true"></canvas><span>${handles[i][0]}</span></button>
   <span class="eht-path" hidden><small>旧链接</small>${a('ehtDesk','five.qc/'+part+'　↗')}</span>
  </aside>`
 }
 function object(card,step){
  const i=+card.dataset.ehtSrc,c=card.querySelector('canvas');
  const g=north().ink(c.getContext('2d')),{r,oval,line,poly,panel,label}=g;
  g.c.clearRect(0,0,156,54);
  if(!i){
   const w=Math.max(9,Math.round(130*Math.abs(1-2*step))),x=78-Math.round(w/2);
   r(x+2,8,w,43,'#2b2a4842');panel(x,5,w,43,step<.5?'#fbe3af':deep,pale,brick);
   if(w>87){
    if(step<.5){
     label('开机先点',73,26,15,deep);
     for(let j=0;j<5;j++)r(114+j*2,19,2,15,pale);
     poly('#fff6d8',x+w-20,47,x+w-2,32,x+w-2,47)
    }else{label('five.qc/door',80,25,14,mist);r(34,34,92,1,mist)}
    r(x+7,2,20,9,'#dbbb7ad9')
   }
  }else if(i===1){
   panel(9,4,138,45,'#256285',mist,navy);r(14,9,128,35,navy);
   label('five.qc',54,28,13,pale);r(23,35,62,1,pale);
   for(let k=0;k<3;k++)r(101,19+k*6,31-k*4,2,teal);
   const x=57+56*step;
   oval(x,27,25,24,brick);oval(x-1,26,23,23,gold);oval(x,27,20,21,'#b58059');
   oval(x,26,15,16,'#5e4f55');oval(x,26,10,11,deep);r(x-3,18,1,15,gold);
   line(82,4,87,49,'#ffe9d36b',2)
  }else{
   const w=45+Math.round(step*43),x=78-Math.round(w/2);
   r(x+2,8,w,43,'#0e224460');
   g.windowBox(x,0,w,54,()=>{
    for(let n=0;n<3;n++){
     r(x+n*43,4,43,44,n===1?'#edc991':pale);r(x+n*43,6,2,40,'#b9967f');
     for(let j=0;j<4;j++)r(x+n*43+2,14+j*8,41,1,'#94bcae');
     line(x+n*43,33-n*6,x+(n+1)*43,27-n*6,'#5181ab',2)
    }
    if(step>=1.95)label('five.qc',x+91,37,13,navy);
    else poly('#d79176',x+w-16,47,x+w-1,30,x+w-1,47)
   })
  }
 }
 function safe(btn){
  return !S.guest&&!S.hidden&&!dlg.open&&!here().viewOnly&&!here().missing&&btn?.isConnected&&
   paper.contains(btn)&&btn.getClientRects().length
 }
 function cardAt(card,i){
  return safe(card)&&names[i]&&+card.dataset.ehtSrc===i&&here().id===R[pieces[i][0]].page&&
   !!card.closest('#r-'+pieces[i][0])&&!got(state(),i)
 }
 // 敲入旧页的地址只是去找纸，不能凭记得一个门牌就领到三片。
 function follow(part){
  if(S.guest||practice||Q.practicing?.()||here().viewOnly||S.hidden||north().live()||dlg.open)return false;
  const i=pieces.findIndex((row,index)=>index<3&&row[5]===part);
  if(i<0||!pageAllowed(R[pieces[i][0]])||!pageAllowed(R.ehtDesk))return false;
  if(got(state(),i)){go('ehtDesk');return true}
  const card=paper.querySelector('.eht-trace[data-eht-src="'+i+'"]'),link=card?.querySelector('.eht-path [data-go=ehtDesk]');
  if(cardAt(card,i)&&safe(link)&&Number(card.dataset.stage)===handles[i].length-1)link.click();
  else go(pieces[i][0],{all:true});
  return true
 }
 function touch(card,i){
  if(!cardAt(card,i))return;
  const labels=handles[i],step=(Number(card.dataset.stage||0)+1)%labels.length,open=step===labels.length-1;
  const btn=card.querySelector('.eht-object'),path=card.querySelector('.eht-path');
  card.dataset.stage=step;object(card,step);path.hidden=!open;
  btn.setAttribute('aria-expanded',String(open));btn.querySelector('span').textContent=labels[step];
  if(open)path.querySelector('button').focus()
 }
 function mountSource(card){
  const i=+card.dataset.ehtSrc,button=card.querySelector('.eht-object'),path=card.querySelector('.eht-path'),to=path.querySelector('button');
  let drag,slid=false;
  object(card,0);
  button.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary||!cardAt(card,i))return;
   slid=false;
   drag={x:e.clientX,id:e.pointerId,step:+card.dataset.stage||0};
   button.setPointerCapture(e.pointerId)
  };
  button.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const t=Math.min(1,Math.abs(e.clientX-drag.x)/54);
   const n=drag.step===handles[i].length-1?0:drag.step+1;
   object(card,drag.step+(n-drag.step)*t)
  };
  button.onpointercancel=button.onlostpointercapture=()=>{if(drag){object(card,drag.step);drag=null}};
  button.onpointerup=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const {x,step}=drag;drag=null;
   // 拖出按钮也能落位。部分触屏松手后还会再派一次 click，不能把刚翻开的东西合上。
   slid=Math.abs(e.clientX-x)>=18;
   if(slid)touch(card,i);else object(card,step)
  };
  button.addEventListener('click',e=>{
   if(slid&&e.detail){e.preventDefault();e.stopImmediatePropagation()}
   slid=false
  },true);
  to.addEventListener('click',e=>{
   if(!cardAt(card,i)||!safe(to)||to.dataset.go!=='ehtDesk'||path.hidden||
    Number(card.dataset.stage)!==handles[i].length-1){e.preventDefault();e.stopPropagation();return}
   const d=state(),next={...d,bits:d.bits|1<<i,order:d.order.concat(i)};
   if(!valid(next))return;
   Q.saveAtStreet('eht',next);
   // 从近景借出的纸，带回刚才那张桌。直接误入旧楼、由地址栏来访时沿用普通网页。
   const {stack,at}=tab(),owner=stack[stack[at-1]?.id===pieces[i][3]?at-2:at-1];
   if(owner?.id==='ehtDesk'&&owner.bench==='eht'&&!north().classic()&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
    e.preventDefault();e.stopPropagation();
    go('ehtDesk',{bench:'eht',fromScene:owner.fromScene||'signalroom',fromPlace:owner.fromPlace})
   }
  })
 }
 const button=(name,text,index='',off=false,desc='')=>b('eht'+name,text,index,'tool',(off?' disabled':'')+(desc?' aria-label="'+desc+'"':''));
 function cluesAt(d){
  const i=d.freq,n=d.order.length;
  const ready=i>=0&&!got(d,i);
  const line=ready?clues[i]:n?'接回一截。再拨一处。':'旧站关了。拨一拨，找借出去的页。';
  const links=names.map((s,j)=>got(d,j)?'':a(pieces[j][0],s+' ↗',j===i?'primary':'jump')).join('');
  return `<div class="eht-ports">${ready&&n===2?'':button('Dial',i<0?'拨旧站':ready?'转一格':'再拨一次')}<span role="status">${line}</span>
   ${ready?a(pieces[i][3],query[i]+' ↗','primary'):''}</div>
   <nav class="eht-edges" aria-label="原楼"><small>直达旧楼</small>${links}</nav>`
 }
 function railText(d,i){
  const k=street.indexOf(i),diff=d.height[i]-fit[i];
  return names[i]+'，左'+marks[k]+'，右'+marks[k+1]+'。亮线'+
   (diff?'偏'+(diff>0?'低':'高')+Math.abs(diff)+'格':'已平齐')
 }
 function assembly(d){
  const rails=d.order.map(i=>`<div>${button('Up','↑',i,d.height[i]===0,railText(d,i)+'，上移')}
   <span>${names[i]}</span>${button('Down','↓',i,d.height[i]===4,railText(d,i)+'，下移')}</div>`).join('');
  return `<div class="eht-rails">${rails}</div>
   <div class="eht-swaps">${button('Swap','换左两张',0)}${button('Swap','换右两张',1)}</div>
   <div class="eht-line">${button('Try','试车')}<span>拖动纸片，拼好半边花纹，接通亮线。</span>${button('Reset','复位')}</div>`
 }
 function lamps(d){
  if(won(d)&&same(d.ticket,d.lamps)){
   return `<div class="eht-line" data-eht-park>${button('Run','坐一趟')}${button('Ticket','看夜车票')}${button('Again','重排灯光')}</div>
    <div class="eht-line" data-eht-ride hidden>${button('Prev','上一站')}${button('Next','下一站')}${button('Off','下车')}</div>`
  }
  const end=d.lamps.length===5;
  const keys=floors.map((s,i)=>button('Light',s,i,end)).join('');
  return `<div class="eht-levels">${keys}</div>
    <div class="eht-line eht-pass">${button('Undo','退一站','',!d.lamps.length)}
    ${button('Send','留给下一位','',!end,'把这五分钟留给下一位')}${won(d)?button('Cancel','保留上趟车'):''}</div>`
 }
 function dashboard(d){
  const count=d.order.length,running=won(d)&&same(d.ticket,d.lamps);
  const received=pieces.map(([id],i)=>(i===3?won(d):got(d,i))?a(id,[...names,'回程'][i]+'来信'):'').join('');
  const editing=count===3&&!d.online;
  const note=d.online?running?'车票给你留着，回程换我开。':!d.lamps.length?'给这趟车点五盏灯。':responses[d.lamps.length-1][d.lamps.at(-1)]:'';
  const desc=editing?'从左到右，'+d.order.map(i=>railText(d,i)).join('。'):d.online?'五站的灯，'+(d.lamps.map(n=>floors[n]).join('、')||'还没点亮'):'三张旧页，借回了 '+count+' 张。';
  const head=d.online?
   `<header class="eht-live"><strong><i aria-hidden="true">★</i>五分钟站</strong><span>送你一段路</span><small>${running?'five.qc':d.lamps.length+' / 5 盏'}</small></header>`:
   `<header><strong>五分钟站</strong><small>停开 · ${count} / 3 张</small></header>`;
  return `<section class="eht-desk" aria-label="五分钟站" data-mode="${d.online?running?'run':'lights':editing?'join':'seek'}">
   ${head}
   <canvas width="450" height="168" class="eht-track" role="img" aria-label="${desc}"></canvas>
   ${d.online?lamps(d):editing?assembly(d):cluesAt(d)}
   <p class="eht-say" role="status">${note}</p>${received?'<nav class="eht-letters">'+received+'</nav>':''}</section>`
 }
 function block(r){
  if(S.guest||here().viewOnly||here().missing)return '';
  const d=state();
  if(r.id==='ehtDesk')return dashboard(d);
  const i=pieces.findIndex(([id])=>id===r.id);
  return i<0?'':(i<3&&!got(d,i)?source(i):'')+letter(d,i)
 }
 // 近景和原帖共用这一台。试车撞见断口时只画车，拼片与交车才落档。
 const deskNode=()=>paper.querySelector('#r-ehtDesk .eht-desk');
 const active=root=>safe(root)&&here().id==='ehtDesk'&&root===deskNode();
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const track=root=>root.querySelector('.eht-track');
 function say(root,s){root.querySelector('.eht-say').textContent=s}
 let frame=0;
 function stop(){if(frame)cancelAnimationFrame(frame);frame=0}
 function showRoad(root){
  const area=paper.getBoundingClientRect(),bar=paper.querySelector('#web.qb-on .qb-rail');
  const top=Math.max(area.top,bar?.getBoundingClientRect().bottom||0)+6;
  const road=track(root).getBoundingClientRect();
  if(road.top<top||road.bottom>area.bottom-6)paper.scrollTop+=road.top-top
 }
 function animate(root,d,from,end,time,route){
  stop();
  const c=track(root),start=performance.now(),motion=!north().still();
  function tick(now){
   if(!active(root))return;
   const step=motion?clamp((now-start)/time,0,1):1;
   const x=Math.round(from+step*(end-from));
   if(!d.online)draw(c,d,{test:x});
   else if(route==='open')draw(c,d,{x,stop:clamp(Math.floor((x-40)/85),-1,4)});
   else if(route==='stamp')draw(c,d,{x});
   else draw(c,d,{x,stop:route});
   frame=step<1?requestAnimationFrame(tick):0
  }
  tick(start)
 }
 function run(root,d,end=428){
  animate(root,d,21,end,d.online?3900:260+end*2,'open')
 }
 // 交车时看完全程。自己坐车则一站一停，等坐在窗边的人把话说完。
 function rideStop(root,d,key){
  if(track(root).dataset.ticket)return;
  const parked=root.querySelector('[data-eht-park]'),cab=root.querySelector('[data-eht-ride]');
  const prev=cab.querySelector('[data-act=ehtPrev]'),next=cab.querySelector('[data-act=ehtNext]');
  const old=Number(root.dataset.stop??-1);
  if(key==='ehtOff'&&old>=0){
   stop();cab.hidden=true;parked.hidden=false;delete root.dataset.stop;
   draw(track(root),d);say(root,'到站了。小格本给你留了一扇靠窗的位子。');
   parked.querySelector('[data-act=ehtRun]').focus({preventScroll:true});showRoad(root);return
  }
  if(key==='ehtRun'?old!==-1:old<0)return;
  const n=key==='ehtNext'?old+1:key==='ehtPrev'?old-1:0;
  if(!number(n,0,4))return;
  parked.hidden=true;cab.hidden=false;root.dataset.stop=n;
  prev.disabled=!n;next.disabled=n===4;
  animate(root,d,old<0?21:pos(old)+8,pos(n)+8,420,n);
  say(root,'第'+(n+1)+'分钟 · '+stops[n]+'　'+responses[n][d.ticket[n]]);
  const focus=key==='ehtPrev'&&n?prev:n===4?cab.querySelector('[data-act=ehtOff]'):next;
  focus.focus({preventScroll:true});showRoad(root)
 }
 function tryRide(root,d){
  for(let j=0;j<3;j++){
   const id=d.order[j],x=j*140+15;
   if(id!==street[j]){
    say(root,'车到不了下一截。断口是半个'+marks[j]+'，'+names[id]+'左边却是'+marks[street.indexOf(id)]+'。');
    run(root,d,Math.max(21,x-23));return
   }
   const diff=d.height[id]-fit[id];
   if(diff){
    say(root,'车轮卡在'+names[id]+'前。这张的亮线比路口'+(diff<0?'高':'低')+'了'+Math.abs(diff)+'格。');
    run(root,d,Math.max(21,x-23));return
   }
  }
 }
 function move(root,k,i,delta=0){
  if(!active(root))return;
  const before=state(),d={...before,order:before.order.slice(),height:before.height.slice(),lamps:before.lamps.slice()};
  const ready=won(d)&&same(d.lamps,d.ticket);
  let words='',next=k;
  if(!d.online){
   if(k==='ehtDial'&&d.bits!==7){
    do{d.freq=(d.freq+1)%3}while(got(d,d.freq))
   }else if(d.bits!==7)return;
   else if((k==='ehtUp'||k==='ehtDown')&&number(i,0,2)){
    d.height[i]+=k==='ehtUp'?-1:1;
    if(d.height[i]===0||d.height[i]===4)next=k==='ehtUp'?'ehtDown':'ehtUp'
   }else if(k==='ehtSlide'&&number(i,0,2)&&number(delta,-4,4)){
    d.height[i]=clamp(d.height[i]+delta,0,4);
    if(d.height[i]===before.height[i]){draw(track(root),d);return}
   }else if(k==='ehtSwap'&&number(i,0,1)){
    [d.order[i],d.order[i+1]]=[d.order[i+1],d.order[i]]
   }else if(k==='ehtTrade'&&number(i,0,2)&&number(delta,0,2)&&i!==delta){
    [d.order[i],d.order[delta]]=[d.order[delta],d.order[i]]
   }else if(k==='ehtReset'){
    d.height=start.slice();words='三张纸各自回到了槽口。'
   }else if(k==='ehtTry'){
    if(!aligned(d)){tryRide(root,d);return}
    d.online=true;next='ehtLight';words='路通了。点五盏灯送晚班车。'
   }else return
  }else if(k==='ehtLight'&&number(i,0,2)&&d.lamps.length<5){
   d.lamps.push(i);if(d.lamps.length===5)next=won(d)&&same(d.lamps,d.ticket)?'ehtRun':'ehtSend'
  }else if(k==='ehtUndo'&&!ready&&d.lamps.length){
   d.lamps.pop();if(!d.lamps.length)next='ehtLight'
  }else if(k==='ehtAgain'&&ready){d.lamps=[];next='ehtLight'}
  else if(k==='ehtCancel'&&won(d)&&!ready){d.lamps=d.ticket.slice();next='ehtRun'}
  else if(k==='ehtSend'&&!ready&&d.lamps.length===5){
   d.ticket=d.lamps.slice();words='夜车开了。窗口给你留了一张票。';next='ehtRun'
  }else if(ready&&['ehtRun','ehtPrev','ehtNext','ehtOff'].includes(k)){rideStop(root,d,k);return}
  else if(k==='ehtTicket'&&ready){
   stop();
   const c=track(root),show=!c.dataset.ticket;
   if(show){
    const image=ticket(d);c.dataset.ticket='1';c.height=image.height;
    c.getContext('2d').drawImage(image,0,0);c.setAttribute('aria-label',image.dataset.caption);
    say(root,image.dataset.caption)
   }else{
    delete c.dataset.ticket;c.height=168;draw(c,d);
    c.setAttribute('aria-label','五站的灯，'+d.ticket.map(n=>floors[n]).join('、'));
    say(root,'车停在站上，随时可以走。')
   }
   const ticketKey=root.querySelector('[data-act=ehtTicket]');
   ticketKey.textContent=show?'看街景':'看夜车票';
   root.querySelector('[data-act=ehtRun]').hidden=show;
   showRoad(root);
   return
  }else return;
  if(!valid(d))return;
  // 保存后才播放车辆驶出的几帧，随时离开也不会丢失最后点亮的窗。
  const area=paper.getBoundingClientRect();
  stop();Q.saveAtStreet('eht',d,false);refresh();
  const refreshed=deskNode();
  if(!refreshed)return;
  if(words)say(refreshed,words);
  const target=refreshed.querySelector('[data-act="'+next+'"][data-val="'+i+'"]:enabled')||
   refreshed.querySelector('[data-act="'+next+'"]:enabled')||
   next==='ehtDial'&&refreshed.querySelector('.eht-ports [data-go]');
  if(target){
   target.focus({preventScroll:true});
   const point=target.getBoundingClientRect();
   if(point.top<area.top||point.bottom>area.bottom)target.scrollIntoView({block:'nearest'})
  }
  if(d.online||!target||k==='ehtTry')showRoad(refreshed);
  if(k==='ehtSend')run(refreshed,d);
  if(k==='ehtLight'){
   const n=d.lamps.length-1;animate(refreshed,d,n?pos(n-1)+9:21,pos(n)+9,330,'stamp')
  }
 }
 function mount(root){
  const c=track(root),d=state();
  draw(c,d);
  const xy=e=>{
   const z=c.getBoundingClientRect(),x=(e.clientX-z.left)*450/z.width,y=(e.clientY-z.top)*168/z.height;
   return {x,y,n:clamp(Math.floor((x-15)/140),0,2)}
  };
  if(d.bits!==7){
   c.onclick=e=>{
    if(!active(root))return;
    const n=xy(e).n;
    if(n<d.order.length)return;
    root.querySelectorAll('.eht-edges [data-go]')[n-d.order.length]?.click()
   };
   return
  }
  if(d.online){
   if(d.lamps.length<5)c.onclick=e=>{
    if(!active(root))return;
    const {x,y}=xy(e),n=d.lamps.length,which=clamp(Math.round((at(n,0)-y)/32),0,2);
    if(Math.abs(x-pos(n))>30||Math.abs(y-at(n,which))>17){
     say(root,'车停在第 '+(n+1)+' 栋前。点亮白框里的任意一格。');return
    }
    move(root,'ehtLight',which)
   };
   return
  }
  let drag,selected=-1;
  c.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary||!active(root))return;
   stop();drag={...xy(e),id:e.pointerId};
   c.setPointerCapture(e.pointerId);draw(c,d,{drag:drag.n})
  };
  c.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const {n,y}=xy(e),idx=d.order[drag.n];
   draw(c,d,{drag:drag.n,to:n,y:n===drag.n?clamp(y-drag.y,-13*d.height[idx],13*(4-d.height[idx])):0})
  };
  c.onpointercancel=c.onlostpointercapture=()=>{if(drag){drag=null;draw(c,d)}};
  c.onpointerup=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const {n,y}=xy(e),first=drag.n,dy=Math.round((y-drag.y)/13);drag=null;
   if(n!==first)move(root,'ehtTrade',first,n);
   else if(dy)move(root,'ehtSlide',d.order[n],clamp(dy,-4,4));
   else if(selected!==-1&&selected!==n)move(root,'ehtTrade',selected,n);
   else{
    selected=selected===n?-1:n;
    draw(c,d,selected<0?{}:{drag:n});say(root,selected<0?'':'再点一张就能换位，或向上、向下拖。')
   }
  }
 }
 function hydrate(el){
  if(S.guest||el!==paper||here().viewOnly||here().missing)return;
  const root=deskNode();if(root)mount(root);
  for(const card of el.querySelectorAll('.eht-trace'))mountSource(card)
 }
 function action(k,val,btn){
  if(!k.startsWith('eht'))return false;
  if(!safe(btn)||btn.dataset.act!==k||btn.disabled||btn.dataset.val!==val)return true;
  if(k==='ehtTouch'){touch(btn.closest('.eht-trace'),+val);return true}
  if(k!=='ehtSlide'&&k!=='ehtTrade'&&btn.closest('.eht-desk'))move(btn.closest('.eht-desk'),k,+val);
  return true
 }
 Q.modules.push({block,hydrate,action,leave:stop})
})();
