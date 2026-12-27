// 同一串拼音，三张桌子的常用词。只在旧网页里试排，不接管系统输入法。
(() => {
 'use strict';
 const A='反面蓝',B='双引号',C='弯匙把',T='三号机',D='电波糖',G='图书角',L='照相丁',H='半行字',F='方角糖',Y='海螺耳';
 function post(id,site,title,author,at,text,opts){
  Q.page(id,site,title,author,at,text,opts);
  return (name,time,body,links=[])=>Q.reply(id,name,time,body,{links})
 }
 (Q.more['votSmall-7']??=[]).push(['imeKeys','翻过回车以后，空格上多出两粒小逗号']);
 (Q.more['finPin-6']??=[]).push(['imeBird','海燕汽水怎么全是运动会照片']);
 Q.echoPlace(D,t=>!!t.ime?.done,'votSmall-7','键盘旁多了一条自己造的站签');
 Q.echoPlace(T,t=>!!t.ime?.done,'finPin-6','三号机认出两个汽水名，另留一枚缩写');

 const strip=post('imeStrip','pic','操场边上请把手抬高，再高一点',A,'2007-05-19 18:52',
  '头一回跟师傅出门拍一卷，壮胆，冲出来先晾两头。开场几个小孩托着纸剪的海燕跑，手举得太低，鸟在腰上飞。收摊了又请卖汽水的抬高胳膊。师傅说要我拍人，我只拍到那截袖子和一瓶橘子汽水。',
  {board:'西堤散场',tags:'西堤运动会 相册 纸燕 袖口 橘子汽水 夹片冲洗',
   links:[['penMeet','第二天报纸上的运动会'],['imeName','师傅把两头装进一个口袋'],['imeBird','翻出来为什么全是跑步的']]});
 strip(L,'2007-05-19 19:07','还剩几个空格？我要拍那辆冰棍车，别把尾巴全用掉。');
 strip(A,'2007-05-19 19:19','最后那格全是橘子水。您那边拎回来的小包里还有一卷，拿错盒子了。');
 strip(F,'2007-05-19 19:21','纸燕子我们也做过。两边尾巴得分开撇，粘在一起像鱼。');
 strip(C,'2007-05-19 19:47','汽水那张借我印一张吧。瓶底往上一寸有个小勺把，跟着我跑了大半天，到家就没了。');
 strip(A,'2007-05-19 20:11','照出来倒有一小段弯的，白得耀眼。我后天上柜，来拿的时候敲两下桌子，我认人有点慢。');
 strip(C,'2007-05-19 20:32','我也不认识你们那儿。家里刚搬过来，门口挂着一条晾衣绳的？');
 strip(L,'2007-05-19 20:45','先看绳上挂的什么东西。裤子底下有两个小孩在等，那是隔壁。我们这儿纸片底下能等一排大人。');
 strip(A,'2007-05-20 10:08','有人来敲桌子了。过了半天才听出来是在给我换玻璃。');

 const naming=post('imeName','room','洗像铺寄来一册小样，请照袋上四个字找',G,'2007-05-23 14:33',
  '封套是蓝纸翻了个面，正面白底，袋角贴两格小样。一只小鸟，旁边一只冒泡的瓶。署名那面没写人名，写了四个字。想看运动会的走进门不要问名次，问这两样东西。',
  {board:'借看片夹',tags:'海燕汽水 西堤照片 两头取名 相册索引 蓝纸 冲印袋 运动会',
   links:[['imeStrip','这一卷的头尾'],['imeClass','后来登记时多走了一步'],['imeFind','借出去展览以后有人认领']]});
 naming(A,'2007-05-23 15:08','我写的。海燕，汽水。一卷里最前面和最后面的东西，师傅说按两头记最牢。');
 naming(G,'2007-05-23 15:26','记住了。刚问我要东西那两个孩子也记住了，一人拿只空杯子站在外面。');
 naming(C,'2007-05-23 17:12','头回看清楚，里头那把勺是弯的。我妈的第二只。我没敢问第一只丢在哪儿。');
 naming(L,'2007-05-23 18:10','你来取相片的时候，把冲印台那圈皮筋留下好不好。');
 naming(C,'2007-05-23 18:21','我还以为是找给我的！明早搭车带来。');
 naming(A,'2007-05-23 19:20','没事，你先扎着。相纸袋多折一道就不散。改天拿什么换我都认，别往玻璃上敲了，今天还没干透。');
 naming(B,'2007-05-24 11:32','替夜校做目录，四个字是连着打，还是当中空一小格？我两种都抄了一份。');
 naming(A,'2007-05-24 11:53','连着好。那两样都只剩半个边，拆开谁也不认识谁。');

 const firstAir=post('imeBell','radio','那串勺子响到第几下，你才听出它少了一只',C,'2007-05-25 17:04',
  '给卖汽水的姨妈看半天摊。她把几把搅水的旧勺串起来，挂在架子上，有人拿瓶子就响。我忙着找零钱，响完才发现少一只。想问问能不能在节目里带上一句，找一只薄得像纸片、把儿打过弯的。',
  {board:'街头响动',tags:'弯勺子 门铃 串勺 西堤汽水摊 运动会',
   links:[['imeStrip','寻勺启事里夹的照片'],['imeTin','几年后有人拿勺来当话筒试音']]});
 firstAir(D,'2007-05-25 17:28','那天跑出棚子我也碰过一次。你站在人堆里头喊「慢点」是在叫我？');
 firstAir(C,'2007-05-25 17:43','我是叫我姨。她把车倒进来，前头那排空瓶快把我围在里头了。');
 firstAir(A,'2007-05-25 18:24','师傅提醒我，那一段白的也可能是起子。你来过以后我就分不清了。');
 firstAir(C,'2007-05-25 18:39','悬了。姨妈今天重新又数了一遍，跟上周一样多。');
 firstAir(B,'2007-05-25 18:50','那阵铃我录到过。先叮两下，停一会儿，拖着来个长的。你们摊上有一大柄勺？');
 firstAir(C,'2007-05-25 19:06','长的那个是我。听人一喊借过，含着根冰棍答应了。');
 firstAir(D,'2007-05-26 10:21','那就把寻物的纸撤了。还留最后两行，有空来坐，带着你那串有长有短的。');

 const classPost=post('imeClass','room','夜校机房试装栖川字条，常用的往前站',B,'2009-04-14 20:19',
  '旧电脑上试一试本地拼音小条。每排只摆三个，后面的按翻页。认错一整串，用剪刀从中间截开，前后各挑一回。挑好的合拢，下一回就能挤到前头。请来试的各带一句上回怎么也打不出来的话。',
  {board:'本地小软件',tags:'栖川地方输入法 栖川字条 拼音输入法 候选条 选字条 自造词 词频 联想词 拆词 合词 机房',
   links:[['imeName','四个字我抄了两份'],['imeTrial','试用的人要了一只红印章'],['imeKeys','键盘借回来了'],['imeDesk','开窗试用重做的字条']]});
 classPost(H,'2009-04-14 20:33','请问字条跟着谁走？我刚让它把「回车」放前边，换个位子又得教。');
 classPost(B,'2009-04-14 20:40','跟机子。你要是一直往左让座，一圈回来，头一台肯定还认识你。');
 classPost(T,'2009-04-14 20:44','右边靠墙那台我用来存过海盐汽水。现在敲到海，头一个就问我要不要汽水。');
 classPost(A,'2009-04-14 21:05','我坐上去敲过一次。看头两个字不对，拿指头摁住不许它上去，背后一排人等我开门。');
 classPost(B,'2009-04-14 21:12','你拿同一个音找鸟，对吧？看我剪开一刀。别怕，剪了还能合。');
 classPost(A,'2009-04-14 21:16','成了。换到柜台那台给师傅演一遍，师傅觉得我认不得字。');
 classPost(G,'2009-04-15 09:02','能不能给三张桌子分别留个名？我来回转两趟，连自己坐过哪台也忘了。');
 classPost(B,'2009-04-15 10:16','等我想个记号。你们别往机箱上写数字，我一修，两个盖子能给你装反。');

 const trial=post('imeTrial','forum','求借个章，能把候选条上的小剪刀盖出来',B,'2009-04-18 15:41',
  '昨天讲完怎么拆词，今早桌子上多了三把剪子。都是从缝纫组借来的。干脆把图样盖在纸上，底下写明白，照屏幕上长这样的点一下就行。',
  {board:'夜校互助',tags:'候选条 剪刀 拆开选 小章 夜校 词库 电脑选字',
   links:[['imeClass','试装字条的旧电脑'],['imeLost','这把小剪刀后来真有人急着借'],['imeDesk','我先试一回']]});
 trial(C,'2009-04-18 16:02','章没有。我有一袋子扁了的铁皮勺，蘸上颜色印一次像一把小铲，印两次像个耳朵。');
 trial(B,'2009-04-18 16:21','你不是在找一只弯的？怎么攒了一袋。');
 trial(C,'2009-04-18 16:27','去过电台，回来人家都看见我那张寻物的小纸条，隔三差五往我家送勺子。');
 trial(A,'2009-04-18 17:08','给我打个小铲印试试。照相铺要借几个筐摆旧东西，图比字认得快。');
 trial(C,'2009-04-18 17:40','红印泥有两盒。给你带一盒，上层有我拇指印的那盒好看些。');
 trial(H,'2009-04-19 08:15','剪刀我画。缝纫组来要东西，麻烦你告诉她们，最大那把我借去给转椅解套了。');
 trial(B,'2009-04-19 08:54','又缠毛线了？我先把线头提上来打个活结。');
 trial(C,'2009-04-19 10:10','你们留着那段红线。铲子上面要是再印根柄，得借点东西蘸色。');

 const lost=post('imeLost','forum','请到小桥边领海盐汽水的带子。谁写的？',A,'2010-06-28 17:03',
  '家里翻出张纸，反面是我打给小影展的认领启事。我念出声来一字不差，读着读着怎么连要找的东西都不认识了。今天已经有人拿着一台小录音机到河边去找了，快叫他回来。东西在屋里！',
  {board:'找东西',tags:'小桥边 海盐汽水的带子 输入法 同音字 半句话 打错了 认领启事 冲印袋',
   links:[['imeWire','电台帮忙叫人回来'],['imeFind','屋里的三只筐'],['imeDesk','把那半句重新选一次']]});
 lost(C,'2010-06-28 17:10','先报一声，我回来了。还好小录音机里没装电池，提着跑这一路轻。');
 lost(A,'2010-06-28 17:15','你怎么来了？我打的是给那个寄东西来参展的人看的。');
 lost(C,'2010-06-28 17:24','那张纸贴在门边。旁边有个大爷读到汽水，转过来问我现在汽水摊还管录歌了？');
 lost(T,'2010-06-28 17:49','你在靠墙那台写的吧。我昨天清出来三个同名的，一条鱼也没见谁给它配过唱片。',[['finBox','昨天刚整理过的三份']]);
 lost(A,'2010-06-28 18:05','对。打几个字一摁空格，再打几个字。抬头看了一眼句号，还特意把那个圆点换成个空心的。');
 lost(B,'2010-06-28 18:22','我去揭下来。别去挪筐！那些小图我认得。');
 lost(C,'2010-06-28 18:29','我把右手那只往前挪过一点。有人搁了把长伞压在底下，来抽伞差点把筐带走。');
 lost(A,'2010-06-28 20:34','那我先拿绳子把手提耳拴起来。里头一层蓝的看着跟新糊的一样。');
 lost(B,'2010-06-28 22:06','同音的字把整句话换掉了。字条是我写的，明儿早上我来陪你挨个认领。');

 const wire=post('imeWire','radio','收音机跟前那位小师傅，别往桥下钻了',D,'2010-06-28 17:06',
  '小影展托我带句话。要去领东西的请退回到屋里，留心门边三个红印子。帮人找录音带的那位，说的就是你，往回走时请把手里的录音机带回台里。',
  {board:'报平安',tags:'领带子 录音机 小桥 寻物 听众误会 认领启事',
   detail:'话筒外　我写的是「带子」吗？\n值班　你现在念一遍。\n话筒外　袋子。\n值班　对，带子。\n话筒外　我去剪个纸样来。\n走廊里两个人同时笑了，椅子腿在地板上擦出去一段。',
   links:[['imeLost','拿回来的启事全文'],['imeFind','门边三个红印子'],['imeTin','后来拿到话筒旁的纸样']]});
 wire(C,'2010-06-28 17:17','到楼下了。谁来接一下，楼梯口那捆绳子绊脚。');
 wire(D,'2010-06-28 17:20','搁窗台上，你先去吃饭。记得去门房说一声，不用领着人往河边跑了。');
 wire(C,'2010-06-28 17:28','刚才跑出去的时候我还想挺好，听听里头会不会录到我家摊上的铃铛。');
 wire(A,'2010-06-28 17:42','你家有一串勺子，摊子会响？');
 wire(C,'2010-06-28 17:51','有。现在连家里晾衣绳上都挂两把。有风就知道该收床单。');
 wire(A,'2010-06-28 18:16','我可能替你印过小相片。先帮我把楼下那个人叫回来，他拿着一根长杆子。');
 wire(D,'2010-06-28 18:41','那位原本就是来钓鱼的。倒是给了我一只小塑料袋，说真捞起来记得把水控干。');
 wire(B,'2010-06-29 07:22','话筒递给我的时候，你们谁要能把眼睛借我一双就好了。上头那几种字，我念到天亮也没人分得清。');

 const found=post('imeFind','room','两个人来领，袋里只有一件，怎么办',G,'2010-06-30 10:24',
  '照相铺来取装运动会小样的旧袋子。另一位认得出里面多出的东西，说自己放了一把薄铁勺进去。两个人都能对上记号。请放东西的再来说清楚，放进去以前怎么包的，打算留给谁。',
  {board:'认领登记',tags:'失物 认领袋 旧勺 运动会相册 反面蓝 弯匙把 红小锹 三只筐 录音带',
   detail:'六月二十九日　展台附条\n从左到右三只筐。红剪子底下，自带剪报的来领。红小锹底下，印相铺送来的纸袋。红耳朵底下，电台借来配声的录音带。请各人当面说出自己留下的记号。\n三号机在纸边写　谁把夹子上的海燕两个字拆开过一回？现在我想找汽水，先看见一只鸟。\n双引号答　我刚才教它连着记了四个字。这次别敲空格，往后一页看看，你那缸鱼不会飞。',
   links:[['imeName','三年前借看过的那套小样'],['imeTrial','三个印子用什么打的'],['imeFold','展开手柄上的小字'],['imeSpoon','顺着铃铛声去送勺人家里']]});
 found(C,'2010-06-30 10:46','我放的。见到我们家汽水的相片，一激动把铁勺塞里头了。那把我早就打算给帮我洗相的，没等到本人。');
 found(A,'2010-06-30 11:08','是不是来敲两下玻璃的那个？我那天从后门搬个架子回来，师傅说有人带走一圈皮筋。');
 found(C,'2010-06-30 11:34','隔了三年你们还要我还啊。');
 found(A,'2010-06-30 11:38','还在就让它勒着东西吧。我拿过一根一模一样的，弹上去一个白点，到今天也没擦下来。');
 found(C,'2010-06-30 11:43','我拿窄纸包了勺把，反折，往里卷了一行小字。纸是相片袋上撕下来那条边，里边蓝的。');
 found(G,'2010-06-30 12:00','对上了。前一个取纸袋，后一个请在寄赠这格打个勾。一会儿当面交给前一个。');
 found(B,'2010-06-30 12:05','桌边还有个位子，归我。我想坐下来听一听，一句话怎么能把收件的、送件的都领到一块儿来。');
 found(A,'2010-06-30 12:52','到了以后我俩同时从口袋里掏出两圈皮筋。早知道写一行字就能约到人，这张纸我会多打几份。');

 const fold=post('imeFold','pic','一只勺子压平，边上正好缺两小口',A,'2010-07-01 17:36',
  '蓝边纸条展开，上面写「给印纸片的，换那一圈皮筋」。我还以为这勺子送来让我吃东西，弯匙把趴在柜台上给我示范，往纸边一压，一个短短的弯口，整沓相纸就能从这儿捏起来。',
  {board:'柜台新鲜事',tags:'小勺 扁勺 夹相片 皮筋 蓝纸条 海燕汽水 认识新朋友',
   links:[['imeFind','谁送我的'],['imeTin','带着这把去录一次节目'],['imeBlue','柜台上又添个袋口']]});
 fold(C,'2010-07-01 17:52','我压了四次都不齐，你只把最齐那一次拍上去。');
 fold(A,'2010-07-01 18:08','没法子。其他三次拍进去的全是你的后脑勺。');
 fold(L,'2010-07-01 18:43','再借我压一下，你们走了以后有三个人拿着一沓一沓的纸来。');
 fold(B,'2010-07-01 19:26','你给我试压一下夜校的说明。我也想让人一翻就能找到「怎样翻页」那页。');
 fold(C,'2010-07-01 20:09','字太小，压下去容易把最边上的字也压到另一面。印的时候帮我留两指宽。');
 fold(A,'2010-07-02 07:20','今天我替她在窗边多放一只凳子。早上起得比我早，到了也不用老敲那块玻璃。');
 fold(C,'2010-07-02 08:02','我原先早起是为了拿东西。今天早起拿了一张抹布，要先把我按下去那排指印擦一遍。');

 const tin=post('imeTin','radio','请台下猜一句没法播的寻物启事',D,'2013-06-02 17:03',
  '昨儿重听西堤运动会的天气带，今儿有人带来门边撕下的寻物启事，说哪怕练十年播音也读不清。来了三个，都把椅子扳到我对面。一位捏了把小铁勺，一位拎着袋子，还有一位从口袋里摸出一把小剪刀。',
  {board:'歇一歇',tags:'带子 袋子 同音寻物启事 输入法 读错了 口播 猜东西',
   detail:'第一遍　请到小桥边领海盐汽水的带子。\n第二遍　请到小锹边领海燕汽水的袋子。\n第三遍　先在桌面上敲一下勺底。学一声燕子，没学像。把手伸进牛皮纸袋，一把抓出一圈皮筋。\n旁边忽然有人叫了一声，问是谁把皮筋弹到自己身上了。',
   links:[['penAir','昨天哪一盒节目带'],['imeBell','她头一次来找的真是勺子'],['imeWire','头一回托人念'],['imeSplit','轮到写字的人想办法'],['imeDesk','听不出来就试着选一回']]});
 tin(C,'2013-06-02 17:40','先说明白，我那只拴在勺把上，弹不出去。');
 tin(A,'2013-06-02 17:45','也别看我。我带去的是绕在袋子外面那一大圈。');
 tin(B,'2013-06-02 18:01','事到如今只能承认了。我捆剪刀的。');
 tin('八号橘子','2013-06-02 18:24','旧相册里有往天上扔手帕的吗？家里那一张只剩我爸两只手伸在上头。');
 tin(A,'2013-06-02 18:48','手有好几双。我们这一卷头尾拍得偏，中间倒有张手帕挂在袖子上。');
 tin(D,'2013-06-02 19:38','听众写来问第一遍和第二遍是不是同一段剪的。我起初也以为是，直到听见第二遍末尾有人咽了下口水。');
 tin(H,'2013-06-02 20:15','第三遍能听懂。下次拿字到夜校来再考一考，看看大家还记不记得剪开那道横。');
 tin(B,'2013-06-02 20:53','行，我把拼音跟你们的画摆一块儿。三张椅子借我，做完题有地方坐下慢慢笑。');

 const splitPost=post('imeSplit','room','让同一台电脑记住两种汽水',B,'2013-06-04 20:11',
  '上次我只教了合起来。今晚多试一招，先把字剪成海燕和汽水两截，各挑中一回，合在一起用。下一遍整条排第一，先前那个海盐味的往后挪一个。想找回去呢？点第二个，老邻居又回前头了。',
  {board:'常用字条',tags:'输入法技巧 拆词 海燕汽水 海盐汽水 记词 候选栏 合词 常用词',
   links:[['imeClass','头一回给夜校试装'],['imeTin','听众问的毛病'],['imeDesk','拿原来那串音重试']]});
 splitPost(T,'2013-06-04 20:19','我照你说的选了两回，现在咸味那只排在前头。那只会飞的借我多搁两天，改天我给小孩看。');
 splitPost(A,'2013-06-04 20:34','可惜不能把纸袋上那个弯口也塞到字条里。');
 splitPost(B,'2013-06-04 20:48','想放图？我试试夹一张，字太多图就要让位。你先给我一个好认的轮廓。');
 splitPost(C,'2013-06-04 21:22','轮廓我来。红印泥那一小盒一直搁在电台，有人拿它盖过半只指头的月亮。');
 splitPost(H,'2013-06-05 08:37','先把剪刀那个记号补上。昨晚有人拿窗口边上那道叉子当成剪刀了，刚选好的字全没了。');
 splitPost(B,'2013-06-05 09:04','晓得了，剪刀放中间，手柄留两只大圆眼。合好再送走。');
 splitPost(G,'2013-06-05 11:19','送来这套麻烦添个恢复原样的钮。来试玩的人把我天天都要打的「借还」改成「戒环」，我多敲四下才能工作。');

 const keys=post('imeKeys','radio','回车还在，空格上面却冒出两个逗号',B,'2017-07-05 19:38',
  '从放映室拎回隔壁上课的键盘，长长一条空格上多了两粒弯东西，像我签名里那一对引号。刚插上，夜校同学就认出这是拿来试地方输入法的那一把。你们给它换衣裳了？',
  {board:'夜校借用',tags:'栖川地方输入法 空格键 键盘 小逗号 字条 候选框',
   links:[['votSmall-7','是谁送到放映室的'],['imeSplit','小剪刀为什么有两只耳朵'],['imeDesk','打开认领启事练习窗'],['imeQuote','那一对引号是谁的签名']]});
 keys(Y,'2017-07-05 19:55','我们拍大布翻过一粒回车的时候，拿薄纸片给它搭了个坡。揭下来的浆糊有点多。');
 keys(D,'2017-07-05 20:01','你先抠抠看，能抠动的算我的。抠不动的算你们班的。');
 keys(B,'2017-07-05 20:12','抠下来半边了，底下印着个小鸟尾巴。谁以前拿我的字条图贴键帽了？');
 keys(A,'2017-07-05 20:48','我给你裁的那几张小燕子不是你亲手贴上去的？说好提醒人别急着按第一位。');
 keys(B,'2017-07-05 20:56','是我。怎么过了四年这张薄纸还在，我脑袋里连根尾巴毛都没剩下。');
 keys(H,'2017-07-05 21:02','明晚你带那张启事来。新来的听说你能把一卷磁带变成一只纸袋，第一排坐满了。');
 keys(C,'2017-07-05 21:28','那就拎两样都去，免得坐满一排，后面看不见。');
 keys(Y,'2017-07-06 12:04','帮我也留半张桌子，放摄像机。我想拍字条里头几个字挪动，怎么比那只鼠标跑得还快。');

 const deskPost=post('imeDesk','room','栖川地方输入法　旧启事重放窗',B,'2017-07-06 18:47',
  '还记得门口那张领东西的纸吗？第一排让给你。三处都让机器挑了常用的，照着柜台小画重新选。长词只蹦出来一个，就拆成两截。都选妥了，拿到柜台试读。只在这扇小窗里记得。',
  {board:'旧软件下载',tags:'栖川地方输入法 栖川字条 输入法 输人法 输人发 输入伐 拼音 候选字 候选条 选词 自造词 词库 选错字 小桥 小锹 海燕汽水 海盐汽水 袋子 带子 同音字 误发',
   links:[['imeLost','当初抬头只看了一个句号'],['imeFind','认领处的三个图案'],['imeSplit','教电脑记住新词'],['imeKeys','还回来的键盘'],['imeBird','那次搜到的运动会']]});
 deskPost(A,'2017-07-06 19:08','第一幅画我认得，蘸红印子的小铁铲。拿来挖土倒是能行，过河就算了。');
 deskPost(C,'2017-07-06 19:18','第二幅右边小泡都是我一个个点的。左边那只一定要让它有尾巴，上回人家说是我撒了点盐。');
 deskPost(H,'2017-07-06 19:26','最后那只朝里一撑，能装二十张相片。空心圈的句号替你们留好了，不用再管。');
 deskPost(D,'2017-07-06 19:47','我才切到下一页就碰了空格，头一个倒好，立刻跑到前一页去了。');
 deskPost(B,'2017-07-06 19:54','机房那把椅子你刚才也往前挪了一格。座位是你的，常用字也是你自己挑的。');
 deskPost(C,'2017-07-06 20:08','我试读出来两回，柜台后面大笑。我说怎么候选一排里还有个呆子。');
 deskPost(A,'2017-07-06 20:19','有人看见我新交的那组小画吗？想把小铲子跟相馆放一起，不知道最后会挂个什么招牌。');
 deskPost(B,'2017-07-06 20:42','凑两个词，往常用夹子里一别。下头有个 zq，就是站签的两个声母。借楼写两行看看。');
 deskPost(T,'2017-07-07 09:32','好，这张键盘先别收，借给我一个早上。我也想试试两种汽水轮着跑。');

 const bird=post('imeBird','pic','找一缸鱼，怎么翻出来一操场的人',T,'2019-08-21 12:38',
  '刚才回小屋帮人找旧附件，想起前一次点错的四个字。翻出来这一包，头里有一只纸剪的鸟，末尾一截冒着泡的袖子。底下都是运动会。原来两份一个音，连打头的海字都一样。哪位给这包取的名？',
  {board:'小港问路',tags:'海燕汽水 海盐汽水 打错字 运动会相册 附件 输入法 纸燕子 气泡',
   links:[['finPin-6','三号机起初在找的附件'],['imeStrip','真有一只纸燕子'],['imeDesk','在旧字条上试试同一串音']]});
 bird(A,'2019-08-21 12:45','我。给你补一截袖子吧，我留那张底下还有个起子，或者一把勺子。');
 bird(T,'2019-08-21 12:56','我暂时只想要条鱼。等找着了再来认你那把勺。');
 bird(C,'2019-08-21 13:22','一直想问，海盐那份有人喝过没有？我们家这个口味从来没上过摊。');
 bird(T,'2019-08-21 13:40','得隔着玻璃看。脑袋凑近一点，也许能吸一口灰。');
 bird(B,'2019-08-21 18:03','那两项在你字条上住到现在？');
 bird(T,'2019-08-21 18:08','在旧机器上。换了新桌子以后先敲错一次，才知道以前那台多懂我。');
 bird(A,'2019-08-22 10:45','给你一个小记号。那只燕子飞得特别低，要是翅膀忽然变高，八成是你找的那条鱼。');
 bird(C,'2019-08-22 11:09','问清楚了。当初敲桌子过来领相片的我，跟到河边找磁带的我，前后两次竟是同一双凉鞋。');

 Q.people[A]={id:'imeBlue',ico:'folder',sig:'正面留下，背面借我写一行。',online:'晾衣绳只剩两张小样时',hobby:'给冲印袋折耳朵，收每卷两头没拍全的照片',friends:[C,B,L,T],avatars:['2007 翻出来的蓝袋角','2010 晾照片的木夹','2017 两岔尾纸燕']};
 const blueHome=post('imeBlue','home','店里发的蓝纸用哪面',A,'2007-05-15 13:24',
  '头一天学着包相片，师傅交代别让人家拿错，我就把蓝的朝里翻。现在有个麻烦，满柜台就我那只白得扎眼，来谁都指着它说，这包我的。',
  {skin:'sea',tags:'反面蓝 冲印铺 小样 晾照片',links:[['imeStrip','第一卷交上去的'],['imeFold','袋口有了个缺']]});
 blueHome(L,'2007-05-15 16:27','明天我给你拿捆白纸来。你看着办。');
 blueHome(A,'2007-05-16 10:08','拿到了。师傅还顺带拿了两包蓝墨水。');
 blueHome(A,'2009-04-19 17:42','旧袋子摞起来整整一凳子高。用最上面那张试了个扁勺印，红得喜庆。');
 blueHome(C,'2009-04-19 18:10','章朝手心里转一下再放下去，才有完整一块圆弧。');
 blueHome(A,'2010-07-02 21:05','柜台旁正式多了一只凳子。今天有个人看着我干活，没睡着，倒是我先靠着人家肩膀睡了一小觉。');
 blueHome(B,'2013-06-05 10:17','柜台给我让个地方，想临两笔那只燕子。我拿一张标签纸试，剪完只剩个裤衩。');
 blueHome(A,'2013-06-05 10:20','把两边往外拉。拉出翅膀来就好了。');
 blueHome(A,'2017-07-07 17:02','今晚来印证件照的人说他眼镜戴歪了。换我椅子坐上一会儿才发现，我们俩眼镜都歪向同一边。');

 Q.people[B]={id:'imeQuote',ico:'pc',sig:'我先开个头，收尾别忘了喊我。',online:'隔壁班打完下课铃，接管第二排',hobby:'画选字小条，教机房记住附近的新词和老店名',friends:[A,C,H,T],avatars:['2007 红蓝双引号','2013 两只眼的小剪刀','2017 三格长条键']};
 const quoteHome=post('imeQuote','home','我在黑板上要占两处地方',B,'2007-05-24 08:32',
  '班里抄长句，同桌各抄半句。写到末尾一数，两头多出来的两个弯钩子一直没人管。落笔的次数我最少，出勤又多，这活儿从今往后都归我了。',
  {skin:'pixel',tags:'双引号 夜校 目录 抄句子 地方词库',links:[['imeClass','机房里那条小软件'],['imeSplit','两个弯钩后来剪成了眼睛']]});
 quoteHome(H,'2007-05-24 10:03','我每回看见你走到另一头去，都知道哪儿该停了。');
 quoteHome(B,'2009-04-15 11:09','想在每排座位前头摆两撇，往前看，像一群人冲自己笑。');
 quoteHome(T,'2009-04-15 12:43','画成向下的，睡觉的时候看着像在读书。');
 quoteHome(B,'2010-06-30 16:28','今天帮两个拿皮筋的互相认了个脸。端着笔等他们讲完，最后就记清一件事，明早我还得来。');
 quoteHome(A,'2010-06-30 16:42','明早你来一趟，替我解释一下我那张启事怎么能一个音都没选错。');
 quoteHome(B,'2013-06-06 17:29','拿一张折纸剪钥匙扣，摊开一看像两把剪刀。那就一人一把。');
 quoteHome(B,'2017-07-06 18:06','今晚我坐最后一排。要是前头有人找引号，整间教室得回一次头。');
 quoteHome(C,'2017-07-06 18:15','刚从外头来，老师说你座位上得摆把剪刀。路上借你的那把还能要回来吗？');

 Q.people[C]={id:'imeSpoon',ico:'mail',sig:'请勿敲瓶底。找我请敲勺背。',online:'摊上起了头一瓶，泡泡往上跑的时候',hobby:'拿旧勺压小印子，攒袖子太长的照片，替电台跑腿',friends:[A,B,D,F],avatars:['2007 一圈叮当勺','2010 蘸红泥的小锹','2017 袖口的橘子水']};
 const spoonHome=post('imeSpoon','home','门上已经挂着勺子了，谁还送铃铛来',C,'2007-05-28 17:14',
  '来栖川十来天。摊上有人给了两个小铃，问我安在哪儿。要安的地方太多，先往我那双凉鞋上安了一边一个，路过巷口，小狗跟了一路。',
  {skin:'lotus',tags:'弯匙把 勺子 皮筋 汽水摊 红印泥',links:[['imeBell','第一次去电台找东西'],['imeFind','第二次找到了个朋友']]});
 spoonHome(D,'2007-05-28 18:27','下次你一来我们就可以开机，开场那两声脆响也省了。');
 spoonHome(C,'2009-04-19 21:32','鞋穿不下，铃拆回来挂在印章盒上了。两盒都是红的，拿了响的那盒比较红。');
 spoonHome(A,'2009-04-19 21:42','方才我刚使过。怎么小勺子一倒过来看，尾巴还翘起来了。');
 spoonHome(C,'2010-06-28 17:22','跑了大半天，捎回两张纸，前面一张是字，后面一张还是字，念着都差不多。');
 spoonHome(C,'2010-07-01 21:14','蓝纸袋交出去了。明天来个早的，先敲两下玻璃，看看柜台后头给我留什么。');
 spoonHome(B,'2013-06-02 22:07','刚对着话筒演完那回又迷路的人，麻烦来门房拿你落下的纸袋。');
 spoonHome(C,'2013-06-03 09:50','里面有一只印泥盒，两粒铃铛。门房说我每次寄存都想出新花样。');
 spoonHome(C,'2017-07-06 17:16','把汽水摊上的袖套送去补了四回，补到第五回人家问我，你干脆买条新袖子，旧的我拿去做个小枕头。');

 Q.doorbell.imeBlue=['往里坐。你看这一卷相片的中间还是两头？','我想先看看两头，起个名字。','好办。你借两只夹子来，左边夹鸟，右边夹一截袖子。','imeStrip','那卷为什么只露个袖口'];
 Q.doorbell.imeQuote=['这回留给我的位置有点小。借半个字宽好不好？','往这边站，我把末尾的句号收进来一点。','你可当心。有人只顾低头挪句号，抬头一看，前面整句话都变了。','imeLost-5','他只看了哪一个圈'];
 Q.doorbell.imeSpoon=['带两只空杯子来，挑个不响的。','给你一只纸的，底下也不硌手。','行。要能在上面压个小弯就更好，等你看了就知道我做什么用。','imeFold-4','还有人想给说明压个印'];
 Q.covers.imeStrip=()=>Q.coverCanvas('data-ime-picture="film"',288,84);
 Q.covers.imeBird=()=>Q.coverCanvas('data-ime-picture="film"',288,84);
 Q.covers.imeFold=()=>Q.coverCanvas('data-ime-picture="bag"',288,84);

 const ink='#262342',blue='#29589a',cyan='#78cef1',pale='#c0e8ef',pearl='#fffbe3',red='#b12e4d',rose='#f26565',gold='#ffbf51',brown='#7b493b',olive='#347760',lime='#9cdb90';
 function birdIcon(g){
  g.poly(ink,[1,5,15,11,22,8,26,9,31,13,24,13,19,18,28,29,14,23,2,28,9,16]);
  g.poly(blue,[4,8,16,14,22,10,26,12,21,13,15,21,6,24,12,16]);
  g.poly(pearl,[11,20,20,14,17,20,20,24]);g.pt(23,10,pearl)
 }
 function bagIcon(g){
  g.box(3,7,26,22,ink);g.box(5,9,22,18,blue);g.box(6,12,20,15,pale);g.box(10,15,12,8,pearl);
  g.poly(ink,[4,7,13,2,28,2,28,8]);g.poly(pearl,[8,7,14,4,26,4,26,7]);
  g.poly(cyan,[18,12,26,12,26,23]);g.box(12,17,8,2,red);g.box(12,21,5,1,brown)
 }
 function shovel(g){
  g.line(15,12,25,2,ink,5);g.line(16,13,25,4,gold,2);
  g.poly(ink,[3,26,6,16,15,9,25,18,15,27,3,29]);g.poly(red,[5,26,8,16,16,12,22,18,14,25]);
  g.line(7,24,15,15,rose,2);g.line(22,3,28,9,ink,3);g.line(23,3,29,9,pearl)
 }
 function soda(g){
  g.box(11,3,9,9,ink);g.box(8,11,15,19,ink);g.box(10,12,11,16,gold);g.box(13,5,5,10,cyan);g.box(10,3,11,3,red);
  g.box(10,17,11,7,pearl);g.box(12,19,7,3,rose);g.line(11,13,11,16,pearl);
  for(const [x,y] of [[23,7],[27,13],[5,9]]){g.dot(x,y,3,3,blue);g.dot(x,y,2,2,pale);g.pt(x-1,y-1,pearl)}
 }
 function cut(g){
  for(const x of [8,22]){g.dot(x,23,6,6,ink);g.dot(x,23,5,5,red);g.dot(x,23,3,3,pearl)}
  g.line(5,3,19,19,ink,3);g.line(23,3,10,18,ink,3);g.line(5,4,19,20,pale);g.line(24,4,11,19,pale);g.dot(15,14,2,2,gold)
 }
 function press(g,x,y,draw,size=32){
  const stamp=art(null,32,32);draw(stamp);g.ctx.drawImage(stamp.c,x,y,size,size)
 }
 Q.portrait('翻出来的蓝袋角',bagIcon);
 Q.portrait('晾照片的木夹',g=>{
  g.wire(1,6,31,5,3,ink);g.box(4,10,24,19,ink);g.box(5,11,22,17,pearl);
  g.box(7,13,18,11,blue);g.dot(19,16,3,3,gold);g.poly(lime,[7,24,14,15,20,24]);g.box(12,3,6,13,brown);g.box(13,3,3,11,gold)
 });
 Q.portrait('两岔尾纸燕',birdIcon);
 Q.portrait('红蓝双引号',g=>{
  for(const x of [4,17]){g.line(x+1,14,x+7,6,ink,3);g.dot(x+5,19,6,6,ink);g.dot(x+5,18,4,4,x===4?rose:blue);g.pt(x+4,16,pearl)}
 });
 Q.portrait('两只眼的小剪刀',cut);
 Q.portrait('三格长条键',g=>{
  g.box(2,6,28,20,ink);g.box(4,8,24,16,blue);
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)g.box(6+i*7,10+j*5,5,3,pearl);
  g.box(6,20,19,3,gold);g.pt(14,21,red);g.pt(17,21,red)
 });
 Q.portrait('一圈叮当勺',g=>{
  g.dot(15,8,10,5,ink);g.dot(15,8,8,3,red);
  for(const [x,y] of [[5,19],[15,25],[25,18]]){g.line(x,9,x,y,ink,2);g.dot(x,y,4,5,ink);g.dot(x,y,3,4,pale);g.pt(x-1,y-2,pearl)}
 });
 Q.portrait('蘸红泥的小锹',shovel);
 Q.portrait('袖口的橘子水',soda);
 const heads=['海燕','小锹','气泡'],ends=['邮差','相馆','电台'];
 function badgeArt(c,s){
  const g=art(c,128,48),{box,dot,line,poly}=g;
  box(0,0,128,48,ink);box(2,2,124,44,[pale,'#ffdaa3','#ade3bf'][s.head]);
  for(let x=5;x<124;x+=6){box(x,4,3,2,ink);box(x,42,3,2,ink)}
  press(g,8,6,[birdIcon,shovel,soda][s.head],36);
  for(let x=49;x<70;x+=8)g.star(x,22+(x%3)*3,red,2);
  if(s.end===0){
   box(75,12,41,24,ink);box(77,14,37,20,pearl);
   line(76,13,95,26,red,2);line(95,26,114,13,red,2);dot(96,26,4,4,red);g.pt(95,25,gold)
  }else if(s.end===1){
   box(74,13,44,23,ink);box(80,10,11,7,ink);box(76,15,40,18,blue);box(78,16,10,4,pearl);
   dot(97,24,12,12,ink);dot(97,24,10,10,pearl);dot(97,24,8,8,blue);dot(98,25,5,5,ink);dot(94,20,2,2,pale)
  }else{
   line(102,16,82,6,ink,2);box(74,14,44,23,ink);box(76,16,40,19,brown);
   dot(86,25,8,8,ink);dot(86,25,6,6,'#876578');box(96,18,17,5,gold);box(106,17,2,6,red);
   for(const x of [99,110])dot(x,29,3,3,pale)
  }
 }
 function illustration(c){
  const kind=c.dataset.imePicture,g=art(c,288,84),{box,line,dot,poly}=g;
  box(0,0,288,84,ink);
  for(let x=5;x<288;x+=12){box(x,3,7,6,pearl);box(x,75,7,6,pearl)}
  for(const [i,x] of [4,99,194].entries()){
   box(x,12,90,60,[pale,'#fadc9c','#f7abb2'][i]);
   if(kind==='bag'||kind==='guide'){
    box(x+8,18,74,48,pearl);box(x+32,14,25,7,'#d4ae74');
    if(i===1){press(g,x+9,20,birdIcon,36);press(g,x+37,25,soda,36)}
    else press(g,x+23,21,i===0?shovel:bagIcon,44)
   }else{
    box(x,51,90,21,olive);box(x,63,90,9,'#c88663');line(x,65,x+89,65,pearl);
    for(let j=0;j<5;j++){line(x+j*17+2,18,x+j*17+16,18,brown);poly(j%2?blue:rose,[x+j*17+3,18,x+j*17+12,18,x+j*17+8,26])}
    if(i===0){press(g,x+24,23,birdIcon,44);line(x+48,56,x+46,71,brown,2)}
    else if(i===2){box(x,47,46,16,blue);box(x+34,46,8,18,pearl);dot(x+49,51,9,7,'#e69162');press(g,x+40,26,soda,36)}
    else for(const j of [16,43,70]){
     line(x+j,42,x+j+6,63,ink,2);line(x+j,50,x+j-9,63,ink,2);
     box(x+j-6,40,12,14,j===43?blue:red);dot(x+j,36,6,6,ink);dot(x+j+2,37,4,4,'#ffd291');
     line(x+j-5,42,x+j-12,34,brown,2);box(x+j-17,26,10,9,pearl)
    }
   }
  }
 }

 // 词序只含本站给出的候选，整词在第二截交卷后才学习。每次操作能撤回字面和词序。
 const groups=[['小桥','小巧','小乔','小瞧','小锹'],['海盐','海岩','海眼','海燕'],['汽水','起水','契税'],['带子','呆子','袋子']];
 const allowed=[...groups,groups[1].flatMap(l=>groups[2].map(r=>l+r))];
 const sounds=["xiao'qiao","hai'yan","qi'shui","dai'zi","hai'yan'qi'shui"];
 const answer=['小锹','海燕','汽水','袋子'];
 const empty=()=>({words:groups.map(row=>row[0]),order:groups.map(row=>row.slice()).concat([['海盐汽水']]),part:0,page:0,split:false});
 const index3=n=>[0,1,2].includes(n)?n:0;
 function normal(data){
  const d=empty();if(!data||typeof data!=='object')return d;
  d.words=d.words.map((w,i)=>groups[i].includes(data.words?.[i])?data.words[i]:w);
  d.order=d.order.map((row,i)=>{
   const order=data.order?.[i];
   return Array.isArray(order)?[...new Set(order.slice(0,12).filter(x=>allowed[i].includes(x)).concat(row))]:row
  });
  d.part=[0,1,2,3,4].includes(data.part)?data.part:0;
  d.split=d.part===1||d.part===2||d.part!==4&&data.split===true;
  d.page=Math.max(0,Math.min(Math.floor((d.order[d.part].length-1)/3),Number.isInteger(data.page)?data.page:0));
  return d
 }
 function read(){
  const o=(!S.guest&&S.tasks.ime)||{};
  return {...normal(o),done:o.done===true,head:index3(o.head),end:index3(o.end),
   saved:Array.isArray(o.saved)?[...new Set(o.saved.filter(k=>Number.isInteger(k)&&k>=0&&k<9))].slice(0,4):[],
   history:Array.isArray(o.history)?o.history.slice(-12).map(normal):[]}
 }
 function save(s){if(!S.guest){S.tasks.ime=s;persist()}}
 const typed=(s,k)=>k===4?s.words[1]+s.words[2]:s.words[k];
 const sig=k=>heads[Math.floor(k/3)]+ends[k%3];
 const key=(act,label,val='',extra='')=>b('ime'+act,label,val,'ime-key',extra);
 const shot=(kind,label)=>`<canvas width="288" height="84" data-ime-picture="${kind}" role="img" aria-label="${label}"></canvas>`;
 const iconC=()=>'<canvas width="128" height="48" data-ime-stamp role="img" aria-label="站签图案"></canvas>';
 const guide='图一，红印泥里印过的小铁铲。图二，剪纸飞鸟和冒泡的瓶子。图三，装照片的纸口袋。';
 function display(s,msg){
  const k=s.part,opts=s.order[k],n=Math.ceil(opts.length/3),frag=opts.slice(s.page*3,s.page*3+3);
  const part=i=>key('Part',typed(s,i),i,`aria-pressed="${i===k}" aria-label="${typed(s,i)}，重选这一截"`);
  const hints=['红印泥压出来的小铁铲。','画上飞得低，尾巴分两岔。','橘子味的，起小泡。','冲洗好的相纸要有地方装。','找不到整条？拆成两截，先翻出会飞的，再挑瓶里喝的。'];
  if(k!==4){
   const where=Math.floor(opts.indexOf(answer[k])/3);
   hints[k]+=where===s.page?'这一排里有。':where>s.page?'点「下页」找。':'它排到前面去了，点「上页」。'
  }
  return `<div class="ime-title"><span>拼</span><b>栖川字条</b><small>夜校试用版　1.7</small></div>
   <div class="ime-case">
    <div class="ime-guide">${shot('guide',guide)}<small>照图重选蓝字，三幅从左往右看。</small></div>
    <div class="ime-edit">
     <p class="ime-line">请到${part(0)}边领${s.split?part(1)+part(2):part(4)}的${part(3)}。</p>
     <section class="ime-strip" aria-label="候选条">
      <div class="ime-spell"><b lang="en">${sounds[k]}<i></i></b>${key('Cut',s.split?'合起来':'拆成两截')}</div>
      <div class="ime-row">${frag.map((word,j)=>key('Pick',`${j+1}. ${word}`,j,`aria-label="候选 ${j+1}，${word}"`)).join('')}</div>
      <div class="ime-pages">${key('Prev','‹ 上页','',s.page?'':'disabled')}<span>${s.page+1} / ${n}</span>${key('Next','下页 ›','',s.page<n-1?'':'disabled')}</div>
     </section>
    </div>
   </div>
   <div class="ime-acts">${key('Check','拿到柜台试读') }${key('Help','看一眼图意') }${key('Undo','撤一步','',s.history.length?'':'disabled') }${key('Recall','套用常用词') }${key('Reset','还原旧词序')}</div>
   <p class="ime-status" role="status">${esc(msg==='?'?hints[k]:msg||'同音的字别急着挑第一项。选过的往前排，长词也能拆。')}</p>
   <small>1–3 选字 · 方向键翻页 · S 拆合 · 退格撤回。候选条只在本页生效。</small>
   ${s.done?`<section class="ime-gift">
    <h3>收件桌多了一把凳子</h3>
    <p>反面蓝领走相片袋，弯匙把带走一位新朋友。两个人约好，明早柜台边给新朋友再摆一把凳子。两人留了六张小画，给你拼个站签。</p>
    <div class="ime-maker">${iconC()}<div>${[heads,ends].map((group,i)=>`<div class="ime-row">${group.map((word,j)=>key(i?'End':'Head',word,j,`aria-pressed="${(i?s.end:s.head)===j}"`)).join('')}</div>`).join('')}</div></div>
    <div class="ime-acts">${key('Keep','记住「'+sig(s.head*3+s.end)+'」') }<small>常用留四个，最近用的在前。</small></div>
    <div class="ime-caps" aria-label="站签候选条"></div>
    <div class="ime-links">${a('votSmall-7','拿站签去键盘旁试试') }${a('finPin-6','给三号机看看两种汽水') }${a('imeFind','他们在领物处说了什么')}</div>
   </section>`:''}`
 }
 function block(r){
  const id=r.id;
  if(id==='imeStrip'||id==='imeBird')return `<figure class="ime-photo">${shot('film','运动会相册，两头是贴着手的小燕子和半截举瓶的袖子')}<figcaption>西堤散场 · 一卷只挑三格。${a(id==='imeBird'?'imeDesk':'imeName',id==='imeBird'?'拆开来选一回':'借片簿上的四个字')}</figcaption></figure>`;
  if(id==='imeFold'||id==='imeFind'||id==='imeDesk'&&S.guest)return `<figure class="ime-photo">${shot('bag',guide)}<figcaption>${id==='imeDesk'?'来访者只看原画。回校对席可以试用字条。':'领物处留的三张小图　'+a('imeDesk','去试排候选条')}</figcaption></figure>`;
  if(S.guest||!['imeDesk','votSmall-7','finPin-6'].includes(id))return '';
  const s=read();
  if(id==='imeDesk')return `<section class="ime-game" aria-label="栖川地方输入法">${display(s)}</section>`;
  if(!s.done)return '';
  const air=id==='votSmall-7';
  return `<aside class="ime-back">
   <b>${air?'电波糖　·　空格上那对小逗号':'三号机　·　这回两份都记住了'}</b>
   <p>${air?'我拽了拽布，底下居然滑出一小条字。借我给天亮那一档挂个招牌。':'海盐的在水里游，海燕那份跑得快。给我一串更短的，搁旁边提醒自己。'}</p>
   ${iconC()}<div class="ime-caps"></div>
   <div class="ime-links">${a('imeDesk','再拼一枚站签') }${air?a('finPin-6','同样四个音，哪边冒泡'):a('votSmall-7','给电台键盘贴一枚')}</div>
  </aside>`
 }
 function stamp(root,s){
  const c=root.querySelector('[data-ime-stamp]');if(!c)return;
  badgeArt(c,s);
  c.setAttribute('aria-label','站签图案，'+sig(s.head*3+s.end));
  root.querySelector('.ime-caps').innerHTML=`<b>zq</b>${s.saved.map((k,i)=>key('Use',(i+1)+'. '+sig(k),k,`aria-pressed="${k===s.saved[0]}"`)).join('')}`
 }
 function draw(root,s,msg='',focus=''){
  if(root.matches('.ime-game')){
   root.innerHTML=display(s,msg);
   illustration(root.querySelector('canvas[data-ime-picture]'))
  }
  stamp(root,s);
  if(!focus)return;
  const [act,val]=focus.split(':');
  const target=root.querySelector(`[data-act="ime${act}"]${val!=null?'[data-val="'+val+'"]':''}:not(:disabled)`)||root.querySelector('[data-act=imePick]');
  if(!target)return;
  target.focus({preventScroll:true});
  const area=target.closest('.ime-gift')||target.closest('.ime-case')||target;
  (area.getBoundingClientRect().height>root.closest('.web').parentElement.clientHeight?target:area).scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
 }
 function promote(s,index,word){
  const row=s.order[index];
  s.order[index]=[word,...row.filter(t=>t!==word)]
 }
 function learn(s){
  const code=s.head*3+s.end;
  s.saved=[code,...s.saved.filter(k=>k!==code)].slice(0,4)
 }
 function operate(root,act,val){
  if(!root||S.guest||S.hidden||dlg.open)return;
  const s=read(),part=s.part,opts=s.order[part],i=Number(val);
  let msg='',focus='Pick:0';
  const prev=normal(s);
  switch(act){
   case 'Part':
    if(![0,3,...(s.split?[1,2]:[4])].includes(i))return;
    s.part=i;s.page=0;break;
   case 'Prev':case 'Next':
    if(act==='Prev'?s.page===0:(s.page+1)*3>=opts.length)return;
    s.page+=act==='Prev'?-1:1;break;
   case 'Help':msg='?';break;
   case 'Cut':
    s.split=!s.split;s.part=s.split?1:4;s.page=0;
    msg=s.split?'先选海字开头的，再选后两个字。两截都选好会自动合拢。':'暂时合拢。想让机器记住新词，要把后两字也选一遍。';break;
   case 'Pick':{
    const word=opts[s.page*3+i];
    if(!word||!Number.isInteger(i)||i<0||i>2)return;
    promote(s,part,word);
    if(part===4){s.words[1]=word.slice(0,2);s.words[2]=word.slice(2)}
    else s.words[part]=word;
    s.page=0;
    if(part===0){
     s.part=s.split?1:4;msg='这次选了「'+word+'」。中间四个字若不合适，试试拆成两截。'
    }else if(part===1){s.part=2;msg='前半截选好了。给冒泡的瓶子挑两个字。'}
    else if(part===2){
     const joined=typed(s,4);promote(s,4,joined);s.split=false;s.part=3;
     msg='合成「'+joined+'」，已记成整词。旧词还在后面。'
    }else if(part===4){s.part=3;msg='选中「'+word+'」。还想换头两个字，可以随时拆开。'}
    else{msg='请把整句连起来读一遍。读音一样，看看能不能领到东西。';focus='Check'}
    break
   }
   case 'Recall':{
    const w=s.order[4][0];
    s.words=[s.order[0][0],w.slice(0,2),w.slice(2),s.order[3][0]];
    s.split=false;s.part=0;s.page=0;msg='各取整条第一项，重排一句。字条刚记住的也在里面。';focus='Check';break
   }
   case 'Reset':Object.assign(s,empty());msg='字条恢复到旧启事那天。站签另外收着。';break;
   case 'Undo':
    if(!s.history.length)return;
    Object.assign(s,s.history.pop());msg='字和候选顺序一起退回上一步。';break;
   case 'Check':{
    const wrong=answer.findIndex((w,j)=>s.words[j]!==w);
    if(wrong>=0){
     s.part=wrong===1||wrong===2?s.split?wrong:4:wrong;s.page=0;
     msg=[
      '门口没有过河的路。认红色铁铲，找不到可以翻页。',
      '这是相册名。拆开长词，前两字选一只有尾巴的鸟。找不到就翻页。',
      '瓶口会冒泡。拆开重选后半截，得是能喝的。',
      '一只手撑开，里头装相片。录音带留给电台。'
     ][wrong]
    }else{
     for(const j of [0,1,2,3,4])promote(s,j,typed(s,j));
     s.part=4;s.split=false;s.page=0;
     if(!s.done){s.done=true;learn(s)}
     focus='Head:'+s.head;msg='两个人都到了！新相册名现在排在前面。'
    }
    break
   }
   case 'Head':case 'End':
    if(!s.done||index3(i)!==i)return;
    s[act==='Head'?'head':'end']=i;focus=act+':'+i;break;
   case 'Keep':if(!s.done)return;learn(s);focus='Use:'+s.saved[0];break;
   case 'Use':
    if(!s.done||!s.saved.includes(i))return;
    s.head=Math.floor(i/3);s.end=i%3;learn(s);focus='Use:'+i;break;
   default:return
  }
  if(['Pick','Recall','Reset','Cut'].includes(act)){s.history.push(prev);if(s.history.length>12)s.history.shift()}
  save(s);draw(root,s,msg,focus)
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('canvas[data-ime-picture]'))illustration(c);
  for(const root of el.querySelectorAll('.ime-game,.ime-back')){
   const s=read();
   if(root.matches('.ime-back')&&s.saved.length){
    s.head=Math.floor(s.saved[0]/3);s.end=s.saved[0]%3
   }
   stamp(root,s);
   root.onkeydown=e=>{
    if(e.isComposing||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||S.guest||S.hidden||dlg.open||e.target.closest('.ime-links'))return;
    const k=e.key.toLowerCase();
    if(e.target.closest('.ime-gift,.ime-back')){
     if(/^[1-4]$/.test(k)){
      e.preventDefault();
      const saved=read().saved;
      if(!e.repeat&&saved[+k-1]!=null)operate(root,'Use',saved[+k-1])
     }
     return
    }
    const actionKey={arrowleft:'Prev',arrowright:'Next',pageup:'Prev',pagedown:'Next',s:'Cut',backspace:'Undo'};
    const command=/^[1-3]$/.test(k)?'Pick':owns(actionKey,k)?actionKey[k]:'';
    if(!command)return;
    e.preventDefault();if(!e.repeat)operate(root,command,+k-1)
   }
  }
 }
 function action(keyName,val,button){
  if(!keyName.startsWith('ime'))return false;
  operate(button.closest('.ime-game,.ime-back'),keyName.slice(3),val);
  return true
 }
 Q.modules.push({block,hydrate,action});
})();
