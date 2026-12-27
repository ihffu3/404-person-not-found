// 江面电台的「各画一岸」。从来回片的折线认出两张纸，回片只在本机演算。
(()=>{
 'use strict';
 const G='绿帽檐',H='鹭鸶脚',T='背胶朝上',D='九号窗',N='三块五',M='卷边地图',C='电波糖',Y='向晚';
 function thread(id,site,title,author,at,body,opts){
  Q.page(id,site,title,author,at,body,opts);
  return (who,time,text,links=[])=>Q.reply(id,who||author,time,text,links)
 }
 function joint(from,to,label){(Q.more[from]??=[]).push([to,label])}
 Q.people[G]={id:'pcdGreen',ico:'mail',online:'拆掉遮阳布以后',hobby:'骑车给街坊送画，给小棚补漏',sig:'楼道门口只许按一下铃，里头睡着个小的。',friends:[H,T,N,M],avatars:['2010 遮阳棚的绿边','2016 雨后车篓','2023 上翘的筒盖']};
 Q.people[H]={id:'pcdLeg',ico:'image',online:'颜料干到不沾胳膊',hobby:'描鹭鸶，给橱窗写价签',sig:'纸不够长就找我，我专门画长腿。',friends:[D,G,'小光圈',T],avatars:['2010 岸边的小虾','2016 穿雨靴的鹭鸶','2021 红杆排笔']};
 Q.people[T]={id:'pcdGlue',ico:'folder',online:'晾衣绳腾出一小截',hobby:'拿茶杯盛邮票，改造夹子',sig:'有孔的那一边别折。折过的我也要。',friends:[G,H,'船票打个洞','页脚注'],avatars:['2009 搪瓷小碟','2011 跳了一齿的票','2017 两只晒票夹']};
 Q.doorbell.pcdGreen=['来了？进棚里来，外边那一条水正好滴在你后领上。今天修了半天，少漏了两行字。','还漏几个字？','一个「日」。我拿手接着往回走，把日子填在墙上了。','pcdAd-4','有段时间连报上都用空格记日子'];
 Q.doorbell.pcdLeg=['你鞋底有颗蓝点。我昨天给水果铺改价，改完一斤梨便宜了一毛，过道里贵了两毛。','过道里也卖梨？','不卖。掉下去的两个小数点，老板让我趴在地上一粒一粒补回去。','pcdPaint','看看我上次掉在纸边的东西'];
 Q.doorbell.pcdGlue=['脚印请留在瓷碟旁边，啊，小心，碟子里的红枣已经泡开了。','这是红枣茶吗？','是邮票上的两颗红枣。连纸被我妈夹到食谱里，一泡水，底下还粘着半颗桂圆。','pcdSlip-3','泡下来以后该往哪搁'];
 const glue=thread('pcdGlue','home','水槽里一碟子船','背胶朝上','2009-10-09 21:32',
  '我爷把小碟腾给我泡邮票。我往水里放了一条轮船、两只舢板。小猫把舢板舔上了岸，剩下一条大船，齿边让它划了道口子。',{skin:'mint',tags:'集邮 邮票 浸泡 齿孔 瓷碟 小猫'});
 glue('船票打个洞','2009-10-09 21:46','带着信封剪一圈，省得你蹲一晚上。大船受伤以后还要不要？');
 glue('','2009-10-09 21:50','要，刚给它贴了一个急救十字。');
 glue('','2011-08-15 17:41','多了一整排一样的桥。最边上有一张，票齿比别人少一颗。摸上去有点像我换牙那阵。');
 glue(G,'2011-08-15 20:09','那一排贴出去六张，剩下两张给你留着。');
 glue('','2017-02-16 12:39','买的夹子长牙，纸上出来两个深窝。拆了支没水的笔，把胶皮手柄割成两小截，给夹子穿鞋。');
 glue('页脚注','2017-02-17 08:04','我试了。昨天夹在衣架上那张人像，早上起来总算没有酒窝了。');
 glue('','2022-04-12 20:24','收拾碟子，翻到小猫划破的那条船。伤口还是那么新，我爷贴的那个十字倒快要看不见了。');
 const green=thread('pcdGreen','home','小棚开张，帽子挂到晚上','绿帽檐','2010-04-25 18:14',
  '电台门口借来一只报架，夹两块木板就是张桌。第一天摆，漏算一件事。头顶上的杨树一直往桌上扔毛毛虫。我把帽子扣在了印泥上。',{skin:'lemon',tags:'旧邮局 画片摊 绿帽子 遮阳棚 邮筒'});
 green(T,'2010-04-25 18:47','没白扣，瞧你眉毛上头一小截，还印着个五月。');
 green('','2010-04-25 19:11','下月用的！本来好好地搁在纸盒子底下呢。');
 green('','2011-08-16 19:50','巡着邮局外墙走了一趟。最矮那格剪报窗今天换纸，师傅托我把底下两颗螺丝拧紧。');
 green(N,'2011-08-16 20:25','螺丝刀记得还。摊前晃了两天，怕趴着看书的孩子们掉下去。');
 green('','2016-06-01 15:18','车篓里进水，湿了大家的画片。回家找来一顶旧浴帽，拉松紧带的时候一下没绷住，套回我头上了。');
 green(H,'2016-06-01 17:12','要我说，明天也戴。今天隔着两辆公共汽车都能认出来你。');
 green('','2023-06-19 07:51','修过的邮筒已经送回电台。盖子有点翘，手掌心托住往上一抬，嘴巴就张开了。');
 const leg=thread('pcdLeg','home','一对脚猜猜是谁的',H,'2010-05-02 11:18',
  '老师看了我画的白鹭，说你再仔细看一下。晚饭前我又去一趟河边，看了四十多分钟。脚一直泡在水底下，我趴着看也没看着。',{skin:'pixel',tags:'白鹭 鹭鸶 画画 写生 水边 鸟脚'});
 leg('小光圈','2010-05-02 11:36','你低头一趴，它自己的脚也吓得缩了起来。');
 leg('','2010-05-03 19:02','我决定先画小虾。小虾几条腿，问了三个人，五个说法。');
 leg('','2013-02-20 20:24','我妈给我报名去街口写春联。一上午练成了铺纸和递茶，临走时领到一个用金粉写的「好」。');
 leg(G,'2013-02-20 21:04','你头发上也有那一横。');
 leg('','2016-05-28 18:27','下了六天雨。站在门口看见橡胶雨鞋，突然知道怎么给小时候那张画收尾了。');
 leg('','2021-12-04 15:17','水果铺玻璃窗借我写一行冬季营业时间。写到最后我退了一步，看见了从头到尾的我爸。他站在玻璃后面替我挡光。');
 leg(T,'2021-12-05 07:08','难怪，他把我买的那袋柚子举在肩上，死活不肯放下。');
 const ad=thread('pcdAd','press','五月来回片，各画一岸',Y,'2010-04-30 06:12',
  '江面电台在旧邮局门口设画片摊。取一张横长的画纸，从中缝撕开，一半送给没见过面的听众，另一半等他画完了回来。两岸都答应参加。',{
   board:'本埠小事',tags:'明信片 来回片 各画一岸 电台听众 画画 交换 邮票 邮局 明信遍',
   detail:'五月每个周日下午开摊。蓝筒收去片，绿筒收回片。听众只留所用网名，由摊上骑车送到两岸约定的摊位。纸上的圆戳由听众会自刻，标收画日，不作邮资。'
  });
 ad(N,'2010-04-30 06:49','我去了。负责递纸的意思。你们画树的时候给我多画两棵，夏天好靠着吃饭。');
 ad(D,'2010-04-30 07:18','撕开的那一半给对面，另一半在我这里，他画什么？');
 ad(G,'2010-04-30 07:36','带着两半一同来。你画好左半边，我把右半边和你画的装一袋。对岸留你的左片，把他画的右边给你送回来。');
 ad(Y,'2010-04-30 08:17','图样下边今天空了三格。刚晓得是给寄件人填日子的，排版师傅给填成了三个句号。');
 ad(T,'2010-05-01 10:41','谁有齿孔不齐的余纸，拿到我这边来，一张换两只夹子。');
 ad('折耳朵','2010-05-02 12:19','写了两行字才发现，祝对方长命百岁写到自己这边来了。挺好。');
 const paint=thread('pcdPaint','pic','左边一只鸟，右边一摊水',H,'2010-05-09 16:36',
  '纸窄了，脖子往右边伸得太远。收画的叔叔说那你把整张纸横过来，叫鸟回个头。我已经把脑袋画好了，没法叫它回头。',{
   tags:'各画一岸 白鹭 明信片 蓝墨水 写生图 脖子 雨靴',
   links:[['pcdAd','晚报上讲怎么画两张'],['pcdLeg','脚泡在水底下的那只']]
  });
 paint(G,'2010-05-09 16:42','今天头一个来的人把绿筒认成垃圾桶，往里塞了个冰棍纸。你算第二个。');
 paint('','2010-05-09 16:50','那个也是我。');
 paint(D,'2010-05-09 17:12','我接了对面的空纸。老师在领料单上给我打了个小月牙。我每天要开好多信封，能不能画个背邮包的？');
 paint('','2010-05-09 17:28','那我来画它的脚，你等一下。');
 paint('','2010-05-09 18:20','我把说好的空纸又拿回来了。等知道脚趾头长什么样就寄。');
 paint(D,'2010-05-09 18:41','你先把脖子寄给我吧。我这儿多一扇窗，正对着江，够你慢慢想。');
 paint('小光圈','2010-05-10 07:33','噢，第二天啦，左片已经在九号窗上头了。把窗开一半，那只鸟正好在啄收据。');
 const slip=thread('pcdSlip','radio','绿筒里有三十封，为什么只报二十九',C,'2010-05-10 20:55',
  '昨天下午听众会开摊，蓝筒里收去片三十张，绿筒里三十件。刚才挨个点名，只点到二十九。第一个往绿筒里投东西的，劳驾认一声。',{
   board:'晚饭后拆信',tags:'来回片 绿邮筒 三十封 第二十九 寄信 听众会 明信片',
   detail:'抄自拆信桌上的清单。十四张画吃的，五张画家里的猫，六张画江上的船。一张白纸上印了两只手，一张缀了片枇杷叶，另有两张说是画对岸，怎么看都是今早来帮忙的两位。'
  });
 slip(G,'2010-05-10 21:02','有一件特别窄，特别软。我亲手从筒里掏出来的，摸了摸。荔枝味。');
 slip(H,'2010-05-10 21:06','我用一张新的纸换回来行吗？');
 slip(T,'2010-05-10 21:14','拿来，我给你剪个齿。右上角有点粘，我泡下来夹在票册后头。');
 slip(C,'2010-05-10 21:21','来电话的问，是不是丢了鸟的那张。青石路收画人说，左半张今天已经取走。',[['pcdPaint','有人去看了窗口上的白鹭']]);
 slip(D,'2010-05-11 08:37','取走的是我。小画家连夜来问要回那半张纸，我打了张收据给他。画的那面先借我用用，另一半欠我一双脚。');
 slip(H,'2010-05-11 18:48','右边那半张已经夹进字典，夹在个「鹭」字底下。明天上学就能看见。');
 slip('半勺醋','2010-05-12 07:17','早上我翻字典查过它。都到后半本啦，我家孩子约莫还得上两年学才翻得到。');
 const six=thread('pcdSix','press','临窗代办，六张桥都露了水面',N,'2011-08-15 18:46',
  '报亭今早代买的六张桥票有了下文。大姐回来又拿走六个大信封，还说得多留一指宽。刚把报装进去，让她通通拿出来，说等明天夹张小条。',{
   board:'报摊便笺',tags:'邮票 六张邮票 大信封 剪报窗 邮局 邮戳 桥洞',
   links:[['raceC6-3','赶车喊的那一声'],['pcdGlue-3','票齿没排整齐的那排']]
  });
 six('鞋底朝天','2011-08-15 19:07','我妈刚给乡下打了电话，说三娃是第三，先把奖状上那个三讲给人听。');
 six(Y,'2011-08-15 19:19','补条留好六份。别急着封口，明早让小齐给你送到报亭。');
 six(T,'2011-08-15 19:24','有谁肯把信封上这座桥收着，等下一回探亲跟你们带回来？我攒一张桥底下水多的。');
 six(N,'2011-08-15 20:37','你一张纸上撕下来的，怎么还有水多水少？');
 six(T,'2011-08-16 08:06','戳盖在桥底下，几个波浪正好续上。我叔收到过一张，乍看塞了三只轮船。');
 six('鞋底朝天','2011-08-17 12:55','投完了。邻居小孩来吃饭，说他家信箱一夜之间有了六座桥。人家看门的让他去洗手。');
 const recordStamp=thread('pcdStamp','room','花戳盒里那排小木钮',T,'2016-05-21 09:40',
  '听众会借来这一盒小章，再开一次「各画一岸」。戳有点浅，用手心抵住，使点劲。试盖用的信封翻一个面，背后画得花花绿绿。',{
   board:'民间寄递 · 柜外展件',tags:'花戳盖章 印章 邮戳 鱼纹 邮票册 栖川明信片 集邮 来回片',
   detail:'木柄三枚。带波纹的一枚由版画班刻，屋檐一枚取旧邮局的窗头，芦花一枚从白鹭小样旁边裁出来。纸上的年月是听众会收进这一半画片的日子。戳面没有邮局的名字。',
   links:[['pcdSlip','旧节目的二十九张回片'],['pcdGreen','印泥上头那顶帽子']]
  });
 recordStamp('旧铅字','2016-05-21 11:10','我认得那一排木钮。以前裁纸的时候当配重，旱天轻一点，梅雨天重一点。');
 recordStamp('','2016-05-21 11:28','今天太重，最边上那枚把我表格末行挡掉了。');
 recordStamp(D,'2016-05-23 10:19','芦花边上那只鸟，我这儿有个头。');
 recordStamp(H,'2016-05-23 20:41','我找一路了。你是在九号收东西的阿姨？我前天买本新字典，腾书架的时候翻到两只脚。');
 recordStamp(D,'2016-05-24 09:15','你到窗边来。如果有人问你是不是寄书，答应一声。旧字典我要了。');
 recordStamp('页脚注','2016-05-24 10:03','我也来问一声，字典夹东西夹了六年，最后一页拿手摸摸，平不平？');
 recordStamp(H,'2016-05-27 18:11','得拿尺子赶三下才合得拢。我先把东西做好再来。');
 const rumor=thread('pcdQueue','forum','一张明信片在江里走了六年？','蚊香卷','2016-05-30 09:02',
  '今早路过旧邮局，剪报窗里头贴着张画，江这边的戳是 2010，江对岸是今年。小孩踮着脚读了两遍，问他爸谁在水里推船。谁认识收画的人？',{
   board:'街口那点事',tags:'明信片 明星片 名信片 邮局 明信骗 寄信 投递 两个日期 六年 过江 邮戳 鹭鸶',
   links:[['pcdStamp','周六借出来的三枚章'],['pcdSix','同一扇剪报窗下的桥票']]
  });
 rumor(M,'2016-05-30 09:25','照你这样说，我画的江得加宽到省城去。');
 rumor('拄伞过街','2016-05-30 09:49','我们送报不走水路。那截江堤上个月开花了，有人用粉笔在树底下标了年份。');
 rumor('蚊香卷','2016-05-30 10:13','我贴近了看，是两边各一枚蓝圆戳。左边一根脖子，右边穿着一双红靴子。');
 rumor(T,'2016-05-30 10:29','先看底下有没有印着邮资。还有，别把玻璃上那块红的也看成印章，那是你们汤摊的菜单。');
 rumor(N,'2016-05-30 11:17','九号窗今早找我借过夹子，借去两只，一只铜的，一只蓝的。');
 rumor(G,'2016-05-30 12:11','蓝夹子是固定右边的，夹在最靠桥那扇。六年这话传到我们摊上，值班的小兄弟不肯骑车了，喊浪大。');
 rumor(Y,'2016-05-30 14:01','快讯里先不登这个了。谁有当时分发空白画片的那张表？');
 rumor(D,'2016-05-30 15:58','画是我挂的，摘下来了。别动那两根夹子，待会儿把两张背面朝外挂。');
 rumor('蚊香卷','2016-05-30 16:29','好家伙，我刚还跟人说绝没看见缝。现在中间那条缝就够我家猫拿来磨爪子。');
 const audio=thread('pcdRead','radio','回片到了，先把靴子脱在门外',C,'2016-05-31 20:35',
  '窗子换了个摆法，刚好把两个半边递进播音室。一摊蓝水、一截六年前的脖子。今天还请来一个人，先问问他，字典翻到哪一页了。',{
   board:'晚饭后拆信 · 文字记录',tags:'来回片 电台拆信 六年 明信片 长脚的信 白鹭 旧字典 右片',
   detail:'小画家　那年我拿回空着的一半，说想自己画脚。我一到河边，鸟就把脚泡在水底下。后来连纸也找不到了。\n九号窗　上周他带着字典站在窗口，已经比棚子高出半个脑袋。问我那张收据能不能改成借条。他想把以前送过来的脖子借回去。\n小画家　拿来一比，雨靴买大了。\n九号窗　我给它添了邮包，背这么一大袋信，鞋大一点也站得稳。两张都借给门口展览，回头你拿左边，我留右边。咱们换一次。',
   links:[['pcdQueue','剪报窗玻璃上的倒影'],['pcdPaint','十岁时没画完的那张'],['pcdSlip-6','那一页的夹缝']]
  });
 audio('','2016-05-31 20:37','先记一句，今天节目里翻页那声是我拆饼干。两个人把书忘在车上了。');
 audio(H,'2016-05-31 20:52','鹭在一百多页。那本是带图的小字典，图上那只鸟也站在水里。');
 audio(G,'2016-05-31 21:03','送左片那天，我腿脚挺快，一顿饭的工夫就交到九号窗了。那张右片一直没进我的邮筒，昨人才来。');
 audio(D,'2016-05-31 21:16','你慢点儿，前天就交给你盖章了。昨天你来拿的是借给节目组的半只邮包。');
 audio('蓝瓷钉','2016-05-31 21:31','要是我就给它画条鱼含在嘴里。走过来，正好赶上开饭。');
 audio(H,'2016-06-01 08:02','你这话晚了六年。');
 audio('蚊香卷','2016-06-01 13:08','我在那边把楼名后头加了个问号。小孩今天又来，站在窗外问他爸爸，鹭鸶需不需要穿袜子。');
 const coat=thread('pcdCoat','dv','短片没拍成，倒录下两只夹子的脾气','小光圈','2017-05-11 12:24',
  '去年拍的那个剪报窗，一揭玻璃，铜夹子向左打个滚，蓝的坐得安安稳稳。剪完一看，两张纸背上都各缺了四个角。谁给我一张干净相片？',{
   board:'补片请求',tags:'剪报窗 蓝筒 铜夹 画片 绿帽檐 来回片 邮局 夹子',
   links:[['pcdQueue','那天玻璃前挤了多少人'],['pcdGlue','背胶朝上家里新做的两只夹子']]
  });
 coat(D,'2017-05-11 13:11','画的两面都在我相册里。你要看背面得等一会儿，我早上拿去给摊主垫牛皮纸了。');
 coat(H,'2017-05-11 13:34','我的那面借同学画大字报。别担心，借出去之前我照过相。');
 coat('','2017-05-11 13:58','头上那条竖杠怎么是蓝的？记得是一根铝合金的。');
 coat('灯泡梨','2017-05-11 17:03','穿蓝衣服的大哥倒映在玻璃上，自己不肯走，旁边的人跟着他一起蓝。');
 coat(G,'2017-05-12 07:19','衣服是蓝的，帽檐没变。');
 coat('','2017-05-14 11:42','已收到两张，背后都清清楚楚。上面拿红笔描了两边共用的那一粒细齿，合上像刚破壳的鸡。');
 const pair=thread('pcdPair','room','九号窗口，两枚戳合在一起',D,'2019-10-09 18:06',
  '去年借去讲课，老师把两张纸放进同一只透明袋。我摸了好几次，才相信自己盯了那么多年的这只白鹭，脚趾头全在靴子里。',{
   board:'画片存样 · 合页',tags:'来回片图样 明信片拼图 撕线 两枚邮戳 六年 白鹭 玻璃袋',
   detail:'左页与右页均经画者同意摹印。窗口的铝条、玻璃上的倒影没有描进来。两个蓝印挤在折缝上，左为 2010.05.09，右为 2016.05.29。两页相合，中间有一枚未压透的半圆。',
   links:[['pcdCoat','蓝竖杠的来历'],['pcdRead','那晚播出的原话'],['pcdPaint','小画家发来的左片']]
  });
 pair(T,'2019-10-09 18:32','烦请摸一下，装画的袋子是从左边开，还是从顶上开？');
 pair(D,'2019-10-09 19:12','顶上有一道。刚才生怕摸错，拿半张备用纸试了一次。');
 pair(T,'2019-10-09 19:53','我原来那只从左边开。拿给人看，一转手，一张火车从中间开出去了。');
 pair(H,'2019-10-10 06:25','收到你寄还的旧字典。里面那张纸我倒过来读了，大写的「谢」，写得比「鹭」还显眼。');
 pair('','2020-06-06 20:19','又收了一截巷子，走完了，打算照着画张新的。',[['abcLesson-8','邮票袋旁边的一只信封']]);
 pair(M,'2020-06-06 21:46','对岸想看整个厂房，下次我画的时候把屋檐续出来。');
 pair('','2022-11-02 09:26','补记，回片上的包带是谁画的，我已经想不起来了。我画了一个很大的扣子，当时想给它画钥匙，笔没水啦。');
 const stand=thread('pcdMeet','press','街口的蓝筒今天只收半幅画',Y,'2023-08-17 07:58',
  '邮局外墙的剪报窗换了块玻璃。听众会从仓库拖出一蓝一绿两只筒，在电台网页上重开「各画一岸」。第一轮由三位街坊来接画，正在找人起笔。',{
   board:'城里走走',tags:'明信片 电子贺卡 邮局 画片 寄明信片 写信 投信 两岸 来回片',
   links:[['pcdAd','十三年前开摊的第一天'],['pcdPair','合起玻璃袋，看看他们怎么拼的'],['pcdGreen-7','蓝筒翘起的那道边']]
  });
 stand(N,'2023-08-17 08:31','我带上三张压报纸的砖头。今天有风，顾左边的时候，右边别往江里掉。');
 stand(D,'2023-08-17 09:15','给我张面朝水的桌子吧，画久了得抬眼看几下。');
 stand(H,'2023-08-17 09:42','这回我负责刻字。笔头跟十三年前的一样粗，手有点不听使唤。');
 stand('','2023-08-17 10:02','绿筒里两枚硬币谁落下的？');
 stand('船票打个洞','2023-08-17 10:08','我。我看你们都站在站牌底下，顺手往旁边一投，等车了。');
 stand(M,'2023-08-17 10:13','要我说，离车站往东挪三步，认蓝色屋顶的那一家。下车别走过头。');
 stand(G,'2023-08-17 10:32','绿筒我往东挪过了。硬币也挪过了，你来领一下。');
 const table=thread('pcdPost','radio','各画一岸 · 江边明信片摊',G,'2023-08-17 11:04',
  '你来画左边，右边留给一位街坊。翻面写两行，选枚花戳盖上去，投进蓝筒。去逛一页别的，回来收他的半张画。上岸时记得把两片合在一起。',{
   board:'江面电台 · 听众会',tags:'明信片 明星片 明信骗 明信篇 名信片 明信遍 邮票 邮局 寄信 交换明信片 邮筒 蓝邮筒 蓝色邮筒 明信片摊 送信 投递 电子贺卡 写明信片 盖邮戳 寄明信片 各画一岸 来回片',
   links:[['pcdMeet','今天在岗的三位街坊'],['pcdPair','先动手拼六年前后的两片'],['pcdRead','听众会的老节目记录']]
  });
 table(C,'2023-08-17 11:18','填右下角的时候，当你从码头朝对面喊一句话。字太小，对岸说得借个望远镜。');
 table(G,'2023-08-17 11:25','试过了。把手伸进筒里摸，能摸到两封空白信。那是我给自己留的午饭单。');
 table(N,'2023-08-17 11:29','纸边上的小洞看着像邮票，拿到报亭问过价钱的人已经有两个了。',[['raceC6-3','那天冲着车门喊的才是邮票']]);
 table(M,'2023-08-17 11:47','画了旧厂房。画完才知道，对岸想看的是顶上补过的铁皮。',[['hutmap-3','十来年前拍的那一块']]);
 table(D,'2023-08-17 12:18','要换纸的来我这边。信封多，小的能装一幅画，大的能装一条街。',[['abcLesson-8','信封里确实装着一条路']]);
 table(H,'2023-08-17 12:41','说好的三个人都到了，我在边上磨笔。今天有鸟飞过来，我一定把它的腿数清楚。');
 table('小光圈','2023-08-17 12:45','两条。你打算数到什么时候？');
 table(H,'2023-08-17 12:47','别吭声。它已经单脚站了两分钟，我坐庄呢。');
 joint('copies-11','pcdQueue','同一个剪报窗里，隔了六年的两枚戳');
 joint('raceC6-3','pcdSix','三块五留的六张邮票，哪张水多');
 joint('abcLesson-8','pcdPair','邮票袋里，另一幅没走完的画');
 joint('hutmap-3','pcdPost','把屋顶上那块蓝补丁接到对岸');
 joint('pcdGlue','pcdStamp','晾票绳边的花戳盒');
 joint('pcdAd','pcdPost','听众会重开 · 试寄一张');
 joint('pcdSix','pcdPost','三块五今天在收画片');
 joint('pcdStamp','pcdPair','这两枚圆印是同一天吗');
 joint('pcdQueue','pcdPair','翻过来，拼一下玻璃里的两张纸');
 joint('pcdRead','pcdPost','今年的蓝筒开口了');
 joint('pcdMeet','pcdPost','来画左边那一岸');
 joint('pcdPair','pcdPost','换你起笔，寄一张来回片');
 joint('pcdGreen','pcdAd','这顶帽子看过第一天开张');
 joint('pcdCoat','pcdPair','底片上描过的那条缝');
 joint('pcdPaint','pcdPair','六年以后，这回能看见脚了');
 joint('radio','pcdPost','蓝邮筒 · 画半张明信片');

 const ink='#27224e',coal='#3f3467',wine='#8b3950',coral='#e45e53',gold='#ffc05f',rose='#f89b8e',
  milk='#fff9dc',mint='#9ce1cf',pine='#205159',jade='#368784',sky='#69b6db',blue='#3768a9',lilac='#ab9dca',sand='#e4ab73';
 function perforate(g,x,y,w,h){
  const {box:b,pt}=g;b(x,y,w,h,ink);b(x+1,y+1,w-2,h-2,milk);
  for(let i=1;i<w;i+=3){pt(x+i,y,milk);pt(x+i,y+h-1,milk)}
  for(let j=1;j<h;j+=3){pt(x,y+j,milk);pt(x+w-1,y+j,milk)}
 }
 function boat(g,x,y,w=24){
  const {box:b,line:l,poly:p,pt}=g;
  b(x-5,y+1,w+9,1,milk);b(x-8,y+3,w/2,1,sky);
  p(ink,[x-1,y-4,x+w+2,y-4,x+w-3,y+1,x+3,y+1]);b(x,y-4,w+1,2,coral);
  b(x+3,y-10,w-6,6,milk);b(x+1,y-11,w-2,2,coal);b(x+4,y-8,w-8,3,blue);
  for(let k=5;k<w-5;k+=4)b(x+k,y-8,2,2,gold);
  b(x+5,y-14,4,3,wine);b(x+5,y-15,4,1,ink);l(x+w-7,y-10,x+w-7,y-18,coal);
  p(coral,[x+w-6,y-17,x+w-2,y-16,x+w-6,y-14]);pt(x+w-8,y-18,milk)
 }
 function roof(g,x,y,w=27,hi=18,paint=blue){
  const {box:b,poly:p,line:l}=g;
  b(x,y,w,hi,ink);b(x+1,y+1,w-2,hi-2,sand);b(x+w-6,y,5,hi-1,coal);
  for(let j=y+4;j<y+hi-4;j+=7)for(let k=x+3;k<x+w-8;k+=5){
   b(k,j,4,5,coal);b(k,j+1,3,3,(k+j)%3?milk:sky);b(k+1,j+1,1,3,rose)
  }
  p(ink,[x-4,y+1,x+4,y-7,x+w-2,y-7,x+w+3,y+1]);
  p(paint,[x-3,y,x+5,y-6,x+w-3,y-6,x+w+1,y]);
  for(let i=x+4;i<x+w-2;i+=3)l(i,y-6,i-4,y-1,'#fff8db4a');
  b(x+5,y-6,w-8,1,milk);b(x-1,y,2+w,1,coal)
 }
 function boxTop(g,x,y,color=jade){
  const {box:b,dot:d,line:l}=g;
  b(x+2,y+7,14,17,ink);b(x+3,y+8,12,15,color);b(x+4,y+9,2,12,mint);b(x+12,y+7,3,16,pine);b(x,y+21,18,3,ink);
  d(x+9,y+7,8,5,ink);d(x+9,y+7,7,4,color);
  b(x,y+7,18,3,ink);b(x+2,y+7,14,1,mint);b(x+5,y+11,8,5,milk);
  l(x+5,y+11,x+9,y+14,wine);l(x+9,y+14,x+12,y+11,wine);
  l(x-1,y+4,x+5,y,ink,2);l(x+5,y,x+17,y,ink,2);b(x+5,y+1,13,1,color)
 }
 function egret(g,x,y,drawBoots=true){
  const {line:l,box:b,dot:d,pt,poly:p}=g;
  for(const [j,h] of [[0,2],[7,-1]]){
   l(x+j,y+6,x+j+2,y+18,wine,2);l(x+j+2,y+18,x+j-2,y+30+h,wine,2);
   if(drawBoots){
    const X=x+j-4,Y=y+25+h;
    b(X,Y,6,8,ink);b(X-5,Y+5,10,3,ink);b(X+1,Y+1,4,6,coral);b(X-4,Y+5,8,2,coral);b(X+1,Y+1,4,1,rose)
   }
  }
  p('#d8d8f2',[x-6,y-7,x+22,y-4,x+27,y+3,x+10,y+7,x-9,y+4]);
  d(x+2,y,15,8,milk);d(x+6,y-3,11,5,'#d6d9ed');
  for(let j=0;j<3;j++){l(x+2,y-4+j*3,x+19-j*4,y-2+j*3,milk,2)}
  l(x-11,y,x-16,y-9,milk,5);l(x-16,y-8,x-11,y-19,milk,5);l(x-11,y-19,x-16,y-24,milk,5);
  d(x-17,y-22,6,4,milk);l(x-16,y-26,x-7,y-24,milk);l(x-17,y-27,x-10,y-26,milk);
  p('#ef842e',[x-33,y-21,x-22,y-23,x-22,y-19]);l(x-33,y-21,x-22,y-21,wine);
  pt(x-19,y-23,ink);pt(x-19,y-22,ink);
  l(x-11,y-3,x,y+5,wine,2);b(x-7,y+3,14,10,pine);b(x-6,y+3,12,8,jade);
  p(mint,[x-6,y+3,x+6,y+3,x,y+9]);b(x-1,y+7,3,3,gold)
 }
 const faces=[
  g=>{const {box:b,line:l}=g;b(6,16,2,13,coal);b(25,16,2,13,coal);for(let i=0;i<6;i++){b(4+4*i,7,4,10,i%2?mint:jade);b(3+4*i,16,4,3,i%2?milk:pine)}l(3,6,28,6,pine,2);b(3,23,26,3,wine);b(8,22,7,2,milk);b(18,18,4,5,gold)},
  g=>{const {box:b,line:l}=g;b(4,11,24,3,ink);b(6,14,20,12,pine);b(7,15,18,10,sand);for(let j=8;j<25;j+=4)b(j,15,1,10,wine);for(let y of [18,22])b(7,y,18,1,milk);l(10,11,10,6,ink);l(10,6,22,5,ink,2);l(22,5,22,11,ink);for(let x of [4,15,26])l(x,4,x-2,9,blue,2)},
  g=>boxTop(g,7,4),
  g=>{let {dot:d,line:l,box:b}=g;d(17,14,10,6,coral);b(3,11,7,5,wine);b(4,12,5,3,rose);d(23,13,6,5,coral);b(25,11,2,2,ink);l(26,10,31,4,wine);l(26,11,31,9,wine);for(let i=0;i<4;i++){l(12+4*i,18,9+4*i,23,wine);l(10+3*i,11,11+3*i,16,gold)}l(2,26,28,26,blue,2)},
  g=>{g.ctx.save();g.ctx.scale(.48,.48);egret(g,36,26);g.ctx.restore()},
  g=>{const {line:l,poly:p}=g;l(5,27,20,12,wine,4);l(5,27,20,12,coral,2);l(18,13,21,10,ink,5);p(gold,[16,9,23,1,31,9,23,17]);l(20,9,25,4,wine);l(23,12,28,7,wine)},
  g=>{g.dot(16,18,14,9,blue);g.dot(16,17,13,8,milk);g.dot(16,17,10,5,sky);g.box(11,13,10,6,wine);g.box(12,14,8,4,rose);g.dot(16,9,2,2,milk)},
  g=>{perforate(g,4,4,24,24);g.box(7,7,18,18,blue);g.dot(16,16,8,6,milk);g.dot(16,18,6,6,blue);g.box(7,12,18,2,coral);g.box(6,21,20,2,sky);g.box(26,16,2,3,wine)},
  g=>{const {box:b,line:l}=g;l(0,9,31,7,ink);b(7,13,19,12,milk);b(9,15,15,8,sky);b(11,18,8,4,gold);for(let x of [8,21]){b(x,5,4,13,coal);b(x+1,6,2,11,coral);b(x,11,4,2,ink)}}
 ];
 [G,H,T].forEach((who,i)=>Q.people[who].avatars.forEach((title,k)=>Q.portrait(title.slice(5),faces[i*3+k])));

 const W=272,L=136,F=144;
 const names=[D,N,M],dest=['abcLesson-8','raceC6-3','hutmap-3'];
 const scenes=['晚霞渡船','柳岸小桥','蓝夜天台'],additions=['红靴子白鹭','报亭和猫','蓝铁皮的厂房'],marks=['水纹','屋檐','芦花','小红靴'];
 function background(g,skyID){
  const {pt,grad,star,glow,cloud,box:b,line:l,dot:d}=g;
  const sunX=[78,91,69][skyID];
  grad(0,84,...[['#4e52ad','#aa76cd','#f98f9f','#ffbe87','#ffe499'],['#4a80b0','#9ab7d8','#cbdad6','#f3d7be'],['#241b58','#334895','#7465b6','#e799af']][skyID]);
  for(let i=0;i<110;i++){
   const x=int(0,W),y=int(0,55);
   if(i%31===0)star(x,y,milk,1);else pt(x,y,skyID===2?milk:'#fff4ce88')
  }
  if(skyID===2){
   glow(sunX,38,28,'#fff1bd55');d(sunX,38,11,11,milk);d(sunX-5,34,10,10,'#354695');
   star(sunX+16,28,gold,2);star(sunX+10,46,milk,1)
  }else{
   const y=skyID===0?59:44;
   glow(sunX,y,36,'#fff6c388');d(sunX,y,12,12,milk)
  }
  if(skyID===0){
   cloud(201,36,30,'#bd7bb6','#ffcbba','#a46ab0');cloud(25,24,34,'#ab75be','#ffabb1','#8d65a9');
   cloud(113,60,17,'#ec92a4','#ffcd92','#e08aa6')
  }else if(skyID===1){
   cloud(87,32,44,'#c7d2e3','#fcf8ea','#9db2d1');cloud(218,23,54,'#cbd4df','#fff6ec','#a9bbd1')
  }else cloud(149,47,34,'#635bad','#9586cf','#534f9a');
  for(let i=0;i<65;i++)b(int(0,W),int(32,72),int(2,20),1,pick(['#ffdca755','#ffe2db44','#c2b8f933']));
  for(let j=0;j<2;j++)for(let x=-3;x<W;){
   const w=int(3,10),h=int(4,18)+3*j,y=76-h+j*5;
   const color=[['#a3679d','#70508c'],['#859eb1','#476885'],['#524f92','#332f6a']][skyID][j];
   b(x,y,w,h+2,color);if(w>6){b(x+2,y-2,3,3,color);l(x+3,y-6,x+3,y-1,color)}
   for(let u=x+1;u<x+w-1;u+=3)for(let k=y+2;k<79;k+=3)if(rand()>.57)b(u,k,1,2,pick([rose,gold,milk,mint]));
   x+=w+int(0,2)
  }
  b(0,80,W,1,milk);
  grad(81,63,...[['#e389a0','#bf7ca5','#7168ac','#433b82'],['#96bdca','#749bb7','#466f92','#355486'],['#6b559b','#50488c','#253567','#1f2257']][skyID]);
  for(let i=0;i<590;i++){
   const x=int(0,W-1),y=int(81,143);
   b(x,y,int(2,11),1,Math.abs(sunX-x)<int(2,(y-81)*.41+9)?pick([milk,gold,'#ffcd9880']):pick(['#ccc8fb66','#f7b7db55','#c2c8ff5e','#ffffff20','#29337052']))
  }
  for(let x of [14,52,98,120,149,184,222,239,259])for(let i=0;i<6;i++)b(x+int(-2,2),81+int(0,15),int(1,3),1,pick([rose,milk,gold]));
  for(let x of [26,112,126,155,181,242]){
   const y=int(21,50);l(x,y,x+3,y+2,ink);l(x+3,y+2,x+6,y-1,ink)
  }
 }
 function drawLeft(g,v,live=false){
  const {box:b,dot:d,pt,poly:p,line:l,wire,bush,glow}=g;
  if(v===0){
   if(!live)boat(g,70,108,44);
   boat(g,118,89,14);
   roof(g,-7,68,39,34,wine);b(0,100,52,6,ink);b(0,99,53,2,sand);
   for(let x of [8,23,37,47])b(x,104,3,int(12,18),ink);
   b(40,38,2,63,ink);b(37,42,8,2,ink);b(39,36,4,4,milk);b(38,34,6,2,ink);
   wire(0,29,40,40,7,coal);wire(41,40,138,24,18,coal);
   for(let k=0;k<6;k++){const x=46+k*16,t=(x-41)/97,y=Math.round(44-16*t+72*t*(1-t));
    b(x,y-4,1,5,ink);d(x,y,3,4,wine);b(x-2,y-3,5,6,coral);b(x-1,y-3,2,5,gold);pt(x,y+5,gold);glow(x,y,8,'#ff98665c')
   }
   bush(7,138,26,[jade,pine,coal,ink]);bush(36,143,19,['#b07ea8',coal,ink]);
   for(let i=0;i<8;i++)d(int(5,33),int(114,139),1,1,rose)
  }else if(v===1){
   roof(g,18,77,33,13,wine);
   for(let x=0;x<139;x++){
    let t=(x-19)/114,h=Math.round(102-Math.sin(t*Math.PI)*25);
    b(x,h,1,7,coal);b(x,h,1,2,milk);b(x,h+6,1,2,ink);
    b(x,h-7,1,1,wine);
    if(x%6===0){b(x,h-7,1,8,wine);pt(x,h-8,gold)}
    if(x<27||x>123)b(x,h+7,1,19,ink)
   }
   for(let x of [62,68,100]){d(x,67+(x===100?4:0),2,2,ink);b(x-1,69+(x===100?4:0),3,7,x===62?rose:coal)}
   if(!live)boat(g,80,115,29);
   b(4,8,5,123,ink);l(5,29,49,2,pine,3);
   for(let i=0;i<24;i++){let x=int(0,74),h=int(13,46);
    l(x,0,x-5,h,pine);for(let j=2;j<h;j+=3)b(x-5*j/h+int(-1,1),j,2,2,pick([pine,jade,'#6b9575']))
   }
   bush(1,136,34,['#a1aa61',jade,pine,ink]);bush(50,145,15,['#9d9b64',jade,pine]);
   for(let i=0;i<82;i++){let x=int(2,135),y=int(0,117);l(x,y,x-1,y+4,'#fff7f078')}
  }else{
   roof(g,-5,105,42,42,'#343c7a');roof(g,32,115,31,33,blue);roof(g,67,132,43,20,'#655396');
   for(const x of [25,62])b(x,42,2,64,ink);
   b(21,44,46,13,ink);b(22,46,44,8,'#485279');b(27,47,3,7,sky);b(31,47,2,7,lilac);
   p(ink,[17,44,27,36,58,36,70,44]);l(25,58,61,99,ink,2);l(61,58,25,99,ink,2);
   b(43,20,1,16,ink);b(35,24,17,1,ink);b(33,29,20,1,ink);pt(43,19,coral);
   b(97,69,3,63,ink);b(90,73,18,3,ink);b(92,67,2,6,ink);b(104,67,2,6,ink);
   wire(0,40,98,76,12,ink);wire(0,52,98,78,14,ink);wire(99,71,136,60,7,ink);
   b(115,116,2,25,ink);b(110,123,16,2,ink);wire(60,116,116,123,10,ink);
   for(let i=0;i<5;i++)b(71+i*7,122+Math.sin(i*.6)*7,4,8,i%2?rose:mint)
  }
 }
 function drawRight(g,r,v){
  const {box:b,dot:d,line:l,bush,pt,poly:p,wire}=g;
  if(v===0){wire(138,24,239,16,16,coal);b(239,11,2,65,ink);b(235,17,10,2,ink)}
  if(v===1){
   b(136,103,23,9,coal);b(136,103,25,3,sand);b(136,101,24,2,milk);b(136,110,5,12,ink);b(154,111,4,11,ink);
   b(139,90,2,12,coal);b(137,88,6,4,wine);b(138,89,4,2,gold);b(136,87,8,1,ink);b(147,94,1,8,coal);b(147,94,7,3,coral);
  }
  if(v===2){wire(136,60,255,30,18,ink);b(255,26,2,55,ink)}
  if(r===0){
   for(let i=0;i<21;i++){
    const x=int(213,273),y=int(72,112); l(x,143,x-7,y,pine,2);l(x-5,y+8,x-9,y-2,gold,2);l(x,133,x+11,y+5,jade)
   }
   for(let x of [159,166,188,198,220]){d(x,126+int(-3,5),7,2,jade);pt(x,126,milk)}
   d(185,125,26,3,'#32285688');egret(g,183,91);
   bush(257,142,30,['#9fbb82',jade,pine,ink]);
   for(let i=0;i<16;i++){let x=int(239,270);pt(x,int(108,136),gold)}
  }else if(r===1){
   boat(g,146,92,21);
   b(167,123,109,26,coal);b(166,122,111,3,sand);b(168,126,111,2,wine);
   b(195,68,71,54,ink);b(197,69,67,51,wine);b(199,77,62,31,coal);b(201,77,58,29,gold);
   for(let i=0;i<7;i++){
    const x=201+i*8; b(x,82+i%3*2,7,13,i%2?milk:sky);b(x+1,83+i%3*2,5,2,wine);
    for(let v=0;v<3;v++)b(x+1,88+i%3*2+v*2,int(3,5),1,coal);
    b(x-1,97,7,12,i%3?mint:rose);b(x,99,5,3,blue)
   }
   b(192,107,76,3,ink);b(195,107,68,1,milk);
   for(let j=0;j<12;j++){const x=188+7*j;b(x,61,7,15,j%2?coral:milk);d(x+3,76,3,2,j%2?coral:milk)}
   b(188,59,84,3,ink);b(217,48,30,13,ink);b(218,49,28,10,blue);b(221,52,18,2,milk);b(221,55,22,1,gold);
   b(174,104,16,20,wine);b(171,103,21,3,sand);b(172,106,20,1,ink);
   p(ink,[174,94,175,84,181,89,187,84,189,96]);d(182,95,7,7,ink);d(182,101,9,4,ink);
   pt(179,93,gold);pt(185,93,gold);b(181,96,2,1,rose);l(190,101,194,97,ink,2);l(194,97,193,94,ink,2);
   for(let k=0;k<3;k++){b(209+19*k,112,15,7,milk);b(211+19*k,114,11,1,coral);b(211+19*k,116,8,1,coal)}
  }else{
   b(151,107,125,12,pine);b(150,105,125,3,sand);
   b(232,23,12,65,wine);for(let j=0;j<4;j++)b(232,30+14*j,12,6,milk);
   b(230,20,16,5,coal);b(231,21,14,2,rose);
   for(let j=0;j<7;j++)d(237+5*j,17-j*2,j+3,3+j,'#ffe9db75');
   roof(g,168,77,35,29,wine);roof(g,201,68,62,39,'#8b627b');
   p(blue,[209,69,217,57,240,57,247,69]);p(sky,[210,67,217,58,239,58,243,67]);
   for(let k=0;k<6;k++)l(218+k*4,59,212+k*5,67,blue);
   b(221,93,17,12,ink);b(224,94,10,11,blue);b(224,95,10,2,sky);
   treeRow();boat(g,185,132,35)
  }
  function treeRow(){for(let x of [160,166,253,265]){b(x,86,2,20,ink);bush(x,87,9,['#8eaa76',jade,pine,coal])}}
 }

 function dry(g,fn){
  const saved=seed;seed=400411;
  try{fn(g)}finally{seed=saved}
 }
 const cache=new Map();
 function landscape(v,who){
  const key=v*4+who+1;
  if(cache.has(key))return cache.get(key);
  const g=art(null,W,F),{ctx,box:b,line:l}=g;
  dry(g,()=>{
   background(g,v);
   ctx.save();ctx.beginPath();ctx.rect(0,0,L,F);ctx.clip();drawLeft(g,v);ctx.restore();
   if(who<0){
    b(L,0,L,F,'#fff9de');for(let j=10;j<F;j+=10)b(L+2,j,L,1,'#ddd9c8');
    for(let i=L+10;i<W;i+=10)b(i,0,1,F,'#e3dfd6');boxTop(g,194,59,blue);
    l(L+9,7,L+23,7,wine);l(L+9,7,L+9,21,wine);l(W-9,F-8,W-23,F-8,wine);l(W-9,F-8,W-9,F-22,wine);
   }else{
    ctx.save();ctx.beginPath();ctx.rect(L,0,L,F);ctx.clip();drawRight(g,who,v);ctx.restore()
   }
  });
  cache.set(key,g.c);return g.c
 }
 function photo(){
  if(cache.has('old'))return cache.get('old');
  const g=art(null,W,F),{box:b,dot:d,line:l,poly:p,pt}=g;
  dry(g,()=>{
   background(g,0);
   for(let j=0;j<24;j++){
    let x=int(3,52),y=int(66,132);l(x-3,y-4,x,144,pine,2);l(x-3,y+4,x-8,y-8,gold,3);l(x+3,115,x,136,jade)
   }
   d(158,125,43,6,'#57366188');
   g.ctx.save();g.ctx.translate(151,76);g.ctx.scale(1.55,1.55);egret(g,0,0);g.ctx.restore();
   boat(g,214,96,25);
   p('#ffce77',[207,126,238,126,233,131,212,131]);l(212,131,233,131,wine,2);
   for(let j=0;j<11;j++)pt(int(123,185),int(117,128),milk)
  });
  cache.set('old',g.c);return g.c
 }
 function postage(g,n){
  const {box:b,line:l,dot:d,poly:p,pt}=g;
  perforate(g,1,1,30,30);b(4,4,24,24,[blue,wine,pine,coal][n]);b(6,6,20,20,[sky,rose,mint,lilac][n]);
  if(n===0){
   d(18,11,4,4,gold);for(let j=0;j<3;j++)for(let k=0;k<5;k++)b(6+4*k,15+j*4+k%2,4,2,j%2?blue:milk)
  }else if(n===1){
   p(wine,[6,15,14,8,25,15]);b(7,15,18,2,ink);b(9,17,14,9,milk);b(12,19,5,7,coal);b(18,19,3,3,coral);pt(15,21,gold)
  }else if(n===2){
   for(let i=0;i<3;i++){l(8+7*i,25,10+4*i,9,pine);l(10+4*i,14+i*2,11+4*i,7+i*2,wine,3);l(10+4*i,14+i*2,11+4*i,7+i*2,gold,2)}
  }else{
   b(12,8,10,15,wine);b(13,9,8,12,coral);b(7,18,15,5,wine);b(8,18,13,3,coral);b(11,8,12,2,milk);b(14,11,2,5,rose);b(7,22,15,2,ink)
  }
 }
 // 同一幅画拆成江面和两岸。船在桥下走，灯光和自绘笔迹另留一层。
 function layers(piece){
  const g=art(null,W,F),view=piece.view,base=art(null,W,F);
  dry(g,()=>{
   background(base,view);
   const c=g.ctx;
   c.save();c.beginPath();c.rect(0,0,L,F);c.clip();drawLeft(g,view,true);c.restore();
   if(piece.empty)c.clearRect(0,0,L,F);
   if(piece.to>=0){
    c.save();c.beginPath();c.rect(L,0,L,F);c.clip();drawRight(g,piece.to,view,true);c.restore()
   }
  });
  const packet=art(null,65,29);
  boat(packet,10,21,[42,28,33][view]);
  return {sky:base.c,banks:g.c,ship:packet.c}
 }
 const surfaceInk=value=>typeof value==='string'&&value.length===L*F*2/3&&/^[A-Za-z0-9+/]+$/.test(value)?value:'';
 const craft=()=>!!window.QCWorld?.inkReady?.();
 const owned=piece=>({ink:surfaceInk(piece.ink),empty:piece.empty===true});
 function pieceAt(kind,x,y){
  if(S.guest||kind!=='scene')return null;
  const s=data(),item=s.list[s.open];
  if(y<0)return item&&!item.back&&item.view===x?item:s;
  return s.list.find(p=>p.back&&p.view===x&&p.to===y)
 }
 Q.cards={names,marks,scenes,data,landscape,layers,get autoNotes(){return autoNotes},
  redraw:()=>refreshAt('pcdFlip',0,'.pcd-table'),
  send(){
   const btn=paper.querySelector('[data-act=pcdSend]');
   if(btn&&here().id==='pcdPost'&&craft())action('pcdSend','',btn,true)
  },
  wallpaper(item){
   const s=data(),piece=s.list.find(m=>m.back&&m.to===item.to&&m.view===item.view);
   if(!piece||S.guest||!piece.joined&&craft())return;
   s.paper={...piece};S.tasks.pcd=s;S.wall='pcd';wallpaper();persist();
   notify(craft()?'两片江岸铺上了桌面。收起浏览器，看一班船经过。':'画片铺上了桌面。收起浏览器看看。')
  }
 };
 function draw(c){
  const [kind,...p]=c.dataset.pcd.split('/');
  const [x,y]=p.map(Number);
  if(kind==='stamp')return postage(art(c,32,32),x);
  if(kind==='left'||kind==='right'){
   art(c,L,F).ctx.drawImage(photo(),kind==='left'?0:-L,0);return
  }
  const g=art(c,W,F);
  if(kind==='sample')g.ctx.drawImage(photo(),0,0);
  else if(kind==='before'){
   const {box:b}=g;
   g.ctx.drawImage(photo(),0,0);
   // 第一年的左片只见头颈，到中缝为止。
   b(136,0,L,F,'#eee3c6');for(let j=0;j<680;j++)g.pt(136+j*23%136,j*17%144,'#f7f2dc');
  }else{
   g.ctx.drawImage(landscape(x,y),0,0);
   const item=pieceAt(kind,x,y);
   if(!item)return;
   if(y>=0&&craft()&&!item.joined)QCWorld.splitBanks(c,item);
   else window.QCWorld?.markBank?.(g.ctx,item)
  }
 }
 const printPic=(spec,w,h,alt)=>`<canvas data-pcd="${spec}" width="${w}" height="${h}" role="img" aria-label="${esc(alt)}"></canvas>`;
 function facePic(v,x){
  return `<div class="pcd-art">${printPic('scene/'+v+'/'+x,W,F,scenes[v]+'，'+(x<0?'右边留给街坊':names[x]+'画了'+additions[x]))}<i aria-hidden="true"></i>${x<0?'<span>留给对岸</span>':''}</div>`
 }
 Q.covers.pcdPaint=()=>Q.coverCanvas('data-pcd="before"',W,F);

 const captions=[
  ['船上灯笼一挂，我怕它误了末班，给小鹭塞进一张红票。','桥那边的柳丝一直垂到水里，给鸟掖进靴筒两根，省得绊脚。','天台的人看见它了没有？我把送夜信的邮包画在白翅膀外面。'],
  ['我画完报亭才发现，猫一直盯着你船上那一小排灯。卖完最后一张报，带它去看看。','在你桥头开了个报亭。猫不怕雨，怕一摊水里看出两只自己。','今儿打烊晚了。对岸天台刚收走件蓝衣服，我这边柜台上的猫才肯挪窝。'],
  ['你那边坐船往右看。找到我补的那块蓝色没？原先的顶子让我画得太平了。','沿桥走到厂里，得从第三扇蓝门进。怕你走过，给屋顶描了几笔新漆。','我在烟囱后头给你牵了根电线。要是能顺着它走，换三台相机就走完了。']
 ];
 const footnote=['水纹盖在边上，果然把河画宽了。','屋檐下还能躲两个人。','芦花让风一吹，蹭我一鼻子。','一只靴子留下，另一只交给你。'];
 const autoNotes=['船靠哪一头，灯笼借我提一盏。','我站在桥上，你能看见雨吗？','晾衣绳空出来了，借你挂半个月亮。'];
 const indexOf=(n,num,reset=0)=>Number.isInteger(n)&&n>=0&&n<num?n:reset;
 const clipText=s=>typeof s==='string'?s.slice(0,80):'';
 function unpackPiece(row){
  if(!row||![row.to,row.view].every(x=>[0,1,2].includes(x))||![0,1,2,3].includes(row.seal))return null;
  return {...owned(row),shift:Number.isInteger(row.shift)&&Math.abs(row.shift)<=4?row.shift:2,joined:row.joined!==false,
   to:row.to,view:row.view,seal:row.seal,line:clipText(row.line),back:row.back===true,
   sealDay:Q.recordedDay(row.sealDay),day:row.back===true?Q.recordedDay(row.day):undefined}
 }
 function data(source=S.tasks){
  const x=source.pcd||{},pair=x.pair===true,seal=indexOf(x.seal,pair?4:3,-1);
  return {...owned(x),to:indexOf(x.to,3),view:indexOf(x.view,3),seal,
   sealDay:seal>=0?Q.recordedDay(x.sealDay):undefined,pairDay:pair?Q.recordedDay(x.pairDay):undefined,
   line:clipText(x.line),flip:x.flip===true,offset:[-2,-1,0,1,2].includes(x.offset)?x.offset:2,pair,
   note:['choose','sealed','send','write','new','paper','found','up','down','post'].includes(x.note)?x.note:'',
   list:Array.isArray(x.list)?x.list.map(unpackPiece).filter(Boolean).slice(0,9):[],
   open:indexOf(x.open,9,-1),paper:unpackPiece(x.paper)}
 }
 const stamp=n=>printPic('stamp/'+n,32,32,marks[n]+'花戳');
 const pressed=x=>'aria-pressed="'+!!x+'"';
 const plain=(action,text,n,chosen)=>b('pcd'+action,text,n,'pcd-b',pressed(chosen));
 function info(){
  return `<div class="pcd-tins">${marks.slice(0,3).map((name,j)=>`<div>${stamp(j)}${name}</div>`).join('')}</div>`
 }
 function replies(s){
  // 同一人可以接三幅画。按街坊数回音，别把刚投进蓝筒的那张算作已收。
  const got=names.filter((_,i)=>s.list.some(m=>m.to===i&&m.back));
  const waiting=names.filter((name,i)=>!got.includes(name)&&s.list.some(m=>m.to===i&&!m.back));
  const unsent=names.filter(n=>!got.includes(n)&&!waiting.includes(n));
  const bird=s.pair?'<span>白鹭已拼好</span>':a('pcdPair',got.length===names.length?'只差白鹭了，去拼两张旧画':'去拼白鹭的两张旧画');
  const roster=list=>list.map((name,i)=>`<span>${name}${i+1<list.length?'、':''}</span>`).join('');
  return `<div class="pcd-log"><div role="status" aria-atomic="true">
   <b>回片簿　<span>${got.length} / ${names.length} 人</span></b>
   ${got.length?`<span>已收　${roster(got)}</span>`:''}
   ${waiting.length?`<span>等${roster(waiting)}回信</span>`:''}
   ${unsent.length?`<span>还没寄给　${roster(unsent)}</span>`:''}
   </div>${bird}</div>`
 }
 function clues(s){
  const low=s.offset>0;
  return {
   line:s.note==='up'?'左半张飞得太高，往下挪一点。':s.note==='down'?'左半张垂得太低，往上挪一点。':
    !s.offset?'江岸齐了，扣好玻璃袋。':'沿着江面那条白线看，纸缝两边能接上吗？',
   level:!s.offset?'两岸的白线一样高。':`左片的白线比右片的${low?'低':'高'}。`,
   distance:!s.offset?'两片齐平，不用再挪。':`把左片往${low?'上':'下'}挪 ${Math.abs(s.offset)} 格。`
  }
 }
 function oldSheet(s){
  const hint=clues(s);
  const move=(step,label,arrow)=>b('pcdMove','左片 '+arrow,step,'pcd-b',`aria-label="左片向${label}挪一格" aria-describedby="pcdSight" ${s.offset===2*step?'disabled':''}`);
  return `<section class="pcd-align" aria-label="两张画片的纸缝"><div class="pcd-years"><span>左片　2010.05.09</span><span>右片　2016.05.29</span></div>
   <div class="pcd-glass"><div class="pcd-off${s.pair?0:s.offset}">${printPic('left',L,F,'白鹭的脖子和脑袋')}</div>
   <div>${printPic('right',L,F,'白鹭的翅膀、邮包和红靴子')}</div></div>
   ${S.guest?'':s.pair?`<p>两段脖子接好了。九号窗把新刻的小红靴放进了你的戳盒。</p>${replies(s)}
    <div class="pcd-line">${a('pcdPost','去蓝筒盖一枚小红靴','pcd-send')}${a('pcdQueue','剪报窗外有人回话')}</div>`:
    `<div class="pcd-line">${move(-1,'上','↑')}${move(1,'下','↓')}${b('pcdSnap','扣好玻璃袋','','pcd-send','aria-describedby="pcdSight"')}</div>
     <div role="status" aria-atomic="true" id="pcdSight" class="pcd-message">${hint.line}</div>
     <details class="pcd-hint"><summary>提示 · 哪边的水线高？</summary>
      <div class="pcd-level" role="status">${hint.level}</div>
      <details><summary>再看一眼 · 要挪几格？</summary><div class="pcd-distance" role="status">${hint.distance}</div></details>
     </details>`}
   </section>`
 }
 // 移动时只更新纸片和对照文字，保留展开层级、键盘焦点与读屏播报区域。
 function adjustSheet(panel,s,btn){
  panel.querySelector('.pcd-glass>div').className='pcd-off'+s.offset;
  for(const move of panel.querySelectorAll('[data-act=pcdMove]'))move.disabled=s.offset===2*Number(move.dataset.val);
  if(btn.disabled)panel.querySelector('[data-act=pcdMove]:enabled').focus({preventScroll:true});
  const hint=clues(s);
  if(btn.dataset.act==='pcdMove'&&s.offset){
   hint.line=s.offset*Number(btn.dataset.val)<0?'两段白线靠近了，还差一点。':'两段白线又错开了一些。'
  }
  for(const [selector,text] of [['.pcd-message',hint.line],['.pcd-level',hint.level],['.pcd-distance',hint.distance]]){
   const field=panel.querySelector(selector);
   if(field.textContent!==text)field.textContent=text
  }
  persist()
 }
 function sender(s){
  const front=facePic(s.view,-1);
  const back=`<div class="pcd-back">
    <div class="pcd-write">
     <label for="pcdWords">写给对岸 <small>只存本机 · 可留空</small></label>
     <textarea id="pcdWords" rows="3" maxlength="80" placeholder="${autoNotes[s.view]}">${esc(s.line)}</textarea>
     ${b('pcdSample','借用画里的话','','jump')}
    </div>
    <div class="pcd-mail"><div class="pcd-stamp">${s.seal>=0?stamp(s.seal)+`<span>栖川<br>${s.sealDay.slice(5).replace('-','·')}</span>`:'花戳'}</div>
     <div>江对岸　<b>${names[s.to]}</b> 收</div><small>江面电台听众会 转</small></div>
   </div>`;
  const notices={choose:'还差一枚花戳。挑一个印在画片右上角。',sealed:'印泥干了，随时可以投进蓝筒。',new:'画纸换好。上一张在回片夹里。',write:'纸背的字留好了。',paper:'桌面已换好，最小化窗口看看。',found:'回片收到了，两岸正好合成一张。',post:'蓝筒已经收下。逛一页再来，或直接去对岸等他回画。'};
  if(craft())notices.sealed='印好了。可以装信封了。';
  return `<div class="pcd-editor">
   <div class="pcd-letter">
    <div class="pcd-line pcd-side">${craft()?QCWorld.button('ink',s.ink?'接着画':'亲手画','pcd-send'):''}${plain('Flip','画面',0,!s.flip)}${plain('Flip','翻面写信',1,s.flip)}<small>${s.flip?'背面':'正面'}　·　${scenes[s.view]}</small></div>
    ${s.flip?back:front}
    <div class="pcd-message" role="status">${notices[s.note]||'挑一幅画、选一位街坊，再盖戳。空白处会替你抄一句画里的话。'}</div>
   </div>
   <div class="pcd-tools">
    <div><b>01　左岸</b><div class="pcd-line">${scenes.map((z,i)=>plain('View',z,i,i===s.view)).join('')}</div></div>
    <div><b>02　谁来接画</b><div class="pcd-line">${names.map((z,i)=>plain('To',z,i,i===s.to)).join('')}</div></div>
    <div><b>03　盖花戳</b><div class="pcd-line pcd-seals">${marks.slice(0,s.pair?4:3).map((z,i)=>`<button class="pcd-b" type="button" data-act="pcdMark" data-val="${i}" ${pressed(i===s.seal)}>${stamp(i)}<span>${z}</span></button>`).join('')}</div></div>
    ${b('pcdSend',(craft()?'装信封 · 给':'投进蓝筒 · 交给')+names[s.to],'','pcd-send')}
   </div>
  </div>
  <div class="pcd-note">站内画片只保留每人每景的最新一张。${s.pair?'九号窗的小红靴也能用了。':''}</div>`
 }
 function completed(piece,old=false){
  const {view,to,seal,line,sealDay,day}=piece;
  const number=data().list.findIndex(m=>m.to===to&&m.view===view);
  return `<div class="pcd-received">
   <div class="pcd-pairname"><b>${names[to]} 的右片</b><span>${Q.postDate(day)}　·　${scenes[view]}</span></div>
   ${facePic(view,to)}
   <div class="pcd-rear"><div>${stamp(seal)}</div><div>${sealDay!==day?`<small>左片邮戳　${Q.postDate(sealDay)}</small>`:''}<div class="pcd-user">你写下的　${esc(line)}</div>
    <div>${names[to]}　「${captions[to][view]}${footnote[seal]}」</div></div></div>
   <div class="pcd-line">
    ${craft()&&!piece.joined?QCWorld.button('putBanks:'+number,'拼上右岸','pcd-send'):b('pcdWall',craft()?'铺成动态桌面':'铺成桌面',to+':'+view,'pcd-send')}
    ${old?a('pcdPost','回蓝筒另寄一张'):a(dest[to],'到原楼看他的半张')}
    ${!old?b('pcdNew','另起一张','','pcd-b'):''}
   </div>
  </div>`
 }
 function archive(s){
  return s.list.length?`<div class="pcd-file"><b>回片夹</b> ${s.list.map((x,i)=>plain('Read',names[x.to]+' · '+(x.back?scenes[x.view]:'去收画'),i,i===s.open)).join('')}</div>`:''
 }
 function mailer(s){
  if(S.guest)return `<div class="pcd-guest">${facePic(0,-1)}公开的样张只有一半。回到校对席可以选一位街坊，寄出自己的画。</div>`;
  const letter=s.list[s.open];
  let body=letter?letter.back?completed(letter):`<div class="pcd-wait">
    ${facePic(letter.view,-1)}<p role="status">已进蓝筒。去逛一页，回来就能收画。</p>
    <div class="pcd-line">${a(dest[letter.to],'去找'+names[letter.to]+'收画 →','pcd-send')+b('pcdNew','继续寄','','pcd-b')}</div></div>`:sender(s);
  const notice=letter&&s.note==='paper'?'<div role="status" class="pcd-message">画片已经铺在桌面上。收起浏览器看看。</div>':'';
  return `<section class="pcd-table" aria-label="各画一岸">${replies(s)}${body}${notice}${archive(s)}</section>`
 }

 function swap(v){
  if(S.guest||S.hidden||v.id==='pcdPost'||!S.tasks.pcd||v.id==='dead'||P[v.id]&&!pageAllowed(P[v.id]))return;
  const s=data();if(!s.list.some(m=>!m.back))return;
  // 旧右片保留当时的落款，只有这次从对岸带回来的才记今天。
  for(const message of s.list)if(!message.back){
   message.back=true;message.day=Q.playerDay()
  }
  s.note='found';S.tasks.pcd=s;Q.audio?.ping?.()
 }
 const inks=['九号窗的蓝信封展开了','三块五拿了半张报亭过来','卷边地图把厂房的屋顶画全了'];
 for(let i=0;i<3;i++)Q.echoPlace(names[i],t=>data(t).list.some(m=>m.to===i&&m.back),dest[i],inks[i]);
 Q.echoPlace('蚊香卷',t=>t.pcd?.pair===true,'pcdQueue','那只单脚站着的鸟今天穿上鞋了');
 function block(r){
  const id=r.id;
  if(id==='pcdPaint')return `<figure class="pcd-archive">${printPic('before',W,F,'纸缝左边留着白鹭的头，右边是空纸。')}<figcaption>小光圈翻拍　｜　右边这张纸还空着。</figcaption></figure>`;
  if(id==='pcdStamp')return info();
  if(id==='pcdPair')return oldSheet(S.guest?{pair:true}:data());
  if(id==='pcdPost')return mailer(data());
  if(S.guest)return '';
  if(id==='pcdQueue'&&S.tasks.pcd?.pair===true)return `<div class="pcd-joined">${printPic('sample',W,F,'合起来的白鹭，脚藏在两只红靴子里。')}<div><b>蚊香卷　·　${Q.postDate(S.tasks.pcd.pairDay)}</b><p>我也把两半留影合起来了，当年推船那孩子今年都能自己骑车过桥了。今早打窗子底下过，停好久，回身跟我说，叔叔，袜子还没画。</p>${a('pcdPost','去蓝筒借这枚小红靴')}</div></div>`;
  const to=dest.indexOf(id);
  if(to<0)return '';
  const s=data(),pieces=s.list.filter(m=>m.to===to&&m.back);
  if(!pieces.length)return '';
  const active=pieces.find(m=>m===s.list[s.open])||pieces[0];
  return `<section class="pcd-return">${replies(s)}${completed(active,true)}${pieces.length>1?`<div class="pcd-line">同一位街坊　${pieces.map(m=>plain('Read',scenes[m.view],s.list.indexOf(m),m===active)).join('')}</div>`:''}</section>`
 }
 function wall(){
  const sky=$('sky');
  window.QCWorld?.cardWall?.();delete sky.dataset.pcdWall;
  if(S.guest||S.wall!=='pcd')return;
  const piece=data().paper;
  if(!piece)return;
  sky.dataset.pcdWall=piece.view;
  const g=art(sky,W,F);g.ctx.drawImage(landscape(piece.view,piece.to),0,0);$('twinkle').replaceChildren();
  window.QCWorld?.markBank?.(g.ctx,piece);window.QCWorld?.cardWall?.(sky,piece)
 }
 function refreshAt(key,v,section){
  const old=paper.querySelector(section)?.getBoundingClientRect();
  refresh();
  const panel=paper.querySelector(section);if(!panel)return;
  const cmd=(action,val)=>[...panel.querySelectorAll('button:not(:disabled)')].find(btn=>btn.dataset.act===action&&(val==null||btn.dataset.val===String(val)));
  const next=cmd(key,v)||(key==='pcdSnap'?panel.querySelector('[data-go=pcdPost]'):key==='pcdSample'?panel.querySelector('textarea'):null)||panel.querySelector('.pcd-send')||panel.querySelector('button');
  const top=paper.getBoundingClientRect().top+paper.clientTop,H=paper.clientHeight;
  const rect=panel.getBoundingClientRect();
  if(rect.height<=H-8&&(rect.y<top||rect.bottom>top+H))paper.scrollTop+=rect.y-top-4;
  else if(old&&Math.abs(old.top-rect.top)>1&&old.top>=top)paper.scrollTop+=rect.top-old.top;
  if(next){
   next.focus({preventScroll:true});
   const pos=next.getBoundingClientRect();
   if(pos.top<top||pos.bottom>top+H)next.scrollIntoView({block:'nearest'})
  }
 }
 function action(key,val,btn,confirmed=false){
  if(!key.startsWith('pcd'))return false;
  if(S.guest)return true;
  const s=data(),j=Number(val),valid=[0,1,2].includes(j);
  const section=btn.closest('.pcd-align')?'.pcd-align':btn.closest('.pcd-return')?'.pcd-return':'.pcd-table';
  if(key!=='pcdWall')s.note='';
  if(key==='pcdMove'&&Math.abs(j)===1)s.offset=Math.min(2,Math.max(-2,s.offset+j));
  else if(key==='pcdSnap'){
   if(s.offset===0){s.pair=true;s.pairDay??=Q.playerDay()}
   else s.note=s.offset>0?'down':'up';
  }else if(key==='pcdView'&&valid){s.view=j;s.flip=false}
  else if(key==='pcdTo'&&valid)s.to=j;
  else if(key==='pcdFlip')s.flip=!!j;
  else if(key==='pcdMark'&&(valid||j===3&&s.pair)){
   s.seal=j;s.sealDay=Q.playerDay();s.flip=true;s.note='sealed'
  }else if(key==='pcdSample'){s.line=autoNotes[s.view];s.note='write'}
  else if(key==='pcdSend'){
   if(s.seal<0)s.note='choose';
   else if(craft()&&!confirmed){QCWorld.envelope();return true}
   else{
    const line=s.line.trim()||autoNotes[s.view];
    s.list=s.list.filter(m=>m.view!==s.view||m.to!==s.to);
    s.list.unshift({...owned(s),joined:!craft(),shift:2,line,view:s.view,to:s.to,seal:s.seal,sealDay:s.sealDay,back:false});
    s.open=0;s.ink='';s.empty=false;s.line='';s.note='post';s.flip=false;s.seal=-1;delete s.sealDay
   }
  }else if(key==='pcdNew'){s.open=-1;s.note='new';s.flip=false}
  else if(key==='pcdRead'&&s.list[j])s.open=j;
  else if(key==='pcdWall'){
   const item=s.list.find(m=>m.back&&m.to+':'+m.view===val);
   if(item){Q.cards.wallpaper(item);return true}
  }
  S.tasks.pcd=s;
  if(section==='.pcd-align'&&!s.pair)adjustSheet(btn.closest(section),s,btn);
  else refreshAt(key,val,section);
  return true
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('[data-pcd]'))draw(c);
  for(const hint of el.querySelectorAll('.pcd-hint,.pcd-hint details')){
   hint.addEventListener('toggle',()=>{if(hint.open)hint.scrollIntoView({block:'nearest'})})
  }
  const field=el.querySelector('#pcdWords');
  if(!field||S.guest)return;
  field.addEventListener('input',()=>{
   if(S.guest||here().id!=='pcdPost')return;
   S.tasks.pcd={...data(),line:clipText(field.value)};persist()
  })
 }
 Q.postcardPrint=()=>{
  if(S.guest)return;
  const s=data(),piece=s.paper||s.list.find(m=>m.back&&m.joined)||s.list.find(m=>m.back);
  if(!piece)return s.pair?photo():null;
  const g=art(null,W,F);g.ctx.drawImage(landscape(piece.view,piece.joined?piece.to:-1),0,0);
  window.QCWorld?.markBank?.(g.ctx,piece);
  return g.c
 };
 Q.modules.push({block,hydrate,action,arrive:swap,wall,
  soundPanel(){
   if(S.guest||!data().paper)return '';
   return `<div class="choices">${b('wall','明信片壁纸','pcd','tool',pressed(S.wall==='pcd'))}${a('pcdPost','回片夹')}</div>`
  }
 });
})();
