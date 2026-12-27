// 《借一只耳朵》当年的值机窗。2014 年已配好一只轮，袜子挡下坡。
// 后来听重播的人只看到背影，送到玻璃另一边的东西要从棚内才看得清。
(() => {
  'use strict';
  const F='鱼尾纹',R='修琴佬',T='电波糖',D='发条司机';
  const add=(src,to,title)=>(Q.more[src]??=[]).push([to,title]);
  const entry=(id,site,title,who,date,text,options)=>{
    Q.page(id,site,title,who,date,text,options);
    return (author,time,line,links=[])=>Q.reply(id,author||who,time,line,{links})
  };
  add('rhsCab-1','clkWheel','配的哪一只轮？有张旧照');
  add('rhsCab-2','clkGlass','那条袜子后来上了电台');
  add('bkfSill-3','clkPencil','铅笔尖上缠着的那一小圈');
  add('hutreed-5','clkBench','钳子送到隔壁修钟摊没有');
  add('radio','clkRun','旧栏目 · 玻璃背后那只会走的闹钟');
  Q.people[F]={id:'clkBench',ico:'star',sig:'手腕借我，表带还差一孔。',online:'傍晚收摊前，巷口路灯亮起来那会儿',
    hobby:'攒旧表带，模仿客人学报时鸟叫',friends:[R,T,D],
    avatars:['2007 夹在眉毛上的目镜','2012 短一截的绿表带','2021 藏进铁盒的黄鸟']};
  Q.doorbell.clkBench=[
    '看看几点？我这个摊有十五只表，全围着你，挑个喜欢的说。',
    '最边上那只怎么倒着走？',
    '给隔壁剃头的装的。你坐他那把椅子上一照镜子，刚好看正。剪不剪头都可以去坐。',
    'clkCall','还有个人，专程来借我这双眉毛'
  ];
  Q.echoPlace(D,t=>t.clk?.done,'rhsCab-1','少条腿的闹钟把背面也捎来了');

  const bench=entry('clkBench','home','修钟摊请人，眉毛得会使劲',F,'2007-10-09 17:21',
    '收了只夹在眼窝里的目镜。只要笑一下，目镜就跟着滚下去。下午一位婆婆学她家报时鸟叫，叫得真像，害我满地找眼睛。招个人坐我旁边，替我笑。',{
      skin:'lemon',tags:'修钟摊 修表摊 钟表铺 修闹钟 老钟表 发条 目镜 眉毛 鱼尾纹'});
  bench(R,'2007-10-09 17:40','把摊子往我家挪三尺，我练口琴有人笑，你瞧仔细了再学。');
  bench('','2007-10-09 17:58','上个月就是挨着你。客人说家里的钟走调，能不能给调到降半音。');
  bench('','2012-04-18 17:31','给电台送了三只钟。回来少了一截绿表带，有没有人看见？');
  bench(T,'2012-04-18 20:18','搭在玻璃缝里。你说哪边都能看清，我这边只看见一排小眼。');
  bench('','2012-04-19 17:52','那你往左挪。最小那眼是我替我女儿打的，她现在也能扣到大人那格了。');
  bench(D,'2015-03-05 16:32','借摊上一只小碟子，我钟肚子里的东西得分两碟装。');
  bench('','2015-03-05 17:09','白碟底下还粘着个钟脚，洗碗的都当成老姜皮了。');
  bench('','2017-11-06 17:34','这条街总算修好了。以前来配表镜的走到路口，一颠，又要多配一块。');
  bench('','2021-05-16 18:05','婆婆把整只报时鸟带来了。拆下来装在饼干盒里。我在铁皮盖上给它开了个天窗。');

  const column=entry('clkColumn','radio','晚饭以后，借一只耳朵',R,'2007-10-12 19:46',
    '小台征笑话，一人讲一段。隔壁的师傅说他那儿成天有好事，麻烦是他说的时候手不能停。我就把话筒搁他装表带的篮子里了。',{
      tags:'征笑话 借一只耳朵 江面电台 晚饭以后 钟表店',links:[['clkBench','先去见见这位师傅']]});
  column(F,'2007-10-12 20:05','还以为你来帮我找目镜。收摊以后听人说，我把每个牌子的价钱都报了一遍。');
  column('','2007-10-12 20:24','那一段没放。篮子挨着你膝盖，起身的动静倒留了一大截。');
  column(F,'2007-10-13 17:23','我给小台留个现成的。有个人嫌表一天慢一分钟，问我能不能先把明年的给补上。');
  column('','2007-10-13 19:54','您怎么说？');
  column(F,'2007-10-14 17:50','我说能，顺便把明年的工钱结一结。');
  column('','2007-10-14 19:39','电话都打到我铺子里来了。有位赶着结钱的，问明年修琴还是不是这个价。');

  const call=entry('clkCall','radio','我念到最后一句，该往哪儿看',T,'2012-04-19 20:16',
    '前几天试念一段修表师傅的笑话，念完只听见自己咽口水。隔壁的几位，你们听着有意思，能不能让我看出来？那块玻璃上只有我自己。',{
      tags:'隔音玻璃 讲笑话 话筒 录音间 借一只耳朵',
      links:[['clkColumn','师傅当年讨工钱那一段'],['clkBench-4','能看见绿表带了']]});
  call(F,'2012-04-19 20:27','给你挤一下眉毛？目镜可以先摘下来。');
  call('','2012-04-19 20:31','劳您费点劲。刚才试了一下，我坐着，你站着，您那个高度能看见两颗扣子。');
  call(R,'2012-04-20 09:29','椅子给你垫高两寸。昨晚你要水，我在外面以为你在叫我吹一段。');
  call(D,'2012-04-20 18:27','我在窗台上搁一辆车行不行？讲到最后让它过来，车里坐满人。');
  call('','2012-04-20 19:47','请问贵车什么尺寸？');
  call(D,'2012-04-20 19:56','一块大橡皮。放倒了能坐两个，立起来坐一个高的。');
  call(F,'2012-04-21 17:16','如果用我的橡皮，只有轮胎那么大。我上午给人擦掉了三年的旧账。');

  const slot=entry('clkSlot','radio','片尾那五分钟，值机窗留一格',T,'2012-04-21 20:26',
    '《借一只耳朵》重开，试排三格。七点半打招呼，往后过五分钟，收住最后一个字，抬头看玻璃。再过五分钟才报明日的题。',{
      tags:'节目格 借一只耳朵 七点半 19:35 七点三十五 值机单 闹铃',
      detail:'给窗台上的老伙计留张便条。要动，挑我抬头那一格动。太早顾不上看，太晚我已经挪到旁边拆明天的信了。',
      links:[['clkCall','第一次试念，我看见了谁']]});
  slot(R,'2012-04-22 09:01','七点半是我的口琴先来。换气的那下准保听得清。');
  slot('','2012-04-22 09:26','你吹一小段就行。上回我等你换气，手里一封信快搓成线了。');
  slot(D,'2012-04-22 19:27','分针压住七的时候？我拿铅笔给七打个小点。');
  slot(F,'2012-04-22 19:32','铅笔借你。笔头不要削得太细，我还要拿它穿表带。');
  slot('','2015-03-07 19:43','沿用中间那一格。念完笑话我往前靠了靠，鼻子差点磕在玻璃上。');
  slot(R,'2017-11-06 19:07','抽屉里有一份铅笔稿。我送过去的时候就有那个点，你们收着。');
  slot(D,'2021-05-17 20:36','原来是我点的。我盯了半天，刚刚还想去借橡皮。');

  const wheel=entry('clkWheel','pic','右脚配好了，借你一粒轮子',R,'2015-03-05 19:14',
    '发条司机说打铃就往外跑。我把去年给他试过的三样东西并在这儿。木头留个方印，光铜圈打滑，外头箍一圈蓝胶的，走过纸面会留下两条浅蓝线。',{
      tags:'配轮子 闹钟少条腿 蓝胶轮 黄铜轮 钟脚 修琴佬 修钟摊 发条司机',
      detail:'两点钟方向有个小豁口的那粒，已经交车。用过的袜子别洗，看看袜尖上粘了什么颜色。',
      links:[['rhsCab-1','答应配轮子的那天'],['rhsCab-2','拿回家试过的回条']]});
  wheel(D,'2015-03-05 19:28','右边是轮子，左边那条腿下面垫了半颗塑料扣，光得能照见人。');
  wheel(F,'2015-03-05 19:49','剩下那颗铜的留给我吧，转一圈就亮一下，挂在摊口显眼。');
  wheel('','2015-03-05 20:06','去白碟里挑一挑，方的也拿走。');
  wheel(T,'2015-03-05 20:12','今天擦桌子，手上两道蓝。好消息，钟跑过的地方，灰擦得比我干净。');
  wheel(D,'2015-03-05 21:03','袜尖上也有。怪不得我妈以为我把圆珠笔放进洗衣机了。');
  wheel('','2017-11-06 09:19','隔年给它换了一圈胶。新胶厚，左腿的扣子换了件大衣上的。');
  wheel(D,'2021-05-16 17:40','大衣还在。少了一颗扣子的位置，我爸拿来别公交卡了。');

  const glass=entry('clkGlass','pic','袜子挪一寸，玻璃就少一半',D,'2015-03-06 18:40',
    '控制间的桌子有点斜。我让钟从左往右走，玻璃正当中贴一截白胶布，轮子刚压到白线就得让它刹住。袜子放远了，钟一头扎进右边那摞稿子。',{
      tags:'袜子挡下坡 袜尖 窗台 刹车 垫脚 白线 录音室 玻璃 走钟',
      detail:'左端有一道帘，中间一方玻璃，右边是稿子。只隔着胳膊那么长，坐在话筒前的人能看见的地方跟我家鱼缸差不多宽。',
      links:[['clkWheel','这条蓝印是哪来的'],['rhsCab-2','第一次拿袜子挡下坡']]});
  glass(T,'2015-03-06 18:52','左边我是看不见。昨天你掀帘子问我看见没有，倒是看见你半只袖子。');
  glass(F,'2015-03-06 19:13','白胶布贴直一点。修表的人见了歪线，手痒。');
  glass('','2015-03-06 19:21','我有把小尺子，靠着边量过了，您歪头看的。');
  glass(R,'2015-03-06 19:38','我站你这边瞧了瞧。正好挡住钟的半截，底下那只袜子一点没露。');
  glass('','2015-03-06 20:07','袜子是新的！包装袋我也留着，明天拿来给你检查。');
  glass(T,'2015-03-07 18:29','今晚不要来回试了。帘子每动一回，我就得把嘴里的桂圆核吐出来。');

  const air=entry('clkAir','radio','第七回，修表匠回家先问什么',T,'2015-03-07 20:01',
    '今晚轮到鱼尾纹他女儿写的这封。她爸每天给别人修表，一到家先问她几点。她指着墙上一排钟说，你不能自己看吗？她爸把眼镜摘了，说，我下班了。',{
      tags:'第七回 修表匠 修钟 闹钟 台词 我下班了 玻璃后面 借一只耳朵',
      links:[['clkSlot','这期几点抬头'],['clkGlass','值机窗那条白线'],['clkBench','信里那位父亲']]});
  air(F,'2015-03-07 20:18','我确实问了，我也确实下班了。这孩子昨天还问我，写稿费给不给报销。');
  air('','2015-03-07 20:26','师傅您猜，最后四个字我念了几回？');
  air(F,'2015-03-07 20:31','刚才听了两回。莫非你跟我一样，盯不住小字？');
  air('','2015-03-07 20:34','第一回是照着信念。第二回是窗台那位出来，我冲着它又说了一遍。');
  air(D,'2015-03-07 20:36','你指着这边，我差点跟着把钟收了。');
  air(R,'2015-03-07 21:06','铃在外头响。我回家拿耳机听重播，里面只能听到你在吸气。');
  air('','2015-03-07 21:21','播完了我还在想，两回都留着。听第二回我嗓子里有几颗糖。');
  air(D,'2017-11-06 20:55','我又翻了桌下那只纸箱。信封底下写着师傅亲收，明天给他捎去。');

  const rumor=entry('clkRumor','forum','台里以前是不是拿闹钟催人',D,'2017-11-06 20:39',
    '刚才跟人说起旧节目。有人说一到点就给念信的人摇铃，催他把话收短点。我是把钟推过去的那个人，清楚记得那天她还多说了一句。有人看过另一面吗？',{
      board:'本地茶馆',tags:'催下台 会走的闹钟 走路的闹钟 催人 闹钟背面 电台',
      links:[['clkAir','一封信最后多出来的几个字'],['clkWheel','这只轮子'],['clkGlass','桌子上留的印子']]});
  rumor(R,'2017-11-06 20:51','坐在外面当然只看得见针。我得顾着量它走了多远，没挪过地方。');
  rumor(F,'2017-11-06 21:07','我看过，后来有人来换表带，让我跑了一趟。再回去桌子空了。');
  rumor('','2017-11-06 21:25','我爸也看过。他说你们大半夜的，拆了谁家的挂历？');
  rumor(F,'2017-11-07 17:44','挂历的背面有用。我女儿拿我那支最粗的笔，一下就把墨水吃干了。');
  rumor(T,'2017-11-07 19:48','我坐在里头。你说催我，我印象里就数那天不想下班。');
  rumor(R,'2017-11-07 20:14','我收摊过去找钟。稿纸边角沾到一点黑墨，印在袖子上像半根眉毛。');
  rumor('','2017-11-07 20:40','那截袖子洗了没有？我把钟翻过来，只剩两条粘纸的印。');

  const fold=entry('clkFold','radio','给值机窗换玻璃，夹缝里有张纸',F,'2021-05-17 17:46',
    '去台里取送修的挂钟，顺便把玻璃底下的半张旧挂历取回来了。闺女说当年还有另一半，让我问问，谁家里有一截带眉毛的七月？',{
      tags:'旧挂历 修钟铺 眉毛 藏在玻璃底下 借一只耳朵',
      links:[['clkRumor','有人说是催人下台'],['clkCall','那年她还找我借过眉毛']]});
  fold(D,'2021-05-17 18:10','你把六月翻过来看看。我那天粘纸，背面朝外，生怕让人看见菜谱。');
  fold('','2021-05-17 18:54','带菜谱那张是八月。六月背后靠右有个小月牙。');
  fold(R,'2021-05-17 19:12','旧袖子还在，棉布软得很，拿来包了支短笛。袖口这道墨往上翘的。');
  fold(T,'2021-05-17 19:25','你们拼的时候把我也算上。我从储物柜带回一张七月，边上有个四方的缺口。');
  fold('','2021-05-17 19:33','闺女跟我比画了，四方的是她当时拿剪刀挖的，给后面的钥匙留地方。');
  fold(T,'2021-05-17 19:57','小纸片先寄你。我拿到手的时候，窗外有人正把钟往左边搬。那张纸在向我鞠躬。');
  fold(D,'2021-05-17 20:44','我这就去借把新尺子，咱们照原来的角度看。');

  const pencil=entry('clkPencil','pic','铅笔尖上长出来的弹簧',D,'2023-08-17 12:18',
    '取后盖的时候，一根小弹簧挂在笔尖上了。刚刚跟西窗那边讨了个空茶叶罐。把它放进去再来看啊，桌上一震，指不定它往谁的书里钻。',{
      tags:'铅笔弹簧 铅笔尖 小弹簧 茶叶罐 发条司机 闹钟 修表 挂历',
      links:[['bkfSill-3','我在西窗借的罐子'],['clkFold','上回大家凑起来的两张挂历']]});
  pencil(F,'2023-08-17 12:26','罐子归你，盖子借我。东西放在深的地方，我俯下去，放大镜也要跟着掉。');
  pencil(T,'2023-08-17 12:31','我今晚回去替班，想从玻璃里面再看一回。');
  pencil(R,'2023-08-17 12:43','带着那只袜子来。洗得快透亮了，好在上头的蓝印子还没掉。');
  pencil('','2023-08-17 13:12','修好啦。刚才弹簧挂着的地方，正好顶住闹铃的扳手。它一走，扳手就趴下睡了。');
  pencil(F,'2023-08-17 13:30','盖子里剩下的两颗螺母还我就行。妹子拎来只八音盒，这会儿跟你抢小零件呢。');

  const run=entry('clkRun','radio','会走的闹钟，替谁上的夜班',D,'2023-08-17 15:08',
    '按旧照片搭了一段窗台。给闹钟配只轮子，拨到念信的人抬头那一格，再把袜子往下坡一搁。打铃后，换个座位，到玻璃里面看看。',{
      tags:'闹钟 闹中 闹种 闹鈡 鬧鐘 闹钟轮子 修闹钟 发条司机的闹钟 修钟摊 修钟铺 修表 修表摊 钟表摊 修琴佬 会走的钟 会走的闹钟 电台闹钟 拨针 转闹钟 校准闹钟 讲笑话',
      detail:'两间屋子，桌面靠着玻璃。钟面朝外，拿茶叶罐的人看得见针。人坐到话筒前，眼前只剩玻璃正中那一格。记不清位置，点照片瞧瞧当年留下的印子。',
      links:[['clkRumor','为什么有人说是催人'],['clkAir','那段笑话全文'],['clkPencil','今天捡到的小零件'],['rhsCab-1','借我一只车轮的人']]});
  run(R,'2023-08-17 15:17','左脚还是大衣扣，交车前没换过。我在钟肚子上签字了，得仰着看。');
  run(F,'2023-08-17 15:32','小伙子把我摊上一排抽屉都画进去了。第二排靠边上那个，抽的时候得往上提一下。');
  run('','2023-08-17 15:39','提了一下。原来您收了我三颗钟脚，赶快结账。');
  run(T,'2023-08-17 16:07','节目格我找到了，照老表走就行。坐到话筒前记得先等帘子动。',[['clkSlot','我当时看窗的时间']] );
  run('','2023-08-17 16:23','那支笔也送回去了。借来的时候还挺长，拿来描了两条眉毛，还回去得用三根手指捏着。');
  for(const id of ['clkBench','clkColumn','clkCall','clkSlot','clkWheel','clkGlass','clkAir','clkRumor','clkFold','clkPencil'])
    add(id,'clkRun','借那只钟，在值机窗前走一趟');
  add('clkColumn','clkAir','后来播过修表师傅的家书');
  add('clkBench','clkPencil','那位借小碟子的又来了');
  add('clkRumor','clkFold','几年后换玻璃时的发现');

  const ink='#211e3b',deep='#34234b',navy='#163952',slate='#426385',sky='#8bceed',pale='#d9f3f6',
    brass='#e9933e',gold='#ffca60',cream='#fff4b5',umber='#87402b',wine='#752e44',rust='#b54c38',
    red='#f24c45',blush='#ff9383',snow='#fffbe4',mint='#70e8c1',sea='#288b8c',pine='#135765';
  const W=336,H=194,rad=Math.PI/6;
  const stops=['左边帘子','中间白线','右边稿纸'],wheels=['方木脚','光铜轮','蓝胶轮'];
  const options=['鱼尾纹','八字胡','两颗门牙'];
  const mod=n=>(n+12)%12;
  const valid=(n,max=3)=>Number.isInteger(n)&&n>=0&&n<max;
  const hand=s=>valid(s.hand,12)?s.hand:6;
  const wheelAt=s=>valid(s.wheel)?s.wheel:-1;
  const brake=s=>valid(s.sock)?s.sock:0;
  const face=s=>s.done&&valid(s.face)?s.face:0;
  const time=m=>'19:'+String(m*5).padStart(2,'0');
  const state=()=>!S.guest&&S.tasks.clk&&typeof S.tasks.clk==='object'&&!Array.isArray(S.tasks.clk)?S.tasks.clk:{};
  function path(g,pts,color=ink,size=1){
    for(let i=2;i<pts.length;i+=2)g.line(pts[i-2],pts[i-1],pts[i],pts[i+1],color,size)
  }
  function shape(g,pts,color,edge=ink){
    g.poly(color,pts);path(g,[...pts,pts[0],pts[1]],edge)
  }
  function ring(g,x,y,r,col,lit,edge=ink){
    g.dot(x,y,r,r,edge);g.dot(x,y,r-1,r-1,col);
    if(lit&&r>3)g.dot(x-1,y-1,r-3,r-3,lit)
  }
  function dialLine(g,x,y,m,r,a,color,width=1){
    const u=Math.sin(m*rad),v=-Math.cos(m*rad);
    g.line(Math.round(x+r*u),Math.round(y+r*v),Math.round(x+a*u),Math.round(y+a*v),color,width)
  }
  const digits=['75557','26227','71747','71717','55711','74717','74757','71111','75757','75717'];
  function number(g,num,x,y,size,color){
    const s=String(num);
    x=Math.round(x-(4*s.length-1)*size/2);y=Math.round(y-2.5*size);
    for(const digit of s){
      for(let j=0;j<5;j++)for(let k=0;k<3;k++)if(+digits[digit][j]&(4>>k))
        g.box(x+k*size,y+j*size,size,size,color);
      x+=4*size
    }
  }
  function part(g,x,y,k,r,turn=0){
    const {box,line,dot}=g;
    if(k<0||k===0){
      box(x-r,y-r,2*r+1,2*r+1,ink);box(x-r+1,y-r+1,2*r-1,2*r-1,k<0?slate:umber);
      if(k<0){
        line(x-r+3,y-r+3,x+r-3,y+r-3,pale);line(x+r-3,y-r+3,x-r+3,y+r-3,pale);return
      }
      box(x-r+1,y-r+1,2*r-3,2*r-5,brass);
      for(let i=2;i<r*2-4;i+=4)box(x-r+i,y-r+3,1,Math.round(r*.87),umber);
      box(x-r+1,y-r+1,2*r-3,1,cream)
    }else{
      ring(g,x,y,r,k===1?umber:navy,k===1?gold:sky);
      if(k===2){
        ring(g,x,y,r-3,slate,null,pine);
        for(let i=0;i<12;i++)dialLine(g,x,y,i+turn,r-3,r-1,i%2?slate:pale);
        dialLine(g,x,y,2+turn,r-2,r,ink,2)
      }
      const n=k===1?r-2:r-5;
      dot(x,y,n,n,k===1?brass:gold);
      if(n>4){
        dot(x,y,n-2,n-2,k===1?umber:pine);
        for(let i=0;i<6;i++)dialLine(g,x,y,i*2+turn,2,n-1,gold,2)
      }
    }
    ring(g,x,y,r>=12?5:3,gold,cream);box(x-1,y,3,1,wine)
  }
  function eye(g,x,y){
    g.line(x+7,y+7,x+14,y+14,ink,4);g.line(x+7,y+7,x+14,y+14,brass,2);
    ring(g,x,y,11,brass,gold);ring(g,x,y,8,slate,sky);g.line(x-4,y-2,x-1,y-5,snow,2);g.pt(x+3,y+4,cream)
  }
  Q.portrait('夹在眉毛上的目镜',g=>{
    const {box,dot,line}=g;
    dot(20,17,13,14,umber);dot(20,18,12,13,'#ffbf88');
    path(g,[19,9,24,6,29,8],ink,2);path(g,[22,15,26,13,29,15],ink,2);
    box(24,16,3,3,wine);box(24,16,1,1,snow);
    path(g,[16,24,19,26,23,26,26,24],wine);
    dot(14,14,7,8,ink);shape(g,[13,6,19,18,13,26,3,10],navy);
    line(10,9,13,6,sky,2);ring(g,9,19,9,brass,gold);
    ring(g,9,19,6,slate,sky);line(5,17,8,14,pale,2);box(11,22,2,1,cream);
    path(g,[4,7,8,3,15,2,18,4],ink,2)
  });
  Q.portrait('短一截的绿表带',g=>{
    const {box,pt}=g;
    box(2,9,18,13,ink);box(3,10,16,11,pine);box(3,11,15,7,mint);
    for(let i=0;i<3;i++){box(5+i*5,14,2,2,navy);pt(5+i*5,13,cream)}
    path(g,[20,12,23,9,23,18,20,20],ink);
    box(25,10,5,13,ink);box(26,11,3,11,mint);
    g.star(23,5,cream,3);g.box(2,24,18,1,slate)
  });
  function bird(g,x,y){
    const {dot,box}=g;
    shape(g,[x+1,y,x+10,y-3,x+5,y+4],brass);
    dot(x,y,7,6,ink);dot(x,y,6,5,gold);ring(g,x-3,y-3,5,gold);
    box(x-6,y-5,2,2,ink);box(x-10,y-2,3,2,red);dot(x+2,y+1,3,2,brass);box(x-4,y-7,3,1,cream)
  }
  Q.portrait('藏进铁盒的黄鸟',g=>{
    const {box}=g;
    box(5,1,22,15,ink);box(6,2,20,13,sky);box(8,5,16,8,pine);
    bird(g,16,11);
    box(2,15,28,14,ink);box(3,16,26,12,sea);box(3,17,26,2,pale);box(6,20,20,6,pine);
    box(10,21,12,4,gold);box(12,22,8,2,umber)
  });

  // 放大镜下能看到打孔表带、灯、纸盒。钟面和静物分开画，拨针时只重画钟。
  const table=new Map(),surfaces=new WeakMap();
  function reuse(c,w,h){
    let g=surfaces.get(c);
    if(!g||g.c.width!==w||g.c.height!==h){g=art(c,w,h);surfaces.set(c,g)}
    return g
  }
  function base(name,w,h,draw){
    if(!table.has(name)){const g=art(null,w,h);draw(g);table.set(name,g.c)}
    return table.get(name)
  }
  function lumber(g,y,w,h){
    const {box,grad}=g;
    grad(y,h,'#ce7547','#9b503d','#743345');
    for(let i=0;i<68;i++)box(i*61%w,y+i*17%h,3+i%27,1,i%2?'#ffaf6049':'#5b273e61');
    box(0,y,w,2,ink);box(0,y+2,w,1,gold)
  }
  function tin(g,x,y,opened=false){
    const {box,dot,line}=g;
    dot(x,y+31,20,5,ink);dot(x,y+30,19,4,sea);
    box(x-20,y,41,31,ink);box(x-19,y+1,39,30,pine);box(x-14,y+1,22,30,sea);
    box(x-12,y+1,3,30,mint);box(x-19,y+25,39,2,gold);
    dot(x,y,20,6,ink);dot(x,y,19,5,brass);dot(x,y,15,3,opened?deep:gold);
    ring(g,x+1,y+16,8,brass,cream,wine);line(x+1,y+18,x+5,y+14,sea,2);
    box(x-4,y+14,5,2,pine);box(x+1,y+14,1,6,pine)
  }
  function drawers(g,x,y,cols,rows){
    const {box,dot}=g;
    for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
      let u=x+j*32,v=y+i*22;
      box(u,v,33,23,ink);box(u+1,v+1,30,20,wine);box(u+2,v+2,28,15,rust);
      box(u+2,v+2,28,2,brass);box(u+4,v+6,10,6,cream);box(u+6,v+8,6,1,umber);
      dot(u+21,v+12,4,4,ink);dot(u+21,v+11,3,3,brass);box(u+20,v+9,2,2,cream)
    }
  }
  function room(g){
    const {box,grad,dot,line,star,wire,glow}=g;
    grad(0,H,'#2f2b59','#985269','#ffba6d');
    for(let x=0;x<220;x+=14){
      const h=28+x*19%38;box(x,132-h,14,h,deep);box(x+3,123-h,2,12,ink);
      for(let j=0;j<4;j++)for(let k=0;k<2;k++)box(x+2+k*6,137-h+j*7,3,4,(x+k+j)%3?slate:gold)
    }
    for(let i=0;i<43;i++)star(i*23%220,i*17%63,pale,i%12?1:2);
    dot(73,36,14,14,cream);dot(79,32,13,13,'#574165');
    wire(1,16,199,53,14,ink);wire(2,20,215,36,22,ink);
    for(const x of [4,90,193]){box(x,0,8,135,ink);box(x+1,0,2,135,umber)}
    box(204,0,132,140,deep);drawers(g,208,9,4,6);box(202,0,134,6,ink);box(202,0,134,2,brass);
    lumber(g,131,W,H-131);
    dot(38,151,30,8,ink);dot(39,149,28,7,sea);dot(40,147,19,4,mint);
    path(g,[35,147,16,78,47,42],ink,7);path(g,[36,145,18,78,49,43],sea,3);
    ring(g,19,80,7,brass,cream);ring(g,51,46,8,sea,mint);
    shape(g,[48,58,79,59,97,77,79,86,45,88,37,86],pine);
    shape(g,[45,60,59,49,77,54,88,77,46,82],sea);
    line(52,60,48,75,mint,3);dot(66,83,31,6,ink);dot(66,83,29,4,gold);dot(64,85,21,4,cream);
    glow(64,102,62,'#ffec858c');glow(170,128,108,'#ffcb6682');
    tin(g,294,117);eye(g,258,164);part(g,304,172,1,12);
    ring(g,80,164,13,pine,mint);ring(g,80,164,9,umber);
    box(10,172,50,8,ink);box(11,173,48,6,sea);
    for(let j=0;j<7;j++)box(15+j*6,175,2,2,deep);
    line(8,183,56,183,gold);line(18,178,54,154,ink,3);line(19,179,52,157,cream)
  }
  function alarmBell(g,x,y,d){
    const {box,dot,line}=g;
    line(x,y,x-19*d,y+27,ink,6);line(x+1,y+1,x-19*d+1,y+28,brass,3);
    dot(x,y,21,17,ink);dot(x,y,19,15,umber);dot(x-1,y-3,17,12,brass);
    dot(x-5,y-7,9,5,gold);box(x-9,y-10,6,3,cream);
    box(x-2,y-21,6,5,ink);box(x-1,y-20,4,4,gold);
    line(x-21,y-2*d,x+20,y+8*d,ink,5);line(x-20,y-1*d,x+20,y+9*d,gold,2)
  }
  const X=165,Y=100;
  function clock(c,s){
    const g=reuse(c,W,H),{box,dot,line,ctx,star}=g,m=hand(s);
    ctx.drawImage(base('room',W,H,room),0,0);
    dot(X,177,78,10,'#2a1e39a2');dot(X,174,58,7,'#321c30c7');
    for(const d of [-1,1]){
      line(X+38*d,145,X+49*d,171,ink,7);line(X+40*d,147,X+51*d,171,gold,3);
      alarmBell(g,X+47*d,32,d)
    }
    dot(118,177,11,4,ink);dot(118,176,9,3,red);box(114,175,8,1,cream);
    part(g,216,171,wheelAt(s),10);
    ring(g,X,25,20,brass,gold);dot(X,25,15,15,ink);dot(X,25,14,14,'#554060');
    box(X-1,19,3,20,ink);box(X-9,17,19,8,ink);box(X-7,18,15,4,brass);box(X-7,18,7,2,cream);
    ring(g,X,Y,71,pine,sea);ring(g,X-1,Y-2,66,mint,sea,navy);
    ring(g,X,Y,60,brass,gold);ring(g,X,Y,56,'#eab65f',cream,wine);
    dot(X,Y,51,51,'#ffedb3');dot(X-1,Y-3,45,45,'#fff7ce');
    for(let j=0;j<60;j++)dialLine(g,X,Y,j/5,52,j%5?50:47,j%5?umber:deep,j%5?1:2);
    for(let j=1;j<=12;j++){
      const on=m===(j%12),x=X+Math.round(Math.sin(j*rad)*40),y=Y-Math.round(Math.cos(j*rad)*40);
      if(on)ring(g,x,y,9,rust,null,wine);
      number(g,j,x,y,2,on?snow:deep)
    }
    for(const d of [-1,1]){
      star(X+21*d,Y-7,brass,1);star(X+8*d,Y+24,brass,1);
      ring(g,X+63*d,Y,3,gold)
    }
    const h=7+m/12;
    dialLine(g,X-2,Y-2,h,-5,23,ink,5);
    dialLine(g,X-1,Y-1,h,6,21,pine,2);
    dialLine(g,X-1,Y-1,m,-12,32,wine,3);dialLine(g,X,Y,m,-10,32,red,2);
    ring(g,X,Y,6,brass,gold);ring(g,X,Y,3,wine);
    path(g,[105,76,109,67,118,56,127,48],pale,2);star(117,58,snow,3)
  }

  function spring(g,x,y,tilt=0){
    const {dot,line}=g;
    for(let i=0;i<8;i++){
      const u=x+tilt*i,v=y+i*4;
      line(u-6,v,u+6,v+3,ink,3);line(u-5,v,u+6,v+3,pale);
      dot(u-5,v+2,1,1,sky);dot(u+6,v+3,1,1,mint)
    }
  }
  function pencilArt(c,inside){
    const g=reuse(c,224,112),{box,line,dot,star}=g;
    lumber(g,0,224,112);drawers(g,-9,-5,8,2);
    box(25,49,121,56,wine);box(23,47,121,56,snow);
    for(let j=0;j<7;j++)box(23,53+7*j,121,1,sky);
    box(39,47,1,56,blush);
    eye(g,57,73);ring(g,97,89,9,brass,gold);ring(g,97,89,6,wine);
    shape(g,[109,59,117,19,125,59,125,102,109,102],gold);
    box(110,59,4,43,red);box(120,59,4,43,rust);box(111,53,12,6,brass);
    shape(g,[114,34,117,19,120,34],ink);
    tin(g,174,55,true);dot(182,89,20,5,ink);dot(182,88,19,4,gold);
    if(inside){spring(g,173,21);star(190,20,cream,3);star(156,31,snow,2)}
    else{spring(g,117,26);star(99,24,snow,3)}
    bird(g,32,39);part(g,196,89,1,12)
  }
  function wheelArt(c,i,single){
    const w=single?90:294,g=reuse(c,w,84),{box,line}=g;
    g.grad(0,84,navy,deep);
    for(let j=0;j<(single?1:3);j++){
      const k=single?i:j,u=j*98;
      box(u+1,3,88,78,ink);box(u+2,2,86,76,gold);box(u+4,4,82,72,'#ffe9ad');
      for(let n=0;n<7;n++)box(u+6,10+n*10,78,1,'#deb587');
      part(g,u+44,33,k,23);
      if(k===0)box(u+35,61,20,11,umber);
      if(k===1)path(g,[u+14,64,u+20,68,u+30,66,u+41,69,u+51,66,u+70,69],brass,2);
      if(k===2)for(const y of [62,68]){line(u+15,y,u+73,y,slate,2);line(u+17,y+1,u+70,y+1,sky)}
    }
  }
  const spots=[79,166,258];
  function sockArt(g,x,y){
    const {box,line}=g;
    shape(g,[x-25,y-8,x-18,y-10,x-5,y-8,x-8,y-26,x+8,y-27,x+10,y-2,x+4,y+3,x-24,y+2,x-28,y-3],snow);
    box(x-9,y-25,18,6,sea);box(x-8,y-23,17,2,mint);
    box(x-2,y-18,9,2,blush);line(x-21,y-9,x-20,y+1,slate,2);line(x-17,y-9,x-16,y+1,slate,2);
    box(x+2,y-5,7,6,blush)
  }
  function roomGlass(g,reverse){
    const {box,grad,line,dot,glow,star}=g;
    grad(0,166,deep,'#6265a3','#eb9981');
    for(let i=0;i<40;i++)star(7+i*67%334,6+i*19%81,i%2?pale:cream,i%5?1:2);
    dot(194,31,16,16,cream);dot(201,29,15,15,'#6a66a0');
    for(let i=0;i<16;i++){
      const x=i*22,h=18+i*17%37;
      box(x,115-h,23,h,navy);box(x+3,111-h,12,4,ink);
      for(let j=0;j<3;j++)for(let k=0;k<3;k++)box(x+3+5*k,118-h+5*j,3,3,(j+k+i)%3?gold:slate)
    }
    box(0,0,W,8,ink);box(0,5,W,2,brass);
    box(0,106,W,19,ink);box(0,109,W,3,sea);
    for(const x of [6,106,222,322]){box(x,0,8,128,ink);box(x+1,1,1,125,slate)}
    line(132,14,119,44,'#ffeed792',3);line(143,14,119,67,'#cce3ff63',2);
    glow(163,94,90,'#ffec8277');
    for(let j=0;j<7;j++){
      const x=reverse?233+j*15:j*15;
      box(x,8,16,110,wine);box(x+2,8,8,108,rust);box(x+3,8,2,108,'#e47653');
      dot(x+7,115,7,5,wine);box(x+1,106,14,2,gold);
      box(x+2,109,11,2,brass)
    }
    const p=reverse?10:239;
    box(p+1,26,84,78,navy);box(p+4,30,78,71,'#ebc69b');box(p+8,35,72,62,snow);
    for(let j=0;j<6;j++)box(p+15,47+6*j,50-j%3*9,2,slate);
    box(p+17,31,16,11,red);box(p+28,29,3,6,gold);
    for(let j=0;j<7;j++){
      const x=p+3*(j%2),y=85+j*5;
      box(x,y,84,6,ink);box(x+1,y,82,4,j%2?cream:sky)
    }
    lumber(g,111,W,55);
    for(let j=0;j<3;j++){
      const x=spots[j]+21,y=120+j*4;
      box(x-3,y,6,24,j===1?snow:brass);
      number(g,j+1,x,152,2,cream)
    }
    if(!reverse){
      line(0,115,W,131,ink,4);line(0,115,W,131,brass,2);
      box(184,120,7,19,snow)
    }
  }
  function smallClock(g,x,y,m,k,angle,shake){
    const {dot,line,box,star}=g;
    dot(x,y+35,33,6,'#291a3171');
    for(const d of [-1,1]){
      line(x+12*d,y+16,x+19*d,y+31,ink,4);
      line(x+14*d,y+18,x+20*d,y+31,gold,2);
      line(x+10*d,y-16,x+21*d,y-29,ink,3);
      ring(g,x+20*d,y-26+shake*d,10,brass,gold);line(x+20*d-9,y-23,x+20*d+9,y-23,ink,2)
    }
    box(x-22,y+30,11,4,ink);box(x-22,y+30,11,2,red);
    part(g,x+21,y+30,k,7,angle);
    ring(g,x,y-31,8,gold);ring(g,x,y-31,5,navy);box(x-2+shake,y-34,4,9,brass);
    ring(g,x,y,29,pine,mint);ring(g,x,y,25,gold,cream);ring(g,x,y,22,cream,snow,wine);
    for(let j=0;j<12;j++)dialLine(g,x,y,j,19,17,wine,j%3?1:2);
    dialLine(g,x-1,y-1,7+m/12,-2,10,ink,3);dialLine(g,x,y,m,-7,15,red,2);ring(g,x,y,3,brass);
    if(shake){
      for(const d of [-1,1]){
        line(x+d*31,y-31,x+d*38,y-35,gold,2);line(x+d*27,y-37,x+d*30,y-43,cream,2)
      }
      star(x+10,y-38,snow,3)
    }
  }
  function smile(g,x,y,n){
    const {dot,box,line,star}=g;
    for(const d of [-1,1]){
      ring(g,x+34*d,y-33,15,brass,gold);line(x+34*d-12,y-28,x+34*d+12,y-28,ink,3)
    }
    ring(g,x,y,47,pine,mint);
    shape(g,[x-39,y-36,x+33,y-39,x+40,y-33,x+39,y+30,x+28,y+39,x-38,y+37],cream);
    box(x-36,y-33,71,63,snow);
    shape(g,[x+30,y+26,x+39,y+29,x+28,y+39],gold,brass);
    box(x-9,y-37,17,4,blush);box(x-6,y-35,12,1,red);
    for(const d of [-1,1]){
      const u=x+d*15;
      path(g,[u-7,y-8,u-4,y-11,u+3,y-11,u+7,y-7],ink,3);
      line(u-4,y-19,u+6,y-19-d*3,wine,2);
      dot(x+d*27,y+4,6,4,blush);line(x+25*d,y+2,x+29*d,y+2,red,2);
      if(n===0)for(let j=0;j<3;j++)line(x+24*d,y-8+j,x+d*30,y-13+j*5,wine,1);
      if(n===1){
        shape(g,[x,y,x+8*d,y-1,x+14*d,y+4,x+21*d,y+2,x+16*d,y+9,x+8*d,y+9,x,y+4],umber);
        box(u-1,y+5,4,1,brass)
      }
    }
    if(n===1)path(g,[x-10,y+14,x-4,y+19,x+4,y+19,x+12,y+14],wine,2);
    else{
      shape(g,[x-17,y+7,x-4,y+10,x+17,y+6,x+12,y+19,x+4,y+24,x-6,y+24,x-13,y+17],wine);
      dot(x,y+19,8,3,red);
      if(n===2){box(x-7,y+10,6,8,snow);box(x,y+10,6,9,snow)}
    }
    star(x+52,y-17,cream,3);star(x-54,y-5,cream,2)
  }
  function inner(c,s){
    const g=reuse(c,W,166),{box,line,dot,ctx}=g;
    ctx.drawImage(base('inner',W,166,x=>roomGlass(x,true)),0,0);smile(g,168,69,face(s));
    box(0,111,W,18,ink);box(0,113,W,3,slate);box(0,127,W,2,brass);
    dot(73,150,37,8,ink);dot(73,149,33,5,slate);
    box(69,79,9,69,ink);box(71,85,2,62,sky);
    for(const d of [-1,1]){
      line(73+22*d,68,73+22*d,96,ink,4);line(73+22*d,96,73,108,ink,4)
    }
    dot(73,57,18,19,ink);dot(73,78,18,19,ink);box(55,55,37,28,ink);dot(73,57,15,16,slate);box(58,57,31,27,slate);
    for(let j=0;j<8;j++)box(62,47+5*j,23,3,navy);
    box(68,90,11,3,red);box(60,56,2,22,pale);
    shape(g,[213,137,304,121,321,153,262,165,229,165],snow);
    for(let i=0;i<5;i++)line(228+i*3,139+i*5,284+i*3,129+i*5,slate);
    line(272,153,319,134,ink,4);line(273,154,320,135,red,2)
  }
  function result(s){
    if(wheelAt(s)<0)return 'none';
    if(s.wheel===0)return 'wood';
    if(s.wheel===1)return 'spin';
    if(brake(s)!==1)return brake(s)===0?'short':'far';
    return hand(s)===7?'ready':hand(s)<7?'early':'late'
  }
  function rail(c,s,t=1){
    const g=reuse(c,W,166),{ctx}=g;
    ctx.drawImage(base('stage',W,166,x=>roomGlass(x,false)),0,0);
    const dest=spots[brake(s)],k=wheelAt(s);
    sockArt(g,dest+56,Math.round(116+dest/21));
    const u=Math.max(0,Math.min(1,(t-.18)/.72));
    const stop=k===2?dest:k===1?54:36;
    const x=Math.round(36+(stop-36)*(u*u*(3-2*u)));
    const r=t<.55?Math.round(Math.sin(t*104)*2):0;
    smallClock(g,x,Math.round(82+x/21+r/2),hand(s),k,k===1?40*u:(x-36)/4,r)
  }
  function cover(c,id){
    switch(id){
      case 'clkPencil':pencilArt(c,false);break;
      case 'clkWheel':wheelArt(c,null,false);break;
      case 'clkGlass':rail(c,{hand:6,wheel:2,sock:1},.45);break
    }
  }
  for(const [id,w,h] of [['clkPencil',224,112],['clkWheel',294,84],['clkGlass',W,166]]){
    Q.covers[id]=()=>Q.coverCanvas('data-clk="'+id+'"',w,h)
  }

  const strip=(...links)=>'<div class="clk-strip">'+links.join('')+'</div>';
  const note=msg=>'<div class="clk-note" role="status">'+msg+'</div>';
  const canvas=(key,alt,w=W,h=166)=>'<canvas data-clk="'+key+'" width="'+w+'" height="'+h+'" '+
    (alt?'role="img" aria-label="'+esc(alt)+'"':'aria-hidden="true"')+'></canvas>';
  const work=()=>a('clkRun','到电台试走','primary');
  const push=(key,label,v,yes)=>b('clk'+key,label,v,'tool','aria-pressed="'+yes+'"');
  const choices=(key,labels,value)=>'<div class="clk-options">'+labels.map((label,i)=>push(key,label,i,i===value)).join('')+'</div>';
  const phase=s=>s.phase==='inside'&&result(s)==='ready'?'inside':s.phase==='rail'?'rail':'dial';
  const hints={
    none:'轮轴还空着。先挑一件装到右脚，看桌上的蓝印子是哪只轮子留下的。',
    wood:'叮。方脚钉在原地。袜子尖上有两条蓝印子，看看哪只轮子的边是蓝的。',
    spin:'叮。光铜轮在原地打滑，袜尖还干净着。再看看配轮时的试印。',
    short:'叮。动了，左帘挡住了它。把袜子往下坡挪，直到轮子能压住白线。',
    far:'叮。钟越过了窗子，撞歪了右边的稿纸。把袜子往左挪到白线跟前。',
    early:'叮。停在玻璃正中。她还低着头读信，先去节目格看看她几点抬头。',
    late:'叮。钟停得很准，可她已经在拆下一封信了。看一眼值机单中间那一格。',
    ready:'叮。轮子停在白线上，她也抬头了。到话筒那边坐坐，看一眼钟背。'
  };
  const jokes=[
    ['鱼尾纹','闺女问我，每天修了那么多表，回家还得问她几点？我说，我下班了。'],
    ['修琴佬','隔壁开店晚，托我给他卷帘门上点油。我一抹，整条街第二天都睡过了头。'],
    ['发条司机','我爸要搭顺风车去睡觉。我说咱家还差一站，他把枕头往床尾挪了一尺。']
  ];
  const caption=d=>'挂历背面画了张咧嘴笑的脸，最显眼的是'+options[face(d)]+'。';
  function pickTray(s){
    const here=wheelAt(s);
    return '<div class="clk-wheels" role="group" aria-label="给右脚挑件零件">'+wheels.map((title,i)=>{
      const item=canvas('part'+i,'',90,84)+'<span>'+title+'</span>';
      return S.guest?'<div>'+item+'</div>':'<button type="button" data-act="clkPart" data-val="'+i+'" aria-pressed="'+(i===here)+'">'+item+'</button>'
    }).join('')+'</div>'
  }
  function slotBoard(s){
    const tasks=['口琴开场','抬头看窗','拆下一封'];
    const rows=tasks.map((title,j)=>{
      const v=j+6,content='<b>'+time(v)+'</b><span>'+title+'</span>';
      return S.guest?'<div>'+content+'</div>':'<button type="button" data-act="clkSlot" data-val="'+v+'" aria-pressed="'+(hand(s)===v)+'">'+content+'</button>'
    });
    return '<div class="clk-slot"><b>晚间值机单　/　借一只耳朵</b><div class="clk-wheels">'+rows.join('')+'</div>'+
      (S.guest?'':'<small>点一格把时间拨到闹钟上。现定 '+time(hand(s))+'。</small>')+'</div>'+strip(work(),a('clkAir','听众来信全文'))
  }
  const knob=(m)=>'<span class="clk-knob" role="slider" tabindex="0" aria-label="拨闹钟，左右键调五分钟" aria-valuemin="0" aria-valuemax="11" aria-valuenow="'+m+'" aria-valuetext="'+time(m)+'"></span>';
  function setting(s){
    const m=hand(s),mode=phase(s);
    const inBooth=mode==='inside',testing=mode==='rail';
    const handwheel=mode==='dial'?
      '<div class="clk-watch">'+canvas('clock','晚间七点的双铃闹钟。红色分针可拨动。',W,H)+knob(m)+'</div>':
      canvas(mode,inBooth?caption(s):hints[result(s)]);
    const readout='<div class="clk-move">'+b('clkStep','− 5 分',-1)+'<output aria-label="试铃时间">'+time(m)+'</output>'+b('clkStep','＋ 5 分',1)+'</div>';
    const what=inBooth?
      (s.done?'闹钟给她递了个笑脸。换一张，听众席也能坐个新面孔。':'钟背贴着一张咧开嘴的笑脸。她讲完那封信，第一个观众就从帘子后出来了。'):
      testing?hints[result(s)]:'七点档内循环拨针。点钟面、拖红针或按左右键。趁她抬头，让钟停在她看得见的地方。';
    const tray=inBooth?'<div class="clk-parts"><b>挂历的背面</b><p>电波糖　「外头坐着三个人，我谁都看不见。它一笑，我就觉得自己讲得还行。」</p>'+
      (s.done?choices('Face',options,face(s)):'')+strip(b('clkPost',s.done?'换张脸寄回去':'给司机捎个回话','','primary'))+
      (s.done?strip(a('rhsCab-1','去司机家听笑话'),a('bkfSill-3','去西窗看茶叶罐')):'')+'</div>':
      '<div class="clk-parts"><b>右脚配哪件</b>'+pickTray(s)+a('clkWheel','读轮子试印')+
      '<b>袜子挡在哪儿</b>'+choices('Sock',stops,brake(s))+a('clkGlass','找窗台的白线')+'</div>';
    const runButton=b('clkTry',testing?'再走一回':'打铃试走','','primary');
    const controls=inBooth?strip(b('clkDial','回到钟面'),a('clkAir','再读一遍笑话')):
      strip(testing?b('clkDial','回到钟面'):'',runButton,testing&&result(s)==='ready'?b('clkSeat','坐到话筒前','','primary'):a('clkSlot','看节目格'),
        s.done?b('clkRecall','复原闹钟看挂历'):'');
    return '<section class="clk-kit"><div class="clk-head"><b>江面　/　晚间试机</b><span>'+(inBooth?'录音间　·　话筒前':testing?'控制间　·　看下坡':'钟表摊　·　调闹铃')+'</span></div>'+
      '<div class="clk-grid"><div class="clk-left"><div class="clk-view">'+handwheel+'</div>'+
        (inBooth?'':readout)+controls+note(what)+'</div>'+tray+'</div>'+
      '<small>铃声由车铃拟音。隔一层玻璃，动静都写在试机单上。</small></section>'
  }
  function reply(s){
    const n=valid(s.sent)?s.sent:0;
    return '<div class="clk-letter"><b>发条司机　·　这回，钟也有座了</b>'+
      '<p>原先玻璃后头的人都笑弯了腰，坐在里头的人看不见。现在这位，上班只管笑。今天又收到一张挂历，贴好啦。</p>'+
      canvas('sent',caption({done:true,face:n}))+'<div class="clk-joke"><b>'+jokes[n][0]+'　/　晚饭以后</b><p>'+jokes[n][1]+'</p></div>'+
      strip(a('clkRun','替它再换一张脸'),a('clkCall','当年谁想出了这招'),a('bkfSill-3','那只小弹簧'))+'</div>'
  }
  function panel(id){
    const s=state();
    switch(id){
      case 'clkSlot':return slotBoard(s);
      case 'clkWheel':return '<div class="clk-samples">'+pickTray(s)+'</div>'+
        (S.guest?'':note(wheelAt(s)>=0?'右脚装上了'+wheels[s.wheel]+'。随时可以换。':'点图试装，留意纸上的痕迹。'))+strip(work(),a('clkGlass','袜尖上的蓝线'));
      case 'clkGlass':return '<div class="clk-photo">'+canvas('rail','左边一道帘，中间一条白线，右边一叠稿纸。')+
        (S.guest?'':choices('Sock',stops,brake(s)))+'</div>'+strip(work(),a('clkSlot','抄下节目格'));
      case 'clkPencil':return '<div class="clk-pencil">'+canvas(s.tin?'tin':'pencil',s.tin?'小弹簧在茶叶罐里。':'小弹簧缠住铅笔尖。',224,112)+'</div>'+
        strip(S.guest?'':b('clkTin',s.tin?'取出弹簧':'放进茶叶罐'),work(),a('bkfSill-3','回放映室西窗'));
      case 'clkRun':return S.guest?'<div class="clk-photo">'+canvas('clock','控制间的旧闹钟，下面垫着一只轮子。',W,H)+'</div>':setting(s);
      case 'rhsCab-1':return s.done?reply(s):'';
      case 'bkfSill-3':return s.done?'<div class="clk-letter"><b>发条司机　·　补一句</b><p>罐子已经还了。下午换个方向才看出来，当年跟着钟一起走的，还有老爷子两条眉毛。</p>'+
        strip(a('rhsCab-1','看挂历上画的那位'),a('clkPencil','罐子还没还的时候'))+'</div>':'';
      default:return ''
    }
  }

  function dialInput(el){
    const root=el.closest('[data-clk-page]'),can=root.querySelector('canvas[data-clk="clock"]');
    let pointer=null,start=0;
    function update(m,save){
      if(S.guest||!root.isConnected)return;
      const s=state();s.hand=m;s.phase='dial';S.tasks.clk=s;
      el.setAttribute('aria-valuenow',m);el.setAttribute('aria-valuetext',time(m));
      root.querySelector('output').textContent=time(m);clock(can,s);
      if(save)persist()
    }
    function seek(e,save){
      const r=el.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
      if(x*x+y*y>r.width*r.width*.007)update(mod(Math.round(Math.atan2(x,-y)/rad)),save);
      else if(save)persist()
    }
    Q.dragSurface(el);
    el.onpointerdown=e=>{
      if(e.button!==0||pointer!==null)return;
      e.preventDefault();pointer=e.pointerId;start=hand(state());
      el.focus({preventScroll:true});el.setPointerCapture(pointer);seek(e,false)
    };
    el.onpointermove=e=>{if(e.pointerId===pointer)seek(e,false)};
    el.onpointerup=e=>{
      if(e.pointerId!==pointer)return;
      pointer=null;seek(e,true)
    };
    el.onpointercancel=e=>{if(e.pointerId===pointer){pointer=null;update(start,true)}};
    el.onkeydown=e=>{
      if(e.ctrlKey||e.altKey||e.metaKey)return;
      const value={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:3,PageDown:-3}[e.key];
      if(!value&&e.key!=='Home'&&e.key!=='End')return;
      e.preventDefault();e.stopPropagation();update(value?mod(hand(state())+value):e.key==='Home'?0:11,true)
    }
  }
  function hydrate(root){
    const s=state();
    for(const c of root.querySelectorAll('canvas[data-clk]')){
      const key=c.dataset.clk;
      if(key.startsWith('part')){wheelArt(c,+key.slice(-1),true);continue}
      if(key.startsWith('clk')){cover(c,key);continue}
      switch(key){
        case 'pencil':case 'tin':pencilArt(c,key==='tin');break;
        case 'clock':clock(c,S.guest?{hand:6,wheel:2}:s);break;
        case 'rail':{
          const photo=c.closest('[data-clk-page]')?.dataset.clkPage==='clkGlass';
          rail(c,photo?{hand:6,wheel:2,sock:S.guest?1:brake(s)}:s);break
        }
        case 'inside':inner(c,s);break;
        case 'sent':inner(c,{done:true,face:s.sent});break
      }
    }
    for(const el of root.querySelectorAll('.clk-knob'))dialInput(el);
    for(const el of root.querySelectorAll('.clk-kit'))el.onkeydown=e=>{
      if(e.key==='Escape'&&movie){e.preventDefault();e.stopPropagation();finish(true)}
    }
  }
  function refresh(root,button,key,val){
    const focused=document.activeElement===button,keyboard=button.matches(':focus-visible');
    root.innerHTML=panel(root.dataset.clkPage);hydrate(root);
    let next=[...root.querySelectorAll('[data-act]')].find(b=>b.dataset.act===key&&b.dataset.val===val);
    if(key==='clkSeat'||key==='clkRecall')next=root.querySelector('[data-act=clkFace],[data-act=clkPost]');
    if(key==='clkDial')next=root.querySelector('.clk-knob');
    if(key==='clkPost')next=root.querySelector('[data-go="rhsCab-1"]');
    if(focused&&next)next.focus({preventScroll:true});
    if(keyboard)next?.scrollIntoView({block:'nearest',inline:'nearest'})
  }
  // 动画只表演已记下来的这次试走。离页、暂停或跳到结尾都留在同一个位置。
  let movie=null,rang=false;
  function finish(update){
    if(!movie)return;
    const {handle,root,button}=movie;movie=null;cancelAnimationFrame(handle);
    if(!update||!root.isConnected||S.guest)return;
    const c=root.querySelector('canvas[data-clk="rail"]'),s=state();
    if(!c)return;
    rail(c,s);button.textContent='再走一回';
    root.querySelector('.clk-note').textContent=hints[result(s)]
  }
  function test(root,s){
    if(wheelAt(s)<0)return;
    if(!S.sound.all){Q.audio?.cycle?.(1);rang=true}
    if(reduce||S.quiet)return;
    const c=root.querySelector('canvas[data-clk="rail"]'),button=root.querySelector('[data-act="clkTry"]');
    const strip=root.querySelector('.clk-note'),start=performance.now();
    if(!c||!button)return;
    const reel=movie={handle:0,root,button};let last=-100;
    button.textContent='停到终点';
    strip.textContent='叮。看看钟脚的动静。按 Esc 直接看结果。';
    rail(c,s,0);
    function tick(now){
      if(movie!==reel)return;
      const t=(now-start)/2450;
      if(!c.isConnected||S.guest||S.hidden||dlg.open||document.hidden||S.quiet||t>=1){finish(true);return}
      if(now-last>=32){rail(c,s,t);last=now}
      reel.handle=requestAnimationFrame(tick)
    }
    reel.handle=requestAnimationFrame(tick)
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)finish(true)});
  Q.modules.push({
    block(r){
      if(!r.id.startsWith('clk')&&r.id!=='rhsCab-1'&&r.id!=='bkfSill-3')return '';
      const html=panel(r.id);
      return html?'<section class="clk" data-clk-page="'+r.id+'">'+html+'</section>':''
    },
    hydrate,
    leave(){finish(false);if(rang){Q.audio?.stopCycle?.();rang=false}},
    action(key,val,button){
      if(!key.startsWith('clk')||S.guest)return false;
      const root=button?.closest('[data-clk-page]');if(!root)return false;
      if(key==='clkTry'&&movie){finish(true);return true}
      finish(false);
      const s=state(),n=+val;
      switch(key){
        case 'clkStep':s.hand=mod(hand(s)+n);s.phase='dial';break;
        case 'clkSlot':s.hand=valid(n,12)?n:6;s.phase='dial';break;
        case 'clkPart':if(valid(n))s.wheel=n;s.phase='dial';break;
        case 'clkSock':if(valid(n))s.sock=n;s.phase='dial';break;
        case 'clkTin':s.tin=!s.tin;break;
        case 'clkTry':s.phase='rail';break;
        case 'clkSeat':if(phase(s)==='rail'&&result(s)==='ready')s.phase='inside';break;
        case 'clkRecall':
          if(s.done)Object.assign(s,{phase:'inside',hand:7,sock:1,wheel:2,face:s.sent});break;
        case 'clkDial':s.phase='dial';break;
        case 'clkFace':if(s.done&&valid(n))s.face=n;break;
        case 'clkPost':
          if(phase(s)!=='inside')return true;
          s.sent=face(s);s.done=true;break;
        default:return false
      }
      S.tasks.clk=s;persist();refresh(root,button,key,val);
      if(key==='clkTry')test(root,s);
      if(key==='clkPost')notify('挂历寄给发条司机了。修琴佬借轮子那层有了回话。');
      return true
    }
  })
})();
