// 河堤汽水摊。相机只画三位街坊，所有底片用站位、表情和贴纸坐标重绘。
(() => {
  'use strict';
  const I='冰柜勺',F='花纸扣',T='前排小字',V='半张谱',D='照相丁',M='小半卷',E='向晚',P='纸飞机';
  const names=[I,F,T];
  const add=(from,to,label)=>(Q.more[from]??=[]).push([to,label]);
  function post(id,site,title,who,when,text,options){
    Q.page(id,site,title,who,when,text,options);
    return (name,date,line,links=[])=>Q.reply(id,name||who,date,line,{links})
  }
  add('choPress-2','bthRoll','报社收到的另一张合照，猫爪底下露出一角橘子');
  add('choSeat-7','bthCat','多出那条领结的近照，爪子上四针黄线');
  add('choPin-4','bthNews','除了车把上的三条，还有一条没发出去的');
  add('pic','bthBox','汽水摊大头贴 · 来拍四连张');
  Q.people[I]={id:'bthIce',ico:'ship',sig:'冰只盛到这里。化了就算我请。',online:'冷饮柜落锁以后',
    hobby:'替小卖部打冰，收集汽水瓶里的玻璃珠',friends:[F,T,D],
    avatars:['2010 缺口蓝帽檐','2016 冰勺里的玻璃珠','2023 橘瓣冰砖']};
  Q.people[F]={id:'bthCurl',ico:'star',sig:'线头留三寸，要拆还来得及。',online:'吃过晚饭，放一集连续剧的工夫',
    hobby:'给布偶钉按扣，拿糖盒做道具',friends:[I,T,V],
    avatars:['2010 粉纸风车扣','2016 方格布顶针','2019 黑爪上的黄线']};
  Q.people[T]={id:'bthTiny',ico:'image',sig:'写到最下面一行再念给你听。',online:'打烊后等油墨干的时候',
    hobby:'抄价目表，做能塞进笔帽的小印章',friends:[F,I,P],
    avatars:['2010 红墨圆眼镜','2016 牛皮纸票袋','2023 倒着刻的价章']};
  Q.doorbell.bthIce=[
    '我把脚印贴到冰柜上了，拿磁铁压着。小卖部一共两块磁铁，另一块贴着进货单。',
    '下一回进哪一种？',
    '橘子的。有人说一吃就想起那年嘴里全是冰，还得憋着不笑。后来一看底片，笑得最厉害的也是他。',
    'bthTen','那回汽水摊只洗出两张脸'
  ];
  Q.doorbell.bthCurl=[
    '哪儿捡到的绒毛？它粘鞋。先在脚垫上蹭两下，省得被当成我们家的演员。',
    '今天谁当班？',
    '那只有四道黄线的爪子。拇指上蹭了点印泥，刚才已经替我往你这边按了一记了。',
    'bthCat','掀开一角，看看谁替我按印'
  ];
  Q.doorbell.bthTiny=[
    '够写。我把价钱挪到背面去，正面留给你。上次有人留了半页空，要我写他舍不得买的东西。',
    '那你写了什么？',
    '再洗一份。小时候只有一条，大家拎着书包排着队到彼此家去看。现在想补几张，先得认齐人。',
    'bthRoll','留着一条窄窄的空白'
  ];
  Q.echoPlace(V,t=>t.bth?.done,'choPress-2','汽水摊三个人，总算挤进同一条相纸');
  Q.echoPlace(F,t=>t.bth?.done,'choSeat-7','第三十七个领结找着了袖口');
  Q.echoPlace(T,t=>t.bth?.done,'bthStrip','你那四张晾好了，随时可以来换一条');

  const ice=post('bthIce','home','今天起，汽水瓶押一只玻璃珠',I,'2010-04-24 17:36',
    '妈妈看我守店总找错钱，叫我拿一碟珠子练习。半天过去，珠子都滚到柜底下了。谁来借一把尺，顺便帮我把去年的也扫出来。',{
      skin:'sea',tags:'河堤小卖部 打冰 营业员 冰柜 蓝帽 玻璃珠'});
  ice(T,'2010-04-24 17:58','拿我的直尺去。柜底那道缝有多高？我还少了块三角板。');
  ice('','2010-04-24 18:11','三角板找着了，垫在柜腿底下。你等我找点一样厚的东西换。');
  ice(F,'2010-05-18 20:13','量了。你那顶蓝帽檐缺口有指甲盖那么大，补块花布好看。');
  ice('','2010-05-18 20:34','别补！我拿它当瞄准的地方，从豁口望出去，能看见放学队伍拐过街角。');
  ice('','2016-06-03 13:42','新冰柜底下过得去扫把了。翻出十七颗蓝的，两张旧票，还有一颗特大号的，放冰勺里滚起来像打雷。');
  ice(F,'2019-05-29 17:08','明天带两袋冰来礼堂好吗？拍照的道具是纸糊的，他们问了我三回能不能吃。');
  ice('','2023-08-16 18:01','一楼的同学来认领尺子。你从那以后长了两把半，一低头，帽檐还能卡在当年那道缝里。');

  const curl=post('bthCurl','home','一粒纸扣子能用多久',F,'2010-04-26 20:40',
    '拿包糖的粉纸叠了朵小风车，背后钉按扣，别在头发上。操场站了一会儿，前头的同学脖子拐过来，问我能不能调小一档。',{
      skin:'lemon',tags:'头花 纸扣子 花纸 扮相 按扣 河堤同学'});
  curl(I,'2010-04-26 21:04','你站到我身后吧，放学小卖部没风。');
  curl('','2010-04-26 21:12','晚啦。到家发现风车上沾了三粒糖，蚂蚁先坐上去了。');
  curl(T,'2010-05-21 20:01','明天就戴这个。我在牌子上留了个红点给你，你站到红点底下。');
  curl('','2016-06-04 09:10','用旧格子布给顶针缝了个小兜。绳子挂在脖子前面，补哪儿就低头往哪儿看。');
  curl(V,'2019-05-27 13:39','红布那卷先别裁，我去清点要发给合唱团的数。倒是你那块黑绒，我想借一小角垫谱架。');
  curl('','2019-05-27 18:20','给您一整条。剩下的黑绒够我缝一只手套。有人说得缝一对，等他学会两只手同时卖汽水再说。');
  curl('','2023-08-16 21:47','中学那只纸风车刚拆开，里头还写着我哪天交了五毛钱。明天拿这张票去问能不能重拍。');

  const tiny=post('bthTiny','home','谁往招牌上多加一个零',T,'2010-05-02 16:27',
    '替小卖部写「清凉五角」。把纸往外一挂，隔着玻璃正好挨着一个圆门把，三年级那帮人蹲门口凑了半天钱。',{
      skin:'star',tags:'抄价目 画价签 五角 前排 眼镜 抄招牌'});
  tiny(I,'2010-05-02 16:38','我妈让你把门打开。前头已经排到卖花盆的了。');
  tiny('','2010-05-02 16:51','我改成大写。谁有墨水？甩笔甩到眼镜上，两个镜片一边一个太阳。');
  tiny(F,'2010-05-03 12:28','上次教你用土豆刻章，你倒着刻的五，印出来是对的，刻正的角怎么办？');
  tiny('','2010-05-03 12:32','挖掉。每盖一下我自己补一个角。');
  tiny('','2016-06-04 22:45','把拍出来的相纸收进牛皮纸袋，剪下去一公分，套上眼镜盒刚好。以后就靠这条边认年份。');
  tiny(I,'2019-05-31 18:36','报上那个招领广告，是你写的吧？那个角字，左上伸出来一小截。');
  tiny('','2023-08-16 16:52','这回我把那个角字也倒着刻了。试印的纸刚掉地上，你捡起来的时候，发现自己还是习惯拿反。');

  const ten=post('bthTen','pic','汽水摊四连张，三个人怎么只洗出两张脸',T,'2010-05-22 17:19',
    '小礼堂背后搭了个照相亭，五毛一条。我们仨说好每人来一副怪相，印出来第一格俩人，第二格俩人，第三格也俩。第四格让我妈拿去压学生证了。先传这张。',{
      tags:'2010 大头贴 四连张 四连拍 拍照亭 照相亭 三个人 合影 按快门 红气囊 汽水摊 蓝帽',
      detail:'小港图床 · Soda_0522_03　/　原条第三格。杯子上面那个圆橘子写着五角。桌上两个吸管，桌子底下伸出来三双鞋。只好把名字都写在背后，按到店的先后排。并排那两位，一位戴纸花，一位戴眼镜。',
      links:[['bthTiny','价签上的字是我写的'],['bthCurl','头顶那朵粉花']]});
  ten(F,'2010-05-22 17:23','最后一格能借我剪下来贴在笔盒上吗？老师让我们认领自己的东西。我这个笔盒全班有七个。');
  ten('','2010-05-22 17:29','我妈说先让她用一个月，学生证刚好裂到照片那么长。');
  ten(I,'2010-05-22 17:41','你们俩往前挤的时候，谁把我的脚踩住了？要是少了两只鞋，你妈手里那张就得拿来给我作证。');
  ten(M,'2010-05-22 18:11','冲印店里有个专收落单底片的小抽屉。要是明天还没下雨，你们去看看。');
  ten('','2010-05-22 18:33','店里只管印，机器搭在学校，咱们自己按。那张纸背面有师傅写的一行小小的交接。');
  ten(D,'2010-05-23 08:27','收的五毛是相纸钱。拿红球的同学手劲轻点，我回去才发现管子上打了个死结。');
  ten(I,'2010-05-23 12:01','我给解开了。下次见到这根管子，把它往台面上捎一捎。');
  ten('','2016-06-04 22:52','学生证找到了。大伙儿当年长得真好笑。最上面印着半行价钱，剩下半行搁谁脸上了？',[['bthSix','今天又拍了一次']]);

  const pear=post('bthPear','dv','橘子底下那颗钉，千万别钉死',F,'2010-05-23 15:11',
    '逆光社借去汽水摊，说要拍两个人斗嘴。橘子皮上的铜钉是活动的。你们要换成「今日卖光」，请往上掀，背面那层白纸写完还能揭。',{
      tags:'河堤 汽水摊 橘子 价签 掀开 空洞 第三孔 纸板 逆光社',
      detail:'横板上留着两处让人探头。货架右边，橘子大小照着蓝帽同学的脸描的。画好圆，剪刀从正中间捅进去，剪出一整张皮。顶上串一颗账本拆下来的铜钉，别给它糊死。',
      links:[['bthTen','摆好后的样子'],['bthCurl','我还想借一块格子布']]});
  pear(P,'2010-05-23 15:29','我在那颗钉上挂了个布袋子，能装下两颗糖。');
  pear('','2010-05-23 15:34','难怪盖子自己掉下来，刚要卖光又有货了。');
  pear(M,'2010-05-23 16:03','拍到一半，俩演员突然一块儿回头，橘子里有人跟他们喊了句「看这里」。台词到现在还没想起来。');
  pear(T,'2010-05-23 16:29','我在墙背后帮人扶着。钉子转起来吱咯吱咯，跟小卖部开冰柜一个声儿。');
  pear('','2010-05-23 17:18','明天用蜡烛头蹭一蹭。那个孔太低了，戴帽子的先把帽檐往里折。');
  pear(I,'2010-05-24 12:43','蜡留一点给我。昨天那人把我帽子夹住，纸板抬走两步，帽子还留在橘子里。');
  pear('','2016-06-04 10:04','价钱涨了，洞没长。戴眼镜那位一会儿把眼镜递给我，省得又折一条腿。');

  const six=post('bthSix','pic','六年后再去，头一格还是少一个',I,'2016-06-04 18:48',
    '校友义卖，原先那块木板被抬了出来。今年两块钱一条，价钱是新糊的，压着原来两个字。我照着当年站，老师说你得往旁边去，换个人捏红球。',{
      tags:'2016 合影 六年以后 四连拍 红气囊 义卖 蓝帽 汽水摊 旧照片',
      detail:'第一格的左手边是我。前排小字借走摊主的眼镜绳，镜片里有半扇窗。拍完花纸扣给每个人买了一瓶真汽水，说一伸手，摸到的是纸板，太馋了。',
      links:[['bthTen','十年那条相纸'],['bthPear','价签这么多年没掉']]});
  six(T,'2016-06-04 18:57','老师还说要换个价目员。四张印成一长条，价钱按张数算还是按条算？');
  six(F,'2016-06-04 19:03','问过了，按条。要不咱们四个表情拍成一样的也太亏了。');
  six('','2016-06-04 19:11','你最后用脸顶开那个圆橘子时，我正伸手去接。那一格看着我好像在托着你的脑袋。');
  six(F,'2016-06-04 19:15','那个球挤到第四下，手心全是红印。下星期借我用一次你家的冰块。');
  six(P,'2016-06-04 19:57','我拿气筒去帮你们打气，白跑一趟。有人说拍照也能打气，我就信了。');
  six('','2016-06-04 20:36','你替我们喊了三遍茄子，够了。橘子那位最后一声听成了打折，差点挤出来。');
  six(T,'2023-08-16 14:19','六年后这张铜钉边有个方补丁。翻回一〇年那一张，纸倒挺白。刚才拿混了。');

  const wire=post('bthWire','dv','器材交还单 · 一根不通水的橡胶管',D,'2016-06-05 09:45',
    '昨日义卖散场，收到两条吸管，一只漏斗，一颗红皮球。管子两头都别蘸汽水，捏一下，另一头的小活塞就往上顶，替你按一次快门。',{
      tags:'照相亭 快门线 手捏快门 红球 气囊 挤气 橡胶管 汽水摊 道具',
      detail:'软管贴着货架绕了一圈，长度刚到圆橘子背面。按的人始终坐在那儿，捏一下，松手让气囊鼓回来，再来一次。灯只负责提醒大家换表情。旧机没有倒计时。每条拍四次，每人可以留一条重印。',
      links:[['bthSix','昨天的义卖相纸'],['bthPear','管子绕到价签背后']]});
  wire(F,'2016-06-05 10:09','原来是活塞。红球瘪下去那会儿，我以为我在替汽水瓶打气。');
  wire('','2016-06-05 10:38','再捏快点，瓶子还在，底片就没了。');
  wire(I,'2016-06-05 11:21','一〇年在那儿坐着，我把气管压到半截，外头两个人从大笑等到全闭上了嘴。');
  wire(T,'2016-06-05 12:45','还等到我眼镜上蒙了一层气。第三格我看不见镜头，才看向你。');
  wire(M,'2016-06-05 13:04','照相摊脚底下找到一只黑皮套，能扣在漏斗上，归谁的？');
  wire('','2016-06-05 13:47','遮光的，给我。漏斗留给那三个同学，万一他们真摆起汽水摊呢。');
  wire('','2019-05-29 17:31','明天不带相机，只借戏服和橘子。球收回箱子了，别把台上那只毛手误当成开关。');

  const cat=post('bthCat','pic','合唱团最下边，冲镜头举起来一只猫爪',F,'2019-05-30 18:23',
    '五月底拍合照。借来的汽水摊搁在礼堂门口，等大家唱完派冰棍。把最下沿那一角单独裁了，别处都是同学的脸，这里有一只黑绒爪，腕子还穿得像模像样。',{
      tags:'2019 十九年 合照 猫爪 猫掌 黑绒 布手套 多余的领结 第三十七条 合唱团',
      detail:'照片注明「演出散场，橘子摊前」。这是在门口另拍的一张，和台上那张有车把的分开存。小爪腕上的黑结比孩子们戴的短一半。沿着它往下看，针脚歪得很熟悉。',
      links:[['bthCurl-6','昨天剩下的一块料'],['bthSix','门口这摊子，你还认得吗']]});
  cat(I,'2019-05-30 18:36','这爪子今天卖出去四十根绿豆的。问它还剩几根，它张开手比了个五。');
  cat('','2019-05-30 18:42','你倒会算，那个爪子一共才四个指头。');
  cat(T,'2019-05-30 19:02','最后一根我买的。它非要两手捧零钱，另一只手没毛，手心里还有根黄线头。');
  cat(V,'2019-05-30 19:27','台口收工了，多出来个小黑结，我正满楼问呢。你有空再替我找找。',[['choSeat-7','我发出去三十六个']] );
  cat('','2019-05-30 19:45','收摊了，手套还在。你那堆黑结别忙着送去洗，脖子短的单留一边。');
  cat(M,'2019-05-31 07:38','原片给你寄一份。你裁的这张太窄，再往下还有半个字。');
  cat('','2023-08-16 16:39','今天收到一大张。四针都在，背后写着一角钱一支的那个角，是我们家那位老价目员的字。');

  const news=post('bthNews','press','小黑领结认领，系带短得绕不过一只杯子',E,'2019-05-31 11:20',
    '河堤学校来信，昨晚清点演出服，多出一只小黑领结。扣子后有四道黄线，和普通领结不太一样。请失主到礼堂旁的冷饮柜认领。',{
      tags:'招领 小黑领结 37个 三十七个 黑领结 猫手套 2019 河堤学校',
      detail:'小启下方那一格，当天排了一则冰棍广告。店家把「一角钱一支」划掉，改成「凭票一人一支」。接电话的同学请我们保留原稿，理由是新写的一行，他写得端正，没人认得出。',
      links:[['bthCat','门口另拍的那一张'],['choSeat-7','指挥收到的数目']]});
  news(T,'2019-05-31 11:42','版面不够的话，下方那一格我来重抄。小字比较熟。');
  news('','2019-05-31 12:01','已经送走了。你昨天找我说的那张表，压在冰柜底下的纸盒里。');
  news(I,'2019-05-31 15:37','纸盒上写着认领，结果来了两个小朋友，问我哥哥能不能认领冰棍。');
  news(V,'2019-05-31 18:24','学校那三十六个缺一个也不行，住哪位家里的请回班上签收。');
  news(F,'2019-06-01 10:26','我去晚了。柜子已经拉回去了，手里那只黑手套伸进兜里，摸出来一颗小按扣。');
  news('','2019-06-01 11:17','那只结也跟着柜子走了。下次来我替你问问，报纸会收一份。');
  news(V,'2019-08-22 20:09','这回再补一行。给车把用的三条后面有卡片，这条没卡，背后全是线。',[['choPin-4','我把那一批翻过了']]);

  const roll=post('bthRoll','press','信箱里夹着半个橘子，找当天按快门的人',E,'2023-08-16 14:03',
    '今早河堤校友捎来的照片里，另夹一张十九年的合照，下面伸出一只系小领结的猫爪。信封纸展开，是两条旧大头贴的接印。年份让浆糊盖住一半，写着「替我们认一认，一〇年谁捏的红球」。',{
      tags:'合影 汽水摊 猫爪 2019 2010 大头贴 大头帖 拍照亭 找人 按快门 纸条 红球',
      detail:'两条纸的头三格每格都只有两张脸。末格印在信封折角上，只见橘皮掀起一半。来信没落款。半张谱老师认出了猫爪上的小领结，请大家只传摊前这一角，合照原件放回信封。',links:[['choPress-2','老师刚在晚报底下认出了爪子'],['bthCat','合照最下面的猫爪'],['bthTen','五角的那张'],['bthSix','两块的那张']]});
  roll(T,'2023-08-16 14:15','我先来认。花纸扣！我记得她说手捏疼了，要人家拿冰给她。');
  roll(F,'2023-08-16 14:23','疼是真的。你看看我手里的橘子卖多少钱。那回我都能自己上柜台买冰了。');
  roll(I,'2023-08-16 14:48','你是把新纸袋套在旧学生证上了吧？旧的洗一条才五角，拿两块去，能带回一小串。');
  roll('','2023-08-16 15:12','刚把两头分开。五角那头露着一小截蓝，另一头补过格子布。你们自己对。');
  roll(M,'2023-08-16 16:02','我还有一段拍汽水摊的花絮。上面那块圆的翻上去，后边居然透光。',[['bthPear','试一试顶上的铜钉']] );
  roll(T,'2023-08-16 17:16','光凭蓝色可别给人扣帽子。我翻到背纸了，师傅交出那颗球的时候，真留了三个小字。');
  roll(F,'2023-08-16 20:12','那个小黑结我知道。昨天从当年的收款盒里掉出来了，给我一张这次拍的，我把它别在角上。');
  roll('','2023-08-17 08:33','照相摊在图床又开了。信封是谁送的还没问到，这回先给按快门那位留个座。',[['bthBox','去汽水摊试拍第四格']]);

  const box=post('bthBox','pic','汽水摊大头贴 · 按快门的人怎么入镜',I,'2023-08-16 21:30',
    '借小港图床把纸摊搬回来。请照着五角那条拍第四格，看看谁能一手捏球，一边把脸挤进来。还原后随便你们换位置，四张一起洗。',{
      tags:'大头贴 大头帖 大头贴纸 大头照 大头铁 大頭貼 照相亭 拍照亭 老拍照机 拍照机 四连张 四联张 四连拍 四连照 相条 快门 自拍 汽水摊大头贴 汽水滩 橘子价签 红气囊 第四格 贴纸 合影',
      links:[['bthTen','看五角那张的背纸'],['bthPear','试一试橘子的铜钉'],['bthWire','捏红球能干什么'],['bthRoll','是谁把年份记反了']]});
  box(F,'2023-08-16 21:52','新画的这顶蓝帽子也有个豁口。都说我拿剪刀剪的，我替他描那张纸板时，帽子早就这样了。');
  box('','2023-08-16 21:55','要拿眼镜布盖住吗？橘子后头只留一点空，帽檐还是会夹进去。');
  box(T,'2023-08-16 22:05','五角那一回，我和花纸扣都在台前。我想起来我妈为什么不肯把最后一张给你了，照片里她也伸了根手指头。');
  box('','2023-08-16 22:13','她帮我把价签扶了一下。你拿到相纸，指着上头那个指甲说今天咱们还赚了一个人。');
  box(P,'2023-08-16 22:31','我刚给纸摊换了个江边的天。像我们放学那阵，路灯刚亮，卖汽水的还舍不得回去。');
  box(F,'2023-08-17 07:09','印一张爪印在上面吧，放在手够得着的地方。做手套的时候还剩点绒，够给你们包个角。');
  box('','2023-08-17 09:28','麻绳晾好了。要重拍也随你，下一条还没送出去，上一条就还在。',[['bthStrip','去帘子外头看相纸']]);

  const strip=post('bthStrip','pic','晒相条的麻绳，给三个人留一只夹子',T,'2023-08-17 09:12',
    '把相条晒在礼堂门边。起先拿三个木头夹，一人一只，发现一夹就挡着照片。现在只夹上头那行字，大家过来看，别再拿剪刀了。',{
      tags:'相纸 晒相条 四连拍 汽水摊 合照 重拍 照相亭 洗照片 纪念相册',
      links:[['bthBox','进汽水摊拍一条'],['bthRoll','那两只信封角'],['choPress-2','报纸边上也留个夹子']]});
  strip(F,'2023-08-17 09:26','把绳子放低点。昨天还笑人家长大了，这会儿我踮脚也只摸得到第二排。');
  strip('','2023-08-17 09:42','旁边有块砖，是上回垫汽水摊用的，拿去。');
  strip(I,'2023-08-17 10:14','她一垫，门口橘子跟着低了半头。我刚好把脑袋抽出来。');
  strip(V,'2023-08-17 11:02','我来别那个小领结。各人拿好自己的东西，一块儿过来我也数不清。');
  strip('','2023-08-17 11:17','老师，这回根本不用数。你看一条上四个我，往旁边一站，就有五个。');
  strip(D,'2023-08-17 12:46','小心绳子。我们这儿有位客人以为是排队的线，站在最外头已经等了十分钟。');
  strip('','2023-08-17 13:06','我出来了。他问能不能再洗一张。想拿回去补学生证，听着耳熟。');

  add('bthTen','bthBox','照着五角那条重拍');
  add('bthPear','bthWire','气管从哪头绕进去');
  add('bthSix','bthBox','去摊前试试，你记得哪一年');
  add('bthWire','bthBox','接上红球再拍一张');
  add('bthIce','bthTen','蓝帽檐那年缺了一角');
  add('bthTiny','bthRoll','价钱不同的两条相纸');
  add('bthCurl','bthCat','从黑绒上掉下来的小东西');
  add('bthCat','bthNews','多余的小黑结有人登报了');
  add('bthCat','bthRoll','报社看到了哪一角');
  add('bthNews','bthBox','进去盖个小爪印');

  const W=248,H=148;
  const ink='#31203e',deep='#432343',wine='#7c3655',rust='#bd4943',red='#eb5c51',peach='#ff946a',
    pink='#ffacca',rose='#ea577b',cream='#fff6db',honey='#ffdf88',gold='#ffae36',green='#3e9179',
    teal='#35c2b2',mint='#b0f4da',iceBlue='#89c9ef',navy='#344269',purple='#7863ad',skin='#ffcc99',blush='#fa8a79';
  function path(g,pts,col,k=1){
    for(let i=2;i<pts.length;i+=2)g.line(pts[i-2],pts[i-1],pts[i],pts[i+1],col,k)
  }
  function form(g,p,c,e=ink){
    g.poly(c,p);path(g,[...p,p[0],p[1]],e)
  }
  function disc(g,x,y,r,v,c,e=ink){
    g.dot(x,y,r,v,e);g.dot(x,y,r-1,v-1,c)
  }
  function frame(g,x,y,w,h,col,edge=ink){
    g.box(x,y,w,h,edge);g.box(x+1,y+1,w-2,h-2,col)
  }
  function cross(g,x,y){
    g.line(x-1,y-1,x+1,y+1,honey);g.line(x+1,y-1,x-1,y+1,gold)
  }
  function paperPin(g,x,y){
    for(const [a,d] of [[0,-1],[1,0],[0,1],[-1,0]]){
      const u=-d,v=a;
      form(g,[x,y,x+9*a-3*u,y+9*d-3*v,x+7*a+4*u,y+7*d+4*v,x+4*a+4*u,y+4*d+4*v],a?pink:rose,deep);
      g.line(x+2*a,y+2*d,x+7*a+2*u,y+7*d+2*v,cream)
    }
    disc(g,x,y,3,3,honey)
  }
  function orange(g,x,y,r){
    disc(g,x,y,r,r,gold);
    g.dot(x+1,y+1,r-2,r-2,peach);g.dot(x,y-2,r-2,r-3,gold);
    path(g,[x-r+3,y-2,x-r+4,y-5,x-3,y-r+3],cream);
    form(g,[x,y-r+2,x+3,y-r-3,x+9,y-r-4,x+8,y-r,x+4,y-r+2],green);
    g.line(x+1,y-r+1,x+6,y-r-2,mint);
    g.box(x+r-5,y+2,2,1,rust);g.pt(x+r-6,y+4,rust)
  }
  function paw(g,x,y,cloth=false){
    const edge=cloth?ink:cream,coat=cloth?'#514260':deep;
    g.dot(x,y+3,8,7,edge);g.dot(x,y+3,7,6,coat);
    for(const [a,d] of [[-8,-2],[-4,-7],[3,-8],[8,-4]]){
      disc(g,x+a,y+d,3,4,coat,edge);g.dot(x+a,y+d,1,2,pink)
    }
    g.dot(x,y+2,3,3,pink);g.dot(x-2,y+4,2,2,pink);g.dot(x+2,y+4,2,2,pink);
    g.pt(x-1,y+1,cream)
  }
  function bow(g,x,y){
    for(const d of [-1,1]){
      form(g,[x,y,x+10*d,y-6,x+12*d,y-4,x+11*d,y+5,x+7*d,y+5],navy);
      g.line(x+3*d,y,x+9*d,y-3,ink);g.line(x+7*d,y-3,x+9*d,y-4,purple)
    }
    frame(g,x-3,y-3,7,7,'#59537f')
  }
  function cap(g,x,y){
    form(g,[x-23,y,x-21,y-9,x-15,y-15,x-6,y-18,x+7,y-18,x+16,y-15,x+22,y-7,x+23,y+1],navy);
    form(g,[x-18,y-1,x-17,y-8,x-12,y-14,x-5,y-17,x+6,y-17,x+13,y-11,x+17,y],teal);
    path(g,[x-16,y-8,x-11,y-13,x-5,y-15,x+3,y-15],mint,2);
    disc(g,x+1,y-18,3,2,teal);disc(g,x,y-9,5,5,honey);g.star(x,y-9,rust,3);
    form(g,[x-23,y-2,x-10,y-4,x+10,y-4,x+24,y-1,x+28,y+2,x+22,y+2,x+23,y+5,x+16,y+5,x+8,y+3,x-10,y+3,x-23,y+5,x-27,y+4],navy);
    path(g,[x-23,y,x-11,y-2,x+10,y-2,x+21,y],iceBlue,2);
    g.line(x+15,y+3,x+20,y+3,teal)
  }
  function glasses(g,x,y,r,edge=ink){
    for(const k of [-1,1]){
      const a=x+k*(r+1);
      for(let t=0;t<64;t++){
        const dx=Math.cos(t*Math.PI/32),dy=Math.sin(t*Math.PI/32);
        g.box(a+dx*r,y+dy*r,2,2,edge)
      }
      g.line(a-5,y-3,a-2,y-6,cream);g.pt(a-4,y-3,cream)
    }
    g.line(x-1,y-1,x+2,y-1,edge,2)
  }
  function heart(g,x,y){
    form(g,[x,y-4,x+4,y-8,x+8,y-8,x+11,y-5,x+11,y,x,y+10,x-11,y,x-11,y-5,x-8,y-8,x-4,y-8],rose,cream);
    path(g,[x-8,y-2,x-7,y-5,x-5,y-5],cream,2);path(g,[x+8,y,x,y+7],rust)
  }
  function sticker(g,type,x,y){
    if(!type)return;
    if(type===1)paw(g,x,y);
    if(type===2)orange(g,x,y+1,10);
    if(type===3)heart(g,x,y);
    if(type===4){
      for(const [i,c] of [cream,rose,gold,honey,teal,iceBlue,cream].entries())
        for(let u=0;u<32;u++){
          const a=u/31*Math.PI;
          g.box(x+(11-i)*Math.cos(a),y+4-(11-i)*Math.sin(a),2,2,c)
        }
      for(const k of [-1,1]){
        g.dot(x+k*9,y+5,5,3,cream);g.dot(x+k*11,y+3,3,3,cream);
        g.line(x+k*12,y+7,x+k*7,y+7,mint)
      }
    }
    if(type===5){
      form(g,[x,y-12,x+4,y-4,x+12,y-3,x+6,y+3,x+7,y+11,x,y+7,x-8,y+11,x-6,y+3,x-12,y-3,x-4,y-4],gold,cream);
      g.star(x,y,honey,5);g.line(x-3,y-1,x-3,y+1,ink);g.line(x+3,y-1,x+3,y+1,ink);g.box(x-1,y+2,3,1,ink)
    }
    if(type===6)paperPin(g,x,y)
  }
  Q.portrait('缺口蓝帽檐',g=>{
    g.ctx.save();g.ctx.scale(.5,.5);cap(g,31,38);g.ctx.restore();g.star(26,7,cream)
  });
  Q.portrait('冰勺里的玻璃珠',g=>{
    g.line(14,21,28,4,ink,4);g.line(15,21,29,4,iceBlue,2);disc(g,12,21,11,7,navy);
    g.dot(12,20,9,5,iceBlue);disc(g,10,16,6,6,teal);g.star(8,14,cream);g.dot(13,18,2,1,mint);
    disc(g,18,19,4,4,purple);g.box(17,17,2,2,cream)
  });
  Q.portrait('橘瓣冰砖',g=>{
    frame(g,14,18,5,13,peach);frame(g,7,3,19,21,iceBlue);
    g.box(9,5,15,16,cream);g.dot(16,13,7,7,gold);
    for(const [x,y] of [[9,12],[19,6],[22,16],[12,18]])g.line(16,13,x,y,cream);
    g.line(10,6,10,12,cream);g.box(19,18,4,2,mint);g.star(25,7,cream)
  });
  Q.portrait('粉纸风车扣',g=>{
    g.line(4,26,24,8,wine,4);g.line(5,26,25,8,honey,2);paperPin(g,15,14);g.star(25,24,cream)
  });
  Q.portrait('方格布顶针',g=>{
    frame(g,4,13,24,16,rose);
    for(let j=5;j<28;j+=5)g.box(j,14,2,14,pink);
    for(let j=15;j<28;j+=5)g.box(5,j,22,2,'#fff6db90');
    form(g,[10,17,11,5,14,3,18,3,21,6,22,17],iceBlue);
    for(let y=7;y<=14;y+=3)for(let x=13;x<=19;x+=3)g.pt(x,y,navy);
    frame(g,9,15,15,4,cream)
  });
  Q.portrait('黑爪上的黄线',g=>{
    frame(g,9,15,14,17,ink);paw(g,15,13,true);
    for(let x=10;x<=22;x+=4)cross(g,x,26)
  });
  Q.portrait('红墨圆眼镜',g=>{
    g.line(1,9,28,17,navy,2);g.line(1,17,27,9,navy,2);
    g.dot(8,16,7,7,iceBlue);g.dot(22,16,7,7,iceBlue);glasses(g,15,16,6);
    g.dot(10,17,3,2,rust);g.dot(23,14,2,2,red);g.pt(25,18,red)
  });
  Q.portrait('牛皮纸票袋',g=>{
    frame(g,4,6,24,23,'#ca7656');frame(g,7,3,17,20,cream);g.box(9,6,12,2,wine);
    for(let x=9;x<22;x+=4)g.box(x,10,3,5,teal);
    form(g,[4,14,13,14,15,17,18,17,20,14,27,14,27,28,4,28],honey);
    g.line(8,21,22,21,rust);g.line(8,24,18,24,rust)
  });
  Q.portrait('倒着刻的价章',g=>{
    disc(g,16,8,6,6,rust);frame(g,12,8,9,10,red);frame(g,5,14,22,15,wine);frame(g,7,16,18,11,red);
    path(g,[10,18,21,18,21,24,10,24,10,21,19,21],cream);g.line(15,18,15,24,cream);g.box(18,5,2,2,honey)
  });

  function sky(g,n){
    const {box,line,dot,star,wire}=g;
    const cols=[[navy,'#855aaf','#df72af',peach,honey],['#1877ad','#4ab1d8',iceBlue,mint,cream],
      ['#20153f','#3b317e','#5955aa','#9463b9',pink],['#ad4284',rose,'#f38bad',pink,cream]][n];
    for(let y=0;y<H;y++){
      const t=y/25,k=Math.min(4,Math.floor(t)),r=t-k;
      box(0,y,W,1,cols[k]);
      if(k===4)continue;
      for(let x=y%2;x<W;x+=2)if((x*3+y*5)%11<r*11)box(x,y,r>.72?2:1,1,cols[k+1])
    }
    if(n===0||n===1){
      const cloud=n?cream:'#ffc9bb';
      for(const [x,y,r] of [[20,32,11],[101,25,14],[218,55,12],[167,32,6]]){
        dot(x,y,r,Math.floor(r*.63),cloud);dot(x-r,y+3,r-2,Math.floor(r*.38),cloud);
        box(x-r*2,y+4,r*4,3,cloud);box(x-r*2-7,y+8,r,1,cloud)
      }
      dot(153,43,14,14,honey);dot(153,42,12,12,cream);
      if(n===0){
        for(let i=0;i<29;i++){
          const h=10+i*17%37,x=i*9;
          box(x,91-h,9,h,'#755692');
          for(let j=0;j<h-4;j+=6)box(x+(j%4?2:5),94-h+j,2,3,j%5?honey:purple)
        }
        wire(3,17,242,8,19,deep);wire(1,20,245,11,23,deep);
        line(45,20,45,82,navy,3);box(40,24,13,2,navy);
        for(let x=10;x<232;x+=22)star(x,18+x%15,cream,1)
      }else{
        box(0,62,W,72,'#46baca');
        for(let i=0;i<56;i++)box(i*83%W,64+i*11%47,4+i%14,1,i%3?mint:cream);
        form(g,[138,69,167,69,162,74,142,74],red);line(152,45,152,69,deep);
        form(g,[150,46,150,66,137,66],cream,teal);form(g,[154,49,165,65,154,65],honey,rust);
        for(const x of [36,72,99,179])path(g,[x-4,31+x%7,x,34+x%7,x+5,30+x%7],navy)
      }
    }else if(n===2){
      for(let i=0;i<100;i++){
        const a=i*89%W,y=i*29%110;
        if(i%9)g.pt(a,y,i%4?cream:iceBlue);else star(a,y,honey,i%3+2)
      }
      dot(151,40,14,14,cream);dot(156,36,13,13,'#534b9e');
      for(const [x,y] of [[50,36],[190,29],[80,50]]){line(x,y,x+22,y-10,pink);star(x,y,honey,3)}
    }else{
      for(let i=0;i<12;i++)heart(g,14+i*43%221,30+i*29%73);
      for(let i=0;i<52;i++)box(i*37%W,22+i*31%97,2,2,cream)
    }
    const awning=[rose,teal,purple,red][n];
    for(let i=0;i<13;i++){
      const x=i*20-6,c=i%2?cream:awning;
      dot(x+10,10,10,9,deep);dot(x+10,9,9,8,c);box(x+1,0,19,11,c);
      box(x+2,2,17,2,i%2?honey:'#ffffff55');box(x+6,14,7,1,i%2?honey:'#ffffff70')
    }
    box(0,0,W,2,deep);
    for(const x of [0,W-8]){box(x,9,8,130,deep);box(x+1,10,6,128,peach);box(x+2,12,2,120,honey)}
  }

  function face(g,x,y,id,m){
    const {dot,box,line,pt}=g;
    const hair=['#50324a','#9e4046','#433259'][id],shine=['#965063','#f07e59','#756197'][id];
    // 脸型和发旋分别描，第三位的圆镜片最后扣上。
    if(id===1){
      for(const d of [-1,1]){
        disc(g,x+d*21,y-5,10,20,hair);disc(g,x+26*d,y+9,7,10,hair);
        dot(x+d*27,y+9,3,7,rust);box(x+25*d-3,y+14,6,2,pink)
      }
    }
    disc(g,x,y-5,26,25,hair);dot(x-3,y-9,22,20,hair);
    for(const d of [-1,1]){
      disc(g,x+d*22,y+7,5,6,skin);dot(x+d*23,y+7,2,3,blush)
    }
    form(g,[x-22,y-8,x-15,y-17,x-3,y-21,x+15,y-16,x+22,y-6,x+22,y+10,x+18,y+17,
      x+10,y+22,x+6,y+23,x-7,y+23,x-15,y+20,x-21,y+14],blush);
    form(g,[x-21,y-6,x-13,y-15,x-4,y-18,x+14,y-13,x+21,y-2,x+20,y+12,x+15,y+17,
      x+9,y+20,x-6,y+20,x-13,y+17,x-19,y+13],id===2?'#ffdab0':skin,id===2?'#ffdab0':skin);
    if(id===0){
      form(g,[x-24,y-14,x+22,y-17,x+24,y+1,x+18,y-5,x+17,y-1,x+10,y-7,x+10,y-4,x+3,y-11,x-3,y-4,x-4,y-8,x-12,y-1,x-11,y-6,x-21,y+2],hair);
      cap(g,x,y-12)
    }else if(id===1){
      form(g,[x-25,y-13,x-16,y-25,x-6,y-30,x+9,y-29,x+19,y-23,x+25,y-10,x+23,y+6,x+17,y-8,x+14,y-5,x+5,y-12,x+7,y-6,x-2,y-7,x-7,y-5,x-8,y-12,x-13,y-5,x-18,y-3,x-19,y-8,x-23,y+6],hair);
      path(g,[x-18,y-18,x-11,y-23,x,y-25,x+10,y-23,x+15,y-20],shine,2);
      box(x-14,y-17,6,2,peach);box(x-5,y-18,3,2,peach);line(x+7,y-16,x+12,y-13,shine);
      paperPin(g,x+21,y-17)
    }else{
      form(g,[x-26,y-8,x-30,y-15,x-23,y-15,x-25,y-23,x-16,y-21,x-12,y-29,x-6,y-27,
        x-7,y-34,x+3,y-29,x+12,y-34,x+11,y-27,x+19,y-28,x+18,y-23,x+28,y-20,x+24,y-14,
        x+28,y-9,x+21,y+2,x+16,y-10,x+10,y-5,x+11,y-12,x-1,y-6,x+1,y-12,x-12,y-6,x-12,y-10,x-20,y-4,x-22,y+2],hair);
      path(g,[x-20,y-15,x-13,y-18,x-12,y-15,x-4,y-20,x+1,y-18,x+10,y-21,x+15,y-19],shine,2);
      line(x-8,y-24,x-5,y-26,shine);box(x+15,y-16,4,2,shine)
    }
    for(const d of [-1,1]){
      const u=x+10*d,t=y+4;
      const closed=m===2||m===1&&d===1;
      if(closed)path(g,[u-4,t+1,u-1,t-2,u+1,t-2,u+4,t+1],deep,2);
      else{
        dot(u,t,4,5,cream);dot(u+d,t,3,5,ink);dot(u+d,t+2,2,2,id===0?green:rust);
        line(u-3,t-4,u+3,t-4,ink,2);box(u-1,t-3,2,2,cream);pt(u+2,t+1,cream)
      }
      line(u-3,y-5+(d>0&&m===1?1:0),u+2,y-5,wine);
      dot(x+d*15,y+11,4,2,blush);
      line(x+d*14,y+10,x+d*15,y+11,rose);pt(x+d*17,y+11,rose)
    }
    pt(x,y+8,rust);pt(x+1,y+8,peach);
    if(m===0||m===1){
      form(g,[x-6,y+12,x+6,y+12,x+4,y+17,x,y+18,x-4,y+17],deep,deep);
      box(x-4,y+13,9,1,cream);dot(x,y+16,3,1,rose)
    }else if(m===2)path(g,[x-5,y+12,x-2,y+14,x+2,y+14,x+5,y+12],deep);
    else{disc(g,x,y+14,3,4,wine);box(x-1,y+16,3,1,rose)}
    if(id===2){
      glasses(g,x,y+4,9);line(x-22,y+1,x-19,y+2,ink,2);line(x+19,y+1,x+22,y,ink,2);
      box(x+11,y+11,4,1,honey)
    }
  }
  function hand(g,x,y,kind){
    if(kind===2){paw(g,x,y,true);return}
    if(kind===3){
      disc(g,x,y,8,7,skin);
      for(let i=0;i<3;i++)g.line(x-6,y-4+3*i,x-4,y-5+3*i,blush);
      return
    }
    const count=kind?4:2;
    for(let i=0;i<count;i++){
      const d=i-(count-1)/2,top=y-(kind?10:14)+(i%2?1:0),u=x+Math.round(d*(kind?5:9));
      g.line(x-2+d*3,y-1,u-2,top,ink,5);g.line(x-1+d*3,y-1,u-1,top+1,skin,3)
    }
    disc(g,x,y+1,8,7,skin);g.dot(x,y-2,6,3,skin);
    g.line(x-4,y+1,x+1,y+1,blush,2);g.pt(x+4,y-1,rust)
  }
  function person(g,x,id,m){
    const dy=[0,2,-2,3][m],y=75+dy;
    const shirt=[teal,rose,gold][id],shadow=[green,wine,rust][id],side=id===0?-1:1;
    form(g,[x-31,129,x-29,109+dy,x-21,103+dy,x-8,99+dy,x+7,99+dy,x+23,104+dy,x+30,111+dy,x+32,129],shirt);
    g.box(x-10,y+20,20,12,deep);g.box(x-8,y+19,16,12,blush);
    for(const d of [-1,1]){
      form(g,[x+d*21,y+28,x+d*10,y+22,x,y+30,x+d*11,y+36],cream);
      g.line(x+d*25,y+36,x+d*19,126,shadow,3);
      if(id===2){g.line(x+d*16,y+29,x+d*12,128,navy,5);g.box(x+d*14,119,2,2,honey)}
    }
    if(id===1)bow(g,x,y+33);
    else for(let k=0;k<3;k++)g.box(x-1,y+33+6*k,3,3,cream);
    face(g,x,y,id,m);
    const k=m===3?-side:side,X=x+30*k,Y=109+dy;
    g.line(x+21*k,120,X-3,Y,ink,9);g.line(x+21*k+1,121,X-2,Y+1,skin,7);
    hand(g,X,Y,m);
    if(m===0||m===1)g.star(x-k*29,y-18,honey,3);
    if(m===3){g.box(x+k*31,y-6,2,7,cream);g.box(x+k*31,y+3,2,2,cream)}
  }
  function bulb(g,x,y){
    frame(g,x-4,y-14,9,9,iceBlue);g.box(x-2,y-12,5,1,cream);
    disc(g,x,y,9,12,rust);g.dot(x-1,y-2,7,9,red);
    path(g,[x-5,y-3,x-4,y-6,x-1,y-8],cream,2);
    g.line(x-6,y+5,x+5,y+5,wine)
  }
  function bottle(g,x,y,c){
    form(g,[x-6,y,x-6,y-17,x-3,y-22,x-3,y-30,x+3,y-30,x+3,y-22,x+6,y-17,x+6,y],c);
    frame(g,x-5,y-34,10,5,cream);g.box(x-4,y-32,8,1,red);g.box(x-4,y-16,2,13,cream);
    frame(g,x-6,y-14,13,10,honey);g.star(x,y-9,rust);g.box(x+3,y-3,2,1,ink)
  }
  function scene(c,d){
    const g=art(c,W,H),{box,line,dot,star}=g;
    sky(g,d.bg);
    const pair=[0,1,2].filter(v=>v!==d.who);
    if(d.swap)pair.reverse();
    const mood=i=>(d.mood+i)%4;
    person(g,47,pair[0],mood(0));person(g,120,pair[1],mood(1));
    // 橘子是第三个脸孔的盖子，气管从柜台右下钻回去。
    frame(g,163,33,77,101,peach);frame(g,166,36,71,95,honey,rust);
    for(let x=171;x<236;x+=8)box(x,38,2,87,'#ffc66c');
    disc(g,201,75,36,36,deep);
    if(d.open){
      dot(201,75,33,33,purple);
      const {ctx}=g;
      ctx.save();ctx.beginPath();ctx.arc(201,75,33,0,Math.PI*2);ctx.clip();
      box(177,94,53,21,teal);
      face(g,201,78,d.who,mood(2));ctx.restore();
      form(g,[165,33,173,23,221,15,237,30,225,39,175,42],gold);
      path(g,[171,32,178,27,216,20],cream,2);line(173,39,227,35,rust);
      form(g,[201,31,210,21,222,19,217,26],green);
      star(229,52,cream,3);star(171,88,cream)
    }else{
      orange(g,201,76,34);
      // 老版五角，义卖两元。
      const mask=d.six?['111','001','111','100','111']:['111','100','111','001','111'];
      for(let row=0;row<5;row++)for(let k=0;k<3;k++)if(mask[row][k]==='1'){
        box(184+5*k,63+5*row,6,6,rust);box(183+5*k,62+5*row,5,5,cream)
      }
      const unit=d.six?['000000000','011111110','000000000','111111111','001001000','001001000','001001000','010001001','100001111']:
        ['001000000','001111100','010001000','111111111','010010001','011111111','010010001','011111111','010010001','100000011'];
      unit.forEach((v,j)=>[...v].forEach((n,k)=>{if(n==='1')box(201+k*2,66+j*2,2,2,wine)}))
    }
    disc(g,201,40,4,4,navy);box(199,38,3,2,cream);box(200,41,4,1,gold);
    if(d.six){frame(g,219,34,17,11,teal);for(let j=0;j<4;j++)line(221+j*4,35,221+j*4,43,cream);line(220,39,234,39,cream)}
    path(g,[206,115,228,116,231,101,243,94,244,132],ink,3);
    path(g,[207,116,229,117,232,102,244,95],iceBlue);
    g.line(191,125,199,118,ink,8);g.line(192,126,200,119,skin,6);
    bulb(g,203,115);dot(197,118,4,5,skin);line(197,115,201,113,skin,3);
    frame(g,0,126,W,23,red);box(2,127,W-4,6,honey);line(1,133,W-2,133,rust);
    for(let x=0;x<W;x+=14){
      box(x,134,7,7,peach);box(x+7,141,7,6,peach);line(x,141,x+7,141,pink)
    }
    bottle(g,11,134,teal);bottle(g,229,134,green);
    orange(g,157,131,10);orange(g,141,134,8);
    star(86,35,cream,3);star(79,43,honey);star(152,83,honey,3);
    sticker(g,d.stamp,d.x,d.y)
  }

  function closeup(g){
    const {box,line,dot}=g;
    frame(g,5,7,238,133,cream);
    for(const [u,i] of [[20,1],[82,0],[144,2],[207,1]]){
      const y=14+u%9;
      frame(g,u-30,y-41,62,109,[red,teal,navy][i]);
      form(g,[u-20,y-9,u,y+14,u+19,y-9,u+13,y+21,u,y+17,u-16,y+21],cream);
      bow(g,u,y+16);
      g.line(u-29,y+52,u+30,y+52,[wine,navy,purple][i],4)
    }
    box(0,75,W,73,'#d58c62');box(0,75,W,6,honey);box(0,83,W,3,rust);
    for(let i=0;i<28;i++)box(i*87%W,87+i*13%50,i%11+4,1,'#f4b978');
    bottle(g,22,118,teal);bottle(g,41,117,green);bottle(g,219,114,red);
    orange(g,61,117,15);orange(g,199,119,19);
    form(g,[94,148,104,75,144,75,157,148],'#483559');
    for(let y=82;y<H;y+=5)line(106,y,139,y-1,'#5c4667');
    g.ctx.save();g.ctx.translate(124,53);g.ctx.scale(4,4);paw(g,0,0,true);g.ctx.restore();
    for(let x=104;x<146;x+=4)box(x,87+x%7,2,2,purple);
    frame(g,97,94,54,15,navy);
    g.ctx.save();g.ctx.translate(123,100);g.ctx.scale(2.6,2.6);bow(g,0,0);g.ctx.restore();
    for(let i=0;i<4;i++){
      line(110+i*8,115,114+i*8,120,gold,2);line(110+i*8,120,114+i*8,115,honey,2)
    }
    g.star(79,50,cream,4);g.star(173,36,cream,3)
  }
  function noteBack(g,six){
    const {box,line,dot}=g;
    box(0,0,W,H,'#995655');frame(g,12,12,224,124,honey);frame(g,15,15,218,118,cream,rust);
    for(let y=34;y<131;y+=17)line(20,y,227,y,'#b6cede');
    box(193,16,1,116,'#f49e82');
    for(let i=0;i<6;i++)box(24+i*13,21,10,11,rust),box(25+i*13,22,8,9,cream);
    frame(g,181,21,42,40,mint,green);frame(g,184,24,36,34,cream,green);
    if(six)paperPin(g,202,41);else{
      g.ctx.save();g.ctx.translate(187,29);g.ctx.scale(.55,.55);cap(g,26,33);g.ctx.restore()
    }
    for(const [x,y,n] of [[26,66,4],[26,83,8],[26,100,6],[85,66,7]])
      for(let i=0;i<n;i++)path(g,[x+12*i,y-6,x+12*i+3,y-3,x+12*i+1,y,x+12*i+7,y-4,x+12*i+8,y-1],navy);
    path(g,[158,86,169,86,177,74,176,70,196,70],red,2);
    bulb(g,156,100);dot(121,119,13,8,'#d7806880');line(100,116,132,116,'#b3656c');
    box(52,8,52,17,'#e6b574ad');box(161,124,45,17,'#e6b574bd')
  }
  function pipe(g,pressed){
    const {box,line,dot}=g;
    box(0,0,W,H,navy);
    for(let y=3;y<H;y+=8)line(0,y,W,y,'#445582');
    for(let x=3;x<W;x+=8)line(x,0,x,H,'#445582');
    const circuit=[46,48,46,34,56,25,105,25,117,34,117,48,108,56,96,56,84,67,84,99,98,113,163,113,176,101,176,77];
    path(g,circuit,ink,7);path(g,circuit,pressed?gold:teal,5);path(g,circuit,cream,1);
    frame(g,34,48,31,16,iceBlue);disc(g,49,83,24,pressed?18:28,rust);
    dot(46,79,19,pressed?12:21,red);dot(38,74,6,pressed?3:7,peach);
    frame(g,154,71,50,18,navy);frame(g,173,pressed?53:61,12,24,iceBlue);
    frame(g,161,pressed?52:60,36,7,teal);frame(g,137,10,90,40,deep);frame(g,142,15,80,28,purple);
    frame(g,162,47,34,pressed?5:10,red);
    for(let x=147;x<220;x+=6)box(x,19,2,18,navy);
    disc(g,179,28,23,20,ink);disc(g,179,28,16,15,teal);disc(g,179,28,11,11,navy);dot(174,23,4,3,cream);
    if(pressed){for(const [x,y] of [[146,54],[206,67],[222,44],[231,8]])g.star(x,y,honey,4)}
    else{path(g,[30,128,40,118,50,128],honey,2);path(g,[49,128,59,118,69,128],honey,2)}
    for(let i=0;i<5;i++)box(97+9*i,126,6,3,i===4?red:cream)
  }
  const num=(x,k,f=0)=>Number.isInteger(x)&&x>=0&&x<k?x:f;
  const at=(v,max,f)=>Math.max(13,Math.min(max-14,Number.isInteger(v)?v:f));
  const scenes=['堤岸','海风','星夜','桃心'],poses=['比耶','招手','举爪','攥拳'];
  const stamps=['不贴','爪印','橘子','爱心','彩虹','星星','纸花'];
  const spots=[[31,32],[96,36],[153,35],[223,128],[106,130],[28,128]];
  const clean=(value={})=>{
    const d=value||{};
    return {who:num(d.who,3),swap:!!d.swap,open:true,bg:num(d.bg,4),mood:num(d.mood,4),
      stamp:num(d.stamp,7),x:at(d.x,W,96),y:at(d.y,H,36)}
  };
  const old=(who=0,open=false,mood=0)=>({...clean({who,mood}),open,six:who===1});
  const list=values=>[0,1,2,3].map(i=>values?.[i]&&typeof values[i]==='object'?clean(values[i]):null);
  function read(){
    const s=S.guest?{}:(S.tasks.bth||{}),gift=list(s.gift);
    return {lid:!!s.lid,who:num(s.who,3,1),solved:!!s.solved,done:!!s.done&&gift.every(Boolean),
      hint:typeof s.hint==='string'?s.hint:'',pick:num(s.pick,4),draft:clean(s.draft),
      shots:list(s.shots),gift,ten:!!s.ten,six:!!s.six,cat:!!s.cat,up:!!s.up,air:!!s.air}
  }
  // 只冲洗寄到晾衣绳上的四格。重拍时，镜头和待寄相纸都可能已换掉。
  Q.boothPrint=()=>{
    const s=read();
    if(!s.done||Q.practicing())return null;
    const gap=6,w=2*W+3*gap,h=2*H+3*gap,g=art(null,w,h),shot=document.createElement('canvas');
    g.box(0,0,w,h,cream);
    s.gift.forEach((d,i)=>{
      const x=gap+(i%2)*(W+gap),y=gap+Math.floor(i/2)*(H+gap);
      scene(shot,d);
      g.box(x-1,y-1,W+2,H+2,rust);
      g.ctx.drawImage(shot,x,y)
    });
    g.c.dataset.caption='汽水摊四连张 · '+s.gift.map(d=>stamps[d.stamp]).join('、');
    return g.c
  };
  const total=s=>s.shots.filter(Boolean).length;
  const alt=d=>{
    const pair=names.filter((_,j)=>j!==d.who);
    if(d.swap)pair.reverse();
    return scenes[d.bg]+'，从左到右，'+pair[0]+poses[d.mood]+'，'+pair[1]+poses[(d.mood+1)%4]+'。'+
      (d.open?'橘子背后是'+names[d.who]+'。':'橘子盖着，价钱'+(d.six?'两元。':'五角。'))+
      (d.stamp?stamps[d.stamp]+'贴在横 '+d.x+' 纵 '+d.y+'。':'')
  };
  const sketch=(key,label)=>'<canvas width="'+W+'" height="'+H+'" data-bth="'+key+'" role="img" aria-label="'+esc(label)+'"></canvas>';
  for(const [id,name] of Object.entries({bthBox:'sample',bthTen:'tenpic',bthSix:'sixpic',bthCat:'paw',bthStrip:'cover'}))
    Q.covers[id]=()=>Q.coverCanvas('data-bth="'+name+'"',W,H);
  function draw(c,s){
    const k=c.dataset.bth,[kind,j]=k.split('/');
    if(kind==='paw'){closeup(art(c,W,H));return}
    if(kind==='pipe'){pipe(art(c,W,H),s.air);return}
    if(kind==='back'){noteBack(art(c,W,H),j==='six');return}
    if(kind==='badge'){
      const g=art(c,30,28);
      if(+j===0){g.line(8,7,20,19,cream,2);g.line(8,19,20,7,cream,2)}
      else sticker(g,+j,15,14);
      return
    }
    let d;
    switch(kind){
      case 'lens':d=s.solved?s.draft:old(s.who,s.lid);if(!s.solved)d.six=false;break;
      case 'sheet':d=s.shots[+j];break;
      case 'saved':d=s.gift[+j];break;
      case 'sixpic':d=old(1);break;
      case 'tenpic':d=old(0,false,2);break;
      case 'flap':d=old(0,s.up);break;
      case 'cover':d=s.done?s.gift[0]:clean({who:2,bg:1,mood:3,stamp:1});break;
      default:d=clean({bg:0,mood:0,stamp:4,x:87,y:35})
    }
    if(!d)return;
    scene(c,d);if(!c.hasAttribute('aria-hidden'))c.setAttribute('aria-label',alt(d))
  }

  const btn=(key,text,val='',on=undefined,cls='tool')=>b('bth'+key,text,val,cls,on===undefined?'':'aria-pressed="'+!!on+'"');
  const chip=(act,content,i,cls,props)=>'<button type="button" data-act="'+act+'" data-val="'+i+'" class="'+cls+'" '+props+'>'+content+'</button>';
  const nav=(...links)=>'<div class="bth-links">'+links.map(p=>a(...p)).join('')+'</div>';
  const tip=text=>'<div class="bth-tip" role="status">'+esc(text)+'</div>';
  const row=(...items)=>'<div class="bth-row">'+items.join('')+'</div>';
  const messages={
    lid:'球捏下去了，人还在纸板后面。橘子顶上有颗活钉，往上掀掀。',
    flower:'她记得那回捏得手疼。翻一翻两元那张，花纸扣说的是哪一年？',
    tiny:'台前那副圆眼镜不见了。五角的相纸背后，有人签收过这颗球。',
    got:'帽檐被橘子卡住啦！五角那次冰柜勺坐在牌后。现在换你，摆四个样子，拍好一条寄回去。',
    sent:'相条晾好了。半张谱在报纸那一楼回了话，小领结也送回去了。',
    edit:'这格已经洗过。再拍一次才会换掉原来的样子。',
    restore:'送出去的那条已经取回一份。随意选一格重拍。'
  };
  function instruction(s){
    if(s.hint==='short')return '相条还缺 '+(4-total(s))+' 格。点虚线空格，再捏快门。已经拍好的会留着。';
    if(s.hint==='move')return '先挑一枚小贴纸。点画面或拖动都行，也能在画面上按方向键微调。';
    if(Object.hasOwn(messages,s.hint))return messages[s.hint];
    if(!s.solved)return '2010 年五角一条。把红球交给当年按快门的那位，想个法子让三张脸都露出来。';
    if(total(s)===4)return '四格齐了。点小照片可单独重拍，寄出时只收下方相条里的四格。';
    return '第 '+(s.pick+1)+' 格 · '+(s.draft.stamp?'在画面上点按、拖动或用方向键移贴纸。':'选贴纸后点画面摆位置。')+'摆好再拍，点下方小格可以换拍。'
  }
  function evidence(id,s){
    let artKey,desc,control;
    if(id==='bthTen'||id==='bthSix'){
      const six=id==='bthSix',key=six?'six':'ten',turned=s[key];
      artKey=turned?'back/'+key:key+'pic';
      desc=turned?(six?'背纸 · 2016.06.04　两元一条。红球交花纸扣，帽子和眼镜站在摊前。':'背纸 · 2010.05.22　五角一条。师傅小字「冰柜勺」旁画着红球和一顶缺口蓝帽。'):
        (six?'2016 年第一格。左边蓝帽，右边眼镜，橘子边钉了一块格子布。':'2010 年第三格。纸花和眼镜站在摊前。右边的橘子上写着五角。');
      control=btn('Flip',turned?'看正面':'翻到背纸',key,turned)
    }else if(id==='bthPear'){
      artKey='flap';control=btn('Flap',s.up?'把橘子放下':'试着掀橘子','',s.up);
      desc=s.up?'原来这儿还能探出一张脸。红球就在圆孔下头，伸手够得着。':'排练用的纸板。摸着上边的小铜钉，价签从底下往上翻。'
    }else if(id==='bthWire'){
      artKey='pipe';control=btn('Air',s.air?'松开气囊':'捏一下红球','',s.air);
      desc=s.air?'左边的球瘪了，软管通到右边，活塞往上顶了一下。松开再拍下一格。':'球里装的是空气。管子沿着玻璃柜绕出去，正好够到价签后。'
    }else if(id==='bthCat'){
      artKey='paw';control=btn('Seam',s.cat?'放远一点':'看腕子上的针脚','',s.cat);
      desc=s.cat?'四道黄线，底下还有个按扣。花纸扣把另一只按扣钉在黑绒手套上，正好配一对。':'合照下沿。桌沿往上有一只举起的爪子，手腕上别着个小黑结。'
    }else return '';
    return '<figure class="bth-card'+(id==='bthCat'&&s.cat?' bth-close':'')+'"><div class="bth-photo">'+sketch(artKey,desc)+
      '</div><figcaption>'+(!S.guest?control:'')+'<span role="status">'+desc+'</span></figcaption></figure>'
  }
  function choose(s){
    return '<div class="bth-tools"><b>红球交给谁</b><div class="bth-names">'+
      names.map((name,i)=>btn('Who',name,i,s.who===i)).join('')+'</div>'+
      btn('Lid',s.lid?'把价签放下':'掀起橘子价签','',s.lid)+
      btn('Try','捏红球 · 试第四格','',undefined,'primary')+
      '<small>蓝帽是冰柜勺，头戴纸花的是花纸扣，圆眼镜是前排小字。</small></div>'
  }
  function tools(s){
    const d=s.draft;
    return '<div class="bth-tools"><div class="bth-row">'+btn('Seat','换主角')+btn('Swap','换边')+btn('Mood','换动作')+'</div>'+
      row(...scenes.map((n,i)=>btn('Sky',n,i,d.bg===i)))+
      '<div class="bth-stamps" role="group" aria-label="选贴纸">'+stamps.map((v,i)=>
        chip('bthStamp','<canvas data-bth="badge/'+i+'" width="30" height="28" aria-hidden="true"></canvas>',i,'bth-stamp',
          'aria-pressed="'+(d.stamp===i)+'" aria-label="'+v+'" title="'+v+'"')).join('')+'</div>'+
      row(btn('Move','移一格'),btn('Snap',(s.shots[s.pick]?'重拍':'拍下')+'第 '+(s.pick+1)+' 格','',undefined,'primary'))+
      '<small>橘子里是'+names[d.who]+'　·　'+scenes[d.bg]+'　·　'+stamps[d.stamp]+'</small></div>'
  }
  function filmstrip(s){
    const film=s.shots.map((d,j)=>chip('bthPick',d?sketch('sheet/'+j,alt(d)):'<span>＋ '+(j+1)+'</span>',j,'bth-print',
      'aria-pressed="'+(j===s.pick)+'" aria-label="'+esc('第 '+(j+1)+' 格，'+(d?alt(d):'还空着'))+'"')).join('');
    return '<div class="bth-film"><div class="bth-slots" role="group" aria-label="选中一格继续拍">'+film+'</div>'+
      btn('Send','寄出 '+total(s)+' / 4','',undefined,'primary')+'</div>'
  }
  function studio(s){
    if(S.guest)return '<figure class="bth-card">'+sketch('sample','汽水摊拍照亭的公开样张')+'<figcaption>河堤义卖摊　／　图床样片</figcaption></figure>';
    const d=s.solved?s.draft:old(s.who,s.lid);
    const pic='<canvas width="'+W+'" height="'+H+'" role="img" data-bth="lens" aria-label="'+esc(alt(d))+'"'+
      (s.solved?' tabindex="0" aria-keyshortcuts="ArrowLeft ArrowUp ArrowRight ArrowDown" aria-describedby="bthHelp"':'')+'></canvas>';
    const label=s.solved?'四连张　/　自由换装':'五角一次　/　还原第四格';
    const reward=s.done?'<div class="bth-reward"><b>你寄的相条挂在麻绳上了</b>'+
      nav(['choPress-2','去报社收回话'],['choSeat-7','看第三十七条领结'],['bthStrip','看我的大相条'])+
      row(btn('Again','另拍一条'),btn('Copy','取回已寄的四格'))+'<small>寄出下一条以前，旧相条会一直保留。</small></div>':'';
    return '<div class="bth-machine"><div class="bth-bar"><b>橘子汽水照相亭</b><span>'+label+'</span></div>'+
      '<div class="bth-bay"><div class="bth-lens">'+pic+'</div>'+(s.solved?tools(s):choose(s))+'</div>'+
      '<div id="bthHelp" class="bth-tip" role="status">'+instruction(s)+'</div>'+
      (s.solved?filmstrip(s):nav(['bthTen','谁签收了红球'],['bthPear','橘子背后'],['bthSix','两元的那一年']))+
      '</div>'+reward
  }
  function exhibition(s,press){
    const cap=press?'半张谱　「这下我也会数了。三个人，四张。那只猫爪单算，借我夹一下。」':
      '前排小字　「你的四张我一格都没剪。最上头那行字，给夹子夹去吧。」';
    return '<div class="bth-gift"><b>'+cap+'</b><div class="bth-pins">'+
      s.gift.map((d,i)=>chip('bthBig',sketch('saved/'+i,alt(d)),i,'bth-shot','aria-label="'+esc('放大第 '+(i+1)+' 格。'+alt(d))+'"')).join('')+
      '</div><small>汽水摊　·　你寄来的四连张　/　点一格放大</small>'+
      nav(['bthBox','再去拍'],['choSeat-7','猫爪的领结呢'],press?['bthStrip','相纸晒在哪里']:['choPress-2','去看报社夹的那一份'])+'</div>'
  }
  function panel(id,s){
    if(id==='bthBox')return studio(s);
    if(id==='bthStrip'&&!s.done)return '<figure class="bth-card">'+sketch('cover','蓝色海面的四连张样片')+
      '<figcaption>试洗样张，麻绳另一头还空着。'+a('bthBox','去拍一条','primary')+'</figcaption></figure>';
    if(id==='bthStrip'||id==='choPress-2')return s.done?exhibition(s,id==='choPress-2'):'';
    if(id==='choSeat-7'&&s.done)return '<div class="bth-gift"><b>花纸扣　·　给指挥的回条</b>'+sketch('paw','系着黑领结的绒布猫爪')+
      '<p>四道黄线对上了！当晚手套上的小领结跟着演出服进了箱子。它戴回去了。学校三十六，汽水摊一，合起来正好。</p>'+
      '<small>谁把合照塞进报社信箱，信封上没写。</small>'+nav(['bthStrip','看看你寄去的那条相纸'],['bthCat','翻看当年那张合照'])+'</div>';
    return evidence(id,s)
  }
  function show(s,j){
    if(!s.done)return;
    const d=s.gift[j];
    modal('汽水摊　/　相条第 '+(j+1)+' 格','<div class="bth bth-large">'+sketch('saved/'+j,alt(d))+tip(alt(d))+
      row(btn('Prev','← 上一格',(j+3)%4),btn('Next','下一格 →',(j+1)%4))+'</div>','big')
  }
  function align(root,node){
    if(!node||!paper.contains(node))return;
    const shell=root.querySelector('.bth-machine,.bth-card');
    if(!shell)return;
    const view=paper.getBoundingClientRect(),size=paper.clientHeight-10;
    let r=shell.getBoundingClientRect();
    if(r.height>size){
      const a=node.getBoundingClientRect(),picture=shell.querySelector('.bth-lens,.bth-photo')?.getBoundingClientRect();
      if(!picture)return;
      const top=Math.min(a.top,picture.top),bottom=Math.max(a.bottom,picture.bottom);
      r=bottom-top<=size?{top,bottom,height:bottom-top}:a
    }
    if(r.top<view.top+4||r.bottom>view.bottom-4)paper.scrollTop+=r.top-view.top-Math.max(5,(view.height-r.height)/2)
  }
  function movable(c){
    let pointer=null,start=null;
    function move(x,y){
      if(S.guest||!c.isConnected)return;
      const s=read();if(!s.solved)return;
      s.draft.x=at(x,W,96);s.draft.y=at(y,H,36);
      if(!s.draft.stamp)s.draft.stamp=1;
      s.hint='';S.tasks.bth=s;draw(c,s);
      const root=c.closest('[data-bth-page]');
      root.querySelector('.bth-tip').textContent='贴纸　横 '+s.draft.x+'　纵 '+s.draft.y+'　·　捏快门把这一格拍下来。';
      root.querySelector('.bth-tools small').textContent='橘子里是'+names[s.draft.who]+'　·　'+scenes[s.draft.bg]+'　·　'+stamps[s.draft.stamp];
      for(const btn of root.querySelectorAll('.bth-stamp'))btn.setAttribute('aria-pressed',+btn.dataset.val===s.draft.stamp)
    }
    function point(e){
      const r=c.getBoundingClientRect();
      move(Math.round((e.clientX-r.left)*W/r.width),Math.round((e.clientY-r.top)*H/r.height))
    }
    Q.dragSurface(c);
    c.onpointerdown=e=>{
      if(pointer!==null||e.button!==0||S.guest)return;
      e.preventDefault();pointer=e.pointerId;start=read();c.setPointerCapture(pointer);c.focus({preventScroll:true});point(e)
    };
    c.onpointermove=e=>{if(e.pointerId===pointer)point(e)};
    c.onpointerup=e=>{if(e.pointerId===pointer){pointer=null;point(e);persist()}};
    c.onpointercancel=e=>{
      if(e.pointerId!==pointer||S.guest)return;
      pointer=null;S.tasks.bth=start;draw(c,start);
      const root=c.closest('[data-bth-page]');
      if(root){root.innerHTML=studio(start);hydrate(root)}
    };
    c.onkeydown=e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||S.guest)return;
      const step=e.shiftKey?1:4,dir={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]}[e.key];
      if(!dir)return;
      e.preventDefault();e.stopPropagation();
      const d=read().draft;move(d.x+dir[0],d.y+dir[1]);persist()
    }
  }
  function hydrate(el){
    const s=read();
    for(const c of el.querySelectorAll('canvas[data-bth]')){
      draw(c,s);
      if(c.dataset.bth==='lens'&&s.solved&&!S.guest)movable(c)
    }
    const big=el.querySelector('.bth-large');
    if(big)big.onkeydown=e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();e.stopPropagation();
      big.querySelector('[data-act='+(e.key==='ArrowLeft'?'bthPrev':'bthNext')+']').click()
    }
  }
  function refresh(root,key,val,button,s){
    const focus=document.activeElement===button||button.matches(':focus-visible');
    root.innerHTML=panel(root.dataset.bthPage,s);hydrate(root);
    let target=[...root.querySelectorAll('[data-act]')].find(n=>n.dataset.act===key&&n.dataset.val===val);
    if(key==='bthTry'&&s.solved)target=root.querySelector('[data-act=bthSnap]');
    if(key==='bthSend'&&s.hint==='sent')target=root.querySelector('[data-go="choPress-2"]');
    if(key==='bthAgain'||key==='bthCopy')target=root.querySelector('[data-act=bthSnap]');
    if(focus)target?.focus({preventScroll:true});
    if(s.hint==='sent')target?.scrollIntoView({block:'nearest',inline:'nearest'});
    else align(root,target)
  }
  Q.modules.push({
    block(r){
      if(!r.id.startsWith('bth')&&r.id!=='choPress-2'&&r.id!=='choSeat-7')return '';
      const content=panel(r.id,read());
      return content?'<section class="bth" data-bth-page="'+r.id+'">'+content+'</section>':''
    },
    hydrate,
    action(key,val,button){
      if(!key.startsWith('bth'))return false;
      if(S.guest)return true;
      const s=read(),n=+val;
      if(['bthBig','bthNext','bthPrev'].includes(key)){
        show(s,num(n,4));ins.querySelector(key==='bthPrev'?'[data-act=bthPrev]':'[data-act=bthNext]')?.focus({preventScroll:true});
        return true
      }
      const root=button.closest('[data-bth-page]');if(!root)return true;
      const d=s.draft;s.hint='';
      switch(key){
        case 'bthFlip':if(val==='ten'||val==='six')s[val]=!s[val];break;
        case 'bthFlap':s.up=!s.up;break;
        case 'bthSeam':s.cat=!s.cat;break;
        case 'bthAir':s.air=!s.air;break;
        case 'bthLid':s.lid=!s.lid;break;
        case 'bthWho':s.who=num(n,3);break;
        case 'bthTry':
          if(!s.lid)s.hint='lid';
          else if(s.who)s.hint=s.who===1?'flower':'tiny';
          else{s.solved=true;s.hint='got';s.draft=clean({stamp:1})}
          break;
        case 'bthSeat':d.who=(d.who+1)%3;break;
        case 'bthSwap':d.swap=!d.swap;break;
        case 'bthMood':d.mood=(d.mood+1)%4;break;
        case 'bthSky':d.bg=num(n,4);break;
        case 'bthStamp':d.stamp=num(n,7);break;
        case 'bthMove':{
          if(!d.stamp)s.hint='move';
          else [d.x,d.y]=spots[(spots.findIndex(([x,y])=>d.x===x&&d.y===y)+1)%spots.length];
          break
        }
        case 'bthPick':
          s.pick=num(n,4);
          if(s.shots[s.pick])s.draft=clean(s.shots[s.pick]);
          break;
        case 'bthSnap':{
          s.shots[s.pick]=clean(d);
          if(total(s)<4){
            do{s.pick=(s.pick+1)%4}while(s.shots[s.pick]);
            d.mood=(d.mood+1)%4
          }
          break
        }
        case 'bthSend':
          if(!s.solved||total(s)!==4)s.hint='short';
          else if(JSON.stringify(s.shots[s.pick])!==JSON.stringify(d))s.hint='edit';
          else{s.gift=list(s.shots);s.done=true;s.hint='sent'}
          break;
        case 'bthAgain':if(s.done){s.shots=list([]);s.pick=0}break;
        case 'bthCopy':
          if(s.done){s.shots=list(s.gift);s.pick=0;s.draft=clean(s.shots[0]);s.hint='restore'}
          break;
        default:return false
      }
      S.tasks.bth=s;
      refresh(root,key,val,button,s);persist();
      if(s.hint==='sent')notify('相条晾好了，去报社和半张谱那儿看看。');
      return true
    }
  })
})();
