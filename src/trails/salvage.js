// 晾衣场的旧物。网上重新过一回秤，过去的纸条和领回后的回话分开。
(() => {
  'use strict';
  const A='白帆晒被',B='纸壳哨',C='铜鼻梁',D='页脚注',E='向晚',G='图书角';
  function post(id,site,author,date,title,text,opts){
    Q.page(id,site,title,author,date,text,opts);
    return (who,at,body,links=[])=>Q.reply(id,who||author,at,body,links);
  }
  const add=(from,to,label)=>(Q.more[from]??=[]).push([to,label]);
  add('mlkWake-3','slvSail','走亲戚那天，一床被没跟着出门');
  add('mrbPlay-1','slvBeam','架子底下还摆过三包铁，去资料室拎一拎');
  add('bkfFair-1','slvPress','土豆戳没干，书角翘起来了怎么办');
  add('mthMend-6','slvNotice','礼堂拆下来的夹子，过秤该不该算');
  add('bkfError-4','slvPickup','旧布摊边上还有人在问，一件压纸的家伙找着没有');
  add('press','slvNews','有人骑着车，听报纸响就能报出个价来？');
  add('room','slvBeam','一根杆秤，三包旧铁，来试试能不能端平');
  add('slvNews','slvNotice','八年后，纸壳哨一个人过来收了');
  add('slvSail','slvGone','又一回收被子，丢的是晾衣架下头的东西');
  add('slvBird','slvYard','往车后头挂块旧布片，怕错收');
  add('slvCopper','slvRods','借秤簿里一对小灯笼似的铜点');
  add('slvPress','slvPrint','压书那件老东西有照片了');
  add('slvPrint','slvBeam','照这张相片再试一次');
  add('slvRods','slvBeam','两根杆秤都能拎起来试');
  add('slvNotice','slvYard','师傅的旧规矩漏了一条');
  add('slvGone','slvYard','纸壳哨回到院子里，先把包卸下来');
  add('slvYard','slvPickup','书市开张那天早上');
  add('slvPickup','slvBeam','留在桌上的纸签，可以拿来再过一回秤');
  add('slvLesson','slvBeam','晒被子的地方，换个玩法');

  Q.people[A]={id:'slvSail',ico:'ship',sig:'把背面翻过来，也给它半天太阳。',
    online:'晾衣绳上的影子移到台阶前',hobby:'看屋顶白布往哪边鼓，给邻居带一句明天晒不晒',
    friends:[B,C,'绒布圈'],avatars:['2007 蓝布边的白被单','2013 竹拍上的红结','2020 窗外一行小夹子']};
  Q.people[B]={id:'slvBird',ico:'folder',sig:'您先抖一抖，报纸中间容易夹钱。',
    online:'三轮车停到车棚，数完扎纸绳',hobby:'看各家拆下来的纸盒底，收齐一套印在箱角的小动物',
    friends:[A,C,'车圈儿'],avatars:['2007 纸壳折的小哨','2015 绿篷三轮','2020 牛皮纸上的猫头']};
  Q.people[C]={id:'slvCopper',ico:'star',sig:'我这儿挂的星星，白天看得清。',
    online:'午饭后，徒弟把门口长凳搬出来时',hobby:'收旧秤，拿剩下的铜丝给邻居修眼镜腿',
    friends:[A,B,'帆布扣'],avatars:['2007 一副细铜眼镜','2014 并在一块的秤星','2023 小葫芦秤砣']};
  Q.doorbell.slvSail=['脚底板上沾着一小片桂花。你是从架子那头过来的吧？等一会儿，我去把窗户推开，屋里也沾一点。','怎么把香味带进屋？','上回收被子的时候折了两折，一抱进门就有了。妈说折三折更香，我们俩刚才还在楼下比划。','mlkWake-3','也有起大早来不及收的一天'];
  Q.doorbell.slvBird=['鞋底那道纹，像我今儿从纸盒上剪下来的一条鱼骨头。盒子挺有趣，撕掉顶上那条封箱带，底下的猫才肯张嘴。','猫肚子里原来装的什么？','一整箱玻璃杯。里面软纸一层隔一层，我家那只钻进去，光露出尾巴尖儿，喊了一下午才答应。','slvNews-3','以前还从报纸里抖出过这个'];
  Q.doorbell.slvCopper=['有人进来，我先朝桌子底下看一眼。昨儿修一条眼镜腿，镜片滚下来，走了半个铺子，今天还没找到。','它怎么走那么远？','徒弟说它是圆的。我趴下来瞧了瞧，是我坐的这条凳子歪。挪开一只脚，镜片又滚回来啦。','slvRods-3','这有一根见着斜的就不肯歇'];
  const news=post('slvNews','press',E,'2007-09-01 07:21','收旧报的师傅把一封没拆的信送了回来',
    '昨天下午，一辆装着旧报纸的三轮车在桥湾转了三圈。师傅手里举着一封信，没人认，最后还是报封上用铅笔画的半只烧饼帮了忙。早市烧饼摊的，正等儿子写信来。',{
      board:'街巷短讯',tags:'收旧报 收废品 收破烂 旧报纸 废纸 回收 三轮车 桥湾 烧饼 旧书信',
      detail:'父子俩收废纸有个习惯，先解开绳，抖两下，抖出来的东西交还人家。旧报纸一摞，硬纸板另算。路远时用一片纸板卷只小哨子，响到巷口，听见的人就把纸箱子拎下来。'});
  news(B,'2007-09-01 08:03','哨子是我吹的。报纸是我爹抖的。昨天有个人问，听一听响就能知道多少钱？我爹说能听出来里头夹没夹一把沙子。');
  news('车圈儿','2007-09-01 08:34','烧饼我知道。比报纸贵一毛，只画半个试问那一半归谁？');
  news(B,'2007-09-01 09:12','摊上拿报纸包芝麻，画半个是还没炒的。抖出来一小袋芝麻，爹叫我跟着送回去，小袋戳破了个角。');
  news('','2007-09-01 09:36','怪不得。记者昨晚接到摊主电话，说你们回去那条路，小麻雀站成一排。');
  news('三块五','2007-09-01 11:18','请问有人捡到昨天晚报的第四版没有？师傅下楼收走了，又跑上来还我三张，独独少卖书那张。');
  news(B,'2007-09-01 11:42','翻到摆烧饼的板子下面看看，我爹说拿一张给你垫零钱，你点的头。');
  news('三块五','2007-09-01 12:28','在找零那个碟子下头，找着了。认不得自己点的头，这下全街都知道。');

  const bird=post('slvBird','home',B,'2007-09-01 12:55','谁还要一只会响的纸壳子',
    '换过两回门口的牌子，熟客听声就来，倒没人看牌子。今天吹出一只麻雀，剩下那摞纸太软，算了，明儿剪一张硬的给我爹。',{
      skin:'pixel',tags:'废品站 收购站 纸箱 硬纸壳 口哨 废品回收 麻雀',links:[['slvNews','它们排着队跟了我一路']]});
  bird(A,'2007-09-01 13:21','拿两只，我挂一只在窗下。天要刮起来，得早些上楼收被子。');
  bird('','2007-09-01 13:38','哨子得有人吹。你看哪家小孩肯老在你窗下等风，送给他算了。');
  bird('','2011-05-16 17:27','爹让我蹬车，他坐后头，两条腿还伸到外头指路。回去的时候我才想起来，后头那位比那摞报纸重多了。');
  bird(C,'2013-11-14 15:04','把你爹那根秤带来，秤纽的绳子得换了。昨儿挂起一只大纸箱，秤杆一头直拿我眼镜找地方落。');
  bird('','2015-01-08 16:18','明天起我自己蹬，爹去看铺子。新裁了块绿篷布，绕车三圈，留一扇口，专放夹在报纸里忘了拿的东西。');
  bird('','2020-10-14 11:28','纸箱子底下印小猫，十只攒齐了九只。缺白耳朵那只。我爹拿小刀刮了两下说，补上了。');
  bird('','2023-08-17 09:44','车把让给徒弟，他拿手机学我吹哨。今早车还在巷口，手机搁柜台上响，收报的人挤了我一屋子。');

  const sail=post('slvSail','home',A,'2007-09-02 16:37','楼顶开出两条船，哪家还少一只枕套',
    '天一晴，竹竿搭起来，我妈晾一床，我晾一床。站到台阶下头看，白布往前一兜，哪天给它找条河就能出门了。今儿收上来还多了件小的，四角包着蓝布边。',{
      skin:'sea',tags:'白帆 晒被 晒被子 晾衣场 晒被架 楼顶 收被子 竹竿 枕套 白被单 桥湾',links:[['slvBird-1','我还想挂只口哨']]});
  sail('绒布圈','2007-09-02 17:01','你先翻一翻，里面要是有个歪歪的梨，给我。我家那只还没长开，只缝了一边。');
  sail('','2007-09-02 17:36','梨没有。妈一抖，底下跑出来半只大脚印，是我爸昨晚擦自行车座的布。');
  sail('','2010-05-13 20:39','明早全家走亲戚。被子早收好了，到门口又叫妈拎回去一床。她说姨妈家床小，住一晚，三个人一人露一个脚丫子就行。',[['mlkWake-3','给明早送奶的捎了话']]);
  sail('四点半','2010-05-14 05:26','拿走空瓶一只。你家小箱今早空着，明早就给你照常送。');
  sail('','2010-05-14 21:24','谢啦！我们赶回来睡了，没露脚丫子。被子还摊在屋里等人。');
  sail('','2013-11-16 14:42','给竹拍拴了个红结。楼上收完这家又借那家，有人拿它拣了三次羽毛球，一拍一个准。');
  sail('','2015-01-09 12:17','新钉了一根晒被架，门口空地也能晒了。爸在架脚垫了块木头，说这么一来从早晒到晚都不用上楼。');
  sail('','2020-10-16 07:12','窗外挂了一排夹子，一个也没夹着衣服。今天借楼下那块地方晒点纸，先把夹子往底下递一半。');
  sail(G,'2022-09-10 19:06','今天玩弹子，隔壁画的那个架子，跟你们家楼下这副真像。我在电脑前头差点也蹲下去找。',[['mrbPlay-1','第一把就打远了']]);
  sail('','2022-09-10 19:32','架子底下还是那块木头。真滚过来我也不一定能帮你找，大人蹲下去，先被上头的被单蒙一脸。');

  const copper=post('slvCopper','home',C,'2007-09-04 12:25','两片镜片之间，横着一截小秤杆',
    '秤杆上嵌星的铜丝剩了一寸半。补在眼镜当中，照镜子一看，鼻梁上还有点黄。摆到摊上，熟人没一个打招呼，倒都问我眼镜卖不卖。',{
      skin:'vinyl',tags:'修秤 老秤 戥子 铜丝 铜眼镜 秤星 杆秤 手艺人 旧货摊'});
  copper(B,'2007-09-04 12:52','卖就卖吧。您在街那头捡起一角钱，隔着玻璃就能看见哪一年的。');
  copper('','2007-09-04 13:23','哪一年的我得把眼镜摘下来。捡的谁的钱能看见。纸壳哨，过来拿。');
  copper('','2013-11-15 11:59','换好秤纽。老伙计给了一包芝麻糖，正好拿来试手，一回比一回轻。徒弟嘴角粘着半颗芝麻。');
  copper('','2014-06-17 10:08','我那两根秤上，都有两颗挨着的铜星。给小孙女看，她说从左边看像冒号，歪过头去像省略号。还少四颗。');
  copper('帆布扣','2015-01-10 08:15','您拿回来那只袋子里有个小锤，刻着我爹的姓。先替我收好，午后拎两只搭扣来换。');
  copper('','2020-10-15 14:37','徒弟也戴眼镜了。今天把我的往鼻子上一架，读着对面的字，跟我说他们家理发又涨了两块。');
  copper('','2023-08-17 10:07','把小葫芦砣换下来当镇纸，风一大，桌上什么都在飞，唯有一张开店二十周年的老传单，压得纹丝不动。');

  const cover=post('slvPress','forum',D,'2013-11-16 16:18','旧书摊的封皮翘到天上了，借件压得住纸的',
    '想学那年把圆戳盖在扉页上，试盖两张，纸一潮，排在桌边自己敬起礼来。等干了想找件底下平的东西压一晚。别再叫我拿字典，我爹今天查字查到教室门口。',{
      board:'旧货调剂',tags:'收旧书 旧书摊 西门书市 书皮 压书 旧课本 借熨斗 旧熨斗',
      links:[['bkfFair-1','当年提醒我得摊开晾']]});
  cover(G,'2013-11-16 16:41','字典昨天下午还回来啦。你那次落在摊上的一张包书纸，我还夹里头没敢动。');
  cover(A,'2013-11-16 16:56','我家有把老熨斗，木头把儿，两边各一颗铜钉，一直铆到底板。早就拿来压床单边了。下面垫张干净纸，别把底下的铁锈也盖上。');
  cover('','2013-11-16 17:03','能压住一摞吗？一摞有多高我也不好说，搁桌上跟我那个茶杯一般高。');
  cover(A,'2013-11-16 17:11','能。我妈压一摞手帕，连着那摞里头夹的一瓣橘子，一晚上就没了。');
  cover('青豆尖','2013-11-16 18:31','想问橘子去哪儿了。摊上的书一打开就想吃东西，怕是都到你那儿压过一遍。');
  cover('','2013-11-17 08:17','纸都好啦。左脚那颗铜钉的底儿缺了半个牙，隔着纸压出个月牙儿。交还时我给包了块干布，搬的时候好拎。');

  const print=post('slvPrint','pic',A,'2014-06-17 12:17','熨斗翘脚那张别存，存后面秤杆平的',
    '跟街口修秤的打了个赌。我说我拎得出这件铁家伙的分量，他往我另一只手里塞了只小西瓜。赌输了。谁也没伤心，瓜切了六块，正好一人两块。',{
      tags:'老熨斗 熨斗 木把手 铜钉 缺口 并星 白线 老式杆秤 晒被 压书 旧货',
      detail:'桥湾相册　第二张\n熨斗用旧报纸照旧包一层，露着木头把。杆梢上缠了两圈白线，砣绳正压着那对上下挨着的铜点。旁边的西瓜放在凳上，没有一起上秤。照片里木把左边露了半个月亮。',links:[['slvPress-6','去年压在纸上的印子']]});
  print(C,'2014-06-17 12:29','我那眼镜差点掉到瓜皮里。拍照的手太快，头一张你还没松手，秤怎么会平。');
  print(B,'2014-06-17 12:36','问了才知道第三块是谁吃的。你们两个各两块，还有两块是我隔着车篷子伸手够来的。');
  print(A,'2014-06-17 12:52','一开始以为车里有个人。后来看到一只手伸出来，吃完还晓得把籽放进碗里，猜出来了。');
  print(C,'2014-06-17 13:19','替我留个底，左边木头上的铜钉你别动，缺口朝着把手里边，用了多少年又没挂住手。');
  print('页脚注','2014-06-17 17:46','看着就觉得沉。纸堆上留出来那半个月亮，封面印成黑的也盖不住。');
  print('','2014-06-18 09:25','西瓜够重的。我跟妈说今晚要吃个跟熨斗一样重的，她说你跟我来趟菜场，左手提一样回来。');

  const rods=post('slvRods','room',C,'2014-06-18 13:42','修秤铺送来两根秤 · 并星别看串了',
    '一根枣木杆，尾梢白线两圈，挂个小葫芦砣。另一根榆木杆，梢头裹红，配一枚厚方砣。两杆上头我都排过并星，挨在一块儿，摸起来像芝麻粘成了双。',{
      board:'百工小柜',tags:'杆秤 老秤 木杆秤 枣木秤 秤砣 修秤 并星 秤星 白线 红线 秤纽 榆木 秤钩',
      detail:'上头的提绳不动，东西挂左，砣绳在右。秤梢要是抬得高，砣就往梢头挪。梢往下沉，再把砣收回来。两边跟背后的横线平了，才看砣绳落在哪里。\n秤砣各配各的。相同的一包铁，换杆秤，砣绳就换地方。',links:[['slvPrint','昨天拿什么试的'],['slvCopper-4','小孙女眼里的冒号']]});
  rods('车圈儿','2014-06-18 13:55','冒号在杆子上，那一长排小句号里头，哪里起算？我看着它们一边走一边往回跑。');
  rods('','2014-06-18 14:12','你看见的是正反两排星，先把杆子搁稳。在门外右边那条长凳上等我，我拿一包报纸给你看。');
  rods(B,'2014-06-18 16:04','白的那根借我一上午？见我爹拎着杆子来回试，尾巴一翘他就拿手扶，刚放平又翘。');
  rods('','2014-06-18 16:23','你爹还拎着那串车钥匙呢。钥匙放桌上，少借我一根秤。');
  rods(B,'2014-06-19 08:14','钥匙搁下了，您早上送来的糖也搁下了。这下真平。');
  rods(A,'2014-06-19 08:44','照片背后我妈添了一笔，写的「两道白，挂葫芦」。她说等我想起来找，秤上的线都该褪成一个色儿。');
  rods('','2015-01-10 12:42','添一行。借三天，带砣去带砣回。西门那位送回来两个夹子，我等了好久，才见到后面抱着砣的人。',[['mthMend-6','那天先后称了两遍']]);

  const notice=post('slvNotice','press',E,'2015-01-11 07:43','绿篷车过门，报纸、旧铁和夹子分开摆',
    '昨天桥湾旧物摊，有读者守着车不肯走。拆下来的夹子算纸还是算铁？收车的年轻人递给她一截绳，把夹子夹在衣襟上。跟车走的只有旧报纸。',{
      board:'过日子',tags:'收废品 收废铁 旧货 废纸回收 废铁 旧货摊 纸箱 打包绳 夹子 过秤 过称',
      detail:'新规矩是车尾挂块花布。要卖的东西放布上，留着自家用的放凳子，退回去的纸绳盘在旁边的筐里。包好看不清的，问一声再收。',links:[['slvNews','烧饼摊那封信'],['slvBird-5','新篷子留着个口袋']]});
  notice(B,'2015-01-11 08:07','夹子问过了，邻居家的。那位大姐回去一趟多，进屋才想起挂在自己前襟上。');
  notice('燕尾夹','2015-01-11 08:38','昨天也拆下来一把。收卷的时候我一边数一边往兜里揣，结果衣裳一挂起来，架子都歪了。',[['mthMend-6','这是昨天上午称的']]);
  notice(B,'2015-01-11 08:54','你来就认花布，我把它缝在旧竹席上。竹席往地上一展，好多小孩来问今天卖不卖凉粉。');
  notice(A,'2015-01-11 09:22','我看见的是一个旧板凳，上头放着个搪瓷盘，盘里盖了一张白毛巾。换我也问。');
  notice('','2015-01-11 10:01','照片让摄影师放大了。毛巾底下是人家找钱的铁皮盒。下回我要先问了才拍。');

  const gone=post('slvGone','forum',A,'2020-10-16 11:43','桥湾晾衣场，谁帮我收了架子底下一包铁',
    '楼下喊下雨，大家往屋里抢着收东西。到屋檐底下一看，衣服都在，夹子也在，压住明天书市那叠包书纸的东西不见了。包在晚报里，拿起来压手，往下放像一只脚。',{
      board:'本地失物',tags:'晾衣场 晒被架 桥湾 废品站 被当成废品 卖废品 失物招领 铁包 旧书市 西门 旧熨斗',
      detail:'十点五十分还在。架子脚下横一块小木头，压纸的那件拿报纸裹到顶，木把不露。没贴名字。若有好心人替我收着，麻烦留一句。',links:[['slvSail-8','早上跑下来晒纸了'],['slvPress','明天拿去压书皮的']]});
  gone(D,'2020-10-16 11:52','别慌，包书纸在我这，已经晾开了。饭后我去问摆水果摊的，她十点多就在屋檐下收摊了。');
  gone('绒布圈','2020-10-16 12:05','回头看见一辆绿车，车上挂了一块花布。底下有人往席子上摆了两件，车开出去的时候我没数。');
  gone(A,'2020-10-16 12:17','刚问了纸壳哨他爸。老爷子说没见着，喝完一口茶才说，今天他没出门。');
  gone(B,'2020-10-16 12:25','等我一下。刚才推车前，看见一包晚报搁在席子掀起来的那个角上，我给抱到车上来了。');
  gone(A,'2020-10-16 12:31','你走到哪儿啦？我站在巷口能看见摆水果的，要不要追到大街上去。');
  gone(B,'2020-10-16 12:35','转了半天，我还在隔壁院子里喝茶。车有篷，三包铁都没湿。我现在推回来，劳驾你走两步下来认一认。');
  gone(C,'2020-10-16 12:38','我没喝茶。刚才坐在他们门口，眼睁睁看着你从我铺子前头跑过去两趟。认不出就过回秤。');
  gone(D,'2020-10-16 12:53','水果摊说那包挂着一片蓝线头的可能是你的。刚说完她又看了一眼，说蓝的是我的围裙。');
  gone(A,'2020-10-16 13:07','我到楼下了，谁方便去相册找一张旧照片？妈只记得「两道白，挂葫芦」。',[['slvRods-6','妈当时写在照片背面']]);

  const yard=post('slvYard','room',B,'2020-10-16 13:18','到站先别开包，晾衣场多出来一件',
    '这回是我收错了。雨一来，竹席跟着风往晒被架那边掀，我看报纸搭在花布上，就顺手拎走。车里三包都是街口拿同一天的晚报包的，两位街坊寄卖的东西不方便给人拆。',{
      board:'旧货收条',tags:'收废铁 废品回收站 纸壳哨 绿篷车 认领 铁包 三包铁 旧熨斗 失物 旧秤',
      detail:'先给三包各贴张剪纸，圆的、尖的、方的。把主人那件以前过秤的相片找出来，照着提。等找到相同的位置，交给她自己开，认过里头的记号再带走。另两包跟车回站。',links:[['slvGone-4','哪个角上多出一包'],['slvNotice','老规矩里漏做的那句']]});
  yard(C,'2020-10-16 13:25','白线和红线那两根都在。要照相片比，先找对那根杆，再看并排的两颗铜点。两根的砣可不一样沉。');
  yard(G,'2020-10-16 13:32','2014 年六月那张，我看见一边是木头把，另一边吊一只小葫芦。底下的横线是窗框吗？',[['slvPrint','第二张在这里']]);
  yard(A,'2020-10-16 13:40','是。我还要看左边那颗钉，原来那张拍得清楚，拿手机看像一粒芝麻。');
  yard(B,'2020-10-16 13:56','我拿旧笔在地上一横。摆过秤的放线里，等着摆的放外头。搁纸上画圈我怕又叫我装回车上。');
  yard(C,'2020-10-16 14:09','谁在外头看的，有没有看见我那副眼镜？别说话，你们一笑我就晓得挂在脑门上了。');
  yard(A,'2020-10-16 14:22','认出来了，钉子上缺的一小块还在。小纸签也给我，我妈要夹到相册里。');
  yard('','2020-10-16 14:29','对不起啊，着急赶车，连出声问一下也给省了。剩下两包我分别放，往后谁家给的，写在小签后头，装车前还得问清楚。');
  yard(A,'2020-10-16 14:43','你在我家楼下等的那一小时，够蹬出去好几里了。今天我把纸壳子都留好，明天你来，我先吹一声。');

  const pickup=post('slvPickup','press',E,'2020-10-17 06:56','旧书市带回三张小纸签，一张已经有主',
    '昨天下午的雨停后，桥湾一辆三轮车调头开回晾衣场。送回来的东西今天就要到西门旧布摊边压纸。三张记号，一张跟原主走，另两张今天收车时可以拆下。',{
      board:'市集一角',tags:'西门书市 二手书 旧书市 回收 领回 架脚 桥湾 纸签 旧货 铁器',
      detail:'故事是当事人同意贴出来的。收条上价钱各人收好，压在相册里的那张小签，等三张放在一起，借给资料室照个相。',links:[['slvYard-6','当场看见的一小块缺口'],['slvGone','昨天中午大家跑了几趟']]});
  pickup('车圈儿','2020-10-17 07:12','肯定是那把从不发烫的。去年的湿书拿两张桌子夹还不肯平，我说拿件铁家伙来试试。');
  pickup(A,'2020-10-17 08:03','给我留个干燥的桌角，别紧挨街边。上回压好一沓，卖茶叶蛋的掀锅盖，腾一阵白气，前头几张又弯了。');
  pickup(D,'2020-10-17 08:47','给你留好了。待会儿把绿皮那本交出去，替你看一回桌子。门口有人借走一摞旧报，等会儿回来取包书纸。',[['bkfError-4','桌上那本绿皮书']]);
  pickup(G,'2020-10-17 09:22','原来是你们压书角。我还想哪里来了这么多一模一样的小月牙，叠在一块透过去看，正好一个。');
  pickup(B,'2020-10-17 17:26','另外两张签也收好了。白帆说那张要夹在她家相册，我拿半盒芝麻糖，换她借我半天。');
  pickup('','2020-10-17 18:15','够用，照好装回去，照片给你们留一份。还有半盒糖你来带走，我们这儿替人收东西不收利息。');

  const lesson=post('slvLesson','room',G,'2022-09-11 11:21','晾衣场这副图，要不要加块垫架脚的小木头',
    '刚在机房弹了个远的。那点橘色一钻进去，我想起桥湾有副架子底下也爱藏东西。跟白帆打了招呼，找来三张纸签的合影。能不能把那天的三包铁也放到电脑里提一回？',{
      board:'机房游艺',tags:'弹子盘 晾衣场 晒被架 纸签 旧秤 过秤游戏 玻璃珠',links:[['mrbPlay-1','昨天送出去的第一颗'],['slvSail-10','架脚底下到底有什么'],['slvPickup-5','三张签借来半天']]});
  lesson('半码','2022-09-11 11:53','要是每回提起来能停一会儿，等我看清楚最好。眼睛一眨，橘色那颗都不知道上哪儿了。');
  lesson(C,'2022-09-11 13:17','秤砣挪一挪，等着它自己停。你们电脑里有没有一根直的窗框？我来找一张照片。');
  lesson('','2022-09-11 16:34','画在一张方格纸上，秤杆搁上去，直不直一眼就看出来。你带着两根来吧。');
  lesson(B,'2023-08-16 18:15','三包的东西重新拿报纸裹好了。两件用等重的铁块换掉，方圆尖三种签还按原来贴，谁也不用给人看自己家卖过什么。');
  lesson(A,'2023-08-16 19:41','我家那件拿真的来。木把擦过了，只拿它压书，记得隔张干净纸。');

  const demo=post('slvBeam','room',C,'2023-08-17 11:22','晾衣场找回一包铁 · 亲手挪挪老秤砣',
    '纸壳哨当年捎走一包不该卖的东西。来试试三包里头，哪一包该让白帆晒被拎回去。照她相册里的秤杆和记号，拿住砣绳左右挪，等杆子稳了再开口。',{
      board:'桥湾旧物桌',tags:'收废品 收破烂 卖废品 废品站 收废铁 旧秤 杆秤 老式杆秤 秤砣 称砣 秤陀 称陀 过秤 过称 称重 称东西 杆称 平衡游戏 过秤游戏 挪秤砣 杠杆 晾衣场 晒被架 旧物 旧货 压书 旧熨斗',
      detail:'老照片里，杆梢缠的是两圈白线，底下吊只小葫芦。砣绳夹着上下两颗铜星。换根秤杆，得另认记号。\n挑一包，动砣就行，别拿手扶另一头。等秤杆平了，看砣绳和照片上是不是同一个地方。认得准再揭开一个角，有一颗铜钉能作证。',links:[['slvPrint','相册里的那根杆'],['slvRods','师傅教人怎么看平'],['slvYard','收车那天是谁拿错了'],['mrbPlay-1','图书角说的晒被架']]});
  demo(A,'2023-08-17 11:38','我把照片背后那几个字又读一遍。妈连白线绕几圈也要记，头一回看我还嫌她写得多。');
  demo(B,'2023-08-17 11:45','手上这包不对，换一包接着试。秤梢抬起来的，往梢头挪，大着胆子往右头走。');
  demo(G,'2023-08-17 12:16','我借个地方搁三张新书皮。原来的角又卷起来了，找回来的那位，过来给我压一压。');
  demo(D,'2023-08-17 12:31','我挑一张去包字典，查字查到门外去那回，我爹还拿这件事跟人开玩笑。',[['slvPress','十年前借东西的帖子']]);
  demo(C,'2023-08-17 13:02','徒弟问能不能给自己挑张书皮。我看行，哪张都能拿，记得自己把卷角放平再收。');

  const ink='#242239',wine='#673854',red='#c34b4f',coral='#ff8d72',pink='#ffc5ad',maroon='#923444',
    navy='#324574',blue='#477cb3',sky='#84c5dd',fog='#cae8df',cream='#fff5cf',paperWhite='#fffbed',
    brown='#704337',rust='#ab653d',tan='#e3a364',straw='#f7d795',gold='#ffbf3f',light='#fff497',
    pine='#185047',jade='#2a846f',mint='#83c5a0',leaf='#acc858',steel='#777893',silver='#ced2ed';
  function weight(g,x,y,rod){
    const {dot:d,box:b,poly:p,line:l}=g;
    d(x,y+2,5,5,ink);d(x,y+2,3,3,tan);d(x,y+2,2,2,brown);
    if(rod){
      d(x,y+11,7,7,ink);d(x,y+11,6,6,rust);d(x-2,y+10,3,4,gold);
      d(x,y+21,10,10,ink);d(x,y+21,9,9,rust);d(x-2,y+20,7,7,tan);
      b(x-5,y+15,10,2,brown);l(x-5,y+23,x-6,y+21,light,2);
      b(x-4,y+18,3,2,light);b(x-5,y+29,11,2,ink);
    }else{
      p(ink,[x-9,y+5,x+9,y+5,x+15,y+28,x+12,y+31,x-13,y+31,x-15,y+28]);
      p(steel,[x-8,y+7,x+8,y+7,x+13,y+28,x-13,y+28]);
      p(navy,[x+3,y+7,x+8,y+7,x+13,y+28,x+7,y+28]);
      l(x-7,y+11,x-10,y+25,silver,2);b(x-4,y+12,7,10,ink);b(x-3,y+13,5,8,gold);b(x-2,y+15,3,4,rust);
    }
  }
  function clothespin({box:b,line:l},x,y,c){
    b(x-2,y,6,16,ink);b(x-1,y+1,4,14,c);l(x,y+1,x+1,y+5,cream);
    b(x-2,y+6,6,2,brown);b(x,y+7,2,1,tan);b(x,y+12,1,4,ink);
  }
  function cat(g,x,y,s){
    const {dot:d,poly:p,line:l,box:b}=g;
    p(ink,[x-s,y-1,x-s+1,y-s,x,y-s/2,x+s-1,y-s,x+s,y]);d(x,y+1,s,Math.ceil(s*.7),ink);
    p(cream,[x-s+2,y-s+4,x-s+2,y-1,x-s+6,y-3]);p(coral,[x+s-2,y-s+4,x+s-2,y-1,x+s-6,y-3]);
    for(const sign of [-1,1]){
      const u=x+sign*Math.floor(s*.42);
      d(u,y,2,2,light);b(u,y-2,1,4,pine);l(u,y+4,u+6*sign,y+2,cream);
    }
    b(x-1,y+3,3,1,coral);b(x,y+4,1,2,pink);
  }
  const avatars=[
    ({box:b,poly:p,line:l})=>{
      b(2,6,29,2,ink);p(navy,[4,6,26,6,30,23,12,27,4,22]);p(blue,[5,7,25,7,29,22,12,26,5,21]);
      p(paperWhite,[7,7,24,7,27,21,12,24,7,20]);l(9,8,13,18,sky,2);b(17,12,2,10,fog);
      b(6,3,3,7,rust);b(21,3,3,7,red);
    },
    ({dot:d,box:b,line:l})=>{
      b(14,16,4,14,brown);b(15,20,2,8,tan);d(16,11,10,9,brown);d(16,11,8,7,straw);
      for(let j=-1;j<=1;j++){l(10,11+j*3,22,11+j*3,rust);l(16+j*3,6,16+j*3,16,rust)}
      b(11,20,10,3,red);l(15,21,9,26,maroon,2);
    },
    g=>{g.wire(1,6,31,4,10,ink);clothespin(g,7,5,gold);clothespin(g,16,8,red);clothespin(g,25,4,mint)},
    ({box:b,poly:p,line:l})=>{
      p(ink,[3,16,17,4,28,8,29,23,15,28,4,21]);p(straw,[4,16,17,5,27,9,28,22,16,26,5,20]);
      p(rust,[4,17,16,20,27,9,27,22,16,26,5,20]);l(6,16,16,19,brown);
      b(10,12,4,3,brown);b(23,2,3,3,cream);
    },
    ({box:b,dot:d,poly:p,line:l})=>{
      b(2,8,18,14,ink);b(3,10,16,10,jade);p(pine,[2,8,7,4,18,4,21,8]);b(6,10,2,10,mint);
      l(23,12,27,24,ink,2);b(21,11,6,2,ink);l(14,20,24,15,rust,2);
      for(let x of [8,26]){d(x,24,5,5,ink);d(x,24,3,3,silver);d(x,24,1,1,ink)}
    },
    g=>{g.box(2,2,28,28,brown);g.box(3,3,26,26,straw);cat(g,16,17,11)},
    ({dot:d,line:l,box:b})=>{
      l(2,10,29,10,brown,2);
      for(let x of [9,23]){d(x,16,7,7,ink);d(x,16,6,6,gold);d(x,16,5,5,blue);l(x-3,16,x+1,12,paperWhite,2)}
      b(14,13,5,3,brown);b(15,13,3,2,light);
    },
    ({box:b,dot:d})=>{
      b(1,8,30,16,ink);b(2,9,28,13,brown);b(2,9,28,2,tan);
      for(let i=4;i<30;i+=6){d(i,16,1,1,gold);if(i===16){d(i,13,2,2,light);d(i,19,2,2,light)}}
    },
    g=>{g.ctx.translate(3,1);g.ctx.scale(.85,.85);weight(g,15,3,1)}
  ];
  [A,B,C].forEach((n,i)=>Q.people[n].avatars.forEach((name,j)=>Q.portrait(name.slice(5),avatars[i*3+j])));

  const W=320,H=176,X=78,Y=61,GAP=11;
  const types=['红线榆木杆 · 方砣','白线枣木杆 · 葫芦砣'];
  const packs=['圆签','三角签','方签'],bookNames=['麻雀','纸帆','白耳猫'];
  // 以并星所在的刻度比较两次平衡。秤头已经校零，两根秤的提点、受力臂相同，方砣比葫芦砣重一半。
  const load=[18,9,12],moment=s=>(s.at+2)*(s.rod?1:1.5)-load[s.pack];
  const tilt=s=>Math.max(-.17,Math.min(.17,Math.atan2(moment(s),18)));
  const place=n=>GAP*(n+2);
  const matched=s=>moment(s)===0&&s.rod===1&&s.at===10;
  function tag(g,x,y,i){
    const {box:b,dot:d,poly:p}=g;
    if(i===0){d(x,y,8,8,ink);d(x,y,7,7,blue);d(x,y,4,4,sky)}
    if(i===1){p(ink,[x,y-9,x+10,y+8,x-10,y+8]);p(gold,[x,y-6,x+8,y+7,x-8,y+7]);b(x-4,y+3,9,1,brown)}
    if(i===2){b(x-8,y-8,17,17,ink);b(x-7,y-7,15,15,red);b(x-5,y-5,11,11,coral)}
  }
  function parcel(g,x,y,i){
    const {box:b,line:l,poly:p}=g;
    p(ink,[x-23,y+7,x-11,y-1,x+12,y-1,x+23,y+7,x+23,y+36,x-23,y+36]);
    p(straw,[x-21,y+7,x-10,y,x+12,y,x+21,y+7,x+21,y+34,x-21,y+34]);
    b(x-21,y+9,39,24,paperWhite);b(x-20,y+10,37,3,ink);b(x-15,y+10,7,3,red);
    for(let j=0;j<4;j++){
      b(x-20,y+15+j*4,16-j,1,steel);b(x+4,y+15+j*4,12-j%2*5,1,brown);
    }
    b(x-1,y,2,36,brown);b(x-22,y+22,44,2,rust);b(x+18,y+7,3,28,tan);
    l(x+1,y+2,x+17,y+9,brown);l(x-1,y+2,x-16,y+8,rust);
    tag(g,x,y+22,i);
  }
  function iron(g,x,y){
    const {box:b,poly:p,line:l,dot:d}=g;
    p(ink,[x-28,y+14,x+18,y+14,x+33,y+24,x+33,y+30,x-30,y+30]);
    p(steel,[x-27,y+16,x+17,y+16,x+29,y+24,x-28,y+24]);b(x-28,y+25,59,3,navy);b(x-28,y+28,59,1,silver);
    for(let u of [x-18,x+14]){
      b(u-3,y-1,7,20,ink);b(u-2,y+1,2,15,silver);
      d(u,y+18,4,4,ink);d(u,y+18,3,3,gold);
    }
    d(x-16,y+17,2,3,ink);
    b(x-20,y-5,37,10,ink);b(x-19,y-4,35,7,brown);b(x-16,y-3,25,2,tan);b(x-11,y,9,1,rust);
    l(x-6,y+20,x+7,y+20,silver);
  }
  function windowScene(g){
    const {box:b,line:l,poly:p,dot:d}=g;
    g.grad(0,126,'#6875b0','#e3a4b2','#ffce8d');
    d(257,34,17,17,light);d(257,34,15,15,cream);
    for(let j=0;j<17;j++){
      const x=j*20-8,y=61+(j*67)%34;
      b(x,y,23,65,steel);b(x-2,y,24,3,navy);b(x+3,y-6,5,7,navy);
      for(let u=0;u<3;u++)for(let k=0;k<4;k++)b(x+2+6*u,y+6+7*k,3,4,(u+k+j)%4===1?gold:navy);
    }
    for(const x of [0,96,230,309]){b(x,0,12,138,brown);b(x+1,0,3,138,tan);b(x+4,0,5,138,rust)}
    b(0,0,W,7,ink);b(0,4,W,3,tan);
    g.wire(0,16,107,8,14,ink);g.wire(109,11,319,20,20,ink);
    for(const [x,y,k] of [[10,21,sky],[143,23,cream],[178,28,sky],[270,29,pink]]){
      p(brown,[x,y,x+27,y+2,x+24,y+30,x-3,y+29]);
      p(k,[x,y-1,x+26,y+2,x+23,y+29,x-2,y+28]);l(x+4,y+24,x+21,y+26,blue);
      b(x+3,y-4,3,9,rust);b(x+20,y-3,3,9,red);
    }
    b(0,Y-2,W,5,ink);b(0,Y-1,W,2,cream);
    for(let j=2;j<W;j+=10)b(j,Y,5,1,rust);
    b(0,111,W,20,brown);b(0,112,W,2,straw);b(0,117,W,9,rust);
    b(0,127,W,49,tan);
    for(let j=0;j<4;j++){
      b(0,128+j*14,W,1,brown);
      for(let i=0;i<4;i++){const x=i*91+j*18;b(x,128+j*14,1,14,rust);b(x+5,130+j*14,39,1,straw);b(x+22,137+j*14,56,1,rust)}
    }
    const x=283;d(x,114,16,7,pine);d(x+6,110,10,7,jade);d(x-6,107,12,5,leaf);
    for(let i=0;i<4;i++){const a=x+i*6-9;d(a,102+(i%2)*6,4,6,pine);b(a,102+(i%2)*6,2,3,mint)}
    p(ink,[x-14,118,x+13,118,x+8,139,x-9,139]);p(rust,[x-12,118,x+12,118,x+7,138,x-8,138]);
    b(x-16,114,32,8,brown);b(x-15,115,30,4,coral);b(x-7,123,4,12,tan);
    b(67,133,53,28,ink);b(68,132,50,27,cream);
    for(let j=0;j<5;j++)b(73,136+j*4,34-j%2*10,1,steel);
    b(98,140,15,13,red);b(99,141,13,11,straw);
  }

  // 提绳和两个重物始终竖直。只旋转横杆、梢上的线和铜星。
  function scene(g,s,angle=tilt(s),photo=false){
    windowScene(g);
    const {box:b,line:l,dot:d,poly:p}=g,cos=Math.cos(angle),sin=Math.sin(angle);
    const pt=(u,v=0)=>[Math.round(X+u*cos-v*sin),Math.round(Y+u*sin+v*cos)];
    const band=(left,right,y,h,col)=>p(col,[...pt(left,y),...pt(right,y),...pt(right,y+h),...pt(left,y+h)]);
    const [hx,hy]=pt(-48),[wx,wy]=pt(place(s.at));
    l(hx,hy,hx,hy+29,ink,3);l(hx+1,hy,hx+1,hy+25,cream);
    d(hx+1,hy+28,6,7,ink);d(hx+1,hy+28,3,4,tan);
    if(photo){
      iron(g,hx+2,hy+40);
      // 旧照只包了底板，露出左边铜钉的缺口。
      b(hx-27,hy+64,62,7,ink);b(hx-26,hy+65,60,5,paperWhite);
      for(let j=0;j<3;j++){b(hx-24+20*j,hy+66,15,1,steel);b(hx-24+20*j,hy+68,10,1,brown)}
    }else{
      l(hx,hy+33,hx-12,hy+50,ink,2);l(hx+2,hy+33,hx+13,hy+50,ink,2);
      parcel(g,hx+1,hy+48,s.pack);
    }
    b(wx-1,wy,3,25,ink);b(wx,wy,1,23,straw);weight(g,wx,wy+23,s.rod);
    d(X,11,8,8,ink);d(X,11,6,6,gold);d(X,11,4,4,brown);b(X-2,0,5,5,ink);
    l(X-2,17,X-6,Y-4,ink,3);l(X+1,17,X+4,Y-4,ink,3);l(X,18,X+5,Y-3,straw);
    band(-62,230,-6,13,ink);band(-60,228,-5,10,s.rod?brown:wine);
    band(-59,227,-4,2,s.rod?tan:coral);band(-57,227,3,1,s.rod?rust:wine);
    for(let i=0;i<17;i++){
      const u=place(i),r=i%4===0?2:1;
      if(i===10){for(const y of [-3,3]){d(...pt(u,y),3,3,ink);d(...pt(u,y),2,2,gold);d(...pt(u-1,y-1),1,1,light)}}
      else{d(...pt(u),r+1,r+1,brown);d(...pt(u),r,r,gold)}
    }
    for(const u of [210,217]){band(u,u+5,-7,15,ink);band(u+1,u+4,-6,13,s.rod?paperWhite:red)}
    for(const u of [-58,-51,-5,1])band(u,u+3,-6,13,u< -5?gold:tan);
    d(X,Y,5,5,ink);d(X,Y,3,3,gold);d(X-1,Y-1,1,1,cream);
    band(place(s.at)-4,place(s.at)+4,-8,16,ink);
    band(place(s.at)-3,place(s.at)+3,-7,14,s.rod?sky:gold);
    band(place(s.at)-1,place(s.at)+1,-7,14,cream);
    if(s.at===10){
      // 并星在砣绳旁仍露一半，方向和照片背题一致。
      for(const y of [-4,4]){
        d(...pt(place(10)-2,y),3,3,ink);d(...pt(place(10)-2,y),2,2,gold);
        d(...pt(place(10)-3,y-1),1,1,light);
      }
      band(place(s.at),place(s.at)+2,-6,13,cream);
    }
    if(!photo){
      p(ink,[wx-7,wy-21,wx+7,wy-21,wx,wy-10]);p(light,[wx-5,wy-20,wx+5,wy-20,wx,wy-13]);
      if(Math.abs(angle)<.003){
        for(const x of [13,312]){b(x-5,Y-1,11,3,mint);l(x-2,Y-6,x+3,Y-6,light)}
      }
    }
  }
  function emblem(g,i,x,y){
    const {box:b,dot:d,poly:p,line:l}=g;
    if(i===0){
      p(ink,[x-9,y+3,x-23,y-4,x-19,y+8,x-5,y+13]);d(x,y+2,13,12,brown);d(x+6,y-6,10,10,brown);
      d(x+7,y-5,8,8,tan);d(x+3,y+6,9,6,cream);d(x-6,y,8,6,rust);
      l(x-9,y-1,x-4,y-3,straw);p(gold,[x+14,y-8,x+23,y-5,x+14,y-3]);d(x+10,y-8,2,2,ink);
      b(x-2,y+13,1,5,ink);b(x+4,y+13,1,4,ink);b(x-12,y+17,27,2,brown);
    }else if(i===1){
      p(navy,[x-23,y+4,x+20,y+4,x+13,y+14,x-14,y+14]);b(x-18,y+6,33,2,gold);b(x-1,y-18,2,23,ink);
      p(ink,[x-2,y-16,x-2,y+2,x-17,y+2]);p(paperWhite,[x-3,y-13,x-3,y+1,x-15,y+1]);
      p(fog,[x+2,y-14,x+2,y+1,x+14,y+1]);p(red,[x,y-19,x+10,y-16,x,y-13]);
      l(x-17,y+15,x+18,y+15,blue,2);b(x+5,y+19,8,1,navy);
    }else cat(g,x,y,16);
  }
  function coverArt(g,s,last){
    const {box:b,line:l,poly:p}=g;
    b(0,0,238,131,rust);
    for(let j=0;j<9;j++){
      b(0,3+j*16,238,1,brown);b((j*71)%212,5+j*16,23,1,tan);
      l(13,11+j*16,32+j*8,11+j*16,tan);
    }
    for(let j=0;j<4;j++){b(50-j,14-j,150,111,ink);b(49-j,12-j,149,111,cream)}
    b(44,8,151,111,ink);b(45,9,149,109,[straw,sky,mint][s.cover]);b(49,12,142,102,paperWhite);
    b(51,14,138,98,[straw,sky,mint][s.cover]);b(58,14,2,98,brown);b(61,14,1,98,paperWhite);
    b(92,23,57,14,paperWhite);b(99,26,44,2,navy);b(105,31,31,1,steel);
    emblem(g,s.cover,122,65);
    b(102,97,43,2,ink);b(110,102,26,1,wine);
    for(const [x,y,dir] of [[44,8,1],[194,118,-1]]){
      const flag=dir===1?1:2;
      if(!(s.mask&flag)){
        p(rust,[x-dir,y-dir,x+dir*35,y-dir,x-dir,y+dir*35]);l(x,y+dir*34,x+dir*34,y,ink,2);
        p(ink,[x+dir*2,y+dir*35,x+dir*35,y+dir*2,x+dir*29,y+dir*32]);
        p(cream,[x+dir*5,y+dir*33,x+dir*33,y+dir*5,x+dir*28,y+dir*30]);
      }else{
        const u=x+dir*15,v=y+dir*14;
        g.dot(u,v,5,5,rust);g.dot(u+dir*2,v-1,4,4,straw);
      }
    }
    if(last)iron(g,last===1?52:184,last===1?22:89);
    else iron(g,33,79);
    clothespin(g,217,22,red);clothespin(g,224,18,leaf);
  }
  const display=(key,w,h,alt)=>'<canvas width="'+w+'" height="'+h+'" data-slv="'+key+'" role="img" aria-label="'+esc(alt)+'"></canvas>';
  Q.covers.slvPrint=()=>Q.coverCanvas('data-slv="photo"',W,H);

  const valid=(n,limit=3)=>Number.isSafeInteger(n)&&n>=0&&n<limit;
  function read(){
    const t=!S.guest&&S.tasks.slv||{},saved=valid(t.saved)?t.saved:-1;
    const s={rod:valid(t.rod,2)?t.rod:0,pack:valid(t.pack)?t.pack:0,at:valid(t.at,17)?t.at:3,
      cover:valid(t.cover)?t.cover:0,mask:valid(t.mask,4)?t.mask:0,last:t.last===1?1:t.last===2?2:0,
      done:t.done===true&&saved>=0,saved,day:Q.recordedDay(t.day),coverDay:Q.recordedDay(t.coverDay)};
    s.taken=matched(s)&&t.taken===true;
    if(!s.taken||s.mask===3&&(!s.done||s.saved!==s.cover)){s.mask=0;s.last=0}
    return s;
  }
  const signature=s=>[s.at,s.rod,s.pack,s.taken,s.cover,s.mask].join('/');
  const clothName=s=>types[s.rod]+'，'+packs[s.pack];
  function position(s){
    const d=moment(s);
    return d<0?'秤梢上翘，砣往右挪。':d>0?'秤梢下沉，砣往左挪。':'秤平了。'+(s.at===10?'绳压着并星。':'绳在并星'+(s.at<10?'左边。':'右边。'));
  }
  const description=s=>clothName(s)+'。左边挂包，右边挂砣。'+position(s);
  const refDesc='第二张。白线两圈的枣木杆，左边是木把熨斗，右边小葫芦砣的绳子压在并星上。';
  function draw(c,s){
    const g=art(c,c.width,c.height),kind=c.dataset.slv;
    if(kind==='photo')scene(g,{rod:1,at:10,pack:2},0,true);
    else if(kind==='weigh')scene(g,s);
    else if(kind==='cover')coverArt(g,s,s.last);
    else if(kind==='saved')coverArt(g,{cover:s.saved,mask:3},0);
  }

  function strip(k,labels,chosen){
    return '<div class="slvRow" data-slv-row>'+labels.map((t,i)=>b('slv'+k,t,i,'tool','aria-pressed="'+(i===chosen)+'"')).join('')+'</div>';
  }
  const sheet=(s,photo=false)=>display(photo?'saved':'cover',238,131,
    bookNames[photo?s.saved:s.cover]+'书皮。'+(photo||s.mask===3?'两角压平，两个浅浅的月牙。':
      (s.mask&1?'左上已平。':'左上翘起。')+(s.mask&2?'右下已平。':'右下翘起。')));
  const ribbon=(k,text)=>'<div class="slvRibbon"><b>桥湾旧物桌　'+k+'</b><span>'+text+'</span></div>';
  function weigh(s){
    const prompt=here().slvTicket===signature(s)&&here().slvNote;
    const hints=s.done?b('slvRecall','看我压好的书皮'):'';
    return ribbon('挑秤认包','重摆 2020 年那一车')+
      '<div class="slvPad"><div class="slvQuote">相片背题　「两道白，挂葫芦，绳搭并星。」　'+a('slvPrint','放大旧照片')+'</div>'+
      strip('Rod',types,s.rod)+strip('Pack',packs,s.pack)+
      '<div class="slvBoard">'+display('weigh',W,H,description(s))+'</div>'+
      '<div class="slvMove">'+b('slvMove','◀',-1,'tool','aria-label="砣往左挪一星"')+
      '<input type="range" min="0" max="16" step="1" value="'+s.at+'" aria-label="左右挪动秤砣" aria-valuetext="'+esc(position(s))+'" aria-describedby="slvHow" data-slv-slide>'+
      b('slvMove','▶',1,'tool','aria-label="砣往右挪一星"')+'</div>'+
      '<div class="slvHint" role="status">'+esc(prompt||position(s))+'</div>'+
      '<div class="slvFoot">'+b('slvTake','照相片验包','','primary')+a('slvRods','请教师傅')+hints+'</div>'+
      '<small id="slvHow">拖动图里的砣或下面的滑块。用方向键也能挪。杆子和窗框平行时，看砣绳压在哪颗星上。</small></div>';
  }
  function pressSheet(s){
    const complete=s.mask===3;
    return ribbon('领回旧熨斗','左脚的铜钉缺了个月牙')+
      '<div class="slvPad"><div class="slvQuote">'+(complete?'压好的这张留给你。图书角把同样的花样贴回了那局弹子下面。':
        '白帆晒被　「对啦，方签这包是我家的。挑张书皮，垫一张纸，拿凉熨斗压压翘起来的两个角。」')+'</div>'+
      strip('Cover',bookNames,s.cover)+
      '<div class="slvSheet">'+sheet(s)+'</div>'+
      '<div class="slvRow" data-slv-row>'+[1,2].map((v,i)=>b('slvIron',((s.mask&v)?'压好了 · ':'压住')+(i?'右下角':'左上角'),v,
        'tool','aria-pressed="'+!!(s.mask&v)+'"')).join('')+'</div>'+
      '<div class="slvHint" role="status">'+(complete?'两角都平了。选别的花样重压也行，压完才会换掉原来的。':
        s.mask?'一个角平了，左脚的铜钉压下来一弯小月亮。另一头还翘着。':'按图上翘起的两个角，也可用下方按钮。')+'</div>'+
      '<div class="slvFoot">'+(complete?a('mrbPlay-1','看图书角夹好的书皮')+a('mlkWake-3','听白帆说句话')+a('slvPickup-4','书摊上的小月牙'):'')+
      b('slvAgain','回去再称一回')+(s.done&&!complete?b('slvRecall','翻回压好的那张'):'')+'</div></div>';
  }
  function game(s){
    const content=S.guest?ribbon('旧相片','白帆晒被提供')+display('photo',W,H,refDesc)+
      '<p>相册和收条都能翻。动手挪砣、领回失物留给值班的街坊。</p>':s.taken?pressSheet(s):weigh(s);
    return '<section class="slvGame" aria-label="桥湾晾衣场旧物">'+content+'</section>';
  }
  function echo(id,s){
    const book=bookNames[s.saved],body={
      'mlkWake-3':'白帆晒被　「走亲戚那晚没住成，回来我妈拿那床被子裹着我看完一本小人书。今天给它换件新衣，封面画的是'+book+'。」',
      'mrbPlay-1':'图书角　「架子脚下那一包，有人帮着找回来啦。我把这张'+book+'书皮垫到弹子盒下面，卷起的两个角终于不勾衣裳了。」',
      'slvPickup-4':'铜鼻梁　「看月牙的缺口，一边高一边低。白线梢的枣木杆上，绳在并星停稳，方签那一包交还了。拿回家的是白帆家的老熨斗。」',
      'slvBird-6':'纸壳哨　「这回我在三轮车上加了块小板。写上『收走』，先请主人亲手指给我看。相册里那张方签背后，白帆替我补了一句『已还』。」'
    }[id];
    const cover=id==='mrbPlay-1'||id==='mlkWake-3';
    return '<aside class="slvEcho">'+(cover?sheet(s,true):'')+
      '<div><b>'+Q.postDate(cover?s.coverDay:s.day)+'　／　旧物桌的回信</b><p>'+esc(body)+'</p>'+a('slvBeam','回晾衣场看看')+'</div></aside>';
  }
  function block(r){
    if(r.id==='slvBeam')return game(read());
    if(r.id==='slvPrint')return '<figure class="slvPhoto">'+display('photo',W,H,refDesc)+
      '<figcaption>2014.06.17　／　第二张　·　右边的并星刚好夹着砣绳</figcaption></figure>';
    if(['mrbPlay-1','mlkWake-3','slvPickup-4','slvBird-6'].includes(r.id)){
      const s=read();if(s.done)return echo(r.id,s);
    }
    return '';
  }
  let frame=0;
  const actual=new WeakMap();
  function stop(){
    cancelAnimationFrame(frame);frame=0;
  }
  function animate(c,s,from){
    stop();
    const target=tilt(s),start=performance.now(),g=art(c,W,H);
    function renderAngle(angle){actual.set(c,angle);scene(g,s,angle)}
    if(S.quiet||reduce||Math.abs(from-target)<.001){renderAngle(target);return}
    const tick=now=>{
      if(!c.isConnected||S.hidden||S.quiet||document.hidden||here().id!=='slvBeam'){renderAngle(target);stop();return}
      const t=(now-start)/1000;
      if(t>.48){renderAngle(target);stop();return}
      const k=Math.exp(-11*t)*(Math.cos(16*t)+11/16*Math.sin(16*t));
      renderAngle(target+(from-target)*k);frame=requestAnimationFrame(tick);
    };
    renderAngle(from);frame=requestAnimationFrame(tick);
  }
  function ready(){
    return !S.guest&&!S.hidden&&here().id==='slvBeam'&&pageAllowed(Q.pages.slvBeam);
  }
  // 滑动时只更新秤杆和读数，保留手里的指针和键盘焦点。
  function shift(root,n){
    if(!ready()||!root.isConnected||!Number.isFinite(n))return;
    const s=read(),c=root.querySelector('[data-slv=weigh]'),slider=root.querySelector('[data-slv-slide]');
    if(!c||!slider||s.taken)return;
    const from=actual.get(c)??tilt(s);
    s.at=Math.max(0,Math.min(16,Math.round(n)));
    S.tasks.slv=s;
    here().slvNote='';
    slider.value=String(s.at);slider.setAttribute('aria-valuetext',position(s));
    c.setAttribute('aria-label',description(s));
    root.querySelector('.slvHint').textContent=position(s);
    animate(c,s,from);persist();
  }
  function controls(root){
    const slider=root.querySelector('[data-slv-slide]'),c=root.querySelector('[data-slv=weigh]');
    if(c&&slider){
      slider.addEventListener('input',()=>shift(root,Number(slider.value)));
      const drag=e=>{
        const bounds=c.getBoundingClientRect();
        const x=W*(e.clientX-bounds.left)/Math.max(1,bounds.width);
        const n=(x-X)/(GAP*Math.cos(actual.get(c)??tilt(read())))-2;
        if(Math.round(n)!==read().at)shift(root,n);
      };
      Q.dragSurface(c);
      c.addEventListener('pointerdown',e=>{
        if(!e.isPrimary||e.button!==0||!ready())return;
        c.setPointerCapture(e.pointerId);slider.focus({preventScroll:true});drag(e);
      });
      c.addEventListener('pointermove',e=>{if(c.hasPointerCapture(e.pointerId))drag(e)});
      c.addEventListener('pointerup',e=>{if(c.hasPointerCapture(e.pointerId)){drag(e);c.releasePointerCapture(e.pointerId)}});
    }
    const sheetCanvas=root.querySelector('[data-slv=cover]');
    if(sheetCanvas)sheetCanvas.addEventListener('click',e=>{
      if(!ready())return;
      const rect=sheetCanvas.getBoundingClientRect();
      const u=(e.clientX-rect.left)/rect.width,v=(e.clientY-rect.top)/rect.height;
      if(u<.48&&v<.52)action('slvIron','1');
      else if(u>.52&&v>.48)action('slvIron','2');
    });
    for(const row of root.querySelectorAll('[data-slv-row]'))row.addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowRight','ArrowLeft'].includes(e.key))return;
      const nodes=[...row.querySelectorAll('button')],i=nodes.indexOf(e.target);
      if(i<0)return;
      e.preventDefault();e.stopPropagation();nodes[(i+nodes.length+(e.key==='ArrowRight'?1:-1))%nodes.length].focus();
    });
  }
  function announce(root){
    const el=root.querySelector('.slvHint'),view=paper.getBoundingClientRect(),tip=el.getBoundingClientRect();
    if(view.bottom<tip.bottom||view.top>tip.top)notify(el.textContent);
  }
  function action(key,value){
    if(!key.startsWith('slv'))return false;
    if(!ready())return true;
    const kind=key.slice(3),s=read(),n=Number(value),before=s.taken;
    const prior=paper.querySelector('[data-slv=weigh]'),theta=prior?actual.get(prior)??tilt(s):0;
    let tip='',target=key,val=value??'';
    if(kind==='Move'&&!before&&Math.abs(n)===1){
      const root=paper.querySelector('.slvGame');
      if(root){shift(root,s.at+n);announce(root)}
      return true;
    }
    if(kind==='Rod'&&!before&&valid(n,2))s.rod=n;
    else if(kind==='Pack'&&!before&&valid(n))s.pack=n;
    else if(kind==='Take'&&!before){
      if(moment(s)!==0)tip='先别拆。'+position(s);
      else if(!s.rod)tip='这杆平了，梢头裹的却是红线。再看照片里那只砣是圆的还是方的。';
      else if(!matched(s))tip='平是平了，绳在并星'+(s.at<10?'左':'右')+'边。先搁一旁，换一包比一比。';
      else{s.taken=true;s.mask=0;s.last=0}
    }else if(kind==='Cover'&&before&&valid(n)){
      if(n!==s.cover){s.cover=n;s.mask=0;s.last=0}
    }else if(kind==='Iron'&&before&&(n===1||n===2)){
      s.mask|=n;s.last=n;
      if(s.mask===3){
        if(!s.done)s.day=Q.playerDay();
        if(!s.done||s.saved!==s.cover)s.coverDay=Q.playerDay();
        s.saved=s.cover;s.done=true
      }
    }else if(kind==='Again'&&before){
      s.taken=false;s.at=3;s.rod=0;s.pack=0;s.mask=0;s.last=0;
    }else if(kind==='Recall'&&s.done){
      s.taken=true;s.at=10;s.rod=1;s.pack=2;s.cover=s.saved;s.mask=3;s.last=0;
    }else return true;
    S.tasks.slv=s;here().slvNote=tip;here().slvTicket=signature(s);
    if(s.taken!==before||kind==='Recall'){
      target=s.taken?'slvCover':'slvRod';val=s.taken?s.cover:s.rod;
    }
    stop();refresh();
    const root=paper.querySelector('.slvGame');
    if(root){
      const el=root.querySelector('[data-act="'+target+'"][data-val="'+val+'"]');
      el?.focus({preventScroll:true});
      if(s.taken!==before)root.scrollIntoView({block:'start',inline:'nearest'});
      el?.scrollIntoView({block:'nearest',inline:'nearest'});
      if(!s.taken&&prior)animate(root.querySelector('[data-slv=weigh]'),s,theta);
      announce(root);
    }
    return true;
  }
  const returned=t=>t.slv?.done===true&&valid(t.slv.saved);
  Q.echoPlace(A,returned,'mlkWake-3','走亲戚那天，回到家还翻了本小人书');
  Q.echoPlace(B,returned,'slvBird-6','三轮车尾多了块收东西的小木板');
  Q.echoPlace(C,returned,'slvPickup-4','月牙和并星对上了');
  Q.echoPlace(G,returned,'mrbPlay-1','晾衣场的弹子盒下添了一张书皮');
  Q.modules.push({block,action,leave:stop,hydrate(el){
    const list=el.querySelectorAll('canvas[data-slv]');
    if(!list.length)return;
    const s=read();for(const c of list)draw(c,s);
    const root=el.querySelector('.slvGame');
    if(root&&!S.guest)controls(root);
  }});
})();
