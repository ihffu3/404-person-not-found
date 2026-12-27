// 西门一排老衣钩。衣物票与拾物签分开记。查柜桌只用公开的扇子图和补纸余边。
(() => {
  'use strict';
  const A='白铜钩',B='半片山',C='风来迟',Singer='水塔下',H='阿卷的同桌',P='纸飞机',W='向晚',M='卷边地图',J='小半卷',L='燕尾夹',N='九号窗',F='双线缝',V='值班员小汪';
  function post(id,site,who,date,title,text,opts){
    Q.page(id,site,title,who,date,text,opts);
    return (name,at,body,links=[])=>Q.reply(id,name||who,at,body,links);
  }
  const add=(from,to,label)=>(Q.more[from]??=[]).push([to,label]);
  add('mthMap-4','lkrArm','后来是谁接了这条挂衣服的胳膊');
  add('capSeat-5','lkrHalf','散场交扇子，拿着哪一半找你');
  add('oacNoon-4','lkrPage','七点半下面写九，那一把也拿来比过');
  add('lkrArm','lkrPeg','去看木牌上多画的叶子');
  add('lkrArm','lkrDesk','西门寄存柜 · 亲手验那两把扇子');
  add('lkrPeg','lkrPress','两张十二号，让人白跑一趟');
  add('lkrPair','lkrPress','这两把后来在哪儿碰头了');
  add('lkrBench','lkrPress','谁也没赶上先领那一把');
  add('lkrPress','lkrTags','把两张十二号排在一起');
  add('lkrTags','lkrTear','后来送来的两块纸头');
  add('lkrTear','lkrDesk','把纸按原样比回去');
  add('lkrPage','lkrTurn','镜头跟着那把扇子走');
  add('lkrPage','lkrDesk','给两把折扇找失主');
  add('lkrTurn','lkrMove','旧柜从哪扇门出去');
  add('lkrHalf','lkrList','夹进本子的那一半怎样展出');
  add('lkrHalf','lkrDesk','取来两张扇样试试手');
  add('lkrMove','lkrList','旧柜的把手跟到哪里去了');
  add('lkrList','lkrDesk','打开西门寄存柜');
  add('lkrHook','lkrDesk','西门的老活，进来帮我看一趟');
  add('lkrHill','lkrDesk','来给我找回那一把');
  add('lkrLate','lkrDesk','展开来让两幅小景见上一面');
  Q.people[A]={id:'lkrHook',ico:'folder',sig:'帽子往上一格，外套挂我这边。',online:'散场点过两遍钩子',
    hobby:'管小剧场衣帽间，用换下来的钩子架花盆',friends:[B,C,Singer],avatars:['2014 外套上的银杏牌','2017 一盘铜鼻子','2021 从窗缝伸手的豆苗']};
  Q.people[B]={id:'lkrHill',ico:'star',sig:'纸有两面，背面也给我一会儿。',online:'晾好裱纸，等木板干',
    hobby:'补折扇，画半截桥，喜欢留扇头上用不完的丝线',friends:[A,C,F],avatars:['2017 银鱼藏在扇骨下','2018 黄丝线三圈','2021 竹筒里长出小桥']};
  Q.people[C]={id:'lkrLate',ico:'moon',sig:'坐在最后一排，听见旁边的人跟着唱。',online:'带完小戏班的合奏，回家吃宵夜',
    hobby:'打小木板，记台口头一声笑，给扇子配一条晃来晃去的穗',friends:[B,A,H],avatars:['2017 木板敲成一对','2018 踩水小白鸭','2021 扇坠上的蓝水珠']};
  Q.doorbell.lkrHook=['门口刚添一个脚印。我拿鞋刷掸了一遍，该掸的那半块擦干净了，你的还在。','两只脚印叠在一起？','一只是我今早给花盆垫的。我把自己那只旧套鞋塞到底下，刚刚抽出来，花盆跟着走了小半步。','lkrMove-3','抽走铁柜也留过一个印子'];
  Q.doorbell.lkrHill=['进来坐，今天屋里难得有块干的地方。两张板上都贴了扇面，中间搁根筷子撑着晾。','筷子哪里来的？','我拿两根换的。原来那根弯着，端碗时怎么也不听话，放在板子缝里，弯的地方正好让穗子垂下去。','lkrPair-2','给两把都配过穗子'];
  Q.doorbell.lkrLate=['听见啦，最后进来的这一声，正好落在我手板的空当里。我们班那位年纪最小的想学这一下，跟了半天。','后来敲出来了吗？','两块没碰到一处，他跺了跺脚。我说有了，先把板放下，他光脚丫又给我们来了一段。','lkrBench-4','那天开场以前我手也没闲着'];

  const arm=post('lkrArm','press',W,'2014-10-24 07:30','西门招人，两条胳膊都得腾得出来',
    '老礼堂放片，台边有位唱歌的，总有人进门往他身上挂外套。昨天碰见管小剧场门房的白师傅，问他肯不肯给做一排木钩子。他先问哪边的胳膊累。',{
      board:'巷子口',tags:'老礼堂 衣帽间 西门 挂衣钩 衣架 水塔下 小剧场',
      links:[['mthMap-4','听本人说这件事'],['mthMap','从座位朝银幕看西门']]});
  arm(Singer,'2014-10-24 08:14','左边。还有一位大姐挂完不走，拉着我手往上托了托，她说衣裳下摆蹭地。');
  arm(A,'2014-10-24 08:56','左边靠墙我就能做。小剧场在巷子那头，也缺。我一回给两边各打六个，空出来两头挂帽子。');
  arm(M,'2014-10-24 09:05','靠墙有排折凳，收起来是平的，放下去得给坐的那位留个头。你拿人肩膀量高度，别拿他举着手量。');
  arm(Singer,'2014-10-24 10:41','那个托我手的还没来。我今天量了下袖长，右手从头到尾都搁在口袋里，比左袖短一截。');
  arm(L,'2014-10-24 12:54','做把手的木头还有一段。给我锯成两段带过去行不行？小段上有字，叫人家别刨。');
  arm(A,'2014-10-24 13:21','送吧，带字的做头一个记号。挂满了请诸位把门口那位挪远点，第二轮别又落到他身上。');
  arm('','2014-10-25 07:38','添一句，不必报名。编辑把标题拿去给我换了，今天一开门已经有人来试了试两只胳膊。');
  arm(Singer,'2014-10-25 08:17','早说，我背了两件过去找人家应试。新打的那排闻着有股梨皮味。');

  const hook=post('lkrHook','home',A,'2014-10-25 21:18','一件外套，在这儿过了一回冬',
    '收拾小剧场柜台，长椅背后够到一只衣袖。把椅子拖开，衣裳自己站起来了。寻了好久的上衣，敢情我自己往那儿一挂，拐个弯就找不到。',{
      skin:'pixel',tags:'门房 衣帽间 白铜钩 外套 小剧场',
      links:[['lkrArm-2','另一头也准备用上几只']]});
  hook(Singer,'2014-10-25 21:37','看你挂自己的时候也要伸那么长的胳膊，我就放心了。');
  hook('','2014-10-25 21:54','我怕客人的压着我这件。晒过一晌，有两个口袋一起往外冒瓜子壳。');
  hook('','2017-07-01 21:05','柜子换了两只铜拉手。旧的拆下来排在盘子里，孙子问为什么只有鼻子。我说等你娘下班给点几只眼。');
  hook(B,'2017-07-01 21:42','我来点。点完把盘子还我妈，今晚吃饺子还等着这只。');
  hook('','2018-03-16 20:28','盘子要回去，鼻子都搬进一个鞋盒。扁的那只挑出来送给拉琴的，他拿去压谱，好几年没见他抬一下手了。');
  hook('','2021-10-10 18:41','窗边的豆苗长高啦。拿原来的小钩给它撑个腰，昨天伸出去一只手，今天拧下来一片隔壁的牵牛花。');
  hook(C,'2021-10-10 20:12','我那盆还剩一朵。您跟豆苗说，想要等我明天朝这边转一转，别净摸人家背面。');
  hook('','2023-08-17 06:48','今年给它分两盆。昨天有两只小蜂飞过来，隔着道窗缝，分了一早晨也没分完。');

  const peg=post('lkrPeg','room',A,'2014-11-02 19:20','两条巷子各分六只，小剧场拿了后半段',
    '给西门的钩子写过号。老礼堂一到六，只挂外套，不收牌。小剧场七到十二，过道窄，得由我替人挂，回来拿银杏叶换。取过外套把叶子留在柜台上。',{
      board:'街坊用具',tags:'银杏牌 木牌 衣物票 衣钩 西门 小剧场 挂衣 取衣牌',
      detail:'银杏叶　红绳穿孔，数字烫在叶面。每只钩配一片，只认当场挂进去的衣裳。\n第二排高一点的留给帽子。有人问伞要不要搭在里头，劳驾各位看到门口那只桶没有？',
      links:[['lkrArm','头一次打钩的缘故'],['lkrHook','我自己的衣裳去年搁哪儿了']]});
  peg(W,'2014-11-02 19:34','你那叶子拿来给我描一个。今天有来取外套的，进了老礼堂，怎么也数不到九。');
  peg(A,'2014-11-02 20:22','给你描好，后面添行字，巷口是礼堂，往西尽头那间小的才收叶子。');
  peg(Singer,'2014-11-03 07:53','我就知道。我这边今早来了个拿树叶子的，真叶子，有梗，有水，问我能不能寄一件。');
  peg(M,'2014-11-03 08:42','新的那只帽钩，弯头印在墙上，头一次看我还当是排练的音符。');
  peg('','2014-11-03 12:48','差一排横线。哪天刷墙，找两根可拆的木条横过去，去拿衣服还得先唱首变调儿的。');
  peg(L,'2014-11-03 13:26','那个有字的钩，我摸过了。字比原来少一半，还是能认出中间一个「坐」。');
  peg(A,'2014-11-03 14:55','有字的给礼堂头一只。师傅见字就替我磨，拦了两回，给我剩半个座位。');

  const hill=post('lkrHill','home',B,'2017-06-28 17:43','还剩半片山，另外半片在隔壁晾衣绳上',
    '我把两张纸拼起来画座桥，拆开挂出去，风来了桥比人先走。楼下那位大姐拾起来看了一眼，说左边连座山都给你吹进我家窗户了。',{
      skin:'star',tags:'补折扇 做扇面 纸桥 扇骨 半片山'});
  hill(C,'2017-06-28 19:13','要不要两只夹子？剩我手里这只有点紧，夹过的地方像两颗鱼眼。');
  hill('','2017-06-28 19:46','拿来，我裁掉两个纸角就好。鱼眼是谁给你点的银色？太阳底下闪得我不敢拆。');
  hill('','2018-05-17 08:12','绕线绕到第三圈，师傅接过来看，说这回绷得真好，把我手指拆下来就能用了。');
  hill(A,'2018-05-17 08:44','就这手指头，点完一盘眼珠，给我孙子也点了一只。今天他娘来问这小子怎么老把手臂往脑门上比。');
  hill('','2021-10-08 20:17','桥画了好多张，这次留在一个笔筒上。早上插一把笔，桥边一排人。晚上全拿走，剩一位一身黑的站在水里。');
  hill(C,'2021-10-08 21:56','留到明天吧。你答应替我勾一下戏单，我那支一身黑的昨天在排练室跟着人家走啦。');
  hill('','2023-08-16 16:41','给扇子留两条窄纸边，往小灯前面一放，桥下的鱼影子游到水盆里。我家猫一回头打翻了半碗茶。');

  const late=post('lkrLate','home',C,'2017-06-29 21:08','开场敲两下，怎么看都像两只不成对的鞋',
    '师傅把两块木板往我手里一塞，我问左边那块要不要锯短。师傅讲，你要管得住它开口早晚，短一块长一块唱给谁都一样。',{
      skin:'lotus',tags:'戏班 木板 小剧场 乐器 响板'});
  late(B,'2017-06-29 21:32','你开口前先拿左手那块挑一挑晾衣绳。有半边桥横着堵在我窗前，底下的鱼拿不出来了。');
  late(C,'2017-06-29 21:54','挑下来一片。夹子也给你。那点银色是戏箱上蹭的，我拿去夹过帽子上两根长毛。');
  late('','2018-03-11 13:47','今天带小的学鸭子走。三个人站一排，脚往外打开，左边急了半拍，三只鸭子只好往水里横着走。');
  late('','2021-09-08 20:41','换了把新扇子，底下吊颗蓝珠。敲到重的地方它碰一下椅背，后排老先生说好小一声，再来。');
  late(A,'2021-09-08 21:12','你那珠子有多大？我把小窗底下的把手卸了，想拿颗珠子挂上去，先跟你借来看看。');
  late('','2021-09-09 07:26','搁窗台上了。窗子要是向上推，珠子保证敲你脑门。我挨过两回。');
  late('','2023-08-17 06:43','后排老先生带来一把比我长一倍的板子，问小朋友在不在。我让他耐心等等，排在头里那只鸭子正换鞋呢。');

  const pair=post('lkrPair','pic',C,'2017-07-16 13:16','台边两把，要不要把鱼补成一对',
    '隔窗那位替我收扇子，拿去跟他自己那把比。一样的深竹骨，一样的绿穗，一样的白点子。不张开，摆在桌上我能猜对一半。',{
      board:'旧物合照',tags:'折扇 一对 两把扇子 绿穗 白漆 竹骨 鲤鱼 桥',
      detail:'照的时候只展开一个角。两把的团花用的同一张纸，右边浅一点。手边那条细线，穿扇坠的时候多出来一小截，问过了，东西都能照。',
      links:[['lkrHill-1','夹在晾衣绳上的银鱼眼'],['lkrLate-2','戏箱上也有这颜色']]});
  pair(F,'2017-07-16 13:42','你左手里那把，不是头一回拿来找你借浆糊的那个人的吗？');
  pair(B,'2017-07-16 14:09','两把都是我穿的绿穗，数到第五条线的时候找不着剪刀，拿牙咬的。一个白点是我滴的，第二个也没躲过。');
  pair(C,'2017-07-16 14:18','左边是我的。今天学了个开扇的手势，一甩出去，正好打在左边那块板上，得再拿去补一次。');
  pair(B,'2017-07-16 14:38','把我这把也捎来。两把一起补，补完留一小片余纸，给你记住哪头朝上。别拿它往谱架上贴。');
  pair(A,'2017-07-16 15:11','我家有短线，蓝的黄的各一段。在门口看了三回，两位搁门槛上那只盒子要是有盖，替我盖好。');
  pair(C,'2017-07-16 19:36','来拿了。剩的那张纸我往讲义里一夹，扇子拿手上一试，打板的今天晚上该歇了。');
  pair('','2017-07-16 22:08','试过了。收扇一敲，到最后一句有人提前替我鼓掌，回头看，我师傅在后头拿着板等呢。');
  pair(B,'2017-07-17 07:45','别总拿扇子使劲敲。裂口又开，下次得连白点都描上一遍。');

  const bench=post('lkrBench','forum',C,'2017-07-22 21:40','散场谁在末排歇过一阵？替我看看椅缝里',
    '小剧场今晚上加了几把椅子。谢完幕我拿两把扇子在手里，一把挑着小包，一把给自己扇。路过后排停一下，到家一看两只手还挺满，全是人家塞的瓜。',{
      board:'街坊帮忙',tags:'小剧场 散场 折扇 末排 丢东西 后排 座位 西门',
      links:[['lkrPair','两把合在一起的相片']]});
  bench(B,'2017-07-22 21:44','有一把是我托你拿给师傅看的吧？我在门口交了件外套，伸手到口袋里摸着张硬牌子，别的都没有。');
  bench('','2017-07-22 21:49','是。您老说给师傅看能不能不添金线。我再跑去一趟，小门好像刚合上。');
  bench(J,'2017-07-22 21:53','看完我走得晚，最后头椅子底下有件黑的。我推到靠墙那头了，墙边那位正拿扫把找。');
  bench(C,'2017-07-22 22:00','我摸过最靠墙的那把椅子。右手换左手，板夹到胳膊底下，有人叫我接瓜，我把扇子搁扶手上了。');
  bench(A,'2017-07-22 22:07','今晚清场的报过来两件，已经送去柜子。明天上午来带上自己能比的东西，楼里别贴单子，电话也留着自己用。');
  bench(B,'2017-07-22 22:14','硬牌是十二。我就是替大家画过桥的那个，明儿我先到。对了，外套也还在门口，让我妈听见还得说我一趟。');
  bench('','2017-07-22 22:23','我先把瓜放井水里凉着。明天中午开出来去给打扫的那位送两块，谁来第一个拿走中间那块。');
  bench(A,'2017-07-23 07:29','西门已开。老礼堂今天没演出，往巷子里面走，看见两片银杏叶的那扇窗就是。');

  const notice=post('lkrPress','press',W,'2017-07-23 08:10','小剧场招领十二号，有位读者隔着小窗就认出来了',
    '散场捡到一把折扇，深色，收好搁在西门，白点在靠穗那头。有人亮了一块牌，报了号，还能说出疙瘩打了几个，白师傅把外套递给他，扇子没给。',{
      board:'遗失与拾得',tags:'失物招领 寄存柜 取衣牌 十二号 12号 认错 折扇 认领 小剧场',
      detail:'还有一把，也是昨夜捡到的。夹在清场交来的东西里，细节留着当面问。请物主带上从前修补过的凭据。报上只登柜里的顺号，不收衣帽间的小木牌。',
      links:[['lkrBench-6','昨晚他就说过十二'],['lkrPeg','当年发的哪一种牌']]});
  notice(B,'2017-07-23 08:29','说我呢。我先看见木头牌上那两个字，再看见小窗上贴着十二。白漆往右淌了点，画完那天拿手指刮，越刮越长。我连手指都给他比过了。');
  notice(C,'2017-07-23 08:40','绿线底下那个结我也会说。你的东西领到手再看一眼好不好？我有一把上回也叫你刮过。');
  notice(A,'2017-07-23 08:55','没人来领的先各归各格。衣帽间从七往后排，柜里从一往后记。今儿是巧了，来个人问十二，他手里的牌才收上来，衣服已经穿回去了。');
  notice(N,'2017-07-23 09:07','借我一本入柜簿看看表头，里头的收件栏你自己捂着。我那头过来一位老先生，说你们没收他的木叶子。');
  notice(A,'2017-07-23 09:36','他的是老年班发的书签。给他往左边一指，看见开水房就明白了。表头我给你抄在旧票背上。');
  notice(W,'2017-07-23 10:06','亮十二那位又来了。手里捧着一张纸，缺一大块。他说要是这块也对得上，叫我明天再来写一下。');
  notice(B,'2017-07-23 10:17','我现在觉得未必了。衣裳搭在左手上，隔着胳膊里外一摸，这件也是师傅刚补过的。');
  notice(C,'2017-07-23 10:42','带着讲义来。别慌着折起来，留条缝给我看，我那张两头卷，得用瓜瓤压住。');

  const tags=post('lkrTags','room',N,'2017-07-23 11:06','西门借我两种十二，留个空白样',
    '请白师傅把两排号码都写到旧票背面。只收两件样子。衣钩上垂一片银杏，柜门上一只长方框。取外套那位早上已经还了叶子，我这张是照着桌上的样儿画的。',{
      board:'认物小画册',tags:'存包 寄物 取衣牌 号码牌 寄存牌 衣帽间 柜号 失物招领 12号',
      detail:'银杏叶　只管钩子上挂的。\n长方纸签　厅里捡来的东西，先后装到空格里，签是挂在门上的。门后没东西，纸签就往下一折，露出一道白。空白样背后没有人名。',
      links:[['lkrPress-3','请西门的师傅自己讲'],['lkrPeg-2','这两处西门怎么走']]});
  tags(M,'2017-07-23 11:28','那我地图上把衣架画成一片叶子，柜子画十二个小窗可好？有人老把老礼堂跟小剧场画成一张椅子的前后两面。');
  tags(A,'2017-07-23 11:40','六个就好。柜子分两边，进门看得见的这一边七到十二，一到六在墙背后。');
  tags(Singer,'2017-07-23 12:03','我认得巷口那一排，第一只上面好像写了句请坐。进门不敢随便伸手了，墙上的比我好用多了。',[['mthMap-4','我也当过一个晚上']] );
  tags('','2017-07-23 12:11','收到。画得大了点，十二两字挨着门框，帮我把纸顺着线条对折一下，看看还能不能读。');
  tags(W,'2017-07-23 13:27','折好了。今儿一张纸一片叶，两个十二搁报社那块玻璃下面，来借订书机的第一个就认成两张存包票。');
  tags(B,'2017-07-23 14:49','我把有字的牌子记得真牢。偏这两天多少人从我跟前伸个脑袋，看我手里一张破纸，过会儿还替我问一句。');
  tags(C,'2017-07-23 14:53','我那一张在乐谱里找着了，谁都不许帮我把边上那截裁齐。');

  const tear=post('lkrTear','room',B,'2017-07-23 15:12','翻出裱扇那天的两片余纸，破得真好',
    '每次补扇子，沿着裂开的地方掐一块整纸，补完褙好，余下的拿来垫线头。线跟纸在一块，连绕几道也在背后记一笔。两位都允了，照半张，等领好另外半张再来。',{
      board:'手艺留底',tags:'补扇子 失物物证 扇骨 黄线 蓝线 修补 折扇 认领 存根 缺口',
      detail:'半片山　我留的黄纸，纸边切成两座尖尖的小峰，红星只剩上半截。补的时候，靠柄的竹骨缠了三道黄丝。\n风来迟　另一本夹着的青纸，边上圆圆的两道浪，白花缺了三瓣。竹骨用的是两道蓝丝。',
      links:[['lkrPair-4','叫人留点纸角的我'],['lkrTags-7','他夹在讲义里那一半']]});
  tear(C,'2017-07-23 15:35','讲义第一面是谱，翻过去拿铅笔蹭了两条蓝线。我还说这人哪里多了两小节，打到这儿就想停手。');
  tear(A,'2017-07-23 15:49','我去拿块玻璃，搁在上头压一压。两张都拿来，展平了看，石头垫四角，不用再去切瓜。');
  tear(B,'2017-07-23 16:11','两条边靠上去，小的那道凹凸也能吃牢。看得我直冒汗，早上真把它拿走，我得坐哪儿去给他重补一把。');
  tear(W,'2017-07-23 16:37','我在报上记下，两把都当面认过了。谁领到哪一把，问完本人才能登。把余纸扔了的那位以后怎么认？');
  tear('','2017-07-23 16:55','没人往外扔。我替他把一张插在讲义夹层里，自己的垫在笔筒下头。那个绿结谁解的，替我再打一个。');
  tear(C,'2017-07-23 17:19','我换成了活的，你抽出来那条是头。扇子这就带回去，我得赶在晚上那班人进来以前给他们分瓜。');
  tear(A,'2017-07-23 18:16','窗台上收了一碟，竹签一共四根。唱歌的抬着两件衣裳来，伸出胳膊让我挂，自己先挑了正中间那块。');

  const page=post('lkrPage','press',W,'2018-03-15 07:24','你说上头记了个九，我还真不敢说是哪一把',
    '一位放露天电影的老朋友翻出一把扇子，背后记了两个钟点。去年秋天我收拾一本小簿子，两把折扇的号记成十二和九。今早打去问，人家先替我翻到有字的那边。',{
      board:'读者来信',tags:'露天电影 扇子 认错 数字 西门 九 七点半 时间',
      links:[['oacNoon-4','说到七点半和九的原话'],['lkrTear-4','我只登过认清楚那件事']]});
  page(P,'2018-03-15 07:55','我这把上头有我妈的九，下头有一笔她写到边上划出去的。那年跟我一起坐后边的，现在还有人叫我拿它理个头呢。');
  page('三块五','2018-03-15 09:26','分缝我作证。风从耳朵边一下过去，靠前那位头顶先知道几点。',[['oacNoon-5','还认得他的头发']] );
  page(A,'2018-03-15 10:18','九号当晚有只帽子。给它的沿打了个圈，我夹在书里那张存根还有点帽檐上的橡皮屑。');
  page('','2018-03-15 10:31','改过来。小簿里那人把七写成一弯提篮，我自己看成九。露天那把还在自己家，从没进过这两格。');
  page(B,'2018-03-15 12:13','那两张余纸拿去给你们拍。纸边给我留全，一到照片上，毛边裁了我就什么都看不明白了。');
  page(J,'2018-03-15 13:51','这次拍整的。拿一根衣架挑住手，把扇面翻过来，背后那张纸只揭一个角。');
  page(P,'2018-03-15 14:27','拍片的拿衣架记得还，实在忙不过来我路过给人家带去。家里原先一排都在，拍完片晾衣服的没处伸手。');
  page(W,'2018-03-15 16:41','失物栏倒数第二格补上一行小字。原来的两只柜号是七和十二，九号那顶帽子当晚早就拿回家了。');

  const turn=post('lkrTurn','dv',J,'2018-03-18 16:20','扇子稍微放开一点，别一上来就送一阵大风',
    '请了两位物主来，闭着各拍一张，展开再拍一张。两把向右张开，拍完支架往左移了好几寸。师傅说上头那块白天花我借你再补一块吧。',{
      board:'认物短片',tags:'逆光社 折扇 扇面 修补 黄线 蓝线 开扇 纸边',
      links:[['lkrPage-6','我借来的衣架'],['lkrTear','两块纸，缺的都在这儿']]});
  turn(C,'2018-03-18 16:42','那顶上是天花板，地上掉的才是白花。贴在扇子上一半，我一使劲，剩下半朵就翻卷起来了。');
  turn(B,'2018-03-18 17:08','你一挥，我捏着那半颗星星不放手。结果出来的风一头在我跟前，一头把我的裤管塞得满满的。');
  turn(L,'2018-03-18 17:16','有一个镜头，怎么撑开了里面照旧是黑的？一格一格倒过去，最上面露出三根手指。');
  turn(J,'2018-03-18 17:35','三根指头是我替他托着绒布挡光。被他一扇，黑布蒙过来，我躲开了机器没躲开。');
  turn(W,'2018-03-19 08:12','你们给我一张齐全的。我想把那两个绿结给做大一点，贴到昨天说扇子只有一把那位的桌子底下。');
  turn(C,'2018-03-19 08:33','从外面看都是绿的，解开以后我的里头有条金丝。刚换的。以前的都叫我拽断了。');
  turn('','2018-03-19 10:22','好，写上哪天换的。先把衣架还了，拍的时候板凳底下冒了第三根铁丝，叫我以为有人改行拉二胡。');

  const half=post('lkrHalf','press',H,'2019-07-14 08:45','在小剧场捡到扇子找我，自己的先拿好',
    '昨天散场又有人拿把扇子来问，说手里捏着半张票，能拿它当凭据不能。我把本子里头那半张翻出来。两头拼起来，只知道这位坐过四排，后头把扇子遗在哪儿了说不清。',{
      board:'问路与遗失',tags:'失物招领 小剧场 检票 半张票 票根 扇子 阿卷的同桌',
      links:[['capSeat-5','我在小屋也叮嘱过的'],['lkrPage-3','有一晚还收过帽子']]});
  half(A,'2019-07-14 09:07','拾到的拿给你，找自己的来门口柜台。你那边只管问大概位置，物件上的磕碰留给我听。');
  half(H,'2019-07-14 09:34','说清楚了。四排这位的后来在袋子夹层找到了。他说从前进场有人拿扇子占座，现在进去反过来叫座位占了扇子。');
  half('打孔纸','2019-07-14 10:27','是我哥那一类的。前排挤得要命的时候，有把扇子能躺下来就算宽裕。',[['pgrSheet-2','记得是两把']] );
  half(B,'2019-07-14 11:36','你手里那半张撕口让我看一看。我用两张纸去对补口，靠上去刚好，歪一点角上就漏了风。');
  half(C,'2019-07-14 13:22','给他看空票。用过的半张我一撕往里一夹，拿回家给我师傅写过不少不该叫别人看见的词。');
  half('','2019-07-14 13:39','拿练习用的。整面一排小圆点，针划得紧，手一抖就分家。剪过的两个口倒是齐整，拿哪张都能碰上。');
  half(M,'2019-07-14 15:04','不如让两位拿补过的扇面来做一页。替白师傅画过的那张图，空出来个桌面，终于有东西往上放了。',[['lkrTags-1','我原来画的衣架']] );
  half(H,'2019-07-14 16:29','本子给你看封面。里头夹过的也不用都翻，给我一张新纸，我把当时那道口再撕出来。');

  const move=post('lkrMove','press',W,'2021-10-11 07:28','西门搬柜子，木板底下为什么有一排浅色的小窗',
    '衣帽间改地方，搬出一个十二格的柜子。上头六个把手朝里，下头六个朝街。这一排从墙边撤出来，旧漆的颜色像晒过两回的葵花子。管门的叫我先不要替他登招领。',{
      board:'街区小记',tags:'小剧场旧址 老柜子 取物 寄存柜 衣帽间 西门 改建',
      links:[['lkrTags-2','以前的柜子两面开'],['lkrHook-6','窗缝那头种的什么']]});
  move(A,'2021-10-11 08:16','东西都交清了。老格板还搁在原来那块墙底下。我想给它们各装个轴。衣帽间搬去门厅那边，问路的记住看门口两只帽子。');
  move(C,'2021-10-11 08:58','我昨天抬了一头。柜子只有六个格子那么重，另外一半他们另抬着走了。从缝里往柜子后面看，我那盆花怎么歪到你那边去了？');
  move(A,'2021-10-11 09:37','六只小窗是旧漆留下的白印。我今天把那六块轻木板装好，抓住木鼻子翻过来，通风，还能搁东西。花你拿括号形的那只钩吊，露半盆就行。');
  move(M,'2021-10-11 10:52','另一面安在新衣帽间门口了。取帽子的先去看里面那张图，拿不定的看西边，两片银杏叶跟过去了。');
  move('','2021-10-11 11:08','我借旧址试试看。把手忍不住一拉，外头两只眼睛也在这时凑上来，问我是不是今天要卖冰棍。');
  move(Singer,'2021-10-11 15:56','有能搁住一只胳膊的没有？今天唱完最后一句那会儿，才知道捧一盆花比挂三件外套吃力。');
  move(A,'2021-10-11 16:24','七和十二空着。给你留一个放花，给后排检票的留一个，把扇子合上，穿个拉环，往里头一摆就能用。');
  move(H,'2021-10-11 17:10','我要那个离窗最近的。票夹起来腾出手，我就想在窗底下摆把小椅子，坐着摇两下风。');

  const inventory=post('lkrList','room',V,'2021-10-16 09:23','西门六小窗，收进来的都是照样做的',
    '半片山捎来折扇两把，照四年前那次找回时的样子做的。白点在，绿结也在。连当时没有的那根金线都拆了。登记只用翻画，号码只写柜门的，失物簿仍在原处保管。',{
      board:'借展目录',tags:'招领柜 寄存柜 纸扇 展件 西门 六个窗 扇子 原样 留底',
      detail:'旧柜七号和十二号格里装过折扇。另四件照大家愿意讲的画，八号一只提篮，九号草帽，十号水壶，十一号小花猪。帽子当晚就还了，其余几格是借别天的东西补足的。\n一人做一片纸，认回一把，旧址就让出一个小窗给邻里借用。',
      links:[['lkrTurn-6','后来才添的那根金线'],['lkrMove','旧柜子离开以后'],['lkrHalf-8','从本子上借来的撕口']]});
  inventory(A,'2021-10-16 09:47','把木牌挂我这儿。来挂外套的会把银杏翻过来看，后面什么都不写反而不踏实。');
  inventory(B,'2021-10-16 10:42','我当时就怕那几个数糊掉，至于那块木牌，愣是从头到尾没翻过一次。');
  inventory(C,'2021-10-16 12:06','我帮他翻过，在柜台上背面朝上搁好，拿走两片西瓜。一片算搬扇子的钱，一片算搬他那一把。');
  inventory(V,'2021-10-16 14:17','两把都要展。原来的扇子还在两位家里，别等白师傅拿钥匙替你开，来这儿只看样子。');
  inventory(H,'2021-10-16 16:04','撕口拿了两半来。再配把小扇子夹在书里，正好拿来记今天进了几位。');
  inventory(Singer,'2021-10-16 19:19','给旧窗借来的那只手，什么时候有空我要收回去？小朋友叫我捧着盆豆子拍相片，我站在那儿左手都晒黑了。');
  inventory(A,'2021-10-17 08:31','先拿回来。两边都加了木撑，连豆带盆五斤半，给我一根磨圆的筷子就行。');

  const deskPost=post('lkrDesk','room',A,'2023-08-17 08:40','西门寄存柜 · 失物招领，替我认回这两把扇子',
    '拿一片银杏来找我，外套早递出去了。再拿块补纸来，把柜子前头的扇子张开。一个尖，一个圆，贴回去才知道原来那个人为什么连个白漆点都能讲得那么准。',{
      board:'西门借展',tags:'失物招领 失物招邻 失物招岭 招领处 失物柜 寄存柜 寄存贵 存包柜 寄存箱 失物招领处 失物招领柜 找东西 查柜 取物柜 开柜 认物 失物招领游戏 折扇 纸扇 丢扇子 回收扇子 取衣牌 物证 扇子游戏',
      detail:'这半边七到十二格。拿两块余纸，照着纸边看扇面，照着线圈看扇骨。纸角合得上，扇骨上也得对。实物和原始登记没搬上来，照样做的这一套，谁都能来试。\n认回一把，旧址也腾出一扇小窗。想看看两扇都能做什么，回到原来挂过衣服和捡过扇子的两位那里。',
      links:[['lkrPress','十二号为什么有人抢先来领'],['lkrTear','谁的纸片，哪种颜色'],['lkrList','资料室展件目录'],['lkrMove','两扇旧窗的用处']]});
  deskPost(B,'2023-08-17 08:52','拿我的那张试，用手摸过去有两个尖。那天我就坐在门槛上，衣裳抱在怀里，领子撑到下巴上，扇起风来全吹进袖子里。');
  deskPost(C,'2023-08-17 09:15','我后来没有往扇面上写名字。怕跟着人演到一半，把扇子开大了，台底下认出我来。');
  deskPost(H,'2023-08-17 09:32','票夹起来了，今天从上头那层拿东西，用不着把夹在头发上的圆珠笔抽下来。');
  deskPost(P,'2023-08-17 09:48','七点半跟九那把收在家里。我借你们的衣架上，还挂着一张没记钟点的纸，画了好多朵花。');
  deskPost(A,'2023-08-17 10:17','你那把谁都不许往柜子里面挪。两片叶子也各有各的钩，别守着一张木牌往柜前挤。');
  deskPost(Singer,'2023-08-17 10:39','有空窗的话告诉我，花已经抱到门口了。我开嗓之前要给它调一下方向，省得它又从后面抓别人衣角。');
  deskPost(M,'2023-08-17 11:14','翻出来的那块小搁板给我看看。平打开有多宽？我给空着的那一格加个朝外伸的手势。');
  deskPost(A,'2023-08-17 11:23','正好放下两只摊开的手。你把手摆上来，前面那排小孩儿都说这回上头还缺一个小舞台。');

  const dark='#211b34',egg='#4f2840',brick='#963a34',red='#c13839',rose='#f86f51',oak='#dc9158',umber='#894735',tan='#f6c183',
    brass='#fabc44',cream='#ffebbd',white='#ffffec',lemon='#fff08a',sky='#9dddeb',blue='#3063a1',navy='#234563',pine='#144343',teal='#29796e',mint='#64c48a',leaf='#cbde65';
  const owners=[B,C],doors=[7,12],threads=[3,2],places=[-2,2],clues=['黄丝三道 · 尖山红星','蓝丝两道 · 圆浪白花'];
  const props=['绿穗折扇','提篮','草帽','大水壶','花布猪','绿穗折扇'];
  function tag({dot:d,line:l,poly:p,box:b},x,y){
    l(x,y-17,x-9,y-7,red,2);l(x,y-17,x+8,y-6,red,2);
    p(umber,[x-14,y-5,x-10,y-11,x-2,y-12,x,y-9,x+3,y-12,x+10,y-11,x+14,y-5,x+2,y+10,x+2,y+14,x-2,y+14,x-2,y+10]);
    p(brass,[x-12,y-5,x-9,y-9,x-3,y-10,x,y-7,x+3,y-10,x+9,y-9,x+12,y-5,x,y+10]);
    l(x,y+7,x,y+13,oak,2);d(x,y+6,1,1,umber);l(x-5,y-4,x-5,y+2,dark,2);
    b(x,y-4,6,2,dark);b(x+4,y-2,2,2,dark);b(x,y,6,1,dark);b(x,y,2,3,dark);b(x,y+2,6,2,dark);
  }
  function plant({dot:d,line:l,box:b,poly:p},x,y){
    p(umber,[x-11,y,x+11,y,x+7,y+12,x-7,y+12]);p(rose,[x-9,y,x+9,y,x+5,y+10,x-5,y+10]);
    b(x-12,y-2,25,6,brick);b(x-11,y-2,23,3,oak);
    for(const [dx,dy] of [[-8,-10],[7,-12],[0,-19],[-12,-5],[11,-5]]){
      l(x,y-1,x+dx,y+dy,pine,2);d(x+dx,y+dy,5,4,pine);d(x+dx,y+dy-1,4,3,mint);l(x+dx-2,y+dy,x+dx+2,y+dy-2,leaf);
    }
  }
  function fish({dot:d,line:l,poly:p},x,y){
    p(sky,[x-4,y,x-13,y-6,x-10,y,x-13,y+6]);d(x+2,y,9,6,navy);d(x+2,y-1,8,5,sky);
    d(x+4,y-1,5,4,white);d(x+6,y-2,1,1,dark);l(x-4,y-4,x-1,y+1,blue,2);
  }
  function bridge({box:b,dot:d,line:l},x,y){
    d(x,y,14,11,brick);d(x,y+2,10,9,sky);b(x-15,y,31,13,sky);b(x-14,y-1,28,2,blue);
    for(const i of [-12,-6,0,6,12]){
      const h=Math.floor(Math.sqrt(180-i*i)*.72);
      l(x+i,y-h-4,x+i,y-h,umber,2);d(x+i,y-h-4,1,1,lemon);
    }
  }
  function duck({dot:d,poly:p,line:l,box:b},x,y){
    l(x-11,y+6,x+12,y+6,teal,2);d(x-1,y,11,6,cream);p(white,[x-12,y-1,x-15,y-7,x-7,y-4,x+7,y-3]);
    d(x+6,y-6,6,6,white);d(x+7,y-8,1,1,dark);b(x+10,y-6,6,3,oak);d(x-3,y-1,5,3,white);
  }
  const faces=[
    g=>{g.box(1,1,30,30,pine);g.line(1,8,16,21,teal,3);g.line(16,21,28,7,teal,3);tag(g,16,17)},
    ({dot:d,box:b})=>{
      d(15,16,15,12,egg);d(15,15,14,11,cream);d(15,15,12,9,sky);
      for(const [x,y] of [[9,13],[21,13],[15,20]]){d(x,y,5,4,umber);d(x,y-1,4,3,brass);b(x-3,y-2,5,2,lemon);d(x,y+2,2,1,oak)}
    },
    g=>{g.box(0,0,31,31,sky);g.box(2,2,28,28,pine);g.box(5,4,23,23,lemon);plant(g,16,21)},
    g=>{g.box(1,3,30,25,navy);fish(g,16,14);g.line(3,23,29,24,brass,2);g.line(2,7,29,1,tan,2)},
    ({line:l,box:b,dot:d})=>{
      l(12,2,16,27,umber,6);l(12,2,16,27,oak,4);
      for(let j=0;j<3;j++){l(7,10+j*5,22,7+j*5,brick,3);l(7,10+j*5,22,7+j*5,lemon,2)}
      l(22,19,28,28,brass,2);d(27,28,2,2,lemon);
    },
    g=>{g.box(1,2,30,28,pine);g.box(3,4,26,24,sky);g.dot(8,9,3,3,lemon);bridge(g,16,22);g.line(17,26,22,26,white)},
    ({line:l,box:b,dot:d})=>{
      for(const j of [-1,1]){
        const x=14+10*j;l(x,5,14+3*j,24,dark,6);l(x+1,6,14+3*j,23,oak,4);l(x+1,6,14+3*j,23,lemon);
        d(x+1,7,1,1,brick);
      }
      b(13,25,9,3,red);l(20,25,24,31,red,2);
    },
    g=>{g.dot(16,16,15,14,sky);duck(g,15,18);g.line(3,27,20,27,white)},
    ({box:b,line:l,dot:d})=>{
      for(let i=-3;i<4;i++)l(15+i,17,i*4+16,2,tan,2);
      d(16,15,5,4,brass);l(16,14,16,21,teal,2);d(16,24,7,6,navy);d(16,23,6,6,blue);d(14,21,3,3,sky);d(13,20,1,1,white);
      l(20,23,29,23,lemon);
    }
  ];
  [A,B,C].forEach((n,i)=>Q.people[n].avatars.forEach((a,j)=>Q.portrait(a.slice(5),faces[i*3+j])));
  function tassel({dot:d,line:l,box:b},x,y){
    l(x,y,x+25,y+8,pine,3);d(x+26,y+8,5,4,teal);d(x+27,y+7,3,2,leaf);
    for(let i=0;i<6;i++)l(x+28,y+7,x+47,y+2*i, i%2?teal:mint,2);
    b(x+31,y+4,2,7,brass);
  }
  function flower({dot:d},x,y,r){
    for(let i=0;i<6;i++)d(x+Math.cos(i*Math.PI/3)*r*.62,y+Math.sin(i*Math.PI/3)*r*.62,Math.ceil(r*.44),Math.ceil(r*.44),white);
    d(x,y,Math.ceil(r*.24),Math.ceil(r*.24),brass);
  }
  function star({poly:p},x,y,r){
    const vertices=[];
    for(let i=0;i<10;i++){
      const a=Math.PI*i/5-Math.PI/2,d=r*(i%2?.48:1);
      vertices.push(x+d*Math.cos(a),y+d*Math.sin(a));
    }
    p(red,vertices);
  }
  // 剩纸和补片共用同一条毛边。两边各自裁去越过那道线的花纹，合到原位才拼成整朵。
  function patch(g,i,x,y,upper){
    const {ctx,box:b,line:l}=g;
    ctx.save();ctx.translate(x,y);
    const shape=i?[[-39,1],[-32,7],[-28,8],[-23,7],[-19,2],[-16,-4],[-10,-8],[-4,-7],[1,-2],[7,7],[14,8],[19,6],[23,1],[28,-6],[33,-7],[39,-2]]:
      [[-39,7],[-23,-9],[-5,6],[14,-10],[32,7],[39,2]];
    const h=upper?-26:26;
    ctx.beginPath();ctx.moveTo(-39,h);for(const [a,z] of shape)ctx.lineTo(a,z);ctx.lineTo(39,h);ctx.closePath();ctx.clip();
    b(-39,-26,80,53,i?blue:lemon);
    b(-37,-24,75,49,i?'#4888b2':'#ffda73');
    for(const m of [-31,32])for(let k=-20;k<24;k+=6)b(m,k,2,3,i?sky:oak);
    (i?flower:star)(g,0,0,20);
    for(let k=1;k<shape.length;k++)l(...shape[k-1],...shape[k],i?navy:brick);
    ctx.restore();
  }
  function binding(g,i,x,y){
    const {box:b,line:l}=g;
    b(x-26,y-6,53,14,dark);b(x-26,y-5,53,10,tan);b(x-25,y+2,51,4,oak);
    const n=threads[i];
    for(let j=0;j<n;j++){
      const u=x+(j-(n-1)/2)*10;
      l(u+1,y-8,u-1,y+6,dark,5);l(u+2,y-7,u,y+6,i?blue:brass,3);l(u+2,y-7,u+1,y-2,i?sky:lemon,2);
    }
  }
  function folded(g,x,y){
    const {box:b,line:l,dot:d}=g;
    b(x-8,y-111,18,121,dark);b(x-6,y-113,14,116,umber);
    for(let i=0;i<5;i++)l(x-5+i*3,y-110,x-4+i*2,y-15,i%2?brick:tan,2);
    b(x-5,y-80,10,75,'#603531');d(x+1,y-15,3,3,white);b(x+1,y-17,4,2,white);
    d(x+1,y,5,5,brass);d(x,y-1,2,2,lemon);tassel(g,x,y+7);
  }
  function fan(g,x,y,i){
    const {ctx,dot:d,line:l,poly:p,box:b}=g;
    const pt=(a,r)=>[x+Math.sin(a)*r,y-Math.cos(a)*r];
    const edge=(a,w=1.01)=>pt(-w+a*w/6,130);
    for(let j=0;j<12;j++){
      const mid=(j+.5)/12;
      const a=edge(j),z=edge(j+1);
      p(j%2?'#f6d7a6':'#ffedc7',[x,y,...a,...z]);
      const color=j%2?teal:pine;
      p(color,[...a,...z,...pt((mid-0.5)*2.02+1.01/12,117),...pt((mid-0.5)*2.02-1.01/12,117)]);
      l(...a,...z,dark,2);d(...pt((mid-.5)*2.02,122),2,2,brass);
    }
    for(let j=0;j<13;j++){
      const a=(j-6)*1.01/6;
      l(x,y,...pt(a,120),'#a76c4766');l(x,y,...pt(a,42),umber,3);l(x,y,...pt(a,38),tan);
    }
    for(const z of [-1,1]){l(x,y,...edge(z<0?0:12),dark,5);l(x,y,...edge(z<0?0:12),oak,3)}
    fish(g,x-76,y-69);bridge(g,x+77,y-71);
    d(x,y,7,7,dark);d(x,y,5,5,brass);d(x-1,y-1,2,2,lemon);
    tassel(g,x+4,y+4);d(x-5,y-16,3,3,white);
    patch(g,i,x+places[i]*12,y-77,false);
    binding(g,i,x+30,y-37);
  }
  function other(g,n,x,y){
    const {dot:d,box:b,line:l,poly:p}=g;
    if(n===8){
      d(x,y-15,39,38,umber);d(x,y-15,34,33,cream);
      p(egg,[x-47,y-14,x+47,y-14,x+36,y+29,x-36,y+29]);b(x-39,y-10,79,34,oak);
      for(let k=-36;k<=36;k+=8)b(x+k,y-9,5,33,tan);
      for(let j=-12;j<23;j+=10)b(x-39,y+j,79,3,umber);
      b(x-47,y-14,94,5,brick);b(x-44,y-13,88,2,rose);
    }else if(n===9){
      d(x,y+8,59,15,umber);d(x,y+6,57,13,brass);d(x,y-9,30,27,oak);d(x-1,y-11,28,24,brass);
      for(let v=-25;v<-7;v+=4)l(x-17,y+v,x+12,y+v,lemon,2);
      b(x-31,y-7,62,10,red);b(x-31,y,62,3,brick);flower(g,x+20,y-3,9);
    }else if(n===10){
      d(x+23,y-5,20,21,dark);d(x+23,y-5,14,15,cream);
      b(x-20,y-49,40,9,navy);b(x-17,y-47,28,8,sky);b(x-28,y-39,56,73,pine);b(x-26,y-37,51,68,teal);
      b(x-25,y-31,49,55,sky);b(x-20,y-31,5,55,white);fish(g,x+4,y-4);
    }else{
      for(const q of [-1,1]){
        b(x+q*20-4,y+12,9,19,egg);p(brick,[x+q*16,y-23,x+q*31,y-40,x+q*37,y-12]);
      }
      d(x,y,42,28,brick);d(x,y-2,40,26,rose);d(x,y+5,19,13,cream);
      for(const q of [-1,1]){d(x+q*15,y-12,3,4,dark);d(x+q*7,y+6,2,4,brick)}
      flower(g,x+27,y-19,7);
    }
  }
  function wood(g){
    const {box:b,line:l,c}=g;
    b(0,0,c.width,c.height,egg);
    for(let j=0;j<c.height;j+=22){
      b(0,j,c.width,21,j%44?'#9c5240':'#a25b3b');
      for(let z=4;z<22;z+=7)l(0,j+z,c.width,j+z-3,'#f2b26840');
    }
    b(4,4,c.width-8,c.height-8,oak);b(6,6,c.width-12,c.height-12,pine);
  }
  function digits(g,x,y,n,color){
    const chars=['75557','26227','71747','71717','55711','74717','74757','71111','75757','75717'];
    const s=String(n);
    for(const [k,v] of [...s].entries())for(let j=0;j<5;j++)for(let z=0;z<3;z++){
      if(Number(chars[v][j])&(4>>z))g.box(x-4*s.length+k*8+2*z,y-5+2*j,2,2,color);
    }
  }
  function tile(g,n,done,active){
    const {box:b,dot:d,line:l}=g;
    const base=active?brass:done?mint:oak;
    b(0,0,77,67,dark);b(2,2,73,63,base);b(5,4,67,59,active?brick:done?teal:navy);
    b(9,8,59,51,pine);b(10,9,57,48,active?red:done?pine:blue);
    for(let j=0;j<4;j++){b(24,13+j*4,26,2,dark);b(23,12+j*4,28,1,base)}
    b(22,34,31,19,dark);b(23,35,29,16,done?leaf:cream);
    if(done){l(31,43,35,47,pine,2);l(35,47,44,38,pine,2)}
    else digits(g,38,43,n,dark);
    b(59,32,6,16,dark);b(58,32,5,14,brass);b(59,33,2,11,lemon);
    for(const x of [6,67])for(const y of [7,57])d(x,y,1,1,cream);
  }
  function title(g,txt,x,y,size,fill=dark){
    const c=g.ctx;c.save();c.textAlign='center';c.textBaseline='middle';c.fillStyle=fill;c.font='bold '+size+'px SimSun, serif';c.fillText(txt,x,y);c.restore();
  }
  function still(g,id){
    const {box:b,dot:d,line:l,ctx}=g;wood(g);
    if(id==='pair'){
      for(let j=0;j<2;j++){
        ctx.save();ctx.translate(55+156*j,75);ctx.rotate(Math.PI/3);folded(g,0,0);ctx.restore();
        d(47+156*j,108,5,5,brass);l(61+156*j,103,133+156*j,103,sky);
      }
    }else if(id==='tags'){
      ctx.save();ctx.translate(83,66);ctx.scale(3,3);tag(g,0,0);ctx.restore();
      b(168,36,126,66,egg);b(166,34,126,66,cream);b(174,41,110,52,brick);b(177,44,104,46,white);
      ctx.save();ctx.translate(230,66);ctx.scale(3,3);digits(g,0,0,12,brick);ctx.restore();
    }else{
      for(let j=0;j<2;j++){
        const x=84+j*150;
        b(x-63,19,127,95,oak);b(x-64,16,127,95,cream);
        patch(g,j,x,55,true);binding(g,j,x,83);d(x-52,27,4,4,red);
      }
    }
  }
  Q.covers.lkrPair=()=>Q.coverCanvas('data-lkr="pair"',320,128);

  const size=[408,177];
  function counter(g,s){
    const {box:b,dot:d,line:l,ctx}=g;wood(g);
    b(12,12,113,153,'#662d2c');b(10,10,113,153,cream);b(15,16,103,141,white);
    b(46,8,42,6,brick);b(54,6,26,5,red);
    title(g,owners[s.owner],67,31,17);
    patch(g,s.owner,67,72,true);binding(g,s.owner,67,103);
    title(g,threads[s.owner]+' 道',67,133,15,brick);
    b(134,12,262,151,teal);b(137,15,256,145,s.open?'#e6d3aa':'#24555d');
    if(s.door===-1){
      ctx.save();ctx.translate(210,90);ctx.scale(3,3);tag(g,0,0);ctx.restore();
      b(279,53,84,61,egg);b(277,51,84,61,cream);
      ctx.save();ctx.translate(321,80);ctx.scale(3,3);digits(g,0,0,12,brick);ctx.restore();
      title(g,'衣钩',209,143,15,white);title(g,'招领签',319,143,15,white);
      return;
    }
    if(s.issued.includes(s.door)){
      b(158,110,210,7,tan);b(160,117,208,6,umber);plant(g,266,97);title(g,'已经领回',268,66,18,white);return;
    }
    const i=doors.indexOf(s.door);
    if(i<0){other(g,s.door,264,94);return}
    if(!s.open){
      ctx.save();ctx.translate(226,121);ctx.rotate(.55);folded(g,0,0);ctx.restore();
      for(const x of [171,346])for(let j=0;j<7;j++)d(x,42+j*13,1,1,sky);
      return;
    }
    fan(g,265,147,i);
    if(s.laid){
      const x=265+12*s.shift;
      patch(g,s.owner,x,70,true);
      for(const k of [-1,1]){
        l(x+k*40,43,x+k*40,58,red);l(x+k*40,43,x+k*31,43,red);
      }
    }
  }
  function windowArt(g,mask){
    const {ctx,box:b,line:l,dot:d}=g;
    g.grad(0,136,'#fb9e62','#fff3ba');b(0,102,320,36,'#b86643');
    for(let j=0;j<11;j++)l(j*36,104,j*36-22,136,oak);
    for(const x of [20,166]){
      b(x+4,21,135,94,brick);b(x,18,135,94,umber);b(x+4,21,127,86,tan);b(x+8,26,119,76,pine);
      const i=Number(x===166),open=mask&(1<<i);
      if(open){
        b(x+12,29,111,70,sky);d(x+33,48,9,9,lemon);b(x+12,75,111,24,teal);
        for(let m=0;m<4;m++)l(x+14+m*23,83+(m%2)*6,x+29+m*23,83+(m%2)*6,sky);
        b(x+67,29,3,64,umber);
        b(x+4,94,126,12,brick);b(x+4,94,126,6,brass);b(x+4,104,126,2,oak);
        ctx.save();
        if(i===0){ctx.translate(x+65,74);ctx.scale(1.82,1.82);plant(g,0,0)}
        else{ctx.translate(x+70,91);ctx.scale(.44,.44);fan(g,0,0,1);patch(g,1,24,-77,true)}
        ctx.restore();
        if(i===0){
          l(x+32,77,x+25,61,teal,2);flower(g,x+24,60,7);flower(g,x+86,49,6);
        }else{b(x+23,77,21,9,red);b(x+21,73,24,6,cream);l(x+27,75,x+37,75,brick)}
      }else{
        b(x+12,29,111,70,teal);for(let j=0;j<5;j++)b(x+13+j*22,30,1,68,pine);
        d(x+65,68,6,6,umber);d(x+64,67,4,4,brass);d(x+62,66,1,1,lemon);
      }
    }
    for(let j=0;j<20;j++){b(j*16,-1,16,13,j%2?cream:brick);d(j*16+8,12,8,5,j%2?cream:brick)}
    for(const x of [8,160,311]){l(x,17,x,42,brick);d(x,42,7,7,red);d(x+1,41,4,6,rose);b(x-4,49,9,2,lemon)}
  }
  const hasDoor=n=>Number.isInteger(n)&&n>=7&&n<=12;
  const stamps=t=>Array.isArray(t)?[...new Set(t.filter(v=>doors.includes(v)))]:[];
  function read(){
    const t=(!S.guest&&S.tasks.lkr)||{},issued=stamps(t.issued),door=hasDoor(t.door)?t.door:-1;
    const open=doors.includes(door)&&!issued.includes(door)&&!!t.open;
    const saved=stamps([...stamps(t.saved),...issued]);
    return {owner:t.owner===1?1:0,door,open,laid:open&&!!t.laid,issued,
      line:open&&[1,2,3,4].includes(t.line)?t.line:0,shift:open&&Number.isInteger(t.shift)?Math.max(-5,Math.min(5,t.shift)):0,
      saved,days:Q.postDays(t.days,saved)};
  }
  const mask=s=>Number(s.saved.includes(7))+2*Number(s.saved.includes(12));
  const cv=(id,w,h,text)=>'<canvas width="'+w+'" height="'+h+'" data-lkr="'+id+'" '+(text?'role="img" aria-label="'+esc(text)+'"':'aria-hidden="true"')+'></canvas>';
  const act=(k,label,n='',pressed=null)=>b('lkr'+k,label,n,'tool',pressed==null?'':'aria-pressed="'+pressed+'"');
  const claimAction=(k,label)=>b('lkr'+k,label,'','primary');
  const already=s=>s.issued.includes(s.door);
  const target=s=>doors.indexOf(s.door);
  const seam=s=>s.laid&&s.owner===target(s)&&s.shift===places[s.owner];
  const describe=(s,assist=false)=>{
    if(s.door<0)return '银杏十二管外套，方签十二管柜子。先挑一格，看里面的东西。';
    if(already(s))return '这一格已经空了。挑另一格，找还有绿穗白点的那把。';
    if(target(s)<0)return [
      '','提篮里还躺着一粒豆，往别格找绿穗。','这是九号的帽子。帽檐下没有扇骨，隔两格再挑。','水壶晃一下就响，换格找绿穗。','小花猪的尾巴一圈一圈，这根尾巴可不是扇穗。'
    ][s.door-7];
    if(!s.open)return '白点绿穗都对，得把扇子展开。';
    if(!s.laid)return '把左边那片余纸放到补口。再看扇骨，数数缠了几道线。';
    if(s.owner!==target(s))return '一边尖，一边圆。换一张余纸，或再找一把折扇。';
    if(!seam(s)){
      const dx=places[s.owner]-s.shift;
      const mark=s.owner?'白花':'红星';
      if(!assist)return '补口上有半'+(s.owner?'朵':'颗')+mark+'，把另一半拼上去。';
      return '还有缝，按「'+(dx>0?'右移':'左移')+'」挪 '+Math.abs(dx)+' 格，让'+mark+'拼圆。';
    }
    if(!s.line)return '两片纸严丝合缝。扇根旁的横竹骨绕了几道线？';
    if(s.line!==threads[s.owner])return '纸边对上了。横竹骨上的线，和余纸下面那一小截再比一遍。';
    return '纸和线都对上了，可以交还给'+owners[s.owner]+'。';
  };
  function caption(s){
    const show=target(s);
    return owners[s.owner]+'的余纸，'+clues[s.owner]+'。'+(s.door<0?'一片银杏与一张纸签，都是十二号。':
      s.door+' 号柜，'+(already(s)?'已经空了':props[s.door-7]+(s.open?'。展开看见'+clues[show]:'')+'。'));
  }
  const oldWindow=s=>cv('window',320,136,'西门旧址。'+(s.saved.includes(7)?'左窗有一盆攀藤的花。':'左窗合着。')+
    (s.saved.includes(12)?'右窗摆着检票人借给邻居的扇子。':'右窗合着。'));
  function report(s){
    const html=s.saved.map(n=>n===7?a('mthMap-4','看西门搁的那盆花')+a('lkrPair-2','看半片山的白漆点'):
      a('capSeat-5','看检票处的新扇子')+a('lkrBench-4','去后排领瓜')).join('');
    return '<aside class="lkrReport"><b>西门旧址　·　换了用途的两扇小窗</b>'+oldWindow(s)+'<div class="lkrRow">'+html+
      (mask(s)===3?a('oacNoon-4','看看写着九的扇子')+a('lkrPress-3','白师傅的后话'):'')+'</div></aside>';
  }
  function desk(s){
    const head='<header class="lkrHead"><b>西门 · 认物小柜</b><span>'+(S.guest?'展件留样':'本轮领回 '+s.issued.length+' / 2')+'</span></header>';
    const frame=body=>'<section class="lkrDesk" aria-label="西门失物招领">'+head+body+'</section>';
    if(S.guest)return frame(cv('tear',320,128,'两张余纸。黄的尖山红星，蓝的波浪白花。')+'<p>这是当年留下的补纸样。游客可以看旧展件，查柜和验扇留给值班的街坊。</p>');
    if(s.issued.length===2)return frame('<div class="lkrNote" role="status">两把都领回来了。半片山认得十二号扇上的白点，两把本来都是他补的。十二号的木叶子只领回了外套。</div>'+
      report(s)+'<div class="lkrRow">'+claimAction('Again','再验一遍，留着旧窗')+a('lkrTags','两种十二号')+'</div>');
    const cabinets=Array.from({length:6},(_,j)=>{
      const n=j+7,done=s.issued.includes(n);
      return '<button type="button" class="tool" data-act="lkrDoor" data-val="'+n+'" aria-pressed="'+(s.door===n)+'" aria-label="'+n+' 号柜，'+
        (done?'已领回':s.door===n?props[j]:'打开看看')+'">'+cv('door'+n,77,67)+(done?'已领':String(n)+' 号')+'</button>';
    }).join('');
    const ownersBar=owners.map((name,i)=>act('Owner',name+' · '+(s.issued.includes(doors[i])?'已领':i?'蓝纸':'黄纸'),i,s.owner===i)).join('');
    const lines=[1,2,3,4].map(n=>act('Count',n+' 道',n,s.line===n)).join('');
    const targetBar='<div class="lkrRow">'+act('Spread',s.open?'合起扇子':'展开扇子')+
      act('Lay',s.laid?'取下余纸':'放上余纸','',s.laid)+'</div>';
    const slip=s.laid?'<div class="lkrRow lkrShift">'+act('Shift','左移',-1)+
      '<input aria-label="移动补纸" aria-valuetext="'+(s.shift===0?'居中':(s.shift<0?'向左':'向右')+Math.abs(s.shift)+'格')+
      '" type="range" value="'+s.shift+'" min="-5" max="5" step="1" data-lkr-shift>'+act('Shift','右移',1)+'</div>':'';
    return frame('<div class="lkrGrid">'+cabinets+'</div><div class="lkrRow lkrOwner">'+ownersBar+'</div>'+
      cv('desk',...size,caption(s))+'<div class="lkrNote" role="status">'+esc(describe(s))+'</div>'+targetBar+slip+
      (s.open?'<div class="lkrRow lkrLines"><b>扇骨绕线</b>'+lines+'</div>':'')+
      '<div class="lkrRow lkrHand">'+claimAction('Issue','验物交还')+'</div>'+
      '<small>打开一格，展扇，合纸，再数线。这里只比照两位物主留下的公开画样。</small>'+
      (s.saved.length?report(s):'')+'<div class="lkrRow">'+a('lkrTear','去读补纸背面的字')+a('lkrList','看六格目录')+'</div>');
  }
  function echo(r,s){
    const status=mask(s),key=r.id;
    const local={
      'mthMap-4':[1,'水塔下　「手放下来了。西门给豆苗留出一扇小窗，唱完一段，叶子在我肩头搔了半天痒。」'],
      'lkrPair-2':[1,'半片山　「黄纸、三道线。我光记着自己刮过的白漆，忘了给旁边那个也刮过一回。七号领走，门上那张纸往下一折，露了一道白。」'],
      'capSeat-5':[2,'阿卷的同桌　「十二号那一格空出来了。西门这头挂了把小扇给人借，检完票过来拿，记得留半张纸给它占个座。」'],
      'lkrBench-4':[2,'风来迟　「蓝的两道是我的，扇面上那半朵白花拼齐了。当年我从十二号领回来，剖开一个瓜，最甜的两块都叫师傅藏进碗底了。」'],
      'oacNoon-4':[3,'纸飞机　「七号、十二号都有着落。你看，我把自己的也展开了，七点半下面那个九，是我妈叫我回去的钟点。今天我可以再晚一会儿。」'],
      'lkrPress-3':[3,'白铜钩　「两张纸签翻下去，手里那片叶子早收回来了。西门的花开了，昨天还有个人拿着扇子过来问，能不能顺便给浇点水。」']
    }[key];
    if(!local||(status&local[0])!==local[0])return '';
    // 各柜单照记第一次领回。合影等两位都到场，以最后领到的那把为准。
    const door=local[0]===3?s.saved.at(-1):doors[local[0]-1];
    return '<aside class="lkrEcho">'+oldWindow(s)+'<div><b>'+Q.postDate(s.days[door])+' · 西门回来一张小照</b><p>'+esc(local[1])+'</p>'+
      a('lkrDesk','回西门看柜子')+'</div></aside>';
  }
  function block(r){
    if(r.id==='lkrDesk')return desk(read());
    const artInfo={
      lkrPair:['pair','两把收拢的折扇一样深的颜色，扇柄有白点，绿穗打结。'],
      lkrTags:['tags','左边是挂外套用的银杏叶，右边是失物柜纸签。两张都写十二。'],
      lkrTear:['tear','半片山的黄纸，红星和两座尖山，三道黄线。风来迟的蓝纸，白花和圆浪，两道蓝线。']
    }[r.id];
    if(artInfo)return '<figure class="lkrPic">'+cv(artInfo[0],320,128,artInfo[1])+'<figcaption>'+artInfo[1]+'</figcaption></figure>';
    if(!S.guest&&['mthMap-4','lkrPair-2','capSeat-5','lkrBench-4','oacNoon-4','lkrPress-3'].includes(r.id))return echo(r,read());
    return '';
  }

  const live=()=>!S.guest&&!S.hidden&&here().id==='lkrDesk'&&paper.querySelector('.lkrDesk');
  function message(text){
    const tip=paper.querySelector('.lkrNote');
    if(!tip)return;
    tip.textContent=text;
    const box=tip.getBoundingClientRect(),v=paper.getBoundingClientRect();
    if(box.top<v.top||box.bottom>v.bottom)notify(text);
  }
  function refreshDesk(s,focus,n='',text=''){
    S.tasks.lkr=s;refresh();
    const root=live();if(!root)return;
    const el=root.querySelector('[data-act="lkr'+focus+'"][data-val="'+n+'"]');
    if(el){
      el.focus({preventScroll:true});
      const v=paper.getBoundingClientRect(),r=el.getBoundingClientRect();
      if(r.top<v.top||r.bottom>v.bottom)el.scrollIntoView({block:'nearest',inline:'nearest'});
    }
    message(text||describe(s));
  }
  function shiftPaper(s,n){
    if(!s.laid||!live())return;
    const before=Math.abs(s.shift-places[s.owner]);
    s.shift=Math.max(-5,Math.min(5,n));S.tasks.lkr=s;
    const c=paper.querySelector('[data-lkr=desk]');
    counter(art(c,...size),s);c.setAttribute('aria-label',caption(s));
    const bar=paper.querySelector('[data-lkr-shift]');
    bar.value=String(s.shift);
    bar.setAttribute('aria-valuetext',s.shift===0?'居中':(s.shift<0?'向左':'向右')+Math.abs(s.shift)+'格');
    const delta=Math.abs(s.shift-places[s.owner])-before;
    const moving=s.owner===target(s)&&!seam(s);
    message(moving&&delta>0?'两半离得更远了。试试另一边。':
      moving&&delta<0?'两边靠近了，还差一点。':describe(s));
    persist();
  }
  function action(key,value){
    if(!key.startsWith('lkr'))return false;
    if(!live())return true;
    const k=key.slice(3),s=read(),n=Number(value);
    const halt=text=>{message(text);return true};
    const clear=()=>{s.open=false;s.laid=false;s.shift=0;s.line=0};
    const hasFan=target(s)>=0&&!already(s);
    if(k==='Again'&&s.issued.length===2){
      s.issued=[];s.owner=0;s.door=-1;clear();
      refreshDesk(s,'Door',7,'合上了六扇门。旧址的窗还留着，再走一遍，两位谁先来都行。');return true;
    }
    if(s.issued.length===2)return true;
    if(k==='Owner'&&(n===0||n===1)){
      if(s.issued.includes(doors[n]))return halt(owners[n]+'已经领回来了。另一张余纸还在桌上。');
      s.owner=n;
    }else if(k==='Door'&&hasDoor(n)){
      if(s.door!==n){s.door=n;clear()}
    }else if(k==='Spread'){
      if(!hasFan)return halt(describe(s));
      if(s.open)clear();else s.open=true;
    }else if(k==='Lay'){
      if(!s.open)return halt(hasFan?'扇子合着，补纸藏在扇褶里。先展开看。':describe(s));
      s.laid=!s.laid;s.shift=0;
    }else if(k==='Shift'&&(n===1||n===-1)){
      shiftPaper(s,s.shift+n);return true;
    }else if(k==='Count'&&s.open&&[1,2,3,4].includes(n)){
      s.line=n;
    }else if(k==='Issue'){
      if(!hasFan||!seam(s)||s.line!==threads[s.owner])return halt(describe(s,true));
      const old=s.owner;
      s.issued.push(s.door);
      if(!s.saved.includes(s.door)){s.saved.push(s.door);s.days[s.door]=Q.playerDay()}
      s.door=-1;clear();s.owner=1-old;
      if(s.issued.length===2)refreshDesk(s,'Again','','两把都领回来了。十二号那把上的白点也是半片山补过的，他那片十二号银杏只领回了外套。');
      else refreshDesk(s,'Owner',s.owner,owners[old]+'领回了'+doors[old]+'号这把，旧址亮起一扇窗。再帮'+owners[s.owner]+'找一找。');
      return true;
    }else return true;
    refreshDesk(s,k,value);
    return true;
  }
  for(const [name,bit,id,title] of [
    [Singer,1,'mthMap-4','西门挂外套的胳膊歇下来了'],[B,1,'lkrPair-2','白漆点的来历'],
    [H,2,'capSeat-5','小窗里多了一把公用扇子'],[C,2,'lkrBench-4','晚了一步拿西瓜的人'],
    [P,3,'oacNoon-4','钟点写在扇子背后'],[A,3,'lkrPress-3','两道白印都翻下来了']
  ])Q.echoPlace(name,t=>{
    const marks=stamps(t.lkr?.saved);
    return bit===3?marks.length===2:marks.includes(bit===1?7:12);
  },id,title);
  Q.modules.push({action,block,hydrate(el){
    const all=el.querySelectorAll('canvas[data-lkr]');
    if(!all.length)return;
    const s=read();
    for(const c of all){
      const id=c.dataset.lkr,g=art(c,c.width,c.height);
      if(id==='window')windowArt(g,mask(s));
      else if(id==='desk')counter(g,s);
      else if(id.startsWith('door')){
        const n=Number(id.slice(4));tile(g,n,s.issued.includes(n),n===s.door);
      }else still(g,id);
    }
    const bar=el.querySelector('[data-lkr-shift]');
    if(bar)bar.addEventListener('input',()=>{
      if(live()&&bar.isConnected)shiftPaper(read(),Number(bar.value));
    });
  }});
})();
