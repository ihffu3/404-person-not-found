// 三扇窗。定格观测、校钟和纪念雪球彼此独立，访客只看公开的同刻素描。
(()=>{
 'use strict';
 const A='朝北开窗',B='云梯第三格',C='烤地瓜皮',D='一小团蓝',K='四号电池',V='小半卷',G='背胶朝上',P='卷边地图',N='向晚',L='梨核儿',F='黑水尺',J='印匣子',Y='雨檐',Z='小枕木',M='毛线背心',T='铜哨子';
 function thread(id,site,title,author,at,text,opts){
  Q.page(id,site,title,author,at,text,opts);
  return (who,time,body,links=[])=>Q.reply(id,who||author,time,body,{links})
 }
 const more=(id,to,name)=>(Q.more[id]??=[]).push([to,name]);
 Q.people[A]={id:'wthRoof',ico:'star',hobby:'在阳台看江面，接雨，给晾衣绳抹油',online:'八点的帘子拉到一半',sig:'北边那扇窗归我，南边那扇归葱。',friends:[B,C,D,Y],avatars:['2010 一扇青色百叶窗','2014 藏在玻璃里的雨滴','2018 飞出瓶口的伞']};
 Q.people[B]={id:'wthHill',ico:'image',hobby:'给山上的人送信，连着拍屋顶，补车把手套',online:'下午那趟车回来',sig:'梯子只有三格，天要是再高，我就垫本书。',friends:[Z,P,A,D],avatars:['2011 原木小梯','2017 红屋顶的雪花','2021 三团云上的邮差包']};
 Q.people[C]={id:'wthAsh',ico:'star',hobby:'推红薯炉、拿红纸包栗子、认接孩子的家长',online:'炉子没火了，炉壁还烫',sig:'吃完把纸角折起来，给我在栏杆上留只鸟。',friends:[A,L,D,M],avatars:['2014 一对红薯','2017 冒热气的小炉','2021 一张卷曲的红纸']};
 Q.people[D]={id:'wthGlove',ico:'ship',hobby:'画手套里的天气图标，攒透明糖罐做雪球',online:'天气短讯播完，还有一首歌',sig:'雪也借一下，今天桌子上还差一点。',friends:[A,B,C,T],avatars:['2013 戴蓝手套的小人','2017 银纸剪的雪','2021 玻璃球里的晚自习']};
 Q.doorbell.wthRoof=['楼下人家说我又养了只小鸭。你进来的时候听见它叫没有？','这会儿窗边还在叫。','我给转轴点了油，油都顺着绳子下去了。你跟楼下说，鸭子可能要游到他们家。','wthTin-6','三楼后来捞到了什么'];
 Q.doorbell.wthHill=['包里最后一封，写的是大树边上。你那儿有几棵树？','小的也算吗？','算。信上说树上挂着绿手套。我从那儿过了三遍才知道，该低头看。','wthFeet-2','那棵树只有多高'];
 Q.doorbell.wthAsh=['栗子装一兜？我看你站这儿好久，两只手换来换去。','我借你炉子烤烤手。','拿着这串熟的。你帮我焐到小的唱完歌，算我借你双手。','wthChoir-5','等他唱的哪一段'];
 Q.doorbell.wthGlove=['我这桌面歪一点，摆出来的雪都堆到你那头去了。','挪一粒过来。','你把铅笔放上边试试。对，就那么一翘，半座山都回来了。','wthGlass-4','歪着的那家小店'];

 const roof=thread('wthRoof','home','我的第一份值日表有十四块玻璃',A,'2010-05-20 17:12',
 '搬来前我妈说，西边江风大，窗得关严。到了才看见，关好中间还有一小道。我把功课上那一行“今天的天气”写在玻璃上，坐下能对着看，站起来就全贴在帽子上了。',{skin:'lemon',tags:'天气日记 窗户 搬家 江景 晾衣'});
 roof(Y,'2010-05-20 17:16','把那个小方块往里抠，里头还有一道插销。我家爷爷管这道叫防我。');
 roof('','2010-05-20 17:50','抠完了，手劲用大了一点。旁边有人替我接住了窗帘。');
 roof(F,'2010-05-20 18:19','你这一面能看见大堤下面漆白的杆子吗？');
 roof('','2010-05-20 18:23','能，我数到水上还有四段。颜色旧了，像本子侧边盖的那排班级章。');
 roof(F,'2010-05-20 19:02','明早我要给它上漆。看到水边有条旧船，朝我们摇摇手。');
 roof('','2011-03-08 16:07','给玻璃编过号了。一格留给星期一，两格写周末，剩下的抄风从哪里来。');
 roof(B,'2014-10-21 18:29','寄去的照片挂几号？山上那边是我的窗口。');
 roof('','2014-10-21 18:34','挂到北面第八，照到山顶反光的那一块。');
 roof('','2017-12-14 22:16','今天在那儿贴了第三张纸。两张盖在一起，第一张上写的雨叫人看成雪了。');
 roof('','2021-11-09 07:24','我爸添了新窗。十四块全接通，一整面江都跑进来，日子得拿绳子串了。');

 const hill=thread('wthHill','home','先过三格楼梯再到邮袋口',B,'2011-02-18 13:07',
 '上山到发信的窗口，矮一截。我妈把我爷爷做的踏脚送来，说三格站到头，邮袋一倒全能接着。我站了一上午，抱回家六卷报纸和一双跟我一样大的手套。',{skin:'sea',tags:'邮递员 送报 山路 纸厂 下雪天'});
 hill(P,'2011-02-18 13:16','树丫上那个纸箱你们还用不用？上面有只家雀蹲着，早上我把信递给它了。');
 hill('','2011-02-18 15:36','箱子收过一次，正好四封。家雀要是还在，我给留一把榆钱。');
 hill(G,'2011-02-19 09:24','递下来的手套有拇指没有？我在窗口留了一双，右手拇指边上生了个小的。');
 hill('','2011-02-19 09:29','有！我还以为是一家三口凑一套。明天带给你。');
 hill(G,'2011-02-19 09:40','拴钥匙，摘手套别正对着同事。');
 hill('','2014-10-19 15:41','踏脚长年搁在外边，最下边黑了。我把那截锯掉，正好垫地势低的窗。');
 hill('','2017-12-15 08:10','昨天没送完的那两包我重新装过了，到了拿线捆的那一头。');
 hill(A,'2017-12-15 08:33','拿了。你夹哪张照片进去了，我拆的时候先摸到一团软乎的。');
 hill('','2017-12-15 12:49','给你留着的手套。照片晾一宿还是卷，改天熨了再来。');
 hill('','2019-09-02 17:31','老梯子在厂门口换了门楣，上头有爷爷头几年给我比的身高。');
 hill('','2021-12-02 06:37','现在取信的小孩跟我那会儿差不多个子。叫他喊一声，大人从里边给他递出来。');

 const glove=thread('wthGlove','home','画图标的格子小了一半',D,'2013-11-06 19:50',
 '学校的广播站招人画图，我一张纸画了半朵云，交到窗口才知道要塞到值周表上。带队的同学给了我只蓝手套，让我给他指指哪一根手指放得下晴天。',{skin:'star',tags:'广播站 天气图标 布贴 手绘 自制桌面'});
 glove(C,'2014-01-06 17:21','我拿你那把太阳给铺子做了个开门牌。算不算借了光？');
 glove('','2014-01-06 20:27','算，下次再出炉给我留个圆的，扁一点没事。');
 glove(M,'2014-01-07 10:03','小拇指绣不下大风。往小了绣，你姐爱说两道弯是她的头发。');
 glove('','2014-01-07 18:56','剩下来的一截线全给我甩出去。跑两步它就能吹。');
 glove('','2016-05-03 19:22','来拿八张新的吧。怕分不清楚，阴云轮廓粗些，太阳隔行填了一排点。');
 glove(A,'2017-12-14 17:20','有两只手套空着么？江上要一只，山里要一只，学校自己留下哪只？');
 glove('','2017-12-14 18:51','隔壁班借了只红的。三个地方同一刻，我拿三根短绳接起来。');
 glove('','2018-02-17 13:47','手套还给隔壁，剪过的绒线还在。手背上接了条通向山里的路。');
 glove('','2021-10-16 18:40','那几个小图都住进玻璃罐里了。蓝手套在罐底下，托着整条街。');

 const ash=thread('wthAsh','home','最后那车地瓜，捎带手把冬天带来了',C,'2014-01-04 05:58',
 '头一车在坝下卖。小孩跑来问，叔叔你这儿冒烟了，炉子里是不是有火？我跟他讲里面睡着一头小象，冷了就伸鼻子呵气。他在这儿守了一礼拜，今天突然要喂它一口草。',{skin:'lemon',tags:'烤地瓜 烤红薯 糖炒栗子 小摊 上学'});
 ash(D,'2014-01-04 09:11','明天挪学校后门行吗？开会你就在那儿，家长找不着孩子就奔那儿去。');
 ash('','2014-01-04 09:17','行吧。烟筒上帮我绑个招子，离老远一看就晓得的。');
 ash(M,'2014-01-04 09:34','早市找你呢，我的篮子托你看一下，人没了，篮子也没了。');
 ash('','2014-01-04 09:40','你买的菜在我车底下跟着走了一圈。稍等，把葱上的霜捂化了再给你送。');
 ash('','2015-09-06 14:10','门口来了新的一拨。第一个小孩回来看我，手里把草叶子编成了大象。');
 ash(L,'2017-12-14 18:22','走前把小车拍一拍。我把一小粒白的抖落进饭盒，吃完了它还贴在那儿。');
 ash('','2017-12-14 18:26','衣服后面还沾一片。回家小孩捡出来给我当眼镜片擦了。');
 ash('','2018-09-18 16:04','最近学生都带自己的兜了。碎纸攒了一匣，今天全送去上手工课。');
 ash('','2022-01-10 09:13','替小的来看我的是他爸。他戴口罩，我还是认出那双眼睛，一凑炉子就是两弯月亮。');


 const tin=thread('wthTin','press','读者信箱　楼上接雨，我家鞋子安不安全',Y,'2014-06-11 13:37',
 '三楼晾衣架上今天多了一粒小螺帽。五楼小伙子探头说东西是他家的，正学着接雨。上星期还有一只小瓷碟翻在窗台上。我现在一抬头，就想起小孩书上写的飞机撒糖。',{tags:'读者来信 晾衣杆 接雨 邻里 小气象站',links:[['wthRoof','来信中的北窗']]});
 tin(A,'2014-06-11 14:09','螺帽是我这儿少一颗。盘子别往我家算，架子我下午叫人过来看一下。');
 tin(F,'2014-06-11 14:28','搬到院子里接，四边空些。二楼那家要浇花，你在下面还得算算哪一盆喝饱。');
 tin('','2014-06-11 15:25','瓷碟主人来过了。四楼猫啃完了还伸爪抹一圈，碟子跟着它转。');
 tin(A,'2014-06-11 16:39','架子直接收进来了。原来中间有个卡子一推就动，给人省了一趟工夫。');
 tin('','2014-06-11 17:04','外边有根绳子让雨给拽下来。卡在我们家晾的毛巾里，头上有个青嘴巴。');
 tin(A,'2014-06-11 17:33','那是我爸的鸭子。他把夹子上画了眼睛，算帮咱看天。');
 tin('','2014-06-12 11:05','拿到了吧？今天上楼没人在，我给夹在信报箱边，嘴朝下，不要咬人家广告。');
 tin(A,'2014-06-12 13:59','接回来了。它盯着我写了篇检讨，交给楼下三家看过才给签字。');

 const gauge=thread('wthGauge','pic','两只缸子摇头，一只瓶子点头',A,'2016-07-24 19:06',
 '看了合影，借你们杯子做一天记号。下午下了两趟雨，第一趟我回家，第二趟我妈出门。杯口宽，底下收，我拿直尺比了半天，最后还是找了根上下差不多粗的透明管。',{tags:'简易雨量计 小区实验 接雨筒 搪瓷缸',links:[['pgrMarks-5','挂起来要小心袖口'],['wthTin-2','为什么要把架子搬进院子']]});
 gauge(K,'2016-07-24 19:20','你拿走那一对？上头有一个缸沿缺了半颗牙，喝水我特意让过去的。');
 gauge('','2016-07-24 19:26','缸子只照了两张，我家里这一对，底下都还装着砂糖。');
 gauge(T,'2016-07-24 20:24','白天拿去洗过，回来我说都是水就倒了，好在没把你下午盼的那点儿倒了。');
 gauge(F,'2016-07-24 20:36','你那两只颜色一样，位置要是没画，过两天看照片又分不出了。');
 gauge('','2016-07-24 20:48','左边挨着铁门，右边挨着树，右边那一只等雨停了还在响。');
 gauge(K,'2016-07-25 10:12','铁门一开一合，里面掀出来的风能把你纸给抹掉。');
 gauge('','2017-12-14 17:22','以前那块地方还立着小方砖。今天路过，砖上三个水圈，挤成朵小花。');
 gauge(B,'2017-12-14 19:11','我家那儿也开花了。要是有小车下去，给你捎一朵。');

 const choir=thread('wthChoir','radio','借半分钟　唱到门外的那一声',T,'2016-08-08 19:26',
 '上次说的雨声，找到一截旧的排练笔记。礼堂后排的人比台上多记了一段歌，只有末尾那个「啦」拖得特别长。我拿本子上写的曲目哼到脑袋发昏，还是没想起来前边怎么走。',{tags:'夜校排练 拟响 人声 伞珠 学校广播 短讯来信',links:[['pgrRain-7','先前争的是哪一阵雨']]});
 choir(C,'2016-08-08 20:42','我就听见啦。你唱的时候烧饼摊刚走，有人提一兜梨来问我烤不烤。');
 choir('','2016-08-08 20:51','我们那年没把东西搬出来呀。你在里头摆过摊？');
 choir(C,'2016-08-08 21:18','我以为你们说今天。有人唱我就把火头弄小点，唱完那句就能开炉。');
 choir(K,'2016-08-08 21:25','原来各位说的是两场。那场老的，门外领唱有没有可能是楼上练琴的小姑娘？');
 choir(C,'2016-08-08 21:52','老的我不在场。今天有个领头的小伙子眼看着要唱完，又朝里头喊了一遍桂花开了。');
 choir('','2016-08-09 07:04','我那一页下面还真有一行桂花。拿着小本去找他。');
 choir('','2016-08-09 18:45','找着了，小伙子说他妈教的。她小时候就在会场外面踮着脚跟一两句。');
 choir(D,'2017-12-14 19:24','秋天过去老远还听见他们唱这首。今天练到一半，大伙儿全往窗边跑。');

 const snow=thread('wthSnow','dv','厨房里落下来的是哪年的雪',L,'2017-12-13 20:12',
 '片单上那个厨房是面粉。放大以后能看见有人搬个小板凳进来，袖套高过耳朵。转给侄子看，他不乐意，说他们班要放真下雪的，我哪儿有那么长的袖套帮他。',{tags:'厨房 旧录像 冬景 校园短片 看雪 逆光社',links:[['vcrKnob-4','第二格没有小兔子']]});
 snow(V,'2017-12-13 20:27','面粉那一场映在白墙上什么都没有。我们找了半条街，借来蓝幕布才放成。');
 snow(D,'2017-12-13 20:56','学校里有三块写字用的黑板，拼一块，摆在走廊，专等天上掉东西。');
 snow('','2017-12-13 21:09','那明天放学我过去瞧瞧。你们谁能借张黑卡纸？拦一片，回去给他看看。');
 snow(B,'2017-12-13 21:29','信袋口子就是黑的，谁坐早班车捎你上来？');
 snow('','2017-12-14 09:52','没赶上，刚才有人告诉我去纸厂能拿一斤白的。闹半天人家管我叫会计。');
 snow(C,'2017-12-14 16:43','还在家？楼上手工课一放学，我这儿的黑板都白了。');
 snow('','2017-12-14 16:50','到了。小的拿着放大镜，我拿他的口袋。');
 snow(D,'2017-12-15 08:14','收到你俩的样品了，白的里面还有个蓝的。先让我猜出哪个字。');

 const ask=thread('wthAsk','forum','报个初雪，谁家的窗子能替我作证',D,'2017-12-14 16:48',
 '我在学校管放学铃，今天揿下去的时候，校门口一片白。刚给山上报过喜，江边电话过来说你是不是按错了键。放学那一刻，谁在外面？报地点，别光说你家也白。',{board:'街谈巷议',tags:'第一场雪 气象 天气 小雪 放学 观测 冬天 山上 天气预报'});
 ask(C,'2017-12-14 16:49','西巷小学南门。一只白的摊在我手背上，拿去贴炉子了。');
 ask(A,'2017-12-14 16:51','江边北窗。你们铃响头一下，玻璃上两颗挤成一颗，顺下去写了个歪竖。');
 ask(F,'2017-12-14 16:53','西边堤外。伞晾在船上，走到小卖部门口，外套拧得出水。');
 ask(B,'2017-12-14 16:54','山上纸厂投递点。我把黑布袋给你铺在木箱上。上头白的有花纹儿，放到手里没了。');
 ask('','2017-12-14 16:56','拿到两份白的了，我给学校和厂里各画一朵。');
 ask(L,'2017-12-14 17:05','我们那份摸着这么干，带回家能给你留到明年。你画之前等等。');
 ask(V,'2017-12-14 17:15','校门有两种拍法。朝天是一张，蹲下来对着炉子一张。你手里的是哪张？');
 ask('','2017-12-14 17:18','第二张。我还得去广播站把表借回来，今天哪位先替我把太阳遮住？');
 ask(A,'2017-12-14 17:25','按四点四十那一排看。当时太阳也没露脸，阴着呢。');
 ask(N,'2017-12-15 08:05','明天留你三格，版上有扇窗，写多少你们自己定。');
 ask('','2018-12-14 16:40','来站里过一回生日。今天到这个点还没落过一滴，没带伞也不怕。');


 const reel=thread('wthStill','dv','往上仰一仰，给那台黑板拍张脸',V,'2017-12-14 18:08',
 '门口那条我是跪着拍的。看正片时有个同学抬手点了一下，放到纸上再看才知道，他在指楼上三扇窗。哪一扇开着，过来拿笔勾一圈。',{tags:'录像 截图 西巷小学 碎纸 飞花',links:[['wthAsk-7','相机当时举多高'],['wthSnow-6','摆在谁家门口的黑板']]});
 reel(C,'2017-12-14 18:13','第一扇，外面有根杆子拴了半条蓝绳，刚好挨着我家那个招子。');
 reel('','2017-12-14 18:14','你说的是从左数，我刚才翻过一回，看的时候对着玻璃。');
 reel(D,'2017-12-14 18:28','那是我们班隔壁。下课之前忙着挖窗花，剩一盆碎屑装在奶粉盒里。');
 reel(C,'2017-12-14 18:41','接着拿出去拍黑板，袖口一摆给我的炉子也上了层色。');
 reel(L,'2017-12-14 19:01','你在片里找找有没有一片圆圆的掉进我家小的帽兜。捏出来正好是一笔竖钩。');
 reel('','2017-12-14 19:43','有个大圈。边上跑过一个孩子，跑一下，脚底就拖起一串小圈。');
 reel(D,'2017-12-14 20:14','开着的那扇刚去关了。留两片在黑纸上，明年还你。');
 reel('','2018-12-16 20:20','整整晚了两天。刚收到，剪成六个角那一张夹在加急信里。');

 const slip=thread('wthRun','radio','天气短讯　纸厂那一段路',B,'2017-12-14 18:26',
 '投递员带回的随车纸条。山上下午四点二十开始飘白。四点四十压在黑布袋上，隔近了能数出六个小杈。傍晚车到山脚，雨丝斜着往前窗上跑，雨刷松了，司机停在一边等。',{tags:'山路 气象播报 投递员 纸厂 路况 文字短讯',links:[['wthHill-6','背信袋的那个小孩'],['wthAsk-4','那一刻留在山顶的眼睛']]});
 slip(Y,'2017-12-14 18:28','我在等那班车。司机那边有没有送信的，有个空袋子落车上。');
 slip('','2017-12-14 18:37','我还在。今天回城的东西全安排在后头，你那袋子什么样？');
 slip(Y,'2017-12-14 18:41','粉红的，里层里有两个扣子穿的戒指，给小孩装样子戴。');
 slip('','2017-12-14 18:44','找到了。靠前排底下，装了热水瓶，拿开就轻了。');
 slip(A,'2017-12-14 19:02','山上的白点跟着你下山没有？楼下小孩在等。');
 slip('','2017-12-14 19:10','车顶上剩一点。师傅给弄了个饭盒，我放到最靠窗的地方去了。');
 slip(Y,'2017-12-14 20:23','回来了。这盒水我家小孩要了半盒，说回头浇葱。');
 slip('','2017-12-15 08:23','念纸条的时候别念我下头写的车费，和雪花一样，不够一捧。');

 const daily=thread('wthFold','press','十六点四十分，三扇窗的天气',N,'2017-12-16 06:00',
 '西巷的孩子提着一瓶白纸花来送稿，瓶盖上穿三个孔。说开车别晃，一路晃到报社，夹在纸片里的半行字跑了出来。那一格我们留给他们自己填。',{tags:'读者投稿 天气周刊 三重奏 小记者',detail:'栖川晚报 · 小记者的十二月　剪开三扇窗\n江边　借来的伞搁在小卖部门口。一把红，一把绿，红的那把滴了好多水。\n西巷　窗台上半个圆，校门口半个圆。小记者回教室拿胶带，手放在衣兜里出来，头顶干干净净。\n山上　投递员举着黑袋子，孩童刚要数到第五片，第一片化成一粒小水珠。\n写到页边　放学铃上贴一条蓝纸，四点四十。上面三位都认过这一刻。',links:[['wthRun','盖子上那一份短讯'],['wthStill','第三扇窗往下看'],['wthAsk-10','留三格的约定']]});
 daily(C,'2017-12-16 06:38','我替他们订三张。摊子上留一张，另两张折一折塞进信封。');
 daily(D,'2017-12-16 09:45','第一张就要这张，盖章那边我们来按手印，印多几只手，明年认认长了多少。');
 daily('','2017-12-16 09:51','盖在左边吧，右面还有一条小河，等你们画上两只船。');
 daily(B,'2017-12-17 12:51','送过去时正好看见他们往那条河里滴水，踩得到脚的地方多了一座小桥。');
 daily(C,'2018-01-12 07:35','我那张昨天风一吹跑到卖伞的那头，伞老板说他那把是花的。');
 daily('','2018-01-12 08:13','红底白花，折进去白的就剩下红。那张照片可惜只拍着个伞把。');
 daily(D,'2021-10-11 20:24','十六号的小报还在我这儿。我撕开一看，里面居然有张写着不许撕的纸。');
 daily('','2021-10-12 08:08','裁开那一条能拿去换铅笔。当年的蓝杆没有了，来换一支铁头的吧。');

 const feet=thread('wthFeet','pic','一串脚印走到围墙就飞起来了',B,'2019-01-09 11:32',
 '有人家门口伸出来的小树，压着两双手套。我往前递信，脚印绕过树干，直奔白墙。墙面上一张小孩的脸，鼻子眼睛都拿我的印子刻出来的。',{tags:'雪地 摄影 雪人 手印 鸟印',links:[['dplBox-4','我也来过这片雪地'],['wthRun-6','等一饭盒雪的那天']]});
 feet(J,'2019-01-09 11:39','你再朝上一层找。翅膀是晾着的白棉袄，小孩爬上去够了三回。');
 feet('','2019-01-09 11:56','找到了，低头就能拿。树苗将将碰着膝盖，挂手套的枝杈都压弯了。');
 feet(C,'2019-01-09 13:27','你看仔细，手套里要是有一双线头露外边的蓝的，带到小门这儿来。');
 feet('','2019-01-09 13:45','一双绿的，一双看不出颜色，湿完就是黑。等我给你烤一烤。');
 feet(D,'2019-01-09 18:16','我的。洗的时候落色，看着有一点蓝，像画片背面印的水。');
 feet('','2019-01-09 19:58','明早我挂在校门那棵大树上。给你挑个低点的地方。');
 feet(J,'2019-01-09 20:14','还是放炉子边好。扫雪那几位已经问我要了两次眼睛。');
 feet('','2021-12-08 07:18','白墙边上那棵树我现在抬着手够不着啦，新来的小朋友喊我帮忙递帽子。');


 const glass=thread('wthGlass','room','捐一只糖罐，里面坐着小学老师',D,'2021-10-13 15:23',
 '有人把老师安顿到键帽上了。我们的小街比那一条宽些，拿蓝手套托着，手心正好够放三只糖罐。罐里摆过一条船、校门和纸厂屋。机关一扳，三个冬天合在一起。',{tags:'水晶球 糖罐子 天气瓶 小模型 雪球 手作',links:[['trnDesk-8','键帽做的站台'],['wthFold-7','拆开那张旧报纸']]});
 glass(Z,'2021-10-13 15:42','等下，我得回去数一遍小人。你那位戴眼镜不？');
 glass('','2021-10-13 16:19','黑的，两个镜片里只有一个看得到眼睛。');
 glass(Z,'2021-10-13 16:27','不是我们那位。他戴的眼镜和鼻子是连在一起的，摘下来就闻不着味了。');
 glass(C,'2021-10-13 17:45','最边上是不是摆了我的小铺？车轮一边大一边小，从外头看像要往下溜。');
 glass('','2021-10-13 18:16','车上捏了只小象，耳朵太重，我给掰下来一半。老师往这儿坐，正好压住。');
 glass(A,'2021-10-13 19:01','船底下谁还给拴了条蓝线？');
 glass('','2021-10-13 19:24','不是拴船，是给你那一双手套收口。翻一下看，手背上有个小小的你。');
 glass(N,'2021-10-14 07:45','来展的时候带块方布。摆好以后主持人一抽，底下露出三只小手。');
 glass('','2022-12-02 19:43','多留了一个。给下回替我们值日的人，往那张老表上贴对三个记号就知道了。');

 const test=thread('wthFelt','dv','冬季小片放映时，别坐在风扇底下',D,'2018-12-15 20:52',
 '昨天补放了三扇窗。我们把剪剩的那些小圆片全带进场子。快看到钟的时候，外面的人拉一下绳子，坐在前头的小王就能再放一回学。',{tags:'映后会 放映室 风扇 纸花 机关 风向',links:[['wthStill-3','各班拿了什么来'],['wthAsk-11','去年就约好这个钟点']]});
 test(V,'2018-12-15 20:57','值班小王在这里。他说这回谁扫地，他就听谁的。');
 test('','2018-12-15 20:59','答应扫了。明早开门来找我，一把大扫帚，两个簸箕。');
 test(C,'2018-12-15 21:19','半场我听见有人在我车旁边使劲数拍子。原来是在拉绳子。');
 test(Z,'2018-12-16 09:08','我进门好像蹭着什么。刷一下短袖，底下两层都是白的。');
 test('','2018-12-16 09:31','你看看讲台上那件外衣，没准是你的，人家小王刚刚找我把袖子解开。');
 test(Z,'2018-12-16 09:45','我的袖口两颗铜扣。中间拿黑线接的，机房一开暖风，我就爱抱着它坐。');
 test(V,'2018-12-16 10:22','扫完了。放映机盖着，后边风扇也没开，怎么二楼栏杆上还粘了一片？');
 test('','2018-12-16 10:33','那张给他们指路。只有一个箭头，刚才翻了个身。');

 const booth=thread('wthSky','radio','窗台气象站 · 把放学那一刻拼回来',D,'2022-12-14 16:40',
 '翻出五年前那张表。现在能坐在广播站往外看了。选一扇窗，拿黑卡接一点天上落的东西，给放学铃响时的三处地方各盖一个天气章。底下有只蓝手套在等你。',{tags:'天气预报 气象站 初雪 天气 天气瓶 第一场雪 下雪 氣象站 雨量计 气像站 气相站 气象台 水晶球 天气播报 天汽预报 天气情况 气候 觀測 雪球 观测站',links:[['wthAsk','谁先打的电话'],['wthFold','展开三扇纸窗'],['wthGlass','认领罐里的小人']]});
 booth(A,'2022-12-14 16:51','先替江边那一格说句话。我手心里接了半天，亭子上的广告字都晕开了。');
 booth(C,'2022-12-14 16:52','你这口炉子画得像我第一个。上头折过一截铁皮，伸出去能给人暖点儿东西。');
 booth(B,'2022-12-14 17:26','怎么下午就亮灯？纸厂上头最里排那层还没下班呢。');
 booth('','2022-12-14 17:37','你看的是十八点十分。把钟调到中间有铃那格。头一下借黑纸，下一下把纸收回去。');
 booth(B,'2022-12-14 17:39','哦，我把那一横看成了条绳子。最里头那盏让它开着吧，爷爷回去找过一回。');
 booth(L,'2022-12-14 21:11','我拿到玻璃罐了。倒过来晃一晃，多出三个星星，还有块红薯。');
 booth('','2022-12-14 21:27','那三颗是我跟你借的。上次做贺卡，贴到手套尖上洗都没洗掉。');
 booth(A,'2023-02-08 17:30','今年我自己试着弄了一只，拧盖子拧紧了正好把那只鸭的尾巴夹在外边。');
 booth('','2023-02-08 21:37','留着吧。拿尾巴一拨，鸭子在里头游。');
 more('pgrMarks-5','wthGauge','接着往下滴的那只，有人拿尺来量过');
 more('vcrKnob-4','wthSnow','厨房那场雪，后来有人要了第二场');
 more('dplBox-4','wthFeet','城西有一串踩上墙的脚印');
 more('trnDesk-8','wthGlass','另一位老师，怎么坐在糖罐里');
 more('pgrRain-7','wthChoir','去找那一行没写完的合唱');
 more('wthAsk','wthSky','带上黑卡，去电台接住这一阵雪');
 more('wthRoof','wthGauge','把架子架到一楼那年');
 more('wthGlove','wthFelt','美术课剩下那一把纸有没有用');
 more('wthAsh','wthChoir','街上隔几年也会唱那首歌');
 more('wthStill','wthFelt','一年后放的那一场');
 for(const old of ['wthGauge','wthSnow','wthFeet','wthGlass','wthChoir','wthRun','wthFold','wthFelt','wthHill'])more(old,'wthSky','打开气象站，调到放学时分');
 more('radio','wthSky','三扇窗 · 校园天气短讯');


 const ink='#233351',water='#326998',ice='#acf3fc',lav='#aaa6dc',dark='#18223f',slate='#58588a',plum='#75435e',rust='#b55748',clay='#e98a60',rose='#fc7264',lemon='#ffe474',gold='#ffbd50',milk='#fff0bb',pale='#fffbde',fog='#dcefff',mint='#9aebca',pine='#206461',grass='#498776';
 function rim(g,x,y,w,h,c){g.box(x,y,w,h,ink);g.box(x+1,y+1,w-2,h-2,c)}
 function flake(g,x,y,r,col){
  g.line(x,y-r,x,y+r,col);
  for(const m of [1,-1]){
   g.line(x-r,y-m*Math.round(r/2),x+r,y+m*Math.round(r/2),col);
   for(const j of [1,-1]){
    g.line(x,y+j*Math.round(r*.55),x+m*Math.round(r*.28),y+j*Math.round(r*.82),col);
    g.line(x+m*Math.round(r*.55),y+j*Math.round(r*.28),x+m*Math.round(r*.55),y+j*Math.round(r*.63),col)
   }
  }
 }
 function cart(g,x,y){
  const {dot,box}=g;
  for(const n of [x+4,x+25]){dot(n,y+23,4,4,dark);dot(n,y+23,1,1,lav)}
  rim(g,x-1,y+16,33,6,rust);rim(g,x+3,y-14,5,17,slate);rim(g,x+1,y-15,9,4,clay);
  rim(g,x+1,y-1,26,18,plum);box(x+2,y+1,3,13,rust);
  rim(g,x+3,y-3,22,3,clay);rim(g,x+6,y+4,16,9,ink);
  for(let j=0;j<3;j++){dot(x+9+j*5,y+10,2,2,rose);box(x+9+j*5,y+8-j%2,2,3,gold)}
  box(x+27,y+4,7,2,dark);
  for(let j=0;j<4;j++)dot(x+10+j*4,y-4,2,1,rose);
  g.line(x-1,y+2,x-1,y-20,dark);box(x-9,y-18,9,8,rose);box(x-7,y-16,5,4,lemon)
 }
 function boat(g,x,y){
  const {box,line,poly}=g;
  line(x+18,y,x+18,y-28,ink);box(x+19,y-28,8,4,rose);
  rim(g,x+12,y-15,22,10,pale);rim(g,x+33,y-10,14,6,rust);
  box(x+10,y-16,26,2,ink);box(x+15,y-13,6,5,water);box(x+23,y-13,8,5,ink);
  box(x+36,y-16,4,7,dark);box(x+36,y-17,4,3,rose);
  poly(ink,[x-2,y-8,x+53,y-8,x+46,y+1,x+6,y+1]);
  box(x+3,y-6,46,2,grass);box(x+6,y-3,40,2,rust);
  line(x+18,y-24,x+7,y-8,slate);box(x-6,y+1,58,1,ice)
 }
 function roofTile(g,x,y,k,c){
  g.box(x,y,k,3,ink);g.box(x,y-2,k,3,c);g.box(x+4,y-4,k-8,2,c)
 }
 function bird(g,x,y,c){
  g.line(x-4,y-2,x,y+1,c);g.line(x,y+1,x+4,y-3,c)
 }
 const portraits=[
  g=>{rim(g,4,2,23,28,grass);for(let y=4;y<28;y+=4){g.box(5,y,21,2,mint);g.box(5,y+2,21,1,pine)}g.box(14,3,2,25,ink);g.dot(17,15,1,1,gold)},
  g=>{g.box(0,0,32,32,water);g.poly(ink,[3,19,16,2,27,20]);g.dot(15,20,12,10,ink);g.poly(ice,[6,17,16,5,24,17]);g.dot(15,19,10,9,ice);g.dot(16,17,7,7,water);g.star(11,13,pale,3);g.pt(21,21,pale);g.line(5,25,15,29,lav);g.star(24,5,milk)},
  g=>{rim(g,9,20,14,11,grass);rim(g,12,16,8,5,mint);g.dot(16,11,12,8,ink);g.dot(16,10,11,7,rose);g.box(3,11,27,8,ice);g.line(15,11,15,22,ink,2);g.line(15,9,15,3,milk);g.line(12,10,12,5,gold)},
  g=>{for(let x of [4,21]){rim(g,x,1,6,29,clay);g.box(x+1,2,1,27,lemon)}for(let y of [4,13,22])rim(g,6,y,18,5,gold)},
  g=>{g.box(0,0,32,32,slate);rim(g,7,21,20,13,milk);g.poly(rust,[1,23,13,14,21,14,31,23]);g.line(1,22,13,14,fog,2);g.box(14,25,6,7,rose);flake(g,20,8,7,fog);g.star(4,9,ice)},
  g=>{g.box(0,0,32,32,water);for(const x of [3,15,27])g.dot(x,6+Math.abs(x-15)/2,7,4,fog);g.wire(5,3,27,5,20,ink);rim(g,5,13,23,15,rust);rim(g,5,12,23,9,clay);rim(g,14,18,5,6,gold)},
  g=>{for(let i of [0,1]){const x=10+12*i,y=13+5*i;g.line(x,y-9,x+1,y-12,plum);g.dot(x,y,7,10,ink);g.dot(x,y,6,9,rust);g.dot(x-1,y-3,5,5,gold);g.box(x-5,y-6,3,3,milk);g.pt(x+2,y+6,plum)}},
  g=>{g.box(0,0,32,32,ice);cart(g,1,9);for(let x of [11,18,22])g.dot(x,Math.floor(x/5),3,2,pale)},
  g=>{g.line(4,5,26,24,ink,9);g.line(4,4,25,23,rose,8);g.dot(6,7,5,5,plum);g.dot(6,7,4,4,milk);g.dot(7,7,3,3,rose);g.line(17,17,25,24,gold,2)},
  g=>{rim(g,9,17,15,15,rust);g.dot(16,11,10,10,dark);g.dot(16,14,8,7,milk);g.box(12,12,2,3,dark);g.box(19,12,2,3,dark);for(const x of [6,25]){g.dot(x,22,5,6,water);g.dot(x+2,20,2,3,ice)}},
  g=>{g.box(0,0,32,32,slate);flake(g,16,16,13,fog);flake(g,16,16,8,ice);g.star(4,27,lemon,2);g.star(27,6,lemon,3);g.dot(16,16,3,3,water);g.star(16,16,pale,2)},
  g=>{g.dot(16,14,14,14,ink);g.dot(16,14,13,13,water);g.dot(16,14,12,12,slate);rim(g,7,12,19,11,plum);for(let x of [10,16,21])g.box(x,15,3,4,lemon);g.box(5,11,22,2,fog);g.line(5,9,11,4,fog);g.star(21,7,ice);rim(g,5,25,22,6,rust)}
 ];
 [A,B,C,D].forEach((x,i)=>Q.people[x].avatars.forEach((title,n)=>Q.portrait(title.slice(5),portraits[i*3+n])));


 const times=['15:20','16:40','18:10'],places=['江边北窗','西巷小学','山上纸厂'];
 const labels=['阴 · 没下','雨','雪'],actual=[1,0,2];
 // 三个相机位。白纸只在放学那一格，不与山头的雪混用。
 const air=[[0,1,1],[0,3,0],[0,2,2]];
 const descriptions=[
  ['绳子垂在窗外，一只小鸭夹着刚洗过的手帕。','两颗透明的小点滚到一块，顺着纸边淌下去。','码头的灯照亮细斜线，檐下的伞还在滴。'],
  ['云把操场盖住，卖地瓜的把车推进干燥的门洞。','一粒白的没化，翻面有蓝墨水，边上剪得齐齐整整。','炉口冒着白汽，黑纸上只有一粒干糖渣。'],
  ['远处屋顶深红，黑袋上粘着一截松针。','黑底衬出六个小杈，碰到手心只剩一粒水。','厂里亮起第一排灯，屋顶又白了一层。']
 ];
 const say=['我收回两把伞。红的给小孩，绿的留给那位趴在北窗记录的人。','炉子底下还捡出小半张蓝纸，刚好拼上黑卡里那一钩。','那盒雪我还有呢。去年拿它浇了一盆葱，给你掐一小把。'];
 function winter(g,i,h){
  const {box,line,dot,poly,grad,star,wire}=g,night=h===2;
  const mid=night?'#454877':h===1?'#878abd':'#959ccd',light=night?'#b37690':h===1?'#faceb7':'#feebc7';
  grad(0,105,night?dark:h===1?slate:'#727cb0',mid,light);
  for(let x=0;x<350;x+=19){
   const y=12+Math.floor(6*Math.sin(x/22)+4*Math.sin(x/40));
   box(x-22,y,30,1,night?slate:lav);box(x+12,y+11,23,1,mid);box(x-4,y+19,45,1,light+'70')
  }
  if(night){for(let x=0;x<36;x++)star((x*107)%320,4+(x*113)%51,x%3?lav:ice,x%6===0?1:0)}
  if(i===2||i===0){
   for(let k=0;k<3;k++){
    const y=43+12*k;
    for(let x=0;x<320;x++){
     const Y=Math.floor(y+10*Math.sin(x/38+k*4)+Math.sin(x/20+k)*6+Math.cos(x/11+k)*3+Math.sin(x/6)*2);
     box(x,Y,1,102-Y,[mid,night?slate:'#79779d',night?ink:'#565980'][k])
    }
   }
  }
  if(i===0){
   for(let j=0;j<25;j++){
    const x=j*14,y=66-(j*17%31),c=j%3?slate:ink;
    box(x,y,8+j%8,74-y,c);box(x+1,y,3,71-y,plum);
    for(let n=0;n<4;n++)if((n*j+1)%3)box(x+5,y+3+n*4,2,2,night?gold:'#bc9db3')
   }
   for(const x of [60,211]){box(x,30,6,46,ink);box(x,27,6,5,rose);box(x,25,7,2,pale);star(x+2,22,lemon)}
   wire(0,48,61,31,7,dark);wire(61,31,212,31,14,dark);wire(212,31,321,54,7,dark);
   for(let x=3;x<320;x+=8)line(x,x<60||x>212?41:32+14*4*(x-61)/151*(1-(x-61)/151),x,54,ink);
   box(0,53,320,3,plum);box(0,53,320,1,clay);
   grad(73,87,night?slate:'#b787a0',night?ink:water,dark);
   for(let j=0;j<285;j++)box((j*149)%320,74+(j*139)%85,(j%7)+2,1,[lav,mid,clay,slate][j%4]);
   for(const x of [62,213])for(let k=0;k<17;k++)box(x+Math.round(5*Math.sin(k)),74+k*3,k%4+2,1,k%2?clay:gold);
   boat(g,125,91);boat(g,235,120);
   for(let x=5;x<320;x+=34){rim(g,x,123,6,22,slate);box(x+1,123,4,2,milk)}
   box(0,127,320,3,ink);box(0,127,320,1,rust);box(0,142,320,18,dark);
   for(let x=0;x<330;x+=16)box(x+2,143,14,17,slate);
   for(let x=0;x<60;x+=10)bird(g,x+136,21+Math.sin(x/12)*5,dark);
   wire(-4,0,105,2,22,ink);box(31,19,24,24,rust);box(32,19,21,23,rose);box(34,19,2,23,milk);box(51,19,1,23,milk);
   for(const x of [33,50])rim(g,x,15,4,10,gold);
   dot(73,20,6,4,gold);dot(77,15,4,4,lemon);g.pt(78,14,dark);box(81,16,3,1,clay)
  }else if(i===1){
   grad(73,87,night?slate:'#c69380',night?dark:plum);
   for(let x=0;x<320;x+=5)line(x,95,(x-160)*2+160,158,night?ink:'#965a60');
   for(let y=102;y<160;y+=14)box(0,y,320,1,night?dark:plum);
   rim(g,-6,17,211,82,night?plum:rust);roofTile(g,-4,16,214,clay);
   for(let j=0;j<3;j++){
    const y=24+j*25;
    box(1,y+17,204,3,plum);box(1,y+17,204,1,clay);
    for(let x=8;x<196;x+=27){
     rim(g,x,y,21,16,night?((x*j)%7?gold:plum):ice);
     box(x+9,y,2,15,ink);box(x+1,y+5,19,1,ink);box(x+2,y+1,16,2,slate);
     if(x===62&&j===0&&h===1){box(x+1,y+1,19,14,dark);box(x+3,y+11,10,4,fog);box(x+11,y+13,9,2,ice)}
    }
   }
   for(const x of [224,246,267]){
    line(x,92,x-2,46,dark,2);for(let n=0;n<7;n++)line(x,74-n*4,x+14*(n%2?1:-1),59-n*4,ink)
   }
   for(let x=0;x<284;x+=6)box(x,72,2,42,ink);
   box(0,82,281,2,ink);box(0,96,281,2,ink);box(0,109,282,8,slate);box(0,109,282,2,lav);
   for(const x of [112,270]){
    rim(g,x,60,21,60,plum);
    for(let y=62;y<116;y+=7)box(x+1,y,19,1,rust);
    roofTile(g,x-3,60,27,milk);rim(g,x+2,51,15,7,lemon)
   }
   cart(g,78,107);
   for(let x of [156,224,241,182]){
    const y=x%8*2+87;box(x-3,y,3,25,dark);box(x+3,y,3,25,dark);dot(x,y+8,7,11,x%3?pine:rust);rim(g,x-7,y+4,12,11,night?slate:water);
    dot(x,y-3,6,6,dark);dot(x-1,y-3,5,5,plum);box(x-6,y+1,13,2,mint)
   }
   box(0,148,320,12,ink);box(0,148,320,2,slate);
   for(let n=0;n<31;n++)if(h)box(n*37%154,113+n*107%34,3,1,n%3?fog:ice)
  }else{
   grad(85,75,night?ink:slate,h?(night?'#89a2cd':'#becbd5'):'#bb8d7d',night?slate:h?fog:plum);
   const snow=h===0?rust:h===1?'#e2e4ee':fog;
   for(let x=14;x<310;x+=23){box(x,69,3,28,dark);for(let n=0;n<4;n++)poly(pine,[x-9+n,84-n*9,x,55-n*5,x+11-n,84-n*9])}
   rim(g,209,11,14,86,plum);for(let k=0;k<8;k++)box(210,14+k*10,12,4,k%2?milk:rust);
   rim(g,207,6,18,9,clay);box(206,6,20,2,snow);
   for(const x of [44,128,212]){
    rim(g,x,57,82,47,night?plum:rust);poly(ink,[x-8,57,x+30,33,x+84,57]);
    poly(plum,[x-4,57,x+30,36,x+78,57]);line(x-8,55,x+30,32,snow,4);line(x+30,32,x+81,55,snow,4);
    roofTile(g,x-6,59,92,ink);
    for(let j=0;j<5;j++){
     const X=x+6+j*15;rim(g,X,66,11,21,night?[clay,gold,milk,ink,lemon][j]:lav);box(X+1,73,9,1,ink);box(X+5,66,1,20,ink)
    }
    box(x+1,98,80,3,snow);rim(g,x+29,42,9,9,slate)
   }
   wire(-2,7,278,14,23,dark);wire(278,14,322,5,4,dark);box(277,8,4,111,dark);box(272,10,14,2,dark);
   for(const x of [24,298,310]){
    box(x,65,5,83,ink);for(let y=126,k=23;y>36;y-=14,k-=2){
     poly(pine,[x-k,y,x+2,y-36,x+k,y]);line(x-k,y,x+2,y-36,h?snow:grass,3);line(x+2,y-36,x+k,y,h?snow:mint,2)
    }
   }
   for(let j=0;j<9;j++){const x=143+j*8,y=106+j*6;dot(x,y,4,2,slate);dot(x-9,y+4,3,2,water)}
   for(let x=3;x<320;x+=18){rim(g,x,133,7,32,plum);box(x,132,7,3,snow)}
   box(0,140,320,5,ink);box(0,139,320,3,snow)
  }
 }


 function dust(g,i,h,t,extra=false){
  const {dot,line,box}=g,w=air[i][h];
  if(i===1)for(let n=0;n<6;n++){
   const f=(n*5+t*8)%29;
   dot(84+Math.round(Math.sin(.3*f+t)*3),90-f,2+Math.floor(f/5),2+Math.floor(f/6),'#fffbde63')
  }
  if(!w)return;
  for(let n=0;n<(w===3?42:w===2?133:97);n++){
   const y=(n*61+(27+n%9)*(w===1?4:1)*t)%173-9,
    x=(n*157+22+Math.sin(t*2+n)*5+(w===1?-y*.36:w===3?y*.25:0)+330)%(w===3?115:329);
   if(w===1){line(x,y,x+2,y-6,n%4?'#dcefff87':ice);if(y>93&&n%7===0)box(x-2,y+2,6,1,ice)}
   if(w===2){if(n%17===0)flake(g,Math.round(x),Math.round(y),5,fog);else box(x,y,n%3?1:2,n%3?1:2,fog)}
   if(w===3&&y>33)box(20+x,y,2+Math.round(Math.sin(t+n)),n%3?2:3,n%7?fog:ice)
  }
 }
 function card(g,i,h){
  const {box,dot,line,poly}=g;
  poly(ink,[154,159,169,69,286,77,282,160]);poly('#405275',[159,159,171,72,282,80,276,160]);
  poly(dark,[162,160,174,75,279,83,273,160]);
  if(i===0&&h)for(const [x,y,r] of [[193,110,9],[217,127,15],[231,103,5],[258,114,8],[256,142,3],[190,140,5]]){
   dot(x,y,r,r,ice);dot(x-1,y-2,r-1,r-1,water);dot(x-2,y-4,Math.max(1,r>>2),Math.max(1,r>>2),pale)
  }
  else if(i===1&&h===1){
   poly(fog,[180,109,204,94,224,124,196,140]);line(196,104,208,122,water,3);line(208,122,201,124,water,3);
   dot(248,119,19,19,fog);dot(248,119,8,8,dark);box(238,89,6,7,milk);box(219,141,8,6,fog)
  }else if(i===2&&h){
   flake(g,221,118,31,fog);flake(g,251,99,10,ice);flake(g,190,98,8,pale);flake(g,250,137,15,fog);dot(183,131,3,3,water);dot(182,129,1,1,pale)
  }else{for(let n=0;n<12;n++)g.pt(173+n*53%97,81+n*11%72,slate);if(i===2)line(196,99,228,137,pine,2);if(i===1&&h)dot(219,121,2,2,gold)}
  for(const [x,y,r] of [[277,148,15],[283,137,9],[285,128,7],[154,148,12],[163,139,9]])dot(x,y,r,r,ink);
  dot(279,150,14,13,water);dot(285,131,6,8,water);dot(270,145,7,11,ice);dot(153,150,10,12,water);dot(163,140,8,9,ice)
 }
 function globe(g,i){
  const {ctx,box,dot,line,poly,star}=g;
  dot(160,74,70,70,dark);dot(160,74,68,68,ice);
  ctx.save();ctx.beginPath();ctx.arc(160,74,66,0,Math.PI*2);ctx.clip();ctx.drawImage(winterStill(i,2),66,5,211,132);
  for(let n=0;n<68;n++)box(95+n*31%130,6+n*43%135,n%3?1:2,2,fog);
  for(const [x,y] of [[145,30],[169,50],[180,19]])star(x,y,lemon,4);
  for(const [x,y] of [[124,31],[112,46],[108,55]])dot(x,y,4,7,'#f5f4ffbe');
  poly(fog,[84,114,130,119,185,111,252,117,254,154,78,155]);
  dot(157,115,10,6,rust);dot(156,113,8,4,gold);dot(153,112,4,2,milk);
  ctx.restore();star(214,32,pale,5);
  rim(g,112,125,96,26,water);rim(g,104,143,112,11,slate);rim(g,130,129,60,12,gold);
  for(let x=135;x<190;x+=9)star(x,135,plum,2);
  line(111,127,204,127,mint)
 }
 function winterStill(i,h){
  const g=art(null,320,160);winter(g,i,h);return g.c
 }
 function drawScene(c,i,h,close=false){
  const g=art(c,320,160);winter(g,i,h);dust(g,i,h,1.2);if(close)card(g,i,h)
 }
 // 底图不重复绘制。切站、最小化或关闭小窗即停，减少动效时用独立静帧。
 let animation=0,owned=null;
 function leave(){if(animation)cancelAnimationFrame(animation);animation=0;owned=null}
 function animate(c,d){
  leave();
  const g=art(c,320,160),{ctx}=g,{i,h,jar}=d,bg=art(null,320,160);
  if(jar>=0){
   bg.grad(0,160,dark,slate,'#bd8b92');
   for(let n=0;n<72;n++)bg.star(n*43%320,n*89%121,n%2?lav:milk,n%6?0:2);
   for(let n=0;n<19;n++)bg.box(n*20,132,19,28,plum);globe(bg,jar)
  }else winter(bg,i,h);
  owned=c;
  const start=performance.now();
  let last=-100;
  function paint(t){
   ctx.drawImage(bg.c,0,0);
   if(jar<0){dust(g,i,h,t);if(d.up)card(g,i,h)}
   else{
    const e=Math.min(1,t/3.7),drift=Math.exp(-.95*t);
    for(let n=0;n<99;n++){
     const v=n%3,j=5+n*53%107;
     const y=j+Math.min(1,e*(1+v*.45))*(117-j),x=160+Math.sin(n*6.53+t*.6*(1-e)+drift*v)*50;
     if((x-160)**2+(y-74)**2<3930&&y<117){
      if(v===1&&n%10===1)g.star(x,y,pale,2);else g.box(x,y,2,2,n%5?fog:lemon)
     }
    }
   }
  }
  function tick(now){
   animation=0;
   if(owned!==c||!c.isConnected||S.hidden||document.hidden||here().id!=='wthSky')return;
   const elapsed=(now-start)/1000;
   if(now-last>50){paint(elapsed);last=now}
   if(jar<0||elapsed<3.85)animation=requestAnimationFrame(tick)
  }
  paint(.01);
  if(!d.pause&&!S.guest&&!S.quiet&&!reduce&&!document.hidden&&(jar>=0||i===1||air[i][h]!==0))animation=requestAnimationFrame(tick)
 }
 const idx=(v,d=0)=>Number.isInteger(v)&&v>=0&&v<=2?v:d;
 function read(){
  const q=(!S.guest&&S.tasks.wth)||{},ok=actual.map((v,i)=>q.mark?.[i]===v?v:-1),done=ok.every(x=>x>=0);
  return {i:idx(q.i),h:idx(q.h,1),up:!!q.up,mark:ok,done,jar:done?idx(q.jar,-1):-1,pause:!!q.pause}
 }
 const echoes=[['pgrMarks-5',A,'伞架'],['vcrKnob-4',C,'炉门'],['dplBox-4',B,'雪水']];
 echoes.forEach(([id,who,label],i)=>Q.echoPlace(who,t=>t.wth?.mark?.[i]===actual[i],id,label+' · 放学后的短讯'));
 Q.echoPlace(D,t=>t.wth?.done,'trnDesk-8','车站旁有一只糖罐');
 Q.echoPlace(D,t=>t.wth?.done,'wthAsk','蓝手套上最后一点雪');
 const choose=(key,x,n,v,cls='')=>b('wth'+key,x,n,'wth-key '+cls,'aria-pressed="'+(v===n)+'"');
 const stamps=['阴','雨','雪'];
 function sheet(d){
  const {i,h,up,done,mark,jar}=d;
  const visit=!!S.guest,jarred=jar!==-1;
  const title=jarred?places[jar]+' · 手摇玻璃球':places[i]+'　'+times[h]+'　'+(up?descriptions[i][h]:'窗外素描');
  const weather=jarred?'摇一摇，上回接住的东西都回来了。':up?descriptions[i][h]:h===1?'铃响了。点窗景举起黑卡，看看落下来的东西。':'翻阅其他时刻。调到有铃的那格再盖章。';
  const strip=`<div class="wth-strip">${places.map((x,n)=>choose('Place',x+(mark[n]<0?'':'　✓'+stamps[mark[n]]),n,jarred?-1:i)).join('')}</div>`;
  const cv=`<canvas data-wth-live role="img" width="320" height="160" aria-label="${title}"></canvas>`;
  return `<section class="wth" aria-label="十二月观测表">
   <div class="wth-title"><b>窗台气象站</b><span>2017.12.14　西巷小学</span></div>
   ${visit?'':strip}
   <div class="wth-flex"><div>
    ${visit?cv:`<button type="button" class="wth-catch" data-act="${jarred?'wthShake':'wthLift'}" aria-label="${jarred?'摇一摇':up?'收起黑卡':'举起黑卡'}">${cv}<span>${jarred?'✦ 摇一摇':up?'收起黑卡':'＋ 接一片'}</span></button>`}
    ${visit?'':`<div class="wth-strip wth-times">${jarred?places.map((x,n)=>choose('Jar',['船','校门','纸厂'][n],n,jar)).join(''):times.map((x,n)=>choose('Hour',x+(n===1?' 铃':''),n,h)).join('')}</div>`}
   </div>
   ${visit?'':`<div class="wth-panel">
    <b>${jarred?'给你留的糖罐':'盖天气章 · '+mark.filter(n=>n>=0).length+'/3'}</b>
    <div class="wth-tell" role="status">${weather}</div>
    <div class="wth-keys">${jarred?b('wthReturn','回观测表','','wth-key gold'):labels.map((x,n)=>choose('Mark',x,n,mark[i],'seal')).join('')}</div>
    ${!reduce&&!S.quiet&&(!jarred||d.pause)?b('wthPause',d.pause?'恢复飘动':'停住画面','','wth-small'):''}
   </div>`}
   </div>
   <div class="wth-bottom">${visit?'放学铃响的时候 · 小记者手绘复原　'+a('wthFold','读当天的晚报'):done?
    `<strong>三处短讯齐了</strong>　${jarred?a('trnDesk-8','找罐子里那位老师'):b('wthJar','打开纪念雪球',i,'wth-key gold')}　${a('wthAsk','回到那通电话')}`:
    `放学时分　${a('wthFold','读三张小纸条')}　${a(['wthGauge','wthStill','wthRun'][i],['那对缸子','哪扇窗开着','山路的纸条'][i])}`}
   </div></section>`
 }


 const stills={wthGauge:[0,1,'江边雨滴和一对夹子'],wthFeet:[2,2,'纸厂白屋顶和一行脚印'],wthStill:[1,1,'楼上靠左那扇窗户敞开着'],wthRun:[2,1,'从投递点看雪']};
 for(const id of ['wthGauge','wthFeet'])Q.covers[id]=()=>Q.coverCanvas('data-wth-still="'+id+'"',320,160);
 function block(r){
  if(r.id==='wthSky')return sheet(read());
  const pic=stills[r.id];
  if(pic)return `<figure class="wth-thumb"><canvas data-wth-still="${r.id}" width="320" height="160" role="img" aria-label="${pic[2]}"></canvas><figcaption>小记者补图　${pic[2]}　${a('wthSky','去窗台看')}</figcaption></figure>`;
  if(S.guest||!S.tasks.wth)return '';
  const i=echoes.findIndex(x=>x[0]===r.id),d=read(),full=(r.id==='wthAsk'||r.id==='trnDesk-8')&&d.done;
  if(!(i>=0&&d.mark[i]>=0)&&!full)return '';
  const line=full?(r.id==='wthAsk'?'电话是我打的。那时候听说山上落雪，我还以为全城叫同一阵铃，就也该落同一场雪。后来我把三扇窗子都打开了。':'老师说，头一回上课，一转身不见了孩子们。你去糖罐底下找，大家都在帮忙推那辆烤地瓜的车。'):say[i];
  return `<aside class="wth-letter"><canvas data-wth-letter="${full?3:i}" width="320" height="160" role="img" aria-label="${full?'雪落在玻璃球里':places[i]}"></canvas><div><b>${full?D:echoes[i][1]}　·　窗台来信</b><p>${line}</p>${a('wthSky','再去看看窗台')}</div></aside>`
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('canvas[data-wth-still]')){
   const [i,h]=stills[c.dataset.wthStill];drawScene(c,i,h)
  }
  for(const c of el.querySelectorAll('canvas[data-wth-letter]')){
   const n=+c.dataset.wthLetter;
   if(n===3){const g=art(c,320,160);g.grad(0,160,slate,lav,clay);globe(g,1)}
   else drawScene(c,n,1,true)
  }
  const c=el.querySelector('canvas[data-wth-live]');if(!c||S.hidden)return;
  animate(c,read())
 }
 function action(key,v,btn){
  if(!key.startsWith('wth')||here().id!=='wthSky'||S.guest)return false;
  const d=read(),n=idx(+v),i=d.i;
  let msg='',to=key,target=v;
  if(key==='wthPlace'){d.i=n;d.jar=-1;d.up=false}
  else if(key==='wthHour'){d.h=n;d.up=false}
  else if(key==='wthLift')d.up=!d.up;
  else if(key==='wthPause'){d.pause=!d.pause;msg=d.pause?'停在这一刻，照样能用黑卡。':'画面在走了。';if(!d.pause&&d.jar>=0)to='wthShake'}
  else if(key==='wthMark'&&d.jar<0){
   if(d.h!==1){msg='这是 '+times[d.h]+' 的窗景。要填的是放学铃响时的天气。';to='wthHour';target=1}
   else if(d.mark[i]>=0){msg=places[i]+' 已经收过这一枚章了。换一扇窗看看。';if(!d.done){to='wthPlace';target=d.mark.indexOf(-1)}}
   else if(!d.up){msg='先用黑卡接一片。点一下窗景就好。';to='wthLift'}
   else if(n!==actual[i])msg=['留在纸上的是不是一摊水？','这点白色有一笔蓝。看看楼上的窗子里有什么。','再看一眼它落到手心以前的形状。'][i];
   else {
    d.mark[i]=n;d.done=d.mark.every(x=>x>=0);
    msg=places[i]+'　'+labels[n]+'。'+(d.done?'你听，罐子里的星星响了。':'记上了，有人给你留了话。');
    Q.audio?.ping();to=d.done?'wthJar':'wthPlace';target=d.done?i:d.mark.indexOf(-1)
   }
  }else if(key==='wthJar'&&d.done){d.jar=n;to='wthShake'}
  else if(key==='wthShake'&&d.jar>=0){
   Q.audio?.beans();
   if(d.pause||S.quiet||reduce){
    d.jar=(d.jar+1)%3;msg='轻轻一转，'+places[d.jar]+' 到了。'
   }else{animate(owned||paper.querySelector('[data-wth-live]'),d);return true}
  }
  else if(key==='wthReturn'){d.jar=-1;d.up=false;to='wthLift'}
  else return false;
  S.tasks.wth=d;refresh();
  const board=paper.querySelector('.wth');if(!board)return true;
  if(msg)board.querySelector('.wth-tell').textContent=msg;
  const dest=board.querySelector('[data-act="'+to+'"]'+(['wthPlace','wthHour','wthJar','wthMark'].includes(to)?'[data-val="'+target+'"]':''));
  dest?.focus({preventScroll:true});
  if(msg&&key==='wthMark')notify(msg);
  return true
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){leave();return}
  const c=paper.querySelector('[data-wth-live]');
  if(c&&here().id==='wthSky'&&!S.hidden)animate(c,read())
 });
 Q.modules.push({block,hydrate,leave,action})
})();
