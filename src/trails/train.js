// 北栈资料室 · 装在火车票里的三十秒。地址栏换站后只保留拍摄刻度和座位。
(()=>{
 'use strict';
 const A='一角五',B='小枕木',C='弯道镜',D='窗帘扣',F='背胶朝上',K='竹篾尾',L='路由表',E='卷边地图',T='天蓝票根',Y='向晚',J='九号窗',M='小半卷';
 function thread(id,site,title,author,at,lead,opts){
  Q.page(id,site,title,author,at,lead,opts);
  return (who,time,text,links=[])=>Q.reply(id,who||author,time,text,{links})
 }
 const link=(id,to,label)=>(Q.more[id]??=[]).push([to,label]);
 Q.people[A]={id:'trnFare',ico:'star',hobby:'集硬板车票，记下站前吃过的小点心',online:'小站的报纸送到之后',sig:'谁要一角的？我这儿正缺个五分。',friends:[B,C,D,T],avatars:['2007 一枚磨平的分币','2013 腰包里的旧票夹','2020 串起来的半张票']};
 Q.people[B]={id:'trnBolt',ico:'ship',hobby:'照着窗外画地图，拿橡皮刻小车',online:'家里最后一班饭后车',sig:'关窗的时候，我的耳朵还在过桥。',friends:[C,A,E,F],avatars:['2010 冒烟的绿铅笔','2015 铁桥上的白汽','2021 一截长长的绿皮车']};
 Q.people[C]={id:'trnMirror',ico:'image',hobby:'给模型小站刷白边，量山坡弯度',online:'看过当天的云再来',sig:'擦完前面的镜子，别忘了自己那张脸。',friends:[B,D,A,K],avatars:['2008 转弯的白护栏','2013 山腰的两行铁轨','2016 隧道口的红灯']};
 Q.people[D]={id:'trnLoop',ico:'star',hobby:'把旧布扎成窗帘，坐车随身带针线',online:'拿掉最后一枚夹子就来',sig:'在有太阳的那面给你留了个座。',friends:[A,C,J,'花纸绳'],avatars:['2009 黄铜小帘圈','2016 起毛的蓝布帘','2020 瓷碟里的窗花']};
 Q.doorbell.trnFare=['我记得你这双鞋。上次来找零，鞋尖堵在我小桌子底下，挪都挪不开。','少找我什么了？','少找了个座。我把旁边的纸箱抱开，给你露出个板凳来。','trnAsk-8','谁在车上搬过座位'];
 Q.doorbell.trnBolt=['借你的脚底垫一下。我这儿一米路得拿三块小橡皮连起来才有那么长。','拿什么当桥？','爷爷的眼镜盒。合上一面过车，掀开一面行船。我只怕他午睡醒了来借。','trnDesk-3','端走那座山的是谁'];
 Q.doorbell.trnMirror=['看见你进来了。你身后是不是还排着一长队？','只有我一个。','门边那两块镜子没收好。说起来，你们每一位都朝我笑了一下。','trnPlan-6','照到后面的那块镜子'];
 Q.doorbell.trnLoop=['门口这一片亮得我针眼都快找不着了。你往右边靠一靠。','这下能看清了吗？','行，穿过去了。送你颗扣子，捏住对着灯，里头有两间并排的小房。','trnWindow-5','这排小房本来在谁的窗户上'];
 const fare=thread('trnFare','home','从前卖票，找错钱要跑多远',A,'2007-04-28 11:46',
 '进站口的阿姨说当年她找多一毛，眼看人全上车了，急得举着票夹从这头跑到那头。跑到最后一个窗户一看，欠钱的靠在窗台上睡午觉，手里还捏着那枚小钢镚。',{skin:'lemon',tags:'硬板车票 售票口 山线 小站 找零 站台'});
 fare(T,'2007-04-28 11:58','比我妈强，她少收一份，人走后回到摊上来吃饭，还问他要不要添碗汤。');
 fare('','2007-04-28 12:16','后来每回她在窗口问要几张，我爸都说上次那一毛给你放在这儿了。');
 fare('','2009-05-03 17:18','阿姨要调去山里，来我家接班。晚上她给我爸理发，我妈给她补那只老票夹。');
 fare(D,'2009-05-04 11:27','把带子给我留点。我拿一截回去照着颜色染，回头新旧两个口袋才分不出来。');
 fare('','2013-09-16 09:42','找到一张票根，三道细齿。放在鼻子底下还有点咸味，明明小卖部不卖瓜子。');
 fare(B,'2013-09-16 10:08','刚才放嘴上叼了一下的人，是我。');
 fare('','2016-08-16 18:58','今天没去江边，站口帮着烙了九十多张饼。收工给我一张，我两面翻了翻，找小字在哪儿。');
 fare('','2020-10-17 13:39','小时候攒的那串票，挂门口能撵苍蝇。今天换了条细绳，刚一转身，大的一张把小的一张整个包住了。');
 const bolt=thread('trnBolt','home','从五个窗户里拼一张栖川',B,'2010-05-02 16:35',
 '我跟弟弟商量好了，一人沿着一排窗户画。车门一开，两张纸合起来，江边应该正好挨着山。结果他一直低着头，交给我一溜儿鞋印，说脚底下这段没人画。',{skin:'sea',tags:'儿童画 地图 绘本 纸厂 火车窗 玩具火车'});
 bolt(E,'2010-05-02 16:43','把鞋印也给我留下。我这儿少了一幅穿过地道去菜场的图。');
 bolt('','2010-05-02 17:22','地道里没开灯那几天也在上面。我说他手上怎么那么黑，全拿铅笔涂的。');
 bolt('','2013-09-15 21:40','这趟画少了一平方。想补一块白纸，拿出来一比，才记起那个地方坐着一个人。',[['trnAsk','问过车里坐的那几位']]);
 bolt('','2015-12-13 15:08','放假帮学校收模型。铁桥上空总得给它冒点汽，我妈把她的化妆棉撕了半片塞给我。');
 bolt(C,'2015-12-13 15:15','扯细一点。你那辆通勤车冒白汽，回头站长以为食堂搬到桥上了。');
 bolt('','2016-04-14 19:19','车尾挂上了新的小圆片。昨天给线，今天给钉子，我家饭桌快变成你家第二个摊位了。');
 bolt('','2020-03-26 13:19','手边缺尺子，先裁了张烟盒纸。量完沙发的长，回头又拿去量桥，桥还差半个坐垫。');
 bolt('','2021-10-11 08:53','我弟带他儿子来玩，当年摊在地上的那张纸展开以后，他儿子立刻脱了鞋，在上头挨个找自己站哪儿。');
 const mir=thread('trnMirror','home','别冲凸镜吐舌头，山下看得见你',C,'2008-07-20 19:09',
 '在坡口等人，忽然发现自己鼻尖上长了个拎饭盒的小人。我冲他扮个鬼脸，小人摘下帽子也跟我扮了一个。后来两个人碰见，他一口咬定我长在他鼻子尖上。',{skin:'star',tags:'弯道 镜子 模型 火车 上山'});
 mir('老贺','2008-07-20 19:31','等明天太阳照过来，你们两个再站一次。我得挑个地方，别把我也照在里头。');
 mir('','2008-07-20 19:54','你到我这边来。我有条白毛巾，照出来一准像朵云。');
 mir('','2010-03-13 12:33','小人搬家了，临走把饭盒寄来。我打开，里头一半装着旧钮扣，一半装着没用过的新钮扣。');
 mir(D,'2010-03-13 13:12','透明的那颗留一下。门上那枚让我做衣裳用掉了，窗帘现在有点瘸。');
 mir('','2013-10-01 08:05','拿那盒扣子在沙盘边摆了两条路。总有人顺手把它们连成一个圈。');
 mir('','2016-04-14 09:12','一大早有人来问能不能做个会亮的小红灯。纸扎的要轻，木头的得结实，还要能贴到车厢尾巴上。');
 mir('','2018-10-22 09:15','最近一顿饭吃得下三碗，照镜子，发现镜子里那个也胖了。');
 mir(B,'2018-10-22 11:26','这你别赖它。我昨天照，还是俩尖下巴。');
 mir('','2020-06-08 18:50','把大模样收在屋里，窗口摆了个小的。一片叶子落下来，纸厂从此有了张三角形的大屋顶。');
 const loop=thread('trnLoop','home','把最靠里的那个窗帘圈省给我',D,'2009-05-05 16:47',
 '我在车上放过一回帘子，拽了两次放不下来。隔壁座凑过来看，顶上一排圆环，居然有人给串了个钥匙圈。上面那把小钥匙带心形，谁锁本子用的？',{skin:'sea',tags:'火车 蓝帘子 窗帘圈 钥匙 日记本'});
 loop(J,'2009-05-05 16:57','心尖上锉了道沟没有？有个小姑娘丢了钥匙，锁在本子上的那把锁连插孔都画给我了。');
 loop('','2009-05-05 17:19','我画一把给你看看，底下锯得像猫牙。');
 loop(J,'2009-05-06 09:28','她来过，领走了。解下来那一刻，帘子滑得快，砸出一头的灰。');
 loop('','2011-08-21 20:14','换上蓝色的布，先挑几片给小朋友做围裙。围裙上有道直直的褶，拿熨斗对着蒸了半天也不肯张嘴。');
 loop('','2013-09-15 20:25','临时借给人家一枚夹子，后来那人下车，夹子塞回我手心里，还给夹上了半块薄荷糖。');
 loop(A,'2013-09-15 21:11','那是我爸。他刚才问你是不是箱子里还放着半块，想给你换个整的。');
 loop('','2016-09-07 08:32','退下来的三幅蓝帘子都在我手里。补好两处破洞，能隔成一间厨房，拿来演影子戏也行。');
 loop('','2020-06-11 15:00','把帘布铺在窗根，拿白碟子压住四角。屋檐下那几只麻雀以为开饭了。');
 loop('','2021-10-11 17:34','给夜校机房送去一块。有人已经把边上一排圆扣子算成了五站路。');


 const ask=thread('trnAsk','forum','没换座位，怎么突然坐到最前头了',B,'2013-09-15 19:47',
 '今天小火车开放日。上车我坐车尾，刚好能扒着后窗看铁轨。半路停过一次，没下车。再开那扇窗，前头有站台在往我脸上扑。我弟说我睡着了，叫人连座位抬到前面去的。',{board:'出门看景',tags:'绿皮车 观光小火车 火车迷 上山 折返 列车 掉头 车尾 车头 车站',links:[['trnBolt','小时候拿脚画图那个'],['trnFare','票夹上的三道印']]});
 ask(A,'2013-09-15 19:51','敢不敢把票拿出来看看？姓什么你自己写，我只想看后面那三个印。');
 ask('','2013-09-15 19:59','跟我弟那张对过了。进站一剪，过桥盖蓝章，第三个小洞我不知道哪儿来的。');
 ask(D,'2013-09-15 20:03','我跟你在一节。半路上有人找不到自己的糖，站起来翻遍了两只靴子。');
 ask('','2013-09-15 20:12','这位阿姨往我头上别夹子的事，我还记得。');
 ask(D,'2013-09-15 20:17','明明是夹帘子，你自己伸头过来看。');
 ask(E,'2013-09-15 20:19','窗外有几根方烟囱？你要在两边都看见同一根，有可能绕了个圈。');
 ask('','2013-09-15 20:23','两次都是靠江这一面。第一次超过烟囱一点点，第二次看得见烟囱肚里的草。');
 ask(C,'2013-09-15 20:32','谁能抬得动那排座我请谁吃饭。你把学校那张小图拿出来，借一块长橡皮给我。');
 ask(M,'2013-09-16 07:52','我在窗口拍过四张，中间两张都让他弟弟的头挡住了。愿意看一脑袋小旋儿的报个名。');
 ask('','2013-09-16 08:18','我去！我弟说要看一看他脖子后头是不是真有个小指头印。');
 ask(A,'2015-09-18 13:44','其中一张找回来了。麻烦谁给我认认地上那道绿的，到底是哪一节。',[['trnWindow','从帘子缝里看出去']]);
 ask(B,'2020-06-12 13:24','镜子叔叔把整段搬过来给你们试。来坐我当年那个位置，可别睡着了。',[['trnRide','借你我的座位']]);
 const plan=thread('trnPlan','room','山线小站折页，沿着纸痕把坡立起来',C,'2013-10-01 10:10',
 '捐来的教学挂图翻开有两层。上行从栖川西出发，先走到山腰的磨盘台。台边那截是个尽头。扳过道岔，原路的高处另有一截路通到纸厂。我拿小纸盒给它垫高了一点。',{tags:'铁路地图 折返 列车时刻表 磨盘台 车尾 纸厂 榆钱线 路线',detail:'榆钱线开放日　课堂展品第七柜\n栖川西　09:10 发　经窑边低处\n磨盘台　09:18 到　停五分钟　09:23 向另一头开\n纸厂　09:31 到　凭票根换糖纸\n图例　面向山坡时左手边为西。绿色表示车厢，深蓝表示小机车。车上同一号座始终在同一扇窗边。',links:[['trnAsk-7','坐末排的同学看见几次烟囱'],['trnMirror','上车前先照一回镜子']]});
 plan('图书角','2013-10-01 10:25','这个旧折页我借去过，压平往玻璃底下一放，图上有两根线立刻长成了一根。');
 plan('','2013-10-01 10:38','纸上有颗圆钉，别拔。拿细线绕上去，把两个纸盒子拴在一块儿。');
 plan(B,'2013-10-01 12:13','我找来两块橡皮，一块是黄的，一块是白的。黄的当车头，白的当我。');
 plan('','2013-10-01 12:20','这一头走完，把你自己推到前面。黄的就跟过来了。');
 plan(A,'2013-10-01 15:05','第三个洞也找到了。我爸在纸厂那边卖糖，把票捏在手里，用打孔钳给人夹一下。');
 plan(D,'2013-10-01 18:29','有些人到了头觉得浑身不对劲，想掉过身坐。我们在墙上挂了块小镜子，照照后面，照完就自在了。');
 plan('','2016-11-29 13:53','折页换到三楼。底座的四只脚高低不一，请借图那位把塞在包底的纸盒还回来。');
 plan(E,'2016-11-29 16:03','还了。我把它当做多出来的那个站带家去了。');
 plan('','2020-06-10 08:24','原件进柜，能折的给孩子留了两份。有位家长还想要当年听车窗响的地方，我给她把那张谱也留上了。');


 const windowPost=thread('trnWindow','pic','蓝帘子底下，砖窑的烟囱少了一截',M,'2015-09-18 09:43',
 '两年前跟小火车。车窗朝江，过桥以前拍一张，上山后再拍一张。高高低低的白点是鸽子。夹帘子的那位，谢谢，下次镜头旁边还留给你。',{tags:'车窗照 榆钱线 红砖窑 绿皮车 纸厂 大烟囱',detail:'第一张　2013.09.15　09:14　画面中段，旧烟囱顶有个白色陶圈。\n第二张　2013.09.15　09:27　从同一侧远看，白圈里面有几根草。近处树枝略虚。',links:[['trnAsk-9','多拍了一位小朋友的后脑勺'],['trnLoop','蓝帘子拿什么夹的']]});
 windowPost(C,'2015-09-18 10:02','从开出去到看见那个白边，离开栖川西几分钟？');
 windowPost('','2015-09-18 10:05','四分钟。回头还有四分钟就到纸厂了，正好又看见。');
 windowPost(B,'2015-09-18 10:52','我妈说外头那一排鸽子也认得我们。车上掉饼干的人太多，一到时间就飞过来。');
 windowPost(A,'2015-09-18 13:17','右边那户把绿门刷成黄的。刚才看到我还想，那怎么有块绿的挪到地上去了。');
 windowPost(D,'2015-09-18 14:36','上面开了两个小方窗的那间就是我家。绿色这块多半是爷爷拿来晒豆子的竹匾，他往上头刷了一层油。');
 windowPost('','2015-09-18 15:00','我又冲了一张，匾是真有，大概一户人家能坐在上面打牌。你们要不要拿这张贴窗口？');
 windowPost(D,'2015-09-18 16:30','给我给我。贴在窗里，让我爷爷自己找，看他在哪块石头后头偷懒。');
 windowPost('','2020-06-09 22:01','好些人问当年沿路有几张。我交给资料室那份连空白都留了，你们要想画，正好接在中间。');
 const beam=thread('trnBeam','forum','街口扎纸灯的，想借一枚小红圆片',C,'2016-04-14 09:24',
 '昨天听说有人挑线，讲要跟车灯一样红。我给模型装灯也少这么一片，透不透光无所谓，最好两面颜色一样。把它贴到车尾上，车来车去，小孩隔老远也知道哪一头挨着纸厂。',{board:'手工互助',tags:'小红灯 火车灯 车尾灯 灯罩 车厢 山线 模型车',links:[['ktfPress-7','要的就是这种红'],['trnPlan','要做的那一小截山路']]});
 beam(K,'2016-04-14 09:38','糖葫芦上头的薄膜行不行，摊位上揭下来一块。');
 beam('半瓶浆糊','2016-04-14 10:03','我那截香肠还你，别跟小孩抢零嘴。');
 beam(B,'2016-04-14 11:20','纸片贴上去，天一黑就找不到。我要不把家里门铃后头那个小灯请出来住几天？');
 beam('','2016-04-14 11:46','别忙。你屋里有人来，门外按半天，我们这里闪两下，谁去开门？');
 beam(K,'2016-04-14 13:42','手头有个压坏的自行车尾牌。上面横竖一道一道的小棱，搁在太阳底下，正好能看清两只眼睛。');
 beam('','2016-04-14 14:17','送来吧，把那根剩的线一块带上。');
 beam(B,'2016-04-14 18:03','剪出个小圆，剩下一大片正好做个牌儿。你看我是挂在站口好还是站尾好。');
 beam(K,'2016-04-15 09:10','昨晚拿回去往最后一节挂，翻到背面，我给拿错了个白的。等我下班。');
 beam('','2016-04-15 21:03','这回红了。好几个人问该挂哪边，车到磨盘台停着，我把手电往车尾那个小圆点一照，就能看出来。');
 beam(K,'2020-06-12 10:20','能不能正好在半山腰停一停，给那个白点转红的地方留一张。',[['trnRide','看一眼车尾']]);
 const desk=thread('trnDesk','dv','请出借一张饭桌，演九分钟的山',B,'2016-04-15 17:13',
 '活动室的桌子太短，摆上车头，还有三节搁外头。想拍一段车从低处走到高处的短片，得把饭桌搬过来和它拼一下。留给您吃饭的地方，大概还有半扇窗台那么宽。',{tags:'火车模型 定格短片 纸盒 铁桥 车模 借饭桌',links:[['trnBeam-7','信号牌有了'],['trnWindow','这次才看见的窗外']]});
 desk('图书角','2016-04-15 17:49','出借一张，晚上六点四十要吃饭。你们借走要记得把我家那只盛酱的碗挪到安全地方。');
 desk('','2016-04-15 18:21','先吃，吃好搬。我搬山，你搬碗。');
 desk('','2016-04-15 21:01','拍到第六分钟，山让人端走了。谁拿盛饭的篮子当底座的，改过来。');
 desk(C,'2016-04-15 21:18','已经上去过的那截可以拿走。你先把片头放给我看看，我贴着边走一趟。');
 desk(M,'2016-04-15 22:05','留意第三分钟那团云。刚才伸过来的是一只布袖子，袖口上还别着别针。');
 desk('','2016-04-15 22:13','她说本来有三团，我拍的时候只准她伸一只胳膊。');
 desk(D,'2016-04-16 07:24','我回家晚了一点，等下回，我把云一朵朵钉成串了给你寄过来。');
 desk('','2021-10-11 17:02','有人拿键帽给它加了一站。老师就坐在两头正中间，哪边先开都不会把他落下。',[['typRide-1','玩具车要去哪一站']]);


 const bag=thread('trnBag','forum','有张火车滑出去了，谁在地上捡到过',F,'2019-10-10 07:42',
 '刷到九号窗那只透明袋，想到我头一回带着邮册上山。邮票从口子里滑出来，给了车上打扫的那位大哥。后来他把信捎下来，里头还有一张跟我的很像，天上的草怎么能长那么高？',{board:'藏友会',tags:'火车邮票 火车迷 纸厂 积木桥 绿桥 窑厂 明信片 集邮 火车票',links:[['pcdPair-3','从左边开口的那只'],['trnWindow','窗帘后面也长出草了']]});
 bag(J,'2019-10-10 07:49','看一眼那几个小孔。你的东西一半是自己打的，拿在手里，倒过来就能认识。');
 bag('','2019-10-10 07:52','两张都是我打的。右手举着左手那张，过了白边就能把那片绿靠在一起。');
 bag(A,'2019-10-10 08:34','我爸说你从这扇窗往右边爬，丢的时候他离你近，刚好抓住帽檐。');
 bag(B,'2019-10-10 12:17','清扫的大哥是不是拿着小刷子，一边刷一边在膝头拍灰？');
 bag('','2019-10-10 12:35','那只手拿的好像是把剃头的推子。他跟我说别到处摸了，再给我变一张。');
 bag(B,'2019-10-10 13:01','那是我爷。票面他画的。打糊涂了给你两张，那套纸每组是一高一低。');
 bag('','2019-10-10 13:19','票是画的，孔是自己敲的。那你爷爷寄给我时贴在信封上那张，印了辆一模一样的，在哪儿买的？');
 bag(B,'2019-10-10 17:28','出去看看路口。邮局把一整组新票印在门上，前几天他刚给换过那两张。');
 bag('','2020-06-12 15:03','那张矮的还叫我少贴一枚邮角。现在想照着车窗补一张，要拍到绿桥的顶碰着那道白边。',[['trnRide','往江这一面找']]);
 const stamps=thread('trnStamps','pic','成对的小火车，少掉两只齿',B,'2019-10-12 10:29',
 '爷爷画的纸票。上山那张在左，下山那张在右。我问他为什么要把开出去的画小一点，他说窗帘缝就那么大，你小时候哪儿见过一整辆。',{tags:'小火车 邮票 纸模 齿孔 天上的草 迷你火车 藏票',links:[['trnBag-6','那张落在谁手里'],['pcdPair-3','打开邮册的那一天']]});
 stamps(F,'2019-10-12 11:08','我找到那两个孔了。说起这个，酒瓶盖上那个小圆也让我敲了一下，家里的花洒倒是通了。');
 stamps(A,'2019-10-12 13:15','我要两张。家里留一张，找一个窗台给它过桥。');
 stamps('','2019-10-12 18:03','来拿吧。新刻的木印，火车少了一个轮，我慢慢添上去。');
 stamps(E,'2020-06-02 16:09','靠江那边有架绿桥。头一回抬头能看见桥底，第二回在上头，像点在地上的一道横线。');
 stamps('','2020-06-02 16:38','我小时候用笔描影子，太阳走得快，只追上一半，桥前面有一排空。');
 stamps(C,'2020-06-06 13:20','我按另一张小票画了对岸，画好挤在桌子上看，大家都在一头，看不到桌子后面那面山。');
 stamps('','2020-06-07 08:21','找阿姨借帘布。把图一挂，她就能把两面都撑起来。');
 const rail=thread('trnChime','radio','过桥总共响八下，有人在第四下开了窗',D,'2020-06-09 19:56',
 '帮电台整理山线那一页，翻到一张写得密密麻麻的问卷。第三行问「记得什么响」。旁边用红笔写了一串空心的圈，数到一半，笔尖画了道斜线。',{tags:'响声 铁桥 火车窗 车厢 广播 回忆 火车迷',detail:'听众节目手记　八个圆\n头四下，轻，脆。车轮从桥的这一头过来。\n横线。你听到一声长的。\n后四下，闷，一颗一颗往手上跳。旁边有人把帘布捏住了。',links:[['trnPlan','把问卷跟那张地图叠一叠']]});
 rail('电波糖','2020-06-09 20:03','原件找到啦？我只记得第二天一屋子人在桌角试着敲，敲得最响的那个人手上有枚大戒指。');
 rail('','2020-06-09 20:15','是个顶针。我那会儿怕帘子边的线没缝牢，出门口袋里都带着。');
 rail(B,'2020-06-09 21:20','那条横线我画的。边上有一把尺，用到一半叫弟弟抢走了。');
 rail('','2020-06-09 21:28','写“窗户”那几个字的同学，能不能也来认一下？');
 rail(C,'2020-06-10 07:24','窗上两个字是我写的。当时在旁边看，管子上的铜圈跟着轮子一起跳，谁伸手去够，谁先响。');
 rail(M,'2020-06-10 07:48','后来查我们那张片，开窗的那会儿，确实有个胳膊肘过来，轻轻往上一托。');
 rail('','2020-06-10 12:15','懂了，我那个时候个子矮，想瞧一眼是谁蹦得这么高。');
 rail('电波糖','2020-06-10 13:36','我让后头几位也来录了一句，差不多每一位都记得身边有人扶了它一下。');


 const ride=thread('trnRide','room','榆钱线 · 绿皮车窗里的三十秒',B,'2020-06-12 10:00',
 '纸厂借出来两条蓝布，我们把这些年画过的山和水缝到一块。挑一边坐。喜欢哪一段就把帘子掀开，拍几张，装进小票夹。车没有开走，往回拖就好。',{tags:'火车票 绿皮车 小火车 列车时刻表 火车迷 模拟火车 绿皮火车 坐火车 车窗风景 绿皮动车 火车站 绿皮车票 绿皮车窗 旅行 火车漂 绿皮車 火車票 录皮车 绿皮火車 火车票根 车窗拍照 站台',links:[['trnAsk','当年那个座位怎么走到前面去了'],['trnPlan','时刻表与折页'],['trnBeam','到半山腰看看小红灯'],['trnChime','帘子上的八个空圈']]});
 ride(A,'2020-06-12 10:09','蓝帘子一拉，整排窗户连着我都成了蓝的。');
 ride(C,'2020-06-12 10:11','到磨盘台停一会儿，山这一面有个小牌。翻过去那一点亮，就是我当年给模型装上去的。');
 ride(B,'2020-06-12 10:22','灯亮过啦。这段特地留长了，好叫你们隔着玻璃也看得见。');
 ride(E,'2020-06-12 13:41','连着坐了一来一回。我把地图上的指头换了一根，还没换座位，窗外的云倒先往另一头跑了。');
 ride(F,'2020-06-12 16:32','低的这张我拿去比过，正合适。画邮票的人留了个空缺，够我把桥的影子都补出来。');
 ride(T,'2021-10-11 11:16','你们的纸厂怎么还没发糖？我这儿已经停在门口了。');
 ride(A,'2021-10-11 12:41','去看窗台，朝山那一边，我爸在那儿有个小木箱，放张票上去就对了。');
 ride(L,'2023-08-17 10:56','抽屉最靠后那盒票我带来了。能把纸厂门边那个换糖的小口也拍张全的给我吗？',[['labPress-2','拿来收票的钳子']]);
 const column=thread('trnBox','press','一只糖箱搭火车，十七年只挪了半张桌子',Y,'2021-10-11 07:32',
 '以前从榆钱线下来，沿月台走到纸厂门口，拿一张旧硬板票到小木箱边，可以换一块糖。小孩只管往嘴里塞，大人问要不要再来一次，最忙的是掌钳子的那位。',{tags:'火车站 站台 门房 硬板票 候车室 兑奖券 榆钱线 旅行',detail:'厂志杂记　小小的候车室\n第一次开来的是糖车。卖饼的老董把木匣架在一对轮子上，自己推。搬去门房那年磨平了一只，索性把底下的一块板也卸了。老董说，车这么一矮，小的也能瞧见里头装些什么了。\n老站的东西装进玻璃柜以前，工友把箱子从桌子的这头挪到了那头。取糖的小孔抵在墙壁上，再没漏过糖。',links:[['trnFare','老董的票夹'],['trnRide','坐到终点，抬头看山那边']]});
 column(T,'2021-10-11 07:51','我这里有十来张印着糖花的。齐齐整整那一排孔，我拿纸接在底下想带走，摊前一阵风就给吹没了。');
 column(A,'2021-10-11 08:01','我爸说，下回你连糖一块儿拿手捂住。');
 column('','2021-10-11 08:19','他最爱听的还是那句“再来一次”。老师傅路过，我问要不要盖一个，每个人回去照着票面往嘴里摸了一下。');
 column('空格帽','2021-10-11 09:18','我这个小的说纸厂要修到我们屋里来，门房给他，车给我。');
 column(B,'2021-10-11 09:32','你到我这里拿盒子，盖子上有个开口的，正好对着售票窗。');
 column('','2021-10-11 14:39','回来补一笔。好些人问是不是还能换。箱子跟票钳子在一处陈列，糖只剩一叠叠包过的纸。');
 column(D,'2021-10-11 16:58','我把刚才那条蓝布也送过去了。折一折，线头前面也留个取糖口。');
 column(A,'2023-08-17 11:30','有个抱着三只小盒子的人过来，把他的车票给我爸看。最底下一张也是爸给剪的，在手里摸一摸，还能摸到歪的那一齿。');
 link('pcdPair-3','trnBag','邮册开口，滑出了一张小火车');
 link('ktfPress-7','trnBeam','同一团红，用来给车尾装灯');
 link('labPress-2','trnBox','盒底的旧车票，换过糖没有');
 link('typRide-1','trnDesk','真的有辆往回开的，桌上借你看看');
 link('trnDesk','trnRide','坐到窗边，把纸山抬起来');
 link('trnAsk','trnRide','回到那天，坐最后一排');
 link('trnWindow','trnRide','借个靠江的位置');
 link('trnPlan','trnRide','把车放上山线');
 link('trnBag-8','trnStamps','看爷爷画的一高一低两张小火车');
 link('trnBag','trnRide','去看邮票上的窗景');
 link('trnBeam','trnRide','换到靠山的窗，等灯亮');
 link('room','trnRide','旧线开放日 · 坐绿皮车上山');


 const ink='#293456',dark='#20344c',cream='#fff0c5',bone='#ffe8ac',stone='#bea47b',gold='#ffc659',red='#e8554f',clay='#c16a4d',wine='#8b4646',plum='#684365',blue='#3980ad',pale='#92daec',green='#25857b',mint='#8fd7ae',leaf='#779956',deep='#28605a',orange='#ec8c4f';
 function rect(g,x,y,w,h,color){g.box(x,y,w,h,ink);g.box(x+1,y+1,w-2,h-2,color)}
 function coach(g,x,y,w=49){
  const {box,dot}=g;
  for(let k of [x+6,x+w-7])dot(k,y+16,3,3,ink);
  rect(g,x,y+1,w,16,deep);box(x+1,y,w-2,3,'#dae4c3');box(x+1,y+3,w-2,1,ink);
  for(let j=x+4;j<x+w-3;j+=6)box(j,y+5,4,5,j%3?cream:pale);
  box(x+1,y+12,w-2,1,gold);box(x+w-3,y+13,2,2,red)
 }
 function furnace(g,x,y){
  const {box,dot,poly,line}=g;
  poly(wine,[x-13,y+65,x-9,y,x+9,y,x+13,y+65]);poly(clay,[x-9,y+65,x-8,y,x+4,y,x+7,y+65]);
  for(let i=1;i<15;i++){box(x-8,y+i*4,17,1,'#a34a40');box(x-8+(i%3)*4,y+i*4,1,4,'#a34a40')}
  for(let j=1;j<=8;j++)box(x+2,y+7*j,7,1,ink);box(x+2,y+5,1,53,ink);box(x+8,y+5,1,53,ink);
  box(x-11,y-1,23,6,wine);box(x-10,y-1,21,4,cream);dot(x,y-1,11,3,cream);
  dot(x,y-1,8,2,plum);line(x-6,y-2,x-3,y-7,green,2);line(x-5,y-1,x-8,y-6,leaf)
 }
 function bridge(g,x,y,w=108){
  const {box,line}=g;
  for(let k=0;k<=w;k+=36){box(x+k-4,y+1,9,24,'#887974');box(x+k-2,y+1,6,24,stone);box(x+k-6,y,13,4,ink)}
  for(let k=0;k<w;k+=18){
   line(x+k,y,x+k+9,y-15,deep,3);line(x+k+9,y-15,x+k+18,y,deep,3);
   line(x+k,y,x+k+9,y-15,mint);line(x+k+9,y-15,x+k+18,y,mint)
  }
  box(x,y-16,w,2,deep);box(x,y-16,w,1,mint);
  box(x-3,y-3,w+6,6,dark);box(x-3,y-3,w+6,2,green);box(x-3,y-1,w+6,1,gold)
 }
 function signal(g,x,y,turn){
  const {box,dot,line,glow}=g;
  rect(g,x-3,y,7,56,cream);for(let i=0;i<3;i++)box(x-2,y+8+14*i,5,6,ink);
  rect(g,x-6,y-9,13,19,dark);dot(x,y,11,11,ink);dot(x,y,8,8,turn?red:mint);dot(x-2,y-2,3,3,cream);
  if(turn)glow(x,y,21,'#ff573783');
  line(x-2,y+6,x+(turn?23:18),y+(turn?6:-11),ink,6);line(x-1,y+7,x+(turn?22:17),y+(turn?7:-10),red,4)
 }
 const portraits=[
  g=>{g.dot(15,16,13,13,ink);g.dot(15,16,12,12,orange);g.dot(15,15,10,10,gold);g.box(14,9,3,14,clay);g.box(11,21,10,2,clay);g.line(11,12,15,9,clay,2);g.star(24,6,cream,2)},
  g=>{rect(g,4,4,23,22,cream);rect(g,2,10,27,18,wine);g.line(3,11,15,20,orange);g.line(15,20,27,11,orange);g.dot(15,20,3,3,gold);g.pt(15,20,wine);g.box(7,6,12,2,blue)},
  g=>{g.wire(2,4,29,2,15,ink);for(const [x,y,col] of [[3,7,red],[14,14,cream],[22,8,mint]]){rect(g,x,y,8,13,col);g.box(x+2,y+3,4,1,ink);g.box(x+2,y+5,4,1,ink);g.dot(x+3,y+1,1,1,ink)}},
  g=>{g.line(5,23,17,11,ink,7);g.line(6,24,18,12,green,5);g.line(6,23,19,10,mint);g.poly(bone,[2,31,5,23,10,28]);g.box(2,28,3,3,ink);for(let i=0;i<4;i++)g.dot(19+3*i,9-2*i,4-i%2,3,cream)},
  g=>{g.box(0,22,32,10,blue);bridge(g,-4,23,36);g.dot(12,5,5,3,cream);g.dot(19,4,4,3,cream)},
  g=>{g.box(0,0,32,13,pale);g.box(0,23,32,9,leaf);coach(g,2,8,32);g.dot(4,23,1,1,red)},
  g=>{g.box(0,18,32,14,leaf);g.wire(0,5,30,2,11,cream);g.wire(0,8,30,5,11,ink);for(let x=3;x<30;x+=7)rect(g,x,6+Math.round(Math.sin(x/10)*10),4,11,cream)},
  g=>{for(let k of [8,20]){g.line(-1,k,30,k-4,ink,2);g.line(-1,k+6,30,k+2,ink,2);for(let j=3;j<31;j+=5)g.box(j,k-Math.floor(j/7)-2,2,11,clay)}},
  g=>{g.dot(26,24,17,17,clay);g.dot(26,24,12,13,ink);signal(g,10,12,true)},
  g=>{g.box(0,3,32,6,deep);g.dot(17,15,11,13,ink);g.dot(17,15,9,11,gold);g.dot(17,15,6,8,blue);g.line(12,7,16,5,cream,2)},
  g=>{for(let k=0;k<6;k++){g.box(1+k*5,2,6,25+k%3,ink);g.box(2+k*5,3,4,23+k%3,k%2?blue:pale);g.pt(1+k*5,30-k%3,ink)}g.wire(1,11,28,11,4,gold)},
  g=>{g.dot(16,17,14,12,blue);g.dot(16,16,13,11,cream);for(let i=0;i<8;i++)g.dot(16+Math.round(6*Math.cos(i*.7854)),16+Math.round(5*Math.sin(i*.7854)),3,3,red);g.star(16,16,gold,3)}
 ];
 [A,B,C,D].forEach((who,i)=>Q.people[who].avatars.forEach((name,j)=>Q.portrait(name.slice(5),portraits[i*3+j])));


 const heights=['西站','低桥','下闸','翻灯','高桥','纸厂'];
 const corners=['靠江','靠山'];
 const layers=new WeakMap();
 function away(t){return 28*Math.min(12,t,30-t)}
 function lift(t){return Math.max(0,Math.min(1,(t-18)/8))}
 function plate(g,x,y,name,color=deep){
  const {box,ctx}=g,n=name.length,w=n*12+12;
  box(x-w/2-1,y-1,w+2,17,ink);box(x-w/2,y,w,15,cream);box(x-w/2+1,y+1,w-2,13,color);
  ctx.save();ctx.fillStyle='#fffddc';ctx.font='bold 11px Microsoft YaHei, sans-serif';ctx.textAlign='center';ctx.fillText(name,x,y+11);ctx.restore()
 }
 function house(g,x,y,w,h,roof=clay){
  const {box,poly}=g;box(x,y,w,h,stone);box(x+1,y,w-4,h,cream);
  poly(wine,[x-4,y+3,x+5,y-6,x+w-3,y-6,x+w+3,y+3]);box(x-2,y,w+5,2,roof);
  for(let j=0;j<Math.floor((w-3)/11);j++){box(x+4+j*11,y+6,7,8,ink);box(x+5+j*11,y+6,2,7,blue);box(x+8+j*11,y+6,2,7,green)}
 }
 function grove(g,x,y,z,k){
  const {box,dot}=g;
  box(x-1,y-z,3,z,wine);dot(x,y-z-2,Math.floor(z*.55),Math.floor(z*.8),k?deep:green);
  dot(x+2,y-z-6,Math.floor(z*.43),Math.floor(z*.6),k?green:leaf);
  box(x+1,y-z-9,4,2,k?mint:'#cdd978');box(x-5,y-z-5,4,2,leaf)
 }
 function scenery(g,side){
  const {box,dot,grad,poly,pt,line,glow}=g;
  grad(0,144,side?'#527f92':'#4080b0',side?'#a2d4d1':'#8cdcca','#fff4b9','#efd6a0');
  if(!side){glow(230,38,35,'#ffe9a3cf');dot(230,38,12,12,'#fff4c5')}
  for(let j=0;j<5;j++){
   const x=(j*89+54)%320,y=18+(j*13)%22;
   for(let i=0;i<8;i++){const sz=9-Math.abs(i-3);dot(x-26+i*9,y+(i%3===0?0:4),sz+6,sz,cream);dot(x-26+i*9,y+5,sz+6,sz,'#f1d3b8')}
   box(x-50,y+11,101,2,'#a2d3d0');box(x+6,y+2,22,1,'#fffdde')
  }
  for(let j=0;j<2;j++)for(let i=0;i<320;i++){
   let y=Math.round(50+9*j+8*Math.cos((i+67*j)/24)+4*Math.sin(i/9)+2*Math.sin(i/3));
   box(i,y,1,116-y,j?'#588d93':'#8cb1af')
  }
  if(!side){
   for(let i=0;i<29;i++){
    const x=i*12,y=63+(i*7)%11;
    box(x,y,11,81-y,'#919b95');box(x+3,y-2,5,3,'#ab998a');
    for(let k=0;k<3;k++)box(x+1+k*3,y+2,2,3,k%2?cream:deep)
   }
   grad(78,55,'#cfe5cc','#68a5b9','#477d8d');for(let k=0;k<120;k++)box(k*67%320,78+(k*k+9*k)%47,k%11+3,1,k%2?'#fef3c879':'#3f69876b');
   const X=203;poly(ink,[X-15,89,X+14,89,X+7,93,X-10,93]);box(X-8,85,12,4,cream);box(X-10,84,14,2,red);line(X-3,84,X-3,77,ink)
  }else{
   for(let j=0;j<27;j++)grove(g,j*14,90+(j*3)%7,8+(j*7)%14,1);
   for(let j=0;j<5;j++){const y=82+j*9;box(0,y,320,10,['#b1c163','#698c58','#d2c267','#8aaf74','#bd9156'][j]);line(0,y,319,y-4,green)}
  }
  for(let k=0;k<6;k++)pt(34+k*41,24+(k*7)%23,cream)
 }
 function platform(g,x,y,end){
  const {line,box,dot,poly}=g;
  for(let j=0;j<(end?3:2);j++)house(g,x-94+j*61,y-34-j%2*6,62,37+j%2*6,j%2?clay:wine);
  box(x-124,y-8,246,36,'#807773');box(x-124,y-8,246,6,bone);box(x-116,y-3,228,2,ink);
  for(let i=0;i<12;i++)box(x-111+i*19,y-7,10,1,orange);
  for(let j of [-69,39]){box(x+j,y-54,5,44,dark);box(x+j+1,y-54,2,44,mint);line(x+j,y-42,x+j+12,y-53,deep,2);line(x+j,y-43,x+j-10,y-54,deep,2)}
  poly(deep,[x-99,y-51,x-81,y-63,x+61,y-63,x+76,y-51]);box(x-96,y-51,175,3,green);box(x-96,y-48,175,2,ink);
  plate(g,x-5,y-48,end?'纸厂':'栖川西');
  if(end){
   const u=x-7;rect(g,u-16,y-31,32,22,clay);rect(g,u-14,y-29,28,8,gold);rect(g,u-10,y-19,20,6,wine);
   box(u-6,y-16,12,4,cream);box(u-2,y-15,6,1,orange);
   for(let j=0;j<4;j++){dot(u-11+j*7,y-25,2,2,[red,blue,cream,deep][j]);box(u-14+j*7,y-25,2,1,wine)}
   line(x+12,y-12,x+12,y-22,green);line(x+12,y-22,x+29,y-22,green);
   plate(g,x+66,y-29,'旧票换糖',wine)
  }else{
   rect(g,x-48,y-27,37,10,deep);box(x-46,y-17,3,9,ink);box(x-16,y-17,3,9,ink);rect(g,x+8,y-23,17,14,clay);rect(g,x+13,y-26,9,6,stone);box(x+10,y-19,12,2,cream)
  }
  for(let j=0;j<2;j++){
   const X=x-54+j*25,Y=y-11;box(X-2,Y-12,5,13,ink);box(X-4,Y-15,9,9,j?red:blue);dot(X,Y-18,4,4,ink);box(X-2,Y-18,6,4,'#ffb98e');box(X,Y-17,1,1,ink);box(X-4,Y-21,10,2,j?blue:gold)
  }
 }


 function draw(c,t,side,bare=false){
  let layer=layers.get(c);
  if(!layer||layer.side!==side){
   const bg=art(null,320,144);scenery(bg,side);
   layer={g:art(c,320,144),side,bg:bg.c};layers.set(c,layer)
  }
  const g=layer.g,{ctx,dot,box,wire,poly,pt,line,star}=g;
  ctx.drawImage(layer.bg,0,0);
  const left=side?-1:1,b=away(t),h=lift(t),X=(loc,speed=1)=>160+Math.round((loc-b)*left*speed);
  const Y=98+Math.round(35*h);
  for(let j=0;j<3;j++){let x=(320+93*j+Math.round(-b*.14*left))%320;const y=23+Math.round(4*Math.sin(j*3+t*.61))+5*j;line(x,y,x+3,y+1,ink);line(x+3,y+1,x+7,y-1,ink)}
  if(!side){
   const x=X(168,.8);
   for(let k=-2;k<=1;k++)house(g,x+52*k-19,Y+4,52,25,k%2?clay:plum);
   furnace(g,x+25,Y-54);
   bridge(g,x-91,Y-13,108);
   if(h>.35){dot(x+25,Y-55,11,4,cream);dot(x+25,Y-55,8,3,plum);
    for(let i=0;i<5;i++)line(x+23,Y-56,x+16+i*4,Y-68+(i%2)*5,leaf,2)}
   const k=X(335,.86);
   for(let j=0;j<3;j++)grove(g,k-45+j*35,107,12+j*3,0);
   box(k-8,51,15,58,'#dfbb79');box(k-11,48,22,6,wine);dot(k,48,10,5,bone);box(k-17,41,34,9,clay);poly(wine,[k-20,42,k,34,k+20,42]);box(k,23,1,13,ink);box(k,24,10,5,red);
   for(let j=0;j<4;j++){const angle=t*.5+j*Math.PI/2;line(k,54,k+Math.cos(angle)*25,54+Math.sin(angle)*25,ink,2);line(k+Math.cos(angle)*10,54+Math.sin(angle)*10,k+Math.cos(angle)*24,54+Math.sin(angle)*24,cream,3)}
   dot(k,54,3,3,plum);dot(k,54,1,1,cream);
   if(t<=11.9)platform(g,X(-26,1.38),111,false);
   if(t>18){for(let j=0;j<5;j++)house(g,X(-76+j*28,1),76+Math.abs(j-2)*5,26,37,j%2?clay:deep)}
   if(t>=24){
    const z=X(0,1.4);box(z-46,61,3,49,ink);plate(g,z-45,59,'纸厂',green)
   }
  }else{
   const x=X(173,.89);
   for(let k=0;k<3;k++){house(g,x-67+40*k,82-10*k,44,28,clay);grove(g,x-58+41*k,99-9*k,11,0)}
   const p=X(336,1.18);
   for(let j=-2;j<=2;j++)grove(g,p-2+j*38,99,18-j%2*6,1);
   box(p-99,96,197,16,stone);box(p-99,97,197,4,cream);
   box(p-36,39,4,63,ink);box(p-75,39,4,63,ink);plate(g,p-54,38,'磨盘台',green);
   const a=p+30;coach(g,a-3,78,64);signal(g,a-11,45,t>=14.5);
   box(a-4,81,5,13,deep);dot(a-2,88,3,3,t>=14.5?red:cream);
   if(t>=18){
    const u=X(0,1.3);
    for(let j=0;j<4;j++){rect(g,u-85+25*j,34+j*4,18,53,clay);box(u-85+25*j,40+j*4,18,5,cream)}
    platform(g,u,112,true)
   }else for(let j=-2;j<=1;j++)grove(g,X(j*38,1.35),112,28+(j+3)*2,j%2?1:0);
   const d=X(134,1.33);wire(d-41,66,d+35,60,7,deep);box(d-43,65,3,43,ink);box(d+35,57,3,53,ink);
   for(let j=0;j<5;j++){const y=67+Math.round(Math.sin(j*.9)*3);box(d-36+j*13,y,9,17+j%3,[cream,blue,gold,red,mint][j]);box(d-36+j*13,y+2,9,1,cream)}
  }
  const poles=[-202,-96,61,123,229,272,401,527];
  for(let j=0;j<poles.length-1;j++){
   const x=X(poles[j],1.65),other=X(poles[j+1],1.65);if(Math.max(x,other)<0||Math.min(x,other)>320)continue;
   if(x>-5&&x<325){box(x,11,4,112,ink);box(x+2,11,2,112,'#836663');box(x-6,18,19,2,ink);box(x+2,38,2,9,bone)}
   const lo=Math.min(x,other),hi=Math.max(x,other);
   wire(lo,13,hi,13,Math.round((hi-lo)/12),dark);wire(lo,20,hi,20,Math.round((hi-lo)/17),dark)
  }
  box(0,112,320,17,'#957363');box(0,112,320,1,ink);
  for(let j=-1;j<50;j++)box(X(j*12,1.68),113,8,15,'#5d4752');
  box(0,114,320,2,'#c8ad94');box(0,119,320,2,'#f3c3a4');box(0,121,320,2,'#573d52');
  for(let j=-2;j<20;j++){
   let x=X(j*38+24,2);if(x<-30||x>340)continue;
   for(let k=0;k<8;k++){const y=120+(k*k+j*9)%6;line(x+k*4,y+6,x+k*4-2,y-(k+4*j+5)%7,[leaf,deep,'#c6c664'][k%3],2)}
  }
  for(let i=0;i<21;i++)box((i*59+303+Math.round(-b*left*2.2))%340,124+i%6,i%13+3,1,bone);
  if(bare){box(0,129,320,15,ink);box(0,131,320,2,green);return}
  for(let j=0;j<2;j++){
   const sign=j?-1:1,x=j?319:0;
   for(let k=0;k<4;k++){
    const a=x+sign*(27-6*k);poly(k%2?blue:'#285480',[x,0,a,0,x+sign*(12-3*k),75,a,131,x,131]);
    line(a,0,x+sign*(13-3*k),74,k%2?blue:pale);line(x+sign*(13-3*k),75,a,131,blue)
   }
   box(x,70,sign*19,5,ink);box(x,71,sign*17,2,gold);dot(x+sign*16,74,2,2,cream)
  }
  box(0,0,320,8,dark);box(0,9,320,1,cream);box(0,3,320,2,green);
  box(0,128,320,16,dark);box(0,130,320,3,green);box(0,131,320,1,mint);
  for(let x of [59,255]){rect(g,x-4,124,12,11,stone);box(x,126,4,5,ink);box(x,126,3,1,cream)}
  for(let x of [41,125,243]){line(x,119,x+40,12,'#fff7d536',2);line(x+6,119,x+46,12,'#fff7d536')}
 }
 Q.covers.trnWindow=()=>Q.coverCanvas('data-trn-pair="window"',320,144);
 Q.covers.trnStamps=()=>Q.coverCanvas('data-trn-pair="paper"',320,144);


 const tracks=[
  {name:F,old:'pcdPair-3',title:'邮票上的绿桥',want:'给我低处那张。朝江看，绿桥还没变成一道细线。',side:0,t:6,letter:'这下能补齐齿孔了。矮的贴左边，高的贴右边。爷爷你看，整座桥都装进去了。'},
  {name:K,old:'ktfPress-7',title:'翻红的灯',want:'车停在磨盘台，靠山。等那一小点由白变红再拍。',side:1,t:17,letter:'就是它。旧车灯剩下的半块给了孩子，这一个晚上，我们俩的纸车都有了尾巴。'},
  {name:L,old:'labPress-2',title:'换糖的小口',want:'到头了先别走。纸厂月台靠山，红木头匣子上有个换糖的小口。',side:1,t:30,letter:'攒了三盒车票，最早的那张齿眼还是歪的。老董说他能认出来，我把票举起来，真的有光从洞里钻出来。'}
 ];
 const fixed=(t,lo=0,hi=30)=>Number.isFinite(t)?Math.max(lo,Math.min(hi,Math.round(t*10)/10)):lo;
 const ticket=o=>o&&[0,1].includes(o.side)&&fixed(o.t)===o.t?{side:o.side,t:o.t}:null;
 function matches(t,i){
  if(!t||t.side!==(tracks[i]?.side||0))return false;
  return i===1?t.t>=14.5&&t.t<=18:i===2?t.t>=28.4:Math.abs(t.t-(i===3?24:6))<=1.6
 }
 const index=x=>Number.isInteger(x)&&x>=0&&x<3?x:0;
 function read(){
  const d=S.guest?{}:S.tasks.trn||{};
  const booked=tracks.map((row,i)=>{const snap=ticket(d.booked?.[i]);return matches(snap,i)?snap:null});
  const high=ticket(d.high);
  return {side:d.side===1?1:0,t:fixed(d.t),shot:ticket(d.shot),to:index(d.to),booked,
    high:booked[0]&&matches(high,3)?high:null,done:!!(d.done&&booked[0]&&matches(high,3))}
 }
 tracks.forEach(({name,old,title},i)=>Q.echoPlace(name,t=>matches(ticket(t.trn?.booked?.[i]),i),old,title+' · 车票背面有新话'));
 Q.echoPlace(B,t=>!!t.trn?.done,'trnAsk','拿两张烟囱换一节纸车厢');
 const locations=['栖川西 · 出站','旧窑 · 桥边','磨盘台 · 刚停','磨盘台 · 再开','旧窑 · 高处','纸厂 · 到站'];
 const format=t=>'00:'+String(Math.floor(t)).padStart(2,'0')+'.'+Math.round((t%1)*10);
 function where(t,side){
  if(t<3)return side?'山坡 · 树梢':'栖川西 · 月台';
  if(t<9)return side?'茶坡 · 晾衣绳':'窑边 · 低处的绿桥';
  if(t<12)return '磨盘台 · 进站';
  if(t<=18)return side?'磨盘台 · 车尾的'+(t>=14.5?'红灯':'白牌'):'磨盘台 · 江边的风车';
  if(t<21)return '磨盘台 · 离站';
  if(t<27)return side?'回过茶坡':'窑边 · 高处的烟囱口';
  return side?'纸厂 · 旧票换糖':'纸厂 · 对岸的屋顶'
 }
 function exposure(t,side){
  if(!side&&matches({t,side},0))return '老砖窑露出整截白边，绿铁桥在下头。';
  if(!side&&matches({t,side},3))return '烟囱里面的草看清了，桥比刚才低一大截。';
  if(side&&matches({t,side},1))return '靠山的尾牌翻红了，车还停在原地。';
  if(side&&matches({t,side},2))return '月台上老董的糖箱，看清了取糖口。';
  if(side&&t>=12&&t<14.5)return '小红牌还背着身，再等两秒。';
  if(t<3)return '行李在头上，棉布帘子挡住了半扇窗。';
  return where(t,side)+'。窗外的树影在票根上落了一道印。'
 }
 function stampCanvas(c,decor=false){
  const g=art(c,320,144),{box,dot,ctx,line}=g;
  box(0,0,320,144,'#143e46');
  for(let j=0;j<2;j++){
   const x=10+j*155;
   box(x,9,143,126,cream);
   for(let i=0;i<18;i++)for(let y of [9,135])dot(x+4+i*8,y,2,2,'#143e46');
   for(let i=1;i<16;i++)for(let u of [0,142])dot(x+u,8+i*8,2,2,'#143e46');
   const pic=document.createElement('canvas');draw(pic,j?24:6,0,true);
   ctx.drawImage(pic,74,12,171,119,x+7,16,129,90);
   if(decor){coach(g,x+41,87,j?61:81);plate(g,x+71,110,j?'纸厂':'栖川西');dot(x+114,116,8,8,red);line(x+110,115,x+118,115,cream);line(x+110,118,x+118,118,cream)}
   else plate(g,x+71,110,j?'九点廿七分':'九点十四分')
  }
 }
 function shotCard(shot,caption){
  if(!shot)return '';
  return `<div class="trn-slip"><canvas width="320" height="144" data-trn-time="${shot.t}" data-side="${shot.side}" role="img" aria-label="${exposure(shot.t,shot.side)}"></canvas>
   <span>${caption}<small>${format(shot.t)} · ${corners[shot.side]} · ${where(shot.t,shot.side)}</small></span></div>`
 }
 const tone=()=>reduce||S.quiet;
 function frame(c,d){
  draw(c,d.t,d.side);
  c.setAttribute('aria-label',corners[d.side]+' · '+exposure(d.t,d.side))
 }


 function files(d){
  const m=tracks[d.to],active=d.shot,fold=!!d.booked[0],ready=d.high&&fold;
  return `<div class="trn-tasks"><div class="trn-row">${tracks.map((r,k)=>b('trnTo',(d.booked[k]?'✓ ':'')+r.name,k,'trn-b','aria-pressed="'+(k===d.to)+'"')).join('')}</div>
    <div class="trn-ticket"><div><b>${m.title}</b><p>${m.want}</p>
    <div class="trn-row">${b('trnGive','把这张给'+m.name,'','trn-yellow')+a(m.old,d.booked[d.to]?'翻回话':'读旧楼')}</div></div>
    ${active?shotCard(active,'刚拍的'):'<div class="trn-blank">空票夹<br>换边，挑一段，拍一张。</div>'}</div>
    <details class="trn-hint"><summary>哪一站能拍到？</summary>${['先选靠江，再点「低桥」。要看齐整的烟囱白边。','选靠山，停到「翻灯」这一段。尾牌翻成红的就拍。','先换靠山，点到最后一格「纸厂」。'][d.to]}</details>
    ${fold?`<div class="trn-compare"><strong>小枕木夹带一张便条</strong>
    ${d.done?`<p>横线一上一下，我终于画得出这段回头路了。</p>${a('trnAsk','看桌上的小火车') }`:
      `<p>我想把两张烟囱并着放。在靠江的窗边拍一张从高处看见草的，好吗？</p>
        ${!ready?b('trnKeep','夹上第二张','','trn-b'):''} ${a('trnPlan','读时刻表和折页')}</div>`}
     ${d.done?'</div>':''}
     <div class="trn-folder">${shotCard(d.booked[0],'第一张')+shotCard(d.high,'第二张')}</div>
     ${ready&&!d.done?`<div class="trn-quiz"><b>为什么仍是靠江的窗，车尾却跑到了前头？</b><div class="trn-row">${['整列车绕了一个圈','在磨盘台换了行车方向','人换到了另一扇窗'].map((s,i)=>b('trnAnswer',s,i,'trn-b')).join('')}</div></div>`:''}`:''}
    ${d.booked.some(Boolean)?`<div class="trn-row trn-letter">票夹里 ${tracks.map((r,i)=>d.booked[i]?a(r.old,r.title):'').join(' ')}</div>`:''}
   </div>`
 }
 function booth(d){
  return `<section class="trn" aria-label="上山线车窗"><header><b>榆钱线 · 开放日</b><span>栖川西　⇄　纸厂</span></header>
   <div class="trn-look"><canvas width="320" height="144" data-trn-watch role="img" aria-label="山线小火车的车窗"></canvas>
    <div class="trn-meter"><output>${format(d.t)}</output><span>${where(d.t,d.side)}</span></div></div>
    ${S.guest?'<small>小枕木供图 · 资料室藏车窗画卷</small>':`<div class="trn-range">${b('trnStep','−1 秒',-1,'trn-b')}<input aria-label="车窗片段时间，秒" type="range" min="0" max="30" step=".1" value="${d.t}">${b('trnStep','＋1 秒',1,'trn-b')}</div>
    <div class="trn-row trn-stops">${heights.map((name,i)=>b('trnSkip',name,i,'trn-b','title="'+locations[i]+'"')).join('')}</div>
    <div class="trn-row trn-bar">${corners.map((t,i)=>b('trnSide',t,i,'trn-b','aria-pressed="'+(d.side===i)+'"')).join('')}
     ${b('trnPlay',tone()?'下一段':'开车','','trn-b','aria-pressed="false"')+b('trnShot','拍一张','','trn-yellow')}</div>
    <p class="trn-msg" role="status">${d.shot?'票夹里 · '+exposure(d.shot.t,d.shot.side):'沿线有三个老朋友托你拍照。拖进度条或点站名就能换一段。'}</p>
    ${files(d)}`}
   </section>`
 }
 function block(r){
  if(r.id==='trnRide')return booth(read());
  if(r.id==='trnWindow'||r.id==='trnStamps'){
   const fold=r.id==='trnStamps';
   return `<figure class="trn-stamps"><canvas width="320" height="144" role="img" aria-label="同一扇窗，两张${fold?'自制小火车票':'砖窑的照片'}" data-trn-pair="${fold?'paper':'window'}"></canvas>
    <figcaption>${fold?'孩子们给模型做的纸票，剪下两枚可以拼起来。':'第一张隔着桥看见白边，第二张看进了窑顶。'}　${a('trnRide','找一扇窗试试')}</figcaption></figure>`
  }
  if(S.guest||!S.tasks.trn)return '';
  const n=tracks.findIndex(m=>m.old===r.id);
  if(n<0&&r.id!=='trnAsk')return '';
  const s=read();
  if(n>=0&&s.booked[n]){
   const row=tracks[n];return `<div class="trn-letter trn-reply">${shotCard(s.booked[n],row.title)}
    <div><b>${row.name} · 票背上写</b><p>${row.letter}</p>${a('trnRide','回车上再坐一会儿')}</div></div>`
  }
  if(r.id==='trnAsk'&&s.done)return `<aside class="trn-reply"><canvas width="320" height="144" role="img" aria-label="一高一低的两节绿车拼成了纸票" data-trn-pair="paper"></canvas>
   <div><b>小枕木 · 后窗开到前头了</b><p>到了尽头，机车把我们往回推，走高处那条线。我弟弟总算肯承认，橡皮不用抬起来，我也用不着。送你两节纸车厢。</p>${a('trnRide','翻我的车票夹') }</div></aside>`;
  return ''
 }
 let stage;
 function save(j){if(j.owner===S&&!S.guest){S.tasks.trn=j.d;persist()}}
 function paint(j){
  const {d,screen,root,range}=j;
  frame(screen,d);range.value=String(d.t);
  const name=where(d.t,d.side);
  root.querySelector('.trn-meter output').textContent=format(d.t);
  root.querySelector('.trn-meter span').textContent=name;
  range.setAttribute('aria-valuetext',format(d.t)+' '+name);
  for(const s of root.querySelectorAll('[data-act=trnSkip]'))s.setAttribute('aria-pressed',String(+s.dataset.val===Math.round(d.t/6)));
  for(const s of root.querySelectorAll('[data-act=trnSide]'))s.setAttribute('aria-pressed',String(+s.dataset.val===d.side))
 }
 function stop(j){
  cancelAnimationFrame(j.raf);j.raf=0;
  j.go.textContent=tone()?'下一段':j.d.t>=30?'再坐一次':j.d.t?'继续开':'开车';j.go.setAttribute('aria-pressed','false')
 }
 function leave(){
  if(stage){if(stage.raf)stop(stage);stage=null}
 }
 function drive(j){
  if(j.raf){stop(j);save(j);return}
  if(tone()){j.d.t=j.d.t>=30?0:Math.min(30,(1+Math.floor(j.d.t/6))*6);paint(j);save(j);return}
  if(j.d.t>=30)j.d.t=0;
  S.tasks.trn=j.d;
  j.go.textContent='停一下';j.go.setAttribute('aria-pressed','true');
  const start=performance.now()-1000*j.d.t;
  function tick(now){
   if(j!==stage)return;
   if(S.hidden||S.guest||dlg.open||document.hidden||tone()||here().id!=='trnRide'){stop(j);save(j);return}
   const t=fixed((now-start)/1000);
   if(j.d.t!==t){
    j.d.t=t;paint(j);
    if(t===30){stop(j);save(j);j.say.textContent='纸厂站到了。箱子在靠山这面。';return}
    if(Number.isInteger(t)&&t%3===0)save(j)
   }
   j.raf=requestAnimationFrame(tick)
  }
  j.raf=requestAnimationFrame(tick)
 }


 function hydrate(el){
  for(const c of el.querySelectorAll('[data-trn-pair]'))stampCanvas(c,c.dataset.trnPair==='paper');
  for(const c of el.querySelectorAll('canvas[data-trn-time]'))draw(c,+c.dataset.trnTime,+c.dataset.side,true);
  const screen=el.querySelector('canvas[data-trn-watch]');if(!screen)return;
  const d=read();frame(screen,d);if(S.guest)return;
  const root=screen.closest('.trn'),range=root.querySelector('input');
  const j=stage={d,owner:S,root,range,screen,go:root.querySelector('[data-act=trnPlay]'),raf:0,say:root.querySelector('.trn-msg')};
  range.oninput=()=>{
   stop(j);j.d.t=fixed(+range.value);paint(j);j.say.textContent=exposure(d.t,d.side);S.tasks.trn=d
  };
  range.onchange=()=>save(j);
  root.onkeydown=e=>{
   if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.repeat||e.target===range)return;
   if(e.key==='Escape'&&j.raf){stop(j);save(j);e.preventDefault();e.stopPropagation()}
  };
  stop(j);paint(j)
 }
 function action(k,val){
  if(!k.startsWith('trn')||S.guest||!stage||here().id!=='trnRide')return false;
  const j=stage,{d}=j,i=+val;
  if(k==='trnPlay'){drive(j);return true}
  if(k==='trnSide'){d.side=i===1?1:0;paint(j);save(j);j.say.textContent=exposure(d.t,d.side);return true}
  stop(j);
  let msg='',chosen=k,selection=val;
  switch(k){
   case 'trnStep':case 'trnSkip':
    d.t=fixed(k==='trnStep'?d.t+i:i*6);paint(j);save(j);j.say.textContent=exposure(d.t,d.side);return true;
   case 'trnShot':
    Q.audio?.camera?.();d.shot={t:d.t,side:d.side};
    msg='拍下来了 · '+exposure(d.t,d.side);break;
   case 'trnTo':d.to=index(i);msg=tracks[d.to].want;break;
   case 'trnGive':{
    const r=tracks[d.to];
    if(!d.shot)msg='先在窗边拍一张，把照片插进票夹。';
    else if(!matches(d.shot,d.to)){
     msg=(d.shot.side!==r.side?'往另一面窗看看。':d.shot.t<r.t?'这张拍早了。':'已经过了那一段。')+r.want;
    }else{
     d.booked[d.to]={...d.shot};msg=r.name+'在旧帖上写了话。点「翻回话」看看。'
    }
    break
   }
   case 'trnKeep':
    if(matches(d.shot,3)){
     d.high={...d.shot};msg='把两张并着看。车上没换座，桥的位置却变了。';chosen='trnAnswer';selection=0
    }else msg='第二张还没对上。过了磨盘台，靠江，到「高桥」时再按快门。';
    break;
   case 'trnAnswer':
    if(!d.high||!d.booked[0])return true;
    if(i===1){d.done=true;msg='机车在磨盘台朝另一头开，原来最后一排的人先上了山。小枕木寄来两节纸车。';chosen='trnTo';selection=0}
    else msg=i===0?'磨盘台前面就是尽头。翻一下折页，纸盒子立起来，两条路还连得成圈吗？':'两张都能看见江，都是同一侧的窗。手指沿着折页的路走走看。';
    break;
   default:return false
  }
  save(j);refresh();if(!stage)return true;
  stage.say.textContent=msg;
  const target=paper.querySelector('[data-act="'+chosen+'"][data-val="'+selection+'"]');
  if(target)target.focus({preventScroll:true});
  if(k==='trnGive'||k==='trnAnswer'||k==='trnKeep')notify(msg);
  return true
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&stage?.raf){stop(stage);save(stage)}});
 Q.modules.push({block,hydrate,action,leave})
})();