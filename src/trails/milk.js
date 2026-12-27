// 桥湾送奶站的旧车次，三户用箱门上的画记。只抄公开的物件联。
(() => {
  'use strict';
  const A='四点半',B='纸月牙',C='绒布圈',F='花纸绳',D='电波糖',E='向晚';
  function post(id,site,author,at,title,text,extra){
    Q.page(id,site,title,author,at,text,extra);
    return (name,date,body,links=[])=>Q.reply(id,name||author,date,body,links);
  }
  const add=(from,to,label)=>(Q.more[from]??=[]).push([to,label]);
  add('movTie-4','mlkErr','把手里那一小片蓝，怎么上了晚报？');
  add('movSteps-6','mlkRound','那把钥匙还挂着个瓶盖，跟送奶的去一趟');
  add('movHouse-3','mlkTips','茶叶盒里攒的纽扣，有人去问过电台');
  add('press','mlkPaper','早起送奶，有人举着空瓶子下楼追车');
  add('radio','mlkWake','收音机一开，楼下就有人送牛奶');
  add('room','mlkRound','推一趟旧奶车，收三只玻璃瓶');
  add('mlkPaper','mlkCopy','那期报纸过后，师傅的车上多了张纸');
  add('mlkWake','mlkRound','按听众改过的单子送一回');
  add('mlkPhoto','mlkStub','把画在箱门上的东西交回站里');
  add('mlkClick','mlkErr','旧钥匙怎么叫报上写岔了');
  add('mlkCopy','mlkRound','就拿这张试着送一趟');
  add('mlkRetire','mlkStub','退箱那天的三种存根');
  add('mlkStub','mlkRound','找哪两片能拼成一张');
  add('mlkTips','mlkErr','晚报网上那把钥匙');
  add('mlkErr','mlkRound','帮晚报理清两种箱子和一把钥匙');

  Q.people[A]={id:'mlkRide',ico:'ship',sig:'到桥顶先歇半分钟。',
    online:'早市收摊，第一觉醒了的时候',hobby:'给自行车捡一只不响的铃铛，绕小巷听哪家的早饭先下锅',
    friends:[B,C,D],avatars:['2010 车把上的蓝格布','2014 第一盏包子灯','2019 两截胶皮车把']};
  Q.people[B]={id:'mlkMoon',ico:'mail',sig:'这联撕给您，短的一截我留着。',
    online:'押瓶簿合起来，泡第二杯茶时',hobby:'拿旧票背面试图章，给每张月份牌剪一扇小窗',
    friends:[A,C,'九号窗'],avatars:['2010 缺口奶票','2016 褪色的三瓣印','2023 台历上的圆窗']};
  Q.people[C]={id:'mlkRing',ico:'star',sig:'碰一碰，听听里头松不松。',
    online:'喝过早茶，窗台边有光的时候',hobby:'照着街坊家的花样剪纸，把玻璃罐按高矮站一排',
    friends:[F,A,B],avatars:['2010 小梨剪纸','2012 垫碗的格子圈','2018 四眼白瓷扣']};
  Q.doorbell.mlkRide=['你踩得好轻。我一早推车从院子里过，最想借的就是这么一双鞋。车轮也能穿一双就好了。','它最响的是哪儿？','有一年我拿粉笔在路上做记号，回回响都在同一块砖上。走过去跺两脚，底下有只小蛤蟆回了我一声。','mlkWake-2','那天连车铃都让人冤枉了'];
  Q.doorbell.mlkMoon=['脚印收下，给你留个靠窗的座。今儿窗上粘了六张旧票，太阳一转，柜台上就有六个月亮。','大白天哪来的月亮？','从前票边都拿钳子咬一口。对着亮处看，整整齐齐的月牙，比我用剪刀剪的好。','mlkStub-2','来瞧瞧站里的那把钳子'];
  Q.doorbell.mlkRing=['你来了，借我看一眼鞋带头。剪梨叶子就缺那么一点尖儿，我照着鞋带剪出来比照着梨树剪还像。','梨树长在窗外吗？','是对面水果摊的招牌。风一吹，两片叶子在梨把儿上打得噼啪响，老板觉得吵，拆走了一片。','mlkPhoto-1','后来我给小梨留了几片叶子'];
  const firstIssue=post('mlkPaper','press',E,'2010-05-10 07:08','空瓶追了两条巷子，送奶车就在隔壁',
    '桥湾送奶站上周多收了十六只瓶。来还瓶的街坊中，有三位穿着拖鞋跑到站里。记者早晨推着车跟了一程，刚停到第二户，身后窗子里已经有人伸出一只手。', {
      board:'街坊来信',tags:'牛奶 送奶 送牛奶 订奶 鲜奶 酸奶 退瓶 押瓶 玻璃瓶 旧奶箱 送奶工 桥湾 奶站 订牛奶',
      detail:'桥湾站请订户将空瓶放回自家的小箱。送奶员先收再放，空瓶多了随车带回。来不及放的，可等第二天。停一天也收昨天的瓶。白帆、红风车、黄梨是今春几户人家剪来贴在箱门上的图样。'});
  firstIssue(A,'2010-05-10 07:22','那只手给了我三个包子。记者拿一个，剩下两个我架在车铃上，回站一路没响。');
  firstIssue('石头汤','2010-05-10 08:03','请教一下，您说的十六只里，有没有两只一大一小，瓶颈各系了一根蓝毛线？');
  firstIssue(B,'2010-05-10 08:27','小的是罐头瓶。大那只我记上了，线拆下来放在一块儿，您来拿小的就行。');
  firstIssue('石头汤','2010-05-10 08:32','完了，家里还剩一只塞半根葱的，我总算知道它是干什么的了。');
  firstIssue(C,'2010-05-10 09:11','哪位有牛皮纸匀我一张？门上那只梨我剪了两回，雨一打，连个梨核都不见。');
  firstIssue(A,'2010-05-10 09:18','包子袋里有张干净的。明早给你夹过去，先别拿那么大张，隔壁还想叠只船。');
  firstIssue('','2010-05-11 06:36','补问清楚了，十六只里有以前欠的。站里收玻璃奶瓶，罐头瓶留在自己家。');

  const ride=post('mlkRide','home',A,'2010-05-10 12:14','头一回赶在包子前面过桥',
    '第一天接桥湾这一路。起得比闹钟早，等过桥手上一抖，铃铛偏又响了。包子铺老板探出头，冲我比四根指头。我以为他叫我拿四个，原来是还有四分钟才好。',{
      skin:'sea',tags:'送奶员 送奶车 早市 包子 自行车 蓝格布',links:[['mlkPaper-1','后来车把上真有两个']]});
  ride(C,'2010-05-10 13:12','你车把上那条蓝格布呢？我从窗户里一眼就能认出来，今天光看见两只大白手套。');
  ride('','2010-05-10 13:26','昨晚洗了，还在晾。明早给你看个干净的，我打了两个结，刹车也不往下跑。');
  ride(B,'2011-07-16 11:26','师傅来站里要个铃铛，说你那只不响，还说这毛病是跟你一起过来的。');
  ride('','2012-03-07 13:54','换辆车，响得楼上气窗抖。转了半天，转到手指够不着的一边去。');
  ride('','2014-12-11 11:02','包子铺新挂了红灯泡。天黑得跟半夜一样，顺着那一点红骑过去，老板说你今天怎么走这么直。');
  ride('','2019-04-29 14:33','徒弟接了桥湾线。我把旧车那两截胶皮把套掰了半天，人家说不用，他的车把两头是方的。');
  ride('','2023-08-17 10:02','今天换我坐在桥头收车。徒弟的徒弟问过桥要不要下车推，我朝包子铺比了四根指头。');

  const moon=post('mlkMoon','home',B,'2010-05-11 12:46','坐到柜台里面，手边多出一个月亮',
    '小时候来退瓶，眼巴巴等那把钳子咬一口，好捡桌上的小纸片。现在轮到我，一天扫三回，袖口里还藏着两个。',{
      skin:'star',tags:'奶站 奶票 押瓶簿 退奶瓶 领票 月牙 钳子',links:[['mlkPaper-3','柜台上还收了个高个子']]});
  moon('九号窗','2010-05-11 13:12','哪天钳子借我一下。我想给借用单上也开个口，省得总有人把抵押那头还我。');
  moon('','2010-05-11 13:49','你那本纸厚，先寄一张废的给我试咬。上回咬两张，我的月亮差点合成一个太阳。');
  moon(A,'2011-07-16 11:45','今天还车那联票钉歪了。揭上面两张，底下有我签的字。');
  moon('','2012-03-08 11:34','柜台往窗前挪，窗外的小孩看得太清楚。我给票盖章，他在外头跟着拍一下玻璃。');
  moon('','2016-06-18 19:19','退箱最后一天。三瓣的小印垫了三次纸，打出来还是缺一片。我把印泥盘也一起收起来了。');
  moon(C,'2018-12-08 10:53','你原来坐那个地方开了一扇圆窗，看出去倒像一个整月亮。柜台还是那张吗？');
  moon('','2023-08-17 11:41','柜台搬走了。今年替站里送台历，有人挑开中间那扇圆窗，问我第几页能看见当年的柜台。');

  const ring=post('mlkRing','home',C,'2010-05-12 08:13','拿包子袋剪个小梨，少了半口',
    '大面那半张还好，袋口叫人急急忙忙扯了个角。画大了，照线剪完想了想，干脆跟来订奶的说，这是只早上叫人尝过的梨。',{
      skin:'lemon',tags:'牛皮纸 梨 纸样 剪纸 牛奶箱 水果摊',links:[['mlkPaper-6','袋子是这么来的']]});
  ring(F,'2010-05-12 08:42','旁边那只风车能转么？我昨晚拿手指头拨了一下，差点把小钉子也拨出来。');
  ring('','2010-05-12 09:18','风车粘死了。要转的下回来拿，我还得找根没毛刺的小竹竿。');
  ring('','2011-07-15 17:59','纸样换成油漆，雨大点也行。画梨的时候把左边那一口也补上了，有位小客人说我赖皮。');
  ring('','2012-01-18 15:26','过年换桌布，旧的剪成一条一条，卷个圈缝住，拿来给糖水碗垫底。小孩抠下来往胳膊上一套，正好。');
  ring('','2016-06-18 20:56','洗了一下午旧铁皮。干了才看见里面有个掌纹，像我自己几年前抓着等油漆干那会儿留下来的。');
  ring('','2018-12-08 11:17','稀罕物，来了颗白瓷扣，四个眼大小不一。穿两根线给它挂在窗上，风一吹，叮一下。');
  ring(F,'2023-08-17 12:48','楼道窗上那颗白的我妈刚才还在念叨。柜子擦了一遍，她还想再上去擦一遍。');

  const wake=post('mlkWake','radio',D,'2010-05-13 19:35','明早谁比开场曲还早，留个脚步声',
    '今天剪明天早上的带子，耳机里混进两声叮当。关了机还有。楼下推车的师傅停在窗边，往车上架第二排玻璃瓶。早起的听众，有什么声音一听就知道该起来了？',{
      board:'明早六点见',tags:'早安 早班 电台 送奶 奶瓶 铃声 叮当 早间节目 早晨 停奶 双份',
      detail:'五月十四日早班征集。只听一声就知道是你们家楼底下的最好，写到留言板也行。明早六点开机，我先放一遍瓶子碰在一块儿的声音。'});
  wake('白菜帮','2010-05-13 19:48','我这边是楼上卷竹帘。刷，从头顶一路响过去，慢一天我也跟着慢一天。');
  wake(A,'2010-05-13 20:13','您听见那两响，多半是瓶子。我车把上那只铃铛上午让师傅给我抹了点油，眼下连嗓子都张不开。');
  wake('白帆晒被','2010-05-13 20:24','哎，等一等，桥湾那一路是不是你？明早我们去走亲戚，停一趟，瓶子已经放回去了。站里刚才还占线。');
  wake(B,'2010-05-13 20:33','找着了，写白帆的那户，空一只，停明早，后天照常。白天来过电话的那家，风车一户两瓶鲜的改一瓶酸的，我也记上了。');
  wake('','2010-05-13 20:41','「两瓶鲜的改一瓶酸的」念快了像要少送一瓶奶。我明早该怎么念？');
  wake(B,'2010-05-13 20:47','总数还是两瓶！一鲜一酸，明早对半开。别等您念，师傅五点就走完了。');
  wake(A,'2010-05-14 05:17','推到桥心就听见闹钟了。哪家拿搪瓷脸盆盖上去一个，盆越响，人睡得越香。');
  wake('蚊香卷','2010-05-14 06:02','我听见的是楼底下修车的。拎一桶扳手放门口，锤子摆在窗台上，哐啷，嗒。今早没有嗒，我多睡了半个钟头。');
  wake('','2010-05-14 06:38','刚播完倒叫你提醒了。有位听众打电话来，说修车师傅一大早来他家借锤子。');
  wake('蚊香卷','2010-05-14 10:24','找到了，放自己车篓里了。我去打气，看他往窗台上一放，哦，该起床了。');

  const copy=post('mlkCopy','room',B,'2010-05-14 11:34','桥湾站五月十四日交车簿 · 一次改两处',
    '给礼拜六来替班的看一下。订户另有一本，贴出来这张只剩箱门上的画。最右头那格是收回几个瓶，别照着它放新的。',{
      board:'同行问答',tags:'交车簿 送奶工 退奶瓶 配送 牛奶 鲜奶 酸奶 押金 空瓶 送奶单 白帆 风车 黄梨',
      detail:'五月十四日　蓝盖鲜奶，红盖酸奶。原单白帆鲜一，风车鲜二，黄梨鲜一。\n昨晚改的两笔挤在最边上，白帆停，风车对半。黄梨照旧。\n交车时右格依次收一、收二、没收到。明日的事另开一张。',links:[['mlkWake-6','昨晚说的「对半」'],['mlkPaper','本周的还瓶办法']]});
  copy(A,'2010-05-14 11:49','黄梨家那个小孩举着瓶子追我到街口。我说你拿反了，他低头一看，蓝盖子还在上面。');
  copy(C,'2010-05-14 12:02','后来呢？我们屋里今天早上凭空多了一只塞着小风车的玻璃瓶。');
  copy('','2010-05-14 12:13','黄梨家的空瓶明天再算。先替我问小风车底下有没有一圈用红纸糊的边。');
  copy(C,'2010-05-14 12:36','有。小孩说箱门上画了风车的就能喝酸奶，他也要有个风车。');
  copy(A,'2010-05-14 13:01','差点叫他得逞。明早我给他折一架纸飞机。他要飞走可不怪我。');
  copy('','2010-05-15 11:47','收到昨天那只了。今早另外数，不许拿十五号的数去补十四号的账。');

  const photo=post('mlkPhoto','pic',C,'2011-07-15 18:32','等油漆干的工夫，拍下三只小箱子',
    '白帆还是那只白帆，红风车没敢给它添叶子。石头边上那只黄梨，今天叫我补好了一口。拍照时把三只箱子凑成一排，送奶的可得走好几步。',{
      tags:'牛奶箱 送奶箱 奶箱 铁皮箱 铰链 挂钩 风车 红风车 手绘 油漆 箱锁',
      detail:'桥湾旧式小箱，窄口两瓶。箱门上沿一根短铁钩，提起来一掀就开。圆眼在檐下，原来拴着改奶的小夹子。去年拿牛皮纸剪的三样，照原大小描了一遍。',links:[['mlkRing','梨叫谁先咬了一口'],['mlkCopy','那时候也按这三幅画送']]});
  photo('','2011-07-15 18:41','问叶子的，梨留了一片，梗往右。另一片画到我自己鞋尖上了。');
  photo('半层台','2011-07-15 18:55','我远看还以为下面多一排小邮筒，信塞进上头那个圆眼去？');
  photo(A,'2011-07-15 19:11','那得写在米粒上。送奶时我先拿小指头挑钩，大拇指往上顶，另一只手提空瓶。');
  photo(F,'2011-07-15 20:19','还是喜欢原来那一口。三只箱子都能关严了？昨天妈还拿夹头发的小卡子别着一扇。');
  photo('','2011-07-15 20:27','都能关，夹子搁窗台外面了。谁来把我鞋上那片叶子也夹走。');
  photo(B,'2011-07-16 09:15','站里还存着三把这年头的小钩。有人惦记配钥匙，拿指头往那圆眼里比，看着都疼。');
  photo(A,'2011-07-16 11:08','我带过去。箱门正面以后别再写姓了，拿一把刷子，画只鸟画条鱼都行。');

  const click=post('mlkClick','radio',D,'2012-10-09 21:04','谁拿瓶盖串了一串钥匙来猜响',
    '上星期寄来的声音，先是哗啦，再是“嘣”。我押了汽水瓶，值班的押了拉铁门。今晚拆了答案袋，里头一只蓝盖子，边沿折回来压扁了，正中间还带个小洞。',{
      board:'窗边猜响',tags:'猜声音 铝盖 牛奶瓶盖 蓝瓶盖 钥匙 柜门 木柜 老家具',
      detail:'寄件人准播声音、盖子和小纸条，不报楼名。录的时候，家里那件东西用过二十几年了，右边的铜环已经换过一次。'});
  click(A,'2012-10-09 21:16','这个蓝，像站里送鲜奶用的那一种。往盖子上按根大拇指，边上会起一圈小褶。');
  click('老贺','2012-10-09 21:20','这要还猜不中，先问答对能不能奖一瓶。');
  click(B,'2012-10-09 21:36','站里刚改纸盖。旧的薄，扣在桌上抹两把就成一张小饼。那声嘣是怎么出来的？');
  click('','2012-10-09 21:47','寄件人说，开得太使劲，抽屉一滑到底，里面的竹尺弹起来了。钥匙上那只瓶盖用细线系着。');
  click(C,'2012-10-09 22:01','白天给人换了只铜环，是一只拉出来能搁尺子的老木柜。那家连问两回，拉到哪儿能响。');
  click('','2012-10-09 22:19','奖老贺一把竹尺。纸条背面还写了一行，说原来连存奶票的小铁盒一块儿锁，抽屉一歪，索性常年敞着。');
  click('老贺','2012-10-10 09:32','领到了。拿它量了量，我搁相册的抽屉比尺子长一寸。试了几回，只听见一地照片哗啦啦。');

  const retire=post('mlkRetire','press',E,'2016-06-13 07:18','送奶点换新箱，铁皮小门能不能留一扇',
    '桥湾站周六收最后一批旧箱。几位读者来信，家里小孩小时候画的图还在门上，能不能先把门拆下来？站里回话，旧箱可以整只领回。',{
      board:'小事有人管',tags:'送奶 旧奶箱 退押金 退瓶 退箱 领回 小铁箱 换新箱 铁皮门 街坊新闻',
      detail:'空瓶按原押瓶簿结清。旧箱下墙，交到站里盖印，想留的另填一张领用联，铅笔写清打算拿来做什么。留下来的箱子以后不再投奶。门上有画，存根照着画，不留订户的住址。',links:[['mlkPhoto','那回晾在地上的三幅画']]});
  retire('石头汤','2016-06-13 08:16','查过了，我家似乎还欠两只，个头差不多，拧得上盖子的收吗？');
  retire(B,'2016-06-13 08:47','六年了，您还拿那个罐头瓶试我？把蓝毛线也一块儿带来，叫它们见见。',[['mlkPaper-3','那年的两只瓶子']]);
  retire(A,'2016-06-13 09:14','补一句，旧箱我来拆，收好剩下的那两只小夹子，夹下个月的送奶条正好。');
  retire(C,'2016-06-14 14:53','我那屋的小玻璃瓶能装两排。一只装一色，谁家衬衣上少个什么，开盖就能找。');
  retire('','2016-06-14 15:21','这个办法好。周六来站里让我们看一眼，读者还提了两样，一个收旧报，一个搁浇花的小铲子。');
  retire(F,'2016-06-17 18:56','我妈下班过了五点，一定要她去签吗？前几年攒着的票也都翻出来了，几张看不清字。');
  retire(B,'2016-06-17 19:14','旧票留着看，押瓶簿带来。她过来我等她，挑回去的是哪只要当面点齐。');

  const stub=post('mlkStub','room',B,'2016-06-18 19:32','退瓶结清，收上来三张剪开的领用联',
    '收完摊才发现，三张长票左半都在我的夹子里，拿回家那半张各人自己留着。以后有哪家想合起来看，我还认得落剪的地方。',{
      board:'桥湾寄存',tags:'领用联 奶箱 取箱单 退瓶 收瓶 退奶瓶 奶票 半张票 退箱存根 旧物利用 押瓶簿',
      detail:'骑缝有三样印，月牙、三瓣花、燕子。左头画箱上的图，右头写领回的人和新用场。一张有两个剪口，先深后浅，一张先浅后深，另有一张只咬一口。右头的名字留给原主自己说。',links:[['mlkRetire','周一登出来的办法'],['mlkCopy','同一条线上的三个记号']]});
  stub(A,'2016-06-18 19:38','接下来三天都不用爬梯子了。我到家脱了鞋才发现右边膝盖上还有个风车印儿。');
  stub('','2016-06-18 19:45','小月牙拿旧票钳咬的，今天最后一口差点把我衬衫袖子一起咬了。');
  stub(C,'2016-06-18 20:11','三瓣花有一片淡得看不见。我描不描一遍？');
  stub('','2016-06-18 20:16','就这么留着。少一瓣也不怕，剪口也能合上。千万别拿钳子给两边再添个口。');
  stub(F,'2016-06-18 20:47','旧箱不再收瓶子，箱子倒干净了。妈给它铺层白纸，小东西掉进去比原先响了好几倍。');
  stub('九号窗','2016-06-19 07:53','我来要个搁铲子的。下了半夜雨，我的移苗铲又跟着花盆一块儿沉进泥里去了。');
  stub(A,'2016-06-19 08:27','那只昨天就叫人抱走了。替你问了站里，还剩个方方正正的小木匣，拿两只空手过来就成。');
  stub('九号窗','2016-06-19 11:53','匣子可大。回来的路上买了俩甜瓜，塞得严严实实，想起铲子还没地方去。');
  stub('','2016-06-19 12:22','铲子先搁窗台上晾着嘛，今天先吃瓜，空出地方再说。');

  const tips=post('mlkTips','radio',D,'2019-04-28 21:14','穿了十来年的衣裳，缺一颗扣子到哪儿配',
    '今晚最后一封来信，封口贴了一排圆纸片，揭开一颗一个字。里面问，早上戴着眼镜去取奶的地方，怎么有一天能拿到扣子？谁家也有这样一只会变的盒子？',{
      board:'晚间投递',tags:'旧物 纽扣 钮扣 旧衣服 配扣子 小铁盒 送奶箱 楼道 失物',
      detail:'来信附一张图，门扣是一根小钩。屋檐下面钉了块白布，一排玻璃罐碰在一块儿。来信人说，远远看去，跟当初等喝牛奶的光景也差不多。',links:[['mlkRetire-4','三年前就有人提过这主意']]});
  tips(C,'2019-04-28 21:21','我往那块布上添过两个字。颜色相同的不一定一样大，拿上衣裳来，比一比。');
  tips('线疙瘩','2019-04-28 21:32','来来去去我数了三遍，你那是几个字？');
  tips(C,'2019-04-28 21:37','「带衣」。这回数得过来了吧。');
  tips(A,'2019-04-28 22:01','你们那一排小罐子晃起来，跟奶车压过桥缝差不多。有阵子我徒弟每次从底下过，都得停下来数一遍空瓶。');
  tips('','2019-04-28 22:14','听众请你们明天开罐时留心，一颗方扣子，白底，两眼隔得特别远。衣裳还在送来的路上。');
  tips(C,'2019-04-30 10:14','方的没了，送过来的那件衣裳袖口里倒缝了一颗。十来年它自己带着，怪沉得住气。');
  tips('','2023-08-17 12:58','搬家的老听众来信，还有一茶叶盒，问我们要不要。罐子还挂在原来的地方吗？',[['movHouse-3','中午那对茶叶盒']]);
  tips(C,'2023-08-17 13:17','在。我今早擦了擦，盒底的白纸都黄了。茶叶盒先拿去，老太太到新家就会想起来自己也要换扣子。');

  const err=post('mlkErr','press',E,'2023-08-17 13:26','读者挑错 · 奶箱钥匙怎么缠到了行李箱上',
    '上午晚报网《赶早》贴出桥湾照片展，一条图说写的是「旧奶箱钥匙」。蓝瓶盖还系在上头，旁边一截拆下来的纸绳。刚才有人送来一张行李箱的照片，说我们把箱子认错了。',{
      board:'晚报校对',tags:'乙三 把手 老钥匙 钥匙去哪儿了 皮箱钥匙 行李箱钥匙 奶箱钥匙 钥匙开哪儿 退瓶 奶站 牛奶箱 报纸更正 旧柜子 上抽屉',
      detail:'展板只展钥匙和两头忙拆下来的旧纸绳。照片里那一只蓝盖压扁了，没拍到锁。站里说退箱时剪过一张领用联。等两边都找到了，再问问原主愿不愿意给我们抄几行。别把楼号和住户本名印出来。',links:[['movTie-4','二〇一四年，送箱那晚'],['movSteps-6','今天早上还有人问'],['mlkClick','一声嘣，奖出去一把竹尺']]});
  err('帆布扣','2023-08-17 13:34','照片我拿的。我只说早些年那把缠在皮箱把手里，怎么到了报上成了钥匙开皮箱？');
  err('','2023-08-17 13:38','还没改，头一条仍写着奶箱。你们动手拆那截绳的时候，看见哪样东西了？');
  err('半层台','2023-08-17 13:43','先看见蓝的。昨晚我爹一边给绳子打湿一边骂我手重，等到天亮才把剩下几圈一点点捻下来。十三年试借时，戳手的就是它。',[['movRule-3','师傅摸到了一块硬的']]);
  err(A,'2023-08-17 13:54','我修过那么多回，桥湾站那批箱子只挂一根铁钩，圆眼在檐下，拴夹子的。',[['mlkPhoto-3','当年拿哪根指头挑开门']]);
  err(F,'2023-08-17 14:06','早上拿到钥匙试过一回。上头那格抽出来，一截竹尺蹦起来，吓我一跳。妈说对了柜子，记反了上下。',[['movSteps-7','刚试完就回了话']]);
  err('勺柄朝上','2023-08-17 14:19','北门灶间的也别算进来。我手上那把，十八年八月才接过来，挂勺子用的。',[['movTags-3','那一把还挂着好几把勺子']]);
  err(B,'2023-08-17 14:32','那张一鲜一酸的抄件已经翻出来了。今天的展板从这里开始，后面留一块地方给领回旧箱的那家。',[['mlkCopy','押瓶簿上记的三户']]);
  err(F,'2023-08-17 14:51','当年给电台寄东西的就是我妈。钥匙响过那一回她就随手搁在柜子顶上。我给箱子绕绳从上头摸了一把，细线和纸绳子一块儿下来了。',[['mlkClick-4','那根线下头的东西']]);

  const run=post('mlkRound','room',B,'2023-08-17 15:21','桥湾送奶车 · 停送那户也要收空瓶吗',
    '照五月十四日那一趟来。车上三瓶奶，蓝盖鲜的，红盖酸的。空瓶子拿出来，新的一瓶瓶放进去。算清这一车，翻到双份那家，把当年收回的小半张纸替我接上。',{
      board:'街坊旧物展',tags:'送牛奶 送奶 订奶 送奶车 送奶游戏 送牛奶游戏 收奶瓶 退瓶 送奶站 奶箱 牛奶箱 鲜奶 奶瓶 送乃 牛乃 送牛乃 玻璃瓶 订牛奶 押瓶 空瓶子 旧钥匙 奶箱钥匙 乙三把手',
      detail:'桥湾站老车　2010 年 5 月 14 日\n白帆停一日，昨天那只空的要收。风车照旧两瓶，改成一鲜一酸。黄梨一瓶鲜的，空瓶明天再拿。\n送完按「交车」。哪里放错了，拿瓶的手也能拿回去。车上和箱里对得上，就给你找那张退箱联。',links:[['mlkWake-6','电台那天确认的改法'],['mlkCopy','司机的交车簿'],['mlkStub','票边是怎么剪的'],['mlkErr','等着改图说的晚报'],['movSteps-6','帆布扣今天早上问的那句话']]});
  run(A,'2023-08-17 15:27','起点在桥头，先送哪一家都行。有人惦记昨天的瓶，别等到明天再收，那时候的数另算。');
  run(C,'2023-08-17 15:39','箱子上的风车我亲手画的。看见叶子别按，扭不动。上头那个小钩子倒是抬一抬就开。');
  run('','2023-08-17 15:46','纸边丢在抽屉里压了七年，颜色差了些。看哪里缺一口，跟哪一小块凸出来的地方能接上。');
  run(F,'2023-08-17 15:57','妈叫我把右边那联也带来了。她写「领回」时铅笔尖断了，左下角留下一小块灰。');
  run(E,'2023-08-17 16:15','图说给我留两行。一行说哪把钥匙，一行写后来旧箱子里装的什么。要是剩一两个字，我试试看能不能添上那个钩。');
  run(A,'2023-08-17 16:23','我把车掉了个头，等这趟跑完了想再试的，接着从桥头来。今天包子管够。');

  const ink='#242442',plum='#523855',berry='#943755',rose='#d64555',pink='#ff9386',
    sky='#85cbd8',blue='#4079b6',deep='#2a4074',mist='#c9eeed',white='#fffced',lemon='#fff4a7',
    tan='#e3ad69',gold='#ffcd54',rust='#b8653e',wood='#744439',pine='#205451',jade='#25836c',
    mint='#80d4ad',leaf='#b6cd4a',paperTint='#f8dca1';
  function emblem(g,i,x,y){
    const {box:b,line:l,poly:p,dot:d}=g;
    if(i===0){
      b(x-1,y-11,2,20,ink);p(ink,[x-1,y-11,x-11,y+5,x-1,y+5]);p(white,[x-2,y-8,x-9,y+4,x-2,y+4]);
      p(ink,[x+1,y-9,x+1,y+5,x+10,y+5]);p(mist,[x+2,y-6,x+2,y+4,x+8,y+4]);
      p(plum,[x-12,y+6,x+12,y+6,x+8,y+11,x-8,y+11]);b(x-9,y+7,18,1,pink);
    }else if(i===1){
      for(let j=0;j<4;j++){
        const f=[1,0,-1,0][j],h=[0,1,0,-1][j],turn=(u,v)=>[x+f*u-h*v,y+f*v+h*u];
        p(berry,[x,y,...turn(1,-10),...turn(10,-10),...turn(10,-7)]);
        p(rose,[x,y,...turn(2,-9),...turn(9,-9),...turn(9,-7)]);
        p(pink,[x,y,...turn(1,-9),...turn(5,-5)]);
      }
      d(x,y,2,2,wood);d(x,y,1,1,gold);
    }else{
      d(x,y+4,8,7,wood);d(x,y-2,5,6,wood);d(x,y+4,7,6,gold);d(x,y-2,4,5,gold);
      l(x,y-6,x+3,y-11,wood,2);p(pine,[x+1,y-8,x-6,y-12,x-9,y-10,x-5,y-7]);b(x-5,y,2,5,lemon);
      b(x-3,y+6,1,1,rust);b(x+4,y+3,1,1,rust);
    }
  }
  function buttonDisk({dot:d,line:l},x,y,r,i){
    const color=[white,gold,sky][i],edge=[blue,rust,deep][i];
    d(x+1,y+1,r,r,ink);d(x,y,r,r,edge);d(x,y,r-1,r-1,color);d(x,y,r-3,r-3,edge);d(x,y,r-4,r-4,color);
    for(const u of [-2,2])for(const v of [-2,2])d(x+u,y+v,1,1,ink);
    l(x-2,y-2,x+2,y+2,rose);l(x-2,y+2,x+2,y-2,rose);
  }
  function flower({dot:d,line:l},x,y,r,col=rose){
    for(const [u,v] of [[-r,r],[r,r],[0,-r]]){
      d(x+u,y+v,r,r,col);d(x+u,y+v,r-2,r-2,pink);
    }
    d(x,y,2,2,berry);l(x,y+2,x,y+r+2,berry);
  }
  const minis=[
    ({box:b,line:l})=>{
      b(1,6,28,5,ink);b(2,6,9,3,pine);b(23,7,6,2,sky);
      b(9,4,15,24,deep);b(10,5,13,22,blue);
      for(let i=1;i<14;i+=5)b(10+i,5,1,22,mist);
      for(let i=6;i<27;i+=5)l(10,i,22,i,sky,2);
      b(13,12,8,3,deep);
    },
    ({box:b,dot:d,line:l})=>{
      b(15,0,2,8,ink);b(11,5,10,3,wood);d(16,15,12,9,berry);d(16,15,11,8,rose);
      d(16,15,7,8,pink);d(16,15,4,8,gold);l(15,9,15,20,lemon,2);b(11,23,10,3,ink);
      for(let i=13;i<21;i+=3)b(i,26,1,5,rose);
    },
    ({box:b,line:l})=>{
      for(const [y,c] of [[5,pine],[17,berry]]){
        b(3,y,26,10,ink);b(5,y+1,23,7,c);b(6,y+1,20,2,tan);
        for(let i=7;i<27;i+=4)l(i,y+7,i+2,y+2,ink);b(3,y+1,2,8,plum);
      }
    },
    ({box:b,dot:d})=>{
      b(4,4,24,24,wood);b(5,5,22,22,white);b(7,7,18,2,berry);b(7,13,8,10,gold);
      for(let i=12;i<25;i+=4)b(17,i,6,1,blue);d(5,18,3,4,ink);d(3,18,3,4,deep);
    },
    g=>{g.box(3,4,26,24,paperTint);g.box(6,6,20,20,white);flower(g,16,15,5,berry);g.line(9,21,18,15,paperTint,2)},
    ({box:b,dot:d})=>{
      b(3,3,26,26,ink);b(4,5,24,22,lemon);b(5,5,22,4,rose);b(8,2,2,5,berry);b(22,2,2,5,berry);
      d(16,18,8,8,pine);d(16,18,7,7,sky);d(19,16,3,3,white);b(10,20,13,2,jade);
    },
    g=>emblem(g,2,15,16),
    ({dot:d,box:b})=>{
      d(16,17,14,11,plum);d(16,16,13,10,rose);
      for(let j=4;j<29;j+=4)b(j,14-Math.min(j,32-j)/2,2,Math.min(j,32-j)+1,white);
      d(16,16,9,6,berry);d(16,15,8,5,tan);d(16,16,7,4,deep);
    },
    g=>buttonDisk(g,15,15,12,0)
  ];
  [A,B,C].forEach((name,i)=>Q.people[name].avatars.forEach((v,j)=>Q.portrait(v.slice(5),minis[i*3+j])));

  function bottle(g,x,y,k){
    const {box:b,line:l,poly:p}=g;
    const shape=a=>[x-4+a,y+2,x+4-a,y+2,x+4-a,y+7,x+8-a,y+12,
      x+8-a,y+27-a,x+6-a,y+29-a,x-6+a,y+29-a,x-8+a,y+27-a,x-8+a,y+12,x-4+a,y+7];
    const glass=k?white:sky,cap=k===1?blue:rose;
    p(ink,shape(0));p(k?mist:blue,shape(1));p(glass,shape(2));
    b(x-5,y+12,2,13,white);b(x-3,y+5,1,4,white);b(x-4,y+26,9,1,k?tan:mist);
    if(k){
      b(x-6,y+14,13,9,cap);b(x-5,y+15,11,7,k===1?mist:lemon);b(x-3,y+18,7,1,cap);b(x-1,y+16,3,5,cap);
      b(x-6,y,13,4,ink);b(x-5,y+1,11,3,cap);b(x-4,y+1,5,1,k===1?sky:pink);
    }else{
      b(x-6,y,13,4,deep);b(x-5,y+1,11,2,mist);b(x-4,y+1,9,1,ink);
      l(x-3,y+20,x+4,y+15,mist,2);l(x+1,y+23,x+5,y+20,mist);
    }
  }
  function house(g,i,stock,closed=false){
    const {box:b,line:l,dot:d,poly:p}=g;
    const colors=[[deep,blue,sky],[berry,rose,pink],[pine,jade,mint]][i];
    const [edge,paint,hi]=colors;
    b(0,0,96,100,i===1?tan:paperTint);
    for(let y=0;y<100;y+=12){
      b(0,y,96,1,rust);b(0,y+1,96,1,lemon);
      for(let j=0;j<4;j++)b(4+j*34+(y%24?15:0),y+1,1,11,rust);
    }
    b(13,17,77,81,wood);b(10,14,76,81,ink);b(12,15,72,78,edge);b(14,17,67,75,paint);
    b(15,18,65,2,hi);b(15,25,2,65,hi);b(19,22,59,65,ink);b(21,24,55,61,edge);
    b(22,27,53,56,plum);b(23,28,51,55,closed?paint:deep);
    if(closed){
      b(21,25,55,58,paint);b(22,26,53,2,hi);b(22,26,2,56,hi);b(27,63,42,4,edge);
      for(let x=29;x<69;x+=9)b(x,72,4,5,edge);
      d(48,45,17,16,edge);d(48,44,16,15,i===0?sky:white);emblem(g,i,48,44);
    }else{
      b(23,28,51,5,ink);b(23,33,4,49,ink);b(26,77,47,7,edge);b(27,78,46,2,hi);
      stock.forEach((k,n)=>bottle(g,stock.length===1?48:36+n*24,48,k));
      b(19,79,59,6,ink);b(20,80,57,3,hi);
      b(19,12,59,32,ink);b(20,13,56,29,paint);b(20,14,56,2,hi);
      d(48,28,14,14,edge);d(48,27,13,13,i===0?sky:white);emblem(g,i,48,27);
    }
    b(7,10,82,6,ink);b(8,10,80,4,paint);p(ink,[7,11,16,4,80,4,88,11]);
    p(hi,[9,10,16,5,79,5,86,10]);b(13,8,70,2,paint);
    b(45,11,6,6,ink);b(46,12,4,4,lemon);b(47,13,2,2,plum);
    const x=closed?45:24;
    l(x,17,x,23,ink,2);b(x,22,6,3,ink);b(x+4,20,2,3,ink);l(x+1,17,x+1,22,lemon);
    for(const j of [14,79]){d(j,88,2,2,ink);b(j,87,1,2,white)}
  }
  function dawn(g,delivered,load){
    const {box:b,line:l,dot:d,poly:p,grad,wire}=g;
    grad(0,76,'#504287','#ae70ae','#fa9e95','#ffe18e');
    d(222,40,17,17,lemon);d(222,40,15,15,white);
    for(let j=0;j<30;j++){const x=j*11-7,y=30+(j*19+j*j*7)%24;b(x,y,12,38,plum);b(x-1,y,14,2,ink);
      for(let n=0;n<3;n++)for(let i=0;i<2;i++)b(x+2+i*5,y+5+n*6,2,3,(j+n+i)%4===0?gold:deep)}
    b(0,60,312,14,deep);b(0,66,312,2,berry);b(0,69,312,4,plum);b(0,72,312,12,ink);
    for(const x of [16,172,299]){b(x,2,3,60,ink);b(x-6,6,15,2,ink);b(x-4,4,2,2,ink);b(x+4,4,2,2,ink)}
    for(const [a,z] of [[16,172],[172,299]]){wire(a-3,5,z-3,5,31,ink);wire(a+4,6,z+4,6,22,ink)}
    for(let j=0;j<16;j++)b(j*21,51,2,12,ink);
    b(0,50,312,2,ink);b(0,49,312,1,pink);
    for(let k=0;k<28;k++)b(k*67%312,75+k*3%8,5+(k%6),1,plum);
    // 后架放没送出的奶，车把前的布兜收空瓶。交车后把空瓶也归到架上。
    const [empty,fresh,sour]=load.split('').map(Number);
    const x=delivered?185:42+23*(empty+3-fresh-sour);
    for(const u of [x,x+57]){
      d(u,57,17,17,ink);d(u,57,14,14,sky);d(u,57,13,13,deep);
      for(let n=0;n<10;n++){const angle=n*Math.PI/5;l(u,57,u+12*Math.cos(angle),57+12*Math.sin(angle),sky)}
      d(u,57,3,3,ink);d(u,57,1,1,tan);
    }
    for(const [u,v,z,w] of [[0,57,15,30],[15,30,24,57],[0,57,24,57],[24,57,45,31],[15,32,45,32],[45,31,57,57],[45,31,43,16]]){
      l(x+u,v,x+z,w,ink,4);l(x+u+1,v+1,x+z+1,w+1,rose,2);
    }
    b(x+36,15,16,4,ink);b(x+41,15,8,2,mist);b(x+7,26,16,5,ink);b(x+9,27,13,2,tan);
    d(x+25,58,5,5,ink);d(x+25,58,3,3,gold);l(x+25,58,x+30,65,white);b(x+29,64,7,3,ink);
    b(x-26,33,38,4,ink);l(x-19,36,x,57,ink,2);b(x-23,14,31,20,ink);b(x-22,15,29,17,wood);
    const caps=delivered?[mist,mist,mist]:[fresh?blue:null,sour?rose:null,fresh===2?blue:null];
    caps.forEach((cap,k)=>{
      if(!cap)return;
      const u=x-19+k*10;
      b(u,9,5,8,delivered?sky:white);b(u-1,8,7,3,cap);
    });
    b(x-22,17,29,3,tan);b(x-22,23,29,7,gold);b(x-15,23,15,7,jade);b(x-11,25,7,2,lemon);
    if(!delivered&&empty){
      l(x+49,18,x+58,30,ink,2);l(x+49,18,x+79,30,deep,2);
      for(let i=0;i<empty;i++){
        const u=x+56+i*9;
        b(u,20,6,10,deep);b(u+1,21,4,8,sky);b(u-1,19,8,3,ink);b(u,20,6,1,mist);
      }
      p(ink,[x+52,28,x+84,28,x+81,41,x+55,41]);p(blue,[x+54,30,x+82,30,x+80,39,x+56,39]);
      b(x+56,31,25,2,sky);b(x+57,36,22,1,sky);
      for(let j=0;j<4;j++)b(x+58+j*6,30,1,9,mist);
    }
    for(const [u,v] of [[34,18],[269,16],[110,9],[284,28]])g.star(u,v,lemon,2);
  }

  function joinArt(g,n,close){
    const {box:b,line:l,dot:d,poly:p,ctx}=g;
    b(0,0,264,92,deep);
    for(let j=0;j<92;j+=8)b(0,j,264,1,blue);
    function cut(i,y){
      const bite=(center,r)=>Math.max(0,r-Math.abs(y-center));
      return i===0?bite(25,4)+bite(64,11):i===1?bite(41,9):bite(25,11)+bite(64,4);
    }
    function stamp(h,k){
      const x=h===0?116:close?116:145;
      ctx.save();
      // 印纹与锯齿在同一纸片上，拼好时只留下实际的剪缝。
      ctx.beginPath();
      for(let y=7;y<=84;y++){
        const edge=x-cut(k,y);
        ctx.rect(h?edge:8,y,h?248-edge:edge-8,1);
      }
      ctx.clip();b(0,0,264,92,paperTint);b(0,9,264,72,white);
      for(const y of [12,78])b(10,y,238,1,rose);
      for(const y of [18,74])b(11,y,238,1,tan);
      for(const y of [26,41,56,69])b(17,y,222,1,paperTint);
      if(!h){
        b(18,22,26,2,rose);emblem(g,1,32,45);b(16,62,33,3,wood);
        for(let j=0;j<4;j++){b(51,30+j*9,42-4*j,2,blue);b(51,34+j*9,25-2*j,1,deep)}
      }else{
        for(let j=0;j<5;j++){b(x+26,27+j*8,51-4*j,2,deep);b(x+26,30+j*8,19+3*j,1,wood)}
        b(216,24,22,42,rose);b(218,26,18,38,white);
        for(let j=0;j<4;j++)b(221,30+j*8,10-(j%2)*4,2,rose);
        if(k===2){d(x+10,63,2,2,plum);l(x+10,63,x+21,65,tan)}
      }
      d(x,44,17,17,rose);d(x,44,16,16,white);d(x,44,14,14,pink);d(x,44,13,13,white);
      if(k===2){flower(g,x,44,5);l(x-8,50,x,48,paperTint,3)}
      else if(k===1){d(x,44,10,10,rose);d(x-3,40,9,9,white)}
      else p(berry,[x-11,40,x-2,44,x+10,35,x+4,45,x+10,51,x,48,x-6,53,x-2,46]);
      for(let y=7;y<=84;y++)b(x-cut(k,y)-(h?0:1),y,1,1,h?tan:wood);
      ctx.restore();
    }
    stamp(0,2);stamp(1,n);
    if(!close){for(let y=14;y<80;y+=7)b(124,y,1,4,mist)}
    else{b(13,32,2,31,rose);b(243,32,2,31,rose)}
  }
  function newBox(g,i){
    const {box:b,dot:d,line:l,poly:p}=g;
    b(0,0,218,102,paperTint);
    for(let y=8;y<102;y+=10){b(0,y,218,1,tan);b(19,y-8,1,90,pink)}
    b(14,9,102,86,ink);b(16,10,98,82,berry);b(18,13,94,74,rose);
    b(24,18,80,62,ink);b(26,20,76,57,wood);b(26,21,75,3,plum);
    b(19,10,91,31,ink);b(20,11,88,28,pink);d(62,25,13,13,white);emblem(g,1,62,25);
    b(10,7,110,5,ink);b(11,8,108,2,lemon);b(24,12,3,10,ink);b(25,20,5,3,ink);
    for(const x of [31,54,77]){
      b(x,48,18,27,ink);b(x+1,48,16,26,sky);b(x,44,18,5,white);b(x,47,18,2,deep);
      for(let j=0;j<7;j++){
        const u=x+5+(j%2)*7,y=70-Math.floor(j/2)*6;
        d(u,y,3,3,ink);d(u,y,2,2,[white,rose,gold,mint,blue][(x+j)%5]);b(u,y-1,1,2,wood);
      }
      b(x+1,50,1,19,white);
    }
    b(22,77,86,4,pink);b(27,85,76,3,berry);
    p(ink,[144,17,170,26,193,16,216,36,202,59,197,52,199,93,140,93,141,52,134,61,121,39]);
    p(jade,[145,19,170,28,193,18,214,36,201,56,195,48,197,91,142,91,143,48,134,57,123,39]);
    p(white,[147,18,155,39,169,27,186,40,192,17,170,25]);b(165,34,10,57,pine);
    for(const y of [39,77]){d(170,y,4,4,ink);d(170,y,3,3,white);b(169,y,3,1,pine)}
    buttonDisk(g,170,58,10,i);l(146,72,160,72,mint);l(145,73,146,83,pine);
    l(146,83,152,86,pine);l(152,86,159,83,pine);l(159,83,160,73,pine);
    for(const [x,y] of [[133,17],[207,72],[123,88]])g.star(x,y,rose,3);
  }
  function photoStrip(g){
    for(let i=0;i<3;i++){
      const tile=art(null,96,100);house(tile,i,[],true);g.ctx.drawImage(tile.c,i*96,0);
    }
  }
  function draw(c){
    const [what,k,rest='']=c.dataset.mlk.split('/'),i=Number(k),g=art(c,c.width,c.height);
    if(what==='house')house(g,i,rest.split('').map(Number));
    else if(what==='photo')photoStrip(g);
    else if(what==='bike')dawn(g,i===1,rest||'021');
    else if(what==='ticket')joinArt(g,i,rest==='joined');
    else if(what==='buttons')newBox(g,i);
    else if(what==='tool'){
      if(i)bottle(g,15,1,i);
      else{bottle(g,12,1,0);g.line(21,14,29,14,berry,2);g.line(25,9,29,14,berry,2);g.line(25,19,29,14,berry,2)}
    }
  }
  const pic=(what,w,h,alt='')=>'<canvas data-mlk="'+what+'" width="'+w+'" height="'+h+'" '+
    (alt?'role="img" aria-label="'+esc(alt)+'"':'aria-hidden="true"')+'></canvas>';
  Q.covers.mlkPhoto=()=>Q.coverCanvas('data-mlk="photo"',288,100);

  // 0 为空瓶，1 为鲜奶，2 为酸奶。只有手从小箱里拿出的瓶子才回到车上。
  const homes=['白帆','红风车','黄梨'],kinds=['空瓶','鲜奶','酸奶'],tools=['拿回车上','蓝盖鲜奶','红盖酸奶'];
  const cuts=['燕子印 · 上浅下深','月牙印 · 中间一口','淡花印 · 上深下浅'];
  const locks=['桥湾旧奶箱','乙三皮箱','木柜上抽屉','北门灶间'];
  const buttons=['白瓷','蜜糖','湖蓝'],initial=()=>['0','00',''];
  const validIndex=(n,limit=3)=>Number.isInteger(n)&&n>=0&&n<limit;
  function inventory(stock){
    const left=[3,2,1];
    for(const h of stock)for(const c of h)left[Number(c)]--;
    return left;
  }
  function validStock(v){
    return Array.isArray(v)&&v.length===3&&v.every((h,i)=>typeof h==='string'&&
      (/^[12]{0,2}$/.test(h)||/^0{1,2}$/.test(h)&&h.length<=initial()[i].length))&&inventory(v).every(n=>n>=0);
  }
  const fit=v=>!v[0]&&['12','21'].includes(v[1])&&v[2]==='1';
  const ticketFor=s=>[...s.stock,s.stage,s.tool,s.cut,s.pin,s.done].join('.');
  function read(){
    const t=!S.guest&&S.tasks.mlk||{},stock=validStock(t.stock)?t.stock.slice():initial();
    const done=t.done===true,stage=fit(stock)&&validIndex(t.stage,4)&&(t.stage!==3||done)?t.stage:0;
    return {stock,stage,done,tool:validIndex(t.tool)?t.tool:0,cut:validIndex(t.cut)?t.cut:0,pin:validIndex(t.pin)?t.pin:0,
      undo:Array.isArray(t.undo)?t.undo.slice(-16).filter(validStock):[],
      day:done?Q.recordedDay(t.day):undefined,pinDay:done?Q.recordedDay(t.pinDay):undefined};
  }
  function hit(k,n,caption,label,on,cls=''){
    return '<button type="button" class="mlkTap '+cls+'" data-act="mlk'+k+'" data-val="'+n+'" aria-label="'+esc(label)+'"'+
      (typeof on==='boolean'?' aria-pressed="'+on+'"':'')+'>'+caption+'</button>';
  }
  function row(k,items,selected){
    return '<div class="mlkRow" data-mlk-row>'+items.map((item,n)=>hit(k,n,esc(item),item,n===selected)).join('')+'</div>';
  }
  const stockText=h=>h?h.length===2&&h[0]===h[1]?kinds[h[0]]+'×2':h.split('').map(k=>kinds[k]).join('、'):'已空';
  function loadBox(s){
    const counts=inventory(s.stock);
    let html='<div class="mlkBill"><b>5 月 14 日　·　昨晚改过</b><span>白帆停一天　／　红风车一鲜一酸　／　黄梨鲜一</span>'+
      '<small>先挑手里拿什么，再点下方箱子。拿回车上也能收回放错的奶。</small></div>';
    html+='<div class="mlkTrio" role="group" aria-label="手里的东西" data-mlk-row>'+tools.map((t,n)=>{
      const num=(n?'剩':'收')+counts[n]+'瓶';
      return hit('Pick',n,pic('tool/'+n,32,32)+'<strong><span class="mlkLong">'+t+'</span><span class="mlkShort">'+['拿回','鲜奶','酸奶'][n]+'</span></strong><small>'+num+'</small>',t+'，'+num,s.tool===n,'mlkTool');
    }).join('')+'</div>';
    html+='<div class="mlkTrio" role="group" aria-label="三只奶箱" data-mlk-row>'+homes.map((h,n)=>{
      const stock=s.stock[n],txt=stockText(stock);
      return hit('Box',n,pic('house/'+n+'/'+stock,96,100)+'<strong>'+h+'</strong><small>'+txt+'</small>',
        h+'，'+txt+'。'+(s.tool?'放入'+tools[s.tool]:'拿回一瓶'),null,'mlkHouse');
    }).join('')+'</div>';
    return html;
  }
  function joinPanel(s){
    const joined=s.stage>=2,right=joined?2:s.cut;
    const ticket=pic('ticket/'+right+(joined?'/joined':''),264,92,joined?
      '接起了红风车的三瓣花印，上深下浅的剪口已经合拢。':'左半红风车，花印缺一瓣，上深下浅。试放的右半是'+cuts[right]);
    if(!joined)return '<div class="mlkBill"><b>2016 年 6 月　／　退箱领用联</b>双份那家画着红风车。左半张有朵没印足的花，纸边上口深，下口浅。</div>'+
      ticket+'<p>哪一张右联能把印和剪口都补齐？</p>'+row('Piece',cuts,s.cut);
    return ticket+'<div class="mlkBill"><b>红风车　／　花纸绳家领回</b>「两瓶奶一人一瓶，妈要鲜的，我要酸的。旧箱子搁楼道，妈拿几只小罐分颜色装纽扣，谁来配都成。」'+
      '<small>花纸绳核过领用联，准把这几行抄到图说里。联上没有住址。</small></div>';
  }
  function keyPanel(s){
    return joinPanel(s)+'<p><b>最后一行</b>　蓝瓶盖拴着的那把钥匙，开过哪儿？</p>'+
      '<div class="mlkLinks">'+a('movSteps-7','刚试过的抽屉')+a('mlkClick-4','听见那声响的人')+a('mlkPhoto','铁皮门的近照')+'</div>'+
      '<div class="mlkKeys" data-mlk-row>'+locks.map((t,n)=>hit('Key',n,t,t)).join('')+'</div>';
  }
  function prize(s){
    return '<div class="mlkEnd"><div>'+pic('buttons/'+s.pin,218,102,'红风车小箱里摆着装扣子的玻璃罐，旁边小褂换了颗'+buttons[s.pin]+'扣。')+'</div>'+
      '<div><b>楼道里的配扣箱开门了</b><p>玻璃瓶收回去了，门上那只红风车还在。绒布圈拿来一件少颗扣子的小褂，挑一颗缝上，回原帖看小姑娘怎么说。</p></div></div>'+
      row('Pin',buttons.map(v=>v+'扣'),s.pin)+
      '<div class="mlkLinks">'+a('movTie-4','回花纸绳家看小褂')+a('mlkErr','看晚报补上的图说')+a('movSteps-6','把答案送回帆布扣那层')+'</div>';
  }
  function game(s){
    if(S.guest)return '<div class="mlkGame mlkGuest">'+pic('bike/0',312,84,'桥湾站的送奶车歇在桥头，后座是一排玻璃瓶。')+
      '<p>送奶簿可翻阅。请值班的街坊推车、拼票。</p></div>';
    const step=['推车送奶','拼退箱联','认钥匙','开配扣箱'][s.stage],load=inventory(s.stock);
    const hint=['旧瓶没拿走，新的就放不进去。','左边是站里存的，右边是街坊的。','纸绳上缠着蓝瓶盖。那声嘣是怎么来的？','晚报图说和原来的提问下都夹上了回话。'][s.stage];
    const next=s.stage===0?b('mlkUndo','退一步')+b('mlkCheck','交车','','primary'):s.stage===1?b('mlkJoin','把票接好','','primary'):'';
    return '<section class="mlkGame" aria-label="桥湾站送奶">'+
      '<div class="mlkBar"><strong>桥湾送奶站</strong><span>'+(s.stage+1)+' / 4　'+step+'</span></div>'+
      (!s.stage?pic('bike/0/'+load.join(''),312,84,'天刚亮，桥上送奶车的后架还剩'+(load[1]+load[2])+'瓶奶，车把前已收回'+load[0]+'只空瓶。'):s.stage===3?pic('bike/1',312,84,'三只空瓶都归到后架上，送奶车上了回程。'):'')+
      '<div class="mlkDesk">'+(!s.stage?loadBox(s):s.stage===1?joinPanel(s):s.stage===2?keyPanel(s):prize(s))+
      '<div role="status" class="mlkHint">'+esc(here().mlkFor===ticketFor(s)&&here().mlkHint||hint)+'</div>'+
      '<div class="mlkRow">'+next+(s.stage>0&&s.stage<3?b('mlkBack','回到上一步'):'')+
      (s.stage===3?b('mlkAgain','再跑一趟'):s.done?b('mlkRecall','回配扣箱'):'')+'</div></div></section>';
  }

  function echo(id,s){
    const text={
      'movTie-4':'绒布圈　「我把那颗'+buttons[s.pin]+'扣子缝到小褂上了。小姑娘往半层那面镜子跟前一站，说这件好，系上一颗，镜子里也多一颗。你妈留在风车箱里的白纸，我也给换了一张。」',
      'movSteps-6':'花纸绳　「就开我家老木柜的上抽屉。今早拿到钥匙，我一拉，柜子里那把竹尺跟当年一样响。装奶的箱子只有个钩，乙三还是照你教的，按一按搭扣。」',
      mlkErr:'更正　图中蓝盖系在木柜上抽屉的钥匙上，后随纸绳卷入乙三把手。桥湾的红风车奶箱靠铁钩关门，原订户花纸绳家领回后，给楼里的街坊配纽扣。',
      'mlkStub-5':'纸月牙　「这回对上了。红风车那张缺了半瓣的花拼齐了。我拿铅笔在底下添了小小一行『带衣来比』，省得人家找来找去。」',
      'mlkWake-2':'四点半　「补交一声清早的动静。三只空瓶装在布兜里，我徒弟说骑一整座桥听不到一点响。拐过弯，包子铺那位把笼盖一揭，哐！」'
    }[id];
    if(!text)return '';
    const image=id==='movTie-4'?pic('buttons/'+s.pin,218,102,'小褂子刚钉上一只'+buttons[s.pin]+'色的扣子。'):
      id==='mlkErr'?pic('photo',288,100,'白帆、红风车、黄梨三只旧式铁钩箱。'):'';
    return '<aside class="mlkEcho">'+image+'<div><b>'+Q.postDate(id==='movTie-4'?s.pinDay:s.day)+'　送奶站回信</b><p>'+esc(text)+'</p>'+
      a('mlkRound','回送奶站挑扣子')+(id==='mlkErr'?a('movSteps-7','花纸绳试过的那把'):a('mlkErr','报上的新图说'))+'</div></aside>';
  }
  function block(r){
    if(r.id==='mlkPhoto')return '<figure class="mlkPhoto">'+pic('photo',288,100,'白帆、红风车、黄梨三只小箱的上沿各有短铁钩，顶上拴夹子的圆眼空着。')+
      '<figcaption>2011.07.15　／　油漆还没干，三只小钩子都朝上。</figcaption></figure>';
    if(r.id==='mlkRound')return game(read());
    if(!S.guest&&S.tasks.mlk?.done===true&&['movTie-4','movSteps-6','mlkErr','mlkStub-5','mlkWake-2'].includes(r.id))return echo(r.id,read());
    return '';
  }
  function change(s,i){
    const h=s.stock[i],name=homes[i];
    let next='',msg='';
    if(!s.tool){
      if(!h)return name+'已经空了。挑好瓶盖，再往这儿放。';
      next=h.slice(0,-1);
      const k=Number(h.slice(-1));
      msg=name+'拿回一瓶'+(k?kinds[k]+'，又放到车上了。':'。空瓶落进布兜里，咚。');
    }else{
      if(h.includes('0'))return name+'还剩'+h.length+'只空瓶。先选「拿回」，再点这一户。';
      if(h.length===2)return name+'装满啦。要调换，先拿回来一瓶。';
      if(!inventory(s.stock)[s.tool])return tools[s.tool]+'全送出去了。放错了就从箱子里拿回来。';
      next=h+s.tool;msg=name+'放入一瓶'+tools[s.tool]+'。';
    }
    s.undo.push(s.stock.slice());if(s.undo.length>16)s.undo.shift();
    s.stock[i]=next;
    return fit(s.stock)?'三只空瓶齐了，奶也送到。点「交车」取存根。':msg;
  }
  function fault(s){
    const h=s.stock,where=h.findIndex(t=>t.includes('0'));
    if(where!==-1)return homes[where]+'还有空瓶。今天停送的人也能退瓶。';
    if(h[0])return '白帆今天出门走亲戚。拿回那里的奶，给还在等的街坊。';
    if(h[1].length!==2)return '风车家的「对半」还在，合起来仍是两瓶。';
    if(!h[1].includes('2'))return '风车这边拿回一瓶蓝盖的，换成红盖酸奶。';
    if(h[2]!=='1')return '黄梨家还等着一瓶鲜奶。原来的空瓶他们明天再退。';
    return '';
  }
  function action(key,v,button){
    if(!key.startsWith('mlk'))return false;
    if(S.guest||here().id!=='mlkRound'||!pageAllowed(Q.pages.mlkRound))return true;
    const k=key.slice(3),n=Number(v),s=read(),was=s.stage;
    let msg='',focus=key,num=v||'';
    if(k==='Pick'&&!was&&validIndex(n)){
      s.tool=n;
      msg=n?'选好'+tools[n]+'，点一只奶箱放进去。':'点奶箱拿回一瓶。空瓶和刚放进去的奶都能拿。';
    }else if(k==='Box'&&!was&&validIndex(n)){
      msg=change(s,n);
    }else if(k==='Undo'&&!was){
      if(s.undo.length){s.stock=s.undo.pop();msg='刚才那一步退回了，车上和箱里的数一起改。'}
      else msg='还没动过瓶子。先收白帆家那一只试试。';
    }else if(k==='Check'&&!was){
      msg=fault(s);
      if(!msg){s.stage=1;msg='交车，退回三只玻璃瓶。双份那家是红风车。'}
    }else if(k==='Piece'&&was===1&&validIndex(n)){
      s.cut=n;msg='右联换成'+cuts[n]+'，可以试着接起来。';
    }else if(k==='Join'&&was===1){
      if(s.cut===2){s.stage=2;msg='剪口相合，盖住的半个花印也找到了。给晚报认一认钥匙。'}
      else msg=s.cut===0?'两处剪口深浅颠倒了。燕子翅膀接不上左边的花瓣。':'月牙少一道剪口，缺出来的那块儿拼不回去。';
    }else if(k==='Key'&&was===2&&validIndex(n,4)){
      if(n===2){
        if(!s.done)s.day=s.pinDay=Q.playerDay();
        s.done=true;s.stage=3;msg='新图说已经登在晚报网上。原来的提问下也来了回话。'
      }
      else msg=[
        '奶箱上的圆眼挂夹子。送奶员提起铁钩，腾出一只手接瓶子。',
        '帆布扣只修过乙三的左右搭扣。钥匙缠在外头，那声嘣从哪里来？','',
        '北门那把到十八年还在开灶间的门。纸绳里这把，十三年三月就戳着手了。'
      ][n];
    }else if(k==='Back'&&(was===1||was===2)){
      s.stage--;
    }else if(k==='Again'&&was===3&&s.done){
      s.stage=0;s.tool=0;s.stock=initial();s.undo=[];s.cut=0;
      msg='空瓶还在各家门口，重新推车吧。原帖上那件小褂还在。';
    }else if(k==='Recall'&&s.done){
      s.stock=['','12','1'];s.cut=2;s.undo=[];s.stage=3;
    }else if(k==='Pin'&&was===3&&s.done&&validIndex(n)){
      if(s.pin!==n)s.pinDay=Q.playerDay();
      s.pin=n;msg='绒布圈给小褂换了颗'+buttons[n]+'扣。去花纸绳屋里看一眼。';
    }else return true;
    if(s.stage!==was){
      focus=['mlkPick','mlkPiece','mlkKey','mlkPin'][s.stage];
      num=String([s.tool,s.cut,0,s.pin][s.stage]);
    }
    here().mlkHint=msg;here().mlkFor=ticketFor(s);
    S.tasks.mlk=s;
    refresh();
    const el=paper.querySelector('.mlkGame [data-act="'+focus+'"][data-val="'+num+'"]');
    if(el){
      el.focus({preventScroll:true});
      const bounds=paper.getBoundingClientRect(),rect=el.getBoundingClientRect();
      if(s.stage!==was){
        paper.querySelector('.mlkGame')?.scrollIntoView({block:'start',inline:'nearest'});
        const current=el.getBoundingClientRect();
        if(current.bottom>bounds.bottom)el.scrollIntoView({block:'nearest',inline:'nearest'});
      }else if(rect.top<bounds.top||rect.bottom>bounds.bottom)el.scrollIntoView({block:'nearest',inline:'nearest'});
      const status=paper.querySelector('.mlkHint')?.getBoundingClientRect();
      if(msg&&status&&(status.bottom>bounds.bottom||status.top<bounds.top))notify(msg);
    }
    return true;
  }
  function arrows(e){
    if(S.guest||e.altKey||e.ctrlKey||e.metaKey||!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key))return;
    const list=[...e.currentTarget.querySelectorAll('button')],i=list.indexOf(e.target);
    if(i<0)return;
    e.preventDefault();e.stopPropagation();
    const by=['ArrowRight','ArrowDown'].includes(e.key)?1:-1;
    list[(i+list.length+by)%list.length].focus();
  }
  const earned=t=>t.mlk?.done===true;
  Q.echoPlace(A,earned,'mlkWake-2','空瓶过桥又听见一声响');
  Q.echoPlace(B,earned,'mlkStub-5','领用联上的三瓣花合拢了');
  Q.echoPlace(C,earned,'movTie-4','风车箱里配出一颗小褂扣');
  Q.echoPlace('帆布扣',earned,'movSteps-6','十三年就戳手心的钥匙有了着落');
  Q.echoPlace(E,earned,'mlkErr','读者挑错栏换掉了奶箱钥匙的图说');
  Q.modules.push({block,action,hydrate(el){
    for(const c of el.querySelectorAll('canvas[data-mlk]'))draw(c);
    for(const row of el.querySelectorAll('[data-mlk-row]'))row.addEventListener('keydown',arrows);
  }});
})();
