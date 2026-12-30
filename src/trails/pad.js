(() => {
 'use strict';
 const W='桃红蜡笔',T='三角凳',M='木线轴',E='折耳朵',C='白菜帮',K='三号机',F='纸飞机';
 const post=(id,site,title,author,date,text,opts)=>{
  Q.page(id,site,title,author,date,text,opts);
  return (who,at,body,links=[])=>Q.reply(id,who||author,at,body,{links})
 };
 (Q.more['hutears-4']??=[]).push(['pxdAsk','画笔在哪？三号机隔天贴了张图']);
 (Q.more['finPeek-1']??=[]).push(['pxdRub','拿橡皮画泡泡，后来有人拿来做早点牌']);
 Q.echoPlace(E,t=>!!t.pxd?.done,'hutears-4','三针旁边夹上了你的小画');
 Q.echoPlace(C,t=>!!t.pxd?.done,'finPeek-1','鱼缸旁边也有你送来的那一张');

 const rub=post('pxdRub','forum','求教，画图里的白蜡笔能当橡皮使吗',W,'2012-04-14 09:20',
  '我妈卖早点，把甜馅和咸馅的牌子放一块。客人还没说要哪个，前头的人一挪，后头就又得探头。我想画两个很大的包子给她，一个上头撒芝麻，一个上头画三股热气。热气怎么让它白一点？',
  {board:'电脑小毛病',tags:'旧软件 画图板 画图 橡皮擦 白色 透明背景 早点牌 包子画 踩格子',
   links:[['finPeek-1','看见有人拿橡皮画鱼泡'],['pxdCard','两块牌子交作业'],['pxdBoard','后来还能打开的那块画板']]});
 rub(T,'2012-04-14 09:38','纸拿到我这儿来。旧年历翻一面，台面大，擦掉几粒芝麻也不心疼。');
 rub('','2012-04-14 09:42','我在电脑上画，年历上画的话，楼下的小孩会沿着日期把包子剪开。');
 rub(C,'2012-04-14 10:19','我那缸底下有一层浅蓝纸。橡皮过去，露的是蓝。想要白就拿白的画，先别急着存。',[['finPeek-2','还蹭掉过一点漆']]);
 rub(K,'2012-04-14 12:07','点点画图板右上角有块小布样，按一下换块深的。要是气也跟着黑了，你这笼包子里烧过柴。');
 rub('','2012-04-14 12:31','坏了，刚才换成格子布。黑白两种烟。');
 rub(M,'2012-04-14 13:55','烟少一股我看得清楚些。你娘的锅盖冒汽，正好添上。');
 rub(T,'2012-04-15 08:13','小的把蓝纸带走了，袋里多了一张白的。你家柜台有电话吗？');
 rub('','2012-04-15 08:35','不必打，往你对面喊。我端盘子过来换。你吃什么的？');

 const card=post('pxdCard','pic','甜的有三颗黑芝麻，夹子咬走两颗',W,'2012-04-16 17:53',
  '咸的画了热气，甜的撒芝麻。妈拿夹子一夹，正好夹在芝麻上。今早有位常客指着剩下那颗说，给我来个黑痣。两张图搁这儿，随便拿去试笔。',
  {tags:'包子 早点牌 热气 点点画图板 白蜡笔 透明 白笔',
   links:[['pxdRub','上回有人叫我换块布看'],['pxdWax','夹子咬过的那张'],['pxdBoard','借一只包子改改看']]});
 card(F,'2012-04-16 18:08','给我留张有痣的，我夹在作业本里。热气画得像数学老师叫我在前头补的三个括号。');
 card(T,'2012-04-16 18:30','夹子挪好了，明天试营业。切下来的白边我没舍得扔，裁出一盒小名片。');
 card(M,'2012-04-16 19:21','拿两张来。我缝补摊上夹在一起的单子，写在纸边上容易找。');
 card('','2012-04-17 07:24','今天有人要没有芝麻的甜包子。妈正找我算账，蒸出来的两个其实一模一样。');
 card(C,'2012-04-17 18:04','你把那俩挪远些，我睁眼第一眼看到一副白框眼镜。');
 card(E,'2012-04-17 19:22','借我摆窗台试试？师傅最近教我认宽窄，馅多馅少我倒是拿手。');

 const ask=post('pxdAsk','forum','拿画笔缝猫耳朵，画笔藏哪了',E,'2017-07-02 09:11',
  '昨天三号机叫我拿画笔给猫缝一边耳朵。今天翻了两个抽屉，找到画纸、针、线，还有姐姐的半块糖。电脑里一排小铁皮桶，哪一个是笔？顺便说下，糖粘住我的小起子了。',
  {board:'电脑小毛病',tags:'补耳朵 公用猫 公用黄猫 猫耳朵 缝猫耳朵 画图软件 画图板 画图版 画笔 老式画板 点阵画',
   links:[['hutears-4','昨晚那句主意'],['pxdNeedles','次年收店前的交卷'],['pxdBoard','点点画图板，留下你那几笔']]});
 ask(K,'2017-07-02 12:14','工具条往左拉。只露一排桶，多半是上一个人把窗口缩到能偷看后头那局棋的大小。');
 ask(T,'2017-07-02 12:19','这台的左边是铁皮铅笔盒，按开第一支。先给自己留一张没动过的，下午我拿放大镜过来。');
 ask('','2017-07-02 12:23','出来了。桶在右下角。我点了一下，整只猫都变成了粉红色，正盯着我。');
 ask(W,'2017-07-02 13:02','撤销！趁它没反应过来！');
 ask('','2017-07-02 13:09','救回来啦。你们说缝多长好？');
 ask(M,'2017-07-02 14:42','拿张薄纸蒙上去试。布上先合一道口子，隔开几针，别把耳朵跟脑袋缝死，人家还得听响。');
 ask(K,'2017-07-03 12:08','问我图画得怎么样的几位，手下留情。我就出了个主意，鼠标一直在她手上。');
 ask(E,'2018-01-22 18:43','我记着呢。等到终于缝完，桌面上那个放大镜已经被我拿去压了半年的收据。',[['hutears-5','今天轮到我关店']]);

 const needle=post('pxdNeedles','pic','右耳三针，柜台上的第二张请别收走',E,'2018-01-22 18:57',
  '右上角那一小道红的横过去，白线跨三回。旁边摆的是去年那张，放一块儿比一比。这两只都冲着我笑。对街要拿新图做认线的纸片，拿去吧，头像给我留在原地。',
  {tags:'右耳有针脚的猫 黄猫 头像 缝耳朵 三针 白线 黄猫补耳朵 缝猫耳朵',links:[['pxdAsk','画笔怎么找回来的'],['hutears-5','十六副墨镜跟我一起等关门'],['pxdLost','第二年有人说跑了一针']]});
 needle(W,'2018-01-22 19:05','方格放到最大才看见红的。我用手在屏幕上盖了一下，跟你家的镜布边差不多宽。');
 needle(T,'2018-01-22 19:22','给对街印的那叠，托盘里出来的时候都仰着脸。等我把一张歪的抽掉就送来。');
 needle(M,'2018-01-22 19:39','歪的那张给我！我第一回扎纸想拿它垫底。');
 needle('','2018-01-22 20:03','一整叠？我以为借走一张，对着它学就行。');
 needle(M,'2018-01-22 20:16','手边单子一多就不行。你晓得茶褐、棕、深咖啡三种颜色压在柜台下面有多像吗？');
 needle(K,'2018-01-23 12:06','有人给我贺喜，问是用哪只手缝的。帮我回一句，两只手当时都在剥橘子。');
 needle(E,'2018-01-23 18:11','地址我给改到这页了。点进去要看手的话，照片底下有我一截指甲。');

 const lost=post('pxdLost','forum','寻猫耳朵上的最后一针，急，今晚得收摊',W,'2019-06-15 16:24',
  '替我妈取围裙，摊主让我自己在那排猫头里找。昨天看见猫耳朵上有三针白的，今天只剩两针，最后一下蓝得发黑。我用指甲蹭了好几遍。是不是昨天贴牌的时候蹭掉了？',
  {board:'栖川街坊',tags:'白针 猫耳朵 掉色 纸样 补耳朵 三针 漏一针 像素画板',links:[['pxdPins','凳子叔把纸片拿去看过了'],['pxdNeedles','借来的原图'],['pxdRoll','后来打开盛线盒才弄明白']]});
 lost(T,'2019-06-15 16:31','先别蹭。我们复印店赔过一只跑了色的红公鸡，黑板前挂了一整个夏天，下来变成白斩鸡了。');
 lost('','2019-06-15 16:37','那会不会是当年拿橡皮当白笔使了？底下垫的恰好是块蓝布。',[['pxdRub-4','以前也冒过黑烟']]);
 lost(E,'2019-06-15 16:58','我还在用呢，点开一看，三针都在。摊子摆的小猫是另外印的。');
 lost(M,'2019-06-15 17:04','我去送熨斗，你把蓝的那只留下。白的你挑，小心别挑着人家的。');
 lost('','2019-06-15 17:09','妈说她明明拿过去一件蓝围裙。');
 lost(M,'2019-06-15 17:11','带子！看领口带子什么颜色！');
 lost('','2019-06-15 17:16','白的。找到了。你家白线头攒了半罐，我那张绕在一个啤酒瓶盖子上。');
 lost(T,'2019-06-15 17:24','小猫我带回店里瞧一眼，桌布边还沾着刚才这位的指甲油。');
 lost('','2019-06-15 17:32','涂改液。今早考完最后一门，借出来写祝全班暑假快乐，手上也写了。');
 lost(F,'2019-06-15 22:12','照你这个进度，等把那点白的全搓干净，下学期该开学了。');

 const holes=post('pxdPins','pic','把那张猫往窗玻璃上一贴',T,'2019-06-16 08:04',
  '我把它压在白纸上，上头齐齐整整。拿起来对着太阳，眯眼一看，那三道都亮。最奇怪的是两道亮得窄，一道亮得宽。一张纸片能在眨眼工夫里掉三回色？',
  {tags:'猫耳漏风 压纸 透光 三针 橡皮 透明底色 画图板 垫纸 穿线',links:[['pxdLost','看围裙找着没有'],['pxdRoll','抽屉里露出来的线头'],['pxdBoard','拿图板换块衬色试试']]});
 holes(C,'2019-06-16 08:29','两张都放窗户上还是一张放窗户上一张放桌上？我怕你们把夹着的玻璃也当一张。');
 holes(T,'2019-06-16 08:43','一张。后头伸指头过去挡，亮的地方马上成了肉色。');
 holes(K,'2019-06-16 12:04','图板上的橡皮能漏出底下的颜色，打印出来隔着纸还能漏出你的手指头？等我去请纸厂师傅。');
 holes(M,'2019-06-16 12:17','不是印坏了，先把这几张还给我。昨天那阵风一吹，架子上有两个号对不上。');
 holes('','2019-06-16 12:20','你在那儿等着，我拎夹子过去！');
 holes(W,'2019-06-17 18:20','我妈叫我下回路过的时候别再揭开人家的布帘了。可我现在还想知道耳朵是怎么透光的。');
 holes(T,'2022-06-21 16:05','人家主动把布帘拆下来洗，底下掉出一张没拆完的。我给你挂到资料室去。',[['pxdRoll','有头有尾的那张']]);

 const roll=post('pxdRoll','room','街边手艺小样　27　纸猫拴过几种线',M,'2022-06-21 17:36',
  '你们都来问这三道缝。头像上本来有三针白的，我把印出来的纸叠齐，顺着每一针的两端各扎一个眼。每收一件活，从它要配的线轴上剪一小截，照图穿过这几对眼。猫夹在收据上，我把线轴留在手边。',
  {tags:'纸猫 穿线卡 白线 抽样 穿纸 针线 三针 木线轴',detail:'那件围裙的挂脖带用的是白线，穿上去跟原画一般。还衣裳的时候要把线抽掉。我从第三针开始抽，才抽完这一针，炉子上响了，撂在那儿先去揭水壶。\n后来纸边毛了，从一头扯，两个小眼就通成一道。那姑娘说原图丢了一笔。哎，害她在那张纸上又找了半天。\n入藏物　黄猫取线卡、末端松脱的棉线，背后有白点的铁皮夹。摊主拆洗布帘时交来。',links:[['pxdPins','把它衬在不同颜色上'],['pxdLost-6','要看带子'],['pxdTable','留给新画的一排小夹子']]});
 roll(W,'2022-06-21 17:53','原来抽到一半让我给撞上了。我以为你们去店里堵着三角凳叔谈赔钱，没敢跟过去。');
 roll(T,'2022-06-21 18:02','我给熨斗换插头去了。门没开全，蹲在门背后试灯，你还从我身后跨了一步。');
 roll(E,'2022-06-21 18:37','怪不得有天来量镜框的阿姨说，你左边的头像比上周红。上周借走那一盒里面全是红线。');
 roll('','2022-06-21 19:01','后来两根线要比，一只耳朵上得穿两种颜色。我年纪大了，常常恨它的耳朵不够大。');
 roll(W,'2022-06-21 19:32','还能缝尾巴。第一张我来画，尾巴绕一圈，大得能装两只猫。');
 roll('','2022-06-22 06:43','别费心。家里孩子给我添了分格的大抽屉。前头一溜小夹子，你们画好图自己挂。');

 const table=post('pxdTable','forum','街坊画展　旧摊改书桌，门口留一条晾画绳',W,'2022-07-02 09:28',
  '木线轴换完柜子，零零碎碎收出二十几个小夹。把线往窗格上一牵，夹一只想吃很久的、想养不敢养的，或是刚才梦里跑掉的。外面有人问画是从哪儿来的，就叫他到这楼找。',
  {board:'栖川街坊',tags:'街坊画展 晾画绳 小画展 挂画 晒图夹 画像素 画图板 画板 画图版 小画板',links:[['pxdBoard','推门去画一张'],['pxdRoll','夹子原先夹过什么'],['hutears-4','第一张猫在谁家'],['finPeek-1','水里还缺个泡']]});
 table(T,'2022-07-02 09:49','夹子借我两个。我坐门边复印半天，夹了两张试机纸上去，门口一下凉快了。');
 table(W,'2022-07-02 09:52','取下来！你夹的两大张一挡，底下那只青蛙跟着瞎了一上午。');
 table(M,'2022-07-02 10:03','把他那两大张夹在绳子东头。他的房子晒，下午坐这儿倒能睡会儿。');
 table(E,'2022-07-02 10:26','我带来几片茶色的废镜片，谁怕晒？在柜台边上系个活扣，想看晚霞就往上推。');
 table(C,'2022-07-02 13:26','说好了留位置，我那缸有水。图要是挂得太歪，水就全进他鞋里了。');
 table(F,'2022-07-02 16:20','看见了，右下角有个小角角翘起来。要我把它折成能出水的小嘴吗？');
 table(K,'2022-07-03 12:06','给公用机留个空夹。下一位来用的人画个什么，就拔了前一张往自己书包里一夹。');
 table(W,'2022-07-03 16:47','上张别拔，有的人还想要呢。把夹子往边上一匀，空出一张，给翻到这儿的人留。');
 table(T,'2022-07-04 08:35','今天早上风一来，最小的夹子嗒嗒响。你那张空纸我翻过来印了一颗章，好让人知道座位有人。');

 const board=post('pxdBoard','forum','点点画图板 2.1　白笔在左，橡皮在右',T,'2022-07-02 10:32',
  '以前店里那块画图板，搬上来给大家凑个热闹。纸头上有个试笔的猫，随便改。想从头画就拿张空纸。画好了存进夹子，挂一张给楼下看看。',
  {board:'旧软件交换',tags:'点点画图板 点点画图版 画图版 画图板 画图扳 华图板 绘图板 像素画板 像素画 画板 旧软件 画画 自由画 补耳朵 公用猫 黄猫 街坊画展 画笔 小画板 透明底 画猫 点阵画 画图软件',
   links:[['pxdTable','街坊画展 · 夹子挂在这里'],['pxdNeedles','折耳朵交的三针'],['pxdPins','衬纸换色的小把戏'],['pxdRub','白蜡笔的老问题']]});
 board(W,'2022-07-02 10:41','我要举报，试笔那只包子又是甜的。');
 board(T,'2022-07-02 10:48','你换张衬纸。黑芝麻还在的是甜的，透出桌布的是漏馅的。');
 board(K,'2022-07-02 12:11','我只带了把键盘。箭头挪到右上角，空格点一下，一不小心按住，添了颗跟小米一样大的痣。');
 board(E,'2022-07-02 12:19','耳朵上头空，留给我。想画个发夹，画完再来跟你们显摆。');
 board(M,'2022-07-02 12:36','平常在布上做错一针，得找出线头才能退。借这个撤销键一用。');
 board(T,'2022-07-02 12:44','不收钱。下回给我补口袋，顺便撤销一下上星期缝进去的那张小票。');
 board(W,'2022-07-02 15:46','我在包子底下点了只脚，左右一照，跑得还挺急。夹回门口了，帮我看着别让它跳下去。');
 board(T,'2022-07-03 08:55','接班的把桌面收过一遍。记得存进夹子，试笔稿总归只有一张，今天的会把昨天那张盖上。');

 Q.people[W]={id:'pxdWax',ico:'star',online:'收完早市，围裙还没摘',sig:'给每一样早点安两只脚。',hobby:'替早摊画小招牌，攒被夹子咬掉的纸角',friends:[M,T,E,F],avatars:['2012 两粒芝麻一笼包','2017 糖罐里的粉蜡笔','2022 长出叶子的蜡笔']};
 const wax=post('pxdWax','home','蜡笔短了就给它续个纸筒',W,'2012-04-08 11:04',
  '短得抓不住，套个纸筒还能再画两天。妈叫我别把用剩的桃红色放在糖罐里，大人伸手抓糖给小孩，十有八九会抓中它。',
  {skin:'lemon',tags:'桃红蜡笔 早点摊 画小招牌',links:[['pxdCard','后来贴在蒸笼前面的小牌']]});
 wax(M,'2012-04-08 11:58','我明天给你带个长的来。线用光了剩的硬纸管子，转一转，前头的头就出来了。');
 wax(W,'2012-04-09 17:48','我把两头都塞了，一头白一头红。中间还能藏下早饭钱。');
 wax(T,'2017-07-02 18:33','有位客人借红色用一下。抽屉里那盒，都短得得用指甲往外抠。',[['pxdAsk','看她碰翻了什么桶']]);
 wax(W,'2017-07-02 19:37','我听见她说缝耳朵，找的可是带眼的那头？收衣箱底下有盒长针。');
 wax(W,'2019-06-16 08:10','升学考完，早上才知道不用赶车有多少时间。能慢慢把一个包子的每个褶子咬下来。');
 wax(M,'2019-06-16 12:09','你吃完来一趟，顺手把我柜台上的小猫要回来。');
 wax(W,'2022-07-03 17:09','高考完，妈把摊上的小黑板交给我写。靠墙那一截旧纸管里长了片叶子。扒开一看，谁搁的两粒绿豆？',[['pxdTable','给绿豆也留个夹']]);

 Q.people[T]={id:'pxdStool',ico:'pc',online:'早八点试机，顺道上来看看',sig:'三条腿，上哪儿都坐得稳。',hobby:'攒复印机吐出来的单面纸，修裁纸刀的弹簧',friends:[W,K,M,C],avatars:['2012 凳脚一圈蓝漆','2019 张嘴咬纸的机器','2022 晒太阳的铁皮夹']};
 const stool=post('pxdStool','home','借来的小凳今年要还了',T,'2012-03-31 08:14',
  '开店那天机器没凳子高，隔壁借我这张小三角。十来年机器换了三回，凳子腿底下垫了个瓶盖，借条倒像新写的。',
  {skin:'pixel',tags:'三角凳 复印店 裁纸 白边',links:[['pxdRub','门口有人要画包子']]});
 stool(M,'2012-03-31 08:37','你还了，我这屋里倒没处放了。要不你往凳子腿上补一圈漆，算续租？');
 stool(T,'2012-04-01 09:24','上蓝漆，第一位来坐的在裤脚上带走一抹。送他两张试机纸垫车座。');
 stool(T,'2017-07-05 08:41','窗外下雨，收据全贴玻璃上了。站这张小凳上头够着两张，剩下一张等它自己下来。');
 stool(E,'2018-01-22 19:45','下班借凳！我够不着最上一格，眼镜架上晾着一堆给你们画画的废镜片。');
 stool(T,'2019-06-16 17:47','凳子又借去当台阶，今天试机扶着门框蹲了半天。小纸片没找到，倒摸来两个没盖帽的笔头。');
 stool(W,'2022-06-23 15:03','我来量一下它的高度，想做个能把脚放平的小桌子。');
 stool(T,'2022-07-04 08:21','刚好。现在坐门口晒半条腿，剩下半条让绳上的图遮住。一伸脚，鞋尖上落了个猫影。',[['pxdTable','图纸朝哪边晾']]);

 Q.people[M]={id:'pxdSpool',ico:'folder',online:'熨斗放凉，掀帘收摊以后',sig:'借一截线，就记得来还一个故事。',hobby:'给隔壁修围裙，把新线头绕上最老的木轴',friends:[T,E,W,'压脚板'],avatars:['2012 红线绕上老木轴','2018 耳朵边的缝衣针','2022 分格抽屉一条缝']};
 const spool=post('pxdSpool','home','一个木头轴，六圈不同颜色',M,'2012-04-03 20:18',
  '老裁缝收摊，借给我最后一只木线轴。芯子上面有他小时候歪歪扭扭刻的六个小沟。一个沟绕一个颜色，拿着它去给人对线，够我在市场走一圈。',
  {skin:'lotus',tags:'木线轴 缝补摊 取线卡 围裙',links:[['pxdRoll','后来的穿纸小样']]});
 spool(T,'2012-04-04 08:11','我这儿还欠你一圈蓝。凳子还没干透，见着它绕远点走。');
 spool(M,'2012-04-04 20:25','已经晚了。我拎的白手巾让你那条腿蹭了个蓝鼻子。');
 spool(M,'2017-07-04 19:29','丫头问猫耳朵上的线头怎么藏，我正跟她比画呢，才知道要缝的猫还住在电脑里。',[['pxdAsk-6','耳朵忙着听响']]);
 spool(M,'2018-01-23 20:18','把小沟里的六根线一根一根抽出来，换到纸上。木轴忽然轻了，滚到压脚板底下去。');
 spool(W,'2019-06-15 21:41','我妈让我问问那件围裙兜角能不能再窄一点。勺子放进去斜着躺，拿的时候总是扎在手背上。');
 spool(M,'2019-06-16 20:23','你把勺也带来。我要当面量，给它自己隔个小兜。');
 spool(M,'2022-06-22 19:46','抽屉是孙子给我做的。里面有格子，有一个小沟比别的都深。木头轴在里面一放，再也滚不出去。');

 Q.doorbell.pxdWax=['你闻到的是糖。我刚把罐里那些碎纸角捡了一遍，有一张上面还写着两毛钱。','是早饭钱藏不下了吗？','嘘，别让我妈听见。写的是两张包子画的印钱，我拿一碟甜包抵的。','pxdCard-2','看叔叔裁剩的白边'];
 Q.doorbell.pxdStool=['站着等嫌腿酸吧？往左边挪半步，坐我那张小凳。','蓝漆这回干透了吧？','干透了。凳子当年的主人比你还小心，绕着走也没躲过。','pxdSpool-2','手巾上留下的那点蓝'];
 Q.doorbell.pxdSpool=['你帮我转一下木轴。我这儿只够绕半圈了。','剩下的是给谁补的？','给早点摊的围裙补挂脖带。上回她找错了，看了半天别人的衣裳。','pxdLost-6','认准领口那一根'];
 for(const id of ['pxdCard','pxdNeedles','pxdPins'])Q.covers[id]=()=>Q.coverCanvas('data-pxd-art="'+id+'"',320,126);

 // 点阵稿用一格一个十六进制字符，0 透底，白蜡笔单占一色。
 const N=24,blank='0'.repeat(N*N);
 const paint=['','#fffdf3','#31284b','#915442','#ed5968','#ffab3f','#ffe284','#e994af','#a07ed6','#4865b4','#6dc9f4','#a2ecd8','#398c77','#96c951','#916c63','#a2a9c5'];
 const names=['透明','白蜡','墨紫','栗棕','朱红','橘黄','鹅黄','桃红','藤紫','靛蓝','晴蓝','薄荷','松绿','嫩绿','咖啡','银灰'];
 const [none,paperColor,ink,umber,rose,tangerine,honey,pink,lavender,blue,sky,mint,green,grass,taupe,steel]=paint;
 const hex=n=>n.toString(16);
 function sketch(which){
  const pix=blank.split('');
  const dot=(x,y,c)=>{if(x>=0&&x<N&&y>=0&&y<N)pix[y*N+x]=hex(c)};
  const span=(x,y,w,c)=>{for(let i=0;i<w;i++)dot(x+i,y,c)};
  const oval=(x,y,w,h,c)=>{
   for(let j=-h;j<=h;j++){
    const r=Math.round(w*Math.sqrt(1-j*j/(h*h)));
    span(x-r,y+j,2*r+1,c)
   }
  };
  if(which==='cat'){
   for(let i=0;i<10;i++){
    const r=Math.min(8,i+1);
    for(const x of [3,21-r]){
     span(x,i+2,r,2);
     if(i>1)span(x+1,i+2,r-2,i<4?5:7)
    }
   }
   oval(11,13,10,8,2);oval(12,13,10,8,2);oval(11,13,9,7,5);oval(12,13,9,7,5);
   oval(9,17,4,3,1);oval(14,17,4,3,1);
   for(const x of [8,15]){
    oval(x,13,1,2,2);dot(x,12,1);span(x-1,9,2,3)
   }
   for(let i=0;i<4;i++)span(11,i+6,2,3);
   span(11,15,2,4);span(10,17,1,2);span(13,17,1,2);span(11,16,2,2);
   for(const x of [0,19]){span(x,15,5,2);span(x,17,5,2)}
   span(4,15,2,7);span(18,15,2,7)
  }
  if(which==='bun'){
   oval(12,15,10,6,2);oval(12,15,9,5,1);oval(12,12,7,4,1);
   for(const x of [8,11,14]){dot(x,10,2);dot(x+1,9,2)}
   for(const x of [7,12,17])for(let j=0;j<6;j++)dot(x+Math.floor(Math.sin(j*1.2)),j+1,1);
   span(6,18,3,6);span(9,19,9,6);span(16,17,3,6)
  }
  if(which==='frog'){
   for(const x of [7,16]){oval(x,8,4,4,2);oval(x,8,3,3,13);oval(x,8,2,2,1);oval(x,8,1,1,2)}
   oval(12,14,10,6,2);oval(12,14,9,5,13);oval(12,17,6,2,11);span(8,14,8,2);
   dot(7,13,2);dot(16,13,2);span(5,15,2,7);span(17,15,2,7)
  }
  return pix.join('')
 }
 const sheets={empty:blank,cat:sketch('cat'),bun:sketch('bun'),frog:sketch('frog')};
 const stamps={empty:'空纸',cat:'练习猫',bun:'早点',frog:'青蛙'};
 const thumb=(g,data,x,y,k)=>{
  for(let i=0;i<N*N;i++)if(data[i]!=='0')g.box(x+(i%N)*k,y+Math.floor(i/N)*k,k,k,paint[parseInt(data[i],16)])
 };
 function album(c,id,back,own){
  const g=art(c,320,126),{box,line,pt,ctx,dot,star}=g;
  const pads=[paperColor,blue,rose],cloth=pads[back];
  box(0,0,320,126,'#8ac2cd');
  for(let i=0;i<325;i+=14){
   box(i,0,4,126,'#96ced4');box(0,i,320,4,'#7eb1c3');box(i,0,1,126,'#d6ebd9')
  }
  box(0,110,320,16,umber);box(0,110,320,3,'#ffc079');box(0,115,320,2,'#c98256');
  function pinned(x,w,bg){
   box(x+3,21,w,85,'#4a486f');box(x,18,w,85,ink);box(x+1,19,w-2,83,paperColor);box(x+4,22,w-8,77,bg)
  }
  function portrait(year,x){
   const src=document.createElement('canvas');
   Q.paintPortrait(src,year===2017?'2017 公用黄猫':'2018 右耳有针脚的猫');
   ctx.drawImage(src,x,16,96,96)
  }
  if(id==='pxdPins'){
   box(18,12,284,102,ink);box(20,14,280,98,cloth);
   for(const x of [52,183]){box(x-3,13,102,101,umber);box(x-1,15,98,98,paperColor);portrait(2018,x)}
   for(const x of [20,22,24]){
    const y=10-(x-20)/2,xx=183+3*x,yy=16+3*y;
    line(xx,yy,xx+3,yy+9,ink,x===24?4:2);line(xx+1,yy,xx+4,yy+9,cloth,x===24?3:1)
   }
   for(let i=0;i<3;i++)line(158,53+i*6,170,53+i*6,umber,2);
   return
  }
  if(id==='pxdNeedles'){
   for(const x of [42,182]){pinned(x,97,honey);portrait(x===42?2017:2018,x)}
   line(124,116,230,116,rose,2);g.wire(120,115,174,102,6,rose);
   line(146,103,183,75,ink,3);line(147,103,183,75,paperColor);dot(149,102,3,2,ink);pt(149,102,paperColor)
  }else if(id==='pxdCard'){
   for(const x of [34,182]){
    pinned(x,103,x===34?rose:blue);
    thumb(g,sheets.bun,x+15,23,3);
    if(x===182)box(x+30,24,43,22,blue);else box(x+39,48,21,9,paperColor)
   }
   for(const x of [13,151,293]){dot(x,86,9,4,ink);box(x-9,86,19,17,ink);box(x-7,87,15,14,tangerine);line(x-6,91,x+6,91,umber,2);line(x-6,96,x+6,96,umber,2)}
  }else{
   const set=[sheets.bun,sheets.frog,sheets.cat,own];
   for(let i=0;i<4;i++){
    const x=8+i*77;
    pinned(x,70,[blue,honey,mint,lavender][i]);
    if(set[i]){
     if(i===3)for(let yy=0;yy<12;yy++)for(let xx=0;xx<12;xx++)
      box(x+11+xx*4,35+yy*4,4,4,(xx+yy)%2?'#c9bfe6':'#e6dcf9');
     thumb(g,set[i],x+11,35,2)
    }
    else{star(x+35,56,honey,6);star(x+20,71,paperColor,3);star(x+49,46,pink,4)}
   }
  }
  g.wire(0,6,319,7,12,ink);
  for(const x of id==='pxdTable'?[42,119,196,273]:[90,229]){
   const h=(x<50||x>260)?9:13;
   box(x-5,h,12,19,umber);box(x-4,h+1,9,15,'#ffbd73');box(x-2,h+2,3,12,honey);box(x-5,h+7,12,3,ink)
  }
 }

 Q.portrait('两粒芝麻一笼包',g=>{
  g.dot(16,20,13,7,ink);g.box(3,19,27,7,ink);g.box(5,20,23,5,tangerine);
  for(const x of [10,21]){
   g.dot(x,15,6,5,ink);g.dot(x,15,5,4,paperColor);g.box(x-2,10,4,3,paperColor);g.pt(x,12,ink)
  }
  g.line(6,21,26,21,umber);g.line(15,3,17,7,paperColor,2)
 });
 Q.portrait('糖罐里的粉蜡笔',g=>{
  g.box(6,12,20,16,ink);g.box(8,14,16,12,sky);
  g.line(12,24,22,5,ink,4);g.line(13,24,23,5,rose,2);
  for(const [x,y,c] of [[11,18,honey],[16,23,mint],[21,19,pink]]){g.dot(x,y,3,2,ink);g.dot(x,y,2,1,c)}
  g.box(5,12,22,2,paperColor);g.box(8,15,2,8,paperColor)
 });
 Q.portrait('长出叶子的蜡笔',g=>{
  g.box(11,12,10,17,ink);g.box(13,13,6,14,rose);g.box(13,19,6,6,honey);g.box(14,14,2,4,pink);
  g.line(15,13,16,6,green,2);g.dot(10,8,5,3,green);g.dot(21,6,6,3,green);
  g.line(7,7,14,10,grass,2);g.line(17,8,24,5,grass,2);g.star(25,14,paperColor,2)
 });
 Q.portrait('凳脚一圈蓝漆',g=>{
  for(const x of [6,16,26]){
   const y=x===16?23:27;
   g.line(15+(x-16)*.6,13,x,y,ink,4);g.line(16+(x-16)*.6,13,x+1,y,umber,2);g.box(x,y-3,4,4,blue)
  }
  g.dot(16,11,13,6,ink);g.dot(16,10,11,4,tangerine);g.line(9,9,18,9,honey,2)
 });
 Q.portrait('张嘴咬纸的机器',g=>{
  g.box(4,11,24,16,ink);g.box(5,12,22,12,steel);g.box(7,15,18,6,ink);g.box(8,16,15,3,blue);
  g.poly(paperColor,[9,19,22,19,25,29,7,29]);g.line(11,23,20,23,blue);g.line(11,25,17,25,blue);
  g.line(5,10,24,3,ink,3);g.line(7,10,24,4,mint,2);g.pt(24,13,rose)
 });
 Q.portrait('晒太阳的铁皮夹',g=>{
  g.dot(23,8,5,5,honey);g.line(1,11,30,13,umber,2);g.box(5,14,22,13,paperColor);
  g.dot(15,20,4,3,tangerine);g.box(10,7,10,11,ink);g.box(11,8,8,8,steel);
  g.box(13,8,2,7,paperColor);g.box(9,11,12,2,ink)
 });
 Q.portrait('红线绕上老木轴',g=>{
  g.box(8,6,16,21,ink);g.box(9,9,14,15,rose);
  for(const y of [7,25]){g.dot(16,y,11,4,ink);g.dot(16,y,10,2,tangerine)}
  g.dot(16,7,3,1,umber);for(let i=0;i<4;i++)g.line(9,13+i*2,22,11+i*2,i%2?pink:umber);
  g.wire(17,17,30,24,3,rose)
 });
 Q.portrait('耳朵边的缝衣针',g=>{
  g.poly(ink,[3,27,4,5,24,22,25,27]);g.poly(tangerine,[5,25,6,9,20,22,20,25]);g.poly(pink,[7,20,7,14,13,19]);
  g.line(10,24,26,5,ink,3);g.line(11,24,27,5,paperColor);g.dot(26,7,2,2,steel);g.wire(17,3,30,5,4,rose)
 });
 Q.portrait('分格抽屉一条缝',g=>{
  g.box(4,4,24,21,ink);g.box(5,5,22,18,umber);g.box(7,6,18,6,tangerine);g.box(14,8,4,2,honey);
  g.box(5,14,22,13,ink);for(let i=0;i<4;i++)g.box(7+i*5,15,4,6,[mint,honey,rose,sky][i]);
  g.box(4,21,24,7,ink);g.box(5,22,22,5,tangerine);g.box(14,24,4,2,honey)
 });

 const valid=s=>typeof s==='string'&&s.length===N*N&&/^[0-9a-f]+$/.test(s);
 const range=(n,end,otherwise=0)=>Number.isInteger(n)&&n>=0&&n<end?n:otherwise;
 const tools={pen:'铅笔',bucket:'油漆桶',pick:'吸管',rub:'橡皮'};
 const history=list=>Array.isArray(list)?list.filter(valid).slice(-18):[];
 const grounds=['格子布','靛蓝纸','白纸'];
 const titleText=v=>typeof v==='string'?Array.from(v.replace(/[\u0000-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069\ud800-\udfff]/gu,'').trim()).slice(0,20).join(''):'';
 const validTitle=v=>typeof v==='string'&&v===titleText(v);
 const framed=v=>v&&!/^《.+》$/u.test(v)?'《'+v+'》':v;
 Q.goodDrawingNames=s=>(s.titles===undefined||Array.isArray(s.titles)&&s.titles.length===3&&s.titles.every(validTitle))&&
   (s.draftTitle===undefined||validTitle(s.draftTitle))&&
   (s.sentTitle===undefined||validTitle(s.sentTitle))&&
   (s.sentSlot===undefined||s.sentSlot===-1||range(s.sentSlot,3,-1)===s.sentSlot);
 Q.pixelName=()=>S.guest||Q.practicing()?'':framed(state().sentTitle);
 function state(){
  const t=(!S.guest&&S.tasks.pxd)||{};
  const sent=valid(t.sent)&&t.sent!==blank?t.sent:'';
  return {pic:valid(t.pic)?t.pic:sheets.cat,pen:range(t.pen,16,4)||4,tool:typeof t.tool==='string'&&owns(tools,t.tool)?t.tool:'pen',
   x:range(t.x,N,18),y:range(t.y,N,6),mirror:t.mirror===true,grid:t.grid!==false,
   desk:range(t.desk,3),paper:range(t.paper,3),index:range(t.index,3),
   undo:history(t.undo),redo:history(t.redo),
   slots:Array.from({length:3},(_,i)=>valid(t.slots?.[i])&&t.slots[i]!==blank?t.slots[i]:''),
   titles:Array.from({length:3},(_,i)=>t.slots?.[i]?titleText(t.titles?.[i]):''),
   draftTitle:titleText(t.draftTitle),
   sentTitle:sent?titleText(t.sentTitle):'',
   sentSlot:sent?range(t.sentSlot,3,Array.isArray(t.slots)?t.slots.indexOf(sent):-1):-1,
   sent,done:!!sent}
 }
 // 新画没存进夹子前，题名跟着草稿走，旧帖上的留样也保留原名。
 const namingDraft=s=>s.pic!==blank&&!s.slots.includes(s.pic)&&!Object.values(sheets).includes(s.pic);
 const editTitle=s=>namingDraft(s)?s.draftTitle:s.titles[s.index];
 function storePicture(s){
  s.titles[s.index]=namingDraft(s)?s.draftTitle:'';
  s.draftTitle='';s.slots[s.index]=s.pic
 }
 const canEdit=()=>!S.guest&&!S.hidden&&!dlg.open;
 function save(s){if(!S.guest){S.tasks.pxd=s;persist()}}
 function remember(s,past){
  if(s.pic===past)return false;
  s.undo.push(past);if(s.undo.length>18)s.undo.shift();
  s.redo=[];
  return true
 }
 function move(s,way){
  const list=s[way],other=way==='undo'?s.redo:s.undo;
  if(!list.length)return false;
  other.push(s.pic);s.pic=list.pop();return true
 }
 const pickName=(s,i)=>names[parseInt(s.pic[i],16)];
 function flood(buf,k,ink){
  const source=buf[k];if(source===ink)return;
  const todo=[k];
  while(todo.length){
   const i=todo.pop();
   if(buf[i]!==source)continue;
   buf[i]=ink;
   if(i%N>0)todo.push(i-1);
   if(i%N<N-1)todo.push(i+1);
   if(i>=N)todo.push(i-N);
   if(i<N*(N-1))todo.push(i+N)
  }
 }
 // 鼠标滑得快时沿两次采样间补格，整笔只算一次撤销。
 function stroke(s,x,y,drag){
  const k=y*N+x;
  if(s.tool==='pick'){
   const n=parseInt(s.pic[k],16);
   if(n)s.pen=n;
   s.tool=n?'pen':'rub'
  }else{
   const buf=s.pic.split(''),tone=s.tool==='rub'?'0':hex(s.pen);
   const apply=i=>{if(s.tool==='bucket')flood(buf,i,tone);else buf[i]=tone};
   const n=drag?Math.max(Math.abs(s.x-x),Math.abs(s.y-y),1):1;
   for(let j=1;j<=n;j++){
    const u=drag?Math.round(s.x+(x-s.x)*j/n):x,v=drag?Math.round(s.y+(y-s.y)*j/n):y;
    apply(v*N+u);
    if(s.mirror)apply(v*N+N-1-u)
   }
   s.pic=buf.join('')
  }
  s.x=x;s.y=y
 }

 const btn=(op,label,val='',attrs='')=>b('pxd'+op,label,val,'pxd-key',attrs);
 const pressed='aria-pressed="false"';
 const slotName=i=>'甲乙丙'[i]+'夹';
 const collage=(id,label)=>`<canvas width="320" height="126" data-pxd-art="${id}" role="img" aria-label="${label}"></canvas>`;
 const sample=(k,label)=>`<canvas width="24" height="24" data-pxd-mini="${k}" role="img" aria-label="${label}"></canvas>`;
 const backNames=['铺白纸','铺蓝纸','铺红纸'];
 const labels={
  pxdPins:'原头像和针孔试样并排，右边纸样的第三针开了一道能透出衬纸的缝。',
  pxdCard:'两块木夹吊着一个冒热气的包子和一个撒芝麻的包子。',
  pxdNeedles:'左边是公用猫，右边一张的右耳多了红边和三针白线。',
  pxdTable:'一条线挂着包子、青蛙、练习猫和一格留给你的画。'
 };
 function desk(){
  return `<section class="pxd-desk" aria-label="点点画图板，24 × 24">
   <div class="pxd-bar"><strong></strong>${btn('Clips','画夹 ↓')}${btn('Focus','画布居中')}</div>
   <div class="pxd-main">
    <div class="pxd-stage">
     <canvas width="336" height="336" data-pxd-board tabindex="0" role="application" aria-label="画布" aria-describedby="pxdGuide"></canvas>
     <output class="pxd-position" aria-live="off"></output>
    </div>
    <div class="pxd-tools">
     <div class="pxd-pack" role="group" aria-label="工具">${Object.entries(tools).map(([k,t])=>btn('Tool',t,k,pressed)).join('')}</div>
     <div class="pxd-colors" role="group" aria-label="选颜色">${paint.map((col,i)=>i?`<button type="button" data-act="pxdColor" data-val="${i}" aria-label="${names[i]}" title="${names[i]}" aria-pressed="false" style="--pxd-color:${col}"></button>`:'').join('')}</div>
     <div class="pxd-pack">${btn('Undo','撤销')}${btn('Redo','重做')}${btn('Mirror','左右对称','',pressed)}${btn('Grid','网格','',pressed)}</div>
     <div class="pxd-pack">${btn('Ground','换衬纸','','aria-describedby="pxdGroundNote"')}<span class="pxd-ground"></span><span id="pxdGroundNote">衬纸仅供预览</span></div>
     <div class="pxd-pack pxd-seeds"><span>换纸</span>${Object.entries(stamps).map(([k,t])=>btn('Sheet',t,k)).join('')}</div>
    </div>
   </div>
   <div class="pxd-case">
    <div class="pxd-row">
     <div class="pxd-clips" role="group" aria-label="本机画夹">${[0,1,2].map(i=>`<button type="button" data-act="pxdSlot" data-val="${i}" aria-pressed="false">${sample(i,slotName(i))}<span>${slotName(i)}</span></button>`).join('')}</div>
     <div class="pxd-pack">${btn('Save','存进画夹')}${btn('Load','取出再画')}${btn('Hang','挂回旧帖')}</div>
    </div>
    <label class="pxd-title" hidden><span></span><input type="text" id="pxdName" autocomplete="off" placeholder="不填也能挂画" maxlength="40"></label>
    <div class="pxd-ask" hidden><span></span>${btn('Yes','确定')}${btn('No','先不动')}</div>
    <div class="pxd-note" role="status" aria-live="polite"></div>
    <figure class="pxd-preview" hidden><canvas width="320" height="126" data-pxd-preview role="img" aria-label="画展末尾的小画垫着淡紫格子纸"></canvas><figcaption></figcaption></figure>
    <div class="pxd-hung"><span>旧帖夹着</span>${sample('sent','挂在旧帖的画')}${a('pxdTable','看街坊画展')}${a('hutears-4','回耳朵那楼')}${a('finPeek-1','去鱼缸边')}${btn('Unhang','摘下')}</div>
    <small>只存本机，访客看不到。</small>
   </div>
   <details class="pxd-tip"><summary id="pxdGuide">画法与清理 · 方向键挪格，空格落笔</summary>
    <p>画布有 24 × 24 格。白笔盖住底色，橡皮露出衬纸。换纸也能撤销。收笔就留草稿。</p>
    <p>先用 Tab 到画布。方向键移一格，空格或回车落笔。按住 Shift 加方向键连画。B 铅笔，E 橡皮，I 吸管，F 油漆桶。数字 1 至 9 选前九种颜色。Ctrl + Z 撤销，Ctrl + Y 重做，Ctrl + S 存进画夹。M 左右对称，G 网格。</p>
    <p>挂出去的是当时选中画夹的一份副本。以后在夹里另存，旧帖仍留着原画。要换就再挂一回。</p>
    ${btn('Reset','清空三个画夹、草稿和挂画…','','aria-label="清空三个画夹、草稿和挂画，先确认"')}
   </details>
  </section>`
 }
 // 只看挂在绳上的这一份。换了草稿，先前的纸角和回话仍归原画。
 function noteFor(id,pic){
  const dots=[],changes=[];
  for(let i=0;i<pic.length;i++){
   if(pic[i]!=='0')dots.push(i);
   if(pic[i]!==sheets.cat[i])changes.push(i)
  }
  const rightEar=changes.find(i=>i%N>=15&&i%N<=21&&i<9*N);
  const same=pic.split('').every((c,i)=>pic[i+N-1-2*(i%N)]===c);
  if(id==='hutears-4'){
   if(changes.length<=45&&rightEar!==undefined){
    const color=pic[rightEar];
    if(color==='0')return '折耳朵　耳尖透了点光进来。我拿片茶色镜片垫在底下，啊，傍晚了。';
    return '折耳朵　右耳边添了点'+names[parseInt(color,16)]+'。我去对门的抽屉里找一截同色的线来。'
   }
   if(same)return '折耳朵　我把纸从中间对折了一下。左右都合得上！我给镜框找平就差你这双手。';
   if(dots.length<12)return '折耳朵　我把柜台上那把放大镜搬来了。数一数，纸上有'+dots.length+'个小格子上了色。';
   return '折耳朵　我把夹子挪开一点。你画的那一角也得露出来。'
  }
  if(dots.length===N*N)return '白菜帮　严严实实一整张，连个小气泡都冒不出来。给我当缸盖吧。';
  if(dots.some(i=>pic[i]==='1'))return '白菜帮　我换了块蓝纸，白的那几笔还亮着呢。下回借我这支白蜡笔画鱼泡。';
  if(dots.length<12)return '白菜帮　这几颗像鱼食。三条鱼挤成一团，都来啄我屏幕了。';
  return '白菜帮　缸边给你让一格。水泡冒上来，吹得纸角翘起来了。'
 }
 function block(r){
  const id=r.id;
  if(id==='pxdBoard'&&!S.guest)return desk();
  if(!['pxdBoard','pxdPins','pxdCard','pxdNeedles','pxdTable','hutears-4','finPeek-1'].includes(id))return '';
  const s=state();
  if(id==='hutears-4'||id==='finPeek-1'){
   if(!s.done)return '';
   return `<aside class="pxd-return">${sample('sent','你夹在楼边的小画')}<div><b>${s.sentTitle?esc(framed(s.sentTitle)):'校对席的小夹子'} · 只存本机</b><br>${esc(noteFor(id,s.sent))}<div>${a('pxdTable','看看整条晾画绳')}　${a('pxdBoard','回去再画')}</div></div></aside>`
  }
  if(id==='pxdBoard')return `<figure class="pxd-print">${collage('pxdTable',labels.pxdTable)}<figcaption>访客可以看街坊的示范画。回校对席可以自己动笔。</figcaption></figure>`;
  let cap=labels[id];
  if(id==='pxdPins'){
   cap=S.guest?'三角凳的试纸记录　白衬底下线还是白的，换成蓝纸，右图那道宽口也蓝了。':
   `<div class="pxd-pack">${backNames.map((n,i)=>btn('Paper',n,i,'aria-pressed="'+(i===s.paper)+'"')).join('')}</div><span class="pxd-holes" role="status">${behind(s)}</span>`
  }else if(id==='pxdNeedles')cap+=' '+b('profile','看折耳朵的头像沿革',E,'jump');
  else if(id==='pxdTable')cap=s.done?'末尾是'+(s.sentTitle?esc(framed(s.sentTitle)):'你挂的小画')+'，留在本机。 '+a('hutears-4','纸角也夹在老楼了')+'　'+a('pxdBoard','换一张'):'末尾的空位给翻到这页的人。 '+a('pxdBoard',S.guest?'看试笔纸':'去画图板');
  return `<figure class="pxd-print">${collage(id,labels[id])}<figcaption>${cap}</figcaption></figure>`
 }
 const behind=s=>['白纸一垫，右边那只的三针都像白线。','透出一截蓝的。左边是旧头像，右边的纸有一道口子。','第三针跟着红了！仔细看，挨着的两针也能透进一点光。'][s.paper];

 let live=null;
 const find=(ui,key)=>ui.root.querySelector('[data-act="pxd'+key+'"]');
 const say=(ui,t)=>ui.root.querySelector('.pxd-note').textContent=t;
 // 按这张画的去向定位。跳到按钮后仍由玩家决定是否存画或替换旧帖。
 function clipStep(s){
  if(s.pic===s.sent)return ['已挂回旧帖','看挂画 ↓','sent'];
  if(s.pic===s.slots[s.index])return ['已存进'+slotName(s.index),'去挂画 ↓','Hang'];
  if(s.pic===sheets.cat)return ['点猫耳添一针','画夹 ↓','Slot'];
  if(s.pic===sheets.bun)return ['给包子添两只脚','画夹 ↓','Slot'];
  if(s.pic===sheets.frog)return ['给青蛙画片荷叶','画夹 ↓','Slot'];
  if(s.pic===blank)return ['挑个颜色落笔','画夹 ↓','Slot'];
  return ['草稿已留','去存画 ↓','Save']
 }
 function surface(ui){
  const {c,s,root}=ui,k=14,{box}=art(c,N*k,N*k);
  const gridColor=s.desk===1?'#ccccff42':'#40316330';
  box(0,0,N*k,N*k,[paperColor,blue,paperColor][s.desk]);
  for(let j=0;j<N*N;j++){
   const x=j%N,y=Math.floor(j/N),i=parseInt(s.pic[j],16);
   if(i)box(x*k,y*k,k,k,paint[i]);
   else if(!s.desk&&(x+y)%2===0)box(x*k,y*k,k,k,'#d4d5df')
  }
  if(s.grid)for(let i=0;i<N;i++){box(i*k,0,1,N*k,gridColor);box(0,i*k,N*k,1,gridColor)}
  if(s.mirror)for(let i=0;i<N*k;i+=8){box(N*k/2-1,i,2,4,rose);box(N*k/2-1,i+4,2,4,paperColor)}
  const x=s.x*k,y=s.y*k;
  for(const [offset,len,col] of [[0,k,ink],[2,k-4,paperColor]]){
   box(x+offset,y+offset,len,2,col);box(x+offset,y+offset+len-2,len,2,col);
   box(x+offset,y+offset,2,len,col);box(x+offset+len-2,y+offset,2,len,col)
  }
  const where=`${s.x+1} 列 ${s.y+1} 行 · ${pickName(s,s.y*N+s.x)}`;
  const tool=tools[s.tool]+(['bucket','pen'].includes(s.tool)?' / '+names[s.pen]:'');
  root.querySelector('.pxd-position').textContent=where+'　'+tool;
  c.setAttribute('aria-label','画布，'+where+'，'+tool)
 }
 function mini(c,s){
  const which=c.dataset.pxdMini;
  const pic=which==='sent'?s.sent:s.slots[+which];
  const g=art(c,24,24);
  if(pic)thumb(g,pic,0,0,1);
  else{g.box(6,11,12,2,steel);g.box(11,6,2,12,steel)}
 }
 function sync(ui){
  const {s,root}=ui;
  surface(ui);
  for(const el of root.querySelectorAll('[aria-pressed]')){
   const {act,val}=el.dataset;
   const on={pxdGrid:s.grid,pxdMirror:s.mirror,pxdSlot:s.index===+val,pxdColor:s.pen===+val&&s.tool!=='rub',pxdTool:s.tool===val};
   el.setAttribute('aria-pressed',String(on[act]))
  }
  for(const el of root.querySelectorAll('[data-pxd-mini]'))mini(el,s);
  const cur=s.slots[s.index];
  for(const el of root.querySelectorAll('[data-act=pxdSlot]')){
   const i=+el.dataset.val;
   el.setAttribute('aria-label',slotName(i)+(s.slots[i]?'，'+(framed(s.titles[i])||'已存画'):'，空'));
   el.querySelector('span').textContent=slotName(i)+(s.slots[i]?'':' · 空')
  }
  find(ui,'Undo').disabled=!s.undo.length;
  find(ui,'Redo').disabled=!s.redo.length;
  find(ui,'Load').disabled=!cur;
  find(ui,'Hang').disabled=!cur;
  const field=root.querySelector('#pxdName');
  const draft=namingDraft(s);
  field.parentElement.hidden=!cur&&!draft;
  field.parentElement.querySelector('span').textContent=draft?'草稿画名':slotName(s.index)+'画名';
  if(document.activeElement!==field)field.value=editTitle(s);
  root.querySelector('.pxd-hung>span').textContent=s.sentTitle?'旧帖夹着'+framed(s.sentTitle):'旧帖夹着';
  // 挂到绳上的是选中画夹的副本。预览也用同一张展板，换衬纸和改草稿都不会动它。
  const preview=root.querySelector('.pxd-preview');
  preview.hidden=!cur||cur===s.sent&&s.titles[s.index]===s.sentTitle;
  if(!preview.hidden){
   if(ui.previewPic!==cur)album(preview.querySelector('canvas'),'pxdTable',s.paper,cur);
   ui.previewPic=cur;
   preview.querySelector('figcaption').textContent=slotName(s.index)+framed(s.titles[s.index])+' · 画展预览'
  }
  const [title,jump]=clipStep(s);
  root.querySelector('.pxd-bar strong').textContent=title;
  find(ui,'Clips').textContent=jump;
  root.querySelector('.pxd-ground').textContent=grounds[s.desk];
  root.querySelector('.pxd-hung').hidden=!s.done
 }
 function hideQuestion(ui){
  ui.ask.hidden=true;ui.next=null
 }
 function question(ui,action,words){
  ui.next=action;ui.ask.querySelector('span').textContent=words;ui.ask.hidden=false;
  find(ui,'No').focus()
 }
 function revealClips(ui,target){
  const view=paper.getBoundingClientRect(),room=paper.clientHeight-20;
  const row=ui.root.querySelector('.pxd-row').getBoundingClientRect();
  const endOfRow=ui.root.querySelector('.pxd-preview:not([hidden])')||
   ui.root.querySelector(ui.s.done?'.pxd-note':'.pxd-case>small');
  const end=endOfRow.getBoundingClientRect().bottom;
  // 能放下时一起露出三个画夹与预览。极窄屏存画先看三夹，挂画先看挂出的效果。
  const start=target==='Hang'?Math.max(row.top,Math.min(find(ui,'Hang').getBoundingClientRect().top,end-room)):row.top;
  paper.scrollTop+=Math.min(start-view.top-10,Math.max(0,end-view.bottom+10))
 }
 function choose(ui,key,val){
  const s=ui.s;
  if(!canEdit()||ui.drag)return;
  if(key==='Clips'){
   const target=clipStep(s)[2];
   if(target==='sent'){focusChoice(ui.root.querySelector('.pxd-hung [data-go=pxdTable]'));return}
   const button=target==='Slot'?ui.root.querySelector('[data-act=pxdSlot][aria-pressed=true]'):find(ui,target);
   button.focus({preventScroll:true});
   revealClips(ui,target);
   return
  }
  if(key==='Focus'){
   ui.c.focus({preventScroll:true});
   ui.root.querySelector('.pxd-stage').scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
   return
  }
  const i=+val;
  if(key==='Yes'&&!ui.ask.hidden&&ui.next){
   key=ui.next;find(ui,'Slot').focus({preventScroll:true})
  }
  hideQuestion(ui);
  let message='';
  const before=s.pic,current=s.slots[s.index],name=slotName(s.index);
  switch(key){
   case 'Tool':if(owns(tools,val))s.tool=val;break;
   case 'Color':if(range(i,16)){s.pen=i;if(s.tool!=='bucket')s.tool='pen'}break;
   case 'Sheet':
    if(!owns(sheets,val))return;
    s.draftTitle='';s.pic=sheets[val];s.x=val==='cat'?18:11;s.y=val==='cat'?6:11;s.tool='pen';
    remember(s,before);
    message='已换成'+stamps[val]+'。按撤销能取回刚才那张。';break;
   case 'Undo':message=move(s,'undo')?'退回一步。':'已经退到底了。';break;
   case 'Redo':message=move(s,'redo')?'重做一步。':'没有待重做的笔画。';break;
   case 'Grid':s.grid=!s.grid;break;
   case 'Mirror':s.mirror=!s.mirror;message=s.mirror?'沿中线左右一起画。':'只画手边这一侧。';break;
   case 'Ground':s.desk=(s.desk+1)%3;break;
   case 'Slot':s.index=range(i,3);message=slotName(s.index)+(s.slots[s.index]?'里有画，取出可接着画。':'是空的，存一份试试。');break;
   case 'Save':
    if(s.pic===blank||Object.values(sheets).includes(s.pic)){
     say(ui,s.pic===blank?'空纸先别夹，画上一笔再存。':'这是店里的试笔纸，添上自己的一笔再存吧。');
     ui.root.querySelector('.pxd-note').scrollIntoView({block:'nearest'});return
    }
    if(current&&current!==before){question(ui,'Overwrite','用草稿换掉'+name+'里原来那张？');return}
    if(current===before){say(ui,name+'里已经是这张了。');return}
    storePicture(s);message='已存进'+name+'，可以挂回旧帖。';break;
   case 'Overwrite':
    if(s.index===s.sentSlot)s.sentSlot=-1;
    storePicture(s);message='已换掉'+name+'里的那张，旧帖的夹子没动。';break;
   case 'Load':
    if(!current)return;
    s.draftTitle='';s.pic=current;remember(s,before);message='取出了'+name+'的画。撤销可回到上一张。';break;
   case 'Hang':
    if(!current)return;
    if(current!==before){question(ui,'Pin','草稿和'+name+'的画不同，挂'+name+'里存下来的那张？');return}
    s.sent=current;s.sentSlot=s.index;s.sentTitle=s.titles[s.index];s.done=true;message='挂好了。去看街坊画展，也可以回到旧楼看。';break;
   case 'Pin':
    if(!current)return;
    s.sent=current;s.sentSlot=s.index;s.sentTitle=s.titles[s.index];s.done=true;message='已经把'+name+'的画挂到这台电脑的旧帖边。';break;
   case 'Unhang':s.sent='';s.sentTitle='';s.sentSlot=-1;s.done=false;message='已从晾画绳和两处老楼摘下。画夹保留。';break;
   case 'Reset':question(ui,'Forget','清空三只画夹、草稿和挂在旧帖的副本？这步不能撤销。');return;
   case 'Forget':delete S.tasks.pxd;ui.s=state();message='小画和草稿都清掉了。';break;
   case 'No':message='已取消，画没动。';find(ui,'Save').focus({preventScroll:true});break;
   default:return
  }
  sync(ui);
  if(message)say(ui,message);
  if(['Save','Overwrite'].includes(key))revealClips(ui,'Hang');
  else if(key==='Slot'&&s.slots[s.index])revealClips(ui,'Slot');
  else if(['Unhang','Forget'].includes(key))ui.root.querySelector('.pxd-note').scrollIntoView({block:'nearest'});
  if(key==='Forget')persist();else save(ui.s);
  if(key==='Hang'||key==='Pin')ui.root.querySelector('.pxd-hung').scrollIntoView({block:'nearest'});
  if((key==='Undo'||key==='Redo')&&find(ui,key).disabled)ui.c.focus({preventScroll:true})
 }
 function finish(ui){
  const drag=ui.drag;
  if(!drag)return;
  ui.drag=null;
  if(ui.c.hasPointerCapture(drag.id))ui.c.releasePointerCapture(drag.id);
  if(!S.guest){
   if(remember(ui.s,drag.before))say(ui,'本机留了草稿。存进画夹，就能带回旧楼。');
   save(ui.s);sync(ui)
  }
 }
 function coord(e,c){
  const r=c.getBoundingClientRect();
  const cell=n=>Math.max(0,Math.min(N-1,Math.floor(n*N)));
  return [cell((e.clientX-r.left)/r.width),cell((e.clientY-r.top)/r.height)]
 }
 const dirs={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
 const quick={b:'pen',f:'bucket',i:'pick',e:'rub'};
 function keyboard(e,ui){
  const {s}=ui,k=e.key,letter=k.toLowerCase();
  if(!canEdit()||ui.drag||e.altKey||e.isComposing)return;
  if(e.ctrlKey||e.metaKey){
   if(!['z','y','s'].includes(letter))return;
   e.preventDefault();
   choose(ui,letter==='s'?'Save':letter==='y'||e.shiftKey?'Redo':'Undo');return
  }
  if(owns(quick,letter)||/^[1-9]$/.test(k)||letter==='m'||letter==='g'){
   e.preventDefault();if(e.repeat)return;
   if(owns(quick,letter))choose(ui,'Tool',quick[letter]);
   else if(letter==='m'||letter==='g')choose(ui,letter==='m'?'Mirror':'Grid');
   else choose(ui,'Color',k);
   return
  }
  if(!owns(dirs,k)&&k!==' '&&k!=='Enter')return;
  e.preventDefault();hideQuestion(ui);
  const before=s.pic;
  if(owns(dirs,k)){
   const d=dirs[k],x=Math.max(0,Math.min(N-1,s.x+d[0])),y=Math.max(0,Math.min(N-1,s.y+d[1]));
   if(e.shiftKey&&['pen','rub'].includes(s.tool))stroke(s,x,y,true);
   else{s.x=x;s.y=y}
  }else if(!e.repeat)stroke(s,s.x,s.y,false);
  else return;
  if(remember(s,before))say(ui,'本机留了草稿。存进画夹，就能带回旧楼。');
  sync(ui);save(s)
 }
 function attach(root,s){
  const c=root.querySelector('canvas[data-pxd-board]');
  const ui=live={root,s,c,drag:null,ask:root.querySelector('.pxd-ask'),next:null};
  sync(ui);say(ui,s.done?'旧帖挂着一张画。':'选个画夹，存好再挂。');
  const field=root.querySelector('#pxdName');
  const rename=()=>{
   const s=ui.s,n=s.index;
   const draft=namingDraft(s);
   if(!canEdit()||!draft&&!s.slots[n])return;
   const text=titleText(field.value);
   if(Array.from(field.value).length>20)field.value=text;
   if(text===editTitle(s))return;
   if(draft)s.draftTitle=text;
   else{
    s.titles[n]=text;
    if(s.sentSlot===n&&s.sent===s.slots[n])s.sentTitle=text
   }
   sync(ui);save(s)
  };
  field.oninput=e=>{if(!e.isComposing)rename()};
  field.oncompositionend=rename;
  field.onblur=()=>{rename();field.value=editTitle(ui.s)};
  field.onkeydown=e=>{
   if(e.key==='Enter'&&!e.isComposing){e.preventDefault();field.blur()}
  };
  c.onkeydown=e=>keyboard(e,ui);
  Q.dragSurface(c);
  c.onpointerdown=e=>{
   if(!canEdit()||ui.drag||e.button!==0||!e.isPrimary)return;
   e.preventDefault();hideQuestion(ui);
   c.focus({preventScroll:true});
   c.setPointerCapture(e.pointerId);
   const t=ui.s;
   ui.drag={id:e.pointerId,before:t.pic,line:['pen','rub'].includes(t.tool)};
   stroke(t,...coord(e,c),false);
   surface(ui)
  };
  c.onpointermove=e=>{
   if(!canEdit()||!ui.drag?.line||ui.drag.id!==e.pointerId)return;
   const [x,y]=coord(e,c);
   if(x===ui.s.x&&y===ui.s.y)return;
   stroke(ui.s,x,y,true);surface(ui)
  };
  c.onpointerup=c.onpointercancel=c.onlostpointercapture=e=>{if(ui.drag?.id===e.pointerId)finish(ui)};
  root.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!ui.ask.hidden){e.preventDefault();choose(ui,'No')}
  })
 }
 function hydrate(el){
  if(!el.querySelector('[data-pxd-art],[data-pxd-mini],.pxd-desk'))return;
  const s=state();
  for(const c of el.querySelectorAll('[data-pxd-art]'))album(c,c.dataset.pxdArt,s.paper,s.sent);
  for(const c of el.querySelectorAll('[data-pxd-mini]'))mini(c,s);
  const root=el.querySelector('.pxd-desk');
  if(root)attach(root,s)
 }
 function action(key,val,button){
  if(!key.startsWith('pxd'))return false;
  if(!canEdit())return true;
  if(key==='pxdPaper'){
   const root=button.closest('.pxd-print'),s=state();
   if(!root)return true;
   s.paper=range(+val,3);save(s);
   for(const k of root.querySelectorAll('[data-act=pxdPaper]'))k.setAttribute('aria-pressed',String(+k.dataset.val===s.paper));
   album(root.querySelector('canvas'),'pxdPins',s.paper,'');
   root.querySelector('.pxd-holes').textContent=behind(s)
  }else if(live&&live.root.contains(button))choose(live,key.slice(3),val);
  return true
 }
 function leave(){if(live){finish(live);live=null}}
 Q.pixelPrint=()=>{
  const s=state();
  if(!s.sent||Q.practicing())return;
  const g=art(null,24,24);thumb(g,s.sent,0,0,1);
  if(s.sentTitle)g.c.dataset.caption=framed(s.sentTitle);
  return g.c
 };
 Q.modules.push({block,hydrate,action,leave});
})();
