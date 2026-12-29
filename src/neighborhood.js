'use strict';
// 卷边地图自留的索引。只指向七站现有的楼层，信件和开放条件由各站自己决定。
(()=>{
 const areas=['全城','北栈渡口','南门夜市','夜校机房','江面电台','西巷银幕','家属楼','晚报亭','西堤街口'];
 Q.streetNames=Object.freeze(areas);
 const banks=[3,6,1,4,8,2,5,7];
 const plans=[
 // 蓝牌号　词头　来帖　操作页　回音所在的楼　招牌　玩法　手写小字
 [1,'stl','stlLost','stlPair','stool','收摊以后','翻照片','塑料凳怎么会自己过江？'],
 [1,'rod','rodPost','rodPond','rodPost-10','芦桥钓摊','甩一竿','小鱼干家的第四格存档还亮着。'],
 [1,'plum','plumask','plumcard','plumask','酸梅汤搬家','补门牌','去旧码头，还认得那半张菜单吗？'],
 [1,'abc','abcAsk','abcLesson','raceScraps-5','一米小路','拨算盘','纸巷上的桥正好有一根手指宽。'],
 [2,'ndl','ndlSign','ndlMarket','hutmap-4','蓝棚底下','拼桌吃面','三个人来，怎么还要摆第四只碗？'],
 [2,'ltn','ltnBill','ltnWheel','sgnThread-10','庙会试灯','转走马灯','眼镜铺请一只歪头猫看摊。'],
 [2,'pony','ponyStall','ponyBoard','sgnBook-5','周三棋摊','走一步马','缺耳朵的那只，今天归谁下？'],
 [2,'kpsTag','waniWash-4','kpsTag','waniWash-4','洗衣店的纸牌','翻取衣牌','印歪的小红框，挂到架子上刚好。'],
 [2,'mrb','mrbAsk','mrbPlay','waniWash-7','南街洗衣店','打弹珠','两颗玻璃球，能不能各自停稳？'],
 [3,'lab','labPost','labMap','relayPic labPress','三号机的螃蟹','挑个座','换主页的那位同学，请留下钳子。'],
 [3,'kpsNib','rodLetter-3','kpsNib','rodLetter-3','方格本上的云','套好铅笔','小鱼干给蓝铅笔卷了一件报纸袖子。'],
 [3,'arc','arcNew','arcPlay','hut3-4','雨棚网吧','连连看','高分榜第一名怎么叫开水？'],
 [3,'typ','typAsk','typDrive','arcKey-5','空格小车','练打字','两辆小车来接同一行拼音。'],
 [3,'fin','finPeek','finDesk','cabbage-7','小窗看图','放动图','有人说旧软件吃掉一条鱼。'],
 [3,'sgn','sgnThread','sgnDoor','sgnBook','签名图串门','接回旧链','换站以后，谁在用我的老招牌？'],
 [4,'wani','waniBar','waniDesk','schedule','周三夜班','点一首歌','请把这封信念给一条鱼听。'],
 [4,'clk','clkWheel','clkRun','rhsCab-1','修钟摊','装闹钟','值机窗外传来一串小脚步。'],
 [4,'nct','nctWall','nctEdit','nctClip','深夜剧场','给雨配音','七粒豆把一场雷雨装进了饼干盒。'],
 [4,'spn','spnRail','spnMixer','spnSail','水位播报','调节目带','糖纸折的船，停在哪一面？'],
 [4,'cho','choWait','choRide','huttower-5','车铃合唱团','摇铃过桥','八个拍子，给后排也留一声。'],
 [5,'oac','oacTicket','oacProject','raceScraps-1','借我两寸天','放露天电影','带上三十九号票，幕布两面都能坐。'],
 [5,'mth','mthSlip','mthScene','guest-3','半只飞蛾','排影子','票根上有翅膀的那排往前走。'],
 [5,'cap','capNight','capDesk','capStrip','天台试风','对片头','放映时黑了九秒，后排却在笑。'],
 [5,'rhs','rhsClass','rhsStage','capFoley-3','星星靠站','排练习片','桌底下有一趟车等着开出去。'],
 [6,'paw','pawAsk','pawLane','hutcoil-1','寻猫启事','揭一张纸','白猫回来几天了，还有人上门报信。'],
 [6,'mov','movKitchen','movCase','winCall-3','花纸绳搬家','装行李箱','只能带一只先开箱，什么放在上面？'],
 [6,'kpsSill','ponyRoom-2','kpsSill','ponyRoom-2','门口的小路','摆一块砖','两张板凳上也能种六棵杨树。'],
 [6,'win','winClass','winCall','huteaves-5','夜班的窗','认一盏灯','同一个窗口，怎么每年都亮得晚一点？'],
 [6,'sew','sewair','sewbench','hutnine-4','借针摊','缝个坐垫','广播室代收了三只蓝布包。'],
 [7,'race','raceMeet','raceProof','raceMeet','南堤纳凉赛','勘误校样','第一和第三，都有人拿得出凭据。'],
 [7,'cnr','cnrAsk','cnrDesk','hutcoin-2','半寸广告','补报角','玻璃板下哪只小黄鞋丢了鞋尖？'],
 [7,'reu','reuonline','reudesk','reuwall','十五周年','挂近况卡','绳子上刚好能夹下三张。'],
 [7,'bkf','bkfThin','bkfMarket','mthSlip-5','西门旧书市','翻页换书','摊主给书皮和书分开标了价。'],
 [8,'umb','umbDrop','umbWalk','ndlColumn-5 sewshop-2 finTurn-6','雨中借伞','转伞看街','八根伞骨间，谁剪了两扇小窗？'],
 [8,'impr','imprRun','imprLight','now','小港照相馆','拼旧花窗','门口那几张散客试样，谁还认得？'],
 [8,'pen','penMeet','penCourt','weather','冰棍车上场','放降落伞','看准两面风旗，篮子在车头。'],
 [8,'bus','busNight','busRide','busNight','十六路末班车','赶公交','晒纸街关了店，窗外有匹马在跑。'],
 [4,"pcd","pcdQueue","pcdPost","pcdQueue abcLesson-8 raceC6-3 hutmap-3","各画一岸","寄明信片","江这边先画一半，对岸会寄来什么？"],
 [6,"mlk","mlkErr","mlkRound","movTie-4 movSteps-6 mlkWake-2 mlkStub-5 mlkErr","清早的奶箱","送牛奶","箱子里这把钥匙，究竟开哪儿？"],
 [4,"ktf","ktfCast","ktfFly","penAir","三点过江","放风筝","云上的三颗红点，是金鱼还是燕子？"],
 [5,"bth","bthRoll","bthBox","choPress-2 choSeat-7 bthStrip","汽水摊大头贴","拍四连张","按快门的同学，怎样挤进合影？"],
 [3,"tgm","tgmClub","tgmPlay","capSign-1 bthIce-2 tgmMirror-4 tgmYard-3","一把糖纸","拼七巧板","一只七巧板的猫，为什么数来数去只有六种颜色？"],
 [3,"pkt","pktCase","pktPlay","arcKey-4 arcRule-6 pktTin","雨声盒","养电子宠物","借盘簿里那双耳朵，能跟你回家吗？"],
 [6,"slv","slvGone","slvBeam","mlkWake-3 mrbPlay-1 slvPickup-4 slvBird-6","晒被场旧秤","挪秤砣","有人收走了白帆家压小人书的熨斗。"],
 [4,"cbx","cbxWind","cbxBox","ktfWind-4","长脖子的晚饭","拨公共电话","谁在蓝顶电话亭里给月亮咬了个缺口？"],
 [4,"juk","jukJam","jukPlay","jukJam-5 rodPond-5 nctWall-1 ktfCast-10","借我半首","排点唱歌单","蓬蓬茶室有四首曲子，怎么只看见三颗钮？"],
 [5,"vcr","vcrTail","vcrWatch","vcrPear ndlFan-4 choStrip-7","第十下","放家庭录像","倒回去看看，数着跳绳的那个人是谁？"],
 [2,"tos","tosPlum","tosStand","tosAsk-6 tosRush-1 tosPhoto-2 cbxRing-7 ltnWheel-8","庙会里的小板凳","扔竹圈","有人套走了青蛙。谁抱走了小板凳？"],
 [4,"vot","votDust","votPoll","rodSound-4","收音机穿哪件","网页投票","拍到的是第一名，还是里子？"],
 [8,"rsk","rskHalf","rskRink","jukPair-7 rskFloor-4 jukShoe-7","停在半首的舞曲","滑一圈旱冰","乐声一停，谁的脚底下还在响？"],
 [6,"dpl","dplAsk","dplDesk","vcrAir-8 votPress-7 dplRoll-3 dplTurn-4 dplInk-5","书写社的手写奖状","写字钤章","大字四个，小字十来个，给两位老师各留一手。"],
 [2,"crn","crnAsk","crnClaw","crnAsk mrbWood-1 cbxCard-1","娃娃饭店","夹娃娃","昨晚夹走的猫，今天怎么还在上班？"],
 [3,"pxd","pxdAsk","pxdBoard","hutears-4 finPeek-1","画笔缝的猫耳朵","画一幅像素画","给右耳补三针，另外一只猫也会跟着长出针脚吗？"],
 [1,"trn","trnAsk","trnRide","pcdPair-3 ktfPress-7 labPress-2 trnAsk","往回开的绿皮车","坐车拍照","没换座位，火车头怎么跑到后面去了？"],
 [2,"btl","btlAsk","btlRiver","btlAsk dplCover-1 crnMenu-7","漂流瓶","匿名笔友","我等了一晚上，瓶子怎么不回信？"],
 [2,"brf","brfAsk","brfThread","pxdRub-8 pxdCard-6 crnBoard-7 brfMist-3 brfDoor-5 brfCall-4","早点摊的团购帖","跟楼截单","都说跟楼上，谁把饭团送上了二楼？"],
 [7,"pgr","pgrFind","pgrDesk","ndlGroup-4 reuorange-2","一只旧寻呼机","看传呼","两只搪瓷杯都画着橘子，谁来接这句话？"],
 [4,"wth","wthAsk","wthSky","pgrMarks-5 vcrKnob-4 dplBox-4 trnDesk-8 wthAsk","窗台气象站","接一片雪","一遍放学铃，怎么会报出三种天气？"],
 [2,"hct","hctAsk","hctShop","hctAsk trnFare-3 crnFair-7","街角理发","换发型","一刀落了地，我的长辫怎么还在？"],
 [5,"lkr","lkrArm","lkrDesk","mthMap-4 capSeat-5 oacNoon-4 lkrPress-3 lkrPair-2 lkrBench-4","西门寄存柜","开柜验扇","衣钩十二号，招领也十二号。你敢认这一把吗？"],
 [3,"lex","lexAsk","lexDesk","choPaper-1 busRoll-4","一部电子词典","翻页角","查查垫脚，再看看书角的蝌蚪。"],
 [6,"sht","shtAsk","shtRoof","rskBulb-2 brfCurtain-5 wthSky-6 lkrTurn-2 shtAsk","天台流星雨","连张星图","白幕上一连划过三颗星，为什么朝天拍的却是空的？"],
 [7,"dyr","dyrCall","dyrDesk","slvNews-4 trnLoop-8 dyrWide-5","桥湾交换日记","接半幅画","同一个第四页，怎么一换班就得擦掉半句话？"],
 [3,"blb","blbBorrow","blbPlay","arcKey-2 btlLamp-7","夜校的数花圃","种纸花","机房的窗台上，哪一朵是从屏幕里长出来的？"],
 [2,"lio","lioAsk","lioStage","lioAsk ndlGroup-3 rskRail-8","南门醒狮","舞一回狮","两人都说是对方带自己出场的。"],
 [4,"fly","flyInvite","flyPond","clkBench-1 hctEar-3 vcrWatch-5 rskRink-6","西塘的萤火虫","排车铃谱","车都停了，水边那两个小点怎么还在动？"],
 [2,"cln","clnAsk","clnDesk","lioBraid-6 crnScarf-1 clnList-5","玩具医院","补布偶","有人想借一只布狗，资料室却取出一个平信封。"],
 [8,"sod","sodAsk","sodBoard","sodAsk brfCall-1 shtFilm-4","汽水盖弹球","压发条","东街赢一瓶，西街赢一盖。能把一瓶带盖的汽水拿走吗？"],
 [3,"ime","imeLost","imeDesk","votSmall-7 finPin-6","栖川地方输入法","重打启事","明明念得一字不差，怎么有人拎着录音机跑到桥边了？"],
 [3,"inkb","inkbAsk","inkbAlbum","imeClass-7 lexFlip-7 blbRadio-3 votFoot-6","夜校同学录","画一笔","一张桌子，怎么能有九个同桌？"],
 [7,"wed","wedInvite","wedDesk","hutpit-4 mthHat-1 vcrCopy-1","论坛婚礼","分喜糖","饭店里七桌，送糖的却拎着八号牌。"],
 [8,"ocm","ocmAsk","ocmShop","ocmAsk tgmFilm-4 bthTen-4","旧货市场的相机","试拍一卷","封住漏光以后，屋顶的红霞怎么还在？"],
 [4,"frq","frqRumor","frqDial","btlButton-5 pgrDial-6","叫卖声与旧收音机","转动旋钮","谁在早市喊桃子不要钱，还能送上天？"],
 [5,"grt","grtAsk","grtDesk","spnRead-3 pcdPair-7","窗缝里的邮差","拉纸电影","窗户只开一条缝，谁替九号窗送件？"],
 [3,"wbk","wbkAsk","wbkDesk","arcRule-3 pktPlay-8","雨棚零号机","照旧上网卡","少了一把键盘的网吧，旧网址还在吗？"],
 [5,"cnd","cndRoll","cndDesk","trnRide-8 trnBox-6","纸厂换糖口","推车扫全景","隔着玻璃，怎样把一节绿皮车拍成两节？"],
 [4,"jog","jogVest","jogDesk","flyLater-8 blbBrick-7 tgmChalk-8","西塘听友会","跑一圈街灯","把背心借给最后一位，沿着一条发亮的小路回茶亭。"],
 [3,"cht","chtScreen","chtRoom","inkbNames-8 inkbSail-8 typBook-7","同桌聊天室","给同桌回图","三张表情，全叫同桌。多出来的椅子给谁坐？"],
 [3,"rbl","rblStrip","rblDesk","sgnDoor-3 sgnAlbum-2","猫尾圈","拼站标","借来两张图，为什么进门一次会多出一位客人？"],
 [4,"mdm","mdmShow","mdmDesk","finPocket-4 pgrFind-8","一根电话线","拨号收图","给三通电话让个空，看看那条鱼能不能游过来。"],
 [5,"sbt","sbtStill","sbtDesk","flyRepeat-8 jogLamp-6","给桥留三秒","校对字幕","两份西塘的片子剪在一起，哪一段得给后排空出来？"],
 [6,"dlx","dlxCurl","dlxDesk","hctSample-5 btlPaper-7","方格衣橱","做头像","纸娃娃多出来的那只耳朵，藏在背后。"],
 [4,"lft","lftNew","lftDesk","btlQuiet-5 dyrWide-8","末班鱼","接故事","同一分钟回了两层楼，鱼车往哪边开？"],
 [5,"nph","nphSleeve","nphDesk","imeTin-4 penMeet-6","西堤网络相册","推九宫格","两只手腕，怎么戴了两块表？"],
 [3,"dkp","dkpMove","dkpDesk","blbAir-8 typCopy-1","星期三的两张软盘","拷六张图","早班和晚班各交了一份同名的图。"],
 [6,"nbg","nbgBeans","nbgDesk","lkrHook-7 dyrDesk-4 sodStraw-3","三盆小灶","种点菜","上回洗了三个碗，这次端几道菜？"],
 [5,"cmb","cmbSleeve","cmbDesk","trnDesk-7 winBell-2","云上慢车","捉弹幕","看电影的人只坐一排，怎么三双手都举起来了？"],
 [3,"srf","srfCord","srfDesk","labMap-1 inkbClear-7","过道上的纸船","网上冲浪","相隔二尺四，怎么还要开船去送信？"],
 [4,"flr","flrNight","flrDesk","clkColumn-6 votDust-6","十一楼的沙发","抢楼","往上走九级台阶，怎么就到了十一楼？"],
 [5,"glw","glwYard","glwDesk","tgmClub-9 finStamp-5","末排灯箱","做闪字","两只耳朵一条尾巴，都能放进窄窄的签名栏吗？"],
 [7,"nws","nwsTree","nwsDesk","ponyRoom-1 kpsSill-1","空信封里的春天","剪一朵报花","信封上剪出八扇窗，哪扇先亮？"],
 [5,"drf","drfFrame","drfDesk","hutnine-2 huthalf-3","退信里的鱼","试投小鱼","留言本搬了家，旧地址怎么带回两张不同的回条？"],
 [7,"ped","pedBag","pedRide","bkfRain-2 bkfWheel-6","西门送报车","骑车送报","借来一辆绿铃车，三份晚报，哪家窗台上有只碗？"],
 [6,"rfl","rflBack","rflFrame","pgrSeat-6 movSteps-1","合影的背面","补拍合影","镜子能不能把站在相机后面的爸爸也拍进来？"],
 [6,"wnd","wndReceipt","wndGame","dyrDot-6 imeDesk-7 dyrDot-5 spnRead-5","桥湾百店","摆橱窗","招牌上少了个“货”字，一夜就能开一百家店？"],
 [5,"elp","elpBox","elpStage","shtLight-6 wthAsh-8 wthFelt-1","炉子里的小象","演皮影戏","小象能把纸伞带回来吗？地瓜摊上的雪快下到幕前了。"],
 [7,"ses","sesBread","sesFold","slvNews-1 busPass-2 lexVoices-1","沙沙响的街道","倾斜纸袋","烧饼摊前，多了一排等着你走完迷宫的麻雀。"],
 [1,"skf","skfPier","skfDeck","votStill-3 dplRoll-1 votWire-7 votPoll-1","借我半小时水路","擦船窗","爸爸读了十几年的那本书，为什么变成了三本？"],
 [8,"jzi","jziHome","jziCourt","vcrCrop-7 srfCord-3 vcrVest-4 vcrEdit-7","这一脚算谁的","踢毽子","外婆数了一百多下，穿红鞋的小孩只数了两下。"],
 [1,"jug","jugOrder","jugTray","mlkRetire-2 hutsoup-2 nctLetter-1 hutsoup-6","七下就开饭","分汤","汤摊第一桌留了两个座。帮他们腾出手，一块儿吃顿热的。"],
 [8,"kal","kalCall","kalTube","umbDrop-6 pxdStool-4 umbPane-8 umbRound-9","还欠你半朵","转万花筒","用伞铺剪剩的蓝边，能不能替送报人接回半朵花？"],
 [4,"egr","egrFirst","egrLight","pcdPaint-5 pcdPair-4 dyrLens-4 pcdPost-6","借白鹭抬一脚","拍白鹭","白鹭的脚总藏在水里。帮等了十三年的人，拍三张参考照。"],
 [6,"pul","pulHole","pulHall","winTap-2 brfDoor-7 cmbBang-1 winWave-3","热的走楼梯","摇双篮","一根绳子，两只篮。替台下等开饭的街坊收齐空碗和勺子。"],
 [1,"bkp","bkpAlone","bkpBook","pawChair-6 pawProof-2 pawChair-7 skfType-4","他记得自己撑伞","翻立体书","孩子记得自己撑伞，师傅却记得他奶奶。把理发店从书里立起来看看。"],
 [7,"rly","rlyLine","rlyStart","raceClock-5 ndlPrint-6 raceMeet-2 rlyBox-3","再跑一棒","跑接力","十二年后再传一回雨靴。这次，妈妈们要站到交接区。"],
 [6,"wve","wveAsk","wveLoom","typSlip-5 pxdLost-7 wvePage wveAsk-1","同桌的书签","织书签","一条书签，两位同桌各记得一种颜色。去北门改衣铺织一回。"],
 [5,"lgn","lgnAsk","lgnDesk","rblStrip-3 sbtLine-3 lgnAsk-1","最后一次上线","拉晒相绳","网上的相册停了三年。谁还在给窗台第四排添留言？"],
 [1,"smm","smmAsk","smmDesk","pcdGreen-7 btlQuiet-6 smmAsk-1","没有寄出的暑假","拼明信片","冰室要换桌面了。两张没寄出的明信片，能帮老朋友认回座位吗？"],
 [2,"mdr","mdrAsk","mdrDesk","blbBorrow-5 dkpMove-3 mdrAsk-1","午夜维修站","修旧电脑","旧电脑哑了，两张等着放的片子都叫「回家」。"],
 [3,"mtg","mtgAsk","mtgDesk","inkbCards-8 inkbClear-6 mtgAsk-1","明天还会见面吗","找校门","当年约在校门见，却等出了两个门口。今晚这顿饭在哪儿吃？"],
 [4,"eht","ehtAsk","ehtDesk","wbkBox-5 wbkLamp-5 srfShoal-6 ehtAsk-1","第八个网站","修复旧站","本子上抄过七个站名。封底那句「第八个，留给下一位」呢？"],
 ];
 // 蓝牌按地段分，下面这排按玩法分。只用公开的物件和叫法，不拿回信、奖品名或解法填索引。
 const kinds={all:'全部玩法',pick:'先逛三家',look:'观察推理',make:'动手做',game:'怀旧游戏',show:'声光剧场',visit:'街坊往来'};
 const picks=['stl','arc','glw'];
 const objects={
  look:{
   lgn:'个人主页 纸飞机 晒相绳 晒相台 窗台第四排 个人网站 燕尾夹 停更',
   mtg:'夜校旧门 老校门 迟到的人 同桌饭 毕业聚会 叠街景 透明书皮',
   eht:'五分钟站 隐藏网站 半个钟 夜车 小格本 断链 旧网页 第8个网站',
   egr:'白鹭 白路 白露 白鹭汀 白路汀 鹭鸶脚 白鹭观鸟 看鸟 湿地 寻鸟 候鸟 拍鸟 认鸟 观鸟 望远镜 观鸟镜 翠鸟 野鸭 绿头鸭 取景框 抬脚 俯身 展翅 摄影 晒底片',
   jug:'锅盖 七下就开饭 分一半 量杯 平分汤 倒汤谜题 蓝壶 分量 分汤题 汤锅 分水谜题 八五三 壶倒水 倒水游戏',
   drf:'退信鱼 退信漁 试寄小鱼 旧留言本 旧站退信 退回的留言 水路接龙',
   stl:'红板凳 塑胶凳 白条凳 收摊照片',plum:'半张菜单 梅汤铺 老门牌',fin:'看图器 GIF动图 小鱼缸',
   win:'老楼窗户 毕业合影 亮灯时间',race:'接力赛 跑步名次 报纸校样',cnr:'鞋广告 广告纸 报纸缺角',
   umb:'透明雨伞 伞面 花伞 伞中街景',slv:'杆秤 老式秤 称重砝码',pgr:'传呼信息 BB呼机 数字寻呼',
   wth:'糖罐 糖罐子 透明糖罐 玻璃罐 雪花球 雪景球 玻璃雪球 黑卡 接雪卡',lkr:'扇骨 扇面 失物牌',
   lex:'词典翻页 电子辞书 方言字典',ocm:'胶片机 漏光测试 双曝光',wbk:'网吧上机卡 网址卡 旧书签',
   dkp:'磁盘 软磁盘 电脑磁盘 文件备份'
  },
  make:{
   smm:'江堤冰室 没寄出的明信片 冰碗 杯痕 碗印 七粒豆 绿帽檐',
   mdr:'夜修铺 旧电脑 双窗机 送修 电脑维修 灯片 维修站',
   wve:'织书签 双面书签 织布机 织布几 织带 手织书签 木织机 织布 小织机 织锦 织布游戏 梭子 书签 改衣铺 北门改衣铺 织机 编织 手织 缝纫机 经纬线 蓝箭头 黄箭头 灯芯绒 踏板 过梭 夜校 织带机 織布機 織書籤 卷线卡',
   bkp:'翻立体书 立体书 立体输 立体画 机关书 蓝书皮 转花灯 纸伞 剪发 纸剧场 纸片人 拉拉书 弹出书 翻翻书 蓝皮书 纸雕 垫报纸 增高垫 转花筒 理发椅 理发灯 花筒 纸人 一个人撑伞 爷爷奶奶 芦桥夜渡',
   kal:'万花筒 万花桶 旋转 彩玻璃 镜筒 花纸筒 彩珠 玻璃窗 小小的雨窗 还欠你半朵 镜花 车铃',
   wnd:'开家小店 百货橱窗 开橱窗 桥湾百货 摆橱窗 桥弯百店 拼店面 开小店 小店拼图',
   rfl:'借镜拍照 镜中父女 镜子合照 取景器 父女合影 谢幕照 父女合映 补拍合照',
   ltn:'纸灯笼 旋转灯 猫灯',kpsTag:'洗衣牌 取件牌 洗衣票',kpsNib:'铅笔帽 笔杆 报纸笔套',
   clk:'闹表 发条钟 小齿轮',kpsSill:'垫脚砖 板凳桥 小砖头',sew:'针线盒 补坐垫 布垫',
   impr:'花窗拼图 冲印条 六格相片',pcd:'风景明信片 手绘卡片 邮资片',bth:'四连拍 四格大头贴 相片贴纸',
   tgm:'糖纸拼图 七巧拼板 七块拼图',dpl:'毛笔 毛笔字 奖状纸 盖章',pxd:'像素图 像素猫 像素画板',
   hct:'理发剪 发辫 理发围布',sht:'流星连线 观星图 星座连线',dyr:'日记本 拼画 半张画',
   cln:'布偶狗 布玩具 玩偶补丁',inkb:'毕业留言册 同窗录 连笔画',grt:'栅格卡 柵格卡 光栅卡 光柵卡 纸电影 条纹卡 纸片电影 栅格电影',
   rbl:'网页按钮 个人站 互换站标',dlx:'换装头像 纸片娃娃 头像衣柜',glw:'横幅 横幅灯箱 闪字横幅 签名横幅 发光签名 霓虹字',
   nws:'剪纸窗花 剪刀 折纸窗花'
  },
  game:{
   rly:'操场 田径 田经 跑步 运动会 跨栏 跨拦 接力 接力棒 雨靴接力 交接棒 接棒 障碍赛 障碍跑 泥地 跑酷 百米 短跑 跳栏 体育站 田径场 跑接力 雨靴 接力跑 计时赛 重聚赛 橘子汽水 鞋盒',
   pul:'双吊篮 吊蓝 吊篮 双篮 窗台 送饭 传菜 空碗 传菜梯 北门针织厂 针织厂 纳凉夜 滑轮 搬运工 吊筐 提篮 升降机 木楼 竹篮 厂庆 北门 网兜 收碗 摇双篮 黄篮 蓝篮 收勺 热的走楼梯',
   jzi:'鸡毛毽 毽球 毽子 舞毽 西堤水塔 水塔下的小操场 外婆的毽子 毽子游戏 羽毛毽 踢建子 双人对踢',
   ses:'纸袋迷宫 折痕迷宫 抖报纸 收报纸 旧报纸 芝麻漏了 听声辨物 倾斜报纸 迷宫游戏 沙沙响 抖报止',
   ped:'自行车送报 报袋 送报纸 送晚报 报童 送抱纸 骑单车送报',
   rod:'钓竿 鱼漂 钓鱼竿 鱼塘',abc:'算盘珠 珠算练习 小算盘',pony:'马走日字 象棋马 马跳棋盘',
   mrb:'玻璃弹子 弹子棋 玻璃珠子',arc:'图标消除 网吧连连看 配对消除',typ:'打字赛车 键盘小车 拼音赛车',
   mov:'打包箱 收纳游戏 箱子收纳',pen:'手绢伞 空投游戏 小降落伞',ktf:'风筝线 纸风筝 金鱼风筝',
   pkt:'电子宠物机 口袋宠物 电子宠物蛋',tos:'套圈圈 庙会套圈 竹套圈',rsk:'旱冰鞋 溜冰鞋 轮滑场',
   crn:'娃娃机 抓娃机 爪机',blb:'种花扫雷 数字扫雷 扫雷花园',lio:'舞狮头 狮子舞台 舞狮步',
   sod:'弹球机 弹珠机 汽水盖子',jog:'夜跑地图 路灯连线 一笔走',nph:'滑块游戏 九格拼图 照片华容道',
   nbg:'种菜农场 菜园子 小菜园',srf:'鼠标走迷宫 纸船冲浪 一步一停',flr:'抢层 抢沙发游戏 论坛爬楼 尼姆游戏'
  },
  show:{
   skf:'夜渡 擦雾 乘船 船窗 芦桥 夜读 水上阅览室 书皮 船票画 小夜度 坐船 岸景 大字本 大字书',
   elp:'皮影戏 皮影 小象借伞 纸影戏 寻伞 地瓜车 纸伞戏 手工课 小像借伞',
   nct:'拟音道具 黄豆配音 雷雨声',spn:'录音带 卡带 广播磁带',cho:'自行车合奏 车铃节拍 铃铛谱',
   oac:'露天银幕 电影幕布 露天电影票',mth:'手影戏 蛾子影子 灯影戏',cap:'黑场 电影场记板 片头打板',
   rhs:'桌上剧场 巴士模型 排戏',juk:'点歌机 投币唱机 点唱机 唱片机',vcr:'家用录像机 老录像带 VHS',
   trn:'绿皮火车 老火车 火车票 车窗照',fly:'车铃曲 萤火灯 车铃乐谱',frq:'调频收音机 收音机旋钮 叫卖录音',
   cnd:'全景扫描 扫描机 车厢重影',sbt:'字幕校时 时间码 字幕轴',cmb:'弹幕电影 弹幕列车 滚动字幕'
  },
  visit:{
   ndl:'夜市面馆 拼桌券 面条摊',lab:'桌面宠物 桌面螃蟹 小螃蟹 机房三号机',sgn:'签名档图片 旧论坛签名 网站互链',
   wani:'鱼的点歌信 电台点播 点歌单',paw:'找猫启事 猫咪走失 寻宠启事',reu:'网友重聚 周年相册 近况明信片',
   bkf:'以书换书 旧书交换 淘旧书',bus:'16路 末班公交 巴士站 公交站牌',mlk:'送奶工 订奶箱 牛奶箱 奶瓶',
   cbx:'公话亭 电话磁卡 公用电话亭',vot:'收音机外壳 网上投票 投票帖',btl:'匿名信 瓶中信 瓶子交友',
   brf:'早饭团购 早点接龙 饭团订单',ime:'拼音输入 选字框 打字选词',wed:'喜糖盒 网络婚礼 电子喜帖',
   cht:'QQ表情 QQ聊天 聊天表情 老式聊天室',mdm:'拨号器 猫上网 拨号下载 拨号收图 让电话',
   lft:'接龙帖 故事续写 接力小说'
  }
 };
 const routes=plans.map(([area,key,start,play,dest,title,verb,note])=>{
  const kind=Object.keys(objects).find(k=>Object.hasOwn(objects[k],key));
  return {area,key,start,play,echo:dest.split(' '),title,verb,note,kind}
 });
 // 只收玩家在操作页能做的事。每个短语单独索引，不能把相邻两句的头尾粘成命中词。
 const actions={
  wve:'织书签 双面书签 手织书签 木织机 织布机 织布几 织带 织布 织布游戏 织机 小织机 织图案 同桌的书签 改衣铺 北门改衣铺 编织书签 织锦 踩踏板 送梭子 織布機 織書籤',
  lgn:'晒照片 晒相片 拉晒相绳 窗台合影 最后一次上线 西巷晒相台',
  smm:'擦印明信片 拼明信片 镜读 留座 没有寄出的暑假 江堤冰室',
  mdr:'修电脑 修旧电脑 修小车 修灯片 午夜维修站 南门夜修铺',
  mtg:'找校门 叠街景 找旧门 明天还会见面吗 约饭 夜校旧门',
  eht:'修复旧站 修复网站 捡网页 收集残链 第八个网站 五分钟站 five.qc',
  rly:'跑酷 跳栏 跨拦 跨栏 障碍赛 跑接力 接力跑 接力赛 雨靴接力赛 田径 田经 田径场 障碍跑 交靴 交接棒 接棒 接力棒 竞技跑 南堤体育站 再跑一棒 百米赛 短跑 重聚赛 计时跑',
  bkp:'翻立体书 立体书 立体输 机关书 纸雕 弹出书 转花筒 理发灯 垫报纸 增高垫 纸房子 蓝皮书 翻翻书 拉拉书 立体贺卡 他记得自己撑伞 纸板书 立体小人书',
  pul:'摇双篮 双篮 吊篮 吊蓝 滑轮 传菜梯 提篮 双吊篮 木楼 竹篮 吊筐 针织厂 北门针织厂 收碗 送碗 送饭 空碗 升降机 传菜 热的走楼梯 走楼梯 搬碗',
  egr:'拍白鹭 拍鸟 抓拍 观鸟 望远镜 望远境 观鸟镜 白鹭汀 白路汀 江滩观鸟 湿地观鸟 拍翠鸟 拍野鸭 观鸟台 看鸟',
  kal:'万花筒 万花桶 转万花桶 旋转万花筒 镜筒拼花 转花镜 自己做万花筒 拼花样 转镜筒',
  jug:'分汤 倒汤 倒水 分水 量水 平分一锅汤 到汤 倒水游戏 平分汤',
  jzi:'踢毽子 踢键子 踢毽 鸡毛毽 踢毽球 接毽子 连踢 水塔下踢毽子',
  skf:'擦船窗 擦雾 乘船 夜渡 看两岸 借半小时水路 小夜度 画书皮',
  ses:'倾斜纸袋 纸袋迷宫 芝麻迷宫 抖报纸 抖报止 收报纸 折痕迷宫',
  elp:'演皮影戏 操纵皮影 玩皮影 小象借伞 皮影戏 找伞 送伞 小像借伞',
  wnd:'摆橱窗 开家小店 开小店 小店拼图 试摆橱窗 桥弯百店 百货橱窗 橱窗搭配',
  rfl:'补拍合影 借镜拍照 镜中父女 父女合影 镜子合照 父女合映 取景 拍双人照',
  ped:'骑车送报 送报纸 自行车送报 送抱纸 送晚报 送报小游戏 骑车 送报',
  drf:'试投小鱼 给鱼接水路 旧址试投 接水路 退信鱼 退信漁 退信渔',
  stl:'比两张照片 点板凳 数凳子',rod:'甩鱼竿 钓鱼游戏 河边钓鱼',plum:'补店铺地址 找酸梅汤摊',abc:'打算盘 拨算珠 算盘练习',
  ndl:'挑面吃 点碗面 面摊拼桌',ltn:'装走马灯 拼灯笼',pony:'跳马 下象棋 走马步',kpsTag:'翻纸牌 晾取衣牌',
  mrb:'玻璃珠游戏 撞弹珠',lab:'挑座位 机房座位 找桌宠',kpsNib:'放铅笔 收文具',arc:'连线消除 连连看游戏',
  typ:'键盘打字 打字开车 练习打字',fin:'翻动图 整理压缩包',sgn:'接签名 修签名图 链接接力',wani:'寄点歌卡 电台点歌 点歌寄语',
  clk:'修闹钟 装齿轮 修钟表',nct:'给短片配音 配雨声',spn:'调广播带 调播报时间',cho:'自行车铃 摇车铃',
  oac:'搭幕布 放电影',mth:'摆影子 看影子戏',cap:'对齐片头 电影打板',rhs:'星星动画 排星星',
  paw:'找小猫 寻猫游戏 找走失的猫',mov:'收拾行李 整理行李 装箱游戏',kpsSill:'铺小路 摆砖头',win:'认窗户 猜亮灯时间',
  sew:'缝垫子 缝坐垫',race:'改名次 校对成绩 看比赛成绩',cnr:'修补广告 补报纸',reu:'合影卡 纪念网页 近况留言',
  bkf:'交换旧书 换本书',umb:'撑伞 转雨伞',impr:'拼照片 旧照拼图',pen:'扔降落伞 手帕降落伞',
  bus:'坐公交车 换公交 找末班车',pcd:'画明信片 写明信片 寄张卡片',mlk:'送奶 配送牛奶',ktf:'放纸鸢 风筝游戏',
  bth:'贴纸相机 拍大头贴 四格照',tgm:'玩七巧板 拼彩纸',pkt:'养宠物 宠物机 电子宠物游戏',slv:'称东西 用杆秤',
  cbx:'打公用电话 打电话 磁卡电话',juk:'排歌单 投币点歌 自助点歌',vcr:'看录像带 放录像',tos:'扔圈 套竹圈 摆摊套圈',
  vot:'参与投票 选外壳',rsk:'轮滑 滑旱冰 溜冰游戏',dpl:'写奖状 印章 练毛笔字',crn:'抓公仔 夹公仔 抓娃娃游戏',
  pxd:'画像素头像 画头像 画点阵图',trn:'坐火车 看小火车 火车拍照',btl:'捡瓶子 给笔友写信 捞漂流瓶',brf:'订早餐 早点团购 团购接龙',
  pgr:'翻传呼机 查传呼 翻寻呼机',wth:'接雪花 接雪 看雪',hct:'剪头发 试发型 做发型 剪发游戏',lkr:'开储物柜 开寄存柜',
  lex:'查字典 翻词典 查单词',sht:'连星座 看流星 连星星',dyr:'交换画 接图 接力画',blb:'种花游戏 纸花扫雷 数字花园',
  lio:'舞狮子 舞狮游戏',fly:'看萤火虫 车铃谱子',cln:'修玩具 修布娃娃 缝玩偶',sod:'玩弹球 打钢珠 弹球台',
  ime:'练输入法 输入法打字',inkb:'一笔画图 连线画图',wed:'发喜糖 办婚礼 婚礼分糖',ocm:'试相机 旧相机验货 检查漏光',
  frq:'调收音机 转收音机 收听叫卖',grt:'纸动画 拉动画 栅格动画',wbk:'找旧网址 翻上网卡',cnd:'拍全景 拍火车 拉长火车',
  jog:'一笔走完 亮路灯 夜跑游戏',cht:'进聊天室 发表情 发表情包',rbl:'挂友链 做站标 换友情链接',mdm:'拨号上网 断点续传 接电话',
  sbt:'做字幕 配字幕 对字幕 调字幕时间',dlx:'纸娃娃换装 纸娃娃穿衣 给娃娃换衣服',lft:'故事接龙 接龙小说 读互动小说',
  nph:'照片拼图 推格子 相册拼图',dkp:'装软盘 整理软盘 拷贝文件 复制文件',nbg:'阳台种菜 好友浇水 种番茄 种南瓜 种豌豆 选菜籽 帮忙浇水',
  glw:'做签名 横幅制作 个性签名 电子灯牌',flr:'抢楼游戏 盖楼抢沙发 论坛报数 轮流报数',srf:'控船 练习鼠标 纸船小游戏 纸船过河',cmb:'看弹幕 接弹幕 发条弹幕 弹幕小火车',nws:'剪窗花 折纸剪花 剪纸游戏'
 };
 const verbs=new Set();
 Q.playTerms=new Map();
 for(const row of routes){
  const names=[row.verb,...(actions[row.key]||'').split(' ')].filter(Boolean).map(Q.matchText);
  Q.playTerms.set(row.play,names);
  for(const name of names)verbs.add(name)
 }
 Q.playPhrase=word=>{
  if(verbs.has(word))return word;
  const short=word.replace(/^(?:请问)?(?:我想要|我想|我要|想|哪里能|哪里可以|在哪里能|我可以在哪)?(?:玩一下|玩玩|去玩|找找|去|玩)?/u,'').replace(/(?:在哪里|在哪儿?|怎么玩|吗|呀|呢)$/u,'');
  return verbs.has(short)?short:''
 };
 const byKey=new Map(routes.map(row=>[row.key,row]));
 // 看屋主的留言本不动续页。屋里能亲手玩的纸耳朵和钥匙牌，点过才记位置。
 const homeTools=new Map([['ponyRoom',{key:'pony',act:'ponyEar'}],['winKey',{key:'win',act:'winTurn'}]]);
 const point=new Map(),replyOwners=new Map(routes.flatMap(row=>row.echo.map(id=>[id,row])));
 // 回信常常寄到别人的帖子里。先核对签收记录，才把那一楼（或整张照片）算在寄件人名下。
 function letterAt(v){
  const key=v.anchor&&R[v.anchor]?.page===v.id?v.anchor:v.id;
  return replyOwners.has(key)&&Q.hasEcho(key)?replyOwners.get(key):null
 }
 const transit=()=>Array.isArray(S.tasks.atlas?.through)?S.tasks.atlas.through:[];
 function buildIndex(){
  if(point.size)return;
  for(const row of routes){
   point.set(row.start,row);point.set(row.play,row);
   // 串门本身不算开了一段故事。屋里单独开的相册、摊位和书签页可以续。
   for(const id in P)if(id.startsWith(row.key)&&Q.people[P[id].author]?.id!==id)point.set(id,row);
  }
  point.set('relayPic',byKey.get('lab'))
 }
 const modes={all:'都看看',new:'还没逛',more:'接着玩',echo:'有回信',star:'收藏'};
 const log=()=>Array.isArray(S.tasks.atlas?.book)?S.tasks.atlas.book:[];
 const ok=id=>!!R[id]&&pageAllowed(R[id])&&pageAllowed(P[R[id].page]);
 const place=v=>point.has(v.anchor)&&R[v.anchor]?.page===v.id?v.anchor:v.id;
 const allowed=row=>ok(row.start)&&ok(row.play);
 const recent=row=>log().find(entry=>entry&&entry.key===row.key&&
  (point.get(entry.id)===row||homeTools.get(entry.id)?.key===row.key)&&ok(entry.id));
 // 只给已公开的来帖和玩法建小索引。不跨进正文、隐藏楼层和玩家自己的留言。
 const wordsByRoute=new Map();
 const pickText=v=>typeof v.atlasFind==='string'?v.atlasFind.trim().slice(0,44):'';
 function routeWords(row){
  if(wordsByRoute.has(row.key))return wordsByRoute.get(row.key);
  const index=[row.title,row.note,...Q.playTerms.get(row.play),areas[row.area],kinds[row.kind],
   ...(objects[row.kind]?.[row.key]||'').split(' ')];
  for(const id of [row.start,row.play]){
   const r=R[id],p=P[r.page];
   index.push(r.author,p.author,r.title,p.title,r.tags,p.tags,r.at.slice(0,4),Q.sites[p.site]);
  }
  const wordlist=index.filter(x=>x!=null).map(Q.matchText);
  wordsByRoute.set(row.key,wordlist);return wordlist
 }
 Q.streetMatch=(row,word)=>{
  const key=Q.playPhrase(word)||word;
  if(routeWords(row).some(s=>s.includes(key)))return true;
  if(S.guest||!row.replies?.length)return false;
  return row.replies.some(id=>{
   // 图里仍能找原帖作者。信箱只按真正的回信人和该封信的内容查找。
   const words=Q.echoWords(id);
   return words.length&&[...words,R[id].author].some(v=>Q.matchText(v).includes(key))
  })
 };
 function matches(row,words){return words.every(w=>Q.streetMatch(row,w))}
 function submit(form){
  if(form.id!=='at-ask'||here().id!=='atlas')return;
  const query=form.elements.namedItem('district').value.trim().slice(0,44);
  here().atlasFind=query;freshFocus()
 }
 function view(v){
  buildIndex();
  const area=Number.isInteger(v.atlasArea)&&areas[v.atlasArea]?v.atlasArea:0;
  const mode=!S.guest&&typeof v.atlasMode==='string'&&owns(modes,v.atlasMode)?v.atlasMode:'all';
  const kind=typeof v.atlasKind==='string'&&owns(kinds,v.atlasKind)?v.atlasKind:'all';
  const seen=new Set(S.guest?[]:S.visited),saved=new Set(S.guest?[]:S.stars),begun=new Set();
  const through=new Set(transit());
  for(const id of seen)if(point.has(id)&&!through.has(id))begun.add(point.get(id));
  const all=routes.filter(allowed).map(row=>{
   const replies=row.echo.filter(k=>Q.hasEcho(k)),last=S.guest?null:recent(row);
   const tried=!!(last||begun.has(row)||replies.length);
   const star=[...saved].some(id=>(point.get(id)||point.get(R[id]?.page))===row);
   const entry={...row,replies,last,total:row.echo.length,remaining:row.echo.filter(id=>!replies.includes(id)),mark:saved.has(row.start),star,new:!tried,echo:!!replies.length,seq:last?log().indexOf(last):1000};
   // 看过介绍就算逛过。要列入“接着玩”，还得真正动手或主动夹进任务本。
   entry.more=!S.guest&&entry.remaining.length>0&&Q.storyTracked(entry);
   return entry
  });
  const query=pickText(v),words=query.split(/\s+/).map(Q.matchText).filter(Boolean).map(w=>w.replace(/^((?:19|20)\d\d)年$/,'$1'));
  const local=all.filter(row=>(!area||row.area===area)&&
   (kind==='all'||(kind==='pick'?picks.includes(row.key):row.kind===kind))&&
   (!query||words.length&&matches(row,words)));
  const rows=local.filter(r=>mode==='all'||r[mode]);
  if(mode==='more')rows.sort((a,b)=>a.seq-b.seq);
  if(mode==='echo'){
   const seq=r=>Math.max(0,...r.replies.map(k=>Number(S.tasks.echo?.[k])||0));
   rows.sort((a,b)=>seq(b)-seq(a))
  }
  return {area,mode,kind,local,rows,all,query,words}
 }
 Q.streetPage=id=>{buildIndex();return point.has(id)||id==='stool'};
 // 夹在别人楼下的回信归寄件的故事。操作本页的实物，进度仍归这件实物。
 Q.streetTask=(id,act)=>{
  buildIndex();
  const tool=homeTools.get(id);
  if(tool)return act===tool.act?tool.key:undefined;
  return (id==='stool'?byKey.get('stl'):point.get(id))?.key
 };
 Q.keepHomeMove=key=>{
  const id=here().id;
  if(homeTools.get(id)?.key===key)writeLog({key,id,top:paper.scrollTop},here())
 };
 Q.sideStory=()=>{
  if(S.guest||Q.practicing?.())return '';
  const id=place(here());
  if(id==='stool')return '收摊以后';
  buildIndex();
  return (letterAt(here())||point.get(id))?.title||''
 };
 Q.atlasEntries=()=>S.guest?[]:view({}).rows;
 // 只有实际收到的跨帖回信才能给这一楼指路。普通回帖仍属于所在页。
 Q.streetAt=(v=here(),places=Q.atlasEntries())=>{
  if(S.guest||!v||!ok(v.id))return;
  buildIndex();
  const letter=letterAt(v);
  if(letter)return places.find(r=>r.key===letter.key);
  const floor=R[v.anchor]?.page===v.id&&ok(v.anchor)?v.anchor:'';
  if(floor){
   const owner=point.get(floor);
   const match=places.find(r=>r.key===owner?.key||r.replies.includes(floor));
   if(match)return match
  }
  const home=homeTools.get(v.id);
  if(home)return places.find(r=>r.key===home.key&&r.last?.id===v.id);
  const row=v.id==='stool'?byKey.get('stl'):point.get(v.id);
  return row?places.find(r=>r.key===row.key):places.find(r=>r.replies.includes(v.id))
 };
 Q.resumeStreet=(places=Q.atlasEntries())=>{
  if(S.guest||Q.practicing?.())return '';
  const row=places.filter(r=>r.more&&r.last).sort((a,b)=>a.seq-b.seq)[0];
  return row?b('atlasResume','续「'+row.title+'」 ↗',row.key,'jump','title="上次停在 '+esc(pageTitle(R[row.last.id].page))+'"'):''
 };
 const otherLetter=(v,row)=>{const sender=letterAt(v);return !!row&&!!sender&&sender!==row};
 function register(v){
  buildIndex();
  const id=place(v),row=point.get(id);
  if(S.guest||S.hidden||!row||!ok(id))return;
  // 经回信读到另一家玩法页的楼下，保留上次真正在那里玩的进度。
  if(otherLetter(v,row)){
   if(!recent(row)&&!transit().includes(id))S.tasks.atlas={book:log(),through:[id,...transit()].slice(0,replyOwners.size)};
   return
  }
  const mark={id,key:row.key,top:v.top||0};
  // 从近景切回原帖后，也要记住原来的入口。两份滚动位置分别归给各自的画面。
  if(id===row.play&&(v.bench===row.key||Number.isFinite(v.benchTop))){
   if(v.bench===row.key){
    mark.field=true;
    if(Number.isFinite(v.pageTop))mark.pageTop=v.pageTop
   }else{
    mark.benchTop=v.benchTop;
    if(Array.isArray(v.open)&&v.open.includes('reading/intro'))mark.intro=true
   }
  }
  writeLog(mark,v)
 }
 function writeLog(first,v) {
  // 借物簿、串门时亲手动过的东西和工作台，都回到翻看它的那个位置。
  if(v&&window.QCWorld?.sourcePlace?.(v.fromScene)){
   first.from=v.fromScene;
   if(v.fromPlace)first.fromPlace=v.fromPlace
  }
  S.tasks.atlas={book:[first,...log().filter(r=>r&&r.key!==first.key&&byKey.has(r.key))].slice(0,routes.length),
   through:transit().filter(k=>k!==first.id)}
 }
 // 在现场动过手就可以续。路过、点开相片或还没出手时，不替玩家加一笔。
 Q.saveAtStreet=(key,data,flush=true)=>{
  if(S.guest)return;
  S.tasks[key]=data;
  Q.beginStory(key);
  const w=window.QCWorld,row=byKey.get(key);
  if(w?.live?.()&&!Q.practicing?.()&&w.houses?.[key]===S.river.scene){
   const last=log()[0];
   if(row&&allowed(row)){
    const current=last?.key===key&&last.field&&last.id===row.play;
    const mark=current?last:{key,id:row.play,top:0,field:true};
    // 只更新这一页上的站位。连续落笔不再增页，也不把上次的来路套进去。
    const origin=w.sceneBookmark?.();
    if(origin){mark.from=origin.key;mark.fromPlace=origin}
    if(!current)writeLog(mark)
   }
   // 离开现场会推进桌面时钟。交棒、送梭等动作当场收到的信，就在这一刻盖戳。
   if(row?.echo.some(id=>!Number.isSafeInteger(S.tasks.echo?.[id])&&Q.hasEcho(id)))Q.latestEcho()
  }
  if(flush)persist(false)
 };
 Q.atlasScroll=v=>{
  if(S.guest)return;
  const first=log()[0];
  if(first&&first.id===place(v)&&typeof first==='object'&&!otherLetter(v,byKey.get(first.key)))first.top=v.top
 };
 builtins.atlas='栖川街坊图';
 (Q.more.hutmap??=[]).push(['atlas','沿蓝牌走 · 我画的栖川街坊图']);
 const pressed=state=>'aria-pressed="'+state+'"';
 const idPlate=(i,sel)=>b('atlasArea',areas[i],i,'at-place ap'+i,pressed(sel)+' aria-label="蓝牌 '+i+'，'+areas[i]+'"');
 const town=()=>'<canvas width="360" height="113" role="img" aria-label="傍晚的小城，江水穿过两排屋顶，北岸的钟楼和电台之间是家属楼与渡口，近岸有西堤、夜市、银幕和报亭。" data-atlas></canvas>';
 Q.atlasCard=(caption='点蓝牌逛街，来我家借张图。')=>`<button data-go="atlas" class="at-card">${town()}<span><b>栖川街坊图　↗</b><small>${esc(caption)}</small></span></button>`;
 Q.atlasQuick=()=>`<div class="at-quick">${a('atlas','街坊图')+(!S.guest&&view({atlasMode:'more'}).rows.length?b('atlasContinue','接着上次逛'):'')}</div>`;
 Q.atlasSuggest=(q,site,n)=>!site&&(/地图|街坊图|街訪圖|街坊圖|街防图|小游戏|找玩法|我想玩|小遊戲|有啥玩|有什么好玩|去哪|随便逛|去哪儿?玩|还有啥|接着玩|到处逛|栖川導航|逛街/.test(q)||q&&!n)?
  `<div class="at-suggest">${a('atlas','找条街随便逛逛 → 栖川街坊图')}</div>`:'';
 // 保留旧图上的物件简称。回信人由信箱提供，不能用所在楼层的楼主代替。
 const replyHints={
   'typSlip-5':'指宽','pxdLost-7':'瓶盖','wvePage':'两个结尾','wveAsk-1':'书签',
   'rblStrip-3':'那双拖鞋','sbtLine-3':'合影','lgnAsk-1':'照片背后',
   'pcdGreen-7':'擦痕','btlQuiet-6':'镜子','smmAsk-1':'多一只碗',
   'blbBorrow-5':'灯罩','dkpMove-3':'搪瓷杯','mdrAsk-1':'后排',
   'inkbCards-8':'空纸','inkbClear-6':'地上的记号','mtgAsk-1':'赶上了',
   'wbkBox-5':'门牌','wbkLamp-5':'胶圈','srfShoal-6':'折痕','ehtAsk-1':'窗边',
   'raceClock-5':'交靴','ndlPrint-6':'第四碗','raceMeet-2':'加油牌','rlyBox-3':'合照',
   'trnRide-8':'票夹','trnBox-6':'小豁口',
   'flyLater-8':'背心','blbBrick-7':'帽子','tgmChalk-8':'墙报',
   'inkbNames-8':'桌面','inkbSail-8':'水瓶','typBook-7':'文件名',
   'sgnDoor-3':'折耳朵','sgnAlbum-2':'纸飞机',
   'finPocket-4':'回铃','pgrFind-8':'茶缸盖',
   'flyRepeat-8':'莲子芯','jogLamp-6':'砖缝里',
   'hctSample-5':'梧桐哨','btlPaper-7':'水纹纸',
   'btlQuiet-5':'梨核儿','dyrWide-8':'燕尾夹',
   'imeTin-4':'八号橘子','penMeet-6':'风向袋',
   'blbAir-8':'图书角','typCopy-1':'重楼',
   'lkrHook-7':'风来迟','dyrDesk-4':'窗帘扣','sodStraw-3':'薄荷籽',
   'trnDesk-7':'窗帘扣','winBell-2':'短铅笔',
   'labMap-1':'纸飞机','inkbClear-7':'透明书皮',
   'clkColumn-6':'修琴佬','votDust-6':'电波糖',
   'tgmClub-9':'鱼骨梳','finStamp-5':'纸飞机',
   'ponyRoom-1':'树梢','kpsSill-1':'小窗',
   'arcRule-3':'开机','pktPlay-8':'小票',
   'spnRead-3':'量绳','pcdPair-7':'大扣子',
   'pcdPair-3':'邮票','ktfPress-7':'灯','labPress-2':'糖箱',trnAsk:'折页','ndlGroup-4':'带话','reuorange-2':'橘子',
   'pxdRub-8':'馅口','pxdCard-6':'宽窄','crnBoard-7':'芝麻','brfMist-3':'饭甑','brfDoor-5':'二楼','brfCall-4':'跑腿',
   'imeClass-7':'鱼尾','lexFlip-7':'屋子','blbRadio-3':'帆船','votFoot-6':'空位','hutpit-4':'花摊','mthHat-1':'纸帽','vcrCopy-1':'旧带',
   ocmAsk:'试片','tgmFilm-4':'白墙','bthTen-4':'鱼签','btlButton-5':'后盖','pgrDial-6':'篮子',
   'clkBench-1':'琴铺','hctEar-3':'发夹','vcrWatch-5':'旧片','rskRink-6':'虫灯','lioBraid-6':'鞋摊','crnScarf-1':'柜台','clnList-5':'旧样',
   sodAsk:'新标','brfCall-1':'凳脚','shtFilm-4':'空瓶','votSmall-7':'空格','finPin-6':'汽水',
   'rskBulb-2':'纸鱼','brfCurtain-5':'小伞','wthSky-6':'瓜船','lkrTurn-2':'星票',shtAsk:'楼顶',
   'slvNews-4':'旧报','trnLoop-8':'白碟','dyrWide-5':'片头','arcKey-2':'台灯','btlLamp-7':'月亮',lioAsk:'狮头','ndlGroup-3':'洞口','rskRail-8':'狮尾',
   'pgrMarks-5':'雨点','vcrKnob-4':'纸片','dplBox-4':'脚印','trnDesk-8':'糖罐',wthAsk:'北窗',
   hctAsk:'长辫','trnFare-3':'站口','crnFair-7':'中分','choPaper-1':'台阶','busRoll-4':'蝌蚪',
   'mthMap-4':'西门','capSeat-5':'检票','oacNoon-4':'旧扇','lkrPress-3':'柜口','lkrPair-2':'匠人','lkrBench-4':'后排',
   btlAsk:'瓶子','dplCover-1':'信封','crnMenu-7':'纸勺',
   'jukPair-7':'响扣','rskFloor-4':'糖纸','jukShoe-7':'合照','vcrAir-8':'毛衣','votPress-7':'衣架','dplRoll-3':'砚台','dplTurn-4':'看样','dplInk-5':'印盒',
   crnAsk:'猫店','mrbWood-1':'卷发','cbxCard-1':'砧板','hutears-4':'猫耳','finPeek-1':'画笔',
  'jukJam-5':'点唱机','rodPond-5':'钓摊','nctWall-1':'宵夜','ktfCast-10':'报风台',vcrPear:'冰箱','ndlFan-4':'旋钮','choStrip-7':'鞋带',
  'tosAsk-6':'青蛙','tosRush-1':'小鸭','tosPhoto-2':'凳脚','cbxRing-7':'后排','ltnWheel-8':'柜台',
  'capSign-1':'三号机','bthIce-2':'汽水摊','tgmMirror-4':'理发店','tgmYard-3':'分缝照',pktTin:'饭盒','arcRule-6':'借盘簿','arcKey-4':'笔筒',
  'mlkWake-3':'晒被场','mrbPlay-1':'书皮','slvPickup-4':'铜星','slvBird-6':'车尾',
  'ndlColumn-5':'面摊','sewshop-2':'伞铺','finTurn-6':'小窗',labPress:'印章',relayPic:'小蟹',
  'movTie-4':'小褂','movSteps-6':'皮箱','mlkWake-2':'车铃','mlkStub-5':'退箱联',mlkErr:'挑错栏',
  'choPress-2':'报社','choSeat-7':'领结',bthStrip:'相条',
  pcdQueue:'剪报窗','abcLesson-8':'九号窗','raceC6-3':'三块五','hutmap-3':'卷边地图'
 };
 // 只在各处可以分别交件时指一件没做完的事。线索随回信消失，不提前透露谜底。
 const nextLetter={
  wnd:[['imeDesk-7','有三根萝卜等着拍照'],['dyrDot-5','谁用尾巴替豆花铺记账？'],['spnRead-5','杯子里也能开渡口']],
  lab:[['relayPic','给桌面的小蟹画一笔'],['labPress','去图书角，挑一枚印章']],
  umb:[['ndlColumn-5','挂一把伞到报架'],['sewshop-2','伞铺还缺一把'],['finTurn-6','给机房留把伞']],
  tgm:[['capSign-1','挑幅拼图挂作签名'],['bthIce-2','试试拼出瓦猫'],['tgmMirror-4','还有条梳子鱼'],['tgmYard-3','瓦猫能有另一种分缝吗？']],
  juk:[['jukJam-5','信封那张片子有背面吗？'],['rodPond-5','给芦桥钓摊排张歌单'],['nctWall-1','夜宵摊还在等歌单'],['ktfCast-10','给报风台排张歌单']],
  rsk:[['jukPair-7','滑过初学场'],['rskFloor-4','试试双人场'],['jukShoe-7','轮到毕业场了']],
  dpl:[['vcrAir-8','给外婆和梨核儿的纸还没盖章'],['votPress-7','给海螺耳母女的纸还没盖章']],
  trn:[['trnAsk','看看两张桥照，座位变了吗？'],['pcdPair-3','有人要低处的绿桥'],['ktfPress-7','拍一拍磨盘台的灯'],['labPress-2','纸厂月台有个换糖口']],
  wth:[['pgrMarks-5','听听江边北窗的天气'],['vcrKnob-4','再看西巷小学那一栏'],['dplBox-4','听听山上纸厂的天气']],
  lkr:[['mthMap-4','还有张黄纸没配上扇子'],['capSeat-5','蓝纸和哪把扇子对得上？']],
  sht:[['rskBulb-2','连一条猫的鱼'],['brfCurtain-5','接着连弯柄伞'],['wthSky-6','西瓜船的票还空着'],['lkrTurn-2','空片上也能画三颗星']],
  fly:[['clkBench-1','茶亭的车铃还没排好'],['hctEar-3','窄桥也有一串车铃'],['vcrWatch-5','试试水边那段车铃']],
  inkb:[['imeClass-7','画完小鱼记得翻面'],['lexFlip-7','小屋那一页还没翻面'],['blbRadio-3','画好帆船，翻到背面']],
  wve:[['typSlip-5','用两块踏板织完细格'],['pxdLost-7','把斜纹接到书腰上'],['wvePage','织出箭头，翻过书签']],
  lgn:[['sbtLine-3','找四个人都在的合影'],['lgnAsk-1',d=>d?.level===3?'选三张照片，挂回窗边':'找今天的留言，翻翻相纸背面']],
  smm:[['btlQuiet-6','在镜子里读剩下的话'],['smmAsk-1',d=>d?.sheet===3?'留张片，约一碗冰':'顺着水印，找回两个座位']],
  mdr:[['dkpMove-3','再试另一份灯片'],['mdrAsk-1',d=>d?.shift===0?'给小车选个终点':'把两张描片叠起来']],
  mtg:[['inkbClear-6','认认门牌的倒影'],['mtgAsk-1','摆张桌签，给迟到的人留位']],
  eht:[['wbkBox-5','找一找旧门牌'],['wbkLamp-5','看看柜台的胶圈'],['srfShoal-6','还有一张折纸'],['ehtAsk-1',d=>d?.online?'点亮五扇窗':'接上亮线，点亮五扇窗']],
  rly:[['raceClock-5','跑完第一棒，递出手里的靴子'],['ndlPrint-6','冲过第二个交靴区'],['raceMeet-2','陪最后一棒冲线']],
  bkp:[['pawChair-6','垫高小孩的理发椅'],['pawProof-2','把蓝纸人转到灯正中'],['pawChair-7','侧过书看看柜台后面'],['skfType-4','替他挑伞，给奶奶接船']],
  pul:[['winTap-2','用黄篮收回空碗'],['brfDoor-7','让两只篮子带回一桌'],['cmbBang-1','再摇一场，收齐四只碗']],
  egr:[['pcdPaint-5','等白鹭抬起一只脚'],['pcdPair-4','拍下它低头的一刻'],['dyrLens-4','还想看看它的翅膀']],
  kal:[['umbDrop-6','帮送报人接回半朵镜花']],
  jug:[['hutsoup-2','给第一桌的母子平分一锅汤']],
  ses:[['busPass-2','纸袋里有一张车票'],['lexVoices-1','试试第三只纸袋']],
  jog:[['tgmChalk-8','跑完蓝墙三圈，交背心']]
 };
 Q.replyProgress=r=>{
  if(!r.more||!r.replies.length)return '';
  const left=r.remaining.filter(k=>k!=='pcdQueue').map(k=>replyHints[k]).filter(Boolean);
  const rest=r.key==='pcd'?(r.remaining.includes('pcdQueue')?' · 还没拼好白鹭':'')+(left.length?' · 还差'+left.join('、')+'的回音':''):'';
  const task=nextLetter[r.key]?.find(([id])=>r.remaining.includes(id))?.[1];
  const next=typeof task==='function'?task(S.tasks[r.key]):task;
  return '回信 '+r.replies.length+' / '+r.total+rest+(next?' · '+next:'')
 };
 Q.echoWords=id=>{
  const info=Q.echoInfo(id);
  return info?[info.name,info.title,replyHints[id]].filter(Boolean):[]
 };
 Q.replyTag=(id,name)=>{
  const hint=replyHints[id];
  return hint&&!name.includes(hint)?' · '+hint:'回信'
 };
 function card(r,words,photos){
  const query=words.length>0;
  const credits=query?[...new Set([r.start,r.play].map(id=>R[id].at.slice(0,4)+' · '+R[id].author))].map(esc).join('　/　'):'';
  const saved=b('atlasPin',r.mark?'★':'☆',r.key,'at-book',pressed(r.mark)+' aria-label="'+(r.mark?'取消收藏':'收藏')+r.title+'的原帖" title="'+(r.mark?'取消收藏原帖':'收藏原帖')+'"');
  // 同一位街坊可能回了两次。只突出和查询最贴近的信，仍可点开同一故事的其它回信。
  const letters=r.replies.map(id=>{
   const {name,title}=Q.echoInfo(id),tag=Q.replyTag(id,name);
   const terms=query?Q.echoWords(id).map(Q.matchText):[];
   const hits=words.filter(w=>terms.some(t=>t.includes(w))).length;
   return {id,name,title,tag,hits}
  });
  const best=Math.max(0,...letters.map(item=>item.hits));
  const replies=letters.map(({id,name,title,tag,hits})=>{
   const match=hits&&hits===best?' at-hit':'';
   return `<button type="button" class="at-letter${match}" data-go="${esc(id)}" title="${esc(title)}" aria-label="${esc(name+tag+'，'+title)}"><span>✉ ${esc(name)}</span><wbr><span>${esc(tag)}</span></button>`
  }).join('');
  const again=r.last&&r.more?b('atlasResume',r.last.field?'接着玩':'续上页',r.key,'at-again','title="上次停在 '+esc(pageTitle(r.last.id))+'"'):'';
  return `<article class="at-stop" data-stop="${r.key}">
   ${photos?`<button type="button" tabindex="-1" class="at-icon" data-go="${esc(r.play)}" title="${esc(r.verb)}" aria-label="${esc(r.verb+'　'+r.title)}"></button>`:`<div class="at-icon">${icon(iconsBySite[P[r.play].site])}</div>`}
   <div class="at-head"><div class="at-name"><small>${areas[r.area]}</small>${a(r.start,r.title,'at-title')}${S.guest?'':saved}</div><div>${r.note}</div>${r.more&&r.replies.length?'<small>'+esc(Q.replyProgress(r))+'</small>':''}${credits?`<small class="at-writer">${credits}</small>`:''}</div>
   <div class="at-actions">${again}${a(r.play,r.verb,'at-play')}${replies}</div>
  </article>`;
 }
 // 从原帖退回来时，Tab 接着上次点到的故事走。这里只记本次浏览，不存网页内容。
 const bookmarks=new WeakMap();
 function rememberStory(e){
  const btn=e.target.closest('.at-trip,.at-stop button'),key=btn?.closest('.at-stop')?.dataset.stop;
  if(btn?.dataset.trip)bookmarks.set(here(),'.at-trip[data-trip="'+btn.dataset.trip+'"]');
  else if(key&&(btn.dataset.go||btn.dataset.act==='atlasResume')){
   // 原帖、玩法和来信可能共用地址。点缩略图时交给对应的玩法按钮接续键盘操作。
   const target=btn.matches('.at-letter')?'.at-letter[data-go="'+btn.dataset.go+'"]':
    btn.matches('.at-title')?'.at-title':btn.dataset.go?'.at-play':'[data-act=atlasResume]';
   bookmarks.set(here(),'.at-leaf:not([hidden]) [data-stop="'+key+'"] '+target)
  }
 }
 const perPage=12;
 const pages=(n,page)=>{
  if(n<=1)return '';
  const options=Array.from({length:n},(_,i)=>`<option value="${i}"${i===page?' selected':''}>${i+1}/${n}</option>`).join('');
  return b('atlasPage','上页',page-1,'at-whole','aria-label="上一页"'+(page?'':' disabled'))+
   `<select aria-label="街坊图页码">${options}</select>`+
   b('atlasPage','下页',page+1,'at-whole','aria-label="下一页"'+(page+1<n?'':' disabled'))
 };
 function changePage(num,select=false){
  const visits=paper.querySelectorAll('.at-list .at-leaf');
  if(!Number.isInteger(num)||!visits[num])return;
  const next=num>(here().atlasPage??0);
  here().atlasPage=num;
  for(const [i,leaf] of visits.entries())leaf.hidden=i!==num;
  const nav=paper.querySelectorAll('.at-pages');
  for(const el of nav)el.innerHTML=pages(visits.length,num);
  const current=nav[0]?.querySelector(select?'select':next?'button:last-child:enabled':'button:first-child:enabled');
  (current||visits[num].querySelector('.at-title'))?.focus({preventScroll:true});
  nav[0]?.scrollIntoView({block:'start',inline:'nearest'});
  persist()
 }
 function foldMap(btn){
  const box=paper.querySelector('.at-sketch'),drawing=box?.querySelector('.at-view');
  if(!drawing||!btn)return;
  const hidden=here().atlasFolded=!drawing.hidden;
  drawing.hidden=hidden;
  box.classList.toggle('is-folded',hidden);
  btn.setAttribute('aria-expanded',String(!hidden));
  btn.textContent=hidden?'展开地图':'收起地图';
  persist()
 }
 Q.atlas=v=>{
  const {area,mode,kind,local,rows,query,words}=view(v);
  const photoShop=mode==='all'&&kind==='all'&&window.QCWorld?.photoShop?.(query,'at-play',area)||'';
  const tip=area?'再按一次蓝牌，就能看全城。':'点一块蓝牌选地方，点店名看原帖。';
  const blank=!local.length?'这片地方没有这一类故事。':mode==='echo'?'还没有回信，替街坊搭把手，再回来看。':mode==='more'?'没留下玩到一半的网页。':mode==='star'?'点店名边的小星星，或在网页上按 ☆ 收藏。':'这片地方已经逛过一遍了。';
  const widen=b('atlasWiden','清除筛选','','at-whole');
  const none=query?`<div class="at-blank"><p>这里没有找到「${esc(query)}」。</p>
   ${b('atlasFull','去全城搜「'+query+'」↗','','at-play')} ${area||mode!=='all'||kind!=='all'?widen:''} ${b('atlasClear','清除关键词','','at-whole')}</div>`:
   `<div class="at-blank"><p>${blank}</p>${!local.length?widen:b('atlasMode','看看别家','all','at-play')}</div>`;
  const genres=Object.entries(kinds).map(([id,name])=>b('atlasKind',name,id,'at-kind',pressed(id===kind))).join('');
  const filters=S.guest?'':Object.entries(modes).map(([id,name])=>b('atlasMode',name+(id==='all'?'':' · '+local.filter(r=>r[id]).length),id,'at-tab',pressed(id===mode))).join('');
  const photoMap=!S.guest&&!!window.QCWorld;
  const strip=photoMap&&!area&&kind==='all'&&mode==='all'&&!query?QCWorld.offerTrips(rows,v):'';
  const folded=v.atlasFolded===true;
  const toggle=b('atlasMap',folded?'展开地图':'收起地图','','at-whole',`aria-controls="at-drawing" aria-expanded="${!folded}"`);
  const walk=photoMap&&!QCWorld.classic()?QCWorld.button('places',(area?'去'+areas[area]:'去街上')+' ↗','at-play'):'';
  const byline=photoMap?b('atlasLocate','图里找 ↓','','jump at-locate')+walk+(strip?QCWorld.tripMenu(rows,v):''):
    a('hutmap','卷边地图')+' 画于 8 月 17 日';
  const total=Math.ceil(rows.length/perPage);
  const page=Number.isSafeInteger(v.atlasPage)?Math.max(0,Math.min(v.atlasPage,total-1)):0;
  const pager=total>1?`<nav class="at-pages" aria-label="街坊故事分页">${pages(total,page)}</nav>`:'';
  const list=Array.from({length:total},(_,i)=>`<div class="at-leaf"${page===i?'':' hidden'}>
    ${rows.slice(i*perPage,(i+1)*perPage).map(r=>card(r,words,photoMap)).join('')}</div>`).join('');
  return `<section class="at-page${photoMap?' at-window':''}${Q.compactReading?.()?'':' at-full'}">
   <header><div class="at-line">${a('start','栖川导航')} <h1>栖川街坊图</h1>${toggle}</div>
   <div class="at-by">${v.id==='atlas'&&window.QCWorld?.showIceShop?.()?a('smmAsk','江堤冰室 · 两碗冰，当年是谁坐这桌？ ↗'):byline}</div></header>
   ${strip}
   <div class="at-sketch${folded?' is-folded':''}"><div class="at-view" id="at-drawing"${folded?' hidden':''}>${town()}<div class="at-numbers" aria-hidden="true">${banks.map(i=>`<i class="ap${i} ${area===i?'on':''}">${i}</i>`).join('')}</div></div>
    <nav aria-label="手绘街坊图的八处地点">${banks.map(i=>idPlate(i,area===i)).join('')}</nav>
   </div>
   <div class="at-strip">${b('atlasArea','全城',0,'at-whole',pressed(!area))}<span>${tip}</span>${b('atlasDraw',S.guest?'随便逛':'帮我挑一家','','at-lucky')}</div>
   <form class="at-ask" id="at-ask" role="search" aria-label="在街坊图里找">
    <label for="at-term">图里找</label>
    <input id="at-term" aria-label="图里找店名、物件、街坊、年份或玩法" name="district" maxlength="44" autocomplete="off" value="${esc(query)}" placeholder="店名、物件、街坊、年份或玩法">
    <button type="submit" class="at-whole">查找</button>${query?b('atlasClear','清除','','at-tab'):''}
   </form>
   <nav class="at-kinds" aria-label="按玩法找故事">${genres}</nav>
   <nav class="at-tabs" aria-label="筛选街坊的网页">${filters}<span id="at-count" tabindex="-1" role="status">${areas[area]}${kind==='all'?'':' · '+kinds[kind]} · <span>${rows.length+(photoShop?1:0)} 处</span></span>${photoMap?b('top','回图 ↑','','jump at-return'):''}</nav>
   ${mode==='echo'?Q.denMail?.(2)||'':''}${pager}<div class="at-list">${page===0?photoShop:''}${list||(photoShop?'':none)}</div>${pager}
   <footer><span>北一号，南二号，三号留给机房。要问路，还是来${a('hutmap','我家')}。</span>${b('top','回到图上 ↑')}</footer>
  </section>`
 };
 function stepBack(){
  const t=tab();
  for(let i=t.at-1;i>=0&&!['start','camera'].includes(t.stack[i].id);i--){
   if(t.stack[i].id==='atlas')return i-t.at
  }
  return 0
 }
 function freshFocus(){
  here().atlasPage=0;
  refresh();
  const target=$('at-count');
  if(target){
   target.focus({preventScroll:true});
   const p=paper.getBoundingClientRect(),r=target.getBoundingClientRect();
   const first=paper.querySelector('.at-list .at-play')?.getBoundingClientRect();
   const room=first?Math.min(first.bottom-r.top+6,p.height-6):Math.min(120,p.height*.34);
   if(r.top+room>p.bottom||r.top<p.top)paper.scrollTop+=r.top-p.top-Math.min(34,p.height-room);
  }
 }
 function drawLot(rows){
  const fresh=rows.filter(r=>r.new);
  const candidates=fresh.length?fresh:rows;
  const last=here().atlasLast;
  const pool=candidates.length<2?candidates:candidates.filter(r=>r.key!==last);
  const r=pool[Math.floor(Math.random()*pool.length)];
  if(!r)return;
  here().atlasLast=r.key;go(r.start)
 }
 // 页面由站内文章和各家不同的操作台组成。只在玩法页找第一处实际操作，
 // 避开署名、摘录和文末推荐。选样或采证要先开另一页，这些入口就是第一步。
 function firstControl(row){
  if(!row||row.play!==here().id||S.guest)return;
  const root=$('r-'+row.play);
  return root&&[...root.querySelectorAll('button,input,textarea,select,[tabindex="0"],[role=button]')].find(el=>
   !el.disabled&&el.getClientRects().length&&!el.closest('.by,details:not([open]),.added-links')&&
   (!el.dataset.go||el.closest('.sewPaper,.wani,.win-studio')))
 }
 // 新开游戏时才让出首屏。指定了楼层、回信、历史位置或回看原帖时，仍按原位显示。
 Q.revealPlay=v=>{
  if(v.bench&&!S.guest&&!v.top&&paper.clientHeight){
   const web=paper.querySelector('#web.qb-on');
   if(web&&web.dataset.bench===v.bench)return Q.revealBench?.()
  }
  if(S.guest||v.anchor||v.toReply||v.top||v.lastReply||v.full||v.fromScene||v.bench||
     !paper.clientHeight||!paper.querySelector('#web.qr-play')||paper.querySelector('.qr-source[open]'))return;
  const row=point.get(v.id),control=firstControl(row);
  if(!control)return;
  const view=paper.getBoundingClientRect(),box=control.getBoundingClientRect();
  if(box.bottom<=view.bottom-4)return;
  // 尽可能同时保留题图和同一行的按钮。在极大字号下预留一行操作反馈。
  const space=Math.min(view.height*.25,Math.max(48,parseFloat(getComputedStyle(control).fontSize)*3));
  let panel=control;
  while(panel.parentElement&&!panel.parentElement.classList.contains('qr-desk'))panel=panel.parentElement;
  const start=panel.getBoundingClientRect().top;
  const shift=Math.min(box.top-view.top-6,Math.ceil(box.bottom-view.bottom+space));
  if(box.bottom-start<=view.height-16){
   // 题图和首个动作放得下时整块保留，不能从一半的题干开始。
   paper.scrollTop+=Math.max(0,Math.min(shift,start-view.top-8))
  }else paper.scrollTop+=shift
   // 首个动作已在眼前时，别让顶部剩下半行“跳到这里”。上滚仍能看全定位条。
   const jump=paper.querySelector('#web>.at-skip')?.getBoundingClientRect();
   if(jump&&jump.top<view.top-1&&jump.bottom>view.top+1&&jump.bottom<=control.getBoundingClientRect().top)
    paper.scrollTop+=Math.ceil(jump.bottom-view.top)
   // 超大字或矮横屏时，首张图和揭纸题目一起留在视野里。续玩与指定楼层仍按原位置。
   if(control.dataset.act==='pawPeek'&&!S.tasks.paw&&!v.hits?.length){
    const title=control.closest('.pawCut')?.querySelector('.pawTitle');
    if(title)paper.scrollTop+=title.getBoundingClientRect().top-view.top-3
   }
 };
 function locateControl(row){
  const control=firstControl(row);
  if(!control)return;
  control.focus({preventScroll:true});
  const box=control.getBoundingClientRect(),view=paper.getBoundingClientRect();
  paper.scrollTop+=box.top-view.top-Math.max(0,(paper.clientHeight-box.height)*.6)
 }
 function showJump(){
  const row=point.get(here().id);
  if(!row||row.play!==here().id||S.guest||!paper.clientHeight)return;
  const web=$('web'),control=firstControl(row);
  if(!web||!control||web.classList.contains('qb-on'))return;
  const old=web.querySelector(':scope>.at-skip');
  // 先扣掉定位条本身。字号、分栏、回看时的滚动位置都不应使它反复出现。
  const bottom=control.getBoundingClientRect().bottom-web.getBoundingClientRect().top-(old?.offsetHeight||0);
  if(bottom<=paper.clientHeight){old?.remove();return}
  const mast=web.querySelector('.site-mast');
  if(!mast)return;
  const restore=!old&&here().top>0?paper.scrollTop:0;
  if(!old)mast.insertAdjacentHTML('afterend',b('atlasPlayHere','↓ 跳到「'+row.verb+'」',row.key,'at-skip','title="定位到第一个操作，不会替你操作"'));
  const link=old||mast.nextElementSibling;
  if(mast.offsetHeight+link.offsetHeight>paper.clientHeight){if(link!==web.firstElementChild)web.prepend(link)}
  else if(link.previousElementSibling!==mast)mast.after(link);
  // 续页的滚动位置已经包括这根定位条。重新插入后，浏览器会因滚动锚定再往下补一行。
  if(restore)paper.scrollTop=restore
 }
 let observer;
 Q.modules.push({
  arrive:register,submit,
  after(v){
   if(!observer&&typeof ResizeObserver!=='undefined'){
    observer=new ResizeObserver(showJump);
    observer.observe(paper)
   }
   showJump();
   const mark=bookmarks.get(v);
   if(mark&&!S.hidden&&!dlg.open){
    bookmarks.delete(v);
    paper.querySelector(mark)?.focus({preventScroll:true})
   }
  },
  hydrate(el){
   for(const c of el.querySelectorAll('[data-atlas]'))paint(c);
   el.querySelector('.at-page')?.addEventListener('click',rememberStory,true);
   for(const nav of el.querySelectorAll('.at-pages'))nav.onchange=e=>changePage(+e.target.value,true);
   window.QCWorld?.showTrips?.(el)
  },
  leave(){window.QCWorld?.leaveTrips?.()},
  tail(p){
   const r=letterAt(here())||point.get(place(here()));
   return r&&allowed(r)?`<div class="at-tail">${b('atlasReturn',stepBack()?'↩ 返回街坊图':'街坊图 · '+areas[r.area]+'的邻居',r.key,'jump')}</div>`:''
  },
  action(key,val,btn){
   if(!key.startsWith('atlas'))return false;
   const v=here(),row=byKey.get(val);
   if(key==='atlasPlayHere')locateControl(row);
   else if(key==='atlasReturn'){
    const back=stepBack();
    if(back)travel(back);else go('atlas',{atlasArea:row?.area||0});
   }else if(key==='atlasContinue'&&!S.guest)go('atlas',{atlasMode:'more'});
   else if(key==='atlasResume'&&row&&!S.guest&&allowed(row)){
    Q.beginStory(row.key,true);
    const last=recent(row),top=Number.isFinite(last?.top)?Math.max(0,last.top):0;
    const source=window.QCWorld?.sourcePlace?.(last?.from);
    const origin=source?{fromScene:source,fromPlace:last.fromPlace}:null;
    if(row.key==='lab'&&Q.labRoute?.resume?.(last,origin,btn))return true;
    if(last&&last.id===place(v)&&!S.hidden){shut();paper.focus({preventScroll:true})}
    else if(last?.id===row.play&&(last.field||Number.isFinite(last.benchTop))&&window.QCWorld&&!QCWorld.classic()&&
            (QCWorld.houses?.[row.key]||QCWorld.workshops?.has(row.key))){
     const back=origin||{fromScene:QCWorld.houses?.[row.key]||''};
     if(last.field)go(row.play,{bench:row.key,...back,top,pageTop:Number.isFinite(last.pageTop)?Math.max(0,last.pageTop):0});
     else go(row.play,{...back,top,benchTop:Math.max(0,last.benchTop),open:last.intro?['reading/intro']:[]})
    }
    else if(last)go(last.id,{...origin,top});
    else go(row.play)
   }else if(v.id==='atlas'){
    if(key==='atlasMap')foldMap(btn);
    else if(key==='atlasPage')changePage(+val);
    else if(key==='atlasDeal')window.QCWorld?.dealTrips?.();
    else if(key==='atlasLocate')focusChoice($('at-term'));
    else if(key==='atlasClear'){
     delete v.atlasFind;v.atlasPage=0;refresh();focusChoice($('at-term'))
    }else if(key==='atlasFull'){
     searchFor(pickText(v))
    }else if(key==='atlasWiden'){
     v.atlasMode='all';v.atlasArea=0;v.atlasKind='all';freshFocus()
    }else if(key==='atlasKind'&&owns(kinds,val)){
     v.atlasKind=val;freshFocus()
    }else if(key==='atlasArea'){
     v.atlasArea=areas[+val]&&v.atlasArea!==+val?+val:0;
     if(!view(v).rows.length)v.atlasMode='all';
     freshFocus()
    }else if(key==='atlasMode'&&!S.guest&&owns(modes,val)){
     v.atlasMode=val;freshFocus()
    }else if(key==='atlasDraw'){
     const {local,rows,query}=view(v);
     if(!local.length){notify(query?'先清除关键词或换个地方吧。':'换个地方或看看别的玩法吧。');focusChoice(query?$('at-term'):paper.querySelector('.at-kind[aria-pressed=true]'))}
     else drawLot(rows.length?rows:local)
    }else if(key==='atlasPin'&&row&&!S.guest&&allowed(row)){
     const held=S.stars.includes(row.start);
     S.stars=held?S.stars.filter(k=>k!==row.start):[...S.stars,row.start];
     refresh();
     notify(held?'已取消原帖收藏。':'原帖已放进收藏夹。');
     const pin=paper.querySelector('[data-stop="'+row.key+'"] .at-book');
     if(pin)pin.focus({preventScroll:true});else $('at-count')?.focus()
    }
   }
   return true
  }
 });
 // 一张 360 像素宽的折页，画完恢复随机种子，免得桌面上的灯跟着变。
 let painted;
 function paint(canvas){
  if(!painted){
   const saved=seed;seed=81372;
   try{painted=draw()}finally{seed=saved}
  }
  canvas.getContext('2d').drawImage(painted,0,0)
 }
 function draw(){
  const {c,box,line,pt,grad,dot,star,poly,glow,bush,wire,cloud}=art(null,360,113);
  const dark='#292659',night='#4e4282',berry='#90568e',rose='#d97392',cream='#ffe9be',sun='#ffbe62',white='#fff7dd',aqua='#88e2da';
  grad(0,46,'#484c9e','#976bcc','#ec92b1','#ffaa81','#ffdc9b');
  for(let i=0;i<80;i++)pt(int(0,359),int(0,21),pick([cream,'#f9b2c8',white]));
  cloud(90,13,28,'#cf82ba','#ffc1b3','#a571bc');
  cloud(247,17,37,'#e790b9','#ffc5b3','#b674b2');
  glow(287,17,18,'#ffeaaf66');dot(287,17,8,8,cream);
  for(let i=0;i<2;i++){
   for(let x=0;x<360;){
    const w=int(5,14),h=int(5,16)+i*4,y=30+7*i-h;
    box(x,y,w,h+8,i?'#655695':'#9973aa');
    if(int(0,4)===2)box(x+3,y-3,w-4,4,i?'#655695':'#9973aa');
    for(let k=x+1;k<x+w-1;k+=3)for(let u=y+2;u<35;u+=4)if(rand()>.65)box(k,u,1,2,pick([sun,cream,'#cb74aa']));
    x+=w+int(0,2)
   }
  }
  function building(x,y,w,h,color,roof,lit=true){
   box(x-1,y-1,w+2,h+2,dark);box(x,y,w,h,color);
   box(x+w-4,y,4,h,night);box(x,y,w-4,1,cream);box(x,y+1,w-4,1,berry);
   for(let v=y+3;v<y+h-2;v+=5)for(let k=x+2;k<x+w-5;k+=4){
    box(k,v,3,3,night);
    if(lit&&int(1,4)>1)box(k,v+1,int(1,2),2,pick([sun,cream,'#ffc18b',aqua]))
   }
   if(roof){
    poly(dark,[x-3,y,x+3,y-6,x+w-3,y-6,x+w+2,y+1,x-2,y+1]);
    poly(roof,[x-2,y,x+4,y-5,x+w-4,y-5,x+w,y,x-2,y]);
    line(x+4,y-5,x+w-4,y-5,cream);
   }
  }
  function tree(x,y,scale=5){
   box(x-1,y-6,2,7,dark);
   dot(x,y-7,scale,scale,night);bush(x-1,y-8,scale,['#9cbc9a','#478b8d','#426686','#39366a'])
  }
  function lamp(x,y,h=11){
   box(x,y-h,1,h,dark);box(x-1,y-h-1,3,3,cream);box(x-2,y-h-2,5,1,dark);
   glow(x,y-h,6,'#ffd4548c')
  }
  box(0,38,360,7,night);
  for(let x=0;x<360;x+=12)tree(x,41,4);
  // 和街上看同一个方向。北岸从西往东经过夜校、家属楼、渡口、电台。
  building(18,29,46,12,'#d98086',night);building(37,22,12,20,'#e4a482',berry);
  dot(42,27,4,4,night);dot(42,27,3,3,white);line(42,25,42,27,dark);pt(43,27,dark);
  box(40,36,5,6,dark);tree(15,41);tree(67,41,6);lamp(78,42);
  building(106,18,33,23,'#ad8397','#7066a1');building(137,22,22,19,'#dc928d',berry);
  for(let i=0;i<4;i++)box(104,21+i*5,32,1,night);
  tree(103,42);tree(161,42);tree(170,42,6);
  // 牵线的两只晒衣杆和顶层的水塔。
  line(140,22,154,22,dark);box(143,23,4,4,aqua);box(149,23,3,3,sun);
  box(146,13,8,7,night);box(145,12,10,2,'#b77995');box(147,14,1,5,cream);
  building(204,31,31,10,'#dd967d',rose);box(203,36,33,2,night);
  for(let i=0;i<6;i++)box(204+i*6,37,2,6,cream);
  box(210,29,14,5,night);for(let i=212;i<=222;i+=4)box(i,30,2,3,white);
  line(243,23,243,42,dark);poly('#ff755d',[244,23,251,25,244,27]);tree(193,42);
  building(291,32,29,10,'#8a76b3','#56508a');
  for(const x of [319,333])line(326,12,x,40,dark,2);
  for(let k=0;k<4;k++){
   line(324-k,19+k*5,329+k,24+k*5,rose);line(328+k,19+k*5,323-k,24+k*5,dark)
  }
  box(322,20,10,2,cream);box(326,7,1,6,dark);star(326,7,white,2);glow(326,7,5,'#ff6576ac');
  tree(341,41);lamp(278,42);
  // 江面与慢船
  box(0,42,360,1,cream);grad(44,30,'#7161aa','#aa83c4','#8679bd','#4664a5','#5461a1');
  for(let i=0;i<520;i++){
   const x=int(0,359),y=int(44,70);
   box(x,y,int(1,6),1,Math.abs(x-288)<int(2,20)?pick([white,'#ffb686',sun]):pick(['#ffc8b766','#f8a5bb99','#5b5da977','#ede3ff55']))
  }
  for(let x of [5,77,110,133,205,261,336])for(let i=0;i<8;i++)box(x+int(-3,4),44+int(0,11),int(1,4),1,pick([sun,'#ffcc9f',cream]));
  box(209,45,40,2,dark);for(let i=0;i<4;i++)box(212+i*9,45,2,5,dark);
  function ship(x,y){
   box(x-9,y+1,36,1,'#b5c7fa');box(x-14,y+2,17,1,aqua);
   poly(dark,[x-2,y-3,x+26,y-3,x+22,y+1,x+1,y+1]);box(x,y-4,25,2,'#f57261');
   box(x+2,y-9,19,5,white);box(x+1,y-10,21,1,night);box(x+3,y-7,17,2,night);
   for(let i=0;i<4;i++)box(x+4+4*i,y-7,2,2,sun);
   box(x+11,y-13,6,3,cream);box(x+10,y-14,8,1,dark);pt(x+16,y-12,night);
   box(x+7,y-13,1,3,dark);dot(x+6,y-14,1,1,rose)
  }
  ship(86,59);ship(264,65);
  for(let i=0;i<11;i++)pt(210+i*2,55+Math.floor(Math.sin(i/2)*2),white);
  for(const x of [166,177,188,199]){
   box(x,47,3,23,dark);box(x+1,47,1,17,rose);
  }
  for(let x=145;x<216;x++){
   const y=Math.round(65-Math.sin((x-145)*Math.PI/71)*16);
   box(x,y,1,4,dark);box(x,y,1,1,'#ffaf80');pt(x,y-4,cream);if(x%5===0)box(x,y-4,1,4,night)
  }
  // 近岸依次是西堤的伞和旱冰场、南门摊群、露天影院、晚报亭。
  box(0,69,360,44,night);box(0,70,360,3,'#ffbe93');box(0,73,360,22,'#8f6795');
  for(let x=0;x<360;x+=8)box(x,74,4,2,'#f6c09588');
  dot(53,82,31,9,dark);dot(53,81,29,8,'#e5a2aa');dot(53,82,26,6,cream);dot(53,82,23,5,berry);
  for(let x of [44,58,70]){
   const y=int(76,85);dot(x,y-4,1,1,dark);box(x-1,y-3,3,3,pick([aqua,sun,cream]));box(x,y,2,2,dark)
  }
  for(let x of [12,30]){
   const y=x===12?80:73;
   box(x,y,1,11,dark);dot(x,y,10,5,dark);
   dot(x,y-1,10,5,x===12?'#ff8778':'#80b8cf');box(x-11,y,23,1,night);box(x,y-5,1,14,dark);
   line(x,y-5,x-6,y-1,cream);dot(x+5,y+4,2,2,night);box(x+3,y+7,5,4,night)
  }
  wire(0,60,88,62,7,dark);
  for(let i=0;i<9;i++){let t=(i+.5)/9,x=Math.round(t*88),y=63+Math.round(2*t+27*t*(1-t));dot(x,y,2,2,'#ff7555');box(x,y-1,1,3,cream)}
  for(let x of [97,117,137,157]){
   box(x,75,18,18,dark);box(x+2,77,14,13,berry);box(x+2,79,14,8,sun);box(x+2,88,14,3,'#da6c74');
   const col=x===117?'#5087c5':'#dc555b';
   for(let j=0;j<7;j++)box(x-1+j*3,72,3,6+(j%2),j%2?cream:col);
   for(let j=0;j<3;j++){dot(x+4+j*5,86,2,1,white);pt(x+4+j*5,85,night)}
   lamp(x-3,91,17)
  }
  box(204,64,42,24,dark);box(206,66,38,18,'#ffefc6');box(206,81,38,3,'#eca2a2');
  dot(233,72,4,4,sun);line(209,74,220,72,night);line(211,71,214,74,night);line(213,75,216,73,night);
  for(let i=0;i<10;i++){dot(206+i*4,86+int(-1,1),1,1,dark);box(205+i*4,88,3,4,berry)}
  tree(197,91);tree(253,91,6);lamp(266,93,20);
  building(295,74,33,18,'#d97880',night);
  box(296,76,30,13,night);box(298,76,26,5,cream);
  for(let x=300;x<324;x+=5)box(x,77,3,3,night);
  for(let x=298;x<323;x+=5){
   box(x,83,4,6,pick([white,cream,aqua]));box(x,85,3,1,berry);pt(x+2,87,night)
  }
  box(330,79,7,13,cream);box(332,81,3,1,night);box(332,83,4,1,night);
  tree(289,91);tree(342,91,6);lamp(354,93,20);
  box(0,93,360,20,'#494779');box(0,93,360,2,cream);box(0,110,360,3,dark);
  for(let x=0;x<360;x+=14)box(x,102,6,1,'#ffddaf');
  for(let x of [0,92,179,267,358])tree(x,115,10);
  for(let x of [24,81,116,192,256,311,341])lamp(x,107,15);
  return c
 }
})();
