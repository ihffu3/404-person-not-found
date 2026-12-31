// 《借一场雨》  江面电台深夜剧场。档案按原帖时间挂接，后附链接单列。
(() => {
  'use strict';
  const add=(src,id,title)=>(Q.more[src]??=[]).push([id,title]);
  const post=(id,site,author,at,title,text,options)=>{
    Q.page(id,site,title,author,at,text,options);
    return (who,when,words,links=[])=>Q.reply(id,who||author,when,words,links);
  };
  add('weather-1','nctWall','琴房里贴号码的那位回话了');
  add('hutsoup-3','nctShow','锅边响到第七下，能播一出戏吗？');
  add('hutreed-4','nctWall','夹子旁边还贴着一张纸');
  add('hutwaves-5','nctList','夹过糖纸的那张深夜剧本');
  add('schedule','nctEdit','旧节目重做 · 今晚谁来下雨');
  add('radio','nctEdit','深夜剧场 · 借一场雨');
  add('nctWall','nctEdit','把这通电话配进夜宵摊');
  add('nctShow','nctEdit','给《借一场雨》配一回动静');
  add('nctClip','nctList','排字那天少看了半张纸');
  add('nctClip','nctEdit','拿值机单重做一遍');
  add('nctBack','nctLetter','有一位沾了醋的听众回信了');
  add('nctLetter','nctEdit','回到六格拟音台');

  Q.people['半勺醋']={id:'nctBowl',ico:'moon',sig:'虾皮，紫菜，葱花，最后才放我。',
    online:'收完两张折叠桌，洗围裙之前',hobby:'攒各家瓶盖，酱油厂的最多',
    friends:['石头汤','空车灯','七粒豆'],avatars:['2012 蓝边瓷勺','2015 一只卷起的围裙角','2020 竹筷撑起一把红伞']};
  Q.people['七粒豆']={id:'nctBean',ico:'mail',sig:'要用几粒，数好了还。',
    online:'进棚先关机，出棚先吃饭',hobby:'把响得好听的东西装进茶叶筒',
    friends:['半勺醋','修琴佬','电波糖'],avatars:['2014 铁皮月饼盒','2017 一畦豆苗','2021 旧海绵耳罩']};
  Q.people['空车灯']={id:'nctCab',ico:'pc',sig:'有事上车说，莫趴着窗说。',
    online:'交完车，隔壁面包店头一炉刚好',hobby:'记各条街第一扇亮灯的窗',
    friends:['半勺醋','雨檐','电波糖'],avatars:['2014 前挡风玻璃','2016 红色小灯','2021 熨平的坐垫套']};
  for(const [who,friend] of [['石头汤','半勺醋'],['修琴佬','七粒豆'],['电波糖','空车灯']]){
    const list=Q.people[who]?.friends;
    if(list&&!list.includes(friend))list.push(friend);
  }

  const bowl=post('nctBowl','home','半勺醋','2012-07-11 18:12','今天能把折叠桌搬出去吗',
    '替我妈包了四板小馄饨。她把靠窗那板往里一挪，我就知道又要问老天爷今晚让不让出摊。我从琴房跑回家，忘记把那张纸揭下来了。',{
      skin:'lemon',tags:'半勺醋 夜宵摊 馄饨 混沌 折叠桌 琴房 气象台电话 出摊',
      links:[['weather-1','电台已经有人问了']]});
  bowl('石头汤','2012-07-11 18:14','你大概跟我一样。一手拎着锅，另一手找得出钱，找不出个空位挠鼻子。');
  bowl('','2012-07-11 18:18','刚才拎着锅到琴房，另一只手握着听筒。人往回走，电话被我扯出半张桌。');
  bowl('修琴佬','2012-07-11 18:32','先开桌子。琴房还有一张矮凳，你妈坐得惯，临走一并捎上。');
  bowl('','2014-09-05 21:15','把前年那张纸交给电台了。问他们能不能让我妈演我妈，说人选早就定了。定的我。');
  bowl('空车灯','2015-01-12 04:47','昨儿上你这儿吃了一碗。戏里那句“汤要不要添”，你妈问得快得多。');
  bowl('','2020-06-20 01:19','摊子收了两年。折叠桌又架开了，给我妈切布。裤脚拆到一半，桌缝里掉出来个醋瓶盖。');

  const wall=post('nctWall','radio','半勺醋','2012-07-11 18:23','琴房那张气象台电话是我贴的',
    '回电波糖。家里电话坏了，我在楼下琴房借座机问夜里下不下雨。我妈推车卖宵夜，遇上下雨，折叠桌只开一张。问了好几天，索性把号码贴在座机边上。',{
      board:'晚潮短讯',tags:'气象台电话 气像台 气象局 天气预报 琴房号码 琴房电话 夜宵 馄饨 宵夜',
      links:[['weather-1','哪位把电话贴在琴房里了'],['nctBowl','锅还在我手上']]});
  wall('电波糖','2012-07-11 18:26','解决了。下面一行「两张」我照着念了，录音的小伙子还问两张什么，唱片吗。');
  wall('','2012-07-11 18:30','两张桌子！报的晴。今天两张都开。');
  wall('修琴佬','2012-07-11 18:36','电话不挪，纸往旁边挪一指。挡住一颗调铃声的钮了。');
  wall('九号窗','2012-07-11 18:42','借问今晚几点开？收衬衣耽搁了，菜场已经只剩葱。');
  wall('','2012-07-11 18:48','九点半。你把葱带来换一碗，挑葱白，葱绿我家案板上好大一堆。');
  wall('电波糖','2014-09-02 20:10','还记得你说过，报晴就开两张？这礼拜的深夜剧，想把电话搬到馄饨摊边上去。');
  wall('','2014-09-02 20:17','写吧。别念号码，嘴忙不过来。给我妈安个座，现实里她不肯坐。');

  const bean=post('nctBean','home','七粒豆','2014-09-04 16:55','我把声音全装进了饼干盒',
    '电台招人帮忙。人家问我有没有做过雨，我说做过，小时候和我弟两个嘴就够了。今天给我一张竹筛，问我还缺点啥。我看见食堂门口在拣黄豆。',{
      skin:'pixel',tags:'七粒豆 拟音 配音 竹筛 黄豆 黄豆雨 做雨 饼干盒',
      links:[['nctWall-6','有人说要演一出摊上的戏']]});
  bean('修琴佬','2014-09-04 17:20','前天让你带个绒布袋来，豆子掉在琴键里不好掏。');
  bean('','2014-09-04 17:25','我塞了一团袜子在盒里。回来路上一个人问什么好吃的捂那么严实。');
  bean('半勺醋','2014-09-07 00:34','明天还给食堂吗？有两颗滚到我围裙边上，已经一起带回家了。');
  bean('','2017-04-03 10:24','当年那一小把还剩七颗，今天全种了。将来有人要连下一个月，我也供得起。');
  bean('','2021-03-09 13:36','换了间棚，墙上糊的吸音棉越贴越厚。竹筛借给隔壁做海浪了。要做回雨，叫他们别推那么远。');
  bean('电波糖','2023-08-17 18:12','竹筛还了没有？有一个要把小雨移到片尾的，我替你接了。');

  const show=post('nctShow','radio','电波糖','2014-09-06 23:14','深夜剧场 · 借一场雨',
    '今晚十一点四十，来听一出小戏。天气预报说晴，卖馄饨的姑娘摆好两张桌子，偏偏这时候下起雨。夜班司机跑来躲雨，伸手把桌上扣着的碗翻了两个。',{
      board:'深夜剧场',tags:'深夜广播剧 广播剧 广播据 深夜节目 深夜剧场 借一场雨 夜宵节目 夜宵摊 小馄饨 馄饨摊 拟音 2014',
      detail:'江面电台　九月六日　23:40 开场，23:48 收台\n姑娘　半勺醋　　夜班司机　水塔下\n电话另一头　电波糖　　动静　七粒豆\n借来两张桌子，托石头汤看着锅。请各位演完了自己洗碗。',
      links:[['nctWall','两张桌子的来历'],['nctBean','捂得严严实实的盒子'],['hutsoup-3','石头汤的锅盖能打拍子']]});
  show('水塔下','2014-09-06 23:18','司机报到。我把驾照拿来了，给我一把凳子，说坐上去就能开。');
  show('半勺醋','2014-09-06 23:26','您把凳子还我一会儿，就那一张能响。');
  show('石头汤','2014-09-06 23:49','汤已经热三遍啦。刚才把盖子按着，怕大伙儿听见我这边也开了场。',[['hutsoup-2','我家盖子的脾气']]);
  show('空车灯','2014-09-06 23:53','我还真把雨刷打起来了。前面那车等红灯，司机探出头问哪里来的水。');
  show('七粒豆','2014-09-06 23:58','哪辆车？我回家可以搭一段吗？你听见的雨，我能装到你后备箱里。');
  show('空车灯','2014-09-07 00:08','来迟啦，我交班了。那两碗是谁吃的？我同伴讲完他的猜法，我才想起关掉雨刷。');
  show('半勺醋','2014-09-07 00:21','你问演司机的。他把碗翻过来两个，我只准备了一份台词。');

  const cab=post('nctCab','home','空车灯','2014-09-07 00:45','玻璃上凭空少了一条灰',
    '刚在家楼下，想着怎么不对。今晚听见雨点，车里有卖馄饨的，说两张桌只留一张。玻璃上干干净净一道半圆，边上倒全是灰。',{
      skin:'vinyl',tags:'空车灯 出租车 夜班司机 夜宵 雨刷 借一场雨 听众回信',
      links:[['nctShow-4','我当时就去电台留了话']]});
  cab('雨檐','2014-09-07 05:48','你车玻璃上的灰先别擦。我坐后排写的“去桥北”，还差个北。');
  cab('','2015-01-11 05:01','接了个去赶早车的，说嘴里淡，我拐去那家馄饨摊。她急得摆手，我说您看，车费表都盖上了。');
  cab('','2016-10-20 04:52','换车。师傅把空车灯拔下来，我送给卖馄饨的阿姨当小夜灯。她问我那往后上哪儿找开关。');
  cab('','2020-06-19 06:50','早班的兄弟拎来一摞碟片，问我哪一片里有自己那道雨刷声。等了一夜，没等着。');
  cab('半勺醋','2021-03-09 12:22','堂屋里留着你那盏小夜灯。妈做活计时拿它压住布角，客人都说屋里还有位子。');

  const clip=post('nctClip','press','向晚','2014-09-08 07:36','午夜电台把雨声端上桌',
    '本报电台一周摘录。周六夜里，江面电台把话筒架到馄饨摊下，实录一场阵雨。雨停，姑娘挂下电话，来客搬开凳子，坐下一口气吃掉两碗。',{
      board:'电台一周',tags:'馄饨摊 实录 实况 借一场雨 向晚 夜宵 现场录音 挂电话 新闻纠错 晚报',
      detail:'节目小报　九月第一个星期六　采写手记\n只赶上末尾。以为是两只碗碰到一起，收音机跟着打颤。散场太晚，值班室没人接，去楼下问卖报的。他说听得一清二楚，雨点就落在篷布上。',
      links:[['nctShow','江面电台原节目单']]});
  clip('空车灯','2014-09-08 07:54','我还在场呢，我是说我在车上。有人把电话挂了才开始下的，没听反吧？');
  clip('水塔下','2014-09-08 08:16','哪吃得下两碗，给我一碗，我手上还得留出个空扶凳。');
  clip('向晚','2014-09-08 08:43','我把「实」字先画个圈。谁有开头那一段，劳烦借我对对。');
  clip('七粒豆','2015-01-10 19:42','有了。挽着袖子做雨的那个人就是我，搭棚子的倒没见过一个。',[['nctList','找出来的现场单子']]);
  clip('','2015-01-10 20:00','找到我那本采访本，一半拿去垫了桌脚。今晚补条记号，原文留着让大家对照。');
  clip('半勺醋','2021-03-09 13:02','碗的事也有下文了。那年我只说了一句，后头那一整句是老师临时加的。',[['nctLetter','两只碗，各归各家']]);

  const list=post('nctList','radio','七粒豆','2015-01-10 19:32','夹着糖纸的六格值机单',
    '整理深夜剧场的东西，翻到《借一场雨》最末一页。右下角蹭掉了，哪位听众还记得末尾下没下雨？我手里那会儿一把豆子、一把勺子，实在想不起放下了哪一样。',{
      board:'剧场后台',tags:'六格值机单 拟音 拟声 制作过程 雨声 黄豆 竹筛 挂机 拖凳子 深夜广播剧 借一场雨',
      detail:'江面电台　2014 年 9 月 6 日　23:47\n一、电话里说完「今晚晴」，就把听筒扣下。\n二、竹筛向右偏，黄豆滚出来，棚布像是给打湿了。\n三、客人掀帘。　四、欠身让座。凳子只拖一次，这两处都成。\n五、给演员留干净。　六、〔右角磨损〕\n附　豆子爱滚多久滚多久，别盖住第五格。',
      links:[['nctShow','听众在门外等着'],['nctClip-3','报社同事问过的那一段']]});
  list('电波糖','2015-01-10 19:38','边角上那截糖纸是我的。第一格得等我说完晴，再扣电话。扣早了，我的天气预报只剩「今、晚」。');
  list('修琴佬','2015-01-10 20:17','凳脚楔子是我垫的。四只脚留一只短，拖过去会嘎一声。来人混在雨里也听得见。');
  list('水塔下','2015-01-10 20:32','揭帘子的时候拖也行，落座前拖也行。别费劲来回磨，司机就一个人。');
  list('七粒豆','2015-01-10 20:44','一到「两碗」，我两只手都捂住了。最后那一格要有人记起来我请他吃。');
  list('向晚','2015-01-10 21:09','明白了，先扣听筒再滚黄豆。报纸上写的前后反啦。',[['nctClip','给实字画了个圈']]);
  list('空车灯','2020-06-20 06:11','有人说听到一声勺响。那年我关雨刷也有这么一下，我不敢算。',[['nctBack','两人吵到凌晨']]);

  const back=post('nctBack','forum','空车灯','2020-06-19 23:13','听过借一场雨的还记得最后一响吗',
    '等交班翻到半张旧报，写那回夜宵节目用的真雨。我搭档坚持说最后听见勺子落进碗里，还听见司机打了个饱嗝。我怎么记得有人把第二碗端走了。',{
      board:'街坊夜谈',tags:'听众回访 两碗 夜宵节目 广播剧 夜班司机 雨声 车载电台 片尾 借一场雨',
      links:[['nctClip','那篇写实录的报纸'],['nctCab','两支雨刷是我的证人']]});
  back('石头汤','2020-06-19 23:21','那天我去了。真汤，假雨。真汤没人喝，假雨一滴不剩，全倒进七粒豆的裤兜里。');
  back('雨檐','2020-06-19 23:29','我听的那趟车，转过弯收不着台。正好到「两碗」，后面都是地道里的风。');
  back('七粒豆','2020-06-19 23:41','当年谁答出最后那下响，我许了碗馄饨。没发出去。要不大伙儿都来做一遍？',[['nctList','末格磨掉的值机单']]);
  back('','2020-06-20 00:07','那第二碗归谁总有人知道吧。你们一倒豆子，我那搭档又认定有个人正嗑瓜子。');
  back('半勺醋','2020-06-20 01:23','我在。我问问演司机的。刚才翻我们家那两张桌子，还翻出陈年的醋来。',[['nctBowl-6','是醋瓶盖，打快了']]);
  back('水塔下','2021-03-08 22:58','我今天在石头汤他家摊上碰着他们娘俩了，回信发到电台了。',[['nctLetter','那碗往对面推过去了']]);
  back('','2021-03-09 04:50','念出来就对了。我说我交班以后老是多要一只空碗呢，搭档抢我一个，总比抢我一碗强。');

  const letter=post('nctLetter','radio','水塔下','2021-03-08 22:40','两碗里头，我只吃一碗',
    '我演的夜班司机。拿到的本子上只问「还是一碗？」我看对面那姑娘演到收摊，一直站着，就回了句「两碗」。今天看见有人把汤往自己妈妈那边推，我才想起来欠你们一封回信。',{
      board:'深夜剧场',tags:'两碗 小馄饨 听众回信 第二碗 夜宵摊 广播剧 2021 回访 借一场雨',
      links:[['nctBack-4','有人还在等答复'],['hutsoup-5','今早有人给妈妈留了桌位'],['nctWall-7','姑娘当年也想留一张凳子']]});
  letter('半勺醋','2021-03-08 22:47','怪不得我接不上。我从小给我妈盛馄饨，她左手端碗，右手往锅里下另一份。你把凳子让出来，我就想叫她放下漏勺。');
  letter('水塔下','2021-03-08 22:51','那下没接，好。念出“两碗”，棚里静了片刻，谁都没动。');
  letter('石头汤','2021-03-09 05:41','你俩昨天来得晚。我妈头一回坐在我摊上吃，挪到隔壁凳，手还往锅那边伸。');
  letter('空车灯','2021-03-09 06:19','你让的是座，我让的是方向盘。换了班，常想辛苦跑了这一路的也该有人捎回去。');
  letter('电波糖','2021-03-09 21:08','我把这封信打印出来，贴到收音机背后。轮到周六补听，我也有一句能接上了。');
  letter('七粒豆','2023-08-17 18:30','最后一格，我定不下来。让听到的人一人给个结尾，馄饨也不欠了。');

  const edit=post('nctEdit','radio','电波糖','2023-08-17 18:46','借一场雨 · 深夜广播剧拟音台',
    '馄饨摊打烊前的六格，谁来做动静？开头照值机单，把电话放下再让雨落。客人进来，给他一把凳子。「两碗」请单留给他说。片尾听你的，收台后去听众回信里看。',{
      board:'深夜剧场',tags:'拟音台 拟音 拟声 配音 广播剧 广播据 深夜广播剧 深夜节目 深夜剧场 夜宵节目 宵夜节目 深夜电台 借一场雨 借一埸雨 黄豆雨 夜宵摊 雨声 馄饨摊',
      detail:'江面电台　剧场重做　六格拟音台\n挂筒和拖凳各做一次。黄豆在第二格落筛，愿意的话让它一路滚到门帘边。第五格单给对白。瓷勺只在端碗时用。\n原剧的值机单破了，谁也没法替原来的师傅拍板。片尾可以放雨声、勺声，两样叠着，也可安安静静收场。重做只记在这台电脑里。',
      links:[['nctList','翻六格值机单'],['nctClip','看看当年的误报'],['nctLetter','读听众的来信'],['nctShow','回首播那一夜']]});
  edit('七粒豆','2023-08-17 18:53','把豆子留到碗端上来也可以。筛子交出来，我两只手总算空了。');
  edit('向晚','2023-08-17 19:01','有人拿当年的错报包了颗白菜，外面还是实录那两个字。劳你把单子也贴过来，给这颗白菜作证。',[['nctClip','哪一张报纸']]);
  edit('空车灯','2023-08-17 19:08','我在楼下，窗口放了两只空碗。门帘挂得高，凳子拉近点，能看见你的手。');
  edit('半勺醋','2023-08-17 19:14','你把碗放进来呀。我妈刚才弯腰去看，说外卖什么时候兴起拿碗来取了。');
  edit('石头汤','2023-08-17 19:17','今儿葱花带足了。一碗细细的，一碗粗粗的，到底谁要葱白谁要葱绿？',[['nctWall-5','有人把葱当过饭钱']]);
  edit('九号窗','2023-08-17 19:24','我有印象。那晚葱给她拿去，吃饱回家，开门就看见一把青菜还在水池里泡着。');

  // 每格用低四位记录同时出现的拟音。只有挂筒和凳脚调用现成的短音效。
  const sounds=[
    ['挂筒','嗒，听筒落座','开关声'],
    ['黄豆','沙沙，雨点敲篷','滚豆声'],
    ['拖凳','嘎，短腿擦过砖','凳脚声'],
    ['瓷勺','叮，勺柄碰碗','碰碗声']
  ];
  const cues=[
    ['晴','「你说今晚晴？」电话那头应了一声。'],
    ['篷','摊主抬起头，篷布暗下去一块。'],
    ['门','夜班司机掀开门帘。'],
    ['座','「这里坐。还是一碗？」'],
    ['话','「两碗。」'],
    ['汤','一碗推到对面，两个人都坐下了。']
  ];
  const letters=[
    ['歇一歇','半勺醋','收尾这么静。我妈听到这儿，把漏勺搁下了。你知道她搁下以后干什么？端了碗，拿两只手慢慢捂着。','nctBowl-6','看看我家的第二张桌'],
    ['檐下雨','空车灯','关了雨刷，还剩你这阵雨。我把空车灯摁下去，吃完这顿才亮。搭档说他头回见我肯把一顿饭坐着吃完。','nctCab','玻璃上的半道圆'],
    ['勺碰碗','石头汤','那一声刚好把我妈从隔壁桌喊回来了。她说再添半勺。我怕你收台收得快，把勺子也留在她碗里。','hutsoup-5','今早的第一位客人'],
    ['雨里一响','七粒豆','一只手滚豆子，一只手碰勺子。原来当年我两只手都不必放下。说好请的那碗记在我账上，还要不要加葱？','nctList-4','查一查许下的那碗馄饨']
  ];
  const blank=()=>Array(6).fill(0);
  const ditto=(x,y)=>x.every((n,i)=>n===y[i]);
  const valid=(v,n)=>Number.isInteger(v)&&v>=0&&v<n;
  const isMix=x=>Array.isArray(x)&&x.length===6&&x.every(k=>valid(k,16));
  const ending=m=>((m[5]&2)?1:0)+((m[5]&8)?2:0);
  const hear=(mask)=>sounds.filter((_,i)=>mask&(1<<i)).map(v=>v[1]).join('，')||'留白';
  function correction(m){
    if(m[0]&2)return [0,'雨来早了。第一格电话里还说晴，黄豆留给第二格。'];
    if(!(m[0]&1))return [0,'电话还通着。第一格说完晴，听筒该落回座上。'];
    if(m[0]!==1)return [0,'挂筒的时机对了。这会儿还没人来，第一格只听见挂筒。'];
    if(!(m[1]&2))return [1,'第二格的篷布要湿了。拿竹筛里的黄豆做一场雨吧。'];
    if(m[1]!==2)return [1,'雨已经落对地方。第二格除了黄豆，别的动静再点一下就能拿掉。'];
    if(m[2]&9)return [2,'客人刚推门，电话早挂了，汤也还没来。第三格只用得上凳子或雨。'];
    if(m[3]&9)return [3,'落座前用不着听筒或勺子。只留给雨和拉凳子的声音。'];
    if(!(m[2]&4)&&!(m[3]&4))return [3,'客人一直站着。掀帘时或请坐时，拖一把凳子给他。'];
    if((m[2]&4)&&(m[3]&4))return [3,'只来了一位司机。第三、四格里的凳子留一把就行。'];
    if(m[4])return [4,'「两碗」被盖住了。第五格留给说话的人，把这一列的灯点灭。'];
    if(m[5]&5)return [5,'客人坐好了，电话也挂了。片尾可收进雨声、勺声，也可以都不用。'];
    return null;
  }
  function read(){
    const x=S.tasks.nct||{},saved=[];
    if(Array.isArray(x.saved))for(const m of x.saved.slice(0,4)){
      if(isMix(m)&&!correction(m)&&!saved.some(t=>ending(t)===ending(m)))saved.push(m.slice());
    }
    return {mix:isMix(x.mix)?x.mix.slice():blank(),undo:isMix(x.undo)?x.undo.slice():null,
      saved,days:Q.postDays(x.days,saved.map(ending)),done:!!saved.length,flip:x.flip===true};
  }
  function keep(s,m){
    s.saved=[m,...s.saved.filter(t=>ending(t)!==ending(m))];
    s.done=true;S.tasks.nct=s;persist();
  }
  function sound(mask){
    if(document.hidden||S.hidden||S.guest||S.sound.all)return;
    if((mask&1)&&S.sound.keys>0)Q.audio?.tapeSwitch?.();
    if((mask&2)&&S.sound.world>0)Q.audio?.beans?.();
    if((mask&4)&&S.sound.world>0)Q.audio?.stool?.();
    if((mask&8)&&S.sound.world>0)Q.audio?.spoon?.();
  }

  // 木棚、路灯、收音机和两碗夜宵，共用一张定格节目签。
  function postcard(canvas){
    const g=canvas.getContext('2d'),mask=Number(canvas.dataset.nct);
    const ink='#131d35',teal='#316575',aqua='#86d2d4',red='#d5493f',
      amber='#ffaf4c',cream='#fff0af',wood='#83414a',blue='#21425f';
    function r(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
    function line(x,y,a,b,color,width=1){
      const m=Math.max(1,Math.abs(a-x),Math.abs(b-y));
      for(let n=0;n<=m;n++)r(x+(a-x)*n/m,y+(b-y)*n/m,width,width,color);
    }
    function oval(x,y,w,h,c){
      for(let d=-h;d<=h;d++){
        const k=Math.round(w*Math.sqrt(1-d*d/(h*h)));r(x-k,y+d,k*2+1,1,c);
      }
    }
    const W=canvas.width,H=canvas.height;
    r(0,0,W,H,ink);r(0,1,W,54,blue);r(0,36,W,22,teal);
    oval(25,17,8,8,cream);oval(29,14,8,8,blue);
    for(let i=0;i<27;i++)r((i*23+7)%111,2+(i*i+11)%35,1,i%5?1:2,i%3?aqua:amber);
    for(let x=-4;x<109;x+=12){
      const h=(x*x%21)+7;
      r(x,57-h,13,h,ink);r(x,57-h,13,1,teal);
      for(let j=0;j<h-5;j+=5)for(let i=0;i<3;i++)r(x+1+i*4,60-h+j,2,2,(x+j+i)%4?blue:amber);
    }
    line(0,19,44,27,ink);line(44,27,105,18,ink);r(43,9,2,57,ink);r(35,9,12,2,ink);
    r(34,10,2,3,ink);oval(35,14,5,2,amber);r(32,15,7,1,cream);
    for(let i=0;i<58;i++)r((i*i*37)%98,57+(i*17)%24,1+i%10,1,[blue,teal,aqua,amber][i%4]);
    // 接夜班的出租车停在雨棚外头。
    r(9,50,53,11,ink);r(18,42,30,8,ink);r(20,40,23,4,ink);r(24,37,10,3,red);r(26,37,6,2,cream);
    for(let y=0;y<9;y++)r(19-y,42+y,25+y*2,1,amber);
    r(22,43,9,6,blue);r(33,43,10,6,teal);line(35,43,39,48,aqua);line(42,44,49,51,amber,2);
    r(8,51,52,8,amber);r(9,52,50,2,'#fbe598');r(14,56,43,3,'#cc653d');
    r(56,53,6,3,cream);r(8,53,3,3,red);
    for(const x of [19,49]){oval(x,60,6,5,ink);oval(x,60,3,3,teal);oval(x,60,1,1,cream)}
    r(58,64,16,1,'#f79b4e');r(63,66,7,1,amber);
    const shower=!!(mask&2);
    for(let i=0;i<(shower?64:0);i++){
      const x=(i*37+11)%98,y=(i*i*7+4*i)%65;
      line(x,y,x-1,y+3,i%3?'#517da1':aqua);
    }
    // 折叠桌后面一排小抽屉和卷起来的蓝色竹帘。
    r(93,9,159,52,wood);r(102,12,150,46,'#e67c39');r(110,20,142,28,'#ffcf69');
    for(let y=17;y<47;y+=3)r(109,y,143,1,'#f1aa50');
    for(let x=113;x<250;x+=32){r(x,21,3,39,wood);r(x+1,21,1,39,red)}
    r(90,0,162,10,ink);
    for(let i=0;i<15;i++){
      const x=90+i*12,c=i%2?red:'#ffe5a4';
      r(x,5,12,13,c);r(x,17,11,3,c);r(x+2,19,7,2,c);
      r(x,14,12,2,i%2?'#8f3d45':'#e89957');r(x,6,1,8,i%2?'#fa763d':cream);
    }
    r(82,1,170,5,wood);r(82,1,170,1,amber);r(87,5,4,76,ink);r(88,5,2,75,'#bb5439');
    // 纸灯笼
    r(77,6,1,9,cream);r(72,13,11,3,ink);oval(77,25,9,12,red);oval(76,24,6,10,amber);
    for(let y=19;y<=30;y+=3)r(70,y,14,1,'#ee653e');
    r(74,18,1,11,cream);r(72,36,11,3,ink);r(76,39,3,5,amber);
    // 左边收音机，右边筷筒和酱醋瓶
    r(103,32,37,25,ink);r(105,33,33,22,teal);r(105,33,33,2,aqua);
    r(107,36,29,6,ink);r(108,37,27,4,amber);
    for(let i=0;i<13;i++)r(109+i*2,37,1,i%3?1:2,wood);
    r(127,37,1,4,red);
    for(let i=107;i<126;i+=2)r(i,45,1,8,ink);
    for(const x of [130,135]){oval(x,48,2,2,ink);r(x-1,46,2,2,cream)}
    for(let i=0;i<2;i++){
      const x=224+i*12;r(x+3,29+i*5,4,25,wood);r(x+2,29+i*5,6,2,red);r(x,36+i*5,9,20,ink);
      r(x+1,39+i*4,7,10,red);r(x+3,40+i*4,3,7,cream);r(x+1,37+i*5,1,5,amber);
    }
    for(let x=209;x<=219;x+=2)line(214,48,x+(x-215),22+x%5,wood,1);
    r(208,39,13,17,teal);r(209,41,10,14,aqua);r(207,38,15,2,ink);r(210,45,8,2,teal);
    r(95,56,157,27,'#b95b3f');r(95,57,157,2,amber);r(95,65,157,2,'#e37942');
    r(92,70,160,6,wood);r(92,70,160,1,'#ffae59');r(92,74,160,2,ink);
    for(const x of [156,193]){
      oval(x,66,13,2,wood);r(x-7,64,15,3,ink);
      for(let y=0;y<11;y++)r(x-16+y,54+y,33-y*2,1,y>7?teal:aqua);
      r(x-14,56,24,2,'#fef9dc');r(x-11,60,21,1,'#468da3');r(x-8,63,17,1,cream);
      oval(x,53,16,3,cream);oval(x,53,14,2,'#df7a3f');
      for(let d=-10;d<10;d+=4){r(x+d,52+(d+10)%3,3,1,d%3?cream:teal)}
      if(mask&8){line(x+6,53,x+15,42,teal,3);line(x+5,53,x+15,42,'#fffae4',2)}
      for(let d=-5;d<8;d+=10)for(let y=31;y<48;y++)r(x+d+2*Math.sin((y+x)/3),y,1,1,cream);
    }
    r(0,79,252,3,ink);
  }

  const key=(act,text,n='',on=null,css='tool',attr='')=>b('nct'+act,text,n,css,
    (on===null?'':'aria-pressed="'+on+'" ')+attr);
  const ribbon=(...items)=>'<div class="nctRow">'+items.join('')+'</div>';
  const art=mask=>`<canvas width="252" height="82" data-nct="${mask}" role="img" aria-label="${mask&2?'细雨里的':'沿街的'}馄饨摊。出租车停在灯笼下，收音机旁边两碗热汤${mask&8?'各搁一只勺子':''}。"></canvas>`;
  const trackNames=['电话','篷布','掀帘','让座','对白','片尾'];
  const on=(mix,k)=>!!(mix[k%6]&(1<<Math.floor(k/6)));
  const position=()=>valid(here().nctAt,6)?here().nctAt:0;
  function summary(m){
    return `<ol class="nctWords">${cues.map(([_,line],i)=>`<li>${line}<span>${hear(m[i])}</span></li>`).join('')}</ol>`;
  }
  function charts(m,edit){
    const head=cues.map(([tag],i)=>key('Solo',String(i+1)+' '+tag,i,null,'nctHead',
      (edit?'tabindex="-1" ':'')+'aria-label="试听第'+(i+1)+'格，'+trackNames[i]+'" data-nct-slot="'+i+'"')).join('');
    const pads=sounds.map(([name,short,type],i)=>{
      const tiles=m.map((_,j)=>{
        const k=i*6+j,label='第'+(j+1)+'格，'+trackNames[j]+'，'+name+'，'+short+'，'+type;
        return edit?key('Pad',on(m,k)?'●':'·',k,on(m,k),'nctPad','tabindex="'+(k?-1:0)+'" data-nct-slot="'+j+'" aria-label="'+label+'"'):
          `<span class="nctPad" data-nct-slot="${j}" data-lit="${on(m,k)}" aria-label="${label}${on(m,k)?'有':'无'}">${on(m,k)?'●':'·'}</span>`;
      }).join('');
      return `<div class="nctLane"><strong>${name}</strong>${tiles}</div>`;
    }).join('');
    return `<div class="nctGrid" role="group" aria-label="六格拟音台${edit?'，方向键选格，回车选择，首行单听':''}"><div class="nctLane nctTicks"><strong>单听</strong>${head}</div>${pads}</div>`;
  }
  function meter(){
    return `<div class="nctVU" aria-hidden="true">${Array.from({length:14},()=>'<i></i>').join('')}</div>`;
  }
  function cue(s){
    const m=s.mix;
    if(s.saved.some(t=>ditto(t,m)))return '《'+letters[ending(m)][0]+'》已留版。换个片尾试试？';
    if(m.every(n=>!n))return '点第一格的「挂筒」。';
    if(m[0]===1&&!m[1])return '挂好了。第二格用黄豆下雨。';
    if(m[0]===1&&m[1]===2&&!((m[2]|m[3])&4))return '下雨了。哪儿该拖凳子？';
    return '点格号单听，配好后对一对值机单。';
  }
  function consoleBox(s,edit){
    const m=edit?s.mix:s.saved[0],replay=S.quiet||reduce;
    return `<section class="nctDesk" data-nct-mode="${edit?'edit':'show'}">
      ${edit?'':`<div class="nctHd"><b>听众留版　／　${letters[ending(m)][0]}</b>${meter()}</div>`}
      <div class="nctSplit">
        <div class="nctPicture">${art(m[edit?position():5])}</div>
        <div class="nctDeck">
          ${edit?`<div class="nctTip" role="status">${cue(s)}</div>`:'点格号重听，也可从头试播。'}
          ${charts(m,edit)}
          ${edit?ribbon(key('Check','对值机单'),key('Undo','撤回'),key('Zoom','放大格子','',false),key('Send','收台留版')):''}
        </div>
        <div class="nctView">
          <div class="nctOutput" role="status" aria-atomic="true"><b></b><span></span></div>
          ${ribbon(key('Play',replay?'下一格':'▶ 试播'),key('Rewind','从头听'),edit?meter():key('Copy','照这版重配'),edit?'':a('nctEdit','回草稿'))}
        </div>
      </div>
      <details><summary>拟音与试听${edit?' · 同一格可叠音':''}</summary>
        ${edit?'点亮一格，再点拿掉。方向键移格，回车开关。点上方格号单听。每种片尾只留最近一版。<br>':''}
        挂筒听开关声，雨靠竹筛滚豆。台词看字，音效可静音。${replay?'当前逐格看。':''}
      </details>
      ${edit&&here().bench==='nct'?ribbon(a('nctList','看手写单'),a('nctClip','找报纸'),s.done?a('nctLetter','听众回信'):''):''}
    </section>`;
  }
  function receipt(s){
    const back=s.flip||S.guest;
    return `<div class="nctPaper">
      <b>琴房　·　座机边上的配货单</b><span>${back?'背面　　晴开两张，雨开一张。九点半出摊。记着给妈带把矮凳。':'正面　　气象台　／　号码不再展示。号码底下还添了两个字，写的是「两张」。'}</span>
      ${ribbon(S.guest?'':key('Flip',back?'翻回正面':'翻纸背','',back),a('nctShow','后来播的那出小戏'))}
    </div>`;
  }
  function slip(){
    return `<div class="nctPaper"><b>末页　·　${Q.compactReading()?'':'六格值机单　'}2014.09.06</b>
      <div class="nctSlip"><span>一　晴字后挂机</span><span>二　黄豆上筛</span><span>三　掀帘</span><span>四　让座</span><span>五　只留对白</span><span>六　〔缺〕</span></div>
      <strong>旁注　③或④拖凳一次。端碗时，勺子才碰得到碗沿。</strong>
      ${ribbon(a('nctEdit','照着单子试一回',Q.compactReading()&&!S.guest?'primary':'jump'),a('nctClip','翻报纸原话'))}
    </div>`;
  }
  function letterBox(s){
    if(!s.done)return S.guest?'':ribbon(a('nctEdit','给他们补上最后一格'));
    const m=s.saved[0],e=ending(m),[tag,who,text,id,label]=letters[e];
    return `<div class="nctMail"><div class="nctHd"><b>${Q.postDate(s.days[e])}　·　${who}的回话</b><small>${tag}</small></div>
      <div class="nctReply">${text}</div>
      ${S.guest?'':ribbon(...s.saved.map((t,i)=>key('Take',letters[ending(t)][0],ending(t),i===0)))}
      ${ribbon(a(id,label),a('nctClip','对照晚报补记'),a('weather-1','回琴房那一楼'))}
    </div>${S.guest?`<div class="nctStill">${art(m[5])}${summary(m)}</div>`:consoleBox(s,false)}`;
  }
  function oldEcho(id,s){
    if(!s.done)return '';
    const m=s.saved[0],e=ending(m);
    if(id==='nctClip')return `<div class="nctPaper nctFix"><b>电台一周　·　向晚　${Q.postDate(s.days[e])} 补记</b>
      <span>当年是棚内广播剧。先挂听筒，后用黄豆做雨。司机把另一碗推给了摆摊的姑娘。</span>
      <span>听众重做　《${letters[e][0]}》　${m[2]&4?'掀帘时就拉开凳子。':'等说到请坐才拉开凳子。'}末格是听众新添的。</span>
      ${ribbon(a('nctLetter','看补录和回信'),a('nctList','核值机单'))}</div>`;
    const reply={
      'weather-1':'电波糖　「我翻到背面了，两张桌一把凳。你们编的雨，今晚不用报给气象台了。」',
      'hutsoup-3':'石头汤　「我试过了。铛铛敲了六下，第七下先按住，给他们说两碗。」',
      nctShow:'半勺醋　「老节目还能添一道菜。我妈问，那个补上最后一格的，想吃点什么？」',
      nctBack:'空车灯　「谁都没听错。末了这一下，留给你自己来做了。」'
    }[id];
    return `<div class="nctEcho">${art(m[5])}<div><small>深夜剧场　${Q.postDate(s.days[e])}</small><div>${reply}</div>
      ${a('nctLetter','听众留版 · '+letters[e][0])}</div></div>`;
  }

  let panel=null;
  const stepping=()=>reduce||S.quiet;
  function stop(linger=false){
    if(!panel)return;
    if(!linger)Q.audio?.studioPause?.();
    clearTimeout(panel.timer);panel.timer=0;
    panel.play.textContent=stepping()?'下一格':panel.visit.nctPause?'▶ 续播':'▶ 试播';
  }
  function leave(){stop();panel=null}
  function display(i,play=false){
    if(!panel)return;
    const {el,mix,visit}=panel,mask=mix[i];
    visit.nctAt=i;
    // 拟音台跟着当前一格下雨、添勺。听众留版仍用片尾那张节目签。
    const image=el.querySelector('canvas');
    if(panel.edit&&+image.dataset.nct!==mask){
      image.outerHTML=art(mask);postcard(el.querySelector('canvas'));
    }
    el.querySelector('.nctOutput b').textContent=(i+1)+'　'+cues[i][1];
    el.querySelector('.nctOutput span').textContent=hear(mask);
    for(const elmt of el.querySelectorAll('[data-nct-slot]'))elmt.classList.toggle('nctHere',Number(elmt.dataset.nctSlot)===i);
    for(const item of el.querySelectorAll('.nctHead'))item.setAttribute('aria-current',Number(item.dataset.nctSlot)===i?'step':'false');
    const bars=el.querySelectorAll('.nctVU i'),level=mask?Math.min(bars.length,[6,4,8,5].reduce((n,w,k)=>n+((mask&(1<<k))?w:0),0)):0;
    bars.forEach((bar,j)=>bar.classList.toggle('nctOn',j<level));
    if(play)sound(mask);
  }
  function perform(i){
    const p=panel;
    if(!p||!p.el.isConnected)return;
    if(S.hidden||document.hidden||S.guest||dlg.open){stop();return}
    display(i,true);
    p.visit.nctPause=i<5;
    if(i===5||stepping()){
      stop(true);persist();return;
    }
    p.play.textContent='Ⅱ 暂停';
    persist();
    p.timer=setTimeout(()=>{if(p===panel)perform(i+1)},1800);
  }
  function note(text){
    const tip=panel.el.querySelector('.nctTip');
    tip.textContent=text;
    tip.scrollIntoView({block:'nearest'});
  }
  function prompts(m,checked=false){
    const root=panel.el,blank=m.every(n=>!n);
    root.querySelector('.nctPad').classList.toggle('nctStart',blank);
    root.querySelector('[data-act=nctCheck]').className=!blank&&!checked?'primary':'tool';
    root.querySelector('[data-act=nctSend]').className=checked?'primary':'tool';
  }
  function report(m){
    const error=correction(m);
    prompts(m,!error);
    if(error){display(error[0]);note(error[1]);return false}
    note('对上了。片尾是「'+letters[ending(m)][0]+'」。想留下就按「收台留版」。');
    return true;
  }
  function revise(s,m,i,reason){
    const p=panel;
    s.undo=s.mix;s.mix=m;p.mix=m;
    S.tasks.nct=s;
    for(const pad of p.el.querySelectorAll('.nctPad')){
      const lit=on(m,+pad.dataset.val);
      pad.setAttribute('aria-pressed',String(lit));pad.textContent=lit?'●':'·';
    }
    prompts(m);display(i);note(reason||cue(s));persist();
  }
  // 顶行单听与四行音效共用一个 Tab 停靠点。上行可试听，返回仍在同一列。
  function switchFocus(ev){
    const el=ev.target.closest('.nctGrid button');
    if(!el||ev.altKey||ev.ctrlKey||ev.metaKey||ev.shiftKey)return;
    const n=+el.dataset.val+(el.classList.contains('nctHead')?0:6);
    const next={
      ArrowRight:n%6===5?n:n+1,ArrowLeft:n%6===0?n:n-1,
      ArrowUp:n<6?n:n-6,ArrowDown:n>=24?n:n+6,
      Home:n-n%6,End:n-n%6+5
    }[ev.key];
    if(!valid(next,30))return;
    ev.preventDefault();ev.stopPropagation();
    const sel=next<6?'nctSolo':'nctPad';
    panel.el.querySelector('[data-act="'+sel+'"][data-val="'+(next<6?next:next-6)+'"]').focus();
  }
  function hydrate(el){
    for(const image of el.querySelectorAll('canvas[data-nct]'))postcard(image);
    const desk=el.querySelector('[data-nct-mode]');
    if(!desk||S.guest)return;
    const edit=desk.dataset.nctMode==='edit',s=read();
    panel={edit,el:desk,visit:here(),mix:edit?s.mix:s.saved[0],timer:0,play:desk.querySelector('[data-act="nctPlay"]')};
    if(edit){
      desk.addEventListener('keydown',switchFocus);
      const grid=desk.querySelector('.nctGrid');
      grid.addEventListener('focusin',e=>{
        if(!e.target.matches('.nctGrid button'))return;
        const old=grid.querySelector('[tabindex="0"]');
        if(old)old.tabIndex=-1;
        e.target.tabIndex=0;
      });
      prompts(s.mix)
    }
    display(position());stop();
  }
  function action(key,val,btn){
    if(!key.startsWith('nct'))return false;
    if(S.guest)return true;
    const id=here().id,s=read(),n=Number(val);
    if(key==='nctFlip'&&id==='nctWall'){
      s.flip=!s.flip;S.tasks.nct=s;refresh();return true;
    }
    if(key==='nctCopy'&&id==='nctLetter'&&s.done){
      const same=ditto(s.mix,s.saved[0]);
      if(!same){s.undo=s.mix;s.mix=s.saved[0].slice();S.tasks.nct=s;persist()}
      go('nctEdit');
      if(!same)notify('这一版已放回拟音台。按「撤回」能找回刚才的草稿。');
      return true;
    }
    if(key==='nctTake'&&id==='nctLetter'){
      const take=s.saved.find(m=>ending(m)===n);
      if(take){
        here().nctAt=0;here().nctPause=false;keep(s,take);refresh();
      }
      return true;
    }
    const p=panel;
    if(!p||!p.el.contains(btn)||!['nctEdit','nctLetter'].includes(id))return true;
    if(key==='nctZoom'&&p.edit){
      const grid=p.el.querySelector('.nctGrid'),zoom=grid.classList.toggle('nctLarge');
      btn.setAttribute('aria-pressed',String(zoom));btn.textContent=zoom?'还原格子':'放大格子';
      grid.querySelector('[tabindex="0"]')?.scrollIntoView({block:'nearest',inline:'nearest'});
      return true
    }
    const wasPlaying=!!p.timer;
    stop();
    if(key==='nctPlay'){
      if(wasPlaying){persist();return true}
      perform(p.visit.nctPause?(position()+1)%6:0);return true;
    }
    p.visit.nctPause=false;stop();
    if(key==='nctRewind'){perform(0);return true}
    if(key==='nctSolo'&&valid(n,6)){
      display(n,true);p.visit.nctPause=stepping()&&n<5;persist();return true;
    }
    if(!p.edit)return true;
    const m=s.mix.slice();
    if(key==='nctPad'&&valid(n,24)){
      const t=n%6,row=Math.floor(n/6),bit=1<<row;
      m[t]^=bit;
      const lights=m[t]&bit;
      if(lights)sound(bit);
      const next=lights&&(n===0||n===7);
      revise(s,m,t,next?'':t===5?'片尾'+(lights?'加上':'拿掉')+sounds[row][0]+'，可叠音。':
        '第'+(t+1)+'格'+(lights?'加上':'拿掉')+sounds[row][0]+'。');
    }else if(key==='nctUndo'){
      if(!s.undo)note('还没动过。先在第一格点一下挂筒。');
      else{
        const i=m.findIndex((v,k)=>v!==s.undo[k]);
        revise(s,s.undo,i<0?position():i,'撤回了一步。再按一次可恢复。');
      }
    }else if(key==='nctCheck'||key==='nctSend'){
      if(!report(m)){persist();return true}
      if(key==='nctCheck'){persist();return true}
      // 取出旧版也走 keep，只有投递新混音才改这一份的落款。
      s.days[ending(m)]=Q.playerDay();
      keep(s,m);go('nctLetter');
      notify('新回话已夹进听众来信。晚报那栏也有了补记。');
    }
    return true;
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&panel?.timer){stop();persist()}});
  Q.modules.push({
    block(r){
      if(!['nctWall','nctList','nctEdit','nctLetter','nctClip','weather-1','hutsoup-3','nctShow','nctBack'].includes(r.id))return '';
      const s=read();
      switch(r.id){
        case 'nctWall':return receipt(s);
        case 'nctList':return slip();
        case 'nctEdit':return S.guest?letterBox(s):consoleBox(s,true);
        case 'nctLetter':return letterBox(s);
        case 'nctShow':if(!s.done)return `<div class="nctStill">${art(2)}</div>`;
      }
      return oldEcho(r.id,s);
    },
    hydrate,action,leave
  });
})();

