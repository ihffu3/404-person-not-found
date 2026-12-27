// 2011 年南堤纳凉赛。原刊与转载保留旧字，勘误只附在 2023 年的电子索引上。
(() => {
  'use strict';
  const page=(...v)=>Q.page(...v),say=(...v)=>Q.reply(...v);
  const connect=(from,to,label)=>(Q.more[from]??=[]).push([to,label]);
  const citation='C6-0815-03',issue='raceC6';
  connect('press','raceMeet','2011 · 我们队拿的是第三，怎么印成了第一');
  connect('room','raceClock','南堤纳凉赛 · 终点计时单');
  connect('forum','raceMeet','读者来信 · 雨靴接力的错名次');
  connect('hutcoin-2','raceC6','那份没剪过的比赛专版');
  connect('reprint','raceWire','本栏前一日 · 南堤比赛摘报');

  page('raceClock','room','南堤纳凉赛 · 终点计时单','倒扣秒表','2011-08-14 16:58',
    '三人接力，跑的是人，交的是靴子。号码布别在背上，冲线时按胸口记秒。上午分组，下午四队重跑，仔细看表头。',{
      tags:'成绩表 比赛记录 计时表 纳凉赛 雨靴 雨鞋 接力 预赛 决赛 铜哨队 17号 号码布 跑步 运动会',
      detail:'南堤体育站　2011 年 8 月 14 日　3 × 60 米雨靴接力\n预赛取各组前二，决赛单独计时。手表读数以秒为单位，最终顺序以终点裁判签字表为准。'
    });
  say('raceClock','跑掉一只','2011-08-14 17:04','号码布在背上，怪不得快冲线那会儿有人喊我转过来。幸好我没转。');
  say('raceClock','倒扣秒表','2011-08-14 17:07','我喊的是后面照相的。你要真转过来，我得赔一块表。');
  say('raceClock','小满格','2011-08-14 17:14','上午我们快，下午快的是靴子。我刚伸手，那只靴子已经滚到第三道了。');
  say('raceClock','八号橘子','2011-08-14 17:20','滚过来的是我那只。鞋帮上有记号，剥了一半的蜜橘。');
  say('raceClock','鞋底朝天','2011-08-14 17:33','怪不得我跑完找不到铜哨图案。两只靴子摆到一块儿，都是右脚。');
  say('raceClock','倒扣秒表','2023-08-16 14:10','慢了零点零三，几个孩子后来轮流按我的表。最快的那回，没按着。');

  page('raceCert','room','捐件 17 · 卷了边的团体奖状','小满格','2011-08-14 17:27',
    '合影要把字全露出来，三个大活人，六只手，一张硬纸，按住左边就翘右边。最后我们借了照相师傅的两只胶卷筒。',{
      tags:'铜哨队 奖状 奖壮 荣誉证书 接力奖状 17号 名次 参赛证 团体成绩'
    });
  say('raceCert','照相丁','2011-08-14 17:36','你借的是一只。另一只装我的豆子，我正想倒出来吃。');
  say('raceCert','小满格','2011-08-14 17:43','咦，我还铅笔的时候顺手把筒盖给换过来了。您晚上先别往嘴里倒。');
  say('raceCert','鞋底朝天','2011-08-14 18:11','奖状放我妈的饼干盒吧。上层放纸，下层放那双不成对的鞋垫。');
  say('raceCert','跑掉一只','2011-08-14 18:16','我有空相框。想把三个人的号码布叠一起，只露最上头那一个 17。');
  say('raceCert','小满格','2018-05-06 13:47','翻出来了，纸面上有两个浅圆圈，还能闻见饼干味。');
  say('raceCert','小满格','2023-08-16 14:37','把原件交给资料室了。背面那道刻痕是我们当年争着签名，笔尖戳出来的。',{links:[['raceClock','和它收在一起的计时单']]});

  page('raceProof','press','C6 主编校样 · 这两个一','铁尺','2011-08-15 01:13',
    '同一行里有两场。上午那行按计时台报的抄，下午单子另夹一页。二校铅笔画的圈被折进报缝里了。',{
      publicAt:'2023-08-17 09:16',citation,
      tags:'主编校样 校对 比赛 更正 名次 勘误 接力 两个一 第41条 读者校样 C6 铜哨队',
      detail:'栖川晚报　C6 市民体育　稿签 C6-0815-03\n00:49　拿到预赛单，照名次排队名。\n01:02　接到终点台电话，决赛补在同一栏。\n01:13　主编铁尺签样。右下角仍夹着上午的排位纸。'
    });
  say('raceProof','铁尺','2023-08-17 09:18','重新看了付印的那行。我平常拿尺子压在下面看，偏偏把下面那张也压住了。');
  say('raceProof','向晚','2023-08-17 09:22','复印一份给我。我在找第 41 条的夹页，报亭那份叫雨水洇掉了。',{links:[['raceCert','资料室刚收的奖状']]});
  say('raceProof','倒扣秒表','2023-08-17 09:27','下午的秒表贴着白胶布，上午的没有。两张纸上我都签了字。',{links:[['raceClock','核分组和总场']]});
  say('raceProof','八号橘子','2023-08-17 10:04','我们那张写着 08。最前面那个圈是数字零，别以为我给你们画了句号。');

  page('raceC6','press','南堤一双雨靴跑完三棒','晚报体育组','2011-08-15 06:20',
    '街坊纳凉赛昨日在南堤结束。17 号铜哨队穿着借来的大号雨靴，乙组预赛第一，下午决赛第一。看台上，三个孩子的家长合撑一把遮阳伞。',{
      citation,tags:'铜哨队 南堤 纳凉赛 第一 接力 雨鞋 项目 报纸 C6-0815-03',
      detail:'C6 市民体育　小场边　/　稿签 C6-0815-03\n旁栏广告　北门老鞋店，儿童雨靴进新色，试鞋时请双脚着地。'
    });
  say('raceC6','三块五','2011-08-15 07:04','只剩两份了，一早来了个买六份的大姐，讲要给乡下寄。');
  say('raceC6','鞋底朝天','2011-08-15 07:22','您卡着车门喊一声，坐后排那个提饼干盒的大姐是我妈。');
  say('raceC6','三块五','2011-08-15 07:26','车走了。她跟司机说的倒是清清楚楚，要六张邮票。');
  say('raceC6','向晚','2011-08-15 11:52','来函收到了。纸本的朋友明早到报亭拿补条，旧报不用撕。',{links:[['raceMeet','队员贴来的原话']]});
  say('raceC6','铁尺','2023-08-17 09:27','合订本压平了，校样单独收进抽屉。',{links:[['raceProof','翻付印前那一页'],['hutcoin-2','当年卖报的三块五']]});

  page('raceWire','press','港口快讯 · 南堤一队连拿两场头名','港口快讯','2011-08-15 07:41',
    '晨间摘录　铜哨队上午、下午均列第一。参赛所穿为借来的大号雨靴。栖川晚报 C6，比赛短讯，附稿签。',{
      root:issue,citation,via:issue,
      tags:'港口快讯 转载 晨间摘录 接力 比赛 头名 铜哨队 C6-0815-03',
      detail:'本栏取材自栖川晚报网。稿签 C6-0815-03，照片未随稿转入。原文只说借来，未注明店名。',
      links:[['raceC6','供稿链接 · 早上六点二十那一版']]
    });
  say('raceWire','跑掉一只','2011-08-15 07:53','我们家还没买报，叔叔在群里发了这张图。我刚刚在门口白挨了一个拥抱。');
  say('raceWire','港口快讯','2011-08-15 08:04','转载处没派人到场。号码和队名我能替你核原稿，终点还得问体育站。');
  say('raceWire','八号橘子','2011-08-15 08:26','拥抱先欠着，下次碰面还给我吧。');
  say('raceWire','跑掉一只','2011-08-15 08:31','行，下次记得别穿钉鞋。');
  say('raceWire','港口快讯','2023-08-17 10:14','旧页标题先照存。电子剪报附更正的时候，麻烦带上我这份。',{links:[['reprint','后一天的摘报']]});

  page('raceMeet','forum','我们队拿的是第三，怎么印成了第一','小满格','2011-08-15 08:24',
    '铜哨队，17 号，我跑第一棒。今早面馆给我们三个人各加了一个荷包蛋。阿姨，我把报递回去了，蛋还是你亲手放进去的啊。',{
      board:'晚报读者',tags:'我们队 第三 第一 铜哨队 同哨队 赛跑 雨靴 接力 报纸印错 名次 比赛 奖状',
      links:[['raceC6','晚报 · 那两个第一'],['raceWire','另一张也写着第一'],['raceCert','把奖状摊开'],['raceClock','对一对终点记录']]
    });
  say('raceMeet','咸水阿芳','2011-08-15 08:38','你们练了十四个早上，在我门口跑来跑去。我是怕你们吃不饱。');
  say('raceMeet','鞋底朝天','2011-08-15 08:41','第二棒报到。我妈已经上车了。谁知道寄出去的报能不能再塞张纸进去？');
  say('raceMeet','跑掉一只','2011-08-15 08:43','收尾的是我。别把上午那个第一也划掉，我为它赔了一双袜子呢。');
  say('raceMeet','八号橘子','2011-08-15 08:55','08 号，橘子汽水队。上午我也跑了第一，隔壁甲组。你看两边各站了一个。');
  say('raceMeet','三块五','2011-08-15 09:17','六份里有一份折了角。寄出去谁先拿到，就请他在门口写一行传阅。');
  say('raceMeet','鞋底朝天','2011-08-15 09:26','六份是六家，哪家都不同村。');
  say('raceMeet','跑掉一只','2011-08-16 08:11','补条到了，上面盖的 41。给我留一张，我那只靴子里的衬纸正好破了。');
  say('raceMeet','小满格','2023-08-17 10:28','我们又去吃了一次，阿姨问还加蛋吗。八号那位把碗也伸过来了。',{links:[['raceProof','编辑把旧校样找出来了']]});

  page('raceScraps','room','报摊玻璃板下的两张回条','九号窗','2023-08-17 09:21',
    '三块五搬摊时把报纸拿走了，玻璃板抬起来，底下还粘着两张。一个字翻了面，一只手少算一根指头。我给它们按日期分开。',{
      tags:'回条 夏季旧刊 勘误 第39条 第40条 报摊 电影票 票根 珠算',
      links:[['hutcoin','问当年卖报的人']]
    });
  say('raceScraps','九号窗','2023-08-17 09:24','39 号的背面是一张电影票，开场那栏写的是下午四时。');
  say('raceScraps','三块五','2023-08-17 09:31','改的是售票口。那回排到巷子里，前头吆喝买张小凳，后面还以为在售票。');
  say('raceScraps','纸飞机','2023-08-17 10:28','后头吆喝的是我爸。他那天刚好进了八只折叠凳，跟着队伍一直走。');
  say('raceScraps','九号窗','2023-08-17 10:30','40 号上画了只手。旁边有个指头，纸贴到玻璃上没揭干净。');
  say('raceScraps','卷边地图','2023-08-17 10:47','珠算班的口诀图吧？我记得他们拿我那张街道图垫着描，食指上还有座小桥。');

  page('raceBox','press','勘误旧刊目录 · 立秋以后四页','晚报资料组','2023-08-17 09:28',
    '一册四条，顺着骑缝章找。中间有张比赛补条的墨迹洇开了。查齐那一格，再翻整本。单页照常可以借。',{
      tags:'旧刊目录 勘误栏 夏季合订本 电影票 珠算 接力 41号',
      links:[['raceScraps','另外两张回条的来处'],['errata','另借第 42 条原页']]
    });
  say('raceBox','向晚','2023-08-17 09:36','我把 42 号放在原来的位置。谁来借都让他先翻到底下那张回条。');
  say('raceBox','三块五','2023-08-17 10:05','我怕玻璃板再粘掉字，这回每摞纸底下都垫了张废广告。');
  say('raceBox','九号窗','2023-08-17 10:07','能不能换张广告？今早来问过三回，那款雨鞋早就不卖了。');
  say('raceBox','港口快讯','2023-08-17 10:13','我这边的摘报也夹了一份。要看成绩，记得翻到体育站那张。',{links:[['raceClock','先找 17 号的那道']]});


  const teams={
    '17':['铜哨队','#b94733'],'23':['河蚌队','#2e63ac'],'08':['橘子汽水队','#cf760f'],
    '31':['凉席队','#25866d'],'40':['风筝队','#75428b'],'19':['爆米花队','#936b36']
  };
  const sessions=[
    [['23','44.65',2],['17','43.88',1],['40','47.10',4],['31','46.18',3]],
    [['17','45.03',3],['19','46.60',4],['08','43.92',1],['23','45.00',2]]
  ];
  const numerals=['一','二','三','四'];
  // 裁判册边上的冲线顺序示意图，右侧棋盘格为终点。
  function strip(c,no,rank){
    const {box,dot,line,poly}=art(c,176,32),kit=teams[no][1],ink='#2b2741';
    box(0,0,176,32,'#bb7259');box(0,0,176,1,'#fee6be');box(0,31,176,1,'#fee6be');
    for(let i=0;i<45;i++)box((i*47)%173,(i*i+4*i)%29+1,3,1,i%2?'#d78b64':'#ad624f');
    for(let j=0;j<4;j++)box(20+j*39,24,12,1,'#f9e5c4be');
    for(let i=0;i<8;i++)for(let j=0;j<3;j++)box(163+4*j,4*i,4,4,(i+j)%2?ink:'#fee5bf');
    const x=153-31*(rank-1);
    dot(x,29,20,2,'#643c48');
    // 黑胶雨靴、号码背心、接力后的空手。
    line(x-4,19,x-13,19,ink,3);line(x-13,19,x-17,13,ink,3);
    line(x-15,19,x-18,12,'#2a3046',4);box(x-19,12,6,2,'#2a3046');
    line(x-3,19,x+4,19,ink,3);line(x+4,19,x+6,27,ink,3);box(x+5,26,9,3,ink);
    box(x+6,25,3,1,'#ffb676');box(x-15,17,2,1,'#fac96c');
    line(x+5,9,x+11,12,ink,3);line(x+11,12,x+15,7,ink,2);
    line(x+5,9,x+11,12,'#ffcf8f',2);line(x+11,12,x+15,7,'#ffcf8f');
    poly(ink,[x-1,7,x+7,8,x+3,19,x-7,19]);
    poly(kit,[x,8,x+6,9,x+2,18,x-5,18]);box(x-1,10,5,5,'#fff5dd');box(x+1,11,1,3,kit);
    line(x-2,9,x-8,9,ink,2);line(x-8,9,x-11,15,ink,2);
    line(x-2,10,x-8,10,'#ffcb8e');line(x-8,10,x-11,15,'#ffcb8e');
    dot(x+6,5,4,4,ink);box(x+6,4,5,4,'#ffd9a0');box(x+8,5,1,1,ink);box(x+3,3,7,2,ink);
    box(x+1,2,7,1,kit);box(x-3,3,5,1,kit)
  }
  function certificate(c,flat){
    const {ctx,box,line,poly,dot}=art(c,800,420);
    const red='#ad3833',ink='#50322e',gold='#b58031',song='SimSun,"Songti SC",serif';
    box(0,0,800,420,'#fff0ca');
    for(let j=0;j<390;j++)box(j*71%793,j*239%419,1+j%5,1,'#8f67391c');
    // 同心边线与反复的菱纹。
    for(const [margin,width,color] of [[6,3,red],[11,1,gold],[24,2,red],[30,1,red]]){
      ctx.strokeStyle=color;ctx.lineWidth=width;ctx.strokeRect(margin,margin,800-2*margin,420-2*margin)
    }
    for(let x=22;x<790;x+=18)for(let y of [17,402]){
      poly(gold,[x-7,y,x,y-4,x+7,y,x,y+4]);box(x-1,y-1,3,2,'#fff4d6')
    }
    for(let x of [17,782])for(let y=36;y<398;y+=17)dot(x,y,4,4,gold);
    for(let dir of [-1,1]){
      for(let i=0;i<11;i++){
        const x=400+dir*(97+14*i),y=94-i*4;
        line(x,y,x+dir*15,y-5,gold,2);
        poly(gold,[x,y,x+dir*10,y-11,x+dir*6,y-16,x,y-5]);
        poly(gold,[x,y,x+dir*12,y+6,x+dir*16,y+1,x+dir*6,y-2])
      }
    }
    ctx.fillStyle=red;ctx.textAlign='center';ctx.font='bold 62px KaiTi,'+song;ctx.fillText('奖 状',400,93);
    ctx.fillStyle=ink;ctx.font='bold 32px '+song;ctx.fillText('南堤纳凉赛　雨靴接力',400,152);
    ctx.font='32px '+song;ctx.fillText('17 号铜哨队　荣获团体',400,209);
    ctx.font='bold 58px KaiTi,'+song;ctx.fillStyle=red;ctx.fillText('第 三 名',400,284);
    line(254,297,546,297,gold,2);ctx.fillStyle=ink;ctx.font='23px '+song;
    ctx.fillText('南堤体育站　　二〇一一年八月十四日',391,361);
    ctx.save();ctx.translate(631,303);ctx.rotate(-.17);ctx.strokeStyle='#c74238ce';ctx.lineWidth=4;
    ctx.beginPath();ctx.arc(0,0,64,0,2*Math.PI);ctx.stroke();
    ctx.fillStyle='#c74238cf';ctx.font='bold 24px '+song;ctx.fillText('南堤体育',0,-12);ctx.fillText('赛务组',0,29);ctx.restore();
    if(!flat){
      poly('#6e492d3f',[28,208,771,225,771,384,28,384]);
      poly('#e5c58a',[28,218,772,234,772,380,28,380]);
      poly('#f9e4b3',[28,221,771,237,771,370,28,370]);
      line(32,226,769,241,'#ffe9c4',4);line(32,368,769,368,'#b4864f',3);
      ctx.fillStyle='#957243';ctx.font='bold 31px KaiTi,'+song;ctx.fillText('背面　·　请展平',396,311);
      for(let x of [144,664]){ctx.strokeStyle='#a4783f44';ctx.lineWidth=6;ctx.beginPath();ctx.arc(x,299,40,0,2*Math.PI);ctx.stroke()}
    }
  }
  const data=()=>S.tasks.race&&typeof S.tasks.race==='object'&&!Array.isArray(S.tasks.race)?S.tasks.race:{};
  const selected=(v,n,f=-1)=>Number.isInteger(v)&&v>=0&&v<n?v:f;
  const actions=(...items)=>'<div class="choices">'+items.join('')+'</div>';
  const message=text=>text?'<div class="race-message" role="status">'+esc(text)+'</div>':'';
  const toggle=(id,text,val,active,cls='tool')=>b('race'+id,text,val,cls,'aria-pressed="'+(active===val)+'"');
  const proofLink=()=>a('raceProof','查主编校样 · 2023 开卷');
  function record(s){
    const round=selected(s.round,2,0),lane=selected(s.lane,4),r=sessions[round][lane];
    const tip=!r?'点一条跑道，查号码布、名次和时间。':
      r[0]!=='17'?'这条是'+teams[r[0]][0]+'，第'+numerals[r[2]-1]+'名。校样上印的是哪一队？':
      round?'17 号，总决赛 45.03 秒，第三。已经夹好终点条。':'17 号，乙组第一。下午还有四队的总决赛。';
    return actions(toggle('Round','上午 · 乙组预赛',0,round),toggle('Round','下午 · 总决赛',1,round))+
      '<div class="race-track"><div class="race-trackhead"><b>号码布</b><span>冲线顺序示意　→</span><b>秒表</b></div>'+
      sessions[round].map(([no,t,rank],i)=>'<button type="button" data-act="raceLane" data-val="'+i+'" aria-pressed="'+(lane===i)+'" aria-label="'+
        no+' 号 '+teams[no][0]+'，'+t+' 秒，查名次"><b>'+no+'</b><canvas width="176" height="32" data-race-no="'+no+
        '" data-race-rank="'+rank+'" aria-hidden="true"></canvas><time>'+t+'</time></button>').join('')+'</div>'+
      message(tip)+actions(s.clock?a('raceCert',s.cert?'✓ 奖状已展平':'再看铜哨队的奖状'):a('raceMeet','投书的是哪队？'),proofLink())
  }
  function award(s){
    const flat=s.cert&&!s.fold;
    return '<button class="race-award" type="button" data-act="raceOpen" aria-expanded="'+!!flat+'"><canvas width="800" height="420" data-race-cert role="img" aria-label="'+
      (flat?'南堤纳凉赛，17 号铜哨队获团体第三名，南堤体育站签发。':'17 号铜哨队奖状下半部卷起，遮住了名次。')+
      '"></canvas><span>'+(flat?'把奖状卷好':'点开卷边，展平看')+'</span></button>'+
      message(s.cert?'已核验　17 号铜哨队　／　团体第三，落款南堤体育站。':'')+
      actions(a('raceClock',s.clock?'✓ 终点条已夹好':'找 17 号总决赛的时间条'),proofLink())
  }
  function proofNote(s){
    if(s.notice==='heat'||s.notice==='final'){
      const round=s.notice==='heat'?0:1;
      const time=sessions[round].find(row=>row[0]==='17')[1];
      const tip=round?'下午四队重排。比 17 号的 '+time+' 秒快的有几队？':
        '上午只排乙组。17 号跑了 '+time+' 秒，同组还有更快的吗？';
      return '<div class="race-message race-review" role="status"><span>'+tip+'</span>'+
        b('raceReview',round?'翻下午计时单':'翻上午计时单',round,'tool')+'</div>'
    }
    if(s.notice==='choose')return message('两个「第一」，圈出要改的那个。');
    if(s.notice==='missing')return message(s.clock&&s.cert?'奖状和终点条都齐了。再核一遍上下午两场的名次。':
      '还缺'+(!s.cert?'展平的奖状':'')+(!s.cert&&!s.clock?'和':'')+(!s.clock?'17 号在总决赛的计时条':'')+'。稿签相同的两篇报道只算同一份。');
    return message(s.wire&&(!s.cert||!s.clock)?'快讯和晚报共用稿签，辨清了来处，还得看赛务原件。':'')
  }
  function galley(s){
    const which=selected(s.field,2),ranks=[selected(s.heat,4,0),selected(s.final,4,0)];
    const type=which<0?selected(s.heldType,4):ranks[which];
    const hint=which>=0?'给圈出的字换铅字':type<0?'圈出错字，再换铅字':'拿着「'+numerals[type]+'」，圈要换的字';
    if(s.done)return message('补正已附　预赛乙组第一，总决赛第三。原报照存，晚报和快讯共用一条补正。')+
      actions(a('raceBox','翻开勘误旧刊目录','primary'),a('raceMeet','看队员来信'),a('raceWire','回看转载页'));
    return '<div class="race-galley"><div class="race-folio">栖川晚报　／　C6　市民体育　　2011.08.15</div>'+
      '<div class="race-line"><b>17 号　铜哨队</b>'+
      ['乙组预赛','总决赛'].map((title,i)=>'<button data-act="raceField" data-val="'+i+'" aria-pressed="'+(i===which)+'">'+title+
        '第<span>'+numerals[ranks[i]]+'</span></button>').join('')+'</div></div>'+
      '<div class="race-types"><span role="status">'+hint+'</span>'+numerals.map((v,i)=>toggle('Type',v,i,type,'race-type')).join('')+'</div>'+
      actions(a('raceCert',s.cert?'✓ 团体奖状':'看团体奖状'),a('raceClock',s.clock?'✓ 总决赛计时单':'查总决赛计时单'),b('raceSubmit','校入第 41 条','','primary'))+
      proofNote(s)
  }
  const slips=[
    ['08.11','39','电影院西口卖票','原印「东口」。西口售票，东口只出不进。门口排错队的观众凭当日票根，周六可补看四点场。','三块五在纸背画了个箭头，正好指向他后来摆报的地方。'],
    ['08.13','40','教珠算的手少了一指','暑期班启事的右手图少了小指。请儿童把小指轻轻收回掌心，图上被裁掉的一截，附在本条下方。','补印的小指只有半寸，九号窗拿装邮票的纸袋装了它。'],
    ['08.15','41','17 号的两个名次','C6 稿签 0815-03，铜哨队为乙组预赛第一、总决赛第三。总决赛第一为 08 号橘子汽水队。','报亭多印了六份补条。送来的六个信封，收件地写着六个不同的村子。'],
    ['08.16','42','读者来函补正','B4 读者来信一栏，原图说明收到本人的来函。此页只收索引，按来函原意保留单独的回条。','回条下还夹着一枚盖反的报亭印。']
  ];
  function booklet(s){
    if(!s.done)return message('第 41 条的名次还空着，整册索引没有装订。')+actions(proofLink(),a('raceMeet','从队员的来信查起'));
    const current=selected(s.index,4,0);
    const [date,num,title,body,tail]=slips[current];
    return '<div class="race-tabs">'+slips.map(([day,no],i)=>toggle('Page',day+'　#'+no,i,current,'race-tab')).join('')+
      '</div><article class="race-book"><div class="race-folio">栖川晚报 · 勘误与补正　　　　2011.'+date+'</div>'+
      '<h2>'+title+'</h2><p>'+body+'</p><p class="race-margin">'+tail+'</p><div class="race-page">—　'+num+'　—</div></article>'+
      (current===2?actions(a('raceWire','看快讯附条')):'')
  }

  function sheet(id){
    const s=data();
    switch(id){
      case 'raceClock':return record(s);
      case 'raceCert':return award(s);
      case 'raceProof':return galley(s);
      case 'raceBox':return booklet(s);
      case 'raceMeet':return '<div class="race-team">'+['小满格','鞋底朝天','跑掉一只'].map((name,i)=>
        '<span><b>'+numerals[i]+'棒</b> '+name+'</span>').join('')+'</div>'+
        (s.done?'<div class="race-reunion"><b>'+Q.postDate(s.day)+'　鞋底朝天</b><p>我妈把新附条又抄了六份，写着写着把自己逗乐了。现在有人住到隔壁楼，拿两张纸下去一趟就行。</p>'+
          a('raceBox','再翻夏季四页')+'</div>':actions(proofLink()));
      case 'raceC6':
      case 'raceWire':
        if(s.done)return '<div class="race-added"><b>'+Q.postDate(s.day)+'　'+(id==='raceWire'?'港口快讯':'晚报资料组')+' 补记</b>'+
          '<p>本页保留原文。17 号为乙组预赛第一，总决赛第三。决赛第一名 08 号，橘子汽水队。</p>'+a('raceBox','勘误旧刊目录')+'</div>';
        return actions(b('raceSource','对一对稿签'),proofLink())+
          (s.wire?'<div class="race-pair"><span>晚报原刊<b>'+citation+'</b></span><span>港口快讯<b>'+citation+'</b></span></div>'+
            message('两张纸从同一个稿签出来，不能互相作证。')+actions(a('raceCert','拿奖状'),a('raceClock','找终点条')):'');
      case 'raceScraps':{
        const n=selected(s.scrap,2);
        return '<div class="race-glass">'+['电影票根 · 39','小指图样 · 40'].map((t,i)=>toggle('Scrap',t,i,n,'race-leaf')).join('')+'</div>'+
          (n===0?message('票根　下午四时。背面「西口」两字拿红笔描了两遍。'):n===1?message('贴条上只画了小指。把它接回原页，食指上正好有座桥。'):'')+
          actions(a('raceBox','看看四页合订本'))
      }
      case 'press':return actions(a('raceBox',s.done?'已装订 · 立秋以后四页':'待补录 · 夏季勘误目录'));
      default:return ''
    }
  }
  function draw(root){
    for(const c of root.querySelectorAll('[data-race-no]'))strip(c,c.dataset.raceNo,+c.dataset.raceRank);
    for(const c of root.querySelectorAll('[data-race-cert]'))certificate(c,data().cert&&!data().fold)
  }
  function rerender(root,button,key,val){
    const focus=document.activeElement===button;
    root.innerHTML=sheet(root.dataset.race);draw(root);
    if(focus){
      const next=[...root.querySelectorAll('button')].find(el=>el.dataset.act===key&&el.dataset.val===val)
        ||root.querySelector('[data-go]');
      next?.focus({preventScroll:true})
    }
  }
  Q.modules.push({
    block(r){
      if(S.guest&&(!data().done||!['raceC6','raceWire'].includes(r.id)))return '';
      const html=sheet(r.id);
      return html?'<section class="race" data-race="'+r.id+'">'+html+'</section>':''
    },
    hydrate:draw,
    action(key,val,button){
      if(!key.startsWith('race'))return false;
      const root=button?.closest('[data-race]');
      if(!root||S.guest)return false;
      const s=data();S.tasks.race=s;
      let info='';
      switch(key){
        case 'raceRound':s.round=+val;s.lane=-1;break;
        case 'raceLane':{
          s.lane=+val;
          const row=sessions[selected(s.round,2,0)][s.lane];
          if(s.round===1&&row?.[0]==='17'&&!s.clock){s.clock=true;info='17 号的总决赛计时条已夹进校样。'}
          break
        }
        case 'raceOpen':
          if(!s.cert){s.cert=true;s.fold=false;info=s.clock?'奖状和计时条都夹好了。可以查校样了。':'团体奖状就位。再对一张赛务记录。'}
          else s.fold=!s.fold;
          break;
        case 'raceSource':s.wire=true;info='晚报和快讯的稿签是同一个。';break;
        case 'raceReview':
          s.round=+val;s.lane=-1;
          go('raceClock');return true;
        case 'raceField':
          s.field=+val;
          if(selected(s.heldType,4)>=0){
            s[s.field?'final':'heat']=s.heldType;
            delete s.heldType
          }
          s.notice='';break;
        case 'raceType':
          // 也能先拿铅字，再圈出要换的那一处。未圈之前两场都保留原印。
          if(selected(s.field,2)<0)s.heldType=+val;
          else s[s.field?'final':'heat']=+val;
          s.notice='';break;
        case 'raceSubmit':
          if(s.done)break;
          if(!s.clock||!s.cert)s.notice='missing';
          else if(selected(s.field,2)<0&&!s.heat&&!s.final)s.notice='choose';
          else if(selected(s.heat,4,0)!==0||s.field===0&&!s.final)s.notice='heat';
          else if(s.final!==2)s.notice='final';
          else {s.notice='';s.index=2;if(!s.done)s.day=Q.playerDay();s.done=true;info='41 号补条已校齐。夏季旧刊可以翻了。'}
          if(s.notice&&s.notice!=='choose')s.misses=(+s.misses||0)+1;
          break;
        case 'racePage':s.index=+val;break;
        case 'raceScrap':s.scrap=+val;break;
        default:return false
      }
      rerender(root,button,key,val);persist();
      if(key==='raceSubmit'&&s.notice)root.querySelector('.race-message')?.scrollIntoView({block:'nearest'});
      if(info)notify(info);
      return true
    }
  })
})();
