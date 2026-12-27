// 39 号改的是电影院售票口。周六下午补看小厅场，另有一场入夜才放的巷子电影。
// 逆光社从机器旁只数到七只折叠凳。两种方向的记忆，留到银幕后面再对。
(() => {
  'use strict';
  const H='双线缝',P='纸飞机',N='九号窗',C='三块五';
  const attach=(from,to,title)=>(Q.more[from]??=[]).push([to,title]);
  function thread(id,site,title,name,when,text,opt){
    Q.page(id,site,title,name,when,text,opt);
    return (who,at,line,links=[])=>Q.reply(id,who||name,at,line,{links})
  }
  attach('raceScraps-1','oacTicket','翻翻 39 号背面，周六哪场补看？');
  attach('raceScraps-3','oacChairs','进了八只折叠凳，怎么只数到七只');
  attach('hutplane-3','oacWings','第一次上天以前，也有一架飞过了桥');
  attach('mthMend-1','oacStitch','礼堂外另有一块幕，认准绿月牙');
  attach('dv','oacProject','露天短片 · 借我两寸天');
  Q.people[H]={id:'oacHem',ico:'moon',sig:'缝到一半，别抽走那根竹竿。',online:'最后一场散完，等风把布吹干',
    hobby:'修补露天银幕，收衣服上颜色最怪的扣子',friends:[P,N,C],
    avatars:['2009 一梭湖绿线','2014 衣夹上的小月牙','2022 卷起半边的夜空']};
  Q.doorbell.oacHem=[
    '屋里有块白布，进来记得慢点。上周洗完，没找着能挂这么长的地方，我就拿两扇门撑开了。',
    '今天从哪扇门进去？',
    '窗户。我在门边缝了一条拉链，等我把拉头找着，咱们就能光明正大走着进了。',
    'oacStitch','试幕第一天，谁把自己缝进去了'
  ];
  Q.echoPlace(P,t=>t.oac?.done,'raceScraps-1','39 号回条下面，多了一张露天合影');

  const hem=thread('oacHem','home','晒床单，顺便在上面放个电影',H,'2009-06-06 19:22',
    '借隔壁裁缝店的长桌拼了两幅白布。师傅叫我对着灯照一照。我照了，布上有五个手指头在动，师傅在那头说过两天真能放片了。',{
      skin:'star',tags:'旧床单 白布 银幕 露天电影 缝纫 绿线 月牙 逆光社'});
  hem(P,'2009-06-06 19:39','给我一块小的行吗？搁桌子上，够放我班里那点事。');
  hem('','2009-06-06 19:54','我给你留边上那截，洗干净右边还有两朵小绿花。');
  hem(C,'2009-06-07 13:31','在我摊前借剪刀的人是不是你？还回来上面有根线，剪了半天没断。');
  hem('','2009-06-07 21:08','那是线头拴着剪刀，怕我用着用着连剪刀也缝上去。');
  hem('','2013-04-13 21:42','这两天拆了旧衣夹洗。每一只夹嘴里都咬着一点前年的草。');
  hem('','2014-10-16 22:13','上回补绿月牙，那截碎布还剩一点，剪了半个月亮别到衣夹上。夹哪边，哪边先天黑。');
  hem(N,'2018-03-12 17:08','那夹子在我这儿，挂柜门上。你过来瞅准最亮的一点就好。');
  hem('','2018-03-12 21:46','取回来了，顺便给她把门帘上的别针全换掉了。');
  hem('','2022-08-13 22:23','今晚把银幕卷到一半，头顶上是真月亮，手上还有一弯。院子里那几个说慢着，先别把夜空收走。');

  const stitch=thread('oacStitch','dv','巷子里试幕，左上角缝个月牙',H,'2009-06-13 17:12',
    '今天用巷子那头两棵树试挂新幕。打结以前记得把自己的袖口抽出来。等我把线头咬断，他们举着杆子一直叫我松手。我的手早松了。',{
      tags:'逆光社 露天幕 绿月牙 袖口 新幕 试幕 西巷',
      detail:'面朝放映机的这一面，绿月牙缝在观众的左上角。拿右下角有小船那块布的师兄请绕回礼堂，两卷别放进同一个纸筒。',
      links:[['oacHem','这块布是怎么来的'],['mthMend','礼堂那块有条船']]});
  stitch(N,'2009-06-13 17:27','你拿走我的绿线了？盒里还剩个白线轴。');
  stitch('','2009-06-13 17:35','借一圈。布角上绣个暗记，夜里摸着也能分出来。');
  stitch(P,'2009-06-13 18:09','绿月牙挺好。等我画完我的那卷，天上有一个，布边上还有一个。');
  stitch(C,'2009-06-14 13:14','今天早上从这儿过，两个小孩拿着竹竿在够树梢，问我月亮收哪儿去了。');
  stitch('','2009-06-14 20:15','旧日历筒里。顺便问问他们，我在树下少只鞋，够着没有。');
  stitch(P,'2013-04-13 15:32','你站在机器跟前，月牙就是在左头。我从家里那张小照片上看，它怎么换边了。');

  const draft=thread('oacDraft','dv','练习本下边两寸天，能借我吗',P,'2009-06-14 19:41',
    '每页下头画一架纸飞机，拇指松一点就能飞。前头飞得太快，只看见一道线。最后几页它从桥边上钻出来，我还差半本才够飞过月亮。谁有空白的？',{
      tags:'借我两寸天 小飞机 画飞机 练习本 翻页动画 月亮 借纸',
      links:[['oacStitch','约好了借这块幕'],['hutplane','家里的飞机起飞过一次']]});
  draft(H,'2009-06-14 20:22','裁缝店的尺寸簿行不行？有位阿姨的腰围能借你画半座桥。');
  draft('','2009-06-14 21:10','桥解决了。月亮底下还差几颗星。');
  draft(N,'2009-06-15 08:34','打孔机倒出来一把，你拿去慢慢贴。纸这么薄，别让它天一热就卷起来。');
  draft(C,'2009-06-15 13:42','晚报送来两本空订户册。我给你留了一本，签收那栏替我空着。');
  draft('','2009-06-15 19:56','糟了，飞机刚刚从签收那一格穿过去。');
  draft(C,'2009-06-16 13:28','先别擦。我拿来给新订户做个样子，叫他们也签得飞起来。');
  draft('','2011-08-13 22:41','片子今晚头一回放出来了。原本那枚订书钉也跟着上了天，亮了一下。');

  const west=thread('oacWest','press','电影院西口售票，留好今天的票根',C,'2011-08-11 17:24',
    '前一张告示把西口印成东口。西口买票，东口只出不进。今天排错队、买到票却没赶上开头的几位，请留着当日票根，周六下午四点到小厅补看。',{
      tags:'39号 39 条 第39条 东口 西口 售票口 四点场 下午四时 买电影票 电影院 补看',
      detail:'栖川晚报　八月十一日　报亭转贴第 39 条。门边小纸条已经写好，我另画了一支红箭头。排到巷子口时认准卖票柜，别跟着喊卖凳子的走。'});
  west(H,'2011-08-11 17:38','周六我也在西口，可得等天黑了才架机器。白天请往里走，门框上贴了张蓝纸。');
  west(P,'2011-08-11 17:42','卖凳子的是我爸。今早我给他数了八只，有一只红的，问了价的人都想先坐那只。');
  west('','2011-08-11 17:53','你喊他先别跟队伍走。排头已经换了两次地方。');
  west(N,'2011-08-11 18:32','我刚补上了开场那一栏。手边只有一张退回来的四点场票根，翻个面给你写回条了。');
  west('','2011-08-11 18:46','收着了。我在西字上多描了一遍，报亭这边拿玻璃压一压。');
  west(H,'2011-08-13 16:12','小厅开场了。我从门缝里数出几双新凉鞋。替你们把巷口另一张单子贴出来了。');

  const chairs=thread('oacChairs','dv','西巷今夜加一场，折叠凳借我摆一排',H,'2011-08-13 16:18',
    '七点半开机，西巷两棵树中间，先放《借我两寸天》。露天这场随便坐，电影票自己留着。谁借得到一排小折凳？白天跟人排队的那批，大小正合适。',{
      tags:'八只折叠凳 第八张凳子 西巷 露天电影 19:30 七点半 借我两寸天 首放 座次表',
      links:[['oacWest','下午小厅补看的单子'],['oacDraft','从订户册里飞来的片子']]});
  chairs(P,'2011-08-13 16:39','我爸说行。前天到今天问价的多，买走的一只都没有。每人先给他坐一回，他好卖。');
  chairs(C,'2011-08-13 16:51','我的柜上也放一只。晚上我站起来给后头的人让地方。');
  chairs(N,'2011-08-13 17:14','先别往屋里拿。有人在每张凳子底下画号码，画得两手都是粉笔灰。');
  chairs('','2011-08-13 18:13','刚摆好，一二三四五六七。你爸又卖出去一只？');
  chairs(P,'2011-08-13 18:27','数的哪一排？出门那会儿我还帮他扛着红的。');
  chairs('','2011-08-13 19:19','我在机器边上，眼前就这一排。有谁坐着红的，招一下手。');
  chairs(C,'2011-08-13 21:19','散了。七只一摞回去了。最顶上那张留了半个雪糕印，得趁早擦。');
  chairs(P,'2011-08-13 22:53','爸拎回来的还有红的。问他卖谁了，他说头一回见人买回来还嫌凳子多的。');

  const knot=thread('oacKnot','pic','卷幕绳上五道结，照着第三道落杆',H,'2013-04-13 14:56',
    '去年把绳子解下来晾过，先前做的记号全淡了。今天重拍一张。最上面是收卷，往下数到第三道，横杆对着红绳结，画里那座小桥刚好露全。',{
      tags:'放幕 卷幕 拉绳 红结 三格 银幕高度 露天电影 小桥',
      detail:'把最上头当零，向下放三格。落太早，水和桥有一半留在墙上。放到底，布在地上拱起来，连船也跟着起皱。',
      links:[['oacStitch','先看看绿月牙在哪头'],['oacChairs','这卷幕上次挂在西巷']]});
  knot(C,'2013-04-13 15:13','底下压了两捆旧报。咱们散场慢一点，我还要把四个角抖干净。');
  knot(P,'2013-04-13 15:20','等我去拿本子。我想把你绳上五个结照原样抄下来。');
  knot(N,'2013-04-13 15:32','我拿了五颗扣子当记号。最底下那颗带个小钩，摸起来就知道该往回拎。');
  knot('','2013-04-13 15:44','红的收在第三个。那根线还是问你借的，几年了，怎么还没用完？');
  knot(N,'2013-04-13 16:02','我按捆买的。你隔几个月才来拆一截，咱们俩都用不完。');
  knot(P,'2013-04-13 20:26','把桥调出来就知道了。我当初少画了个桥洞，正好叫横杆挡了两年。');

  const reel=thread('oacReel','dv','旧片重描，小飞机从画的哪头进来',P,'2013-04-14 14:31',
    '找到头一回拍练习本的底稿了。左边晒衣架起飞，贴着水钻过拱桥，碰一下右上那轮月亮，再落到红凳上。月亮边上那颗星，放大了像颗订书钉。',{
      tags:'借我两寸天 拱桥 订书钉 星星 纸飞机 片段 底稿 方向',
      links:[['oacKnot','让桥露出来'],['oacDraft','找人借纸的那天']]});
  reel(H,'2013-04-14 14:56','底稿我拍了，一页一张。左上角别图钉的位置一直没变，这卷能对齐。');
  reel(C,'2013-04-14 15:18','借你那本签收册还在啊？往后翻翻看，后头应该有人留的半个手印。');
  reel('','2013-04-14 16:20','在，就在飞机底下那朵云里。云头一身指头印。');
  reel(N,'2013-04-14 17:39','小凳子有个角缺了块漆。那点白的留不留？');
  reel('','2013-04-14 18:27','留！我爸家里那只也缺一块。他给我垫着脚画月亮，我把滴上去的墨水刮掉了。');
  reel('','2014-10-15 00:38','今天坐了趟真的。回来又翻这卷，还是自己画的这架落地稳当。',[['hutplane-3','真机翼也翘起来了']] );

  const wings=thread('oacWings','dv','我爸坚持说，飞机是从右往左飞',P,'2014-10-15 20:07',
    '昨晚在飞机上我把江画了下来，今天给爸讲。我说过了桥往右上方飞，他说你自己那架分明朝左。让他指给我看，他拿两根筷子往桌上比，正好跟我反着来。',{
      tags:'纸飞机爸爸 飞反了 反着看 飞机方向 左右 绿月牙',
      links:[['oacReel','我的原画'],['hutplane-3','从真飞机上看下来']]});
  wings(H,'2014-10-15 20:34','我还记得那场。放片的那头坐着三块五，前头七只凳子，没坐着你爸。');
  wings(C,'2014-10-15 21:22','也许你爸后来又看了一回？我在西巷待到他们把幕收光了，没见他从卖票的窗下过。');
  wings('','2014-10-15 21:37','他说只看了一回。还说我月亮上有颗钉子，叫我收作业时别戳着手。');
  wings(N,'2014-10-16 09:18','那他一定看过。月亮那么小，我摘了眼镜都当成一角钱。');
  wings(H,'2014-10-16 19:49','你问他看见布角的绿线没有？我那年在左边加了个结。');
  wings('','2014-10-16 20:21','他拿筷子在右上角戳了两下。妈喊我俩赶快把这盘菜吃掉，别再戳了。');
  wings(C,'2018-03-12 13:24','我这边收摊，翻到一张西巷的旧相。红的一小截压在左下角，我拿出来晒晒。');

  const shade=thread('oacShade','pic','七只凳子的合影，边上多了两条腿',C,'2018-03-12 14:32',
    '旧相册最后一张是从放映机那边拍的。凳面一排七张。左下角露了两条红腿，竹竿挡住另一半。相背写「八月十三日」，把年份也给我想起来。',{
      tags:'西巷 旧合影 八只小凳 红凳子 电影院 露天 七张 第八只 方向',
      links:[['oacChairs','摆凳子那天'],['oacWings','那位没露面的观众'],['hutcoin-4','收摊翻出来的东西']]});
  shade(N,'2018-03-12 15:47','回条是二〇一一年夏天的。我拿玻璃压着的时候没拍照，你等我翻。');
  shade(P,'2018-03-12 16:38','那两条腿一长一短，靠墙那根垫了个汽水瓶盖。我家的！');
  shade(H,'2018-03-12 18:43','竹竿再往里半步，有一小块平地，离队伍不远，能听见大伙儿笑。');
  shade('','2018-03-12 19:21','拍这张时我握着一支冰棍，回头见竹竿底下有个影子。等我擦完手，人已经坐下了。');
  shade(P,'2018-03-12 19:34','我爸这几年每到夏天就拎红凳下楼。坐哪儿都爱背靠着棵树。');
  shade('','2018-03-13 13:15','我夹在字典「坐」字那页了。谁再说图上没座，一翻就是七个。');

  const noon=thread('oacNoon','dv','露天电影怎么会在下午四点开场',N,'2018-03-14 10:06',
    '有人照我手抄的四点来还借走的小凳，认定这就是那场露天电影。大太阳底下，连我自己写的字都看不清。当时小厅和院子里各放了一回什么？',{
      tags:'四点场 下午四点 下午四时 补看 西口售票 电影票根 电影院 西巷',
      links:[['oacWest','那回怎么改的告示'],['oacShade','到底哪张椅子没还']]});
  noon(C,'2018-03-14 13:09','你那张回条是拿退回来的票根写的。西口写了两遍，开场时刻压根没改过。');
  noon(H,'2018-03-14 17:47','四点小厅门口查票。露天那场是我们借地方放练习片，开机的时候巷口的灯都点起来了。');
  noon('','2018-03-14 18:09','我好像懂了。两场是同一个周六，都从西口这条巷子进去。');
  noon(P,'2018-03-14 18:53','我手上还有一把旧扇子，背后记了七点半。那天我妈怕我过点不回家，在它底下又写了个九。');
  noon(C,'2018-03-14 19:16','我记得那把扇子。坐你前头的人刚理好发，给你扇出一条分缝。');

  const moon=thread('oacMoon','dv','把飞机尖碰到月亮的那一格留下',H,'2022-08-13 17:36',
    '今晚重穿幕绳，给西巷拍一张合影。想把那位只见过一面的观众也照上。请认准飞机尖碰到月亮的一格，拍的时候把绿线和凳子都带进去。',{
      tags:'合影 碰月亮 露天电影 飞过月亮 绿线 追着飞机跑',
      links:[['oacWings','他当年指过的方向'],['oacKnot','拉杆要对哪道结'],['oacNoon','两场不同的电影']]});
  moon(P,'2022-08-13 17:55','我把家里的小凳子借回来了。坐上去咯吱一声，我爸在厨房喊，慢点，跟我一样老啦。');
  moon(N,'2022-08-13 18:14','听见船响，我就去你那儿。找不到瓶盖怎么办？');
  moon(C,'2022-08-13 18:27','我有两个，汽水请人喝了。瓶盖还在兜里，一路响。');
  moon('','2022-08-13 19:21','从树底下往中间看，画里的月亮在左边。布角还有一弯绿的在你右手边。');
  moon(P,'2022-08-13 20:03','我跑得慢，追到树下那会儿，飞机已经落下去了。原来那一角真的够坐一个人。');
  moon(C,'2022-08-13 20:34','等你们把画装进网上的小放映机，给我留个能停的钮。手指晃一下就错过了。');

  const ticket=thread('oacTicket','room','三十九号回条，揭开能看见一行蓝字',N,'2023-08-17 10:53',
    '玻璃板底下揭起来的纸头，背面印着「开场　下午四时」。蓝色电影票翻过去是我手写的第三十九号回条。沿边有排小孔，贴歪了一点。',{
      tags:'第39条 39号回条 电影票 电影票根 下午四时 下午四点 西口 东口 影院 西巷 露天电影',
      detail:'2011 年 8 月 11 日　西口那两个字用红笔描了两遍。周六下午四时凭当日票根到小厅补看。原票主的名字没有写在上面。',
      links:[['raceScraps-1','最早揭开票根的地方'],['oacWest','当年报亭转贴的告示'],['oacNoon','露天那场到底几点']]});
  ticket(C,'2023-08-17 11:05','蓝边上压着个红箭头，那是我画的，正指着当年我摆报的方向。');
  ticket(P,'2023-08-17 11:13','请在卖凳子那一栏记我爸一个。卖电影票的可没带着八只凳子跑。',[['raceScraps-3','叫卖的那个人']] );
  ticket(H,'2023-08-17 11:37','我的入场券是一大卷白布。门口师傅把我放进去，还问能不能借来给他挡会儿太阳。');
  ticket('','2023-08-17 11:56','蓝纸正反各扫了一张。再把西巷的照片往下搁，翻起来就不会搅成一场。');
  ticket(P,'2023-08-17 12:14','给我留个位置，我去找月亮上带钉子的那张。');

  const scene=thread('oacProject','dv','露天放映 · 借我两寸天',H,'2023-08-17 13:17',
    '西巷的幕重新挂好了。让横杆落在红结上，傍晚开机。帮我照一张老观众眼里的月亮，寄给玻璃板下的 39 号回条。记得他指的方向和你在机器旁边看到的恰好相反。',{
      tags:'露天电影 露天电映 路天电影 露天电景 露天放映 露天放影 露天影院 露天银幕 露天场 放电影 电影院 第八只凳子 折叠凳 电影票 39号电影票 39号回条 借我两寸天 走片 放映机 纸飞机的爸爸 拉幕 拉银幕',
      detail:'用红绳旁边的把手调幕高。片子能整段放，也能逐格找。绕到另一边，照着他描述的绿月牙和飞机尖碰到月亮的位置取景。回条上还缺一个售票口。',
      links:[['oacMoon','合影要照哪一格'],['oacWings','当事人指过的方向'],['oacTicket','39 号蓝票根'],['oacReel','纸飞机的底稿']]});
  scene(P,'2023-08-17 13:35','这次把订书钉也画进去了？我爸到现在还想拿钳子把它夹出来。');
  scene('','2023-08-17 13:48','留着。哪天这架飞机飞丢了，凭这颗亮点还能找回来。');
  scene(C,'2023-08-17 14:17','你把我摊前那把大伞画小点。按原来的尺寸画，得挡着半个放映机。');
  scene(N,'2023-08-17 14:27','我在玻璃底下垫了张白纸，专等往里添相片。');
  scene(P,'2023-08-17 14:33','想换一张也可以，我家窗台够宽。今天傍晚我跟爸一人守一头。');
  for(const k of ['oacHem','oacStitch','oacDraft','oacWest','oacChairs','oacKnot','oacReel','oacWings','oacShade','oacNoon','oacMoon','oacTicket'])
    attach(k,'oacProject','去西巷架好幕，放《借我两寸天》');
  attach('oacDraft','oacReel','那半本练习簿拍成了片子');
  attach('oacWings','oacShade','照片里拍着两条红腿');
  attach('oacWest','oacTicket','39 号后来被谁收起来了');
  attach('oacHem','oacStitch','我把自己缝在了哪儿');

  const W=384,K=224,F=232,G=112,frames=144,levels=[55,88,121,154,187];
  const ink='#19162e',deep='#2a2248',blue='#324878',lake='#2c7382',azure='#659dd4',sky='#98e3f5',
    mint='#8ff5cc',pine='#196769',teal='#319f93',wine='#7c3043',rose='#f07275',red='#d63e44',
    rust='#b25236',peach='#ff9b69',gold='#ffc754',honey='#ffe799',cream='#fff7d2',snow='#fffef6';
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  const count=(v,max,alt)=>Number.isInteger(v)&&v>=0&&v<=max?v:alt;
  const read=()=>!S.guest&&typeof S.tasks.oac==='object'&&S.tasks.oac&&!Array.isArray(S.tasks.oac)?S.tasks.oac:{};
  const lift=s=>count(s.height,4,2),night=s=>s.when!==0,back=s=>s.side===1,head=s=>count(s.frame,frames,16);
  const view=(frame=96,side=0,height=3,when=1)=>({frame,side,height,when});
  const saved=s=>view(count(s.saved?.frame,frames,96),count(s.saved?.side,1,1));
  const buffers=new Map(),stages=new WeakMap();
  function filmCanvas(c,w,h){
    let v=stages.get(c);
    if(!v||c.width!==w||c.height!==h){v=art(c,w,h);stages.set(c,v)}
    return v
  }
  function layer(key,w,h,paint){
    if(!buffers.has(key)){const canvas=art(null,w,h);paint(canvas);buffers.set(key,canvas.c)}
    return buffers.get(key)
  }
  function path(g,p,color=ink,width=1){
    for(let i=2;i<p.length;i+=2)g.line(p[i-2],p[i-1],p[i],p[i+1],color,width)
  }
  function shape(g,p,fill,edge=ink){
    g.poly(fill,p);path(g,[...p,p[0],p[1]],edge)
  }
  function crescent(g,x,y,r,lit,shade){
    g.dot(x,y,r,r,lit);g.dot(x+Math.floor(r*.42),y-Math.floor(r*.32),r-1,r-1,shade)
  }
  function spool(g,x,y){
    const {box,dot,line}=g;
    box(x-9,y-9,18,18,ink);box(x-8,y-8,16,16,teal);
    for(let j=0;j<6;j++)line(x-7,y+j*3-7,x+7,y+j*3-9,j%2?pine:mint);
    for(const v of [y-10,y+9]){box(x-10,v,20,4,ink);box(x-9,v,18,2,gold)}
    dot(x+1,y-9,4,1,rust)
  }
  Q.portrait('一梭湖绿线',g=>{
    spool(g,13,14);path(g,[20,18,26,20,29,28,22,30,11,28],pine);g.line(7,18,24,5,ink,2);g.line(8,18,25,5,cream)
  });
  Q.portrait('衣夹上的小月牙',g=>{
    g.line(0,11,31,5,ink,2);
    shape(g,[7,4,12,4,19,22,14,24],gold);shape(g,[14,4,18,3,16,23,12,22],peach);
    g.dot(14,12,3,3,ink);g.dot(14,12,2,2,sky);
    crescent(g,18,23,7,cream,pine);g.star(28,18,gold)
  });
  Q.portrait('卷起半边的夜空',g=>{
    g.box(2,3,28,23,ink);g.box(3,4,26,21,blue);
    crescent(g,11,11,6,honey,blue);
    for(const [x,y] of [[18,15],[22,9],[7,19]])g.star(x,y,snow,1);
    shape(g,[3,23,29,15,29,28,3,28],teal);g.line(2,22,29,14,ink,5);g.line(2,22,29,14,cream,3);
    g.dot(4,24,3,3,ink);g.dot(4,24,2,2,gold)
  });

  // 拍练习簿的底稿。订书钉不动，纸翼随航线倾斜，过桥时会被桥栏挡住。
  const marks=[[0,20,58],[16,44,33],[31,65,46],[43,81,73],[53,105,80],[64,129,67],
    [77,155,46],[87,170,32],[96,183,26],[104,195,25],[116,213,38],[129,224,60],[144,224,72]];
  function pos(frame){
    let j=0;
    while(j<marks.length-2&&marks[j+1][0]<frame)j++;
    const a=marks[j],b=marks[j+1],left=marks[j-1]||a,right=marks[j+2]||b;
    const t=(frame-a[0])/(b[0]-a[0]),u=t*t,v=t*u;
    function blend(k){
      return Math.round((2*v-3*u+1)*a[k]+(v-2*u+t)*(b[k]-left[k])*.5+
        (-2*v+3*u)*b[k]+(v-u)*(right[k]-a[k])*.5)
    }
    return [blend(1),blend(2)]
  }
  function airplane(g,f){
    const [x,y]=pos(f),[x0,y0]=pos(Math.max(0,f-3)),[x1,y1]=pos(Math.min(frames,f+3));
    const dx=x1-x0,dy=y1-y0,angle=f>128?.42*(144-f)/16:clamp(Math.atan2(dy,dx)*.57,-.43,.58);
    const co=Math.cos(angle),si=Math.sin(angle);
    const p=(...pts)=>pts.map((v,j,a)=>{
      const u=j-(j%2),X=a[u],Y=a[u+1];
      return Math.round(j%2?y+X*si+Y*co:x+X*co-Y*si)
    });
    const lift=f<132?Math.round(2*Math.sin(f/6)):0;
    shape(g,p(0,0,-34,-10-lift,-23,0,-27,7),sky,blue);
    shape(g,p(0,0,-24,0,-22,7),azure,blue);
    shape(g,p(0,0,-33,6+lift,-21,1),snow,blue);
    shape(g,p(-1,-1,-32,-9-lift,-23,-1),cream,blue);
    path(g,p(-20,-5,-19,-3,-15,-3),red,2);path(g,p(-2,0,-18,-1),snow);
    if(f<124){
      for(let j=0;j<5;j++){
        const past=f-11-j*3;
        if(past<=0)continue;
        const [u,v]=pos(past);
        if(u<x-28)g.box(u-10,v,2,1,honey)
      }
    }
  }
  function skyline(g){
    const {grad,box,dot,line,star,pt,glow}=g;
    grad(0,77,'#233362','#5664a6','#ff9d91','#ffcf79');
    for(let j=0;j<98;j++){
      const x=j*53%F,y=j*31%51;
      if(j%16)pt(x,y,j%3?cream:sky);else star(x,y,honey,1)
    }
    glow(183,26,40,'#ffbb65b5');dot(183,26,19,19,gold);dot(183,25,18,18,cream);
    for(const [x,y,r] of [[175,16,3],[196,26,3],[185,35,2]])dot(x,y,r,r,'#ffdf98');
    path(g,[192,11,191,8,196,10,195,13],rust);
    for(let i=0;i<10;i++){
      const x=i*71%221,y=27+i*31%24;
      box(x-7,y+2,22,2,'#ffc5a778');box(x+1,y,9,2,'#ffe6b27d')
    }
    for(let x=0;x<F;x++){
      const y=61+Math.floor(4*Math.sin(x/11)+6*Math.cos(x/21));
      box(x,y,1,82-y,'#665584');box(x,y+8,1,80-y,'#604075')
    }
    for(let i=0;i<20;i++){
      const x=i*12,y=70-(i*31%17);
      box(x,y,12,85-y,deep);box(x+8,y-3,2,4,ink);
      line(x,y,x+10,y,wine);box(x+2,y+2,8,1,rose);
      for(let j=0;j<6;j++)box(x+2+j%3*3,y+5+Math.floor(j/3)*5,2,3,(i+j)%4?gold:blue)
    }
    grad(78,34,'#4674a6','#265080','#253766');
    for(let k=0;k<4;k++)path(g,[125+k*7,29+k%2*7,128+k*7,31+k%2*7,131+k*7,29+k%2*7],deep)
  }
  function bridge(g){
    const {box,dot,line,wire}=g;
    // 石拱下空出一段，纸飞机沿着水光钻过去。
    for(let x=50;x<=143;x++){
      const top=45+Math.round(13*((x-97)/47)**2);
      const low=85-Math.round(27*Math.sqrt(Math.max(0,1-((x-97)/38)**2)));
      box(x,top,1,low-top,deep);
      box(x,top+1,1,4,rose);box(x,top+4,1,4,rust);box(x,low-3,1,2,peach);
      if(x%9===0)box(x,top+5,1,6,wine);
      box(x,top-6,1,2,deep);box(x,top-6,1,1,honey);
      if(x%6===0)box(x,top-6,1,7,deep)
    }
    for(const x of [54,96,139]){
      const y=x===96?45:55;
      box(x-1,y-15,3,15,ink);dot(x,y-16,4,4,wine);dot(x,y-16,3,3,gold);dot(x,y-16,2,2,cream)
    }
    wire(-10,29,54,38,6,ink);wire(139,38,238,19,7,deep);
    for(const [x,h] of [[0,63],[27,69]]){
      box(x,h,22,38,deep);box(x+2,h+1,16,28,wine);
      g.poly(ink,[x-5,h,x+11,h-9,x+26,h]);line(x-4,h,x+26,h,peach);
      for(let j=0;j<3;j++)box(x+4+j*4,h+5,3,5,honey)
    }
    box(11,40,2,21,ink);wire(11,43,54,46,5,ink);
    for(const x of [16,28,38]){box(x,47,7,10,x===28?teal:snow);box(x+2,45,1,4,rust)}
    g.poly(ink,[0,86,45,87,53,113,0,113]);g.poly(deep,[166,97,232,87,232,112,155,112]);
    path(g,[164,97,193,93,231,88],peach,2);
    stool(g,208,79,1,red);
    for(const [x,y] of [[34,96],[47,103],[5,90],[165,98],[180,101],[225,93]]){
      line(x,y,x+3,y-7,pine,2);line(x,y,x-3,y-5,teal);dot(x+3,y-8,2,1,gold)
    }
  }
  const working=art(null,F,G);
  function film(f){
    const g=working,{ctx,box,star}=g;
    ctx.drawImage(layer('film',F,G,skyline),0,0);
    for(let i=0;i<118;i++){
      const x=(i*37+Math.floor(f/(i%4+2)))%F,y=79+i*19%33;
      box(x,y,1+i%9,1,Math.abs(x-182)<9+(y-79)*.3?(i%2?gold:honey):(i%4?'#8ddcff8e':rose))
    }
    for(const [x,y] of [[39,14],[81,23],[123,11],[196,9]])star(x,y,cream,1+Math.floor((f+x)/8)%2);
    if(f<112)airplane(g,f);
    ctx.drawImage(layer('bridge',F,G,bridge),0,0);
    if(f>=112)airplane(g,f);
    if(f>=87&&f<=106)star(194,10,snow,3);
    for(let j=0;j<4;j++)box((j*71+3*f)%F,(j*7+13*f)%G,1,j%2+1,'#fff6bf7b');
    return g.c
  }

  function stool(g,x,y,k,c=red){
    const {line,box,dot}=g;
    for(const d of [-1,1]){
      line(x+d*8*k-k,y+2*k,x-d*7*k-k,y+13*k,ink,3*k);
      line(x+d*8*k,y+2*k,x-d*7*k,y+13*k,c,k);
      box(x-d*7*k-k,y+13*k,3*k,k,gold)
    }
    dot(x,y+8*k,k,k,cream);box(x-10*k,y,21*k,5*k,ink);
    box(x-9*k,y+k,19*k,3*k,c);box(x-9*k,y+k,17*k,k,peach);box(x+6*k,y+2*k,k,k,cream)
  }
  function tree(g,x,d,late){
    const {poly,line,dot,box}=g;
    const dark=late?ink:'#204157',mid=late?deep:pine,light=late?'#305461':'#60ab74';
    const v=[x,0,x+12*d,22,x+6*d,67,x+11*d,128,x+18*d,173,x+30*d,183,
      x-11*d,183,x-1*d,166,x-4*d,96,x-12*d,21];
    poly(dark,v);path(g,[x+9*d,25,x+3*d,65,x+16*d,165,x+25*d,180],mid,3);
    path(g,[x-2*d,94,x+12*d,53,x+44*d,29,x+49*d,2],dark,5);
    path(g,[x,79,x-16*d,57,x-36*d,40],dark,5);
    line(x+8*d,97,x+11*d,118,late?'#59425b':wine,2);
    for(let j=0;j<128;j++){
      const wx=j*71%124-38,wy=35-Math.floor(wx*.35)+Math.floor(11*Math.sin(wx/15))-j*29%57;
      const u=x+wx*d,r=j*13%12+4;
      dot(u,wy,r,r-1,j%4?dark:mid);box(u-4,wy-3,8,2,light);
      box(u+4,wy+5,4,1,late?'#407174':'#baca73')
    }
    for(let j=0;j<9;j++){
      const u=x-3*d+j*6*d,v=37+j*17%36;
      line(u,4,u,v,mid);
      for(let k=0;k<4;k++)dot(u+((k%2)*4-2),v-k*5,3,2,k%2?mid:light)
    }
  }
  function awning(g,x,y,late,shade){
    const {poly,box,line,dot}=g;
    box(x,y,63,80,deep);box(x+3,y,56,80,shade);
    for(const u of [x+8,x+37]){
      box(u,y+9,16,26,ink);box(u+1,y+11,14,23,late?gold:sky);
      box(u+3,y+11,12,4,late?rust:azure);
      box(u+7,y+9,2,26,deep);box(u,y+21,16,2,deep);
      box(u-2,y+36,20,3,ink);box(u-2,y+36,20,1,rose)
    }
    box(x+10,y+41,44,40,ink);box(x+15,y+44,13,29,late?wine:pine);box(x+30,y+44,19,29,late?rust:lake);
    for(let j=0;j<8;j++){
      const u=x-4+9*j;
      poly(j%2?(late?red:seaColor):honey,[u+3,y-12,u+12,y-12,u+9,y+2,u,y+2]);
      dot(u+4,y+3,4,3,j%2?wine:brassColor)
    }
    line(x-4,y+1,x+68,y+1,ink);
    for(let j=0;j<4;j++)box(x+4+j*14,y+64,10,12,j%2?blue:rust)
  }
  const seaColor='#308688',brassColor='#cc813e';
  function lantern(g,x,y){
    const {dot,box,glow}=g;
    glow(x,y,20,'#ffac6675');box(x,y-12,1,23,ink);dot(x,y,6,8,wine);dot(x,y,5,7,red);dot(x,y,3,6,gold);dot(x-1,y-1,1,5,cream);
    for(const v of [y-8,y+7])box(x-3,v,7,2,rust);
    box(x-2,y+11,5,4,red);box(x,y+10,1,6,gold)
  }
  function court(g,late,reverse){
    const {grad,box,dot,wire,glow,pt,line,star}=g;
    if(late)grad(0,161,'#1a2053','#485ba8','#c36690','#ffac77');
    else grad(0,166,'#579cca','#bce3f0','#ffdfa6');
    for(let j=0;j<140;j++){
      const x=(j*71)%W,y=(j*43)%92;
      if(late){if(j%12)pt(x,y,cream);else star(x,y,snow,1)}
      else if(j%6===0){box(x-13,y,25,2,'#fff7e5b0');box(x-6,y-4,9,4,'#fff7e5b0')}
    }
    for(let j=0;j<28;j++){
      const x=j*15,y=87+j*73%39;
      box(x,y,14,82,late?deep:blue);box(x+3,y-12,2,12,ink);
      for(let n=0;n<4;n++)box(x+2+n%2*6,y+4+7*Math.floor(n/2),4,5,n+j&1?slate:late?gold:sky)
    }
    const moonX=reverse?60:327;
    if(late){glow(moonX,37,49,'#ffcfaf71');crescent(g,moonX,36,12,cream,'#49579d')}
    else{glow(moonX,37,50,'#fff69cac');dot(moonX,36,13,13,honey)}
    awning(g,-8,87,late,reverse?wine:lake);awning(g,328,99,late,reverse?lake:wine);
    grad(160,64,late?'#50345a':'#d1996a',late?deep:'#91757f',late?ink:'#584562');
    for(let j=0;j<240;j++)box(j*113%W,161+j*29%63,1+j%11,1,j%3?'#e18e943b':'#fddf7555');
    for(let j=0;j<5;j++)line(0,161+j*14,W,161+j*14,'#230f353f');
    tree(g,24,1,late);tree(g,355,-1,late);
    wire(0,24,383,6,21,ink);
    wire(41,3,339,1,8,ink);
    for(let j=0;j<16;j++){
      const u=58+j*18,t=(u-41)/298,v=Math.round(3-2*t+32*t*(1-t));
      box(u,v,1,4,ink);
      if(late){glow(u,v+6,10,j%2?'#ddce7660':'#ffad7260');dot(u,v+5,2,3,j%2?honey:peach);pt(u,v+6,snow)}
      else dot(u,v+5,2,3,cream)
    }
    for(const u of [11,49,340,376]){
      line(u,24,u,79,ink);if(late)lantern(g,u,70);else dot(u,69,5,7,rust)
    }
    for(let j=0;j<72;j++){
      const x=j*79%W,y=151+j*59%13;
      if(x>77&&x<313)continue;
      dot(x,y,5,4,j%2?pine:teal);line(x,y,x+j%4-1,y-6,mint)
    }
    for(const x of [60,320]){
      box(x,17,7,173,ink);box(x+1,18,4,169,rust);box(x+2,18,1,168,peach);
      for(const y of [29,79,137]){box(x-1,y,9,3,wine);box(x,y,8,1,gold)}
      line(x+3,19,x===60?14:374,192,ink);line(x+4,19,x===60?15:375,192,brassColor)
    }
    box(54,22,278,7,ink);box(55,23,276,3,brassColor);box(55,23,276,1,honey);
    for(let u=67;u<326;u+=12)box(u,24,2,9,snow);
    if(late){
      glow(185,189,140,'#8f6aae36');
      if(!reverse)g.poly('#ffedc01c',[52,171,82,37,303,37,303,147,55,177])
    }
  }
  const slate='#445684';
  function crowd(g){
    const {dot,line,box}=g;
    for(let j=0;j<7;j++){
      const x=82+j*36,y=197+Math.round((j-3)**2*.47),k=j===2?7:j===4?6:0;
      const jacket=['#6a84c3','#df7057','#56bcab','#c49867','#a575ab','#468b9a','#c4784e'][j];
      dot(x,y+16,17,4,ink);stool(g,x,y,1,peach);
      for(const d of [-1,1]){
        line(x+d*7,y-2,x+d*10,y+10,ink,4);
        box(x+d*10-2,y+10,9,3,ink)
      }
      shape(g,[x-13,y-3,x-10,y-19+k,x-4,y-23+k,x+7,y-22+k,x+14,y-12+k,x+12,y-3],jacket);
      line(x-9,y-16+k,x-12,y-3,cream);line(x-3,y-2,x+10,y-4,'#29253c8c');
      box(x-4,y-25+k,9,7,peach);dot(x,y-27+k,9,9,ink);dot(x+1,y-30+k,7,5,deep);
      if(j===1||j===4){dot(x+6,y-35+k,5,5,ink);box(x+4,y-33+k,5,2,red)}
      if(j===6){box(x-10,y-33,20,4,gold);box(x-15,y-30,31,3,honey)}
      if(j===0||j===3){line(x+10,y-13,x+15,y-24,gold);dot(x+15,y-24,7,8,cream);dot(x+15,y-25,5,6,honey)}
    }
  }
  function projector(g,f){
    const {dot,line,box,glow}=g;
    for(const d of [-1,1])line(35,180,35+d*22,220,ink,4);
    line(34,177,34,222,ink,5);
    for(const x of [20,46]){
      dot(x,148,13,13,ink);dot(x,148,11,11,slate);dot(x,148,10,10,blue);
      for(let i=0;i<5;i++){
        const v=(i*2/5+f/49)*Math.PI;dot(x+Math.round(7*Math.sin(v)),148+Math.round(7*Math.cos(v)),3,3,ink)
      }
      dot(x,148,2,2,gold)
    }
    box(10,160,44,28,ink);box(13,162,37,20,deep);box(14,163,35,2,slate);
    box(53,165,15,13,ink);box(53,167,11,3,steel);box(66,165,2,13,gold);glow(67,169,17,'#ffe3a57b');
    for(let i=0;i<6;i++)box(17+4*i,169,2,8,ink);
    dot(44,174,4,4,ink);dot(44,174,2,2,mint);line(16,197,49,197,brassColor,2)
  }
  const steel='#859cbe';
  function father(g){
    const {dot,box,line}=g;
    dot(62,216,45,6,ink);stool(g,53,185,2,red);box(66,214,7,2,sky);
    shape(g,[45,176,68,175,85,185,91,209,83,214,72,191,49,186],blue);
    line(83,194,85,210,slate,3);box(83,209,16,6,ink);box(87,210,10,2,steel);
    shape(g,[45,139,61,135,71,150,65,177,48,183,35,175,38,150],teal);
    path(g,[43,145,38,160,39,175],pine,4);box(47,136,13,9,brassColor);
    shape(g,[46,115,62,113,69,118,72,124,76,129,72,130,71,137,63,141,53,137,46,129],peach);
    dot(53,122,12,13,ink);dot(58,112,9,5,ink);dot(62,130,4,4,peach);
    line(63,117,68,116,ink,2);box(67,121,2,3,ink);line(66,135,70,133,wine);
    shape(g,[37,117,43,106,48,103,62,103,68,111,77,112,77,115,55,118,49,122],rust);
    line(46,107,62,105,peach,2);box(59,113,17,2,gold);
    path(g,[58,156,68,171,84,158],ink,7);path(g,[59,157,69,172,86,157],peach,5);
    line(57,148,64,159,mint,7);line(82,164,98,134,ink,3);line(83,164,99,134,gold);
    dot(96,138,12,13,wine);dot(96,137,11,12,honey);
    for(let j=-2;j<=2;j++)line(92,147,97+4*j,129+Math.abs(j)*2,brassColor);
    box(84,153,6,5,peach);box(85,156,5,1,rust);
    // 椅子旁边的绑绳和搪瓷缸。
    dot(17,203,12,5,ink);dot(17,203,10,3,rust);dot(17,203,7,2,ink);
    dot(113,204,6,6,snow);dot(113,204,4,4,ink);box(98,195,14,17,paleBlue);box(98,196,14,2,red);box(100,201,5,5,rose)
  }
  const paleBlue='#c4e4ee';
  function hanging(g,s,f){
    const {ctx,box,line,dot,star}=g,h=levels[lift(s)],rev=back(s),m=rev?302:81;
    box(67,29,251,h-26,ink);box(69,29,246,h-28,cream);
    box(72,30,240,h-29,'#d8d4bb');
    const depth=Math.max(0,Math.min(G,h-36));
    ctx.save();
    if(rev){ctx.translate(W,0);ctx.scale(-1,1)}
    ctx.drawImage(film(f),0,0,F,depth,76,36,F,depth);
    ctx.restore();
    if(rev)box(76,36,F,depth,'#ffe8ab1f');
    if(!night(s))box(76,36,F,depth,'#ffefdcca');
    for(let i=34;i<h;i+=5){box(70,i,2,2,brassColor);box(312,i,2,2,brassColor)}
    if(lift(s)===4){
      for(let i=0;i<9;i++)g.poly(i%2?'#77426c66':'#ffeece5e',[71+i*26,h-1,82+i*26,125+i%3*9,105+i*26,h-1]);
      path(g,[69,h-5,134,h-13,178,h-3,244,h-14,313,h-7],wine,2)
    }
    dot(m,38,9,9,cream);crescent(g,m,38,8,pine,cream);star(m+6,33,teal,2);
    box(59,h-3,267,7,ink);box(60,h-2,265,4,rust);box(60,h-2,265,2,honey);
    box(64,h-2,259,1,snow);
    for(const x of [70,307])box(x,h-2,7,6,pine);
    line(331,24,331,205,ink,3);line(332,25,332,205,honey);
    for(let i=0;i<5;i++){
      const y=levels[i],on=i===3;dot(332,y,6,5,ink);dot(332,y,5,4,on?red:sky);
      box(329,y-2,6,1,on?blush:snow);
      if(on){g.poly(red,[328,y,321,y-6,320,y+4]);g.poly(red,[335,y,343,y-4,342,y+6])}
    }
    path(g,[347,h,356,h-5,356,h+5,347,h],ink,3);g.poly(gold,[348,h,356,h-4,356,h+5]);
    box(315,h-2,10,5,teal)
  }
  const blush='#ffb797';
  function project(c,s,f=head(s)){
    const g=filmCanvas(c,W,K),rev=back(s),late=night(s);
    g.ctx.drawImage(layer('court'+rev+late,W,K,a=>court(a,late,rev)),0,0);
    hanging(g,s,f);
    if(late){
      if(rev)g.ctx.drawImage(layer('dad',W,K,father),0,0);
      else{g.ctx.drawImage(layer('crowd',W,K,crowd),0,0);projector(g,f)}
      for(let i=0;i<10;i++){
        const x=(i*71+Math.round(5*Math.cos(f/14+i)))%W,y=179+(i*53+Math.round(3*Math.sin(f/18+i)))%43;
        if(Math.floor(f/9+i)%3!==2)g.box(x,y,2,1,honey)
      }
    }else{
      g.line(0,198,384,214,'#f6c87566',6);g.box(105,163,174,4,'#ffdc9b44')
    }
  }

  const controls=[16,53,96,144],titles=['起飞','钻桥','碰月','落凳'];
  const ramp=(...items)=>'<div class="oac-row">'+items.join('')+'</div>';
  const note=text=>'<div class="oac-note" role="status">'+text+'</div>';
  const act=(key,label,n='',cls='tool')=>b('oac'+key,label,n,cls);
  const pick=(key,labels,value)=>labels.map((t,i)=>b('oac'+key,t,i,'tool','aria-pressed="'+(value===i)+'"')).join('');
  const canvas=(id,alt,w=W,h=K)=>'<canvas width="'+w+'" height="'+h+'" data-oac="'+id+'" role="img" aria-label="'+esc(alt)+'"></canvas>';
  const toScreen=()=>a('oacProject','去西巷放电影','primary');
  const clampFrame=v=>clamp(Math.round(v),0,frames);
  const meet=f=>f>=87&&f<=105;
  function caption(f,rev=false){
    if(f<=29)return '飞机从'+(rev?'右':'左')+'边晒衣架起飞';
    if(f<=46)return '机翼掠过桥栏，机身隐进桥洞';
    if(f<=65)return '纸飞机贴着江面穿过石拱桥';
    if(f<=86)return '机头往'+(rev?'左':'右')+'上方扬起';
    if(meet(f))return '机尖碰到'+(rev?'左':'右')+'边的月亮，订书钉一闪';
    if(f<139)return '纸飞机往红凳子滑下去';
    return '飞机落在缺了一点漆的红凳上'
  }
  const alt=s=>'西巷，'+(night(s)?'天黑以后。':'午后四点，太阳照在幕上。')+
    (back(s)?'幕背，绿月牙在右。':'机器旁，绿月牙在左。')+
    (night(s)?(back(s)?'有人坐在红凳上。':'前排七只凳子。'):'')+
    '卷杆在第 '+lift(s)+' 格。'+caption(head(s),back(s))+'。';
  const known={
    sun:'四点场在电影院小厅。西巷这块布晒着太阳，等七点半再看。',
    high:'横杆压住了画面下沿。往下拉到第三格的红结，让桥下的水也映在布上。',
    low:'横杆放得太低，布面起了皱。收起一格，认准红结。',
    wrong:'这边七只凳子，月牙在左。老观众记得它在右上角，绕到幕背看看。',
    find:'找机尖碰月亮的那一格。可以点「碰月」停下来，再用滑条挑相片。',
    stamp:'给回条补上售票口。票根上的开场时刻一直对，出错的是方向。',
    east:'东口只出不进。红箭头朝向三块五后来摆报的西口。',
    sent:'照片夹到 39 号下方。纸飞机的窗台还留了一格，想换一张随时能寄。',
    saved:'新照片到了纸飞机的窗台。玻璃板下仍收着第一次的合影。'
  };
  function problem(s){
    if(!night(s))return 'sun';
    if(lift(s)!==3)return lift(s)<3?'high':'low';
    if(!s.done){
      if(!back(s))return 'wrong';
      if(!meet(head(s)))return 'find';
      if(s.gate===1)return 'east';
      if(s.gate!==0)return 'stamp'
    }
    return ''
  }
  const hints=s=>Object.hasOwn(known,s.hint)?known[s.hint]:
    s.done?'回条已经寄好。天黑后，调好幕高，两面都能取景。挑一格送到纸飞机的小屋。':
    '把卷杆落到红结，绕去绿月牙在右上角的那一边。飞机尖碰月亮时，留下这一格。';
  function gate(s){
    return S.guest?'':ramp('<b>售票口</b>',pick('Gate',['西口','东口'],s.gate))
  }
  function ticketArt(s){
    const flip=!!s.flip;
    return '<article class="oac-slip'+(flip?' oac-correction':'')+'">'+
      '<header><b>'+(flip?'晚报　/　补正回条':'栖川电影院　/　存根')+'</b><span>2011.08.11</span></header>'+
      (flip?'<div class="oac-print"><b>39</b><span>售票口原印「东口」<br>应为 <em>西口</em>　←</span></div><small>周六凭当日票根，补看小厅四点场。</small>':
      '<div class="oac-print"><b>小厅</b><span>开场　下午四时<br>当日有效　·　存根勿弃</span></div><small class="oac-tear">沿齿孔撕开</small>')+
      '</article>'+ramp(S.guest?'':act('Flip',flip?'翻回蓝票':'翻到回条'),a('oacWest','看原告示'))+
      gate(s)+ramp(toScreen(),a('raceScraps-1','回到玻璃板下'))
  }
  function rol(s){
    const n=lift(s);
    return '<span class="oac-cord" role="slider" tabindex="0" aria-label="拖动卷幕绳，向下放幕" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="4" aria-valuenow="'+n+'" aria-valuetext="'+n+' 格"></span>'
  }
  function dropRow(s){
    const n=lift(s);
    return S.guest?'':ramp(act('Drop','↑ 收幕',-1),'<output class="oac-height">'+n+(n===3?' · 红结':' 格')+'</output>',act('Drop','↓ 放幕',1))
  }
  function stage(s){
    return '<div class="oac-picture">'+canvas('scene',alt(s))+(S.guest?'':rol(s))+'</div>'
  }
  function pathLabel(s){
    return (night(s)?'19:30':'16:00')+'　/　'+(back(s)?'幕背 · 树底下':'幕前 · 机器旁')
  }
  const ticks=(f,rev)=>'<span class="oac-counter">'+String(f).padStart(3,'0')+'/'+frames+'</span><span class="oac-caption">'+caption(f,rev)+'</span>';
  const picked=s=>s.done||Number.isInteger(s.gate)&&Number.isInteger(s.frame);
  function transport(s,reel=false){
    const f=head(s);
    const play='<button class="'+(picked(s)?'tool':'primary')+'" type="button" data-act="oacPlay" data-val="" aria-pressed="false" aria-keyshortcuts="Escape">'+playLabel()+'</button>';
    const actions=S.guest?'':ramp(reel?'':play,...titles.map((label,j)=>act('Mark',label,controls[j])));
    return '<div class="oac-transport"><div class="oac-readout">'+ticks(f,!reel&&back(s))+'</div>'+
      (S.guest?'':'<div class="oac-track">'+act('Step','前一格',-1)+
      '<input aria-label="逐格看底片" type="range" min="0" max="'+frames+'" value="'+f+'" step="1" data-oac-film aria-valuetext="'+caption(f,!reel&&back(s))+'">'+act('Step','后一格',1)+'</div>')+
      actions+'</div>'
  }
  function playLabel(){
    return reduce?'跳到下一段':'<span class="oac-motion">▶ 放映</span><span class="oac-still">跳到下一段</span>'
  }
  function projection(s){
    if(S.guest)return '<div class="oac-paper">'+canvas('front','西巷的露天银幕，纸飞机飞过月亮。')+'</div>';
    const after=s.done?ramp(act('Post','换一张寄到窗台','','primary'))+ramp(a('hutplane-3','去窗台'),a('raceScraps-1','看原合影')):
      gate(s)+ramp(act('Post','拍下这一格，寄回条','',picked(s)?'primary':'tool'));
    return '<section class="oac-kit"><div class="oac-head"><b>借我两寸天</b><span>'+pathLabel(s)+'</span></div>'+
      '<div class="oac-deck"><div class="oac-view">'+stage(s)+transport(s)+'</div>'+
      '<div class="oac-setup">'+dropRow(s)+ramp(pick('Side',['机器旁','绕到幕背'],s.side||0))+
      ramp('<b>西巷</b>',pick('When',['16:00','19:30'],night(s)?1:0))+
      after+ramp(a('oacKnot','拉绳记号'),a('oacTicket','翻 39 号票根'))+'</div></div>'+
      note(hints(s))+'<small>据旧画重绘的默片。用进度条左右键逐格看，放映时按 Esc 暂停。</small></section>'
  }
  function panel(id){
    const s=read();
    switch(id){
      case 'oacTicket':return ticketArt(s);
      case 'oacProject':return projection(s);
      case 'oacKnot':return '<div class="oac-paper">'+stage({...s,side:0,when:1,frame:53})+dropRow(s)+'</div>'+
        ramp(toScreen(),a('oacStitch','找两道绿线'));
      case 'oacReel':return '<div class="oac-paper">'+canvas('reel',caption(head(s)),F,G)+transport(s,true)+'</div>'+ramp(toScreen(),a('oacWings','为什么有人记反了'));
      case 'oacShade':return '<div class="oac-photo">'+canvas('oacShade','从机器旁拍的一排七只凳子，左下角露出一小截红腿。')+
        '<small>八月十三日　·　三块五旧照，照原来的位置补画</small></div>'+ramp(toScreen(),a('oacChairs','回去数凳子'));
      case 'raceScraps-1':return s.done?'<div class="oac-gift"><b>纸飞机　·　找齐了，正好八只。</b><p>当年四点场在小厅补看。晚上西巷放我的片子，爸嫌自己帽檐大，怕遮了别人，拎着红凳去了树底下。隔着幕，他看我的飞机从右往左飞。</p>'+
        canvas('original',alt(view(96,1)))+'<p>他指着月亮上的小亮点问，作业交上去前，钉子拔掉了吗？</p>'+
        ramp(a('oacTicket','翻回条'),a('oacProject','再放一次'),a('hutplane-3','看我窗台上的相片'))+'</div>':'';
      case 'hutplane-3':return s.done?'<div class="oac-gift"><b>纸飞机　·　我家窗台上的小银幕</b>'+
        canvas('saved',alt(saved(s)))+'<p>'+caption(saved(s).frame,back(saved(s)))+'。这回我坐在爸旁边，俩人总算往一边指了。</p>'+
        ramp(a('oacProject','自己换一格'),a('raceScraps-1','第八张凳子在哪儿'))+'</div>':'';
      default:return ''
    }
  }

  function oldPhoto(c){
    project(c,view(49));
    const g=filmCanvas(c,W,K);
    g.box(0,0,W,K,'#c38f5070');
    path(g,[60,211,68,183,71,213],wine,4);path(g,[61,210,69,184,72,213],red,2);
    g.box(66,180,4,35,ink);g.box(67,180,1,34,brassColor);
    for(let j=0;j<390;j++)g.box(j*97%W,j*67%K,j%3+1,1,'#ffe1944a');
    for(const x of [98,234,280])g.line(x,0,x+1,198,'#ffefa41f')
  }
  for(const id of ['oacKnot','oacShade'])Q.covers[id]=()=>Q.coverCanvas('data-oac="'+id+'"',W,K);
  function draw(c,s){
    const parent=c.closest('[data-oac-page]')?.dataset.oacPage;
    switch(c.dataset.oac){
      case 'scene':{
        const d=parent==='oacKnot'?view(53,0,lift(s)):s;
        project(c,d);c.setAttribute('aria-label',alt(d));break
      }
      case 'oacKnot':project(c,view(53));break;
      case 'oacShade':oldPhoto(c);break;
      case 'reel':filmCanvas(c,F,G).ctx.drawImage(film(head(s)),0,0);c.setAttribute('aria-label',caption(head(s)));break;
      case 'front':project(c,view(96));break;
      case 'original':project(c,view(96,1));break;
      case 'saved':project(c,saved(s));break
    }
  }
  function paint(root,s){
    const c=root.querySelector('canvas[data-oac]');if(!c)return;
    draw(c,s);
    const knob=root.querySelector('.oac-cord'),h=lift(s);
    if(knob){
      knob.setAttribute('aria-valuenow',h);knob.setAttribute('aria-valuetext',h+' 格');
      root.querySelector('.oac-height').textContent=h+(h===3?' · 红结':' 格')
    }
    const input=root.querySelector('[data-oac-film]');
    if(input){
      const f=head(s),text=caption(f,root.dataset.oacPage!=='oacReel'&&back(s));
      input.value=f;input.setAttribute('aria-valuetext',text);
      root.querySelector('.oac-counter').textContent=String(f).padStart(3,'0')+'/'+frames;
      root.querySelector('.oac-caption').textContent=text
    }
    const line=root.querySelector('.oac-note');
    if(line&&line.textContent!==hints(s))line.textContent=hints(s)
  }
  function set(root,s,k,v,save){
    if(S.guest||!root.isConnected)return;
    const firstFrame=k==='frame'&&!Number.isInteger(s.frame);
    s[k]=v;s.hint='';S.tasks.oac=s;
    if(firstFrame&&picked(s)){
      root.querySelector('[data-act=oacPlay]')?.classList.replace('primary','tool');
      root.querySelector('[data-act=oacPost]')?.classList.replace('tool','primary')
    }
    paint(root,s);if(save)persist()
  }
  // 只滚动游戏浏览器的纸面。能放下整台机器时一起看，窄窗优先留住画面和正在操作的按钮。
  function frameView(root,control){
    const viewport=root.closest('#paper'),deck=root.querySelector('.oac-deck');
    if(!viewport||!deck||!control)return;
    const view=viewport.getBoundingClientRect(),limit=view.height-12;
    const kit=deck.parentElement.getBoundingClientRect(),picture=deck.querySelector('.oac-picture').getBoundingClientRect();
    let box=kit.height<=limit?kit:deck.getBoundingClientRect();
    if(box.height>limit){
      const target=control.getBoundingClientRect(),top=Math.min(picture.top,target.top),bottom=Math.max(picture.bottom,target.bottom);
      box=bottom-top<=limit?{top,bottom,height:bottom-top}:target
    }
    if(box.top>=view.top+5&&box.bottom<=view.bottom-5)return;
    viewport.scrollTop+=box.top-view.top-Math.max(6,(view.height-box.height)/2)
  }
  function grip(el){
    const root=el.closest('[data-oac-page]');
    let id=null,start=0;
    function drag(e,save=false){
      const r=el.getBoundingClientRect(),n=clamp(Math.round((e.clientY-r.top)/r.height*5-.5),0,4);
      set(root,read(),'height',n,save)
    }
    Q.dragSurface(el);
    el.onpointerdown=e=>{
      if(id!==null||e.button!==0)return;
      pause(false);e.preventDefault();id=e.pointerId;start=lift(read());
      el.focus({preventScroll:true});el.setPointerCapture(id);drag(e)
    };
    el.onpointermove=e=>{if(e.pointerId===id)drag(e)};
    el.onpointerup=e=>{if(e.pointerId===id){id=null;drag(e,true);frameView(root,el)}};
    el.onpointercancel=e=>{if(e.pointerId===id){id=null;set(root,read(),'height',start,true)}};
    el.onkeydown=e=>{
      if(e.altKey||e.ctrlKey||e.metaKey)return;
      const d={ArrowUp:-1,ArrowDown:1,ArrowLeft:-1,ArrowRight:1}[e.key];
      if(!d&&e.key!=='Home'&&e.key!=='End')return;
      e.preventDefault();e.stopPropagation();pause(false);
      set(root,read(),'height',d?clamp(lift(read())+d,0,4):e.key==='Home'?0:4,true);frameView(root,el)
    }
  }
  function hydrate(el){
    const s=read();
    for(const c of el.querySelectorAll('canvas[data-oac]'))draw(c,s);
    for(const knob of el.querySelectorAll('.oac-cord'))grip(knob);
    for(const input of el.querySelectorAll('[data-oac-film]')){
      input.oninput=()=>{
        pause(false);set(input.closest('[data-oac-page]'),read(),'frame',clampFrame(+input.value),false)
      };
      input.onchange=()=>{frameView(input.closest('[data-oac-page]'),input);persist()}
    }
    for(const kit of el.querySelectorAll('.oac-kit'))kit.onkeydown=e=>{
      if(e.key==='Escape'&&movie){e.preventDefault();e.stopPropagation();pause(true)}
    }
  }
  let movie=null;
  function pause(save){
    if(!movie)return;
    const {handle,button}=movie;cancelAnimationFrame(handle);movie=null;
    if(button.isConnected){button.innerHTML=playLabel();button.setAttribute('aria-pressed','false')}
    if(save&&!S.guest)persist()
  }
  function play(root,s,button){
    if(!night(s)){s.hint='sun';paint(root,s);persist();return}
    if(reduce||S.quiet){set(root,s,'frame',controls.find(x=>x>head(s))??0,true);return}
    const start=performance.now(),frame=s.frame===undefined||head(s)>=frames?0:head(s);
    const show=movie={button,handle:0};
    button.textContent='Ⅱ 暂停';button.setAttribute('aria-pressed','true');
    set(root,s,'frame',frame,false);
    function tick(now){
      if(movie!==show)return;
      if(S.guest||document.hidden||S.hidden||!root.isConnected||dlg.open||S.quiet){pause(true);return}
      const f=clamp(frame+Math.floor((now-start)*.012),0,frames);
      if(f!==head(s))set(root,s,'frame',f,false);
      if(f===frames){pause(true);return}
      show.handle=requestAnimationFrame(tick)
    }
    show.handle=requestAnimationFrame(tick)
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(true)});
  function refresh(root,key,val,button,s){
    const focused=document.activeElement===button,keyboard=button.matches(':focus-visible');
    root.innerHTML=panel(root.dataset.oacPage);hydrate(root);
    let next=[...root.querySelectorAll('[data-act]')].find(b=>b.dataset.act===key&&b.dataset.val===val);
    if(key==='oacPost'){
      const to={sun:'[data-act=oacWhen][data-val="1"]',high:'.oac-cord',low:'.oac-cord',
        wrong:'[data-act=oacSide][data-val="1"]',find:'[data-act=oacMark][data-val="96"]',
        stamp:'[data-act=oacGate]',east:'[data-act=oacGate]',sent:'[data-go="raceScraps-1"]',saved:'[data-go="hutplane-3"]'};
      next=root.querySelector(to[s.hint])||next
    }
    if(focused)next?.focus({preventScroll:true});
    if(keyboard||key==='oacPost')next?.scrollIntoView({block:'nearest',inline:'nearest'})
    frameView(root,next)
  }
  Q.modules.push({
    block(r){
      if(!r.id.startsWith('oac')&&r.id!=='raceScraps-1'&&r.id!=='hutplane-3')return '';
      const html=panel(r.id);
      return html?'<section class="oac" data-oac-page="'+r.id+'">'+html+'</section>':''
    },
    hydrate,
    leave(){pause(false)},
    action(key,val,button){
      if(!key.startsWith('oac')||S.guest)return false;
      const root=button?.closest('[data-oac-page]');if(!root)return false;
      if(key==='oacPlay'&&movie){pause(true);return true}
      pause(false);
      frameView(root,button);
      const s=read(),n=+val;
      S.tasks.oac=s;s.hint='';
      switch(key){
        case 'oacGate':s.gate=count(n,1,0);break;
        case 'oacWhen':s.when=count(n,1,1);break;
        case 'oacFlip':s.flip=!s.flip;break;
        case 'oacDrop':set(root,s,'height',clamp(lift(s)+n,0,4),true);return true;
        case 'oacStep':set(root,s,'frame',clampFrame(head(s)+n),true);return true;
        case 'oacMark':set(root,s,'frame',clampFrame(n),true);return true;
        case 'oacSide':s.side=count(n,1,0);break;
        case 'oacPlay':play(root,s,button);return true;
        case 'oacPost':{
          const fail=problem(s);
          if(fail)s.hint=fail;
          else{
            s.hint=s.done?'saved':'sent';s.done=true;
            s.saved={frame:head(s),side:back(s)?1:0}
          }
          break
        }
        default:return false
      }
      refresh(root,key,val,button,s);persist();
      if(s.hint)notify(known[s.hint]);
      return true
    }
  })
})();
