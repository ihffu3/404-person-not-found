// 西巷银幕 · 光栅纸电影。公开四张画，夹在透明袋里的回条只寄给动过手的人。
(()=>{
 'use strict';
 const A='慢半拍',B='描图蓝',N='九号窗',V='电波糖',F='折耳朵',T='背胶朝上',J='照相丁',D='黑水尺';
 function thread(id,site,title,author,at,text,board,tags,links,skin){
  Q.page(id,site,title,author,at,text,{board,tags,links,skin});
  return (name,time,note,to=[])=>Q.reply(id,name,time,note,to)
 }
 function joint(id,to,title){(Q.more[id]??=[]).push([to,title])}
 joint('spnRead-3','grtTape','后来那根送料绳有多长');
 joint('pcdPair-7','grtBag','水笔没水了，透明袋里多出一只夹子');
 joint('hutnine-7','grtAsk','谁把失物单从窗口里拉了回去');
 Q.echoPlace(N,t=>t.grt?.done===true,'pcdPair-7','九号窗把蓝笔蘸了水，又画了两笔');
 Q.echoPlace(A,t=>t.grt?.done===true,'spnRead-3','当年量绳子的人，今天来还那把尺');

 const tape=thread('grtTape','radio','播到几点，能把夹子拉回来？',A,'2008-08-15 23:08',
  '第一次坐在这屋里。值班的伯伯说，隔壁正念水位，有事写纸上，夹住，拽绳。拽了一把，夹子越过我这扇玻璃就停了。隔壁伸出一只手，在空中抓了两下，又缩回去。今晚在广播里听见一声叹气的各位，对不住。',
  '隔壁间','小尺卡 水位读数卡 送料绳 送稿绳 长尾夹 播音室 传纸条 夜班',[['spnRead-3','尺是这位姐姐拿给我的'],['grtDesk','十五年后，再拉一回那根绳']]);
 tape(D,'2008-08-15 23:12','我没有叹气，我在吸面。');
 tape(A,'2008-08-15 23:14','那您吸得真长。我拿小卡一截截量，量到第五截您还没停。');
 tape(N,'2008-08-15 23:18','小卡边上有一格留白，别从那个角开始。倒过来拿，红点压住绳结。');
 tape(V,'2008-08-15 23:36','隔壁刚送回来一张纸。翻个面再看。');
 tape(A,'2008-08-15 23:39','背后写着「好，现在我能拿着了。请在正面写点东西」。');
 tape(B,'2008-08-16 07:10','往后有空白的给我留。我们教室窗子也有那种一道道的玻璃纸，我想在底下跑一趟车。',[['grtStrip','贴好了，窗子借我拉一下']]);
 tape(A,'2019-10-10 09:15','找到我的本子了。记了两行。绳子，九卡半。黑水尺，左手比右手长半卡。');

 const strip=thread('grtStrip','dv','窗上这辆公共汽车，倒着走快一点',B,'2009-04-12 16:24',
  '画四辆一样长的车，每辆往前开一点点。顺着车窗竖着剪开，各取一条挨着贴，盖上印有黑道道的胶片。拿胶片左右一蹭，整辆车都能动。刚才有人把我连人带车赶回座位，说值日轮到我擦窗。',
  '手工放映','纸片动画 光栅 遮片 透明胶片 拉片 百叶窗 错格',[['grtTape','最早拿来画车的纸'],['grtDesk','新画片可以自己拉']]);
 strip(A,'2009-04-12 16:32','前门刚上去一个人，车尾已经站了三个穿一样衣服的。');
 strip(B,'2009-04-12 16:40','你拿错了。三格一道是前天做的，车有四张画，那张片子要四格才放一道光。');
 strip(A,'2009-04-12 16:53','换了。现在线路牌很清楚，能看见你刚才把 12 路改成 21 路。');
 strip(J,'2009-04-12 18:06','朝窗外看的同学等 21 路，站在走廊上的等 12 路。让它们两个会个车吧。');
 strip(B,'2011-12-04 10:32','校舍拆窗，车已开回家。把胶片搁在书桌上，我爸吃完饭顺手抽走去垫杯子，我看了一趟急刹。');
 strip(T,'2019-10-10 16:20','剪下来的硬边还在吗？我那本册子侧面想补一道挡着东西的。',[['trnBag','上回跑掉了一辆更长的']]);

 const bag=thread('grtBag','room','袋子朝上开，为什么夹子能从左边进去',N,'2019-10-10 15:40',
  '昨天两张片子拼到一起，白鹭总算穿好鞋。把透明袋举到灯前，左上角忽然又露出一只夹子。蓝的，夹嘴开得老大。明明袋口在顶上，我的手指头往左一拨，它直朝右边游。',
  '旧物寄存','九号窗 九号窗口 九号窗囗 透明袋 画片 夹子 白鹭 光栅条',[['pcdPair','先看看白鹭那双鞋'],['grtStrip','有人说像倒着开的公共汽车'],['grtDesk','把袋口对好试着拉一下']]);
 bag(T,'2019-10-10 16:01','先别拆。我那张火车到现在还在外头。');
 bag(B,'2019-10-10 16:22','压在背面的是我去学校试讲做的样条。上头印了个夹子，给小朋友看纸片怎么动。站在你右手边那一桌还有一长排没领走的。');
 bag(N,'2019-10-10 16:31','所以刚才我伸手去捏，怎么捏都瘪的。');
 bag(A,'2019-10-10 17:06','我的夹子！怎么把它画得那么胖，牙上那个小豁口倒是很像。');
 bag(B,'2019-10-10 18:34','你借我时它咬着两张纸。我画完就还，你往回抽得快，那两张纸还夹着我的尺。');
 bag(N,'2022-11-02 09:43','这回我看清了，夹子嘴里画的是两张空白的。我把其中一张翻过来，添个跟画片上配套的扣子。',[['pcdPair-7','还差一笔没画成']]);

 const ask=thread('grtAsk','pic','有没有人见过一张画了半边的失物单',A,'2023-08-16 18:41',
  '我记得是只蓝夹子衔着一条小鱼，从一扇窗游到另一扇窗。九号窗在她屋里说起刚上班那天。我想把那张单子接着画完还她。翻出一把软尺、三张条纹片，还有去年贴在糖盒上的大扣子。',
  '重画一次','失物单 小尺卡 条纹片 送料绳 夹子 扣子',[['hutnine-7','她没借给报社的那一页'],['grtBag','夹嘴里那两张空纸'],['grtDesk','纸条接好了，试着拉开看看']]);
 ask(F,'2023-08-16 19:08','鱼倒是有。你往她家留言板前面翻几年，鱼游进去以前是只空方框。',[['hutnine-2','这条，游得还挺自在']]);
 ask(N,'2023-08-16 19:24','那天丢东西，我坐在窗里写了一张单子。写好，去外面排队交单子。轮到我时，里面没人。');
 ask(A,'2023-08-16 19:41','就想给你省下跑出去这一趟。那张画单子的本子量一量有多高？');
 ask(N,'2023-08-16 19:55','九格。你那张尺还在就拿它量，算上铁圈再加一格半。');
 ask(B,'2023-08-16 21:07','单子画四张，我明早借美工桌给你。胶片先别剪。窗子没那么高，夹子走起来要磕头。');
 ask(J,'2023-08-17 08:22','玻璃上贴的 9 我负责描，剩下的你们画。又犯了那个老毛病，打里面写，看出去像 6。');
 ask(A,'2023-08-17 11:10','借一根红线！最好有个小疙瘩，能让夹子咬住。');

 const desk=thread('grtDesk','dv','窗缝里的邮差　·　拉一张纸电影',B,'2023-08-17 15:08',
  '慢半拍画了四张。照小尺卡选条纹片，拉动把手，看看夹子送来了什么。',
  '一人放映室','纸电影 紙電影 光栅片 光删片 光柵片 光栅动画 小尺卡 小迟卡 透明条纹片 纸上电影 送料绳 拉纸条 失物单 窗缝里的邮差',[['grtStrip','隔着黑条怎么看画'],['grtAsk','昨天来求图的那位'],['grtTape','夹子第一次上夜班']]);
 desk(A,'2023-08-17 15:16','把手只能走这么一点。上回递给同桌，他撸起袖子，跟从前拉教室窗帘似的，整条都抽走了。');
 desk(D,'2023-08-17 15:29','红点这一头不算，往右走一格数一下。数到第二个点再停。');
 desk(F,'2023-08-17 16:02','我喜欢往回拉。夹子往回跑，收东西的人把手举得老高，好像在同我告别。');
 desk(N,'2023-08-17 16:20','打烊前我都在。单子还没填，给你留一行。');
 Q.people[A]={id:'grtPause',ico:'mail',sig:'先听见答话，才想起来我还没问。',online:'收齐送回来的纸条以后',hobby:'量两扇窗之间的距离，认别人写在纸背面的字',friends:[B,N,D,V],avatars:['2008 红点水位卡','2014 牙缺一角的蓝夹子','2023 系在绳上的失物单']};
 Q.people[B]={id:'grtBlue',ico:'image',sig:'往左挪一格，还有一张。',online:'啃完还带粉笔灰的最后一片面包',hobby:'在窗上放纸电影，把看不清的影子补成车和小动物',friends:[A,J,T,N],avatars:['2009 车窗里的小手','2019 半卷条纹片','2023 夹子送还的画']};
 Q.doorbell.grtPause=['你有空吗？我刚写了一句，怕说出口又晚。','那我多站一会儿，你写好了就拉绳。','已经拉了。你先别读，去看看纸背后，有人抢在我前头画了笑脸。','grtTape-5','头一回写在纸背后的字'];
 Q.doorbell.grtBlue=['借你家窗玻璃一小块，贴张车票。','贴低点儿，我给门口的猫留个位子。','瞧，它前脚抬起来半天了，非得等靠窗那个乘客让座。','grtStrip-4','往哪边开的车'];

 const pause=thread('grtPause','home','试音，试音，听见请开一下窗',A,'2008-08-14 19:41',
  '主持老师说第一天不用开口。我对着楼道窗子练了一路，一上楼，楼上的老人家挨个把窗开了。',
  '我的录音簿','慢半拍 试音 玻璃窗 送稿绳',[['grtTape','第二天我改用笔和纸'],['grtAsk','找一张图']],'lemon');
 pause(V,'2008-08-14 20:02','我妈还以为明天要洗纱窗，她那扇今晚就卸下来了。');
 pause(A,'2008-08-15 07:33','我带了两把刷子，四楼左手第一家吗？');
 pause(A,'2014-04-19 12:15','毕业散伙饭，班里人送我一只大蓝夹子。说我上台读获奖名单，一页没翻完，下一页已经跑到第一排。');
 pause(N,'2014-04-19 20:16','那个夹子是你爸爸在我这儿问到的。我跑了两家文具店，找到一只牙也缺一角的。');
 pause(A,'2019-11-25 21:01','带新人头一天，没开话筒，站在楼道里先认窗子。现在装的是整片玻璃。');
 pause(A,'2023-08-17 12:37','今天没开窗，特意留下玻璃上的九道手印，腾出一只手拍照。');

 const blue=thread('grtBlue','home','把窗帘剪成一条一条前，先问问我妈',B,'2009-04-11 20:18',
  '早知道拿坏胶卷比画一下就行。才剪第一刀我就心慌，把线穿回来，缝了一条挺直的黑道。',
  '晒图','描图蓝 纸上放映室 窗帘 胶片',[['grtStrip','把半个班的人装上了车'],['grtDesk','请你拉这头']],'pixel');
 blue(J,'2009-04-11 21:03','来拿，我这儿有桶从来没装过片子的盒子，装小碎布头刚好。');
 blue(B,'2009-04-12 23:11','我妈看了半天问我能不能再剪一条。算好位置，明早醒了看太阳落在第几道上，就知道该不该喊我起床。');
 blue(B,'2013-05-24 19:03','教室要换遮光帘，领回来刚好一样长。我一量才晓得小时候每道都斜。');
 blue(B,'2019-06-11 21:15','学校试讲，头一回有孩子问我，纸里的人睡觉，旁边竖着那么多根，翻个身会不会硌。');
 blue(A,'2019-06-12 07:43','你让他往前走四格，走到尽头就是白的。');
 blue(B,'2023-08-17 15:46','晚些去把卡纸搬下楼，最后一张里面有人正在伸手。');

 const ink='#242549',blueInk='#3a4f91',sea='#469baf',foam='#9ee6d4',red='#ce4644',gold='#ffc463',pale='#fff3cf',rust='#93465a';
 function paperKey({box,dot,line},x,y){
  dot(x,y,4,4,ink);dot(x,y,3,3,gold);dot(x,y,1,1,ink);
  box(x-2,y+3,5,10,ink);box(x+2,y+8,4,5,ink);box(x+2,y+5,3,3,ink);
  box(x-1,y+3,3,9,gold);box(x,y+9,5,3,gold);box(x+1,y+6,3,1,gold);line(x-1,y+5,x-1,y+10,pale)
 }
 function binder(g,x,y){
  const {box,dot,line}=g;
  box(x-6,y,13,9,ink);box(x-5,y+1,11,6,blueInk);
  box(x-4,y+1,9,2,sea);line(x-4,y+1,x+1,y+1,foam);
  box(x-2,y+6,3,2,ink);dot(x,y+2,1,2,gold);line(x-3,y+8,x+3,y+8,ink)
 }
 Q.portrait('红点水位卡',g=>{
  g.box(2,7,29,18,ink);g.box(3,8,27,16,pale);g.box(5,10,23,3,sea);
  for(let i=0;i<11;i++)g.box(6+i*2,18,1,i%2?3:5,blueInk);
  g.dot(8,16,2,2,red);g.dot(24,16,2,2,red);g.pt(8,15,gold)
 });
 Q.portrait('牙缺一角的蓝夹子',g=>{
  g.line(0,9,31,5,ink,2);g.poly('#efa285',[12,9,21,7,24,26,15,27]);g.box(9,14,16,12,rust);
  g.box(10,15,14,10,pale);g.line(13,19,22,19,red);g.line(13,22,18,22,blueInk);binder(g,16,4)
 });
 Q.portrait('系在绳上的失物单',g=>{
  g.box(3,1,27,1,ink);g.box(14,2,2,8,red);g.box(8,7,15,20,ink);g.box(9,8,13,18,pale);
  g.dot(15,9,2,2,rust);g.pt(15,9,gold);g.box(11,13,9,1,blueInk);g.box(11,16,6,1,sea);g.box(11,19,8,1,sea);g.dot(18,22,2,2,red)
 });
 Q.portrait('车窗里的小手',g=>{
  g.box(2,6,28,21,rust);g.box(3,7,26,18,red);g.box(5,8,22,13,ink);g.box(6,9,20,11,sea);g.box(7,10,6,2,foam);
  g.box(10,13,9,5,gold);g.box(13,16,6,5,gold);g.line(11,13,9,9,gold,2);g.box(14,9,2,6,gold);g.line(17,13,19,10,gold,2);
  g.box(22,8,2,12,ink);g.line(4,22,27,22,pale);g.dot(24,24,1,1,gold)
 });
 Q.portrait('半卷条纹片',g=>{
  g.box(6,9,24,16,ink);g.box(7,10,22,14,foam);
  for(let x=11;x<29;x+=3)g.box(x,10,2,14,blueInk);
  g.dot(7,10,5,3,ink);g.box(2,10,11,14,ink);g.dot(7,23,5,3,ink);g.box(4,12,7,12,sea);
  g.box(5,12,2,12,pale);g.dot(7,10,4,2,gold);g.dot(7,10,2,1,rust)
 });
 Q.portrait('夹子送还的画',g=>{
  g.box(4,5,24,26,ink);g.box(5,6,22,24,pale);g.box(6,8,20,20,foam);g.line(6,27,25,27,sea);
  binder(g,15,0);paperKey(g,14,13);g.line(15,7,14,10,red)
 });
 // 把四格画依次裁成一列宽的细条再交织。遮片上每条缝下透出的画条，放大到一个像素显示。
 const W=184,H=74;
 let roll;
 function frame(index){
  const g=art(null,W,H),{box,pt,line,dot,grad,poly}=g;
  grad(0,60,'#484589','#9470af','#f9a078','#ffdf86');
  dot(124,38,13,13,'#ffca73');dot(124,38,11,11,'#fff1b2');
  for(let i=0;i<8;i++){
   const x=30+i*17,y=35+(i*7)%12;
   box(x,y,16,28,'#654876');box(x,y-2,16,2,'#764c79');box(x+3,y-4,4,3,'#554471');
   for(let j=0;j<4;j++)for(let n=0;n<3;n++)box(x+2+n*5,y+3+j*5,2,3,(n+j+i*2)%4?'#483964':'#ffc67c')
  }
  box(0,56,W,18,'#474383');box(0,56,W,2,'#c5889c');
  for(let i=0;i<22;i++)box(43+(i*37)%92,57+(i*5)%9,2+i%6,1,i%4?'#af76a1':gold);
  for(const [x,y] of [[23,21],[65,29],[92,22],[127,14],[141,31]]){
   box(x,y,18,1,'#f7c3ba');box(x+3,y-1,9,1,'#e69fa9');box(x+5,y-2,4,1,'#d399b8')
  }
  // 近处的两扇木窗和 09 号铜牌。
  for(const x of [0,146]){
   box(x,0,38,67,ink);box(x+2,0,34,61,rust);box(x+4,0,30,59,'#ca7858');
   box(x+5,4,29,53,ink);box(x+6,5,27,51,blueInk);box(x+6,37,27,19,'#373359');
   box(x,53,38,7,ink);box(x,53,38,2,gold);box(x+3,56,32,2,rust);box(x+1,0,36,3,ink);
   for(let j=2;j<35;j+=4)box(x+j,60,2,7,rust)
  }
  box(151,5,28,20,ink);box(152,6,26,18,gold);box(153,7,24,16,rust);
  const digits=['1110111','1010101','1010111','1010001','1110111'];
  digits.forEach((row,i)=>[...row].forEach((bit,j)=>{if(bit==='1')box(158+j*2,10+i*2,2,2,pale)}));
  box(9,12,18,6,ink);box(10,13,16,4,red);box(12,14,9,1,pale);
  dot(16,32,5,8,ink);box(13,27,7,10,sea);box(14,27,2,9,foam);
  for(let i=0;i<4;i++)box(13,28+i*2,7,1,blueInk);
  line(10,32,10,40,ink,2);line(22,32,22,40,ink,2);box(10,40,14,3,ink);box(16,42,2,8,ink);box(10,50,14,3,ink);
  box(0,65,W,9,ink);box(0,66,W,1,'#aa6786');
  for(let i=0;i<24;i++)box(2+i*8,68,4,2,'#584578');
  for(let x=29;x<=155;x++){
   const y=12+Math.round(Math.sin((x-29)*Math.PI/126)*4);
   box(x,y,1,2,ink);pt(x,y,'#ffdaa0')
  }
  for(const x of [30,154]){dot(x,12,5,5,ink);dot(x,12,3,3,gold);dot(x,12,1,1,rust)}
  const x=[45,75,108,140][index],y=[12,14,14,12][index];
  binder(g,x,y);line(x,y+8,x-2,y+14,red,2);
  if(index>=2){
   box(x-12,y+13,24,26,ink);box(x-11,y+14,22,24,pale);
   box(x-9,y+16,18,20,'#ffdaa7');paperKey(g,x-2,y+20);box(x+5,y+15,3,3,red)
  }else{
   const drop=y+14;
   box(x-13,drop,26,20,ink);box(x-12,drop+1,24,18,pale);
   line(x-12,drop+1,x,drop+10,rust);line(x,drop+10,x+11,drop+1,rust);
   line(x-12,drop+17,x-3,drop+8,'#d67a66');line(x+11,drop+17,x+3,drop+8,'#d67a66');
   dot(x,drop+10,3,2,red);pt(x-1,drop+9,pale)
  }
  if(index>0){
   for(let i=0;i<3;i++)box(x-20-i*3,y+6+i*5,4+i,1,pale)
  }
  if(index===0){box(19,45,16,7,sea);box(33,44,9,6,gold);box(37,42,4,3,pale)}
  if(index===3){box(158,44,16,8,foam);box(150,43,10,7,gold);box(148,45,4,4,pale);box(153,40,5,3,gold)}
  else{box(161,46,15,7,foam);box(158,45,6,8,gold)}
  return g.c
 }
 function movie(c,pitch,shift){
  if(!roll){
   roll=art(null,W*4,H);
   for(let i=0;i<4;i++){
    const f=frame(i);
    for(let x=0;x<W;x++)roll.ctx.drawImage(f,x,0,1,H,x*4+i,0,1,H)
   }
  }
  const {ctx,box,pt}=art(c,W,H);
  for(let x=0;x<W;x++){
   const slot=Math.floor((x*4+2)/pitch)*pitch+shift;
   ctx.drawImage(roll.c,Math.min(W*4-1,slot),0,1,H,x,0,1,H);
   if(pitch!==4&&x%pitch)box(x,0,1,H,'#211936a6')
  }
  for(let x=4;x<W;x+=8){pt(x,71,gold);pt(x+1,71,pale)}
 }
 const captions=['蓝夹子咬着一封信，从左窗探出头。','夹子越过屋顶。信封上的红线绷紧了。','纸页翻过来，画着一个圆头，顶上穿着孔。','九号窗伸手接画。圆头连着长柄，柄上还有两颗齿。'];
 const pitches=[3,4,5];
 function read(){
  const s=S.tasks.grt||{},done=s.done===true;
  return {done,pitch:pitches.includes(s.pitch)?s.pitch:3,step:[0,1,2,3].includes(s.step)?s.step:0,
   seen:done?15:Number.isInteger(s.seen)?s.seen&15:0}
 }
 function deskView(){
  const ticks=Array.from({length:9},(_,i)=>'<i'+(i===2||i===6?' class="grt-red"':'')+'></i>').join('');
  return `<section class="grt-desk" aria-label="纸电影放映台">
   <div class="grt-table">
    <div class="grt-machine">
     <div class="grt-heading"><b>西巷 · 纸上放映</b><span data-grt-status></span></div>
     <canvas class="grt-screen" role="img" aria-label="夹在窗间的画片" width="${W}" height="${H}"></canvas>
     <div class="grt-lever">${b('grtStep','◀',-1,'tool','aria-label="往左拉一格"')}
      <input type="range" aria-label="拉动纸条" min="0" max="3" value="0">
      ${b('grtStep','▶',1,'tool','aria-label="往右拉一格"')}</div>
    </div>
    <div class="grt-tools"><div class="grt-panel">
     <b>小尺卡</b>
     <div class="grt-rule" role="img" aria-label="尺上两个红点分别在第 2 格与第 6 格">${ticks}</div>
     <span>两点之间隔几格？</span>
     <div class="grt-options" role="group" aria-label="挑一张条纹片">${pitches.map(n=>b('grtPitch',n+' 格',n,'grt-pitch')).join('')}</div>
    </div>
    <p class="grt-say" role="status"></p></div>
   </div>
   <div class="grt-bottom"></div>
  </section>`
 }
 function block(r){
  if(r.id==='grtDesk')return S.guest?'<p>访客可翻阅放映社的留言。回到校对席，就能自己拉一拉画片。</p>':deskView();
  if(S.guest||S.tasks.grt?.done!==true)return '';
  if(r.id==='spnRead-3')return `<aside class="grt-answer"><b>慢半拍　·　迟交的尺</b><p>九卡半，我没记错。昨晚再量，只剩九卡。拆开绳疙瘩，余下半卡全在里面。借走那把小尺还给你啦，袋里附了一张新画。</p>${a('pcdPair-7','去窗边看新添的两笔')}</aside>`;
  if(r.id==='pcdPair-7')return `<aside class="grt-answer"><b>九号窗　·　收讫</b><p>钥匙画得像，连那颗歪牙都在。我把它画到大扣子边上，想想又用蓝笔添了个口袋。总算有地方放了。</p>${a('hutnine-7','看她自己留的那一页')}${a('den','把画摆上窗台')}</aside>`;
  return ''
 }
 function paint(root,s,msg=''){
  const screen=root.querySelector('canvas'),range=root.querySelector('input'),right=s.pitch===4;
  const current=right?captions[s.step]:'条纹偏了，夹子和纸条都叠着影子。';
  movie(screen,s.pitch,s.step);
  screen.setAttribute('aria-label',current);
  range.value=s.step;
  range.setAttribute('aria-valuetext','第 '+(s.step+1)+' 格，'+current);
  root.querySelector('[data-grt-status]').textContent=right?'第 '+(s.step+1)+' 格 / 4':'对准红点';
  for(const n of root.querySelectorAll('[data-act=grtPitch]'))n.setAttribute('aria-pressed',+n.dataset.val===s.pitch);
  for(const n of root.querySelectorAll('[data-act=grtStep]'))n.setAttribute('aria-disabled',s.step+Number(n.dataset.val)<0||s.step+Number(n.dataset.val)>3);
  const hint=s.seen===15?(s.done?'':'　看到画上是什么了吗？'):'　把纸条从头拉到尾。';
  root.querySelector('.grt-say').textContent=msg||(right?current+hint:current+' 换一张条纹片试试。');
  const bottom=root.querySelector('.grt-bottom'),kind=s.done?'won':right&&s.seen===15?'ask':'';
  if(bottom.dataset.kind===kind)return;
  bottom.dataset.kind=kind;
  if(kind==='won'){
   bottom.innerHTML=`<div class="grt-gift"><b>09　已签收</b>　九号窗在失物单上签了两次，一次交件，一次领件。
    <div class="choices">${a('pcdPair-7','看看她添的两笔')}${a('spnRead-3','去电台收回尺卡')}${a('den','把这幅画摆回小屋')}</div></div>`;
  }else if(kind==='ask'){
   bottom.innerHTML='<div class="grt-ask"><b>画上是哪件失物？</b>'+b('grtGive','一条鱼','fish')+b('grtGive','一支笔','pen')+b('grtGive','一把钥匙','key')+'</div>'
  }else bottom.replaceChildren()
 }
 function change(root,act,val){
  if(!root||S.guest||S.hidden||dlg.open||here().id!=='grtDesk')return;
  const s=read(),old=s.step;
  let msg='',won=false;
  if(act==='grtPitch'&&pitches.includes(+val))s.pitch=+val;
  else if(act==='grtStep'||act==='slide'){
   const to=act==='slide'?+val:old+Number(val);
   if(![0,1,2,3].includes(to))return;
   s.step=to
  }else if(act==='grtGive'&&s.seen===15&&s.pitch===4&&!s.done){
   if(val==='key'){s.done=won=true;msg='蓝夹子把画送到了。两封回话已经夹回原楼。'}
   else msg=val==='fish'?'鱼在另一张留言上。再看看画里那两颗齿。':'画这东西用得上笔。它自己没有笔尖，顶上有个孔。'
  }else return;
  if(s.pitch===4){
   for(let n=Math.min(old,s.step);n<=Math.max(old,s.step);n++)s.seen|=1<<n
  }
  S.tasks.grt=s;persist();
  paint(root,s,msg);
  if(won)focusChoice(root.querySelector('.grt-gift button'))
 }
 function hydrate(el){
  const root=el.querySelector('.grt-desk');
  if(!root)return;
  paint(root,read());
  const range=root.querySelector('input');
  range.oninput=()=>change(root,'slide',range.value)
 }
 function action(key,val,btn){
  if(!['grtPitch','grtGive','grtStep'].includes(key))return false;
  change(btn.closest('.grt-desk'),key,val);return true
 }
 Q.modules.push({block,hydrate,action})
})();
