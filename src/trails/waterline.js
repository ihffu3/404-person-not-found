// 江面电台。手写节目表里的一面水位，一面放映用的十秒声音。
// 无人声轨，文字与刻度独立可读。只有甲片的公用钟声通过 Q.audio 播出。
(() => {
 'use strict';
 const page=(...v)=>Q.page(...v),say=(...v)=>Q.reply(...v);
 Q.people['黑水尺']={id:'spnRail',ico:'ship',online:'读完下半夜那次水位',hobby:'攒量衣服的软尺，过桥一定走外边',sig:'你看的是水面，别看倒影。',friends:['电波糖','船票打个洞','卷边地图','糖纸船'],avatars:['2007 墙上一把折尺','2009 铁栏杆上的水痕','2014 一只白搪瓷杯','2021 小数点撑伞']};
 Q.people['糖纸船']={id:'spnFold',ico:'fish',online:'晚潮短讯快报完时',hobby:'折纸船、在节目单背面写字谜',sig:'抽屉里哪包最瘪，先吃哪包。',friends:['电波糖','黑水尺','燕尾夹','小满杯'],avatars:['2009 蓝薄荷方糖','2014 冒泡的折纸船','2018 浅蓝波纹纸','2023 舷窗里一颗星']};

 page('spnRail','home','窗框上画了好多斜杠，谁家的小孩','黑水尺','2007-06-04 06:45',
  '我外甥女放学顺道来，量完个子在我家门框上刻一杠。今早告诉她桥下也有一把，专门量江水有多高。她问我，到了冬天它怎么会往小了长。',
  {skin:'sea',tags:'量身高 水尺 桥墩 水位 观测'} );
 say('spnRail','卷边地图','2007-06-04 07:49','冬天都去量赤脚的，夏天穿双拖鞋。');
 say('spnRail','黑水尺','2007-06-04 08:22','她真信了。我屋里找不到拖鞋了。');
 say('spnRail','电波糖','2009-07-10 20:25','白瓷片换上去了吗？上月坐船过去，有块歪歪的。');
 say('spnRail','黑水尺','2009-07-11 05:11','好了。最底下那排一直没露头，师傅急得拿茶缸往外舀。');
 say('spnRail','黑水尺','2014-03-08 22:11','借我一只大口杯。小丫头要参加读数比赛，说先拿杯子量，熟了再换澡盆。');
 say('spnRail','黑水尺','2021-06-03 16:02','老门框拆了。她把划过线的木条还是按原来的方向靠在书架旁边。一猫窜过去，小的那头给她添了两道。');
 say('spnRail','糖纸船','2021-06-03 21:41','你让我写个年份的？得看照片，照片里它那会儿有没有胡子。');
 say('spnRail','黑水尺','2023-08-16 22:04','北栈牌子还在。前些天沿江过去，站在旧栏杆边，隔着两孔桥还看得清那把尺。',[['spnRead','当年一个点写错的事']]);

 page('spnRead','radio','夜航水位，点后那一声请大一点','黑水尺','2007-06-07 22:49',
  '听完今夜的水位跟我小本子上对，有人说高了四十，有人说只涨了四。把小数点后面那个零略过去，桥墩子得长高一截。各位，轻一点也得念。',{tags:'水位 水尺 小数点 报水位 读数 江边广播 气象',links:[['spnRail','我家的水尺']],
   detail:'早班抄手　米以下留两格。两点零四米是两米四厘米，两点四零米是两米四十厘米。\n读数对平静水面。花船经过，等浪头下去，盯着第一条露出水的线。'});
 say('spnRead','船票打个洞','2007-06-07 23:01','我听的一直是点零四。锅里刚倒进去一碗面，滋啦一下，我以为你们先煮上了。');
 say('spnRead','黑水尺','2007-06-07 23:17','改天咱俩换。你听台，我去你家看锅。');
 say('spnRead','九号窗','2008-08-15 22:45','台里送了张小卡，印着一把尺。我拿给后面学播音的小姑娘，她顺手拿去量送料绳。');
 say('spnRead','电波糖','2009-04-19 21:06','昨天有人说我报完后还有抽奖。真要送也只能送一张读数卡。');
 say('spnRead','糖纸船','2014-03-08 22:29','报个名，报名表背面能不能画画？');
 say('spnRead','黑水尺','2014-03-08 23:02','背面画好了两个杯，把水画进去吧。拿了第一记得还我真杯子。');
 say('spnRead','糖纸船','2023-08-17 18:10','我把昨晚的数写在窗上。可千万别擦桌子，布和玻璃碰一下就只剩个点。',[['spnMixer','试播用的十秒钟']]);

 page('spnTen','dv','散场借走的十秒钟，头一格别剪','小半卷','2008-08-21 08:11',
  '昨晚有人问能不能拿开头的江面给社团节放。可以，来借给放映员的那盘。黑下去就完了，后头留白是方便他换东西。钟响两下，别从头就往后拖。',
  {tags:'甲片 放映副本 公开借片 十秒成片 校园 逆光社 开场 黑场 船钟',links:[['show','放映单'],['show-3','换片的那三分钟']]});
 say('spnTen','水塔下','2008-08-21 08:31','昨晚坐近了。从我这儿听，只在喇叭里响过一下，另一声在我自己口袋里。');
 say('spnTen','燕尾夹','2008-08-21 08:43','牛仔外套拉链扣住了你那把钥匙。我听见的是三下。');
 say('spnTen','小半卷','2008-08-21 09:06','把机子旁边的扩音器关掉重听。两下，后一下追得很紧。');
 say('spnTen','小光圈','2008-08-21 09:41','学弟问我为什么下一页是全黑。我说你等，上面过一会儿会打四个字。');
 say('spnTen','卷边地图','2008-08-21 10:39','「请勿吸烟」。礼堂西边墙角的灯箱，我写的，那个勿字缺了一撇。');
 say('spnTen','小光圈','2008-08-21 10:44','你倒让我卖完这个关子呀。');
 say('spnTen','小半卷','2009-08-17 15:29','借放映带还来西门。昨天说送冲印店的，是另外一盒，那卷没有剪过。',[['guest-blue','留言本上夹的蓝纸']] );
 say('spnTen','电波糖','2023-08-17 16:51','今晚播一小段。批过的字在资料室，我只抄了公放那一栏。',[['terms','看委托书']]);

 page('spnParcel','room','冲印店柜底 · 带盒上的两种字','照相丁','2010-01-04 19:21',
  '一张是黑笔写的入柜条，一张是从上联压下来的蓝字。两个袋子一起送来，有一串数字叠在纸边上。先看封套，别把柜号当带号。',
  {publicAt:'2023-08-17 09:16',tags:'柜底 入柜条 移交 归档 原卷 冲印店 复写联 室内杂声 后窗',
   detail:'存件日期　2010-01-04\n黑墨水　室内杂声，三号柜。原封套题「北栈，乙，后窗　08.08.16」。\n蓝复写　去岁八月十六日，社团送存。带头船钟两声。\n资料室附注（2023）　旧条两道折缝，照片省略。2023 年 8 月 17 日入网，复写联的编号录在捐存目录。',links:[['guest-8','那年关柜前写的楼']]});
 say('spnParcel','值班员小汪','2023-08-17 09:20','横过来扫的，仍看不清第三个笔画。我把复写联另起一行，门口站着也读得见。',[['blue','蓝色复写联 · 登记目录']]);
 say('spnParcel','照相丁','2023-08-17 10:05','黑色的三是我写的，柜子漆掉了，我还以为后来人会找不到。');
 say('spnParcel','燕尾夹','2023-08-17 11:02','西门借片簿上有个同样的三。要一并抄不？');
 say('spnParcel','小半卷','2023-08-17 11:27','借片簿管的是拿去礼堂的那卷，数是还回来的日子。我们没把柜底这盘借出去。',[['spnTen','西门借片的规矩']]);
 say('spnParcel','值班员小汪','2023-08-17 12:40','黑字卡片放回柜里，按纸袋找就行。值班的老让我去拿话筒，今天总算拿对了。',[['register','按纸袋翻目录']]);
 say('spnParcel','电波糖','2023-08-17 17:09','来借的是礼堂那一面，拿错就赶不上晚潮了。',[['spnTen-8','借到后留个字']]);

 page('spnFold','home','我报天气，舅舅在桌底下晃杯子','糖纸船','2009-05-30 14:10',
  '上台前先在外婆家练一回。念到“微风”，桌底下冒出一只手，把我面前的水摇出一个大浪。纸船翻得底朝天。轮到“大风”，舅舅上楼收衣服去了。',
  {skin:'lemon',tags:'比赛 天气 舅舅 糖纸 折纸船',links:[['spnRead','夜里听来的题']]});
 say('spnFold','黑水尺','2009-05-30 18:32','你少念了一项。雷。要不我怎么跑那么快？');
 say('spnFold','糖纸船','2009-06-01 17:25','表演完老师要我把小船给她。舅，下回用咖啡糖，里面那层亮光纸多留几张。');
 say('spnFold','小满杯','2014-03-10 09:05','你报的水位把底下人都听饿了。最后一行明明写的是米，你怎么报成碗？');
 say('spnFold','糖纸船','2014-03-10 12:17','底下有个老师举着碗。我拿的稿最后一行连着两个圈，脑子一热，认作两个碗。');
 say('spnFold','糖纸船','2018-06-02 23:19','今晚领回一叠节目表，我又有纸折船了。折完才发现，糖纸上面有笔画。');
 say('spnFold','电波糖','2018-06-03 00:06','千万别把油印稿子拿去泡水。我还得回去对根线。',[['hutwaves-5','那叠纸在这儿领的']]);
 say('spnFold','糖纸船','2021-07-05 18:10','阳台晾的两条小船被风翻过去了。船肚子上的节目名，站在街那头看得可清楚。');
 say('spnFold','黑水尺','2021-07-05 19:45','你外婆看了说，咱家今天晚上十点有戏。让你快点回去架台子。');

 page('spnTag','radio','糖纸贴在哪，手一摸就知道','电波糖','2014-09-03 21:27',
  '节目表新折法。蓝薄荷拧个尖，节目带有窗，扎手的留给报水位那一头。橘子糖压平，背后捏个圆，给戏班和放电影的。摸出来再翻，省得来回拿倒。',
  {tags:'糖纸节目表 停电 盲摸 翻面 标签 台本 水位 薄荷 橘子糖',links:[['spnRead','小数点写大一点']]});
 say('spnTag','燕尾夹','2014-09-03 21:39','让我来，糖给我，纸给你。');
 say('spnTag','电波糖','2014-09-03 21:48','你别咬，扯着两头就开。你昨天交来的那些，怎么张张长了两个圆窟窿。');
 say('spnTag','燕尾夹','2014-09-03 22:57','我试了。夜戏开场了，我在最后一排站了半天，忘了往哪头撕。');
 say('spnTag','修琴佬','2015-01-05 19:52','光靠摸还真认得出来。修琴箱里那根细铜丝割了个小口，一碰蓝的就疼。');
 say('spnTag','电波糖','2015-01-05 20:16','等我回来。我抽屉里有一截干净胶布，明早还得请您来扶一把盖子。');
 say('spnTag','糖纸船','2018-06-03 09:20','怪不得当时手捏着不平。给我一颗橘子味的，我把折过的原样包上。',[['spnFold','领回去叠船了']]);
 say('spnTag','小满杯','2018-06-03 09:55','台里停电那晚我记得你们在柜台翻了半天。后来谁摸对的？',[['spnDark','那一夜的节目表']]);

 page('spnDark','radio','九点十六停电，九点十七有人举了手','小满杯','2015-01-06 22:33',
  '演播室的灯灭了，红字那条倒还在走。导播不准出声，隔着玻璃比手势。有人举着只拳头，一会儿圆一会儿尖。刚从门外进来的给人家猜了十几回拳。',
  {tags:'值机簿 停电 暗房 交班 糖纸 口令 听众来信',links:[['spnTag','两种折法对手指头']]});
 say('spnDark','修琴佬','2015-01-06 22:50','我刚到，手里提着一袋橘子，以为是问我要几个。');
 say('spnDark','小满杯','2015-01-06 23:01','哦，难怪我进屋的时候一人一个。窗台上站着一排剥好的皮。');
 say('spnDark','电波糖','2015-01-07 01:16','应急灯在门上头，你们一群人把门推到贴墙，灯给挡严了。');
 say('spnDark','小满杯','2015-01-07 06:53','早班去收台本。水位稿上沾了一滴橘子汁。这才是全台对了三次小数点的缘故吧？');
 say('spnDark','糖纸船','2018-06-03 10:09','谜底揭晓，导播给你们比的是糖纸。口袋里有一页写着“遇上小满杯，两只手一起比”。');
 say('spnDark','电波糖','2023-08-17 18:12','老规矩救我一次！今晚这两面还没贴好，谁在收音机边上？',[['spnMixer','给我看一眼机子']]);

 page('spnMixer','radio','节目带翻个面，水位去哪儿了','电波糖','2023-08-17 18:09',
  '试播机上两小段，各十秒。一个昨晚录的，一个从旧片拷来。两个糖纸签从机盒上滑下来了，眼下缺胶布。帮我先把它们按住，旧片那面八点钟要用。',
  {tags:'节目带 试播带 电台试播 翻面磁带 双面磁带 磁带 磁带机 翻面 随身听 糖纸 水位 小数点 节目单 试播机 十秒成片 两声钟 双面带 水味 水位播报 翻带 节目代',
   detail:'机房备忘　八月十六日晚潮末次读数，整米后须念两位。转录时标“较上次涨三厘米”。上次为 2.01 米。\n江面十秒　借自放映组，公开播映段。船钟在中间，黑场到头。机内没有原始工作带。',links:[['spnTag','糖纸怎么折'],['spnRead','小数点后面的人'],['spnTen','傍晚借的片子'],['spnParcel','冲印店另有个袋子']]});
 say('spnMixer','黑水尺','2023-08-17 18:11','见水沫子不要急，一个来回，回到红线那里才准。');
 say('spnMixer','糖纸船','2023-08-17 18:14','我舅昨天喝了一大杯水，念到零字，话筒啵地一响。他问我听众听没听出来。');
 say('spnMixer','小半卷','2023-08-17 18:24','送过去那盘在礼堂用过许多次，开头有一点风，先别以为是空白。');
 say('spnMixer','电波糖','2023-08-17 18:30','贴纸有点卷。压上两个饭盒盖，估计能老实到下班。');
 say('spnMixer','糖纸船','2023-08-17 18:36','一开窗多了两种糖味。撕下来的边给我留着，我替你们折艘船。');
 say('spnMixer','电波糖','2023-08-17 18:41','好了，眼睛一闭摸得到。放歌的时候有个小姑娘跑进来，举着一只尖尖的小船，把钟底下那个空隙堵上了。',{id:'spnOnAir',spnNew:true,links:[['schedule','看看压在哪一行']]});
 say('spnFold','糖纸船','2023-08-17 18:43','找着胶带了。粘在袖口，带着它沿江走了半条街。给机子旁的小船做个舷窗。',{id:'spnSail',spnNew:true,links:[['spnOnAir','听说船有了停泊的地方']]});
 for(const [id,to,label] of [
  ['hutwaves-7','spnMixer','要我帮你拽住哪一面？'],['hutwaves-5','spnTag','摸着糖纸翻节目表'],
  ['schedule','spnMixer','开播前 · 试播机'],['guest-8','spnParcel','柜底的入柜条扫出来了'],
  ['show-3','spnTen','社团节能借哪十秒'],['register','spnParcel','手写入柜条'],
  ['spnRead','spnMixer','看看最后一个零'],['spnTen','spnMixer','转录到节目带上'],
  ['spnParcel','spnMixer','另听放映用的那盘'],['spnTag','spnMixer','在节目带上贴糖纸'],
  ['spnFold','spnTag','我想折一只糖纸船'],['spnRail','spnFold','外甥女家练报天气']
 ])(Q.more[id]??=[]).push([to,label]);

 const time=Q.publicClip,steps=[[0,14,28,40,52,64,78,87,100],[0,17,50,58,70,88,100]],faces=['方孔面','月牙面'];
 const papers=['蓝薄荷 · 尖','橘子糖 · 圆'],boatNames=['蓝薄荷','橘子糖','两种都要'];
 const rise='涨了 3 厘米';
 const waterWords=['玻璃轻轻碰了一下。','晚潮抄读，先念桥名。','水尺和红线正好在一处。','播报员　「今晚水位，二点……」','这里轻了一声，只看见一个小圈。','播报员　「……四米。」','播报员　「比上一次，'+rise+'。」','合上水位簿，纸上洇了一小点。','末次读数到此结束。'];
 const messages={
  need:'按「下一处」翻到第二声船钟或报完涨幅。也可以直接展开场记。',
  mix:'这一面只听见钟。蓝薄荷那头得有从桥底下往上看的数。',
  movie:'橘子糖包的是放映画面，遇到水尺，问问谁还攥着另一张纸。',
  wet:'尖角朝外，手一摸就找得着。再校对水位簿的小数。',
  ring:'胶片那一面贴好了。橘色圆角，指肚一滚就认得。',
  high:'这样一来就得涨三十九厘米了。上一班写的是 2.01 米。',
  low:'那是上一班的数。这回'+rise+'。',
  ok:'小数点后那个零帮你圈上了。薄荷糖纸还在吗？',
  labels:'纸签还没贴齐。对两面各看一眼，再把糖纸按上去。',
  digit:'还有个零拿不准。对着方孔面底下的水位簿再看一眼。',
  finish:'八点的节目单排好了，小船替你压住那一行。'
 };
 const safeInt=(n,cap)=>Number.isInteger(n)&&n>=0&&n<=cap?n:0;
 function get(){
  const d=S.tasks.spn||{};
  return {face:safeInt(d.face,1),pos:[0,1].map(i=>safeInt(d.pos?.[i],100)),heard:safeInt(d.heard,3),
   label:safeInt(d.label,3),height:!!d.height,done:!!d.done,boat:safeInt(d.boat,2),msg:Object.hasOwn(messages,d.msg)?d.msg:''}
 }
 const lineAt=(i,t)=>i?time.caption(t/10):waterWords[steps[0].filter(at=>at<=t).length-1];
 const view=(what,alt)=>`<canvas data-spn="${what}" width="336" height="${what==='boat'?68:152}" role="img" aria-label="${esc(alt)}"></canvas>`;
 const C={d:'#181c39',shadow:'#25254a',navy:'#3b507a',sea:'#6bc7d6',bright:'#a9ebe9',chalk:'#fff6ca',pink:'#ed6657',wood:'#a0644e',gold:'#ffbf51'};
 function water(g,x,y,phase){
  const {box,line,dot,poly,grad}=g;
  box(x,y,114,76,'#4b6292');box(x,y+22,114,37,'#678aba');
  dot(x+86,y+15,8,8,C.chalk);dot(x+82,y+12,7,7,'#4b6292');
  for(let i=0;i<14;i++){const h=i*7%13;box(x+i*8,y+41-h,8,18+h,C.shadow);box(x+3+i*8,y+45-h,2,3,i%3?C.gold:C.pink)}
  box(x,y+50,114,26,'#4085a8');
  for(let j=0;j<24;j++)box(x+((j*j*7+phase)%105),y+51+j*7%24,j%6+2,1,j%3?C.sea:C.bright);
  box(x+14,y,30,76,'#2a344d');box(x+17,y,24,76,C.chalk);box(x+19,y,2,76,C.wood);
  for(let i=0;i<15;i++)box(x+21,y+2+5*i,i%5===0?18:8,2,i%5===0?'#2d3c7b':C.wood);
  box(x+17,y+52,24,24,'#2b638cba');box(x+11,y+49,38,2,C.pink);
  line(x+46,y+53,x+60,y+51,C.bright);line(x+1,y+54,x+15,y+51,C.sea);
  for(let j=0;j<2;j++)box(x+76+j*5,y+54+j*3,8,1,C.gold);
  box(x,y+67,114,2,C.d);box(x+65,y+63,4,13,C.d)
 }
 function candy(g,x,y,kind){
  const {box,poly,dot}=g,col=kind?'#ff8440':C.sea,low=kind?'#d14d3a':'#2782ab';
  poly(low,[x-18,y-5,x-7,y-2,x-7,y+4,x-17,y+5,x-15,y]);
  poly(col,[x+18,y-5,x+7,y-2,x+7,y+4,x+17,y+5,x+15,y]);
  dot(x,y,10,7,low);dot(x-1,y-1,9,6,col);
  box(x-5,y-5,7,2,C.chalk);box(x+2,y-2,4,3,C.chalk)
 }
 function sail(c,d){
  const g=art(c,336,68),{box,line,poly,dot,star,grad}=g;
  grad(0,42,'#28234e','#584577','#ad6a8e','#f8bc89');
  dot(265,22,9,9,C.chalk);dot(261,19,8,8,'#4b3c6a');
  for(let i=0;i<23;i++){const x=2+i*17%335;star(x,2+i*i%19,i%2?C.gold:C.bright,1)}
  box(0,40,336,28,C.navy);
  for(let i=0;i<26;i++){const x=13*i,h=i*i*3%13;box(x,36-h,11,5+h,C.shadow);box(x+2,38-h,2,2,C.gold)}
  for(let i=0;i<52;i++)box(i*i*3%333,42+i*11%24,5+i%8,1,[C.sea,'#706cab',C.gold,'#7580bc'][i%4]);
  const blue=d.boat!==1,clr=blue?C.sea:'#ff965b',shade=blue?'#267eae':'#db5144';
  poly(C.d,[120,40,155,40,177,10,201,40,230,40,210,57,136,57]);
  poly(clr,[144,42,176,13,201,42]);poly(C.chalk,[177,14,177,40,199,40]);
  poly(shade,[124,42,226,42,209,55,137,55]);poly(d.boat===2?'#f68a50':clr,[174,47,226,42,208,55,154,55]);
  line(125,42,184,47,C.chalk);line(176,46,226,41,C.chalk);
  dot(183,51,3,3,C.d);dot(183,51,1,1,C.gold);
  box(176,6,1,13,C.d);poly(C.pink,[177,6,190,9,177,12])
 }
 function draw(c,d){
  if(c.dataset.spn==='boat')return sail(c,d);
  const g=art(c,336,152),{ctx,box,dot,line,poly,pt}=g;
  const t=d.pos[d.face],motion=S.quiet||reduce?0:t;
  const txt=(s,x,y,size=11,color=C.chalk)=>{ctx.font='bold '+size+'px Consolas, SimSun';ctx.fillStyle=color;ctx.fillText(s,x,y)};
  box(0,0,336,152,C.d);box(2,2,332,147,'#775d65');box(5,5,326,142,'#343453');
  box(6,6,324,1,'#c69c89');box(9,10,184,130,C.d);box(11,12,180,126,'#636184');
  box(15,16,172,118,'#2d2c50');
  box(19,20,164,108,d.face?'#d97553':'#6bb8c2');box(21,22,160,91,'#f8e8bc');
  box(26,25,150,13,'#efd4a2');txt(faces[d.face]+'    0:'+(t/10).toFixed(1).padStart(4,'0'),35,36,11,C.d);
  box(26,41,150,57,'#9c795e');box(28,43,146,53,C.shadow);box(60,60,82,19,'#15132e');
  for(let i=0;i<2;i++){
   const x=64+i*74,y=69,r=Math.round(12+(i?t:100-t)*.12);
   dot(x,y,25,25,C.d);dot(x,y,r,r,'#925941');dot(x,y,r-3,r-3,'#613744');
   dot(x,y,12,12,C.chalk);dot(x,y,9,9,'#8b858a');
   for(let j=0;j<6;j++){
    const a=Math.PI*j/3+motion*.12;box(x+Math.round(Math.cos(a)*8)-1,y+Math.round(Math.sin(a)*8)-1,3,3,C.chalk)
   }
   dot(x,y,4,4,C.d)
  }
  for(let i=0;i<9;i++)box(84+i*4,64,2,4,i%2?C.navy:C.sea);
  box(83+Math.round(t*.32),61,2,16,C.pink);
  for(const x of [24,178])for(const y of [25,123]){dot(x,y,2,2,C.d);pt(x,y,C.chalk)}
  poly('#484260',[40,128,48,105,155,105,163,128]);box(47,124,109,2,C.d);
  for(const x of [58,75,127,144])dot(x,117,3,3,C.d);
  if(!d.face){box(89,109,24,13,C.d);box(91,111,20,9,'#776c7f')}
  else {dot(100,115,9,9,C.gold);dot(96,112,8,8,'#484260')}
  if(d.label&(1<<d.face))candy(g,149,31,d.face);
  box(199,10,126,130,C.d);box(203,14,118,80,'#99859c');
  if(!d.face)water(g,205,16,motion);else{
   if(t<100)ctx.drawImage(imgSets.old,159,41,114,76,205,16,114,76);
   else box(205,16,114,76,'#121326');
   if(t>=88&&t<100)box(205,16,114,76,'rgba(17,15,43,'+(t-88)/12+')');
   if((t>=50&&t<=53)||(t>=58&&t<=61)){
    line(220,24,211,29,C.chalk,2);line(218,19,210,19,C.chalk,2);line(302,29,311,33,C.chalk,2);line(301,19,311,19,C.chalk,2)
   }
  }
  txt('00:'+(t/10).toFixed(1).padStart(4,'0'),212,108,12,C.sea);
  txt(d.face?'REEL':'TIDE',274,108,12,C.gold);
  for(let j=0;j<24;j++){
   const hot=t>=50&&t<54||t>=58&&t<62;
   const n=motion>=100?0:hot&&d.face?23:4+Math.round(6*Math.abs(Math.cos(motion*.9)));
   box(205+j*5,115,3,13,j<n?j>18?C.pink:C.gold:'#423452')
  }
  for(let i=0;i<25;i++)box(205+5*i,130,1,i%5===0?5:2,'#ae8894')
 }
 const vkey=(name,text,value='',on)=>b('spn'+name,text,value,'spnKey',on==null?'':'aria-pressed="'+on+'"');
 function boat(d){
  return `<div class="spnBoat">${view('boat',boatNames[d.boat]+' · 节目表上压着一条糖纸小船。')}
   <div class="spnRow"><b>20:00　江面十秒</b><span>糖纸船　·　${boatNames[d.boat]}</span></div>
   ${S.guest?'':`<div class="spnRow">${boatNames.map((name,i)=>vkey('Paper',name,i,d.boat===i)).join('')}</div>`}</div>`
 }
 function instruction(d){
  if(d.done)return messages.finish;
  if(d.label===3)return d.height?'两面纸签和水位都核好了。可以夹到节目表了。':messages.digit;
  if(d.height&&d.label===1&&['wet','ok','labels'].includes(d.msg))
   return '蓝薄荷的尖角朝外，水位也记好了。翻到月牙面，给另一面贴签吧。';
  return messages[d.msg]||'尖角和圆角要分在两面。水位簿在方孔那一面。'
 }
 function desk(d){
  const i=d.face,t=d.pos[i],stuck=(d.label&(1<<i))!==0;
  const cues=steps[i].map(at=>`<li><time>${(at/10).toFixed(1)} 秒</time><span>${esc(lineAt(i,at))}</span></li>`).join('');
  const tryTabs=`<div class="spnGroup"><b>给${faces[i]}贴纸签</b><div class="spnRow">${stuck?'✓ 已按住 '+papers[i]:papers.map((s,n)=>vkey('Tag',s,n)).join('')+a('spnTag','交班时怎么说的')}</div></div>`;
  const digits=`<div class="spnGroup"><b>方孔面　·　晚潮末次读数</b><p>上次 2.01 米。<strong data-spn-rise>${d.heard&1?rise:'翻场记查涨幅'}</strong></p>
    <div class="spnRow">${d.height?'✓ 水位 2.04 米':['2.40 米','2.01 米','2.04 米'].map((s,n)=>vkey('Meter',s,n)).join('')}</div></div>`;
  const alt=i?'月牙孔，放映组转录的江面。':'方孔，水尺靠着桥墩，水线压住了刻度。';
  return `<div class="spnRadio">
   <div class="spnRow"><b>江面电台　/　试播</b>${faces.map((s,n)=>vkey('Side',(d.label&(1<<n)?'✓ ':'')+s,n,n===i)).join('')}</div>
   <div class="spnUnit">${view('desk',alt)}</div>
   <div class="spnTime"><output data-spn-time>${(t/10).toFixed(1)} 秒</output><span data-spn-words role="status">${esc(lineAt(i,t))}</span></div>
   <label><span class="spnHelp">滑动磁带定位　·　← → 每格 0.1 秒</span>
    <input data-spn-range aria-label="${faces[i]}试播进度" type="range" min="0" max="100" step="1" value="${t}"></label>
   <div class="spnRow">${vkey('Play','▶ 试播')+vkey('Step','上一处',-1)+vkey('Step','下一处',1)+vkey('Head','回卷')}</div>
   <details class="spnTranscript"${here().spnText?' open':''}><summary>翻看整面场记　·　仅船钟有声，播报用文字记录</summary><ol>${cues}</ol></details>
   <div class="spnHelp">${i?'第二声船钟响过':'读到涨幅'}再贴签。翻面保留进度。</div>
   ${d.done?'':tryTabs+(!i?digits:'')}
   <div class="spnMsg" role="status">${instruction(d)}</div>
   ${d.done?boat(d)+links([['spnOnAir','听值班的回话'],['spnSail','折船的人'],['schedule','看节目表'],['deck','校时台 · 接着查双钟']]):
    `<div class="spnRow">${b('spnSeal','夹到节目表','','primary')}<span>纸签　${(d.label&1)+(d.label>>1)} / 2　抄数　${d.height?'✓':'□'}</span></div>`}
   <div class="spnRow">${vkey('Clip','摘录此刻')+a('spnParcel','柜底入库条')}</div>
   </div>`
 }
 let live=null;
 function stop(){
  const obj=live;
  if(!obj||!obj.frame)return;
  cancelAnimationFrame(obj.frame);obj.frame=0;
  if(obj.d.face)Q.audio?.stopBells();
  obj.play.textContent='▶ 试播'
 }
 function remember(){
  if(!live||S.guest)return;
  S.tasks.spn=live.d;
  persist()
 }
 function heard({d,root}){
  const bit=1<<d.face;
  if(d.heard&bit)return;
  d.heard|=bit;
  const note=root.querySelector('[data-spn-rise]');
  if(!d.face&&note)note.textContent=rise
 }
 function paint(tick){
  const {d,c,range,timer,words}=live;
  const seconds=safeInt(tick,100),i=d.face;
  d.pos[i]=seconds;
  if(seconds>=(i?58:78))heard(live);
  S.tasks.spn=d;
  draw(c,d);range.value=seconds;timer.textContent=(seconds/10).toFixed(1)+' 秒';
  const message=lineAt(i,seconds);if(words.textContent!==message)words.textContent=message;
  range.setAttribute('aria-valuetext',timer.textContent+'，'+message)
 }
 function run(){
  const deck=live;if(!deck)return;
  if(deck.frame){stop();remember();return}
  const {d}=deck,i=d.face,base=d.pos[i]===100?0:d.pos[i],start=performance.now();
  Q.audio?.tapeSwitch();
  if(i)Q.audio?.scheduleBells(time.beats.filter(n=>n*10>=base).map(n=>n-base/10));
  paint(base);deck.play.textContent='Ⅱ 暂停';
  function next(now){
   if(!deck.frame||live!==deck)return;
   if(document.hidden||S.hidden||!deck.c.isConnected){stop();remember();return}
   const t=Math.min(100,base+Math.floor(Math.max(0,now-start)/100));
   if(t!==d.pos[i])paint(t);
   if(t>=100){stop();remember();return}
   deck.frame=requestAnimationFrame(next)
  }
  deck.frame=requestAnimationFrame(next)
 }
 function hydrate(el){
  const root=el.querySelector('.spnRadio'),d=get();
  for(const c of el.querySelectorAll('canvas[data-spn]'))draw(c,d);
  if(!root||S.guest)return;
  const query=sel=>root.querySelector(sel);
  const range=query('[data-spn-range]'),transcript=query('.spnTranscript');
  live={root,d,range,play:query('[data-act=spnPlay]'),timer:query('[data-spn-time]'),words:query('[data-spn-words]'),frame:0,c:query('[data-spn=desk]')};
  range.oninput=()=>{stop();paint(+range.value)};
  range.onchange=remember;
  transcript.ontoggle=()=>{
   if(!root.isConnected||live?.root!==root)return;
   here().spnText=transcript.open;
   if(transcript.open)heard(live);
   remember()
  }
 }
 function action(key,val,button){
  if(!key.startsWith('spn'))return false;
  if(S.guest)return true;
  if(key!=='spnPaper'&&!live)return true;
  const d=live?.d||get(),i=d.face,t=d.pos[i],n=Number(val);
  if(key==='spnPlay'){run();return true}
  stop();
  switch(key){
   case 'spnSide':
    if(![0,1].includes(n))return true;
    if(i!==n)Q.audio?.tapeSwitch();
    here().spnText=false;d.face=n;d.msg='';break;
   case 'spnHead':paint(0);remember();return true;
   case 'spnStep':{
    const v=n>0?steps[i].find(x=>x>t)??100:steps[i].filter(x=>x<t).at(-1)??0;
    paint(v);remember();return true
   }
   case 'spnMeter':
    if(!(d.heard&1))d.msg='need';
    else{d.msg=['high','low','ok'][n];if(n===2)d.height=true}
    break;
   case 'spnTag':
    if(!(d.heard&(1<<i)))d.msg='need';
    else if(n!==i)d.msg=i?'mix':'movie';
    else{d.msg=i?'ring':'wet';d.label|=1<<i}
    break;
   case 'spnSeal':
    if(d.label!==3)d.msg='labels';
    else if(!d.height)d.msg='digit';
    else{d.done=true;d.msg='finish'}
    break;
   case 'spnPaper':if(d.done)d.boat=safeInt(n,2);break;
   case 'spnClip':
    remember();
    clip('spnMixer','节目带 · '+faces[i]+'　'+(t/10).toFixed(1)+' 秒\n'+lineAt(i,t),{pagePos:{spnSeek:[i,t]}});
    return true;
   default:return false
  }
  S.tasks.spn=d;refresh();
  const focus=paper.querySelector(`[data-act="${key}"][data-val="${val}"]`)||paper.querySelector('.spnRadio [data-go=spnOnAir],.spnRadio [data-act=spnMeter],.spnRadio [data-act=spnSeal]');
  focus?.focus({preventScroll:true});
  if(d.msg&&key!=='spnSide'&&key!=='spnPaper')notify(instruction(d));
  return true
 }
 function leave(){stop();live=null}
 function quiet(){if(live?.frame){stop();remember()}}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()});
 window.addEventListener('pagehide',quiet);
 Q.modules.push({
  allowed:r=>!r.spnNew||get().done,
  block(r){
   if(!['spnMixer','schedule','spnFold','hutwaves-7','spnRead','spnParcel','spnTag'].includes(r.id))return '';
   if(r.id==='spnMixer'){
    if(S.guest)return links([['schedule','今晚节目表'],['spnTen','节目来处']]);
    if(Array.isArray(here().spnSeek)){
     const [side,tick]=here().spnSeek,d=get();
     d.face=safeInt(side,1);d.pos[d.face]=safeInt(tick,100);S.tasks.spn=d;
     delete here().spnSeek
    }
    return desk(get())
   }
   if(r.id==='spnParcel')return links([['guest-lost','九号窗捎去的地址'],['blue','到新目录查封套']]);
   const d=get();if(!d.done)return '';
   if(['schedule','spnFold'].includes(r.id))return boat(d)+links([['spnSail','折纸的人留了言']]);
   if(!S.guest)return `<div class="rack">节目夹 · 水位读数录全了，旧片留在另一面。${a('spnMixer','取出节目带')}</div>`
  },
  action,hydrate,leave
 });
})();
