// 夜校的灯牌只数相邻的花。旧帖保留各人当时看得见的那一面。
(() => {
 'use strict';
 const C='折角壶',J='砖缝里',H='听花响',K='空格帽',F='二号浮标',D='电波糖',Sx='方孔勺',G='图书角',Y='燕尾夹',T='桃核';
 function post(id,site,title,author,at,text,opts){
  Q.page(id,site,title,author,at,text,opts);
  return (name,time,body,links=[])=>Q.reply(id,name,time,body,{links})
 }
 (Q.more['arcKey-2']??=[]).push(['blbBorrow','隔年又有人来借这盏台灯，借去种花']);
 (Q.more['btlLamp-7']??=[]).push(['blbMoon','点错月亮的听众，你当年也在夜校？']);
 Q.echoPlace(K,t=>!!t.blb?.done,'arcKey-2','柜台底下藏着一盏会开花的灯');
 Q.echoPlace(F,t=>!!t.blb?.done,'btlLamp-7','回水湾的月亮旁又添了一朵');

 const borrow=post('blbBorrow','forum','空格帽在不在？借你那只有凳子的台灯一晚',J,'2008-05-08 19:34',
  '上期夜校那套配对我玩了，灯头画得特别好，像戴着一顶倒扣的小草帽。下期作业我们组想做个数花圃。能不能拿张纸来，照着你的灯头描一遍？我画的几盏都让同桌认成了茶叶蛋。',
  {board:'夜校机房',tags:'数花圃 数花浦 夜校自编游戏 台灯 板凳 借灯 机房 种花',
   links:[['arcKey-2','台灯第一次交作业'],['blbSeed','借到灯以后装盘'],['blbPlay','打开重抄的三块花圃']]});
 borrow(K,'2008-05-08 19:45','在。坐了两个月冷板凳，总算有个人认出来上头是什么了。');
 borrow(C,'2008-05-08 19:50','我倒愿意把鸡蛋留下来。下课前一刻钟最饿，看看能熬过去。');
 borrow(J,'2008-05-08 20:04','蛋上面得顶个数字。壶说，这一看就知道哪个蛋比较贵。');
 borrow(Sx,'2008-05-08 20:13','你把灯上那根拉绳也描下来。我从柜台走过，已经拉过它两回了。');
 borrow(K,'2008-05-08 20:32','拿张薄纸过来，还有根削尖的铅笔。硬盘我不翻，光找那张图就能找到你们放暑假。');
 borrow(J,'2008-05-08 21:06','借回来了。纸上灯只比指甲大一点，往斜里一搁，能照到隔壁那格土。');
 borrow(H,'2008-05-08 21:18','我们楼下有花摊要收，给你捎盆真的来比着画？');
 borrow(C,'2008-05-08 21:24','你往下再看一眼，我就是那个摊。帮我把两只空桶扔下来，别砸着车。');

 const seedPost=post('blbSeed','room','夜校交来的盘一张，袋口请朝上',G,'2008-05-12 16:28',
  '软盘外套拿种子袋改的，一把抱过来沙沙响。我怕洒了，把盘抽出来轻轻抖，抖出三颗黑芝麻、一小块饼皮。袋口印了句「数字是这盏灯旁边要开的花数，斜角也算」。还有一句叫油浸了。',
  {board:'自编小程序',tags:'数花圃 软盘 种子袋 夜校游戏 花园 斜角 邻居计数 说明书',
   links:[['blbBorrow','谁负责画灯'],['blbRadio','江面电台试着念玩法'],['blbZero','同学过了几天报了个毛病'],['blbPlay','试种一盘']]});
 seedPost(C,'2008-05-12 17:02','油底下那句写的是，种错了再点一回。黑芝麻还在不在？我想给弟弟看看他往哪儿放的早饭。');
 seedPost(G,'2008-05-12 17:20','连饼皮都装进小袋子了。你把袋上那行「喜半阴」划掉好不好？刚有人问我盘能不能见太阳。');
 seedPost(J,'2008-05-12 18:00','那是牵牛花的说明。上机试的请先试小的，旁边那排键有两个按不下去，别跟它较劲。');
 seedPost(Sx,'2008-05-12 18:24','我在零那盏灯底下种了好几回，怎么一棵也长不出来。零不是不用管吗？');
 seedPost(C,'2008-05-12 18:31','是这盏灯想清静。它能照到的土都给它空着。边上少半圈，照不到的地方别替它操心。');
 seedPost(J,'2008-05-12 19:10','壶教我的。她拿八个花盆围着水瓶摆了一圈，让我站在瓶子那个位置看。');
 seedPost(C,'2008-05-12 19:47','你站了半天，我妈忍不住喊了一句，这个脸盆架子多少钱。');
 seedPost(H,'2008-05-13 10:08','小袋子我借半天，试试闭着眼能不能教会。下午给你送回去。');

 const radioPost=post('blbRadio','radio','猜一猜，左边不开，斜对面能不能开',H,'2008-05-13 16:41',
  '今晚插播夜校同学送来的小题。我在桌上摆了四个搪瓷杯，靠窗两只摆一排，桌沿两只摆一排。左上那只装着一盏写了零的灯。剩下三个杯里能往哪只放种子？答对了请来领杯水喝。',
  {board:'歇一歇',tags:'夜校口头题 数花圃 搪瓷杯 斜角 广播猜题',
   detail:'试音　一只杯子轻响。话筒前有人说「屋里回声大，底下垫点什么」。\n第二遍　杯子搁在值班表上，左上，右上，左下，右下。有人轻轻说「有只漏了」。',
   links:[['blbSeed','原题写在种子袋上'],['blbTape','这盒带子后来又借过一回'],['blbPlay','给窗台播种']]});
 radioPost(D,'2008-05-13 17:08','我坐在隔壁，能看见最后那只杯底上开了个洞。');
 radioPost(J,'2008-05-13 17:20','三只都得干放着。右下角虽说离得远，在纸上还碰着左上角的一点。');
 radioPost(H,'2008-05-13 17:38','恭喜！你来喝水。别带同桌来，杯子不大够。');
 radioPost(C,'2008-05-13 18:04','我们俩正好在楼下。弟弟也来了。他说比起水，想要一盏能挪走的小灯。');
 radioPost(H,'2008-05-13 18:21','那只带眼的杯子给你们带回去吧。往窗边一放，外头有个小亮点能从杯底钻进来。');
 radioPost(K,'2008-05-13 19:46','听漏头半截，只听见有人在报四只杯子的位置。晚饭时照着摆，挨了一顿说。');
 radioPost(D,'2008-05-13 20:03','我们这边也挨了说。有个人把一整张值班表拿到水池去晾。');

 const zero=post('blbZero','forum','报告一个毛病，空地也开花！',J,'2008-05-15 21:52',
  '挨窗那台，小朋友玩到打铃都没种一颗。他把手往屏幕上一按，右上边开了一朵白的。等我捏着本子跑过去看，人走了，灯灭了。第二节空课再开，一切正常。请问你按的哪一个键？',
  {board:'夜校机房',tags:'数花圃 空地开花 右上角 一朵白花 不种也开花 机房游戏 漏洞',
   links:[['blbSeed','看盘袋上那两行说明'],['blbSlip','三年后有人把整张盘又试了一遍'],['blbGlass','斜着拍的窗户'],['blbPlay','试试这台能不能重现']]});
 zero(C,'2008-05-15 22:03','是我弟。他说开了一朵就够了，后面的没地方放。现在人睡了，我先替他回。');
 zero(K,'2008-05-15 22:13','右上是个什么键？他能把手从屏幕那一头伸到键盘上来？');
 zero(J,'2008-05-15 22:20','我当时在门口拿黑板擦，没看见他另一只手。见他胳膊一抬，屏幕上就有了。');
 zero(H,'2008-05-16 07:48','要开到右上边去可有点远。我画的那点天上只有一块月亮，往下才是花格子。');
 zero(Sx,'2008-05-16 09:32','你那台正对着外面的早点铺。人家拿抹布擦玻璃的手我都在里头见过。');
 zero(C,'2008-05-16 12:16','早上起来追问，他说是我教的。我只教他拿指头比着数，别算串了。');
 zero(J,'2008-05-16 13:11','劳驾别催他。我开十回有九回连半朵都种不出来，剩下一回自己忘了浇。');
 zero(C,'2008-05-16 16:55','放学接人，书包里又多了个牛皮纸小包。说要等我妈上晚班才能拆。');
 zero(H,'2008-05-17 07:19','昨儿散场我从外头经过。到拉帘子的时候，花还在呢。');

 const tape=post('blbTape','radio','空一只杯子，后面那句话谁接的',H,'2011-09-04 16:03',
  '整理从前的猜题带。同学说有一年节目里教过一招，能不动手就让电脑上开一朵花。我一点印象都没有。找到四只杯子碰头的那截了，翻面再听，一位小朋友对着门外说了句话。没报名字，只听清「让她看见」。',
  {board:'江面旧声',tags:'夜校空地开花 杯子碰头 旧节目 磁带 数花圃 不动手',
   detail:'带头　玻璃门开，纸袋子窸窣了一下。\n小声　……让她看见。\n远处　再高一点。\n值班的人　喂，借了谁的凳子？记得还。\n收带附条　两面分别收录，日期缺右半边。',
   links:[['blbRadio','四只杯子的题目'],['blbZero','同学记下来的毛病'],['blbSlip','另找一张原盘来听听他们怎么说']]});
 tape(D,'2011-09-04 16:12','一提凳子我就想起你。你站上去念过一次水位，下来以后嗓子都比原先高。');
 tape(H,'2011-09-04 16:30','那回是我坐的椅子坏了，能不能翻件别的事出来记。');
 tape(J,'2011-09-04 17:09','我记反了？这些年一直以为小题一播，电台就在后面教了这个，我弟才老管我要那个版本。');
 tape(H,'2011-09-04 17:26','节目到领水喝就收了。背面另有人录的，你听，头一面还咚咚敲桌子，第二面外头在收铁棚。');
 tape(C,'2011-09-04 18:28','收棚是晚上九点一刻。那年我妈在对街面包房帮忙，听到声音就知道我们这边该收摊了。');
 tape(G,'2011-09-05 08:12','种子袋还没扔。想来试的先借我的机器，带一碗凉面来，中午我替你看着。');
 tape(K,'2011-09-05 08:51','听见我的声音没有？那张小凳我借出去一次，底下叫谁踩了半个鞋印。');
 tape(H,'2011-09-05 09:22','你让我从半个鞋印里听出你来，真是高看我。带子拿来你自己听。');

 const slip=post('blbSlip','room','小花圃盘点簿，花心只有三种，白的算哪种',J,'2011-09-05 13:32',
  '凉面拿去换了半个中午。老家伙还能跑。我把自己当初画烂了的三朵花印出来，底下铺开一叠，黄一张，红两张，还有一张淡紫。右上那朵白的，印出来一张也没有。',
  {board:'盘片清点',tags:'数花圃 旧软盘 白花 彩打 打印 夜校 说明',
   links:[['blbZero','原来的问题还在这儿'],['blbGlass','拍照的人又带了张斜的来'],['blbTurn','换个方向看一遍'],['blbPlay','当年的题现在能试了']]});
 slip(G,'2011-09-05 13:50','一共一碗凉面，你弟弟来了一回，吃掉一半。算你借了半个中午吧。');
 slip(H,'2011-09-05 14:11','白纸上头印白花。你要不要拿给街上洗照片的去看看。');
 slip(J,'2011-09-05 14:34','打出来的那块天是深蓝，月亮那块浅黄，纸朝光一照连我蹭掉的指印都有。');
 slip(C,'2011-09-05 15:07','花盘那只透明封套呢？以前我拿了张大的，拎着它从门口走到里面，锋边把袖子都刮起了毛。');
 slip(G,'2011-09-05 15:42','你说那张有桌面一半大，怎么会放进盘袋。值日簿上有过一笔，借给拍照的小组了。');
 slip(Y,'2011-09-05 19:18','有了。有张胶片袋子上贴个纸条，叫「不许正过来洗」。我替你找个能平放的地方。');
 slip(C,'2011-09-05 19:23','先别把那张封套扔了。右上要是有块白斑，当心拿抹布蹭掉。');

 const glass=post('blbGlass','pic','擦得最亮那扇窗，有一角没擦到',Y,'2011-09-07 10:20',
  '试镜头时我从台阶上斜拍过一次。桌上三只杯子，那台显示器旁边有一道边，往下比屏幕多长出来一截。我换个角度又拍了一张，白点和月亮立刻分开了。',
  {board:'夜校边角料',tags:'数花圃 斜拍 玻璃窗 透明封套 白点 一朵白花 机房照片',
   links:[['blbSlip','找这张相片的人'],['blbTurn','把偏出来那截照在墙上'],['blbDawn','好多年后又从那一级台阶上看']]});
 glass(C,'2011-09-07 11:21','看桌沿，往右一点。多出来的地方正好压着一本簿子。');
 glass(Y,'2011-09-07 11:54','簿子里的红格我放大也看不清。字倒是一个摞一个，像有人拿同一支笔描了三次。');
 glass(J,'2011-09-07 12:05','那叫登机册。前面两次忘了把复写纸拿开，本子一合上，后头那页就有一张倒过来的我。');
 glass(H,'2011-09-07 16:47','杯子我认得！有孔那只转到前面对着街。底下被人用布条缠了一圈。');
 glass(Sx,'2011-09-07 17:20','你们拿不住它烫？我当年给人缠过车把，剩下来那条也这颜色。');
 glass(C,'2011-09-08 09:38','杯子是我拿去的。我弟捧着它，说要试试看花瓣剪多宽才能堵住洞。');
 glass(Y,'2011-09-08 10:42','花瓣？等过了这阵我去借台放大机，照到对墙上，大家来数一数。');
 glass(G,'2011-09-08 11:08','墙你先挑，白的那面到年底要贴图表，黄的那面下午挂衣服。');

 const turn=post('blbTurn','dv','白墙借到了，先别开顶灯',Y,'2012-03-02 18:55',
  '等图表揭下来足足等过一个冬天。靠着门口那堵白墙现在有只人那么高的杯子，杯沿有个豁。上面再隔一只手，是一朵六瓣花。靠近点，能看到两瓣交界的地方有个刀口没剪透。',
  {board:'放大一看',tags:'六瓣花 剪纸 夜校 白墙 月亮 放大照片 漏洞 数花圃',
   links:[['blbGlass','放上去的小相片'],['blbAir','隔街有人记得这场花开'],['blbRoots','透明的那张究竟放在哪儿']]});
 turn(H,'2012-03-02 19:09','我就说嘛，一朵花凭什么跟着月亮往旁边歪。');
 turn(J,'2012-03-02 19:17','你上回来信说的是，打印机没白墨。');
 turn(H,'2012-03-02 19:19','我那封信可以扔了。');
 turn(C,'2012-03-02 19:44','弟弟一进来就去扒那面墙。问他想要什么，他说你们把花贴反了，朝这边看得见胶布。');
 turn(Y,'2012-03-02 19:55','那只能请各位挪步到墙的另一面。提醒一下，另一面是水池。');
 turn(J,'2012-03-02 20:16','没剪透那块轮廓是扁的。现在谁信我了，我在点阵纸上每片都画得一样圆。');
 turn(C,'2012-03-03 07:42','你们别走开，我妈听说右上有朵花，说八成是她害你们多看一冬的。');
 turn(D,'2012-03-03 10:14','是夜里搬面包箱的那位大姐吗？有阵子天天下班撞见，她一出门就往楼上望。');

 const air=post('blbAir','radio','台阶上等五分钟，等楼上那朵花',H,'2012-03-04 18:27',
  '花摊的大姐带一盘小面包来了。先问我们上回是谁说她儿子在电脑里藏了一招。没人接话。她笑得一肩高一肩低，掰开个面包给我看，里头正好也藏了一个。',
  {board:'今晚街坊说',tags:'白花 纸水仙 面包房 月亮 夜校 花摊 数花圃',
   detail:'大姐　孩子往常等我走到台阶上，要喊我一声。边上人家嫌吵，他就剪一朵花，等我出门抬头看。花在，他就还在他姐姐旁边坐着呢。\n问　要是没看见？\n大姐　那就轻松了。我自己开门回家。不然还得爬上楼去，接一个装睡的。\n桌边　小小一团纸。面包掰开以后从底下那只纸托里抽出来的。',
   links:[['blbTape','把当时听到的那句话再听一遍'],['blbRoots','姐弟俩给资料室画了张图'],['blbPlay','给夜班留一朵纸花']]});
 air(C,'2012-03-04 18:33','那是我妈塞到纸托底下让你猜的，你怎么连纸一起掰。');
 air(H,'2012-03-04 18:46','我嘴里这半个没有，幸好。另一半你自己来拿吧。');
 air(J,'2012-03-04 19:02','他早说我就不费劲了！现在想想，他当时连我问的是什么都没听懂。');
 air(C,'2012-03-04 19:18','刚问过了。他一直以为你们想让他剪两朵，问另一只手是怎么摆的。');
 air(K,'2012-03-04 19:29','敢情按一下屏幕就能开的本事我也有。缺个能从那头瞧见的人。');
 air(D,'2012-03-04 19:36','你去柜台那儿把灯打开，我下楼。手里拿一张借条，欠你三只搪瓷杯。');
 air(H,'2012-03-04 21:07','散了才发现她问我们要不要再吃一个，三个都答不用了，没一个把手缩回来的。');
 air(G,'2012-03-05 08:48','纸托也留一个。我想展在那张软盘边上，一边起的酥还完整吗？');

 const roots=post('blbRoots','room','种子袋旁添一页，留一指宽别贴死',C,'2012-03-06 12:29',
  '给弟弟打下手重做了一个。机房备的透明封套拆开一边，立在桌沿，下面多余的用登机册压住。花贴在套子上，底下往回卷点，剪刀伸进去，能换上另一朵。显示器往边上一转，花还会浮在老地方。',
  {board:'手作附页',tags:'数花圃 机房纸花 玻璃纸 剪花 透明封套 纸水仙 登机册',
   links:[['blbSeed','和种子袋并排放'],['blbAir','隔着玻璃看的人'],['blbMoon','后来夜班又有人按了一下月亮'],['blbPlay','试着把花夹回去']]});
 roots(G,'2012-03-06 13:15','封套尺寸抄好了。纸花那个位置，我按你弟弟今天的身高画过去，好像偏高。');
 roots(C,'2012-03-06 13:38','往下挪一格。他长得快，去年拿我大衣当被子，今年脚没地方搁。');
 roots(J,'2012-03-06 14:42','头回见这么省事的办法。我改一个地方得把后面好几行字都改一遍。');
 roots(H,'2012-03-06 15:23','少剪一刀，花瓣两片连在一起。他让我照旧留着，说台阶上看这样就认得出。');
 roots(Y,'2012-03-06 18:09','你们还要不要白墙？我这里有一张站在台阶上往回拍的，跟前面那张刚好配一对。');
 roots(C,'2012-03-06 18:33','要。原来从下面看，我们仨谁低头谁先露出脑门。');
 roots(G,'2012-03-07 09:22','那就上下摆好。纸托没展，留到第二天上头的油化成一张特别大的地图。');

 const moon=post('blbMoon','radio','误点月亮的那位，你以前也在夜校？',C,'2015-04-28 08:15',
  '昨晚看回水湾试灯。有人伸手往电脑上的月亮一点，我也下意识去摸右上角，摸到一手灰。以前弟弟就往那儿按，按完摇着腿等人。后来我每换一台电脑，都想把他贴的那朵花揭下来带走。',
  {board:'回水湾听众来信',tags:'数花圃 误点月亮 试灯 夜校 旧电脑 一朵花',
   links:[['btlLamp-7','看昨晚试灯时按错了哪一个'],['blbRoots','那年我弟伸的这只手'],['blbPlay','重开的花圃，给月亮贴朵花']]});
 moon(F,'2015-04-28 08:41','在那儿上过一回识谱课。进门时有人递给我一张软盘，说让我回去数数，我以为里头刻了节拍。');
 moon(C,'2015-04-28 09:10','外面是卖种子的小袋子？');
 moon(F,'2015-04-28 09:23','是个卖糖的袋子。上头一只特别圆的兔子，里头两张纸唱片，诶，刚才那两样我说混了。');
 moon(H,'2015-04-28 10:42','他这里一摞拆了封的旧信套，翻一页就换一种说法。昨晚的月亮可得让他认准了。');
 moon('水纹纸','2015-04-28 10:56','别为难他，我给画的月亮本来就像只钮。灯钮画完一看，也像月亮。');
 moon(J,'2015-04-28 11:07','这毛病我熟。下回画灯，底下先垫把板凳，看见板凳就知道是台灯。');
 moon(K,'2015-04-28 11:33','再讲下去，我要连着灯脚一起收你房租了。');
 moon(C,'2015-04-28 12:15','逮着两个画灯的。以后我弟回来想请你们把老花圃再画一遍，给他留块能挂东西的天。');
 moon(F,'2015-04-28 22:40','先给你留一小块。今晚我戴上眼镜，分清楚了，左手是开灯，右手是我的杯口。');

 const play=post('blbPlay','room','夜校自编小游戏　数花圃　窗台版',J,'2020-05-08 19:34',
  '灯上写几，旁边就种几朵，斜着的也算。点灯看它照到哪，点土放种子，再点拿走。等每盏灯都亮了，浇一壶水。只种一块，也请你抬头看看窗上。',
  {board:'旧软件下载',tags:'数花圃 数花浦 数花铺 数花甫 扫雷 扫蕾 小花园 数字花园 种花 种子 播种 浇水 八个邻居 夜校游戏 机房游戏 小游戏 花盆 纸花 纸水仙 夜来香 台灯 月亮 灯下种花',
   links:[['blbZero','从那朵没种过的花讲起'],['blbDawn','看看对街拍下来的样子'],['blbBorrow','还空格帽一张图'],['blbMoon','误点月亮的来信']]});
 play(C,'2020-05-08 19:48','先认零。它身边一圈都空着，心里用铅笔围一下。隔壁那盏再来找地方，能种的就没有几块了。');
 play(Sx,'2020-05-08 19:59','拿个不出水的圆珠笔在显示器上指着算了一会儿。笔突然好了。');
 play(J,'2020-05-08 20:03','别画别画，点一下灯，我替你围出来。边上也算，斜角能碰到就算。');
 play(K,'2020-05-08 20:15','地上一粒能让旁边几盏灯同时看见？刚种一粒，两头都来谢我。');
 play(J,'2020-05-08 20:19','看得见就都算。走夜路大家借一盏灯，到花圃里让灯也借一回花看。');
 play(H,'2020-05-08 20:42','小的种完先别忙走。请把窗上的纸挪到月亮旁边，给我看一下这个位置对不对。');
 play(C,'2020-05-09 09:17','弟弟说那朵白花有点太圆整了。送我妈的要故意少剪一刀，两瓣连在一起，她最远也认得出。');
 play(G,'2020-05-09 10:35','三块地，开哪一块都行。怕自己忘了在哪儿停的，关掉之前看一眼灯照在哪儿，下回照旧。');
 play(K,'2020-05-09 14:22','借图那位，改天也替我值一会儿柜台。拼命教人把花种好，轮到我倒长了一手的茧。');

 const dawn=post('blbDawn','radio','隔街的台阶还剩三级',H,'2020-05-10 16:32',
  '替折角壶下楼试了一回。面包房门外那块地垫换成了两块小的，人站在两块中间抬头，正好能瞧见夜校旧教室的一角。喊了声「看得见」，上面探出来个还顶着半截头发卷的脑袋。教室现在剪头发。',
  {board:'回水湾听众来信',tags:'面包房 夜校台阶 窗上有朵花 数花圃 纸花 机房旧址',
   links:[['blbAir','那时候也有个人往上看'],['blbGlass','从另一头拍的相片'],['blbPlay','在窗上摆一朵给我试试'],['blbEar','收音台旁边的小屋']]});
 dawn(C,'2020-05-10 17:22','人家探出来半截，是问你剪不剪。你在下面比划三个手指头，他差点多摆两张椅子。');
 dawn(H,'2020-05-10 17:44','我数台阶呢。你弟弟后来说，他小时候只敢站在最上面，比了个三，原来是这个意思。');
 dawn(J,'2020-05-10 18:32','他人呢？答应好重画的花园我交上来了，纸花还得请师傅自己来剪。');
 dawn(C,'2020-05-10 18:57','在我妈旁边。她在这边开了个早摊，今天两个人学着拿面团做一朵，下了锅连成个白馒头。');
 dawn(F,'2020-05-10 19:16','教你个办法，在馒头一边咬个缺，那就成了个白月亮。');
 dawn(Y,'2020-05-10 19:49','那两张照片我还存着。只要学会从台阶上看，一张是灯照花，一张是花找人。');
 dawn(H,'2020-05-11 08:09','我今天从台阶下来，看见人家理发店用剃下来的小卷毛在窗子上贴了一对胡子。');
 dawn(C,'2020-05-11 11:18','问过了，黑毛线。人家把一团线塞给我，托我也给胡子添个鼻头。');

 Q.people[C]={id:'blbCan',ico:'mail',sig:'收摊之前，替你看着这两桶。',online:'下午送完花，趁桶里水还凉',hobby:'改洒水壶的嘴，陪弟弟剪纸花，记面包出炉的钟点',friends:[J,H,Sx,'水纹纸'],avatars:['2008 缺角绿洒壶','2012 连瓣纸水仙','2020 馒头缺了个角']};
 const canHome=post('blbCan','home','谁把我壶嘴捏扁了',C,'2008-05-06 15:04',
  '晾在夜校门口的绿铁皮壶。昨儿圆的，今儿扁的。拎起来试一下，正好从窄花盆的缝缝里伸下去。我妈本来要找人赔，试过就不肯松手了。',
  {skin:'lotus',tags:'折角壶 花摊 洒水壶 纸水仙 面包房 夜校',links:[['blbBorrow','收摊以后我上楼做的东西'],['blbAir','我妈去过一回电台']]});
 canHome(Sx,'2008-05-06 16:42','前天见有人拿它垫车脚，男式旧车，车座上的皮子翘一块。');
 canHome(C,'2008-05-06 16:54','哦。就是我自己。劳驾往下翻一页。');
 canHome(C,'2011-09-05 12:44','我弟把这壶画在新书包上，原先那名字牌他嫌小。现在全家只认得一只绿壶，认不出哪个班了。');
 canHome(J,'2011-09-06 09:30','隔壁卖报那家见过一个问路的，指着书包上的壶嘴说一直走。');
 canHome(C,'2012-03-07 11:40','去过一趟面包房。换班那阵风一吹，门前等人的小孩全被吹了个甜味儿。');
 canHome(H,'2015-04-28 12:08','挪窗台的时候还在想，这种薄薄的壶嘴能不能给玻璃两层中间也浇点水。');
 canHome(C,'2015-04-28 12:42','不行！我弟已经替你试过了。里头那只小飞虫到现在还没爬上岸。');
 canHome(C,'2020-05-10 10:21','壶老得装不住水，装几朵纸花倒正好。今早我妈竟往里头插了三根筷子。');

 Q.people[J]={id:'blbBrick',ico:'pc',sig:'一盏灯就坐一块砖。',online:'吃完晚饭，把半边桌子腾出来',hobby:'在方格纸上编小题，给夜校同学修抄坏的小程序',friends:[C,H,K,'三号机'],avatars:['2008 砖缝里的小芽','2011 沾芝麻的蓝盘','2020 一盏草帽灯']};
 const brickHome=post('blbBrick','home','从印刷铺到夜校要走几块方砖',J,'2008-04-23 21:19',
  '刚来时我怕走错路，数着脚底下那一块一块走。头天数到一百三，次日一百二，今天发现有条近路，只要十一块。剩下全是泥路。',
  {skin:'pixel',tags:'砖缝里 夜校 旧游戏 软件 方格纸 砖头',links:[['blbZero','让我数错的一朵花'],['blbPlay','后来编成了这道小题']]});
 brickHome(K,'2008-04-23 21:40','柜台旁有根水管。走近路的记得把鞋底冲一冲。');
 brickHome(J,'2008-05-07 18:53','泥路中间突然开了朵小黄花，现在得绕两步。绕着绕着想到期末题了。');
 brickHome(J,'2011-09-06 10:08','排字铺里新来的小徒弟拿我的花图练套印。黄的重了两回，像两个脑袋在一根脖子上抢位置。');
 brickHome(C,'2011-09-06 10:43','有一朵真是两个头的，给你留着。有人想折下来分两家养，让我拦了。');
 brickHome(J,'2012-03-03 09:07','昨天看见一朵当年做梦都画不出来的花，剪了个大豁口。服气。');
 brickHome(H,'2012-03-04 19:45','你弟弟那份盘还要吗？带个新的种子袋来，别再留油点子了。');
 brickHome(J,'2015-04-30 11:32','他现在带小朋友跑步去了，上回碰头，问我一盏灯最多能照几个人。');
 brickHome(J,'2020-05-07 17:14','铺子裁下的边角纸够填四十本算术本了。留两张给我试题，合适的我明晚发上来。');

 Q.people[H]={id:'blbEar',ico:'folder',sig:'不要急着收带，再等它响一次。',online:'试音以前，或熄灯回来找钥匙',hobby:'听纸袋展开的响动，收集杯子的缺口，编广播小题',friends:[C,J,D,F],avatars:['2008 漏光搪瓷杯','2012 录音带的红耳朵','2020 两张小门垫']};
 const earHome=post('blbEar','home','第一天去电台跑腿，问能不能录到花开',H,'2008-04-19 12:22',
  '屋里那位说能。叫我把话筒架到窗沿上，等了半节课，耳机里突然哗啦一声。楼下卖花的姑娘拆开一整捆包花的纸，把五颜六色一大把全露出来。',
  {skin:'sea',tags:'听花响 电台 试音 录音 夜校 搪瓷杯',links:[['blbRadio','第一道播出去的小题'],['blbTape','拿那盒带子找人'],['blbDawn','原来的地方还听得见吗']]});
 earHome(D,'2008-04-19 13:28','辛苦你。话筒支架忘了往回收，晾毛巾的阿姨挂了两条在上头。');
 earHome(C,'2008-04-20 14:16','想录就来摊后头坐。我给你泡壶茶，你往里面放一粒花骨朵，等一刻钟。');
 earHome(H,'2011-09-04 15:41','三年下来，我倒学会隔着桌面听杯子底下有没有水。今天同事拿了只双层的来，栽了。');
 earHome(J,'2011-09-05 10:06','那杯子他上回就拿来考过我，夹层里有一只小螃蟹，端起来居然会往下游。');
 earHome(H,'2012-03-05 11:30','桌上收到个纸托。你们往后送吃的，麻烦把我那份放在纸外面，让我一眼就能看清。');
 earHome(F,'2015-04-28 09:58','我来还杯子。倒进热水就会显出指印的那只，是你哪儿买的？');
 earHome(H,'2015-04-28 10:03','用块湿布，给我擦干净再还。');
 earHome(H,'2020-05-12 12:30','这回终于收到了花开的声音。小孩在台阶上剪纸，剪开第五下，最后一下他省了。');

 Q.doorbell.blbCan=['轻点按铃，我弟在里面练剪纸。你猜哪两瓣得连着？','离窗最远也能认出来的那两瓣。','对了。你把手指头横过来，恰好是我们俩留的宽度。','blbRoots','往回卷一点，才好换花'];
 Q.doorbell.blbBrick=['来走两块方砖？我刚把你脚边那块算进去了。','我跟你踩在同一块上。','难怪老是多出来一块。今晚玩一回灯，踩着同一朵倒能让两盏都算进去。','blbPlay-5','谁借谁的光'];
 Q.doorbell.blbEar=['等一秒，先别进来。我听听你手里拿的什么。','茶杯，怕碎，给它裹了好几层。','隔着门只听见纸响，我还当你给我带了那天的半个面包。','blbAir-2','纸包里的另一半'];
 Q.covers.blbGlass=()=>Q.coverCanvas('data-blb-picture="glass"',288,88);

 const ink='#292449',blue='#3366a7',pale='#93dbe9',leaf='#247565',lime='#a3d752',mint='#6bd4a5',white='#fffce7',gold='#ffd567',pink='#fc8a70',red='#ab3f51',dusk='#8862b5';
 const flowers=['连瓣水仙','绒球菊','红剪星'];
 function bloom(g,x,y,i,r=2){
  if(i===0){
   // 剪刀在右上角停了半下，两瓣之间故意不断开。
   for(const [a,b] of [[0,-7],[6,-4],[6,4],[0,7],[-6,4],[-6,-4]]){
    g.dot(x+a,y+b,5,5,blue);g.dot(x+a,y+b-1,4,4,white)
   }
   g.dot(x+3,y-7,4,4,white);g.line(x-5,y+3,x+5,y-3,pale);
   g.dot(x,y,4,4,'#ef912e');g.dot(x,y-1,3,3,gold);g.box(x-2,y-3,2,2,white);return
  }
  const color=[white,gold,pink,'#ebc1ff'][i], shade=[pale,'#ed9538',red,dusk][i];
  for(const [a,b] of [[-1,0],[0,-1],[1,0],[0,1]]){
   const m=x+a*(r+1),n=y+b*(r+1);
   if(i===2)g.poly(shade,[m-r-1,n,m,n-r-1,m+r+1,n,m,n+r+1]);else g.dot(m,n,r+1,r+1,shade);
   g.dot(m,n-1,r,Math.max(1,r-1),color)
  }
  if(i===1)for(const a of [-1,1])for(const b of [-1,1])g.dot(x+a*r,y+b*r,r-1,r-1,color);
  g.dot(x,y,r,r,i===1?red:gold);g.pt(x-1,y-1,white)
 }
 function sprouts(g,x,y){
  g.line(x,y,x,y-8,leaf,2);
  g.poly(leaf,[x,y-1,x-6,y-3,x-8,y-8,x-3,y-7,x,y-4]);
  g.poly(lime,[x+1,y-3,x+5,y-9,x+9,y-9,x+7,y-5,x+1,y-1]);
  g.line(x-5,y-6,x,y-2,mint)
 }
 function lamp(g){
  g.dot(16,25,9,3,ink);g.box(15,14,3,10,ink);g.dot(16,15,5,5,gold);g.dot(16,15,3,3,white);
  g.poly(ink,[4,15,11,4,21,4,28,15,28,17,4,17]);g.poly('#df7754',[7,14,12,6,20,6,25,14]);
  g.line(13,7,11,12,white,2);g.line(23,17,23,21,ink);g.box(22,21,3,3,red)
 }
 Q.portrait('缺角绿洒壶',g=>{
  g.dot(8,17,6,8,ink);g.dot(8,17,4,6,pale);g.poly(ink,[16,19,29,8,31,9,20,24]);g.line(19,19,28,11,mint,2);
  g.box(7,9,14,17,ink);g.box(9,11,10,13,leaf);g.box(10,12,3,9,mint);g.box(6,7,16,4,ink);g.box(8,8,12,1,white);g.dot(26,20,2,2,blue)
 });
 Q.portrait('连瓣纸水仙',g=>{sprouts(g,14,29);bloom(g,16,14,0,5);g.line(16,8,16,13,pale)});
 Q.portrait('馒头缺了个角',g=>{
  g.dot(15,17,13,10,ink);g.dot(15,17,11,8,'#eeab61');g.dot(14,15,10,6,white);
  for(const x of [19,23,27])g.dot(x,9,3,4,mint);g.line(5,16,10,12,gold,2);g.star(25,5,white)
 });
 Q.portrait('砖缝里的小芽',g=>{
  for(const [x,y] of [[1,16],[17,16],[9,23]]){g.box(x,y,14,6,ink);g.box(x+1,y+1,12,4,pink)}
  sprouts(g,15,17);g.line(16,13,16,5,leaf);g.star(16,5,gold,3)
 });
 Q.portrait('沾芝麻的蓝盘',g=>{
  g.box(4,4,24,24,ink);g.box(6,6,20,20,blue);g.box(10,6,13,7,pale);g.box(17,6,3,6,ink);
  g.box(8,16,16,10,white);g.box(8,23,16,2,pink);g.line(3,16,6,14,ink,2);g.line(12,19,14,18,ink,2);g.box(22,13,2,3,ink)
 });
 Q.portrait('一盏草帽灯',lamp);
 Q.portrait('漏光搪瓷杯',g=>{
  g.dot(24,16,6,7,ink);g.dot(24,16,4,4,mint);g.box(4,7,19,19,ink);g.box(6,9,15,15,white);
  g.box(3,6,21,4,blue);g.box(7,21,14,2,red);g.star(13,16,gold,4);g.pt(13,16,ink)
 });
 Q.portrait('录音带的红耳朵',g=>{
  for(const x of [8,22]){g.dot(x,10,6,6,ink);g.dot(x,10,4,4,red);g.dot(x,10,2,2,pink)}
  g.box(2,11,28,16,ink);g.box(4,13,24,10,white);g.box(7,22,18,3,red);
  for(const x of [10,22]){g.dot(x,17,3,3,ink);g.pt(x,17,gold)}
 });
 Q.portrait('两张小门垫',g=>{
  g.box(6,3,20,17,ink);g.box(8,5,16,14,blue);g.box(10,7,12,6,gold);g.box(19,15,2,2,white);
  for(const x of [1,17]){g.box(x,21,14,7,ink);g.box(x+1,22,12,5,x===1?pink:mint);g.box(x+4,24,6,1,ink)}
 });
 // 右上角的纸花始终在透明套上，月亮照在后面。玩家移动的是纸花。
 function windowArt(c,kind,spot,lit){
  const g=art(c,288,88),{box,pt,dot,grad,line,star}=g;
  grad(0,74,'#222353','#45428f','#8d5093','#d47489');
  for(let x=0;x<288;x+=5){const y=3+((x*7+9)%40);pt(x,y,x%3?white:pale);if(x%35===0)star(x,y,pale)}
  dot(222,23,14,14,white);dot(217,19,13,13,'#3a387c');
  for(let x=0;x<288;x+=13){
   const y=38+(x*9)%21;
   box(x,y,13,38,ink);box(x+1,y-2,10,2,ink);
   for(let h=y+4;h<63;h+=6)for(let j=0;j<2;j++)box(x+2+5*j,h,3,3,(h+j*5+x)%4===0?gold:'#4e4578')
  }
  box(0,63,288,17,'#344575');
  for(let i=0;i<28;i++)box(i*11,64+(5*i)%12,5+i%7,1,i%4?dusk:gold);
  g.wire(56,50,147,49,8,pale);box(55,44,2,29,ink);box(146,43,2,30,ink);
  for(let i=0;i<5;i++)box(i*20+62,53+[0,5,6,4,-1][i],3,3,i%2?gold:pink);
  box(0,74,288,14,'#814558');box(0,74,288,3,'#e2966b');
  for(const x of [0,88,182,283]){box(x,0,6,77,ink);box(x+1,0,2,74,'#655285')}
  for(const x of [0,286])box(x,0,2,87,ink);
  box(0,0,288,3,ink);
  // 铁皮壶和一排破口花盆。
  dot(11,62,8,10,ink);dot(11,62,5,7,blue);
  g.poly(ink,[28,60,48,44,51,47,32,71]);line(31,62,47,46,mint,3);
  box(10,52,24,23,ink);box(12,53,20,20,leaf);box(15,54,5,16,mint);box(8,49,28,5,ink);box(10,50,24,2,mint);
  for(const [j,x] of [65,114,143,164,207,263].entries()){
   box(x-6,66,13,11,red);box(x-8,63,17,4,ink);box(x-7,63,15,2,pink);
   if(lit){line(x,62,x,52,leaf,2);sprouts(g,x,63);bloom(g,x,49+j%2*4,j%3+1,2)}
  }
  if(kind!=null){
   const x=[122,207,255][spot],y=[29,34,22][spot];
   box(x-18,5,38,50,'#c1ffff22');line(x-18,5,x+19,5,pale);line(x+19,5,x+19,54,pale);
   line(x-16,20,x-6,10,'#fffbe488');line(x-16,27,x-7,18,pale);
   box(x-3,y-15,7,7,'#efcf88aa');bloom(g,x,y,kind,5)
  }
  if(c.dataset.blbPicture==='glass'){box(0,0,288,88,'#ecbb7733');box(2,2,32,8,ink);for(let i=0;i<5;i++)box(5+i*6,4,3,4,gold)}
 }
 function patchArt(c,stage,index){
  const g=art(c,32,32),{box,dot,pt}=g;
  box(0,0,32,32,'#633943');box(1,1,30,29,'#a35e42');box(1,1,30,3,'#c58853');box(1,27,30,3,'#7e4439');
  for(let j=0;j<13;j++)box(3+(index*7+j*11)%25,5+(j*7+index)%21,j%3+1,1,j%2?'#783e3c':'#da8556');
  dot(16,20,8,3,'#713a39');
  if(stage===1){
   dot(16,17,6,5,ink);dot(16,16,5,4,gold);g.line(14,14,17,14,white);
   g.poly(lime,[16,12,18,7,24,6,22,10])
  }else if(stage===2){sprouts(g,16,22);g.line(16,19,16,12,leaf,2)}
  else if(stage===3||stage===4){
   sprouts(g,16,24);g.line(16,23,16,11,leaf,2);
   if(stage===4){dot(16,11,3,4,leaf);dot(16,10,2,3,gold)}
   else bloom(g,16,11,index%3+1,3)
  }
  else{pt(13,20,'#462d40');box(16,19,3,1,'#462d40')}
 }

 // 手画的三张底图。每盘都能从“已满”或“剩下全种”逐步推出，不需要试错。
 function layout(name,code){
  const side=Math.sqrt(code.length);
  const soil=[],lamps=[];
  for(const [i,v] of [...code].entries())if(v==='.')soil.push(i);
  for(const [i,v] of [...code].entries())if(v!=='.'){
   lamps.push({i,need:+v,near:soil.filter(j=>Math.abs(i%side-j%side)<=1&&Math.abs(Math.floor(i/side)-Math.floor(j/side))<=1)})
  }
  return {name,code,side,soil,lamps}
 }
 const beds=[layout('值日窗','.1.1..01.'),layout('门前砖','01...12.1..2.1..'),layout('回水湾','2..20...2.2.21..1.2.1.1..')];
 const count=(arr,spots)=>spots.filter(j=>arr.includes(j)).length;
 const ready=(bed,arr)=>bed.lamps.every(l=>count(arr,l.near)===l.need);
 const at=(bed,i)=>`第${1+Math.floor(i/bed.side)}行第${1+i%bed.side}列`;
 const posNames=['左窗','月亮旁','右边'];
 function read(){
  const old=(!S.guest&&S.tasks.blb)||{};
  const pick=x=>Number.isInteger(x)&&x>=0&&x<3?x:0;
  const plots=beds.map((bed,j)=>{
   const p=old.plots?.[j]||{},clean=arr=>bed.soil.filter(i=>Array.isArray(arr)&&arr.includes(i));
   const seeds=clean(p.seeds);
   const history=Array.isArray(p.history)?p.history.slice(-18).map(item=>({
    seeds:clean(Array.isArray(item)?item:item?.seeds),wet:item?.wet===true
   })):[];
   return {seeds,history,seen:p.seen===true,wet:p.wet===true&&ready(bed,seeds),
    lamp:bed.lamps.some(l=>l.i===p.lamp)?p.lamp:bed.lamps.find(l=>l.need===0).i}
  });
  return {plots,tab:pick(old.tab),done:old.done===true,kind:pick(old.kind),spot:old.spot==null?1:pick(old.spot)}
 }
 function save(s){if(!S.guest){S.tasks.blb=s;persist()}}
 function tip(bed,arr){
  // 只根据题面推下一步。若已有标记与这一步相反，先让玩家在原格修正。
  const filled=[],clear=[];
  for(let k=0;k<bed.soil.length;k++){
   let progress=false;
   for(const lamp of bed.lamps){
    const {near,need}=lamp,left=need-count(filled,near);
    const free=near.filter(j=>!filled.includes(j)&&!clear.includes(j));
    if(!free.length||left!==0&&left!==free.length)continue;
    for(const spot of free){
     if(arr.includes(spot)!==!!left){
      let why;
      if(!need)why='零灯旁的土都得空出来。';
      else if(!left)why='这盏灯要的花已经有地方了，其余都空着。';
      else{
       const open=free.length-count(arr,free);
       why=`除去不能种的地方，还差 ${open} 朵，恰好有 ${open} 个空位。`
      }
      return {lamp:lamp.i,spot,msg:`${why}${at(bed,spot)}${left?'放一粒':'拿回来'}。`}
     }
    }
    (left?filled:clear).push(...free);progress=true
   }
   if(!progress)break
  }
  return null
 }
 const picture=(what,text)=>`<canvas data-blb-picture="${what}" width="288" height="88" role="img" aria-label="${text}"></canvas>`;
 const btn=(act,label,val='',attrs='')=>b('blb'+act,label,val,'blb-key',attrs);
 function gift(s){
  return `<section class="blb-gift"${s.done?'':' hidden'}>
   <h3>窗上多出来的一朵　·　折角壶</h3>
   <p>我弟那年没种。他把一朵剪纸花贴在透明套上，从街对面看，好像真开在了屏幕里。给楼下等人的留一朵吧。</p>
   ${picture('gift','夜校窗边，玻璃纸上夹了一朵纸花')}
   <div class="blb-row">${flowers.map((f,i)=>btn('Flower',f,i)).join('')}${btn('Move','挪一格')}</div>
   <p class="blb-line" role="status"></p>
   <div class="blb-links">${a('arcKey-2','去柜台看空格帽的灯') }${a('btlLamp-7','让二号浮标瞧瞧月亮') }${a('blbAir','面包房里的人怎么说') }</div>
  </section>`
 }
 function openGame(s){
  const bed=beds[s.tab];
  return `<section class="blb-game" aria-label="数花圃">
   <div class="blb-mast"><b>数花圃</b><span>夜校 · 窗台版</span><span data-blb-score></span></div>
   <div class="blb-tabs">${beds.map((t,i)=>btn('Bed',t.name,i)).join('')}</div>
   <div class="blb-area">
    <div class="blb-grid" role="group" aria-label="方向键走格，空格或回车点灯和播种。" style="--blb-n:${bed.side}">
     ${[...bed.code].map((v,i)=>`<button type="button" class="blb-tile ${v==='.'?'blb-dirt':'blb-lamp'}" data-act="blbTile" data-val="${i}" tabindex="${i===s.plots[s.tab].lamp?0:-1}">${v==='.'?'<canvas width="32" height="32" aria-hidden="true"></canvas>':`<b>${v}</b><i></i>`}</button>`).join('')}
    </div>
    <div class="blb-rules">
     <p>灯上写几，周围就种几朵。斜角也算，<strong>零灯旁留空</strong>。</p>
     <p class="blb-sub">点灯看范围，点土放种子，再点取回。每盏都亮了再浇水。</p>
     <div class="blb-tools">${btn('Water','浇水开花') }${btn('Hint','指一步') }${btn('Undo','撤一步') }${btn('Clear','重新种')}</div>
     <p class="blb-status" role="status"></p>
     <small>方向键走格 · 空格选中 · H 提示 · W 浇水</small>
     <div class="blb-reopen"${s.done?'':' hidden'}>${btn('View','看看窗上 ↓')}</div>
    </div>
   </div>
   ${gift(s)}
  </section>`
 }
 function block(r){
  const id=r.id;
  if(id==='blbGlass')return `<figure class="blb-photo">${picture('glass','斜着拍的窗角，透明的边比月亮多伸出去一截')}<figcaption>燕尾夹　·　两张相片里只有这张拍全了透明的边。${a('blbTurn','放大看缺口')}</figcaption></figure>`;
  if(id==='blbPlay')return S.guest?`<figure class="blb-photo">${picture('sample','夜校旧窗台上的一排小花盆')}<figcaption>访客阅览的是夜校样张。回到校对席可以试种。</figcaption></figure>`:openGame(read());
  if(S.guest||!['arcKey-2','btlLamp-7'].includes(id))return '';
  const s=read();if(!s.done)return '';
  const key=id==='arcKey-2';
  return `<aside class="blb-back">
   <b>${key?'空格帽 · 柜台底下那张纸':'二号浮标 · 试灯以后'}</b>
   <p>${key?'灯底下我画的是凳子。看你种了一窗台，才发现凳子上摆盆花正好。':'这回我收着手，先让月亮亮一晚。你从那头挪一挪，我从这头看，纸边翘起来了。'}</p>
   ${picture('echo','照着旧窗台摆回去的纸花')}
   <div class="blb-row">${btn('Move','挪挪纸花') }${btn('Cycle','换一朵') }</div>
   <p class="blb-line" role="status"></p>
   <div class="blb-links">${a('blbPlay','回到数花圃') }${key?a('btlLamp-7','谁点错了月亮'):a('arcKey-2','台灯底下真的有凳子吗')}</div>
  </aside>`
 }
 function decorate(root,s){
  if(!root||!s.done)return;
  root.hidden=false;
  const c=root.querySelector('canvas[data-blb-picture]');
  windowArt(c,s.kind,s.spot,true);
  const label=flowers[s.kind]+'，夹在'+posNames[s.spot]+'。'+[
   '让柜台那边也看得见。','在楼下看正好能挨着月牙。','往边上去一点，空出一片天空。'
  ][s.spot];
  c.setAttribute('aria-label',label);
  root.querySelector('.blb-line').textContent=label;
  for(const t of root.querySelectorAll('[data-act=blbFlower]'))t.setAttribute('aria-pressed',String(+t.dataset.val===s.kind))
 }
 function status(bed,plot){
  const l=bed.lamps.find(t=>t.i===plot.lamp);
  return `这盏灯要 ${l.need} 朵，旁边已有 ${count(plot.seeds,l.near)} 朵。`
 }
 function paint(root,s,text='',tipSpot=-1){
  const bed=beds[s.tab],plot=s.plots[s.tab],lights=bed.lamps;
  const chosen=lights.find(l=>l.i===plot.lamp);
  const lit=lights.filter(l=>count(plot.seeds,l.near)===l.need).length;
  root.querySelector('[data-blb-score]').textContent=`亮灯 ${lit}/${lights.length}`;
  root.querySelectorAll('[data-act=blbBed]').forEach((item,i)=>{
   item.setAttribute('aria-pressed',String(s.tab===i));item.textContent=beds[i].name+(s.plots[i].seen?' ✿':'')
  });
  const cells=root.querySelectorAll('.blb-tile');
  cells.forEach((cell,i)=>{
   const l=lights.find(t=>t.i===i);
   let label;
   if(l){
    const n=count(plot.seeds,l.near),over=n>l.need;
    label=`灯要 ${l.need} 朵，已有 ${n} 朵。点亮范围`;
    cell.classList.toggle('blb-ok',n===l.need);
    cell.classList.toggle('blb-over',over);
    cell.setAttribute('aria-pressed',String(i===chosen.i));
    cell.querySelector('i').textContent=n===l.need?'✓':over?'!':'';
   }else{
    const seeded=plot.seeds.includes(i);
    label=seeded?plot.wet?'开花了':'有种子，再点取回':'空土，点一下播种';
    cell.setAttribute('aria-pressed',String(seeded));
    cell.classList.toggle('blb-near',!plot.wet&&chosen.near.includes(i));
    cell.classList.toggle('blb-point',i===tipSpot);
    const c=cell.querySelector('canvas');
    patchArt(c,seeded?plot.wet?3:1:0,i)
   }
   cell.title=at(bed,i)+'，'+label;
   cell.setAttribute('aria-label',cell.title)
  });
  root.querySelector('[data-act=blbUndo]').disabled=!plot.history.length;
  root.querySelector('.blb-status').textContent=text||(plot.wet?'花开了，看看窗上。':lit===lights.length?'全亮了！浇水试试。':status(bed,plot));
  root.querySelector('.blb-reopen').hidden=!s.done;
  decorate(root.querySelector('.blb-gift'),s)
 }
 function focusCell(root,index){
  const cells=root.querySelectorAll('.blb-tile');
  cells.forEach((t,i)=>{t.tabIndex=i===index?0:-1});
  cells[index].focus({preventScroll:true});
  cells[index].scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
 }
 function showGift(root){
  const g=root.querySelector('.blb-gift');
  if(!g||g.hidden)return;
  g.querySelector('[aria-pressed=true]').focus({preventScroll:true});
  g.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
 }
 function record(plot){
  plot.history.push({seeds:plot.seeds.slice(),wet:plot.wet});
  if(plot.history.length>18)plot.history.shift();plot.wet=false
 }
 let runner=null;
 function leave(){
  if(runner!==null)cancelAnimationFrame(runner);
  runner=null
 }
 function sprout(root,plot){
  if(S.quiet||reduce)return;
  const planted=plot.seeds.map(i=>[root.querySelector('.blb-tile[data-val="'+i+'"] canvas'),i]);
  const start=performance.now();
  let last=-1;
  function frameAt(time){
   runner=null;
   if(!root.isConnected)return;
   const step=S.hidden||S.quiet||dlg.open?3:Math.min(3,Math.max(0,Math.floor((time-start)/175)));
   if(step!==last){
    for(const [c,i] of planted)patchArt(c,[1,2,4,3][step],i);
    last=step
   }
   if(step<3)runner=requestAnimationFrame(frameAt)
  }
  frameAt(start)
 }
 function operate(root,key,i){
  if(!root||S.guest||S.hidden||dlg.open)return;
  const s=read(),bed=beds[s.tab],plot=s.plots[s.tab];
  let text='',point=-1;
  if(['Move','Cycle','Flower'].includes(key)){
   if(!s.done)return;
   if(key==='Move')s.spot=(s.spot+1)%3;
   if(key==='Cycle')s.kind=(s.kind+1)%3;
   if(key==='Flower'&&flowers[i])s.kind=i;
   save(s);decorate(root.querySelector('.blb-gift')||root,s);return
  }
  switch(key){
   case 'Bed':
    if(!beds[i]||s.tab===i)return;
    leave();
    s.tab=i;save(s);
    root.outerHTML=openGame(s);
    {
     const fresh=document.querySelector('.blb-game');
     bind(fresh,s);fresh.querySelectorAll('[data-act=blbBed]')[i].focus({preventScroll:true})
    }
    return;
   case 'Tile':
    if(!bed.code[i])return;
    if(bed.code[i]!=='.'){plot.lamp=i;text=status(bed,plot)}
    else if(plot.wet)text='这块已经开花。选「重新种」可以再试一回。';
    else{
     record(plot);
     plot.seeds=plot.seeds.includes(i)?plot.seeds.filter(j=>j!==i):plot.seeds.concat(i)
    }
    break;
   case 'Clear':
    if(plot.seeds.length)record(plot);
    plot.seeds=[];plot.lamp=bed.lamps.find(l=>l.need===0).i;
    text='腾出这块地了。想找回原样就撤一步。';break;
   case 'Undo':{
    if(!plot.history.length)return;
    const prior=plot.history.pop();
    plot.seeds=prior.seeds;plot.wet=prior.wet&&ready(bed,prior.seeds);break
   }
   case 'Hint':{
    const t=tip(bed,plot.seeds);
    if(t){plot.lamp=t.lamp;point=t.spot;text=t.msg}
    else text=plot.wet?'窗上有朵纸花，试试挪一挪。':'每盏灯都满意了，可以浇水。';
    break
   }
   case 'View':showGift(root);return;
   case 'Water':{
    const wrong=bed.lamps.find(l=>count(plot.seeds,l.near)>l.need)||bed.lamps.find(l=>count(plot.seeds,l.near)<l.need);
    if(wrong){
     plot.lamp=wrong.i;
     text=status(bed,plot)+(count(plot.seeds,wrong.near)>wrong.need?'多了。点土收回一粒。':'还缺花。试试「指一步」。')
    }else{
     plot.wet=plot.seen=s.done=true;
     text=bed.name+'开花了！窗上还多出一朵纸的。'
    }
    break
   }
   default:return
  }
  leave();save(s);paint(root,s,text,point);
  if(key==='Tile'||point!==-1)focusCell(root,point!==-1?point:i);
  if(key==='Undo'&&!plot.history.length)root.querySelector('[data-act=blbHint]').focus({preventScroll:true});
  if(key==='Water'&&plot.wet){
   sprout(root,plot);
   const actionButton=root.querySelector('[data-act=blbView]');
   actionButton.focus({preventScroll:true});
   actionButton.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
  }
 }
 function bind(root,s){
  paint(root,s);
  root.onkeydown=e=>{
   if(S.guest||S.hidden||dlg.open||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||e.target.closest('.blb-gift'))return;
   const k=e.key.toLowerCase();
   if(k==='w'||k==='h'){e.preventDefault();if(!e.repeat)operate(root,k==='w'?'Water':'Hint');return}
   if(!e.target.matches('.blb-tile'))return;
   const i=Number(e.target.dataset.val),n=beds[s.tab].side;
   const moves={arrowleft:i%n?i-1:i,arrowright:i%n<n-1?i+1:i,arrowup:i>=n?i-n:i,arrowdown:i+n<n*n?i+n:i,home:0,end:n*n-1};
   if(owns(moves,k)){e.preventDefault();focusCell(root,moves[k])}
  }
 }
 function hydrate(el){
  const pictures=el.querySelectorAll('canvas[data-blb-picture]');
  if(!pictures.length)return;
  const s=read();
  for(const c of pictures){
   if(c.dataset.blbPicture==='glass')windowArt(c,0,2,false);
   if(c.dataset.blbPicture==='sample')windowArt(c,null,0,true)
  }
  for(const root of el.querySelectorAll('.blb-back'))decorate(root,s);
  const game=el.querySelector('.blb-game');
  if(game)bind(game,s)
 }
 function action(key,val,button){
  if(!key.startsWith('blb'))return false;
  operate(button.closest('.blb-game,.blb-back'),key.slice(3),Number(val));return true
 }
 Q.modules.push({block,hydrate,action,leave});
})();
