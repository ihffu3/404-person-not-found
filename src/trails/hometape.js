// 客厅的最后一盘带。楼道里的三份练习都出自这家人，车铃队是另一卷。
// 按段点播，家庭录像只留他们同意公开重画的院子。所有动作都有同步文字。
(() => {
  'use strict';
  const A='梨核儿',B='四号电池',C='毛线背心',F='风扇二档',T='水塔下',M='小半卷',Y='燕尾夹',W='向晚',J='不踩踏板',K='修琴佬',R='画外雨',D='饭盒盖';
  const add=(id,to,text)=>(Q.more[id]??=[]).push([to,text]);
  function post(id,site,title,author,at,text,opts){
    Q.page(id,site,title,author,at,text,opts);
    return (who,t,msg,links=[])=>Q.reply(id,who||author,t,msg,{links})
  }
  add('choStrip-7','vcrTail','也有一根鞋带留在片尾，那家人还在找是谁的脚');
  add('ndlFan-4','vcrKnob','还有一只旋钮，指着二，出来一幅三的画');
  add('dv','vcrWatch','客厅录像机 · 换个台，看看舅舅录下了什么');
  add('pic','vcrCrop','一双红鞋跳出画外，求带头顶的原图');
  Q.people[A]={id:'vcrPear',ico:'star',sig:'一只梨，吃到中间还有小星星。',online:'小时候等动画片，现在等面包出炉',
    hobby:'给同桌做比赛用的纸牌子，画小数点尤其圆',friends:[B,C,T,'打孔纸'],
    avatars:['2009 梨心小星星','2017 双面记数牌','2021 烤成一双的面包鞋']};
  Q.people[B]={id:'vcrCell',ico:'pc',sig:'拿两节，剩下一节也带上，免得找。',online:'厨房的碗收好，架子腾出来',
    hobby:'在家给饭桌上的东西拍短片，拧坏过两架台灯',friends:[A,C,F,Y],
    avatars:['2009 并排的两节电池','2012 回带小马达','2021 银边小电视']};
  Q.people[C]={id:'vcrVest',ico:'cabbage',sig:'小凳有四把，谁先到谁先挑。',online:'早上买菜回来，毛衣织满两行',
    hobby:'攒下废线头织绳柄，冰天里握着不凉',friends:[A,B,'筷子笼',F],
    avatars:['2009 枣红色毛线背心','2012 竹篮里两团绒线','2018 绿把手跳绳']};
  Q.doorbell.vcrPear=['揭下来的信封我留着了，一折两折，刚好做两片面包中间那道纸托。你喜欢咸的甜的？',
    '有没有红色的？','昨晚试的，山楂果酱，顶上用糖霜勾两圈。外婆拿到手里先把两只脚比了比，说你又给我做反了。','vcrCrop','我比了半天也没分出哪只在前'];
  Q.doorbell.vcrCell=['先签收。手上这只遥控器贴了两块胶布，揭掉左边那块就能看到你的信。','右边那块也揭吗？',
    '别动，底下是电池盖。上回盖子飞了，找了三天，让我妈用来垫缝纫机了。','vcrKnob','后来替它配了个有刻度的邻居'];
  Q.doorbell.vcrVest=['来就来嘛，怎么还带东西。你进来数一数，柜子最下层有几颗扣子，挑两个。','挑一大一小行吗？',
    '行。大的留着扣领口，那颗小的缝在里面，免得外头那颗掉了现找。梨核儿小时候以为每件衣裳都有一对眼睛。','vcrPear','她还给眼睛画了眉毛'];
  Q.echoPlace(A,t=>t.vcr?.done,'vcrPear','冰箱门上终于有了一张整画');
  Q.echoPlace(B,t=>t.vcr?.done,'ndlFan-4','检修簿上添了一个会跳的住客');
  Q.echoPlace(C,t=>t.vcr?.done,'choStrip-7','留在末尾的鞋带有了回信');

  const pear=post('vcrPear','home','今天我管举牌，念错一个倒扣一个',A,'2009-10-12 17:32',
    '班里跳绳比赛，我记数。老师借我一块硬纸板，背面是上次唱歌的分数，翻过来一个好大的九。我自己拿日历做了一套，明天给她看。',{
      tags:'记数 计数 翻牌 跳绳比赛 班级 日历 红鞋 梨核儿',skin:'lemon'});
  pear(C,'2009-10-12 17:57','有一张背面写了煤气钱，给我留下，别给人家看。');
  pear('','2009-10-12 19:15','那些小数点我都填成眼睛了。外婆你找左边有眉毛的那张。');
  pear(B,'2009-10-12 22:37','给你带俩活页圈。翻起来响，运动员听见就知道该卖力气了。');
  pear('','2009-12-07 18:14','圈子装反。数着数着，有一边比另一边先跑到头。');
  pear(C,'2012-02-21 06:28','星期天帮我把那个九找出来，楼下小孩借去过家家，一斤白菜卖得比肉还贵。');
  pear('','2017-08-16 22:40','今天看见我小时候那双鞋了。要长那时候那么快，现在得穿两条船。',[['vcrCrop','跳到半空的一张']]);
  pear('打孔纸','2018-03-03 17:37','上次找我加厚的纸板，孔开在顶上了。要翻两次的话，别在边上缠毛线，手一勾就带过去两张。');
  pear('','2021-10-09 20:07','面包店给我一小块铁皮，专贴试烤的照片。我想留一个位置给院子里那个人。');

  const cell=post('vcrCell','home','早知道碗可以当雪地，我也省得扫一下午',B,'2009-11-06 22:19',
    '借了社里的小机子，拿白粉团捏兔子。外甥女负责给它装耳朵，我妈负责把装坏的搓成圆的。拍到最后，盘子里一群圆的围着一只长耳朵。',{
      tags:'厨房 动画片 白兔 粉团 练习片 电视机 录像带',skin:'sea',links:[['vcrPear','做耳朵的同学平常还管这个']]});
  cell(A,'2009-11-07 08:21','你只许我捏两只，说太多你得画到明年去。');
  cell('','2009-11-07 10:44','那一颗还得爬上勺子，我把厨房那盏灯都晒黄了。');
  cell(C,'2009-11-07 11:30','另拿一对耳朵来，你们把我擀面杖底下的脚垫揭了。');
  cell(Y,'2009-12-03 22:19','那盏灯借给我试一回。河上那段把船帆吹歪的又是谁？');
  cell('','2012-02-20 23:28','这两段跟我妈的练习在一盘。三段都转了，前头有两秒雪花，留着，抹掉我家那位认不出来。',[['vcrCopy','头一遍过带']]);
  cell('','2017-08-16 22:51','小的拿来张照片，问我怎么没把人拍全。我拍的时候叫她别走开，自己哪敢先走。');
  cell(M,'2018-03-04 13:54','那只兔子当初靠什么站在勺子上？我把勺把压了个茶缸，兔子站住了，茶缸倒了。');
  cell('','2021-10-09 21:14','勺子搁在俩馒头中间。高矮得差不多，一个身子朝里，一个身子朝外。');

  const vest=post('vcrVest','home','小板凳包了脚，坐上去还有声',C,'2009-11-27 07:42',
    '新学打字，一个指头敲着，慢点回。给院里的板凳打了四只袜子，试坐，嘎吱响。大家说没事，坐着不动就不响了。我要是坐得住，买四只旧凳子干什么。',{
      skin:'lotus',tags:'院子 退休 小板凳 外婆 织毛线 凳脚 毛线背心'});
  vest(A,'2009-11-27 17:33','外婆你等我一下，袜子别织太大，操场好几根绳子都少一截把手。');
  vest('','2009-11-28 06:32','拿来，我给你织成青菜色的。两头撞上去不会疼。');
  vest(B,'2009-12-06 20:50','妈，我回去看了，响的是我借来那个木头架子。你起来的时候我也跟着站起来了。');
  vest('','2012-02-20 07:38','今早搬凳子，袜子底下磨出个洞。想不起来哪年第一回坐的，你们有相片的给我瞧瞧。');
  vest('筷子笼','2017-08-17 06:50','我们家那几只在外头天天泡水。我妈说要上门学一学，就怕学到一半叫去下面。');
  vest('','2018-03-03 06:17','来吧。我刚给一只手柄补了线，剪下来两寸，搁在桌上还一圈一圈的。');
  vest(A,'2021-10-10 20:45','小凳子搬进新屋啦。冰箱跟柜门中间有个空，正好能塞进去一张。');
  vest('','2021-10-11 06:11','那是给你留的。你小时候爬上去，嚷着这下谁也看不到我头顶了。');

  const air=post('vcrAir','forum','周日楼下放自家的小片，两段，带一只勺来',B,'2009-12-04 20:06',
    '楼下活动室的大电视还能用。先看《一封轻信》，船走到港口，信让风带走；再看《勺里一场雪》，里头有个家伙等人捞。看完院里拍点别的，路过别替我们按停。',{
      board:'街坊活动',tags:'电视节目 动画片 旧电视 录像机 一封轻信 勺里一场雪 楼道电影',
      links:[['vcrCell','片里的兔子从哪里来'],['vcrVest','凳子找这位借']]});
  air(Y,'2009-12-04 20:21','借的机子星期一中午拿回来就行。阁楼里有盘带子，贴着两道蓝胶，不要再往上面录了。');
  air('','2009-12-04 20:47','我的有三道，头两道贴歪了，最后一道压在上头。别人看着像一架上楼的梯子。');
  air(A,'2009-12-05 08:10','我给第一部收票。每人一片落叶，树上现摘的不算，拿手一搓我就知道。');
  air(C,'2009-12-05 08:45','你把楼梯扫了，拿一簸箕来，谁都能看。');
  air(T,'2009-12-06 17:18','志愿领勺的来报个到。我坐第一排，有只船直接开到我眼镜上了。');
  air(A,'2009-12-06 18:51','动画好看。回家袜子里多出一把柿子叶，刚刚全掉到被窝里。');
  air(B,'2009-12-06 20:41','谢谢大家。最后一小段家里留着，没给活动室。回来的路上一直想谁把机子挪歪了，原来是我自己站了起来。');
  air(C,'2009-12-07 06:29','我跟她互相许了张奖状，谁会写毛笔字？大字四个，小字十来个。');
  air('','2012-02-21 15:22','有人问勺子哪儿领的。饭堂借来那把还回去了，片子我抄了一份。',[['vcrCopy','三道胶的盒子']] );

  const copy=post('vcrCopy','room','三道蓝胶带，一只纸盒，收完还有一截',B,'2012-02-20 22:10',
    '给我妈找板凳的照片，借了台能过老带的机器。第一回抄到兔子进了勺子就停，屏幕上全是花。老人家问我看没看见凳子。我又往后走了一截，好家伙，板凳穿得比我还暖。',{
      board:'家用影像',tags:'录像带 家用录像 VHS 老带 转录 带尾 三道蓝胶带 雪花屏',
      links:[['vcrVest-4','找凳子的原话'],['vcrAir','那天放的片子']]});
  copy(M,'2012-02-20 22:40','中间黑的有多长？桌上那台停起来慢，我有回到沙发上拿了眼镜，回来正好赶上下一家结婚。');
  copy('','2012-02-20 23:06','够把电池盖捡回来。镜头是从地上起的，后头有人让了两步。');
  copy(C,'2012-02-21 06:14','你就别发那张大头了。帮我洗一张鞋子的，我看看底下到底哪里开了胶。');
  copy(A,'2012-02-21 12:50','我要那双红的！我有一双，穿到现在小脚趾还认得它。');
  copy('','2012-02-21 13:10','给你俩各发了一张窄的。同一双脚，洗两张。凳子那张是我妈的，宽的先跟带盒放一起。');
  copy(F,'2012-02-22 09:29','机器送回来啦。你们的电池盖子还搁这儿，随便买点什么来换，最好是热的。');
  copy(A,'2017-08-16 22:34','我那张翻到了。底下没有凳子，右边像是有道影子。',[['vcrCrop','你们看看']] );

  const crop=post('vcrCrop','pic','小的时候我跳得有这么高吗',A,'2017-08-16 22:18',
    '整理相册翻到二〇一二年收的一张窄条。红鞋，黄绳，在外婆家楼下。我一直跟人说是她教会我跳绳的，赶上这张正好拿给她看看。谁还留着上头那半幅？',{
      board:'找原图',tags:'红鞋 旧照 跳绳 外婆 录像末尾 裁图 童年照片 鞋带 家用录像',
      links:[['vcrCopy-5','发照片的是我舅']]});
  crop(B,'2017-08-16 22:44','上头何止半幅。你手里的那张我拿来比鞋底的，原本还有个小脑袋在旁边。');
  crop('','2017-08-16 23:12','我拿红笔顺着鞋带描了一遍，一边圈大一边圈小。我现在还这么系。');
  crop(C,'2017-08-17 06:24','你小时候的带子都是我给系的。到你自己会系了，你妈买的鞋只有一个粘扣。');
  crop(T,'2017-08-17 08:11','那天去看过两段，第三段没放。有个孩子搬了我的凳子走，回来给我一大把叶子。');
  crop('','2017-08-17 13:21','那是退票。老师要了那么多，我只好从袜子里又倒了一把。');
  crop(F,'2017-08-18 12:18','把一圈鞋带描到白纸上，我说像我摊上的转钮，他们几个非说是眼镜。',[['vcrKnob','这个才是我摊上的']] );
  crop('','2018-03-02 20:15','照片先别给报社了。外婆刚才打来电话说，她带我学的是踢毽子。');
  crop(C,'2021-10-10 07:04','今天天晴，先把两双旧鞋拎到院里晒。谁来了都要捏一捏，看看里头的脚趾还在不在。');

  const knob=post('vcrKnob','forum','指着二出来第三段，谁给这台电视标的数',F,'2017-08-18 10:26',
    '昨天刚让人把扇子留摊上，今天又来了一台小电视。送修那位给外框贴了三个号，指到二说看兔子，半天只看见一把凳。请他来摸摸，这三个号能不能揭。',{
      tags:'电视旋钮 台扇 修电视 旧电视 遥控器 换台 兔子 板凳',
      board:'修修补补',links:[['ndlFan-4','昨天那根指针'],['vcrCell','送修那位自己说']]});
  knob(B,'2017-08-18 10:40','号全能揭。那三个是给家里人认节目的，跟电视的频道没关系。以前放到一段开头，我妈拿手指头去指一回。');
  knob('','2017-08-18 10:55','好，先把纸拨回去一格。遥控器带来没有？上头缠胶布那只。');
  knob(B,'2017-08-18 11:07','我妈拿去找电池盖了。你把那三个号照着抄一下，等我找来带子，挨个给你报。');
  knob(A,'2017-08-18 12:05','一是江上跑船，二是厨房里下雪，三是院子里跳绳。千万别给二写成兔子，头回看的人会怪你。');
  knob(C,'2017-08-18 13:21','三个数我重新粘好了。现在转到三，那个人就出来了。');
  knob('','2017-08-18 14:06','二档的事算结了。检修簿上画了个耳朵，等这一家子看完了我再补另一只。');
  knob(B,'2018-03-04 15:41','借你画的耳朵用一用。老带的第三道贴纸上有铅笔字，想找个对照。',[['vcrTag','我妈要找的是这个']] );

  const edit=post('vcrEdit','press','征照片，教会我跳第一下的人',W,'2018-03-02 08:32',
    '周末副刊想做一页小时候的体育老师。上午收到一双红鞋，来信只说是院子里的老师教的，想请投稿人再写两句，老师当年怎么摇绳，自己怎么学。',{
      board:'周末来信',tags:'征稿 跳绳 小时候 体育老师 红鞋 副刊 征照片'});
  edit(A,'2018-03-02 12:09','寄鞋的是我。我小时候一个夏天都住在外婆那儿，我妈到下班来接，十回有九回是蹦着过去的。');
  edit('','2018-03-02 14:16','可以问问外婆记不记得那天院里的事？题目原本说老师，家里人教的也好。');
  edit(A,'2018-03-02 20:13','留一留。我说夏天，她说树上还挂着柿子。我说跳绳，她说小时候教我用鞋帮把毽子勾回来。');
  edit(B,'2018-03-02 21:55','柿子我敢作证，打我新买的衬衫上了，甜了两天。那身白的是十二月穿的，我外头还套了件棉袄。');
  edit(C,'2018-03-03 06:02','她第一次我未必在。我记得那天她给我出过题，答上来说有奖。');
  edit('','2018-03-03 08:00','照片退回去了。邮票旁边加了个大信封，找到完整的，你们在上面填好年代就行。');
  edit(T,'2018-03-03 10:21','我投一张踢毽子的吧，脚过去了，毽子还在手里，底片上还有一块被手指头挡住的。');
  edit('','2018-03-05 12:08','有了更早的题签。照片还没寄回来的，先到资料室认一认这两笔。',[['vcrTag','写在盒子背面的两个字']]);

  const tag=post('vcrTag','room','纸盒背面，铅笔写着「十下」',B,'2018-03-04 14:57',
    '小的说她连过一百。大的说十下已经够好，不能再多。背面只有两个字，旁边画了我妈剪毛线用的剪刀。盒子里那张宽的找不着了，抄出来的盘还在。',{
      board:'家庭档案',tags:'录像带 十下 第十下 纸盒 蓝胶带 跳绳 剪刀',links:[['vcrEdit-3','夏天还是冬天'],['vcrCopy','二〇一二年那张盘']]});
  tag(A,'2018-03-04 15:17','我用铅笔写十字，竖的那一笔会斜。盒子上这笔很直，我看是外婆写的。');
  tag(C,'2018-03-04 15:27','剪刀我画的，字我没添。那时候借走我剪刀的人，每人还我一把，我手里一共三把。');
  tag(F,'2018-03-04 16:02','我检修簿上那个兔子给你看了。耳朵右边弯的是我，十字右边那一小折我从来不写。');
  tag('','2018-03-04 21:30','碟读得出。前两段搁活动室没问题，后面是家里人，我先拿回去放，别给大家截那排窗户。');
  tag(A,'2018-03-05 11:43','晚上上班。我回来时候你们别说，给我看到那只凳子自己猜。');
  tag(C,'2018-03-06 07:39','真有意思，三个坐在一张长凳上看的，起身的时候我们三个一起摸左脚的鞋带。');
  tag('','2021-10-11 12:20','趁搬屋把盘交给逆光社。把窗户和楼号都换掉，留那块场地和手里的东西，家里三个人点过头。',[['vcrTail','问老师借过一回鞋带']] );

  const tail=post('vcrTail','dv','老师，末尾那一脚能再慢一点放吗',A,'2020-10-04 19:10',
    '刚听老师说起鞋带。我家有段片子，末尾也有一只脚，大家光看鞋就说我小时候跳得高。后来才发现光放最后那一下，连腿伸向哪儿都不清楚。你们怎么把手脚拆开画的？',{
      tags:'录像末尾 鞋带 片尾 家庭录像 动作 拆帧 重画 跳绳',
      links:[['choStrip-7','老师讲车铃队压住鞋带那一次'],['vcrCrop','我家那一张窄图'],['vcrTag','重看前的纸盒']]});
  tail(T,'2020-10-04 19:26','我们那次我低头，人家一下看见了鞋带。我只看见大家都低着头看我，差点也跟着往后瞧。');
  tail(Y,'2020-10-04 19:39','别从脚开始。先画一条地面，照着膝盖最低的样子描一个人。画完把人藏起来，下一张还接着用那条地。');
  tail(J,'2020-10-04 20:02','留一点鞋底的泥。你看得出来鞋在转还是地在转。我们连轮子上的泥都没甩掉。',[['choStand-7','那次看见前轮不落地']]);
  tail(B,'2020-10-04 20:23','我刚把车铃那卷给我妈看了，她叫我把咱们那卷也找出来，说要比比谁低头快。妈，您那会儿年轻了十来岁呢。');
  tail('','2020-10-04 21:32','我画了一张，外婆说绳子要从身后绕回来，我画成兜住了下巴。');
  tail(R,'2020-10-05 08:52','给你个笨法子，拿线头来，两头用手按住，往上推，往下拨，一张一张比着画。');
  tail(C,'2021-10-10 06:33','藏起来的那些人还在吗？我搬了新家，墙上空空的，正好挂个大一点的。');
  tail('','2021-10-12 18:25','在。外婆，进第三段，从空凳子往前看两格。第十下那张，你总说咱们两个都得在。',[['vcrWatch','把遥控器递给你']] );

  const tv=post('vcrWatch','dv','客厅录像机 · 三道蓝胶，最后一段请倒带',B,'2021-10-12 17:42',
    '我们仨把手里的三段画在这儿了。前两段随便换台，末尾的院子借你找一张奖状照。要两脚都离开地，牌子刚好翻到十。弟兄们，弄清楚谁在给谁数，别把奖发反了。',{
      board:'客厅放映',tags:'旧电视 老电视 电视机 旧电视机 看电视 家用电视 家用录像 家庭录像 录像带 录象带 录相带 录像机 录象机 录相机 旧录像带 电视遥控器 遥控器 换台 调台 倒带 VHS 家用录像机 客厅录像机 电视节目 三道蓝胶 录像末尾 红鞋 跳绳 第十下 跳绳游戏 兔子动画 家庭录像带',
      detail:'遥控器的三个号对应带上的三段。为怕大伙儿把画当底片，我再说一遍，原带收在家里，画上没留楼号。声音也没往外送，画面下有我们仨凑的字幕。空凳子那儿带子就走完了，错过可以自己回一格。',
      links:[['vcrTail','两卷不同的鞋带'],['vcrTag','先看蓝胶带的背面'],['vcrKnob','三个号的来历'],['vcrAir','以前在活动室看的两段']]});
  tv(A,'2021-10-12 18:04','那只手从右边进来的时候，我先去摸了一下自己耳朵。上头那颗痣你倒记得。');
  tv('','2021-10-12 18:10','你碰一下就痒，我那天只好把纸牌挂在你手上。要挂你脖子上，哪还有一张是端正的。');
  tv(C,'2021-10-12 18:29','凳子我认出来了，红袜子只露出来三个，第四个搁炉子边上烘着。');
  tv(D,'2021-10-12 20:48','第一段我居然盯着窗户看完了。守灯人进去拿一封信，小窗后头亮了两次，是不是有人回信？');
  tv('','2021-10-12 21:22','灯闪两下，船长知道可以往回走。信里面写了什么，我外甥女不肯交代。');
  tv(M,'2021-10-13 09:43','拿勺那人，我看见袖口有个补丁。早知道就把那件蓝工作服借你，能装下四只兔子。');
  tv(A,'2021-10-13 11:06','信是我叠的，拆开是张日历，煤气钱还在。谁替我跟外婆解释一下。',[['vcrPear-1','她点过名要这一张']]);
  tv(C,'2021-10-13 12:26','别催。我要自己走一遍，看最后那一下能不能在半空里多站一会儿。');
  tv(W,'2021-10-13 15:17','带回去的那一张可以换个边，也给孩子留一张。以前那个大信封不知够不够装。',[['vcrPrint','专给这一家留了个位置']]);

  const print=post('vcrPrint','pic','一张给墙上，一张压冰箱门',A,'2021-10-13 13:52',
    '舅舅说我俩当年互相答应，谁先上到十，谁就有奖状，教会她的也得有。外婆那张要两个人一起。我这张就随我挑，她想想又添了一句，吃的尽量别挑，半夜会饿。',{
      board:'家庭相册',tags:'家庭录像 结业照 奖状 录像截图 冰箱贴 两个人 红鞋 第十下',
      links:[['vcrWatch','去客厅拿一张'],['vcrEdit-6','寄回来那个大信封'],['vcrVest','新家的小板凳']]});
  print(C,'2021-10-13 14:10','两个人也得带上那把凳子。后来给谁坐着来着？');
  print(B,'2021-10-13 14:51','给我坐。你俩在那儿站着看了半天，一回头，叫我把镜头那头的自己也画进去。');
  print(Y,'2021-10-13 15:16','拿一个信封装两张，中间夹那张叫人猜了四年的鞋子吧。');
  print('','2021-10-13 15:32','夹上了。大信封里头还有一张空白的晚报稿纸，外婆征用了，准备开列一张新屋缺的东西。');
  print(F,'2021-10-14 10:16','拿你家两张画去接待簿上补一笔。电视进门的时候耳朵耷拉，出去的时候两只脚都离地。');
  print(C,'2021-10-15 06:38','清单写好了，少一只凳子脚套，别的我都有。');
  print('','2021-10-15 22:21','今天来店里买面包的有两位说看过第一段。我把信藏在夹层里了，奶油不许全刮掉，底下有一颗糖做的印子。');
  print(C,'2021-10-16 06:47','我翻到你那本小账簿了。早晨我教你一样，傍晚你教我一样，教会了才能在那一天后头画个圈。');
  print('','2021-10-16 13:01','我记得有天实在没招，教你用门牙把舌头打响。你一张嘴，我发现外婆早就会了。那天你还是给我画了圈。');

  add('vcrPear','vcrWatch','看看牌子后来翻到了几');
  add('vcrCell','vcrWatch','到第二段找那把勺');
  add('vcrVest','vcrPrint','两个人一起照的那一张');
  add('vcrAir','vcrWatch','把活动室的小电视搬过来');
  add('vcrCopy','vcrWatch','在花屏后面再往下放');
  add('vcrKnob','vcrWatch','三个号各管一段，拿遥控器试试');
  add('vcrCrop','vcrWatch','把鞋子上头那块画补齐');
  add('vcrTag','vcrWatch','盒子里的三段');
  add('vcrEdit','vcrTail','后来她问起另一根鞋带');
  add('vcrTail','vcrWatch','从带尾的空凳子倒带');
  add('vcrWatch','vcrPrint','去图床挑相纸的颜色');

  const Wd=268,H=172,beat=24,end=beat*8-1;
  const night='#282042',deep='#413064',purple='#645084',orchid='#ac84b9',iris='#7061a4',
    cream='#fff1bb',paperWhite='#fff9e2',lemon='#ffdb72',gold='#ed9f46',orange='#e77139',red='#c83945',wine='#7f2c46',
    peach='#f5a278',skin='#ffd7a6',brown='#703b43',wood='#ad6145',plank='#d38458',
    teal='#247d7c',pine='#265564',mint='#7fdab4',aqua='#a2e3ea',blue='#498fb2',leaf='#598968';
  const round=Math.round,clamp=(x,min=0,max=1)=>Math.max(min,Math.min(x,max));
  const mix=(x,y,t)=>round(x+(y-x)*clamp(t));
  function frame(g,x,y,w,h,c,b=night){
    g.box(x,y,w,h,b);g.box(x+1,y+1,w-2,h-2,c)
  }
  function disc(g,x,y,w,h,c,b=night){
    g.dot(x,y,w,h,b);g.dot(x,y,Math.max(w-1,1),Math.max(h-1,1),c)
  }
  function path(g,p,c=night,k=1){
    for(let i=2;i<p.length;i+=2)g.line(p[i-2],p[i-1],p[i],p[i+1],c,k)
  }
  function poly(g,p,c,b=night){g.poly(c,p);path(g,[...p,p[0],p[1]],b)}
  function string(g,x,y,X,Y,d,c,k=1){
    let px=x,py=y;
    for(let i=1;i<=32;i++){
      const t=i/32,a=round(x+t*(X-x)),b=round(y+(Y-y)*t+d*4*t*(1-t));
      g.line(px,py,a,b,c,k);px=a;py=b
    }
  }
  const digits=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001',
    '111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
  function digit(g,x,y,n,c=night,s=2){
    [...digits[n]].forEach((v,i)=>{if(v==='1')g.box(x+s*(i%3),y+s*Math.floor(i/3),s,s,c)})
  }
  function tally(g,x,y,n){
    frame(g,x,y,23,17,paperWhite,brown);g.box(x+11,y+1,1,15,plank);
    digit(g,x+3,y+4,n>9?1:0,red);digit(g,x+14,y+4,n%10,red);
    for(const d of [4,8,15,19])g.box(x+d,y-1,1,4,night)
  }
  function shoe(g,x,y,d){
    const {ctx,box,line}=g;
    ctx.save();ctx.translate(x,y);ctx.scale(d,1);
    poly(g,[-5,-6,1,-6,4,-4,8,-3,10,0,9,3,-5,3],red);
    box(-4,1,13,2,paperWhite);box(-3,-5,4,2,peach);
    path(g,[2,-4,-1,-8,3,-7,3,-4,8,-7,7,-5,3,-4],cream);
    line(2,-4,4,-2,paperWhite);line(4,-3,6,-2,paperWhite);
    ctx.restore()
  }
  function wool(g,x,y,c,h){
    disc(g,x,y,6,6,c);
    for(let i=-1;i<=1;i++)g.line(x+i*2-3,y+3,x+i*2+2,y-3,h);
    g.line(x-5,y-1,x+4,y+3,h)
  }
  function grip(g,x,y,dir){
    frame(g,x-2,y-5,5,13,teal);
    for(let i=0;i<3;i++)g.line(x-1,y-3+i*3,x+1,y-2+i*3,mint);
    g.box(x-1,y+6,3,1,cream);g.line(x,y-6,x+dir*3,y-7,brown)
  }
  function heart(g,x,y){
    poly(g,[x,y+5,x-6,y,x-6,y-4,x-2,y-4,x,y-2,x+3,y-4,x+6,y-4,x+6,y,x,y+5],red,wine);
    g.box(x-4,y-3,2,2,paperWhite)
  }
  Q.portrait('梨心小星星',g=>{
    g.line(16,11,20,3,brown,2);poly(g,[18,7,23,3,29,4,25,8,19,9],leaf);
    disc(g,15,19,11,10,lemon);g.dot(15,13,7,6,lemon);
    g.dot(15,19,9,8,cream);g.star(15,19,gold,5);
    for(const [x,y] of [[14,15],[11,19],[19,18],[16,23]])g.box(x,y,2,2,brown)
  });
  Q.portrait('双面记数牌',g=>{g.line(5,24,27,29,plank,2);tally(g,4,8,10);g.star(26,5,lemon,3)});
  Q.portrait('烤成一双的面包鞋',g=>{
    disc(g,16,18,14,10,cream,brown);for(const [x,y] of [[11,15],[14,22]]){
      disc(g,x+2,y,9,4,wood);g.dot(x+2,y-1,8,3,orange);g.box(x-4,y-1,14,2,red);
      for(let i=0;i<3;i++)g.line(x+i*3,y-3,x-2+i*3,y+1,paperWhite)
    }
  });
  Q.portrait('并排的两节电池',g=>{
    for(const x of [6,17]){
      frame(g,x,6,9,22,night);frame(g,x+2,4,5,4,cream);g.box(x+1,8,7,10,x===6?red:teal);
      g.star(x+4,12,paperWhite);g.box(x+2,21,5,1,lemon);g.box(x+2,25,5,2,orchid)
    }
  });
  Q.portrait('回带小马达',g=>{
    frame(g,4,11,23,12,blue);g.box(3,14,26,3,aqua);disc(g,11,17,9,10,purple);
    disc(g,11,17,5,5,aqua);frame(g,8,15,6,5,lemon);path(g,[23,23,23,27,29,27,29,23],red,2)
  });
  Q.portrait('银边小电视',g=>{
    path(g,[7,2,15,9,22,2],night,2);frame(g,1,9,30,20,orchid);frame(g,3,11,21,15,teal);
    g.box(5,12,17,2,aqua);g.star(11,17,cream,3);g.star(17,22,mint);disc(g,27,14,2,2,lemon);
    for(let j=0;j<3;j++)g.box(26,19+2*j,3,1,night)
  });
  Q.portrait('枣红色毛线背心',g=>{
    poly(g,[4,6,11,4,16,11,21,4,28,6,25,11,27,27,5,27,7,11],wine);
    path(g,[9,5,16,14,23,5],peach,2);g.box(6,24,20,2,red);g.box(15,14,2,11,red);
    for(let j=0;j<3;j++)g.box(15,15+j*4,2,2,lemon)
  });
  Q.portrait('竹篮里两团绒线',g=>{
    string(g,4,17,27,17,-14,brown,2);wool(g,10,16,teal,mint);wool(g,22,15,red,peach);
    poly(g,[1,18,30,18,26,28,6,28],gold);for(let i=0;i<4;i++)g.box(7+i*5,20,2,7,wood);
    g.box(3,20,26,1,cream);g.box(4,24,24,1,lemon)
  });
  Q.portrait('绿把手跳绳',g=>{
    string(g,5,12,26,12,16,brown,3);string(g,6,13,25,13,15,lemon);
    grip(g,9,9,-1);grip(g,22,9,1);g.star(15,18,cream,2)
  });

  // 三段节目共用一台机子，背景在各段第一次开播时绘一次。
  const cache=[];
  function scene(g,n,base){
    if(!cache[n]){const layer=art(null,Wd,H);base(layer);cache[n]=layer.c}
    g.ctx.drawImage(cache[n],0,0)
  }
  function stripes(g,colors,h){
    colors.forEach((c,i)=>g.box(0,Math.floor(i*h/colors.length),Wd,Math.ceil(h/colors.length)+1,c))
  }
  function town(g,y){
    for(let i=0;i<25;i++){
      const x=i*11-3,h=8+(i*29)%19;
      g.box(x,y-h,14,h,deep);g.box(x+2,y-h-3,3,3,purple);
      for(let a=0;a<2;a++)for(let j=0;j<Math.floor(h/6);j++)g.box(x+2+5*a,y-h+j*6+3,3,2,(i+a+j)%3?peach:iris)
    }
  }
  function harbor(g){
    stripes(g,['#403474','#534397','#6b50a2','#8e5db2','#bb70ae','#db849a','#f59789','#ffad7e','#ffcb91','#ffdf94'],110);
    const {box,dot,line,star}=g;
    dot(73,69,27,27,'#ffcb7052');dot(73,69,21,21,lemon);dot(73,69,17,17,cream);
    for(let i=0;i<49;i++){const x=13+i*71%242,y=5+i*41%39;i%11?g.pt(x,y,cream):star(x,y,cream)}
    for(const x of [15,100,235])for(let i=0;i<8;i++)dot(x+i*7,48+round(Math.sin(i)*3)+x%21,8,3,'#ffbea6');
    for(let i=0;i<7;i++)path(g,[16+i*19,49+i%3*7,20+i*19,52+i%3*7,24+i*19,49+i%3*7],purple);
    town(g,105);box(0,103,Wd,69,'#59448d');box(0,103,Wd,4,'#b275b9');box(0,108,Wd,8,'#9266ac');
    for(let i=0;i<140;i++)box(i*67%Wd,108+i*47%64,2+i%13,1,[iris,deep,orchid][i%3]);
    for(let i=0;i<37;i++)box(41+(i*47)%50,104+i*23%65,6+i%17,2,[peach,lemon,orchid][i%3]);
    // 近岸灯塔，石头一直落到水里。
    poly(g,[170,121,190,99,220,93,244,101,269,85,270,159,251,148,211,142],deep);
    for(let i=0;i<30;i++)dot(185+i*13%80,115+i*29%22,7,4,i%2?night:purple);
    poly(g,[196,101,203,45,229,45,237,101],paperWhite);
    poly(g,[224,45,229,45,237,101,227,101],orchid,orchid);
    for(const y of [53,79])poly(g,[201-(y-53)/10,y,230+(y-53)/10,y,232+(y-53)/10,y+10,199-(y-53)/10,y+10],red,wine);
    frame(g,210,64,11,13,deep);frame(g,208,88,12,14,brown);box(215,94,2,2,lemon);
    frame(g,196,41,40,6,deep);box(197,42,37,1,peach);
    frame(g,202,25,28,17,lemon);box(209,27,14,13,cream);
    for(let x=205;x<230;x+=7)box(x,26,2,16,wine);
    poly(g,[195,25,215,10,236,25],red);line(199,24,216,12,peach);
    box(215,6,2,6,night);dot(216,6,2,2,lemon);
    frame(g,236,84,23,23,cream);poly(g,[232,86,248,75,264,86],teal);
    frame(g,241,91,11,9,gold);box(246,91,1,9,night);
    for(let i=0;i<8;i++){box(175+i*12,100,2,15,night);box(175+i*12,100,2,2,cream)}
    box(175,103,92,2,night);box(176,107,92,1,night)
  }
  function envelope(g,x,y){
    frame(g,x-10,y-6,21,13,cream);
    path(g,[x-9,y-5,x,y+1,x+9,y-5],wood);g.box(x-1,y,4,3,red);g.box(x+4,y-4,3,2,teal)
  }
  function boat(g,t){
    scene(g,0,harbor);
    const u=t/beat,x=round(10+Math.min(4.5,u)*26-Math.max(0,u-6)*40),y=133+round(Math.sin(u*4)*2);
    const {box,dot,line}=g;
    for(let j=0;j<26;j++)box((j*27+round(u*7))%Wd,108+j*13%62,2+j%15,1,j%2?orchid:peach);
    if(u>=5&&u<7.3){
      const angle=u<6?.06:.22;
      g.poly('#ffdf7563',[212,32,0,round(25+angle*150),0,round(53+angle*150),212,37]);
      if((u>5.1&&u<5.65)||(u>6.3&&u<6.9)){
        box(211,65,9,11,lemon);box(215,64,1,13,brown);box(210,70,11,1,brown);
        g.star(217,33,paperWhite,5)
      }
    }
    for(let i=0;i<5;i++)dot(x-18-i*6,y-36-i*5-round(t/4)%5,5+i,3+i,'#ffcbbeaf');
    frame(g,x-21,y-36,11,21,wine);box(x-20,y-34,9,4,cream);
    poly(g,[x-37,y-6,x+40,y-9,x+29,y+5,x-29,y+7],teal);
    line(x-34,y-1,x+35,y-4,cream,3);line(x-26,y+7,x+28,y+6,red,2);
    frame(g,x-14,y-24,34,17,cream);frame(g,x-17,y-27,40,4,red);
    for(let j=0;j<4;j++)frame(g,x-11+j*7,y-21,6,7,j%2?lemon:aqua);
    box(x+4,y-41,2,15,night);poly(g,[x+4,y-40,x-8,y-37,x+4,y-33],red);
    disc(g,x-23,y-8,5,5,cream);dot(x-23,y-8,2,2,red);
    for(let j=0;j<15;j++)box(x-52+j*6,y+8+(j+round(t/4))%4,7,2,j%3?mint:cream);
    if(u<5.25){
      const a=u<1.4?x+17:mix(64,217,(u-1.4)/3.85),h=u<1.4?y-34:mix(99,69,(u-1.4)/3.85)-round(61*Math.sin(Math.PI*(u-1.4)/3.85));
      envelope(g,a,h);
      if(u>2){
        const v=round(7*Math.sin(t*.3));
        path(g,[a-17,h-18+v,a-8,h-15,a,h-7,a+8,h-14,a+17,h-19+v],paperWhite,3);
        dot(a+3,h-10,4,3,paperWhite);box(a+4,h-11,1,1,night);box(a+6,h-10,4,2,gold)
      }
    }
    if(u>6.9)heart(g,x+14,y-36)
  }
  function kitchen(g){
    const {box,line,dot}=g;
    box(0,0,Wd,H,teal);
    for(let i=0;i<12;i++)for(let j=0;j<4;j++){
      const x=i*25-8,y=j*25-6;
      frame(g,x,y,25,25,((i+j)%4?mint:aqua),pine);
      box(x+1,y+1,22,1,cream);box(x+1,y+2,1,20,cream);
      if(i%3===0&&j%2){dot(x+13,y+14,4,4,teal);box(x+12,y+7,2,5,pine)}
    }
    frame(g,19,7,83,68,brown);frame(g,23,10,76,58,iris);
    for(let i=0;i<52;i++)dot(28+i*37%65,16+i*13%46,1,1,paperWhite);
    box(25,55,72,12,deep);box(58,10,5,58,brown);box(25,39,73,4,brown);
    box(62,10,1,58,peach);box(25,42,73,1,peach);
    frame(g,13,68,94,8,plank);box(14,69,92,2,peach);
    frame(g,130,40,31,48,cream);frame(g,127,35,37,8,red);
    frame(g,134,48,23,16,peach);g.star(145,56,paperWhite,4);
    for(const x of [204,233]){
      frame(g,x-9,39,18,48,brown);frame(g,x-6,19,12,22,gold);frame(g,x-7,15,14,7,red);frame(g,x-8,55,16,21,cream)
    }
    box(0,83,Wd,89,wood);
    for(let y=84;y<170;y+=18){box(0,y,Wd,2,brown);box(0,y+2,Wd,1,peach)}
    for(let i=0;i<77;i++)box(i*31%Wd,89+(i*43)%81,2+i%22,1,plank);
    poly(g,[12,105,75,86,237,140,172,179,31,153],red);
    for(let i=0;i<9;i++)line(20+i*8,111-i*2,159+i*8,156-i*2,'#f4ad71',2);
    for(let i=0;i<12;i++)line(42+i*16,108+i*4,21+i*15,131+i*4,cream,2);
    dot(134,143,92,16,'#58233892');disc(g,131,144,49,11,teal);
    poly(g,[42,97,218,97,211,114,189,132,164,145,97,145,71,134,53,118],cream,pine);
    poly(g,[55,117,78,129,101,136,158,136,185,126,207,116,192,131,163,142,99,142,71,132],blue,pine);
    for(let i=0;i<10;i++)g.star(69+i*13,126+round(13*Math.sin(Math.PI*i/9)),paperWhite,2);
    disc(g,130,96,89,28,cream,pine);disc(g,130,95,83,23,teal);
    disc(g,130,96,79,20,peach,wood);
    for(let i=0;i<21;i++)box(76+(i*29)%111,88+i*17%22,7,2,lemon)
  }
  function rice(g,x,y,ears,blink){
    if(ears)for(const d of [-1,1]){
      disc(g,x+d*6,y-15,5,12,paperWhite,brown);g.dot(x+d*6,y-16,2,8,peach)
    }
    disc(g,x,y,14,12,cream,brown);g.dot(x-1,y-2,12,10,paperWhite);
    for(const d of [-1,1]){
      if(blink)path(g,[x+d*5-2,y-1,x+d*5,y-2,x+d*5+2,y-1],night);
      else g.dot(x+d*5,y-2,1,2,night);
      g.dot(x+d*9,y+2,2,1,peach)
    }
    path(g,[x-2,y+1,x,y+3,x+2,y+1],wine)
  }
  function soup(g,t){
    scene(g,1,kitchen);
    const u=t/beat,{box,dot,line}=g;
    for(let i=0;i<4;i++){
      const Y=77-((i*12+round(t/2))%32),X=70+i*34;
      for(let k=0;k<28;k++)box(X+round(3*Math.sin(k*.23+t*.08)),Y-k,3,1,'#fff8de89')
    }
    for(const [j,x] of [81,169,193,105].entries())rice(g,x,[91,83,96,101][j]+round(Math.sin(t*.2+j)*2),false,(t+j*17)%47<4);
    const y=round(88-clamp((u-4)/2)*44+Math.sin(t*.17)*2);
    const x=round(137+clamp((u-5)/2)*42);
    const spoonX=x+round(160*clamp((3.95-u)/1.5));
    line(spoonX, y+12,spoonX+93, y-20,night,10);
    line(spoonX,y+13,spoonX+94,y-19,aqua,7);
    line(spoonX+14,y+10,spoonX+94,y-17,cream,2);
    disc(g,spoonX,y+14,26,8,blue);dot(spoonX-1,y+12,24,5,paperWhite);
    const high=round(15*Math.sin(clamp((u-3)/1.1)*Math.PI));
    rice(g,x,y-high,u>1.5,t%43<4||u>7.4);
    if(u>1.5&&u<2.4)for(const d of [-1,1])g.star(x+21*d,y-19,cream,4);
    if(u>3)for(let i=0;i<7;i++)dot(124+i*18,111+(i+round(t/6))%4,1,1,cream);
    if(u>3.7){
      const hx=spoonX+62,hy=y-11;
      disc(g,hx,hy,15,10,skin,brown);frame(g,hx+6,hy-14,83,25,red,wine);
      frame(g,hx+13,hy-11,13,11,gold);box(hx+15,hy-6,9,1,cream);box(hx+18,hy-9,1,8,cream);
      disc(g,hx-7,hy+4,8,4,skin,brown)
    }
    if(u>6.5){heart(g,111,44);g.star(134,34,cream,4);g.star(202,23,cream,3)}
  }

  function yard(g){
    const {box,line,dot,star}=g;
    stripes(g,['#7664a6','#9571ad','#bb83a4','#e69795','#ffa77f','#ffc684','#ffdb92'],91);
    dot(173,37,23,23,'#ffdb7c57');dot(173,37,15,15,cream);
    town(g,88);
    for(let i=0;i<2;i++)g.wire(-1,16+i*7,269,2+i*5,20+i*5,deep);
    for(let j=0;j<3;j++)path(g,[125+j*16,12+j%2*6,128+j*16,15+j%2*6,131+j*16,12+j%2*6],wine);
    for(const [x,y] of [[-17,36],[212,16]]){
      frame(g,x,y,80,101,wood,brown);box(x+5,y+1,63,93,plank);box(x+11,y+5,3,92,wood);
      for(let j=0;j<12;j++)box(x+2,y+4+8*j,76,1,wood);
      frame(g,x-3,y-2,86,9,purple);box(x-2,y-2,82,2,orchid);
      for(let i=0;i<13;i++)box(x+4+6*i,y,3,5,deep);
      for(const u of [x+18,x+43]){
        for(const h of [y+13,y+53]){
          frame(g,u,h,21,28,brown);frame(g,u+2,h+2,17,23,lemon);
          box(u+4,h+4,13,10,peach);box(u+9,h+2,2,23,wood);box(u+3,h+13,15,2,wood);
          box(u-2,h+27,25,3,cream)
        }
      }
    }
    box(0,84,Wd,40,wood);
    for(let j=0;j<6;j++)for(let i=0;i<20;i++){
      const x=i*16-(j%2)*8,y=85+j*7;
      box(x,y,15,6,[plank,'#cf785b','#d78b64'][((i*7+j)%3)]);box(x,y,15,1,'#ffd39780')
    }
    frame(g,0,80,Wd,7,purple,brown);box(0,81,Wd,2,peach);
    box(0,119,Wd,53,'#d99576');
    for(let j=0;j<4;j++){
      const y=120+j*16;
      box(0,y,Wd,1,'#b97768');
      for(let i=0;i<6;i++)line(i*55-j%2*26,y,i*55-j%2*26+(i-2)*4,y+16,'#c6816a')
    }
    for(let i=0;i<66;i++)box(i*79%Wd,123+i*17%49,3+(i%5),1,'#f3b684');
    // 结果子的老树和院角的竹竿。
    poly(g,[20,123,30,53,24,20,35,32,39,46,55,13,69,6,45,46,40,83,40,122],brown);
    path(g,[29,114,37,79,37,49],wood,3);
    for(const [x,y,X,Y] of [[35,51,0,8],[39,40,81,13],[28,52,3,48],[37,45,91,37],[49,29,43,1],[56,23,107,4]]){
      line(x,y,X,Y,brown,3);line(x,y+3,X,Y+2,wood);
      for(let j=1;j<5;j++){
        const h=mix(x,X,j/4),k=mix(y,Y,j/4);
        line(h,k,h+6,k-11,brown);line(h,k,h-6,k-8,brown);
        if((h+k)%3)dot(h-4,k-9,6,2,(h+k)%2?gold:orange)
      }
    }
    for(const [x,y] of [[13,27],[19,53],[43,16],[55,34],[66,44],[76,20],[88,42],[95,14],[100,9]]){
      line(x,y-8,x,y,brown);disc(g,x,y,5,5,orange,wine);box(x-2,y-2,2,2,lemon);box(x-2,y-5,5,2,pine)
    }
    frame(g,196,31,4,92,wood);string(g,196,42,268,36,10,wine);
    for(let i=0;i<3;i++){
      const x=207+i*16;frame(g,x,44,11,16,[teal,purple,red][i]);box(x,57,10,1,cream);
      box(x+2,43,2,5,lemon);box(x+7,43,2,5,lemon)
    }
    for(let j=0;j<16;j++)star(10+j*17,121+j*37%43,j%2?peach:gold,1);
    // 板凳三只袜子，第四只还在烘。
    dot(43,145,25,4,'#763a4c67');
    for(const x of [23,30,49,57]){
      box(x,121,4,24,brown);box(x+1,122,2,21,plank);
      if(x!==49){box(x-1,136,6,9,wine);box(x-1,137,6,2,peach)}
    }
    frame(g,19,116,44,8,wood);box(20,117,42,3,peach);box(24,129,35,3,brown);
    for(const [x,y] of [[14,150],[52,155],[245,163],[223,126],[71,132],[148,164],[100,157]]){
      poly(g,[x-5,y,x+2,y-3,x+6,y-1,x+4,y+1,x-4,y+1],orange,wood);line(x-7,y+1,x+4,y-1,lemon)
    }
  }
  function limb(g,x,y,k,h,X,Y,w,c){
    const a=round(w/2);
    path(g,[x-a,y-a,k-a,h-a,X-a,Y-a],night,w+2);
    path(g,[x-a+1,y-a+1,k-a+1,h-a+1,X-a+1,Y-a+1],c,w)
  }
  function face(g,x,y,old,laugh,blink){
    const {box,line,dot}=g,hair=old?'#716277':night;
    if(old){
      disc(g,x+5,y-15,9,7,hair);dot(x+5,y-17,6,3,'#af95a0');line(x+3,y-18,x+6,y-18,cream);
      box(x-1,y-13,12,3,wine)
    }else for(const d of [-1,1]){
      disc(g,x+16*d,y-4,6,6,deep);dot(x+18*d,y+1,4,5,night);
      box(x+14*d-1,y-8,3,5,orange);box(x+14*d-1,y-9,2,2,cream)
    }
    disc(g,x,y-1,16,16,hair);
    for(const d of [-1,1])disc(g,x+d*15,y+3,3,4,peach,brown);
    disc(g,x,y+2,14,13,skin,brown);
    dot(x-2,y-3,12,8,skin);
    for(const d of [-1,1]){
      dot(x+12*d,y-5,4,5,hair);dot(x+9*d,y+7,3,2,peach);
      if(old){frame(g,x+d*6-5,y-1,11,8,skin,deep);line(x-1,y+2,x+2,y+2,deep);box(x+d*6-4,y,2,1,paperWhite)}
      if(laugh||blink)path(g,[x+d*6-2,y+3,x+d*6,y+1,x+d*6+2,y+3],night);
      else{box(x+d*6-1,y+1,3,4,night);box(x+d*6-1,y+1,1,1,cream)}
      line(x+d*6-2,y-3,x+d*6+1,y-4,brown)
    }
    if(laugh){disc(g,x,y+9,4,3,wine,brown);box(x-2,y+10,5,1,peach)}
    else path(g,[x-2,y+8,x,y+9,x+2,y+8],wine);
    if(old){
      poly(g,[x-14,y,x-14,y-8,x-7,y-14,x+7,y-14,x+14,y-10,x+14,y-1,x+4,y-6,x-1,y-10,x-5,y-6],hair,hair);
      path(g,[x-13,y-6,x-6,y-12,x+2,y-13,x+11,y-9],'#d0afb2',2);
      path(g,[x-4,y-9,x-10,y-4,x-12,y],orchid)
    }else{
      poly(g,[x-14,y-2,x-12,y-10,x-6,y-14,x+6,y-14,x+13,y-10,x+14,y+1,x+8,y-6,x+8,y-4,x+3,y-7,x+4,y-4,x-6,y-6,x-9,y-3,x-9,y-7],night);
      line(x-8,y-10,x+3,y-12,purple,2);box(x+9,y-8,5,2,lemon);g.pt(x+14,y+6,brown)
    }
  }
  function granny(g,x,t){
    const u=t/beat,phase=u%1,middle=Math.sin(phase*Math.PI),swing=u>=2&&u<4||u>=5&&u<6;
    const tie=u>=1&&u<2,cheer=u>=6;
    const jump=swing?round((u>=5?22:11)*middle):0;
    const bend=round((u>=4&&u<5?9:tie?21:0)*middle);
    const y=145-jump+bend;
    const {box,line,dot}=g;
    dot(x,149,31-round(jump/2),4,'#68385090');
    const a=y-45+round(swing?Math.sin(phase*Math.PI*2)*5:0);
    const sag=swing?round(-Math.cos(phase*Math.PI*2)*69):u<6?43:26;
    function rope(){
      const dir=tie?round(20*middle):0;
      string(g,x-36+dir,a,x+37,a,sag,wine,3);
      string(g,x-35+dir,a+1,x+38,a+1,sag,lemon)
    }
    if(!cheer&&(!swing||phase<.5))rope();
    for(const d of [-1,1]){
      const h=145-jump+round((u<1||u>6.5)?Math.sin(u*14)*d*3:0);
      limb(g,x+d*7,y-32,x+d*(10+round(bend*.4)),y-18-round(jump*.15),x+d*9,h-4,9,deep);
      line(x+8*d,h-11,x+8*d,h-5,orchid,2);box(x+9*d-3,h-10,7,5,cream);
      shoe(g,x+9*d,h,d)
    }
    for(const d of [-1,1]){
      const X=x+35*d+(d===-1&&tie?round(middle*20):0);
      const Y=a+(d===-1&&tie?round(19*middle):0)+(cheer?-15:0);
      limb(g,x+11*d,y-58,x+23*d,y-42,X,Y,8,lemon);
      line(x+18*d,y-50,x+22*d,y-44,gold,2);
      if(!cheer){grip(g,X,Y+1,d);disc(g,X-d*2,Y,4,4,skin,brown)}
      else{disc(g,X,Y,5,5,skin,brown);box(X-2,Y-7,2,4,skin)}
    }
    poly(g,[x-9,y-66,x+11,y-66,x+17,y-55,x+16,y-43,x+19,y-31,x-18,y-31,x-16,y-52],wine);
    poly(g,[x-7,y-64,x+7,y-64,x+12,y-51,x+11,y-36,x-13,y-36,x-14,y-48],red,wine);
    path(g,[x-11,y-61,x,y-51,x+11,y-61],peach,2);
    for(let i=0;i<3;i++)box(x-1,y-51+i*5,2,2,lemon);
    box(x-17,y-35,34,3,peach);
    for(let i=0;i<8;i++)box(x-15+i*4,y-35,1,3,wine);
    frame(g,x-14,y-65,29,9,teal);box(x-10,y-63,20,2,mint);
    poly(g,[x+7,y-60,x+17,y-62,x+23+round(jump*.5),y-49-jump,x+16,y-44],teal,pine);
    face(g,x+round(tie?middle*5:0),y-75,true,u>=5.1,t%52<3);
    if(swing&&phase>=.5)rope()
  }
  function kid(g,x,t){
    const u=t/beat,{box,dot,line}=g;
    const lift=u>=5&&u<6?round(11*Math.sin(u%1*Math.PI)):0;
    const y=145-round(2*Math.sin(t*.14));
    dot(x,149,18,4,'#68385090');
    for(const d of [-1,1]){
      limb(g,x+d*6,y-21,x+d*7,y-15,x+d*8,141,6,purple);
      disc(g,x+8*d,143,7,4,blue);box(x+8*d-5,144,10,2,cream)
    }
    poly(g,[x-10,y-49,x+11,y-49,x+16,y-22,x-15,y-22],teal);
    box(x-10,y-40,21,16,blue);box(x-11,y-26,24,3,mint);box(x-1,y-40,2,17,cream);
    limb(g,x-9,y-41,x-21,y-31,x-27,y-44-lift,6,mint);
    limb(g,x+10,y-40,x+19,y-31,x+25,y-39,7,mint);
    disc(g,x-27,y-45-lift,4,4,skin,brown);disc(g,x+25,y-39,4,4,skin,brown);
    frame(g,x-14,y-50,28,10,gold);box(x+6,y-46,7,14,lemon);
    face(g,x,y-60,false,u>=5,t%49<3);
    const by=y-68-lift;
    line(x-31,by+6,x-28,by+24,wood,2);
    tally(g,x-43,by-7,u<2?0:u<3?8:u<5?9:10);
    if(u>=5&&u<6.8){
      g.star(x-47,by-8,lemon,3);g.star(x-22,by-14,cream,3);g.star(x+18,y-79,cream,4)
    }
  }
  function family(g,t){
    scene(g,2,yard);
    const u=t/beat,walk=round(clamp((u-6.67)*3)*208);
    for(let j=0;j<6;j++){
      const x=(t+35*j)%Wd,y=23+(j*31+round(t*.6))%92;
      g.line(x,y,x+3,y+round(Math.sin(t/7+j)*2),gold,2)
    }
    if(u<7){
      const x=109-Math.max(0,round((.7-u)*130))-walk;
      granny(g,x,t);kid(g,201+Math.max(0,round((.6-u)*120))+walk,t);
      if(u>6&&u<6.67)heart(g,155,54);
      if(u>=5&&u<6){
        for(const d of [-1,1]){
          g.star(x+44*d,52,lemon,4);g.star(x+38*d,33,cream);
          g.line(x+d*24,137,x+d*29,131,cream,2)
        }
      }
    }
    if(u>=6){
      string(g,80,140,125,144,14,wine,3);string(g,81,141,126,145,14,lemon);
      grip(g,77,145,-1);grip(g,129,148,1)
    }
  }
  const scenes=[boat,soup,family];
  const names=['一封轻信','勺里一场雪','院子里的十下'];
  const subs=[
    ['小船从晚霞里开出来，屋顶上搁了一封信。','风把信封吹过船头，红旗在后头打转。','江鸥追上来，衔住雪白的一角。','飞过沿岸的小楼，也飞过两天的路。','最高那扇小窗，收信的人等得着急。','信进塔了。灯亮了头一下。','又亮一下，船长就知道该回家了。','回去只带一句口信，叫送信的人也早点回家。'],
    ['碗里一群圆的，你看它们中间。','一个刚睡醒，头顶痒嗖嗖的。','长耳朵钻出来了。谁把雪地捏成一只兔子？','勺子伸了过来。兔子先试着蹦了一下。','蓝勺子把它捞稳，另外四个凑过来看。','碗底离它越来越远。','手上的补丁快蹭到耳朵啦。','一碗雪里捞出一个好梦，谁舍得吃。'],
    ['院子里铺着柿子叶，计数牌还是两个零。','鞋带松了，一边耳朵比另一边大。','青把手转起来，牌上翻到了八。','又过去一下。九。','膝盖先弯下去，两双眼睛都盯着地。','十！两只红鞋都离了地，右边的小手把牌子举高。','红鞋落地，绳子放下了。俩人谁都没舍得先走。','院子空了，只留下青把绳和一把穿袜子的板凳。']
  ];
  // 带盒、鞋底窄条与家用相纸。原画上不加字，角码只在电视开着时出现。
  function carton(g,back){
    const {box,line,dot}=g;
    stripes(g,[brown,wood,plank,wood,brown,wood,plank],H);
    for(let i=0;i<60;i++)box(i*71%Wd,i*29%H,2+i%18,1,'#fff8cb42');
    frame(g,28,17,218,141,night);frame(g,26,14,217,140,orchid);frame(g,31,20,207,128,purple);
    if(back){
      frame(g,40,29,189,110,cream);frame(g,45,33,178,101,paperWhite,plank);
      for(let j=0;j<4;j++)box(50,50+j*22,169,1,'#92695655');
      line(72,68,110,68,deep,3);line(91,49,91,106,deep,3);
      line(128,49,173,49,deep,3);line(147,49,147,105,deep,3);line(151,68,163,77,deep,3);
      line(176,102,203,123,pine,2);line(176,123,203,101,pine,2);
      for(const y of [101,123]){disc(g,205,y,7,6,red);dot(205,y,4,3,cream)}
      dot(190,113,2,2,gold);return
    }
    frame(g,38,27,190,115,night);frame(g,45,38,177,62,deep);
    for(const x of [78,188]){
      disc(g,x,69,27,27,cream);disc(g,x,69,x===78?21:17,brown);
      disc(g,x,69,11,11,orchid);dot(x,69,4,4,night);
      for(let j=0;j<6;j++)dot(x+round(Math.cos(j*1.047)*8),69+round(Math.sin(j*1.047)*8),2,2,night)
    }
    frame(g,103,41,60,54,cream);
    for(let i=0;i<3;i++){box(107+i*5,50+i*11,42,8,blue);line(107+i*5,51+i*11,147+i*5,51+i*11,aqua)}
    frame(g,58,107,151,27,purple);
    for(let i=0;i<18;i++)box(69+i*8,111,2,19,deep);
    for(const x of [48,218])for(const y of [33,133])dot(x,y,2,2,orchid)
  }
  function cropArt(g){
    const tmp=art(null,Wd,H);family(tmp,5*beat+12);
    g.box(0,0,Wd,H,night);
    g.ctx.drawImage(tmp.c,68,106,83,49,0,8,Wd,158);
    for(let y=9;y<165;y+=3)g.box(0,y,Wd,1,'#1c0d4021')
  }
  const trims=['柿子红','江水蓝','奶油白'];
  function snapshot(g,ch,t,color){
    const temp=art(null,Wd,H);scenes[ch](temp,t);
    const fg=[wine,pine,brown][color],bg=[peach,aqua,cream][color];
    frame(g,0,0,Wd,H,bg,fg);frame(g,20,7,228,148,paperWhite,fg);
    g.ctx.drawImage(temp.c,0,0,Wd,H,23,10,222,142);
    for(const x of [5,262]){
      for(let y=14;y<164;y+=13){
        if(color===0)g.dot(x,y,2,2,wine);
        else if(color===1)path(g,[x-3,y+2,x,y,x+2,y+2],teal);
        else g.star(x,y,gold,2)
      }
    }
    for(const x of [17,242])g.box(x,160,9,4,fg);
    for(const d of [-1,1])g.line(134+d*15,163,134+d*83,163,fg);
    heart(g,134,163)
  }
  function television(g,ch,t,playing){
    scenes[ch](g,t);
    for(let y=1;y<H;y+=3)g.box(0,y,Wd,1,'#1e15331b');
    for(let k=0;k<5;k++){
      g.box(0,k,Wd,1,'#21162236');g.box(0,H-k-1,Wd,1,'#21162236');
      const w=6-k;
      for(const x of [0,Wd-w]){g.box(x,k,w,1,night);g.box(x,H-k-1,w,1,night)}
    }
    g.box(10,9,32,15,'#22153cc9');
    digit(g,14,12,0,mint);digit(g,22,12,ch+1,mint);
    if(playing)poly(g,[32,12,37,16,32,20],mint,mint);
    else{g.box(32,12,2,9,mint);g.box(36,12,2,9,mint)}
    g.box(14,H-6,Wd-28,2,'#26154bc4');g.box(14,H-6,round((Wd-28)*(t+1)/192),2,cream)
  }
  // 遥控器液晶窗。轮芯随回带转动，右侧八小格与片段位置同步。
  function meter(g,t,playing){
    if(!g)return;
    const lit='#ace7b8',dim='#3d675e',dark='#142e36';
    g.box(0,0,116,22,dark);frame(g,2,2,43,18,dim,lit);
    g.box(6,5,35,12,dark);
    for(const [x,d] of [[13,1],[33,-1]]){
      const r=round(4.5+d*(1-t/96));
      g.dot(x,10,6,6,dim);g.dot(x,10,r,r,lit);g.dot(x,10,3,3,dark);
      for(let j=0;j<3;j++){
        const a=t*.09+j*2*Math.PI/3;
        g.box(x+round(Math.cos(a)*2),10+round(Math.sin(a)*2),1,1,lit)
      }
    }
    g.box(13,16,21,1,lit);
    if(playing)poly(g,[50,6,56,10,50,14],lit,lit);
    else{g.box(49,6,2,9,lit);g.box(54,6,2,9,lit)}
    digit(g,61,6,0,lit);digit(g,69,6,shot(t)+1,lit);
    for(let i=0;i<8;i++)g.box(81+i*4,6,3,10,i<=shot(t)?lit:dim)
  }
  const pick=(x,max,d=0)=>Number.isInteger(x)&&x>=0&&x<max?x:d;
  const shot=t=>Math.floor(t/beat);
  const target=5*beat+12;
  const blocked=()=>S.quiet||reduce;
  const usage=()=>'第 3 段从末尾开始。左右键逐格看，画面上按空格'+(blocked()?'进一格。':'播放或暂停。');
  function load(){
    const o=S.guest?{}:S.tasks.vcr||{};
    return {channel:pick(o.channel,3),tick:pick(o.tick,end+1,12),picked:!!o.picked,done:!!o.done,
      saved:pick(o.saved,3,2),stamp:pick(o.stamp,end+1,target),trim:pick(o.trim,3),
      back:!!o.back,note:pick(o.note,11)}
  }
  function subtitle(s){return subs[s.channel][shot(s.tick)]}
  const cases=[
    '找第十下的合照。让红鞋跳起来，记数牌翻到十，再按「留画」。',
    '信送到灯塔去了。找跳绳那段，按第三个号。得照着机身上的号码找。',
    '兔子离开碗沿，也算跳得高。那双红鞋在第三段。',
    '牌子上还是个位数。往后走，十要比这张晚。',
    '鞋子落地啦，往回倒一格。留红鞋在半空里的那一下。',
    '人都走了。试试从空凳子往前倒两格。',
    '第十下！谁在举牌数？',
    '牌在小手里，再选。',
    '奖状照发给外婆了。再挑任意节目里的一格，用「留画」换冰箱门上的那张。',
    '梨核儿收到新画了。外婆墙上的那张还在。',
    '遥控器一次走一格，也可以用左右键。按 1、2、3 换节目。'
  ];
  const key=(name,text,v='',on,style='tool')=>b('vcr'+name,text,v,style,on===undefined?'':'aria-pressed="'+!!on+'"');
  const primary=(name,text,v='')=>key(name,text,v,undefined,'primary');
  const links=(...pairs)=>'<div class="vcr-links">'+pairs.map(p=>a(...p)).join('')+'</div>';
  const cv=(id,title,extra='')=>'<canvas width="'+Wd+'" height="'+H+'" role="img" aria-label="'+esc(title)+'" data-vcr="'+id+'" '+extra+'></canvas>';
  const label=s=>'第 '+(shot(s.tick)+1)+' / 8 格　'+subtitle(s)+
    (s.channel===2&&shot(s.tick)===5?'外婆握着两个绿绳柄，梨核儿举起一块白牌。':'');
  const source=s=>names[s.saved]+' · '+(shot(s.stamp)+1)+' / 8';
  function clock(s){return '0'+(s.channel+1)+'　'+names[s.channel]+'　'+(shot(s.tick)+1)+' / 8'}
  function player(s){
    if(S.guest)return '<figure class="vcr-photo">'+cv('sample','江上送信的小船和灯塔')+'<figcaption>第一段《一封轻信》　家里人重画的片花</figcaption></figure>';
    const ask=s.picked&&!s.done;
    const card=ask?'<div class="vcr-check">'+key('Answer','外婆给孩子数',0)+key('Answer','孩子给外婆数',1)+key('Revisit','我再看看')+'</div>':'';
    const remote='<div class="vcr-remote" aria-label="三道蓝胶遥控器">'+
      '<div class="vcr-ir"><i></i> 家用遥控器</div>'+
      '<canvas class="vcr-deck" width="116" height="22" aria-hidden="true"></canvas>'+
      '<div class="vcr-channel">'+names.map((v,i)=>key('Channel',['1 船','2 勺','3 院'][i],i,s.channel===i)).join('')+'</div>'+
      '<div class="vcr-shuttle">'+key('Step','倒一格',-1)+key('Step','进一格',1)+'</div>'+
      '<div class="vcr-shuttle">'+key('Run',blocked()?'逐格看':'播放')+primary('Keep',s.done?'留新画':'留画')+'</div>'+
      '<div class="vcr-instruction">'+usage()+'</div></div>';
    const prize=s.done?'<div class="vcr-after">'+links(['vcrPrint','选相纸 · 看两张画'],['vcrVest','外婆的奖状'],['vcrPear','冰箱上的画'],['choStrip-7','老师的回话'],['ndlFan-4','检修簿添了什么'])+'</div>':'';
    return '<div class="vcr-set'+(ask?' vcr-question':'')+'">'+
      '<div class="vcr-case"><div class="vcr-inset">'+cv('screen',label(s),'tabindex="0" aria-describedby="vcrLine"')+
      '</div><div class="vcr-grill"><i></i><b>'+clock(s)+'</b><i></i></div></div>'+
      remote+'</div><div class="vcr-sub" id="vcrLine">'+esc(subtitle(s))+'</div>'+
      '<div class="vcr-note" role="status">'+esc(cases[s.note])+'</div>'+card+prize
  }
  function printPanel(s){
    const colors='<div class="vcr-papers">'+trims.map((v,i)=>key('Trim',v,i,i===s.trim)).join('')+'</div>';
    return '<figure class="vcr-photo">'+
      cv('kept',source(s)+'　'+subs[s.saved][shot(s.stamp)])+'<figcaption>冰箱贴　·　'+source(s)+'</figcaption>'+colors+'</figure>'+
      links(['vcrWatch','回去换一格'],['vcrPear','带去冰箱上贴好'],['vcrVest','去看外婆的那张'])+
      '<figure class="vcr-photo">'+cv('award','外婆在半空，梨核儿举着十')+'<figcaption>外婆那张　·　跳绳满十下，师生同奖</figcaption></figure>'
  }
  function panel(id,s){
    if(id==='vcrWatch')return player(s);
    if(id==='vcrTag')return '<figure class="vcr-photo">'+cv('box',s.back?'背面「十下」和剪刀':'胶带纸盒，蓝条摞成三级台阶')+
      '<figcaption>'+(!S.guest?key('Tag',s.back?'合上看蓝条':'翻到背面','',s.back):'家用带的三道蓝胶')+'</figcaption></figure>';
    if(id==='vcrCrop'){
      const before='<figure class="vcr-photo">'+cv('crop','两只悬空的红鞋，黄绳从脚下穿过')+
        '<figcaption>2012 年只带回来的窄条</figcaption></figure>';
      return before+(s.done?'<figure class="vcr-photo">'+cv('award','终于补到两张脸的完整奖状照')+'<figcaption>梨核儿　「我是在旁边仰着头的那个。」</figcaption></figure>':'')
    }
    if(!s.done)return '';
    if(id==='vcrPrint')return printPanel(s);
    const texts={
      'choStrip-7':'水塔下　「我们那一卷，我系完带子就得跟上。她家那卷终于可以停一停。两位，真好。」',
      'ndlFan-4':'风扇二档　「扇子那根指针调到二了。旁边这台小电视，第三段两个脚丫都会飞，我给它画到出门那一栏。」',
      vcrVest:'毛线背心　「我跳过的第十下！给梨核儿也盖个章。她教我的那会儿，紧张得把九倒着拿了两回。」',
      vcrPear:'梨核儿　「那年她教我踢毽子，我教她跳绳。现在她下楼领邮包，还要把绳捎在手上。」'
    };
    if(!texts[id])return '';
    const mine=id==='vcrPear';
    return '<figure class="vcr-photo">'+cv(mine?'kept':'award',mine?source(s)+'，'+subs[s.saved][shot(s.stamp)]:'一人跳绳，一人举十，合照到家')+
      '<figcaption>'+texts[id]+'</figcaption>'+links(['vcrPrint','两张相纸'],['vcrWatch','回客厅再看一段'])+'</figure>'
  }
  Q.covers.vcrCrop=()=>Q.coverCanvas('data-vcr="crop"',Wd,H);
  Q.covers.vcrPrint=()=>Q.coverCanvas('data-vcr="sample"',Wd,H);
  function fill(c,s){
    const g=art(c,Wd,H);
    switch(c.dataset.vcr){
      case 'box':carton(g,s.back);break;
      case 'sample':snapshot(g,0,79,1);break;
      case 'crop':cropArt(g);break;
      case 'award':snapshot(g,2,target,0);break;
      case 'kept':snapshot(g,s.saved,s.stamp,s.trim);break;
      case 'screen':television(g,s.channel,s.tick,false);break
    }
    return g
  }
  let active=null;
  function stop(){
    const m=active;if(!m)return;
    active=null;cancelAnimationFrame(m.raf);
    if(m.c.isConnected){
      television(m.g,m.s.channel,m.s.tick,false);
      meter(m.deck,m.s.tick,false);
      m.btn.textContent=blocked()?'逐格看':'播放'
    }
  }
  function start(root,s){
    const c=root.querySelector('[data-vcr=screen]'),btn=root.querySelector('[data-act=vcrRun]');
    const g=art(c,Wd,H),status=root.querySelector('.vcr-grill b'),sub=root.querySelector('.vcr-sub');
    const deck=art(root.querySelector('.vcr-deck'),116,22);
    const m=active={c,g,btn,s,deck,raf:0};
    let last=performance.now();
    btn.textContent='暂停';
    television(g,s.channel,s.tick,true);
    meter(deck,s.tick,true);
    function advance(now){
      if(active!==m)return;
      if(!c.isConnected||blocked()||S.hidden||S.guest||document.hidden||dlg.open){stop();return}
      const rect=c.getBoundingClientRect(),v=paper.getBoundingClientRect();
      if(rect.bottom<v.top||rect.top>v.bottom){stop();persist();return}
      if(now-last>=76){
        last=now;
        const part=shot(s.tick);
        s.tick=Math.min(end,s.tick+1);
        television(g,s.channel,s.tick,true);
        meter(deck,s.tick,true);
        if(shot(s.tick)!==part){
          status.textContent=clock(s);sub.textContent=subtitle(s);c.setAttribute('aria-label',label(s))
        }
        if(s.tick===end){stop();persist();return}
      }
      m.raf=requestAnimationFrame(advance)
    }
    m.raf=requestAnimationFrame(advance)
  }
  function attach(c){
    const root=c.closest('[data-vcr-page]');
    if(!root)return;
    const click=(key,val)=>root.querySelector('[data-act=vcr'+key+']'+(val===undefined?'':'[data-val="'+val+'"]'))?.click();
    c.onclick=()=>click('Run');
    root.onkeydown=e=>{
      if(S.guest||e.ctrlKey||e.metaKey||e.altKey)return;
      const k=e.key;
      if(k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();click('Step',k==='ArrowLeft'?-1:1)}
      else if(['1','2','3'].includes(k)){e.preventDefault();click('Channel',Number(k)-1)}
      else if(k==='Escape'&&active){e.preventDefault();e.stopPropagation();click('Run')}
      else if(e.target===c&&(k===' '||k==='Enter')){e.preventDefault();if(!e.repeat)click(k===' '?'Run':'Keep')}
    }
  }
  function hydrate(el){
    if(el===ins){
      if(active)stop();
      const btn=paper.querySelector('[data-act=vcrRun]');
      if(btn){
        btn.textContent=blocked()?'逐格看':'播放';
        const note=paper.querySelector('.vcr-instruction');
        if(note)note.textContent=usage()
      }
    }
    if(!el.querySelector('canvas[data-vcr]'))return;
    const s=load();
    for(const d of el.querySelectorAll('.vcr-deck'))meter(art(d,116,22),s.tick,false);
    for(const c of el.querySelectorAll('canvas[data-vcr]')){
      fill(c,s);if(c.dataset.vcr==='screen'&&!S.guest)attach(c)
    }
  }
  function align(root,target){
    if(!target)return;
    const visual=root.querySelector('canvas'),v=paper.getBoundingClientRect();
    let r=root.getBoundingClientRect();
    if(r.height>v.height-10){
      const a=visual.getBoundingClientRect(),z=target.getBoundingClientRect();
      const top=Math.min(a.top,z.top),bottom=Math.max(a.bottom,z.bottom);
      r=bottom-top<v.height-10?{top,bottom,height:bottom-top}:z
    }
    if(r.top<v.top+4||r.bottom>v.bottom-4)paper.scrollTop+=r.top-v.top-Math.max(4,(v.height-r.height)/2)
  }
  function update(root,s,key,val,running){
    const before=document.activeElement;
    const focus=root.contains(before);
    const lens=before?.dataset?.vcr==='screen';
    S.tasks.vcr=s;root.innerHTML=panel(root.dataset.vcrPage,s);hydrate(root);
    const find=k=>root.querySelector('[data-act="'+k+'"]');
    let next=[...root.querySelectorAll('button')].find(b=>b.dataset.act===key&&b.dataset.val===val);
    if(key==='vcrKeep'&&s.picked)next=find('vcrAnswer');
    else if(key==='vcrAnswer'&&s.done)next=root.querySelector('[data-go=vcrPrint]');
    else if(key==='vcrRevisit')next=find('vcrStep');
    else if(lens)next=root.querySelector('canvas');
    next??=find(key)||root.querySelector('button');
    if(focus)next?.focus({preventScroll:true});
    align(root,next);
    if(running)start(root,s);
    persist()
  }
  function action(key,val,button){
    if(!key.startsWith('vcr'))return false;
    if(S.guest)return true;
    const root=button.closest('[data-vcr-page]');
    if(!root)return true;
    const running=!!active;
    stop();
    const s=load(),n=+val;
    let play=false;
    switch(key){
      case 'vcrTag':s.back=!s.back;break;
      case 'vcrChannel':
        s.channel=pick(n,3);s.tick=s.channel===2?7*beat+12:12;
        s.picked=false;s.note=s.done?8:0;break;
      case 'vcrStep':
        s.tick=clamp(shot(s.tick)+n,0,7)*beat+12;
        s.picked=false;s.note=s.done?8:0;break;
      case 'vcrRun':
        s.picked=false;s.note=s.done?8:0;
        if(blocked())s.tick=(shot(s.tick)+1)%8*beat+12;
        else if(!running){if(shot(s.tick)===7)s.tick=0;play=true}
        break;
      case 'vcrKeep':
        if(s.done){s.saved=s.channel;s.stamp=s.tick;s.note=9}
        else if(s.channel!==2)s.note=1+s.channel;
        else if(shot(s.tick)!==5)s.note=shot(s.tick)<5?3:shot(s.tick)===6?4:5;
        else{s.tick=target;s.picked=true;s.note=6}
        break;
      case 'vcrAnswer':
        if(!s.picked||s.done||s.channel!==2||s.tick!==target)return true;
        if(n===1){s.done=true;s.picked=false;s.note=8;s.saved=2;s.stamp=target}
        else s.note=7;
        break;
      case 'vcrRevisit':s.picked=false;s.note=10;break;
      case 'vcrTrim':if(s.done)s.trim=pick(n,3);break;
      default:return false
    }
    update(root,s,key,val,play);
    if(key==='vcrAnswer'&&s.done)notify('墙上和冰箱上，一家人各领了一张。');
    return true
  }
  Q.modules.push({
    block(r){
      if(!r.id.startsWith('vcr')&&r.id!=='choStrip-7'&&r.id!=='ndlFan-4')return '';
      const content=panel(r.id,load());
      return content?'<section class="vcr" data-vcr-page="'+r.id+'">'+content+'</section>':''
    },hydrate,leave:stop,action
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop)
})();

