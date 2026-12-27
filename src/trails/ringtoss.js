// 灯街拐过去的小摊。绕线的小板凳不在奖架上。
(() => {
  'use strict';
  const A='圈边红',B='兜风鸭',C='木梳背',N='话梅核',L='蓝胶带',Y='燕尾夹',Sunny='半片晴',D='电波糖';
  function post(id,site,who,at,title,text,opts){
    Q.page(id,site,title,who,at,text,opts);
    return (name,date,body,links=[])=>Q.reply(id,name||who,date,body,links);
  }
  const add=(from,to,label)=>(Q.more[from]??=[]).push([to,label]);
  add('cbxRing-7','tosPlum','后排多出来那张，怎么又有一张小的？');
  add('cbxPlum','tosPhoto','绳子绕到凳腿上那一招，有人学会了');
  add('cbxCard-6','tosPlum','腿上贴着节目单，拿回去还有什么用');
  add('ltnWheel-8','tosStand','隔着柜台也能扔竹圈，拐角小摊在这边');
  add('ltnMarket','tosWindow','画到棉袄为止，拐个弯还有一摊');
  add('dv','tosFrame','录像多出半扇门，能看见谁捧着青蛙');
  add('radio','tosBack','年里来还一张捏得住的板凳');
  add('tosPlum','tosPhoto','真的给他照着做了一张');
  add('tosPhoto','tosRush','两年后扔出去的最后一圈');
  add('tosPhoto','tosStand','看凳子底下那根线有多长');
  add('tosRush','tosFrame','再看一回没裁边的画面');
  add('tosMic','tosTin','进器材室找一找那晚的声音');
  add('tosAsk','tosFrame','后来找到的那半扇门');
  add('tosFrame','tosTin','话筒下面垫了件什么');
  add('tosTin','tosBack','年里抱回去了吗');
  add('tosBack','tosStand','白线拉好了，站后头试一圈');
  add('tosWindow','tosStand','去柜台那边试手');
  add('tosRed','tosStand','今天小摊摆在网上');
  Q.people[A]={id:'tosRed',ico:'moon',sig:'一捆圈，头一只留给自己试。',
    online:'收拾完竹圈，吃完一碗烫粉',hobby:'补旧竹圈，见到有意思的小玩意儿就买两只',
    friends:[C,B,Sunny],avatars:['2009 红棉线缠圈','2017 两颗铁皮蛙眼','2022 碎花小奖兜']};
  Q.people[B]={id:'tosDuck',ico:'ship',sig:'先录半分钟空场。',
    online:'片子拷完，磁带退到头',hobby:'专找画面边上晃过去的脚，学过半个学期轮滑',
    friends:[A,C,'小半卷'],avatars:['2011 有把的鸭子杯','2018 取景框外一扇门','2021 卷尺缠过的带盒']};
  Q.people[C]={id:'tosComb',ico:'star',sig:'手小，专修手心里搁得下的东西。',
    online:'木头扫进簸箕，窗户推开透气时',hobby:'用旧梳子做小家具，给人家缺一条腿的木马配腿',
    friends:[N,A,B],avatars:['2009 木梳剩的两颗齿','2011 一指高的凳子','2022 凳腿一只棉鞋']};
  Q.doorbell.tosRed=['脚印差一点踩上白线。摊子上也有一双小脚，向前挪一寸，我把线往后拖一寸。','是谁跟着线在走？','我自己。量地的时候脚跟站在头一截上，越拉越短，后面买糖球的几个小孩都笑弯了。','tosPhoto-2','那根绳子怎么铺开'];
  Q.doorbell.tosDuck=['你从镜头前走过去了。我倒回去看了看，地上那只鸭子的影子怎么也跟着走过去了。','谁把鸭子带进屋了？','给我盛开水那只杯子，托在窗台上，太阳一偏，鸭子嘴就从桌边一路走到墙上，眼看着要去啄开关。','tosRush-1','它还挡过别人家一小块银幕'];
  Q.doorbell.tosComb=['你进来得巧，我在等人替我看这把梳子。梳背画了两扇窗，缝里卡着一排小木头，竖着瞧有点像楼梯。','楼梯能爬多高？','够一只瓢虫从梳齿爬到窗台。试过了。它走到一半自己飞了，倒省得我再补下面那一级。','tosPlum-3','有一回我连小板凳也想锯一锯'];

  const plumPost=post('tosPlum','dv',Y,'2009-01-18 14:21','翻露天场旧单子，后排那只凳子还在吗',
    '周末给社团拍一段小东西，要一张听话的矮凳。人掌心那么大，拴根绳子就能跟在后头走。我记得有一年数椅子多出一张，主人跟我说过，家里老人有时候拿它当马车。',{
      board:'借道具',tags:'露天场 露天电影 后排 多出来的板凳 小板凳 牵绳 马车 蓝顶电话亭 逆光社 道具',
      links:[['cbxRing-7','那天收凳子的人先来问'],['cbxPlum','后来才知道绳子的用处']]});
  plumPost(N,'2009-01-18 14:36','在家。比手掌大得多，给我爷爷坐的。那回去领，左边那条腿还贴着节目单，揭下来就送我妈垫算盘了。',[['cbxCard-6','头一天有人替我看着']]);
  plumPost(Y,'2009-01-18 14:42','我没把话说清。就想借个样子，前头怎么系，后头怎么收。拿它比着做个小的，好从桌子这头跑到那头。');
  plumPost(C,'2009-01-18 15:01','我来。梳子摔掉一半，剩下那一半刚够锯四条腿。量一下绳是往哪两条腿上拴的。');
  plumPost(N,'2009-01-18 15:28','我爷爷教的，绕前面一横，先从左边那条腿兜过去。腿上刻的一道杠是我妈认凳子用的，别使劲照我这张做，她会把你的也搬回家。');
  plumPost(A,'2009-01-18 16:32','能不能再锯一个？我有根量地的棉线，连着两天拿手当线板，解完够等一锅包子蒸熟了。');
  plumPost('','2009-01-18 16:50','一张就行。只拍桌上跑过一趟，拍完你拿去，不归我管。收工了我把借条撕下来给你。');
  plumPost(C,'2009-01-19 09:03','好，把横档做长点，收完绳拿两根指头一捏就能拎起来。谁家有一小截红线，半尺就够。');

  const comb=post('tosComb','home',C,'2009-01-19 18:06','梳子不用梳头，还剩几个地方好使',
    '我姐在水池子边上把梳子一扔，问她扔不扔，她说你猜。今天把两颗没摔断的齿留给她，梳背锯开，接下来几天专管做凳子。',{
      skin:'lotus',tags:'木梳 梳背 家具 手艺 小板凳 绳扣 木器',links:[['tosPlum-3','接了个巴掌大的活']]});
  comb(A,'2009-01-19 19:11','我家缠圈剩下来的红棉线你先拿着。你姐那两颗还能梳头吗？');
  comb('','2009-01-19 19:37','她拿来刮了橘子皮，一下能刮两道。刚刚还来问我梳背上原来那只金蝴蝶飞哪儿去了。');
  comb('','2011-02-12 13:04','店里有人问那只小凳子还做不做。我把小指竖在柜台上比了个高，他说这哪敢坐，我说那要看你多高。');
  comb(B,'2011-02-12 13:48','我这里有只巴掌长的鸭子，想让它歇一会儿。嘴有点沉，得给它靠墙。');
  comb('','2017-02-10 15:35','今早翻抽屉，金蝴蝶剩一只翅膀，另一只当年留在凳子底下了。拿来试一试，能不能并齐。');
  comb('','2018-02-23 08:42','姐姐从楼上扔下一只纸飞机，落到台阶上。拆开来一把断齿，小字写着「再猜一回」。');
  comb('','2022-02-02 16:26','给一条凳子腿穿棉鞋，用掉家里最后一小截旧手套。趴下去看，四只脚总算站得住。');

  const redHome=post('tosRed','home',A,'2009-01-20 20:39','头一只圈我先试，飞远的去跟卖糖球的道歉',
    '家里篾条绕好了，接头上拿红线缠一段。冬天收摊戴着大手套，摸不着边，伸手一掏，套在袖口上就带走了。今天我妈给我点出来，左边三只右边两只。',{
      skin:'star',tags:'摆摊 套圈 竹圈 糖球 摊主 竹篾 红线'});
  redHome(C,'2009-01-20 21:09','圈口缠一段就好，拿根长的给我。我正想做个小搭扣，给你那根线系上。');
  redHome('','2009-01-20 21:22','明儿跟着糖球给你拿去。你今天蹲到门口，凳子的四条腿在袖口排一排，吓我一跳。');
  redHome('','2011-02-16 12:08','鸭子杯到货。十六只摆成两排，中间那两只脸对脸，看了半天，给你俩一点时间。');
  redHome('','2017-02-11 08:21','青蛙厂里来信，问今年要不要再进一箱。我把一对眼珠子抠下来嵌在旧筐上，晚上搁门口，有只猫跟它对了一会儿眼。');
  redHome(Sunny,'2018-02-20 19:36','我打门口经过都不敢回头。那两只眼珠上头的金漆还是我给你补的。');
  redHome('','2021-02-26 15:36','今年在屋里数圈。把好的挑出来，最末多出来一个，我妈袖口里带进来的。老习惯改不了。');
  redHome('','2022-02-15 16:26','缝了六只碎花兜，给守柜台的人留一只。拿哪只都成，蛙、鸭子和小鼓都装得下。');

  const photo=post('tosPhoto','pic',C,'2009-02-07 11:06','站在大凳子上的那张小凳子，给它拍张正脸',
    '做完了。大的主人借来一小会儿，摆一道照张相。两张凳子都能走路，大那张我拿两只手拎的，小的演员往桌子上一拉，冲到摄影机前面自己翻了个跟头。',{
      tags:'小凳子 小板凳 大板凳 量地 绕线 梳背 金蝴蝶 拍道具 话梅核',
      detail:'相片一　腿上有一杠的是话梅核家的。大的拍完就拿回去了。\n相片二　梳背做的那张，底下留了半只金蝴蝶，腿上没刻横杠。头上拴的红扣留着，演完拿去给人收线。',links:[['tosPlum-4','别把那一杠也照着刻'],['tosComb','当初那把梳子']]});
  photo(N,'2009-02-07 11:34','刚还回来。我爷爷知道底下还有个小的，问晚上能不能都拴上，带它们出去遛一圈。');
  photo(A,'2009-02-07 11:58','小的跟我走啦。两腿绕白线，拉开来，一头摆头一排小玩意儿，另一头是站人的地方。下回量就不用趴地上数砖了。');
  photo(Y,'2009-02-07 12:18','放映室的借条已经给圈边红，后半截粘着胶条，我没找着开头，就带着一点桌布给你了。');
  photo(C,'2009-02-07 12:25','你怎么答应人家的，得留着红扣啊。我姥姥给我做裤子总嫌手边少两个扣儿，每次都盯着那根绳。');
  photo(A,'2009-02-09 21:42','收线真快。卖糖球的刚拿起第一根竹签，我这边白线盘好了，买完最后一串还能赶上看人家鱼灯转弯。');
  photo('晚报体育组','2009-02-10 08:19','大那张我认得，在最后一排多坐了一晚。当时我对着一排凳子数脚，越数人越多。',[['cbxRing-7','当时数不过来问过一次']]);

  const duck=post('tosDuck','home',B,'2011-02-16 18:08','鸭子长了一个把，我拿它盛水',
    '买来装小东西的。往书桌上摆，嘴里还叼着一截价签。等我翻出两支铅笔，盛上热水一喝才想起来，买它回来是干什么的。',{
      skin:'sea',tags:'鸭子杯 鸭嘴 逆光社 拍带子 录像 学拍照 搪瓷杯',links:[['tosRed-3','原来有十六只']]});
  duck(A,'2011-02-16 18:21','喝之前把价签撕了没有？昨晚夹在两个中间，愣像这只在喂那只吃纸。');
  duck('','2011-02-16 18:46','撕成两片。第一片在我手上，另一片现在挂在壶嘴上。');
  duck('小半卷','2011-02-16 20:11','明天来拍庙会。手里拿片纸，边拍边记着刚才还出来过什么声音，事后好找。');
  duck('','2017-02-11 11:47','昨晚架机器，嫌桌子矮。杯子倒扣垫一边，回来看全场东倒西歪。一低头，底下有个鸭嘴。');
  duck('','2018-02-20 17:17','老师问我镜头最该照什么地方，我说人家正经卖东西的地方。刚才把一段没裁过的看了，怎么越到边上越有意思。');
  duck('','2021-02-26 17:42','带盒有长有短，给它们系上一条旧卷尺，拎回来刚好满满一个抽屉。我妈问做衣裳怎么办，我说你现在穿的是六盘半。');

  const rush=post('tosRush','dv',B,'2011-02-17 22:21','元宵小样 · 竹圈飞出去，拍的人先蹲下了',
    '小半卷带我去拍拐角。半个钟头拍了好多鞋，一只竹圈从脑袋旁边飘过去，画面从一排棉鞋开始，一直摇到上头一串灯笼，末了又回到那排棉鞋。剪下最后半分钟，帮我看看该留多少。',{
      board:'新手放映',tags:'逆光社 录像 摄像 元宵 庙会 套圈 竹圈 中奖 铁皮青蛙 画幅 过年',
      detail:'小样只在中间留了一扇竖窗。台阶边一只铁皮蛙，脚底落定一只红线圈。有人说「归你啦」，抱着青蛙的人往左走，一只手把一件四条腿的东西递向右边。片子到这儿就没了。',links:[['tosDuck-3','老师留的作业']]});
  rush('小半卷','2011-02-17 22:37','开头十几秒那一大片黄的，能不能借我使一下？压在试映开头，进来晚的人看见一张嘴，自己就知道别说话。');
  rush('','2011-02-17 22:41','那是我喝水的杯子。先把手上的东西搁桌上，搁完老想着丢东西，拍到一半才摸回来。');
  rush(A,'2011-02-17 23:03','青蛙腿别剪。那孩子头一回套，给它拧紧发条，小东西在板上扑腾，连人跑三步才接住。');
  rush('','2011-02-17 23:14','收到。右边有个门框一直挡着，等明早我把手也剪短一点，留出青蛙追人那几步。');
  rush(Y,'2011-02-18 08:14','别动带子，只动你手里那份。昨儿还有别人在门外头摆话筒，万一找你讨整段呢。');
  rush('','2011-02-18 12:15','整段留着啦。先拷一份给老师，开头那只鸭嘴贴他桌上。');

  const mic=post('tosMic','radio',D,'2011-02-17 22:34','街口报灯，别在话筒下面垫糖饼',
    '前面都好，到拐角报摊子名字，嘴离话筒越来越远。我一手扶稿，一手往下够，最后一个字是抱着桌沿念的。谁把我那半块糖饼拿下来了？',{
      board:'元宵走街',tags:'江面电台 直播 试音 桌面话筒 庙会 电台旧器材 录音 糖饼',
      detail:'一号小桌架左边缺一只脚套。找件硬东西垫好，散场把话筒架和接线收到同一只布袋，明早一起交回器材室。'});
  mic(L,'2011-02-17 22:50','糖饼拿下来了。饼馅都叫你们压出来了，台里那张桌布上印着一朵梅花，揭开才知道是芝麻。');
  mic(D,'2011-02-17 22:54','那我走的时候看见底下多了两只小脚，谁临时借来蹲了一会儿？');
  mic(L,'2011-02-17 23:09','旁边递来一个小木架，放到麦克风底下，后头两只脚刚好托住。谁的我没看清，临收摊拿红线做了个记号。');
  mic('耳机棉','2011-02-17 23:27','有人让你们留一截蛙叫的声音。他给我听一遍，跟铁门没关紧似的，有四声。');
  mic('','2011-02-18 08:23','好像真是蛙，铁皮发条的那个。趁着它跑我开口说了一句，回头听只剩一个「请」。');
  mic(L,'2011-02-18 09:37','小架连着线都在一号袋。走街的那拨人谁来领一下，我在外头晾桌布。');
  mic('小半卷','2011-02-18 12:39','我们拍了段青蛙跑的，能不能拿那四声来配？当晚收进来的全是给我让一让。',[['tosRush','半分钟里四只鞋']]);
  mic('','2011-02-18 14:46','拷好了。蛙一蹦，你跟着响一声，第四声慢半步，那半步它在等人。');

  const ask=post('tosAsk','forum',A,'2017-02-11 15:06','谁还记得那年套走小板凳的，来给我看一眼',
    '街上开始挂灯，我家找出两桶竹圈，最早绕白线的小凳子怎么也找不着。想起来是以前谁套只青蛙，临走一块儿给他的。我想照着凳脚缠个一模一样的红扣，能不能给看一眼？',{
      board:'庙会街',tags:'套走小板凳 庙会街 套圈摊 套中青蛙 铁皮蛙 小凳子 量地绳 奖品',
      links:[['tosPhoto','原来线绕成这个样子'],['tosRush','就这一段，青蛙跟凳子一块儿少了']]});
  ask('三块五','2017-02-11 15:19','套个板凳容易么？小时候我有一只手能抓住的，坐一下准把手指头夹进去。');
  ask(C,'2017-02-11 15:32','凳腿找到了叫我，我手上还有一半金翅膀，量完就能把它贴全。');
  ask(N,'2017-02-11 16:04','我这只太大。前两年我跟爷爷跑过一回，绳子绕哪儿他都记得。说实话我已经记不大清了。',[['cbxPlum-3','他说要拉我坐']]);
  ask('晚报体育组','2017-02-11 17:11','别算到我们那排多出来的凳子头上。那张凳子腿有一道杠，后来还请人来认过。',[['cbxRing-8','当时隔了十五分钟就找到主人']]);
  ask(B,'2017-02-11 18:24','你贴的那截我看了。青蛙往左，凳子怎么往右？伸手出去那位胳膊也太长了点。');
  ask(A,'2017-02-11 19:03','没准是两个人一起来的。我听见有人说归你了，记得自己就在边上接圈。后来就再没看见小木头。');
  ask('小半卷','2017-02-12 07:48','拿给我看那段不是这么窄。问问拍的人手里有没有没动过的带子，右边当时还有人借过一段声音。',[['tosMic-7','我去找过那四声响']]);
  ask(B,'2017-02-12 12:22','那箱子留在老家，回去找。我现在最怕满满一箱都写着「我爸吃面」，我们家买机器头一件事，给他吃面拍了半盒带子。');

  const framePost=post('tosFrame','dv',B,'2018-02-20 17:39','找到了没裁的那半扇门，蛙和板凳各走各的',
    '去年答应找的，压在第三排。原来是一大片门框，我当初嫌它挡事，左右各去掉一条。今天倒带，瞧见一个人往门里伸手，小凳子刚好从门缝过去，青蛙已经抱到街面上去了。',{
      board:'老带子回放',tags:'庙会录像 录像回放 逆光社 竹圈 套圈 小板凳 画面边上 裁边 原带 旧录像',
      detail:'二〇一一年正月十五　侧面拍。画外喊归你了的时候，接蛙的两只手都在左边。右边门上夹着一条话筒线，有人把小凳子递进去。屋里那只手，腕子上套着一卷胶带。',links:[['tosAsk-8','拖了一年的事'],['tosRush-4','当年说剪掉就剪掉']]});
  framePost(A,'2018-02-20 17:54','我把左右手各拿一只杯子，站到镜子前面试。确实没法伸出手再拿张板凳。给那位领蛙的赔个不是。');
  framePost('小半卷','2018-02-20 18:17','门后边垂着一条长线。隔两帧抖一下，最后那一抖我听见了，哗啦一声。');
  framePost(B,'2018-02-20 18:29','哗啦是我爸在边上把一盒带子倒出来了。他急着看我给他拍的那段面。');
  framePost(C,'2018-02-20 19:47','能不能再给我看一眼底下那一面？我做出来那张，腿上没杠，翻过来才认得清。');
  framePost(B,'2018-02-20 20:52','画面到那儿没电了。你看底下那一小点亮，会不会是你说的那一半？');
  framePost(L,'2018-02-21 11:37','有人把这段发到台里来了。一号袋上过一回元宵节目。柜子现在只留个架子，我去问放器材的人。',[['tosMic-6','当年还写过一句领东西']]);
  framePost('','2018-02-21 14:12','我先把这几格留在桌上。往后再碰上门框，我绕过去拍一段，没准门里比门外有意思。');

  const tin=post('tosTin','radio',L,'2021-02-26 16:11','器材室的老铁柜搬开，出来一袋一号',
    '翻了几回，今天总算找对了。平时看见那张白纸都以为贴在墙上，柜子一走，纸也跟着走。揭起来一条布带，顺着捋下去，一只扁袋牢牢卡在柜背和旧展板之间。',{
      board:'台里旧物',tags:'元宵 器材室 一号袋 桌架 垫话筒 小凳子 领回 录音 旧器材',
      detail:'袋口夹着当年的清单。桌架一、线一、临借的垫脚一。垫脚没写归哪边，四只木头脚往里抱着一团线，底下粘了一片金色的东西。',links:[['tosFrame-6','当时只剩个空架子'],['tosMic-3','我从哪儿接过来的']]});
  tin(D,'2021-02-26 16:29','天哪，我找这张节目单的时候你们还让我摸摸柜顶。柜子后头有没一片粘在桌布上的芝麻？');
  tin(L,'2021-02-26 16:54','别找芝麻了。小木头上还缠着两根线，白的那根我当年以为是收耳机用的细绳。');
  tin(C,'2021-02-26 17:16','金色的那片有个凹口吧，像剪纸不小心多剪了一小刀。两边合起来还缺个触角。');
  tin(B,'2021-02-26 18:38','我要来认一认。翻了三箱我爸吃面才把你们几个翻出来，我也想看这张凳子有多小。');
  tin(A,'2021-02-26 19:24','我量线的时候红扣上一圈加一圈，结尾拿绿线补了一针。烦你把凳子留好，过年我让做它的去跟你合翅膀。');
  tin(L,'2021-02-26 19:50','绿的在。木头脚底短了一截，搁桌上有些斜。给你们留到下个年，我想在器材展放一个冬天，写清楚是谁的。');
  tin(A,'2021-02-26 20:11','好。写「绕线用，别摆到奖品里」。我自己认错也罢了，来参观的小孩一人要一张，我怎么做得出来。');
  tin(D,'2021-12-29 10:05','今天来一对爷孙。小朋友伸出两根手指头，坐在凳子上来回蹬腿，爷爷还替他扶着那个小靠背。');
  tin(C,'2021-12-29 10:26','它没有靠背。老爷子扶的是旁边那张说明纸吧。');

  const back=post('tosBack','radio',L,'2022-02-02 15:43','拜年去，衣服口袋里揣着一只板凳',
    '展板收起来了。今天去圈边红家，把借来的小凳子亲手交回去。她把那根白线从桌沿拉到门外，正好够到新贴的春联底下。凳子一翻，木梳背也跟着站起来了。',{
      board:'过年串门',tags:'春节 过年 归还 还凳子 掌心小板凳 话筒架 量地绳 竹圈',
      detail:'旧物出展交还。一号袋带回台里，垫脚一件还给竹圈摊。铁皮青蛙是那年送出去的奖品，小板凳用来绕量地绳，临时借去垫桌架。清单末尾原来少了一行字。',links:[['tosTin-7','摊主特意留的嘱咐'],['tosAsk','他俩哪位跟着孩子走了']]});
  back(C,'2022-02-02 15:49','我带着半只蝴蝶去的。尾巴上正正好好那一下，像小时候撕两半的纸。给它找只小鞋穿，就不晃了。');
  back(A,'2022-02-02 16:51','到我手上啦。包了半盘饺子才想起来，给送凳子的人一个也没留。现在回来成不成？');
  back(L,'2022-02-02 17:08','坐下看完两家人包饺子，刚在第三家吃了十五个。我口袋里那只橘子也送你了吧？');
  back(B,'2022-02-02 17:36','凳子能不能在下回出摊时借我拍一下？这次我架好机器，站着拍，不往鸭子上面搁。');
  back(A,'2022-02-02 17:53','你来，先给我打个样，看看要把胳膊伸多远。明年也不一定能收进镜头里。');
  back(N,'2022-02-02 20:15','替我爷爷问那只小的肯走路了没。他说他这张好用，坐上去了，路就自己跑到脚底下了。',[['cbxPlum','他叫我牵着坐的那一张']]);

  const windowPost=post('tosWindow','dv',B,'2022-02-15 20:31','拐角那摊的六样，柜台里面看得清吗',
    '从灯街西头往外拐，给圈边红架了半晚机器。隔着巷子数完三回桃子的人，来验验货。前面三件矮一点，后排得往上仰点头。我在白线后面蹲着，脚面上中了两只圈。',{
      board:'给守摊的看',tags:'网上庙会 录像 摆摊 套圈小游戏 竹圈 礼物 灯会 青蛙 小鼓 小马',
      detail:'摊在画外，原先那条街照旧三家。圈从白线这头出手，最后平放在地上，里边得装下整只底座。撞到又滑出来的不算。没套到的先留在这里，等会儿让你再试。',links:[['ltnWheel-8','她守着柜台数了三次'],['tosBack-4','年里约好来拍的'],['ltnMarket','地图画到棉袄那儿']]});
  windowPost(Sunny,'2022-02-15 20:39','看见了。鸭子杯能不能给我留一个？眼镜摘下来搁在它两只眼睛上，试试看。');
  windowPost(A,'2022-02-15 20:43','后排那只鱼也能戴，歪过头去尾巴会转。你要是真有空，我去替你守一刻钟？');
  windowPost(Sunny,'2022-02-15 20:58','快关店啦。你把扔圈那只手也拍进来好不好，想学怎么把它送得那么平。');
  windowPost(B,'2022-02-15 21:12','等我，下半截有。试拍从人肩膀上头看过去，能看见她先看哪只再拿圈。');
  windowPost('一寸光','2022-02-15 21:31','别拿我棚里那捆试，竹圈上糊过纸，飞出去像扇子，有一个还带着蒜芽。',[['ltnSock-8','小朋友今天才弯的']]);
  windowPost(A,'2022-02-16 09:18','拿我们这边缠着红线的。明年干脆准你隔着柜台扔，你把门口那一块地给我留着。');

  const start=post('tosStand','forum',A,'2023-08-17 18:04','拐角的竹圈摊 · 这回坐着也能套',
    '欠半片晴一个摊位。夏天没庙会，借电脑把正月的那床花布再摊一次。眼睛先挑中一样，胳膊再决定往哪送。地上那道白线，还是拿小板凳上的绳量的。',{
      board:'街坊帮忙',tags:'套圈 套圏 套卷 套全 套劵 套圈圈 套圈游戏 套圈小游戏 扔圈 投圈 竹圈 竹圈摊 庙会套圈 庙会街 套环 丢圈 抛圈 套竹圈 网上庙会 瞄准 蓄力 过年 套中 青蛙 小礼物 铁皮蛙',
      detail:'前排铁皮蛙、拨浪鼓、鸭子杯。后排小木马、红鱼风车、瓷兔灯。六只底座一样宽。竹圈落稳，整个底座都在里面就往兜里收。每样都能再摆一只。想带哪一件，收在手里去找守柜台的和留凳子的。',links:[['tosWindow','摊位那段录像'],['tosBack','量线的凳子怎么回来的'],['cbxRing-7','当年后排多一张凳子的那位'],['ltnWheel-8','数桃子数到第三回的那位']]});
  start(Sunny,'2023-08-17 18:09','我先守好柜台。跟前有块空地方，刚好能把一只小玩意儿放下来。');
  start(C,'2023-08-17 18:13','小凳子放人这边，别套它。给它补鞋的时候我量过了，两只凳子放进去都绰绰有余。');
  start(B,'2023-08-17 18:15','头一圈别忙着往远处扔。试试拿圈对着近处的，是不是刚够到。往重了送，圈就往后去了。');
  start('晚报体育组','2023-08-17 18:19','收摊能不能记得把小板凳拿走？今年我可不想再数一回腿了。');
  start(N,'2023-08-17 18:22','我给他递张纸，他每数一只脚我就拿铅笔画一杠。四道杠一个座，剩下的就是我自己的。');
  start(A,'2023-08-17 18:29','你帮我看着凳子，我给你留个花兜。里面先放一只圈，来不及玩拿回家慢慢试。');

  const ink='#23203d',purple='#45355b',plum='#69354e',berry='#9e3451',red='#d53e47',coral='#f87f60',pink='#ffc1b3',
    navy='#34497e',blue='#4779b5',sky='#8ed6e2',fog='#cceedf',cream='#fff3c8',white='#fffdf1',gold='#ffc441',
    lemon='#fff49b',tan='#e9a76b',brown='#784035',rust='#b46445',pine='#13514c',jade='#228a70',mint='#83cf98',leaf='#b4d348';
  const prizes=['铁皮蛙','拨浪鼓','鸭子杯','小木马','红鱼风车','瓷兔灯'];
  function lamp({box:b,dot:d},x,y){
    b(x-1,y-14,3,9,ink);b(x-5,y-11,11,4,brown);
    d(x,y,12,10,plum);d(x,y,11,9,red);d(x,y,8,9,coral);d(x,y,4,9,gold);
    b(x-1,y-8,3,15,lemon);b(x-5,y+8,11,4,ink);b(x-3,y+9,7,2,tan);
    for(let j=-2;j<=2;j+=2)b(x+j,y+12,1,7,red);
  }
  function stool(g,x,y,size,small){
    const {ctx,box:b,line:l,poly:p,dot:d}=g;
    ctx.save();ctx.translate(x,y);ctx.scale(size,size);
    for(let i of [2,23]){b(i,7,6,19,ink);b(i+1,7,4,18,rust);b(i+1,10,1,14,tan)}
    b(6,16,19,4,brown);b(8,16,15,2,tan);
    p(ink,[-1,5,5,0,34,0,32,9,-1,9]);p(tan,[1,5,6,1,32,1,30,6,1,6]);b(0,6,31,2,rust);
    l(9,3,22,3,cream);
    if(small){
      b(1,13,29,2,white);b(1,16,29,1,cream);b(1,18,29,1,white);
      d(5,16,3,3,berry);d(5,16,1,1,coral);l(2,17,-2,24,red,2);
    }else{b(3,13,4,2,ink);l(-3,9,4,19,cream,2);l(5,20,13,14,white,2)}
    ctx.restore();
  }
  function butterfly(g,x,y){
    const {dot:d,line:l}=g;
    for(const i of [-1,1]){
      d(x+5*i,y-4,5,5,brown);d(x+5*i,y-4,4,4,gold);d(x+4*i,y+3,4,4,brown);d(x+4*i,y+3,3,3,tan);
      l(x,y-3,x+4*i,y-10,plum);d(x+i*6,y-5,1,1,white);
    }
    l(x-1,y-5,x-1,y+5,brown,2);
  }
  function toy(g,i,x,y,scale=1){
    const {ctx,dot:d,box:b,line:l,poly:p}=g;
    ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(scale,scale);
    if(i===0){
      for(const a of [-1,1]){
        d(a*12,-6,7,5,ink);d(a*12,-6,5,4,jade);b(a*10-6,-3,12,3,pine);
        d(a*7,-22,6,7,ink);d(a*7,-22,5,6,mint);
      }
      d(0,-12,15,11,ink);d(0,-13,14,10,jade);d(0,-10,10,8,leaf);
      for(const a of [-1,1]){d(a*7,-22,4,5,white);d(a*7,-22,2,3,ink);b(a*7-1,-24,1,2,white)}
      l(-9,-14,0,-11,brown);l(0,-11,9,-14,brown);b(-2,-10,5,2,red);
      d(-11,-15,2,1,coral);d(11,-15,2,1,coral);b(-4,-6,9,2,lemon);
    }else if(i===1){
      b(-2,-15,5,15,ink);b(-1,-14,3,13,tan);
      for(const a of [-1,1]){l(a*10,-21,a*17,-10,ink,2);d(a*17,-10,3,3,berry);d(a*17,-11,2,2,gold)}
      d(0,-22,14,14,ink);d(0,-22,13,13,red);d(0,-22,11,11,gold);d(0,-22,10,10,cream);
      d(0,-22,7,7,red);d(0,-22,5,5,cream);
      for(let n=0;n<4;n++)d([0,3,0,-3][n],[-25,-22,-19,-22][n],2,2,red);
      b(-6,-3,13,3,brown);b(-4,-3,9,1,gold);
    }else if(i===2){
      d(12,-13,8,9,ink);d(12,-13,6,7,gold);d(12,-13,4,5,brown);
      b(-13,-22,27,21,ink);b(-12,-22,24,20,gold);b(-10,-20,18,17,lemon);
      d(0,-23,14,4,ink);d(0,-23,12,3,cream);d(0,-23,10,2,brown);
      d(-11,-11,8,4,berry);d(-11,-12,7,3,coral);b(-18,-12,10,1,rust);
      d(-4,-17,2,2,ink);b(-5,-18,1,1,white);d(1,-10,3,2,coral);
      b(5,-20,2,9,white);b(-10,-3,21,2,rust);
    }else if(i===3){
      l(-15,-8,0,-3,ink,3);l(0,-3,16,-8,ink,3);l(-14,-8,0,-4,gold);l(0,-4,14,-8,gold);
      b(-9,-17,5,11,brown);b(6,-17,5,11,brown);b(-15,-22,25,10,ink);b(-14,-21,22,8,tan);
      p(brown,[2,-17,3,-29,12,-37,14,-30,21,-23,18,-18,9,-21,10,-14]);
      p(tan,[4,-18,5,-28,12,-34,13,-29,19,-23,17,-20,9,-23,8,-15]);d(12,-27,2,2,ink);
      b(-10,-23,11,8,red);b(-8,-22,6,3,gold);l(-14,-21,-20,-15,brown,3);
      l(-18,-16,-16,-12,brown,2);
    }else if(i===4){
      b(-1,-22,4,21,brown);b(0,-20,1,18,cream);b(-8,-3,17,3,rust);
      p(ink,[-19,-29,-5,-22,-19,-12]);p(gold,[-18,-27,-7,-22,-18,-15]);
      d(2,-21,15,10,ink);d(2,-21,14,9,red);d(5,-19,10,6,coral);
      d(10,-23,4,4,white);d(11,-23,2,2,ink);
      for(const a of [-1,1]){
        p(gold,[-4,-21,-4+a*8,-21-a*15,-7+a*2,-21-a*14]);
        p(lemon,[-4,-21,-4+a*13,-21+a*3,-4+a*11,-21+a*9]);
      }
      d(-4,-21,3,3,plum);d(-4,-21,2,2,cream);
    }else{
      for(const a of [-1,1]){
        d(a*6,-29,5,10,ink);d(a*6,-29,4,9,cream);d(a*6,-29,2,7,pink);
      }
      d(0,-15,14,13,ink);d(0,-15,13,12,white);d(0,-12,11,9,lemon);b(-11,-5,23,5,berry);b(-9,-4,19,2,gold);
      for(const a of [-1,1]){d(a*6,-17,2,2,ink);d(a*9,-12,2,2,pink)}
      b(-1,-14,3,2,red);l(0,-11,2,-10,brown);l(0,-11,-2,-10,brown);
    }
    ctx.restore();
  }
  const portraits=[
    ({dot:d,line:l})=>{d(16,16,14,14,brown);d(16,16,13,13,gold);d(16,16,10,10,navy);l(7,5,3,14,red,4);l(5,9,9,12,pink)},
    g=>toy(g,0,16,28,.82),
    ({box:b,poly:p,dot:d,line:l})=>{
      p(plum,[6,7,26,7,30,25,24,29,7,29,2,24]);p(red,[7,9,25,9,28,24,23,27,8,27,4,23]);
      for(let i=0;i<3;i++){d(i*7+9,18+(i%2)*4,3,3,pink);d(i*7+9,18+(i%2)*4,1,1,gold)}
      l(8,7,23,7,ink,2);d(12,5,3,3,red);d(20,5,3,3,red);
    },
    g=>toy(g,2,15,27,.76),
    ({box:b,line:l,dot:d})=>{
      b(5,2,22,29,ink);b(7,4,18,26,sky);b(8,6,10,25,brown);l(18,6,18,30,tan);d(15,18,1,1,gold);
      for(const x of [2,22])for(const y of [6,23])b(x,y,8,2,white);
    },
    ({box:b,dot:d})=>{
      b(2,5,28,22,ink);b(4,8,24,15,blue);b(5,21,22,4,cream);
      for(const x of [9,22]){d(x,13,5,5,ink);d(x,13,3,3,cream);d(x,13,1,1,navy)}
      b(2,17,28,4,gold);for(let i=3;i<30;i+=4)b(i,17,1,2,brown);
    },
    ({box:b,line:l})=>{b(3,5,26,10,brown);b(4,7,24,5,tan);for(const x of [7,20]){b(x,13,4,15,brown);l(x+1,13,x+1,26,tan)}},
    g=>stool(g,2,4,.85,true),
    g=>{g.box(13,2,8,24,brown);g.box(14,2,4,25,tan);g.box(8,20,18,9,ink);g.box(10,19,15,8,red);g.box(11,18,13,3,cream);g.box(8,24,14,3,coral)}
  ];
  [A,B,C].forEach((n,i)=>Q.people[n].avatars.forEach((label,j)=>Q.portrait(label.slice(5),portraits[i*3+j])));
  function photoArt(g){
    const {box:b,line:l,dot:d}=g;
    b(0,0,302,136,cream);
    for(let n=0;n<12;n++)b(0,n*14,302,1,tan);
    b(17,5,126,122,purple);b(15,3,126,122,white);b(20,8,116,108,sky);
    b(20,68,116,48,blue);
    stool(g,34,39,2.7,false);stool(g,58,17,1,true);
    b(46,11,20,4,pink);b(91,11,23,4,pink);
    b(152,13,137,116,brown);b(150,11,137,116,white);b(155,16,127,103,rust);
    for(let j=0;j<6;j++){b(155,22+j*18,127,1,tan);b(180+j*5,27+j*18,33,1,brown)}
    b(164,22,37,26,cream);butterfly(g,183,36);b(186,23,14,21,cream);
    stool(g,180,47,2.45,true);
    l(177,104,158,113,red,3);d(164,111,4,4,berry);b(216,8,29,8,pink);
  }
  Q.covers.tosPhoto=()=>Q.coverCanvas('data-tos="photo"',302,136);

  const W=360,H=213,outer=.225,foot=.105;
  // 水平面用米，竖直方向向上。先算离手到触地的时间，着地后再把竹圈投到摊布上。
  function shot(aim,power){
    const theta=aim*Math.PI/180,speed=3.25+power*.0215,up=speed*Math.sin(.6);
    const time=(up+Math.sqrt(up*up+2*9.81*.15))/9.81,r=speed*Math.cos(.6)*time;
    return {aim,power,time,up,x:Math.sin(theta)*r,z:Math.cos(theta)*r};
  }
  const marks=prizes.map((name,i)=>({...shot((i%3-1)*24,i<3?30:75),i,name}));
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
  function settle(r){
    const near=marks.reduce((m,k)=>distance(r,k)<distance(r,m)?k:m);
    const gap=distance(r,near),won=gap+foot<=outer,edge=!won&&gap<outer+foot;
    const slip=edge?(outer+foot+.018)/gap:1;
    return {x:near.x+(r.x-near.x)*slip,z:near.z+(r.z-near.z)*slip,near,edge,won};
  }
  function project(x,z,h=0){
    const factor=1/(1+.16*z),y=282-z*104/(1+.136*z);
    return [Math.round(180+156*x*factor),Math.round((y>189?189+(y-189)*.23:y)-152*h*factor)];
  }
  function backdrop(g){
    const {box:b,poly:p,line:l,dot:d,grad,wire}=g;
    grad(0,94,'#292759','#675196','#ef8e86');
    d(265,34,16,16,lemon);d(265,34,14,14,cream);
    for(let i=0;i<16;i++){
      const x=i*24,y=40+i*19%24;
      b(x,y,25,48,purple);b(x-1,y,27,2,ink);
      for(let j=0;j<3;j++)b(x+3+j*7,y+4,3,6,(i+j)%3===0?gold:blue);
    }
    wire(0,17,172,18,19,ink);wire(172,18,359,5,24,ink);
    for(const [x,y] of [[24,35],[99,41],[170,31],[231,38],[323,28]])lamp(g,x,y);
    b(0,0,W,8,plum);
    for(let j=0;j<18;j++){
      const x=j*20,y=j%2===0?red:gold;
      d(x+10,9,10,8,ink);d(x+10,8,9,7,y);b(x+1,1,19,8,y);b(x+4,1,4,8,j%2===0?coral:lemon);
    }
    for(const x of [4,347]){b(x,3,9,110,ink);b(x+1,4,6,108,rust);b(x+1,4,2,108,tan)}
    for(let j=0;j<23;j++){const x=j*16;b(x,62,13,20,brown);b(x+2,62,9,20,rust);b(x,63,13,2,tan)}
    b(0,74,W,139,ink);p(jade,[14,75,346,75,367,204,-7,204]);
    p(pine,[20,79,340,79,365,197,-5,197]);
    for(let j=0;j<10;j++){
      const y=82+j*12;
      b(17-j*2,y,326+j*4,1,'#296363');
      for(let n=0;n<11;n++){
        const x=19+n*32+(j%2)*16;
        if(x<344)g.star(x,y+5,j%3===0?mint:'#408477',1);
      }
    }
    b(0,186,W,3,gold);b(0,195,W,2,lemon);b(0,198,W,15,brown);b(0,199,W,3,tan);
    for(let x=2;x<W;x+=13)b(x,191,7,1,coral);
    l(21,205,339,205,white,2);
    for(const x of [26,335])d(x,205,3,3,red);
    stool(g,7,183,.92,true);
    for(let i of [4,2,0]){b(312+i,193-i,34,11,plum);b(313+i,194-i,32,9,pink);b(316+i,198-i,11,2,red)}
  }
  let stand;
  function arc(g,obj,rad,from,to,color,width,spin=0,lean=0,lash=false){
    let last=null;
    for(let n=0;n<=32;n++){
      const a=from+(to-from)*n/32;
      const next=project(obj.x+rad*Math.cos(a),obj.z+rad*Math.sin(a),obj.h+lean*Math.cos(a+spin));
      if(last&&(!lash||n%4!==3))g.line(...last,...next,color,width);
      last=next;
    }
  }
  function rim(g,f,front){
    const m=front?Math.PI:0;
    if(f.preview){
      arc(g,f,outer,m,m+Math.PI,f.win?lemon:cream,1,0,0,true);return;
    }
    const spin=f.spin||0,lean=f.lean||0;
    arc(g,f,outer,m,m+Math.PI,ink,4,spin,lean);
    arc(g,f,outer,m,m+Math.PI,gold,3,spin,lean);
    arc(g,f,outer,m,m+Math.PI,lemon,1,spin,lean);
    for(let n=0;n<3;n++){
      const angle=(spin+n*2*Math.PI/3)%(2*Math.PI);
      if(angle>=m&&angle<m+Math.PI)arc(g,f,outer,angle,angle+.28,red,3,spin,lean);
    }
  }
  function flight(r,t){
    const final=settle(r);
    if(t<=1){
      const h=Math.max(0,.15+r.up*t*r.time-4.905*(t*r.time)**2);
      return {x:r.x*t,z:r.z*t,h,spin:t*12,lean:.035*Math.sin(t*6)};
    }
    const u=Math.min(1,(t-1)*3),slow=u*(2-u);
    return {x:r.x+(final.x-r.x)*slow,z:r.z+(final.z-r.z)*slow,
      h:(final.edge?.14:.036)*4*u*(1-u),spin:12+.3*slow,lean:.025*Math.sin(u*2*Math.PI)};
  }
  function field(g,s,phase=-1){
    if(!stand){stand=art(null,W,H);backdrop(stand)}
    g.ctx.drawImage(stand.c,0,0);
    const r=shot(s.aim,s.power),hit=settle(r),preview=phase<0;
    const f=preview?{x:r.x,z:r.z,h:0,preview:true,win:hit.won}:flight(r,phase);
    if(!S.guest){
      if(preview){
        const a=project(0,0),z=project(r.x,r.z);
        for(let n=0;n<16;n++){
          const t=n/16;g.box(a[0]+(z[0]-a[0])*t,a[1]+(z[1]-a[1])*t,2,2,lemon);
        }
        const [u,v]=z;
        g.line(u-3,v,u+3,v,white);g.line(u,v-3,u,v+3,white);
      }else arc(g,{...f,h:0},outer,0,6.28,pine,3);
      if(preview||f.h<=.09)rim(g,f,false);
    }
    for(const k of [3,4,5,0,1,2]){
      const p=marks[k],[x,y]=project(p.x,p.z),scale=k<3?1.08:.91;
      const q=Math.round(foot*156/(1+.16*p.z));
      g.dot(x,y+2,q+3,6,ink);g.dot(x,y,q,5,red);g.dot(x,y-2,q,4,tan);
      toy(g,k,x,y-1,scale);
      if(s.won.includes(k)){g.dot(x+16,y-3,5,5,ink);g.star(x+16,y-3,lemon,3)}
    }
    if(!S.guest){
      if(!preview&&f.h>.09)rim(g,f,false);
      rim(g,f,true);
    }
  }
  function giftArt(g,n){
    const {box:b,line:l,dot:d}=g;
    b(0,0,171,100,white);b(3,3,165,94,pink);
    for(let j=0;j<5;j++)for(let k=0;k<9;k++){
      const x=11+k*18+(j%2)*7,y=12+j*18;
      d(x-3,y,3,2,coral);d(x+3,y,3,2,coral);d(x,y+3,2,3,red);d(x,y-3,2,3,red);d(x,y,1,1,lemon);
    }
    b(14,8,143,83,plum);b(15,9,141,81,cream);b(19,13,133,73,rust);b(20,14,131,71,white);
    d(83,76,40,6,tan);d(83,76,36,5,cream);toy(g,n,83,76,1.58);
    for(const [x,y] of [[36,30],[125,58],[111,21]])g.star(x,y,gold,3);
    l(13,15,26,7,berry,3);l(141,92,157,83,berry,3);
  }

  const valid=n=>Number.isInteger(n)&&n>=0&&n<prizes.length;
  const known=t=>Array.isArray(t?.won)?[...new Set(t.won.filter(valid))]:[];
  const earned=t=>known(t.tos).length>0;
  const bounded=(n,min,max,fallback)=>Number.isInteger(n)&&n>=min&&n<=max?n:fallback;
  function read(){
    const t=!S.guest&&S.tasks.tos||{},won=known(t);
    return {aim:bounded(t.aim,-30,30,-9),power:bounded(t.power,0,100,18),target:valid(t.target)?t.target:-1,
      won,days:Q.postDays(t.days,won),bag:won.includes(t.bag)?t.bag:won[0]??-1,landed:t.landed===true,tries:bounded(t.tries,0,99999,0)};
  }
  const figure=(what,w,h,alt)=>'<canvas width="'+w+'" height="'+h+'" data-tos="'+what+'" role="img" aria-label="'+esc(alt)+'"></canvas>';
  function draw(c,s){
    const g=art(c,c.width,c.height),kind=c.dataset.tos;
    if(kind==='court')field(g,s,s.landed?2:-1);
    else if(kind==='photo')photoArt(g);
    else if(kind==='gift'&&valid(s.bag))giftArt(g,s.bag);
  }
  const ribbon=(a,b)=>'<div class="tosBar"><b>'+a+'</b><span>'+b+'</span></div>';
  const bearing=x=>x===0?'正中':(x<0?'左 ':'右 ')+Math.abs(x)+'°';
  const rowName=i=>['左','中','右'][i%3]+(i<3?'前':'后');
  const bagName=s=>valid(s.bag)?prizes[s.bag]:'空着';
  const prizePic=s=>figure('gift',171,100,'花兜里带着一件'+bagName(s)+'。');
  const courtText=s=>'左、中、右三列。近处是铁皮蛙、拨浪鼓、鸭子杯，远处有小木马、红鱼风车、瓷兔灯。'+
    (S.guest?'':'现在朝'+bearing(s.aim)+'，力气'+s.power+'。');
  function feedback(s){
    const r=shot(s.aim,s.power),hit=settle(r);
    if(s.landed&&hit.won)return '套住了！'+hit.near.name+'装进了花兜。还能接着扔，重样的给下一位留着。';
    if(!s.landed&&hit.won)return '虚圈对着'+hit.near.name+'的底座。试试按「照此投圈」。';
    const near=valid(s.target)?marks[s.target]:hit.near;
    const da=near.aim-s.aim,dp=near.power-s.power;
    const clues=[Math.abs(da)>2?(da<0?'往左':'往右'):'',Math.abs(dp)>4?(dp<0?'力气收一点':'再多用点劲'):''].filter(Boolean);
    const note=s.landed?(hit.edge?'擦到'+hit.near.name+'的底座，滑出来了。':'这一圈落空了。'):'';
    return note+'想要'+near.name+'，'+(clues.join('，')||'再挪一点，圈口得把底座全让进去')+'。';
  }
  const rack=(s,near)=>'<div class="tosRack">'+(near?[0,1,2]:[3,4,5]).map(n=>
    b('tosAim',prizes[n],n,'tool','aria-pressed="'+(s.target===n)+'" aria-label="'+rowName(n)+'，瞄向'+prizes[n]+'"')).join('')+'</div>';
  const slider=(kind,label,val,min,max,caption)=>'<label class="tosSlide"><span>'+label+' <b data-tos-label="'+kind+'">'+caption+'</b></span>'+
    '<input type="range" data-tos-knob="'+kind+'" aria-label="'+label+'" min="'+min+'" max="'+max+'" step="1" value="'+val+'" aria-valuetext="'+caption+'"></label>';
  function basket(s){
    if(!valid(s.bag))return '<div class="tosEmpty">花兜还空着。圈管够，想扔几回都行。</div>';
    return '<aside class="tosBasket">'+prizePic(s)+'<div><b>花兜 · '+s.won.length+' / 6　带着'+bagName(s)+'</b>'+
      '<div class="tosPicks">'+s.won.map(n=>b('tosBag',prizes[n],n,'tool','aria-pressed="'+(s.bag===n)+'"')).join('')+'</div>'+
      '<div class="tosPicks">'+a('cbxRing-7','带给数凳子的人')+a('ltnWheel-8','摆到半片晴的柜台')+'</div></div></aside>';
  }
  function stage(s){
    const court=figure('court',W,H,courtText(s));
    if(S.guest)return '<section class="tosGame">'+ribbon('灯街 · 拐角套圈','庙会摊位留影')+court+
      '<p>游客可翻录像和留言。投圈、装礼物留给值班的街坊。</p></section>';
    return '<section class="tosGame" aria-label="拐角竹圈摊">'+ribbon('灯街 · 拐角套圈','投过 '+s.tries+' 圈　／　花兜 '+s.won.length+' 件')+
      '<div class="tosFelt">'+court+'<div class="tosMeter" aria-hidden="true"><span>前排</span><span>后排</span><i></i></div></div><div class="tosPad">'+
      '<div class="tosThrows">'+b('tosHold','按住蓄力，松开扔','','tool','aria-describedby="tosHelp"')+
      b('tosThrow','照此投圈','','primary','aria-describedby="tosHelp"')+'</div>'+
      '<div class="tosHint" role="status">'+esc(feedback(s))+'</div>'+
      '<div class="tosDials">'+slider('aim','方向',s.aim,-30,30,bearing(s.aim))+
      slider('power','力气',s.power,0,100,s.power+' 格')+'</div>'+
      '<div class="tosPicks">'+b('tosSet','前排力气',30)+b('tosSet','后排力气',75)+b('tosReset','重新瞄准')+'</div>'+
      '<div class="tosAimBox"><small>点图里的小物或挑名字瞄准，远近靠力气。</small>'+rack(s,false)+rack(s,true)+'</div>'+
      '<small id="tosHelp">不赶时间也能玩。用方向键调好两条滑杆，点「照此投圈」。按住蓄力时，按 Esc 可收手。</small>'+
      basket(s)+'</div></section>';
  }
  const counter=[
    '半片晴　「给它配了副镜架。上好弦，蹬一下，架子先到了对面柜上，我追了半条柜台。」',
    '半片晴　「这面小鼓好。我往门边摆好，风一过，远比原来的门铃好听。」',
    '半片晴　「果然装得下。我拿来半副眼镜，它一口咬着一条腿。镜布也给它搭了条围巾。」',
    '半片晴　「小木马正对着灯那头。一有桃子转过来，它就低一下头。你说是不是跟我饿到一处去了。」',
    '半片晴　「红鱼的尾巴对着小风扇。我给它架了副细腿的，没等人戴好，鱼自己转了半个圈。」',
    '半片晴　「我把大灯关了一下，兔子马上替我把门口最后一级台阶照亮了。它上班比我早。」'
  ];
  const bench=[
    '我只顾点板凳的腿，青蛙一蹦，四条也跟着算上了。',
    '这回数一张摇一下鼓。鼓响到第三声，原来我没挪脚，同一张数了三回。',
    '鸭嘴里夹张号纸，今天排到第几位，就把它递给谁。',
    '先把你的木马抱起来。四只木头脚挤在这儿，我差点又算多一张。',
    '风车一转，后排还没看完电影的也全扭过头来了。等换卷我可得借一下。',
    '请它坐到最后头，正好灯一亮，我就知道这一排数到头了。'
  ];
  function oldNews(id,s){
    const item=bagName(s);
    const reply={
      'cbxRing-7':'晚报体育组　「收到'+item+'。'+bench[s.bag]+'当年多收的那张是话梅核垫脚的，别再拿掌心里那一张替我凑数。」',
      'ltnWheel-8':counter[s.bag],
      'tosAsk-6':'圈边红　「欠领青蛙的人一句对不起。那张小凳子从来只绕线，借给话筒垫了脚。年里收回来，我在奖架边上贴了六张小画。刚有人拿走'+item+'，我又补上了一只。」',
      'tosRush-1':'兜风鸭　「又去拍一趟。开头那只杯子先拿开，等你圈到'+item+'才推近。后头还拍了半扇门，谁来要整段都有。」',
      'tosPhoto-2':'木梳背　「量好线，接上半只金蝴蝶，给短了的那条腿穿只鞋。拍'+item+'那会儿，我拿两根指头在凳子上走了几步，稳当。」'
    }[id];
    return '<aside class="tosEcho">'+prizePic(s)+'<div><b>'+Q.postDate(s.days[s.bag])+'　拐角摊收到一只花兜</b><p>'+esc(reply)+'</p>'+
      a('tosStand','回去再套一只')+'</div></aside>';
  }
  function block(r){
    if(r.id==='tosPhoto')return '<figure class="tosPhoto">'+figure('photo',302,136,'一杠大凳上摆着一张梳背做的小凳。右边缠了白线，扣是红的。')+
      '<figcaption>2009.02.07　／　左边看大小，右边看红扣和留下来的半只金蝴蝶。</figcaption></figure>';
    if(r.id==='tosStand')return stage(read());
    if(['cbxRing-7','ltnWheel-8','tosAsk-6','tosRush-1','tosPhoto-2'].includes(r.id)){
      const s=read();if(valid(s.bag))return oldNews(r.id,s);
    }
    return '';
  }

  let active=null;
  const ready=root=>!S.guest&&!S.hidden&&here().id==='tosStand'&&root?.isConnected;
  function stop(){
    if(!active)return;
    cancelAnimationFrame(active.raf);active=null;
  }
  function canvas(root){return root.querySelector('[data-tos=court]')}
  function redraw(root,s,phase=-1){
    const c=canvas(root);field(art(c,W,H),s,phase);
    c.setAttribute('aria-label',courtText(s));
  }
  function labels(root,s){
    root.querySelector('.tosMeter i').style.left=s.power+'%';
    for(const key of ['aim','power']){
      const bar=root.querySelector('[data-tos-knob='+key+']'),desc=key==='aim'?bearing(s.aim):s.power+' 格';
      bar.value=String(s[key]);bar.setAttribute('aria-valuetext',desc);
      root.querySelector('[data-tos-label='+key+']').textContent=desc;
    }
    for(const btn of root.querySelectorAll('[data-act=tosAim]'))btn.setAttribute('aria-pressed',String(+btn.dataset.val===s.target));
  }
  function edit(root,s,tip=''){
    s.landed=false;S.tasks.tos=s;
    labels(root,s);redraw(root,s);
    root.querySelector('.tosHint').textContent=tip||feedback(s);
    persist();
  }
  function focusOn(key,n=''){
    const root=paper.querySelector('.tosGame');
    const btn=root?.querySelector('[data-act="tos'+key+'"][data-val="'+n+'"]');
    if(!btn)return;
    btn.focus({preventScroll:true});
    const r=paper.getBoundingClientRect(),q=btn.getBoundingClientRect();
    if(q.bottom>r.bottom||q.top<r.top)btn.scrollIntoView({block:'nearest',inline:'nearest'});
    const tip=root.querySelector('.tosHint');
    if(tip.getBoundingClientRect().top<r.top||tip.getBoundingClientRect().bottom>r.bottom)notify(tip.textContent);
  }
  function viewThrow(root){
    const view=paper.getBoundingClientRect(),top=canvas(root).getBoundingClientRect().top;
    const end=root.querySelector('.tosHint').getBoundingClientRect().bottom;
    const delta=Math.max(top-view.top-4,end-view.bottom+4);
    if(top<view.top||end>view.bottom)paper.scrollTop+=delta;
  }
  function launch(root,s,origin){
    if(!ready(root)||active)return;
    viewThrow(root);
    const k=shot(s.aim,s.power),final=settle(k);
    s.landed=true;s.tries=Math.min(99999,s.tries+1);
    if(final.won){
      if(!s.won.includes(final.near.i)){
        s.won.push(final.near.i);s.days[final.near.i]=Q.playerDay();
      }
      s.bag=final.near.i;
    }
    // 松手即把结果存好。看落点时切标签、刷新或关动画，不会吞掉已经套中的一只。
    S.tasks.tos=s;persist();
    const finish=()=>{
      stop();
      if(!ready(root))return;
      refresh();focusOn(origin);
    };
    if(S.quiet||reduce||document.hidden){finish();return}
    const start=performance.now(),run={kind:'flight',root,raf:0};
    active=run;
    root.classList.add('tosFlying');
    root.querySelector('.tosHint').textContent='圈出手了，看它落稳……';
    const tick=now=>{
      if(active!==run)return;
      const t=(now-start)/(1000*k.time);
      if(!ready(root)||document.hidden||S.quiet||t>=4/3){finish();return}
      redraw(root,s,t);run.raf=requestAnimationFrame(tick);
    };
    run.raf=requestAnimationFrame(tick);
  }
  function pick(root,s,n){
    s.aim=marks[n].aim;s.target=n;edit(root,s);
  }
  function begin(root,button,token){
    if(active||!ready(root))return;
    const state=read(),start=performance.now(),run={kind:'charge',root,token,state,start,raf:0};
    active=run;
    root.classList.add('tosCharging');button.textContent='松开就扔';
    root.querySelector('.tosHint').textContent='松开就扔。错过了再等一趟，按 Esc 收手。';
    viewThrow(root);
    const loop=now=>{
      if(active!==run)return;
      if(!ready(root)||document.hidden){release(root,true);return}
      const value=charge(now-start);
      if(state.power!==value||state.landed){
        state.power=value;state.landed=false;labels(root,state);redraw(root,state);
      }
      run.raf=requestAnimationFrame(loop);
    };
    loop(start);
  }
  function charge(elapsed){
    const pos=(elapsed/19)%200;
    return Math.round(pos<100?pos:200-pos);
  }
  function release(root,cancel=false){
    const run=active;
    if(run?.kind!=='charge'||run.root!==root)return;
    stop();
    root.classList.remove('tosCharging');
    root.querySelector('[data-act=tosHold]').textContent='按住蓄力，松开扔';
    if(!ready(root))return;
    if(cancel){
      const s=read();labels(root,s);redraw(root,s,s.landed?2:-1);
      root.querySelector('.tosHint').textContent='收回竹圈了。力气和方向都留在刚才的位置。';return;
    }
    run.state.power=charge(performance.now()-run.start);
    labels(root,run.state);
    launch(root,run.state,'Hold');
  }
  function controls(root){
    const button=root.querySelector('[data-act=tosHold]');
    if(!button)return;
    for(const bar of root.querySelectorAll('[data-tos-knob]')){
      bar.addEventListener('input',()=>{
        const s=read();if(active||!ready(root)){labels(root,s);return}
        s[bar.dataset.tosKnob]=Number(bar.value);
        edit(root,s);
      });
    }
    const c=canvas(root);
    c.addEventListener('click',e=>{
      if(active||!ready(root))return;
      const rect=c.getBoundingClientRect();
      const x=W*(e.clientX-rect.left)/rect.width,y=H*(e.clientY-rect.top)/rect.height;
      const dist=p=>{const [u,v]=project(p.x,p.z);return Math.hypot(x-u,y-v+16)};
      const nearest=marks.reduce((a,b)=>dist(a)<dist(b)?a:b);
      if(dist(nearest)<35)pick(root,read(),nearest.i);
    });
    Q.dragSurface(button);
    button.addEventListener('pointerdown',e=>{
      if(e.button!==0||!e.isPrimary||active||!ready(root))return;
      button.setPointerCapture(e.pointerId);button.focus({preventScroll:true});begin(root,button,e.pointerId);
    });
    button.addEventListener('pointerup',e=>{
      if(active?.token===e.pointerId)release(root);
    });
    for(const type of ['pointercancel','lostpointercapture'])button.addEventListener(type,e=>{
      if(active?.token===e.pointerId)release(root,true);
    });
    button.addEventListener('contextmenu',e=>e.preventDefault());
    button.addEventListener('keydown',e=>{
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();release(root,true);return}
      if(![' ','Enter'].includes(e.key))return;
      e.preventDefault();if(!e.repeat)begin(root,button,e.key);
    });
    button.addEventListener('keyup',e=>{
      if(active?.token===e.key){e.preventDefault();release(root)}
    });
    button.addEventListener('blur',()=>release(root,true));
    button.addEventListener('click',e=>{
      if(!e.detail&&!active&&ready(root))launch(root,read(),'Hold');
    });
  }
  function action(key,value){
    if(!key.startsWith('tos'))return false;
    const root=paper.querySelector('.tosGame');
    if(!ready(root)||active||key==='tosHold')return true;
    const k=key.slice(3),s=read(),n=Number(value);
    if(k==='Throw'){launch(root,s,'Throw');return true}
    if(k==='Set'&&[30,75].includes(n)){
      s.power=n;edit(root,s);
    }else if(k==='Aim'&&valid(n))pick(root,s,n);
    else if(k==='Reset'){
      s.aim=-9;s.power=18;s.target=-1;
      edit(root,s,'手里的圈回到起点。花兜里的东西照旧留着。');
    }else if(k==='Bag'&&s.won.includes(n)){
      s.bag=n;S.tasks.tos=s;refresh();focusOn(k,n);
      notify('带好了'+bagName(s)+'，回原帖就能看见。');return true;
    }else return true;
    const hint=root.querySelector('.tosHint'),viewport=paper.getBoundingClientRect();
    if(hint.getBoundingClientRect().top<viewport.top)notify(hint.textContent);
    return true;
  }
  Q.echoPlace(A,earned,'tosAsk-6','摊主还了领蛙的小孩一句话');
  Q.echoPlace(B,earned,'tosRush-1','兜风鸭留了完整一段录像');
  Q.echoPlace(C,earned,'tosPhoto-2','凳子的四只脚都能着地了');
  Q.echoPlace('晚报体育组',earned,'cbxRing-7','后排点凳子，又多了一件小东西');
  Q.echoPlace(Sunny,earned,'ltnWheel-8','隔着巷子的柜台上收到了礼物');
  Q.modules.push({action,block,leave:stop,hydrate(el){
    const all=el.querySelectorAll('canvas[data-tos]');
    if(!all.length)return;
    const s=read();
    for(const c of all)draw(c,s);
    const root=el.querySelector('.tosGame');
    if(root&&!S.guest)controls(root);
  }});
})();
