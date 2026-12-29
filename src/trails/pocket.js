// 雨兜。雨棚的配对课件仍在它自己的盘上。拟音箱里是另一份，放假只收窝，不走钟。
(() => {
  'use strict';
  const A='饭盒盖',B='扣子眼',C='画外雨',K='空格帽',G='白线手套',L='图书角',Spoon='方孔勺',Y='燕尾夹',M='小半卷',N='三号机';
  const add=(id,to,title)=>(Q.more[id]??=[]).push([to,title]);
  function thread(id,site,title,author,at,text,options){
    Q.page(id,site,title,author,at,text,options);
    return (who,time,line,links=[])=>Q.reply(id,who||author,time,line,{links})
  }
  add('arcKey-4','pktCase','喇叭罩里那张别动，另有只盒子把盘当雨声收了');
  add('arcRule-6','pktList','锁画反了的是哪张？资料室的三格借盘簿');
  add('arcPhoto-3','pktLost','同在雨棚看屏幕，那年有人来找一双兜耳朵');
  add('room','pktPlay','机房窗台 · 领养电子宠物「雨兜」');

  Q.people[A]={id:'pktTin',ico:'cabbage',sig:'有个小的要先吃。',online:'换完夜班围裙，回家等第一锅饭',
    hobby:'把带饭的盒子摞成小楼，替同事留一份热菜',friends:[B,C,Spoon],
    avatars:['2007 蓝边饭盒盖','2013 梅子饭团签','2015 兜里一把汤勺']};
  Q.people[B]={id:'pktHole',ico:'pc',sig:'把洞开小一点，光就像一颗星星了。',online:'柜台打烊后返工半小时',
    hobby:'修旧机房的小程序，给画错的图标补一针',friends:[A,C,K],
    avatars:['2007 扣眼线穿针','2014 海绿盘角的双耳','2015 橘灯小窗口']};
  Q.people[C]={id:'pktSound',ico:'star',sig:'下雨那句，我能再来一遍吗？',online:'放完正片，出来收脚步声',
    hobby:'替逆光社找响动，专收关起来声音不同的盒子',friends:[A,B,Y],
    avatars:['2007 簸箕里的豆子','2013 雨声带盒','2015 半扇浮起来的窗']};
  Q.doorbell.pktTin=[
    '收到了，我把它夹到饭盒提手里。坐公交带饭可得当心，上回借座的人问我，谁把楼上那份汤倒你衣兜里了。',
    '后来汤还剩多少？',
    '还好有一碗。送给柜台那个等着吃饭的。同事以为我说的是屏幕里那个，真端着碗去找鼠标。',
    'pktLost','那天大伙儿以为它饿跑了'
  ];
  Q.doorbell.pktHole=[
    '盖这么一格正好，旧键盘缺个方帽。今天拿硬纸垫上，打字的时候手底下竟然有一格是软的。',
    '软的那格做什么用？',
    '给耳朵睡觉。我一开始让它趴在空格键上，人每打一行字就得把它抱起来，第二天大家联名要求换地方。',
    'pktFold','隔着小窗看一眼它后来睡哪儿'
  ];
  Q.doorbell.pktSound=[
    '你来得巧，试音间还少一双脚。刚才试着自己跑一趟，回来只录着一阵喘气。',
    '脚步声要几下？',
    '三下就行，最后一步停在门前。接下来这声最难找，喀嗒一响，全屋的人都能想起下雨。',
    'pktTrack','放慢那只盒子的动作'
  ];
  Q.echoPlace(A,t=>t.pkt?.done,'pktTin','饭盒旁添了一位会帮忙的住客');
  Q.echoPlace(L,t=>t.pkt?.done,'arcRule-6','借盘簿添了一张带耳朵的结业照');
  Q.echoPlace(K,t=>t.pkt?.done,'arcKey-4','空格帽把雨兜的新本领贴在了笔筒旁');

  const tin=thread('pktTin','home','饭盒叠了三层，最上边那一小格留着',A,'2007-09-14 17:21',
    '上夜班，楼下的同事约我分菜，我带米饭，他带两样炒的。路上颠一下三层合一层。他说不如明天就带炒饭。顶上空出来一只浅盖，搁桌上能放什么？',{
      skin:'lemon',tags:'厂里 夜班饭盒 饭盒盖 打饭 夜宵 三层盒'});
  tin(B,'2007-09-14 17:46','能放一粒饭吗？我在画一个小东西，先看看它嘴巴得张多大。');
  tin('','2007-09-14 17:50','一粒也行，能放两百粒。我数到四十六的时候饭堂阿姨把我那勺又添满了。');
  tin(C,'2007-09-15 13:27','敲一敲，薄盖儿跟厚底的声不一样，拍雨打屋檐正好缺薄的。');
  tin('','2013-06-12 20:31','以前这个饭盒找到了，盖子没找着。箱底两根牙签，一根挑梅子，另一根上头贴着个小耳朵。');
  tin(B,'2014-04-08 21:18','你那两根签别丢。梅子那根照着我屏幕比，不大不小。另一根是我拿来量耳朵的。');
  tin('','2015-08-17 16:14','最上面那格终于有用。刚好放一把短柄的小勺子，盛半勺自己吃，再舀半勺给旁边的。');
  tin(Spoon,'2021-10-10 13:31','来雨棚收东西，缺口的饭盒盖是你的吗？上面一左一右两个点，有人拿它当眼睛。');

  const hole=thread('pktHole','home','帮我选，耳朵尖尖的好还是往下耷拉的好',B,'2007-09-15 22:08',
    '妹妹上周来雨棚等我下班，拿一张上机小票折了个兜，说雨天出门口袋得有个盖。我照着画了双口袋耳朵，左边朝上，右边歪了。',{
      skin:'pixel',tags:'软件作者 旧软件 雨兜 耳朵 小票 夜班'});
  hole(A,'2007-09-15 22:31','我选歪的。朝上的出门走一趟得端回来一耳朵水。');
  hole('','2007-09-15 22:42','好，那只就用来接水。另一只给它拿来藏东西。你上回量的饭粒，咱们先试三粒。');
  hole(C,'2007-09-16 09:56','雨棚底下真有两只兜。一只接漏水，一只悬空。你先过来把接水的倒了好吗？');
  hole('','2013-06-13 22:23','家里换桌子，拆下来的板上有两个小方块，是妹妹当年拿蓝圆珠笔替它圈的家。');
  hole('','2014-04-09 18:54','那时候软盘上画的俩耳朵还认得出。用缝衣针蘸墨水点的。笔写不动，墨太稠。');
  hole(A,'2015-08-14 23:08','它尾巴上那三道花纹我一看就认出来。你当初还画了四道，最后一道让我拿袖口蹭了。');
  hole('','2015-08-15 08:19','今天换一盏橘色的灯。以前在外头加班回家，家里留着的就是这盏，不知怎么，连打字都想轻一点。');

  const sound=thread('pktSound','home','小雨一把，大雨两把，别抓绿豆',C,'2007-09-19 19:03',
    '本来要在伞上录一阵雨。终于等着下了，楼下洗衣机甩得窗子跟着抖。拿簸箕试试黄豆，往布上一撒，跟雨打蓝棚差不离。',{
      skin:'star',tags:'拟音 逆光社 蓝雨棚 雨声 绿豆 黄豆 簸箕'});
  sound(Y,'2007-09-19 19:20','绿豆不是也行吗？我借了两斤。');
  sound('','2007-09-19 19:29','你家的泡上了。我这屋里热，明早把机器一挪，底下能炒盘豆芽。');
  sound(A,'2007-09-20 06:10','我的饭盒盖你用完赶紧还。上面那个小孔，我自己钻的，盖太紧了开饭的时候费劲。');
  sound('','2013-06-11 16:38','小库房从东头搬到西头，翻出一摞写着天气的带盒。风那盒里面是空的，晃一下觉得还挺贴切。');
  sound(M,'2014-04-04 12:17','找着了，风那盒给我拿去放旧胶片了。你要哪天的风？那个周末晴了两天。');
  sound('','2015-08-16 09:40','最近改录推窗。一扇窗推开，隔壁晾衣绳上的木头夹子顺着绳往下滑三个。我听一遍就想把衣服收回来。');
  sound(B,'2015-08-16 23:10','那一段能借我给小窗配个动作吗？夹子不用，耳朵都不够夹。');

  const first=thread('pktFirst','forum','雨棚的夜班，新来一个帮忙看饭盒的',B,'2007-09-22 20:34',
    '给轮班的人写了个小玩意儿，叫雨兜。柜台旁那台旧机开一个小窗，两只耳朵往屏幕上头一搁。它要是想吃，你正好也记起来开饭。想试的问我拿。',{
      board:'电脑互助',tags:'电子宠物 雨棚网吧 机房 桌面宠物 养成 雨兜 旧软件 2007 饭盒',
      detail:'吃一回记一回，爱玩的就让它接球。它看见窗户里亮灯，也会拿那几盏小灯排着玩。大家上的班不一样，谁半夜回来它跟谁玩，不催人。我要是五点才有空，就让它五点才见到我。',
      links:[['pktHole','画耳朵的时候'],['pktTin','饭盒搁这边']]});
  first(A,'2007-09-22 20:46','刚开窗。它管饭我管它，头一件事就撞车。我掀开盖子给它看，它把两只眼睛眯起来了。');
  first('','2007-09-22 21:03','它隔着屏幕闻不着。你看头顶上那张小图，按图递给它。梅子要放在饭团正中间。');
  first(G,'2007-09-22 22:57','头顶上那两粒红的也能给它？我们车间用这种珠子套绳头，拎起来正好一对。');
  first(A,'2007-09-22 23:12','樱桃！你先把眼镜擦一擦再来问。');
  first(C,'2007-09-23 14:56','要拍一场夜班回家，能借它在镜头里坐一会儿吗？窗外一片黑，画面上光剩演员的一副眼镜。');
  first('','2007-09-23 19:02','坐多久都行。先把手里的小球藏好，它瞧见了就想跳，坐都坐不住。');
  first(L,'2007-09-24 13:20','顺手把操作写一份给我们，机房里也有人想养。那盏灯我试着点了两下，亮成我家那排窗户。');
  first('','2007-09-25 22:19','写在半页纸上了，夹到你那本带孔的登记簿里。最下面还画了提手。',[['pktFold','下班时怎样收小窗']]);

  const fold=thread('pktFold','room','小程序说明页 · 临放假，要把口袋扣好',L,'2007-09-25 15:12',
    '雨兜的作者把半页纸送来，打了三个孔，最下面那个正好穿过图。我往里挪了一格重抄，别把我这个圆圈当成第四盏灯。',{
      board:'机房小册',tags:'雨兜 放假 电子宠物 下班 收口袋 收窝 休眠 小口袋 一轮 不计时',
      detail:'要走几天，点「放假」。先收枕头，再把小家伙装进右下角的蓝兜。兜口有枚扣子。回来点一下它，原先的饭、球和灯还在。关了多久，掀开就是上一回收好的那一格。就算没点放假也一样，没人在它不会自己走钟。',
      links:[['pktFirst','作者在雨棚发的小窗']]});
  fold(B,'2007-09-25 16:37','最下面是我画的兜扣，打孔之后跟真的一模一样。小窗里靠右，有一道斜的白线。');
  fold(C,'2007-09-25 17:11','第一回我照着图在纸上摁。你把背后的订书钉起一下，手指头顶得生疼。');
  fold('','2007-09-25 17:45','换棉线穿了。大伙儿要领回家，用柜台的海绿色盘做一份，连小窗和当时那一格一起装。');
  fold(A,'2007-09-26 07:57','那我把夜里画的灯留下。就开两盏，左头一盏右头一盏，跟值夜班的楼一样。');
  fold(B,'2007-09-26 12:21','好。接班的同事把中间那间也点亮了。她说三个人一起上夜班，怎么能少一个。');
  fold(M,'2007-09-30 14:53','画外雨那本给我带一份，今天去柜台拍最后一段，开关小窗的动作还缺两下。');
  fold('','2007-09-30 15:32','我交给保管钥匙的了，借完别把半张纸留下。上回只还了绳子。');

  const lost=thread('pktLost','forum','放了七天假，谁看见我的电子宠物了',A,'2007-10-08 18:42',
    '回来上晚班，小窝空了，饭盒也盖上了。上个月天天喂它，放假前赶车，最后一顿就没顾上。它是不是饿跑了？窗口还在，外头照样下着小雨。',{
      board:'电脑互助',tags:'电子宠物跑了 放假 饿跑 饿走 雨棚网吧 小宠物 桌面 2007 旧游戏 雨兜',
      links:[['pktFirst','第一次见它是在这里'],['pktTin','夜班带饭的人']]});
  lost(G,'2007-10-08 21:55','你看床底下。今天我在我那张床下面掏出来三双手套，六个右手。');
  lost('','2007-10-08 22:02','就两条腿，底下是实心的。起先还剩四个脚印，我动了一下鼠标，印子也没了。');
  lost(C,'2007-10-09 09:16','我走的时候有人在替你收东西。镜头里看见枕头嗖一下飞到屏幕右边去了，当时还乐呢。');
  lost('','2007-10-09 18:51','我午休又去了。柜台那台机子已经搬去修，底下还有个一动不动的小窗口，我昨晚没敢关。');
  lost(B,'2007-10-10 00:24','我写的时候压根没画过它往门外走的样子。你们临走点没点放假？那时候枕头先进兜。',[['pktFold','纸上画了个扣子']]);
  lost('','2007-10-10 06:36','我赶车的时候片子还在拍。以前它睡觉我能看见两只耳朵，就这回耳朵也没剩。');
  lost(K,'2007-10-24 17:46','刚来没几天，柜台账上九月底借出去一份「绿壳，兜耳」。有没有人记得借去干什么了？');
  lost('','2007-10-24 19:12','要是拿回来看见它，告诉它我也买了个有兜的围裙。上班能带上它了。');
  lost(C,'2013-06-12 21:16','新消息，我找到了当时拍的几秒。你们来看它抱着什么往右挪。',[['pktTrack','片尾前面，慢慢翻一次']]);

  const track=thread('pktTrack','dv','夜班短片翻出来了，枕头自己往右走',C,'2013-06-12 17:02',
    '六年前拍《交班》，片尾没用的几格夹在试音那一段。收场时小屏幕一闪，台上的小东西把枕头抱走了。我把那几格描到一起，最右下边原先是一块蓝的。',{
      tags:'交班 夜班短片 雨棚 逆光社 片尾 放假 抱枕头 右下角 小窗口 蓝兜',
      detail:'场记本写着 2007 年 9 月 30 日。演员背起书包，柜台那位替她点「放假」。镜头往下歪了一下，拍到收走的枕头和小耳朵。再往后只听见咔嗒一声，接着下雨。拍谁的手、谁先回家，下头都没记。',
      links:[['pktLost','当年那个人还在问'],['pktSound','放天气的架子']]});
  track(M,'2013-06-12 17:24','右边先动了一下，小的白的先过去。后面那块黄的，是不是它背上那一截？');
  track('','2013-06-12 17:32','我放到最后，白色变成扣子中间那道亮边。小家伙进门还把枕头当门闩。');
  track(Y,'2013-06-12 18:03','咔嗒是配的。镜头停了很久才借到能打出这个响动的东西，收音那天我在，手里拿着两筐豆子。');
  track(A,'2013-06-12 21:12','枕头我认得。半边给它咬黄了。我站门口看人背着包往外走，怎么就没往窗角上多瞧一眼。');
  track(B,'2013-06-12 22:16','蓝的往上鼓一小块，那就是兜。小程序我还能重写一份。要找回你画的那盏灯，得找一找绿壳盘。');
  track('','2013-06-13 09:39','谁记得盒子里放的什么？我找齐了雨打铁皮、雨打伞布，缺的是先响那一下。');
  track(Y,'2014-04-04 10:13','有人接着找声儿？放雨声那盒，除了带子塞了个方的东西。你先别急着甩。',[['pktCase','翻过布衬再看']] );

  const box=thread('pktCase','dv','雨声的盒子里，还垫着一层没缝死的绒布',Y,'2014-04-04 09:14',
    '《交班》的纸盒里一盘小带、一把空纸袋。晃一下，底下好像还有东西。画外雨说当年窗户合上的那一声配了十几遍，最后还是借柜台上的东西弹出来的。',{
      tags:'旧软件 雨棚网吧 拟音 软盘 绿盘 雨声 交班 道具 电子宠物 这里没有盘',
      detail:'逆光社道具箱　／　雨打棚布。清点附记，侧边贴有一张借条，原写「绿壳，兜耳，内有小窗一份」。拍关窗的响，借它金属挡片弹回那一下。录完把盘塞回衬布，等柜台下次来领。借条上只有经手人的章，领回去那一格还空着。',
      links:[['pktTrack','合上过一次的小窗口'],['pktSound','谁的盒子上写着雨声']]});
  box(C,'2014-04-04 10:17','这个口是我留的。赶后面一场，担心铁片在盒里撞坏了小带，用舞台上剩的布给它做了个夹层。');
  box('','2014-04-04 10:28','你怎么连线都用一样的颜色？我顺着摸了两回，还以为是个没车好的毛边。');
  box(C,'2014-04-04 11:02','那天借针的人留了两种线，一种蓝的，一种更蓝的。');
  box(M,'2014-04-04 13:25','取出来先照一张两面的。我在当年那段画面上看见两个歪歪的耳朵，想对一下朝向。');
  box(A,'2014-04-04 19:11','别急着拿它配音！上回我往那里面装过一个饭盒，连桌上的两根签都在。');
  box('','2014-04-05 08:32','交到资料室了，连盒带纸一块送过去，签收人给我打了两份条。',[['pktShell','软盘正反 · 取出来时的样子']]);
  box(K,'2015-08-18 17:06','我那只拆空的音箱里也有张盘，纸条写的正相反。找小家伙的各位，这边是暖壶桌。',[['arcKey-4','罩子后头那张纸']] );

  const shell=thread('pktShell','pic','雨声盒底的绿壳，右耳朵歪了',M,'2014-04-05 08:16',
    '早晨在门口把它抬起来对着白墙照了两面。正面两只耳朵，背面贴张手画的米粒。壳上还有一小截线，我拿镊子夹开，下面的字才露出来。',{
      tags:'软盘 绿壳盘 海绿色 右耳朵 兜耳 电子宠物 程序备份 盘片',
      detail:'图床存图 · 绿壳已交资料室。纸签写「雨兜，柜台留一份，九月三十日」。交接条只说是拟音借走，没写最后一回关窗是谁按的。右下角两个黑点是画上去的米粒，朝右那一只耳朵尖弯了一下。',
      links:[['pktCase','道具盒的夹层'],['pktHole','两只耳朵谁想的']]});
  shell(B,'2014-04-05 09:03','圆圈底下那条线是我顺手试的墨，渗到背面把米粒也染黑了。');
  shell(A,'2014-04-05 09:47','我的字，九那个拐弯一直能拐到下面一行。那天叫我出门补拍两步路，盘留在台上。');
  shell('','2014-04-05 11:42','冲出来才看清，耳朵旁边还有一颗小扣子，打了个斜十字。');
  shell(C,'2014-04-05 16:13','是这张。那一晚我跑回去还东西，店里的人已经走了，第二天又把带盒搁回了架子。');
  shell(B,'2014-04-09 19:12','柜台那台旧机已经修过好几轮了，先找个地方把这张盘里当年的打包另留一份。');
  shell(L,'2014-04-10 12:17','交过来了，原件连盒子放二楼左柜。等试读出字再来。');
  shell(A,'2014-12-19 20:20','今晚突然有好几个人来问我，那个高分榜下头是不是垫着这张。我家的饭还没盛好，谁能替我去说一声。');

  const list=thread('pktList','room','三格借盘簿 · 一张是配对，一张带了只小东西',L,'2014-12-20 11:06',
    '夜校旧物按来处各占一格。有一格写的是待找，先别把别的盘按进去。昨晚有人说自己见过发黄的图，角上带个锁。我们登在第一格，等原主来认。',{
      board:'机房旧物',tags:'软盘 夜校 借盘簿 旧软件 雨棚网吧 电子宠物 放反的小锁 海绿色 米粒 拟音',
      detail:'第一格，暖壶桌，鼠标课的图，空格帽保管。第二格，晚班认色练习，橘色壳，标签一排色块。第三格，逆光社还回，绿壳，米粒和兜耳，贴有九月三十日的字样。抄本可上机，原盘收好。',
      links:[['pktShell','第三格上交时的照片'],['pktFold','登记簿里夹着的半页'],['arcRule','那桌配对怎么练']]});
  list(N,'2014-12-20 11:19','我说的图就是台灯隔壁那张，画得像那种软盘。要排队看的话我排头一个。');
  list(K,'2014-12-20 12:05','地方我记起来了，音箱还没翻出来。当初赶着把配对那桌交给老师，连小锁都画反了。');
  list(G,'2014-12-20 19:24','橘壳我用过。拣出三个颜色一样的，才许我把箱子贴封条。我倒闭着眼都能找到胶布端头。');
  list(B,'2014-12-21 08:43','第三格里两个文件都能读。一个是我画的屋子，一个是有人听见下班铃时收进去的那只。先把后一份也拷下来。');
  list('','2014-12-21 09:12','抄好了。给饭盒盖装一份，原件照旧放回二楼。');
  list(A,'2014-12-21 12:35','看到半张床我就认得了。我妈过来看看，说七年过去床还铺得这么窄。');
  list(K,'2015-08-18 16:53','第一格今天可以消掉待找两个字。旧盘里就一桌，别把找宠物的又领到那边去了。',[['arcRule-6','这边是小锁画反的']] );
  list('','2015-08-19 11:12','第三格的小窗也装好了。坐下之前看清楚，椅子上有张写着「已有人」的纸，给它留的。',[['pktPlay','看一眼那张床']]);

  const lesson=thread('pktLesson','dv','给小耳朵补动作，接球得蹲下去一点',C,'2015-08-14 14:43',
    '帮扣子眼把小窗搬到网页。旧画里一粒饭从天上掉下来，它踮两下脚居然就变成圆的了。玩球那段，拿自己当样子比了一晚上，总算弄明白它为什么要先蹲。',{
      tags:'电子宠物 雨兜 蹲下 接球 喂食 哄睡 小动作 旧动画',
      detail:'饭盒打开，认它头上的小图。扔球，先找天花板底下那颗条纹球，左右挪到球下边再伸手。困了就照梦里那排小窗点灯，多点一盏容易把值班的人叫醒。每一样练成两回，长出来的本领就留在身上。',
      links:[['pktTrack','当初怎么收的窝'],['pktFirst','谁想出这么个看饭盒的家伙']]});
  lesson(A,'2015-08-14 15:19','肚子是圆的，想弯腰得往下蹲。白天我替它试了几次，车间里的人把我当成在找螺丝。');
  lesson(B,'2015-08-14 17:48','老画里少了一只前爪，擦掉的。我见它每回捞饭都捞着一只自己的脚。');
  lesson('','2015-08-14 18:26','重新添好了，抓饭团的时候两个爪子往中间挤，接球就往上够。');
  lesson(Y,'2015-08-14 20:34','上回那个左边亮、中间黑的梦能不能留？我们家睡觉就是那个样子，客厅灯坏了一年。');
  lesson('','2015-08-14 21:42','还有后头一格，左头和中间一起亮。要是肯练两回，睡帽上会多出颗星。');
  lesson(M,'2015-08-15 08:57','窗台那三块位置我试了一下，球在左边的时候我替它跑去右边了。它蹲下来往左看，怪不好意思的。');
  lesson('','2015-08-16 09:14','别急。它不等秒针，就等你。听见下班铃就把窗口收着，球悬在半空也没关系。');

  const play=thread('pktPlay','room','雨兜 · 夜班窗台上的电子宠物',B,'2015-08-19 10:56',
    '饭盒盖认出那对耳朵了。我把当初那一小格也搬回来，从借盘簿里挑对一张，试试放完假怎么叫它回来。没来上班的日子，它都替你存着。',{
      board:'机房游艺',tags:'雨兜 雨豆 雨斗 电子宠物 软盘宠物 电子宠物雨兜 电子宠勿 电子宠物机 电子宠物游戏 电子宠物养成 电子宠悟 电子宠物养成游戏 电子宠物小游戏 电子宠物跑了 口袋宠物 桌面宠物 宠物养成 宠物游戏 喂宠物 养宠物 领养宠物 旧软件 网吧 软盘 雨棚网吧 小游戏 接球 养成 兜耳 机房游戏 放假 饿跑 夜班窗台',
      detail:'不用看钟。喂对、接住、哄好，各自记在小本上。它长开以后，把喜欢的一身穿好，送到饭盒旁。想换一身，原来那几套也留在。值班间歇可以暂停，关掉这页也行。',
      links:[['pktList','先认一认三张盘'],['pktFold','右下角有什么'],['pktLesson','三种小本领'],['pktLost','最早找它的人']]});
  play(A,'2015-08-19 11:24','回来了。先是兜口一抖，我还以为它伸了个懒腰。后来才看清是往外扔枕头。');
  play('','2015-08-19 11:36','上回说床窄的同学来量一量，我把它往两边放开了各两格。');
  play(C,'2015-08-19 13:12','我家那只接成两回，带着只小哨。要它吹吹给我录一段，嘴巴张了，屋子里一点儿响都没有。');
  play('','2015-08-19 13:57','那是画上去的哨。你拿它当样子，自己找东西配一声吧。');
  play(Spoon,'2015-08-19 21:45','我把饭团送错一回，它冲我把爪子摊开，好像我少给它找钱。');
  play(A,'2015-08-20 06:18','让它给你盛一次汤。勺柄比我那把长，舀下来还能替你撇掉两颗葱。');
  play('','2015-08-20 12:26','小屋的窗台收拾好了。饭盒旁边摆哪一样，归临走那位选。',[['pktTin','看它住进去没有']]);
  play(K,'2021-10-10 16:14','雨棚钥匙送走了，来关最后一扇窗。关到半截看见一只爪子出来扒住窗台，我又把它推开了。',[['arcKey-4','原来柜台上的音箱']] );

  add('pktHole','pktFirst','小窗口交给了夜班的人');
  add('pktTin','pktPlay','带一只回来，跟我挤一层');
  add('pktSound','pktCase','那只夹层里装了什么');
  add('pktFirst','pktLost','长假一过，有人来找它');
  add('pktLost','pktPlay','当年的小窗，从上次收摊开始');
  add('pktTrack','pktLesson','抱枕头以外，又补了几格动作');
  add('pktShell','pktList','照着两只耳朵对一对借盘簿');
  add('pktCase','pktPlay','去找躲进兜里的小家伙');
  add('pktFold','pktPlay','到小窗认一认蓝兜');
  add('pktLesson','pktPlay','我来试一试接条纹球');
  add('pktShell','pktPlay','把认出来的盘放进机房小窗');

  const W=304,H=168;
  const ink='#261d41',night='#353056',purple='#63548e',orchid='#a38ada',sky='#80bfdc',glass='#b8ede2',
    teal='#318b92',sea='#47c4b5',pine='#245169',cream='#fff4d3',lemon='#ffd97c',gold='#f8ae52',ochre='#c87446',
    red='#df5351',peach='#ff9580',brown='#724054',wine='#9e4650',milk='#fffceb';
  function path(g,p,color,k=1){
    for(let i=2;i<p.length;i+=2)g.line(p[i-2],p[i-1],p[i],p[i+1],color,k)
  }
  function shape(g,p,c,e=ink){
    g.poly(c,p);path(g,[...p,p[0],p[1]],e)
  }
  function ring(g,x,y,r,h,c,e=ink){
    g.dot(x,y,r,h,e);g.dot(x,y,r-1,h-1,c)
  }
  function rect(g,x,y,w,h,c,e=ink){
    g.box(x,y,w,h,e);g.box(x+1,y+1,w-2,h-2,c)
  }
  function sparkle(g,x,y,c=cream){
    shape(g,[x,y-7,x+2,y-2,x+7,y,x+2,y+2,x,y+7,x-2,y+2,x-7,y,x-2,y-2],c,brown)
  }
  function smallStar(g,x,y,c=lemon){
    shape(g,[x,y-6,x+2,y-2,x+6,y-1,x+3,y+2,x+4,y+6,x,y+4,x-4,y+6,x-3,y+2,x-6,y-1,x-2,y-2],c,brown);
    g.box(x-1,y-2,2,2,cream)
  }
  function heart(g,x,y){
    shape(g,[x-7,y-4,x-4,y-7,x,y-4,x+4,y-7,x+7,y-4,x+7,y,x,y+7,x-7,y],red,cream);
    g.box(x-5,y-4,3,2,peach)
  }
  function spoon(g,x,y){
    g.line(x-3,y+4,x+8,y-10,ink,4);g.line(x-2,y+5,x+9,y-9,sky,2);
    ring(g,x-4,y+4,6,5,sky);g.dot(x-5,y+3,4,2,glass);g.line(x-6,y+3,x-3,y+1,cream)
  }
  function food(g,n,x,y){
    if(n===0){
      shape(g,[x-11,y+5,x-4,y-9,x-1,y-11,x+3,y-10,x+11,y+4,x+10,y+9,x-9,y+9],milk);
      g.box(x-7,y+5,15,4,lemon);g.box(x-5,y+3,10,7,pine);g.box(x-4,y+4,2,4,greenTint);
      g.dot(x,y-2,3,3,red);g.pt(x-1,y-3,peach)
    }else if(n===1){
      path(g,[x-6,y+3,x-4,y-4,x+2,y-10,x+6,y+1],pine,2);
      shape(g,[x+2,y-8,x+7,y-11,x+12,y-11,x+10,y-7,x+5,y-6],sea,pine);
      for(const i of [-1,1]){ring(g,x+i*6,y+i+4,6,6,red);g.dot(x+i*6-1,y+i+2,2,1,cream)}
    }else{
      ring(g,x,y+1,12,9,ochre);ring(g,x,y-2,12,8,gold,brown);g.dot(x,y-3,9,5,lemon);
      for(let i=0;i<7;i++)g.line(x-7+i*2,y-4+i%3,x-6+i*2,y-3+i%3,ochre);
      g.line(x-5,y-7,x+4,y-7,cream)
    }
  }
  const greenTint='#398783';
  function ball(g,x,y,r=10){
    ring(g,x,y,r,r,cream);
    g.dot(x,y-1,r-2,r-2,red);g.dot(x-2,y-3,r-5,r-5,peach);
    path(g,[x-r+2,y-2,x-2,y+2,x+r-3,y+3],cream,2);
    g.box(x-5,y-5,3,2,milk)
  }
  function pair(g,x,y){
    g.line(x-7,y-3,x-10,y-11,ink,3);g.line(x-10,y-10,x-6,y-7,teal,2);
    path(g,[x+4,y-4,x+9,y-8,x+12,y-4],ink,3);
    ring(g,x,y,9,7,lemon);g.box(x-4,y-2,2,3,ink);g.box(x+3,y-2,2,3,ink);g.box(x-1,y+2,3,1,brown)
  }
  function floppy(g,x,y,n,flip=false){
    const c=[purple,ochre,teal][n],a=[orchid,gold,sea][n];
    shape(g,flip?[x+7,y,x+67,y,x+69,y+2,x+69,y+72,x,y+72,x,y+7]:[x+2,y,x+62,y,x+69,y+7,x+69,y+72,x,y+72,x,y+2],c);
    g.box(x+(flip?8:2),y+2,60,2,a);g.box(x+2,y+(flip?8:3),2,flip?61:66,a);
    if(flip){
      ring(g,x+34,y+33,17,17,sky);ring(g,x+34,y+33,11,11,cream);
      rect(g,x+31,y+29,7,8,night);g.box(x+20,y+31,3,7,ink);
      rect(g,x+8,y+55,51,12,cream);
      g.dot(x+29,y+61,2,1,ink);g.dot(x+38,y+61,2,1,ink);
      g.box(x+47,y+32,3,6,night);g.box(x+62,y+63,5,5,ink);
      return
    }
    rect(g,x+13,y,42,22,'#898fae');g.box(x+15,y+1,25,19,'#d0d3c9');g.box(x+21,y+4,8,14,night);
    g.box(x+39,y+2,2,17,cream);g.box(x+49,y+4,3,14,night);
    rect(g,x+8,y+28,53,42,cream);g.box(x+9,y+29,51,5,a);
    for(let j=0;j<3;j++)g.box(x+11,y+42+j*10,46,1,'#dabdac');
    if(n===0){
      ring(g,x+34,y+53,7,9,purple);g.dot(x+34,y+53,4,6,cream);
      rect(g,x+24,y+40,21,13,purple);g.box(x+33,y+44,3,5,lemon)
    }
    if(n===1)for(let i=0;i<3;i++)rect(g,x+14+i*15,y+42,12,16,[red,teal,gold][i]);
    if(n===2){pair(g,x+33,y+51);g.line(x+45,y+39,x+49,y+43,ink);g.line(x+45,y+43,x+49,y+39,ink)}
    for(const i of [x+3,x+63])g.box(i,y+62,4,6,ink)
  }
  Q.portrait('蓝边饭盒盖',g=>{
    rect(g,3,6,26,22,teal);rect(g,5,8,22,17,cream,sky);
    rect(g,10,12,12,5,night);g.box(11,13,10,2,sky);g.dot(23,21,2,2,teal);
  });
  Q.portrait('梅子饭团签',g=>{g.line(8,29,22,4,brown,2);food(g,0,15,17);g.star(6,6,cream)});
  Q.portrait('兜里一把汤勺',g=>{
    rect(g,3,11,26,18,red);spoon(g,16,15);shape(g,[4,17,15,20,27,17,27,28,4,28],peach);
    for(let x=6;x<26;x+=5)g.box(x,23,3,1,cream)
  });
  Q.portrait('扣眼线穿针',g=>{
    ring(g,11,20,9,9,sea);ring(g,11,20,7,7,glass,teal);
    for(const x of [8,13])for(const y of [18,22])g.dot(x,y,1,1,night);
    g.line(5,27,26,5,night,2);g.line(6,27,27,5,cream);ring(g,25,6,3,3,sky);
    path(g,[25,6,18,3,10,4,5,9],wine)
  });
  Q.portrait('海绿盘角的双耳',g=>{
    rect(g,2,3,28,26,teal);rect(g,4,5,24,22,cream);pair(g,15,18);g.box(6,25,20,1,red)
  });
  Q.portrait('橘灯小窗口',g=>{
    rect(g,3,5,26,22,brown);rect(g,5,7,22,18,peach);g.box(6,14,19,10,lemon);
    g.box(15,6,2,20,brown);g.box(4,11,23,2,ink);g.box(1,25,30,3,cream);g.star(22,16,cream)
  });
  Q.portrait('簸箕里的豆子',g=>{
    shape(g,[2,16,17,6,30,13,15,28,3,22],ochre);shape(g,[3,16,17,8,27,13,14,24],gold);
    for(let i=0;i<7;i++)ring(g,8+i*7%14,12+i*5%9,3,2,lemon,brown)
  });
  Q.portrait('雨声带盒',g=>{
    rect(g,1,5,30,23,purple);rect(g,4,8,24,16,sky);
    for(const x of [10,22])ring(g,x,15,4,4,night);
    for(const x of [4,12,22,29])g.line(x,2,x-3,7,cream);
    g.box(10,22,12,2,glass)
  });
  Q.portrait('半扇浮起来的窗',g=>{
    rect(g,2,5,28,22,night);g.box(4,7,23,16,purple);smallStar(g,19,15);
    shape(g,[4,7,13,3,13,21,4,24],sky);g.line(6,8,11,6,cream);g.line(7,22,12,20,teal);g.box(2,25,28,3,cream)
  });

  function disks(c,pick){
    const g=art(c,W,H),{box,line}=g;
    g.grad(0,H,'#303152','#635180','#92778b');
    for(let i=0;i<9;i++)line(0,20+i*19,W,18+i*19,'#9d8fb34d');
    for(let i=0;i<3;i++){
      const x=12+i*96;
      rect(g,x,29,87,110,'#372947');
      if(i===pick){
        rect(g,x,24,87,116,lemon);rect(g,x+3,27,81,110,pine,cream);
        shape(g,[x+34,8,x+51,8,x+43,19],lemon);
      }
      floppy(g,x+9,38,i);
      rect(g,x+11,117,64,12,cream);
      for(let j=0;j<i+1;j++)box(x+40-i*5+j*10,120,6,6,[purple,red,teal][i])
    }
    rect(g,0,144,W,23,wine);box(1,146,W-2,3,peach);
    for(let i=0;i<3;i++)rect(g,40+i*96,153,29,7,lemon)
  }
  function found(c,unfolded,reverse){
    const g=art(c,W,H),{box,line,dot}=g;
    g.grad(0,H,'#694257','#ad685a','#e8a06f');
    for(let i=0;i<80;i++)box(i*31%W,i*43%H,i%28+3,1,'#feba7552');
    rect(g,20,12,264,144,ochre);rect(g,24,16,256,136,lemon,brown);rect(g,30,22,244,123,night);
    for(let j=0;j<23;j++)line(32,25+5*j,269,25+5*j,purple);
    rect(g,36,39,112,82,'#302640');rect(g,40,42,104,69,cream);rect(g,43,46,98,29,sea);
    for(let i=0;i<14;i++)box(48+i*6,51,3,18-i%5*3,pine);
    for(const x of [66,117]){
      ring(g,x,87,18,18,night);ring(g,x,87,11,11,sky);ring(g,x,87,5,5,night)
    }
    box(82,83,19,9,night);
    if(unfolded){
      floppy(g,173,37,2,reverse);
      shape(g,[155,112,255,112,267,139,147,139],pine);line(156,115,253,115,glass)
    }else{
      shape(g,[151,32,254,32,268,139,154,139],pine);
      for(let j=0;j<20;j++)line(154+j*5,35,158+j*5,135,teal);
      for(let i=0;i<19;i++)box(157+i*5,39,3,1,cream);
      shape(g,[221,32,254,32,255,53],sea);line(226,34,253,48,glass)
    }
    for(let j=0;j<3;j++){rect(g,56+j*14,122,10,11,glass);dot(61+j*14,127,2,2,teal)}
    for(const x of [25,278])for(const y of [17,150])ring(g,x,y,3,3,cream)
  }
  // 固定的雨棚、楼灯和木窗只画一遍。每帧另画落雨、耳尖、爪子和正在玩的东西。
  let background;
  function backdrop(){
    if(background)return background;
    const g=art(null,W,H),{dot,box,line,wire,star}=g;
    const bands=['#33366a','#474382','#594f95','#7255a3','#8b62b3','#ab6abc','#d37bad','#ed8e9e','#ffac89','#ffcb93'];
    for(let i=0;i<10;i++){
      box(0,i*10,W,10,bands[i]);
      if(i)for(let j=0;j<43;j++)box(j*71%W,i*10-j%3,3,1,bands[i])
    }
    for(let i=0;i<69;i++){
      const x=i*47%W,y=i*19%63;
      if(i%15===0)star(x,y,lemon);else g.pt(x,y,cream)
    }
    dot(234,52,18,18,'#ffce8766');dot(234,52,14,14,lemon);dot(234,51,12,12,cream);
    for(const [x,y] of [[34,42],[143,54],[256,75]]){
      for(let n=0;n<7;n++)dot(x+n*6,y+Math.abs(4-n),6+n%4,3+n%4,'#f4a9ad');
      box(x-9,y+7,70,2,'#ffc5ad')
    }
    for(let i=0;i<19;i++){
      const x=i*17,y=58+i*43%32;
      box(x,y,16,56,'#67517b');box(x+1,y,15,1,'#cf8494');box(x+3,y-4,5,4,'#906084');
      for(let j=0;j<6;j++)box(x+3+j%2*7,y+4+Math.floor(j/2)*6,4,3,(i+j)%2?'#df9796':'#ffcf94')
    }
    for(let i=0;i<12;i++){
      const x=i*28,y=75+i*7%30;
      rect(g,x-4,y,28,47,'#3d395e',night);
      for(let j=0;j<12;j++)box(x+1+j%3*7,y+6+Math.floor(j/3)*8,4,4,[lemon,purple,peach,night][(i+j*7)%4])
    }
    wire(0,14,300,4,35,night);wire(0,24,304,3,36,night);box(39,19,4,96,night);box(30,26,21,3,ink);
    rect(g,0,0,W,13,night);box(4,4,W-8,5,pine);
    for(let i=0;i<16;i++){
      const x=i*20;
      dot(x,11,11,7,night);dot(x,10,10,6,i%2?teal:pine);box(x-9,4,18,8,i%2?sky:teal);box(x-8,8,15,1,glass)
    }
    for(const x of [0,W-18]){
      rect(g,x,0,18,121,brown);box(x+5,2,3,116,ochre);box(x+11,2,4,116,wine)
    }
    rect(g,0,114,W,54,brown);box(0,115,W,4,ochre);box(0,120,W,32,'#c1785e');
    for(let j=0;j<77;j++)box(j*53%W,122+j*17%30,j%17+3,1,j%3?'#bd6258':'#e69c71');
    line(0,153,W,153,ink);box(0,154,W,3,peach);
    for(let x=4;x<W;x+=19)box(x,160,10,2,wine);
    rect(g,8,82,52,53,night);rect(g,12,86,44,45,pine);
    for(let x=15;x<53;x+=6)box(x,89,2,21,sky);box(15,113,37,14,ink);
    for(let i=0;i<6;i++)box(17+i*6,118-i%2*2,3,5+i%2*2,i%2?red:lemon);
    rect(g,246,80,54,49,night);rect(g,251,84,44,35,teal);
    ring(g,273,101,15,15,pine);ring(g,273,101,10,10,night);ring(g,273,101,5,5,purple);
    box(256,122,16,3,peach);box(285,122,6,3,lemon);
    background=g.c;return background
  }
  function pouch(g,closed=false,shine=false){
    const {box,line}=g;
    shape(g,[237,114,294,114,294,151,285,159,248,159,237,151],pine);
    shape(g,[239,118,292,118,292,148,284,156,249,156,239,148],teal);
    for(let i=0;i<9;i++)box(245+i*5,151,3,1,glass);
    if(closed){
      shape(g,[235,112,293,112,294,124,271,137,261,137,235,124],sky);
      line(238,114,291,114,glass);ring(g,266,131,8,8,gold);ring(g,266,131,6,6,lemon,brown);
      line(263,133,268,128,milk,2);g.pt(264,129,brown);g.pt(268,133,brown);
      if(shine){g.star(275,124,cream,3);g.star(254,138,lemon)}
    }else{
      rect(g,237,112,57,12,sky);box(240,114,51,5,night);
      ring(g,266,134,5,5,lemon,brown);line(264,135,267,132,cream)
    }
  }
  function pillow(g,x,y){
    ring(g,x,y+4,30,9,sky);ring(g,x,y,31,9,cream);
    for(let i=-4;i<=4;i++)g.box(x+i*6,y-1,3,3,i%2?peach:gold);
    g.line(x-20,y+5,x+20,y+5,peach)
  }
  function cap(g,x,y,style){
    if(style===0){
      for(const d of [-1,0,1])ring(g,x+d*10,y-8+(d?0:-5),10,10,cream);
      g.box(x-16,y-9,33,9,cream);rect(g,x-16,y-2,33,7,glass);
      g.line(x-14,y+2,x+14,y+2,sky);g.line(x-8,y-8,x-7,y-4,lemon);g.line(x+7,y-8,x+6,y-4,lemon)
    }else if(style===1){
      shape(g,[x-15,y+1,x-11,y-7,x+15,y-9,x+19,y-3,x+26,y+3,x-12,y+5],red);
      g.line(x-7,y-5,x+13,y-7,peach);g.line(x-9,y+3,x+22,y+1,lemon,2);g.star(x+2,y-1,cream,3)
    }else if(style===2){
      shape(g,[x-16,y+2,x-11,y-10,x-2,y-18,x+13,y-20,x+26,y-11,x+30,y,x+18,y-7,x+14,y+4],purple);
      g.line(x-8,y-10,x,y-16,orchid,2);rect(g,x-18,y-2,35,7,glass);
      g.star(x+6,y-10,lemon,3);ring(g,x+30,y+1,6,6,cream)
    }else if(style===3){
      shape(g,[x-18,y-11,x-10,y-7,x-7,y-15,x,y-7,x+8,y-16,x+13,y-7,x+20,y-12,x+14,y+4,x-13,y+4],lemon);
      for(let i=0;i<3;i++)ring(g,x-8+i*8,y-2,3,3,[red,teal,purple][i]);
      g.line(x-13,y+2,x+14,y+2,gold)
    }
  }
  function animal(g,x,base,t,stage,wear,pose,lift=0){
    const {box,dot,line,star}=g;
    const scale=[.7,.86,1][stage],J=Math.round;
    const breath=J(Math.sin(t*.24)*1.5),wiggle=J(Math.sin(t*.31)*2),snooze=pose==='sleep';
    const ground=base-J(lift);
    const y=ground-J((snooze?40:51)*scale)+breath+(pose==='wait'?4:0);
    dot(x,base,39,7,'#40223f65');
    const {ctx}=g;ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    // 尾巴从腰后绕回来，领结和小兜跟着呼吸起落。
    const T=20+wiggle*2;
    line(24,34,50,T,ink,7);line(25,35,51,T+1,gold,5);
    ring(g,48,T,14,14,ochre);dot(47,T-2,12,11,lemon);
    for(let i=0;i<3;i++)line(39+i*6,T-6+i%2*2,42+i*6,T+5+i%2*2,ochre,2);
    star(54,T-6,cream);
    for(let d of [-1,1]){
      ring(g,18*d,44,11,7,ochre);dot(18*d,42,9,4,gold);
      box(18*d-3,46,2,2,brown);box(18*d+1,46,2,2,brown)
    }
    ring(g,0,25,30,23,ochre);dot(0,22,28,21,gold);dot(0,28,20,16,cream);
    if(wear===0||wear===1){
      const a=wear===0?red:sea;
      shape(g,[-23,15,23,15,20,21,12,22,2,32,-12,23,-20,23],a);
      if(wear===1){rect(g,-5,27,11,7,sky);box(5,27,5,3,lemon);dot(0,30,1,1,ink)}
      else{line(-13,21,-2,26,peach,2);box(-8,30,16,8,red);box(-6,31,12,2,cream)}
    }else{
      shape(g,[-11,27,11,27,11,35,6,40,-6,40,-11,35],wear===2?purple:teal);
      box(-9,29,19,2,glass);ring(g,0,33,3,3,lemon,brown)
    }
    // 直耳接雨，右耳往下翻成一只软口袋。
    const s=wiggle+(pose==='joy'?3:0),e=snooze?8:0;
    shape(g,[-30,-13,-40,-32+e,-39,-47+s+e,-31,-56+s+e,-20,-53+s+e,-14,-41+e,-13,-20],ochre);
    shape(g,[-29,-16,-38,-33+e,-37,-46+s+e,-31,-53+s+e,-21,-50+s+e,-16,-39+e,-15,-20],gold,gold);
    shape(g,[-28,-19,-34,-33+e,-33,-44+s+e,-30,-48+s+e,-24,-45+s+e,-20,-36+e,-18,-20],peach,wine);
    line(-35,-42+s+e,-24,-48+s+e,glass,3);line(-38,-38+s+e,-34,-40+s+e,teal,3);
    shape(g,[12,-20,19,-40+e,29,-46-s+e,40,-44-s+e,48,-34-s+e,50,-21-s+e,46,-14-s+e,36,-16-s+e,26,-27+e,27,-11],ochre);
    shape(g,[16,-21,21,-38+e,29,-43-s+e,39,-42-s+e,44,-35-s+e,46,-27-s+e,34,-25+e,26,-31+e,23,-17],lemon,lemon);
    shape(g,[31,-31-s+e,47,-34-s+e,49,-22-s+e,44,-16-s+e,37,-18-s+e],sea);
    line(34,-29-s+e,45,-31-s+e,glass,2);dot(42,-24-s+e,2,2,cream);
    ring(g,0,-4,36,30,ochre);dot(0,-7,34,26,gold);
    dot(-5,-11,27,20,lemon);dot(0,1,32,21,lemon);
    for(let i=-1;i<2;i++)dot(9*i,-27+Math.abs(i)*2,3,6,ochre);
    for(const d of [-1,1]){
      dot(d*13,9,17,12,cream);
      dot(d*23,4,6,3,peach);line(d*22,3,d*23,5,red);g.pt(d*26,4,red);
      const u=14*d,v=-4+(pose==='wait'?-3:0),blink=t%57>=54;
      if(blink||snooze||pose==='joy'||pose==='eat'){
        const n=snooze?1:-1;
        path(g,[u-6,v,u-3,v+3*n,u+2,v+3*n,u+5,v],ink,2);
        if(snooze)line(u+d*5,v,u+d*8,v-2,ink)
      }else{
        dot(u,v,6,8,cream);dot(u,v,5,8,ink);dot(u,v+4,3,3,brown);
        box(u-3,v-5,4,4,milk);box(u+2,v+2,2,2,cream);
        line(u-4,v-8,u+3,v-8,ink)
      }
      line(u-3,-17,u+2,-18,brown);
      line(d*26,9,d*39,6,brown);line(d*27,12,d*38,14,brown)
    }
    dot(0,3,6,4,cream);shape(g,[-4,2,4,2,2,5,-1,5],wine);box(-2,2,2,1,peach);
    if(pose==='eat'||pose==='joy'||pose==='ask'){
      ring(g,0,11,6,5,wine);dot(0,13,3,2,peach)
    }else path(g,[-6,9,-4,11,-1,10,0,8,2,10,5,11,7,9],brown);
    cap(g,0,-31,wear);
    for(const d of [-1,1]){
      let a=27*d,h=27+wiggle*d;
      if(pose==='catch'){a=d*35;h=-13}
      if(pose==='joy'){a=37*d;h=7+wiggle}
      if(pose==='eat'){a=11*d;h=20}
      if(snooze){a=13*d;h=21}
      line(23*d-3,19,a-4,h-3,ink,8);line(23*d-2,20,a-3,h-2,gold,6);
      ring(g,a,h,9,8,gold);dot(a,h-2,7,5,lemon);
      if(pose==='catch'||pose==='joy'||pose==='ask'){
        dot(a,h+1,4,3,peach);for(let j=0;j<3;j++)dot(a-4+j*4,h-4,1,1,wine)
      }else{line(a-3,h+3,a-3,h+5,brown);line(a+1,h+3,a+1,h+5,brown)}
    }
    ctx.restore()
  }
  function moons(g,x,y,mask){
    rect(g,x,y,65,31,night,cream);
    for(let i=0;i<3;i++){
      const u=x+5+19*i,on=mask&(1<<i);
      rect(g,u,y+5,16,21,on?lemon:purple,ink);
      g.box(u+7,y+6,2,18,brown);g.box(u+1,y+12,14,2,brown);
      if(on)g.box(u+2,y+7,4,4,cream)
    }
  }
  const valid=(v,m=3,f=0)=>Number.isInteger(v)&&v>=0&&v<m?v:f;
  const dishes=['梅子饭团','两颗樱桃','南瓜饼'],places=['左边','中间','右边'];
  const skills=['小厨师','接球手','守梦员','彩虹班长'],modes=['喂点心','玩接球','哄睡觉'];
  const rewards=['一只盛到冒尖的小饭盒','一颗会在窗沿弹三下的条纹球','一盏会把星星照上墙的夜灯','一扇能挂住彩虹的雨棚窗'];
  const available=s=>[0,1,2,3].filter(i=>i<3?s.score[i]>=2:s.score.every(v=>v>=2));
  function load(){
    const x=S.guest?{}:(S.tasks.pkt||{});
    const v={stage:valid(x.stage,3),disk:valid(x.disk,3),score:[0,1,2].map(i=>valid(x.score?.[i],1000)),
      last:valid(x.last),mode:valid(x.mode,4,3),pos:valid(x.pos,3,1),mask:valid(x.mask,8),hat:valid(x.hat,4,-1),
      done:!!x.done,home:valid(x.home,4,-1),paused:!!x.paused,f:valid(x.f,2400),seq:valid(x.seq,4),
      pose:['back','eat','catch','sleep','pat'].includes(x.pose)?x.pose:'',phase:valid(x.phase,24),
      liner:!!x.liner,flip:!!x.flip,hint:typeof x.hint==='string'?x.hint:''};
    const looks=available(v);
    if(!looks.includes(v.hat))v.hat=looks.at(-1)??-1;
    if(!looks.includes(v.home))v.done=false;
    return v
  }
  const want=s=>s.score[0]%3;
  const landing=s=>[0,2,1][s.score[1]%3];
  const dream=s=>[5,3,6,2,4,1][s.score[2]%6];
  const names=['左','中','右'];
  const lit=mask=>names.filter((_,i)=>mask&(1<<i)).join('、')||'全暗';
  const level=s=>available(s).length?2:s.score.some(Boolean)?1:0;
  function reward(g,which,t){
    if(which===0){
      rect(g,18,121,49,20,pine);rect(g,17,116,51,15,sky);
      food(g,0,33,116);food(g,1,54,117);g.box(20,126,46,4,glass);spoon(g,65,105)
    }else if(which===1){
      ball(g,42,130-Math.round(20*Math.abs(Math.sin(t/6))));
      g.dot(42,142,13,2,brown)
    }else if(which===2){
      rect(g,29,121,16,17,night);rect(g,19,136,36,5,pine);
      ring(g,37,104,21,23,'#ffbf6977',lemon);smallStar(g,37,104,cream);
      for(let i=0;i<4;i++)g.star(28+i*10,60+i%2*12,cream,1+Math.round(1+Math.sin(t*.1+i)))
    }else if(which===3){
      for(let i=0;i<5;i++)for(let j=0;j<125;j++){
        const a=.18+j*.0224;
        g.box(150+Math.cos(a)*(125-i*5),93-Math.sin(a)*(77-i*4),5,5,[peach,lemon,sea,sky,orchid][i])
      }
      for(let i=0;i<6;i++)g.star(50+i*40,31+((i+2)*71)%38,milk,2)
    }
  }
  const lane=[80,152,224],plates=[89,152,215];
  function room(g,s,t,action='',f=30){
    const {box,line,dot,star}=g;
    g.ctx.drawImage(backdrop(),0,0);
    for(let i=0;i<46;i++){
      const y=18+(i*61+t*(i%2+2))%90,x=22+(i*41-Math.floor(y*.2)+270)%258;
      line(x,y,x-1,y+4,'#dbefff79')
    }
    for(let x=29;x<=275;x+=61)dot(x,19+(x+t)%23,1,2,'#c9e4f096');
    dot(151,139,90,13,night);dot(151,138,87,12,purple);dot(151,138,78,9,orchid);
    if(s.stage===1){
      rect(g,91,96,111,37,brown);rect(g,94,97,104,31,teal);rect(g,99,106,97,20,glass);
      for(let i=0;i<8;i++)box(103+i*12,109,4,13,sky);
      for(let i=0;i<3;i++){dot(189+i*14,134,3,2,brown);dot(190+i*14,130,2,1,brown)}
      pouch(g,true,true);return
    }
    const which=s.hat,play=s.mode,age=level(s);
    let x=play===1?lane[s.pos]:152,y=136;
    let pose=['ask','wait','sleep',''][play],jump=0;
    if(which>=0&&play===3&&!(which===1&&action==='catch'&&f<24))reward(g,which,t);
    pouch(g,false);
    if(play===0){
      ring(g,70,54,24,19,cream);dot(91,65,4,4,cream);dot(98,71,2,2,cream);
      food(g,want(s),70,54);
      for(const [i,u] of plates.entries()){dot(u,148,18,3,cream);food(g,i,u,140)}
    }
    if(play===1){
      for(const [i,u] of lane.entries()){
        rect(g,u-24,140,49,9,i===s.pos?lemon:purple);
        for(let j=0;j<=i;j++)box(u-i*4+j*8,143,3,3,ink)
      }
      const a=lane[landing(s)];
      for(let v=48;v<123;v+=10)box(a,v,2,4,cream);
      ball(g,a,15+Math.round(2*Math.sin(t*.2)));
      for(const d of [-1,1])path(g,[a+17*d,16,a+17*d,22,a+21*d,18],cream,2)
    }
    if(play===2){
      moons(g,25,29,dream(s));dot(87,68,5,4,cream);dot(96,73,3,2,cream);
      moons(g,210,40,s.mask);pillow(g,153,135)
    }
    if(f<24){
      const v=Math.sin(Math.PI*f/24);
      if(action==='eat')pose='eat';
      else if(action==='catch'){
        x+=Math.round((lane[s.pos]-152)*Math.min(1,(24-f)/10));pose='catch';jump=19*v
      }
      else if(action==='sleep'){pose='sleep';pillow(g,150,135)}
      else if(action==='pat'){pose='joy';jump=Math.abs(Math.sin(f*.26))*13}
      else if(action==='back'){pose='joy';jump=v*18;x+=Math.round((24-f)*4)}
    }
    animal(g,x,y,t,age,which,pose,jump);
    if(f<24){
      if(action==='eat'&&f<19){
        const reach=Math.min(1,f/10);
        food(g,(s.score[0]+2)%3,Math.round(60+92*reach),Math.round(67+37*reach-Math.sin(Math.PI*reach)*14))
      }
      if(action==='catch')ball(g,x,Math.round(15+Math.min(f*6,88)-jump));
      if(action==='sleep')for(let j=0;j<3;j++)smallStar(g,x+43+j*15,y-51-j*10-Math.round(f/3));
      if(action==='pat'||action==='back')heart(g,x-42,65-Math.floor(f*1.5));
      for(let i=0;i<4;i++)star(x+(i%2?1:-1)*(46+i*4),100-(f*2+i*15)%60,lemon,2)
    }
  }
  function trackArt(g,k){
    g.ctx.drawImage(backdrop(),0,0);
    if(k===3)room(g,{stage:1},0);
    else{
      pouch(g,false);
      animal(g,128+k*45,139,3,0,-1,k===0?'':'eat');
      pillow(g,151+k*47,124-k*4)
    }
    for(const y of [0,157]){
      g.box(0,y,W,11,ink);
      for(let x=5;x<W;x+=17)g.box(x,y+2,9,6,cream)
    }
  }
  const cd=['倒锁紫盘','色块橘盘','兜耳绿盘'];
  const caps=[
    '柜台还亮着灯，枕头摊在小家伙身前。',
    '它把枕头抱到胸口，向右挪了几步。',
    '枕头先落进右下的蓝兜，两只耳朵还在外头。',
    '枕头和耳朵都不见了。兜口多了一枚斜线扣。'
  ];
  const messages={
    lock:'小锁倒着画，盘里是一桌配对。盖好这张，试试借给拟音组的那只。',
    color:'认色课的橘色盘到了。找雨兜，要看上面哪张纸签画着两只歪耳朵。',
    bed:'放假时床上连枕头都收走了。小脚印通到右边，找一找兜扣。',
    dish:'小家伙摊开了两只爪子，没接。再看看它头上那团小图。',
    drop:'球在另一边，伸手还差一点。换个位置，它会等你。',
    dark:'有间屋子的灯和梦里不同。对一对左、中的小窗，也别漏掉右边。',
    back:'耳朵钻出来了。它抱着放假那天的枕头，连肚子上的小兜扣都还在。',
    pat:'两只耳朵一碰，尾巴上的三道花纹也跳起来了。',
    hold:'把课间收好。再打开还是这一刻，肚子不会饿。',
    send:'小家伙抱着新行李上了窗台。饭盒盖来看过了，柜台那几位也有回话。'
  };
  function task(s){
    if(s.stage===0)return '哪一张盘跟着《交班》去录过雨声？先选好，再把它放进读盘机。';
    if(s.stage===1)return '小窝空了。收摊那天，它把枕头藏在哪儿了？';
    switch(s.mode){
      case 0:return '点心图上是'+dishes[want(s)]+'，挑一份递过去。';
      case 1:return '条纹球在'+places[landing(s)]+'，雨兜在'+places[s.pos]+'。挪到球下面，再按「接住」。';
      case 2:return '梦里亮灯的是'+lit(dream(s))+'。点窗户开关灯，和左边对上后掖被子。';
      default:return available(s).length?'本领都收在小兜里。可以接着玩，或穿好一身，把它送去陪饭盒盖。':'挑一样玩。每样做成两回学会一门本领。下机多久，它都在这儿。'
    }
  }
  function word(s){
    if(Object.hasOwn(messages,s.hint))return messages[s.hint];
    if(s.hint==='success'){
      const k=s.last;
      const line=['嘴里还嚼着，一粒米悄悄藏进兜里。','接住啦！球在爪子上转了个圈。','小窗对上了，耳朵盖好，做个好梦。'][k]||'照看好啦。';
      return line+(s.hat<0?'　再来一回，它会长出新本领。':'　'+skills[s.hat]+'带来'+rewards[s.hat]+'。')
    }
    if(s.hint==='wear'&&s.hat>=0)return skills[s.hat]+'出门会带上'+rewards[s.hat]+'。';
    return task(s)
  }
  const longName=s=>s.stage===0?'三张旧盘，依次是小锁、三个色块和歪耳朵。':s.stage===1?'雨棚下的空床，右下角蓝布兜上有颗扣子。':
    ['刚醒来的','长高一截的','长开了的'][level(s)]+'金色小兽，一只耳朵朝上，一只耳朵弯成口袋。'+
    (s.hat>=0?'穿上'+skills[s.hat]+'装。':'')+task(s);
  const cv=(k,label,props='')=>'<canvas width="'+W+'" height="'+H+'" data-pkt="'+k+'" role="img" aria-label="'+esc(label)+'" '+props+'></canvas>';
  const key=(n,label,v='',pressed,cls='tool')=>b('pkt'+n,label,v,cls,pressed===undefined?'':'aria-pressed="'+!!pressed+'"');
  const row=(...items)=>'<div class="pkt-row">'+items.join('')+'</div>';
  const links=(...items)=>'<div class="pkt-links">'+items.map(pair=>a(...pair)).join('')+'</div>';
  const tip=t=>'<div class="pkt-tip" role="status">'+esc(t)+'</div>';
  const mainKey=(n,label,v='')=>key(n,label,v,undefined,'primary');
  const wait=()=>reduce||S.quiet;
  function controls(s){
    if(!s.stage)return '<b>借盘簿　/　试读抄本</b><div class="pkt-select">'+cd.map((v,i)=>key('Disk',v,i,s.disk===i)).join('')+'</div>'+
      mainKey('Read','读这一张')+a('pktList','核对三格借盘簿');
    if(s.stage===1)return '<b>九月三十日　/　放假</b>'+key('Bed','揭一揭床单')+mainKey('Open','解开蓝兜的扣子')+a('pktTrack','看收摊前那几格');
    const top='<div class="pkt-tabs">'+modes.map((v,i)=>key('Care',v,i,s.mode===i)).join('')+'</div>';
    const status='<div class="pkt-log">'+s.score.map((v,i)=>'<span>'+['饭','球','梦'][i]+' '+v+(v>=2?' ✓':' / 2')+'</span>').join('')+'</div>';
    let action;
    if(!s.mode)action='<b>想吃'+dishes[want(s)]+'</b>'+row(...dishes.map((v,i)=>key('Feed',v,i)))+'<small>点盘里的点心，或拖到雨兜嘴边。</small>';
    else if(s.mode===1)action='<b>球在'+places[landing(s)]+'　·　站在'+places[s.pos]+'</b>'+
      row(key('Step','←左',-1),mainKey('Catch','接住'),key('Step','右→',1))+'<small>也能点场地，或用方向键、空格。</small>';
    else if(s.mode===2)action='<b>梦里亮着　'+lit(dream(s))+'</b>'+
      row(...names.map((n,i)=>key('Lamp',n+((s.mask&(1<<i))?'亮':'暗'),i,!!(s.mask&(1<<i)))))+mainKey('Sleep','掖好被子');
    else action='<b>'+(['兜里蹦出来一小只','爪子够着窗沿了','两只耳朵都长开啦'][level(s)])+'</b>'+
      row(key('Pat','摸摸头'),key('Fold','收进兜里'));
    return top+status+action+row(key('Pause',wait()?'再看一格':s.paused?'继续动作':'暂停动作','',s.paused),
      s.mode===3?'':key('Rest','回窝'))+
      (available(s).length?mainKey('Home',s.done?'换好再送去':'送到饭盒旁'):'')
  }
  function machine(s){
    if(S.guest)return '<figure class="pkt-card">'+cv('sample','雨兜练习画，金色的小家伙窝在蓝棚下面。')+'<figcaption>夜校试机画面　·　雨兜</figcaption></figure>';
    const looks=available(s);
    const rack=looks.length?'<div class="pkt-rack"><b>小兜里的本领</b>'+row(...looks.map(i=>key('Wear',skills[i],i,i===s.hat)))+'</div>':'';
    return '<div class="pkt-machine"><div class="pkt-head"><b>雨兜　·　夜班窗台</b><span>'+
      ['只读抄本　／　'+cd[s.disk],'2007.09.30　／　空窝',s.hat<0?'小小住客':skills[s.hat]][s.stage]+'</span></div>'+
      '<div class="pkt-bay"><div class="pkt-view">'+cv('window',longName(s),'tabindex="0" aria-describedby="pktHint"')+'</div>'+
      '<div class="pkt-pad">'+controls(s)+'</div></div>'+
      '<div id="pktHint" class="pkt-tip" role="status">'+esc(word(s))+'</div>'+rack+'</div>'+
      (s.done?'<div class="pkt-gift"><b>饭盒盖给'+skills[s.home]+'腾好地方了</b>'+
      links(['pktTin','小屋看它'],['arcKey-4','柜台的回话'],['arcRule-6','去领结业照'])+'</div>':'')
  }
  function card(k,title,line,control){
    return '<figure class="pkt-card">'+cv(k,title)+'<figcaption>'+(!S.guest?control:'')+tip(line)+'</figcaption></figure>'
  }
  function panel(id,s){
    switch(id){
      case 'pktPlay':return machine(s);
      case 'pktShell':return card('disk','雨声盒和海绿色盘',s.flip?'背后靠下两粒黑米，右边的小方孔也留着。':'贴条上画着一双耳朵，右边那只往下垂。',key('Flip',s.flip?'看正面':'翻到背面','',s.flip));
      case 'pktCase':return card('case','小带旁有一层蓝绒布',s.liner?'底下是一张软盘，右耳朵略微歪了。':'布口那一行线只缝了一半，摸起来方方的。',key('Liner',s.liner?'盖回布衬':'掀起蓝绒布','',s.liner));
      case 'pktList':return card('list','三张盘分别画着倒锁、色块和耳朵。','第一格是配对，第二格是认色，最后一格写着「兜耳」。',a('pktPlay','拿抄本去试试','primary'));
      case 'pktTrack':return card('film','收摊短片 · '+caps[s.seq],(s.seq+1)+' / 4　'+caps[s.seq],row(key('Seq','前一格',-1),key('Seq','后一格',1)));
      case 'arcKey-4':case 'arcRule-6':case 'pktTin':{
        if(!s.done)return '';
        const h=s.home;
        const text=id==='pktTin'?'饭盒盖　「'+['它非要帮忙，梅子都搁正中间。我的夜宵也有份。','我捡饭盒盖，它捡球，最近我俩都练得一手好准头。','把枕头借给它，我靠着饭盒睡。醒来有人替我点了灯。','三门手艺凑齐啦。夜班回来迎着一截彩虹，我连伞都舍不得收。'][h]+'」':
          id==='arcKey-4'?'空格帽　「音箱里那一桌原样放着。旁边这位从雨声盒过来，行李倒挺大，带着'+rewards[h]+'。」':
          '图书角　「借盘簿第三格，给'+skills[h]+'盖个结业章。放假照样可以来坐。旁边那枚小锁还是朝外。」';
        return '<aside class="pkt-gift"><b>'+text+'</b>'+cv('home','小窗里的'+skills[h]+'带着'+rewards[h])+
          links(['pktPlay','回窗台一起玩'],id==='pktTin'?['arcRule-6','看看它的结业照']:['pktTin','去饭盒旁找它'])+'</aside>'
      }
      default:return ''
    }
  }
  Q.covers.pktShell=()=>Q.coverCanvas('data-pkt="disk"',W,H);
  function draw(c,s){
    switch(c.dataset.pkt){
      case 'disk':found(c,true,s.flip);break;
      case 'case':found(c,s.liner,false);break;
      case 'list':disks(c,-1);break;
      case 'film':trackArt(art(c,W,H),s.seq);break;
      case 'sample':room(art(c,W,H),{stage:2,hat:-1,mode:3,score:[0,1,0]},18);break;
      case 'home':room(art(c,W,H),{...s,stage:2,hat:s.home,mode:3},14,'pat',9);break;
      case 'window':if(!s.stage)disks(c,s.disk);else room(art(c,W,H),s,s.f);break
    }
  }
  let live=null;
  function stop(){
    if(live)cancelAnimationFrame(live.frame);
    live=null
  }
  function animate(c,s,effect){
    stop();
    if(s.stage!==2||S.guest)return;
    const g=art(c,W,H),start=performance.now(),init=s.f;
    const still=wait()||s.paused,offset=effect?(still?12:0):s.phase;
    effect=effect||s.pose;
    room(g,s,init,effect,offset);
    if(still)return;
    const show=live={frame:0,c,t:0,effect,offset};
    function step(now){
      if(live!==show)return;
      if(!c.isConnected||s.paused||S.hidden||S.guest||document.hidden||wait()){stop();return}
      const f=Math.floor((now-start)/84);
      if(show.t!==f&&!dlg.open){
        show.t=f;
        const r=c.getBoundingClientRect(),v=paper.getBoundingClientRect();
        if(r.bottom>v.top&&r.top<v.bottom)room(g,s,(init+f)%2400,effect,f+offset)
      }
      show.frame=requestAnimationFrame(step)
    }
    show.frame=requestAnimationFrame(step)
  }
  function align(root,button){
    if(!button||!root.isConnected)return;
    if(root.querySelector('.pkt-gift')?.contains(button)){button.scrollIntoView({block:'nearest',inline:'nearest'});return}
    const view=paper.getBoundingClientRect(),height=paper.clientHeight-10;
    const board=root.querySelector('.pkt-machine,.pkt-card');
    if(!board)return;
    let r=board.getBoundingClientRect();
    if(r.height>height){
      const art=board.querySelector('canvas').getBoundingClientRect(),k=button.getBoundingClientRect();
      const top=Math.min(k.top,art.top),bottom=Math.max(k.bottom,art.bottom);
      r=bottom-top<=height?{top,bottom,height:bottom-top}:k
    }
    if(r.top<view.top+4||r.bottom>view.bottom-4)paper.scrollTop+=r.top-view.top-Math.max(5,(view.height-r.height)/2)
  }
  function walk(s,n){
    s.pos=Math.min(2,Math.max(0,n));s.hint=''
  }
  function attach(c,root){
    const click=(action,val)=>root.querySelector('[data-act="pkt'+action+'"]'+(val===undefined?'':'[data-val="'+val+'"]'))?.click();
    const point=e=>{
      const r=c.getBoundingClientRect();
      return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]
    };
    // 抓起盘里的点心，移到雨兜身上再松手。轻点也能喂，点脸不会代选中间那盘。
    if(load().stage===2&&load().mode===0){
      c.classList.add('pkt-feeding');
      let held=null;
      function move(e){
        if(!held||e.pointerId!==held.id)return;
        const [x,y]=point(e),view=c.parentElement.getBoundingClientRect();
        held.dragged||=Math.hypot(x-held.x,y-held.y)>6;
        held.icon.style.left=(e.clientX-view.left)+'px';
        held.icon.style.top=(e.clientY-view.top)+'px'
      }
      function clear(){
        held?.icon.remove();held=null
      }
      Q.dragSurface(c);
      c.onpointerdown=e=>{
        if(e.button!==0||!e.isPrimary||held)return;
        const [x,y]=point(e);
        const choice=plates.findIndex(u=>Math.abs(x-u)<=25&&y>=119&&y<=162);
        if(choice<0)return;
        c.setPointerCapture(e.pointerId);
        const icon=document.createElement('canvas');
        icon.className='pkt-morsel';icon.setAttribute('aria-hidden','true');
        food(art(icon,32,32),choice,16,16);
        c.parentElement.append(icon);
        held={id:e.pointerId,x,y,choice,icon};
        move(e)
      };
      c.onpointermove=move;
      c.onpointerup=e=>{
        if(!held||held.id!==e.pointerId)return;
        move(e);
        const [x,y]=point(e),{choice,dragged}=held;
        clear();
        if(!dragged||Math.abs(x-152)<=50&&y>=32&&y<=135)click('Feed',choice)
      };
      c.onpointercancel=c.onlostpointercapture=clear
    }
    root.onclick=e=>{
      if(e.target.closest('.pkt-machine')&&!e.target.closest('button,a,canvas')&&c.isConnected)c.focus({preventScroll:true})
    };
    c.onclick=e=>{
      const s=load(),r=c.getBoundingClientRect();
      const col=Math.floor(3*(e.clientX-r.left)/r.width);
      if(!s.stage)click('Disk',col);
      else if(s.stage===1)click(col===2?'Open':'Bed');
      else if(s.mode===0)return;
      else if(s.mode===1){
        walk(s,col);repaint(root,s,'lens','','',c)
      }else if(s.mode===2){
        const x=(e.clientX-r.left)*W/r.width;
        if(x>=206&&x<277)click('Lamp',Math.min(2,Math.max(0,Math.floor((x-213)/19))))
      }else click('Pat')
    };
    root.onkeydown=e=>{
      if(S.guest||e.altKey||e.metaKey||e.ctrlKey)return;
      const s=load(),lens=e.target===c;
      if(s.stage===2&&s.mode===1&&e.key===' '&&(lens||e.target.matches('[data-act=pktStep],[data-act=pktCare][aria-pressed=true],[data-act=pktCatch]'))){
        e.preventDefault();e.stopPropagation();if(!e.repeat)click('Catch');return
      }
      if(e.key==='Escape'&&s.stage===2&&!s.paused&&!wait()){
        e.preventDefault();e.stopPropagation();click('Pause');return
      }
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        const d=e.key==='ArrowLeft'?-1:1;
        if(s.stage===0){e.preventDefault();click('Disk',(s.disk+3+d)%3)}
        else if(s.stage===2&&s.mode===1){
          e.preventDefault();walk(s,s.pos+d);repaint(root,s,'lens','','',c)
        }
        return
      }
      if(!lens||!['Enter',' '].includes(e.key))return;
      e.preventDefault();if(e.repeat)return;
      if(s.stage<2)click(s.stage===0?'Read':'Open');
      else click(['Feed','Catch','Sleep','Pat'][s.mode],s.mode===0?want(s):undefined)
    }
  }
  function hydrate(el,effect=''){
    const s=load();
    if(el===ins&&!S.hidden&&!S.guest){
      const toggle=paper.querySelector('[data-act=pktPause]');
      if(toggle){
        toggle.textContent=wait()?'再看一格':s.paused?'继续动作':'暂停动作';
        if(wait())stop();
        else if(!live&&!s.paused)animate(paper.querySelector('[data-pkt=window]'),s,'')
      }
    }
    for(const c of el.querySelectorAll('canvas[data-pkt]')){
      draw(c,s);
      if(c.dataset.pkt==='window'&&!S.guest){
        const root=c.closest('[data-pkt-page]');
        if(root){attach(c,root);animate(c,s,effect)}
      }
    }
  }
  function repaint(root,s,act,val,effect,source){
    if(S.guest||!root?.isConnected)return;
    const focus=source===document.activeElement||act==='lens'||source?.matches(':focus-visible');
    if(act!=='pktPause'){
      if(live)s.f=(s.f+live.t)%2400;
      s.pose='';s.phase=0
    }
    stop();S.tasks.pkt=s;
    root.innerHTML=panel(root.dataset.pktPage,s);hydrate(root,effect);
    const find=(k,v)=>[...root.querySelectorAll('button[data-act]')].find(btn=>btn.dataset.act===k&&(v===undefined||btn.dataset.val===String(v)));
    let next=act==='lens'?root.querySelector('canvas'):find(act,val);
    if(act==='pktRead'&&s.stage===1)next=find('pktOpen');
    if(act==='pktOpen')next=find('pktCare',0);
    if(act==='pktFold')next=find('pktOpen');
    if(act==='pktHome')next=root.querySelector('[data-go=pktTin]');
    if(s.hint==='success')next=find('pktCare',s.last);
    next??=root.querySelector('button');
    if(focus||s.hint==='success'&&act==='pktCatch')next?.focus({preventScroll:true});
    align(root,next);persist()
  }
  function learned(s,n){
    const before=available(s);
    s.score[n]=Math.min(999,s.score[n]+1);
    const fresh=available(s).filter(i=>!before.includes(i));
    if(fresh.length)s.hat=fresh.at(-1);
    else if(s.score[n]>=2)s.hat=n;
    s.hint='success';s.last=n;s.mode=3;
    return ['eat','catch','sleep'][n]
  }
  Q.modules.push({
    block(r){
      if(!r.id.startsWith('pkt')&&r.id!=='arcKey-4'&&r.id!=='arcRule-6')return '';
      const content=panel(r.id,load());
      return content?'<section class="pkt" data-pkt-page="'+r.id+'">'+content+'</section>':''
    },
    hydrate,leave:stop,
    action(act,val,button){
      if(!act.startsWith('pkt'))return false;
      if(S.guest)return true;
      const root=button.closest('[data-pkt-page]');if(!root)return true;
      const s=load(),n=+val;s.hint='';
      let effect='';
      switch(act){
        case 'pktLiner':s.liner=!s.liner;break;
        case 'pktFlip':s.flip=!s.flip;break;
        case 'pktSeq':s.seq=(s.seq+4+n)%4;break;
        case 'pktDisk':s.disk=valid(n);break;
        case 'pktRead':
          if(s.disk===2)s.stage=1;
          else s.hint=['lock','color'][s.disk];
          break;
        case 'pktBed':s.hint='bed';break;
        case 'pktOpen':s.stage=2;s.mode=3;s.hint='back';effect='back';break;
        case 'pktFold':s.stage=1;s.hint='hold';break;
        case 'pktCare':s.mode=valid(n);break;
        case 'pktRest':s.mode=3;break;
        case 'pktFeed':
          if(n!==want(s))s.hint='dish';else effect=learned(s,0);
          break;
        case 'pktStep':walk(s,s.pos+n);break;
        case 'pktCatch':
          if(s.pos!==landing(s))s.hint='drop';else effect=learned(s,1);
          break;
        case 'pktLamp':s.mask^=1<<valid(n);break;
        case 'pktSleep':
          if(s.mask!==dream(s))s.hint='dark';else effect=learned(s,2);
          break;
        case 'pktWear':
          if(available(s).includes(n)){s.hat=n;s.hint='wear';effect='pat'}
          break;
        case 'pktPat':s.hint='pat';effect='pat';break;
        case 'pktPause':
          if(wait())s.f=(s.f+5)%2400;
          else{
            if(live){
              s.f=(s.f+live.t)%2400;
              const step=live.t+live.offset;
              s.phase=step<24?step:0;s.pose=step<24?live.effect:''
            }
            s.paused=!s.paused
          }
          break;
        case 'pktHome':
          if(available(s).includes(s.hat)){s.done=true;s.home=s.hat;s.hint='send';effect='pat'}
          break;
        default:return false
      }
      repaint(root,s,act,val,effect,button);
      if(s.hint==='send')notify('饭盒盖把半层窗台留给它了。');
      return true
    }
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)stop();
    else if(!S.hidden&&!S.guest){
      const c=paper.querySelector('[data-pkt=window]');if(c)animate(c,load(),'')
    }
  });
  window.addEventListener('pagehide',stop)
})();
