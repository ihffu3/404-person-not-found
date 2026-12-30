// 逆光社放完一卷空天。用天台纸板上的十二个孔描画，收进自己电脑的夜空。
(()=>{
 'use strict';
 const A='一勺星屑',B='卷尺猫',C='西瓜船',D='八楼向南',U='窗帘钩',T='三号机',H='半片山',K='梨核儿',X='小半卷',M='毛线背心',G='向晚',Y='折耳朵',P='小光圈',Z='纸飞机',J='印匣子',V='一小团蓝';
 function entry(id,site,title,person,at,text,opt){
  Q.page(id,site,title,person,at,text,opt);
  return (who,when,words,links=[])=>Q.reply(id,who||person,when,words,{links})
 }
 const add=(id,to,title)=>(Q.more[id]??=[]).push([to,title]);
 Q.people[A]={id:'shtCup',ico:'moon',hobby:'挑夜班的座，拿搪瓷勺舀西瓜，收透明的塑料片',online:'再往上走半层',sig:'谁看见我那一勺糖掉到哪层去了？',friends:[D,B,C,T],avatars:['2008 一勺白砂糖','2011 汤勺里的月牙','2020 琥珀色的北斗勺']};
 Q.people[B]={id:'shtRule',ico:'fish',hobby:'爬楼测楼间距，纸上拼模型，收工了去喂猫',online:'楼梯间那盏灯灭了以后',sig:'我这一卷从爪尖量到了胡子。',friends:[A,C,H,D],avatars:['2008 铜皮小卷尺','2012 一条有刻度的猫尾巴','2021 星线绕着两只耳朵']};
 Q.people[C]={id:'shtRind',ico:'ship',hobby:'给街边的水果写价牌，留瓜皮做小船',online:'夏天一夜来三趟',sig:'中间那一口谁也不许先吃。',friends:[A,B,D,K],avatars:['2007 缺了一角的沙瓤瓜','2012 西瓜船上的小白帆','2020 载满星光的小船']};
 Q.people[D]={id:'shtShade',ico:'star',hobby:'在楼顶拉片幕，戴墨镜给胶片盒打孔',online:'晾台收床单的时候',sig:'我家的屋顶跟你家的屋顶是一整块。',friends:[A,B,C,X],avatars:['2007 八楼的半扇窗','2011 方格投影片','2018 留在屋檐上的流星']};
 Q.doorbell.shtCup=['刚煮好的绿豆拿来垫一下。我给你去拿把大勺。','天上那一把行吗？','再踮踮脚，应该能下来。去年的糖吃到一半还堆在里头，甜到你明天早上。','shtPin-3','谁真把勺子举上天了'];
 Q.doorbell.shtRule=['别动，我把尺子的一头搁你签名下边。还空三厘米。','拿来放什么？','放爪子。前两回量好，猫偏换了个方向趴。今天一边给它空一块。','shtFilm-6','那粒脚印落在哪儿'];
 Q.doorbell.shtRind=['你坐左边吧。瓜切好了，右边留给剥瓜子的人。','吃西瓜还得剥啊？','他在瓜里找船锚。半小时前挑出来的那粒太轻，我的小船走到隔壁浴缸去了。','shtDay-5','后来拿哪一颗抛了锚'];
 Q.doorbell.shtShade=['借我看你身后那扇门。好像还少一个洞，拿灯一照，船底下会漏掉一颗星。','把那颗点亮了吧。','好嘞！你走下楼梯的时候别背过身，船就跟在你前襟上。','shtHoles-2','门外的光怎么进来的'];

 const rind=entry('shtRind','home','第一个来摊上的孩子，进去坐船吧',C,'2007-07-02 17:32',
 '带小姨出摊，碰着个敲三轮的问西瓜甜不甜。我姨说这个拿一半能当船。他挑个最大的，问能不能把他家外孙捎一程。我把中间挖干净，掏出铅笔画了扇窗，拿去给小孩看。',{tags:'夏日 西瓜船 沙瓤西瓜 夜摊 开船',skin:'sea'});
 rind(Y,'2007-07-02 17:52','我妈只许我挖一边，另一边还得给她盖着，留到明天长个大的。');
 rind('','2007-07-02 18:07','头一回听我姨说西瓜熟得快，我骑着车过来，面前堆了八十个，一只比一只大。');
 rind(Z,'2007-07-02 20:02','给你借一小片白床单当帆。往上面写数字别写十，一竖有桅杆了。');
 rind('','2008-06-18 17:20','今年第一艘船起航。盆里水浅，靠在边上就不动了。有人给我出主意，把盆摇一摇。');
 rind(A,'2008-06-18 17:24','我那勺也能借。只是小心点，背面刻着号，不归你家食堂管。');
 rind('','2011-07-16 17:17','傍晚有一艘拿上了房顶。路上被谁顺了一口，进门前我拿铅笔给它填了两道波浪。');
 rind('','2012-05-07 16:06','桌前那个带帆的就是。我姨说谁先看懂是个什么，就给他吃最中间那口。');
 rind(B,'2012-05-07 16:11','我猜出来了。上来还没到第二层就听见有人喊那艘西瓜。');
 rind('','2020-08-02 19:14','西瓜涨价了，船还是原来的价。你拿小勺往我面前一摆，我包你挖到底。');

 const shade=entry('shtShade','home','今天擦半扇玻璃，剩下半扇明天见',D,'2007-11-14 20:18',
 '暑假来帮我贴窗纸的姑娘留半边没贴，说这一面看得见晚霞。我朝西找了一个礼拜，今天开灯前忽然明白了，对面楼顶的水桶刚好把那一大片天照回来。',{tags:'窗景 水桶 镜子 天台 八楼 屋顶',skin:'star'});
 shade(X,'2007-11-14 21:46','那水桶下面有一排牙，是顶楼几户人家刷完牙的杯子挂在一起。天一亮就叫风吹得叮叮当当。');
 shade('','2007-11-15 09:04','要是它再往右挪一挪，我一睁眼就能看见自己家早饭好了没。');
 shade(A,'2008-07-07 22:05','你给我开个门，下去吃碗西瓜。楼下现在没人敢喊你了。');
 shade('','2008-07-07 22:07','我在呢。钥匙在铁把手边的小袋里，旁边那个袋子里有两包酸的，替我拿一包上来。');
 shade('','2011-07-16 18:22','今晚不放片。幕布照旧晾一会儿，夜里下楼的记得收回去。');
 shade(C,'2011-07-16 18:25','收到。我把船和瓜分开两边放了，画窗的那半边千万别搬走。');
 shade('','2012-08-08 12:05','看见从前贴的花边没？早上揭下来，背后大大方方写着我欠谁一碗冰。');
 shade('','2018-11-18 08:34','换过玻璃了。反光的桶还在，对面给它加了副小耳朵。');
 shade('','2021-09-13 20:11','后来装了一面小圆镜。西边的天就这么留在朝南的窗上，晃一下有两片红。');

 const cup=entry('shtCup','home','丢一把勺子，楼口捡到的请过来比比',A,'2008-07-08 07:29',
 '食堂的勺，背后有个七，勺口有个月牙。我去巡过一遍，水龙头和楼口垃圾桶都找过了。昨晚回家时手里一直攥着一包话梅，到楼下才觉着有一样东西轻了。',{skin:'lemon',tags:'搪瓷勺 食堂 失物 七号 话梅',links:[['shtShade-4','昨晚替谁拿的那包话梅']]});
 cup(D,'2008-07-08 07:50','小袋里没找着。你要是还上来，我顺手给你晾几块瓜皮。');
 cup(C,'2008-07-08 08:03','我盆里有把倒着的，七在上面倒过来像个拐杖。你问一下今天买菜的师傅。');
 cup('','2008-07-08 08:11','是我的。送还以后那位师傅很不乐意，说怎么把他的划船桨收走了。');
 cup('','2011-07-16 22:52','今晚这把在兜里。看见的那点光在哪儿我知道，跟我这勺子没关系。');
 cup(B,'2011-07-16 23:02','你把它拿出来我看看。楼顶上掉了个白亮的东西，我怕牙也给你磕掉一块。');
 cup('','2011-07-16 23:04','那是西瓜籽。拿灯一照背后一面发乌，我给船长当钱交了。');
 cup('','2012-07-16 21:41','一周年。七号师傅拿了个新的给我，月牙那把让我自己带回去。');
 cup('','2020-07-08 08:53','旧勺的柄上钻个眼儿，挂门边替我接钥匙。风一吹，拐杖下面亮一道。');

 const rule=entry('shtRule','home','打算把这一栋楼竖着量一遍',B,'2008-10-03 17:44',
 '小卖部淘的钢卷尺，摁住侧面能伸出老长，松手嗖地一下。我拿小本一层一层问过去，楼里一共七十多张床，二十多个冰箱，没人说得准楼梯拐角那面墙有多宽。',{tags:'楼道 量楼高 猫 卷尺 屋顶 栖川新村',skin:'pixel'});
 rule(D,'2008-10-03 17:59','把它贴在扶手边沿，你走八层能高到哪儿？');
 rule('','2008-10-03 18:03','上回顺着绕回原地。我妈让我量直的，两年级那个小的说他本子上有现成的。');
 rule(P,'2008-10-04 07:52','拍张楼梯，找个熟人站在拐角，照片上比一比。');
 rule('','2011-07-15 13:21','给社里量了顶楼那块白墙，空出两把藤椅的地方没问题。我坐那个离插座近的。');
 rule(A,'2011-07-15 13:55','得空一张给我，我借你一个塑料扇子。');
 rule('','2012-10-03 17:55','今天小的上来，捏着本子说这面墙是二十块半砖。我拿尺一合，还真是。');
 rule('','2016-02-20 08:51','尺子头上夹一撮白毛。昨晚那位量着量着，趴在窗台上睡着了。');
 rule('','2021-09-20 21:05','新买的自动卷。它都十几岁了，一听弹簧响，尾巴还跟着撅一下。');


 const call=entry('shtAsk','forum','屋顶有场流星雨，十一点前随到随看',C,'2011-07-16 18:42',
 '八楼门口拐个弯。小周搬了两把椅子，我切了半个西瓜，剩下拿来装票。上午有人说今晚有流星雨，我查不着。别白跑，来的都分一角瓜，全当上来乘凉。',{tags:'流星 天台 看星星 天文 西瓜 屋顶 纳凉',board:'天黑以后',links:[['shtShade-5','出门顺便带把扇子']]});
 call(B,'2011-07-16 18:45','先说好，没买票的也能坐，投影机那边别放水。');
 call(P,'2011-07-16 19:10','我把脚架支在墙根，谁告诉我往哪边瞧？');
 call('','2011-07-16 19:12','都看你那边呢。你能换个方向，我们还能看见西边那颗。');
 call(D,'2011-07-16 21:43','刚才右边拉开一大截白，我看见了。坐后头的姑娘有没有拍着？');
 call(A,'2011-07-16 21:49','有什么能挂在幕上一连掉三回？你头一回喊我，吃完那块瓜我再看，还来得及。');
 call(P,'2011-07-16 21:52','脚架在，镜头向外头。连亮点都没有，你们向哪头拍的？');
 call('','2011-07-16 22:42','回去了。今天赏月的、找勺子的、跟我们算瓜钱的都有，谁能给张照片当票根？');
 call(D,'2011-07-16 22:57','路上别摸兜，楼底那只花猫一直跟着你，到拐角还伸脚在找。');
 call('','2011-07-17 09:24','昨天穿背带裤的那个小孩说，给他留个位置，他进屋也要看一场。');
 call('','2012-07-16 07:16','今晚老地方。我把瓜切成细长条，举起来就跟天边那道一样。');

 const film=entry('shtFilm','dv','片头全黑，第一张图只剩下我的脚趾头',P,'2011-07-17 13:22',
 '两边都找过了。朝天的全黑，朝人的又给椅子挡一半。机位架在高处那位倒好，头上有三个白点，往右一走，正好在肩膀上碰着。',{board:'屋顶放映',tags:'机位 录像 星星 观星 星轨 天台',links:[['shtAsk-6','当时往哪儿拍']]});
 film(D,'2011-07-17 13:48','换卡的时候你也别站在前头。我往这张上数了一下，你有六根脚趾。');
 film('','2011-07-17 14:03','那只小的是我隔壁的。刚才有人来管我要了，叫我冲大一点。');
 film(B,'2011-07-17 14:24','你那张白点，是不是穿过肩膀接着往天上去了？');
 film('','2011-07-17 14:52','白点停在领口，然后就看见有人伸手拿瓶汽水。');
 film(Y,'2011-07-17 16:03','汽水瓶给你挡住的那片幕上，还绕过来一根尾巴。');
 film(B,'2011-07-17 16:35','猫爬上我的片袋，压出来一个梅花脚印。我现在认得出来，前头那瓣小一点。');
 film(D,'2011-07-18 12:41','你们把白点那个角留着，明年借我一天。');
 film('','2012-07-15 16:51','今天刚好到期。角上粘的是相纸，拿手指搓掉，别剪。');

 const pin=entry('shtPin','radio','打电话来的朋友，勺子先不要洗',G,'2011-07-18 19:50',
 '十分钟前热线里有位小伙子，说他的一只勺把流星送上了天。后面进来的两通，问搪瓷勺哪里有卖，问洗了还有没有用。小伙子留过话没有？导播室里有半碗绿豆。',{tags:'主持人 夜话 消夏 热线 天台 当晚来信',links:[['shtAsk-5','楼顶吃瓜的那位'],['shtCup','一只编号的小勺']]});
 pin(A,'2011-07-18 19:55','我打来的时候明明说怕有人怪我。听到“勺子”两个字，你怎么就把后边那点儿全掐啦？');
 pin('','2011-07-18 19:58','后面是长音，然后咔嚓。值班生看着灯灭，自己给填了一句。');
 pin(C,'2011-07-18 20:06','举勺子的是我，朝着在梯子上头的小周，问他还吃不吃。');
 pin(A,'2011-07-18 20:12','当时他在我边上，没干别的。我点点头，他又把勺子拿回去给人家了。');
 pin('','2011-07-18 20:25','收回小勺上天的说法。导播室剩下那半碗请二位都来，你们自己商量谁刮碗底。');
 pin(D,'2011-07-18 20:33','梯子上有张空的片盒。你们把盒子给扔掉了没有？');
 pin(C,'2011-07-18 20:41','在柜子下面，塞回去扣不上，一只小把儿还露在外面。');
 pin('','2012-07-16 19:59','隔着楼能看见那头亮起来了。今天播完我自己拿着碗去凑热闹。');

 const hole=entry('shtHoles','room','寄存记录　装不了胶片的十二孔盒',D,'2012-05-06 11:16',
 '社里打算借一套小展品。盒盖上十二个孔，我压着灯照过，别的地方都是实心的。里边一张透明卡夹住一截白细线，沿着划开的槽子来回滑。一挪，线会从这头跑到那一头。',{tags:'幻灯 透明卡 放映机 手工 十二孔 自制流星',links:[['shtPin-6','怎么找到这只盒子'],['shtFilm-7','借那一角照片']]});
 hole(B,'2012-05-06 12:43','我的美工尺就在那上头搁过，隔着十二个孔画了条斜杠，还顺手贴了一点金纸。');
 hole('','2012-05-06 12:49','开晾台的小门，有人把灯架在外边。光穿过孔，映到白墙，一转身小门把它全挡住。');
 hole(A,'2012-05-06 13:27','那天进出最多的是谁？');
 hole(C,'2012-05-06 13:29','本人。我手上还有瓜汁，拿不住卡片，手指一蹭它就滑。');
 hole('','2012-05-06 13:43','那天你打我身边过了一趟，问我要不要再来一勺。我去拿碗，看见白线跑过我衬衫。');
 hole(C,'2012-05-06 13:48','还有一次找瓜子。再上去那趟送小朋友去看猫，一共三回。');
 hole(B,'2012-05-06 14:10','你们都当真了？我爸跟人说我一晚上把雨送回来三回，回家还拦我叫我把衣服晾外面。');
 hole('','2012-05-07 17:32','先不收，七月再请你来撑着灯。四家没人帮忙，一双手连船桨也摇不了。');

 const day=entry('shtDay','press','一面墙也能反复下流星',G,'2012-07-17 06:43',
 '昨夜九点，十二个小白点落到栖川新村楼顶的一块床单上。幕后的送瓜人掐着一张透明卡，点着点着，有人说是条鱼，有人说是自己小时候弄丢的那把伞。七张剪下来的星图留在楼下小摊。',{tags:'消夏晚会 放映 重演 天台故事 折纸 露天电影',links:[['shtHoles','铁皮盒的借条'],['shtAsk-10','乘凉的老地方']]});
 day(B,'2012-07-17 07:11','星图有人要我再画几张大点的。拿去垫电视柜，挪不挪都瞧得见。');
 day(C,'2012-07-17 07:21','你的纸我找到了。让我妈分掉两张，一张写七毛一斤，一张写八毛。');
 day('','2012-07-17 07:46','你那艘船又靠岸了？台面上趴一只猫，尾巴往下够很久。');
 day(D,'2012-07-17 08:05','刚刚收回去，船底少一块。有人把绳子拴在那里，想让它搁在水中间。');
 day(C,'2012-07-17 08:11','拿来当锚的是一颗玻璃球。瓜子在水上漂了两圈，谁也拴不住谁。');
 day(A,'2012-07-17 08:17','我要七毛那张。左边是我写的名字，下面还有借出去的伞。');
 day('','2012-07-17 08:36','下午见面说。我得先替小朋友捞个东西。');
 day(B,'2012-07-17 09:25','你的录音笔还在桌上。水里那支是我的圆珠笔，不出墨了，给猫看着玩。');


 const light=entry('shtLight','dv','胶轮旁边也能放一件小东西',B,'2015-05-11 18:21',
 '能留！我的花猫在旁边看了一晚。用一片很薄的白纸罩住纸盒，把灯拉到后边去。墙上那一点星光晃上两下，猫的爪子就抬上来了。你怕它跑，我在纸上描一圈试试。',{tags:'鞋灯 拍星星 透光板 机房 屋顶 放映单',links:[['rskBulb-2','三号机想留住的那一颗'],['shtHoles-2','门口那盏灯的位置']]});
 light(T,'2015-05-11 18:38','我把机子右面给你空下了，位置比较小，能放进去差不多一根半香蕉。');
 light('','2015-05-11 18:40','我去买根尺子。你们机房有地方贴纸没有？要是全铺了小广告，鱼就游不动。');
 light(T,'2015-05-11 18:43','键盘底下粘着三尺多胶带，撕下来还得找人再用手捋捋。');
 light(Y,'2015-05-11 18:50','一根半香蕉那块地方放着我的半份晚饭，给我留点空，我还没吃。');
 light('','2015-05-11 18:57','等你吃完，连盒子也借一下，剪个洞看看里头够不够摆鞋。');
 light(A,'2015-05-11 19:21','上次放电影借的伞你有没有看见？我在等它回一趟家。');
 light('','2015-05-11 20:33','伞借给楼下看车的叔叔了。灯亮时就能看见，往他身后看。');
 light(T,'2015-05-12 00:09','成了。三十几台全关的时候，轮子那一边只有猫还在替我值班。');

 const hook=entry('shtHook','pic','把一把伞挂到月亮上试试',A,'2016-05-10 08:08',
 '铜钩上边的两个眼还在吗？能过一根扁绳就好。我那把小伞上的纸都快晒卷了，晚上能撑一回。要是愿意拿出你家小半幅帘子，咱俩换个新样。',{tags:'星座 夏夜 窗子 小伞 月牙 改窗帘',links:[['brfCurtain-5','有个月亮的搭扣'],['shtLight-7','看车亭的那把伞']]});
 hook(U,'2016-05-10 08:19','过得去，系好以后请你把右边放长一点，小的往下面一够就能关窗。');
 hook('','2016-05-10 10:01','过来前先说好，我借走那把伞是画在纸上的，可别拿它出门。');
 hook(B,'2016-05-10 10:18','右边长左边短，窗外一刮风，正好自己摇起来。');
 hook(U,'2016-05-10 21:03','好了，我坐地上看正好一把伞。你到楼下看一眼，外面怎么变了个光底下只有一只脚的蘑菇？');
 hook('','2016-05-10 21:18','最底下那个弯贴漏了。再给我个回形针，明天咱让它整个拐过来。');
 hook(M,'2016-05-11 12:35','不许动！这个角正好挑着一只手套，我家小的认得它是个问号。');
 hook('','2016-05-11 18:03','再打一个，留一个月牙给问号住。');
 hook(U,'2016-05-11 18:26','帘子收起来就留一个亮点。小的管那个叫句号，而且管得特别严，晚上八点一句话也不让我说。');

 const breeze=entry('shtWind','press','星票撕开的时候两边都想留尖尖',H,'2018-03-19 12:30',
 '那天手里拿着半颗星，看散场还不愿意回家的小孩跑来跑去，突然想起屋顶那几个收瓜子当票钱的。手里多余这一把我往哪儿送？能不能帮我们把另一半补上？',{tags:'放映券 天台 露天小戏 入场证 扇子',links:[['lkrTurn-2','扇子挡的那一边'],['shtDay-5','他们拿什么压在船底']]});
 breeze(D,'2018-03-19 13:51','寄给我吧。碎的也收，幕布停了这么久，正好给孩子们补一块。');
 breeze('','2018-03-19 14:03','买票的时候让两边一人攥着一头，往中间折再展开，想撕成两张一模一样的。');
 breeze(B,'2018-03-19 14:21','从正中间偏过去一点，留个鼻子好看。');
 breeze('','2018-03-19 15:09','我在扇面上头描半面，扇子合上拿去一压，另一面也印出来了，歪着个鼻子。');
 breeze(J,'2018-03-19 15:20','下次把旧帘子也铺在底下。不小心印个小人，头顶还能有几颗。');
 breeze(C,'2018-03-19 18:56','来领一张给西瓜船裁个商标。太尖的朝下，刚好能扎在瓜蒂上。');
 breeze('','2018-03-19 21:20','分过了，给你们留着那张只差最顶上一点的。');
 breeze(D,'2018-03-20 07:51','补好了没？今晚机房有几台空着的，咱给那几个小的试一回。');

 const night=entry('shtNight','radio','小城夜班　熄灯以后，鱼先开口',T,'2020-06-13 23:05',
 '头天守机房，走得最早的人留下一张黑纸，正着看是一大一小两扇窗，反过来看明晃晃一张嘴。沙沙响了半个晚上，我把那张纸掀开，后头一声喵。',{tags:'机房值班 纸鱼 夏夜 猫爪 夜班电台 来信',links:[['shtLight-8','轮子亮在电脑旁边']]});
 night(B,'2020-06-13 23:27','多大一张嘴？我家有个懂得开窗的，这会儿还没往家走。');
 night('','2020-06-13 23:28','左耳白，尾巴三节，脑门贴一张「重启之前先问我」，你的就来领。');
 night(B,'2020-06-13 23:35','我的。脑门上的便条今天早上还在水表上，它自己拿的。');
 night(A,'2020-06-13 23:55','跟它说别走，我下班了，手里有一条剩下的鱼。');
 night('','2020-06-14 00:01','它好像听见了。等你开门，它给你看后脑勺。');
 night(C,'2020-06-14 00:24','从楼底下过，看着纸糊的那条鱼亮堂堂的。能不能让那条和我船上那条碰个头？');
 night(B,'2020-06-14 00:46','鱼头朝右，尾巴往左，到点你就拿船开过来。');
 night('','2020-06-14 01:06','你俩先下去吧。我得把耳朵底下那张纸还给值班师傅。');

 const day2=entry('shtDesk','dv','一间一间开灯，天台有地方坐了',D,'2020-07-16 20:49',
 '旧放映会的纸膜还在。前天我把十二个小孔都描进网页里，给三位老搭档送去小样。试了试，鱼的肚子朝下，伞尖朝上，船好像一脚踩进了泥里，推一推就动。',{tags:'放映会 网页动画 留言 星图 模型',links:[['shtNight-7','机房的鱼'],['shtHook-5','伞柄还得拐一下'],['shtRind-4','看它靠岸']]});
 day2(C,'2020-07-16 20:57','从前那片白纸帆没有了。拿胶片凑的这张帆总得靠根线才立得起来。');
 day2('','2020-07-16 21:13','桅杆那头试试拉两遍。画完以后还可以自己多拿一张，在上头画舵。');
 day2(A,'2020-07-16 21:38','勺子那张怎么画？我挨个点，柄太短，能喝到的只有飞过去的蚊子。');
 day2('','2020-07-16 21:46','你看角上的小星星。先画个碗，留三颗在外边，连成一串不就是了。');
 day2(X,'2020-07-16 22:04','隔着这么远看，铁皮盒上还能找得着小孩的指头印子。我拍张近的留给你。');
 day2(B,'2020-07-16 22:17','试完要是能留下刚才的画就好了。白天按窗台，晚上就能拉出同样的星星。');
 day2('','2020-07-16 22:56','我去跟机房问一问。上一届毕业班留下好几截线，正好穿到背面。');
 day2(M,'2020-07-17 07:09','你让我穿线那会儿说的是半天，把衣服拿来我都熨好了。');

 const jar=entry('shtGlass','pic','糖罐里的三颗星，我替你贴在了天花板',V,'2022-12-15 17:20',
 '收回来的盒子拆开时，正好三颗挂在一起。那会儿一勺星屑来找过早几年的屋顶放映单，蓝手套一翻出来，手背上三个小孔一列，就把片子顺便放了。第三个孔有个尖，对着下面。',{tags:'手套 放映券 小星星 夜灯 玻璃球 顶楼',links:[['wthSky-6','另有一块红薯'],['shtHoles-1','金纸留在哪条缝里了']]});
 jar(K,'2022-12-15 17:38','我倒过来拍的，里头那三颗的尖都朝上。你要不要看照片？');
 jar('','2022-12-15 17:55','你拿给船长看看。他画出来的尖也分两拨，底下两个总爱往一块凑。');
 jar(C,'2022-12-15 19:01','那是船头。整只船长得扁一点，翻跟头也慢。');
 jar(D,'2022-12-15 19:18','人齐了。今晚来验一验，流星落下去到底要用几秒？');
 jar(K,'2022-12-15 20:11','你们这帮人在楼上画的时候，给我留几颗圆的行吗？');
 jar('','2022-12-15 20:14','行。你那勺酸奶不许先搅，给我借个盖儿打孔。');
 jar(A,'2022-12-15 20:55','有一个天黑了特别好找。白边缺半月，立在天线左边。');
 jar('','2022-12-15 21:24','往后看，你的小月亮贴到我书包上了。');


 const roof=entry('shtRoof','dv','天台流星雨 · 来连一张星图',D,'2023-07-16 19:50',
 '天黑以后揭开铁盒。左手一张透光片，右手一张天台坐席票。先替谁画都可以。左下角摊头要一条鱼，楼道里缺一把伞，西瓜摊的小孩还在等一艘船。',{tags:'流星雨 看星星 星图 画星座 流星 星星 天文 观星 许愿 夜空 星空 星空壁纸 连点小游戏 连线游戏 星座图 流行雨 留星雨 流星魚 流星語 觀星 天文台 电子许愿墙 许愿墙 星座',links:[['shtAsk','当年真有一场流星雨吗'],['shtHoles','看看实物 · 铁皮盖'],['shtGlass','勺子上的月亮借给了谁']]});
 roof(B,'2023-07-16 20:02','花猫老了，尾巴一拖，屋里多了一条线。我想给它把那条鱼的尾巴补上。');
 roof(A,'2023-07-16 20:08','伞借回来以后我自己就用过一次。你们只管画，我等大雨来了摊开。');
 roof(C,'2023-07-16 20:18','画船的听我一句，先把底下封严实再放帆。不然上去我还得拎着鞋。');
 roof('','2023-07-16 20:25','画完想留一张怎么放都行。我拿周围十二颗跟你换屋顶一整晚。');
 roof(T,'2023-07-16 21:03','纸没了怎么办？我想把三号机也画进去，少两颗放插头。');
 roof('','2023-07-16 21:08','你就在空片上画。插头那两根角伸长点，接回去正好绕出一段电线。');
 roof(K,'2023-07-16 21:37','给小的看了。他说留给他的圆的那颗是月亮，别人都不可以住在上面。');
 roof('','2023-07-16 21:39','听他的。糖水在楼底下，甜的往左，不甜的回你家去。');
 add('rskBulb-2','shtLight','花猫给你看了一个通宵，灯没熄');
 add('brfCurtain-5','shtHook','那个月牙底下，借一把伞试试');
 add('wthSky-6','shtGlass','糖罐里那三颗，照到了屋顶上');
 add('lkrTurn-2','shtWind','剩下半张星票，捎上顶楼');
 add('shtAsk','shtFilm','朝天那一面拍到了什么');
 add('shtAsk','shtPin','听众打来电话，问那把勺子');
 add('shtHoles','shtDay','一年以后，又放了一回');
 add('shtDay','shtDesk','八年以后，谁来翻纸片');
 add('shtRule','shtFilm-6','白脚印落在谁手边');
 add('shtCup','shtPin-3','上一次举着谁家的勺子');
 add('shtShade','shtAsk','那一晚谁带了西瓜');
 for(const id of ['shtAsk','shtFilm','shtLight','shtHook','shtGlass','shtWind','shtDesk','shtNight','shtRind'])add(id,'shtRoof','拿一张透光片，到天台上连星星');
 add('dv','shtRoof','露台加映 · 能重播的流星雨');

 const navy='#142044',ink='#202953',coal='#11132d',sky='#598aac',teal='#27737d',azure='#406695',purple='#6f5d9f',violet='#aea1ef',rose='#f88891',plum='#925275',gold='#ffbb5a',amber='#dd7450',red='#ec525f',foam='#97f6da',grass='#4aa671',white='#fffad6',lemon='#ffef8b',ice='#cff6ff';
 const small=(g,x,y,w,h,c)=>{g.box(x,y,w,h,ink);g.box(x+1,y+1,w-2,h-2,c)};
 function spoon(g,c){
  const {line,dot}=g;line(14,17,26,4,navy,5);line(14,17,26,4,c,3);dot(11,20,9,9,navy);dot(11,20,8,8,c);dot(11,20,6,6,azure);g.star(24,3,white,2)
 }
 function melon(g,x,y,cut){
  g.dot(x,y,14,12,navy);g.dot(x,y,13,11,grass);g.dot(x,y,12,10,foam);g.dot(x,y,11,9,red);
  for(let k=0;k<8;k++)g.box(x-9+k*13%19,y-4+k*13%9,1,2,ink);
  if(cut)g.box(x-15,y-12,31,12,navy)
 }
 function tail(g){
  g.dot(13,21,9,8,ink);g.poly(ink,[4,20,5,10,13,16,20,10,22,20]);g.dot(9,20,1,1,lemon);g.dot(17,20,1,1,lemon);g.line(16,24,23,24,ink,3);g.line(23,26,26,8,ink,4);g.line(26,10,22,3,ink,4)
 }
 function fall(g,x,y,k){
  g.line(x,y,x+k,y-Math.round(k*.5),azure);g.line(x,y,x+k*.7,y-k*.35,violet);g.line(x,y,x+k*.38,y-k*.19,ice);g.star(x,y,white,2);g.pt(x+4,y+2,ice)
 }
 const artlist=[
  g=>{spoon(g,violet);for(let i=0;i<26;i++)g.box(6+i*9%11,16+i*5%9,2,2,i%4?white:ice)},
  g=>{spoon(g,white);g.dot(10,20,5,5,lemon);g.dot(13,18,4,4,azure);g.star(18,3,ice)},
  g=>{g.box(0,0,32,32,navy);spoon(g,gold);for(const [x,y] of [[8,22],[12,24],[15,18],[9,16],[18,14],[22,9],[26,5]])g.star(x,y,lemon,1);g.star(5,4,ice)},
  g=>{g.dot(13,15,12,12,ink);g.dot(13,15,11,11,gold);g.dot(13,15,7,7,amber);g.dot(13,15,3,3,lemon);small(g,14,21,18,5,white);for(let x=16;x<31;x+=3)g.box(x,21,1,3,navy)},
  g=>{g.box(0,0,32,32,rose);tail(g);for(let k=2;k<8;k++)g.box(25+(k%2),k*3,3,1,k%2?white:amber);g.box(12,26,4,2,foam)},
  g=>{g.box(0,0,32,32,purple);tail(g);g.wire(0,4,31,8,9,lemon);g.star(5,9,ice);g.star(20,12,lemon,3);g.box(9,25,8,2,rose);g.dot(13,27,2,2,gold)},
  g=>{melon(g,16,16);g.poly(ice,[16,16,24,1,32,9])},
  g=>{g.box(0,0,32,32,navy);melon(g,16,16,true);g.line(15,16,15,1,amber);g.poly(white,[16,2,16,15,27,15]);g.box(4,28,22,1,ice)},
  g=>{g.box(0,0,32,32,navy);melon(g,16,15,true);for(const [x,y] of [[5,12],[10,9],[17,13],[22,9],[17,4],[27,13]])g.star(x,y,lemon,2);g.box(5,26,26,2,teal);g.box(0,27,12,1,ice)},
  g=>{small(g,3,3,26,27,amber);small(g,5,5,12,21,lemon);small(g,17,5,10,21,azure);g.box(4,13,24,2,ink);g.star(21,10,white);g.line(17,6,25,1,rose,2)},
  g=>{small(g,2,4,28,24,ink);for(let y=7;y<26;y+=5)for(let x=5;x<29;x+=6)g.box(x,y,3,3,[lemon,violet,ice,rose,foam][(x+y)%7%5]);g.line(4,9,27,23,white)},
  g=>{g.box(0,0,32,32,navy);g.poly(purple,[0,19,16,26,32,18,32,32,0,32]);g.box(0,27,32,5,ink);fall(g,8,17,22);g.star(9,5,lemon);g.star(25,15,ice)}
 ];
 [A,B,C,D].forEach((name,i)=>Q.people[name].avatars.forEach((pic,j)=>Q.portrait(pic.slice(5),artlist[3*i+j])));


 // 同一块透光板。孔号也印在画面下面，窄屏和只用键盘时不用追着星星点。
 const nodes=[[50,58],[102,24],[163,11],[221,24],[273,14],[273,96],[221,92],[163,105],[102,92],[163,58],[221,58],[273,58]];
 const patterns=[
  {title:'猫的鱼',author:B,from:'rskBulb-2',way:[11,5,6,11,3,2,1,9,8,11],color:ice,msg:'你把那两根胡须也给照亮了。今天它没跳。趴在小鱼底下，抖了好久的耳朵。'},
  {title:'弯柄伞',author:A,from:'brfCurtain-5',way:[1,2,3,4,12,11,10,8,9],color:rose,msg:'窗帘一拉，整把伞就合在我手心里。明天去值班，我要带着这么一小把。'},
  {title:'西瓜船',author:C,from:'wthSky-6',way:[1,9,7,12,10,3,2,10,1],color:lemon,msg:'船停到楼下一只糖罐上头。我姨站在摊子上把头一抬，跟十六年前一样，问上头要不要再带半个。'},
  {title:'空片随你画',author:D,from:'lkrTurn-2',way:[],color:foam,msg:'我把新票裁下来。星星的尖一半给你，另一半压在我家晾台的花盆底。下次认准了来。'}
 ];
 const valid=n=>Number.isInteger(n)&&n>=1&&n<=12;
 const clean=xs=>Array.isArray(xs)?xs.slice(0,32).filter(valid).filter((n,i,a)=>!i||a[i-1]!==n):[];
 const limit=n=>Number.isInteger(n)&&n>=0&&n<=3?n:0;
 const same=(a,b)=>a.length===b.length&&a.every((n,i)=>n===b[i]);
 const done=(d,n)=>n===3?clean(d?.saved).length>=3:!!d?.lit?.[n];
 // 透光片只规定线条。交叉口可以先画鱼身或先画鱼尾，弯柄伞也能从柄尖起笔。
 function strokes(p,i){
  if(!p.way.length)return [[]];
  const lines=p.way.slice(1).map((b,k)=>[p.way[k],b]),paths=[p.way];
  function join(path,left){
   if(!left.length){
    if(!same(path,p.way))paths.push(path);
    return
   }
   const x=path.at(-1);
   left.forEach(([a,b],k)=>{
    if(x===a||x===b)join([...path,x===a?b:a],left.filter((_,j)=>k!==j))
   })
  }
  for(const n of [[11],[1,9],[1,10]][i])join([n],lines);
  return paths
 }
 const options=patterns.map(strokes);
 const route=(i,path)=>options[i].find(a=>path.every((n,k)=>n===a[k]));
 const guidePath=(i,path)=>i===3?[]:route(i,path)||patterns[i].way;
 const finish=(i,path)=>i<3&&path.length===patterns[i].way.length&&!!route(i,path);
 const invitation=['从鱼尾交叉处起笔。先画尾巴还是肚子？','从伞沿或弯柄起笔，把伞撑起来。','从船头或帆脚起笔，船帆和船身都要连到。'];
 function read(){
  const d=S.guest?{}:S.tasks.sht||{},i=limit(d.i);
  const paths=patterns.map((x,j)=>{
   const a=clean(d.paths?.[j]);
   return j<3&&!route(j,a)?[]:a
  });
  return {i,paths,lit:patterns.slice(0,3).map((x,j)=>done(d,j)),saved:clean(d.saved),guide:d.guide===true,pinned:limit(d.pinned)}
 }
 patterns.forEach((p,i)=>Q.echoPlace(p.author,t=>done(t.sht,i),p.from,'天台分票 · '+p.title,null,p.msg));
 const roofLetter='那天朝天拍的，都没拍到。三道光落在幕布上，头一回送西瓜，第二回找瓜子，第三回带小孩去看猫。我把灯点着，他只要推一下那张透明卡，白线就能跑过去。';
 Q.echoPlace(D,t=>[0,1,2].every(i=>done(t.sht,i)),'shtAsk','一场雨，屋顶三张票',null,roofLetter);
 const W=340,Hh=172;
 function rooftops(g,extra=0){
  const {box,dot,line,star,wire,poly,grad,glow}=g;
  grad(-extra,Hh+extra,'#111837','#212956','#454882','#98609c','#eb9296');
  // 竖屏只向上接一段夜空。天台、票根和玩家连出的每一颗星都保持原来的像素间距。
  if(extra){
   for(let n=0;n<extra;n+=4){
    const x=151+Math.round(118*Math.sin(n*.016));
    glow(x,-n,65,'#6abde611');glow(x+41,-n,23,'#b5a3ff0c')
   }
   let seed=173;
   const pick=limit=>{seed=seed*16807%2147483647;return seed%limit};
   for(let n=1;n<=extra*3;n++){
    const x=pick(W),y=-1-pick(extra);
    if(n%113===0)star(x,y,ice,2);
    else if(n%29===0)star(x,y,violet,1);
    else g.pt(x,y,n%7?azure:n%3?violet:white)
   }
  }
  glow(81,58,117,'#2388be55');glow(233,14,117,'#5547ae55');
  for(let n=0;n<68;n++){
   const x=(n*71)%346,y=89-.24*x+Math.sin(x*.089)*3+Math.cos(n*6.3)*11;
   glow(x,y,14+11*(n%3),n%2?'#79e6fa11':'#c49dff19')
  }
  for(let n=0;n<565;n++){
   const x=n*67%341,y=((n*137+Math.floor(n/9)*59)%114);
   if(y>75&&n%2)continue;
   const color=n%8===0?violet:n%5?azure:ice;
   if(n%57===0)star(x,y,white,2);else if(n%13===0)star(x,y,foam,1);else g.pt(x,y,color)
  }
  const moon=37-Math.round(extra*.83);
  glow(307,moon,29,'#faf9c356');dot(307,moon,11,11,lemon);dot(311,moon-4,11,11,'#242e59');star(321,moon+11,white,2);
  for(let n=0;n<29;n++){
   const x=n*31%340,y=81+n*41%36;
   box(x,y,6+n*9%41,1,n%2?'#ffbbda40':'#e5a4f239')
  }
  for(let j=0;j<2;j++)for(let n=0;n<44;n++){
   const x=n*8-2,y=110+(n*27+4*j)%17+j*13,w=6+(n*7)%8;
   box(x,y,w,44,j?ink:'#535489');box(x+1,y-3,Math.round(w/3),3,j?navy:'#535489');
   for(let u=1;u<w-1;u+=4)for(let r=3;r<21;r+=4)if((u+r+n*19)%3===0)box(x+u,y+r,2,1,n%4?gold:ice)
  }
  // 门外的灯正穿过胶片盒，屋面保留两把藤椅和一片西瓜船。
  for(const [x,y,w,h] of [[-4,91,36,76],[11,116,38,62],[56,136,70,39],[253,121,54,55],[301,101,44,80]]){
   box(x,y,w,h,coal);box(x-1,y,w+2,2,plum);box(x+2,y-6,6,7,ink);
   for(let u=5;u<w-6;u+=11)for(let r=7;r<49;r+=12){
    const v=((u+x)*13+r*11)%7;box(x+u,y+r,7,7,v<2?plum:v<4?azure:v===4?amber:lemon);
    box(x+u+3,y+r,1,7,navy);box(x+u,y+r+2,7,1,navy);box(x+u,y+r+6,9,1,ink)
   }
  }
  function tv(x,y){
   box(x,y,2,32,navy);for(let n=0;n<4;n++)line(x-6,y+3+n*3,x+8,y+n*3,ink);
   line(x,y+2,x-12,y-5,ink);line(x,y,x+9,y-5,ink)
  }
  tv(6,60);tv(297,91);tv(326,70);
  wire(-4,55,70,126,16,ink);wire(256,125,328,84,15,navy);wire(256,127,328,90,17,navy);
  box(19,33,3,81,coal);box(12,43,17,2,coal);box(14,48,14,2,coal);star(20,31,rose);
  for(let k=0;k<2;k++)wire(-1,36+k*4,19,45+k*4,3,ink);
  for(let x=28;x<W;x+=31)small(g,x,135,5,24,azure);
  box(0,138,W,2,navy);box(0,138,W,1,plum);box(0,150,W,4,coal);box(0,154,W,18,navy);
  for(let x=0;x<W;x+=27)box(x,156,25,14,ink);
  for(const x of [119,190]){
   line(x+1,161,x+7,146,coal,2);line(x+17,161,x+10,146,coal,2);small(g,x,145,19,6,amber);
   line(x+1,133,x+4,148,coal,2);line(x+16,132,x+18,150,coal,2);box(x+1,131,16,2,gold);
   for(let n=0;n<5;n++)line(x+3+n*3,133,x+6+n*3,144,n%2?plum:amber)
  }
  small(g,147,149,30,4,amber);box(150,153,2,8,coal);box(172,153,2,8,coal);
  dot(162,142,10,6,grass);dot(162,141,9,5,foam);dot(162,141,8,4,red);
  box(151,136,22,5,ink);box(161,130,1,12,gold);poly(white,[162,131,162,139,169,139]);
  glow(93,132,20,'#ffb74e66');small(g,87,128,11,18,amber);box(90,130,4,11,lemon);
  dot(242,148,7,6,coal);dot(242,141,6,5,coal);poly(coal,[236,140,236,133,241,138,247,132,248,142]);line(246,151,254,147,coal,2);line(254,147,255,138,coal,2);
  box(239,140,2,1,lemon);box(244,140,2,1,lemon)
 }
 function connect(g,path,tint,glimpse=false){
  const {line,star,glow}=g;
  for(let n=1;n<path.length;n++){
   const [x,y]=nodes[path[n-1]-1],[X,Y]=nodes[path[n]-1];
   if(glimpse){const dist=Math.hypot(X-x,Y-y),steps=Math.floor(dist/4);for(let j=1;j<steps;j++)g.pt(x+(X-x)*j/steps,y+(Y-y)*j/steps,'#ddd9ffad')}
   else{line(x,y,X,Y,tint+'41',3);line(x,y,X,Y,tint)}
  }
  for(const n of new Set(path)){const [x,y]=nodes[n-1];glow(x,y,10,tint+'99');star(x,y,white,3)}
 }
 function board(g,i,path,guide=true,playing=true){
  const row=patterns[i];
  rooftops(g);
  if(playing)connect(g,row.way,row.color,true);
  connect(g,path,row.color);
  if(!playing)return;
  nodes.forEach(([x,y],k)=>{
   const lit=path.includes(k+1),next=guide&&guidePath(i,path)[path.length]===k+1;
   const tip=!guide&&i<3&&(path.length?path.at(-1)===k+1:options[i].some(a=>a[0]===k+1));
   g.glow(x,y,9,lit?row.color+'82':'#84f4fe45');
   if(next||tip){g.dot(x,y,9,9,next?lemon:foam);g.dot(x,y,8,8,navy)}
   g.star(x,y,lit?row.color:next?lemon:white,lit?4:3)
  })
 }
 const imageOf=(x,slot,kind='ticket')=>`<canvas role="img" data-sht-img="${kind}" data-sht-n="${slot}" aria-label="${esc(x)}" width="${W}" height="${Hh}"></canvas>`;
 const oldPath=(d,i)=>i===3?d.saved:patterns[i].way;
 Q.covers.shtGlass=()=>Q.coverCanvas('data-sht-img="glass" data-sht-n="2"',W,Hh);
 Q.covers.shtHook=()=>Q.coverCanvas('data-sht-img="hook" data-sht-n="1"',W,Hh);


 function instructions(d){
  const i=d.i,a=d.paths[i],way=guidePath(i,a);
  if(i===3)return a.length<3?'挑至少三颗不同的星，想画什么都行。同一颗隔一下还能连回来。':'可以继续添线，或者拉一下片子，把这一张留在天台。';
  if(a.length===way.length)return '线穿好了。拉一拉片子，朝屋顶上看！';
  if(d.guide)return '下一颗是 '+way[a.length]+' 号，沿着金圈连。';
  if(!a.length)return invitation[i];
  return '从 '+a.at(-1)+' 号沿虚线走。同一条线只描一次。'
 }
 const setBtn=(k,x,n,active=false,props='')=>b('sht'+k,x,n,'sht-key','aria-pressed="'+!!active+'" '+props);
 const canvasFor=(d)=>{
  const i=d.i,path=d.paths[i],way=guidePath(i,path);
  return `<div class="sht-stars"><canvas data-sht-main height="${Hh}" width="${W}" role="img" aria-label="天台放映 · 两把藤椅、一只船和十二颗星星"></canvas>
  ${nodes.map(([x,y],k)=>`<button type="button" data-act="shtDot" data-val="${k+1}" aria-label="连到第 ${k+1} 颗" title="第 ${k+1} 颗" class="${path.includes(k+1)?'sht-lit':''} ${d.guide&&way[path.length]===k+1?'sht-next':''}" style="left:${(100*x/W).toFixed(3)}%;top:${(100*y/Hh).toFixed(3)}%"><span>${k+1}</span></button>`).join('')}
  </div>`
 };
 function view(d){
  if(S.guest)return `<figure class="sht-past">${imageOf('天台的小鱼图样',0)}<figcaption>星图样张 · 纸盒开场　${a('shtAsk','楼顶的邀请')}</figcaption></figure>`;
  const i=d.i,p=patterns[i],road=d.paths[i],free=i===3,got=done(d,i),can=free?new Set(road).size>=3:finish(i,road),way=guidePath(i,road);
  const todo=free?(road.length?road.join(' · '):'还没有穿线，先点一颗星。'):!d.guide?'描过 '+Math.max(0,road.length-1)+' / '+(way.length-1)+' 条线':way.map((n,k)=>`<span class="${k===road.length?'sht-on':k<road.length?'sht-ok':''}">${n}</span>`).join(' › ');
  return `<section class="sht" aria-label="流星雨重演">
   <div class="sht-head"><b>八楼天台　·　露天加映</b><span>铁皮片盒　/　十二孔</span></div>
   <div class="sht-row">${patterns.map((x,n)=>setBtn('Pick',(done(d,n)?'★ ':'')+x.title,n,n===i)).join('')}</div>
   ${canvasFor(d)}
   <div class="sht-numbers" role="group" aria-label="按编号连星">
    ${nodes.map((x,n)=>b('shtNum',n+1,n+1,'sht-key'+(way[road.length]===n+1&&d.guide?' next':''),'aria-label="穿到 '+(n+1)+' 号星"')).join('')}
   </div>
   <div class="sht-belt"><b>${free?'我的画':d.guide?'图样':p.title}</b><span>${todo}</span></div>
   <div class="sht-message" role="status">${instructions(d)}</div>
   <div class="sht-row"><div class="sht-row">
    ${free?'':setBtn('Guide',d.guide?'自己连':'看金圈提示','',d.guide)}
    ${b('shtUndo','退一颗','','sht-key')+b('shtClear','重新连','','sht-key')}
    </div>
    ${b('shtRun',got&&(free?same(road,d.saved):can)?'再拉一次片子':can?'拉片放流星':'试放','','sht-key beam')}
   </div>
   ${got?`<div class="sht-print">${imageOf(p.title+'的票根',i)}<div><b>${p.author} · 票背上写</b><p>${p.msg}</p>${a(p.from,'去看从前那一楼')}
     <div class="sht-row">${b('shtPin','把这张设成壁纸','','sht-key')+ (S.wall==='sht'?b('shtClearWall','换回夏末机房','','sht-key'):'')}</div></div></div>`:''}
   ${d.lit.every(Boolean)?`<div class="sht-tail">${a('shtAsk','三张票都到了，那晚下的是什么？')}　${a('shtHoles','近看那只铁皮盒')}</div>`:''}
  </section>`
 }
 function block(r){
  if(r.id==='shtRoof')return view(read());
  if(r.id==='shtGlass'||r.id==='shtHook'){
   const k=r.id==='shtHook'?1:2;
   return `<figure class="sht-past">${imageOf('用那一场星空拼成的'+patterns[k].title,k)}<figcaption>后补图　·　${patterns[k].title}　${a('shtRoof','试试亲手连一张')}</figcaption></figure>`
  }
  if(S.guest||!S.tasks.sht)return '';
  const d=read(),n=patterns.findIndex(p=>p.from===r.id);
  if(n>=0&&done(d,n))return `<aside class="sht-print" data-echo-target>${imageOf('放映小票 · '+patterns[n].title,n)}<div>${Q.replyMark(r.id)}<b>${patterns[n].author}　·　票背上写</b><p>${patterns[n].msg}</p>${a('shtRoof','带回楼顶')}</div></aside>`;
  if(r.id==='shtAsk'&&d.lit.every(Boolean))return `<aside class="sht-print" data-echo-target>${imageOf('十二颗星连出的船',2)}
   <div>${Q.replyMark(r.id)}<b>八楼向南 · 幕后的朋友说</b><p>${roofLetter}</p>
   ${a('shtHoles-6','来数一数他上下了几趟')}　${a('shtRoof','再画一张自己的')}</div></aside>`;
  return ''
 }
 function showers(g,t){
  for(let k=0;k<7;k++){
   const p=(t-k*.45)/1.17;if(p<0||p>1)continue;
   const x=80+(k*119)%237,y=2+k*19%48,step=1-(1-p)**1.43;
   const len=Math.max(1,Math.round(47*Math.sin(p*Math.PI)));
   fall(g,Math.round(x-85*step),Math.round(y+42*step),len)
  }
 }
 function cometStill(g){fall(g,78,32,39);fall(g,243,43,37);fall(g,20,80,52)}
 function wall(){
  const sky=$('sky');
  delete sky.dataset.shtWall;
  if(S.wall!=='sht'||!S.tasks.sht)return;
  const state=S.guest?S.tasks.sht:read(),i=limit(state.pinned);
  if(!done(state,i))return;
  sky.dataset.shtWall='1';
  const h=Math.max(Hh,Math.min(1120,Math.round(W*sky.clientHeight/Math.max(1,sky.clientWidth))));
  const g=art(sky,W,h),extra=h-Hh,level=Math.round(extra*(sky.clientWidth<=670 ? .24 : .46));
  g.ctx.translate(0,extra);
  rooftops(g,extra);
  g.ctx.translate(0,level-extra);
  connect(g,i===3?clean(state.saved):patterns[i].way,patterns[i].color);
  cometStill(g);
  g.ctx.resetTransform();
  $('twinkle').replaceChildren()
 }
 window.addEventListener('resize',()=>{
  if($('sky')?.dataset.shtWall)wall()
 });
 let frameId=0;
 function leave(){if(frameId)cancelAnimationFrame(frameId);frameId=0}
 function play(c,d){
  leave();
  const still=art(null,W,Hh),g=art(c,W,Hh),root=c.closest('.sht-stars'),i=d.i;
  board(still,i,oldPath(d,i),false,false);
  root.classList.add('sht-playing');g.ctx.drawImage(still.c,0,0);
  if(reduce||S.quiet){cometStill(g);return}
  const start=performance.now();
  let last=-100;
  function frame(now){
   frameId=0;
   if(S.hidden||document.hidden||!c.isConnected||here().id!=='shtRoof')return;
   const t=(now-start)/1000;
   if(now-last>=32){g.ctx.drawImage(still.c,0,0);showers(g,t);last=now}
   if(t<4)frameId=requestAnimationFrame(frame);
   else{g.ctx.drawImage(still.c,0,0);cometStill(g)}
  }
  frameId=requestAnimationFrame(frame)
 }
 function hydrate(el){
  const d=read();
  for(const c of el.querySelectorAll('canvas[data-sht-img]')){
   const i=limit(+c.dataset.shtN),g=art(c,W,Hh);board(g,i,oldPath(d,i),false,false);cometStill(g)
  }
  const c=el.querySelector('canvas[data-sht-main]');
  if(c)board(art(c,W,Hh),d.i,d.paths[d.i],d.guide,true)
 }
 function action(key,v,btn){
  if(!key.startsWith('sht')||here().id!=='shtRoof'||S.guest)return false;
  const d=read(),{i}=d,n=+v,p=patterns[i],road=d.paths[i],speak=paper.querySelector('.sht-message');
  const warn=t=>{speak.textContent=t;notify(t);return true};
  let start=false,msg='',focus=key,which=v;
  if(key==='shtPick')d.i=limit(n);
  else if(key==='shtGuide')d.guide=!d.guide;
  else if(key==='shtUndo'){
   if(!road.length)return warn('没穿过线，先点一颗试试。');
   road.pop()
  }else if(key==='shtClear'){
   d.paths[i]=[];msg=done(d,i)?'这回重新画，上一张票根还在。':'留了一张空片。'
  }else if(key==='shtDot'||key==='shtNum'){
   if(!valid(n))return true;
   if(i!==3&&road.length===p.way.length)return warn('已经画好了。拉片放流星，或者退一颗。');
   if(road.at(-1)===n)return warn('线上已经有这一颗。要退回去，用「退一颗」。');
   if(i!==3&&!route(i,[...road,n])){
    if(d.guide)return warn('线留在原来的地方。下一颗可以穿 '+guidePath(i,road)[road.length]+' 号。');
    return warn(!road.length?invitation[i]:road.length>1&&road.at(-2)===n?'这条线已经亮了，试试另一条虚线。':'这里连不过去，笔头还在 '+road.at(-1)+' 号。')
   }
   if(road.length===32)return warn('这一根线到头了。拉一下片子，留下来。');
   road.push(n);
   const next=d.guide&&guidePath(i,road)[road.length];
   if(next)which=String(next);
   else if(finish(i,road)||road.length===32){focus='shtRun';which=''}
  }else if(key==='shtRun'){
   if(i<3&&!finish(i,road))return warn(instructions(d));
   if(i===3){
    if(new Set(road).size<3)return warn('空片先挑三颗不同的星。');
    d.saved=[...road]
   }else d.lit[i]=true;
   msg='天台收下了！往下翻，有人在票背上留了话。';start=true
  }else if(key==='shtPin'&&done(d,i)){
   d.pinned=i;S.wall='sht';msg='壁纸换好了。收起窗口看看。'
  }else if(key==='shtClearWall'){S.wall='sky';msg='换回了夏末机房。';focus='shtPin';which=''}
  else return false;
  const previous=btn.closest('.sht').querySelector('.sht-stars').getBoundingClientRect().top;
  S.tasks.sht=d;
  if(key==='shtPin'||key==='shtClearWall'||start&&S.wall==='sht'&&d.pinned===i)wallpaper();
  refresh();
  const root=paper.querySelector('.sht');
  const target=root.querySelector('[data-act="'+focus+'"][data-val="'+which+'"]');
  if(msg)root.querySelector('.sht-message').textContent=msg;
  if(start){
   Q.audio?.ping();
   play(root.querySelector('[data-sht-main]'),d);
   const rect=root.querySelector('.sht-stars').getBoundingClientRect(),win=paper.getBoundingClientRect();
   if(rect.top<win.top||rect.bottom>win.bottom)paper.scrollTop+=rect.top-win.top-5
  }else if(key==='shtDot'||key==='shtNum')paper.scrollTop+=root.querySelector('.sht-stars').getBoundingClientRect().top-previous;
  target?.focus({preventScroll:true});
  if(msg&&key!=='shtClear')notify(msg);
  return true
 }
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden||!frameId)return;
  leave();
  const c=paper.querySelector('canvas[data-sht-main]'),d=read();
  if(c&&done(d,d.i)){const g=art(c,W,Hh);board(g,d.i,oldPath(d,d.i),false,false);cometStill(g)}
 });
 Q.starsPrint=()=>{
  if(S.guest)return;
  const s=read(),i=[3,s.pinned,0,1,2].find(n=>done(s,n));
  if(i==null)return;
  const g=art(null,W,Hh);board(g,i,oldPath(s,i),false,false);cometStill(g);return g.c
 };
 Q.modules.push({block,hydrate,action,leave,wall})
})();
