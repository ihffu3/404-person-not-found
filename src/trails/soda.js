// 一块会过街的弹球板。先在平房前摆，收了东棚再借到街西去。
(()=>{
 'use strict';
 const A='折口吸管',B='弯钉子',C='薄荷籽',D='三角凳',E='小光圈',F='木刨花',
  G='早半刻',H='梧桐哨',I='八号橘子',J='卷边地图',K='小半卷',L='向晚',M='纸飞机',N='打孔纸';
 function open(id,site,who,time,title,line,tags,board,links=[],detail=''){
  Q.page(id,site,title,who,time,line,{tags,links,detail,...(site==='home'?{skin:board}:{board})});
  const day=time.slice(0,11);
  return (author,at,txt,refs=[])=>Q.reply(id,author||who,at.length===5?day+at:at,txt,{links:refs})
 }
 const link=(from,to,title)=>(Q.more[from]??=[]).push([to,title]);
 link('brfCall-1','sodFoot','你那条凳腿还缺盖吗？东街的弹球板也少一个');
 link('shtFilm-4','sodBottle','拿汽水的那只手，能不能给我留个空瓶？');
 link('sodEast-6','sodDry','第二天，东柜门口的瓶子拍进了镜头');
 link('room','sodBoard','街口的汽水盖弹球 · 压一压发条');
 Q.people[A]={id:'sodStraw',ico:'fish',sig:'玻璃瓶上起一层雾，手指头就有地方写字啦。',online:'东边的棚布收进来，搬完最后一箱',
  hobby:'帮姨妈守汽水柜，把吸管叠成花，捡掉在冰水里的瓶标',friends:[B,C,G,I],
  avatars:['2007 吸管折的小风车','2010 三颗果子挤一张标','2016 汽水瓶里一盏小灯']};
 Q.people[B]={id:'sodNail',ico:'pc',sig:'先听一下弹簧往哪边响。',online:'往西推完那辆板车再上网',
  hobby:'给工具箱里的零件编座号，修街坊的玩具和老闹钟',friends:[A,C,F,H],
  avatars:['2007 榔头下面的问号','2009 小铁球住进弹簧','2013 盖子上的两粒葡萄']};
 Q.people[C]={id:'sodSeed',ico:'star',sig:'看完正面，请给我翻一下。',online:'晒完院子里的小纸片，洗手回来',
  hobby:'收街口的小广告和饮料纸，录摊主翻牌子的声音',friends:[A,B,E,K],
  avatars:['2007 桌角一盆薄荷苗','2009 夹子晾着玻璃纸','2016 正反两面的小木牌']};
 Q.doorbell.sodStraw=['喝完瓶子给我，吸管也给我。你朝这头吹一口看看。','风车怎么只转了半圈？',
  '一片翅膀上还挂着一滴水。我把它弹下来就好。下回你赶在开门时来，能看见一排一起转。','sodEast','朝东那排瓶子'];
 Q.doorbell.sodNail=['鞋底碰到个圆东西没有？等着它回来装抽屉呢。','这粒小圆珠，装在哪儿？',
  '装在拉手正中。有个人每天开抽屉都先把它拨上一圈，转到眼睛朝上才肯抄作业。','sodRail','另一粒滚进轨道的珠子'];
 Q.doorbell.sodSeed=['刚揭下来一张小贴纸，拿走的时候别捏住两个角。','纸角卷了，放哪儿好？',
  '挂我窗帘上。等那点水汽干了，把今天的风也卷在里头。','sodDry','晾在门口的那一串'];
 Q.echoPlace(A,t=>t.sod?.done,'sodAsk','东柜挂出新瓶标，西棚穿好一枚扣');
 Q.echoPlace(B,t=>t.sod?.done,'brfCall-1','给凳脚留下一枚不用交回的盖');
 Q.echoPlace(C,t=>t.sod?.done,'shtFilm-4','小光圈的画面边上多了一只亮瓶');

 const straw=open('sodStraw','home',A,'2007-06-02 14:12','汽水开小口，想喝一瓶得绕个弯',
  '姨妈柜台上放了一把新吸管，脑袋能弯。我捏得太起劲，自己那根成了个四方框。喝到一半嘴里还是凉风，隔壁来借气筒的人看见了，问我用不用帮忙。',
  '折口吸管 东街 汽水柜 凉风 冰水','lemon');
 straw(B,'14:24','借气筒的去打车胎了，让我问你，要不要把我家的皮管也拿上。');
 straw('','14:30','拿上，正好给水槽换水。管子还你以前我拿热水冲三遍。');
 straw(C,'15:27','四方的给我留一根，插在花盆边上当个小篱笆。');
 straw('','15:39','你门口那个小茶缸装得下？我给你做扇能开的小门。');
 straw('','2009-07-12 12:07','试了风车。四片都往同一边倒着，隔着瓶子看，风往回刮。');
 straw(B,'2010-07-18 20:42','借门口那台小风扇吹一会儿。我的手捏着铁珠子，腾不出空。');
 straw('','2013-07-18 17:32','蓝的那排不要晒，去年收摊的时候吸管自己弯成一拱桥。');
 straw('','2016-05-10 22:10','姨妈叫我收一收柜台上的风车。全转起来，有位客人说等车挺好，她坐这儿就行。');

 const nail=open('sodNail','home',B,'2007-06-03 11:46','钉不直的，统统到我这儿排队',
  '一匣子弯钉子，倒在地上，挑两根打进废木板，一颗珠子能卡在当中。挪开一点距离，珠子往下走，挨着第一根绕个弯，走到第二根一甩头。我喊它过来，它不听。',
  '弯钉子 铁珠 弹簧 西街 玩具','pixel');
 nail(A,'12:02','你放平一点。它一直往下跑，底下那条缝可归老鼠。');
 nail('','12:08','拿瓶盖堵好了。刚撞上去那一下，隔壁炒菜的拿铲子敲了一下锅。');
 nail(C,'13:21','把锅也装到板上？我坐在窗边，把这一段从头录到尾。');
 nail('','13:57','板子拿不动了，改天去你家楼下。你那把小雨伞带下来，万一它又要跑。');
 nail('','2009-07-11 10:54','木板给人借到街西去了。我自己跟着跑过去，推车的问我上车不。');
 nail('','2010-07-18 19:27','家里又给了我三颗珠子。最亮的那一颗有个小眼，推着走，像冲我眨。');
 nail('','2013-07-19 10:40','穿在钉子上做了个拉手。一拉抽屉，里头有人跟我对眼。');
 nail('','2016-05-11 14:03','抽屉搬到门市部，平时放钥匙，今天装了一袋子别人不肯给我看的纸。');

 const seedling=open('sodSeed','home',C,'2007-06-04 16:11','空花盆插着一扇小门，苗呢',
  '隔壁送来一扇绿门，正好拦住一层黑土。我在土底下放了三粒薄荷籽。早上起来给它开一次门，晚上关一次，到今天第六天了，进进出出的只有小蚂蚁。',
  '薄荷籽 小茶缸 吸管门 桌角','lotus',[['sodStraw-4','门是朝东那家做的']]);
 seedling(A,'16:28','我给你把门底下削一小条。小东西个子矮，多半跨不过去。');
 seedling('','16:34','我把门挪到没有蚂蚁的那头了，等它看两天。');
 seedling(B,'18:19','刚才楼上掉下来一小团土。你不会又用铅笔刨出来看了吧。');
 seedling('','18:28','就一粒。刨出来发现发芽了，再摆回去我忘了哪头朝上。');
 seedling('','2009-07-11 17:56','今年把盆带到街西去，小纸片挂在叶子上晒。风吹起来自己翻面。');
 seedling('','2010-07-20 13:14','薄荷挪到脸盆里，茶缸装红笔。昨天开小门，笔往外滚了一排。');
 seedling('','2013-07-19 14:26','纸上的味道还在。刚有人说看我那张纸就知道我喝什么。');
 seedling('','2016-05-10 08:36','全剪了送隔壁。把窗打开，楼下有个小孩问谁在吃牙膏。');

 const east=open('sodEast','room',A,'2007-07-08 11:05','给门口那块木板留个底，东柜的三味齐',
  '糖水铺借地方，弹簧是对过修东西的朋友装的。碰响一枚橘子、一枚青梨、一枚葡萄，谁先把三种图案攒齐，明天门口给他挂一瓶。到落进底下的小盒为止，只看这一颗。',
  '东柜 三味齐 汽水瓶 玻璃柜 旧街 玩具规则','小店来稿',[['sodNail-2','从哪里找来第一只盖']],'棚里收的小纸片，圆珠笔写。橘子一片叶，梨有细脖子，葡萄一把伞。先到后到都算。同一朵花上停两次，后一次不再画圈。');
 east(B,'11:14','同一颗。前一颗留了个葡萄，后一颗再摘个梨，怎么算都接不上。');
 east('','11:28','我拿三张纸画了三个圈，中了就翻面。铁珠子进了盒，下一位自己翻回来。');
 east(C,'12:09','右下角有块地方总在响，盯了两盘，原来是桌脚下面有人踢鞋。');
 east('','12:20','我姨妈要人挪腿。你听见三下，就给她让出一条路。');
 east(M,'14:56','明天挂到几点钟？赶早去买冰袋，站那儿能不能看见？');
 east('','15:14','开柜头一件事就挂，收棚前取下来。你不用起那么早。');
 east(B,'16:33','橘子那张纸落地沾了糖，我拿起来，下面粘了半片旧报。');
 east(C,'17:11','别揭，纸背上还能写得分。今天小的那个要带回去给姐姐看。');

 const dry=open('sodDry','dv',C,'2007-07-09 17:18','一阵风给我放了六张画，只有最后一张没反',
  '东柜门口牵了根晾纸的小绳。橘子翻过去，一双眼睛。梨翻过去，半根辫子。镜头往架子里挪，玻璃瓶上糊了条白纸，两边都写了字，怎么拍都能认。',
  '晾纸 逆光社 玻璃瓶 空瓶 小名 纸条','街角一镜',[['sodEast-6','搭在门口的头一瓶']]);
 dry(E,'17:27','你站玻璃里面往外拍，反过来那几张就能看明白。');
 dry('','17:39','我进去试过，柜台太窄，转身扫翻一排空的。好在底下铺着旧棉絮。');
 dry(A,'17:52','我姨妈问谁把纸条糊到了两面，上头写的还是一模一样的字。');
 dry('','18:01','挂瓶那位自己糊的。说他爸从东边回来，他妈从西边回来，少一张谁都看不见。');
 dry(B,'18:17','抽水槽里的冰还剩多大一块？借我当一回放大镜，我看看那双眼睛。');
 dry(A,'18:22','刚倒了热水。现在你对准玻璃柜门哈口气，自己画一双吧。');
 dry(E,'19:40','最末一张的眼睛比开头的大，而且动了一下。');
 dry('','19:54','我让小的在柜台后头蹲了一会儿。只许露眼睛，结果上面还有一撮冲天的头发。');

 const west=open('sodWest','room',B,'2009-07-12 16:14','西棚借板的规矩，两枚相同的挨着响',
  '推车从东柜过来要五分钟，挪到西边凉快的地方还得两分钟。等的人嫌三样凑得慢，说数到二就好。我把两枚梨盖换到右上角，拿粉笔圈了。挨着敲响就拿走一盖，连出几对按最后那对算。穿线的小钳子在我这儿。',
  '西棚 连双 两连响 瓶盖弹球 旧玩具 推车 同图案','旧街借物',[['sodEast','东边的玩法留在原来那张纸上']]);
 west(H,'16:22','梨，橘子，梨。两个梨隔了半口气，这种你们给不给？');
 west('','16:43','中间有橘子，等下回。你要是再添一只梨，最后两只就算。');
 west(F,'17:02','我在底下那块木条开了个口，进去一颗，窝着不出来，晚上来找我。');
 west('','17:18','你上回从木头里掏出来的两颗还在家里转，给你添了一把盖。');
 west(C,'17:24','盖子一背面全白。拿支笔，我把今天几月几号写上，过了暑假就有人问。');
 west(A,'17:50','拿东柜那支粗头的。蓝笔放进水里见过一次世面，不大管用了。');
 west(B,'18:31','今天头一个连的是两只橘子。赢家站在棚底下等了半天，我问他等谁。');
 west('','18:50','等着有人递给他一根线！盖子到手，往书包上比了半天，光剩一个窟窿。');

 const rail=open('sodRail','dv',C,'2009-07-15 10:08','贴着桌沿拍弹簧，左边那半寸怎么跑掉了',
  '把机器塞到西棚的毛巾架底下。松手那一下看不见，只看见珠子顺着最上面一道槽往左跑，过了头一个钉子，被一只橘子顶回去了。把镜头再降一点，木板底下有只圆盖垫着。',
  '汽水盖 老玩具 斜板 发条 弹簧 钢珠 落珠','片子没拍全',[['sodWest-3','板子底下有个出口']]);
 rail(B,'10:24','西边地低。先把左边垫起来，铁珠朝右滑，老奔着右上角那两只梨去。');
 rail('','10:32','我拿一张对折的票塞到右边，打算让它听我这一回。');
 rail(B,'10:38','薄了，三张。把我搁柜台那包拿来，最上面两张要坐车的，别弄没了。');
 rail(K,'11:12','最上面那道槽里闪了一下。是球？');
 rail('','11:25','半次是球，半次是按弹簧的那只手，指甲上粘了什么亮片。');
 rail(A,'12:16','瓶子的封纸，开柜时忘了搓。你等我洗了碗再拍。');
 rail(K,'14:06','手借给我。我就在你们俩旁边专门拍晃的那一下。');
 rail(C,'14:42','等她过来。你去看看谁把我们垫的票抽走了，画面里凭空多了半个左边。');

 const tag=open('sodTag','press',L,'2010-07-17 08:10','半截旧街的孩子都挂起了小圆牌',
  '下午四点，穿背心的小伙子把一辆板车从凉饮柜推到对面。几个孩子从书包带上取下小圆牌，搁在棚下的木桌上排了两行。问他们为什么没换新的，一个说舍不得，一个说还没等到葡萄。',
  '夏令街访 书包扣 旧街弹球 玻璃柜 摊头奖品','夏日剪影',[['sodWest-8','小孔里穿了一段什么']]);
 tag(C,'08:32','我看见你了。你站在东柜里往外望，手上有张浸湿了的纸。');
 tag('','08:54','店里阿姨捞给我的。上面有个圆戳，戳外头的字叫我擦没了。');
 tag(B,'09:11','过来换一张？四点左右我往西走，路过给你捎。');
 tag('','09:19','我在西边路口等。你们要找的葡萄，是不是倒过来像一棵树？');
 tag(A,'10:26','是。梨是细脖子，葡萄三颗一串，橘子旁边有片尖叶子。');
 tag(H,'12:55','我那枚橘子夹在书里了，今年拿出来看，纸上留了一圈小牙。');
 tag(B,'14:15','有空来比一比。那是盖边原来的印子，穿线以前得给你合进圈里。');
 tag(L,'17:12','两行圆牌照到了。打印出来才发现，桌上的右边一行原来是影子。');

 const flip=open('sodFlip','room',C,'2010-07-19 13:44','纸牌正反各抄一面，钉子眼也抄了',
  '西头的棚子漏了，木牌拆回东头晾。一个角泡得发白，我把两面抄在一张纸上。隔着玻璃描字，翻过来时，上下两排小字蹭到了一起。幸好，钉子眼分别画在两头。',
  '旧街 木牌 两面 过街 小奖品 复写纸 资料室','杂件入格',[['sodRail-1','两边地面高低也差半寸'],['sodTag','小圆牌上了报']],
  '抄件一　朝阳。橘、梨、葡萄，各点一枚。来日，挂一瓶。钉眼在右，纸边留白两格。\n抄件二　背阴。一样的果子挨着响。今日，带一盖。钉眼在左，左沿有一片蓝墨。');
 flip(A,'14:22','我看着像是一个句子。你给我把早上那一面用红笔勾起来。');
 flip('','14:27','行。上头写了「来日」，总有人以为是今天快收摊的那个时候。');
 flip(B,'14:36','钉眼在右的那面，底下有一道横的痕。搬过街，绳子换了边。');
 flip(F,'15:03','我钉的。板车上的铁把太短，牌子老在木头上磨，后来给缠了块棉布。');
 flip(E,'16:19','正反两面能不能一次拍清楚？给我借个小镜子。');
 flip('','16:47','搁这儿晒呢。你从冰桶旁边绕，别踩到那张红的。');
 flip(A,'17:51','我去送镜子，两只都是单面。东头看见我，西头还是我。');
 flip(E,'19:16','拍完了。我把我的手裁掉，早上再看看能不能读出红笔那一截。');

 const cut=open('sodCut','dv',E,'2010-07-20 18:47','片尾有个穿花裙的姑娘，举着瓶子过街',
  '我照的是一面小镜子，里头那位举着一瓶，走过桌角时停下来，转了半圈。把这格放给人看，十个有八个说她在喝。下一格，瓶底透过去两根手指。',
  '汽水镜头 逆光社 街角短片 空瓶 玻璃 奖品 片尾','借光习作',[['sodFlip-7','送镜子来的人']]);
 cut(A,'18:53','我穿花围裙。不同意的人把我换成个穿花裤子的吧，我怕姨妈笑话我。');
 cut('','19:10','留着。花围裙绕到背后，我连那根带子打的是活结都看得见。');
 cut(B,'19:42','那两根手指我认得，递东西的时候，她嫌我指甲里面有油。');
 cut(C,'20:24','镜子给我往左移一点，我去认牌角有几个钉眼。');
 cut('','20:39','片子拍完了。往左移只有店里一把搪瓷勺，正好在画面外头。');
 cut(A,'20:50','瓶子那天刚洗好。我把它举起来，借着光找里头还有没有水。');
 cut(K,'21:13','机子架那么低，没看见店里的那张桌子。你要不要拿我的那截去拼？');
 cut('','21:35','留给我。让瓶子从你的桌角走到我的镜子里，手指头在底下接住。');

 const bottle=open('sodBottle','dv',C,'2013-07-19 15:50','隔了两年才来，画面里那瓶汽水有下半截吗',
  '小光圈提过，一只手伸进镜头拿汽水。我最近收几只瓶子拍透光字，口子窄，肚子大，底下有一圈小粒粒。你那里如果拍到了底，能不能把那一格借我瞧瞧？',
  '透光字 汽水瓶 拍瓶底 镜头边上的手 冰柜','找个镜头',[['shtFilm-4','领口白点停住的那一格'],['sodCut-6','另一次借着光瞧瓶子']]);
 bottle(E,'16:04','底下黑的。快门口那只手指头倒有点亮。你要拍挂在外头的那种？');
 bottle('','16:12','对。去年冬天把玻璃柜的挂绳收了，今年拿出来系，才发现合用的瓶子只剩两只。');
 bottle(A,'16:40','我在柜台里头找过，那只绿玻璃的给姨妈拿去插葱了。');
 bottle(I,'17:13','我喝完的那只带着一圈凸出来的字，用纸贴紧了涂铅笔能看清。');
 bottle('','17:24','我不要字，我自己往上头贴。你那只的圆肚子多宽？');
 bottle(I,'17:31','绕一圈差不多是报纸竖着那条线的一半。给你留在橘子摊上。');
 bottle(B,'18:15','我拿带刻度的尺量，薄荷的纸比那个肚子长半寸。剪吗？');
 bottle('','18:28','别剪！搭起来只够糊那点边。两边名字都要露出来。');

 const card=open('sodCard','pic',A,'2013-07-21 16:34','汽水柜关了灯，瓶子里面还剩三颗果子',
  '我们把新画的标糊在瓶子上。柜里往外看是橘子、青梨和葡萄，外头往里看，三个果子背后正好能藏下一个小名。拍照时垫了张薄纸，灶间那盏灯就照得过来。',
  '汽水瓶标 奖瓶 果子 小名 逆光 冰柜','柜上小照',[['sodBottle-8','贴上去的纸留了多宽']]);
 card(C,'16:52','左边那只反了，小名往外，橘子朝里。');
 card('','17:01','那是他自己转的。刚才喊了一声妈妈快看，伸出手把瓶子掉了个个儿。');
 card(E,'17:12','照片里两只瓶子底下都有个小光点，像底下有人打灯。');
 card(B,'18:09','后头听说有人要把那只瓶子抱回家。你姨妈又怎么说？');
 card('','18:24','等明早上别人来换牌，把他自己那张纸揭下来，卷个小卷带走。');
 card(C,'19:18','卷之前拿去晾。你没看我昨天揭下来的那张，三颗葡萄剩两颗，第三颗在瓶子上。');
 card(A,'19:24','好。你拿夹子，我把最后一颗也起出来。');

 const foot=open('sodFoot','forum',B,'2016-05-10 10:23','三条腿还要盖，我这儿的四条腿还要两只',
  '楼下叫早饭的念了个对答。三条腿少一只盖，我听着就乐。街口那车上的弹球板也垫过两只，搬回店里，木板架在水泥地上，我怎么调都调不平。谁有扁一点的旧盖？',
  '垫凳子 盖子 瓶盖 斜板 弹球 垫脚 三条腿','本地茶馆',[['brfCall-1','三角凳那句对答'],['sodRail','镜头里那半寸']]);
 foot(D,'10:38','我那只用熟了，挪走了午休都睡不好。哪里能拿到差不多的一只？');
 foot(A,'10:45','来我柜边上捡。垫桌子的跟拿来玩的分着放，方盒里那把是收平了边的。');
 foot('','11:04','留两枚给我。你那里还放着发条底下那小片铁吗？');
 foot(A,'11:15','你从西边推回来那天我就塞回车上了，报纸一起裹着的。');
 foot(G,'12:14','车上有只铁皮篓，那里头昨天还掏出来一张牌，两行字压在一行上。');
 foot(C,'13:50','我要我要！前年找那块东西，把整面橱窗搬开了。');
 foot(G,'14:04','送到你门口了，长的一头搁在里头。开门轻点，有两片亮晶晶的东西在掉。');
 foot(D,'2016-05-11 13:05','刚才我姐叫我撑着机器找盖。我没动那只，问清楚是谁的再拿。',[['brfTrial-2','午饭前从机子底下滚出来的']]);

 const ask=open('sodAsk','room',A,'2016-05-12 13:45','街口赢的汽水，谁真拿过一瓶带盖的',
  '薄荷籽找到两面牌，纸上印得不齐，挑最黑的几个字念就是「一瓶带盖」。我记得柜台前只挂过空的。搭档说小的那回捧着奖品出门，一路叮叮当当，欢喜得要命。难道谁又送了他一瓶？',
  '街口汽水 奖品 挂一瓶 带一盖 一瓶带盖 空瓶 旧游戏 两种规矩','老街存疑',[['sodFoot-7','铁皮篓里找出来的旧东西'],['sodCard','灯下挂起来的瓶子'],['sodFlip','两份抄件']]);
 ask(B,'13:52','那孩子我认得，裤子后头有一块补丁，妈妈拿两块布拼了只小鸡。');
 ask('','14:07','我只记得他背包上有个会转的扣。每回人还没到，先听到一声铛。');
 ask(C,'14:26','你们把这两个小孩拉来对照一下？');
 ask(B,'14:38','同一个。他妈妈喊他回去的时候，只消往门口伸出一只手，抓住他书包上那根带子。');
 ask(N,'15:05','字重叠了，我用两张薄纸给你们盖着看。那行开头是不是还有一个挂？');
 ask('','15:21','是。我家柜子有两个钩，一直留着，一瓶坐到天黑就得腾给下一位。');
 ask(G,'15:42','铁皮篓里头还剩个纸包。我刚隔着纸捏了捏，瓶子肯定没有，盖子能摸出来俩。');
 ask(C,'16:09','包上写的什么？有个纸包上贴了一只小鸡，左边是格子，右边是花。');
 ask('','16:27','去年他骑车来还是那个包。你帮我留下那只鸡，下回见面我拿给他看。');

 const pack=open('sodPack','dv',C,'2016-05-14 14:33','不动镜头拍两次，给一张牌翻个身',
  '钉子眼冲右的一面先拍。用纸遮住右边一半，拿第二张换上，招牌写着一瓶带盖。左右两张纸去掉，原先看不清的几个字都出来了。片子尾巴给一只小鸡占了。',
  '两面招牌 钉眼 合拍 胶片拼接 片尾小鸡','街巷练习',[['sodAsk-8','一只拼布小鸡'],['sodWest','过街后翻过来的那面']]);
 pack(K,'14:44','手在镜头前边晃，看起来那张牌是自己从左边跳到右边的。');
 pack('','14:57','外头叫车，吓我一跳，顺势把它翻过来了。');
 pack(B,'15:21','小鸡是把旧报纸折开，里头先滚出来的那一只？');
 pack(A,'15:54','鸡在外头，两枚盖子在里头。小的把两只梨串起来，挂包上每走一步就响一次。');
 pack('','16:19','可惜拍的时候没把响声收进去。我在上头盖了行小字，明天拿去让他挑。');
 pack(D,'16:42','盖子要垫凳腿记得留两个。给我的那只剪了纸圈才装得下。');
 pack('','17:08','给你留着。拍完从桌脚下面也拆出来一只，带三圈纸，纸上印着半个橘子。');

 const board=open('sodBoard','room',B,'2023-08-17 12:30','汽水盖弹球 · 一辆板车过街玩两局',
  '三种果子压到盖上，铁珠放回小槽里。量好了两边的地，我把柜角垫脚的那张票也给你放在边上。东边先来还是西边先来都行。玩过了，在下面领两份。',
  '汽水盖弹球 汽水瓶盖弹球 汽水盖 瓶盖弹球 瓶盖弹珠 汽水弹球 气水盖弹球 汽水盖弹求 汽水盖弹珠 气水盖 汽水瓶盖游戏 弹球游戏 弹球台 斜板弹球 三味齐 两连响 发条 钢珠',
  '旧玩具复原架',[['sodAsk','来认领一瓶带盖的奖品'],['sodEast','东边的牌'],['sodWest','西边的牌'],['sodPack','一面木牌翻过去']]);
 board(A,'12:47','东柜支好了。那三种颜色我用的是现成的瓶标，别把梨和葡萄拿反。');
 board(C,'13:03','我在街西等。木牌翻一下给我看，省得拿错那一面。');
 board(H,'13:26','我惯了把球往前弹，手伸到左边接了一回，原来它从底下出来。');
 board('','13:41','接住别急，调一调桌脚。朝右滑时就把右边垫高一点。');
 board(G,'13:55','原先垫在桌脚下那张旧票还给我一半好不好，背面写了我头一回送饭的地方。');
 board('','14:14','早帮你揭出来了。去西边那家找我，铁皮篓往里看第二层。');
 board(D,'14:58','拿一枚不用交回来的盖子可以吗？我这儿又添了张矮凳。');
 board(A,'15:12','我拿根绳穿两枚来。哪头低垫哪头？算了，两头我都给你备着。');
 for(const [id,title] of [['sodFoot','垫好桌脚，来弹球'],['sodBottle','拿几枚盖，去街口压发条'],['sodAsk','过街玩两局，揭开两张牌'],['sodRail','这块弹球板已经能玩了'],['sodPack','翻过牌，挑一头开局']])link(id,'sodBoard',title);

 const ink='#291f44',deep='#4f3361',wine='#87344b',red='#d74242',pink='#ff7960',orange='#ee8834',gold='#ffca55',light='#fff091',cream='#fff6d6',snow='#fffdf1',wood='#a55d4b',teal='#167072',mint='#5ce0b2',sea='#a2edf0',blue='#3f76c4',lav='#c99cff',grape='#864ac1';
 const names=['橘子','青梨','葡萄'],colors=[orange,'#a2c743',grape],edges=['#ad4125','#4b7033','#472779'];
 const sides=['东柜','西棚'],tilt=['往左斜','放平','往右斜'],titles=['转一圈','有点甜','吹凉风','等开瓶'];
 function at(g,x,y,fn){const c=g.ctx;c.save();c.translate(Math.round(x),Math.round(y));fn();c.restore()}
 function oval(g,x,y,w,h,col,edge=ink){g.dot(x,y,w+1,h+1,edge);g.dot(x,y,w,h,col)}
 function diamond(g,x,y,r,col){g.poly(col,[x,y-r,x+r,y,x,y+r,x-r,y])}
 function fruit(g,x,y,k){
  const {line,dot,box}=g;
  at(g,x,y,drawFruit);
  function drawFruit(){
   if(k===0){
    oval(g,0,1,6,5,orange,edges[k]);dot(-1,0,5,4,gold);box(-4,0,2,2,cream);box(1,3,2,1,orange);
    line(0,-4,2,-7,wood,2);dot(-2,-5,3,1,teal);line(-5,-7,-3,-6,teal)
   }else if(k===1){
    oval(g,0,2,5,5,colors[k],edges[k]);oval(g,0,-2,3,4,colors[k],edges[k]);dot(0,2,4,4,colors[k]);
    dot(-2,2,2,2,light);line(0,-6,1,-8,wood,2);line(2,-5,5,-6,teal,2);box(2,4,1,1,edges[k])
   }else{
    line(-2,-6,3,-6,teal,2);line(1,-5,2,-8,wood);
    for(const [a,b] of [[0,5],[-2,2],[3,2],[-4,-2],[0,-2],[5,-2]]){
     oval(g,a,b,2,2,grape,edges[k]);box(a-1,b-1,2,1,lav)
    }
   }
  }
 }
 function cap(g,x,y,k,lit=false,flash=false){
  const {dot,box,star}=g;
  at(g,x,y,()=>{
   dot(1,4,13,12,'#21174599');dot(0,2,13,12,ink);
   for(let j=0;j<16;j++){
    const xx=Math.round(Math.cos(j*Math.PI/8)*11),yy=Math.round(Math.sin(j*Math.PI/8)*11);
    box(xx-2,yy-1,5,5,ink);box(xx-1,yy-1,3,3,lit?gold:j%2?sea:'#b6b3b2')
   }
   oval(g,0,0,11,11,lit?light:cream,lit?'#b95b29':deep);
   oval(g,0,0,9,9,flash?snow:lit?'#ffdfa1':cream,colors[k]);
   fruit(g,0,0,k);
   if(lit)star(-9,-8,snow,2);
   if(flash){star(13,-13,light,4);star(-15,6,sea,2);star(8,14,cream,3)}
  })
 }
 function ball(g,x,y){
  g.dot(x+2,y+3,5,4,'#161937a8');oval(g,x,y,4,4,'#8d8eb7');
  g.dot(x-1,y-1,3,3,sea);g.box(x-3,y-3,3,2,snow);g.box(x,y+2,3,1,deep)
 }
 function spring(g,x,y,w){
  g.box(x,y-2,w,5,ink);
  for(let k=0;k<w-3;k+=4){g.line(x+k,y+4,x+k+3,y-4,'#88768a',2);g.line(x+k,y+2,x+k+2,y-3,cream)}
 }
 function glassArt(g,x,y,kind){
  at(g,x,y,()=>{
   const {box,line,dot}=g;
   const p=[-5,-21,5,-21,5,-9,11,-3,11,23,9,26,-9,26,-11,23,-11,-3,-5,-9];
   g.poly(ink,p);box(-4,-20,9,17,teal);box(-10,-1,21,25,teal);dot(0,-1,10,6,teal);
   box(-7,-1,3,23,mint);box(-3,-18,2,11,sea);line(-2,-8,-7,-2,sea,2);
   box(-6,-23,13,4,ink);box(-5,-22,11,2,cream);
   box(-10,0,21,19,cream);box(-10,0,21,1,orange);box(-10,18,21,1,orange);
   if(kind<3)fruit(g,0,9,kind);
   else{dot(0,9,8,8,gold);g.star(0,9,snow,5);g.star(-6,3,light)}
   line(-7,21,-3,21,sea);box(5,-3,2,4,snow)
  })
 }
 Q.portrait('吸管折的小风车',g=>{
  g.line(15,11,17,29,ink,3);g.line(15,11,17,29,cream);
  for(let i=0;i<4;i++)at(g,15,14,()=>{
   g.ctx.rotate(i*Math.PI/2);g.poly(i%2?red:teal,[0,0,3,-12,12,-10,9,-4]);g.line(3,-11,10,-8,i%2?pink:mint,2)
  });
  oval(g,15,14,3,3,gold)
 });
 Q.portrait('三颗果子挤一张标',g=>{
  g.box(1,3,30,26,wood);g.box(2,4,28,24,cream);g.box(3,5,27,1,red);g.box(3,26,26,1,red);
  fruit(g,9,13,0);fruit(g,23,13,1);fruit(g,16,19,2)
 });
 Q.portrait('汽水瓶里一盏小灯',g=>{
  const h=art(null,28,54);glassArt(h,14,24,3);g.ctx.drawImage(h.c,8,1,16,30);
  g.star(5,11,light,3);g.star(26,23,snow,2);g.star(26,6,light,3)
 });
 Q.portrait('榔头下面的问号',g=>{
  g.line(3,21,16,6,ink,5);g.line(4,22,17,7,orange,3);g.line(11,2,23,10,ink,6);g.line(14,4,24,11,sea,2);
  g.line(16,18,23,15,deep,2);g.line(23,15,27,19,deep,2);g.line(27,19,21,23,deep,2);g.box(21,24,2,2,ink);g.box(21,28,2,2,ink)
 });
 Q.portrait('小铁球住进弹簧',g=>{spring(g,1,15,30);ball(g,15,15);g.star(20,7,cream,3)});
 Q.portrait('盖子上的两粒葡萄',g=>{
  cap(g,15,15,2);g.dot(15,15,8,8,cream);g.line(12,13,17,8,teal,2);g.line(17,8,19,13,teal,2);
  for(const x of [11,20]){oval(g,x,16,4,5,grape);g.dot(x-1,14,2,1,lav)}
 });
 Q.portrait('桌角一盆薄荷苗',g=>{
  g.box(0,25,32,6,wood);g.box(0,25,32,2,gold);g.poly(ink,[4,13,28,13,23,27,9,27]);g.poly(red,[6,14,26,14,22,25,10,25]);
  g.box(6,15,20,3,orange);g.line(15,14,14,4,teal,2);oval(g,9,8,6,3,mint,teal);oval(g,20,6,5,3,mint,teal)
 });
 Q.portrait('夹子晾着玻璃纸',g=>{
  g.wire(0,5,32,4,3,ink);g.box(5,8,22,19,teal);g.box(6,9,20,17,'#b6eee2');g.line(7,23,19,10,cream,3);
  g.line(13,24,24,14,snow,2);for(let x of [7,22])g.box(x,3,3,10,wine)
 });
 Q.portrait('正反两面的小木牌',g=>{
  for(let j=0;j<2;j++){const x=j*7+2,y=j*9+4;g.box(x,y,21,14,ink);g.box(x+1,y+1,19,12,j?gold:wood);
   for(let i=0;i<2;i++)g.box(x+4,y+4+i*3,12-i*3,1,j?wine:cream);g.box(x+(j?2:17),y+2,2,2,deep)}
 });

 // 一帧两次积分。钢球只和圆盖、木边碰撞，分数从实际触点读取。
 const pegs=[
  [55,57,0],[121,49,1],[192,54,2],[254,53,1],
  [87,94,2],[153,90,0],[222,96,0],
  [43,131,1],[119,132,2],[185,129,1],[256,137,2],
  [79,166,0],[152,164,1],[221,166,0]
 ];
 // 推过街后照着木牌背面重新扣盖，钉孔和三种盖子的总数不变。
 const westFruit=[0,1,1,2, 0,2,1, 1,0,2,0, 2,1,0];
 const westPegs=pegs.map(([x,y],i)=>[x,y,westFruit[i]]);
 function roll({push,lean,side,rack}){
  const west=side&&rack,pads=west?westPegs:pegs;
  // 西棚左脚垫了一枚盖，即使撤掉手里的票，仍有近半档向右的坡。
  const slope=lean+(west ? .483 : 0);
  const path=[],hits=[];let x=273,y=20,vx=-1.2-.56*push,vy=0;
  const dt=.5;
  for(let k=0;k<1200;k++){
   vy+=.135*dt;vx+=slope*.043*dt;
   x+=vx*dt;y+=vy*dt;
   if(x<20||x>280){x=Math.max(20,Math.min(280,x));vx*=-.78}
   if(y<15){y=15;vy=Math.abs(vy)*.72}
   for(let i=0;i<pads.length;i++){
    const [px,py,fruit]=pads[i],dx=x-px,dy=y-py,dist=Math.hypot(dx,dy);
    if(dist>=18||!dist)continue;
    const a=dx/dist,b=dy/dist,speed=vx*a+vy*b;
    x=px+a*18;y=py+b*18;
    if(speed>=0)continue;
    const kick=Math.max(1.8,-speed*.85)-speed;
    vx+=a*kick;vy+=b*kick;
    if(hits.at(-1)?.i!==i)hits.push({i,fruit,k})
   }
   path.push([x,y]);
   if(y>195)break
  }
  const all=new Set(hits.map(h=>h.fruit)).size===3;
  const matches=hits.filter((v,i)=>i>0&&v.fruit===hits[i-1].fruit);
  return {path,hits,all,pair:west?matches.at(-1):matches[0],pads}
 }
 const width=300,height=211,plateCache=[];
 function plate(which){
  if(plateCache[which])return plateCache[which];
  const g=art(null,width,height),{box,line,star,wire,dot}=g;
  const edge=which?'#343653':wine;
  g.grad(0,height,'#aa683a','#834435','#c28546');
  for(let i=0;i<16;i++){
   const y=i*14;box(0,y,300,1,wood);box(0,y+5,300,1,'#ffdd982b');
   for(let j=0;j<5;j++)box((j*61+i*43)%243,y+7,14+j*6,1,'#58262855')
  }
  box(9,6,282,198,ink);box(10,7,280,196,gold);box(11,8,278,194,ink);
  g.ctx.save();g.ctx.beginPath();g.ctx.rect(13,10,274,187);g.ctx.clip();
  if(which)g.grad(10,190,'#392856','#4c416b','#293459');
  else g.grad(10,190,'#14375a','#137678','#28496a');
  const dim=which?'#aca1f11f':'#9df6db22';
  for(let i=0;i<15;i++){
   const x=i*20;g.poly(dim,[150,131,x,11,x+10,11]);
   box(x,151+(i*23)%28,19,44,'#18163350');
   for(let k=0;k<6;k++)box(x+4+(k%3)*5,170+(k%2)*6,2,2,'#f2b47150')
  }
  for(let i=0;i<107;i++){
   const x=18+(i*91+5)%261,y=25+(i*37)%155;
   if(i%6===0)star(x,y,dim,2);
   else if(i%2===0){dot(x,y,3,3,dim);dot(x-1,y-1,1,1,'#c3ebff4b')}
   else box(x,y,1,1,'#c0f3ff85')
  }
  // 柜上摆的两排冰瓶，留出球路。
  for(let x of [18,278]){
   box(x-3,80,8,13,dim);box(x-6,93,14,27,dim);box(x-4,99,10,11,'#fff5c625');
   for(let i=0;i<3;i++)line(x-5,75+i*4,x+4,75+i*4,'#fff5a877')
  }
  for(let j=0;j<2;j++)wire(9,29+j*3,290,29+j*3,4,dim);
  for(let y=45;y<179;y+=18)for(let x of [17,282])diamond(g,x,y,2,which?lav:mint);
  box(13,188,274,10,ink);box(13,188,274,2,edge);
  for(let x=19;x<286;x+=9){line(x,191,x+3,194,light);line(x+3,194,x+6,191,light)}
  g.ctx.restore();
  for(const x of [4,295])for(let y of [5,67,141,204]){
   oval(g,x,y,3,3,orange,wine);line(x-2,y,x+2,y,ink);line(x-1,y-2,x+1,y-2,light)
  }
  for(let x=30;x<281;x+=32)box(x,201,12,1,cream);
  plateCache[which]=g.c;return g.c
 }
 function draw(c,s,run,idx){
  const g=art(c,width,height),{box,line,dot,star}=g;
  const sx=s.lean;g.ctx.drawImage(plate(s.side),0,0);
  const pads=run?run.pads:s.side?westPegs:pegs,west=pads===westPegs;
  const down=sx||(west?1:0);
  // 两边不是一起垫高。红线标的是垫片，三颗亮钉指向下坡。
  for(const x of [4,260]){
   const more=sx&&(sx===1)===(x===4);
   box(x,204,36,6,ink);box(x+2,205,32,4,more?gold:wood);
   if(more){box(x+3,207,30,1,wine);box(x+5,209,26,1,orange)}
  }
  for(let i=-1;i<=1;i++){
   const x=150+i*15,y=205;diamond(g,x,y,4,down===i?light:deep);
   if(down)line(x-2*down,y+2,x+3*down,y,orange,2)
  }
  if(west){
   // 左脚下的蓝盖，右上角两只梨旁的粉笔记号。
   box(10,201,24,4,ink);box(11,202,22,2,sea);
   for(let x=12;x<=31;x+=4)box(x,203,2,1,blue);
   for(const i of [2,6]){
    const [x,y]=pads[i];
    for(let j=0;j<20;j++){
     const a=j*Math.PI/10;
     dot(x+Math.round(18*Math.cos(a)),y+Math.round(18*Math.sin(a)),1,1,sea)
    }
   }
  }
  const seen=new Set(),lit=new Set();
  if(run){
   for(let j=0;j<idx;j+=4){
    const [x,y]=run.path[j],active=idx-j<12;
    if(j>0)line(run.path[j-4][0],run.path[j-4][1],x,y,active?light:'#a7e6e94f');
    box(x,y,active?2:1,active?2:1,active?light:cream)
   }
   for(const h of run.hits){if(h.k>idx)break;seen.add(h.i);if(idx-h.k<12)lit.add(h.i)}
  }
  for(let i=0;i<pads.length;i++){
   const [x,y,k]=pads[i];
   cap(g,x,y,k,seen.has(i),lit.has(i))
  }
  const offset=run?0:s.push;
  box(263,11,37,19,ink);box(264,12,35,16,wood);
  spring(g,279+offset,20,18-offset);
  box(278+offset,13,3,15,gold);
  for(let i=0;i<9;i++){
   const x=228-i*6;
   box(x,16,4,8,ink);box(x+1,17,2,6,i<s.push?i>6?pink:light:'#676a86')
  }
  for(let x=151;x<173;x+=8){line(x,20,x+3,17,light);line(x,20,x+3,23,light)}
  if(run){const pt=run.path[idx];ball(g,Math.round(pt[0]),Math.round(pt[1]))}
  else{ball(g,273,20);star(267,14,snow)}
 }
 function poster(c,col=0,badge=0){
  const g=art(c,256,126),{box,line,dot,star,wire}=g;
  g.grad(0,97,'#282356','#6354a5','#f18e8d','#efbe89');
  for(let i=0;i<62;i++)box((i*93+7)%249,(i*17)%62,1,1,snow);
  dot(202,29,13,13,light);dot(197,25,13,13,'#5a4b90');
  wire(0,22,256,41,14,ink);wire(0,26,256,47,12,ink);
  for(let i=0;i<15;i++){
   const x=i*18,y=63+i*13%18;box(x,y,17,44,deep);box(x,y,16,1,ink);
   for(let j=0;j<6;j++)box(x+3+(j%3)*5,y+4+Math.floor(j/3)*8,2,4,(j+i)%3?gold:pink)
  }
  box(0,92,256,36,wood);box(0,93,256,3,orange);
  for(let j=0;j<5;j++)box(0,100+j*6,255,1,wine);
  for(let i=0;i<12;i++){
   const x=i*22;box(x,0,22,13,i%2?red:cream);dot(x+11,11,11,6,i%2?red:cream)
  }
  for(let x of [5,242]){box(x,12,9,88,ink);box(x+2,14,4,85,red);box(x+2,14,1,85,pink)}
  for(let i=0;i<3;i++){
   const x=54+i*68,k=(i+col)%3;
   line(x,8,x,47,cream,2);wire(x-7,43,x+8,43,6,gold);
   dot(x,105,16,3,'#46204480');
   const src=art(null,30,54);glassArt(src,14,24,k);
   g.ctx.drawImage(src.c,x-20,37,40,70);
   star(x-21,50+i*6,light,3);star(x+16,83-i*4,snow,2)
  }
  for(let i=0;i<4;i++)star(34+i*58,21+9*(i%3),cream,2);
  line(211,48,228,100,ink,2);line(211,48,229,100,light);
  cap(g,223,103,badge,true);
  box(9,106,86,16,ink);box(10,107,84,14,cream);
  for(let i=0;i<3;i++)fruit(g,25+i*25,113,(i+col)%3)
 }
 Q.covers.sodCard=()=>Q.coverCanvas('data-sod="card"',256,126);

 const safe=(x,n,d=0)=>Number.isInteger(x)&&x>=0&&x<n?x:d;
 const setup=v=>({push:safe(v.push-1,9,3)+1,lean:safe(v.lean+1,3,1)-1,side:safe(v.side,2)});
 function load(){
  const d=S.guest?{}:S.tasks.sod||{},east=d.east===true,west=safe(d.west,4);
  // 老存档没记换盖，只按原钉位重放上一球，已领到的奖品照旧保留。
  return {...setup(d),east,west,done:!!(east&&west&&d.done),tag:safe(d.tag,4),no:d.no===true,
   last:d.last&&typeof d.last==='object'?{...setup(d.last),rack:d.last.rack===true}:null,loss:safe(d.loss,3)}
 }
 function save(s){S.tasks.sod=s;persist()}
 const artTag=(kind,w,h,alt='')=>'<canvas data-sod="'+kind+'" width="'+w+'" height="'+h+'" '+(alt?'role="img" aria-label="'+esc(alt)+'"':'aria-hidden="true"')+'></canvas>';
 const links=(...items)=>'<div class="sod-links">'+items.join('')+'</div>';
 const btn=(key,txt,v,on)=>b('sod'+key,txt,v,'sod-choice','aria-pressed="'+on+'"');
 const boardLink=()=>a('sodBoard','回弹球板','primary');
 function recap(run){
  return run.hits.map(h=>names[h.fruit][0]).join(' › ')||'空趟'
 }
 function report(s,run){
  if(!run&&s.side)return '左脚垫了蓝盖，球往右偏。瞄准粉笔圈里的两只梨，轻压试试。';
  if(!run)return '选桌脚和力度，再压发条。数字键 1–9 调力，空格发球。';
  const v=s.last,success=v.side?run.pair:run.all;
  if(success)return v.side?'两枚'+names[run.pair.fruit]+'连响，西棚给你穿个包扣。':'三味齐了，东柜给你留了个挂瓶位。';
  if(s.loss>=2)return v.side?'第二枚得紧挨着才算。试试往右斜，压到 3 格。':'试试放平，压到 6 格。三种都碰过就算。';
  if(v.side)return '没连上。瞄着右上的两个圈往右斜，'+(v.push<3?'再多压一两格。':v.push>4?'发条轻点压。':'这回的力度正好。');
  return '还差'+names.filter((_,i)=>!run.hits.some(h=>h.fruit===i)).join('、')+'。松一格或紧一格都能改球路。'
 }
 function receipt(s){
  if(s.done)return '<div class="sod-prize">'+artTag('won',256,126,'东柜挂着三只贴上果子纸标的瓶子，右手边是一枚穿绳的'+names[s.west-1]+'盖')+
   '<div><b>东边挂一瓶 · 西边带一盖</b><p>纸标在柜上挂一天。'+names[s.west-1]+'盖穿上绳，书包走一步响一声。</p>'+
   '<span>在瓶上贴个小名</span>'+links(...titles.map((t,i)=>btn('Tag',t,i,s.tag===i)))+'</div></div>'+
   links(a('sodAsk','给东柜看新标'),a('brfCall-1','回去垫凳脚'),a('shtFilm-4','把透光瓶送去放映'));
  if(s.east&&s.west)return '<div class="sod-award"><b>收两份奖品。</b> '+(s.no?'瓶子明早还得借给下一位，倒是盖子能带走。':'两面牌上的字挤到了一块，你来拆开念。')+
   links(b('sodTake','带一瓶有盖的汽水',1),b('sodTake','东边挂瓶，西边带盖',2,'primary'))+'</div>';
  if(s.east||s.west)return '<div class="sod-award">'+(s.east?'东柜把钩子空出来了。':'西棚给你留了枚'+names[s.west-1]+'盖。')+
   ((s.side?s.west:s.east)?b('sodSide',s.east?'到西棚再玩一局':'到东柜再玩一局',s.east?1:0,'primary'):'')+'</div>';
  return ''
 }
 function panel(s){
  if(S.guest)return '<figure class="sod-photo">'+artTag('still',width,height,'街角弹球板，上面镶着橘子、梨和葡萄三种盖。')+'<figcaption>汽水盖弹球 · 旧板留样。回校对席后可以弹一颗。</figcaption></figure>';
  const curr=s.last?roll(s.last):null,legacy=s.last?.side&&!s.last.rack;
  const turns=curr?curr.path.length-1:0;
  return '<div class="sod-bar"><b>汽水盖 · 弹一颗</b>'+sides.map((t,i)=>btn('Side',t+((i?s.west:s.east)?' ✓':''),i,i===s.side)).join('')+'</div>'+
   '<div class="sod-target">'+(legacy?'西棚 · 旧球路　这颗球按换盖前的摆法回放。下一颗用新摆法。':s.side?'西棚 · 两连响　连碰两枚同图案的盖。连出好几对，取最后一对穿扣。':'东柜 · 三味齐　一颗球碰齐橘子、青梨、葡萄，顺序随你。')+'</div>'+
   '<div class="sod-field"><div class="sod-table">'+artTag('table',width,height,'弹球台，铁球从右上出发，依次碰到果子瓶盖后落进底槽。'+(s.side&&!legacy?'左脚垫高，球偏右。右上角两枚青梨盖有粉笔圈。':''))+
   '<div class="sod-lights">'+names.map((t,i)=>'<span data-sod-light="'+i+'">'+artTag('f'+i,24,24)+t+'<b>·</b></span>').join('')+'</div></div>'+
   '<div class="sod-controls"><label>桌面</label><div class="sod-slope">'+tilt.map((t,i)=>btn('Lean',t,i-1,i-1===s.lean)).join('')+'</div>'+
   '<label>发条　<b>'+s.push+' 格</b></label><div class="sod-force">'+Array.from({length:9},(_,i)=>btn('Power',i+1,i+1,i+1===s.push)).join('')+'</div>'+
   '<div class="sod-go">'+b('sodGo','压发条','','primary')+b('sodEnd','看落点','','tool','disabled')+'</div>'+
   '<div class="sod-words" role="status">'+report(s,curr)+'</div></div></div>'+
   (curr?'<div class="sod-road"><label>回看球路<input type="range" min="0" max="'+turns+'" value="'+turns+'" step="1" aria-label="回看球路"></label>'+
   '<div class="sod-score">'+sides[s.last.side]+' · '+tilt[s.last.lean+1]+' · '+s.last.push+' 格　<span>'+recap(curr)+'</span></div></div>':'')+receipt(s)
 }
 function contents(id,s){
  if(id==='sodBoard')return panel(s);
  if(id==='sodCard'||id==='sodDry')return '<figure class="sod-photo">'+artTag('card',256,126,'贴着果子标签的玻璃瓶挂在朝街的一边。')+'<figcaption>东柜 · 后来照旧照补画的三只瓶子</figcaption></figure>';
  if(id==='sodRail')return '<figure class="sod-photo">'+artTag('west',width,height,'西棚的弹球板，左脚垫着蓝盖，右上角的两只梨有粉笔圈。')+'<figcaption>西棚的板子。左脚下那一抹蓝，就是镜头里拍到的瓶盖。</figcaption></figure>';
  if(!s.done)return '';
  let note='',title='';
  if(id==='brfCall-1'){
   title='弯钉子给三角凳的回话';note='备用的'+names[s.west-1]+'盖给你留了一枚。垫脚用的那只没穿孔，你不用还我。'
  }else if(id==='shtFilm-4'){
   title='薄荷籽借光拍了一张';note='小光圈，瓶底拍不着也没事。东柜给我挂了一瓶，后面有灯。你瞧，「'+titles[s.tag]+'」三个字，两边都透亮。'
  }else if(id==='sodAsk'){
   title='折口吸管 · 纸牌翻过来了';note='「'+titles[s.tag]+'」的名字挂上去了。小鸡书包那位赢过两回，回家摘下来的那一串只有盖子。姨妈刚把空瓶洗了，明天接着用。'
  }else return '';
  return '<div class="sod-prize">'+(id==='brfCall-1'?artTag('token',52,44,'备用的'+names[s.west-1]+'盖'):artTag('won',256,126,'一张带小名的瓶标和一只'+names[s.west-1]+'包扣'))+
   '<div><b>'+title+'</b><p>'+note+'</p>'+boardLink()+'</div></div>'
 }

 function named(c,s){
  poster(c,s.tag,s.west-1);
  const ctx=c.getContext('2d');ctx.fillStyle=ink;ctx.fillRect(98,106,60,18);ctx.fillStyle=cream;ctx.fillRect(99,107,58,16);
  ctx.fillStyle=wine;ctx.font='bold 13px SimSun,serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(titles[s.tag],128,115)
 }
 function trace(root,s,run,point){
  const c=root.querySelector('[data-sod=table]');if(!c)return;
  draw(c,s,run,point);
  const seq=run?run.hits.filter(h=>h.k<=point):[],last=seq.at(-1);
  for(const item of root.querySelectorAll('[data-sod-light]')){
   const k=+item.dataset.sodLight,count=seq.filter(t=>t.fruit===k).length;
   item.classList.toggle('sod-on',count>0);item.classList.toggle('sod-latest',k===last?.fruit);
   item.lastElementChild.textContent=count||'·'
  }
  const progress=root.querySelector('.sod-road input');
  if(progress){
   progress.value=point;
   progress.setAttribute('aria-valuetext','第 '+point+' 格，碰响 '+seq.length+' 枚'+(last?'，最近一枚'+names[last.fruit]:''));
   root.querySelector('.sod-score span').textContent=seq.map(t=>names[t.fruit][0]).join(' › ')||(point===run.path.length-1?'空趟':'刚出发')
  }
 }
 let live=null;
 function stop(){
  if(live)cancelAnimationFrame(live.frame);
  live=null
 }
 function paint(root,s){
  for(const c of root.querySelectorAll('canvas[data-sod]')){
   const key=c.dataset.sod;
   if(key==='card')poster(c);
   if(key==='won')named(c,s);
   if(key==='token'){const g=art(c,52,44);cap(g,26,21,Math.max(0,s.west-1),true);g.star(9,7,gold);g.star(41,34,red)}
   if(key==='still'||key==='west')draw(c,{push:4,lean:0,side:key==='west'?1:0},null,0);
   if(key.startsWith('f'))fruit(art(c,24,24),12,12,+key.slice(1));
  }
  if(!root.querySelector('[data-sod=table]')||S.guest)return;
  const run=s.last?roll(s.last):null;
  trace(root,s,run,run?run.path.length-1:0);
  const range=root.querySelector('.sod-road input');
  if(range)range.oninput=()=>{
   if(live){live.elapsed=(+range.value/(live.run.path.length-1))*live.duration;live.frameIndex=+range.value;if(!live.paused)toggle()}
   trace(root,s,run,+range.value)
  };
  root.onkeydown=e=>{
   if(e.target===range||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||e.repeat)return;
   const close=(k,n)=>root.querySelector('[data-act=sod'+k+']'+(n===undefined?'':'[data-val="'+n+'"]'));
   const t=/^[1-9]$/.test(e.key)?close('Power',e.key):e.key===' '?close('Go'):e.key==='Escape'?close('End'):null;
   if(t&&!t.disabled){e.preventDefault();t.click()}
  }
 }
 function hydrate(el){
  if(el===ins&&live&&!live.paused)toggle();
  for(const c of el.querySelectorAll('canvas[data-sod=card]'))if(!c.closest('[data-sod-page]'))poster(c);
  for(const root of el.querySelectorAll('[data-sod-page]'))paint(root,load())
 }
 function align(root,next){
  if(!next)return;
  next.focus({preventScroll:true});
  const viewport=paper.getBoundingClientRect(),target=next.getBoundingClientRect();
  let zone=target;
  for(const sec of ['.sod-field','.sod-table canvas']){
   const panel=root.querySelector(sec)?.getBoundingClientRect();
   if(!panel)continue;
   const top=Math.min(panel.top,target.top),bottom=Math.max(panel.bottom,target.bottom);
   if(bottom-top<=viewport.height-10){zone={top,bottom};break}
  }
  if(zone.top<viewport.top+5)paper.scrollTop+=zone.top-viewport.top-5;
  else if(zone.bottom>viewport.bottom-5)paper.scrollTop+=zone.bottom-viewport.bottom+5
 }
 function update(root,s,k,v){
  root.innerHTML=panel(s);paint(root,s);
  const obj=[...root.querySelectorAll('button:not(:disabled)')];
  if(k){
   const next=obj.find(t=>t.dataset.act===k&&t.dataset.val===String(v))||obj.find(t=>t.dataset.act===k);
   align(root,next)
  }
 }
 function toggle(){
  const job=live;
  if(!job)return;
  job.paused=!job.paused;
  const el=job.root.querySelector('[data-act=sodGo]');
  el.textContent=job.paused?'继续':'暂停';
  if(job.paused)cancelAnimationFrame(job.frame);
  else{job.last=performance.now();job.frame=requestAnimationFrame(job.tick)}
 }
 function end(){
  if(!live)return;
  const {root}=live;stop();
  if(!root.isConnected||S.guest)return;
  const focus=document.activeElement;
  update(root,load());
  if(root.contains(focus))return;
  if(focus?.closest?.('[data-sod-page]')||focus?.dataset.act==='sodGo'||focus?.dataset.act==='sodEnd'){
   root.querySelector('[data-act=sodGo]').focus({preventScroll:true})
  }
 }
 function launch(root,s){
  s.last={...setup(s),rack:!!s.side};s.no=false;
  const run=roll(s.last),ok=s.side?!!run.pair:run.all;
  if(ok){
   s.loss=0;
   if(s.side)s.west=run.pair.fruit+1;
   else s.east=true
  }else s.loss=Math.min(2,s.loss+1);
  save(s);
  if(S.quiet){update(root,s,'sodGo');return}
  const temp={...s,east:false,west:0,done:false};
  update(root,temp,'sodGo');
  for(const t of root.querySelectorAll('[data-act]'))if(/^sod(Lean|Side|Power)$/.test(t.dataset.act))t.disabled=true;
  root.querySelector('[data-act=sodEnd]').disabled=false;
  root.querySelector('[data-act=sodGo]').textContent='暂停';
  root.querySelector('.sod-words').textContent='铁珠出槽了。可拖下面的滑条慢看。';
  const duration=Math.min(5200,Math.max(1600,run.path.length*12));
  const job=live={root,run,frame:0,paused:false,duration,elapsed:0,last:performance.now(),frameIndex:0};
  job.tick=now=>{
   if(job!==live||job.paused)return;
   if(S.hidden||!root.isConnected||S.guest){stop();return}
   if(S.quiet){end();return}
   if(dlg.open||document.hidden){toggle();return}
   job.elapsed+=Math.min(100,Math.max(0,now-job.last));job.last=now;
   job.frameIndex=Math.floor(job.elapsed/duration*(run.path.length-1));
   if(job.elapsed>=duration){end();return}
   trace(root,s,run,job.frameIndex);job.frame=requestAnimationFrame(job.tick)
  };
  job.tick(job.last)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&live&&!live.paused)toggle()});
 function action(k,value,source){
  if(!k.startsWith('sod'))return false;
  const root=source.closest('[data-sod-page=sodBoard]');
  if(!root||S.guest)return true;
  const s=load(),n=+value;
  if(live){
   if(k==='sodGo')toggle();
   if(k==='sodEnd')end();
   return true
  }
  if(k==='sodGo'){launch(root,s);return true}
  if(k==='sodEnd')return true;
  if(k==='sodTake'&&s.east&&s.west&&!s.done){
   s.no=n===1;s.done=n===2;save(s);update(root,s,s.done?'sodTag':k,s.done?s.tag:n);
   if(s.done){badge();notify('新瓶标挂到柜上了。两边的街坊都来捎话了。')}
   return true
  }
  if(k==='sodTag'&&s.done&&titles[n])s.tag=n;
  else{
   if(k==='sodLean'&&tilt[n+1])s.lean=n;
   else if(k==='sodPower'&&n>=1&&n<=9)s.push=n;
   else if(k==='sodSide'&&sides[n]){if(s.side!==n)s.loss=0;s.side=n}
   else return false;
   s.last=null
  }
  save(s);update(root,s,k,n);return true
 }
 Q.modules.push({
  block(r){
   if(!r.id.startsWith('sod')&&!['brfCall-1','shtFilm-4'].includes(r.id))return '';
   const body=contents(r.id,load());return body?'<section class="sod" data-sod-page="'+r.id+'">'+body+'</section>':''
  },hydrate,action,leave:stop
 })
})();
