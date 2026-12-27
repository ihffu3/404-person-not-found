// 站前发廊。样辫、真辫和画给街坊试的发样，分开放。
(() => {
  'use strict';
  const A='海鸥夹',B='小燕尾',C='折页扇',D='一角五',E='梧桐哨',F='鱼骨梳',G='推子响',
    H='电波糖',I='小光圈',J='七粒豆',K='冰柜勺',L='小半卷',M='雨檐',N='向晚',
    O='小票背面',P='海螺耳',R='蓝围脖',MapFan='卷边地图',T='窗帘扣';
  function entry(id,site,author,at,title,text,opts){
    Q.page(id,site,title,author,at,text,opts);
    return (who,time,line,links=[])=>Q.reply(id,who||author,time,line,{links})
  }
  const add=(from,to,title)=>(Q.more[from]??=[]).push([to,title]);
  add('trnFare-3','hctFare','阿姨那晚给他爸理发，站前有人记得怎么围布');
  add('crnFair-7','hctPart','哪位客人睡醒以后压了个中分');
  add('dv','hctShop','街角理发 · 看完小片，给街坊换个发型');

  Q.people[A]={id:'hctClip',ico:'star',sig:'先在镜子上比一比，点头了我才动手。',online:'卷门落到最后一格，洗完手',
    hobby:'在站前开小理发间，从旧杂志剪小图钉到镜子旁边',friends:[F,G,B,C],
    avatars:['2014 白瓷碗盛两只夹','2017 蓝围布搭上椅背','2021 小剪子张开翅膀']};
  Q.people[B]={id:'hctTail',ico:'ship',sig:'说完一声大家好，台下就熟了。',online:'把明晚的名字念顺了再来',
    hobby:'给露天的小舞台报幕，收一切分成两个尖的小东西',friends:[A,C,H,J],
    avatars:['2014 两角翘起的纸签','2017 藏在蓝围布里的小燕子','2018 嘴边一支银话筒']};
  Q.people[C]={id:'hctFan',ico:'pc',sig:'先让我拍五秒钟空椅子。',online:'收了架子回到楼上',
    hobby:'拍街角小店，给收音筒缝毛套，学会单手开合扇子',friends:[A,B,I,L],
    avatars:['2014 两面不同色的折扇','2018 三脚架穿了白袜','2021 扇骨上的一格小片']};
  Q.doorbell.hctClip=['给你照照后脑勺。镜子里夹着一张小纸条，我伸手够不着，帮我把它揭下来吧。','背面也画了一只耳朵？',
    '对！那头是站在你身后的人看到的，这头给你自己照。画成一边，夹子老别错。','hctEar','另一只耳朵给谁留的'];
  Q.doorbell.hctTail=['我把你的脚印念出声来，后面有人跟着鼓了两下掌。','是谁在鼓掌？',
    '坐最后一排的那把扇子。一开一合，啪，啪。第三下我抢着报了一串名字，他没能插上嘴。','hctHost','那晚抢在前面的一句话'];
  Q.doorbell.hctFan=['轻点，脚边那袋子里都是剪下来的尾巴。挑一截看看？','能挑最长的吗？',
    '给。五秒半，椅子已经空了，围布还在摇。我拍空凳子有些年了，这一下最长。','hctMark','从空椅子开始看'];
  Q.echoPlace(A,t=>t.hct?.done,'trnFare-3','还一块围布，带一张新发样');
  Q.echoPlace(B,t=>t.hct?.done,'hctAsk','镜前多了一位刚理完发的街坊');
  Q.echoPlace(C,t=>t.hct?.done,'crnFair-7','把梳好的发样拿给卷毛看');

  const clip=entry('hctClip','home',A,'2014-02-17 15:08','搬到拐角第一天，最难摆的是等人的凳子',
    '一把能升高的放当中。剩下的放哪里，都有人被我晾着的围布盖住脸。把它挪到门外试试，鞋带还没系好，过来一只手递给我两张车票，问这班什么时候走。',{
      skin:'lotus',tags:'站前 街角 发廊 围布 站前理发 凳子 海鸥夹'});
  clip(D,'2014-02-17 15:20','怪不得我找不到你。卖票的那头也摆着两张一模一样的。');
  clip('','2014-02-17 15:32','给椅子系上围脖总能认出来吧。你爸爸来不来，我给他把靠门的留着。');
  clip(G,'2014-02-17 18:44','贴个小牌子写明白，免得下午来的人都在这儿等车。');
  clip(C,'2014-02-18 11:47','我等到车了。还买了两根香蕉，坐着看一位老师傅给自己修眉。');
  clip(B,'2014-02-18 12:15','香蕉皮在我手上。你连伞一起交给我的，你忘啦？');
  clip('','2017-03-24 09:13','站门口看了三年车，椅子脚先瘸了。今天上来两个人要给它拍个正脸。');
  clip('','2018-08-03 19:07','靠窗这把挪了半尺。照镜子的抬一抬眼睛，就知道候车亭里有没有空位。');
  clip('','2021-04-12 08:46','加了块坐垫。第一位坐下的人说像春天了，终于不用隔着半本电话簿剪头。');

  const tail=entry('hctTail','home',B,'2014-02-22 22:18','上台前，一行人名捏出了两个尖',
    '台下有个小孩盯着我手里那张纸，我心里发毛，越捏越狠。下台了他一把拉住我，姐姐，你折的那只燕子能给我吗？我翻翻纸背，居然有两个小尖。',{
      skin:'lemon',tags:'小燕尾 报幕 话筒 折纸 纸燕子'});
  tail(H,'2014-02-22 22:31','你捏纸的时候我听见了。沙沙沙，凑着那支笛子，像竹林。');
  tail('','2014-02-22 22:42','回家看了一眼，名单最后两位折进去了。我竟然是背出来的。');
  tail(C,'2014-02-23 11:04','我拍了那一场的结尾。最后有双手，从画面最底下伸出来比了个叉。');
  tail('','2014-02-23 11:15','那是燕子的尾巴。他两只手都比过，只有一边像。');
  tail(A,'2014-04-11 17:23','纸片上要是少个夹子，来我这儿取。剩一个尖的，夹住一个尖刚好。');
  tail('','2017-04-30 17:43','头一回要去站前报。正好穿上那件大领口衬衣，辫子放前面还是后面？');
  tail('','2018-08-04 10:20','今年不拿名单了。一个个都认识，谁先从幕布后面探头，先念谁。');
  tail('','2021-04-11 19:22','才知道小时候台上那块抬脚就磕着的木头，其实是给我垫高的。对不住，骂了你好多年。');

  const fan=entry('hctFan','home',C,'2014-03-01 13:35','拍扇子开一下，胳膊先酸了',
    '打算给街边几家小店拍点东西。不能在人家门口弄出大动静，拿外公那把折扇当板。往下一打，自己先眨眼。有没有谁能替我打一下，我站远点。',{
      skin:'pixel',tags:'折页扇 拍片 场记 打板 逆光社 小店'});
  fan(I,'2014-03-01 13:42','你站远了就看不见，拿我那把大的。开一下，画面能黑一半。');
  fan(A,'2014-03-01 13:59','别冲我碗里那堆头发扇。前天刮一阵风，半条街都以为杨絮来了。');
  fan(B,'2014-03-01 15:01','我来。两面都写了字，你要先打寿字还是先打福字？');
  fan('','2014-03-01 15:25','写寿的那面借我偷看日期，福字给看的人。没拿稳掉下去也别捡，等我喊停。');
  fan('','2017-03-24 21:17','又来拍椅子。扇面掉了一角，折起来别人都说像我的门牙。');
  fan(L,'2018-08-04 15:26','借我用一次？你那张画着个圈的单子也带上。想拍两条凑在一起的。');
  fan('','2018-08-04 16:03','一块来。我往扇骨上绑了根带子，这回不用你替我捡。');
  fan('','2021-04-12 22:55','修旧带子听到一声啪。我抬头找人，没看见，又退回去听了一遍。好像外公在屋里。');

  const fare=entry('hctFare','radio',D,'2014-04-11 16:50','站口给人理发，一块布围过两张椅子',
    '我爸那天在家坐着，进站口的阿姨要调走了，来接班还给他理了一次发。我妈一边缝票夹，一边往里收桌布，后来发现，阿姨给我爸围的就是刚收走的那块布。',{
      board:'老街慢话',tags:'阿姨 站前 票夹 围布 桌布 理发 接班',
      links:[['trnFare-3','调去山里以前的那天'],['hctClip','拐角能候车的凳子']]});
  fare(T,'2014-04-11 17:02','蓝格子的吗？我还问你们要过带子。');
  fare('','2014-04-11 17:11','带子归票夹，桌布是白底子。我爸说拿下来自己还挺白，一低头，底下全是黑的。');
  fare(A,'2014-04-11 17:19','大桌布用得顺手。我刚学那会儿有人把两张椅子并上，一张坐人，一张放胳膊。');
  fare(G,'2014-04-11 18:07','坐人那张往上垫，搁手那张怎么跟着走？');
  fare(A,'2014-04-11 18:15','搁手的是我的。我矮，脚够不着底下的杆，得借它往上一撑。');
  fare(C,'2014-04-11 19:54','我带了一把折凳，明天送过去。你帮我看看四只脚哪个矮。');
  fare(F,'2014-04-12 08:33','找我爸。他把地砖上的线都当尺使，学徒站歪一点都看得见。');
  fare('','2014-04-12 11:28','布找到了，我妈已经裁成两块。桌上那块缺一角，锅盖上那块还有个绣的八。');

  const sample=entry('hctSample','pic',A,'2014-09-06 13:52','买了十根一样长的线，回来只剩九种长短',
    '拐角那面镜子右手边缺个能让人比划的。杂志里的姑娘脖子长，我把照片举到客人跟前，她还得把下巴往上抬。换粗毛线试试，先给您搭肩膀上。',{
      board:'柜台试样',tags:'站前理发 毛线 样辫 发样 长短 肩膀',
      detail:'挑栗子色，太阳底下能分清三股。木夹一头写几寸，一头塞进架子里。下头拿旧皮筋套着，柜子一开就有一串辫子跟着你点头。十根里两根忘了分开剪，一样长，摆一格。',
      links:[['hctClip','那面镜子放在拐角']]});
  sample(B,'2014-09-06 14:05','最短的那个能借我别在衣领上吗？我拿它当尾巴。');
  sample('','2014-09-06 14:18','借走记得还。你把它别在背后，人家跟你打招呼得绕两圈。');
  sample(F,'2014-09-06 16:01','木夹下面别写字，拿手一捏，回来大拇指肚上带个六。');
  sample('','2014-09-06 16:14','拿白漆描过了。你那次没晾干就过来，问我怎么有个九。');
  sample(E,'2014-09-06 20:24','十根里有没有卷一点的？家里有位脖子也长，倒不是姑娘，纸剪的。');
  sample(A,'2014-09-06 21:00','我先扭一扭。你要到肩膀还是过肩膀？纸人肩膀在哪儿？');
  sample(C,'2014-09-07 11:21','扇子也要个穗。边角料给我留几截，把那小圈也留给我。');
  sample(B,'2017-04-29 15:18','借以前那一根。头一回去站前，想给自己添点胆。');

  const mark=entry('hctMark','dv',C,'2017-03-25 19:18','小店第三条，先给椅子拍五秒',
    '扇子合拢，空椅子后面走过去一个人，又倒着走回来。她说给人看片子前要看几眼自己的座位，省得认错了店。往镜头左边看，蓝靠背下面掉了一小块漆。',{
      board:'街口习作',tags:'逆光社 空椅子 站前 理发椅 场记 折扇',
      links:[['hctFan-5','扇子少了个角'],['hctClip-6','站在门口那一把']]});
  mark(A,'2017-03-25 19:31','我认那块缺口。前天有人拿半边杏核使劲往里塞，说严丝合缝。');
  mark(I,'2017-03-25 19:48','推到跟前那几秒，是椅子在动还是你在动？');
  mark('','2017-03-25 20:07','椅子没动。后头又补了一个，叫人按着靠背转一圈。这一条等有人坐下再放。');
  mark(B,'2017-03-25 20:19','我来坐。拿布围住，脚能不能伸出来？要打拍子。');
  mark('','2017-03-25 20:21','可以，先说好别把椅子蹬跑。底下这排轮子只有两个踩得住。');
  mark(L,'2017-03-26 08:47','你拿的那片蓝玻璃会把人拍得像刚钻出游泳池。撤一撤，看看围布本来的颜色。');
  mark(C,'2017-03-26 10:02','撤了。现在的麻烦是镜子后面还有面镜子，我一抬手，看见一串扇子打板。');
  mark(MapFan,'2017-03-26 13:26','留下来啊。你一把给空椅子，后头每把给一个新客人。');
  const host=entry('hctHost','radio',B,'2017-05-06 14:02','站前的小舞台，试一句大家好',
    '六点上台，现在坐在拐角等一把椅子。站牌底下挤了两排人，灯架那儿的小孩问我，上次两只尖的燕子今天飞不飞。我说飞，就是不知道朝哪儿飞。',{
      board:'广场值机',tags:'站前 报幕 燕尾 小舞台 长辫 开场 话筒',
      links:[['hctTail-6','报幕前几天的犹豫'],['hctMark-4','这把椅子让人打拍子']]});
  host(H,'2017-05-06 14:09','先接左边的。右手那支还没换电池，拍一下就叫，我给套上袜子了。');
  host(C,'2017-05-06 14:13','我到店门口了。你们先别扫，我得把架子缩进去一节。');
  host('','2017-05-06 14:30','店里那件围布有点儿大，我把纸燕子藏里头了。等剪子一响，叫它飞给小孩看。');
  host(A,'2017-05-06 15:02','记得把那支小夹子还我。你一掀领子，三个看热闹的都追出去了。');
  host(J,'2017-05-06 17:39','只剩半小时。扇子底下那张纸你要不要？我怕一开风扇又跑了。');
  host('','2017-05-06 17:43','要。还怕忘了头一句，结果走到跟前，前排全是认识的，刚才已经说了七声大家好。');
  host(D,'2017-05-06 18:21','跑回来看见了，燕子过我头顶的时候蹭了一下。我妈说幸好没飞到她的小锅里。');
  host('','2017-05-06 22:04','下来了。耳朵里还响，拿梳子梳到最后那个疙瘩的时候，外面传来两下掌声。');

  const cut=entry('hctCut','dv',C,'2017-05-07 10:33','拐角第三条有人坐了，掉下来的先别捡',
    '正片十二秒。蓝布一铺，柜门开了一下。头发从肩头滑到胸前，一声嚓，一截棕色的辫子落在椅子脚边。到这儿我就把片子断开了，后面有个小的满地追燕子。',{
      board:'街口习作',tags:'剪辫子 理发店 站前 五月 燕子 逆光社 街角理发',
      detail:'看画面底下。第一秒扇面一合，第三秒镜里有汽车倒出来，第四秒铺布。第九秒有人拎起一件东西，刚好在画面外。椅子右边那根皮筋弹起来，响的是第二声。一把椅子拍一次，这回给它贴了个三。',
      links:[['hctHost-3','纸燕子提前藏在这里'],['hctMark','椅子最初的样子']]});
  cut(I,'2017-05-07 10:41','声音在哪儿收的？太近了，关掉画面我以为碰到自己的耳朵。');
  cut('','2017-05-07 10:46','给收音筒包了一层毛，搁镜子底下。剪子离它一只手掌。');
  cut(A,'2017-05-07 11:12','毛一定得包。你把架子收走，我打扫了半天才发现它也长了一圈胡子。');
  cut(B,'2017-05-07 11:24','我抬胳膊那一下没拍着，好可惜。那个小的就等我一抬手呢。');
  cut(C,'2017-05-07 11:35','在后头，给你单留一份。柜门里那排长短的用不用再拍近些？');
  cut(F,'2017-05-07 14:24','得让外行知道开柜子干什么。我拿给学徒看，他以为在找扫把。');
  cut(L,'2017-05-08 08:13','左下角掉的绿圈儿我给捡回去了。上面粘着一点线，扯不动。');
  cut('','2017-05-08 08:45','装到扇子套里，扭断了算我的。拍完一条我就想留一点东西。');

  const trim=entry('hctTrim','radio',B,'2018-08-05 16:56','今天的报幕桌上多一只饼干盒',
    '上回把词捏得出了汗。这回桌上放一只小铁盒，没开口之前，把手搭在上面，凉快不少。有位叔叔来借块饼干垫一垫，说刚才听见里面响了一声。',{
      board:'广场值机',tags:'饼干盒 报幕 短发 人名 站口 八月',
      links:[['hctHost','上回先说了七声'],['hctTail-7','今年谁先探头谁先上']]});
  trim(D,'2018-08-05 17:05','我爸。人家递过来一盒，他拿手晃了晃，就说得有三块。');
  trim('','2018-08-05 17:15','不好意思，一块都没。那一下是搭扣碰到边了。里面那样东西软得很，怕风才搁这里头。');
  trim(H,'2018-08-05 18:04','声音跟去年一样，人走上来我愣没认出来。你刚才还在我跟前站过。');
  trim('','2018-08-05 18:19','刚下那把椅子我也不习惯。走到街口下意识往后捞了一把，没抓到。');
  trim(A,'2018-08-05 18:46','盒子合得上么，关不上我往台上送一根带子。');
  trim(B,'2018-08-05 19:04','合上了，里头围了满满两圈。让你拍的那一张，明儿天亮先给我过过目。');
  trim(C,'2018-08-05 20:05','我把今天这条接去年的后头了。前头剪子一合，后面的人手往盒子上一搭，哒。');
  trim(J,'2018-08-05 21:48','看你把铁盒往包里装，才想起有人把另外那盒饼干落我这儿了。真饼干。');

  const ear=entry('hctEar','pic',A,'2018-08-06 11:13','新发样照，耳朵底下齐齐一小排',
    '昨天下午三点那位报幕的看过了，愿意把这一张放在店里。只留一小块侧面，能看清下巴底下那道线就好。头发后头那一小点红，拍的时候我也没看见。',{
      board:'柜台试样',tags:'齐耳 短发 剪头 发样照 站前 红皮筋 旧铁盒',
      links:[['hctTrim-6','答应先看过再挂'],['hctSample','柜门里原先的那排线']]});
  ear(B,'2018-08-06 11:18','红的就是我那根皮筋的线头，昨天下午拿它扎了两回。头一回还在头上，后一回进盒子。');
  ear('','2018-08-06 11:34','你带来的盒子正好。要是换窄一点的，我都怕等你回家打开，一条辫子弹出来。');
  ear(C,'2018-08-06 11:41','补拍那两个夹子的时候我给扶过。盒盖上有两个小洞，是以前拿来养虫子的吗？');
  ear(B,'2018-08-06 11:55','拿圆规戳的，小时候写完作业在上头绷两根橡皮筋，弹给我弟听。');
  ear(P,'2018-08-06 14:24','前面为什么留这一小段？我照着往自己下巴底下比了比，有点痒。');
  ear('','2018-08-06 14:40','人家上台要看纸头，一低头，正好拿耳朵夹住。你那个戴耳机，咱们得另想办法。');
  ear(F,'2018-08-07 10:32','借图给学徒看。那一道齐的剪完，刚开始会自己往上跑半格。');
  ear('','2018-08-07 10:40','就拿这张，别拿背面那张压扇子的。那张拍虚了，后面像多长了只耳朵。');

  const part=entry('hctPart','radio',E,'2019-05-26 09:33','找个会梳中分的，客人睡得正香',
    '昨天在南门娃娃饭店抱走一位小厨师。头毛给我压到两边去了。开灯才发现那几个小卷儿一个都不肯站起来。问问拐角那位师傅，拿什么能把它劝回去？',{
      board:'早班问答',tags:'卷毛猫 中分 娃娃饭店 头发 卷发 理发 厨师',
      links:[['crnFair-7','早上还没睡醒的那会儿'],['hctSample-5','以前问过卷一点的线']]});
  part(A,'2019-05-26 09:48','让我看看。真让它睡，别急着拎耳朵。先拿一根手指头比比两边高度。');
  part('','2019-05-26 09:53','左边比右边高半个指甲。比着比着，右边也松了一点。');
  part(R,'2019-05-26 10:11','本来在筷子上绕过，顺着弯慢慢捻。你摸它的头，里头缝着两针。');
  part(B,'2019-05-26 10:44','我有个圆铁盒。我们家最不肯服帖的那条在里头住了大半年，老实得很。');
  part(E,'2019-05-26 10:50','盒子借我装别的吧。厨师脑袋太大，扣进去毛又要扁了。');
  part(C,'2019-05-26 11:14','我刚从店门口经过，看你趴着一下一下给它往上拨。你自己脑袋上的也翘起来了。');
  part('','2019-05-26 11:36','弄好了。那两针留着。我那几根算了，等我跟它换班的时候再睡回去。');
  part(O,'2022-06-06 15:21','现在找它吃饭，两边都蓬松得很。把它领回去那天，你们真在收音机里商量过半早上。');

  const ask=entry('hctAsk','forum',B,'2021-04-15 20:05','一刀落了地，我的长辫怎么还在',
    '给拐角那间小理发店录一段话。师傅说头一年报幕，替我一剪刀剪了半尺。我记得那晚回去，手伸到背后还能摸到一个结。刚才点开旧片，真有一截辫子落地了。谁陪我坐过那把椅子？',{
      board:'本地茶馆',tags:'街角理发 辫子 长辫 剪短 站前 发廊 记错 理发店 剪刀 旧片',
      links:[['hctCut','片子就在一声嚓停住了'],['hctHost-8','我自己写了梳到最后一个结'],['hctTrim-7','后来有人把两条接了起来']]});
  ask(A,'2021-04-15 20:12','我记得很清楚，你隔着布捏着纸燕子。我那剪子咔一下，一截棕的就往下掉。');
  ask('','2021-04-15 20:17','纸燕子是有的。不过我头发哪有那么浅？灯打在上面也只是边上浅一圈。');
  ask(C,'2021-04-15 20:24','你俩先把看的东西报个长度。十二秒的和二十八秒的，后半截差了一年多。');
  ask(A,'2021-04-15 20:39','二十八。里面她一伸手，按住那个饼干筒。我的手机上还拿那张当封面。');
  ask('','2021-04-15 20:41','十二。按饼干筒得是第二年。我去年打扫还从里头摸出一小截红的。');
  ask(L,'2021-04-15 21:24','红的？头一年我捡到的可是绿色。我还留着套子的，人家要用，明天过来取。');
  ask(F,'2021-04-16 07:34','头一年要是没剪，你给她围上那么大一块布做什么？');
  ask(A,'2021-04-16 08:17','围布跟她约好了，要藏一只燕子。剩下那阵子，我得把原来柜子里的东西找出来。');
  ask(C,'2021-04-16 12:31','两只夹子我拍过，当时给片子留了个尾巴。看最后四秒，开柜子以后，镜子里那只手。',[['hctReel','把扇骨往后拨一格']] );
  const reel=entry('hctReel','dv',C,'2021-04-16 11:47','取下的两片尾巴，夹子比本人记得清楚',
    '我把合起来放的两条拆开。拍得不清楚的部分照着当天的画面描了三格，时间写在片孔下面。往后翻时留心夹子、皮筋和那只盒子，别让那声脆响领着走。',{
      board:'街口习作',tags:'理发店 两次剪辫子 毛线 场记 理发发型 片尾 镜子 饼干筒',
      detail:'头一条正片收在一声嚓，后头多留四秒。第二条从打开饼干盒开始。剪成二十八秒那版，不曾把头一条后头的尾巴接回去。两次拍摄日期照抄开机前那张纸签，月份没有看扇子的花色猜。',
      links:[['hctAsk-6','小半卷还留着扇套'],['hctEar-1','第二年线头的颜色'],['hctSample','镜子右边挂过几种长短']]});
  reel(A,'2021-04-16 12:47','看见了。最上面那个小夹，白漆蹭到皮筋上，干了扯不掉。');
  reel(B,'2021-04-16 13:01','我记错一样。总跟人说那只燕子是我从桌面上拿起来的，头都没动，桌子够得着才怪。');
  reel(I,'2021-04-16 13:19','那个小孩呢，我看他跑出去了。');
  reel('','2021-04-16 13:25','追到了。前头一个卖票的给他捡起来，两头一分，翅膀就撑开了。');
  reel(D,'2021-04-16 13:31','我爸。捡个纸头回来跟我们讲了好几天，说街口的师傅能从人家领子里剪出燕子。');
  reel(G,'2021-04-16 14:03','我这儿只有扫出来的刺猬。有人把两边鬓角都摆齐了才走，拿扫把赶都赶不散。');
  reel(C,'2021-04-16 15:17','你这个下次借我拍一晚？镜头从扫把下面过去，叫人看见刺猬自己往前走。');
  reel(A,'2021-04-16 17:52','明白了。你把第二格那把椅子留着，等我把口述重录一遍，柜门里头再给你看一眼。');

  const close=entry('hctClose','radio',A,'2021-04-17 19:26','我剪了两回，坐椅子的人只剪了一回',
    '重说一遍。头一年她真坐在我这儿，我把一根栗色毛线夹在她辫子前头，让她看看剪一截会到哪里。那天剪的是样辫。次年八月，才把她自己那条剪下来，盘进一只铁盒。',{
      board:'老街慢话',tags:'街角理发 口述 理发店 真辫子 记错 毛线 样辫 站前',
      detail:'我把二十八秒的合片看得太熟，听见一声剪子响，就觉得铁盒也该响了。两条中间，足够一个报幕的人从捏皱一张名单，到不用拿着纸上台。她第一次点头让我剪的那根毛线，柜子里还有半截，捏住没散开的一头，刚够勾出一片小燕子尾巴。',
      links:[['hctReel','哪一段夹在两年中间'],['hctAsk','那天你问的那一句'],['hctTrim-4','手往后一捞没有抓到']]});
  close(B,'2021-04-17 19:32','我那天试到下巴底下，怕上去念名字的时候，头发先钻进嘴里。你又帮我搓回了两寸。');
  close('','2021-04-17 19:36','你头一次往后缩脖子，我以为扯着你了。我也紧张，一松手，皮筋飞到镜子底下。');
  close(C,'2021-04-17 19:51','当年光想着接在一起响得好听。这一回扇子往里头一插，露出一天一年的年月，两声也还对得上。');
  close(J,'2021-04-17 20:11','那个饼干盒你还用不用？我有一副一模一样的盖子，当初摁上去，把边上一个字给蹭掉了。');
  close(B,'2021-04-17 20:34','用。我家柜子里最上面那层。你来之前我把它挪低些，借着玻璃能看见盖子上那两个孔。');
  close(R,'2021-04-17 20:42','毛线借我两根，给一个喜欢往右歪头的做新刘海。它一转身，后脑勺也想要。');
  close(E,'2021-04-18 07:01','要是说我那只，这几天它睡得挺好。先给我试个不怕压的？');
  close(A,'2021-04-18 08:44','纸上试吧。我去把夹子摆好，等隔壁那台电脑开了门就能坐。');

  const shop=entry('hctShop','dv',C,'2021-04-18 14:28','街角理发店 · 坐下换个发型',
    '正片散场，空椅子归你。给三位街坊试发样，挑后面的轮廓，换前面的刘海，发色和夹子随意。镜子中间有根拉绳，左右挪一挪，看看进门和出门差了多少。',{
      board:'片尾小摊',tags:'街角理发 街角理发店 发型屋 理发店 做头发 发廊 理发小游戏 剪头 剪头发 换发型 发型设计 理发师 美发 换装 打扮 造型 试发型 剪刘海 理发馆 变发 发型师 理发游戏 理髮店 里发店 理法店 换发形 剪头髮 剃头 烫发 刘海 染发 头型 换头型 理发 理发店小游戏',
      detail:'小牌子上画的是来客想试的样子。照着摆也好，先剪一个不像的逗他笑也好。没点头可以悔一步，或者回到进门那会儿。发样都画在这里，不必开摄像头。留完一张，再给他换个颜色，旧样子等你说了好才换。',
      links:[['hctAsk','师傅哪次给她剪的'],['hctReel','看完没放出来的那四秒'],['hctClose','两个人重讲一遍'],['hctPart','睡一觉压成中分的那一位']]});
  shop(B,'2021-04-18 14:43','我先来。那条辫子好几年没碰了，给我画长一点儿，站在台上看看它甩到哪边。');
  shop(A,'2021-04-18 14:52','来之前说好，谁再给我头顶上按满夹子，谁陪我一起逛菜场。');
  shop(T,'2021-04-18 15:16','那根拉绳我能领一截吗？窗帘滑到半路，总得站起来拽一把，想给它也换上。');
  shop('','2021-04-18 15:24','你看见的绳子其实是我画的。真的那根太长，压在三脚架那边的地板底下。');
  shop(F,'2021-04-18 16:04','齐耳那个，耳垂底下还要再留一点。低下头吃面，能挽上去，客人吃完会回来找你。');
  shop(G,'2021-04-18 16:15','给我试一个光额头。我自己每天早上一掀，心里没底，手就赶紧放了。');
  shop(I,'2021-04-18 17:02','折页扇上回把头埋进收音筒，我只看见两只耳朵。这回总算把眼睛露出来了。');
  shop(C,'2021-04-18 17:20','你没看见那支收音筒也染了个颜色吗？从前拍远点，大家都以为我在跟另一位我打招呼。');
  shop(D,'2021-04-19 08:25','我妈坐下，头一句问能不能给那张票夹也别一只海鸥。这样哪一头是开口，一下子就能摸出来。');

  for(const [from,to,label] of [
    ['hctClip','hctShop','凳子摆好了，请坐'],['hctTail','hctHost','那声大家好先说给谁听'],['hctFan','hctReel','这把扇子夹着两截片尾'],
    ['hctFare','hctShop','站前拐个弯，去试发型'],['hctSample','hctShop','借一根放在肩头试试'],
    ['hctMark','hctReel','看里面那位把扇子放下'],['hctHost','hctCut','那天一把剪子响过'],
    ['hctCut','hctReel','后头多出来的四秒'],['hctTrim','hctEar','耳朵边的红线头'],['hctEar','hctShop','试一试齐耳那张'],
    ['hctPart','hctShop','中分、打卷都能换'],['hctAsk','hctShop','进街角理发店照一照'],['hctAsk','hctClose','师傅第二回录的口述'],
    ['hctReel','hctShop','散场，轮到你拿剪子'],['hctClose','hctShop','坐上椅子试个发型']
  ])add(from,to,label);
  const W=288,Ht=192;
  const ink='#302439',brown='#693b39',wine='#893657',red='#d8424e',rose='#ff92a0',pink='#ffd2bf',
    gold='#ef9a48',honey='#ffc661',butter='#ffe097',ivory='#fff2cf',white='#fffbed',
    oak='#a3573c',tan='#d77e4a',rust='#bb523b',deep='#23405a',teal='#175665',sea='#2d9192',
    mint='#9bdaba',ice='#bbede7',sky='#76bfd9',blue='#426ea2',night='#443963',
    grape='#825491',lilac='#c095c6',grass='#77a34b',lime='#c2dd7b';
  const names=[B,A,C,'纸娃娃'];
  const baseNames=['短翘','齐耳','长辫','蓬卷','双丸','披肩'];
  const bangNames=['露额','齐刘海','斜分','中分','小卷'];
  const dyeNames=['墨黑','栗棕','枣红','青苔','雾蓝','紫藤'];
  const pinNames=['不戴','海鸥','星星','糖花','燕子','蝴蝶结'];
  const labels=[baseNames,bangNames,dyeNames,pinNames];
  const dye=[
    ['#211928','#30263e','#4e415e','#80718d','#c0acbe'],
    ['#41212f','#733837','#a75633','#d78a48','#ffd990'],
    ['#551d38','#973247','#c54849','#ec7970','#ffc078'],
    ['#243c40','#255853','#4b8372','#83b96e','#d8ed8f'],
    ['#262955','#344d88','#526eab','#769fc7','#b1eff8'],
    ['#462646','#653663','#a55685','#dd84a7','#ffcfca']
  ];
  const skin=[
    ['#9d4c38','#db8061','#fcb582','#ffd5a2','#fff0cd'],
    ['#8f4142','#c36854','#f59b69','#ffc091','#ffe6b1'],
    ['#7e403e','#b4644a','#db8557','#f1a46c','#ffd79e'],
    [oak,tan,honey,ivory,white]
  ];
  const cloth=[[deep,blue,sky,ice],[wine,red,rose,pink],[teal,sea,mint,ice],[teal,grass,lime,ivory]];
  const originals=[[1,3,0,4],[4,1,1,1],[3,4,0,0],[3,3,1,0]];
  const orders=[[2,2],[1,3],[0,0],[]];
  const goals=['报幕那回，想念一条长辫。','我也想看看耳朵，下头别碍着。','把眼睛露出来，让收音筒认得我。','纸上试什么都行，两只小镜子给你扶住了。'];
  const lines=['辫子又够得着肩头了。大家好！','今天换人扫地，我要去借一对新耳环。','咦，这么多年，眉毛还在原来那儿。','别动，两面镜子得一块儿照。'];
  const round=Math.round,clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
  function frame(g,x,y,w,h,c,d=ink){
    g.box(x,y,w,h,d);g.box(x+1,y+1,w-2,h-2,c)
  }
  function oval(g,x,y,w,h,c,d=ink){
    g.dot(x,y,w,h,d);g.dot(x,y,Math.max(1,w-1),Math.max(1,h-1),c)
  }
  function linework(g,p,c=ink,k=1){
    for(let j=2;j<p.length;j+=2)g.line(p[j-2],p[j-1],p[j],p[j+1],c,k)
  }
  function piece(g,p,c,b=ink){
    g.poly(c,p);linework(g,[...p,p[0],p[1]],b)
  }
  function arc(g,x,y,X,Y,d,c,k=1){
    let u=x,v=y;
    for(let j=1;j<=28;j++){
      const a=j/28,m=round(x+(X-x)*a),n=round(y+(Y-y)*a+4*a*(1-a)*d);
      g.line(u,v,m,n,c,k);u=m;v=n
    }
  }
  function at(g,x,y,s,fn,angle=0){
    g.ctx.save();g.ctx.translate(round(x),round(y));g.ctx.scale(s,s);
    if(angle)g.ctx.rotate(angle);fn();g.ctx.restore()
  }
  function scissors(g,x,y,c){
    at(g,x,y,1,()=>{
      for(const d of [-1,1]){
        oval(g,d*7,8,6,6,c);oval(g,d*7,8,3,3,ivory);
        g.line(d*4,4,-d*7,-11,ink,3);g.line(d*4+1,5,-d*7+1,-11,ice)
      }
      oval(g,1,0,2,2,honey)
    })
  }
  function comb(g,x,y,c){
    frame(g,x-14,y-5,28,6,c);
    for(let j=0;j<9;j++){g.box(x-14+3*j,y,3,8-j%2,ink);g.box(x-13+3*j,y,1,7-j%2,c)}
    g.box(x-12,y-4,20,1,white)
  }
  function motif(g,k,x,y,z=1){
    at(g,x,y,z,()=>{
      const {box,line,dot}=g;
      if(k===1){
        piece(g,[-14,-7,-4,-4,0,1,5,-4,14,-5,7,-1,1,6,-2,6,-8,0],white,deep);
        line(-10,-4,-4,0,sky);line(2,2,6,-2,sky);box(-1,2,3,2,gold)
      }else if(k===2){
        piece(g,[0,-12,4,-4,12,-4,6,2,8,11,0,7,-8,11,-6,2,-12,-4,-3,-4],honey,brown);
        piece(g,[0,-8,3,-1,8,-1,2,3,0,5,-4,1,-7,-2,-2,-2],butter,gold);
        g.star(-2,-1,white,2)
      }else if(k===3){
        for(let j=0;j<5;j++){
          const a=j*Math.PI*.4;
          oval(g,round(Math.cos(a)*7),round(Math.sin(a)*7),6,6,rose,wine)
        }
        oval(g,0,0,6,6,honey,brown);dot(-1,-1,2,2,white)
      }else if(k===4){
        piece(g,[-13,-5,-4,-2,2,-10,10,-11,5,-3,10,-2,14,-1,5,2,3,7,-3,11,-3,4,-14,7,-8,0],night,ink);
        line(-3,2,4,-1,ice,2);line(-2,0,5,-6,blue);box(7,-3,2,1,white)
      }else if(k===5){
        for(const d of [-1,1]){
          piece(g,[d,1,d*12,-8,d*15,-5,d*14,8],red,wine);
          line(4*d,-1,11*d,-4,rose,2);line(3*d,1,10*d,4,wine);
          line(2*d,3,6*d,11,red,3)
        }
        oval(g,0,1,4,5,rose,wine);dot(-1,0,1,1,butter)
      }
    })
  }
  function paperFan(g,x,y){
    piece(g,[x,y+9,x-14,y-3,x-9,y-10,x,y-13,x+9,y-10,x+14,y-3],honey,brown);
    for(let i=0;i<7;i++)g.line(x,y+8,x-12+i*4,y-10+Math.abs(3-i)*2,i%2?red:ivory,2);
    oval(g,x,y+8,3,3,sea)
  }
  function stand(g,x,y){
    frame(g,x-9,y-12,18,10,night,ink);g.box(x+9,y-10,4,7,blue);g.box(x-6,y-10,5,3,sky);
    for(const d of [-1,0,1]){g.line(x,y-2,x+10*d,y+12,ink,2);g.box(x+10*d-1,y+10,4,4,white)}
  }
  Q.portrait('白瓷碗盛两只夹',g=>{
    piece(g,[2,16,29,16,23,26,8,26],white,deep);oval(g,15,16,13,4,ice,teal);
    for(let i=0;i<2;i++){g.line(8+8*i,5,16+8*i,17,i?wine:teal,4);g.line(9+8*i,5,17+8*i,17,i?rose:mint)}
    g.box(8,21,15,2,blue)
  });
  Q.portrait('蓝围布搭上椅背',g=>{
    frame(g,4,6,23,16,red);g.box(14,22,4,7,deep);g.box(7,27,18,2,brown);
    piece(g,[9,5,20,5,26,25,7,22],blue);g.line(13,9,12,20,sky,2);g.line(16,11,21,23,sky)
  });
  Q.portrait('小剪子张开翅膀',g=>{scissors(g,15,14,red);g.star(4,7,white,3);g.star(27,12,butter,2)});
  Q.portrait('两角翘起的纸签',g=>{
    piece(g,[5,3,26,3,26,29,15,21,5,29],ivory);for(let j=0;j<3;j++)g.box(9,7+j*4,12-3*j,2,red);
    g.star(23,14,gold,2)
  });
  Q.portrait('藏在蓝围布里的小燕子',g=>{
    frame(g,1,2,30,28,sky,deep);motif(g,4,16,14);piece(g,[2,16,16,22,29,13,29,29,2,29],blue,deep);g.line(5,21,17,25,ice)
  });
  Q.portrait('嘴边一支银话筒',g=>{
    g.line(5,27,18,10,ink,6);g.line(6,27,19,10,sky,3);oval(g,20,10,9,8,ice);
    for(let j=0;j<4;j++)g.line(14+j*3,6,18+j*3,14,blue);g.star(26,5,white,3)
  });
  Q.portrait('两面不同色的折扇',g=>paperFan(g,16,17));
  Q.portrait('三脚架穿了白袜',g=>stand(g,16,15));
  Q.portrait('扇骨上的一格小片',g=>{
    paperFan(g,16,18);frame(g,5,6,22,15,ink);g.box(9,8,14,10,sky);
    for(let x of [6,24])for(let y of [8,13,17])g.box(x,y,2,2,white);g.dot(18,11,3,3,butter)
  });

  // 头脸与发样共用一张坐标纸。后脑在围布后面，长辫搭到前襟。
  function ringlet(g,x,y,r,h){
    const [o,d,m,a,l]=h;
    oval(g,x,y,r,r,d,o);g.dot(x-1,y-2,r-2,r-3,m);
    arc(g,x-r+2,y-1,x+r-3,y+1,-r+3,a,2);
    linework(g,[x-r+3,y+1,x-2,y+4,x+3,y+1,x+1,y-2,x-2,y-1],d,2);
    g.box(x-4,y-r+2,4,2,l)
  }
  function braid(g,x,y,n,h,band){
    const [o,d,m,a,l]=h;
    at(g,x,y,1,()=>{
      for(let j=0;j<n;j++){
        const z=j*7,u=round(Math.sin(.45*j)*4);
        for(const v of [-1,1]){
          piece(g,[u,z-5,u+7*v,z-7,u+9*v,z-2,u+7*v,z+3,u,z+8,u-3*v,z+4],v===-1?m:d,o);
          g.line(u+6*v,z-2,u+2*v,z+2,v===-1?a:m,2);
          if(j%2===1&&v===-1)g.box(u-6,z-3,2,2,l)
        }
      }
      const x=round(Math.sin(.45*(n-1))*4),y=n*7;
      piece(g,[x-2,y+2,x-8,y+15,x-1,y+12,x+2,y+15,x+7,y+13,x+3,y+2],m,o);
      frame(g,x-7,y-2,14,6,band,o);g.box(x-4,y,7,1,white)
    })
  }
  function hairBack(g,k,h){
    const [o,d,m,a,l]=h;
    if(k===0){
      piece(g,[-36,6,-41,-8,-39,-18,-46,-22,-35,-25,-44,-35,-27,-33,-31,-49,-12,-45,-9,-56,3,-49,14,-59,16,-44,35,-48,31,-35,45,-34,36,-24,44,-17,35,1,28,18,-25,19],m,o);
      linework(g,[-37,-31,-24,-25,-30,-44,-14,-36,-8,-49,6,-40,13,-54],a,2)
    }else if(k===1){
      piece(g,[-43,31,-41,-11,-35,-33,-21,-43,22,-45,39,-26,44,29,28,33,-30,33],d,o);
      for(const v of [-1,1]){
        g.line(v*36,-21,v*40,27,m,2);g.line(v*32,-25,v*35,22,a,2);
        g.line(v*34,-15,v*36,9,l)
      }
    }else if(k===2){
      oval(g,0,-14,40,36,d,o);
      for(const v of [-1,1])arc(g,v*36,-19,v*25,25,4,m,2)
    }else if(k===3){
      for(let j=0;j<17;j++){
        const t=Math.PI*(j/16*1.75+.125);
        ringlet(g,round(Math.cos(t)*42),round(Math.sin(t)*33)-8,12+j%3,h)
      }
      for(let x=-30;x<=30;x+=13)ringlet(g,x,-43,13,h);
      oval(g,0,-12,39,36,d,o)
    }else if(k===4){
      for(const v of [-1,1]){
        oval(g,v*34,-36,20,20,d,o);g.dot(v*34,-39,17,15,m);
        arc(g,v*34-14,-40,v*34+14,-42,-10,a,3);
        ringlet(g,v*35,-37,12,h);g.box(v*33-6,-52,7,2,l);
        g.line(v*24,-34,v*36,-20,red,3)
      }
    }else{
      piece(g,[-43,75,-51,69,-42,53,-43,-9,-36,-29,-22,-41,22,-42,39,-26,43,17,41,45,51,68,42,74,14,69,-17,70],d,o);
      for(const v of [-1,1])for(let j=0;j<4;j++){
        const u=30+j*3;
        linework(g,[v*u,-22,v*(u-2),28,v*u,55,v*(u+5),69],j%2?m:a,2)
      }
    }
    oval(g,0,-14,38,35,d,o);g.dot(-2,-16,35,32,m);
    arc(g,-33,-24,30,-26,-19,a,3);g.line(-17,-43,-5,-45,l,2)
  }
  function bangs(g,k,h){
    const [o,d,m,a,l]=h;
    if(k===0){
      piece(g,[-33,-8,-33,-29,-15,-38,17,-36,34,-22,34,-6,26,-22,18,-28,0,-30,-17,-27,-25,-22],m,o);
      arc(g,-21,-25,15,-33,-4,d,2);arc(g,-15,-40,11,-40,-3,a,3)
    }else if(k===1){
      piece(g,[-34,-8,-34,-24,-24,-38,21,-39,35,-22,33,-10,19,-10,16,-19,15,-10,-9,-10,-11,-15,-12,-10],m,o);
      for(let j=0;j<10;j++){
        const x=-27+6*j;
        g.line(x,-34,x+1,-12,j%3?a:d);g.box(x-1,-24+j%3,4,2,l)
      }
      g.box(-9,-13,20,1,d)
    }else if(k===2){
      piece(g,[-35,-5,-39,-22,-27,-38,-10,-44,19,-40,36,-22,35,-4,27,-12,20,-26,8,-14,-5,-8,-20,-4,-15,-10,-28,-7],m,o);
      for(let j=0;j<3;j++)arc(g,-34+j*7,-13-j*2,16+j*2,-38,3,j===2?d:a,2);
      g.line(-19,-21,-8,-28,l,3);g.line(21,-34,31,-21,a,3)
    }else if(k===3){
      for(const v of [-1,1]){
        piece(g,[0,-42,v*14,-44,v*32,-35,v*39,-17,v*34,-1,v*17,-14,v*7,-29,0,-31],m,d);
        arc(g,v*5,-38,v*34,-15,5,a,3);arc(g,v*5,-34,v*34,-8,7,d,2);
        g.line(v*17,-30,v*25,-24,l,2)
      }
      g.line(0,-42,0,-30,o,2)
    }else for(const [x,y,r] of [[-29,-19,10],[-18,-24,12],[-6,-18,11],[6,-24,13],[19,-18,10],[29,-24,9]])ringlet(g,x,y,r,h)
  }
  function face(g,i,happy){
    const [o,d,m,s,l]=skin[i],{box,line,dot}=g;
    for(const v of [-1,1]){
      oval(g,v*34,4,6,10,m,o);dot(v*34,5,4,6,s);dot(v*35,6,2,3,d)
    }
    if(i===3){
      piece(g,[-32,-25,-17,-37,18,-35,32,-17,31,15,14,34,-14,34,-31,13],s,oak);
      line(-21,-29,12,31,'#b08c6650',2);
      for(let j=0;j<7;j++)box(-28,4*j-9,55,1,'#edae6b47')
    }else{
      const jaw=i===2?23:15;
      piece(g,[-32,-18,-21,-33,21,-33,32,-20,32,9,jaw,25,9,34,-8,34,-jaw,25,-32,10],m,o);
      piece(g,[-29,-19,-20,-32,20,-32,30,-16,29,9,jaw-1,22,9,31,-8,31,-jaw+1,23,-29,10],s,s);
      line(-26,11,-21,20,l,2)
    }
    for(const v of [-1,1]){
      const x=14*v;
      linework(g,[x-7,-7,x-2,-9-i%2,x+3,-9-i%2,x+7,-7],i===2?ink:brown,i===2?3:2);
      if(happy&&i!==2){
        arc(g,x-6,3,x+5,3,-5,ink,2);
        if(i===1)line(x+v*5,2,x+v*8,-1,ink,2)
      }else if(i===3){
        dot(x,0,3,5,ink);box(x-1,-2,2,2,white);line(x+v*3,-3,x+v*5,-6,brown)
      }else{
        dot(x,1,6,5,l);dot(x,1,4,6,brown);dot(x,0,3,5,ink);
        box(x-2,-3,3,3,white);box(x+1,2,1,2,white);
        arc(g,x-6,-2,x+5,-2,-2,ink,2);
        if(i!==2)line(x+v*5,-2,x+v*8,-5,ink,2)
      }
      if(i!==2)dot(x+7*v,10,6,3,i===1?'#ed816a':rose);
      if(i===0)for(let j=0;j<3;j++)box(x+(3+4*j)*v,8+j%2*2,2,1,tan);
      if(i===1){oval(g,35*v,17,4,6,honey,brown);dot(v*35,17,2,4,ivory)}
    }
    if(i===2){
      for(const v of [-1,1]){
        const x=15*v;
        linework(g,[x-12,-5,x+12,-5,x+11,5,x+7,10,x-7,10,x-11,6,x-12,-5],night,2);
        line(x+6,-2,x+3,2,ice);line(x+9,-2,x+7,0,white);
        line(v*26,-4,v*33,-2,night,2)
      }
      box(-4,-2,8,2,night);box(-6,28,13,3,brown);box(-4,31,9,2,brown)
    }
    if(i!==3){
      linework(g,[0,3,-2,10,0,12,3,11],d);box(-1,6,2,2,l)
    }
    if(happy){
      piece(g,[-8,18,8,18,5,23,0,25,-5,23],wine,brown);
      box(-5,19,11,2,white);box(-3,23,7,1,rose)
    }else{
      arc(g,-6,18,7,18,i===2?0:2,wine,2);box(-2,23,5,1,l)
    }
    if(i===0)dot(12,21,1,1,brown);
    if(i===3)line(-5,12,4,12,tan)
  }
  function model(g,i,style,happy=false){
    const [k,q,dyeId,pin]=style,h=dye[dyeId],f=skin[i],c=cloth[i];
    const {box,line,dot}=g;
    hairBack(g,k,h);
    piece(g,[-13,18,13,18,15,42,46,55,-46,55,-14,43],f[2],f[0]);
    piece(g,[-12,30,13,29,13,37,1,42,-12,37],f[1],f[1]);
    piece(g,[-72,94,-66,66,-51,55,-18,42,0,48,18,42,52,56,65,65,73,94],c[0],ink);
    piece(g,[-68,94,-63,68,-51,58,-17,44,0,50,18,44,49,57,63,67,70,94],c[1],c[0]);
    for(const v of [-1,1]){
      piece(g,[11*v,47,46*v,55,59*v,66,27*v,57,33*v,82],c[2],c[1]);
      line(v*47,67,v*60,89,c[0],3);line(v*38,60,v*46,81,c[3],2);
      line(v*23,66,v*29,91,c[0],2);
      for(let j=0;j<3;j++)box(v*(12+4*j),59+8*j,2,3,c[2])
    }
    arc(g,-19,42,18,42,9,ivory,5);arc(g,-19,42,18,42,10,c[0],2);
    for(let j=0;j<3;j++)oval(g,1,61+j*11,2,2,honey,c[0]);
    if(i===0)motif(g,4,-41,70,.8);
    if(i===1)motif(g,1,-44,66,.7);
    if(i===2)paperFan(g,-42,76);
    if(i===3){
      for(const v of [-1,1]){frame(g,v*49-2,51,5,26,oak);oval(g,v*49,42,9,12,white,brown);line(48*v,40,53*v,37,wine)}
    }
    face(g,i,happy);
    if(k===1){
      for(const v of [-1,1]){
        piece(g,[27*v,-23,35*v,-22,39*v,23,38*v,29,29*v,30,33*v,11],h[2],h[0]);
        line(32*v,-15,36*v,26,h[3],2);line(33*v,-2,34*v,8,h[4])
      }
    }
    if(k===2)braid(g,33,11,9,h,red);
    if(k===3)for(const v of [-1,1]){
      ringlet(g,v*35,12,9,h);ringlet(g,v*37,26,10,h);ringlet(g,v*31,34,7,h)
    }
    if(k===5)for(const v of [-1,1]){
      piece(g,[v*29,-20,v*39,-19,v*44,28,v*37,61,v*44,76,v*28,67,v*31,17],h[2],h[0]);
      arc(g,v*34,-17,v*33,65,5,h[3],2);line(v*34,17,v*37,27,h[4],2)
    }
    bangs(g,q,h);
    if(pin)motif(g,pin,27,-29,.9)
  }
  function pole(g,x,y,h){
    const {box,line}=g;
    frame(g,x-8,y-4,17,h+8,ivory,ink);
    for(let a=0;a<h;a++){
      for(let b=0;b<=12;b++){
        const k=Math.floor((a+b*.73)/6)%4;
        box(x-6+b,y+a,1,1,[blue,white,red,white][k])
      }
    }
    box(x-4,y,3,h,'#fff7e169');box(x+5,y,2,h,'#391b4533');
    for(const v of [0,h]){
      frame(g,x-10,y+v-5,21,7,honey);
      line(x-7,y+v-3,x+6,y+v-3,ivory);box(x+3,y+v-3,3,3,tan)
    }
  }
  function seat(g,x,y){
    frame(g,x-70,y,141,52,red);frame(g,x-66,y+4,133,44,wine);
    for(let v=-4;v<=4;v++)g.line(x+14*v-1,y+6,x+14*v-1,y+39,red,2)
  }
  let backdrop;
  function room(){
    if(backdrop)return backdrop;
    const g=art(null,W,Ht),{box,ctx,line,dot,grad,star,glow}=g;
    grad(0,185,teal,sea,mint);
    for(let i=0;i<20;i++)box(i*16,3,2,178,'#16375255');
    for(let y=14;y<168;y+=25)box(0,y,W,1,'#e7ffc55a');
    // 铜包角的穿衣镜，边上留着一列未归还的木夹。
    frame(g,30,4,227,173,oak,brown);frame(g,34,8,219,165,honey,brown);
    frame(g,38,12,211,157,teal,ink);box(41,15,205,151,ice);
    for(let j=0;j<8;j++){
      box(42+j*26,15,12,143,'#f3fbdb63');
      box(53+j*26,15,2,143,'#89d6d745')
    }
    box(43,19,202,62,sky);box(44,20,200,56,ice);
    box(46,21,196,40,'#8fd3eb');dot(206,36,12,12,butter);
    for(let x=44;x<244;x+=14){
      const y=49+x%15;
      box(x,y,12,75-y,blue);box(x+2,y+2,3,6,butter);box(x+7,y+2,3,6,pink)
    }
    box(43,73,202,3,teal);
    for(let i=0;i<6;i++)box(45+i*39,19,3,57,teal);
    for(let i=0;i<6;i++)box(45,83+i*12,199,1,'#488e905a');
    for(const x of [61,66,117,213,219,241])line(x,22,x-16,59,'#fffde459',x%2?4:2);
    for(let i=0;i<9;i++){
      const x=47+i*24;
      oval(g,x,12,5,5,butter,brown);dot(x-1,11,3,3,white);
      glow(x,13,9,'#fff8c04d')
    }
    pole(g,15,22,91);
    frame(g,263,19,20,97,brown,ink);box(265,21,16,92,tan);
    for(let j=0;j<3;j++){
      const x=273,y=26+j*30;
      frame(g,x-6,y,12,8,honey);box(x-4,y+1,6,2,ivory);
      at(g,x,y+10,.53,()=>braid(g,0,0,3,dye[j],j?teal:lime))
    }
    frame(g,44,89,34,35,ivory,oak);at(g,60,106,.75,()=>scissors(g,0,0,red));
    frame(g,219,89,24,40,ivory,brown);motif(g,2,231,102,.6);box(224,115,15,2,wine);
    seat(g,144,128);
    frame(g,0,163,W,29,oak,brown);box(1,166,W-2,6,tan);box(3,177,W-6,3,honey);
    for(const x of [49,239]){frame(g,x-28,182,56,9,tan);box(x-6,184,13,4,honey)}
    frame(g,9,139,20,26,blue);frame(g,13,129,12,11,teal);
    linework(g,[18,130,18,123,6,123],deep,3);box(11,142,16,16,sky);
    oval(g,19,149,5,5,ice,deep);star(19,148,white);
    for(let j=0;j<3;j++){
      const x=31+j*12;
      frame(g,x,144-j*5,10,21+j*5,[red,honey,mint][j]);box(x+2,140-j*5,6,5,deep);box(x+2,151-j*4,6,7,ivory)
    }
    frame(g,242,136,34,28,sea);box(245,140,27,21,teal);box(248,146,21,9,butter);
    at(g,251,128,.65,()=>scissors(g,0,0,rose),-.4);
    at(g,266,131,.8,()=>comb(g,0,0,honey),1.3);
    at(g,45,166,.8,()=>comb(g,0,0,wine));
    for(const [x,y] of [[51,37],[229,47],[15,67],[263,112]])star(x,y,white,2);
    backdrop=g.c;return backdrop
  }
  function mirror(g,i,style,mix,happy){
    const {ctx,box}=g;
    ctx.drawImage(room(),0,0);
    const x=round(W*(100-mix)/100);
    function half(s,a,b,emote){
      if(b<=a)return;
      ctx.save();ctx.beginPath();ctx.rect(a,0,b-a,Ht);ctx.clip();
      at(g,144,91,1.08,()=>model(g,i,s,emote));ctx.restore()
    }
    half(originals[i],0,x,false);half(style,x,W,happy);
    if(mix>0&&mix<100){
      box(x-1,2,3,Ht-4,ink);box(x,4,1,Ht-10,ivory);
      for(let j=0;j<18;j++)box(x-1,4+j*10,3,3,honey);
      frame(g,x-3,0,7,10,red);oval(g,x,175,8,9,honey);g.box(x-3,173,7,3,white);
      for(let j=-2;j<=2;j++)g.line(x,182,x+j*2,191,j%2?red:gold)
    }
  }
  function card(g,i,s,which=1){
    const {box,ctx}=g;
    frame(g,0,0,178,98,ivory,brown);
    for(let p=0;p<2;p++){
      const x=4+p*86;
      frame(g,x,4,84,90,p?ice:butter,oak);
      for(let j=0;j<7;j++)box(x+2+12*j,6,4,86,'#fff7da75');
      ctx.save();ctx.beginPath();ctx.rect(x+1,5,82,88);ctx.clip();
      at(g,x+42,44,.64,()=>model(g,i,p?s:originals[i],!!p&&which));ctx.restore()
    }
    frame(g,83,6,11,12,honey,brown);g.box(85,7,7,2,white);g.box(87,11,3,4,brown)
  }
  function swatches(g){
    const {box,line,dot}=g;
    g.grad(0,Ht,tan,oak,brown);frame(g,6,6,276,181,tan,brown);
    for(let i=0;i<9;i++){
      const x=24+i*30;
      frame(g,x-12,18,25,153,ivory,oak);box(x-11,21,22,147,butter);
      frame(g,x-7,14,15,20,gold,brown);box(x-4,16,9,3,ivory);
      braid(g,x,34,7+i,dye[1],i%2?mint:lime);
      if(i===8)at(g,x-9,34,.76,()=>braid(g,0,0,15,dye[1],red));
      if(i%3===0)g.star(x+6,108+i*6,white)
    }
    frame(g,12,170,264,13,oak,brown);at(g,102,159,1.6,()=>comb(g,0,0,teal),-.1);
    at(g,47,160,1.4,()=>scissors(g,0,0,red),.55)
  }
  function tin(g,x,y){
    oval(g,x,y+9,44,20,red,brown);frame(g,x-44,y-3,89,15,red,brown);
    g.box(x-42,y-5,85,16,red);g.box(x-35,y,71,9,rose);
    oval(g,x,y-4,44,20,butter,brown);oval(g,x,y-5,40,17,wine,brown);
    for(let j=0;j<3;j++){
      oval(g,x,y-5,35-9*j,15-4*j,dye[0][2]);
      oval(g,x,y-5,31-9*j,12-4*j,dye[0][1]);
      g.line(x-27+8*j,y-4,x-25+8*j,y-12+j*3,dye[0][3],2)
    }
    g.line(x+18,y-18,x+14,y-3,red,5);g.line(x+19,y-16,x+16,y-5,rose,2);
    frame(g,x-5,y+15,11,9,honey,brown);g.box(x-3,y+16,7,2,gold)
  }
  function clipping(g){
    const {line,box,dot}=g;
    g.grad(0,Ht,ice,mint);frame(g,8,8,272,176,teal,deep);
    frame(g,13,13,262,166,ice,sea);box(24,22,240,146,ivory);
    for(let i=0;i<13;i++)box(27+i*18,24,3,142,butter);
    // 发样只登鬓角，和当年挂到店里的那张一样。
    piece(g,[38,32,154,32,166,64,141,152,45,145],skin[0][3],brown);
    piece(g,[38,32,152,32,146,126,136,117,133,126,54,122,38,118],dye[0][1]);
    for(let j=0;j<11;j++){
      const x=48+j*9;
      arc(g,x,35,x-2,113+5*(j%2),3,dye[0][2],5);
      box(x-3,51+j%3*3,6,5,dye[0][3])
    }
    oval(g,141,83,14,21,skin[0][2],brown);dot(138,82,7,13,skin[0][3]);arc(g,140,76,144,89,2,tan,2);
    linework(g,[150,121,163,120,165,113,176,114],red,3);
    at(g,217,64,1.25,()=>comb(g,0,0,sky),-.55);
    at(g,221,119,.8,()=>tin(g,0,0))
  }
  function still(g,i){
    const {box,dot,ctx,line}=g;
    ctx.drawImage(room(),0,0);
    if(i===0){
      at(g,137,91,1.05,()=>model(g,0,orders[0].concat(0,0)));
      at(g,221,46,1,()=>braid(g,0,0,13,dye[1],lime));
      frame(g,210,32,21,17,honey,brown);box(213,35,12,2,ivory);
      at(g,80,150,1.8,()=>scissors(g,0,0,red),.5)
    }else if(i===1){
      box(30,22,226,148,brown);frame(g,33,25,220,143,teal);
      frame(g,39,32,93,126,butter,brown);frame(g,43,36,85,119,mint);
      at(g,85,47,1.4,()=>braid(g,0,0,8,dye[1],lime));
      frame(g,69,31,31,18,honey,brown);box(74,35,18,3,white);
      box(47,144,78,8,pink);box(50,146,25,2,tan);
      frame(g,141,32,106,126,pink,brown);
      at(g,193,47,1.1,()=>braid(g,0,0,7,dye[1],lime),-.45);
      for(let j=0;j<4;j++)line(189+j*3,55,173+j*6,40+j%2*5,dye[1][j],2);
      at(g,179,126,1.3,()=>scissors(g,0,0,teal),1.3);
      oval(g,220,133,15,8,lime,teal);dot(220,133,11,5,pink);box(224,123,6,5,white)
    }else{
      at(g,123,92,1,()=>model(g,0,originals[0],true));
      at(g,216,128,1.13,()=>tin(g,0,0));
      oval(g,231,70,36,18,gold,wine);oval(g,231,70,32,14,red,wine);
      dot(221,69,2,2,ink);dot(241,69,2,2,ink);motif(g,4,231,69,.6)
    }
    for(const y of [0,Ht-11]){
      box(0,y,W,11,ink);
      for(let x=4;x<W;x+=15)box(x,y+3,8,5,ivory)
    }
  }
  const takes=[
    ['2017.05.06　正片 09 秒','黑辫还在肩上。镜子右边伸下来一条栗色的，顶头有个蘸过白漆的木夹。'],
    ['2017.05.06　片尾 03 秒','柜里挂着一截栗色毛线，地上一截散成三股。绿皮筋上粘着点白，夹子下端的漆蹭掉了。'],
    ['2018.08.05　第二条 02 秒','报幕的人露着两只耳朵，一条黑辫子在铁盒里盘成两圈。一小截红线搭在边沿。']
  ];
  Q.covers.hctSample=()=>Q.coverCanvas('data-hct="swatches"',W,Ht);
  Q.covers.hctEar=()=>Q.coverCanvas('data-hct="clipping"',W,Ht);

  const num=(n,k,d=0)=>Number.isInteger(n)&&n>=0&&n<=k?n:d;
  const valid=a=>Array.isArray(a)&&a.length===4&&a.every((n,i)=>num(n,labels[i].length-1,-1)===n);
  const matches=(i,a)=>orders[i].every((n,j)=>a[j]===n);
  const equal=(a,b)=>a?.every((n,j)=>n===b[j]);
  const full=s=>s.chairs.slice(0,3).every(c=>!!c.photo);
  const count=s=>s.chairs.slice(0,3).filter(c=>c.photo).length;
  function load(){
    const o=S.guest?{}:S.tasks.hct||{};
    const chairs=names.map((_,i)=>{
      const f=o.chairs?.[i]||{};
      return {style:valid(f.style)?f.style.slice():originals[i].slice(),
        photo:valid(f.photo)&&matches(i,f.photo)?f.photo.slice():null,
        undo:Array.isArray(f.undo)?f.undo.slice(-18).filter(valid):[]}
    });
    const done=chairs.slice(0,3).some(c=>c.photo);
    const max=chairs.slice(0,3).every(c=>c.photo)?3:2;
    if(max===2)chairs[3].photo=null;
    const first=chairs.findIndex(c=>c.photo);
    return {chairs,done,who:num(o.who,max),mode:num(o.mode,3),mix:num(o.mix,100,100),
      kept:chairs[num(o.kept,max)]?.photo?num(o.kept,max):Math.max(0,first),
      note:num(o.note,6),frame:num(o.frame,2),proof:num(o.proof,3)}
  }
  const save=s=>{s.done=count(s)>0;S.tasks.hct=s;persist()};
  const pic=(type,alt,data='',w=W,h=Ht)=>'<canvas data-hct="'+type+'" '+data+' width="'+w+'" height="'+h+'" role="img" aria-label="'+esc(alt)+'"></canvas>';
  const textStyle=a=>a.map((v,j)=>labels[j][v]).join('、');
  Q.hairPrint=()=>{
    const s=load(),i=s.kept;
    if(!s.done||Q.practicing())return null;
    const g=art(null,178,98),photo=s.chairs[i].photo;
    card(g,i,photo);
    g.c.dataset.caption=names[i]+'的发样 · '+textStyle(photo);
    return g.c
  };
  const modes=['轮廓','刘海','发色','发夹'];
  const tab=(act,n,title,on)=>b(act,title,n,'tool','aria-pressed="'+(on===n)+'"');
  function say(s){
    const i=s.who,c=s.chairs[i];
    switch(s.note){
      case 1:return names[i]+'　'+(i===3?'换一点再来，发夹也行。':c.style[0]!==orders[i][0]?'后面想要'+baseNames[orders[i][0]]+'，前面先留着。':'轮廓对啦，前头想试'+bangNames[orders[i][1]]+'。');
      case 2:return names[i]+'　'+lines[i];
      case 3:return '退了一步。已经夹进样册的那张不动。';
      case 4:return '回到进门的样子，旧样册还在。';
      case 5:return '没有更早的一步了，换一件再试。';
      default:return i<3&&matches(i,c.style)?'正是想试的那款！可以留样，颜色和夹子随你挑。':goals[i]
    }
  }
  function choices(s){
    return labels[s.mode].map((name,n)=>
      '<button type="button" class="hct-choice" data-act="hctOpt" data-val="'+n+'" aria-pressed="'+(n===s.chairs[s.who].style[s.mode])+'">'+
      '<canvas width="46" height="42" aria-hidden="true" data-hct="option" data-hct-n="'+n+'"></canvas><span>'+name+'</span></button>').join('')
  }
  function sign(s){
    const i=s.who,c=s.chairs[i],ord=orders[i];
    return '<div class="hct-order">'+pic('target',i<3?'想试'+baseNames[ord[0]]+'和'+bangNames[ord[1]]:'纸娃娃的原样','',76,74)+
      '<div><b>'+names[i]+'想试　'+(i<3?baseNames[ord[0]]+' · '+bangNames[ord[1]]:'随你剪')+'</b>'+
      '<div role="status" class="hct-msg">'+say(s)+'</div></div></div>'
  }
  function record(s,i){
    const a=s.chairs[i].photo;
    return '<figure class="hct-card">'+pic('photo',names[i]+'的前后对照。出门这张是'+textStyle(a),'data-hct-customer="'+i+'"',178,98)+
      '<figcaption><b>'+names[i]+'</b>　'+textStyle(a)+'</figcaption></figure>'
  }
  function album(s){
    if(!s.done)return '<div class="hct-empty">配好前后两样，点「留发样」。三位都点头，还有一位从纸上来的客人。</div>';
    return '<div class="hct-label"><b>镜边的发样册　<span class="hct-count">'+count(s)+' / 3</span></b>'+a('hctAsk','带最新那张去回帖')+'</div>'+
      '<div class="hct-album">'+s.chairs.map((c,i)=>c.photo?record(s,i):'').join('')+'</div>'+
      (full(s)?'<div class="hct-invite">纸娃娃拿着两面镜子来了。'+b('hctGuest','给她也试一个',3)+' '+a('btlSpoon-7','去看看她的两把纸勺')+'</div>':'')
  }
  function cabinet(s){
    const i=s.who,c=s.chairs[i];
    const header='<div class="hct-sign"><b>站前拐角　·　三面镜</b><span>试发样</span></div>';
    if(S.guest)return header+'<div class="hct-visitor">'+pic('glass','站前店内的一面铜边镜子，客人戴着小燕子夹子。')+'<div>访客看橱窗。回到自己的桌面，就能围上蓝布试发样了。</div></div>';
    return header+'<div class="hct-row hct-users">'+names.map((name,n)=>n<3||full(s)?tab('hctGuest',n,name+(s.chairs[n].photo?' ◆':''),i):'').join('')+'</div>'+
      '<div class="hct-set"><div class="hct-glass">'+pic('glass',names[i]+'的试发镜。进门是'+textStyle(originals[i])+'，试样是'+textStyle(c.style))+
      '<div class="hct-slider">'+b('hctMix','进门',0)+'<input type="range" min="0" max="100" step="1" data-hct-wire value="'+s.mix+'" aria-label="拉绳比较，向右看试样，向左看原样">'+b('hctMix','试样',100)+'</div>'+
      '<div class="hct-row hct-tips">'+b('hctMix','一半一半',50)+'<span>拖动镜中拉绳或滑块</span></div></div>'+
      '<div class="hct-pad">'+sign(s)+'<div class="hct-tabs">'+modes.map((v,n)=>tab('hctMode',n,v,s.mode)).join('')+'</div>'+
      '<div class="hct-choices">'+choices(s)+'</div>'+
      '<div class="hct-actions">'+b('hctUndo','退一步')+b('hctReset','重来')+b('hctKeep',c.photo?'换发样':'留发样','','primary')+'</div></div></div>'+album(s)
  }
  function strip(s){
    const [time,desc]=takes[s.frame];
    const options=['那天就剪了真辫子','夹在前面的毛线样辫','剪的是纸燕子'];
    const response=['第一回掉在地上的是哪一件？','第二年才有红线和铁盒。往前看，第一次的圈是绿色的。','对了，柜子和地上各半截。隔了一年多，第二声才轮到铁盒。','那只燕子还飞过卖票的头顶呢。找找柜子里的木夹。'];
    return '<div class="hct-sign"><b>逆光社　·　片尾复绘</b><span>'+time+'</span></div>'+
      '<div class="hct-strip">'+pic('reel',desc)+'<div><div class="hct-row">'+['开柜','落地','收盒'].map((v,n)=>tab('hctFrame',n,v,s.frame)).join('')+'</div>'+
      '<div class="hct-said">'+desc+'</div>'+(S.guest?'':'<b>第一回掉在地上的是哪一件？</b><div class="hct-vote">'+options.map((v,n)=>tab('hctAnswer',n,v,s.proof-1)).join('')+'</div><div role="status">'+(s.proof?response[s.proof]:'')+'</div>')+'</div></div>'+
      (s.proof===2?'<div class="hct-row">'+a('hctClose','听师傅重讲')+a('hctShop','去当一回师傅')+'</div>':'')
  }
  function echo(id,s){
    const i=s.kept;
    const line={
      'trnFare-3':'一角五　我妈看完你这张，要拿绣了八的那块布比比。她说不管围多大，都得给胳膊留个口子。',
      'crnFair-7':'梧桐哨　拿你这张给那位小厨师看了。看了半天也不吭声，往左边靠了一靠，又压扁一边。',
      hctAsk:'小燕尾　两张并排我就认得了，手还没动，发梢先变了个样。下回在边上给我写上日子。'
    }[id];
    return '<div class="hct-reply">'+record(s,i)+'<div><b>镜边留样 · 本机回话</b><div>'+line+'</div><div class="hct-row">'+a('hctShop','进店再试')+
      (id==='hctAsk'?a('trnFare-3','还围布')+a('crnFair-7','给卷毛看'):a('hctAsk','带回当年那一问'))+'</div></div></div>'
  }
  function content(id,s){
    if(id==='hctShop')return cabinet(s);
    if(id==='hctReel')return strip(s);
    if(['hctAsk','trnFare-3','crnFair-7'].includes(id)&&s.done)return echo(id,s);
    if(id==='hctSample'||id==='hctEar'){
      const sample=id==='hctSample',cap=sample?'栗色毛线，长短九格，顶上夹着一只蘸白漆的木夹。':'耳垂底下一排齐的，右边一截红线头。旁边配着那只旧铁盒。';
      return '<figure class="hct-print">'+pic(sample?'swatches':'clipping',cap)+'<figcaption>'+cap+'</figcaption></figure>'
    }
    return ''
  }
  function paint(root,s){
    const i=s.who,style=s.chairs[i].style;
    for(const c of root.querySelectorAll('canvas[data-hct]')){
      const g=art(c,c.width,c.height),n=+c.dataset.hctN;
      switch(c.dataset.hct){
        case 'glass':mirror(g,i,style,s.mix,!S.guest&&matches(i,style));break;
        case 'reel':still(g,s.frame);break;
        case 'swatches':swatches(g);break;
        case 'clipping':clipping(g);break;
        case 'target':{
          const aim=i<3?[...orders[i],style[2],0]:originals[i];
          g.box(0,0,76,74,butter);at(g,38,33,.51,()=>model(g,i,aim,true));break
        }
        case 'option':{
          const sample=style.slice();sample[s.mode]=n;
          if(s.mode===2){
            const h=dye[n];
            for(let j=0;j<5;j++)frame(g,4+7*j,7-Math.abs(j-2)*2,9,29,h[j],h[0]);
            g.star(33,8,white,3)
          }else if(s.mode===3){
            if(n===0){oval(g,23,21,14,14,ivory,wine);g.line(11,31,33,9,wine,2)}
            else motif(g,n,23,21,1.35)
          }else{
            sample[3]=0;
            if(s.mode===0)sample[1]=0;
            else sample[0]=1;
            const large=s.mode===1;
            at(g,23,large?28:20,large ? .52 : .31,()=>model(g,i,sample))
          }
          break
        }
        case 'photo':{
          const j=+c.dataset.hctCustomer;
          if(!S.guest&&s.chairs[j]?.photo)card(g,j,s.chairs[j].photo);break
        }
      }
    }
  }
  function bindWire(root,s){
    const c=root.querySelector('[data-hct=glass]'),slider=root.querySelector('[data-hct-wire]');
    if(!c||!slider||S.guest)return;
    let g;
    const move=(m,keep=false)=>{
      s.mix=clamp(round(m),0,100);
      slider.value=s.mix;
      slider.setAttribute('aria-valuetext','进门 '+(100-s.mix)+'%，试样 '+s.mix+'%');
      const i=s.who,f=s.chairs[i];
      if(!g)g=art(c,W,Ht);
      mirror(g,i,f.style,s.mix,matches(i,f.style));
      if(keep)save(s)
    };
    const place=e=>{const r=c.getBoundingClientRect();return 100*(1-(e.clientX-r.left)/r.width)};
    slider.oninput=()=>move(+slider.value);
    slider.onchange=()=>save(s);
    Q.dragSurface(c);
    c.onpointerdown=e=>{
      if(e.button!==0||!e.isPrimary)return;
      c.setPointerCapture(e.pointerId);move(place(e))
    };
    c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId))move(place(e))};
    c.onpointerup=e=>{
      if(!c.hasPointerCapture(e.pointerId))return;
      move(place(e),true);c.releasePointerCapture(e.pointerId)
    };
    c.onpointercancel=()=>save(s)
  }
  function hydrate(el){
    const nodes=el.querySelectorAll('canvas[data-hct]');
    if(!nodes.length)return;
    const s=load();paint(el,s);
    for(const root of el.querySelectorAll('[data-hct-page=hctShop]'))bindWire(root,s)
  }
  function update(root,s,key,v){
    const before=root.contains(document.activeElement);
    save(s);root.innerHTML=content(root.dataset.hctPage,s);paint(root,s);bindWire(root,s);
    const targets=[...root.querySelectorAll('[data-act]')];
    let next=targets.find(t=>t.dataset.act===key&&t.dataset.val===String(v))||targets.find(t=>t.dataset.act===key)||targets[0];
    if(before)next?.focus({preventScroll:true});
    if(!next)return;
    const view=paper.getBoundingClientRect(),board=root.querySelector('.hct-set,.hct-strip');
    if(!board)return;
    let r=board.getBoundingClientRect();
    const vbox=next.getBoundingClientRect();
    const top=Math.min(vbox.top,r.top),bottom=Math.max(r.bottom,vbox.bottom);
    if(bottom-top<view.height-8)r={top,bottom,height:bottom-top};
    else{
      const lens=board.querySelector('canvas');
      const image=lens?.getBoundingClientRect();
      const section=next.closest('.hct-tabs,.hct-choices,.hct-actions,.hct-vote')?.getBoundingClientRect();
      r=vbox;
      for(const block of [section,image]){
        if(!block)continue;
        const a=Math.min(r.top,block.top),z=Math.max(r.bottom,block.bottom);
        if(z-a<view.height-8)r={top:a,bottom:z,height:z-a}
      }
      if(image&&r.top>image.top&&image.bottom<=r.top){
        paper.scrollTop+=r.bottom-view.bottom+5;
        return
      }
    }
    if(r.top<view.top+4||r.bottom>view.bottom-4)paper.scrollTop+=r.top-view.top-Math.max(4,(view.height-r.height)/2)
  }
  function action(key,v,source){
    if(!key.startsWith('hct'))return false;
    const root=source.closest('[data-hct-page]');
    if(!root||S.guest&&key!=='hctFrame')return true;
    const s=load(),i=s.who,c=s.chairs[i],n=+v;
    if(S.guest){
      s.frame=num(n,2);root.innerHTML=strip(s);paint(root,s);
      root.querySelector('[data-act=hctFrame][data-val="'+s.frame+'"]').focus({preventScroll:true});return true
    }
    function remember(){
      c.undo.push(c.style.slice());if(c.undo.length>18)c.undo.shift()
    }
    switch(key){
      case 'hctGuest':s.who=num(n,full(s)?3:2);s.mix=100;s.mode=0;s.note=0;break;
      case 'hctMode':s.mode=num(n,3);s.note=0;break;
      case 'hctOpt':
        if(c.style[s.mode]!==n){remember();c.style[s.mode]=num(n,labels[s.mode].length-1)}
        s.note=0;s.mix=100;break;
      case 'hctMix':s.mix=num(n,100,100);break;
      case 'hctUndo':
        if(c.undo.length){c.style=c.undo.pop();s.note=3}else s.note=5;
        s.mix=100;break;
      case 'hctReset':
        if(!equal(c.style,originals[i]))remember();
        c.style=originals[i].slice();s.note=4;s.mix=100;break;
      case 'hctKeep':
        s.mix=100;
        if(!matches(i,c.style)||i===3&&equal(c.style,originals[i]))s.note=1;
        else{c.photo=c.style.slice();s.note=2;s.kept=i}
        break;
      case 'hctFrame':s.frame=num(n,2);break;
      case 'hctAnswer':s.proof=1+num(n,2);break;
      default:return false
    }
    update(root,s,key,v);
    if(key==='hctKeep'&&s.note===2)notify(full(s)&&i!==3?'三位齐了，纸娃娃也坐上了椅子。':names[i]+'的两张照片夹进样册了。');
    return true
  }
  Q.modules.push({
    block(r){
      if(!r.id.startsWith('hct')&&r.id!=='trnFare-3'&&r.id!=='crnFair-7')return '';
      const body=content(r.id,load());
      return body?'<section class="hct" data-hct-page="'+r.id+'">'+body+'</section>':''
    },hydrate,action
  })
})();
