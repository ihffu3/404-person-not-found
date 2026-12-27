(() => {
  'use strict';
  function sheet(id,site,title,author,date,text,options){
    Q.page(id,site,title,author,date,text,options);
    return (name,at,line,links=[])=>Q.reply(id,name||author,at,line,{links});
  }
  const notice=sheet('busNotice','room','桥字底下夹着的公交改道通知','三块五','2018-03-11 13:32',
    '词典里一共掉出十三张。别处陆续恢复了，唯独纸坊桥这张，背面给我画了个大圈。明晚起九点以后去月牙里，十六路坐到桥西得下车。',
    {board:'市民寄存',tags:'公交改道 公交车 公车 改道通知 公交改线 词典 字典 桥字 纸坊桥 纸房桥 16路 十六路 28路 二十八路 末班公交 换乘',
      detail:'2018 年 3 月 12 日起，纸坊桥夜间养护，二十一点起两岸分段发车。十六路在纸坊桥西收车，二十八路从桥东接续。桥面不通车，行人可走上游带顶的木廊。白天十六路仍开往月牙里。',
      links:[['hutcoin-4','旧摊子退掉那天'],['busPass','帮我压平通知的小伙子']]});
  notice('天蓝票根','2018-03-11 13:48','你夹着的那张蓝字站牌能借我吗？上头还有直达末班的钟点，我拿书压一宿就平了。');
  notice('','2018-03-11 13:52','借你。朝里翻，那张纸一面旧一面新，别把酱油印当成我的圈。');
  notice('卷边地图','2018-03-12 21:54','走过了。上游那条有顶，桥西牌到桥东牌四分钟。下游石桥那边绕得远，我走了九分钟。');
  notice('路由表','2018-03-12 22:13','怪不得刚才下课看车头只剩桥西两个字，师傅把后面那块牌子搁座下了。');
  notice('三块五','2019-02-24 09:56','今天有人跟我讲，十六路早上还过桥。我说好啊，人也把我那张通告翻过来看了。',[['busGlass','早上的车窗怎么多了一层']]);
  notice('天蓝票根','2020-12-16 22:40','养护完还是分段走。新告示加了行小字，夜里保留两岸接续。蓝站牌底下那片漆已经晒白啦。');
  notice('卷边地图','2022-09-16 18:41','又去走过两趟。离开站台就掐表，脚程跟四年前差不多。接车那头，两边都换了钟点。',[['busRide','照九月的新时刻走一趟']]);

  const glass=sheet('busGlass','pic','十六路早班车，今天有两层窗','骑楼燕','2019-02-24 09:21',
    '前座有个人抱着一扇花窗。树枝在玻璃缝里一截一截地闪，我想着要是在每一格里各画一条腿，车一开，岂不就能跑起来了。回去凭记性剪了个框。',
    {board:'随车小照',tags:'公交 16路 车窗 花窗 抱窗 早班车 纸坊桥 月牙里 六格 骑楼燕',links:[['imprPane','原来是斜口刀搬家'],['busNotice','白天还能过桥吗'],['busSwallow','拿剩的玻璃纸做点别的']]});
  glass('斜口刀','2019-02-24 09:39','坐你前头那位来认窗了。东西是连框端的，一松手你就得接住最角上那小块。');
  glass('纸飞机','2019-02-24 10:19','难怪车到拐角你们一起往右歪。我在照片里只看见窗，没看见抱窗人的两只胳膊。');
  glass('骑楼燕','2019-02-24 10:47','我剪的纸框，里头的相纸可没借来。怕他追到店里收我工钱。');
  glass('小齿轮','2019-02-25 12:32','你要画腿，店里换下来的卷帘给你留几片？拉起来一条缝也没有。');
  glass('','2019-02-25 12:44','放平点，我这回想画个会跑的。先给我找四条腿，别真给它安六条。');
  glass('斜口刀','2022-09-15 22:18','刚才有人问我那年抱的是不是一匹马。我几时给自家门窗钉上了蹄铁？',[['busNight','说看见马的那位']]);

  const night=sheet('busNight','forum','谁坐过末班公交，车窗外有匹马跟着跑','天蓝票根','2022-09-15 21:49',
    '夜校下课赶到桥头，换了二十八路。刚坐稳，窗外一匹红马，从晒纸街这头跟到那头。回来打听，白天一个人也没瞧见。借个靠窗的位子，明天谁再去看看？',
    {board:'本地茶馆',tags:'末班车 末班公交 末班公交车 最后一班公交 夜班公交 未班公交 末班公车 未班车 莫班车 公交车 纸坊桥 车窗外 红马 跑马 夜校 月牙里 晒纸街 28路',
     links:[['busRide','翻站牌 · 从夜校搭车'],['busGlass','几年前一扇会动的窗']]});
  night('路由表','2022-09-15 21:54','你们这期几点放？我下课总想把所有椅子推回桌底，次次晚走一班。');
  night('','2022-09-15 21:59','九点零五散，跑了两步，零七到夜校站。后头还有一班十六路，我没敢等。');
  night('卷边地图','2022-09-15 22:10','明天我来抄时刻。桥头两个站，路牌写的都只有半个桥名，光说在桥边换车很容易走错。');
  night('骑楼燕','2022-09-15 22:17','你坐右边吧？白天往店里瞧，运气好能看见它的脚尖。');
  night('小齿轮','2022-09-16 07:12','去的时候坐右边，回来得坐左边。我两趟都坐错了。左边也挺好，能看见河里的电线杆子。');
  night('三块五','2022-09-16 12:17','给你翻出四年前那张纸。以前从夜校回来我把词典当枕头，一觉睡醒就到家。现在可别睡过桥。',[['busNotice','词典里的改道通知']]);
  night('卷边地图','2022-09-16 18:49','站牌抄完，两头都能试。先看你换的那一班几点走，再回头挑上车那趟。',[['busRide','两岸的末班车时刻表']]);
  night('骑楼燕','2022-09-16 21:51','今晚上我守在街边把六家都拍了一遍。第二家关得晚，马尾巴差点留在人家店里。',[['busRoll','下车以后看六扇门']]);
  night('','2022-09-17 07:11','谢谢昨晚一路帮着挑座的各位。手上那张票我多打了两个孔，拿回去对着灯看，眼睛会亮。',[['busPass','票夹里是哪两只眼睛']]);

  const ride=sheet('busRide','room','公交时刻表 · 过纸坊桥赶末班车','卷边地图','2022-09-16 18:32',
    '九月十六日抄的双向站牌。两边的末班车各走各的钟，桥上要留点脚程。黄纸背面夹着旧线路，别光看十六路车头那行字。',
    {board:'街坊出行',tags:'公交时刻表 往返公交 双程公交票 公交来回 末班公交往返 公交车时刻表 公交时间表 公共汽车 末班车 末班车时刻 末班车时间 末班公交 公交末班车 末班换乘 未班车 公交换乘 公交转乘 公交站牌 站台 换成 纸坊桥 纸房桥 16路 28路 末班時刻',
     detail:'夜校往月牙里　十六路夜校站 21:10、21:18，九分钟到纸坊桥西。二十八路桥东末班 21:25，十一分钟到月牙里。\n月牙里往夜校　二十八路月牙里站 21:02、21:12，十一分钟到纸坊桥东。十六路桥西末班 21:20，九分钟到夜校。\n两侧站牌之间，木廊步行四分钟，石桥步行九分钟。单程不售回程票。',
     links:[['busNight','车上那位想找什么'],['busNotice','旧报摊留下来的那张纸']]});
  ride('天蓝票根','2022-09-16 18:48','你把回去那趟也抄了？我有一回去取落在夜校的速写本，走到桥头才发觉两头不一样。');
  ride('卷边地图','2022-09-16 19:06','抄啦。夜校那边的牌装低了，小孩儿伸手够得着，东西两边的小点他都替我念了。');
  ride('骑楼燕','2022-09-16 20:17','纸坊桥东往月牙里，靠店铺的那边在右手。到了晒纸街先别急着下，还有半条街。');
  ride('路由表','2022-09-16 20:35','木廊顶上有一长条透亮的瓦，下雨我走那儿，能瞧见每一滴落在哪个格子里。');
  ride('小齿轮','2022-09-16 21:51','十六路最后开到桥西的那辆，司机把车开回场里了。别拿到站那列当它掉头回来的钟点。');
  ride('','2022-09-17 07:35','我把两段车程各做了个小窗。坐到头有位老乘客来送票，你留意他那把小钳子。',[['busPass','就是这位']]);

  const roll=sheet('busRoll','pic','晒纸街打烊以后 · 六扇卷帘','骑楼燕','2022-09-16 21:43',
    '傍晚五点来，能买到糖炒栗子、两只鞋垫，或者一大张很便宜的红纸。九点半再来，这条街就只卖马了。小齿轮让我从街口开始，贴着墙走一趟。',
    {board:'街景连拍',tags:'晒纸街 红马 六扇门 卷帘门 卷闸门 跑马 车窗 关门 打烊 末班车 夜景',
     links:[['busCogs','隔壁修卷帘的'],['busRide','从车上再看一次'],['busGlass','当初照着谁的窗框画的']]});
  roll('小齿轮','2022-09-16 21:46','鞋垫那家少了半块漆，补的时候把尾巴翘高了一截。现在跑到这儿像在赶苍蝇。');
  roll('斜口刀','2022-09-16 21:54','这回我站在地上看，第一匹往前伸脚，第二匹把后腿收了，怎么到了最后一匹脚又着地？');
  roll('','2022-09-16 22:06','你得跟车一起走。第一天只画了一匹，隔壁问它往哪儿跑，我顺着他的手指又画了五家。');
  roll('三块五','2022-09-16 22:11','想起小时候拿词典角画蝌蚪，往下一翻，它就游到了词典外头。');
  roll('天蓝票根','2022-09-16 22:15','我剪了一排车票，给你们每家门口钉一张。最早拉闸的那位能不能把最靠边的灯多留一会儿？');
  roll('','2022-09-16 22:28','那盏是栗子店的。老板说行，自己在灯底下给孩子补围巾，等最后一辆经过再收针。');

  Q.people['天蓝票根']={id:'busPass',ico:'mail',sig:'一程夹一张，不折票角。',online:'踩着末班车的点到家',
    hobby:'捡车票，学着用小钳子打花样',friends:['三块五','卷边地图','小齿轮'],avatars:['2018 一本厚词典','2020 小月牙孔','2022 并排的两只眼睛']};
  const pass=sheet('busPass','home','蓝票收在铁皮铅笔盒里','天蓝票根','2018-03-11 14:01',
    '捡了个用不上的铅笔盒，刚好装十六路的旧票。下面有块乘法表，拿来压纸。今天借到一张老站牌，纸挺薄，得把最厚的书搬出来。',
    {skin:'pixel',tags:'天蓝票根 旧车票 打孔钳 乘车 铅笔盒 票夹 站牌',links:[['busNotice','三块五的书里掉出来的']]});
  pass('三块五','2018-03-11 14:09','借你那张站牌归站里，上次从玻璃背面换下来给我的。压平了还我，给你照样描一张。');
  pass('','2019-02-24 12:01','今天一张小票上打了两个孔。我问售票阿姨怎么回事，她抬起钳子来，给我看钳口夹着的芝麻。');
  pass('','2020-04-01 21:58','修鞋摊淘来一把旧孔钳，圆的。半个压在纸外，夹起来就成了小月牙。');
  pass('小齿轮','2020-04-02 07:40','我去帮你磨一下口子。你拍照给我看那个洞，边上还拖着一条长尾巴。');
  pass('','2021-11-20 21:38','到夜校补速写，老师让我们先画自己最熟的东西。我画了十二张票，手腕一点也没动。');
  pass('','2022-09-16 22:32','想刻两只眼睛，找个晚上跟我一起坐车的人送出去。去程一只，回程一只。',[['busRide','肯不肯跟我坐两趟']]);

  Q.people['骑楼燕']={id:'busSwallow',ico:'image',sig:'玻璃纸要贴在看得见光的地方。',online:'店铺收了遮阳布以后',
    hobby:'给街坊画招牌，收集小店打烊时的样子',friends:['斜口刀','小齿轮','纸飞机'],avatars:['2018 青色玻璃纸','2019 空窗框','2022 一根红尾巴']};
  const bird=sheet('busSwallow','home','店面收起来也有张脸','骑楼燕','2018-08-25 20:49',
    '接了家小店做门头，画上两只眼睛。第二天去补眉毛，老板卷起遮阳布，一只眼睛跟上去睡了，另一只还在外头睁着。',
    {skin:'star',tags:'门头 招牌 骑楼燕 玻璃纸 卷帘门',links:[['hutding','教我写招牌的人']]});
  bird('照相丁','2018-08-25 21:05','来我这儿借根竹竿，开张的时候在下头挑一挑，眼睛看着精神些。');
  bird('','2019-02-24 10:05','早上在车里学会一招。拿张糖纸贴在靠右的格子上，整条街都成橘子味。',[['busGlass','我剪的空窗框']]);
  bird('','2020-04-01 22:19','拿那张空框去量晒纸街的店面，每扇门在里面正好占一格。第一格我画了一匹红马。');
  bird('小齿轮','2021-10-12 10:51','最后一间店的卷帘换好了。留一尺给锁眼啊，别让人每晚拿钥匙去戳马鼻子。');
  bird('','2022-09-16 22:36','最后一匹的眼睛是站台反过来的灯光。你走开一看，它闭上了。',[['busRoll','晚上六家都收了门']]);

  Q.people['小齿轮']={id:'busCogs',ico:'pc',sig:'卷到头，留一指宽。',online:'等街坊们把门放下来',hobby:'修卷帘，给旧零件换一只盒子',
    friends:['骑楼燕','天蓝票根','路由表'],avatars:['2018 一串小钥匙','2019 半根铝片','2022 栗子摊头的橘灯']};
  const cogs=sheet('busCogs','home','满手都是铝片味儿','小齿轮','2018-03-12 22:07',
    '老板叫我修门，进店修好了，出门看见人行廊桥亮了灯。站牌换一张，门外等车的人也换了一批，全往桥那头慢慢走。',
    {skin:'sea',tags:'小齿轮 卷帘 铝片 木廊 纸坊桥',links:[['busNotice','今天这趟车怎么走']]});
  cogs('卷边地图','2018-03-12 22:21','我在桥边画近路，谁跟你说慢慢走的？刚才有位大姐提起裙子，把我甩开一站地。');
  cogs('','2019-02-25 12:56','留下六块拆下来的帘片，擦洗完送到画招牌的那家。她倒好，拿纸先量起我两条腿。');
  cogs('骑楼燕','2019-02-25 13:15','站着不动可不成。麻烦你在巷子里跑一趟，让我看看鞋跟怎么抬。');
  cogs('','2020-04-03 18:29','给票根磨了钳口。现在咔嚓一声能掉下来个小圆片，我手里攒够一盒了。',[['busPass','你打这么多孔干吗']]);
  cogs('','2021-10-12 12:11','最后一家糖炒栗子也安上了门，老板送一斤栗子，我两只口袋分着装，没走出三步又都倒出来。烫！');
  cogs('','2022-09-16 22:20','栗子凉了。坐在路口等着车灯过去，马腿下头有一圈纸屑在转。',[['busRoll','我帮忙装的那六扇']]);

  (Q.more['hutcoin-4']??=[]).push(['busNotice','夹在「桥」字下的那张改道通知']);
  (Q.more.imprPane??=[]).push(['busGlass','同车后排，隔着花窗看十六路']);
  for(const id of ['busGlass','busRoll'])Q.covers[id]=()=>Q.coverCanvas('data-bus="'+id+'"',336,134);


  // 六扇卷帘上是六个步态，车里看时沿着街的顺序经过。
  const dark='#1a203e',brown='#723341',lamp='#ffcb75',cream='#fff1be',rose='#ce3b43';
  function horse(g,x,y,k,s=1){
    const {ctx,box,line,poly,dot,pt}=g;
    const pose=[
      [[-5,-1],[-9,1],[9,-2],[1,0]], [[-9,1],[-4,-3],[13,-6],[6,0]],
      [[-14,-4],[-6,0],[14,-6],[8,-2]], [[-12,-7],[-8,-6],[17,-1],[10,-4]],
      [[-12,-5],[-3,-4],[9,1],[6,-4]], [[-6,-2],[0,-2],[4,1],[-1,-2]]
    ][k%6];
    const bob=[0,-1,-2,-2,-1,0][k%6];
    ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(s,s);
    const light='#ed4646',shadow='#913143';
    for(const i of [0,2,1,3]){
      const left=i<2,px=left?-6:6,[dx,dy]=pose[i],joint=left?2:-1;
      const c=i%2?light:shadow;
      line(px,-9+bob,Math.round((px+dx)/2)+joint,-5+Math.round(dy*.5),c,2);
      line(Math.round((px+dx)/2)+joint,-5+Math.round(dy*.5),dx,dy,c,2);
      box(dx,dy+1,3,1,dark);
    }
    line(-7,-13+bob,-13,-15+bob,shadow,2);line(-13,-15+bob,-17,-12+bob,rose,2);line(-17,-12+bob,-19,-13+bob,rose);
    dot(0,-12+bob,9,4,light);dot(-6,-12+bob,4,4,light);
    poly(light,[3,-10+bob,7,-21+bob,12,-22+bob,16,-17+bob,14,-15+bob,10,-16+bob,8,-10+bob]);
    line(8,-21+bob,3,-15+bob,shadow,2);line(5,-19+bob,2,-17+bob,shadow,2);
    poly(shadow,[9,-21+bob,9,-25+bob,12,-21+bob]);pt(11,-20+bob,dark);pt(15,-17+bob,cream);
    box(-5,-15+bob,8,4,'#ffc649');box(-4,-15+bob,6,3,'#346379');pt(-2,-14+bob,cream);
    ctx.restore();
  }
  function doors(g,x,k){
    const {box,line,dot}=g;
    const shades=['#2b6385','#44776c','#4d5390','#b4665f','#356689','#276362'];
    const words=['糖','鞋','纸','伞','茶','栗'];
    box(x,45,56,61,dark);box(x+3,47,50,57,shades[k]);
    box(x+6,64,44,37,'#736681');box(x+7,65,42,36,'#f1cda8');
    for(let y=67;y<101;y+=4)line(x+7,y,x+48,y,'#d1a492');
    box(x+5,49,46,12,dark);box(x+7,51,42,8,shades[k]);
    const ctx=g.ctx;
    ctx.fillStyle=cream;ctx.font='bold 10px sans-serif';ctx.fillText(words[k],x+23,59);
    for(const u of [10,39]){
      box(x+u,54,7,1,lamp);box(x+u,56,7,1,lamp);
    }
    box(x+4,61,48,3,dark);box(x+5,61,45,1,'#e8b287');
    horse(g,x+28,95,k);
    dot(x+48,67,2,3,'#f7843b');box(x+47,65,2,4,cream);box(x+47,71,2,2,rose);
    box(x+5,102,46,1,'#ffaf65');
  }
  function sky(g,day){
    const {grad,dot,box,pt,star,line}=g;
    grad(0,89,...(day?['#62b2c8','#a2dcd9','#ffeabf']:['#1c1f53','#52477b','#c57583']));
    if(day){
      dot(262,31,13,13,'#fff4bd');
      for(let x of [55,110,220,312]){
        dot(x,26+x%9,24,4,'#fff4cf');dot(x-5,24+x%9,11,8,'#fff4cf');
      }
    }else{
      dot(257,29,12,12,'#ffefad');dot(261,25,11,11,'#342e66');
      for(let j=0;j<39;j++)pt((j*59)%336,6+(j*13)%37,j%3?'#ffe6b1':'#9bb2d1');
      star(75,18,cream,2);star(215,30,cream,2);
    }
    for(let i=0;i<26;i++){
      const x=i*13,h=14+i*11%23,y=83-h;
      box(x,y,12,h,day?'#95acba':i%2?'#37325f':'#343861');
      if(i%4===2)line(x+4,y,x+4,y-9,day?'#57738c':dark);
      for(let j=0;j<4;j++)for(let r=0;r<2;r++)if(i+j+r!==0&&(i+j*r)%4)box(x+2+r*5,y+4+j*6,3,2,day?'#d2decd':(i+j)%2?'#f5b86a':'#8981aa');
    }
  }
  function tree(g,x,y,day=false){
    const {box,line,dot}=g;
    const leaf=day?'#168470':'#184658';
    line(x,y,x-1,y-37,day?'#725345':'#22223e',5);
    line(x,y-19,x+16,y-38,dark,3);line(x+1,y-21,x-18,y-42,dark,2);
    for(let i=0;i<10;i++){
      const X=x-24+i*19%50,Y=y-40-(i*13)%21;
      dot(X,Y,15,11,dark);dot(X,Y-3,14,10,leaf);dot(X-2,Y-7,12,7,day?'#7dbd62':'#276562');
      box(X-7,Y-10,4,2,day?'#bfe075':'#3d8371');
    }
    box(x+2,y-18,2,17,day?'#d38e5d':'#826468');
  }
  function bridge(g,east,day=false){
    const {box,line,dot,wire,poly}=g;
    const oak=day?'#94644a':'#5c415a';
    box(0,76,336,32,day?'#4d9bac':'#203d65');
    for(let i=0;i<55;i++)box((71*i)%330,78+i*11%25,4+i%12,1,i%3?'#5485a0':lamp);
    for(let i=0;i<7;i++){
      const x=22+i*47;
      box(x,65,6,22,oak);box(x,68,3,19,day?'#e4b681':'#a36164');
      line(x,71,x+13,62,oak,2);line(x+4,71,x-7,62,oak,2);
      box(x+1,87,4,5,'#ce7568');
      for(let j=0;j<4;j++)box(x-6+j%2*4,78+5*j,8,1,lamp);
    }
    box(0,61,336,5,dark);box(0,60,336,2,'#f5bc76');
    for(let x=7;x<336;x+=18){
      box(x,43,3,18,oak);box(x+3,50,1,11,'#d87251');
      dot(x+8,48,3,4,rose);box(x+7,46,2,4,lamp);
    }
    box(0,40,336,5,dark);box(0,41,336,1,'#ba5560');
    for(let x=0;x<336;x+=8)box(x,44,6,2,oak);
    const t=east?247:91;
    box(t-12,27,24,16,oak);box(t-9,29,18,11,lamp);
    for(let i=-6;i<=6;i+=4)box(t+i,29,2,11,oak);
    poly(dark,[t-23,28,t-12,24,t,15,t+12,24,t+23,28]);box(t-21,27,43,2,'#994b5a');
    wire(0,15,t,24,8,dark);
    if(!day){
      box(0,97,336,4,'#343052');
      for(let x=8;x<336;x+=19)box(x,89,3,10,dark);
      box(0,89,336,2,'#76617a');
    }
    tree(g,east?42:284,105,day);
  }
  function school(g,side){
    const {box,dot,line,poly}=g;
    if(side){
      box(0,74,336,36,'#503959');
      for(let x=14;x<330;x+=40){
        box(x,79,26,22,dark);box(x+3,82,20,16,'#df9359');box(x+10,80,2,21,dark);
        box(x,79,26,3,'#b95d56');
      }
      tree(g,83,104);tree(g,264,104);
    }else{
      box(53,37,232,68,'#6c4261');box(48,33,242,6,dark);box(52,34,234,2,'#d49274');
      for(let x=62;x<279;x+=25)for(const y of [43,63,83]){
        box(x,y,18,15,dark);box(x+1,y+2,16,12,(x+y)%4?'#ffbc67':'#85768a');
        box(x+7,y+1,2,14,'#6c455c');box(x+1,y+3,16,2,'#fff3b5');
      }
      box(146,31,44,73,'#91515d');
      poly(dark,[137,34,168,17,199,34]);box(139,34,58,3,'#dda473');
      dot(168,47,10,10,dark);dot(168,47,8,8,cream);line(168,47,162,47,dark);line(168,47,170,41,dark);
      box(151,61,34,13,'#274258');g.ctx.fillStyle=cream;g.ctx.font='bold 10px sans-serif';g.ctx.fillText('夜 校',156,71);
      box(154,77,28,28,dark);box(157,78,22,25,'#e39252');box(167,78,2,25,dark);
      tree(g,36,105);tree(g,282,105);
    }
  }
  function endStop(g,moon){
    const {box,line,dot,poly}=g;
    box(0,70,336,34,'#443456');
    for(let x=4;x<335;x+=63){
      box(x,63,61,40,'#855460');box(x+4,66,53,37,dark);box(x+7,69,47,34,'#f68d5b');
      for(let i=0;i<4;i++)box(x+12+i*11,69,2,35,'#742f42');
      for(let j=0;j<7;j++)poly(j%2?'#f5c373':'#c34555',[x+j*9,61,x+j*9+9,61,x+j*9+11,74,x+j*9-2,74]);
      box(x,90,61,14,'#773954');box(x,90,61,2,lamp);
      dot(x+15,85,5,4,cream);dot(x+28,85,5,4,cream);dot(x+41,85,5,4,cream);
    }
    if(moon){
      box(130,37,76,27,dark);box(133,40,70,21,'#274258');
      dot(145,49,9,9,lamp);dot(148,47,8,8,'#274258');
      g.ctx.fillStyle=cream;g.ctx.font='bold 12px sans-serif';g.ctx.fillText('月牙里',158,54);
      for(const x of [120,214]){line(x,29,x,65,dark,2);dot(x,40,6,9,rose);box(x-2,34,5,12,'#ff8f5c');}
      tree(g,47,104);
    }else{
      for(const x of [11,83,168,253,334])tree(g,x,104);
    }
  }


  function river(g){
    const {box,line,dot,poly,wire}=g;
    box(0,74,336,37,'#213663');
    for(let i=0;i<65;i++)box(i*43%329,75+i*19%31,3+i%9,1,i%4?'#395879':'#ffb57b');
    poly(dark,[108,80,192,80,182,88,122,88]);box(124,70,52,11,dark);
    for(let i=0;i<7;i++)box(127+i*7,72,5,5,lamp);
    box(143,63,4,9,dark);dot(145,61,2,2,rose);
    for(let i=0;i<5;i++)box(131+i%2*5,88+i*3,35-i*4,1,'#fc946e');
    for(const x of [45,233,307]){
      box(x,29,4,57,dark);box(x-5,37,14,3,dark);box(x,86,3,12,'#413954');
      for(let j=0;j<4;j++)box(x-2+j%2*2,91+j*3,3,2,dark);
    }
    wire(0,39,45,38,5,dark);wire(45,36,233,36,13,dark);wire(233,37,307,37,5,dark);
  }
  function bridgeSteps(g,east){
    const {box,line,dot,poly}=g;
    river(g);
    const x=east?274:66;
    box(x-23,39,47,65,brown);box(x-19,42,39,62,'#986657');
    box(x-15,55,31,49,dark);box(x-13,57,27,46,'#ae724b');
    for(let k=0;k<5;k++)box(x-10+k*5,57,2,47,brown);
    poly(dark,[x-36,41,x-25,35,x,23,x+24,35,x+36,41]);
    box(x-36,40,73,2,'#e98b56');box(x-17,45,34,8,cream);
    g.ctx.fillStyle=dark;g.ctx.font='bold 8px sans-serif';
    g.ctx.fillText(east?'东 廊':'西 廊',x-11,52);
    for(const dx of [-23,23]){
      box(x+dx,41,1,13,dark);dot(x+dx,54,5,7,rose);
      box(x+dx-2,49,4,11,lamp);box(x+dx,60,1,6,'#f3885b');
    }
    for(let j=0;j<5;j++)box(x-20-j*2,94+j*2,40+j*4,2,j%2?dark:'#8a7c85');
    line(0,98,x-25,98,dark,3);line(x+26,98,336,98,dark,3);
    tree(g,east?31:289,104);
  }
  function lateShop(g,moon){
    const {box,line,dot,poly}=g;
    endStop(g,moon);
    if(moon){
      for(let x of [200,235]){
        dot(x,99,10,10,dark);dot(x,99,8,8,'#ac706a');
        line(x-5,94,x+5,104,cream);line(x-5,104,x+5,94,cream);
      }
      line(200,99,212,82,dark,2);line(214,87,234,87,dark,2);
      line(200,99,221,99,dark,2);line(212,82,222,99,dark,2);
      line(222,99,232,86,dark,2);line(235,99,230,80,dark,2);
      box(226,78,7,2,dark);box(207,80,10,3,dark);
    }else{
      box(88,95,47,9,dark);box(91,97,41,6,'#845245');box(89,92,47,3,lamp);
      dot(113,87,15,6,'#b5c3ba');box(98,85,31,2,dark);box(110,78,6,3,dark);
      for(let x of [99,113,127]){
        dot(x,68,7,10,'#fffde040');dot(x+2,57,6,6,'#fffde044');
      }
      poly('#ffeea6',[79,48,83,41,144,41,151,48]);
      for(let x=83;x<150;x+=15)box(x,48,8,7,rose);
      line(84,49,84,104,dark,2);line(146,49,146,104,dark,2);
    }
  }
  function street(id,left,day=false){
    const g=art(null,336,134),{c,box,line,dot,glow}=g;
    sky(g,day);
    if(id===0)school(g,left);
    if(id===1||id===5){
      if(left)lateShop(g,id===5);
      else endStop(g,id===5);
    }
    if(id===2||id===3){
      if(left)bridgeSteps(g,id===3);
      else bridge(g,id===3,day);
    }
    if(id===4){
      if(left)river(g);
      else for(let k=0;k<6;k++)doors(g,k*56,k);
    }
    box(0,105,336,29,day?'#677885':'#302940');box(0,106,336,3,day?'#c4b595':'#9a6a68');
    for(let x=0;x<336;x+=52)box(x,117,33,2,day?cream:'#b59488');
    if(id!==4){
      for(const x of [18,312]){
        box(x,46,3,61,dark);line(x,46,x+12,42,dark,2);box(x+8,43,10,3,lamp);glow(x+13,46,13,'#ffc36c88');
      }
      const x=id===3?74:98;
      box(x+8,75,3,33,dark);box(x,72,19,22,day?'#fffdf0':'#d8b595');
      box(x+1,73,17,8,'#1b5e85');box(x+3,84,13,2,'#824548');box(x+3,88,11,2,'#467185');
      dot(x+9,77,2,2,cream);
    }
    return c;
  }
  function interior(g,day=false){
    const {box,line,dot,poly}=g;
    const panel=day?'#424967':dark;
    box(0,0,336,6,panel);box(0,4,336,1,'#608699');
    box(0,0,9,134,panel);box(327,0,9,134,panel);
    box(0,122,336,12,panel);box(3,122,330,3,'#59687a');box(11,124,314,1,'#86a6a5');
    for(const x of [12,322]){box(x,5,2,115,'#293b54');box(x-1,5,1,115,'#9eb1ba');}
    for(const x of [33,301]){
      box(x,0,4,17,'#292138');box(x+1,1,1,15,'#72808a');
      for(let j=0;j<2;j++){
        const col=j?'#f2b657':dark;
        line(x+1,13,x-9,29,col,4-j*2);line(x+1,13,x+11,29,col,4-j*2);line(x-9,29,x+11,29,col,4-j*2);
      }
    }
    for(const x of [45,165,259]){
      poly('#c8eeff17',[x,7,x+27,7,x-8,120,x-35,120]);
      poly('#eaffff13',[x+30,7,x+36,7,x+2,120,x-5,120]);
    }
    dot(320,123,13,12,panel);box(308,118,18,14,panel);line(309,119,319,112,'#574360',2);
  }
  function imageCard(c,id,s){
    const g=art(c,336,134);
    const {ctx,box,line,dot}=g;
    if(id==='busRoll'){
      ctx.drawImage(street(4,false),0,0);
      box(0,0,336,9,dark);box(0,125,336,9,dark);
      for(let x=8;x<335;x+=15){box(x,2,8,5,cream);box(x,127,8,5,cream);}
      return;
    }
    if(id==='busGlass'){
      ctx.drawImage(street(2,false,true),0,0);interior(g,true);
      const inks=['#ffc73045','#47d99845','#f06a6945','#948ed045','#b2de6845','#77c3fb45'];
      for(let i=0;i<6;i++){
        const x=54+(i%3)*76,y=22+47*Math.floor(i/3);
        box(x,y,76,47,inks[i]);box(x,y,76,4,brown);box(x,y,4,47,brown);
        box(x+1,y+3,74,1,'#e49867');box(x+3,y+4,1,42,'#ffbe82');
      }
      box(280,22,5,96,brown);box(54,115,231,4,brown);
      for(const x of [57,278]){dot(x,116,9,6,'#cc774d');box(x-5,114,11,4,'#ffb586');}
      return;
    }
    ctx.drawImage(view(s),0,0);interior(g);
  }
  function ticket(c,s,i){
    const g=art(c,292,88),{ctx,box,line,pt,dot}=g;
    box(0,0,292,88,'#c2e7e8');box(5,4,282,80,'#e7f0d5');
    box(10,8,272,72,'#b9dfe2');box(12,10,268,68,'#d8eee3');
    for(let j=3;j<88;j+=7){box(0,j,3,3,dark);box(289,j,3,3,dark);box(214,j,1,3,'#3d7c82');}
    ctx.fillStyle='#205062';ctx.font='bold 12px sans-serif';ctx.fillText('栖 川 公 交',21,25);
    ctx.font='10px monospace';ctx.fillText('2022.09.16',132,25);
    box(21,31,183,1,'#518994');ctx.font='bold 14px sans-serif';ctx.fillText('夜校   纸坊桥   月牙里',21,49);
    ctx.font='bold 9px monospace';ctx.fillText('16  -  -  -  -  -  -  28',22,62);
    for(let j=0;j<12;j++)box(24+j*15,67,9,2,'#4d9aa0');
    ctx.fillStyle='#205062';ctx.font='bold 10px sans-serif';ctx.fillText('晒纸街',232,25);
    horse(g,249,60,i,1.3);
    for(let j=0;j<2;j++){
      const x=234+j*29;
      dot(x,69,5,5,'#629491');dot(x,69,4,4,s.stamps&1<<j?dark:cream);
      if(s.stamps&1<<j){pt(x-2,67,cream);pt(x-1,67,cream);}
    }
    line(244,70,248,72,brown);line(248,72,252,70,brown);
  }
  function rideFrame(c,s){
    const g=art(c,336,134);
    g.ctx.drawImage(view(s),0,0);interior(g);
  }


  const stations=['夜校','梧桐巷','纸坊桥西','纸坊桥东','晒纸街','月牙里'];
  // 钟点统一写成距 21:00 的分钟数，反向候车从 20:59 开始。
  const ways=[
    {start:7,depart:[10,18],first:16,via:4,mins:9,second:28,last:25,then:5,ride:11},
    {start:-1,depart:[2,12],first:28,via:6,mins:11,second:16,last:20,then:5,ride:9}
  ];
  const clock=t=>`${t<0?'20':'21'}:${String((60+t)%60).padStart(2,'0')}`;
  const limit=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max?n:0;
  const stop=s=>s.dir?5-s.stage:s.stage;
  const nearSide=s=>!!s.dir===s.left;
  const view=s=>street(stop(s),!nearSide(s));
  function read(){
    const p=S.guest?null:S.tasks.bus;
    const s={sheet:!!p?.sheet,dir:limit(p?.dir,1),stage:limit(p?.stage,5),left:!!p?.left,old:!!p?.old,late:!!p?.late,
      walk:p?.walk===9?9:4,stamps:limit(p?.stamps,3),pose:limit(p?.pose,5),stay:p?.stay===true};
    if(s.stage>3&&cross(s)>ways[s.dir].last)s.stage=3;
    return s;
  }
  function cross(s){
    const w=ways[s.dir];
    return w.depart[+s.late]+w.mins+s.walk;
  }
  function current(s){
    const w=ways[s.dir],first=w.depart[+s.late];
    return [w.start,first+w.via,first+w.mins,cross(s),w.last+w.then,w.last+w.ride][s.stage];
  }
  function stationStrip(s){
    const list=s.dir?[...stations].reverse():stations;
    const missed=s.stage===3&&cross(s)>ways[s.dir].last;
    return `<div class="bus-strip" role="list" aria-label="沿途站点">${list.map((n,i)=>
      `<span role="listitem" ${i===s.stage?'aria-current="step"':''} class="${i<=s.stage?'bus-past':''}${i===s.stage?' bus-here':''}"><i></i>${n}${i===s.stage?'<b>'+(missed?'错过末班':clock(current(s)))+'</b>':''}</span>`).join('')}</div>`;
  }
  function timetable(s){
    const d=ways[s.dir],ordered=s.dir?[...stations].reverse():stations;
    const leg=(line,t0,t1,t2,index)=>`<div class="bus-leg"><b>${line} 路</b>${[t0,t1,t2].map((x,i)=>`<span>${ordered[index+i]}<time>${clock(x)}</time></span>`).join('')}</div>`;
    return `<div class="bus-board"><div class="bus-date">2022.09.16　${ordered[0]}往${ordered[5]} · 站牌抄件</div>
      ${d.depart.map(t=>leg(d.first,t,t+d.via,t+d.mins,0)).join('')}
      <div class="bus-between">步行换乘　上游木廊 4 分钟　／　下游石桥 9 分钟</div>
      ${leg(d.second,d.last,d.last+d.then,d.last+d.ride,3)}
      <small>下段只列最后一班。两岸车辆都在桥头停靠，夜间不载客过桥。</small></div>`;
  }
  function toggles(key,values,chosen){
    return `<div class="bus-row">${values.map((label,i)=>b(key,label,i,'bus-key','aria-pressed="'+(i===chosen)+'"')).join('')}</div>`;
  }
  function oldPaper(s){
    const side=s.old?
      '<b>背面　2018.03.12 起 · 夜间分段</b><div>九点以后十六路只到纸坊桥西。二十八路在桥东接，往月牙里。反着坐也要下车过桥。木廊有顶，四分钟能走到对岸。</div>':
      `<b>正面　2017 · 十六路原线</b><div class="bus-route">${stations.map(name=>'<span>'+name+'</span>').join('')}</div><small>蓝字是改道前的走法。右下角透出的红圈，是三块五画在背面的。</small>`;
    const turn=S.guest?'<small>背面记着桥头分段，夜里要下车换乘。</small>':b('busFlip',s.old?'翻回正面':'翻看背面','','bus-key');
    const ring=`<span class="bus-ring${s.old?'':' bus-bleed'}" ${s.old?'role="img" aria-label="三块五用红笔圈出「桥西下车」"':'aria-hidden="true"'}>
      ${s.old?'桥西下车':''}<svg viewBox="0 0 132 52" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round">
        <path stroke-width="2.6" d="M109 10C82-1 4 5 5 29S103 54 124 30C139 13 91 3 64 5"/>
        <path stroke-width="1.4" d="M28 8C-12 18-1 46 50 46Q89 48 107 39"/>
      </svg></span>`;
    return `<div class="bus-old" aria-label="词典夹页">${side}<div class="bus-old-foot">${turn}${ring}</div></div>`;
  }
  function scenery(s){
    const names=[
      ['夜校门楣的圆钟慢了两格，最后一间教室还没关灯。','对街店里有人伏在玻璃柜台上做题。'],
      ['两排梧桐快要合拢，树底下还夹着一辆收摊的小车。','糖水摊的锅盖一掀，灯下那块玻璃就白了。'],
      ['西头的廊檐底下，一排灯倒进水里。','橙色小灯从树丛里露出来。上游的木廊就在前面。'],
      ['东头站牌亮着，木廊那边的影子渐渐小了。','这边顺着河看过去，能看见来时那盏灯。'],
      ['六家卷帘一扇接一扇，红马扬起蹄子，最后一下刚好踩在灯下。','河里有一艘亮七格窗的船。要找那匹马，换到车厢另一侧看。'],
      ['月牙里还有晚点心。笼屉每掀开一回，月亮便模糊一回。','遮阳棚下有个骑车来买包子的人，正往手里呵气。']
    ];
    const at=stop(s);
    return names[at][+!nearSide(s)];
  }
  function actionBar(s){
    const w=ways[s.dir],to=s.dir?'夜校':'月牙里',bank=s.dir?'桥东':'桥西';
    const key=(type,label,val='',go=false)=>b('bus'+type,label,val,go?'bus-key bus-main':'bus-key');
    let note='',buttons='';
    if(s.stage===0){
      note=`现在是 ${clock(w.start)}，要赶到${to}。看好过桥后的末班时间，再挑一班${w.first}路。`;
      buttons=w.depart.map((t,i)=>key('Board',clock(t)+' 上车',i)).join('');
    }else if(s.stage===1){
      note=`${w.first} 路开往纸坊${bank}。下一站到桥头，旧线路图上画的是直达。`;
      buttons=key('Next','坐到纸坊'+bank,'',true);
    }else if(s.stage===2){
      note=s.stay?'司机把牌子翻成了「收车」。九点以后两岸分段走，想过去得先下车。':'桥头到了。跟车过桥，还是步行去对岸换车？';
      buttons=(s.stay?'':key('Stay','留在车上'))+key('Walk','走木廊 · 4 分',4)+key('Walk','走石桥 · 9 分',9);
    }else if(s.stage===3){
      const diff=w.last-cross(s);
      if(diff<0){
        note=`迟了 ${-diff} 分钟。${w.second} 路末班 ${clock(w.last)} 已经开走。`+(s.late?'换条路也来不及了，出发时还有一辆更早的。':'木廊就在上游，比石桥近。');
        buttons=(!s.late?key('Again','退回桥头重走'):'')+key('Reset','回出发站重挑','',true);
      }else{
        note=`还剩 ${diff} 分钟。${w.second} 路末班开往${to}，站台那头有人给你留了靠窗的座。`;
        buttons=key('Next',clock(w.last)+' 换 '+w.second+' 路','',true);
      }
    }else if(s.stage===4){
      note=`${w.second} 路报站。坐到底就是${to}，车票先别丢。`;
      buttons=key('Next','坐到'+to,'',true);
    }else{
      note=`${to}到了。天蓝票根递来一张打过孔的纪念票。`+(s.stamps===3?'两个孔都透光了。':'从另一头出发还能再打一孔。');
      buttons=key('Return','换个方向再坐','',true)+key('Reset','重坐这一程');
    }
    return `<div class="bus-advice" id="busAdvice" role="status" tabindex="-1">${note}</div><div class="bus-row">${buttons}</div>`;
  }
  const poses=['先落一只蹄子','往前伸腿','后蹄蹬地','四蹄腾空','前蹄着地','后腿收回来'];
  function poseName(s){return '第 '+(s.pose+1)+' 格　'+poses[s.pose];}
  function souvenir(s,local=false){
    if(!s.stamps||S.guest)return '';
    const both=s.stamps===3;
    const word=both?'两边的眼睛都亮了！这匹马归你。明晚我坐河边那排，你替我占个座。':
      s.stamps===1?'这只眼睛看店门。另一只等你从月牙里过来，再给它开个孔。':'这只眼睛望着河。你从夜校再回来一趟，我把另一只也补上。';
    return `<aside class="bus-gift"><div>${local?'<small class="bus-insert">本次夹入　·　2022.09.16 的车票</small>':''}<b>天蓝票根 · ${both?'双程纪念票':s.stamps===1?'去程票':'回程票'}</b>
    <div>${word}</div><small data-bus-caption role="status">${poseName(s)}</small><div class="bus-row">${b('busPose','翻一格','','bus-key')}${both&&!reduce&&!S.quiet?b('busPlay','跑一圈','','bus-key'):''}${local?a('busRide','回到站台'):a('busNight','看车上那位的帖子')}</div></div>
    <canvas width="292" height="88" data-bus="ticket" role="img" aria-label="蓝色公交票，红马和${both?'两个':'一个'}透光的孔"></canvas></aside>`;
  }
  function coach(s){
    const w=ways[s.dir];
    if(S.guest)return `${timetable(s)}${timetable({...s,dir:1})}${oldPaper(s)}<small>访客可翻阅站牌抄件。回校对席可上车换乘。</small>`;
    return `<section class="bus-box" aria-label="纸坊桥末班公交">
      <div class="bus-top">${s.stage===0?toggles('busDirection',['夜校出发','月牙里出发'],s.dir):'<b>'+(s.stage<3?w.first:w.second)+' 路　·　往'+stations[s.stage<3?(s.dir?3:2):(s.dir?0:5)]+'</b>'}
        ${b('busSheet',s.sheet?'收起站牌':'查时刻表','','bus-key','aria-expanded="'+s.sheet+'"')}</div>
      ${s.sheet?timetable(s)+oldPaper(s):''}
      ${stationStrip(s)}
      <canvas data-bus="ride" width="336" height="134" role="img" aria-label="${scenery(s)}"></canvas>
      <div class="bus-inside"><div class="bus-caption">${toggles('busSide',['右窗','左窗'],+s.left)}<div>${scenery(s)}</div></div>
      ${actionBar(s)}
      <div class="bus-links">${s.stage>0&&s.stage<5?b('busReset','从头选车','','jump'):''}${a('busNotice','看改道通知')}${a('busRoll','六扇卷帘')}</div></div></section>
      ${souvenir(s)}${s.stamps?'<div class="bus-links">'+a('hutcoin-4','回词典边看车票')+a('imprPane','回斜口刀的车窗')+'</div>':''}`;
  }
  function block(r){
    const s=read();
    switch(r.id){
      case 'busNotice':return oldPaper(s)+`<div class="bus-links">${a('busRide','翻开九月站牌 · 实走换乘')}</div>`;
      case 'busGlass':
      case 'busRoll':return `<div class="bus-card"><canvas width="336" height="134" data-bus="${r.id}" role="img" aria-label="${r.id==='busGlass'?'早班车上的六格彩色纸窗，后面是纸坊桥。':'六家店的卷帘各画着步态略有不同的一匹红马。'}"></canvas>${r.id==='busGlass'?a('busNight','夜里有人看见什么跑过窗边'):''}</div>`;
      case 'busRide':return coach(s);
      case 'hutcoin-4':
      case 'imprPane':
      case 'busNight':
      case 'busPass':return souvenir(s,true);
    }
    return '';
  }


  let raf=0,settle=null;
  function stopMotion(finish=false){
    if(raf)cancelAnimationFrame(raf);
    raf=0;
    const still=settle;settle=null;
    if(finish)still?.();
  }
  function run(c,duration,draw,end){
    stopMotion(true);
    if(reduce||S.quiet||document.hidden){end();return;}
    const begin=performance.now();
    settle=end;
    function tick(now){
      if(!c.isConnected||S.hidden){stopMotion();return;}
      const t=Math.max(0,Math.min(1,(now-begin)/duration));
      if(t>=1||document.hidden||S.quiet||dlg.open){stopMotion(true);return;}
      draw(t);raf=requestAnimationFrame(tick);
    }
    draw(0);raf=requestAnimationFrame(tick);
  }
  function moveWindow(c,before,s){
    if(reduce||S.quiet||!c)return;
    const g=art(c,336,134),last=view(before),next=view(s);
    const sign=nearSide(s)?1:-1;
    const final=()=>rideFrame(c,s);
    run(c,970,t=>{
      const travel=Math.round(336*(3*t*t-2*t*t*t));
      g.ctx.drawImage(last,-sign*travel,0);
      g.ctx.drawImage(next,sign*(336-travel),0);
      interior(g);
    },final);
  }
  function runTicket(c,s){
    if(!c)return;
    const final=()=>ticket(c,s,s.pose);
    run(c,1890,t=>{
      ticket(c,s,Math.floor(t*18)%6);
      const ctx=c.getContext('2d');
      const x=Math.round(186-t*171);
      ctx.fillStyle='#ffda64';ctx.fillRect(x,66,14,5);
    },final);
  }
  function hydrate(el){
    const s=read();
    for(const c of el.querySelectorAll('canvas[data-bus]')){
      const id=c.dataset.bus;
      if(id==='ticket')ticket(c,s,s.pose);
      else imageCard(c,id,s);
    }
  }
  function restart(s,dir=s.dir){
    Object.assign(s,{stage:0,dir,late:false,walk:4,stay:false,sheet:false});
  }
  // 纸站牌和能走动的车厢走同一条线路。一次只处理一站，乘客随时可以换侧。
  function changeStop(s,key,val){
    switch(key){
      case 'busSide':s.left=val==='1';return 'seat';
      case 'busBoard':
        if(s.stage!==0)return;
        s.late=val==='1';s.stage=1;break;
      case 'busStay':
        if(s.stage!==2)return;
        s.stay=true;return 'stay';
      case 'busWalk':
        if(s.stage!==2)return;
        s.walk=+val===9?9:4;s.stage=3;s.stay=false;break;
      case 'busAgain':
        if(s.stage!==3)return;
        s.stage=2;break;
      case 'busNext':
        if(![1,3,4].includes(s.stage)||s.stage===3&&cross(s)>ways[s.dir].last)return;
        s.stage++;
        if(s.stage===5)s.stamps|=1<<s.dir;
        break;
      case 'busReturn':restart(s,1-s.dir);return 'restart';
      case 'busReset':restart(s);return 'restart';
      default:return
    }
    s.sheet=false;return 'travel'
  }
  Q.lastBus={
    read,ways,clock,timetable,ticket,scenery,stop,stations,current,cross,nearSide,
    take(key,v=''){
      if(S.guest||practice)return;
      const s=read();
      if(!changeStop(s,key,v))return;
      S.tasks.bus=s;return s
    }
  };
  function action(key,val,button){
    if(!/^bus[A-Z]/.test(key))return false;
    if(S.guest)return true;
    const s=read(),previous={...s};
    let travel=false,target='#busAdvice';
    stopMotion(true);
    switch(key){
      case 'busSheet':s.sheet=!s.sheet;target='[data-act="busSheet"]';break;
      case 'busFlip':s.old=!s.old;target='[data-act="busFlip"]';break;
      case 'busDirection':
        if(!s.stage){restart(s,limit(+val,1));s.sheet=previous.sheet;}
        target='[data-act="busDirection"][aria-pressed="true"]';break;
      case 'busSide':case 'busBoard':case 'busStay':case 'busWalk':
      case 'busAgain':case 'busNext':case 'busReturn':case 'busReset':{
        const result=changeStop(s,key,val);
        if(!result)return true;
        if(result==='seat')target='[data-act="busSide"][aria-pressed="true"]';
        travel=result==='travel';
        break
      }
      case 'busPose':
      case 'busPlay':{
        if(!s.stamps)return true;
        const c=button?.closest('.bus-gift')?.querySelector('canvas[data-bus=ticket]');
        if(key==='busPlay'&&s.stamps===3&&!reduce&&!S.quiet){runTicket(c,s);return true;}
        s.pose=(s.pose+1)%6;
        S.tasks.bus=s;persist();
        if(c){
          ticket(c,s,s.pose);
          c.closest('.bus-gift').querySelector('[data-bus-caption]').textContent=poseName(s);
        }
        return true;
      }
      default:return false;
    }
    if(travel)s.sheet=false;
    S.tasks.bus=s;refresh();
    const focus=paper.querySelector(target);
    focus?.focus({preventScroll:true});
    const canvas=paper.querySelector('canvas[data-bus=ride]');
    if(travel&&canvas){
      canvas.scrollIntoView({block:'center'});
      moveWindow(canvas,previous,s);
      if(s.stage===5)notify(s.stamps===3?'孔钳又响了一下。两只眼睛齐了。':'天蓝票根送了一张票，在站牌下面。');
    }
    focus?.scrollIntoView({block:'nearest'});
    persist();return true;
  }
  document.addEventListener('keydown',e=>{
    if(raf&&!e.repeat&&(e.key==='Pause'||e.key==='Escape'))stopMotion(true);
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMotion(true);});
  Q.modules.push({block,hydrate,action,leave:()=>stopMotion()});
})();

