// 雨棚网吧的零号机。地址都在栖川内部解析，复原的书签只放在这台虚构电脑里。
(()=>{
 'use strict';
 const A='半个钟',B='蓝塑套',C='空格帽',K='扣子眼',Rte='路由表',F='方孔勺',Y='画外雨',P='三号机',M='三块五',D='打孔纸';
 const choices={
  study:['补一堂鼠标课','arcRule','那把椅子留给错过夜课的人。'],
  car:['坐一趟键帽车','typRide','最大的空格键又能坐两个人了。'],
  rain:['给雨兜开窗','pktPlay','电子宠物的饭盒又挪回了窗台。']
 };
 paths.wbkSeat='u.wind/yp0';
 retiredLinks.set('u.wind/ypo',{site:'home',to:'wbkDesk',why:'雨棚的旧门牌印得浅。末尾那个圈，隔着卡套看准了吗？',label:'回资料室照一照旧卡'});
 function post(id,site,title,author,at,text,board,tags,links,skin){
  Q.page(id,site,title,author,at,text,{board,tags,links,skin});
  return (who,time,words,exits=[])=>Q.reply(id,who,time,words,exits)
 }
 const joins=[
  ['arcRule-3','wbkAsk','暖壶边那台为什么没贴号'],
  ['pktPlay-8','wbkBox','窗上留下来的那张纸'],
  ['arcNew-3','wbkLamp','小票底下压着一张蓝卡']
 ];
 for(const [from,to,title] of joins)(Q.more[from]??=[]).push([to,title]);
 const kept=t=>owns(choices,t.wbk?.saved);
 Q.echoPlace(C,kept,'arcRule-3','雨棚又添了个开机就能点的书签');
 Q.echoPlace(K,kept,'pktPlay-8','窗口收到一张从零号机打出来的小票');

 const ask=post('wbkAsk','forum','暖壶边上那台机，四个人用过怎么一刻钟都没走',A,'2008-04-26 21:11',
  '我替夜班看半个钟，明明有人来过。一个点鼠标，两个背着手笑，还有一个拿暖瓶压卡片。挨个问，四个都说没动过键盘。月底要报上机时长，我把这笔写哪儿？',
  '机房互助','雨棚网吧 暖瓶 零号机 上机小票 下机 时间 夜校',[['arcRule-3','那台机子留给谁'],['wbkDesk','柜台卡背后印着一扇门']]);
 ask(F,'2008-04-26 21:16','背手的是我。对着一桌子的碗，我把手放出来就想给人收走。');
 ask(C,'2008-04-26 21:18','数数键盘。你站到门外数，免得转到柜台背后把收银那把也数上。');
 ask(A,'2008-04-26 21:27','十二台，十一把。少一把我上哪儿找去？');
 ask(C,'2008-04-26 21:31','不用找。库房墙上那个相框里钉着呢。倒过来是张菜单。');
 ask(Rte,'2008-04-26 22:04','扫了一眼账本，半个钟那一栏还空着。你今天自己拣了几回对子？');
 ask(A,'2008-04-26 22:07','掌柜的说这项归备课。');
 ask(P,'2014-12-20 17:30','怪不得老榜上有人叫开水。我把暖壶拿开，机器底下正贴着一张夜校招贴。',[['arcNew','我在分数上纠缠了半宿']]);

 const lamp=post('wbkLamp','pic','塑封的卡要平放，别拿热瓶子压',B,'2008-04-27 11:05',
  '早上来取蓝卡，十张卷了九张。有人拿茶杯压外圈，水汽一路往里跑。卡上的小字起了泡，朝灯一举，能看见卡背的两排字在游泳。',
  '柜台照片','塑封 蓝套 透光 冷裱 报亭 翘边',[['wbkAsk','是谁拿暖瓶压卡片'],['wbkDesk','翻看当年剩下的那张']]);
 lamp(M,'2008-04-27 11:34','我这儿两本字典借你一本。夹在「雨」和「棚」中间，用不着书签。');
 lamp(B,'2008-04-27 11:41','两页隔得有点远，劳驾把另一本也拿来。');
 lamp(D,'2008-04-27 12:06','我在废纸里挑了十二片透明的。四个角要不要打圆？');
 lamp(B,'2008-04-27 13:50','打吧。留一片尖的，我刮桌上那摊胶用。');
 lamp(A,'2008-04-27 20:09','刮之前能不能先过来看看，卡上那一圈胶跟末尾那个小圆圈重在一起了。');
 lamp(Y,'2009-03-21 10:22','交换一下，你这张圆圈匀称。我那张正中多了条杠，昨晚反过来一照才瞧见。');

 const list=post('wbkLines','press','从一台没有键盘的电脑开始上夜校',M,'2011-01-05 06:35',
  '晚报「门口那把椅子」征集。雨棚的机子从一排排过去，一直数到十一。靠门额外摆的这台，有人管它叫暖壶，有人管它叫零号。开机后只有一扇小窗，排队的人拿鼠标点开一张图，学怎么关上，再把位置让给后一个。',
  '报亭来稿','雨棚 零号机 老网址 上机卡 鼠标课 书签',[['arcRule','当时那节课还在'],['wbkDesk','资料室收下的旧物']]);
 list(A,'2011-01-05 09:03','剪下来了。拿到修车摊上塑了两面，背面空的，问人家要了一小截油笔写开机顺序。');
 list(B,'2011-01-05 09:08','我就是站你旁边那个人。明天再过来，看我在背面给你加了一道什么。');
 list(A,'2011-01-06 14:42','一条撕口。您怎么知道我写了一半就写错了。');
 list(M,'2019-08-21 16:57','夹在剪报里的照片掉出来一张。我总以为那台机器前面有把凳子，放大才知道是两只倒扣的蓝筐。');
 list(K,'2019-08-21 18:14','两只筐一样高。那天我妹妹坐一只，另一只摆她的书包。');

 const box=post('wbkBox','forum','雨棚退房，玻璃上第二张纸谁的',K,'2021-10-10 16:37',
  '值班表揭下来，里头还贴着一张。朝街那面晒得没了颜色，左上角一小块让胶布盖住，揭开看，写着「开机先点」。后面呢？',
  '打烊清单','机房 雨棚 旧书签 纸条 电子宠物 网址导航',[['pktPlay-8','关到半截的那扇窗'],['wbkLines','报亭把另外一面登过'],['wbkDesk','还有一张柜台卡没褪干净']]);
 box(C,'2021-10-10 16:46','我家小孩说后头是个圆。让他画，画了一辆空格车。');
 box(B,'2021-10-10 16:52','长方的还是方的？我留着当年印废的一张。要是长方的，最后那个圈圈是我拿针描过的。');
 box(K,'2021-10-10 17:01','短边两指，长边塞进鼠标底下刚好。');
 box(Y,'2021-10-10 17:23','我有张那天门口的照片。小黑板上写着上网卡丢了不补，底下写着这台不用卡。');
 box(A,'2021-10-10 17:42','背面的门牌是大家共用的。用它进来，没装过键盘的人也可以给自己留一枚书签。');
 box(C,'2021-10-10 20:39','机器搬走了，卡交到北栈。那两个筐你们说留给谁好？最长那辆车后面卡得下一个。',[['typRide','家里的新车站']]);

 const desk=post('wbkDesk','room','雨棚网吧上网卡　·　旧网址修复台',B,'2023-04-27 09:16',
  '翻到背面，开底灯看清末尾的圆圈。试试旧地址，给零号机挑一枚开机书签。',
  '北栈旧物桌','上网卡 上往卡 上網卡 网吧卡 舊網址 旧网址 网址导航 老网址 死链 失效链接 雨棚网吧 卡套 透明卡 短网址 修复书签 零号机 0号机',[['wbkLamp','塑封那天拍的照片'],['wbkAsk','没走掉的那一刻钟'],['wbkBox','玻璃上那张纸']]);
 desk(A,'2023-04-27 09:51','柜台留给我看半个钟。等我明白怎么回事，连同学在门口买的那根冰棒都吃完了。');
 desk(B,'2023-04-27 10:18','同一套字模，数字中间有斜杠，字母中间留白。有人在灯底下看也分不清，卡下边另抄了一份。');
 desk(C,'2023-04-27 12:07','以前没装键盘，印错就得整叠送回去。现在能打字，末尾改一位，敲回车。');
 desk(D,'2023-04-27 16:54','窗边收拾好了留个空位，让晚到的人也能坐一下。');

 const seat=post('wbkSeat','home','雨棚零号机　·　暖壶旁的收藏夹',C,'2023-04-27 10:43',
  '当年的开机小窗只放得下一枚书签。哪张留在最上头，下一位坐下来就能看到哪张。今天你来挑。',
  '公用机还原页','零号机 暖壶柜台 收藏夹 开机书签',[['wbkDesk','回去看看小卡'],['wbkBox','交钥匙那天下午'],['arcVisit','柜台前的三把椅子']],'pixel');
 seat(F,'2023-04-27 11:16','先让我学一遍关窗。昨儿到别人家点菜，不小心把人家桌面上七扇窗全关了。');
 seat(A,'2023-04-27 12:03','赶晚班的进来自己坐，我用两只筐给你们占了个连座。');
 seat(K,'2023-04-27 18:10','给窗沿留三根指头宽，笨爪子伸出来，够得着那枚小星星。');
 // 故意保留报亭的另一条入口。知道旧页去处的人可以直接来坐。
 (Q.more['wbkLines-5']??=[]).push(['wbkSeat','给书包占的座位还在']);
 Q.people[A]={id:'wbkShift',ico:'pc',sig:'等我半个钟，替完班就来。',online:'每回换班前后那一小段',hobby:'在旧日历上写零碎的时间，翻面练点鼠标',friends:[C,F,K,B],avatars:['2008 缺了一块的表盘','2011 两只蓝筐子','2021 暖壶旁的小星星']};
 Q.people[B]={id:'wbkSleeve',ico:'image',sig:'先留一条边，日后才有地方拆。',online:'修车摊收了打气筒以后',hobby:'给纸片塑封，收集没有撕干净的旧胶带',friends:[A,D,M,Y],avatars:['2008 雨滴卡套','2016 小灯底下的圆角','2023 有斜纹的蓝卡']};
 Q.doorbell.wbkShift=['我去接一下开水。替我数数这一排有几把键盘？','点了一遍，靠门有一把长得像菜单。','你看见啦？我还拿它点过一碗面，敲两下回车是加两颗蛋。','wbkAsk-4','键盘装进相框了'];
 Q.doorbell.wbkSleeve=['薄的硬的都有，想往里头夹哪样东西？','想夹一场雨，能不能给我封得严一点？','你来晚了半步。我刚把这边口子封完，一粒泡泡在里面自己下起雨了。','wbkLamp-3','那十二片透明的东西'];
 const shift=post('wbkShift','home','半小时里能做多少事',A,'2008-04-25 23:04',
  '替人看柜台。头五分钟学开机器，后五分钟找挂钥匙的钉子。剩下二十分钟，排队的人教我怎么把我自己关掉的那一页再打开。',
  '换班本','半个钟 网吧 小票 暖壶 夜校',[['wbkAsk','第二天多出一台'],['arcKey','交班的那位']],'pixel');
 shift(C,'2008-04-25 23:21','钉子还在。跟着你肩上的帆布包一道下班了。');
 shift(A,'2008-04-25 23:32','果然。去时包上没这个洞。');
 shift(A,'2011-01-07 17:30','我把两把座位搬到屋里，校对的同志过来，硬往椅子背后找一张表。还好他没掀，里头装的全是菜。');
 shift(F,'2011-01-07 19:13','菜是我的，筐也是。明早把上头两张报纸拿掉，给它们透透气。');
 shift(A,'2016-11-15 11:05','下午班换早班，天还没亮就开始坐车。在车窗上练着写今天星期几，窗外一盏灯一盏灯划过去。');
 shift(A,'2021-10-10 21:16','柜台那颗星亮了好多年，今天掀开才知道是块夜光贴纸。现在贴在我家门口，上楼就认得。');

 const sleeve=post('wbkSleeve','home','橡皮擦一遍，能装下两天的事',B,'2008-04-21 13:55',
  '小外甥拿来一张课表，问能不能每天下午放学就把今天擦掉。我给课表裹了层蓝边，水笔在上头写，手心一抹能抹到明天。',
  '修车摊后座','蓝塑套 冷裱 修车 胶布 卡角',[['wbkLamp','这些卡没躲过热水'],['wbkDesk','十几年后替它们开灯']],'lotus');
 sleeve(D,'2008-04-21 14:16','这法子省事。昨天课表上的手工课今天还在，你外甥抱了两回纸板箱来找我。');
 sleeve(B,'2011-04-21 17:06','今年拿来一张校运会名单，让我先别封上，等他看完最后一棒再来写。');
 sleeve(M,'2011-04-21 18:04','开口向下就行。下小雨拿报纸挡一下，上回胶下面粘了两排铅字。');
 sleeve(B,'2016-08-30 19:27','打圆角用的小铁钳弹簧松了。按完一张松一下手，大拇指底下正好长出一颗小月牙。');
 sleeve(B,'2023-04-26 21:01','外甥把他第一张课表带回来了。那天的手工课还没擦掉，问他才知道当时那只箱子，拆开来做了一扇教室门。');

 const ink='#263354',sky='#85d9ea',ocean='#256994',aqua='#52bdad',hot='#c95340',gold='#ffcc61',ivory='#fff5d6',royal='#475593',rustic='#b36655';
 function card(g,x,y){
  g.box(x,y,24,17,ink);g.box(x+1,y+1,22,15,sky);g.box(x+1,y+3,22,4,ocean);
  g.box(x+3,y+4,9,1,ivory);g.box(x+3,y+10,11,1,ink);g.box(x+3,y+13,8,1,ink);
  g.dot(x+18,y+11,3,3,ink);g.dot(x+18,y+11,2,2,gold);g.line(x+16,y+13,x+20,y+9,hot)
 }
 function flask(g,x,y){
  g.box(x+3,y,5,4,ink);g.box(x+1,y+3,9,13,ink);g.box(x+2,y+4,7,11,hot);
  g.box(x+3,y+5,2,6,gold);g.box(x+1,y+13,8,1,ink);g.box(x+9,y+5,4,2,ink);
  g.box(x+9,y+10,4,2,ink);g.box(x+12,y+6,1,5,ink);g.box(x+4,y+7,4,3,ivory)
 }
 function sparkle(g,x,y){
  g.poly(ink,[x,y-8,x+3,y-3,x+9,y-2,x+5,y+2,x+6,y+8,x,y+5,x-6,y+8,x-5,y+2,x-9,y-2,x-3,y-3]);
  g.poly(gold,[x,y-6,x+2,y-1,x+6,y-1,x+3,y+2,x+4,y+5,x,y+3,x-4,y+5,x-3,y+2,x-6,y-1,x-2,y-1]);g.box(x-1,y-1,2,2,ivory)
 }
 Q.portrait('缺了一块的表盘',g=>{
  g.dot(16,16,13,13,ink);g.dot(16,16,11,11,ivory);g.poly(royal,[16,16,16,5,27,11]);
  for(let a=0;a<12;a++)g.box(15+9*Math.sin(a*Math.PI/6),15-9*Math.cos(a*Math.PI/6),2,2,ocean);
  g.line(9,16,16,16,ink,2);g.line(16,16,16,22,hot,2);g.dot(16,16,1,1,gold)
 });
 Q.portrait('两只蓝筐子',g=>{
  for(const [x,y] of [[2,6],[13,15]]){
   g.box(x,y,17,13,ink);g.box(x+1,y+1,15,11,ocean);g.box(x+1,y+1,15,2,sky);
   for(let j=3;j<15;j+=4)g.box(x+j,y+4,2,6,ink);g.box(x+6,y+3,6,2,gold)
  }
 });
 Q.portrait('暖壶旁的小星星',g=>{g.box(0,22,32,8,ocean);g.box(0,24,32,2,sky);flask(g,2,7);sparkle(g,22,14)});
 Q.portrait('雨滴卡套',g=>{
  g.box(6,3,20,26,ink);g.box(7,4,18,24,ocean);g.box(8,6,16,20,sky);g.box(12,5,8,2,ink);
  g.poly(royal,[16,9,21,18,20,23,13,24,10,19]);g.dot(16,19,4,4,aqua);g.line(17,15,19,18,ivory)
 });
 Q.portrait('小灯底下的圆角',g=>{
  g.poly(gold,[13,10,19,10,30,27,2,27]);g.box(11,3,10,7,ink);g.box(12,4,8,5,hot);
  g.box(10,9,12,2,ivory);g.box(8,21,16,5,ink);g.box(10,19,12,7,ink);g.box(10,21,12,4,sky);g.box(13,22,7,1,ocean)
 });
 Q.portrait('有斜纹的蓝卡',g=>{g.poly(ocean,[1,9,18,3,30,17,6,28]);card(g,4,8);g.line(10,21,18,11,ivory)});
 function kiosk(c,light=false){
  const g=art(c,160,70),{box,line,dot,pt,poly,grad}=g;
  grad(0,70,...(light?['#ffdf9e','#ffb97c','#ac6783']:['#193964','#456fb0','#57a8bd']));
  for(let i=0;i<10;i++){
   const x=i*18-4,y=16+((i*37)%13);
   box(x,y,18,30,i%2?royal:ocean);box(x+5,y-3,7,3,royal);
   for(let u=0;u<6;u++)box(x+2+u%3*5,y+4+(u>2?7:0),3,4,(u+i)%3===1?gold:ink)
  }
  box(0,42,160,28,'#32679a');box(0,43,160,2,sky);
  for(let i=0;i<60;i++){
   const x=(i*57)%158,y=(i*17)%42;
   line(x,y,x-1,y+3,'#d5ffff80');
   if(i%2)box(x,45+i%23,4+i%9,1,i%3?sky:gold)
  }
  box(22,12,116,42,ink);box(25,20,110,29,'#895271');box(28,22,103,26,'#653f64');
  for(let x=31;x<130;x+=13){box(x,21,3,25,'#493659');box(x,24,1,17,'#b27981')}
  for(let x=16;x<144;x+=16){
   poly('#176370',[x+4,7,x+20,7,x+16,16,x,16]);poly('#3baf9d',[x+4,7,x+12,7,x+8,16,x,16]);
   box(x,15,16,5,ink);box(x,15,8,4,aqua);box(x+9,15,7,4,'#1d6e77');
   box(x+2,19,4,1,aqua);box(x+10,19,4,1,'#1d6e77');box(x+7,8,6,1,sky)
  }
  box(20,5,128,2,ink);box(26,5,114,1,sky);
  box(47,24,27,19,ink);box(48,25,25,17,'#c58d68');box(48,25,24,15,ivory);
  box(50,26,19,13,ocean);box(51,27,17,10,light?gold:sky);
  box(54,29,12,5,ivory);box(54,29,12,1,royal);box(64,29,2,1,hot);pt(70,38,'#268966');
  box(55,42,10,2,ivory);box(52,44,18,1,ink);box(76,42,5,3,ink);box(76,42,4,2,ivory);
  line(79,42,75,39,ink);flask(g,33,29);
  box(24,45,108,9,ink);box(25,46,106,1,gold);box(27,48,102,3,rustic);
  for(const x of [42,66]){
   box(x,51,21,13,ink);box(x+1,52,19,10,ocean);box(x+1,52,19,2,sky);
   for(let i=0;i<3;i++)box(x+4+i*5,55,2,6,ink)
  }
  box(101,23,22,28,ink);box(102,24,20,25,light?'#f4a869':'#36678f');box(111,24,1,26,ink);
  box(103,25,6,3,ivory);line(120,26,114,34,light?ivory:sky);box(114,38,2,2,gold);
  box(97,53,30,3,ink);box(98,53,28,1,'#dad2c2');
  if(light){sparkle(g,90,31);box(47,61,18,1,'#ffe3ab')}
  else{box(84,27,12,8,ivory);box(86,29,8,1,hot);box(86,32,6,1,ocean)}
 }
 function reverse(c,light){
  const g=art(c,160,70),{box,line,dot}=g;
  box(0,0,160,70,light?'#ffe6ab':'#86bed0');
  for(let j=1;j<70;j+=3)box(0,j,160,1,'#25567422');
  box(0,4,160,10,ink);
  for(let i=0;i<9;i++){
   box(10+i*9,20,7,5,ink);box(11+i*9,21,5,3,light?gold:sky)
  }
  for(let i=0;i<22;i++)box(10+3*i,34,1+i%2,15,ink);
  box(10,54,55,2,ocean);box(10,59,43,2,ocean);
  // 印刷字模的斜杠在背光时才能辨认，字样也在卡下转录。
  dot(121,39,27,27,ink);dot(121,39,25,25,light?ivory:sky);
  dot(121,39,12,18,ink);dot(121,39,8,14,light?ivory:sky);
  if(light){line(111,51,128,24,hot,4);line(112,52,129,25,ink,2)}
  else for(let i=0;i<15;i++)line(96+i*3,30,105+i*3,45,'#94bccaad',3);
  line(103,20,113,15,'#ffffffbb',2);line(139,56,145,48,'#ffffff99',2);
  line(87,40,92,40,ink,2);line(89,36,92,40,ink);line(89,44,92,40,ink)
 }
 function state(){
  const s=(S.guest?null:S.tasks.wbk)||{};
  return {reverse:s.reverse===true,lit:s.lit===true,saved:owns(choices,s.saved)?s.saved:''}
 }
 function film(s){
  const side=s.reverse?'背面':'正面',on=s.lit?'亮':'灭';
  const note=s.reverse?(s.lit?'圆圈中间有道斜杠。数字 0 才有这一笔。':'胶带压住了圆圈。试试把底灯打开。'):
   (s.lit?'柜台上的星星亮了。翻到背面看看印字。':'柜台前有两只蓝筐。门牌印在卡的另一面。');
  return `<section class="wbk-desk" aria-label="雨棚旧卡">
   <div class="wbk-table">
    <div class="wbk-holder">
     <div class="wbk-id"><b>雨棚　YP / 08</b><span>${side} · 底灯${on}</span></div>
     <canvas width="160" height="70" data-wbk-picture="${s.reverse?'back':'shop'}" role="img" aria-label="${note}"></canvas>
     <div class="wbk-tools">${b('wbkTurn','查看背面','','tool','aria-pressed="'+s.reverse+'"')}${b('wbkLight','透光底灯','','tool','aria-pressed="'+s.lit+'"')}</div>
    </div>
    <div class="wbk-door"><b>试试这个旧门牌</b>
     <samp>u.wind/yp<span>${s.reverse&&s.lit?'0':'?'}</span></samp>
     <div class="wbk-try">${b('wbkOpen','字母 O ↗','o')}${b('wbkOpen','数字 0 ↗','0')}</div>
     <p class="wbk-hint" role="status">${note}</p>
    </div>
   </div>
   ${s.saved?`<div class="wbk-kept">零号机留着「${choices[s.saved][0]}」。${a('wbkSeat','去换书签')}</div>`:''}
  </section>`
 }
 function shelf(s){
  const row=choices[s.saved];
  return `<section class="wbk-shelf" aria-label="柜台收藏夹">
   <div class="wbk-shop">
    <canvas width="160" height="70" data-wbk-picture="lit" role="img" aria-label="蓝雨棚下的开机小窗，暖瓶和一颗星"></canvas>
    <div class="wbk-list"><b>第 00 号机　·　免计时</b>
     ${Object.entries(choices).map(([key,[name]])=>b('wbkSave',name,key,'tool','aria-pressed="'+(s.saved===key)+'"')).join('')}</div>
   </div>
   ${row?`<div class="wbk-receipt" role="status"><strong>开机书签</strong>　${a(row[1],row[0]+' ↗')}<p>${row[2]}</p><div class="choices">${a('arcRule-3','空格帽的回话')}${a('pktPlay-8','看窗上的小票')}${a('den','把星星捎回小屋')}</div></div>`:'<p>只改这里的开机页。想换一张，回来再点就行。</p>'}
  </section>`
 }
 const answers={
  study:['这回头一个坐下来的是我。看惯了人家玩，头一回从第一张牌起，自己打完一整桌。','雨兜隔着窗看人练单击。它也敲了一下，桌上的勺子翻了个身。'],
  car:['请把后排右座留出来。柜台后第一把坏掉的空格键，我还留着呢。','票上写两个座位，雨兜只坐了半个。余下的地方稳稳当当放了一盒汤。'],
  rain:['我把窗台上的小东西教给晚班那几个看了。下机之前，一个个都来问我饭还够不够。','又有人来开窗。雨兜把最小的那只碗放到窗外，头一滴雨正好落进里面。']
 };
 function block(r){
  if(!['wbkDesk','wbkSeat','arcRule-3','pktPlay-8'].includes(r.id))return '';
  const s=state();
  if(r.id==='wbkDesk')return S.guest?'<p>值班席提供翻卡和底灯。这里展出公开的上网卡正面。</p>'+photo():film(s);
  if(r.id==='wbkSeat')return S.guest?photo():shelf(s);
  if(!s.saved)return '';
  const index=r.id==='arcRule-3'?0:1;
  return `<aside class="wbk-reply"><b>${index?'扣子眼 · 窗上的小票':'空格帽 · 换班留言'}</b>
    <p>${answers[s.saved][index]}</p>${a('wbkSeat','零号机 · '+choices[s.saved][0])}</aside>`
 }
 function photo(){
  return '<canvas class="wbk-public" data-wbk-picture="shop" role="img" width="160" height="70" aria-label="两只蓝筐和暖瓶旁的电脑，门外还在下雨"></canvas>'
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('[data-wbk-picture]')){
   const sample=c.dataset.wbkPicture;
   if(sample==='back')reverse(c,state().lit);
   else kiosk(c,sample==='lit'||state().lit)
  }
 }
 function action(key,val){
  if(!['wbkOpen','wbkTurn','wbkLight','wbkSave'].includes(key))return false;
  if(S.guest||here().id!==(key==='wbkSave'?'wbkSeat':'wbkDesk'))return true;
  const s=state();
  if(key==='wbkOpen'){
   if(val==='0'||val==='o')lookupUrl('u.wind/yp'+val);
   return true
  }
  if(key==='wbkTurn')s.reverse=!s.reverse;
  if(key==='wbkLight')s.lit=!s.lit;
  if(key==='wbkSave'&&owns(choices,val))s.saved=val;
  S.tasks.wbk=s;
  refresh();
  const target=paper.querySelector('[data-act="'+key+'"]'+(key==='wbkSave'?'[aria-pressed=true]':''));
  if(target)focusChoice(target);
  if(key==='wbkSave')paper.querySelector('.wbk-receipt')?.scrollIntoView({block:'nearest'});
  return true
 }
 Q.modules.push({block,hydrate,action});
})();
