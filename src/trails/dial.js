// 江面电台·摊前摊后。旧机的刻度只对应台里保存的三段市声，所有内容均有字幕。
(() => {
 'use strict';
 const A='桃尖白',B='蒲扇边',C='小红针',D='电波糖',M='向晚',T='打孔纸',Y='筷子笼',F='二号浮标',K='小满杯',L='贝壳扣',G='图书角';
 function post(id,site,title,author,at,text,opts){
  Q.page(id,site,title,author,at,text,opts);
  return (name,time,body,links=[])=>Q.reply(id,name,time,body,{links})
 }
 (Q.more['btlButton-5']??=[]).push(['frqBack','后盖挖好圆孔，三根天线没处藏了']);
 (Q.more['pgrDial-6']??=[]).push(['frqBasket','吆喝完吊下三只篮子，那份桃子该给谁']);
 Q.echoPlace(K,t=>!!t.frq?.done,'btlButton-5','小满杯把收音机转过来给你看');
 Q.echoPlace(T,t=>!!t.frq?.done,'pgrDial-6','菜篮子里多捎了一张电台小画');

 const photo=post('frqPhoto','press','露天早市，三张脸只照到一张半',M,'2007-07-08 10:04',
  '昨晨跟着电台到摊前收几声叫卖。左手卖桃的，一见镜头就去弯腰解绳子。右手修扇的举起一把大蒲扇，遮去自己半张脸。楼上那一位倒是正好，探出头来喊「拍完没有，我好往下放」。',
  {board:'栖川一早',tags:'露天早市 叫卖声 老街 吆喝 录音 桃摊 修扇摊 楼上 一张半',
   links:[['frqFruit','低下头去解的那道绳'],['frqFan','右手那一把蒲扇'],['frqMorning','再去这条街上照一回']]});
 photo(A,'2007-07-08 10:17','记者同志，我解的是鞋带。您把脚底下那根踩了快有一分钟，我朝后拽，您就朝我这边靠。');
 photo(M,'2007-07-08 10:31','怎么不出声？我当时正在找个能把一筐都收进去的角度。');
 photo(A,'2007-07-08 10:48','台里那个戴耳机的伸手比画，叫我再来一声。我怕喊出来第一句就是您往边上挪挪。');
 photo(C,'2007-07-08 11:02','我比的是一只脚。手指头往下指，没想让你再喊。倒又收着一声，算我赚到了。');
 photo(B,'2007-07-08 11:29','听见我那把扇子了么？这把正着摇没声，反过来摇，跟兜里有半碗干豆子一样。');
 photo(C,'2007-07-08 11:44','先以为有人下楼倒豆浆。赶忙把机器抱高，手一滑，差点塞进楼上放下来的大篮子。');
 photo(M,'2007-07-08 13:04','这张寄到晚报的照片里有一只手在接。你们有地方贴横的没有？差半寸就能拍到篮底。');
 photo(B,'2007-07-08 13:52','把角折进去一点，我借你半面扇子贴。那半张脸你得给我补齐了。');

 const fruit=post('frqFruit','radio','桃子那一嗓子，想借回来给家里听',A,'2007-07-09 08:05',
  '家里人说我头天守摊，嗓子细得从秤盘这头听不过去。第二天正好碰上电台举着话筒来。想问有我那一句没有，给我爸听听，最好拣鞋带松了以后那遍。',
  {board:'摊前摊后',tags:'桃子来喽 桃摊 街头叫卖 叫卖录音 早市 鞋带 市声',
   links:[['frqPhoto','谁踩着我的鞋带'],['frqScale','开摊前我自己挑的一个桃'],['frqCut','几年以后才翻出来的一小段'],['frqDial','拧一拧窗台上的小机器']]});
 fruit(C,'2007-07-09 08:34','两遍都有。第一遍旁边有个人大声问我找不找零，第二遍秤砣打在盘上，铛。');
 fruit(A,'2007-07-09 08:46','第二遍我要了。家里这杆秤用好多年，我爸听见那一声就知道我站在哪儿。');
 fruit(D,'2007-07-09 09:05','我替她听过了，还真能到对面。对面开窗问了一句甜不甜。');
 fruit(A,'2007-07-09 09:12','你们把窗打开往下看。我给你们拣个头上泛白的，先装到篮里。');
 fruit(C,'2007-07-09 09:29','外头挂钩是我们楼下晒被子的。楼上录音间这扇小窗推不开。');
 fruit(A,'2007-07-09 09:33','晚了。一条棉被底下有个人朝我竖了下大拇指。');
 fruit(D,'2007-07-09 09:50','我去要。咱们台里借出去的东西，没有隔天再追的。');
 fruit(C,'2007-07-09 11:25','回来了。捧着一小碟切成六瓣的，两只手不舍得松。起先分了八瓣。');

 const fan=post('frqFan','radio','试扇的请把扇子反过来',B,'2007-07-10 15:06',
  '不是我往里头缝豆子。补了边，还没抽干净的几粒碎蒲草，轻轻一扇留在底下，猛地翻过来，全往另一头跑。问我能不能带两把去录一场下雨，带去了，现在我得问问还有谁记得怎么停。',
  {board:'进棚见闻',tags:'补蒲扇 试扇 扇雨声 摊前摊后 不要钱 修扇摊',
   links:[['frqPhoto','那半张脸报上有'],['frqPay','几年后又来问我一扇多少钱'],['frqPalm','给扇子留边的那个铺']]});
 fan(D,'2007-07-10 15:25','我们几个在楼下打赌。外头连片云都没有，我一进门还真把伞撑开了。');
 fan(C,'2007-07-10 15:42','后来怎么还打起雷了？靠话筒近的那两下吓我一跳。');
 fan(B,'2007-07-10 15:50','那是我坐的竹椅。每逢我想省点劲儿，往后一靠，它就给我加两下。');
 fan(A,'2007-07-10 16:01','借你一小块垫子，垫秤剩下的。垫平了还响，送我摊上当门铃。');
 fan(B,'2007-07-10 16:19','你一个露天摊，打哪边开的门？');
 fan(A,'2007-07-10 16:26','我打个盹儿，来人往椅子上一坐，睁眼就是开门。');
 fan(C,'2007-07-10 17:02','刚才你们试扇那句喊得齐，能不能留着当片头？我想留那粒蒲草滚下来之前的。');
 fan(B,'2007-07-10 17:33','留吧。收尾的时候记得叫人家送回来。摊上有三把是老主顾托我补的，缺一把都要追我去。');

 const cut=post('frqCut','radio','给试音留个小头，别把这一卷从头拖到尾',C,'2014-07-07 18:10',
  '旧带入柜。东一卷西一卷地挪，试听用的小头都贴到一处了。先放一声铜秤响，再接一阵像雨的，末尾挑楼顶上穿得最远的一嗓子。不足半分钟。记号笔正好在第三道横上没油。',
  {board:'交班夹',tags:'市声 旧录音 小样 叫卖声 试音带 剪辑 电台 三段 早市',
   links:[['frqFruit','铜秤响在这里'],['frqFan','这阵雨没打湿一根头发'],['frqNeedle','第一趟出门录的鞋底'],['frqNote','晚报收了一个特别短的抄本'],['frqDial','重放完整的三回']]});
 cut(D,'2014-07-07 18:24','台里那瓶墨水放哪儿了？我画两条就行，把你没画成那道补上。');
 cut(C,'2014-07-07 18:32','瓶子搁在窗框里。别开窗。');
 cut(D,'2014-07-07 18:37','你回得晚了点。谁留了件黑衣裳在这里，我想借一下。');
 cut(B,'2014-07-07 19:06','刚听小样，末了一声有点扎耳。那位是不是一面用手拢着嘴一面在喊？');
 cut(C,'2014-07-07 19:20','一只手攥根麻绳，另一只攥块湿手巾。嘴边腾得出空，也就是在这两样东西中间喊。');
 cut(A,'2014-07-07 19:45','我爸问你能不能把声音往后放长一点。他说我那时候声音没变，现在他喊头半句，后半句得换我。');
 cut(C,'2014-07-07 20:11','我去找三只大盒子。清早有人替班我就来，一听铜秤响就给你往下多留会儿。');
 cut(M,'2014-07-08 08:50','先拿小的放在报社听听。上次未能见报的那只篮子，这回想给它留个位置。');

 const note=post('frqNote','press','看图猜声音，谁能替这个空篮子写一句',M,'2014-07-09 14:22',
  '周末小报的下边留白两寸。照片照的是早市，篮子占了右下角，里头只躺了一块布。电台送来一段试音，我顺着听到哪儿写到哪儿。三行字抄完，校样一拿回来，挨着的两行又给并上了。',
  {board:'副刊留白',tags:'空篮子 旧报 录音抄本 早市叫卖 桃子 试音',
   detail:'来稿角　桃子——\n不要钱，\n送上天……\n\n右下有枚手按出来的小斑，斑下面一行铅笔字「此条再听」。',
   links:[['frqPhoto','篮子原来挂在哪儿'],['frqCut','小样谁送来的'],['frqRumor','隔年有人拿这句话来问']]});
 note('三块五','2014-07-09 14:40','念给我家隔壁小孩听。他只问上天以后怎么下来，布揭掉底下有没有窟窿。');
 note(C,'2014-07-09 14:55','并上还挺顺。可别给他们把试音俩字也并没了。');
 note(M,'2014-07-09 15:07','预备拿三只小喇叭隔开，你说行不行？');
 note(B,'2014-07-09 15:26','我那句给配只小蒲扇吧，照着右手画，破口的地方留一根长线头。');
 note(A,'2014-07-09 16:00','桃也靠右边画。左边有个小窝，远看不知道是桃还是个气瘪了的皮球。');
 note(M,'2014-07-09 16:41','右边全占了，楼上说她的湿毛巾容易往下滴，给她挂你们上面。');
 note('九号窗','2014-07-10 10:03','那张小纸角让我剪了去，给门口小黑板试个排法。能从楼上看清字就算我赢。');

 const rumor=post('frqRumor','forum','哪一站还播「桃子不要钱，送上天」？',A,'2015-07-11 12:15',
  '今天开摊，碰见两个拿篮子的小孩。一个从裤兜里掏出张抄满字的小纸，说我在收音机里答应过一件事。第二个孩子抬头看树梢，问能送多高。头半句听着很像我，后半句我没那么大的气。',
  {board:'街坊找台',tags:'桃子不要钱 送上天 吆喝 叫卖声 老收音机 早市 电台 调台 找台 旧广告',
   links:[['frqNote','那张小纸上抄了什么'],['frqPay','隔壁摊到报上认了半句'],['frqDial','转一转旧收音机']]});
 rumor('九号窗','2015-07-11 12:44','我家门前贴过这三行，底下留个大问号。小孩子抄得急，最后一笔是不是落纸外头了？');
 rumor(A,'2015-07-11 12:52','末尾是个圈，里头画两只耳朵。跟我说听完了再拿，两个人还从家里带了电池来。');
 rumor(C,'2015-07-11 13:03','我没在节目里放成过一句。去年寄到晚报那截小样，夜班回家又在水房的喇叭里听过。');
 rumor(B,'2015-07-11 13:21','不要钱是我喊的。我来跟两个小朋友说行不？人还在吗？');
 rumor(A,'2015-07-11 13:26','在，我借了他们家的篮子收秤砣。小的正替我看着呢。');
 rumor(B,'2015-07-11 14:16','说完了。他们说先试一下我的东西再还给我，已经试到对街去了。');
 rumor('三块五','2015-07-11 14:38','你们有没有那种小收音机，能把挤在一起的两个人拆开来听？我家的常常三句话没完，隔壁就接着报天气。',[['hutwaves','还有人听见下雨送折叠床']]);
 rumor(C,'2015-07-11 14:54','我家那台横着一条长窗。指针过去一点是人，回来一点有半场雨。放小样得回柜子找每卷开头，拨针没用。');
 rumor(A,'2015-07-11 18:22','小的带扇子回来，手里多了一只桃。原来我爸看见他们帮我，特意给挑了个大的。明儿更说不清啦。');

 const pay=post('frqPay','press','这三个字是我喊的，请替我把后头也登上',B,'2015-07-12 11:08',
  '副刊收。去年篮子底下写过「不要钱」，那是我说的。十多年就在摊上喊这句话，喊完还得跟一小段。上回跟到街对面把自己的东西取回来，只差两步就要跟人家上楼吃饭了。',
  {board:'摊主来信',tags:'试扇不要钱 蒲扇 旧报 早市 后半句 叫卖',
   detail:'我补扇子，摊边钉一条棉绳，挂着五六把给人家挑风。手劲儿一样，有的扇出一阵紧的，有的出来慢，人已经走过两步，脖子上才觉出凉快。来摊前试试，拿来扇扇不要钱。试完搁回绳子上。末了半句常常要追着人再喊一回。',
   links:[['frqFan','有一把还能下雨'],['frqRumor','昨天到摊前问的两位'],['frqLine','楼上那一句回来了没有']]});
 pay(M,'2015-07-12 11:31','已收。把扇子挂绳子上试风，怎么拿？来回推着走么？');
 pay(B,'2015-07-12 11:45','我把绳子往上拎一点，扇柄头上那圈就脱下来了。过两天给你装在桌子前面试试。');
 pay(D,'2015-07-12 11:53','我去试过，正转，反转，松手。就松手那一下最凉快，对面那位开始给我扇了。');
 pay(B,'2015-07-12 12:02','你对面是我家小的。他站在那儿就是为了等你松手。你一松他就接，接着就跑。');
 pay(A,'2015-07-12 13:20','我倒觉得试扇那一段最好认。听到个小小的沙沙声，背上那块汗就快干了。');
 pay(C,'2015-07-12 14:54','好找你这段了。我把转录单上「棚里有雨」改成「修扇摊上」。');
 pay(M,'2015-07-13 08:13','给您寄了两张，剪出来一张贴绳子上吧。余下一张想扇就扇，我替您印在硬点的纸上。');
 pay(B,'2015-07-13 16:47','到手。字太小，来试扇的拿到眼前读半天，读明白了就给放回原位。比我再追上去要省脚力。');

 const basket=post('frqBasket','radio','菜篮子三个，喊一声全落下来了',T,'2016-08-01 16:12',
  '刚在传呼机那边夸口，往楼上一喊能省两道。喊完下来三个篮子。装桃子那份归谁？劳驾给我说说，挂红线的、篮底塞块毛巾的、里头只躺一颗蒜的。楼上都说是自己先放下来的。',
  {board:'回水湾来信',tags:'菜篮子 领桃子 叫卖声 天台 喊楼 送上天 三只篮子',
   links:[['pgrDial-6','在传呼机的楼里说了这一句'],['pgrDial-7','筷子笼催人来分'],['frqLine','以前那张照片也有块毛巾'],['frqDial','看看收音机里谁在喊']]});
 basket(Y,'2016-08-01 16:20','蒜是我家放的。喊的是带两头蒜回来，我先丢一颗给你看有多大，你不会把那一颗也丢进去卖吧。');
 basket(T,'2016-08-01 16:32','那你先把我手上这点钱吊上去，取个整的给我换开。');
 basket(A,'2016-08-01 16:45','装桃垫块毛巾，底下碰一碰也不怕。楼上是不是还有人等扇子？');
 basket(B,'2016-08-01 17:04','红的是我拴的线头，替我往回收一把补过边的。还有半截挂绳子上，别使劲拉。');
 basket(T,'2016-08-01 17:26','分开了。红线的把蒜顺走一头，匀开找回来的零钱搁在毛巾底下。都回去摸一下。');
 basket(C,'2016-08-01 19:24','毛巾那篮，问问她记得从前有台相机在楼下守着没？我们找她那声「往上送」找了一年。');
 basket(T,'2016-08-02 09:31','问过，这家去年冬天刚搬来。她说你们找的声音，在这边吆喝过的人都有。');
 basket(C,'2016-08-02 10:10','一点不错。才想起来那天除了相机还有人家晒着的一排竹席，挨着墙发响。去老照片里找找看。');

 const linePost=post('frqLine','press','当年挂着毛巾的篮子，到底往哪儿送',M,'2018-06-04 09:32',
  '取下报社旧墙报，底下粘着一排早市小样。寄给电台，请他们先别冲着门牌问谁家有篮子。往上看，最上那道灰边不是窗框，是一道矮墙。矮墙那边露着半只拖鞋，有人踮起脚往下瞧。',
  {board:'见报以后',tags:'露天早市 叫卖声 老照片 送上天 天台 篮子 竹席',
   links:[['frqPhoto','当年只印了里头一张'],['frqBasket','过了这些年楼下还有篮子'],['frqMap','把几只盒子的字认全了']]});
 linePost(A,'2018-06-04 10:03','您见过那只篮底下的花没有？圆的凹下去一个角，叶子一长一短。是我爸借出去的。');
 linePost(B,'2018-06-04 10:20','我补过那只，下面的竹条翘得很，贴地一滑能往回弹。');
 linePost(D,'2018-06-04 12:12','替小红针听了一回，最后一个字拖得长。拖完才听见声轻轻的「台」。耳机里面有半边被草席盖住了。');
 linePost(C,'2018-06-04 14:17','找到了！竹席两下，压着那个台字。人往天台上吊东西，传到我耳朵里，多出了半座天。');
 linePost(M,'2018-06-04 15:56','方便在副刊上补一句不？那个把问号抄成圆圈的小朋友已经在报摊底下帮忙订报纸了。');
 linePost(A,'2018-06-04 16:10','我爸还记着他。小的来还扇子，腾不出手，桃子拿衣服兜着，差点绊在原先绊过我的鞋带上。');
 linePost(C,'2018-06-04 17:45','请把三处停顿隔开排。上回一缩，屋顶比平常高了几千里。');
 linePost(M,'2018-06-05 11:27','试排一份，横着三个框，转报纸的时候像一条收音机的玻璃窗。');

 const mapPost=post('frqMap','room','箱子上面贴桃，侧面画扇，最里面夹半幅席',C,'2018-06-08 14:47',
  '清点到早市这箱，三个纸盒全找着。留下三段长的，话和旁边的动静都要听得见。以往只能把盒子一个个翻过来看标签，我想学家里那台老机器，在纸上扯一道红线，挪到哪儿就读哪儿。',
  {board:'市声小档',tags:'露天小摊 录音盒 声音地图 收音机 调谐 叫卖声 桃子 蒲扇 竹席',
   detail:'从左到右三张画。铜秤贴着左边那根立柱，蒲扇靠中间，右手一头添个篮子。底下印三只方框，圆孔里面露哪样东西，就能认出是哪盘。\n原来的短样分三次剪，切点都在换气处，赶着一口气听完就容易听岔。',
   links:[['frqCut','原先剪得多短'],['frqLine','露出来的半只鞋'],['frqBack','有人挖好了硬纸板'],['frqDial','在窗台机上转一次']]});
 mapPost(G,'2018-06-08 15:20','红线得用不掉毛的。我们这里上次拉一圈，连着角落里的一家蜘蛛也给翻出来了。');
 mapPost(K,'2018-06-08 15:52','想见见那张纸。家里有个空壳，前面的玻璃比你拿来比那张纸长两只指甲。');
 mapPost(C,'2018-06-08 16:07','来拿。三样叫卖画在纸条反面，正面让给刻度。你转台要看得清针。');
 mapPost(A,'2018-06-08 16:43','刚才我把左边的小画按了一下，才记起来这东西是纸。');
 mapPost(B,'2018-06-08 16:58','给她一个能按动的。桃子往下一缩，大概她就能想起来手拿开得把它托住。');
 mapPost(K,'2018-06-09 10:36','壳子拿回来了。以前小孩喂猫，把后头那片纸板抽走当过一阵垫子。现在后头全空着。');
 mapPost(G,'2018-06-09 11:19','请别急着送到柜子里来，先去找个背板。咱们这儿还有两只手摇的电话机没找到摇把。');

 const backPost=post('frqBack','forum','三根天线画在后头，谁让我挖三个眼',K,'2020-03-13 16:30',
  '贝壳扣给了我一张厚纸板，用来补收音机空壳。照着前头那道玻璃挖了三个圆孔，正好各扣住一根画上去的天线。把那条画着早市的纸往里一衬，左边能看见一筐桃。猫也看见了，扒着要。',
  {board:'旧货修补',tags:'旧收音机 三根天线 后盖 纸板 桃子 早市 小满杯 圆孔',
   links:[['btlButton-5','跟贝壳扣要纸板那一楼'],['frqMap','早市的纸条放在哪儿'],['frqDial','试转这台收音机']]});
 backPost(L,'2020-03-13 17:02','你不是说让它朝着墙吗？我边上写的那个小字还在不在。');
 backPost(K,'2020-03-13 17:14','在。写着「扣子整包出，散的也卖」。我把那一面翻到里头了。');
 backPost(C,'2020-03-13 18:43','我原意挖在上面，一伸头就能看到。你挖背后也行。底下那只圆钮转得动么？');
 backPost(K,'2020-03-13 19:06','左边开关还弹，右边的大钮手一松自己往下掉，接一次掉一次。我想拿一圈橡皮箍住。');
 backPost(A,'2020-03-13 19:30','旧车筐有根软绳，明早给你。绕两道，顺便在圆钮上做个记号，转过头就能找回来。');
 backPost(B,'2020-03-14 09:50','后面露出来的扇子，穗子画得有点短。能不能叫小红针再给我接两根。');
 backPost(C,'2020-03-14 10:33','成。给你们画几样替着看。等我学会把那条红线搁到网页上，想听哪声就停在哪儿。');
 backPost(L,'2020-03-14 11:21','先拍一张给我看看。三根天线我当初是照着一盘快发芽的洋葱描的。');

 const dial=post('frqDial','radio','摊前摊后　转转这台旧收音机',C,'2021-07-07 17:40',
  '把家里的老机壳搬上网页。开机，转大钮，红针对上三处小记号，等字幕全亮就按「留台」。三张摊前小画都收到，请把机子转过来，看一眼原先朝墙那面。',
  {board:'江面电台试播页',tags:'旧收音机 收音鸡 收音几 收音器 收音机调台 调谐 调频 旋钮 老式收音机 街头叫卖声 叫买声 叫卖生 早市 吆喝 桃子不要钱 送上天 听广播',
   links:[['frqRumor','先看看有人听成了什么'],['frqMap','三只纸盒的位置'],['frqBack','旧机的后盖谁补的'],['frqMorning','转过来看今年的露天摊']]});
 dial(D,'2021-07-07 18:07','红针的帽子让我拨到最右边去了。我一没留神，把底下那个带弧线的也转了一圈。');
 dial(C,'2021-07-07 18:18','钮跟针连着，转哪个都行。大致到了就拿边上的小键挪，差一格字幕也看得出。');
 dial(A,'2021-07-07 18:52','我爸搓着手等头一段。我没告诉他最后几声也留了，怕他一听见秤响又去摸腰上的钥匙。');
 dial(B,'2021-07-07 19:11','刚才我拿纸扇扇着看，字幕上有一下重的。隔壁过来说他也听见了。');
 dial(K,'2021-07-07 19:40','你们家那把扇子也该补了。快看后面，给你留的小穗子长了整整一截。');
 dial(C,'2021-07-07 20:26','这里照三只盒子排的刻度。家里拧到一样的数，只能听见自家窗外过车。');
 dial(Y,'2021-07-08 08:12','请问你们都先听哪边？我一上来先找顶楼，生怕楼上那位等急了把我的蒜也收走。');
 dial(L,'2021-07-08 09:14','翻到后头的人，记得留个好看的在中间。明儿我要在旧货摊上把它支起来。');

 const morning=post('frqMorning','press','早市再合影，今天请把收音机背过来',M,'2021-07-11 10:49',
  '摆摊的两位都来了。往秤盘边一坐，肩膀抵肩膀，中间搁一台纸板补过的机器。路人看见红针都朝正面围，我偏把相机绕过去，等他们在背后那三个小孔上伸出指头来。',
  {board:'沿街走走',tags:'收音机背面 露天合影 叫卖声 桃摊 早市 纸板',
   links:[['frqPhoto','头一次的合影'],['frqDial','留住三张声音小画'],['frqBack','摊上借来的旧纸板']]});
 morning(A,'2021-07-11 11:21','今年您先拍的脚。我把鞋带全塞在里面了，您还不放心。');
 morning(M,'2021-07-11 11:28','你拿两只脚勾住秤底。怕你站起来的时候把机器整个带跑。');
 morning(B,'2021-07-11 12:03','我只想知道我这半张脸补回来了没有。');
 morning(M,'2021-07-11 12:11','这次你占得最多。后盖上还有一个眼，手指头挪开，里头露出你一只眼睛。');
 morning(K,'2021-07-11 15:19','把相片发给我看看。我怕他眼睛是从洋葱根上面露出来的。');
 morning(C,'2021-07-11 16:26','旁边新来个卖小凳的问能不能把他的声音也留起来。我听了半天，他只管拍两下凳面。');
 morning(B,'2021-07-11 17:34','两下够了。扇子交给我，一屁股坐上去试，我还腾得出手给人家打个招呼。');
 morning(A,'2021-07-12 06:51','刚才我收回昨天挂在秤下面那只篮子，毛巾底下还有半张报纸。露出来一角，正好是我们几个坐在里面。');

 Q.people[A]={id:'frqScale',ico:'folder',sig:'还没开口，先把秤放下。',online:'早市散了，坐到阴凉里那阵',hobby:'画果筐上的记号，听旧秤碰盘，给老爸攒早市剪报',friends:[B,C,M,'三块五'],avatars:['2007 叶下白尖桃','2015 盘心小铜砣','2021 两头系紧的鞋带']};
 const scale=post('frqScale','home','卖第一筐之前我先挑走一个',A,'2007-07-06 14:03',
  '从前看我爸挑桃递给我，总觉得他手往里一伸，十个里有九个甜。今天他让我自己挑，来回翻三遍，左手那个自己放进右手又替它挑了一回。',
  {skin:'lotus',tags:'桃尖白 卖桃 铜秤 叫卖声 水果摊',links:[['frqFruit','借一声给我爸听'],['frqRumor','拿着纸来要桃的两个人']]});
 scale(B,'2007-07-06 15:26','我隔着绳子看一下午了。那可怜的桃子被你从这头搬到那头，眼看要捂熟了。');
 scale(A,'2007-07-06 15:41','放回去了。刚才我爸过来一伸手，一下就给我挑了出来。');
 scale(A,'2014-07-07 20:23','今天带秤回来，先在门口碰了一下。里面喊直接来吃饭，听声就知道门外是谁。');
 scale(C,'2014-07-08 09:13','我也认得。把所有摊子的声音摊开，我能闭着眼睛指给你。');
 scale(A,'2015-07-12 16:41','摊子上多了一只扇子，收秤的时候扇柄一塞，手上就剩一个圆环好提。');
 scale(A,'2018-06-07 13:29','跟我爸约好了，一个喊前半句，一个喊后半句。到时候开口的是过来买东西的。');
 scale(B,'2018-06-07 14:08','我让他开口的。再不来个人喊一声，你俩能从早上抻到下班。');
 scale(A,'2021-07-08 16:23','我爸听完，说别处看不见的那一面最好听。秤砣在盘上转了一圈，最后贴边上倒的。');

 Q.people[B]={id:'frqPalm',ico:'mail',sig:'扇风的朝外，挂穗的朝里。',online:'午后巷子尽头起风时',hobby:'补蒲扇包边，给干蒲草分高低，学竹椅打雷',friends:[A,C,D,'顶针婆婆'],avatars:['2007 缺一口的蒲扇','2014 会打雷的矮椅','2021 两根长扇穗']};
 const palm=post('frqPalm','home','家里扇子轮到我补，两边缺口不一样大',B,'2007-07-05 17:12',
  '我看缺口一大一小，先补了小的。出门喝碗水，回来两个都变大的。弟弟拿去学狮子咬人，给我留个齐齐整整的牙印。',
  {skin:'sea',tags:'蒲扇边 修扇 补扇 扇子 蒲草',links:[['frqFan','拿去台里下场雨'],['frqPay','试扇子当心追我两步']]});
 palm(A,'2007-07-05 18:25','带过来给我看看。刚知道铺子边新搬来一只狮子。');
 palm(B,'2007-07-06 08:31','拿去。小狮子今天跟他爸出门，咬不起来了。');
 palm(B,'2014-07-08 13:57','同一把竹椅补了七年，每年我手劲都大一点。至今坐得稳，就是每逢我想歇一下还打雷。');
 palm(C,'2015-07-13 13:41','能把它借我一早上么？现在棚里想找个响一点的，我拍桌子拍得半边手心都是红的。');
 palm(B,'2015-07-13 14:02','你带我一块去，换个人坐它不理。');
 palm(B,'2018-06-04 19:03','电台送来照片，我家狮子一眼认出我那两只手。扇柄藏了这么多年，还是露在外头一截。');
 palm(A,'2021-07-07 15:11','听说要给你接长一点儿，千万别打个死结。卖桃那会儿你一解，顺走我半只筐的绳。');
 palm(B,'2021-07-07 16:31','这回是画在纸上的，你得连我整张脸一起揭下来，才能解开那条绳。');

 Q.people[C]={id:'frqNeedle',ico:'pc',sig:'请在第一声响前面多留一秒。',online:'把三只盒子放回架子以后',hobby:'收街上的叫卖声，在硬纸上画旋钮和红指针',friends:[A,B,K,D],avatars:['2007 红针过半格','2018 天台边的麻绳篮','2021 三根洋葱天线']};
 const needle=post('frqNeedle','home','今天拿到个方盒子，抱着录了三站脚步',C,'2007-07-04 15:46',
  '头一次替电台跑外面，把机器往怀里一搂，蹭到衬衫上那颗大扣子，咯吱一路。听上去像半条街都在穿木头鞋。',
  {skin:'pixel',tags:'小红针 调台 旧录音 早市 电台收音',links:[['frqCut','后来剪得太短的一条'],['frqDial','纸板收音机']]});
 needle(D,'2007-07-04 16:30','那就把扣子挪一挪。我柜子里有一卷挺细的线，没针。');
 needle(C,'2007-07-04 17:09','挪好了。那颗大扣子先搁抽屉里，等我哪天想录马车再给它缝回去。');
 needle(C,'2014-07-07 21:03','今天丢了半截红笔芯。沿桌子往下找，找着了年前有一回对着大家发誓没领过的本子。');
 needle(A,'2015-07-11 20:56','翻翻本子。去年留到一半的那截声，是不是有个地方停错了。');
 needle(C,'2015-07-11 22:11','停得正好。偏偏后面接得也正好。我要去挖挖剩下那几只盒子。');
 needle(C,'2018-06-09 20:17','三只盒子到齐，家里那把卷尺也找到了。拿它量一条纸，量到一半，尺子自己缩回去吓了我一跳。');
 needle(K,'2020-03-14 16:04','你往桌子这一头挂个夹子。我先把后盖的窟窿补一补，挖得有点大。');
 needle(C,'2021-07-07 18:57','楼下修蒲扇的把椅子抬回去了。屋里一下子静，转个钮竟然听见我袖口的扣子又在响。');

 Q.doorbell.frqScale=['从篮子里挑一只？挑之前先把两只手背到后面去。','那我拿眼睛挑个带叶的。','好，给你。上回我自己挑了两趟，等伸手，这只已经挪到楼下棉被上了。','frqFruit-6','谁先尝了一口'];
 Q.doorbell.frqPalm=['找把椅子坐。要听远一点的雷还是近一点的？','听远一点的，窗子还没关。','好，那我只靠半边。你听见另一半沙沙响，就是这把大扇子里头的动静。','frqFan','这次下到什么时候'];
 Q.doorbell.frqNeedle=['把你袖口那颗扣子借我敲两声。','拿去。我拿线拴着，你跟我商量好再停。','有线就好。以前有个人没来得及松手，手里攥满东西照样喊得老远。','frqCut-5','手里还攥着哪两样'];

 const ink='#302143',blue='#396099',sky='#97d8fc',milk='#fff5c7',snow='#fffce8',amber='#ffc053',red='#aa3344',rose='#fa7a70',brown='#83442e',wood='#c77d4b',green='#287365',lime='#b5da6c';
 function peach(g){
  g.dot(12,18,10,9,ink);g.dot(21,18,9,9,ink);g.dot(12,18,8,7,rose);g.dot(20,18,8,7,rose);
  g.poly(rose,[6,22,16,29,24,23]);g.line(16,12,17,20,red);g.dot(10,15,3,2,milk);
  g.poly(green,[15,12,18,5,29,3,25,10]);g.line(15,12,24,6,lime);g.line(16,11,13,4,brown,2)
 }
 function fanIcon(g){
  g.dot(14,13,12,11,ink);g.dot(14,13,10,9,amber);
  for(let i=-2;i<=2;i++)g.line(15,21,14+i*4,6+Math.abs(i)*2,brown);
  g.line(15,20,23,29,ink,3);g.line(16,21,23,28,wood);
  g.box(22,7,4,4,red);g.pt(18,5,milk)
 }
 function basketIcon(g){
  g.line(16,0,4,18,brown,2);g.line(16,0,26,18,brown,2);g.box(3,16,26,4,ink);
  g.poly(ink,[3,19,29,19,25,29,7,29]);g.poly(wood,[6,20,26,20,24,27,8,27]);
  g.box(7,23,18,1,amber);for(let i=8;i<25;i+=4)g.box(i,19,1,7,brown);
  g.box(7,14,9,10,milk);g.box(8,21,7,1,blue)
 }
 function tinyDial(g){
  g.box(2,6,28,21,ink);g.box(4,8,24,17,wood);g.box(5,9,22,8,milk);
  for(let x=7;x<27;x+=3)g.box(x,9,1,3,ink);
  g.box(18,9,2,8,red);g.dot(8,21,3,3,ink);g.dot(24,21,3,3,ink);
  for(let x=13;x<21;x+=3)g.box(x,19,1,5,brown)
 }
 Q.portrait('叶下白尖桃',peach);
 Q.portrait('盘心小铜砣',g=>{
  g.dot(16,22,15,6,ink);g.dot(16,21,13,4,sky);g.dot(16,9,5,5,ink);g.dot(16,9,3,3,amber);
  g.poly(ink,[11,11,21,11,24,22,8,22]);g.poly(brown,[13,13,20,13,22,20,10,20]);g.box(13,14,3,5,amber)
 });
 Q.portrait('两头系紧的鞋带',g=>{
  g.poly(ink,[3,8,15,8,20,16,28,18,30,26,2,26]);g.poly(blue,[5,10,14,10,18,17,26,20,27,24,4,24]);g.box(3,22,25,2,milk);
  for(let x=11;x<19;x+=3)g.line(x,x-1,x-4,x+3,snow,2);
  g.dot(21,10,4,3,red);g.dot(16,8,3,4,rose)
 });
 Q.portrait('缺一口的蒲扇',fanIcon);
 Q.portrait('会打雷的矮椅',g=>{
  for(const x of [4,21])g.box(x,16,4,12,ink);
  g.box(4,4,4,18,brown);g.box(4,5,13,4,ink);g.box(14,8,3,11,brown);g.box(3,15,24,6,ink);g.box(5,16,20,3,wood);g.star(25,9,milk,4)
 });
 Q.portrait('两根长扇穗',g=>{
  for(const x of [10,21]){
   g.line(x,2,x,15,ink,2);g.dot(x,12,4,4,red);
   for(let a=-3;a<=3;a+=2)g.line(x,15,x+a*2,27,rose,2);g.box(x-4,15,9,3,amber)
  }
 });
 Q.portrait('红针过半格',tinyDial);
 Q.portrait('天台边的麻绳篮',basketIcon);
 Q.portrait('三根洋葱天线',g=>{
  g.dot(16,21,11,9,ink);g.dot(16,21,9,7,rose);g.line(16,14,16,27,milk);
  for(let x=4;x<=28;x+=12){g.line(16,14,x,4,green,2);g.dot(x,4,3,3,amber)}
 });
 const signals=[
  {name:'桃摊',x:17,draw:peach,sound:'铜秤碰盘，铛的一下。',line:'桃子——来喽！先过秤，再装篮，桃尖白的先尝一口。',tail:'秤砣贴着盘边，骨碌碌，倒了。',part:'桃子——',gift:'一只桃稳稳坐在秤盘上。最底下那只，早给你垫了块软布。'},
  {name:'扇摊',x:48,draw:fanIcon,sound:'簌簌，几粒干蒲草滚到扇沿。',line:'试一试，扇扇不要钱！试完挂回绳子上，劳驾您，别走那么远！',tail:'一张竹椅往后靠，低低地打了两下雷。',part:'不要钱，',gift:'给你扇一阵慢的。转过身，走出两步再回头，才觉出那阵风来。'},
  {name:'楼上',x:82,draw:basketIcon,sound:'麻绳擦过墙头，竹席拍了两下。',line:'篮子在这儿！给我送上天——台！桃底下有毛巾，垫好了往上提！',tail:'那边有人笑，说看准了，别捎错我家的扇子。',part:'送上天……',gift:'篮底有张小字条。站在树底下也看得清，这只篮子归天台。'}
 ];
 const stamps=new Map();
 function thumb(g,x,y,draw,size){
  if(!stamps.has(draw)){
   const h=art(null,32,32);draw(h);stamps.set(draw,h.c)
  }
  g.ctx.drawImage(stamps.get(draw),x,y,size,size)
 }
 function dialArt(c,s,t){
  const g=art(c,320,69),{box,pt,line,dot}=g;
  box(0,0,320,69,ink);g.grad(3,63,...(s.on?['#874623','#ffcd67','#fff3aa','#b16b39']:['#423341','#988575','#bdb592','#6c5c50']));
  box(3,3,314,3,'#24193888');box(3,62,314,3,'#fffee544');
  for(let k=0;k<=100;k++){
   const x=10+3*k,major=k%10===0;
   box(x,11,1,major?13:k%5===0?9:5,brown);
   if(major){g.ctx.font='bold 9px monospace';g.ctx.textAlign='center';g.ctx.fillStyle=ink;g.ctx.fillText(k,x,34)}
  }
  for(const [i,v] of signals.entries()){
   const x=10+v.x*3;
   dot(x,49,14,13,s.held.includes(i)?green:'#c57c3c');dot(x,48,12,11,milk);
   thumb(g,x-10,37,v.draw,21);
   if(s.held.includes(i)){line(x+10,53,x+13,56,green,2);line(x+13,56,x+18,50,green,2)}
  }
  const x=10+s.value*3;
  if(s.on&&t.distance<=1)g.glow(x,34,29,'#fff8c68f');
  box(x-1,7,3,55,'#7a142e');box(x,7,1,53,rose);
  g.poly(red,[x-5,6,x+5,6,x,14]);box(5,7,310,1,'#fffee66b')
 }
 function scene(c,s){
  const g=art(c,288,96),{box,line,dot,poly,star}=g;
  if(c.dataset.frqPic==='news'){
   g.grad(0,96,'#9dd5e8','#f9e1ac','#f5ac72');
   box(0,71,288,25,'#b47962');box(203,0,85,76,brown);box(206,0,82,73,'#f1a06f');
   for(let n=0;n<3;n++){box(218+23*n,7,18,25,ink);box(220+23*n,9,7,17,blue)}
   box(202,32,86,4,ink);box(253,45,28,30,blue);
   for(const x of [5,98]){
    box(x+6,22,3,60,brown);box(x+80,22,3,60,brown);box(x,15,89,12,ink);
    for(let k=0;k<8;k++){box(x+k*11,13,11,13,k%2?milk:x===5?rose:green);dot(x+k*11+5,25,5,3,k%2?milk:x===5?rose:green)}
    box(x,58,90,21,ink);box(x+2,60,86,16,wood);
    for(let k=0;k<3;k++)thumb(g,x+3+25*k,33-k%2*6,x===5?peach:fanIcon,30)
   }
   line(232,0,232,35,brown,2);thumb(g,213,32,basketIcon,41);
   box(15,84,188,2,'#7b4d47');box(221,85,21,2,'#7b4d47');return
  }
  box(0,0,288,96,ink);box(3,3,282,90,brown);box(6,6,276,84,'#d59b62');
  for(let y=10;y<86;y+=4)box(9,y,270,1,y%3?'#a5573366':'#f5c67599');
  for(const x of [12,275])for(const y of [12,83]){dot(x,y,4,4,ink);line(x-2,y-1,x+1,y+2,milk)}
  for(let i=0;i<3;i++){
   const x=54+i*90,k=(i+s.spin+2)%3,size=i===1?49:39;
   line(x,29,x+(i-1)*12,12,ink,2);dot(x+(i-1)*12,12,4,4,green);dot(x+(i-1)*12,11,2,2,lime);
   dot(x,54,28,28,brown);dot(x,53,28,28,ink);dot(x,52,25,25,i===1?milk:'#eadaad');
   thumb(g,x-Math.floor(size/2),52-Math.floor(size/2),signals[k].draw,size);
   if(i===1){star(x-31,31,milk,3);star(x+31,62,milk,3)}
  }
 }

 const clamp=x=>Math.max(0,Math.min(100,Math.round(x)));
 function read(){
  const p=(!S.guest&&S.tasks.frq)||{};
  const held=[0,1,2].filter(k=>Array.isArray(p.held)&&p.held.includes(k));
  return {held,done:held.length===3,on:p.on===true,value:Number.isFinite(p.value)?clamp(p.value):30,
   spin:[0,1,2].includes(p.spin)?p.spin:0,back:held.length===3&&p.back===true}
 }
 function save(s){if(!S.guest){S.tasks.frq=s;persist()}}
 function tune(s){
  let k=0;
  for(let i=1;i<signals.length;i++)if(Math.abs(signals[i].x-s.value)<Math.abs(signals[k].x-s.value))k=i;
  const v=signals[k],delta=v.x-s.value,distance=Math.abs(delta),locked=s.on&&distance<=1;
  return {k,v,distance,locked,delta,strength:locked?5:s.on?Math.max(0,5-Math.ceil(distance/2)):0}
 }
 const btn=(act,label,val='',more='')=>b('frq'+act,label,val,'frq-key',more);
 const pic=(type,label)=>`<canvas width="288" height="96" data-frq-pic="${type}" role="img" aria-label="${label}"></canvas>`;
 function gift(s,mini=false){
  return `<section class="frq-paper"${mini||s.back?'':' hidden'}>
    ${mini?'':'<h3>转到背面　·　三个圆孔一条画</h3><p>贝壳扣把洋葱画成天线，小满杯挖了三个眼。转动纸条，给中间的天线挑一张小画。</p>'}
    ${pic('gift','三孔收音机的纸板后盖')}
    <div class="frq-pack">${btn('Roll','‹ 往左转',-1)}<strong data-frq-name></strong>${btn('Roll','往右转 ›',1)}</div>
    <p class="frq-note" role="status"></p>
    <div class="frq-links">${mini?a('frqDial','回收音机前面'):a('btlButton-5','小满杯把后盖给你看')+a('pgrDial-6','给三个篮子捎一张画')}</div>
   </section>`
 }
 function instrument(s){
  return `<section class="frq-game" aria-label="摊前摊后 · 网页收音机">
   <div class="frq-case">
    <div class="frq-header"><b>江面　✦　市声</b><span>旧带转录　·　全程字幕</span></div>
    <div class="frq-layout">
     <div class="frq-tuner">
      <div class="frq-glass">
       <canvas data-frq-scale width="320" height="69" aria-hidden="true"></canvas>
       <input data-frq-range type="range" min="0" max="100" step="1" value="${s.value}" aria-label="调谐刻度，点小画或左右拖动">
      </div>
      <div class="frq-led"><span class="frq-signal" aria-hidden="true">${'<i></i>'.repeat(5)}</span><span data-frq-reading></span><span data-frq-count></span></div>
      <div class="frq-caption" aria-live="polite" aria-atomic="true"><b data-frq-head></b><span data-frq-line></span></div>
     </div>
     <div class="frq-controls">
      <div class="frq-speaker" aria-hidden="true"></div>
      <div class="frq-panel">${btn('Power','开机')}<div class="frq-knob" role="slider" tabindex="0" aria-label="调谐旋钮" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s.value}" title="拖动旋钮或用方向键调台"><i></i></div></div>
      <div class="frq-fine">${btn('Step','−1',-1,'aria-label="向左微调一格"')}${btn('Step','＋1',1,'aria-label="向右微调一格"')}</div>
     </div>
    </div>
    <div class="frq-pack frq-save">${btn('Seek','找下一处') }${btn('Hold','留台') }${btn('Flip','看机背','',s.done?'':'hidden')}</div>
   </div>
   <p class="frq-message" role="status"></p>
   <div class="frq-pack frq-presets">${signals.map((v,i)=>btn('Slot',v.name,i)).join('')}</div>
   <small>点表盘小画或拖旋钮，方向键微调。听不清就看字幕。只模拟旧带的刻度，没有另配声音。</small>
   ${gift(s)}
  </section>`
 }
 function block(r){
  const id=r.id;
  if(id==='frqPhoto'||id==='frqDial'&&S.guest)return `<figure class="frq-photo">${pic('news','早市两摊，一边有桃一边有扇，楼上放下来一只大篮子。')}<figcaption>${id==='frqPhoto'?'两摊中间隔着一步，楼上比摊棚多出一截。'+a('frqDial','看电台怎么收下这三声'):'访客只看摊前小景。回校对席可调台。'}</figcaption></figure>`;
  if(S.guest||!['frqDial','btlButton-5','pgrDial-6'].includes(id))return '';
  const s=read();
  if(id==='frqDial')return instrument(s);
  if(!s.done)return '';
  const cup=id==='btlButton-5';
  return `<aside class="frq-back">
   <b>${cup?'小满杯　·　收音机修好了':'打孔纸　·　给楼上的篮子捎了张画'}</b>
   <p>${cup?'这边不朝墙了。你拧到中间的那幅我留着，拿一个杯子顶在后面，走过去两头都看得见。':'请把要送的那张转到中间。楼上看一眼就知道今天要送什么，省得我抬头喊两回。'}</p>
   ${gift(s,true)}
   ${cup?a('pgrDial-6','去看看篮里收到了什么'):a('btlButton-5','看看开孔的那个人')}
  </aside>`
 }
 function paintGift(root,s){
  const part=root.querySelector('.frq-paper');if(!part||!s.done)return;
  part.hidden=root.matches('.frq-game')&&!s.back;
  if(part.hidden)return;
  const v=signals[s.spin],c=part.querySelector('canvas');
  scene(c,s);c.setAttribute('aria-label','纸板背面，中央是'+v.name);
  part.querySelector('[data-frq-name]').textContent='中间 · '+v.name;
  part.querySelector('.frq-note').textContent=v.gift
 }
 function paint(root,s,msg=''){
  const t=tune(s),v=t.v,move=t.delta>0?'右':'左';
  const select=q=>root.querySelector(q);
  const fill=(id,text)=>{select('[data-frq-'+id+']').textContent=text};
  const control=name=>select('[data-act=frq'+name+']');
  root.classList.toggle('frq-on',s.on);
  dialArt(select('[data-frq-scale]'),s,t);
  const kn=select('.frq-knob'),bar=select('[data-frq-range]');
  bar.value=s.value;
  kn.style.setProperty('--frq-angle',(s.value*2.8-140)+'deg');
  kn.setAttribute('aria-valuenow',s.value);
  const description=s.value+' 格，'+(!s.on?'未开机':t.locked?v.name+'清晰':move+'边有信号');
  for(const e of [kn,bar])e.setAttribute('aria-valuetext',description);
  root.querySelectorAll('.frq-signal i').forEach((el,j)=>el.classList.toggle('lit',j<t.strength));
  fill('reading',s.on?`刻度 ${s.value}　${t.locked?'清晰':t.strength?'微弱':'散音'}`:'待机');
  fill('count',`已留 ${s.held.length} / 3`);
  let title='摊前摊后 · 未开机',line='试音小样　「桃子——不要钱，送上天……」';
  if(s.on){
   if(t.locked){title=v.name+'　'+v.sound;line=v.line+'　〔'+v.tail+'〕'}
   else if(t.distance<=8){title=v.sound;line='……'+v.part+'……　还缺半句话。'}
   else{title='沙沙……　针在两处录音之间。';line='试音小样　「桃子——不要钱，送上天……」'}
  }
  fill('head',title);fill('line',line);
  control('Power').textContent=s.on?'关机':'开机';control('Power').setAttribute('aria-pressed',String(s.on));
  control('Flip').hidden=!s.done;control('Flip').textContent=s.back?'收好机背':'看机背';
  for(const item of root.querySelectorAll('[data-act=frqSlot]')){
   const i=+item.dataset.val,kept=s.held.includes(i);
   item.textContent=(kept?'✓ ':'')+signals[i].name+(kept?' · '+signals[i].x:'');
   item.setAttribute('aria-pressed',String(kept))
  }
  const hint=!s.on?'按开机，先找一张小画。':t.locked?(s.held.includes(t.k)?'这段留好了。点「找下一处」或另选小画。':'字幕收全了，点「留台」。'):`往${move}调${t.distance<=8?'约 '+t.distance+' 格':'，红针对准小画'}。`;
  select('.frq-message').textContent=msg||(s.done&&s.back?'三声都在。往下翻，纸条就夹在圆孔后面。':s.done?'三声都在。点「看机背」转转纸条。':hint);
  paintGift(root,s)
 }
 function change(root,act,val){
  if(!root||S.hidden||S.guest||dlg.open)return;
  const s=read(),t=tune(s);
  let note='',show=false;
  if(act==='Roll'){
   if(s.done){s.spin=(s.spin+val+3)%3;save(s);paintGift(root,s)}
   return
  }
  switch(act){
   case 'Power':s.on=!s.on;break;
   case 'Tune':if(s.on&&s.value===clamp(val))return;s.value=clamp(val);s.on=true;break;
   case 'Step':s.value=clamp(s.value+val);s.on=true;break;
   case 'Slot':
    if(!signals[val])return;
    s.on=true;s.value=signals[val].x-(s.held.includes(val)?0:3);break;
   case 'Seek':{
    const all=signals.filter((v,i)=>!s.held.includes(i)||s.done);
    const next=all.find(v=>v.x>s.value+3)||all[0];
    s.value=next.x-(s.done?0:3);s.on=true;break
   }
   case 'Hold':
    if(!s.on)note='还没开机。表盘里的三张小画都可以点。';
    else if(!t.locked)note='这回漏了字，先不留。往'+(t.delta>0?'右':'左')+'调 '+t.distance+' 格就能收清。';
    else if(s.held.includes(t.k))note='这段还在原位。'+(s.done?'可以翻到机背。':'再找一段吧。');
    else{
     s.held.push(t.k);s.done=s.held.length===3;
     note=t.v.name+'已留。'+(s.done?'三句话各有下文。翻到机背，看看贝壳扣的三根天线。':'再去找一处。')
    }
    break;
   case 'Flip':if(!s.done)return;s.back=!s.back;show=s.back;break;
   default:return
  }
  paint(root,s,note);save(s);
  if(show){
   const g=root.querySelector('.frq-paper');
   g.querySelector('button').focus({preventScroll:true});
   g.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
  }
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('[data-frq-pic=news]'))scene(c,null);
  for(const r of el.querySelectorAll('.frq-back'))paintGift(r,read());
  const root=el.querySelector('.frq-game');
  if(!root)return;
  paint(root,read());
  const bar=root.querySelector('[data-frq-range]'),kn=root.querySelector('.frq-knob');
  bar.oninput=()=>change(root,'Tune',+bar.value);
  let hub;
  function turn(e){
   const x=e.clientX-hub.x,y=e.clientY-hub.y;
   if(x*x+y*y<30)return;
   const angle=Math.atan2(x,-y)*180/Math.PI;
   change(root,'Tune',(Math.max(-140,Math.min(140,angle))+140)/2.8)
  }
  Q.dragSurface(kn);
  kn.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   const r=kn.getBoundingClientRect();
   hub={x:r.x+r.width/2,y:r.y+r.height/2};
   kn.setPointerCapture(e.pointerId);kn.focus({preventScroll:true});turn(e)
  };
  kn.onpointermove=e=>{if(kn.hasPointerCapture(e.pointerId))turn(e)};
  root.onkeydown=e=>{
   if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||e.isComposing||e.target===bar||e.target.closest('.frq-paper'))return;
   const deltas={ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1,PageUp:5,PageDown:-5};
   if(owns(deltas,e.key)){e.preventDefault();change(root,'Step',deltas[e.key])}
   else if(e.target===kn){
    if(['Home','End'].includes(e.key)){e.preventDefault();change(root,'Tune',e.key==='Home'?0:100)}
    else if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)change(root,'Hold',0)}
   }
  }
 }
 function action(key,val,button){
  if(!key.startsWith('frq'))return false;
  change(button.closest('.frq-game,.frq-back'),key.slice(3),+val);
  return true
 }
 Q.modules.push({block,hydrate,action});
})();
