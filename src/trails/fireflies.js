// 荷塘三辆车。每个盏位只让一辆车经过，三只铃都能听清。
(()=>{
 'use strict';
 const A='莲子芯',B='虾米弯',C='荧光条',D='一盏绿',Z='半张谱',X='小半卷',T='半掌宽',M='修琴佬',G='电波糖',Y='折角壶',K='折页扇',F='四号电池',U='小鱼干爸',J='弯道镜',H='三号机',I='三块五',W='向晚';
 function entry(id,site,title,who,when,text,tags,links=[],skin=''){
  Q.page(id,site,title,who,when,text,{tags,links,skin,board:'西塘慢车'});
  let d=when.slice(0,10);
  return (by,at,words,to=[])=>{
   if(at.length===16)d=at.slice(0,10);
   Q.reply(id,by,at.length===5?d+' '+at:at,words,{links:to})
  }
 }
 const add=(id,to,label)=>(Q.more[id]??=[]).push([to,label]);
 Q.people[A]={id:'flyLotus',ico:'fish',online:'去掉莲芯的时候',hobby:'剥莲子，叠荷叶帽，坐末班车靠窗那面',sig:'隔壁都举手了，给我也来一粒。',friends:[B,C,M,D],avatars:['2007 缺两眼的莲蓬','2013 盛露的绿帽子','2022 装了一塘灯的荷花']};
 Q.people[B]={id:'flyShrimp',ico:'ship',online:'脚能挨着地才出门',hobby:'学车，从窄桥上推大件，帮舅舅摆鱼摊',sig:'刚才是让桥，今天骑得直。',friends:[D,A,U,C],avatars:['2007 湾里一只红虾','2009 叮铃一把车钥匙','2018 青砖桥拐了弯']};
 Q.people[C]={id:'flyBand',ico:'moon',online:'缝完裤脚来看你',hobby:'做反光背心，修鱼篓，专留好看的边角料',sig:'缝几针夜色，回去别洗。',friends:[B,A,K,D],avatars:['2009 白线绕过指尖','2013 胸前两道亮','2022 藏在袖口的萤火虫']};
 Q.people[D]={id:'flyGreen',ico:'star',online:'最后一辆车拐进弄堂',hobby:'给幻灯片配乐，记车铃，茶杯里养铜钱草',sig:'我那辆车的铃很轻，过街靠唱。',friends:[C,Z,A,B],avatars:['2007 黑板擦旁边的灯','2010 三行小节线','2019 月亮落在一只青蛙手里']};
 Q.doorbell.flyLotus=['手伸过来，接一粒白的。小心黄心。','你平时怎么挑出来的？','借根细筷子，粗的那头留给我。我奶奶两边一挤就出来了，我还得学两年。','flyPail-6','一碗给谁留'];
 Q.doorbell.flyShrimp=['车借给你骑，先声明一下，后面那只红篓子摘不下来。','篓里怎么还晃？','昨天卖剩下三尾，跟了我一路。把它们送回我舅家，顺便叫他赔你半桶水。','flyBend-3','水去哪里了'];
 Q.doorbell.flyBand=['你刚从巷口过来吧？我把剪刀搁在门外，没吓着你？','手上这半截亮线呢？','给你绣个小小的点，看见就记得在哪边上车。背着光可看不到，出来找月亮。','flyCuff-2','还有谁来挑颜色'];
 Q.doorbell.flyGreen=['打盹也听得见你来。刚刚门口那一下能不能再响一回？','叮——','头短尾长，记好了。明天给你试试新铃，两个并排挂，听上去像有人答应。','flyLow-3','听一听桥下'];

 const lotus=entry('flyLotus','home','西塘第一顶荷叶帽给谁',A,'2007-06-24 12:12','奶奶说有人订了一百顶。我一路跑到家，头一件事就是数叶子。奶奶按着我的手指，一直数到包好的第一百个粽子。','荷叶帽 小卖摊 莲蓬 粽子 末班车',[],'sea');
 lotus(B,'12:19','我真订一顶。跟她讲我脑袋尖，给剪个洞出气。');
 lotus(A,'13:26','你帮她拿鱼篓，她答应拿线给你扎。来的时候带根筷子。');
 lotus(D,'18:13','筷子交给我了。一头被人咬过，我锯掉一小段行不行？');
 lotus(A,'2009-07-08 20:15','总算有顶像样的了。下班回来摊上多了条小路，骑车的从中间穿过去，两边就有人招手。');
 lotus(B,'20:31','中间有根车把宽的缝儿。我才没敢骑。');
 lotus(A,'2010-08-15 22:10','借给末班车上睡着的小孩，醒了他说梦里一直在下雨。回家路上淋了几滴，才知道帽子里有水。');
 lotus(A,'2013-06-27 17:04','今年换纸试，绿的剪完剩下黄的，给奶奶戴上她说像团长。');
 lotus(A,'2022-08-12 15:26','旧帽檐翻出来了，里头有一笔小数。有谁记得这个月的帽子多少钱？');
 lotus(C,'16:01','记得。当时你给每个来借的人量头，量完没洗皮尺，上回做衣裳还带点荷叶香。');

 const shrimp=entry('flyShrimp','home','我骑的明明是直线',B,'2007-08-04 09:28','西边那头踩上车，东边下来。舅舅在桥下看了全程，说像一条刚出水扭来扭去的虾。我叫他上来试试，他到中间停下了，说要给过路的挑担子让一让。','虾米弯 学车 石桥 鱼篓',[],'peach');
 shrimp(A,'10:14','筐里放两包粽子就稳当，你拿去给你舅。');
 shrimp(B,'10:19','他在桥上等的就是这两包。');
 shrimp(U,'15:32','我从那边过来，桥中间有条缝，前轮要是骑直了能走到明天。');
 shrimp(B,'2009-06-06 17:23','拿到第一把车钥匙。别看上面有两节，一节开车，一节开装车的门。');
 shrimp(C,'18:37','谁家还带大门卖车？');
 shrimp(B,'2010-09-02 18:49','今天换我来教人。小孩还没下去，铃叫他按了七十多回。怪不得师傅叫我先把铃卸了。');
 shrimp(B,'2018-07-08 19:08','桥补上了，老板留出一指宽的老缝，叫我少往他门口练踩刹车。');
 shrimp(B,'2022-08-13 11:20','现在能载着我舅过去了。车是三轮的，他把手搭在最上头那只鱼篓上，直说看不清路。');

 const green=entry('flyGreen','home','琴铺外头的一块黑板',D,'2007-10-10 17:53','修琴的在墙上留了一块地方，说愿意写谱就来。我和同桌写了八个小圆圈，把摊上的零件照大小描下来。老先生一伸手，叮叮，点了两下粉笔头。','琴行 黑板 口琴 圆圈 铃声',[['clkBench-1','是谁在口琴摊边笑']], 'violet');
 green(M,'18:07','我说的可是能唱的谱子。第三个套圈都掉到地上了。');
 green(D,'18:18','把圈挂到车上，一走就能唱了。');
 green(B,'19:08','挂我车上试。得先把车找回来，晚饭前借出去了。');
 green(D,'2009-06-09 17:28','今儿重描。三个圈，矮胖、细高、还有一个歪嘴。我贴了条绿纸在歪嘴的背面。');
 green(G,'18:11','歪嘴的跟我这边线上的音一模一样！等会儿谁再打进来请稍等一下。');
 green(D,'2010-07-18 15:01','黑板换了白板。今天起用三种笔，一行一色。晚来的不要拿袖子擦。');
 green(D,'2013-07-09 18:13','老师搬走之前问我要不要这块白板，我爹往车后一绑，像拖了一面帆回来。');
 green(D,'2019-08-22 16:20','搬新家以后板子立在阳台，雨天用旧车铃把晾衣架绑牢，托它的福，雨点一来全家都醒。');
 green(Z,'18:49','你对门那位说，是先听到一首曲子，过一阵子大家才想到收衣裳。');
 add('clkBench-1','flyGreen','琴铺外头两个拿着粉笔的孩子');

 const low=entry('flyLow','radio','能把头一排的铃声借给后面听一听吗',D,'2009-06-10 19:18','今天在西塘收摊，先到的都围在录音机前面，放一遍笑一下。后排的只好听他们笑。哪位把自己的录到了？麻烦按车筐颜色说一声，三辆是一起借的。','西塘 铃声 车筐 江面电台 收摊',[['flyGreen-4','我往歪嘴的那只贴了绿纸']]);
 low(A,'19:23','红筐。奶奶手擦干净了才按，按的两下都给录进去了。');
 low(B,'19:38','绿筐。我站桥下拿竹竿给大伙敲的拍子。');
 low(M,'19:43','我听见第三下有人在后头喊「快点儿」。你敲竹竿以前就来这儿了，你倒说我等不等得起。');
 low(D,'19:46','是催着把凳子往前移一点，后头还有一辆花车，过不去了。');
 low(C,'20:34','蓝筐归我。夹衣裳那根钢丝没取下来，每次铃一响就能带着它颤。');
 low(G,'20:41','从桥往上看，蓝的在红的前面。录出来先听见红的，蓝的那声像从水里来。');
 low(D,'20:52','好的。这样一来，三辆车一齐过的时候，我也能把它们拆开。');
 low(A,'21:04','桥头还有一个按了没响的，我试了一下，底下卡着一粒花生。');

 const band=entry('flyBand','home','借我半截袖子，天亮了就还',C,'2009-06-11 16:25','家里给人裁反光背心，最窄那两道都归我了。想把它们缝在衣裳上学小虫子。你们谁愿意晚上去试？骑车的、走路的各来一个。','反光带 袖口 夜游 衣裳 边角料',[['flyLow-5','先去掉蓝筐的杂音']], 'sea');
 band(B,'16:30','一人能领两份么？我骑过去再走回来。');
 band(C,'17:22','要是半路上就不想骑了，剩下半截袖子得自己来拿。');
 band(A,'21:36','站在亭子里看的。先看到一道，手举起来又是一道，低下来人就不见了。');
 band(C,'2010-06-18 17:20','裤脚也试过，蹬一下踩板跟着亮一下。小的问我怎么给人绑了一对风火轮。');
 band(C,'2013-06-30 16:54','那些长背心终于改短了，缝在前面的口袋可以装两根玉米，背后留一道，夜里过桥好认。');
 band(B,'17:52','多做一道吧。满大街都是一道，昨晚认错两个。');
 band(C,'2018-09-04 13:36','做了能摘下来洗的，明年可以接着用。同学寄回一条，在背面绣了小字，原来每年来穿的都是他。');
 band(C,'2022-08-13 07:38','点收旧衣裳，有件特别小，小到手指头都套不进去。把标签翻过来看看，我当年在给谁缝啊？');
 band(K,'08:02','我认识！你来我这儿看看盒子，盖里面还有一片扣子。');

 const bend=entry('flyBend','dv','桥头到桥尾，一桶水还剩多少',B,'2009-06-17 18:24','报名时说好了，谁运过去的水多谁先挑铃。结果我的那桶水，在出发前就叫人舀出去一瓢，拿去浇花。来来来，请拍的人把前面半分钟也放上来。','小桥 学车 运水 片花 铃铛',[['flyShrimp-3','桥缝刚好卡住了车轮']]);
 bend(X,'18:30','前半分钟拍了。你出发前回头看，第二辆也被舀出去了一瓢。');
 bend(A,'18:33','还给我半瓢。剩的那些拿去洗了两把荷叶。');
 bend(B,'18:40','舅舅说最后拿到的是半桶水加半桶叶子，鱼已经不知道哪边是底了。');
 bend(C,'18:55','这水真不能浪费，给我留一小碗洗线。');
 bend(T,'19:38','第三辆干脆没停，拎着桶直接上桥，冲过去就下车往回跑。');
 bend(B,'19:56','那是我弟！回去取他的车。');
 bend(M,'20:28','明儿来铺子里，一人一个，铃你们都挑走，把门口三桶水也都挑走。');
 bend(D,'20:35','上回那只歪嘴的先留着，我还欠后排的两声。',[['flyLow','他们到今天还没听见']]);

 const pail=entry('flyPail','press','西塘义卖从下午改到晚班车回来',W,'2010-07-19 14:38','三排凳子已摆在茶亭边。新鲜莲子可认领，带自己家的碗。第一趟来不及下班的工友打电话问过，说要七点以后才能吃上。这次延到末班到站。','义卖 青莲子 小吃 夜市 三排座',[['flyLotus-4','摊子中间让出一条路']]);
 pail(A,'14:53','认领完毕。还有没剥的，想吃的自己过来，我奶奶教。');
 pail(B,'15:07','想问问碗看谁的，我舅拿着个汤盆坐在桥墩上。');
 pail(G,'16:05','汤盆不算，能进我台柜门的都行。');
 pail(C,'16:28','那我带饭盒。棉线绑在外面就是我的，别急着拆。');
 pail(A,'18:16','已经收到两只一模一样的。我帮你把一只的线打成了死结。');
 pail(A,'20:45','白底青花的留着没舀。车还没进站，谁能替我守一会儿？我要到后面洗洗手。');
 pail(D,'20:48','按你说的，搁在边上空凳子了。你一走，路灯也灭了。');
 pail(W,'20:58','来电了，大家回家小心脚下。回头我把最后一碗送到车上。');
 pail(A,'21:22','奶奶说在车里就看见好几只萤火虫，捧着碗下来怎么一只也没了？');

 const first=entry('flyFirst','radio','西塘黑了九分钟，车窗那边有人看见一长排萤火虫',G,'2010-07-19 21:40','今晚听众报来，停电以后从末班车右边的窗户看出去，贴着水面的亮点排得齐齐的，像一条跑起来的项链。想请车上的、桥上的、岸边的都来说说。','西塘 萤火虫 夜骑 停电 末班车 夏夜 荷塘',[['flyPail-9','先捧了碗下车的老人家'],['flyBend-7','那三辆车铃是谁挑的']]);
 first(A,'21:45','我奶奶。下车就拉着我来找，手上还晃着半碗甜汤。');
 first(B,'21:53','我跟在车子后头。桥这边有盏亮的，不过是对面那户起床泡茶。');
 first(D,'21:56','我听得见你们三个。铃铛有一下没一下的，第三个晃得厉害，滋一声。');
 first(C,'22:05','我正忙着扶车把。还有个小朋友在桥面上喊，借我一只。');
 first(A,'22:10','早知道我也挤上车了。她说一会儿两头亮，一会儿中间亮，还问我那虫子是不是各有各的名字。');
 first(D,'22:31','明晚还是这个点去等一回。我把板子带过去，你们谁来画？');
 first(H,'22:40','用上回夜校废的投影片，我剩了好几片。擦过字，有条横线。');
 first(C,'23:03','带三片来。要那种不太平整的，边厚一点，别叫风掀下去了。');

 const slide=entry('flySlide','room','投影片借出簿里夹了一幅自行车',H,'2010-07-21 15:54','借出三片，都还了，画贴在还片袋里。有张故意翻过来写的字，得对着光看。纸上写「车从窝棚过来」，把三片叠起来，看见两只铃铛挤在一起。','夜校 西塘 幻灯片 塑料片 对光看',[['flyFirst-7','上次喊我带几张的人'],['flyGreen-6','记位置的白板']]);
 slide(D,'16:18','昨天头一回试着骑给奶奶看，车还没到桥头，人先扑上来了。');
 slide(A,'16:29','她以为车筐里是来还碗的。楼下缺了一只，找了一天。');
 slide(B,'16:32','昨晚谁把红筐画在我车上的？我把手按在铃上，看清是绿的才敢响。');
 slide(C,'16:50','你们从左到右站再过来，左右就换了。你往字那面对光看吧。');
 slide(D,'17:41','我得把三张推开一格一格看。不然你们两个一块儿响，她哪晓得是哪个？');
 slide(H,'17:52','胶片要是拉到头，再从另一头接上，空白的地方也要算进去。');
 slide(A,'18:23','找到了，今早送鱼的拿碗称了一碗小虾，碗还在秤上。');
 slide(B,'19:05','我舅托我谢谢你。叫他用小虾给你摆一辆车他还不肯，说这几只太会跑了。');

 const cuff=entry('flyCuff','pic','三种袖口出来了，谁说想要个小小的',C,'2013-07-02 08:49','我把反光带做成可以从衣袖上脱下来的。白天看上去都是灰白一条。熄了大灯，隔着一排玻璃照回来，像身边有条小河。挑哪一种？','袖箍 反光 小河 彩色 西塘 夜景',[['flyBand-4','那年裤脚也这么亮'],['flySlide-4','从哪一面看']]);
 cuff(B,'09:07','小的给我。要能扣在一根小拇指上的。我家有个按铃起泡的。');
 cuff(K,'09:54','有鱼尾形状的吗？一头蓝一头紫。夏天想夹在头发上。');
 cuff(A,'10:08','我挑最上面那个，像一粒刚从莲蓬里抠出来的莲子。');
 cuff(C,'10:56','鱼尾的我有。扣上去还会剩一小块，可以补个鱼眼睛。');
 cuff(D,'13:11','小的多做三个，搁铃铛底下。这样见着光，叮一下就能数一个。');
 cuff(C,'15:48','剪好了。手边有个盖上带孔的盒子，东西全放里面了。');
 cuff(K,'17:18','拿到啦。外头有个小的还扒着我的胳膊看。他说你养的虫子比皮肤还亮。');
 cuff(B,'18:34','那个是我弟。别给他，他能把盒盖上这两个眼抠成一个。');

 const bug=entry('flyBug','room','夜校旧物箱拾遗 · 会漏光的盒子',K,'2018-08-06 14:37','上午问了发夹盒上那两个孔，晚上要展，找人对一对。我记得里面有过几只银灰色的活物，晃一晃就响。翻开只剩下一个头朝下的小鱼尾。','夜校 旧箱 发夹 养虫 小孔',[['hctEar-3','早上问的盒子'],['flyCuff-6','谁把小的装进来了']]);
 bug(C,'14:45','你先看扣子，是整块的还是底下少一块？');
 bug(K,'14:53','少一点，蓝线圈了两圈，尾巴边有根断了的针脚。');
 bug(C,'15:01','那就对了。银灰色小虫是三辆车换下来的袖扣，拿出来动不动？');
 bug(K,'15:12','有两只压在内衬底下，往亮处一转就动。剩下一只呢？');
 bug(B,'15:49','我弟现在手指粗了。你等会儿，我去翻抽屉。');
 bug(A,'17:20','我奶奶让我问，能不能让她戴着看看，当年那辆车的人是不是也来了？');
 bug(B,'17:51','第三只让我缝在零钱包上，我正在拆。');
 bug(C,'18:18','一起送过去。过两天我给她缝在布袋上，一边一个，剩下一个帮她扣住袋口。');
 add('hctEar-3','flyBug','问到是谁装进这三只小虫了');

 const repeat=entry('flyRepeat','dv','跑两圈，看看哪一圈的光是跟着车走的',F,'2021-10-13 19:17','昨天外甥女写了封我看不懂的信。今天她指着旧片子，问我有没有会跑的灯。我从西塘活动那一卷里剪了两段。头一段是车在跑，下一段三个人都停了。','西塘 放映 三个小点 车灯 水面 夜景',[['vcrWatch-5','小船长交代过的暗号'],['flyBug-4','会跟着手动的两只']]);
 repeat(T,'19:36','第一圈开头有个人捂着手肘笑，眨眼以后右边就亮起来了。');
 repeat(C,'19:41','那件上衣是我的。那天借给了骑车拐得最厉害的。');
 repeat(B,'19:49','别数了。我把筐卸了又装上，就没记住谁的钥匙在哪个兜。');
 repeat(A,'20:06','有个捧碗的往你那边走。片子放完以后，河对岸还有没有亮？');
 repeat(F,'20:14','有。贴着水动，忽远忽近。还好我没把最后一片黑的剪掉。');
 repeat(D,'20:30','这几年我一直想，奶奶当年先看见的，和我们第二天费劲给她演的，也许不是一回事。');
 repeat(F,'20:56','外甥女画了个小框框。说先别把灯抹掉，框里靠下还有两只在玩。');
 repeat(A,'21:05','能把停下这一段留给我吗？奶奶喜欢看桥，刚好那会儿没东西拦她。');
 add('vcrWatch-5','flyRepeat','后来小船长找过一盏会跑的灯');

 const still=entry('flyStill','pic','后面那些小点，随便往哪儿走',F,'2021-10-14 18:30','等车停下来，画面右下角还有个更小的在转。我把这张洗出来，拿尺子沿着水边画了条虚线。那一串点跑过头了，跨过线，又飞起来。','萤火虫 飞行 水边 虚线 末班车',[['flyRepeat-5','原片停下来的时候'],['flyFirst-5','她说两头亮']]);
 still(A,'18:56','我奶奶眼尖，一下就找到桥墩底下戴帽子的。你得把这个人也洗出来，她要看。');
 still(F,'19:04','没戴帽子，脑袋圆的。应该是大人蹲着。');
 still(M,'19:12','是我在修车闸！我特意挑了个你们看不见的地方。');
 still(D,'19:25','原来是你。留意到那两个小点了吗，你一站起来它们就落在帽子上了。');
 still(M,'19:33','那是出汗！我那天没帽子戴。再看看，我蹲的地方是在桥哪边？');
 still(B,'20:10','你们看仔细，水里还有一个，那个帽子跟你一块儿站起来了。');
 still(A,'20:32','我给她看过全张了。她说就要这张。其实她找的人是旁边给你扇扇子的我。');
 still(F,'20:41','好。下边留一截白，你到时可以签上名字。');

 const invite=entry('flyInvite','radio','等三辆车停了，把灯都交给荷塘',A,'2022-08-13 20:34','十二年前我奶奶说在西塘看见一串萤火虫。隔天大家骑着车，袖口夹了亮片，给她补了一场。想托电台给这场表演录个像。从前的八格谱还在，胶片散开了。谁肯来拼一下？','荷塘 萤火虫 夜骑 自行车铃 夏夜 西塘',[['flyFirst','最早那晚停电了'],['flyStill-7','最后洗出来的照片'],['rskRink-6','轮子旁边的那只也留着']]);
 invite(G,'20:38','我来。刚好有条花边布，能做放谱的袋子。我每年夏天都想把它裁了。');
 invite(D,'20:47','记得第一张。绿筐打头，沿着堤岸慢慢往前，红筐跟在后头按了一下。');
 invite(B,'20:51','红筐打的头。绿筐连脚撑都没起来。');
 invite(C,'20:55','别听他俩的，看白板。白板上蓝筐占了最上头那一行。');
 invite(D,'21:07','蓝筐那行用墨水描的，挪不动，余下两条是谁放上去的？');
 invite(B,'21:13','我俩一人推一片。先把叠在一起的错开，一格里只有一辆过才算。');
 invite(A,'21:55','她要听最后一遍。我把自行车都推进了棚里，这下只剩池塘里会动的那一点。');
 invite(G,'22:08','好。就留这一点，我叫她先别走。');
 add('rskRink-6','flyInvite','电波糖想留住的另一只小飞虫');

 const pond=entry('flyPond','radio','萤火虫小夜曲 · 西塘八格车铃谱',D,'2022-08-14 20:00','坐在车窗这边的，先挑一张谱。蓝条印在板上，不能动。推一推下面两张透片，让一竖排正好亮一个点。三种车铃就都能轮着唱了。','荷塘 萤火虫 萤火虫小夜曲 莹火虫 西塘八格 车铃谱 夜骑 自行车灯 对齐灯光',[['flyInvite','奶奶坐在车窗哪一面'],['flySlide-6','夜校的三张透明片'],['flyCuff-5','谁给铃铛缝的小袖子']]);
 pond(B,'20:08','我试头一段。蓝筐在桥上等着的时候，我往左退一格，一下就顺了。');
 pond(A,'20:21','奶奶说比上回清楚。特意叫我看清，最后有个戴帽子的在镜头底下晃，戴的是她给我扎的第一顶。');
 pond(M,'20:43','我作证，那帽子在她头上。终于还了我一个清白。');
 pond(F,'20:55','桥底下那两点光还在。小朋友说她们一直都在，爱往哪儿飞往哪儿飞。');
 pond(C,'21:15','有一件事没弄明白。盒盖上那两个洞是谁戳的？');
 pond(B,'21:33','我弟回来了。他举起两根手指头，怎么都不肯说。');
 pond(K,'2022-08-15 08:32','才想起来，是我自己剪的。那时绑发带，我得从底下拽住线头才好打结。');
 pond(G,'08:37','好了，下次播之前我就在门上钉两个小洞，等你来给我们扎个蝴蝶结。');
 ['flyGreen','flyBug','flyRepeat','flyFirst','flyInvite','flyStill','flyCuff','flySlide'].forEach((id,i)=>add(id,'flyPond',['把三行车铃推到一起','听盒子里三只小虫','试一试灯亮的顺序','第二天他们给她演了什么','接好西塘的车铃谱','和他们一起骑过塘边','这一小段跟着铃响','再拿三张胶片试试'][i]));


 const later=entry('flyLater','press','在茶亭还一只白底青花碗',W,'2023-07-10 10:50','西塘义卖在周日重开。去年电台演过一场旧时车铃，听完才记起，我从亭子里拿走一只大碗。前天洗了洗，发现碗底写着一个车牌。原来十三年前，这一碗还坐了趟车。','西塘 茶亭 莲子 汤碗 还碗',[['flyPail-8','当年最后送走的是谁'],['flyPond','再去塘边做客']]);
 later(A,'11:08','奶奶让我说，是她送给你的。柜子里还有一摞，今年又能带出来了。');
 later(B,'11:22','她换过来放小虾的那只还有没有？蓝花碗上有个大缺口，我记得当年我舅还上门赔过。');
 later(W,'11:45','那是另外一只。送到我这里这一只图案是两条鱼，有个小点在鱼眼上。');
 later(D,'12:16','你用筷子敲敲看。早先我们试过七只碗，只有一只会像车把上的铃一样叮叮响。');
 later(A,'13:58','试完别往上面写字。上回那些点擦到秋天，洗碗水还是蓝的。');
 later(M,'14:20','谁要敲，来铺子里借我的小木槌。用布包上头，敲碗边的声音能传很远。');
 later(G,'15:56','七只碗，加上我家这一个，正好又是一版。下个星期我们搬个小桌过去。');
 later(C,'16:12','今年不用摸黑了。三件背心晾在茶亭两头，剩的那件谁要来穿？');
 add('flyPond','flyLater','记错十三年的那只碗');
 const ink='#151934',navy='#253363',blue='#39719b',water='#275278',lilac='#9290d8',night='#413977',pink='#fd95ae',wine='#a64b79',amber='#ef9157',gold='#ffd36e',pearl='#fffae3',mint='#93f5bb',jade='#3bb186',pine='#23685e',ice='#9fdfff',fog='#d3c4ff';
 const colors=[ice,mint,pink],dark=[blue,pine,wine];
 const rect=(g,x,y,w,h,c)=>{g.box(x,y,w,h,ink);g.box(x+1,y+1,w-2,h-2,c)};
 function bud(g,x,y,k=0){
  g.dot(x,y,12,4,pine);g.dot(x,y-1,11,3,jade);
  g.poly(pine,[x,y-1,x+4,y+3,x+7,y+2]);
  for(let i=-2;i<=2;i++){
   const u=x+3*i,v=y-6+Math.abs(i);
   g.dot(u,v,3,4,k?lilac:wine);g.dot(u,v-1,2,3,k?fog:pink);g.box(u-1,v-4,2,1,pearl)
  }
  g.dot(x,y-3,3,1,gold)
 }
 function frog(g,x,y){
  g.dot(x,y,9,5,pine);g.dot(x,y-1,8,5,jade);
  for(const i of [-1,1]){g.dot(x+i*5,y-5,3,3,jade);g.dot(x+i*5,y-6,2,2,pearl);g.dot(x+i*5,y-6,1,1,ink);g.box(x+5*i-2,y,3,1,pink);g.box(x+6*i-1,y+4,4,1,mint)}
  g.box(x-2,y+1,5,1,ink);g.box(x-3,y,1,1,ink);g.box(x+3,y,1,1,ink)
 }
 function moth(g,x,y,c=gold){
  g.glow(x,y,12,c+'9a');g.box(x-3,y-4,7,7,ink);
  g.dot(x-4,y-3,3,2,ice);g.dot(x+4,y-3,3,2,fog);
  g.dot(x,y+2,3,3,c);g.box(x-2,y+1,3,2,pearl);g.star(x+5,y+4,c,1)
 }
 function prawn(g,x=15,y=16){
  for(let i=0;i<7;i++){let u=x+Math.cos(.65*i)*7,v=y-Math.sin(.65*i)*7;g.dot(u,v,4,4,wine);g.dot(u,v-1,3,3,amber);g.box(u-2,v-3,3,1,pink)}
  g.dot(x+6,y,5,5,amber);g.dot(x+7,y,2,2,pearl);g.pt(x+7,y,ink);
  g.wire(x+5,y+3,x+14,y-3,10,gold);g.poly(pink,[x-5,y+4,x-9,y+10,x+1,y+9])
 }
 const portraits=[
  g=>{g.line(16,21,19,31,mint,3);g.dot(15,15,13,10,pine);g.dot(15,13,12,9,jade);for(let i=0;i<7;i++)g.dot(15+8*Math.sin(i*.9),13+5*Math.cos(i*.9),2,2,i%4===0?ink:gold);g.dot(15,13,2,2,pearl)},
  g=>{g.dot(16,19,15,6,pine);g.dot(15,18,14,5,jade);g.dot(13,16,7,4,mint);g.dot(17,13,5,4,blue);g.dot(17,12,4,4,ice);g.star(16,11,pearl);g.line(13,21,20,28,pink)},
  g=>{g.box(0,0,32,32,ink);bud(g,15,23);moth(g,18,8);g.box(10,29,14,1,ice)},
  g=>{g.box(0,0,32,32,blue);prawn(g);g.star(6,5,pearl);g.box(0,28,14,1,ice)},
  g=>{g.line(14,15,25,26,ink,5);g.line(14,14,25,25,gold,3);g.line(20,23,17,26,amber,3);g.dot(11,10,9,8,ink);g.dot(11,10,8,7,gold);g.dot(11,10,4,4,navy);g.star(7,6,pearl)},
  g=>{g.box(0,0,32,32,lilac);g.dot(24,8,5,5,gold);g.box(0,21,32,11,blue);g.dot(12,22,23,11,night);g.dot(12,22,15,7,ice);g.box(0,23,32,9,water);g.box(9,26,13,1,gold);g.box(0,12,19,1,pearl)},
  g=>{rect(g,3,4,16,24,wine);for(let y=8;y<24;y+=3)g.box(5,y,13,1,pink);g.wire(7,12,29,9,12,pearl);g.box(23,9,5,18,amber);g.dot(25,9,2,3,gold);g.star(20,17,ice)},
  g=>{g.poly(ink,[4,3,11,3,16,9,21,3,28,3,30,30,2,30]);g.box(5,10,22,18,pine);for(let i of [0,6]){g.box(5,14+i,22,3,mint);g.box(6,14+i,20,1,pearl)}g.star(19,9,gold)},
  g=>{g.box(0,0,32,32,navy);rect(g,2,16,28,15,jade);g.box(4,19,24,5,mint);g.box(5,20,20,1,pearl);moth(g,18,11);g.star(5,4,ice)},
  g=>{rect(g,1,4,30,23,pine);rect(g,4,19,15,7,amber);g.dot(21,13,7,7,gold);g.box(17,19,8,3,jade);g.star(19,11,pearl);g.box(6,9,4,2,mint)},
  g=>{g.box(0,0,32,32,pearl);for(let i=0;i<3;i++){g.box(2,10+6*i,28,1,navy);rect(g,5+8*i,8+6*i,6,6,colors[i]);g.box(10+8*i,3+6*i,1,6,ink)}},
  g=>{g.box(0,0,32,32,ink);frog(g,14,24);g.line(18,25,24,16,jade,2);g.dot(22,10,7,7,gold);g.dot(20,8,6,6,ink);g.star(6,7,pearl);g.box(2,30,27,1,blue)}
 ];
 [A,B,C,D].forEach((a,i)=>Q.people[a].avatars.forEach((x,j)=>Q.portrait(x.slice(5),portraits[i*3+j])));
 const tracks=[
  {name:'茶亭',notes:'12323113',shift:[1,0],origin:'clkBench-1',who:M,msg:'黑板上的小圈圈，今天一个也没掉到地上。修车的人都把脑袋伸进来了。',gift:'荷叶帽'},
  {name:'窄桥',notes:'11231233',shift:[-2,1],origin:'hctEar-3',who:K,msg:'盒子里的三枚反光扣我一人别了一颗。你骑慢些，我得跟上去看一看会不会朝我眨眼。',gift:'小红虾'},
  {name:'水边',notes:'31132321',shift:[3,-3],origin:'vcrWatch-5',who:F,msg:'外甥女给数完了。画面里停下三辆车，水边还剩两只。要是它们飞走也在谱上留一格吗？',gift:'小青蛙'}
 ];
 const Wd=296,Ht=91;
 function rider(g,x,y,i,pose){
  let col=colors[i],c=dark[i];
  for(let u of [x-8,x+8]){
   g.dot(u,y,6,6,ink);g.dot(u,y,5,5,fog);g.dot(u,y,4,4,night);
   const dx=Math.round(Math.cos(pose)*4),dy=Math.round(Math.sin(pose)*4);
   g.line(u-dx,y-dy,u+dx,y+dy,lilac);g.line(u-dy,y+dx,u+dy,y-dx,lilac);g.pt(u,y,pearl)
  }
  g.line(x-8,y,x,y-8,col);g.line(x-8,y,x,y+1,col);g.line(x-3,y-8,x+5,y-8,col);g.line(x,y,x+6,y-8,col);
  g.line(x+8,y,x+5,y-12,col);g.box(x+5,y-13,5,2,pearl);g.box(x-8,y-10,7,2,ink);
  g.box(x+9,y-11,7,5,c);g.box(x+9,y-11,7,1,gold);
  g.line(x-4,y-11,x+1,y-6,ink,3);g.line(x+1,y-6,x+Math.sin(pose)*2,y,ink,2);g.line(x-4,y-17,x-6,y-11,c,6);
  g.line(x-3,y-16,x+4,y-13,col,2);g.box(x-5,y-19,6,5,col);g.dot(x,y-22,4,4,ink);g.box(x-1,y-23,6,5,amber);g.box(x,y-22,5,3,pearl);g.pt(x+3,y-22,ink);
  g.box(x-5,y-26,8,3,col);g.box(x-6,y-24,13,1,col)
 }
 function scenery(g,i){
  const {grad,dot,box,glow,line,wire,pt,star,poly}=g;
  grad(0,58,navy,night,[wine,blue,'#7768ac'][i],i===1?mint:pink);
  for(let j=0;j<43;j++)pt((j*71)%Wd,(13*j+j*j)%30,pearl);
  glow(222,19,19,'#ffffbd88');dot(222,19,8,8,pearl);dot(219,17,7,7,night);
  for(let j=0;j<38;j++){
   let x=j*8,h=7+(j*14%11);
   box(x,47-h,9,h,j%3?blue:night);
   for(let q=1;q<h-3;q+=4)box(x+2,47-h+q,j%4+1,2,(q+j)%3?navy:gold)
  }
  for(let j=0;j<54;j++){let x=5*j+41;dot(x,44,6,4+(j*j%7),navy)}
  wire(0,-2,99,5,10,ink);wire(99,9,297,-1,17,ink);wire(99,6,297,-5,15,ink);
  box(98,0,2,49,ink);box(95,5,9,2,ink);
  for(let x=0;x<Wd;x+=18){box(x,43,2,11,ink);box(x,43,2,1,pink)}
  box(0,46,Wd,1,ink);box(0,53,Wd,8,ink);box(0,53,Wd,2,lilac);
  if(i===1)for(let x=29;x<Wd;x+=57){dot(x,67,24,11,lilac);dot(x,68,22,11,navy)}
  grad(61,30,water,navy,ink);
  for(let j=0;j<100;j++){
   let x=(j*51)%295,y=62+j*j%27;
   box(x,y,j%10+1,1,(x>205&&x<236)?gold:j%3===2?blue:lilac)
  }
  for(const x of [7,39]){
   box(x,26,3,28,ink);box(x+1,26,1,28,amber);
   box(x+4,25,2,6,ink);dot(x+5,33,4,5,wine);dot(x+5,32,3,4,amber);box(x+4,29,2,7,gold);glow(x+4,32,9,'#febd6f91')
  }
  poly(ink,[0,25,13,13,39,13,51,25]);box(0,23,52,3,ink);line(0,22,51,22,pink);box(13,12,26,2,amber);
  for(let x=9;x<38;x+=6)box(x,45,4,6,pine);box(5,44,35,2,gold);
  for(let j=0;j<19;j++){
   let x=(j*39+3)%296,y=66+j*17%25;
   dot(x,y,10,3,pine);dot(x,y-1,9,2,j%2?jade:water);box(x-6,y-2,4,1,mint)
  }
  for(const x of [8,58,195,283])bud(g,x,84-x%13,i===2);
  for(let j=0;j<15;j++){
   let x=(j*157+7)%296,y=14+(j*22+4)%40;
   glow(x,y,4,'#dfff747e');if(j%4)pt(x,y,gold);else star(x,y,mint,1)
  }
 }
 function frame(g,i,j=-1,bits=[],prize=false,bg=null){
  if(bg)g.ctx.drawImage(bg,0,0);else scenery(g,i);
  for(let n=0;n<3;n++){
   let x=66+n*70+(j<0?5:j*5);
   rider(g,x,50,n,j<0?0:j*1.2+n);
   if(bits.includes(n)){
    g.glow(x+14,34,15,colors[n]+'ae');g.star(x+14,34,pearl,3);g.box(x+12,39,6,1,colors[n])
   }
  }
  if(prize){
   if(i===0){g.dot(125,76,18,5,pine);g.dot(125,73,15,5,jade);g.dot(125,69,7,5,mint);g.box(126,66,4,2,pearl)}
   if(i===1)prawn(g,140,75);
   if(i===2)frog(g,144,74);
   let t=Math.max(0,j);
   moth(g,86+5*t,72-Math.sin(t)*6,gold);moth(g,178+3*t,58-Math.cos(t)*4,mint)
  }
 }


 const has=(s,i)=>s?.won?.[i]===true;
 const complete=s=>[0,1,2].every(i=>has(s,i));
 tracks.forEach((t,i)=>Q.echoPlace(t.who,x=>has(x.fly,i),t.origin,'西塘慢车 · '+t.gift,null,t.msg));
 const pondLetter='我问过她了。那天她看见的，其实就是我们三个来车站接她。她说萤火虫，是怕我们刚走近，车上那些人就把眼睛闭上睡了。后来真有两只跟过来，她倒舍不得大声喊。';
 Q.echoPlace(A,x=>complete(x.fly),'rskRink-6','荷塘熄灯以后',null,pondLetter);
 function read(){
  const d=S.tasks.fly||{},won=tracks.map((_,i)=>has(d,i)),loc=tracks.map((t,i)=>t.shift.map((x,j)=>{
   const v=d.loc?.[i]?.[j];return Number.isInteger(v)&&v>=0&&v<=7?v:(x+8)%8
  }));
  const i=Number.isInteger(d.i)&&d.i>=0&&d.i<=(complete(d)?3:2)?d.i:0;
  const tune=x=>Array.from({length:8},(_,k)=>[0,1,2].includes(x?.[k])?x[k]:+tracks[0].notes[k]-1);
  return {i,loc,won,tune:tune(d.tune),kept:d.kept?.length===8?tune(d.kept):null}
 }
 function chart(d){
  const i=d.i;
  return Array.from({length:8},(_,k)=>i===3?[d.tune[k]]:[0,1,2].filter(n=>tracks[i].notes[(k-(n?d.loc[i][n-1]:0)+8)%8]==n+1))
 }
 const imgs=(i,title,special=false)=>`<canvas data-fly-card="${i}" data-fly-last="${special?'y':'n'}" width="${Wd}" height="${Ht}" role="img" aria-label="${title}"></canvas>`;
 Q.covers.flyCuff=()=>Q.coverCanvas('data-fly-cuff',Wd,Ht);
 Q.covers.flyStill=()=>Q.coverCanvas('data-fly-card="2" data-fly-last="y"',Wd,Ht);
 function cuffArt(g){
  g.grad(0,Ht,navy,night,wine);
  for(let i=0;i<3;i++){
   let x=17+90*i;
   rect(g,x,9,80,73,night);rect(g,x+4,13,72,65,dark[i]);g.box(x+4,40,72,16,colors[i]);
   g.box(x+4,44,72,2,pearl);
   for(let j=0;j<9;j++){g.box(x+6+j*8,27,4,1,colors[i]);g.box(x+6+j*8,68,4,1,pearl)}
   g.glow(x+39,43,24,colors[i]+'7f');g.star(x+29,36,pearl,5);
   if(i===0)bud(g,x+40,52);else if(i===1)prawn(g,x+41,44);else frog(g,x+42,46);
  }
 }
 const names=['蓝','绿','红'];
 const bt=(key,label,val='',on=false,info='')=>b('fly'+key,label,val,'fly-key'+(on?' active':''),info);
 function report(bits){
  const a=[],b=[];
  bits.forEach((c,i)=>{if(c.length>1)a.push(i+1);if(!c.length)b.push(i+1)});
  return !a.length?'八拍都接上了！按「合奏」把它们送到桥对面。':'挤在一起　'+a.join('、')+'　　　 空着　'+b.join('、')
 }
 function ticket(i,from){
  const t=tracks[i];
  return `<aside class="fly-card"${from?' data-echo-target':''}>${imgs(i,'车铃票背面 · '+t.gift,true)}
   <div>${from?Q.replyMark(t.origin):''}<b>${t.who}　·　${t.gift}</b><p>${t.msg}</p>${from?a('flyPond','回去再骑一圈'):a(t.origin,'去看那一楼')}</div></aside>`
 }
 function view(d){
  if(S.guest)return `<div class="fly-card">${imgs(0,'夜骑过茶亭')}<div>西塘慢车　·　电台节目照<br>${a('flyInvite','谁想听车铃？')}</div></div>`;
  const bits=chart(d),i=d.i,free=i===3,all=complete(d);
  const col=(k,n)=>{
   let on=bits[k].includes(n),label='第'+(k+1)+'拍，'+names[n]+'筐';
   if(free)return bt('Dot',on?'●':'·',8*n+k,on,'data-fly-col="'+k+'" aria-label="'+label+'" aria-pressed="'+on+'"');
   return `<span data-fly-col="${k}" class="${on?'fly-point':''}" aria-label="${label+(on?'亮':'空')}">${on?'●':'·'}</span>`
  };
  return `<section class="fly-box" aria-label="西塘八拍灯谱"><header><b>西塘慢车　FM</b><div>${tracks.map((t,j)=>bt('Pick',(d.won[j]?'✓ ':'')+t.name,j,j===i)).join('')}${all?bt('Pick','自己排',3,free):''}</div></header>
  <canvas width="${Wd}" height="${Ht}" role="img" data-fly-field aria-label="荷塘上三辆车，左蓝、中绿、右红。"></canvas>
  <div class="fly-tell">${free?'点点格子，给每一拍挑一只车铃。可以反复试听。':'左右移绿条和红条。一列亮一个点，铃声就能传到对岸。'}</div>
  <div class="fly-sheet">
   <div class="fly-row fly-head"><span>拍</span>${bits.map((v,k)=>`<span data-fly-col="${k}" class="${v.length>1?'fly-clash':!v.length?'fly-hole':'fly-right'}" aria-label="第${k+1}拍${v.length>1?'重叠':!v.length?'空着':'刚好'}">${k+1}</span>`).join('')}<span>移</span></div>
   ${names.map((x,n)=>`<div class="fly-row fly-color-${n}">${n&&!free?bt('Left','◀',n,false,'aria-label="'+x+'筐左移一格"'):'<span>'+x+'</span>'}
   ${bits.map((_,k)=>col(k,n)).join('')}${n&&!free?bt('Right','▶',n,false,'aria-label="'+x+'筐右移一格"'):'<span>'+(free?'铃':'定')+'</span>'}</div>`).join('')}
  </div>
  <div class="fly-result" role="status">${free?d.tune.map(n=>names[n]).join(' · '):report(bits)}</div>
  <div class="fly-tools">${bt('Go',free?'试听':'合奏','',true)}${bt('Step','逐拍看') }${free?bt('Keep','装进小盒')+(d.kept?bt('Open','取出老谱'):''):bt('Hint','推我一下')+bt('Reset','重排')}</div>
  ${free?'<small>小盒可以留一张谱。装新谱会换掉上一张，只在这台电脑里。</small>':has(d,i)?ticket(i,false):''}
  ${all?'<div class="fly-next">三辆车到站了。'+a('rskRink-6','莲子芯的来信 · 冰场旧帖')+'　'+(free?'':bt('Pick','我也要排一首',3))+'</div>':''}
  </section>`
 }
 function block(r){
  if(r.id==='flyPond')return view(read());
  if(r.id==='flyCuff')return `<figure class="fly-old"><canvas width="${Wd}" height="${Ht}" role="img" data-fly-cuff aria-label="三种能从袖口解下来的反光带"></canvas><figcaption>认一认，荷花、小虾和青蛙</figcaption></figure>`;
  if(r.id==='flyStill'||r.id==='flyRepeat')return `<figure class="fly-old">${imgs(2,'水边的小点正在飞',true)}<figcaption>西塘　·　车停下以后</figcaption></figure>`;
  if(r.id==='flyFirst')return `<figure class="fly-old">${imgs(0,'停电的荷塘')}<figcaption>茶亭靠桥一头　·　第二天</figcaption></figure>`;
  if(S.guest||!S.tasks.fly)return '';
  if(r.id==='rskRink-6'&&complete(S.tasks.fly))return `<aside class="fly-card" data-echo-target>${imgs(2,'两盏离开水面的灯',true)}
   <div>${Q.replyMark(r.id)}<b>莲子芯　·　捧碗的人</b><p>${pondLetter}</p>${a('flyPond','排一首给她听')}　${a('flyLater','白底青花碗')}</div></aside>`;
  const i=tracks.findIndex(t=>r.id===t.origin);
  return i>=0&&has(S.tasks.fly,i)?ticket(i,true):''
 }
 let live=null;
 function stop(){
  if(!live)return;
  const {root,timer}=live;live=null;
  clearTimeout(timer);Q.audio?.stopCycle?.();
  if(!root.isConnected)return;
  root.querySelectorAll('.fly-now').forEach(x=>x.classList.remove('fly-now'));
  root.querySelector('[data-act=flyGo]').textContent=read().i===3?'试听':'合奏';
  if(root.querySelector('canvas'))paint(root,read())
 }
 function paint(root,d){
  const c=root.querySelector('[data-fly-field]'),i=d.i%3;
  frame(art(c,Wd,Ht),i,-1,[],d.i===3||d.won[i])
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('[data-fly-card]'))frame(art(c,Wd,Ht),+c.dataset.flyCard,-1,[],c.dataset.flyLast==='y');
  for(const c of el.querySelectorAll('[data-fly-cuff]'))cuffArt(art(c,Wd,Ht));
  const root=el.querySelector('.fly-box');
  if(root)paint(root,read())
 }
 // 只在开演或逐拍查看时校准阅读位置，不让每一拍继续拉动页面。
 function showStage(root){
  const first=root.querySelector('[data-fly-field]').getBoundingClientRect();
  const last=root.querySelector('.fly-tools').getBoundingClientRect();
  const win=paper.getBoundingClientRect(),room=paper.clientHeight;
  if(last.bottom-first.top>room)return;
  const gap=Math.min(12,Math.floor((room-last.bottom+first.top)/2));
  const shift=Math.min(0,first.top-win.top-gap)||Math.max(0,last.bottom-win.top-room+gap);
  if(shift)paper.scrollTop+=Math.sign(shift)*Math.ceil(Math.abs(shift))
 }
 function run(root,d,step){
  const one=step||S.quiet||reduce;
  if(live&&live.root===root&&!step&&!live.one){stop();root.querySelector('.fly-result').textContent='车停了。再合奏一回，从第一拍开始。';return}
  if(!live||live.root!==root||live.one!==one){
   stop();
   const image=art(null,Wd,Ht);
   scenery(image,d.i%3);
   live={root,one,index:0,bg:image.c,g:art(root.querySelector('[data-fly-field]'),Wd,Ht),timer:0}
  }
  const job=live,play=root.querySelector('[data-act=flyGo]'),line=root.querySelector('.fly-result'),bits=chart(d);
  play.textContent=one?(d.i===3?'再听一拍':'再走一拍'):'停一下';
  const end=()=>{
   stop();
   line.textContent=d.i===3?'亮完一轮。喜欢就装进小盒吧。':'一圈到了。'+tracks[d.i].who+'在车票背后留了话。'
  };
  const tick=()=>{
   if(live!==job)return;
   if(document.hidden||S.hidden||dlg.open||!root.isConnected||here().id!=='flyPond'){stop();return}
   if(job.index>=8)return end();
   const k=job.index++,arr=bits[k];
   root.querySelectorAll('[data-fly-col]').forEach(x=>x.classList.toggle('fly-now',+x.dataset.flyCol===k));
   frame(job.g,d.i%3,k,arr,has(d,d.i)||d.i===3,job.bg);
   line.textContent='第 '+(k+1)+' 拍　'+(arr.length===1?names[arr[0]]+'筐响了':arr.length?arr.map(n=>names[n]).join('、')+'筐撞在一起':'这一拍空着');
   if(arr.length===1)Q.audio?.cycle(arr[0]+1);else Q.audio?.stopCycle();
   if(!one)job.timer=setTimeout(tick,455);
   else if(k===7){
    line.textContent+='　·　到岸';job.index=0;play.textContent=d.i===3?'试听':'合奏'
   }
  };
  tick();
  showStage(root)
 }
 function action(key,v,btn){
  if(!key.startsWith('fly')||S.guest||here().id!=='flyPond')return false;
  let root=btn.closest('.fly-box');if(!root)return false;
  const d=read(),i=d.i,n=+v,loc=d.loc[i],bits=chart(d),status=root.querySelector('.fly-result');
  const say=t=>{status.textContent=t;return true};
  if(key==='flyStep'){run(root,d,true);return true}
  if(key==='flyGo'&&(i===3||d.won[i]&&bits.every(c=>c.length===1))){run(root,d,false);return true}
  stop();
  let msg='';
  if(key==='flyPick'&&Number.isInteger(n)&&n>=0&&n<=(complete(d)?3:2))d.i=n;
  else if(key==='flyGo'){
   if(bits.some(c=>c.length!==1))return say('请先把挤在一起的点推开。'+report(bits));
   d.won[i]=true
  }else if(i===3){
   if(key==='flyDot'&&Number.isInteger(n)&&n>=0&&n<24)d.tune[n%8]=Math.floor(n/8);
   else if(key==='flyKeep'){d.kept=[...d.tune];msg='装好了。下回找「自己排」，打开就能听。'}
   else if(key==='flyOpen'&&d.kept){d.tune=[...d.kept];msg='把盒子里那张谱拿出来了。'}
   else return false
  }else if(key==='flyReset')d.loc[i]=tracks[i].shift.map(x=>(x+8)%8);
  else if(key==='flyHint'){
   const j=loc.findIndex(x=>x!==0);
   if(j<0)return say('八个点都在自己那一拍了。按「合奏」吧。');
   const left=loc[j]<=4;
   msg='帮你把'+names[j+1]+'筐往'+(left?'左':'右')+'推一格。';
   loc[j]=(loc[j]+(left?7:1))%8;
   if(!loc.some(Boolean))msg='现在一列一盏。按「合奏」！'
  }else if((key==='flyLeft'||key==='flyRight')&&(n===1||n===2))loc[n-1]=(loc[n-1]+(key==='flyLeft'?7:1))%8;
  else return false;
  const top=root.querySelector('.fly-sheet').getBoundingClientRect().top;
  S.tasks.fly=d;refresh();root=paper.querySelector('.fly-box');
  paper.scrollTop+=root.querySelector('.fly-sheet').getBoundingClientRect().top-top;
  root.querySelector('[data-act="'+key+'"][data-val="'+v+'"]')?.focus({preventScroll:true});
  if(msg)root.querySelector('.fly-result').textContent=msg;
  if(key==='flyGo')run(root,d,false);
  return true
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 window.addEventListener('pagehide',stop);
 Q.modules.push({block,hydrate,action,leave:stop})
})();
