(() => {
  'use strict';
  const B='竹篾尾',R='绕线板',M='耳机棉',G='半瓶浆糊',D='电波糖',Y='小半卷';
  const more=(id,to,label)=>(Q.more[id]??=[]).push([to,label]);
  function post(id,site,title,author,at,text,opts){
    Q.page(id,site,title,author,at,text,opts);
    return (who,time,body,links=[])=>Q.reply(id,who||author,time,body,{links});
  }
  more('penAir','ktfCast','后来有一回，我把风筝看错了');
  more('abcMap-2','ktfPrint','三个点的风筝，也有两种扎法');
  more('pawPin-9','ktfTail','石头抬起来以后，那条尾巴呢');
  Q.echoPlace(D,t=>t.ktf?.card,'penAir','风标下挂着你拍的两只风筝');

  const bend=post('ktfBend','press','江边补筝摊，带两根歪篾子来也成',B,'2010-04-03 15:38',
    '上午抱来一只燕子，右翅往上翘。小主人守着我，意思是只许掰左边，右边得给他留着。他爸昨天出门去干活，出门前亲手弯的。我拿两根篾子比了半天，依他，把左边也翘起来了。',
    {board:'读者来信',tags:'春天 风筝 纸鸢 竹篾 燕子 修风筝 扎风筝 放纸鸢 补筝摊',
      links:[['ktfBamboo','收摊以后，弯剩下的都去哪儿了'],['ktfPrint','摊头晾干的两张样子']]});
  bend(R,'2010-04-03 15:49','那人是我。飞起来两边翅膀一扇一扇的，我喊他别掰直，他就真不掰了。');
  bend('','2010-04-03 15:57','你在我腿上写了个好大的左字，我想掰错也难。');
  bend(G,'2010-04-03 17:12','家里有条鱼，小孩给它糊的尾巴大，挂在屋檐下，回回下雨它先湿。也给看看？');
  bend('','2010-04-03 17:28','明天带来。尾巴得带全，我得看看哪一块吃得住风。');
  bend(M,'2010-04-04 10:05','谁拿了摊上那半块萝卜？我原想刻一朵花，回来只剩个光秃秃的圆。');
  bend(R,'2010-04-04 10:46','我给鱼身上盖了三个泡。您先别切，燕子还没干呢。');
  bend(M,'2010-04-04 12:11','算啦。我家买萝卜的都知道了，说下午送一朵空心的来换。');

  const print=post('ktfPrint','pic','三个点的风筝是哪个？摊上晒着两个',R,'2010-06-05 11:18',
    '街道图上的认得了，摊头的也来认一认。同一张黄纸，两道折印，拿同半截萝卜蘸红泥点上去。有人把晾衣夹挪了，说从半条街外望过来，简直是一只大怪兽。',
    {board:'随手拍',tags:'三个点 三点风筝 三颗红点 三个红点 萝卜印 金鱼 燕子 风筝图 纸鸢 街道图',
      detail:'左边这尾金鱼，尾巴摊开是一把折扇。右边燕子两翅尖，尾巴正中间能看见一小块蓝天。两张摆在一处，红点都挨得很近。',
      links:[['abcMap-2','地图里那扇好像点得开的窗'],['ktfBend','春天补翅膀的摊子'],['ktfEye','过几年，有人把它们拍成了一只']]});
  print('纸飞机','2010-06-05 11:32','我说的三个点是一字排开的呀，这还拐个弯。');
  print('卷边地图','2010-06-05 11:51','图上那一小块，笔尖再拐个弯就戳到别人家的门上了。');
  print(B,'2010-06-05 12:17','谁拍的，帮我把左下角那只袜子裁掉。晾在风筝后头三天没找着，刚才隔壁来要。');
  print('','2010-06-05 12:34','裁完了。留着两个夹子，等会儿还有人要来看手怎么摆。');
  print(G,'2010-06-05 14:56','鱼尾巴能合拢，飞起来一个劲往一边飘。你光冲着它看就跟挂了条毛巾似的。');
  print(M,'2010-06-05 15:21','夸一下我这枚章，盖六下，最后一下还有一圈泥。');
  print('','2010-06-05 16:05','最后一下缺个口的在燕子右翅。我再去看了看，缺那块是个虫眼。');

  const wind=post('ktfWind','radio','听风练习 · 旗子指东，嘴巴往哪边报',M,'2010-06-06 17:10',
    '我在话筒跟前念了好几遍东字，走到堤上，师傅把一张纸递给我。纸上写着「昨天从家里过来，今天也从家里过来。你怎么不管自己叫去处的人？」',
    {board:'江面夜话',tags:'报风 风向 风从哪里来 西风 风标 耳机棉 电台实习 放线 收线',
      links:[['ktfMic','在家跟谁练的'],['penAir','后来听众寄来的各家风标']]});
  wind(D,'2010-06-06 17:45','我妈刚才打开窗子，跟着你念，接着去西屋收桌上的报名表。一张也没飞。');
  wind('','2010-06-06 18:04','风从西边过来，旗尾朝东，报西风。今晚这条我写在手上了。');
  wind(R,'2010-06-06 18:21','放线板往下一扣，就空出一只手看风。你把字写哪只手上了？');
  wind('','2010-06-06 19:13','左。打电话听风要拿左手堵住另一只耳朵。明天挪地方。');
  wind(B,'2010-06-07 07:23','我们收摊看晒衣绳。绳底下两只夹子碰一下，头一拨人来了，两个夹子挤作一团，第二拨要买新纸。');
  wind('','2010-06-07 08:10','想借你那两只夹子录一段。不要昨天吱呀响的那个，我怕人家听完过来给我们修门。');

  const cast=post('ktfCast','radio','春天报风，谁听见我说天上有条鱼了',M,'2016-04-10 16:22',
    '午后在江边接进直播间，报完西风，顺嘴添了一句「飞得最高的那条金鱼，脑门都碰着白云了」。回台里，值班簿上一行铅笔写的大字，谁教你认的鱼？问号下边还点了三个红点。',
    {board:'江面夜话',tags:'2016春天报风 风筝 认错风筝 最高的风筝 金鱼 燕子 直播 堤上 三个点 天上有条鱼 風箏',
      detail:'当班留的文字记录\n14:36　西风，堤边的风标拉直了。\n14:37　响两声自行车铃。播音员说鱼。背后一个孩子拖得很长，喊「手——」。\n14:38　切回屋里。值班的人记了一句，谁的手？',
      links:[['ktfFly','江面电台新添的放风筝小窗'],['ktfEye','逆光社那天拍到的红点'],['ktfPress','晚报来了两封信'],['penAir','开播前，先看谁家的风标']]});
  cast(D,'2016-04-10 16:37','问号我写的。点点是谁后来补的？我的铅笔画不出红的。');
  cast(R,'2016-04-10 16:42','我来送耳机的时候补的。上头三颗，我放的那只也三颗。我那只明明是燕子。');
  cast(G,'2016-04-10 17:05','我放的鱼，尾巴一抖就能看见一圈青边。你问问他看见青的没有。');
  cast('','2016-04-10 17:28','有！黄底下有个青的角，后来一松就铺开了。');
  cast(B,'2016-04-10 17:50','后来是什么时候？线兜一下两只就换地方了，拿我给的图样看也白看。',[['ktfPrint','摊前的夹子还在']]);
  cast('','2016-04-10 18:19','我自己也说不准。头上那只正好进云边，我从遮阳的小棚里往外探了一下。');
  cast(Y,'2016-04-10 19:39','我站在棚子后头。回来看画面，青边在，三个点也在，还有只手，倒是没碰上那句声音。',[['ktfEye','给你们留一格']]);
  cast(R,'2016-04-11 07:32','喊手的是我外甥。他每回送风筝上去都喊放手，昨天头一个字给车铃盖过去了。');
  cast(D,'2016-04-11 08:05','下回把耳朵底下那副眼镜往鼻梁上挪一挪。值班簿我给你留着，哪天看清了自己往上添。');
  cast('','2017-04-02 11:40','簿子找到啦。隔壁借了快一年垫在机器底下，抽出来，唱片倒放平了。',[['ktfWide','今天请原来放线的两位坐着看']]);

  const eye=post('ktfEye','dv','棚子后面那一格，鱼尾巴倒拍得很清楚',Y,'2016-04-10 19:32',
    '借一小块地方晾一格画面。我想拍的是放线那双手，手举高了，机器也跟上去，刚好留了半朵云。一看天上有条青边，话筒跟前那位总算能回家睡觉了吧。',
    {board:'看片会',tags:'风筝 胶片 放风筝 逆光社 堤上 春天 鱼尾巴 同框 手 三个点 误认',
      detail:'机内声只有人说别把绳落下，今天的电台没录进去。画面上边白云被切掉了一个角，下边青色扇面挤在手指和黄纸中间。能听见风忽然紧了一下。',
      links:[['ktfCast','江面电台说的那句'],['ktfWide','第二年春天，坐到另一排去看']]});
  eye('燕尾夹','2016-04-10 19:56','底下那根线指着哪儿？画面再放大一点，我看见线头走到一半拐回来了。');
  eye('','2016-04-10 20:03','有根亮一点的，从上边落下来就不见了。我觉得可能是眼镜花。');
  eye(R,'2016-04-10 20:35','手背上那块白是我粘了块膏药。拍得好，连边上沾的毛都看见了。');
  eye(M,'2016-04-10 20:51','要真把两根线都拍进去，我反而睡不着了。上头那只黄得我做梦都认识。');
  eye(B,'2016-04-11 07:05','拿手挡住最下边那一点青再瞧瞧。你还能跟人打赌说它是鱼吗？');
  eye('','2016-04-11 08:30','一挡谁都像。我把这格夹进四月的套里了，外头写了个手，找鱼也从这儿找。');
  eye('燕尾夹','2016-04-11 09:08','我周末去找找站在偏东那排的小朋友。上回把脚架借给他们，三个脚上套着三只童袜。');

  const press=post('ktfPress','press','读者来信 · 说起星期天下午那两根线',G,'2016-04-13 07:16',
    '我听收音机里说金鱼上了云，手里这根线忽然就显得很了不起。当天晚上回去，把孙子哄得说明年无论如何要带他去。他问，爷爷，风筝上去，你从哪个窗户能瞧见我？',
    {board:'读者来信',tags:'风筝 金鱼 读者来信 放线 最高的风筝 孙子 两根线',
      detail:'同日收到的另一封，信封上有三点红印。\n「这天我跟他隔着一条小路，两个人脸都朝天。有人问我哪一只高，我说我的。他说从他那边看他的高。回家想到我们两个人连对方站在哪儿都没看清楚，两个都别登名字了。」',
      links:[['ktfEye','有双手被拍到了'],['ktfCast','问问当班的'],['ktfTail','后来孙子自己糊了一条']]});
  press(R,'2016-04-13 08:11','寄信那天，我找的不是原来那半截萝卜。现在想想，早知道给你也寄半截。');
  press('','2016-04-13 08:19','不用，昨天菜里有。等那两团纸又飞上去，我得跑到你这边瞧瞧。');
  press('晚报体育组','2016-04-13 09:02','收到两张剪报预订条，都写着「有我家那条鱼的留一份」。要几份呀？');
  press('','2016-04-13 09:10','两份。孩子他爹也去了，爷俩儿一人举着一张，省得拿剪子给我剪了。');
  press(D,'2016-04-13 10:34','喜欢你信封外边那条红线，昨天你走以后，我捡起来捆了一沓听众信。');
  press('','2016-04-13 11:06','那根是鱼尾巴上头拆下来的。红的太扎眼，在天上一看像半截香肠。');
  press(B,'2016-04-13 12:19','你还嫌扎眼！当初挑颜色，在我摊前喊了一路要根跟火车灯一样红的。');

  const wide=post('ktfWide','dv','春季小放映 · 隔条路看，鱼尾巴分了家', '燕尾夹','2017-04-02 10:30',
    '去年借走脚架的孩子要升学了，来还三只袜子，顺便送了那天在东边拍的几秒。画外一个细声细气的「放手」，有个人听完笑了半天，说他从来没听见外甥在人前喊这么响。',
    {board:'看片会',tags:'风筝 逆光社 放映 两只风筝 认错 日前报风 远景 认鱼 燕子 金鱼 车铃',
      detail:'厅里的文字记录\n两下铃，有个小孩喊放手。紧跟着「飞得最高的」五个字，青边往下一滑，上面露出一个能兜住白云的叉。有人在最后一排鼓掌。\n播音员念完「白云了」，前面有个小脑袋横过来，占了小半个天。',
      links:[['ktfEye','原先那小块画面'],['ktfCast','当年的值班簿'],['ktfFly','换你把它放上去']]});
  wide(Y,'2017-04-02 10:44','我那席位真好。前面一排脑袋齐刷刷往下点，给上面那只腾地方。');
  wide(R,'2017-04-02 10:52','说「最高」的时候上面那只尾巴岔开了。我腿都挪到门口了，差点少看这一眼。');
  wide(G,'2017-04-02 11:07','下面那把扇子才是我带来的。回去得说我们家这条鱼跟燕子合伙，在电台里说了会儿相声。');
  wide(M,'2017-04-02 11:21','我刚才站起来说对不住，后排说能不能先坐下，第三遍也给我挡了。');
  wide('','2017-04-02 11:39','第四遍单放给你。门边往上推，帘子别撩那么高。');
  wide('晚报体育组','2017-04-02 13:45','有人拿着剪报来问到底飞了几米。隔这么远，能说清那一眼谁在画面上头就已经够好了。');
  wide(B,'2017-04-02 15:57','话说完才起的那阵风好。金鱼一个翻身，从燕子跟前把云给截了。');
  wide(M,'2017-04-03 09:15','昨晚补播了。还想给那条鱼补个上云的机会，刚看了看我们站上空着的半扇窗。',[['ktfFly','这里后来开了扇天窗']]);

  const fly=post('ktfFly','radio','三点过江 · 来电台放风筝',M,'2017-04-16 09:12',
    '金鱼和燕子，挑一只去左边接线。等你的这只飞得更高，替两只拍个合影，收完线带回来。值班室那面小风标下边还有块空地，借给你挂。',
    {board:'江面夜话',tags:'放风筝 风筝游戏 风筝小游戏 放风争 放风铮 放风挣 风争 放风箏 放風箏 風箏 放纸鸢 纸鹞 放线 收线 放飞 线板 牵风筝 风筝照 拍风筝 放風箏遊戲 江面电台小游戏 三点过江',
      detail:'窗里把几阵风缩短了，慢慢看也行。左手提的是你的线，右边那位有人帮着放。旗尾抬平，线放出去，风筝会自己往上找风。旗尾垂下来时别怕，两只都还拴着呢。\n按逐步，每动一回，风走一阵就停下等你。照片拍早了也没关系，手上那张好的还有底片。',
      links:[['ktfCast','谁替金鱼报了回风'],['ktfWide','看一眼那两只真家伙'],['penAir','值班室的小风标']]});
  fly(R,'2017-04-16 09:31','我选了燕子，结果老看着右边那条鱼。等我想起来收线，左边那只都冲到窗户顶了。');
  fly('','2017-04-16 09:56','我给左边那位加了条红领巾，认清咱俩谁牵哪一根。');
  fly(G,'2017-04-16 10:53','旗子塌下来我也跟着蹲，一起来，鱼怎么还没我高。');
  fly(B,'2017-04-16 11:03','给它攒点风。手上的线别全绞回去，等个两三阵，底下那条会窜上来。');
  fly('纸飞机','2017-04-16 13:32','我刚才拍到鱼肚子底下一对小脚，回来看，原来是桥上的灯。能不能再借我一次傍晚？');
  fly('','2017-04-16 14:08','换片天就是了。手里那张白天的收好，等看准了再把晚上那张挂上去。');
  fly(D,'2017-04-16 16:54','照片挂好给我听声。我把风扇往边上推了推，免得风一吹，照片贴到我脸上。',[['penAir','风吹糖纸响']]);
  fly(R,'2017-04-16 20:17','拿回来的那一刻好玩，线短了，风筝跟在手上，刚好低下来让人挠挠背。');

  const tail=post('ktfTail','press','那条用石头压过的金鱼尾巴，昨天终于干了',G,'2021-08-07 09:25',
    '窗边那块石头回来，给我孙子发了三天工资，一天一张旧报纸。他把新糊的尾巴从石头底下抽出来，一扇一扇，问我这次还会不会认错。鱼肚子上留着三个红点，尾巴上另有一点白的。',
    {board:'读者来信',tags:'金鱼尾巴 风筝 石头 半瓶浆糊 孙子 试飞 新线头 纸鱼 尾巴上的白点',
      detail:'尾巴转过来，白点底下垂了个小线圈。我原先教他拿白线钉纸，教完以为完事了，今天中午才看见他从我眼镜盒里翻走了那张报纸。',
      links:[['pawPin-9','石头从哪儿回来的'],['ktfPress','当年那封信'],['ktfFly','给爷爷和孙子拍一张']]});
  tail('九号窗','2021-08-07 09:57','就是这块。我拿去的时候他爹都把线板装进兜里了。等了三天，脚下踩出几个窝了？');
  tail('','2021-08-07 10:19','他爹那天走了两趟，回来说桥头风正好。孙子把袖子给他挽上去，让他帮忙扇。');
  tail(M,'2021-08-07 11:02','那一点白我可认识，远远看上去像个小窗户。你信里说的那个！');
  tail('','2021-08-07 12:18','我刚又把眼镜戴上，您再往近处看，小孩给窗里添了个人。那个人眼镜跟我的一样大。');
  tail(R,'2021-08-07 13:45','白线圈用来系什么？孩子他爹两只手都空着，从桥这头往回走，边走还边比画。');
  tail(B,'2021-08-07 15:30','给线板留的。回家把尾巴一折，白圈往把手上一套，哪根线是放风筝的，再也不会搅在一块。');
  tail('','2021-08-08 07:41','他爹是一手摸一个兜，都没摸着线板。儿子自己卷好线，牵着爷爷回来了。');

  Q.people[B]={id:'ktfBamboo',ico:'folder',sig:'小的弯给大的留着。',online:'早市散了，正好坐下理竹丝',
    friends:[G,R,M],hobby:'弯篾子补纸鸢，挑剩下的弯弯拼花',avatars:['2010 一弯翘翅','2016 对脾气的夹子','2021 篾子灯花']};
  const bamboo=post('ktfBamboo','home','床底下还有三捆不听话的',B,'2010-04-03 18:44',
    '家里叫我把那些弯了的竹篾子全捎到摊上去，我说不成。今天把最不听话的两根拿走了，刚巧配成一对。下头压着的那几根明天准有别的打算。',
    {skin:'lemon',tags:'竹篾尾 竹丝 风筝 补翅膀 扎纸鸢 竹子'});
  bamboo(R,'2010-04-03 19:08','您拿来那两根，往胳膊上一套，跟我妈那个镯子差不多。');
  bamboo('','2010-04-04 07:10','我找了两个包布的夹子。回家练的时候拿它夹着，省得你老借你妈的手。',[['ktfBend','往上翘的那只']]);
  bamboo('','2016-04-11 07:22','今早又找出那对老夹子，一夹下去，嘴里含着三层去年的纸。');
  bamboo(M,'2016-04-11 08:14','那我以前录下来吱的一声，怕是它张嘴跟我要口水。');
  bamboo('','2017-04-02 16:01','放映厅墙上的影子也能拿来做样。拿胳膊一挡，墙上多了个弯，今晚试一副。',[['ktfWide','放完没关的灯']]);
  bamboo(G,'2021-08-07 13:19','你门口挂着那盏灯，底下那个花儿我孙子想要。我拿线板来换？');
  bamboo('','2021-08-07 15:37','让他过来挑。三捆做光了，就剩四个圈，灯底下挂个剪纸的也好。');

  Q.people[R]={id:'ktfReel',ico:'star',sig:'空一只手替你拎。',online:'收好三脚架，关上最后一扇窗',
    friends:[B,Y,M],hobby:'跟着人拍天上的东西，自己也放一只',avatars:['2010 红泥萝卜章','2017 空着的脚架','2021 装口袋的绕线板']};
  const reel=post('ktfReel','home','那块萝卜在我书桌上写了个红圈',R,'2010-04-04 18:12',
    '我把剩的一截带回来，明明拿两张本子纸垫着，晚上做作业，纸上多了个大圆。我爸打电话来问写完了没有，我说先给自己批了个零。',
    {skin:'lotus',tags:'绕线板 线板 红点 红萝卜 红泥 风筝'});
  reel(M,'2010-04-05 09:25','下回我给你削个一，红的那个不够，旁边添个一还好看一点。');
  reel('','2010-06-05 08:38','圈还在，拿手一遮，天上的三颗变成四颗。爸寄来的明信片上也盖了一个，他那个带日期。');
  reel('','2016-04-10 20:01','今天才知道我外甥后半截嗓门像谁。放走那只燕子我爸在电话里喊了一声，留神脚底下。');
  reel(Y,'2016-04-10 21:13','脚底下那只袜子我以为有人落的，给你收在包里了。');
  reel('','2017-04-02 12:35','袜子请还给隔壁小的。三脚架摆在那儿，大伙儿拿它晾衣裳，没人敢把机器搁上去。');
  reel('','2017-04-17 20:17','给放线的多留一只空口袋。他要帮别人拎东西，两只手一下都得腾出来。',[['ktfFly','一只手能放两只吗']]);
  reel('','2021-08-07 17:15','今天遇见一个腾得比我快的。绕线板我做好了，白圈他自己拿回家做。',[['ktfTail','白线头往哪儿套']]);

  Q.people[M]={id:'ktfMic',ico:'star',sig:'等一下，耳朵还在外边。',online:'天气播完，回来晾耳机套',
    friends:[D,B,R],hobby:'录风吹过的响动，给耳机缝新棉套',avatars:['2010 半边小耳机','2016 棚里的小话筒','2021 耳朵上的小窗']};
  const mic=post('ktfMic','home','找个肯替我听半边的',M,'2010-06-06 16:20',
    '棉套掉了一只。昨晚在家练习，另半边就放在藤椅上。开口第一句，小狗从桌子底下钻出来，脑袋往椅子上一歪，居然肯听到明早的风。',
    {skin:'pixel',tags:'耳机棉 耳机套 报风 江面电台 西风'});
  mic(D,'2010-06-06 17:02','问问它能不能帮着看桌子腿。昨天你走以后有一边明显短了一截。');
  mic('','2010-06-06 17:56','小狗说它不吃铁的。刚跟我练了一遍西风，我拿绳子它就蹦。',[['ktfWind','那回差点念反了']]);
  mic('','2016-04-10 22:32','值班簿上那颗点蹭到我耳机上了。拆洗了一回，拼回去两边都比以前软。');
  mic(R,'2016-04-11 07:45','昨晚我往那一放，回来才想起手上沾着红印泥。你留着别洗，我给你补齐另外两颗。');
  mic('','2017-04-03 20:41','今天耳机一人一只，放燕子的和放鱼的在门口坐了半晌。风一来两人身子就往后仰，齐得很。');
  mic(B,'2017-04-04 08:49','下回你自己也坐过去，给你们三个拍一张，比萝卜刻的点儿还圆。');
  mic('','2021-08-08 08:50','新耳机套交到我手上，里面多了个小方口袋。孩子说给小狗留扇窗，拉开它就能听见。',[['ktfTail','还有一扇在天上']]);

  Q.doorbell.ktfBamboo=['你来得巧，先按着这一头，等我把那一边掰弯。','这两头明明都弯了呀？','好，刚好能夹住一只小袜子。楼上那位来问了三趟，快给他捎去。','ktfPrint-3','帮人认领袜子'];
  Q.doorbell.ktfReel=['给我看看你手上那个印子。嗯，有个圈，像我家那只。','这半个圆也收吗？','收！半圆给剪报配个小把手，爷俩就不用两只手捏纸，腾一只出来翻面。','ktfPress-4','那天的剪报要了几张'];
  Q.doorbell.ktfMic=['外边那阵风进来了。你听听，今天是东屋先响，还是西屋？','西屋好像有张纸在响。','我也听到了。有人拿纸练过报风，纸上那句话，拿去问小狗，它也知道。','ktfWind','看看师傅写的哪句话'];
  Q.covers.ktfPrint=()=>Q.coverCanvas('data-ktf="ktfPrint"',W,128);

  const W=352,H=211,base=181,start=31,wrap=21,limit=6;
  const keep=(x,min,max)=>Math.max(min,Math.min(max,x));
  function weather(t){
    const a=(t%15)*Math.PI*2/15;
    return 3.83+1.16*Math.sin(a)+.41*Math.cos(2*a+.6)+.17*Math.sin(5*a);
  }
  const friendHeight=t=>73+5*Math.sin(t*.93)+1.8*Math.cos(t*1.55);
  const above=s=>s.z>=friendHeight(s.t)+2;
  const home=s=>s.turn===0&&s.len<=start+.01;
  const windName=w=>w>4.45?'风正足':w>3.52?'顺风':w>2.92?'风转轻':'风歇脚';
  function starting(){return {x:25,z:18,vx:0,vz:0,len:start,turn:0,t:0};}
  // 侧视的放线盘。相对气流带来升力和阻力，松线不拉，绷直时去掉多余的径向速度。
  function integrate(s){
    const dt=1/60;
    const next=start+s.turn*wrap,delta=keep(next-s.len,-48*dt,37*dt);
    s.len+=delta;s.t=(s.t+dt)%600;
    const wind=16*weather(s.t)-s.vx*.68;
    const side=.011*wind*Math.abs(wind);
    const up=.032*wind*wind-42;
    s.vx+=(side-1.65*s.vx+Math.sin(s.t*2.85)*8)*dt;
    s.vz+=(up-1.75*s.vz-s.vx*.17)*dt;
    s.x+=s.vx*dt;s.z+=s.vz*dt;
    const r=Math.hypot(s.x,s.z);
    if(r>s.len){
      const x=s.x/r,z=s.z/r;
      s.x=x*s.len;s.z=z*s.len;
      const out=Math.max(0,s.vx*x+s.vz*z-delta/dt);
      s.vx-=x*out;s.vz-=z*out;
    }
    if(s.x<12){s.x=12;s.vx=Math.max(s.vx,0);}
    if(s.z<12){s.z=12;s.vz=Math.max(0,-s.vz*.24);}
    if(home(s)){s.x=25;s.z=18;s.vx=0;s.vz=0;}
  }
  function nextWind(s){for(let frame=0;frame<84;frame++)integrate(s);}

  const edge='#483250',gold='#ffca42',shine='#fff4b2',red='#d63835',blue='#147e87';
  const views=new WeakMap(),land=[];
  function view(c,h=H){
    if(!views.has(c))views.set(c,art(c,W,h));
    return views.get(c);
  }
  function cloud(g,x,y,k,dusk){
    const top=dusk?'#ffe8bb':'#fffefa',body=dusk?'#ffc3a4':'#e8f8ff',dim=dusk?'#e09ca9':'#c4e0fd';
    for(const [dx,dy,r] of [[-22,2,7],[-11,0,10],[0,-5,14],[13,-2,9],[23,3,6]]){
      const h=Math.ceil(r*k*.82),w=Math.round(r*k);
      g.dot(x+dx*k,y+dy*k,w,h,top);
      g.dot(x+dx*k,y+dy*k+2,w,h-1,body);
    }
    g.box(x-32*k,y+5*k,64*k,3,dim);
    g.box(x-27*k,y+5*k,36*k,1,body);
    g.box(x+14*k,y+7*k+2,12,1,top);
    g.box(x-34*k,y+8*k+1,15,1,top);
  }
  function hills(dusk){
    if(land[dusk])return land[dusk];
    const g=art(null,W,H),{box,dot,line,wire,pt}=g;
    const town=dusk?'#94618a':'#72a1bf',hi=dusk?'#ffa978':'#c2e1dc';
    const low=dusk?'#544373':'#395f87',lit=dusk?'#ffda8a':'#fff8de';
    g.grad(0,157,...(dusk?['#554797','#b576bd','#ff979e','#ffcf90','#ffeab4']:['#3e95da','#65c2ee','#9cdef6','#e6f8ea','#fff8da']));
    const y=dusk?66:32,sun=dusk?265:290;
    for(let r=43;r>=14;r-=4)dot(sun,y,r,r,'#fff4af10');
    dot(sun,y,12,12,dusk?'#ffeabe':'#ffffea');
    if(dusk)for(let j=0;j<48;j++)pt((j*137)%W,(j*j*13)%53,'#fff5c8bf');
    cloud(g,18,52,.88,dusk);cloud(g,194,35,.75,dusk);cloud(g,320,82,1.32,dusk);
    cloud(g,58,108,1.4,dusk);cloud(g,161,124,1.75,dusk);
    for(let x=0;x<W;x++){
      const h=136+Math.cos(x/24)*6+Math.sin(x/12)*4;
      box(x,h,1,30,dusk?'#be779a':'#a1cfd5');
    }
    for(let j=0;j<37;j++){
      const x=j*10,y=127+j*j*7%20+Math.sin(j)*4|0;
      box(x,y,10,155-y,town);box(x,y,2,155-y,hi);box(x+3,y-2,5,3,town);
      for(let z=y+2;z<153;z+=4)for(let i=3;i<=7;i+=3)
        box(x+i,z,2,2,(i+z+j)%5?low+'80':lit);
    }
    g.grad(153,30,dusk?'#f3a27e':'#a4e7df',dusk?'#a5658c':'#4cb1c7',dusk?'#544578':'#30739c');
    for(let j=0;j<128;j++)box(j*67%351,153+j*17%22,2+j%9,1,j%3?lit+'73':low+'66');
    for(let i=0;i<3;i++){
      const x=7+116*i;
      if(i!==2)wire(x,119,x+116,119,27,low);
      if(i!==2)for(let k=6;k<116;k+=7){
        const y=119+108*(k/116)*(1-k/116);
        line(x+k,y,x+k,149,low+'a0');
      }
      box(x-2,117,5,43,low);box(x,117,1,38,hi);dot(x,116,1,1,lit);
    }
    box(0,148,305,3,low);box(0,148,305,1,lit);
    for(let x=0;x<308;x+=14){box(x,144,1,4,low);box(x,143,2,1,lit);}
    box(274,161,25,2,low);box(277,163,19,1,low);box(281,157,10,4,lit);box(279,156,14,1,low);
    for(let x=282;x<291;x+=3)box(x,158,2,2,low);
    box(0,179,W,12,dusk?'#945977':'#669362');box(0,189,W,22,dusk?'#d99481':'#f4d58c');
    box(0,190,W,1,lit);box(0,199,W,1,dusk?'#a76778':'#d7aa70');
    for(let x=0;x<W;x+=24){box(x,172,3,12,low);box(x,172,1,11,hi);box(x-1,171,4,2,lit);}
    box(0,174,W,2,low);box(0,174,W,1,hi);
    for(const x of [18,320,339]){
      box(x,148,4,39,edge);line(x,166,x-8,155,edge,2);
      for(let i=0;i<10;i++){
        const dx=x+i*3-14,y=143+Math.round(Math.cos(i*.7)*3);
        line(dx,y,dx+1,y+14+i*9%11,dusk?'#43446b':'#347c75',2);
        dot(dx,y,5,7,dusk?'#53446f':'#3b8d72');dot(dx,y-2,5,5,dusk?'#85567a':'#76b55d');
        box(dx,y-6,4,1,dusk?'#ec947e':'#c0df6c');
      }
    }
    for(let j=0;j<126;j++){
      const x=j*43%W,y=202+j*17%9;
      box(x,y,5,10,dusk?'#444066':'#2c745e');line(x,y,x+1,y-3,dusk?'#745076':'#589851');
      if(j%3===0)dot(x,y-3,1,1,j%2?lit:'#fa9170');
    }
    land[dusk]=g.c;return g.c;
  }
  // 两副纸面使用同一颗萝卜印。青扇和燕尾的开口在风小时自然收窄。
  function kite(g,x,y,swallow,t,strength,scale=1,tilt=0){
    const {ctx,poly,dot,box,line,pt}=g;
    ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.rotate(tilt);ctx.scale(scale,scale);
    const dx=Math.round(strength*4+Math.sin(t*3)),f=2+Math.round(2*strength);
    for(const n of [-1,1]){
      let X=n*4,Y=5;
      for(let i=0;i<6;i++){
        const u=dx*(i+1)+n*(4+Math.sin(t*5-i*.7)*2)+Math.sin(t*3-i)*2;
        const v=5+(i+1)*(4-strength*2)+n*Math.sin(t*4-i);
        line(X,Y,u,v,n===1?'#ff763c':swallow?edge:blue,1);X=u;Y=v;
      }
    }
    if(swallow){
      poly(edge,[-20,-9,-7,-7,0,-4,8,-8,20,-9,11,3,4,5,dx+f+4,16,dx,10,dx-f-4,16,-3,5,-10,4]);
      poly(gold,[-16,-7,-9,-6,-1,-3,15,-7,9,2,2,4,dx+f+1,12,dx,8,dx-f-1,12,-3,4,-9,2]);
      line(-14,-6,-4,-2,shine);line(3,-3,14,-6,shine);
      dot(0,-5,4,4,edge);dot(0,-5,3,3,gold);pt(-1,-6,edge);pt(1,-6,edge);
    }else{
      poly(edge,[-3,5,2,4,dx+f+5,15,dx,17,dx-f-5,15]);
      poly(blue,[-2,5,1,5,dx+f+3,15,dx,16,dx-f-3,15]);
      poly(shine,[-1,5,1,5,dx+f+1,13,dx,14,dx-f-1,13]);
      line(0,7,dx,13,'#de833b');line(0,7,dx-f+1,13,'#de833b');
      for(const n of [-1,1]){
        dot(n*9,2,4,5,edge);dot(n*9,2,3,4,'#ff8138');
        dot(n*6,-6,4,4,edge);dot(n*6,-6,3,3,shine);dot(n*6,-7,1,1,edge);
      }
      dot(0,-1,9,9,edge);dot(0,-1,8,8,gold);box(-4,-7,7,2,shine);
      line(-4,5,4,5,'#f0843d');
    }
    for(const [x,y] of [[-5,-2],[0,2],[5,-2]]){dot(x,y,1.65,2,red);pt(x-1,y-1,'#ff9583');}
    ctx.restore();
  }
  function child(g,x,other,t){
    const {dot,box,line}=g,shirt=other?'#194c7c':'#da4338';
    dot(x-11,195,12,2,'#7046757a');
    box(x-14,188,4,7,edge);box(x-8,188,4,7,edge);
    box(x-14,194,5,2,shine);box(x-8,194,6,2,shine);
    box(x-15,181,11,9,shirt);line(x-6,183,x,181,shine,2);
    dot(x-10,176,6,6,edge);box(x-12,174,8,6,'#ffc193');box(x-7,175,1,2,edge);
    box(x-16,171,12,4,shirt);box(x-12,172,10,2,shirt);box(x-12,172,3,1,shine);
    line(x-14,180,x-22,178+Math.sin(t*3)*2,shirt,2);
    dot(x,182,3,3,edge);dot(x,182,2,2,'#eeac59');
    line(x-2*Math.cos(t*4),182-2*Math.sin(t*4),x+2*Math.cos(t*4),182+2*Math.sin(t*4),shine);
  }
  function scene(c,s){
    const g=view(c),{line,wire,box,dot}=g;
    const w=weather(s.t),f=keep((w-1.8)/3,0,1);
    g.ctx.drawImage(hills(s.sky),0,0);
    for(let i=0;i<3;i++){
      const x=(s.t*4+104+12*i)%(W+24)-12,y=40+i*7+Math.sin(s.t*.56+i)*2;
      const d=2+Math.sin(4*s.t+i)*1.6;
      line(x-4,y-d,x,y,edge);line(x,y,x+3,y-d,edge);
    }
    // 风向袋固定在杆顶，尾端受重力下垂。
    box(155,143,2,46,edge);dot(156,142,2,2,shine);
    let X=156,Y=146;
    for(let i=0;i<12;i++){
      const x=156+i*(1.2+1.35*f),y=146+i*(1.46-1.54*f)+Math.sin(s.t*5-i*.42)*i*.13;
      line(X,Y,x,y,i%4<2?red:shine,5-i*.22);X=x;Y=y;
    }
    const ax=53+s.x,ay=base-s.z,bx=257+10*Math.sin(s.t*.68),by=base-friendHeight(s.t);
    wire(211,base,Math.round(bx),by,4-f*3,'#523861d0');
    wire(53,base,Math.round(ax),ay,2+Math.min(17,s.len-Math.hypot(s.x,s.z)),s.sky?'#ffe8a6':'#6c3057');
    child(g,211,true,s.t);child(g,53,false,s.t);
    kite(g,bx,by,!s.skin,s.t+.7,f,1,.1*Math.sin(s.t*2.8));
    kite(g,ax,ay,s.skin,s.t,f,1,keep(.12*Math.sin(3*s.t)+s.vx*.01,-.45,.45));
  }

  function still(c,id,reveal){
    const g=view(c,128),{box,line,dot,ctx}=g;
    if(id==='ktfPrint'){
      g.grad(0,128,'#78c0e3','#fff4cc');
      cloud(g,190,81,1.45,0);cloud(g,29,55,1,0);
      for(let x=0;x<W;x+=9)box(x,116+Math.sin(x)*4,7,16,'#499385');
      g.wire(0,3,W,6,14,edge);
      for(const x of [89,259]){
        line(x,15,x,44,edge);box(x-5,8,11,17,edge);box(x-4,8,8,15,'#eea763');box(x-2,10,2,13,shine);
        kite(g,x,54,x>120,.2,.85,3);
      }
      if(reveal){
        box(138,36,72,60,edge);box(140,38,68,56,shine);
        for(const [x,y] of [[153,55],[175,74],[195,56]]){
          dot(x,y,9,9,red);dot(x-2,y-2,6,5,'#ef6453');
        }
        box(200,53,7,4,shine);
      }
      return;
    }
    if(id==='ktfTail'){
      g.grad(0,128,'#af694a','#d89457');
      for(let x=9;x<W;x+=38){box(x,0,2,128,'#945448');box(x+2,0,1,128,'#ecba6d');}
      box(29,11,297,105,'#f6deab');
      for(let i=0;i<12;i++)for(let k=0;k<4;k++)box(36+72*k,18+8*i,57-(k*i)%17,3,'#b89476');
      box(35,14,51,11,red);dot(58,74,29,25,edge);dot(60,71,27,23,'#856e80');dot(51,65,13,9,'#b7abb0');
      ctx.save();ctx.translate(127,56);ctx.rotate(-1.36);kite(g,0,0,0,.16,.8,6);ctx.restore();
      const w=reveal?40:13,x=231-w,y=61-w;
      box(x-2,y-2,w*2+4,w*2+4,edge);box(x,y,2*w,2*w,shine);
      box(x+3,y+3,w*2-6,w*2-6,'#fffef2');
      if(reveal){
        dot(230,60,25,24,'#ecad80');dot(230,44,25,18,'#8f7e7e');
        box(207,53,48,16,'#ecad80');box(210,59,40,2,edge);
        for(const X of [218,242]){dot(X,60,11,9,edge);dot(X,60,9,7,'#f6ffff');dot(X,60,2,3,edge);}
        line(224,74,230,77,edge);line(230,77,236,74,edge);box(214,84,34,11,blue);
      }else{dot(231,62,6,7,'#ecad80');box(224,59,14,4,edge);}
      g.wire(231,61+w,293,53,46-w*.5,shine);dot(294,55,7,6,shine);dot(294,55,5,4,'#bd8a66');return;
    }
    const wide=id==='ktfWide',open=wide&&reveal;
    g.grad(0,128,'#5c92bd','#8fc6dd','#dadfcf');
    cloud(g,wide?233:168,36,1.68,0);
    line(86,128,open?132:171,46,'#f4e7cc');line(246,128,open?221:177,69,'#f4e7cc');
    if(!wide){
      kite(g,172,21,0,.2,.52,5.6);
      kite(g,176,22,1,.17,.64,5.2);
      g.poly('#bd702f',[112,14,241,14,217,40,204,56,178,64,141,53]);
      g.poly(gold,[112,11,241,11,214,39,202,49,178,57,142,48]);
      for(const [x,y] of [[145,21],[176,41],[208,21]]){
        dot(x,y,10,10,red);dot(x-3,y-4,3,2,'#ff8e69');
      }
      if(reveal){
        dot(126,94,36,32,'#af624b');box(126,62,162,56,'#af624b');
        dot(126,95,34,30,'#efac7d');box(126,65,162,53,'#efac7d');
        dot(133,88,30,18,'#ffd0a9');box(131,70,19,36,'#ffd0a9');
        line(185,67,183,80,'#cb8066');line(190,69,188,88,'#cb8066');
        box(220,64,19,56,'#efdbb0');box(225,66,9,55,'#f8e6cb');
      }
      box(0,0,95,128,'#2f2c43');box(257,0,95,128,'#2f2c43');
    }else{
      kite(g,open?221:177,open?72:58,0,.3,.74,1.85);
      kite(g,open?132:171,open?37:45,1,.1,.74,1.85);
      for(let i=0;i<6;i++)dot(18+i*54,131+i%3*4,28,23,'#433452');
    }
    for(const y of [0,117]){
      box(0,y,W,11,'#242338');
      for(let x=6;x<W;x+=17)box(x,y+3,9,5,'#f5deb4');
    }
  }

  Q.portrait('一弯翘翅',g=>{
    for(let x=4;x<=28;x++){
      const y=7+Math.sin(x*.1-.23)*16;
      g.box(x,y,1,5,edge);g.box(x,y+1,1,3,'#efae59');
    }
    g.box(13,21,6,6,red);g.box(15,21,1,6,shine);
  });
  Q.portrait('对脾气的夹子',g=>{
    for(const x of [6,18]){
      g.box(x,5,8,23,edge);g.box(x+1,6,6,21,x===6?red:blue);g.box(x+3,19,2,10,shine);
      g.dot(x+4,14,3,3,edge);g.dot(x+4,14,1,1,gold);
    }
  });
  Q.portrait('篾子灯花',g=>{
    for(const [x,y] of [[16,9],[9,16],[23,16],[16,23]]){g.dot(x,y,6,6,edge);g.dot(x,y,5,5,gold);g.dot(x,y,3,3,shine);}
    g.dot(16,16,4,4,red);
  });
  Q.portrait('红泥萝卜章',g=>{
    g.dot(16,11,8,6,blue);g.box(5,11,22,10,edge);g.dot(16,21,11,7,edge);
    g.box(6,10,20,11,shine);g.dot(16,20,10,6,'#e55b40');g.dot(12,18,4,2,'#ff9186');
  });
  Q.portrait('空着的脚架',g=>{
    for(const x of [6,15,24]){g.line(15,9,x,25,edge,2);g.box(x-1,25,4,3,red);}
    g.box(9,5,15,6,edge);g.box(10,6,12,2,shine);g.line(21,10,26,15,edge,2);
  });
  Q.portrait('装口袋的绕线板',g=>{
    g.box(6,6,21,4,edge);g.box(6,22,21,4,edge);g.box(10,8,13,16,'#e49049');
    for(let i=0;i<5;i++)g.line(8,11+i*2,24,13+i*2,shine);
    g.line(24,19,28,28,red);
  });
  Q.portrait('半边小耳机',g=>{
    g.dot(16,16,11,12,edge);g.dot(16,16,8,10,'#daa585');g.box(5,16,9,11,blue);g.box(6,17,5,8,shine);
    g.box(22,16,7,5,edge);g.line(25,21,22,28,edge);
  });
  Q.portrait('棚里的小话筒',g=>{
    g.line(8,24,19,13,edge,4);g.dot(21,11,8,8,edge);g.dot(21,11,6,6,red);g.box(17,8,4,2,shine);
    g.line(4,29,8,26,edge,2);g.line(12,16,16,20,shine,2);
  });
  Q.portrait('耳朵上的小窗',g=>{
    g.dot(16,16,11,13,edge);g.dot(16,16,9,11,blue);g.box(10,10,13,13,shine);
    g.box(11,11,11,11,'#57bbdb');g.box(16,10,1,13,shine);g.box(10,16,13,1,shine);
    g.star(23,6,gold,3);
  });

  const files={
    ktfPrint:['stamp','左边金鱼拖着青扇子，右边燕尾叉开。两副黄纸上各三颗红点。','右上一颗缺了个角。半截萝卜印压过六回。','拿印子比比','收起印样'],
    ktfEye:['shade','棚子后头只拍到一小格，红点下面有道青边。','手指挡住青边，黄纸上的红点还在。','挡住下边试试','移开手指'],
    ktfWide:['next','铃响了两声，两片黄纸还叠在一起。','「飞得最高的」这半句话里，燕尾先往左上分开，鱼的青扇往右下滑。','放到说话那一格','退回车铃响时'],
    ktfTail:['zoom','尾巴上有一点白，下面留着一圈白线。','小窗里的人有副大眼镜。底下那个圈，将来正好能扣住绕线板。','凑近那点白','退远些看']
  };
  const echoes={
    penAir:'电波糖　「照片挂在风标下边了。风一来，我一抬头，就能看见两只一前一后地追。」',
    'abcMap-2':'卷边地图　「这样一看，地图上得再添根线。来，我帮你把两根都画到窗口外边去。」',
    'pawPin-9':'九号窗　「压尾巴那块石头还在。照片挪过来一点儿，空出半张报纸给小的糊。」'
  };
  function parseFlight(raw){
    if(!raw||typeof raw!=='object')return null;
    const s=starting();
    for(const [k,lo,hi] of [['t',0,600],['x',12,157],['z',12,157],['vx',-512,512],['vz',-512,512],['len',start,start+wrap*limit],['turn',0,limit]]){
      if(!Number.isFinite(raw[k])||raw[k]<lo||raw[k]>hi)return null;
      s[k]=raw[k];
    }
    s.turn=Math.floor(s.turn);s.skin=Number(raw.skin===1);s.sky=Number(raw.sky===1);
    return s;
  }
  function read(){
    const raw=S.guest?{}:S.tasks.ktf||{};
    const s=parseFlight(raw)||{...starting(),sky:0,skin:0};
    for(const k of ['photo','card']){
      const p=parseFlight(raw[k]);s[k]=p&&above(p)?p:null;
    }
    for(const k of ['step','stamp','shade','next','zoom'])s[k]=raw[k]===true;
    return s;
  }
  const names=['金鱼','燕子'],times=['晴天','傍晚'];
  const pressed=flag=>'aria-pressed="'+flag+'"';
  const tool=(action,label,val='',prop='')=>b('ktf'+action,label,val,'ktf-btn',prop);
  const primary=(key,label)=>b('ktf'+key,label,'','ktf-btn ktf-primary');
  const canvas=(id,label,h=H)=>'<canvas data-ktf="'+id+'" width="'+W+'" height="'+h+'" role="img" aria-label="'+label+'"></canvas>';
  const step=s=>s.step||S.quiet;
  const title=s=>times[s.sky]+' · '+names[s.skin]+'在上，'+names[1-s.skin]+'在下';
  function prize(s){
    if(!s.photo&&!s.card)return '';
    const p=s.photo||s.card;
    return '<strong>'+(s.photo?'留在手里的相片':'风标上挂的相片')+'</strong>　'+title(p)+
      canvas('print',title(p))+'<div class="ktf-row">'+
      (s.photo&&!home(s)?'收完线，就能挂上去。':'')+
      (s.card?a('penAir','去看风标')+a('abcMap-2','把照片捎给画地图的')+a('pawPin-9','送给窗边的人看看'):'')+'</div>';
  }
  function desk(s){
    if(S.guest)return '<figure class="ktf-shot">'+canvas('sample','左边的金鱼正追上右边的燕子')+'<figcaption>访客留影 · 晴天，西风。回校对席可以亲手放一回。</figcaption></figure>';
    return '<section class="ktf-wrap" aria-label="三点过江，放风筝">'+
      '<div class="ktf-row ktf-options"><span>左手牵</span>'+names.map((n,i)=>tool('Shape',n,i,pressed(s.skin===i))).join('')+
      tool('Sky',s.sky?'换晴天':'换傍晚')+tool('Step',S.quiet?'已减动 · 逐步':'逐步','',pressed(step(s))+(S.quiet?' disabled':''))+'</div>'+
      '<div class="ktf-field" role="application" aria-label="风筝场，方向上放一圈，下收一圈，右等一阵，空格拍照，P暂停" tabindex="0">'+
      canvas('live','西风吹向右，左边戴红领巾的人牵着你的线')+
      '<div class="ktf-meter"></div></div>'+
      '<div class="ktf-row ktf-controls">'+primary('Out','↑ 放线')+tool('In','↓ 收线')+tool('Wait','等风')+
      tool('Pause','起风')+primary('Snap','拍合影')+'</div>'+
      '<div class="ktf-note" role="status" aria-live="polite"></div>'+
      '<div class="ktf-row ktf-end">'+primary('Save','挂上风标')+tool('Again','重新放')+
      '<span class="ktf-link"></span></div>'+
      '<div class="ktf-instructions">点天空或用 Tab 选中。↑ 放、↓ 收、→ 等一阵，空格拍照，P 暂停。逐步时每按一次，风走一阵就停。</div>'+
      '<figure class="ktf-prize"></figure></section>';
  }
  function block(r){
    const id=r.id;
    if(id==='ktfFly')return desk(read());
    if(Object.hasOwn(files,id)){
      const [k,left,right,yes,no]=files[id],flag=read()[k],note=flag?right:left;
      return '<figure class="ktf-shot">'+canvas(id,note,128)+'<figcaption>'+note+'</figcaption><div class="ktf-row">'+
        (S.guest?'':tool('Flip',flag?no:yes,k,pressed(flag)))+a('ktfFly','去电台放风筝')+'</div></figure>';
    }
    if(!S.guest&&Object.hasOwn(echoes,id)){
      const p=read().card;
      if(p)return '<aside class="ktf-shot"><strong>本机留影 · '+title(p)+'</strong>'+canvas('gift',title(p))+
        '<div>'+echoes[id]+'</div><div class="ktf-row">'+a('ktfFly','换一片天再放一回')+'</div></aside>';
    }
    return '';
  }

  const select=(r,key)=>r.querySelector('[data-act="ktf'+key+'"]');
  let flight=null;
  function stop(){
    if(!flight)return;
    cancelAnimationFrame(flight.frame);flight.running=false;flight.frame=0;flight.left=0;
  }
  function guide(s){
    if(!s.turn&&!home(s))return '线正绕回板上。停在半路就按「等风」。';
    if(s.photo)return home(s)?'线到手了，看看这张合影。':above(s)?'能再拍一张，也可以直接把线收回来。':'底片在手。一圈一圈收回左边的线。';
    if(above(s))return '你的'+names[s.skin]+'超过去了！现在拍一张合影。';
    if(s.turn<3)return '左边是你的'+names[s.skin]+'。先放三圈，飞到另一只上面再拍。';
    if(s.len<start+wrap*s.turn-1)return '线才放出去，等它绷直。';
    if(weather(s.t)<3.5)return '旗尾垂下了。留着线，等风再来。';
    return s.turn===limit?'线都放完了，按「等风」让它慢慢飞上去。':'再放一点线，或等下一阵风。';
  }
  function update(F,note='',reprint=false){
    const {s,root}=F;
    scene(F.c,s);
    const diff=Math.round(s.z-friendHeight(s.t));
    const status=windName(weather(s.t))+'　'+s.turn+' / '+limit+' 圈　左边'+(above(s)?'较高':diff<-1?'较低':'快平了');
    if(F.status!==status){
      F.meter.textContent='西 → 东　'+status;
      F.status=status;
    }
    const text=note||guide(s);
    if(F.note.textContent!==text)F.note.textContent=text;
    if(!reprint)return;
    for(const el of root.querySelectorAll('[data-act="ktfShape"]'))el.setAttribute('aria-pressed',String(s.skin===+el.dataset.val));
    select(root,'Sky').textContent=s.sky?'换晴天':'换傍晚';
    select(root,'Step').setAttribute('aria-pressed',String(step(s)));
    const pause=select(root,'Pause');
    pause.hidden=!!step(s);pause.textContent=F.running?'暂停':'起风';
    select(root,'Snap').textContent=s.photo?'再拍张':'拍合影';
    const save=select(root,'Save');
    save.hidden=!(s.photo&&home(s));save.textContent=s.card?'换上这张':'挂上风标';
    root.querySelector('.ktf-link').innerHTML=s.card?a('penAir','去看风标'):'';
    const area=root.querySelector('.ktf-prize'),print=s.photo||s.card;
    const html=prize(s);
    if(F.html!==html||F.print!==print){
      area.innerHTML=F.html=html;F.print=print;
      const preview=area.querySelector('canvas');
      if(preview)scene(preview,print);
    }
  }
  // 当天窗比整篇文章矮时，尽量把两条线和刚按过的按键同时留在视野内。
  function show(F,button){
    const view=paper.getBoundingClientRect();
    let {top,bottom}=F.field.getBoundingClientRect();
    const include=el=>{
      const r=el.getBoundingClientRect();
      const t=Math.min(top,r.top),b=Math.max(bottom,r.bottom);
      if(b-t>view.height-10)return false;
      top=t;bottom=b;return true;
    };
    if(button&&!button.hidden&&!include(button))return;
    // 放、收、拍是连续动作。操纵区在屏内时不为新照片或提示挪动玩家的手指。
    if(button?.closest('.ktf-controls')){
      const bar=button.parentElement.getBoundingClientRect();
      if(bar.top>=view.top&&bar.bottom<=view.bottom&&top>=view.top-2)return;
    }
    include(F.root.querySelector('.ktf-controls'));include(F.note);
    include(F.root.querySelector('.ktf-end'));include(F.root.querySelector('.ktf-options'));
    if(top<view.top+4)paper.scrollTop+=top-view.top-5;
    else if(bottom>view.bottom-4)paper.scrollTop+=bottom-view.bottom+5;
  }
  function saveState(F){
    if(S.guest||!F||flight!==F)return;
    S.tasks.ktf=F.s;persist();
  }
  function hold(){
    const F=flight;
    if(!F?.running)return;
    stop();
    if(!S.guest&&F.root.isConnected&&here().id==='ktfFly'){
      update(F,'风停在这一刻。按起风或接着收放线。',true);saveState(F);
    }
  }
  // 实时和逐步都按同样的小步长走。离开、收起、失焦后不追算过去的风。
  function tick(now){
    const F=flight;
    if(!F?.running)return;
    if(!F.root.isConnected||S.hidden||here().id!=='ktfFly'||S.guest){stop();return;}
    if(document.hidden||dlg.open||step(F.s)){hold();return;}
    F.left+=keep((now-F.last)*.06,0,6);F.last=now;
    while(F.left>=1){integrate(F.s);F.left--;}
    if(F.returning&&home(F.s)){
      stop();update(F,'线收好了。'+(F.s.photo?'把这张挂到风标下吧。':'再放一次也行。'),true);
      saveState(F);return;
    }
    update(F);
    F.frame=requestAnimationFrame(tick);
  }
  function startWind(F){
    if(F.running)return;
    F.running=true;F.last=performance.now();F.frame=requestAnimationFrame(tick);
  }
  function run(F,key,val,button){
    const {s,root}=F;
    let note='',focus=null;
    if(key==='Shape'&&(val==='0'||val==='1')){
      s.skin=+val;note='左边换成'+names[s.skin]+'。'+(s.photo?'手里的相片还在。':'');
    }else if(key==='Sky'){
      s.sky=1-s.sky;note=times[s.sky]+'，风还是从左边来。';
    }else if(key==='Step'&&!S.quiet){
      stop();s.step=!s.step;note=s.step?'每动一下，风走一阵就停。':'下次放线，风就不停地吹了。';
    }else if(key==='Pause'&&!step(s)){
      if(F.running){stop();note='风停住了。'+guide(s);}else startWind(F);
    }else if(['Out','In','Wait'].includes(key)){
      const previous=s.turn;
      s.turn=keep(s.turn+(key==='Out'?1:key==='In'?-1:0),0,limit);
      F.returning=s.turn===0&&!home(s);
      if(step(s)||key==='Wait'){
        stop();nextWind(s);
        if(s.turn===0&&!home(s)&&s.photo)note='还有线没绕完，再等一阵。';
      }else if(!(key==='In'&&home(s)))startWind(F);
      if(previous===s.turn&&key==='In'&&home(s))note='线已经收好。'+guide(s);
      if(previous===s.turn&&key==='Out')note='六圈线都放出去了。'+guide(s);
    }else if(key==='Snap'){
      stop();
      if(above(s)){
        s.photo=parseFlight(s);
        note=s.turn?'拍到了！现在收回'+s.turn+'圈线，把合影带回来。':'拍到了！按「等风」把剩下的线绕回板上。';
        if(!S.sound.all)Q.audio?.camera?.();
      }else note='还没超过，没费底片。'+(s.photo?'上一张还在。':s.turn>=3?'按「等风」让它顺着下一阵风往上爬。':guide(s));
    }else if(key==='Again'){
      stop();Object.assign(s,starting());F.returning=false;
      note='线板回到手里了。'+(s.photo?'手里这张还在，拍得更好就换它。':s.card?'上回挂好的照片还在。':'换一只试试？');
    }else if(key==='Save'&&s.photo&&home(s)){
      stop();s.card=s.photo;s.photo=null;
      note='电波糖把合影挂好了。风标、地图和窗边各留了一张。';
      focus='.ktf-link [data-go="penAir"]';
    }else return;
    update(F,note,true);
    if(focus)root.querySelector(focus)?.focus({preventScroll:true});
    show(F,button);saveState(F);
  }
  function bind(c,s){
    const root=c.closest('.ktf-wrap'),field=c.closest('.ktf-field');
    const F=flight={c,root,field,s,meter:root.querySelector('.ktf-meter'),note:root.querySelector('.ktf-note'),
      running:false,returning:!s.turn&&!home(s),frame:0,left:0,last:0};
    field.addEventListener('click',()=>{field.focus({preventScroll:true});show(F,field);});
    field.addEventListener('keydown',e=>{
      if(e.ctrlKey||e.altKey||e.metaKey||S.hidden||dlg.open||S.guest||F!==flight)return;
      const key={ArrowUp:'Out',ArrowDown:'In',ArrowRight:'Wait',Enter:'Snap',' ':'Snap',p:'Pause',P:'Pause'}[e.key];
      if(!key)return;
      e.preventDefault();e.stopPropagation();
      if(!e.repeat)run(F,key,'',field);
    });
    update(F,'',true);
  }
  function hydrate(root){
    for(const c of root.querySelectorAll('canvas[data-ktf]')){
      const id=c.dataset.ktf,s=read();
      if(id==='live'&&!S.guest)bind(c,s);
      else if(id==='sample'){
        s.turn=4;nextWind(s);nextWind(s);nextWind(s);scene(c,s);
      }else if(id==='gift'&&s.card)scene(c,s.card);
      else if(Object.hasOwn(files,id))still(c,id,s[files[id][0]]);
    }
  }
  function action(key,val,button){
    if(!/^ktf[A-Z]/.test(key))return false;
    if(S.guest||S.hidden||dlg.open)return true;
    const id=here().id;
    if(key==='ktfFlip'&&files[id]?.[0]===val){
      const s=read();s[val]=!s[val];S.tasks.ktf=s;persist();refresh();
      select(paper,'Flip')?.focus({preventScroll:true});return true;
    }
    if(id==='ktfFly'&&flight&&flight.root.contains(button))run(flight,key.slice(3),val,button);
    return true;
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)hold();});
  window.addEventListener('blur',hold);
  window.addEventListener('pagehide',hold);
  Q.modules.push({block,hydrate,action,leave(){stop();flight=null;}});
})();
