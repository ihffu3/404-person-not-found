(() => {
  'use strict';
  const A='半截天线',B='海螺耳',C='压脚板',D='电波糖',Y='燕尾夹',F='小半卷',Z='线疙瘩';
  const join=(id,to,label)=>(Q.more[id]??=[]).push([to,label]);
  function post(id,site,title,who,date,text,opts){
    Q.page(id,site,title,who,date,text,opts);
    return (name,at,body,links=[])=>Q.reply(id,name||who,at,body,{links});
  }
  join('rodSound-4','votSmall','真拿收音机罩去罩鼠标了吗');
  join('choWait-3','votDust','谁给招灰的家伙量了腰围');
  Q.echoPlace(D,t=>t.vot?.done,'rodSound-4','奖品罩缩小一圈，正好给鼠标穿');

  const dust=post('votDust','dv','放映室窗台，今早谁给收音机穿了只袖子',Y,'2009-03-04 10:08',
    '天暖，拿抹布来收拾窗台，发现那台老收音机裹在半只旧袖子里。还扣住一粒扣，我从左边解了半天没解开。昨天走得最晚那位，你出来示范一下，怎么把手伸进去？',
    {board:'器材角',tags:'防尘罩 收音机罩 招灰 话筒 灰尘 旧袖子 窗台 听广播',
      links:[['choWait-3','去年那块擦黑的手帕'],['votOld','电台也来量尺寸'],['votPoll','还缺你挑一件']]});
  dust('水塔下','2009-03-04 10:21','我昨天负责擦话筒。家里旧手帕不够，问他们借了件衬衫。袖子到哪儿去的，我也想问。');
  dust(C,'2009-03-04 11:13','先把它翻个面。你抠的那颗是备用的，钉死了。');
  dust('','2009-03-04 11:37','翻过来看见个小口袋。上面绣着一个人名，别是你家小孩儿上学还要穿的吧。');
  dust(C,'2009-03-04 11:49','写的我名字，头两个字我妈绣的，最后一个我自己补上去，那时候哪知道衣裳反面扎了结正面也能看见。');
  dust(A,'2009-03-04 13:28','我有件短袖能穿上吗？你量一下肚子最大那圈，顺着背带往下两寸，那里有个鼓出来的包。');
  dust(D,'2009-03-04 15:55','隔壁做活动缺奖品，我先过来排一只。最好顶上有个绳耳，一提就能把收音机放出来。');
  dust(B,'2009-03-04 16:24','把手腾出来还得按开关呢，给它加个喙，拿指头勾一下，就能顺势把它拎走。');
  dust('','2009-03-04 17:42','你俩去画，我出一把尺。现在谁把我桌上的抹布拿去量了？');

  const old=post('votOld','radio','听众票箱 · 给值班室挑一件收音机罩',D,'2009-03-21 18:16',
    '三个样子排好了。头一件是船上有盏灯，第二件白鹭照镜子，第三件一只青蛙把腮帮子吹得鼓鼓的。你想在值班室窗台看见哪件？这周六开票，下周六晚饭前封箱。',
    {board:'听众来信',tags:'第一届投票 老投票 投票结果 电台奖品 防尘罩 收音机套 收音机罩 旧票箱 灯船 白鹭 青蛙',
      detail:'讲好，一人挑一件，得票最多的印在正面。里布由头名那位和裁缝商量。先给值班室做一只，再照样打几件，留给下回猜响的听众。\n信封上不用贴布头，样子都在家里。上回收到的半尺红绒子，我从信箱里往外拔了半天。',
      links:[['votDust','从放映室借来的尺'],['votStill','有人从片子里认出了别的鸟'],['votPoll','看这回的新图样']]});
  old(C,'2009-03-21 18:34','第三只嘴边那个圈是汽水泡，它手上有把瓶起子。放大看，省得明天有人来问我青蛙怎么抽烟。');
  old(A,'2009-03-21 19:17','舱里小灯借我家收音机那一点红画的。我爸听完戏会把天线往下一按，船这就进港了。');
  old(B,'2009-03-21 20:02','白鹭背后那根弯的是它梳子，原来我想给它几根头发，朋友说没长出来先别操心。');
  old('三块五','2009-03-24 18:03','头两件今天差三票，昨儿傍晚也差三票。我盯了一碗面的工夫，两边都往上蹦。');
  old('','2009-03-28 17:31','封箱。灯船四十六，梳头鹭四十三，汽水蛙三十一。收了一百二十票，写纸条的那位你也算进去了，别再补寄。');
  old(A,'2009-03-28 17:42','问问画第二张的，白的那块能不能只往边上挪半寸？挪得开我就带花样来。');
  old(B,'2009-03-28 18:05','行。图纸交给门口的人了。我得回去，他叫我别再往鸟脑袋上种头发。');
  old(C,'2009-03-29 07:32','头名比我会挑东西，布够宽，就是得拆开原来的折痕，别在那个白的地方留道杠。');
  old('','2009-04-04 09:12','头一件领回来了。我们几个人一人提一下，收音机从早上到现在换了六回地方，天线还没来得及拉开。');

  const still=post('votStill','dv','剪进片尾的那只白鹭，谁有它正脸',F,'2011-08-19 21:36',
    '两年前电台给听众发过一批小布罩。今天来补拍，半条绳上晾了五六只，风一吹这边低头，那边跟它一块低头。剪到片尾给每只鸟都按了个名字，芝麻、汤圆、芝麻汤圆，后头实在想不出来了。',
    {board:'样片交换',tags:'白鹭 逆光社 晾衣绳 奖品 收音机罩 布罩 片尾 芝麻汤圆',
      detail:'看样片的人说，那年最后翻盘的是这只梳头鹭。画画的人别躲，来领你那只汤圆。\n拍摄札记　机位在窗台右边，风大，最后一只拧了个身。主人提着搪瓷盆走过来，问我衣裳有没有进画面。',
      links:[['votOld','翻出当年封箱那一层'],['votPress','剪报窗底下有人举手'],['votLining','晾衣绳上没拍到的那面']]});
  still(B,'2011-08-19 21:49','我画的。没想到过了两年我还能听到一句赢了。到底什么时候翻的？我当晚吃了碗败仗面，咸得很。');
  still('','2011-08-19 22:08','片头多出来一小截，我明天把它带出来。天上那些白的拍得清，就没拍清人。');
  still(A,'2011-08-20 07:16','船那一件还在吗？我家有只用了两年，我爸怕旧了不肯洗。');
  still(Z,'2011-08-20 08:56','我还以为那条绳上晒的是围兜。我站楼下伸手接了好几次，一只都不肯掉。');
  still('','2011-08-20 09:34','会掉的都拿两个夹子夹上了。水往下滴，晾到第二个下午，夹子底下的边还湿。');
  still(Y,'2011-08-20 11:10','你当时说拿来拍的是一排小船。写片名的等了一晚上，给取名叫《船到岸边全飞了》。');
  still('','2011-08-20 11:16','这名先留下，我叫人帮忙问一声。');

  const news=post('votPress','press','说我赢了的那位，隔两年能补张奖状吗',B,'2011-08-23 08:20',
    '昨晚接到老同学的电话，说报摊夹着一张白鹭的相片，底下写的是「两年前票选出来的听众奖品」。我穿着拖鞋跑过去，见一排全是我画的鸟。回家把当年抄的数拿出来，怎么也凑不够多出来那三票。',
    {board:'读者来信',tags:'白鹭 灯船 头名 票选奖品 报摊 听众投票 谁赢了 票数 翻盘',
      links:[['votStill','片尾还没写完的名字'],['votOld-5','三月二十八日，封过箱的数字'],['votLining','后来借到一只干的']]});
  news('向晚','2011-08-23 08:45','你看右下的小字了没？相片是放映室送的，连下面一截晾衣绳都给登出来了。');
  news('','2011-08-23 08:52','最下面折进去半行。报摊那位不肯我把胶布揭下来，叫我明天穿双正经鞋子去。');
  news('三块五','2011-08-23 09:16','我替你念。「阴天也得晾一晾」。最右边那只还露了小半点橘红色，我没看见它长腿。');
  news(A,'2011-08-23 09:33','那点橘红的照你画的在嘴上，我画的在船上。别忙补奖状，我先问问家里那件能不能借。');
  news('','2011-08-23 10:04','我妈已经腾出个钉子给我挂奖状了，听见借东西，她说先拿个好衣架去。');
  news(D,'2011-08-23 12:11','票箱的数我当场在信封上写了一遍。三张图的先后，跟现在网页上那个一样。');
  news('','2012-01-14 17:20','衣架还回来，奖状没要成，钉子上总算能挂件东西了。',[['votLining','你们也来翻翻看']]);

  const lining=post('votLining','pic','这只洗过一次的，先把下摆掀起来',C,'2012-01-14 16:08',
    '借来刚晾干的一只。这个大口袋，做法跟我那件旧衬衫差不多，先顺着边上那条牙白的线往下摸。摸到当年我把针扎进指甲的地方，试试看，哪一面朝外？',
    {board:'手工作业',tags:'电台奖品 票选 翻面 里布 防尘罩 白鹭 灯船 里子 收音机罩 旧衬衫',
      detail:'当时做的是两层罩，先缝好两片边，再翻出来合底。缝份藏在里面，两边都能当外面用。洗过翻到里子那一面晒，正面的橘红不容易褪。\n得票最多的是顶灯船。画船的人拿了第二张图来，说天一黑，船还得给岸上的鸟照一会儿。',
      links:[['votPress','空出来的那枚钉子'],['votStill','晾衣绳上的样片'],['votSmall','后来做的小一号']]});
  lining(B,'2012-01-14 16:17','你把它翻过来的时候我正接着水，接了满满一手。原来每条船回家都带着我这只。');
  lining(A,'2012-01-14 16:41','你让人捎过来的图纸，梳子尖超出来半寸。我妈又给你把手柄加长了。');
  lining('','2012-01-14 16:50','本来没那么长。我说这几根白线剪了可惜，就让它沿着边子一直绕到鸟嘴上。');
  lining(F,'2012-01-14 17:23','借我拿回去补一下片尾。上一版飞走的那几条船，有一只好歹能回来了。');
  lining('三块五','2012-01-14 18:37','青蛙去哪儿了？我连着三回都挑它那张，回回它落在纸最底下。');
  lining('','2012-01-14 18:49','去提手上瞧。最顶头两粒小圆扣，一个绿的，一个黄绿的，凑齐了就是它两只眼。');
  lining('三块五','2012-01-15 08:26','找到了！前两回给人挑纸颜色都点绿的，真到票箱只投了一次。它眼睛做得比我的大。');
  lining(D,'2012-01-15 10:04','值班室那一只，星期一船靠岸，星期二鸟靠岸。星期天我们休息，谁也别去给它翻。');

  const small=post('votSmall','radio','说好给鼠标罩一只，结果连键盘也进去了',D,'2017-07-03 19:48',
    '收拾猜响节目的旧信。三年前我答应拿奖品去给人罩鼠标，第二天真带去一只，往桌上一扣，那只小家伙从左边走到右边，得跋山涉水。照片今天才洗出来，拍的是一大片布，角上冒出一根黑线。',
    {board:'听众来信',tags:'收音机罩 电台奖品 鼠标罩 鼠标套 猜响 葵花子 猜声音 键盘 防尘罩',
      links:[['rodSound-4','当年是谁说了声葵花子'],['votLining','顶上有两颗扣的那件'],['votFoot','小家伙真的走了'],['votPoll','给它单独挑一件']]});
  small('小鱼干爸','2017-07-03 20:10','我闺女记得。她负责在那头拽，拽一下我就装作往前跳一格。后半截鼠标早拿开了。');
  small('三号机','2017-07-03 20:47','那天我过来看，半个键盘不见了。把布抽开，才知道前面那位拿什么垫高的。');
  small(A,'2017-07-04 06:43','现在有小号了吗？我爸叫我给他单做一个。大件舍不得洗，这只想搁口袋里，吃早饭的时候摸一摸。');
  small(C,'2017-07-04 07:29','小的要是也拿双层，口袋里鼓鼓囊囊，摸着得像半块发糕。来把手伸一伸，我看看做几寸。');
  small(A,'2017-07-04 07:56','他手大，拿小鼠标，别照我量。小时候骑车，一只手能给我遮半路太阳。');
  small(B,'2017-07-04 12:31','能给那只会动的拍一趟吗？机位放桌子上，正好能拍到它翻过一粒回车。');
  small('','2017-07-04 13:22','明儿送到放映室，字别给翻没了，隔壁夜校用这副键盘上课。');

  const foot=post('votFoot','dv','桌面试片 · 谁把鼠标的鞋穿在头上了',B,'2018-05-23 18:28',
    '上回来的是个大被窝，这回来的是一双小鞋。一只顶灯船，一只梳头鹭。画船的说他爸嫌一个不够，要替同桌也带一个。人家没说给谁穿，前排两个孩子已经先脱袜子了。',
    {board:'样片交换',tags:'鼠标套 小布鞋 桌面短片 鼠标 片尾 动画 逆光社 防尘罩',
      detail:'镜头从桌面往上抬，书架下的一团白布动了一下。前头的人拽黑线，桌子后头那位压着自己的袖子笑。镜头落下来，白鹭已经走到键盘右边，船还没出发。',
      links:[['votSmall','第一次遇到这么大的键盘'],['votStill','当年的片尾'],['votPlans','新衣服要加一号']]});
  foot(F,'2018-05-23 19:14','手腕上青一块的是我的。后头有人问还疼不疼，人家不知道我给台灯涂过漆。');
  foot(C,'2018-05-23 19:29','怎么又把耳朵放脚后跟了？说好了线往哪边出就朝着哪边放，免得把耳朵压扁。');
  foot('','2018-05-23 19:47','它老想往回跑，我把黑线挪到另一边了。一松手，原路回家。');
  foot('小鱼干爸','2018-05-24 10:34','我给小的看了。她说那两只凑一双，可以试试把自己手指头伸进去，在桌上跑个来回。');
  foot(Y,'2018-05-24 13:06','以后试片晚一刻钟开始，刚走到门口，先有一队手指头过桥。');
  foot(A,'2018-05-24 14:58','爸来领了。把同桌那只留给前排，说明年还来领一只大的，好把手也搁进去。');

  const plans=post('votPlans','pic','借我一盏灯照照，十二年前那三个又来了',C,'2021-11-20 14:15',
    '我把那三个旧样子摊在案板上，问来借机子的人还想不想做。一个打完电话说船舱要加宽，一个拿着把梳子说今天终于够长了。我给自己的小家伙留了三只玻璃瓶，一点儿绿色都不舍得浪费。',
    {board:'手工作业',tags:'新图样 竞选图 设计图 收音机罩 样衣 小夜渡 卷毛鹭 汽水蛙 夏天 绿汽水 旧花样',
      detail:'船上添了一位看书的人，手边搁着个茶缸。鹭把三根长毛往外卷，一滴水都挂不住。蛙吹起来的泡泡，孩子们提议画大点，他想坐进去。\n小件用剩下的布裁，小到装得下电脑那只鼠标，大到一把能抓住。',
      links:[['votLining','翻出当年的针脚'],['votFoot','带走的小鞋'],['votNew','今晚听三位自己讲']]});
  plans(A,'2021-11-20 14:38','点灯那只手比船桨还粗，叫你们见笑。我爸自己描的，灯还是那盏灯。');
  plans(B,'2021-11-20 15:24','三根长毛我只同意卷两根。第三根别动，留给人把它从一排布样里抽出来。');
  plans('','2021-11-20 15:32','来不及了，向外卷得像小葱。你要不嫌碍事儿，给它加个木梳把。');
  plans('小光圈','2021-11-20 18:02','我家的说第三幅画的时候她也来过。问这次有没有把玻璃瓶底下那圈花纹留下来。');
  plans('','2021-11-20 18:35','留下来了。她拿瓶底蘸了一圈粉饼，盖一个就要拿抹布把旁边擦干净。谁的粉饼？');
  plans('小光圈','2021-11-20 18:51','蓝铁盒里那块是她自己玩橡皮泥压的。我那块你们先别碰，今天我得用。');
  plans(D,'2021-11-21 10:28','今年的信里夹了几张小画，明年念给听众，别忙把三幅全剪了。');

  const appeal=post('votNew','radio','画一件小衣裳，给你半分钟替它拉票',D,'2022-06-18 18:12',
    '三封信，排成一排，离话筒最近的先念。画船的非要自己来，画鸟的借了把梳子说要弹一段。画青蛙那位老早就到，刚去楼下给大伙儿买水，才把空瓶子抱上来。',
    {board:'听众来信',tags:'拉票 网页投票 投票选款 票箱 三封信 设计图案 收音机防尘罩 收音机穿哪件',
      detail:'小夜渡　傍晚，把书带上船，回去还有半小时。我想给要走水路的人画一盏不会摇的灯。\n卷毛鹭　我妈早上梳头有一撮总翘着，我拿它画一只鸟，神气得很。\n汽水蛙　上回只露两只眼，这回胳膊腿都画全了，烦你们给我家这位腾块空地。',
      links:[['votPlans','桌上排过一回'],['votOld','听听上回怎么选'],['votPoll','带小票去投一回']]});
  appeal('水塔下','2022-06-18 18:49','三段我都听了，吹瓶子那一下，是谁在旁边听得咯咯笑？');
  appeal(C,'2022-06-18 19:01','我。人家教我一吹就响，我吹了十来回，楼下那位替我把汽水灌回去半截。');
  appeal(B,'2022-06-18 19:27','我妈第一次上收音机，昨天特地把头发梳直了。今天听见我还在讲那撮毛，给我寄了张照片。');
  appeal(A,'2022-06-18 20:12','我看见了。你小时候站她旁边，头顶那撮翘得比她厉害。');
  appeal('','2022-06-19 08:16','样子在橱窗里摆一天，来得早的帮忙描一笔。纸签子放旁边，得空往小匣子里投一张。');
  appeal(Y,'2022-06-19 13:37','有只卷毛鹭只描了半边，先别撤。人家妈妈说等午觉醒了，他要回来画另一半。');
  appeal('','2022-06-19 18:33','收摊点了四十七张。小夜渡十六，卷毛鹭十六，汽水蛙十五。纸签一捆捆好，不往里头再塞了。');

  const poll=post('votPoll','radio','收音机穿哪件？江面电台网页投票',D,'2023-08-17 08:21',
    '把去年六月橱窗边的纸签子照原数排好，另开一扇小窗。值班台上那只收音机、旁边那只鼠标，一大一小，穿同一款。选你喜欢的图，点投票，记得回电台首页看看，里子也替你缝上了。',
    {board:'江面夜话',tags:'投票 投票站 网页投票 网络投票 投票箱 票数 票数图 拉票 改票 撤票 投一票 我要投票 选图样 电台投票 新一届 选款式 收音机罩 收音机穿衣服 票选 头票 投瓢 投漂 投飘 收音机防尘罩 網頁投票 給收音機選衣服 收音机穿哪件',
      detail:'这次只做给你桌上的这一台看。原来那四十七张签和更早的旧票数都不挪。自己加一票，改选会把刚才那票移过来，收回以后小衣裳也一起收起来。\n票数齐平就让它们并排，你挑的图样照常上桌。好好揭开罩子再听，保准那只鸟不会抢着唱。',
      links:[['votNew-7','去年的四十七张纸签'],['votOld','二〇〇九年封箱结果'],['votSmall','去给鼠标试小的'],['radio','回电台首页']]});
  poll(A,'2023-08-17 08:37','船上那位今天把书都翻开了。要是看见一对眼镜架在灯旁边，留给我爸。');
  poll(B,'2023-08-17 08:59','我妈在旁边按了两回梳子，我教她先把鼠标上的布罩揭开，这回按对了。');
  poll(C,'2023-08-17 09:22','来跟我领布的，记得把里面那一面也挑好。一翻两件，拆开让我重缝可就麻烦了。');
  poll('小鱼干爸','2023-08-17 10:11','我挑了个汽水蛙，小的帮我挪到白鹭那边去了。她说关掉窗口，隔天来摸一下，就知道我有没有又偷偷换回来。');
  poll('','2023-08-17 10:15','挪几回都行，匣子里还是你的那一张。别把你家这只跟我这只换了，提手那两颗绿的我焐了半天。');
  poll(Y,'2023-08-17 12:46','先替我把收音机掀开，刚才有人把当年擦黑的那块手帕又提了一回。手帕有主人，我不过在边上笑了两声。',[['choWait-3','那句关于灰的话']]);
  poll('三块五','2023-08-17 14:05','我那一颗泡泡也给画上了。别往下拽，让它往上跑一跑，夏天还长。');

  Q.people[A]={id:'votWire',ico:'star',sig:'车不晃，船晃。书翻过来再看。',online:'傍晚，家里那根天线还没按回去',
    friends:[B,C,D,'小鱼干爸'],hobby:'在车船上画小灯，一张票根画一盏',avatars:['2009 缩进去的天线','2017 半路遮阳的大手','2021 开舱的小夜渡']};
  const wire=post('votWire','home','谁能把天线最后一节抽出来',A,'2009-03-06 21:20',
    '爸把拇指在上头一按，留个小圆头在外面。我拿两根指头怎么掐也掐不起来。过了一会儿他去厨房拎回一张饺子皮，我刚打算问包什么，那截银亮的杆儿就出来了。',
    {skin:'pixel',tags:'天线 票根 船舱 小夜渡 半截天线'});
  wire(C,'2009-03-07 07:35','我拿手上那截皮尺也能拉，正琢磨你们家那只要开几个眼呢。');
  wire('','2009-03-07 08:42','就一个。另一个小圆头是换台的。我爸找戏听，轻轻一拧，有时连隔壁的人也拧得开口跟着唱。');
  wire('','2011-08-23 18:56','找罩子去了。我爸说他不记得哪年赢的，只记得我画了一条船，回来一对翅膀。',[['votPress','谁把鸟送到我们家']]);
  wire(B,'2012-01-15 08:35','那这对白的归你，手里有多余那双鹭脚的话，给我寄一副，我的长得不一样高。');
  wire('','2017-07-04 08:18','那天骑车的手我画了两回，还是不够大。到今天我还是想不通，太阳那么大他一个人就能挡住。');
  wire('','2018-05-25 07:38','拿到小号的了。爸把拐弯的拇指往里一伸，像船后头竖根旗杆。',[['votFoot','他拿走了哪一只']]);
  wire('','2021-11-21 07:22','原来这十几年他在船上读的都是一本书。字太细，今天给他印大一点，一下子摊开三本。');

  Q.people[B]={id:'votEar',ico:'mail',sig:'浪来一下，发梢往上卷一下。',online:'早起，一把梳子从窗台梳到门口',
    friends:[Y,A,C,F],hobby:'给放映室写片名，接一小截没有拍到的尾巴',avatars:['2009 海螺头梳','2011 飞出片尾的鹭','2022 母女的两撮卷毛']};
  const ear=post('votEar','home','每次梳到耳朵都得停下来',B,'2009-03-17 12:24',
    '小时候头发打结，我妈给我讲过一回，耳朵边上住着个小海螺，梳子走到这儿得给它让条路。现在她给自己梳，我在旁边等，看看我家那个小邻居搬到哪里去了。',
    {skin:'lotus',tags:'海螺耳 发梢 梳子 白鹭 逆光社'});
  ear(A,'2009-03-17 13:04','搬到我家窗户底下了吧。有只白的每天踩着洗衣服的石头走两趟，到最后一级停下来挠头。');
  ear('','2009-03-18 07:28','你拿张纸帮我描一下它的腿。梳子我有，想给它画个及膝的套子。');
  ear('','2011-08-23 18:21','空钉子暂时挂一条毛巾。我妈说好久没看见自己写的大字了，她也想来写一张。');
  ear(C,'2012-01-15 08:58','毛巾还我，把白鹭挂起来。分点地方给底下那排绿的，省得挤着人家的眼。',[['votLining','底下那双眼']]);
  ear('','2018-05-24 17:44','短片的字幕写完，开头那一排人名光顾着往左走，最后一个字差点没跟上来。');
  ear('','2021-11-21 12:02','收到了两张照片，隔了三十年，我妈耳朵上还是我那只小海螺。她说是耳环，一对的，另外一只留给我。');
  ear('','2022-06-19 16:21','小朋友画完了。鸟头顶那一撮跟我一个方向，跟我妈相反，一开窗恰好谁也挡不着谁。',[['votNew-6','那半张没涂的纸']]);

  Q.people[C]={id:'votFootplate',ico:'folder',sig:'针脚拐个弯，夹层里有一只眼。',online:'机头灯关了，才腾得出脚来上楼',
    friends:[A,B,Z,'双线缝'],hobby:'把收拢的碎布做成防尘罩，给针线筐留一只布蛙',avatars:['2009 备用的一颗扣','2012 双层小布兜','2022 瓶底的汽水泡']};
  const presser=post('votFootplate','home','那粒扣子请留在袖口里',C,'2009-03-04 12:33',
    '以前做衣裳一定多钉一颗，省得找不着一样的。昨天有人问，为什么穿到破还有一颗扣子舍不得用。我拿出盒子给他数，这家里有十几件衣裳等着这颗呢。',
    {skin:'lemon',tags:'压脚板 缝纫机 备用扣 收音机罩 汽水蛙'});
  presser(Y,'2009-03-04 13:19','那我把袖子拿回来？还以为那颗大的是专门给我按的。',[['votDust','袖子在这儿']]);
  presser('','2009-03-04 14:06','留着。昨天我找了一对不太像的，搁一块都朝上望，是双好眼睛。');
  presser('','2011-08-24 09:28','台里那箱奖品落了灰，全抖开洗一遍，晾出去五件收回来六件。多出来那件是我自己的围兜。');
  presser(B,'2012-01-14 18:26','衣架还到门口了。别给我奶奶看，她要问这是缝给我的还是缝给我家收音机的。');
  presser('','2017-07-04 19:15','头回给鼠标做衣裳，那根黑尾巴一卷，扣眼得让半寸，记下。',[['votSmall','要一件更小的']]);
  presser('','2021-11-20 20:51','那孩子洗完手才拿我那盒粉饼。你们来问的好多，我也贴张瓶底印在这边。');
  presser('','2022-06-20 06:38','汽水瓶退回店里，人家退了几个硬币，正好够我买一对绿眼睛。摆在针线筐里，今晚又有伴儿了。');

  Q.doorbell.votWire=['你坐船靠窗还是靠里？靠窗的先帮我把书摊开来，风一吹，老爱替我翻面。','给你带张夹在书里的小画？','好，画灯吧。把里面那个看书的人画得再胖一点，他能把纸按住。','votPlans-1','灯是他亲手描的'];
  Q.doorbell.votEar=['您往门里让一点。我给这只小邻居留个缝，看它会不会沿着门框搬回原来那儿。','给它摆把梳子引路？','那我得把全家那几把都拿出来。最小那把让人画到了白鹭的嘴边，你也瞧瞧。','votOld-3','它梳头的时候没头发'];
  Q.doorbell.votFootplate=['能把腿边那只小绿瓶递过来吗？小孩要拿它印朵不太圆的花。','瓶底那圈凸出来的，合适吗？','就它！沾完一圈细粉，用完往桌边一磕。打那会儿起，案板上这些圆都是她印的。','votPlans-5','谁的粉饼少了一圈'];
  for(const id of ['votLining','votPlans'])Q.covers[id]=()=>Q.coverCanvas('data-vot="'+id+'"',352,144);

  const ink='#272239',dim='#493856',cream='#fff3c9',coral='#e85b39',leaf='#779d38',gold='#ffc34c',pink='#ee92a7';
  const oldNames=['顶灯船','梳头鹭','汽水蛙'];
  const cloth=['#283561','#236078','#953d42'],seam=['#e88c44','#85d6c0','#fac663'];
  const views=new WeakMap();
  function surface(c){
    if(!views.has(c))views.set(c,art(c,c.width,c.height));
    return views.get(c);
  }
  function place(g,x,y,scale,draw){
    g.ctx.save();g.ctx.translate(x,y);g.ctx.scale(scale,scale);draw();g.ctx.restore();
  }
  function lamps(g,old){
    const {box,line,dot,star,poly,pt}=g;
    for(let i=0;i<43;i++){
      const x=12+i*53%119,y=14+i*i%36;
      if(i%11)pt(x,y,i%3?'#d7d0dd':'#ffc687');else star(x,y,cream,2);
    }
    dot(111,25,9,9,cream);dot(107,22,8,8,cloth[0]);
    for(let x=9;x<136;x++){
      const h=Math.round(44+Math.sin(x*.15)*5+Math.cos(x*.38)*1.5);
      box(x,h,1,59-h,'#465984');
    }
    for(let x=9;x<135;x+=9){
      const y=51-(x*7%13);
      box(x,y,9,57-y,ink);box(x+2,y+2,2,2,honey(x));
      if(x%3)box(x+5,y+5,2,2,gold);
    }
    box(9,56,127,19,'#32658a');box(9,56,127,1,'#71b3b2');
    for(let i=0;i<30;i++)box(9+i*7%117,58+i*11%17,3+i%7,1,i%3?'#6cb4c5':cream);
    for(let x=55;x<82;x+=6)box(x,68+x%6,6,1,gold);
    poly(ink,[23,51,100,51,117,47,105,64,35,64]);
    poly(coral,[27,53,102,53,112,50,103,62,36,62]);
    line(31,57,106,57,cream);box(36,64,65,2,ink);box(102,58,3,3,cream);
    box(39,35,54,18,ink);box(42,37,48,14,honey(3));box(40,48,52,3,'#b05949');
    for(let x=44;x<=85;x+=14){box(x,38,12,10,ink);box(x+1,39,10,8,x===58?cream:gold);}
    if(!old){
      dot(63,42,3,3,ink);box(60,44,6,4,ink);
      line(58,44,63,46,'#fff');line(63,46,69,44,'#fff');box(64,42,2,1,cream);
    }
    box(35,32,62,5,ink);box(37,32,58,2,cream);box(44,28,45,4,'#ac5142');
    box(65,19,3,10,ink);line(67,20,80,18,ink,2);
    dot(66,20,8,8,'#fd9b4340');dot(66,20,5,5,'#da6f33');dot(66,20,3,3,gold);star(66,19,cream,2);
    dot(97,53,5,5,ink);dot(97,53,4,4,cream);dot(97,53,2,2,coral);
    box(28,68,6,1,cream);box(40,70,14,1,'#eebc71');
  }
  function honey(x){return x%2?'#f7a94d':'#db8360';}
  function egret(g,old){
    const {box,line,dot,poly,star}=g;
    dot(58,41,29,29,'#4e9697');
    for(let x=9;x<133;x+=11){
      const y=44+Math.cos(x)*6;
      line(x+2,y,x+3,67,'#90bc73');line(x+2,y+7,x+6,y+4,'#90bc73');
      box(x,y-5,4,9,'#ec9b53');box(x+1,y-5,2,2,gold);
    }
    for(let i=0;i<15;i++)box(10+i*23%115,66+i*5%9,6+i%5,1,i%3?'#70bfbd':cream);
    line(55,47,56,69,gold,2);line(63,50,71,67,gold,2);box(54,69,9,2,gold);box(70,67,8,2,gold);
    dot(58,49,22,13,ink);dot(57,49,21,12,cream);
    poly(cream,[35,48,20,54,48,56]);poly('#9fc6c5',[31,54,59,42,69,48,59,55]);
    line(45,53,62,47,'#eaf6d9',2);
    line(73,48,84,46,ink,10);line(81,47,72,30,ink,10);line(72,30,81,22,ink,10);
    line(74,49,85,47,cream,7);line(82,47,73,31,cream,7);line(73,31,82,23,cream,7);
    dot(90,26,12,9,ink);dot(91,26,11,8,cream);
    dot(94,25,3,3,ink);box(94,23,1,2,'#fff');dot(91,30,3,1,pink);
    poly(ink,[99,26,126,30,99,32]);poly(gold,[100,27,120,29,100,31]);
    line(111,30,109,39,ink,2);line(110,30,108,39,gold);
    box(97,38,27,5,ink);box(98,39,25,3,gold);
    for(let x=99;x<123;x+=4)box(x,42,2,7,gold);
    if(!old){
      for(let i=0;i<3;i++){
        const x=73+i*7,y=17-i%2*4;
        line(x+6,21,x-1,y,cream,2);dot(x-2,y,3,3,cream);dot(x-2,y+1,1,1,cloth[1]);
      }
      star(116,18,cream,2);
    }
    for(const x of [23,101]){
      dot(x,69,11,3,'#375e44');dot(x,68,8,2,'#95c153');
      dot(x+2,64,3,2,pink);dot(x-2,64,3,2,pink);dot(x,62,1,3,cream);
    }
  }
  function frog(g,old){
    const {dot,box,line,pt,star}=g;
    for(let i=0;i<23;i++){
      const x=12+(i*31)%120,y=13+(i*i*3)%57;
      dot(x,y,1,1,'#c25948');pt(x,y,'#ffc672');
    }
    dot(64,44,30,28,'#ef8f49');
    for(let i=0;i<3;i++){
      const x=i*12+14,y=50-i%2*7;
      box(x+2,y-7,5,11,ink);box(x,y,9,19,ink);box(x+1,y+2,7,15,leaf);box(x+2,y-9,6,3,gold);
      box(x+1,y+5,7,6,cream);box(x+3,y+6,3,3,redDot);box(x+3,y-5,1,8,'#a5e4a4');
    }
    dot(69,56,24,16,ink);dot(69,56,22,14,'#91b746');dot(68,57,15,12,cream);
    for(const x of [50,83]){
      dot(x,62,8,8,ink);dot(x,62,6,6,leaf);
      box(x-7,67,15,3,ink);box(x-5,67,11,2,'#b5db67');
    }
    dot(65,39,24,15,ink);dot(65,39,22,13,'#acd052');
    for(const x of [52,76]){
      dot(x,26,11,12,ink);dot(x,26,9,10,leaf);dot(x,26,7,8,cream);dot(x+2,25,4,5,ink);
      dot(x+3,23,1,2,'#fff');
    }
    dot(48,41,4,2,pink);dot(78,41,4,2,pink);
    line(56,43,64,46,ink);line(64,46,73,43,ink);
    if(!old){
      dot(73,44,3,3,ink);line(74,43,98,34,cream,2);
      for(const [x,y,r] of [[107,29,13],[122,47,6],[93,17,4],[100,58,9]]){
        dot(x,y,r,r,cream);dot(x,y,r-2,r-2,'#5b8b98');box(x-2,y-r+2,4,2,'#ddf5ee');
        pt(x+2,y+r-3,gold);
      }
      star(116,20,cream,3);
    }else{
      dot(101,37,10,10,cream);dot(101,37,8,8,'#77929d');dot(99,33,2,1,'#fff');
      line(81,57,104,46,ink,3);dot(107,46,6,5,cream);dot(107,46,3,2,ink);
    }
  }
  const redDot='#df5b42';
  function design(g,idx,old=false){
    const {box,line,dot}=g,col=cloth[idx],trim=seam[idx];
    box(3,8,139,73,ink);box(5,9,135,69,trim);box(8,11,129,65,col);
    [lamps,egret,frog][idx](g,old);
    for(let x=10;x<134;x+=6){box(x,9,3,1,cream);box(x,77,3,1,cream);}
    for(let y=14;y<74;y+=6){box(6,y,1,3,cream);box(138,y,1,3,cream);}
    for(let x=8;x<134;x+=9){dot(x+2,79,4,3,ink);dot(x+2,78,3,2,trim);box(x+1,78,2,1,cream);}
    line(65,7,69,1,ink,3);line(69,1,79,6,ink,3);
    for(const x of [66,79]){
      dot(x,7,4,4,ink);dot(x,7,3,3,x===66?'#71a86c':'#adc95c');box(x-1,5,2,2,cream);
    }
  }
  function candidate(c,idx,old=false){
    const g=surface(c);
    g.grad(0,94,'#d7bc99','#eed7a8');
    for(let i=0;i<67;i++)g.box(i*47%155,i*39%94,2,2,'#a876633c');
    place(g,5,5,1,()=>design(g,idx,old));
  }

  function wall(g){
    const {box,line,dot,pt,wire}=g;
    g.grad(0,94,'#5b3961','#a96361','#cd8059');
    for(let x=6;x<352;x+=18){box(x,0,2,100,'#643c5070');box(x+2,0,1,100,'#e9966844');}
    box(187,0,153,89,ink);box(190,0,147,85,'#e19861');box(194,0,139,82,'#373a73');
    g.ctx.save();g.ctx.beginPath();g.ctx.rect(194,0,139,82);g.ctx.clip();
    g.grad(0,81,'#2c3261','#675082','#ef9571');
    for(let i=0;i<54;i++)pt(198+17*i%133,1+i*i%40,cream);
    dot(294,21,10,10,cream);dot(290,18,8,8,'#554673');
    for(let x=193;x<335;x+=11){
      const y=44+(x*x)%18;box(x,y,12,28,dim);box(x+4,y-4,5,4,dim);
      for(let j=y+3;j<68;j+=5)for(let k=2;k<9;k+=5)box(x+k,j,2,2,(k+j+x)%3?'#c7765f':cream);
    }
    box(194,69,140,16,'#484874');
    for(let i=0;i<21;i++)box(194+i*47%138,70+(i*5)%9,4+i%9,1,i%3?pink:'#7da6cf');
    wire(188,5,342,23,17,ink);wire(188,10,342,28,17,ink);
    g.ctx.restore();
    box(260,0,5,82,ink);box(261,0,2,82,'#c7704b');box(184,84,159,6,ink);box(184,84,159,2,'#efa05a');
    box(0,91,352,5,ink);g.grad(94,51,'#d19761','#ae6556','#733e47');
    for(let i=0;i<67;i++)box(i*79%351,95+i*13%48,i%19+1,1,i%3?'#935150':'#de9965');
    for(let y=101;y<144;y+=17){box(0,y,352,1,'#873f47');box(0,y+1,352,1,'#ffc87a66');}
    // 墙上压着节目单，下沿留给订书钉。
    box(8,9,64,54,dim);box(11,10,59,49,cream);box(12,12,57,9,'#b54842');
    for(let i=0;i<6;i++)box(14,26+i*5,50-i%3*7,2,'#c48668');
    for(const x of [13,65])dot(x,13,1,1,ink);
    const x=282;
    line(x,96,342,84,ink,2);box(x-2,91,57,14,ink);box(x,91,55,12,'#c2bbb4');box(x,92,53,8,'#e5d5b8');
    for(let i=0;i<4;i++)for(let j=0;j<6;j++)box(x+2+j*8,93+i*2,6,1,dim);
  }
  function transistor(g,x,y){
    const {ctx,box,line,dot}=g;
    ctx.save();ctx.translate(x,y);
    line(111,13,136,-18,ink,3);line(111,13,136,-18,cream,1);dot(137,-18,3,3,ink);
    box(26,-3,89,12,ink);box(29,0,83,8,'#ad5a40');box(35,3,70,4,dim);
    box(5,7,132,70,ink);box(7,10,128,64,'#914733');box(10,11,121,58,'#df8646');
    box(13,14,115,52,'#67352d');box(15,16,111,48,'#edc18a');
    for(let y=19;y<64;y+=3)for(let x=18;x<79;x+=4)box(x,y,2,2,dim);
    box(82,19,41,17,ink);box(84,21,37,12,'#57888b');
    for(let x=86;x<120;x+=3)box(x,21,1,x%2?3:6,cream);
    line(98,20,98,33,coral,2);
    for(const x of [92,112]){
      dot(x,50,9,10,ink);dot(x,49,7,8,'#a65f45');dot(x,48,6,6,'#f6dfad');
      line(x,48,x+2,43,ink);
    }
    for(const x of [15,116])box(x,75,12,5,ink);
    ctx.restore();
  }
  function mouse(g,x,y,cover,idx){
    const {dot,line,box,wire}=g;
    wire(x,y-18,x+77,y-26,17,ink);
    line(x+70,y-21,x+81,y-24,dim,2);
    dot(x+2,y+5,32,13,'#633846');dot(x,y,24,16,ink);dot(x,y-2,22,14,'#b99f94');
    dot(x,y-5,20,11,'#ede0bf');line(x,y-16,x,y-6,dim);line(x-19,y-5,x+19,y-5,'#a77a63');
    box(x-2,y-12,4,7,ink);box(x-1,y-10,2,4,'#d67545');
    if(cover)place(g,x-33,y-22,.47,()=>design(g,idx));
  }
  function table(c,key,s){
    const g=surface(c),{box,line,dot}=g;
    wall(g);
    const mini=key==='mouse',flipped=key==='votLining'?s.lining:s.inside;
    const idx=key==='votLining'?(flipped?0:1):flipped?s.inner:s.vote;
    const lifted=key==='votLining'?false:mini?s.mouse:s.open;
    dot(110,117,75,10,'#643c48');
    transistor(g,34,34);
    if(mini||!lifted)place(g,28,21,1.09,()=>design(g,idx,key==='votLining'));
    if(key==='votLining'){
      if(flipped){
        box(208,72,70,53,dim);box(210,71,65,49,cream);box(212,73,61,44,'#c99264');
        place(g,212,74,.43,()=>design(g,1,true));
        box(228,67,16,11,ink);box(231,68,10,11,'#d86f42');
      }else{
        // 还没翻过来时，只露出另一片布的橘红滚边。
        g.poly(ink,[146,110,181,78,181,110]);
        g.poly(cloth[0],[152,108,180,82,180,108]);
        line(150,109,178,81,seam[0],3);
        for(let i=0;i<7;i++)box(154+4*i,106-4*i,2,1,cream);
        dot(243,111,33,9,'#713e50');dot(243,109,32,7,ink);
        box(220,84,44,24,cream);dot(242,86,22,5,cream);dot(242,107,22,5,cream);
        box(222,87,40,18,seam[0]);dot(242,87,20,5,'#f5a051');
        for(let i=0;i<5;i++)box(222,89+i*3,40,1,'#a34734');
        dot(242,85,6,2,dim);g.wire(194,112,260,102,12,seam[0]);
      }
      return;
    }
    if(!mini&&lifted)place(g,183,22,.87,()=>design(g,idx));
    mouse(g,mini?247:262,113,mini&&!lifted,s.vote);
    if(!mini){
      box(307,80,19,30,ink);box(309,82,15,27,cream);
      for(const r of [-1,1])line(314,85,314+r*7,59,ink,2);
      line(314,84,314,54,coral,2);box(309,91,15,7,'#bb5645');
    }
  }
  function stillFrame(c,id,s){
    const g=surface(c),{box,line,dot,wire}=g;
    if(id==='votStill'){
      g.grad(0,144,'#5689b5','#8ccdd4','#ffdfa5');
      for(let x=0;x<352;x+=24){
        const y=88+(x*x)%23;
        box(x,y,24,61,'#818998');box(x+3,y-6,9,6,'#818998');box(x,y,7,62,'#c5a58d');
        for(let i=y+5;i<142;i+=9)box(x+10,i,5,6,'#445c77');
      }
      wire(-4,8,357,6,22,ink);
      for(let i=0;i<5;i++){
        const x=6+68*i,y=6+Math.round(Math.sin((i+.5)*.64)*22);
        place(g,x,y,.46,()=>design(g,1,true));
        for(let d=0;d<2;d++){
          const X=x+8+45*d;box(X,y-4,5,13,ink);box(X+1,y-4,3,12,gold);
        }
        for(let k=0;k<3;k++)dot(x+8+k*14,y+46+i*k%12,1,2,'#e1f8fb');
      }
      box(0,124,352,20,ink);
      for(let x=5;x<352;x+=17)box(x,129,11,7,'#e8dcca');
      return;
    }
    if(id==='votPlans'){
      g.grad(0,144,'#97564c','#b77c59');
      for(let x=8;x<351;x+=24)box(x,0,2,144,'#633a3b');
      for(let i=0;i<3;i++){
        const x=7+115*i,y=i===1?13:24;
        box(x,y,109,100,ink);box(x+2,y+2,105,96,cream);box(x+4,y+4,101,70,'#d39b6f');
        place(g,x+4,y+6,.7,()=>design(g,i));
        for(let k=0;k<=i;k++)dot(x+16+10*k,y+84,3,3,coral);
        for(let k=0;k<4;k++)box(x+54+11*k,y+80,8,9,[seam[i],cloth[i],leaf,gold][k]);
      }
      return;
    }
    if(id==='votLining')return table(c,id,s);
    const x=s.run?247:72;
    g.grad(0,144,'#594877','#bc9379');
    for(let k=0;k<15;k++){box(k*25-3,10,22,90,ink);box(k*25-1,11,19,88,'#dbb99a');}
    box(0,96,352,48,'#a96554');
    for(let y=99;y<139;y+=9)box(0,y,352,2,'#693b4b');
    wire(x,66,351,73,13,ink);
    place(g,x-56,27,.805,()=>design(g,s.run?1:0,true));
    for(let i=0;i<12;i++){
      const u=8+i*28;
      box(u,89,25,22,ink);box(u+2,88,20,17,'#fff2ce');box(u+4,89,17,1,'#fff');box(u+2,101,20,4,'#dfb575');
      if(i===10){
        line(u+15,91,u+15,96,dim,2);line(u+15,96,u+6,96,dim,2);
        line(u+6,96,u+9,94,dim);line(u+6,96,u+9,98,dim);
      }else{
        box(u+5,92,5+i%4,2,dim);box(u+5+i%3,94,2,5,dim);
        box(u+8,96+i%2,4,1,dim);
      }
    }
    for(const y of [0,130]){box(0,y,352,14,ink);for(let x=6;x<352;x+=17)box(x,y+4,11,6,cream);}
  }

  Q.portrait('缩进去的天线',g=>{
    g.box(4,11,24,17,ink);g.box(6,13,20,13,'#c77543');g.dot(12,19,5,5,dim);
    g.box(19,15,6,4,cream);g.dot(21,23,2,2,cream);g.line(20,10,25,5,ink,2);g.dot(26,5,2,2,gold);
  });
  Q.portrait('半路遮阳的大手',g=>{
    g.dot(23,10,6,6,gold);g.dot(10,17,7,6,dim);g.box(3,16,12,8,dim);
    for(let i=0;i<4;i++){g.line(10,12+i*2,23-i*2,10+i*3,ink,3);g.line(11,12+i*2,23-i*2,10+i*3,'#e89256',2);}
    g.line(7,12,12,6,'#e89256',3);
  });
  Q.portrait('开舱的小夜渡',g=>{
    g.poly(ink,[2,18,29,16,23,26,9,26]);g.poly(coral,[5,19,26,18,22,24,10,24]);
    g.box(9,11,14,8,ink);g.box(11,13,10,4,gold);g.line(16,12,16,6,ink,2);g.star(16,6,cream,3);
  });
  Q.portrait('海螺头梳',g=>{
    g.dot(9,10,6,6,dim);g.dot(9,10,4,4,pink);g.dot(9,10,2,2,cream);
    g.box(5,13,23,6,ink);g.box(6,14,21,4,gold);
    for(let i=7;i<28;i+=4)g.box(i,19,2,7,dim);
  });
  Q.portrait('飞出片尾的鹭',g=>{
    g.poly(ink,[2,22,11,19,5,6,17,16,24,10,30,14,24,17,14,25]);
    g.poly(cream,[6,21,13,18,8,10,17,18,24,11,27,13,24,15,14,23]);
    g.line(23,15,29,16,gold);g.pt(24,13,ink);g.line(12,22,5,27,coral);
  });
  Q.portrait('母女的两撮卷毛',g=>{
    for(const x of [9,23]){
      const y=x===9?12:18;
      g.dot(x,y,7,8,ink);g.dot(x,y+2,6,6,'#ffc58d');g.pt(x-2,y+1,ink);g.pt(x+2,y+1,ink);
      g.dot(x+3,y-8,3,3,ink);g.dot(x+4,y-7,1,1,cream);
    }
  });
  Q.portrait('备用的一颗扣',g=>{
    g.dot(16,16,12,12,ink);g.dot(16,16,10,10,'#ede2c1');g.dot(16,16,7,7,'#a5b669');
    for(const x of [13,19])for(const y of [13,19])g.dot(x,y,1,1,dim);g.line(13,13,19,19,coral);
  });
  Q.portrait('双层小布兜',g=>{
    g.box(7,4,21,22,ink);g.box(9,6,17,18,leaf);g.box(4,10,21,19,ink);g.box(6,12,17,15,coral);
    for(let i=0;i<4;i++)g.box(7+4*i,14,2,1,cream);g.dot(14,20,3,3,gold);
  });
  Q.portrait('瓶底的汽水泡',g=>{
    for(const [x,y,r] of [[12,19,9],[23,9,6],[24,23,4]]){
      g.dot(x,y,r,r,dim);g.dot(x,y,r-1,r-1,'#5b9eae');g.dot(x-1,y-2,2,1,cream);
    }
  });

  // 旧届和橱窗纸签都是封存的数。页面每次按本机一票重算，不在旧记录上改写。
  const sealed=Object.freeze([46,43,31]),slips=Object.freeze([16,16,15]);
  const names=['小夜渡','卷毛鹭','汽水蛙'],artists=[A,B,C];
  const flaglines=[
    '灯留在舱里。回家的那段水路，够翻完手里那一页。',
    '带上妈的梳子。过江的风再大，头上三根卷毛也收拾得来。',
    '瓶底的花让给了汽水泡。上回只露了两只眼，这回整张脸都在。'
  ];
  const cheers=[
    '半截天线　「灯有地方挂了。我爸拿着那本字大的书，问能不能再借你们一段水路。」',
    '海螺耳　「她今晚要出门，头上那撮说什么也不肯压下去。给你这件的手柄再留半寸！」',
    '压脚板　「有个人在筐边上等了十几年，头一回叫大家看见它那双蹼。我替它吹个最大的泡。」'
  ];
  const mouseNotes=[
    '电波糖　「绳尾打个结，小船就靠到键盘边了。来，帮我把它从桌上领下来。」',
    '电波糖　「这回拿喙拎得起来。上回那个大罩子得我和隔壁两个人抬，惊动半层楼。」',
    '电波糖　「我轻轻摁了一下鼠标，隔壁小的伸头过来，问是不是这位把汽水开了。」'
  ];
  const valid=i=>Number.isInteger(i)&&i>=0&&i<3;
  function read(){
    const raw=S.guest?{}:S.tasks.vot||{};
    const vote=valid(raw.vote)?raw.vote:-1;
    const s={vote,done:vote>=0,draft:valid(raw.draft)?raw.draft:vote,
      inner:valid(raw.inner)&&raw.inner!==vote?raw.inner:(vote+1)%3};
    for(const key of ['lining','run','open','inside','mouse'])s[key]=raw[key]===true;
    return s;
  }
  const pressed=x=>'aria-pressed="'+x+'"';
  const btn=(key,title,val='',cls='vot-btn',attrs='')=>b('vot'+key,title,val,cls,attrs);
  const image=(id,label,w=352,h=144)=>'<canvas width="'+w+'" height="'+h+'" data-vot="'+id+'" role="img" aria-label="'+label+'"></canvas>';
  function chart(s,old=false){
    const items=old?oldNames:names;
    const vals=old?sealed:slips.map((n,i)=>n+Number(i===s.vote));
    const total=vals.reduce((a,b)=>a+b,0);
    const leading=items.filter((name,i)=>vals[i]===Math.max(...vals));
    const report=old?'二〇〇九年三月封箱 · 顶灯船第一':leading.length===3?'三件并列，每件 16 票':
      leading.length===2?'小夜渡、卷毛鹭并列在前':leading[0]+'暂时多一票';
    return '<div class="vot-summary"><strong>'+report+'</strong><span>合计 '+total+' 票</span></div>'+
      '<div class="vot-rack">'+items.map((name,i)=>{
        const cast=!old&&s.vote===i,chosen=!old&&s.draft===i;
        const desc=name+'，'+artists[i]+'画的。'+vals[i]+'票'+(cast?'，含我这一票':'');
        const front=image((old?'old':'new')+i,name,156,94)+'<strong>'+(i+1)+'　'+name+'</strong>';
        const active=!old&&!S.guest;
        return '<div class="vot-piece vot-tone'+i+'">'+
          (active?'<button class="vot-sample" type="button" data-act="votPick" data-val="'+i+'" aria-label="选'+desc+'" '+pressed(chosen)+' aria-keyshortcuts="'+(i+1)+'">'+front+'</button>':
            '<div class="vot-sample">'+front+'</div>')+
          '<div class="vot-maker">'+artists[i]+(cast?' · 我的一票':'')+'</div>'+
          '<progress aria-label="'+desc+'" value="'+vals[i]+'" max="'+total+'"></progress>'+
          '<div class="vot-total"><b>'+vals[i]+' 票</b> <span>'+(100*vals[i]/total).toFixed(1)+'%</span></div></div>';
      }).join('')+'</div>';
  }
  function outcome(s){
    if(!s.done)return '';
    return '<section class="vot-people"><div>'+cheers[s.vote]+'</div>'+
      '<div class="vot-actions">'+a('radio','看电台窗台上的收音机')+a('rodSound-4','试试小号鼠标罩')+'</div>'+
      '<div class="vot-actions"><span>里子另挑，不计票</span>'+names.map((n,i)=>i!==s.vote?
        btn('Inner',n,i,'vot-btn',pressed(i===s.inner)):'').join('')+'</div>'+
      '<div class="vot-actions">'+a('choWait-3','去放映室看看')+a('votOld','早年的票数')+'</div></section>';
  }
  function pollBody(s){
    const draft=valid(s.draft),newChoice=draft&&s.vote!==s.draft;
    const brief=Q.compactReading()&&!S.guest;
    const top=brief?'<div class="vot-head"><b>小票箱</b><span>47 张纸签 · 本机可投一票</span></div>':'<div class="vot-head"><b>江面电台　◇　小票箱</b><span>原纸签 47 张'+(S.guest?' · 访客只读':' · 本机另计一票')+'</span></div>';
    if(S.guest)return top+chart(s)+'<div class="vot-explain">访客只读橱窗底票。回校对席可以选样、投票。</div>';
    const label=!s.done?'投一票':newChoice?'改投这件':'已经投好';
    return top+chart(s)+
      '<div class="vot-speech">'+(draft?'<b>'+artists[s.draft]+'</b>　「'+flaglines[s.draft]+'」':brief?'挑一幅，听听画画的人怎么说。':'点一张图听听它的主人怎么说，再按「投一票」。')+'</div>'+
      '<div class="vot-actions">'+btn('Vote',label,'','vot-btn vot-main','aria-keyshortcuts="V"'+(!newChoice?' disabled':''))+
        (s.done?btn('Undo','收回我的票'):'')+'</div>'+
      '<div class="vot-hint">'+(s.done?'已投给'+names[s.vote]+'。再选一件可改票。':brief?'':'三款都可选。')+
      (brief?'票箱内按 1–3 选样，V 投票。':'选中票箱后，数字 1、2、3 选样，V 投票。')+'</div>'+outcome(s);
  }
  function counter(s,small){
    const idx=!small&&s.inside?s.inner:s.vote;
    return '<div class="vot-counter"><div class="vot-panel">'+image(small?'mouse':'radio',
        names[idx]+(small?'鼠标小罩'+(s.mouse?'已揭开':'已罩好'):'收音机罩'+(s.open?'已揭开':'已罩好')))+'</div>'+
      '<div class="vot-copy"><strong>本机票选 · '+names[idx]+(!small&&s.inside?'（里子）':'（正面）')+'</strong>'+
      '<div>'+(small?mouseNotes[s.vote]:s.open?'揭开了。指针还在听故事的那一格。':
        s.inside?'翻了一个面。回到票箱，票仍是投给'+names[s.vote]+'的。':'两颗小绿扣在顶上，提着就能把收音机放出来。')+'</div>'+
      '<div class="vot-actions">'+(small?btn('Tiny',s.mouse?'罩回去':'给鼠标揭开', '','vot-btn',pressed(s.mouse)):
        btn('Lift',s.open?'把罩子放回去':'揭开收音机','','vot-btn',pressed(s.open))+
        btn('Side',s.inside?'翻回正面':'翻到里子','','vot-btn',pressed(s.inside)))+
      a('votPoll','回去改票')+'</div></div></div>';
  }
  function panel(id,s){
    if(id==='votPoll')return pollBody(s);
    if(id==='votOld')return '<div class="vot-head"><b>旧届 · 已封箱</b><span>只读留底 · 不能续投</span></div>'+chart(s,true)+
      '<div class="vot-actions">'+a('votStill','看看后来拍到了谁')+a('votPoll','去本机票箱投票')+'</div>';
    if(id==='votStill'||id==='votPlans'){
      const words=id==='votStill'?'晾衣绳上一排白鹭，夹子下面的边还往下滴水。':'从左到右是小夜渡、卷毛鹭和汽水蛙，边上贴着四小块布样。';
      return image(id,words)+'<div>'+words+'</div><div class="vot-actions">'+a(id==='votStill'?'votLining':'votPoll',id==='votStill'?'找一件翻面':'选喜欢的图样')+'</div>';
    }
    if(id==='votLining'||id==='votFoot'){
      const old=id==='votLining',on=old?s.lining:s.run;
      const words=old?(on?'正面的船亮着灯。刚才露在外边的白鹭是里子。两面都摸得到提手上的绿扣。':'朝外的是梳头鹭，翻看下摆，边上露出一点橘红。'):
        (on?'刚才在键盘右边等着的白鹭先动了，船还在场外。':'先试了船那只。把鼠标提到键盘边，够一只手进去。');
      return image(id,words)+'<div>'+words+'</div><div class="vot-actions">'+
        (S.guest?'':btn('Turn',old?(on?'翻回里子':'掀起下摆翻个面'):(on?'看回试机':'跳到正片'),old?'lining':'run','vot-btn',pressed(on)))+
        a(old?'votOld':'votPoll',old?'看封箱那一票':'给小的挑一件')+'</div>';
    }
    if(id==='radio'||id==='rodSound-4')return counter(s,id!=='radio');
    if(id==='choWait-3')return '<div class="vot-dust">'+image('new'+s.vote,names[s.vote],156,94)+
      '<div>燕尾夹　「这回灰落在'+['船舱','鸟翅膀','蛙脑袋'][s.vote]+'上了。我把手帕留给隔壁擦话筒去。」<div class="vot-actions">'+
        a('radio','去看窗台')+a('votPoll','重新挑一幅')+'</div></div></div>';
    return '';
  }
  const stories=['votPoll','votOld','votPlans','votStill','votLining','votFoot'];
  function block(r){
    const id=r.id;
    if(!stories.includes(id)&&!['radio','rodSound-4','choWait-3'].includes(id))return '';
    const s=read();
    if(!stories.includes(id)&&!s.done)return '';
    const cls=id==='votPoll'||id==='votOld'?'vot-wrap':'vot-figure';
    return '<section class="'+cls+'" data-vot-place="'+id+'"><div class="vot-content">'+panel(id,s)+'</div>'+
      '<div class="vot-alert" role="status" aria-live="polite"></div></section>';
  }

  function paint(root,s){
    for(const c of root.querySelectorAll('canvas[data-vot]')){
      const id=c.dataset.vot;
      if(/^(old|new)[0-2]$/.test(id))candidate(c,+id.slice(-1),id.startsWith('old'));
      else if(id==='mouse'||id==='radio'){if(s.done)table(c,id,s);}
      else if(['votPlans','votLining','votStill','votFoot'].includes(id))stillFrame(c,id,s);
    }
  }
  const pick=(r,k,val='')=>r.querySelector('[data-act="vot'+k+'"][data-val="'+val+'"]');
  function keys(e){
    if(S.guest||S.hidden||dlg.open||e.metaKey||e.ctrlKey||e.altKey)return;
    if(!/^[1-3vV]$/.test(e.key))return;
    e.preventDefault();e.stopPropagation();
    if(e.repeat)return;
    const select=/^[1-3]$/.test(e.key);
    const b=select?pick(e.currentTarget,'Pick',+e.key-1):pick(e.currentTarget,'Vote');
    if(b&&!b.disabled)b.click();
  }
  function hydrate(root){
    if(!root.querySelector('canvas[data-vot]'))return;
    paint(root,read());
    for(const r of root.querySelectorAll('[data-vot-place=votPoll]')){
      if(!S.guest)r.addEventListener('keydown',keys);
    }
  }
  function reveal(root,focus,key){
    if(!focus)return;
    focus.focus({preventScroll:true});
    const view=paper.getBoundingClientRect();
    let {top,bottom}=focus.getBoundingClientRect();
    function include(el){
      if(!el||!el.offsetHeight)return;
      const r=el.getBoundingClientRect(),t=Math.min(top,r.top),b=Math.max(bottom,r.bottom);
      if(b-t<=view.height-12){top=t;bottom=b;}
    }
    if(key==='votVote'||key==='votInner'||key==='votUndo')include(root.querySelector('.vot-people'));
    include(root.querySelector('.vot-alert'));include(pick(root,'Vote'));include(root.querySelector('.vot-speech'));
    include(root.querySelector('.vot-rack'));include(root.querySelector('.vot-summary'));include(root.querySelector('canvas'));
    include(root);
    if(top<view.top+5)paper.scrollTop+=top-view.top-6;
    else if(bottom>view.bottom-5)paper.scrollTop+=bottom-view.bottom+6;
  }
  function action(key,val,button){
    if(!/^vot[A-Z]/.test(key))return false;
    if(S.guest||S.hidden||dlg.open)return true;
    const root=button?.closest('[data-vot-place]');
    if(!root)return true;
    const id=root.dataset.votPlace,s=read();
    let note='',move='',announce=false;
    if(id==='votPoll'){
      if(key==='votPick'&&/^[0-2]$/.test(val)){
        s.draft=+val;
        if(s.draft!==s.vote)note='正在看'+names[s.draft]+'，还没'+(s.done?'改票。':'投票。');
        else note='这件已经有你的一票。';
      }else if(key==='votVote'&&valid(s.draft)&&s.vote!==s.draft){
        const old=s.vote;
        s.vote=s.draft;s.done=true;
        if(old<0||s.inner===s.vote)s.inner=(s.vote+1)%3;
        s.open=s.inside=s.mouse=false;
        note=(old<0?'已投入一票。':'已从'+names[old]+'移来一票。')+
          (s.vote===2?'现在三件都是十六票。':names[s.vote]+'现在十七票。')+'窗台已经摆好了。';
        announce=true;move='result';
      }else if(key==='votUndo'&&s.done){
        const back=s.vote;
        s.done=s.inside=s.open=s.mouse=false;s.vote=s.draft=-1;s.inner=0;
        note='已收回给'+names[back]+'的票。原来的四十七张纸签还在。';
        move='back'+back;
      }else if(key==='votInner'&&s.done&&/^[0-2]$/.test(val)&&+val!==s.vote){
        s.inner=+val;s.inside=false;s.open=false;
        note='里子换成了'+names[s.inner]+'。正面和票数没动。';
      }else return true;
    }else if(id==='radio'&&s.done){
      if(key==='votLift')s.open=!s.open;
      else if(key==='votSide'){s.inside=!s.inside;s.open=false;}
      else return true;
    }else if(id==='rodSound-4'&&key==='votTiny'&&s.done){
      s.mouse=!s.mouse;
    }else if(key==='votTurn'&&((id==='votLining'&&val==='lining')||(id==='votFoot'&&val==='run'))){
      s[val]=!s[val];
    }else return true;
    S.tasks.vot=s;
    root.querySelector('.vot-content').innerHTML=panel(id,s);
    root.querySelector('.vot-alert').textContent=note;
    paint(root,s);
    if(announce&&!S.sound.all)Q.audio?.ping?.();
    const focus=move==='result'?root.querySelector('.vot-people [data-go=radio]'):
      move?pick(root,'Pick',move.slice(-1)):pick(root,key.slice(3),val);
    reveal(root,focus,key);persist();
    return true;
  }
  Q.modules.push({block,hydrate,action});
})();
