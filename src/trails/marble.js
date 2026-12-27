(() => {

  'use strict';
  const Wd='木刨花',B='布老虎',L='梧桐哨',Z='蓝夹子',U='路由表';
  const more=(id,to,label)=>(Q.more[id]??=[]).push([to,label]);
  function post(id,site,title,author,at,text,opts){
    Q.page(id,site,title,author,at,text,opts);
    return (who,time,body,links=[])=>Q.reply(id,who||author,time,body,{links});
  }
  more('waniWash','mrbAsk','那两颗玻璃弹珠后来有人来问过吗');
  more('waniWash-7','mrbPlay','打两颗弹珠，给笔筒做件小衣裳');
  more('arcRule-5','mrbPlay','有空！这次让球自己贴墙走');
  more('mrbAsk','mrbPlay','南街那副弹子盘可以玩了');
  more('mrbPlay','waniWash-7','蓝夹子的笔筒');
  more('mrbSheet','mrbPlay','打开后来做的三副盘');
  Q.echoPlace(Z,t=>t.mrb?.band,'waniWash-7','笔筒穿上了你缝的小街');

  const ask=post('mrbAsk','forum','南街洗衣店那两颗弹珠，能给我看看吗',L,'2013-04-03 15:48',
    '外公教我打弹子，一粒蓝的一粒黄的，赢回来以后不让我再碰。过了一夏天，盒子里就剩两根铅笔。我妈说他八成把两颗都输进人家口袋里了。今天翻到洗衣店的帖子，数目刚刚好。',
    {board:'街坊闲话',tags:'南街洗衣店 玻璃弹珠 玻璃球 打弹子 弹球 两颗弹珠 两粒弹珠 两粒玻璃珠 蓝夹子 口袋里 认领 寻物 笔筒 弹子盘 儿时玩具',
      links:[['waniWash','去年洗衣店柜台上的东西'],['mrbSheet','外公教的玩法']]});
  ask(B,'2013-04-03 15:56','我说的是输得只剩裤兜。你给我原话转过去，我倒要听听他怎么辩。');
  ask('半码','2013-04-03 16:14','还在用我给那只鞋盒？盖里头两行小脚印，别家找不到的。');
  ask('','2013-04-03 16:31','对！一排是小的，另一排小得还要拿眼镜找。您看看。',[['mrbPhoto','那一年我给它照的相']]);
  ask(Z,'2013-04-03 19:23','两颗是玻璃的。你们要是记得衣服样子，带取衣的小票过来，我对着兜口给你们找。');
  ask('','2013-04-03 19:51','衣服可多了。我有一件黄的防风衣，左边衣袋有个洞，走两步能把东西送到右边。');
  ask(B,'2013-04-03 20:07','那件上回洗完还是我拿脸盆端出来的。你把鞋盒带回来，我看看。');
  ask(Wd,'2013-04-04 06:14','两根铅笔给我收好。就这么双短腿，少一根它就站不住。');
  ask('','2013-04-04 07:03','外公！问你珠子，你给我回个铅笔。下回上你家我挨个抽屉翻。');
  ask('','2014-02-12 13:17','翻到了。翻了整整一个抽屉。门口那位阿姨，多谢您留着，您那两颗还得再等等。',[['mrbFind','我拉抽屉时抓到的东西']]);
  ask(Z,'2023-08-16 17:49','我今天刚把它俩扶正了。你来那回先在门口掏了半天，掏出一把皱得像裙子的纸票。',[['waniWash-7','还在我桌子上']]);

  const sheet=post('mrbSheet','room','雨天班手抄页 · 鞋盒盖里打弹子',Wd,'2009-05-19 06:23',
    '雨里打不了球的来窗底下。鞋盒翻面，四边压扁，两粒珠子排好队。蓝的在前头挨手指，黄的在远处挨撞。拿粉笔画个圈，看谁能把黄珠的心留在圈里。',
    {board:'少年活动室',tags:'弹子盘 打弹子 玻璃球 旧游戏 弹珠游戏 南街 雨天班 鞋盒盖 球路 碰撞 课后班 木珠',
      detail:'在左手画一个小半月，给蓝珠留起点。圈要比珠子宽两指。黄珠走到圈里先别喊，再过一会儿，它说不定还往外蹓。两颗歇好才算。\n第二副换个低一点的圈。蓝珠擦上边，黄珠往下走。第三副在中间摆只空线轴，隔着线轴过不去的，跟盒盖的边上借一条路。\n等晴了，把粉笔圈擦干净，线轴拔走，盖子往鞋盒上一扣，还能还回去。'});
  sheet('半码','2009-05-19 08:23','还我两只干净的。早上换季，小的卖完啦。');
  sheet(B,'2009-05-19 11:34','您最后那句赶紧划了，昨天那两副鞋盒边上都插了铅笔。');
  sheet('','2009-05-19 11:48','插的半截。这样就能接着坐在窗台上玩，另一头搭在书上。');
  sheet(L,'2009-05-20 17:19','我画了个这么大的圈，里头能站一排小人。外公说给它们也配个盒盖。');
  sheet('纸飞机','2009-05-20 18:32','能带一粒小钢珠来吗？我这粒打出去，书包上的两个扣子都能跟着跑。');
  sheet('','2009-05-20 19:04','你先把扣子缝牢。明天玩我带的两颗，两颗差不多重，好找劲儿。');
  sheet(U,'2018-07-09 11:51','有位小老师拿这张问我，桌上只摆一只大线轴行不行。我拿球拍给她当了一回墙。',[['mrbClass','暑假窗下多开了一桌']]);

  const photo=post('mrbPhoto','pic','小脚印旁边，两颗亮得像汽水',L,'2009-05-22 19:54',
    '我踮脚照的。左手那粒有棵树，右手那粒有两个太阳。等我把底片拿给外公看，标记的地方都给他摸得白白的。',
    {board:'随手拍',tags:'弹珠 旧相片 木纹 鞋盒 小脚印 口袋 汽水 亮珠 雨天班',links:[['mrbSheet','今晚只许打第一副']]});
  photo('半码','2009-05-22 20:07','大的那排是客人踩的，小的那排我也想知道。');
  photo(B,'2009-05-22 20:22','我早上从床底下拽这盒子，里头那团东西还有点打呼噜。');
  photo('','2009-05-22 20:26','嘘。你们两个看见它睡觉不能挪它。它给我当过裁判。');
  photo(Wd,'2009-05-23 05:47','好裁判。两只前爪一按，场上的东西全歇了。');
  photo('半码','2009-05-23 07:41','抓着了。我要在铺子背面挂个大牌子，本店的裁判，夜里不外借。');
  photo('','2013-04-03 16:40','那条白线是里面裂开了吗？放大了，跟我衣服上的线头差不多粗。');
  photo('斜口刀','2013-04-03 17:12','你仔细看那两块白的，左边都带个方角。上午照的吧？我看像两扇窗。');

  const find=post('mrbFind','room','一对圆拉手 · 南街窗下工具抽屉',Wd,'2014-02-12 10:28',
    '抽斗的铜环掉了，半大小子们找不到地方使劲，指甲在木板上抠出半个月亮。我把两只旧玩意儿打通，穿棉绳，一个拴左边，另一个拴右边。小外孙女今天拉了一把，一条街都听见她叫外公。',
    {board:'街坊手艺',tags:'抽屉 拉手 木珠 玻璃珠 弹珠 认领 木头 旧鞋盒 南街 棉绳 工具箱',links:[['mrbPhoto','拴上去以前的样子'],['mrbWood','做抽屉的人']]});
  find(L,'2014-02-12 10:41','我还在低头往抽屉里翻，一只手在外头捏着那粒，捏到了那棵树。');
  find('','2014-02-12 10:48','这树长得规矩，顺着年轮长。旧板头上剜出来的，那一截我留得最久。');
  find(B,'2014-02-12 11:27','漆是我帮着刷的。我当时叮嘱您别往里加蓝墨水，过年洗手一盆水都泛蓝。');
  find('','2014-02-12 11:32','漆干了我才给她的。你看你裤子后面两片手印，印子可比她的手大。');
  find(L,'2014-02-12 13:08','外公，你让我一学期找一双手里已经抓着的木珠！谁再笑，我让他一人拉一边。',[['mrbAsk','我得去给洗衣店回一声']]);
  find('九号窗','2014-02-12 19:57','把绳结再往里收一点。绳子留长了，打完弹珠都能接着摇跳绳。');
  find(B,'2018-07-09 15:31','左手拉一个，右手拉一个，腾不出手来拿线。我给中间缝了个带口的小兜，正好挂一只。',[['mrbLine','抽屉边上一圈花布']]);

  const linePic=post('mrbLine','pic','谁把我家后巷缝到这个布兜上了',B,'2018-07-09 14:12',
    '拆了件旧罩衫，剪下一只兜，拴在工具抽屉上。中午回来多了根橘线，从街头到街尾还绕了个大弯儿。我家那条巷子往哪儿走，闺女绣得比我认得还清楚。',
    {board:'街边小景',tags:'针线活 绣花 线路图 球路 粉笔印 布兜 南街 后巷 线轴',links:[['mrbFind','布兜原来挂这儿']]});
  linePic(L,'2018-07-09 14:27','……我今天没出去。您坐下，跟我打一盘。');
  linePic('线疙瘩','2018-07-09 15:01','看起来面线紧了点，过拐弯的时候，背面有没有多出来一点线？');
  linePic('','2018-07-09 15:08','翻开一看，多出一条蓝的，比橘的还要歪。');
  linePic(Wd,'2018-07-09 16:25','街坊们，你们看这巷子拐第一道弯的地方。要真有那么根柱子，我的板车怎么过去的？');
  linePic(L,'2018-07-09 17:20','柱子借了您桌上的空线轴。拐到那儿的时候我趴下来，看蓝珠从底下一溜烟过了。',[['mrbClass','拿手指顺着跑一遍']]);
  linePic('','2018-07-09 18:02','行，我女儿拿两条球路给我绣了张回家的地图。我下班可得把线轴搬开。');

  const lesson=post('mrbClass','room','窗台这堂课，带一张复写纸',L,'2018-07-09 10:18',
    '放假头一回带雨天班。外公站门口，手伸得老长，一路指到黑板那里。我先把他的围裙借过来，往兜里装了复写纸，滚过一遍，掀开，就能看见刚才那一趟。',
    {board:'少年活动室',tags:'复写纸 雨天班 打弹珠 球路 碰撞 借边 弹子 打玻璃球 玻璃弹子 街道图',
      detail:'先在纸底下画圈。换成一对大小相同的玻璃珠，底下留的印比小木珠清楚。滚慢的时候只有一排点，描一下连起来。\n两个孩子各跟一粒，我请门口那位看着蓝的。等最后一位把纸揭起来，老师先笑了。蓝珠半道跑回自己跟前，另一粒沿着窗台下的缝，一直滚到教室那头。门口那位说，哎，这条路我熟。',
      links:[['mrbSheet','老师的老师那张手抄页'],['arcRule-5','教练讲过一个跟着墙走的小朋友']]});
  lesson(U,'2018-07-09 11:58','回拐的那颗，一碰上边就要拿拍子挡。职业病，手已经伸出去了。');
  lesson('','2018-07-09 12:05','多谢您挡那一下，不然它就掉我饭盒里了。第二副还缺根轴，圆的就行。');
  lesson('九号窗','2018-07-09 12:34','门房放了一袋。里面有两只较胖，原先缠过裤边上的松紧带。');
  lesson(Wd,'2018-07-09 13:14','门口那位想问问，当老师了怎么还是把我的围裙拿反了？');
  lesson('','2018-07-09 13:21','您又没告诉我，开襟那边两个兜缝一起了！我一掏两只手在里面碰了个头。');
  lesson(B,'2018-07-09 18:20','明天把纸带回来。拐弯的地方先压一针，线才跟得上。',[['mrbLine','头一张的背面']]);
  lesson('','2022-09-10 18:45','靠窗那排已经坐不下了。来晚的同学，从这儿开个小窗，跟我们一起打。',[['mrbPlay','三副弹子盘']]);


  const play=post('mrbPlay','room','两颗歇好 · 南街玻璃弹珠',L,'2022-09-10 18:32',
    '弹蓝的，撞橘的。等两颗都停了，橘珠的心落在粉笔圈里就算。先弹一颗试试，再换副盘。留下来的球路，我妈教你缝到布上。',
    {board:'机房游艺',tags:'弹珠 弹珠游戏 弹珠小游戏 玻璃弹珠 打弹珠 玻璃球 打玻璃球 打弹子 弹子游戏 弹子盘 弹球 弹球游戏 玻璃弹子 玩弹珠 玻璃珠 两颗玻璃弹珠 两颗歇好 两粒弹珠 两颗珠子 弹玻璃珠 撞球 台球 小时候的游戏 游戏厅 南街 洗衣店 蓝夹子 筆筒 笔筒 撞弹珠 弹珠台 弹珠盘 玻璃弹球 弹猪 弹珠游系 玻璃弹猪 玻璃谈珠 玻离弹珠 打弹朱 談珠 彈珠 彈珠遊戲 玻璃彈珠',
      detail:'旧盒子换了三回。最早那只盖子上有鞋印，后来晒脆了。第二只底下垫了复写纸，两粒玻璃珠走过的地方，揭起来有蓝印。第三只留在电脑里，今天轮到你把这一条线画完。\n直街拿来试手，晾衣场得往下走，后巷有人放了一只大线轴。试着只擦橘珠一点边。嫌手上没准头就看粉笔线，想看别人的起手也可以先借一条。',
      links:[['mrbCup','布老虎收走的那些球路'],['mrbClass','复写纸留下来的第一幅'],['arcRule-5','跟教练学贴墙看球路']]});
  play('图书角','2022-09-10 18:36','我先打的晾衣场，第一回直接把橘的送到隔壁晒被子的架子底下。');
  play('','2022-09-10 18:39','它停在圈的外头还是旁边？外头要收点劲儿。旁边得挪手指。');
  play('图书角','2022-09-10 18:47','刚看到“停”。我一看它进圈，回头就去跟外头等的人拍手。');
  play(Wd,'2022-09-10 19:25','窗下那副的线轴谁拿下来的？我拿它垫书，书倒了，猫也跟着醒了。');
  play(B,'2022-09-10 19:41','您看看围裙兜。今天给您缝开了，左边那只现在能一直摸到底。');
  play('半码','2022-09-11 08:32','昨天来我这儿画粉笔圈的小姑娘，说爸爸会让珠子贴边再弹回来，她只好扶着盒盖。',[['cnrHalf-8','来借粉笔的父女']]);
  play(U,'2022-09-11 13:52','后巷那个大个儿的，别怕撞。跟它借一下力，绕出去像个写反的七。');
  play('','2022-09-11 14:21','刚才我外公在第一副盘上打出一个八，半天不让人动鼠标。已经描下来了，给他画围裙上。');

  const band=post('mrbCup','forum','收球路，给笔筒做件小衣裳',B,'2022-09-10 16:33',
    '今天活动室桌上摆了十来个笔筒，套的都是从旧衣服上拆的袖口。画得顺的给我，不顺的也给我。剪掉两头，留下中间那个弯儿，针脚缝密一点，手就能沿着它找回家。',
    {board:'做着玩',tags:'笔筒套 布套 旧袖口 旧衣服 球路 两颗歇好 缝衣服 玻璃弹珠 手工',links:[['mrbLine','我最喜欢的那条巷子'],['mrbTiger','来店里选块布']]});
  band('九号窗','2022-09-10 16:51','有一截罗纹口，你量的时候别抻，松开手会缩回去。');
  band('','2022-09-10 17:13','我手里的这截一缩，街头卖鞋的跟街尾打柜子的都碰到一块了。');
  band(Wd,'2022-09-10 18:02','挺好。我送一只抽斗过去，他给我送一双鞋回来，咱俩都不用推车。');
  band(L,'2022-09-10 18:41','晚上机房这边也能领。腕子伸得再远都不怕丢，挨一下边它就往回走。',[['mrbPlay','给笔筒送一条路']]);
  band('线疙瘩','2022-09-10 20:23','我缝到一半才想起来，线轴也给我缝进去了。家里现在有个笔筒多只耳朵。');
  band(Z,'2023-08-16 17:55','能给我的也来一个吗？今天一收拾才发觉，桌前这只已经晃悠了好久。',[['waniWash-7','底下两颗小东西']]);
  band('','2023-08-16 18:12','行。下边让它空出来一圈。免得那两颗一躲进去，又有人翻一年抽屉。');

  Q.people[Wd]={id:'mrbWood',ico:'folder',sig:'两个拉手，一手一个。',online:'刨子开工以前，太阳刚挨着窗台',
    friends:[B,L,'半码','图书角'],hobby:'修旧抽屉，捡有小树杈的板头做玩具',avatars:['2009 卷刨花的木刨','2014 两只珠子拉手','2022 借出去的围裙']};
  const wood=post('mrbWood','home','哪位拿走了我那一撮木头卷儿',Wd,'2009-05-16 06:45',
    '昨天挑了一撮，拿手指压一压，一放开，它还能跳得老高。吃个早饭回来，窗边压着一撮面条。花卷没吃完，面条倒知道往人碗里添。',
    {skin:'lemon',tags:'木工 刨花 抽屉 木刨花 南街 旧玩具'});
  wood(L,'2009-05-16 07:23','借一下给纸娃娃烫头。面条要是生的您别吃，我回来拿。');
  wood('','2009-05-16 08:02','多余的给它爸爸粘两撇胡子。他画好几个月，脸上就两个鼻孔。');
  wood('','2013-04-04 06:33','围裙口袋里清出半块油石，裤兜里两根木钉。怎么就没有她找的那种圆家伙呢。',[['mrbAsk','一个兜往另一个兜里送东西']]);
  wood('','2014-02-12 11:03','抽屉给你们看归看，两个拉手还得给我留着。没有它们，抽屉里那把备用的拉手就拿不出来了。',[['mrbFind','左边一颗，右边一颗']]);
  wood(B,'2014-02-12 17:29','要不要我给您留条绳？绕在床头，一睁眼拉一下，连门都不用出了。');
  wood('','2018-07-10 06:16','把围裙给了孙女。俩口袋里有一半东西，我自己都忘了放了多少年。');
  wood('','2022-09-11 15:14','长线绣围裙上了。今天拿刨子，掉下来的木头卷儿正好落在一道弯上，剪短了就是猫尾巴。',[['mrbPlay-8','她说我写了个八']]);

  Q.people[B]={id:'mrbTiger',ico:'cat',sig:'袖口放一寸，明年还够。',online:'下午试完衣服，门口换灯泡的时候',
    friends:[Wd,L,'九号窗','线疙瘩'],hobby:'把旧衣裳改成小布兜，专门多缝一只给人找',avatars:['2009 裁剩的虎头','2018 两个兜一条街','2022 蓝格笔筒套']};
  const tiger=post('mrbTiger','home','裙子要两个大兜，能装一整盒粉笔',B,'2009-05-17 12:15',
    '我问我闺女一盒粉笔多大，她两只手一比划，得有半张桌子。刚给她缝好，试衣服的时候就往里面塞了两只鞋。我给她量的是个书包吧。',
    {skin:'lotus',tags:'衣兜 口袋 缝衣服 南街 粉笔 罩衫'});
  tiger(L,'2009-05-17 12:36','带鞋过去换盒子。您等我半个小时，我两边兜里还能各装一只猫。');
  tiger('半码','2009-05-17 12:48','空盒子给你留一只。猫得给我放回秤旁边，今天有客人带着小鱼来找它。',[['cnrHalf','门口那条小尺']]);
  tiger('','2013-04-03 20:12','左边有一道缝，右边也有一道。看着衣摆兜了东西鼓鼓的，摸一圈摸不着，人能急得跳脚。');
  tiger('','2014-02-12 12:02','我爸把我给他刷的两颗珠子穿绳上了。我养个闺女，这两天上家里来就喊他一个人。');
  tiger('','2018-07-11 18:40','布兜翻过来缝了两回。背面头一回能看见她上课在干什么，两条歪歪扭扭的线，最后还绣了个圈。',[['mrbLine','拆线之前拍了一张']]);
  tiger('九号窗','2018-07-11 19:02','那背面我得拿来给我这儿学着打线结的人看看。总有人说反正背面看不见。');
  tiger('','2022-09-10 16:49','给笔筒做了袖口，孩子说还要一个领口。我又得回去量它脑袋。',[['mrbCup','试试合不合身']]);

  Q.people[L]={id:'mrbLeaf',ico:'star',sig:'等这颗也歇好。',online:'下过雨，门口的积水刚好能照人',
    friends:[B,Wd,'路由表','纸飞机'],hobby:'捡梧桐籽，在旧盒盖上给孩子们画小路',avatars:['2009 半张梧桐叶','2013 蓝珠里的小树','2022 盒边那道粉笔圈']};
  const leaf=post('mrbLeaf','home','吹不响的那片叶子也留着',L,'2009-05-18 18:54',
    '用指甲折一道，凑到嘴边一吹，嗡。刚才那声是楼下拉板车的。我这片一点声也没有，折起来给书夹住了，明天抽出来再吹。',
    {skin:'sea',tags:'梧桐叶 梧桐哨 梧桐籽 板车 雨天班 弹珠'});
  leaf('纸飞机','2009-05-18 19:03','我明天带两片来。你那片拿去夹哪本书了？上回我把一整个秋天夹进去了，全忘了。');
  leaf('','2009-05-18 19:09','那本大片的字典。叶子夹在叶字那儿，你下回也试试。');
  leaf('','2013-04-03 20:55','今天掏口袋找取衣票，掉出来一把梧桐籽。洗衣店也有一把，阿姨说树底下来一阵风，街上人人都有。',[['waniWash','柜台上摆着什么']]);
  leaf('','2014-02-12 14:02','小时候那粒蓝珠，怎么转都有棵树。今天抓在手里才知道整颗都是树。');
  leaf('','2018-07-09 19:30','有个小的问我老师能不能在圈里画把椅子。画完椅子，他又给外公拽了一把真的来。',[['mrbClass','门口那位坐下了']]);
  leaf(Wd,'2018-07-10 06:22','坐下倒好，刚坐下就给我派了一活儿，要我把脚底下那截木头锯成一双鞋。');
  leaf('','2022-09-11 15:20','今天我坐门口，新来的小老师拿一片叶子，折一下就响。我等了十几年才听见这声。',[['mrbPlay','进小窗打弹子']]);

  Q.doorbell.mrbWood=[
    '进屋先抬脚。刚刨下来的这一地卷儿，我都扫过三回了。','刨花也有人来收吗？',
    '小的那位先挑，一头卷的给娃娃当刘海，两头卷的给当爹的粘胡子。余下的我才有份。','mrbLeaf-2','她还把叶子收进了字典'
  ];
  Q.doorbell.mrbTiger=[
    '两边衣兜都给我掏一掏，尤其袖口，折进去的地方能藏半把梧桐籽。','有多少东西能从袖口里掉出来？',
    '前几天掉出半截粉笔，一根猫胡子。我去问猫，猫正在别人家当裁判。','mrbPhoto-4','这位眼睛好，一次能看两颗'
  ];
  Q.doorbell.mrbLeaf=[
    '今天小朋友还没来齐。前排有把大椅子，您先坐，扶手底下记得摸一摸。','扶手底下压了张蓝纸？',
    '那是头一张复写纸。橘珠走了个大弯，我妈都顺着这道印子找到我们家了。','mrbLine','看看她给我们家画的路'
  ];
  for(const id of ['mrbPhoto','mrbLine'])Q.covers[id]=()=>Q.coverCanvas('data-mrb="'+id+'"',W,128);

  // 盒底铺纸，按滚动阻力近似匀减速。两珠等重，接触时只沿连心线交换冲量。
  const W=322,H=180,R=8,drag=106,step=1/240,range=72;
  const speeds=[165,194,216,238,262,289,321,357,399];
  const desks=[
    {title:'直街',cup:[270,90],pins:[[186,45,13],[186,135,13]]},
    {title:'晾衣场',cup:[255,138],pins:[[193,76,15],[226,45,10]]},
    {title:'后巷',cup:[262,72],pins:[[198,91,23],[268,143,9]]}
  ];
  const clamp=(v,l,h)=>Math.min(h,Math.max(l,v));
  function shot(index,aim,power){
    const {cup,pins}=desks[index],theta=aim*Math.PI/180;
    const blue={x:49,y:90,u:speeds[power-1]*Math.cos(theta),v:-speeds[power-1]*Math.sin(theta)};
    const amber={x:128,y:90,u:0,v:0};
    const frames=[],events=[];
    let hits=0,banks=0,spools=0,nearest=Infinity;
    const save=()=>frames.push([blue.x,blue.y,amber.x,amber.y]);
    function knock(kind){
      const frame=frames.length;
      if(kind==='wall')banks++;
      else if(kind==='pin')spools++;
      else hits++;
      events.push([frame,kind]);
    }
    function move(b){
      const speed=Math.hypot(b.u,b.v);
      if(speed<.01){b.u=b.v=0;return;}
      const left=Math.max(0,speed-drag*step),ratio=left/speed;
      const dt=(1+ratio)*.5*step;
      b.x+=b.u*dt;b.y+=b.v*dt;b.u*=ratio;b.v*=ratio;
      for(const [k,v,max] of [['x','u',W],['y','v',H]]){
        if(b[k]<23||b[k]>max-23){
          const sign=b[k]<23?1:-1;
          b[k]=clamp(b[k],23,max-23);
          if(b[v]*sign<0){b[v]*=-.89;knock('wall');}
        }
      }
      for(const [x,y,r] of pins){
        const dx=b.x-x,dy=b.y-y,d=Math.hypot(dx,dy);
        if(d>=r+R||d===0)continue;
        const nx=dx/d,ny=dy/d,c=b.u*nx+b.v*ny;
        b.x=x+(r+R)*nx;b.y=y+(r+R)*ny;
        if(c<0){b.u-=1.84*c*nx;b.v-=1.84*c*ny;knock('pin');}
      }
    }
    save();
    for(let i=1;i<=1200;i++){
      move(blue);move(amber);
      const dx=amber.x-blue.x,dy=amber.y-blue.y,d=Math.hypot(dx,dy);
      if(d<2*R&&d>0){
        const nx=dx/d,ny=dy/d,c=(blue.u-amber.u)*nx+(blue.v-amber.v)*ny;
        const push=R-d*.5;
        blue.x-=nx*push;blue.y-=ny*push;amber.x+=nx*push;amber.y+=ny*push;
        if(c>0){
          const j=.97*c;
          blue.u-=nx*j;blue.v-=ny*j;amber.u+=nx*j;amber.v+=ny*j;
          knock('touch');
        }
      }
      const dist=Math.hypot(amber.x-cup[0],amber.y-cup[1]);
      nearest=Math.min(nearest,dist);
      if(!(i%4))save();
      if(!blue.u&&!blue.v&&!amber.u&&!amber.v)break;
    }
    save();
    const gap=Math.hypot(amber.x-cup[0],amber.y-cup[1]);
    return {frames,events,nearest,gap,hits,banks,spools,win:gap<=20};
  }

  const night='#272449',ivory='#fff2cd',ruby='#c85237',gold='#ffbc58',aqua='#89e7ef';
  const boxFrame=(g,x,y,w,h,fill,edge=night)=>{
    g.box(x,y,w,h,edge);g.box(x+1,y+1,w-2,h-2,fill);
  };
  function disc(g,x,y,r,fill,edge=night){
    g.dot(x,y,r,r,edge);g.dot(x,y,r-1,r-1,fill);
  }
  function ring(g,x,y,r,col,size=1,dashes=0){
    let last;
    for(let i=0;i<=96;i++){
      const a=i*Math.PI/48;
      const X=Math.round(x+Math.cos(a)*r),Y=Math.round(y+Math.sin(a)*r);
      if(i&&(!dashes||i%dashes<dashes*.72))g.line(last[0],last[1],X,Y,col,size);
      last=[X,Y];
    }
  }
  function fabric(g,x,y,w,h,col,pale){
    g.box(x,y,w,h,col);
    for(let i=x+1;i<x+w;i+=6)g.box(i,y,1,h,pale+'39');
    for(let j=y+2;j<y+h;j+=6)g.box(x,j,w,1,pale+'39');
    for(let j=y+2;j<y+h;j+=3)for(let i=x+2;i<x+w-2;i+=6)g.box(i,j,2,1,'#fff9ed1c');
  }
  function marble(g,x,y,warm=false,turn=0,r=8){
    const {box,dot,line,pt}=g;
    x=Math.round(x);y=Math.round(y);
    const colors=warm?['#aa4137','#eb702c','#ffad37','#ffe584']:['#224576','#2171b9','#26bdec','#8ef9f3'];
    dot(x+2,y+r-1,r+1,Math.max(2,Math.round(r/3)),'#1b1a4255');
    disc(g,x,y,r,colors[0]);dot(x,y-1,r-2,r-2,colors[1]);
    dot(x,y-2,r-3,r-3,colors[2]);dot(x+1,y-2,r-5,r-5,colors[3]);
    const v=(turn%32)*Math.PI/16;
    for(let n=-r+3;n<=r-3;n++){
      const y2=Math.round(Math.sin(v+n*.4)*1.7);
      if(warm)box(x+y2-1,y+n,2,1,'#bd413cc9');
      else box(x+n,y+y2-1,1,2,'#195e9aaf');
    }
    line(x-3,y+r-3,x+2,y+r-3,colors[3]);pt(x+4,y+r-4,colors[3]);
    box(x-r+3,y-4,3,2,'#ffffff');box(x-r+4,y-5,2,2,'#ffffff');pt(x+1,y-r+2,ivory);
    if(warm)dot(x,y,1,1,'#fffef2');
  }
  function spool(g,x,y,r){
    const {box,line,dot,pt}=g;
    dot(x+1,y+5,r,r,'#161f4440');disc(g,x,y,r,'#9f5339');
    dot(x,y-2,r-2,r-3,'#face7a');
    ring(g,x,y,r-4,'#cb8141');
    for(let i=-r+5;i<r-4;i+=4){
      const h=Math.round(Math.sqrt((r-4)**2-i*i));
      box(x-h+1,y+i,h*2-1,1,'#e39a50');
    }
    if(r>=12){
      for(let i=0;i<r*2-4;i+=4){pt(x-r+2+i,y-1,ivory);pt(x-r+2+i,y+1,ruby);}
      line(x-r+4,y-4,x+r-4,y-4,ivory);
    }
    const h=Math.max(3,Math.round(r*.28));
    disc(g,x,y,h,'#893d38');dot(x,y+1,h-2,h-2,night);
    box(x-r+3,y-3,2,3,'#fff5c7');
  }
  function plate(g,index){
    const {box,line,pt,dot,star,wire}=g;
    const {pins,cup:[cx,cy]}=desks[index];
    const shades=[
      ['#164e62','#31727a','#205865','#69aaa5','#e9b527'],
      ['#413c68','#6c5277','#493c67','#af829c','#ea9265'],
      ['#253b68','#436395','#2d4371','#608cb4','#ffba68']
    ][index];
    boxFrame(g,0,0,W,H,'#8d4637');boxFrame(g,2,2,W-4,H-5,'#e2a561','#613334');
    boxFrame(g,6,6,W-12,H-12,'#834035','#ffdd91');
    boxFrame(g,10,10,W-20,H-20,'#56303b','#672d30');
    box(13,13,W-26,H-26,night);
    for(let i=0;i<35;i++){
      const x=7+i*9,y=i%2===0?3:5;
      box(x,y,6,1,'#bf7546');box(x,H-y-4,6,1,'#c8814a');
    }
    for(let i=0;i<14;i++){box(4,10+i*12,2,6,'#b76c47');box(W-6,10+i*12,1,6,'#ffa965');}
    for(const x of [8,W-9])for(const y of [8,H-9]){
      disc(g,x,y,5,'#bc6b3f');disc(g,x,y,3,'#ffd17a','#6f3b36');
      line(x-1,y+1,x+1,y-1,'#8e4f36');
    }
    for(let i=0;i<15;i++)boxFrame(g,77+i*12,H-11,7,5,i===7?'#e96737':'#ffe090');
    box(15,15,292,150,shades[1]);
    for(let i=0;i<16;i++)box(15,15+i*9,292,4,shades[0]+'22');
    for(let i=0;i<65;i++)box(16+(i*23)%286,17+(i*37)%143,2+(i%4),1,'#fff7c915');
    // 盒底原有的沿街广告仍从粉笔线下面透出来。
    for(let i=0;i<12;i++){
      const x=16+i*24,h=12+(i*7+index*3)%19;
      box(x,165-h,24,h,shades[2]);box(x+3,162-h,14,3,shades[2]);
      for(let j=166-h;j<158;j+=6)for(let u=3;u<22;u+=6)box(x+u,j+1,3,3,(i+j+u)%3?shades[3]+'66':shades[4]+'62');
    }
    wire(15,25,306,19,13,shades[2],2);
    for(const x of [36,87,135,209,270]){
      const y=Math.round(25+(x-15)*.09-(x-15)**2*.000381);
      line(x,y-2,x,y+5,shades[2]);dot(x,y+5,2,2,'#ffe6ac96');
    }
    if(index===1){
      for(let i=0;i<3;i++){
        const x=67+i*36,y=33+i;
        box(x,y,15,12,['#9487ad','#d09891','#9282a2'][i]);
        box(x-3,y,4,6,'#af99a8');box(x+14,y,4,6,'#af99a8');
        box(x+2,y-2,2,4,'#e4c789');box(x+11,y-2,2,4,'#e4c789');
      }
    }else{
      for(let i=0;i<8;i++)star(27+34*i,19+(i*17)%19,'#fdf7c163',1);
    }
    box(15,15,292,3,'#17124244');box(15,15,3,150,'#17124244');
    for(let j=30;j<158;j+=12){box(14,j,4,1,'#f2e4ad83');box(304,j,4,1,'#f2e4ad83');}
    // 粉笔圈比珠子宽，判定以珠心为准。
    dot(cx,cy,20,20,'#fff4ae28');
    ring(g,cx,cy,23,'#ffe29f',1,8);ring(g,cx,cy,20,ivory,2);
    star(cx,cy,'#fffdd8',4);box(cx-1,cy-1,3,3,ivory);
    for(const [x,y,r] of pins)spool(g,x,y,r);
    for(const [x,col] of [[49,aqua],[128,'#ffda89']]){
      ring(g,x,90,11,col,1,8);line(x-2,90,x+2,90,col);line(x,88,x,92,col);
    }
    for(let i=0;i<5;i++)box(22+i*4,89,2,2,'#aeedf2aa');
  }
  const scenes=[],inks=new WeakMap();
  function layout(c,index){
    if(!scenes[index]){scenes[index]=art(null,W,H);plate(scenes[index],index);}
    if(!inks.has(c))inks.set(c,art(c,W,H));
    const g=inks.get(c);
    g.ctx.drawImage(scenes[index].c,0,0);
    return g;
  }
  function trail(g,frames,end,preview=false){
    for(const j of [0,2]){
      let mark=0;
      const col=j?'#ffcc70':'#97ebff';
      for(let i=1;i<=end;i++){
        const now=frames[i],before=frames[i-1];
        mark+=Math.hypot(now[j]-before[j],now[j+1]-before[j+1]);
        if(mark<4)continue;
        mark=0;
        g.box(now[j]-1,now[j+1]-1,2,2,col+(preview?'bc':'f8'));
      }
    }
  }
  function draw(c,s,path,f=0,view='aim'){
    const g=layout(c,s.idx),frames=path.frames;
    const [bx,by,ax,ay]=frames[f],aiming=view==='aim';
    if(!aiming)trail(g,frames,f);
    if(aiming){
      if(s.trace){
        trail(g,frames,frames.length-1,true);
        const last=frames.at(-1);
        ring(g,last[2],last[3],8,'#ffc150',1,7);
        g.star(last[2],last[3],ivory,3);
      }
      const t=-s.aim*Math.PI/180,len=27+s.power*3;
      const arrow=(dist,wide)=>[bx+dist*Math.cos(t)-wide*Math.sin(t),by+dist*Math.sin(t)+wide*Math.cos(t)];
      for(let n=11;n<len;n+=4)g.box(...arrow(n,0),3,2,'#fff4ba');
      for(const side of [-1,1])g.line(...arrow(len,0),...arrow(len-6,side*4),ivory,2);
    }
    marble(g,bx,by,false,f);marble(g,ax,ay,true,-f);
    if(view==='end'&&path.win){
      const [x,y]=desks[s.idx].cup;
      for(const [dx,dy] of [[17,-13],[-17,13],[-20,-10],[12,19]])g.star(x+dx,y+dy,'#fff7b4',3);
    }
  }

  function wooden(g,x,y,r,warm){
    const {line,dot,pt,box}=g;
    const light=warm?'#f2bd61':'#6fc4d3',deep=warm?'#8f4632':'#2e5382';
    dot(x+3,y+3,r,r,'#3c27384e');disc(g,x,y,r,light,deep);
    for(let i=-r+2;i<=r-2;i+=4){
      const h=Math.floor(Math.sqrt((r-2)**2-i*i));
      for(let n=-h+1;n<h;n++)pt(x+i+Math.round(Math.sin(n*.42)*1.4),y+n,deep+'82');
    }
    line(x+2,y+r-2,x-1,y-2,deep,2);line(x-1,y-2,x-6,y-6,deep,1);
    line(x,y+1,x+5,y-5,deep,2);line(x+4,y-4,x+4,y-8,deep);
    box(x-r*.62,y-r*.64,Math.ceil(r*.48),Math.ceil(r*.25),'#fffce3da');
    box(x-r*.08,y-r*.64,Math.ceil(r*.18),Math.ceil(r*.25),'#fffce3cf');
  }
  function dress(g,x,y,k=1){
    const {poly,box,line}=g;
    poly('#526b89',[x+6*k,y,x+14*k,y,x+18*k,y+20*k,x+2*k,y+20*k]);
    line(x+6*k,y,x+8*k,y-5*k,'#ac6f47',k);line(x+8*k,y-5*k,x+11*k,y-5*k,'#ac6f47',k);line(x+11*k,y-5*k,x+13*k,y,'#ac6f47',k);
    box(x+5*k,y+9*k,10*k,7*k,'#afc69f');box(x+5*k,y+9*k,10*k,k,ivory);
    box(x+9*k,y+10*k,k,6*k,'#75858a');
  }
  function paws(g,x,y,k=1){
    const {dot}=g;
    dot(x,y,k*3,k*2,'#8d5b43');
    for(const [dx,dy] of [[-4,-3],[-1,-5],[2,-5],[4,-3]])dot(x+dx*k,y+dy*k,k,k,'#9b6c51');
  }
  function pulls(g,x,y){
    boxFrame(g,x,y,27,20,'#c37c49');boxFrame(g,x+2,y+3,23,14,'#fbce82','#8d553e');
    for(const [k,col] of [[7,'#2c769b'],[18,'#e67539']]){
      disc(g,x+k,y+10,4,col);g.box(x+k-2,y+8,2,2,ivory);
    }
  }
  function steel(g,x,y){
    const {box,line,poly}=g;
    poly(night,[x,y+5,x+20,y+5,x+24,y+8,x+24,y+14,x,y+14]);
    box(x+1,y+6,19,6,'#d3965a');box(x+2,y+7,15,1,'#f9d496');box(x+19,y+9,4,3,'#995438');
    line(x+9,y+5,x+13,y-4,night,4);line(x+10,y+5,x+14,y-4,'#b3c7d2',2);
    line(x+7,y+4,x+5,y-2,'#97482d',3);box(x+1,y-2,8,2,'#d08348');
  }
  Q.portrait('卷刨花的木刨',g=>{
    steel(g,3,13);
    g.wire(8,10,21,10,-11,'#ffe2a2');g.wire(8,11,21,11,-11,'#ecb46a');g.line(21,10,17,8,'#a35f35');
  });
  Q.portrait('两只珠子拉手',g=>pulls(g,2,6));
  Q.portrait('借出去的围裙',g=>dress(g,6,9));
  Q.portrait('裁剩的虎头',g=>{
    for(const x of [8,23])disc(g,x,9,5,'#d65c38');
    g.dot(16,17,13,11,night);g.dot(16,17,12,10,'#fca447');
    for(const x of [10,21]){
      disc(g,x,16,4,ivory);g.box(x-1,15,2,3,night);
      g.box(x-2,22,5,2,'#d46439');
    }
    g.box(14,20,4,2,night);g.box(15,8,2,5,night);g.box(12,10,8,1,night);
  });
  Q.portrait('两个兜一条街',g=>{
    fabric(g,3,7,26,18,'#357d84',ivory);
    for(const x of [5,18])boxFrame(g,x,12,9,10,'#d28265');
    g.line(6,20,15,13,ivory);g.line(15,13,24,18,ivory);
  });
  Q.portrait('蓝格笔筒套',g=>{
    for(let j=0;j<4;j++)g.line(10+j*4,16,7+j*6,3+j%2*3,[gold,ruby,aqua,ivory][j],3);
    boxFrame(g,5,12,22,16,ivory);fabric(g,6,13,20,12,'#285e8b',aqua);g.line(7,21,24,16,gold,2);
  });
  Q.portrait('半张梧桐叶',g=>{
    g.poly('#e7ad43',[3,5,14,10,20,3,21,12,29,9,25,21,13,24,4,18]);
    g.line(5,29,23,10,'#a35537',2);g.line(13,20,10,12,'#a35537');g.line(13,20,22,19,'#a35537');
  });
  Q.portrait('蓝珠里的小树',g=>wooden(g,15,15,11,false));
  Q.portrait('盒边那道粉笔圈',g=>{
    boxFrame(g,2,4,28,24,'#31817c');ring(g,20,15,8,ivory);marble(g,10,19,true,1,6);
  });
  const swatches=[['青格','#24527a','#b6e9eb'],['杏红','#a14448','#ffdaaf'],['竹绿','#216455','#a6eeae']];
  function patch(g,x,y,w,h,style,path,side=0){
    const [,dark,light]=swatches[style];
    boxFrame(g,x-2,y-2,w+4,h+4,ivory);
    fabric(g,x,y,w,h,dark,light);
    for(let u=1;u<w-2;u+=5){
      g.box(x+u,y+1,3,1,light);g.box(x+u,y+h-2,3,1,light);
    }
    const scale=(f,k)=>[Math.round(x+3+(f[k]-15)*(w-7)/(W-30)),Math.round(y+3+(f[k+1]-15)*(h-7)/(H-30))];
    for(const k of [0,2]){
      if((side===1&&!k)||(side===2&&k))continue;
      const color=k?'#ffbe48':'#b8fbff',frames=path.frames;
      let last=scale(frames[0],k);
      for(let i=1;i<frames.length;i++){
        const now=scale(frames[i],k);
        if(last[0]===now[0]&&last[1]===now[1])continue;
        g.line(...last,...now,color,2);last=now;
      }
      g.dot(...last,3,3,night);g.dot(...last,2,2,color);
    }
  }
  function table(g){
    g.grad(0,128,'#69414b','#b6764a','#cb9354');
    for(let i=0;i<40;i++){
      const x=(i*171)%273,y=(i*37)%127;
      g.box(x,y,32+i%15,1,i%3?'#ce935b44':'#61363965');
    }
    for(const y of [31,71,111]){g.box(0,y,322,2,'#6e3933');g.box(0,y+2,322,1,'#de9f66');}
  }
  function photoArt(c,id,s){
    const g=art(c,W,128),{box,line,dot,pt,ctx,wire}=g;
    table(g);
    if(id==='mrbPhoto'){
      boxFrame(g,16,7,249,112,'#b6693c');boxFrame(g,20,11,241,103,'#eaa965');
      boxFrame(g,25,16,232,93,'#edcf94','#8e5d47');
      for(let i=0;i<6;i++){
        const x=50+i*32,y=35+(i%2)*5;
        dot(x,y,6,11,'#ca975e');dot(x,y+9,5,5,'#ca975e');box(x-8,y+5,16,2,'#edcf94');
        paws(g,49+i*28,91-i%2*3);
      }
      for(const x of [273,288]){
        boxFrame(g,x,23,9,82,'#efb642');box(x+2,24,2,79,ivory);box(x+1,24,7,8,ruby);
        g.poly(ivory,[x,105,x+9,105,x+5,115]);box(x+4,112,2,3,night);
      }
      wooden(g,98,63,14,false);wooden(g,148,61,15,true);
      if(s.zoom){
        line(138,97,107,119,night,8);line(139,96,108,118,'#b2714c',4);
        disc(g,167,64,57,'#c9dce0');disc(g,167,64,53,'#fcdfae');wooden(g,167,64,45,false);
      }
    }else if(id==='mrbFind'){
      boxFrame(g,20,10,282,107,'#864532');boxFrame(g,25,14,272,97,'#ae643e');
      boxFrame(g,36,21,250,82,'#32253e');
      const y=s.open?68:23;
      if(s.open){
        boxFrame(g,39,24,243,45,'#815036');
        box(46,27,227,36,'#503648');
        steel(g,60,42);spool(g,200,44,13);
        for(let i=0;i<4;i++)line(99,33+i*7,163,40+i*4,[aqua,ivory,gold,ruby][i],3);
        ring(g,229,43,9,gold,2);ring(g,254,44,9,gold,2);
      }
      const h=s.open?54:78;
      boxFrame(g,37,y,248,h,'#d7884f');boxFrame(g,41,y+4,240,h-8,'#e3a065','#a36140');
      for(let i=0;i<24;i++)box(45+i*9,y+8+(i*29)%(h-19),17,1,'#b46c44');
      for(const x of [101,218]){
        const cy=y+Math.floor(h/2);
        dot(x,cy-8,4,4,night);line(x,cy-8,x,cy+3,ivory,2);
        wooden(g,x,cy+6,16,x>110);dot(x,cy+7,3,3,night);box(x-1,cy+5,3,4,ivory);
      }
    }else{
      fabric(g,18,13,285,98,'#e4c390','#ffe7bf');
      boxFrame(g,46,23,220,84,ivory);patch(g,49,26,214,78,2,shot(2,-7,7),s.reverse?2:1);
      spool(g,282,32,16);spool(g,24,78,13);
      wire(11,78,39,102,27,gold);line(215,103,246,114,'#d7e7ec',2);dot(246,114,3,3,ivory);pt(246,114,night);
    }
  }
  function sleeve(c,band){
    const g=art(c,W,128),{box,line,dot,wire}=g;
    const path=reconstruct(band.idx,band.code);
    table(g);
    boxFrame(g,10,6,302,71,'#383659');g.grad(9,62,'#4e4d82','#ef9483');
    for(let i=0;i<23;i++){
      const x=12+i*13,h=12+(i*13)%28;
      box(x,72-h,12,h,'#3b3d61');box(x+5,69-h,4,4,night);
      for(let j=70-h;j<64;j+=5)box(x+2,j+4,3,2,i%2?'#ffbc79':'#bf7f91');
    }
    wire(12,12,307,19,18,night);
    for(const x of [36,88,240,286])box(x,7,4,67,night);
    box(9,72,303,4,'#c37354');
    for(let i=0;i<7;i++){
      const x=112+15*i,y=4+(i*7)%25;
      line(x,y,x+8-i*3,72,night,8);line(x+1,y+1,x+9-i*3,72,[gold,aqua,ruby,'#8684be'][i%4],6);
      box(x+1,y+1,6,4,ivory);
    }
    dot(161,113,86,9,'#4f3543a6');boxFrame(g,93,40,136,73,'#b4ced2');boxFrame(g,89,37,144,10,'#e7f5f0');
    box(95,92,132,18,'#46667c');box(98,94,126,14,'#8cb1b5');
    // 深浅仅是隔着玻璃的窗光，不给洗衣店失物添可认领特征。
    for(const x of [147,168]){
      disc(g,x,102,8,'#759aa3','#2a5267');dot(x-1,100,5,4,'#b2d1cc');box(x-4,97,3,2,'#fff8e5');
    }
    patch(g,90,48,142,43,band.style,path);
    for(let i=0;i<3;i++)if(band.mask&(1<<i))g.star(99+10*i,54,ivory,2);
    boxFrame(g,254,82,44,31,'#f9de9e');box(259,88,33,1,'#b07851');box(259,91,12,2,ruby);
    boxFrame(g,267,73,10,26,'#4088b6');line(268,76,275,91,aqua,2);dot(271,86,3,3,'#364a6e');
    spool(g,47,98,16);wire(47,102,110,89,31,'#ffdb89');
  }

  const starts=[[[0,3],[0,4],[-6,7],[3,9]],[[4,3],[3,5],[65,7],[8,6]],[[-7,7],[-64,8],[-9,9],[62,9]]];
  const tips=['先照直弹。只要橘珠的心停在粉笔圈里。','往上瞄一点，擦过橘珠的上沿，它就往下走。','中间有线轴，朝下擦一下橘珠，试着从上面绕。'];
  const replies=[
    '木刨花　「这条路直，行。明天送货我就照这么走。门槛那儿请人给我抬把手。」',
    '布老虎　「你拐的这个弯儿在我家窗底下。把床单往上挽一挽，就能看清啦。」',
    '梧桐哨　「给我留个线头。我带的小朋友要拿它接到巷子外头，他说那里还有条小巷。」'
  ];
  const num=(v,lo,hi,base=0)=>Number.isInteger(v)&&v>=lo&&v<=hi?v:base;
  const encode=(aim,power)=>(aim+range)*9+power-1;
  const validCode=v=>num(v,0,range*18+8,null);
  const unpackShot=code=>[Math.floor(code/9)-range,code%9+1];
  const reconstruct=(idx,code)=>shot(idx,...unpackShot(code));
  const numberWon=s=>s.won.reduce((m,v,i)=>m|(v===null?0:1<<i),0);
  function read(){
    const t=S.guest?{}:S.tasks.mrb||{};
    const won=[0,1,2].map(k=>validCode(t.won?.[k]));
    const selected=num(t.selected,0,2);
    const band=t.band&&validCode(t.band.code)!==null?{
      idx:num(t.band.idx,0,2),code:t.band.code,style:num(t.band.style,0,2),mask:num(t.band.mask,1,7,1)
    }:null;
    return {
      idx:num(t.idx,0,2),aim:num(t.aim,-range,range),power:num(t.power,1,9,3),trace:t.trace===true,
      show:t.show===true,won,style:num(t.style,0,2),selected:won[selected]===null?Math.max(0,won.findIndex(v=>v!==null)):selected,
      band,zoom:t.zoom===true,reverse:t.reverse===true,open:t.open===true
    };
  }
  const commit=s=>{S.tasks.mrb=s;persist();};
  const sample=s=>({idx:s.selected,code:s.won[s.selected],style:s.style,mask:numberWon(s)});
  const same=(x,y)=>!!x&&!!y&&['idx','code','style','mask'].every(k=>x[k]===y[k]);
  const direction=n=>n===0?'正中':(n>0?'向上 ':'向下 ')+Math.abs(n)+'°';
  const how=p=>(p.hits>1?'连碰 '+p.hits+' 回':p.hits?'两珠相碰':'两珠错开')+(p.banks?'，借边 '+p.banks+' 回':'')+(p.spools?'，碰轴 '+p.spools+' 回':'');
  const strip=(name,kind,value,min,max,step,lo,hi)=>`
    <div class="mrb-tuner">
      <label><span>${name}</span> <strong data-mrb-value="${kind}"></strong>
       <input type="range" data-mrb-range="${kind}" aria-label="${name}" min="${min}" max="${max}" step="1" value="${value}"></label>
      ${b('mrbNudge',lo[0],kind+':'+(-step),'mrb-knob','aria-label="'+lo[1]+'"')}
      ${b('mrbNudge',hi[0],kind+':'+step,'mrb-knob','aria-label="'+hi[1]+'"')}
    </div>`;
  function desk(s){
    if(S.guest)return `<figure class="mrb-pic"><canvas data-mrb="sample" width="${W}" height="${H}" role="img" aria-label="鞋盒盖上的两颗弹珠与一条粉笔球路"></canvas>
      <figcaption>雨天班样盘 · 弹蓝珠，撞橘珠，两颗都停了才看圈。游客可以翻看这份样盘。</figcaption></figure>`;
    return `<section class="mrb-wrap" aria-label="两颗歇好 · 南街弹子盘">
      <div class="mrb-decks">${desks.map((d,i)=>b('mrbDeck',d.title,i,'mrb-choice')).join('')}</div>
      <div class="mrb-board" tabindex="0" role="application" aria-label="弹子盘。上、下调方向，左、右调力道，空格或回车弹出。P 键暂停或继续。">
        <canvas data-mrb="play" width="${W}" height="${H}" aria-hidden="true"></canvas>
      </div>
      <div class="mrb-result" role="status" aria-live="polite"></div>
      <div class="mrb-controls">
        ${strip('瞄准','aim',s.aim,-range,range,1,['▼','向下调一度'],['▲','向上调一度'])}
        ${strip('力道','power',s.power,1,9,1,['−','减一格力道'],['＋','加一格力道'])}
      </div>
      <div class="mrb-row">
        ${b('mrbFire','弹出去','','mrb-launch')}${b('mrbAgain','看落点','','mrb-button')}${b('mrbTrace','粉笔线','','mrb-button')}
      </div>
      <div class="mrb-row">
        ${b('mrbLend','借个起手','','mrb-button')}${b('mrbReset','重新摆珠','','mrb-button')}${b('mrbRules','怎么玩','','mrb-button','aria-expanded="false"')}
      </div>
      <div class="mrb-guide" hidden>点盒盖瞄准，或拉动瞄准条，用上下键微调。蓝珠擦上沿，橘珠就往下。两颗都静下来，橘珠的白点留在圈内才算。盘子随便换，打出一条就能缝。<br>点「粉笔线」先看预计走法。想试别人的办法，按「借个起手」，多按几次换条路，自己弹出去。<br>键盘选中盒盖后，上下改方向，左右改力道，按住 Shift 每次转十度。空格或回车弹出，P 暂停。离开时会把这一趟算到停稳，回来能重看。</div>
      <div class="mrb-prize"></div>
    </section>`;
  }
  function prize(s){
    if(!numberWon(s))return '';
    const item=sample(s),saved=same(s.band,item);
    const [aim,power]=unpackShot(item.code);
    return `<div class="mrb-stitch">
      <strong>挑一条你打过的路，缝在笔筒上</strong>
      <div class="mrb-row">${desks.map((d,i)=>s.won[i]!==null?b('mrbSelect',d.title,i,'mrb-choice','aria-pressed="'+(item.idx===i)+'"'):'').join('')}</div>
      <canvas width="${W}" height="128" data-mrb="preview" role="img" aria-label="${swatches[s.style][0]}笔筒套，绣上${desks[item.idx].title}这一趟蓝、橘两颗弹珠的轨迹"></canvas>
      <div class="mrb-row">${swatches.map(([title],i)=>b('mrbStyle',title,i,'mrb-choice','aria-pressed="'+(s.style===i)+'"')).join('')}</div>
      <div class="mrb-note">${desks[item.idx].title} · ${direction(aim)} · 力道 ${power}　${item.mask===7?'三颗星缝齐了。':'每多一副打好，就多一颗星。'}</div>
      <div class="mrb-row">${b('mrbSave',saved?'已套好':s.band?'换件小衣裳':'给笔筒套上','','mrb-launch',saved?'disabled':'')}${b('mrbWatch','重看这条线','','mrb-button')}</div>
      ${s.band?`<div class="mrb-links">${a('waniWash-7','看看蓝夹子的笔筒')}${a('mrbCup','去交针线活')}</div>`:''}
    </div>`;
  }
  const files={
    mrbPhoto:['zoom','盖子里有鞋印和脚爪印，两粒珠子上各有两小块白。','放大后，枝杈沿着一圈圈木纹长。两小块白光都有窗框的直角。','拿放大镜看','放回放大镜'],
    mrbFind:['open','两颗圆拉手拴在抽屉外，蓝的有一道小树杈。','抽屉拉开了。备用的铜环躺在里头，两颗木珠还握在手里。','拉一下两只把手','推回抽屉'],
    mrbLine:['reverse','正面是橘色的线，拐过那道弯就到家。','背面是蓝珠走过的路，原来还有第二条。','翻到背面','翻回正面']
  };
  const remarks={
    'waniWash-7':'蓝夹子　「底下一圈给我留着呢。拿起一支笔，还是能瞧见两颗。」',
    mrbCup:'布老虎　「正面看着像街，背面翻起来一道弯。你们跟我闺女一条路子。」',
    mrbAsk:'梧桐哨　「这回我认得。木的两颗在外公抽屉上，玻璃的两颗在这里。布上的线是你弹的。」'
  };
  function block(r){
    const id=r.id;
    if(id==='mrbPlay')return desk(read());
    if(Object.hasOwn(files,id)){
      const s=read(),[field,first,second,yes,no]=files[id],flag=s[field],text=flag?second:first;
      return `<figure class="mrb-pic">
        <canvas data-mrb="${id}" width="${W}" height="128" role="img" aria-label="${text}"></canvas>
        <figcaption>${text}</figcaption>
        <div class="mrb-links">${S.guest?'':b('mrbTurn',flag?no:yes,field,'mrb-button','aria-pressed="'+flag+'"')}
          ${a('mrbPlay','去打一盘')}${id==='mrbPhoto'?a('mrbFind','拉手那一页'):''}</div></figure>`;
    }
    if(!S.guest&&Object.hasOwn(remarks,id)){
      const item=read().band;
      if(!item)return '';
      return `<aside class="mrb-pic"><strong>本机留念 · ${swatches[item.style][0]}袖口，绣着${desks[item.idx].title}</strong>
        <canvas data-mrb="gift" width="${W}" height="128" role="img" aria-label="两粒玻璃弹珠仍在笔筒底，杯套上是这一趟球路。"></canvas>
        <div>${remarks[id]}</div><div class="mrb-links">${a('mrbPlay','换个走法再打一盘')}${a('mrbFind','另一对圆拉手')}</div></aside>`;
    }
    return '';
  }

  const sel=(root,name)=>root.querySelector('[data-act="mrb'+name+'"]');
  function message(s,path){
    if(!s.show&&!s.trace)return tips[s.idx];
    const [, ,x,y]=path.frames.at(-1),[cx,cy]=desks[s.idx].cup;
    const side=(Math.abs(x-cx)>14?(x>cx?'右':'左'):'')+(Math.abs(y-cy)>14?(y>cy?'下':'上'):'')+'方';
    if(!s.show){
      if(!path.hits)return '粉笔线 · 这一次两珠会错开。';
      if(path.win)return '粉笔线 · '+how(path)+'，橘珠会停在圈内。';
      return '粉笔线 · '+(path.nearest<=20?'橘珠会滚出圈，':'')+'预计停在圈的'+side+'。';
    }
    if(path.win)return '歇好了！'+how(path)+'。下边可以缝这条路。';
    if(!path.hits)return '蓝珠没碰到橘珠。瞄近一点，或试试反弹。';
    if(path.nearest<=20)return '进圈后又滚出去了，力道收一点。';
    if(s.idx===2&&path.spools&&s.aim===0)return '橘珠撞着大线轴退回来了。先往下瞄，让它绕上边走。';
    if(x<cx-15&&Math.abs(y-cy)<20&&!path.banks&&!path.spools)return '方向差不多，橘珠没走到圈。加点力道。';
    return '橘珠停在圈的'+side+'。'+(s.trace?'挪一点角度再试。':'开粉笔线看一眼。');
  }
  function paintPrize(root,s){
    const area=root.querySelector('.mrb-prize');
    area.innerHTML=(s.show&&s.won[s.idx]===encode(s.aim,s.power)?'<div class="mrb-story">'+replies[s.idx]+'</div>':'')+prize(s);
    const c=area.querySelector('[data-mrb=preview]');
    if(c)sleeve(c,sample(s));
  }
  function focusOn(node){
    if(!node)return;
    node.focus({preventScroll:true});
    const wrap=node.closest('.mrb-wrap,.mrb-pic');
    const bounds=paper.getBoundingClientRect(),r=node.getBoundingClientRect();
    let {top,bottom}=r;
    if(wrap){
      const obj=node.closest('.mrb-stitch')?.querySelector('canvas')||wrap.querySelector('.mrb-board,canvas');
      if(obj){
        const v=obj.getBoundingClientRect();
        if(Math.max(v.bottom,bottom)-Math.min(v.top,top)<bounds.height-12){
          top=Math.min(v.top,top);bottom=Math.max(v.bottom,bottom);
        }
      }
    }
    if(top<bounds.top+4)paper.scrollTop+=top-bounds.top-6;
    else if(bottom>bounds.bottom-4)paper.scrollTop+=bottom-bounds.bottom+6;
  }
  // 盒盖在前，尽量把发射键和落点说明一起留在窗口里。只在操作时滚动。
  function showTable(root,anchor=null){
    const view=paper.getBoundingClientRect();
    const board=root.querySelector('.mrb-board').getBoundingClientRect();
    let top=board.top,bottom=board.bottom;
    const include=el=>{
      const r=el.getBoundingClientRect(),a=Math.min(top,r.top),b=Math.max(bottom,r.bottom);
      if(b-a<=view.height-10){top=a;bottom=b;return true;}
      return false;
    };
    if(anchor&&!include(anchor))return;
    include(root.querySelector('.mrb-result'));include(sel(root,'Fire'));
    include(root.querySelector('.mrb-decks'));include(sel(root,'Reset'));
    if(top<view.top+4)paper.scrollTop+=top-view.top-5;
    else if(bottom>view.bottom-4)paper.scrollTop+=bottom-view.bottom+5;
  }
  const preview=s=>shot(s.idx,s.aim,s.power);
  function update(root,s,path=preview(s),note=''){
    const end=s.show;
    draw(root.querySelector('[data-mrb=play]'),s,path,end?path.frames.length-1:0,end?'end':'aim');
    for(const d of root.querySelectorAll('[data-act=mrbDeck]')){
      const i=Number(d.dataset.val);
      d.setAttribute('aria-pressed',String(i===s.idx));
      d.textContent=(i+1)+' '+desks[i].title+(s.won[i]===null?'':' ✓');
    }
    for(const el of root.querySelectorAll('[data-mrb-range]')){
      const key=el.dataset.mrbRange;
      el.value=s[key];
      const label=key==='power'?s.power+' / 9':direction(s.aim);
      root.querySelector('[data-mrb-value='+key+']').textContent=label;
      el.setAttribute('aria-valuetext',label);
    }
    const result=root.querySelector('.mrb-result');
    result.textContent=note||message(s,path);
    result.classList.toggle('mrb-good',!!(end&&path.win));
    sel(root,'Fire').textContent=end?'再弹一次':'弹出去';
    sel(root,'Again').textContent=end?'重看球路':'摆回正中';
    sel(root,'Trace').setAttribute('aria-pressed',String(s.trace));
    sel(root,'Trace').textContent=s.trace?'擦粉笔线':'粉笔线';
    sel(root,'Reset').textContent='重新摆珠';
    root.querySelector('.mrb-board').setAttribute('aria-label',
      desks[s.idx].title+'弹子盘。'+direction(s.aim)+'，力道 '+s.power+'。'+result.textContent+'上下转向，左右改力，空格弹出。');
  }
  let flight=null;
  function stop(){
    if(flight)cancelAnimationFrame(flight.id);
    flight=null;
  }
  function flightControls(F){
    const {root,hold}=F;
    sel(root,'Fire').textContent=hold?'接着滚':'暂停';
    sel(root,'Again').textContent='看落点';
    root.querySelector('.mrb-result').textContent=hold?'停在这里了。按「接着滚」或 P 继续。':'两颗都停下才算。';
    root.querySelector('.mrb-result').classList.remove('mrb-good');
    root.querySelector('.mrb-board').setAttribute('aria-label',hold?'已暂停，按空格或 P 继续。':'弹珠滚动中，按空格或 P 暂停。');
  }
  function hold(){
    if(!flight||flight.hold)return;
    cancelAnimationFrame(flight.id);Q.audio?.stopMarble?.();
    flight.hold=true;flightControls(flight);
  }
  function lock(root,on){
    for(const btn of root.querySelectorAll('.mrb-controls button,.mrb-controls input,.mrb-decks button,[data-act=mrbTrace],[data-act=mrbLend],[data-act=mrbReset]'))btn.disabled=on;
    root.querySelector('.mrb-prize').inert=on;
  }
  function finish(F){
    stop();
    if(!F.root.isConnected||here().id!=='mrbPlay'||S.guest)return;
    lock(F.root,false);update(F.root,F.s,F.path);paintPrize(F.root,F.s);
  }
  function frame(now){
    const F=flight;
    if(!F)return;
    if(!F.root.isConnected||S.hidden||here().id!=='mrbPlay'||S.guest){stop();return;}
    if(document.hidden||dlg.open){hold();return;}
    if(S.quiet){finish(F);showTable(F.root);return;}
    F.time+=Math.max(0,Math.min(now-F.last,75));F.last=now;
    const n=Math.floor(F.time*.083);
    if(n>=F.path.frames.length-1){finish(F);return;}
    if(n!==F.at){
      if(!S.sound.all){
        for(const [i,kind] of F.path.events)if(i>F.at&&i<=n)Q.audio?.marble?.(kind);
      }
      draw(F.canvas,F.s,F.path,n,'roll');F.at=n;
    }
    F.id=requestAnimationFrame(frame);
  }
  function resume(){
    if(!flight)return;
    if(!flight.hold){hold();return;}
    flight.hold=false;flight.last=performance.now();flightControls(flight);showTable(flight.root);
    flight.id=requestAnimationFrame(frame);
  }
  function playShot(root,s,replay=false){
    if(flight){resume();return;}
    const path=preview(s);
    // 先求完这一次的终点。刷新和换页留下完整的一趟，动画只负责回放。
    s.show=true;
    if(path.win&&!replay){
      s.won[s.idx]=encode(s.aim,s.power);s.selected=s.idx;
    }
    commit(s);
    const F={root,s,path,id:0,at:-1,time:0,last:performance.now(),hold:false,canvas:root.querySelector('[data-mrb=play]')};
    if(S.quiet){finish(F);showTable(root);return;}
    flight=F;lock(root,true);flightControls(F);
    draw(F.canvas,s,path,0,'roll');showTable(root);F.id=requestAnimationFrame(frame);
  }
  function adjust(root,s,key,value){
    if(flight||!root||S.guest||S.hidden||dlg.open)return;
    s[key]=key==='power'?clamp(Math.round(value),1,9):clamp(Math.round(value),-range,range);
    const clear=s.show;s.show=false;commit(s);update(root,s);
    if(clear)paintPrize(root,s);
  }
  function keydown(e){
    if(e.ctrlKey||e.altKey||e.metaKey||S.hidden||dlg.open||S.guest)return;
    const root=e.currentTarget,board=e.target.closest('.mrb-board');
    if(e.key.toLowerCase()==='p'&&flight){
      e.preventDefault();if(!e.repeat)resume();return;
    }
    if(!board)return;
    if(e.key==='Enter'||e.key===' '){
      e.preventDefault();
      if(!e.repeat){Q.audio?.key?.('mrbFire');playShot(root,read());}
      return;
    }
    if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key))return;
    e.preventDefault();
    const s=read(),angle=['ArrowDown','ArrowUp'].includes(e.key);
    const step=(['ArrowUp','ArrowRight'].includes(e.key)?1:-1)*(angle&&e.shiftKey?10:1);
    const key=angle?'aim':'power';
    adjust(root,s,key,s[key]+step);showTable(root,board);
  }
  function bind(root,s){
    root.onkeydown=keydown;
    root.oninput=e=>{
      const key=e.target.dataset.mrbRange;
      if(['aim','power'].includes(key))adjust(root,read(),key,+e.target.value);
    };
    root.onchange=e=>{if(e.target.dataset.mrbRange)showTable(root,e.target);};
    const area=root.querySelector('.mrb-board');
    area.onclick=e=>{
      if(flight||!e.detail)return;
      const rect=area.querySelector('canvas').getBoundingClientRect();
      const x=(e.clientX-rect.left)*W/rect.width-49,y=90-(e.clientY-rect.top)*H/rect.height;
      area.focus({preventScroll:true});
      if(x<0||Math.hypot(x,y)<R)return;
      adjust(root,read(),'aim',Math.atan2(y,x)*180/Math.PI);showTable(root);
    };
    update(root,s);paintPrize(root,s);
  }
  function hydrate(root){
    for(const c of root.querySelectorAll('canvas[data-mrb]')){
      const key=c.dataset.mrb,s=read();
      if(key==='play')bind(c.closest('.mrb-wrap'),s);
      else if(key==='sample'){
        const path=shot(0,0,3);
        draw(c,s,path,path.frames.length-1,'end');
      }else if(key==='gift'){if(s.band)sleeve(c,s.band);}
      else if(Object.hasOwn(files,key))photoArt(c,key,s);
    }
  }
  function action(key,val,button){
    if(!/^mrb[A-Z]/.test(key))return false;
    if(S.guest||S.hidden||dlg.open)return true;
    const s=read(),root=button?.closest('.mrb-wrap');
    if(key==='mrbTurn'&&files[here().id]?.[0]===val){
      s[val]=!s[val];commit(s);refresh();focusOn(sel(paper,'Turn'));return true;
    }
    if(here().id!=='mrbPlay'||!root)return true;
    if(key==='mrbRules'){
      const body=root.querySelector('.mrb-guide');
      body.hidden=!body.hidden;button.setAttribute('aria-expanded',String(!body.hidden));
      if(!body.hidden)hold();return true;
    }
    if(flight){
      if(key==='mrbFire')resume();
      else if(key==='mrbAgain')finish(flight);
      return true;
    }
    let note='';
    if(key==='mrbFire'){playShot(root,s);return true;}
    if(key==='mrbAgain'&&s.show){playShot(root,s,true);return true;}
    if(key==='mrbNudge'){
      const [field,delta]=val.split(':');
      if(['aim','power'].includes(field)&&Math.abs(+delta)===1)adjust(root,s,field,s[field]+Number(delta));
      showTable(root,button);
      return true;
    }
    if(key==='mrbDeck'&&/^[012]$/.test(val)){
      s.idx=+val;s.aim=0;s.power=3;
      if(s.won[s.idx]!==null)s.selected=s.idx;
    }else if(key==='mrbLend'){
      const choices=starts[s.idx],i=choices.findIndex(([x,n])=>x===s.aim&&n===s.power);
      [s.aim,s.power]=choices[(i+1)%choices.length];
      s.trace=true;note='这一手借给你。再借能换个打法，弹出去才算。';
    }else if(key==='mrbAgain'){s.aim=0;s.power=3;}
    else if(key==='mrbTrace')s.trace=!s.trace;
    else if(key==='mrbReset')note='两颗都摆好了。刚才那副角度和力道还在。';
    else if(key==='mrbWatch'&&numberWon(s)){
      s.idx=s.selected;[s.aim,s.power]=unpackShot(s.won[s.idx]);
      s.show=false;update(root,s);
      focusOn(sel(root,'Fire'));playShot(root,s,true);return true;
    }else if(['mrbStyle','mrbSelect','mrbSave'].includes(key)&&numberWon(s)){
      if(key==='mrbSave')s.band=sample(s);
      else if(key==='mrbStyle'&&/^[012]$/.test(val))s.style=+val;
      else if(key==='mrbSelect'&&/^[012]$/.test(val)&&s.won[+val]!==null)s.selected=+val;
      commit(s);paintPrize(root,s);
      const target=key==='mrbSave'?'[data-go="waniWash-7"]':'[data-act="'+key+'"][data-val="'+val+'"]';
      focusOn(root.querySelector('.mrb-prize '+target));
      return true;
    }else return false;
    s.show=false;commit(s);update(root,s,preview(s),note);paintPrize(root,s);showTable(root,button);return true;
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)hold();});
  window.addEventListener('blur',hold);
  Q.modules.push({block,hydrate,action,leave(){stop();Q.audio?.stopMarble?.();}});
})();

