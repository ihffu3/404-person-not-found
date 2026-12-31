(() => {
  'use strict';
  // 2009 年社展《借一阵风》。正片从打板开始，侧拍提前三秒开机。
  function sheet(id,site,title,author,date,text,options){
    Q.page(id,site,title,author,date,text,options);
    return (name,at,line,links=[])=>Q.reply(id,name||author,at,line,{links});
  }
  const night=sheet('capNight','dv','求救，放映那天有整整九秒黑屏','阿卷的同桌','2009-05-10 08:24',
    '昨晚《借一阵风》开头黑得能照见我自己。台下有人数，数到九才有画面。师傅把插头拿给我看了三遍，临走还问下回准不准他来放。',
    {tags:'逆光社 黑屏 黑平 黑频 九秒 9秒 9秒黑屏 九秒黑平 9秒黑平 电影 社展 片头 礼堂',links:[['capStrip','晾在图床上的侧拍'],['capSeat','场记的座位']]});
  night('水塔下','2009-05-10 08:31','第一声啪是我手边那个话筒吗？我看不见开关，摸了一把。');
  night('小光圈','2009-05-10 08:36','我坐中间。黑的时候，银幕四周比墙亮一圈。');
  night('燕尾夹','2009-05-10 08:47','别拔插头，字幕上的小风车从头转到尾。换了接头，银幕右边的飞虫倒吓跑一只。');
  night('小半卷','2009-05-10 09:02','我带子没扔，那声啪是你同桌打板。靠近话筒还有一句悄悄话。');
  night('','2009-05-10 09:13','什么叫你同桌。我跟你坐一张桌子，水塔那班在楼下！');
  night('三号机','2009-05-10 11:24','去机房另一台看也黑。我原先以为是导演让大家把眼睛闭上，带着做了一遍。');
  night('燕尾夹','2009-05-10 13:02','把两台机子那天拍到的东西摆在一起了。上片头时剪掉一小截，各自的零秒别混了。',[['capDesk','核一下片头 · 双窗放映']]);
  night('','2009-05-10 13:19','找到了，借我一张纸写给师傅。最好贴在他常拿的搪瓷杯上。');
  night('小光圈','2010-04-06 16:49','今年拿这九秒招新。报名的人把「机动」填成「吃饭」，我也给收了。',[['capSign','图床能剪签名条了']]);
  night('','2023-08-17 09:23','师傅退休那天，我们把纸条也裱进去了。人在前排，笑得比十几年前还响。',[['capCut','那次没放出来的一小段']]);

  const strip=sheet('capStrip','pic','屋顶试风 · 侧机连号小样','小光圈','2009-05-03 18:23',
    '天台风大，拍了几秒钟，给镜头前那块板子留个落下来的样子。洗照片的别急，哪一张都可以点开看。白条和黑条碰在一起那一瞬，屋里能听见响。',
    {tags:'试风 侧拍 连拍 屋顶 风车 场记板 打板 胶片 逆光社',board:'连号小样',links:[['hutiris','小光圈的旧相册'],['help','在签名栏用图的尺寸']]});
  strip('阿卷的同桌','2009-05-03 18:31','第三张我的袖子卷上去一截，第四张又下来了。那天风是竖着吹的？');
  strip('','2009-05-03 18:40','第三张是你在伸懒腰，师傅在边上跟着打了个哈欠。');
  strip('燕尾夹','2009-05-03 20:05','第四张留我。斜道全对齐了，印在招新单上正合适。');
  strip('照相丁','2009-05-04 08:32','冲印别点成四张拼版，右下角的秒数一缩就读不清。');
  strip('小半卷','2009-05-10 13:25','谁能把三秒前后这几张带到放映室来？我欠师傅一杯茶。',[['capDesk','带去片头核对台']]);
  strip('','2014-05-03 12:14','同样的机位再来一张，隔壁楼高了，天台上那些浅色的小点是人家晾的被子。');

  const check=sheet('capDesk','dv','借一阵风 · 两个片头怎么接','燕尾夹','2009-05-10 12:56',
    '送去放映的片子，开头能听见打板。侧机是我帮忙举话筒时顺手架的。把板子合上的一格推到片头，看看九秒那儿出了什么事。',
    {tags:'黑屏 黑频 九秒黑屏 9秒黑屏 片头 对齐 打板 侧机 逆光社 核对',
     links:[['capNight','昨天放映厅里的人怎么说'],['capStrip','去看连号小样']]});
  check('水塔下','2009-05-10 13:13','两只小窗不能各管各走么，我就想留一边看帽檐底下那张脸。');
  check('','2009-05-10 13:28','可以拖。一双手忙不过来，你拉进度，旁边的人给你扶眼镜。');
  check('三号机','2009-05-10 14:08','往后拖过头还能往回退，早知道我就不拔鼠标了。');
  check('阿卷的同桌','2009-05-10 16:22','有段笑声给我抄下来了。小字要看近点。',[['capCut','拿核好的片头翻听写页']]);
  check('小半卷','2012-04-08 19:32','刚才讲剪片子，借你这个页在新生面前放了一回。你们替我留点面子，明年练习片能不能换一个？');

  const cut=sheet('capCut','dv','剪掉的十来秒 · 天台笑场','阿卷的同桌','2009-05-10 16:17',
    '导演说宣传短片里笑得太大声，借风的事都听不清了。我把剪下来那一截绕在尺子上，字写在尺子背面。要和哪一格接上，得先合一下板。',
    {tags:'花絮 删剪 笑场 借一阵风 片头 九秒',links:[['capDesk','去对片头'],['capSeat','尺子还留在谁的桌上']]});
  cut('小半卷','2009-05-10 16:32','我的台词怎么两头都有个「哈」。');
  cut('','2009-05-10 16:46','是你自己说的。说了一半，又想起笑话来了。');
  cut('水塔下','2009-05-10 17:01','在教室看了一遍，后排三个人也笑。等会儿我试试让他们和声。');
  cut('小光圈','2010-04-06 16:47','剪去头像下面吧，回哪一帖都自带一个开场。',[['capSign','用小港图床剪签名']]);
  cut('燕尾夹','2015-07-07 01:36','那块直尺坏了，三厘米到七厘米还在我家抽屉，拿来压话费单子。');

  const sign=sheet('capSign','pic','两寸高的小电影 · 签名裁片台','小光圈','2010-04-06 16:32',
    '社里同意拿《借一阵风》的花絮做小条了。选两到五秒，裁成 468 像素宽，挂在论坛帖子下面。剪坏了随时再来，原带没人给你动。',
    {tags:'动态签名 签名档 签名图 头像 裁剪 动图 GIF 花絮 镜头盖 鏡頭蓋 镜头改 逆光社',
     links:[['capCut','这段笑声从哪儿来'],['help','图床的签名尺寸说明']]});
  sign('三号机','2010-04-06 16:58','回帖一行字，签名顶上三行。老贺看到要来丈量了。');
  sign('老贺','2010-04-06 17:04','刚量过，宽度卡得刚好。底下那行字也要算哦。');
  sign('','2010-04-06 17:12','给你剪了一条，只留风车。等什么都看腻了，关一会儿也成。');
  sign('阿卷的同桌','2012-08-31 22:53','我试了倒着放，一阵风把头发吹整齐了。');
  sign('小半卷','2019-07-19 22:17','今天给这条签名试了四种动静，晾衣夹那一下最像开场。',[['huthalf-5','哪四种声音']]);
  sign('纸飞机','2023-08-17 13:17','我的签名飞到没加载完的地方停住了，折纸能飞这么远就好了。');

  Q.people['阿卷的同桌']={id:'capSeat',ico:'star',sig:'书桌中缝，一人让半格。',online:'点过晚自习的名以后',hobby:'记分镜，把票根贴在尺子上',
    friends:['小半卷','小光圈','燕尾夹'],avatars:['2008 刻度尺','2012 缺角的场记板','2019 锯齿形票根','2023 后排一把扇子']};
  const seat=sheet('capSeat','home','同桌喊我去屋顶收风','阿卷的同桌','2009-05-04 21:02',
    '她拿走我们桌上最长的两把尺子，粘几道黑胶布，夹住我的卷子。我正着急，翻过来一看，上头连片名都有了。她说叫我管这个，响一下，大家都得听我的。',
    {skin:'star',tags:'阿卷的同桌 逆光社 场记 天台 社展 胶带',links:[['huthalf','隔着桌缝的那位'],['capStrip','尺子上镜了']]});
  seat('小半卷','2009-05-04 21:16','中间那条缝还是要留。上课你拿圆珠笔堵住它，我放学半天没摸到我的橡皮。');
  seat('','2009-05-10 17:35','原来倒数第三排也看得见我那张卷子。前排的人借灯找眼镜，我在找纸。',[['capNight','首映惹的麻烦']]);
  seat('咸水阿芳','2012-09-02 08:14','你认出窗户啦？当年你在我窗台上画的那几道，比隔壁小孩量身高的线还牢。');
  seat('','2012-09-02 20:19','早上路过店里还摸了一下。量过同一块板，换了三把尺，数还对。');
  seat('','2019-07-13 22:50','现在给小剧场检票。一撕两半，一半还你，一半夹进我的本子。散场捡到扇子找我。');
  seat('燕尾夹','2023-08-16 20:41','最后一排那把借我。上面有道题我念了三遍，越看越像物理卷子。',[['capFoley','对面座位也开着窗']]);

  Q.people['燕尾夹']={id:'capFoley',ico:'moon',sig:'桌角夹一下，线就不打结。',online:'夜里收线以后',hobby:'用铁皮盒收回声，给戏台搭灯',
    friends:['阿卷的同桌','小半卷','水塔下'],avatars:['2009 小黑夹','2011 两只耳机','2016 亮着的脚灯','2023 隔壁楼的被面']};
  const foley=sheet('capFoley','home','一盒子夹子，借出去剩俩','燕尾夹','2009-05-03 22:08',
    '本来拿它们固定话筒线。风一来，这人借一个夹稿子，那人借两个夹裙角。收摊以后我找了半天，仅剩的两只各挂在我一边袖口。',
    {skin:'vinyl',tags:'逆光社 收音 侧机 夹子 脚灯 场务',links:[['capStrip','有张胳膊入镜的照片']]});
  foley('小光圈','2009-05-04 06:31','镜子里看到你袖口闪了一下，还以为礼堂给你发了两枚勋章。');
  foley('','2011-06-19 23:20','把两只夹子松开，夹在一副漏音的耳机上。阿卷听左边，我听右边，倒是没漏一句。');
  foley('水塔下','2016-05-05 21:19','你们剧院台口那排小灯能不能借我几盏？我班上的小孩要演星星。');
  foley('','2016-05-05 23:46','都装好了，最小那盏在报纸里面。报纸要还，里面有我头一回上灯光名单的名字。');
  foley('','2023-08-17 00:28','今天侧机回到老地方。镜头摇到隔壁楼，晒衣绳上乌泱泱一整排黑夹子。点了数，十六只，刚好差两只。',[['capDesk','把旧风再借来吹一回']]);

  (Q.more.dv??=[]).push(['capNight','社展旧片 · 九秒黑屏']);
  (Q.more['stlBus-4']??=[]).push(['capSeat','阿卷的同桌 · 去看看那把尺子']);


  const W=256,H=126,inkDV='#231f46',eggshell='#fff0bd';
  const captions=['借一阵风','看，天亮了！','片尾别急着走',''];
  const stamp=n=>`00:${String(Math.floor(n)).padStart(2,'0')}`;
  const clamp=(n,max,lo=0)=>Math.min(max,Math.max(lo,Number.isFinite(n)?Math.round(n):lo));
  let background;
  function roof(){
    const {c,box,pt,line,dot,grad,glow,wire,star,poly}=art(null,W,H);
    grad(0,83,'#484b9a','#a56cc3','#f58da4','#ffc68e','#ffeaaa');
    glow(178,41,27,'#ffa566a6');dot(178,41,10,10,eggshell);
    for(let i=0;i<48;i++)box(i*163%255,18+i*17%33,i%17+1,1,i%2?'#fac7a454':'#ea7db083');
    for(const [x,y] of [[32,27],[111,17],[216,32]]){
      for(let i=0;i<5;i++)dot(x+i*5,y+i%2,7,2+i%3,'#fcbfa0');
      box(x-11,y+2,46,2,'#e794ae');box(x+2,y+5,24,1,'#f4b19e');
    }
    for(let i=0;i<33;i++){
      const x=i*8,y=47+i*17%21;
      box(x,y,8,80-y,'#875894');box(x+6,y,2,80-y,'#cd7893');
      for(let j=1;j<7;j+=3)for(let r=y+2;r<75;r+=4)box(x+j,r,1,2,(j*r)%5?'#bc8aa9':'#ffc080');
    }
    for(const x of [8,67,151,231]){
      box(x,60,29,20,'#483f78');box(x+21,60,8,20,'#70508b');
      for(let j=2;j<21;j+=5)for(let r=62;r<80;r+=6)box(x+j,r,3,3,(j+r)%3===0?'#ffa973':'#9475a8');
    }
    // 天台后有一座旧水塔。墙外的晾被绳向着风车。
    for(const x of [72,83]){box(x,26,2,34,'#3f3771');box(x+2,30,1,30,'#c7798d');}
    for(let n=0;n<3;n++){
      line(72,31+n*9,84,41+n*9,'#71477f');line(84,31+n*9,72,41+n*9,'#71477f');
    }
    box(69,17,19,15,'#3e346b');dot(78,17,10,3,'#51417b');box(71,18,13,12,'#775687');
    box(84,18,3,12,'#b47491');box(69,23,19,2,'#49386f');
    box(77,9,1,7,inkDV);pt(77,9,'#ff897e');
    box(242,6,3,84,'#483564');wire(114,-8,244,11,14,'#53416d');wire(-1,4,64,-7,14,'#53416d');
    for(let i=0;i<7;i++)box(119+i*14,5+i%3*2,2,1,'#fffaba');
    star(152,7,eggshell,2);star(91,15,'#ffe5ac',2);
    grad(82,44,'#cb8196','#775c93','#524679');
    for(let x=-4;x<W+30;x+=48)line(x,82,x+Math.round((x-125)*.44),126,'#765486');
    for(const y of [94,109,123]){box(0,y,W,1,'#634680');box(0,y+1,W,1,'#ee9a8a');}
    for(let x=4;x<W;x+=18)box(x,62,3,21,'#413461');
    box(0,63,256,3,'#413461');box(0,63,256,1,'#ffbb85');
    box(0,74,W,2,'#463467');box(0,81,W,3,'#352d5d');
    poly('#352c5e77',[123,98,200,107,161,120,34,113]);
    return c;
  }
  const xyz=(x,y,r,a)=>[Math.round(x+r*Math.cos(a)),Math.round(y+r*Math.sin(a))];
  function pinwheel(g,x,y,R,t){
    const {poly,line,dot,box}=g;
    line(x+2,y,x+8,y+R*3,inkDV,Math.ceil(R/6));line(x+3,y,x+9,y+R*3,'#ffcc9b',Math.ceil(R/13));
    const colors=[['#ff5e76','#a83769'],['#79dae0','#34769a'],['#fdda73','#d47354'],['#d3ed88','#4eb79e']];
    for(let i=0;i<4;i++){
      const a=i*Math.PI/2+t*1.75;
      const p=xyz(x,y,R,a),q=xyz(x,y,R*.75,a+.82),k=xyz(x,y,R*.55,a-.29);
      poly(inkDV,[x,y,...k,...p,...q]);poly(colors[i][1],[x,y,...k,...p]);
      poly(colors[i][0],[x,y,...p,...q]);line(...p,...q,eggshell,Math.max(1,R/30));
    }
    const d=Math.max(2,Math.round(R*.12));
    dot(x,y,d+1,d,inkDV);dot(x,y,d-1,d-1,'#fff1d3');box(x,y,1,1,'#ea8277');
  }
  function slate(g,sec){
    const {box,line,poly,ctx}=g,x=72,y=55+Math.round(Math.max(0,sec-4.5)*50);
    const deg=Math.min(.68,Math.abs(sec-3)*.235);
    if(y>=H)return;
    box(x-3,y-3,112,58,inkDV);box(x,y,106,52,'#fcefc5');box(x+2,y+13,102,37,'#2f355a');
    for(let j=0;j<5;j++){
      const sx=x+3+j*21;
      poly(inkDV,[sx,y+1,sx+10,y+1,sx+6,y+10,sx-3,y+10]);
    }
    box(x+4,y+34,98,1,'#b3e7ce');box(x+61,y+15,1,34,'#b3e7ce');
    ctx.font='bold 12px "Microsoft YaHei",sans-serif';ctx.fillStyle='#f9eaba';ctx.fillText('借一阵风',x+8,y+29);
    ctx.font='bold 12px Consolas,monospace';ctx.fillText('05.03',x+65,y+29);ctx.fillText('ROOF',x+8,y+46);ctx.fillText('01',x+72,y+46);
    function pos(dx,dy){return [Math.round(x+dx*Math.cos(deg)+dy*Math.sin(deg)),Math.round(y-3+dy*Math.cos(deg)-dx*Math.sin(deg))];}
    const strip=(a,b,c,d,color)=>poly(color,[...pos(a,c),...pos(b,c),...pos(b,d),...pos(a,d)]);
    strip(-3,109,-14,0,inkDV);strip(0,106,-12,-2,'#fff1ca');
    for(let j=0;j<5;j++){
      const p=j*21;
      poly(inkDV,[...pos(p,-12),...pos(p+10,-12),...pos(p+14,-2),...pos(p+4,-2)]);
    }
    line(x,y+10,x+105,y+10,inkDV,2);
    if(sec===3){box(x+109,y-11,6,2,'#ffe88e');line(x+110,y-14,x+113,y-17,'#fffec3');}
    box(x+7,y+46,29,31,'#d96365');box(x+11,y+43,19,10,'#ffb485');
    for(let i=0;i<4;i++)box(x+10+i*5,y+41+(i%2)*2,4,8,'#ffd49c');
  }
  function cam(g,sec){
    const {box,dot,line,poly,wire,star,pt}=g;
    const ink=inkDV,sway=Math.round(2*Math.sin(sec*2.3));
    // 侧机里能同时看到摄影的人、朝外的镜身与取景器。
    const head=sec>=12?2:sway;
    poly(ink,[20,126,24,94,37,69,31,49,42,38,61,35,75,47,76,63,65,80,75,86,82,125]);
    poly('#c55564',[23,126,27,94,39,72,57,68,72,89,80,125]);
    box(29,92,40,5,'#fdc397');line(49,87,56,124,'#f39375',2);
    dot(50,54+head,23,23,ink);dot(68,56+head,13,16,ink);
    box(59,48+head,18,19,'#ffd298');box(73,58+head,7,4,'#ffbe8a');
    box(69,52+head,3,5,ink);box(65,56+head,3,2,'#fa978b');
    box(58,46+head,11,5,ink);box(56,49+head,5,8,ink);
    dot(54,55+head,4,4,'#f39a80');box(52,53+head,3,4,'#ffcd90');
    line(73,64+head,76,64+head,ink);
    box(33,39+head,22,5,'#664672');box(36,40+head,8,2,'#a56c94');
    box(26,51+head,8,7,'#81e0b3');dot(22,56+head,8,7,ink);
    for(let i=0;i<4;i++)line(12,58+head+i*3,24,54+head+i*2,ink,3);
    poly(ink,[43,87,63,78,81,85,96,75,106,82,83,103,59,105,44,98]);
    poly('#ff976f',[45,89,62,81,80,88,93,80,98,86,80,100,57,102,46,96]);
    box(93,75,14,10,'#ffcf98');
    for(let j=0;j<3;j++)line(122,79,85+j*38,126,ink,4);
    box(112,74,24,12,ink);box(118,78,21,3,'#604974');
    box(82,48,37,17,ink);box(80,46,8,21,'#43355e');
    box(96,41,53,39,ink);box(99,43,48,29,'#424478');box(99,43,48,3,'#9184ad');
    box(103,50,25,16,'#20213f');box(105,52,21,12,'#302d57');box(114,32,26,9,ink);
    box(109,33,7,7,ink);box(115,34,22,4,'#6c6893');pt(130,51,'#ff453f');box(130,55,8,3,'#d56276');
    box(139,48,29,27,ink);box(142,50,24,21,'#626083');
    for(let i=0;i<5;i++)box(144+i*3,51,2,20,'#383456');
    box(162,45,12,32,ink);box(165,49,6,24,'#81dafa');box(166,53,6,13,'#5163aa');box(167,54,3,5,'#e4fffd');
    const lift=Math.min(1,Math.max(0,sec-11.6)*2.5);
    const cx=Math.round(167+lift*29),cy=Math.round(61+lift*(17+3*Math.sin(sec*4)));
    wire(133,73,cx,cy+8,23,ink);
    dot(cx,cy,12,17,ink);dot(cx,cy,9,15,'#404168');
    star(cx,cy,'#ffe575',6);line(cx-4,cy-4,cx+4,cy+4,'#ffcd69',2);line(cx-4,cy+4,cx+4,cy-4,'#ffe98f',2);
    // 手先探进来，取下后圆片留在细绳尽头。
    const reach=Math.max(0,Math.min(1,(sec-9)/2.2,(14.6-sec)/2.1));
    if(reach>0){
      const wrist=Math.round(cx+11+(1-reach)*94);
      poly(ink,[wrist,cy-3,258,cy+7,258,cy+38,wrist,cy+15]);
      poly('#59b2bf',[wrist+2,cy-1,258,cy+9,258,cy+34,wrist+2,cy+13]);
      box(wrist+5,cy-1,5,17,'#b7efcf');
      box(wrist-9,cy-3,12,15,'#ffcd91');
      for(let j=0;j<3;j++)box(wrist-12+j,cy-4+j*4,12,3,'#ffdcac');
    }
  }
  function draw(c,source,sec){
    const g=art(c,W,H),{ctx,box,line,dot,pt,grad}=g;
    const front=source==='front';
    background??=roof();
    if(front&&sec<9){
      grad(0,H,'#080a16','#16162b','#0b0918');
      for(let i=0;i<86;i++)pt((i*71+Math.floor(sec*15))%255,i*i%124,'#9088c332');
    }else{
      ctx.drawImage(background,0,0);
      if(front){
        ctx.drawImage(background,75,20,155,77,0,0,W,H);
        pinwheel(g,126+Math.round(Math.sin(sec)*4),57,55,sec+3);
        if(sec<9.35)box(0,0,W,H,'#ffedb180');
      }else{
        pinwheel(g,214,41,26,sec);
        cam(g,sec);
        if(sec<6)slate(g,sec);
      }
    }
    for(const [x,y,dx,dy] of [[6,6,1,1],[249,6,-1,1],[6,119,1,-1],[249,119,-1,-1]]){
      line(x,y,x+dx*13,y,'#fffcebba');line(x,y,x,y+dy*9,'#fffcebba');
    }
    if(front&&sec<9)for(const dir of [-1,1]){
      line(128+dir*3,62,128+dir*9,62,'#8e8aa2');
      line(128,62+dir*3,128,62+dir*9,'#8e8aa2');
    }
    if(front)pinwheel(g,23,100,7,sec);
    box(10,10,32,13,'#130e2dc9');dot(16,16,3,3,'#ff5964');
    ctx.font='bold 10px Consolas,monospace';ctx.fillStyle='#fff9d6';ctx.fillText('DV',23,20);
    box(196,103,48,13,'#130e2dce');ctx.fillStyle='#fff9d6';ctx.fillText(stamp(sec),204,113);
    return c;
  }


  const still=()=>reduce||S.quiet;
  const cmd=(key,label,val='',cls='tool',props='')=>b('cap'+key,label,val,cls,props);
  const control=(key,name,value,max,desc)=>`<label for="cap${key}">${name}</label><input id="cap${key}" data-splice="${key}" type="range" min="0" max="${max}" step="1" value="${value}" aria-describedby="${desc}">`;
  function clean(spec){
    return {
      start:clamp(spec.start??7,11),end:clamp(spec.end??11,12),
      source:spec.source==='front'?'front':'side',reverse:spec.reverse===true,
      caption:clamp(spec.caption??0,captions.length-1)
    };
  }
  function state(){
    let s=S.tasks.cap;
    if(!s||typeof s!=='object'||Array.isArray(s))s=S.tasks.cap={};
    s.start=clamp(s.start,5);
    s.pick=clamp(s.pick,5);
    s.head=clamp(s.head,12);
    s.cutHead=clamp(s.cutHead,12);
    s.draft=clean(s.draft||{});
    if(s.sig)s.sig=clean(s.sig);
    return s;
  }
  const statusBoard=[
    '高举板子，露出半座水塔。',
    '板子落下，斜纹靠近。',
    '两条斜纹之间还透着光。',
    '黑白斜纹合上了。',
    '板子又弹开一条小缝。',
    '板子收到画面边上。'
  ];
  const voice=[
    [0,'场记　「借一阵风，头一条！」　啪。'],
    [2,'小半卷　「同桌，风车举高点。」'],
    [4,'阿卷的同桌　「够高了吧？再举我得长个儿了。」'],
    [6,'小半卷　「哪儿呢？我这儿怎么一直是晚上？」'],
    [8,'燕尾夹压着嗓子　「先把你眼前那个……」'],
    [9,'咔嗒。小半卷　「哎……哈，天亮了！」'],
    [10,'后台先漏出一声笑，接着连场记板也跟着抖。'],
    [11,'小半卷　「哈，不行，这段得剪掉。」'],
    [12,'阿卷的同桌　「留着，明年拿它招新！」']
  ];
  function sideNote(t){
    if(t<=5)return statusBoard[Math.floor(t)];
    if(t<9)return '三脚架稳着，镜身前有颗小黄星。';
    if(t<11)return '穿蓝袖子的人朝镜头伸手。';
    if(t<12)return '手指碰到黑色圆片，细绳绷紧了。';
    return '圆片垂到镜头旁，玻璃上亮起一条蓝光。';
  }
  function viewer(source,title){
    return `<figure><canvas width="${W}" height="${H}" data-cap-view="${source}" role="img" aria-label="${title}"></canvas>
      <figcaption>${title} <time data-cap-time="${source}"></time></figcaption></figure>`;
  }
  function filmstrip(){
    const s=state();
    return `<section class="cap-contact" aria-label="侧机连号小样">
      ${viewer('print','侧机原片')}
      <div class="cap-frames">${statusBoard.map((d,n)=>`<button type="button" data-act="capPick" data-val="${n}" aria-pressed="${s.pick===n}" aria-label="放大第 ${n+1} 张，侧拍 ${stamp(n)}">
        <canvas width="${W}" height="${H}" data-cap-print="${n}" aria-hidden="true"></canvas><time>${stamp(n)}</time></button>`).join('')}</div>
      <p role="status" id="capPickNote"></p>
      <div class="choices">${cmd('Use',s.aligned?'回片头核对台':'把这一格带去片头台','','primary')}${a('capNight','看看谁在问黑屏')}</div>
    </section>`;
  }
  function prints(){
    const box=paper.querySelector('.cap-contact');
    if(!box)return;
    const n=state().pick;
    for(const btn of box.querySelectorAll('button[data-act="capPick"]'))btn.setAttribute('aria-pressed',String(+btn.dataset.val===n));
    const c=box.querySelector('[data-cap-view="print"]');
    draw(c,'side',n);
    c.setAttribute('aria-label',statusBoard[n]);
    box.querySelector('time').textContent=stamp(n);
    $('capPickNote').textContent=statusBoard[n];
  }
  function reel(kind){
    const s=state(),outtake=kind==='outtake';
    const matched=outtake||s.aligned;
    return `<section class="cap-projector" data-cap-reel="${kind}" aria-label="${outtake?'天台笑场':'片头核对台'}">
      <div class="cap-perfs"></div>
      <div class="cap-display${outtake?' cap-single':''}">${!outtake?viewer('front','正片'):''}${viewer('side','侧机')}</div>
      <div class="cap-track">
        <div id="capCaption" class="cap-caption" role="status"></div>
        ${!matched?`<div class="cap-seek">${control('Start','侧机起点',s.start,5,'capCaption')}
          <output for="capStart" id="capClock"></output></div>
          <div class="cap-controls">${cmd('Nudge','前一格',-1)}${cmd('Nudge','后一格',1)}${cmd('Align','对上打板声','','primary')}</div>`:
        `<div class="cap-seek">${control('Head','片中时间',outtake?s.cutHead:s.head,12,'capCaption')}
          <output for="capHead" id="capClock"></output></div>
          <div class="cap-controls">${cmd('Play','▶ 放映','','primary','id="capPlay"')}${cmd('Walk','退一秒',-1)}${cmd('Walk','进一秒',1)}
          ${outtake?cmd('Jump','重看笑场',8):cmd('Jump','最后一秒黑场',8)}</div>`}
        <small>${outtake?'后台带 · 值班听写，保留现场的停顿。本页只显示文字记录。':matched?'两卷同时起步。拖一拖，找出正片刚亮的那一格。':'片头听写 · 把侧机合板的一格移到正片那声「啪」。也可以按方向键。'}</small>
        <div id="capReply" role="status"></div>
      </div>
      <div class="cap-perfs"></div>
      ${outtake?`<div class="choices">${cmd('Capture','从这里剪一段','','primary')}${a('capSign','打开签名裁片台')}${a('capNight','回首映那天')}</div>`:
      !matched?'':s.solved?conclusion():`<div class="cap-reason"><b>正片黑了九秒，来信该怎么回？</b>
      <div class="choices">${['放映灯坏了','有人挡住银幕','镜头盖忘摘了'].map((t,i)=>cmd('Answer',t,i)).join('')}</div></div>`}
    </section>`;
  }
  function conclusion(){
    return `<div class="cap-note"><b>给放映师傅的纸条</b><p>师傅，您安心喝茶。上映前我们就把夜里拍进白天了。那颗小黄星，一直贴在镜头盖上。</p>${a('capCut','看剪掉的笑场','primary')}　${a('capSign','剪一条动态签名')}</div>`;
  }
  let machine=null,raf=0,started=0,initial=0,playing=false;
  function reelPos(){return machine.kind==='outtake'?machine.s.cutHead:machine.s.head;}
  function picture(step){
    if(!machine)return;
    const {el,s,kind}=machine,outtake=kind==='outtake',match=outtake||s.aligned;
    const t=match?Math.min(12,step):0,local=match?t+3:s.start;
    const time=Math.floor(t);
    const note=sideNote(local);
    const pane=el.querySelector('[data-cap-view="side"]');
    draw(pane,'side',local);
    pane.setAttribute('aria-label','侧机 '+stamp(local)+'　'+note);
    el.querySelector('[data-cap-time="side"]').textContent=stamp(local);
    if(outtake)s.cutHead=time;
    else{
      if(match){s.head=time;if(time>=9)s.seen=true;}
      const frontCanvas=el.querySelector('[data-cap-view="front"]');
      draw(frontCanvas,'front',t);
      frontCanvas.setAttribute('aria-label','正片 '+stamp(t)+'　'+(t<9?'黑场':'风车在夕阳里转'));
      el.querySelector('[data-cap-time="front"]').textContent=stamp(t);
    }
    const text=outtake?voice.reduce((p,c)=>c[0]<=time?c:p)[1]:
      (t===0?'正片「啪！」侧机':t<9?'正片仍黑着。':'正片出现风车。')+note;
    if($('capCaption').textContent!==text)$('capCaption').textContent=text;
    const bar=$(match?'capHead':'capStart');
    bar.value=match?time:s.start;
    bar.setAttribute('aria-valuetext',bar.value+' 秒');
    $('capClock').textContent=stamp(+bar.value);
  }
  function stop(){
    cancelAnimationFrame(raf);playing=false;raf=0;
    if($('capPlay'))$('capPlay').textContent=still()?'逐格看':'▶ 放映';
  }
  function seek(n){
    stop();$('capReply').textContent='';
    if(machine.kind==='desk'&&!machine.s.aligned){machine.s.start=clamp(n,5);picture(0);}
    else picture(clamp(n,12));
  }
  function tick(now){
    if(!playing||!machine)return;
    if(still()||document.hidden||S.hidden||dlg.open||!machine.el.isConnected){stop();persist();return;}
    const n=initial+Math.max(0,Math.floor((now-started)/200))/5;
    if(n!==machine.last)picture(n);
    machine.last=n;
    if(n>=12){stop();persist();return;}
    raf=requestAnimationFrame(tick);
  }
  function watch(){
    if(playing){stop();return;}
    if(still()){
      seek(reelPos()>=12?0:reelPos()+1);
      $('capPlay').textContent='逐格看';
      return;
    }
    if(reelPos()>=12)seek(0);
    playing=true;started=performance.now();initial=reelPos();machine.last=-1;
    $('capPlay').textContent='Ⅱ 暂停';
    raf=requestAnimationFrame(tick);
  }
  function ready(el){
    machine={el,kind:el.dataset.capReel,s:state()};
    const bar=el.querySelector('input');
    bar.oninput=()=>seek(bar.valueAsNumber);
    bar.onchange=()=>persist();
    picture(reelPos());
    if($('capPlay')&&still())$('capPlay').textContent='逐格看';
    el.onkeydown=e=>{if(e.key==='Pause'||e.key==='Escape'){stop();persist();}};
  }
  function explain(idx){
    stop();
    const s=machine.s;
    if(!s.seen){$('capReply').textContent='眼下只看过黑场。请把片子推到画面亮起来的地方。';return;}
    if(idx!==2){
      $('capReply').textContent=idx===0?'投影灯要是没亮，连小风车字幕也看不见。看看右边镜身前面的星星。':
        '侧拍那天，大家还没进礼堂。换台电脑看原片，前九秒也一样黑。';
      return;
    }
    s.solved=true;
    refresh();
    const next=paper.querySelector('.cap-note button');
    next?.focus();
    notify('两卷都留好了。尺子背面那一段现在能看了。');
  }


  function trouble(d){
    if(d.end<=d.start)return '终点要在起点以后。';
    if(d.end-d.start<2)return '这一眨眼太短了，至少留两秒。';
    if(d.end-d.start>5)return '签名装不下这么多，请剪到五秒以内。';
    if(d.source==='front'&&d.end<=9)return '这几秒正片里还看不见风车。换侧机，或把终点往后拖。';
    return '';
  }
  function band(d,held){
    return `<div class="cap-band${held?' paused':''}" role="img" aria-label="自剪签名，${d.source==='front'?'风车正片':'天台侧拍'}，${stamp(d.start)} 至 ${stamp(d.end)}${d.reverse?'，倒放':''} ${captions[d.caption]}">
      <canvas aria-hidden="true"></canvas>${d.caption===3?'':`<span>${captions[d.caption]}</span>`}</div>`;
  }
  function splice(box,d){
    if(!box||trouble(d))return;
    // 横向精灵条裁出两到五秒，单帧 234×56，放大两倍以内。
    const frames=(d.end-d.start)*6,can=box.querySelector('canvas');
    const ctx=can.getContext('2d');
    can.width=234*frames;can.height=56;
    ctx.imageSmoothingEnabled=false;
    can.style.width=frames*100+'%';
    can.style.setProperty('--film-time',(d.end-d.start)+'s');
    can.style.setProperty('--film-frames',String(frames));
    const temp=document.createElement('canvas');
    for(let j=0;j<frames;j++){
      const time=d.start+(d.reverse?frames-1-j:j)/6;
      draw(temp,d.source,time+(d.source==='side'?3:0));
      ctx.drawImage(temp,11,29,234,56,234*j,0,234,56);
    }
  }
  function markControls(s){
    return `${still()?'<small>动画已暂停</small>':cmd('Freeze',s.pause?'继续播放':'暂停签名')}`;
  }
  function footer(p){
    if(S.guest||Q.hasPaperSig?.()||!S.tasks.cap?.sig||(p.site!=='forum'&&p.id!=='capSeat'))return '';
    const s=state();
    if(!s.solved||trouble(s.sig))return '';
    return `<aside class="cap-own"><small>我的签名档 · 仅本机可见</small>${band(s.sig,s.pause)}
      <div class="choices">${markControls(s)}${a('capSign','换一段')}${cmd('Remove','收起签名')}</div></aside>`;
  }
  function editor(){
    const s=state(),d=s.draft;
    return `<section class="cap-editor" aria-label="小港签名裁片台">
      <div class="cap-source"><b>素材</b>${cmd('Source','侧机','side')}${cmd('Source','正片','front')}${cmd('Reverse','倒着放')}</div>
      <div class="cap-seek">${control('In','起点',d.start,11,'capRange')}<output for="capIn"></output></div>
      <div class="cap-seek">${control('Out','终点',d.end,12,'capRange')}<output for="capOut"></output></div>
      <div class="cap-source"><b>题字</b>${captions.map((t,i)=>cmd('Caption',t||'不加字',i)).join('')}</div>
      <div class="cap-preview"></div>
      <div id="capRange" role="status"></div>
      <div class="choices">${cmd('Save','挂在我的签名档','','primary')}${markControls(s)}${s.sig?cmd('Remove','收起签名'):''}</div>
      ${s.sig?`<p>当前签名留在本机。${cmd('View','到论坛页尾看看','forum','jump')}　${cmd('View','去同桌的小屋','capSeat','jump')}</p>`:''}
    </section>`;
  }
  function updateEditor(){
    const el=paper.querySelector('.cap-editor');
    if(!el)return;
    const s=state(),d=s.draft,problem=trouble(d);
    for(const btn of el.querySelectorAll('[data-act="capSource"],[data-act="capReverse"],[data-act="capCaption"]')){
      btn.setAttribute('aria-pressed',String(btn.dataset.act==='capSource'?d.source===btn.dataset.val:
        btn.dataset.act==='capReverse'?d.reverse:d.caption===+btn.dataset.val));
    }
    for(const [id,duration] of [['capIn',d.start],['capOut',d.end]]){
      const bar=$(id);
      bar.value=duration;bar.setAttribute('aria-valuetext',duration+' 秒');
      bar.nextElementSibling.textContent=stamp(duration);
      bar.setAttribute('aria-invalid',String(!!problem));
    }
    const box=el.querySelector('.cap-preview');
    box.innerHTML=problem?'<div class="cap-blank">空片框</div>':band(d,s.pause);
    if(!problem)splice(box.firstElementChild,d);
    $('capRange').textContent=problem||`成条 ${d.end-d.start} 秒　·　468 × 112　·　仅在自己的电脑上看`;
  }
  function blocked(){
    if(Q.compactReading())return `<div class="cap-note"><b>从哪一格开剪？</b><p>先对齐两台放映机，把黑场的缘由回信告诉师傅。</p>${a('capDesk','去核片头','primary')}　${a('capNight','听现场的人讲')}</div>`;
    return `<div class="cap-note"><b>尺子上还没定好起头那一格。</b><p>要翻到纸背，先在放映室把两台机子对上，再回信告诉师傅黑场的缘由。</p>${a('capDesk','去核片头','primary')}　${a('capNight','听听现场的人怎么讲')}</div>`;
  }
  function block(r){
    if(S.guest&&['capDesk','capCut','capSign','capStrip'].includes(r.id))return '<div class="cap-note">正片公开放映。校对用的两卷小样在值班电脑上。</div>';
    switch(r.id){
      case 'capStrip':return filmstrip();
      case 'capDesk':return reel('desk');
      case 'capCut':return S.tasks.cap?.solved?reel('outtake'):blocked();
      case 'capSign':return S.tasks.cap?.solved?editor():blocked();
      case 'capNight-10':
        return S.tasks.cap?.solved?'<div class="cap-note">师傅回条　「那把扇子留给我，下回能不能让我也来打一板？」</div>':'';
    }
    return '';
  }
  function hydrate(el){
    for(const c of el.querySelectorAll('[data-cap-print]'))draw(c,'side',+c.dataset.capPrint);
    if(el.querySelector('.cap-contact')){
      prints();
    }
    const unit=el.querySelector('.cap-projector');
    if(unit)ready(unit);
    if(el.querySelector('.cap-editor')){
      for(const [field,key] of [['capIn','start'],['capOut','end']]){
        const bar=$(field);
        bar.oninput=()=>{state().draft[key]=bar.valueAsNumber;updateEditor();};
        bar.onchange=()=>persist();
      }
      updateEditor();
    }
    const sig=el.querySelector('.cap-own .cap-band');
    if(sig)splice(sig,state().sig);
  }
  function freeze(){
    if(still())return;
    const s=state();
    s.pause=!s.pause;
    for(const el of paper.querySelectorAll('.cap-band'))el.classList.toggle('paused',s.pause);
    for(const btn of paper.querySelectorAll('[data-act="capFreeze"]'))btn.textContent=s.pause?'继续播放':'暂停签名';
  }
  function action(key,val){
    if(!/^cap[A-Z]/.test(key))return false;
    const s=state();
    switch(key){
      case 'capPick':s.pick=clamp(+val,5);prints();break;
      case 'capUse':
        if(!s.aligned)s.start=s.pick;
        go('capDesk');return true;
      case 'capNudge':seek(s.start+Number(val));break;
      case 'capAlign':
        if(s.start!==3){
          $('capReply').textContent=s.start<3?'这时候板子还没合上。再往后推。':'已经响过了，回到黑白两边碰上的时候。';
          break;
        }
        s.aligned=true;s.head=0;
        refresh();
        $('capHead')?.focus();
        notify('片头贴好了。盯紧右边镜身上的那颗星。');
        return true;
      case 'capWalk':seek(reelPos()+Number(val));break;
      case 'capJump':seek(+val);break;
      case 'capPlay':watch();break;
      case 'capAnswer':explain(+val);break;
      case 'capCapture':{
        const from=Math.min(s.cutHead,10);
        s.draft=clean({...s.draft,source:'side',start:from,end:Math.min(from+4,12)});
        go('capSign');return true;
      }
      case 'capSource':s.draft.source=val==='front'?'front':'side';updateEditor();break;
      case 'capReverse':s.draft.reverse=!s.draft.reverse;updateEditor();break;
      case 'capCaption':s.draft.caption=clamp(+val,3);updateEditor();break;
      case 'capFreeze':freeze();break;
      case 'capSave':{
        const problem=trouble(s.draft);
        if(problem){$('capRange').textContent=problem;notify(problem);break;}
        s.sig=clean(s.draft);if(Q.hasPaperSig?.())S.tasks.tgm.tag=-1;refresh();
        paper.querySelector('.cap-editor [data-act="capView"]')?.focus();
        notify('签名挂好了。回到论坛即可看到，原带还在。');return true;
      }
      case 'capView':{
        go(val==='capSeat'?'capSeat':'forum');
        const own=paper.querySelector('.cap-own');
        own?.scrollIntoView({block:'center'});
        own?.querySelector('button')?.focus({preventScroll:true});
        persist();return true;
      }
      case 'capRemove':delete s.sig;refresh();notify('签名收进抽屉了，剪好的范围还在。');return true;
      default:return false;
    }
    persist();return true;
  }
  function leave(){stop();machine=null;}
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing){stop();persist();}});
  document.addEventListener('keydown',e=>{
    if(e.key==='Pause'&&!e.repeat&&!S.hidden&&!dlg.open&&paper.querySelector('.cap-band')){
      e.preventDefault();freeze();persist();
    }
  });
  Q.modules.push({block,tail:footer,hydrate,action,leave});
})();

