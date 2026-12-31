(() => {
 'use strict';
 const A='茶缸盖',B='小茶匙',C='铜哨子',D='打孔纸',E='八号橘子',H='图书角',V='小半卷',G='电波糖';
 function post(id,site,title,author,at,text,opts){
  Q.page(id,site,title,author,at,text,opts);
  return (name,date,body,links=[])=>Q.reply(id,name||author,date,body,{links})
 }
 (Q.more['ndlGroup-4']??=[]).push(['pgrFind','带一句话，想起一只夹在腰上的旧机器']);
 (Q.more['reuorange-2']??=[]).push(['pgrCups','两个橘子画完，杯子还是分不清']);
 Q.echoPlace(D,t=>!!t.pgr?.done,'ndlGroup-4','门缝里给你留了新到的一句');
 Q.echoPlace(E,t=>!!t.pgr?.done,'reuorange-2','两个搪瓷杯旁边，收好你的便条');

 const find=post('pgrFind','forum','旧物摊捡回一只寻呼机，皮夹子还挺精神',D,'2013-04-14 12:25',
  '南门摆摊的大叔摆了张小纸，写「谁还记得怎么叫人」。腰上别个黑盒子，给他递一张纸条，他就学着滴滴响两下，把纸条抄在小本上。我忍不住多递了一张。摊散了，他把盒子留在我店里了。',
  {board:'跳蚤市场',tags:'寻呼机 传呼机 传呼台 寻呼台 BP机 BB机 BP 机 传呼鸡 寻呼鸡 呼机 腰间 旧物摊 带话 黑盒子',
   links:[['ndlGroup-4','上回我托街坊带话'],['pgrClip','旧机正面和背夹'],['pgrSheet','本子后来搁进了资料室'],['pgrDesk','翻手抄页，试收一条新留言']]});
 find(A,'2013-04-14 12:48','没落下，说好给你们收旧东西的那位老师。老师个子有这么高，骑辆小车，车把上扎一截粉笔。');
 find(H,'2013-04-14 12:52','「这么高」那段我得过去看你比划才行。车把上那截是气门芯，粉笔一下雨就没了。');
 find(D,'2013-04-14 12:56','敢情是您。下午取？先说好，小本我留着学写字。上面那人一行挤二十来个，我只能写八个。');
 find(A,'2013-04-14 13:03','今天摊上的随便拿。皮套里老早那几页我撕下来了，得问问上头说话的人。');
 find('风扇二档','2013-04-14 13:23','这夹子夹过我一把。别在裤腰上搬箱子，一弯腰就想站起来。');
 find(C,'2013-04-14 14:21','茶缸师傅，你是咱们夜校那位吗？每天下课有个人站炉子边上，一看见我就把手往下按。');
 find(A,'2013-04-14 15:06','你吹口哨太响。水壶嘴也响，你俩一块儿来，我得靠看水汽猜。');
 find(B,'2013-04-14 19:48','我爸回家还在喊「请讲」。我妈揭开汤锅，只朝他比画了个碗。什么时候在摊上学的这一手？');

 const clip=post('pgrClip','pic','传呼机背面有道弯，原来能挂半只茶缸',H,'2013-04-15 09:43',
  '老师傅送来的。正面一块灰玻璃，下排三个钮，背夹被拗成个小弯。机器交来时就没电池，屏上的字是为拍照照着抄件描在胶片上的。那本装订过的小册子还在家里找。',
  {tags:'皮夹 背夹 BP机 BB机 汉字寻呼机 腰夹 旧电器 门洞',links:[['pgrFind-4','有一叠纸另放了'],['pgrSheet','先收进来的抄页'],['pgrDad','师傅自己讲那个弯']]});
 clip(A,'2013-04-15 10:01','茶缸有点重，我把它扣在杯耳上，只挂过空的。碰上跑楼梯，一步响一声。');
 clip(B,'2013-04-15 12:05','这件事我作证。小时候在楼道里数到第十八响就去开门。');
 clip(C,'2013-04-15 12:50','我当年以为您是收电费的。每月数到十八就把作业本从台灯底下挪到窗边。');
 clip('四号电池','2013-04-15 13:10','小玻璃左下角那个小锁是什么意思？我爸原来那只有个小喇叭。');
 clip(A,'2013-04-15 13:51','这台能留住几句舍不得删的。收太多新话怕它给顶掉，我还拿本子抄。');
 clip(H,'2013-04-16 08:35','正面那片透明胶上有个反过来的「烫」，有人把它挨过水壶了？');
 clip(B,'2013-04-16 12:19','是我买的一沓贴画。贴壶的那张别拿手搓，搓掉了我还得再给您画一张。');

 const sheet=post('pgrSheet','room','开水房夹页　九月十八日，先存中间这一行',H,'2013-04-21 14:09',
  '送来一页窄条。茶缸师傅和女儿说好可以贴出这一句。纸边划过两道铅笔，像是描过什么轮廓。日期补全是 1999 年 9 月 18 日。夜校那天有场小演出，老礼堂里临时加了两排长凳。',
  {tags:'1999 旧寻呼 手抄传呼 开水房 坐满了 夜校汇演 小茶匙 爸 别来了 18点16分',
   detail:'18:16　小茶匙呼　爸，前头坐满了。您别往里来了。\n页脚的小字　帮我给我爸说。慢点念，他要抄。\n收存时纸夹扣着一枚干扁的金属圈。翘着的那面朝上放。',
   links:[['pgrClip','装纸的那只皮套'],['pgrSeat','大合影里有谁'],['pgrBook','七年以后交来的一整页'],['pgrDesk','按时间翻前后几条']]});
 sheet(C,'2013-04-21 14:19','我报的幕。师傅那晚没来？收工数凳子，边上有一张凳面是干的，别的都有汗。');
 sheet(D,'2013-04-21 14:26','前排挤得挺厉害。我哥拿了两把扇子过去，一把扇自己，一把横过来给人占座。');
 sheet(B,'2013-04-21 15:10','我在幕后头，那一扇门从里面推不开，冲着气窗喊了半天。给他报完这句话可把我急坏了。');
 sheet(A,'2013-04-21 15:47','门口那个小伙子，你把板凳翻过来看看。不认得人，总还认得自己写的大字吧。');
 sheet(C,'2013-04-21 16:01','我在板凳背上写过一句「请勿踮脚」。那天那张？');
 sheet(A,'2013-04-21 16:09','两个字，给我留的。你写了个什么「响」。');
 sheet(C,'2013-04-21 16:34','音响？我先找找相片。越说越糊涂。');
 sheet(H,'2013-04-22 08:50','纸条底下还有半个圆弧。手边有那个年代的讲义本，帮着比个大小，别拿胶水往上贴。');

 const seat=post('pgrSeat','dv','夜校那年谢幕，坐人的地方全入镜了',C,'2013-04-23 21:02',
  '我拿来的相片右下角能看见门轴，最前头一排还有小孩的脚。没找着开水房的师傅。问他当时坐哪儿，他说一直提着俩缸子。后面的同学，你们谁记得那出《江上起雾》？',
  {tags:'夜校 礼堂 谢幕 坐满 江上起雾 水房 手抄 传呼',links:[['pgrSheet','他说别往里来'],['pgrRain','后来翻出一小段声音'],['pgrBell','司仪那件白衬衫']]});
 seat(V,'2013-04-23 21:21','从镜头那边往回数，一共五个人在冲你招手，你这手举得比他们还高。');
 seat(C,'2013-04-23 21:31','我急着喊后面拍照的退两步，把门外也拍进去。他退了，撞在灭了的灯泡上。');
 seat(B,'2013-04-24 12:14','找我就看桌子底下伸出来的那双布鞋。有人把我的稿子掉在台沿下面。');
 seat('阿卷的同桌','2013-04-24 13:06','台口那块布上有一对印，跟咱们食堂倒盆时留下的一样。');
 seat(C,'2013-04-24 18:52','我还记得最后雾里头过去一趟船，叮嚓一声，人都叫好。做这声的是谁？');
 seat(A,'2013-04-25 07:24','借我看看你那张相片的背面。要是背面也洗出来，大概能照着我。');

 const cups=post('pgrCups','forum','谁在旧物摊给我画的橘子？两只一起举起来看看',B,'2016-07-23 16:50',
  '中午拿过去两只白地蓝边的搪瓷杯。好不容易碰上一位能画的，我一扭头买瓶汽水，回来两边都长出一颗橘子。我们家要分开用，劳驾再给其中一只添点什么。',
  {board:'跳蚤市场',tags:'两个搪瓷杯 搪瓷缸 茶缸 画橘子 开水房 八号橘子 旧物摊',
   links:[['reuorange-2','画橘子的本人也在找我'],['pgrMarks','杯子翻过来，底下各有一个月牙'],['pgrDesk','当年为什么非得带两个杯子']]});
 cups(E,'2016-07-23 17:13','我我我。刚回家，手里墨都没洗干净。你说凭我喜欢，我最喜欢的只有这么一样。');
 cups(B,'2016-07-23 17:18','手艺挺好的，画的连叶子方向都一样。爸指定要左手那颗。现在请问哪颗在左边？');
 cups(A,'2016-07-23 17:27','我端起来磕一磕就知道。');
 cups(E,'2016-07-23 17:39','别！刚描完，磕掉还得再来。右边的我加一粒露珠吧？');
 cups(B,'2016-07-23 18:28','露珠请点在我这只上。我爸端他那颗往桌边上碰了三下，让我找一张旧凳子，再演一次。');
 cups(C,'2016-07-23 19:03','凳子你们先别找。看看底下有没有刻字，姓什么的一般刻在把手旁边。');
 cups(A,'2016-07-23 19:10','姓搪，单名一个瓷。');
 cups(E,'2016-07-24 10:21','带露珠那只擦干了没？我忘了跟你讲，那一面朝外看。你家老爷子刚才在街口拿它当放大镜使。');
 cups(B,'2016-07-24 12:05','擦干了。后来不用露珠我们也分得开，杯脚有两道缺口，对拢了一大一小。',[['pgrMarks-2','能拼上半个圆']]);

 const marks=post('pgrMarks','pic','两个蓝边缸子，碰出一大一小两块白',E,'2016-07-24 15:33',
  '左边一颗橘子，右边一颗还有点露水。我给右边那只补画的时候，把它倒扣在桌面上，小姑娘凑过来说，怪不得。你们看下面那一对缺口，旧的，今天一片也没掉。',
  {tags:'搪瓷缸 杯底 露珠 两只杯子 橘子缸 蓝边缸子 月牙 旧物摊',
   links:[['pgrCups','谁要分杯子'],['pgrRain','一个响得细，一个响得闷'],['pgrClip','夹在把手上的黑盒子']]});
 marks(A,'2016-07-24 16:08','磕得深那只给我。还想拿一把干绿豆，倒进浅的那只试一试。');
 marks(B,'2016-07-24 16:15','两只倒着一拼，月牙跟纸条底下那个半圆差不多大。我爸说原来是拿来垫杯子的纸。');
 marks(C,'2016-07-24 16:51','干绿豆！师傅，我记得当年听见后台有人淘米，怎么是绿豆？');
 marks(A,'2016-07-24 17:04','米跟绿豆我还分得开。米那次是用饭盒，忘了扣盖。');
 marks('四号电池','2016-07-24 17:37','慢着，谁家还把杯子底朝上挂着？我家这么挂过两回，水滴下来全淌袖子里。');
 marks(B,'2016-07-24 18:05','把手靠墙，下面搁碟子。爸有一回半夜起来听见窗台当当响，拿了把伞去收衣服，回来摸摸，外头没下。');
 marks(E,'2016-07-25 09:43','帮我给两只杯子留句话，哪天你们能把雨招来，请朝我阳台这边下。');

 const rain=post('pgrRain','radio','听众带里那场雨，有人咬了一口',G,'2016-07-29 21:40',
  '今天收了截旧录音。开头雨沙沙响，停了两拍，靠近话筒的位置有人嘎嘣一下。后头响了个短的金属声，隔一会儿又响一长一短，像是有条船靠岸。谁要的《江上起雾》，来认。',
  {tags:'夜校 汇演 录音 碰杯 绿豆 雨声 江上起雾 两声 船靠岸',detail:'听写页　沙沙沙……沙沙……咔。\n女声很轻　别吃，不能再少了。\n小声笑。拍手，拍手。叮。几个人拖长声音喊到了。又有人拍手，叮当。\n末尾一片掌声。纸盒外头写「西边留门」。',
   links:[['pgrSeat-5','报幕员记得的那条船'],['pgrMarks-3','淘米还是绿豆'],['pgrBand','夹在旧节目单里的纸']]});
 rain(C,'2016-07-29 21:52','咬东西的是我。我想试试这一碟是生的还是熟的。');
 rain(G,'2016-07-29 22:03','我那会儿已经在收磁带。盒上一般写歌名，你们怎么写了一道门？');
 rain(B,'2016-07-29 22:14','带子换过盒。西门闩重，得有人站在里头先解开。那天排练到半截才发现给插上了。');
 rain(A,'2016-07-30 07:13','就为这道门，台上那位送我两个响。拿旧报纸打卷，把门闩给够下来的。');
 rain(B,'2016-07-30 12:42','把两下拍手后头那段留给我吧。第一次我听过。多出来那声，大家拍手拍得太响，我没听清。');
 rain(V,'2016-07-30 14:05','左耳听到的是搪瓷磕搪瓷。换右耳听，还是左耳那边的声音。回去要换耳机了。');
 rain(C,'2016-07-31 10:47','那个长的，到底是原先带子上的，还是临时敲出来的？我那张节目单只写了放音。');
 rain(G,'2016-07-31 16:36','台上有人刚想说话又咽回去了，听着像一句「咋又」。你们问问后台。');

 const band=post('pgrBand','press','旧节目单上的「放音」两字，背面有人改了',C,'2020-03-11 14:04',
  '整理老礼堂的节目单，翻到一张铅笔圈过的。正面写电台借的雨声带，背面写「放不出，问水房」。转过来才看到后头另半张，夹着张取暖瓶的小凭条，纸背上还留了两声拍手的画法。',
  {board:'读者的抽屉',tags:'夜校旧节目单 江上起雾 水房 绿豆放音 拍手 后台 传呼',
   detail:'1999 年 9 月 18 日　夜校小汇演　第六个节目《江上起雾》。\n纸背铅笔　「凳背朝门，坐下好使劲。水声摇。船到，拍两下。等一下，留给后排同学喊。」\n凭条边上印的是蓝色空暖瓶，背面和另一张纸的圆弧可以接起来。',
   links:[['pgrRain','听写纸上多出来的那一声'],['pgrSheet-6','凳背那两个字'],['pgrBook','水房抽屉的另一本']]});
 band(H,'2020-03-11 15:12','那张暖瓶票右边缘，是不是有个剪得不太好的小尖？我这儿正好缺一角。');
 band(A,'2020-03-11 15:32','这张是我切的，每年发一叠，旧的撕下来，接着往背面记谁呼过我。');
 band(C,'2020-03-11 15:50','找到了，当年拿水房的票练报幕。一直念「请下面」，同桌把请字给我涂了，听上去我就成了卖面的。');
 band(B,'2020-03-11 16:14','我那天用过的台词页还在。借我看看背面的笔迹。');
 band('旧铅字','2020-03-11 18:36','两只手画在一起，底下三道竖的。一看到就想跟着拍。');
 band(A,'2020-03-12 07:16','别拍第三下，后排还得留一口气。');
 band(B,'2020-03-12 12:18','我把家里放茶叶的铁箱倒空了。有整本取水票，底下那张写着「不要满的」。');
 band(H,'2020-03-12 13:47','你们愿意的话，把准许别人看的挑几句，我按上头时间编进同一页，号码不用抄。');

 const book=post('pgrBook','room','取水票的背面，抄了十条传呼',H,'2020-03-21 09:26',
  '当年茶缸师傅守着炉子，听到腰上响就按开来，把字抄在一截取水票上。纸头有大有小。大家同意公开的是同一天的十条，照票上的时分排。空当里有没有别的话，没人凭这个猜。',
  {tags:'1999 年 9 月 18 日 传呼记录 传呼机 寻呼机 寻呼留言 手写 水票 老礼堂 小茶匙 开水房 寻人',
   detail:'物件为纸上抄本，铃声、机器外观只作展览示意。原件还给了家人。页中保留三人的公开称呼，不收用户号码和回电地址。\n入藏袋内另有一张卷边合影。凳背铅笔「拟响」二字，铜哨子说是临时想出来的写法。等到谢幕开灯，凳子已经被推到西边幕布后头了。',
   links:[['pgrDesk','一条一条翻手抄本'],['pgrSheet','先前单独夹出来的那句'],['pgrBand','节目单反面'],['pgrEcho','他们后来把两只缸子又端上来了']]});
 book(C,'2020-03-21 10:27','拟响！音响那张另有人占了，台下做声音的又得有个位置，我写的时候觉得好极了。');
 book(A,'2020-03-21 10:41','坐下来脚还得够地。脚底下那盆豆，左晃右晃，凳子也往边上走。');
 book(B,'2020-03-21 11:08','第一次找到整本。大家误会那句别来了，我还真以为是我少报了一个字。前后抄开的纸给装在三个地方。');
 book(H,'2020-03-21 11:26','小茶匙，你家那只橘子杯底印能接上外页，隔着几行的地方怎么还有一圈白？');
 book(B,'2020-03-21 11:39','第二只往上摞，里头那只缸口就卡在那儿。那上头的橘子是好多年以后才画的。',[['reuorange-2','前几年搁摊子上画过']]);
 book(C,'2020-03-22 08:20','节目单原来打算放带子。那晚台边上坐了位会下雨的师傅，别漏写。');
 book(A,'2020-03-22 09:09','雨是摇出来的，靠岸那声是两只杯子碰的。至于多响那一下，你把当晚最后一条报给我听听。');
 book(H,'2020-03-22 10:32','末尾我留在机子最右边了，按一下到尾。后来加的讲解会另亮一盏灯。');

 const dial=post('pgrDial','forum','谁还会说「请讲，给您转过去」',D,'2016-08-01 12:13',
  '天热，摆旧机器的师傅又来坐。小孩按着那个黑盒子喊「喂喂喂」，喊两声没动静，就拿起我的打孔钳子对着嘴讲。各位几十岁的小朋友，出来给咱们演一回。',
  {board:'闲话家常',tags:'传呼台 呼台 寻呼台 请讲 寻呼员 传话 BP机 中文传呼机 怎么回话',
   links:[['pgrFind','摊上那个会叫的师傅'],['pgrDesk','资料室拿纸条做了个能收话的网页']]});
 dial(B,'2016-08-01 12:21','我那会儿要先找公用电话。打给台里，报完找谁，坐席说请讲，才把要带的话念出来。');
 dial(C,'2016-08-01 12:34','头一回请她转话，本想讲得客气些，说了句「麻烦您跑一趟」。对方忍着没笑，给我复述了两遍。');
 dial(A,'2016-08-01 13:48','我腰上这只只管收，回话得另找地方。她娘呼我问黄瓜要几根，菜都快炒好了，我才摸到值班室的电话。');
 dial(B,'2016-08-01 14:01','怪不得我吃完饭，妈又追着给我塞根黄瓜。');
 dial(G,'2016-08-01 15:20','也有人先把要说的写好，等人家说请讲，就照着纸念。我练了两回，还是会顺口把句号也念上。');
 dial(D,'2016-08-01 15:42','那我懂了。甲递话给乙，乙往丙的盒子里一送，丙想回话出门走半条街。我们店在楼底下，我朝上吆喝一声就省两道。');
 dial('筷子笼','2016-08-01 17:08','你今天这一声，楼上给你吊下来三个菜篮子。麻烦你帮忙区分一下桃子是谁要的。');

 const desk=post('pgrDesk','room','寻呼台展柜　给开水房带一句话',H,'2020-04-03 08:45',
  '从「别往里来」这一条开看。按前后两键，或者挑个钟点，看看是谁又呼了他一回。〔2023 年 8 月补〕有人认领了几句话的来历，在展柜里点「请台里问问」，过一会儿就有回音。',
  {tags:'寻呼台 寻呼机 寻呼鸡 寻呼器 寻乎台 寻呼抬 传呼台 传呼机 传乎机 传呼鸡 BP机 BB机 B P 机 BP 机 拷机 腰机 汉字机 呼叫器 老寻呼机 老传呼机 传呼留言 收留言 水房 寻呼记录 别往里来 取水票',
   links:[['pgrBook','十张票的入藏单'],['pgrDial','以前怎么给人带话'],['pgrRain','听写下来的两下拍手'],['pgrEcho','读读后来加的回音']]});
 desk(A,'2020-04-03 09:14','你们给这台配的背夹太新，一看就没被我别过。');
 desk(H,'2020-04-03 09:26','本来按原样画的。有位老师说像根问号，我就给它掰直一点。');
 desk(C,'2020-04-03 09:34','看到末尾我催师傅出来谢幕那条了。你们谁能教我怎么翻回西门？');
 desk(B,'2020-04-03 10:07','往里写「门」，前头那一串小钟点就剩几个。翻一条还能看这句前面的事。');
 desk(G,'2020-04-03 10:25','我敲了个「叮当」没找着。总觉得那天录音里每个人都要说一回。');
 desk(H,'2020-04-03 10:39','纸上写的是「碰」。你改写这个。机器只收了纸头原来写下的字，带上的声音我放在电台。',[['pgrRain','那声之前咬的是什么']]);
 desk(A,'2020-04-03 11:03','我敲的是「谢幕」。你们把西边那把凳子挪近一点，我在布后面坐着听人家给我鼓掌。');
 desk(B,'2020-04-03 12:16','下回加问话的时候，这句得归我答。爸只要听到有人拍手，指头就先往杯把上摸。');
 desk(H,'2023-08-13 13:50','这一回三位都来了，新录的回话单放在黄灯底下。旧页留着当年的日子，分开看。',[['pgrEcho','周日午后的值台人']]);

 const echo=post('pgrEcho','forum','夜校那场雨，今天拿一把绿豆重下一回',C,'2023-08-13 11:06',
  '开水房师傅把家里的豆带来了，往杯子里一倒，我才想起来原先得拿个浅盆。你们借我一只铁皮果盘行不？下午在资料室里碰头，顺便把展柜的值台话补齐。',
  {board:'栖川街坊',tags:'江上起雾 绿豆 下雨 寻呼台 值台 展柜 补录 余音',
   links:[['pgrDesk','展柜能收回话了'],['pgrBand','翻那张节目单'],['pgrCups','两只缸子还认得出来吗']]});
 echo(A,'2023-08-13 11:27','当年用的是那个掉了把的铝盆。新的太深，响起来像有人在磨刀。');
 echo(E,'2023-08-13 11:49','果盘我有。今天搪瓷杯不能再敲了，那粒露珠前两年掉了，还没找着地方补。');
 echo(B,'2023-08-13 12:04','这回我带了两只新缸子。借你的果盘垫在底下，一会儿要下两场，小场给师傅练练手。');
 echo(D,'2023-08-13 12:59','门外头都听着了。要是缺人往里递话，我店门上还挂着那口信封。');
 echo(C,'2023-08-13 13:41','报个平安，豆子回回都有数。这回闭嘴的功夫全拿来拍手，末尾那段也没错过。');
 echo(A,'2023-08-13 14:04','谢幕我也出来啦，坐在人家头一排，两个袖子让你们挤得全是褶。');
 echo('小满格','2023-08-13 14:48','八号橘子借了我一支白笔。我们把那粒露珠补回原处，又在另一只杯把上写了个小小的西。');
 echo(B,'2023-08-13 15:19','西门那道缝，开这么点就够看见台上了。我爸说他当年坐的才是头排。');

 Q.people[A]={id:'pgrDad',ico:'ship',sig:'水响两遍，慢点揭盖。',online:'早茶沏上，等叶子沉下去',hobby:'替搪瓷缸配盖子，把绿豆摇成雨声',friends:[B,C,E,'四号电池'],avatars:['2013 拗弯的背夹','2016 一对歪把搪瓷杯','2023 滚到桌边的绿豆']};
 const dad=post('pgrDad','home','茶缸的盖子，比茶缸走得远',A,'2013-04-14 15:51',
  '我给夜校烧过十来年水。打好水盖子往桌上一放，拿了瓶人就走。背夹掰弯容易挂，我每天临下班挑一只剩下的盖子带回去，明天再带回来。它要多坐两趟车。',
  {skin:'pixel',tags:'茶缸盖 开水房 传呼机 绿豆 壶嘴',links:[['pgrClip','这只夹子如今的模样']]});
 dad(B,'2013-04-14 19:50','难怪。那几年我妈打发我到车站迎你，一听见叮当响就把手摊开。');
 dad(A,'2013-04-15 06:51','摊开手也得检查一下。上回带走我五毛钱，缸盖让人踢进站牌底下。');
 dad(C,'2016-07-23 20:12','老师傅，我有只茶缸没盖。蓝边，上头一排大红字，能不能给我配个合适的？');
 dad(A,'2016-07-24 07:10','先把红字报来。要是写着礼堂公用，你就直接还给人家。');
 dad(A,'2020-03-12 08:54','一大早翻票根。许多人到末了还剩半壶水的票，我在下面画半个圈，第二天再添半个。');
 dad(H,'2020-03-12 13:56','给我留一张画满的吧。看了这么多年印花，没想到还有手画的。');
 dad(A,'2023-08-12 07:20','明天去摇雨。我拿杯子倒了把绿豆，杯盖扣不牢，小的滚得比大的远。',[['pgrEcho','人齐了开演']]);

 Q.people[B]={id:'pgrKid',ico:'mail',sig:'勺柄朝外，茶叶朝下。',online:'打完午饭，歇在水池边翻两页',hobby:'把小戏的台词抄在旧包装纸上，陪父亲重演一场雨',friends:[A,C,E,G],avatars:['2013 陷进茶叶的小匙','2020 卡在门缝的卷报纸','2023 掌心一声脆响']};
 const kid=post('pgrKid','home','小勺搁在热水瓶边上，记得拴根绳',B,'2013-04-19 12:02',
  '上夜校那阵我背台词，嘴里念两句就舀一勺茶叶丢进杯子里。等背全一段，冲上去半杯水，茶叶全涨开，勺子捞不出来了。',
  {skin:'lemon',tags:'小茶匙 台词 夜校 江上起雾 1999 传呼',links:[['pgrSheet','一张请人慢点念的纸条']]});
 kid(A,'2013-04-20 07:09','我以为你要给一层楼的人泡茶，赶紧又去提了一瓶。');
 kid(B,'2013-04-20 12:19','整整一宿没睡着。后来上台前喝白水。');
 kid(B,'2016-07-24 12:52','新画的杯子一个给爸，一个给我。我爸把原先那把茶匙从罐头瓶里翻出来，拿它量两只搪瓷杯哪只深。');
 kid(E,'2016-07-24 15:45','我知道！带露珠那个深。画时不小心把笔掉进去了，手指头碰不着笔帽。');
 kid(B,'2020-03-13 12:28','写着我名字的那张水票找到了。纸上就短短一句，做女儿的看着都像在发脾气。我要把后头那几张一起找出来。');
 kid(C,'2020-03-13 17:49','你当年讲得可急。找我借硬币的时候，从让我先摸哪边的裤兜都替我想好了。');
 kid(B,'2023-08-13 12:07','把茶匙塞回口袋，一走路裤边就叮当响。到门口我一拍手，里头跟我一块响。',[['pgrDesk','问问末尾哪几声是真的']]);

 Q.people[C]={id:'pgrBell',ico:'star',sig:'有请下一位。站近一点，让后排也瞧得见。',online:'熄了礼堂廊灯，去车棚前',hobby:'替旧同学报幕，捡散场时丢在椅子下面的小物件',friends:[A,B,H,V],avatars:['2013 口袋别着铜哨','2016 两页旧节目单','2020 凳背上的铅笔圈']};
 const bell=post('pgrBell','home','白衬衫领子里还藏着一句话',C,'2013-04-26 20:01',
  '压箱底的白衬衣穿不上了。脖子那一圈烫得可挺，我把领子立起来，里面别着一张字条，「有请下一位」。同学怕我怯场，给我塞的。那天我一低头，压根儿看不着。',
  {skin:'star',tags:'铜哨子 夜校 报幕 白衬衣 口哨',links:[['pgrSeat','合影里头领口歪的那位']]});
 bell(B,'2013-04-27 12:33','你还吹过一声哨。第一排四个人唰一下站起来，我跟着把台词念了一遍。');
 bell(C,'2013-04-27 19:42','过场用的。体育组跟我要了十来年，见了面先看我脖子上有没有拴绳。');
 bell(C,'2016-08-02 19:40','第一次听清带子里自己的声音。不瞒大家，二十出头，门牙还缺个角，咬东西漏风。');
 bell(G,'2016-08-02 21:11','下一回节目里要用哨音，先跟你借半个晚上。');
 bell(C,'2020-03-13 18:05','有一张板凳底下写着铅笔字，写字的人把手掌按在上面，灰乎乎一个掌印。比我的手小一圈。');
 bell(A,'2020-03-14 07:32','你写字，我给你按着，怕板凳倒。没想到叫你记得这么久。');
 bell(C,'2023-08-13 17:20','今天说完有请下一位，一扭头，原来坐在那里给我扶凳子的人，自己先把凳子拎上来了。');

 Q.doorbell.pgrDad=['盖子拿反啦。听见没，盖把碰在桌上就有一点响。','您当年靠这招报站？','我闺女在楼梯间，站着听，听到最后一下就给我开门。','pgrClip-2','老楼多少级台阶'];
 Q.doorbell.pgrKid=['你帮我听听这几句台词。等我念到下雨，你把这把豆子来回晃一晃。','我用哪只杯子摇？','带露珠的那只吧。这颗露珠还是我追着人家多讨来的。','pgrCups-4','画画的又提了一笔'];
 Q.doorbell.pgrBell=['来得正好。你往后面退几步，看看我把手举到这儿，能看见吗？','能！您是在跟人打招呼吗？','叫人往外站，好把门也照进去。后来门进来了，门后面的师傅还是没照到。','pgrSeat-2','那张合影少拍了谁'];
 for(const id of ['pgrClip','pgrMarks'])Q.covers[id]=()=>Q.coverCanvas('data-pgr-art="'+id+'"',320,128);

 // 纸上十行是旧稿。最后一栏是展柜补录，永远不写进当年那页。
 const slips=[
  ['17:05',B,'爸，晚上收炉子早一点。演到第六个是我们。','pgrKid', '我把「第六个」说得特别重。转话的姑娘问，第六位上台的叫我们吗？'],
  ['17:46',C,'雨声带绞住了。老师问水房还有没有干绿豆。','pgrBand','我报完这句还讲了半天上回煮粥的事。台里只替我留下这一行，省得师傅抄到散场。'],
  ['18:09',B,'给我留把小勺。进礼堂还走正门，我来接您。','pgrKid-2','说完我就后悔了。门口一排自行车，支脚挨支脚，前头的车得倒着推出来。'],
  ['18:16',B,'爸，前头坐满了。您别往里来了。','pgrSheet','换硬币去了。等我回到电话跟前，队已经排到理发铺了。隔三分钟才把下半截递进去。'],
  ['18:19',B,'改走西门，敲三下。门闩我来够。','pgrRain-3','我踮脚差一点。拿张报纸卷紧往上一顶，门开了，先看见我爸举着一只空勺。'],
  ['18:27',C,'师傅，借两只搪瓷缸。不要满的，要空的！','pgrMarks','他把两只缸子扣在我头上，说试试是不是空的。我差一点戴着上去报幕。'],
  ['18:35',C,'西边给您留了凳子，背后写拟响。豆子倒浅盆。','pgrBook-1','小伙子怕我不肯坐下，说您这行坐着能叫天上下雨，离了凳子就不灵了。'],
  ['18:51',B,'听着，船到我拍两下。缸口碰一下就停。','pgrRain','我在布后拍两下，他低头一碰。还怕最后一排听不清。我坐第一排的同学说，耳朵给敲圆了。'],
  ['19:20',C,'第六个演完别走，谢幕时往前站。','pgrSeat','给他留了个位置。我喊有请全体，帘子往前一兜，连人带凳留在了后面。'],
  ['19:31',B,'爸，刚才谢幕又碰那一声，老师说好。等我。','pgrEcho','头一声照闺女说的。第二回台下也有人拍了两下，我隔着布，以为船还得再靠一次岸。']
 ];
 // 全城可搜的是公开取水票。台里后补的回答只在展柜收取。
 Q.pages.pgrDesk.tags+=' 夜校汇演 江上起雾 水房寻呼 传呼记录 老寻呼台 '+slips.map(([t,n,line])=>[t,t.replace(':','点')+'分',n,line].join(' ')).join(' ');
 const extras=['收炉子 第六个','豆 绿豆 磁带 卡带','正门 勺子','坐满 别来了 不要来 别进来','西边 侧门 后门 三下','缸子 杯子 杯 搪瓷杯 水杯 茶缸 两只杯子 两个杯子 两个缸子','座位 音响 绿豆 板凳','杯子 茶缸 两下 碰杯 碰缸 拍手 叮当','散场 合影','叮当 拍手 碰杯 碰缸 谢幕 声音'];
 const norm=t=>String(t).normalize('NFKC').replace(/[點点时時]/g,':').replace(/[分\s，。！、；“”「」]/g,'').toLowerCase();
 function matching(q){
  const parts=q.trim().split(/\s+/).map(norm).filter(Boolean);
  return slips.map(([time,from,words],i)=>({i,line:norm([time,time.replace(':',''),from,words,extras[i]].join('|'))})).filter(({line})=>parts.every(w=>line.includes(w))).map(a=>a.i)
 }
 const legal=n=>Number.isInteger(n)&&!!slips[n];
 const first=3;
 function read(){
  const raw=S.guest?{}:S.tasks.pgr||{};
  const letters=Array.isArray(raw.letters)?[...new Set(raw.letters.filter(legal))]:[];
  const arrived=legal(raw.arrived)&&!letters.includes(raw.arrived)?raw.arrived:null;
  return {pos:legal(raw.pos)?raw.pos:first,q:typeof raw.q==='string'?raw.q.slice(0,30):'',letters,
   pending:arrived===null&&legal(raw.pending)&&!letters.includes(raw.pending)?raw.pending:null,arrived,
   open:letters.includes(raw.open)?raw.open:null,done:!!letters.length}
 }
 const put=s=>{if(!S.guest){S.tasks.pgr=s;persist()}};
 const ink='#302941',edge='#504864',ivory='#ffefcc',white='#fffdf1',gold='#f7ad46',brown='#925548',rose='#d35b51',blue='#3e6386',sky='#94cbea',green='#477766',mint='#b1e2be';
 Q.portrait('拗弯的背夹',g=>{
  g.box(5,7,21,20,ink);g.box(7,9,17,16,edge);g.box(9,11,9,10,ink);g.box(18,8,4,14,sky);
  g.line(19,20,26,23,sky,3);g.line(26,23,28,19,sky,2);g.box(19,10,1,7,white)
 });
 Q.portrait('一对歪把搪瓷杯',g=>{
  for(const [x,y,z] of [[7,7,-1],[15,14,1]]){
   g.dot(x+5+z*7,y+5,4,4,ink);g.dot(x+5+z*7,y+5,2,2,white);
   g.box(x,y,11,12,ink);g.box(x+1,y+1,9,10,white);g.box(x-1,y,13,2,blue);
   g.dot(x+5,y+6,2,2,gold);g.pt(x+6,y+4,green)
  }
 });
 Q.portrait('滚到桌边的绿豆',g=>{
  g.box(2,18,23,6,brown);g.box(2,18,23,2,gold);g.box(18,23,4,6,ink);
  for(const [x,y] of [[8,15],[15,15],[12,10],[25,19]]){
   g.dot(x,y,4,3,ink);g.dot(x,y,3,2,green);g.pt(x-1,y-1,white)
  }
  g.line(25,13,28,10,ivory,2)
 });
 Q.portrait('陷进茶叶的小匙',g=>{
  g.box(5,15,22,11,blue);g.dot(15,15,11,5,ivory);g.dot(15,15,9,3,brown);
  g.line(14,17,24,4,ink,3);g.line(15,16,25,4,white,2);g.dot(12,17,4,2,sky);
  for(const x of [8,15,20])g.line(x,15,x+2,12,green,2)
 });
 Q.portrait('卡在门缝的卷报纸',g=>{
  g.box(3,3,24,26,ink);g.box(5,5,13,24,brown);g.box(21,5,5,24,gold);g.line(6,21,25,12,ink,5);
  g.line(6,21,25,12,white,3);for(let i=0;i<4;i++)g.line(11+2*i,19-i,12+2*i,21-i,edge);g.dot(8,23,2,2,blue)
 });
 Q.portrait('掌心一声脆响',g=>{
  for(let z of [-1,1]){
   g.dot(16+z*5,20,5,6,brown);g.dot(16+z*5,19,5,5,ivory);
   for(let i=0;i<4;i++)g.line(16+z*(8-i*2),19,15+z*(10-i*2),10-i%2*2,ivory,2)
  }
  g.star(15,6,gold,4);g.star(5,8,white);g.star(26,9,white)
 });
 Q.portrait('口袋别着铜哨',g=>{
  g.poly(white,[4,5,26,5,26,23,16,29,4,23]);g.line(5,11,25,11,blue,2);
  g.dot(13,17,7,7,ink);g.dot(13,17,6,6,gold);g.dot(13,17,3,3,brown);
  g.line(15,13,25,8,ink,5);g.line(15,14,25,9,gold,3);g.pt(16,20,white)
 });
 Q.portrait('两页旧节目单',g=>{
  g.box(8,5,19,23,ink);g.box(10,6,16,21,rose);g.box(4,3,18,23,ink);g.box(5,4,16,21,ivory);
  g.box(7,7,11,3,rose);for(let y=13;y<23;y+=3)g.box(7,y,y===22?7:12,1,blue);g.star(22,15,gold,3)
 });
 Q.portrait('凳背上的铅笔圈',g=>{
  g.box(5,5,4,23,ink);g.box(23,5,4,23,ink);g.box(4,7,24,12,brown);
  g.box(5,8,22,9,'#ce8847');g.dot(16,12,6,4,ink);g.dot(16,12,5,3,'#ce8847');g.box(3,21,26,4,gold);
  g.line(18,17,28,9,ivory,2)
 });
 function photo(c,id){
  const g=art(c,320,128),{box,dot,line,pt}=g;
  g.grad(0,128,'#f2d4a4','#b67758');
  for(let i=0;i<130;i+=16){box(0,i,320,1,'#9d6859');box(0,i+1,320,1,ivory)}
  if(id==='pgrClip'){
   box(155,6,129,114,ink);box(153,4,129,114,ivory);
   for(let i=18;i<119;i+=11){box(165,i,107,1,sky);for(let x=197;x<252;x+=6)box(x,i-5,4,x%5+1,brown)}
   box(20,29,148,82,ink);box(18,26,146,79,edge);box(22,28,139,2,'#928dac');
   box(36,37,111,44,ink);box(39,40,105,38,'#afc89c');
   for(let i=0;i<6;i++)box(48+i*6,54-i*2,4,3+i*2,ink);
   for(let y=60;y<=69;y+=9)for(let i=0;i<10;i++)box(48+i*9,y,6,5,green);
   for(const x of [74,98,122]){box(x,87,16,11,ink);box(x+1,87,14,8,x===122?gold:sky)}
   box(26,34,5,5,rose);box(233,12,21,80,ink);box(236,15,13,74,edge);
   line(239,85,269,101,ink,13);line(268,101,282,85,ink,11);line(240,86,272,101,sky,4);line(272,101,284,85,sky,4)
  }else{
   box(42,9,241,112,ivory);box(46,13,233,104,green);
   for(let j=0;j<12;j++)box(46,14+j*9,233,2,'#57967e');
   for(const [x,side] of [[68,-1],[177,1]]){
    const u=x+36+side*42;
    dot(u,64,23,24,ink);dot(u,64,20,21,white);dot(u,64,14,15,green);
    box(x,32,73,70,ink);box(x+2,34,69,66,white);box(x+3,36,10,63,ivory);
    dot(x+36,34,38,10,blue);dot(x+36,34,33,7,'#c8d5d0');dot(x+36,34,29,5,'#9fbabb');
    dot(x+38,72,17,16,rose);dot(x+36,70,15,15,gold);
    line(x+35,56,x+33,50,brown,2);dot(x+42,53,6,3,green);pt(x+29,65,white);
    if(side===1){dot(x+46,61,4,4,sky);dot(x+45,60,2,2,white)}
    dot(x+36,101,35,4,blue);box(x+36-side*15,98,side===1?5:10,5,white)
   }
  }
 }

 const bt=(k,t,v='',args='')=>b('pgr'+k,t,v,'pgr-key',args);
 const active=yes=>'aria-pressed="'+yes+'"';
 const times=slips.map(row=>row[0]);
 const responder=i=>i===6||i===9?A:slips[i][1];
 function screen(s){
  const fresh=legal(s.open),i=fresh?s.open:s.pos,row=slips[i];
  return `<div class="pgr-meta"><span>${fresh?'2023.08.13':'1999.09.18'}</span><i aria-hidden="true" class="pgr-cell"></i></div>
   <div class="pgr-readtime"><strong>${times[i]}</strong><span>${fresh?responder(i)+' 回话':row[1]+' 呼'}</span></div>
   <div class="pgr-bodytext">${Q.highlight(fresh?row[4]:row[2],fresh?[]:s.q.split(/\s+/).filter(Boolean))}</div>
   <div class="pgr-meta"><span>${fresh?'展柜补录':'取水票抄页'}</span><span>${fresh?'已收 '+s.letters.length:(i+1)+' / '+slips.length}</span></div>`
 }
 function controls(s){
  const fresh=legal(s.open),stop=legal(s.pending)||legal(s.arrived),old=s.letters.includes(s.pos);
  const key=fresh?'Old':old?'Mail':'Ask',label=fresh?'翻回当年':old?'读这条的回话':'请台里问问';
  return `<div class="pgr-nav">
   ${bt('Next','◀ 前一条',-1,s.pos===0?'disabled':'')}
   ${bt(key,label,s.pos,!fresh&&!old&&stop?'disabled':'')}
   ${bt('Next','后一条 ▶',1,s.pos===slips.length-1?'disabled':'')}
  </div><div class="pgr-rail">${bt('Clock','到头',0)}${bt('Clock','到尾',slips.length-1)}<span>${a(slips[s.pos][3],'看原话出处 ↗')}</span></div>`
 }
 function mailbox(s){
  if(legal(s.arrived))return `<span>〔嘀嘀〕${times[s.arrived]} 有回音了！</span>${bt('Receive','收新留言',s.arrived)}`;
  if(legal(s.pending))return `<span>等候 · 正在找 ${times[s.pending]} 的回音…</span>${bt('Cancel','先不问了')}`;
  if(!s.letters.length)return Q.compactReading()?'<span>黄灯亮时收回音。</span>':'<span>黄灯亮了，就能收回音。</span>';
  const left=slips.length-s.letters.length;
  return '<span>'+(left?'还有 '+left+' 条可问。打勾的已收。':'十条回音都收齐了。')+'</span>'
 }
 function index(s){
  const matches=matching(s.q);
  return `<div class="pgr-matches" role="status">${s.q?(matches.length?'查到 '+matches.length+' 条。':'没对上，试试「西门」或「杯子」。'):''}</div>
    <div class="pgr-times">${matches.map(i=>bt('Clock',times[i],i,active(s.pos===i)+
     (s.letters.includes(i)?' data-received aria-label="'+times[i]+'，已收回音"':''))).join('')}</div>
    <div class="pgr-rail">${['西门','杯子','谢幕'].map(q=>bt('Query',q,q)).join('')}${bt('Clear','看全部')}</div>`
 }
 function notes(s){
  return s.done?`<div class="pgr-rail"><b>本机收件</b>${s.letters.map(i=>bt('Mail',times[i]+' '+responder(i),i,active(i===s.open))).join('')}</div>${a('ndlGroup-4','门缝里的便条')}　${a('reuorange-2','回到画橘子那天')}`:''
 }
 function cabinet(s){
  return `<section class="pgr-cabinet" aria-label="寻呼台展柜">
   <div class="pgr-case">
    <div class="pgr-pane">
     <div class="pgr-top"><strong>栖川　汉字寻呼</strong><i class="pgr-led" aria-hidden="true" data-state="${s.arrived!==null?'on':s.pending!==null?'wait':'off'}"></i></div>
     <div class="pgr-lcd" role="group" tabindex="0" aria-label="寻呼机屏幕。用左右键翻页，回车问话或收取" aria-live="polite">${screen(s)}</div>
     <div class="pgr-switches">${controls(s)}</div>
    </div>
    <div class="pgr-inbox" role="status">${mailbox(s)}</div>
   </div>
   <div class="pgr-register">
    <form id="pgrFilter" autocomplete="off" role="search" aria-label="在十条抄件里找话">
     <label for="pgrQuery">${Q.compactReading()?'查字或时间':'按字或时间查抄件'}</label>
     <div><input type="search" id="pgrQuery" name="q" maxlength="30" placeholder="18:19" value="${esc(s.q)}"><button type="submit" class="pgr-key">查找</button></div>
    </form>
    <div class="pgr-finder">${index(s)}</div>
    <details><summary>${Q.compactReading()?'按键与收件':'按键与收件说明'}</summary>
     <small>选中寻呼屏，按 ← → 翻原话，回车问话或收件。</small>
     <small>旧机已停用。这里重演抄本，不接外线。回音是街坊给展柜的补录，只留在本机校对席。</small>
    </details>
   </div>
   <div class="pgr-foot pgr-notes">${notes(s)}</div>
  </section>`
 }
 function block(r){
  if(r.id==='pgrClip'||r.id==='pgrMarks'){
   const cap=r.id==='pgrClip'?'夹子中间往外弯，磨白的地方正好能挂在杯耳上。':'右边多了一点露水。朝里转，才看见两个杯脚的月牙。';
   return `<figure class="pgr-photo"><canvas width="320" height="128" data-pgr-art="${r.id}" role="img" aria-label="${cap}"></canvas><figcaption>${cap}</figcaption></figure>`
  }
  if(r.id==='pgrDesk'){
   const s=read();
   if(S.guest)return `<section class="pgr-visitor"><div class="pgr-pane"><div class="pgr-top"><strong>栖川　汉字寻呼</strong>访客阅览</div><div class="pgr-lcd">${screen(s)}</div></div>
    <details><summary>公开抄件十条 · 1999 年 9 月 18 日</summary>${slips.map(([t,n,w])=>`<p><b>${t}　${n}</b>　${esc(w)}</p>`).join('')}</details>访客可翻抄本，收取展柜留言请回校对席。</section>`;
   return cabinet(s)
  }
  if(S.guest||!['ndlGroup-4','reuorange-2'].includes(r.id))return '';
  const s=read();
  if(!s.done)return '';
  const i=s.letters.at(-1),stamp=times[i]+' · '+responder(i);
  const extra=r.id==='ndlGroup-4'?'打孔纸　猫眼拿走了，给你在信封里夹了条新抄的。':'八号橘子　今天杯子好分了。有露珠的那只下面压着你收的回音。';
  return `<aside class="pgr-strip"><b>校对席留条　${stamp}</b><p>${extra}</p><p>${esc(slips[i][4])}</p>${a('pgrDesk','回寻呼台翻抄件')}</aside>`
 }

 let device=null,timer=0;
 const enabled=()=>device?.isConnected&&here().id==='pgrDesk'&&!S.hidden&&!S.guest&&!dlg.open;
 function lamp(s){
  device.querySelector('.pgr-led').dataset.state=legal(s.arrived)?'on':legal(s.pending)?'wait':'off';
  device.querySelector('.pgr-inbox').innerHTML=mailbox(s)
 }
 function arm(){
  clearTimeout(timer);
  if(!device||!legal(read().pending))return;
  timer=setTimeout(()=>{
   if(!device||!device.isConnected||here().id!=='pgrDesk'||S.hidden||S.guest)return;
   if(dlg.open||document.hidden){arm();return}
   const s=read();
   if(!legal(s.pending))return;
   const point=document.activeElement?.dataset?.act==='pgrCancel';
   s.arrived=s.pending;s.pending=null;put(s);lamp(s);
   if(point)device.querySelector('[data-act=pgrReceive]').focus({preventScroll:true});
   if(!S.sound.all)Q.audio?.ping?.()
  },1150)
 }
 function repaint(s,where='lcd'){
  put(s);
  const lcd=device.querySelector('.pgr-lcd');
  lcd.innerHTML=screen(s);
  device.querySelector('.pgr-finder').innerHTML=index(s);
  device.querySelector('.pgr-switches').innerHTML=controls(s);
  device.querySelector('.pgr-notes').innerHTML=notes(s);
  lamp(s);
  const aim=where==='input'?$('pgrQuery'):lcd;
  aim.focus({preventScroll:true});
  if(where!=='still')aim.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
 }
 function query(q){
  if(!enabled())return;
  const s=read();s.q=q.trim().slice(0,30);$('pgrQuery').value=s.q;
  const hit=matching(s.q);
  if(s.q&&hit.length){s.pos=hit[0];s.open=null}
  repaint(s,hit.length&&s.q?'lcd':'input')
 }
 function action(key,val){
  if(!key.startsWith('pgr'))return false;
  if(!enabled())return true;
  const i=Number(val),s=read();
  switch(key){
   case 'pgrClock':if(!legal(i))return true;s.pos=i;s.open=null;break;
   case 'pgrNext':if(!legal(s.pos+i))return true;s.pos+=i;s.open=null;break;
   case 'pgrAsk':
    if(legal(s.pending)||legal(s.arrived)||s.letters.includes(s.pos))return true;
    s.pending=s.pos;repaint(s,'still');arm();
    device.querySelector('.pgr-inbox').scrollIntoView({block:'nearest',inline:'nearest'});return true;
   case 'pgrCancel':clearTimeout(timer);s.pending=null;break;
   case 'pgrReceive':
    if(!legal(s.arrived))return true;
    s.pos=s.open=s.arrived;s.letters.push(s.arrived);s.arrived=null;s.done=true;break;
   case 'pgrMail':if(!s.letters.includes(i))return true;s.pos=s.open=i;break;
   case 'pgrOld':s.open=null;break;
   case 'pgrQuery':query(val);return true;
   case 'pgrClear':query('');return true;
   default:return false
  }
  repaint(s);return true
 }
 function keys(e){
  if(!enabled()||e.isComposing||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
  const k=e.key;
  if(!['ArrowLeft','ArrowRight','Home','End','Enter',' '].includes(k))return;
  e.preventDefault();
  const s=read();
  if(k.startsWith('Arrow'))action('pgrNext',k==='ArrowLeft'?-1:1);
  else if(k==='Home'||k==='End')action('pgrClock',k==='Home'?0:slips.length-1);
  else if(!e.repeat)action(legal(s.arrived)?'pgrReceive':legal(s.open)?'pgrOld':s.letters.includes(s.pos)?'pgrMail':'pgrAsk',s.pos)
 }
 function arrive(v){
  if(v.id!=='pgrDesk'||S.guest||v.pgrSeen||!Array.isArray(v.hits))return;
  v.pgrSeen=true;
  const s=read();
  if(legal(s.pending)||legal(s.arrived))return;
  for(const q of v.hits){
   if(typeof q!=='string'||q.length<2||q.length>30)continue;
   const at=matching(q);
   if(at.length!==1)continue;
   S.tasks.pgr={...s,pos:at[0],open:null,q};
   break
  }
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('canvas[data-pgr-art]'))photo(c,c.dataset.pgrArt);
  const root=el.querySelector('.pgr-cabinet');
  if(!root)return;
  device=root;
  device.querySelector('.pgr-lcd').onkeydown=keys;
  arm()
 }
 function leave(){clearTimeout(timer);timer=0;device=null}
 Q.modules.push({block,action,arrive,hydrate,leave,submit(form){
  if(form.id==='pgrFilter')query($('pgrQuery').value)
 }});
})();
