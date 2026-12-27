// 桥湾交换日记。桌上只有三位合作人签过字的街景摹件；收件簿、私人留言和未入选的纸条都不录入。
(() => {
  'use strict';
  const A='扁豆荚',B='红圆点',C='晒图蓝',E='向晚',W='窗帘扣',P='纸壳哨',J='小半卷',D='照相丁',Y='燕尾夹',H='三块五',V='值班员小汪';
  function page(id,site,author,at,title,text,opts){
    Q.page(id,site,title,author,at,text,opts);
    return (who,time,body,links=[])=>Q.reply(id,who||author,time,body,links);
  }
  const add=(id,to,label)=>(Q.more[id]??=[]).push([to,label]);
  for(const row of [
    ['slvNews-4','dyrCall','桥湾后来给这一排麻雀做了本交换日记'],
    ['trnLoop-8','dyrPlate','来问白碟子那人，手里拿了两张一模一样的图'],
    ['dv','dyrCut','逆光社 · 一换班，半个圆就换了字'],
    ['room','dyrDesk','桥湾的交换日记　亲手把第四页立起来'],
    ['dyrCall','dyrLens','第一回摄像机看见了什么'],['dyrCall','dyrDesk','借两张公开纸样折一折'],
    ['dyrLens','dyrRule','想来写一张的看这里'],['dyrLens','dyrCut','三年后还是这个机位吗'],
    ['dyrRule','dyrSleeve','取下来的两条透明口袋有多窄'],
    ['dyrCut','dyrRain','有人来晚报问两个人写的字'],['dyrCut','dyrTwin','找那两张小图'],['dyrCut','dyrDesk','给画面接回纸条'],
    ['dyrTwin','dyrColumn','那一小块又登报了'],['dyrRain','dyrBack','片头上面少了什么'],
    ['dyrColumn','dyrWide','看旧带里没有裁掉的屋檐'],['dyrBack','dyrSleeve','装字条的外套单独收着'],
    ['dyrSleeve','dyrCopy','八年后，桌边凑齐了三位'],['dyrPlate','dyrWide','照着压布的办法摊开'],
    ['dyrPlate','dyrDesk','来桥湾给两面各放一条字'],['dyrWide','dyrDesk','把那格镜头折给我看'],
    ['dyrCopy','dyrDesk','试用第四页的摹本'],['dyrPod','dyrDesk','扁豆荚留了个朝东的位子'],
    ['dyrDot','dyrDesk','红圆点留了个朝西的位子'],['dyrBlue','dyrDesk','来试试晒图蓝那道折痕']
  ])add(...row);

  Q.people[A]={id:'dyrPod',ico:'fish',sig:'我来开窗。嚯，早就有人在了。',online:'铛子上第一锅起皮以前',
    hobby:'守早市豆腐摊，抄鸟踩在账纸边上的脚印',friends:[C,B,P],avatars:['2008 两瓣绿船','2012 豆浆上浮起一座桥','2020 绿口袋里的早雀']};
  Q.people[B]={id:'dyrDot',ico:'moon',sig:'寻一块红，盖住灭不了的小亮点。',online:'橱窗那盏灯关了以后',
    hobby:'给百货店橱窗换景，试拍一秒钟亮几盏灯',friends:[A,C,J],avatars:['2008 玻璃上的胭脂点','2011 窗里的半盏橙灯','2020 钉歪的月亮招牌']};
  Q.people[C]={id:'dyrBlue',ico:'folder',sig:'印歪的那一份归我，正好折个东西。',online:'等最后一张蓝图晾好',
    hobby:'印图，给窄窗台搭微型屋檐，收旧摊的挂历架',friends:[A,B,J],avatars:['2008 两头蓝的纸卷','2012 夹在屋顶的木夹子','2020 檐下两张小板凳']};
  Q.doorbell.dyrPod=['路过我这儿，门口石头上留个印子就成。我每天早上数一遍。有一串脚丫老爱围着井盖兜圈。','兜几圈就走？','要看井盖边上今天有没有水。水够它把肚皮浸到，就蹬一阵小腿，起来甩我一脸。','slvNews-4','它家的队伍排到桥湾了'];
  Q.doorbell.dyrDot=['小印子我印在橱窗外头啦。屋里也有个一模一样的，我俩隔着玻璃对掌。','里头那只手归谁？','归我呀。这一扇有两层，晚上我往前一凑，鼻尖就碰着两个鼻尖。拍橱窗的人最怕这一手。','dyrLens-3','看玻璃把谁也收进去了'];
  Q.doorbell.dyrBlue=['小脚印底下给你衬张蓝纸，周围空一圈。咱俩一人捏住一头，别抖。','捏稳了，接下来呢？','把纸搭在铅笔盒上，掀开一条缝儿往下看。你的脚印有了雨棚。我那窗台上的布也想搬进来。','trnLoop-8','有这么一块布，四角站了哨'];
  
  const pod=page('dyrPod','home',A,'2008-03-07 05:42','摊子开在天还没亮那一头',
    '我爸留我守豆腐。板上画着十五个正字，擦到第三个，后头两横动起来了。一只麻雀，站在账纸的边边上，尾巴搁在账里。',{skin:'lemon',tags:'豆腐 早市 桥湾 记账 早雀'});
  pod(P,'2008-03-07 08:11','我也起早。推车经过的时候听你问，爹，这个正咱卖出去没有。');
  pod('','2008-03-07 11:27','爹给它添了两只脚。');
  pod(C,'2008-05-08 17:08','问一声，明早能不能来借你那块小黑板，我写六个字，等你来擦。');
  pod('','2011-10-17 05:30','爹现在眼睛花了，我把每个正字写得有块豆腐那么大。记账记到九点，膀子伸过去碰着对面卖菜的秤。');
  pod(B,'2011-10-17 20:16','我关窗时想起你那个黑板。贴移门上呀，写到哪推到哪。');
  pod('','2012-01-04 06:09','推到底了，今天写的第一个正字在店里收钱，最后一个在外头冻着。');
  pod('','2020-06-12 05:44','换我爹记了。我去磨豆子。出来看看纸角，他添了一只浑身毛还湿着的小家伙。');
  pod(W,'2020-06-12 14:17','湿着的那个要是肚子底下少几撮灰，昨儿来我这里喝过水。');
  
  const dotHome=page('dyrDot','home',B,'2008-03-08 21:12','衣裳换完了，模特还不肯回家',
    '打烊后把假人往库房搬。手往橱窗里面一伸，她胳膊上挂着一小截袖子，袖子另一头卡在玻璃门缝里。外头卖袜子的大姐趴着看半天，问我今天算不算她加班。',{skin:'vinyl',tags:'橱窗 玻璃门 换景 百货店'});
  dotHome(D,'2008-03-09 08:00','那天袖子上有个红点吧，我洗出来还当片子刮坏了。');
  dotHome('','2008-03-09 21:37','打折贴，搁肩头风一吹就往下滑。算了，我拿来当头像。');
  dotHome(C,'2008-05-09 13:28','后窗那条木板空着么？立起来一小片，让摆字的人站店里。');
  dotHome('','2011-09-10 22:11','刚教第一个徒弟换灯泡，自己从梯子上下来，屁股上粘着七张半价。');
  dotHome(A,'2011-09-11 06:40','你们昨晚招牌上少个货字，桥湾百店，一开门就有这许多家？');
  dotHome('','2012-02-18 22:13','货字补了。新来的把红点贴我杯底下，一喝水大伙就乐。');
  dotHome('','2020-06-11 22:32','歇几天。老百货换了大玻璃，要请我回去给当年的假人量肩宽。接电话的时候先伸手量了量自己的。');
  dotHome(J,'2020-06-12 12:08','我那件拍片用的风衣，肩上俩海绵垫，借你凑凑。');

  const blueHome=page('dyrBlue','home',C,'2008-04-18 16:39','一刀下去多一个阁楼',
    '小铺里裁图，我往往留个宽边。中午吃完饭，对着门口一溜二层楼，照样子折。今天左边那家多一扇气窗，我一刀下去，他隔壁也得了个阁楼。',{skin:'sea',tags:'晒图铺 图纸 纸房子 纸屋 折纸'});
  blueHome(A,'2008-04-18 17:26','豆腐摊那一格不要太干净。上回卷帘门刷完漆，一个礼拜还有小孩骑着车认不出自家楼。');
  blueHome('','2008-04-18 18:14','送你半块橡皮，正好给摊上切着卖。');
  blueHome(B,'2008-05-09 21:45','板子借到啦。窗户窄，摆件朝两边放都行，别让擦玻璃的人扫下去。');
  blueHome('','2011-01-15 11:37','调去新桥那家印图了。小铺关门，楼倒是能搬，拿一只装皮鞋的盒子兜住，整条街跟着上公交。');
  blueHome(V,'2011-01-15 15:08','进站前听见有人争靠窗的位子，说是拿来给一片屋顶晒晒。');
  blueHome('','2012-05-08 11:16','鞋盒刚寄出去。小汪收一下，那条街尾巴上掉下一块牌子，塞在填缝的报纸里。');
  blueHome('','2020-06-14 10:06','铺子里腾出张桌子，礼拜天拿来给人修折坏的立历。修着修着发现有的月份过了十一年还没翻。');
  blueHome(A,'2020-06-14 11:51','人家有个五月特别高兴，不许你替他翻。');


  const call=page('dyrCall','press',E,'2008-05-08 07:10','招两位会早起或会熬夜的，给小麻雀写交换日记',
    '去年烧饼摊那包芝麻漏在路上，送信的人回头一看，路边站了好长一排。到今年，早市的人还会蹲下来查数。桥湾百货愿意借后窗。每天两班，在一张画上换着写一句，凑够一星期送到报亭来。',{
      board:'读者会',tags:'桥湾 麻雀 交换日记 交换日纪 观察日记 早市 接力写字 橱窗',
      detail:'栖川晚报　桥湾读者会\n一日一页，自周一算起。只收想贴出来的街景小条，字数看窗户宽窄。各人随身的小本子请收好。\n报名的找门口写黑板的人。',links:[['slvNews-4','那一排是怎么来的']]});
  call(P,'2008-05-08 07:43','送芝麻那个人报个名，只能周六替半天。来晚了的话，算我爸的。');
  call(A,'2008-05-08 08:04','早的我包。五点半到六点，锅边等着，手里正闲着支笔。');
  call(B,'2008-05-08 08:30','晚的算我一份。来我这捡红纸头么？从价签下边裁，背后没字。');
  call(C,'2008-05-08 11:31','先把尺寸告诉我。两人一页，一周七张，我拿硬纸给裱一下。');
  call(E,'2008-05-08 12:18','第四天轮到拍片，纸得立得稳。天擦黑来拍一次，第二天早上补拍前一班。');
  call(A,'2008-05-08 12:53','隔一天它飞了，明早补拍的怎么知道是哪只？');
  call(J,'2008-05-08 13:28','我去拍的是各位的字呀。鸟愿意来，叫它也挤一挤。');
  call(B,'2008-05-08 21:23','后窗下面一排旧号码牌，最小那块有我两巴掌大。明天借你。');

  const rule=page('dyrRule','room',V,'2008-05-11 15:20','桥湾借窗一周，接班请把小条照横线送进去',
    '明早开始。后窗边看见一个圆，早班的人在圆底下接一句。晚班隔着玻璃看好，再叫看店的换条。各写各见到的。咱们借来放上网的只有这几张小画和同意贴的短句。',{
      tags:'接班 交换日记 公共日记 桥湾 换条 小圆 横线 展览',links:[['dyrCall','报名的那天'],['dyrBlue','找裁图的人']]});
  rule(C,'2008-05-11 15:33','要是窗台上的纸一头翘着，朝里推一推。那道硬棱别压死，收工以后我还要拿它站起来。');
  rule(A,'2008-05-11 15:44','我以为塞进写意见的那个小铁箱。');
  rule(B,'2008-05-11 16:09','我才从铁箱边上回来。那里头有个人问下个礼拜卖不卖皮筋。你写只麻雀，他们准去进一笼。');
  rule(V,'2008-05-11 16:45','意见箱归百货的人管。咱们给看后窗的师傅，是他替你插到横线上。');
  rule('纸飞机','2008-05-12 07:41','第一天就画了个圆圈。真随便写？');
  rule(A,'2008-05-12 08:23','我写我见着的。一个小伙子追着顶草帽跑，跑掉一只凉鞋。');
  rule(B,'2008-05-12 21:34','晚上凉鞋还在。我就写了句「脚先回家了」。');
  rule(E,'2008-05-13 10:16','那个小伙子找到报亭要鞋，买走两张晚报。划算。');

  const lens=page('dyrLens','dv',J,'2008-05-15 22:05','后窗第四天，橱窗里多了一个扛机器的',
    '由铺子外边往里拍，背后这条街也跑进去了。回来一看，白天那句我漏了，光录到天黑这边新换的小纸条。明早去找守门的重摆一回。',{
      board:'外拍日常',tags:'桥湾 玻璃 反光 第四天 第四页 日记 逆光 小圆',links:[['dyrRule','怎么个换法']]});
  lens(B,'2008-05-15 22:10','你走了还在？锁门前我听见里面有人咳了一声。');
  lens(J,'2008-05-15 22:23','嗓子疼，钻到大褂底下去了。蹲那儿等一只肯过来的。');
  lens(Y,'2008-05-15 22:42','玻璃上有个比纸还大的小半卷，肩上立着一只，往那头找。');
  lens(A,'2008-05-16 06:10','刚补拍完。鸟在真肩上么？人家肩膀动了它怎么不跟着动。');
  lens(D,'2008-05-16 08:26','电线上那只吧。镜头挪低两寸，它就坐到你帽檐上去了。');
  lens(J,'2008-05-16 10:31','刚把两段凑一块，各留十来秒。师傅说不用重摆，一伸手就有，我欠他一顿早饭。');
  lens(C,'2008-05-16 11:07','把他伸手那截也留着。我做出来摆不平的时候想看看人家怎么扶。');
  lens(J,'2008-05-16 15:28','留着。放映那份从手拿开开始，前头有师傅的脸，我没问他。');

  const cut=page('dyrCut','dv',J,'2011-09-09 19:28','旧站换图试试，桥湾第四页是谁把上句擦了',
    '翻出那周的片子。早和晚各截一张，字条位置空出来。还请当年那两位各接一句，交给我换上去。两个钟点用同一个地址，早六点换早的，晚六点换晚的。',{
      tags:'交换日记 第四页 网页轮班 截图 半个圆 半边 刷新 桥湾',links:[['dyrLens','隔着玻璃的那一周'],['dyrCall','谁在换班']]});
  cut(A,'2011-09-09 19:40','三年了我想问一下，晚班的那年怎么把我那句「落在这儿」改掉了？');
  cut(B,'2011-09-09 20:10','我还想问你啊！我下午看时是「第四页」，底下一片白。人家说我要是空着不填，马上就装到下一天去了。');
  cut(A,'2011-09-09 20:31','是圆底下那根蓝线吧？师傅请我拿短一点的铅笔，我把字写给他，他插上去我才走。');
  cut(J,'2011-09-09 20:46','我这两张放大看，都是第四页，圆上头歇了一只。来，原班人马补一次。');
  cut(A,'2011-09-10 06:14','换好了。我又多画了三粒。按一下刷新键看看。');
  cut(B,'2011-09-10 19:04','刚改完，哪来的三粒？我收到的小图，圆下面没东西。图是从哪张接着改的？');
  cut(J,'2011-09-10 19:19','我给你们各发了自己那班的底图，你们改完我照时辰换。谁都别把别人的删掉啊，我还得拿去印。');
  cut(A,'2011-09-11 06:27','早上看又有了。隔着一条街我拿你当橡皮擦这么久，等会去跟你赔个礼。');

  const twin=page('dyrTwin','pic',B,'2011-09-11 20:27','两张第四页.jpg，拖进同一只文件夹先改名',
    '从小半卷那里要来两张准许登的底图。白天那张左边一抹红，夜里右边像有块蓝。这么点宽都能往我眼镜里钻。两张都叫第四页，电脑问换不换，我没敢点。',{
      tags:'第四页.jpg 交换日记 同名文件 麻雀 桥湾 早晚 换图 裁剪',links:[['dyrCut','是谁来请我改图']]});
  twin(D,'2011-09-11 20:35','别动原件。另存，一个叫早，一个叫晚。你发上来的这俩，我替你在底下各垫一条黑边？');
  twin(A,'2011-09-11 20:46','红的像我那口锅后头挂的围裙。别截，我想看看我家门脸那几年什么样子。');
  twin('','2011-09-11 21:05','能寄给我的只有窗台上这一点，窗户外头的人没问过。');
  twin(Y,'2011-09-11 21:38','两只鸟的尾巴一道长，电线倒过来了。');
  twin(J,'2011-09-12 08:09','就是这。跟你那双鞋一样，稍微调个个儿，左鞋穿到右脚上。');
  twin(B,'2011-09-12 12:29','我去试，把一张左右翻。结果第四页三个字也翻了。');
  twin(D,'2011-09-12 13:10','字方向都对，拍的时候八成挪了位置。后面看见的线也许根本就有两根。');
  twin(A,'2011-09-12 14:32','两家卖豆腐的都有。难道还有第二个我，早上在街那头喊？');

  const rain=page('dyrRain','press',E,'2011-09-14 07:25','半个圆接什么好？桥湾在等两张小字条',
    '早市说拿烧饼接。橱窗说拿灯接。这两家拿到的都是一只麻雀踩着半个圆。早上的那张登在昨天的报尾，有人胶水刷得飞快，把晚上的一张贴到了它上面。',{
      board:'报尾接画',tags:'桥湾 圆圈 半张饼 街灯 小字条 接画 报尾 交换日记',links:[['dyrTwin','底图摆在一起'],['dyrCut','早晚换班的网页']]});
  rain(H,'2011-09-14 07:48','那位大伯刚来。他说掀不开了，问能不能再买份昨天的。');
  rain(A,'2011-09-14 08:36','我那一张是新添的芝麻，报纸上只剩两个点。我可画了三个。');
  rain(E,'2011-09-14 10:42','最靠下的那个，落在报纸的折缝里。拿筷子压一压呢。');
  rain(B,'2011-09-14 12:06','灯底下短短的两条呢？左一条，右一条，给人照路。');
  rain(H,'2011-09-14 12:32','都在。这边报亭连着下了三天雨，油墨不干，叠一块儿还往人家饼上照。');
  rain(P,'2011-09-14 15:27','称报纸的看见两张粘一起，比谁都乐意给你揭开。先拿来吹风。');
  rain(H,'2011-09-14 17:43','大伯不要揭。昨晚点灯下吃烧饼，正是他那张嘴。');
  rain(A,'2011-09-15 06:21','那我早上歇一歇，下一份让那位大伯接。');


  const column=page('dyrColumn','press',H,'2012-01-09 07:41','二手报亭，半张饼底下多了一条短腿',
    '去年有读者把早晚两张接画糊在一起，今天他端了只搪瓷盘给我看。糨糊给泡开了，两张纸在水上滑过去，一停，半张饼自己长出条腿。',{
      board:'报亭找图',tags:'接画 搪瓷盘 错版 烧饼 芝麻 短腿 交换日记',
      detail:'报尾存样，字条摹写\n早市　吃不完，留一半。\n晚班　晚归的，借点亮。\n小字是二〇一一年新填。二〇〇八年轮值的原条另存。',links:[['dyrRain','问那位买旧报的读者']]});
  column(A,'2012-01-09 08:02','饼底下到现在也不该有腿。我拿个油纸袋来接它。');
  column(B,'2012-01-09 09:30','我那灯往下伸了两条光。借一条给它，就能独脚跳。');
  column(H,'2012-01-09 10:12','大伯说你们这几句话贴完，挺适合贴到门口挡风。一进门，家里人知道给留了饭。');
  column(V,'2012-01-09 12:17','他愿意的话，把盘子借我们看几天？纸揭下来退给他。');
  column(H,'2012-01-09 13:23','他要那盘子给腊肠沥油。里面的字我叫他描，两位自己填的也来验一验。');
  column(B,'2012-01-09 21:20','灯下面是「借点亮」，上回有人抄成借电量，看得我还跑去柜台把插座腾出来了。');
  column(A,'2012-01-10 06:08','早市字都对。第四页那一行底下偏了一点，我那纸条左头有个三角，不是破的。');
  column(C,'2012-01-10 11:43','三角那袋是我裁的，图纸夹子崩了个齿，压哪儿哪儿一个尖。站着看，尖头朝墙。');

  const back=page('dyrBack','dv',Y,'2012-04-28 18:34','给那只鸟补一格屋檐，谁记得机子放哪头',
    '想拿桥湾那页做片头。碟子上开头就蹦到那只鸟。拿起机器以前，总有段掖袖子、掸灰、调焦之类的零碎吧？我得知道外头有没有一条檐。',{
      tags:'桥湾 第四页 摄像机 老带 片头 屋檐 裁掉 交换日记',links:[['dyrLens','那天是怎么拍的'],['dyrColumn','有字的两张谁拿着']]});
  back(J,'2012-04-28 19:21','问过老师了，教室的带子随柜子去了新楼。录的时候我搭了把伞。看见花边也有可能是伞。');
  back(B,'2012-04-28 20:42','我擦橱窗那一面时不见你搭什么伞，倒有个跟着我转的黑扣子。');
  back(J,'2012-04-28 20:55','扣子是镜头盖子。晚上没有伞，第二天才找来的。');
  back(A,'2012-04-29 06:17','撑的是我们家卖豆腐的红伞，送回来的时候伞把上还晾着条擦汗的毛巾。');
  back(D,'2012-04-29 09:31','上一年有人问画那两抹边，一边红一边蓝，先找到红的了？',[['dyrTwin-2','提围裙那位']]);
  back(B,'2012-04-29 14:06','蓝也有。里面顶上有一溜蓝格子帘，早晨卷起，天一黑就放。');
  back(Y,'2012-04-30 12:39','先留空。片头只上同意登出来的两幅小图，两边伸出去的等原带。');
  back(C,'2012-05-08 12:05','我有个鞋盒，街口玻璃那块我照样子折过。送到北栈了，先比一下高度。',[['dyrBlue-5','寄出的那一箱']]);

  const sleeve=page('dyrSleeve','room',V,'2012-05-10 15:16','一间百货店，拆到最后里头有两个窄口袋',
    '晒图蓝寄来一条纸街。挪开玻璃纸糊的后窗，掉出两条透明的口袋样子。拿报纸上那两句量，长短几乎一样。要还原当年柜台上的小东西，缺一张看得见整扇窗台的图。',{
      board:'纸上街景',tags:'纸街 鞋盒 纸袋 透明 字条 三角口 双缺 第四页',
      detail:'桥湾百货，纸模型一件。随箱两条旧插套，外包一张报纸。\n一条左边缺个尖，一条右边并排两道槽。报上新写的灯和饼还在报亭。',links:[['dyrBack-8','这箱东西的来路'],['dyrRule','借窗时怎么放进去']]});
  sleeve(C,'2012-05-10 15:44','房子是缩小的，那两条是当初真用过的。从旧硬纸上取下来，我怕胶蹭到一块去，分开垫在小窗里。');
  sleeve(A,'2012-05-10 16:28','尖口那个能咬纸，这我记得。另一个是哪来的？');
  sleeve(C,'2012-05-10 17:11','每张我都贴两条。有的纸嫌太宽，师傅把多出来的折过去。第四天的还得问他。');
  sleeve(B,'2012-05-10 21:12','右头那两道是我拿打价签的钳子夹过。我要抽纸，手滑，夹两下才出来。');
  sleeve(J,'2012-05-11 09:17','录像带没找到，盒子先找着了。标签是老师用废名片剪的，半个教字。');
  sleeve(V,'2012-05-11 10:19','真能站起来的话，借我们放一晚上。模型里那个才有指甲盖大，我吃午饭已经把它吹跑一回了。');
  sleeve(C,'2012-05-11 11:02','把后窗底下那块皮筋绷住，吃一大碗热面也吹不走。');
  sleeve(A,'2012-05-11 11:40','别在他那儿吃。我这儿给留张桌，豆花上来一口没动也能吹半天。');

  const plate=page('dyrPlate','press',E,'2020-06-12 08:10','四只白碟子压住一块蓝，谁想起十二年前的后窗',
    '窗帘扣写把旧布摊在窗根，拿碟子压角。红圆点来问我要两只碟子。她说借来压旧报，压完想给我们看一排站着等饭的麻雀。现在碟子在她手上，鸟去了哪儿？',{
      board:'旧物新用',tags:'交换日记 蓝布 麻雀 白碟子 桥湾 橱窗 第四页',
      links:[['trnLoop-8','窗帘扣昨天铺的那块布'],['dyrColumn','两张滑来滑去的纸']]});
  plate(W,'2020-06-12 09:12','我那四只藏进橱柜了。五点多钟开窗，鸟没见着，我先叫碟子晃得睁不开眼。');
  plate(B,'2020-06-12 09:36','我也让它晃了一下。压住报纸朝正上头一照，盘子边和我们那半个圆贴得正好。');
  plate(H,'2020-06-12 11:16','大伯又来过一回，泡过那两张都给我了。你这两份干的，缺哪个角我这里给补。');
  plate(A,'2020-06-12 13:24','我给你们送两盘豆花，搁那儿接着照。能把我也照进去吗？');
  plate(J,'2020-06-12 14:33','人先不照。百货开后门那天，我们去拍一段窗台好不好？我可以找老师把旧机子借出来。');
  plate(C,'2020-06-12 16:01','找的时候问老师，柜子顶上那只纸屋里有没有一卷带。以前给他折过一个套子，烟囱是拔带用的。');
  plate(B,'2020-06-12 18:31','怪不得问他要录像他给你找房子。礼拜天十点钟，咱们把铺子后窗空出来。');
  plate(E,'2020-06-12 19:23','碟子都回来啦。第二只底下沾着片旧价签，我拿这个去找谁打对折？');

  const wide=page('dyrWide','dv',J,'2020-06-14 16:54','桥湾试放，前头三秒是空窗，师傅把纸端起来了',
    '从老师的小纸屋里抽出一盘，第一次翻出来先看见自己的大拇指。往后倒一点，等师傅松开手。屋脊中间一道折，两边各写了第四页。给各位看的这格只留桌上的纸，师傅、路人和橱窗里的人影全让开。',{
      board:'同意重画的片格',tags:'交换日记 立起来 两面 早晚 折页 桥湾 日记本 第四页 旧录像 纸屋',
      links:[['dyrPlate-6','烟囱能拔出什么'],['dyrBack','拖了八年的片头'],['dyrTwin','比对那两张同名图片']]});
  wide(B,'2020-06-14 17:16','我在店里，蓝帘底下，往右伸手，横线就冲着我。你们那条红边跟我隔着一个尖顶啊。');
  wide(A,'2020-06-14 17:34','我清早站街上。师傅把窗子推开，尖口冲我伸出来。我还以为晚上你把我的纸扯下来，扔了。');
  wide(B,'2020-06-14 17:53','我把自己上一回的抽出来还夹坏了袋子。你那半边我隔着玻璃摸不着。');
  wide(C,'2020-06-14 18:12','那道硬棱是我压的。头三天平放，四号那天机器来了，师傅才把它支开，好从两头拍。');
  wide(J,'2020-06-14 18:38','截成小图正好把那个顶裁了。两张图分两班往同一个地方贴，谁看都像是擦了一遍重写。');
  wide(E,'2020-06-14 18:57','给两位赔一碟芝麻。以前有人拿着两张不一样的日报来问，我还叫人家回去刷新。');
  wide(V,'2020-06-14 20:11','旧带子放回老师家。两条老插套我能翻出来，先把肯给人看的两句挑好，做一张两边都能接着写的。');
  wide(Y,'2020-06-14 20:52','请准我画一遍他手放开以后的样子。缺的那点屋檐，原来就这么长啊。');

  const copy=page('dyrCopy','room',V,'2020-06-16 10:12','第四页摹写约定，谁家小本子都请留在自己家',
    '经扁豆荚、红圆点和晒图蓝同意，重做桥湾第四页。取二〇〇八年的折式、二〇一一年的两句报尾接画，旁边添两条试笔留作比较。只用三位点过头的图样。',{
      board:'纸上街景',tags:'交换日记 对折 摹本 早班 晚班 接条 纸屋 试笔 交换曰记 交唤日记',
      detail:'借展清单\n一张可立的屋顶，两片接画、两片试笔。红伞朝街，蓝帘朝店。不要往纸样上写名字，也用不着拆开谁的随身本。',links:[['dyrWide','重画的是这一格'],['dyrSleeve','两种插套'],['dyrRain','画上的小记号']]});
  copy(A,'2020-06-16 11:23','我准的是「吃不完，留一半」。给我爹看的那一本我已经带回去，早饭卖出去几块，他有自己的算法。');
  copy(B,'2020-06-16 12:54','我那句也行，「晚归的，借点亮」。把往下照的两笔描长点。相片上发虚，一点都不亮堂。');
  copy(C,'2020-06-16 14:25','长点可以，你别把它续到纸底，底下我留了个地方插屋檐。图纸、折法，都拿去用吧。');
  copy(J,'2020-06-16 16:37','我的片格也让你们照样子画。裁完剩下那截，别搁在台面上。');
  copy(Y,'2020-06-16 17:08','两张试笔我补了个荷包蛋、一把小雨伞。谁要用来比，都给。');
  copy(A,'2020-06-16 17:39','伞柄还会打弯，这个要搁在窗口，哪天准能钓着一只鸟。');
  copy(B,'2020-06-16 20:45','拿小细绳子系一截在檐口吧。柜台外边风小，得找个轻的东西让它动一动。');
  copy(V,'2020-06-17 09:10','留出挂的位置了。想换什么自己换，印上去又得排队等晒图蓝下个礼拜天。');

  const desk=page('dyrDesk','room',C,'2023-08-17 08:13','桥湾交换日记 · 替第四页搭个檐',
    '小汪把纸屋借回来了。两张小画转个面，各接回一条报尾的字。都接好就撑起来，给屋脊挑一枚风标。原来那个跑报纸的和管窗帘的都托我带一张成品回去。',{
      board:'北栈手工桌',tags:'交换日记 交换曰记 交换日纪 交唤日记 日记交换 写日记 折页游戏 纸屋 桥湾 半个圆 轮班 麻雀 第四页',
      detail:'公开摹件　桥湾第四页\n上半圆留在旧画上，下半圆画在字条上。你可以翻转纸架，也可以拿下字条重来。早班记住三粒芝麻，晚班找两束灯光。\n只在本机挂出，原件照旧。',
      links:[['dyrCopy','准许借出的东西'],['dyrWide','看屋顶立起来'],['dyrRain','报纸上数芝麻和灯光'],['slvNews-4','回去看第一排鸟'],['trnLoop-8','去看窗根的白碟子']]});
  desk(A,'2023-08-17 08:31','我拿饼来试过，三个点都全。再不许你给我浸在水里了，泡大了咽不下。');
  desk(B,'2023-08-17 09:08','营业员来借了个试样。她说摆到收银那个台子上，一面写找您的零，一面提醒自己别忘了找。');
  desk(P,'2023-08-17 09:34','谁说我是跑报纸的？收纸的。我爹以前在车前头夹过一块板子，能不能借我试试这款？');
  desk(W,'2023-08-17 10:15','管窗帘那个是我。给我留一份，我拿来给门外那几位报菜名。');
  desk(J,'2023-08-17 11:07','老站那边我把日期挪到边上，省得以后哪位又以为一天到晚都在看同一班。');
  desk(C,'2023-08-17 11:42','门口有风，放低些。挂在屋檐下的那件你随时来换，我用长尾夹，手掰就能开。');
  desk(Y,'2023-08-17 12:20','那一对夹子从我袖子上摘下来用吧，腾点地方好端盘子。',[['capFoley-1','人家以为我袖子上挂的什么']]);
  desk(A,'2023-08-17 13:49','人家来要你端的盘子。我给他翻到写字这边，他说吃不完留一半好呀，豆花能不能也算。');


  const ink='#262639',wood='#673443',oak='#a35236',tan='#dc8954',honey='#ffc35a',cream='#ffedbe',milk='#fffbe6',red='#cd3342',rose='#ff7666',
    plum='#632d55',violet='#59427a',night='#27325a',blue='#2c5b92',lake='#24839a',sky='#89d7df',light='#b6eed5',pine='#165656',green='#499851',pear='#bae25d';
  function board(g,x,y,w,h,color,edge=ink){
    const {box:b}=g;
    b(x+1,y,w-2,h,edge);b(x,y+1,w,h-2,edge);b(x+1,y+1,w-2,h-2,color);
  }
  function bird({dot:d,pt,box:b,line:l,poly:p},x,y){
    l(x-3,y+4,x-3,y+7,wood);l(x+1,y+4,x+1,y+7,wood);
    p(ink,[x-6,y-2,x-14,y-5,x-9,y+2,x-3,y+4]);
    l(x-11,y-3,x-5,y,tan,2);
    d(x-1,y,8,6,ink);d(x-1,y,7,5,tan);d(x+1,y+2,5,3,cream);
    d(x+4,y-5,6,6,ink);d(x+4,y-5,5,5,oak);d(x+5,y-3,4,3,cream);d(x+6,y-6,1,1,ink);pt(x+6,y-7,milk);
    b(x+9,y-4,4,2,ink);b(x+9,y-4,3,1,honey);b(x+2,y-3,2,2,wood);
    d(x-4,y,5,3,wood);b(x-6,y-2,6,1,honey);b(x-7,y,4,1,tan);
  }
  function dish(g,x,y){
    const {dot:d,box:b}=g;
    d(x,y+2,13,5,ink);d(x,y,13,5,blue);d(x,y,12,4,milk);d(x,y,9,3,sky);d(x,y,8,2,milk);
    b(x+8,y-3,2,2,blue);b(x+6,y-2,2,1,blue);
  }
  function lamp(g,x,y){
    const {dot:d,line:l,box:b}=g;
    b(x-2,y-12,5,6,ink);d(x,y,9,9,wood);d(x,y,8,8,red);d(x,y,6,8,rose);d(x,y,3,8,honey);
    b(x-4,y-9,9,2,ink);b(x-4,y+8,9,2,wood);b(x-1,y+10,3,4,honey);l(x,y+10,x,y+14,red);
  }
  function flag(g,x,y,k){
    const {box:b,dot:d,line:l,poly:p}=g;
    b(x,y-8,1,8,ink);
    if(k===0){
      l(x-8,y+8,x+7,y,wood,2);d(x+6,y-2,5,2,pine);d(x+8,y-3,4,2,pear);
      d(x-4,y+1,4,3,green);l(x-7,y,x-2,y+3,pear);d(x+4,y+5,3,3,red);b(x+4,y+4,2,1,cream);
    }else if(k===1){
      b(x-3,y-2,7,4,ink);b(x-2,y-1,5,2,honey);
      p(red,[x-4,y+1,x+5,y+1,x+6,y+14,x,y+10,x-5,y+14]);b(x-3,y+2,2,8,rose);
    }else{
      d(x,y+3,6,5,wood);d(x,y+3,5,4,honey);b(x-7,y+4,15,3,wood);b(x-6,y+4,13,1,cream);
      d(x,y+9,2,2,tan);b(x-2,y+1,3,2,milk);
    }
  }
  const portraits=[
    g=>{const {poly:p,dot:d,line:l}=g;p(pine,[1,10,29,19,19,27,8,25]);p(green,[2,10,29,18,19,24,9,22]);
      for(const a of [9,15,21]){d(a,9+a/3,4,4,pine);d(a,9+a/3,3,3,pear);g.pt(a-1,8+a/3,milk)}
      l(4,27,12,27,milk);l(17,29,27,29,blue)},
    g=>{dish(g,16,22);g.wire(4,19,28,19,-11,wood);g.wire(4,20,28,20,-8,honey);
      for(let a=6;a<27;a+=5)g.box(a,Math.round(9+(a-16)**2/16),1,6,oak);g.star(22,5,milk,2)},
    g=>{bird(g,16,15);board(g,3,17,26,13,pine);g.box(5,20,22,7,green);
      for(let i=6;i<28;i+=3)g.pt(i,25,pear);g.star(21,22,cream)},
    g=>{board(g,4,3,24,26,blue);g.box(6,5,19,21,sky);g.line(7,18,20,5,milk,2);g.line(11,18,23,6,milk);
      g.dot(18,19,8,8,plum);g.dot(18,19,7,7,red);g.dot(16,17,3,3,rose);g.star(15,16,milk,2)},
    g=>{board(g,3,3,26,26,night);lamp(g,15,15);g.box(4,17,24,3,wood);g.box(5,17,22,1,tan);g.box(4,4,4,23,blue)},
    g=>{const {line:l,dot:d}=g;l(3,5,26,9,ink,2);l(9,7,9,13,wood);l(23,9,23,14,wood);
      d(16,19,11,9,night);d(16,18,8,7,honey);d(19,15,7,7,night);g.star(21,17,milk,2);d(26,7,2,2,red)},
    g=>{board(g,3,8,26,16,blue);g.box(5,10,22,11,sky);for(const a of [5,26]){g.dot(a,16,4,9,ink);g.dot(a,16,3,8,blue);g.dot(a,15,2,6,light)}
      g.line(11,16,16,11,milk);g.line(16,11,21,16,milk);g.box(13,16,7,4,blue)},
    g=>{g.poly(ink,[1,24,16,7,31,24]);g.poly(lake,[3,24,16,10,29,24]);g.box(5,22,22,6,cream);g.box(13,22,6,6,wood);
      board(g,12,3,7,15,tan);g.dot(15,11,2,2,wood);g.box(14,4,2,6,cream);g.box(6,25,4,3,red)},
    g=>{g.poly(blue,[0,11,16,1,31,11]);g.box(1,10,30,3,pine);for(const a of [4,18]){
      board(g,a,18,11,5,a===4?red:lake);for(const j of [1,8])g.box(a+j,23,2,6,wood)}
      g.star(16,15,milk,2)}
  ];
  [A,B,C].forEach((who,i)=>Q.people[who].avatars.forEach((s,j)=>Q.portrait(s.slice(5),portraits[i*3+j])));
  
  // 四条都从那道水平接缝起笔。形状、针口和文字三种线索不靠颜色区分。
  const slips=[
    ['挡一挡，小阵雨。','弯钩伞柄 · 圆边'],
    ['吃不完，留一半。','三粒芝麻 · 左边尖口'],
    ['晚归的，借点亮。','两束灯光 · 右边双槽'],
    ['喜欢熟的，翻个面。','一枚蛋黄 · 花边']
  ];
  const shifts=['早班 · 街外','晚班 · 店里'];
  const tags=['一枝豆叶','红布尾巴','小铜铃'];
  const notes=['一阵风过来，叶子先点头，麻雀才敢往前走。','檐边一闪，有个卖布的抬头说，这颜色我家去年也有。','隔着玻璃听不见，照着铃舌来回的样子，正好能打拍子。'];
  function strip(g,x,y,n){
    const {dot:d,line:l,box:b,poly:p}=g;
    for(let j=0;j<14;j++){
      const r=Math.round(Math.sqrt(196-j*j));
      b(x-r,y+j,2*r+1,1,wood);b(x-r+2,y+j,2*r-3,1,[lake,honey,rose,milk][n]);
    }
    if(n===0){l(x,y+2,x,y+17,ink,2);l(x,y+17,x-5,y+17,ink,2);l(x-5,y+17,x-5,y+14,ink,2);b(x-8,y+3,4,1,sky)}
    if(n===1){for(const [a,v] of [[-7,5],[-1,9],[4,4]]){l(x+a,y+v,x+a+2,y+v-2,oak,2);l(x+a,y+v,x+a+2,y+v-2,milk)}}
    if(n===2){b(x-4,y+10,9,3,wood);b(x-2,y+2,4,8,honey);l(x-3,y+14,x-8,y+18,tan,2);l(x+3,y+14,x+8,y+18,tan,2)}
    if(n===3){d(x,y+4,6,6,tan);d(x,y+3,5,5,honey);b(x-3,y+1,4,2,milk);for(const a of [-8,-2,4,8])d(x+a,y+10,3,2,milk)}
    if(n===1)p(oak,[x-29,y+2,x-24,y+7,x-29,y+12]);
    if(n===2)for(const j of [2,8])b(x+24,y+j,5,3,blue);
  }
  function street(g,evening){
    const {box:b,pt,star,dot:d,grad}=g;
    grad(0,118,...(evening?[night,violet,rose]:[sky,light,cream]));
    d(40,22,12,12,evening?cream:honey);
    if(evening){d(45,18,11,11,night);for(const a of [13,76,115,204,269])star(a,5+(a*3)%20,cream,a%3?1:2)}
    else for(const a of [64,225]){d(a,15,14,4,milk);d(a+10,13,8,5,milk)}
    for(let i=0;i<14;i++){
      const x=i*22-5,y=32+(i*37)%25;
      b(x,y,20,56,evening?night:lake);b(x+3,y-5,8,6,evening?night:lake);b(x-1,y,22,2,ink);
      for(let j=0;j<2;j++)for(let k=0;k<3;k++)b(x+3+8*j,y+6+10*k,4,6,evening?(k===j?oak:honey):sky);
    }
    b(0,86,288,32,wood);b(0,88,288,27,tan);b(0,88,288,2,cream);
    for(let i=0;i<50;i++)b(i*47%288,92+i*19%21,3+i%8,1,i%2?oak:honey);
    for(const x of [5,276]){b(x,0,7,90,wood);b(x+1,0,2,89,tan);pt(x+4,49,milk)}
  }
  function numberFour(g,x,y,col){
    board(g,x-7,y-8,15,17,milk,col);
    g.line(x+2,y-5,x-4,y+1,col,2);g.box(x-4,y+1,10,2,col);g.box(x+2,y-5,2,11,col);
  }
  function panel(g,side,n,offset=0){
    const {box:b,dot:d,line:l,poly:p}=g,x=offset+60;
    board(g,x-55,16,110,91,cream,wood);
    b(x-52,20,104,83,milk);b(x-52,21,104,4,side?blue:red);
    for(let a=-49;a<51;a+=9)b(x+a,22,4,2,side?sky:cream);
    for(const a of [-48,43]){b(x+a,28,5,5,oak);b(x+a+1,29,2,2,honey)}
    for(let i=0;i<6;i++)b(x-48,37+8*i,96,1,'#d9d9b6');
    numberFour(g,x-34,42,side?blue:red);
    d(x,60,14,14,wood);d(x,60,12,12,side?rose:honey);
    if(side)b(x-2,47,4,12,cream);else l(x-8,54,x-4,51,milk,2);
    bird(g,x-4,39);
    b(x-50,60,100,30,'#f5e5b9');b(x-50,60,100,1,blue);
    if(n!==-1){b(x-48,61,96,26,milk);strip(g,x,61,n)}
    else for(let i=-11;i<=11;i+=2){const r=Math.round(Math.sqrt(196-i*i));b(x+i,59+r,1,2,oak)}
    if(side)for(const j of [64,70])b(x+30,j,4,3,blue);
    else p(oak,[x-30,63,x-35,68,x-30,73]);
    for(const x0 of [-39,16]){b(x+x0,94,22,2,tan);b(x+x0,98,11,1,wood)}
  }
  function flat(g,side,n){
    street(g,side);
    if(side){
      lamp(g,246,33);
      for(let x=5;x<63;x+=10){g.box(x,0,10,65,blue);g.box(x+2,0,5,66,sky);g.box(x+2,55,5,3,milk)}
      g.box(5,61,58,3,night);
    }else{
      g.box(44,11,4,80,wood);g.poly(red,[-9,32,45,3,92,32]);g.poly(rose,[21,32,45,4,63,32]);
      for(let x=0;x<86;x+=13)g.dot(x,31,7,4,red);
    }
    g.dot(146,105,80,8,oak);panel(g,side,n,84);bird(g,45,88);dish(g,243,98);
    if(!side)bird(g,254,78);else g.star(237,51,cream,2);
  }
  function folded(g,k,evening){
    const {box:b,poly:p,wire,line:l,dot:d}=g;
    street(g,evening);wire(10,11,277,11,12,ink);bird(g,68,12);
    d(144,101,97,10,oak);p(wood,[46,82,143,19,242,82,234,101,55,101]);
    b(60,79,169,21,cream);b(66,87,156,11,tan);b(139,67,9,35,wood);
    p(wood,[34,83,139,18,150,18,253,83,251,89,34,89]);
    p(cream,[39,83,141,21,147,21,248,83]);p(milk,[144,21,147,21,248,82,144,82]);
    for(let i=0;i<4;i++){
      b(93-11*i,51+i*7,46+11*i,1,'#d9d9b6');b(149,51+i*7,44+11*i,1,'#d9d9b6');
    }
    l(43,81,140,22,red,3);l(146,22,244,81,blue,3);
    b(44,80,98,4,red);b(146,80,99,4,blue);b(141,20,6,67,wood);b(143,20,2,65,honey);
    numberFour(g,131,43,red);numberFour(g,157,43,blue);
    for(let i=0;i<2;i++){
      const x=110+68*i;
      d(x,60,14,14,wood);d(x,60,12,12,i?rose:honey);b(x-16,61,33,16,cream);
      if(k>=0)strip(g,x,61,i+1);l(x-19,60,x+19,60,oak);
    }
    bird(g,141,12);if(k>=0)flag(g,144,96,k);dish(g,44,101);bird(g,250,89);
  }
  function artFor(c){
    const g=art(c,c.width,c.height),key=c.dataset.dyr,n=Number(c.dataset.dyrN);
    if(key==='slip'){
      board(g,0,0,62,26,milk,oak);g.box(2,2,58,2,sky);strip(g,31,4,n);
    }else if(key==='both'){
      street(g,false);panel(g,0,-1,18);panel(g,1,-1,150);
    }else if(key==='flat')flat(g,n,Number(c.dataset.dyrPick));
    else folded(g,n,c.dataset.dyrPick==='1');
  }
  const cv=(key,n,pick,alt)=>'<canvas '+(key==='slip'?'width="62" height="26"':'width="288" height="118"')+' data-dyr="'+key+'" data-dyr-n="'+n+'" data-dyr-pick="'+pick+'" '+(alt?'role="img" aria-label="'+alt+'"':'aria-hidden="true"')+'></canvas>';
  Q.covers.dyrTwin=()=>Q.coverCanvas('data-dyr="both"',288,118);


  const legal=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
  function read(){
    const t=S.guest?{}:S.tasks.dyr||{};
    const pair=[0,1].map(i=>legal(t.pair?.[i],3)?t.pair[i]:-1);
    const ok=pair[0]===1&&pair[1]===2;
    const done=t.done===true&&legal(t.published,2);
    return {side:t.side===1?1:0,pair,ok,up:t.up===true&&ok,tie:legal(t.tie,2)?t.tie:0,
      done,published:done?t.published:-1,night:done&&t.night===1?1:0,day:Q.recordedDay(t.day)};
  }
  const btn=(key,text,v='',on)=>b('dyr'+key,text,v,'dyrBtn',on==null?'':'aria-pressed="'+on+'"');
  const way=(...buttons)=>'<div class="dyrRow">'+buttons.join('')+'</div>';
  function examine(s){
    const k=s.side,n=s.pair[k];
    if(n===-1)return k?'蓝帘放下，街上黑了。哪一句能照人回家？右边有两道槽。':'红伞底下，刚出炉的半个圆。小雀在找能啄的那几粒。左边缺个尖。';
    if(n===k+1)return s.ok?'两班都接好了。沿纸背的硬棱，把它撑起来。':
      (k?'两束光正好从窗里往外照。':'三粒芝麻，凑齐了一整只烧饼。')+'翻去'+shifts[1-k].slice(0,2)+'接另一条。';
    if(n===0||n===3)return (n===0?'伞柄戳到底下的横线了。':'这颗蛋黄摊到纸边去了。')+'这是燕尾夹的试笔。'+(k?'换有两束光的字条。':'换左边有个尖口的字条。');
    return k?'闭店以后这头亮灯。把饼留在早市，直接换成有双槽的。':'晨光里不用开灯。灯留给晚班，这里换三粒芝麻那张。';
  }
  function edit(s){
    return '<div class="dyrTools"><strong>挑字条，点另一条就能换</strong><div class="dyrSlips">'+slips.map(([t,d],j)=>
      '<button type="button" class="dyrSlip" aria-pressed="'+(s.pair[s.side]===j)+'" data-act="dyrSlip" data-val="'+j+'">'+cv('slip',j,0,'')+
      '<span>'+t+'<small>'+d+'</small></span></button>').join('')+'</div>'+
      way(btn('Other',s.side?'翻去早班':'翻去晚班'),btn('Clear','拿下这条'),btn('Stand','立起第四页'))+'</div>';
  }
  function reward(s){
    return '<aside class="dyrKeep">'+cv('house',s.published,s.night,'留在桥湾的成品，屋檐下挂着'+tags[s.published])+
      '<div><b>桥湾后窗　·　'+(s.night?'打烊前':'开门时')+'　'+tags[s.published]+'</b><p>'+notes[s.published]+'</p>'+
      way(a('slvNews-4','纸壳哨收到了吗'),a('trnLoop-8','窗帘扣拿去做什么'),a('dyrWide-5','看看社里的片头'))+'</div></aside>';
  }
  function renderDesk(s,tip=''){
    if(S.guest)return '<figure class="dyrArt">'+cv('both',0,0,'两张同名的第四页，一抹红一抹蓝，鸟站在上半个圆上。')+
      '<figcaption>交换日记公开摹样。两班的旧图都在，字条留给校对席来配。</figcaption></figure>';
    const k=s.side,n=s.pair[k];
    const alt=s.up?'两边写着第四页，早市留半张饼，晚班借一盏灯。檐下挂着'+tags[s.tie]:
      shifts[k]+'，小鸟下方是半个圆。'+(k?'右边两道凹槽。':'左边一个尖口。')+(n<0?'横线上空着。':'接着「'+slips[n][0]+'」');
    const caption=s.up?'街外留半张饼　／　店里借一盏灯':(k?'蓝帘 · 双槽':'红伞 · 尖口')+'　'+(n<0?'下半圆等你来接':slips[n][0]);
    const stage=s.up?'<div class="dyrTools"><strong>给檐口添一件东西</strong>'+way(...tags.map((t,i)=>btn('Tag',t,i,s.tie===i)))+
      '<p>'+notes[s.tie]+'</p>'+way(btn('Flat','摊平看看'),btn('Post',s.done?'换挂这一版':'挂回桥湾'),btn('Again','再折一张'))+'</div>':edit(s);
    return '<section class="dyrDesk" aria-label="桥湾交换日记">'+
      '<div class="dyrHead"><b>后窗　第四页</b><span>公开接画摹件　·　只留本机</span></div>'+
      '<div class="dyrBench"><div class="dyrStage">'+way(...shifts.map((t,i)=>btn('Side',t,i,i===k)))+
      cv(s.up?'house':'flat',s.up?s.tie:k,s.up?k:n,alt)+'<div class="dyrCaption">'+caption+'</div></div>'+
      '<div class="dyrRight"><div class="dyrNote" role="status">'+(tip||(s.up?'同一个网页轮流换图。纸支起来，橱窗内外却能各留一条。':examine(s)))+'</div>'+stage+
      '</div></div><div class="dyrGuide">'+a('dyrRain','查报尾的三粒和两束')+a('dyrCopy','可用纸样的约定')+
      (!s.up?btn('Again','清空试摆'):'')+'</div>'+(s.done?reward(s):'')+'</section>';
  }
  const returns={
    'slvNews-4':[P,['爹把豆叶夹在车把上。还没出巷子，扎饼袋的绳子也系到这根枝上了。','红布从报纸堆里探个头，后头推车的说，今天可算看见你拐弯了。','爹试着吹一声老纸哨，车架上的铜铃答了一声。后头那排鸟全偏了头。']],
    'trnLoop-8':[W,['小枝在碟沿上点了点。刚换的清水里，麻雀的脸一张变成三张。','红尾巴扫到最边上那只碟子。我又添了个小杯，给它也占一份。','早上开窗，铜铃碰着白碟子。队伍都站好了，我还在找拖鞋。']],
    'dyrWide-5':[J,['片头最后一笔，让豆叶伸到画框外面去了。','我剪到布条打结那一下，红伞和蓝帘都没裁。','留了三秒给铃铛。有个小观众提早用嘴替它响了一下。']]
  };
  function block(r){
    if(r.id==='dyrDesk')return renderDesk(read());
    if(r.id==='dyrTwin')return '<figure class="dyrArt">'+cv('both',0,0,'两张小图各有一个上半圆，左图有一个尖口，右图有两个凹槽。')+'<figcaption>同名底图摹件　·　早班左边一个尖，晚班右边两道槽</figcaption></figure>';
    if(r.id==='dyrWide')return '<figure class="dyrArt">'+cv('house',-1,0,'窗台上的屋脊两边各有一张画。')+'<figcaption>照公开片格重画　·　两个朝向各有一张画</figcaption></figure>';
    if(!S.guest&&Object.hasOwn(returns,r.id)){
      const s=read();if(!s.done)return '';
      const [who,lines]=returns[r.id];
      return '<aside class="dyrEcho">'+cv('house',s.published,s.night,'送回来的纸屋，挂着'+tags[s.published])+
        '<div><b>'+Q.postDate(s.day)+'　'+who+'收到了'+tags[s.published]+'</b><p>'+lines[s.published]+'</p>'+a('dyrDesk','带回桥湾第四页')+'</div></aside>';
    }
    return '';
  }
  function paint(el){for(const c of el.querySelectorAll('canvas[data-dyr]'))artFor(c)}
  function action(key,val){
    if(!key.startsWith('dyr'))return false;
    if(S.guest||S.hidden||here().id!=='dyrDesk')return true;
    const root=document.querySelector('#paper .dyrDesk');
    if(!root)return true;
    const s=read(),n=Number(val);
    let tip='',focus=key,match=val;
    if(key==='dyrSide'&&legal(n,1))s.side=n;
    else if(key==='dyrAgain'){
      s.side=0;s.pair=[-1,-1];s.up=false;s.tie=0;focus='dyrSide';match='0';
      tip=s.done?'试摆已清空。换挂以前，原来那份还在后窗。':'纸摊平了。先找早班那三粒芝麻。';
    }else if(!s.up){
      if(key==='dyrOther')s.side=1-s.side;
      else if(key==='dyrSlip'&&legal(n,3)){
        s.pair[s.side]=n;if(s.pair[1-s.side]===n)s.pair[1-s.side]=-1;
      }else if(key==='dyrClear')s.pair[s.side]=-1;
      else if(key==='dyrStand'){
        if(!s.ok){s.side=s.pair[0]!==1?0:1;tip='先接好'+shifts[s.side].slice(0,2)+'。'+examine(s)}
        else{s.up=true;focus='dyrTag';match=String(s.tie)}
      }else return true;
    }else if(key==='dyrTag'&&legal(n,2))s.tie=n;
    else if(key==='dyrFlat'){s.up=false;focus='dyrStand';match=''}
    else if(key==='dyrPost'){
      if(!s.done||s.published!==s.tie||s.night!==s.side)s.day=Q.playerDay();
      s.published=s.tie;s.night=s.side;s.done=true;
      tip='屋檐下挂好了'+tags[s.tie]+'。纸屋下方有三封回话。';
    }else return true;
    s.ok=s.pair[0]===1&&s.pair[1]===2;
    S.tasks.dyr=s;
    const y=root.getBoundingClientRect().top;
    root.outerHTML=renderDesk(s,tip);
    const host=document.querySelector('#paper .dyrDesk');
    paint(host);
    const next=Array.from(host.querySelectorAll('[data-act]')).find(el=>el.dataset.act===focus&&el.dataset.val===String(match));
    if(next){next.focus({preventScroll:true});next.scrollIntoView({block:'nearest',inline:'nearest'})}
    if(key==='dyrPost')host.querySelector('.dyrKeep').scrollIntoView({block:'nearest'});
    else if(Math.abs(y-host.getBoundingClientRect().top)>32||host.querySelector('.dyrNote').getBoundingClientRect().top<document.getElementById('paper').getBoundingClientRect().top)notify(host.querySelector('.dyrNote').textContent);
    persist();return true;
  }
  const sent=t=>t.dyr?.done===true&&legal(t.dyr.published,2);
  Q.echoPlace(P,sent,'slvNews-4','收旧报的车头多了一间小屋');
  Q.echoPlace(W,sent,'trnLoop-8','窗台上来了一件报菜名的新东西');
  Q.echoPlace(J,sent,'dyrWide-5','剪进片头的那一格终于露出了两头');
  Q.modules.push({action,block,hydrate:paint});
})();
