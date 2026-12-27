// 卷边地图在散场留言里讨过一张画。影戏的景、手、纸翅均为后来补画。
(() => {
  'use strict';
  const connect=(from,to,caption)=>(Q.more[from]??=[]).push([to,caption]);
  function thread(id,site,title,name,at,text,opts){
    Q.page(id,site,title,name,at,text,opts);
    return (author,date,reply,links=[])=>Q.reply(id,author||name,date,reply,{links})
  }
  connect('guest-3','mthSlip','小光圈在散场票上画了半只蛾');
  connect('room','mthLens','放映器材 · 靠近银幕的小脚灯');
  connect('dv','mthScene','后排点的画 · 银幕蛾影');
  connect('capFoley-4','mthLens','报纸里最小的那盏灯');
  connect('hutmap-3','mthMap','同一本子里的礼堂座次图');

  const mend=thread('mthMend','dv','谁把银幕缝短了半掌','燕尾夹','2007-09-12 18:13',
    '第一次帮忙挂幕，卷到最后还差半掌才够着右边钉子。师傅丢过来一截白布。等我穿好针，他已经把我垫脚的那本字典抽走了。',{
      tags:'礼堂 旧银幕 幕布 白布 补丁 西门 放映队 放映室',
      detail:'借物单　礼堂西门　九月十二日\n银幕一幅，四角有铜圈。右下角补过一块布，从台下看像条小船。送还时请卷在纸筒上，别再把补布折进去。'});
  mend('水塔下','2007-09-12 18:19','在门口看你上上下下，一趟一趟的。我跟着你试了一遍音，最高唱到哪儿就不提了。');
  mend('','2007-09-12 18:24','你唱到哪儿我知道，那一阵线从我嘴里掉下来了。');
  mend('小光圈','2007-09-13 06:03','太阳从西门斜着进来的时候，补的那截特别白。散了场还有人管它叫字幕。');
  mend('','2007-09-13 17:05','右下角剪得太齐，今儿借白粉笔画条斜边。试片前先把手上的粉抹净。');
  mend('卷边地图','2008-08-20 21:03','坐在后排，整晚看见两条船，江上那条开走了，角上那条没动。');
  mend('燕尾夹','2015-01-10 11:13','拆下来称了一回，三斤四两。去掉边上挂的夹子，秤砣差点掉地上。');

  const slip=thread('mthSlip','dv','散场票上有半只蛾，谁拿了另半张','小光圈','2008-08-20 21:41',
    '我在票背描了两笔，刚画到翅尖，灯就灭了。门口师傅顺着齿孔撕，留一半给我，另一半塞进桌子底下的铁盒。',{
      tags:'飞蛾 飞鹅 蛾子 娥子 银幕蛾影 蛾影 蛾翅 旧票根 礼堂 画影子 扑棱',
      detail:'逆光社　八月二十日　西门入场\n票背铅笔字「尖上缺一小口，中间两个透光的小点」。纸折起来对过，一面的两个眼儿，另一面也有。',links:[['guest-1','第一排为什么伸手'],['mthMend','那块补过的银幕']]});
  slip('燕尾夹','2008-08-20 21:47','铁盒借给你也白搭。今晚检票的拿去给师傅垫桌脚了。');
  slip('水塔下','2008-08-20 21:53','台阶上捡到一张。反过来是四行歌词。好吧，我自己的。');
  slip('卷边地图','2008-08-20 22:06','我就少这一只。灯画在江上了，手也描好了，两样放到一起，像有人要把船提上来。',[['guest-3','借我一只，夹在这儿']]);
  slip('','2008-08-21 05:43','让我照记得的再画一遍，别跟人说这是照出来的。那晚全社最忙的是我拿铅笔这只手。');
  slip('燕尾夹','2008-08-21 06:18','刚想拿自己的书换回铁盒，翻开一瞧，明天还要预习。咱俩谁有本不看的？');
  slip('小光圈','2013-10-17 06:22','翻到一顶纸帽子，我那半张藏在里面。尖上折了一道，两个小眼儿还透亮。',[['mthHat','把那顶纸帽摊开']]);
  slip('卷边地图','2016-05-07 21:24','后排有个孩子刚替我把画补完了一半。手指头很短，画出来的手比我的大。',[['mthHands','来看第一排伸手']]);

  const hat=thread('mthHat','room','相机戴过的尖帽子，里面有张票','小光圈','2013-10-16 07:02',
    '早上捧完花才知道，朋友折尖帽的时候把我一盒杂纸拿走了。浆糊没干，揭下来一小角，看到我以前的字，歪得很亲切。',{
      tags:'纸帽子 旧相机 婚礼 纸样 蛾子 西门 存根',
      detail:'寄存袋　纸帽一顶，内有半张观众联。外面那层沾着浅褐色花粉，内层有两道铅笔线。打开前先取下帽檐的小夹子。',
      links:[['hutiris-3','拿相机的人为什么跑到前面去了'],['mthSlip','票背上缺了一边的画']]});
  hat('卷边地图','2013-10-16 07:14','我还以为你要发糖，天没亮就点进来。');
  hat('','2013-10-16 07:17','你那包还在桌上。桃核来取花的时候，我在信封上描了条去你家的路。');
  hat('燕尾夹','2013-10-16 17:58','先别扯。外面一层是节目纸，里头那道窄边是旧票。尖顶两个孔拿来拴绳，票上那两个更小。');
  hat('','2013-10-17 05:52','拿针从小眼里穿过去，纸展开，两边刚好对称。那一年在礼堂里，谁口袋里有针？');
  hat('水塔下','2013-10-17 21:19','我领口拿别针别着歌词。那天唱不上去，退回座位借你扎了几下。');
  hat('','2015-01-12 05:38','糖已经吃掉了，信封留给我装票。昨天借了两块玻璃，把它跟另一半合了一次。',[['mthGlass','玻璃底下压的纸']]);

  const map=thread('mthMap','room','礼堂座次图，前后排各画一遍','卷边地图','2014-10-20 22:37',
    '在飞机上没事干，把礼堂从头到尾画了一次。手指按在第一排，笔尖伸到最后面。中间有道过道，我把它画在了扶手上。',{
      tags:'放映厅 礼堂 座位表 座次图 前排 后排 手影 卷边地图 舷窗',
      detail:'从座位朝银幕看，西门在左，白补丁在右下。手举到肩以上，第一排只看见掌心，从最后一排看，指尖正够得着江面的灯。',links:[['mthMend','一眼认出幕布的正反'],['guest','后排当年的留言']]});
  map('小光圈','2014-10-21 05:45','把手贴到鼻尖前面试试，哪还有船。前排那晚我就看见袖口了。');
  map('燕尾夹','2014-10-21 06:52','第一排靠过道的位置少一条扶手。师傅拿去修，回来拎了一根晾衣杆。');
  map('','2014-10-21 23:42','怪不得我的左手悬着。在图上把这一小段擦掉了，橡皮屑扫到蓝屋顶上了。',[['hutmap-3','同页画歪的那块铁皮']]);
  map('水塔下','2014-10-22 21:21','唱歌的站在西门里边。门只要推开条缝，就有人顺手把外套搭在我胳膊上。');
  map('','2015-01-11 22:08','桌脚下面的铁盒搬出来了。我一共画了七排，他们从第八排捡到我那只笔帽。');
  map('卷边地图','2016-05-08 22:32','今天特地去坐第一排，还是想往后挪。手是真的近，想看见一整张画得往后走。',[['mthHands','后排的手影小戏']]);

  const glass=thread('mthGlass','room','清点铁盒，票背找到了半条铅笔线','燕尾夹','2015-01-11 16:18',
    '清礼堂的桌脚，拖出一只饼干盒。剩下的票堆成一座小山，最大的几张是隔壁澡堂的。角落里一叠干净的，反面再看一遍。',{
      tags:'铁盒 存根 玻璃板 两半 观众联 票根 铅笔线 纸蛾',
      detail:'临时借看　台阶口的检票联一枚，纸帽内的观众联一枚。沿齿孔拼起来，线头相连。两枚同时平放，外缘都有个弯。针眼附近的折痕是后来加的。',links:[['mthHat','寄存袋里的观众联'],['mthSlip','复描那对翅膀']]});
  glass('小光圈','2015-01-11 16:44','我拿票就来，你把上面那层玻璃先擦擦。上回我擦到一半，发现指纹印在底下。');
  glass('','2015-01-11 17:22','拼起来了！铅笔线正好过齿孔，左边比右边浅。有人只顾看银幕，忘记削笔。');
  glass('小光圈','2015-01-11 17:27','铅笔尖断了，哪敢摸黑去削。借了支画眉毛的接着来，所以另一半黑。');
  glass('水塔下','2015-01-11 21:25','画眉那支还在我这里。写团名用了一年，最后短到像个没剥的瓜子。');
  glass('卷边地图','2015-01-11 22:15','玻璃印出两份影子，一份贴着纸，一份在纸外面飘。我画了飘着那一份，明天寄回去。');
  glass('','2016-05-06 00:07','这回找着一盏合适的小灯。纸样拿远一点，两小点就分得开了。',[['mthLens','借走那盏灯试试']]);

  const lens=thread('mthLens','room','脚灯借出簿 · 蛾子往哪头挪','燕尾夹','2016-05-05 22:13',
    '水塔下管我借灯，孩子们演星星。我拿最小那盏先试了试，往纸样上照，墙上一下扑出一只大鸟，翅膀尖没了，针眼也糊了。',{
      tags:'脚灯 投影 手影 灯距 银幕蛾影 纸翅 飞蛾 纸样 飞娥 影子',
      detail:'礼堂排演用　灯在左，布幕在右。纸样夹在两者中间。请把两颗亮点照清楚，还得留够位置让船过去。纸翅夹在一张旧报纸里。',links:[['capFoley-3','老师借走的几盏灯'],['mthGlass','纸样是照什么描的']]});
  lens('水塔下','2016-05-05 22:20','灯给我包在报纸里就好，路上人多，我怕那几位先演起来。');
  lens('','2016-05-05 23:51','给你了，别拿那张报纸折东西。能留住我的名字，别的边儿随你裁。',[['capFoley-4','小屋里专门叮嘱过的']]);
  lens('水塔下','2016-05-06 12:31','我刚开口讲今天排什么，后排那位把纸翅夹在粉笔上，已经飞到黑板边了。');
  lens('小光圈','2016-05-06 14:11','到幕边试过吗？手掌挡住灯，掌纹看不见。手贴着白布，指头缝里的光都能数。');
  lens('','2016-05-06 18:17','找到了。紧挨着幕布的时候，两粒白点能分开。只往灯边凑，真有鸟那么大。');
  lens('卷边地图','2016-05-07 21:20','能把我那盏江灯也借给他们吗？画在一张糖纸上，橙子味的。',[['mthHands','孩子们把灯放哪儿了']]);

  const hands=thread('mthHands','dv','赶蛾子的手，排练时怎么摆','水塔下','2016-05-07 20:15',
    '最后一颗星星谢幕，男孩子问能不能留一会儿，演银幕上飞过去的小东西。灯还没收，我就把你们几年前那串留言念了一遍。',{
      tags:'手影 戏台 排练 飞蛾 伸手 星星 小剧场 礼堂放映',
      links:[['mthMap','照前后排座位摆手'],['mthLens','压着一张报纸的小灯']]});
  hands('燕尾夹','2016-05-07 20:26','没把灯抬回去的理由，我明天就照这段念。');
  hands('小光圈','2016-05-07 20:47','食指伸远一点，拇指别屈着。我当时怕捏坏它，手腕往回缩了好几回。');
  hands('卷边地图','2016-05-07 21:16','原来是你的手。等了八年，今天才知道给谁画像。');
  hands('','2016-05-07 21:19','只画袖口吧，八个孩子都说自己演了那只手。有人拇指在左，有人在右，数完一共有四十根指头。');
  hands('水塔下','2016-05-08 21:50','纸蛾子飞出幕了，他们没追。把那块画灯的糖纸往上提了一提，说它还找得着回来。');
  hands('小光圈','2023-08-16 16:31','女儿给相片上那位叔叔画了顶船长帽，问我船上让不让蛾子坐。借这台小灯再放一回。',[['hutiris-5','她说谁都能上船']]);

  const scene=thread('mthScene','dv','银幕蛾影 · 给后排补一张画','小光圈','2023-08-16 08:15',
    '卷边地图，你点的那张画我记着。社里没录下礼堂，借你一张纸翅，一盏小灯，一只手。江上哪一秒最合你心意，停在那里就行。',{
      tags:'银幕蛾影 银幕娥影 荧幕蛾影 飞蛾 纸蛾子 手影 投影灯 影戏 灯下 伸手 礼堂 补画 画一个 纪念',
      detail:'小光圈画纸翅，卷边地图补江面，燕尾夹掌灯，水塔下借来一排袖口。\n本页只收大家凭印象画的图。当晚的礼堂没有录像，和社里的原片分开存。',links:[['mthMend','银幕上的补丁'],['mthHands','借过一只手的孩子们']]});
  scene('卷边地图','2023-08-17 08:21','我以为来讨这张画的人只剩我一个。家里那位小的刚坐稳，就把我左手举起来，说再飞一次。');
  scene('水塔下','2023-08-17 08:27','留一张后排的。以前从台上看下去，下面黑压压的，谁先举起手我都看得见。');
  scene('燕尾夹','2023-08-17 08:40','先照清针眼，再爱怎么摆怎么摆。想照一只比船大的，往灯边挪。');
  scene('','2023-08-17 08:48','灯下试过的翅膀都收在票夹里。缺的那口别描平，那是我第一次借到的眉笔蹭掉的一角。');
  scene('卷边地图','2023-08-17 09:04','给我那张留在原楼下面就行。上面我写了个「给我」，现在得添个「们」。');

  const dark='#19152f',shadow='#30213e',honey='#ffbe5f',sun='#fff4b0',rose='#dc6658';
  const path=(g,a,c,w=1)=>{
    for(let i=2;i<a.length;i+=2)g.line(a[i-2],a[i-1],a[i],a[i+1],c,w)
  };
  // 两片翅尖都缺了一口。前翅和后翅各一处针眼，只有正对灯的小样能数清。
  function moth(g,x,y,k,pose=0,pattern=1,ink=dark,holes=sun){
    const {line,poly,dot}=g;
    for(const d of [-1,1]){
      const span=pose===1?.56:pose===2?(d<0?.63:1.06):1;
      const tilt=pose===1?.29:pose===2?(d<0?.27:-.13):0;
      const map=a=>a.map((v,i)=>Math.round(i%2?y+(v-a[i-1]*tilt)*k:x+v*d*k*span));
      const front=pattern===0?[1,-4,8,-9,18,-10,21,-7,18,1,10,4,1,3]:
        [1,-3,6,-8,15,-11,21,-10,19,-7,21,-6,18,0,12,4,2,3];
      const back=pattern===2?[1,1,12,1,17,9,14,8,17,15,9,9,4,10,1,8]:
        [1,1,12,0,16,6,13,10,8,11,3,8,1,5];
      poly(ink,map(front));poly(ink,map(back));
      if(holes){
        for(const [u,v] of [[12,-5],[8,5],[13,3]].slice(0,pattern+1)){
          const [px,py]=map([u,v]),r=Math.max(1,Math.round(k*1.23));
          dot(px,py,r,r,holes)
        }
        const [a,b,c,e]=map([18,-8,13,-7]);
        line(a,b,c,e,'#b48c954f')
      }
      path(g,map([1,-4,3,-10,7,-13]),ink,Math.max(1,Math.floor(k*.82)));
      const [u,v]=map([7,-13]);dot(u,v,1,1,ink)
    }
    dot(x,y,Math.max(1,Math.round(k*2)),Math.round(k*9),ink);
    dot(x,Math.round(y-5*k),Math.max(1,Math.round(k*2.7)),Math.max(1,Math.round(k*2)),ink)
  }
  const shades=[
    ['#403470','#9b6197','#f89373','#ffdc8b','#855788','#35305b','#775b91','#3d4677','#ffba6e'],
    ['#191c52','#345698','#6cb5c9','#d8e2c6','#527394','#232853','#297495','#243669','#95e4dc'],
    ['#99617f','#e0948c','#f6b577','#ffdfa2','#bc7771','#724568','#c37970','#73516f','#ffdb87']
  ];
  function harbor(g,t){
    const {box,pt,line,poly,dot,grad,star,glow,wire}=g;
    const [top,up,cloud,horizon,hill,stone,water,deep,shine]=shades[t];
    grad(18,71,top,up,cloud,horizon);grad(86,50,water,deep);
    const mx=t===2?99:212,my=t===2?60:39;
    glow(mx,my,30,'#ffdb9363');dot(mx,my,10,10,t===2?'#ff744b':sun);
    if(t===1)dot(mx-4,my-3,9,9,'#375996');
    for(let i=0;i<51;i++)pt(27+(i*47)%247,20+(i*11)%36,i%3?sun:'#feebe9');
    for(const x of [51,130,185,243])star(x,24+x%17,sun,x%2?1:2);
    for(let j=0;j<4;j++){
      const x=[42,155,84,223][j],y=[45,59,54,54][j];
      for(let i=0;i<7;i++){
        const r=2+(i*3+j)%6;
        dot(x+i*5,y,9,r,t===1?'#9ed7db70':'#ffdb9970')
      }
      box(x-13,y+6,39,1,'#ffdb9599');box(x-19,y+9,31,1,'#facb9070')
    }
    for(let x=22;x<278;x++){
      const a=Math.floor(65+5*Math.sin(x*.088)+2*Math.sin(x*.23));
      box(x,a,1,86-a,hill)
    }
    for(let i=0;i<29;i++){
      const x=23+i*9,h=5+(i*13)%17,y=87-h;
      box(x,y,8+i%4,h,stone);box(x+1,y-2,4,2,stone);
      if(i%3===0){box(x+4,y-7,1,7,stone);pt(x+4,y-7,shine)}
      for(let j=2;j<h-1;j+=3)for(let k=1;k<8;k+=3)box(x+k,y+j,2,1,(j+i*k)%3?'#817593':shine);
      for(let j=0;j<7;j++)box(x+1+(j*3+i)%6,87+j*2,2+j%3,1,j%3?'#ffdeac5c':stone+'80')
    }
    for(let i=0;i<136;i++){
      const x=28+(i*31)%244,y=87+((i*19+7*i*i)%47);
      box(x,y,1+i%8,1,[shine+'9f','#f5d3bf6b',deep][i%3])
    }
    // 绳、船灯和一条红腰线。保留大块亮水面给纸影子。
    for(let i=0;i<9;i++)box(161-(i*7)%9,91+i*4,4+(i*3)%11,1,i%2?honey:shine);
    poly(dark,[67,96,145,96,136,106,78,106]);box(72,98,66,2,'#d55247');
    box(76,84,58,12,'#ffe3a1');box(81,78,49,6,'#f6bd77');box(74,83,62,2,dark);box(78,77,54,2,dark);
    for(let i=0;i<9;i++){box(78+i*6,87,4,6,i%3?stone:rose);box(78+i*6,87,4,2,i%3?water:sun)}
    for(let x=84;x<129;x+=6)box(x,80,4,3,stone);
    box(92,71,16,6,'#fce4af');box(95,73,3,3,t===1?'#6bbacb':'#4d5886');box(101,73,4,3,stone);box(91,69,19,2,stone);
    box(101,61,1,9,dark);box(102,61,6,3,rose);line(70,96,74,84,dark);line(142,96,136,84,dark);
    for(let j=0;j<7;j++)box(75+j*3,108+j*2,53-j*6,1,j%3?stone+'b0':rose+'90');
    box(163,58,3,34,dark);box(158,90,13,3,dark);line(152,57,164,57,dark,2);
    line(164,64,156,58,dark);box(150,59,8,4,honey);glow(154,62,21,'#ffe985bf');star(154,61,sun,3);
    wire(165,64,272,53,5,dark);
    for(const [x,y] of [[185,43],[193,38],[199,42]])path(g,[x-2,y,x,y+2,x+3,y-1],stone);
    box(220,107,55,5,dark);box(225,112,6,16,dark);box(256,112,5,14,dark);
    for(let x=222;x<=272;x+=13){box(x,98,2,10,dark);box(x,98,2,2,shine)}
    box(222,101,55,1,dark)
  }
  function arm(g,near){
    const {box,poly,line}=g;
    // 近排看见袖口，后排则看见手指和灯之间的缝。
    const move=a=>a.map((v,i)=>near?Math.round((v-(i%2?92:177))*1.43+(i%2?90:168)):v);
    poly(dark,move([201,140,177,111,166,105,158,98,144,93,143,90,146,88,158,89,155,80,152,71,154,68,157,68,162,79,
      168,85,165,75,167,72,170,73,176,84,175,78,178,76,182,78,187,87,191,88,195,95,196,104,232,138]));
    poly('#29203b',move([192,101,204,98,255,137,200,140,176,116]));
    path(g,move([178,117,190,111,198,103]),'#4d3756',3);
    path(g,move([156,71,161,83,166,87]),'#482d48');
    if(near){box(181,118,3,3,'#7d5264');line(174,122,184,113,'#53395b')}
  }
  function curtains(g,on){
    const {box,pt,line,poly,dot,star}=g;
    const base=on?'#782b43':'#462138',lit=on?'#ca4b49':'#7c3349';
    for(let i=0;i<9;i++){
      const x=4+i*37;
      dot(x,3,27,17,shadow);dot(x,1,27,16,honey);dot(x,1,27,15,base);
      for(let k=0;k<4;k++)line(x-19+k*9,0,x-13+k*8,9+k%2*2,lit,2)
    }
    for(const d of [1,-1]){
      const X=x=>d===1?x:299-x;
      const a=arr=>arr.map((v,i)=>i%2?v:X(v));
      poly(base,a([0,0,55,0,48,21,37,44,22,78,31,131,0,137]));
      for(let k=0;k<6;k++){
        const n=1+k*8;
        path(g,a([n,1,n*.73,38,n*.4,76,n*.63,130]),k%2?lit:'#4c1d38',4);
        path(g,a([n+1,1,n*.74,38,n*.4+1,76,n*.63,130]),k%2?rose:base)
      }
      path(g,a([0,73,15,77,21,76,27,92]),'#6e373c',3);
      path(g,a([0,73,15,77,21,76,27,92]),honey,1);dot(X(25),91,3,3,honey);
      for(let k=0;k<4;k++)line(X(25),94,X(23+k),100,k%2?honey:'#ad6745');
      box(X(24),101,2,1,rose);pt(X(24),91,sun)
    }
    box(0,135,300,6,'#5b2f41');box(0,135,300,1,on?'#d07853':base);
    for(let x=19;x<294;x+=19){
      box(x-2,138,5,3,dark);dot(x,137,1,1,on?honey:base);
      if(on&&x%3===0)star(x,137,sun,1)
    }
    for(let row=0;row<2;row++){
      const y=150+row*14;
      for(let i=0;i<20;i++){
        const x=i*17-6+row*9;
        if(i===9||i===10)continue;
        const c=row?'#311c38':'#502339';
        dot(x,y,8,6,row?'#52304a':'#893c49');dot(x,y+2,8,6,c);box(x-8,y,16,7,c);
        if((i*7+row)%4===0||i===5){dot(x,y-4,5,6,dark);dot(x+1,y+3,7,5,dark);if(i%3)dot(x-3,y-9,3,3,dark)}
      }
    }
  }
  function projection(c,p,near=false,bare=false){
    const g=art(c,300,172),{ctx,box,pt,line,poly}=g;
    box(0,0,300,172,dark);box(26,16,248,118,shadow);box(28,18,244,114,p.lit?'#ffd3a5':'#675172');
    ctx.save();ctx.beginPath();ctx.rect(30,20,240,110);ctx.clip();
    if(p.lit){
      harbor(g,p.tone);
      if(p.hand)arm(g,near);
      if(!bare)moth(g,p.x,p.y,[.7,1,1.45][p.size],p.pose);
      for(let j=0;j<42;j++)pt(28+(j*151)%241,20+(j*67)%111,'#ffe9bd55');
      poly('#f0d8bcb0',[240,129,268,119,268,129]);line(243,129,268,120,'#ffdea6');
    }else{
      g.grad(20,110,'#4c4860','#6d6479','#504761');
      for(let x=38;x<270;x+=22){box(x,20,3,110,'#bca6b427');box(x+3,20,2,110,'#281e381a')}
      poly('#bb94a9',[241,129,269,118,269,129])
    }
    ctx.restore();curtains(g,p.lit)
  }
  function stub(c,open,join=false,single=false){
    const g=art(c,184,74),{box,dot,poly,line,ctx,pt}=g;
    box(0,0,184,74,'#70485b');
    for(let i=0;i<52;i++)box(i*39%184,i*71%74,5+i%23,1,i%3?'#ffffff19':'#2a152526');
    const x=join?91:98,y=join?10:6;
    const pieces=single?[[63,10]]:[[25,10],[x,y]];
    for(const [left,top] of pieces){
      box(left+1,top+3,66,56,'#3c243da8');box(left,top,66,56,open?'#fee6b6':'#df745b');
      box(left+2,top+2,62,52,open?'#efd6a7':'#9b3c4c');box(left+3,top+3,60,50,open?'#ffe7b6':'#d45c54');
      for(let i=0;i<9;i++)dot(left+(single||left===25?65:0),top+4+i*6,1,1,'#85505a');
      for(let i=0;i<28;i++)pt(left+4+i*19%56,top+4+i*31%48,'#70334530')
    }
    if(!open){
      for(const [l,t] of pieces){
        box(l+10,t+13,46,2,'#ffd99b');box(l+10,t+42,46,2,'#ffd99b');
        poly(sun,[l+14,t+32,l+53,t+32,l+47,t+38,l+19,t+38]);box(l+21,t+23,25,8,'#ffe4af');
        for(let i=0;i<4;i++)box(l+24+5*i,t+25,3,3,'#c3494b');box(l+27,t+19,10,3,'#ffe4af')
      }
    }else{
      const half=(left,top,delta)=>{
        ctx.save();ctx.beginPath();ctx.rect(left,top,66,56);ctx.clip();
        moth(g,left+delta,top+29,1.92,0,1,delta?'#816373':'#533649',sun);ctx.restore()
      };
      half(pieces[0][0],10,66);line(pieces[0][0]+6,17,pieces[0][0]+21,17,'#b78f72');
      if(!single){half(x,y,0);box(134,54,17,1,'#b78f72')}
    }
    if(join){poly('#e9f7f44d',[22,6,57,6,106,70,71,70]);line(20,4,166,4,'#d3d9d8')}
    else{box(9,6,10,62,dark);box(10,7,8,55,rose);box(12,8,2,55,honey);poly('#e9c088',[10,62,17,62,14,71]);pt(14,70,dark)}
  }
  const lampStops=[49,82,121];
  const lampStep=x=>x<(lampStops[0]+lampStops[1])/2?0:x<(lampStops[1]+lampStops[2])/2?1:2;
  function experiment(c,at){
    const g=art(c,236,92),{box,line,poly,glow,ctx,dot}=g;
    g.grad(0,92,'#28253e','#52384d','#d29160');box(0,76,236,16,'#7e4d45');
    for(let i=0;i<25;i++)box(i*67%235,77+i*5%14,3+i%10,1,'#50334877');
    box(6,26,14,46,dark);box(2,70,32,6,dark);
    poly('#c14c4d',[7,30,21,21,30,23,30,53,19,54,7,46]);
    box(8,34,19,4,honey);dot(29,38,4,14,dark);dot(30,38,3,12,sun);
    glow(30,38,30,'#ffd271eb');poly('#ffdd837a',[30,34,136,6,136,71,30,42]);
    box(136,5,4,70,dark);box(137,5,1,69,honey);
    // 纸架沿刻度滑动，光线、投影和针眼随距离一起变化。放手后吸到最近一格。
    const [left,middle,right]=lampStops;
    const blend=(a,b,d)=>at<=middle?a+(b-a)*(at-left)/(middle-left):b+(d-b)*(at-middle)/(right-middle);
    const sharp=at>=right-4;
    box(at,43,2,30,dark);box(at-9,72,21,4,shadow);
    line(30,38,135,blend(-2,23,29),'#ffefae');
    line(30,38,135,blend(78,53,48),'#ffefae');
    moth(g,at,38,.64,2,1,dark,sun);
    box(40,83,91,2,shadow);
    for(const x of lampStops)box(x-1,81,3,6,honey);
    poly(sun,[33,84,38,80,38,88]);poly(sun,[138,84,133,80,133,88]);
    box(at-5,79,11,10,dark);box(at-4,80,9,8,honey);box(at-1,81,3,5,shadow);
    box(148,5,84,77,dark);box(150,7,80,73,'#a77a62');box(153,10,74,67,'#ffdda5');
    ctx.save();ctx.beginPath();ctx.rect(153,10,74,67);ctx.clip();
    g.glow(190,42,42,'#fff8c7');const size=blend(2.3,1.6,1.04);
    if(!sharp){
      for(let j=-2;j<=2;j++)moth(g,190+j*blend(2,1,0),44+Math.abs(j),size,0,1,'#47304864',null)
    }
    moth(g,190,44,size,0,1,sharp?dark:'#3a2747b8',sharp?sun:null);
    ctx.restore();box(156,80,5,6,dark);box(218,80,5,6,dark)
  }
  function swatch(c,n){
    const g=art(c,68,42);g.box(0,0,68,42,'#fee4a9');
    moth(g,34,22,1.28,0,n,shadow,'#fffbe0')
  }
  function hatPaper(c,open){
    if(open)return stub(c,true,false,true);
    const g=art(c,184,74),{box,poly,line,dot}=g;
    g.grad(0,74,'#6a91a7','#9bc5b8','#fbe9c3');
    dot(93,63,58,5,'#4c445473');box(56,27,72,38,dark);box(61,31,62,30,'#394060');
    dot(90,46,21,19,dark);dot(90,46,16,15,'#797694');dot(90,46,13,12,dark);
    dot(86,42,6,5,'#407e97');box(84,39,4,2,'#bceae8');box(111,33,7,3,honey);
    poly('#e2b692',[45,33,91,3,137,33]);poly('#ffebc6',[46,32,90,3,90,32]);
    line(90,3,90,30,'#a88175');box(44,29,94,6,'#fff5dc');
    for(let i=0;i<7;i++)box(64+i*8,31,6,1,'#b68278');
    box(115,25,5,11,dark);box(116,23,3,6,'#bbb6c9');dot(94,10,1,1,dark);dot(98,12,1,1,dark)
  }
  const state=()=>S.tasks.mth&&typeof S.tasks.mth==='object'&&!Array.isArray(S.tasks.mth)?S.tasks.mth:{};
  const pick=(n,max,base=0)=>Number.isInteger(n)&&n>=0&&n<max?n:base;
  const limit=(x,min,max)=>Math.max(min,Math.min(max,x));
  const clamp=(x,min,max,f)=>Number.isFinite(x)?limit(Math.round(x),min,max):f;
  const picture=(s={})=>({
    x:clamp(s?.x,60,240,128),y:clamp(s?.y,41,110,50),
    lit:s?.lit!==false,hand:s?.hand!==false,tone:pick(s?.tone,3),pose:pick(s?.pose,3),size:pick(s?.size,3,1)
  });
  const saved=s=>Array.isArray(s.saved)?s.saved.filter(v=>v&&typeof v==='object').slice(0,3).map(picture):[];
  const palette=['江上晚霞','蓝夜弯月','晨雾红日'],sizes=['幕边小影','半途','灯边大影'],poses=['平展','合翅','转身'];
  const controls=(...v)=>'<div class="choices">'+v.join('')+'</div>';
  const note=t=>t?'<div class="mth-note" role="status">'+esc(t)+'</div>':'';
  const toggle=(id,title,i,n)=>b('mth'+id,title,i,'tool','aria-pressed="'+(i===n)+'"');
  const variants=(id,words,n)=>controls(...words.map((t,i)=>toggle(id,t,i,n)));
  const artTag=(kind,desc)=>'<canvas data-mth-art="'+kind+'" role="img" aria-label="'+esc(desc)+'"></canvas>';
  const studio=()=>a('mthScene','去银幕上摆影子');
  const original=()=>a('guest-3','回卷边地图点画的那一楼');
  function wingDesk(s){
    const open=!!s.open,k=pick(s.pick,3,-1);
    const words=['每边一眼','缺口双眼','长尾三眼'];
    const remarks=['这一张每边只透一个孔，和散场票背面差一粒。','缺口对上了，每边两个针眼。按这个样子剪。','尾巴拖得太长了。原稿的后翅是圆边。'];
    const preview=artTag('stub',open?'票背画了半只蛾，两个透光小点，翅尖缺一口。':'半张红色散场票。');
    return '<button class="mth-stub" type="button" data-act="mthTurn" aria-pressed="'+open+'">'+preview+'<span>'+
      (open?'把票翻回正面':'翻过来，找翅膀的画法')+'</span></button>'+
      (open?'<div class="mth-samples">'+words.map((t,i)=>'<button type="button" data-act="mthWing" data-val="'+i+'" aria-pressed="'+(i===k)+'">'+
        artTag('pattern'+i,t+'的纸样')+'<span>'+t+'</span></button>').join('')+'</div>'+note(remarks[k]||'看翅尖和透光的小点。挑一张相同的纸样。'):'')+
      controls(s.paper&&!s.focus?a('mthLens','拿纸翅去试灯','primary'):'',studio())
  }
  const distances=['靠灯','放中间','靠银幕'];
  const results=['灯口这边影子太大，两边翅尖都跑到了幕外。','近了一些。往白幕边再挪，看看针眼能不能透光。','四粒亮点，左右各两粒。这个距离能描清楚。'];
  function lightDesk(s){
    const n=pick(s.depth,3,-1);
    return '<div class="mth-board"><canvas data-mth-art="lamp" role="slider" tabindex="0" aria-label="纸翅的位置，左边是灯，右边是银幕" aria-valuemin="0" aria-valuemax="2"></canvas></div>'+
      variants('Depth',distances,n<0?1:n)+note(results[n]||'左右拖动纸翅，或按方向键。看右边小幕，能照清两对针眼吗？')+
      controls(!s.paper?a('mthSlip','找小光圈的散场票'):'',studio())
  }
  function setLamp(c,n){
    c.setAttribute('aria-valuenow',n);
    c.setAttribute('aria-valuetext',distances[n]);
    experiment(c,lampStops[n])
  }
  function mountLamp(c){
    const root=c.closest('[data-mth-panel]');
    const depth=()=>pick(state().depth,3,1);
    const select=n=>root.querySelector('[data-act=mthDepth][data-val="'+n+'"]').click();
    let grip=null,frame=0;
    const point=e=>{
      const r=c.getBoundingClientRect();
      return (e.clientX-r.left)*c.width/r.width
    };
    const position=e=>limit(Math.round(point(e)+grip.offset),lampStops[0],lampStops[2]);
    function release(commit){
      const {id,x}=grip;grip=null;
      cancelAnimationFrame(frame);frame=0;
      if(c.hasPointerCapture(id))c.releasePointerCapture(id);
      if(!c.isConnected||S.guest)return;
      if(commit)select(lampStep(x));else setLamp(c,depth())
    }
    Q.dragSurface(c);
    c.onpointerdown=e=>{
      if(grip||S.guest||!e.isPrimary||e.button!==0)return;
      const start=point(e),x=lampStops[depth()];
      // 抓住纸翅边缘也不跳位。右边投影可一起拖，轻触它不会替玩家选灯距。
      const shadow=start>=145;
      grip={id:e.pointerId,start,x,shadow,offset:shadow||Math.abs(start-x)<=13?x-start:0};
      c.setPointerCapture(e.pointerId);c.focus({preventScroll:true})
    };
    c.onpointermove=e=>{
      if(grip?.id!==e.pointerId)return;
      grip.x=position(e);
      if(!frame)frame=requestAnimationFrame(()=>{
        frame=0;
        if(grip&&c.isConnected)experiment(c,grip.x)
      })
    };
    c.onpointerup=e=>{
      if(grip?.id!==e.pointerId)return;
      grip.x=position(e);
      release(!grip.shadow||Math.abs(point(e)-grip.start)>3)
    };
    c.onpointercancel=c.onlostpointercapture=e=>{if(grip?.id===e.pointerId)release(false)};
    c.onkeydown=e=>{
      if(S.guest||e.altKey||e.metaKey||e.ctrlKey)return;
      if(e.key==='Escape'&&grip){e.stopPropagation();release(false);return}
      const n=depth(),keys={ArrowLeft:n-1,ArrowDown:n-1,ArrowRight:n+1,ArrowUp:n+1,Home:0,End:2};
      if(!Object.hasOwn(keys,e.key))return;
      e.preventDefault();e.stopPropagation();
      if(grip)release(false);
      const next=limit(keys[e.key],0,2);
      if(next!==n)select(next)
    };
    setLamp(c,depth())
  }
  function extras(id,s){
    switch(id){
      case 'mthMend':
        return '<div class="mth-board">'+artTag('mend','补丁缝在银幕右下角。')+'</div>'+
          controls(b('mthMend',s.test?'关灯看补布':'借张画试幕布'),a('mthSlip','找小光圈的半张票'));
      case 'mthHat':
        return '<div class="mth-board">'+artTag('hat',s.flat?'帽子里藏着半幅纸翅的铅笔线。':'蓝相机顶上戴着尖纸帽。')+'</div>'+
          note(s.flat?'小光圈的观众联，翅尖有个缺口。两年后，燕尾夹在铁盒里找到了另一半。':'2013 年，小光圈在纸帽里找到了自己的半张票。')+
          controls(b('mthFlat',s.flat?'重新折好':'取下夹子，展开纸帽'),a('mthGlass',s.join?'再看拼好的两半':'看两年后的拼票记录'));
      case 'mthGlass':
        return '<div class="mth-board">'+artTag('glass',s.join?'两张票在齿孔处拼成完整的蛾影。':'散场票在玻璃上错开。')+'</div>'+
          note(s.join?'你拼的两张影印件也对上了。看齿孔两边，一边的笔迹深些。':
            '2015 年，燕尾夹和小光圈把铁盒、纸帽里的两半拼过一次。这两张是影印件，你也可以试试。')+
          controls(b('mthJoin',s.join?'分开看':'沿齿孔合起来'),a('mthHat',s.flat?'再看纸帽里的半张票':'去看相机上的纸帽'),a('mthLens','把纸样拿去试灯'));
      case 'mthMap':
      case 'mthHands':
        return '<div class="mth-board">'+artTag('row',s.near?'前排的大手挡住灯。':'后排看见手指和灯之间的空隙。')+'</div>'+
          variants('Seat',['坐后排','换到第一排'],+!!s.near)+note(s.near?'往前挪，手指把灯遮住了一截。':'从这里看，手刚好够不着灯。')+controls(studio());
      default:return ''
    }
  }
  const summary=p=>p.lit?[palette[p.tone],poses[p.pose],sizes[p.size],p.hand?'有人伸手':'空镜'].join(' · '):'灯已熄，白幕右下角露出小船形的补丁。';
  const sentFrame=s=>Number.isFinite(s.gift?.x)&&Number.isFinite(s.gift?.y)?picture(s.gift):null;
  Q.mothPrint=()=>{
    if(S.guest||Q.practicing())return null;
    const p=sentFrame(state());
    if(!p)return null;
    const c=document.createElement('canvas');
    projection(c,p);
    c.dataset.caption='银幕蛾影 · '+summary(p);
    return c
  };
  const position=p=>'横 '+p.x+'　纵 '+p.y;
  function archive(s){
    const photos=saved(s);
    if(!photos.length)return '';
    return '<div class="mth-roll">'+photos.map((p,i)=>'<div class="mth-print"><button type="button" data-act="mthRecall" data-val="'+i+'">'+
      artTag('save'+i,summary(p))+'<span>取出第 '+(i+1)+' 格</span></button>'+
      (photos.length===3?b('mthReplace',s.replace===i?'确认换成当前画':'替换此格',i):'')+'</div>').join('')+'</div>'+
      (chooseReplace(s)?controls(b('mthCancel','取消替换')):'')
  }
  const chooseReplace=s=>pick(s.replace,3,-1)!==-1;
  const hints={
    paper:'找小光圈的半张票，翻到铅笔画那面。',focus:'纸翅有了。去借脚灯，让幕上两对针眼都看得见。',
    off:'把灯点亮，才看得见你选的这一幕。',place:'在银幕上点一下，或按方向键，替蛾子选个落脚的地方。',
    same:'这张画已经夹在底片袋里了。',pinned:'存进这台电脑的底片袋了。点下方小图可以取出来重新摆。',
    full:'三格都装满了。想换哪一格，点那张小图下面的「替换此格」。',
    swap:'再点一下「确认换成当前画」，旧画就会换掉。给卷边地图的那张单独收着。',
    sent:'纪念画夹在了留言本里。回原楼，卷边地图正等着看呢。',loaded:'已把这张画摆回银幕。尽管挪，存下来的那张没有变。'
  };
  function editor(s){
    const p=picture(s.draft);
    const complete=!!s.gift;
    const view='<canvas data-mth-art="working" tabindex="0" role="img" aria-label="'+
      summary(p)+'。用方向键移动纸蛾，按住 Shift 加大步幅。"></canvas>';
    const arrow=(name,label,hint)=>b('mthMove',label,name,'mth-arrow','aria-label="向'+hint+'移"');
    const line=(what,id,values,n)=>'<div class="mth-tools"><b>'+what+'</b>'+values.map((v,i)=>toggle(id,v,i,n)).join('')+'</div>';
    return '<div class="mth-console"><div><div class="mth-frame"><div class="mth-head"><b>逆光社　／　手绘补景</b><output class="mth-xy">'+position(p)+'</output></div>'+view+
      '<div class="mth-help">点按或拖动纸蛾　·　方向键微调</div></div>'+
      '<div class="mth-bar"><div class="mth-moves">'+arrow('l','←','左')+arrow('u','↑','上')+arrow('d','↓','下')+arrow('r','→','右')+'</div>'+
      b('mthLight',p.lit?'熄灯':'点灯','',!complete&&!p.lit?'primary':'tool')+b('mthArm',p.hand?'收回手':'伸手')+b('mthShow','放大看')+'</div></div><div>'+
      line('江面','Tone',['晚霞','弯月','红日'],p.tone)+line('纸翅','Pose',poses,p.pose)+line('纸影','Size',['小','中','大'],p.size)+
      controls(b('mthKeep','存一格画面'),complete?b('mthGift','取出纪念画'):b('mthOffer','把画夹回点画单','',p.lit?'primary':'tool'))+'</div></div>'+
      '<div class="mth-hint" role="status">'+(Object.hasOwn(hints,s.hint)?hints[s.hint]:complete?'点的画夹好了。还可以另存三张，随时取出来玩。':'试出纸样和灯距，摆好以后送回后排。自己的画也可以先存。')+'</div>'+
      controls(a('mthSlip',(s.paper?'✓ ':'')+'散场票的纸样'),a('mthLens',(s.focus?'✓ ':'')+'试脚灯'),complete?a('guest-3','看卷边地图的回话','primary'):original())+
      archive(s)
  }
  function thankYou(s){
    const p=sentFrame(s);
    if(!p)return '<div class="mth-return">卷边地图收到了画，原画未留存。'+studio()+'</div>';
    return '<div class="mth-return"><b>'+Q.postDate(s.giftDay)+'　卷边地图</b><div class="mth-board">'+artTag('gift',summary(p))+'</div>'+
      '<small>后排点画　／　小光圈等人合绘　·　'+summary(p)+'</small>'+
      '<p>'+(p.hand?'我家小的把手掌贴在画上，指头短了一些。我把自己的手也贴上去，两根食指接起来，正好够到灯。':
      '小家伙一眼就看出少了一只手，把自己的举到银幕前面去。这回我坐在后排，替孩子拿着灯。')+
      '我把那句「给我」圈起来了，旁边添个「们」。</p>'+controls(a('mthScene','回礼堂再摆一张'))+'</div>'
  }
  function panel(id){
    const s=state();
    if(S.guest)return id==='mthScene'?'<div class="mth-board">'+artTag('sample','小光圈补画的江面和银幕蛾影。')+'</div><small>社团公开画样　·　手绘补景</small>':'';
    switch(id){
      case 'guest-3':return s.gift?thankYou(s):'';
      case 'mthSlip':return wingDesk(s);
      case 'mthLens':return lightDesk(s);
      case 'mthScene':return editor(s);
      default:return extras(id,s)
    }
  }
  function updated(s,root,p,finish=true){
    s.draft=p;s.moved=true;s.hint='';delete s.replace;
    const c=root.querySelector('[data-mth-art=working]');
    if(!c)return;
    projection(c,p);root.querySelector('.mth-xy').textContent=position(p);
    root.querySelector('.mth-hint').textContent=p.lit?'位置记下了。点「存一格画面」可以留住这张构图。':hints.off;
    const confirm=root.querySelector('[data-act="mthCancel"]');
    if(confirm){
      confirm.parentElement.remove();
      for(const el of root.querySelectorAll('[data-act="mthReplace"]'))el.textContent='替换此格'
    }
    if(finish)persist()
  }
  function moved(p,direction,by=7){
    if(direction==='l')p.x-=by;if(direction==='r')p.x+=by;
    if(direction==='u')p.y-=by;if(direction==='d')p.y+=by;
    return picture(p)
  }
  function mount(c,root){
    let pointer=null,paint=0;
    const keys={ArrowLeft:'l',ArrowUp:'u',ArrowDown:'d',ArrowRight:'r'};
    function aim(e){
      const box=c.getBoundingClientRect(),s=state();S.tasks.mth=s;
      const p=picture(s.draft);
      p.x=clamp((e.clientX-box.left)*300/box.width,60,240,p.x);
      p.y=clamp((e.clientY-box.top)*172/box.height,41,110,p.y);
      updated(s,root,p,false)
    }
    Q.dragSurface(c);
    c.onpointerdown=e=>{
      if(e.button!==0||S.guest||!e.isPrimary)return;
      c.setPointerCapture(e.pointerId);pointer=e.pointerId;c.focus({preventScroll:true});aim(e)
    };
    c.onpointermove=e=>{
      if(e.pointerId!==pointer)return;
      cancelAnimationFrame(paint);
      paint=requestAnimationFrame(()=>{if(c.isConnected&&e.pointerId===pointer&&!S.guest)aim(e)})
    };
    c.onpointerup=c.onpointercancel=c.onlostpointercapture=e=>{
      if(e.pointerId!==pointer)return;
      cancelAnimationFrame(paint);pointer=null;
      if(e.type==='pointerup'&&!S.guest)aim(e);
      persist()
    };
    c.onkeydown=e=>{
      if(S.guest||!Object.hasOwn(keys,e.key)||e.altKey||e.metaKey||e.ctrlKey)return;
      e.preventDefault();e.stopPropagation();
      const s=state();S.tasks.mth=s;updated(s,root,moved(picture(s.draft),keys[e.key],e.shiftKey?13:2))
    }
  }
  function hydrate(el){
    const s=state();
    for(const c of el.querySelectorAll('canvas[data-mth-art]')){
      const kind=c.dataset.mthArt;
      switch(kind){
        case 'working':projection(c,picture(s.draft));mount(c,c.closest('[data-mth-panel]'));break;
        case 'gift':projection(c,picture(s.gift));break;
        case 'sample':projection(c,picture());break;
        case 'mend':projection(c,picture({lit:!!s.test,hand:false}),false,true);break;
        case 'row':projection(c,picture({pose:2}),!!s.near);break;
        case 'stub':stub(c,!!s.open,false,true);break;
        case 'big':projection(c,picture(s.draft));break;
        case 'glass':stub(c,true,!!s.join);break;
        case 'hat':hatPaper(c,s.flat);break;
        case 'lamp':mountLamp(c);break;
        default:
          if(kind.startsWith('pattern'))swatch(c,+kind.slice(-1));
          if(kind.startsWith('save'))projection(c,picture(saved(s)[+kind.slice(-1)]))
      }
    }
  }
  function refreshPanel(root,btn,key,val){
    const focus=document.activeElement===btn,keyboard=btn.matches(':focus-visible');
    root.innerHTML=panel(root.dataset.mthPanel);hydrate(root);
    const wake=key==='mthRecall'||key==='mthGift';
    const next=wake?root.querySelector('[data-mth-art=working]'):
      [...root.querySelectorAll('[data-act]')].find(b=>b.dataset.act===key&&(b.dataset.val??'')===val)
      ||root.querySelector('[data-go=guest-3]')||root.querySelector('button');
    if(focus||wake)next?.focus({preventScroll:true});
    if(key==='mthOffer'&&state().gift)root.querySelector('[data-go=guest-3]')?.focus();
    else if(keyboard||wake)next?.scrollIntoView({block:'nearest',inline:'nearest'})
  }
  function storeFrame(s,d,n){
    const album=saved(s);
    if(!d.lit)return 'off';
    if(album.some(p=>Object.keys(p).every(k=>p[k]===d[k])))return 'same';
    if(n<0&&album.length===3)return 'full';
    if(n>=0&&s.replace!==n){s.replace=n;return 'swap'}
    album[n<0?album.length:n]={...d};s.saved=album;delete s.replace;
    return 'pinned'
  }
  Q.modules.push({
    block(r){
      const html=panel(r.id);
      return html?'<section class="mth" data-mth-panel="'+r.id+'">'+html+'</section>':''
    },
    hydrate,
    action(key,val,button){
      if(!key.startsWith('mth'))return false;
      const root=button?.closest('[data-mth-panel]');
      if(!root||S.guest)return false;
      if(key==='mthShow'){
        const desc=summary(picture(state().draft));
        modal('后排的银幕　／　手绘补景','<div class="mth-big">'+artTag('big',desc)+'<div>'+esc(desc)+'</div></div>','big');
        return true
      }
      const s=state();S.tasks.mth=s;
      const d=picture(s.draft);let text='';
      if(key!=='mthReplace')delete s.replace;
      s.hint='';
      switch(key){
        case 'mthMove':updated(s,root,moved(d,val));return true;
        case 'mthTurn':s.open=!s.open;break;
        case 'mthMend':s.test=!s.test;break;
        case 'mthFlat':s.flat=!s.flat;break;
        case 'mthJoin':s.join=!s.join;break;
        case 'mthSeat':s.near=+val===1;break;
        case 'mthWing':
          s.pick=+val;
          if(s.pick===1){s.paper=true;text='两眼缺口的纸样收下了。'}
          else s.misses=(+s.misses||0)+1;
          break;
        case 'mthDepth':
          s.depth=+val;
          if(s.depth===2){s.focus=true;text='纸样贴近银幕，针眼照清楚了。'}
          else s.misses=(+s.misses||0)+1;
          setLamp(root.querySelector('[data-mth-art=lamp]'),s.depth);
          for(const choice of root.querySelectorAll('[data-act=mthDepth]'))
            choice.setAttribute('aria-pressed',+choice.dataset.val===s.depth);
          root.querySelector('.mth-note').textContent=results[s.depth];
          persist();if(text)notify(text);return true;
        case 'mthTone':d.tone=+val;break;
        case 'mthPose':d.pose=+val;break;
        case 'mthSize':d.size=+val;break;
        case 'mthArm':d.hand=!d.hand;break;
        case 'mthLight':d.lit=!d.lit;break;
        case 'mthKeep':s.hint=storeFrame(s,d,-1);break;
        case 'mthReplace':s.hint=storeFrame(s,d,+val);break;
        case 'mthCancel':break;
        case 'mthRecall':
          Object.assign(d,picture(saved(s)[+val]));s.hint='loaded';s.moved=true;break;
        case 'mthGift':Object.assign(d,picture(s.gift));s.hint='loaded';break;
        case 'mthOffer':
          if(!s.paper)s.hint='paper';
          else if(!s.focus)s.hint='focus';
          else if(!d.lit)s.hint='off';
          else if(!s.moved)s.hint='place';
          else if(!s.gift){s.gift={...d};s.giftDay=Q.playerDay();s.hint='sent'}
          break;
        default:return false
      }
      if(root.dataset.mthPanel==='mthScene')s.draft=d;
      refreshPanel(root,button,key,val);persist();
      if(text||s.hint)notify(text||hints[s.hint]);
      return true
    }
  })
})();
