// 旧摊证与新门牌。影像、剪报和口述保留各自的日期，补录单和次晨来信按本机进度显示。
(() => {
  'use strict';
  const page=(...args)=>Q.page(...args);
  const say=(...args)=>Q.reply(...args);
  const connect=(from,to,label)=>(Q.more[from]??=[]).push([to,label]);
  connect('press','plumask','街坊来信 · 酸梅汤搬哪去了');
  connect('hutplum','plummenu','找出搬家那天的折角菜单');
  connect('hutcoil','plumask','那阵敲冰声是从哪儿来的？');
  connect('stlSoup','plumcard','树下的两只凳子在哪条街？');

  Q.people['芦花伯']={id:'plumuncle',ico:'ship',sig:'汤另装，面多捞一点。',online:'早市散了以后',
    hobby:'在油纸上记客人的口味',friends:['咸水阿芳','酸梅姐','蓝瓷钉'],avatars:['2007 芦花一束','2010 缺角的招牌','2023 两只叠起来的碗']};
  Q.people['小满杯']={id:'plumfull',ico:'star',sig:'装到这条线，走回家不会洒。',online:'周六换班前',
    hobby:'给搪瓷杯画口沿',friends:['酸梅姐','蓝瓷钉','芦花伯'],avatars:['2010 半杯梅汤','2014 盖歪的木头章','2022 冰砖小月牙']};
  Q.people['蓝瓷钉']={id:'plumblue',ico:'folder',sig:'左钉先不拧紧，挂平了再说。',online:'雨天停工，坐门槛上回帖',
    hobby:'看门楣底下几代钉眼',friends:['小满杯','芦花伯','卷边地图'],avatars:['2008 一颗黄铜钉','2011 蓝釉的弯角','2020 木头水平尺']};
  for(const [old,friend] of [['酸梅姐','小满杯'],['卷边地图','蓝瓷钉'],['咸水阿芳','芦花伯']]){
    const friends=Q.people[old]?.friends;
    if(friends&&!friends.includes(friend))friends.push(friend);
  }

  page('plumask','press','旧码头拆完，酸梅汤搬哪去了','芦花伯','2010-05-28 08:15',
    '提着两只暖水瓶找了一早。以前在北门，拿自家的杯子去，少收一角。听人说顺着敲冰的响声就到。我在补胎摊前站得太久，师傅已经替我把车推上了架。',{
      tags:'酸梅汤 酸梅汁 酸梅烫 酸梅湯 乌梅饮 酸梅姐 北门 搬家 搬迁 老店 地址 旧码头 读者来信',
      board:'街坊来信',links:[['hutplum','原来那位店主'],['plummenu','昨晚有人传了菜单']]});
  say('plumask','三块五','2010-05-28 12:46','伯伯您这封信登在报上了，左边正好是个修车广告。');
  say('plumask','蚊香卷','2010-05-28 16:42','我昨天也走到那儿。师傅开口就问是不是来打汤，我还想他怎么猜得这么准。');
  say('plumask','芦花伯','2010-05-28 17:31','师傅请我回去一趟。他说车子忘在他那里了。');
  say('plumask','咸水阿芳','2010-05-29 07:42','去的时候帮我看看还要人不？我给人介绍了一个，今天翻报纸招工那栏，没找着。');
  say('plumask','向晚','2010-05-29 08:15','报社分类单上“桂花”两个字写大了，排版的同事顺手把它搁在苗木那堆。',[['plumhire','翻周六的分类小广告']]);
  say('plumask','小满杯','2010-06-02 12:34','人已经招到了。先别往地图上填十八！那是从旧柜子拆下来的铜片。');
  say('plumask','蓝瓷钉','2010-06-03 18:38','那天大家都急着挂牌子。隔壁修伞的拿着自己家的，非要找个阴凉地方挂。',[['plumwalk','编号那天我拍的三间铺子']]);
  say('plumask','芦花伯','2023-08-17 12:11','那回没喝到。今天孙女说带我去，跟我抄了同一个错号。借问一句，哪家有准门牌？',[['plumcard','补一下这张旧店卡片']]);
  say('plumask','芦花伯','2023-08-18 07:16','谢谢你！照你写的铁锚巷 38 号来的。今天我推车，孙女扶瓶子。给补胎师傅也捎了一杯，他还认得我的车铃。',{
    id:'plumreply',tags:'酸梅汤 新门牌 铁锚巷38号 回访',links:[['plumcard','合上夹页，回 8 月 17 日的店铺目录'],['hutplum','进店歇脚']]});

  page('plummenu','pic','老菜单折了一角，谁能抻平','酸梅姐','2010-05-27 17:04',
    '挪摊的车压过纸箱，二十张菜单全一个折法。柜台新漆还没干，明早我把这一张贴到树上。想喝什么，自己拿铅笔圈。',{
      tags:'折角菜单 酸梅汤 酸梅烫 新摊 搬家 搪瓷杯 盖章 北栈 价目表',links:[['hutplum','我家小屋也挂个牌']]});
  say('plummenu','咸水阿芳','2010-05-27 17:23','自带杯的那行是不是折到后头了？昨天有人端着我的面碗来问。');
  say('plummenu','酸梅姐','2010-05-27 18:04','面碗也成。先把葱花捞出去，我就怕又有人喝出一口咸的。');
  say('plummenu','小满杯','2010-05-28 17:46','章我刻好了。右上角的小豁口照店里那只刻的。当初就是我磕的。');
  say('plummenu','纸飞机','2010-05-28 22:00','这是杯子还是壶？我盯了半天，那个缺角像一只在笑的嘴。');
  say('plummenu','小满杯','2010-05-29 08:22','画的是大搪瓷杯。印在玻璃门上，缺口也朝右。报上雇人那一行是我的字，地址也写了。',[['plumhire','找贴错栏的那条']]);
  say('plummenu','雨檐','2023-07-20 17:29','一杯的价钱换过好几回，拿自己的杯子，还是少收一角。纸下面的树根已经把两块砖顶起来了。');

  page('plumhire','press','周六小广告 · 花木、招工与修补','向晚','2010-05-29 06:10',
    '今早有三栏新登的小广告。先别把下半页拿去包鱼，上周来问打冰活儿的街坊，烦请自己翻一翻。',{
      board:'B7 分类小广告',tags:'招工启事 招工启示 错版 错栏 求职 苗木 桂花 酸梅汤 铁锚巷 周末工 地址',
      links:[['plumask','昨天拎暖瓶来信的读者']]});
  say('plumhire','桃核','2010-05-29 06:47','我替花摊问的，桂花一棵还是一排？小姑娘反问我带杯子了没有。');
  say('plumhire','芦花伯','2010-05-29 09:06','报纸给我家老伴垫抽屉了，找招工的翻到一堆剪指甲的。');
  say('plumhire','小满杯','2010-05-29 13:15','对不住。我递表的时候把第一行写成长长的一枝桂花了，底下才是敲冰收杯子。');
  say('plumhire','桃核','2010-05-29 14:04','没事，我把读广告的妹妹介绍过去了。回来问我，拿工资能不能要一半现金一半汤。');
  say('plumhire','小满杯','2010-05-30 15:11','人来了，拿走两杯。自己的杯里装汤，借我的杯子装钢镚儿。');
  say('plumhire','蓝瓷钉','2010-06-03 18:22','回访时我把那排店从路口拍了张照。广告上说的只到街名，剩下两位数得看实地。',[['plumwalk','翻施工队的走街照']]);

  page('plumwalk','pic','三间店面，三块蓝门牌','蓝瓷钉','2010-06-03 17:19',
    '街口那家新牌已经钉好。我过去拿螺丝，两家邻居都说自己排第二。先拍下来，明早沿这一面墙往江边走，一家一家把号补上。',{
      tags:'门牌 走街照 街景 蓝瓷钉 敲冰 补胎铺 修伞摊 铺面 桂花树 冰旗',
      links:[['plumhire','拿小广告上的街名核对'],['plummenu','看看摊主画的记号']]});
  say('plumwalk','芦花伯','2010-06-03 18:26','左边那只手摇气筒认得我。我去过。');
  say('plumwalk','小满杯','2010-06-03 19:37','最右面那棵桂花树下，晾着我们家的围裙。刮风的时候正好能遮半个门头。');
  say('plumwalk','卷边地图','2010-06-03 23:32','这三间都在同一侧吧？旧图纸印在背面，窗户画反了。');
  say('plumwalk','蓝瓷钉','2010-06-04 06:31','是同一侧。从照片左边往右，逢门加二。这边挂双数，对过才是单数。');
  say('plumwalk','蚊香卷','2010-06-04 18:06','补胎的敲铁皮，修伞的敲铁圈，喝口汤还得敲冰。走完这三间店，真热闹。');
  say('plumwalk','雨檐','2023-07-21 06:28','现在树影能把整扇门遮住。红伞还是那把红伞，店里修伞的换成他女儿了。');

  page('plumcard','room','旧店铺目录 · 北门梅汤摊','值班员小汪','2023-08-17 11:06',
    '搬铺登记留着「北栈北门，摊证十八」，有人照这个号去找，只看见一面墙。按老店主的菜单、当年招工启事和挂牌照片，把新地址补在旁边吧。',{
      tags:'补地址 老店铺目录 商户卡 酸梅汤 酸梅烫 门牌号 老街 旧码头 乌梅饮 店名',
      detail:'编号簿摘抄　2010 年六月，沿巷进街，右手侧铺面依次挂双数。每过一间添二。同一张走街照以左边为起点。\n老摊证为黄铜片，迁入后改发蓝瓷牌，原号不沿用。',
      links:[['plumask','给递信的人回个话'],['plumblue','哪位师傅钉的牌']]});
  say('plumcard','蓝瓷钉','2023-08-17 11:16','那块蓝牌我去换过一颗螺丝。老钉眼个个灌着树胶，怪不得一拧就滑。');
  say('plumcard','小满杯','2023-08-17 12:21','招工小条上写的街名没变。麻烦把旧号也留一留，老客人有拿小卡片来认的。');
  say('plumcard','芦花伯','2023-08-17 12:39','成，我明早趁凉过去。今天先把暖水瓶洗出来。');
  say('plumcard','酸梅姐','2023-08-17 16:11','你们把地方对准了，我给来回跑的留一壶。夏天短，一杯不够再来。');

  page('plumuncle','home','我家从没数清过几只碗','芦花伯','2008-06-16 09:31',
    '蓝边碗装面，花边碗收钱。客人结账时一摸口袋，哎，捎走半只小葱。我走出去一看，自己刚捞了两个钢镚儿进锅。',{
      skin:'lemon',tags:'芦花面馆 芦花伯 蓝边碗 面摊'});
  say('plumuncle','咸水阿芳','2008-06-16 14:07','我说今早这碗汤怎么带响。');
  say('plumuncle','芦花伯','2010-05-28 09:41','想给搬家的街坊打两瓶汤。人去了，车落在补胎铺。我还在想今天走回家怎么这么费脚。',[['plumask','烦晚报帮我打听']]);
  say('plumuncle','芦花伯','2015-09-06 10:16','退休后第一件事，拿几块旧菜单把桌脚都垫平。老伴说算了，门口风一过，没有碗碰碗的响，太安静。');
  say('plumuncle','芦花伯','2023-08-17 10:49','两只暖水瓶，一个塞子干瘪了。孙女拿纸包了三层，跟我垫桌子一个路数。');

  page('plumblue','home','给门框留一条铅笔线','蓝瓷钉','2008-03-14 17:38',
    '师傅教我先在门框边上划个道，再走到对面去看。今天第一次独自挂牌，过马路看了十一回。店主问我过一次是不是收一份工钱。',{
      skin:'pixel',tags:'蓝瓷 门牌工 挂牌 巷子'});
  say('plumblue','卷边地图','2008-03-14 23:04','下次去我家看看，家门口那块蓝板歪了三年，我爸说是墙的问题。');
  say('plumblue','蓝瓷钉','2010-06-04 14:15','树底下三块钉完。最烦第二间的伞骨顶着梯子，收一下，伞上的雨水正好倒进我领口。',[['plumwalk','昨天那一排']]);
  say('plumblue','蓝瓷钉','2016-08-23 16:36','换下二十七块旧门牌。让原来的住户一户拿回去一块，有人到门口想起来问，能不能也要两颗钉子。');
  say('plumblue','蓝瓷钉','2020-04-08 12:25','徒弟把我的水平尺拿走了。碰见他站在对街看牌，我故意等他来回走到第三趟，才送去一把伞。');

  page('plumfull','home','杯口以下，还要留多少','小满杯','2010-05-28 18:00',
    '打工第二天，先把店里最大的一只搪瓷杯磕了。老板叫我照着缺口刻枚章，借杯的人回来，一看就知道哪只是我们的。',{
      skin:'sea',tags:'小满杯 盖章 菜单 杯口 打工',links:[['plummenu','菜单用的那一枚']]});
  say('plumfull','酸梅姐','2010-05-28 18:20','你别把自己那杯也磕了。下回木头不够用。');
  say('plumfull','小满杯','2011-06-04 15:59','又到登广告的时候，抬头改成「收杯工」。刚才来了一位师傅，拿麻袋问我一斤打算卖多少。');
  say('plumfull','小满杯','2014-07-21 16:34','有人拿杯子请我刻名。我给自己先试了一只，歪到第二个字，干脆画条斜线，写“满”。');
  say('plumfull','小满杯','2022-07-09 15:38','现在店里夏天的班我排。每人轮一天坐桂花树底下，收空杯，看自己刻的那枚章一圈圈淡下去。');


  // 招牌和杯沿上的同一枚木刻印。右上方留那一口缺。
  function cupMark(g,x,y,c,bg){
    const {box,line}=g;
    box(x+2,y+2,11,12,c);box(x+1,y,14,3,c);box(x+13,y+4,4,7,c);
    box(x+13,y+6,2,3,bg);box(x+4,y+3,6,9,bg);
    box(x+10,y,3,3,bg);box(x+11,y+3,1,1,bg);
    line(x+5,y+8,x+9,y+8,c);box(x+7,y+6,1,5,c);
  }
  function paintStreet(c,mark){
    const g=art(c,330,136),{box,pt,ctx,line,dot,grad,poly,wire}=g;
    const dark='#2a2846',peach='#ffd89a',trim='#693d51',white='#fff1bf';
    const text=(str,x,y,n,color)=>{
      ctx.textAlign='center';ctx.fillStyle=color;ctx.font='bold '+n+'px "Microsoft YaHei",sans-serif';ctx.fillText(str,x,y);
    };
    grad(0,136,'#879edc','#fdeab7','#ec9f85');
    // 楼上三户，晒台、电线和半掩的纱窗。
    for(let j=0;j<3;j++){
      const x=110*j;
      box(x,0,110,112,['#a87c86','#b56564','#dea06d'][j]);
      box(x,1,110,3,'#d6856c');box(x,24,110,5,dark);box(x,24,110,1,peach);
      for(let k=0;k<3;k++){
        const u=x+7+k*33;
        box(u,5,27,19,dark);box(u+2,7,22,14,['#506886','#815677','#926875'][k]);
        box(u+3,8,9,5,'#ffc684');box(u+14,6,2,17,dark);
        box(u+20,7,3,15,'#b6808b');box(u-2,22,30,2,'#f2ad70');
      }
      for(const a of [1,104]){box(x+a,28,6,85,dark);box(x+a+1,31,2,78,'#8a594f')}
      box(x+7,30,97,78,'#49344a');
    }
    wire(-5,8,151,2,12,dark);wire(140,-3,334,3,20,dark);wire(-10,0,180,7,21,dark);
    for(const [x,y] of [[128,13],[137,14],[154,15]]){box(x,y,7,10,peach);box(x+2,y+3,6,10,'#c3666a')}
    grad(109,27,'#c97966','#e0a575','#806479');
    box(0,109,330,2,dark);box(0,117,330,2,'#945566');box(0,120,330,2,peach);
    for(let x=-7;x<335;x+=17)line(x,111,x-8,136,'#734e62');
    for(let x=0;x<330;x+=23)box(x,116,10,1,'#e9a66b');
    // 一，修车摊，门牌和打气筒。
    box(9,30,94,18,'#237273');box(10,31,92,1,'#6cbfb3');text('补 胎 打 气',55,44,12,white);
    box(12,50,40,53,'#705261');
    for(let i=0;i<7;i++)box(12+i*6,52,2,49,'#4b3d57');
    box(64,53,35,38,'#bd6a4d');box(63,84,36,7,'#513244');
    for(let n=0;n<4;n++){box(67+7*n,65-n%2*4,4,16,'#613245');box(68+7*n,60-n%2*4,2,7,peach)}
    for(const [x,y] of [[24,65],[42,66],[28,96],[77,96]]){
      dot(x,y,12,12,dark);dot(x,y,9,9,'#816071');
      for(let n=0;n<4;n++)line(x+Math.round(8*Math.cos(n*.785)),y+Math.round(8*Math.sin(n*.785)),x-Math.round(8*Math.cos(n*.785)),y-Math.round(8*Math.sin(n*.785)),'#f3b586');
      dot(x,y,2,2,'#eb845d');
    }
    for(const d of [[28,96,43,80],[43,80,65,80],[65,80,48,96],[65,80,77,96],[28,96,48,96],[43,80,48,96]])line(...d,'#52d5db',2);
    box(38,77,10,3,dark);line(63,72,66,80,dark,2);box(61,72,9,2,white);
    box(89,91,3,16,'#e99952');box(90,83,1,9,white);box(86,82,9,2,white);
    box(82,43,23,17,dark);box(83,44,21,15,white);box(84,45,19,13,'#195b98');
    // 蓝瓷牌上的 34 用整格笔画，三的左边要留得出两道缺口。
    for(const y of [47,54])box(86,y,6,2,white);
    box(90,48,2,7,white);box(87,51,4,1,white);
    box(95,47,2,6,white);box(96,51,6,2,white);box(99,47,2,9,white);
    // 二，修伞铺和倒挂的伞骨。
    box(119,31,93,18,'#803650');text('换 骨  配 柄',165,45,12,white);
    box(123,54,84,52,'#e09667');box(123,96,84,10,'#995456');
    for(let i=0;i<8;i++){box(121+11*i,49,10,8,i%2?'#ffdc84':'#bf4246')}
    for(const [x,col] of [[131,'#6f497c'],[140,'#496789'],[147,'#ce4b4b'],[155,'#b2773f']]){
      box(x,67,2,31,dark);dot(x-1,68,2,2,dark);poly(col,[x-3,72,x+4,72,x+1,97]);
    }
    box(119,91,56,17,'#714153');box(117,88,58,4,dark);box(118,88,56,1,peach);
    line(182,61,193,107,dark,2);
    poly(dark,[151,79,155,69,169,61,184,58,199,60,209,69,212,77]);
    poly('#df4549',[153,78,156,70,170,62,184,60,199,61,208,70,210,76]);
    for(const x of [161,172,186,201])line(184,60,x,77,'#ff946a');
    box(181,56,2,4,dark);box(183,56,1,3,peach);
    box(202,46,9,6,'#f6c883');box(204,48,2,2,dark);box(209,48,1,2,dark);
    // 三，梅汤摊。开张时店名挂在树后，杯章露在外边。
    box(228,31,92,20,'#176566');text('梅 汤 冰 水',274,45,12,peach);
    box(231,50,78,55,'#efbc76');box(231,55,77,36,'#794157');
    for(let n=0;n<8;n++){box(228+n*11,48,11,12,n%2?peach:'#4a9c9a')}
    for(let n=0;n<6;n++){box(237+6*n,72,4,10,'#a0d6c5');box(237+6*n,72,4,1,white)}
    box(231,83,84,25,'#854351');box(227,82,91,4,dark);box(228,82,91,1,peach);
    for(let x=233;x<309;x+=10)box(x,87,7,20,'#ad5751');
    box(238,87,21,18,peach);cupMark(g,240,89,'#a1303e',peach);
    box(273,69,14,13,'#b1d7bb');box(272,66,16,3,white);box(274,72,12,9,'#872f48');
    box(275,65,7,2,dark);box(278,60,5,5,white);
    box(295,39,7,73,dark);line(297,62,270,32,dark,5);line(296,77,320,35,dark,4);
    for(const [x,y,r] of [[299,15,28],[275,30,18],[312,41,23],[325,19,19],[284,46,14]]){
      dot(x,y,r,r-4,'#284348');dot(x,y-4,r-1,r-5,'#467147');dot(x+4,y-9,r-6,r-9,'#789645');
      for(let n=0;n<18;n++){
        const tx=Math.round(x+Math.sin(n*2.7)*(r-5)),ty=Math.round(y+Math.cos(n*3.8)*(r-7));
        box(tx,ty,4,2,n%3?'#587c42':'#b2b750');
        if(n%2)box(tx-1,ty+2,2,2,'#ffe16f');
      }
    }
    // 桂花树下晾着小满杯的围裙。下摆拂过门头，杯章仍露在柜台上。
    wire(239,22,302,18,9,dark);
    line(274,36,278,27,white,2);line(285,35,282,27,white,2);
    box(277,25,7,3,'#904340');box(278,24,3,4,peach);
    poly(dark,[272,33,287,33,287,41,296,58,269,61,272,41]);
    poly(white,[273,34,286,34,286,42,294,57,271,59,273,42]);
    box(273,36,13,2,'#4b8594');box(273,41,14,2,'#cf794d');
    line(287,42,295,39,white,2);line(272,42,264,45,white,2);
    box(277,47,9,7,'#30638d');box(277,47,9,2,'#72aeb5');
    line(272,56,292,55,'#4b8594',2);box(289,52,2,3,'#eec186');
    for(let i=0;i<14;i++)box(252+(i*31)%72,111+(i*23)%20,2,1,white);
    for(let x of [22,151,284]){box(x,126,16,2,'#512f47');pt(x+13,129,peach)}
    if(mark>=0){
      const x=mark*110+55;
      poly(dark,[x-13,12,x+13,12,x,30]);poly('#ffdb57',[x-10,14,x+10,14,x,27]);
      box(x-3,15,6,4,'#ff9331');box(mark*110+2,130,106,4,'#ffeb69');
    }
  }
  function paintDrink(c,taste){
    const g=art(c,222,101),{box,line,dot,grad,poly,glow}=g;
    const d='#382442',rim='#ffefbf';
    grad(0,76,'#575789','#de766c','#f6ac69');
    box(0,63,222,38,'#945054');
    for(let y of [64,79,95]){box(0,y,222,1,d);box(0,y+1,222,1,'#e7945d')}
    for(let x=3;x<222;x+=19)box(x,(x%27)+65,14,1,'#713d50');
    for(let x of [20,30,183,197]){
      box(x,0,5,63,d);box(x+1,0,1,62,'#976055');
    }
    box(0,46,222,4,d);box(0,46,222,1,rim);
    for(let y=0;y<4;y++)dot(165,18,15-y*3,15-y*3,['#fe8c51','#ffe891','#fff6c5',rim][y]);
    glow(169,19,42,'#ffdb7e73');
    for(const [x,y] of [[8,6],[28,8],[15,30],[35,23],[215,13],[205,33],[193,5]]){
      dot(x,y,19,13,'#274849');dot(x,y-3,17,11,'#537042');
      for(let i=0;i<8;i++)box(x+Math.round(Math.cos(i*3.1)*13),y+Math.round(Math.sin(i*2)*9),3,2,'#ffe08a');
    }
    dot(101,83,68,9,'#5c3548');dot(103,80,59,8,rim);dot(103,79,53,6,'#f0b37a');
    box(131,36,19,28,d);box(132,38,16,23,'#deaa73');box(134,41,11,16,'#9b5954');
    poly(d,[71,25,137,25,132,79,126,83,81,83,77,79]);
    poly('#eac597',[74,27,134,27,130,77,125,80,83,80,79,76]);
    const col=['#9f3041','#66203f','#b14343'][taste];
    poly(col,[77,32,131,32,127,75,123,78,85,78,81,75]);
    dot(104,27,34,8,d);dot(104,27,32,7,rim);dot(104,28,29,5,col);
    for(let i=0;i<(taste===2?7:2);i++){
      const x=83+(i*17)%37,y=24+(i*2)%7;
      box(x,y,9,6,'#aac8cd');box(x+1,y,7,4,'#c9ede2');box(x+1,y,5,1,'#ffffff');
    }
    if(taste===0)for(let i=0;i<22;i++){
      const x=81+(13*i)%44,y=25+(19*i)%8;
      box(x,y,2,2,'#ffdf58');box(x+1,y,1,1,rim);
    }
    if(taste===1)for(const x of [98,111]){
      dot(x,27,7,5,d);dot(x,26,6,4,'#5c273b');box(x-3,24,4,1,'#fe7666');
    }
    for(let i=0;i<10;i++)box(84+(13*i)%43,38+(7*i)%32,1,3,'#f9997999');
    box(86,39,2,26,'#ffdf995e');line(128,37,125,70,'#ffdeae80',2);
    box(94,41,23,21,rim);cupMark(g,97,44,col,rim);
    for(let x of [42,54,169]){dot(x,83,6,5,d);dot(x,81,5,4,'#691d3e');box(x-2,79,3,1,'#ed785e')}
  }

  const roads=['北栈北门','铁锚巷','桂花弄'],nums=[18,34,36,38];
  const shops=[
    '路口第一间。牌子已经挂好，蓝底白字 34。打气筒底下垫着一块旧内胎。',
    '中间这家有一把红伞。师傅拿小锤子敲的是伞柄，木框上还空着两颗钉眼。',
    '桂花树下，蓝口袋的围裙挡着招牌。柜台上印了一只杯子，右沿缺一口。'
  ];
  const ads=[
    ['修补改装','铜伞骨按根换。街口红伞铺，早七时开门。断了两截的伞柄请一并拿来。','这是敲伞骨的活儿，收的是伞，柜上没有杯子。'],
    ['花木盆栽','桂花酸梅，周末添一双手。敲冰，收杯，下午两点接班。自带杯少收一角。来铁锚巷，认门上缺口搪瓷杯。','角落有个铅笔圈。小满杯在「桂花」边补了一个小小的「汤」字。'],
    ['招工求职','桂花弄仓库找夜班，替人点货，按筐记数。来时带手电，电池领到月底。','这是夜班仓库，装的是菜筐。往旁边那栏再挪一点。']
  ];
  const labels=['桂花多一勺','双份乌梅','多放碎冰'];
  const responses=[
    '酸梅姐把最后几颗桂花拨到你杯口。她说第一口慢一点，别把花吹到隔壁去。',
    '小满杯问要不要留核。芦花伯抢着说要，正缺两颗给孙女下跳棋。',
    '补胎师傅闻声探头，隔着两间铺子喊，今天这一锤是我教的！'
  ];
  function state(){
    const store=activityView('plum'),s=store.plum;
    if(!s||typeof s!=='object'||Array.isArray(s)||![-1,0,1,2].includes(s.shop)||![-1,0,1,2].includes(s.ad)||
       ![-1,0,1,2].includes(s.road)||![0,1,2,3].includes(s.n)||![-1,0,1,2].includes(s.taste)){
      store.plum={menu:false,back:false,ad:-1,read:false,shop:-1,road:-1,n:0,done:false,next:false,taste:-1,error:''};
    }
    return store.plum;
  }
  const push=(key,name,n,on)=>b(key,name,n,'tool','aria-pressed="'+!!on+'"');
  function menu(s){
    const shown=s.back?
      '<div class="plumSeal"><canvas data-plum-art="stamp" width="20" height="17" role="img" aria-label="杯沿右上缺了一小角的木头章"></canvas>少一角</div><b>柜上留记　·　五月廿八</b><p>右手握杯把，杯沿缺一口。自带杯就照红章减，招工也照这行登。</p><p>铜片「十八」收好，老摊证得交回。</p>':
      '<div class="plumEmblem">梅</div><b>北门冰室　·　五月廿七</b><div class="plumPrice"><span>冰镇酸梅汤</span><i></i><span>一元二角</span></div><div class="plumPrice"><span>加桂花</span><i></i><span>一元五角</span></div><div class="plumPrice"><span>捶冰一袋</span><i></i><span>三角</span></div>';
    return `<section class="plumFold">
      <button type="button" data-act="plumturn" aria-label="${s.back?'翻回价目表':'掀起折角看背面'}">
        ${shown}<span class="plumTurn">${s.back?'↶ 翻回价目表':'掀起折角 ↗'}</span>
      </button>
      <div class="choices">${s.menu?'<span class="plumOK">✓ 认得杯章</span>':''}${a('plumhire','去翻周六的小广告')}${a('plumcard','回店铺目录')}</div>
    </section>`;
  }
  function news(s){
    const ad=ads[s.ad];
    return `<div class="plumNews">
      <div class="plumEdition">B7　║　2010 年 5 月 29 日　星期六</div>
      <div class="plumRow">${ads.map(([name],i)=>push('plumcolumn',name,i,i===s.ad)).join('')}</div>
      <div class="plumPrint" role="status">${ad?
        '<b>'+ad[0]+'　</b>'+ad[1]+'<div class="plumPencil">'+ad[2]+'</div>':
        '折进去了三栏。挑一栏摊开，看看哪条要人打冰。'}</div>
      <div class="choices">${s.read?'<span class="plumOK">✓ 记下街名</span>':''}${a('plummenu','对照菜单')}${a('plumwalk','沿街看照片')}${a('plumcard','去补门牌')}</div>
    </div>`;
  }
  function panorama(s,zoom=false){
    return `<section class="${zoom?'plumZoom':'plumPhoto'}">
      <div class="plumStrip"><canvas width="330" height="136" data-plum-art="street" role="img" aria-label="三间铺面从路口向江边排开，左边挂着蓝门牌${zoom?'三十四，右边两家尚未挂牌':''}。点每一间可读正面细节。"></canvas>
        <div class="plumStores">${['路口','红伞','树下'].map((name,i)=>push('plumshop',name,i,s.shop===i)).join('')}</div></div>
      <div class="plumCaption" role="status">${s.shop<0?'点照片里的铺子，圈住印有菜单上那枚杯章的一间。':shops[s.shop]}</div>
      ${zoom?'':'<div class="choices">'+b('plumzoom','放大街景')+a('plumcard','去资料室补门牌')+'</div>'}
    </section>`;
  }
  function sign(s){
    return `<div class="plumPorcelain" role="status"><span>${roads[s.road]||'待核街名'}</span><strong>${nums[s.n]}</strong></div>`;
  }
  function verify(s){
    if(!s.menu)return '菜单正面只有价钱。掀起纸角，找店员印在背面的红章。';
    if(!s.read)return '还没核实招工那条。排版的人先看见了“桂花”，把它归到哪一栏了？';
    if(s.shop<0)return '走街照上还没圈店面。找跟菜单上一样的杯口。';
    if(s.shop===0)return '左边这间替人打气，门口挂着两条外胎。再看哪家的记号跟菜单相同。';
    if(s.shop===1)return '这一锤子是敲伞骨的。看看红伞旁边那扇玻璃门。';
    if(s.road<0)return '还缺街名。留意写了「自带杯少收一角」的那一栏。';
    if(s.road===0||s.n===0)return '北门、十八都写在老摊证上。蓝门牌要用新街名和挂牌时的号码。';
    if(s.road===2)return '桂花弄招夜班点货。看带杯能少收一角的那一条，找敲冰的下午班。';
    if(s.n!==3)return '路口第一间三十四，墙的这一边只挂双号。沿照片往右，每过一间门添二。';
    return '';
  }
  function glass(s){
    if(!s.next)return '';
    return `<section class="plumDrink"><b>酸梅姐给你留了一杯</b>
      <div class="plumRow">${labels.map((name,i)=>push('plumtaste',name,i,s.taste===i)).join('')}</div>
      ${s.taste>=0?`<div class="plumTray"><canvas data-plum-art="drink" width="222" height="101" role="img" aria-label="树影底下一杯${labels[s.taste]}的酸梅汤"></canvas>
      <div role="status">${responses[s.taste]}<br><small>这杯的口味，店里记住了。</small></div></div>`:'<small>点个口味，给你的杯子也盖一枚缺口章。</small>'}
    </section>`;
  }
  // 回到旧目录补录时，桌面仍显示读者这次来访的日期。
  const replay=()=>!S.guest&&Q.playerDay()>'2023-08-17';
  const backDate='回看 2023.08.17';
  function nextLetter(s){
    const date=replay()?'2023.08.18':'8 月 18 日';
    if(s.next)return a('plumreply',date+' · 重读次晨回信');
    return s.done&&!S.guest?b('plumnext',replay()?date+' · 次晨回信':'18 日次晨回信夹页（不会交班）','','primary'):'';
  }
  function report(s){
    const notes=[s.menu?'菜单背面':'翻菜单',s.read?'小广告':'找招工',s.shop>=0?['路口','红伞','树下'][s.shop]:'圈店面'];
    const pins=['plummenu','plumhire','plumwalk'].map((id,i)=>a(id,([s.menu,s.read,s.shop>=0][i]?'✓ ':'')+notes[i])).join('');
    if(s.done)return `<section tabindex="-1" class="plumChanged">
      ${sign(s)}<div>${replay()?'<small>'+backDate+'　·　店铺目录</small><br>':''}<b>新地址已收录　·　<span class="plumAddr">铁锚巷 38 号</span></b>
      <div>路口进巷，经过补胎和修伞两家。走到桂花树下，看缺口的搪瓷杯。</div></div>
      <div class="choices">${nextLetter(s)}${a('hutplum','去酸梅姐家')}</div>
    </section>${glass(s)}`;
    if(S.guest)return '<p>这家店的蓝牌号还空着。可回校对席帮店主补录。</p>';
    return `<section class="plumCard">
      <div class="plumRow"><b>北门梅汤摊　·　${replay()?backDate:'附三份存件'}</b>${pins}</div>
      <div class="plumTicket">
        ${sign(s)}
        <div class="plumFields">
          <div class="plumRow"><b>街名</b>${roads.map((name,i)=>push('plumroad',name,i,s.road===i)).join('')}</div>
          <div class="plumRow plumSpinner"><b>门牌</b>
            <button type="button" class="tool" data-act="plumstep" data-val="-1" aria-label="上一块门牌">‹<span> 上一块</span></button>
            <span class="plumNum">${nums[s.n]} 号</span>
            <button type="button" class="tool" data-act="plumstep" data-val="1" aria-label="下一块门牌"><span>下一块 </span>›</button>
          </div>
          <small>十八是旧摊证号。新牌从街口起，这一侧只挂双号，每间加二。</small>
        </div>
      </div>
      <div class="choices">${b('plumsave',replay()?'补写 2023.08.17 的回话':'补入目录，给芦花伯回话','','primary')}${a('plumwalk','重看走街照')}</div>
      <div class="plumError" role="status">${esc(s.error)}</div>
    </section>`;
  }
  Q.modules.push({
    allowed(r){return r.id!=='plumreply'||S.tasks.plum?.next===true},
    visual(r){
      if(r.id==='plumreply')return '<div class="plumVisit"><b>次晨回访　·　8 月 18 日</b>　晚报早班把这封回信夹在了 17 日的来信后面。</div>';
    },
    block(r){
      switch(r.id){
        case 'plummenu':return menu(state());
        case 'plumhire':return news(state());
        case 'plumwalk':return panorama(state());
        case 'plumcard':return report(state());
        case 'plumreply':return glass(state());
        case 'plumask':{
          const s=state();
          return '<div class="choices">'+a('plumcard',(replay()?backDate+' · ':'')+(s.done?'新门牌已收录':'帮伯伯补店铺目录'))+nextLetter(s)+'</div>';
        }
        case 'hutplum':{
          const s=S.tasks.plum;
          if(s?.done)return '<div class="plumVisit">'+a('plumcard','新门牌 · 铁锚巷 38 号')+'</div>'+glass(state());
          break;
        }
      }
    },
    hydrate(el){
      for(const c of el.querySelectorAll('canvas[data-plum-art]')){
        const s=state();
        if(c.dataset.plumArt==='street')paintStreet(c,s.shop);
        else if(c.dataset.plumArt==='stamp')cupMark(art(c,20,17),1,1,'#a1303e','#fff1c5');
        else paintDrink(c,s.taste);
      }
    },
    action(key,val){
      if(!key.startsWith('plum'))return false;
      const s=state(),n=+val,ok=Number.isInteger(n)&&n>=0&&n<=2;
      if(key==='plumzoom'){
        modal('铁皮卷尺旁的底片　／　挂牌前一天',panorama(s,true),'big');
        return true;
      }
      s.error='';
      switch(key){
        case 'plumturn':s.back=!s.back;if(s.back)s.menu=true;break;
        case 'plumcolumn':if(ok){s.ad=n;if(n===1)s.read=true}break;
        case 'plumshop':
          if(!ok)return true;
          s.shop=n;
          if(dlg.open&&ins.querySelector('.plumZoom')){
            for(const strip of document.querySelectorAll('.plumStrip')){
              paintStreet(strip.querySelector('canvas'),n);
              for(const button of strip.querySelectorAll('[data-act=plumshop]'))
                button.setAttribute('aria-pressed',+button.dataset.val===n);
              strip.nextElementSibling.textContent=shops[n]
            }
            persist();return true
          }
          break;
        case 'plumroad':if(ok&&!s.done&&!S.guest)s.road=n;break;
        case 'plumstep':if(!s.done&&!S.guest&&Math.abs(n)===1)s.n=(s.n+n+nums.length)%nums.length;break;
        case 'plumsave':
          if(s.done||S.guest)return true;
          s.error=verify(s);
          if(s.error){s.tries=(s.tries||0)+1;notify(s.error)}
          else{s.done=true;notify(replay()?'8 月 17 日的回话已补好。':'蓝牌挂上了。芦花伯说，明早推车去。')}
          break;
        case 'plumnext':
          if(s.done&&!S.guest){s.next=true;persist();go('plumreply')}
          return true;
        case 'plumtaste':
          if(s.next&&ok)s.taste=n;
          break;
        default:return false;
      }
      refresh();
      if(key==='plumsave'){
        const target=paper.querySelector(s.done?'.plumChanged':'.plumError');
        if(s.done)target?.focus({preventScroll:true});
        target?.scrollIntoView({block:s.done?'start':'nearest'});
      }
      if(key==='plumtaste')paper.querySelector('.plumTray')?.scrollIntoView({block:'nearest'});
      persist();
      return true;
    }
  });
})();
