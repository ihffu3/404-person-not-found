// 两头忙的旧皮箱。箱签上只留物件，住址那联跟车走。
(() => {
  'use strict';
  const A='半层台',B='花纸绳',C='帆布扣',Y='雨檐',Z='重楼';
  function page(id,site,title,owner,date,text,opts){
    Q.page(id,site,title,owner,date,text,opts);
    return (who,at,reply,links=[])=>Q.reply(id,who||owner,at,reply,links);
  }
  const joint=(from,to,label)=>(Q.more[from]??=[]).push([to,label]);
  joint('winCall-3','movKitchen','调羹写在搬家单上，怎么没装箱？');
  joint('ponyBoard-2','movMug','借车的帖子里，还留着半盒图钉');
  joint('winKey','movKitchen','搬走最后一车那天的借箱簿');
  joint('forum','movVan','搬家公司接不接隔街的小活儿');
  joint('room','movCase','借用乙三号行李箱，替街坊收一趟行李');
  joint('movVan','movRule','后来两头忙添了一种空箱子');
  joint('movRule','movLid','盖上的两道小口袋');
  joint('movLid','movTags','这一对口袋里翻出来的两张签');
  joint('movKitchen','movTags','掀开那行「留」后面压着的纸');
  joint('movMug','movTags','另一张签也写着「留」');
  joint('movTags','movCase','今天又轮到这只箱子出车');
  joint('movSteps','movCase','箱盖已经打开了，帮她收拾一下');
  joint('movVan','movCase','十四年前的头一位客人又要搬家');
  joint('movKitchen','movCase','乙三号今天还在出借');
  joint('movMug','movCase','看看这回来借旧箱的人');
  joint('movHouse','movCase','看看挤进这扇门的家当');

  Q.people[A]={id:'movStep',ico:'ship',sig:'宽不宽，量过转弯那头才知道。',
    online:'把车倒进棚子，等人来取捆扎带',hobby:'在本子上画拐弯的楼梯，给每层平台起个名字',
    friends:[C,B,'白线手套'],avatars:['2009 掌心的小货车','2014 油布上两根白杠','2022 画到半层的楼梯']};
  Q.people[B]={id:'movTie',ico:'star',sig:'辫子一松，就能长出一截。',
    online:'橱窗里的灯全开了以后',hobby:'把礼品包装上的绳子拆下来，给镜子编个挂耳',
    friends:[A,C,'线疙瘩'],avatars:['2009 螺旋纸花','2013 镜背的绳扣','2018 橘皮色的蝴蝶结']};
  Q.people[C]={id:'movClasp',ico:'folder',sig:'扣好左边，右边自己会找上来。',
    online:'修鞋摊的师傅来借第二遍锤子时',hobby:'给旧皮箱配锁扣，集齐一抽屉没人要的小把手',
    friends:[A,B,'九号窗'],avatars:['2009 小铜锁舌','2014 半块栗色箱皮','2021 缝在里子上的布袋']};
  for(const [name,friend] of [['白线手套',A],['线疙瘩',B],['九号窗',C]]){
    const arr=Q.people[name].friends;
    if(!arr.includes(friend))arr.push(friend);
  }
  Q.doorbell.movStep=['脚印一直到楼梯拐弯，来吧，再上半层。上回一架钢琴卡在这块地方，大伙都说，得让墙瘦个两斤。','墙也能瘦两斤？','修秤的师傅下楼看热闹，顺手从墙上摘走他挂的一串秤砣。嘿，钢琴过去了。','movVan-5','看我们头一回在半层打转'];
  Q.doorbell.movTie=['别动，鞋带上落了一小片亮纸。店里刚给六只花瓶穿完裙子，有一只不肯出门。','哪一只舍不得走？','橱窗里那个。底下粘了点双面胶，抱起来一看，把早上刚铺的蓝天也带走了。','movLid-2','我也给箱子包过一片天'];
  Q.doorbell.movClasp=['你进门的脚步，跟我摊上这只旧箱子开合一个声。它一边响一声，另一边有时候连响两声。','多出来那声是哪儿响的？','一枚一角的硬币，滚进夹层里跟着旅行了好些年。箱主不让我取，他说回来时还得听它报平安。','movRule-5','先听听铜扣合上的声音'];

  const van=page('movVan','forum','求个小货车，隔一条街搬家怎么算','花纸绳','2009-06-25 08:07',
    '我妈在这头指，那头我爸站窗户边就看得见。走过去不消五分钟，木头柜却得绕过中间那排矮房。打电话问了三家，都嫌小。有没有师傅送完早上的货，愿意捎个柜子？',{
      board:'本地茶馆',tags:'搬家公司 搬家具 小货车 找车 拉货 隔街搬家 旧家具 木头柜 两头忙'});
  van(A,'2009-06-25 08:29','我家两头忙搬家，上午跑完还空一趟。柜子两扇门还是三扇门？楼梯到半层有个拐弯，量量那块地方。');
  van('','2009-06-25 08:47','两扇。半层有扇小窗，窗下放个旧花盆。花盆能借人抱一下，人家窗户我可借不动。');
  van('白线手套','2009-06-25 09:03','带两副旧线手套来仓库门口，换我这块包装毯。先说好，上面印着个冬瓜。');
  van(A,'2009-06-25 09:34','就收一趟起步钱，人手我家出。叫小朋友放了学再回来抱花盆，我早半个钟头过去看楼道。');
  van('','2009-06-25 14:17','搬好了。最费事的是那块冬瓜，拐到半层挂在窗钩上，三个大人陪它转了好几圈。');
  van(C,'2009-06-25 14:39','车尾留下来的旧皮箱还要吗？扣儿弹起来，正好把我摊上的尺子掀下去了。');
  van('','2009-06-25 14:50','要！要！晚上用的全在里面。楼上楼下都搬空了，我还想着好啊，今晚可以睡到旧柜子里。');
  van(A,'2009-06-25 15:02','箱子先给帆布扣看一眼。我骑车捎来，别人在新家敬茶，你们家敬我个冬瓜也行。');

  const steps=page('movStep','home','给每一段楼梯取个小名',A,'2009-06-25 22:49',
    '跟车一个月了，师傅们记路报的全是「茶叶蛋后头」「那家往左」。今天那一截，刚好半层，窗台上长出个大冬瓜。记在我本子上，今后有人去我给他讲。',{
      skin:'sea',tags:'搬家公司 两头忙 跟车 搬运 楼梯 冬瓜 货车',links:[['movVan-5','那颗冬瓜怎么上楼的']]});
  steps('白线手套','2009-06-26 07:24','毯子还我了，上头多了个钩印。你们在哪儿把冬瓜摘下来的？');
  steps('','2013-03-09 17:46','我坐到司机那边了。车里还是我妈给人接电话那个小本子，翻到冬瓜那页，半个绿手印。');
  steps('','2014-11-09 18:25','车顶油布新刷两根白杠。雨下得正好，水往左手边走，开门时我爸总算不用往后躲。');
  steps(B,'2014-11-09 20:33','我从楼上看见了，像有个人在路上摊开两根筷子，往街角夹馄饨吃。');
  steps('','2018-08-18 20:07','今天两边楼梯一样宽，台阶一边多了一级。我给新家那头多添一笔，叫它「长一脚」。');
  steps('','2021-09-05 20:46','把妈那本子借来，给新来的画了三张楼梯图。他问冬瓜能不能收进导航，我试着念了三遍，车头指向菜场。');
  steps('','2022-09-04 20:05','本子越添越厚，有几家的地址连我都认不得了。给资料室腾一本干净的，只画楼梯，不写哪一幢。');

  const tie=page('movTie','home','今天起，在楼梯上照镜子',B,'2009-06-26 07:58',
    '半夜拆包，新家厕所的镜框里还夹着张价签，镜子没来。妈找出我书包里的小圆镜，挂到门外楼梯转弯那面墙。今早出门，全楼都梳着正中缝。',{
      skin:'lotus',tags:'搬家 小圆镜 纸绳 梳头 楼梯口 挂镜 皮箱',links:[['movVan','隔街那一车']]});
  tie(C,'2009-06-26 12:29','你今早来取钥匙的时候头发还是偏的。镜子里能照见多大一块？');
  tie('','2009-06-26 15:16','一个耳朵。另一个最好等下午再来。');
  tie('','2013-03-10 08:10','给小圆镜换第三根挂绳。上班给礼盒打结，下班给镜子打结。我妈担心我一走神，顺手给门口也包上一层纸。');
  tie('','2014-11-08 19:52','妈把那只皮箱送两头忙了。把手上那段绳是我缠的，缠得太急，里头还卷着一把不知道开哪儿的钥匙。');
  tie(A,'2014-11-08 20:13','先别再缠。十三年开春借来试了好几趟，你那段绳我爸到今天都没忍心拆。');
  tie('','2018-08-18 12:17','橱窗刚换季，挑了根橘子皮颜色的绳打结。盛夏摆了八只雪人，过路的小孩说要吃最小的。');
  tie('','2022-03-19 09:23','楼上新来个小不点。她拿梳子敲我的门，问我借个脑袋，说她的够不着那面镜子。');

  const clasp=page('movClasp','home','扣上响一声，开它的时候要两只手',C,'2009-06-25 19:28',
    '修理摊开门头一宗买卖，一只翻盖皮箱。两只搭扣，左边松，右边紧。收摊回家看自己的书包，左边松，右边也松。', {
      skin:'pixel',tags:'修箱子 小铜扣 皮箱 行李箱 旅行箱 搭扣',links:[['movVan-6','是谁把箱子搁到我摊上的']]});
  clasp(B,'2009-06-25 20:12','收到了。两只手按住，一只手捏住，少一只。我爸正指挥我妈怎么给箱子开门。');
  clasp('','2009-06-25 20:39','先松右边，左边按一下就弹。要是还不成，明早我过去带上自己的两只手。');
  clasp('','2013-03-12 17:32','街坊送了四只旧箱，打开看，一只比一只小。最小那只里有块薄荷糖，包糖的纸叠得像个小箱。');
  clasp('','2014-11-10 13:25','大箱子缝好两只贴袋。针弯了一根，布正好两条。谁有好用的顶针？',[['movLid','我缝得不大齐']]);
  clasp('九号窗','2014-11-10 13:49','你先翻翻你那件马甲，左边的口袋。上回在我窗上试了下大小，你戴在拇指上就走了。');
  clasp('','2018-08-19 16:07','上回来借针的说，现在人出门带的衣服薄，占地方的是鞋。明儿拿旧皮试做一只只装鞋的袋子。');
  clasp('','2021-09-06 10:23','人家的小孩把轮子一拔就拿去做玩具车了。收摊清点，最不起眼的小布袋里多了一袋饼干，换轮子的。');

  const rule=page('movRule','room','两头忙寄存 · 借一只先开箱',A,'2013-03-11 10:03',
    '搬完那一车，最先想开哪个包？跟我妈说了一冬天，先借几只箱子出来试试。把进门到明早要用的东西搁在一块儿。进屋先开这只，别的大包有空再慢慢拆。',{
      board:'街坊寄存',tags:'搬家公司 先开箱 搬家用车 行李箱 箱单 借箱 两头忙 搬家规矩 寄存单',
      detail:'两头忙搬家行　随车借物册　试用\n门牌写在跟车联，交货时收走。箱盖上只夹张小纸，写清要提醒哪一件事。归还前把箱角摸一遍，掉下去的零钱带走。\n乙字第三号　栗色手提皮箱，左右各一只搭扣。原主暂借三个月。',links:[['movVan-7','头一位睡不成觉的客人']]});
  rule('石头汤','2013-03-11 10:23','被子，水杯，烧水壶。只给一口小箱的话，把烧水壶去了，我端着走。');
  rule(B,'2013-03-11 11:36','乙三我认领。借给你们的时候有段纸绳，别给解开，解开总有一天缠不回去了。');
  rule(C,'2013-03-11 12:08','我看不解开才有问题。里头有一块硬东西，老戳在手心。');
  rule(B,'2013-03-11 12:12','那就换只手拎，拜托拜托。');
  rule(C,'2013-03-11 12:20','试着合了一下。喀，嗒。头一声是搭扣，后一声是小钱滚到角落。摸箱角这句，应该提前一行写。');
  rule('','2013-06-11 16:54','乙三还回去了。共跑过六趟，最远到桥那头，最近一次就从四楼搬到三楼。那回连车都没开。');

  const lid=page('movLid','pic','箱盖朝上摊开拍，左右有两个布口袋',C,'2014-11-10 11:44',
    '好了。栗色那只去年借过几个月，今年干脆留在搬家行。旧扣没舍得拆，里子换了，两块碎布比量半天，一块能装下四个字，另一块有五个。',{
      tags:'乙三 皮箱 行李箱 旅行箱 先开箱 暗袋 旧照片 搬家 布袋 箱盖 挂绳',
      detail:'小港图床　旧箱修补　两张\n箱口朝自己。左袋一间小屋，右袋一只巴掌。两块布从旧围裙上拆下，纸签只插进去一半，留个头在外面好抽。',
      links:[['movRule','去年给人试用的那只'],['movTie-4','这回真的送来了']]});
  lid(A,'2014-11-10 11:49','两张？点来点去我只看见一块蓝天。');
  lid(B,'2014-11-10 12:18','给箱子包的那层纸。花店撤下来的橱窗底，云彩那头还有一只鸽子翅膀，把云掀起来看看。');
  lid(C,'2014-11-10 12:23','换了个顺序。先看开着的箱子。后头那张只拍袋口，能看见上边的针脚。');
  lid('线疙瘩','2018-08-19 17:31','小房子底下少一根线，远看像空了一块，那块能缝个小凳子进去么？');
  lid('','2018-08-19 17:57','原先故意漏的，给进门的人留个道。昨天那位还拿笔在门边画了两撇，像是种了根葱。');
  lid('','2022-09-04 09:03','巴掌上终于有五根指头了。前四根是我绣的，最后这根是来借箱子的一位老先生替我添的。');

  const kitchen=page('movKitchen','room','乙三借用单 · 家属楼最后一趟',A,'2018-08-18 17:46',
    '北门针织厂家属楼，收齐。那只皮箱装得最早，压在车里最深处，挨了一顿骂。师傅们以后记得，叫先开的，装车得最后放。再记一笔，厨房还有把调羹，箱签上写着个「留」。',{
      board:'随车借物册',tags:'调羹 汤匙 汤勺 针织厂搬家 旧家属楼 搬家单 北门 先开箱 乙三 行李箱 钥匙',
      detail:'两头忙　存根　借一日\n卧具一卷，旧书两捆，饭桌一张。乙三随车，十七点二十送到，当天收回空箱。旧屋灶间尚在用，门钥匙不装车。\n住家与送达地点另附。取件处签字已收回。',links:[['movRule','原先说好的借法'],['movLid','只有这只的口袋上有画']]});
  kitchen(C,'2018-08-18 18:08','你把两边的签都抽出来了吗？上回还我半张，另一半隔了三趟才从夹层里抖出来。');
  kitchen('','2018-08-18 18:19','拨开口袋看过，纸下边压在包边里。先没扯。阿姨上车前用筷子点了点灶间的门，还以为她想叫我回去拿。');
  kitchen('勺柄朝上','2018-08-18 19:29','我接着钥匙了。锅留在老地方，今儿还用呢。司机别再折返，给人家送张小桌子去吧。',[['winKey','楼下系鞋带那会儿才懂']]);
  kitchen('石头汤','2018-08-18 19:47','小桌腿上有两道白线。我家往年拿它量个头，有人往脚下悄悄垫了两本书，被我妈当场抓住。');
  kitchen('','2018-08-19 09:23','昨晚送的小桌只有三条腿，一张纸上写着「欠一条」。拿书顶着用吧，今天还得跑一趟。');
  kitchen(Y,'2022-08-19 07:35','昨晚问起那只栗色皮箱，我妈一口咬定搁里头了。今早说清楚了。搁进去的是这张纸，调羹压根没上车。',[['winCall-3','我当她忘了拿']]);
  kitchen('','2022-08-19 08:18','我记得那张。角上画了个碗，碗底下写几笔，陷到里子里去了。你要是愿意，我们拆开看看。');
  kitchen(Y,'2022-08-19 11:06','她说看吧，纸上只有一把调羹。别把跟车那联也贴出来。');

  const mug=page('movMug','forum','搬家留半天，书想先走，人晚点跟',Z,'2021-09-03 01:12',
    '下了班再赶回去怕柜子装到窗前头了。谁家车肯替我载一趟书，先放旧书店后间？掌柜应下了，第二天我自己搬进新家。那几捆杂志都能摞，最上面那小箱麻烦放手边。',{
      board:'本地茶馆',tags:'搬家 暂放 书箱 图钉 搪瓷缸 重楼 两头忙 行李箱 搬书 临时寄存'});
  mug('老贺','2021-09-03 07:30','柜子给你看着。书有那么多捆吗？我在椅子底下找出一箱全是旧台历。');
  mug('','2021-09-03 08:59','劳驾，把最上头两本替我拣出来，背面还干净，送到前台当便签。');
  mug(A,'2021-09-03 09:28','明天上午有车。半天放店里，后头那一段你要是自己搬，先把小箱子拿出来，装书的抱完一趟胳膊就抬不起来了。');
  mug('','2021-09-03 09:40','家里找着的小箱子底下有口子，里面放一只表，楼下就能捡到一只表。你们有没有空的借？');
  mug(A,'2021-09-03 10:19','留着乙三，明早带上来。手上还要使的东西，挑个袋子插张签，还箱时别再给我妈捎东西了。你上回买的橘子，她留下的皮晒干了，装了一整瓶。',[['movLid','盖子上有对小口袋']]);
  mug('','2021-09-04 22:37','收到，橘子免了。柜子背后摸出半盒图钉，我写了个「留」。零碎都走了它得跟着我，贴个请假条还要摁四个角呢。');
  mug('','2022-07-13 01:02','还在。有位棋友问起，我把缸往上举了一下，叮地一声，楼上回了我三下。',[['ponyBoard-2','问我搪瓷缸里的东西'],['ponyRoster-2','台历到了前台']]);
  mug(A,'2022-09-04 10:32','乙三的签能借出去展一回吗？另有一位也写了同一个字，去处倒恰巧跟你相反。');
  mug('','2022-09-04 11:36','小签随便看，书店那一联别留。还有，前台那颗图钉比我的大两号，你找我的去向别往人家桌子底下钻。');

  const tags=page('movTags','room','两张箱签都只剩一个「留」字',C,'2022-09-04 14:06',
    '昨晚拆乙三的里布，底边蹦出两张折进去的纸。后半截都在，没缺笔画。一张写调羹，隔了三年的一张写图钉。当时插在不同口袋，这会儿都滚到了针线筐里。谁帮我照原主的话分开放？',{
      board:'随车借物册',tags:'箱签 图钉 调羹 旧屋 手边 先开箱 挂签 搬家单 乙三 行李箱',
      detail:'原主已准翻阅小签。两联地址均已取走。\n二〇一八年八月，调羹边上搁了一双筷子，下面画门槛。二〇二一年九月，纸折得窄，钉尖一排，末尾还有枚指纹。\n两袋的规矩还在盖上。房子是留原处，手掌是留身边。',links:[['movKitchen-6','调羹上没上车'],['movMug-6','图钉还要做什么'],['movLid','袋口是哪两幅画']]});
  tags(B,'2022-09-04 14:29','你以前把袋口收得好紧。手伸进去能摸到字，想抽出来每回得求人扶着箱子。');
  tags('','2022-09-04 14:47','这次把最底下那排回针放开，连着右边那根大拇指一起放长了。');
  tags('勺柄朝上','2022-09-04 16:53','灶间那把钥匙现在挂了好几把勺子。我也说不准哪把是头一把。旧单上能不能就写当年放在哪儿？',[['winKey-4','后来车缝组还多给了两把']]);
  tags(Y,'2022-09-04 17:03','就写那年。她嘱咐我别再跑去认勺子，我还想问谁画的门槛，我妈画直线总要借一把尺。');
  tags(A,'2022-09-04 17:25','有可能是我。我画楼梯多，画完一扇门总想给它添两级台阶。');
  tags(Z,'2022-09-05 00:14','我的纸上有针眼，最左边有一颗扎歪了。印子是我拿来摁在墙上试的，谁把它留在箱子里了？');
  tags('','2022-09-05 11:12','罪过，我收的。你走的时候我试合箱子，两只手都忙，连纸一块儿扣进去了。');

  const mirror=page('movSteps','forum','明天搬家，半层那面小圆镜要不要摘',B,'2023-08-16 18:58',
    '一家子在这儿住了十四年。撤到一半，妈拿根扫帚赶我上楼，说怎么把镜子落下了。我想起隔壁小姑娘昨天又问，明早能不能用我那面镜子，把发卡戴在她自己挑的地方。',{
      board:'街坊帮忙',tags:'街坊搬家 楼梯间 镜子 小圆镜 旧屋 新家 搬新家 行李箱 花纸绳 挂耳 先开箱',
      links:[['movTie','镜子挂上去的头一天'],['movTie-7','借脑袋的小不点'],['movVan','上一回只隔一条街']]});
  mirror('线疙瘩','2023-08-16 19:20','手边还有些缝袋子剩的布边，拿来编根长挂绳，把镜子往下放一放。');
  mirror('','2023-08-16 19:34','本想把梳子也留给她。她掏出来自己的，柄上已经贴足了七只瓢虫。');
  mirror('白线手套','2023-08-16 20:02','这回要毯子吗？库里剩几条，浅花的，上面没有冬瓜。',[['movVan-3','那年换出去的那条']]);
  mirror(A,'2023-08-16 20:31','这回柜子留给来住的新街坊。你出门举一下手，我把空皮箱给你抱上去。');
  mirror('','2023-08-17 07:48','说好了，镜子给楼里留，重新绑一根长的。钱也省下了，小区门口卖早点的借我一面大镜子，说放到新家先照两天。');
  mirror(C,'2023-08-17 08:02','顺便替我问问，乙三把手里头那把钥匙，如今也还没人知道开哪儿？');
  mirror('','2023-08-17 08:29','问到了。我妈说是原来对街那只木柜的下抽屉。刚试了试，开的是上头那个。');

  const landing=page('movHouse','forum','新家的第一张相片，只拍得到地板',B,'2023-08-17 11:27',
    '大件全进屋了。师傅们先到，给我捎来一张地板照，地板上两个袜子印。我等着最后那只箱子上来，谁把鞋先脱了，谁替我把拖鞋找出来。',{
      board:'街坊帮忙',tags:'乔迁 搬新家 新房 旧屋 搬家行李 收箱 桌面 小圆镜 拖鞋',
      links:[['movSteps','我想给老楼留点东西'],['movRule','拖鞋应该搁在哪只箱子里']]});
  landing(A,'2023-08-17 11:32','我的。上去的人把小板凳带来一只，挂历上头那个圈总差两寸才够得着钩子。');
  landing('石头汤','2023-08-17 11:40','锅开了。我先往旧屋去了一趟，楼下没人。你家要有两只茶叶盒，翻出红的，给我留一撮。');
  landing('','2023-08-17 11:46','茶叶盒我拿布绑成一捆。你拆的时候留神，茶叶只有一盒，另一盒放的是我妈攒的各色纽扣。');
  landing('雨檐','2023-08-17 11:54','系绳子的时候能不能多绕一圈？头一回搬出去，我从新家的楼梯底下捡纽扣，一直捡到我妈把门打开。');
  landing('','2023-08-17 12:03','听楼里说，发卡挑好了，粉的。小不点说要出门在镜子前面走一趟，自己看，自己给自己点头。');

  const casePage=page('movCase','room','街坊搬家 · 替花纸绳装一只行李箱',A,'2023-08-17 12:08',
    '乙三又回到原主手上。旧屋还有六样小东西，五样今天带走，一样挂在楼梯转弯处。先把箱盖里的两张老签放回各自的袋子。箱底照着东西的大小排，别叠在一起。',{
      board:'随车借物册',tags:'街坊搬家 搬家公司 两头忙 挪窝 搬屋 搬新家 旧屋 新家 新房 乔迁 先开箱 旅行箱 行李箱 皮箱 打包 整理行李 打包行李 装箱游戏 装行李 收拾行李 装箱子 搬箱子 箱签 搬家游戏 搬家帮忙 行里箱 行李厢 行李相 型李箱 般家 搬加 搬家工人 搬家师傅',
      detail:'两头忙搬家行　乙字第三号　今天借给老主顾\n带去　方被一床、挂历一卷、茶盒一对、拖鞋一双、闹钟一只。留下那样要换根长绳。\n出门先替司机把箱子摆在车尾，到了新家才好先拿。箱子明天再收，今晚先让人睡个好觉。',
      links:[['movSteps-5','早上说好留给邻居的东西'],['movTags','箱盖那两张签，各人自己怎么说'],['movHouse','新家还在等最后一趟'],['movVan','十四年前这只箱子差点丢了']]});
  casePage(B,'2023-08-17 12:13','新家晚上不能没有闹钟。妈说她会叫我，明天是礼拜五，她自己睡到几点谁知道。');
  casePage(C,'2023-08-17 12:18','口袋下面那截脱线的地方补好了。现在就算你把签塞到底，也有一小段露在外边。');
  casePage('白线手套','2023-08-17 12:22','方被铺平正好占四格。卷挂历那根硬纸筒，用一张纸包好，别让它自己跑开。');
  casePage('','2023-08-17 12:34','车停在旧屋门口。最后这件要放在手够得着的地方。别又让我翻一遍车肚子。');
  casePage(B,'2023-08-17 12:37','绳头我拧了三样。哪根都够长，到楼下替我选一根挂上。让她踮着脚照镜子的事，我妈说到昨天为止。');

  const ink='#312636',plum='#593448',wine='#8d3444',red='#c74444',peach='#fc9471',pink='#f6c0ac',
    navy='#2f4373',sky='#91c9ce',blue='#4676a5',ivory='#fffae0',wheat='#e2bb78',sand='#f7dfa3',
    brown='#6d4337',clay='#b56c42',tan='#de9551',gold='#f9bf4f',lemon='#ffe389',
    pine='#1a4c4b',jade='#30806b',mint='#84c8a0',leaf='#98bc4f';
  const cords=['红格绳','蓝点绳','绿穗绳'],shades=[red,blue,jade],lights=[pink,sky,mint];
  function wheel({dot:d},x,y,r){
    d(x,y,r,r,ink);d(x,y,r-2,r-2,navy);d(x,y,Math.floor(r/2),Math.floor(r/2),ivory);d(x,y,1,1,brown);
  }
  function claspArt({box:b,dot:d},x,y){
    b(x,y,14,18,ink);b(x+1,y+1,12,16,wheat);b(x+2,y+2,9,14,tan);
    b(x+3,y+4,8,10,brown);b(x+3,y-1,8,10,ink);b(x+4,y,6,8,gold);b(x+5,y,1,7,ivory);
    d(x+7,y+12,2,2,ink);b(x+6,y+12,2,3,ink);b(x+1,y+16,12,1,lemon);
  }
  function flower({dot:d},x,y){
    for(const [dx,dy] of [[-4,0],[4,0],[0,-4],[0,4]])d(x+dx,y+dy,3,3,peach);
    d(x,y,3,3,wine);d(x,y,2,2,gold);
  }
  function bow(g,x,y,i,small=false){
    const {line:l,poly:p,box:b}=g,c=shades[i],light=lights[i],r=small?7:11;
    for(const a of [-1,1]){
      l(x,y,x+a*(r-3),y+r+1,ink,3);l(x+1,y,x+1+a*(r-3),y+r,c,2);
      p(ink,[x,y,x+a*r,y-r+2,x+a*r,y+r-3,x,y+1]);
      p(c,[x,y,x+a*(r-1),y-r+4,x+a*(r-1),y+r-5,x,y+1]);
      l(x+a*2,y,x+a*(r-2),y-1,light);
      if(!small)for(let k=0;k<3;k++)b(x+a*(r-4)-1,y-2+k*2,i===2?3:1,1,light);
    }
    b(x-2,y-2,5,5,ink);b(x-1,y-1,3,3,light);
  }
  function mirrorArt({line:l,dot:d},x,y,r){
    d(x+1,y+2,r,r,plum);d(x,y,r,r,ink);d(x,y,r-1,r-1,tan);d(x,y,r-2,r-2,lemon);
    d(x,y,r-3,r-3,navy);d(x,y,r-4,r-4,sky);
    const t=Math.floor(r/3);l(x-t-2,y+1,x+1,y-t-2,ivory,2);l(x-t,y+4,x+4,y-t,ivory);
    l(x+t-2,y+t,x+t,y+t-2,blue);
  }
  const portraits=[
    g=>{const {box:b}=g;b(2,7,17,15,ink);b(3,8,15,12,jade);b(6,10,9,8,mint);b(19,11,8,11,ink);b(20,12,6,9,red);b(21,13,5,4,sky);b(25,17,5,6,wine);b(2,21,28,3,ink);wheel(g,8,24,4);wheel(g,23,24,4)},
    ({line:l,poly:p,box:b})=>{p(ink,[3,5,26,3,29,24,6,27]);p(jade,[4,6,25,4,28,23,7,26]);l(7,11,24,9,ivory,2);l(8,15,25,13,sand,2);l(7,26,27,23,pine);b(7,5,3,3,gold)},
    ({box:b,line:l})=>{for(let n=0;n<5;n++){b(3+n*5,24-n*4,6,4+n*4,ink);b(4+n*5,25-n*4,4,2+n*4,clay);b(4+n*5,25-n*4,4,1,wheat)}l(4,18,23,3,ink,2);l(5,18,5,24,brown);l(23,5,23,9,brown)},
    g=>{g.line(16,11,21,28,pine,2);g.line(17,12,9,25,jade,2);flower(g,14,11);flower(g,20,16)},
    g=>{mirrorArt(g,15,18,10);g.line(13,9,15,3,brown,2);g.line(15,3,19,10,brown,2);bow(g,16,8,1,true)},
    g=>{g.box(4,9,24,17,brown);g.box(5,10,22,15,tan);g.box(15,10,3,15,ivory);bow(g,15,12,0)},
    g=>{g.box(5,4,22,23,ink);g.box(6,5,20,21,clay);g.box(6,13,20,2,brown);claspArt(g,9,8)},
    ({box:b,line:l})=>{b(3,7,26,18,ink);b(4,8,24,16,brown);b(4,8,24,7,clay);for(let i=6;i<27;i+=4)b(i,10,2,1,lemon);l(6,19,24,18,tan);b(6,16,3,8,wheat);b(22,16,3,8,wheat)},
    ({box:b,poly:p})=>{b(4,4,24,24,brown);b(5,5,22,22,ivory);b(7,12,18,13,pine);b(8,13,16,11,mint);p(wine,[8,13,16,7,24,13]);b(14,17,4,7,plum);b(11,15,2,3,ivory)}
  ];
  [A,B,C].forEach((name,i)=>Q.people[name].avatars.forEach((label,n)=>Q.portrait(label.slice(5),portraits[i*3+n])));
  const pieces=[
    ['方被',2,2,'方方正正占四格，今晚就要盖。'],
    ['挂历',3,1,'硬纸筒卷了三格长，可以竖着放。'],
    ['茶盒',2,1,'一对绑在一起，红的装茶，绿的装纽扣。'],
    ['拖鞋',2,1,'留给新家地板上的那双脚。'],
    ['闹钟',1,1,'明天叫人上班。'],
    ['圆镜',1,1,'半层那位小姑娘够不着，要给它换长绳。']
  ];
  const size=(i,r)=>r?[pieces[i][2],pieces[i][1]]:pieces[i].slice(1,3);
  // 物件按横放画好，转九十度时连纸筒的绳结和钟面一起转。
  const tile=48,W=tile*4,H=tile*3;
  function item(g,i,cell,r){
    const {ctx,box:b,dot:d,line:l,poly:p}=g;
    ctx.save();ctx.translate(cell%4*tile,Math.floor(cell/4)*tile);
    if(r){ctx.translate(tile*pieces[i][2],0);ctx.rotate(Math.PI/2)}
    if(i===0){
      b(5,6,88,87,plum);b(3,3,88,87,ink);b(4,4,86,85,red);b(6,6,82,78,peach);
      for(let x=0;x<6;x++)for(let y=0;y<6;y++){
        const X=x*13+8,Y=y*12+8;
        b(X,Y,12,11,(x+y)%2?pink:wine);b(X+2,Y+2,8,7,(x+y)%2?ivory:red);
        b(X+5,Y+4,2,3,(x+y)%2?red:gold);
      }
      b(4,5,86,24,wine);b(5,5,84,22,sand);b(6,7,81,18,ivory);
      for(let x=11;x<88;x+=13){l(x,17,x+3,21,jade,2);l(x+3,21,x+4,12,pine);d(x+4,12,3,3,red);d(x+4,12,1,1,gold)}
      b(5,79,84,5,wine);b(7,80,80,2,peach);b(7,86,80,1,tan);
      l(6,26,86,26,red);l(7,29,85,29,plum);
    }else if(i===1){
      b(6,7,131,34,plum);b(5,5,129,34,ink);b(8,6,126,32,clay);b(11,6,120,29,sand);
      b(11,10,118,7,ivory);b(11,27,118,6,wheat);b(12,30,117,1,clay);
      for(let i=0;i<5;i++){b(15+i*8,9,6,4,red);b(18+i*8,15,1,6,brown)}
      for(let i=91;i<123;i+=4)b(i,18,2,7,blue);
      for(const x of [6,133]){d(x,22,5,17,ink);d(x,22,4,15,ivory);d(x,22,3,11,wheat);d(x,21,2,7,clay)}
      b(66,5,9,34,ink);b(67,6,7,32,pine);b(68,6,4,30,jade);bow(g,70,19,2);
    }else if(i===2){
      for(let a=0;a<2;a++){
        const x=4+a*44,face=a?jade:red,edge=a?pine:wine;
        b(x+1,6,41,39,ink);b(x+1,6,39,37,edge);b(x,3,40,37,ink);b(x+1,4,38,35,face);
        b(x+3,6,34,31,lemon);b(x+4,7,32,29,edge);b(x+5,8,30,27,face);
        d(x+20,21,11,11,edge);d(x+20,21,10,10,sand);
        if(!a){l(x+19,27,x+22,14,pine,2);l(x+20,22,x+13,18,jade,3);l(x+20,24,x+26,19,leaf,3)}
        else{d(x+20,21,8,8,jade);for(const y of [17,22])for(const n of [16,21])b(x+n,y,3,3,ivory)}
      }
      b(44,11,5,3,lemon);b(44,31,5,3,lemon);l(3,30,92,30,brown,2);l(3,30,92,30,gold);
    }else if(i===3){
      for(let k=0;k<2;k++){
        const x=k*42+26;
        d(x,24,17,21,ink);d(x,23,16,20,pine);d(x,22,15,19,sky);d(x,23,12,16,ivory);
        for(let j=0;j<3;j++)b(x-6,26+j*4,13,1,wheat);
        p(navy,[x-16,13,x-10,6,x+10,6,x+16,13,x+17,27,x,22,x-17,27]);
        p(blue,[x-15,13,x-9,7,x+9,7,x+15,13,x+15,25,x,21,x-15,25]);
        for(let n=0;n<5;n++)b(x-10+n*5,11,2,9,n%2?ivory:sky);
      }
    }else if(i===4){
      for(const x of [11,33]){d(x,10,9,7,ink);d(x,9,8,6,gold);b(x,38,4,6,brown)}
      d(23,24,19,18,ink);d(23,24,18,17,wine);d(23,24,16,15,red);d(23,24,14,14,ivory);
      for(let n=0;n<12;n++){const t=n*Math.PI/6;b(23+Math.cos(t)*11,24+Math.sin(t)*11,2,2,navy)}
      l(23,24,17,19,ink,2);l(23,24,29,16,ink,2);d(23,24,2,2,red);
    }else{
      mirrorArt(g,23,26,18);bow(g,24,7,0,true);
    }
    ctx.restore();
  }
  function floor(g,w,h){
    const {box:b,line:l}=g;
    b(0,0,w,h,brown);
    for(let n=0;n<h;n+=22){
      b(0,n,w,21,n%3===0?clay:tan);b(0,n,w,2,wheat);
      for(let x=(n*6)%57;x<w;x+=58){b(x,n,1,22,brown);l(x+7,n+8,x+38,n+9,clay);b(x+22,n+15,22,1,wheat)}
    }
  }
  function plan(g,boxes){
    const {box:b,dot:d}=g;
    b(0,0,W,H,sand);
    for(let x=0;x<W;x+=8)b(x,0,2,H,wheat);
    for(let y=0;y<H;y+=8)b(0,y,W,2,wheat);
    for(let y=0;y<H;y+=tile)for(let x=0;x<W;x+=tile){
      for(let i=0;i<tile;i+=4){b(x+i,y,3,1,brown);b(x,y+i,1,3,brown)}
      d(x+24,y+24,2,2,tan);b(x+20,y+24,9,1,brown);b(x+24,y+20,1,9,brown);
    }
    boxes.forEach((v,i)=>{if(v)item(g,i,v[0],v[1])});
  }
  function pockets(g,j){
    const {box:b,poly:p,line:l,dot:d}=g;
    floor(g,248,132);
    if(!j){
      b(2,7,226,104,sky);b(4,8,208,10,blue);d(52,11,30,7,ivory);d(81,11,16,5,ivory);
      p(navy,[179,12,205,3,195,12,214,8,203,16,187,15]);
      b(19,18,211,104,ink);b(18,16,210,104,brown);b(21,19,204,98,clay);b(25,23,196,90,tan);
      b(28,25,190,84,plum);b(29,26,188,82,wheat);b(31,28,184,78,sand);
      for(const x of [42,192])claspArt(g,x,8);
      b(92,116,62,13,ink);b(96,116,54,9,tan);b(99,117,48,5,brown);
    }else{
      b(3,5,242,122,plum);b(5,7,238,118,sand);
      for(let i=0;i<10;i++)b(5+i*24,9,2,114,wheat);
    }
    for(let i=0;i<2;i++){
      const side=i?wine:pine,face=i?peach:mint;
      const x=j?13+i*117:37+i*89,y=j?34:47,w=j?105:82,h=j?81:53,c=x+Math.floor(w/2);
      b(x+9,y-12,w-18,30,brown);b(x+10,y-11,w-20,29,ivory);
      for(let n=0;n<5;n++)b(x+14+9*n,y-7,6,2,i?red:navy);
      b(x,y,w,h,side);b(x+2,y+2,w-4,h-4,face);b(x+2,y+3,w-4,4,side);
      for(let n=0;n<w-6;n+=5){b(x+3+n,y+4,3,1,ivory);b(x+3+n,y+h-4,3,1,side)}
      const Y=j?y+48:y+31;
      if(!i){
        b(c-13,Y-4,27,16,pine);b(c-11,Y-3,23,14,ivory);p(plum,[c-19,Y-4,c,Y-20,c+19,Y-4]);p(red,[c-16,Y-5,c,Y-18,c+16,Y-5]);
        b(c+2,Y+1,6,11,brown);b(c-9,Y,6,6,blue);b(c-7,Y,1,6,sky);
      }else{
        d(c,Y,11,10,plum);d(c,Y,10,9,ivory);
        for(let n=0;n<4;n++){const X=c-10+n*5,V=Y-17+[4,0,1,4][n];b(X,V,6,15,plum);b(X+1,V+1,4,15,ivory)}
        if(j)for(let x=0;x<4;x++)b(c+10+x*2,Y+2-x*2,1,1,wine);
      }
      if(j){
        for(let n=0;n<6;n++){b(x+4,y+13+n*9,1,5,side);b(x+w-5,y+13+n*9,1,5,side)}
        b(c+4,Y+13,2,9,ivory);
      }
    }
  }
  Q.covers.movLid=()=>Q.coverCanvas('data-mov="lid/0"',248,132);

  function reverse(g,ribbon){
    const {box:b,line:l,dot:d}=g;
    floor(g,248,132);
    b(13,13,154,105,brown);b(10,10,154,105,sky);b(12,11,151,103,ivory);
    for(let i=0;i<11;i++){b(13,15+i*9,147,1,sky);b(22,16+i*9,3,3,wine)}
    b(18,12,1,100,red);
    for(let i=0;i<4;i++){
      b(33+i*8,24,5,8,navy);
      b(32+i*10,40,7,2,brown);
      b(32+i*10,49,6,2,brown);
    }
    d(136,72,53,51,brown);d(133,68,53,51,ink);d(133,68,51,49,tan);d(133,68,49,47,gold);
    d(133,68,47,45,brown);d(133,68,45,43,wheat);d(133,68,40,38,clay);
    for(let i=0;i<9;i++){
      const y=40+i*7;l(111+i%4,y,154-i%3,y,brown);
      b(123+i%2*4,y+3,17,1,tan);
    }
    for(const x of [109,156]){b(x,23,6,20,ink);b(x+1,25,4,17,wheat);d(x+3,40,2,2,plum)}
    const cord=shades[ribbon];
    l(111,28,134,4,cord,4);l(134,4,158,28,cord,4);
    l(112,27,134,4,lights[ribbon]);l(134,4,157,27,lights[ribbon]);
    bow(g,135,10,ribbon,true);
    l(111,30,96,63,pine,3);l(96,63,104,74,pine,3);l(104,74,100,90,pine,3);
    l(110,31,98,59,mint);l(97,63,103,72,mint);b(96,89,11,3,wine);
    b(113,54,43,32,plum);b(112,53,43,32,ivory);b(111,49,13,8,sand);b(147,80,11,8,sand);
    // 旧签背面抄着搬到这边以后第一次早起的日子。
    const glyphs=['75557','26227','71747','71717','55711','74717','74757','71111','75757','75717'];
    const digits=(s,x,y)=>{
      for(const char of s){
        if(char==='.')b(x,y+4,1,1,wine);
        else for(const [n,bits] of [...glyphs[Number(char)]].entries()){
          for(let z=0;z<3;z++)if(Number(bits)&(4>>z))b(x+z,y+n,1,1,navy);
        }
        x+=char==='.'?3:4;
      }
    };
    digits('09.06.26',118,59);digits('13.03.10',118,67);digits('23.08.17',118,75);
    b(179,110,55,9,ink);b(181,111,51,5,red);
    for(let i=0;i<7;i++){const x=183+i*7;d(x,107,4,5,wine);d(x,107,3,4,peach);b(x-1,105,2,4,ink)}
    for(let i=0;i<10;i++)b(181+i*5,118,2,8,wine);
    flower(g,206,39);flower(g,220,48);
  }
  function room(g,ribbon,old){
    const {box:b,line:l,dot:d,poly:p}=g,color=shades[ribbon],light=lights[ribbon];
    const w=248,h=132;
    b(0,0,w,h,sand);b(0,72,w,29,mint);b(0,80,w,2,pine);b(0,84,w,1,jade);
    b(0,98,w,34,brown);
    for(let i=0;i<4;i++){b(0,100+i*8,w,7,clay);for(let n=(i*39)%50;n<w;n+=53)b(n,100+i*8,1,8,brown)}
    b(10,6,76,69,ink);b(12,8,72,65,brown);b(14,10,68,61,old?sky:gold);
    d(56,27,10,10,ivory);
    for(let n=0;n<6;n++){
      const x=14+n*11,y=39+n*7%12;
      b(x,y,13,66-y,old?blue:clay);b(x,y,13,1,navy);
      for(let j=0;j<3;j++)b(x+3,y+3+j*6,5,3,old?navy:ivory);
    }
    b(14,66,68,5,old?jade:navy);
    b(46,9,4,63,brown);b(14,31,68,3,brown);b(8,71,80,4,brown);
    if(old){
      for(let j=0;j<5;j++){const x=j*15,y=67+j*13;b(x,y,17,h-y,ink);b(x+1,y+2,15,h-y-2,jade);b(x+1,y+2,15,4,sky)}
      l(4,40,78,103,ink,5);l(4,40,78,103,brown,3);
      for(let n=0;n<4;n++){const x=7+n*20;l(x,45+17*n,x,66+17*n,ink,2)}
      b(230,0,18,98,plum);b(234,0,14,93,clay);b(238,3,10,72,brown);d(237,55,3,3,gold);
      b(120,14,8,4,brown);l(123,16,122,27,ink,2);
      l(122,24,111,52,color,3);l(122,24,134,52,color,3);l(123,24,112,52,light);l(123,24,135,52,light);
      mirrorArt(g,123,67,22);bow(g,123,27,ribbon);
      d(128,67,12,13,blue);d(128,69,10,11,pink);d(127,60,10,5,navy);
      b(130,66,2,3,plum);b(135,72,2,1,wine);flower(g,122,60);
      l(108,68,122,54,ivory);l(111,73,118,66,ivory);
      d(182,113,21,5,brown);b(168,82,8,28,ink);b(188,82,8,28,ink);b(169,82,6,28,ivory);b(189,82,6,28,ivory);
      b(165,107,12,7,ink);b(185,107,12,7,ink);b(164,106,12,6,red);b(184,106,12,6,red);
      p(wine,[174,60,191,60,203,90,162,90]);p(peach,[175,61,190,61,200,88,165,88]);b(165,86,35,2,lemon);
      for(let i=0;i<4;i++)b(171+i*6,79,2,3,red);
      l(172,63,161,73,wine,5);l(164,73,156,65,brown,4);l(164,74,157,66,sand,3);
      d(181,48,17,17,ink);d(180,49,15,16,tan);d(177,49,14,14,pink);
      d(183,41,17,10,ink);d(194,51,9,11,ink);d(204,40,8,8,plum);d(205,45,5,3,red);
      b(168,49,3,4,ink);b(165,55,4,2,red);b(187,46,3,18,plum);flower(g,179,40);
    }else{
      b(94,11,42,45,brown);b(93,10,41,44,ivory);b(93,10,41,8,wine);b(98,12,16,2,peach);
      for(let y=0;y<4;y++)for(let x=0;x<7;x++)b(97+x*5,23+y*7,3,3,x===6?red:navy);
      d(117,40,5,5,red);d(117,40,4,4,ivory);b(115,38,4,3,red);
      l(93,9,113,2,brown);l(113,2,134,9,brown);
      b(161,7,69,36,brown);b(163,9,65,32,wheat);b(165,11,61,28,ivory);
      b(167,13,57,24,sky);d(182,21,5,5,lemon);p(jade,[167,34,182,26,196,31,215,19,224,24,224,37,167,37]);
      b(205,21,7,13,plum);p(wine,[201,22,208,16,216,22]);b(206,24,4,4,lemon);
      d(60,111,58,8,brown);
      b(17,61,82,49,ink);b(19,63,78,44,clay);b(22,65,72,20,brown);b(22,88,72,16,brown);b(54,72,10,4,gold);b(54,94,10,4,gold);
      for(let k=0;k<2;k++){const x=20+k*20;b(x,39,18,23,ink);b(x+1,41,16,20,k?jade:red);b(x,39,18,5,wheat);b(x+4,47,10,9,ivory)}
      d(77,47,14,14,plum);d(77,47,12,12,red);d(77,47,10,10,ivory);l(77,47,70,44,ink,2);l(77,47,80,40,ink,2);
      d(67,36,5,4,gold);d(86,36,5,4,gold);
      b(122,61,125,46,ink);b(126,62,119,34,wheat);b(130,69,114,33,ivory);
      b(156,51,90,52,plum);b(158,52,86,48,red);
      for(let j=0;j<3;j++)for(let n=0;n<5;n++){const x=161+n*16,y=55+j*14;b(x,y,13,11,(n+j)%2?peach:ivory);b(x+5,y+3,4,5,(n+j)%2?ivory:peach)}
      l(158,94,244,94,gold,2);l(127,61,158,52,ink,2);l(127,62,158,53,pink,2);
      d(136,114,29,5,brown);
      for(let j=0;j<2;j++){const x=125+j*19;d(x,112,8,10,navy);d(x,111,6,8,sky);b(x-7,103,15,9,blue);b(x-4,106,9,2,ivory)}
      b(202,106,34,21,ink);b(203,107,32,19,clay);b(203,112,32,2,brown);b(209,108,4,17,gold);b(226,108,4,17,gold);bow(g,219,110,ribbon,true);
    }
  }
  function draw(c){
    const [kind,arg,j]=c.dataset.mov.split('/'),n=Number(arg);
    if(kind==='lid')return pockets(art(c,248,132),n);
    if(kind==='scene')return room(art(c,248,132),n,j==='1');
    if(kind==='reverse')return reverse(art(c,248,132),n);
    if(kind==='ribbon'){
      const g=art(c,36,30);g.box(0,0,36,30,ivory);bow(g,17,13,n);return;
    }
    if(kind==='piece')return item(art(c,pieces[n][1]*tile,pieces[n][2]*tile),n,0,0);
    const s=read();
    plan(art(c,W,H),kind==='record'&&s.done?s.saved[0].boxes:s.boxes);
  }

  // 箱底为四列三行。位置取左上格，朝向 1 表示转九十度。
  const int=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max;
  const ix=(v,max,fallback=0)=>int(v,max)?v:fallback;
  const fresh=()=>pieces.map(()=>null);
  const copy=boxes=>boxes.map(v=>v?v.slice():null);
  const cellName=k=>'甲乙丙丁'[k%4]+(1+Math.floor(k/4));
  function cells(i,k,r){
    const [w,h]=size(i,r);
    if(!int(k,11)||k%4+w>4||Math.floor(k/4)+h>3)return [];
    const result=[];
    for(let y=0;y<h;y++)for(let x=0;x<w;x++)result.push(k+x+4*y);
    return result;
  }
  function board(boxes,skip=-1){
    const map=Array(12).fill(-1);
    boxes.forEach((v,i)=>{if(v&&i!==skip)for(const k of cells(i,...v))map[k]=i});
    return map;
  }
  function tidy(items){
    const out=fresh(),occupied=Array(12).fill(false);
    if(!Array.isArray(items))return out;
    for(let i=0;i<6;i++){
      const v=items[i];
      if(!Array.isArray(v)||!int(v[0],11)||!int(v[1],1))continue;
      const r=pieces[i][1]===pieces[i][2]?0:v[1],area=cells(i,v[0],r);
      if(!area.length||area.some(k=>occupied[k]))continue;
      out[i]=[v[0],r];area.forEach(k=>occupied[k]=true);
    }
    return out;
  }
  const complete=boxes=>!boxes[5]&&boxes.slice(0,5).every(Boolean);
  const suited=s=>s.tags[0]===0&&s.tags[1]===1;
  function read(){
    const x=S.tasks.mov||{},saved=[];
    if(Array.isArray(x.saved))for(const raw of x.saved.slice(0,3)){
      if(!raw||!int(raw.bow,2)||saved.some(t=>t.bow===raw.bow))continue;
      const boxes=tidy(raw.boxes);
      if(complete(boxes))saved.push({boxes,bow:raw.bow,day:Q.recordedDay(raw.day)});
    }
    const history=Array.isArray(x.history)?x.history.slice(-16).map(tidy):[];
    return {tags:[0,1].map(i=>ix(x.tags?.[i],1,-1)),bow:ix(x.bow,2,-1),boxes:tidy(x.boxes),load:ix(x.load,1,-1),
      pick:ix(x.pick,5),turn:pieces.map((p,i)=>p[1]===p[2]?0:ix(x.turn?.[i],1)),cursor:ix(x.cursor,11),
      lid:x.lid===true,old:x.old===true,back:x.back===true,history,saved,done:saved.length>0};
  }
  // 保留已经放下的东西求剩余摆法。只在玩家主动找人帮忙时提示下一步。
  function fit(boxes){
    if(boxes[5])return null;
    const taken=board(boxes),out=copy(boxes);
    function pack(i){
      if(i===5)return true;
      if(out[i])return pack(i+1);
      for(let r=0;r<=(i>0&&i<4?1:0);r++)for(let k=0;k<12;k++){
        const area=cells(i,k,r);
        if(!area.length||area.some(q=>taken[q]>=0))continue;
        out[i]=[k,r];for(const q of area)taken[q]=i;
        if(pack(i+1))return true;
        out[i]=null;for(const q of area)taken[q]=-1;
      }
      return false;
    }
    return pack(0)?out:null;
  }
  // 最多五件。逐次多取出一件试摆，先给保留原位最多的方案。
  function unjam(boxes){
    const packed=boxes.flatMap((v,i)=>v?[i]:[]);
    for(let need=1;need<=packed.length;need++){
      for(let mask=1;mask<1<<packed.length;mask++){
        const take=packed.filter((_,j)=>mask&(1<<j));
        if(take.length!==need)continue;
        const rest=boxes.slice();take.forEach(i=>rest[i]=null);
        if(fit(rest))return take;
      }
    }
    return [];
  }
  function hint(s){
    if(s.boxes[5])return {i:5,msg:'小姑娘还想照镜子。先取出圆镜，再替它挑根长绳。'};
    if(complete(s.boxes))return {msg:'正好塞满。看看箱签和镜绳，再选把箱子搁在车上的什么地方。'};
    const out=fit(s.boxes);
    if(!out){
      const take=unjam(s.boxes);
      return {i:take[0],msg:'空隙拼不到一块儿。'+(take.length>1?'得挪'+take.length+'件。':'挪一件就成。')+
        '先把'+pieces[take[0]][0]+'取出来，别的先别动。'};
    }
    const i=s.boxes.findIndex(v=>!v),[k,r]=out[i];
    return {i,k,r,msg:'试试把'+pieces[i][0]+(i>0&&i<4?(r?'竖':'横')+'放，':'放下，')+'左上角对准'+cellName(k)+'。'};
  }

  const rows=(...parts)=>'<div class="movRows">'+parts.join('')+'</div>';
  const key=(kind,title,v='',selected=null,style='movBtn',extra='')=>
    '<button type="button" class="'+style+'" data-act="mov'+kind+'" data-val="'+Q.esc(v)+'" '+
    (selected==null?'':'aria-pressed="'+selected+'" ')+extra+'>'+title+'</button>';
  const artTag=(kind,txt,w=248,h=132)=>'<canvas width="'+w+'" height="'+h+'" data-mov="'+kind+'" role="img" aria-label="'+Q.esc(txt)+'"></canvas>';
  const goCase=()=>a('movCase','打开乙三，替街坊收拾行李');
  const scene=(i,old)=>artTag('scene/'+i+'/'+Number(old),old?'楼梯拐角，小姑娘在挂着'+cords[i]+'的圆镜前试发卡':'新屋窗前摆着闹钟和一对茶盒，拖鞋放在方被边');
  function picture(s){
    const open=s.lid||S.guest;
    const title=open?'房子门下少一针，手掌边少根大拇指':'栗色箱盖朝上，左边是房子，右边是手掌';
    return '<section class="movBox movPhoto">'+artTag('lid/'+Number(open),title)+
      '<div>'+title+'。</div>'+rows(S.guest?'':key('Lid',open?'翻回整只箱盖':'翻到袋口近照','',open),a('movTags','两张签后来落到哪儿了'),goCase())+'</section>';
  }
  const sourceNotes=[
    ['2018　调羹','movKitchen-6','听雨檐怎么说','旧楼的灶还没凉。雨檐说，它压根没上车。'],
    ['2021　图钉','movMug-6','读重楼搬家的那条','重楼当时还要用。后来那半盒装在棋桌上的搪瓷缸里。']
  ];
  function labels(s){
    return '<div class="movLabels"><b>箱盖 · 两张「留」字签</b><div class="movTickets">'+sourceNotes.map(([title,to,label],i)=>{
      const n=s.tags[i];
      return '<div class="movSlip"><div><b>'+title+'</b>　'+a(to,label)+'</div>'+
        rows(key('Tag','小屋 · 留原处',2*i,n===0),key('Tag','手掌 · 留身边',2*i+1,n===1))+
        (n<0?'':'<small'+(n===i?' class="movFiled"':'')+'>'+(n===i?['✓ 留给下家用。','✓ 装进搪瓷缸。'][i]:sourceNotes[i][3])+'</small>')+'</div>';
    }).join('')+'</div></div>';
  }
  function slips(s){
    return '<div class="movBox">'+(S.guest?artTag('lid/0','乙三的箱盖上有两只小袋'):labels(s))+
      rows(a('winCall-3','电台那晚的回信'),a('ponyBoard-2','搪瓷缸里装的东西'),goCase())+'</div>';
  }
  const describe=v=>v?'已放在'+cellName(v[0]):'还在外面';
  const count=s=>board(s.boxes).filter(v=>v>=0).length;
  const mark=s=>'<span>箱底　'+count(s)+' / 12 格</span>';
  const sidebar=(s,i)=>{
    const [w,h]=size(i,s.turn[i]),title=pieces[i][0],checked=s.pick===i;
    return key('Pick',artTag('piece/'+i,title,pieces[i][1]*tile,pieces[i][2]*tile)+'<b>'+title+'</b>　'+w+'×'+h+
      '<small>'+(s.boxes[i]?'✓ '+cellName(s.boxes[i][0]):checked?'手里':'')+'</small>',i,checked,'movItem','aria-label="选'+title+'，'+w+'列'+h+'行，'+describe(s.boxes[i])+'"');
  };
  function choices(s){
    const i=s.pick,[w,h]=size(i,s.turn[i]);
    return '<div class="movTray"><div class="movItems" role="group" aria-label="楼上的六件行李">'+pieces.map((_,n)=>sidebar(s,n)).join('')+
      '</div><div class="movNote"><b>手里　'+pieces[i][0]+'　'+w+'×'+h+'</b>　'+pieces[i][3]+'</div>'+
      rows(key('Turn','转九十度'),key('Lift','取出这件'),key('Help','请师傅搭把手'))+'</div>';
  }
  function grid(s){
    const map=board(s.boxes);
    return '<div class="movBag"><div class="movRim"><div class="movCells" role="group" aria-label="四列三行的行李箱">'+
      artTag('plan','箱底已经放了'+count(s)+'格。',W,H)+map.map((t,k)=>{
        const name=cellName(k)+'，'+(t===-1?'空格':pieces[t][0]);
        return key('Cell','<span>'+cellName(k)+'</span>',k,null,'movCell'+(t!==-1?' movFilled':''),
          'aria-label="'+name+'" title="'+name+'" tabindex="'+(k===s.cursor?0:-1)+'"');
      }).join('')+'</div></div>'+
      rows(key('Undo','撤回一步'),key('Clear','取空箱底'))+'</div>';
  }
  function destination(s){
    return '<div class="movSend">'+
      '<div><b>楼梯拐角　／　留一面镜子</b>'+
      rows(...cords.map((v,i)=>key('Bow',artTag('ribbon/'+i,v,36,30)+v,i,s.bow===i,'movBtn movRibbon')))+
      '<small>三根绳都够长。每根各存一张装箱图，改用同一根就换掉旧图。</small></div>'+
      '<div><b>进新家先开这只箱子</b>'+rows(key('Load','压在车里头',0,s.load===0),key('Load','放在车尾',1,s.load===1))+
      rows(key('Go','合箱，送去新家','',null,'primary'),s.done?a('movHouse','看上一次收货'):'')+'</div></div>';
  }
  function work(s){
    if(S.guest)return '<section class="movBox movPhoto">'+artTag('lid/0','旧式行李箱，左袋绣着小屋，右袋绣着手掌')+
      rows(a('movTags','翻两张旧签'),a('movSteps','小镜子挂在哪儿'),a('movHouse','去新家看看'))+'</section>';
    const filled=complete(s.boxes),tagsDone=suited(s);
    const message=!filled?'选行李，再点箱内左上格。带五件，留一件。':
      !tagsDone?'五件到齐。箱盖那两张旧签，各该塞进哪只袋子？':'五件到齐。给镜子挑根长绳，再看看怎么装车。';
    return '<section class="movBox movWork"><div class="movHead"><b>两头忙　／　乙三</b>'+mark(s)+'</div>'+
      '<div class="movHint" role="status">'+message+'</div>'+
      '<div class="movPack">'+choices(s)+grid(s)+'</div>'+
      '<details class="movKeys" data-expand="mov/keys" '+(here().open?.includes('mov/keys')?'open':'')+'><summary>装箱单和按键</summary>'+
      '<p>方被、挂历、茶盒、拖鞋和闹钟各一。点已放物件的左上格取出，挪位时选它再点新的左上格。</p>'+
      '<p>方向键移格，回车放下，R 转向，退格键取出。</p></details>'+
      labels(s)+destination(s)+rows(a('movTags','两张借箱签'),a('movSteps-5','给楼里的小姑娘留什么'),a('movKitchen','上回怎么挨了顿骂'))+'</section>';
  }
  const welcome=[
    '结上有几道小格子。她用手比了比，把发卡别在第二格那么高，朝镜子里使劲点了两下头。',
    '姑娘把绳上那些小点当成雨点了。她捂着脑袋往下跑，跑到镜子前又慢慢走，说这儿有屋檐。',
    '绳穗子落在额头上，她仰起脸问，楼上的姐姐是怎么知道我少一撮刘海的？'
  ];
  function house(s){
    if(!s.done)return rows(goCase(),a('movSteps','先看看旧屋里落下了什么'));
    const trip=s.saved[0],which=trip.bow;
    const details=pieces.slice(0,5).map(([label],i)=>label+'在'+cellName(trip.boxes[i][0])).join('、');
    const old=s.old,back=old&&s.back,lead=old?'旧屋　／　楼梯拐角的窗下':'新家　／　花纸绳的第一晚';
    const now='拖鞋就在'+cellName(trip.boxes[3][0])+'，半层台穿着它去挂日历。松开红茶盒，里头真是茶，绿盒里倒有一粒纽扣已经自己翻到盖上了。';
    return '<section class="movBox movHouse"><div class="movHead"><b>'+lead+'</b><span>搬家留影　2023.08.17</span></div>'+
      '<div class="movView">'+(back?artTag('reverse/'+which,'镜背留下三行日期，旁边压着一条旧绿绳'):scene(which,old))+
      '<div><b>'+(back?'镜背　·　纸绳底下有字':old?'楼里来信　·　发卡选好了':'花纸绳　·　东西全收到了')+'</b><div>'+
      (back?'二〇〇九年六月二十六日挂上，二〇一三年三月十日换第三根绳。最下面新添了一行，二〇二三年八月十七日，发卡歪了，重来。':
        old?welcome[which]:now)+'</div>'+
      (S.guest?scene(which,!old):rows(key('Side','旧屋楼梯',1,old),key('Side','新家床边',0,!old),
        old?key('Back',back?'翻回镜面':'看看镜背','',back):''))+(back?a('movTie-3','去看当年换下来的绳结'):'')+'</div></div>'+
      '<div class="movLog">'+artTag('record',details,W,H)+'<div><b>装箱存根　／　'+cords[which]+'　'+Q.postDate(trip.day)+'</b><div>'+details+'。</div>'+
      (S.guest?'':rows(...s.saved.map((t,i)=>key('Recall',cords[t.bow],i,i===0)),key('Edit','照这只箱子再挪一趟')))+'</div></div>'+
      rows(a('movTags','送回两张旧签'),a('winCall-3','调羹那条留言'),a('ponyBoard-2','重楼的搪瓷缸'),a('movTie','回去照一面小镜子'))+'</section>';
  }
  function answer(id,s){
    if(!s.done)return '';
    const cord=s.saved[0].bow,text={
      'winCall-3':'雨檐　「那张纸夹回小屋那边了。我妈说，写张纸图个省心。这么多年，倒是拆过箱子的几位比她还挂心。」',
      'ponyBoard-2':'重楼　「袋口那张签是我的。我还想把身边那只搪瓷缸腾出来喝豆浆，找来找去，只差个空盒子装我这半盒图钉。」',
      movTie:'花纸绳　「'+welcome[cord]+'」',
      movSteps:'花纸绳　「用了'+cords[cord]+'。我自己再下楼照时，蹲了一下，看见镜子背后还有一根更早以前的纸绳。」',
      movVan:'半层台　「冬瓜那一截，我在本子上添了面镜子。下次走到这儿，先替抱柜的人看看后头。」',
      movTags:'帆布扣　「左边的小屋收调羹，右边的手掌收图钉。两张签都缝上一截纸耳朵，往后不用拆里子了。」'
    }[id];
    return '<div class="movBox movAnswer">'+scene(cord,id!=='ponyBoard-2')+
      '<div><small>乙三收箱后　／　'+Q.postDate(s.saved[0].day)+'</small><div>'+text+'</div>'+a('movHouse','看看两头都留下了什么')+'</div></div>';
  }

  function notice(msg){
    const tip=paper.querySelector('.movHint');
    if(!tip)return;
    tip.textContent=msg;
    const r=tip.getBoundingClientRect(),p=paper.getBoundingClientRect();
    if(r.top>p.bottom||r.bottom<p.top)notify(msg);
  }
  function focus(k,n,show){
    const el=paper.querySelector('[data-act="mov'+k+'"][data-val="'+n+'"]');
    if(!el)return;
    el.focus({preventScroll:true});
    if(show)el.scrollIntoView({block:'nearest',inline:'nearest'});
  }
  function checkpoint(s){
    s.history.push(copy(s.boxes));
    if(s.history.length>16)s.history.shift();
  }
  function lift(s,i){
    if(!s.boxes[i])return pieces[i][0]+'还在外面。';
    checkpoint(s);
    s.pick=i;s.cursor=s.boxes[i][0];s.turn[i]=s.boxes[i][1];s.boxes[i]=null;
    return '取出'+pieces[i][0]+'。选新的左上格就能放回箱里。';
  }
  function turn(s){
    const i=s.pick;
    if(pieces[i][1]===pieces[i][2])return pieces[i][0]+'是正方的，转过来还是一样大。';
    s.turn[i]=1-s.turn[i];
    return pieces[i][0]+'改成'+(s.turn[i]?'竖':'横')+'放。点左上格确认。';
  }
  function put(s,n){
    const i=s.pick,r=s.turn[i],old=board(s.boxes)[n],area=cells(i,n,r);
    s.cursor=n;
    if(old>=0&&(old!==i||(s.boxes[i][0]===n&&s.boxes[i][1]===r)))return lift(s,old);
    if(!area.length)return pieces[i][0]+'伸到箱子外了。往左上挪，长的也能转个向。';
    const occupied=board(s.boxes,i),other=area.find(k=>occupied[k]!==-1);
    if(other!==undefined)return '会压住'+cellName(other)+'的'+pieces[occupied[other]][0]+'。原样没动，换一格试试。';
    checkpoint(s);s.boxes[i]=[n,r];
    const next=s.boxes.findIndex((it,k)=>k<5&&!it);
    if(next!==-1)s.pick=next;
    if(i===5)return '圆镜放进去了。还有个梳头发的小姑娘在半层等着呢。';
    if(complete(s.boxes))return '五件刚好。镜子留下来，给它换根长绳。';
    if(count(s)===12)return '塞满了。看看早上约好留给邻居的东西进箱了没有。';
    return pieces[i][0]+'放在'+cellName(n)+'。下一件，'+pieces[s.pick][0]+'。';
  }
  function action(keyName,v,button){
    if(!keyName.startsWith('mov'))return false;
    if(S.guest)return true;
    const id=here().id,k=keyName.slice(3),n=Number(v),s=read(),active=button===document.activeElement;
    let msg='',target=k,value=v,show=false;
    const point=(item,num='')=>{target=item;value=num;show=true};
    if(k==='Lid'&&id==='movLid')s.lid=!s.lid;
    else if(k==='Tag'&&['movTags','movCase'].includes(id)&&int(n,3)){
      const i=Math.floor(n/2);s.tags[i]=n%2;
      msg=suited(s)?'两张旧签各归各的口袋。':s.tags[i]!==i?sourceNotes[i][3]:'这张放好了。另一张也看看。';
    }else if(id==='movHouse'&&s.done){
      if(k==='Recall'&&int(n,s.saved.length-1)){
        s.saved.unshift(...s.saved.splice(n,1));value=0;
      }else if(k==='Side'&&int(n,1)){s.old=!!n;s.back=false}
      else if(k==='Back'&&s.old)s.back=!s.back;
      else if(k==='Edit'){
        checkpoint(s);s.boxes=copy(s.saved[0].boxes);s.bow=s.saved[0].bow;
        s.turn=s.boxes.map(p=>p?p[1]:0);s.tags=[0,1];s.load=1;s.pick=0;
        S.tasks.mov=s;persist();go('movCase');return true;
      }else return true;
    }else if(id!=='movCase')return true;
    else if(k==='Pick'&&int(n,5)){
      s.pick=n;msg=pieces[n][0]+'　'+pieces[n][3];
    }else if(k==='Turn')msg=turn(s);
    else if(k==='Lift')msg=lift(s,s.pick);
    else if(k==='Cell'&&int(n,11)){
      msg=put(s,n);s.cursor=n;
    }else if(k==='Clear'){
      if(count(s)){checkpoint(s);s.boxes=fresh();s.turn=pieces.map(()=>0);s.cursor=0;s.pick=0}
      msg='箱底已空。两张旧签、选过的绳子和存根都在。';
    }else if(k==='Undo'){
      const past=s.history.pop();
      if(!past)msg='还没有挪过东西。';
      else{
        const i=past.findIndex((entry,k)=>entry?.[0]!==s.boxes[k]?.[0]||entry?.[1]!==s.boxes[k]?.[1]);
        if(i>=0)s.pick=i;
        s.boxes=past;s.turn=s.boxes.map((it,n)=>it?it[1]:s.turn[n]);msg='回到刚才的摆法。';
      }
    }else if(k==='Help'){
      const info=hint(s);msg=info.msg;
      if(info.i!==undefined){
        s.pick=info.i;
        if(info.k!==undefined){s.cursor=info.k;s.turn[info.i]=info.r;point('Cell',info.k)}
        else point('Lift');
      }
    }else if(k==='Bow'&&int(n,2)){s.bow=n;msg='小镜子换好了'+cords[n]+'。'}
    else if(k==='Load'&&int(n,1)){s.load=n;msg=n?'刚好够得着，一开车门先拿。':'最里头？还记得哪趟为了拿小箱子翻过一车行李？'}
    else if(k==='Go'){
      if(!suited(s)){
        const first=s.tags[0]!==0;
        msg=first?'调羹那张放哪个袋？看看雨檐在借用单上的话。':'重楼还要拿图钉钉东西。图钉跟着谁？';
        point('Tag',first?0:2);
      }else if(s.boxes[5]){
        msg='小圆镜得留在楼梯拐弯处。已经替你选好它，点「取出这件」。';s.pick=5;point('Lift');
      }else if(!complete(s.boxes)){
        const n=s.boxes.findIndex(t=>!t);s.pick=n;
        msg=pieces[n][0]+'还没装。挤不下的话，请师傅搭把手。';point('Pick',n);
      }else if(s.bow===-1){
        msg='镜子挂得太高。挑一根长绳，让她照得着。';point('Bow',0);
      }else if(s.load!==1){
        msg=s.load===0?'搬进新家头一件就要拿这只箱。压在里面，得先卸完一车东西。':'新家等着这只箱子。选好搁在车上的位置再走。';point('Load',0);
      }else{
        s.saved=[{boxes:copy(s.boxes),bow:s.bow,day:Q.playerDay()},...s.saved.filter(it=>it.bow!==s.bow)];
        s.done=true;s.old=false;s.back=false;
        S.tasks.mov=s;persist();go('movHouse');notify('新家收到了，半层楼也来了消息。');return true;
      }
    }else return true;
    S.tasks.mov=s;refresh();
    if(active||show)focus(target,value,show);
    if(msg)notice(msg);
    return true;
  }
  function over(el,button,s){
    for(const cell of el.querySelectorAll('.movCell'))cell.classList.remove('movMark','movBlock');
    if(!button)return;
    const n=Number(button.dataset.val),i=s.pick,rot=s.turn[i],map=board(s.boxes);
    if(map[n]>=0&&(map[n]!==i||(s.boxes[i][0]===n&&s.boxes[i][1]===rot))){
      for(const cell of el.querySelectorAll('.movCell'))if(map[+cell.dataset.val]===map[n])cell.classList.add('movMark');
      return;
    }
    const area=cells(i,n,rot),bad=!area.length||area.some(j=>map[j]>=0&&map[j]!==i);
    for(const j of area.length?area:[n])el.querySelector('[data-val="'+j+'"]')?.classList.add(bad?'movBlock':'movMark');
  }
  function move(e){
    if(S.guest||e.altKey||e.ctrlKey||e.metaKey)return;
    const active=e.target.closest('button.movCell');if(!active)return;
    const n=Number(active.dataset.val),s=read();
    if(['r','R','Backspace','Delete'].includes(e.key)){
      e.preventDefault();s.cursor=n;
      let msg;
      if(e.key==='r'||e.key==='R')msg=turn(s);
      else{
        const i=board(s.boxes)[n];
        msg=i<0?'这格空着。':lift(s,i);
      }
      s.cursor=n;S.tasks.mov=s;refresh();focus('Cell',n);notice(msg);return;
    }
    const index={ArrowLeft:n%4?n-1:n,ArrowRight:n%4<3?n+1:n,ArrowUp:n>=4?n-4:n,ArrowDown:n<8?n+4:n,Home:0,End:11}[e.key];
    if(index===undefined)return;
    e.preventDefault();
    const next=e.currentTarget.querySelector('[data-val="'+index+'"]');
    active.tabIndex=-1;next.tabIndex=0;next.focus();
  }
  Q.echoPlace('花纸绳',t=>t.mov?.done,'winCall-3','乙三还回来了，雨檐替妈妈来收箱签');
  Q.modules.push({
    block(r){
      switch(r.id){
        case 'movLid':return picture(read());
        case 'movTags':return slips(read())+answer(r.id,read());
        case 'movCase':return work(read());
        case 'movHouse':return house(read());
        case 'winCall-3':case 'ponyBoard-2':case 'movTie':case 'movSteps':case 'movVan':return answer(r.id,read());
        default:return '';
      }
    },action,
    hydrate(el){
      for(const c of el.querySelectorAll('canvas[data-mov]'))draw(c);
      const cells=el.querySelector('.movCells');
      if(!cells||S.guest)return;
      const s=read(),preview=e=>over(cells,e.target.closest('.movCell'),s);
      cells.addEventListener('keydown',move);
      cells.addEventListener('focusin',preview);
      cells.addEventListener('pointerover',preview);
      cells.addEventListener('pointerleave',()=>over(cells,null,s));
      cells.addEventListener('focusout',()=>over(cells,null,s));
    }
  });
})();
