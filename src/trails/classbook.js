// 夜校电子同学录。名字跟桌子走了，坐过同一张桌子的同学还记得彼此的半句话。
(()=>{
 'use strict';
 const A='小格本',B='橡皮章',C='透明书皮',D='三角尺',L='图书角',F='听花响',X='纸飞机',Y='双引号',P='半截天线',T='三号机',H='燕尾夹',I='弯匙把',J='反面蓝',K='压脚板',R='毛线背心',U='小光圈',V='小半卷',W='向晚',G='电波糖',Z='打孔纸';
 const add=(k,o,t)=>(Q.more[k]??=[]).push([o,t]);
 function write(k,site,who,date,title,body,tags,links=[],skin=''){
  Q.page(k,site,title,who,date,body,{tags,links,skin,board:'夜校纪念册'});
  let day=date.slice(0,10);
  return (name,at,text,to=[])=>{
   if(at.length===16)day=at.slice(0,10);
   Q.reply(k,name,at.length===5?day+' '+at:at,text,{links:to})
  }
 }
 Q.people[A]={id:'inkbBook',ico:'fish',online:'记完今天来的名字',sig:'最想和复写纸坐同桌。',hobby:'倒着翻书，给作业本描花边，收厉害的铅笔头',friends:[B,C,D,L],avatars:['2007 一排小绿格','2014 夹在蓝线里的鱼','2021 写满小字的课桌']};
 Q.people[B]={id:'inkbStamp',ico:'star',online:'手心还有红印子',sig:'拿紫色印台来换我今天的橡皮。',hobby:'把圆角修成直角，给菜场阿姨的菜价戳点小花',friends:[C,A,J,D],avatars:['2007 塑料皮红印台','2015 小屋的方印','2018 逃进橡皮里的猫']};
 Q.people[C]={id:'inkbClear',ico:'ship',online:'窗帘拉开就看得见',sig:'折一角，两面都能用。',hobby:'给图书角包新书，隔着玻璃学写反字，坐靠河那边',friends:[L,D,A,B],avatars:['2008 绿边透明纸','2014 塑料里的小帆船','2021 三片船帆一片光']};
 Q.people[D]={id:'inkbSet',ico:'crab',online:'画完最后一条边',sig:'我有一个角，写名字就写满。',hobby:'摆桌椅，把三角板当半个窗框，分粉笔',friends:[A,C,X,B],avatars:['2007 刻度旁的墨点','2015 三角板夹一个太阳','2022 课桌上的半扇窗']};
 Q.doorbell.inkbBook=['等一下，别把脚收回去。你正好踩在这一页第一格。','后面要空几格？','你留两格给我吧。一个放今天，一个歪过来，好让我写下你鞋底的花。','inkbBoot-6','谁穿着它来上课了'];
 Q.doorbell.inkbStamp=['要拿什么颜色盖手背？左边有一点干，你先在我这儿试试。','能不能盖在铅笔上？','换一根方的来。圆的才挨上去，小屋就只剩一根烟囱了。','inkbBox-2','一点红印子'];
 Q.doorbell.inkbClear=['我这扇窗满了，借你的背一会儿，我得隔着光看看。','这一页有谁？','有只扁船。你往旁边偏一点儿，太阳能从船舱里照进来。去，沿这条河走。','inkbSail-5','船底下写的什么'];
 Q.doorbell.inkbSet=['你是来找一块黄板子的吗？我到现在只剩一对直角。','还够摆一扇窗。','摆好了。今天从这边看，机房的灯是圆的。你家那一盏怎么一直在往上跑？','inkbNight-7','原来是跟着它走的'];

 const book=write('inkbBook','home',A,'2007-09-03 08:21','点完名多出来一条鱼','我妈在文具柜台替人包书。早上过来拉抽屉，一本练习簿从背后掉下来。上面有二十一个名字，末尾一格画的是一条鱼。有人知道该把本子带去哪班吗？','点名册 格子本 小鱼 机房',[],'sea');
 book(L,'08:40','我们这班二十个。老师点到自己会笑半天，多半也写上去了。');
 book(A,'08:53','那请问他也姓周吗？上头有四个周字，第一个写得特别慢，笔都戳下去了。');
 book(D,'09:10','末尾的小鱼是我画的，老师说还剩两个人再画，我就给这条鱼添了两粒泡泡。');
 book(A,'2008-05-20 18:30','新本封面印了一串星期。师傅让我抄，我抄完一看，工作日倒是都在，中间平白多出一个星期天。');
 book(B,'18:48','这本给我吧，多出来那天我帮你站柜台。');
 book(A,'2014-08-29 19:31','替妈妈顶了三天班，给人包了四十八本。买本子的小孩听说还可以写鱼名，留下来画了半天。');
 book(A,'2015-06-21 14:27','第一本还在。今天摸到封皮上的针眼才想起来，画完以后，原来我把鱼拿线钓起来过。');
 book(A,'2021-07-10 15:19','夜校要收纪念册。交之前数过了，二十一个，里头有一位拿了两回第一。');
 book(D,'16:05','他一次是替别班来点名。你连当天请假没来的那一个都夸了。');

 const stamp=write('inkbStamp','home',B,'2007-10-09 17:37','橡皮要留一头不擦','用完的橡皮有一面黑的，另一面好光洁。我本想在那一头留个小印，结果房顶歪过来，怎么看都像一只切开的桃子。','橡皮擦 屋顶 红印 花边',[],'peach');
 stamp(A,'17:55','你给我留一只。我妈不让真桃子放作业本里。');
 stamp(D,'18:20','房顶可以拿三角尺描，四周留宽点，下回擦字就不用把桃尖擦掉了。');
 stamp(B,'2009-04-15 18:46','班里三张桌子要起名字，第一次有人肯把我刻的这间当房子看。先把门给它安上。');
 stamp(B,'2014-04-08 21:00','我帮阿姨看摊，今天葱三毛。她写完一块牌把红头给我留着，盖上去像一间小屋长出三棵葱。');
 stamp(B,'2015-06-27 09:54','拿到方印了。沿边走一圈，摸得到一处凹口。叫我爸磨平他又不干，说这是我家漏雨那年留下的。');
 stamp(K,'13:15','你家门口搁了个桶，还真有人来问接了几滴。');
 stamp(B,'2018-04-02 17:02','给窗框添了半圈小爪子，老师让我放大。放大以后来了一只真猫，桌面又多了两排字。');
 stamp(B,'2021-07-11 19:20','夜校又开课了，有人一眼认出橡皮上是谁家。把门牌压在桌上叫我别再写错。');

 const triangle=write('inkbSet','home',D,'2007-10-10 16:18','我哥送给我一套只有半套的尺','一块罩在书角，一块让他带去工地了。我找来一面小镜子，把直的那条边靠上去，终于看见整间房子。我哥叫我看清楚，那边窗框才是他刚安上去的。','三角尺 玻璃 半扇窗 窗框',[['inkbStamp-2','这边也缺个屋顶']],'pixel');
 triangle(X,'16:24','把最长的边借我，纸边刚好折不齐。');
 triangle(D,'16:41','你把纸拿来，今天不想叫这把尺子出门。');
 triangle(D,'2009-04-16 16:22','晚上两班抢一个窗边。只好把座位对着画下来，谁的铅笔先碰桌，谁先坐。');
 triangle(C,'17:02','你只把人分开了，书包还得叠着。');
 triangle(D,'2015-06-22 14:39','窗口太阳好，拿两把尺子夹在镜子前，照出来的日头一半在天上，一半在我手上。');
 triangle(D,'2018-04-05 20:32','给旧机房的门添了一块透明板。以前过道上听见人咳嗽，下意识把腰坐直了，这下看清，原来是我哥。');
 triangle(R,'20:58','你哥量门那会儿也拿着半块尺子，我记得他比划了一下，自己先笑的。');
 triangle(D,'2022-09-04 09:52','要开学。拿尺子把桌子挨张推齐，第一排还是有人把桌腿往窗子那头移。好，给你们空着。');

 const clear=write('inkbClear','home',C,'2008-05-14 13:20','有人订了两张一模一样的书皮','只拿一张给他，他把剩下半张贴在窗子上。说以后没带书也能对着天背。我把那张揭下来看，沾了一个反过来的同字。','书皮 窗户 倒着写 同桌',[['blbRadio-3','那位不许我带同桌的人']],'sea');
 clear(F,'13:26','我是说杯子不够大，你看给我记成什么了。');
 clear(B,'14:01','字是从我这儿印上去的，后头一个桌还没刻完。你别急着揭，边上能粘回去。');
 clear(C,'2009-04-15 20:18','帮隔壁班包了三张一样的桌面，揭开来，底下还能放张便条。你们试试留个字。');
 clear(A,'20:53','人家拿来压课程表，你倒好，往里头塞一只纸船。');
 clear(C,'2014-09-06 19:10','船捞出来了，压平以后跟我的书皮一样薄。从前门进来看不出东西，到后门有一片小小的白帆。');
 clear(C,'2015-06-25 14:37','现在毕业留言一人一张纸，垫在透明皮下面加起来，比手掌还高一层。');
 clear(C,'2018-05-15 17:10','擦边的时候掉出小半张图。右下有一行「你们那边也」。后面那几个字蹭成了条长尾巴。');
 clear(C,'2021-06-04 16:50','旧书皮洗过，船不在了，窗子上还剩两条虚线。我拿尺子量过，刚好够走到隔壁那一桌。');
 clear(D,'17:25','膜先不要扔。我拿回家把第一眼看不见的几根线都描出来。');
 add('blbRadio-3','inkbClear','有人把后半个「同桌」藏在书皮里');

 const table=write('inkbNames','forum',L,'2009-04-15 12:40','三张电脑桌，大家给起几个名字','昨天用隔壁那台打好一张字表，早上过来开机怎么也找不到。换了两次座，终于在手下摸到自己垫的旧报纸。三张桌印个记号吧，走的时候好跟下一位交代。','夜校 电脑桌 机房 记号 取名 轮班',[['imeClass-7','输入法还在，哪一台呀'],['inkbBook-3','以前点名的时候有条鱼']]);
 table(A,'12:55','小鱼。我坐过靠墙那张，留下一个铅笔盒，鱼画在里头。');
 table(B,'13:02','小屋。靠门那张能闻见外头煮饭的味道，我尽量刻圆一点，别硌到人。');
 table(C,'13:17','那我坐窗边，船从这儿开出去，伞搁门口，谁忘带伞就打回家。');
 table(D,'13:56','有张桌腿短了一截。我负责把下面那张报纸多叠两下。');
 table(T,'15:12','等一下，明天拉桌子出去刷油，别画在上头。不能借我那卷透明纸？');
 table(C,'15:37','楼下那整卷是我的！今晚带过去，夹在桌面和书皮之间，总好过油漆。');
 table(L,'17:28','记下了。今天的铅笔盒我先拿了，图得留着，盒要上交。');
 table(Y,'19:10','把名字抄到电脑上行不行？我一开机就知道自己在哪儿。');
 add('imeClass-7','inkbNames','真有人来给三张桌子取名了');

 const boot=write('inkbBoot','press',W,'2009-04-17 15:35','机房重开，旧电脑认错了同桌','夜校换过一遍桌子，搬过三台电脑。有人在新刷的桌子上找自己的铅笔盒，有人盯着屏幕里面的字问，昨晚在我右边的同学，今天怎么在我左边？','夜校 电脑桌 机房 换座 小鱼 小屋 小船',[['inkbNames-5','说要推桌子的是谁'],['inkbSet-3','当初的座次']]);
 boot(T,'15:50','说明一下，我搬的是机子，桌子一张没碰。');
 boot(D,'16:02','桌子搬下来那天下雨。放在门口晾，哪一张干了先抬哪一张。');
 boot(B,'16:12','所以小屋进了水，船倒一直在岸上等。');
 boot(A,'16:18','我把笔盒送给左边那位了。他说我昨天坐了他的位置，今天正好还给他。');
 boot(C,'16:20','我那个椅子腿上蹭了一点漆，有个穿花底鞋的同学脚上也有，先请他看看。');
 boot(D,'16:28','那双是我哥的。他怕油漆溅鞋上，出门换了双凑数，踩着花一路走回去了。');
 boot(W,'17:01','那个一直在问右边的，后来两个人说上话没有？');
 boot(L,'17:19','我右边原先坐两个，上半夜一个，下半夜一个。刚算出来。');

 const desk=write('inkbNight','radio',G,'2014-09-07 20:10','同桌五年，见面都认不出','请西边夜校学过打字的来给我评评。来信说，自己跟一个从没见过面的人当了五年同桌。今天收过一张明信片，问他「你那边也刮东风吗」。明明共用一张桌子，怎么会有两个天气？','晚自习 同桌 留言 明信片 机房',[['inkbClear-5','那张刚从桌底揭下的旧船'],['inkbBoot-8','谁坐在右边']]);
 desk(C,'20:17','信是我寄的。没走邮局，夹在帆底下。我只认识他那半支铅笔。');
 desk(D,'20:24','我不光认得笔，按他削铅笔的样子，都能认出刀来。');
 desk(H,'20:30','上课的时候有没有听见人敲玻璃？那边的窗户一刮风就响。');
 desk(L,'20:35','上半周和下半周不一定刮一样的风。楼里头开两扇门，风向也不一样。');
 desk(C,'20:41','他写过自己那边的天黑得比我早。比可真会比，老师打铃的时候他才来。');
 desk(A,'20:55','这是说我吗？我还在本子上给你画过一盏灯。');
 desk(D,'21:10','你那盏是跟着月亮走的。下课抬起桌板，灯一下就爬到窗户顶。');
 desk(C,'21:18','明天晚上第一排。我在那儿等一刻钟。同桌来多少人算多少人。');

 const box=write('inkbBox','pic',B,'2014-09-09 17:45','原来一张桌子可以挤下九个人','来之前我在讲义后面按了三个印，一人来一次画一竖，最后这一排的背面密得像门帘。我把底下一张翻出来，所有的竖都能一口气接起来。','合影 书桌 红印 小屋 一笔画',[['inkbNight-8','等一刻钟来了几个'],['inkbStamp-4','菜价牌边留下的那间']]);
 box(U,'18:02','举着三角板的先不要动，最左边那位长出来一只有刻度的角。');
 box(B,'18:19','门口那一位一直没进来，签了个小点就走了。后来要走才发现，红点还在我的手背上。');
 box(A,'18:42','那个点是第九个。值日生抓了把椅子回来，发现还有一个站着。');
 box(D,'18:50','我站着拍。你们一坐下去，后面黑板上的那排鱼就露出来了。');
 box(C,'18:57','我以为你没来。站起来才发现我的座位你从外头拿粉笔画了一个框。');
 box(B,'19:04','真挤的时候得往边上盖。等明年再来，要不咱们各自认一个窗户？');
 box(H,'20:30','别！那年我领了一扇，雨天从斜对面也能看见我拿抹布兜水。');
 box(U,'20:40','给你们留一整面。拍之前我先去借个长凳，叫前排坐下来一点。');


 const call=write('inkbCall','room',L,'2015-06-20 16:35','夜校同学录，请认你坐过的那一桌','旧表里有笔名也有桌名，桌子换过地方。来借册子的人，请报一下你记得的那半句话。记不全的画个样子也行。铅笔盒还剩一只，里头放了两截不同颜色的笔。','同学录 留言墙 夜校 毕业 册子 机房',[['inkbBox-3','刚刚够九个人'],['inkbBook-3','一人占一个格子']]);
 call(A,'16:43','鱼那一桌。有人留过「往回游一截」，后面画到头又折了回去。');
 call(B,'16:48','小屋有人写「侧着进来」，门画得比窗子还窄。');
 call(C,'16:59','船走到桌子头就不能走了。我那半句有人拿去电台念过，夜里起风才想起来。');
 call(D,'17:03','我记得有一句「我这头也」。三遍都是这几个字，背面有个三角形的洞。');
 call(L,'17:22','放在一起像个故事，鱼怕撞上小屋，屋里的人说侧着走，船上的喊，我这头也挤不下！');
 call(Y,'18:07','那我先往这边退一点。昨天我新认了一个同桌，在电台给别人写信呢。');
 call(B,'18:33','我把三张图都寄给大家，谁在边角留过字，点一下，看看自己的那一句接到谁后头了。');
 call(L,'20:15','铅笔盒暂时不招领了。两支笔的主人都觉得自己拿一半就亏了，留下来给同学写字。');

 const fish=write('inkbFish','dv',A,'2015-06-23 15:28','一条鱼从尾巴走到鼻尖，又回去了','那年翻本子，能看见鱼一边游一边吐泡泡。最后吐出来的两颗，一大一小。我把每一页拍下来，请把倒数第二页倒过来看。','手翻书 动画 铅笔 同学录 鱼尾巴',[['inkbCall-1','谁叫我往回游'],['inkbBook-7','线还在不在']]);
 fish(V,'15:43','底下两条白道是放在一起拍的？有一条跳过来，接到尾巴上去了。');
 fish(A,'15:51','跳过来那条是铅笔印。我用这头的本子画，他拿那头的本子垫着。');
 fish(D,'16:03','我这边头两页的尾巴也太长了，快戳到名字了。我想叫小鱼回来认一认还有谁。');
 fish(F,'16:20','气泡看起来像两个杯子，我要那个大的。');
 fish(A,'16:45','都给你。下回你来，记得给同桌也盛上。');
 fish(X,'17:32','翻回来的话，能不能把我的也拖着？我小时候给蝌蚪画了好多脚。');
 fish(D,'18:51','把点数清就行，笔别抬起来。每条线只描一次，小鱼把头尾都串起来了。');
 fish(A,'19:03','前一半替你写了名字，后一半等你自己来。最后一页折起来，那条长线和我本子上的是一条。');

 const house=write('inkbHouse','pic',B,'2015-06-27 14:16','最小的屋子，开两扇门','那句侧着进来，我念早了。该先看房门两边，四方形里多了两条斜线。小册子印出来，翻得快的话，能看见从这一头进去的人从另一头出来。','小屋 侧门 对折 橡皮印 窗子',[['inkbStamp-5','边上缺了一点'],['inkbCall-2','起初看到的那一页']]);
 house(C,'14:31','你把纸对着光。我在另外一面留了两个竖道，门口不能堵死。');
 house(A,'14:42','难怪去年组长进来坐了不到半分钟，只看了一眼，出去又转回来了。');
 house(B,'14:55','我找了好久，没看见你留的线。拿到阳台，隔着窗户看，线倒影到我爸的背心上了。');
 house(V,'15:00','上下两道的笔触不像一个人写的。下面有一笔是圆珠笔，写完还来回描过。');
 house(C,'15:14','中间打个结，哪扇门都能走。试试从左下角按到右下角。');
 house(B,'15:36','走完了，我从窗子里看到两个我，一个坐着，一个起来让座。');
 house(Z,'16:07','照片大一点，房梁上有个像爪子的小豁口。那年下雨接水的盆是不是搁在下面的？');
 house(B,'16:21','咦，还真是。半个钟头才接得住一滴水，我跟同桌一人负责一刻钟，都没见它滴过。');

 const sail=write('inkbSail','radio',C,'2015-06-28 18:23','两半风帆，坐在左边的读第一行','录节目的大哥帮我举着纸。左边的读完，右边的别急，等台里话筒前那只小船往下倒一点再读。帆要是歪了，准是有人提前笑了。','班级电台 同学录 帆船 透明纸 窗外',[['inkbNight-2','谁在问手里那把刀'],['inkbCall-3','我只记得船走到头了']]);
 sail(G,'18:31','只交代了一件事，齐读题目。大家倒是真齐，一个声音都没出来。');
 sail(B,'18:48','我这边只有半个标题。看着像同学两个字，最后那个录顶着两个洞。');
 sail(A,'18:52','你得把它举高一点，喇叭上有两颗螺丝，正好能把洞填上。');
 sail(C,'19:03','好了。第一排的两位对着念，讲到船翻了就停，让我把纸条从底下抽出来。');
 sail(D,'19:08','船底是我小时候写的字。我现在能看懂一半，最底下一横怎么跑到另一边了。');
 sail(G,'19:24','移开那块板子。我念「我这边也是」，你们数一下谁开口应了。');
 sail(X,'19:30','三个人。加上门外那位拿开水瓶的，四个。');
 sail(C,'19:44','四个！哪一位是我同桌？听声音个个都像在我旁边住过。');

 const tad=write('inkbTad','press',X,'2018-03-17 11:25','蝌蚪的尾巴，我给它画回去了','昨天写词典的说到同桌。我想起有个人借过我的橡皮，铅笔盒还回来，尾巴跟着短了一寸。他说给我加两笔，我把本子卷起来跑了。今天才找到后半张。','电子词典 蝌蚪 同桌 尾巴 没画完',[['lexFlip-7','说蝌蚪的那一楼'],['inkbFish-6','想起那条鱼']]);
 tad(A,'11:44','你那本我没翻动，铅笔盒里头有张纸，比一比，是不是你撕的。');
 tad(D,'12:00','是我接的。我把画纸倒过来，空出来好大一块，你来不及画的我先画了。');
 tad(X,'12:13','是两页。一页上面写了三排，另一页翻过来是夹了根长线。');
 tad(Y,'12:36','掉到桌缝里的线不止一根。我拆电脑那天，里头还滚出来一只小船。');
 tad(C,'13:08','那三排里有我留的半截吗？灰铅笔写的，结尾那个「也」特别大。');
 tad(A,'13:21','我站右边读，和船的字对上了。头一个是你。');
 tad(D,'14:16','后两行是我。纸太短，我换了支秃笔，把最后两个字挤在角上。');
 tad(X,'14:30','那我也姓同桌了。从你们那儿过来，把我自己的蝌蚪接走。');
 add('lexFlip-7','inkbTad','蝌蚪的另一半，三年前有人替你画上了');

 const cut=write('inkbCards','room',Y,'2018-05-16 09:25','为什么毕业册里有三份「你那边也」','收到了夜校寄来的散页。把留言一张一张装进去，正好剩同样的三个开头，三个后半截倒全不一样。我一时手快，贴在了同一页。','同学录 留言墙 半句话 那一桌 便笺',[['inkbClear-7','纸边还剩一条大尾巴'],['inkbTad-5','蝌蚪身边那一行']]);
 cut(B,'09:36','信封给我看看，里面是不是还粘着三点红？我每次刻完，都在上面试几下。');
 cut(Y,'09:59','上面三个点，一点像一间屋，还有一点像游泳的小虫。');
 cut(C,'10:08','三个点，三桌人。你这是把同桌和同桌的同桌一起贴进来了。');
 cut(A,'10:15','撕下来吧，我给你寄点透明纸。省得哪个学期又把我们分开。');
 cut(Y,'11:42','胶已干了。我拿玻璃压着，斜着数出来，下面还顶着一张。');
 cut(D,'12:11','第四张是我加进去的，特别小，比书角那块补丁还窄，背面没写字。');
 cut(L,'13:08','我领回来再装一本。同桌们别等，先把你们那些小画找齐。');
 cut(Y,'13:40','贴在旁边好啦。等你们约定的那一顿下课饭，给第四张纸也弄个位置。');

 const seat=write('inkbSeat','dv',P,'2018-05-25 18:13','把相机搁在原来最后一排的位子上','给以前同桌拍张照片。找回来三张凳，桌上三个名字，个个愿意坐前排。看镜头的时候都说当年自己坐窗边，拍出来倒是没人往窗边靠。','旧座次 分享 同学录 合影 机位',[['votFoot-6','要把大的留给同桌'],['inkbBox','上一次挤了九个']]);
 seat(C,'18:22','每年窗子换一回。我还坐过好几天过道里，谁经过，袖子都把我那页往后掀。');
 seat(D,'18:30','我在后排用三角板放了个记号。你再去看看地上，只有靠窗那张腿底下垫的是昨天的报。');
 seat(P,'18:44','报纸还在，底下还有半张硬卡，背面空白，前面一团乱线。');
 seat(B,'18:52','你别扔！看它能不能扣在那本同学录的第四张上。');
 seat(A,'19:20','已经拿手里了，乱线是三幅小画叠在一块儿。每个墨点底下都压了半个数字。');
 seat(H,'19:26','你们往右边走走，留个空位给人进来。方才弯着腰拍的那一位也该留张照了。');
 seat(P,'19:40','那我只好认领相机底下这张。刚试过，正好可以把胳膊搁在桌子上。');
 seat(L,'20:08','记到最后一栏。以后来找同桌，别再报第几排了，报画。');
 add('votFoot-6','inkbSeat','那个坐你旁边的人后来坐在哪儿');

 const invitation=write('inkbAsk','press',W,'2021-07-12 16:17','一个人怎么会有九位同桌','给夜校做电子同学录，收到一张没有名字的小卡片。鱼、房子和船，三样东西落在同一张纸上。来认领的同学都说见过另一头的字，没见过写字的人。','同学录 夜校 毕业册 一笔画 九个同桌',[['inkbSeat-5','乱线底下压着的数字'],['inkbCall','桌子起过三个名字'],['inkbCards-6','第四页为什么空着']]);
 invitation(D,'16:23','写出来有九位同桌的那个是我。三桌我都去过，每桌写过一句。总有人在下一班接上。');
 invitation(A,'16:39','我也在其中。我那本子是立着往里塞的，一次露一页，开头全写在边上。');
 invitation(C,'17:06','你下一班也许是我，我后面那班才是你那位。开头重复是因为我们借着你的话往下写。');
 invitation(B,'17:25','那就把几张凳子拼成一列，大家都在同一边，写完往下一位传。');
 invitation(W,'18:20','名册怎么登？我才数到八，手里头剩一张没开过头的卡。');
 invitation(P,'18:34','那个给你坐。你去采访的时候，带笔的人里就你一个没画。');
 invitation(W,'18:55','我试了一笔。走到门框那儿，没地方去了。');
 invitation(D,'19:01','别从屋顶起头。两只门脚任选一只，卡住往回擦。你拿不准的话，下面让我领一段。');

 const ep=write('inkbAlbum','room',D,'2021-07-13 15:18','夜校同学录 · 三张桌子的一笔画','一支铅笔给你。点圆圈沿着线走，一条线走一次，经过同一个圈没关系。画完请翻面，你坐过的那张桌底下还压了一条回话。','一笔画 一笔划 同学录 同学路 电子同学录 夜校纪念册 留言墙 画小鱼 画房子 画帆船',[['inkbAsk','九个同桌，够不够坐'],['inkbNames','第一张桌子的名字'],['inkbCards','被粘在一起的三张卡']],'pixel');
 ep(X,'15:31','从小尾巴走出去，把头画完又走回来。轮到我的那一张原来有人接着写了半行。');
 ep(C,'15:39','船上添了一笔，先去画帆也行，先把船底走一遍也行。你从船头出发就难了。');
 ep(A,'15:42','诶？我爸照着书上做的那只船，帆在另一边。');
 ep(V,'16:10','拍到的是玻璃那一面。回过来看我也写了一行。');
 ep(B,'16:14','进屋那一笔记得留到末尾。我的笔到了屋顶，周围人都在等着看我往回走。');
 ep(L,'17:45','我收到第一张签名了，红的。下一次机房换座，照你们的图挪。');
 ep(D,'2022-09-04 10:36','新班又开了。三张桌子我都去过，问起来，还是有人说九个。');
 ep(P,'2022-09-04 10:59','那最后那一张还是留着吧。有人走回来时，前面总还能挪个地方。');
 add('inkbAlbum-5','inkbHouse','图床里那间小屋，两边各有一扇门');
 add('inkbAlbum-2','inkbSail','电台旧稿里，左右两半的风帆');
 ['inkbClear','inkbNames','inkbTad','inkbSeat','inkbFish','inkbHouse','inkbSail','inkbAsk','inkbCards','inkbCall'].forEach((k,j)=>add(k,'inkbAlbum',['看看那面还能不能包回去','他们后来真的把名字放上了电脑','给同桌多留一行','把三幅图各走一遍','从鱼尾开始','看看屋檐下的旧留言','上船试试','落笔，去认三张桌子','没粘住的那一张在这里','拆开电子同学录'][j]));


 const blue='#205585',ink='#23213f',sky='#88cef0',night='#354677',violet='#ac96d2',mint='#8fe7c0',grass='#47ab88',teal='#246b68',gold='#ffd362',paperwhite='#fff6d8',red='#b44159',rose='#fc8781',orange='#df813d',brown='#874053',wood='#c88a52';
 const rect=(g,x,y,w,h,c)=>{g.box(x,y,w,h,ink);g.box(x+1,y+1,w-2,h-2,c)};
 const sheets=[
  {title:'小鱼',color:blue,source:'imeClass-7',name:A,head:'你那边也画了一条鱼吗？',text:'先看见一条尾巴，跟到第二本上，才知道咱们俩各画了半边。这条鱼可真长，等游到你那头，早自习也该下了。',sign:'多留一粒泡泡，写给下个同桌。',points:[[14,22],[14,79],[36,51],[64,16],[88,51],[64,86]],route:'12345631'},
  {title:'小屋',color:red,source:'lexFlip-7',name:B,head:'你那边也漏雨吗？',text:'我到这儿来就听见滴答，以为你挪了桶。原来你坐那头给小蝌蚪画尾巴，橡皮屑一个一个砸到了铁皮文具盒上。',sign:'窗子给你开着。',points:[[16,84],[16,39],[50,12],[84,39],[84,84],[50,60]],route:'12342651645'},
  {title:'帆船',color:teal,source:'blbRadio-3',name:C,head:'你那边也刮东风吗？',text:'多出来的纸让我折了只小船，第一天还在这边，等到第二天进教室就过去了。今早回头一看，是你把它装在茶杯里，连杯子一起推到了我这边。',sign:'船还给你。杯子再借我一天。',points:[[9,58],[25,85],[75,85],[91,58],[45,58],[45,12],[20,39],[76,39]],route:'51234576586'}
 ];
 const all=d=>[0,1,2].every(i=>d?.open?.[i]===true);
 sheets.forEach((x,i)=>Q.echoPlace(x.name,t=>t.inkb?.open?.[i]===true,x.source,'同桌留言 · '+x.title));
 Q.echoPlace(D,t=>all(t.inkb),'votFoot-6','三张桌子和空位');
 function stampPic(g,i,x,y){
  if(i===0){
   g.poly(red,[x-13,y-7,x-13,y+8,x-4,y]);g.poly(blue,[x-7,y,x+2,y-9,x+13,y,x+2,y+9]);
   g.poly(sky,[x-4,y,x+2,y-6,x+10,y,x+2,y+6]);g.dot(x+5,y-1,2,2,ink);g.pt(x+6,y-2,paperwhite);g.box(x-1,y,3,2,blue);g.box(x+5,y+3,4,1,rose);g.star(x+11,y-7,gold)
  }else if(i===1){
   rect(g,x-10,y-3,21,15,orange);g.poly(ink,[x-14,y-1,x,y-13,x+14,y-1]);g.poly(red,[x-11,y-2,x,y-11,x+11,y-2]);
   rect(g,x+1,y+2,7,10,brown);g.box(x+3,y+7,2,1,gold);rect(g,x-8,y+1,8,7,sky);g.box(x-4,y+2,1,5,paperwhite);g.dot(x,y-5,2,2,gold)
  }else{
   g.poly(blue,[x-14,y+2,x+14,y+2,x+8,y+10,x-9,y+10]);g.box(x-11,y+3,22,2,rose);
   g.line(x-1,y-12,x-1,y+3,ink);g.poly(grass,[x-11,y,x-2,y-10,x-2,y]);g.poly(gold,[x,y-10,x+11,y,x,y]);g.box(x-1,y-12,7,2,red);g.box(x-13,y+11,15,1,sky);g.box(x+6,y+11,8,1,teal)
  }
 }
 const graph=(g,t,x,y,w,h)=>{rect(g,x,y,w,h,t);for(let n=4;n<w;n+=4)g.box(x+n,y+2,1,h-4,mint);for(let n=4;n<h;n+=4)g.box(x+2,y+n,w-4,1,mint)};
 function deskPic(g,x,y){rect(g,x,y,29,18,wood);g.box(x+2,y+2,25,1,gold);for(let j=0;j<3;j++){g.box(x+3+j*6,y+6,7,1,brown);g.box(x+5+j*6,y+8,2,1,ink)}g.box(x+3,y+18,3,7,brown);g.box(x+22,y+18,3,7,brown)}
 function angle(g,c){g.poly(ink,[2,29,2,2,30,29]);g.poly(c,[4,27,4,6,26,27]);g.poly(blue,[8,23,8,15,17,23]);for(let i=6;i<25;i+=3)g.box(i,25,1,i%2?2:3,ink)}
 function windowPic(g){rect(g,1,2,30,28,sky);g.box(2,21,28,8,teal);g.dot(7,20,4,5,grass);g.box(14,3,3,25,ink);g.box(2,12,28,2,ink);g.box(3,4,10,1,paperwhite)}
 const arts=[
  g=>{graph(g,paperwhite,1,2,29,28);g.line(8,9,12,15,red,2);g.line(12,15,24,4,red,2);g.box(6,22,15,2,blue)},
  g=>{g.box(0,0,32,32,paperwhite);for(let i=3;i<32;i+=5)g.box(0,i,32,1,sky);stampPic(g,0,16,16)},
  g=>{deskPic(g,2,4);g.line(6,19,21,9,red);g.line(15,15,25,23,blue);g.star(24,6,paperwhite)},
  g=>{rect(g,2,9,28,18,brown);rect(g,4,10,24,13,rose);g.box(6,12,20,9,red);g.box(5,24,8,1,paperwhite);g.star(22,6,gold)},
  g=>{rect(g,0,0,32,32,paperwhite);stampPic(g,1,16,16);g.box(5,28,21,2,red)},
  g=>{rect(g,2,18,28,12,rose);g.poly(ink,[5,17,5,4,14,11,25,4,25,22,5,22]);g.dot(11,15,2,2,gold);g.dot(20,15,2,2,gold);g.box(14,18,3,2,pinkTone);g.box(12,24,8,1,red)},
  g=>{rect(g,5,1,23,30,mint);rect(g,10,3,16,26,teal);g.line(10,12,20,3,paperwhite,2);g.line(10,17,20,8,sky);g.box(13,20,10,4,gold)},
  g=>{g.box(0,0,32,32,sky);g.box(0,20,32,12,grass);stampPic(g,2,16,16);g.line(5,10,14,1,paperwhite)},
  g=>{windowPic(g);g.poly(paperwhite,[5,24,12,15,12,24]);g.poly(gold,[18,23,18,15,27,23]);g.poly(rose,[5,11,13,6,13,11]);g.star(24,7,paperwhite)},
  g=>{angle(g,sky);g.dot(20,9,5,4,ink);g.dot(19,8,3,3,blue);g.pt(18,7,paperwhite);g.box(26,12,2,2,teal)},
  g=>{g.box(0,0,32,32,violet);g.dot(20,11,9,9,orange);g.dot(20,11,7,7,gold);angle(g,mint);g.star(12,5,paperwhite)},
  g=>{windowPic(g);g.box(17,3,13,26,night);g.dot(22,9,4,4,gold);g.dot(20,8,3,3,night);g.star(27,19,paperwhite);g.box(17,22,13,7,ink);g.box(19,25,4,2,gold)}
 ];
 const pinkTone='#ee8a9f';
 [A,B,C,D].forEach((name,i)=>Q.people[name].avatars.forEach((h,j)=>Q.portrait(h.slice(5),arts[3*i+j])));
 const Wd=202,Ht=110;
 function scene(g,i,front=false){
  const {box,line,dot,star,poly,grad}=g;
  grad(0,72,night,violet,rose,gold);
  dot(141,23,10,10,paperwhite);
  for(let j=0;j<20;j++){
   const x=j*11,y=34+(j*31)%18;box(x,y,11,31,j%2?night:blue);
   for(let h=y+3;h<60;h+=6)box(x+4,h,4,2,h%4===1?gold:sky)
  }
  g.wire(15,4,176,14,13,ink);g.wire(15,9,176,18,14,ink);
  for(const x of [10,90,172]){box(x,0,5,66,ink);box(x+4,1,2,60,orange)}
  box(0,60,Wd,50,brown);box(0,58,Wd,4,ink);box(0,58,Wd,1,gold);
  for(let x=0;x<24;x+=6){box(x,0,6,76,x%12?teal:grass);box(x+3,0,1,76,mint)}
  for(let n=0;n<3;n++){
   let x=31+55*n;
   rect(g,x-8,65,54,23,wood);box(x-6,67,50,2,gold);rect(g,x+1,41,35,26,paperwhite);rect(g,x+4,43,27,18,teal);box(x+4,45,3,12,grass);box(x+25,63,5,1,red);box(x+13,66,12,4,brown);
   rect(g,x+2,73,35,8,paperwhite);for(let m=0;m<9;m++)box(x+4+m*3,75,2,2,blue);
   if(n===i||front){let tmp=art(null,32,32);stampPic(tmp,n,16,16);g.ctx.drawImage(tmp.c,x+8,43,18,18)}
   else{box(x+9,48,9,1,mint);box(x+9,51,16,1,mint);box(x+9,55,3,1,gold)}
   rect(g,x+4,85,30,13,n===i?rose:blue);box(x+6,86,26,2,n===i?gold:sky);box(x+5,98,3,12,ink);box(x+30,98,3,12,ink)
  }
  for(let j=0;j<10;j++)star(40+j*17,j*5%25+2,paperwhite,1);
  if(!front){rect(g,137,70,55,36,paperwhite);stampPic(g,i,164,87);line(125,99,145,73,red,3);line(123,100,126,97,ink)}
 }
 function ident(u,v){return 10*Math.min(u,v)+Math.max(u,v)}
 sheets.forEach(s=>{s.edges=Array.from(s.route.slice(1),(n,j)=>ident(+s.route[j],+n))});
 const other=(code,n)=>Math.floor(code/10)===n?code%10:code%10===n?Math.floor(code/10):0;
 const rest=(s,path)=>s.edges.filter(code=>!path.some((n,i)=>i&&ident(path[i-1],n)===code));
 // Three tiny graphs. Search from the player's last vertex without undoing valid alternate drawings.
 function solve(edges,n){
  if(!edges.length)return [];
  for(const e of edges){
   const v=other(e,n);
   if(!v)continue;
   const r=solve(edges.filter(f=>f!==e),v);
   if(r)return [v,...r]
  }
  return null
 }
 function next(s,path){
  if(!path.length)return +s.route[0];
  return solve(rest(s,path),path.at(-1))?.[0]||0
 }
 const valid=(i,max=3)=>Number.isInteger(i)&&i>=0&&i<max;
 function read(){
  let t=S.tasks.inkb||{};
  const open=sheets.map((_,i)=>t.open?.[i]===true),paths=sheets.map((s,i)=>{
   const p=[],v=t.paths?.[i];
   if(Array.isArray(v))for(const n of v.slice(0,s.edges.length+1)){
    if(typeof n!=='number'||!valid(n-1,s.points.length)||p.length&&!rest(s,p).includes(ident(n,p.at(-1))))break;
    p.push(n)
   }
   return p
  });
  return {open,paths,i:valid(t.i)?t.i:0,show:!!t.show,stamp:valid(t.stamp)&&open[t.stamp]?t.stamp:-1,note:typeof t.note==='string'?Array.from(t.note).slice(0,48).join(''):''}
 }


 const label=(i,large=false)=>`<canvas data-inkb-view="${i}" width="${Wd}" height="${Ht}" data-inkb-class="${large?1:0}" role="img" aria-label="${large?'机房临窗三张课桌':sheets[i].title+'的桌上，有一张画好的留言'}"></canvas>`;
 Q.covers.inkbBox=()=>Q.coverCanvas('data-inkb-view="0" data-inkb-class="1"',Wd,Ht);
 Q.covers.inkbHouse=()=>Q.coverCanvas('data-inkb-view="1"',Wd,Ht);
 const bt=(k,t,v='',on=false,opt='')=>b('inkb'+k,t,v,'inkb-key'+(on?' chosen':''),opt);
 const stampCanvas=i=>`<canvas width="32" height="32" data-inkb-stamp="${i}" aria-label="${sheets[i].title}章" role="img"></canvas>`;
 const reply=(i,on)=>{
  const t=sheets[i];
  return `<aside class="inkb-reply">${label(i)}<div><b>${t.name}　·　${t.head}</b><p>${t.text}</p>
  <span>${on?a('inkbAlbum','回去找同桌'):a(t.source,'把纸条塞回旧楼')}　${a(Q.people[t.name].id,'去小屋敲门')}</span></div></aside>`
 };
 function pocket(d,atHome=false){
  const item=d.stamp;
  if(!valid(item))return '';
  return `<div class="inkb-pocket">${stampCanvas(item)}<div><b>我的同桌留言</b><div>${esc(d.note||sheets[item].sign)}</div></div>
   <div>${atHome?a('inkbAlbum','翻同学录'):bt('Edit','重写留言')+bt('Remove','从小屋取下')}</div></div>`
 }
 Q.classMemory=()=>S.guest||!S.tasks.inkb?'':pocket(read(),true);
 const coords=(p)=>[Math.round(p[0]*Wd/100),Math.round(p[1]*Ht/100)];
 function board(g,s,path){
  const {box,line,pt,dot}=g;
  box(0,0,Wd,Ht,paperwhite);
  for(let x=0;x<Wd;x+=7)line(x,0,x,Ht,'#efe4c7');
  for(let y=0;y<Ht;y+=7)line(0,y,Wd,y,'#cddfd9');
  box(7,0,1,Ht,'#e8a99d');
  const unused=rest(s,path);
  for(const e of s.edges){
   const [x,y]=coords(s.points[Math.floor(e/10)-1]),[u,v]=coords(s.points[e%10-1]);
   if(unused.includes(e)){
    line(x,y,u,v,'#99aca7',2);
    for(let i=1;i<13;i+=2)pt(x+(u-x)*i/13,y+(v-y)*i/13,paperwhite)
   }else{
    line(x,y,u,v,s.color,3);
    line(x,y+1,u,v+1,s.color,1)
   }
  }
  if(!unused.length){
   if(s===sheets[0]){
    dot(143,48,5,5,ink);dot(144,46,2,2,paperwhite);box(147,58,7,2,rose);dot(187,36,4,4,sky);dot(193,24,2,2,sky)
   }else if(s===sheets[1]){
    rect(g,88,21,17,12,gold);box(95,22,2,10,brown);box(95,83,12,2,wood);box(104,79,4,4,orange)
   }else{
    g.poly(rose,[92,13,112,15,92,19]);box(63,98,88,2,sky);box(152,96,25,1,blue);box(35,96,21,1,blue)
   }
  }
 }
 function clue(s,path){
  if(!path.length)return '点一个圈起笔。灰线要走一遍，路口能走第二次。';
  if(!rest(s,path).length)return '画完了！翻面看看，谁给你留了半句话？';
  if(!next(s,path))return '绕进死路了。退一笔，或者请同桌帮你擦到岔路。';
  return '铅笔在 '+path.at(-1)+' 号圈。沿灰线走，还剩 '+rest(s,path).length+' 笔。'
 }
 function panel(d){
  if(S.guest)return `<figure class="inkb-photo">${label(0,true)}<figcaption>夜校旧机房　·　三张有名字的桌子</figcaption></figure>`;
  const i=d.i,s=sheets[i],path=d.paths[i],left=rest(s,path),seen=d.open[i];
  const points=s.points.map(([x,y],j)=>{
   const n=j+1;
   return `<button type="button" class="inkb-n${path.at(-1)===n?' here':path.includes(n)?' used':''}" style="left:${x}%;top:${y}%" data-act="inkbDot" data-val="${n}" aria-label="第 ${n} 个圈${path.at(-1)===n?'，笔尖在这里':''}" aria-keyshortcuts="${n}">${n}</button>`
  }).join('');
  const trace=path.length?path.join(' → '):'未落笔';
  const axes=s.points.map((_,j)=>[j+1,left.map(z=>other(z,j+1)).filter(Boolean)]).filter(([n,list])=>list.length&&(!path.length||path.at(-1)===n));
  const accessible=axes.map(([n,list])=>'从 '+n+' 可走 '+list.join('、')).join('。');
  return `<section class="inkb" aria-label="一笔画同学录">
   <div class="inkb-top"><b>三张桌子　/　夜校纪念册</b><div>${sheets.map((v,j)=>bt('Seat',(d.open[j]?'✓ ':'')+v.title,j,i===j)).join('')}</div></div>
   <div class="inkb-main"><div>
    <div class="inkb-map"><canvas data-inkb-board role="img" aria-label="${accessible||'已走完所有线'}" width="${Wd}" height="${Ht}"></canvas>${points}</div>
    <div class="inkb-trace">${trace}</div></div>
    <div class="inkb-actions"><div class="inkb-what">${stampCanvas(i)}<b>${s.title}　${s.edges.length-left.length} / ${s.edges.length} 笔</b></div>
    <div class="inkb-tip" role="status">${clue(s,path)}</div>
    <div class="inkb-bar">${bt('Undo','退一笔')+bt('Reset','重画')+bt('Hint','同桌帮我')+bt('Flip',d.show&&seen?'合上留言':'翻面',i,!left.length||seen)}</div>
    <small>点圈或按数字键 · 退格擦一笔<br>一条线只能画一次。</small></div></div>
   ${d.show&&seen?reply(i,false)+'<div class="inkb-note">'+bt('Edit','给下一位留句字',i,true)+'　'+a('den','看我的风铃小屋')+'</div>':''}
   ${pocket(d)}
   ${all(d)?'<div class="inkb-all">三张桌都坐过了。'+a('votFoot-6','还有一个空位，坐过来')+'</div>':''}
   </section>`
 }
 function block(r){
  if(r.id==='inkbAlbum')return panel(read());
  if(['inkbBox','inkbHouse','inkbSeat'].includes(r.id)){
   const i=r.id==='inkbBox'?0:r.id==='inkbHouse'?1:2;
   return `<figure class="inkb-photo">${label(i,i!==1)}<figcaption>${['临窗一排　·　相机搁在椅背上','翻过一页，小屋还在原处','三张电脑桌　·　窗子朝西'][i]}</figcaption></figure>`
  }
  if(S.guest||!S.tasks.inkb)return '';
  const d=read(),i=sheets.findIndex(s=>s.source===r.id);
  if(i!==-1&&d.open[i])return reply(i,true);
  if(r.id==='votFoot-6'&&all(d))return `<aside class="inkb-reply">${label(0,true)}<div><b>三角尺　·　给下一班的同桌</b>
   <p>窗边还能摆一把椅子。我哥把另一半尺子带回来了，两把正好框下四个人的位置。你想坐哪张？我去拿那只铅笔盒。</p>
    ${a('inkbSet','往窗里看看')}　${a('inkbAlbum','去给同桌留一句')}</div></aside>`;
  return ''
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('canvas[data-inkb-view]'))scene(art(c,Wd,Ht),+c.dataset.inkbView,c.dataset.inkbClass==='1');
  for(const c of el.querySelectorAll('canvas[data-inkb-stamp]'))stampPic(art(c,32,32),+c.dataset.inkbStamp,16,16);
  const canvas=el.querySelector('[data-inkb-board]');
  if(!canvas||S.guest)return;
  const d=read();board(art(canvas,Wd,Ht),sheets[d.i],d.paths[d.i]);
  canvas.closest('.inkb').onkeydown=e=>{
   if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||dlg.open||e.isComposing)return;
   const selector=e.key==='Backspace'?'[data-act=inkbUndo]':/^[1-8]$/.test(e.key)?'[data-act=inkbDot][data-val="'+e.key+'"]':'';
   if(!selector)return;
   e.preventDefault();e.stopPropagation();
   canvas.closest('.inkb').querySelector(selector)?.click()
  }
 }
 function action(key,v,btn){
  if(!key.startsWith('inkb')||S.guest||here().id!=='inkbAlbum')return false;
  let root=btn.closest('.inkb');
  if(!root)return false;
  const d=read(),i=d.i,s=sheets[i],p=d.paths[i],n=+v;
  let msg='',focus=key,where=v;
  const warn=t=>{root.querySelector('.inkb-tip').textContent=t;return true};
  if(key==='inkbSeat'&&valid(n)){d.i=n;d.show=d.open[n]}
  else if(key==='inkbDot'){
   if(!valid(n-1,s.points.length))return true;
   if(!rest(s,p).length)return warn('画已经好了，按「翻面」收留言。');
   if(p.length&&!rest(s,p).includes(ident(p.at(-1),n))){
    return warn((s.edges.includes(ident(p.at(-1),n))?'这条线走过了。':'中间没有线。')+clue(s,p))
   }
   p.push(n);
   if(!rest(s,p).length&&!d.open[i]){focus='inkbFlip';where=String(i)}
  }else if(key==='inkbUndo'){
   if(!p.length)return warn('铅笔没落下去，先挑个圈。');
   p.pop()
  }else if(key==='inkbReset'){d.paths[i]=[];d.show=false}
  else if(key==='inkbHint'){
   if(!rest(s,p).length)return warn('笔可以放下了，翻到另一面看看。');
   const was=p.length;
   while(p.length&&!next(s,p))p.pop();
   if(p.length===was){
    p.push(next(s,p));msg=rest(s,p).length?'同桌替你走到 '+p.at(-1)+'。'+clue(s,p):'最后一笔接上了，翻面看看。'
   }else msg='擦回还能走的位置了。'+(p.length?'从 '+p.at(-1)+' 号接着画。':'这回从 '+s.route[0]+' 号起头试试。')
  }else if(key==='inkbFlip'){
   if(!d.open[i]&&rest(s,p).length)return warn('要先画完这幅图。'+clue(s,p));
   d.show=!d.open[i]||!d.show;d.open[i]=true
  }else if(key==='inkbEdit'){
   const j=v!==''&&valid(n)?n:d.stamp;
   if(!valid(j)||!d.open[j])return true;
   const t=sheets[j];
   modal('同学录 · '+t.title+'章',`<form id="inkbForm" data-index="${j}">
    <label for="inkbWords">给下一个来机房的人留一句</label><textarea rows="3" maxlength="48" id="inkbWords" placeholder="${t.sign}">${esc(d.note)}</textarea>
    <div class="splitfoot"><small>只留在本机的小屋，空白用原句。</small><button type="submit" class="primary">盖章，带回小屋</button></div></form>`);
   return true
  }else if(key==='inkbRemove'){
   d.stamp=-1;d.note='';msg='留言已从小屋取下。同桌的回信留着。';focus='inkbSeat';where=String(i)
  }else return false;
  const t=root.querySelector('.inkb-map').getBoundingClientRect().top;
  S.tasks.inkb=d;refresh();root=paper.querySelector('.inkb');
  if(!root)return true;
  paper.scrollTop+=root.querySelector('.inkb-map').getBoundingClientRect().top-t;
  const nextBtn=root.querySelector('[data-act="'+focus+'"][data-val="'+where+'"]');
  nextBtn?.focus({preventScroll:true});
  if(msg)root.querySelector('.inkb-tip').textContent=msg;
  if(key==='inkbFlip'&&d.show)root.querySelector('.inkb-reply')?.scrollIntoView({block:'nearest'});
  return true
 }
 Q.schoolPrint=()=>{
  if(S.guest)return;
  const s=read(),i=s.stamp>=0?s.stamp:s.open.indexOf(true);
  if(i<0)return;
  const g=art(null,Wd,Ht);scene(g,i);return g.c
 };
 Q.modules.push({block,hydrate,action,submit(form){
  if(form.id!=='inkbForm'||here().id!=='inkbAlbum'||S.guest)return;
  const d=read(),i=Number(form.dataset.index);
  if(!valid(i)||!d.open[i])return;
  d.stamp=i;d.note=Array.from($('inkbWords').value.trim()).slice(0,48).join('');
  S.tasks.inkb=d;shut();refresh();
  paper.querySelector('.inkb-pocket')?.scrollIntoView({block:'nearest'});notify('小屋收到一张'+sheets[i].title+'留言。')
 }})
})();
