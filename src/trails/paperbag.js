// 一只纸袋上的三条路。每道折线挡住种子，倾一次滚到头。
(()=>{
 'use strict';
 const A='纸壳哨',B='天蓝票根',C='栗子袋',D='电波糖',E='三块五',F='碎米花';
 const add=(id,site,title,who,at,text,board,tags,links)=>{
  Q.page(id,site,title,who,at,text,{board,tags,links});
  return (name,date,line,to=[])=>Q.reply(id,name,date,line,to)
 };
 const pin=(from,to,name)=>(Q.more[from]??=[]).push([to,name]);
 pin('slvNews-1','sesBread','真听得出夹的是沙子？');
 pin('busPass-2','sesJaw','钳口那粒芝麻，夹扁了没有');
 pin('lexVoices-1','sesRadio','纸袋在礼堂转了一圈');
 pin('lexString-2','sesAir','认窗口的新办法');
 pin('lexNew-6','sesAir','给新同学留的纸袋');
 const bread=add('sesBread','press','收报纸的师傅今年又来问哪一面朝外',E,'2008-06-14 09:45',
  '去年在烧饼摊替我垫零钱的第四版，今早又让人家要走了。两年里这张报纸挣的工钱比我还多。拿太阳底下一照，卖书那一栏有十几个小黑点在走。',
  '桥湾街面','芝麻漏了 抖报纸 收报纸 旧报纸 纸袋 小麻雀 第四版',[['slvNews-1','去年师傅拿耳朵过秤'],['slvNews-6','我指头底下那张'],['sesRadio','一张纸，六十几个人听'],['sesFold','找出口的黑点']]);
 bread(A,'2008-06-14 10:21','沙子散，芝麻结伙走。昨晚上我爹教了三遍，今儿他让我蒙眼听，我猜是芝麻。');
 bread(E,'2008-06-14 11:04','对了？');
 bread(A,'2008-06-14 11:12','他把空报纸塞给我，自己在旁边嚼烧饼。');
 bread(F,'2008-06-14 12:09','今早你来过我摊上。买了半张饼，蹲在自个儿车辙旁边拿手指比划。');
 bread(A,'2008-06-14 12:28','我把从车棚到摊子的路折到纸里了。拐两道弯，角上剪一刀。您拨给我的几粒，现在都过去了。');
 bread(E,'2008-06-14 14:23','把我那栏留着啊。到时候顺路给店里带几个买书的。');

 const jaw=add('sesJaw','pic','小月牙里嵌了一枚黑瓜子',B,'2019-02-25 17:33',
  '昨晚阿姨把卡在钳口的东西敲给我看。我拿票一比，圆眼旁边那一粒正好缺个尖。回家摸口袋，车票上又多出两粒。再摸，指甲缝里全是。',
  '十六路随拍','芝麻 公交车 车票 票钳 小月牙',[['busPass-2','昨天那一钳子'],['sesBread','有师傅听得出'],['sesFold','车上的路怎么走']]);
 jaw(C,'2019-02-25 18:04','你那个小兜装过糖么？');
 jaw(B,'2019-02-25 18:16','刚缝好的新兜。里面只有票，还有张卷起来的图。');
 jaw(C,'2019-02-25 19:37','票背面是不是有道褐色的印，只印了半个圆？');
 jaw(B,'2019-02-25 19:52','嗯。还有一撇。我一直拿它当站名留着。');
 jaw(A,'2019-02-26 09:07','纸袋上的半个烧饼！我爹上回招呼阿姨收摊来坐坐，给她画了张路。袋底那道口叫我糊上了，怎么还漏呢？');
 jaw(B,'2019-02-26 17:20','问出来了，阿姨从报纸里抽票，一张一张在旧站牌上夹，夹到路口上啦。');

 const radio=add('sesRadio','radio','头一排说下雨，后一排说有人回家',D,'2021-08-30 21:10',
  '请台下来客从右手递过去，最后一只纸袋递到窗边就停了。台上人正讲得兴起，底下五位小听众把耳朵挨在袋口，一起往左偏，又一起往右偏。',
  '关灯后的礼堂','听声辨物 听声音 纸袋 纸响 芝麻 沙沙 抖一抖',[['lexVoices-1','那天只空出一只手'],['sesJaw-6','半张烧饼的来处'],['sesAir','他们把纸袋带回去以后'],['sesFold','你也倾一倾']]);
 radio(B,'2021-08-30 21:17','前一只翻过来就看见老师的字，这一只平放全是空的。');
 radio(C,'2021-08-30 21:20','在夹层。一道一道细胶水粘起来，顺着走到头才肯拐。');
 radio(B,'2021-08-30 21:31','那你坐在最后怎么知道走到哪儿了？');
 radio(C,'2021-08-30 21:47','从车棚往右走有一条长路，接下来两步就拐。这两下连着响，我就知道了。');
 radio(D,'2021-08-30 22:05','我那晚收了好些这样的声音，最清楚的还是你跟旁边那位说，过了，退一点。');

 const air=add('sesAir','press','认窗户的纸袋，一人先领一只',C,'2022-09-19 15:40',
  '小时候头回搬过来，我爹说认准窗台上的袋子。要是你也住在桥湾，大概知道这话有多难。昨天我替新来的几个小同学改了改，熟悉的路各自折了一只，窗口就剩我家还挂着。',
  '开学前后','认路 回家 窗台 挤扁的栗子 折痕迷宫',[['lexString-2','两只耳朵没对齐'],['lexNew-6','今年没裁书皮'],['sesRadio','坐在最后一排的耳朵'],['sesFold','从右下角倒出来']]);
 air(F,'2022-09-19 15:53','门口数过，剩两只。还有一只扁扁的，落在我家蒸笼旁边。');
 air(C,'2022-09-19 16:21','那只是我的。我爹在夹层里塞了张旧车票。');
 air(B,'2022-09-19 17:12','票背后画的第三条路，好长。你回家需要经过一棵树两次？');
 air(C,'2022-09-19 17:19','头一次从这边走过去看看弟弟放学了没，第二次牵他回来。');
 air(A,'2022-09-20 08:38','难怪他总要多站一会儿。今早我问他在等谁，他跟我说在等第二趟。');

 const fold=add('sesFold','radio','沙沙响的街道',B,'2023-07-23 20:40',
  '三条路，三只袋。小时候我把这当成麻雀的地图。纸摊平了，从背后打灯，里头那小撮芝麻就肯走给人看。',
  '声音邮局','抖报纸 倾斜报纸 纸袋迷宫 芝麻迷宫 抖一抖 走迷宫 抖报止 收报纸',[['sesBread','二〇〇八年的烧饼钱'],['sesJaw','多打了个孔的票'],['sesRadio','一排小听众'],['sesAir','走两趟的树']]);
 fold(D,'2023-07-23 20:53','等你摇出第一把来。话筒摆在地面上，离麻雀还有两块砖。');
 fold(A,'2023-07-23 21:37','芝麻落了地，先来一小团，歪着头研究剩下的都去了哪儿。');
 fold(F,'2023-07-24 05:41','今早我的灶台底下也站了一排。最靠里那只头顶沾着一撮面。');
 fold(C,'2023-07-24 10:34','给它挂个袋子吧。昨天我弟走到半路，说往后他来接我。');

 const letters=[
  ['slvNews-1',A,'第四版上歇了一排','我往报纸上弹两滴水，我爹居然不许擦。凑近一瞧，小黑点的后面多了两排竹叶似的爪子印。'],
  ['busPass-2',B,'那只旧钳子也会认路','最后一下，掉出来一枚月牙。我替它夹了一张往回走的票。'],
  ['lexVoices-1',C,'门口的树等到了两趟','我到树底下了。弟弟先从树干左边探出头，缩回去，绕到右边，把书包递给我。两边都算他来接。']
 ];
 for(const [i,[id,name,title]] of letters.entries())Q.echoPlace(name,t=>t.ses?.seen>i,id,title);
 const routes=['烧饼摊','十六路','家门口'];
 const cuts=[["S....#...","####.#.#.","##.....#.","##.#.###.","...#....F"],["#..#....S",".........","...#....#","##.......","F..#.##.#"],["....#.#..","..##.....","S...##..#",".........",".......#F"]].map(rows=>rows.join(''));
 const model=(page=0,seen=0)=>({page,seen,path:[cuts[page].indexOf('S')]});
 const read=()=>S.tasks.ses||model();
 const moves=['左','右','上','下'],arrows=['←','→','↑','↓'],delta=[-1,1,-9,9];
 const keys=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'];
 const end=d=>cuts[d.page][d.path.at(-1)]==='F';
 const slide=(page,j,i)=>{
  const board=cuts[page];
  while(board[j]!=='F'){
   if((i===0&&j%9===0)||(i===1&&j%9===8))break;
   const next=j+delta[i];
   if(!board[next]||board[next]==='#')break;
   j=next
  }
  return j
 };
 // 每次只帮玩家读下一条折痕，不在正文暴露整条路。
 const help=(page,start)=>{
  const queue=[[start,[]]],visited=new Set();
  for(const [j,m] of queue){
   if(visited.has(j))continue;
   visited.add(j);if(cuts[page][j]==='F')return m;
   for(let i=0;i<4;i++){
    const dest=slide(page,j,i);
    if(!visited.has(dest))queue.push([dest,m.concat(i)])
   }
  }
  return []
 };
 const valid=(n,hi)=>Number.isInteger(n)&&n>=0&&n<=hi;
 Q.goodSeeds=d=>valid(d.page,2)&&valid(d.seen,3)&&d.seen>=d.page&&Array.isArray(d.path)&&
  d.path.length>0&&d.path.length<=64&&d.path.every((j,n)=>valid(j,44)&&cuts[d.page][j]!=='#'&&
   (!n||j!==d.path[n-1]&&moves.some((_,i)=>slide(d.page,d.path[n-1],i)===j)))&&(!end(d)||d.seen>d.page);
 const reduction=()=>S.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const W=()=>window.QCWorld, canvas=()=>W().paperCanvas(320,180);
 const brown='#543145',glaze='#923b35',coal='#251d36',wheat='#f4c261',straw='#ffe8a3',ivory='#fff9dd',sky='#385875',jade='#237674';
 const cell=j=>[48+28*(j%9),34+28*Math.floor(j/9)];
 function sparrow(g,x,y,dir,wing=false){
  const {r,line,oval,poly,p}=g;
  const a=(i,j,w,h,col)=>r(x+(dir<0?-i-w+1:i),y+j,w,h,col);
  const x1=x+5*dir;
  a(-4,7,2,3,brown);a(4,7,2,3,brown);
  line(x-5*dir,y-2,x-16*dir,y-6,brown,3);
  oval(x,y,9,7,coal);oval(x,y,8,6,'#cb7544');oval(x+2*dir,y+2,6,4,ivory);
  oval(x1,y-6,6,6,coal);oval(x1,y-6,5,5,glaze);
  a(0,-7,10,5,straw);a(8,-5,3,6,brown);a(10,-6,5,2,'#ef8838');
  a(5,-8,4,4,coal);p(x+7*dir,y-7,ivory);
  a(2,-5,2,2,brown);
  if(wing){
   poly(brown,x,y-3,x-10*dir,y-17,x-12*dir,y-6,x-5*dir,y+1);
   a(-10,-7,6,2,wheat)
  }else{
   oval(x-4*dir,y-1,6,4,brown);
   a(-9,-3,9,2,'#ce7849');a(-7,0,5,1,straw)
  }
 }
 function street(n){
  const base=canvas(),g=W().ink(base.getContext('2d'),92),{r,p,line,path,oval,poly,rand,pick,grad,glow,label}=g;
  r(0,0,320,180,grad(0,120,'#4f5aa2','#f5928a','#ffda8a','#ffcb7a'));
  oval(182,56,22,22,'#fff2bb');glow(182,56,46,'#fff7ab94');
  for(let i=0;i<35;i++)r(rand(320),rand(59)+9,rand(22)+2,1,'#ffd8ac72');
  for(let i=0;i<21;i++){
   const x=i*17,y=44+rand(45);
   r(x,y,22,88,'#976380');r(x,y,2,88,'#e58678');r(x+8,y-6,8,7,'#976380');
   for(let j=0;j<5;j++)for(let k=0;k<2;k++)r(x+3+7*k,y+6+j*9,4,5,pick(['#efae77','#ffd287','#765477']))
  }
  for(const x of [87,237]){
   r(x,21,4,105,brown);r(x+3,26,1,99,'#bc655a');r(x-7,23,18,4,coal);
   r(x+1,84,4,11,straw);
   for(let u=-5;u<=9;u+=7)r(x+u,19,2,4,sky)
  }
  for(let j=0;j<3;j++)for(let x=-4;x<320;x++){
   const t=(x-89)/150;
   p(x,20+j*4+(70+j*10)*t*(1-t),brown)
  }
  r(0,124,320,56,grad(124,173,'#794759','#bc6663','#dd8d68','#d27751'));
  for(let j=0;j<150;j++)r(rand(320),127+rand(52),rand(7)+1,1,pick(['#ffc06569','#7849606c']));
  for(let i=0;i<5;i++)line(93+i*47,128,50+i*66,180,'#552a404d');
  for(let y of [134,149,171])r(0,y,320,1,'#723b4969');
  // 清早的炉子，纸袋压在装零钱的小碗下。
  r(0,48,81,79,coal);r(0,52,77,62,brown);r(5,59,66,45,'#984e41');
  r(16,57,45,39,'#ffb756');glow(38,77,41,'#ffb149c4');
  r(1,45,78,6,glaze);r(15,27,55,20,brown);r(17,29,51,16,straw);label('烧 饼',43,37,12,glaze);
  for(let i=-1;i<10;i++){
   const x=i*9,col=i%2?ivory:'#d04843';
   poly(col,x+5,48,x+14,48,x+9,59,x,59);oval(x+4,59,4,4,col)
  }
  for(let i=0;i<6;i++){
   const x=26+12*(i%3),y=72+(i>2?13:0);
   oval(x,y,5,5,glaze);oval(x,y,4,4,wheat);
   for(let j=0;j<5;j++)p(x+rand(6)-3,y+rand(5)-2,brown)
  }
  r(0,99,88,29,'#854048');r(0,96,88,5,coal);r(0,96,88,2,straw);
  for(let i=0;i<9;i++)r(9*i,104,2,19,'#a95d46');
  r(50,94,23,2,ivory);oval(61,91,7,3,jade);r(53,89,17,2,ivory);
  for(let i=0;i<3;i++){
   r(7+i,91-4*i,27,4,straw);r(10+i,92-4*i,12,1,glaze)
  }
  if(n>=2){
   oval(163,130,66,5,'#643753');r(100,73,126,51,coal);r(103,69,119,6,brown);
   r(103,72,120,48,'#f6dab1');r(103,100,120,17,jade);r(103,103,120,2,'#65b7a4');
   for(let i=0;i<6;i++){
    const x=106+i*19;
    r(x,77,17,18,coal);r(x+1,79,15,14,sky);r(x+1,79,2,14,'#749096');
    line(x+3,89,x+10,81,'#8494aa',2);
    if(i%2===0){oval(x+10,88,3,4,coal);r(x+7,91,8,3,coal)}
   }
   r(173,77,21,42,coal);r(175,79,8,37,sky);r(185,79,7,37,sky);r(138,70,20,10,brown);label('16',148,75,9,ivory);
   for(const x of [125,207]){
    oval(x,121,10,10,coal);oval(x,121,6,6,sky);oval(x,121,3,3,'#db987a')
   }
   r(219,110,5,5,straw);r(102,109,4,4,'#eb5365');glow(221,112,12,'#fff19699')
  }
  r(276,57,44,66,'#bc6156');r(280,61,40,63,glaze);
  r(286,67,25,26,coal);r(288,69,21,22,wheat);r(296,68,3,24,glaze);
  r(283,92,30,3,straw);r(279,101,17,23,brown);r(281,103,12,21,jade);
  poly(brown,253,36,261,36,264,105,272,129,248,129,255,105);
  line(257,65,237,50,coal,4);line(258,78,279,41,coal,5);line(256,77,257,112,'#bd6d49',2);
  for(let i=0;i<110;i++){
   let x=256+rand(67)-33,y=24+rand(47)-23;
   oval(x,y,rand(11)+5,rand(10)+5,pick(['#215266','#203e56','#25766b','#467865','#266968']))
  }
  for(let i=0;i<120;i++)r(215+rand(80),rand(58),2+rand(4),2,'#e7c86a79');
  if(n>=3){
   r(301,79,8,12,ivory);path(straw,302,79,302,76,307,76,307,81);r(305,84,4,2,glaze);
   for(let i=0;i<2;i++){
    const x=243+32*i,y=96+8*i,s=i?18:26;
    oval(x,135,12,2,'#643752');r(x-4,y+s,3,10,coal);r(x+2,y+s,3,10,coal);
    r(x-6,y+8,14,s,i?'#ee5954':'#4c9ca3');r(x-6,y+9,13,2,ivory);
    r(x-7,y+19+6*(1-i),13,8,sky);oval(x,y+3,7,8,coal);r(x-5,y+2,10,6,'#f69e6f');
    p(x+(i?-4:3),y+4,coal);
    line(x+(i?-6:5),y+12,258,121,straw,3);r(x+(i?5:-10),y+10,6,13,brown)
   }
   r(232,114,5,3,wheat);r(280,120,6,3,jade)
  }
  return base
 }
 function flock(target,base,n,t=1){
  const c=target.getContext('2d'),g=W().ink(c,518);
  c.drawImage(base,0,0);
  for(let j=0;j<22+n*7;j++){
   const x=19+g.rand(285),y=139+g.rand(29);
   g.r(x,y,2,2,coal);g.p(x,y-1,straw)
  }
  const birds=[[47,144,1],[77,146,-1],[128,154,1],[167,148,-1],[196,155,-1],[224,143,1],[278,156,-1]];
  for(let i=0;i<2*n+1;i++){
   const [x,y,sign]=birds[i],s=Math.min(1,Math.max(0,(t-i*.064)*1.68));
   g.oval(x,y+11,11,2,'#592f4a74');
   sparrow(g,x-27*(1-s)*sign,y-Math.round((1-s)**2*120),sign,s<1&&Math.cos(t*28+i)>0)
  }
 }
 function print(n){const c=canvas();flock(c,street(n),n);return c}
 Q.seedPrint=()=>!S.guest&&read().seen?print(read().seen):null;
 // 照着夹层看。深纹是糊住的纸，米黄色的通道里能滚芝麻。
 function plan(page){
  const base=canvas(),g=W().ink(base.getContext('2d'),591+page),{r,oval,p,line,path,poly,rand,grad}=g;
  r(0,0,320,180,grad(0,175,'#211d3d','#563850','#291f3e'));
  r(12,10,296,163,'#1b182f');r(10,7,295,164,glaze);r(11,6,294,162,straw);
  r(12,9,291,158,'#b67550');r(18,13,282,153,'#a1664e');
  r(21,14,278,152,['#98513d',sky,jade][page]);r(22,15,276,150,'#39183254');
  for(let i=0;i<450;i++)r(12+rand(290),10+rand(155),rand(4)+1,1,'#fff1c231');
  for(let i=0;i<5;i++){
   r(9,21+28*i,6,16,ivory);r(301,21+28*i,6,16,ivory)
  }
  for(let j=0;j<45;j++){
   if(cuts[page][j]!=='#')continue;
   const [x,y]=cell(j);
   for(let k=-8;k<=6;k+=3)r(x-7,y+k,8+rand(8),1,'#fff4bf59');
   r(x-9,y-10,2,20,'#fff4bf3a')
  }
  const fill=(w,col,shift)=>{
   for(let j=0;j<45;j++){
    if(cuts[page][j]==='#')continue;
    const [x,y]=cell(j);
    const right=j%9<8&&cuts[page][j+1]!=='#',down=j<36&&cuts[page][j+9]!=='#';
    r(x-w,y-w+shift,right?29+2*w:2*w+1,2*w+1,col);
    if(down)r(x-w,y-w+shift,2*w+1,29+2*w,col)
   }
  };
  fill(13,'#2c1934',1);fill(12,'#b9794f',0);fill(11,'#ffe4a0',0);fill(10,'#fff4c3',-1);
  for(let i=0;i<45;i++){
   if(cuts[page][i]==='#')continue;
   const [x,y]=cell(i);
   for(let j=0;j<9;j++)p(x+rand(19)-9,y+rand(19)-9,'#d8a86898');
   if(i%9<8&&cuts[page][i+1]!=='#')r(x+13,y-9,1,17,'#ca904460');
   if(i<36&&cuts[page][i+9]!=='#')r(x-8,y+14,17,1,'#ca904460');
   if(page===2&&i===16){
    r(x-1,y-1,3,9,glaze);oval(x,y-3,6,6,jade);r(x-3,y-6,3,2,'#a4ce78')
   }
  }
  const [x,y]=cell(cuts[page].indexOf('F')),dir=x>160?1:-1;
  poly('#fff4c3',x,y-12,x+33*dir,y-12,x+33*dir,y+12,x,y+12);
  oval(x,y,12,12,'#a22634');oval(x,y,9,9,'#da3d31');
  path(ivory,x-dir*3,y-6,x+dir*4,y,x-dir*3,y+6);
  for(let i=0;i<3;i++)line(x-5*dir,y+i-1,x+dir*4,y+i-1,ivory);
  for(let i=0;i<6;i++)r(x+dir*(14+rand(14)),y+rand(13)-6,2,2,glaze);
  return base
 }
 function grains(c,base,from,to,t=1){
  const ctx=c.getContext('2d'),g=W().ink(ctx);
  ctx.drawImage(base,0,0);
  const [x,y]=cell(from),[a,b]=cell(to);
  const points=[[-4,-4],[0,-5],[5,-2],[-3,0],[1,-1],[-6,4],[4,3],[-1,5]];
  for(const [i,[u,v]] of points.entries()){
   const f=Math.min(1,Math.max(0,(t-.027*i)*1.24)),s=1-(1-f*f)**2;
   const h=x+s*(a-x)+u,l=y+s*(b-y)+v;
   g.oval(h,l,2,2,coal);g.p(h-1,l-1,'#8b93b6')
  }
 }
 const desc=(d,message='')=>{
  const pos=d.path.at(-1),target=cuts[d.page].indexOf('F');
  const coord=j=>'第'+(Math.floor(j/9)+1)+'行第'+(1+j%9)+'列';
  const dirs=moves.flatMap((name,i)=>slide(d.page,pos,i)!==pos?[name]:[]).join('、');
  return (message?message+'。':'')+'芝麻在'+coord(pos)+'。红口在'+coord(target)+'。可往'+dirs+'。按方向键倾斜，退格撤回。'
 };
 const poster=label=>`<canvas width="320" height="180" role="img" aria-label="${label}"></canvas>`;
 function controls(d){
  const tag=`<b>${d.page+1} / 3　${routes[d.page]}</b>`;
  if(end(d)){
   const next=d.seen<3?b('sesNext','去'+routes[d.seen],d.seen,'ses-go'):'';
   const photos=['三只麻雀停在烧饼摊前。','十六路贴着站牌慢下来。','两兄弟换了书包，一起回家。'];
   return poster(photos[d.seen-1])+`<div class="ses-box">${tag}<p role="status">${photos[d.seen-1]}</p>
    <div class="ses-actions">${next}${b('sesNext','再来一次',d.page,'ses-btn')}
     ${routes.map((name,i)=>i!==d.page&&i<d.seen?b('sesNext',name,i,'ses-btn'):'').join('')}</div>
    <div class="ses-letters">${letters.slice(0,d.seen).map(([id,name])=>a(id,name+'的回音')).join('')}</div></div>`
  }
  return `<canvas width="320" height="180" tabindex="0" role="application" aria-label="${desc(d)}"></canvas>
   <div class="ses-box">${tag}<p class="ses-note" role="status">倾斜纸袋，让芝麻滚进红口。</p>
    <div class="ses-actions ses-arrows">${moves.map((name,i)=>b('sesTilt',arrows[i]+name,i,'ses-btn')).join('')}</div>
    <div class="ses-actions">${b('sesUndo','撤一步')+b('sesHint','看折痕')+b('sesNext','重摆',d.page)}</div>
    ${d.seen?'<div class="ses-letters">'+letters.slice(0,d.seen).map(([id,name])=>a(id,name+'的回音')).join('')+'</div>':''}</div>`
 }
 function block(r){
  if(S.guest)return r.id==='sesFold'?'<p>回到校对席再动纸袋。</p>':'';
  const d=read();
  if(r.id==='sesFold')return `<section class="ses" aria-label="芝麻纸袋">${controls(d)}</section>`;
  const i=letters.findIndex(([id])=>id===r.id);
  if(i<0||i>=d.seen)return '';
  const [,name,title,words]=letters[i];
  return `<aside class="ses-mail" data-ses="${i}">${poster(routes[i]+'旁的麻雀')}<div><b>${name} · ${title}</b>
   <p>${words}</p>${a('sesFold','翻回纸袋')}</div></aside>`
 }
 let active=null;
 function stop(){
  if(!active)return;
  cancelAnimationFrame(active.frame);active=null;Q.audio?.seedsStop?.()
 }
 function animate(s,duration,draw){
  cancelAnimationFrame(s.frame);
  if(reduction()){draw(1);return}
  const start=performance.now();
  function tick(now){
   if(s!==active)return;
   const f=document.hidden||dlg.open||S.hidden||reduction()?1:Math.min(1,Math.max(0,(now-start)/duration));
   draw(f);
   if(f<1)s.frame=requestAnimationFrame(tick)
  }
  tick(start)
 }
 function message(s,d,msg){
  s.root.querySelector('.ses-note').textContent=msg;
  s.c.setAttribute('aria-label',desc(d,msg));
  s.root.querySelector('[data-act=sesUndo]').disabled=d.path.length<2;
  for(let i=0;i<4;i++){
   const b=s.root.querySelector('[data-act=sesTilt][data-val="'+i+'"]');
   b.classList.toggle('ses-open',slide(d.page,d.path.at(-1),i)!==d.path.at(-1))
  }
 }
 function begin(root,won=false){
  const d=read(),c=root.querySelector('canvas');
  const s=active={c,root,base:end(d)?street(d.seen):plan(d.page)};
  if(end(d)){
   const render=f=>flock(c,s.base,d.seen,f);
   if(won){Q.audio?.seeds?.(true);animate(s,1050,render)}
   else render(1);
   return
  }
  message(s,d,'倾斜纸袋，让芝麻滚进红口。');
  grains(c,s.base,d.path.at(-1),d.path.at(-1));
  c.onkeydown=e=>{
   if(e.ctrlKey||e.altKey||e.metaKey)return;
   const i=keys.indexOf(e.key);
   if(i<0&&e.key!=='Backspace')return;
   e.preventDefault();if(!e.repeat)tilt(s,i)
  };
  let origin;
  Q.dragSurface(c);
  c.onpointerdown=e=>{
   if(origin||e.button!==0)return;
   e.preventDefault();c.focus({preventScroll:true});c.setPointerCapture(e.pointerId);
   origin={x:e.clientX,y:e.clientY,id:e.pointerId}
  };
  c.onpointerup=e=>{
   if(e.pointerId!==origin?.id)return;
   const x=e.clientX-origin.x,y=e.clientY-origin.y;origin=null;
   if(Math.max(Math.abs(x),Math.abs(y))<12)return;
   tilt(s,Math.abs(x)>Math.abs(y)?(x>0?1:0):(y>0?3:2))
  };
  c.onlostpointercapture=c.onpointercancel=e=>{if(e.pointerId===origin?.id)origin=null}
 }
 function refresh(s,won=false){
  const root=s.root;
  stop();root.innerHTML=controls(read());begin(root,won);
  focusChoice(root.querySelector(won?'button':'canvas'));
  if(root.offsetHeight+6<=paper.clientHeight)root.scrollIntoView({block:'nearest'})
 }
 function tilt(s,i){
  if(s!==active||S.guest||here().id!=='sesFold')return;
  const d=read();
  if(end(d))return;
  const pos=d.path.at(-1);
  let msg='退回上个路口。';
  if(i===-1){
   if(d.path.length===1)return;
   d.path.pop()
  }else{
   const j=slide(d.page,pos,i);
   if(j===pos){
    message(s,d,'这边糊住了。沿浅色的路走。');
    return
   }
   d.path.push(j);if(d.path.length>64)d.path.shift();
   msg='沙沙，向'+moves[i]+'滚了'+Math.abs((j-pos)/delta[i])+'格。'
  }
  if(end(d))d.seen=Math.max(d.seen,d.page+1);
  S.tasks.ses=d;persist(false);
  if(end(d)){refresh(s,true);return}
  message(s,d,msg);
  Q.audio?.seeds?.(false);
  const at=d.path.at(-1);
  animate(s,300,f=>grains(s.c,s.base,pos,at,f))
 }
 function action(k,v,btn){
  if(!k.startsWith('ses'))return false;
  const s=active,d=read(),i=+v;
  if(!s||!s.root.contains(btn)||S.guest||here().id!=='sesFold')return true;
  if(k==='sesTilt'&&valid(i,3))tilt(s,i);
  if(k==='sesUndo')tilt(s,-1);
  if(k==='sesNext'&&valid(i,Math.min(2,d.seen))){
   S.tasks.ses=model(i,d.seen);persist(false);refresh(s)
  }
  if(k==='sesHint'&&!end(d)){
   const directions=help(d.page,d.path.at(-1)),first=directions[0];
   message(s,d,directions.length?'下一步往'+moves[first]+'，还差 '+directions.length+' 步。':'这个角出不去，撤一步或重摆。')
  }
  return true
 }
 function hydrate(el){
  if(S.guest)return;
  const root=el.querySelector('.ses');
  if(root)begin(root);
  for(const mail of el.querySelectorAll('.ses-mail')){
   mail.querySelector('canvas').getContext('2d').drawImage(print(+mail.dataset.ses+1),0,0)
  }
 }
 Q.modules.push({block,action,hydrate,leave:stop})
})();
