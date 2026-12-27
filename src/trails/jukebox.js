// 江面电台 03 号乙面。歌单和点播单只留在值班席。
(()=>{
 'use strict';
 const J='小茶船',H='风箱扣',K='唱针蜗牛',C='电波糖',Z='半勺醋',Y='耳机棉',N='九号窗',M='小半卷',L='修琴佬';
 function thread(id,site,title,author,at,body,opts){
  Q.page(id,site,title,author,at,body,opts);
  return (who,time,text,links=[])=>Q.reply(id,who||author,time,text,{links})
 }
 const joint=(id,to,name)=>(Q.more[id]??=[]).push([to,name]);
 Q.people[J]={id:'jukTea',ico:'star',hobby:'收冷饮票，给客人多加一片柠檬',online:'晚班的茶渣都倒了才开',sig:'放碟子的时候，听见叮就好松手了。',friends:[H,K,Z,N],avatars:['2009 红漆小托盘','2012 薄荷柠檬水','2022 三颗小砂糖']};
 Q.people[H]={id:'jukKey',ico:'ship',hobby:'拉旧琴，教人绕过桌脚跳舞',online:'等我把琴收小一点',sig:'借我半首，学会了叫你。',friends:[J,K,L,'半张谱'],avatars:['2009 红风箱','2011 露脚趾的布鞋','2021 摇摆练习单']};
 Q.people[K]={id:'jukSpin',ico:'image',hobby:'拆修唱机，捡各式各样的橡胶脚',online:'隔壁老伯关掉收音机以后',sig:'圆心不准的话，一圈一圈都是坡。',friends:[J,H,Y,'空车灯'],avatars:['2009 叶子上的慢指针','2017 半圈皮带','2023 金色调平脚']};
 Q.doorbell.jukTea=['先放那儿。托盘边刚好空出一个位置，我去擦干净了给你摆上。','上头放过什么？','四个杯子装一壶茶，端到隔壁变成了五个。我后来才看清楚，最底下叠着个自己的。','jukPair-4','端桌子那次才叫热闹'];
 Q.doorbell.jukKey=['给我作个伴好不好？你从门边走到窗边，听见我弹错了就往回走。','一共走了几趟？','半趟。你那双鞋一响，底下的小孩就跟着拍手。我忘记下面该接哪几小节了。','jukShoe-5','瞧这只先起步的鞋'];
 Q.doorbell.jukSpin=['你踩上来的时候钟摆往左偏了一格。这间屋子原来大半是在木板上搭起来的。','我往右挪一点？','成，气泡在中间了。你等我拿粉笔把脚印画上，下回唱片跳针，就照这两个圈站。','jukFlat-3','气泡也上过一天班'];
 const cups=thread('jukTea','home','红托盘头一回出门就进错了屋',J,'2009-05-16 14:33',
 '隔壁舞厅借地方，我去送两杯橘子水。听见门里有人喊进，推开一看，十几双手举着碟子等我。手艺学到家，只差搭档手上的杯子没来。',{skin:'lemon',tags:'冷饮厅 托盘 舞厅 茶杯 走错门'});
 cups(H,'2009-05-16 14:47','教你一个人站着也能跳的办法。看我右脚，别看镜子里的。');
 cups('','2009-05-16 14:59','那你先把右边裤管卷一点。');
 cups('','2010-05-22 09:10','托盘把手竖着穿过一条划痕。去年那会儿我十二岁，穿着旧校服，把门把手撞进去了。');
 cups(N,'2011-10-08 14:16','你家还在教端茶吗？想学怎么空出一只手来开门。');
 cups('','2011-10-08 17:18','跟你一样忙的时候，我妈拿背顶开。她进去前，门里能先看见围裙上两条带子。');
 cups('','2012-07-11 21:15','帮人照看一天冷饮柜，喝掉四杯自己做的薄荷水，一片柠檬让我的勺子按到天黑。');
 cups('','2017-04-04 14:00','把老店的价目表送到隔壁去了。原来下面还有一行字，不长，从右往左看。');
 cups('','2022-09-11 20:43','妈来新店喝茶。进来头一句就是，你这推拉门叫我往哪儿靠。我给她的茶碟里放了三块方糖。');
 const key=thread('jukKey','home','学琴头三天，先背着到街口买两趟葱',H,'2009-05-18 17:57',
 '爸说琴要背惯，我来回走了两趟，肩膀上各有条红印。歇好摘下琴准备拉，抱手里居然没轻多少。我把琴箱也拎起来，好家伙，底下还压着整整一棵大白菜。',{skin:'sea',tags:'手风琴 琴箱 大白菜 肩带'});
 key(J,'2009-05-18 18:03','葱呢？我们锅里就差一把。');
 key('','2009-05-18 18:29','琴带捆不紧，我生怕把转弯那里碰坏了，第二趟还是忘记买。');
 key(L,'2009-05-18 18:34','来我这里换条带子吧，顺手给你在箱子内衬绣个葱。');
 key('','2011-11-16 21:13','演出回来手指头没事，右脚大拇指顶破了鞋。我爸在台下笑得眼睛只剩下一条了。');
 key('','2012-07-12 17:31','今儿我拉，爸去卖夜宵。换不过来，他刚才嫌我拉得太快，拿葱打拍。');
 key('','2018-06-03 22:09','爸不肯教我卖馄饨，但我已经学会了一招，最后两个一块下，别让人家落单。');
 key('','2021-11-16 20:07','今早刚写完练习单，窗台上有五根已经切了头的葱，间隔齐齐的。我拿一根的时候，楼下跟着响了一声。');
 key(J,'2021-11-16 20:12','隔壁房间都听见了。你爸说这是专给你搭的五线谱。');
 const spin=thread('jukSpin','home','指针怎么会走出一条白道',K,'2009-06-03 11:27',
 '窗台那只蜗牛昨晚爬上我收回来的旧盘，沿唱片外缘绕了三分之一。太阳出来看见那层亮，倒像给我上了一点蜡。摸一摸，还软的。',{skin:'mint',tags:'蜗牛 唱针 黑胶 修唱机 落针'});
 spin(J,'2009-06-03 11:58','拿我店里的外卖盒养起来吧，要个没打过孔的。');
 spin('','2009-06-03 13:32','退还给隔壁的青菜叶子了。它下去的时候我瞧了一眼，背上那只壳从中心往外转。');
 spin('','2011-05-17 17:23','打算找个柜台摆坏东西。今天收了三只电唱机，两只在收回来的路上自己好了。');
 spin('空车灯','2011-05-17 19:42','明天托你带上那只能说话的。今天车里只听到一阵呼呼，稳得像我那位老爹。');
 spin('','2017-04-02 12:05','给电台配一条皮带。带过去套不上，切下半圈还剩一截，上面刻的字刚好断在个「请」上。');
 spin('','2019-10-25 10:43','柜台清出了一点地方，蜗牛壳挑了四只，全用来藏小螺丝。');
 spin('','2023-08-12 16:41','调节脚换金色的。下午五点半太阳过来，有个小伙子站在我柜台前，把车铃盖子跟柜脚换了好一会。');

 const jam=thread('jukJam','forum','蓬蓬茶室点唱机，第四只钮按哪儿',J,'2009-06-21 19:08',
 '帮我舅看一天柜。菜单上有四段曲子，客人把竹筹往里一推，我在机器上只摸到三颗钮。第四段写的是《借我半首》，借哪半首？',{board:'栖川生活',tags:'点唱机 音乐盒 茶室 竹筹 歌名 选曲 手风琴',links:[['jukTea','刚刚学会送茶的那位'],['jukSpin','能来修一下吗']]});
 jam('三号机','2009-06-21 19:12','先问下。第四个钮在你们柜台还是在墙边那个开关上？');
 jam('','2009-06-21 19:16','墙上那个我试过了。门外面一个大爷着急，说他半条金鱼都没吹圆。');
 jam(H,'2009-06-21 19:18','风扇给人开回去吧。第四段我爸会拉，他说等会儿去。');
 jam(K,'2009-06-21 19:22','翻过来瞧一眼。');
 jam('','2009-06-21 19:24','机器可有半个人高，我要叫谁过来翻？');
 jam(K,'2009-06-21 19:29','我是说曲目纸。我这儿有张旧的，底下原来还有一小块。');
 jam('','2009-06-21 19:42','你说晚了，隔壁跳舞的抬起来看了一次。插头没掉，柜子下面滚出来一颗小铁珠。');
 jam(H,'2009-06-21 20:06','爸来过了。客人还想听，爸说请个伴就能重拉。我去把肩带再调紧点。');
 jam('','2011-11-17 10:30','后来那个伴我认出来了。端托盘的，怎么站中间我都不知道。',[['jukShoe','右边裤腿挽了一圈的同学']]);
 jam('','2017-04-04 14:03','价目表晒在图床上。把右下角压住的东西拿开，能看见了。',[['jukMenu','一张正着看，一张反着看']]);
 jam('','2023-08-17 11:12','现在把四段都借到台里。小窗里面那张曲目纸，记得替我翻一下。',[['jukPlay','蓬蓬点唱机开张']]);

 const shoes=thread('jukShoe','dv','前排的同学把两只脚拍全了',M,'2011-11-16 20:57',
 '茶室两周年补演。镜头往上抬的时候绊在隔壁凳子上，一支曲子只拍到两条裤腿。一边卷起一圈，另一边裤口拖在地上。头顶上还有一只小铁盘晃过。',{tags:'演出 舞步 手风琴 舞伴 短片 茶室',links:[['jukJam-8','两年前有人来请个伴']]});
 shoes('半张谱','2011-11-16 21:02','听见一声响，小鼓在哪排坐？');
 shoes(J,'2011-11-16 21:14','小鼓就是我。茶杯要掉，赶紧把盘往上顶了一下。我舅还以为这一下是排好了的。');
 shoes(H,'2011-11-16 21:18','卷起来那条我认得。看见鞋头动了吗？',[['jukKey-4','右脚大拇指报到']]);
 shoes('','2011-11-16 21:25','有一节白袜子钻出来。我以为是道白光，还拿布抹了一下。');
 shoes(H,'2011-11-16 21:39','我爸叫我给她领一步。我先往左，她也往左，茶在我们两个中间洒了一滴。');
 shoes(J,'2011-11-17 10:26','我应该往自己的左边走的。我到今天学会了，也只会跟穿破鞋的那个人跳。');
 shoes('','2011-11-17 11:40','唱片封面要不要脚？我能给你们冲一张很窄的。');
 shoes(K,'2018-06-04 09:08','找着片套。左下角真有一只鞋，底下还有用墨水写的小字，说是补白。');

 const pair=thread('jukPair','radio','我也来借两张，借到收摊',H,'2012-07-12 18:07',
 '昨晚你们问要借两张什么。我倒真要两张，得是扁扁的那种。老爷子去馄饨摊帮忙，吃完饭的围着摊子想听他拉，他说我今天拿的只有勺子。',{tags:'两张 唱片 小摊 露天点歌 借碟',links:[['nctWall-1','昨天听错的那两张'],['jukShoe-2','带过去还能敲个小鼓']]});
 pair(C,'2012-07-12 18:11','你发了两遍。第一遍我在地上数了两张，第二遍我在片箱里翻。');
 pair(Z,'2012-07-12 18:24','那个高高的就是你爸吗？他净拿葱在案桌边划线。我们家两张桌子有一张腿短，他就给划了个记号。');
 pair(H,'2012-07-12 18:33','别刮了皮，我马上拿东西垫上。唱片也有了，带一大一小两张。');
 pair(J,'2012-07-12 21:07','今天有人讲「把两张撤了」，我端着空盘往柜台上搁。回头一个大伯把桌子端了，正举到耳朵边。');
 pair(Z,'2012-07-12 21:19','他端盘子的时候也一样。我妈说他能把一碗汤从街头顶到街尾，中间不带撒的。');
 pair('','2012-07-12 21:41','临时搭了个舞池。谁先吃完谁先蹦，老板负责把每个人口袋里掉出来的东西放进碗里。');
 pair(C,'2012-07-12 21:48','大盘上的舞曲拉到一半就收了？我写下的这一段也叫四号。');
 pair('','2012-07-12 21:57','还缺一张纸。回去拿给你看，开头就是那一句借我半首。');

 const melon=thread('jukMelon','dv','别消掉，沙啦啦那阵是掌声',C,'2015-06-24 19:00',
 '剪桥头的路边点播。每回电琴那几下轻轻一落，我耳机里就沙啦啦响。再听一次，响起前有人说了一句「抓一把给你爸」。请别把那段当杂音剪了。',{tags:'录音 瓜子 路边电台 钓鱼摊 点唱机 杂音',links:[['rodPond-5','听我太早下结论'],['jukPair-7','原来我们还抄了另一段']]});
 melon('小鱼干爸','2015-06-24 19:13','她手小，抓一把还嫌不够。满满两口袋，车停在斜坡那儿，骑走时地上又留了一小片。');
 melon('小鱼干','2015-06-24 19:20','妈妈教我，听到短的就拍手。爸爸手里没地方拍，就拿口袋里的摇。');
 melon(M,'2015-06-24 19:28','电琴是窗户底下那台吗？镜头带到的盘面上没写字，就有一条蓝道，旁边一块白。');
 melon(J,'2015-06-24 19:56','大概是机房那张，我给画的封套。画了这么多年你们还是只能看出来蓝一道白一块。');
 melon('','2015-06-24 20:12','别泄气，早上我还跟人说，蓝的是河，白的是条小船。');
 melon(J,'2015-06-24 20:16','是窗帘和桌子。你把那条船还给我。');
 melon('小鱼干爸','2015-06-24 21:02','我说我下次坐船拍手，他们就都上船了。难得凑这么齐。我还得去买袋瓜子。');

 const flat=thread('jukFlat','room','借我两页平的值班簿就够了',K,'2017-04-02 12:31',
 '给隔壁唱机找平，拆出一捆旧簿子。抽走合订本，唱针居然稳了。用两页薄纸把脚一垫，这下气泡也在中间。那本红的还给电台了。',{tags:'唱机 唱片 调平 垫脚 水平尺 值班簿',links:[['ktfCast-10','这本借了有多久'],['jukSpin-5','带子剩了半截']]});
 flat(Y,'2017-04-02 12:38','我的簿子里少一张白纸，谁拿去包了东西？背后有我要报的冷空气。');
 flat('','2017-04-02 12:42','我没敢撕，垫的是我带去的两页废的。你把封底那个小袋翻一下。');
 flat('','2017-04-02 12:46','气泡往右跑，左面要低一点。你们谁别老靠在边上看，看看看，又低了。');
 flat(C,'2017-04-02 13:01','找到了。跟一张比茶杯大不了多少的片子隔着纸睡一块儿，冷空气那行还在。');
 flat(H,'2017-04-02 14:29','标签是黄色的吗？我家以前有张小的，专门留给人练舞。');
 flat(Y,'2017-04-02 14:40','它有两面，一边是楼房跟一扇窗，另一边是像只鞋的东西。旁边还有一根肩带。');
 flat(J,'2017-04-02 15:31','借我看看。我电脑里还有茶室那会儿的价目表。');
 flat('','2018-06-03 10:32','找平的那只玻璃泡，昨天正式给装进柜台里了。你们要靠就靠左边，那边底下这两天轻。');
 const labelPost=thread('jukMenu','pic','一张曲目纸，右下角有茶渍',J,'2017-04-04 13:48',
 '我舅留了一张旧价目表。末行被玻璃下的花边盖着，拆下来才知道那一行字是衬在背后的。给你们扫了两面，第一遍看见的是倒字。',{tags:'点唱机 曲目表 价目表 茶渍 点歌单 第四只钮 乙面',links:[['jukJam-6','八年前让我翻过来的人'],['jukFlat-6','想起这只鞋了没有']]});
 labelPost('三号机','2017-04-04 14:09','这个四为什么比别的数字小一半？');
 labelPost(H,'2017-04-04 14:38','刻价签的时候省了一点纸。你顺着最下面那行读，从鞋跟开始。');
 labelPost('耳机棉','2017-04-04 15:31','回信右边的弯指哪边？我拿镜子照，镜子里也有个弯。');
 labelPost(K,'2017-04-04 15:49','我猜得拿同号的片套翻过来。先看第三片，你们谁手上还有？');
 labelPost('','2017-04-04 16:03','现在台里那张就是。蓝窗子，信封在窗台上。把左下角退点颜色，麻烦你再拍一下。');
 labelPost(M,'2017-04-05 09:26','拍了。你们快听丢掉的那半首，盘心上扎着朵花呢。');
 labelPost('','2018-06-05 09:54','后来才知道，爸说的半首跟片子的两面没什么关系。',[['jukHalf-5','练舞的那位爸讲的']] );

 const half=thread('jukHalf','press','没有搭档的人，来借半首',H,'2018-06-04 08:29',
 '小记者说要写一张会跑的唱片，我带他去找我爸。老爷子只肯在茶桌边上说话，他旁边那条长椅上，已经坐了三个找不着伴的人。',{tags:'舞厅 舞曲 借我半首 手风琴 新人班 练舞',links:[['jukMenu-6','翻出来那一面'],['jukKey-6','老爷子这两年改做什么']]});
 half('向晚','2018-06-04 08:41','跟访那位带了一双新鞋，老爷子让我借他两块胶布。老爷子自己的鞋尖上还粘着一块。');
 half('','2018-06-04 09:15','他每教会一个人，曲子都还剩半截。碰见谁顺道来喝茶，他就问人家肯不肯借他半首。');
 half(J,'2018-06-04 09:21','我舅说「四号不是半首，怎么又是半首」。我替他问一句。');
 half(K,'2018-06-04 09:30','别听我了。唱片里外两圈都是囫囵的，跳针的毛病早就好了。');
 half('','2018-06-04 10:06','爸说仨人想跳，总有一个站着等。轮到我领舞，就把这首分成两半。头一半陪你，后一半陪他。');
 half('向晚','2018-06-04 10:23','新来的小记者补问，怎么知道什么时候轮到下一位？');
 half('','2018-06-04 10:54','等我爸把脚一踢。卷裤腿那件事，是为了给下一位看。');
 half(J,'2018-06-05 09:41','我知道为什么当年没看见了。我先把眼睛闭上，他一踢，我只听见脚风。');
 const receipt=thread('jukStub','room','三张小票，半块铅字，找人换一整句',K,'2021-11-13 15:28',
 '修点唱机时找出一卷没用的票。先打歌名再打去处，三行都能印，就是没打出最上头那个大字。给报亭看了看，说可以收一枚同样大的字来补。',{tags:'二手 交换 铅字 旧货 点歌回条 小票',links:[['jukHalf-7','卷裤脚的原因'],['jukTea-7','留下凭条的店里']]});
 receipt('三块五','2021-11-13 16:04','缺的是「已」还是「收」？这两个都有。另一个角上有个正圆的能不能拿来换？');
 receipt('','2021-11-13 16:19','圆的是一角钱的记号，拿了它我舅还以为从此免费。缺的是「送」，右边上一横还在。');
 receipt('旧铅字','2021-11-14 08:17','我有一枚颠倒的。要不你反着打，字正了。');
 receipt(J,'2021-11-14 16:33','别折腾老人家了，票送过来，我拿笔给你一个一个地补。');
 receipt('','2021-11-15 13:18','她说一卷有多长。我把纸头塞给她，自己拎着纸卷走到了公交站。她问我是不是打算坐车再走两站。');
 receipt('旧铅字','2021-11-16 11:46','翻出来了。这个「送」有一只脚略尖。印出来像一只正在踢人的鞋。');
 receipt(H,'2021-11-16 20:23','给我们家留两条。我爸最近踢得比那个轻多了。');

 const test=thread('jukRelay','radio','街口三处收留空曲子',C,'2022-09-14 15:40',
 '旧机器修得差不多，试送三张空票。桥头听浮漂的、小摊等馄饨的、值班室管风的，今天下午摸一摸你们的抽屉，摸到就来告诉我。',{tags:'电台 联播 节目单 点播卡 空票',links:[['jukStub','送字哪儿找的'],['jukFlat-4','播天气的那间'],['jukMelon-2','桥头沙啦响'],['jukPair-6','临时舞池']]});
 test('小鱼干','2022-09-14 16:03','我的里面只有一张，边上七个点都是我爸刚画的。他说他也想试着往上写点东西。');
 test(Y,'2022-09-14 16:10','收着了，印条「送」到我桌子边上。把我这格分给江面上的一艘小船成吗？');
 test(Z,'2022-09-14 16:33','我家的写着「去」。少一条边，没印全吧？');
 test('','2022-09-14 16:40','不是少一条边，去处那一栏往左挪了半寸。你翻过来看看「处」字蜷在哪儿。');
 test(Z,'2022-09-14 17:03','啊找着了。它印在第二联上，把底下那碗馄饨打成一份十三个，我妈让我问你第十三个算谁的。');
 test('','2022-09-14 17:32','算我的。等我下班。');
 test(H,'2023-08-17 10:53','申请再留个位置，放在片子背面也行。这趟只坐两个人。');
 const machine=thread('jukPlay','radio','蓬蓬点唱机 · 今晚谁先听',C,'2023-08-17 11:01',
 '茶室把机器借来一天。挑一张片，按下试听或排进歌单。给街坊点一到三首，头一首写在最上边。空位还多，想给三家都送也行。',{tags:'点唱机 点倡机 点唱鸡 点唱器 点歌机 点播台 歌单 舞曲 唱片 听音乐 音乐盒 手风琴 乙面 借我半首 排歌单 四号钮 唱碟',links:[['jukJam','有人在找第四只钮'],['jukMenu','茶室玻璃底下那张纸'],['jukRelay','票要送到哪儿'],['jukHalf','为什么只借半首']]});
 machine(K,'2023-08-17 11:17','点错不碍事，长条上有个叉，按一下那张就退出来了。不收竹筹。');
 machine(J,'2023-08-17 11:20','要找第四段的，认准信封。片子翻到背面，给我爸也留半首。');
 machine(H,'2023-08-17 11:26','我爸先在客厅里比着跳了一遍。这回轮到咱俩给他们打拍子啦。');
 machine('小鱼干爸','2023-08-17 11:39','我这儿已经准备好了。瓜子换成花生，手上掂起来刚好。',[['rodPond-5','谁见过这位伴奏的手法']]);
 machine(Z,'2023-08-17 11:57','店里那桌有客人总哼个没完，音调像辣椒进了嗓子眼。给他来段轻的。',[['nctWall-1','听说唱片也是两张']]);
 machine(Y,'2023-08-17 12:09','借去的簿子先别还，这儿又起风了。拿一张歌单给我压住就好。',[['ktfCast-10','当初把什么东西压住了']]);

 joint('ktfCast-10','jukFlat','唱机底下，怎么还压着一股冷空气');
 joint('rodPond-5','jukMelon','那把瓜子真的上过节目');
 joint('nctWall-1','jukPair','隔天果真有人来借两张唱片');
 joint('jukJam','jukPlay','三颗钮的点唱机 · 借你半首');
 joint('jukShoe','jukHalf','鞋尖踢出去那一下是给谁看');
 joint('jukPair','jukPlay','给夜宵摊递一张歌单');
 joint('jukMelon','jukPlay','点一首给芦桥听');
 joint('jukFlat','jukMenu','冷空气那张纸后头还有一张');
 joint('jukFlat','jukPlay','给报风的那位压一张歌单');
 joint('jukMenu','jukPlay','去店里翻片套');
 joint('jukStub','jukRelay','票能印全了没有');
 joint('jukHalf','jukPlay','现在轮到你来点播了');
 joint('jukRelay','jukPlay','蓬蓬茶室寄来可点歌的小机器');
 joint('jukSpin','jukJam','有人来喊你去修唱机了');
 joint('jukKey','jukHalf','晚报来借你爸的半首曲子');
 joint('jukTea','jukMenu','老店留下了哪一行字');
 joint('radio','jukPlay','蓬蓬点唱机 · 给街坊递歌单');

 const ink='#292044',night='#161939',violet='#66538f',wood='#b75c45',rub='#7e3552',red='#ed685a',tea='#ff9759',
  gold='#ffcf6d',paperWhite='#fff6d8',dark='#293559',blue='#6599d3',mist='#b2deec',mint='#75ddbe',green='#2a877c',leaf='#8ac16a',sand='#ffe4ac';
 function rect(g,x,y,w,h,color,border=ink){
  g.box(x,y,w,h,border);g.box(x+1,y+1,w-2,h-2,color)
 }
 function cup(g,x,y,col=paperWhite){
  const {box:b,line:l,dot:d}=g;
  d(x+6,y+6,10,2,ink);d(x+6,y+5,9,2,col);rect(g,x+10,y-1,6,5,col);b(x+12,y,3,2,ink);
  rect(g,x,y-3,12,9,col);d(x+6,y-2,5,2,col);d(x+6,y-2,4,1,wood);l(x+3,y+1,x+3,y+3,mist);b(x+4,y+4,6,1,mist)
 }
 function shoe(g,x,y,k=1,col=red){
  const {box:b,line:l,poly:p}=g;
  const edge=(c,a)=>p(c,a.map((v,i)=>v*k+(i%2?y:x)));
  edge(ink,[0,0,8,0,14,5,22,6,24,11,22,13,0,13]);edge(col,[1,1,8,1,12,6,21,7,22,10,1,10]);
  b(x+k,y+10*k,k*21,k*2,paperWhite);b(x+2*k,y+2*k,k*6,2*k,rub);
  for(let j=0;j<3;j++)l(x+(10+j)*k,y+(2+j)*k,x+(8+j)*k,y+(4+j)*k,paperWhite)
 }
 function folding(g,x,y,k){
  const {box:b,pt,line:l}=g;
  rect(g,x,y+2*k,24*k,13*k,ink);
  for(let i=0;i<7;i++){b(x+(5+2*i)*k,y+3*k,k,11*k,rub);b(x+(6+2*i)*k,y+2*k,k,11*k,i%2?tea:'#eb7259')}
  for(let j of [0,18]){rect(g,x+j*k,y,6*k,17*k,red);b(x+j*k+1,y+1,6*k-2,k,tea)}
  for(let i=0;i<7;i++){
   b(x+2*k,y+(2+i*2)*k,3*k,2*k-1||1,paperWhite);
   if(![2,6].includes(i))l(x+2*k,y+(3+i*2)*k,x+3*k,y+(3+i*2)*k,ink);
   pt(x+(20+i%2*2)*k,y+(2+i*2)*k,gold)
  }
 }
 function vinyl(g,x,y,r,col,turn=0){
  const {dot:d,line:l,wire:w}=g;
  d(x,y,r+1,r+1,ink);d(x,y,r,r,night);
  for(let i=r-2;i>r*.41;i-=3){
   d(x,y,i,i,i%2?'#4f486c':dark);d(x,y,i-1,i-1,'#232139')
  }
  for(let j=0;j<2;j++)for(let n=-5;n<=5;n++){
   const a=turn+j*Math.PI+n*.038;
   l(x+Math.sin(a)*r*.45,y+Math.cos(a)*r*.45,x+Math.sin(a)*(r-2),y+Math.cos(a)*(r-2),n%3?'#d2dcff25':'#a7b9f771')
  }
  let m=Math.round(r*.4);d(x,y,m,m,paperWhite);d(x,y,m-1,m-1,col);d(x,y,1,1,ink);
  if(r>16){
   const a=x+Math.sin(turn)*m*.62,v=y+Math.cos(turn)*m*.62;
   g.star(a,v,paperWhite,2);l(x+Math.sin(turn)-2,y-6,x+Math.sin(turn)+2,y-6,rub)
  }
 }
 const portraits=[
  g=>{g.dot(16,22,15,4,ink);g.dot(16,21,14,3,rub);g.dot(16,20,13,2,red);cup(g,9,14);g.star(24,6,paperWhite,3)},
  g=>{const {dot:d,box:b,line:l}=g;rect(g,8,5,16,24,paperWhite);b(10,13,12,13,gold);b(10,10,12,4,mint);d(20,10,6,6,tea);d(20,10,5,5,gold);for(let j=-1;j<2;j++)l(20+3*j,6,20-3*j,14,paperWhite);l(4,2,13,22,rub,2);b(20,18,1,7,paperWhite)},
  g=>{g.dot(16,20,15,9,ink);g.dot(16,19,14,8,blue);g.dot(16,19,12,7,mist);for(let [x,y] of [[5,14],[13,9],[17,17]]){rect(g,x,y,10,9,sand);g.box(x+1,y+1,6,5,paperWhite);g.pt(x+4,y+6,gold)}},
  g=>{g.wire(7,8,25,8,-7,ink);folding(g,4,8,1);g.box(5,24,22,1,gold)},
  g=>{rect(g,4,4,10,17,blue);g.box(5,11,8,3,mist);shoe(g,4,14,1,dark);g.dot(24,22,3,2,sand);g.box(24,21,3,1,paperWhite)},
  g=>{rect(g,6,2,21,28,paperWhite);for(let i=0;i<5;i++)g.box(8,6+4*i,14,1,blue);for(let k=0;k<3;k++){g.dot(11+k%2*7,21-k*6,2,3,red);g.pt(12+k%2*7,18-k*6,rub)}g.line(22,24,28,13,wood,2)},
  g=>{const {dot:d,poly:p,box:b,line:l}=g;p(green,[1,26,9,21,26,19,31,23,18,30]);d(18,19,10,3,leaf);d(14,14,8,8,ink);d(14,14,7,7,gold);d(15,14,4,4,wood);d(15,14,2,2,tea);for(let x of [23,27]){l(24,18,x,10,ink);b(x-1,9,3,2,ink)}},
  g=>{for(let [x,y] of [[12,10],[19,21]]){g.dot(x,y,8,8,ink);g.dot(x,y,6,6,blue);g.dot(x,y,2,2,night)}g.line(6,15,14,27,ink,2);g.line(18,5,25,16,ink,2);g.line(4,9,10,4,paperWhite)},
  g=>{rect(g,2,4,28,6,wood);rect(g,12,10,9,12,ink);for(let n=0;n<4;n++)g.box(12,10+n*3,9,1,gold);rect(g,6,20,21,7,tea);g.box(8,21,16,2,gold);g.star(23,20,paperWhite,3)}
 ];
 [J,H,K].forEach((who,j)=>Q.people[who].avatars.forEach((name,k)=>Q.portrait(name.slice(5),portraits[3*j+k])));

 const shades=[blue,mint,tea,red],covers=[];
 const cuts=['夏末机房','收报以后','回信','借我半首'],keys=['room','late','home','waltz'];
 const durations=[16.57,16.69,18.18,18.45];
 const printBars=[[7,11,18,20,21,20,17,14,18,20,19,18,17,15,16,14,13,14,14,12,11,18,16,23,20,15,13,20,20,18,19,19,17,15,15,19,19,19,18,19,21,18,16,18,21,19,18,20,17,16,19,17,15,13,23,21,19,16,14,13,20,21,18,16,18,19,17,16,17,17,16,16,15,13,16,22,22,22,21,19,18,16,14,12,11,10,9,8,7,6,2,2,2,2,1,1],[18,23,21,18,16,15,14,13,13,13,12,11,11,11,11,11,11,15,17,17,16,14,13,12,11,8,9,9,10,9,9,8,8,17,20,18,17,14,14,13,12,12,11,11,11,11,10,10,9,10,15,15,15,13,14,15,14,13,11,11,12,12,12,12,12,10,16,20,21,20,17,17,17,16,12,11,13,13,11,9,10,11,10,5,4,3,3,2,2,2,2,1,1,1,1,0],[1,15,23,21,20,19,19,19,20,19,18,16,18,17,16,16,21,19,17,17,15,14,13,12,11,10,9,8,8,20,19,15,12,21,23,21,21,20,19,18,16,19,18,16,18,16,17,17,16,16,17,19,18,17,15,14,17,19,18,17,16,15,14,14,18,16,18,16,15,14,13,13,12,11,10,9,8,7,6,6,5,5,5,4,4,4,4,3,3,3,2,2,1,1,1,1],[1,17,21,22,22,20,20,20,18,21,19,17,20,20,20,22,19,20,22,21,20,19,19,21,19,17,20,16,19,18,18,20,18,12,22,19,19,21,19,21,20,18,23,19,19,23,22,21,23,20,22,21,22,22,20,20,23,19,20,21,20,22,20,20,22,21,19,22,19,19,21,19,19,19,20,19,18,18,17,15,13,12,11,10,8,8,8,10,11,10,9,7,5,3,1,1]];
 function jacket(i){
  if(covers[i])return covers[i];
  const g=art(null,100,76),{box:b,pt,poly:p,dot:d,line:l,star:w,wire:u,grad}=g;
  if(i===0){
   grad(0,76,'#7061a2','#ffaea0',gold);d(76,28,9,9,paperWhite);
   for(let k=0;k<8;k++){let h=20+k*19%18;b(k*14,25+h/3,15,h,ink);for(let j=0;j<4;j++)b(3+k*14+5*(j%2),29+h/3+6*Math.floor(j/2),3,3,j%2?wood:gold)}
   u(-5,4,104,18,10,ink);u(-3,10,104,20,11,ink);
   b(0,0,19,54,dark);b(5,0,4,52,blue);b(10,0,2,52,blue);b(49,0,3,53,ink);
   b(0,49,100,27,ink);b(0,51,100,25,mist);b(0,55,100,3,blue);
   rect(g,24,27,35,28,sand);rect(g,27,30,29,20,night);b(30,33,23,14,blue);w(36,40,mint);b(39,37,11,4,paperWhite);
   b(37,54,10,6,ink);b(31,58,22,3,wood);rect(g,20,62,41,8,paperWhite);
   for(let j=0;j<8;j++)b(22+5*j,64,3,3,violet);cup(g,72,57,red);w(63,11,paperWhite,2)
  }else if(i===1){
   grad(0,76,night,dark,blue);
   for(let j=0;j<30;j++)pt((j*17+7)%100,3+j*29%41,paperWhite);
   d(77,16,8,8,sand);d(74,14,7,7,dark);
   b(0,55,100,21,ink);
   for(let i=0;i<18;i++){let x=i*6,h=4+i*13%13;b(x,55-h,7,h,night);b(x+1,58+i*11%15,3+i%6,1,i%2?blue:tea);pt(x+1,58-h,gold)}
   l(6,57,23,8,night,2);l(23,7,40,56,night,2);
   for(let j=1;j<6;j++){l(23-j*3,8+j*8,23+j*3,8+j*8,ink,2);l(25-j*3,2+j*8,23+j*3,8+j*8,ink)}
   w(24,8,red,3);b(0,67,100,9,'#543060');rect(g,29,41,46,29,wood);
   rect(g,31,43,42,10,paperWhite);for(let x=33;x<71;x+=3)b(x,45,1,x%2?5:3,ink);b(50,44,2,7,red);
   for(let j=0;j<6;j++)b(33,55+2*j,22,1,ink);d(64,61,5,5,night);d(64,61,3,3,sand);w(55,22,mint)
  }else if(i===2){
   grad(0,76,'#466fa1','#c1dbd4',tea);u(-3,6,102,7,14,ink);
   b(0,38,100,23,rub);b(0,39,100,4,gold);
   for(let j=0;j<5;j++){b(j*22,43,18,17,ink);b(j*22+1,44,7,13,gold);b(j*22+10,44,6,13,tea)}
   b(0,61,100,15,ink);b(11,0,4,64,wood);b(79,0,3,61,wood);
   rect(g,8,15,30,23,blue);b(11,18,11,15,mist);b(24,18,11,15,blue);b(24,18,2,15,paperWhite);
   rect(g,24,26,52,36,paperWhite);
   l(25,59,50,38,rub);l(50,38,74,60,rub);p(sand,[25,27,74,27,50,45]);
   l(25,27,50,45,wood);l(50,45,74,27,wood);d(50,45,5,5,rub);d(50,44,4,4,red);w(50,44,gold);shoe(g,9,60,.78,wood);w(89,24,paperWhite,2)
  }else{
   grad(0,76,'#8c3754','#ec8465','#f8bd65');
   for(let j=-5;j<8;j++)l(50+j*7,0,50+j*16,76,'#ffd78244',3);
   u(-4,4,100,0,12,ink);for(let j=0;j<8;j++){d(5+j*13,8+(j<4?j:7-j)*2,2,3,gold);pt(5+j*13,6+(j<4?j:7-j)*2,paperWhite)}
   b(0,56,100,21,rub);for(let j=0;j<8;j++)l(12*j,56,12*j-9,76,'#51284b');
   u(29,22,71,21,-10,night);folding(g,25,20,2);
   shoe(g,16,53,1.22,ink);shoe(g,56,59,1.1,red);w(13,30,paperWhite,3);w(82,41,gold,3)
  }
  for(let i=0;i<2;i++){b(0,75*i,100,1,ink);b(99*i,0,1,76,ink)}
  return covers[i]=g.c
 }

 function menu(c,open){
  const g=art(c,256,100),{box:b,pt,poly:p,dot:d,line:l,star:w,ctx}=g;
  g.grad(0,100,wood,rub);
  for(let i=0;i<36;i++)b(i*73%150,i*29%100,120,1,'#ffe9b92c');
  rect(g,10,8,149,86,ink);
  rect(g,9,5,149,86,sand);
  for(let j=0;j<4;j++){
   const y=10+j*19;
   if(j===3&&!open){b(12,y,141,19,wood);for(let a=16;a<150;a+=10){d(a,y+5,4,4,gold);d(a,y+5,2,2,sand);b(a-2,y+11,6,4,tea)}continue}
   rect(g,14,y,135,17,paperWhite,wood);
   ctx.drawImage(jacket(j),16,y+1,20,15);
   b(41,y+4,66-j*6,2,wood);b(41,y+8,50-j*3,1,rub);b(41,y+11,72-5*j,1,tea);
   for(let i=0;i<=j;i++)b(119+6*i,y+4,4,8,shades[j])
  }
  for(let j of [4,12,14])for(let a=0;a<140;a+=3)pt(100+Math.sin(a/16)*j,63+Math.cos(a/16)*j,'#ac623270');
  if(open){
   vinyl(g,207,48,41,red,.7);shoe(g,199,42,.72,ink);
   l(148,56,165,65,red,2);l(165,65,148,73,red,2);l(147,69,147,78,red,2);w(226,17,gold,3)
  }else{vinyl(g,209,50,39,blue);cup(g,178,72,paperWhite);w(236,28,mint)}
 }
 Q.covers.jukMenu=()=>Q.coverCanvas('data-juk="menu"',256,100);
 function stage(c,s,on){
  const i=s.cut,g=art(c,254,122),{box:b,pt,poly:p,dot:d,line:l,star:w,ctx}=g;
  const t=s.at/durations[i],angle=on?s.at*1.8:.5;
  g.grad(0,122,'#4b253f','#ab574b','#56263a');
  for(let j=0;j<12;j++)b(2+j*24,0,1,122,'#edbd792b');
  for(let x of [0,253]){
   let dir=x?-1:1;
   for(let i=0;i<5;i++)l(x+dir*(4+i*2),8,x+dir*(4+i*2),108,[night,tea,red,gold,paperWhite][i],2);
   for(let j of [5,55,101]){
    let x0=x?237:2;rect(g,x0,j,15,11,rub);b(x0+1,j+2,13,2,gold);b(x0+1,j+5,13,2,tea)
   }
  }
  rect(g,17,4,220,104,wood);rect(g,20,7,214,98,night);
  const a=shades[i];
  rect(g,24,10,108,84,a);ctx.drawImage(jacket(i),28,14);
  b(27,93,104,2,tea);b(20,96,121,7,ink);
  for(let n=0;n<4;n++){
   rect(g,26+n*27,97,23,6,i===n?a:violet);
   if(n!==3||s.four)b(30+n*27,99,3+4*n,1,i===n?ink:mist)
  }
  for(let j of [0,1]){
   let x=143+j*83;d(x,16,3,3,wood);l(x-1,15,x+1,17,sand);d(x,97,3,3,wood);l(x-1,96,x+1,98,sand)
  }
  d(184,55,45,45,ink);d(184,55,44,44,gold);d(184,54,42,42,wood);
  vinyl(g,184,54,40,a,angle);
  const q=on?207-t*12:225,j=on?69:85;
  l(222,21,225,53,ink,4);l(225,53,q,j,ink,4);l(222,21,225,53,sand,2);l(225,53,q,j,sand,2);
  d(223,22,7,7,ink);d(223,22,5,5,tea);d(223,22,3,3,gold);rect(g,q-3,j-1,7,8,rub);b(q-2,j+3,6,1,paperWhite);
  rect(g,9,109,236,11,night);
  for(let n=0;n<55;n++){
   const col=(n===Math.floor(t*54)||on&&(n+Math.floor(s.at*6))%8===0)?paperWhite:shades[n%4];
   b(14+4*n,112,3,4,col)
  }
  w(21,12,paperWhite,2);w(227,98,gold,2)
 }
 function meters(c,s){
  const g=art(c,196,26),{box:b}=g,v=printBars[s.cut],frac=s.at/durations[s.cut];
  b(0,0,196,26,night);
  for(let i=0;i<v.length;i++){
   let h=Math.max(1,v[i]);b(2+2*i,13-Math.floor(h/2),1,h,i<v.length*frac?gold:'#82b6be')
  }
  b(2+Math.round(190*frac),1,1,24,red)
 }

 const liner=[
  ['电琴一高一低。像在楼下招手，两只手来回换。','那几声短的刚到窗边，后面有人跟着轻轻敲。','再弹一趟。前排把手放在了键盘上。','最后一个和弦拖了一小会。风把帘子掀开了。'],
  ['低低落下两个厚音，空出来的地方听得见轻刷。','稀疏的刷声。后头慢慢添一层和音。','几个音落在一起，桌上的电平灯抬起半格。','低音还悬在半空，这一班收完了。'],
  ['一串圆润的电琴，几步跑上来，转身。','回到低处，两下短的隔得很近。','刚才那一串又响了。好像有人隔着窗也弹了一次。','留下长长的一声。信封在玻璃上碰了一下。'],
  ['手风琴领头。低处一拨，脚往外迈。','第二圈，卷好裤脚，肩带扣紧。','长音轻快地往上抬，借来的半首还你啦。','琴箱合拢，最后一口气慢慢落下来。']
 ];
 const front=['斜照进窗户的一抹蓝，最早被人认成一条小船。','把今天剩下的两句留在明早，不要把自己也寄走。','信封压在窗台上。有一只鞋，等你把纸翻过去。','手风琴　风箱扣父子　／　示范　蓬蓬茶室的两双鞋'];
 const back=['画室印章　01。背后只有一圈白颜料，旁边写着「桌子」。','值班签　02。绕轴写了一圈数字，尾巴上是个天气符号。','03 乙面 · 一只布鞋从纸缝里钻了出来，鞋底印着小小的 04。','正面还是那封没贴票的信。03 和 04 原来共用一只片套。'];
 const destination=['rodPond-5','nctWall-1','ktfCast-10'],names=['芦桥钓摊','夜宵摊','报风台'],writers=['小鱼干爸',Z,Y];
 const replies=[
  ['电琴弹到第三个音，我把手往裤兜里一摸。今天装了花生，沙沙声比前几年大一倍。','刷呀，刷呀，我女儿看看我，又看了一眼水桶里的那条。你猜是谁还不肯收竿？','你送的信在桌上，我姑娘也来了一封。里头只有一张图，桥头坐着两个小不点，一个是我。','她比我先学会。踩错那一下，浮漂也跟着点了点头。还好，只有桥下边的鱼看着。'],
  ['刚拿起筷子就跟着敲了一句。客人以为是我请他来取，自己下了两碗。','老顾客哼的声儿低多了。唱到半夜，炉子都关了，竟然给这条街留了盏尾灯。','门外有人搭了个小信箱，唱片放完，我妈坐了五分钟，给我写了张「记得明早买生姜」。','我问第十三个馄饨送哪桌。我妈说交给那个拉琴的，下回换她先跳半首。'],
  ['我也把帘子挂起来了。报风的时候一拉，同事在窗边比了一次大拇指。','昨晚收完最后一份短讯，开小声又听了一遍。风速表还在慢慢转，我这回记在了纸上。','船上回了灯号。真的，就像你寄过来的这两声那么近。','我试着跟琴绕了两圈，耳机线把我缠结实了。现在等隔壁那位跳回来替我松。']
 ];
 const tails=['还给我留了张机房的窗景。','等末一曲的刷声停了再关门。','最后那封信我也会回的。','等到压轴那段，我也挽起一只裤管。'];
 const label=(i)=>'0'+(i+1)+' '+cuts[i];
 function clean(s=S.tasks.juk){
  const four=s?.four===true,max=four?3:2;
  const pick=(n,k,d=0)=>Number.isInteger(n)&&n>=0&&n<=k?n:d;
  const list=a=>Array.isArray(a)?[...new Set(a.slice(0,3).filter(x=>pick(x,max,-1)!==-1))]:[];
  const cut=pick(s?.cut,max);
  const sent=names.map((_,j)=>list(s?.sent?.[j]));
  return {four,cut,at:Number.isFinite(s?.at)?Math.max(0,Math.min(durations[cut],s.at)):0,
   fourDay:four?Q.recordedDay(s.fourDay):undefined,days:Q.postDays(s?.days,[0,1,2].filter(i=>sent[i].length)),
   order:list(s?.order),to:pick(s?.to,2),sent,peek:s?.peek===true,menu:s?.menu===true}
 }
 const cv=(key,w,h,txt='')=>`<canvas width="${w}" height="${h}" data-juk="${key}" ${txt?'role="img" aria-label="'+esc(txt)+'"':'aria-hidden="true"'}></canvas>`;
 const disc=i=>cv('art'+i,100,76,cuts[i]+'封套');
 function time(at){return '0:'+String(Math.floor(at)).padStart(2,'0')}
 function press(on){return 'aria-pressed="'+!!on+'"'}
 function cmd(key,title,val='',attr='',cls='tool'){return b('juk'+key,title,val,cls,attr)}
 function claim(s,k){
  const songs=s.sent[k];if(!songs.length)return '';
  return `<div class="juk-stub"><div class="juk-pieces">${songs.map(disc).join('')}</div>
   <div><b>${names[k]}收单　·　${Q.postDate(s.days[k])}</b><small>${songs.map(x=>'《'+cuts[x]+'》').join('　')}</small>
   <p><b>${writers[k]}</b>　${replies[k][songs[0]]}${songs.length>1?tails[songs.at(-1)]:''}</p>
   ${cmd('Recall','装回这张歌单',k)}　${a('jukPlay','再点一首')}</div></div>`
 }
 const fourMemo=['芦桥就这一双手还空着','夜宵摊把你点的曲子记到菜单上了','歌单压住报风台的簿子'];
 names.forEach((nm,k)=>Q.echoPlace(writers[k],t=>!!t.juk?.sent?.[k]?.length,destination[k],fourMemo[k]));
 Q.echoPlace(K,t=>t.juk?.four===true,'jukJam-5','缺的那只钮，从三号片套里冒了出来');

 function archive(s){
  const front=!s?.menu;
  return `<figure class="juk-menu">${cv('menu',256,100,'玻璃花边下压着四行字，右边一张唱片')}
   <figcaption>${front?'一排花边把末行压住了，玻璃底下还能瞧见一个角。':'03 回信　→　翻面另印 04《借我半首》。鞋尖朝右。'}</figcaption>
   ${S.guest?'':cmd('Paper',front?'掀起花边，翻到背后':'放回花边','',press(!front))}
   ${!front&&!S.guest?cmd('From','按纸上画的去试试','','','primary'):''}</figure>`
 }
 function settingsRow(s){
  return `<div class="juk-songs">${[0,1,2,3].map(i=>`<button type="button" class="juk-pick" data-act="jukSelect" data-val="${i}" ${press(i===s.cut)}>
    ${i===3&&!s.four?cv('locked',100,76,'待翻开的片套'):disc(i)}<span>${i===3&&!s.four?'04 在哪儿':label(i)}</span></button>`).join('')}</div>`
 }
 function order(s){
  const blank=!s.order.length;
  return `<section class="juk-list" aria-label="我的歌单">
   <div class="juk-list-head"><b>我的歌单　${s.order.length} / 3</b>${cmd('Add','＋ 排进歌单',s.cut)}${cmd('List','按顺序听','',blank?'disabled':'')}</div>
   ${blank?'<small>挑好一首就能送，也可以连着排三首。每家留最新一张。</small>':`<ol>${s.order.map((i,n)=>`<li>
    ${cmd('Spot',label(i),n,press(i===s.cut),'juk-song')}
    ${cmd('Up','↑',n,(n?'':'disabled ')+'aria-label="把'+cuts[i]+'提前一格"')}
    ${cmd('Remove','×',n,'aria-label="从歌单拿下'+cuts[i]+'"')}</li>`).join('')}</ol>`}
   <div class="juk-out"><span>送去</span>${names.map((x,i)=>cmd('To',x+(s.sent[i].length?' ★':''),i,press(s.to===i))).join('')}
    ${cmd('Send','盖点播章','','',blank?'tool':'primary')}</div>
   <div class="juk-response" role="status"></div>
   ${s.sent.some(a=>a.length)?`<div class="juk-check">回条　${s.sent.map((row,j)=>row.length?a(destination[j],names[j]+'　'+row.length+' 首'):'').join('　')}</div>`:''}
   </section>`
 }
 const get=(el,k)=>el.querySelector('[data-juk="'+k+'"]');
 const mark=(k,cls='')=>`<div data-juk="${k}" class="${cls}"></div>`;
 function cabinet(s){
  if(S.guest)return `<figure class="juk-menu">${cv('guest',254,122,'点唱机展示，窗台上有一个信封')}<figcaption>茶室旧机器 · 电台借展中</figcaption></figure>`;
  return `<section class="juk" aria-label="蓬蓬茶室点唱机">
    <div class="juk-red"><b>蓬蓬茶室</b><span>✦　江面电台特约　✦</span></div>
    ${settingsRow(s)}
    <div class="juk-deck">
     <div class="juk-shell">${cv('deck',254,122,'弧形灯管和唱机，当前是'+cuts[s.cut])}
      <div class="juk-side">${cmd('Flip',s.peek?'看正面':'翻片套','',press(s.peek))}
       <span>${(s.peek?back:front)[s.cut]}</span></div>
     </div>
     <div class="juk-slot">
      <div class="juk-head"><strong>${label(s.cut)}</strong><span data-juk="time"></span></div>
      ${cv('bar',196,26)}
      <input type="range" min="0" max="${durations[s.cut]}" value="${s.at}" step="0.01" aria-label="拖动唱针" data-juk="seek">
      <div class="juk-row">${cmd('Play','▶ 试听','','',s.order.length?'tool':'primary')+cmd('Restart','从头')+cmd('Next','下一首')}</div>
      ${mark('subtitle','juk-sub')}
      ${mark('mute','juk-mute')}
     </div>
    </div>
    <div class="juk-note" role="status"></div>
    ${order(s)}
   </section>`
 }
 function block(r){
  if(r.id==='jukPlay')return cabinet(S.guest?null:clean());
  if(r.id==='jukMenu')return archive(S.guest?null:clean());
  if(S.guest||!S.tasks.juk)return '';
  if(r.id==='jukJam-5'&&S.tasks.juk.four===true)return `<aside class="juk-found"><b>唱针蜗牛 · ${Q.postDate(S.tasks.juk.fourDay)}</b>
   谢谢你把那张片子翻过来。这回我写清楚了，谁再把机器抬起来，我就请他跟我舅跳半首。${a('jukPlay','借来的那一面还在吗')}</aside>`;
  const n=destination.indexOf(r.id);
  return n<0?'':claim(clean(),n)
 }

 let live=null,timer=0;
 const muted=()=>S.sound.all||S.sound.music===0;
 function screen(root,s,redraw=false){
  const i=s.cut,v=s.at,total=durations[i],p=!!live;
  const hold=live?.handle;
  if(redraw||!S.quiet&&!reduce&&p)stage(get(root,'deck'),s,p&&!S.quiet&&!reduce);
  meters(get(root,'bar'),s);
  const text=(el,t)=>{if(el.textContent!==t)el.textContent=t};
  text(get(root,'time'),time(v)+' / '+time(total));
  const seek=get(root,'seek');seek.value=v;seek.setAttribute('aria-valuetext',cuts[i]+'　第 '+v.toFixed(1)+' 秒');
  const play=root.querySelector('[data-act=jukPlay]');
  text(play,p?'Ⅱ 暂停':v===total?'▶ 重听':v>0?'▶ 继续':'▶ 试听');
  play.setAttribute('aria-pressed',String(p));
  text(get(root,'subtitle'),liner[i][Math.min(3,Math.floor(v*4/total))]);
  text(get(root,'mute'),live?.failed?'唱针没接上，正按原时长翻页。':muted()?'静音 · 仍可看曲目和文字':p?live.line?.length?'按单连放　'+(live.index+1)+' / '+live.line.length:'正在试听 · 单曲':'拖动唱针可以跳听');
  if(hold?.failed)live.failed=true
 }
 function save(s){
  S.tasks.juk=s;persist()
 }
 function pause(write=false){
  if(!live)return;
  const old=live;clearInterval(timer);timer=0;live=null;
  const s=old.state,t=old.handle;
  if(t&&!t.closed&&Number.isFinite(t.node.currentTime)&&t.node.currentTime>0)s.at=Math.min(durations[s.cut],t.node.currentTime);
  Q.audio.giveBack();
  if(write&&S===old.owner&&!S.guest){
   save(s);if(old.root.isConnected)screen(old.root,s,true)
  }
 }
 Q.pauseJuk=()=>pause(true);
 function init(root,s){
  for(const c of root.querySelectorAll('[data-juk^="art"]')){
   const g=art(c,100,76);g.ctx.drawImage(jacket(+c.dataset.juk.slice(-1)),0,0)
  }
  const mystery=get(root,'locked');
  if(mystery){
   const g=art(mystery,100,76);g.grad(0,76,'#422442',rub);
   vinyl(g,54,36,30,'#6a4a78',.5);
   for(let i=0;i<4;i++)g.star(17+22*i,i%2?59:18,gold,2);
   g.box(48,22,14,4,sand);g.box(60,25,4,10,sand);g.box(54,34,8,4,sand);g.box(52,36,4,7,sand);g.box(52,47,4,4,sand)
  }
  screen(root,s,true);
  const slider=get(root,'seek');
  slider.oninput=()=>{
   if(S.guest||!root.isConnected)return;
   const at=Math.min(Math.max(0,+slider.value),durations[s.cut]);
   const song=live?.handle;
   if(song&&!song.closed)try{song.node.currentTime=at;song.ended=false}catch{}
   s.at=at;if(live){live.start=performance.now()-s.at*1000;live.last=s.at}
   S.tasks.juk=s;screen(root,s,true)
  };
  slider.onchange=()=>save(s);
  slider.onkeydown=e=>{
   if(e.ctrlKey||e.altKey||e.metaKey)return;
   if(e.key===' '){e.preventDefault();root.querySelector('[data-act=jukPlay]').click();return}
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
   e.preventDefault();e.stopPropagation();
   slider.value=s.at+(e.key==='ArrowRight'?1:-1)*(e.shiftKey ? .1:1);
   slider.oninput();slider.onchange()
  }
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('canvas[data-juk]')){
   const id=c.dataset.juk;
   if(id==='guest')stage(c,{cut:2,at:0},false);
   if(id==='menu')menu(c,!S.guest&&here().id==='jukMenu'&&clean().menu);
   if(c.closest('.juk-stub')&&id.startsWith('art'))art(c,100,76).ctx.drawImage(jacket(+id.slice(-1)),0,0)
  }
  const root=el.querySelector('.juk');if(root&&!S.guest)init(root,clean())
 }
 function spinOnce(d){
  const {state:s}=d;d.start=performance.now()-s.at*1000;
  d.handle=muted()||d.failed?null:Q.audio.spin(keys[s.cut],s.at);
  if(!d.handle&&!muted())d.failed=true
 }
 function begin(root,s,line=null,index=0){
  if(s.at>=durations[s.cut]-.02)s.at=0;
  const d=live={state:s,root,owner:S,handle:null,line,index,last:s.at,failed:false};
  spinOnce(d);screen(root,s,true);
  timer=window.setInterval(()=>{
   if(live!==d)return;
   if(S.guest||S.hidden||document.hidden||S!==d.owner||conflict||!d.root.isConnected||here().id!=='jukPlay'){
    pause(true);return
   }
   const song=d.handle;
   if(song?.closed&&song.failed)d.failed=true;
   if(muted()&&song){Q.audio.giveBack();d.handle=null;d.start=performance.now()-s.at*1000}
   else if(!muted()&&!d.failed&&!song)spinOnce(d);
   const t=d.handle,dur=durations[s.cut];
   if(t?.closed){
    d.handle=null;d.start=performance.now()-s.at*1000
   }else if(t){
    if(t.ended||t.node.ended)s.at=dur;
    else if(t.node.readyState>=2&&!t.node.seeking)s.at=Math.min(t.node.currentTime,dur);
    else if(performance.now()-d.start-s.at*1000>4000){d.failed=true;Q.audio.giveBack()}
   }else s.at=Math.min(dur,(performance.now()-d.start)/1000);
   if(s.at>=dur){
    pause();s.at=dur;
    if(d.line&&d.index+1<d.line.length){
     const old=d.root.querySelector(':focus')?.dataset.act||'';
     s.cut=d.line[d.index+1];s.at=0;
     const r=repaint(d.root,s,'','',false);
     begin(r,s,d.line,d.index+1);
     if(old)r.querySelector('[data-act="'+old+'"]')?.focus({preventScroll:true})
    }else if(d.root.isConnected){screen(d.root,s,true);d.root.querySelector('.juk-note').textContent=d.line?'这张歌单放完了，留着再听。':'片子转完了。喜欢就排进歌单。'}
    save(s);return
   }
   screen(d.root,s);
   if(Math.abs(d.last-s.at)>.97){d.last=s.at;save(s)}
  },105)
 }
 function repaint(old,s,k,v,focus=true){
  const height=old.getBoundingClientRect().top;
  old.outerHTML=cabinet(s);const root=paper.querySelector('.juk');init(root,s);
  paper.scrollTop+=root.getBoundingClientRect().top-height;
  if(focus){
   const btn=(key,val)=>[...root.querySelectorAll('button:not(:disabled)')].find(t=>t.dataset.act===key&&(val===undefined||t.dataset.val===String(val)));
   const next=btn(k,v)||btn(k)||btn('jukAdd');
   next?.focus({preventScroll:true});
   const rc=next?.getBoundingClientRect(),base=paper.getBoundingClientRect();
   if(rc&&(rc.bottom>base.bottom||rc.top<base.top))next.scrollIntoView({block:'nearest'})
  }
  return root
 }

 function action(key,val,btn){
  if(!key.startsWith('juk'))return false;
  if(S.guest||S.hidden||dlg.open)return true;
  const root=btn.closest('.juk'),s=live?.state||clean(),j=Number(val),i=s.cut;
  if(key==='jukPaper'&&here().id==='jukMenu'){
   s.menu=!s.menu;save(s);refresh();paper.querySelector('[data-act=jukPaper]')?.focus({preventScroll:true});return true
  }
  if(key==='jukFrom'||key==='jukRecall'){
   pause();
   if(key==='jukFrom')s.cut=2;
   else if(s.sent[j]?.length){s.order=s.sent[j].slice();s.cut=s.order[0];s.to=j}
   s.peek=false;s.at=0;save(s);go('jukPlay');
   paper.querySelector('.juk')?.scrollIntoView({block:'nearest'});return true
  }
  if(!root||here().id!=='jukPlay')return true;
  const valid=Number.isInteger(j)&&j>=0&&j<(s.four?4:3);
  let note='',panel=false,start=false,line=null,index=0;
  const choose=next=>{
   pause();s.at=0;s.peek=false;s.cut=next
  };
  switch(key){
   case 'jukPlay':
    if(live){pause(true);return true}
    start=true;break;
   case 'jukNext':
    start=!!live;
    if(live?.line){
     line=live.line;index=(live.index+1)%line.length;choose(line[index])
    }else choose((i+1)%(s.four?4:3));
    break;
   case 'jukRestart':choose(i);start=true;break;
   case 'jukSelect':
    if(!valid){note='第四只钮在哪儿？先选画着信封的《回信》，翻一下片套。';break}
    if(i!==j)choose(j);else s.peek=false;
    break;
   case 'jukFlip':
    if(i===2&&!s.peek){
     if(!s.four)s.fourDay=Q.playerDay();
     choose(3);note=s.four?'翻到了有舞鞋的一面。':'找到了！布鞋的脚尖底下写着 04。现在能听《借我半首》了。';s.four=true
    }else if(i===3&&!s.peek){
     choose(2);note='信封和舞鞋是同一张片的两面。'
    }else s.peek=!s.peek;
    break;
   case 'jukAdd':
    panel=true;
    if(s.order.includes(i))note='歌单里已经有这首了。可以先移走，再排到末尾。';
    else if(s.order.length===3)note='已经写满三格。拿下一张，就能添新的。';
    else{s.order.push(i);note='《'+cuts[i]+'》排在第 '+s.order.length+' 格。'}
    break;
   case 'jukSpot':if(s.order[j]!=null){choose(s.order[j]);start=true}break;
   case 'jukList':
    if(s.order.length){line=s.order.slice();choose(line[0]);start=true}
    break;
   case 'jukRemove':if(s.order[j]!=null){s.order.splice(j,1);panel=true;note='空出一格了。'}break;
   case 'jukUp':
    if(s.order[j]!=null&&j>0){[s.order[j],s.order[j-1]]=[s.order[j-1],s.order[j]];panel=true;note='把《'+cuts[s.order[j-1]]+'》往前移了一格。'}
    break;
   case 'jukTo':if(names[j])s.to=j;break;
   case 'jukSend':
    panel=true;
    if(!s.order.length)note='歌单还是空的。点一次「排进歌单」试试。';
    else{s.sent[s.to]=s.order.slice();s.days[s.to]=Q.playerDay();note=names[s.to]+'收到了「'+cuts[s.order[0]]+'」。去旧帖看回条吧。';Q.audio.ping()}
    break
  }
  save(s);
  const el=repaint(root,s,key,val);
  if(live)live.root=el;
  if(start)begin(el,s,line,index);
  const tip=el.querySelector(panel?'.juk-response':'.juk-note');
  tip.textContent=note;
  if(note){const box=tip.getBoundingClientRect(),visible=paper.getBoundingClientRect();if(box.top<visible.top||box.bottom>visible.bottom)notify(note)}
  if(start&&['jukSpot','jukList','jukRestart'].includes(key))el.querySelector('.juk-deck').scrollIntoView({block:'nearest'});
  return true
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(true)});
 window.addEventListener('pagehide',()=>pause(true));
 Q.modules.push({block,hydrate,action,leave:()=>pause(true)})
})();
