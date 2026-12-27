// 西堤九格相册。底图来自二〇〇九年另一场放伞练习，保留旧报纸里比赛当天的说法。
(()=>{
 'use strict';
 const goal='123405678';
 const views=new WeakMap();
 function prefs(){
  const v=here();if(!views.has(v))views.set(v,{});return views.get(v)
 }
 const A='风向袋',B='拍糊了',C='八号橘子',D='反面蓝',E='车铃姨',F='方角糖',G='电波糖',H='小满格';
 function post(id,site,title,author,at,text,board,tags,links,extra={}){
  Q.page(id,site,title,author,at,text,{board,tags,links,...extra});
  return (who,when,line,more=[])=>Q.reply(id,who,when,line,more)
 }
 (Q.more['imeTin-4']??=[]).push(['nphSleeve','反面蓝来了，带着挂在袖口的那张']);
 (Q.more['penMeet-6']??=[]).push(['nphFlag','两年后，扶旗杆的人当上了摄影助理']);
 (Q.more['penAir-4']??=[]).push(['nphHouse-4','另一半小旗晾在哪儿']);
 Q.echoPlace(C,t=>t.nph?.board===goal,'imeTin-4','八号橘子和爸爸一块儿来看照片');
 Q.echoPlace(A,t=>t.nph?.board===goal,'penMeet-6','风向袋把另一半小旗还给了照片里的人');
 const flag=post('nphFlag','dv','先对齐旗杆，再看人家怎么把手帕抛起来',A,'2009-05-23 08:12',
  '明天在西堤教小班放手帕伞。摄影师让我帮忙举个杆，竖着拿，收音得坐着。要是拍到一长一短两根，贴白胶的那根才是我举的。',
  '西堤试拍','运动会练习 手帕伞 拍照 旗杆 留影',[['penMeet-6','头一回扶了半天'],['nphRoll','雨过去了，十六格冲了八格'],['nphDesk','打开小班相册']]);
 flag(B,'2009-05-23 08:23','临时换个人吧。你举得太高，取景器里等不到旗子。');
 flag(A,'2009-05-23 08:26','蹲下去呢？');
 flag(B,'2009-05-23 08:29','你蹲旗子也蹲，我已经给你买好小凳子了。');
 flag(E,'2009-05-23 12:07','凳子拿来垫筐。上次有小孩穿双雨鞋站到筐里，问我够不够高。');
 flag(C,'2009-05-24 18:57','今天我爸去的。他说又拍到一张能在家里贴好久的照片。');
 flag(B,'2009-05-25 09:02','已经有一排家长找我了，等一会儿，我去跟冲照片的人商量商量。');

 const roll=post('nphRoll','room','五月小班相袋 · 跑道外八张，跑道上八张',B,'2009-05-25 10:12',
  '昨天请大家挑照片，拿一长卷过去，他们都要跑道里面那半截。今天再去，大伙儿站在跑道外边，说我要的那张怎么没了。相袋我留在柜台上，两边都要的来记一笔。',
  '冲印单','合照 裁切 网页小图 索引照 跑道边',[['nphFlag','场边多出来的杆子'],['nphSleeve','后来补洗过的袖子'],['nphDesk','看一整张']]);
 roll(C,'2009-05-25 10:27','我妈只要我爸的手。怎么登记啊？');
 roll(D,'2009-05-25 10:54','写双，然后在旁边打两个钩。');
 roll(E,'2009-05-25 15:08','我要卖冰棍的那个。穿蓝白围裙的。');
 roll(B,'2009-05-25 15:44','这次两位都穿了，您是要大的小的？');
 roll(E,'2009-05-25 15:46','都要。加钩加不下了，我画了个筐，您看得懂吧。');
 roll(D,'2013-06-02 19:07','把十六张翻了一遍，找着一张手心朝下的。后边的人举得真高。',[['nphSleeve','手帕在哪儿']]);

 const sleeve=post('nphSleeve','pic','同一只袖口，怎么扣了两块表',D,'2013-06-02 19:16',
  '大家问手帕伞，我去冲印单里翻。左边露一圈表，右边又亮一小圈。手帕拖在上头，一动能扫到鼻尖。把有人的地方挡起来，先给你们认一下。',
  '小港配相','手帕相册 八号橘子 旧相册 袖口 父亲',[['imeTin-4','八号橘子家的那一张'],['nphRoll-1','当年在柜台上留的字'],['nphDesk','去拼出那张大图']]);
 sleeve(C,'2013-06-02 19:25','我爸出门戴一块，回家脱一块，什么时候又攒了一块？');
 sleeve(A,'2013-06-02 19:43','表壳上两条斜白线，是玻璃面磕在旗杆上划的。我赔了块新玻璃，他说不换。');
 sleeve(C,'2013-06-02 20:08','他说留着好认时间。长针指到大口子就能去接我，小口子是吃饭。');
 sleeve(B,'2013-06-03 07:03','照片这边还有一团红。你们两位过来看看，像不像谁的记号？');
 sleeve(C,'2013-06-03 07:52','认得。我在手上画了个橘子，画了一半，站起来一鼓掌，另一只手也有了。');
 sleeve(D,'2019-07-23 09:16','网络相册的整格图收齐了。把高处和低处一块儿带回来，点着放大看看。',[['nphDesk','那年挂在袖子上的伞']]);

 const frame=post('nphCard','dv','家长互助带 · 最中间的白格先别填',B,'2019-07-22 13:29',
  '网页刚搬来时只能放小方图。我们给每幅图的背面都装了个推格玩具。把空格边上的照片推过去，拼到只差中间那格，拿走盖片就行。好多年没摸，我自己也推乱了。',
  '相册搬家答疑','网络相册 拼全景 老照片 小图还原 拼图游戏 推格',[['nphDesk','在新相册试试'],['nphCase','挂相册的小院'],['nphFlag-3','那根直线从哪来']]);
 frame(C,'2019-07-22 13:35','我把花花绿绿那一行全推成天了。');
 frame(A,'2019-07-22 14:18','旗杆竖起来，水塔尖儿都往上。先别管地上那点儿红。');
 frame(H,'2019-07-22 15:57','眼睛离远点，能看到那栋楼只有一条白线。');
 frame(F,'2019-07-22 17:25','空格上能不能垫张车票？手一抖我就去点它。');
 frame(B,'2019-07-22 18:03','画了把小伞在上头。手往回收一点，再试试。');

 const desk=post('nphDesk','room','西堤网络相册 · 拉住手帕的那只手',B,'2019-07-23 08:16',
  '点空格旁边的照片，把它推过去。天空在上，跑道在下，拼好就能揭开中间那一格。',
  '九格底片','网络相册 网络相侧 相册搬家 九宫格拼图 照片拼接 手帕相册 数字华容道 滑块拼图 拼全景 相册拼图 西堤运动会 手帕伞',[['nphSleeve','那只手上怎么有两块表'],['nphCard','旧网站的小方图'],['nphRoll','相袋上的一只筐']]);
 desk(A,'2019-07-23 08:21','那条白线给你当尺子。要是手抖，往回退一步。');
 desk(B,'2019-07-23 08:46','不知道先推哪张就问我。我把下一张用红纸圈出来。');
 desk(C,'2019-07-23 09:19','我才发现我家里还有一张裁掉下半截的，正好拿来给爸爸垫桌脚。');
 desk(D,'2019-07-23 10:08','垫桌脚用空相袋。那纸背面也有一行字，别磨花。');
 desk(H,'2019-07-23 10:53','两只手上都画了一半，合起来一个。你还敢说那天吃了两只！');

 Q.people[A]={id:'nphHouse',ico:'ship',sig:'往上看一眼，往下也看一眼。',online:'等雨停，晾一小截布',hobby:'在操场扶风旗，给搬走的邻居寄一角本地的天气',friends:[G,E,F,B],avatars:['2007 一高一矮两支旗','2013 对剪的方手帕','2019 塔尖旁边的白胶带']};
 Q.people[B]={id:'nphCase',ico:'pc',sig:'等最后那一格亮。',online:'显影完了，上来对号',hobby:'替球队家长整理网上相册，认真画出每个站位',friends:[D,A,C,H],avatars:['2009 装在袋里的半圈跑道','2013 套上方框的小橘子','2019 从掌心飞起来的伞']};
 Q.doorbell.nphHouse=['要一小片今天的风吗？','借给我闻一闻。','拿去吧。刚才路过冰车，闻起来像绿豆，还有半个筐的竹子味。','nphRoll-5','相袋上还有个筐'];
 Q.doorbell.nphCase=['洗出来有一道白，帮你剪掉？','先帮我看看它直不直。','哎，直的！早晨帮忙那位还在扶着呢，他从没晃过一下。','nphFlag-3','当年的小凳子'];
 const house=post('nphHouse','home','我家二楼通到操场上空',A,'2007-05-21 11:14',
  '扒着阳台往下看，值班时扶的那根高杆子刚刚好露一点头。以后只要咱家被面没晾在这儿，收音机里问到旗子，我都不用跑出去看了。',
  '背风的窗','天气 阳台 旗杆 风向袋',[['penWind','那天的棚口连线'],['nphFlag','搬一个小凳子下来'],['nphDesk','拿旗杆对照片']],{skin:'lemon'});
 house(G,'2007-05-21 11:32','那你也看看底下那根呀。');
 house(A,'2007-05-21 11:34','正准备去楼下借一面镜子。');
 house(E,'2009-05-26 10:21','车上的别拆，我送根竹竿来给你。');
 house(A,'2013-06-02 14:06','方角糖拿走一半了。另一半我挂楼下窗口，跑操场的小姑娘能拿另一角比一比。',[['penAir-4','昨天当中剪开的一刀']]);
 house(C,'2013-06-02 15:15','我回去跟爸爸说，这回就拿咱家那只带表的手比。');
 house(A,'2019-07-23 09:53','翻一张见一次我那根白胶带。今天本来打算换的，再留一阵吧。');

 const home=post('nphCase','home','大伙儿从这里进，门口有两栏相片',B,'2009-05-25 17:41',
  '左边冲印，右边随便看。刚学会拿一张相片分开来登。不方便在网上露脸的，拿手举个东西给我看，镜头往上移一点。',
  '半格相铺','网络相册 图片切片 冲印袋 小图上传',[['nphRoll','左边的冲印袋'],['nphSleeve','右边挑的样张'],['nphDesk','搬完家的九格相册']],{skin:'pixel'});
 home(H,'2009-05-25 17:48','我举了鞋，散会忘记放下来。');
 home(B,'2009-05-25 17:50','你站着那只脚抬起来，再给我看看鞋底。');
 home(C,'2013-06-03 11:20','我现在会画带叶子的橘子了。要不要给橘子做一排小图？');
 home(B,'2013-06-03 12:25','给我做个方的，贴在主页介绍旁边。');
 home(D,'2019-07-23 08:51','今天把照片全倒出来再装回去。原来冲印袋的长边能收两排，横着装，省一半纸。');
 home(B,'2019-07-23 10:19','已经收好。这次每家挑一小块放窗台，自己挑，不劳我剪。');

 const ink='#392d4d',teal='#155669',sea='#428db1',aqua='#85d1ce',red='#c73e48',scarlet='#fa6450',orange='#ee8729',gold='#ffc54f',cream='#ffecb8',ivory='#fffbed',green='#47976f',lime='#a2c166',slate='#4a5080';
 function pennant({line,poly,box,dot},x,y,h,side,c){
  line(x,y,x,y+h,ink,2);box(x,y,1,h,ivory);dot(x,y,2,2,gold);
  poly(ink,[x+side,y+2,x+side*22,y+7,x+side,y+13]);poly(c,[x+2*side,y+3,x+side*19,y+7,x+2*side,y+11]);
  box(x-1,y+Math.round(h*.63),3,3,ivory)
 }
 function chute({line,poly,box,dot},x,y){
  const cloth=[x-20,y+2,x-12,y-8,x-3,y-11,x+10,y-10,x+19,y-4,x+24,y+4,x+12,y+2,x+2,y+5,x-8,y+2];
  for(let l of [-20,-8,2,12,24])line(x+l,y+2,x+8,y+26,ink);
  poly(red,cloth);
  poly(ivory,[x-19,y+1,x-11,y-7,x-3,y-10,x+8,y-9,x+17,y-4,x+22,y+3,x+12,y+1,x+2,y+4,x-8,y+1]);
  poly(scarlet,[x-8,y+1,x-5,y-6,x,y-10,x+5,y-9,x+2,y-5,x+2,y+4]);
  poly(scarlet,[x+6,y-9,x+10,y-8,x+18,y-3,x+22,y+3,x+13,y+1]);
  line(x-19,y+1,x-10,y-6,scarlet,2);dot(x+8,y+26,2,2,gold)
 }
 Q.portrait('一高一矮两支旗',g=>{pennant(g,6,4,26,1,scarlet);pennant(g,26,15,15,-1,sea)});
 Q.portrait('对剪的方手帕',({poly,line,box})=>{
  poly(red,[3,3,27,3,3,27]);poly(teal,[29,6,29,29,6,29]);line(5,5,20,5,cream,2);
  for(let i=0;i<5;i++)box(7+4*i,28-4*i,2,2,ivory)
 });
 Q.portrait('塔尖旁边的白胶带',({poly,box,line})=>{
  box(2,10,15,20,sea);poly(ink,[0,12,10,3,20,12]);line(10,13,10,26,aqua,2);
  box(20,1,5,29,slate);box(18,11,9,10,ivory);line(18,17,26,14,orange,2)
 });
 Q.portrait('装在袋里的半圈跑道',({dot,box,poly})=>{
  box(2,4,28,24,ink);box(3,5,26,21,sea);dot(15,18,10,10,red);dot(15,18,7,7,ivory);dot(15,18,6,6,green);
  poly(cream,[2,13,29,19,29,27,2,27]);box(5,22,13,2,teal)
 });
 Q.portrait('套上方框的小橘子',({box,line,dot})=>{
  box(3,3,26,26,ink);box(5,5,22,22,cream);dot(16,17,8,7,orange);dot(14,14,4,2,gold);line(15,11,21,7,green,3)
 });
 Q.portrait('从掌心飞起来的伞',g=>{
  g.ctx.save();g.ctx.scale(.65,.65);chute(g,22,15);g.box(20,38,15,6,orange);g.ctx.restore()
 });

 // 一张完整的 180 × 120 底片。九格、找回的细部、窗台头像都从这里取景。
 let negative;
 function picture(){
  if(negative)return negative;
  const c=document.createElement('canvas'),g=art(c,180,120),{box,dot,poly,line,pt}=g;
  for(const [n,q] of ['#3682be','#4d9ed1','#64b3dd','#85cddd','#9edcd9','#c6e4cd','#f6dfac'].entries())box(0,10*n,180,10,q);
  dot(142,22,14,14,'#ffed9480');dot(142,22,11,11,'#fff19b');dot(142,22,9,9,ivory);
  for(let [x,y] of [[16,21],[25,18],[34,21],[48,24],[111,11],[122,14],[158,30],[168,28]]){
   dot(x,y,11,5,'#bee8df');dot(x-1,y-2,10,4,ivory);box(x-18,y+3,28,1,cream)
  }
  for(let x=0;x<180;x+=4){
   const y=Math.round(60+Math.sin(x*.07)*5+Math.cos(x*.19)*2);
   box(x,y,5,28,'#67a4a4');box(x,y+4,5,9,'#568a9c')
  }
  // 跑道尽头的水塔，露出来一排窗。
  box(135,34,16,36,teal);box(137,35,12,31,ivory);box(140,35,9,32,'#e6b06b');
  box(132,36,22,3,sea);poly(red,[130,36,143,26,156,36]);poly(scarlet,[131,35,143,27,143,35]);
  for(const t of [42,50,58])box(141,t,4,6,sea);
  for(const [x,y,w] of [[3,57,54],[44,52,35],[108,58,72]]){
   box(x,y,w,26,teal);box(x+1,y+1,w-2,24,cream);box(x-1,y,w+2,3,red);
   for(let q=0;q<2;q++)for(let i=0;i<w-6;i+=7){box(x+i+2,y+5+q*9,5,6,sea);box(x+i+2,y+5+q*9,2,6,aqua)}
   box(x,y+12,w,1,orange)
  }
  for(let x=0;x<182;x+=10){
   let y=72+Math.round(2*Math.cos(x));
   dot(x,y,9,7,teal);dot(x-1,y-2,7,6,green);dot(x-3,y-5,4,3,lime);box(x-1,y+3,2,10,ink)
  }
  box(0,81,180,18,'#8eb757');box(0,81,180,2,cream);
  for(let i=0;i<85;i++)box(i*37%180,84+(i*7)%14,2,1,i%3?green:cream);
  box(0,97,180,23,'#cb654b');box(0,108,180,12,'#e78157');
  for(let y of [96,106,119])line(0,y,179,y-4,ivory,2);
  for(let x of [0,11,21,33]){box(x,87,4,4,cream);box(x,91,5,4,sea)}
  pennant(g,15,38,65,1,scarlet);pennant(g,163,46,49,-1,sea);
  for(let x=0;x<180;x++){
   const y=Math.round(29+Math.sin(x/180*Math.PI)*10)-Math.floor(x/27);pt(x,y,teal);
   if(x%14===3)poly([red,cream,orange,lime,sea][(x-3)/14%5],[x,y,x+8,y,x+4,y+8])
  }
  // 冰车在树荫下。
  for(let x of [132,156]){dot(x,94,7,7,ink);dot(x,94,5,5,cream);dot(x,94,2,2,slate)}
  box(124,77,36,17,ink);box(125,78,34,14,ivory);box(125,74,32,4,sea);box(129,80,25,8,aqua);
  line(129,74,129,63,ink,2);line(155,74,155,63,ink,2);
  for(let i=0;i<6;i++)box(121+i*7,62,7,6,i%2?ivory:scarlet);box(136,82,12,4,cream);
  // 双臂从画框外伸来。左袖盖住伞绳，右边露出来一块刻了痕的表。
  const skin='#f4ad6e',shine='#ffd799',shadow='#c46c4e';
  poly(ink,[11,120,53,82,66,76,81,83,67,102,53,120]);
  poly('#3b609a',[14,120,54,84,62,80,77,83,63,104,50,120]);
  poly(sea,[14,120,54,84,64,80,28,120]);line(22,118,54,89,aqua,3);
  poly(ink,[68,81,71,69,79,62,89,56,95,57,94,64,84,71,88,73,95,73,94,78,80,86]);
  poly(skin,[69,81,73,69,84,61,90,59,93,60,82,70,84,75,93,75,81,84]);
  line(74,68,92,56,shadow,3);line(75,67,91,56,shine,2);line(80,70,94,61,shadow,2);
  line(80,73,91,65,skin,2);line(84,76,92,75,shine,1);
  poly(ink,[53,81,66,69,84,86,72,99]);poly(cream,[56,81,66,71,82,86,72,96]);line(61,78,76,92,sea,2);
  dot(68,81,6,6,ink);dot(68,81,5,5,ivory);dot(68,81,3,3,sea);
  poly(ink,[171,120,128,86,111,78,100,91,114,120]);
  poly('#25778c',[166,120,126,87,112,80,103,92,118,120]);poly(teal,[160,120,122,89,112,91,133,120]);
  poly(ink,[115,82,110,69,106,62,96,57,93,61,100,71,91,67,89,72,105,89]);
  poly(skin,[113,82,107,66,97,59,96,61,104,75,91,69,91,72,106,87]);
  line(109,68,105,61,shine,2);line(103,72,96,62,shadow);line(103,78,92,70,shine,2);
  line(105,92,120,78,cream,7);line(107,92,122,79,ink,4);
  dot(114,85,9,9,ink);dot(114,85,8,8,gold);dot(114,85,6,6,ivory);line(114,85,112,81,slate);line(114,85,118,87,slate);
  line(108,83,112,79,sea);line(109,84,113,80,sea);
  line(67,81,95,52,ivory,2);line(69,82,95,53,red);chute(g,87,27);
  // 背后更小的一双手，鼓完掌一边一个橘子。
  for(const x of [72,93]){
   line(x+2,120,x,109,ink,8);line(x+2,120,x,109,skin,6);
   dot(x,106,7,7,ink);dot(x,106,6,6,shine);for(let j=-2;j<2;j++)box(x+j*3+1,96+Math.abs(j),2,7,skin);
   dot(x,106,4,4,scarlet);dot(x,106,3,3,orange);box(x-2,104,2,1,gold);line(x,102,x+3,100,green,2)
  }
  negative=c;return c
 }

 const start='352148670';
 const edges=Array.from({length:9},(_,i)=>[i-3,i+3,i%3===0?-1:i-1,i%3===2?-1:i+1].filter(j=>j>=0&&j<=8));
 function swap(grid,i){
  const next=grid.split(''),j=grid.indexOf('0');next[j]=grid[i];next[i]='0';return next.join('')
 }
 function viable(grid){
  if(typeof grid!=='string'||grid.length!==9||grid.split('').sort().join('')!=='012345678')return false;
  let n=0;
  for(let i=1;i<9;i++)if(grid[i]!=='0')for(let j=0;j<i;j++)if(grid[i]<grid[j])n++;
  return n%2===0
 }
 Q.goodAlbum=s=>{
  if(!s||!viable(s.board)||!Number.isSafeInteger(s.steps)||s.steps<0||s.steps>1e8||![0,1,2].includes(s.crop)||
   s.steps%2!==s.board.indexOf('0')%2||(s.board===goal&&s.steps<10)||
   typeof s.undo!=='string'||!/^[0-8]{0,40}$/.test(s.undo)||s.undo.length>Math.min(40,s.steps))return false;
  let b=s.board;
  for(let j=s.undo.length-1;j>=0;j--){
   if(!edges[b.indexOf('0')].includes(+s.undo[j]))return false;
   b=swap(b,+s.undo[j])
  }
  return s.steps!==s.undo.length||b===start
 };
 const blank=()=>({board:start,steps:0,undo:'',crop:1});
 const state=()=>!S.guest&&Q.goodAlbum(S.tasks.nph)?S.tasks.nph:blank();
 // 从完整相片先记十五步内的盘面。玩家绕得再远，也可从当前位置向外找最近的交点。
 let near;
 function guide(board){
  if(!near){
   const todo=[goal];near=new Map([[goal,{count:0,cell:-1}]]);
   for(let i=0;i<todo.length;i++){
    const b=todo[i],d=near.get(b).count,z=b.indexOf('0');
    if(d===15)break;
    for(const tile of edges[z]){
     const next=swap(b,tile);
     if(!near.has(next)){near.set(next,{cell:z,count:d+1});todo.push(next)}
    }
   }
  }
  if(near.has(board))return near.get(board);
  const todo=[{board,cell:-1,d:0}],seen=new Set([board]);
  for(let i=0;i<todo.length;i++){
   const cur=todo[i];
   for(const tile of edges[cur.board.indexOf('0')]){
    const next=swap(cur.board,tile);
    if(seen.has(next))continue;
    const cell=cur.d===0?tile:cur.cell;
    if(near.has(next))return {cell,count:cur.d+1+near.get(next).count};
    seen.add(next);todo.push({board:next,cell,d:cur.d+1})
   }
  }
 }
 const detail=[[8,19,'左边的白胶带','小凳子借来的。扶旗的那位蹲下来，仍旧比小班的同学高一大截。'],
  [62,35,'袖口的圆框','右手是表，左袖那圈是伞绳穿过去的铜眼。爸爸在解绳，手帕还没飞走。'],
  [50,55,'一双橘子','八号橘子站在镜头跟前鼓掌。刚画到一半的叶子，这下两只手都有了。']];
 function print(c,n){
  const [x,y]=detail[n];const g=art(c,64,64);g.ctx.drawImage(picture(),x,y,64,64,0,0,64,64);return c
 }
 Q.albumPrint=()=>{const s=state();if(s.board===goal)return print(document.createElement('canvas'),s.crop)};
 const button=(key,label,val='',props='')=>b('nph'+key,label,val,'nph-key',props);
 const photo=()=>'<canvas width="180" height="120" data-nph="all" role="img" aria-label="两只手正在解开绕在袖口的手帕伞，跑道边一高一低两面旗"></canvas>';
 const zoom=n=>`<canvas width="64" height="64" data-nph="z${n}" role="img" aria-label="${detail[n][2]}"></canvas>`;
 const bits=['空格','云边和一串小旗','飘起来的红白手帕','水塔顶上的太阳','贴白胶的长杆','披蓝袖的左手','向左飞的小旗和水塔','蓝袖子和左半圈跑道','两只画着橘子的小手','三轮车后轮和跑道'];
 const pos=i=>Number.isInteger(i)?(Math.floor(i/3)+1)+' 行 '+(i%3+1)+' 列':'';
 function board(s){
  const hole=s.board.indexOf('0'),v=prefs(),tip=v.nphTip;
  const cells=Array.from(s.board,(d,i)=>{
   if(d==='0')return `<span class="nph-space" aria-label="空格在第 ${pos(i)}"><canvas data-nph="hole" width="60" height="40" aria-hidden="true"></canvas></span>`;
   const live=edges[hole].includes(i),n=+d>4?+d+1:+d;
   const name=pos(i)+'，'+bits[n]+(live?'，可移入空格':'，与空格不相邻');
   return `<button type="button" class="nph-tile${live?' nph-live':''}${tip?.cell===i?' nph-hint':''}" data-act="nphTile" data-val="${i}" aria-label="${name}" title="${name}"><canvas width="60" height="40" data-nph="${n-1}" aria-hidden="true"></canvas></button>`
  }).join('');
  const msg=tip?'最快还要 '+tip.count+' 步，先点第 '+pos(tip.cell)+' 的红框。':v.nphNote||'空格在第 '+pos(hole)+'，选金边那几张。';
  return `<div class="nph-board" role="group" aria-label="推格相册">${cells}</div><div class="nph-tools">
    <strong>西堤小班　·　${s.steps} 步</strong><p class="nph-msg" role="status">${msg}</p>
    <div class="nph-strip">${button('Help','问下一步')+button('Undo','退一步','',s.undo?'':'disabled')+button('Sample',v.nphSample?'收起小图':'看小图','',`aria-expanded="${!!v.nphSample}"`)+button('Reset','从头摆')}</div>
    ${v.nphSample?`<div class="nph-thumb">${photo()}</div>`:'<small>点相邻的格子，或用方向键移动空格。</small>'}</div>`
 }
 function gift(s){
  return `<div class="nph-finish">${photo()}<strong>原图回来了　·　${s.steps} 步</strong></div>
   <div class="nph-gift"><div class="nph-strip">${['旗杆','手腕','手心'].map((label,i)=>button('Look',label,i,`aria-pressed="${s.crop===i}"`)).join('')}</div>
   <div class="nph-lens" role="status">${zoom(s.crop)}<div><b>${detail[s.crop][2]}</b><p>${detail[s.crop][3]}</p></div></div>
   <small>${Q.practicing()?'这回换的照片只在重玩时保留。':'这格记在小屋的窗台相册里。'}</small>
   <div class="nph-links">${a('imeTin-4','八号橘子喊爸爸来认了')+a('penMeet-6','去找扶旗的人')}</div></div>`
 }

 function block(r){
  if(r.id==='nphDesk'&&!S.guest){
   const s=state();
   return `<section class="nph" aria-label="九宫格相册">${s.board===goal?gift(s):board(s)}</section>`
  }
  if(['nphSleeve','nphFlag','nphDesk'].includes(r.id)){
   const guest=r.id==='nphDesk',flag=r.id==='nphFlag';
   return `<figure class="nph-stub">${zoom(flag?0:1)}<figcaption>${flag?'棚口试照　·　白胶下面还有一长截。':'冲印铺的小图　·　谁有露出手心的那一截？'} ${guest?'请回校对席拼照片。':a('nphDesk','试试相册上的拼图')}</figcaption></figure>`
  }
  if(!['imeTin-4','penMeet-6'].includes(r.id)||state().board!==goal)return '';
  const one=r.id==='imeTin-4';
  return `<aside class="nph-return">${zoom(one?2:0)}<div><strong>${one?'八号橘子':'风向袋'}</strong>
   <p>${one?'爸爸让我看最下面的小手。他说拍照那会儿我还不会吹口哨，拍一下手算一声开跑，他就把手帕往天上送。':'另一半小旗还给她了。她在上头添了两只橘子，挂在门口。高的看风，低的给孩子看。'}</p>${a('nphDesk','再看一眼那两只手')}</div></aside>`
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('canvas[data-nph]')){
   const id=c.dataset.nph;
   if(id==='hole'){
    const g=art(c,60,40);g.box(0,0,60,40,ink);g.ctx.save();g.ctx.translate(15,6);g.ctx.scale(.6,.6);chute(g,22,15);g.ctx.restore()
   }else if(id==='all')art(c,180,120).ctx.drawImage(picture(),0,0);
   else if(id.startsWith('z'))print(c,+id[1]);
   else art(c,60,40).ctx.drawImage(picture(),(+id%3)*60,Math.floor(+id/3)*40,60,40,0,0,60,40)
  }
  const pad=el.querySelector('.nph-board');
  if(pad)pad.onkeydown=e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
   const z=state().board.indexOf('0'),offset={ArrowUp:-3,ArrowDown:3,ArrowLeft:-1,ArrowRight:1}[e.key];
   e.preventDefault();if(edges[z].includes(z+offset))pad.querySelector('[data-val="'+(z+offset)+'"]')?.click()
  }
 }
 function action(key,val,btn){
  if(!key.startsWith('nph'))return false;
  const root=btn.closest('.nph');
  if(S.guest||!root||here().id!=='nphDesk')return true;
  let s=state();
  const i=+val,z=s.board.indexOf('0'),v=prefs();
  let focus='[data-act='+key+']';
  delete v.nphTip;delete v.nphNote;
  if(s.board===goal){
   if(key!=='nphLook'||![0,1,2].includes(i))return true;
   s.crop=i;focus='[data-act=nphLook][data-val="'+i+'"]'
  }else if(key==='nphTile'){
   if(edges[z].includes(i)){
    s.undo=(s.undo+z).slice(-40);s.board=swap(s.board,i);s.steps++;
    focus=s.board===goal?'[data-act=nphLook][aria-pressed=true]':'[data-act=nphTile][data-val="'+z+'"]'
   }else{
    v.nphNote='够不着空格。先点紧挨小伞的那几张。';focus='.nph-live'
   }
  }else if(key==='nphUndo'&&s.undo){
   const n=+s.undo.at(-1);s.undo=s.undo.slice(0,-1);s.board=swap(s.board,n);s.steps--;
   if(!s.undo)focus='.nph-live'
  }else if(key==='nphSample')v.nphSample=!v.nphSample;
  else if(key==='nphReset'){s=blank();focus='.nph-live'}
  else if(key==='nphHelp'){v.nphTip=guide(s.board);focus='.nph-hint'}
  else return true;
  S.tasks.nph=s;root.innerHTML=s.board===goal?gift(s):board(s);hydrate(root);
  focusChoice(root.querySelector(focus));
  if(root.offsetHeight+6<paper.clientHeight)root.scrollIntoView({block:'nearest'});
  persist();return true
 }
 Q.modules.push({block,hydrate,action})
})();
