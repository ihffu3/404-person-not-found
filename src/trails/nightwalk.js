// 西塘听友会的夜跑贴。底图由玩家沿街点亮，路上没有倒计时。
(()=>{
 'use strict';
 const A='半步远',B='小白线',C='荧光条',D='砖缝里',E='一寸粉笔',F='电波糖',G='卷边地图',L='莲子芯';
 function page(id,site,title,who,at,text,board,tags,links,extra={}){
  Q.page(id,site,title,who,at,text,{board,tags,links,...extra});
  return (name,time,body,more=[])=>Q.reply(id,name,time,body,more)
 }
 (Q.more['flyLater-8']??=[]).push(['jogVest','剩的那件，后腰缝了个口袋']);
 (Q.more['blbBrick-7']??=[]).push(['jogLamp','一盏灯，数出九顶帽子']);
 (Q.more['tgmChalk-8']??=[]).push(['jogBlue','把蓝墙的圈挪到外头']);
 Q.echoPlace(C,t=>t.jog?.sent?.some(Boolean),'flyLater-8','荧光条替你翻了一回口袋');
 Q.echoPlace(D,t=>t.jog?.sent?.some(Boolean),'blbBrick-7','砖缝里来数灯下的人头');
 Q.echoPlace(E,t=>t.jog?.sent?.[1],'tgmChalk-8','墙上画好了你跑过的三圈');

 const lamp=page('jogLamp','radio','有谁趴窗台上替我数数，路灯底下几个人',A,'2015-05-01 18:17',
  '带队从茶亭出发。头顶一盏灯，跑完一圈回去收帽子，收上来六顶。卖莲子的说灯底下至少有九顶，她喊了九回慢点。',
  '街巷报时','帽子 弯道 队尾 长跑 灯下的人',[['blbBrick-7','家里那张算术题'],['jogLap','队伍的末尾长什么样'],['jogBlue','后来把道画到墙上'],['jogDesk','动手把灯连起来']]);
 lamp(L,'2015-05-01 18:29','七声。最后两声是喊端着碗过马路的我奶奶。');
 lamp(A,'2015-05-01 18:44','那还多一个。');
 lamp(D,'2015-05-01 19:16','你回过头没有？有个戴蓝帽子的半道回来找你，找到分岔的灯下又跟着跑了。');
 lamp(A,'2015-05-01 19:42','我啊。蓝帽子交到我手里，我数的时候拿头戴着呢。');
 lamp(F,'2015-05-01 20:02','明早替我把这段再说一遍。题目先播出去，答案等下课。');
 lamp(D,'2015-05-02 06:48','我弟已经蹲在收音机跟前了。请把“我啊”这两个字放慢点，怕他认不出自己的声音。');

 const meeting=page('jogFirst','radio','要不要在西塘加个听众席，站着也行',F,'2008-07-04 16:22',
  '有两拨人拿着小收音机追昨晚的球赛。拐进蓝墙脚下，前面那拨已经举起手来，后面刚听到这球要罚。两台机子一块儿摆，差好几步。',
  '听众来信','听球 蓝墙 小收音机 夜班电台 听友',[['jogWire','靠墙那根白绳'],['jogAir','黑板上的送水单']]);
 meeting(B,'2008-07-04 16:53','举手叫我停一停。前头的人要系鞋带，一齐转过身来等他。');
 meeting(F,'2008-07-04 17:06','当时我在亭子里，个个举着手，害我先跟人说进啦。');
 meeting(C,'2008-07-04 17:29','给你留一个听众席。自带折叠凳，听见“站起来”就得把凳子带着跑。');
 meeting(B,'2008-07-04 19:10','下场还来吗？我们到下半场才一起坐下。凳子给人垫收音机了。');

 const vest=page('jogVest','dv','举手。晾在茶亭的第三件背心我借走啦',B,'2023-07-10 17:36',
  '给队尾拍张照。小孩走着走着就要停，停下来看见反光的两道白线，认准这是最后一个，牵着衣裳一块儿回来。我以前就这么回的家。',
  '街头随拍','反光背心 后腰 合影 领跑 校外队',[['flyLater-8','晾衣绳那头还在问'],['jogLamp','帽子交给谁'],['jogDesk','今晚你穿，茶亭出发']]);
 vest(C,'2023-07-10 17:51','摸摸腰后有没有一个小口袋，能装两枚钱。');
 vest(B,'2023-07-10 18:09','摸到一张纸。又捏一下，三条绿豆荚。');
 vest(L,'2023-07-10 18:14','完了。我奶奶前天还说谁家今年豆子结得扁，我说送来给我搭碗沿。');
 vest(E,'2023-07-10 19:25','纸给我看看。是三条挨在一起的吗？');
 vest(B,'2023-07-10 19:54','挨着。拿到灯底下一看，最左边那个圈上写着“还碗”。');
 vest(A,'2023-07-11 05:55','改过。背心一直借，到谁手里，谁就添个地方。');

 const blue=page('jogBlue','pic','蓝墙上新画的豌豆，接着第三圈跑会到哪',E,'2023-07-13 15:24',
  '照口袋里的图分色。黄的从茶亭出来，红的贴着水走，最小那颗绿的，底下写着半个“送”字。我嫌板面窄，省了两道，结果回不了家了。',
  '暑期墙报','三圈 线路图 豌豆 送水',[['tgmChalk-8','小的那一圈跑得快些吗'],['jogVest','衣裳里翻出来的纸'],['jogDesk','看三圈怎么接回去']]);
 blue(G,'2023-07-13 15:47','看懂了！“送”后面大概有个“我”。夜里收摊，谁家小孩都能在队尾捎一程。');
 blue(B,'2023-07-13 16:06','送壶。我爸的小摊在边上，从那儿出发容易，绕回来要顶着一壶水。');
 blue(A,'2023-07-13 16:50','别顶了，帽子得还我。上面码着大小号，下一班还要用。');
 blue(E,'2023-07-13 17:21','已经擦掉两条弯路。灯下的岔口我多描了一次，这样才走得通。');
 blue(G,'2023-07-13 17:40','给路灯也留条反光的背心。隔着街就认得出你画的那一盏。');

 const air=page('jogAir','radio','一号茶摊，今天的水送到第三个弯',B,'2016-08-20 19:29',
  '请报路况那位帮我捎句话，第一趟喝过水的，盖子别交回来。壶上一个盖子，桌上几十只杯，刚才收上来五个壶盖。',
  '交通台借话筒','听友 送水 旧茶摊 弯路 水壶',[['jogWire','拿哪只盖换的'],['jogFirst','蓝墙底下听一场球'],['jogDesk','电台留了一张旧图']]);
 air(L,'2016-08-20 19:42','接过来的包袱里有一只，盖子上缝了根红线，顺着线拖出一只壶。');
 air(F,'2016-08-20 20:07','找盖子的听众先别挂。我替人问一下，谁家盛水用的酱油瓶子？');
 air(A,'2016-08-20 20:14','我们队尾有个闻着味一直打听什么时候开饭的。');
 air(B,'2016-08-20 21:05','破案了。这排水壶都是拿酱油瓶去换的。盖上的字让我爸嫌难看，拿膏药布一蒙，今晚晒化了。');
 air(F,'2016-08-20 21:50','黑板上的送水单收回，明晚换我。请最后一个过弯的人把我带上。');

 const desk=page('jogDesk','radio','听友会夜跑　·　把街灯一笔跑完',A,'2023-07-15 18:27',
  '从茶亭出发，沿虚线把每条街跑一遍，回茶亭交背心。灯下可以碰两次面，走亮的路就别重跑啦。',
  '听众活动室','夜跑 夜泡 反光夜跑 跑步地图 一笔跑完 西塘 听友会 陪跑 一笔画 反光背心 夜跑路线 送水 走街 小路',[['jogLamp','灯下到底几个人'],['jogBlue','三颗豌豆从哪儿来'],['jogAir','水往哪儿送']]);
 desk(D,'2023-07-15 18:51','想抄近路先告诉我。上回有个小孩把鞋一脱，光脚从我出的题上跑了过去。');
 desk(A,'2023-07-15 19:14','灯底下撞见过自己？两条道都来过就对了。');
 desk(L,'2023-07-15 19:29','跑完小圈也能吃上热的。碗放左手，右手给下一位腾出来。');
 desk(E,'2023-07-15 20:41','三圈的画好了给我留一份，贴墙上。小的和大的都给盖一样的戳。');

 Q.people[A]={id:'jogLap',ico:'moon',sig:'落半步，刚好看清前边谁掉了鞋。',online:'绕到下一盏灯下',hobby:'带孩子沿西塘跑夜路，收队之前数帽子',friends:[D,B,C,F],avatars:['2008 六顶蓝帽子','2015 分岔口的灯','2023 穿背心的小路']};
 Q.people[B]={id:'jogWire',ico:'star',sig:'跑得慢正好替人送水。',online:'盖子寄存处',hobby:'替茶摊补桌布，留着听球赛的旧机子',friends:[A,C,L,E],avatars:['2008 系鞋带的手','2016 红线缠的壶','2023 后腰的三颗豆']};
 Q.doorbell.jogLap=['慢点，后边跟着个小尾巴，瞧见了吗？','刚过路灯，一下出来俩。','那你停一小会儿。两个影子合到一块，就能看见他把你的帽子戴走了。','jogLamp-4','谁多算了一顶'];
 Q.doorbell.jogWire=['壶拿稳了，先给跑第几的倒？','靠墙边坐着的，先给他喝一口。','行，我也坐一下。开赛我蹲这儿系了个鞋带，系到最后一个人跑完还没解开。','jogFirst-1','那根老鞋带'];

 const lap=page('jogLap','home','排最后怎么也拿了红旗',A,'2008-06-02 17:36',
  '学校操场修一半，把我们放到外面跑。拐过两道弯，旗子一根根往后传。到我手上，前头那群人一下全往我这边过来了。谁知道中间老师吹了什么？',
  '我的脚底板','领队 末尾 茶亭 蓝帽子',[['jogLamp','七年以后我也吹上了'],['jogDesk','沿着灯跑一遍']],{skin:'lotus'});
 lap(D,'2008-06-02 17:59','调头。早上叫你带回来的种子袋呢？');
 lap(A,'2008-06-02 18:12','袋子没动过。旗杆借我拿来压了一下，外头全是绿的，我以为你要我数豌豆。');
 lap(B,'2008-07-05 09:35','跟你后面跑的那个昨天在蓝墙边上听球。我把白鞋带还他了。');
 lap(A,'2015-05-01 21:00','现在站到前面去了，一转过身又看见队尾的自己。晚上收了一袋子帽子，一顶水淋淋的。');
 lap(A,'2023-07-11 06:15','红旗褪成粉的了。早上交给裁背心那家做个补丁，我还站在队伍最后。');

 const wire=page('jogWire','home','白线不要剪，另一头还有人',B,'2008-07-06 13:41',
  '爸给两只球鞋换绑带，拿了整一卷白线过来。绑一只，好。另一只，好了。两只鞋的主人一人坐一条板凳，都不敢先走。',
  '茶摊后面','送水 一卷白线 收音机',[['jogFirst','两拨人在等什么'],['jogVest','晾在绳上的背心']],{skin:'lemon'});
 wire(C,'2008-07-06 14:03','把凳子挪近点。下回两人一条腿，一起拿第一。');
 wire(B,'2008-07-06 14:10','总算松开了。回来的时候看见线又绷得紧紧的，拿来给收音机吊根天线。');
 wire(B,'2016-08-21 10:37','水送完了，还有人来还盖子。酱油两个字让人描红了，一个盖子上只有一个字。');
 wire(A,'2016-08-21 12:12','各一半，我给你换了双鞋带。');
 wire(B,'2023-07-15 21:01','有件背心晾在门外，影子刚好在我家电台上。音量往右拧两格，看见一条发亮的小路。');

 const night='#181c3f',ink='#292542',berry='#c95460',fire='#ff995e',sun='#ffdc7d',snow='#fff8ce',leaf='#8ce5b8',sea='#267b89',lav='#9b97df';
 function hat(g,x,y,col){
  g.dot(x,y,4,3,ink);g.dot(x,y,3,2,col);g.box(x-3,y+1,10,2,ink);g.box(x-2,y+1,8,1,col);g.pt(x-1,y-1,snow)
 }
 Q.portrait('六顶蓝帽子',g=>{
  g.box(1,1,30,30,night);
  for(let i=0;i<6;i++)hat(g,8+i%2*13,7+Math.floor(i/2)*9,i===2?leaf:lav)
 });
 Q.portrait('分岔口的灯',g=>{
  g.box(1,1,30,30,ink);g.poly('#725280',[2,30,13,12,18,12,30,30]);
  g.box(14,6,3,20,night);g.glow(15,8,14,fire);g.dot(15,8,5,5,sun);g.dot(15,8,3,3,snow);
  g.line(14,19,6,29,sun);g.line(17,19,24,29,leaf);hat(g,18,22,lav)
 });
 Q.portrait('穿背心的小路',g=>{
  g.poly(ink,[5,4,12,2,16,11,20,2,27,4,26,11,30,14,30,29,2,29,2,14,6,11]);
  g.poly(fire,[7,5,11,4,16,15,21,4,25,5,24,12,28,15,28,27,4,27,4,15,8,12]);
  g.box(5,17,22,4,snow);g.box(5,23,22,2,sun);g.box(15,14,2,14,berry);g.line(8,6,12,17,snow,2);g.line(22,6,18,17,snow,2)
 });
 Q.portrait('系鞋带的手',g=>{
  g.poly(ink,[4,8,16,6,21,15,29,19,31,27,2,27]);
  g.poly(berry,[5,10,15,8,19,16,27,20,28,23,4,23]);g.box(4,24,25,2,snow);
  for(let j=0;j<3;j++)g.line(12+j*3,14+j*2,16+j*3,11+j*2,snow,2);
  g.dot(23,7,5,4,ink);g.dot(23,7,4,3,sun);g.line(24,6,18,14,fire,2)
 });
 Q.portrait('红线缠的壶',g=>{
  g.dot(22,15,8,8,ink);g.dot(22,15,6,6,snow);g.box(3,6,18,24,ink);g.box(4,8,16,19,sea);
  g.box(7,1,10,6,ink);g.box(8,2,8,3,sun);g.box(4,9,16,4,leaf);g.line(23,16,13,2,berry,2);g.star(11,20,snow,3)
 });
 Q.portrait('后腰的三颗豆',g=>{
  g.box(2,4,28,24,ink);g.box(4,6,24,20,fire);g.box(4,10,24,4,snow);
  for(let x=9;x<=23;x+=7){g.dot(x,15,3,6,ink);g.dot(x,15,2,5,leaf);g.pt(x,12,snow)}
  g.box(6,16,20,9,berry);g.line(7,17,25,17,sun)
 });

 // 三块跑道共用两个路口。每条路有编号，同一盏灯可以再来，走过的路不能反走。
 const maps=[
  {name:'茶亭小圈',spots:[[31,75,'茶亭'],[31,22,'荷花池'],[156,22,'水塔'],[156,75,'双头灯'],[285,75,'蓝墙'],[285,130,'木桥'],[156,130,'豆摊']],tour:[0,1,2,3,4,5,6,3,0]},
  {name:'蓝墙三圈',spots:[[31,75,'茶亭'],[31,22,'荷花池'],[116,22,'水塔'],[116,75,'双头灯'],[207,75,'路牌'],[207,130,'木桥'],[116,130,'豆摊'],[207,22,'球场'],[285,22,'水壶铺'],[285,75,'蓝墙']],tour:[0,1,2,3,4,7,8,9,4,5,6,3,0]}
 ];
 const dirs={up:'上',right:'右',down:'下',left:'左'};
 const pair=(a,b)=>a<b?a*16+b:b*16+a;
 for(const m of maps){
  m.edges=new Map();
  for(let i=1;i<m.tour.length;i++){
   const a=m.tour[i-1],b=m.tour[i];m.edges.set(pair(a,b),[a,b])
  }
 }
 function options(m,path){
  const at=path.at(-1),[x,y]=m.spots[at],used=new Set(path.slice(1).map((p,i)=>pair(path[i],p))),next=[];
  for(const [edge,[a,b]] of m.edges){
   if(used.has(edge)||a!==at&&b!==at)continue;
   const id=at===a?b:a,[nx,ny,name]=m.spots[id];
   next.push({id,name,dir:nx>x?'right':nx<x?'left':ny<y?'up':'down'})
  }
  return next
 }
 const done=(m,path)=>path.length===m.tour.length&&path.at(-1)===0;
 function allowed(m,path){
  if(!Array.isArray(path)||path[0]!==0||path.length>m.tour.length)return false;
  const used=new Set();
  for(let i=1;i<path.length;i++){
   if(!Number.isInteger(path[i])||!m.spots[path[i]])return false;
   const edge=pair(path[i-1],path[i]);
   if(!m.edges.has(edge)||used.has(edge))return false;
   used.add(edge)
  }
  return true
 }
 Q.goodJog=s=>!!s&&[0,1].includes(s.map)&&Array.isArray(s.paths)&&s.paths.length===2&&Array.isArray(s.sent)&&s.sent.length===2&&
  maps.every((m,i)=>allowed(m,s.paths[i])&&(s.sent[i]===null||allowed(m,s.sent[i])&&done(m,s.sent[i])));
 const state=()=>!S.guest&&Q.goodJog(S.tasks.jog)?S.tasks.jog:{map:0,paths:[[0],[0]],sent:[null,null]};
 // 提示只指出安全的下一步，走进死路则回到最近还能走完的岔口。
 const canFinish=(m,path)=>done(m,path)||options(m,path).some(s=>canFinish(m,path.concat(s.id)));
 function fork(m,path){
  for(let n=path.length-1;n>0;n--){
   const prefix=path.slice(0,n);
   if(options(m,prefix).length>1&&canFinish(m,prefix))return prefix
  }
  return [0]
 }
 const W=320,H=154;
 function tea(g,x,y){
  g.box(x-10,y-11,21,13,night);g.box(x-8,y-9,17,10,sun);
  for(const z of [-8,-1,7])g.box(x+z,y-10,2,11,berry);
  g.poly(night,[x-15,y-10,x,y-23,x+15,y-10]);g.poly(berry,[x-11,y-11,x,y-20,x+11,y-11]);g.box(x-14,y-12,29,2,fire);
  g.box(x-11,y,23,2,ink);g.line(x,y-24,x,y-19,night)
 }
 function town(m){
  if(m.back)return m.back;
  const g=art(null,W,H),{box,line,pt,dot,poly,grad,star}=g;
  grad(0,H,'#211c47','#353667','#164862');
  // 运河旁石驳岸，左下角是收队喝水的茶亭。
  poly('#17284b',[0,110,45,105,80,110,136,84,240,100,320,93,320,154,0,154]);
  poly('#246480',[0,113,45,108,80,113,136,87,240,103,320,96,320,154,0,154]);
  for(let k=0;k<120;k++)box((47*k+3)%W,115+k*29%39,2+k%9,1,['#347a93','#41959e','#1b5279','#236181'][k%4]);
  for(const x of [42,53,278,291])for(let n=0;n<8;n++)box(x+n%3*2,114+n*4,7-n%4,1,n%2?fire:sun);
  for(let n=0;n<34;n++){
   let x=4+11*n,y=n%2===0?96:60;
   const h=9+17*n%23,w=9+n%3;
   box(x,y-h,w,h,night);box(x+1,y-h+1,w-2,h-2,['#62496e','#39365b','#464979'][n%3]);
   box(x+2,y-h-3,w-5,3,night);box(x+1,y-h,w-2,1,lav);
   for(let j=1;j<h-4;j+=5)for(let a=2;a<8;a+=4)box(x+a,y-h+j+1,2,3,(13*n+j+a)%7<2?sun:night)
  }
  for(const x of [4,8,50,69,78,88,100,136,148,227,263,300,310]){
   const y=x%3?99:62;
   box(x,y-6,3,8,night);dot(x,y-9,5,7,night);dot(x,y-10,4,5,'#276676');dot(x-1,y-12,2,3,'#469e91')
  }
  tea(g,40,99);g.box(60,99,15,2,night);g.box(61,97,12,2,fire);
  for(const x of [62,72])box(x,100,2,5,night);
  dot(172,42,11,11,sun);dot(176,38,10,10,'#38355a');
  for(const x of [182,191,164,201])star(x,20+7*x%23,snow,1);
  box(254,89,22,7,ink);box(255,87,20,6,lav);box(255,87,20,1,snow);
  for(const x of [13,83,264,292]){box(x,82,1,20,night);dot(x,81,2,2,sun);g.glow(x,81,7,'#ffe29cab')}
  for(const x of [m.spots[6][0],m.spots[5][0]]){
   box(x-6,101,13,22,night);for(let y=101;y<123;y+=3)box(x-5,y,11,2,'#916b73')
  }
  // 深色路床，短虚线是还没走过的方向。
  for(const [i,j] of m.edges.values()){
   const [x,y]=m.spots[i],[X,Y]=m.spots[j];line(x-4,y-4,X-4,Y-4,night,9);line(x-3,y-3,X-3,Y-3,'#494474',7);
   const n=Math.max(Math.abs(x-X),Math.abs(y-Y));
   for(let k=0;k<n;k+=7){const u=x+k*(X-x)/n,v=y+k*(Y-y)/n;box(u-1,v-1,3,2,'#dcd6f0')}
  }
  m.back=g.c;return m.back
 }
 function draw(canvas,m,path,guide=-1){
  const g=art(canvas,W,H),{ctx,line,box,pt,dot,poly,star}=g,last=path.at(-1),next=options(m,path);
  ctx.drawImage(town(m),0,0);
  for(let i=1;i<path.length;i++){
   const [x,y]=m.spots[path[i-1]],[X,Y]=m.spots[path[i]];
   line(x-2,y-2,X-2,Y-2,'#a64c64',5);line(x-1,y-1,X-1,Y-1,fire,3);line(x,y,X,Y,snow);
   const a=(x+X)/2,b=(y+Y)/2;
   ctx.save();ctx.translate(Math.round(a),Math.round(b));ctx.rotate(Math.atan2(Y-y,X-x));
   poly(night,[-3,-5,5,0,-3,5]);poly(sun,[-2,-3,3,0,-2,3]);ctx.restore()
  }
  for(let i=0;i<m.spots.length;i++){
   const [x,y]=m.spots[i],seen=path.includes(i),open=next.some(c=>c.id===i);
   if(open){dot(x,y,10,10,leaf);dot(x,y,8,8,ink)}
   dot(x,y,7,7,night);dot(x,y,5,5,seen?fire:open?leaf:lav);dot(x,y,3,3,seen?snow:night);
   if(i===0){box(x-15,y-17,2,19,night);box(x-15,y-17,1,19,snow);poly(fire,[x-14,y-17,x-3,y-14,x-14,y-9])}
   if(i===guide)for(let r of [-1,1])for(let s of [-1,1])star(x+r*9,y+s*9,snow,2);
   if(i===last){
    g.glow(x,y,16,'#ffc866bf');box(x-4,y-3,9,11,night);box(x-3,y-2,7,8,fire);
    box(x-3,y,7,2,snow);box(x-3,y+4,7,1,snow);box(x-6,y-2,2,6,sun);box(x+5,y-2,2,6,sun);
    box(x-3,y+6,2,4,ink);box(x+2,y+6,2,4,ink);dot(x,y-5,4,4,night);dot(x,y-5,3,3,fire);
    hat(g,x-1,y-9,leaf);pt(x+1,y-5,night)
   }
  }
  canvas.setAttribute('aria-label',m.name+'，共 '+m.edges.size+' 段。'+path.map(i=>m.spots[i][2]).join('、'))
 }

 const frame='<canvas width="320" height="154" role="img" aria-label="西塘灯下夜跑图"></canvas>';
 function jogPanel(){
  const cmd=(name,label,v='',cls='tool',more='')=>b('jog'+name,label,v,cls,more);
  return `<section class="jog" aria-label="西塘路线接力">
   <div class="jog-top"><div role="group" aria-label="换跑道">${maps.map((m,i)=>cmd('Map',m.name,i)).join('')}</div><span></span></div>
   <div class="jog-wrap">
    <div>
     <div class="jog-board" role="group" tabindex="0" aria-label="用方向键走到下一盏灯，退格键退一步">${frame}<div class="jog-lamps"></div></div>
     <div class="jog-legend">点绿圈或按方向键走　·　小旗是茶亭</div>
    </div>
    <div class="jog-play">
     <div class="jog-status" role="status"></div>
     <div class="jog-pad" role="group" aria-label="选方向">${Object.entries(dirs).map(([dir,name])=>cmd('Dir',name,dir)).join('')}</div>
     <div class="jog-help">${cmd('Undo','退一步')}${cmd('Hint','借个光')}${cmd('Reset','重走')}</div>
     ${cmd('Fork','退回岔口','','primary','hidden')}${cmd('Send','交背心','','primary','hidden')}
    </div>
   </div>
   <div class="jog-results"></div>
  </section>`
 }
 function block(r){
  if(r.id==='jogDesk')return S.guest?'<aside class="jog-preview" data-jog-example>'+frame+'<span>领跑人留下的图。回校对席再借一件背心。</span></aside>':jogPanel();
  if(S.guest||!['flyLater-8','blbBrick-7','tgmChalk-8'].includes(r.id))return '';
  const s=state(),isWall=r.id==='tgmChalk-8',n=(isWall||s.sent[1]&&(!s.sent[0]||s.map===1))?1:0;
  const path=s.sent[n];if(!path)return '';
  const edge=path[1]===1?'水塔':'双头灯';
  const voices={
   'flyLater-8':[C,'你从'+edge+'那头过来的吧，背心后面沾着'+(path[1]===1?'一粒小莲子':'半张卖豆子的纸')+'。没舍得掸，收进口袋里了。','blbBrick-7','去数帽子'],
   'blbBrick-7':[D,'弟弟拿手比过啦，说你在双头灯下面经过两趟。'+(n?'路牌那头也有两个你。我再借三顶帽子，刚好能把你们都装下。':'给你记两次名，好让你多领一碗莲子。'),'flyLater-8','看口袋里装了什么'],
   'tgmChalk-8':[E,'那条最瘪的也跑完啦！我把你走的方向全描到蓝墙上，明早两个班照着箭头走。下了雨就来借你的图再画一回。','blbBrick-7','题目谁算对了']
  };
  const [who,text,to,name]=voices[r.id];
  return `<aside class="jog-letter" data-jog-lap="${n}">${frame}<div><b>${who} · 亭边回信</b><p>${text}</p>${a(to,name)}${a('jogDesk','回去换条路跑')}</div></aside>`
 }
 const arrows={up:'↑',down:'↓',left:'←',right:'→'};
 function update(root,s,say='',hint=null){
  const n=s.map,m=maps[n],path=s.paths[n],at=path.at(-1),next=options(m,path);
  const end=done(m,path),stuck=!end&&!canFinish(m,path);
  const node=act=>root.querySelector('[data-act=jog'+act+']');
  const buttons=act=>[...root.querySelectorAll('[data-act=jog'+act+']')];
  for(const tab of buttons('Map')){
   const i=+tab.dataset.val;
   tab.setAttribute('aria-pressed',i===n);
   tab.textContent=maps[i].name+(s.sent[i]?' ✓':'')
  }
  root.querySelector('.jog-top>span').textContent=m.spots[at][2]+'　'+(path.length-1)+' / '+m.edges.size+' 段';
  draw(root.querySelector('.jog-board canvas'),m,path,hint?.id);
  const lights=root.querySelector('.jog-lamps');
  if(lights.dataset.plan!==String(n)){
   lights.dataset.plan=n;
   lights.innerHTML=m.spots.map(([x,y,name],i)=>b('jogStep','',i,'jog-light',
    'title="'+name+'" tabindex="-1" style="left:'+x/W*100+'%;top:'+y/H*100+'%"')).join('')
  }
  for(const btn of buttons('Step')){
   const i=+btn.dataset.val,open=next.some(d=>d.id===i),name=m.spots[i][2];
   btn.setAttribute('aria-label',name+(i===at?'，现在的位置':open?'，能走':'，不能直达'));
   btn.setAttribute('aria-disabled',!open);btn.classList.toggle('jog-hint',hint?.id===i)
  }
  for(const btn of buttons('Dir')){
   const d=btn.dataset.val,to=next.find(o=>o.dir===d);
   btn.textContent=arrows[d]+(to?' '+to.name:'');
   btn.setAttribute('aria-label','往'+dirs[d]+(to?'到'+to.name:'，没有新路'));btn.setAttribute('aria-disabled',!to)
  }
  node('Undo').setAttribute('aria-disabled',path.length===1);
  node('Send').hidden=!end;node('Fork').hidden=!stuck;
  node('Hint').setAttribute('aria-disabled',stuck||end);
  const status=root.querySelector('.jog-status');
  status.textContent=say||(end?'一圈跑全，回到茶亭了。交背心领回信。':stuck?'身后还有没亮的街。退回岔口，走另一头。':path.length===1?'从小旗出发，走完所有虚线，回到茶亭。':'每条街只跑一次。'+(next.length>1?'灯下能再来，先绕一圈。':'顺着亮圈走。'));
  const out=root.querySelector('.jog-results'),kept=s.sent[n];
  if(!kept){out.replaceChildren();return}
  out.innerHTML=`<aside class="jog-letter jog-sent">${frame}<div><b>${m.name} · 走过的路已收到</b>
   <div class="choices">${a('flyLater-8','翻背心口袋')}${a('blbBrick-7','数一数帽子')}${n?a('tgmChalk-8','看看墙上的画'):b('jogMap','试跑蓝墙三圈',1,'jump')}${a('den','带回小屋')}</div></div></aside>`;
  draw(out.querySelector('canvas'),m,kept)
 }

 function move(root,key,val){
  if(!root||S.guest||here().id!=='jogDesk')return;
  const s=state(),m=maps[s.map],path=s.paths[s.map],next=options(m,path);
  let say='',hint=null,save=true;
  if(key==='jogMap'){
   if(![0,1].includes(+val))return;
   s.map=+val
  }else if(key==='jogHint'){
   if(canFinish(m,path))hint=next.find(t=>canFinish(m,path.concat(t.id)));
   if(hint)say='沿星光往'+dirs[hint.dir]+'走，下一盏在'+hint.name+'。';
   save=false
  }else if(key==='jogFork'){
   if(!canFinish(m,path))s.paths[s.map]=fork(m,path);
   say='回到岔口。先绕远处，再回茶亭。'
  }else if(key==='jogReset'){
   s.paths[s.map]=[0];say=s.sent[s.map]?'重新起跑。上次的图还在。':'回到茶亭，从小旗出发。'
  }else if(key==='jogUndo'){
   if(path.length>1)path.pop();else save=false
  }else if(key==='jogSend'){
   if(!done(m,path))return;
   s.sent[s.map]=path.slice();
   say=s.map?'蓝墙收下了三圈。下面是画画老师的回信。':'背心交回了，口袋里还有一张三圈图。'
  }else if(key==='jogDir'||key==='jogStep'){
   const step=next.find(t=>key==='jogStep'?t.id===+val:t.dir===val);
   if(step)path.push(step.id);
   else{
    save=false;
    if(!done(m,path)&&canFinish(m,path))say='这边没有新路了。选一个亮圈，想往回走可按退一步。'
   }
  }else return;
  if(save){S.tasks.jog=s;persist()}
  update(root,s,say,hint);
  if(key==='jogSend')focusChoice(root.querySelector('.jog-sent [data-go]'));
  if(key==='jogFork')focusChoice(root.querySelector('.jog-board'))
 }
 function hydrate(el){
  for(const sample of el.querySelectorAll('[data-jog-example]'))draw(sample.querySelector('canvas'),maps[0],maps[0].tour);
  for(const post of el.querySelectorAll('[data-jog-lap]')){
   const n=+post.dataset.jogLap,path=state().sent[n];
   if(path)draw(post.querySelector('canvas'),maps[n],path)
  }
  const root=el.querySelector('.jog');
  if(!root)return;
  update(root,state());
  root.onkeydown=e=>{
   if(e.ctrlKey||e.altKey||e.shiftKey||e.metaKey||e.isComposing)return;
   const dir={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key];
   if(!dir&&e.key!=='Backspace')return;
   e.preventDefault();e.stopPropagation();
   move(root,dir?'jogDir':'jogUndo',dir)
  }
 }
 Q.modules.push({block,hydrate,action(key,val,button){
  if(!key.startsWith('jog'))return false;
  move(button.closest('.jog'),key,val);return true
 }})
})();
