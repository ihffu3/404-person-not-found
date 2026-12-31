(() => {
  'use strict';
  const N='话梅核',W='透光纸',B='蓝胶带',M='耳机棉',A='向晚',Y='燕尾夹',F='糯米纸',D='电波糖';
  const add=(id,to,label)=>(Q.more[id]??=[]).push([to,label]);
  function post(id,site,title,author,at,text,opts){
    Q.page(id,site,title,author,at,text,opts);
    return (who,time,body,links=[])=>Q.reply(id,who||author,time,body,{links});
  }
  add('abcNews-2','cbxNote','多跑一趟，想起蓝顶亭里有人多听了一句');
  add('ktfWind-4','cbxWind','捂住半边耳朵，蓝亭里还听得见什么');
  Q.echoPlace(M,t=>t.cbx?.saved,'ktfWind-4','报风稿旁，留着你选的那一阵风');

  const ring=post('cbxRing','press','借问，昨晚蓝顶电话亭里谁找我',N,'2007-07-22 07:49',
    '我去露天电影那边送东西，蓝顶电话亭响了。头两声我叫里面的人接，第三声才看清里面那人也提着一兜话梅，玻璃把我给照进去了。扯开门，听筒里头一句就把我问住了，「长脖子的，今天晚上吃什么？」',
    {board:'街坊来信',tags:'电话亭 公话亭 磁卡 蓝顶 露天电影 话梅 听筒 打电话 谁找我 接电话 长脖子的晚饭',
      detail:'我听见外边人笑，一抬头，布上有只长脖子的，张着嘴。我说啃月亮呗。那边又问吃几个，我说先咬一口。月亮真让它啃了一口！我急着去送东西，后头说的什么没听清。\n我没去过那个亭子，昨儿头一次。谁这么有把握，一定是我路过？',
      links:[['cbxWing','当天露天场借椅子的帖子'],['cbxCard','玻璃后面那张卡'],['cbxAsk','六年以后还在问']]});
  ring('三块五','2007-07-22 08:02','昨儿我也在，你不接，我正要去。你到底给谁送了话梅，前头三排都闻到了。');
  ring('','2007-07-22 08:10','送放片子的人。剩几颗回家还得交账，我一路都不敢舔手。');
  ring('纸飞机','2007-07-22 08:44','门上贴了个挺大的「请接」，里面还画个大耳朵。我以为请接后头少俩字，接什么呢。');
  ring(B,'2007-07-22 09:16','红听筒是我们台里借那块玻璃挂一晚上。你要是把隔壁青的提起来，里面只有插卡的字。');
  ring('','2007-07-22 09:23','我先提了青的，换了红的才听见。左边右边都试了，你们在那头等得急不急？');
  ring(B,'2007-07-22 09:45','我只管往门上粘字。来回按过三遍，响铃合着门板一块响，我跟着直揉耳朵。');
  ring('晚报体育组','2007-07-22 12:03','后排那排小板凳我们数了好几遍，怎么收回来多一只。有没有人昨天坐在玻璃房子门口了？');
  ring('','2007-07-22 12:18','我垫脚那只！下回去拿。腿上有我妈刻的一道杠，她认出来我又得去跑一趟。');

  const wing=post('cbxWing','dv','周六加个小场，椅子不够，自带矮凳',Y,'2007-07-19 20:04',
    '大银幕还在缝边。场地小，进来把伞放在长桌底下，别占半张凳子。两卷之间得等一会儿，坐得住的替我看好中间那盏台灯。灯脖子松，手一放自己就给大伙鞠躬。',
    {board:'露天场',tags:'逆光社 露天电影 换卷 矮凳 台灯 暑假 晚场',
      links:[['cbxRing','带小板凳来的人'],['cbxScreen','在后排架过一次小机器']]});
  wing(W,'2007-07-19 20:16','灯的事交给我。要两根冰棒棍，一根直的一根拐弯的。直的留着当尺。');
  wing('小半卷','2007-07-19 20:42','我带几张薄纸来，太透了就贴两层。请问大银幕往哪边挪？');
  wing('','2007-07-19 21:03','离蓝顶亭再远一张桌子。去年开场一声响，胆小的那位隔着玻璃还把眼睛捂严实了。');
  wing(B,'2007-07-20 12:18','我们台里那块红牌子写好了。我带凳子，不坐，挂东西用，能不能给我圈个地方。');
  wing('','2007-07-20 13:02','贴着长桌就行。要挂的东西别挡灯，前回放到半截，墙上多了件白背心。');
  wing(W,'2007-07-21 16:55','直的那根是给我的吗，拿到手一头粘着半袋盐。我先替你们把它洗干净。');
  wing('小半卷','2007-07-22 09:33','散场灯没点亮，蓝亭旁边我拣了一张小卡。卡背后两个小圆点，谁丢的？',[['cbxCard','照片在这边']]);

  const card=post('cbxCard','pic','谁的公话磁卡？两个眼儿，一袋酸的','小半卷','2007-07-22 09:29',
    '卡片掉在话梅袋和小板凳中间，沾了点盐。正面画着蓝顶亭，背面靠边有两个白点。卡套里有一张叠过的小纸，伸手一摸哗啦响，纸留给来认的人自己看。',
    {board:'失物小图',tags:'公用电话卡 磁卡 电话卡 蓝顶电话亭 两个点 话梅袋 梅子 认领',
      detail:'只放图案这一面。把卡举到太阳底下，两点就发亮，真能透光。',
      links:[['cbxRing','提一袋话梅的是谁'],['cbxHole','后来拿这两个孔做了点事']]});
  card(N,'2007-07-22 12:27','凳子是我的，袋子是我的，这个不是。我上回拿去听完一出故事，交给妹妹给娃娃当砧板了。');
  card(W,'2007-07-22 13:08','能不能先别扔？纸上是不是印了半朵淡黄的小花？我这儿的圆全是从那张上剪的。');
  card('','2007-07-22 13:22','能看见一片黄的，花不花的说不上来。你自己过来瞧。我人在门口，夹着书的那个。');
  card(B,'2007-07-22 14:41','找到啦。用空那张我给他们垫台灯腿，散场灯一撤，谁也没想起来。');
  card(N,'2007-07-22 15:06','顺便替我看看袋子里头剩几颗，我已经在账本上写了一个零，我妈拿铅笔在旁边画个问号。');
  card('','2007-07-22 15:18','一颗，瘪了的。有个人说带回家给你妹妹。凳子记得来拿，左边那条腿上还粘着张节目单。');
  card(W,'2007-07-22 16:11','花找着一瓣，剩下几瓣风吹跑了。纸我先留着，夹在七月那场的单子里。');

  const wind=post('cbxWind','radio','电话亭那只红听筒，捂着一边听，另一边呢',M,'2013-07-20 16:40',
    '我学着报风的时候总捂住左边这只耳朵。今天去旧器材室，翻出一只红听筒，耳朵那头贴了句话「让他听见外面」。我试着把左手放下来，门外有个小子正在用鞋尖踢一张空汽水瓶盖。',
    {board:'江面夜话',tags:'电话听风 电话亭 红听筒 蓝顶 公共电话 堵耳朵 话筒线 磁卡电话 露天场',
      links:[['ktfWind-4','哪只手写了个西字'],['cbxAsk','有人记得外面在放什么'],['cbxBox','到蓝顶亭里试接一回']]});
  wind(B,'2013-07-20 16:56','我字有这么丑？最下边让一块布缠住的地方还有两行，念来听听。');
  wind('','2013-07-20 17:04','「换卷，灯亮了再按。见他回头就问。」剩下的沾着胶，我怕把字一块儿撕下来。');
  wind(D,'2013-07-20 17:21','边上那张画着耳朵的纸谁拿走了？我借了给人录音的，请他们瞧见耳朵先别开口。');
  wind(N,'2013-07-20 18:42','我这辈子统共接过一回公话亭的红听筒。那年正放长脖子的，我拿它给幕后的人说片子呢。');
  wind('','2013-07-20 18:53','中间一截弹簧线差点回不去了。一提起来长一大截，有人挂完电话还拿它拴着小板凳。');
  wind(N,'2013-07-20 19:27','那是我的。我去拿的时候凳子上只有一张单子，拿回家一看，正好给我妈垫算盘。');
  wind(W,'2013-07-21 09:12','哪张单子？七月那场我这里只有前半张。缺的那半截边上有没有个淡黄的花印？');
  wind('','2013-07-21 10:32','翻过来有个小圆凹，闻着倒真有点话梅味。你们把自家留的半张都拿出来吧。',[['cbxReplay','后来三个人各带来一样东西']]);

  const ask=post('cbxAsk','press','晚报找片子，有只长脖子的啃了一口月亮',N,'2013-07-21 07:32',
    '六年前今天，蓝顶亭旁边放过一部片子。老人家耳背，我想找个没多少人说话的给他看。记得是圈小凳子，换卷的时候还放了个短的，讲了只长脖子的怎么吃晚饭。放别的也行，老人家说少不了那个月亮。',
    {board:'读者来信',tags:'长脖子的晚饭 长颈鹿 吃月亮 电影 露天放映 公用电话 片名 话梅',
      detail:'当时我在亭子里，一边看见它张嘴，一边跟听筒里的人讲。你问我是什么颜色，白白的一个大圆，中间有一朵花。讲到它啃月亮，我还用手给比了个圆，也不知道那头听明白了没有。',
      links:[['cbxRing','第二天一早我写的'],['cbxWing','换卷借了盏灯'],['cbxScreen','有人找到了后半截']]});
  ask(A,'2013-07-21 08:25','我替你去翻翻演出栏。老人家要是着急看，今天下午先带他过来找个座儿。');
  ask('','2013-07-21 08:43','他不肯去，正在门口跟人下棋。小时候带我去，从不坐最里头，说我一坐下就要喝水，一喝水就要出去。');
  ask('晚报体育组','2013-07-21 09:02','我倒记得是中间那盏灯，看得清我坐人家凳子上了。给你留了个位置，你没过来。');
  ask('','2013-07-21 09:07','去年我拿糖纸试过剪一个，老人家说我这只吃完了还跟没吃一样，肚子不会鼓。');
  ask(Y,'2013-07-21 10:26','当天有两卷，都长。中间有一张手填的纸条，借出去半张。灯上还粘着一瓣花。');
  ask(W,'2013-07-21 11:48','另一瓣我带来了。有机会跟你家老人学学怎么让它鼓肚子吗？我那时候用拳头顶，顶到半截手就酸。');
  ask('','2013-07-21 12:04','你也做过？那集叫什么？我现在就去借。');
  ask(W,'2013-07-21 14:12','你找那盒子怕得找一阵子。先找张薄得能照见手指的纸，找好了拿到放映室来。',[['cbxHole','后来那张纸跟了我几年']]);

  const screen=post('cbxScreen','dv','七月露天场背面，怎么还有一只手','小半卷','2014-01-05 15:35',
    '清理旧盘，看到一小段影子，标的名字是「白背心」。头一格正是件白背心，挂在凳子上。有人挪开凳子，露出一盏台灯，灯前有个长得很像袜子的家伙在追一张纸。',
    {board:'放映室',tags:'露天电影 逆光社 幕后 影子戏 灯影 长颈鹿 长脖子的晚饭 手影 片段',
      detail:'从幕布后边拍过去，字全是反的。画外人念「我把凳子往外挪一点」，跟着有人问「那边说什么」。一张大圆纸和一只没剥开的橘子在灯边并排躺着。背心又过来了。',
      links:[['cbxWing','那年借过的台灯'],['cbxAsk','来问片名的那位'],['cbxReplay','那边到底说了什么']]});
  screen(W,'2014-01-05 15:50','不是袜子，拿我妈糊鞋样用的硬纸剪的。右耳朵没剪开，远点看有点像个茶壶把。');
  screen(N,'2014-01-05 16:21','怪不得它肚子能瘪下去。原来真有只手在后边。朝灯伸过去那一截是手背吧。');
  screen('','2014-01-05 16:42','套着半只黑袖套的是手背。再往右挪一点，亮亮的一个方块是玻璃，那边也过来一个人。');
  screen(B,'2014-01-05 16:54','那只红听筒就挂在玻璃上。线从门框底下过，绕过两张空凳子到幕后，另外一头拿布包了三层。');
  screen(Y,'2014-01-05 17:12','哪位报名跟我做一回？我去抱灯。顺便把那件白背心也找回来，省得大家一有空档就看我。');
  screen(W,'2014-01-05 17:33','我来。我自己带纸，灯前那张大圆别先撕了，等对面说要几口。');
  screen(N,'2014-01-05 17:48','这话有点耳熟。要是对面不啃月亮，换成什么？橘子？');

  const hole=post('cbxHole','pic','旧电话卡背后，两个亮点让谁拿走了',W,'2014-01-12 09:24',
    '一张早已用完的卡，灯底下垫过一回就沾了一圆圈胶。举在眼前正好挡住光，剩下两个针眼。我在放映室门口举了半个钟头，进来的人都说我在替谁看家。',
    {board:'老物件',tags:'公话磁卡 旧电话卡 蓝亭 针眼 两个小孔 灯影 纸片 星星',
      detail:'拿硬纸在卡后头慢慢走，先亮一只眼，再亮两只，再慢慢合上。往下摁一下纸，整条长脖子就坐下了。小朋友说它刚吃饱，让它睡一觉。',
      links:[['cbxCard','刚捡到的样子'],['cbxScreen','台灯底下装了什么'],['cbxBox','拿一张自己留着']]});
  hole(B,'2014-01-12 10:03','是那会儿拿图钉上墙扎出来的。头一颗钉歪了，拔掉重钉，人家说你给我们整出个秤砣。');
  hole(N,'2014-01-12 10:18','昨天老人家看完回去，用棉被裹着我的袖口让我站门外，他屋里关灯，问我看见什么。');
  hole('','2014-01-12 10:57','门外也能看见那对眼睛吗？我的卡带回来了呀。');
  hole(N,'2014-01-12 11:14','门上还挂着两颗老大老亮的铜钉子，黑天看一眼，叫它先吃，我等一会儿。');
  hole(Y,'2014-01-12 14:12','我把昨天想吃的全记下来了。生煎、带鱼、桂花糕。桂花糕那位特地回来说，不要袋子。');
  hole('','2014-01-12 14:25','生煎我要是撑不圆，麻烦昨儿那位再把老棉被借我一角。');

  const replay=post('cbxReplay','radio','蓝亭小会 · 两个听筒给谁讲电影',B,'2014-01-18 19:13',
    '把那句写在胶布下面的话找全了。揭下来费了两个人四只手，翻过来才知道有半截是我自己的采购单。「红线借到礼拜一，要是没人接，多问一回。」纸边上还钉着一片硬得能割手的橘子皮。',
    {board:'旧物招领',tags:'蓝顶电话亭 红听筒 电话回线 透光纸 话梅核 影子戏 吃月亮 现场点戏 露天电影',
      detail:'三人围坐，以下为这次碰面的文字记录。\n透光纸　我躲在幕后，原计划来人先问晚饭。说月亮，我就举纸；说吃水果，拿手里那只橘子。\n话梅核　我老觉得我先看见它咬了才给你讲。\n蓝胶带　你第二天一早怎么写的？\n话梅核　我说先咬一口。呀，我还给它派活儿了。\n透光纸　派了两回。一口还是两口，我得等你说完，才能把我妈那张花纸撕开。',
      links:[['cbxRing','翻出当年原帖'],['cbxScreen','灯旁有两样晚饭'],['cbxBox','再拨一回，这次换你开口']]});
  replay(N,'2014-01-18 19:39','我讲了六年我给人说过一场电影，今天回家改个口，说我请一位长脖子的吃了一顿晚饭。');
  replay(W,'2014-01-18 20:08','我之前以为说话那个是自己人，扯着嗓子问了两遍，让他收摊后帮我把台灯抬回去。');
  replay('','2014-01-18 20:27','没接到最后那一句，人家送完话梅已经走了。抬回去的是借凳子坐过的那位。');
  replay(M,'2014-01-18 21:22','玻璃门里还能听到外面笑，知道为什么不让我堵死一只耳朵了。那时候要有人给他提个馊主意呢？');
  replay(N,'2014-01-18 21:33','有个小孩在我后边喊，给它吃口玻璃。我看他都把脸贴上去了，拿手指敲了敲，那口玻璃上还有个手印。');
  replay(W,'2014-01-19 08:42','幸亏你没听他的。我在灯前把手举了半天，就怕听筒响了说要来个透明的。');
  replay('','2014-01-19 10:20','红的只借了那一晚。等我把接线盒收回来，亭子照旧用青的插卡打。下回咱在电台网页上借两只耳朵。');
  replay(D,'2015-02-14 17:19','借来了。开窗能看见幕布，风也替你留着了。',[['cbxBox','蓝顶亭，门没关']]);

  const boxPage=post('cbxBox','radio','蓝顶公共电话亭 · 长脖子的晚饭',D,'2015-02-14 16:20',
    '把蓝顶亭挪上网页，给你留好一张磁卡。插卡，拿起听筒，照值班条按两位。灯下等开饭的、亭外等风的、还有个拎着糕袋的，都等你搭句话。',
    {board:'江面夜话',tags:'公共电话亭 公用电话亭 蓝顶电话亭 蓝色电话亭 电话亭 公话亭 磁卡 电话卡 打电话 电话听风 接电话 电话听节目 老电话 话亭 电话留言 插卡 拨号 长颈鹿 长脖子 露天电影 电话停 电活亭 电话庭 瓷卡 磁咔 电话机 电话小游戏 磁卡电话 電話亭 電話卡',
      detail:'借了两只听筒的样子，做成一只，磁卡就夹在底下。每听一段，选一句，卡面会多一幅影子。三处都说过话，挂好听筒，退卡时带走这张小画。想换就再插一次，不清空旧的。\n本机文字演出。只认小窗里的两位分机，接不到外边，听不见你这头的说话声。',
      links:[['cbxReplay','当年是谁发的话'],['cbxHole','卡上那两个小孔'],['cbxWind','捂耳朵的人'],['cbxNote','还有人记起另一个接电话的']]});
  boxPage(B,'2015-02-14 16:38','青的机身红的听筒，好。那时候要是能这么接，我就少往幕布下面钻两回。');
  boxPage(N,'2015-02-14 17:15','今儿老爷子坐最里头，伸手先叫我去拿杯子。我刚要跑腿，他自己又说我听完这段再动。');
  boxPage('','2015-02-14 17:23','我记得你挨家挨户跑得快，怎么听到一半能站住？');
  boxPage(N,'2015-02-14 17:35','看一眼他手上的卡，居然敢把我放月亮的地方改了。我得等他答应给我改回来。');
  boxPage(W,'2015-02-14 17:53','吃完手里那只橘子我倒是舍不得扔皮了。拿三块来拼个月牙，缺了口的地方正好合得上。');
  boxPage(M,'2015-02-14 18:40','听风那段我请人到亭边试了试，他说听风可以，能不能请那个一直在咬袋子的人把嘴停一停。');
  boxPage(F,'2015-02-15 06:35','袋子没咬，线打了个死结，手伸不开，就拿牙去拽。下次换一根短的。');
  boxPage('','2015-02-15 07:02','我把送糕的和听风的隔开了。你想听他把袋子拆个干净，拨糕铺那一路。');

  const note=post('cbxNote','press','放学替我跑一趟？那天我多听了半句',A,'2019-07-07 16:54',
    '中午在版上有人提起糕盒上的旧电话。我早些时候照盒子打过，听人说要把我订的糕记下来，正要搁下，她又说起放学。我问，你放学不先回家？她说我想绕个远。我把笔尖从纸上抬起来，就没再往下问。',
    {board:'周末闲版',tags:'订糕点 订糕 订蛋糕 打错电话 打错了 接错电话 小姑娘 糕盒 放学 送糕 旧电话 误拨 公共电话亭',
      links:[['abcNews-2','上午说起那句'],['abcShop','铺子里怎么折盒子'],['cbxRing','也有人路过，停下来接了一回'],['cbxBox','电台复原的蓝顶小亭']]});
  note(F,'2019-07-07 17:23','那一阵我还在门口摆了块小凳子，谁路过替人报个口信，都请他坐下吃块绿豆糕。');
  note('','2019-07-07 17:44','后来我自己去买的，没让她记。听见愿意多跑这么一截，我倒想起有个送话梅的也给人递过话。');
  note(N,'2019-07-07 19:08','从门外到门里，总共迈两步。自打那回，走在街上有谁喊一声喂，我总要多听听。');
  note('三块五','2019-07-07 19:41','上回我喊的。你脚后跟贴着张价签，一走，一扇。');
  note(N,'2019-07-07 20:05','怪不得回去我妈算账，说有样东西没进货也没卖，老在她跟前走。');
  note('','2019-07-08 07:18','早起把昨天那张纸翻出来，笔尖抬起来的地方只有个墨点。她没留名，大伙也别上门问了。');

  Q.people[N]={id:'cbxPlum',ico:'star',sig:'拎着袋子跑得快，拎着杯子走慢点。',online:'早上出门前，晚上收空袋的时候',
    friends:[W,B,'三块五'],hobby:'帮家里跑腿送零嘴，给爷爷找好看的片子',avatars:['2007 扁话梅袋','2013 多出的小板凳','2015 端水的搪瓷杯']};
  const plum=post('cbxPlum','home','谁动了我凳子底下那根绳',N,'2007-07-22 15:54',
    '那绳是我爷爷拴的。他一头在前面走，我一头在后面拖，走到人少的地方把凳子放下来，他坐一阵，我把绳往腿上一绕，回头他跟我说今天你是匹好马。',
    {skin:'lemon',tags:'话梅核 板凳 凳子 话梅袋 爷爷 马绳'});
  plum(B,'2007-07-22 16:17','你妈来过了。说地上两根绳搅一块怕人踩，替你把短的收进她口袋了。');
  plum('','2007-07-22 17:40','好险，我差点从人家晾衣绳上借一段下来。那上头还挂着半张擦汗的手巾。');
  plum('','2013-07-19 19:42','爷爷今天往后走了一段，我问他找什么。说几年没扮马，今天换他拉我坐。');
  plum('三块五','2013-07-21 10:58','你俩要是来我这儿提前说一声。我还你个好凳子，上面去年补的面，保证摘得下绳。');
  plum('','2014-01-12 16:25','昨儿我爷爷捂着棉被给我看两只眼睛。我往底下偷偷看了一眼，凳面上搭着一双我小时候的袜子。',[['cbxHole-4','两只眼睛的事']]);
  plum(W,'2014-01-13 09:15','好好收起来。影子跑到一半突然要换身衣裳，才知道袖套袜子一样都不能少。');
  plum('','2015-02-14 20:46','拿个搪瓷杯走了三步，回头说还得再按一回。这场可好，马儿也能坐前排了。',[['cbxBox','爷爷把月亮换成了什么']]);

  Q.people[W]={id:'cbxLight',ico:'folder',sig:'影子瘪了，往里面塞个拳头。',online:'晚饭后，隔壁门缝底下有亮光',
    friends:[Y,N,B],hobby:'拿手套和废纸板演小戏，爱攒花纸',avatars:['2007 一瓣花纸','2014 歪头台灯','2015 两耳朵的长脖子']};
  const light=post('cbxLight','home','老台灯拿筷子顶一下就直了',W,'2007-07-20 17:22',
    '家里少根筷子，妈让我去灯下找。还真在。拿下来之前它直着脖子看书，拿下来之后头一下栽进书里去。家里总嚷着我看书离得近，这位贴到字上怎么没人管。',
    {skin:'lotus',tags:'透光纸 台灯 剪纸 放映室 花纸 手影'});
  light(Y,'2007-07-20 17:51','明儿要用，别把书留给它。借来以后往灯后面再垫几张纸，灯头才肯抬一抬。');
  light('','2007-07-22 22:13','筷子又让人抽走了，换了一根冰棒棍。爷俩说味儿跟我们那盏灯上头的一个样。');
  light(N,'2013-07-21 15:32','薄纸我借到一摞，糕铺的。说能看出印子不能看出字。你得看出什么来才行？');
  light('','2013-07-21 15:56','你往手心写一个人，照着看，要是捺还没写出来就能见到他一条腿，那就行。');
  light('','2014-01-06 12:42','那根灯脖子叫我拧到墙边去了。这回我拿膝盖撑大肚子，左手还能做个扇子。',[['cbxScreen','灯前有只手']]);
  light(B,'2014-01-18 21:31','你身上挂着什么，刚才说到吃水果，突然哐当一声？');
  light('','2015-02-15 08:43','想起来了，是橘子后面的搪瓷盖，保管了一年，正好有人来拿个杯子配了。',[['cbxPlum-7','杯子往哪边去']]);

  Q.people[B]={id:'cbxTape',ico:'mail',sig:'字贴里边，玻璃外边看。',online:'收工后等一壶热水，敷一敷旧胶印',
    friends:[D,M,W,N],hobby:'给电台管场地，拆旧标签，把背面收起来',avatars:['2007 少个角的蓝胶卷','2013 红听筒的弯线','2015 小亭顶亮灯']};
  const tape=post('cbxTape','home','贴反的字也有人要',B,'2007-07-20 12:57',
    '写了两张请接，一张往里贴，一张往外贴。我人往亭子里一站，两张全是反的。刚撕下来一个角，有人敲敲玻璃，让我别动，他要拿去当镜子里的字。',
    {skin:'pixel',tags:'蓝胶带 请接 蓝亭 公话亭 江面电台 值班'});
  tape(W,'2007-07-20 13:20','留给我。坐幕后老瞧着反字，练熟了才知道前头放到哪儿了。');
  tape('','2007-07-22 17:12','纸上戳了两个小窟窿，留着给你穿绳子。别又拿卷胶纸粘在裤腿上，站起来连凳子都带走。');
  tape(M,'2013-07-20 17:34','器材室门里挂着半张耳朵。你要是去找那张请接，顺手把另一半耳朵也找出来吧。');
  tape('','2013-07-20 18:34','那只耳朵搁台历上头。去年借去贴过好多回，揭下来满背都是礼拜天。',[['cbxWind','把一只耳朵借给别人']]);
  tape('','2014-01-05 19:32','今天看见七年前蹲在桌子底下的我。蓝胶带挂在手腕上，一抬头就把鼻子套进去了。');
  tape(N,'2015-02-15 06:51','亭子顶上那个小灯是不是你安的？昨儿网页上找我那张小卡，灯一亮才知道按对了。');
  tape('','2015-02-15 08:34','我管门，电波糖管灯。灯下那根白线我留给你了，挂个能把话梅袋扎紧的绳扣吧。',[['cbxBox','沿着白线找卡']]);

  Q.doorbell.cbxPlum=['进来先把板凳顺过来。那根绳给你牵着，别让它跟着我爷爷跑了。','绳的另一头系着谁呢？','摸一摸，摸着一颗方方的没有？给咱们家留凳子的人，拿方糖包了个扣。','cbxRing-7','谁帮我数过板凳'];
  Q.doorbell.cbxLight=['手摊在灯前，食指别动，中指往下弯一弯。墙上这只想吃什么？','我手边有半个橘子。','皮给我用一下，一片挂耳朵，一片垫肚子里。剩下那瓣借它当月牙。','cbxHole-5','看看孩子们点的晚饭'];
  Q.doorbell.cbxTape=['刚才窗外一晃，你手里那张纸是反的吧，能不能往我这边举高一点？','站到里边读一遍？','行，里面的人也想听。先念左边那一行，右边那两笔是我伸懒腰划上去的。','cbxWind-2','胶布下边那行字'];
  for(const id of ['cbxCard','cbxHole'])Q.covers[id]=()=>Q.coverCanvas('data-cbx="'+id+'"',352,136);

  const width=352,height=136,ink='#242540',shade='#413256',paperWhite='#fff1c0',red='#ed5243',honey='#ffb94b',cold='#6ed4cf';
  const windows=new WeakMap();
  function surface(c,w=width,h=height){
    if(!windows.has(c))windows.set(c,art(c,w,h));
    return windows.get(c);
  }
  // 蓝顶公话亭和右边的放映场各自有一只灯。红听筒只属于那一晚的节目。
  function sky(g){
    const {grad,box,line,dot,star,pt,wire}=g;
    grad(0,111,'#242659','#4b4584','#a06294','#ec8e89','#ffc780');
    for(let j=0;j<91;j++){
      let x=7+j*73%348,y=(19*j+j*j)%57;
      if(j%14===0)star(x,y,paperWhite,1);else pt(x,y,j%3?'#d2d2e9':'#ffcb87');
    }
    for(let i=0;i<32;i++){
      let x=i*11-4,y=69+i*i*7%23;
      box(x,y,12,48,'#534374');box(x+7,y,4,45,'#654970');box(x+2,y-3,7,3,'#534374');
      for(let v=3;v<35;v+=5)for(let p=2;p<9;p+=4)box(x+p,y+v,2,2,(v+p+i)%4?'#352f59':'#f1aa69');
    }
    for(let x=0;x<width;x+=8){
      dot(x,97+(x*x%7),9,13,ink);dot(x+2,96+(x*x%7),7,10,'#2f3a64');
    }
    grad(107,29,'#865061','#513555','#342943');
    for(let x=0;x<width;x+=16){box(x,116,8+x%9,1,'#ad6f70');box(x+4,128,23,1,'#704461');}
    for(let j=0;j<2;j++){
      const x=j?262:89;
      wire(x,-3,x+175,3,16,ink);
      for(let k=0;k<8;k++){
        const p=(10+k*22)/175,y=-3+6*p+64*p*(1-p);
        line(x+10+k*22,y,x+10+k*22,y+4,ink);
        dot(x+10+k*22,y+5,2,2,k%3===1?cold:honey);pt(x+9+k*22,y+5,paperWhite);
      }
    }
  }
  function handset(g,x,y,stock=false){
    const {box,dot,line}=g;
    const mid=stock?'#277598':red,light=stock?'#83e0cf':'#ffab72',low=stock?'#245172':'#ab2e35';
    line(x-5,y+7,x-5,y+42,ink,6);box(x-4,y+5,5,41,low);box(x-3,y+7,3,36,stock?cold:'#ff6954');
    for(const d of [4,43]){
      dot(x,y+d,8,8,ink);dot(x,y+d,7,7,mid);box(x-3,y+d-5,6,2,light);
      box(x+4,y+d-4,4,10,low);box(x+6,y+d-3,2,7,ink);
      box(x+5,y+d-1,1,2,light);
    }
  }
  function booth(g,x,y,s){
    const {box,dot,pt,wire,line,ctx}=g;
    ctx.save();ctx.translate(x,y);
    box(5,6,99,125,ink);box(9,7,91,123,'#478bb4');box(12,13,84,114,'#21577b');
    box(15,18,77,103,'#183f5d');box(27,20,61,95,'#316985');
    for(let k=0;k<12;k++)box(15+6*k,21,2,93,'#4b97ac41');
    box(-1,2,111,18,ink);box(1,4,106,13,'#205f9e');box(1,4,106,2,'#77d0e2');
    box(5,8,98,6,'#3d8dbb');
    for(let i=0;i<5;i++)box(12+9*i,8,6,6,'#b8edee');
    box(67,7,29,8,ink);box(69,8,25,6,s.up?'#ffcf69':s.card?'#80e6c8':'#4e89b2');
    for(let i=0;i<4;i++)box(70+i*6,9,2,4,s.up?'#fff5be':'#c7ffff');
    box(19,22,70,95,ink);box(22,23,63,91,'#277071');box(22,23,61,87,'#5db3a4');
    box(23,24,59,2,'#afe6c6');box(23,27,59,2,'#358d8c');
    box(26,31,18,59,'#346773');box(29,35,11,51,ink);
    for(const y of [43,74]){box(29,y,14,4,'#899c95');box(30,y,13,1,paperWhite);}
    box(47,33,33,21,ink);box(49,35,29,16,s.card?'#c3dc82':'#547777');
    if(s.card){
      for(let i=0;i<3;i++)box(52+i*4,47-3*i,2,2+3*i,ink);
      box(52,38,7,2,ink);box(67,38,9,9,'#53755a');
      if(s.up)box(69,40,5,5,paperWhite);
    }
    box(47,57,33,31,'#367a79');
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){
      const x=49+10*j,y=58+i*7;
      box(x,y,9,6,ink);box(x,y,8,5,i===3&&j!==1?'#f69056':'#e4edcd');pt(x+4,y+2,ink);
    }
    box(42,92,39,11,'#2c6869');box(44,95,35,4,ink);box(44,99,34,1,'#b0eee1');
    if(s.card){
      box(49,96,26,12,ink);box(50,96,24,11,honey);box(50,101,24,3,red);box(56,104,6,1,paperWhite);
    }
    const x0=s.up?7:35,start=s.up?23:37;
    wire(x0,start+46,40,91,s.up?26:12,ink);
    for(let j=0;j<6;j++){dot(40,88+j*2,3,2,ink);pt(38,88+j*2,'#83adb2');}
    if(s.up){ctx.save();ctx.translate(x0,start);ctx.rotate(-.2);handset(g,0,0);ctx.restore();}
    else handset(g,x0,start,s.stock);
    box(8,117,92,5,ink);box(9,117,90,2,'#a6ddcf');box(16,123,78,7,'#214862');
    if(!s.card){
      box(51,111,32,11,ink);box(52,112,30,9,'#ffbb5b');box(62,114,20,3,red);dot(57,116,3,3,paperWhite);
    }
    ctx.restore();
  }
  function giraffe(g,x,y,mouth,meal,size=1,shadow=ink){
    const {box,line,dot,poly,ctx}=g;
    ctx.save();ctx.translate(x,y);ctx.scale(size,size);
    for(const i of [-18,-9,10]){
      box(i,-22,5,23,shadow);box(i,0,8,3,shadow);
    }
    line(-20,-26,-30,-19,shadow,2);dot(-29,-16,2,4,shadow);
    dot(-6,-23,19,11,shadow);
    poly(shadow,[0,-27,9,-57,20,-56,13,-20]);
    for(let i=0;i<5;i++)box(6-i,-54+i*5,5,3,shadow);
    dot(15,-56,10,9,shadow);dot(27,-55,10,6,shadow);
    for(const i of [10,18]){line(i,-61,i+1,-69,shadow,2);dot(i+1,-69,2,2,shadow);}
    poly(shadow,[6,-54,-1,-64,6,-62,10,-58]);
    const open=mouth?6:2;
    line(17,-51,33,-52+open,shadow,4);
    if(mouth)line(24,-50,39,-51+open*.5,paperWhite,2);
    dot(18,-59,2,2,paperWhite);dot(19,-59,1,1,shadow);box(32,-56,2,1,paperWhite);
    for(const [u,v] of [[-15,-23],[-7,-27],[-2,-19],[10,-41],[14,-50],[8,-32]])dot(u,v,2,2,shade);
    if(meal>=0&&mouth){
      const col=meal?'#f58b38':'#ffcd68';
      dot(41,-51,5,4,col);box(38,-54,4,1,paperWhite);
    }
    ctx.restore();
  }
  function treat(g,x,y,choice,lit,whole=false){
    const {dot,box,line,pt}=g;
    if(choice<0){dot(x,y,17,17,'#e6a864');dot(x,y,14,14,'#ffe7a7');return;}
    if(!choice){
      dot(x,y,19,19,'#d97842');dot(x,y,17,17,paperWhite);
      for(let i=0;i<6;i++)dot(x+5+Math.sin(i)*4,y-3+Math.cos(i)*4,2,2,'#efaa5b');
      dot(x+5,y-3,2,2,red);
      if(!whole)for(const [dx,dy] of [[-17,2],[-13,7],[-11,13]])dot(x+dx,y+dy,5,5,lit);
    }else{
      dot(x,y,15,15,'#c86b30');dot(x,y-2,14,13,'#f1932e');
      dot(x-4,y-6,5,3,'#ffcf63');line(x,y-14,x+2,y-19,ink,2);
      dot(x+7,y-17,5,2,'#2b8b62');pt(x-6,y-8,paperWhite);
      if(!whole)for(let i=0;i<4;i++)dot(x-20+i*6,y+15+i%2*3,3,2,'#f89d37');
    }
  }
  function windSign(g,x,y,choice){
    const {line,dot,box,poly}=g;
    if(choice===0){
      line(x,y,x+4,y+32,ink,2);
      for(let i=0;i<4;i++){
        g.ctx.save();g.ctx.translate(x,y);g.ctx.rotate(i*Math.PI/2);
        poly([red,'#3e81bf',honey,'#39a489'][i],[0,0,6,-11,12,-7,12,0]);line(1,0,11,-6,'#fbe9be');g.ctx.restore();
      }
      dot(x,y,3,3,ink);dot(x,y,2,2,'#fff0ac');
    }else if(choice===1){
      line(x,y-14,x+4,y-1,ink);
      dot(x+5,y+1,9,10,blueBell);box(x-5,y+2,21,7,'#f5c97f');
      box(x-5,y+1,21,3,ink);box(x-2,y-2,14,2,cold);line(x+6,y+3,x+16,y+20,ink);
      poly('#db4750',[x+8,y+11,x+13,y+8,x+23,y+20,x+18,y+24]);
    }else{
      line(x,y-14,x+1,y,ink);line(x+1,y,x+9,y+4,ink);
      dot(x+10,y+4,3,3,red);
    }
  }
  const blueBell='#217e91';
  function parcel(g,x,y,choice){
    const {box,line,dot}=g;
    box(x-2,y+12,29,4,ink);box(x+1,y+15,3,9,ink);box(x+20,y+15,3,9,ink);
    if(choice<0)return;
    box(x,y,24,12,ink);box(x+1,y+1,22,10,'#c9713b');
    if(!choice){
      box(x-1,y-1,26,6,paperWhite);box(x+10,y,4,12,red);
      for(const n of [-1,1]){dot(x+12+n*4,y-4,4,3,red);dot(x+12+n*4,y-4,2,1,paperWhite);}
    }else{
      for(const i of [1,12]){
        box(x+i,y-4,10,10,'#72a75c');box(x+i,y-5,10,7,'#d1d66b');
        line(x+i+2,y-2,x+i+7,y-2,'#fdf0ad');
      }
      box(x+2,y+5,20,2,honey);
    }
  }

  function stage(g,picks,active){
    const {box,line,dot,wire}=g;
    box(123,26,197,83,ink);box(126,28,190,78,'#ce8966');
    box(128,30,186,71,'#f9c980');
    box(129,31,184,69,'#ffdd99');box(131,32,180,67,'#ffe4a2');
    for(let i=0;i<7;i++)box(142+23*i,29,2,73,'#bf69501d');
    for(let i=0;i<2;i++){
      const x=i?315:123;box(x,19,4,99,ink);box(x+1,20,1,94,'#865366');
      dot(x+2,19,3,3,honey);dot(x+2,18,1,1,paperWhite);
    }
    wire(122,26,317,26,5,'#7a4841');
    giraffe(g,205,98,active===0||picks[0]>=0,picks[0],.89);
    treat(g,262,56,picks[0],'#ffe4a2');
    windSign(g,147,46,picks[1]);parcel(g,277,83,picks[2]);
    for(let i=0;i<20;i++){
      const x=i*13+113,y=107+(i*7)%12;
      dot(x,y,5,6,ink);dot(x+1,y-1,3,4,shade);box(x-6,y+4,12,13,ink);
    }
    for(let i=0;i<9;i++){
      const x=i*26+121,y=119+(i*i)%9;
      dot(x,y,8,8,'#161c37');dot(x+1,y,6,5,'#292441');box(x-10,y+6,21,13,'#161c37');
      if(i%3===2){dot(x-7,y-5,3,3,red);dot(x+5,y-7,4,3,red);}
    }
    box(129,102,183,2,'#c27257');
    for(let i=0;i<3;i++){
      const x=165+54*i;
      dot(x,104,4,4,ink);dot(x,104,3,3,picks[i]>=0?honey:i===active?cold:'#755567');
      if(picks[i]>=0)dot(x,104,1,1,paperWhite);
    }
  }
  function panorama(g,s){
    sky(g);
    const active=lines.findIndex(line=>line.ext===s.code);
    stage(g,s.notes,active);booth(g,7,1,s);
  }
  function souvenir(g,notes){
    const {box,line,dot,pt}=g;
    g.grad(0,height,'#113545','#34516b');
    box(14,5,325,124,ink);box(11,4,325,122,'#c16949');box(13,5,322,118,paperWhite);
    box(17,9,313,111,ink);box(19,11,309,106,'#455885');
    for(let j=0;j<81;j++)pt(21+59*j%304,14+j*j%98,j%4?cold:paperWhite);
    box(27,18,66,92,'#172844');
    for(let x=31;x<92;x+=9)box(x,21,5,5,paperWhite);
    g.ctx.save();g.ctx.translate(29,30);g.ctx.scale(.54,.57);
    booth(g,0,0,{card:true,up:false});g.ctx.restore();
    for(let x=31;x<92;x+=9)box(x,102,5,5,paperWhite);
    box(99,13,4,102,red);box(105,13,2,102,honey);
    for(const y of [19,27]){dot(116,y,3,3,ink);dot(116,y,2,2,paperWhite);}
    g.ctx.save();g.ctx.beginPath();g.ctx.rect(120,14,205,101);g.ctx.clip();
    stage(g,notes,-1);g.ctx.restore();
    for(let k=0;k<5;k++)line(20+k*9,118,33+k*9,109,honey);
    for(let k=0;k<3;k++)box(287+k*9,111,6,3,notes[k]>=0?honey:shade);
  }
  function oldPicture(g,id,flip){
    const {box,dot,pt,line,poly}=g;
    if(id==='cbxScreen'){
      g.grad(0,height,'#462b4b','#835056','#bb7656');
      box(0,98,352,38,'#563345');box(0,103,352,4,ink);
      box(11,12,201,83,ink);box(14,14,195,78,'#e3bd86');
      poly('#ffd998',[192,17,261,43,260,62,192,90]);
      box(32,24,154,55,'#ffe3a2');giraffe(g,79,83,flip,-1,.86);
      if(flip)treat(g,140,39,0,'#ffe3a2');
      line(293,97,301,60,ink,5);line(301,61,271,28,ink,4);dot(303,60,5,5,honey);
      dot(282,98,24,5,ink);poly(ink,[248,26,281,41,281,54,251,68]);
      box(247,26,4,41,honey);dot(247,47,5,9,paperWhite);
      box(213,89,29,10,'#d16c48');box(216,84,17,8,honey);
      if(!flip)treat(g,159,80,0,'#dea571',true);
      treat(g,191,83,1,'#e3bd86',true);
      line(121,132,147,91,ink,18);dot(151,95,12,9,'#bc7658');
      if(flip)line(151,93,144,52,shade,3);else line(151,93,162,80,shade,4);
      for(const y of [1,124]){
        box(0,y,352,12,ink);
        for(let x=8;x<352;x+=19)box(x,y+3,10,5,'#dfc49e');
      }
      return;
    }
    if(id==='cbxHole'){
      g.grad(0,height,'#734264','#ed995e');
      for(let i=0;i<3;i++)dot(173,66,109-i*18,84-14*i,'#ffe7a956');
      box(55,8,244,121,ink);box(58,11,238,116,shade);
      box(59,20,236,24,ink);box(71,86,207,22,'#dd9e65');
      for(let x=79;x<=270;x+=18)box(x,93,9,3,'#ac6753');
      if(flip){
        box(64,15,226,107,'#d8995a');box(66,17,222,103,'#ffe4a2');
        for(let i=0;i<7;i++)line(66,22+i*14,238,38,'#facb87');
        giraffe(g,235,115,true,-1,1.28);
      }
      for(const x of [256,267]){
        dot(x,42,4,4,ink);dot(x,42,3,3,paperWhite);pt(x,42,'#fff');
      }
      return;
    }
    g.grad(0,height,'#b77549','#99513e');
    for(let y=6;y<136;y+=18){box(0,y,352,1,shade);box(12,y+3,94,2,'#d08b5d');box(220,y+7,132,1,'#d1895a');}
    box(54,10,208,113,ink);box(56,11,204,109,paperWhite);
    if(flip){
      box(58,24,200,22,ink);box(72,62,170,32,'#cea56d');
      for(let i=0;i<8;i++)box(79+19*i,69,12,5,paperWhite);
      for(const x of [228,238]){dot(x,32,4,4,'#985147');dot(x,32,2,2,paperWhite);}
    }else{
      box(61,16,194,99,'#466c9c');box(64,20,188,91,'#8acbd1');
      for(let x=66;x<245;x+=17)box(x,83+(x%15),17,22,'#6aa69c');
      g.ctx.save();g.ctx.translate(80,22);g.ctx.scale(.61,.68);booth(g,0,0,{up:false,card:false,stock:true});g.ctx.restore();
      for(let x=175;x<246;x+=10)box(x,85+x%11,7,11,'#477385');
      dot(202,49,16,16,paperWhite);line(163,74,231,74,'#d47d4a',2);
      for(let i=0;i<4;i++)dot(188+i*14,100,3,3,paperWhite);
    }
    poly(ink,[265,31,334,24,342,95,274,117]);poly('#f4c674',[267,32,332,27,339,94,275,114]);
    box(276,53,53,28,'#bd5243');dot(302,68,11,10,shade);dot(298,64,4,3,'#e99668');
    dot(286,115,10,8,shade);dot(284,113,5,4,'#c88765');
  }
  Q.portrait('扁话梅袋',g=>{
    g.poly(ink,[5,7,24,4,27,27,8,29]);g.box(8,8,16,18,honey);
    g.box(8,11,16,10,red);g.dot(16,16,5,5,shade);g.dot(14,14,2,1,'#e58e6b');
  });
  Q.portrait('多出的小板凳',g=>{
    g.box(5,11,23,7,ink);g.box(6,12,21,3,'#faaf65');
    for(const x of [7,21]){g.box(x,16,4,11,ink);g.box(x+1,17,1,8,honey);}
    g.wire(8,19,23,19,5,red);
  });
  Q.portrait('端水的搪瓷杯',g=>{
    g.dot(24,16,6,7,ink);g.dot(24,16,4,5,cold);g.box(5,7,19,20,ink);g.box(6,10,17,15,paperWhite);
    g.box(4,7,21,3,'#307685');g.star(14,17,red,4);
  });
  Q.portrait('一瓣花纸',g=>{
    g.poly(ink,[4,7,23,4,28,23,10,28]);g.poly(paperWhite,[6,8,22,6,26,22,11,26]);
    for(let i=0;i<5;i++)g.dot(16+4*Math.sin(i*1.25),16+4*Math.cos(i*1.25),3,3,honey);
    g.dot(16,16,2,2,red);
  });
  Q.portrait('歪头台灯',g=>{
    g.line(20,25,24,13,ink,2);g.line(24,13,14,7,ink,2);g.dot(18,26,9,2,ink);
    g.poly(ink,[7,7,16,6,19,12,10,21]);g.dot(9,17,4,3,honey);g.pt(9,17,paperWhite);
  });
  Q.portrait('两耳朵的长脖子',g=>giraffe(g,13,35,true,1,.39));
  Q.portrait('少个角的蓝胶卷',g=>{
    g.dot(14,15,11,11,ink);g.dot(14,15,9,9,'#398eda');g.dot(14,15,5,5,paperWhite);
    g.dot(14,15,3,3,'#7d738a');g.poly('#398eda',[20,11,29,21,24,21,23,26,18,22]);
  });
  Q.portrait('红听筒的弯线',g=>{
    g.wire(9,22,27,6,11,ink);g.ctx.save();g.ctx.translate(10,5);g.ctx.scale(.5,.42);handset(g,0,0);g.ctx.restore();
    for(let i=0;i<5;i++)g.box(18+i*2,24-i*i*.5,5,1,ink);
  });
  Q.portrait('小亭顶亮灯',g=>{
    g.box(6,11,20,16,ink);g.box(8,12,16,14,cold);g.box(15,12,2,14,ink);
    g.box(3,5,26,9,ink);g.box(4,6,24,6,'#2c689e');g.star(21,9,honey,3);g.pt(21,9,paperWhite);
  });

  // 只有这三条两位分机。节目、回话、图案都随网页保存。
  const lines=[
    {ext:'32',heading:'晚饭',name:W,script:'「喂，看见那只伸长脖子的了吗？我左手拿着个圆的，右手也拿着个圆的。你替它挑一口。」',
      choices:[
        ['咬一口月亮','缺角月亮','〔纸响〕「慢些，吃完了路上就没灯啦。」长脖子咽了一口。缺掉那角被人塞进了送话梅的小袋子。'],
        ['剥一只橘子','橘子瓣','〔皮轻轻裂开〕「这头闻见香的了。你们那边闻见没有？」隔了块幕布，前排真的有人把鼻子伸了过去。']
      ]},
    {ext:'54',heading:'听风',name:M,script:'〔玻璃轻响〕「拿听筒那只手借我一边耳朵，另一边留给风。你喜欢它吹过什么？」',
      choices:[
        ['让风车转','红纸风车','〔扑噜，扑噜〕「纸叶上写了四个字，跑慢点，让我看看。」小孩转过风车，四个字是「别催我啦」。'],
        ['让风铃响','蓝壳风铃','〔叮，轻一点的叮〕「我把它放到门外了。」等了一阵，第三下从身后响。原来是一个人拿勺子碰了碰杯口。']
      ]},
    {ext:'76',heading:'捎糕',name:F,script:'〔解绳结〕「给看电影的送一袋绿豆糕。前排那位忙着提灯，后排那位捏着板凳，你说先怎么放？」',
      choices:[
        ['扎好留到散场','红绳糕袋','「留了个活扣，一只手也解得开。」散场以后，袋子瘪了下去。那根红绳已经系到小板凳的腿上。'],
        ['拆开，分给两边','两块绿豆糕','「好，你托一块送到幕后。」幕上忽然多了一排小方窗。台灯底下那位正在一扇一扇地吃。']
      ]}
  ];
  const views={
    cbxCard:['back','卡面上有座小蓝亭，原主人的话梅袋在边上。','背面磁条外沿亮着两点。光线从后边透过来。','翻到背面','翻回正面'],
    cbxScreen:['lift','大圆纸和橘子都还搁在灯下，右边有人在等。','幕后那只手举起圆纸，长脖子一口啃到花瓣边上。','看下一格','退回前一格'],
    cbxHole:['shine','旧磁卡压在灯前，光只越过两个小孔。','把纸凑近来，两只眼睛亮了。长脖子还坐在灯下。','把影子贴上去','拿开影子']
  };
  const oldIds=['abcNews-2','ktfWind-4','cbxRing','cbxCard'];
  const validPick=n=>n===0||n===1;
  const empty=()=>[-1,-1,-1];
  const complete=notes=>Array.isArray(notes)&&notes.length===3&&notes.every(validPick);
  const count=s=>s.notes.filter(validPick).length;
  const marks=notes=>lines.map((line,i)=>line.choices[notes[i]]?.[1]||'空格').join(' · ');
  const channel=s=>lines.findIndex(line=>line.ext===s.code);
  function read(){
    const t=S.guest?{}:S.tasks.cbx||{};
    const s={card:t.card===true,up:t.card===true&&t.up===true,code:'',pick:-1,
      notes:empty().map((x,i)=>validPick(t.notes?.[i])?t.notes[i]:x),
      saved:complete(t.saved)?t.saved.slice():null};
    if(s.up&&typeof t.code==='string'&&/^[0-9]{0,2}$/.test(t.code))s.code=t.code;
    const i=channel(s);
    if(i!==-1&&validPick(t.pick)&&s.notes[i]===t.pick)s.pick=t.pick;
    for(const key of ['back','lift','shine'])s[key]=t[key]===true;
    return s;
  }
  const canvas=(id,text)=>'<canvas width="352" height="136" data-cbx="'+id+'" role="img" aria-label="'+text+'"></canvas>';
  const btn=(key,title,val='',cls='cbx-key',props='')=>b('cbx'+key,title,val,cls,props);
  function remark(id,s){
    const [food,wind,gift]=s.saved;
    if(id==='ktfWind-4')return '耳机棉　「'+(wind?'听见两声真铃和一声杯口响。你那只蓝的，我给它留在窗边了。':'风车转得快，我捂着的那只耳朵都听见纸响。')+'」';
    if(id==='abcNews-2')return '向晚　「'+(gift?'那两块糕，一块送去，一块带回。我能不能借你这张小画给糯米纸看一眼？':'结打得真好。上回人家愿意替我跑腿，我去店里的路上也想给人捎一包。')+'」';
    if(id==='cbxCard')return '小半卷　「我有个老卡套，正好空着这么个位置。你替我选的那阵风也装得下。」';
    return '话梅核　「'+(food?'爷爷说橘子记得给他留一瓣。话梅袋里空了个角，正好装得下。':'你瞧，缺的那一角在我手心。谁也别抢，我还得留给爷爷照路。')+'」';
  }
  function gift(s){
    if(!s.saved)return '';
    const desc=marks(s.saved);
    return '<strong>已带回的磁卡</strong>　'+desc+
      canvas('saved',desc)+'<div class="cbx-actions">'+a('ktfWind-4','给耳机棉听听')+a('abcNews-2','替向晚捎个口信')+a('cbxRing','问问送话梅的')+'</div>';
  }
  function phone(){
    if(S.guest)return '<figure class="cbx-fig">'+canvas('sample','蓝顶亭旁，白幕前的长脖子抬起了头')+
      '<figcaption>节目文字摘录　「长脖子的，今天晚上吃什么？」<br>访客只能看演出。回校对席可插卡接听。</figcaption></figure>';
    const brief=Q.compactReading();
    const keys='选中按键区后可用键盘。C 插退卡，H 摘挂机，数字拨分机或回话。＊退一位，＃换分机。人声用文字记录，静音也能玩。';
    return '<section class="cbx-box'+(S.size>1?' cbx-large':'')+'" aria-label="蓝顶电话亭，本机文字演出">'+
      '<div class="cbx-top">'+(brief?'<strong>蓝顶亭</strong><span>本机文字演出 · 不接外线</span>':'<strong>蓝顶亭　◇　场外小窗</strong><span>本机文字演出 · 不接真实电话</span>')+'</div>'+
      canvas('show','蓝顶公话亭和放映场')+
      '<div class="cbx-unit"><div class="cbx-phone">'+
        '<div class="cbx-tools">'+btn('Card','插卡','','cbx-key cbx-card')+btn('Hook','摘机','','cbx-key cbx-hook')+'</div>'+
        '<div class="cbx-led"></div>'+
        '<div tabindex="0" class="cbx-grid" role="group" aria-label="虚构分机，按两位。C 插卡或退卡，H 摘机或挂机，退格删一位，井号清空">'+
        [...'123456789*0#'].map(k=>btn('Digit',k,k,'cbx-key'+(k==='*'||k==='#'?' cbx-fn':''),k==='*'?'aria-label="星号，退一位"':k==='#'?'aria-label="井号，换分机"':'')).join('')+'</div>'+
        '<div class="cbx-hop">'+btn('Look','看回话','desk')+btn('Look','看幕布','show')+'</div>'+
      '</div><div class="cbx-desk"><div class="cbx-sheet"></div><div class="cbx-body" aria-live="polite" aria-atomic="true"></div>'+
      '<div class="cbx-replies">'+[0,1].map(i=>btn('Answer','回话',i,'cbx-key cbx-answer')).join('')+'</div>'+
      '<div class="cbx-hop">'+btn('Look','回按键','grid')+btn('Look','看幕布','show')+'</div>'+
      '<div class="cbx-below"></div></div></div>'+
      (brief?'<details class="cbx-help" data-expand="cbx-keys"><summary>键盘操作</summary>'+keys+'</details>':'<div class="cbx-help">'+keys+'</div>')+
      '<figure class="cbx-gift"></figure></section>';
  }
  function block(r){
    const id=r.id;
    if(id==='cbxBox')return phone();
    let picture='';
    if(Object.hasOwn(views,id)){
      const [k,left,right,yes,no]=views[id],flip=read()[k],caption=flip?right:left;
      picture='<figure class="cbx-fig">'+canvas(id,caption)+'<figcaption>'+caption+'</figcaption><div class="cbx-actions">'+
        (S.guest?'':btn('Flip',flip?no:yes,k,'cbx-key','aria-pressed="'+flip+'"'))+a('cbxBox','去蓝顶亭接一回')+'</div></figure>';
    }
    if(!S.guest&&oldIds.includes(id)){
      const s=read();
      if(s.saved)return picture+'<aside class="cbx-fig"><strong>本机留念　'+marks(s.saved)+'</strong>'+canvas('saved',marks(s.saved))+
        '<div>'+remark(id,s)+'</div><div class="cbx-actions">'+a('cbxBox','带这张卡回蓝顶亭')+'</div></aside>';
    }
    return picture;
  }

  const one=(root,id)=>root.querySelector('.cbx-'+id);
  const cmd=(root,id)=>root.querySelector('[data-act="cbx'+id+'"]');
  function suggestion(s){
    if(!s.card)return s.saved?'卡已经收进套里，再插一次就能重选。':'先插入桌边的蓝顶磁卡。';
    if(!s.up)return complete(s.notes)?'三幅都在了。退卡带走，或者摘机再换一笔。':'卡稳了，拿起红听筒。';
    if(!s.code)return '按值班条上的两位数字，先听哪一路都行。';
    if(s.code.length===1)return '还差一位。按错了，星号退一位。';
    if(channel(s)<0)return '这条分机没人值班。直接按新的两位，或按星号改末位。';
    if(s.pick<0)return '选一句回话。按 1 或 2 也行。';
    if(complete(s.notes))return '三幅都齐了。挂机，再退卡带走。';
    return '影子留在卡上了。拨下一组分机，或换一句。';
  }
  function message(s){
    if(!s.card)return s.saved?'带回了小画。门口、电话旁和送话梅的小凳上都能再看。':Q.compactReading()?'〔玻璃门响〕三段节目，各回一句，画满这张卡。':'〔玻璃门响〕放映场留了一盏灯。桌边有张空卡，三段节目，各挑一句回话就能画满。';
    if(!s.up)return '〔咔嗒〕'+(count(s)?'卡面已画了 '+count(s)+' 格。'+(s.saved?'换画前，那张旧的还替你留着。':'收好卡再来，画过的不会丢。'):'亭子里的灯亮了。幕布背后有人把一张纸擎得老高。');
    if(s.code.length<2)return s.code?'〔等候〕已经按下 '+s.code+'。':'〔通了〕这里是蓝顶亭。今晚放什么，由拿听筒的人来定。';
    const line=lines[channel(s)];
    if(!line)return '〔空线〕只有弹簧线挨着玻璃的声音。';
    if(s.pick<0)return '<b>'+line.ext+' 分机　'+line.name+'</b>　'+line.script;
    const [answer,label,reply]=line.choices[s.pick];
    return '<b>你说　「'+answer+'」</b><br>'+line.name+'　'+reply;
  }
  function update(root,s,note='',initial=false){
    const i=channel(s),n=count(s),full=complete(s.notes);
    const card=cmd(root,'Card'),hook=cmd(root,'Hook');
    card.textContent=s.card?(full&&!s.up?'退卡带走':'退卡'):'插卡';
    card.setAttribute('aria-pressed',String(s.card));hook.setAttribute('aria-pressed',String(s.up));
    hook.textContent=s.up?'挂机':'摘机';
    const signal=s.up?(s.code.padEnd(2,'–')+' '+(i>=0?'接通':s.code.length===2?'空线':'分机')):s.card?'已插卡':'等卡';
    one(root,'led').innerHTML='<span>'+signal+'</span><span>'+n+'/3</span>';
    one(root,'sheet').innerHTML=lines.map((item,k)=>'<span class="'+(k===i?'cbx-lit':'')+'">'+item.ext+' '+item.heading+(s.notes[k]>=0?'✓':'')+'</span>').join('');
    one(root,'body').innerHTML='<div class="cbx-say">'+message(s)+'</div><div class="cbx-note" role="status">'+(note||suggestion(s))+'</div>';
    const replies=one(root,'replies');replies.hidden=i<0;
    if(i>=0){
      for(const el of replies.children){
        const k=+el.dataset.val;
        el.textContent=(k+1)+' '+lines[i].choices[k][0];
        el.setAttribute('aria-pressed',String(k===s.pick));
      }
    }
    const below=one(root,'below');
    below.innerHTML=(!s.card&&s.saved?btn('Look','看卡面','saved')+a('ktfWind-4','听风')+a('abcNews-2','捎糕'):'');
    const c=root.querySelector('[data-cbx=show]');
    c.setAttribute('aria-label',(s.card?'卡已插好':'卡在桌边')+'，'+(s.up?'红听筒已摘起':'听筒挂好')+'。卡面 '+marks(s.notes));
    panorama(surface(c),s);
    if(initial||!s.card){
      const area=one(root,'gift');
      area.innerHTML=gift(s);
      if(s.saved)souvenir(surface(area.querySelector('canvas')),s.saved);
    }
  }
  function show(root,button){
    const view=paper.getBoundingClientRect();
    let {top,bottom}=one(root,'body').getBoundingClientRect();
    const include=el=>{
      if(el.hidden||!el.offsetHeight)return true;
      const r=el.getBoundingClientRect(),t=Math.min(top,r.top),b=Math.max(bottom,r.bottom);
      if(b-t>view.height-12)return false;
      top=t;bottom=b;return true;
    };
    if(button&&!include(button)){
      // 大字号时整段接听记录可能有几屏长。保留正在拨的按键和通话栏。
      ({top,bottom}=button.getBoundingClientRect());
      if(button.closest('.cbx-phone')){
        include(one(root,'grid'));include(one(root,'led'));include(one(root,'phone'));
      }else{include(one(root,'replies'));include(one(root,'note'));}
    }else{
      include(one(root,'replies'));include(one(root,'unit'));include(root.querySelector('canvas'));
      include(one(root,'top'));include(one(root,'help'));
    }
    if(top<view.top+4)paper.scrollTop+=top-view.top-6;
    else if(bottom>view.bottom-4)paper.scrollTop+=bottom-view.bottom+6;
  }
  function activate(root,key,value,button){
    if(key==='Look'){
      const dest=value==='desk'?one(root,'desk'):value==='grid'?one(root,'grid'):
        value==='show'?root.querySelector('[data-cbx=show]'):value==='saved'?one(root,'gift'):null;
      if(!dest)return;
      if(!dest.hasAttribute('tabindex'))dest.tabIndex=-1;
      dest.focus({preventScroll:true});
      paper.scrollTop+=dest.getBoundingClientRect().top-paper.getBoundingClientRect().top-7;
      return;
    }
    const s=read();
    let note='',sound='';
    const hang=()=>{s.up=false;s.code='';s.pick=-1;};
    if(key==='Card'){
      if(s.up)note='听筒还在手里。先挂机，再退卡。';
      else{
        s.card=!s.card;sound='tapeSwitch';
        if(!s.card){
          if(complete(s.notes)){
            s.saved=s.notes.slice();note='卡片退出来了！磁卡上的小画已经带回。';sound='ping';
          }else note='卡替你留着。再插一次，从第 '+(count(s)+1)+' 格接着画。';
        }
      }
    }else if(!s.card)note='先按「插卡」。小卡就在听筒底下。';
    else if(key==='Hook'){
      if(s.up)hang();
      else s.up=true;
      sound='tapeSwitch';
    }else if(!s.up)note='先摘机，拿起红听筒再按。';
    else if(key==='Digit'){
      if(value==='*'){s.code=s.code.slice(0,-1);s.pick=-1;}
      else if(value==='#'){s.code='';s.pick=-1;}
      else if(/^[0-9]$/.test(value)){
        const i=channel(s);
        if(i>=0&&(value==='1'||value==='2')){
          s.notes[i]=s.pick=+value-1;sound='ping';
        }else{
          s.code=(s.code.length===2?'':s.code)+value;
          s.pick=-1;if(channel(s)>=0)sound='tapeSwitch';
        }
      }
    }else if(key==='Answer'&&channel(s)>=0&&/^[01]$/.test(value)){
      s.notes[channel(s)]=s.pick=+value;sound='ping';
    }else return;
    if(sound&&!S.sound.all)Q.audio?.[sound]?.();
    S.tasks.cbx=s;
    update(root,s,note);
    if(button&&one(root,'replies').hidden&&button.closest('.cbx-replies')){
      button=one(root,'grid');button.focus({preventScroll:true});
    }
    show(root,button);persist();
  }
  function keyboard(e){
    if(S.guest||S.hidden||dlg.open||e.ctrlKey||e.metaKey||e.altKey||here().id!=='cbxBox')return;
    let value=e.key.toLowerCase(),action='';
    if(value==='backspace')value='*';
    else if(value==='delete')value='#';
    if(value==='c')action='Card';
    else if(value==='h')action='Hook';
    else if(/^[0-9*#]$/.test(value))action='Digit';
    if(!action)return;
    e.preventDefault();e.stopPropagation();
    if(e.repeat)return;
    if(!S.sound.all)Q.audio?.key?.('cbx'+action);
    activate(e.currentTarget,action,value,e.target);
  }
  function hydrate(root){
    for(const c of root.querySelectorAll('[data-cbx]')){
      const id=c.dataset.cbx,s=read();
      if(id==='show'&&!S.guest){
        const r=c.closest('.cbx-box');
        r.addEventListener('keydown',keyboard);
        update(r,s,'',true);
      }else if(id==='sample')panorama(surface(c),s);
      else if(id==='saved'&&s.saved)souvenir(surface(c),s.saved);
      else if(Object.hasOwn(views,id))oldPicture(surface(c),id,s[views[id][0]]);
    }
  }
  function action(key,val,button){
    if(!/^cbx[A-Z]/.test(key))return false;
    if(S.guest||S.hidden||dlg.open)return true;
    const id=here().id;
    if(key==='cbxFlip'&&views[id]?.[0]===val){
      const s=read();s[val]=!s[val];S.tasks.cbx=s;persist();refresh();
      cmd(paper,'Flip')?.focus({preventScroll:true});
      return true;
    }
    const root=button?.closest('.cbx-box');
    if(id==='cbxBox'&&root)activate(root,key.slice(3),String(val),button);
    return true;
  }
  Q.modules.push({block,hydrate,action});
})();
