// 南门的两次出门。正场有青菜，临时加演的时候绳子上只剩红结。
(()=>{
 'use strict';
 const A='红穗儿',B='牛筋底',C='半掌宽',D='打孔纸',E='小半卷',F='筷子笼',
  G='双线缝',H='小光圈',I='向晚',J='顶针婆婆',K='风扇二档',L='灯鞋',M='卷边地图';
 function page(id,site,author,at,title,text,tags,board,links=[],detail=''){
  const extra=site==='home'?{skin:board}:{board};
  Q.page(id,site,title,author,at,text,{...extra,tags,links,detail});
  return (who,time,body,dest=[])=>Q.reply(id,who||author,time,body,{links:dest})
 }
 const road=(from,to,title)=>(Q.more[from]??=[]).push([to,title]);
 road('ndlGroup-3','lioSole','南门洞里找修鞋的，门口晾着两双不成对的鞋');
 road('rskRail-8','lioBack','小半卷，只会倒着走也能当上狮尾吗？');
 road('dv','lioStage','南门醒狮 · 两双脚，舞一头狮子');
 Q.people[A]={id:'lioBrow',ico:'star',sig:'一挑眉，两排板凳都往前挪。',online:'放下绷子，端起饭碗以前',
  hobby:'绣枕套，给南门的狮子缝眉毛，钻进狮头看人',friends:[B,C,J,F],
  avatars:['2008 一绺红线压在绷子下','2011 铜镜旁的雪白眉毛','2020 咬住一片小青菜']};
 Q.people[B]={id:'lioHeel',ico:'ship',sig:'走一趟，再走一趟。脚知道。',online:'给我爸收了鞋楦子再上来',
  hobby:'在南门洞里帮家里修鞋，跟着狮头挪步子，收各色鞋带头',friends:[A,C,D,K],
  avatars:['2008 鞋楦头上一根钉','2012 蓝鞋尖上的小鱼','2020 绣球尾巴翘上天']};
 Q.people[C]={id:'lioLow',ico:'pc',sig:'请前面的大个子坐下，我给您留个全身。',online:'有人肯把机房的矮凳让给我时',
  hobby:'拎着小机器看街边的热闹，喜欢把镜头降到门槛那么低',friends:[E,H,A,B],
  avatars:['2008 贴着地的取景框','2011 板凳夹一卷带','2020 片孔里一弯月牙']};
 Q.doorbell.lioBrow=['帮我挑个线头吧。雪白的眉毛里混进去一根黑的，翻了半天找不见。','要我拔掉它吗？',
  '给它打个圈。小孩教我的，眉毛里头留一根弯的，狮子就会想事情了。','lioBraid','看这对眉毛是怎么长起来的'];
 Q.doorbell.lioHeel=['今天店里来了位客人，报的鞋码是三十六又四十。你给我写张单子？','左右脚差四个码？',
  '前脚和后脚。客人趴在竹匾里，一根胡子垂到外头，自己想不起来穿过多大的。','lioSole','去认那两双鞋'];
 Q.doorbell.lioLow=['你站在门外别动，我给你照个相。好，照完了，进来吧。','我怎么只看见门口那条缝？',
  '缝里漏了两道夕阳。你一来，右边那道就叫鞋尖截住了。认得出哪双是你的吧。','lioStrip','看贴着地拍的片子'];
 Q.echoPlace(A,t=>t.lio?.done,'lioAsk','南门补上了两个带头的人');
 Q.echoPlace(B,t=>t.lio?.done,'ndlGroup-3','修鞋摊收到了狮子的脚印');
 Q.echoPlace(C,t=>t.lio?.done,'rskRail-8','给小半卷留下倒着走的那一截');

 const brow=page('lioBrow','home',A,'2008-03-16 11:28','我娘那对枕头套，一只眼睛还没睁开',
  '绣好头一面，翻过来，背面那些线头倒有点像狮子的眉毛。我拿它往脸上一贴，弟弟放下碗，去院子里揪了一片生菜喂我。娘进来头一句就问，菜洗过没有。',
  '红穗儿 绣花 枕套 眉毛 练狮头 南门','lotus');
 brow(J,'2008-03-16 12:13','你把枕头那圈绽了的口送来，我替你拆。别往外揪，鸳鸯要秃了。');
 brow('','2008-03-16 12:37','已经秃了一点。我拿菜叶子比比大小，还能补一片荷叶。');
 brow(B,'2008-03-19 16:42','家里那副旧狮头也秃。敢不敢来量一量？');
 brow('','2008-03-19 17:10','敢。你负责把嘴扶住，去年往里塞一个梨，半只手差点搭进去。');
 brow(C,'2008-04-04 19:48','我能拍你们量眉毛吗？外婆说没见过这么宽的眼皮。');
 brow('','2011-09-04 09:05','旧白毛翻出来了，粘着点粉色。那阵用嘴咬线，忘了刚吃过红糖冰。');
 brow('','2012-06-18 16:53','娘换了枕套。我捡起这块旧的照照镜子，还是背面好看。');
 brow('','2020-05-24 20:11','弟弟搬家，来要我那只枕头，点名要秃头的那只。');

 const heel=page('lioHeel','home',B,'2008-03-18 19:02','有人把左脚忘在门洞里了',
  '我爸做了一只右脚的鞋楦。早上摆在门口让太阳晒，隔壁的阿姨看见了，放下菜篮子，进店帮我们找另一只。她走开以后，我才看见匾底下有只小一号的左脚。',
  '牛筋底 南门洞 补鞋 修鞋 鞋楦 狮尾','sea');
 heel(F,'2008-03-18 19:08','我还跟着往泔水桶底下捞了两回。');
 heel('','2008-03-18 19:40','下回捞着红绒球替我收起来，旧狮子有一边耳朵在漏。');
 heel(A,'2008-03-19 17:13','你说的旧狮子，是早先中秋摆在咸菜铺顶上那一头？');
 heel('','2008-03-19 17:20','就它。伯伯想让我们俩试试。以前我看人家弯着腰走，自己学了三步就找地方坐。');
 heel(D,'2008-03-20 12:14','楦头借我压半天纸好不，天一热打出来的字就卷。');
 heel('','2011-09-02 18:35','今儿个跟她走完半条街。腰酸，找人的工夫又倒着走了一趟。');
 heel('','2012-06-14 19:56','阿姨又来，直接进门，从匾里捡了一只给我。秤了秤，这回能配成对。');
 heel('','2020-05-25 08:13','我爸给我往店里寄了箱东西。两只手往里一摸，全是脚后跟。');

 const low=page('lioLow','home',C,'2008-04-04 18:32','镜头离地半掌宽，来认领自家的裤脚',
  '架子借给人家拍大合照了。我把小机器搁在板砖上，朝街对过拍了半卷。一条灰裤子在画面中间站了很久，脚跟慢慢离地。等脚跟落下来，前头多了个糖纸团。',
  '半掌宽 小机器 门槛 低机位 裤脚 录像','pixel');
 low(E,'2008-04-04 19:03','是不是块绿色糖纸？刚才举着手替我摘粘在棚顶的那颗。');
 low('','2008-04-04 19:07','金的。吹起来追着我跑了一路，出门还在鞋上。');
 low(B,'2008-04-04 19:15','灰裤子是我爸。店里来了小个子，他踩了个凳子替人够东西。');
 low('','2008-04-04 19:27','凳子也看不见，倒有一双小脚踩着他的鞋尖。');
 low(A,'2008-04-04 20:02','那我认了。我借他一截鞋线，绷子挂在高处，我也想知道鞋线够不够。');
 low('','2011-09-06 16:20','给板砖加了层布，推着走也不扎手。周六跟两双脚，挺难。');
 low('','2012-06-20 08:43','旧机器的带仓弹不开，等下拿去让师傅看看。别是一早就忘了把带子放进去。');
 low('','2020-06-13 13:21','费半天劲给旧带挪了个地方，搁电脑里容易找，就是每个都叫新的。');

 const braid=page('lioBraid','press',I,'2008-04-06 16:11','南门口的狮子添一对新眉毛，谁家有白线',
  '南门洞里一头旧舞狮从咸菜铺的阁楼搬下来了。鼻梁掉漆，眉头磨光。两位小街坊想趁春天把它拾掇出来。其他都有着落，还差两把白绒，粗一点，短一点都行，交给修鞋摊。',
  '白线 补眉毛 南门 狮头 舞狮 狮子 修鞋摊','街坊搭把手',[['lioBrow-3','先开口的那位'],['lioHeel-4','练了三步的搭档']]);
 braid(J,'2008-04-06 16:26','拆了条白围巾，有点儿卷，怕扎人。');
 braid(A,'2008-04-06 16:51','卷的好，眉梢就要往天上翘。最短能留到我小指头那么长吗？');
 braid(F,'2008-04-06 17:02','我拿小指头比了比，怎么两边不一样长。你还是过来一趟吧。');
 braid(C,'2008-04-06 17:32','我把眉毛搁在报纸上拍，哪块颜色最黑？');
 braid('','2008-04-06 17:46','末版的棋盘，正好一格一格量。剪下来带走，店里还有昨天的。');
 braid(B,'2008-04-06 19:31','毛有了，针放哪儿？我爸补鞋那根穿下去眼儿太大，出来的时候跟出一撮绒。');
 braid(J,'2008-04-07 07:44','跟你说别穿，你还穿。我过来盘一条线缝上去，针从背面走。');
 braid(A,'2008-04-07 10:19','笑起来了！我按住一边眉毛，另一边也跟着抖。');

 const strip=page('lioStrip','dv',C,'2008-04-13 21:35','两双鞋走出三种快慢，最后一双是我的',
  '镜头放在南门门洞这边。红鞋抬起来，蓝鞋在后面挪一步，再抬起来，两只鞋撞一块。右下角突然伸出来的黑布鞋是我，蹲麻了，起来才晓得走不动。',
  '狮队 试步 门洞 逆光社 鞋尖 红鞋 蓝鞋 舞狮练习','街头短片',[['lioLow','最矮的架子'],['lioBraid','修好的眉毛']]);
 strip(H,'2008-04-13 21:43','黑鞋踢了一下砖，楼房也跟着蹦了一下。我还以为谁从天上跳下来。');
 strip(B,'2008-04-13 21:50','踢砖时我正想问她往哪里转。两个人钻进一条布底下才发现，喊人得朝肚皮喊。');
 strip(A,'2008-04-13 21:58','怪不得听不见。我朝着你那边喊，狮嘴一张，外头十个人都答应了。');
 strip('','2008-04-13 22:10','明天再走时帮个忙。门洞外边那条白砖不要拿东西压住，拍脚得有个准头。');
 strip(B,'2008-04-14 08:05','好。左头那块白的有个缺口，平时里头长一根草。');
 strip(J,'2008-04-14 09:40','前一个放慢点儿。肩膀还在布里呢，胳膊都快撵不上了。');
 strip(A,'2008-04-14 10:17','换他自己走了两步看看。我扛头，摸不着后头的脚，他快一点我就像有人在推。');
 strip(E,'2008-04-14 11:51','拍完别急关机。你们扔下鞋去吃馄饨，画面里一排空鞋，比站着齐。');

 const bill=page('lioBill','press',I,'2011-09-07 09:20','南门周六试新灯，旧狮子下来走一趟',
  '本月十日傍晚六点半，南门口几家摊主约了人来试灯。六点三刻，修鞋摊家那头狮子从门洞出来，给挑灯的人行个礼。地上白砖以东是走道，两排长凳摆在两边，请给进出的人留路。',
  '南门夜市 旧狮子 点灯 九月十日 本地新闻 红绳 采青','周末小报',[['lioStrip','三年前这两双鞋走得怎么样']]);
 bill(F,'2011-09-07 10:03','菜我出。要不要用盐水泡一下，省得蔫？');
 bill(A,'2011-09-07 10:11','先给我留两片，得试试咬。上回我嘴张大了，咬走人家一块手帕。');
 bill(B,'2011-09-07 10:26','绳子就用红的吧。垂下来一个结，我从底下瞧得见。');
 bill(C,'2011-09-07 11:34','第一排能给我留最靠门洞那一头吗？我的机器比板凳还矮。');
 bill('','2011-09-07 12:02','头两位已经有人了，挪一挪能搁下机器。两位加起来也占不了一块砖。');
 bill(D,'2011-09-07 14:11','那是我外甥女和她的书包。她要坐头一个，我好把她领到跟前。');
 bill(A,'2011-09-10 16:50','试过了，一片就成。千万别往根上抹酱。');
 bill('','2011-09-10 17:06','前排铺上布了。夜里凉，带孩子来的备件外套。');

 const half=page('lioHalf','dv',C,'2011-09-10 22:36','门洞东边，半边画面叫一个书包挡住了',
  '照约定守在白砖下面。狮子探了三次头，第四次才敢走。一个小人儿把书包放下让我坐，画面从此缺个角。隔了几分钟，有人从镜头前面递来一张画，画到背脊就停了。',
  '录像 舞狮 南门 试灯 白砖 红布鞋 书包 低机位','晚场随拍',[['lioBill-6','带书包来的小观众']]);
 half(A,'2011-09-10 22:44','哪有三回。先那两下是我给自己找气孔，鼻子贴着布，闻了一肚子糨糊。');
 half(B,'2011-09-10 22:50','我看得见她脚后跟上的线，抬了落，抬了落。我蹲着不敢往前挪。');
 half(D,'2011-09-10 22:58','她问我后面长什么样。我说，你怎么不问问后头那个人？');
 half('','2011-09-10 23:02','我正往包里塞线呢，她真跑去了。回来抱着纸，一边画一边拿袖子遮。');
 half(H,'2011-09-10 23:14','剪出来那截能让人瞧见绳结吗？想学一下怎么系的。');
 half('','2011-09-10 23:23','能。菜叶子一离开，红结在上头来回荡，头一个来回最长。');
 half(A,'2011-09-11 07:40','叶子我没来得及藏，头一低，掉在她书包上。');
 half(F,'2011-09-11 08:08','我就说她那片怎么夹在算术本里！还让我挑片差不多的换给她。');

 const late=page('lioLate','press',D,'2011-09-12 14:36','征一张背面照，狮子最后那一尺毛是什么颜色',
  '小孩画了个大头给我，白眉毛底下添了三行睫毛。画到身子，纸没了，她拿两张连起来。第三张倒是够长，搁了个红圈圈，问我这个圈里面该涂什么。',
  '南门画狮子 背面照 尾巴 红毛 蓝鞋 小画家','家有小画家',[['lioHalf-4','当晚那张折起来的画']]);
 late(I,'2011-09-12 14:48','版上这张只有正面。发出来给她比一比？');
 late('','2011-09-12 15:02','正面她画了四张，一个啃菜，一个冲我点头，还有两个长得像我。');
 late(B,'2011-09-12 15:28','毛尖有点黄，绕一圈金边。你往纸上洒点亮粉。');
 late('','2011-09-12 15:33','她说不对，看见一点蓝的。');
 late(A,'2011-09-12 16:07','那你往下找，最底下那双鞋，保准蓝。');
 late(C,'2011-09-12 16:30','有个纸袋跟着她走了。里头装了一截蓝鞋带，夹在纸缝里。');
 late(B,'2011-09-12 17:10','啊。那段是我拆下来绑尾巴的。有人说转过身去给她看，我就怕绳子掉。');
 late('','2011-09-12 18:24','她把蓝的贴在背面，画了个箭头让我自己去翻。原来要两面一起看。');

 const sole=page('lioSole','press',B,'2012-06-18 11:28','南门洞来信，门口晾的鞋穿起来并不跛',
  '昨天一位来借打眼钳的客人，临走叮嘱我，两双鞋都配错了。我爸让他再看看。晾着两红两蓝，红的大鞋套底下缝小布鞋，蓝的缝大的。天一热，里里外外得翻出来晒。',
  '修鞋摊 鞋底 南门洞 牛皮钳 红鞋蓝鞋 狮子脚','手艺人来信',[['ndlGroup-3','谁指了这条借钳子的路'],['lioLate-7','蓝鞋带还少了一段']]);
 sole(D,'2012-06-18 11:50','你可别怪我。都说你家什么皮都打得动，我往外试了试，他那条腰带得拿两根钉排队。');
 sole('','2012-06-18 12:02','打完了。钳子咬一口掉个圆点，我爸说攒一把给你。');
 sole(A,'2012-06-18 12:40','那双小的你留着别给我放宽。我踏第一步靠绷紧的脚背，松了就要踩自己的跟。');
 sole(C,'2012-06-18 13:09','想去拍个鞋底，我手里的片子全拍得见脚，认不出哪边往哪边走。');
 sole('','2012-06-18 13:14','翻过来有条小鱼，鱼头朝鞋尖。站在对面看，鱼游到哪头我就冲哪头。');
 sole(F,'2012-06-18 13:34','你爸那张圆凳，我拿来坐着摘菜了。等我一刻钟。');
 sole('','2012-06-18 13:50','别送。让拍片的跟你一道坐着。鞋我拎过去给他看。');
 sole(D,'2012-06-18 15:41','圆点收到，一个一只眼珠，剩下两只凑了副小眼镜。');

 const still=page('lioStill','pic',C,'2012-06-18 20:36','鞋底小鱼，尾巴这头有个豁口',
  '红鞋和蓝鞋都摁在旧报纸上，鱼头冲着鞋尖。修鞋的说他喜欢刻鱼，一双游得快点，一双慢点。我把照片转了个方向，跟去年试灯那条街放一块儿看。',
  '小鱼鞋底 低机位 红鞋 蓝鞋 南门醒狮 鞋印','物件近照',[['lioSole-5','鞋底的鱼往哪里游']]);
 still(B,'2012-06-18 20:44','蓝的那条我刻得着急，刀拐了个弯，尾巴上掉一小块。');
 still('','2012-06-18 20:50','摆一起就像大的在前头等小的。你还有没打磨过的橡皮么？');
 still(K,'2012-06-18 21:09','我家拆掉的台扇有四个垫脚。拿去刻着玩。');
 still(A,'2012-06-18 21:23','小鱼够飘逸。把我鞋里那层垫布取出来，那下面还有我画的一条。');
 still(B,'2012-06-18 21:34','不取。去年的眉毛掉了三根进去，还等你自己来拿呢。');
 still(H,'2012-06-19 11:30','你是不是拿油墨蹭的？今天的报纸叠起来，底下多了一片鳞。');
 still('','2012-06-19 11:42','鱼归我，鳞给你作证，免得哪天说我没来过。');

 const tin=page('lioTin','dv',C,'2012-06-22 19:15','试灯小片装盒了，先放最后八秒',
  '给小画家剪片，她报的次序。先放八秒她满意的，再从开场放。盒里塞了两张窄纸条，写「出场」和「出场」。她不准我添字，说写多了就猜不着了。母带在我自己这里。',
  '舞狮录像 胶盒 南门出场 片头片尾 两张纸条 剪辑','街头短片',[['lioStill','把两双鞋比了一回'],['lioHalf','原地守的半卷带']]);
 tin(H,'2012-06-22 19:20','八秒那段你拍了自己的鞋尖？');
 tin('','2012-06-22 19:24','这次缩回去了！画面右边那只黑鞋的主人坐在门里，脚伸得老长。');
 tin(D,'2012-06-22 19:37','她还说要把片头放在片尾。那两张纸条不准动，做好记号也不行。');
 tin(B,'2012-06-22 20:15','我拿到盒子，先看了一张。那是我的脚，第二张能不能拿出来？');
 tin(A,'2012-06-22 20:27','等我来拆。两张叠在一起，看着像我穿着你的鞋。');
 tin('','2012-06-22 20:31','边上留了半指空，拽住纸角轻轻拖，次序她自己留的。');
 tin(E,'2012-06-23 09:20','她剪得不错，拿尾巴打头阵。我看完一回，又从后头找那八秒。');
 tin('','2012-06-23 09:48','后头就没放。小姑娘不让同一段用两遍，问她从哪学的，说书上没画过两个句号挨着的。');

 const back=page('lioBack','dv',E,'2020-06-14 11:08','只会倒着走，能不能补个狮尾',
  '去年请人拍我倒着走，收到一个旧片段，哥们儿说先学人家怎么迈脚。蓝鞋尖冲着门里，整双鞋却从门里往街上退。接下去那双换成红的，朝向也跟着变了。这两段能接上？',
  '小半卷 倒着走 倒步 狮尾 蓝布鞋 南门 逆光社','片友问路',[['rskRail-8','我还真跟人讨过这一段'],['lioTin','两条同名纸签的盒子']]);
 back(L,'2020-06-14 11:36','上回你穿着轮子还好，第二步往地上踩，吓得我把你拉回来了。');
 back('','2020-06-14 11:44','这回想练不带轮子的。看照片像平地，视频里脚往上一抬，好像门口藏了级台阶。');
 back(B,'2020-06-14 12:21','脚底那块白砖高一截，靠里有个小缺口。别低头，眼睛看搭档。');
 back('','2020-06-14 12:44','狮尾也能看见前面人吗？我弯下去只看见鞋。');
 back(B,'2020-06-14 13:06','看脚后跟就行。我第一次走出去就是看她，红线头一抬，我跟着起。');
 back(A,'2020-06-14 14:40','咦，我只记得你在前面。还说别怕，后头我照看着呢。');
 back(C,'2020-06-14 16:02','发出来让我认一眼。要是同一块砖，我那天往缺口里塞了个纸角。');
 back(E,'2020-06-14 16:16','就是它。纸角最后翻起来了，背面印个六。');

 const ask=page('lioAsk','press',A,'2020-06-15 08:56','南门那头狮子，究竟是谁带谁出场',
  '九年前试新灯，我扛狮头，搭档弯着腰在后头。我记得他拉着我，一步一步从门洞来到街上，眼前还是我爸坐的那张凳子。昨晚搭档来电话，说一直是他看着我的脚跟走。谁坐过第一排？',
  '谁带谁出场 南门狮队 试新灯 搭档 狮头狮尾 跨白砖 正场 返场','街坊找旧闻',[['lioBack-6','两个人从这里开始各说各的'],['lioLate','第一排看热闹的画了张图']]);
 ask(I,'2020-06-15 09:07','我翻到当时的预告了。上面只写了一个钟点。你爸坐哪里？');
 ask('','2020-06-15 09:16','门里。坐在小方凳上，脚伸得特别远，眼前一双黑布鞋。');
 ask(B,'2020-06-15 09:38','我也记得他。咱俩出来以前，他帮你拽松了绑下巴的带子。');
 ask(F,'2020-06-15 10:08','我敢肯定你俩是一块儿过来吃东西的。账本上写一双筷子，我又描了一笔。');
 ask('','2020-06-15 10:21','那回我把两双都掰开了，吃到一半发现右手扣了三根。');
 ask(C,'2020-06-15 12:07','先等等，我手上有整卷的。两条「出场」是她给起的名字，顺序由她定。');
 ask(D,'2020-06-15 13:52','她去外地了。临走把一摞画夹到我的纸板里，回去给你翻。');
 ask(B,'2020-06-15 19:41','先别把谁写成师傅。我俩都跟伯伯学的，谁也没比谁早几天。');
 ask('','2020-06-16 08:30','对。写我们的名字，一样大的字。要是挤不下我把儿字去了。');

 const check=page('lioCheck','dv',C,'2020-06-17 22:08','把火苗当钟看，倒过来剪的那八秒在后头',
  '原带没断。开场时门边的两盏灯刚点亮，灯罩里面的纸花都缩着。到片子里排在最前面的那八秒，花边已经让热气顶开了。白砖角上那张小纸也在，印的六是我的座号。',
  '母带 原带 火苗 白砖 红绳 低机位 倒着出门 剪片 醒狮出场','旧片重看',[['lioAsk-6','昨晚答应查的事'],['lioTin-7','把最后那截提到了最前']],
  '低处的机器一直朝同一边，门在左，街在右。第一截，白砖落进一道长影子。过一阵，画面上方飘过去一片绿。中间有人进门把板凳还回去。最后八秒，纸角翻了个面，红结还在空中晃。');
 check(H,'2020-06-17 22:19','最后八秒是进门还是出门？我看那双红的鞋尖一直朝左。');
 check('','2020-06-17 22:27','往右走。你拿手指按住地上的六，轮着看鞋跟，别跟着我那根歪绳子跑。');
 check(B,'2020-06-17 22:53','我爸鞋柜上也供着这盘带，我问他，他一听就笑，还问我记不记得那支蜡笔。');
 check(D,'2020-06-18 08:10','外甥女回话了。她拿蓝蜡笔追进门，说刚才只画到前半只，能把后半只再借她一下吗。');
 check('','2020-06-18 08:28','我当时听成了借她半支，递了支铅笔过去。过了会儿她把笔还我，头尖儿都断了。');
 check(A,'2020-06-18 10:42','把两张摆在同一块砖上我大概能想起来。能不能不拍人，光画脚？');
 check(E,'2020-06-18 11:09','得留住上面的红结。等我学着走，就靠这点红找方向。');
 check('','2020-06-18 11:35','行，先拿旧机器比个样。街上别挤这么多人了，给她脑袋前面留两个空。');

 const note=page('lioLeaf','press',F,'2020-06-20 15:37','一棵生菜里头，哪片叶子最上镜',
  '拍片的叫我还原那天的菜。我把两棵拆完了，没挑出一片像的。后来叫我家小的举到门楣上，站远点，头一眼就挑中了。圆圆的，像锅铲子，边上卷了个花。',
  '生菜 舞狮采青 红绳 试灯 南门面摊 锅铲','街坊手艺',[['lioBill-1','九年前我答应过的那片菜'],['lioCheck-7','绳子得留在画面里']]);
 note(B,'2020-06-20 16:11','你让她给我留住菜帮子，我拿那一小段给小狮子刻个章。');
 note('','2020-06-20 16:25','已经是第三片了。我还以为头一回叫你们带走了，后来才晓得夹在孩子书里。');
 note(A,'2020-06-20 16:40','原来你们还留着。第二天出门，我弟弟缠了我一路，要我把狮子吃的东西吐出来。');
 note(D,'2020-06-20 17:08','菜干掉了，揭下来没剩多少脉。小的把它拓在纸上，画了一只虫。');
 note('','2020-06-20 17:23','坏了，我给她挑最干净的那片！');
 note(D,'2020-06-20 17:30','虫是蓝的，穿鞋。她说画个黄的没人看得见。');
 note(C,'2020-06-20 21:26','蓝的也好。我画一盏虫灯，就挂在观众席上，叫她一来就认得。');

 const stage=page('lioStage','dv',C,'2023-08-17 13:36','南门舞狮 · 走一趟白砖小舞台',
  '拍试灯那台机器早收起来了。比着试灯的两段旧带，我把南门搭进网页里，门在左，街在右。看谁的脚先过白砖，帮两位把出场单填好。小观众给第一排留了张凳子。',
  '南门舞狮 舞狮 舞狮子 舞师 南门舞师 舞狮小游戏 醒狮 醒狮小舞台 醒师 醒师小舞台 狮子舞 狮头 狮尾 南门醒狮 白砖小舞台 采青 摆尾 倒着走',
  '动手放映室',[['lioAsk','两位说起了同一件事'],['lioCheck','放慢了看那八秒'],['lioLeaf','卷边的小青菜']]);
 stage(A,'2023-08-17 13:46','借我先走一回，我弟弟正好来看我。门里的木凳果然还是歪的。');
 stage(B,'2023-08-17 13:52','别急。脚一动，我这里也跟着有点痒。');
 stage(E,'2023-08-17 14:13','把那几步倒着走的单留给我，下午拎机器去试试。');
 stage('','2023-08-17 14:34','给你留了。你要站在镜头前面，我去替你看机器。');
 stage(D,'2023-08-17 14:55','画画的来过了。说头一眼先看见那盏蓝灯，第二眼找自己，原来头顶只梳一根辫。');
 stage(F,'2023-08-17 15:22','她那一席我坐过。得伸长了脖子，才看得见最后一尺。');
 stage(B,'2023-08-17 15:32','早知道给你们留一把能转动的椅子。尾巴转过去，人也得换一头。');
 stage(A,'2023-08-17 15:46','你头上那只绒球一转，后面一排小孩全跟着转。再给我做一只小的，我挂钥匙上。');
 for(const [id,label] of [['lioSole','白砖旁的两双鞋，来走几步'],['lioBack','从白砖走到街上，试试倒步'],['lioAsk','上南门舞狮的小舞台看看'],['lioCheck','照着这卷旧带走两回'],['lioStill','让两条小鱼走起来']])road(id,'lioStage',label);

 const ink='#291b41',deep='#45305a',brown='#70314a',wine='#9d2d41',red='#dc3540',rose='#ff7350',orange='#ec863e',gold='#ffc849',light='#ffeb86',ivory='#fff4d6',snow='#fffdfa',teal='#107277',aqua='#4cc8bb',sky='#88ecf1',navy='#253e8d',blue='#387dd1';
 const coats=[[wine,red,rose,gold],[navy,blue,'#72b7f2',light],['#b74920','#f18a20',gold,'#fff3ab']];
 const names=['榴花红','江水蓝','橘子金'];
 const W=320,Y=174,plane=141;
 function at(g,x,y,flip,fn){
  const c=g.ctx;c.save();c.translate(Math.round(x),Math.round(y));if(flip)c.scale(-1,1);fn();c.restore()
 }
 function ball(g,x,y,r,h,col,edge=ink){
  g.dot(x,y,r+1,h+1,edge);g.dot(x,y,r,h,col)
 }
 function shape(g,fill,p,edge=ink){
  g.poly(fill,p);
  for(let i=0;i<p.length;i+=2)g.line(p[i],p[i+1],p[(i+2)%p.length],p[(i+3)%p.length],edge)
 }
 function green(g,x,y){
  at(g,x,y,false,()=>{
   g.line(-2,-3,0,7,teal,4);
   for(const [a,b,w] of [[-5,5,4],[5,6,4],[0,8,5]]){
    ball(g,a,b,w,w,'#56a942',teal);g.dot(a,b+1,w-1,w-2,'#a7da4d');g.line(0,-1,a,b,'#f8ef8b')
   }
  })
 }
 function shoe(g,x,y,front,heel=0){
  const col=front?red:blue;
  at(g,x,y,false,()=>{
   shape(g,col,[-8,-10,3,-10,5,-6,10,-5,12,-2,11,0,-8,0],ink);
   g.box(-7,-3,18,2,front?rose:sky);g.box(-7,-1,18,1,ivory);
   g.line(-2,-7,2,-5,gold);g.line(1,-8,5,-6,ivory);
   if(heel)g.box(-6,-11,6,3,light)
  })
 }
 function fish(g,x,y,col){
  ball(g,x,y,7,4,col);shape(g,col,[x-6,y,x-11,y-4,x-11,y+4]);g.box(x+3,y-2,2,2,ink);
  g.line(x-2,y-2,x-2,y+1,ivory);g.pt(x-1,y+2,ivory)
 }
 function tuft(g,x,y,c){
  for(let i=-2;i<=2;i++)g.line(x,y,x+i*2,y+8-Math.abs(i),i%2?c:gold,2);
  ball(g,x,y,3,3,c);g.box(x-2,y-2,3,1,light)
 }
 // 九张头像只用各自年份的物件。
 Q.portrait('一绺红线压在绷子下',g=>{
  ball(g,15,15,12,11,orange);ball(g,15,15,9,8,ivory,brown);
  g.box(12,2,7,3,ink);g.box(13,2,4,2,gold);
  for(let j=0;j<4;j++)g.wire(5,12+j,26,16+j,3,j%2?red:wine);
  g.line(23,16,29,28,red,2);g.line(8,21,23,8,deep);g.line(9,21,24,8,snow)
 });
 Q.portrait('铜镜旁的雪白眉毛',g=>{
  ball(g,15,16,11,11,orange);ball(g,15,16,8,8,sky,brown);
  g.line(8,16,16,8,snow);g.line(11,17,15,13,snow,2);
  for(let i=0;i<6;i++)ball(g,14+i*3,22-i,3,3,snow,'#af6681');
  g.line(11,22,28,17,ivory,3);tuft(g,5,15,red)
 });
 Q.portrait('咬住一片小青菜',g=>{
  ball(g,15,13,12,9,red);
  for(const x of [9,21]){
   ball(g,x,12,6,6,ivory);ball(g,x,13,4,4,teal);g.dot(x,14,3,3,ink);g.box(x-2,11,2,2,snow);
   g.line(x-4,6,x+3,5,gold,2)
  }
  ball(g,15,17,5,3,red);g.box(9,20,13,5,ink);g.box(10,20,11,2,snow);
  g.box(15,21,2,5,teal);
  for(const [x,y] of [[12,25],[19,25],[16,27]]){
   ball(g,x,y,3,3,'#76be47',teal);g.dot(x,y+1,2,1,'#cadd4c');g.line(16,21,x,y,light)
  }
 });
 Q.portrait('鞋楦头上一根钉',g=>{
  shape(g,orange,[3,21,5,11,14,9,17,15,26,18,29,23,22,26,4,25]);
  g.box(5,20,19,2,gold);g.line(7,15,14,14,brown);g.box(21,8,2,11,ink);g.box(18,7,8,3,deep);g.box(18,7,6,1,ivory)
 });
 Q.portrait('蓝鞋尖上的小鱼',g=>{shoe(g,14,27,false,1);fish(g,17,11,blue);g.star(26,5,ivory)});
 Q.portrait('绣球尾巴翘上天',g=>{
  g.wire(3,23,21,8,10,brown);g.wire(4,24,22,9,10,red);
  for(let i=0;i<7;i++)ball(g,21+Math.round(Math.cos(i)*6),10+Math.round(Math.sin(i)*6),3,3,ivory,wine);
  ball(g,21,10,5,5,gold);tuft(g,20,10,red);g.star(5,6,light,3)
 });
 Q.portrait('贴着地的取景框',g=>{
  g.box(1,6,30,20,ink);g.box(3,8,26,16,navy);g.box(4,15,24,8,orange);shoe(g,14,21,true);
  g.box(4,9,6,2,snow);g.box(4,10,2,4,snow);g.box(25,9,3,3,red);g.box(0,27,32,2,brown)
 });
 function tape(g,x,y){
  g.box(x,y,23,13,ink);g.box(x+2,y+2,19,8,deep);
  for(let a of [x+6,x+16]){g.dot(a,y+6,4,4,ivory);g.dot(a,y+6,2,2,ink);g.pt(a,y+6,gold)}
  g.box(x+4,y+11,15,1,sky)
 }
 Q.portrait('板凳夹一卷带',g=>{
  for(const x of [4,23]){g.box(x,10,5,19,brown);g.box(x,11,2,16,orange)}
  tape(g,4,12);g.box(1,6,30,6,brown);g.box(2,6,27,3,gold)
 });
 Q.portrait('片孔里一弯月牙',g=>{
  g.box(1,4,30,24,ink);g.box(5,6,22,20,navy);
  for(let x of [2,28])for(let j=0;j<4;j++)g.box(x,6+j*5,2,3,ivory);
  g.dot(16,15,7,7,light);g.dot(19,12,6,6,navy);g.star(8,9,sky);g.star(23,19,snow)
 });
 function lantern(g,x,y,big,on=red){
  const r=big?9:5;
  at(g,x,y,false,()=>{
   g.box(-1,r,2,big?10:6,orange);g.box(-3,r+1,6,2,gold);
   ball(g,0,0,r,r-1,wine);g.dot(0,0,r-2,r-1,on);g.dot(0,1,r-4,r-2,on===red?rose:blue);
   g.box(-3,-r-1,7,3,gold);g.box(-4,r-2,9,2,orange);
   if(big){g.line(0,-4,0,4,light,2);g.line(-4,0,4,0,light,2);g.box(-4,-3,2,2,ivory)}
  })
 }
 function audience(g,x,y,n){
  const shirt=[teal,wine,navy,'#755192',orange][n%5];
  ball(g,x,y+11,9,8,shirt);
  g.box(x-3,y+3,7,5,'#e58f67');ball(g,x,y,8,7,'#ffbb8b');
  g.dot(x,y-2,8,6,ink);g.box(x-6,y-6,8,2,deep);
  if(n%3===0){ball(g,x-4,y-8,4,3,ink);g.box(x-7,y-7,6,2,rose)}
  if(n%3===1){g.box(x-8,y-8,14,4,shirt);g.box(x-7,y-5,18,2,light)}
  if(n%3===2){g.box(x-5,y,11,5,ink);g.box(x-2,y+4,3,7,ink);g.box(x-3,y+8,5,2,gold)}
 }
 let scenery;
 function street(){
  if(scenery)return scenery;
  const g=art(null,W,Y),{box,line,dot,star,wire}=g;
  g.grad(0,111,'#272154','#503c8c','#e9758c','#ffc58e');
  for(let i=0;i<68;i++)g.pt((i*137+11)%319,(i*31+5)%60,i%3?sky:light);
  dot(267,23,13,13,light);dot(262,19,12,12,'#47387d');star(284,17,light,3);
  for(let i=0;i<12;i++){
   const x=96+i*20,top=60+(i*23)%26;
   box(x,top,20,112-top,'#534471');box(x,top,18,2,'#362858');
   for(let k=x+3;k<x+17;k+=6)for(let y=top+6;y<102;y+=8)box(k,y,3,4,(k+y)%3?'#ef9c78':deep)
  }
  for(const lift of [0,3])wire(101,17+lift,321,39+lift,13,ink);
  for(let i=0;i<12;i++){
   const x=123+i*17,y=23+i*1.7+Math.sin((x-101)/220*Math.PI)*13;
   line(x,y,x,y+6,ink);dot(x,Math.round(y+6),2,2,i%3?light:rose)
  }
  box(0,97,W,24,deep);box(0,100,W,8,brown);
  for(let i=0;i<23;i++){const x=117+i*10;dot(x,104+i%4,5,6,ink);box(x-4,108,10,12,i%2?'#764460':deep)}
  box(0,116,W,58,'#774459');box(0,116,W,2,orange);
  for(let i=0;i<4;i++){
   const y=121+i*9;box(0,y,W,1,brown);box(0,y+1,W,1,'#bd6a63');
   for(let x=(i%2)*18;x<W;x+=35){box(x,y+2,1,7,brown);box(x+4,y+3,14,1,'#92505b')}
  }
  // 门洞、厚砖、出门认的白石条。
  box(0,29,111,90,'#623456');box(7,34,84,85,ink);
  for(let i=0;i<12;i++){box(i*7,36,3,56,deep);box(i*7+2,55,1,32,wine)}
  box(0,100,82,19,deep);box(0,114,90,6,ink);
  for(let i=0;i<4;i++){box(29+i*12,103,4,13,brown);box(30+i*12,103,1,12,orange)}
  box(25,99,49,5,brown);box(26,99,47,2,orange);
  for(let x of [0,92]){
   box(x,25,18,93,ink);box(x+2,26,14,88,wine);box(x+3,29,4,80,red);box(x+4,28,1,80,rose);
   for(let y of [32,103]){box(x+1,y,16,6,brown);box(x+2,y,14,2,gold)}
   box(x-2,111,22,7,deep);box(x-2,111,22,2,'#c7817b')
  }
  shape(g,navy,[-8,6,84,6,108,18,122,13,117,24,99,29,0,29]);
  for(let x=1;x<106;x+=7){line(x,7,x+6,26,ink,2);line(x+2,8,x+8,24,'#7b74ac')}
  box(0,27,105,4,red);box(0,30,105,2,gold);
  box(30,13,51,18,ink);box(32,15,47,14,gold);box(33,16,45,12,brown);
  // 小匾「南門」
  for(let [x,y,w,h] of [[40,19,12,1],[45,17,1,4],[41,21,10,1],[41,21,1,6],[50,21,1,6],[43,23,6,1],[43,25,6,1],[45,23,1,4],[59,18,1,9],[60,18,4,1],[63,18,1,5],[60,20,4,1],[60,22,4,1],[66,18,5,1],[66,18,1,5],[66,20,5,1],[66,22,5,1],[70,18,1,9],[69,26,2,1]])box(x,y,w,h,light);
  for(let x of [13,98]){line(x,31,x,45,gold);lantern(g,x,48,true)}
  shape(g,ivory,[110,117,117,117,135,154,122,154],'#805164');
  line(114,118,129,153,'#ffc496',2);box(116,128,3,3,deep);box(111,135,6,3,gold);
  // 右首的小鼓与送风的蓝虫灯。
  box(298,20,4,100,brown);box(298,20,1,100,gold);box(231,21,73,3,brown);box(230,20,74,1,gold);
  line(285,24,285,54,ink);lantern(g,285,62,true,blue);dot(280,60,3,2,sky);dot(290,60,3,2,sky);
  for(const x of [280,307])line(x,112,x-4,138,brown,4);
  ball(g,294,109,18,15,wine);box(278,102,33,12,red);
  ball(g,294,99,18,7,orange);g.dot(294,99,16,5,ivory);
  for(let j=0;j<8;j++)dot(280+j*4,106+Math.round(3*Math.sin(j*.43)),1,1,light);
  line(281,102,303,89,brown,2);line(281,102,303,89,gold);line(300,103,283,89,brown,2);line(300,103,283,89,gold);
  for(let i=0;i<20;i++)box((i*73+3)%310,124+(i*13+2)%24,2+i%3,1,i%3?rose:gold);
  scenery=g.c;return scenery
 }

 // 狮头从幕边探出来，眉、眼皮、下颌和耳根各自能动。坐标原点在鼻梁后面。
 function head(g,col,open,blink,tilt,chew){
  const {dot,box,line,star}=g,[shade,coat,glint,trim]=col;
  for(let j=0;j<8;j++){
   const a=j*.72+1;
   ball(g,Math.round(-3+Math.cos(a)*29),Math.round(-6+Math.sin(a)*23),7,8,ivory,brown)
  }
  ball(g,-3,-5,32,24,shade);dot(-2,-7,30,23,coat);dot(1,-14,25,14,glint);
  for(const d of [-1,1]){
   const x=d<0?-29:24,y=-23+(d<0?-tilt:tilt);
   ball(g,x,y,9,11,trim);ball(g,x,y+1,7,8,shade,brown);
   dot(x,y,5,6,coat);dot(x-d*2,y-3,2,3,glint);line(x-3,y+4,x+3,y,trim)
  }
  // 独角、穗子、额上铜镜。
  shape(g,trim,[-9,-25,-12,-40,-6,-38,1,-33,2,-24]);
  line(-9,-37,-6,-28,ivory,2);line(-10,-34,-4,-35,brown);line(-8,-30,-1,-31,brown);
  ball(g,-13,-39,4,4,coat,brown);dot(-15,-41,2,1,light);
  for(let i=-2;i<=2;i++)ball(g,1+i*6,-23+Math.abs(i),4,4,i%2?teal:trim,brown);
  ball(g,3,-23,8,8,trim);ball(g,3,-23,6,6,teal,brown);dot(4,-24,4,4,sky);
  line(0,-24,3,-27,snow,2);star(6,-22,ivory);
  for(const d of [-1,1]){
   const x=d<0?-10:18,y=-7,rr=d<0?13:10;
   ball(g,x,y,rr+2,rr+2,trim,brown);ball(g,x,y,rr,rr,ivory);
   if(!blink){
    ball(g,x+2,y+1,rr-3,rr-3,teal);dot(x+3,y+1,rr-5,rr-5,ink);
    dot(x+1,y-3,3,3,snow);dot(x+6,y+3,1,1,sky);box(x-3,y+4,2,2,aqua)
   }else{
    line(x-rr+3,y+2,x,y-2,ink,2);line(x,y-2,x+rr-3,y+2,ink,2)
   }
   for(let i=-2;i<=2;i++){
    const xx=x+i*5,yy=y-rr+Math.abs(i)*2-2+(i===2?-tilt:0);
    ball(g,xx,yy,4,4,ivory,brown);dot(xx,yy-2,3,2,snow)
   }
   line(x-9,y-rr,x-2,y-rr-3,ivory,3);line(x-3,y-rr-3,x+10,y-rr,ivory,3)
  }
  ball(g,-23,8,7,6,trim);ball(g,-23,8,4,4,shade,brown);g.pt(-24,7,ivory);
  tuft(g,-25,14,coat);
  // 下巴和胡须。
  const jaw=14+open;
  for(let i=-3;i<=3;i++){
   const end=jaw+9+((i+4)*3%5);
   line(5+i*4,jaw,6+i*4+tilt,end,brown,3);line(6+i*4,jaw,7+i*4+tilt,end-1,ivory,2)
  }
  ball(g,8,jaw,19,5,trim);ball(g,9,jaw-2,17,4,coat,brown);
  shape(g,ink,[-10,7,28,6,26,jaw-2,8,jaw+1,-7,jaw-2]);
  dot(11,jaw-2,11,2,rose);box(-1,9,23,3,ivory);
  for(let i=0;i<5;i++)box(3+i*4,10,1,2,orange);
  if(open>4){box(0,jaw-5,4,3,ivory);box(18,jaw-5,4,3,ivory)}
  ball(g,8,7,22,5,ivory,brown);
  for(const x of [-5,4,14,23])dot(x,7,6,4,snow);
  ball(g,9,4,9,5,coat,brown);dot(7,3,4,2,glint);dot(13,4,2,1,shade);
  if(chew)green(g,22,12)
 }
 function lion(g,x,dir,col,pose){
  const [shade,coat,glint,trim]=col,{dot,box,line}=g;
  let {walk,lift,bow,tail,stretch,blink,open,chew}=pose;
  const sway=Math.round(tail*9),bob=Math.round(Math.abs(walk)*4),lean=Math.round(bow*14);
  const hi=-44-bob-Math.round(lift*34)+lean,back=-40-bob-Math.round(stretch*6);
  x=Math.round(x);dot(x,142,62,5,'#4e2849');
  at(g,x,plane,dir<0,()=>{
   for(let k=0;k<4;k++){
    const front=k%2===1,hidden=k<2,d=(front?1:-1)*(hidden?-1:1);
    const root=front?30:-30,foot=root+(hidden?-8:4)+Math.round(walk*12*d);
    const h=-Math.max(0,Math.round(walk*d*9)),knee=foot-7,yy=front?hi:back;
    line(root-5,yy+10,knee-5,h-16,ink,12);line(knee-5,h-16,foot-5,h-6,ink,12);
    line(root-4,yy+10,knee-4,h-16,hidden?shade:coat,9);
    line(knee-4,h-16,foot-4,h-6,hidden?shade:coat,9);
    shoe(g,foot,h,front);
    for(let i=0;i<3;i++){
     const xp=foot-4+i*5;
     ball(g,xp,h-10-i%2,4,3,hidden?gold:ivory,brown);dot(xp,h-13,3,2,hidden?shade:glint)
    }
   }
   // 绒布背脊由两肩位置决定，抬头时后半身仍然伏低。
   const path=[];
   for(let i=0;i<=10;i++)path.push(-43+i*7,Math.round(back+(hi-back)*i/10-6-12*Math.sin(i*.31)));
   shape(g,shade,[...path,29,hi+25,-41,back+23,-48,back+6]);
   for(let i=0;i<=10;i++){
    const xx=path[i*2],yy=path[i*2+1],border=Math.round(back+(hi-back)*i/10)+22;
    box(xx-2,yy+2,6,border-yy-4,coat);
    ball(g,xx,yy,5,4,ivory,brown);dot(xx,yy+1,4,2,trim);
    for(let j=0;j<3;j++){
     const h=yy+9+j*8;if(h>border-3)continue;
     ball(g,xx,h,5,4,j===1?glint:coat,trim);
     dot(xx,h-1,3,2,j===1?coat:shade);box(xx-1,h,2,1,trim)
    }
    ball(g,xx,border,5,4,ivory,brown);dot(xx,border-3,4,2,trim);dot(xx,border-5,4,2,shade)
   }
   // 尾球拴着从鞋上拆下的一截蓝带。
   const tx=-54-Math.abs(sway),ty=back-13+sway;
   line(-42,back,tx,ty,brown,5);line(-41,back,tx,ty,trim,3);
   for(let j=0;j<7;j++)ball(g,tx+Math.round(Math.sin(j)*7),ty+Math.round(Math.cos(j)*7),4,4,ivory,shade);
   ball(g,tx,ty,6,6,trim,brown);dot(tx,ty,4,4,coat);dot(tx-1,ty-2,2,1,snow);
   line(tx+2,ty+10,tx-3,ty+20,navy,3);line(tx+2,ty+10,tx-3,ty+19,sky);
   at(g,31+Math.round(bow*5),hi-10+lean,false,()=>head(g,col,Math.round(open),blink,Math.round(tail*3+walk*2),chew))
  })
 }
 const moves=['头带','采青','行礼','尾带','摆尾'],steps=[0,1,2,3,4,2];
 const clues=[
  '先看菜叶。红鞋跟着狮头跨白砖。','生菜在嘴边了，张嘴摘下来。','朝小观众点个头，送她一片菜。',
  '又出门！脸还朝里，让蓝鞋先过白砖。','孩子要看绒球，把尾巴摇给她。','前后两位一起，弯腰答礼。'
 ];
 const stills=[
  '门在左，红鞋在前。','红鞋先出门了！','绳上还留着一个红结。','回到门里，外头有人喊「再来一回」。',
  '蓝鞋带着红鞋，倒着走到了街上。','小姑娘看清绒球下的蓝带子了。','两场都走完了。'
 ];
 function scene(c,n,coat=0,motion=null){
  const g=art(c,W,Y),{box,line,dot,wire,star}=g;g.ctx.drawImage(street(),0,0);
  const progress=motion?.t??0,m=motion?.move??-1,fast=!!motion?.correct,done=n===6;
  const p=Math.sin(progress*Math.PI),step=Math.sin(progress*Math.PI*4),wave=Math.sin(progress*Math.PI*6);
  const meter=progress*progress*(3-2*progress),stop=n===0||n===3;
  let x=stop?73:196,face=n<3?1:-1;
  if(fast&&stop)x+=123*meter;
  if(fast&&n===2&&progress>.5){x-=123*(progress-.5)*2;if(progress>.91)face=-1}
  const move=motion&&(m===0||m===3||n===2&&fast&&progress>.5);
  const carried=(n===2&&(!fast||progress<.36))||(n===1&&fast&&progress>.48);
  const rope=234+Math.round((n>=2?wave:p)*3);
  line(234,23,rope,47,ink,2);line(235,23,rope+1,47,gold);
  ball(g,rope,47,3,2,red);line(rope,47,rope-4,53,red);line(rope,47,rope+5,52,red);
  if(n<2&&!(fast&&n===1&&progress>.48))green(g,rope,50);
  const j=m===2?(fast&&n===2?Math.sin(Math.min(1,progress*2)*Math.PI):p):0;
  const pose={
   walk:move?step:0,lift:m===1?p:0,bow:j,tail:m===4?wave:move?step*.5:0,
   stretch:m===4?p:0,blink:j>.7||m===4&&p>.83,chew:carried,
   open:m===1?2+7*p:m===4?4+3*wave:carried?4:n===6?8:1
  };
  lion(g,x,face,coats[coat],pose);
  if(n===2&&fast&&progress>=.36)green(g,253+Math.round(6*progress),116+Math.round(38*(progress-.36)));
  if(!motion&&!done){
   const points=[[108,124],[250,49],[259,116],[105,124],[266,76],[149,109]], [cx,cy]=points[n];
   star(cx-8,cy-8,snow,2);star(cx+9,cy-4,light,3);
   shape(g,gold,[cx-5,cy-9,cx+5,cy-9,cx,cy-3],brown)
  }
  if(n===5||done||m===4){
   const spread=Math.round(p*6);
   for(let k=0;k<9;k++)star(243+(k*31)%42,46+(k*37)%46-spread,k%2?light:ivory,k%3?1:2)
  }
  if(done){
   for(let j=0;j<24;j++){const xx=(j*37+3)%310,yy=22+(j*17+2)%97;line(xx,yy,xx+2,yy+2,[ivory,gold,rose,sky][j%4])}
  }
  for(let i=0;i<15;i++)if(i!==11&&i!==12)audience(g,6+i*22,160+i%3,i);
  audience(g,261,151,2);box(243,149,11,14,ivory);box(244,151,7,2,rose);if(n>=5)box(245,155,5,4,blue);
  if(n>=3)green(g,271,146);
  g.box(269,156,10,16,wine);g.box(270,158,8,7,rose);g.box(272,163,4,3,gold)
 }

 function soleArt(c){
  const g=art(c,268,118),{box,line}=g;
  box(0,0,268,118,'#825051');
  for(let j=0;j<5;j++){
   box(0,22*j,268,2,'#592f45');for(let i=0;i<5;i++)box((j*29+i*53)%223,22*j+8+i,35,1,'#bc7350')
  }
  box(12,7,244,106,brown);box(11,5,244,106,'#ffedc2');
  for(let i=0;i<18;i++)box(15,12+i*5,232,1,'#deb790');
  for(let i=0;i<4;i++){
   const x=38+i*61,y=46+i%2*9;
   const col=i<2?red:blue;
   ball(g,x,y-14,20,24,i<2?wine:navy);
   ball(g,x,y+20,16,21,i<2?wine:navy);
   box(x-16,y-8,33,29,col);g.dot(x,y-13,18,21,col);g.dot(x,y+17,15,18,col);
   g.dot(x,y-11,14,10,ivory);
   at(g,x,y-11,false,()=>{g.ctx.rotate(-Math.PI/2);fish(g,0,0,col)});
   for(let k=0;k<5;k++){line(x-11,y+12+k*4,x,y+8+k*4,ink);line(x,y+8+k*4,x+11,y+12+k*4,ink)}
   if(i>=2)box(x-4,y-2,3,3,ivory);
   box(x-4,y+33,9,2,gold)
  }
 }
 Q.covers.lioStill=()=>Q.coverCanvas('data-lio="print"',268,118);
 function patch(c,coat,kind){
  const g=art(c,96,68),{box,dot,star}=g;
  g.grad(0,68,'#362758','#764076','#da6c52');box(1,1,94,1,gold);box(1,65,94,1,gold);
  for(let x of [2,92]){box(x,1,1,65,gold);for(let y of [8,57])star(x===2?8:86,y,light,3)}
  if(kind==='soles'){
   const small=art(null,52,27);shoe(small,10,13,true,1);shoe(small,37,24,false,1);
   g.ctx.drawImage(small.c,7,7,85,44);
   fish(g,29,44,rose);fish(g,67,53,sky)
  }else{
   const portrait=art(null,92,86);
   at(portrait,46,47,kind==='back',()=>head(portrait,coats[coat],4,false,1,true));
   g.ctx.drawImage(portrait.c,14,2,68,64);
   for(let x of [13,82])lantern(g,x,19,false,coats[coat][1])
  }
 }
 function emblem(c,key){
  const g=art(c,29,24),{box,line,star}=g;
  if(key===0||key===3){
   shoe(g,12,19,key===0,1);
   line(7,4,22,4,ink,2);line(19,1,22,4,ink,2);line(19,7,22,4,ink,2)
  }
  if(key===1){line(14,0,14,8,brown,2);ball(g,14,6,3,2,red);green(g,14,8)}
  if(key===2){
   ball(g,11,8,9,7,red);ball(g,14,10,5,5,ivory);g.dot(16,11,3,3,ink);g.box(16,10,2,1,ivory);
   line(4,13,17,20,brown,3);line(4,12,17,19,gold);line(24,6,24,17,teal,2);line(20,13,24,17,teal,2);line(24,17,27,13,teal,2)
  }
  if(key===4){
   for(let i=0;i<7;i++)ball(g,14+Math.round(Math.sin(i)*6),10+Math.round(Math.cos(i)*6),3,3,ivory,brown);
   ball(g,14,10,5,5,gold);g.dot(14,10,3,3,red);g.box(13,15,2,8,blue);star(25,6,red)
  }
 }
 const valid=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max?x:0;
 function read(){
  const d=S.guest?{}:S.tasks.lio||{},won=d.done===true,n=won?6:valid(d.n,6);
  return {n,done:won,coat:won?valid(d.coat,2):0,wrong:valid(d.wrong,5),reply:valid(d.reply,3)}
 }
 const save=s=>{S.tasks.lio=s;persist()};
 const canvas=(id,w,h,alt)=>'<canvas width="'+w+'" height="'+h+'" data-lio="'+id+'" '+(alt?'role="img" aria-label="'+esc(alt)+'"':'aria-hidden="true"')+'></canvas>';
 const room=()=>a('lioStage','上台走一回','primary');
 const menu=(...args)=>'<div class="lio-menu">'+args.join('')+'</div>';
 function answer(s){
  const tips=['哪两位先后领着出门？','青菜已经摘走了。再看最后八秒，红鞋尖朝着门里。','先看绳子，挂着青菜那一回是红鞋先动。'];
  return '<div class="lio-answer"><b>填出场单</b>　'+(tips[s.reply]||tips[0])+
   menu(b('lioAnswer','两回都狮头',1),b('lioAnswer','两回都狮尾',2),b('lioAnswer','先狮头，后狮尾',3,'primary'))+'</div>'
 }
 function result(s){
  return '<div class="lio-receipt">'+canvas('gift',96,68,'纪念狮头，嘴里咬一片小青菜')+
   '<div><b>南门出场单 · '+names[s.coat]+'</b><div>正场，红穗儿带牛筋底。孩子想再看后半只，返场就由牛筋底带红穗儿。</div>'+
   menu(...names.map((t,i)=>b('lioCoat',t,i,'tool','aria-pressed="'+(s.coat===i)+'"')))+'</div></div>'+
   menu(a('lioAsk','把出场单贴回晚报'),a('ndlGroup-3','给修鞋摊看脚印'),a('rskRail-8','给小半卷留一截'))
 }
 function keys(s){
  return '<div class="lio-moves" aria-label="选一个动作">'+moves.map((title,i)=>
   '<button type="button" class="lio-step" data-act="lioMove" data-val="'+i+'" aria-label="'+(i+1)+' '+title+'" aria-keyshortcuts="'+(i+1)+'">'+
   canvas('m'+i,29,24)+'<span>'+title+'</span><small>'+(i+1)+'</small></button>').join('')+'</div>'
 }
 function row(s){
  return '<div class="lio-ribbon" aria-label="已走 '+s.n+' 步，共六步">'+steps.map((m,i)=>
   '<span class="'+(i<s.n?'lio-past':i===s.n?'lio-now':'')+'">'+(i<s.n?moves[m]:i===s.n?'▼':(i+1))+'</span>').join('')+'</div>'
 }
 function status(s){
  if(s.done)return S.quiet?'自由排演。任挑一招，也可以逐格看。':'自由排演。任挑一招，或把两场连着放一遍。';
  if(s.n===6)return '两回都到了街上。把这两双鞋填上出场单。';
  return (s.wrong?'试了「'+moves[s.wrong-1]+'」，这步还在。':'')+clues[s.n]
 }
 function stagePanel(s){
  if(S.guest)return '<figure class="lio-photo">'+canvas('public',W,Y,'红狮子在南门外望着菜叶，门边挂了盏蓝灯。')+
   '<figcaption>南门试灯 · 片头留影。回校对席可以试走。</figcaption></figure>';
  const show=s.done?stageTools(s):menu(b('lioUndo','退一步','','tool',s.n?'':'disabled'),b('lioReset','从头练','','tool',s.n||s.wrong?'':'disabled'));
  return '<div class="lio-bill"><b>南门 · 两双鞋</b><span data-lio-sign>'+phase(s.n)+'</span></div>'+
   '<div class="lio-deck"><div class="lio-screen">'+canvas('live',W,Y,stills[s.n])+'</div>'+
    '<div class="lio-panel">'+row(s)+'<div class="lio-caption" role="status">'+status(s)+'</div>'+
    (s.n!==6||s.done?keys(s):'')+show+'</div></div>'+
   (s.done?result(s):s.n===6?answer(s):'<small class="lio-help">点图标或按数字 1–5，想慢慢走就停下来等。红鞋在狮头下，蓝鞋在狮尾下。</small>')
 }
 function phase(n){return n<3?'第一回 · 摘青菜':n===3?'又开门了':n===6?'两回齐了':'第二回 · 看尾巴'}
 function stageTools(s){
  return menu(...(S.quiet?[b('lioFrame','逐格看')]:[b('lioRun','连放两场','','primary')]),b('lioRest','停回合影'))
 }
 function contents(id,s){
  if(id==='lioStage')return stagePanel(s);
  if(id==='lioStill')return '<figure class="lio-photo">'+canvas('print',268,118,'两红两蓝四只鞋底，鱼头指着鞋尖，蓝鱼尾巴缺一小块。')+'<figcaption>鞋底印样 · 红的在前，蓝的在后</figcaption></figure>';
  if(id==='lioHalf'||id==='lioTin'||id==='lioStrip'||id==='lioCheck'){
   const n=id==='lioTin'?4:id==='lioHalf'?1:id==='lioCheck'?3:0;
   const desc={lioHalf:'镜头朝街上，白砖在左，菜叶还在绳上。',lioStrip:'照后来试灯的门口画出练步的位置。',lioTin:'盒里排在片头的那八秒，鞋尖朝着门洞。',lioCheck:'第二次开门时红绳上只留了一个结。'};
   return '<figure class="lio-photo">'+canvas('view'+n,W,Y,desc[id])+'<figcaption>逆光社后来补画 · '+desc[id]+'</figcaption></figure>'
  }
  if(!s.done)return '';
  if(id==='lioAsk')return '<div class="lio-letter">'+canvas('gift',96,68,'一枚'+names[s.coat]+'狮头签')+
   '<div><b>红穗儿 · 收到出场单</b><div>头一回是我带你，后一回才是你带我。两行一样长，儿字不用去了。我爸说，那张方凳还在。</div>'+room()+'</div></div>';
  if(id==='ndlGroup-3')return '<div class="lio-letter">'+canvas('soles',96,68,'红蓝两重鞋印和两条小鱼')+
   '<div><b>牛筋底 · 给打孔纸的回条</b><div>你指到门洞的那一位看见没？蓝鞋也能走在前面。小鱼印了两份，另一个我爸收在鞋楦里了。</div>'+menu(a('lioSole','回鞋摊'),room())+'</div></div>';
  if(id==='rskRail-8')return '<div class="lio-letter">'+canvas('back',96,68,'一只转过来的'+names[s.coat]+'小狮头')+
   '<div><b>半掌宽 · 给小半卷的八秒</b><div>先把镜头交给我。你朝后走到白砖那里，红结子底下有张凳子给你坐。狮尾那截我拷给你了。</div>'+menu(a('lioBack','回倒步那一楼'),room())+'</div></div>';
  return ''
 }

 let movie=null;
 function stop(){
  if(movie)cancelAnimationFrame(movie.frame);
  movie=null
 }
 function describe(c,n,coat){
  scene(c,n,coat);c.setAttribute('aria-label',stills[n]+(n<6?' '+clues[n]:''))
 }
 function paint(el,s){
  for(const c of el.querySelectorAll('canvas[data-lio]')){
   const id=c.dataset.lio;
   if(id==='live')describe(c,s.n,s.coat);
   else if(id==='print')soleArt(c);
   else if(id==='public')scene(c,1);
   else if(id.startsWith('view'))scene(c,valid(+id.slice(4),6));
   else if(/^m[0-4]$/.test(id))emblem(c,+id[1]);
   else patch(c,s.coat,id)
  }
 }
 function attach(root){
  const el=root.querySelector('[data-lio-page=lioStage]');if(el&&!S.guest)el.onkeydown=shortcut
 }
 function hydrate(el){
  if(el===ins){finish();return}
  if(!el.querySelector('[data-lio]'))return;
  const s=read();paint(el,s);attach(el)
 }
 function shortcut(e){
  if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.repeat||S.guest)return;
  const root=e.currentTarget;
  let next;
  if(/^[1-5]$/.test(e.key))next=root.querySelector('[data-act=lioMove][data-val="'+(+e.key-1)+'"]');
  if(e.key==='ArrowLeft')next=root.querySelector('[data-act=lioUndo]');
  if(e.key==='Escape')next=root.querySelector('[data-act=lioRest]');
  if(e.key===' '&&movie?.play)next=root.querySelector('[data-act=lioRun]');
  if(next&&!next.disabled){e.preventDefault();next.click()}
 }
 function focusPanel(root,control){
  control?.focus({preventScroll:true});
  if(!control)return;
  const view=paper.getBoundingClientRect(),box=control.getBoundingClientRect();
  const sceneBox=root.querySelector('.lio-deck').getBoundingClientRect();
  let top=Math.min(sceneBox.top,box.top),bottom=Math.max(sceneBox.bottom,box.bottom);
  if(bottom-top>view.height-12){
   const frame=root.querySelector('.lio-screen').getBoundingClientRect();
   top=bottom=0;
   if(Math.max(box.bottom,frame.bottom)-Math.min(box.top,frame.top)<=view.height-12){
    top=Math.min(box.top,frame.top);bottom=Math.max(box.bottom,frame.bottom)
   }else{top=box.top;bottom=box.bottom}
  }
  if(top<view.top+4)paper.scrollTop+=top-view.top-5;
  else if(bottom>view.bottom-4)paper.scrollTop+=bottom-view.bottom+5
 }
 function update(root,s,key,value){
  stop();save(s);root.innerHTML=stagePanel(s);paint(root,s);
  const picks=[...root.querySelectorAll('[data-act]:not(:disabled)')];
  const find=k=>picks.find(e=>e.dataset.act===k);
  const control=picks.find(e=>e.dataset.act===key&&e.dataset.val===String(value))||find(key)||find('lioAnswer')||find('lioCoat')||picks[0];
  focusPanel(root,control)
 }
 function finish(){
  if(!movie)return;
  const {root}=movie;stop();
  if(!root.isConnected)return;
  const s=read(),c=root.querySelector('[data-lio=live]');if(!c)return;
  describe(c,s.n,s.coat);const run=root.querySelector('[data-act=lioRun]');
  if(run)run.textContent='连放两场';
  root.querySelector('.lio-caption').textContent=status(s);
  root.querySelector('[data-lio-sign]').textContent=phase(s.n)
 }
 function motion(root,s,n,move,correct,play=false){
  const c=root.querySelector('[data-lio=live]'),label=root.querySelector('.lio-caption'),title=root.querySelector('[data-lio-sign]');
  if(!c)return;
  stop();
  const single=()=>{if(s.done){describe(c,n+1,s.coat);label.textContent=moves[move]+' · '+stills[n+1];title.textContent='自由排演'}};
  if(S.quiet){single();return}
  const run=root.querySelector('[data-act=lioRun]');
  if(play)run.textContent='暂停';
  const job=movie={root,play,frame:0,paused:false,elapsed:0,last:performance.now()};
  function tick(time){
   if(job!==movie||job.paused)return;
   if(!root.isConnected||S.hidden||S.quiet||document.hidden||dlg.open||S.guest){finish();return}
   job.elapsed+=Math.min(80,Math.max(0,time-job.last));job.last=time;
   const duration=play?1450:correct?830:420;
   const index=play?Math.floor(job.elapsed/duration):0;
   if(index>=(play?6:1)){
    stop();
    if(play){
     describe(c,6,s.coat);run.textContent='连放两场';title.textContent='两回齐了';label.textContent=status(s)
    }else if(s.done)single();
    else describe(c,s.n,s.coat);
    return
   }
   const i=play?index:n,active=play?steps[i]:move;
   const t=Math.min(1,(job.elapsed%duration)/(play?1000:duration));
   if(play&&job.part!==i){
    job.part=i;label.textContent=(i+1)+' / 6　'+moves[active]+' · '+stills[i+1];title.textContent=phase(i);
    c.setAttribute('aria-label',label.textContent)
   }
   if(t<1)scene(c,i,s.coat,{move:active,correct,t});
   else scene(c,i+1,s.coat);
   job.frame=requestAnimationFrame(tick)
  }
  job.tick=tick;tick(job.last)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)finish()});
 function action(key,val,source){
  if(!key.startsWith('lio'))return false;
  const root=source.closest('[data-lio-page=lioStage]');
  if(S.guest||!root)return true;
  const s=read(),i=+val;
  if(key==='lioRun'&&s.done&&!S.quiet){
   focusPanel(root,source);
   if(!movie?.play){motion(root,s,0,0,true,true);return true}
   const job=movie;job.paused=!job.paused;
   source.textContent=job.paused?'接着放':'暂停';
   if(job.paused)cancelAnimationFrame(job.frame);
   else{job.last=performance.now();job.frame=requestAnimationFrame(job.tick)}
   return true
  }
  if(key==='lioFrame'&&s.done){
   stop();
   const n=(valid(+root.dataset.lioStill,6)+1)%7;
   root.dataset.lioStill=n;describe(root.querySelector('[data-lio=live]'),n,s.coat);
   root.querySelector('.lio-caption').textContent=n?moves[steps[n-1]]+' · '+stills[n]:stills[0];
   root.querySelector('[data-lio-sign]').textContent=phase(n);
   focusPanel(root,source);return true
  }
  if(key==='lioMove'&&moves[i]){
   if(s.done){focusPanel(root,source);motion(root,s,i,i,true);return true}
   if(s.n===6)return true;
   const n=s.n,correct=i===steps[n];
   if(correct){s.n++;s.wrong=0}else s.wrong=i+1;
   s.reply=0;update(root,s,key,val);motion(root,s,n,i,correct);return true
  }
  if(key==='lioAnswer'&&s.n===6&&!s.done&&[1,2,3].includes(i)){
   s.reply=i;s.done=i===3;
   update(root,s,s.done?'lioCoat':key,s.done?0:val);
   if(s.done){badge();notify('出场单贴回了晚报。修鞋摊和小半卷也收到了。')}
   return true
  }
  if(key==='lioUndo'&&!s.done){s.n=Math.max(0,s.n-1);s.wrong=s.reply=0}
  else if(key==='lioReset'&&!s.done)s.n=s.wrong=s.reply=0;
  else if(key==='lioCoat'&&s.done&&coats[i])s.coat=i;
  else if(key==='lioRest'&&s.done)delete root.dataset.lioStill;
  else return false;
  update(root,s,key,val);return true
 }
 Q.modules.push({
  block(r){
   if(!r.id.startsWith('lio')&&!['ndlGroup-3','rskRail-8'].includes(r.id))return '';
   const body=contents(r.id,read());
   return body?'<section class="lio" data-lio-page="'+r.id+'">'+body+'</section>':''
  },
  hydrate,action,leave:stop
 })
})();
