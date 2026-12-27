// 西堤旧货场。小光圈说的白墙在另一卷上，抽屉里寄存的试机条也另有来历。
(()=>{
 'use strict';
 const A='旧皮套',B='晾片夹',C='天台鲤',D='小光圈',E='小半卷',F='照相丁',G='双线缝',
  H='向晚',I='卷边地图',J='顶针婆婆',K='折耳朵',L='前排小字',M='卷尺猫',N='木刨花';
 function post(id,site,who,time,title,body,tags,board,links=[],detail=''){
  Q.page(id,site,title,who,time,body,{tags,links,detail,...(site==='home'?{skin:board}:{board})});
  return (name,h,text,refs=[])=>Q.reply(id,name||who,h.length===5?time.slice(0,11)+h:h,text,{links:refs})
 }
 const route=(from,to,title)=>(Q.more[from]??=[]).push([to,title]);
 route('tgmFilm-4','ocmWhite','另一卷也偏红，能借你调白墙的法子试试吗？');
 route('bthTen-4','ocmDrawer','小半卷说的那只抽屉，后来收了一条屋顶的试机片');
 route('dv','ocmShop','旧货摊上挑相机 · 拍下西堤屋顶');
 Q.people[A]={id:'ocmCase',ico:'pc',sig:'转盘先别碰，底下还有半个价签呢。',online:'西堤的摊布晾干以后',
  hobby:'周日帮舅舅摆二手摊，认老相机的皮套，捡忘记带走的小螺丝',friends:[B,C,N,D],
  avatars:['2014 缺一角的牛皮套','2015 一卷黑胶布','2021 朝着天的银镜头']};
 Q.people[B]={id:'ocmPeg',ico:'image',sig:'夹住孔，别夹住人家的云。',online:'冲印店卷帘门落到膝盖时',
  hobby:'给街坊扫旧底片，用有颜色的夹子把同一卷串下来',friends:[A,C,D,E],
  avatars:['2014 蓝夹子压一小格','2018 有牙的小抽屉','2021 单眼放大镜里一扇窗']};
 Q.people[C]={id:'ocmRoof',ico:'fish',sig:'风往东，今天的香味也往东。',online:'娘把灶头收干净，我把杆子收回来',
  hobby:'跟母亲在西堤屋顶下卖炸鱼，缝会在天上游的布鱼',friends:[A,B,G,J],
  avatars:['2014 蓝花围裙扎蝴蝶','2018 裹了报纸的竹竿','2021 咬住一口晚霞的鲤鱼']};
 Q.doorbell.ocmCase=['你要看这只皮套？我没找到能严丝合缝装进去的东西。','能借我比比手掌吗？',
  '刚好？我舅舅的手放进去只到虎口，剩下四根手指头还要提一袋橘子。你戴着走一圈吧。','ocmFair','旧货摊边的一双手'];
 Q.doorbell.ocmPeg=['窗边那排夹子咬住的东西，你猜哪一个最沉？','最大的木头夹？',
  '小蓝的。咬一张小相片，里头挤满了人，头一排连肩膀都得侧着搁。','ocmWhite','放大一格试试看'];
 Q.doorbell.ocmRoof=['坐下慢慢吃，我先把窗缝拉开。你看外面那根绳，是不是在抖？','有小鸟落上去了？',
  '有一只麻雀，天天准时来。它不肯吃鱼，想从绳头上捡几根线，在我家瓦缝里盖房子。','ocmLine','给绳子留一个结'];
 Q.echoPlace(A,t=>t.ocm?.done,'ocmAsk','西堤旧摊压了一张干净的试机照');
 Q.echoPlace(B,t=>t.ocm?.done,'tgmFilm-4','白墙旁夹进了另一卷的试片');
 Q.echoPlace(C,t=>t.ocm?.done,'bthTen-4','冲印店的小抽屉有了鱼签');

 const bag=post('ocmCase','home',A,'2014-03-14 18:28','空套子套空套子，最后摸出个糖块',
  '舅舅把我叫过去帮着理摊。大箱子里的皮套没一个配得上机器，索性从大到小套起来，提一回全搬走。最小的那只摇起来有声，我把纽扣一掀，掉下来一块薄荷糖，包装纸都磨成了毛玻璃。',
  '旧皮套 二手相机 旧货 西堤 摆摊 薄荷糖','pixel');
 bag(B,'18:56','那只小的卖不卖？店里的量光表没套子，整天裹着一副手套。');
 bag('','19:02','拿来试，只收一块糖。舅舅说得给原来的糖找个伴儿。');
 bag(C,'19:23','你明天过来吃饭吗？娘剥了一大块橘子皮晒在窗下，你那袖口上的味道正好拿它熏熏。');
 bag('','19:38','我不用，舅舅要。那股子皮味跑进车筐，他说连带去的馒头都有点弹。');
 bag(N,'20:09','箱子要是也有味，太阳底下打开晒。左边合页上的两颗钉给你补齐了。');
 bag('','2015-04-15 10:30','拎上了轻的那一只。行家看一眼就问，这回又准备拿什么换什么。');
 bag('','2018-07-08 20:17','一批相机卖完，有个顾客给我寄来只花皮套，说老伴儿怎么都嫌它长。');
 bag('','2021-10-16 17:21','现在小号装零钱，大号装点心。连之前那块毛玻璃糖纸也给人拿去压进了书里。');

 const peg=post('ocmPeg','home',B,'2014-03-15 13:19','谁拿走了两只蓝夹子，换了一对红的',
  '架上蓝的夹试拍，红的夹等人回来的照片。今早开门，迎面三排全红。最上面那张街口的招贴，印了三张没人拿，我怎么会把它夹到同一个颜色底下去。',
  '晾片夹 蓝夹子 冲印店 试拍 底片','sea');
 peg(E,'13:32','你先回头看一眼，顶上那条绳子一头是不是系到了门后？');
 peg('','13:46','开错门了。里外两扇，一扇出去看全红，走到后头满眼蓝。');
 peg(A,'13:54','刚送个东西过去。前头挂着半片玻璃，你人从里头走，肩膀在外头走。');
 peg('','14:01','量光表装进去了。多出来的半寸我塞了张相纸样本，把搭扣垫起来正好。');
 peg(C,'14:36','借个红夹子，我拿回去夹菜单。写着等人回来，听着舒服。');
 peg('','2015-04-16 13:40','没等人回来，先等着一根挂红夹子的绳子。哪个摊位派来的？');
 peg('','2018-07-09 17:21','今天那几条窄的都得夹上角，门一开就吹过去贴上别人的脸。');
 peg('','2021-10-15 22:09','夹了七年片，终于给自己照了张证件照。拿到手就用两只蓝的夹住，倒着挂。');

 const rooftop=post('ocmRoof','home',C,'2014-03-16 12:54','蓝花围裙太长，楼上打一只结，楼下也能看见',
  '娘让我把围裙拿到楼上晾，带子太长，落到楼下窗口。她接住一根，往上系个布包，拉上来是两个热馒头。下回我想吃什么，往底下放个空包。',
  '天台鲤 西堤 炸鱼 围裙 屋顶 布包','lemon');
 rooftop(A,'13:07','刚刚我从底下走，看见一条带子绕着电线。你娘送饭还拐个弯？');
 rooftop('','13:11','那是白的，晾衣绳松了。蓝的归我。没有电线，只有一根脚踏车的旧刹车线。');
 rooftop(J,'13:47','你来认认哪块布是前襟。裁完了，你娘又问我袖套去哪儿了。');
 rooftop('','13:55','您先留一小块给我。我想给上头那根竹竿缝个会动的招牌。');
 rooftop(B,'15:25','安好说一声。别把东窗遮住了，我的蓝夹子还指着它那半天太阳。');
 rooftop('','2015-04-18 16:02','今天我娘把最后那块递给常来照相的。她自己还没吃上，忙完我上楼去收。');
 rooftop('','2018-07-09 20:08','围裙边又剪去一截，够给门口的竹凳缝一只套。馒头以后直接从楼梯端上来。');
 rooftop('','2021-10-17 09:34','我娘把包挂出去了，等了一上午没人提。刚才问我新楼梯修好了没有。');

 const fair=post('ocmFair','press',H,'2014-03-23 08:11','西堤旧货场，一张蓝布上排了十一只照相机',
  '旧货场靠里一排，两位摊主拿旧饭盒装小配件。客人试着拎一只沉甸甸的金属机身，问会不会倒走。摊主从旁边捡出一个小圆盘递过去，说倒的是隔壁的闹钟。',
  '西堤旧货市场 老照相机 二手 老物件 旧闹钟 试机','周末逛街',[['ocmCase','摆摊前翻了翻大箱子']]);
 fair(A,'08:24','十只半。最中间那只没有后盖，底下只能装螺丝，拿来当盘子用的。');
 fair('','08:35','还有一只银的，绕了条绳子。那只也有短处吗？');
 fair(A,'08:58','拨轮有点涩。先别下手，我舅舅想找认识的人拍一卷回来看看。');
 fair(D,'10:42','试机的片子好找。我那有一卷没用完的，剩五六张，全够拍你舅舅。');
 fair(C,'11:03','要拍就到我店门前来，摆四桌能照到六桌。对面冲印店有面镜子。');
 fair(B,'11:54','门一拉，镜子就挪到墙后面去。等我给你把门撑住。');
 fair('','12:11','吃饭时过去，门倒是开着，镜子正中间有一张手写的价目表。');
 fair(A,'13:15','改天吧。舅舅的那条带子有人挑走了，银的那只我拎回去先用着。');

 const white=post('ocmWhite','dv',B,'2014-04-12 19:36','借一面白墙，试试银壳相机为什么总有一条红',
  '小光圈给少年宫那一卷调过颜色。我这儿另有一条试机片，照一面刷白的山墙。贴着灰纸把颜色调正，中间的墙白了，靠右还留着一抹红。我把夹子从红的换成蓝的，没用。',
  '调色 试机 偏红 片边 红雾 山墙 晾片','试片台',[['tgmFilm-4','调回白墙的那一格'],['ocmFair-3','留在摊上等人试的机器']]);
 white(D,'19:55','你扫的时候裁了多少？把上下那排小牙也带出来看看。');
 white('','20:08','店里那块片夹有挡边。明天把旧纸板切一个大口子，给它空出来。');
 white(A,'20:20','站在街上看墙的时候我就想说，水管边上新粉了一块，白得不大一样。');
 white(B,'20:31','右边那块红在水管外面。你拿的样片把管子也裁过去了？');
 white(E,'20:52','翻个身再扫，看看红也跟着翻不翻。我的机器上回给客人平白添了一颗小痣。');
 white('','21:10','痣跟着翻了。我贴着灯箱看，肉眼也瞧得出来。');
 white(C,'2014-04-13 10:19','早上我家那面墙给人刷了三道方框。你叫他们刷的？');
 white('','2014-04-13 10:45','我是蹲下找水管。画方框的是边上来安窗框的师傅，我俩商量着一块儿站，省得各挡各的。');

 const line=post('ocmLine','press',C,'2015-04-11 11:28','竹竿不挂字，熟客抬头看看就知道锅里还有没有',
  '去年在本版看过旧货场。现在我也想摆点东西，地方在自家屋顶。娘说谁认得你，客人从堤上走过，哪能一个个追着问。昨晚跟她商量好，锅里有鱼就挂一条，卖完往回收。',
  '西堤小吃 炸鱼 竹竿 老招牌 布鱼 屋顶','食街门脸',[['ocmRoof-4','给那根杆子留了一块布']]);
 line(H,'11:40','几斤的能挂稳？替你把问题登在小报上。');
 line('','11:47','半尺布，一截竹圈，不够半斤。大的小的听风的，风小就是扁的。');
 line(J,'12:32','你说要个能兜风的口子，头里结一圈硬的，后边放松。尾巴缝住了记得拆。');
 line('','13:12','拆了，留一个手指宽的缝。那块红的往身上放，眼睛我拿围裙上富余的扣。');
 line(A,'13:25','下午我带相机过去。把银的寄在你家门口，我先去后头配条带子。');
 line(B,'14:08','留两张给我。我拿黑纸做了个遮光罩，想再拍一下你们那面墙。');
 line('','16:01','今天别等了。娘说鱼上去之前就卖完了。我给它打了个活结，明天一拉就行。');
 line(H,'16:15','把活结留给我拍个近的，隔壁晒毛巾也缺这么一手，收的时候老卡在墙边。');

 const seam=post('ocmSeam','dv',A,'2015-04-15 18:30','顶上这条缝贴牢了，傍晚的水塔边还是红的',
  '店门前拿银的那只拍了几格。全程没打开后盖，用黑胶布封住上沿，镜头前套了一小段黑纸筒。拍完拿下去看，水塔旁边那一道红的还长了个尖。舅舅说这回倒拍得像个东西了。',
  '黑胶布 试拍 水塔 红光 漏光 胶片相机 后盖','试片台',[['ocmWhite','年前那面墙'],['ocmLine-6','向冲印店借黑纸筒']]);
 seam(B,'18:44','上回我让你看齿孔，这回怎么又给裁了？');
 seam('','18:53','没裁。图传不上来，我拿小机器对着相纸翻拍，边上有手指头，躲开了。');
 seam(E,'19:23','你贴的是上头。扣子那边呢？还有转轴那一条，看里面有没有碎渣往下落。');
 seam('','19:48','拇指蹭了一下，蹭出一弯黑的。我当是舅舅修闹钟没洗手。');
 seam(C,'20:16','水塔下面那块白铁皮拍全了吗？边上好像有我娘的袖子。');
 seam(B,'20:30','最后三格我没给你剪散，收进长信封里。你来拿，窗子边上第一格。');
 seam('','20:49','好。谁先去谁拿。我明天下午去找一卷新胶布，顶上贴的那块已经往下滑了。');
 seam(D,'21:14','记得每贴一次记一笔，你换了三样东西，一回好了，下回拆哪一样？');

 const spare=post('ocmSpare','press',A,'2015-04-19 10:12','换物启事，一块黑绒换我三只旧镜头盖',
  '西堤旧货场。想找薄薄一片黑绒，掌心那么长，用在旧相机后盖合页一侧。我手里有三种口径的镜头盖，您自己挑。装不了的我舅舅还拿来装零钱。',
  '二手市场 换物 黑绒 旧相机 海绵 合页 镜头盖','读者对换',[['ocmSeam-4','那点蹭得掉的黑东西']]);
 spare(G,'10:46','银幕外一圈黑布，你先来摸一下，边上掉毛那一圈可别拿。');
 spare(A,'10:58','我在西头，要到四点才收。两只手摸得都是油，拿块小的放门房可好。');
 spare(B,'11:14','我跟她去。旧东西里头那层沫子干了就散，拿纸托着，别撒进片仓去。');
 spare(N,'11:29','还有不合的盖送来我给你做个小盘子，抽屉里隔开两格正好。');
 spare(C,'12:52','你们上礼堂要绕过来吗？我家柜上有样东西，黑得很，量过还多两指。');
 spare('','13:12','先要你那样。舅舅想趁下周赶集，把它再摆出来一次。');
 spare(C,'16:28','交给夹子了。布里包着一个银扣，那个是我娘围裙上的，莫剪掉。');
 spare('','18:45','扣给你留着！没要镜头盖，我拿个最小的扣在上头，给它做了只盒。');

 const drawer=post('ocmDrawer','pic',B,'2018-07-09 18:42','落单底片抽屉里有一条水塔，连着三格',
  '三年前叫人来拿的信封，横过来卡在抽屉背后。原来是这抽屉只收零散的几格，来一条长的就打不开。今天换了滑道，那几张终于掉在我鞋上。信封写「顶上贴过」，底下还有两个字。',
  '冲印店 落单底片 水塔 小抽屉 样片 后盖 试卷','漏领相片',[['bthTen-4','早些年小半卷提到的那一格抽屉'],['ocmSeam-6','夹在信封里的三格']]);
 drawer(A,'18:53','我去过！那天窗口换了人，说前头有个穿花的已经拿走了。');
 drawer('','19:02','你等我看看袋背。那两个字是后加的，头一个像是补。');
 drawer(C,'19:18','穿花的是我，领走的是我娘站在铁皮边上的单人照。我自己的都没领。');
 drawer(L,'19:30','这种抽屉我也找过。最底下一层拉开以后得拿掌心往上托一托。');
 drawer(E,'20:26','你把整条放在窗台上瞧，压一张白纸。我想看两格当中那点地方。');
 drawer('','21:02','给你放上来，最右边糊了一块，过了小牙还连着红，隔过去又淡。');
 drawer(A,'21:09','补字后面是个侧字吧？正着看一个人旁，后头还有两竖。');
 drawer('','21:24','看着像。别把那两个字当成拍之前贴过。我喜欢拍完在边上写下回要干的事。');

 const pan=post('ocmPan','dv',B,'2018-07-10 15:04','把三格水塔推来推去，怎么还有一处不肯动',
  '从左到右，第一格水塔在右边，第二格正当中，第三格往左跑了。再看底片最右那道宽红，三下都留在原地。有人拿手指压着说，这里头有个尖儿跟着水塔跑，快把手拿开。',
  '试拍 三格 漏光 红尖 水塔 底片 齿孔','逐格看',[['ocmDrawer-6','连着片边的红雾']]);
 pan(D,'15:19','把右边那道雾先挡住，指头往画里挪一点。');
 pan('','15:28','挡住了，塔边还有一小抹，像铅笔在上面打了个叉。');
 pan(A,'15:40','那几张是换黑绒之前的。我原来只会沿着顶上绕胶布，底片全叫我搅浑了。');
 pan(C,'16:06','我拿张窗户纸压在屏幕上描，水塔边有根细线从尖头穿过去。');
 pan(E,'16:27','你描的那条线到哪儿断的？我从冲印店往上看，先遇见晾晒床单的绳子。');
 pan('','16:41','右边挨着矮房子。从矮房子往上，一条是绳，一条接过去立起来。');
 pan(C,'17:18','等我问问我娘，那个时候我们家那根杆子到底挂在哪边。');

 const map=post('ocmMap','press',I,'2018-07-12 09:26','一张西堤小吃旧地图，谁认得塔下这把红剪子',
  '照图找吃的。先过冲印店，沿旧货场往西，水塔下面我画了把红剪子，到了跟前是一家炸鱼的。记号是照着一张小照片画的，收照片的匣子里只剩背面的胶印。',
  '西堤小吃图 炸鱼摊 屋顶 红剪子 旧街','读者认路',[['ocmPan-4','有人从水塔下描出一根线']]);
 map(H,'09:40','你把旁边那摊修鞋的标成什么？我手上这张有把蓝剪刀。');
 map('','09:54','标了把锤子。蓝剪刀在巷子口，是我剪刘海的那一家。');
 map(A,'10:22','我夹在价签里头的那张也画了把剪子。原来这么多年我找错了店。');
 map(C,'10:52','当时那根杆子是斜的，我娘说往东偏一偏，靠墙摆的几桌也能看到。');
 map('','11:07','我从小路口过去，正好只瞧得见伸出来的一小截。');
 map(B,'12:31','那张图的照片你记得多大？我这儿剩一小条，往下没有路面，只有屋顶。');
 map('','12:39','半个巴掌，左边有人比了两根指头。我想想，没准这是半张。');
 map(C,'13:12','那是我娘。问她还有多少份，她腾不出两只手，先比一个二。');

 const ask=post('ocmAsk','press',A,'2021-10-17 08:45','二手相机再次摆上摊，屋顶的晚霞到底算不算毛病',
  '西堤里面那家摊子，银的。六年前给后盖合页换了绒布，再试的时候，水塔边上照旧红一小截。我把它拎回家，当成坏的，一直没往外摆。今天旧主路过，拿一张旧照给我看，问我那条红尾巴怎么拍的。',
  '二手相机 旧货市场 试机 漏光 西堤 晚霞 屋顶 红尾巴 出摊','旧货场小信箱',[['ocmSpare','当年给它换的黑绒'],['ocmMap','地图上那点红']]);
 ask(B,'09:13','三年前从抽屉里拽出来的那条，是换绒以前的。换完的还有吗？');
 ask('','09:19','有一张相纸。舅舅怕人笑话，把管这个的价签翻了个面当作相框。');
 ask(C,'09:52','摊子别走开。把它借我，我把东西从屋里搬上去试试。');
 ask('','10:08','你要拍你娘吗？她要站在水塔底下，戴那顶红帽子就行。');
 ask(C,'10:16','我娘在下头看。要是我把东西装反了，她往楼板上敲两下。');
 ask(H,'10:47','借来时别忙装片，后盖四周和镜头的样子分别留一张，试完前后好比。');
 ask(B,'11:14','我去拿三脚架。先把看得见片边的那张印出来，今天要是没太阳也好比划。');
 ask(A,'11:51','没想到卖货摆了半天，回来多两台。那两位找我舅舅修闹钟，顺手把照相机也拎来了。');

 const lid=post('ocmLid','dv',B,'2021-10-17 18:24','把镜头盖扣严，天台上还剩什么颜色',
  '闭着镜头就不怕把人拍进去。我先按从前的样子在上沿压条黑纸，特意空着旧轴边的细槽。再把那一条缝也压严，天台上照一回，两格带边扫回来，搁一块儿看。',
  '盖住镜头 后盖 合页 试验 空镜 片边漏光','试机台',[['ocmAsk-7','上午借来的三脚架'],['ocmSeam-8','一次只换一样东西']]);
 lid(D,'18:36','这要不留下片边，我看半天还以为你在拍夜里的炉子。');
 lid('','18:49','空着细槽那一格，红的从齿孔那边冒进来。压严那格，黑得像我家的旧铁锅。');
 lid(E,'19:00','把镜头盖拿起来呢？有人等着看屋顶。');
 lid(A,'19:14','拿起来，红东西还在！就剩一点点，边上描着一道金线。');
 lid(C,'19:25','我装对头了吧？我娘在楼下忙着，看不见我指哪边。');
 lid('','19:38','你把它顺过来以后，照片上多了个很小的圆点，旁边还缝了白线。');
 lid(G,'20:03','我给人缝过一只圆眼睛。原来丢了扣，拿一圈线来就着缝，当个眼白。');
 lid(B,'20:34','能借我照着画一张吗？我想留三格给大伙试，一格看墙，一格看天，还有一格看不见。');

 const top=post('ocmTop','press',C,'2021-10-18 09:05','我娘拿一条鲤鱼，跟街坊报了好几年午饭',
  '开锅了，叫我去楼上挂起。午饭收尾，娘给我比划个圈，鱼从竹竿上下来，她再往头里塞一把干净的纸。那一把纸一天一换，每张纸上写着她明天准备做的菜。',
  '红鲤鱼 炸鱼店 布招牌 屋顶 西堤 菜单','街巷小记',[['ocmLine','缝上第一针之前'],['ocmMap-8','还有两份的手势']]);
 top(H,'09:19','她当时给人比了个二，到底是两份还是二十份？');
 top('','09:24','两份。要是二十她得把锅铲也搁下，伸出来两只手。');
 top(I,'09:55','我那张小图真写错了。你看照片上头只剩一个叉，怎么叫人认得出来。');
 top('','10:17','尾巴在外面晃，前头卡在墙后面。你沿堤再往前二十步就好。');
 top(A,'11:08','这机器是谁头一个说拍坏的？我家箱子贴了层标签，上面就写着屋顶红。');
 top(B,'11:27','我写的。头回试的是墙，第二回才对着你们那边。纸上写红，下头有没有画圈？');
 top('','12:06','我娘把两张照片都摆在窗台上，叫我下回上去的时候把那只眼睛朝着冲印店。');
 top(B,'13:02','等我拿回去放大。前面那格我想看最右边一截，后一格我想看中间。');

 const card=post('ocmCard','room',B,'2021-10-20 16:22','西堤旧机寄存单，别把两卷装成同一袋',
  '银色机身归原摊主。退两份试片，一份有三格连着，另一份剪成两小条。旧机验货时借走的黑纸罩留在袋子里，同借同还。把那只大夹子夹到纸口，带回家时请托底。',
  '旧照相机 寄存单 黑纸罩 换绒前 换绒后 胶卷 西堤 试机','借展单',[['ocmDrawer-8','抽屉背后出来的一条'],['ocmLid','另拍的两小条']],
  '长袋，二〇一五年四月十五日，顶边贴过，侧边待补。右边一片红雾压到片外，没单独拿它认招牌。\n短袋，二〇二一年十月十七日，照旧样试空镜，再压严合页。最后几张把机器往左转，露出半边房顶。\n两次试机相隔六年。网页上的取景窗沿用了后来的楼房，留给看客试手。');
 card(A,'16:34','我来了。取单上那朵花是谁画的？');
 card('','16:45','还剩一小截相纸压在下面，上面大概有家店的章。你掀开看看。');
 card(C,'16:52','在我这儿，刚复印了一份。左下角那朵是我娘那条围裙的花，映在玻璃里头。');
 card(D,'17:03','验货的几格要是放出来，底下一排小孔千万留着。我试着用手比了一下，正好能遮到边。');
 card('','17:25','留。那条黑边也要留。你拿来给我那枚放大镜上缺了一条腿，我用胶盒垫住了。');
 card(E,'18:02','腿在袋底下。我从书桌底下扫出来一根，想着有人用得上，先放进去了。');
 card('','19:04','拿到了。袋子破的正好是这个角，你还在底下缝了两针，我差一点剪掉。');

 const shop=post('ocmShop','dv',A,'2023-08-17 12:50','旧货市场 · 二手相机验货台',
  '银壳机借你试。后盖照早先的样子装了三处可以贴的缝，右手边那条转轴会动。先留两格试机片，再挑一张你自己喜欢的挂回棚里。画面是照后来那条街重画的。',
  '二手相机 二手照相机 二手相几 二手像机 二手相机验货 相机验货 旧货市场的二手相机 旧相机 漏光验货 漏光相机 试拍旧机 多重曝光 双重曝光 胶卷相机 老照相机 西堤拍照 红鲤鱼',
  '借机器玩',[['ocmAsk','卖相机的那封信'],['ocmCard','寄存单上的日期'],['ocmLid','镜头盖能帮上什么忙']]);
 shop(C,'13:20','上头的鱼借你挂久点。今天不开锅，过路的别真来排队，门上有字。');
 shop(B,'13:32','先别开镜头。盖住拍，画面里要是还有漏进来的红光，就好找了。');
 shop(A,'13:45','那只圆盖子搁在画面旁边，也替我看着点儿，昨晚有只猫拿爪子勾着往凳子底下送。');
 shop(D,'14:08','能留两次光在同一张相纸上？我想把屋顶那个空当填一填。');
 shop('','14:30','试完给你留一格。拿天上的月牙、地上的小花，或者你爱看的那一串窗子。');
 shop(E,'15:01','给我也留个空当。鱼头前面要是能碰到月亮，我把照片捎去给卖鱼的看。');
 shop(C,'15:26','我娘说月亮归她，剩下那一排花花绿绿的都给我。');
 shop('','15:44','先别分。咱们把两条红分清，再来看往哪边填月亮。');
 route('ocmLid-5','ocmTop','第二天，她把楼顶那一幕写进了晚报');
 for(const [id,text] of [['ocmAsk','拿起银壳相机试两格'],['ocmWhite','亲手试一试那条红'],['ocmDrawer','试拍一张带片边的'],['ocmCard','按寄存单复试']])route(id,'ocmShop',text);

 const ink='#211939',deep='#473052',brown='#744252',wood='#a85948',red='#d74345',hot='#ff7460',amber='#eb8541',gold='#ffcb68',butter='#ffec9d',cream='#fff1d5',snow='#fffcf1',sea='#8cd6dc',mint='#59c4a6',teal='#216e74',blue='#4a78b7',violet='#6668ac',lav='#bd9cd8';
 function at(g,x,y,fn){
  g.ctx.save();g.ctx.translate(Math.round(x),Math.round(y));fn();g.ctx.restore()
 }
 function oval(g,x,y,rx,ry,fill,edge=ink){
  g.dot(x,y,rx+1,ry+1,edge);g.dot(x,y,rx,ry,fill)
 }
 function frame(g,x,y,w,h,fill,edge=ink){
  g.box(x-1,y-1,w+2,h+2,edge);g.box(x,y,w,h,fill)
 }
 function polygon(g,fill,p,edge=ink){
  g.poly(fill,p);
  for(let j=0;j<p.length;j+=2)g.line(p[j],p[j+1],p[(j+2)%p.length],p[(j+3)%p.length],edge)
 }
 function lens(g,x,y,n){
  for(const [k,col] of [[0,ink],[1,cream],[2,deep],[3,'#7c8395'],[4,ink],[6,teal],[7,blue],[9,ink]]){
   if(k<n)g.dot(x,y,n-k,n-k,col)
  }
  g.dot(x-3,y-3,2,2,sea);g.box(x-4,y-4,2,2,snow);g.pt(x+2,y+2,snow)
 }
 function camera(g,x,y){
  at(g,x,y,()=>{
   frame(g,0,3,36,23,deep);g.box(0,3,36,6,cream);g.box(0,8,36,2,lav);
   frame(g,3,0,6,2,red);frame(g,25,0,8,3,sea);g.box(2,23,32,2,'#877990');
   frame(g,10,0,12,6,cream);frame(g,12,2,6,3,teal);g.box(12,2,3,2,sea);
   g.box(27,5,6,2,wood);g.box(2,12,3,8,ink);lens(g,17,17,10)
  })
 }
 function fish(g,x,y,size=1){
  const draw=g=>{
   const {line,dot,box}=g;
   polygon(g,red,[1,1,7,-8,21,-10,33,-7,47,-5,58,-9,54,-3,60,2,48,2,39,6,25,9,11,7,3,5]);
   polygon(g,hot,[21,-9,28,-16,31,-12,37,-9,32,-6],brown);
   polygon(g,amber,[19,6,24,13,30,8,28,4],brown);
   polygon(g,amber,[49,-4,63,-15,61,-9,68,-8,57,-2,68,7,59,6,51,1],brown);
   polygon(g,gold,[50,-3,58,-7,55,-2,59,1,52,0],wood);
   dot(16,0,10,8,hot);line(9,-6,20,-8,cream,2);
   for(let j=0;j<5;j++)for(let k=0;k<2;k++){
    const xx=23+j*5,yy=-5+j*.4+k*6;
    line(xx,yy,xx+3,yy+2,gold);line(xx+3,yy+2,xx,yy+4,gold)
   }
   dot(8,-1,6,5,gold);oval(g,9,-2,4,4,snow,brown);dot(9,-2,2,3,ink);box(8,-4,2,2,snow);
   oval(g,2,0,2,6,red,brown);dot(2,0,1,5,ink);box(3,-5,1,4,cream);
   line(9,5,21,7,cream,2);line(23,8,34,6,gold);line(34,6,46,3,gold)
  };
  if(size===1){at(g,x,y,()=>draw(g));return}
  const src=art(null,74,34);at(src,3,18,()=>draw(src));
  g.ctx.drawImage(src.c,Math.round(x-3*size),Math.round(y-18*size),Math.round(74*size),Math.round(34*size))
 }
 function pegArt(g,x,y){
  frame(g,x,y,7,14,blue);g.box(x+1,y+1,2,12,sea);g.box(x+4,y+1,1,8,ink);g.box(x-1,y+8,9,2,cream)
 }
 Q.portrait('缺一角的牛皮套',g=>{
  polygon(g,wood,[3,6,23,6,29,12,29,25,3,25]);g.box(5,13,22,9,brown);
  g.line(4,7,20,7,gold);oval(g,15,15,8,8,wood);oval(g,15,15,4,4,brown,amber);g.box(24,17,3,4,gold)
 });
 Q.portrait('一卷黑胶布',g=>{
  oval(g,14,17,11,10,deep);oval(g,14,13,11,9,ink);oval(g,14,13,7,5,wood,cream);
  g.dot(14,14,6,3,gold);g.box(18,19,12,8,ink);g.line(21,20,29,20,lav);g.line(26,24,29,27,cream)
 });
 Q.portrait('朝着天的银镜头',g=>{lens(g,15,16,13);g.star(9,9,cream,3);g.star(25,6,butter,2)});
 Q.portrait('蓝夹子压一小格',g=>{
  frame(g,3,10,25,18,deep);g.box(5,13,21,12,hot);g.dot(19,18,3,3,butter);
  g.box(5,22,21,3,teal);for(let x=4;x<25;x+=5)g.box(x,11,2,1,cream);pegArt(g,9,3)
 });
 Q.portrait('有牙的小抽屉',g=>{
  polygon(g,brown,[2,5,25,5,30,10,30,25,9,25,2,18]);g.box(6,7,18,9,ink);g.box(10,12,20,13,wood);
  for(let x=7;x<25;x+=4)g.box(x,9,2,4,snow);g.box(14,16,11,4,gold);g.box(16,17,7,2,brown)
 });
 Q.portrait('单眼放大镜里一扇窗',g=>{
  g.line(16,17,26,26,ink,5);g.line(18,18,28,28,wood,2);oval(g,13,13,10,10,cream);oval(g,13,13,8,8,teal);
  g.box(8,9,11,9,gold);g.box(13,9,1,9,wood);g.box(8,12,11,1,wood);g.star(7,6,snow,2)
 });
 Q.portrait('蓝花围裙扎蝴蝶',g=>{
  polygon(g,blue,[10,3,21,3,29,28,3,28]);g.box(12,4,8,6,sea);
  for(let x=9;x<=24;x+=7)g.star(x,23,snow,2);
  polygon(g,gold,[5,9,16,14,26,9,26,18,16,15,5,18]);oval(g,16,14,3,2,red)
 });
 Q.portrait('裹了报纸的竹竿',g=>{
  g.line(2,25,24,3,brown,5);g.line(3,26,25,4,gold,2);
  polygon(g,cream,[4,16,14,6,25,17,15,27]);for(let j=0;j<4;j++)g.line(7+j*2,16+j*2,14+j*2,9+j*2,deep)
 });
 Q.portrait('咬住一口晚霞的鲤鱼',g=>{
  g.box(0,19,32,13,hot);g.box(0,23,32,9,amber);g.dot(4,17,4,4,butter);fish(g,5,16,.39);
  g.line(0,27,31,27,wood);g.star(22,6,snow);g.star(10,9,cream)
 });

 const W=336,Ht=176,looks=['往左','正中','往右'],times=['傍晚','清早','入夜'],extras=['原片','月牙','春花','窗灯'];
 const palettes=[
  ['#423576','#92529b','#f48172','#ffc686','#f3be7c','#744575','#512f57','#382947'],
  ['#487fc0','#6bb9d6','#ffc4a8','#fff0b9','#c2dfc7','#619aaa','#4c728a','#2e4b63'],
  ['#161c49','#282865','#424f90','#7b6ca5','#9083ba','#3a4471','#263254','#1b203e']
 ];
 const cache=new Map();
 function city(pos,when){
  const key=pos*3+when;
  if(cache.has(key))return cache.get(key);
  const g=art(null,W,Ht),{box,line,dot,star,wire}=g;
  const p=palettes[when],shift=(1-pos)*57,L=x=>x+shift;
  g.grad(0,Ht,p[0],p[1],p[2],p[3]);
  const sun=252+Math.round(.44*shift),sunY=when===1?81:69;
  if(when!==2){
   g.glow(sun,sunY,48,'#ffefb753');dot(sun,sunY,19,19,'#fff1ae');
   for(let i=0;i<6;i++)box(sun-24,sunY+4+i*4,49,1,p[3])
  }
  for(let i=0;i<71;i++){
   const x=(i*91+46+shift+W)%W,y=9+(i*71)%80;
   if(when!==1){g.pt(x,y,i%3?cream:sea);if(i%18===0)star(x,y,snow,2)}
  }
  for(let i=0;i<8;i++){
   const x=41+i*48+Math.round(shift*.45),yy=45+i*32%46;
   for(let j=0;j<4;j++){
    const y=yy+j*3;
    box(x-20+j*3,y,22+(j*13)%20,1,j===0?p[3]:p[2])
   }
  }
  // 河面和隔岸的窗。镜头移动时远岸只走一小截。
  for(let i=-2;i<20;i++){
   const x=i*21+Math.round(shift*.35),y=103+(i*11+25)%16;
   box(x,y,21,29,p[5]);box(x+2,y-4,16,4,p[5]);
   for(let j=0;j<4;j++)box(x+3+j*5,y+4,2,3,(j+i)%3?butter:p[6])
  }
  box(0,126,336,24,p[4]);
  for(let j=0;j<68;j++)box((37*j)%329,127+j*11%21,2+j*17%12,1,j%3?p[5]:cream);
  // 旧水塔的支架与环梯。
  at(g,L(95),46,()=>{
   for(let j=0;j<4;j++){
    const x=j*12-18;line(x,22,x+Math.round(x/3),98,p[7],4);line(x,22,x+Math.round(x/3),98,p[5])
   }
   for(let y of [38,56,74]){line(-19,y,21,y+16,p[7],2);line(21,y,-19,y+16,p[7],2);box(-21,y,43,2,p[7])}
   box(-20,3,42,31,p[7]);box(-18,5,37,25,wood);box(-15,6,19,23,when===2?brown:amber);
   for(let j=-18;j<20;j+=6)box(j,6,1,26,brown);
   for(let y of [10,23]){box(-21,y,43,3,p[7]);box(-20,y,41,1,p[4])}
   polygon(g,brown,[-25,6,0,-7,25,6],p[7]);line(-24,5,0,-7,p[3]);line(0,-7,0,-17,p[7]);star(0,-17,hot,2);
   for(let y=8;y<60;y+=4)box(20,y,6,1,p[7]);box(25,7,1,52,p[7])
  });
  // 鱼所在的矮房子。右边的细杆始终与鱼嘴在一根线上。
  const pole=L(147);
  box(pole-2,59,4,79,ink);box(pole-1,59,1,78,gold);
  line(pole,65,pole+15,64,cream);line(pole,78,pole+15,64,cream);
  fish(g,pole+15,64);
  for(let i=-1;i<6;i++){
   const x=L(i*79),y=122+(i+5)*31%27;
   box(x,y,81,58,p[6]);box(x,y+4,73,44,when===2?p[6]:'#a76468');
   for(let j=0;j<4;j++){
    frame(g,x+j*17+5,y+6,12,13,(j+i)%3?gold:p[7],p[7]);
    box(x+j*17+10,y+6,2,13,p[6]);box(x+j*17+6,y+11,11,1,p[6])
   }
   polygon(g,p[6],[x-5,y+3,x+10,y-11,x+65,y-11,x+79,y+3],p[7]);
   for(let j=0;j<11;j++)line(x+10+j*5,y-10,x+j*7,y+2,p[5]);
   box(x,y+2,80,2,p[7]);box(x,y,80,1,p[4])
   // 屋檐下晒网，楼缝里留两盏门灯。去掉片边以后也能看见近景。
   box(x+1,y+21,75,2,p[7]);box(x+3,y+22,72,1,p[5]);
   for(let j=0;j<4;j++){
    const xx=x+6+j*17;
    box(xx,y+25,12,11,p[7]);box(xx+1,y+26,10,8,j===2?amber:p[5]);
    box(xx+5,y+25,2,11,p[7]);box(xx+1,y+29,10,1,p[7])
   }
   box(x+56,y+18,14,2,p[7]);box(x+58,y+16,10,3,brown);
   for(let j=0;j<3;j++)dot(x+59+j*3,y+14-j%2*2,2,2,teal)
  }
  for(let x of [L(11),L(294)]){
   box(x,79,5,83,p[7]);box(x+1,80,1,65,p[5]);box(x-6,84,16,3,p[7])
  }
  wire(L(-4),86,L(299),86,15,p[7]);wire(L(-4),90,L(299),88,18,p[7]);
  for(let j=0;j<3;j++){
   const x=L(220+j*13);box(x,97,10,11,j%2?sea:cream);box(x+1,96,2,4,wood);box(x+8,96,2,4,wood)
  }
  box(0,171,W,5,p[7]);box(0,170,W,1,when===2?deep:wood);
  for(let i=0;i<15;i++)box(i*25+shift%23,168,3,8,p[7]);
  cache.set(key,g.c);return g.c
 }
 const centre=t=>[143+(1-t.pos)*57,48];
 function layer(g,t){
  const {dot,star,box}=g,{style}=t;
  const [cx,cy]=centre(t),x0=t.sx??cx,y0=t.sy??cy;
  if(style===1){
   for(let y=-18;y<=18;y++)for(let x=-18;x<=18;x++){
    if(x*x+y*y<=324&&(x+7)**2+(y+5)**2>289)box(x0+x,y0+y,1,1,'#fff1bc')
   }
   star(x0+17,y0-14,cream,3);star(x0-22,y0+11,cream,1);
   star(x0-8,y0-14,butter,2)
  }else if(style===2){
   for(let j=0;j<24;j++){
    const x=(j*73+10+x0-cx+336)%336,y=(24+(j*23)%139+y0-cy+176)%176;
    if(y<90&&x>70&&x<281&&t.sx==null)continue;
    for(let k=0;k<5;k++)dot(x+Math.round(Math.sin(k*1.26)*4),y+Math.round(Math.cos(k*1.26)*4),3,3,k%2?'#ffb3bc':'#fff8e0');
    dot(x,y,2,2,gold)
   }
  }else if(style===3){
   // 对街几扇亮着的窗只在玻璃上留下灯丝、布帘和一排小花盆的倒影。
   for(let j=0;j<7;j++){
    const x=(9+j*48+x0-cx+336)%336,y=(81+(j*7)%23+y0-cy+176)%176;
    g.glow(x+11,y+13,23,'#ff9d4c5c');
    box(x,y,25,1,amber);box(x,y+21,25,1,gold);
    for(let col=0;col<2;col++){
     const u=x+col*12+1;
     box(u,y+2,10,6,'#b74f22');box(u,y+9,10,11,'#863524');
     box(u+1,y+2,1,16,'#e78057');box(u+3,y+2,2,13,'#b56239');
     box(u+7,y+2,1,18,'#a84f42')
    }
    if(j%2){
     box(x+17,y+1,1,9,amber);dot(x+17,y+11,3,2,butter);box(x+16,y+14,3,1,cream)
    }else{
     box(x+5,y+17,6,3,'#ffa664');box(x+4,y+16,8,1,gold);
     dot(x+6,y+14,2,1,mint);dot(x+10,y+13,2,1,mint);
     star(x+8,y+11,hot,2)
    }
   }
  }
 }

 // 齿孔开在影像以外。合页漏入的光染到上下边条，天台上的红只在画面里。
 function exposure(c,t,guide=false,trim=false){
  const g=art(c,W,Ht),{box,line}=g;
  if(!t.cap){
   g.ctx.drawImage(city(t.pos,t.time),0,0);
   if(t.style){
    g.ctx.save();g.ctx.globalCompositeOperation='screen';g.ctx.globalAlpha=t.level/100;layer(g,t);g.ctx.restore()
   }
  }else box(0,0,W,Ht,'#14132a');
  if(!trim){
   for(let top of [0,157]){
    box(0,top,W,19,'#211727');box(0,top+1,W,1,brown);
    for(let i=0;i<17;i++){
     const x=5+i*20;box(x,top+5,11,8,'#755443');box(x+1,top+5,9,7,cream);
     box(x+2,top+14,4,1,amber);box(x+7,top+14,1,1,amber)
    }
   }
  }
  if(t.seal!==2){
   g.ctx.save();g.ctx.globalCompositeOperation='screen';
   for(let i=0;i<61;i++){
    const alpha=Math.max(0,1-i/61);
    g.ctx.globalAlpha=alpha*.85;
    box(335-i,0,1,Ht,i<7?gold:i<24?hot:'#e4312e')
   }
   g.ctx.globalAlpha=1;g.glow(332,67,68,'#ff5d397d');g.glow(328,136,77,'#ff2a2256');g.ctx.restore()
  }
  if(guide){
   for(let x of [29,306])for(let y of [34,140]){
    const a=x<100?1:-1,b=y<65?1:-1;
    line(x,y,x+a*14,y,cream,2);line(x,y,x,y+b*12,cream,2)
   }
   line(162,87,174,87,snow);line(168,81,168,93,snow)
  }
 }
 function cropArt(c,d,seal){
  const g=art(c,97,53),{box}=g;
  frame(g,2,5,92,44,'#676077');frame(g,3,7,89,40,'#373146');frame(g,7,10,80,34,ink);
  frame(g,16,16,26,23,deep);box(16,19,26,3,cream);box(16,26,26,10,teal);
  for(let j=0;j<3;j++)box(50,25+j*4,26,2,deep);
  box(10,5,12,3,lav);box(71,1,11,4,gold);box(63,4,4,5,cream);
  for(let j=0;j<3;j++)box(87,13+j*11,6,7,lav);
  const paint=(id,x,y,w,h)=>{if(d===id||seal===id)frame(g,x,y,w,h,seal===id?gold:hot,seal===id?wood:brown)};
  paint(1,9,6,76,4);paint(2,86,11,6,33);paint(3,9,43,76,4)
 }
 const sample=(pos=1,seal=0,cap=false,time=0,style=0,level=85)=>({pos,seal,cap,time,style,level});
 const num=(v,n,d=0)=>Number.isInteger(v)&&v>=0&&v<n?v:d;
 const readShot=o=>({...sample(num(o.pos,3,1),num(o.seal,4),o.cap===true,num(o.time,3),num(o.style,4),Math.max(25,num(o.level,101,85))),
  sx:num(o.sx,W,null),sy:num(o.sy,Ht,null)});
 function read(){
  const d=(S.guest?null:S.tasks.ocm)||{},done=d.done===true;
  const base=readShot(d);
  const pics=Array.isArray(d.pics)?d.pics.filter(v=>v&&typeof v==='object').slice(-4).map(readShot):[];
  const kept=Number.isInteger(d.kept?.pos)&&looks[d.kept.pos]?readShot(d.kept):null;
  if(!done){base.time=base.style=0;base.cap=d.cap!==false}
  else{base.cap=false;base.seal=2;if(kept){kept.cap=false;kept.seal=2}}
  return {...base,pics,done,kept,mistake:num(d.mistake,3),
   dark:done||d.dark===true,proof:done||d.proof===true,release:num(d.release,4)}
 }
 Q.exposurePrint=()=>{
  const {done,kept}=read();
  if(!done||!kept||Q.practicing())return null;
  const c=document.createElement('canvas');
  exposure(c,kept,false,true);
  c.dataset.caption='西堤试机照 · '+times[kept.time]+' · '+extras[kept.style];
  return c
 };
 const save=s=>{S.tasks.ocm=s;persist()};
 const canvas=(key,label,w=W,h=Ht)=>'<canvas data-ocm="'+key+'" width="'+w+'" height="'+h+'" '+(label?'role="img" aria-label="'+esc(label)+'"':'aria-hidden="true"')+'></canvas>';
 const btn=(k,t,v,pressed)=>b('ocm'+k,t,v,'ocm-button','aria-pressed="'+pressed+'"');
 const menu=(...arr)=>'<div class="ocm-menu">'+arr.join('')+'</div>';
 const group=(k,arr,n)=>'<div class="ocm-set">'+arr.map((t,i)=>btn(k,t,i,i===n)).join('')+'</div>';
 const story=()=>a('ocmShop','回试机摊','primary');
 const labels=['不贴','贴上沿','贴合页','贴下沿'];
 function describe(t){
  const text=t.cap?'盖住镜头':looks[t.pos]+' · '+times[t.time]+(t.style?'叠'+extras[t.style]:'');
  return text+' · '+labels[t.seal]
 }
 function message(s){
  if(s.done)return s.style?'点图挪光，或按 Shift 和方向键细调。按快门挂回摊上。':'摆好机位，换天色或叠一层光。按快门挂回摊上。';
  if(!s.dark)return '① 盖住镜头，合页留缝，按快门看齿孔。';
  if(!s.proof)return '② 打开镜头，贴严右边的合页。再照一张屋顶。';
  return '③ 比比两张片。右边的红雾消失了，塔边的红还在。'
 }
 const hints=['','镜头盖住，片边仍红。把右边的合页封严再试。','这张夹好了。转动机位，塔边那点红会跟着走。','这张没丢。换一下镜头盖或黑胶布的位置。'];
 function check(s){
  if(!s.dark||!s.proof)return '';
  return '<div class="ocm-judge"><b>摊主的试机单</b>　'+
   (s.mistake===1?'相机真漏光的话，为什么封好后还看得见小尾巴？':s.mistake===2?'扣住镜头，屋顶藏起来了，齿孔边上的红从哪儿来？':'两处红，怎么写？')+
   menu(b('ocmJudge','全是漏光',1),b('ocmJudge','全是天色',2),b('ocmJudge','边上漏光，塔边挂着红鱼',3))+'</div>'
 }
 function gift(s){
  return '<div class="ocm-gift"><b>验货单 · 旧皮套收</b><div>漏光从合页那边来。塔下另有一条布鲤鱼，迎风举着尾巴，告诉老客锅里还有鱼。</div>'+
   (s.kept?menu(a('ocmAsk','回摊看成片'),a('tgmFilm-4','给小光圈捎一张'),a('bthTen-4','去抽屉看鱼签')):'<small>挑好天色按快门，再给小摊换一张招牌。</small>')+'</div>'
 }
 function panel(s){
  if(S.guest)return '<figure class="ocm-print">'+canvas('public','相机试片，水塔和旧街的房顶，右边透出一片红。')+'<figcaption>西堤旧货场 · 公开试样。回校对席可以试机。</figcaption></figure>';
  const row=s.pics.map((x,i)=>'<figure>'+canvas('p'+i,describe(x))+'<figcaption>'+describe(x)+'</figcaption></figure>').join('');
  const control=s.done?'<div class="ocm-mode">天色</div>'+group('Time',times,s.time)+'<div class="ocm-mode">再曝光</div>'+group('Style',extras,s.style)+
   (s.style?'<label class="ocm-power">叠光 <input type="range" min="25" max="100" value="'+s.level+'" aria-label="叠光亮度"><output>'+s.level+'%</output></label>':''):
   '<div class="ocm-cap">'+btn('Cap','盖住镜头',1,s.cap)+btn('Cap','打开镜头',0,!s.cap)+'</div>'+
   '<div class="ocm-hinge">'+canvas('hinge','机背图，右侧为合页，黄色是胶布。',97,53)+'<span>后盖黑胶布<br>右边是合页</span></div>'+group('Seal',labels,s.seal);
  return '<div class="ocm-top">'+canvas('camera','',38,29)+'<b>西堤 · 银壳机</b><span>'+(s.done?'自由拍照':(Number(s.dark)+Number(s.proof))+' / 2 张试片')+'</span></div>'+
   '<div class="ocm-instruction" role="status">'+message(s)+'</div>'+
   '<div class="ocm-box"><div class="ocm-left">'+canvas('lens',describe(s))+
   group('Pos',['‹ 往左','正中','往右 ›'],s.pos)+'</div><div class="ocm-controls">'+control+
   b('ocmSnap',s.done?'按快门 · 挂回旧摊':'按快门','','ocm-shoot','aria-keyshortcuts="Space"')+'</div></div>'+
   (s.done?gift(s):check(s))+
   (row?'<div class="ocm-folder"><b>试片夹</b>　'+(s.done?'新片在右，留最近四张。':hints[s.release])+'<div class="ocm-strip">'+row+'</div></div>':'')+
   '<small class="ocm-keys">取景用左右键，空格按快门。只拍网页里的西堤。</small>'
 }
 function contents(id,s){
  if(id==='ocmShop')return panel(s);
  if(id==='ocmDrawer'||id==='ocmPan')return '<div class="ocm-folder">逆光社复印 · 左、中、右三格，保留片边。<div class="ocm-strip">'+
   [0,1,2].map(i=>'<figure>'+canvas('old'+i,looks[i]+'拍水塔，最右边一片红。')+'<figcaption>'+looks[i]+'</figcaption></figure>').join('')+'</div></div>';
  if(id==='ocmLid')return '<div class="ocm-folder">盖着镜头的两格<div class="ocm-strip"><figure>'+canvas('dark','空镜，右端有红雾。')+'<figcaption>右侧留缝</figcaption></figure><figure>'+canvas('sealed','空镜，四周都是黑的。')+'<figcaption>合页贴严</figcaption></figure></div></div>';
  if(!s.done)return '';
  const msg={
   ocmAsk:['旧皮套 · 银壳机留样','合页补好了。屋顶那一抹红可不能抹，我舅舅给它腾了一张价签，正好写下「锅里还有」。'],
   'tgmFilm-4':['晾片夹给小光圈的另卷试片','白墙调回来了。你那张小猫还照旧收着。我这一卷把片边也留全，右边这回清清爽爽。'],
   'bthTen-4':['天台鲤给小抽屉的鱼签','我娘用给鲤鱼做尾巴的布头，给抽屉结了一个拉手。你再来，认准一把红剪子。']
  }[id];
  if(!msg)return '';
  return '<div class="ocm-answer">'+(s.kept?canvas('gift','西堤水塔与迎风的红鲤鱼。'+describe(s.kept)):'<small>试机照未留存</small>')+
   '<div><b>'+msg[0]+'</b><p>'+msg[1]+'</p>'+story()+'</div></div>'
 }
 Q.covers.ocmDrawer=()=>Q.coverCanvas('data-ocm="old1"',W,Ht);

 function paint(el,s){
  for(const c of el.querySelectorAll('[data-ocm]')){
   const key=c.dataset.ocm;
   if(key==='camera')camera(art(c,38,29),1,1);
   else if(key==='hinge')cropArt(c,2,s.seal);
   else if(key==='lens')exposure(c,s,true,s.done);
   else if(key==='dark'||key==='sealed')exposure(c,sample(1,key==='dark'?0:2,true));
   else if(key==='gift'&&s.kept)exposure(c,s.kept,false,true);
   else if(key.startsWith('old'))exposure(c,sample(+key.slice(-1)));
   else if(key==='public')exposure(c,sample());
   else if(/^p[0-3]$/.test(key)&&s.pics[+key[1]])exposure(c,s.pics[+key[1]])
  }
 }
 function wire(root){
  if(S.guest)return;
  const c=root.querySelector('[data-ocm=lens]'),range=root.querySelector('.ocm-power input');
  if(!c)return;
  function place(s,x,y){
   s.sx=Math.max(0,Math.min(W-1,Math.round(x)));
   s.sy=Math.max(0,Math.min(Ht-1,Math.round(y)));
   exposure(c,s,true,true);S.tasks.ocm=s
  }
  if(range){
   range.oninput=()=>{
    const s=read();s.level=+range.value;S.tasks.ocm=s;
    range.nextElementSibling.value=s.level+'%';exposure(c,s,true,true)
   };
   range.onchange=()=>persist()
  }
  root.onkeydown=e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.target===range||e.target.closest('.ocm-judge,.ocm-gift'))return;
   if(e.shiftKey&&e.key.startsWith('Arrow')&&range){
    const s=read(),[cx,cy]=centre(s);
    e.preventDefault();
    place(s,(s.sx??cx)+(e.key==='ArrowRight'?3:e.key==='ArrowLeft'?-3:0),
     (s.sy??cy)+(e.key==='ArrowDown'?3:e.key==='ArrowUp'?-3:0));
    persist();return
   }
   if(e.repeat)return;
   let button;
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    const n=read().pos+(e.key==='ArrowLeft'?-1:1);button=root.querySelector('[data-act=ocmPos][data-val="'+(n+3)%3+'"]')
   }
   if(e.key===' ')button=root.querySelector('[data-act=ocmSnap]');
   if(button){e.preventDefault();button.click()}
  };
  c.onpointerdown=e=>{
   if(e.button!==0)return;
   if(range){
    const box=c.getBoundingClientRect(),s=read();
    place(s,(e.clientX-box.left)*W/box.width,(e.clientY-box.top)*Ht/box.height);persist();return
   }
   const box=c.getBoundingClientRect(),x=(e.clientX-box.left)/box.width;
   root.querySelector('[data-act=ocmPos][data-val="'+(x<.33?0:x>.66?2:1)+'"]')?.click()
  }
 }
 function hydrate(el){
  if(!el.querySelector('[data-ocm]'))return;
  paint(el,read());for(const root of el.querySelectorAll('[data-ocm-page=ocmShop]'))wire(root)
 }
 function align(root,control){
  if(!control)return;
  control.focus({preventScroll:true});
  const area=paper.getBoundingClientRect(),btn=control.getBoundingClientRect();
  let r=btn;
  for(const select of ['.ocm-instruction','.ocm-box','[data-ocm=lens]']){
   const box=root.querySelector(select).getBoundingClientRect();
   const top=Math.min(box.top,btn.top),bottom=Math.max(box.bottom,btn.bottom);
   if(bottom-top<=area.height-10){r={top,bottom};break}
  }
  if(r.top<area.top+4)paper.scrollTop+=r.top-area.top-5;
  else if(r.bottom>area.bottom-4)paper.scrollTop+=r.bottom-area.bottom+5
 }
 function update(root,s,key,val){
  save(s);root.innerHTML=panel(s);paint(root,s);wire(root);
  const controls=[...root.querySelectorAll('[data-act]')],next=controls.find(t=>t.dataset.act===key&&t.dataset.val===String(val))||controls.find(t=>t.dataset.act===key)||root.querySelector('[data-act=ocmSnap]');
  align(root,next)
 }
 function action(key,val,source){
  if(!key.startsWith('ocm'))return false;
  const root=source.closest('[data-ocm-page=ocmShop]');if(!root||S.guest)return true;
  const s=read(),v=+val;
  if(key==='ocmSnap'){
   const shot=readShot(s);s.pics.push(shot);s.pics=s.pics.slice(-4);
   if(s.done){s.kept=shot;update(root,s,key,val);notify('摊上的照片换成了「'+times[s.time]+' · '+extras[s.style]+'」。');return true}
   if(s.cap&&s.seal!==2){s.dark=true;s.release=1}
   else if(!s.cap&&s.seal===2){s.proof=true;s.release=2;s.kept=shot}
   else s.release=3;
   s.mistake=0;
   const ready=s.dark&&s.proof;
   update(root,s,ready?'ocmJudge':'ocmSnap',ready?1:'');
   return true
  }
  if(key==='ocmJudge'&&s.dark&&s.proof&&!s.done){
   if(v!==3){s.mistake=num(v,3);update(root,s,key,val);return true}
   s.done=true;s.cap=false;s.seal=2;s.mistake=0;
   s.kept=s.kept||s.pics.slice().reverse().find(t=>!t.cap&&t.seal===2)||readShot(s);
   s.pos=s.kept.pos;update(root,s,'ocmTime',0);badge();notify('验货单送回旧摊。现在可以换天色、叠一层光。');return true
  }
  if(key==='ocmPos'&&looks[v])s.pos=v;
  else if(key==='ocmSeal'&&!s.done&&labels[v])s.seal=v;
  else if(key==='ocmCap'&&!s.done&&(v===0||v===1))s.cap=v===1;
  else if(key==='ocmTime'&&s.done&&times[v])s.time=v;
  else if(key==='ocmStyle'&&s.done&&extras[v]){s.style=v;s.sx=s.sy=null}
  else return false;
  update(root,s,key,val);return true
 }
 Q.modules.push({
  block(r){
   if(!r.id.startsWith('ocm')&&!['tgmFilm-4','bthTen-4'].includes(r.id))return '';
   const body=contents(r.id,read());return body?'<section class="ocm" data-ocm-page="'+r.id+'">'+body+'</section>':''
  },hydrate,action
 })
})();
