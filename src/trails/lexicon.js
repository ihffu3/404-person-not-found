(() => {
 'use strict';
 const X='碎米花',Y='墨水蓝',Z='栗子袋',B='三块五',Pp='纸飞机',D='电波糖',H='图书角',L='卷边地图',M='向晚';
 function post(id,site,title,author,at,text,opts){
  Q.page(id,site,title,author,at,text,opts);
  return (n,time,body,links=[])=>Q.reply(id,n||author,time,body,{links})
 }
 (Q.more['choPaper-1']??=[]).push(['lexAsk','后排借字典垫脚，怎么又问甜不甜']);
 (Q.more['busRoll-4']??=[]).push(['lexFlip','把书角那只蝌蚪翻出来，给词典画个小图']);
 Q.echoPlace(Pp,t=>!!t.lex?.done,'choPaper-1','后排领到了真正能吃的那份');
 Q.echoPlace(B,t=>!!t.lex?.done,'busRoll-4','书角那只蝌蚪终于能游出去了');

 const ask=post('lexAsk','press','请问，后排要的两份「垫脚」还借吗',Z,'2014-09-02 11:16',
  '家里刚搬来晒纸街，第一次上礼堂帮忙。有人从窗子伸手出来，叫我给后排捎两份垫脚。往书箱里挑了两本最厚的字典，一手托一本。送到他跟前，人家先重重吸了一口气，问我怎么没闻着甜的。',
  {board:'街坊来信',tags:'垫脚 两份垫脚 方言 本地话 晒纸街 借字典 电子词典 夜校 礼堂 吃字典',
   links:[['choPaper-1','翻旧报学来的办法'],['lexFlat','当日后排的读者来信'],['lexDesk','翻同学做的电子词典']]});
 ask(Pp,'2014-09-02 12:04','谁把我那句话翻出来的？有一年我在台上刚唱完半句，脚下空了半截。可我也没要求底下那本是甜的。');
 ask('半张谱','2014-09-02 12:19','纸飞机，等你把落在后头那只鞋穿好再发言。',[['choPaper-2','前排当时听见一声响']]);
 ask(Z,'2014-09-02 12:52','两本干净得很，我隔着报纸托的。后来我发现他手里还夹着两双筷子。');
 ask(X,'2014-09-02 13:14','从礼堂出来往左，走到能闻见热气的地方。小心台阶，门口那本卷边的年历就是给你垫脚的。');
 ask(Z,'2014-09-02 13:35','救救我，门口那本我要拿进来吗？');
 ask(X,'2014-09-02 13:47','别！那是我爹垫柜脚用的，拿走全柜子的碗都要往前挪。');
 ask(Y,'2014-09-02 16:29','咱班今晚收每人一张生词纸。你把手上的字典带来，我想找找哪本说了热的这种。');
 ask(M,'2014-09-03 08:28','后排有人给编辑室送来个纸包。我正拿它压稿子呢，凉得比人快。');

 const flat=post('lexFlat','press','字条没递全，后排来补一句',Y,'2014-09-03 12:02',
  '昨天伸手的是我。一只手递钱，一只手扶窗。外面那位接完前半句撒腿就跑，我还趴在窗边喊「一份别蘸糖」。最后钱攥在手里捂得能烫个人。等他跑回来，我手里多了两本成语词典。',
  {board:'读者回信',tags:'别蘸糖 垫脚 礼堂 后排 字条 书脚 晒纸街 词语',
   links:[['lexAsk','送字典的小伙子在这里'],['lexBag','交上来的第一张生词纸'],['lexFood','若干年后带着原话回早摊']]});
 flat(Z,'2014-09-03 12:36','钱我没接到，倒把找书时买的两根冰棍全吃了。背着书上楼，热。');
 flat(X,'2014-09-03 13:07','我替他补上了，你那份照旧不蘸。我爹特意在纸包上戳了个眼，等下别往那边拿。');
 flat(Y,'2014-09-03 14:13','我妈刚才问我晚上还吃不吃饭。两本全吞了，怕是今年都不用吃了。');
 flat(M,'2014-09-03 15:21','小伙子上楼的时候经过报摊没有？报摊说少本带图的。');
 flat(B,'2014-09-03 15:55','带图的在我膝盖上。今天小孩来翻，翻到最后一页说养不了，要放生。别把这事算到礼堂头上。');
 flat(Pp,'2014-09-03 19:31','等你们交生词纸，给我抄一张。我妈用来搁点心那块盘子跟你们说的很像。');
 flat(Y,'2014-09-04 12:18','给你抄哪一面？正面填的词，背面是我跟前桌早上欠的账。');

 const bag=post('lexBag','forum','同学自编词条　先给没上过街的字典穿件衣裳',Y,'2014-09-05 20:35',
  '老师让写一句刚听懂的本地话。我们这一排交上来四张纸，里头有两张是家里人逗小孩说的。想想也挺好。谁家怎么说，底下跟一行小字，往后借给新来的同学看看。',
  {board:'夜校笔记',tags:'同学词条 方言 口头话 纸袋 耳朵 书衣 穿衣裳 书皮 书签 电子词典 垫脚',
   links:[['lexFlat','交作业前闹过的笑话'],['lexClass','三年后做的小软件'],['lexPaint','把几张生词纸并排贴好']]});
 bag(Z,'2014-09-05 20:39','衣裳这一张我交的。开学爸说给课本穿件衣裳，我翻出他的旧背心，把前后两本包一块了。');
 bag(X,'2014-09-05 20:43','书皮我会包。找张包过栗子的，拿眼睛贴近点看还泛油光。先说好别真往书上包。');
 bag(Y,'2014-09-05 20:58','尾巴那张谁交的？画着一根红线，尖上鼓出来一个疙瘩。');
 bag(H,'2014-09-05 21:05','是我的。小朋友借书，最喜欢在中间夹一条缎带。合起来一看，书后头露出截尾巴。');
 bag(Pp,'2014-09-06 08:19','我家也叫尾巴。书还了，尾巴忘了抽，过几天又看到别人的书在摇它。');
 bag(Z,'2014-09-06 10:08','第四张好像写「耳朵」。我家楼下糊纸袋的师傅说今天要穿四十对，敢问这是要用多少听众？');
 bag(X,'2014-09-06 12:41','你来看，一对穿进去，一只手就拎起来了。耳朵是两根绳，听众在门口拿手试。');
 bag(Y,'2014-09-06 15:34','把几张借我扫描一下，屋里那台旧电脑还能认。名字要不要留各位说了算。');

 const air=post('lexAir','radio','开学前给书包捎个口信，谁能一口气念完',D,'2017-08-27 19:04',
  '今年征来的新生寄语，挑一张最短的。书得穿衣裳，兜得长耳朵，尾巴夹书里，垫脚趁热吃。前面几句我都能对付。念到最后，录音室里两位齐齐低头看鞋。',
  {board:'晚饭前听一听',tags:'书包寄语 方言 栖川土话 新同学 尾巴夹书里 耳朵 垫脚趁热吃 校园广播',
   detail:'试念甲　书得穿，衣裳兜得长……「长」读多长的长。\n试念乙　书得穿衣裳。兜得长耳朵。尾巴夹书里。垫脚趁热吃。\n收音台旁人小声　你把最后半句剪下来，我录个起床铃。',
   links:[['lexBag','借了四张生词纸'],['lexClass','用电脑把它们装进书包'],['lexVoices','来信人本人念的那一遍']]});
 air(Y,'2017-08-27 19:10','那句长耳朵，念完兜，得停一下。我刚才按你第一种读法，自己卷尺都抽出来了。');
 air(Z,'2017-08-27 19:20','第一种请保留。我来那年要听了这种，顶多多走一趟裁缝铺。');
 air(X,'2017-08-27 19:44','听众里有没有从晒纸街过的？门口一笼正往外冒气，等不到你们把鞋拿来。');
 air('海螺耳','2017-08-27 20:17','我妈边听边揉我的耳垂，说你这个打个结一样能提起来。我决定先去外头乘凉。');
 air(D,'2017-08-27 20:35','刚接到听众点名，问「书包」到底是书自己包，还是包住书的包。节目加五分钟够吗？');
 air(H,'2017-08-27 20:38','半个小时。我这儿正有七八个等着给书穿衣服的。');
 air(Z,'2017-08-28 06:16','起床铃我试了。那半句放了四遍，我家猫终于肯起了。');
 air(D,'2017-08-28 18:19','明天拿到图就好办，今晚你们先找个装得下四样东西的小袋子。');

 const school=post('lexClass','room','旧软件下载站　书角电子词典 0.7',Y,'2017-08-28 18:40',
  '从上回交的四张纸做的。刚打开，一个词配一张图。按键一声响，图就送到右边小桌上。别给学校机房那台另装，弹簧按键缺半边，按一次送两回。要试就用后来留下的网页版。',
  {board:'夜校软件架',tags:'电子词典 电子字典 旧软件下载站 旧软件 词库 书角词典 词典软件 电子辞典 电子词点 同学自编',
   detail:'手写说明　试用版，单机，两排大键，查到词往右边小桌上送。\n给外班同学　找不着舀饭用的勺子很正常，我们班还没交过这个词。\n原压缩包只存说明纸与界面小样。2021 年补录双图版，直接在本站打开。',
   links:[['lexDesk','打开书角电子词典，点图试装'],['lexPaint','看早年交上来的图'],['lexAir','电台念了一回']]});
 school(Z,'2017-08-28 18:45','我这桌上有件上衣、两只耳朵、一根猫尾巴、一张小板凳。装进书包时能把猫尾巴拿掉吗？');
 school(Y,'2017-08-28 18:52','你都能装下板凳了，还差一条尾巴？');
 school(X,'2017-08-28 18:57','我差一张图。在我家摊上把板凳送出去，我得赔人一上午的早饭。');
 school(H,'2017-08-28 19:27','能否多加一面说话的地方？翻过卡片，一边印普通的样子，一边印我们自己说的。');
 school(Y,'2017-08-28 20:41','背面我空着呢。先把图片画好，两张一对夹起来。');
 school(B,'2017-08-29 12:20','你这本词典页数不多，倒很适合在右下角养点东西。');
 school(Pp,'2017-08-29 18:19','别养蝉。电子的也不行，去年你们机房那台风扇，我坐楼下听了整整一节课。');
 school(Z,'2017-08-30 19:12','第一对我画好了。卷起一只袖口的外套，跟折起一个小角的纸。画的时候我爸还站在门口替我摆了个样。');

 const paint=post('lexPaint','pic','袖口折一层，书角折两层',Z,'2017-08-31 11:35',
  '旧词典里的四幅小图排在上面，同学们后来各补了一张，凑成下面一排。我家这件外套有点短，就拿铅笔往下接了一截。画耳朵的时候没人肯做样子，只好照着两只猫画。',
  {tags:'一词两图 字典插图 衣裳 耳朵 尾巴 垫脚 晒纸街 书衣',
   links:[['lexClass','最先那一版图全送错了'],['lexDesk','新版能把图翻过来看'],['lexBag-1','爸爸那件背心']]});
 paint(X,'2017-08-31 12:02','两只猫一边朝着窗户一边朝着厨房。拿绳子做那对，耳朵尖能不能也朝两个地方？');
 paint(Z,'2017-08-31 12:11','别，没绑牢的话你一拎，底下那包热的就全落在我鞋上。');
 paint(H,'2017-08-31 14:17','我那本露尾巴的书也到了。红绳最底下一颗结，缎带顶端压在书脊那边。');
 paint(Y,'2017-08-31 16:04','我把你们的图装到那台大键上，谁都能按。按不进去的别急着敲桌子，咱班好几个人都在上头摊纸画画。');
 paint(Pp,'2017-08-31 18:58','最后那个三角是拿来折飞机的纸吗？顶上那一小撮绿的，我倒很想给它留在机翼上。');
 paint(X,'2017-08-31 19:17','飞起来就贵了，那是锅边上剔下来的两粒青豆。');
 paint(B,'2017-09-01 12:37','右下角空出一指宽的地方好不好？我有个主意。');

 const flip=post('lexFlip','press','一本词典有多长？够一只蝌蚪游到河里',B,'2018-03-15 12:44',
  '小的时候，趴在摊前把一只蝌蚪画在词典页脚，每往下翻一页就把尾巴扭过去一点。贴着拇指放开书页，从头看到尾，画里的小东西往前钻，最后一页只剩一个小水圈。最近有人借我这招，想养在电脑里。',
  {board:'读者的抽屉',tags:'蝌蚪 字典角 词典角 页脚 连环画 翻页动画 书角词典 电子词典 三块五 翻书',
   links:[['hutcoin-4','翻桥字那一页，掉了一地纸'],['lexDesk','学生做的书角电子词典'],['lexReplay','电台试着把纸页念成声音'],['busRoll-4','几年后在晒纸街看见整条街的翻页画']]});
 flip(M,'2018-03-15 13:02','还以为你那本黄皮的页角缺了一块。上回替你合起来，拇指上多出一个黑点。');
 flip(B,'2018-03-15 13:11','手上的那个是印泥。这本夹的是车次，画过蝌蚪那本纸太薄，手指摸着都透过去了。');
 flip(Y,'2018-03-15 16:26','借您的画法。画我自己养的这只，尾巴打卷，碗里是我奶奶种水仙用过的鹅卵石。');
 flip(X,'2018-03-15 18:13','前几页先别让它游。我一打开软件它就不见了，大家都来看我家碗底的石头。');
 flip(Z,'2018-03-15 18:47','你把书角交给看的人自己拨，往回还能把它拨回来。');
 flip(B,'2018-03-16 11:09','有个读者托人问，最后那个小水圈是谁画的。小时候手酸，跟我借笔那位补的。学期结束才给我看。');
 flip(Pp,'2018-03-16 19:04','原来连蝌蚪都有同桌替它收尾。');
 flip(M,'2018-03-17 07:42','刊出后收到一个小信封，夹着纸蝌蚪十来只。正面朝左，翻过来朝右，有人已经学会了。');

 const replay=post('lexReplay','radio','大拇指放慢一点，话筒跟不上那只小的',D,'2018-03-19 20:16',
  '请来给电子词典画图的同学。三个人围着桌子翻书，纸刷刷刷地响。导播隔着窗子看得明白，坐在收音机边上的人，怕是以为下雨了。我们换个办法，一人说一个画面。',
  {board:'今夜小课桌',tags:'词典翻页 蝌蚪 电子词典 书角动图 晒纸街 方言电台',
   detail:'栗子袋　第一张，一颗黑豆。\n墨水蓝　咦？豆子有根小弯钩。\n碎米花　游过去了，前头那块石头要让开。\n三个人齐声　噗！\n电波糖　过了河还能回来不？',
   links:[['lexFlip','报纸上讲的那只'],['lexPaint','三个人一起交的图'],['lexDesk','自己拨页，按住尾巴看一看']]});
 replay(Y,'2018-03-19 20:28','那一声我没来得及。我只说到噗的前半个字，另两位已经笑得蹲到桌底下去了。');
 replay(X,'2018-03-19 20:35','谁叫你对着黑豆去噗。麦上那团黑的还晃了一下。');
 replay('小半卷','2018-03-19 21:01','录到了。抬起来那个话筒，露出来一张上届同学的生词纸。');
 replay(D,'2018-03-19 21:16','我认得，写「衣裳」的那张。下次谁来问软件装哪儿，先往桌脚底下看。');
 replay(Z,'2018-03-20 07:57','衣裳是我交的，要还原样还给我。背面临了我爹的两个字，写的是我家后来搬的地方。');
 replay(D,'2018-03-20 08:31','压到夹子里送回去了。要上网贴图只扫正面，你那张背后又沾了一道我杯底的水，给你说一声。');
 replay(Z,'2018-03-20 09:17','收到了。好家伙，背后两个字仿佛让圆戳盖过，看着跟真搬家证一样。');

 const draft=post('lexDraft','forum','谁把早饭扣在字典封面上了',X,'2018-08-30 07:33',
  '新同学要拿张例图带回去，我试着点点旧软件。衣裳没扣好，尾巴从饭里露出来。再点一下「给书」，一份垫脚摆在了封面正中。今早我爹照着做了，封面上能拿筷子蘸下一道甜酱。',
  {board:'旧软件交换',tags:'书角 电子字典 电子词典 试装图 一词两义 书皮 甜酱 晒纸街 垫脚',
   links:[['lexClass','旧版还没分清送给谁'],['lexFood','回到蒸笼旁边查这句'],['lexDesk','后来重画的那张桌子']]});
 draft(Y,'2018-08-30 08:24','我都派给书了。程序里只有一本书，没写人坐哪儿。');
 draft(Z,'2018-08-30 09:01','要不书包旁边再摆只小碟子？等人的时候趁热吃。');
 draft(H,'2018-08-30 10:33','纸书我拿走，换你们两块废封皮。上面用小楷写了水字，甜酱那面别朝下放。');
 draft(Pp,'2018-08-30 11:28','我还是觉得垫脚得搁到书底下。至少把厚的那面朝上，再拿小碟一扣就稳了。');
 draft(X,'2018-08-30 12:02','纸飞机你下回来摆摊吧，我要看看你家碟子怎么能把书夹在当中。');
 draft(Y,'2018-08-31 12:28','约了个来画桌子的人，暑假只剩一天，他说先回去还暑假作业。');
 draft(Z,'2021-08-23 10:43','回来啦。还了作业又去上了三年学。那只碟子我挑了带蓝边的。');

 const food=post('lexFood','press','热的垫脚能有几种，问了晒纸街三家铺子',X,'2021-08-24 06:43',
  '我们家给清早赶路的人蒸一盘碎米糕，切成小小的三角，拈一块趁热垫垫肚子。外婆管这口叫垫脚。她常说，吃完能把早上剩下那截路走完。我写成词条那年，竟忘了把外婆跟我家摊子也写上。',
  {board:'听老街坊说',tags:'垫脚 垫垫肚子 早点 三角米糕 碎米糕 晒纸街 方言 栖川话 土话 甜的咸的',
   detail:'隔壁卖油条的听过这个说法，他家端出半碗热豆浆。\n对面纸铺的师傅说，他让学徒拿垫脚，学徒可不敢拎豆浆来。师傅的活是把花纸搬到柜顶，得踩张矮凳。\n同一条街走不到一半，手里捧的、嘴里喝的、脚下踩的就各有各的理。',
   links:[['lexAsk','最先跑错门的小伙子'],['lexVoices','电台借了一句外婆的话'],['lexDesk','给词典加上说话的地方']]});
 food(M,'2021-08-24 07:04','你那笼早上什么时候开？报纸送到门口，人已经排到晒纸架子底下。');
 food(X,'2021-08-24 08:31','第一锅天刚亮，第二锅看我爹醒不醒。他说这锅算早饭，叫我别写到垫脚里。');
 food(Y,'2021-08-24 08:55','所以你递到我手上的两本成语词典，要还到早摊去吗？');
 food(Z,'2021-08-24 09:21','那两本我当天就还给书箱了。我倒是留着垫在下面的一页报纸，报头上带一撮白糖。');
 food(H,'2021-08-24 11:13','这样写就好。去年刚搬进来的一位邻居给自己鞋底加了一层布，也叫垫脚，问能不能在词条下面再接一行。');
 food(X,'2021-08-24 11:37','让他来，带双小的。我爹天没亮就站着，鞋底总说薄。');
 food(B,'2021-08-24 12:08','你爹在我摊子旁边站了十几年，没叫过一句垫脚。每天伸手就拿我半张报纸。');
 food(X,'2021-08-24 13:20','我问了。他说那叫「借半张」，等你下回经过，给你攒一份能把半条路都垫上的。');

 const voices=post('lexVoices','radio','寄给新同学的四句话，今天多报一家门',D,'2021-08-27 18:37',
  '四年前那张寄语一直夹在旧节目册里。这回带来的是写字的三个人、纸袋铺里一位师傅，还有早摊的外婆。把那两根绳往收音机边上一递，大伙儿先认出了纸袋。四个词的来处，今晚分开报。',
  {board:'晚饭前听一听',tags:'垫脚 衣裳 耳朵 尾巴 晒纸街 电子词典 书包寄语 本地话',
   detail:'图书角　开学先穿衣裳。给书穿，花纸那件。\n纸袋铺　这对耳朵朝上提，兜里再重也拎得起。\n墨水蓝　书带尾巴，合起来露一截。\n外婆　到我这儿拿垫脚，别套塑料袋，会把热汽全憋回去。\n天蓝票根　外婆，拿哪只手吃？\n外婆　你看哪只闲着。',
   links:[['lexAir','以前连停顿也念错过'],['lexFood','这份热的谁在卖'],['lexDesk','去词典配一张寄语图']]});
 voices('天蓝票根','2021-08-27 18:51','我指挥班里把纸袋往右手传，传到我跟前，自己也只剩一只手。');
 voices(Y,'2021-08-27 19:01','感谢外婆，词典里最大的一条毛病算是改了。上回明明上了一盘糕，还欠个吃它的人。');
 voices(X,'2021-08-27 19:21','外婆交代，假如店门关着，玻璃上一张小纸条写晌午以后再来，趁着早上先到旁边喝碗豆浆。');
 voices(D,'2021-08-27 19:48','晚间重播我可不敢加上这句。有人听到一半就穿好鞋了。');
 voices(Z,'2021-08-28 07:42','我爹说，袋子一只手提稳，另一只手有空，也可以替别人早点把书翻开。');
 voices(B,'2021-08-28 12:14','右下留出一截，蝌蚪别给你们卷袖子里头去。');
 voices(Pp,'2021-08-28 13:41','我也要领一张寄语图寄给半张谱。往后听到「借垫脚」，先问明白在哪儿。');
 voices('半张谱','2021-08-28 14:23','你还得先说清楚，是打算吃的，还是打算踩的。');

 const desk=post('lexDesk','room','书角电子词典 1.6　晒纸街同学自编图词库',Y,'2021-08-29 15:36',
  '在旧软件架子上翻出了四个大键。点词头看图，每个词都有两张。按着新同学的口信，给小桌上添一套开学东西。谁的说法都别删，翻一面就能换回来。',
  {board:'旧软件下载站',tags:'电子词典 电子字典 电子辞典 电子词点 电子词碘 电子次典 电子字点 电子词店 电子词典下载 书角电子词典 书角词典 方言词典 方言字典 栖川话 栖川方言 本地话 土话 词条 自编词库 同学自编 旧软件下载站 旧软件 电脑词典 开学礼包 翻页蝌蚪 词典里的蝌蚪 字典里的蝌蚪 垫脚 书包寄语',
   links:[['lexVoices','听四位怎么把话补全'],['lexFood','早摊对面的纸铺有另一说'],['lexClass','退回老软件架'],['lexNew','有人拿着小图来还愿']]});
 desk(Z,'2021-08-29 15:49','桌子是我画的。板凳也给它留了地方。要是后排临时又来借，记得这张能搬。');
 desk(X,'2021-08-29 16:12','我那碟子放得好。就一点，热气能再画粗点吗？我爹说远望像碗里落了两根线。');
 desk(H,'2021-08-29 17:32','先看到猫，按两下又看到书签。我抱着书找了半天我的那根，原来就夹在右手食指和中指之间。');
 desk(Y,'2021-08-29 18:20','添了拇指翻书。你要看尾巴绕着石头过，就慢一点拨。再往回拨，它还照原来的样子游回去。');
 desk(B,'2021-08-29 19:08','这只比我那只胖。游到最后它要不要吃？我明天去讨两粒绿豆。');
 desk(X,'2021-08-30 07:35','先给人吃，您那位画里头的朋友就借它看一会儿。');
 desk(Pp,'2021-08-30 12:40','我照电台念的装好了。手一抖换回衣裳那面，兜里像是多住了个人。');
 desk(D,'2021-08-30 18:03','收到图了。台里愿意替你们把书皮再晾一晾，连蝌蚪也要来露脸的话，小心话筒。');

 const news=post('lexNew','press','礼堂又借垫脚，小伙子这次带了什么',M,'2022-09-18 08:20',
  '收到栗子袋寄来的一张小图。图上有只纸袋，耳朵很长，旁边一只蓝边小碟。昨天夜校又开学，他在晒纸街拐弯处叫住了我们八年前那位读者。「老样子，我要两份垫脚。」对方说。这次两个人谁也没跑。',
  {board:'街坊来信',tags:'礼堂 垫脚 晒纸街 书角词典 新同学 方言 词义',
   links:[['lexAsk','八年前他一手托一本'],['lexDesk','试配那张小图'],['busRoll-4','同一条街刚有人聊起页脚那只蝌蚪']]});
 news(Z,'2022-09-18 09:05','我先问他坐哪儿。他说后排，我又问他要蘸糖还是穿鞋。他笑得站不稳，我得帮他扶着自行车。');
 news(Y,'2022-09-18 09:27','我要请新同学吃。他两只手又都满了。一边提早饭，另一边提我修车用的小板凳。');
 news(X,'2022-09-18 09:55','早饭已经不早啦。最后几块刚卖完，他正好赶上我爹自己留的那盘。');
 news(B,'2022-09-18 12:17','我前天刚念叨过蝌蚪。把那页角挪到车窗上也能看吧？');
 news('骑楼燕','2022-09-18 12:38','我家那道帘子还差半幅水纹。你把画法教我，我拿刷子在底下试一试。');
 news(Z,'2022-09-18 14:02','纸袋给我留着，新同学以后还有用。别跟上回似的，一顿全给我拆成书皮。');
 news(Pp,'2022-09-18 16:48','我倒是想给字典穿件正经衣裳。以前鞋底印的那个花纹还在上头。');
 news('半张谱','2022-09-18 18:12','鞋印在第三排的地板上也有。我可没答应你那年真丢过一本字典。');

 Q.people[X]={id:'lexSteam',ico:'mail',sig:'早起那一小口，先给赶车的人。',online:'收了头笼，等下一锅开',hobby:'拿米糕的边角喂麻雀，把外婆的说法抄在纸角',friends:[Y,Z,B,D],avatars:['2014 半笼碎米花','2017 绿豆芽小耳环','2021 冒汽的三角米糕']};
 const steam=post('lexSteam','home','我把蒸笼那块布剪小了',X,'2014-08-31 11:45',
  '头天在家学着裁书皮，看哪块布都像能往书上包。蒸笼布晒干了少半圈，豆子往下钻。外婆洗完锅，拿出一小碗说，先吃这些跑得快的。',
  {skin:'lemon',tags:'碎米花 外婆 垫脚 三角米糕 早摊',links:[['lexFood','后来外婆上晚报了']]});
 steam(Z,'2014-09-02 17:33','肚子饿的时候看你这段，怎么看都觉得跑得快的应该是我。');
 steam(X,'2014-09-03 11:56','你昨天确实跑得很快，都没来得及追上你说一声别往楼上去。');
 steam(X,'2017-08-30 12:04','拿两颗绿豆，浸到初起小尖，挂在米糕上头留个记号。爹说要给我穿成耳环。');
 steam(Y,'2017-08-30 18:15','你一整天走哪里，麻雀就跟到哪里。老师要来扣你早退的分，一看树上的鸟还在，就走了。');
 steam(X,'2018-08-30 12:07','今天的封面让同学用掉了。我只好拿昨天的旧报纸裁了一张，又闻出一股甜味。');
 steam(Pp,'2021-08-25 19:42','求留一块没撒糖的。我回去得等两班车，糖化完了，怕黏住车票。');
 steam(X,'2021-08-26 08:09','给你用叶子单包了一块。外婆教的，拆开以后露出两道绿印子。');
 steam(X,'2022-09-17 12:01','爹又把留给自己的半盘分给小同学了。我陪他吃了两碗热豆浆，吃完拐弯回家，约好路上谁也不喊饿。');

 Q.people[Y]={id:'lexInk',ico:'pc',sig:'一回装不下，再翻一面。',online:'末班车来前，在站台借灯',hobby:'抄夜校同学的口头话，给旧软件换大按键',friends:[X,Z,H,'三号机'],avatars:['2014 瓶口结了一圈蓝','2018 卷尾巴的小水豆','2021 两片对折的大键盘']};
 const blue=post('lexInk','home','把蓝墨水兑开，能多写两页吗',Y,'2014-09-04 20:15',
  '生词纸要写两面。我这瓶一倒，瓶口干成一圈蓝。往里头添了一滴水，抄完第一张，底下那张也收到了大半个字。',
  {skin:'pixel',tags:'墨水蓝 词典 词库 生词纸 软件',links:[['lexBag','几位同学交来的纸']]});
 blue(H,'2014-09-05 13:02','拿吸水纸隔在下面。我这儿还剩一截，隔久了别当成谁的作业一并给收走。');
 blue(Y,'2014-09-05 19:39','水印从字底下出来，倒像裹了层影。我用铅笔给它描了根尾巴。');
 blue(Y,'2017-08-28 21:55','最早那台按一下出来一排板凳，我还以为是自己哪儿写错了。拆开一看，键底下有半截瓜子壳。');
 blue('三号机','2017-08-29 12:08','别扔，它顶着半边弹簧。把瓜子壳挑掉，小心按下去再起不来。');
 blue(Y,'2018-03-16 20:03','蝌蚪画好了。水仙养在碗里，尾巴画进词典里。今天洗碗的时候想起该把小石头也画进去。');
 blue(B,'2021-08-30 12:52','看着一群孩子用大拇指在屏幕下头搓，挺好。擦屏幕的布还是我那块。');
 blue(Y,'2021-08-30 18:09','今天没擦。斜着看还有好几小段波纹。');
 blue(Y,'2022-09-17 19:02','叫他捎两份，他果然问我怎么个吃法。原先借来的那两本成语词典，我自己又去买了一套。');

 Q.people[Z]={id:'lexString',ico:'folder',sig:'留一条绳，攥在手里刚刚好。',online:'早饭买回来，折好袋子以后',hobby:'攒花纸给课本做封面，修纸袋上断掉的提绳',friends:[X,Y,Pp,'骑楼燕'],avatars:['2014 纸袋里的刺栗','2017 一对绳把耳朵','2022 缎带上打个小结']};
 const bagHouse=post('lexString','home','第一天在晒纸街认路，手里一直捏着一个空袋',Z,'2014-09-01 10:08',
  '我爸说回家时认窗外那个晾着的纸袋。过两个路口，家家都在晒。我一紧张，把手里那只挤扁了，里头原先打算留给弟弟的栗子倒出来一颗。',
  {skin:'lotus',tags:'栗子袋 耳朵 纸袋 提绳 新搬家',links:[['lexAsk','隔天从礼堂跑下来']]});
 bagHouse(X,'2014-09-01 12:30','你家那只两只耳朵不一样长。风一吹就歪，今早把我家的笼布别住了。');
 bagHouse(Z,'2014-09-01 13:11','差点把那块白的认成我家新做的门帘，幸亏上头还有几个绿点。');
 bagHouse(Z,'2017-08-31 09:36','画图找人做样子，爹把背心套上又套了件外套，转过身问我有几道褶子。');
 bagHouse(Y,'2018-03-20 19:27','纸收到了没？背后那圈水顺着折缝洇下来，外套袖口前头多了个跟月亮似的扣子。');
 bagHouse(Z,'2018-03-21 08:17','收到了。我搬来时不敢认的那道窗户，现在隔半条街也认得出来。');
 bagHouse(Z,'2021-08-27 10:37','三年画一张桌子，有人来问我学的什么。修车。桌腿画得粗实些，底下还可以支个轮子。');
 bagHouse(Pp,'2021-08-28 16:07','下回给礼堂的凳子也支一对。到时候借我一只，台上能往前滑一段。');
 bagHouse(Z,'2022-09-17 11:55','板凳压自行车后座。小袋子拎手上。今天两样都给你们送对地方了。');

 Q.doorbell.lexSteam=['早！给你留两个角，想蘸白糖，还是吃原味的？','原味的。我还得坐两班车。','跟来讨米糕的那位说得一样。叶子往里折，拆时小心指尖。','lexVoices-1','腾出哪只手拿'];
 Q.doorbell.lexInk=['借你一只手按住本子。底下有一页纸，蓝字从正面洇到了背面。','这纸还能用吗？','能。正面抄生词，背面留给明天那笔早饭钱。','lexFlat-7','哪一面不能借给别人看'];
 Q.doorbell.lexString=['晾着那个袋子不认人，来一个拉住一个。你看你袖子上挂着什么？','一只耳朵，提绳打结了。','解开我给你补好。上回我问穿四十对得多少人，有人真替我算了。','lexBag-7','一只手就够了'];
 Q.covers.lexPaint=()=>Q.coverCanvas('data-lex-art',320,124);

 const ink='#322b4d',brown='#92503b',tan='#d07b42',yellow='#ffc760',cream='#ffedbf',white='#ffffef';
 const berry='#b03c5a',coral='#e96458',pink='#ffac99',green='#347466',lime='#a9cc56',mint='#83d5b5',lake='#496799',sky='#92ceed',iris='#8267a4';
 const words=[
  {key:'衣裳',to:'给课本穿',hint:'量量封面，花纸能折住四角。',cards:[
   ['coat','旧外套','袖口卷一圈，栗子袋的爸爸借来做样子。'],['paper','花书皮','夜校刚发课本，先给它裁件衣裳。']]},
  {key:'耳朵',to:'让纸袋好拎',hint:'师傅要穿的是两根绳，一对能拎稳。',cards:[
   ['handles','提绳','纸袋铺请小徒弟给新糊的袋子穿耳朵。'],['ears','猫耳尖','一只听窗外的鸟，一只听厨房的碗。']]},
  {key:'尾巴',to:'在书里留个记号',hint:'合起书能露出一截，红带一头打结。',cards:[
   ['ribbon','红书签','小朋友问，谁把我借的书尾巴抽走了？'],['tail','毛尾巴','地板上扫来扫去，猫在等鱼吃。']]},
  {key:'垫脚',to:'要一份热的',hint:'在碎米花的早摊喊这句，掀蒸笼，别搬家具。',cards:[
   ['stool','小板凳','对面纸铺上柜顶，先找个垫脚。'],['rice','三角米糕','晒纸街外婆说，吃这口垫垫肚子，好赶早路。']]}
 ];
 const solution=[1,0,0,1];
 const sprites=new Map();
 function iconArt(name){
  if(sprites.has(name))return sprites.get(name);
  const g=art(null,48,48),{dot,line,box,poly,pt}=g;
  if(name==='coat'){
   poly(ink,[3,11,17,5,31,5,45,11,43,37,36,37,36,44,12,44,12,37,5,37]);
   poly(coral,[5,13,15,8,33,8,43,13,41,34,36,34,36,18,34,18,34,41,14,41,14,18,12,18,12,34,7,34]);
   poly(cream,[14,8,19,5,24,12,29,5,34,8,27,18,24,13,21,18]);
   box(6,31,6,4,yellow);box(36,31,6,4,yellow);box(23,15,2,25,berry);
   for(let j=18;j<39;j+=7)box(26,j,2,2,white)
  }else if(name==='paper'){
   box(5,7,35,36,ink);box(7,9,31,32,yellow);box(10,5,33,36,ink);box(12,7,29,32,mint);
   for(let i=15;i<39;i+=8)for(let j=11;j<38;j+=8){g.star(i,j,green);pt(i,j,white)}
   poly(ink,[10,3,25,3,10,18]);poly(cream,[12,5,20,5,12,13]);
   poly(ink,[42,41,27,41,42,26]);poly(white,[40,39,32,39,40,31])
  }else if(name==='handles'){
   for(const x of [4,16]){
    for(const [k,col] of [[0,ink],[1,x===4?coral:yellow]]){
     line(x+k,35+k,x+6+k,10+k,col,6-2*k);line(x+6+k,10+k,x+18+k,8+k,col,6-2*k);
     line(x+18+k,8+k,x+23+k,34+k,col,6-2*k)
    }
    dot(x+2,37,4,3,brown);dot(x+25,35,4,3,brown)
   }
  }else if(name==='ears'){
   poly(ink,[3,37,5,6,21,20,26,20,43,6,45,37]);poly(tan,[5,34,7,11,19,23,28,23,41,11,43,34]);
   poly(pink,[10,17,16,25,10,29]);poly(pink,[38,17,32,25,38,29]);
   box(11,30,26,7,yellow);line(13,34,19,33,ink,2);line(28,33,34,34,ink,2)
  }else if(name==='ribbon'){
   poly(ink,[10,6,27,4,31,39,22,35,16,43]);poly(coral,[13,8,25,7,29,35,21,32,17,38]);
   g.star(21,23,cream,3);dot(20,11,3,3,ink);
   line(21,10,33,6,yellow,2);line(33,6,37,13,yellow,2);dot(37,15,4,3,brown);line(37,17,37,27,yellow,2)
  }else if(name==='tail'){
   for(const [r,col] of [[7,ink],[5,tan]]){
    for(let i=0;i<35;i++){
     const a=i*.104;dot(Math.round(24+11*Math.sin(a)),Math.round(38-i*.91),r,r,col)
    }
   }
   line(28,24,39,20,yellow,3);line(26,33,34,33,yellow,3);dot(19,7,5,5,cream)
  }else if(name==='stool'){
   for(const x of [6,32]){
    line(x+1,18,x,38,ink,8);line(x+3,18,x+2,36,tan,4)
   }
   box(10,28,28,5,ink);box(12,29,23,2,brown);box(3,10,42,11,ink);box(5,12,38,6,tan);box(6,12,36,2,yellow);
   for(const x of [8,36])pt(x,16,ink)
  }else if(name==='rice'){
   dot(24,36,22,8,ink);dot(24,35,21,7,sky);dot(24,35,18,5,white);
   poly(ink,[5,31,20,14,41,25,41,34,21,39,5,36]);
   poly(tan,[8,31,20,16,39,25,39,32,21,37,8,34]);poly(cream,[7,30,20,16,38,25,21,33]);
   for(const [x,y] of [[16,27],[24,25],[19,22],[26,29]])dot(x,y,2,2,green);
   for(const x of [16,23,30])for(let i=0;i<11;i++)box(Math.round(x+Math.sin(i*.5)),3+i,2,2,white)
  }
  sprites.set(name,g.c);return g.c
 }
 const stamp=(g,k,x,y,size)=>g.ctx.drawImage(iconArt(k),x,y,size,size);
 function drawPair(c){
  const g=art(c,320,124),{box,pt}=g;
  g.grad(0,124,brown,tan);
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){
   const x=7+78*i,y=5+59*j;
   box(x+2,y+2,70,53,ink);box(x,y,70,53,j?cream:'#cce3dd');
   box(x+8,y,1,53,pink);
   for(let n=4;n<52;n+=9)box(x+2,y+n,3,3,tan);
   stamp(g,words[i].cards[j?solution[i]:1-solution[i]][0],x+14,y+2,48);pt(x+53,y+4,white)
  }
 }
 function scene(c,choices){
  const g=art(c,252,130),{box,line,dot,pt}=g;
  g.grad(0,86,'#9cccd1','#e4ebbe');box(0,81,252,49,brown);
  for(let y=83;y<130;y+=9){box(0,y,252,8,'#cb844d');box(0,y,252,2,'#ebad67')}
  box(0,0,95,59,ink);box(0,0,93,56,white);box(0,0,90,52,sky);
  dot(66,21,10,10,cream);
  for(const x of [9,28,52,80]){
   dot(x,43,11,11,green);dot(x-3,37,9,8,lime);box(x-3,42,4,10,brown)
  }
  box(32,0,4,53,white);box(0,16,91,4,white);
  box(123,9,100,44,ink);box(125,11,96,40,green);box(128,48,90,2,cream);
  for(let i=0;i<3;i++)for(let j=0;j<7-i;j++)box(132+10*j,16+i*10,7,j%2?5:3,mint);
  g.star(208,31,yellow,5);box(198,47,12,2,white);
  for(const x of [38,117,205])dot(x,106,36,6,brown);
  if(choices[1]!==-1)stamp(g,choices[1]?'ears':'handles',14,22,58);
  box(10,55,68,50,ink);box(12,57,64,46,tan);box(13,60,54,42,yellow);box(13,60,54,3,cream);
  box(19,75,42,19,cream);box(22,79,17,12,coral);box(25,83,5,5,white);
  for(let j=0;j<3;j++)box(42,81+j*4,15-j*2,2,brown);
  if(choices[2]===1)stamp(g,'tail',130,53,68);
  box(84,62,70,43,ink);box(86,64,66,39,white);box(88,98,62,2,brown);
  box(84,50,70,46,ink);box(86,52,66,42,choices[0]===1?mint:'#66698f');
  if(choices[0]===1)for(let x=90;x<152;x+=8)for(let y=56;y<91;y+=8){g.star(x,y,green);pt(x,y,cream)}
  box(88,52,3,42,ink);box(103,60,33,14,cream);box(108,65,23,3,ink);
  if(choices[0]===0)stamp(g,'coat',92,37,65);
  if(choices[2]===0)stamp(g,'ribbon',95,83,47);
  if(choices[3]!==-1)stamp(g,choices[3]?'rice':'stool',177,44,70);
  else{dot(211,96,31,11,ink);dot(211,95,30,10,sky);dot(211,95,25,7,white)}
  for(const [i,x,y] of [[0,93,47],[1,37,38],[2,145,107],[3,212,87]])if(choices[i]===-1){
   dot(x,y,7,7,ink);dot(x,y,6,6,cream);box(x-4,y-1,9,3,berry);box(x-1,y-4,3,9,berry)
  }
 }
 const maxPage=20;
 function leafArt(c,i){
  const g=art(c,256,78),{box,line,dot,pt}=g;
  box(0,0,256,78,brown);box(2,3,250,73,ink);
  for(let j=0;j<5;j++){box(4+j,6-j,244,67,j%2?tan:cream)}
  box(13,5,233,63,'#fff9e2');
  for(let j=13;j<65;j+=10)box(13,j,230,1,'#cdded0');
  box(27,5,1,63,pink);for(let j=0;j<6;j++)dot(19,10+10*j,2,2,tan);
  for(let j=0;j<5;j++)box(220+5*j,57-j*3,5,12+3*j,cream);
  for(const [x,y,r] of [[62,56,7],[102,46,10],[148,59,7],[194,58,4]]){
   dot(x,y,r,4,green);dot(x-1,y-2,r-1,3,mint);pt(x-1,y-4,white)
  }
  const x=i<18?39+Math.round(i*12.35):224,y=31+Math.round(10*Math.sin(Math.min(i,17)*.54));
  if(i===0){
   dot(x,y,7,6,ink);pt(x-2,y-3,sky)
  }else if(i<18){
   for(let j=0;j<Math.min(19,i*6);j++)box(x-j-4,y+Math.round((2+j/3)*Math.sin(i*1.16+j*.26)),j<11?4:2,j<11?3:2,ink);
   dot(x,y,7,6,ink);dot(x+3,y-2,2,2,white);pt(x+4,y-2,ink);pt(x-2,y-3,sky)
  }else{
   const w=5+(i-18)*5;
   dot(x+5,y,w,5,blue);dot(x+5,y,w-2,4,'#fff9e2');line(x-3,y-6,x-7,y-10,blue,2);line(x+6,y-7,x+9,y-12,blue,2)
  }
 }

 Q.portrait('半笼碎米花',g=>{
  g.box(4,15,24,11,ink);g.box(6,17,20,8,tan);g.dot(16,14,13,6,ink);g.dot(16,14,11,4,brown);
  for(let i=0;i<8;i++){const x=7+(i*5)%18,y=14-i%3*2;g.dot(x,y,2,2,cream);g.pt(x,y,white)}
  g.box(6,21,20,1,cream)
 });
 Q.portrait('绿豆芽小耳环',g=>{
  for(const x of [10,22]){
   g.dot(x,9,6,6,ink);g.dot(x,9,4,4,yellow);g.dot(x,9,3,3,sky);g.line(x,13,x,23,brown,2);
   g.dot(x,22,5,4,green);g.dot(x-1,21,3,2,lime);g.line(x,20,x+3,15,cream,2)
  }
 });
 Q.portrait('冒汽的三角米糕',g=>stamp(g,'rice',0,0,32));
 Q.portrait('瓶口结了一圈蓝',g=>{
  g.box(5,12,22,16,ink);g.box(7,14,18,12,lake);g.box(8,7,16,8,ink);g.dot(16,7,9,4,ink);g.dot(16,7,7,2,sky);
  g.box(10,9,2,10,sky);g.box(10,18,12,6,cream);g.line(13,21,19,21,lake)
 });
 Q.portrait('卷尾巴的小水豆',g=>{
  g.dot(20,12,8,7,ink);g.dot(23,10,2,2,white);g.pt(24,10,ink);
  g.line(14,14,5,19,ink,3);g.line(5,19,7,25,ink,3);g.line(7,25,15,24,ink,2);g.line(15,24,12,21,ink);
  g.star(27,22,sky);g.dot(7,8,2,2,white)
 });
 Q.portrait('两片对折的大键盘',g=>{
  g.box(4,3,24,13,ink);g.box(6,5,20,9,mint);g.box(8,7,11,2,green);g.box(8,11,16,1,green);
  g.box(2,15,28,13,ink);
  for(let i=0;i<5;i++)for(let j=0;j<2;j++)g.box(4+i*5,17+j*5,4,4,i===4?coral:cream)
 });
 Q.portrait('纸袋里的刺栗',g=>{
  for(const x of [11,20]){g.dot(x,12,7,6,green);g.dot(x,12,5,4,brown);g.pt(x-2,11,cream)}
  g.box(5,14,22,13,ink);g.box(7,16,18,9,yellow);g.box(8,17,14,2,tan);g.star(18,21,white)
 });
 Q.portrait('一对绳把耳朵',g=>stamp(g,'handles',0,1,32));
 Q.portrait('缎带上打个小结',g=>{
  g.box(4,6,22,20,ink);g.box(6,8,18,16,mint);g.box(7,21,16,2,cream);g.box(16,5,4,21,coral);
  g.dot(18,24,3,3,berry);g.line(17,25,13,29,coral,2);g.line(19,25,22,28,coral,2)
 });

 const take=s=>Array.from({length:4},(_,i)=>[0,1].includes(s?.[i])?s[i]:-1);
 const current=i=>Number.isInteger(i)&&i>=0&&i<4;
 const page=i=>Math.max(0,Math.min(maxPage,Number(i)||0))|0;
 function read(){
  const s=(!S.guest&&S.tasks.lex)||{};
  return {choices:take(s.choices),word:current(s.word)?s.word:0,done:s.done===true,
   page:page(s.page),history:Array.isArray(s.history)?s.history.slice(-14).map(take):[]}
 }
 const write=s=>{if(!S.guest){S.tasks.lex=s;persist()}};
 const selected=s=>words[s.word];
 const matches=s=>solution.every((v,i)=>v===s.choices[i]);
 const summary=s=>words.map((w,i)=>w.cards[s.choices[i]]?.[1]||'空位').join('、');
 const meanings=(s,i)=>words[i].cards[s.choices[i]];
 const wrong=s=>s.choices.findIndex((v,i)=>v!==solution[i]);
 const button=(key,label,v='',args='')=>b('lex'+key,label,v,'lex-key',args);
 const canvas=(kind,label,w=252,h=130)=>'<canvas width="'+w+'" height="'+h+'" data-lex="'+kind+'" role="img" aria-label="'+esc(label)+'"></canvas>';

 function leaf(){
  return `<div class="lex-book">
   <b>三块五借出的书角 · 左右拖着翻</b>
   ${canvas('leaf','翻页画，黑蝌蚪从鹅卵石上面游过去',256,78)}
   <div class="lex-rail">${button('Step','上一页',-1)}
    <input type="range" min="0" max="${maxPage}" step="1" aria-label="拨动页角" data-lex-range>
    ${button('Step','下一页',1)}</div>
   <div class="lex-rail"><output></output>${button('Play','快翻')}${button('Start','回到书脊')}</div>
  </div>`
 }
 function award(){
  return `<section class="lex-gift">
   <b>寄语图已夹好 · 晒纸街的早摊</b>
   <p>外婆的“垫脚”是出门前吃的一小口。今天留的这一份是三角米糕。到了纸铺，垫脚还是那张小凳。</p>
   <div class="lex-rail">${a('choPaper-1','给礼堂后排捎一份')}${a('busRoll-4','把页角给三块五看')}</div>
   ${leaf()}
  </section>`
 }
 function deskView(s){
  return `<div class="lex-desk">
   <div class="lex-head"><strong>书角电子词典</strong><span>1.6　同学词库</span></div>
   <div class="lex-order"><b>开学口信</b>　书要穿衣裳，纸袋长耳朵。尾巴夹书里，垫脚趁热吃。</div>
   <div class="lex-tabs" role="group" aria-label="四个词头">
    ${words.map((w,i)=>`<button type="button" class="lex-key" data-act="lexWord" data-val="${i}"><b>${w.key}</b><small>待选</small></button>`).join('')}
   </div>
   <div class="lex-top">
    <div class="lex-stage" role="group" tabindex="0" aria-label="桌面，数字一到四选词，A 或 B 放上对应的小图，回车送出">
     ${canvas('table','课桌上的书包、课本和盘子')}
     <output class="lex-count"></output>
    </div>
    <div class="lex-panel">
     <div class="lex-prompt"></div>
     <div class="lex-pair">
      ${[0,1].map(i=>`<button type="button" class="lex-key" data-act="lexPick" data-val="${i}">${canvas('choice','',48,48)}<span></span></button>`).join('')}
     </div>
     <div class="lex-example"></div>
    </div>
   </div>
   <div class="lex-actions lex-rail">${button('Send','送给新同学')}${button('Undo','撤一步')}${button('Reset','清桌')}${button('Hint','听同学说')}
    ${button('Restore','看配好的图')}</div>
   <div class="lex-info" role="status"></div>
   <small>点词头或桌上的东西，挑一张图。键盘按 1–4 选词，A、B 换图。在桌面按回车送出。只在本机试装。</small>
   <div class="lex-bottom"${s.done?'':' hidden'}>${award()}</div>
  </div>`
 }
 function block(r){
  const id=r.id;
  if(id==='lexPaint')return `<figure class="lex-photo"><canvas width="320" height="124" data-lex-art role="img" aria-label="四个词各画两幅图，合成两排八张生词纸"></canvas><figcaption>两排图，各自有用。竖着一对是一张生词纸的正反面。</figcaption></figure>`;
  if(id==='lexClass'||id==='lexDesk'&&S.guest)return `<figure class="lex-photo">${canvas('old','试用版送来的外套、猫耳、毛尾巴和板凳')}<figcaption>0.7 的试装桌　${S.guest?'访客只看旧版样张。回校对席可以试装。':a('lexDesk','打开双图词典')}</figcaption></figure>`;
  if(!['lexFlip','lexDesk','choPaper-1','busRoll-4'].includes(id))return '';
  const s=read();
  if(id==='lexDesk')return deskView(s);
  if(id==='lexFlip')return `<figure class="lex-photo">${canvas('still','手绘页脚，黑豆大的小蝌蚪从石头上头经过',256,78)}<figcaption>墨水蓝的第八张　${a('lexDesk','给新同学配图，翻完小蝌蚪那几页')}</figcaption></figure>`;
  if(!s.done||S.guest)return '';
  if(id==='busRoll-4')return `<aside class="lex-back">
    <b>三块五　这回把同学画的页脚借来了。</b><p>我那本薄纸的已经翻得透亮。你这本使劲往回一拨，跑出去的小东西还能回来。</p>
    ${leaf()}${a('lexDesk','回到电子词典')}　${a('choPaper-1','后排还在等早点')}
   </aside>`;
  return `<aside class="lex-back">
   <b>纸飞机　收到了，趁热给半张谱也掰了半块。</b><p>今天早摊要我拿垫脚，我就拿米糕。那年台上沉了一下，究竟是书还是鞋？还得问当时站在旁边的人。</p>
   ${canvas('gift','配好的寄语图，花书皮、纸袋绳把、红书签和热米糕')}
   ${a('lexDesk','回到电子词典')}　${a('busRoll-4','去翻书角的小蝌蚪')}</aside>`
 }
 let runner=null,deskRoot=null;
 const keyEl=(root,k)=>root.querySelector('[data-act="lex'+k+'"]');
 function leafDraw(root,s){
  const c=root.querySelector('canvas[data-lex=leaf]'),range=root.querySelector('[data-lex-range]');
  leafArt(c,s.page);range.value=s.page;
  const label='第 '+(s.page+1)+' / '+(maxPage+1)+' 页';
  range.setAttribute('aria-valuetext',label);
  root.querySelector('output').textContent=label+(s.page>=18?' · 只剩水圈了':'');
  keyEl(root,'Play').textContent=runner?'停一下':reduce||S.quiet?'翻三页':'快翻'
 }
 function stop(){
  if(runner!==null)clearInterval(runner);
  runner=null
 }
 const can=()=>!S.hidden&&!S.guest&&!dlg.open;
 function turn(root,pageNo){
  if(!can())return;
  const s=read();
  if(!s.done)return;
  stop();s.page=page(pageNo);write(s);leafDraw(root,s)
 }
 function play(root){
  const s=read();
  if(!s.done||!can())return;
  if(runner!==null){stop();write(s);leafDraw(root,s);return}
  if(S.quiet||reduce){turn(root,s.page===maxPage?0:s.page+3);return}
  if(s.page===maxPage){s.page=0;write(s)}
  runner=setInterval(()=>{
   if(!root.isConnected||!can()||document.hidden||S.quiet){stop();if(root.isConnected)leafDraw(root,s);return}
   s.page++;
   if(s.page>=maxPage)stop();
   // 播放时只更新这一页，不盖掉玩家同时改过的书包。
   if(S.tasks.lex?.done)S.tasks.lex.page=s.page;
   leafDraw(root,s);
   if(!runner)persist()
  },115);
  leafDraw(root,s)
 }
 function display(root,s,message=''){
  const word=selected(s);
  const left=s.choices.filter(v=>v===-1).length;
  const table=root.querySelector('canvas[data-lex=table]');
  scene(table,s.choices);table.setAttribute('aria-label','小桌上有'+summary(s));
  for(const b of root.querySelectorAll('[data-act=lexWord]')){
   const i=Number(b.dataset.val),choice=meanings(s,i);
   b.setAttribute('aria-pressed',String(s.word===i));
   b.querySelector('small').textContent=choice?choice[1]:'待选'
  }
  root.querySelector('.lex-count').textContent=left?'已装 '+(4-left)+' / 4　·　点图放上小桌':'四样放好了。还可以点词头换。';
  root.querySelector('.lex-prompt').textContent=word.key+'　·　'+word.to;
  for(const b of root.querySelectorAll('[data-act=lexPick]')){
   const i=Number(b.dataset.val),[k,label]=word.cards[i],c=b.querySelector('canvas');
   art(c,48,48).ctx.drawImage(iconArt(k),0,0);c.setAttribute('aria-hidden','true');
   b.querySelector('span').textContent=(i?'B ':'A ')+label;
   b.setAttribute('aria-pressed',String(s.choices[s.word]===i))
  }
  root.querySelector('.lex-example').textContent=meanings(s,s.word)?.[2]||'看口信，给这个词挑一幅图。';
  root.querySelector('.lex-info').textContent=message||(s.done?'配好的寄语图和翻页画留在下面。':'四样都装好，送出去就能试翻小蝌蚪。');
  keyEl(root,'Undo').disabled=!s.history.length;
  keyEl(root,'Restore').hidden=!s.done;
  root.querySelector('.lex-bottom').hidden=!s.done
 }

 function operate(root,key,i,keyboard=false){
  if(!root||!can())return;
  const s=read(),last=s.choices.slice(),already=s.done;
  let text='',reveal=false;
  switch(key){
   case 'Word':if(!current(i))return;s.word=i;break;
   case 'Pick':{
    if(i!==0&&i!==1)return;
    const w=s.word,card=selected(s).cards[i];
    s.choices[w]=i;
    const missing=s.choices.findIndex(v=>v<0);
    if(missing>=0)s.word=missing;
    text='放上了'+card[1]+'。'+(missing<0?'可以送了。':card[2]);break
   }
   case 'Undo':{
    if(!s.history.length)return;
    s.choices=s.history.pop();
    s.word=Math.max(0,s.choices.findIndex((v,j)=>v!==last[j]));text='撤回刚才那一步。';break
   }
   case 'Reset':s.choices=take(null);s.word=0;text='换一张空桌，旧稿可以撤回来。';break;
   case 'Restore':if(!s.done)return;s.choices=solution.slice();s.word=3;text='换回送给新同学的那一套。';break;
   case 'Hint':text=selected(s).hint;break;
   case 'Send':{
    const missing=s.choices.findIndex(v=>v===-1);
    if(missing!==-1){s.word=missing;text='还缺「'+selected(s).key+'」。'+selected(s).to+'。'}
    else if(!matches(s)){
     s.word=wrong(s);
     text='这张留给别处用。'+selected(s).hint
    }else{
     s.done=true;reveal=true;
     text='纸飞机把早饭捧走了。书角留给你翻。'
    }
    break
   }
   default:return
  }
  if(key!=='Undo'&&last.some((v,j)=>v!==s.choices[j])){
   s.history.push(last);if(s.history.length>14)s.history.shift()
  }
  write(s);display(root,s,text);
  if(reveal){
   const gift=root.querySelector('.lex-gift');
   if(!already)leafDraw(gift.querySelector('.lex-book'),s);
   const range=gift.querySelector('[data-lex-range]');
   range.focus({preventScroll:true});gift.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
  }else if(key==='Send'||key==='Word'){
   const next=root.querySelector('.lex-panel');
   if(!keyboard)next.querySelector('button').focus({preventScroll:true});
   next.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
  }else if(key==='Undo'&&!s.history.length){
   root.querySelector('.lex-stage').focus({preventScroll:true})
  }
 }
 function keyboard(e){
  if(!can()||e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.target.closest('input,.lex-gift'))return;
  const k=e.key.toLowerCase();
  if(/^[1-4ab]$/.test(k)){
   e.preventDefault();if(e.repeat)return;
   if(k==='a'||k==='b')operate(deskRoot,'Pick',k==='a'?0:1,true);
   else operate(deskRoot,'Word',Number(k)-1,true);
   return
  }
  if(e.target.matches('.lex-stage')&&['enter',' ','arrowleft','arrowright'].includes(k)){
   e.preventDefault();
   if(k==='enter'||k===' ')operate(deskRoot,'Send',0,true);
   else operate(deskRoot,'Word',(read().word+(k==='arrowleft'?3:1))%4,true)
  }
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('canvas[data-lex-art]'))drawPair(c);
  if(!el.querySelector('canvas[data-lex]'))return;
  for(const c of el.querySelectorAll('[data-lex=old]'))scene(c,[0,1,1,0]);
  for(const c of el.querySelectorAll('[data-lex=gift]'))scene(c,solution);
  for(const c of el.querySelectorAll('[data-lex=still]'))leafArt(c,7);
  const s=read();
  const desk=el.querySelector('.lex-desk');
  if(desk){
   deskRoot=desk;display(desk,s);desk.onkeydown=keyboard;
   const table=desk.querySelector('canvas[data-lex=table]');
   table.title='点纸袋、课本、书尾或盘子换图';
   table.onclick=e=>{
    const r=table.getBoundingClientRect(),x=252*(e.clientX-r.left)/r.width,y=130*(e.clientY-r.top)/r.height;
    const spot=x<81?1:x>=171?3:y>=94||x>=146&&y>=67?2:0;
    operate(desk,'Word',spot)
   }
  }
  for(const root of el.querySelectorAll('.lex-book')){
   leafDraw(root,s);
   const input=root.querySelector('[data-lex-range]');
   input.oninput=()=>turn(root,+input.value);
   const c=root.querySelector('canvas[data-lex=leaf]');
   const scrub=e=>{
    const r=c.getBoundingClientRect();
    const n=page(Math.round(maxPage*(e.clientX-r.left)/r.width));
    if(runner!==null||n!==Number(input.value))turn(root,n)
   };
   Q.dragSurface(c);
   c.onpointerdown=e=>{
    if(!can()||!e.isPrimary||e.button!==0)return;
    c.setPointerCapture(e.pointerId);
    input.focus({preventScroll:true});scrub(e)
   };
   c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId))scrub(e)}
  }
 }
 function action(key,val,button){
  if(!key.startsWith('lex'))return false;
  if(!can())return true;
  const name=key.slice(3),book=button.closest('.lex-book');
  if(book){
   if(name==='Step')turn(book,(read().page+Number(val)+maxPage+1)%(maxPage+1));
   else if(name==='Start')turn(book,0);
   else if(name==='Play')play(book)
  }else if(deskRoot&&deskRoot.contains(button))operate(deskRoot,name,Number(val));
  return true
 }
 function leave(){stop();deskRoot=null}
 Q.modules.push({block,hydrate,action,leave});
})();
