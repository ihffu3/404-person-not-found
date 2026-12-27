// 北栈十五周年。旧网页照旧可读，自愿交来的近况只在选中后进入游客版。
(() => {
  'use strict';
  const page=(...args)=>Q.page(...args),say=(...args)=>Q.reply(...args);
  const join=(from,to,text)=>(Q.more[from]??=[]).push([to,text]);
  join('room','reudesk','收三张近况 · 邻里纪念页');
  join('radio','reuonline','晚班热线 · 当年那群人');
  join('raceCert','reutable','两道浅圆印，后来又上过一次银幕');
  join('dv','reutable','看一张没有人脸的合影');
  join('labWind','reusignal','球拍那一声，猜出来了吗？');

  Q.people['小满格']={id:'reufull',ico:'star',sig:'先抬脚，再迈步。别问我是怎么知道的。',online:'开跑前的半小时',
    hobby:'给号码布缝暗袋',friends:['八号橘子','鞋底朝天','照相丁'],avatars:['2011 方格布上的 17','2016 一双长筒靴','2023 三根不同颜色的鞋带']};
  Q.people['八号橘子']={id:'reuorange',ico:'moon',sig:'橘子剥成一长条，见者分一瓣。',
    online:'下午洗完手套再来',hobby:'给容易拿混的东西画蜜橘',friends:['小满格','电波糖','路由表'],
    avatars:['2011 剥到一半的橘子','2018 两个橘皮圈','2023 八瓣花']};
  Q.people['鞋底朝天']={id:'reulace',ico:'folder',sig:'饼干盒下层请勿压重物。',
    online:'旧小屋留存，未填上线时段',hobby:'给旧盒子换内衬',friends:['小满格','图书角'],
    avatars:['2011 一枚铜哨','2014 鞋带打的结','2018 盒盖的小凹坑']};
  for(const [a,b] of [['照相丁','小满格'],['电波糖','八号橘子'],['图书角','鞋底朝天']]){
    const friends=Q.people[a]?.friends;
    if(friends&&!friends.includes(b))friends.push(b);
  }

  page('reufull','home','第一棒先把鞋提好','小满格','2011-08-14 20:36',
    '我要把号码布上的十七剪下来缝在靴口。可那双靴子是借的，针刚穿好线，主人伸手把靴子抽走了。今晚先给枕头缝一个。',{
      skin:'pixel',tags:'铜哨队 第一棒 小满格 17号 南堤 雨靴接力',links:[['raceCert','六只手按不住的一张纸']]});
  say('reufull','八号橘子','2011-08-14 20:45','你们几点睡？别睡到一半你妈喊十七号换人了，你又起来跑。');
  say('reufull','小满格','2014-06-11 07:02','买到一双跟比赛时一样的靴子。十七号在我枕头上睡够三年，今天拆下来缝好，终于可以穿它出门了。');
  say('reufull','小满格','2016-07-22 06:43','体育站拿一箱旧鞋让我给活动配对。每只都往右歪，怀疑这箱里没一只左脚。');
  say('reufull','小满格','2018-05-06 14:02','饼干盒里的纸拿出来了。两个圆印，一个往上沾糖，一个往下漏光，明天拿到放映室给他们看。');
  say('reufull','小满格','2023-08-17 11:07','现在陪小朋友跑，自己最后到。第一个已经转身给我鼓掌，最后一个还在等我给他系扣。');
  say('reufull','咸水阿芳','2023-08-17 14:40','你今天走得快，八号还赖着不肯起，说凳子矮，要多吃一会儿才好站起来。',[['raceMeet','十几年前的三碗面']]);

  page('reuorange','home','08 的零也算一瓣','八号橘子','2011-08-15 16:33',
    '背上的零掉了，剩一个八。有人站老远喊我小满格，我也不知怎么想的，替人家应了一声。晚上回家用橘皮又补了个零。',{
      skin:'lemon',tags:'08号 橘子汽水队 八号橘子 纳凉赛',
      links:[['raceClock','那天大家怎么分的道']]});
  say('reuorange','小满格','2011-08-15 17:09','喊你的那位是我。昨天我还在自己鞋里找你的橘子。');
  say('reuorange','八号橘子','2016-07-23 15:33','在旧物摊给两个搪瓷杯画了橘子。画完才知道这俩杯子就是怕长一样，客人才专程拿来让我分一分的。');
  say('reuorange','八号橘子','2018-05-07 15:21','去拍合影，路上一口气剥了两个不断皮的橘子。皮放桌上，刚好是个胖八字。谁把灯关了？');
  say('reuorange','八号橘子','2023-08-17 12:19','教小孩在每副手套上画一只小橘子，左手闭眼，右手睁眼。半天的工夫已经有三副在对我眨眼。');

  page('reulace','home','两层饼干盒，楼上楼下','鞋底朝天','2011-08-15 17:41',
    '上层收奖状，下层收鞋垫。下层用油纸包了两道，保险起见又包第三道。我妈打开一看，说上层那张也包一下好不好。',{
      skin:'lotus',tags:'饼干盒 铜哨队 鞋垫 第二棒',links:[['raceCert','盒里那张硬纸']]});
  say('reulace','跑掉一只','2011-08-16 08:20','盖子里面还有一块饼干，别让油纸给糊住了。');
  say('reulace','鞋底朝天','2014-11-22 19:06','鞋垫晒过一冬，硬得能当尺子使。我用它沿着格子画了条线，画出来右边宽了一格。');
  say('reulace','鞋底朝天','2016-07-24 09:08','听说电台收盒子响，敲了半天发现能响的那一层给奖状压住了。暂时还舍不得动。');
  say('reulace','鞋底朝天','2018-05-06 13:59','纸取走啦。下层的结我还没拆，活结打成死结，一时半会儿拆不了。');

  page('reusignal','radio','晚风小考 · 桌下是谁在打拍子','电波糖','2016-07-23 20:15',
    '没有乐器的夏天。借一张木桌，请听众带一件能响的东西来。值班本记下三声，啪、嗒、咚。以下是当晚的听写和补记。',{
      tags:'江面电台 猜声音 音效 晚风小考 三声 球拍 旧物 2016',board:'周末点播间',
      detail:'20:16　第一声有一点空心，停了两拍。\n20:18　第二声很轻，有人喊了一句“再扣一遍”。\n20:23　第三声响在桌下，跟着有几颗小东西滚远。'});
  say('reusignal','路由表','2016-07-23 20:19','先声明，打球的姿势我会。你们叫我拿拍子敲水杯，这个不教。');
  say('reusignal','八号橘子','2016-07-23 20:22','第二声像盖子。我在门外等，手里扣着果酱瓶，怎么都对不上。');
  say('reusignal','小满格','2016-07-23 20:26','最后那下谁把灯线踢松了？屋里忽然一黑，我整个人坐进桌肚。');
  say('reusignal','燕尾夹','2016-07-23 20:34','灯没坏。搬桌子的人把插头一起带走了。我手里的话筒还伸在原地。');
  say('reusignal','照相丁','2016-07-23 20:41','盖子是我的。送回来一个胶卷筒，里面比拿去的时候少了五颗豆子。',{id:'reutab'});
  say('reusignal','电波糖','2016-07-23 21:06','第一声是红拍子拍空靴筒，第二声是扣盖。第三声我到现在没听明白，你们谁看见了？',{id:'reupat'});
  say('reusignal','小满格','2016-07-24 06:50','我想拿靴子接漏下来的豆子，靴底碰到桌底，咚。接到三颗，另外两颗你们往暖瓶底下找找。',{id:'reuthud'});
  say('reusignal','八号橘子','2018-05-07 20:15','这几样东西凑齐了可以拍合影。今天那张又添了一条橘子皮。',[['reutable','放映室那张桌上合影']]);

  page('reutable','dv','拍一张不用站队的合影','阿卷的同桌','2018-05-07 17:06',
    '人总到不齐，把每个人带来的东西放在桌上。相机里剩三格，第一格有人手指伸进来，第二格有人笑弯了桌布。第三格，终于没动。',{
      tags:'三格合影 旧物 胶卷 布景 接力 逆光社 2018',
      detail:'桌布下垫了两本杂志，让木桌不再摇。奖状只借来量了两道圆印的距离，收进饼干盒就送还。窗玻璃反光的部分，拿硬纸板挡住。',links:[['reusignal','桌下那一声的旧听写'],['raceCert','谁在纸面压了两个圈']]});
  say('reutable','小满格','2018-05-07 17:12','手指是我的。那张布把靴筒压变形了，忍不住去提了提。');
  say('reutable','八号橘子','2018-05-07 17:24','第二格归我。谁把一整卷橘子皮往我兜里塞，我哪忍得住。');
  say('reutable','照相丁','2018-05-07 17:47','两道印量出来一样大吗？我的豆子筒比胶卷筒稍微矮一点，底应该一样。');
  say('reutable','阿卷的同桌','2018-05-07 18:01','差一毫米。矮筒压住右下角，卷边那里多了一道影子。');
  say('reutable','电波糖','2018-06-02 22:18','在电台桌上贴一张行吗？以后调机器的人看见那个红色小拨杆，就知道手往哪边推。',[['hutwaves','今夜最后一回交班']]);
  say('reutable','路由表','2018-06-03 06:24','只要别拿拍面当拨杆的箭头就行。那只拍子的柄是反着粘的。');
  say('reutable','阿卷的同桌','2023-08-17 13:14','纸样留在电台。想再摆一桌子的，先问物件的主人，今年愿意来就带件新的。');

  page('reuonline','radio','当年那群人，现在还有几个在线','路由表','2023-08-17 13:30',
    '机房的联机名单我抄了半页。头一行就有两个三号机，图标都亮着。走近一点，原来是两张旧截图。要不再摆一桌？我带拍子。',{
      tags:'十五周年 周年纪念 三格纪念页 当年那群人 老同学 老网友 网友聚会 在缐 在线 还在 联系',
      links:[['reutable','上次合影怎么拍的'],['labWind','三号机旁边的旧纸条']]});
  say('reuonline','三号机','2023-08-17 13:42','那时借我机器的人都叫三号机。一回我还收过一封信，问我借走的拖把什么时候还。');
  say('reuonline','八号橘子','2023-08-17 14:04','今年我来。带一只不怕拿混的手套，可以在桌上摆个八。');
  say('reuonline','跑掉一只','2023-08-17 14:13','合影让鞋主人自己挑。上回一共三只右脚出镜。');
  say('reuonline','值班员小汪','2023-08-17 14:31','请大家自己填近况，挑一件想印的东西，签好同意的小格。旧名册上划过勾的不用抄。');
  say('reuonline','照相丁','2023-08-17 15:22','给我留一个小地方。东西不占地，筒口朝上就行。');
  say('reuonline','值班员小汪','2023-08-17 18:11','信箱里有五张愿意登的。做成三格，隔几天换个摆法。号码布翻面，手写的联系栏留在柜里。',[['reudesk','去资料室摆三格'],['reuwall','看已经贴出来的那页']]);

  page('reudesk','room','三格纪念页 · 收件桌','值班员小汪','2023-08-17 15:40',
    '这回用小物件合影。屋主自己写一句近况，勾选同意刊登，三格只排物件、网名和那一句。缺了附签的先放着，咱们等够三格再贴。',{
      board:'周年活动',tags:'周年纪念 三格纪念页 三格纪念册 三格记念页 纪念册 自愿公开 近况 合影 选三人 在线',
      links:[['reuonline','谁提议再摆一次桌子'],['reutable','去逆光社看老构图']]});
  // 交来的原卡在校对席可查。上墙只取本人同意摆出的三项，不从头像或旧帖补全。
  const cards=[
    ['小满格','十七号靴','现在我在起点给孩子们系鞋带，最小的那个已经会反过来给我系了。','15:47','reufull'],
    ['八号橘子','橘子手套','我给左右手画了两种表情，一拍掌，两只眼睛就合上了。','15:55','reuorange'],
    ['照相丁','豆子筒','冲印架换成招牌架。胶卷筒拿来存豆子，摇一摇，学生就知道该下课了。','16:08','hutding'],
    ['电波糖','小收音机','回来替一晚班。旧拨杆硌手，那张桌上合影还贴在机器上。','17:36','hutwaves'],
    ['路由表','红球拍','旧机房里教人发球。今天有个孩子把球抛得老高，问我天花板算不算出界。','17:51','labWind']
  ];
  cards.forEach(([name,item,note,time,source],i)=>say('reudesk',name,'2023-08-17 '+time,note,{
    id:'reucard'+i,visibility:'desk',grant:'three',tags:'本人交卡 同意公开 '+item,links:[[source,'翻翻我过去写过的东西']]
  }));
  say('reudesk','值班员小汪','2023-08-17 18:05','旧展柜里那只饼干盒没有今年的附签，纸上两圈浅印留给老放映单就好。我们等主人自己来。');
  page('reuwall','room','北栈十五周年 · 同桌三格','阿卷的同桌','2023-08-17 18:08',
    '小东西也能认人。翻开第一格，后面两位往中间靠一靠。快门一响，桌子底下又滚过来一颗豆子。',{
      tags:'周年纪念册 三格纪念页 纪念墙 旧友 同桌 近况 回访 合影',
      links:[['reuonline','回到电台的那声招呼'],['reusignal','那几颗豆子从哪儿来']]});
  say('reuwall','值班员小汪','2023-08-17 18:10','不用数有几盏灯亮着。谁添了一句新话，就是谁回来看过了。');


  // 物件照都是 112×74 的原生像素格，旧底片只借桌面，不借别人的姓名或头像。
  const names=['十七号雨靴','画着橘子的左右手套','撒了几粒豆子的胶卷筒','带红拨杆的收音机','一只红球拍和白球','没有本次附签的饼干盒'];
  function draw(c,n){
    const {ctx,box,dot,poly,line,pt,grad,glow}=art(c,112,74);
    const dark='#25203e',cream='#fff1b5',pearl='#fff9df',red='#d94d4d';
    const palettes=[['#88bfb5','#79aca8','#558485'],['#de9180','#ca7476','#a25969'],['#ddba7a','#d4a262','#ab7661'],
      ['#9b93cd','#777eb7','#565991'],['#89b8d2','#7aa1c4','#5478a1'],['#c7bfb0','#a8a6a0','#84838a']];
    const [lit,middle,shade]=palettes[n];
    const ink=(word,x,y,size,col)=>{
      ctx.textAlign='center';ctx.font='bold '+size+'px Consolas,monospace';ctx.fillStyle=col;ctx.fillText(word,x,y);
    };
    grad(0,74,lit,middle,shade);
    for(let i=0;i<4;i++){
      const y=6+i*20;
      box(0,y,112,1,shade);box(0,y+1,112,1,lit);
      for(let k=0;k<10;k++)box((i*17+k*37)%110,y+4+(k*11)%14,3+k%8,1,k%3===0?lit:shade+'5f');
    }
    for(let x=0;x<125;x+=34)poly('#fff5c325',[x,0,x+14,0,x-21,74,x-35,74]);
    // 靴口的号布是后来缝的，旧赛靴当年已归还。
    if(n===0){
      dot(58,61,36,6,'#45536a');
      poly(dark,[24,10,66,10,65,42,79,44,88,50,89,59,82,64,28,64,28,57,33,43]);
      poly('#24566a',[28,14,63,14,62,43,77,47,84,51,86,57,30,57,36,43]);
      poly('#367d80',[28,14,40,14,42,46,35,54,32,54,37,43]);
      box(28,58,58,2,'#ffae64');box(31,60,51,1,'#ab5c41');
      for(let x=30;x<84;x+=7)box(x,62,3,2,'#8c714f');
      box(23,8,45,11,dark);box(25,10,41,7,'#db8746');box(26,10,40,2,'#ffe28b');box(25,15,41,2,'#ab5243');
      box(36,23,23,17,dark);box(37,24,21,15,cream);ink('17',47,36,12,'#863b38');
      box(32,22,2,14,'#86d8c8');box(65,48,9,2,'#82be9e');box(78,50,4,2,'#bfd3b2');
      for(let [y,x] of [[32,19],[41,15],[46,24]]){
        dot(x,y,2,2,'#467497');box(x,y,1,1,pearl);
      }
    }else if(n===1){
      dot(55,60,42,6,'#8c4c54');
      function mitt(x,y,dir){
        const B=(u,v,w,h,k)=>box(x+(dir<0?30-u-w:u),y+v,w,h,k);
        const O=(u,v,r,k)=>dot(x+(dir<0?29-u:u),y+v,r,r,k);
        for(let j=0;j<4;j++){
          const h=[10,15,18,14][j];
          B(3+j*6,16-h,7,h+9,dark);B(4+j*6,18-h,4,h+6,cream);
        }
        B(2,14,27,28,dark);B(4,15,23,25,cream);B(5,34,22,6,'#f3c77e');
        B(25,19,11,12,dark);B(28,14,8,9,dark);B(25,21,9,8,cream);B(30,16,4,9,cream);
        B(4,40,23,8,dark);B(6,41,19,5,'#f28641');
        for(let k=0;k<5;k++)B(7+k*4,41,1,5,'#aa4850');
        O(15,25,8,'#ad4637');O(15,24,7,'#fe9333');
        B(10,15,7,2,'#4c7636');B(15,13,3,4,'#305547');B(10,20,2,2,cream);
        if(dir===1){B(11,23,2,3,dark);B(18,23,2,3,dark)}
        else {B(10,24,4,1,dark);B(18,24,4,1,dark)}
        B(14,28,3,1,'#8c3641');
      }
      mitt(15,13,1);mitt(67,11,-1);
    }else if(n===2){
      dot(55,61,36,6,'#91514d');
      box(27,18,39,39,dark);dot(46,55,19,6,dark);
      box(30,19,32,36,'#4d4a66');dot(46,54,16,4,'#56536f');box(33,22,3,33,'#9792a4');
      box(29,29,35,21,'#ea8f41');box(30,31,34,2,cream);box(30,46,34,2,'#ae4837');
      ink('36',46,44,12,dark);dot(46,18,20,7,dark);dot(46,18,17,5,'#a5a8b3');dot(46,19,15,4,dark);
      dot(81,42,16,10,dark);dot(81,40,16,9,'#49465e');dot(81,39,14,8,'#837887');dot(81,39,11,5,'#444157');
      for(const [x,y] of [[41,18],[52,20],[73,62],[91,55],[63,58],[20,49],[13,58]]){
        dot(x,y,4,3,'#652741');dot(x-1,y-1,3,2,'#ad4945');box(x-2,y-2,2,1,'#ffbc76');
      }
    }else if(n===3){
      line(31,23,86,4,dark,2);line(32,23,86,4,'#f4c6c0');dot(86,4,2,2,dark);
      dot(54,62,42,5,'#4a4868');box(16,20,79,43,dark);box(18,22,75,38,'#cf634a');
      box(18,22,75,2,'#ffb062');box(21,26,69,30,dark);box(23,28,28,26,'#6c4257');
      for(let x=24;x<=49;x+=4)for(let y=30;y<53;y+=4)box(x,y,2,2,dark);
      box(54,29,33,11,cream);for(let x=56;x<87;x+=3)box(x,30,1,x%2?4:6,'#895946');
      box(72,28,2,13,red);box(56,44,17,7,'#814052');box(58,46,12,2,red);
      dot(80,48,6,6,'#be8870');dot(79,47,5,5,cream);box(78,42,1,5,dark);
      box(23,16,10,5,dark);box(24,17,8,2,cream);
      glow(73,33,18,'#ffd36651');
    }else if(n===4){
      dot(56,62,38,5,'#4b5579');
      line(55,36,81,59,dark,9);line(55,36,81,59,'#9c5348',6);line(57,36,83,59,cream,2);
      dot(42,32,23,23,dark);dot(42,32,21,21,'#ffc479');dot(42,31,21,20,'#8d2a48');dot(42,29,20,19,'#d74448');
      for(let y=18;y<41;y+=4)for(let x=29;x<57;x+=4)pt(x,y,'#a63845');
      box(29,16,11,2,'#fc8262');box(26,19,5,2,'#fc8262');
      dot(83,31,11,5,'#495681');dot(82,25,10,10,dark);dot(82,25,9,9,'#ffcf81');
      dot(81,23,7,7,'#fff2be');box(78,18,4,2,pearl);
    }else{
      dot(55,58,41,7,'#686276');box(21,21,70,39,dark);box(23,23,66,35,'#647980');
      box(23,34,66,4,'#dfc593');box(23,53,66,2,'#dfc593');box(17,15,78,16,dark);
      box(19,17,74,11,'#a6a9a0');box(19,23,74,4,'#7a6762');box(46,29,21,22,'#e9dbb6');
      ink('?',56,47,16,dark);
    }
  }

  // 一组物件一次回帖。顺序改变封面，重新摆同三件不重复发帖。
  const letters={
    '012':[2,'你们俩手套一压、靴子一靠，终于把那张纸按平了。我那两只筒，这回都能装豆子。'],
    '013':[1,'电台的指针停在八和十七之间。小满格说一人报一半，我报“预备”，他只顾提靴子，忘了喊“跑”。'],
    '014':[4,'球钻进十七号的靴筒，伸手去捞，橘子手套带上来三颗。明天教孩子们这么收球。'],
    '023':[0,'那天我接住的三颗豆子，原来在丁叔的筒里等了七年。电台听写本第三行，这下可以给我画个勾了。'],
    '024':[2,'把胶卷筒摆在靴沿上，路由表一球就把盖子打掉了。小满格说他等这个开不了的筒等了一上午。'],
    '034':[3,'借我这个阵容播报天气吧。拍子敲靴筒是雷，球在桌面上弹到不动，就是阵雨转晴。'],
    '123':[1,'把丁叔的筒塞到旧收音机底下，旋钮不打晃了。左手那只眨眼的橘子手套，归今天的值班员。'],
    '124':[2,'刚教会小孩用球拍托豆子，八号就送来一双手套，叫他们自己接。还好我没把筒里的全倒出来。'],
    '134':[4,'电台一报整点，两个孩子戴着八号的手套比划了一局哑球。我拿球拍走过去，他俩说我这道具太响。'],
    '234':[3,'值班台上还差一件东西。把拍子竖在胶卷筒旁边，对了，就是旧照片上那根指着红拨杆的箭头。']
  };
  const item=n=>`<canvas width="112" height="74" data-reu="${n}" role="img" aria-label="${names[n]}"></canvas>`;
  const identity=order=>[...order].sort((a,b)=>a-b).join('');
  const valid=n=>Number.isInteger(n)&&n>=0&&n<cards.length&&Q.records['reucard'+n]?.author===cards[n][0]&&Q.records['reucard'+n]?.grant==='three';
  function good(list,full=false){
    return Array.isArray(list)&&list.length<=3&&(!full||list.length===3)&&list.every(valid)&&new Set(list).size===list.length;
  }
  function read(){
    const old=S.tasks.reu;
    const published=good(old?.published,true)?old.published.slice():[];
    const pick=good(old?.pick)?old.pick.slice():published.slice();
    const history=Array.isArray(old?.history)?old.history.filter(p=>good(p,true)).slice(0,10):[];
    return {pick,published,done:published.length===3,history,preview:old?.preview===true&&pick.length===3,
      notice:typeof old?.notice==='string'?old.notice.slice(0,130):'',confirm:old?.confirm===true&&published.length===3};
  }
  function trio(order,edit=false){
    const slots=[0,1,2].map(i=>{
      const n=order[i],card=cards[n],name=card?.[0];
      return `<div class="reuCell${card?'':' reuBlank'}">
        <div class="reuNo">${i===0?'01　封面':i===1?'02　中格':'03　末格'}</div>
        ${card?item(n)+'<b>'+name+'</b>'+ (edit?b('reudrop','取下',n,'reuDrop','aria-label="取下'+name+'的卡片"'):'<div>'+card[2]+'</div>'):'<span>待放</span>'}
      </div>`;
    });
    return '<div class="reuStrip'+(edit?' reuEdit':'')+'">'+slots.join('')+'</div>';
  }
  const captions=['谁给谁系鞋带？','手套一合，两眼就闭上','一摇胶卷筒就下课','代一晚班，旧照还在','天花板算出界吗？'];
  function sourceCard(n,s){
    const card=cards[n],pos=s.pick.indexOf(n);
    const label=pos>=0?'已放第 '+(pos+1)+' 格 · 取下':'选这张';
    return `<div class="reuCard${pos>=0?' chosen':''}"><div class="reuHead">${item(n)}<div><b>${card[0]}</b><small>${card[1]}</small></div></div>
      <details class="reuLine" data-expand="reu/card/${n}" ${here().open?.includes('reu/card/'+n)?'open':''}>
        <summary>${captions[n]}</summary>${card[2]}</details>
      <div class="reuBottom">${b('reupick',label,n,'tool','aria-label="'+card[0]+'，'+label+'" aria-pressed="'+(pos>=0)+'"')}${a('reucard'+n,'原卡')}</div></div>`;
  }
  function stamp(s){
    if(!s.notice)return '';
    return '<div class="reuNotice" role="status">'+esc(s.notice)+'</div>';
  }
  function desk(s){
    if(S.guest)return '<div class="reuInfo">收件桌只展示征集办法。'+a('reuwall','去看同桌三格')+'</div>';
    if(s.confirm)return `<div class="reuInfo" tabindex="-1">撤下后，游客就看不到这三张卡和对应回帖了。你在收件桌排过的顺序会保留。
      <div class="reuButtons">${b('reucancel','先留着')}${b('reutake','确认撤下','','primary')}</div></div>`;
    if(s.preview)return `<section class="reuDesk" tabindex="-1">
      <div class="reuHeadline"><b>同桌三格　／　上墙前看一眼</b><span>北栈 · 2023</span></div>
      ${trio(s.pick)}
      <div class="reuFine">只在这台电脑的栖川旧站刊登。换页后，游客只看得到新选的三格。纸卡、联系栏和未选的近况不随页展出。</div>
      ${stamp(s)}
      <div class="reuButtons">${b('reuedit','回去调顺序')}${b('reupost',s.done?'换成这一页':'贴到纪念墙','','primary')}</div></section>`;
    const last=s.history.filter(v=>!s.done||identity(v)!==identity(s.published));
    return `<section class="reuDesk" tabindex="-1">
      <div class="reuHeadline"><b>${s.done&&identity(s.pick)===identity(s.published)?'已上墙':'挑三张近况'}　·　${s.pick.length} / 3</b><span>第一格作封面</span></div>
      ${trio(s.pick,true)}
      <div class="reuButtons">${s.pick.length>=2?b('reuswap','换 1 和 2',0):''}${s.pick.length===3?b('reuswap','换 2 和 3',1):''}
        ${b('reupreview','看三格校样','',s.pick.length===3?'primary':'jump')}${s.done?a('reuwall','看上墙版'):''}</div>
      ${stamp(s)}
      <div class="reuFine">五张亲签卡 · 点标题读近况</div>
      <div class="reuBox">${cards.map((_,i)=>sourceCard(i,s)).join('')}
        <div class="reuCard reuHold"><div class="reuHead">${item(5)}<div><b>旧展柜</b><small>饼干盒</small></div></div>
          <div class="reuLine">盒盖上还有旧标签。今年的近况单空着。</div>
          <div class="reuBottom">${b('reurequest','能用旧标签吗？')}</div></div></div>
      ${s.done?'<div class="reuButtons">'+b('reurestore','恢复上墙顺序')+b('reuask','撤下本机页面')+'</div>':''}
      ${last.length?'<details class="reuHistory"><summary>以前摆过的组合（只在收件桌可见）</summary>'+
        s.history.map((v,i)=>s.done&&identity(v)===identity(s.published)?'':b('reuhistory',v.map(n=>cards[n][0]).join(' / '),i)).join('')+'</details>':''}
    </section>`;
  }
  function wall(s){
    const readOnly=S.guest||here().reuView===true;
    if(!s.done)return '<div class="reuInfo">绳子牵好了，三只木夹子还空着。'+(readOnly?'':a('reudesk','去收件桌选三张'))+'</div>';
    const [who,letter]=letters[identity(s.published)];
    return `<section class="reuWall">
      <div class="reuHeadline"><b>同桌三格　／　夏末的物件</b><span>本机纪念墙</span></div>
      ${trio(s.published)}
      <div class="reuLetter"><b>${cards[who][0]}　·　回来看了一眼</b><div>${letter}</div></div>
      <div class="reuButtons">${readOnly?'<small>游客版　·　只读</small>':a('reudesk','再排一次')+b('reuvisitor','换游客视角')}
        ${!S.guest&&readOnly?b('reureturn','回到我的纪念墙'):''}</div>
    </section>`;
  }
  function echo(s,id){
    if(!s.done)return '';
    const lead=s.published[0],present=s.published;
    if(id==='raceCert'&&!present.includes(0)&&!present.includes(1))return '';
    if(id==='labWind'&&!present.includes(4))return '';
    const caption=id==='raceCert'?'老奖状旁多了一张新合影。':id==='labWind'?'那支红球拍又露面了。':'今年那张合影也摆好了。';
    return '<div class="reuEcho">'+item(lead)+'<div><b>'+caption+'</b><br>'+a('reuwall','从'+cards[lead][0]+'那一格看起')+'</div></div>';
  }
  function sounds(){
    const cues=[[4,'啪','20:16','reupat'],[2,'嗒','20:18','reutab'],[0,'咚','20:23','reuthud']];
    return '<div class="reuSounds"><div>听写索引　·　点物件，翻当年的补记</div><div>'+
      cues.map(([n,sound,time,id])=>'<button type="button" data-go="'+id+'">'+item(n)+'<span>'+sound+'　'+time+'</span></button>').join('')+'</div></div>';
  }
  function edit(key,val,s){
    const n=+val;
    switch(key){
      case 'reurequest':return '盒子可以借展，旧标签不能替主人签近况。还没收到新卡，先别把它放上去。';
      case 'reupick':
      case 'reudrop':
        if(!valid(n))return '这张卡没有本人同意刊登的附签。';
        if(s.pick.includes(n)){s.pick=s.pick.filter(x=>x!==n);return cards[n][0]+'的卡放回原袋了。'}
        if(key==='reudrop')return '';
        if(s.pick.length===3)return '三格已经夹满了。点一下想换回去的卡，腾个地方。';
        s.pick.push(n);return cards[n][0]+'已放进第 '+s.pick.length+' 格。';
      case 'reuswap':
        if((n===0||n===1)&&s.pick.length>n+1){
          [s.pick[n],s.pick[n+1]]=[s.pick[n+1],s.pick[n]];
          return '从封面起　'+s.pick.map(i=>cards[i][0]).join('、')+'。';
        }
        return '';
      case 'reupreview':
        if(!good(s.pick,true))return '还空着 '+(3-s.pick.length)+' 格。每人只用一张本人交来的卡。';
        s.preview=true;return '';
      case 'reuedit':s.preview=false;return '';
      case 'reurestore':
        if(s.done)s.pick=s.published.slice();
        return '已按正在展出的次序放好。';
      case 'reuhistory':
        if(good(s.history[n],true))s.pick=s.history[n].slice();
        return '已放回收件桌。换到墙上之前，游客看到的页面照旧。';
      case 'reuask':s.confirm=s.done;return '';
      case 'reucancel':s.confirm=false;return '';
      case 'reutake':
        if(!s.confirm)return '';
        s.published=[];s.done=false;s.confirm=false;return '纪念墙已经留空。排样还在。';
      default:return '';
    }
  }
  Q.modules.push({
    block(r){
      if(r.id==='reudesk')return desk(read());
      if(r.id==='reuwall')return wall(read());
      if(r.id==='reuonline')return '<div class="reuButtons">'+a('reusignal','听写本里的三声')+a('reuwall','看纪念墙')+(S.guest?'':a('reudesk','排一张三格合影'))+'</div>';
      if(r.grant==='three'&&!S.guest){
        const i=cards.findIndex(card=>card[0]===r.author);
        if(i>=0)return '<div class="reuSigned"><b>本人同意</b>　'+esc(cards[i][1])+'、网名和这一句，可放在本机纪念页。'+b('reutop','回排样桌')+'</div>';
      }
      if(r.id==='reusignal')return sounds()+echo(read(),r.id);
      if(['raceCert','labWind','reutable'].includes(r.id))return echo(read(),r.id);
    },
    hydrate(el){
      for(const c of el.querySelectorAll('canvas[data-reu]'))draw(c,+c.dataset.reu);
    },
    action(key,val){
      if(!key.startsWith('reu'))return false;
      if(S.guest)return true;
      if(here().id==='reuwall'){
        if(key==='reuvisitor'||key==='reureturn'){
          here().reuView=key==='reuvisitor';refresh();
        }
        return true;
      }
      if(here().id!=='reudesk')return true;
      const s=read();
      if(key==='reutop'){
        paper.scrollTop=0;paper.querySelector('.reuDesk')?.focus({preventScroll:true});persist();return true;
      }
      if(key==='reupost'){
        if(!s.preview||!good(s.pick,true))return true;
        s.published=s.pick.slice();s.done=true;s.preview=false;s.notice='';
        s.history=[s.published.slice(),...s.history.filter(h=>identity(h)!==identity(s.published))].slice(0,10);
        S.tasks.reu=s;persist();go('reuwall');
        notify('三只夹子扣好了。有人给这组合影回了话。');return true;
      }
      s.notice=edit(key,val,s);
      S.tasks.reu=s;refresh();
      if(s.notice)notify(s.notice);
      if(['reupreview','reuedit','reuhistory','reurestore','reuask','reutake','reucancel'].includes(key)){
        const panel=paper.querySelector('.reuDesk,.reuInfo');
        panel?.focus({preventScroll:true});panel?.scrollIntoView({block:'start'});persist();
      }else if(key==='reudrop'){
        (paper.querySelector('[data-act=reudrop]')||paper.querySelector('[data-act=reupreview]'))?.focus({preventScroll:true});
      }
      return true;
    }
  });
})();
