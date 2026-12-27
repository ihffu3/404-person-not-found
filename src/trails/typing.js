(() => {

  'use strict';
  const T='半行字',Y='卷线卡',G='大铁夹',K='空格帽',N='三号机';
  const link=(from,to,label)=>(Q.more[from]??=[]).push([to,label]);
  function topic(id,site,title,author,at,text,options){
    Q.page(id,site,title,author,at,text,options);
    return (who,time,line,links=[])=>Q.reply(id,who||author,time,line,{links});
  }
  link('arcKey-5','typDrive','给最长那辆车敲一张送货单');
  link('finTurn','typAsk','空格键还能上班吗？翻夜校的零字练习单');
  link('typAsk','finTurn','再去机房看看三号机那根筷子');
  Q.echoPlace(K,t=>t.typ?.printed,'arcKey-5','玩具车挂上了一块新牌子');

  const ask=topic('typAsk','forum','旧打字软件，坐右边的同学为什么只打了零个字',N,'2012-09-04 12:16',
    '夜校排值日，老师把去年的夹子给我了。夹子底下粘着 07 年的一张打字练习单，左座 16，右座 0。奇怪的是两个人名下面都有一朵小红花。右边那位来过没有？',
    {board:'电脑互助',tags:'空格小车 打字游戏 旧打字软件 练打字 打字练习 夜校机房 键盘练习 零字练习单 0个字 打字零分 零个字 空格键 练习单 双人打字 打字班',
      links:[['typSlip','当晚拍的纸带和两只饭夹'],['typDrive','开一趟空格小车'],['typBook','上机课的四张单子'],['hut3-4','点开三号机的值日表']]});
  ask('图书角','2012-09-04 12:27','前年以前的都放绿夹子。你那本要是绿的，明天给我送回来，少了这一张封面关不上。');
  ask('','2012-09-04 12:30','这本蓝的。底下有一片绿的。');
  ask('图书角','2012-09-04 12:31','……你把两本一块儿拿走的吧。');
  ask(K,'2012-09-04 13:54','这盘我们柜台也装过。一人认字，一人盯车。我下班前最爱给小车换个车头，能比它拖的箱子还大。');
  ask(Y,'2012-09-04 18:20','来过呀。那人关门以后才进来，从我左边挤到右边，白袖套上沾着香油。');
  ask('','2012-09-04 18:43','那您给我讲讲，打一个字也没有，小红花怎么挣的？');
  ask(Y,'2012-09-04 19:41','没有他，我送四趟线也出不了门。先把第一张和第二张摆到一起，你自己试试。');
  ask(G,'2012-09-04 22:18','纸上写的按字母算，没毛病。倒是红花那根花梗，我捏在手上还以为能撕下来。');
  ask('向晚','2015-11-18 09:27','上礼拜去店面看他俩干活了。我在旁边看，倒是我先把一张票看成一件皮袄。',[['typPaper','周三晚报 · 纸条里的车']]);
  ask(T,'2021-10-12 18:36','装好啦。打到后头别急着收手，铁夹子还给你留了一张。',[['typDrive','进机房，试开空格小车']]);

  const slip=topic('typSlip','pic','晚班练习单 · 拿饭夹压一压翘起来的角',G,'2007-12-11 22:51',
    '盘子最后两只搁回去，教室里已经打得噼啪响了。手里还攥着一对铁夹，索性一边一只，夹着单子照。左边露点油，赖我没擦干净。',
    {board:'随手拍',tags:'零字练习单 打字练习 夜校 打字班 纸带 16个字 饭夹 右座 旧键盘 旧课件',
      links:[['typTongs','这两把夹子的白天'],['typBook','门口黑板上的上机单']]});
  slip(Y,'2007-12-11 22:57','单子压得挺平，你把老师的评语也挡住了。');
  slip('','2007-12-11 23:03','夹子拿开，纸就卷回我手里。左右为难。');
  slip(T,'2007-12-12 07:16','右下写的是「两个都到」。昨天章盖歪了，花梗印在下一行。');
  slip(Y,'2007-12-12 08:41','谁把第二张往右推了一格？我取纸时四个角都挨得好好的。');
  slip('','2007-12-12 09:04','我。这一格得空着。你常说衣服改得再小也得留一指头。');
  slip(N,'2012-09-04 12:25','找到了找到了！纸左边这块绿的原来是油，不是封皮。',[['typAsk','我在论坛问了一圈']]);
  slip('图书角','2012-09-04 13:06','两本都送回来，一本我好擦，另一本我好找那一块儿。');

  const book=topic('typBook','room','机房上机纸 · 用拼音给小车装货',T,'2007-12-07 18:06',
    '周二练指法。坐左边的预备好字母键，坐右边的看那根长条。两个人合用一把键盘。打满一行，按回车送走。每张只许装一种东西，认清纸条再放行。',
    {board:'夜校课件',tags:'指法练习 电脑打字 打字课 键盘练习 打字软件 旧软件 学打字 拼音打字 英文键盘 盲打 空格小车 回车键 退格键 机房夜校',
      detail:'发给同桌四张小票，先发一卷线，再去西岸，领船票，最后取皮袄。\n纸带只记字母个数。空格和回车各管各的事，不记数。退格能把已经放上车的最后一格取下来。新手可以一边念一边找键，关门前没打完，下堂课接着用。',
      links:[['typTeach','教室里那个只写半行的老师']]});
  book(G,'2007-12-07 22:05','老师，晚点进去还有位置不？食堂九点收最后一回盘子。');
  book('','2007-12-08 06:54','留靠走廊这把椅子。门关着也能推，底下有条缝，看见亮就进。');
  book(K,'2007-12-08 14:21','长条下面那根钢丝千万别卸。我这儿还卡着半根 0.5 的笔芯，横着使劲也没出来。',[['arcKey','柜台那把拆散的键盘']]);
  book(Y,'2007-12-09 09:12','打到一半车子停在江边，以为关机了。走过去一看，等我按根长条。');
  book('','2007-12-09 09:30','你在店里试的那个，车太窄，长条搁不下。我已经换了个长车厢。');
  book('白线手套','2007-12-12 00:08','昨天我头一回两只手一起用。下课抓车扶手，左手还想去找那个凸出来的小横杠。');
  book(N,'2017-07-04 12:26','第一张和第二张存下来，怎么连名字都一样？老师您看我这台。',[['typCopy','看起来同名的两张小图']]);

  const column=topic('typPaper','press','一件皮袄怎么挤上了一张船票','向晚','2015-11-18 09:18',
    '送改冬衣，铺子里挨窗放着一台电脑。老板叫我打「票」，我照着他念的，敲完前两个字母歇了歇。帮忙的人伸手替我按了一下，蓝车晃晃悠悠，把橱窗里那件皮袄拉了出来。',
    {board:'街口来信',tags:'空格小车 拼音 皮袄 船票 拼音打字 旧软件 裁缝铺 练打字 电脑课',
      links:[['typThread','窗边那台电脑是谁的'],['typAsk','机房里还在问那朵小红花']]});
  column(Y,'2015-11-18 10:04','稿费下来赔我袖口。那天你光顾着追车，卷尺绊住袖子，拆到半截我又缝回去了。');
  column('','2015-11-18 10:16','我这几天特意把两只手伸平了比，长的那只留给拎包。');
  column(G,'2015-11-18 15:02','哈哈，最后那一下我按的。您打「皮」字的时候低头看了看衣服，我会错意了。');
  column('旧铅字','2015-11-18 16:51','铅字盘里空白也要占位。我们叫空铅。你俩腾个地方，下回拿几块给你们压纸。');
  column(T,'2015-11-19 07:29','压在纸边就行。别往键盘上摆了，后半页又全是车轮印。');
  column('','2017-07-04 19:51','纸边那两小块我刚拿来分两张底片，分开一照，同一行里果真多出了一点地方。',[['typCopy','第二张条的空处']]);

  const copy=topic('typCopy','pic','机房备份里两张 XIAN，第二辆开到了哪儿',N,'2017-07-04 12:22',
    '搬旧电脑上的文件，看到两张练习画面。小图底下都叫 XIAN，站在讲台这边看，一张有个蓝圈，另一张是两根栏杆。原图我分开摆了，字没改过。',
    {board:'电脑互助',tags:'XIAN XI AN 西岸 线 拼音 空格 空白 机房备份 打字软件 练习图 空格小车 旧软件',
      detail:'四字母的小框是旧软件给小图配的名，保存时跳过空格。打开整张，车头前有一张四格单，另一辆车前有一张五格单。两张各自有一份，哪张也没覆盖。',
      links:[['typBook','老师写的装车次序'],['typPaper','另一对是票和皮袄']]});
  copy('重楼','2017-07-04 12:33','你搬走的是机房硬盘里的练习图？昨晚搬签名的是我，咱俩别把手上的东西搅一块儿。');
  copy('','2017-07-04 12:37','对，机房的。盘上贴着「别在上面放茶杯」。');
  copy(T,'2017-07-04 12:56','小图都只印字母，给它留了四个格子，再多一格，我的轮子画不下了。');
  copy(G,'2017-07-04 13:05','我坐右边那天就认准第二张。过了 I，按一下，别敲在 X 后面。');
  copy(Y,'2017-07-04 15:15','你敲早过一回。那天我多拆了一排线，低头一看，桌上那卷还没送走。');
  copy('空格帽','2021-10-10 20:14','键帽给小孩装车牌，用长的那个正好把两张图隔开。他让我等他把后排的位子也摆上。',[['typRide','长车上坐了谁']]);
  copy(T,'2021-10-12 18:31','拼音小车挪回资料室了。四个字母都在，留给你们的那格也在。',[['typDrive','来打这两份单子']]);

  const drive=topic('typDrive','room','空格小车 · 夜校打字练习',T,'2021-10-12 18:12',
    '雨棚网吧交钥匙那天，空格帽家的小孩给我看了一排玩具车。最长那辆正好坐俩人。我照着它把当年那盘改了改，右座也有自己的计数器了。点车窗，试试能不能开走。',
    {board:'机房游艺',tags:'打字 打字机 打字游戏 打字小游戏 打字软件 旧打字软件 打字练习 练打字 练习打字 电脑打字 英语打字 拼音打字 拼音练习 打字速度 测手速 键盘小游戏 夜校机房 机房夜校 盲打 练盲打 练指法 英文打字 键盘练习 空格小车 空格键 回车键 拼音小车 送货小车 空格快车 旧软件 打子游戏 打字游系 大字游戏 打字軟件 打字软体 打字练习软件 打字练西 空格小車 空格小彻',
      detail:'照着票上的字母敲，空格在票上画成一小段横槽。输错了，车就在原地等。想把上一格取下来，按退格。回车送单。\n点屏幕上的键也行，大小写都收。四张课上的单子交完，柜台还有一张折起来的便条。',
      links:[['typAsk','为什么旧单子上只有零个字'],['typCopy','两份同名小图'],['arcKey-5','回去找那辆长车']]});
  drive(Y,'2021-10-12 18:26','咦，小车背后那个鼓起来的蓝包袱，你从哪儿看出来是这个颜色？');
  drive('','2021-10-12 18:29','你每次来上课都给我补个袖口，一年补了四次，包袱我认得。');
  drive('图书角','2021-10-12 18:42','第五张原来夹在课本头一页。外头印着「勿折」，里头的人叠了个四四方方。');
  drive('','2021-10-12 19:18','按键间隔只在练习的时候记，换单就歇。机房那位捧着面，等他吃完，车还在原地。');
  drive('方孔勺','2021-10-12 19:25','他另外要了个盘子，说是给右边的人放筷子的。');
  drive(G,'2021-10-12 22:07','我翻到第四张才想起来，爬楼那会儿我光伸了个头，棉袄还留在楼下。');
  drive(N,'2021-10-13 12:19','空格这一栏终于有数了。我要把两张练习单排一块儿，给看见绿夹子的那几位解释解释。');
  drive(K,'2021-10-13 14:28','我们家的车排好队了。你们压好牌子递过来，我把最长的那辆留在前头。',[['typRide','去雨棚底下找车']]);

  const ride=topic('typRide','forum','最长那辆玩具车，后排得留个位',K,'2021-10-10 20:06',
    '雨棚的东西搬完，家里先添了个车站。小孩把键帽装到玩具车上，短的叫 A，旁边那辆叫 B。空格长得横跨两扇门，他问我当年谁开它来上课。',
    {board:'街坊闲话',tags:'空格帽 玩具车 空格小车 旧键盘 长键帽 机房 打字课 打字练习 车牌',
      links:[['arcKey-5','交钥匙以后我拿走的那小盒'],['typSlip','当年车上的两位']]});
  ride(Y,'2021-10-10 20:24','我负责认路。车到码头有人站起来按铃，按早一站就得倒回去。');
  ride(G,'2021-10-10 20:37','别影射我。我还负责给你腾位置，不然那扇门都挤不进去。');
  ride('','2021-10-10 20:50','他说你俩都在前头，那后排留给谁？');
  ride(G,'2021-10-10 21:31','后排有件皮袄，别碰，碰了就会变成一张票。');
  ride('半行字','2021-10-11 07:55','前面两位能不能来一下机房？那张折起来的纸我找到了，想抄进去，下课以后再发。');
  ride(Y,'2021-10-11 13:08','行啊，就照夹子里写的。再给黑板底下添一把椅子，常年站着看我们的那位也该坐坐了。');
  ride('','2021-10-13 14:32','小孩刚拿橡皮捏了第三个人，手里还攥一小截粉笔。让我问你一声，后排够不够老师坐？',[['typDrive','老师给车队添了个厢']]);

  Q.people[T]={id:'typTeach',ico:'pc',sig:'纸够用，留半行。',online:'上课前给键盘掸灰的时候',hobby:'给夜班工友写练习程序，收集短得夹不住的粉笔',
    friends:[Y,G,K,'图书角'],avatars:['2007 半行白粉笔','2012 装纸带的绿夹子','2021 后座上的小老师']};
  const teach=topic('typTeach','home','黑板总空着右半边',T,'2007-11-23 17:22',
    '夜校新班，第一排跟我说老师您写满点。前一堂是速写，右边那个罐子太像真的了，我没舍得擦。今晚写拼音，写半行就得换。',
    {skin:'pixel',tags:'机房老师 拼音 夜校 打字软件 粉笔 黑板 速写课'});
  teach('图书角','2007-11-23 19:12','那是我上次画的杯子。把手给你胳膊蹭掉一块，成罐子了。');
  teach('','2007-12-07 18:19','今天给杯子补了两个轮儿，顺势画辆小车。讲台那台已经能开，靠墙的还在等我。',[['typBook','今晚的四张装车单']]);
  teach(G,'2012-09-04 22:31','您那年留的半截粉笔还在罐里吗？我记得有一截让人拿去磨手指头了。');
  teach('','2012-09-05 06:48','我给收进绿夹子了。拿它垫一垫，纸带就卷不到一起。');
  teach('','2015-11-24 20:36','手写的题目换成投在墙上的了。有人冲着墙问，老师，杯子找不着把儿怎么喝水。');
  teach('','2017-07-04 18:51','搬机子，投影撤下来。墙边小架子上真有只没把的搪瓷杯，我拿回家了。');
  teach('','2021-10-13 14:50','上车。后排那张椅子给我垫高一截，我想看看你们平时过了江都往哪儿走。',[['typRide-7','粉笔也带上车了']]);

  Q.people[Y]={id:'typThread',ico:'folder',sig:'别剪齐，留一指头。',online:'试衣镜背过身去以后',hobby:'替老顾客留一截原样的线，把衣袋翻出来补牢',
    friends:[G,T,'线疙瘩',K],avatars:['2007 蓝线绕小卡','2015 一长一短两只袖','2021 车上那件皮袄']};
  const thread=topic('typThread','home','改短的袖口给你包回家',Y,'2007-11-26 20:19',
    '店里备了几百张小卡片，给每位客人留一点线。下回你来，颜色就照这个找。今天上课想学打人名，老师一听我有几百位客人，先把我按在键盘前头坐下了。',
    {skin:'sea',tags:'裁缝铺 改衣服 袖口 蓝线 线卡 电脑打字 夜校'});
  thread(G,'2007-11-26 22:24','换个结实的袋子。上礼拜我把饭票和线头装一块，剪开饭票，袖口跟着松开了。');
  thread('','2007-12-11 23:12','今天只记住四个字母。明早给客人打一张线卡，省得他每回来把一截线头别在帽檐上。');
  thread('','2012-09-04 20:02','夜校那张纸又翻出来了。打完四张我连一件衣服都舍不得从车上往下卸。',[['typAsk','后头问我怎么挣花的那位']]);
  thread('','2015-11-17 17:32','刚来个人伸着两条胳膊量袖子，一眼瞅见窗边的电脑，一只手死活够不着我这边了。');
  thread('向晚','2015-11-17 20:05','我想按的是回车。你那张纸贴在显示器边上，写着「按下就能回去」。');
  thread('','2017-07-05 18:18','这两天总有人问我西岸开没开店。给各位省一趟脚程，只有电脑里的小车过去。',[['typCopy','一空格就过江了']]);
  thread('','2021-10-11 13:54','给空格帽家的小车量了座宽。以前拿来练直线的碎布头正好蒙个椅套，缝歪了也不显。');

  Q.people[G]={id:'typTongs',ico:'cabbage',sig:'最后收的那一盘先撂着。',online:'食堂关了汤桶盖再来',hobby:'把两把夹子分左右手，下课剩的粉笔用来画菜单',
    friends:[Y,T,'方孔勺','三号机'],avatars:['2007 铁夹子和油点','2017 窗口的两只托盘','2021 折在饭票里的字']};
  const canteen=topic('typTongs','home','今天收着一张折成小船的饭票',G,'2007-11-29 22:17',
    '排到最后那个人冲我直摆手，说饭票在桌上。我认得他，前两天来过。桌上两盘菜，一条船。他往船底一掀，一顿饭的钱有了。',
    {skin:'lemon',tags:'食堂 饭票 铁夹 夜校 折纸 纸船 晚班'});
  canteen('纸飞机','2007-11-29 22:48','船给我留着行不？我这儿老折不平，一下水就歪。');
  canteen('','2007-11-30 13:26','给会计拆了。票角上油花一圈，会计说这船准是在汤里下过水。');
  canteen('','2012-09-04 22:25','今晚有人翻出一张零字单。我这五年打熟了不少菜名，最顺手的还是中间一下。',[['typSlip','糊着油花的单子']]);
  canteen('','2015-11-18 15:24','上报啦。明天菜单先空一行，我给大家画张票，隔两个格子再画件袄。');
  canteen('','2017-07-04 22:08','现在食堂的两把夹子也上了照片墙。白天一把管馒头一把管花卷。晚上我拿它俩压练习单。');
  canteen(Y,'2017-07-05 17:16','这两把早换过了吧？原来那把尾巴上还有我给你缠的线。');
  canteen('','2021-10-12 22:21','收在家里呢，连着那张写「等我」的纸。以前我收完盘子上去，总能看见门口留一条光。',[['typDrive','把折起来的便条展开']]);

  Q.doorbell.typTeach=[
    '你来得正好，门口那块黑板归我管。粉笔用得只剩一小截，画个把手还有余。',
    '打字课画什么把手？',
    '前一堂留下一个杯子。把手擦没了，我顺手添了两个轮子，第二天有人问我课上能不能开。',
    'typBook','看小车第一回进教室'
  ];
  Q.doorbell.typThread=[
    '你落在椅子上的那截线，我替你卡到纸板上了。趁天亮再来看看颜色，夜里这几样蓝太像。',
    '线卡上的字也要对颜色吗？',
    '对位置。错开一格，小车早把我送到对岸去了。你瞧，四个字母还是那四个。',
    'typCopy','把机房的两张小图打开'
  ];
  Q.doorbell.typTongs=[
    '进来吃碗面。夹子还没收，给你现夹的。下课铃一响就只剩汤了。',
    '这么晚谁给你留饭？',
    '我自己留个馒头，门牙磕半天。上楼有人把袖口摆到灯底下，跟我说，来得及，再跑一趟车。',
    'typAsk-5','到旧楼认认那只袖子'
  ];
  for(const id of ['typSlip','typCopy'])Q.covers[id]=()=>Q.coverCanvas('data-typ="'+id+'"',324,138);

  const ink='#2b2546',paperTint='#fff2c4',ice='#a9f6ed',red='#c34b41',gold='#e9a144';
  function rim(g,x,y,w,h,fill,line=ink){
    g.box(x,y,w,h,line);g.box(x+1,y+1,w-2,h-2,fill);
  }
  function letter(g,x,y,txt,color=ink,size=12,align='left'){
    g.ctx.fillStyle=color;g.ctx.textAlign=align;
    g.ctx.font='bold '+size+'px "Microsoft YaHei",monospace';g.ctx.fillText(txt,x,y);
    g.ctx.textAlign='left';
  }
  function threadCard(g,x,y){
    const {box,line}=g;
    rim(g,x+3,y,17,22,'#b77651');rim(g,x,y,23,5,'#db9857');
    rim(g,x,y+17,23,5,'#db9857');rim(g,x+1,y+4,21,14,'#2c7eb0');
    for(let i=0;i<6;i++)line(x+2,y+6+i*2,x+20,y+5+i*2,i%2?'#9ee7dc':'#53bcdb');
    box(x+6,y+5,3,11,'#c0fffc70');box(x+16,y+5,4,12,'#26357255');box(x+4,y+1,15,1,paperTint);
    line(x+15,y+12,x+24,y+17,'#4b7ac8',2);
  }
  function coat(g,x,y){
    const {poly,box}=g;
    poly(ink,[x,y+14,x+4,y+4,x+10,y+1,x+16,y+1,x+22,y+4,x+26,y+14,x+21,y+18,x+19,y+16,x+20,y+24,x+6,y+24,x+7,y+16,x+5,y+18]);
    poly('#c66942',[x+1,y+14,x+5,y+5,x+10,y+2,x+16,y+2,x+21,y+5,x+25,y+14,x+21,y+16,x+18,y+13,x+19,y+23,x+7,y+23,x+8,y+13,x+5,y+16]);
    box(x+7,y+20,12,3,'#ffdd94');box(x+12,y+6,2,17,ink);
    poly(paperTint,[x+6,y+4,x+10,y+1,x+13,y+5,x+16,y+1,x+20,y+4,x+15,y+9,x+13,y+7,x+11,y+9]);
    for(const v of [9,13,17])box(x+14,y+v,2,2,paperTint);
    box(x+2,y+13,3,2,'#ffe6ba');box(x+21,y+13,3,2,'#ffe6ba');
  }
  function ticket(g,x,y){
    const {box}=g;
    rim(g,x,y,27,17,'#ee9060');
    for(let i=0;i<5;i++)box(x+18,y+2+3*i,1,2,'#914446');
    box(x+3,y+3,12,3,paperTint);box(x+4,y+8,7,2,'#9f4747');box(x+4,y+12,11,1,ink);
    box(x+21,y+4,3,9,paperTint);box(x+1,y+1,25,1,'#ffdf99');
  }
  function head(g,x,y,n=0){
    const {box,dot,pt}=g;
    dot(x+6,y+6,6,6,ink);box(x+2,y+4,10,8,ink);box(x+3,y+4,8,7,'#f2aa7a');
    box(x+5,y+6,1,2,ink);box(x+9,y+6,1,2,ink);box(x+6,y+9,3,1,'#a54749');
    box(x+2,y+12,9,4,ink);box(x+3,y+12,7,3,[gold,'#53bbb5','#ac8edc'][n]);
    if(n===0){box(x+1,y+1,9,3,ink);box(x+3,y+2,8,1,'#8a543d');box(x+1,y+6,3,3,'#c74945');}
    if(n===1){box(x,y+1,12,4,ink);box(x+1,y,10,4,paperTint);box(x+1,y+3,10,1,'#64a69c');}
    if(n===2){box(x+2,y,8,2,'#ada4ad');box(x+3,y+5,9,3,ink);pt(x+5,y+6,ice);pt(x+9,y+6,ice);}
  }
  function tongs(g,x,y,wide=1){
    const {dot,line,box}=g;
    dot(x,y,3,3,ink);dot(x,y,2,2,'#c9e4ea');dot(x,y,1,1,'#667c9c');
    for(const sign of [-1,1]){
      const end=x+sign*wide;
      line(x-1,y+2,end-1,y+19,ink,3);line(x,y+2,end,y+18,'#dee5d8');
      rim(g,end-2,y+16,5,6,'#9cadbe');box(end-1,y+17,1,3,paperTint);
    }
  }
  Q.portrait('半行白粉笔',g=>{
    rim(g,2,5,28,21,'#265757');g.box(4,23,24,2,'#af6d45');
    for(let j=5;j<18;j+=4)g.box(j,9,3,5,paperTint);
    g.box(6,17,9,1,'#83d4b2');rim(g,15,20,11,4,paperTint);
  });
  Q.portrait('装纸带的绿夹子',g=>{
    rim(g,5,6,20,23,'#287d63');rim(g,8,4,19,22,'#84c589');
    rim(g,11,3,14,23,paperTint);for(let y=7;y<24;y+=4)g.box(13,y,8,2,'#947273');
    rim(g,14,2,8,5,'#ae8c77');g.dot(20,18,3,3,red);g.pt(20,18,paperTint);
  });
  Q.portrait('后座上的小老师',g=>{
    rim(g,5,12,21,14,'#58b5d3');head(g,10,4,2);rim(g,3,19,26,7,'#3975a4');
    for(const x of [8,24]){g.dot(x,26,4,4,ink);g.dot(x,26,2,2,paperTint);}
    g.line(20,18,26,12,ink,3);g.line(21,18,27,12,paperTint);
  });
  Q.portrait('蓝线绕小卡',g=>threadCard(g,4,5));
  Q.portrait('一长一短两只袖',g=>{
    for(let k=0;k<2;k++){
      const x=4+k*13,y=17+6*k;
      rim(g,x,4,11,y,'#7e629b');g.box(x+2,6,2,y-6,'#b692c6');
      rim(g,x-1,y+1,13,5,'#eca676');g.box(x+7,y+3,2,1,paperTint);
    }
  });
  Q.portrait('车上那件皮袄',g=>coat(g,3,4));
  Q.portrait('铁夹子和油点',g=>{tongs(g,15,5,6);g.dot(24,9,3,2,gold);g.dot(8,15,2,2,'#be7139');g.pt(23,8,paperTint);});
  Q.portrait('窗口的两只托盘',g=>{
    rim(g,3,3,26,26,'#5a668e');rim(g,6,5,20,10,'#ffbf79');g.box(14,5,2,11,ink);
    for(const [x,y] of [[5,16],[12,22]]){rim(g,x,y,15,5,'#afccce');g.box(x+3,y-2,8,3,paperTint);}
  });
  Q.portrait('折在饭票里的字',g=>{
    ticket(g,2,11);g.poly(ink,[5,4,17,6,25,15,5,12]);g.poly(paperTint,[6,5,16,7,22,14,6,11]);
    g.line(8,8,14,9,'#876482');
  });

  const lessons=[
    ['XIAN','一卷线','卷线卡刚在左边坐下，袖口的蓝线还挂在桌角。第一张是给店里的。'],
    ['XI AN','去西岸','线圈放上车了。大铁夹端着两把空椅子来，挪开一把，右手往长条上一搁。'],
    ['PIAO','领船票','隔开一格，线就开到了西岸。右边那只手只动了一下，字母栏还写着零。'],
    ['PI AO','取皮袄','票拿到了。风从江上过来，卷线卡想起楼下搭在车把上的那件衣服。'],
    ['DENG WO','等我','两次空格都是大铁夹按的。左边十六个字母，右边一个也没打。练习纸收走后，他把椅子拉到左边，写了这张。']
  ];
  const finishes=[
    '线轴绑在票角上。小车一走，蓝线顺着柜台放出去，一圈一圈，正好量出今天跑了多远。',
    '西岸的票口还亮着。小老师把头探出来，嚷着他第一次坐在车里看自己画的江。',
    '皮袄兜里那一卷线找到了。车刚停好，卷线卡已把后座老师的扣子缝上。',
    '西岸风大。大铁夹把皮袄披在老师肩上，从兜里抖出两朵小红花。'
  ];
  const tag=(n)=>((n&1)?'XI AN':'XIAN')+' / '+((n&2)?'PI AO':'PIAO');
  const route=(n)=>((n&1)?'西岸':'线')+' · '+((n&2)?'皮袄':'票');
  function sky(g,row,w=324){
    const {grad,box,line,dot,star,pt,glow}=g;
    grad(0,80,['#384179','#384782','#433478','#302c61','#252553'][row],'#ad6b98','#fea671');
    for(let n=0;n<44;n++){
      const x=n*77%w,y=(13*n+n*n)%35;
      if(n%9===1)star(x,y,paperTint);else pt(x,y,'#c5adcf');
    }
    dot(245,17,8,8,'#ffefb4');dot(242,15,7,7,'#5b4e8e');
    glow(245,17,15,'#ffe28d27');
    for(let x=0,i=0;x<w;x+=19,i++){
      const y=21+(i*11)%23;
      box(x,y,18,81-y,'#45416e');box(x,y,18,2,'#736398');box(x+3,y-4,8,4,'#48416a');
      for(let yy=y+5;yy<67;yy+=7)for(let k=3;k<16;k+=6)box(x+k,yy,4,4,(yy+k)%4===2?'#ffa97b':'#716393');
    }
    line(20,15,20,71,ink,3);box(14,20,16,2,ink);
    g.wire(0,20,22,15,3,ink);g.wire(22,16,147,25,12,ink);g.wire(147,25,334,10,12,ink);
    g.wire(22,20,147,30,13,ink);
    box(146,23,3,51,ink);box(142,30,10,2,ink);
  }
  function shopfront(g,x,y,name,kind){
    const {box,line,pt,dot,poly,glow}=g;
    const bg=['#95709c','#456f96','#bb775c','#936783','#557795'][kind];
    rim(g,x,y,73,84-y,bg);rim(g,x+6,y+3,61,18,ink);
    letter(g,x+37,y+17,name,'#fff3b6',12,'center');
    const top=y+26;
    for(let n=0;n<5;n++){
      const X=x+4+n*13;
      rim(g,X,top,13,79-top,'#ffce86');box(X+1,top+2,11,3,'#fff2bd');
      box(X+1,top+12,11,2,'#c77d59');box(X+2,top+5,1,6,'#fff5cf');
      if(n%2)box(X+4,top+13,6,9,'#865079');else box(X+2,top+14,9,5,'#ae695d');
    }
    const colors=kind%2?['#7ed2aa','#408890']:['#f4ce8f','#da7055'];
    for(let n=0;n<10;n++){
      const X=x-4+8*n;box(X,y+21,8,7,colors[n%2]);
      dot(X+4,y+27,4,2,colors[n%2]);box(X,y+21,8,1,'#ffe0aa');
    }
    line(x-2,82,x+73,82,ink,2);glow(x+27,58,24,'#ffd48533');
    if(kind===3)coat(g,x+24,top+3);
    else if(kind===0)threadCard(g,x+24,top+5);
    else if(kind===2)ticket(g,x+21,top+6);
    else if(kind===4){
      rim(g,x+9,top+6,27,17,'#306359');
      box(x+12,top+10,11,2,paperTint);box(x+12,top+14,6,2,paperTint);pt(x+30,top+18,ice);
    }
  }
  function water(g){
    const {box,line,poly,pt}=g;
    box(0,54,324,29,'#595588');box(0,55,324,2,'#ed9d92');
    for(let i=0;i<70;i++)box((i*37)%324,58+i*17%23,2+i%13,1,['#afa0cf','#5e87bb','#fcae8b'][i%3]);
    poly(ink,[67,55,126,55,117,65,75,65]);poly('#dd7253',[69,56,124,56,116,63,76,63]);
    rim(g,76,42,40,14,'#ffdeae');rim(g,84,36,12,7,'#ed855c');
    for(let j=0;j<5;j++)box(80+7*j,46,4,5,j%2?ink:'#58b3c9');
    box(73,64,51,1,ice);line(73,67,91,67,'#efa06d');pt(124,62,ice);
    box(0,68,324,2,ink);box(0,74,324,1,ink);
    for(let x=10;x<324;x+=27)box(x,67,2,16,ink);
  }
  function car(g,x,y,step,load,full=false){
    const {box,dot,line,poly}=g;
    dot(x+42,y+47,43,4,'#171a4390');
    rim(g,x+2,y+26,78,16,'#3888b2');
    poly(ink,[x+41,y+9,x+65,y+9,x+72,y+23,x+80,y+23,x+84,y+30,x+84,y+40,x+41,y+40]);
    poly('#57b9cd',[x+43,y+11,x+64,y+11,x+71,y+25,x+79,y+25,x+82,y+31,x+82,y+38,x+43,y+38]);
    rim(g,x+42,y+7,24,5,'#a2ece6');rim(g,x+45,y+12,20,16,'#38305d');
    head(g,x+48,y+12,0);head(g,x+29,y+13,1);
    if(full){head(g,x+14,y+13,2);box(x+6,y+18,6,1,paperTint);}
    else if(load===0)threadCard(g,x+3,y+5);
    else if(load===1){rim(g,x+3,y+7,25,21,'#f58d6c');letter(g,x+15,y+22,'岸',paperTint,13,'center');}
    else if(load===2)ticket(g,x+2,y+10);
    else if(load===3)coat(g,x+1,y+2);
    else{
      rim(g,x+2,y+11,26,16,paperTint);line(x+3,y+12,x+15,y+20,'#bc654c');line(x+15,y+20,x+26,y+12,'#bc654c');
      box(x+13,y+18,5,4,red);
    }
    rim(g,x,y+26,45,13,'#237da8');box(x+2,y+28,41,2,ice);box(x+4,y+33,36,2,'#165584');
    box(x+49,y+30,6,2,ink);box(x+77,y+29,4,4,'#fff8a1');box(x+73,y+38,13,3,ink);
    box(x+3,y+34,3,4,red);box(x+2,y+42,77,2,ink);
    for(const offset of [17,65]){
      const cx=x+offset,cy=y+42;
      dot(cx,cy,8,8,ink);dot(cx,cy,5,5,'#e5bd97');dot(cx,cy,3,3,'#817494');
      const [dx,dy]=[[0,3],[2,2],[3,0],[2,-2]][step%4];line(cx-dx,cy-dy,cx+dx,cy+dy,ink);
      box(cx-1,cy-1,2,2,paperTint);
    }
  }
  function roadside(c,row,n,gift=null){
    const g=art(c,324,112),{box,line,dot,glow}=g;
    const mode=gift===null?row:(gift&1)?1:(gift&2)?3:2;
    sky(g,mode);
    if(mode===1||mode===2)water(g);
    else{
      for(let i=0;i<6;i++){
        const x=54+i*31,y=53+i%3*5;
        rim(g,x,y,29,30,'#775683');box(x,y-1,29,2,ink);
        for(let k=3;k<25;k+=8)box(x+k,y+5,5,8,(i+k)%2?'#ffb976':'#bd8496');
      }
    }
    shopfront(g,245,18,['蓝线铺','西岸','售票口','改衣铺','夜校'][mode],mode);
    for(const x of [38,221]){
      box(x,31,3,52,ink);box(x-9,29,12,3,ink);
      box(x-10,31,9,3,'#fff6bd');glow(x-6,35,20,'#ffc96e9c');
      box(x-1,78,5,6,ink);
    }
    box(0,83,324,29,'#48416c');box(0,83,324,3,'#dd9284');
    for(let x=0;x<324;x+=18)box(x,83,11,3,'#ffcd8b');
    box(0,107,324,5,ink);line(0,88,323,88,'#302952');
    for(let x=0;x<324;x+=24)box(x,101,12,2,'#b6a5aa');
    if(gift===null){
      const x=9+Math.floor(215*n/lessons[row][0].length);
      if(n){box(x-9,81,8,2,ice);box(x-13,87,9,1,paperTint);}
      car(g,x,50,n,row);
      const text=lessons[row][1];rim(g,5,4,79,21,'#2c335e');
      letter(g,44,19,(row+1)+'　'+text,paperTint,12,'center');
      if(n===lessons[row][0].length){
        box(277,38,5,5,ice);g.star(279,40,'#fffac4',6);
      }
    }else{
      car(g,119,50,1,0,true);
      rim(g,64,6,165,33,'#fbe8ae');rim(g,68,10,157,25,'#285474');
      letter(g,145,28,tag(gift),paperTint,15,'center');
      for(const x of [74,216])dot(x,22,2,2,'#8fd6e0');
      if(gift&1){rim(g,78,60,25,24,'#dc6a54');letter(g,90,77,'岸',paperTint,14,'center');}
      else threadCard(g,78,63);
      if(gift&2)coat(g,212,61);else ticket(g,212,66);
    }
  }
  function picture(c,kind,s){
    const g=art(c,324,138),{box,pt,dot,ctx,line,grad}=g;
    grad(0,138,'#3f3b65','#955358');
    for(let i=0;i<10;i++){box(0,i*15,324,1,'#d8886938');box((i*29)%270,i*15+4,38,1,'#efb48131');}
    if(kind==='typSlip'){
      rim(g,38,19,242,115,'#386552');rim(g,44,16,243,113,'#72a580');
      box(60,13,206,112,'#44263c74');box(55,9,206,111,'#fff1c8');
      for(let n=0;n<16;n++)for(const x of [58,254])box(x,13+n*7,4,3,'#8a6550');
      letter(g,158,27,'夜校　/　12.11　双人练习',ink,13,'center');
      box(72,34,173,1,'#877368');box(158,37,1,50,'#be9375');
      box(77,86,161,1,'#c3a17a');letter(g,157,104,'字母数　　　　　两个都到',red,12,'center');
      for(let j=0;j<2;j++){
        const x=111+j*90;letter(g,x,51,j?'右座':'左座','#705351',12,'center');
        letter(g,x,77,j?'0':'16','#423565',22,'center');
        line(x+20,68,x+20+j*3,j?91:81,red,1);
        line(x+20+j*2,78,x+16+j*2,75,red,1);line(x+20+j*2,77,x+24+j*2,73,red,1);
        for(const [dx,dy] of [[3,0],[-3,0],[0,3],[0,-3]])dot(x+20+dx,66+dy,3,3,'#d64e38');
        dot(x+20,66,2,2,'#ffde83');
      }
      dot(86,98,10,7,'#cba3415c');dot(77,91,4,4,'#cba3415c');
      for(const x of [44,274]){
        const flat=x===274&&!s.lifted;
        ctx.save();
        if(flat){ctx.translate(254,99);ctx.rotate(Math.PI/2);}
        else ctx.translate(x,12);
        ctx.scale(2.4,3);tongs(g,0,5,flat?1:7);ctx.restore();
      }
      for(let i=0;i<10;i++)pt(55+i*17,119,ink);
    }else{
      const mode=s.copy,show=mode===1;
      for(let j=0;j<2;j++){
        const X=7+j*158;
        rim(g,X,10,151,118,'#dac4ac');rim(g,X+5,16,141,78,'#50517e');
        box(X+7,73,137,18,'#292742');box(X+7,70,137,3,'#c6a68d');
        if(j)for(let k=0;k<6;k++){box(X+9+20*k,60,19,2,'#c3c0e5');box(X+9+20*k,60,2,11,ink);}
        car(g,X+27,35,j+1,j);
        const tag=show&&j?'XI AN':'XIAN';
        for(let k=0;k<tag.length;k++){
          const x=X+76-tag.length*10+20*k;
          rim(g,x,19,19,15,tag[k]===' '?'#ffbd68':paperTint);
          if(tag[k]===' '){
            box(x+4,25,2,5,ink);box(x+13,25,2,5,ink);box(x+4,29,11,2,ink);
          }else letter(g,x+9,31,tag[k],ink,12,'center');
        }
        letter(g,X+75,114,show?(j?'西岸　五格':'线　四格'):'XIAN',ink,15,'center');
      }
    }
  }

  const small=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max?v:0;
  const keys=['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];
  const keyName=key=>({Space:'空格',Enter:'回车送单',Backspace:'退格'})[key]||key;
  const codeOf=char=>char===' '?'Space':char||'Enter';
  const next=s=>codeOf(lessons[s.row]?.[0][s.pos]);
  function read(){
    const t=S.guest?{}:S.tasks.typ||{};
    const row=small(t.row,5),pos=small(t.pos,lessons[row]?.[0].length||0);
    return {row,pos,copy:small(t.copy,1),lifted:t.lifted===true,compact:t.compact===true,mode:small(t.mode,3),gift:small(t.gift,3),
      printed:t.printed===true,ms:small(t.ms,1e10),gaps:small(t.gaps,1e6)};
  }
  // 课内四单和课后便条分开记。显示的按键由练习原稿截取，只存位置。
  function tally(s){
    let text='';
    for(let i=0;i<4;i++){
      if(i<s.row)text+=lessons[i][0];
      else if(i===s.row)text+=lessons[i][0].slice(0,s.pos);
    }
    const letters=text.replaceAll(' ','').length;
    return `课内　左座 ${letters} 字母　右座 ${text.length-letters} 空格`;
  }
  const speed=s=>s.gaps&&s.ms?Math.round(60000*s.gaps/s.ms)+' 键/分':'— 键/分';
  function strips(s){
    const code=lessons[s.row][0];
    return [...code].map((t,i)=>`<span class="typ-cell ${i<s.pos?'typ-past':i===s.pos?'typ-now':''}">${t===' '?'␣':t}</span>`).join('');
  }
  function keyboard(s){
    const letters=lessons[s.row][0];
    const row=chars=>`<div class="typ-letters">${[...chars].map(ch=>b('typKey',ch,ch,'typ-key','aria-label="字母 '+ch+'"')).join('')}</div>`;
    const line=s.compact?row(new Set(letters.replaceAll(' ',''))):keys.map(row).join('');
    return `<div class="typ-alpha${s.compact?' typ-short':''}">${line}</div><div class="typ-commands">
      ${b('typKey','退格','Backspace','typ-key')}${b('typKey','空格','Space','typ-key')}${b('typKey','回车送单','Enter','typ-key')}</div>`;
  }
  function prompt(s,note){
    const key=next(s);
    const info=key==='Enter'?'货单齐了，按回车送单。':'下一键　'+keyName(key)+(key==='Space'?'，留出一格。':'');
    return (note||'')+info;
  }
  function terminal(s){
    if(S.guest)return `<figure class="typ-print"><canvas data-typ="guest" width="324" height="112" role="img" aria-label="蓝色小货车在夜校练习送一卷蓝线。"></canvas><figcaption>游客课件样张 · 送货单上的 XIAN 是一卷线。练习留在自己的电脑里。</figcaption></figure>`;
    if(s.row===5)return receipt(s);
    return `<section class="typ-desk" aria-label="夜校打字练习">
      <div class="typ-bar"><b>空格小车</b><span class="typ-round"></span><span class="typ-rate"></span></div>
      <div class="typ-tale"></div>
      <button type="button" class="typ-screen" data-act="typFocus">
        <canvas width="324" height="112" data-typ="road" aria-hidden="true"></canvas>
        <span class="typ-ticket" aria-hidden="true"></span>
      </button>
      <div class="typ-instruct"><b class="typ-prompt" role="status" aria-live="polite"></b><span>点车窗后可用键盘</span></div>
      <div class="typ-keys" role="group" aria-label="屏幕键盘">${keyboard(s)}</div>
      <div class="typ-base"><span class="typ-counters"></span>
        ${b('typLayout',s.compact?'全键盘':'只留本单用键','','typ-mini','aria-pressed="'+s.compact+'"')}
      </div>
      <details class="typ-guide"><summary>送单和计数说明</summary>橙色的是下一格。敲字母不分大小写，␣ 用空格键。敲错就重试，退格取回最后一格，回车确认。按 Tab 可以离开车窗。<br>键速按敲对各键的间隔估算，换单、切页和离开练习区暂停计时。退格和回车不计，慢慢打也能开到最后。</details>
    </section>`;
  }
  function receipt(s){
    const hereNow=s.printed&&s.mode===s.gift;
    return `<section class="typ-desk typ-final" aria-label="夜校练习单和压牌机">
      <div class="typ-bar"><b>右座来条 · 等我</b><span>${speed(s)}</span></div>
      <div class="typ-tale">大铁夹把「等我」塞进卷线卡书里。夜里收完盘子，他一抬头，教室门底透出一条光。后来换他留灯，门缝里支着的还是那本书。</div>
      <div class="typ-totals"><b>${tally(s)}</b><span>课后换座 · 大铁夹打了 6 个字母、1 个空格。</span></div>
      <div class="typ-letter">老师盖的两朵花，底下那行小字是「两个都到」。</div>
      <canvas width="324" height="112" data-typ="preview" role="img" aria-label="试装新车牌，${route(s.mode)}。后排多坐了一位老师。"></canvas>
      <div class="typ-punch">
        <b>给玩具车压一块牌子</b><span>点一张票，加上或取掉空格。</span>
        <div class="typ-options">${[0,1].map((k)=>{
          const flag=!!(s.mode&(1<<k));
          const name=(k?(flag?'PI AO　皮袄':'PIAO　票'):(flag?'XI AN　西岸':'XIAN　线'));
          return b('typSplit',name,k,'typ-switch','aria-pressed="'+flag+'"');
        }).join('')}</div>
        <p role="status">${finishes[s.mode]}</p>
        <div class="typ-options">${b('typSave',hereNow?'已挂上这块车牌':s.printed?'换上这块牌子':'压印并挂上车牌','','typ-switch typ-send',hereNow?'disabled':'')}
          ${b('typReplay','再跑五张单','','typ-switch')}</div>
        ${s.printed?`<div class="typ-links">${a('arcKey-5','到空格帽家看真车牌')}${a('finTurn','给机房捎一辆')}${a('typAsk','回去答复零字那一帖')}</div>`:''}
      </div>
    </section>`;
  }
  const messages={
    'arcKey-5':'空格帽　「牌子我装好了。小孩拿手在车顶量了量，说老师的粉笔要横着放，不然过不了柜子底下。」',
    finTurn:'三号机　「我把它停在音箱边上，那根筷子往后一插，正好当根车闸。」',
    typAsk:'三号机　「两格空白找到了。给右座另画个方框，这回花梗也没挤到下一排。」',
    typRide:'大铁夹　「老师上车了。夹子借给他夹粉笔头，他说这下能把黑板的右半边也够着了。」'
  };
  function block(r){
    const id=r.id;
    if(id==='typDrive')return terminal(read());
    if(id==='typSlip'||id==='typCopy'){
      const s=read();
      const title=id==='typSlip'?'07 年练习单。左座 16 字母，右座 0 字母，各得一朵小红花。'+
        (s.lifted?'花梗盖到了下一行，旁边写着「两个都到」。':'右边的饭夹压住了评语。'):
        s.copy?'左边是 XIAN，右边是 XI AN，两种走法差在一格空白。':'两个小图都印着 XIAN。一辆载着线轴，一辆到了西岸。';
      return `<figure class="typ-print"><canvas data-typ="${id}" width="324" height="138" role="img" aria-label="${title}"></canvas>
        <figcaption>${title}</figcaption><div class="typ-links">
        ${id==='typCopy'&&!S.guest?b('typCompare',s.copy?'看小图名':'摊开完整货单','','typ-switch','aria-pressed="'+!!s.copy+'"'):''}
        ${id==='typSlip'&&!S.guest?b('typLift',s.lifted?'把饭夹放回去':'挪开右边的饭夹','','typ-switch','aria-pressed="'+s.lifted+'"'):''}
        ${a('typDrive','把空格小车开出来')}</div></figure>`;
    }
    if(Object.hasOwn(messages,id)&&!S.guest){
      const s=read();
      if(!s.printed)return '';
      return `<aside class="typ-print"><b>本机留念 · 空格小车　${route(s.gift)}</b>
        <canvas data-typ="gift" width="324" height="112" role="img" aria-label="带着 ${tag(s.gift)} 车牌的小货车，老师坐在后排。"></canvas>
        <div>${messages[id]}</div>${a('typDrive','回机房换块车牌')}</aside>`;
    }
    return '';
  }
  let lastAt=null;
  const pause=()=>{lastAt=null;};
  function sample(s){
    const now=performance.now();
    if(lastAt!==null&&now>lastAt){
      s.ms+=Math.max(1,Math.round(now-lastAt));
      s.gaps++;
    }
    lastAt=now;
  }
  function display(panel,s,note=''){
    const [word,thing,talk]=lessons[s.row],key=next(s);
    panel.querySelector('.typ-round').textContent=(s.row===4?'夹页':(s.row+1)+' / 4')+'　'+thing;
    panel.querySelector('.typ-tale').textContent=talk;
    panel.querySelector('.typ-rate').textContent=speed(s);
    panel.querySelector('.typ-counters').textContent=tally(s);
    panel.querySelector('.typ-ticket').innerHTML=strips(s);
    const face=panel.querySelector('.typ-screen');
    face.setAttribute('aria-label','键盘练习区。'+thing+'，'+[...word].map(c=>keyName(codeOf(c))).join('、')+'。已敲对 '+s.pos+' 格。'+prompt(s,note));
    panel.querySelector('.typ-prompt').textContent=prompt(s,note);
    for(const btn of panel.querySelectorAll('[data-act="typKey"]')){
      btn.classList.toggle('typ-hot',btn.dataset.val===key);
    }
    roadside(panel.querySelector('[data-typ=road]'),s.row,s.pos);
  }

  function frameFocus(node,area){
    if(!node)return;
    node.focus({preventScroll:true});
    if(!area){node.scrollIntoView({block:'nearest'});return;}
    const view=paper.getBoundingClientRect();
    const focus=node.classList.contains('typ-screen')?node.querySelector('.typ-ticket'):node;
    let {top,bottom}=focus.getBoundingClientRect();
    const include=element=>{
      if(!element)return;
      const r=element.getBoundingClientRect(),y=Math.min(top,r.top),end=Math.max(bottom,r.bottom);
      if(end-y<=view.height-8){top=y;bottom=end;}
    };
    include(area);
    for(const key of ['.typ-instruct','.typ-keys','.typ-screen','.typ-tale','.typ-bar','canvas'])include(area.querySelector(key));
    if(top<view.top+3)paper.scrollTop+=top-view.top-4;
    else if(bottom>view.bottom-3)paper.scrollTop+=bottom-view.bottom+4;
  }
  function enter(panel,key){
    if(!panel||S.guest||S.hidden||dlg.open||here().id!=='typDrive')return;
    const s=read();
    if(s.row>=5)return;
    const target=next(s);
    let note='';
    if(key==='Backspace'){
      if(s.pos){s.pos--;note='刚才那一格退回来了。';}
      else note='这张还是空的。';
      pause();
    }else if(key!==target){
      note=key==='Enter'?'再补 '+(lessons[s.row][0].length-s.pos)+' 格。':target==='Enter'?'车上装满了。':'车在等你。';
    }else if(key==='Enter'){
      pause();s.row++;s.pos=0;
    }else{
      sample(s);s.pos++;
    }
    S.tasks.typ=s;
    if(s.row===5){
      refresh();
      frameFocus(paper.querySelector('[data-act="typSplit"]'),paper.querySelector('.typ-final'));
    }else{
      if(key==='Enter'&&target==='Enter'&&s.compact)panel.querySelector('.typ-keys').innerHTML=keyboard(s);
      display(panel,s,note);
      frameFocus(panel.querySelector('.typ-screen'),panel);
    }
    persist();
  }
  function keydown(e){
    if(e.ctrlKey||e.metaKey||e.altKey||S.guest||S.hidden||dlg.open)return;
    if(!e.target.matches('[data-act="typFocus"],[data-act="typKey"]'))return;
    const ime=/^(?:Process|Unidentified)$/.test(e.key);
    const letter=/^[a-z]$/i.test(e.key)?e.key.toUpperCase():ime&&/^Key[A-Z]$/.test(e.code)?e.code.slice(3):'';
    const key=letter||(ime?e.code:e.key===' '?'Space':e.key);
    if(!letter&&!['Space','Backspace','Enter'].includes(key))return;
    // 屏幕键盘上的回车与空格保留按钮原有的激活行为，只在车窗里收作货单。
    if(e.target.dataset.act==='typKey'&&(key==='Enter'||key==='Space'))return;
    e.preventDefault();e.stopPropagation();
    if(e.repeat)return;
    Q.audio?.key?.('typKey');
    enter(e.currentTarget,key);
  }
  function hydrate(root){
    for(const c of root.querySelectorAll('canvas[data-typ]')){
      const k=c.dataset.typ,s=read();
      if(k==='road'){
        const panel=c.closest('.typ-desk');
        panel.onkeydown=keydown;
        panel.onfocusout=e=>{if(!panel.contains(e.relatedTarget))pause();};
        display(panel,s);
      }else if(k==='guest')roadside(c,0,2);
      else if(k==='gift'||k==='preview')roadside(c,0,0,k==='gift'?s.gift:s.mode);
      else picture(c,k,s);
    }
  }
  function action(key,val,button){
    if(!/^typ[A-Z]/.test(key))return false;
    if(S.guest)return true;
    const s=read(),panel=button?.closest('.typ-desk');
    if((key==='typCompare'&&here().id==='typCopy')||(key==='typLift'&&here().id==='typSlip')){
      if(key==='typCompare')s.copy=1-s.copy;
      else s.lifted=!s.lifted;
      S.tasks.typ=s;refresh();
      frameFocus(paper.querySelector('[data-act='+key+']'),paper.querySelector('.typ-print'));
      persist();return true;
    }
    if(!panel||here().id!=='typDrive')return true;
    if(key==='typKey'){enter(panel,val);return true;}
    if(key==='typFocus'){
      frameFocus(panel.querySelector('.typ-screen'),panel);return true;
    }
    if(key==='typLayout'&&s.row<5){
      s.compact=!s.compact;S.tasks.typ=s;pause();
      button.textContent=s.compact?'全键盘':'只留本单用键';button.setAttribute('aria-pressed',String(s.compact));
      panel.querySelector('.typ-keys').innerHTML=keyboard(s);
      display(panel,s);frameFocus(panel.querySelector('.typ-screen'),panel);
      persist();return true;
    }
    if(s.row!==5)return true;
    let target;
    if(key==='typSplit'&&(val==='0'||val==='1')){
      s.mode^=1<<Number(val);target='[data-act=typSplit][data-val="'+val+'"]';
    }else if(key==='typSave'){
      s.printed=true;s.gift=s.mode;target='.typ-links [data-go=arcKey-5]';
    }else if(key==='typReplay'){
      s.row=0;s.pos=0;s.ms=0;s.gaps=0;
      if(s.printed)s.mode=s.gift;
      target='[data-act=typFocus]';
    }else return false;
    S.tasks.typ=s;refresh();
    frameFocus(paper.querySelector('.typ-desk '+target),paper.querySelector('.typ-desk'));
    persist();return true;
  }
  window.addEventListener('blur',pause);
  document.addEventListener('visibilitychange',pause);
  Q.modules.push({block,hydrate,action,leave:pause});
})();

