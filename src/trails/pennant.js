(() => {
  'use strict';
  // 西堤运动会的手帕伞。冰车留在摊位，跑道上方有一根可以牵动的小滑索。
  function sheet(id,site,title,author,date,text,options){
    Q.page(id,site,title,author,date,text,options);
    return (name,at,line,links=[])=>Q.reply(id,name||author,at,line,{links});
  }
  const meet=sheet('penMeet','press','2007年运动会，冰棍车怎么也上场了','晚报体育组','2007-05-20 06:35',
    '昨日下午，西堤街坊运动会收尾。亲子场上，孩子在跑道边牵一根绳，家长挎着筐追手帕伞。独有卖冰棍的三轮车，半寸也没挪。三把小伞先后掉进车头的筐里，车铃响了三次。',
    {board:'小场边',tags:'2007年运动会 2007运动会 07年运动会 运动会 运功会 运动汇 运动惠 运动回 亲子运动会 西堤 冰棍车 冰棒车 手帕伞 手绢伞 纸伞 降落伞 接伞 体育组',
     detail:'小场边　五月二十日　摄影手记\n镜头收得太窄，照片上只有一个竹筐和半个帽檐。售货牌那行「没零钱自己找」倒是拍得清清楚楚。副刊留了地方，等一张母女俩站在一起的照片。',
     links:[['penWind','昨天电台怎样报风'],['penCourt','资料室借来的手帕伞 · 自己放一把']]});
  meet('三块五','2007-05-20 06:43','我在后门卖报。听见第一下有人冲出来问，冰棍开卖了没。');
  meet('车铃姨','2007-05-20 07:06','早卖啦。昨儿个一手剥纸，一手打铃，差点拿根绿豆的给客人找零。');
  meet('铁尺','2007-05-20 07:32','您有没有看见一个挂相机的小伙子？他回来跟我说围着冰车跑了六圈。');
  meet('车铃姨','2007-05-20 07:50','我以为他挑口味呢。指着最底下那根，非叫我拿出来。这手一撒，帽檐就把脸挡了。');
  meet('方角糖','2007-05-20 11:41','第三把我都松手了，下面那面旗突然翻了个身。我们班主任拿半截粉笔追了老远。');
  meet('风向袋','2007-05-20 12:27','棚口那根旗杆是我扶的。过了两点半得看两头，一上一下各跑各的。',[['penWind','两处风向的实况']]);
  meet('','2013-06-02 08:09','昨天母女俩捎来一包旧东西。那三张小纸条，原来每天都跟车出摊。',[['penStub','夹在车铃里的三张票']]);
  meet('','2016-06-05 08:16','副刊等的那张照片到了。我们搬过一次楼，留给它的地方还真没变。',[['penPair','小场边 · 九年以后'],['raceC6','同栏回看 · 南堤的雨靴赛']]);

  const wind=sheet('penWind','radio','天气预报 · 西堤的两面风旗','风向袋','2007-05-19 13:10',
    '午间预报，西堤今天多云，午后见一阵太阳。运动会的听众别急着收音。下面连线棚口，咱们先听高杆，再听矮杆。报西风，就是风从西头来，旗尾飘向东。',
    {board:'天气预报',tags:'天气预报 天气预抱 天汽预报 天气予报 天气预告 天气预播 天气预爆 气象预报 风向 风力 风旗 风向袋 西风 东风 回风 西堤 运动会',
     detail:'下午场补记　面朝江，西在左，东在右。旗尾指伞要走的方向。\n第一阵，两面旗一起往东，高处鼓，棚口软。\n第二阵，两面旗一起往西，高处风更足。\n第三阵，高杆旗朝东，棚下有股回风，把矮杆旗往西吹。'});
  wind('九号窗','2007-05-19 13:19','高杆是检录台那根吧？我把红袖箍系在矮杆上了，借我十分钟。');
  wind('','2007-05-19 13:23','快取下来，你这只袖箍比我的旗还大。前排已经有两个孩子跟着它跑了。');
  wind('车铃姨','2007-05-19 13:46','一阵西风吹过来，冰箱盖上六张包装纸都跑到东边。好了，我会听预报了。');
  wind('','2007-05-19 14:06','报第二阵，刚才还晒得到太阳的棚脚已经全进阴了。南边那扇帘子，留个口透气。');
  wind('方角糖','2007-05-19 14:39','我在棚子底下。你那边旗尖冲我，我这边旗尖冲你，咱俩像在顶牛。');
  wind('','2007-05-19 14:43','看见了。第三阵我把话筒递到了帘子下面，扑啦那声，帘子亲了话筒一下。');
  wind('晚报体育组','2007-05-20 09:43','三阵风都收在操场模型里了，听众按着旗尾再放一次试试看。',[['penCourt','牵绳，放伞']]);
  wind('电波糖','2013-06-01 19:27','替班时翻到一张背面画着风旗的稿纸。今天让大伙儿说说自家的风标。',[['penAir','江面夜话 · 你看什么知道起风了'],['weather','去年西堤那件白衬衣']]);

  const court=sheet('penCourt','room','手帕降落伞 · 把小信送进竹筐','九号窗','2007-05-20 09:38',
    '昨晚收回来二十七条手帕，大的、花的，还有一条绣了小鸭子。照着操场的样子搭了个小摊。把夹子拉到合适的地方，松手放伞。冰棍车刹住了，得咱们给它让路。',
    {board:'街坊游艺',tags:'手帕伞 手绢伞 手帕降落伞 降落伞 降洛伞 手帕散 接伞 放伞 冰棍车 运动会 小游戏 风旗 西堤 竹筐',
     detail:'每把手帕伞底下，拿棉线绑一张折成方块的小票。上半程看高杆旗，下半程看棚口旗。风大的时候折起两个角，伞落得快，吹不了那么远。竹筐口宽，偏一点也接得住。',
     links:[['penWind','江面电台 · 重听这三阵风'],['penMeet','冰车上了今天的报纸']]});
  court('方角糖','2007-05-20 09:52','小鸭子那条留给我，我妈拆了三天的黄线才凑够一只翅膀。');
  court('车铃姨','2007-05-20 10:14','上来就飘过了头。问我家那位小裁判，她拿筷子往左边拨了拨，说再来。');
  court('倒扣秒表','2007-05-20 10:35','有人跑来借我秒表。你们慢慢挑地方，我连上发条的钥匙都没带。');
  court('风向袋','2007-05-20 11:09','折角适合风急的那回。想让它多待会儿，两边都摊平，跟晾块方巾一样。');
  court('方角糖','2007-05-20 11:46','没接住的票捡起来看地上那串点。落在筐右边就把夹子往左拉，反过来也一样。');
  court('','2013-06-02 07:55','票根终于借来了！上头那几道口子居然是用指甲掐的。',[['penStub','把票根从铃盖下取出来']]);

  const stub=sheet('penStub','room','车铃盖底下，三张汽水票','车铃姨','2013-06-01 16:17',
    '今天去给三轮车换根刹车线。师傅拧开车铃，一头汗，说阿姨你往里头塞钱了吧。三张橘子汽水票，泡过一场雨，晒硬了，在里头跟着我响了六年。',
    {board:'街坊捐件',tags:'三轮车 车铃 汽水票 票根 冰车 冰棍 运动会 手帕伞',detail:'捐件记事　车铃归还，票根复印留存。\n纸上没有写名字，只有一、二、三道小缺口。背面的字是孩子放伞前写的，铅笔灰蹭在了铃盖上。',
     links:[['penCourt','把票系回手帕伞上'],['penMeet','当年响了三回的车铃']]});
  stub('方角糖','2013-06-01 16:29','还问我汽水好喝吗！我在旁边装了六年，一有人开瓶我就跟着咂嘴。');
  stub('','2013-06-01 16:47','妈给你留的那瓶就在冰车底下。收摊回家都成温的了，你嫌不够凉。');
  stub('九号窗','2013-06-01 17:16','三张背面的字挤得挺牢。最后那一张，有一笔跑到手帕线底下了。');
  stub('方角糖','2013-06-01 17:31','手帕角朝里一包，信就到不了你手里。我在家拿橘子皮试了好几晚。',[['penSugar','抽屉里还有试折的纸']]);
  stub('晚报体育组','2013-06-01 18:21','刚跟小摄影说了，他又跑去赶你们的摊子。你们到底几点能一起站一会儿？');
  stub('','2013-06-01 19:03','等汽水卖完。他要是肯帮我把空瓶送回去，兴许能早几分钟。');

  const air=sheet('penAir','radio','你们家看什么知道起风了','电波糖','2013-06-01 19:20',
    '重播了六年前运动会那段天气预报。收音机这头，有人说楼顶一件白衬衣也能报风。我这儿只好把半张糖纸留在电扇前。拆开一颗，你们说一句。',
    {board:'江面夜话',tags:'天气预报 白衬衣 衣袖 风向 民间风标 高杆旗 糖纸 风力',links:[['weather','西堤那件白衬衣'],['penWind','棚口扑啦一声的原稿'],['penCourt','试一试两处风的脾气']]});
  air('九号窗','2013-06-01 19:24','白衬衣的主人路过。袖扣找了大半年，昨天换床单在被套里面摸着了。');
  air('修琴佬','2013-06-01 19:40','我家看门帘。三枚铝管撞响就关窗，只响两下八成是隔壁猫把脸探进来。');
  air('车铃姨','2013-06-01 19:46','看车边那条蓝白小围裙。刮东风的时候得挪远点，免得它自己去掀冰箱盖。');
  air('风向袋','2013-06-01 20:11','我拿条旧手帕缝了小旗。对角一剪，能给两户分，问谁家还缺半边？');
  air('方角糖','2013-06-01 20:14','给我半边。车子准备换个新摊位，站在队尾得竖起脚才能看见。');
  air('','2013-06-01 20:18','我也能看天气了。糖纸一动不动，刚一抬头，电扇让师傅推去吹录音机了。');
  air('晚报体育组','2016-06-05 07:41','昨天找到冰车全靠那半条手帕。隔着两排小脑袋，远远就看它在招呼。',[['penPair','招呼的人也入镜了']]);

  const pair=sheet('penPair','press','这回我看摊，换你去放一把','晚报体育组','2016-06-05 07:16',
    '西堤亲子场昨日照例放起手帕伞。三轮车还在树荫底下，车把上还是那只竹筐。姑娘围上蓝白围裙，母亲把手擦了又擦，朝操场那头小跑了过去。',
    {board:'小场边',tags:'西堤运动会 亲子场 冰车合影 手帕伞 车铃 小场边',detail:'照片背题　六月四日，西堤。\n三脚架定在旧报摊，镜头对着一只圆形的车镜。镜里是伸手试风的母亲，镜外是姑娘低头剥冰棍纸。两个人终于在同一张照片上了。',links:[['penMeet','九年前留空的那个位置'],['penStub','车铃中有三张旧票'],['penCourt','放一把给看摊的人']]});
  pair('方角糖','2016-06-05 07:40','她盯着最上面那面旗站了半天，跑回来问我，手要不要再擦一遍。');
  pair('车铃姨','2016-06-05 08:05','棉线一碰糖水就黏。我试了两把，一把搁在裁判脚背，一把落在我自己帽子里。');
  pair('铁尺','2016-06-05 08:23','早知道一块小圆镜能装下两个人，当年就省得我满城给摄影找长镜头。');
  pair('','2016-06-05 09:16','他坚持两次拍照都要买绿豆的。这次算了算，买冰棍的钱已经够买一面车镜。');
  pair('小满格','2016-07-22 07:05','下个月我也去摆摊，卖单只鞋。借你家小旗挑一挑，看看是左脚的人多还是右脚。',[['reufull-3','体育站的旧鞋配对']]);

  Q.people['晚报体育组']={id:'penDesk',ico:'mail',sig:'还差一张能把人装全的照片。',online:'等球场关灯再回办公室',
    hobby:'跑场边，把没进报纸的小事钉在墙上',friends:['车铃姨','方角糖','三块五'],avatars:['2007 缺个角的底片袋','2011 看台上一把大伞','2016 车把上的后视镜']};
  const desk=sheet('penDesk','home','小场边 · 夹在照片背后的事','晚报体育组','2007-05-20 06:38',
    '回报社才发现这卷里拍得最好的是一根绿豆冰棍。想请卖冰棍的母女俩拍个合影，喊一声，一个回过头，另一个去找钱。留个相框在这里。',
    {skin:'pixel',tags:'小场边 晚报体育组 摄影 冰棍车 相框',links:[['penMeet','冰车为什么进了操场']]});
  desk('三块五','2007-05-20 07:10','相框里先垫张晚报，第三版有你们昨天没赶上的夕阳。');
  desk('','2011-08-15 07:01','这回看台上拍到一把伞，家长三个都坐得笔直。我也想挤下去躲一躲。',[['raceC6','南堤那一场']]);
  desk('铁尺','2011-08-15 12:33','把电话旁边那条纸递来，今天得留一块地方登家长的来信。');
  desk('','2013-06-02 09:08','洗照片的水槽改成搁热水瓶了。架子上长条相框还在，里面那页晚报已经晒黄。');
  desk('','2016-06-05 07:54','填上了！才发现当初把钩子钉歪了，母女俩看着像要骑上坡。',[['penPair','歪着脑袋看刚刚好']]);

  Q.people['方角糖']={id:'penSugar',ico:'star',sig:'冰棍要留最后一小口。',online:'收完玻璃瓶再来',hobby:'给一张小票想八种折法',
    friends:['车铃姨','晚报体育组','纸飞机'],avatars:['2007 黄线绣的小鸭子','2013 拧开的铃盖','2016 蓝白围裙']};
  const sugar=sheet('penSugar','home','抽屉里都是折过的橘子皮','方角糖','2007-05-17 18:41',
    '老师说亲子场来一个家长就行。我说我妈来，她还得卖东西，不能离摊。老师搁了半天粉笔，说要不让她站住，你来想个办法让伞去找她。',
    {skin:'lemon',tags:'方角糖 手帕伞 亲子运动会 橘子皮 冰棍车',links:[['penBike','听说有人已经拴好了车篮子']]});
  sugar('车铃姨','2007-05-17 19:29','把第一抽屉让给我，收款的硬币和你的橘子皮快分不清了。');
  sugar('','2007-05-19 19:08','收摊时妈夸我写的字好看。我最怕第二张字太小，看她读的时候，鼻尖都快戳到纸上了。');
  sugar('','2009-09-01 20:52','换了张高桌子写作业，腾出半个抽屉装妈妈的零钱。另半个是橘子糖的家。');
  sugar('','2013-06-01 19:40','换下来的旧铃盖底下有几个反字，我举到镜子前一看，全是我放走的那些笔画。',[['penStub','送到资料室的小纸票']]);
  sugar('','2016-06-04 22:11','今天找错两次钱，幸好都找给了同一个人。回家路上妈妈说，明年给我租个摊。',[['penBike','摊主的意见']]);

  Q.people['车铃姨']={id:'penBike',ico:'ship',sig:'车不走，听见铃就回头。',online:'下午三点换一桶冰',hobby:'拣好看的瓶盖，给冰箱贴花',
    friends:['方角糖','晚报体育组','九号窗'],avatars:['2007 绿色冰棍','2010 三只小瓶盖','2013 有道划痕的铃铛']};
  const bike=sheet('penBike','home','谁愿意借我个开口大点的筐','车铃姨','2007-05-17 19:37',
    '平常车头那只挂锁，筐口只有巴掌大。闺女说要往里头寄封信。她每天早上出门都跟我坐一辆车，何苦这么麻烦？',
    {skin:'lotus',tags:'车铃姨 车筐 车篮 竹筐 卖冰棍 亲子场',links:[['penSugar','家里管寄信的那位']]});
  bike('九号窗','2007-05-17 19:50','我这里有个旧竹筐，原先盛球的，底下漏一条缝。给你垫张晚报吧？');
  bike('','2007-05-19 18:32','还没来得及谢。今天一个拎空瓶子的都没走，跟我坐在树荫底下等着收信。');
  bike('','2010-09-13 17:26','今天把铃从左边换到右边。手刚伸过去还没习惯，捏了一下刹车，停在自己门口。');
  bike('','2013-06-01 18:44','铃修好回来，第一声好清亮。少点什么似的，回家给它又衬了一张纸。',[['penStub','旧衬纸存在哪儿了']]);
  bike('','2016-06-04 22:31','摊子不给租。小丫头找两回钱全给了她爸爸，我回家还得管他要回来。',[['penPair','明早上报的那张']]);

  (Q.more.raceC6??=[]).push(['penMeet','同栏旧报 · 冰棍车也参加过运动会']);
  (Q.more.weather??=[]).push(['penWind','西堤天气预报 · 一高一矮两面风旗']);


  const weather=[
    {name:'第一阵',time:'13:40',high:4,low:1,cloth:'红格布',colors:['#cb3950','#fc7053','#ffefbd'],note:'棚边还能晒到一点太阳。两面旗尾一起朝东。'},
    {name:'第二阵',time:'14:05',high:-5,low:-1,cloth:'蓝条纹',colors:['#145e97','#4fbbd5','#fffad7'],note:'棚脚都进了阴凉。两面旗尾一起朝西。'},
    {name:'第三阵',time:'14:40',high:6,low:-3,cloth:'小黄鸭',colors:['#d26824','#f6b43a','#fff8a3'],note:'高处往东吹，棚底往西吹。听见那一下帘子响了吗？'}
  ];
  const slips=[
    '妈，搭档那一格我填好了，写的就是你。',
    '你别松刹车。我让老师把白线画到车轮子底下了。',
    '下回换我守冰车，轮到你放。'
  ];
  const ink='#302f4c',cream='#ffefc4',paperWhite='#fff9e0',red='#ca3647',green='#14625d';
  const limit=(n,max,defaultValue=0)=>Number.isInteger(n)&&n>=0&&n<=max?n:defaultValue;
  const toX=n=>32+16*n,center=10;
  const count=s=>weather.filter((_,k)=>s.caught&(1<<k)).length;
  function read(){
    const s=S.guest?null:S.tasks.pen;
    return {round:limit(s?.round,2),x:limit(s?.x,20,center),fold:s?.fold===true,caught:limit(s?.caught,7),
      flag:limit(s?.flag,2),last:s?.last?{x:limit(s.last.x,20,center),fold:s.last.fold===true}:null};
  }
  function result(round,x,fold){
    const w=weather[round];
    return x+(w.high+w.low)*(fold?.5:1);
  }
  const inside=n=>Math.abs(n-center)<=1;
  function place(round,x,fold,t){
    const {high,low}=weather[round];
    // 小票前半程在高杆风里，穿过棚沿后逐渐换到低处的风，位置和斜率连续。
    const swap=Math.max(0,Math.min(1,(t-.42)/.16));
    const drift=t<.42?0:t>.58?t-.5:.08*swap*swap;
    const dx=(high*t+(low-high)*drift)*(fold?1:2);
    const side=Math.round(toX(x+dx)+Math.sin(t*Math.PI*4)*Math.sin(t*Math.PI)*3);
    return {x:side,y:Math.round(43+111*t),lean:Math.sin(t*Math.PI*4)*4};
  }
  function flag(g,x,y,d,style,s=1){
    const {box,line,poly,dot}=g;
    const [dark,lit,bright]=weather[style].colors;
    const dir=Math.sign(d),span=(12+Math.abs(d)*3)*s*dir;
    const sag=Math.max(0,5-Math.abs(d))*s;
    const X=x+span,Y=y+sag;
    poly(ink,[x,y,x+span*.62,y+sag-s,X,Y+s,X-dir*5*s,Y+5*s,X,Y+9*s,x+span*.53,y+10*s+sag,x,y+12*s]);
    poly(lit,[x+dir*s,y+s,x+span*.62,y+sag,X-dir*2*s,Y+2*s,X-dir*7*s,Y+5*s,X-dir*2*s,Y+8*s,x+span*.53,y+9*s+sag,x+dir*s,y+11*s]);
    line(x+dir*s,y+9*s,x+span*.6,y+sag+8*s,dark,s);
    if(style===0){
      line(x+dir*2*s,y+5*s,x+span*.69,y+sag+5*s,bright,s);
      for(let i=4;i<Math.abs(span)/s-6;i+=5)line(x+dir*i*s,y+s+sag*.55,x+dir*i*s,y+sag*.55+9*s,bright,s);
    }else if(style===1){
      for(let j of [2,5,8])line(x+dir*2*s,y+j*s,x+span*.59,y+sag+(j-1)*s,bright,s);
    }else{
      const m=Math.round(x+span*.38),v=Math.round(y+6*s+sag*.55);
      dot(m,v,3*s,2*s,bright);dot(m+dir*2*s,v-2*s,2*s,2*s,bright);box(m+dir*3*s,v-3*s,s,s,ink);box(m+dir*4*s,v-2*s,2*s,s,dark);
    }
  }
  function cart(g){
    const {line,dot,box,poly,pt}=g;
    dot(222,178,52,4,'#984c41');
    for(const x of [184,222,252]){
      dot(x,168,10,10,ink);dot(x,168,8,8,'#f2bb80');
      for(const a of [0,.78,1.57,2.36]){
        const w=7*Math.cos(a),h=7*Math.sin(a);
        line(x-w,168-h,x+w,168+h,'#945348');
      }
      dot(x,168,2,2,ink);line(x,168,x+4,148,ink,2);
    }
    line(186,161,240,165,ink,2);
    // 卖冰棍的人，草帽、蓝白围裙和伸向车把的手。
    box(211,136,12,25,ink);box(212,140,10,17,'#226f9f');
    for(const x of [213,217,221])box(x,143,1,13,paperWhite);
    dot(216,131,7,8,ink);dot(214,133,5,5,'#ffc088');
    box(208,129,8,2,ink);box(211,132,1,2,ink);box(212,136,2,1,red);
    line(212,140,203,145,ink,4);line(212,141,204,145,'#f3ac75',2);
    box(205,126,23,3,ink);box(206,126,21,2,'#ffdb69');box(210,122,13,4,'#cd7c37');box(211,120,11,4,'#ffcf68');box(209,124,15,1,red);
    box(222,140,37,24,ink);box(224,142,33,18,'#398a8d');box(225,144,30,15,'#8bd8bd');
    box(221,139,40,5,ink);box(222,140,38,2,cream);
    for(let i=0;i<4;i++){
      const x=228+i*7;box(x,146,4,8,[red,'#f39d39',green,'#ac5e93'][i]);
      box(x,146,1,5,paperWhite);box(x+1,154,2,3,'#925738');
    }
    line(186,148,207,143,ink,2);dot(205,143,3,3,ink);dot(205,142,2,1,'#ffe34a');
    pt(205,141,paperWhite);
    const cx=toX(center);
    poly(ink,[cx-20,150,cx+20,150,cx+15,165,cx-15,165]);
    poly('#e99937',[cx-18,152,cx+18,152,cx+14,163,cx-14,163]);
    for(let x=-12;x<=12;x+=5)line(cx+x,153,cx+x,162,'#95492a');
    for(let y=155;y<=161;y+=3)box(cx-14,y,29,1,'#ffe28e');
    box(cx-20,150,41,4,ink);box(cx-19,151,39,2,'#ffe756');
  }
  function backdrop(round){
    const g=art(null,384,196);
    const {c,box,line,dot,poly,grad,wire,pt}=g;
    const {high,low}=weather[round];
    const skies=[['#568fd6','#aee3f6','#fff0a7'],['#5d71ad','#9fc4e7','#f3e3d4'],['#4a629e','#d3c0d6','#ffbe82']];
    grad(0,112,...skies[round]);
    dot(283,45+round*6,18,18,'#fff5bd');
    for(const [x,y,r]of [[21,39,10],[102,63,12],[131,66,6],[295,55+round*4,12],[345,72,7]]){
      dot(x,y,r*2,r,'#f6f4df');dot(x+13,y-r+2,r,r,'#fffbe5');dot(x+24,y,10,5,'#f6f4df');
      box(x-2*r,y,2*r+35,4,'#d7e3eb');
    }
    poly('#8fa6bc',[0,96,22,86,49,91,67,84,94,89,124,80,173,95,229,81,289,90,338,83,384,92,384,105,0,105]);
    for(let i=0;i<43;i++){
      const x=i*9-2,h=6+i*17%13;
      box(x,106-h,8,h,i%3?'#6f8da1':'#7b99b1');
      for(let j=0;j<3;j++)box(x+1+j*2,108-h,1,2,i%5?cream:'#58758f');
    }
    grad(105,23,'#419bba','#8adccf');
    for(let i=0;i<75;i++)box((i*139)%384,105+(i*7)%22,2+i%11,1,i%4?'#a0e3dc':cream);
    line(68,100,68,67,ink,2);line(62,75,74,75,ink);
    wire(0,97,68,72,-7,'#526078');wire(68,72,146,98,-8,'#526078');box(0,97,154,2,'#545476');
    poly(ink,[259,113,291,113,286,118,264,118]);box(266,108,17,5,cream);box(268,109,12,2,'#327890');box(271,105,4,3,red);
    box(0,124,384,27,'#518060');box(0,126,384,3,'#8ebf67');
    // 棚下观众和低处的横幅，位置固定，重播不改变落点。
    for(let i=0;i<23;i++){
      const x=i*18+5;
      if(x>142&&x<285)continue;
      const y=134-i%4;
      box(x-3,y,7,9,[red,cream,'#5089be','#f8b83f'][i%4]);
      dot(x,y-4,4,4,ink);dot(x,y-3,3,3,'#ffc08c');box(x-4,y-6,8,2,ink);
      pt(x+1,y-3,ink);
    }
    for(const x of [8,78,304,374]){
      box(x,103,3,42,ink);box(x,103,1,40,cream);
    }
    for(const x of [0,294]){
      for(let i=0;i<10;i++){
        const xx=x+i*9;
        box(xx,102,9,9,i%2?red:cream);dot(xx+4,110,4,3,i%2?'#b82f50':'#ffdb9b');
        poly(i%2?'#ee5354':'#fff7cd',[xx,102,xx+10,102,xx+12,96,xx+3,96]);
      }
      box(x,96,90,1,ink);
    }
    for(let y of [142,148])box(0,y,384,2,cream);
    box(0,150,384,46,'#d97850');box(0,163,384,3,'#ffdf9d');box(0,185,384,3,cream);box(0,189,384,7,'#a54c46');
    for(let j=0;j<21;j++)box(toX(j),186,1,j%5?4:8,cream);
    line(194,152,188,194,paperWhite,3);
    for(const x of [16,366]){
      box(x-1,10,4,151,ink);box(x,11,2,150,cream);dot(x,10,3,3,ink);dot(x,10,2,2,'#efb04d');
    }
    box(16,12,351,2,ink);box(16,12,351,1,cream);
    for(let i=0;i<=20;i++)box(toX(i),14,1,i%5?3:5,ink);
    for(const [x,y,v,cloth]of [[56,31,high,0],[330,75,low,1]]){
      box(x-1,y,3,149-y,ink);box(x,y,1,148-y,cream);dot(x,y-1,2,2,'#744042');flag(g,x,y,v,cloth);
    }
    cart(g);return c;
  }
  function chute(g,x,y,fold,k,tilt=0){
    const {line,box,dot,poly,pt}=g;
    const w=fold?11:19,top=y-27,bottom=y-15,m=x+Math.round(tilt);
    const [dark,lit,bright]=weather[k].colors;
    for(const side of [-1,1]){
      line(m+side*w,bottom,x,y-1,ink);line(m+side*6,bottom,x,y,ink);
    }
    g.ctx.save();g.ctx.beginPath();g.ctx.rect(m-w-2,top,2*w+4,15);g.ctx.clip();
    dot(m,bottom,w+1,11,ink);dot(m,bottom,w,10,lit);
    poly(bright,[m-3,top+2,m+3,top+2,m+w-4,bottom+5,m-w+4,bottom+5]);
    poly(dark,[m-2,top+2,m+2,top+2,m+5,bottom+5,m-5,bottom+5]);
    box(m-w-1,bottom+3,2*w+3,1,ink);
    line(m-w+3,bottom-4,m-4,top+3,bright);
    g.ctx.restore();
    // 伞裙的下沿压成三瓣。整面伞在风中微倾，小票仍悬在伞绳下。
    for(let i=-1;i<=1;i++){
      const mid=m+i*Math.floor(2*w/3);
      dot(mid,bottom+1,Math.floor(w/3),3,ink);
      dot(mid,bottom,Math.floor(w/3),3,i?lit:bright);
    }
    box(x-5,y-4,11,8,ink);box(x-4,y-3,9,6,cream);line(x-4,y-3,x,y,red);line(x+4,y-3,x,y,red);pt(x,y+1,red);
  }


  // 九年前的手艺，缝成玩家挑的半条旗。相框里的两个人隔着后视镜同框。
  function print(c,k){
    const g=art(c,216,80);
    const {ctx,grad,box,line,poly,dot,pt,star,wire}=g;
    grad(0,80,'#5e99cf','#b8e7e8','#ffd891');
    dot(181,12,9,9,'#fff4b1');
    for(let x=0;x<=215;x+=9){
      box(x,45-x%13,8,20,'#779cbd');box(x+2,47-x%13,3,4,cream);
    }
    box(0,53,216,27,'#388d87');
    wire(0,3,150,8,12,ink);
    for(let x=2;x<150;x+=11){
      const y=4+Math.round(5*x/150+48*(1-x/150)*x/150);
      poly([cream,red,green][x%3],[x,y,x+8,y,x+4,y+8]);
    }
    box(147,6,4,71,ink);box(148,7,2,71,cream);flag(g,148,8,5,k,2);
    box(0,66,216,14,'#684e50');box(0,66,216,4,'#ffcb7f');
    for(let x=135;x<216;x+=14){
      dot(x,66,6,6,ink);dot(x,66,4,4,'#bde3c0');box(x-3,64,7,1,paperWhite);
    }
    line(62,45,83,79,ink,5);line(63,46,84,79,'#b7c3c9',2);
    dot(44,37,34,34,ink);dot(44,37,32,32,'#c7d2cb');dot(44,37,30,30,'#3b8fc3');dot(44,37,29,29,'#ffdd95');
    for(let i=0;i<2;i++){
      const x=i?109:44,y=i?43:39,skin='#f2aa76';
      dot(x,y-5,13,14,ink);dot(x+9,y-14,6,6,ink);
      dot(x-1,y,10,10,skin);
      for(let j=-7;j<10;j+=4)box(x-3+j,y-10,4,4+(j+9)%3,ink);
      for(const dx of [-6,2]){box(x+dx,y-2,2,3,ink);pt(x+dx,y-2,paperWhite);}
      line(x-3,y+4,x,y+5,red);box(x-10,y+1,3,2,'#dc7061');box(x+4,y+2,3,2,'#dc7061');
      box(x-4,y+9,8,5,skin);
      if(!i){
        box(x-17,y-12,35,4,ink);box(x-16,y-12,33,2,'#ffcd59');box(x-11,y-19,23,7,'#d97638');box(x-10,y-21,21,7,'#ffcd59');
        poly(green,[x-14,y+20,x-10,y+13,x+10,y+13,x+14,y+20,x+6,y+25,x-6,y+25]);
        line(34,55,25,48,ink,5);line(34,55,26,47,skin,3);dot(25,46,3,3,skin);
        for(let j=22;j<=26;j+=2)line(j,46,j-1,40+j%3,skin);
      }else{
        box(x-14,56,28,16,ink);box(x-13,57,26,14,'#387598');
        for(let j=x-11;j<x+12;j+=5)box(j,57,2,14,cream);
        box(125,48,10,15,green);box(126,46,8,16,'#add958');box(128,48,2,10,paperWhite);box(128,62,3,6,'#fca762');dot(130,68,5,3,skin);
      }
    }
    star(21,17,paperWhite,3);star(67,49,paperWhite,2);
    ctx.fillStyle=paperWhite;ctx.font='bold 8px monospace';ctx.fillText('16 / 06 / 04',152,78);
  }
  function display(c,s){
    const g=art(c,228,68);
    const {box,line,dot,grad,wire,ctx}=g;
    const r=weather[s.round];
    grad(0,68,'#152848','#284d6b');
    for(let x=0;x<228;x+=4)box(x,4,1,x%20?2:4,'#678399');
    for(let y=15;y<=55;y+=10)box(4,y,220,1,'#365a70');
    for(const [x,y,d,cloth]of [[57,15,r.high,0],[172,29,r.low,1]]){
      box(x-1,y,3,60-y,cream);dot(x,y,2,2,cream);flag(g,x,y,d,cloth,2);
    }
    wire(0,44,57,20,-4,'#627d8f');line(9,60,219,60,'#6cd5bd');
    for(let x=9;x<=219;x+=7)box(x,59,2,3,'#6cd5bd');
    ctx.fillStyle=cream;ctx.font='bold 10px monospace';ctx.fillText(r.time,97,52);
  }
  function scene(c,s,t,base){
    const g=art(c,384,196);
    const {ctx,box,dot,poly,line,star}=g;
    ctx.drawImage(base,0,0);
    const fresh=s.last&&s.x===s.last.x&&s.fold===s.last.fold;
    const last=s.last;
    if(last){
      const end=t==null?1:t;
      for(let j=0;j<=20*end;j++){
        const p=place(s.round,last.x,last.fold,j/20);
        dot(p.x,p.y,2,2,'#5c4864');dot(p.x,p.y,1,1,'#ffed90');
      }
      const at=Math.round(toX(result(s.round,last.x,last.fold)));
      if(end===1&&at>=0&&at<384){
        line(at,163,at,179,cream);poly(ink,[at-5,175,at+5,175,at,181]);box(at-3,174,7,3,cream);
      }
    }
    const x=toX(s.x);
    box(x-6,7,13,9,ink);box(x-5,8,11,7,'#f2b84b');dot(x,11,2,2,ink);box(x-1,15,3,5,ink);
    const pose=place(s.round,s.x,s.fold,t??(fresh?1:0));
    const inFrame=pose.x>=4&&pose.x<=380;
    if(inFrame){
      chute(g,pose.x,pose.y,s.fold,s.round,pose.lean);
      if((t===1||t==null&&fresh)&&inside(result(s.round,s.x,s.fold))){
        for(const [dx,dy]of [[-28,-22],[28,-29],[-20,-37],[16,-36]])star(192+dx,155+dy,paperWhite,3);
        box(173,151,39,2,'#ffdc4d');
      }
    }else{
      const dir=pose.x>380?1:-1,X=dir>0?382:2;
      poly(red,[X,pose.y,X-dir*13,pose.y-7,X-dir*13,pose.y+7]);
    }
  }


  function breeze(n){
    return `${n>0?'向右':'向左'}${Math.abs(n)>4?'，风急':Math.abs(n)>=3?'，风稳':'，风轻'}`;
  }
  function meter(s){
    const w=weather[s.round];
    return `<div class="pen-wind"><b>高杆旗 ${w.high>0?'→':'←'}</b> ${breeze(w.high)}　<b>棚口旗 ${w.low>0?'→':'←'}</b> ${breeze(w.low)}</div>`;
  }
  function rounds(s){
    return `<div class="pen-row" role="group" aria-label="切换风向">${weather.map((w,i)=>
      b('penRound',w.name+(s.caught&1<<i?' ✓':''),i,'pen-button','aria-pressed="'+(s.round===i)+'"')).join('')}</div>`;
  }
  function flags(s){
    return `<div class="pen-row" role="group" aria-label="挂在旧网页上的风旗">${weather.map((w,i)=>b('penFlag',w.cloth,i,'pen-button','aria-pressed="'+(s.flag===i)+'"')).join('')}</div>`;
  }
  function reward(s,id){
    const old=id==='weather'||id==='raceC6';
    return `<section class="pen-photo"><canvas data-pen="photo" width="216" height="80" role="img" aria-label="车镜里挥手的母亲，车镜外举着冰棍的女儿。棚顶是${weather[s.flag].cloth}风旗。"></canvas>
    <div><b>${old?'本机夹页 · 西堤小风旗':'小场边 · 2016 年的合影'}</b>
    <div>${old?'旧报与天气短讯各夹了一张。选的这块布叫「'+weather[s.flag].cloth+'」。':'车铃姨　「瞧见了？亲子场，两个人都得在。」'} </div>
    <div class="pen-links">${id!=='penPair'?a('penPair','读九年后的回访'):a('penMeet','回看那辆冰车')}${a('penCourt','换块布做风旗')}</div></div></section>`;
  }
  function tickets(s){
    const n=count(s);
    return `<section class="pen-tickets"><b>车铃里的小信　${n} / 3</b><div class="pen-order">${slips.map((v,i)=>
      `<div class="pen-slip ${s.caught&1<<i?'':'pen-locked'}"><small>${'ⅠⅡⅢ'[i]}　${weather[i].cloth}</small>${s.caught&1<<i?v:'还在伞底下'}</div>`).join('')}</div>
      ${n===3?`<div>选块手帕缝成小旗。回电台和旧报翻翻，本机的合影上会挂着它。</div>${flags(s)}
      <div class="pen-links">${a('weather','回电台看白衬衣')}${a('raceC6','翻南堤那页旧报')}${a('penPair','看母女合影')}</div>`:''}</section>`;
  }
  function report(s){
    if(!s.last)return '竹筐在正中。拖动上面的夹子，往旗尾相反的方向预留一点距离。';
    const n=result(s.round,s.last.x,s.last.fold),offset=Math.abs(n-center);
    if(inside(n)){
      if(s.x!==s.last.x||s.fold!==s.last.fold)return '上回接住了，信已经收好。这次再试试新落点。';
      return count(s)===3?'叮！三封信都到了。下面能看信、挑风旗。':'叮！接住了，信在竹筐里。可以换一阵风了。';
    }
    const side=n>center?'右':'左';
    const again=s.last.fold!==s.fold?'换了伞形，落点也会变。':s.x!==s.last.x?'沿着地上的点再看一眼。':`夹子试着往${n>center?'左':'右'}移。`;
    return `上回偏${side} ${offset} 格。${again}`;
  }
  function game(s){
    const artboard='<canvas data-pen="game" width="384" height="196" role="img" aria-label="西堤操场。上方是能左右拉的伞夹，高杆在左，棚口在右，竹筐在正中间的冰棍车上。"></canvas>';
    if(S.guest)return `<div class="pen-field">${artboard}<div class="pen-pad">${meter(s)}手帕伞的旧场景。回校对席可以放伞。</div></div>`;
    return `<section class="pen-field" aria-label="西堤运动会手帕伞游艺"><div class="pen-top">${rounds(s)}<strong>${weather[s.round].time}　${count(s)} / 3</strong></div>
      ${artboard}
      <div class="pen-pad">
      <div class="pen-slide">${b('penMove','左移',-1,'pen-button')}<label><input id="penSlider" type="range" min="0" max="20" step="1" value="${s.x}" aria-label="伞夹位置，10 为正中"><output for="penSlider" id="penPos"></output></label>${b('penMove','右移',1,'pen-button')}</div>
      <div class="pen-controls">
        <div class="pen-row" role="group" aria-label="伞形">${b('penFold','摊平 · 慢',0,'pen-button','aria-pressed="'+!s.fold+'"')}${b('penFold','折角 · 快',1,'pen-button','aria-pressed="'+s.fold+'"')}</div>
        ${b('penDrop','松夹放伞','','pen-button pen-drop')}
      </div>
      ${meter(s)}<div role="status" id="penResult">${report(s)}</div>
      <small>上半程看高杆，下半程看棚口。折角会少飘一半。用滑条或左右键移夹，空格放伞，Esc 看落点。</small>
      <div class="pen-links">${a('penWind','听电台报风向')}${a('penStub','看车铃里的票根')}</div>
      </div></section>${tickets(s)}`;
  }
  function block(r){
    const s=read();
    if(r.id==='penCourt')return game(s);
    if(r.id==='penWind')return `<section class="pen-broadcast"><canvas width="228" height="68" data-pen="wind" role="img" aria-label="左边高杆旗，右边棚口旗"></canvas>
      <div>${S.guest?'':rounds(s)}${meter(s)}<div>${weather[s.round].note}</div>${a('penCourt','回操场看风放伞')}</div></section>`;
    if(S.guest)return '';
    if(r.id==='penStub'&&s.caught)return tickets(s);
    if(s.caught===7&&['weather','raceC6','penPair','penDesk'].includes(r.id))return reward(s,r.id);
    return '';
  }


  let stage=null,base=null,frameId=0;
  function stop(){
    if(frameId)cancelAnimationFrame(frameId);
    frameId=0;
  }
  function leave(){
    stop();stage=null;base=null;
  }
  function position(s){
    const slider=$('penSlider');
    if(!slider)return;
    const delta=s.x-center;
    const text=delta===0?'正中':(delta<0?'偏左 ':'偏右 ')+Math.abs(delta)+' 格';
    slider.value=String(s.x);slider.setAttribute('aria-valuetext',text);$('penPos').textContent=text;
    $('penResult').textContent=report(s);
  }
  function record(s){
    S.tasks.pen=s;persist();
  }
  function restart(selector){
    refresh();
    const button=paper.querySelector(selector);
    button?.focus({preventScroll:true});
    button?.scrollIntoView({block:'nearest'});
  }
  function finish(){
    stop();
    if(!stage?.isConnected||S.hidden)return;
    const s=read();
    if(s.last&&inside(result(s.round,s.last.x,s.last.fold)))notify(count(s)===3?'三张票都拿到了。挑一面风旗吧。':'车铃响了！小信留在操场下面。');
    restart('[data-act="penDrop"]');
  }
  function drop(s){
    if(frameId){finish();return;}
    s.last={x:s.x,fold:s.fold};
    if(inside(result(s.round,s.x,s.fold)))s.caught|=1<<s.round;
    // 按下放伞就记入本机。退出、切页或减少动画，按同一条轨迹结算。
    record(s);
    if(reduce||S.quiet){finish();return;}
    const begin=performance.now(),duration=s.fold?820:1460;
    $('penResult').textContent='手帕伞离开夹子了……';
    paper.querySelector('[data-act="penDrop"]').textContent='看落点';
    function tick(now){
      if(!stage?.isConnected||S.hidden){stop();return;}
      const t=Math.max(0,Math.min(1,(now-begin)/duration));
      if(t>=1||document.hidden||dlg.open||S.quiet){finish();return;}
      scene(stage,s,t,base);frameId=requestAnimationFrame(tick);
    }
    frameId=requestAnimationFrame(tick);
  }
  function move(x){
    if(!stage||frameId||S.guest)return;
    const s=read(),v=Math.max(0,Math.min(20,Math.round(x)));
    if(v!==s.x){s.x=v;record(s);}
    position(s);scene(stage,s,null,base);
  }
  function hydrate(el){
    const s=read();
    for(const c of el.querySelectorAll('canvas[data-pen]')){
      if(c.dataset.pen==='photo'){print(c,s.flag);continue;}
      if(c.dataset.pen==='wind'){display(c,s);continue;}
      base=backdrop(s.round);stage=c;scene(c,s,null,base);
      if(S.guest)continue;
      position(s);
      const slider=$('penSlider');
      slider.oninput=()=>{if(!frameId)move(+slider.value);else slider.value=String(read().x);};
      function onLine(e){
        const rect=c.getBoundingClientRect();
        move(((e.clientX-rect.left)*384/rect.width-32)/16);
      }
      Q.dragSurface(c);
      c.onpointerdown=e=>{
        if(frameId||e.button!==0)return;
        e.preventDefault();
        c.setPointerCapture(e.pointerId);onLine(e);
        slider.focus({preventScroll:true});
      };
      c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId))onLine(e);};
      c.closest('.pen-field').onkeydown=e=>{
        if(e.key==='Escape'||e.key==='Pause'){
          if(frameId){e.preventDefault();finish();}
        }else if(e.target===slider&&e.key===' '){
          e.preventDefault();if(!e.repeat)drop(read());
        }
      };
    }
  }
  function action(key,val){
    if(!['penRound','penMove','penFold','penDrop','penFlag'].includes(key))return false;
    if(S.guest)return true;
    const s=read();
    if(frameId){finish();return true;}
    if(key==='penMove'){move(s.x+Number(val));return true;}
    if(key==='penDrop'){if(stage)drop(s);return true;}
    if(key==='penRound'){
      if(s.round!==+val){s.round=limit(+val,2);s.last=null;s.x=center;}
    }else if(key==='penFold'){
      s.fold=val==='1';
    }else if(key==='penFlag'&&s.caught===7){
      s.flag=limit(+val,2);notify('「'+weather[s.flag].cloth+'」小旗挂在合影上了。');
    }
    record(s);
    restart(`[data-act="${key}"][data-val="${val}"]`);
    return true;
  }
  Q.modules.push({block,hydrate,action,leave});
})();

