// 蚊香卷在 6 月 4 日就报过平安。街景是 2023 年的复绘，不恢复撤掉的相片。
(() => {
 'use strict';
 const page=(...args)=>Q.page(...args),say=(...args)=>Q.reply(...args);
 const M='蚊香卷',A='推子响',B='半瓶浆糊',C='饼干铁听',D='水塔下',Y='雨檐',H='酸梅姐',J='九号窗',T='袜底漏沙',K='小半卷',L='小港值班员',U='卷边地图';
 Q.people[A]={id:'pawChair',ico:'star',online:'卷帘门放下来一半',hobby:'收老海报，拿梳子打拍子',sig:'想留多长，用手比给我看。',friends:[M,B,Y,'三块五'],avatars:['2007 绕圈的灯','2012 冰凉的推子','2017 长出一双眼的碎发']};
 Q.people[B]={id:'pawPin',ico:'ship',online:'牛皮纸晾干以前',hobby:'糊风筝、看公告栏、帮街坊画招贴',sig:'写明找什么，没地方可以盖住我的脸。',friends:[J,D,A,C],avatars:['2007 浆糊罐上搭着笔','2009 一对红图钉','2021 糊起的金鱼']};
 Q.people[C]={id:'pawTin',ico:'cabbage',online:'饼干桶一响就来',hobby:'遛狗，给狗牌补漆，把每天的散步画成线',sig:'出门一道走，回家各洗各的脚。',friends:[M,T,B,U],avatars:['2012 铁听里的星星','2015 六号狗牌','2022 追着灯穗的黑耳朵']};

 page('pawChair','home','理发店门口那个灯会把人卷进去吗',A,'2007-05-17 13:31',
  '门口新换了个转花灯。小孩偏头瞅了一上午，问到顶上去了怎么办。我说绞进去就给你做卷毛。刚才他奶奶来接，打着伞护送走的。',
  {tags:'理发 剪头发 红白蓝 转灯 理发馆',skin:'mint'});
 say('pawChair',Y,'2007-05-17 14:02','她买豆浆去了，回来的时候我弟还在数，你给他前面留一排小卷行吗。');
 say('pawChair',A,'2007-05-17 14:25','那得问他自己。上次他带着一张画片来的，要照上头的剪。我一瞧，秃头。');
 say('pawChair',B,'2007-06-01 10:50','下午带几张小纸人给你，在灯背面走楼梯。');
 say('pawChair',A,'2008-06-03 10:24','借给街坊贴了两天启事。卷头永远朝上，谁从北门走过来先看见一双耳朵。');
 say('pawChair',M,'2008-06-03 21:32','我今天又叫人问了一遍，是我失散了还是猫失散了。麻烦把画猫的贴外头。');
 say('pawChair',A,'2012-03-14 17:49','小朋友来我店里洗头。给他一叠报纸垫着，坐上去一看坏了，这回该拆下来几张了。');
 say('pawChair',Y,'2017-03-02 17:58','那个数圈的小孩刚才跟我说，他第一次来你这儿是自己一个人撑着伞来的。');
 say('pawChair',A,'2017-03-02 22:22','好，等他下回接奶奶的时候我问问。');

 page('pawProof','pic','红白蓝三道杠绕成麻花了',Y,'2007-06-01 17:47',
  '想给新灯管上那排纸人拍个照，按下去怎么连对面的信箱都印上了。冲印店说这张就算送的。你们瞧，走到最上面那个还举着把伞。',
  {links:[['pawChair-2','打着伞来剪头发的小客人']],tags:'理发灯 倒影 玻璃门 纸人'});
 say('pawProof',B,'2007-06-01 18:21','剩下的半身我贴靠下了。跑一圈下来手还举在外头。');
 say('pawProof',A,'2007-06-01 18:58','捞了半天找不到那块蓝纸，你们谁的书卷进去了？');
 say('pawProof',D,'2007-06-01 21:11','照到我了，玻璃上头那两条眉毛。');
 say('pawProof',Y,'2007-06-01 21:17','难怪信箱长胡子。');
 say('pawProof',D,'2007-06-02 08:41','下回站低些，给它补一双眼。');
 say('pawProof',A,'2008-06-04 20:37','今天也闹了一出，你家人带着一把剪刀去对街，站在信箱前面直挠头。',[['pawAsk-2','原来以为多一张']]);
 say('pawProof',Y,'2015-07-11 22:32','这张一直夹在会员卡里。顺着照片上那道白边走，原来就能找到巷口的补鞋摊。');

 page('pawPin','home','我把公告栏的一小格分给你',B,'2007-07-18 11:32',
  '下雨。买一块塑料布给木板搭檐，右边还空一拃。急事找人代抄可以去传达室，写完留在里头，别趁我晾纸拿走那块镇纸的石头。',
  {tags:'小区公告 公告栏 寻物启事 失物招领 北门',skin:'sun'});
 say('pawPin',J,'2007-07-18 14:15','我用过，放在底下那排旧杂志上。上头的知了壳我可没碰。');
 say('pawPin',B,'2007-07-18 15:51','那就好。家里有个拿放大镜的，天天盯着那壳后面的缝。');
 say('pawPin',M,'2007-08-20 22:18','白猫一张够不够？画了两面，一面蹲着一面趴着。它跑起来我追不上。今天它倒是肯在家了。');
 say('pawPin',B,'2007-08-21 08:40','我会画。拿四张长条儿，前一张落脚的地方接着后一张。');
 say('pawPin',M,'2007-08-21 10:33','好，借你的手。我的手拿来按住这位好动的。');
 say('pawPin',B,'2008-06-04 19:40','去年那套纸样还在，借我一个笔帽。四张里有一张画漏了一点尾巴尖。');
 say('pawPin',D,'2009-08-17 00:09','木板撤走了？我离得远，路上光看得见四个亮点。',[['seek-8','四颗图钉']]);
 say('pawPin',B,'2009-08-17 08:54','外边那层塑料晒脆了刮人，揭下来，木板还是原先那块木板。');
 say('pawPin',J,'2021-08-03 12:13','那块石头我交回去了。你孙子拿它压着一条金鱼尾巴。');
 say('pawPin',B,'2021-08-03 15:12','他爹比他还着急，追着要试飞。');

 page('pawAsk','forum','隔壁帮个忙，白猫的启事谁能揭一揭',M,'2008-06-04 19:21',
  '冰柜上那张已经有人揭下了。外头还有四张，左上角点着小红爪。要是认得，帮我在底下写一句到家了。背面有人画了画儿，别揉。',
  {board:'街坊互助',links:[['hutcoil-1','酸梅姐收好冰柜那张了'],['rules-2','下午报了平安']],tags:'寻猫 找白猫 失猫招领 寻猫启事 寻猫启示 寻物启示 寻物启事 白猫 白貓 爪印 公告栏'});
 say('pawAsk',A,'2008-06-04 19:22','我先关灯，你们眼晕不？');
 say('pawAsk',Y,'2008-06-04 19:24','等等，我数出五张，对面信箱那儿有两张，一张大一张小。');
 say('pawAsk',J,'2008-06-04 19:26','我在信箱跟前。上面一张，另一张你在门玻璃上揭揭看。');
 say('pawAsk',Y,'2008-06-04 19:29','噢。我弟的剪刀一直揣着，他本来想到门那边给猫修修刘海。',[['pawProof','刚学拍照的时候上过一回当']]);
 say('pawAsk',B,'2008-06-04 19:43','补鞋摊那张边上有块黑，鞋油抹上去的。别擦，明天我把它画成皮球。');
 say('pawAsk',M,'2008-06-04 19:58','猫知道自己回来了，到现在还到处跑。折腾得我也想找个东西钻进去。');
 say('pawAsk',H,'2008-06-04 20:11','你来。我给你留个冰棍箱，腿放外面。');
 say('pawAsk',D,'2008-06-04 20:17','北门柱子旁边那张揭下来看过，背面空一大截，就一个尾巴尖。');
 say('pawAsk',B,'2008-06-04 20:34','我拢齐了。押在理发店，等剩下那张。');
 say('pawAsk',H,'2008-06-04 20:48','底下是我的私账，你们只许看有图的那头。');
 say('pawAsk',A,'2012-08-17 20:30','有人拿着剪报来找那张纸。我妈说她夹在《学剪发》里了。平头那页。');

 page('pawNews','press','一桩小事，四张纸上的白猫',B,'2012-08-18 15:55',
  '翻了昨天的读者来信，里头说有只白猫在外头流浪了四年。剪报我倒着翻了一遍，最早那段写的是「四张寻猫启事」。可等我去理发店要，师傅给了我五张。',
  {tags:'读者来信 白猫 剪报 四张纸 旧启事',links:[['pawAsk-10','那一笔私账'],['hutcoil-3','昨天被翻出来的老帖子']]});
 say('pawNews',A,'2012-08-18 16:12','我记性也没那么好。头发太长了盖住耳朵，五张跟五年都听混了。');
 say('pawNews',D,'2012-08-18 16:58','我那张压扁了还看得清？');
 say('pawNews',B,'2012-08-18 18:14','看得清，拐角那一笔多亏你留着。');
 say('pawNews',C,'2012-08-18 20:20','刚才下楼路过，北门有张寻狗的，纸上也有个小红印。那张先别动，好吗？');
 say('pawNews',B,'2012-08-18 20:45','你家那张画着一颗星，大家认得的。下次换支深些的笔。');
 say('pawNews',M,'2012-08-19 09:14','今天早上楼下叫了一声咪咪，三户人家一起把窗推开。');
 say('pawNews','向晚','2012-08-21 18:00','周五来信栏有五个空格。一格放一张行吗？');
 say('pawNews',H,'2012-08-21 18:07','最右边那格，上半截借给你。下面的拿块布给我挡着。');

 page('pawTin','home','在饼干桶里攒一条街',C,'2012-08-20 19:43',
  '小狗回来啦。照着墙角那张启事，我试了一回不低头看路，原来电线杆上贴的东西要挡住半片天。把我家狗的先摘下来，剪了星星装铁听。',
  {tags:'寻狗启事 寻狗启示 黑耳朵 领狗 狗牌 找狗 饼干铁罐',links:[['pawNews-4','前天还不让摘呢']],skin:'berry'});
 say('pawTin',B,'2012-08-20 20:32','我给你留张白纸，写上已到家。明早给别人看一眼再收。');
 say('pawTin',C,'2012-08-21 07:39','有人画了一颗小小的星星放在我旁边。');
 say('pawTin',D,'2012-08-21 11:04','早餐铺小老板送的。说你们家是他第六个客人，排在卖报的后头。');
 say('pawTin',C,'2015-05-08 08:42','铁桶里一堆蓝纸片，想把棱上那道蓝画回它的牌子上。');
 say('pawTin',A,'2015-05-08 11:52','给你一支细的。先来店里帮我把玻璃擦了，眼瞅着门外像起了一场大雾。');
 say('pawTin',U,'2017-02-15 20:43','路口那家早饭摊挪了。有个小伙子一大早拿着个空碗站花坛前头。');
 say('pawTin',C,'2017-02-16 07:45','我爸。狗倒自己拖着他沿老路走到后门了。');
 say('pawTin',C,'2022-02-13 20:37','换到小个子的带队，我爸捧着空碗都快跟不上了。');

 page('pawTag','forum','跟我家小狗同一届的还有几只',C,'2015-05-09 09:16',
  '有个六字，蓝边儿，掉漆的地方露出点白。遛弯碰到个相同的狗牌，人家说他家门牌号也没这么小。我摸了摸，背面有个大拇指印。',
  {tags:'狗牌 小狗 领养 六号牌 清晨早点铺 寻狗',links:[['pawTin-3','谁记得这六字'] ]});
 say('pawTag',B,'2015-05-09 10:30','端碗排队的孩子，一人一块。有人给小狗带了小碟子，也要了一块。');
 say('pawTag',C,'2015-05-09 11:15','它要跟我抢早饭，先去取个号也行。');
 say('pawTag',A,'2015-05-09 13:56','我胸前也别过一块，忘了摘，进来一位问我是不是六号师傅。我说进门你看着挑，今天六个都长一样。');
 say('pawTag',C,'2015-05-09 18:29','那就请一号师傅帮我家六号剪个头。');
 say('pawTag',B,'2017-02-18 07:32','这批号牌停发了。新摊子画了两排木头凳，一人坐一格就齐。');
 say('pawTag',C,'2022-02-14 17:29','老六今天在家睡觉。最后面那只黑耳朵，牌子我给它挂在小包上，贴着腿走会响。');
 say('pawTag',T,'2022-02-14 22:40','听见啦！我越走越快，后面就叮叮当当，一路跟到巷口。');
 say('pawTag',C,'2022-02-15 08:02','我跟在后面喊你慢点。小狗只看得见你手里的红穗子。',[['ltnWheel-1','你提的是一盏走马灯啊']]);

 page('pawCorners','dv','四张画摊开以后怎么多出两只脚',K,'2017-02-22 11:06',
  '放映前想插一段手翻书。白猫还没起跑就有六只脚。第一张从左到右，第二张从右到左，拿灯一照，后腿跟前腿还叠到一起了。',
  {tags:'逆光社 逐格 翻页动画 小猫 手翻书',links:[['pawPin-4','看画手当初怎么说的'],['pawNews','报上那次合影']]});
 say('pawCorners',B,'2017-02-22 12:34','你这是隔着一叠在看。垫张黑的，先给你后面俩脚藏起来。');
 say('pawCorners',K,'2017-02-22 13:02','试了试，非常好，镜头里出现一只白猫在吃我的手指头。');
 say('pawCorners',A,'2017-02-22 18:26','用两个发卡夹住边，我送过来。');
 say('pawCorners',Y,'2017-02-22 19:48','最后它跳过去撞到哪儿了？');
 say('pawCorners',K,'2017-02-22 20:43','放到最后就只有尾巴，旁边一个看电影的说刹不住车。');
 say('pawCorners',H,'2017-02-23 09:13','东西还你，下面半截我收下了。');
 say('pawCorners',B,'2021-08-03 19:02','当初拿玻璃压起来那张，四个角都给压平了。你那一套能不能再借我一下？');
 say('pawCorners',K,'2021-08-03 19:50','我的那四张啊？我快递给你五张。');

 page('pawFloor','radio','沿街报平安，拐角有点慢',C,'2021-08-07 07:17',
  '街坊们早。今天的路照一张旧图走，第一站理发店，沿着街左手又是补鞋又是收信的。听见有拖鞋声请慢一点，有个家伙年纪大了，最爱抢左脚那只。',
  {tags:'早间节目 遛狗 沿街散步 旧招牌',links:[['pawTag-5','花坛后面多了两排凳子']]});
 say('pawFloor','电波糖','2021-08-07 07:18','还有一阵刷刷响，今天补鞋师傅这么早？');
 say('pawFloor',C,'2021-08-07 07:20','我家扫帚，蹭上了丛竹叶，带在我爸裤脚上。');
 say('pawFloor',M,'2021-08-07 07:33','你慢慢走。楼下收信的小格子里掉过一颗糖，白猫每次路过得坐下来想一想。');
 say('pawFloor',Y,'2021-08-07 08:47','北门的板子上还挂着我们小时候的画吗？');
 say('pawFloor',B,'2021-08-07 09:12','我的老箱子里有摊开来的，最皱那一张是怎样也压不平。');
 say('pawFloor',C,'2021-08-08 06:43','今天牵它走反面，看看能不能碰上那个换了招牌的理发摊。');
 say('pawFloor',A,'2021-08-08 08:11','开门啦。昨天大清早我只听见收音机里一阵响，等狗打了个喷嚏，才知道它就在门口。');

 page('pawLane','pic','寻猫启事，揭下来给你翻面看',B,'2023-08-04 16:22',
  '照街坊口述，画回那天的北门口。帮忙在图上找四张红爪印，揭掉看看。小卖铺收了第五张。大头照早撤了，街景里只画东西，不画人。',
  {tags:'白猫 寻猫 小区公告 公告栏 寻物启事 找猫 寻猫启示 猫招领 失物招领 寻物启示',links:[['pawAsk','街坊互助原帖'],['pawFloor','从理发店开始散步']]});
 say('pawLane',U,'2023-08-04 17:04','把我的路牌画得再往东一点，你看它挨着那把剪刀，有点悬。');
 say('pawLane',A,'2023-08-04 18:17','给我把玻璃门也擦亮。这几年门上好多反光条，顶多照出半个信箱。');
 say('pawLane',B,'2023-08-04 18:46','那儿还原样，过去几点能看见太阳下山？');
 say('pawLane',Y,'2023-08-04 18:55','跟灯一起亮，跟灯一起灭。我当时以为拧开关的师傅本事好大。');
 say('pawLane',C,'2023-08-05 08:32','旧纸堆底下那张写着寻狗的，颜色跟我家那张一样。');
 say('pawLane',B,'2023-08-05 09:04','你家那张晚了几年。我翻箱子的时候看见两张贴着星的，背面有一行小字。');
 say('pawLane',C,'2023-08-05 10:45','那是两件事。下面一张找一只布的，有只耳朵机缝的，另外一只手缝的。',[['pawTin-1','有一回真的走丢了']]);
 say('pawLane',M,'2023-08-05 12:15','谁把我画出来，就拿谁的相片做我家相册封面哇。说好只留纸。');

 page('pawSlip','room','箱底寄存，买冰单上方的一小条',L,'2023-08-12 09:02',
  '送件人沿虚线剪开，只留下上半截。四张宽纸条随附，纸质稍厚，有一张沾了黑鞋油。附记说翻看时把最短的那张压在底下，厚边朝左。',
  {links:[['pawLane','在复绘的街景里找齐四张'],['pawCorners','向逆光社借一只夹子']],tags:'买冰单 手翻画 纸上电影 白猫 纸动画'});
 say('pawSlip',H,'2023-08-12 09:37','这张不怕看了。底下那半我剪细细的，给小孩串了一条门帘。');
 say('pawSlip',K,'2023-08-12 10:12','一套翻到最后，只看得见两只耳朵。小时候的电影都是这样，灯亮了还得多看一眼。');
 say('pawSlip',Y,'2023-08-12 11:09','你们放映那回我去迟了，只来得及看见灯亮。');
 say('pawSlip',B,'2023-08-12 13:04','把两头调个儿，让它出来，再钻进去。看几次都行。');
 say('pawSlip',A,'2023-08-13 16:09','理发店的转花灯上还有别的小人。有一位站在最上面，拿把大伞，看着年轻。',[['pawChair','那个孩子这几年又来过']]);
 say('pawSlip',M,'2023-08-15 20:45','每次收到这么一套纸，我都要先听听里头响不响。怕又捎了一只回家。',[['hutcoil-5','这是它自己挑的地方']]);

 const join=(id,to,text)=>(Q.more[id]??=[]).push([to,text]);
 join('hutcoil-1','pawAsk','另外四张，揭下来别揉');
 join('seek-8','pawLane','水塔下见过的公告栏，街坊又画出来了');
 join('ltnWheel-1','pawTag-8','身后那阵叮当响，遛狗的人也在找你');
 join('pawProof','pawLane','换个方向看看门上的倒影');
 join('pawAsk','pawLane','在街上找四张红爪印');
 join('pawCorners','pawSlip','装进小册子的样子');
 join('pawPin','pawAsk','隔年借我这块板子的人');
 join('pawTin','pawTag','给小狗补漆的那块牌子');
 join('pawLane','pawSlip','资料室收着的第五张');
 join('pawChair','pawProof','那排纸人上镜了');
 Q.doorbell.pawChair=['坐！头别动，你前面这绺翘起来正好给我夹个东西。','夹那么多做什么？','今日排到二十六，拿一把发卡算一排。你挑一只颜色明亮的，下次带来就能认出你。','pawCorners-3','他拍电影也借了两只'];
 Q.doorbell.pawPin=['我家窗下好像有人拖着长尾巴跑过，给我拉一下线。','鱼上天了？','尾巴上还带着一张急件，小孩要把乘法表送给比他高一点的那朵云。','pawFloor-5','看一眼当年画画的纸'];
 Q.doorbell.pawTin=['铁桶里有点凉，伸手摸摸，能不能摸到一颗星？','这儿怎么有两颗？','大的一颗补在耳朵上，小的那颗补在我心口。抱回来第一夜那只布的就掉了一只耳朵。','pawLane-7','寻狗的两张纸'];
 Q.echoPlace(M,t=>t.paw?.done,'hutcoil-1','冰柜旁传来一阵沙沙响');

 const ink='#231e42',night='#35305f',blue='#426cba',violet='#8765a4',light='#ffc573',
  chalk='#fff7d9',milk='#fff9ee',rust='#894759',red='#e64749',gold='#f8a047',
  green='#35b9a7',jade='#136479',grey='#827aa8',pink='#ff9c99',ice='#b7eff7';
 function pole(g,x,y,H){
  const {box,pt,line,dot}=g;
  box(x-2,y-3,4,H+6,ink);box(x+1,y,7,H,ink);box(x+2,y+1,5,H-2,chalk);
  for(let i=1;i<H-5;i+=5)line(x+2,y+i,x+6,y+i+3,i%2?blue:red,2);
  for(const k of [y-2,y+H-1]){
   box(x,k,10,3,ink);box(x+1,k,8,2,grey);box(x+2,k,3,1,ice)
  }
  dot(x+5,y-6,5,4,ink);dot(x+5,y-6,4,3,light);pt(x+4,y-7,milk)
 }
 function starTin(g,x,y){
  const {box,pt,dot,star}=g;
  box(x-10,y,21,11,ink);box(x-9,y,19,10,blue);box(x-7,y,5,9,'#66add7');
  dot(x,y+9,10,3,ink);dot(x,y+8,9,3,blue);dot(x,y,10,4,ink);dot(x,y,9,3,rust);
  for(const [dx,dy] of [[-4,-2],[0,-1],[5,0]])star(x+dx,y+dy,light,2);
  pt(x,y+1,milk);star(x+4,y+6,light,3)
 }
 function thumb(g,x,y,c){
  g.dot(x,y+3,3,2,c);for(const d of [-3,0,3])g.dot(x+d,y+(d?0:-1),1,1,c)
 }
 function envelope(g,x,y,w){
  g.box(x,y,w,9,ink);g.box(x+1,y+1,w-2,7,chalk);
  g.line(x+1,y+1,x+w/2,y+5,rust);g.line(x+w-2,y+1,x+w/2,y+5,rust);
  g.pt(x+3,y+2,pink)
 }
 function tack(g,x,y){
  g.line(x,y,x-5,y+5,ink,2);g.dot(x,y,4,4,ink);g.dot(x,y,3,3,red);
  g.box(x-1,y-2,3,1,chalk)
 }
 Q.portrait('绕圈的灯',g=>pole(g,11,10,17));
 Q.portrait('冰凉的推子',({box,line})=>{
  box(8,8,16,9,ink);box(11,15,10,14,ink);box(12,16,8,12,blue);
  for(let i=8;i<24;i+=2)box(i,4,1,7,ink);
  box(9,10,14,5,ice);box(11,11,8,1,milk);box(15,18,2,5,light);line(15,29,17,31,ink,2)
 });
 Q.portrait('长出一双眼的碎发',({dot,line,box})=>{
  for(let i=0;i<12;i++){let x=7+(i*5)%19;line(x,7+i%7,15,25,night,2);dot(x,10+i%7,4,5,ink)}
  dot(16,19,10,7,ink);for(let x of [11,18]){dot(x,16,3,4,milk);box(x,15,2,3,ink)}
 });
 Q.portrait('浆糊罐上搭着笔',({dot,line,box})=>{
  box(5,12,19,15,ink);box(6,13,17,13,jade);dot(14,12,9,3,ink);dot(14,12,8,2,milk);
  line(11,12,24,3,ink,3);line(12,12,25,3,gold);box(8,16,13,7,chalk);box(10,19,9,1,rust);box(18,13,3,4,milk)
 });
 Q.portrait('一对红图钉',g=>{tack(g,11,11);tack(g,23,17);g.star(7,24,chalk)});
 Q.portrait('糊起的金鱼',({poly,dot,pt,line})=>{
  poly(ink,[13,14,3,5,4,23]);poly(red,[13,14,4,7,5,21]);dot(19,13,9,7,ink);dot(19,13,8,6,gold);
  dot(22,12,3,3,milk);dot(23,12,1,2,ink);line(16,8,16,19,red);line(16,20,12,30,ink);pt(13,27,chalk)
 });
 Q.portrait('铁听里的星星',g=>starTin(g,16,13));
 Q.portrait('六号狗牌',({line,box,dot})=>{
  line(16,12,5,2,ink,2);line(16,12,26,3,ink,2);dot(16,18,10,11,ink);dot(16,18,9,10,blue);
  dot(16,20,4,4,chalk);dot(16,20,2,2,blue);line(12,19,16,12,chalk,2);box(15,8,3,2,ink)
 });
 Q.portrait('追着灯穗的黑耳朵',({box,dot,line,pt})=>{
  dot(13,19,10,9,ink);dot(13,19,9,8,light);dot(8,16,4,8,ink);dot(19,21,7,5,ink);dot(19,21,6,4,milk);
  box(17,15,2,3,ink);dot(24,20,2,1,ink);line(26,0,24,8,rust);dot(24,8,2,2,red);for(let i=0;i<3;i++)line(24,9,21+i*2,14,red)
 });

 const spots=[
  ['理发灯',12,68,'剪刀压着一角。翻过来，一只白猫蹲在墙根，胡子朝前探。','蹲下'],
  ['门玻璃',78,65,'伸手摸到的是自己的指头。对面有个同样高的绿色信箱。',''],
  ['绿信箱',135,65,'信箱里挤着三封信。纸背的白猫已经弓好腰，后爪踩住一道蓝线。','蹬腿'],
  ['补鞋摊',179,78,'这张有点卷边。背面沾着一滴黑鞋油，猫从它头顶跳过去。','起跳'],
  ['电线杆',244,55,'角上有颗星。寻狗，肚皮一道线，咬破会露棉花。这个得留在这里。',''],
  ['北门板',297,62,'四颗图钉松了。背后那条白尾巴尖，正要从右边溜走。','入箱']
 ];
 const wanted=[0,2,3,5];
 function scene(g,off=[],early=false){
  const {box,line,pt,dot,grad,wire,glow,poly,star}=g;
  grad(0,81,'#464281','#9569bb','#ffa291','#ffbd80');
  dot(222,20,8,8,chalk);dot(219,18,7,7,'#8f66b4');glow(222,20,15,'#ffc4954f');
  for(let i=1;i<30;i++)pt(i*29%336,(i*19)%41,chalk);
  for(let i=0;i<21;i++){const x=i*18,y=26+(i*17%23);box(x,y,17,58,'#6b598c');
   box(x+8,y-5,5,6,'#6b598c');for(let n=0;n<3;n++)box(x+4+n*4,y+3+n%2*7,2,3,n%2?'#ed9565':night)}
  box(0,75,336,40,night);box(0,94,336,25,'#716394');box(0,101,336,1,'#ce9198');
  for(let i=0;i<15;i++){box(i*25,102,1,5,ink);box(i*30%336,109+(i%4),17,1,grey)}
  for(let d of [0,4,11])wire(48,2+d,245,7+d,13+d/3,ink);
  wire(245,8,337,1,8,ink);
  // 门面和旋灯
  box(0,9,120,86,ink);box(0,11,118,80,rust);box(0,12,117,16,'#f1986a');
  box(0,14,117,12,night);box(0,29,122,3,ink);box(2,32,111,46,'#553b5e');
  for(let i=0;i<9;i++)box(i*14-3,34,9,4,light);
  // 北门理发，招牌只有九像素高。
  const sign=[
   [68,68,71,100,84,68,68,327,196],
   [4,498,256,258,258,258,258,258,386],
   [503,148,500,151,500,68,244,70,505],
   [68,36,510,16,252,146,98,212,267]
  ];
  for(let i=0;i<4;i++)sign[i].forEach((row,y)=>{for(let bit=0;bit<9;bit++)if(row>>bit&1)pt(28+18*i+bit,16+y,chalk)});
  for(const x of [6,101]){
   dot(x,18,2,2,gold);pt(x,18,night);dot(x,23,2,2,gold);pt(x,23,night);line(x+2,18,x+9,23,chalk);line(x+2,23,x+9,18,chalk)
  }
  box(7,41,41,50,night);box(11,44,34,43,blue);box(14,46,27,38,'#f0a073');
  box(22,66,19,16,rust);box(24,69,15,12,night);
  pole(g,24,45,28);glow(29,43,14,'#ffad5a60');
  for(let x of [6,47]){box(x,36,4,56,ink);box(x+1,36,1,55,gold)}
  box(58,36,47,60,ink);box(60,38,43,56,jade);box(62,40,39,48,'#587db4');
  box(64,62,34,26,'#366d92');box(68,66,26,2,ink);
  box(100,59,3,13,light);line(63,50,80,40,ice);line(67,52,82,44,'#799ed0',3);
  // 信箱
  box(114,27,58,66,ink);box(117,29,52,62,'#b97272');
  for(let i=0;i<8;i++){box(118,32+i*7,50,1,'#dfa487');box(120+(i*19%43),33+i*7,1,6,rust)}
  box(124,44,37,44,ink);box(126,46,33,39,jade);box(126,46,33,23,green);
  box(121,41,42,6,ink);box(123,42,38,3,green);
  box(129,56,26,5,ink);envelope(g,135,48,15);box(127,72,2,11,ice);box(153,73,3,3,ink);
  // 修鞋的篷子
  for(let x of [172,219])box(x,47,3,51,ink);
  box(168,38,58,11,ink);
  for(let i=0;i<7;i++){box(169+i*8,39,8,9,i%2?red:light);dot(173+i*8,48,4,3,i%2?rust:gold)}
  wire(174,52,219,52,7,ink);
  for(let x of [177,190,204]){box(x,56,4,6,ink);box(x-2,62,11,5,ink);box(x-2,67,11,1,light)}
  box(168,73,56,23,ink);box(170,75,52,19,rust);box(168,72,56,3,light);
  box(201,78,17,12,ink);box(202,79,15,10,'#b67871');box(207,82,5,2,ink);dot(210,71,4,2,night);
  // 老线杆、花钵、北门
  box(242,5,15,93,ink);box(243,6,11,90,grey);box(243,6,3,90,'#e5a888');
  for(let y of [7,20,51,79])box(240,y,19,3,night);
  box(227,10,43,4,ink);for(let x of [230,238,260,266]){box(x,5,2,7,ink);box(x-1,7,4,2,grey)}
  line(249,23,277,12,ink,2);box(273,10,14,5,ink);box(275,14,10,3,chalk);glow(280,17,16,'#ffda9445');
  for(let x of [230,270,328]){
   box(x-5,85,10,12,ink);box(x-4,87,8,9,rust);box(x-7,84,14,3,light);
   for(let k=-4;k<=4;k++){let X=x+k*2,Y=71+(k*k)%9;line(x,85,X,Y,ink);dot(X,Y,3,3,k%2?jade:green);pt(X,Y-2,light)}
  }
  box(276,39,56,45,ink);box(278,41,52,41,night);box(280,44,48,35,'#8d5e64');
  for(let x of [280,326])box(x,80,4,18,ink);
  box(273,34,63,8,ink);box(275,35,59,4,blue);box(275,35,59,1,ice);
  for(let i=0;i<3;i++){box(283+15*i,48,12,10,i%2?light:'#bdb1a7');box(284+15*i,50,9,1,rust)}
  if(early){
   // 2007 年画面在白猫启事之前，灯里只有纸人，玻璃上照见对面的绿箱。
   box(67,57,25,28,jade);box(68,58,23,21,green);box(69,62,20,3,ink);envelope(g,71,54,16);
   for(let i=0;i<3;i++){
    const x=42-7*i,y=58-8*i;dot(x,y,2,2,ink);box(x-1,y+1,3,5,night);
    for(let dx of [1,-1]){line(x,y+2,x+dx*3,y+3,ink);line(x,y+5,x+dx*2,y+7,ink)}
   }
   dot(27,35,7,3,red);box(20,35,15,4,ink);line(27,34,27,43,ink)
  }else for(const [i,[,x,y]] of spots.entries()){
   if(off.includes(i)){
    box(x,y,15,17,'#fcebc332');
    for(let k=0;k<4;k++){let a=x+(k%2)*14,b=y+(k>1?16:0);box(a,b,2,2,ink);pt(a,b,chalk)}
    continue
   }
   box(x+1,y+2,16,17,ink);box(x,y,16,17,i===1?'#a5cbe9':chalk);
   if(i===4)star(x+5,y+5,rust,3);else thumb(g,i===1?x+11:x+5,y+4,i===1?'#8966a2':red);
   for(let j=0;j<3;j++)box(x+2,y+11+j*2,12-j*3,1,rust);
   box(i===1?x+1:x+10,y+1,5,7,i===1?grey:gold);
   if(i===3)dot(x+14,y+15,2,2,ink)
  }
  for(let j of [1,4,13])line(62+j,88,97,54+j,ice+'70');
  for(let i=0;i<18;i++)box(3+i*19,100+i%4,2+i%9,1,i%3===0?'#f5be9e':night);
 }

 function flip(g,step){
  const {box,pt,line,dot,poly,star}=g;
  box(0,0,144,68,'#ffeac3');box(2,2,140,64,'#fff1cf');
  for(let i=0;i<10;i++){box(3,5+i*6,138,1,'#edc89e');box(6,4+i*6,3,3,rust)}
  box(15,3,1,61,pink);box(19,57,118,1,blue);dot(76,51,5,5,ink);pt(75,48,ice);
  const x=[35,54,80,107,117][step],y=[43,37,23,26,36][step];
  function ear(X,Y){
   poly(ink,[X-9,Y+2,X-10,Y-11,X-4,Y-6,X+4,Y-6,X+9,Y-12,X+9,Y+3]);
   poly(milk,[X-8,Y+2,X-9,Y-9,X-4,Y-5,X+4,Y-5,X+8,Y-10,X+8,Y+3]);
   for(const a of [-1,1])box(X+6*a,Y-6,2,3,pink)
  }
  box(103,33,29,24,rust);box(105,35,25,20,'#a9604c');
  if(step<3){
   // 上扬的尾巴随弓腰和落地的位置变化。
   const p=[[x-1,y+4],[x-12,y+2],[x-21,y-5],[x-23,y-12+(step===2?12:0)]];
   for(const [c,k] of [[ink,5],[milk,3]])for(let i=0;i<p.length-1;i++)line(p[i][0]-Math.floor(k/2),p[i][1]-Math.floor(k/2),p[i+1][0]-Math.floor(k/2),p[i+1][1]-Math.floor(k/2),c,k);
   for(const j of [-1,1]){
    const sx=x+7*j,dx=x+(step===2?20:11)*j,dy=step<2?55:y+7+step*(j+1);
    line(sx,y,dx,dy,ink,4);line(sx+1,y,dx+1,dy,milk,2);
   }
   dot(x,y,step===2?14:11,step===1?10:7,ink);dot(x,y,step===2?13:10,step===1?9:6,milk);
   dot(x+9,y-5,9,7,ink);ear(x+9,y-5);dot(x+9,y-5,8,6,milk);
   for(const off of [8,14])box(x+off,y-7,1,2,ink);
   box(x+11,y-4,2,1,rust);line(x+4,y-3,x-2,y-4,ink);line(x+4,y-2,x-1,y,ink)
  }else if(step===3){
   for(const [c,k] of [[ink,6],[milk,4]]){
    const d=k/2;
    line(114-d,40-d,101-d,23-d,c,k);line(101-d,23-d,94-d,21-d,c,k);line(94-d,21-d,91-d,14-d,c,k)
   }
   line(95,30,90,31,rust);line(92,26,83,25,rust);line(124,30,128,27,red)
  }else{
   ear(x,y+5);box(108,36,18,4,milk);star(96,24,red);star(129,18,red,3);
   line(110,22,107,17,red);line(117,19,117,12,red);line(124,21,126,16,red)
  }
  box(101,38,32,19,ink);box(102,39,30,17,gold);box(102,40,30,3,'#ffd182');
  box(122,39,2,17,rust);box(126,39,4,17,'#c8764e');thumb(g,112,47,rust);
  if(step<3)box(108,37,16,1,rust);
 }
 const frameText=['白猫在墙根蹲下。','后脚蹬住了蓝线。','鞋油点儿变成球，跳！','尾巴尖从纸边溜走了。','耳朵露出来了。冰柜旁边那只箱子，有主啦。'];
 const portrait=(n,cls='')=>`<canvas class="pawPic ${cls}" width="144" height="68" data-paw-frame="${n}" aria-label="${frameText[n]}" role="img"></canvas>`;
 Q.covers.pawLane=()=>Q.coverCanvas('data-paw-pan',336,116);
 Q.covers.pawProof=()=>Q.coverCanvas('data-paw-light',112,95);
 const read=()=>{
  const x=S.tasks.paw||{},items=Array.isArray(x.take)?x.take:[];
  let take=wanted.filter(n=>items.includes(n)),done=x.done===true;
  return {take,done,last:Number.isInteger(x.last)&&spots[x.last]?x.last:-1,frame:done&&Number.isInteger(x.frame)&&frameText[x.frame]?x.frame:0}
 };
 function peel(s,n){
  if(S.guest||!spots[n])return s;
  s.last=n;
  if(wanted.includes(n)&&!s.take.includes(n)){s.take.push(n);Q.audio?.snip?.()}
  return s
 }
 Q.pawPapers={read,spots,wanted,portrait,
  get(n){
   if(S.guest)return;
   S.tasks.paw=peel(read(),n);persist(false)
  }
 };
 function block(id,s){
  if(id==='pawProof')return '<div class="pawOld"><canvas width="112" height="95" data-paw-light role="img" aria-label="理发店玻璃上有一只绿色信箱，和门外的连成一对"></canvas><span>反光的绿信箱，借了隔壁几寸地方。</span></div>';
  if(S.guest)return id==='pawLane'?'<canvas class="pawStatic" width="336" height="116" data-paw-pan role="img" aria-label="街坊复绘的北门外，红白蓝理发灯照着店外的信箱、补鞋摊、旧电线杆和木头公告板"></canvas>':'';
  if(id==='hutcoil-1'&&s.done)return `<div class="pawAfter">${portrait(4)}<div><b>蚊香卷　·　今天</b><br>你把冰棍箱借给它了？我从上半截就知道是谁家的。别扔，给它添级台阶吧。<br>${a('pawSlip','再看这只纸上的猫')}</div></div>`;
  if(id==='pawCorners'&&s.done)return `<div class="pawAfter">${portrait(2)}<div>小半卷　·　今天<br>那块鞋油过了十五年居然还粘手。我在手指头上画了两撇胡子，给他们放了第六格。${a('pawSlip','翻回前面五格')}</div></div>`;
  if(id==='pawLane'){
   const last=s.last,complete=s.take.length===4;
   return `<div class="pawCut"><div class="pawTitle">点图揭纸 <b>红爪印 ${s.take.length}/4</b></div>
    <div class="pawPlaces">${spots.map(([title],i)=>`<button type="button" data-act="pawPeek" data-val="${i}" class="pawLot" aria-pressed="${s.take.includes(i)}"><canvas width="56" height="116" aria-hidden="true" data-paw-lot="${i}"></canvas><span>${s.take.includes(i)?'✓ ':''}${title}</span></button>`).join('')}</div>
    <div class="pawStrip">${wanted.map((n,i)=>s.take.includes(n)?portrait(i):'<i>背面 '+(i+1)+'</i>').join('')}</div>
    <div class="pawSays" role="status">${last<0?'看纸的左上角。找红色爪印，另外两张留在原地。':spots[last][3]}</div>
    <div class="choices">${s.done?a('pawSlip','去翻装好的小册子 →','primary'):complete?a('pawSlip','第五张在资料室，合起来看 →','primary'):a('pawAsk-5','街坊留下的口信') }
    ${s.take.length||last>=0?b('pawPaste','把复绘的纸贴回去'):''}</div></div>`
  }
  if(id==='pawSlip'){
   if(!s.done&&s.take.length<4)return `<div class="pawAfter">${portrait(4)}<div>柜台上这张最小。还差 ${4-s.take.length} 张长条才能夹起来翻。${a('pawLane','去街边看一圈')}</div></div>`;
   if(!s.done)return `<div class="pawCut"><div class="pawTitle">五格手翻书　·　从左边装订</div><div class="pawStrip">${[0,1,2,3,4].map(n=>portrait(n)).join('')}</div><div class="choices">${b('pawBind','把第五张垫在下面','','primary')}</div></div>`;
   return `<div class="pawCut"><div class="pawTitle">蚊香卷和街坊们　·　到家了 <b>已装订</b></div>
     <div class="pawFilm">${portrait(s.frame)}</div><div class="pawSays" role="status">第 ${s.frame+1} 格　${frameText[s.frame]}</div>
     <div class="choices">${b('pawStep','← 往前翻','-1')}${b('pawStep','往后翻 →','1','primary')}${S.quiet||reduce?'':b('pawPlay','从头连翻')}</div>
     <div class="choices">${a('hutcoil-1','纸箱底下有人写了字') }${a('pawCorners','给放映员看一下')}</div></div>`
  }
  return ''
 }
 function hydrate(el){
  let street;
  for(const c of el.querySelectorAll('[data-paw-pan],[data-paw-light],[data-paw-lot],[data-paw-frame]')){
   if(c.hasAttribute('data-paw-frame')){flip(art(c,144,68),+c.dataset.pawFrame);continue}
   const tile=c.hasAttribute('data-paw-lot');
   const early=c.hasAttribute('data-paw-light');
   if(!street||street.picked!==tile||early!==street.early){
    street=art(null,336,116);street.picked=tile;street.early=early;scene(street,tile?read().take:[],early)
   }
   const dest=art(c,c.width,c.height),x=tile?+c.dataset.pawLot*56:0;
   dest.ctx.drawImage(street.c,x,0,c.width,c.height,0,0,c.width,c.height)
  }
 }
 let timer=0,player;
 function stop(){clearTimeout(timer);timer=0;if(player?.isConnected)player.textContent='从头连翻';player=null}
 function change(root,n){
  const pic=root.querySelector('[data-paw-frame]');
  pic.dataset.pawFrame=n;pic.setAttribute('aria-label',frameText[n]);flip(art(pic,144,68),n);
  root.querySelector('.pawSays').textContent='第 '+(n+1)+' 格　'+frameText[n]
 }
 function action(key,val,btn){
  if(!['pawPeek','pawPaste','pawBind','pawStep','pawPlay'].includes(key))return false;
  if(S.guest)return true;
  const root=btn.closest('[data-paw-box]');if(!root)return false;
  const id=root.dataset.pawBox,s=read(),n=Number(val),focus=btn.matches(':focus-visible');
  const active=timer;stop();
  if(key==='pawPlay'&&s.done){
   if(active)return true;
   let i=0;player=btn;btn.textContent='停在这格';
   function next(){
    if(document.hidden||S.hidden||dlg.open||S.guest||!root.isConnected||S.quiet||!player){stop();return}
    change(root,i);s.frame=i;S.tasks.paw=s;persist(false);
    if(i===4)stop();else {i++;timer=setTimeout(next,620)}
   }
   next();return true
  }
  if(key==='pawStep'&&s.done){s.frame=(s.frame+n+5)%5;change(root,s.frame);S.tasks.paw=s;persist();return true}
  if(key==='pawPeek')peel(s,n);
  if(key==='pawPaste'){
   // 已装订的原件留在资料室，重新贴的只是复绘件。
   s.last=-1;s.take=[]
  }
  if(key==='pawBind'&&s.take.length===4){s.done=true;s.frame=0;notify('夹好了。去小屋看看冰柜旁边的留言。')}
  S.tasks.paw=s;persist();root.innerHTML=block(id,s);hydrate(root);
  if(focus){
   const next=root.querySelector(key==='pawBind'?'[data-act=pawStep][data-val="1"]':key==='pawPaste'?'[data-act=pawPeek]':'[data-act=pawPeek][data-val="'+n+'"]');
   next?.focus({preventScroll:true});next?.scrollIntoView({block:'nearest'})
  }
  return true
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 window.addEventListener('pagehide',stop);
 Q.modules.push({
  block(r){
   if(!['pawProof','pawLane','pawSlip','hutcoil-1','pawCorners'].includes(r.id))return '';
   const body=block(r.id,read());return body?`<div data-paw-box="${r.id}">${body}</div>`:''
  },hydrate,action,leave:stop
 });
})();
