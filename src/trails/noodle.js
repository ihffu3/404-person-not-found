// 南门拼桌。2008 年只登了四个字的广告，不能凭这几个字认定摊主。
(() => {
  'use strict';
  function page(id,site,title,author,at,text,opts){
    Q.page(id,site,title,author,at,text,opts);
    return (who,date,body,links=[])=>Q.reply(id,who||author,date,body,links);
  }
  const after=(from,to,label)=>(Q.more[from]??=[]).push([to,label]);
  after('hutmap-4','ndlSign','隔天，向晚拿着一张剪报又来了');
  after('hutdusk','ndlSign','面摊的叔叔后来报了店名吗？');
  after('arcNew-2','ndlColumn','又有人提三号机那碗凉面');
  after('cnrDesk','ndlBottom','另一张过期券，从修扇子的手里要回来的');
  after('press','ndlMarket','南门夜市　／　有张三人桌还空一位');
  after('forum','ndlList','夜市拼单 · 回帖占个位');
  after('ndlList','ndlMarket','过了十六年，还是缺一个人');
  after('ndlPrint','ndlBottom','拿整张报纸来比比');
  after('ndlGroup','ndlColumn','三年后，晚报上成了四个人');
  after('ndlSnap','ndlMarket','今年的桌上有几碗？');
  after('ndlColumn','ndlSign','招牌究竟是哪三个字');
  after('ndlSign','ndlBottom','修好风扇，里面多出半张报');
  after('ndlSign','ndlMarket','去「就这家」拼一桌');
  after('ndlBottom','ndlMarket','照券上的老规矩点一次');
  after('ndlShelf','ndlMarket','夜市桌边还留着位子');

  const rack='筷子笼',pin='打孔纸',fan='风扇二档';
  Q.people[rack]={id:'ndlRack',ico:'cabbage',sig:'筷子一样长的，捡两双去。',
    online:'夜市灯串卷好，进门换鞋以前',hobby:'拾人家拆下来的花砖，垫在酱醋瓶底下',
    friends:[pin,fan,'方孔勺'],avatars:['2007 长短竹筷','2012 竹青筷笼','2021 醋瓶底的花砖']};
  Q.people[pin]={id:'ndlPin',ico:'mail',sig:'打完孔，桌面上会下几粒小雪。',
    online:'店里机器热身的两分钟',hobby:'把打孔剩下的圆纸片攒起来贴画',
    friends:[rack,fan,'三块五'],avatars:['2007 针孔纸带','2015 红色打孔钳','2021 纸屑小雪人']};
  Q.people[fan]={id:'ndlFan',ico:'star',sig:'一档犯困，三档把报纸翻完了。',
    online:'收齐台扇的螺丝以后',hobby:'给家电画接待簿，来的时候和走的时候各画一回',
    friends:[rack,pin,'三号机'],avatars:['2007 黄漆扇叶','2017 二档旋钮','2021 会点头的台扇']};
  for(const [name,friend] of [['方孔勺',rack],['三块五',pin],['三号机',fan]]){
    const list=Q.people[name].friends;
    if(!list.includes(friend))list.push(friend);
  }
  Q.doorbell.ndlRack=['鞋印别急着擦。门口三块碎花砖，我一直想知道从哪块踩过去，脚底那朵花能是整的。','整花砖铺到哪儿去了？','给摊上那几只瓶子坐了。小小一块，擦完醋瓶再摆回原处，砖上就剩半个太阳。','ndlList-6','头一晚我少带了一只瓶子'];
  Q.doorbell.ndlPin=['鞋跟沾了两个纸点，走到楼道里，楼上的小孩能看出我今天印过什么颜色的纸。','他是怎么猜中的？','一连三个晚上跑来敲门，问能不能先给他两片橘黄的。他做了张黑猫脸，等着睁眼呢。','ndlGroup-4','看我借给猫的那两个眼珠'];
  Q.doorbell.ndlFan=['先听一听，脚步声停了，屋里还有咯噔一响。墙上这把旧扇子一转头就爱跟人打招呼。','能把那声咯噔修掉吗？','去年修好了。看摊的姑娘说不行，低头刷碗，全靠这声知道风快吹过来了。又给她配了个小木片。','ndlBottom-4','听她给风扇挑响动'];

  const list=page('ndlList','forum','南门夜市拼单，差一位吃面的','筷子笼','2007-06-14 16:25',
    '今天帮家里看摊。隔壁复印店的说，三个人合叫一锅，送一小碟黄瓜，我妈说行。五点半前跟帖，报粗细，吃完各付各的。谁要是冲着黄瓜来的，我给你数着切。',{
      board:'本地茶馆',tags:'南门 南门口 夜市 面摊 拼桌 拼单 团购 凑单 上网订面 拼饭 黄瓜 拌面 凉面'});
  list(pin,'2007-06-14 16:32','我一个。打字这阵工夫，店门口又进来八本讲义。六点四十吃得上不？细的。');
  list(fan,'2007-06-14 16:38','凉面。我带把风扇来，能换点蒜泥吗？');
  list('','2007-06-14 16:40','蒜泥有，你带插头来。我妈隔着门说不是这头，是叫你带插座。');
  list('白线手套','2007-06-14 16:59','算上我。宽的多拌几下，我下班顺路过来。黄瓜别光切头尾。');
  list(pin,'2007-06-14 17:07','六点四十，门洞旁小方桌。见面别喊网名，我看见纸上有孔就想装订。');
  list('','2007-06-14 18:48','醋瓶忘家了。坐着别走，谁的小勺压在我手里了？');
  list(fan,'2007-06-14 19:09','我的。跑大半条街买醋，回来看见小勺在你围裙兜里，蒜泥已经搁我碗里了。');
  list('白线手套','2007-06-14 21:56','以后还凑不凑？领班问起哪个教我在网上叫饭，刚刚托我也给他占个位。');
  list('','2007-06-14 22:30','明天再开一楼。先学今天这桌的样子，各留三行字，别把整份菜单给我抄上来。');

  const broom=page('ndlRack','home','把两根一样长的挑出来',rack,'2007-06-14 23:02',
    '收摊回来，洗了三十二根筷子，成双的一共十三对。我爸拣出短的那根说，这根我认得，撒葱花的。明天我一定得去看看葱花是怎么撒的。',{
      skin:'lemon',tags:'南门夜市 筷子 面摊 团购 拼桌 黄瓜',links:[['ndlList','第一次听说面也能在网上叫']]});
  broom(fan,'2007-06-14 23:13','还差一根在我这儿。按住摇头的地方试了下，顺手插到铅笔筒里了。');
  broom('','2007-06-15 22:12','查清了，我爸拿它在案上敲两下，叫我来撒。');
  broom('','2012-06-10 23:08','给摊子订了几箱花碗。旧笼子底下发黑，今天也换了，我妈把装筷子的竹筒带回家插葱。');
  broom(pin,'2015-09-05 12:03','我记得你有块砖上画的半个太阳。我们那面墙本来有另一半，昨晚铲掉了。');
  broom('','2017-08-17 23:13','摊上换了小台灯，照得新招牌亮堂，老招牌拿回家挡着床底下的杂物。报社的姑娘想借去看，我先把床底下推一推。',[['ndlSign','她在找送出去的那一碗']]);
  broom('','2021-07-09 23:07','现在接我妈的班了。她头一回坐在外面等我煮，等得心焦，自己进来切了三盘黄瓜。');
  broom('方孔勺','2023-08-16 21:54','那块太阳砖手里还有么？我这儿新添了个醋壶，底下生水，拿一块换你一瓶醋。');

  const dots=page('ndlPin','home','印一张纸，捡两粒雪',pin,'2007-06-16 09:10',
    '来了个小学生，要给暑假作业提前装个漂亮封面。带过来的纸比他的作业还厚。打出来的纸屑，小孩挑了两粒绿的走。我挑的白的，赶明儿攒够一把，在街上撒一场。',{
      skin:'pixel',tags:'复印店 打字店 装订 纸屑 打孔 南门',links:[['ndlList-1','隔着墙跟面摊点了一碗']]});
  dots('三块五','2007-06-16 09:27','可别朝报亭撒。上回柳絮飞进来，我跟人收钱都要先吹一口。');
  dots('','2012-06-16 12:17','夜市旁边换灯了。黄色纸点在店里看着挺暖，拿到外头跟白的一样。擦黑以后我拿什么给猫点眼睛？');
  dots(rack,'2012-06-16 15:19','门口有半张橘红的价签，给你搁秤底下。顺手印三张空白的点菜单。');
  dots('','2015-09-06 09:02','装订机卖掉了，搬到街角的小间做名片。打孔钳没卖，来一张印歪的，斜着打一排眼，给自己当尺子用。');
  dots('','2017-08-18 09:25','给晚报送去一张剪过的券，回家发现另一沓没翻。里头全是名片，自己的地址还印着老店门牌。');
  dots('','2021-12-24 14:51','够了。十五个冬天，刚好挨个把小雪人贴满。用两粒没印上字的黑纸做眼睛，别人说像穿了双小皮鞋。');
  dots(fan,'2023-08-16 20:31','旧风扇的保修卡也留了几张，谁家的小雪人还少一顶尖帽子？');

  const motor=page('ndlFan','home','来时歪脖子，回去仰着脸',fan,'2007-06-19 22:23',
    '替南门夜市修了一把台扇。机主说转弯时像蛙叫，我在接待簿上画了只青蛙，修好以后又在旁边画了片荷叶。大伙以后报修都带句话，光写不转，画不出花来。',{
      skin:'sea',tags:'夜市 电风扇 风扇 修扇子 台扇 南门',links:[['ndlList-2','拿扇子换蒜泥']]});
  motor(rack,'2007-06-19 22:40','荷叶给我留着。那张出门条我妈收进装零钞的盒子了，明天来给你盖个油戳。');
  motor('','2012-06-18 07:12','昨晚吹走一张票。收摊前在自己脚底下找到了，踩在一个红圈上，花碗都踩扁了。',[['ndlGroup','三人桌的那张券']]);
  motor('','2015-09-05 18:37','换季清仓，扇叶放一箱，网罩装一箱。报纸上找我去认那顿面，我连昨晚吃什么都得先问问我姐。',[['ndlColumn','那张照只剩四只碗']]);
  motor('三号机','2017-08-17 12:25','借个旋钮，我手里这一只拨到二档，后边那根针已经指到三了。');
  motor('','2017-08-17 12:40','装反了。把扇子留摊上，自个儿去吃碗面，回来能取。');
  motor('','2021-07-09 11:24','以前给谁家的小台扇包了底座？拆出来一捆纸，外头包着一张晚报，内层的字比开会记的笔记还小。');
  motor('','2023-08-17 11:18','今年有人拿扇子来换三碗面。我小时候可没这么大方，拎着跑一路才换一勺蒜泥。');

  const print=page('ndlPrint','press','剪下角上的碗，明晚三个人一起去','向晚','2012-06-16 08:26',
    '六月十七日南门夜市。今晚的报纸翻到吃喝版，右下角沿着一圈小剪刀剪下来。图样上印着「吃三碗，再送一碗」。只收原报的红圈，屏幕上的缩印样留着认路。',{
      board:'晚报便民',tags:'南门夜市 吃三碗 再送一碗 优惠券 剪报 券 团购 花碗 面摊 夜宵 夜市时间',
      detail:'周末吃喝　南门夜市小摊联办\n六月十七日晚六点至九点，右首第一家面摊，认蓝布檐。三人同桌，一桌一券。印样只登上半格，底下的小字请看纸报。\n上期两只旧收音机已找到买家，请勿再来电。'});
  print(pin,'2012-06-16 08:59','复印店问一句，打个彩色的一样有红圈，能收么？我想给明早上班的人留一份。');
  print('','2012-06-16 09:04','别开机器啦。报亭里给夜班留了一捆，拿实物来，里头有个花样得自己挑。');
  print('三块五','2012-06-16 10:07','要先看背面的球赛，别把后半场剪走。');
  print('鞋底朝天','2012-06-16 11:14','完了我只留上半格，下面那几行当剪刀画的花边裁掉了。');
  print('','2012-06-16 11:25','上半格？印好了？');
  print('鞋底朝天','2012-06-16 11:33','我剪你网上这张。想贴在学生的接力表上，饭后还得练两棒。');
  print(rack,'2012-06-17 16:42','门口挂灯笼的地方贴了三张样子，瞧准了再选，回头吃完了我给你们拿报纸包。',[['ndlGroup','隔壁店里已经有人凑齐了']]);

  const group=page('ndlGroup','forum','团购面条，三人一桌，有原报','打孔纸','2012-06-16 18:35',
    '明天六点半。前回跟我一块儿吃的几位还上这里吗？报纸我买了，整版都拿过来。招呼一声就行，不用给店里打电话，谁来了谁自个儿掏饭钱。',{
      board:'本地茶馆',tags:'南门夜市 面摊 团购 团够 团购帖 拼单 拼桌 拼饭 凑单 约饭 拼团 优惠券 老街',
      links:[['ndlPrint','晚报的原话'],['ndlList','五年前头一次叫面']]});
  group(fan,'2012-06-16 18:41','好。修表的今晚就关了门，他那块地方我借来摆张桌子，风扇正好吹得着。');
  group('白线手套','2012-06-16 19:12','这班轮到我了，六点半能去。你那儿还有给纸钻眼的么？想借一件，给我腰带上打个洞。');
  group('','2012-06-16 19:26','这钳子合不拢你那牛皮。去南门洞里找修鞋的借。');
  group('','2012-06-17 15:14','谁路过我店，麻烦带话给楼上小毛头。橘红纸点两颗，给他的黑猫借作眼珠，装在门上那只小信封里。');
  group(rack,'2012-06-17 17:52','昨天那三张菜单怎么都打了眼？第一张有个字正好少一点，凉面快变成京面了。');
  group('','2012-06-17 18:06','要到京还多一笔呢。你眨眨眼，把剩下那个点也甩出去。');
  group(fan,'2012-06-17 18:57','券找回来了，在鞋底下。鞋底全是红的，我站着吃得了，白手套，把空位上那捆报收一收。');
  group('白线手套','2012-06-17 20:18','人都坐齐了我才照的。别说我多端一碗，问问他们谁手快先搁上来的。',[['ndlSnap','一张四方桌，四只碗']]);

  const snap=page('ndlSnap','pic','桌子四角各有一碗，哪角归我','白线手套','2012-06-17 20:08',
    '正好赶上六点半。头一个人把报纸摊一桌，我把讲义搁在空位上，才端上来就拍了两张。回来翻到这张，问旁边那两个，答得整整齐齐，都说「你拿右边」。',{
      tags:'团购 夜市 面摊 旧照片 四只碗 第四碗 吃面 碗底 南门 蓝棚子 2012',
      detail:'南门夜市　修表摊借来的方桌。上传时把照片转过一回，桌边搁着一摞讲义，书名压到底下，只露出打过孔的边。',
      links:[['ndlGroup','这一桌怎么凑起来的']]});
  snap(fan,'2012-06-17 20:26','你右手那只。我要的凉面拌过了，旁边还有一块没拌进去的酱。');
  snap('','2012-06-17 20:32','现在这张我又转回来了，我右手还在右边吗？');
  snap(pin,'2012-06-17 20:34','挨着讲义那只先别动。那一叠今儿刚穿的线，汤汁滴一点我都得给人重做。');
  snap(rack,'2012-06-17 20:51','我一手端俩，离我最近那只反扣着，上面露白的地方刚贴过价签。');
  snap('三块五','2012-06-18 07:57','这也能照着报亭？最角上两根绳子，拴的是我借你们挂灯的那截铁丝。');
  snap('','2015-09-04 18:59','晚报想借去登，我说行，碗以外的帮我裁了。那捆讲义上还有学生写的名字。');

  const column=page('ndlColumn','press','三个人叫了四碗面，最慢的吃两碗？','向晚','2015-09-05 07:12',
    '读者饭桌小记。二〇一二年南门，三个人合点三碗面，凭晚报一角再添一碗。寄来剪报的读者记得，最后那份得等大伙吃完才下锅。桌角这只，是给谁留的？',{
      board:'旧城滋味',tags:'夜市 团购 面摊 拼单 三碗送一碗 买三送一 第四碗面 再送一碗 送面 面券 凉面',
      links:[['ndlSnap','原照在这里，发照片的人准许晚报取中间这块'],['ndlPrint','周末吃喝版的缩印样']]});
  column('三块五','2015-09-05 07:29','报上怎么只剩两个蓝圈？昨天还看见桌角搁了捆纸。');
  column('','2015-09-05 07:37','纸上有名字。约好只用中间，挪到页边又被骑缝吃进去一点。');
  column('三号机','2015-09-05 08:14','最慢的吃两碗？上回我打一盘下来，只剩一碗凉面。见到面条就是凉的，谁敢叫第二碗啊。',[['arcNew-2','过了饭点那一盘']]);
  column(pin,'2015-09-05 09:04','我吃得慢。可我们店那会儿有一只花碗，刚好装一把零钱。我记得是夜市回来的那天多出来的。');
  column('拄伞过街','2015-09-05 10:28','剪报是我捎去的。我大概把隔壁摊等馄饨下锅那段也记进去了。碗有四只，总记得还吃过一碗。');
  column('白线手套','2015-09-05 12:21','送到桌上那会儿我正低头装腰带扣。我倒想问问我边上两个，为什么那天腰带松了一格。');
  column('','2015-09-05 12:40','给我留张没剪的券吧。报社装订的吃喝版少一角，问了一圈，还没人肯认是哪一桌吃的。');

  const sign=page('ndlSign','press','南门口那家面摊，叫「再来一碗」吗','向晚','2017-08-17 09:12',
    '昨晚请人看了招牌，写的是「就这家」。翻到头一回排的小广告，我又有点拿不准。那年叔叔只叫登四个字。二〇一二年夜市送的那碗，也差不多四个字。来认店名的请顺便认认当年的券。',{
      board:'街巷问答',tags:'南门口卖面的叫什么 南门卖面 南门面摊 就这家 就这佳 再来一碗 店名 招牌 夜市 团购 面条 旧广告 向晚',
      links:[['hutmap-4','昨晚托人看的招牌'],['hutdusk','头一次排的小广告'],['ndlColumn','还有人说送的是第四碗面']]});
  sign('卷边地图','2017-08-17 09:27','我就知道你第二天还得来问。照样写，「就这家」。从门洞往外走，路右首。',[['hutmap-5','我昨天担保过的']]);
  sign(rack,'2017-08-17 09:45','新木头照着旧木头写的。两块合在一起六个字，一块在我家，一块在摊上。');
  sign(pin,'2017-08-17 10:08','我倒存着半张，剪到「再送一碗」正下边。日子没剪掉，还是六月十七。',[['ndlPrint','跟网上这张一样长']]);
  sign(fan,'2017-08-17 10:24','老摊檐子蓝的，剪报上一只红圈。贴在碗底那张白纸，我拿来粘过扇子上头的开关。');
  sign('','2017-08-17 10:40','筷子笼，能不能再替我问问你爸，〇八年那十月他来过报社吗？');
  sign(rack,'2017-08-17 13:58','他翻了半天月历，问我那年十月是不是又该换煤气。我妈说当时还烧煤球。没问出来。');
  sign('','2017-08-17 14:06','那封小广告还得搁在「没填店名」的夹子里。先把现在的招牌记下来。「就这家」，这回我没写错。');

  const bottom=page('ndlBottom','press','台扇底座里找出一张南门面券',fan,'2021-07-09 19:22',
    '是我家旧摊上那台。收起来时我姐拿废报把底座包严实，最里面垫的是吃喝版。打开看见红圈，圈下面还折进去两行小字。你们说的再送一碗，在这儿。',{
      board:'读者送来',tags:'南门面券 优惠券 花碗 再送一碗 团购券 夜市 拼单 买三送一 第四碗 送碗 风扇 旧晚报 优惠卷',
      detail:'栖川晚报　2012 年 6 月 16 日　周末吃喝　原件借展\n六月十七日晚六点至九点，南门夜市蓝布檐，三人同桌，一桌一券。凭此红圈，吃三碗，再送一碗。\n下沿有两道旧折痕。凭券期已过，留在这里给认得它的人看一眼。',
      links:[['ndlSign-4','四年前还只记得开关上的那张白纸'],['ndlColumn','有人记得慢的吃两碗'],['ndlFan-6','上午拆的底座']]});
  bottom(pin,'2021-07-09 19:46','圈边上几枚小剪刀，我的纸上也有。你这一张露出来的地方多，拉到头别撕了。');
  bottom('向晚','2021-07-09 20:01','我留个全张。底下有一只红柿子，两片叶子搭在边上，看着很像碗里漂着点葱。');
  bottom('','2021-07-09 20:19','扇叶倒没伤着。试过两档，风也大，得带去摊上给大伙吹吹。');
  bottom(rack,'2021-07-09 20:58','带会响的那台来。摇头到我这边，咯噔一下，我趁那会儿把头抬高一点，上头一绺头发就吹干了。');
  bottom('三块五','2021-07-10 08:05','六点开卖那天我还卖出去十七张，隔天找我退一张，说包回去那只口子上有条黑线。');
  bottom('','2021-07-10 08:22','报纸上的油墨。我拿湿布擦过，上面三笔，正好认出半个川。');
  bottom('向晚','2021-07-10 08:54','两行全看见了。给那位来信的读者也寄了一张，夹上他原来送来的半张，这回能把一顿饭吃完了。');

  const shelf=page('ndlShelf','forum','南门蓝棚底下，今晚谁把碗带回家','筷子笼','2023-08-17 15:04',
    '柜门一开，九只样碗横竖各三排。我妈不让端出去，说白瓷容易磕坏。好吧，把碗上的花样先搬来，挑一只印在拼桌单上。哪家去过的，回来讲讲当时用它盛了什么。',{
      board:'本地茶馆',tags:'南门夜市 花碗 拼桌单 面碗 赠碗 夜市拼单 团购 纪念碗 蓝布檐',
      links:[['ndlGroup','打孔纸那回凑的一桌'],['ndlSnap-4','刚端上桌的模样'],['ndlList','第一桌只送了黄瓜']]});
  shelf('白线手套','2023-08-17 15:18','我们说好了，仨人轮流领。第一只在打孔纸手里，我是第三个。后来第二回没赶上，替补的那位自己带着碗来了。');
  shelf(pin,'2023-08-17 15:27','那只装过零钱。换了小店以后装圆纸片，去年让小侄女拿走，搁在窗台上给鸟喝水。');
  shelf(fan,'2023-08-17 15:36','第二回去就没这活动啦。我自个儿掏钱买一只，后来装螺丝。有天听见里面叮当响，拿起来一看，存钱的那位还往我这里投。');
  shelf('','2023-08-17 15:44','投进去那枚是我掉的垫圈！你们柜里收了十个，我爸说我丢了十个，好好的扇叶从此穿上一串项链。');
  shelf('向晚','2023-08-17 15:51','给我留一张桌单夹在剪报旁边。有人再问我哪一家，这回我知道往哪儿领了。',[['hutmap-4','给我认过招牌的朋友']]);

  const stall=page('ndlMarket','press','就这家 · 南门夜市拼桌，三人凭一券',rack,'2023-08-17 16:05',
    '打孔纸和风扇二档又来占桌，还缺你。先挑自己爱吃的，再把另外两碗配好。今晚照老样子玩一回，收下三人单，照着当年那张报纸给你添一碗。',{
      board:'老街夜市',tags:'南门卖面的 南门卖面 南门口卖面 南门面摊 南门夜市 南门夜巿 夜市时间 吃面 面条 就这家 再送一碗 点面 团购 团够 团构 团构帖 团购券 团购帖 团够帖 团购贴 拼单 拼桌 拼桌面 拼卓 组团 拼团 凑单 夜宵 晚饭 点菜 配菜 面馆 优惠券 优惠卷',
      detail:'栖川晚报　夜市摊前　八月十七日\n夜市时间　傍晚六点到九点。蓝棚底下右手边第一桌。三样面、三样浇头，各上一份。各人挑一种面、一种浇头，谁都别漏。\n这回用的是八月十七日的拼桌单。旧券给你对照，剪过的小角搁旁边，别把真报纸剪了。',
      links:[['ndlList','从一碟黄瓜开始'],['ndlBottom','展开当年的券'],['ndlShelf','谁领了上一桌的那只'],['cnrDesk','晚报还收这些过了期的小广告']]});
  stall(pin,'2023-08-17 16:16','吃点热乎的，汤面、拌面都好。酱蛋让给别人。我中午连着剥了两个，舍不得放，一人把俩都吃了。');
  stall(fan,'2023-08-17 16:20','细的总往筷子底下跑，我就要宽的或凉的。菇不要，借我那个扇子别压着我这张菜单。');
  stall('白线手套','2023-08-17 16:37','我头回上网叫面，坐的也是这张桌。今晚上工，先不占位了，筷子笼，给他们也切一碟黄瓜吧。',[['ndlList-4','当时冲着它去的']]);
  stall('','2023-08-17 16:42','头尾摘了，剩下的全切。我在桌边加三个小牌子，调换的时候，把人家的牌子也看一眼。');
  stall('卷边地图','2023-08-17 17:04','刚替你在夜市图上补了这三个字。隔壁摊主说看完图他也不知道怎么走，走到哪儿，手往下一指，就这家。',[['ndlSign-1','六年前的同一个问题']]);
  stall('','2023-08-17 18:01','开锅！收好自己的那只，桌子底下还有风扇二档的脚，别打着。');

  const ink='#322840',plum='#623643',red='#c44131',rust='#943b2b',orange='#ee7336',apricot='#f5ae54',
    gold='#ffd570',white='#fffbe0',china='#f4e9c0',shade='#c7a97c',clay='#c58453',coffee='#834835',
    mint='#8cd0ba',jade='#298675',pine='#175251',navy='#234371',lake='#3575a2',sky='#86c6d2',
    cream='#ffedaa',pale='#afcc5b',grass='#5a8c46',pink='#e59287';
  function breeze(g,x,y,r){
    const {dot:d,line:l}=g;
    d(x,y,r,r,ink);d(x,y,r-1,r-1,mint);d(x,y,r-2,r-2,pine);
    for(let n=0;n<3;n++){
      const a=n*Math.PI*2/3;
      const X=Math.round(x+Math.cos(a)*r*.53),Y=Math.round(y+Math.sin(a)*r*.53);
      d(X,Y,Math.round(.27*r),Math.round(.28*r),ink);d(X,Y,Math.round(.23*r),Math.round(.22*r),apricot);
      l(x,y,X,Y,gold,2);
    }
    d(x,y,3,3,ink);d(x,y,2,2,white);
  }
  const portraits=[
    ({line:l,box:b})=>{for(const [x,h] of [[7,24],[12,21],[19,17],[24,20]]){
      b(x-1,28-h,3,h,ink);b(x,29-h,1,h-2,china);l(x,29-h,x,34-h,x<18?red:jade);
    }},
    ({line:l,box:b})=>{
      for(let i=0;i<4;i++)l(10+i*4,12,8+i*5,2+(i*3%4),coffee,2);
      b(6,10,20,18,ink);b(7,11,18,16,pine);b(8,12,15,14,jade);
      for(let i=8;i<24;i+=4)b(i,12,1,14,mint);
      for(const i of [13,22])b(7,i,18,2,apricot)
    },
    ({dot:d,box:b})=>{b(4,4,24,24,ink);b(5,5,22,22,china);d(15,18,8,8,apricot);d(15,18,5,5,red);
      b(6,18,20,8,navy);for(let i=7;i<25;i+=4)b(i,19,2,6,sky);b(7,7,5,3,jade);b(20,7,5,3,jade)},
    ({dot:d,box:b})=>{b(3,4,26,24,navy);b(4,5,24,22,white);
      for(let y=7;y<26;y+=4){b(6,y,2,2,lake);b(24,y,2,2,lake);b(10,y,10-y%5,1,plum)}
      d(21,22,4,4,red);d(21,22,2,2,cream)},
    ({line:l,dot:d,box:b})=>{l(5,6,13,15,ink,4);l(5,16,13,12,ink,4);l(13,15,19,27,red,4);l(14,13,26,20,rust,4);
      d(15,15,5,5,ink);d(15,15,3,3,pink);d(15,15,1,1,ink);b(12,7,13,3,cream)},
    ({box:b,dot:d})=>{d(16,20,9,8,navy);d(16,20,8,7,white);d(16,10,7,6,navy);d(16,10,6,5,white);
      for(const x of [13,18])b(x,8,2,2,ink);b(15,11,5,2,orange);b(8,14,16,3,red);b(18,17,4,7,red);b(13,20,2,2,ink)},
    g=>breeze(g,16,15,12),
    ({dot:d,line:l,box:b})=>{d(16,16,13,13,ink);d(16,16,12,12,jade);d(16,16,9,9,white);d(16,16,6,6,pine);
      l(16,16,21,10,apricot,2);b(20,5,2,3,red);b(11,5,2,3,china);b(6,11,2,2,china)},
    g=>{g.box(13,14,7,14,ink);g.box(14,17,4,9,jade);g.box(6,26,21,3,ink);g.box(8,25,16,2,mint);breeze(g,16,12,10)}
  ];
  [rack,pin,fan].forEach((name,k)=>Q.people[name].avatars.forEach((label,j)=>Q.portrait(label.slice(5),portraits[k*3+j])));

  const guests=['你',pin,fan],orders=['这碗听你的。','不吃凉面，酱蛋留给别人。','夹不住细面，不要菇。'];
  const bases=['细汤面','宽拌面','荞麦凉面'],tops=['酱蛋','双菇','笋尖'];
  const rims=['海蓝','竹青','胭脂'],flowers=['红柿','螺蛳','竹叶'];
  const glazes=[[navy,lake,sky],[pine,jade,mint],[plum,red,pink]];
  const dish=(s,i)=>bases[s.base[i]]+'配'+tops[s.top[i]];
  const design=s=>rims[s.rim]+'边'+flowers[s.flower]+'碗';
  const dishTip=['细面刚捞的。你把碗端远些，我的眼镜已经白了一片。','宽面拌匀了，碗沿底下那口酱，给你刮了两遍。','明明等的人不怕面凉，叫声「好了」，倒是你第一个来拿。'];
  const replies=['酱蛋上那一道印是筷子压的。我爸帮你挑了一只，夹了老半天才舍得往碗里放。','这两只蘑菇上头的花是我刻的，大的像把剪刀，小的像我妈缝衣服用的小线轴。','笋尖刚好有个弯，像我妈在点菜单上画的勾。'];
  function timber(g,w,h){
    const {box:b,line:l}=g;
    b(0,0,w,h,coffee);
    for(let i=0;i<w;i+=26){
      b(i,0,25,h,i%3===0?'#b96b46':'#c47949');b(i+2,0,1,h,clay);
      for(let j=0;j<h;j+=17){
        const x=i+4+(i*7+j*13)%15;
        l(x,j+2,x+1,j+10,i%2===0?'#aa6146':shade);
      }
    }
  }
  function pickle(g,x,y){
    const {dot:d,line:l}=g;
    d(x,y+2,13,8,coffee);d(x,y,13,8,navy);d(x,y-1,12,7,china);d(x,y-1,10,5,jade);
    for(let i=0;i<5;i++)l(x-8+i*3,y-4+i%3,x-5+i*3,y+1+i%3,pale,2);
    l(x-6,y-1,x+5,y-3,cream);
  }
  // 俯视桌面。面条粗细、汤色和浇头随每一笔调换重画。
  function bowl(g,x,y,base,top,back=false){
    const {box:b,dot:d,line:l,wire:w,poly:p}=g;
    d(x+2,y+5,28,22,'#6f3a38');d(x,y+3,28,23,ink);d(x,y+3,27,22,sky);
    d(x,y,29,24,ink);d(x,y,28,23,white);d(x,y,26,21,navy);d(x,y,25,20,china);
    if(back){
      d(x,y-1,23,18,white);d(x,y-3,13,10,lake);d(x,y-4,12,9,white);
      d(x,y-4,10,7,navy);d(x,y-4,9,6,china);b(x-4,y-8,9,7,red);b(x-3,y-7,7,5,white);
      b(x-2,y-6,4,1,rust);b(x-2,y-4,5,1,rust);return;
    }
    d(x,y,24,19,[coffee,rust,pine][base]);d(x,y,23,18,[clay,'#b96c34','#9b714f'][base]);
    const thick=base===1;
    for(let i=0;i<(thick?5:9);i++){
      const v=thick?i*6-12:i*3-13,z=19-Math.floor(v*v/18);
      const bend=i%2?3:-3,c=base===2?shade:gold;
      if(thick){
        w(x-z,y+v+2,x+z,y+v+2,bend,apricot);
        w(x-z,y+v+1,x+z,y+v+1,bend,cream);
      }
      w(x-z,y+v,x+z,y+v,bend,c);
      w(x-z,y+v-1,x+z,y+v-1,bend,thick?white:base===2?china:cream);
    }
    for(let i=0;i<3;i++){
      const left=x-17+i*4;
      l(left,y+5,left+5,y-7,pine,3);l(left,y+5,left+5,y-7,base===2?mint:pale,2);
    }
    if(top===0){
      for(const [dx,dy] of [[1,-5],[10,3]]){
        d(x+dx,y+dy+1,8,7,coffee);d(x+dx,y+dy,8,7,rust);d(x+dx,y+dy,7,6,white);
        d(x+dx,y+dy,4,4,orange);d(x+dx-1,y+dy-1,2,2,gold);
      }
    }else if(top===1){
      for(const [dx,dy] of [[-2,-5],[10,3]]){
        l(x+dx,y+dy,x+dx-2,y+dy+7,ink,5);l(x+dx+1,y+dy+2,x+dx-1,y+dy+7,china,3);
        d(x+dx,y+dy,8,6,ink);d(x+dx,y+dy,7,5,coffee);d(x+dx,y+dy-1,6,3,clay);
        l(x+dx-2,y+dy-3,x+dx+2,y+dy+1,china);l(x+dx+2,y+dy-3,x+dx-2,y+dy+1,white);
      }
    }else{
      for(let i=0;i<3;i++){
        const X=x-6+7*i,Y=y+4+i;
        p(coffee,[X-1,Y,X+10,Y-14,X+6,Y+5]);
        p(gold,[X,Y,X+9,Y-12,X+5,Y+4]);l(X+3,Y-3,X+7,Y-9,white);
        l(X+2,Y-2,X+5,Y,apricot);
      }
    }
    for(const [dx,dy] of [[-10,8],[-5,10],[1,13],[13,-10],[10,-12],[16,-6],[6,11]]){
      b(x+dx,y+dy,3,2,pine);b(x+dx,y+dy,2,1,pale);
    }
  }
  function painting(g,flower,x,y){
    const {line:l,dot:d,box:b,poly:p}=g;
    if(flower===0){
      d(x,y+1,15,11,rust);d(x,y,15,11,red);d(x-3,y-2,12,8,orange);
      d(x-7,y-3,3,2,cream);l(x-1,y-6,x+3,y-15,pine,2);
      p(pine,[x-1,y-9,x-13,y-13,x-6,y-7,x-10,y-4,x+1,y-6,x+10,y-5,x+4,y-8,x+13,y-12]);
      l(x-9,y-11,x-2,y-8,grass);l(x+4,y-9,x+8,y-10,pale);
    }else if(flower===1){
      p(navy,[x-18,y+7,x-7,y-9,x+8,y-10,x+13,y-4,x+9,y+9]);
      d(x+1,y-1,12,11,navy);d(x+1,y-1,10,9,lake);d(x+1,y-1,8,7,sky);d(x+1,y-1,6,5,navy);
      d(x+1,y-1,4,3,mint);d(x+1,y-1,2,2,navy);
      d(x+11,y+5,6,6,navy);d(x+11,y+5,4,4,china);d(x+10,y+5,3,3,jade);
      for(let i=0;i<3;i++)b(x-14+i*4,y+9+i%2,2,2,lake);
    }else{
      l(x-15,y+9,x+11,y-9,pine,2);l(x-6,y+2,x-14,y-7,pine,2);l(x,y-2,x+8,y+6,jade);
      for(const [dx,dy,u,v] of [[-10,-1,-17,-13],[-4,1,-5,-14],[1,-3,16,-13],[4,-4,18,2],[-8,6,9,12]]){
        p(jade,[x+dx,y+dy,x+u,y+v,x+(dx+u)/2+3,y+(dy+v)/2+3]);
        l(x+dx,y+dy,x+u,y+v,grass);l(x+dx,y+dy,x+(dx+u)/2+2,y+(dy+v)/2+1,pine);
      }
    }
  }
  function present(g,rim,flower){
    const {line:l,box:b,poly:p,dot:d}=g,[low,mid,high]=glazes[rim];
    timber(g,168,94);
    p(ink,[13,8,155,4,161,83,19,88]);p(china,[12,7,154,3,159,81,18,86]);
    for(let j=0;j<12;j++){l(23,15+j*5,62,13+j*5,shade);l(121,14+j*5,145,13+j*5,shade)}
    for(let j=0;j<4;j++)b(26+j*7,15,5,8,coffee);
    for(let i=0;i<2;i++){l(120+i*7,12,138+i*7,78,ink,3);l(120+i*7,12,138+i*7,78,red,2);l(120+i*7,12,123+i*7,23,gold)}
    d(83,73,46,8,coffee);d(82,70,22,7,ink);d(82,69,21,6,mid);
    p(ink,[33,25,131,25,122,49,111,63,96,72,67,72,53,63,42,49]);
    p(low,[35,25,129,25,120,49,109,62,95,70,68,70,54,62,44,48]);
    p(high,[36,25,127,25,119,48,109,60,94,68,70,68,56,60,45,47]);
    p(china,[37,24,126,24,115,48,106,59,94,65,72,65,58,59,47,46]);
    d(82,26,49,13,ink);d(82,26,48,12,low);d(82,26,46,10,white);d(82,26,43,8,mid);d(82,27,42,7,shade);
    d(82,29,36,5,china);d(82,30,22,3,white);l(52,24,65,21,white);
    painting(g,flower,82,51);
    for(const x of [53,107]){d(x,46,3,3,mid);d(x,46,1,1,white);d(x+3,51,1,1,low)}
    b(24,61,13,14,rust);b(25,62,11,12,white);b(27,64,7,2,rust);b(30,64,1,8,rust);b(27,68,7,1,rust);
  }
  function photo(g,open){
    const {box:b,line:l,dot:d,wire:w}=g;
    timber(g,244,134);
    b(0,0,244,23,navy);for(let j=0;j<9;j++){b(j*28,0,25,15,j%2?lake:sky);d(j*28+12,15,12,7,j%2?lake:sky)}
    w(0,13,244,12,16,ink);
    for(const x of [12,51,101,147,195,234]){
      const y=Math.round(27-(x-123)*(x-123)/1060);
      l(x,y,x,y+5,ink);d(x,y+5,4,5,orange);d(x,y+5,3,4,gold);b(x-1,y+2,2,4,white);
    }
    b(38,35,165,96,plum);b(36,33,165,96,pine);b(38,35,161,92,jade);
    for(let j=0;j<8;j++)b(40+20*j,35,3,92,'#358e7c');
    for(let i=0;i<3;i++)b(177,72+i*9,50,6,china);
    for(let i=0;i<5;i++)d(181+10*i,75,1,1,navy);
    bowl(g,83,57,0,0);bowl(g,72,105,2,2);
    bowl(g,155,57,1,1);bowl(g,166,104,0,0,true);
    pickle(g,118,79);
    if(!open){
      b(158,91,83,39,cream);b(160,93,79,35,china);
      for(let i=0;i<5;i++){b(187,97+i*6,46,2,coffee);b(164,97+i*6,18,2,clay)}
    }else{
      b(205,88,33,41,rust);b(206,89,31,39,china);d(221,107,12,12,red);d(221,107,11,11,white);
      d(221,107,8,8,orange);l(219,99,225,94,pine,2);
    }
    for(const x of [18,24,107,114]){
      const y=x>90?87:52;l(x,y,x+10,y+44,ink,3);l(x,y,x+10,y+44,cream,2);l(x,y,x+2,y+10,red,2);
    }
  }
  function draw(c){
    const [kind,U,V]=c.dataset.ndl.split('/'),u=Number(U),v=Number(V);
    if(kind==='photo')return photo(art(c,244,134),u);
    if(kind==='gift')return present(art(c,168,94),u,v);
    if(kind==='seal'){
      const g=art(c,48,38);g.box(0,0,48,38,white);painting(g,u,24,20);return;
    }
    const g=art(c,94,74);
    timber(g,94,74);g.box(8,4,76,66,pine);g.box(9,5,74,64,jade);
    for(let k=10;k<83;k+=5)g.box(k,7,1,60,'#47947e');
    for(const x of [76,81]){
      g.line(x-3,6,x+2,65,ink,3);g.line(x-3,6,x+2,65,cream,2);g.line(x-3,6,x-2,22,red,2);
    }
    bowl(g,40,36,u,v);
  }
  Q.covers.ndlSnap=()=>Q.coverCanvas('data-ndl="photo/0"',244,134);


  const index=v=>Number.isInteger(v)&&v>=0&&v<=2;
  const permutation=v=>Array.isArray(v)&&v.length===3&&v.every(index)&&new Set(v).size===3;
  const same=(x,y)=>x.rim===y.rim&&x.flower===y.flower;
  const copy=x=>({base:x.base.slice(),top:x.top.slice(),rim:x.rim,flower:x.flower});
  function trouble(s){
    if(s.base[1]===2)return [1,'打孔纸　「能不能给我留碗热的？凉面端去另一边吧。」'];
    if(s.top[1]===0)return [1,'打孔纸　「今天已经剥了两个！拿我这只蛋跟人家的菇或者笋尖换一换。」'];
    if(s.base[2]===0)return [2,'风扇二档　「我这双筷子打滑，细汤面全滑回锅里啦。换成宽的或凉的吧。」'];
    if(s.top[2]===1)return [2,'风扇二档　「菇送给喜欢的吃。我拿它跟人家换酱蛋或者笋尖。」'];
    return null;
  }
  function read(){
    const x=S.tasks.ndl||{},cards=[];
    if(Array.isArray(x.cards))for(const item of x.cards){
      if(cards.length===9)break;
      if(item&&permutation(item.base)&&permutation(item.top)&&index(item.flower)&&index(item.rim)
        &&!trouble(item)&&!cards.some(y=>same(y,item)))cards.push({...copy(item),day:Q.recordedDay(item.day)});
    }
    return {base:permutation(x.base)?x.base.slice():[1,2,0],top:permutation(x.top)?x.top.slice():[2,0,1],
      seat:index(x.seat)?x.seat:0,claim:index(x.claim)?x.claim:-1,
      rim:index(x.rim)?x.rim:0,flower:index(x.flower)?x.flower:0,
      open:x.open===true,peek:x.peek===true,cards,done:cards.length>0,noteDay:cards.length?Q.recordedDay(x.noteDay):undefined};
  }
  const row=(...nodes)=>'<div class="ndlRow">'+nodes.join('')+'</div>';
  const image=(kind,txt,w,h)=>'<canvas data-ndl="'+kind+'" width="'+w+'" height="'+h+'" role="img" aria-label="'+txt+'"></canvas>';
  const gift=s=>image('gift/'+s.rim+'/'+s.flower,'旧报纸上摆着一只'+design(s),168,94);
  // 左边是赠碗，右边是自己那份。只认柜里摆在最上面的桌单，试配不改相册。
  const keptOrder=()=>!S.guest&&!Q.practicing()?read().cards[0]:null;
  Q.noodleGift=()=>{const card=keptOrder();return card&&design(card)};
  Q.noodlePrint=()=>{
    const card=keptOrder();
    if(!card)return;
    const g=art(null,238,94),{box:b,line:l,dot:d}=g;
    timber(g,238,94);
    present(g,card.rim,card.flower);
    d(199,44,35,30,coffee);d(199,42,35,30,ink);d(199,42,34,29,cream);
    for(let i=0;i<12;i++)b(172+i*5,42,2,1,clay);
    bowl(g,198,40,card.base[0],card.top[0]);
    pickle(g,179,78);
    l(207,77,226,84,ink,3);l(207,77,226,84,china,2);
    d(205,77,8,5,ink);d(205,76,8,5,white);d(205,76,6,3,sky);d(204,76,5,2,china);
    for(let i=0;i<3;i++)b(168+i*3,7-i%2,2,2,mint);
    g.c.dataset.caption=design(card)+' · '+dish(card,0);
    return g.c
  };
  const seal=i=>image('seal/'+i,flowers[i]+'印花',48,38);
  const meal=(s,i)=>image('dish/'+s.base[i]+'/'+s.top[i],dish(s,i),94,74);
  // 座牌和样碗的内容只取自上面的固定菜单和画布，存档只保存数字序号。
  const btn=(act,title,val='',active=null,style='ndlPick',more='')=>
    '<button type="button" class="'+style+'" data-act="ndl'+act+'" data-val="'+Q.esc(val)+'" '+
    (active===null?'':'aria-pressed="'+active+'" ')+more+'>'+title+'</button>';
  const back=()=>a('ndlMarket','去南门拼一桌');
  function coupon(s,atDesk=false){
    const open=S.guest||s.open;
    return '<div class="ndlCut"><div class="ndlPrint">'+
      '<small>栖川晚报　·　周末吃喝　／　2012.06.16</small>'+
      '<div class="ndlHead">吃三碗　再送一碗</div><div>南门蓝棚　十七日晚　凭红圈入座</div>'+
      (open?'<div class="ndlFold">三人同桌点面三碗，赠<b>新花碗一只</b>，空碗包好带走。每桌限领一只，另加面照价。花样先到先挑，送完为止。<div class="ndlSeals">'+flowers.map((name,i)=>'<span>'+seal(i)+name+'</span>').join('')+'</div></div>':
        '<div class="ndlCrease">纸角卷到背后，下沿还藏着两行。</div>')+
      '</div>'+row(S.guest?'':btn('Fold',open?'沿旧印折回去':'展平券底两行','',open),atDesk?a('ndlBottom','查这张券的来历'):back())+'</div>';
  }
  function seePhoto(s){
    const open=S.guest||s.peek;
    return '<div class="ndlBox ndlPhoto">'+image('photo/'+Number(open),
      open?'夜市灯串下面，右下角的碗反扣，红印露在碗底':'方桌三碗面，第四只让报纸遮了半边',244,134)+
      '<div>'+(open?'白线手套　「相册里还夹了一张后拍的。我把报纸往边上推了推，右下角露了一只底。」':'右下角一大片，刚好被半张报纸盖住。')+'</div>'+
      row(S.guest?'':btn('Peek',open?'翻回头一张':'翻到收报纸那张','',open),a('ndlBottom','看留到今天的券'),back())+'</div>';
  }
  function table(s,editing){
    return '<div class="ndlTable" role="group" aria-label="三人桌座次">'+guests.map((who,i)=>{
      const order=['随你挑','不要凉面和蛋','不要细面和菇'][i];
      const inner='<b>'+who+'</b>'+meal(s,i)+'<span>'+dish(s,i)+'</span>'+(editing?'<em>'+order+'</em>':'');
      return editing?btn('Seat',inner,i,s.seat===i,'ndlSeat','aria-label="替'+who+'配面，现有'+dish(s,i)+'。'+orders[i]+'"'):'<div class="ndlSeat">'+inner+'</div>';
    }).join('')+'</div>';
  }
  function menu(s,group,things,kind){
    return '<div class="ndlLine" role="group" aria-label="'+group+'"><b>'+group+'</b>'+things.map((label,i)=>{
      const seat=(kind==='Base'?s.base:s.top).indexOf(i),chosen=s.seat===seat;
      return btn(kind,label+'<small>'+(chosen?'已选':'跟'+guests[seat]+'换')+'</small>',i,chosen);
    }).join('')+'</div>';
  }
  const claims=['另下第四碗面','包走一只空花碗','换下次用的面券'];
  function ticket(s){
    return '<div class="ndlTicket"><b>再送一碗　／　凭券请店家做哪件事？</b>'+
      row(...claims.map((label,i)=>btn('Claim',label,i,s.claim===i)),a('ndlSnap','对照桌角照片'))+'</div>';
  }
  function custom(s){
    return '<div class="ndlPreview"><div>'+gift(s)+'<b>'+design(s)+'</b></div><div>'+
      '<b>选碗边和碗花</b>'+row(...rims.map((label,i)=>btn('Rim',label+'边',i,s.rim===i)))+
      row(...flowers.map((label,i)=>btn('Flower',seal(i)+label,i,s.flower===i,'ndlPick ndlMotif')))+
      '<small>每个花色留一张桌单，同花同色就换上新单。</small></div></div>';
  }
  function desk(s){
    if(S.guest)return '<section class="ndlBox"><div class="ndlBar">南门三人桌　／　'+(s.done?'留在柜里的桌单':'摊头样单')+'</div>'+
      table(s.done?s.cards[0]:{base:[0,1,2],top:[0,1,2]},false)+coupon(s,true)+
      row(a('ndlShelf','看花碗的去处'),a('ndlSign','查摊名'))+'</section>';
    const ready=!trouble(s);
    return '<section class="ndlBox ndlWork">'+
      '<div class="ndlBar"><b>选座，换面和浇头</b><span>每样一份</span></div>'+
      table(s,true)+
      '<div class="ndlTip" role="status">'+(ready?'三碗都齐了，看看送的那一碗。':guests[s.seat]+'　'+orders[s.seat])+'</div>'+
      menu(s,'面',bases,'Base')+menu(s,'浇头',tops,'Top')+
      row(btn('Check','报单'),btn('Reset','重配'),s.done?a('ndlShelf','看已存的桌单'):'')+
      '<div class="ndlTicketArea">'+coupon(s,true)+ticket(s)+'</div>'+
      (s.claim===1?custom(s):'')+
      row(btn('Serve','开席，收下桌单','',null,'primary'),a('ndlList','翻翻头一回的拼单帖'),a('ndlSign','向晚问的招牌'))+'</section>';
  }
  function receipt(s){
    if(!s.done)return row(back(),a('ndlBottom','展开报纸上的红圈'));
    const card=s.cards[0];
    return '<section class="ndlBox ndlShelf"><div class="ndlBar"><b>南门夜市 · 8月17日拼桌</b><span>留单　'+Q.postDate(card.day)+'</span></div>'+
      '<div class="ndlReceipt">'+gift(card)+'<div><b>带回家　／　'+design(card)+'</b><div>筷子笼　「'+dishTip[card.base[0]]+replies[card.top[0]]+'」</div></div></div>'+
      table(card,false)+
      '<div class="ndlTalk">'+
      '打孔纸　「'+(card.top[1]===1?'蘑菇上头两个十字打得好齐。正好给我的传单做个对齐的记号。':'笋尖一层一层，连尖上那一圈都给我剥干净了。省得借隔壁的镊子。')+'」<br>'+
      '风扇二档　「'+(card.base[2]===2?'凉面一端来我就把风扇关了。打孔纸说他店里还有半条街的传单没捡回来。':'宽的好。我把筷子一合，能有半根面条露在外头。')+'」</div>'+
      (S.guest?'':row(...s.cards.map((v,i)=>btn('Recall',design(v),i,i===0)),btn('Edit','照这单再配一次')))+
      row(a('ndlColumn','看旧报新添的图说'),a('hutmap-4','把单子送到问路的小屋'),a('ndlList','十六年前的那张方桌'))+'</section>';
  }
  function visit(id,s){
    if(!s.done)return '';
    const item=s.cards[0];
    if(id==='ndlColumn')return '<div class="ndlBox ndlNote"><b>向晚补记　·　'+Q.postDate(s.noteDay)+'</b>'+
      '<div>南门那张券写的是三人吃面，送一只新碗。原照右下角那只碗底朝上，打孔纸后来带回店里装零钱。至于来信人想起的那份加面，我们没问出是哪一家的。</div>'+
      row(a('ndlBottom','修扇子时留下的整版'),a('ndlSnap-4','端碗的人怎么说'),a('ndlShelf','那晚拼桌的回条'))+'</div>';
    const notes={
      'hutmap-4':'向晚　「那晚的桌单我收到了。把『就这家』夹在地图边上，隔壁那张没署名的广告还单放。下次来，咱们就照这三个字找。」',
      'arcNew-2':'三号机　「这回我学乖了，桌单先翻过来看，最底下那行写着，另加面照价。」',
      ndlList:'筷子笼　「你那份'+dish(item,0)+'，我妈多切了半碟黄瓜。小勺还搁在老位置，围裙上给它单缝了一个兜。」',
      ndlBottom:fan+'　「你挑的'+design(item)+'我认得。'+[
        '我姐就爱这只。拿来装了三个真柿子，隔老远问我，数得清吗？',
        '我那只装螺丝，这只画螺蛳。回头别在我家门口喊，喊错一个字就得来帮我收拾半天。',
        '摊上风扇一开，旁边的竹帘跟着响，碗上这几片一动也不动。我爸拿笔添了条斜线，说有风了。'
      ][item.flower]+'」'
    };
    if(!notes[id])return '';
    const post=id==='hutmap-4'&&Q.hasEcho(id);
    return '<div class="ndlBox ndlSmall"'+(post?' data-echo-target':'')+'>'+gift(item)+'<div><small>8月17日拼桌　／　'+Q.postDate(item.day)+' 留单</small>'+
      (post?Q.replyMark(id):'')+'<div>'+notes[id]+'</div>'+
      a('ndlShelf','翻一翻拼桌单 · '+design(item))+'</div></div>';
  }
  function notice(words){
    const tip=paper.querySelector('.ndlTip');if(!tip)return;
    tip.textContent=words;
    const r=tip.getBoundingClientRect(),p=paper.getBoundingClientRect();
    if(r.bottom<p.top||r.top>p.bottom)notify(words);
  }
  function focusButton(kind,val='',show=false){
    const item=paper.querySelector('[data-act="ndl'+kind+'"][data-val="'+val+'"]');
    if(!item)return;
    item.focus({preventScroll:true});
    if(show)item.scrollIntoView({block:'nearest',inline:'nearest'});
  }
  function action(k,v,button){
    if(!k.startsWith('ndl'))return false;
    if(S.guest)return true;
    const id=here().id,s=read(),n=Number(v),kind=k.slice(3),focused=button===document.activeElement;
    let target=kind,val=v,show=false,msg='';
    if(id==='ndlSnap'&&kind==='Peek')s.peek=!s.peek;
    else if((id==='ndlBottom'||id==='ndlMarket')&&kind==='Fold')s.open=!s.open;
    else if(id==='ndlShelf'&&s.done&&kind==='Recall'&&Number.isInteger(n)&&n>=0&&n<s.cards.length){
      s.cards.unshift(...s.cards.splice(n,1));val=0;show=true;
    }else if(id==='ndlShelf'&&s.done&&kind==='Edit'){
      Object.assign(s,copy(s.cards[0]),{claim:1,seat:0});
      S.tasks.ndl=s;persist();go('ndlMarket');return true;
    }else if(id!=='ndlMarket')return true;
    else if(kind==='Seat'&&index(n)){
      s.seat=n;msg=guests[n]+'　'+orders[n];
    }else if((kind==='Base'||kind==='Top')&&index(n)){
      const arr=kind==='Base'?s.base:s.top,old=arr.indexOf(n),seat=s.seat;
      [arr[old],arr[seat]]=[arr[seat],arr[old]];
      msg=guests[seat]+'　'+dish(s,seat)+(old===seat?'。':'。'+guests[old]+'换到'+dish(s,old)+'。');
      if(!trouble(s))msg+='三碗都合口味了。';
    }else if(kind==='Reset'){
      Object.assign(s,{base:[1,2,0],top:[2,0,1],claim:-1,seat:0});
      msg='面和浇头放回原处。'+(s.done?'柜里的桌单还在。':'先挑自己爱吃的。');target='Seat';val=0;show=true;
    }else if(kind==='Check'||kind==='Serve'){
      const bad=trouble(s);
      if(bad){
        [s.seat,msg]=bad;target='Seat';val=s.seat;show=true;
      }else if(kind==='Check'){
        target='Claim';val=s.claim<0?0:s.claim;show=true;msg='都齐了。翻翻那张券，问店家要第四只碗吧。';
      }else if(s.claim!==1){
        msg=s.claim===0?'三碗都盛了面。看收拢报纸那张照片，右下角的碗怎么摆的？':
          s.claim===2?'过了当晚就不能用了。把券的下沿展平，看看能带什么回家。':'还没告诉店家第四碗要怎么给。展平券底再选。';
        target='Fold';val='';show=true;
      }else{
        s.noteDay??=Q.playerDay();
        s.cards=[{...copy(s),day:Q.playerDay()},...s.cards.filter(y=>!same(s,y))];s.done=true;
        const filed=window.QCWorld?.fileCoupon?.();
        S.tasks.ndl=s;persist();go('ndlShelf');
        notify(filed?'老板把旧券夹回账本，替你包好了花碗。':'桌单收好了，向晚把旧报上的图说也补上了。');return true;
      }
    }else if(kind==='Claim'&&index(n)){
      s.claim=n;
      msg=['除掉吃面的三个人，桌上只剩一捆讲义。要不先展平券底？','另有一只空碗。挑个喜欢的花样吧。','先看看纸角上那道红圈，哪天能用？'][n];
    }else if((kind==='Rim'||kind==='Flower')&&index(n)&&s.claim===1){
      s[kind==='Rim'?'rim':'flower']=n;
    }else return true;
    S.tasks.ndl=s;refresh();
    if(focused||show)focusButton(target,val,show);
    if(msg)notice(msg);
    return true;
  }
  function arrow(e){
    if(S.guest||e.ctrlKey||e.metaKey||e.altKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
    const button=e.target.closest('button[data-act^=ndl]');
    if(!button||!['ndlSeat','ndlBase','ndlTop','ndlClaim','ndlRim','ndlFlower','ndlRecall'].includes(button.dataset.act))return;
    const list=[...button.parentElement.querySelectorAll('[data-act="'+button.dataset.act+'"]')],i=list.indexOf(button);
    if(i<0||!list.length)return;
    e.preventDefault();
    const next=list[(i+list.length+(e.key==='ArrowLeft'?-1:1))%list.length];
    next.focus({preventScroll:true});next.click();
  }
  Q.echoPlace('向晚',t=>t.ndl?.done,'hutmap-4','向晚给南门地图别了一张拼桌单');
  Q.modules.push({
    block(r){
      switch(r.id){
        case 'ndlMarket':return desk(read());
        case 'ndlShelf':return receipt(read());
        case 'ndlSnap':return seePhoto(read());
        case 'ndlBottom':return '<section class="ndlBox">'+coupon(read())+'</section>'+visit(r.id,read());
        case 'ndlColumn':case 'ndlList':case 'arcNew-2':case 'hutmap-4':return visit(r.id,read());
        default:return '';
      }
    },
    action,
    hydrate(el){
      for(const c of el.querySelectorAll('canvas[data-ndl]'))draw(c);
      for(const node of el.querySelectorAll('.ndlWork,.ndlShelf'))node.addEventListener('keydown',arrow);
    }
  });
})();
