// 南门那台停过半天的夹娃娃机。纸娃娃的刘海和磁卡小砧板各有主人。
// 一台免费的网页练习机，记住的是夹回来的小物，收摊不清空。
(() => {
  'use strict';
  const A='蓝围脖',B='滚花杆',C='小票背面',L='梧桐哨',N='话梅核',W='木刨花',
    H='布老虎',D='筷子笼',M='小半卷',F='风扇二档',U='向晚',T='三号机',P='打孔纸';
  function thread(id,site,title,author,at,text,options){
    Q.page(id,site,title,author,at,text,options);
    return (who,time,body,links=[])=>Q.reply(id,who||author,time,body,{links})
  }
  const route=(from,to,title)=>(Q.more[from]??=[]).push([to,title]);
  route('mrbWood-1','crnLock','卷儿留一小撮，给游戏厅来的厨师烫个头');
  route('cbxCard-1','crnBoard','妹妹那块小砧板，有人来量过尺寸');
  route('forum','crnClaw','游戏厅 · 娃娃饭店开张，夹一只回帖');
  Q.people[A]={id:'crnScarf',ico:'star',sig:'围兜先系上，吃什么待会儿说。',online:'给最后一只扣完背扣，泡一杯茶',
    hobby:'给街坊家的旧布偶改衣服，每件都留一个能用的口袋',friends:[B,C,L,H],
    avatars:['2010 蓝绒线和两根针','2019 卷毛猫的小围兜','2022 葱叶别在领口']};
  Q.people[B]={id:'crnRod',ico:'pc',sig:'先把手松开，看它自己往哪儿走。',online:'关掉游戏厅那排灯以后',
    hobby:'收松动的摇杆帽子，给新学骑车的人拧车座',friends:[C,A,F,T],
    avatars:['2010 缺了角的红摇杆','2016 白漆小吊车','2022 三指铁爪']};
  Q.people[C]={id:'crnSlip',ico:'mail',sig:'反面是空的，你留句话吧。',online:'晚市结束，在家里数纸头',
    hobby:'在小票背后画好吃的，给带回家的小玩意拍半身照',friends:[A,B,N,P],
    avatars:['2010 一张齿边小票','2013 订书钉小灶台','2019 印在纸上的两只碗']};
  Q.doorbell.crnScarf=['信放在这件小围兜里行吗？刚缝好的，看看能装多少。','还装得下别的？',
    '有一支削剩的铅笔，一截拴头发的红绳。还剩个角，我把它掏出来，你看，能给手指头当顶小帽子。','crnLock','有个小家伙想借我这顶帽子'];
  Q.doorbell.crnRod=['小心门边那一排帽子。昨天好容易把它们按个头排齐了，开门送个信，最小的那个滚到衣柜底下。','后来捡着了吗？',
    '捡着了。那位穿蓝衣服的说装回去也会掉，给它塞了根细线，线头让我牵在手里。一下午我像牵着只害羞的小狗。','crnRail','那根线后来还上过场'];
  Q.doorbell.crnSlip=['刚好有张空纸，多谢你送来一枚印。压在汤碗边上，还缺两根筷子。','先给你画一根勺呢？',
    '正好！这只碗借给两个小家伙吃饭，一个喝汤，一个拿筷子一个劲儿地敲，听见敲三响，老板就来续汤。','crnTray','看看今天哪几个在等汤'];
  Q.echoPlace(A,t=>t.crn?.done,'mrbWood-1','刘海底下添了一位新客人');
  Q.echoPlace(B,t=>t.crn?.done,'crnAsk','取物口传回一张开饭单');
  Q.echoPlace(C,t=>t.crn?.done,'cbxCard-1','小砧板旁边备了你的那份饭');

  const scarf=thread('crnScarf','home','一个人围一次，给它围得绕三圈',A,'2010-01-16 18:25',
    '给自己织的围脖起头少了十几针。拆得手疼，干脆给隔壁收银台那只布狗戴上了。它看我一眼，我把多出来的一圈也绕上去，嘴藏住，这回看着暖和。',{
      skin:'lotus',tags:'蓝围脖 线团 毛绒玩具 围兜 手工 布狗'});
  scarf(C,'2010-01-16 18:33','它今天一声没吭。下班把它抱回来一摸，嘴里那张存包条也裹进去了。');
  scarf('','2010-01-16 18:50','丢东西的那位明早再来吧，我给它嘴下留个口。');
  scarf(B,'2010-01-17 10:16','开门的时候存包条落地上，刚好垫住我那张晃悠的柜子。');
  scarf(L,'2010-02-05 12:09','收不收没长耳朵的？我有个纸的，头发前几天拿去粘胡子，顶上有点冷。',[['mrbWood-1','本来打算给它烫一下']]);
  scarf('','2013-04-02 21:55','今天我师傅问那两只袖口为什么一边长一边短。因为量的时候有一只往里缩，我拿的是活猫。');
  scarf('','2016-08-17 11:31','有人托我缝个巴掌大小的厨师。灶台只到它脚脖子，随便一蹲就把汤给坐下去了。');
  scarf(C,'2019-05-21 20:03','寄来的领子得一根一根起线。辛苦了。回头给你留张开张头一晚的相片。');
  scarf('','2022-06-02 18:29','领子底下有个小兜没上扣。搬到网上也给它留着，来吃饭的小票就放这里。');

  const rod=thread('crnRod','home','游戏厅少了两个圆脑袋，找着了一个',B,'2010-02-01 22:13',
    '南门楼上的小厅搬机器。运到门口那两排，左头少了个红的，右头少了个黄的。红的滚到鞋柜，被人当成鞋拔子的把。黄的还在路上，见到的给我递个信。',{
      skin:'pixel',tags:'游戏厅 电玩厅 南门 红摇杆 摇杆球 游戏机 街机'});
  rod(F,'2010-02-02 07:49','你那只黄的有多大？我昨天给台灯配的拉绳底下拴了一颗，拧上去顺手得很。');
  rod('','2010-02-02 08:12','底下有六道斜纹，中间卡着点胶的就是。灯先亮着，等我拿颗小的来换。');
  rod(A,'2010-02-03 20:47','再少一颗你找我。昨晚上拆线拆到一半，想着用那颗圆脑袋绕一下。');
  rod('','2013-04-02 21:57','今儿有人抱来一个纸灶台，让我给装个烟囱。桌上那管空心铅笔芯的塑料筒还在不在？');
  rod('','2016-08-17 21:18','小吊车拿回来了。提线太长，开到头停了好一会儿，底下这只爪子还在自己荡秋千。',[['crnRail','拿瓶盖练了一个晚上']]);
  rod(C,'2019-05-24 08:51','前窗右下角的贴纸要换，上面那个娃娃头都让人趴着看平了。');
  rod('','2022-06-04 13:07','贴纸照旧，用手指点它眼睛还是会笑的。我媳妇看了半天，说那是玻璃上照着你自己。');

  const slip=thread('crnSlip','home','背面空白，今天画了两碗泡面',C,'2010-02-07 22:38',
    '超市楼上替我姐看半天包。收工一对账，抽屉里多一张空票。趁等车画了两碗面，一碗两个蛋，另一碗不给蛋，多画一把青菜。同行的同学问，能把碗转过去看看后面还有什么不。',{
      skin:'lemon',tags:'小票 存包条 纸灶台 南门 画菜单'});
  slip('','2010-02-07 22:39','我说不行，后面是洗衣粉。');
  slip(A,'2010-02-08 12:04','吃青菜的要不要换一个蛋？我这里还有一缕黄毛线，正想试试打个小荷包。');
  slip(N,'2013-04-02 10:05','你画的面能不能少一点？家里那口锅太小，筷子下去还没挑起来，砧板先翻了。');
  slip('','2013-04-02 12:25','我刚拿六根火柴搭了个炉子，等我给它想条腿。翻过来给我瞧瞧你那块板有多厚。');
  slip(B,'2016-08-18 08:00','烟囱还装着没？我同事看照片，问为什么那只小饭馆的烟囱是透明的。');
  slip('','2019-05-26 14:18','今天拍出来只有碗，背后站着的那个给小灯晃得像一团白棉花。');
  slip('','2022-06-03 19:21','往本子上贴照片，翻出一张没用过的点菜单。左边要填名字，右边写晚饭。我想先把右边占了。');

  const board=thread('crnBoard','forum','来量一量，娃娃家的砧板搁几条面才不翻',C,'2013-04-02 18:15',
    '最近替人给纸做的小饭馆搭柜子。今天借了块旧公话卡，把能放下的东西往上画。三根葱，一条小鱼，两片生姜。还没画鱼尾巴，葱就滚到脚边了。',{
      board:'街坊手艺',tags:'磁卡 砧板 过家家 娃娃饭店 迷你厨房 小灶台 娃娃',
      links:[['cbxCard-1','有人老早提到过家里那块板'],['crnSlip','折灶台用的纸']]});
  board(N,'2013-04-02 18:32','我妹妹借你的吧。上面要是还有我画的耳朵，记得给我留着。小半卷那张捡来的卡上可没这玩意儿。');
  board('','2013-04-02 18:46','两只长耳朵，中间一竖。她说那是菜刀剁的，我觉得纸做的菜刀还没这本事。');
  board(B,'2013-04-02 22:01','试试改长桌。把板支到灶台旁边，腿落在抽屉上，抽屉推回去它自己就往下收。');
  board(A,'2013-04-03 09:30','我想了一晚上，你画的葱怎么还会滚？');
  board('','2013-04-03 10:07','绿纸裹的筷子头。画完要立起来给屋里的两个看，不然都看不见。');
  board(L,'2013-04-03 12:29','我那对父女借你。一个刘海翘，一个有胡子。进门之前先打个招呼，别开风扇。');
  board(N,'2013-04-03 17:06','收到了，卡给我妹妹压在酱油碟底下。这板上怎么还有一粒真的芝麻？');
  board('','2019-05-20 18:03','灶台要开第二家店了。板子早还给你们，今天拿的是照着大小另裁的一片硬纸。');

  const rail=thread('crnRail','forum','小吊车试走，瓶盖掉得满地都是',B,'2016-08-17 20:45',
    '给南门游戏厅门口那辆旧吊车配了个小手。摆两行瓶盖，以为一晚上能运完。隔着玻璃看，正对着它下手，三个指头收回来都干干净净。站起来才看见自己盯错了排。',{
      board:'动手修修',tags:'小吊车 摇杆 游戏厅 夹娃娃机 瞄准 前后排 机械爪 抓娃娃机',
      links:[['crnRod','少两个脑袋的那排机器']]});
  rail(F,'2016-08-17 20:56','眼睛跟哪儿平？小孩站在前头你站后头，你俩看的可不是一个地方。');
  rail('','2016-08-17 21:05','我坐凳子上看。先把后头那排用纸盖了，顺了一点。');
  rail(T,'2016-08-18 12:02','小时候看人运煤，司机看的是钩子印在地上的影子。你把台灯架得高些，给底下也画个十字。');
  rail('','2016-08-18 12:16','印子出来了。右边那个拧汽水瓶拧得歪，提起来一摇就掉。');
  rail(A,'2016-08-19 19:22','换成线圈试试？我给这几只背后都留一截，针脚藏在里面，揪一下也不疼。');
  rail(C,'2016-08-19 21:51','装绳圈的我先挑一只。让它抓住一个勺，看它到了取物口还认不认得那口锅。');
  rail('','2019-05-22 21:39','灯架上去了。黄点在哪儿，小手就往哪儿落。玻璃外面靠左一寸，千万别跟着自己鼻尖走。');
  rail('','2022-06-05 08:03','画了两种走法。眼睛跟不上的，停下来一步步走。想练一下的，让它自己往返，上头黄线一到就按。');

  const lock=thread('crnLock','pic','厨房招工，一撮木头卷来应聘',A,'2019-05-20 10:14',
    '南门楼上有一台空机器，路过的小孩说里面摆张灶台，能看见猫上班就好了。饭店那张围裙先做好了，厨师的头顶得借个老样子。照着纸娃娃的刘海，我拿棕毛线卷在筷子上。',{
      board:'小图试样',tags:'卷毛猫 纸娃娃 木头卷儿 烫头 娃娃饭店 头发 毛绒玩具 夹娃娃 围兜',
      links:[['mrbWood-1','原来借木头卷给谁烫头'],['crnBoard','饭店原来这么小']]});
  lock(L,'2019-05-20 12:22','我送一根旧的来？十年了，不够卷的那几根，我给压在语文书里了。');
  lock(W,'2019-05-20 13:01','你先别动那本书。夹着根木头卷的那页下面，是我垫了好几年的小饭桌腿。');
  lock('','2019-05-20 13:43','不拿真木头，线头留一圈，洗完澡我还得给它重新烫一遍。');
  lock(H,'2019-05-20 15:55','领口用黄底的，太阳落下去一点，里头那块蓝玻璃能把红底的照灰。');
  lock(C,'2019-05-20 19:09','我订了两只空碗。你给厨师的爪子里塞点什么？');
  lock('','2019-05-21 09:11','上班不许拿东西。有人说该给一根葱，我看给它绣在围兜上真不错。');
  lock(N,'2019-05-21 14:32','再留点空，下回我妹妹来，肯定要给它别个用纸折的算盘。');
  lock('','2019-05-26 20:03','有人问这一张是几点拍的。上午九点多，窗帘拉上，机器还没通电。拿到手的东西有差别，先给我看围兜。');

  const fair=thread('crnFair','press','南门儿童节早开张，快去看娃娃做饭',U,'2019-05-23 08:30',
    '南门超市楼上，游戏厅靠墙一角，街坊用旧布搭了个巴掌大的厨房。二十五日下午头一回开门，吊车把小厨师送进送出，大人也能排队。到服务台领张纸菜单，不用买东西。',{
      board:'周末去哪儿',tags:'娃娃饭店 儿童节 游戏厅 南门超市 夹娃娃 抓娃娃机 手工摊',
      detail:'摊主不收钱，有人问拿什么换，她从柜子里翻出个空本子，让我写写自己晚饭吃什么。收回来的菜单要挂一面墙，画好的那几张先晾在楼梯口。端着吃的进来可得看着点。',
      links:[['crnLock','应聘来的第一位'],['crnRail','小吊车头一次练手']]});
  fair(D,'2019-05-23 10:42','问了，能写自家的面。我写到一半，她说留点地方，下面还要按个爪子。');
  fair(B,'2019-05-23 10:57','请转告推车来的家长，楼下也留了一本。那部电梯明天要保养，腿脚不便的别白跑一趟。');
  fair(A,'2019-05-23 11:36','我两点去。小饭店门面要借两根牙签，街边那家有一头圆的，给我捎两根。');
  fair('','2019-05-23 12:05','拿到了。摊主还托我带过去一枝小纸伞，说遮一下雨。');
  fair(C,'2019-05-24 17:25','收了二十张，晚饭里一半有番茄。谁家那份番茄配醋糖？我就喜欢最后喝一口汁。');
  fair(U,'2019-05-25 18:50','报上有一处说得含糊。取物口拿到的布玩具可以抱走，拿去合照的要先签个名字，印回来才知道送谁。');
  fair(L,'2019-05-26 06:55','抱回来的那位还在睡呢。还没上班，我给它把头发压成两边分了。');

  const ask=thread('crnAsk','forum','昨晚夹走的猫，今天怎么还在上班',C,'2019-05-26 17:46',
    '昨天下午我在娃娃饭店门口，亲眼看见一只黄围兜的卷毛猫从左边滑出来，头发卡了一下，还是我上去扶的。抱走它的人给我看过晚饭单。今天上楼，那位又坐在老地方，连刘海都朝一边歪。是照完相就得还回来吗？',{
      board:'本地茶馆',tags:'娃娃机 抓娃娃 夹娃娃 游戏厅 娃娃饭店 卷毛猫 娃娃还回去 重复的娃娃 毛绒玩具 两只猫 取物口',
      links:[['crnFair-6','晚报那句拿走写得挺明白'],['crnLock','头顶上的小卷儿'],['crnSlip','我收的晚饭单']]});
  ask(D,'2019-05-26 17:52','我的是一只煎蛋，回去就给我妈抢走了。她把它挂在锅铲那排，早上起来伸手拿错了两回。');
  ask('','2019-05-26 18:07','你那只我记得。出门前你问能不能给它拿点酱油，我还给你画了一瓶。');
  ask(B,'2019-05-26 18:16','昨晚关灯我把取物口敞了一会儿，里头空的。手指头够进去也摸不到一根线。');
  ask('九号窗','2019-05-26 18:33','会不会是镜子，照着柜台边那只，放在前排看着像后排？');
  ask('','2019-05-26 18:42','我绕到边上看了。卷毛旁边是只睡着的馒头，镜子里应该把它俩调个头。');
  ask(L,'2019-05-26 20:07','我拿的还在家啊。你回头看我昨晚签名那张，上面有个我临时拿手按的印。');
  ask('','2019-05-26 20:19','就等你这句话。我还怕自己主持错了，早晨碰到个小姑娘要来，连跟人家打招呼都不敢。');
  ask(A,'2019-05-27 08:49','谁给我找个白底子？我拿两片边角料过去。你把手上的单子也揣着。');
  ask('','2019-05-27 12:50','拍到一起了。我盯着那两口碗看了一桌饭的工夫，眼睛往上一寸就行。',[['crnTwin','厨房的领口会说话']] );
  ask(B,'2022-06-05 18:24','今天值晚班，可以在网上接客了。菜单还收，抓到什么都能带回来，馒头睡着也不用叫醒。',[['crnClaw','替我来值一班']] );

  const twin=thread('crnTwin','pic','一只葱花，一头小蒜，饭店里谁接谁的班',A,'2019-05-27 11:52',
    '一张纸样剪了两只，前天给梧桐哨带回去的，领口有三根青葱。昨天早上替它上班那只，我拿余下的白线给绣了一头蒜。我爸做饭从来拎不清他俩的名字，说先走的那只香，留下的这只也香。',{
      board:'布样放大',tags:'两只卷毛猫 葱花 小蒜 娃娃饭店 领口 绣花 双胞胎 原图',
      links:[['crnAsk-6','梧桐哨说它在家'],['crnLock','拿筷子烫卷的那天']]});
  twin(L,'2019-05-27 12:06','纸娃娃的刘海长了十年，终于有人来问我借梳子。我没买过那么小的，找了把断齿的拉链。');
  twin(C,'2019-05-27 12:32','怪我。两张相我都给裁成刚刚到下巴。连围兜都没给留全。');
  twin(M,'2019-05-27 13:01','你们摆在玻璃里面的纸条上怎么还写着一位？我跟着这几个孩子念了好几回。');
  twin('','2019-05-27 13:09','厨师当班一位。早饭完了才把替班的从袋子里拿出来。');
  twin(B,'2019-05-27 17:19','那个小姑娘今天又来了。掏了个扁扁的黑东西给我，问能不能也给这位配一把菜刀。');
  twin(N,'2019-05-27 18:22','我妹妹画的！家里的磁卡早不肯再借了，照着它剪了好几块纸的。');
  twin('','2022-06-03 08:12','两只都来开工了，进机子之前，各给我剪了一回头。白线刚添了两针。');

  const tray=thread('crnTray','pic','坐满一桌，谁挨着谁有讲究',C,'2022-06-03 18:40',
    '家里那一盒小样找齐了，带上线圈，找六只干净的玻璃杯坐着。梧桐哨让猫回来一晚上，嘱咐我不要把它落在蒜旁边，第二天她得花半小时分。',{
      tags:'摆摊 夹娃娃 六只 毛绒图鉴 卷毛猫 馒头 煎蛋 小汤壶 绒线鱼',
      links:[['crnTwin','它俩原来轮班的'],['crnBoard','厨房最早那块板']]});
  tray(D,'2022-06-03 18:51','煎蛋嘴边一点褐色的，是我那瓶酱油吗？我妈帽子上这颗还在。');
  tray('','2022-06-03 18:56','那我不能替它答应。我的摊到现在只盛得下一瓶醋，糖装不下。');
  tray(A,'2022-06-03 19:04','小汤壶的把手不牢，线圈缝它头顶上了。抓的时候看那一截黄线，别够壶嘴。');
  tray(B,'2022-06-03 19:29','我摆一下。葱花挨着鱼，鱼右边是煎蛋。后排馒头占中间，左边喝汤，右边剥蒜。');
  tray(M,'2022-06-04 11:27','鱼身上蓝得发亮的那一片是从哪拆的？我隔着玻璃以为是块反光片。');
  tray('','2022-06-04 12:22','校服书包上的一条镶边。书包坏了，走到哪儿都能让人瞧见的那一截得留着。');
  tray(L,'2022-06-04 16:45','接回来了。今儿车挤，别人给小孩让座，低头看清我抱着什么，说坐着吧，别给头发压平了。');

  const claw=thread('crnClaw','forum','南门游戏厅 · 娃娃饭店的抓娃娃机',B,'2022-06-05 17:30',
    '把小吊车搬上网页了。想夹哪一只，先选前后排，再把黄线移到它头顶的圈上。看准就落爪。没对上别走开，换个方向再试。这里随便玩，纸菜单也管够。',{
      board:'机房游艺',tags:'抓娃娃机 夹娃娃机 娃娃机 抓娃娃 夹娃娃 抓娃娃游戏 抓娃娃小游戏 夹娃娃小游戏 夹娃娃游戏 抓玩偶 夹玩偶 毛绒玩具 毛绒娃娃 抓公仔 夹公仔 游戏厅 电玩厅 街机 小游戏 机械爪 吊车 摇杆 取物口 娃娃饭店 卷毛猫 抓哇哇 抓娃哇 爪娃娃 夹哇哇 抓娃娃鸡 娃娃几 夾娃娃',
      detail:'我妹不爱追着跑，默认停着让她慢慢挪。想试旧厅的走法，按一下巡游，爪子来回跑，松手也不会停。看黄线，往前晃的那一下也算。回到慢挪，位置留着。不用投币，夹走同样的也行，抽屉里每种只摆一只。两只猫今天同时上班。',
      links:[['crnAsk','当年谁问过要还'],['crnTray','先认一桌小客人'],['crnTwin','两只卷毛怎么分'],['crnRail','头一次对着玻璃试手']]});
  claw(A,'2022-06-05 17:48','后排那只馒头在打瞌睡。左边的线圈翘了点，别去碰它脸中间那粒芝麻。');
  claw(C,'2022-06-05 18:02','我看清那道黄线了，原先还以为是我头顶灯管照下来的。');
  claw('','2022-06-05 18:11','坐太近别盯我画的那两条白亮光。下边有个小三角，跟它走就成。');
  claw(T,'2022-06-05 18:32','鼠标还给人家，用键盘试了试。上是后排，下是前排。以前我们机房的上键按下去要稍微等一等。');
  claw(D,'2022-06-05 18:51','从上次那张合照算过去，饭馆的汤放了三年，我刚才抱出来的时候还能往上冒热气。');
  claw('','2022-06-05 19:15','因为我画了两根卷线，你不拔下去它能一直热到过年。');
  claw(L,'2022-06-05 21:38','我的纸娃娃站起来了。我问它要夹哪个，它往左倒在了馒头上。');
  claw(N,'2022-06-06 09:15','我妹妹点了两回，拿自己的小砧板来试试哪只坐得最端正，结果是鱼。');
  claw(C,'2022-06-06 12:55','菜单贴出来了。你们往回领的时候留句话，别让我冲着空空的碗猜这位喜欢吃什么。',[['crnMenu','来留个座儿']]);

  const menu=thread('crnMenu','forum','开饭了，取物口出来的先坐',C,'2022-06-06 12:16',
    '画了一张长桌，左边靠着娃娃饭店，右头挨着南门那排台阶。菜单一面写名字，另一面写这顿想做的事。要是带来一只不爱说话的，坐在我旁边，听我讲。',{
      board:'本地茶馆',tags:'抓娃娃 晚饭单 菜单 取物口 小灶台 娃娃饭店 晒玩具 领奖 回帖',
      links:[['crnClaw','夹一只来吃饭'],['crnAsk','到门口给旧帖回话'],['crnBoard','抽屉上那个小厨房']]});
  menu(W,'2022-06-06 12:32','我带个刨花做的头套过来。头套怕汤，坐哪头？');
  menu('','2022-06-06 12:34','台阶这头，风小。旁边那把旧椅子我用筷子垫了一下，您拿点木头换它下来行吗？');
  menu(F,'2022-06-06 13:41','门口那位带汤壶的，帮我翻过来看看。上回带去一颗摇杆球，我一直怀疑让你们拿去做壶盖了。');
  menu(A,'2022-06-06 13:55','真没拿。盖子是从旧外套上揪的包布扣子，摁一下自己还往回弹呢。');
  menu(B,'2022-06-06 18:09','我知道那颗在哪儿。你修的台灯底下是不是又少个东西？');
  menu(N,'2022-06-06 19:47','今天试着把小算盘挂在馒头身上。拨一颗动一颗，馒头没醒，倒把我妹妹哄睡着了。');
  menu('','2022-06-07 08:29','散席了。楼梯口落下一只纸勺，背后画着一根长睫毛，谁的？');
  menu(L,'2022-06-07 12:30','我的！那是给纸娃娃的镜子，她嫌我画得小，照来照去只能照到一只眼。');

  route('crnScarf','crnLock','看那一撮毛线怎么卷');
  route('crnRod','crnClaw','装回红摇杆，试试抓一只');
  route('crnSlip','crnMenu','背面空给你的那张还在');
  route('crnLock','crnClaw','领口系好了，来吊一位厨师');
  route('crnBoard','crnClaw','厨房有了，一起来选厨师');
  route('crnRail','crnClaw','桌上换了绒线圈，试试新版');
  route('crnFair','crnAsk','抱走了，怎么又回来了');
  route('crnAsk','crnClaw','从取物口带点什么回来');
  route('crnTwin','crnClaw','它俩都在，进游戏厅');
  route('crnTray','crnClaw','前后三只各一排，选一只');
  route('crnClaw','crnMenu','去看饭店的菜单');

  const width=320,height=216,baseX=65;
  const ink='#2c2044',egg='#fff5cf',white='#fffbee',lemon='#ffdf76',honey='#efab4b',
    tan='#db8b56',orange='#f5733d',wine='#853452',red='#dc4153',rose='#ffa8a8',peach='#ffd0aa',
    plum='#57315e',lilac='#ac91e2',violet='#7e66ac',navy='#303465',pine='#1a5262',
    teal='#1f8586',mint='#8ce4bf',aqua='#aaedff',sea='#46bdb2',blue='#3c85b2',sky='#6fc5ee',
    brown='#713941',wood='#a35b40',olive='#478344',green='#96cd60';
  const round=Math.round,clamp=(n,l=0,h=1)=>Math.max(l,Math.min(h,n));
  const mix=(a,b,t)=>a+(b-a)*clamp(t);
  const ease=t=>clamp(t)**2*(3-2*clamp(t));
  const things=[
    {name:'小汤壶',x:6,desc:'壶盖冒着两缕白气',job:'给小桌子挨个添汤'},
    {name:'瞌睡馒头',x:21,desc:'眉间一颗黑芝麻',job:'替灶上的小锅捂一捂肚子'},
    {name:'小蒜猫',x:36,desc:'黄围兜上一头白蒜',job:'替头班的猫看一会儿火'},
    {name:'葱花猫',x:12,desc:'黄围兜上三根青葱',job:'给每碗面撒三粒葱花'},
    {name:'绒线鱼',x:27,desc:'一片蓝鳞反着光',job:'给纸船打个灯，照着它送菜'},
    {name:'荷包蛋',x:42,desc:'嘴边蹭了点酱油',job:'去每一碗面上坐一会儿'}
  ];
  function rect(g,x,y,w,h,c,b=ink){g.box(x,y,w,h,b);g.box(x+1,y+1,w-2,h-2,c)}
  function oval(g,x,y,w,h,c,b=ink){g.dot(x,y,w,h,b);g.dot(x,y,Math.max(1,w-1),Math.max(1,h-1),c)}
  function path(g,points,color=ink,k=1){
    for(let i=2;i<points.length;i+=2)g.line(points[i-2],points[i-1],points[i],points[i+1],color,k)
  }
  function poly(g,p,c,b=ink){g.poly(c,p);path(g,[...p,p[0],p[1]],b)}
  function arc(g,x,y,X,Y,h,c,k=1){
    let u=x,v=y;
    for(let j=1;j<=24;j++){
      const t=j/24,a=round(mix(x,X,t)),b=round(mix(y,Y,t)+4*h*t*(1-t));
      g.line(u,v,a,b,c,k);u=a;v=b
    }
  }
  const nums=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
  function digit(g,x,y,n,col=egg,s=1){
    [...nums[n]].forEach((v,j)=>{if(v==='1')g.box(x+(j%3)*s,y+Math.floor(j/3)*s,s,s,col)})
  }
  function heart(g,x,y){
    poly(g,[x,y+5,x-6,y,x-6,y-4,x-3,y-5,x,y-2,x+3,y-5,x+6,y-4,x+6,y],red,wine);
    g.box(x-4,y-3,2,2,white)
  }
  function knit(g,x,y,c,h){
    oval(g,x,y,8,8,c,brown);
    for(let j=0;j<4;j++)g.line(x-6,y-2+j*2,x+4,y-6+j*2,h);
    g.line(x-3,y-6,x+5,y+2,egg)
  }
  function bowl(g,x,y){
    poly(g,[x-11,y,x+11,y,x+8,y+5,x+4,y+8,x-4,y+8,x-8,y+5],white,pine);
    path(g,[x-8,y+3,x-4,y+5,x+4,y+5,x+8,y+3],blue);
    oval(g,x,y,11,3,egg,pine);g.dot(x,y,8,1,orange);g.box(x-4,y-1,3,2,green)
  }
  function garlic(g,x,y){
    g.box(x-1,y-6,3,5,olive);
    for(let i=-1;i<=1;i++)oval(g,x+3*i,y+Math.abs(i),3,4,white,brown);
    g.box(x-2,y-3,5,2,egg)
  }
  function onion(g,x,y){
    for(const d of [-1,0,1]){
      g.line(x,y+3,x+d*4,y-4,olive,2);g.box(x+d*4,y-5,2,2,green)
    }
    g.box(x,y+2,2,3,white)
  }
  function bib(g,s){
    poly(g,[-9,23,9,23,11,35,7,41,-7,41,-11,35],lemon,brown);
    g.box(-8,30,17,2,honey);g.box(-7,38,14,2,egg);
    if(s)onion(g,0,34);else garlic(g,0,34)
  }
  function face(g,x,y,closed=false,w=6){
    const {dot,box}=g;
    for(const d of [-1,1]){
      const u=x+w*d;
      if(closed)path(g,[u-2,y,u-1,y+1,u+1,y+1,u+2,y],ink,2);
      else{dot(u,y,2,3,ink);box(u-1,y-2,2,2,white)}
      dot(x+d*(w+4),y+4,3,1,rose);box(x+d*(w+4),y+3,1,2,red)
    }
    path(g,[x-3,y+5,x-1,y+6,x,y+5,x+2,y+6,x+3,y+5],wine)
  }
  function cat(g,s,smile){
    const {box,dot,line}=g;
    for(const d of [-1,1]){
      const p=d*11;
      poly(g,[p-6,13,p+d*2,4,p+6,13],honey);
      line(p,11,p+d*2,7,rose,2);
      oval(g,d*9,41,6,4,tan);dot(d*9,40,4,2,peach)
    }
    oval(g,0,32,14,10,honey);bib(g,s);
    for(const d of [-1,1])oval(g,d*13,33,4,5,peach,brown);
    oval(g,0,18,17,11,honey);dot(-1,18,15,9,peach);
    dot(0,22,10,5,egg);
    for(const d of [-1,1]){
      line(d*11,21,d*19,19,brown);line(d*11,22,d*19,24,brown);
      line(d*13,15,d*16,14,wood);line(d*14,17,d*16,17,wood)
    }
    face(g,0,17,smile);
    box(-1,20,3,2,brown);box(-1,20,2,1,red);
    for(const [x,y,r] of [[-7,10,4],[7,10,4],[0,8,6]]){
      oval(g,x,y,r,r,wood,brown);
      path(g,[x+r-2,y,x+1,y-r+2,x-2,y-1,x-1,y+2,x+1,y+1],lemon)
    }
  }
  function toy(g,i,x,y,smile=false,turn=0){
    const {ctx,box,dot,line,star}=g;
    ctx.save();ctx.translate(round(x),round(y));if(turn)ctx.rotate(turn);
    arc(g,-4,8,4,8,-11,ink,3);arc(g,-3,9,5,9,-11,lemon);
    if(i===0){
      for(const dx of [-4,3])path(g,[dx,14,dx-2,11,dx+1,8,dx,6],white,2);
      oval(g,13,28,9,9,mint);oval(g,13,28,5,5,pine);
      poly(g,[-10,20,-19,19,-23,16,-24,19,-19,28,-13,32],mint);
      oval(g,0,29,16,14,teal);dot(0,28,14,11,mint);dot(-5,24,7,5,aqua);
      rect(g,-12,15,25,5,teal);oval(g,0,15,10,4,red);rect(g,-3,9,7,5,lemon);
      face(g,0,26,smile);box(-6,37,13,2,teal);
      for(const x of [-7,0,7])star(x,37,egg,1)
    }
    if(i===1){
      oval(g,0,41,19,4,lilac);box(-16,41,33,2,egg);
      oval(g,0,28,19,14,peach);dot(0,26,17,14,white);dot(0,15,8,8,white);
      for(let d of [-1,1])line(d*3,11,d*7,16,honey);
      face(g,0,26,true,7);dot(0,20,1,2,ink);
      path(g,[11,10,17,10,11,15,17,15],aqua);dot(-5,35,3,1,honey)
    }
    if(i===2||i===3)cat(g,i===3,smile);
    if(i===4){
      poly(g,[12,23,21,15,23,19,21,26,24,32,22,36,12,31],orange);
      poly(g,[-6,14,-4,6,1,4,9,16],sky);
      poly(g,[-7,38,0,45,9,37],blue);
      oval(g,-2,26,18,13,sky);dot(-5,24,14,9,aqua);
      dot(-10,27,5,8,egg);line(-18,30,-15,31,red);
      if(smile)path(g,[-14,24,-12,22,-10,24],ink,2);
      else{dot(-12,24,3,4,ink);box(-13,21,2,2,white)}
      for(let j=0;j<3;j++)for(let k=0;k<2;k++)path(g,[-3+5*j,20+k*8,5*j,24+8*k,-3+5*j,28+8*k],blue,2);
      star(4,21,white,3);box(-14,30,4,2,rose);
      poly(g,[-6,29,-1,35,7,29],orange)
    }
    if(i===5){
      const petals=[[0,13],[11,17],[14,29],[4,37],[-8,36],[-14,26],[-10,16]];
      for(const [a,b] of petals)dot(a,b,8,8,brown);
      for(const [a,b] of petals)dot(a,b,7,7,white);
      dot(0,26,16,15,white);oval(g,0,25,13,12,honey,orange);dot(-1,23,11,9,lemon);
      face(g,0,23,smile,5);dot(5,30,1,1,wood);box(-6,16,4,1,egg);
      line(-15,31,-11,35,peach,2)
    }
    ctx.restore()
  }
  // 三个屋主每人留下三张不同年份的小像。
  Q.portrait('蓝绒线和两根针',g=>{
    knit(g,15,19,blue,aqua);g.line(9,13,24,4,brown,2);g.line(17,12,11,2,tan,2);
    arc(g,21,22,30,20,6,blue);g.star(5,11,egg)
  });
  Q.portrait('卷毛猫的小围兜',g=>{
    g.ctx.save();g.ctx.translate(16,14);g.ctx.scale(.77,.77);g.ctx.translate(0,-22);cat(g,true,false);g.ctx.restore()
  });
  Q.portrait('葱叶别在领口',g=>{
    poly(g,[2,5,11,3,16,11,21,3,30,5,28,27,4,27],sky);path(g,[2,5,10,16,16,11,22,16,30,5],white,2);
    rect(g,10,15,13,13,lemon);onion(g,16,21)
  });
  Q.portrait('缺了角的红摇杆',g=>{
    rect(g,3,21,26,8,navy);rect(g,12,8,6,16,sky);oval(g,15,10,9,8,red);
    g.box(10,5,6,3,rose);g.box(20,8,5,4,ink);g.box(20,23,6,2,lemon)
  });
  Q.portrait('白漆小吊车',g=>{
    rect(g,4,13,12,13,white);rect(g,5,14,10,6,blue);rect(g,9,19,19,7,orange);
    for(const x of [8,24])oval(g,x,26,4,4,sky);
    g.line(14,17,25,3,ink,4);g.line(15,17,26,4,egg,2);path(g,[27,5,27,14,24,16,23,13],ink)
  });
  Q.portrait('三指铁爪',g=>{g.box(15,0,3,8,pine);clawArt(g,16,25,.72)});
  Q.portrait('一张齿边小票',g=>{
    rect(g,6,4,20,25,egg);for(let i=0;i<4;i++){g.box(7+i*5,26,2,3,white);g.box(9,7+i*4,8+i%2*4,1,brown)}
    heart(g,21,21)
  });
  Q.portrait('订书钉小灶台',g=>{
    rect(g,3,14,26,14,red);rect(g,5,18,13,8,navy);g.box(22,18,4,4,egg);
    path(g,[8,13,8,9,24,9,24,13],pine,2);rect(g,11,6,12,6,mint);g.box(16,3,3,4,wood)
  });
  Q.portrait('印在纸上的两只碗',g=>{
    rect(g,1,3,30,26,lemon);bowl(g,13,9);bowl(g,19,18);g.star(25,7,white,2)
  });
  function clawArt(g,x,y,spread){
    const {box,line,ctx}=g;
    ctx.save();ctx.translate(round(x),round(y));
    const span=round(5+spread*10);
    path(g,[0,-14,0,-3,-2,0],ink,4);line(1,-12,1,-3,sky,2);
    for(const d of [-1,1]){
      for(const [q,k,c] of [[-2,5,ink],[-1,3,sky],[0,1,white]]){
        const m=d*span+q;
        path(g,[q,-18,m,-12,m,-5,m-d*4,1,m-d*6,1],c,k)
      }
      oval(g,span*d,-10,2,2,lemon)
    }
    rect(g,-9,-25,19,10,red);rect(g,-7,-28,15,5,aqua);
    box(-8,-23,15,2,rose);box(5,-21,2,5,wine);
    rect(g,-11,-17,23,4,lemon);
    for(let k=-7;k<6;k+=4)line(k,-16,k+1,-15,wine,2);
    oval(g,0,-20,3,3,egg);box(-1,-21,3,3,sea);
    ctx.restore()
  }
  const shelf=row=>row?148:93, pos=x=>baseX+5*x;
  function awning(g,x,y,n,size){
    for(let i=0;i<n;i++){
      const a=x+i*size,r=Math.floor((size-1)/2);
      g.dot(a+r,y,r,4,wine);g.dot(a+r,y-1,r,4,i%2?egg:red);
      g.box(a,y-7,size,7,i%2?egg:red);
      g.box(a+1,y-6,2,6,i%2?white:rose)
    }
  }
  function city(g){
    const {box,line,star,grad,dot,glow,wire}=g;
    grad(0,131,navy,'#6d558f','#dd7899',peach);
    for(let i=0;i<45;i++)g.pt(13+i*61%293,27+i*27%54,lilac);
    dot(261,49,14,13,lemon);dot(266,45,12,11,'#896096');glow(261,49,32,'#ffce7f45');
    for(let i=0;i<17;i++){
      const x=5+i*19,h=60+i*19%31;
      box(x,h,19,65,plum);
      box(x+5,h-4,10,4,plum);box(x+10,h-8,1,6,plum);
      for(let j=0;j<17;j++)box(x+2+5*(j%3),h+3+5*Math.floor(j/3),3,3,(i*j+13)%6<3?honey:'#80508b')
    }
    box(6,94,308,45,navy);
    for(let i=0;i<14;i++){
      const x=11+i*22,t=84+i*11%18;
      box(x,t,22,40,navy);box(x,t,22,2,blue);
      for(let j=0;j<4;j++)box(x+j*5+2,t+4,3,5,i%2?lilac:sky)
    }
    for(const [x,y,z,h] of [[4,29,160,22],[160,22,316,24]]){
      wire(x,y,z,y,h,ink);
      for(let j=0;j<7;j++){
        const t=(1+2*j)/14,u=round(mix(x,z,t)),v=round(y+4*t*(1-t)*h+5);
        box(u-1,v-5,3,5,ink);dot(u,v,3,3,j%2?rose:lemon);box(u-1,v-1,2,2,white);
        glow(u,v,9,j%2?'#ff9aba66':'#ffd87666')
      }
    }
    for(const x of [53,192,276])star(x,x%2?63:52,white,2);
    box(8,140,304,39,pine);
    for(let x=19;x<312;x+=16){
      box(x,143,13,34,'#285573');box(x,151,13,3,teal);
      box(x+2,158,9,9,'#28697d');box(x+6,159,1,7,blue)
    }
    for(let j=0;j<2;j++){
      const top=shelf(j)+46;
      box(8,top-17,304,23,j?pine:blue);
      box(8,top-8,304,8,j?sea:sky);
      box(8,top,304,9,j?red:teal);
      box(8,top,304,2,egg);box(8,top+4,304,2,j?rose:mint);
      for(let x=19;x<305;x+=12)line(x,top-7,x-4,top-1,j?mint:aqua)
    }
    // 把玻璃高光留在空位上，黄准线另画。
    for(const x of [90,96,218,294,297]){
      g.line(x,28,x-24,76,'#eeffff22',x===90?4:2)
    }
  }
  let still;
  function cabinet(){
    if(still)return still;
    const g=art(null,width,height),{box,line,dot,star}=g;
    city(g);
    for(const x of [0,308]){
      rect(g,x,0,12,height,wine);box(x+1,2,7,height-5,red);box(x+2,2,2,height-6,rose);
      for(let y=15;y<209;y+=17){oval(g,x+5,y,3,3,lemon,wine);box(x+4,y-1,2,2,white)}
    }
    rect(g,0,0,width,13,wine);box(2,2,316,6,red);awning(g,10,8,25,12);
    rect(g,13,14,294,11,navy);box(15,16,290,4,sky);
    box(15,16,290,2,aqua);
    for(let x=20;x<309;x+=5)box(x,20,1,x%25===15?4:2,white);
    rect(g,0,201,width,15,wine);box(1,202,318,8,red);box(1,202,318,2,rose);
    for(let x=13;x<316;x+=10)dot(x,208,2,2,lemon);
    // 左边接货的旧窗口，落下去以后会亮一盏灯。
    rect(g,13,92,47,110,pine);rect(g,15,95,43,103,navy);
    rect(g,17,101,39,48,ink);awning(g,13,99,6,8);
    for(let j=0;j<3;j++)path(g,[27,110+j*10,35,115+j*10,43,110+j*10],j===2?lemon:orange,3);
    rect(g,14,151,45,47,sea);rect(g,17,154,39,40,teal);
    for(let j=0;j<3;j++)line(19+j*7,156,18,157+j*7,mint);
    bowl(g,36,174);heart(g,36,166);
    rect(g,15,59,42,25,wine);rect(g,17,61,38,20,navy);
    for(let i=0;i<2;i++)star(22+i*28,71,peach);
    for(let i=0;i<6;i++){
      const {x}=things[i],u=pos(x),v=shelf(+(i>2))+45;
      dot(u,v-1,24,3,i>2?pine:navy);
      rect(g,u-8,v,17,9,egg);
      digit(g,u-4,v+2,Math.floor(x/10),wine);
      digit(g,u+1,v+2,x%10,wine)
    }
    still=g.c;return still
  }
  function guide(g,x,y){
    for(let j=57;j<y-9;j+=6){
      g.box(x-1,j,3,4,'#78324799');g.box(x,j,1,4,lemon)
    }
    poly(g,[x-6,y-12,x+6,y-12,x,y-5],lemon,wine);g.box(x-2,y-11,4,1,white)
  }
  function draw(g,s,p={}){
    const {ctx,box,line,star,dot}=g;
    ctx.drawImage(cabinet(),0,0);
    const u=p.x??pos(s.x),d=p.y??51,y=shelf(s.row);
    const n=round(clamp((u-baseX)/5,0,46));
    digit(g,29,66,Math.floor(n/10),lemon,2);digit(g,37,66,n%10,lemon,2);
    for(let i=0;i<6;i++){
      const item=things[i],row=+(i>2),a=pos(item.x),t=shelf(row);
      if(row===s.row){
        const hit=Math.abs(u-a)<=5.1;
        const col=hit?lemon:mint;
        if(hit&&!p.drop)g.glow(a,t+24,38,'#ffe88085');
        path(g,[a-24,t+14,a-24,t+5,a-17,t+5],col,2);
        path(g,[a+24,t+14,a+24,t+5,a+17,t+5],col,2);
        line(a-21,t+43,a+20,t+43,col);
        if(hit){star(a-20,t+2,white);star(a+19,t+36,lemon)}
      }
      if(i!==p.absent)toy(g,i,a,t);
      if(s.mask&(1<<i))star(a+12,t+48,s.star&(1<<i)?lemon:white,3)
    }
    if(p.held)toy(g,...p.held);
    if(!p.drop)guide(g,u,y);
    const trolley=p.cart??u;
    line(trolley-1,19,u-1,d-27,ink,4);line(trolley,19,u,d-27,white,2);
    rect(g,trolley-11,15,23,7,teal);box(trolley-7,17,15,2,white);
    for(const j of [-8,8])oval(g,trolley+j,19,3,3,sky);
    clawArt(g,u,d,p.open??1);
    if(p.win){
      for(let j=0;j<6;j++)star(18+j*7,109+(j%3)*6,j%2?lemon:rose,2);
      box(17,151,39,2,lemon)
    }
  }
  function table(g,id){
    const {box,line,dot,ctx,star}=g;
    g.grad(0,height,navy,'#9982b5','#ffbd99');
    for(let i=0;i<10;i++){
      rect(g,7+i*31,6,27,113,i%2?teal:pine);
      box(9+i*31,21,23,2,mint)
    }
    box(0,113,width,103,wood);
    for(let j=0;j<17;j++)box(0,j*6+114,width,2,tan);
    rect(g,6,119,width-12,91,egg,brown);
    for(let k=0;k<2;k++){
      for(let j=0;j<25;j++)box(j*12+11,122+k*80,6,4,rose)
    }
    awning(g,0,10,20,16);
    if(id==='tray'){
      for(let j=0;j<6;j++){
        const x=60+100*(j%3),y=27+90*+(j>2);
        oval(g,x,y+70,36,6,peach,brown);
        poly(g,[x-30,y+49,x+30,y+49,x+25,y+70,x-25,y+70],sky,pine);
        oval(g,x,y+50,30,4,aqua,pine);
        ctx.save();ctx.translate(x,y);ctx.scale(1.4,1.4);toy(g,j,0,0);ctx.restore();
        box(x-23,y+58,5,9,white);box(x+21,y+53,2,9,white)
      }
    }else{
      const pair=id==='twin';
      for(const [j,x] of pair?[[3,88],[2,232]]:[[3,162]]){
        oval(g,x,177,58,8,tan,brown);
        ctx.save();ctx.translate(x,31);ctx.scale(3.3,3.3);toy(g,j,0,0);ctx.restore();
        ctx.save();ctx.translate(x-31,184);ctx.scale(2,2);bowl(g,0,0);ctx.restore();
        star(x+56,58,white,4);star(x-44,39,lemon,2)
      }
      if(!pair){
        for(let j=0;j<3;j++)knit(g,54+j*12,174-j%2*12,[sea,blue,red][j],white);
        for(let d=0;d<2;d++)line(218+d*10,171,265+d*8,102,brown,4);
        for(let j=0;j<5;j++)arc(g,232+j*4,162-j*6,246+j*4,165-j*6,3,honey,4)
      }
    }
    for(const x of [7,309])for(let y=18;y<194;y+=17)dot(x,y,2,2,egg)
  }
  // 全家福另画一张。客人们从玻璃杯里出来，挤在南门楼下拍夜景。
  function banquet(g,stars){
    const {ctx,box,line,star,dot}=g;
    city(g);
    box(0,111,width,105,pine);box(0,111,width,3,mint);
    for(let x=0;x<width;x+=14)box(x+1,118,10,47,teal);
    for(const x of [9,306]){
      rect(g,x-4,0,11,180,wood);box(x-2,3,2,173,tan);
      for(const y of [54,95,136]){
        oval(g,x,y,10,15,red,wine);dot(x,y,6,13,orange);
        box(x-3,y-7,2,11,lemon);box(x-6,y-14,13,3,egg);box(x-6,y+12,13,3,honey)
      }
    }
    awning(g,0,10,20,16);
    const types=[0,1,2,3,4,5];
    for(const i of types){
      const x=i<3?66+92*i:99+82*(i-3),y=(i<3?47:101)+(i%3===1?-9:0);
      ctx.save();ctx.translate(x,y);ctx.scale(1.88,1.88);
      toy(g,i,0,0,i%2===0,(1-i%3)*.095);ctx.restore();
      if(stars&(1<<i)){
        const u=x-31,v=y+14;
        star(u,v,ink,8);star(u,v,lemon,6);star(u,v,white,2)
      }
    }
    rect(g,6,172,width-12,40,peach,brown);
    for(let x=8;x<304;x+=12)box(x,173,6,38,egg);
    for(let y=177;y<210;y+=10)box(7,y,width-14,5,'#eb6e6480');
    for(let j=0;j<6;j++){
      const x=38+49*j,y=182+7*(j%2);
      oval(g,x,y+9,19,3,tan,brown);
      ctx.save();ctx.translate(x,y);ctx.scale(1.44,1.44);bowl(g,0,0);ctx.restore();
      for(let k=0;k<2;k++)line(x+3+k*4,y,x+10+k*5,y-12,brown,2)
    }
    for(const x of [26,158,290])heart(g,x,30);
    for(const [x,y] of [[38,94],[123,60],[276,89],[58,138],[219,72]])star(x,y,white,4)
  }
  function receipt(g,i){
    const {box,ctx,star}=g;
    rect(g,0,0,116,80,peach,brown);
    for(let x=2;x<115;x+=8)box(x,2,4,76,egg);
    for(let y=4;y<79;y+=8)box(2,y,112,3,'#fd92785e');
    oval(g,57,61,35,7,white,pine);
    ctx.save();ctx.translate(57,5);ctx.scale(1.25,1.25);toy(g,i,0,0,true);ctx.restore();
    bowl(g,21,64);heart(g,91,17);
    for(const [x,y] of [[16,21],[100,49],[89,55]])star(x,y,white,3)
  }
  const num=(n,h,d=0)=>Number.isInteger(n)&&n>=0&&n<=h?n:d;
  const rowName=row=>row?'前排':'后排';
  const target=(s,x=s.x)=>{
    const i=s.row*3+round(clamp((x-things[3*s.row].x)/15,0,2));
    return {i,offset:things[i].x-x}
  };
  function load(){
    const o=S.guest?{}:S.tasks.crn||{};
    const mask=num(o.mask,63);
    const has=i=>num(i,5,-1)>=0&&mask&(1<<i);
    return {x:num(o.x,46,18),row:num(o.row,1,1),mask,star:num(o.star,63)&mask,
      sel:has(o.sel)?o.sel:Math.max(0,things.findIndex((_,i)=>has(i))),
      wording:num(o.wording,2),posted:has(o.posted)?o.posted:0,
      done:!!(o.done&&has(o.posted)),said:num(o.said,2),note:num(o.note,4)}
  }
  const save=s=>{S.tasks.crn={...s};persist()};
  const blocked=()=>S.quiet||reduce;
  const count=mask=>things.filter((_,i)=>mask&(1<<i)).length;
  function describe(s){
    const {i,offset}=target(s);
    if(s.note>=3)return '接住了'+things[i].name+'！'+(s.note===4?'巡游得一颗金星。':'')+'在下边的抽屉里。';
    const err=s.note===2?'滑下来了！':s.note===1?'走空了。':'';
    const hint=Math.abs(offset)<=1?'黄线在圈里，落爪吧。':'往'+(offset<0?'左':'右')+Math.abs(offset)+' 格到正中。';
    return err+things[i].name+' · '+hint
  }
  function message(i,n){
    const t=things[i];
    return ['我带了'+t.name+'，让它来'+t.job+'。','给'+t.name+'留个窗边的位子吧。'+t.desc+'，让路过的人也能看见。','今天'+t.name+'歇一班，饭端到桌上来，我喂它吃。'][n]
  }
  function receiptPic(i){
    return '<canvas data-crn="dish" data-crn-item="'+i+'" width="116" height="80" role="img" aria-label="'+things[i].name+'坐在格子桌布上，面前一碗汤"></canvas>'
  }
  const ticket=(key,title,n,sel)=>b(key,title,n,'tool','aria-pressed="'+(sel===n)+'"');
  function drawer(s){
    if(!s.mask)return '<div class="crn-empty">取物抽屉还空着。夹到一只就能带去回帖，攒齐六只再来拍一张全家福。</div>';
    const bits=things.map(({name},i)=>s.mask&(1<<i)?ticket('crnPick',name+(s.star&(1<<i)?' ★':''),i,s.sel):'').join('');
    return '<div class="crn-items"><strong>取物抽屉 · '+count(s.mask)+'/6</strong>'+bits+'</div>'+
      '<div class="crn-card">'+receiptPic(s.sel)+'<div><div class="crn-items">'+['来帮忙','坐窗边','歇一班'].map((v,j)=>ticket('crnSay',v,j,s.wording)).join('')+'</div>'+
      '<div class="crn-caption" aria-live="polite">'+message(s.sel,s.wording)+'</div>'+
      b('crnPost',s.done?'换一张回帖':'带到旧帖回话','','primary')+(s.done?a('crnAsk','看上回那张'):'')+'</div></div>'+
      '<small>回话只留在本机。巡游时夹到的小客人，会带一颗金星。</small>'+
      (s.mask===63?photo('banquet','六只布偶挤在南门的灯笼下，桌上摆了六碗热汤。','开饭 · 凑齐六位了，来一张全家福。'+(s.star===63?'六颗金星，给你留了主位！':'')):'')
  }
  function controls(s){
    const press=(n)=>ticket('crnRow',rowName(n),n,s.row);
    return '<div class="crn-pad">'+
      '<div class="crn-pair">'+press(0)+press(1)+'</div>'+
      '<div class="crn-line">'+b('crnStep','◀ 左',-1,'tool','aria-label="向左挪一格"')+'<b class="crn-read"><span>'+rowName(s.row)+' </span><span>'+s.x+'</span></b>'+b('crnStep','右 ▶',1,'tool','aria-label="向右挪一格"')+'</div>'+
      '<div class="crn-pair crn-main">'+b('crnCatch','落爪','','primary')+b('crnSweep',blocked()?'慢挪中':'巡游','','tool','aria-pressed="false"'+(blocked()?' disabled':''))+'</div>'+
      '<div class="crn-msg" role="status">'+describe(s)+'</div></div>'
  }
  function game(s){
    const alt='南门游戏厅吊车。后排 6 小汤壶、21 瞌睡馒头、36 小蒜猫。前排 12 葱花猫、27 绒线鱼、42 荷包蛋。';
    return '<div class="crn-sign"><b>南门游艺场 <span>· 娃娃饭店</span></b><span>免费练习</span></div>'+
      '<div class="crn-set"><canvas data-crn="screen" width="320" height="216" role="img" aria-label="'+alt+(S.guest?'':'方向键选择横格和前后排，空格落爪。')+'"'+(S.guest?'':' tabindex="0"')+'></canvas>'+
      (S.guest?'<p class="crn-sample">橱窗里有两位卷毛厨师。前排绣葱，后排绣蒜。<br>访客可看橱窗，回到自己的桌面再试吊车。</p>':controls(s))+'</div>'+
      (S.guest?'':'<div class="crn-how">点图或按方向键慢挪。黄线对准圈，按落爪或在图上敲空格。<span class="crn-mode">'+modeText()+'</span></div><div class="crn-drawer">'+drawer(s)+'</div>')
  }
  const modeText=()=>blocked()?'动画已暂停，慢挪照常夹。':'开巡游试手速，盯着黄三角。';
  function response(id,s){
    const t=things[s.posted];
    const who=id==='crnAsk'?C:id==='mrbWood-1'?L:id==='cbxCard-1'?N:B;
    const words=who===L?'我那纸娃娃端了一碗来凑桌。还得给它搬把椅子，坐矮了刘海就掉进汤里。':who===N?'我妹说要给'+t.name+'切一小碟菜。砧板小得很，拍一根黄瓜得来回挪四回。':who===B?'抽屉里我留了个空，等你下回带新客人来。':[
      '小汤壶来得巧，桌子最远那头正缺一口热的。','轻一点，我把勺子放在它醒来能看见的地方。','这只我认得，白蒜！头一天下班那只还在梧桐哨家。','是它！这回我把那三根葱也拍进去了，保证不裁。','我给这位端了一条纸船。它把亮片贴到船头，屋里立刻多了盏灯。','酱油搁在门边，和它说一声，别再蹭到嘴边上了。'
    ][s.posted];
    return '<div class="crn-card">'+receiptPic(s.posted)+'<div><b>晚饭单 · 本机回话</b><div>'+message(s.posted,s.said)+'</div><div class="crn-caption">'+who+'　'+words+'</div></div></div>'+
      '<div class="crn-items">'+a('crnClaw','回厅里再夹一只')+(id==='crnAsk'?a('mrbWood-1','看看烫头那家')+a('cbxCard-1','看看小砧板那家'):a('crnAsk','去看当年那一问'))+'</div>'
  }
  function photo(k,alt,title){
    return '<figure class="crn-photo"><canvas data-crn="'+k+'" width="320" height="216" role="img" aria-label="'+alt+'"></canvas><figcaption>'+title+'</figcaption></figure>'
  }
  const shots={
    crnTwin:['twin','两只黄围兜猫并排，左边绣葱叶，右边绣了一头蒜。','5 月 25 日，左边的去了梧桐哨家。26 日早班来的是右边那只。'],
    crnTray:['tray','玻璃杯里坐了六只布偶，后排壶、馒头、蒜，前排葱、鱼、蛋。','左边汤壶靠着葱花，中间馒头枕着鱼，煎蛋和蒜坐在一边。'],
    crnLock:['lock','棕毛线在筷子上卷了几圈，旁边摆着第一只卷毛猫。','三绺打卷，三根青葱。蓝围脖 · 2019 年 5 月']
  };
  for(const [id,[k]] of Object.entries(shots))Q.covers[id]=()=>Q.coverCanvas('data-crn="'+k+'"',width,height);
  function panel(id,s){
    if(id==='crnClaw')return game(s);
    if(shots[id])return photo(...shots[id]);
    if(['crnAsk','mrbWood-1','cbxCard-1','crnMenu'].includes(id)&&s.done)return response(id,s);
    if(id==='crnMenu'&&!S.guest)return '<div class="crn-drawer">'+(s.mask?drawer(s):'桌上还空着一只碗。'+a('crnClaw','夹一只来赴约'))+'</div>';
    return ''
  }
  // 巡游的吊线会轻轻偏离轨道车。判定和屏幕下方的黄三角取同一格。
  let active=null;
  function dropFrame(g,s,elapsed,hit){
    const from=pos(s.x),top=51,end=shelf(s.row);
    const {i,offset}=target(s),near=Math.abs(offset)===2;
    const u=from+(hit||near?(offset>0?1:-1)*Math.min(5,Math.abs(offset)*5)*ease((elapsed-420)/225):0);
    const home=ease((elapsed-1160)/710);
    const open=1-ease((elapsed-410)/200)+ease((elapsed-1820)/145);
    let y=mix(top,end,ease(elapsed/430)-ease((elapsed-655)/490));
    let x=u,held,absent,win=false;
    if(hit||near){
      if(elapsed>610){
        const drop=near?880:1880;
        absent=i;
        if(hit)x=round(mix(u,35,home));
        const t=clamp((elapsed-drop)/(near?300:320));
        const altitude=near?shelf(s.row)-round((shelf(s.row)-top)*.42):top;
        let vy=t?mix(altitude,near?end:150,t*t):y;
        const tilt=(near ? .28 : Math.sin(home*Math.PI*2)*.22)*(1-t);
        if(near&&t)x=mix(u,from,t);
        held=[i,mix(x,pos(things[i].x),near?t:0),vy,hit,tilt];
        if(t>=1){held=null;win=hit;if(near)absent=undefined}
      }
    }
    draw(g,s,{x:round(x),y:round(y),open:clamp(open),absent,held,drop:true,win})
  }
  function paintDish(node){
    for(const c of node.querySelectorAll('canvas[data-crn]')){
      const k=c.dataset.crn;
      if(k==='dish')receipt(art(c,116,80),num(+c.dataset.crnItem,5));
      else if(k==='banquet')banquet(art(c,width,height),load().star);
      else if(k!=='screen')table(art(c,width,height),k)
    }
  }
  function showDrawer(root,s,restore){
    const box=root.querySelector('.crn-drawer');
    if(!box)return;
    const focus=restore&&box.contains(document.activeElement),k=restore?.dataset.act,v=restore?.dataset.val;
    box.innerHTML=drawer(s);paintDish(box);
    if(focus)box.querySelector('[data-act="'+k+'"][data-val="'+v+'"]')?.focus({preventScroll:true})
  }
  function sync(root,g,s,mode=''){
    draw(g,s);
    const drop=mode==='drop',run=mode==='sweep';
    const get=k=>root.querySelector('[data-act=crn'+k+']');
    const sweep=get('Sweep');
    sweep.textContent=drop?'跳过':blocked()?'慢挪中':run?'停巡游':'巡游';
    sweep.disabled=blocked()&&!drop;
    sweep.setAttribute('aria-pressed',String(run));
    get('Catch').textContent=drop?'看结果':'落爪';
    for(const b of root.querySelectorAll('[data-act=crnRow]'))b.setAttribute('aria-pressed',String(+b.dataset.val===s.row));
    const read=root.querySelector('.crn-read');
    read.firstChild.textContent=rowName(s.row)+' ';
    read.lastChild.textContent=s.x;
    root.querySelector('.crn-msg').textContent=drop?'爪子下去了……':run?'巡游中，看黄三角，等它对上线圈。':describe(s);
    root.querySelector('.crn-mode').textContent=modeText()
  }
  function stop(){
    const m=active;if(!m)return;
    active=null;cancelAnimationFrame(m.raf);
    if(m.kind==='sweep')save(m.s);
    if(m.root.isConnected){
      sync(m.root,m.g,m.s);
      if(m.kind==='drop'&&m.hit)showDrawer(m.root,m.s)
    }
  }
  function play(root,g,s,kind,hit=false){
    const m=active={root,g,s,kind,hit,raf:0};
    const initial=Math.acos(1-s.x/23);
    const begin=performance.now(),read=root.querySelector('.crn-read');
    const duration=hit?2480:1290;
    sync(root,g,s,kind);
    let last=-60;
    function frame(now){
      if(active!==m)return;
      if(!root.isConnected||document.hidden||dlg.open||S.hidden||blocked()){stop();return}
      const dt=now-begin;
      if(dt-last>30){
        if(kind==='sweep'){
          const t=initial+dt*.00061;
          const cart=23-23*Math.cos(t);
          const projected=clamp(cart+Math.sin(dt*.0042)*Math.sin(t)*1.35,0,46);
          s.x=round(projected);
          read.lastChild.textContent=s.x;
          draw(g,s,{x:pos(s.x),cart:round(pos(cart))})
        }else{
          if(dt>=duration){stop();return}
          dropFrame(g,s,dt,hit)
        }
        last=dt
      }
      m.raf=requestAnimationFrame(frame)
    }
    m.raf=requestAnimationFrame(frame)
  }
  const surfaces=new WeakMap();
  function align(root,btn){
    const view=paper.getBoundingClientRect(),set=root.querySelector('.crn-set');
    if(!set||!set.contains(btn))return;
    const a=set.getBoundingClientRect(),b=btn.getBoundingClientRect();
    let r=a;
    if(a.height>view.height-8){
      const height=b.bottom-a.top;
      if(height>=view.height-8){
        paper.scrollTop+=b.bottom-view.bottom+4;
        return
      }
      r={top:a.top,bottom:b.bottom,height}
    }
    if(r.top<view.top+3||r.bottom>view.bottom-3)paper.scrollTop+=r.top-view.top-Math.max(3,(view.height-r.height)/2)
  }
  function updateMachine(root,s){
    const g=surfaces.get(root);
    if(g)sync(root,g,s);
    save(s)
  }
  function attach(root,c){
    c.onclick=e=>{
      if(S.guest)return;
      const moving=active?.kind;
      if(moving==='sweep'){root.querySelector('[data-act=crnCatch]').click();return}
      stop();
      if(moving==='drop')return;
      const s=load(),r=c.getBoundingClientRect(),x=(e.clientX-r.left)*width/r.width,y=(e.clientY-r.top)*height/r.height;
      s.x=clamp(round((x-baseX)/5),0,46);
      if(y>=76)s.row=+(y>140);
      s.note=0;updateMachine(root,s);align(root,c)
    };
    const set=root.querySelector('.crn-set');
    const click=(k,v)=>set.querySelector('[data-act="crn'+k+'"]'+(v===undefined?'':'[data-val="'+v+'"]'))?.click();
    set.onkeydown=e=>{
      if(S.guest||e.ctrlKey||e.metaKey||e.altKey)return;
      const k=e.key;
      if(k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();click('Step',k==='ArrowLeft'?-1:1)}
      else if(k==='ArrowUp'||k==='ArrowDown'){e.preventDefault();click('Row',+(k==='ArrowDown'))}
      else if(e.target===c&&(k===' '||k==='Enter')){e.preventDefault();if(!e.repeat)click('Catch')}
      else if(k==='Escape'&&active){e.preventDefault();e.stopPropagation();click('Sweep')}
    }
  }
  function hydrate(el){
    if(el===ins){
      stop();
      const root=paper.querySelector('[data-crn-page=crnClaw]');
      if(root&&!S.guest&&surfaces.has(root))sync(root,surfaces.get(root),load())
    }
    if(!el.querySelector('canvas[data-crn]'))return;
    paintDish(el);
    const s=load();
    for(const c of el.querySelectorAll('[data-crn=screen]')){
      const root=c.closest('[data-crn-page]'),g=art(c,width,height);
      draw(g,s);
      if(!S.guest){surfaces.set(root,g);attach(root,c)}
    }
  }
  function action(key,val,button){
    if(!key.startsWith('crn'))return false;
    if(S.guest)return true;
    const root=button.closest('[data-crn-page]');
    if(!root)return true;
    const mode=active?.kind;
    stop();
    if(mode==='drop'&&(key==='crnCatch'||key==='crnSweep'))return true;
    const s=load(),n=+val,g=surfaces.get(root);
    if(key==='crnSay'||key==='crnPick'||key==='crnPost'){
      if(!s.mask)return true;
      if(key==='crnSay')s.wording=num(n,2);
      if(key==='crnPick'&&s.mask&(1<<n))s.sel=num(n,5);
      if(key==='crnPost'){
        s.done=true;s.posted=s.sel;s.said=s.wording;save(s);
        go('crnAsk');notify(things[s.sel].name+'来占座啦。晚饭单夹进了旧帖。');return true
      }
      save(s);showDrawer(root,s,button);return true
    }
    if(!g)return true;
    align(root,button);s.note=0;
    switch(key){
      case 'crnRow':s.row=num(n,1);break;
      case 'crnStep':s.x=clamp(s.x+n,0,46);break;
      case 'crnSweep':
        if(!blocked()&&!mode){save(s);play(root,g,s,'sweep');return true}
        break;
      case 'crnCatch':{
        const {i,offset}=target(s),dist=Math.abs(offset),hit=dist<=1;
        if(hit){
          s.mask|=1<<i;s.sel=i;s.note=3;
          if(mode==='sweep'){s.star|=1<<i;s.note=4}
        }else s.note=dist===2?2:1;
        save(s);
        if(!blocked())play(root,g,s,'drop',hit);
        else{sync(root,g,s);if(hit)showDrawer(root,s)}
        return true
      }
      default:return false
    }
    updateMachine(root,s);return true
  }
  Q.modules.push({
    block(r){
      if(!r.id.startsWith('crn')&&r.id!=='mrbWood-1'&&r.id!=='cbxCard-1')return '';
      const html=panel(r.id,load());
      return html?'<section class="crn" data-crn-page="'+r.id+'">'+html+'</section>':''
    },hydrate,leave:stop,action
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop)
})();
