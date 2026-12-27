// 逆光社《星星靠站》。2013 的手推模型，2016 的班级节目，2020 以后接手的桌上小戏。
(() => {
  'use strict';
  const attach=(from,to,label)=>(Q.more[from]??=[]).push([to,label]);
  const entry=(id,site,title,author,date,text,opts)=>{
    Q.page(id,site,title,author,date,text,opts);
    return (who,at,line,links=[])=>Q.reply(id,who||author,at,line,links);
  };
  attach('capDesk-5','rhsClass','第二年的练习片换成了什么？');
  attach('capFoley-3','rhsLine','借灯那班孩子，演到了第几颗星？');
  attach('dv','rhsStage','今晚的社员场 · 星星靠站');
  attach('rhsClass','rhsStage','十年后，把车交给你开');
  attach('rhsLine','rhsStage','桌子钉稳了，再演一场');
  attach('huttower-6','rhsSound','唱到最后，第一排又起了个头');
  attach('mthHands','rhsLine','倒回去看谢幕前那一场');
  attach('pic','rhsBoard','逆光社道具照 · 木头巴士开门了');

  Q.people['发条司机']={id:'rhsCab',ico:'pc',sig:'下车带好自己的轮子。',online:'小车收进抽屉以后',
    hobby:'收坏闹钟，配不成对的齿轮',friends:['小半卷','星号笔','修琴佬'],
    avatars:['2013 橡皮轮胎','2016 一面小后视镜','2020 拧上发条的小车']};
  Q.people['星号笔']={id:'rhsPencil',ico:'star',sig:'擦不干净的地方就添一颗。',online:'画好最后一页，刷子还泡在水里的时候',
    hobby:'给布景画窗，挑一扇留灯',friends:['水塔下','发条司机','燕尾夹'],
    avatars:['2016 带线头的星星','2020 铅笔屑卷成的花','2023 蓝手套上的黄点']};
  for(const [who,friend] of [['小半卷','发条司机'],['水塔下','星号笔']]){
    const f=Q.people[who]?.friends;
    if(f&&!f.includes(friend))f.push(friend);
  }

  const first=entry('rhsClass','dv','今年换练习片，谁肯蹲在桌底下开车','小半卷','2013-04-08 19:32',
    '去年我在这儿求过一次，换部片子给新生看。发条司机把一辆木头巴士推到社团桌上，说他会开。我问怎么开，他把自己的凳子往外踢了踢，人就不见了。',{
      tags:'逆光社 练习片 练习篇 星星靠站 星星靠战 木头巴士 换片 桌上戏 社团 招新',
      detail:'四月十二日　晚七点　《到家》试映。想学推车的同学提前一刻钟进场，门口收旧尺子。',
      links:[['capDesk-5','去年说的那句话']]});
  first('发条司机','2013-04-08 19:37','桌布有条缝，给我一根尺子就够了。不要用软的，软尺只能把车拖回来。');
  first('阿卷的同桌','2013-04-08 19:43','尺子给你。三厘米那里有道印，你踩着的时候替我把它压平。');
  first('水塔下','2013-04-08 20:13','报站交给我。以前学过一段，念到终点，台下还有人想往前门挤。');
  first('','2013-04-08 20:22','站名还没起。就叫「到家」怎么样？我跟车跑了半个晚上，想听这句。');
  first('小光圈','2013-04-09 06:18','昨天图床传的那张，放大看，车门后面有个三角。谁的饭团漏在里面了？',[['rhsBoard','会动的前门']]);
  first('','2013-04-12 22:17','放完《到家》了。第一次，有人要求把职员表放慢一点。司机从桌底下钻出来还没站直，名字已经走完了。');
  first('发条司机','2020-09-11 21:02','有人还留着那块桌布。往上捧，里面滚出来半只车轮。小半卷，咱们这个班有接班的了。',[['rhsMark','接到哪一班去了']]);

  const board=entry('rhsBoard','pic','道具照 03 · 对着车门画停车线','发条司机','2013-04-08 21:26',
    '合上门，车壳上画的线全挤成一团。开门才见分晓。三块地砖是纸板裁的，司机在桌布下面摸不清谁是谁，劳驾站在上面的人报个位置。',{
      tags:'木头巴士 道具照 桌上戏 停车线 三角 地砖 车门 到家',
      detail:'放映室 · 布景柜第三层\n站台从左往右铺方砖、三角砖、圆盖。门下沿正中有一记白粉笔。等它碰见同样的图形，推杆就别动了。',
      links:[['rhsClass','新学期开的第一班车']]});
  board('纸飞机','2013-04-08 21:35','三个车窗都得剪开吗？我剪一个就得把剪刀抽出来喘口气。');
  board('','2013-04-08 21:40','留一扇就好。另两扇刚好挡住我的手。你把那几块小纸片给我当车票。');
  board('小半卷','2013-04-08 22:02','明早开门拍一张，脚踏板上那块别擦。我把粉笔借出去一支，回来只剩这么个角。');
  board('','2013-04-09 06:09','补在原图背后了。合上还能遮住，效果很好。');
  board('星号笔','2020-09-12 18:27','我们排了三次，前两次门都开在树干上。第三次照你这张摆，终于不用把树拔出来。',[['rhsMark','今年重描的站台']]);
  board('','2020-09-12 18:46','你们嘴下留情，树底下那截是我的圆规腿。');

  const credit=entry('rhsPaper','press','小剧场的名单印到哪一折了','燕尾夹','2016-04-30 08:22',
    '早起买了四份。爸把戏名给圈了，妈把演出时间给圈了。我把纸往里折一下，老老实实把自己的名字圈住。灯光那一行，排在小提琴后头。',{
      board:'剧场来信',tags:'灯光名单 燕尾夹 旧报纸 小脚灯 舞台 小剧场',
      detail:'四月三十日　小剧场周末场　《核桃街》\n道具　木梯一张、纸墙两道、搪瓷脸盆五个。\n灯光助理一名，名字被红铅笔圈了两遍。背页的折线上留了一小片蓝漆。'});
  credit('阿卷的同桌','2016-04-30 08:37','我今天值门口，给你留一份没折过的。整张摊开得两个人走。');
  credit('','2016-04-30 08:42','先量量你的胳膊。上回咱俩抬张布景，门是进了，人卡在外头。');
  credit('水塔下','2016-05-06 08:12','包灯那一份我铺在教室窗边了。背面写的两个字快蹭掉了，劳驾再写一遍。',[['capFoley-4','纸跟灯一起来的']]);
  credit('','2016-05-06 08:31','车头。木头车最前面给我留了个圆洞，正好塞得进那盏小的。名单朝里卷，蹭不掉。',[['rhsBoard','这辆，旧车还开得动']]);
  credit('水塔下','2016-05-08 10:05','还你了。红圈旁边多了个小小的勾，是全班点过名的意思。八个人，一个都没落下。',[['rhsLine','昨晚星星们怎么排的']]);
  credit('','2023-08-16 14:36','纸边都软了。我妈把红圈附近一小块剪下来装框，剩下那么大一块，叠起来还挺像盏灯。');

  const line=entry('rhsLine','dv','全班八个人，数星星怎么才数到七','水塔下','2016-05-07 19:52',
    '演完小朋友排的《星星靠站》。七颗挂在后面，一颗到点才亮。第一排家长太心急，数到七就给我打手势。我两只手正抬着桌子，没法比个八还给他。',{
      tags:'八颗星 第八颗星 演星星 星星靠站 星星靠战 水塔下 借灯 脚灯 逆光社',
      detail:'五月七日　19:40　《星星靠站》\n七颗站在后排，一颗蹲在桌下。谢幕时请大家别忙着上来，桌下的人没出来，桌子抬不动。',
      links:[['capFoley-3','那几盏灯怎么借的'],['rhsPaper','包最小那盏的报纸'],['rhsClass','车子从这儿借的']]});
  line('星号笔','2016-05-07 19:59','老师，那只手是跟您要我书包的。里面有两袋饼干，我说过演完分。');
  line('燕尾夹','2016-05-07 20:03','我看见车动了，桌子也动了。车到站，后头那栋楼跟着下了车。');
  line('','2016-05-07 20:11','有孩子喊加演。饼干请留给我两块，我再把桌子往前挪。');
  line('卷边地图','2016-05-07 21:31','桌脚现在正压在过道中间那条线。刚回去取了支笔，发现画里的过道也歪了。',[['mthHands','后来他们演的那出']]);
  line('星号笔','2016-05-08 08:19','昨天车开得快，我还没举灯就到站了。我同桌下了台一直问，明天能不能开回来接她。');
  line('','2020-09-12 21:15','今天有两个人举着半只车轮来看我，说这一回要坐到终点。先让我把桌子钉住。',[['rhsMark','新生练习簿']]);
  line('燕尾夹','2023-08-17 07:40','把那张名单的背面也带来了。车头的印子还在，想再演，灯我借。',[['rhsPaper-4','圈里写了什么？']]);

  const cab=entry('rhsCab','home','我的第一份工作，在桌子底下','发条司机','2013-04-08 23:15',
    '今晚回家练推车，把闹钟也推到桌子边上。爸拿着枕头路过，看我两眼，说到点了，能不能顺道把我也捎到床上。',{
      skin:'vinyl',tags:'发条司机 闹钟 木头车 练习片 逆光社',
      links:[['rhsClass','桌下的工作是谁招的'],['rhsBoard','收车前拍的一张']]});
  cab('修琴佬','2013-04-09 09:07','你那个闹钟少条腿，拿来，我给它配只轮子。');
  cab('','2014-10-08 23:41','修好了。现在一打铃就自己往外走，我只好拿袜子堵住下坡。');
  cab('','2016-05-06 18:31','给小朋友开一趟车。小孩要买回程票，我从口袋里摸了半天，出门时只带了一张月票。');
  cab('星号笔','2016-05-07 12:01','您在后门等我。昨晚剪了一书包月票，换您一把能打开车门的尺。');
  cab('','2020-09-12 16:20','车交了。交班的人坐在桌子底下，接班的人也坐在桌子底下，签字的时候纸放在对方膝盖上。');
  cab('','2023-08-17 08:05','早班下车，有人正弯腰看车底。我还想喊他起来，仔细一看，手里拿着一条会走的尺。');

  const pen=entry('rhsPencil','home','作业本上的小星号，能剪下来交吗','星号笔','2016-05-06 17:26',
    '水塔老师说画星星。第一颗有五个角，第二颗有六个，第三颗一直画下去，成了块饼干。我剪到最后一颗，发现自己把本子也剪短了。',{
      skin:'star',tags:'星号笔 演星星 小学 礼堂 练习本',
      links:[['capFoley-3','老师说要借小灯']]});
  pen('水塔下','2016-05-06 17:38','可以交。不过你得告诉我，剪掉的那道算术题怎么算。');
  pen('','2016-05-06 17:49','八减一等于七。算式在车轮上，圆的地方就是那个八。');
  pen('','2018-03-21 17:33','我把角越画越细。放学前一看，扎破了六页纸，最后一页那点正好给鲸鱼画眼睛。');
  pen('','2020-09-10 20:07','逆光社报名。问我会干什么，我说开车。负责记名字的学长给我留了个桌底下的位子。');
  pen('发条司机','2020-09-10 21:11','那位子有张脚垫，夏天朝上是竹片，冬天朝上是旧校服。拿到新车先看一眼车门。',[['rhsBoard','怎么停靠']]);
  pen('','2021-08-21 22:04','那位吹口琴的叔叔在节目单后面替我写了三个圈，头两个用铅笔戳黑了。最后一个留着画星星。');
  pen('','2023-08-16 20:32','带新生。第一件事，把下面那张脚垫洗了。晾出去才知道有两件校服，胸口那个校徽拆下来正好当车灯。');

  const mark=entry('rhsMark','dv','新生接力簿 · 开往桌子那一头','星号笔','2020-09-11 18:42',
    '从布景柜里找到师兄开过的那辆车。轮子裂开，前头还留着个洞。我们想把《星星靠站》再做一遍，换三块能拆的远景。一张桌子，三处终点。',{
      tags:'逆光社 新生 练习片 星星靠站 纸板剧场 发条司机 接班 复排',
      detail:'社课日记　布景柜第三层\n近处沿用老车和三块地砖。远景各做一张，有人认领水塔，有人画摩天轮，剩下一位要把晾衣绳牵到天台上。\n保留教室演出时的八颗星，用画纸和木片演。',
      links:[['rhsLine','念小学时的那次'],['rhsClass','老车第一回出门'],['rhsPencil-4','报名那天']]});
  mark('小半卷','2020-09-11 19:10','说好拿来教剪接。你们把桌布掀起来一看，有道缝，缝里的尺子可别一起剪短了。');
  mark('发条司机','2020-09-12 16:28','车轮的另半边送到了。你说画三个终点，来得及给我多剪两张票吗？');
  mark('','2020-09-12 16:47','给您月票还不行？这回能坐一整年。');
  mark('修琴佬','2021-08-22 09:19','收到了，我把昨晚那两下吹给徒弟听，他抢在我前面接了第三下。你们留的那个空，真不好留。',[['rhsSound','电台抄下的三个圈']]);
  mark('','2023-08-17 10:50','新来的把车窗裁成了一格格的，透过去能看见三块布景还靠在墙角。给你们留个摆桌子的地方。');

  const score=entry('rhsSound','radio','口琴只吹两下，第三格请空着','修琴佬','2021-08-22 08:37',
    '昨晚老师唱了足足三分钟。口琴师傅替他接住最后一句，散场又在台口吹了两声，几个做短片的学生一齐抬手。纸上看只画了三个圈圈。',{
      tags:'口琴 三拍 出场拍子 口琴叔叔 留白 第八颗星 星星靠站 听写',
      links:[['huttower-6','水塔下终于唱满三分钟'],['rhsPencil-6','谁手里有那张纸'],['rhsMark','原来是这班车']]});
  score('水塔下','2021-08-22 08:49','我站帘子背后还想上去谢幕。刚迈出左脚，一只小胳膊给我按了回去。');
  score('星号笔','2021-08-22 09:02','是我。吹口琴的时候谁也别出来，等他收起琴，那一格得留给最后一颗星。');
  score('','2021-08-22 09:24','刚吹给徒弟听了一回。他说一个音都不漏还能算错？我把最后一格指给他看了。');
  score('燕尾夹','2021-08-22 12:18','我帮你们做个翻牌子的人。两只手各画一个黑圈，第三下摊开手。');
  score('','2023-08-17 09:13','铅笔圈还没掉，把纸对着窗户一照，几个洞排成一行，正好抄在新谱上。');

  const stage=entry('rhsStage','dv','星星靠站 · 今晚谁来排一场','星号笔','2023-08-17 11:05',
    '小半卷老师，您的课还用旧片吗？桌子钉稳了。七颗星缝在布景上，最后那颗从哪盏灯里出来，哪一拍动，请把原来的走法排给新同学看。到哪儿下车由你挑。',{
      tags:'星星靠站 星星靠战 小剧场排练 排练台 练习片 练习篇 第八颗星 演星星 排演 排练时间 演出时间 走台 三拍 星星巴士 桌上小戏',
      detail:'八月十七日　逆光社放映室　新生场\n排练时间　19:15 到 19:40。搬桌子从西门进，别急着把桌布铺平。\n演出时间　20:00。每场十二秒，想换个终点就再来一趟。看完留一份给接班的同学。',
      links:[['rhsMark','看前几届的接力簿'],['rhsBoard','车门的粉笔记号'],['rhsPaper-4','包灯纸上的两个字'],['rhsSound','翻口琴谱']]});
  stage('小半卷','2023-08-17 11:13','课表给你们挪了一行。等这趟车一开，我先去把桌子下面那张垫子抢下来。',[['capDesk-5','我确实说过要换一部']]);
  stage('水塔下','2023-08-17 11:32','来水塔接我。我有点高，能不能把车顶掀开？');
  stage('发条司机','2023-08-17 11:39','不必，您坐我这儿。尺子放下去，那条路有一桌子长。');
  stage('九号窗','2023-08-17 12:04','开到晾衣绳底下，替我看看，那儿还挂着一件白衬衣没有？',[['weather-3','当时追着衣架跑']]);
  stage('','2023-08-17 12:26','我把衬衣画上了。袖口晃一晃，可以给车子指路。');
  stage('阿卷的同桌','2023-08-17 13:11','我报名坐摩天轮。原来画在后排的一张票根，竖起来竟能围成整整一圈。');

  const W=288,H=154,LAST=120;
  const terminals=['水塔顶','摩天轮','晾衣绳'];
  const choices=[
    ['方砖','三角砖','圆盖'],
    ['车头','车顶','站牌'],
    ['第一拍','第二拍','第三拍']
  ];
  const right=[1,0,2],notes=[48,56,64],marks=[119,163,207];
  const limit=(v,max,min=0)=>Number.isInteger(v)&&v>=min&&v<=max?v:min;
  const good=pick=>right.every((value,i)=>pick[i]===value);
  const blank=pick=>pick.some(n=>n===-1);
  const head=v=>Math.min(LAST,Math.max(0,Math.round(v)||0));
  function read(){
    const x=S.tasks.rhs||{},pick=right.map((_,i)=>limit(x.pick?.[i],2,-1)),route=limit(x.route,2);
    const seen=Array.isArray(x.seen)?[...new Set(x.seen.filter(n=>Number.isInteger(n)&&n>=0&&n<3))]:[];
    return {pick,route,seen,days:Q.postDays(x.days,seen),done:!!seen.length,ready:good(pick)&&x.ready===true,
      opened:x.opened===true,folded:x.folded===true,count:limit(x.count,3)};
  }
  // 全部坐标按纸板画幅取整，车轮、门轴、吊线和远景各走自己的轨迹。
  const ink='#201a37',gold='#ffcf62',light='#fff2b7',aqua='#68e0cd',salmon='#ff7956';
  const mix=(a,b,t)=>a+(b-a)*t;
  const unit=x=>Math.min(1,Math.max(0,x));
  function ease(t,a,b){const p=unit((t-a)/(b-a));return p*p*(3-2*p)}
  function tools(c){
    const g=c.getContext('2d'),round=Math.round;
    const r=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(round(x),round(y),round(w),round(h))};
    function l(x,y,X,Y,color,w=1){
      const count=Math.max(1,Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y))));
      g.fillStyle=color;
      for(let i=0;i<=count;i++)g.fillRect(round(mix(x,X,i/count)),round(mix(y,Y,i/count)),w,w);
    }
    function o(x,y,a,b,color){
      a=round(a);b=Math.max(1,round(b));
      for(let i=-b;i<=b;i++){
        const k=round(Math.sqrt(1-i*i/(b*b))*a);
        r(x-k,y+i,k*2+1,1,color);
      }
    }
    function star(x,y,big=false){
      const scale=big?2:1;
      const sprite=['....i....','...igi...','...ili...','iiiglgiii','iglllllgi','.igllggi.','..igggi..','..igigi..','.igi.igi.','.ii...ii.'];
      for(const [j,line] of sprite.entries())for(let i=0;i<line.length;i++){
        const p=line[i];
        if(p!=='.')r(x+(i-4)*scale,y+(j-4)*scale,scale,scale,p==='i'?ink:p==='g'?gold:light);
      }
      if(big){r(x-2,y+1,2,2,ink);r(x+2,y+1,2,2,ink)}
    }
    return {r,l,o,star};
  }
  function scenery(p,t,end){
    const {r,l,o}=p;
    r(0,0,W,H,ink);
    const sky=['#25224b','#333264','#40447a','#5c568c','#92699d','#cf8087'];
    for(let i=0;i<sky.length;i++)r(0,13*i+7,W,15,sky[i]);
    o(43,45,13,13,'#c49584');o(43,44,12,12,light);o(47,40,10,10,'#40447a');
    for(const [a,y] of [[37,65],[108,56],[195,44],[245,67]]){
      const x=a-t*.62;
      r(x-18,y,30,2,'#9c83ab');r(x-8,y-2,14,2,'#9c83ab');
    }
    for(let j=0;j<19;j++){
      const x=j*16-6,y=62+(j*31%24);
      r(x,y,15,110-y,'#353157');r(x+6,y-6,2,6,'#353157');
      for(let m=0;m<9;m++){
        r(x+3+m%3*4,y+3+Math.floor(m/3)*6,2,3,(j+m*7)%4?'#555881':'#edaa68');
      }
    }
    r(0,95,W,19,'#24566c');
    for(let j=0;j<44;j++)r((j*47+Math.floor(t*2))%288,96+(j*29)%12,1+j%6,1,j%2?'#4f90a3':'#e3b368');
    for(const [x,y,w] of [[4,89,44],[107,96,51],[210,94,49]]){
      r(x,y,w,17,'#272a41');r(x+3,y-4,w-6,4,'#40274d');r(x+6,y-7,w-12,3,'#653750');
      for(let i=0;i<5;i++)r(x+6+i*7,y+4,4,7,(x+i)%3?'#ffb976':'#526d8e');
    }
    // 接力簿里的三块可换远景。返回最后一颗星的落点。
    if(end===0){
      for(let i=0;i<3;i++){
        const y=63+12*i;
        l(207-i*2,y,232+i*2,y+12,'#301f36',2);l(232+i*2,y,207-i*2,y+12,'#301f36',2);
      }
      l(208,61,202,104,ink,3);l(233,61,239,104,ink,3);
      r(199,47,43,20,ink);r(201,48,39,16,'#9f4d48');
      for(let i=0;i<6;i++)r(203+i*6,49,4,14,i<4?'#dc7550':'#bc5646');
      r(197,60,47,3,ink);r(198,60,44,1,gold);r(200,50,41,2,ink);
      for(let i=0;i<11;i++)r(197+i*2,46-i,47-i*4,1,i<3?'#593246':'#e7684a');
      r(219,30,2,7,ink);
      for(let i=0;i<10;i++)r(233,62+i*4,7,1,light);
      r(233,62,1,42,ink);r(239,62,1,42,ink);
      return [220,30];
    }
    if(end===1){
      const x=217,y=68,theta=(t-10)*.27;
      l(x,y,200,106,ink,4);l(x,y,235,106,ink,4);
      l(202,102,234,102,salmon,2);
      for(let i=0;i<36;i++){
        const a=theta+i*Math.PI/18,b=a+Math.PI/18;
        l(x+29*Math.cos(a),y+29*Math.sin(a),x+29*Math.cos(b),y+29*Math.sin(b),'#ffe395',2);
        if(i%4)continue;
        const cx=x+29*Math.cos(a),cy=y+29*Math.sin(a);
        l(x,y,cx,cy,'#ffb472');l(cx,cy,cx,cy+3,ink);
        r(cx-5,cy+3,11,8,ink);r(cx-4,cy+4,9,6,i%8?salmon:aqua);
        r(cx-3,cy+5,7,2,light);
      }
      o(x,y,5,5,ink);o(x,y,3,3,gold);
      return [x,y];
    }
    r(177,80,88,28,ink);r(179,82,84,26,'#57426c');
    for(let i=0;i<5;i++)r(184+16*i,86,10,12,i===3?gold:'#333056');
    for(const x of [184,253]){r(x,38,3,42,ink);r(x,39,1,41,'#bb8779')}
    l(185,43,217,49,ink);l(218,49,254,43,ink);
    const delta=2*Math.sin(t*2);
    for(let i=0;i<4;i++){
      const x=189+16*i,y=45+(i===1||i===2?3:1),col=i===2?'#ffefc5':[salmon,aqua,light,'#7195dc'][i];
      for(let j=0;j<17;j++)r(x+delta*j/16,y+j,10,1,col);
      if(i===2){r(x-4,y+2,4,6,col);r(x+10,y+2,4,6,col);r(x+5,y,1,15,'#cca392')}
      r(x,y-3,2,5,gold);r(x+8,y-3,2,5,gold);
    }
    return [220,45];
  }
  function tile(p,n,x,y,c){
    const {r,l,o}=p;
    if(n===0){r(x-4,y-4,9,9,c);r(x-2,y-2,5,5,ink)}
    if(n===1)for(let i=0;i<5;i++)r(x-i,y-4+i*2,i*2+1,2,c);
    if(n===2){o(x,y,5,5,c);o(x,y,3,3,ink)}
  }
  function platform(p,t){
    const {r,l,o}=p;
    r(0,109,W,33,'#99504c');r(0,108,W,3,ink);r(0,112,W,2,'#d68a5b');
    for(let y=114;y<139;y+=6){r(0,y,W,1,'#713b48');r((y*7)%196,y,2,6,'#673847')}
    r(0,121,W,18,'#432941');r(0,120,W,1,gold);
    marks.forEach((x,i)=>{r(x-9,122,19,15,ink);tile(p,i,x,129,i===1?light:'#b6cbd9')});
    r(39,93,36,22,ink);r(41,95,32,18,'#d89567');r(45,99,24,11,'#594052');
    r(34,92,46,4,ink);r(37,88,40,5,salmon);r(43,84,28,4,'#ff956f');
    r(48,100,18,8,gold);r(52,101,2,6,'#ae623b');r(60,101,2,6,'#ae623b');
    r(238,79,4,39,ink);o(240,76,10,10,ink);o(240,76,8,8,light);r(234,74,13,4,'#803342');
    for(const x of [87,245,254]){
      const sway=Math.sin(t*2+x);
      r(x,94,3,20,ink);o(x+sway,91,9,10,'#184954');o(x-2+sway,89,7,8,'#2f816e');
      r(x-6+sway,86,4,2,'#83b873');
    }
  }
  // 模型车的门和轮子共用同一个局部坐标原点。刹车后，轮子随车一起停住。
  function trolley(p,X,Y,opening,turn,on){
    const {r,o,l}=p,x=Math.round(X),y=Math.round(Y);
    o(x+49,y+1,48,3,'#4d2a3a');
    for(const k of [19,76]){
      o(x+k,y-6,9,9,ink);o(x+k,y-6,6,6,'#665169');o(x+k,y-6,4,4,light);
      l(x+k,y-6,x+k+4*Math.cos(turn),y-6+4*Math.sin(turn),'#94475a',2);
    }
    r(x+2,y-37,93,27,ink);r(x+7,y-42,81,36,ink);r(x+88,y-35,10,27,ink);
    r(x+6,y-39,83,27,'#f09b42');r(x+4,y-35,89,23,gold);r(x+9,y-41,77,3,'#f9e3a7');
    r(x+11,y-44,36,3,ink);r(x+12,y-43,34,1,aqua);
    r(x+4,y-20,92,9,'#df5744');r(x+4,y-20,91,2,light);
    r(x+6,y-35,85,14,ink);
    for(let i=0;i<4;i++){
      const k=x+8+13*i;
      r(k,y-33,11,10,i%2?'#b7634d':'#43678c');r(k,y-33,11,2,light);
      r(k+2,y-30,2,4,i%2?gold:aqua);r(k+4,y-32,1,3,'#fffbc0');
      if(i===1||i===3){o(k+7,y-27,2,3,ink);r(k+4,y-25,6,2,ink)}
    }
    r(x+79,y-34,10,11,'#5292a4');r(x+82,y-32,6,2,light);r(x+86,y-30,2,2,light);
    r(x+59,y-34,18,26,ink);r(x+61,y-31,14,22,'#47314d');
    const shift=Math.round(opening*7);
    for(let i=0;i<2;i++){
      const k=x+60+i*8+(i?shift:-shift);
      r(k,y-33,8,23,'#e37243');r(k+1,y-32,6,21,light);r(k+2,y-31,4,10,'#375975');
      r(k+2,y-19,4,7,'#c45942');
    }
    r(x+57,y-9,22,3,ink);r(x+58,y-9,20,1,gold);
    if(opening>.55)tile(p,1,x+68,y-15,light);
    r(x+90,y-12,11,5,ink);r(x+91,y-11,9,2,'#b47e63');
    r(x+91,y-18,6,5,ink);r(x+92,y-17,4,3,on?light:'#915e56');
    r(x+3,y-17,3,4,salmon);r(x+29,y-16,14,3,light);
  }
  function curtain(p,t){
    const {r,o,l}=p;
    r(0,0,W,10,'#331937');
    for(let i=0;i<9;i++){
      const x=16+i*32;
      o(x,4,21,14,ink);o(x,3,21,13,gold);o(x,2,21,12,'#84223b');o(x,0,20,10,'#c03747');
      o(x-5,3,8,4,'#db524a');
    }
    for(const side of [0,1]){
      for(let y=0;y<138;y++){
        const w=23+6*Math.cos(y*.039)-ease(t,0,.8)*3;
        const x=side?W-w:0;
        r(x,y,w,1,ink);r(x+1,y,w-2,1,'#761e3b');r(x+4,y,w-9,1,'#b9344c');
        r(x+6,y,3,1,'#ea5949');r(x+w-9,y,3,1,'#851f42');
      }
      r(side?W-19:0,78,19,5,gold);r(side?W-19:0,79,19,1,light);
      l(side?W-16:16,82,side?W-22:22,95,gold,2);r(side?W-24:20,94,6,5,gold);
    }
    r(0,139,W,3,'#f7b957');r(0,142,W,12,ink);
    for(let i=0;i<18;i++){const x=4+i*17,y=151-(i*13%7);o(x,y,7,7,'#422443');o(x,y+1,6,6,'#241b36')}
  }

  function frame(c,at,pick,end,photo=false){
    const p=tools(c),{r,o,l,star}=p,t=at/10;
    const where=pick[0]<0?1:pick[0],lamp=pick[1]<0?0:pick[1];
    const point=scenery(p,t,end);
    for(const [i,x] of [68,95,120,141,168,194,251].entries()){
      const y=24+(i*17%19),swing=Math.round(1.6*Math.sin(t*1.9+i));
      l(x,10,x+swing,y-3,'#a29593');
      star(x+swing,y);
    }
    platform(p,t);
    const start=notes[pick[2]]??64;
    const correct=good(pick);
    const run=ease(t,.12,3.45),exit=correct?ease(t,8.7,11.7):0;
    const x=mix(-97,marks[where]-68,run)+240*exit;
    const y=117-(1-run)*Math.sin(x*.15)-exit*Math.sin(x*.2);
    const open=ease(t,3.45,4.2)*(1-ease(t,8.15,8.65));
    trolley(p,x,y,open,x/8,lamp===0&&at>=start);
    const lights=[[x+94,y-16],[x+30,y-44],[240,77]];
    if(pick[1]>=0&&at>=37){
      const [sx,sy]=lights[lamp];
      o(sx,sy,6,6,ink);o(sx,sy,5,5,'#dc6f4a');o(sx,sy,3,3,at<start?'#843f4f':light);
      if(at>=start&&at<start+7){
        for(const dx of [-1,1]){l(sx+dx*7,sy-6,sx+dx*10,sy-9,gold);l(sx+dx*7,sy+6,sx+dx*10,sy+9,gold)}
      }
      if(pick[2]>=0&&at>=start){
        const u=ease(at,start,start+(correct?32:16));
        const [dx,dy]=correct?point:[sx-4,sy-21];
        const a=mix(sx,dx,u),b=mix(sy,dy,u)-Math.sin(u*Math.PI)*(correct?18:4)+Math.sin(t*3)*u;
        if(u>0&&u<1){
          for(let j=1;j<=6;j++){
            const v=unit(u-.042*j);
            r(mix(sx,dx,v),mix(sy,dy,v)-Math.sin(v*Math.PI)*(correct?18:4),2,2,j%2?gold:aqua);
          }
        }
        star(a,b,at>start+5);
      }
    }
    if(at>=44&&at<=74)for(let i=0;i<3;i++){
      const xx=119+i*22,yy=62-Math.max(0,1-Math.abs(at-notes[i])/5)*5;
      o(xx,yy,8,8,ink);o(xx,yy,6,6,at>=notes[i]?gold:'#9980aa');
      if(i<2)o(xx,yy,4,4,ink);else{o(xx,yy,4,4,light);o(xx,yy,2,2,'#785787')}
    }
    if(at>98&&correct){
      for(let i=0;i<9;i++){
        const x=30+i*29,y=52+21*Math.sin(i*7+t);
        r(x-1,y,3,1,gold);r(x,y-1,1,3,light);
      }
    }
    curtain(p,t);
    if(photo){
      r(26,55,76,13,ink);
      for(let j=0;j<7;j++){r(30+10*j,60,6,2,gold);r(31+10*j,59,2,4,light)}
      r(142,117,5,4,light);r(179,117,5,4,light);
    }
  }
  function direction(pick){
    if(pick[0]!==1)return pick[0]===0?'车门对着方砖，脚踏板的粉笔记号没接上。往右挪一块。':'圆盖下面是排水沟。车门背后的记号还在左边。';
    if(pick[1]!==0)return pick[1]===1?'灯搁车顶，车前的圆洞还空着。翻翻燕尾夹在报纸背面写的两个字。':'站牌自己亮了，车开走的时候谁把小灯带上？去看那张包灯纸。';
    if(pick[2]!==2)return pick[2]===0?'星星跟第一下口琴撞上了。谱上还有一颗黑点。':'第二下口琴还没收住。最后那一格，谁来填？';
    return '';
  }
  const finales=[
    ['水塔下','这班车会认人。开到老师家，在水塔盖上头等着，等我把最后一个音唱完。'],
    ['阿卷的同桌','绕了整整一圈。车票没剪，我现在撕下来还能再坐一回。'],
    ['九号窗','车灯照进我那件白衬衣了。左袖一挥，司机还真给我停了。']
  ];
  function caption(pick,at,route){
    if(at<10)return '七颗星挂好了。桌布下面，有人轻轻拉了一下尺子。';
    if(at<34)return '小车进场，等车门正对脚下的粉笔记号。';
    if(at<44)return pick[0]<0?'先定站位。门背的小三角，和哪块砖碰头？':'折门拉开，对着'+choices[0][pick[0]]+'。';
    if(at<48)return pick[1]<0?'借来的小灯还在报纸里。':'小灯就位　·　'+choices[1][pick[1]]+'。';
    if(at<56)return '第一拍，口琴起。'+(pick[2]===0?'小星星跳出来了。':'');
    if(at<64)return '第二拍，口琴接上。'+(pick[2]===1?'小星星跳出来了。':'');
    if(at<72)return '第三拍，琴收进口袋。'+(pick[2]===2?'从灯里钻出第八颗星。':'');
    if(blank(pick))return '幕布还没落。留白的那一行，等你来排。';
    if(!good(pick))return '小车还停在站台。第八颗星在灯上方打转。';
    if(at<97)return '尺子往前推，星星自己去找'+terminals[route]+'。';
    return ['水塔顶上的风，替第八颗星把线头吹开了。','一张圆车票转呀转，正中间那颗星没有走。','收衣服的人，今天请多收一颗星。'][route];
  }

  const image=(key,text)=>'<canvas width="'+W+'" height="'+H+'" data-rhs="'+key+'" role="img" aria-label="'+esc(text)+'"></canvas>';
  const row=(...parts)=>'<div class="rhsRow">'+parts.join('')+'</div>';
  const button=(key,title,n='',active=null,cls='tool')=>b('rhs'+key,title,n,cls,active===null?'':'aria-pressed="'+active+'"');
  const back=()=>a('rhsStage','回桌前试排');
  const controls=(s,what)=>S.guest?'':row(...what,back());
  function propPhoto(s){
    const opened=s.opened||S.guest;
    return `<div class="rhsPlate"><div class="rhsTop"><b>道具柜　·　03</b><small>${opened?'补照　04.09':'原图　04.08'}</small></div>
      ${image(opened?'open':'closed',opened?'车门打开，踏板上的白三角在三角砖的正上方。':'合着门的小木车，站台上有三块不同的地砖。')}
      <p>${opened?'门背一道白三角。地上方砖在左，三角居中，圆盖在右。':'门下沿有一条白边，折起来只露半截。'}</p>
      ${controls(s,[button('open',opened?'合上门再看':'翻到开门照','',opened)])}</div>`;
  }
  function paperLamp(s){
    const flat=s.folded||S.guest;
    return `<div class="rhsNews"><div class="rhsTop"><b>《核桃街》节目单</b><small>四月三十</small></div>
      <div class="rhsFold${flat?' rhsFlat':''}">
       <div>舞台监督　壹人<br>小提琴　贰人<br><span>灯光助理　壹人</span></div>
       <div>${flat?'蓝铅笔　「车头」<br>旁边压出个圆印，跟小灯的口径差不多。':'折缝夹着一圈蓝漆，两个字的下半截藏在纸里。'}</div>
      </div>${controls(s,[button('fold',flat?'沿折痕叠回去':'摊平看背面','',flat)])}</div>`;
  }
  function trace(s){
    const i=S.guest?3:s.count;
    return `<div class="rhsCue"><b>节目单背面　／　散场口琴 · 文字听写</b><div class="rhsCircles">${['●','●','○'].map((sign,n)=>`<span class="${i>n?'lit':''}">${i>n?sign:'·'}</span>`).join('')}</div>
      <div role="status">${['点「数下一拍」，从左往右看。','第一个黑圈，琴响一声。','第二个黑圈，口琴接着吹。','第三个空圈，琴收住，星星上场。'][i]}</div>
      ${controls(s,[button('count',i===3?'从头数':'数下一拍')])}</div>`;
  }
  function player(s,edit){
    const route=edit?s.route:s.seen[0],pick=edit?s.pick:right;
    const time=head(here().rhsTime??(edit?38:103));
    return `<div class="rhsScreen" data-rhs-screen="${edit?'edit':'show'}">
      <div class="rhsTop"><b>星星靠站　·　${terminals[route]}</b><small>${edit?'社员排演':'社团留片'}　／　12 秒</small></div>
      <div class="rhsFrame">${image('movie','桌上小戏《星星靠站》。'+caption(pick,time,route))}</div>
      <div class="rhsCaption" data-rhs-caption>${caption(pick,time,route)}</div>
      <div class="rhsSlider"><input type="range" min="0" max="120" step="1" value="${time}" aria-label="星星靠站放映进度"><output>${(time/10).toFixed(1)} 秒</output></div>
      ${row(button('play',reduce||S.quiet?'逐幕翻看':'▶ 放映','',null,'primary'),button('prev','前一幕'),button('next','后一幕'),button('reset','从头看'))}
      <small>${reduce||S.quiet?'无声片 · 拖动看逐幕画面和字幕。':'无声片 · 口琴拍子见画下字幕。'}</small>
    </div>`;
  }
  function practice(s){
    const labels=['车门停哪儿','小灯放哪儿','几拍时亮星'],sources=['rhsBoard','rhsPaper','rhsSound'],links=['翻车门照','摊开包灯纸','看三个圈'];
    const rows=labels.map((title,i)=>`<div class="rhsLane"><div><b>${'①②③'[i]} ${title}</b>${a(sources[i],links[i])}</div>
      <div>${choices[i].map((label,n)=>button(['stop','lamp','beat'][i],label,n,s.pick[i]===n,'rhsPick')).join('')}</div></div>`).join('');
    return `<section class="rhsPlan">${player(s,true)}<div class="rhsSettings">
      ${rows}<div class="rhsLane"><div><b>终点你来挑</b><small>三处都能演</small></div>
        <div>${terminals.map((title,n)=>button('route',title,n,s.route===n,'rhsPick')).join('')}</div></div>
      ${row(button('check','试排一遍'),button('keep','留在社里'),s.done?a('rhsMark','看上一场留片'):'')}
      <div class="rhsGrade" role="status">${instruction(s)}</div>
    </div></section>`;
  }
  function instruction(s){
    if(blank(s.pick))return '先排三行走法。点一项，台上就试一次。';
    if(!s.ready)return '试排到最后一幕，看看第八颗星。';
    return '第八颗星到了'+terminals[s.route]+'。这一场可以留给社里了。';
  }
  function show(s){
    if(!s.done)return S.guest?'':row(a('rhsStage','替新生排一场'));
    const n=s.seen[0],guest=finales[n];
    const seen=[...s.seen].sort((a,b)=>a-b).map(i=>button('swap',terminals[i],i,n===i));
    return `<section class="rhsShow">${S.guest?image('poster','星星靠站 · 留片 · '+terminals[n]):player(s,false)}
      <div class="rhsLine"><b>${Q.postDate(s.days[n])}　·　${guest[0]}</b><p>${guest[1]}</p>${a('capDesk-5','看小半卷的回话')}</div>
      ${S.guest?'':row(...seen,a('rhsStage','换景再排'))}</section>`;
  }
  function echo(id,s){
    if(!s.done)return '';
    const sentence={'capDesk-5':'小半卷　「换了！这回新生不笑我了。他们全蹲桌底下学开车。」',
      'capFoley-3':'水塔下　「灯还了。孩子们说，最后那个空拍要留给下一班。」',
      rhsLine:'星号笔　「八个人，八颗星。这回点名点到最后一位了。」',
      'huttower-6':'修琴佬　「这一回，徒弟在第三拍把琴塞回了兜里。」',dv:'新生练习片　·　《星星靠站》'}[id];
    return `<div class="rhsAward">${image('poster','接力放映 · 终点'+terminals[s.seen[0]])}<div><small>逆光社　${Q.postDate(s.days[s.seen[0]])}</small>
      <div>${sentence}</div>${a('rhsMark','看留片 · '+terminals[s.seen[0]])}</div></div>`;
  }

  let booth;
  const paused=()=>S.quiet||reduce;
  const frames=[0,38,46,49,57,66,82,102,LAST];
  function paint(time){
    const j=booth;
    if(!j)return;
    j.at=head(time);j.visit.rhsTime=j.at;
    const voice=caption(j.pick,j.at,j.route);
    j.caption.textContent=voice;
    j.canvas.setAttribute('aria-label','纸板剧场　'+voice);
    j.counter.textContent=(j.at/10).toFixed(1)+' 秒';
    j.scrub.value=String(j.at);
    j.scrub.setAttribute('aria-valuetext',j.counter.textContent+'，'+voice);
    frame(j.canvas,j.at,j.pick,j.route);
  }
  function tell(text,show=false){
    const grade=booth?.grade;
    if(!grade)return;
    if(grade.textContent!==text)grade.textContent=text;
    if(show)grade.scrollIntoView({block:'nearest'})
  }
  // 只有主动试排才跟到幕前。大字下放不进整张排演单时，静态试排留在回执处。
  function watch(j){
    const view=paper.getBoundingClientRect(),frame=j.canvas.parentElement.getBoundingClientRect();
    const end=j.grade.getBoundingClientRect().bottom;
    if(end-frame.top<=paper.clientHeight){
      if(frame.top<view.top||end>view.bottom)paper.scrollTop+=frame.top-view.top-(paper.clientHeight-end+frame.top)/2;
    }else if(paused())j.grade.scrollIntoView({block:'nearest'});
    else{
      j.canvas.scrollIntoView({block:'nearest'});
      j.button.focus({preventScroll:true})
    }
  }
  function stop(){
    const j=booth;
    if(!j)return;
    cancelAnimationFrame(j.id);j.id=0;
    j.button.textContent=paused()?'逐幕翻看':'▶ 放映';
  }
  function leave(){stop();booth=null}
  function stageButtons(s){
    const plan=booth?.grade?.closest('.rhsPlan');
    if(!plan)return;
    // 只看是否填满三行。试排前不靠按钮颜色透露对错。
    const next=blank(s.pick)?'rhsplay':s.ready?'rhskeep':'rhscheck';
    for(const key of plan.querySelectorAll('[data-act=rhsplay],[data-act=rhscheck],[data-act=rhskeep]')){
      const chosen=key.dataset.act===next;
      key.classList.replace(chosen?'tool':'primary',chosen?'primary':'tool')
    }
  }
  function finish(){
    stop();
    if(!booth?.edit||S.guest)return;
    const s=read();
    if(blank(s.pick)){tell('还有空着的排演栏。请给司机、灯光和星星各留一句话。');return}
    if(!good(s.pick)){tell(direction(s.pick));return}
    s.ready=true;S.tasks.rhs=s;stageButtons(s);tell(instruction(s));persist();
  }
  function seek(t,save=true){
    stop();paint(t);booth.visit.rhsSeek=true;
    if(booth.at===LAST)finish();
    if(save)persist();
  }
  function step(back){
    const k=booth.at;
    const value=back?[...frames].reverse().find(n=>n<k)??LAST:frames.find(n=>n>k)??0;
    seek(value);
  }
  function tick(now){
    const j=booth;
    if(!j)return;
    if(!j.canvas.isConnected||S.hidden||document.hidden||dlg.open||paused()){stop();persist();return}
    const at=head(j.begin+(now-j.started)/100);
    if(j.at!==at)paint(at);
    if(at===LAST){finish();persist();return}
    j.id=requestAnimationFrame(tick);
  }
  function run(restart){
    const j=booth;
    if(!j)return;
    if(j.id&&!restart){stop();persist();return}
    if(j.edit&&blank(j.pick)){
      tell('先选车站的地砖、放灯的位置和第八颗星出场的拍子。',true);return;
    }
    stop();
    if(paused()){
      if(restart){seek(LAST);watch(j)}else step(false);
      return;
    }
    if(restart){tell(instruction(read()));watch(j)}
    if(restart||j.at===LAST||!j.visit.rhsSeek)paint(0);
    j.visit.rhsSeek=true;
    j.button.textContent='Ⅱ 暂停';
    j.begin=j.at;j.started=performance.now();
    Q.audio?.tapeSwitch?.();
    j.id=requestAnimationFrame(tick);
  }
  function hydrate(el){
    const s=read();
    for(const c of el.querySelectorAll('canvas[data-rhs]')){
      const kind=c.dataset.rhs;
      if(kind==='poster'){frame(c,95,right,s.seen[0]??0);continue}
      if(kind==='open'||kind==='closed'){frame(c,kind==='open'?43:34,[1,-1,-1],0,true);continue}
      if(kind!=='movie')continue;
      const box=c.closest('[data-rhs-screen]'),edit=box.dataset.rhsScreen==='edit';
      const scrub=box.querySelector('input');
      booth={canvas:c,visit:here(),edit,button:box.querySelector('[data-act=rhsplay]'),
        scrub,grade:box.closest('.rhsPlan')?.querySelector('.rhsGrade'),caption:box.querySelector('.rhsCaption'),
        counter:box.querySelector('output'),id:0,pick:edit?s.pick:right,route:edit?s.route:s.seen[0]};
      scrub.oninput=()=>seek(+scrub.value,false);
      scrub.onchange=()=>persist();
      stageButtons(s);paint(+scrub.value);
    }
  }
  // 选项和试排键始终留在原处。放大字号后字幕偶尔多一行，只抵消这段高度变化。
  function hold(key,top){
    const dy=key.getBoundingClientRect().top-top;
    if(Math.abs(dy)>.5)paper.scrollTop+=dy;
    persist();badge()
  }
  function preview(s,btn,time,top=btn.getBoundingClientRect().top){
    S.tasks.rhs=s;booth.route=booth.edit?s.route:s.seen[0];booth.pick=booth.edit?s.pick:right;
    here().rhsSeek=false;
    booth.canvas.closest('.rhsScreen').querySelector('.rhsTop b').textContent='星星靠站　·　'+terminals[booth.route];
    for(const other of btn.parentElement.querySelectorAll('button[data-act]')){
      if(other.dataset.act===btn.dataset.act)other.setAttribute('aria-pressed',String(other===btn))
    }
    paint(time);
    if(booth.edit){stageButtons(s);tell(instruction(s))}
    hold(btn,top)
  }
  function swap(s,n,btn){
    if(!s.seen.includes(n))return;
    const top=btn.getBoundingClientRect().top;
    stop();
    s.seen=[n,...s.seen.filter(m=>m!==n)];
    const line=btn.closest('.rhsShow').querySelector('.rhsLine');
    line.querySelector('b').textContent=Q.postDate(s.days[n])+'　·　'+finales[n][0];
    line.querySelector('p').textContent=finales[n][1];
    preview(s,btn,95,top)
  }
  function action(key,val,btn){
    if(!key.startsWith('rhs'))return false;
    if(S.guest)return true;
    const n=Number(val),id=here().id,s=read();
    if(key==='rhsopen'&&id==='rhsBoard')s.opened=!s.opened;
    else if(key==='rhsfold'&&id==='rhsPaper')s.folded=!s.folded;
    else if(key==='rhscount'&&id==='rhsSound')s.count=(s.count+1)%4;
    else if(booth&&(id==='rhsMark'||id==='rhsStage')){
      switch(key){
        case 'rhsplay':run(false);return true;
        case 'rhsprev':step(true);return true;
        case 'rhsnext':step(false);return true;
        case 'rhsreset':seek(0);return true;
        case 'rhsswap':if(id==='rhsMark')swap(s,n,btn);return true;
      }
      if(!booth.edit)return true;
      if(key==='rhscheck'){run(true);return true}
      if(key==='rhskeep'){
        if(blank(s.pick)){tell(instruction(s),true);return true}
        if(!good(s.pick)){tell(direction(s.pick),true);return true}
        if(!s.ready){tell('先试排到最后一幕，确认第八颗星能到站。',true);return true}
        stop();s.days[s.route]??=Q.playerDay();
        s.seen=[s.route,...s.seen.filter(m=>m!==s.route)];s.done=true;
        S.tasks.rhs=s;persist();go('rhsMark',{rhsTime:95});
        notify('社里把这一场留在接力簿了。小半卷在老帖上回了话。');return true;
      }
      const lane=['rhsstop','rhslamp','rhsbeat','rhsroute'].indexOf(key);
      if(lane<0||limit(n,2,-1)<0)return true;
      stop();
      if(lane===3){
        if(s.route!==n)s.ready=false;
        s.route=n;
      }else{
        if(s.pick[lane]!==n)s.ready=false;
        s.pick[lane]=n;
      }
      preview(s,btn,[43,46,notes[n]+4,good(s.pick)?95:41][lane]);
      return true;
    }else return true;
    const focused=document.activeElement===btn,top=btn.getBoundingClientRect().top;
    S.tasks.rhs=s;refresh();
    const next=paper.querySelector('[data-act="'+key+'"]');
    if(next){
      if(focused)next.focus({preventScroll:true});
      hold(next,top)
    }
    return true;
  }
  if(Q.covers&&Q.coverCanvas)Q.covers.rhsBoard=()=>Q.coverCanvas('data-rhs="open"',W,H);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&booth?.id){stop();persist()}});
  Q.modules.push({
    block(r){
      if(r.id==='rhsBoard')return propPhoto(read());
      if(r.id==='rhsPaper')return paperLamp(read());
      if(r.id==='rhsSound')return trace(read());
      if(r.id==='rhsStage')return S.guest?show(read()):practice(read());
      if(r.id==='rhsMark')return show(read());
      if(['capDesk-5','capFoley-3','dv','rhsLine','huttower-6'].includes(r.id))return echo(r.id,read());
    },
    action,hydrate,leave
  });


})();
