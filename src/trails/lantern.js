// 灯棚的桃子和庙会街。纸筒有六面，对面的两幅印在同一张长纸上。
(() => {
  'use strict';
  const L='一寸光',E='折耳朵',Sunny='半片晴',Sox='袜底漏沙';
  const coverIds=[];
  function thread(id,site,title,author,at,text,opts={}){
    if(site==='pic')coverIds.push(id);
    Q.page(id,site,title,author,at,text,opts);
    return (name,time,body,links=[])=>Q.reply(id,name,time,body,{links})
  }
  const connect=(from,to,label)=>(Q.more[from]??=[]).push([to,label]);
  connect('sgnThread-10','ltnBill','去年问价的小孩，今天真把零花钱带来了');
  connect('sgnLamp-6','ltnMarket','他替人看棚的那条庙会街');
  connect('sgnLens-5','ltnWheel','窗子上那只猫，跑进了会转的灯笼');
  Q.people[Sox]={id:'ltnSock',ico:'moon',sig:'我端得动，两只手都腾出来了。',online:'写完大字，吃饭以前',
    hobby:'攒糖纸，给小凳子找几条一样长的腿',friends:[E,L,Sunny],
    avatars:['2019 扎漏的一只袜子','2020 弯成桃子的灯圈','2022 捧着灯穗的小手']};
  Q.doorbell.ltnSock=[
    '进来坐。这张凳子下面垫的东西，您先别抽。我还欠人家一盒饼干呢。',
    '垫了盒饼干，不会压碎吗？',
    '两只盒子都空着。上回有人一听说空的，第二天装满了送回来，连盒盖也盖不上。我只好站着吃。',
    'sgnLamp-6','看一寸光怎么说那张矮凳'
  ];
  Q.echoPlace(E,t=>t.ltn?.done,'sgnThread-10','那只装零钱的袜子有了下文');

  const bill=thread('ltnBill','forum','半价那句话，今天还作数吗',E,'2018-02-27 17:56',
    '去年姐姐换了张招牌，灯笼跟着跑进了眼镜铺。今天来个孩子，在柜上倒了六枚一块钱的硬币，说攒了半年。姐姐翻了三本账都想不起灯笼原价多少。',{
      board:'本地茶馆',tags:'半价 灯笼还卖吗 灯笼多少钱 零花钱 攒零钱 袜子 攒钱 小孩 一块钱',
      links:[['sgnThread-1','去年那句半价']]
    });
  bill(Sunny,'2018-02-27 18:03','我在找小号镜片的价签。你把孩子稳住，我可没给灯笼标过价。');
  bill(E,'2018-02-27 18:17','我去最早串门那一页也问了一声。孩子怕钱滚，找我要个眼镜盒。',[['sgnThread-10','去原来那层等消息']]);
  bill(L,'2018-02-27 19:55','棚子里有一抱竹圈，挑最不圆的那只练练手。零钱还给他，袜子倒是有用。');
  bill(E,'2018-02-28 10:18','另一只也带来了，一进店就脱鞋。昨晚我可没说要穿着来。');
  bill(L,'2018-02-28 17:06','他捏着竹圈问，过了年还卖桃子啊？我说冬天罕见，得拎出去显摆。',[['sgnLamp-4','今天那张矮凳']]);
  bill(Sunny,'2018-03-02 21:35','他从我窗前过了三次，我每回都得装头一回见。第三次把街对面的人也叫来了。');
  bill(E,'2018-03-02 21:56','六枚钱我原封装回去的。那只装沙子的，算了，你们出门看地上。',[['sgnLamp-5','绕了三条街']]);

  const sock=thread('ltnSock','home','门口的小桃子，比我大一号',Sox,'2019-02-16 17:24',
    '它叫桃大，我叫桃二。灯棚姐姐说，能把竹圈弯成这样的，我是第二个。我问头一个是谁，她说我妈。我回家问我妈，我妈说她没学过。原来是她妈。',{
      skin:'lotus',tags:'桃大 桃二 桃子灯 竹圈 脚趾头 漏沙袜子 灯棚 小朋友',
      detail:'去年我拿一只袜子装硬币，一只装沙子。沙子压着竹篾，走的时候忘了倒回去。过了桥低头一看，原来家到这里要用这么多沙。',
      links:[['ltnBill','我那天穿的袜子']]
    });
  sock(E,'2019-02-16 18:11','桃二你好。缺的那只袜子，在我这儿补好了。脚底下绣了个箭头，省得走反。');
  sock(Sox,'2019-02-17 12:46','谢谢姐姐。鞋穿上就看不见箭头了，我在鞋尖又画了一个。');
  sock(L,'2019-02-17 20:15','明晚庙会街试灯。凳子给你留着，硬币带不带随你。');
  sock(Sox,'2019-02-18 16:37','我今天带个本子。每家摊子画一遍，拿回来给不能离开柜台的人看。');
  sock(Sunny,'2020-02-01 12:22','本子上给我画了六只眼睛。两只是我的，另外四只都戴着眼镜？');
  sock(Sox,'2020-02-01 16:44','下面那两只是闭着的。我临走前回头看它睡着了，连颜色也变了，赶快又画了一遍。',[['ltnCat','两只猫都是它']]);
  sock(Sox,'2021-02-26 16:58','去年我还能坐这张凳子。今年坐上去，膝盖先碰下巴。',[['sgnLamp-6','我看棚那天']]);
  sock(Sox,'2022-02-15 19:12','今天坐我这张凳子的是个小姑娘。她把竹圈弯成了一颗蒜，非要我替她画芽。');

  const map=thread('ltnMarket','pic','庙会街试灯，摊主自己还没逛过',Sox,'2019-02-18 18:26',
    '东边配眼镜，中间发糖纸，西边糊灯。我能从头走到尾，她们只能看见对面卖鞋垫的。今天先画一张整条街的，谁要是腾不出手来，就等我走到你跟前。',{
      tags:'逛庙会 庙会 灯会 逛摊 灯市 花灯 花瞪 花灯会 糖纸摊 走马灯 走马登 走马澄',
      detail:'沿街手记　从东头进。门脸画歪的地方，是因为我在吃糖。图没往下画，下面全是别人的棉袄。',
      links:[['ltnSock','我把本子挂在这儿']]
    });
  map(Sunny,'2019-02-18 18:40','东头那块发红光的牌子要添一副眼镜。不然真以为我在卖两张烙饼。');
  map(Sox,'2019-02-18 18:43','添了。你把牌子挂低点，站近了我看不见。');
  map(E,'2019-02-18 19:04','中间一排小纸包全空的。我说糖呢？他说这家本来就只发糖纸。');
  map(L,'2019-02-18 19:22','我那盏灯底下坠着一团黑的是什么？');
  map(Sox,'2019-02-18 19:24','我的头。');
  map(L,'2019-02-19 21:37','收摊才有空看你这张。原来隔了两家铺子，她们五点就把灯点上了。');
  map(Sox,'2020-02-08 17:21','今天谁都能逛啦。每家挑了一对画样，进门点图就能取。拿一张，另一张也夹在背后。',[['ltnStreet','庙会在网上开张了']]);

  const cat=thread('ltnCat','pic','眼镜铺的猫，醒着那张镜框是歪的',Sunny,'2019-02-19 09:14',
    '昨天从棉袄缝里伸来一本画册，要我挑个东西画上去。挑了猫。等我把案头的镜片擦干净，猫已经睡成一团，纸上倒有了两种样子。',{
      tags:'庙会东摊 眼镜猫 歪眼镜 睡猫 猫灯 黄猫 灯片',
      detail:'东摊给走马灯挑的是抬着头、眼镜往右滑的那张。打瞌睡那张留给我自己，午后贴在门上，别人就知道我去哪里了。',
      links:[['sgnLens-3','窗上的纸猫'],['ltnMarket','看看眼镜店在哪头']]
    });
  cat(E,'2019-02-19 10:07','你午后明明是在仓库配货。猫替你睡，睡得还挺好。');
  cat(Sox,'2019-02-19 12:23','我一扶它眼镜它就摇头。能画歪吗？');
  cat(Sunny,'2019-02-19 12:39','非歪不可。扶正了就跟隔壁理发店那只一样。');
  cat(L,'2019-02-19 20:11','摊上看不见它，就看见你手里两圈亮光，一边高一边低。');
  cat(Sox,'2019-02-20 17:06','我在镜片上点了两个白点，连街对面那盏灯也画进去了。');
  cat(Sunny,'2020-02-04 20:27','那本画册别拆。我照着描了两份，拿去配灯。');

  const mint=thread('ltnMint','forum','中摊只领糖纸。糖呢？',E,'2019-02-19 13:25',
    '昨天下午我剥了整整一盘。糖送到了西头，纸还在我手里。灯棚要两张颜色不同的，拿来做兔子眼睛。红纸甜，绿纸有股凉风。',{
      board:'街坊手工',tags:'薄荷糖 绿色糖纸 兔子眼睛 兔子灯 花灯 糖摊 玻璃纸',
      links:[['sgnLamp-2','一寸光点名要过绿的'],['ltnMarket','中摊就在两家中间']]
    });
  mint(Sox,'2019-02-19 16:45','你剥完的那一盘，西边姐姐说她只吃了一颗。其余的她叫我挨家问。');
  mint(Sunny,'2019-02-19 17:06','我只吃了左边那一排。');
  mint(L,'2019-02-19 18:42','兔子朝左跑，给观众瞧的是右眼。留给走马灯的那只兔子，右眼贴薄荷绿。');
  mint(E,'2019-02-19 19:15','纸太小，贴的时候眼睛都不敢眨。红的呢，给另一只？');
  mint(Sox,'2019-02-19 19:36','行！一只凉，一只甜。我把甜的画在同一页，省得它自己跑回去。');
  mint(E,'2020-02-05 20:26','画完夹在配镜本里，翻开一看，俩兔子都通过视力检查。');

  const peach=thread('ltnPeach','pic','西头灯棚 · 有缺口的桃子别捏圆',L,'2020-02-06 18:45',
    '把去年摊上两个样子摊开。妈做的红灯，圆到能顺着桌子滚。桃二的那只，篾圈顶上往里凹一点，两边一鼓，像颗熟桃。走马灯要他这一只。',{
      tags:'西摊 灯棚 桃子灯 桃大 纸灯笼 竹篾 灯穗 灯笼半价',
      detail:'灯穗要剪齐。桃子的两片叶子是他从作业本封皮上剪下来的，一翻面还有半道算术题。',
      links:[['ltnSock','做灯的小师傅'],['ltnMarket','他画过整条街']]
    });
  peach(Sox,'2020-02-06 18:52','叶子背后还剩八减三，等我写上去再糊。');
  peach(E,'2020-02-06 19:14','去年借我的那盏红灯还没滚回来。我姐塞在窗户下面，说能挡风。');
  peach(Sunny,'2020-02-06 19:23','能。领回来那天，连外头的月亮也挡住了。');
  peach(L,'2020-02-06 20:06','今晚给桃子描了边。哪年我妈糊不动了，能不能请你来替班？');
  peach(Sox,'2020-02-06 20:14','我现在就能来，凳子往外拉一点。我膝盖上摊着本子呢。');
  peach(L,'2021-02-26 20:56','他真来了。一晚上有三个人夸我手巧，三个都认错了灯。');

  const slip=thread('ltnSlip','room','收据上六个圆，旁边一个歪桃子',Sox,'2020-02-07 17:37',
    '这张原本要扔了，眼镜店姐姐说得收着。六个圆是我拿硬币描的，我边数她边描，数到第三个她叫我慢点，我就从头数了一遍。',{
      tags:'灯笼收据 六个硬币 六块钱 六元 半价 零钱去了哪里 复印 灯片',
      detail:'晒纸街　彩印小条　六份，每份一元。每份带三幅图，沿虚线折，背后可以写两句。取件记号是桃子，取走以后在叶子旁打一个钩。',
      links:[['ltnBill','那天装进袜子里的六枚钱'],['ltnPeach','给摊位画的桃子']]
    });
  slip(E,'2020-02-07 17:59','第一回我点过六枚。没拿去买灯？');
  slip(Sox,'2020-02-07 18:02','灯棚那次只收了我一只袜子的沙子。还漏了一路。');
  slip(L,'2020-02-07 18:36','本来打算拿去压竹篾。你走了我一掂，剩的量够给蚂蚁垫个脚。');
  slip(Sunny,'2020-02-07 19:24','他拿着两张样纸跑了三次。师傅说，再多跑一回给他发一件工作服。');
  slip(Sox,'2020-02-07 19:33','三张画，正面排一遍，反面得再排一遍。转到背后看不见了多可惜。');
  slip(E,'2020-02-08 10:25','你自己留一份吧。六张都送完，就只剩这张收据了。');
  slip(Sox,'2020-02-08 10:28','我有整条街。');

  const street=thread('ltnStreet','forum','网上的庙会开门了，摊主也可以逛',Sox,'2020-02-08 16:51',
    '去年我画完就回家了，一寸光姐姐等到收摊才看着。今天我把本子传到小港。眼镜摊的姐姐说她终于能坐在自己的店里，看见隔壁店门口了。',{
      board:'本地茶馆',tags:'网上庙会 元宵 逛灯会 看花灯 走马灯 庙会街',
      links:[['ltnMarket','从街口进去'],['ltnSlip','印摊的六联条']]
    });
  street(Sunny,'2020-02-08 17:03','你往左多画两尺，我要看隔壁谁把两盆葱搬出去了。');
  street(E,'2020-02-08 17:35','刚收到一张小纸条。立在柜上，写着「走不动就让灯自己走」。');
  street(Sox,'2020-02-08 17:38','你是一号。二号给你姐，三号给灯棚，四五号给西边配鞋垫的两位阿姨。');
  street(L,'2020-02-08 18:24','第六号呢？');
  street(Sox,'2020-02-08 18:27','印摊叔叔。他今天最忙，一张都没捞到。我最后拿回去一张，他说他也能当回客人了。');
  street(L,'2020-02-08 20:03','三张画翻了一晚上，手心全是汗。明年我给你搭个会转的架子。');
  street(Sox,'2021-02-26 19:21','架子搭好了。今天轮我守摊，隔一会儿就有颗桃子从我面前过，朝我点一下头。');

  const wheel=thread('ltnWheel','forum','走马灯借你转一圈，谁还记得摊上那三张画',L,'2022-02-14 18:22',
    '把桃二留给摊主的三幅画装回去吧。东头猫的眼镜是歪的，中摊兔子吃过薄荷，西边那盏灯像个水果。每家拿一小袋，背面还压着另一张，挑错了随时换。',{
      board:'街坊手工',tags:'走马灯 走马登 走马瞪 走马燈 花灯 花灯会 灯笼 灯龙 庙会 元宵灯会 转灯 点灯 换灯片 换图 糊灯笼 装灯 硬币 零花钱',
      detail:'点亮灯，拨动一面，看对面是不是同一张。六扇小窗，每两扇相对的共用一条画纸。确认以后，给当年问价的人带个回话。挂稳了，你想怎么换都行。',
      links:[['ltnMarket','进庙会街取灯片'],['ltnStreet','谁收到了六张小纸条'],['sgnThread-10','折耳朵问价的那一楼']]
    });
  wheel(Sox,'2022-02-14 18:36','别把我的灯穗剪掉，我特意留长了一指头。上回提回家，小狗追着跑了一路。');
  wheel(Sunny,'2022-02-14 19:02','我把自己这面的猫换成睡觉的了。今天配了十七副眼镜，就它这一副不用修。');
  wheel(E,'2022-02-14 19:17','兔子左边缺了一角，谁拿我镜布补的？');
  wheel(Sox,'2022-02-14 19:25','我只借一会儿。明早上学经过你那边，拿两张新的换。');
  wheel(L,'2022-02-14 20:08','灯片换下来收进纸袋，别压在凳子底下。说你呢，桃二。');
  wheel(Sox,'2022-02-14 20:11','坐了半天才想起来。怪不得往左边斜。');
  wheel(E,'2022-02-15 18:02','我还想给那年问半价的帖子补两句。后来翻到的人怕是以为我们收了小孩一袜子钱。');
  wheel(Sunny,'2022-02-15 19:20','隔着巷子看，桃子已经转了三回。我站在柜台这边，也算把庙会逛完了。');
  connect('ltnBill','ltnMarket','孩子后来画了一条庙会街');
  connect('ltnSock','ltnMarket','看我画的三家小摊');
  for(const id of ['ltnMarket','ltnCat','ltnMint','ltnPeach','ltnStreet','ltnSlip'])
    connect(id,'ltnWheel','一寸光的走马灯 · 能把画装进去');

  const ink='#30203e',wine='#802345',red='#d43b42',blush='#ff7971',ochre='#b15e36',gold='#ffbc56',
    honey='#ffde85',ivory='#fff1bf',cream='#fffbe4',teal='#277679',jade='#63dbaf',navy='#283865',sky='#86c6e9';
  function path(g,c,points,width=1){
    for(let i=2;i<points.length;i+=2)g.line(points[i-2],points[i-1],points[i],points[i+1],c,width)
  }
  function shape(g,c,pts,edge=ink){
    g.poly(c,pts);path(g,edge,[...pts,pts[0],pts[1]])
  }
  function oval(g,x,y,w,h,color,shade,edge=ink){
    g.dot(x,y,w,h,edge);g.dot(x,y,w-1,h-1,shade||color);
    if(shade&&w>=3&&h>=3)g.dot(x-1,y-1,w-2,h-2,color)
  }
  function tassel(g,x,y,h,c=red){
    const {box,dot,line}=g;
    box(x,y,1,5,ochre);dot(x,y+3,2,2,wine);dot(x,y+3,1,1,gold);
    box(x-2,y+5,5,h-5,wine);box(x-1,y+5,3,h-5,c);
    box(x-2,y+6,5,1,honey);line(x,y+8,x,y+h-2,blush);
    box(x-2,y+h,1,2,red);box(x+1,y+h,1,1,red)
  }
  Q.portrait('扎漏的一只袜子',g=>{
    shape(g,'#748dcf',[14,6,26,6,24,22,19,25,7,25,3,21,4,17,13,15]);
    shape(g,ivory,[12,3,28,3,27,9,12,9]);g.box(13,6,14,2,red);
    for(const y of [11,14,17])g.box(14,y,11,1,sky);
    g.dot(7,21,3,3,honey);g.box(4,20,3,2,ink);g.box(23,18,2,4,blush);
    for(const [x,y] of [[3,23],[6,26],[9,27],[12,29],[4,28],[7,29]])g.box(x,y,2,1,ochre)
  });
  Q.portrait('弯成桃子的灯圈',g=>{
    const p=[15,10,10,6,5,8,2,15,5,22,15,28,25,23,28,15,26,8,21,6,15,10];
    path(g,ink,p,3);path(g,gold,p.map(v=>v+1));
    path(g,ochre,[16,11,11,17,16,28,21,17,16,11]);
    shape(g,jade,[16,9,20,3,28,2,25,6]);g.box(13,8,6,2,red);g.pt(5,15,ivory)
  });
  Q.portrait('捧着灯穗的小手',g=>{
    for(const d of [-1,1]){
      shape(g,'#ffac7c',[16,26,16+d*6,22,16+d*10,11,16+d*13,13,16+d*11,24,16+d*5,30,16,30]);
      g.line(16+d*7,22,16+d*10,17,ivory,2)
    }
    tassel(g,15,1,21);tassel(g,19,4,17);g.box(12,1,9,3,ochre);g.box(13,1,7,2,gold);
    path(g,ink,[8,21,12,16,14,17,12,23]);g.line(12,17,9,22,'#ffba87',2)
  });
  const stalls=['东 · 眼镜铺','中 · 糖纸摊','西 · 灯棚'];
  const routes=['ltnCat','ltnMint','ltnPeach'];
  const titles=['团成圈的睡猫','歪眼镜黄猫','薄荷绿眼兔','红糖眼兔','滚圆的红灯','两片叶的桃灯'];
  const originals=[1,2,5];
  const colors=[
    {name:'胭脂红',paint:'#c93243',glint:'#ff8050',shade:'#792441',edge:'#4a1b38'},
    {name:'雨后青',paint:'#249795',glint:'#73edbd',shade:'#194d68',edge:'#192943'},
    {name:'葡萄紫',paint:'#8156ad',glint:'#efa4cd',shade:'#4c326e',edge:'#2d2350'}
  ];
  const idx=(n,len=3)=>Number.isInteger(n)&&n>=0&&n<len?n:0;
  const state=()=>!S.guest&&S.tasks.ltn&&typeof S.tasks.ltn==='object'&&!Array.isArray(S.tasks.ltn)?S.tasks.ltn:{};
  const at=(s,j)=>{
    const n=s.pages?.[j];
    return Number.isInteger(n)&&Math.floor(n/2)===j?n:-1
  };
  const pages=s=>stalls.map((_,j)=>at(s,j));
  const picked=(s,j)=>!!((+s.bags||0)&(1<<j));
  const theme=s=>colors[idx(s.tone)];
  const names=s=>pages(s).map((n,j)=>titles[n]||stalls[j]+'空窗').join('、');

  // 灯纸上的六幅套色画。歪镜框、糖纸眼睛、篾圈凹口都能从正面看清。
  function catArt(g,awake){
    const {box,line,dot,pt}=g,c=awake?gold:'#8b93bd',shadow=awake?'#f38139':'#4a5888';
    oval(g,45,63,23,13,c,shadow);
    const x=awake?38:31,y=awake?43:53;
    for(const d of [-1,1]){
      shape(g,c,[x+d*20,y-2,x+d*19,y-24,x+d*15,y-23,x+d*5,y-12]);
      g.poly('#f57974',[x+d*17,y-19,x+d*16,y-9,x+d*11,y-13])
    }
    oval(g,x,y,22,17,c,shadow);
    for(const j of [-1,0,1])line(x+j*6,y-15,x+j*5,y-(j===0?9:12),shadow,2);
    for(const d of [-1,1]){
      dot(x+4*d,y+6,7,5,ivory);box(x+13*d-2,y+4,5,2,blush);
      line(x+15*d,y+5,x+24*d,y+3,ink);line(x+15*d,y+6,x+23*d,y+8,ink)
    }
    if(awake){
      for(const [a,b] of [[x-10,y-3],[x+10,y+1]]){
        oval(g,a,b,9,8,sky,teal);dot(a,b,6,6,'#adf4e0');box(a,b-2,3,6,ink);
        line(a-5,b,a-2,b-4,cream,2);pt(a,b-2,cream)
      }
      line(x-2,y-2,x+1,y,ink,2);box(x-20,y-5,4,2,ink);box(x+17,y+1,5,2,ink)
    }else{
      for(const d of [-1,1])path(g,ink,[x+6*d,y-2,x+9*d,y,x+13*d,y-2],2);
      path(g,navy,[47,28,53,28,47,34,53,34],2);path(g,navy,[55,17,63,17,55,25,63,25],2)
    }
    dot(x,y+4,2,1,wine);path(g,wine,[x-4,y+7,x-2,y+8,x,y+6,x+2,y+8,x+4,y+7]);
    if(awake){
      box(25,59,25,4,red);oval(g,37,64,4,4,honey,ochre);
      for(const n of [24,47]){oval(g,n,72,7,4,ivory,gold);line(n,72,n,75,ochre)}
    }else{
      path(g,ink,[58,57,54,67,41,71,25,71],8);
      path(g,c,[59,58,55,68,42,72,26,72],6);
      for(const t of [29,37,45])line(t,71,t+1,76,shadow,2)
    }
  }
  function bunny(g,mint){
    const {box,dot,line,pt}=g,shade='#e3a780';
    oval(g,63,56,7,7,cream,shade);oval(g,46,57,17,16,cream,shade);
    for(const [x,y] of [[45,14],[63,25]]){
      shape(g,cream,[25,42,x-6,y+1,x,y,x+2,y+5,35,46]);line(34,39,x-2,y+5,'#ffa79e',3)
    }
    oval(g,28,48,17,14,cream,shade);dot(33,53,4,2,'#ffac9b');
    oval(g,23,45,6,6,mint?'#47edab':'#ff7170',mint?'#00936c':'#cd285e');
    box(21,42,3,3,cream);pt(25,47,cream);dot(12,49,2,1,red);
    path(g,ink,[13,52,17,53,19,51]);line(12,54,8,55,ochre);
    shape(g,mint?teal:red,[33,60,43,54,52,55,45,58,55,63,40,61,32,66]);
    oval(g,26,69,9,4,ivory,shade);oval(g,55,71,10,4,ivory,shade);line(48,70,49,73,ochre);
    for(const [x,y] of [[16,28],[57,38],[38,76]])g.star(x,y,mint?teal:red,2)
  }
  function roundLamp(g,x,y,r,c=red){
    const {dot,box,line}=g;
    box(x-1,y-r-4,2,5,ink);
    oval(g,x,y,r,r-1,c,wine);dot(x,y,Math.round(.67*r),r-2,'#ff693f');
    dot(x-1,y,Math.max(1,Math.round(.32*r)),r-3,'#ffac44');
    for(const d of [-1,1]){
      box(x-Math.floor(r/2),y+d*(r-2)-1,r,3,ink);
      box(x-Math.floor(r/2)+1,y+d*(r-2),r-2,1,gold)
    }
    if(r>9){line(x-6,y-7,x-4,y+6,honey,2);g.star(x-7,y-6,cream)}
  }
  function peachArt(g){
    const {dot,line,box,star}=g;
    box(39,10,2,25,ochre);
    shape(g,'#fc806b',[40,35,29,28,21,29,14,37,13,48,18,56,28,62,40,67,54,61,64,51,66,40,61,32,54,28,47,29]);
    g.poly('#ffb36e',[38,37,29,31,21,33,15,42,18,51,27,58,39,64,35,55]);
    g.poly('#e74452',[43,62,54,57,62,49,65,40,63,51,52,60]);
    path(g,wine,[40,35,35,43,36,54,40,66]);line(40,35,32,30,cream,2);
    shape(g,teal,[39,32,23,28,16,19,27,19,34,22]);
    shape(g,'#70ba58',[40,32,44,21,57,15,64,17,54,28]);
    line(23,22,32,26,jade);line(46,26,57,20,jade);
    dot(27,42,4,3,'#ffe596');star(22,38,cream);box(35,65,11,3,ochre);box(36,66,9,1,honey);tassel(g,40,68,13)
  }
  function flower(g,x,y,c){
    for(const [a,b] of [[-3,0],[3,0],[0,-3],[0,3]])g.dot(x+a,y+b,2,2,c);
    g.dot(x,y,1,1,honey)
  }
  const papers=new Map();
  function tile(n){
    if(papers.has(n))return papers.get(n);
    const g=art(null,80,96),{grad,box,pt,line,star}=g;
    grad(0,96,'#ffaf5b','#fff6b8','#ffdf84','#ff9957');
    if(n===-1)box(0,0,80,96,'#592e4d88');
    for(let j=0;j<112;j++)box(3+j*53%72,5+j*83%88,1+j%4,1,'#a9512425');
    box(2,3,1,90,ochre);box(77,3,1,90,ochre);
    for(const y of [4,85]){
      box(0,y,80,7,'#cc503e');box(0,y+3,80,1,honey);
      for(let x=2;x<80;x+=10){line(x,y+1,x+4,y+5,honey);line(x+4,y+5,x+8,y+1,honey)}
    }
    for(const [x,y] of [[12,20],[67,74],[12,72],[67,18]])flower(g,x,y,'#f19155');
    if(n<0){star(40,47,ivory,5);line(29,47,33,47,ivory);line(47,47,51,47,ivory)}
    else if(n<2)catArt(g,n===1);
    else if(n<4)bunny(g,n===2);
    else if(n===4){box(39,11,2,19,ink);roundLamp(g,40,44,23);tassel(g,40,66,15)}
    else peachArt(g);
    for(let x=6;x<78;x+=13)pt(x,13,ivory);
    papers.set(n,g.c);return g.c
  }
  const W=336,H=226;
  function skyline(g,y){
    const {grad,box,dot,pt,line,star,wire,poly}=g;
    grad(0,y+53,'#242354','#505297','#ae78ac','#ff967c','#542f62');
    dot(266,25,13,13,'#fff5c6');dot(262,22,13,13,'#554c90');
    for(let i=0;i<53;i++){
      const x=(i*73+17)%W,h=i*19%65;
      if(i%12===0)star(x,h,ivory,1);else pt(x,h,'#ffe4a5ad')
    }
    for(let i=1;i<14;i++){const x=i*71%310,v=y-28+i%5*3;box(x,v,15+i,1,'#ffbf9885');box(x+8,v-2,21,1,'#ffc5ab47')}
    for(let i=0;i<19;i++){
      const x=i*19-5,v=y-12-(i*27)%30;
      box(x,v,20,52,i%2?'#4a396a':'#734a7b');box(x+5,v-3,7,4,'#4e426c');
      for(let j=0;j<15;j++)box(x+2+j%3*6,v+4+Math.floor(j/3)*6,3,3,(j+i*2)%5<2?'#ffd485':'#393561')
    }
    for(const x of [4,36,292,334]){
      box(x-1,14,3,y,ink);box(x-6,20,13,2,ink);box(x-4,18,2,3,ink)
    }
    wire(0,11,36,18,6,ink);wire(35,18,293,20,36,ink);wire(35,22,293,17,41,ink);wire(292,20,336,6,5,ink);
    for(let j=0;j<8;j++){
      const t=(j+.5)/8,x=35+Math.round(258*t),h=21+Math.round(143*t*(1-t));
      roundLamp(g,x,h+7,5);line(x,h+12,x,h+16,gold)
    }
    for(let i=0;i<8;i++){
      const x=i*49-18,v=y-7+i%3*5;
      box(x,v+8,50,32,ink);poly('#3a2850',[x-6,v+10,x+9,v-4,x+28,v-4,x+52,v+10]);
      line(x-5,v+10,x+47,v+10,'#ca827d');
      for(let j=0;j<4;j++)box(x+7+7*j,v+16,5,10,j%2?'#e68556':'#fbc568')
    }
  }
  function shop(g,x,y,k){
    const {box,line,dot,poly,star,ctx}=g,c=[teal,wine,'#8b3830'][k],light=[jade,blush,gold][k];
    box(x+6,y+13,86,65,ink);box(x+10,y+19,78,51,c);
    for(let i=0;i<11;i++){
      const u=x+11+i*7;
      box(u,y+19,6,48,i%3?'#ebb26e':'#ffd589');
      box(u,y+47,6,12,'#c1714b')
    }
    for(const u of [x+6,x+85]){box(u,y+19,6,59,ink);box(u+1,y+19,2,55,ochre)}
    poly(ink,[x,y+18,x+13,y,x+83,y,x+97,y+18,x+87,y+24,x+9,y+24]);
    for(let i=0;i<11;i++){
      const u=x+3+i*8;
      poly(i%2?c:light,[x+14+i*6,y+2,x+20+i*6,y+2,u+10,y+17,u,y+17]);
      box(u,y+17,8,4,i%2?c:light);box(u+1,y+21,6,1,i%2?c:light)
    }
    box(x+26,y+3,46,18,ink);box(x+27,y+4,44,16,ochre);box(x+28,y+5,42,14,c);
    if(!k){
      for(const u of [x+41,x+57]){dot(u,y+12,6,6,honey);dot(u,y+12,4,4,teal);line(u-2,y+12,u+1,y+9,ivory)}
      box(x+47,y+10,5,2,gold);box(x+32,y+9,4,2,gold);box(x+63,y+9,4,2,gold)
    }else if(k===1){
      dot(x+49,y+12,7,6,gold);box(x+46,y+8,2,8,blush);box(x+51,y+8,2,8,blush);
      for(const d of [-1,1])poly(jade,[x+6*d+49,y+12,x+15*d+49,y+6,x+15*d+49,y+18])
    }else for(const u of [x+41,x+56])roundLamp(g,u,y+12,6);
    ctx.drawImage(tile(originals[k]),x+34,y+23,30,36);
    if(k===1){
      for(let j=0;j<12;j++){
        const u=x+(j%2?22:74)+(j%3-1)*6,v=y+37+Math.floor(j/3)*5;
        dot(u,v,3,3,ink);dot(u,v,2,2,[jade,red,sky,gold][j%4]);star(u-1,v-1,ivory,1)
      }
    }else if(k===2){
      for(const u of [x+21,x+76]){line(u,y+19,u,y+30,ink);roundLamp(g,u,y+33,8);tassel(g,u,y+40,12)}
    }else{
      for(const u of [x+22,x+75]){
        box(u-8,y+28,16,27,navy);box(u-7,y+29,14,25,teal);
        for(let j=0;j<3;j++){const v=y+34+j*7;for(const a of [-3,3])dot(u+a,v,2,2,j%2?ivory:sky);box(u-1,v,3,1,ink)}
      }
    }
    box(x+4,y+58,89,18,ink);box(x+6,y+59,85,3,gold);box(x+9,y+63,79,9,c);
    for(let j=0;j<12;j++)line(x+10+j*6,y+64,x+13+j*6,y+69,light)
  }
  function fair(c){
    const g=art(c,W,166),{grad,box}=g;skyline(g,74);grad(115,51,'#733450','#31224a');
    for(let j=0;j<3;j++)shop(g,10+110*j,68-j%2*7,j);
    for(let j=0;j<63;j++)box(j*73%334,146+j*31%19,2+j%13,1,j%3?'#eb946b80':'#7f627f');
    for(const x of [6,113,223,329]){box(x,53,2,96,ink);roundLamp(g,x,54,8);tassel(g,x,61,10)}
  }
  function receipt(c,back){
    const g=art(c,240,114),{box,dot,ctx}=g;
    g.grad(0,114,'#56416b','#313058');
    for(let i=0;i<6;i++){
      const x=8+i%3*76,y=6+Math.floor(i/3)*52;
      box(x+2,y+2,70,47,ink);box(x,y,70,47,ivory);box(x+3,y+3,64,41,'#ffe4aa');
      if(back){
        const j=i%3;
        ctx.drawImage(tile(originals[j]),x+4,y+5,30,36);box(x+39,y+9,21,2,ochre);
        for(let a=0;a<4;a++)box(x+39,y+16+4*a,22-a*2,1,wine);
        flower(g,x+55,y+36,blush)
      }else{
        oval(g,x+23,y+23,16,16,gold,ochre);dot(x+23,y+23,12,12,ochre);dot(x+23,y+23,11,11,honey);
        box(x+22,y+16,3,14,ochre);box(x+19,y+18,4,2,ochre);box(x+18,y+29,11,2,ochre);
        g.star(x+13,y+11,cream);box(x+44,y+13,16,2,red);box(x+44,y+19,18,1,ochre);
        for(let k=0;k<=i;k++)box(x+44+k*3,y+27,2,5,wine)
      }
    }
  }

  const scenes=new Map(),workspaces=new WeakMap();
  function scenery(lit){
    if(scenes.has(lit))return scenes.get(lit);
    const g=art(null,W,H),{grad,box,dot,wire}=g;
    skyline(g,124);grad(152,H-152,'#864457','#322049','#222044');
    shop(g,-19,108,0);shop(g,258,108,2);
    for(let i=0;i<130;i++)box(i*47%334,189+i*13%35,i%12+1,1,i%2?'#6451859c':'#ffad6570');
    for(const x of [20,309]){
      box(x,12,3,170,ink);wire(x-18,48,x+21,50,8,ink);roundLamp(g,x+1,75,12);tassel(g,x+1,86,18)
    }
    if(lit)g.glow(168,111,150,'#ffc757c0');
    else g.box(0,0,W,H,'#13204645');
    for(const x of [66,278,297,37,231,103]){const y=(x*137)%145+57;dot(x,y,1,1,ivory);g.star(x+4,y-8,honey,1)}
    scenes.set(lit,g.c);return g.c
  }
  function roof(g,p,lit){
    const {box,line,poly,dot}=g;
    for(const x of [165,169])box(x,0,2,18,p.edge);
    oval(g,168,14,8,7,gold,ochre);dot(168,15,4,4,p.shade);
    shape(g,p.shade,[78,55,120,40,149,26,159,17,177,17,187,26,216,40,258,55]);
    for(let i=0;i<8;i++){
      const left=82+21*i;
      poly(i%2?p.paint:p.shade,[156+i*3,20,159+i*3,20,left+20,54,left,54]);
      line(156+i*3,21,left,53,i%2?p.glint:gold)
    }
    box(151,20,34,7,p.edge);box(152,21,32,2,honey);box(154,24,28,2,gold);
    for(const [x,y] of [[80,52],[256,52]]){
      dot(x,y,5,5,p.edge);dot(x,y-1,4,4,gold);line(x,y-6,x,y-10,ochre,2);g.star(x,y-10,honey,1)
    }
    for(const x of [112,139,167,196,223])flower(g,x,48,lit?gold:ochre);
    shape(g,p.paint,[74,50,120,53,168,55,216,53,262,50,254,62,168,69,82,62]);
    path(g,gold,[76,51,120,54,168,57,216,54,259,51],2);
    path(g,p.edge,[80,59,168,66,255,59],2);
    for(let i=0;i<12;i++){
      const x=84+i*15,y=Math.round(55+6*(1-Math.abs(x-168)/90));box(x,y,5,2,honey)
    }
  }
  function frame(c,s,angle){
    let g=workspaces.get(c);if(!g){g=art(c,W,H);workspaces.set(c,g)}
    const p=theme(s),lit=!!s.lit,{box,line,ctx,dot,poly}=g;
    ctx.drawImage(scenery(lit),0,0);
    const x0=168,r=89;
    shape(g,p.edge,[77,147,259,147,251,164,189,179,146,179,85,164]);
    for(const x of [91,116,220,245])tassel(g,x,x===116||x===220?169:162,x===116||x===220?27:22,p.paint);
    for(const x of [161,168,175])tassel(g,x,177,x===168?42:37,p.paint);
    // 六个棱点按轴角投影。只画朝向读者的面，按列取原始像素，整张纸绕轴转过来。
    for(let j=0;j<6;j++){
      const mid=(j-angle)*Math.PI/3,a=mid-Math.PI/6,b=mid+Math.PI/6;
      const x=Math.round(x0+r*Math.sin(a)),u=Math.round(x0+r*Math.sin(b));
      if(x>=u)continue;
      const h=Math.round(57+10*Math.cos(a)),k=Math.round(57+10*Math.cos(b)),n=at(s,j%3);
      const artboard=tile(n);
      for(let v=x;v<u;v++){
        const t=(v-x+.5)/(u-x),y=Math.round(h+t*(k-h));
        ctx.drawImage(artboard,Math.floor(t*80),0,1,96,v,y,1,95)
      }
      const side=lit ? .03+.4*(1-Math.cos(mid)) : .62;
      poly('rgba(55,21,57,'+side+')',[x,h,u,k,u,k+95,x,h+95]);
      for(const [a,b] of [[x,h],[u,k]]){
        box(a-3,b,6,97,p.edge);box(a-2,b,4,96,p.paint);box(a-1,b,1,96,lit?honey:p.glint);
        for(const v of [8,82])box(a-2,b+v,5,3,gold)
      }
      line(x,h+93,u,k+93,p.edge,4);line(x,h+93,u,k+93,gold,2)
    }
    roof(g,p,lit);
    shape(g,p.paint,[76,151,119,157,168,161,217,157,260,151,255,163,168,175,81,163]);
    path(g,gold,[78,153,120,159,168,163,217,159,256,153],2);
    path(g,p.glint,[83,160,168,172,253,160]);
    for(const x of [84,103,126,146,168,190,210,233,252]){
      const y=Math.round(168-Math.abs(x-168)*.117);dot(x,y,2,2,honey);dot(x,y,1,1,ochre)
    }
    box(152,175,32,6,p.edge);box(154,175,28,2,gold);
    for(const x of [80,256])tassel(g,x,57,29,p.paint)
  }
  const still={pages:originals,lit:true,front:0,tone:0};
  for(const id of coverIds)Q.covers[id]=()=>Q.coverCanvas('data-ltn="'+id+'"',W,166);

  const canvas=(id,alt,w=80,h=96)=>'<canvas width="'+w+'" height="'+h+'" data-ltn="'+id+'" '+
    (alt?'role="img" aria-label="'+esc(alt)+'"':'aria-hidden="true"')+'></canvas>';
  const row=(...items)=>'<div class="ltn-row">'+items.join('')+'</div>';
  const note=txt=>'<div class="ltn-note" role="status">'+txt+'</div>';
  const streetLink=()=>a('ltnMarket','回庙会街');
  const toWheel=()=>a('ltnWheel','去装走马灯','primary');
  const status=(s,j)=>at(s,j)>=0?titles[at(s,j)]:picked(s,j)?'画样收在袋里':'还没取纸';
  function market(s){
    const stops=routes.map((id,i)=>
      '<button type="button" data-go="'+id+'"><b>'+stalls[i]+'</b><span>'+(S.guest?'逛一逛':status(s,i))+'</span></button>').join('');
    return '<div class="ltn-market">'+canvas('ltnMarket','有灯串的庙会街。左边是眼镜铺，中间发糖纸，右边挂着桃子灯。',W,166)+
      '<div class="ltn-stops">'+stops+'</div></div>'+
      row(toWheel(),a('ltnSlip','六个圆的收据'),a('sgnLamp-6','谁坐过那张矮凳'))
  }
  function paperPair(s,j,small=false){
    const choices=[j*2,j*2+1].map(n=>{
      const art=canvas(n,'')+'<span>'+titles[n]+'</span>';
      if(S.guest)return '<div>'+art+'</div>';
      return '<button type="button" data-act="ltnPick" data-val="'+n+'" aria-pressed="'+(at(s,j)===n)+'">'+art+'</button>'
    }).join('');
    return '<div class="ltn-pair'+(small?' ltn-mini':'')+'" role="group" aria-label="'+stalls[j]+' · 两幅画样">'+choices+'</div>'
  }
  function take(s,j){
    const pair=paperPair(s,j);
    if(S.guest)return pair;
    const next=routes.findIndex((_,k)=>k!==j&&!picked(s,k)),which=at(s,j);
    return pair+note(which<0?'点一张带走，另一张也收进纸袋。':'已装上「'+titles[which]+'」。两幅画都取到了，随时能换。')+
      row(streetLink(),next===-1?toWheel():a(routes[next],'下一摊　'+stalls[next],'primary'),next===-1?'':a('ltnWheel','去试装'))
  }
  const hasAll=s=>pages(s).every(n=>n!==-1);
  const good=s=>pages(s).every((n,i)=>n===originals[i]);
  function kept(s){
    if(!s.done||!s.saved||!hasAll(s.saved))return still;
    return {pages:pages(s.saved),front:idx(s.saved.front),tone:idx(s.saved.tone),lit:true}
  }
  const warm=d=>(d.lit?'亮灯':'熄灯')+'　·　正面是'+(titles[at(d,idx(d.front))]||'空窗');
  const sign=(s,home)=>home?kept(s):s;
  const label=d=>'六面走马灯。'+warm(d)+'。装着'+names(d)+'。';
  function viewer(d,workbench=false){
    const play='<button type="button" class="tool" data-act="ltnPlay" data-val="" aria-pressed="false" aria-keyshortcuts="Escape">'+
      (reduce?'逐面看':'<span class="ltn-rotate">转一圈</span><span class="ltn-step">逐面看</span>')+'</button>';
    const controls=b('ltnTurn','← 上一面','-1','tool','aria-keyshortcuts="ArrowLeft"')+
      b('ltnTurn','下一面 →','1','tool','aria-keyshortcuts="ArrowRight"')+play+
      (workbench?b('ltnLight',d.lit?'熄灯':'点亮灯','','tool','aria-pressed="'+!!d.lit+'"'):'');
    return '<div class="ltn-stand"><div class="ltn-stage">'+canvas('turn',label(d),W,H)+'</div>'+
      '<div class="ltn-strip" aria-live="polite">'+warm(d)+' <span>← → 拨灯</span></div>'+
      '<div class="ltn-row'+(workbench?' ltn-controls':'')+'">'+controls+'</div></div>'
  }
  const feedback={
    missing:'还有空窗。取过的画能从纸袋里重新装，没有的请去摊位挑。',
    cat:'眼镜铺要醒着的那只，瞧瞧镜框往哪边歪。',
    mint:'中摊提醒你，兔子吃的是薄荷糖。绿色糖纸还在袋底。',
    peach:'西头想要小朋友弯的那个竹圈，顶上有个小凹口。',
    dark:'画纸已经齐了，点亮它看看。',
    test:'还差试转。拨动一面，让背后的画也见见光。',
    sent:'六张小图都送到了。原来问价的那一楼，有人留了回话。',
    saved:'这一盏挂到一寸光的灯棚了。老楼里还留着最早的三幅画。',
    empty:'这一对灯片收回了纸袋，点下面的画就能装回去。'
  };
  function workshop(s){
    if(S.guest)return '<div class="ltn-stage">'+canvas('gift',label(still),W,H)+'</div>'+note('灯棚展样 · 桃二的庙会街');
    const j=idx(s.front),done=s.done;
    const tabs=stalls.map((label,i)=>'<button type="button" data-act="ltnFace" data-val="'+i+'" aria-pressed="'+(i===j)+'"><b>'+label+'</b><span>'+status(s,i)+'</span></button>').join('');
    const rack='<div class="ltn-tabs" role="group" aria-label="转到哪一面">'+tabs+'</div>';
    const part=picked(s,j)?paperPair(s,j,true)+
      row(at(s,j)>=0?b('ltnLift','拆下这一对'):'',a(routes[j],'回摊位看原话')):
      '<div class="ltn-empty">这袋灯片还没取。'+row(a(routes[j],'去'+stalls[j]+'取灯片','primary'),a('ltnMarket','从街口逛起'))+'</div>';
    const colorswitch=done?'<div class="ltn-paint"><b>换个灯架</b>'+row(...colors.map(({name},i)=>b('ltnTone',name,i,'tool','aria-pressed="'+(idx(s.tone)===i)+'"')))+'</div>':'';
    const message=Object.hasOwn(feedback,s.hint)?feedback[s.hint]:done?'随你换画、换灯架，选好可以挂在灯棚。':
      '找齐歪眼镜、薄荷兔和桃灯。亮灯拨一面，再给问价的人回话。';
    const menu='<div class="ltn-card"><b>灯片袋　/　'+stalls[j]+'</b>'+part+colorswitch+'</div>';
    const finish=done?row(b('ltnKeep','换挂到灯棚','','primary'),a('sgnLamp','看灯棚'),a('sgnThread-10','看旧楼回话')):
      row(b('ltnSend','给问价的人回话','','primary'),a('ltnMarket','逛庙会街'));
    return '<div class="ltn-kit"><div class="ltn-title">一寸光的灯棚　·　六面走马灯</div>'+rack+
      '<div class="ltn-work">'+viewer(s,true)+menu+'</div>'+
      '<div class="ltn-actions">'+finish+'</div>'+note(message)+'</div>'
  }
  function panel(id){
    const s=state(),j=routes.indexOf(id);
    if(j>=0)return take(s,j);
    switch(id){
      case 'ltnMarket':return market(s);
      case 'ltnSlip':case 'ltnBill':{
        const back=id==='ltnSlip'&&s.back;
        return '<figure class="ltn-ticket">'+canvas(back?'back':'coins',back?'六份印好的小灯片，一份带三幅画。':'六枚一块钱的硬币，底下画着同样大的圆。',240,114)+
          '<figcaption>'+(back?'桃二在每份折好的小图上留了一朵花。':'六枚一元硬币　·　摊开再数一遍')+'</figcaption></figure>'+
          row(id==='ltnBill'?a('ltnMarket','看看他画的庙会街','primary'):S.guest?'':b('ltnFlip',back?'看硬币':'翻过来看印好的纸'),id==='ltnBill'?a('sgnThread-10','回问价那层'):toWheel())
      }
      case 'ltnWheel':return workshop(s);
      case 'sgnThread-10':return s.done?'<div class="ltn-reply"><b>折耳朵　·　2022 年 2 月 15 日补在这里</b><div>灯还卖，愿意来糊的孩子都给留座。桃二那回没花一分钱。六块钱后来全拿去印庙会图，六个守摊的人各拿一张，连印图的人也有。</div>'+
        '<div class="ltn-stage">'+canvas('gift',label(still),W,H)+'</div>'+row(a('ltnSlip','翻那张收据'),a('sgnLamp','看一寸光挂的灯'),toWheel())+'</div>':'';
      case 'sgnLamp':return s.done?'<div class="ltn-reply"><b>一寸光　·　给你留的那一寸窗台</b><div>今晚挂'+theme(kept(s)).name+'的灯架。拨一下，巷口的人也能换个样子看。</div>'+
        viewer(kept(s))+row(a('ltnWheel','换灯片和灯架'),a('ltnSock','找做桃子灯的孩子'))+'</div>':'';
      case 'ltnSock':return s.done?note('今天我不用值班了。站在灯棚对面看了一会儿，有人从里头指给我看我画的桃子。')+row(a('sgnLamp','我也去看一眼'),a('sgnThread-10','袜子里那点钱')):'';
      default:return ''
    }
  }
  function proof(c,j){
    const g=art(c,W,166),{box,ctx}=g;
    g.grad(0,166,'#493049','#955048');
    for(let i=0;i<2;i++){
      box(42+136*i,12,126,151,ink);box(38+136*i,8,126,151,ivory);
      ctx.drawImage(tile(j*2+i),41+136*i,11,120,145)
    }
  }
  function show(c,d,angle=idx(d.front)){
    frame(c,d,angle);c.setAttribute('aria-label',label(d))
  }
  function hydrate(root){
    const s=state();
    for(const c of root.querySelectorAll('canvas[data-ltn]')){
      const tag=c.dataset.ltn,j=routes.indexOf(tag);
      if(j>=0){proof(c,j);continue}
      switch(tag){
        case 'turn':show(c,sign(s,c.closest('[data-ltn-panel]')?.dataset.ltnPanel==='sgnLamp'));break;
        case 'gift':show(c,still);break;
        case 'ltnMarket':fair(c);break;
        case 'coins':case 'back':receipt(c,tag==='back');break;
        default:c.getContext('2d').drawImage(tile(+tag),0,0)
      }
    }
    for(const el of root.querySelectorAll('.ltn-stand'))el.onkeydown=keys
  }
  function keys(e){
    if(e.altKey||e.ctrlKey||e.metaKey||S.guest)return;
    const k=e.key;
    if(k==='Escape'&&playing){e.preventDefault();e.stopPropagation();stop(true);return}
    if(k!=='ArrowLeft'&&k!=='ArrowRight')return;
    e.preventDefault();e.stopPropagation();
    const btn=e.currentTarget.querySelector('[data-act=ltnTurn][data-val="'+(k==='ArrowLeft'?-1:1)+'"]');
    btn?.focus({preventScroll:true});btn?.click()
  }
  function report(s,keep){
    if(!hasAll(s)){
      s.front=pages(s).indexOf(-1);return 'missing'
    }
    if(!keep&&!good(s)){
      s.front=pages(s).findIndex((n,j)=>n!==originals[j]);return ['cat','mint','peach'][s.front]
    }
    if(!s.lit)return 'dark';
    if(!keep&&!s.tested)return 'test';
    s.done=true;
    s.saved={pages:pages(s),front:idx(s.front),tone:idx(s.tone),lit:true};
    return keep?'saved':'sent'
  }
  function refreshPanel(root,button,key,val,s){
    const active=document.activeElement,focused=button===active,keyboard=button.matches(':focus-visible');
    const restore=!focused&&root.contains(active)?[...root.querySelectorAll('button')].indexOf(active):-1;
    const id=root.dataset.ltnPanel;
    root.innerHTML=panel(id);hydrate(root);
    let next=[...root.querySelectorAll('[data-act]')].find(b=>b.dataset.act===key&&b.dataset.val===val);
    if(key==='ltnSend'&&s.done)next=root.querySelector('[data-go="sgnThread-10"]');
    if(key==='ltnKeep'&&s.hint==='saved')next=root.querySelector('[data-go=sgnLamp]');
    if(key==='ltnSend'||key==='ltnKeep'){
      if(s.hint==='missing'||['cat','mint','peach'].includes(s.hint))
        next=root.querySelector('.ltn-card [data-act=ltnPick],.ltn-empty [data-go]');
      if(s.hint==='dark')next=root.querySelector('[data-act=ltnLight]');
      if(s.hint==='test')next=root.querySelector('[data-act=ltnTurn][data-val="1"]')
    }
    if(key==='ltnLift')next=root.querySelector('[data-act=ltnPick]');
    if(focused)next?.focus({preventScroll:true});
    else if(restore>=0)root.querySelectorAll('button')[restore]?.focus({preventScroll:true});
    if(keyboard||key==='ltnKeep'||key==='ltnSend')next?.scrollIntoView({block:'nearest',inline:'nearest'})
  }
  // 动画仅由转灯按钮启动，手动翻面不依赖计时。离页只记最后停稳的那一面。
  let playing=null;
  function advance(s,home,n){
    const d=home?(s.saved=kept(s)):s;
    d.front=(idx(d.front)+n+6)%3;
    if(!home&&d.lit&&hasAll(d)&&n!==0)s.tested=true;
    if(!home)s.hint=''
  }
  function stop(update){
    if(!playing)return;
    const {handle,s,home,button,root,t}=playing;playing=null;cancelAnimationFrame(handle);
    if(state()!==s||!root.isConnected)return;
    advance(s,home,Math.round(t));
    if(update){refreshPanel(root,button,'ltnPlay','',s);persist()}
  }
  function spin(s,root,button,home){
    const c=root.querySelector('[data-ltn=turn]'),d=sign(s,home),angle=idx(d.front),start=performance.now();
    const strip=root.querySelector('.ltn-strip');
    const movie=playing={s,button,root,home,t:0,handle:0};
    button.textContent='暂停';button.setAttribute('aria-pressed','true');strip.textContent='转灯中　·　按 Esc 或点暂停';
    let last=-100;
    function tick(now){
      if(playing!==movie)return;
      if(!c.isConnected||S.guest||S.hidden||S.quiet||document.hidden||dlg.open){stop(true);return}
      movie.t=Math.min(6,(now-start)/1220);
      if(movie.t===6){stop(true);return}
      if(now-last>=32){frame(c,d,angle+movie.t);last=now}
      movie.handle=requestAnimationFrame(tick)
    }
    movie.handle=requestAnimationFrame(tick)
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop(true)});
  Q.modules.push({
    block(r){
      if(!r.id.startsWith('ltn')&&r.id!=='sgnThread-10'&&r.id!=='sgnLamp')return '';
      const html=panel(r.id);
      return html?'<section class="ltn" data-ltn-panel="'+r.id+'">'+html+'</section>':''
    },
    hydrate,
    leave(){stop(false)},
    action(key,val,button){
      if(!key.startsWith('ltn')||S.guest)return false;
      const root=button?.closest('[data-ltn-panel]');
      if(!root)return false;
      if(playing&&key==='ltnPlay'){stop(true);return true}
      stop(false);
      const s=state(),n=+val,id=root.dataset.ltnPanel,home=id==='sgnLamp';
      S.tasks.ltn=s;s.hint='';
      switch(key){
        case 'ltnPick':{
          const j=Math.floor(n/2);if(n!==idx(n,6))return false;
          s.bags=(+s.bags||0)|(1<<j);s.pages=pages(s);s.pages[j]=n;s.front=j;s.tested=false;
          break
        }
        case 'ltnLift':s.pages=pages(s);s.pages[idx(s.front)]=-1;s.tested=false;s.hint='empty';break;
        case 'ltnFlip':s.back=!s.back;break;
        case 'ltnFace':s.front=idx(n);break;
        case 'ltnLight':s.lit=!s.lit;break;
        case 'ltnTone':if(s.done)s.tone=idx(n);break;
        case 'ltnTurn':advance(s,home,n);break;
        case 'ltnPlay':
          if(reduce||S.quiet)advance(s,home,1);
          else{spin(s,root,button,home);return true}
          break;
        case 'ltnSend':s.hint=report(s,false);break;
        case 'ltnKeep':if(s.done)s.hint=report(s,true);break;
        default:return false
      }
      refreshPanel(root,button,key,val,s);persist();
      if(s.hint)notify(feedback[s.hint]);
      return true
    }
  })
})();
