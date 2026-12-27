// 栖川在线 · 第八桌。二〇一三年的纸帽、二〇一四年网友办喜事、旧带上的别家婚宴分开记。
(() => {
  'use strict';
  const A='纸拉花',B='转盘心',C='方糖碟',P='桃核',M='卷边地图',J='小半卷',I='小光圈',H='三块五',W='向晚',D='电波糖',T='水塔下',Y='燕尾夹',F='四号电池',G='照相丁',N='筷子笼';
  function page(id,site,author,time,title,text,options){
    Q.page(id,site,title,author,time,text,options);
    return (who,at,body,links=[])=>Q.reply(id,who||author,at,body,links);
  }
  for(const [from,to,label] of [
    ['hutpit-4','wedHat','那顶盛糖的尖帽，后来有人照着画了一桌'],
    ['mthHat-1','wedInvite','真有一桌可以点进去领喜糖'],
    ['vcrCopy-1','wedClip','后来又有人把两家办喜事的片子接成一家'],
    ['radio','wedCast','电台收了张请帖，怎么坐进收音机'],
    ['forum','wedDesk','第八桌还在　转一转小车，给网友分喜糖'],
    ['wedHat','wedInvite','第二年又有一对街坊来接话'],['wedHat','wedDesk','重开那一桌'],
    ['wedInvite','wedPaper','街坊传抄的请帖少了哪几个字'],['wedInvite','wedLive','当晚留下的几层楼'],
    ['wedInvite','wedDesk','去给还在等的街坊发糖'],['wedPaper','wedReport','年后有人来问酒席的价钱'],
    ['wedLive','wedCast','电台那头也留了底'],['wedReport','wedInk','拿到没剪过的桌牌'],
    ['wedClip','wedPic','找到带轮子的那张照片'],['wedClip','wedDesk','把送糖的小车推回来'],
    ['wedCast','wedCall','六年后，两人一起回电台'],['wedPic','wedInk','把八字翻过去看'],
    ['wedInk','wedCart','问那辆小车跟谁走了'],['wedCall','wedPair','晚报这回把两位都请来了'],
    ['wedPair','wedDesk','再给第八桌添个喜字'],['wedCart','wedDesk','推车去喜桌'],
    ['wedFlower','wedDesk','帮纸拉花分小包'],['wedRound','wedDesk','给转盘心试车'],['wedDish','wedDesk','方糖碟的茶车回来了']
  ])(Q.more[from]??=[]).push([to,label]);

  Q.people[A]={id:'wedFlower',ico:'star',sig:'把两个头分给相隔最远的人。',online:'收起剪刀，等胶水干',
    hobby:'给窗户剪花，拿喜糖纸试新折法',friends:[B,C,P,M],avatars:['2013 剪一串胭脂红','2015 两只歪嘴喜鹊','2021 窗花里的小茶车']};
  Q.people[B]={id:'wedRound',ico:'folder',sig:'坐稳，汤往这边转。',online:'把最后一张桌腿垫好',
    hobby:'修饭店转盘，听人隔着玻璃猜盘里哪只碗在响',friends:[A,C,N],avatars:['2013 玻璃底下的蓝螺丝','2014 八字拴着红丝带','2018 两只脚的方桌']};
  Q.people[C]={id:'wedDish',ico:'mail',sig:'倒茶之前，把你的杯子敲两下。',online:'早茶收笼，晚茶未开',
    hobby:'给茶点配小碟，收老店换下来的推车铃',friends:[A,B,T],avatars:['2013 粉边小方糖','2018 三个轮子一把茶壶','2021 碟上站了一只橘子']};
  Q.doorbell.wedFlower=['脚印踩得好圆，等我折起纸剪一剪。抖开有八个小圈，正好一桌，最边上这个留给你。','中间那块空地摆什么？','摆一顶朝天的纸帽子。我一直想看看尖顶朝下还能不能站得稳，后来发现要有人捧着才行。','hutpit-4','那天滚下台阶的那顶'];
  Q.doorbell.wedRound=['脚印在玻璃上往前走了一圈，回来还在我跟前。我索性拿颗花生搁在旁边陪它。','花生也转了一圈吗？','转过半圈就给夹走了。后半程坐这位置的是粒小花椒，你看，红红的，好像一盏小尾灯。','wedLive-2','那天摆上来的是这个'];
  Q.doorbell.wedDish=['你刚进门，茶杯先动了。我在车轮底下塞了一张纸，拿走它，杯子一路跟着人去窗口。','那车往哪里停？','最爱停在有糖吃的地方。前头一小块砖拱起来，茶壶跟车停住了，糖顺势就滚进你手里。','mthHat-1','还有位赶在天亮前来等糖'];

  const flower=page('wedFlower','home',A,'2013-09-20 13:07','谁愿意站到过道那边帮我扯一下',
    '中秋的红纸剩一条，我剪成一小叠。想着试试能拉到多长，左手捏着一头，右手把另一头送给隔壁。隔壁把纸捏好，说，行了，你走吧。我家就住这两扇门中间。',{skin:'lotus',tags:'纸拉花 红纸 剪窗花 中秋 过道'});
  flower(B,'2013-09-20 13:31','我在楼下捡到剩下来的红纸圈，一张桌上七只杯子，全有杯垫。');
  flower('','2013-09-20 14:02','又来一只杯子该怎么办？');
  flower(B,'2013-09-20 14:25','拿我的那只给他。我端着。');
  flower('','2014-09-28 08:17','把去年端着杯子的那个人请到家里来了。他两手捏着红纸，站在那头问，等会儿我往哪儿走。');
  flower('','2015-02-17 15:48','窗花剪了两只喜鹊，一只嘴歪一点，另一只也跟着歪。折在一起剪，想让它们各说各的真不容易。');
  flower(P,'2015-02-17 16:16','在他俩嘴巴中间塞粒瓜子试试。');
  flower('','2018-03-06 19:23','开始教隔壁的小孩剪。她把两头搁到台灯底下，一手按灯座，一手剪。早几年我怎么想不到呢。');
  flower('','2021-04-02 09:54','隔壁毕业了，把那盏压纸的灯送回来。灯罩开了一朵我没教过的花。');

  const round=page('wedRound','home',B,'2013-09-18 14:40','在一块圆玻璃下面看人夹菜',
    '店里有只转盘犯犟。没人碰它就好好的，谁一伸筷子，它往回退那么一点。我蹲到底下抬头看，红烧鱼隔着玻璃转得跟活的似的。',{skin:'sea',tags:'饭店 圆桌 玻璃转盘 转盘心 饭桌'});
  round(N,'2013-09-18 14:58','你等它游到哪头停。老停在同一个人面前的话，去看看他膝盖上有没有粘着一块糖。');
  round('','2013-09-18 15:23','你还真说着一半。一个线头勾住桌布底下的钉子，转半圈，拉紧了就往回缩。');
  round(A,'2013-09-20 13:49','那把钉子留点给我，过道里要挂一条东西，老借人家两根手指我不好意思。');
  round('','2014-10-12 14:52','头一次坐在上面等人转菜。每道菜到面前先听听响，旁边坐着的捅了我四回，说你再听就没了。');
  round('','2015-02-18 16:09','我负责贴窗花，俩鸟都贴反了。站外头看的人说得转过来，里头的人不让。');
  round(A,'2015-02-18 16:23','去把另一扇窗也打开。让它们见个面。');
  round('','2018-09-04 16:56','新接的活是两条腿的方桌。剩下两条是墙，老板说生意一好就没地方下脚，我说那好办，折起来。');
  round('','2021-03-30 12:29','把折桌安到自家门后了。打开先放茶，门铃一响，得赶在客人进来之前喝光。');

  const dish=page('wedDish','home',C,'2013-10-03 10:29','一只小碟配三块方糖',
    '店里发了条新围裙，前头俩口袋。师傅说左面放铅笔，右面搁开瓶器。我弯腰托起一盘茶，左边掉一块方糖，右边掉两块，围裙的前一位主人今天吃什么呢。',{skin:'lemon',tags:'茶车 方糖 早茶 围裙 小点心'});
  dish(T,'2013-10-03 10:47','你忘了上礼拜谁替你站半天。她下午刚刚排完歌，叫我给她带块糖。');
  dish('','2013-10-03 11:16','知道啦。我给她另包一份。口袋里那三块磨出一圈粉红，送它们到我头像上住。');
  dish(B,'2014-10-06 12:14','请你推车，轮子我都试过。左边那个跑起来有点偏，你在把上多压一根手指。');
  dish('','2014-10-11 23:13','今天头一回在上班的时候被请去坐下。以为自己哪里做错了。坐下才有人端出盘瓜子，让我说个好听的。');
  dish('','2015-05-09 10:44','带新人，先往车上摆两排空杯。推过后门不碰出响声算过关。自己推了一趟，先叫大家听了半段锣鼓。');
  dish('','2018-09-07 11:32','换下来的那辆小车少一只轮子。摆在后门挡风，路过的人往上头放了把茶壶。');
  dish(A,'2018-09-07 12:09','总得有个给茶壶坐的。下午我替它送两把椅子过去，凑一桌。');
  dish('','2021-03-31 10:08','现在守着条小茶窗。开窗第一件事，拿只橘子挡住那道自己往下掉的插销。第二件事，忍住别吃。');


  const hat=page('wedHat','radio',D,'2013-10-17 21:10','听众来信，怎么从屏幕里接一把喜糖',
    '有人说昨儿天刚亮打开网页，以为能领糖。有位摆花摊的说相机上那顶帽子滚下台阶，让人当碗装了糖。咱们晚上守机器这拨人，一听见剥糖纸的响动就来了。有没有能传到窗户这边的？',{
      board:'十点前随便聊',tags:'喜糖 纸帽子 桃核 纸糖碗 接糖 论坛婚礼',links:[['hutpit-4','花摊上看见的那一幕'],['mthHat-1','等糖的人几点起的']]});
  hat(M,'2013-10-17 21:17','是我是我。我的那包人家留了，信封上还给画了条回家的路。');
  hat(T,'2013-10-17 21:26','你在家里收信封，还得照着走一遍？');
  hat(M,'2013-10-17 21:32','我在家里也能绕远。厨房里有人拦路，先得交一颗。');
  hat(A,'2013-10-17 21:44','你们等着，我拿桌布描个大圆，把纸帽子倒着画在当间。来一个就在他跟前画颗糖。');
  hat(B,'2013-10-17 21:57','那收音机边上这位拿什么接？我手里连纸都没有。');
  hat(D,'2013-10-17 22:04','敲一下玻璃杯，左边的人往右递。别敲得我以为马上要报时了。');
  hat(I,'2013-10-18 05:38','帽子已经收好，画的那一只，你们拿去用吧。夹子画大些，免得糖从底下漏。');
  hat(P,'2013-10-18 06:41','花还压着呢。给我留块有花的糖纸，叠在里头，下回捧出来好闻。');

  const invite=page('wedInvite','forum',A,'2014-10-05 10:32','[请帖] 纸拉花跟转盘心要结婚啦，第八桌就摆在这一版',
    '去年说给大家画糖，到今天才画完。这回我俩自己办喜事，十一号晚上七点，栖川在线开第八桌。点进来有茶有喜糖，顺手领一颗，愿意说两句就留下来坐坐。红包功能嘛，我们版上压根没装，哈哈。',{
      board:'本地茶馆',tags:'论坛婚礼 线上婚礼 网上婚礼 喜糖 结婚请柬 第八桌 请帖 网友 婚宴 版聚',
      links:[['wedHat-4','一年前借的那顶纸帽'],['wedFlower-3','杯垫不够的那回']]});
  invite(B,'2014-10-05 10:34','进门先别急着恭喜。上回我拿纸杯垫贴在桌底试过，得让纸拉花坐我对面，不然吃着吃着就忍不住往她那头看。');
  invite(A,'2014-10-05 10:37','对面不行，我也看你，这一桌就得饿着两个。');
  invite(M,'2014-10-05 10:45','先替边上上班的人问一句，哪条街拐进去？');
  invite(B,'2014-10-05 10:57','网址上头拐。饭店里七桌，都是家里发的请帖。这一桌咱们在论坛坐，往下走两楼就能坐到你旁边。');
  invite(P,'2014-10-05 11:04','我要坐靠窗的，见缝插两枝。花另画，不能把夹在海报里的那对翻出来抖。');
  invite(C,'2014-10-05 12:19','老规矩我推茶车。隔着电脑我怎么推，先练练。');
  invite(J,'2014-10-05 12:51','有留影没有？我睡过一次午觉，错过半台晚会。');
  invite(A,'2014-10-05 13:06','留。只挂桌上的糖，大家露不露脸自己说。到得晚的，我替你把纸包好。');

  const cutting=page('wedPaper','press',W,'2014-10-09 07:31','新人给网友留一桌，报亭先收到一张红纸',
    '这周末有两位常在本地茶馆说话的街坊成亲。给城里网友的请帖很省地方，对折两折塞进一本书，外头写「第八桌」，展开还有四个小字。拿到的人别只读封面。',{
      board:'晚报亭',tags:'论坛婚礼 请帖 第八桌 电子喜帖 喜糖 婚礼 纸拉花',
      detail:'茶馆版小帖转印\n十月十一日　晚七点　第八桌\n内折　栖川在线\n只在帖子里摆。请不用查饭店门牌。',links:[['wedInvite','版上原帖']]});
  cutting(H,'2014-10-09 07:54','先声明我没把四个字剪下去。我拿枚书签压着，让人一推就能展开。');
  cutting(A,'2014-10-09 09:06','书签背后的画还在么？我写八的时候手抖，画出来上头那个圈只有半粒花生大。');
  cutting(H,'2014-10-09 09:22','在，上下两个圈，我打远处看就以为是个拎手。');
  cutting(C,'2014-10-09 11:20','方才有人让我记一张桌牌，说第八桌的糖单包一份。我记在新换的围裙上了。');
  cutting(B,'2014-10-09 12:07','那包里面是我俩描过的纸样。帮忙搬到后头，借你们柜台的电脑，两分钟就好。');
  cutting(C,'2014-10-09 13:16','左边那个键又翘起来了，来前给我打个招呼，我拿胶布给粘住。');
  cutting(J,'2014-10-09 18:43','我去借小相机。用不着挤，谁也别把你那围裙扯掉了，上次人一多我就找不见糖。');
  cutting(P,'2014-10-10 06:22','给电台一张。值班这帮人先听见声音后摸到糖纸，回头又要写信。',[['wedHat','去年半夜等到什么时候']]);

  const live=page('wedLive','forum',B,'2014-10-11 18:51','[婚礼进行中] 第八桌先上茶，八点回来收碟子',
    '借前台机器发一帖。纸拉花她爸把那一长串剪纸挂起来了，我去扶梯子。先端壶热的。纸帽子往桌心一搁，等我回来分，千万别从最底下抽。',{
      board:'本地茶馆',tags:'论坛婚礼 直播 发喜糖 网上吃席 网友聚会 婚宴 七桌 八桌 晚七点',
      links:[['wedInvite','桌子给谁留的'],['wedPaper','谁在收红纸帖']]});
  live(M,'2014-10-11 19:00','八桌准时到！顺着上次信封那条线画了把椅子，垫子还没画，凑合坐。');
  live(A,'2014-10-11 19:02','先给各位摆一碟瓜子。画图的人饿了，我把画歪的两颗自己先吃掉。');
  live(C,'2014-10-11 19:09','第八桌的牌子倒在车上，怎么找不着这张桌？从里头走到外头七张，一个个数过来的。');
  live(M,'2014-10-11 19:11','你站哪儿打字呢？坐下，脚边就是。');
  live(C,'2014-10-11 19:13','…………人已经坐下了，车也停下了。有人叫我给各位说句好听的，早生贵子，我先别笑。');
  live(P,'2014-10-11 19:17','举一束！新郎新娘低头，拉花垂下来了。我在楼上撒的花瓣谁给扫一下。');
  live(J,'2014-10-11 19:24','拍到了。不见人，只有八，往门外跑了两步又给拽回来了。');
  live(B,'2014-10-11 20:05','关门晚了五分钟，大家碟子都留着吧。有一个人面前放了十六颗，我就不说是谁了。');

  const report=page('wedReport','press',W,'2015-01-11 08:04','问一桌包几个人。有人拿张糖纸来打听饭钱',
    '去年十月有两位网友办喜事，读者拿了张背面抄着「七送一」的糖纸，要照着去订酒席。她说楼上八张桌子都坐满了，还有一个推茶车的绕了半天才找到座位。',{
      board:'来信问价',tags:'办酒席 七送一 论坛婚礼 喜糖纸 饭钱 第八桌 纸条',links:[['wedLive-3','推车的当时怎么说'],['wedPaper','报上转印的小帖']]});
  report(H,'2015-01-11 08:26','我把那张东西翻过来。「七送一」底下有个头，头上长两个尖角。你们饭店的招牌也长角？');
  report(C,'2015-01-11 11:14','楼上加窗边两张能放七桌。往后通厨房，真摆第八张的话，负责端汤的得从你膝盖上过去。');
  report(A,'2015-01-11 12:08','那张帖我也画过角。你看看是不是尖顶上有个夹子，边上有两颗糖。');
  report(H,'2015-01-11 12:36','有一条小尾巴，圆耳朵，像个戴帽子的小牛。');
  report(B,'2015-01-11 13:47','我怕你们捡到了我写的。我们那会儿去买牛奶糖，七颗送一颗。价钱抄到一张试纸上，后头拿去画桌。');
  report(W,'2015-01-11 14:06','那位说她拿的是复印出来的。原来的哪一面朝上她没见过。');
  report(B,'2015-01-11 16:48','我回去把糖盒找出来，别白拿纸跑。我打算跟亲戚借一个够大的袋子。');
  report(A,'2015-01-11 16:55','你拿我屋里那个针线匣看看。糖吃完了，盒里现在是你的六颗替换扣。');

  const clip=page('wedClip','radio',J,'2015-01-13 17:23','请别把沙发上捡眼镜那一截配给茶车',
    '剪周末街坊闲话。前头问我，老录像里头黑多久算换了一家？我讲我去拿个眼镜就换了一家结婚。后头紧跟一段玻璃杯碰声，听起来像我拿着眼镜就赶到第八桌了。',{
      board:'借麦试声',tags:'电台 婚礼 小半卷 录音 旧录像 眼镜 片尾 茶车 第八桌',links:[['vcrCopy-1','二〇一二年就说过的旧事'],['wedLive-7','后来拍的这回']]});
  clip(D,'2015-01-13 17:31','还没播，前面的是旧带闲话，后面是新茶会。我来接一句报日子。');
  clip(F,'2015-01-13 18:02','你那天来问我妈那盘带，自己看的那家结婚怎么也给牵上了？');
  clip(J,'2015-01-13 18:28','听众拿两句剪在一张纸上面，好像都是我们家摆的酒。替我分开念啊。');
  clip(T,'2015-01-13 18:40','我来念行不行？上回叫错过一个姓，这回人名全不念，念月份我在行。');
  clip(D,'2015-01-13 19:13','记着，旧的那段只知道他哪年说过话，谁也不知道人家办酒是哪月。新的是去年十月。');
  clip(C,'2015-01-13 21:04','那一声不是杯子碰杯子。车把敲在前台，找零的碟子里有一根钢勺，颠起来了。');
  clip(J,'2015-01-13 21:39','你把聊天里这句留给节目吧。我那截片子开头只扫到八的下半个圈，还以为是枚戒指。');
  clip(C,'2015-01-14 10:15','随便用。这一声我能推给你们听第二回，就是得先去前台把那根钢勺借来。');

  const cast=page('wedCast','radio',D,'2015-01-17 21:30','周六听桌子，第八桌的座位在音箱哪边',
    '一阵轱辘响，钢勺碰一下碟边，接着有人打字。今晚请两位刚过完头一个元旦的街坊，来讲他们那一桌怎么收的碗。想领糖的请听纸响。',{
      board:'今夜来客',tags:'第八桌 边听边聊 喜糖纸 声音 论坛婚礼 音箱 电台',
      detail:'节目单　第一节旧带，旧带说完报时。\n第二节，二〇一四年十月十一日。送茶车，柜台边，敲键盘。背景声由方糖碟在空店里重推一次。',links:[['wedClip','钢勺借到没有'],['wedReport','写着七送一的糖纸']]});
  cast(B,'2015-01-17 21:33','我正拆纸，你们听见哪边响？我手在桌子底下，先给对面那位留一颗。');
  cast(A,'2015-01-17 21:36','不用拆了，隔着话筒我看见你把花生味那颗藏进袖子了。');
  cast(M,'2015-01-17 21:42','耳机左边听见响了一下，右边老在笑。');
  cast(T,'2015-01-17 21:48','右边是我。念完日期往边上让，脚底正好踩到人家拖了半天的那条红纸。');
  cast(A,'2015-01-17 21:53','碗是糖纸画的，网里谁拿走一颗，碗里就空一格。我拿铅笔偷偷往里添，一直添到收桌也没空。');
  cast(C,'2015-01-17 21:57','我一领十六颗。那个键粘住了，按下去再也没起来。');
  cast(B,'2015-01-17 22:05','你可算自己说出来了。糖纸没十六张，我拿一张剪成小格子，都是你的。');
  cast(D,'2015-01-17 22:09','留到下回有空，请你俩把那只糖盒带来。有人问牛角画在哪面。');


  const photo=page('wedPic','pic',G,'2018-09-08 10:03','要换轮子的那辆小车，四年前还长着桌号',
    '一张拍糊的八字。方糖碟拿车把下头那圈红布来问我，是不是我把桌牌往车上靠过。照相那天我在柜台右手边拍一只半满的杯子，牌子已经在车上了。',{
      tags:'第八桌 茶车 轮子 论坛婚礼 喜糖 糊片 桌牌 数字八',links:[['wedLive-7','那天有人也拍到过'],['wedDish-6','哪一只轮子不见了']]});
  photo(C,'2018-09-08 10:24','谢谢！那块红布是我垫的，推过去一路碰车把。牌子歪倒是我自己摆回去的。');
  photo(J,'2018-09-08 10:53','我那张看见一只手。冲上来扶一下，手边露了一撮红，没拍到是袖口还是布。');
  photo(A,'2018-09-08 11:08','我把画好的八塞在糖纸样子里，上面写着给第八桌。伙计是连袋子一起搬走的吗？');
  photo(C,'2018-09-08 11:32','开门前有人给我的一只红纸袋，说八桌专用。我看见里头字朝上，拿出来当了桌牌。');
  photo(N,'2018-09-08 12:20','你们往后别拿硬纸板画糖，真桌牌三块钱一张，照着剪多像啊。');
  photo(B,'2018-09-08 13:12','那张背面有没有一只奶牛？我找了三回也没在针线匣子里见着它。');
  photo(C,'2018-09-08 13:44','我收车时把红布拆下来，跟早茶时刻表夹在一起。一早去翻，先别拿盒子砸扣子。');
  photo(G,'2018-09-09 07:34','补一个小地方。照片里有四只轮子，第四只扭到车肚子下面，得从底下一排杯子的缝里看。');

  const inkPage=page('wedInk','press',H,'2018-09-10 07:24','一张桌牌两头用，七送一送的是奶糖',
    '茶点铺里找着一块硬纸。那位拿复印纸来的大姐早不惦记当年的饭钱了，今天来报亭，说帮我把小时候那颗牛奶糖画得像点。她认得牛的角，角上少一道黑花。',{
      board:'报亭收件',tags:'喜糖纸 第八桌 七送一 牛奶糖 桌牌 折起来 茶车',
      detail:'方糖碟借来的一张原样\n朝外一面，八，上小下大。下折一行「请把纸样送到前台电脑」。背面歪着一只画了角的牛，七颗送一颗。\n拿去复印时，只印到背面价钱和半只牛。',links:[['wedPic-4','怎么当上桌牌的'],['wedReport-6','四年前那张糖纸的来路']]});
  inkPage(A,'2018-09-10 09:23','我手里的红纸软，画着画着透了，拿这块硬的垫底。我记得还在最下头写过给谁。');
  inkPage(C,'2018-09-10 10:18','当时帮人复印糖纸，这一块背朝上跟着过了一回机。后来我又把底下那行朝后折，当脚撑着。哎呀，最该念的偏给我折进去了。');
  inkPage(B,'2018-09-10 11:21','第一次我还以为家里人多喊了一桌，跑回去看谁没凳子坐。坐着的都说够，我那个位子让我舅坐了。');
  inkPage(W,'2018-09-10 12:20','给读者回了电话，她说难怪跟别家问同样的价钱，人家问她几斤起。');
  inkPage(M,'2018-09-10 12:52','桌子画得转个弯，剩下的半只牛我拿来画门牌。我家门前拐两下，正缺个人带路。');
  inkPage(A,'2018-09-10 13:41','等我重画一份，路给你，牛角给大姐。');
  inkPage(C,'2018-09-10 14:16','时刻表还我啊，这两个月早茶早了半个钟头，路上人老等。');
  inkPage(H,'2018-09-10 15:29','送回去啦，顺道在最后一笼芋饺前赶到。还剩四个，正好和那位大姐一人两个。');

  const call=page('wedCall','radio',C,'2021-04-03 11:18','电台早茶窗，车来之前谁先坐好',
    '约了当年把第八桌塞给我的两位。一晃眼七个年头快过完，人家开始给小孩上剪纸课。我那辆跑偏的车也重新上路，今早推到话筒跟前，四个轮子都在。',{
      board:'窗边电台',tags:'早茶窗 第八桌 纸拉花 七年 喜糖 论坛婚礼 茶车',
      detail:'短讯　录制在早茶收市后。桌旁的旧杯、茶车和糖纸交还三位本人。\n留有四张空白糖纸，画什么各位自己点。',links:[['wedCast-8','上回约糖盒那天'],['wedInk-2','我把那行字折到哪儿了']]});
  call(D,'2021-04-03 11:26','话筒放低了，你们把杯子放稳。车头那个会响的东西离我远些。');
  call(B,'2021-04-03 11:29','旧盒带来了。花生味的没有，扣子有六颗，想听哪颗在里头滚？');
  call(A,'2021-04-03 11:34','他一上来要把里头的扣子全倒掉，我说你让它们响两下。裤腰上缺那一颗才不用回去找。');
  call(P,'2021-04-03 11:41','我点花纸，剪一小枝满天星。旧花不动，给我如今卖的花盆贴个样。');
  call(M,'2021-04-03 11:48','来张能走折线的，最好两头带个点，左头搁我家，右头搁放糖的碗。');
  call(J,'2021-04-03 11:52','我要有两排小孔的。拿手一卷，给我那只空片盒添点东西。');
  call(D,'2021-04-03 11:57','还剩一张，给一直站在车后那一位。他连自己坐哪儿都得找人问。');
  call(C,'2021-04-03 12:04','这回我先挑。画只带把的杯子吧，我把左手伸过去，朝这边递就能端住。');

  const pair=page('wedPair','press',W,'2021-04-08 07:53','当年请网友吃喜糖的人，现在在门板上吃早茶',
    '原来折叠桌藏在门背面。人来先敲门，里面的人先移走两杯茶，再收起桌板把门打开。纸拉花说，这样一来，来客总要问你们怎么这么久才来，让她想起当年那位推车的。',{
      board:'街坊近况',tags:'网友结婚 夫妻小店 论坛婚礼 七桌 家里 折叠桌 喜糖',
      links:[['wedRound-8','折桌做出来以后'],['wedCall','两个人上广播']]});
  pair(B,'2021-04-08 08:47','桌铰链是往上收的。纸报写成放下也成，这两天我就照报上的说法做个能放下的。');
  pair(A,'2021-04-08 09:18','麻烦你别。我手边还有张四年前的剪报，人家说两口子每个月都该出去走一圈，你也照着办。');
  pair(W,'2021-04-08 09:45','我改网上这行。纸报勘误给留个位置，月底再来拍一次桌面，别又让我站楼梯口等。');
  pair(B,'2021-04-08 11:02','下个月还摆一回第八桌吗？好些人的地址都不知道了。');
  pair(M,'2021-04-08 11:15','论坛老地方留着呢，糖就放在这一层上头，我点回来自己捡。');
  pair(C,'2021-04-08 12:07','千万别托你舅给送。他记得七桌，把我这桌直接跳过去了。');
  pair(P,'2021-04-08 14:09','我不留新地址。把两朵小花摆上，我认得。');
  pair(A,'2021-04-08 18:42','那好，我找几张包糖的纸试试。往后要是有新来的，也能把那张桌转起来。');

  const cartPost=page('wedCart','radio',B,'2021-05-14 19:43','小车进录音间，掉的那个轮子现在还偏不偏',
    '应电台的要求，把轮子的事补上。柜子底下拾一只，另外三只照着配。打个弯就往左拐的毛病，最后拿两片硬纸垫好。纸上画的是人家婚礼上捡喜糖的纸帽。',{
      board:'节目回音',tags:'茶车 轮子 第八桌 糖纸 论坛婚礼 纸帽子',links:[['wedPic','老车右底那一角'],['wedHat-7','帽子照着画就行']]});
  cartPost(C,'2021-05-14 20:02','原来的小轮我留了一个当门铃。有人一推，里面几颗小珠就撞起来。');
  cartPost(D,'2021-05-14 20:34','借我的那只铃，录完带子放在装茶叶的小盒里。你开盖之前提防它滚出来。');
  cartPost(B,'2021-05-14 20:56','给网友看的那辆我想加个短把手。推到窗边停一停，别一转到底，叫人来不及伸手。');
  cartPost(T,'2021-05-14 21:18','要倒回去也方便。小时候错过一碗酒酿圆子，我等了一整圈，回来只剩三颗。');
  cartPost(A,'2021-05-15 09:03','画四个位子就行。点了花、路、胶片和杯子的那几位，正好一人一个。');
  cartPost(M,'2021-05-15 09:25','我想跟桃核换至窗口，图纸对着光才好描。');
  cartPost(P,'2021-05-15 10:33','我在窗台摆了花。等你来，连花带我一块儿往边上挪挪。');
  cartPost(C,'2021-05-15 11:29','你俩挨着坐，我靠壶。壶往我这边转的时候可以吱一声，省得我又跑出去找它。');

  const desk=page('wedDesk','forum',A,'2023-08-17 10:18','论坛婚礼 · 今天给第八桌补喜糖',
    '当年自己画糖，一坐坐到八点多。今天我坐着吃，车把借给你，把四张点过的糖纸挨个送到座上。想从谁开头都行，左右转。给最后那张合照挑一样装饰，剪下来我就留在这里。',{
      board:'本地茶馆',tags:'论坛婚礼 论坛婚理 论坛婚礼游戏 婚礼派糖 结婚 网婚 喜糖 发喜糖 送喜糖 喜唐 排桌 第八桌 线上婚礼 喜帖',
      links:[['wedInvite','重看当年的请帖'],['wedCall-4','几位点了什么糖纸'],['wedInk','第八桌究竟在哪儿'],['hutpit-4','那顶真正装过糖的帽子'],['mthHat-1','来领糖的第一位'],['vcrCopy-1','旧带里更早的一家']]});
  desk(B,'2023-08-17 10:23','转把手之前先把茶壶放稳。我拿了一小截橡皮，贴着这回不会滑。');
  desk(P,'2023-08-17 10:29','我的花已经装进书签。今天要的那份拿糖纸剪就成，小小白白的，一枝上头一簇。',[['hutpit-6','旧年的两枝花收在这儿']]);
  desk(M,'2023-08-17 10:55','我见过的最短一条路，从这只手走到嘴巴。还是给我画弯一点，让我多看两眼吧。');
  desk(J,'2023-08-17 11:04','两边的小孔都留着，里头那格最好能照到你们两个。');
  desk(C,'2023-08-17 11:12','原来替别人斟茶，今儿坐下慢慢喝。杯子的把手别给我折进去。');
  desk(A,'2023-08-17 12:13','合影只照桌面和那架装过糖的车。谁也不用写名字，记着自己推过哪一段就好。');
  desk(D,'2023-08-17 12:51','收到以后我得问一句，往玻璃杯上敲的声音能不能留？');
  desk(B,'2023-08-17 13:34','你听见那两下呀？是我俩碰杯。这回没隔话筒，也没隔人。');


  const ink='#2e1b36',wood='#683042',oak='#a5533c',tan='#de8351',gold='#ffbd48',lemon='#ffe292',cream='#fff4cd',white='#fffeef',red='#bb2440',rose='#f24b51',pink='#ff9d82',plum='#76244a',night='#413667',blue='#345389',aqua='#5fb1c9',lake='#1b7977',mint='#8ad39a',leaf='#d6e777';
  const wrap=[mint,gold,aqua,pink],stops=[P,M,J,C],sweets=['满天星','绕弯小路','电影胶片','带把茶杯'],decor=['红灯笼','纸拉花','双喜鹊'];
  const wishes=['新花给我一枝，剪得小小的，贴得住花盆。','从我家走到糖碗，中间得拐两个弯。','两边都有孔。对着亮，能看见一格一格的。','给我这壶茶找个伴，伸两个指头就端得住。'];
  const thanks=['正合适。拿回去贴在盆口，小苗还没发芽先有了花。','一头是家，一头是糖。我拿铅笔添了个小报亭，路还能再长一点。','把空格朝你们俩一举，咔，今天的片子有了头一格。','杯把朝我了。今天换我坐着，让车自己找人去。'];
  function card(g,x,y,w,h,col,rim=ink){
    g.box(x+1,y,w-2,h,rim);g.box(x,y+1,w,h-2,rim);g.box(x+1,y+1,w-2,h-2,col);
  }
  function oval(g,x,y,r,h,col,rim=ink){g.dot(x,y,r,h,rim);g.dot(x,y,r-1,h-1,col)}
  function print(g,x,y,k){
    const {box:b,line:l,dot:d,star}=g;
    if(k===0){
      for(const [a,z] of [[-5,-1],[0,-5],[5,-2]]){l(x,y+7,x+a,y+z,lake,2);d(x+a,y+z,3,3,white);star(x+a,y+z,gold,1)}
      b(x-2,y+4,6,2,red);
    }else if(k===1){
      l(x-7,y+5,x-2,y,lake,2);b(x-2,y,6,2,lake);l(x+3,y,x+6,y-4,lake,2);
      oval(g,x-6,y+5,3,3,red);oval(g,x+6,y-5,3,3,white);
    }else if(k===2){
      card(g,x-8,y-6,17,13,night);for(let a=-6;a<8;a+=4){b(x+a,y-5,2,2,white);b(x+a,y+4,2,2,white)}
      b(x-6,y-2,5,5,gold);b(x+1,y-2,5,5,mint);
    }else{
      oval(g,x+5,y,4,4,white,wood);d(x+5,y,2,2,pink);oval(g,x-2,y+5,8,2,white,wood);
      card(g,x-7,y-3,11,9,white,wood);b(x-6,y-2,9,2,oak);l(x-2,y-4,x-4,y-7,white);
    }
  }
  function sweet(g,x,y,k){
    const {poly:p,box:b}=g;
    for(const a of [-1,1]){
      p(wood,[x+a*7,y,x+a*20,y-9,x+a*20,y+10]);
      p(wrap[k],[x+a*9,y,x+a*19,y-7,x+a*19,y+8]);
      b(x+(a>0?12:-18),y,6,1,cream);
    }
    card(g,x-11,y-10,23,21,wrap[k],wood);b(x-9,y-9,19,1,white);print(g,x,y,k);
  }
  function bird(g,x,y,i){
    g.line(x-9*i,y+6,x-3*i,y,ink,3);oval(g,x,y,6,5,white);g.dot(x+3*i,y-4,4,4,ink);g.pt(x+4*i,y-5,white);g.box(x+6*i-1,y-3,4,1,gold);g.dot(x-2*i,y,4,3,blue);
  }
  function lantern(g,x,y){
    g.box(x-1,y-13,3,11,wood);oval(g,x,y,11,9,red,wood);g.dot(x,y,8,8,rose);g.dot(x,y,4,8,pink);g.box(x-4,y-10,9,2,gold);
    g.box(x-4,y+8,9,2,gold);g.box(x-1,y+10,3,6,red);g.box(x,y+10,1,6,lemon);
  }
  function cart(g,x,y){
    for(const a of [-10,10])oval(g,x+a,y+6,4,4,gold);
    card(g,x-15,y-4,31,10,tan);g.box(x-12,y-1,25,3,red);g.box(x-17,y-7,35,4,wood);g.line(x-15,y-6,x-19,y-12,ink,2);
    oval(g,x,y-10,6,5,cream);g.box(x-2,y-16,5,3,red);g.line(x+4,y-9,x+10,y-13,white,2);
  }
  const faces=[
    g=>{for(const a of [6,16,26]){g.poly(wood,[a,3,a+6,16,a,29,a-6,16]);g.poly(rose,[a,6,a+5,16,a,26,a-5,16]);g.star(a,16,lemon,2)}},
    g=>{bird(g,9,16,1);bird(g,23,16,-1);g.star(16,6,red,3)},
    g=>{card(g,1,3,30,25,red,wood);g.box(5,6,22,17,lemon);cart(g,16,20)},
    g=>{oval(g,16,16,14,11,aqua);oval(g,16,16,9,8,blue);g.line(11,20,20,11,cream,2);g.star(23,9,white)},
    g=>{for(const y of [9,21]){oval(g,16,y,9,8,red);g.dot(16,y,5,4,cream)}g.line(5,17,26,16,rose,2);g.box(14,14,5,5,gold)},
    g=>{for(const x of [6,23])g.box(x,16,4,13,wood);card(g,2,10,28,9,tan);g.box(4,11,24,2,lemon);g.line(12,9,12,4,white,3);g.box(8,7,9,2,red)},
    g=>{oval(g,16,21,14,7,white);g.dot(16,20,11,4,pink);card(g,9,8,14,14,white);g.box(10,18,12,3,pink);g.star(21,7,red,2)},
    g=>{cart(g,16,19);oval(g,16,26,4,4,gold);g.star(23,4,red)},
    g=>{oval(g,16,23,14,5,white);oval(g,16,15,10,9,gold);g.line(16,7,20,3,lake,2);g.dot(22,4,4,2,mint);g.star(12,12,white)}
  ];
  [A,B,C].forEach((who,i)=>Q.people[who].avatars.forEach((s,j)=>Q.portrait(s.slice(5),faces[i*3+j])));
  const pos=[[69,53],[179,53],[195,104],[53,104]];
  function banquet(g,s,framed){
    const {box:b,dot:d,line:l,poly:p,star,wire}=g;
    g.grad(0,178,night,plum,red);b(11,5,226,76,wood);b(14,7,220,72,blue);
    for(let i=0;i<39;i++)star(17+i*53%217,11+i*11%57,lemon,i%2);
    for(let i=0;i<18;i++){
      const x=14+12*i,y=35+i*13%22;b(x,y,11,78-y,night);
      for(let r=0;r<3;r++)b(x+2,y+3+r*6,3,3,i%3?gold:pink);
    }
    for(const a of [0,232]){b(a,0,16,118,red);b(a+4,0,5,116,rose);b(a,52,16,6,gold)}
    wire(1,3,246,3,19,wood);
    for(let i=0;i<17;i++)d(6+i*15,4+Math.round(18*Math.sin(i*Math.PI/16)),2,2,i%2?gold:cream);
    const k=framed?s.gift:s.frame;
    if(k===0){lantern(g,29,22);lantern(g,218,22)}
    if(k===1)for(let i=0;i<15;i++){const x=18+i*15,y=13+Math.round(19*Math.sin(i*Math.PI/14));p(i%2?rose:gold,[x-7,y,x,y-9,x+8,y,x,y+11]);star(x,y,cream)}
    if(k===2){bird(g,86,28,1);bird(g,162,28,-1)}
    b(0,130,248,48,wood);for(let i=0;i<6;i++)b(0,131+i*8,248,1,oak);
    d(124,142,99,21,ink);d(124,107,92,45,red);b(32,88,185,27,red);
    for(let i=0;i<7;i++){const x=41+26*i;wire(x,122,x+12,128,7,gold);b(x,112,6,26,plum)}
    oval(g,124,86,95,50,lemon);oval(g,124,86,91,47,red,wood);oval(g,124,85,59,30,pink,rose);
    for(const [i,[x,y]] of pos.entries()){
      oval(g,x,y,23,12,cream,wood);d(x,y,19,9,white);b(x+22,y-5,2,17,gold);b(x+25,y-5,2,17,gold);
      if(s.sent&(1<<i))sweet(g,x,y,i);
      else print(g,x,y,i);
      if(!framed&&s.stop===i){p(lemon,[x-7,y-24,x+7,y-24,x,y-15]);star(x,y-27,white)}
    }
    p(wood,[93,70,155,70,125,110]);p(gold,[96,71,152,71,125,107]);
    for(let i=0;i<5;i++)b(111+i*6,78,3,8,red);
    oval(g,124,70,31,11,white,wood);d(124,70,28,8,plum);
    for(let i=0;i<4;i++)d(105+i*12,68+i%2*5,6,5,wrap[i]);
    for(const y of [79,91]){oval(g,124,y,8,7,red,wood);d(124,y,4,3,lemon)}
    const [x,y]=pos[s.stop];
    if(framed){cart(g,124,158);bird(g,81,150,1);bird(g,167,150,-1)}
    else cart(g,x<124?24:224,y<80?76:139);
  }


  const cv=(mode,label)=>'<canvas width="248" height="178" data-wed="'+mode+'" role="img" aria-label="'+label+'"></canvas>';
  const valid=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
  const achieved=t=>t.wed?.done===true&&valid(t.wed.gift,2);
  function read(){
    const t=S.guest?{}:S.tasks.wed||{};
    return {stop:valid(t.stop,3)?t.stop:0,sent:valid(t.sent,15)?t.sent:0,pick:valid(t.pick,3)?t.pick:-1,
      frame:valid(t.frame,2)?t.frame:0,done:achieved({wed:t}),gift:valid(t.gift,2)?t.gift:0,
      day:Q.recordedDay(t.day)};
  }
  // 按照相丁的柜台取景重画。先画最里面的脚轮，透过下层茶杯能看见一点金边。
  function cartPhoto(g){
    const {box:b,line:l,dot:d,wire,poly:p,star}=g;
    g.grad(0,178,night,plum,rose);
    for(let i=0;i<8;i++){
      const x=i*32;b(x,0,30,114,i%2?plum:wood);b(x+3,0,2,110,red);
      wire(x,5,x+32,5,10,lemon);
    }
    for(const x of [20,133,227])lantern(g,x,17);
    b(0,94,248,84,oak);
    for(let i=0;i<6;i++){
      b(0,97+i*16,248,2,wood);
      for(let j=0;j<5;j++)b((i%2?24:0)+54*j,99+i*16,2,14,wood);
    }
    // 借来的前台电脑，还开在蓝白茶馆版。
    card(g,160,22,75,53,tan);card(g,165,26,65,42,cream);
    b(168,28,59,7,blue);b(172,30,24,2,white);
    for(let i=0;i<4;i++){
      const y=37+i*7;b(168,y,58,6,i%2?white:'#d4e3d9');b(170,y,6,6,i%2?blue:rose);
      b(180,y+1,22+i*4,1,blue);b(180,y+3,16,1,oak);
    }
    b(216,70,5,2,mint);card(g,179,75,40,5,lemon);
    b(149,80,99,57,wood);b(149,80,99,5,tan);b(155,89,93,42,oak);
    for(let i=0;i<8;i++)b(158+i*13,89,4,41,wood);
    p(cream,[152,78,205,78,215,85,150,85]);for(let i=0;i<9;i++)b(154+i*6,80,4,3,oak);
    d(96,153,83,14,ink);
    for(const [x,y] of [[49,144],[114,141],[63,154],[140,154]]){
      b(x-3,126,6,y-125,wood);oval(g,x,y,9,9,gold);oval(g,x,y,6,6,night);d(x,y,2,2,cream);
    }
    card(g,38,130,121,9,gold);
    for(const x of [43,144]){b(x,86,8,48,wood);b(x+2,87,3,44,tan)}
    for(const x of [62,88,134]){
      oval(g,x,128,12,3,white);card(g,x-7,116,15,12,cream);b(x-6,119,13,2,blue);b(x-3,123,6,2,aqua);
    }
    card(g,32,87,130,16,red);b(34,89,126,3,gold);b(34,99,126,2,pink);
    l(46,92,23,59,ink,5);l(46,92,23,59,tan,2);card(g,9,55,23,8,oak);
    p(red,[28,57,12,49,11,68,30,61,25,87,32,82,37,65,43,80,47,74,40,60,47,49]);
    d(30,59,5,5,rose);b(27,57,4,2,pink);
    // 红纸底脚朝后折。两只圈一小一大。
    p(ink,[56,22,94,22,99,87,51,87]);p(red,[58,24,92,24,96,85,54,85]);
    for(const [y,r] of [[40,11],[63,13]]){
      d(75,y,r,r,lemon);d(75,y,r-4,r-4,red);
    }
    b(55,81,42,3,oak);star(86,30,white);
    oval(g,143,64,12,12,cream);d(143,64,7,7,plum);
    p(ink,[121,66,102,55,97,55,105,69,120,78]);
    p(cream,[121,68,102,57,99,57,107,68,121,76]);
    oval(g,125,69,18,17,cream);oval(g,125,54,15,5,red);d(125,48,4,4,gold);
    b(110,68,31,4,blue);star(123,69,white);b(116,59,3,7,white);
    // 柜台右手边的半杯茶。
    b(178,137,70,41,wood);b(178,137,70,7,tan);
    oval(g,211,142,28,8,cream);d(211,141,22,4,blue);
    card(g,196,104,30,37,aqua);b(198,106,26,13,night);b(198,118,26,20,tan);
    oval(g,211,118,13,3,gold,oak);oval(g,211,104,15,3,blue,cream);
    b(201,108,3,26,white);b(206,110,1,9,white);star(217,126,lemon);
    sweet(g,222,160,1);
  }
  function draw(el){
    const all=el.querySelectorAll('canvas[data-wed]');
    if(!all.length)return;
    const s=read();
    for(const c of all){
      const g=art(c,c.width,c.height),mode=c.dataset.wed;
      if(mode==='sweet')sweet(g,22,12,+c.dataset.wedK);
      else if(mode==='pic')cartPhoto(g);
      else if(mode==='gift')keptPhoto(g,s);
      else banquet(g,s,false);
    }
  }
  // 重新摆糖时桌上可能空着几只碟子，留下的合照仍是上次按快门的那一张。
  function keptPhoto(g,s){
    banquet(g,{...s,sent:15},true);
    g.c.dataset.caption='第八桌留影 · '+decor[s.gift];
    return g.c
  }
  Q.weddingPrint=()=>{
    const s=read();
    return s.done&&!Q.practicing()?keptPhoto(art(null,248,178),s):null
  };
  Q.covers.wedPic=()=>Q.coverCanvas('data-wed="pic"',248,178);
  const row=(...buttons)=>'<div class="wedRow">'+buttons.join('')+'</div>';
  const button=(key,text,val='',on)=>b('wed'+key,text,val,'wedBtn',on==null?'':'aria-pressed="'+on+'"');
  const seats=['左上','右上','右下','左下'];
  function wish(s){
    if(s.sent===15)return '四只碟子都有糖啦。挑一样装饰，把桌面合照留给大伙吧。';
    const i=s.stop;
    return stops[i]+'　「'+(s.sent&(1<<i)?thanks[i]:wishes[i])+'」';
  }
  function photoCard(s){
    const waiter=['我把车推到红灯笼底下。谁要是跑远了，认准这两盏灯就能回来。','一头拴好车把，另一头搁在我手里。两只手都忙着，喝茶有人替我端啦。','茶车上落了两只，我刚想拿点碎瓜子给它们，才想起来这是张照片。'];
    return '<aside class="wedGift">'+cv('gift','桌心是盛糖的纸帽，四个碟子围着它，窗前挂了'+decor[s.gift])+
      '<div><b>第八桌留影　·　'+decor[s.gift]+'</b><p>方糖碟　「'+waiter[s.gift]+'」</p>'+
      row(a('hutpit-4','送给桃核'),a('mthHat-1','找卷边地图'),a('vcrCopy-1','小半卷那一份'))+'</div></aside>';
  }
  function table(s,talk=''){
    if(S.guest)return '<figure class="wedArt">'+cv('pic','茶车把手旁一块八字桌牌。')+'<figcaption>当年请帖上的小车。分糖和桌上留影只在校对席。</figcaption></figure>';
    const i=s.stop;
    const choose=sweets.map((label,k)=>{
      const used=!!(s.sent&(1<<k));
      return '<button class="wedSweet" type="button" data-act="wedPick" data-val="'+k+'" aria-pressed="'+(s.pick===k)+'">'+
        '<canvas aria-hidden="true" width="44" height="25" data-wed="sweet" data-wed-k="'+k+'"></canvas><span>'+label+(used?' · 已送':'')+'</span></button>';
    }).join('');
    const controls=s.sent===15?'<b>给合影添一样</b>'+row(...decor.map((t,n)=>button('Trim',t,n,s.frame===n)))+
      row(button('Save',s.done?'换张合照':'留张合照'),button('Again','再分一回')):
      '<div class="wedTray">'+choose+'</div>'+row(button('Give',s.pick<0?'递给'+stops[i]:'递出'+sweets[s.pick]),button('Undo','收回这席的糖'));
    return '<section class="wedDesk" aria-label="第八桌喜糖车"><div class="wedHead"><b>喜　·　第八桌</b><span>栖川在线　只留本机</span></div>'+
      '<div class="wedWork"><div class="wedStage">'+cv('live','喜桌上有四只小碟。茶车停在'+seats[i]+stops[i]+'身旁，装饰是'+decor[s.frame]+'。')+
      row(button('Prev','往回推'),'<b>'+seats[i]+' · '+stops[i]+'</b>',button('Next','往前推'))+'</div>'+
      '<div class="wedRight"><div class="wedNote" role="status">'+(talk||wish(s))+'</div>'+controls+'</div></div>'+
      '<div class="wedNav">'+a('wedCall-4','查那天点的糖纸')+a('wedInvite','去看旧请帖')+
      (s.sent===15?button('Undo','收回这席的糖'):button('Again','重新摆桌'))+'</div>'+(s.done?photoCard(s):'')+'</section>';
  }
  const responses={
    'hutpit-4':[P,['灯一照，糖纸剪的小花透着一层暖色。我拿它和书签比了比，一新一旧，放一起刚好。','拉花这头拴在花盆上，另一头递给你。咱俩拉开，前头那条街全开花了。','窗外来了一只真鸟，站在我那本书上，眼珠子转着找照片里这一对。']],
    'mthHat-1':[M,['路上加两盏红灯，晚上也好认。我从这一桌抄近道回家，手上还剩一颗。','我把红纸折回原样，捏着头往外走。没到家就拉直了，看来还得多坐一会儿。','这两只翅膀一张开，可比我画的那条路快。劳驾先替我把糖捎去厨房。']],
    'vcrCopy-1':[J,['那年说的结婚在旧带上。这两只灯我单留一格，旁边写清第八桌，省得又接错片。','拿到这条拉花我才发现，剪成一长串跟胶片真像。两头都给夹住，不用倒带。','两只喜鹊站着没动，我的胶片轮子转了三圈。回头一看，这一张压根舍不得放进去。']]
  };
  function block(r){
    if(r.id==='wedDesk')return table(read());
    if(r.id==='wedPic')return '<figure class="wedArt">'+cv('pic','带小茶壶的餐车上立着一张八字牌')+'<figcaption>照旧图重画，八字的下边折到背面去了。</figcaption></figure>';
    if(S.guest||!Object.hasOwn(responses,r.id))return '';
    const s=read();if(!s.done)return '';
    const [who,lines]=responses[r.id];
    return '<aside class="wedEcho">'+cv('gift','小车前的四份喜糖和'+decor[s.gift])+'<div><b>'+Q.postDate(s.day)+' · '+who+'收到了'+decor[s.gift]+'那张</b>'+
      '<p>'+lines[s.gift]+'</p>'+a('wedDesk','回第八桌看合照')+'</div></aside>';
  }
  function action(key,val){
    if(!key.startsWith('wed'))return false;
    if(S.guest||S.hidden||here().id!=='wedDesk')return true;
    const root=document.querySelector('#paper .wedDesk');
    if(!root)return true;
    const s=read(),n=Number(val),i=s.stop;
    let talk='',focus=key,v=val;
    if(key==='wedNext'||key==='wedPrev'){
      s.stop=(s.stop+(key==='wedNext'?1:3))%4;
      if(s.sent===15)talk=stops[s.stop]+'　「'+thanks[s.stop]+'」';
    }else if(key==='wedPick'&&valid(n,3)&&s.sent!==15){
      if(s.sent&(1<<n)){s.pick=-1;talk='那一份在'+stops[n]+'面前。想拿回来，推到那边再收。'}
      // 手里拿哪颗糖写在「递出」键上，保留桌客的原话，免得拿糖时把递糖键挤到下一行。
      else s.pick=n;
    }else if(key==='wedGive'&&s.sent!==15){
      if(s.sent&(1<<i))talk='这只碟子有了。把茶车推到另一边看看。';
      else if(s.pick<0)talk='先挑一张糖纸呀。'+wish(s);
      else if(s.pick!==i){talk=stops[i]+'摇摇头，'+sweets[s.pick]+'留给隔壁。'+wishes[i]}
      else{
        s.sent|=1<<i;s.pick=-1;talk=stops[i]+'　「'+thanks[i]+'」';
        if(s.sent===15){focus='wedTrim';v=String(s.frame);talk+='　四份都齐了！'}
        else{talk+='　推到下一席吧。';focus='wedNext';v=''}
      }
    }else if(key==='wedUndo'){
      if(s.sent&(1<<i)){s.sent&=~(1<<i);s.pick=i;talk='收回了'+sweets[i]+'。'+wish(s)}
      else talk='这席还是空碟子。'+wish(s);
    }else if(key==='wedTrim'&&s.sent===15&&valid(n,2)){
      s.frame=n;
      // 切换装饰只改变照片。把最后一位客人的谢词留在原处，不让下方的留影键跳行。
      talk=root.querySelector('.wedNote').textContent;
    }
    else if(key==='wedSave'&&s.sent===15){
      if(!s.done||s.gift!==s.frame)s.day=Q.playerDay();
      s.done=true;s.gift=s.frame;talk='合照挂好了。往下翻，有三处回话。';
    }else if(key==='wedAgain'){
      s.sent=0;s.stop=0;s.pick=-1;s.frame=0;focus='wedNext';v='';
      talk=(s.done?'旧照先留着，拍好下一张才换。':'茶车回到窗边。')+wish(s);
    }else return true;
    S.tasks.wed=s;root.outerHTML=table(s,talk);
    const host=document.querySelector('#paper .wedDesk');
    draw(host);
    const control=Array.from(host.querySelectorAll('[data-act]')).find(el=>el.dataset.act===focus&&el.dataset.val===String(v));
    if(control){control.focus({preventScroll:true});control.scrollIntoView({block:'nearest',inline:'nearest'})}
    if(key==='wedSave')host.querySelector('.wedGift').scrollIntoView({block:'nearest'});
    else{
      const note=host.querySelector('.wedNote'),view=document.getElementById('paper').getBoundingClientRect();
      if(note.getBoundingClientRect().top<view.top||note.getBoundingClientRect().bottom>view.bottom)notify(note.textContent);
    }
    persist();return true;
  }
  const received=t=>t.wed?.done===true&&valid(t.wed.gift,2);
  Q.echoPlace(P,received,'hutpit-4','花摊又添了一枝糖纸剪的小花');
  Q.echoPlace(M,received,'mthHat-1','等糖那位带回来一张走到嘴边的图');
  Q.echoPlace(J,received,'vcrCopy-1','两家喜事终于分开装了');
  Q.modules.push({action,block,hydrate:draw});
})();
