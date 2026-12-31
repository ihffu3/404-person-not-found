// 晚报角花 · 退回的信纸已取走，只有裁去姓名住址的空封进了手工桌。
(()=>{
 'use strict';
 const A='留半寸',B='杨树梢',D='向晚',M='慢半手',K='打孔纸',P='三块五',G='绿帽檐',N='九号窗',Z='照相丁';
 function thread(id,site,title,who,stamp,text,board,tags,links,extra={}){
  Q.page(id,site,title,who,stamp,text,{board,tags,links,...extra});
  return (person,time,body,more=[])=>Q.reply(id,person,time,body,more)
 }
 (Q.more['ponyRoom-1']??=[]).push(['nwsTree','退信袋里那排树，后来少了几棵']);
 (Q.more['kpsSill-1']??=[]).push(['nwsWindow','两扇门中间还留了个空窗']);
 (Q.more['pcdGreen-1']??=[]).push(['nwsSky','这条街的杨树多高了']);
 const hungAt=t=>t.nws?.hungAt;
 function paperNote(hung,mail){
  const voice=['朝阳一照，马身上驮着半个红太阳。','影子落到桌子上，像一小汪蓝水。马低头的姿势正合适。','窗上的花和真叶子挨得太近，隔壁那匹马也凑过来了。'][hung.ink];
  const shapes=hung.pattern.replaceAll('0','').length;
  return mail?'你的报花贴在小木马旁边了。'+voice+'我把剩下那条边剪细些，让风也进来走走。':
   '两张板凳中间那扇纸窗，贴上你的报花了。'+(shapes<5?'这么几刀，漏下来的光够在地上摆一张小桌。':'她数到一半弄乱了，索性每个亮点发一张票。')+'前排给你留了个位，手可别搁在窗上。'
 }
 Q.echoPlace(D,t=>!!t.nws?.hung,'ponyRoom-1','向晚把你的报花放在木马旁边',hungAt,t=>paperNote(t.nws.hung,true));
 Q.echoPlace(M,t=>!!t.nws?.hung,'kpsSill-1','小窗前排的座位',hungAt,t=>paperNote(t.nws.hung,false));

 const sky=thread('nwsSky','radio','天气预报里能不能说一声，哪天别晾深色衣裳',B,'2012-04-17 08:12',
  '我家那两件黑衬衣，晾出去的时候前襟绣了两棵白树，收回来多了整整一片林子。楼下问我在哪儿新买的。我不敢抖。',
  '城南早班','杨树飞絮 天气 预报 晾衣服 杨树梢',[['pcdGreen','邮筒边上还掉过别的'],['nwsColumn','报上给了半行空位']]);
 sky(G,'2012-04-17 08:21','戴帽子吧，别问我怎么知道的。');
 sky(B,'2012-04-17 09:05','帽子戴了，沿上落了一圈白毛。骑车到城北，同事让我进去赶紧脱，别捂着。');
 sky(D,'2012-04-17 11:44','今天晚报印出来，叠起来摁一下，开窗晃晃。沾过油墨的毛毛跑得慢。');
 sky(A,'2012-04-17 12:09','我在等版上最后一句话。你要是五点前还不抖，给我描张样子吧。');
 sky(B,'2012-04-17 16:23','描了两棵，抬头找第三棵，衣服让家里人收回去了。');

 const column=thread('nwsColumn','press','报尾这朵花，今天怎么是两把扫帚',P,'2012-04-18 06:32',
  '夜里清点剩报，发现天气栏末尾挤进两把小扫帚。常来晨读那位扭头就去买了一把，回来借我最底下两张报纸，蹲在我铺前的树底下等风。',
  '报边读者信箱','铅字 报花 花边 补白 树梢 扫帚',[['nwsSky','头一天的黑衬衣'],['nwsTrim','夹报一角的小纸片'],['nwsDesk','给你留一角，自己剪']]);
 column(A,'2012-04-18 07:05','那是城南两棵杨树。我画完给值班师傅，翻过面，他在背后写了两个字「倒置」。');
 column(P,'2012-04-18 07:24','我把报倒过来又看了一次。这样拿，你们预报的那场雨全往天上落。');
 column(B,'2012-04-18 08:16','我要两份。一份挂门口，一份拿去和衬衣比一比。');
 column(D,'2012-04-18 09:11','原稿找到了，拿根缝衣针把根和树梢都扎个眼。以后认大眼那一头。');
 column(A,'2015-08-09 16:31','这两棵树用了三年多。今天退版，拆开报夹，两棵的下面还有一小行，印的是「下午四点二十」。');
 column(B,'2015-08-09 16:55','收衣服的时间。我爸就记在我画树的那张纸上了。');

 const tree=thread('nwsTree','room','三号纸袋，树还在，信去哪儿了',B,'2019-06-13 09:28',
  '在旧印件里挑马鬃，遇见一袋城南的退信。封皮上只剩一条窄边，一排杨树站在上面，树下有的地方漏着光。我们小时候那两棵，怎么长到邮戳上去了？',
  '读者捐赠台','空信封 城南邮戳 退信 纸袋 马鬃 角花',[['ponyRoom-1','说好给木头马剪一把'],['nwsColumn','两棵长得像扫帚的树'],['nwsPhoto','把邮戳放到灯下'],['nwsDesk','拿剩下的空信封剪一朵花']]);
 tree(N,'2019-06-13 10:26','先别翻啦，信都交还寄信人了。邮戳那一截是本人撕下来送来的，上面谁的名字都没有。');
 tree(D,'2019-06-13 10:38','去年征的「我家旧门牌」。旧房子拆了，读者还在给自己寄信。回来什么样，剪下来给我们看。');
 tree(A,'2019-06-13 11:20','借个放大镜看左边第二棵。有颗枝杈，多出来的那个点在旁边吗？');
 tree(B,'2019-06-13 11:44','有个眼，小的。背面还有半个「午」。');
 tree(A,'2019-06-13 11:48','那一截是报纸。有位读者拿报尾补了破开的口子，你把两样一起算进去了。');
 tree(M,'2019-06-15 11:06','别拆，好不容易才有一排那么长。我的马要是看得见，低头能吃上第三棵。');

 const photo=thread('nwsPhoto','pic','背后垫着黑衣裳，正面就拍出了白天',Z,'2019-06-14 08:12',
  '朝窗子拍，邮戳只有淡淡一弯，地上倒多了一条小树林。把原件翻过来，在桌面上铺了件借来的旧衣服。这下才看见缺的那部分在袖口底下。',
  '纸背摄影','日戳 剪纸 报纸补洞 剪影 飞絮',[['nwsTree','得先把报纸和邮戳分开'],['nwsWindow','树影移到窗上去']]);
 photo(B,'2019-06-14 08:37','那是左袖，右边那颗真扣子松动了，动一下就要走。');
 photo(N,'2019-06-14 12:05','我放大了半天才明白。照片上那颗最大的圆印子是纽扣。');
 photo(Z,'2019-06-15 13:32','没办法，窗帘也有扣子，门上也有。谁家借我一扇干干净净的小窗？');
 photo(M,'2020-05-24 14:45','手上刚好有一扇，就是有点小。两个拇指往里一放，你只能看见指甲盖。');

 const win=thread('nwsWindow','dv','下午四点，外甥女说她家开始放电影了',M,'2020-05-24 15:28',
  '小门站住了，路也铺平了。两扇门中间立着一张挖掉方孔的旧信封，树影走过来，小窗里全是动的。她说我坐得太靠前，买了两张票还坐到了幕上。',
  '巷口放映','空信封 剪窗花 树荫 日影 两张板凳',[['kpsSill-1','那把尺到底有几棵树长'],['nwsPhoto','镜头里最大的圆圈'],['nwsDesk','给空窗剪一朵']]);
 win(B,'2020-05-24 16:20','小窗量好了，三寸半。太阳刚走过最右边那排枝子。');
 win(A,'2020-05-24 16:28','寄来的窄条还剩一块。对角折三回，尖尖上剪个三角，打开来就有一颗星。');
 win(M,'2020-05-24 18:02','她剪过头了，掉了八颗星下来。今天我家那条路上铺的是天。');
 win(D,'2020-05-25 06:50','掉下来的八颗留给我。有一版连载到结尾就差八个字，我排四颗在开头，四颗在末尾。');

 const desk=thread('nwsDesk','press','空信封里的春天　·　剪一朵报花',A,'2023-04-18 10:03',
  '纸折成了八层。点一处试剪，摊开就能看到整朵。喜欢哪一张，贴到那两扇小门之间去。',
  '周末手工版','空信封 开窗信封 报花 剪窗花 纸艺 减窗花 剪紙窗花 折剪 手工剪纸 对称剪纸 角花 窗花 退信 杨树',[['nwsWindow','两扇门之间缺一扇窗'],['nwsColumn','报尾的树倒着长']]);
 desk(K,'2023-04-18 10:19','我只剪了圆孔。往下一看，手底下的桌布比刚才还好看。');
 desk(B,'2023-04-18 11:34','一整张都剪成小叶子，太阳一换位置，衣服上果然又长树了。');
 desk(M,'2023-04-18 13:21','先别动小凳子。外甥女拿小本儿跑过来了，要记今天有几位观众。');
 desk(P,'2023-04-18 13:37','把我也算进去。隔着街看见一颗小星星，刚好打在给人找的钱上。');
 Q.people[A]={id:'nwsTrim',ico:'mail',sig:'多出的那点纸边请让我带回去。',online:'等最后一条稿子的工夫',hobby:'给晚报的窄空位刻报花，收集旧报的卷边和小错字',friends:[B,D,K,P],avatars:['2012 倒过来的树','2015 捆报的黄皮带','2023 一刀剪出八扇窗']};
 Q.people[B]={id:'nwsLeaf',ico:'image',sig:'风小一点的时候我就在。',online:'阳台上刚有一小块太阳',hobby:'拿相机拍树在楼道里走路，把旧衬衣上的绣花拆下来接着用',friends:[A,G,Z,M],avatars:['2012 两棵白树','2019 衬衣上的黑扣子','2020 影子刚进门']};
 Q.doorbell.nwsTrim=['你这张旧报纸，还打算留多宽？','能包一只碗就好，边角给你。','包碗的纸我给你换了张大的。刚试了一次，花刚好开在碗底下，喝完汤能看见。','nwsColumn-1','报尾还剩多宽'];
 Q.doorbell.nwsLeaf=['伸手来量一下这棵树，手心朝上。','我只量到了影子。','量影子就成。昨天同一个钟点它还照不到大拇指，今儿摸到你手腕啦。','nwsWindow-1','小窗量好了'];
 const trim=thread('nwsTrim','home','留白要看见底下那张桌子吗',A,'2012-04-15 19:17',
  '给第一张报花开版。老师傅在我描的方框里写了个「空」字，我顺着四条边剪下去，剪到末尾，手心里多了一块方的桌面。',
  '边角簿','留半寸 报夹 角花 窗影',[['nwsColumn','第一回登报就倒了个个儿'],['nwsDesk','把方框留给你'] ],{skin:'lemon'});
 trim(D,'2012-04-15 19:46','别丢，拿到窗边看看，框进去一栋楼就够第一期了。');
 trim(K,'2012-04-15 20:03','那块小方纸呢？拿给我，我再剪个小一号的。');
 trim(A,'2015-08-10 12:04','报花铅块要退了。半寸宽的小纸条捆一捆，够把我凳子的两条横档缠严实。');
 trim(A,'2019-06-15 10:25','送来的封皮几乎都透光。补过的那一块，举起来，两边的树影就接成一排。');
 trim(M,'2019-06-15 11:33','把最矮的那一棵朝外留着，小手伸进来也够得着。');
 trim(A,'2023-04-18 15:04','熄灯交版。今天版尾那块是外甥女画的，一把凳子，座板上有个星星眼。');

 const leaf=thread('nwsLeaf','home','衣柜里那片白，暂时不用收',B,'2012-04-17 16:45',
  '天气预报念完我爸就听话地去收衣服。两棵树还湿着，夹在字典里的那页干得最快。',
  '朝南阳台','杨树梢 纱窗 黑衬衣 影子',[['nwsSky','我先问了天气'],['nwsPhoto','拿左袖去借一扇窗'] ],{skin:'lotus'});
 leaf(P,'2012-04-17 17:06','翻到哪一页了？上次有个小伙子从我字典里倒出旧车票，还问我可不可以退。');
 leaf(B,'2012-04-17 17:17','在「晒」和「扇」中间。几个字刚好够你那张车票走一站。');
 leaf(B,'2016-05-12 06:32','换纱窗，把最下面留出一道缝。我妈说怎么着也得给春天留个出口。');
 leaf(B,'2019-06-15 16:02','右边那颗扣子真掉了。照片拿去给配扣子的师傅看，他拿起一把尺，在屏上量了半天。');
 leaf(Z,'2019-06-15 16:35','片子往小了印，给他寄一张跟实物一样大的。');
 leaf(B,'2020-05-26 14:40','那张同样大的还在。扣子让人缝到木头马的侧边去了，现在要解开它才能开门。');

 const ink='#382946',snow='#fff7d4',skyBlue='#8ad4cd',lime='#9cb562',leafDark='#2d7660',carmine='#cf4e44',gold='#ffc95d',brown='#975548';
 function poplar(g,x,y,c){
  g.box(x-1,y-5,3,9,brown);g.dot(x,y-8,4,7,ink);g.dot(x,y-8,3,6,c);
  g.box(x,y-8,1,9,ink);g.line(x,y-5,x-2,y-8,ink);g.line(x,y-9,x+1,y-12,snow)
 }
 Q.portrait('倒过来的树',g=>{
  g.box(4,1,24,30,ink);g.box(5,2,22,28,snow);g.box(7,3,18,3,carmine);
  g.box(7,7,14,1,brown);g.box(7,10,12,1,ink);g.ctx.save();g.ctx.translate(31,31);g.ctx.rotate(Math.PI);
  poplar(g,14,15,leafDark);g.ctx.restore();g.dot(9,18,2,2,gold)
 });
 Q.portrait('捆报的黄皮带',g=>{
  for(let j=0;j<3;j++){g.box(3,18-j*4,26,8,ink);g.box(4,19-j*4,24,6,snow);g.box(6,21-j*4,16,1,brown)}
  g.box(11,8,9,20,brown);g.box(12,8,7,19,gold);g.box(14,8,2,19,carmine);g.line(12,9,18,13,ink,2);g.line(12,13,18,9,ink,2)
 });
 Q.portrait('一刀剪出八扇窗',g=>{
  g.dot(16,16,14,14,ink);g.dot(16,16,13,13,carmine);
  for(let i=0;i<8;i++){
   const x=16+Math.round(8*Math.cos(i*Math.PI/4)),y=16+Math.round(8*Math.sin(i*Math.PI/4));
   g.poly(snow,[x-2,y,x,y-3,x+2,y,x,y+3])
  }
  g.dot(16,16,3,3,gold);g.dot(16,16,1,1,brown)
 });
 Q.portrait('两棵白树',g=>{
  g.poly(ink,[1,10,9,5,22,5,31,10,28,17,24,15,25,27,7,27,8,15,5,17]);
  g.box(11,5,9,3,skyBlue);poplar(g,11,22,snow);poplar(g,21,21,snow);g.box(7,24,18,1,brown)
 });
 Q.portrait('衬衣上的黑扣子',g=>{
  g.box(3,5,25,22,skyBlue);g.line(4,25,24,5,leafDark,2);g.dot(16,16,10,10,ink);g.dot(16,16,8,8,'#645579');g.dot(16,16,6,6,ink);
  for(let x of [13,19])for(let y of [13,19])g.dot(x,y,1,1,snow);
  g.line(13,13,19,19,gold);g.line(13,19,19,13,gold)
 });
 Q.portrait('影子刚进门',g=>{
  g.box(6,2,20,27,ink);g.box(8,4,16,23,gold);g.box(4,26,25,4,brown);
  g.box(10,8,12,14,skyBlue);poplar(g,15,21,lime);g.poly(ink,[15,23,17,23,23,31,18,31]);g.dot(23,15,1,1,snow)
 });
 const colors=[
  ['朱砂','#ad1e38','#d83532','#ec4d36','#7c2836'],
  ['靛青','#243d85','#325ba2','#436aca','#21274d'],
  ['松绿','#0a635f','#158378','#239883','#0f4a4a']
 ];
 const tools=['留纸','圆孔','菱角','柳叶'];
 const blank='0000000000000',sample='2203010002013';
 const spots=[];
 // 九行九列，四角各去三格。把同一叠的剪口折回下三角存一份。
 for(let k=0;k<81;k++){
  const col=k%9,row=Math.floor(k/9),x=col-4,y=row-4,hi=Math.max(Math.abs(x),Math.abs(y));
  const index=hi*(hi+1)/2+Math.min(Math.abs(x),Math.abs(y));
  if(Math.abs(x)+Math.abs(y)<=6)spots.push({k,index,col,row,x,y})
 }
 const spot=k=>spots.find(p=>p.k===k);
 const copies=Array.from(blank,(_,i)=>spots.filter(tile=>tile.index===i).length);
 const validPattern=v=>typeof v==='string'&&/^[0-3]{13}$/.test(v);
 const validPlate=m=>m&&validPattern(m.pattern)&&[0,1,2].includes(m.ink);
 Q.goodFlower=s=>!!validPlate(s)&&[1,2,3].includes(s.tool)&&Array.isArray(s.undo)&&s.undo.length<=24&&s.undo.every(validPlate)&&(!s.hung||validPlate(s.hung)&&s.hung.pattern!==blank)
  &&(s.hungAt===undefined||!!s.hung&&Q.goodReplyTime(s.hungAt));
 function read(){
  const s=!S.guest&&S.tasks.nws;
  return s&&Q.goodFlower(s)?s:{ink:0,tool:1,pattern:sample,undo:[],hung:null}
 }
 const plate=s=>({pattern:s.pattern,ink:s.ink});
 function outline(g,d,col){
  const m=215-d,a=57+Math.floor(d*.45),b=215-a;
  g.poly(col,[a,d,b,d,m,a,m,b,b,m,a,m,d,b,d,a])
 }
 function paint(canvas,s,clear=false){
  const g=art(canvas,216,216),{box,line,pt,poly,dot,ctx}=g;
  const [,shade,body,bright,edge]=colors[s.ink];
  if(!clear){
   g.grad(0,216,'#ffdd85','#fff4bf','#f7be74');
   for(const x of [2,7,208,213]){box(x,0,2,216,brown);box(0,x,216,2,brown)}
   for(const x of [14,177])for(const y of [14,177]){
    box(x,y,25,25,brown);box(x+2,y+2,21,21,gold);box(x+5,y+5,15,15,brown);box(x+7,y+7,11,11,snow);
    line(x+12,y,x+12,y+24,brown);line(x,y+12,x+24,y+12,brown)
   }
  }
  outline(g,0,edge);outline(g,2,bright);outline(g,4,shade);outline(g,6,body);
  // 细压痕提示纸的折向，不随鼠标移出或刷新改变。
  for(let i=0;i<8;i++){
   ctx.save();ctx.translate(108,108);ctx.rotate(i*Math.PI/4);
   const d=i%2?103:99;
   poly(i%2?'#00000009':'#ffffff07',[0,0,0,-d,39,-d,72,-72]);
   line(0,0,0,-d,shade);line(1,0,1,-d,bright);
   ctx.restore()
  }
  const holes=[];
  for(const tile of spots){
   const x=12+tile.col*24,y=12+tile.row*24;
   const code=+s.pattern[tile.index];
   if(!code){
    dot(x,y,1,1,bright);pt(x,y,'#ffe799');continue
   }
   function cut(extra,col){
    const r=7+extra;
    if(code===1)dot(x,y,r,r,col);
    else if(code===2)poly(col,[x-r-2,y,x,y-r-2,x+r+2,y,x,y+r+2]);
    else{
     ctx.save();ctx.translate(x+.5,y+.5);
     if(tile.x||tile.y)ctx.rotate(Math.atan2(tile.y,tile.x));
     poly(col,[-r-3,0,-4,-r+2,2,-r+2,r+3,0,2,r-2,-4,r-2]);
     ctx.restore()
    }
   }
   cut(1,edge);
   if(clear)holes.push(cut);
   else cut(0,(tile.index%2? '#ffea9e':'#fff4ca'))
  }
  if(clear){
   ctx.globalCompositeOperation='destination-out';
   holes.forEach(draw=>draw(0,ink));ctx.globalCompositeOperation='source-over'
  }
  return g.c
 }
 Q.flowerPrint=()=>{
  const s=read();
  if(!s.hung)return null;
  const canvas=paint(null,s.hung);
  canvas.dataset.atticLabel=colors[s.hung.ink][0]+'窗花';
  return canvas
 };
 function wall(){
  if(S.wall!=='nws')return;
  const s=read();
  if(!s.hung)return;
  // 壁纸在竖屏下会裁掉两边，把挂件系到可见的窗框上。
  const charm=document.createElement('div');charm.className='nws-charm';
  charm.append(paint(null,s.hung,true));$('twinkle').append(charm)
 }
 const graphic=()=>'<canvas width="216" height="216" role="img" aria-label="贴好的报花" data-nws-art></canvas>';
 const pressed=yes=>'aria-pressed="'+!!yes+'"';
 function cutDesk(){
  // 首次定位和键盘都从纸心开始。每一格的行列仍按折纸坐标摆放。
  const cells=[spot(40),...spots.filter(tile=>tile.k!==40)].map(tile=>b('nwsSnip','',tile.k,'nws-cell',
   'aria-label="剪纸" data-fold="'+tile.index+'" tabindex="'+(tile.k===40?0:-1)+'" style="grid-column:'+(tile.col+1)+';grid-row:'+(tile.row+1)+'"')).join('');
  const choose=(key,labels,start=0)=>labels.map((label,i)=>b(key,label,i+start,'nws-choice')).join('');
  return `<section class="nws-desk" aria-label="报花手工桌">
    <div class="nws-fold">
     <div class="nws-sheet"><div class="nws-cut">
      <canvas width="216" height="216" aria-hidden="true"></canvas>
      <div class="nws-hit" role="group" aria-label="点纸面剪一刀，方向键移动，回车键剪纸，再剪同样的口子就复原">${cells}</div>
     </div></div>
     <div class="nws-panel">
      <div class="nws-status" role="status"></div>
      <div><b>纸色</b><div class="nws-row" role="group" aria-label="纸色">${choose('nwsInk',colors.map(row=>row[0]))}</div></div>
      <div><b>剪口</b><div class="nws-row" role="group" aria-label="剪口">${choose('nwsTool',tools.slice(1),1)}</div></div>
      <div class="nws-tools">${b('nwsUndo','退一刀')}${b('nwsZoom','放大纸面','','tool','aria-pressed="false"')}${b('nwsBlank','清空草稿')}${b('nwsRestore','取回原样','','jump')}${b('nwsHang','贴上窗','','primary')}</div>
     </div>
    </div>
    <div data-nws-foot></div>
  </section>`
 }
 function block(r){
  if(r.id==='nwsDesk')return S.guest?
   '<div class="nws-example">'+graphic()+'<span>角花样张。回到校对席，就能折出自己的花样。</span></div>':cutDesk();
  if(!['ponyRoom-1','kpsSill-1'].includes(r.id)||S.guest)return '';
  const {hung}=read();
  if(!hung)return '';
  const mail=r.id==='ponyRoom-1';
  const author=mail?D:M;
  return `<aside class="nws-reply" aria-label="本次来信 · ${author}" data-echo-target>
   <div class="nws-letter"><strong>本次来信 · ${author}</strong>${Q.replyTime(Q.echoReceived(r.id))}</div>
   ${graphic()}<div><b>${mail?'新剪的马鬃':'窗口售票'}</b>
   <p>${paperNote(hung,mail)}</p>
   ${a(mail?'kpsSill-1':'ponyRoom-1',mail?'慢半手的回条 ↗':'向晚的回条 ↗')}${a('nwsDesk','再剪一朵 ↗')}</div></aside>`
 }
 function saved(s){
  return s.hung?`<div class="nws-saved">${graphic()}<div><b>${colors[s.hung.ink][0]}报花已贴好</b>
    <div class="choices">${a('kpsSill-1','慢半手的回条')}${a('ponyRoom-1','向晚的回条')}${a('den','带回小屋')}
    ${b('wall','挂在我的桌面','nws','tool',pressed(S.wall==='nws'))}</div></div></div>`:''
 }
 function title(s){
  return colors[s.ink][0]+'窗花，剪了 '+s.pattern.replaceAll('0','').length+' 刀'
 }
 function receipt(root,s){
  const c=root.querySelector('[data-nws-art]');
  if(c){
   const m=s.hung||{ink:0,pattern:sample};
   paint(c,m);c.setAttribute('aria-label',(s.hung?'窗上那一张　':'样张　')+title(m))
  }
 }
 function match(x,y){return x&&y&&x.pattern===y.pattern&&x.ink===y.ink}
 function update(root,s,feedback){
  paint(root.querySelector('.nws-cut canvas'),s);
  for(const cell of root.querySelectorAll('.nws-cell')){
   const tile=spot(+cell.dataset.val),piece=+s.pattern[tile.index];
   cell.setAttribute('aria-pressed',!!piece);
   cell.setAttribute('aria-label','第 '+(tile.row+1)+' 行，第 '+(tile.col+1)+' 列，'+tools[piece]+'。'+
    (piece===s.tool?'补回':'剪'+tools[s.tool])+'，共 '+copies[tile.index]+' 处');
  }
  for(const choice of root.querySelectorAll('.nws-choice')){
   const field=choice.dataset.act==='nwsInk'?'ink':'tool';
   choice.setAttribute('aria-pressed',s[field]===+choice.dataset.val)
  }
  root.querySelector('[data-act=nwsUndo]').setAttribute('aria-disabled',s.undo.length===0);
  root.querySelector('[data-act=nwsRestore]').textContent=s.hung?'取回窗花':'取回样张';
  const hung=match(s,s.hung);
  root.querySelector('[data-act=nwsHang]').textContent=hung?'已贴上窗':s.hung?'换上这张':'贴上窗';
  root.querySelector('.nws-status').textContent=feedback||(hung?
   colors[s.ink][0]+'报花贴好了。点纸再剪。':'点纸剪一刀，再点补回。');
  const out=root.querySelector('[data-nws-foot]');
  if(out.dataset.copy!==JSON.stringify(s.hung)){
   out.dataset.copy=JSON.stringify(s.hung);out.innerHTML=saved(s);receipt(out,s)
  }
 }
 function hydrate(el){
  const root=el.querySelector('.nws-desk'),s=read();
  el.querySelectorAll('.nws-reply,.nws-example').forEach(r=>receipt(r,s));
  if(!root)return;
  update(root,s);
  const grid=root.querySelector('.nws-hit');
  // 同一叠先一起亮边，预览不动纸样，也不计入撤销。
  let shown;
  function preview(cell){
   const fold=cell?.dataset.fold;
   if(fold===shown)return;
   shown=fold;
   for(const other of grid.children)other.classList.toggle('nws-preview',other.dataset.fold===fold)
  }
  // 键盘移格引起滚动时，静止光标下也会发出 pointerover。只在真正移动时换预览。
  grid.onpointermove=e=>{
   if(e.pointerType!=='touch'&&(e.movementX||e.movementY||!grid.contains(document.activeElement)))preview(e.target)
  };
  grid.onpointerleave=()=>preview(grid.querySelector(':focus-visible'));
  grid.addEventListener('focusout',()=>preview(null));
  grid.addEventListener('focusin',e=>{
   if(!e.target.matches('.nws-cell'))return;
   grid.querySelector('[tabindex="0"]').tabIndex=-1;e.target.tabIndex=0;
   preview(e.target)
  });
  grid.onkeydown=e=>{
   const deltas={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9};
   if(!owns(deltas,e.key)||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
   e.preventDefault();e.stopPropagation();
   const tile=spot(+e.target.dataset.val),dest=spot(tile.k+deltas[e.key]);
   if(dest&&Math.abs(tile.col-dest.col)<=1)focusChoice(grid.querySelector('[data-val="'+dest.k+'"]'))
  }
 }
 function action(key,val,button){
  if(!key.startsWith('nws'))return false;
  if(S.guest||here().id!=='nwsDesk')return true;
  const root=button.closest('.nws-desk');
  if(!root)return true;
  if(key==='nwsZoom'){
   const sheet=root.querySelector('.nws-sheet'),zoom=sheet.classList.toggle('nws-large');
   button.setAttribute('aria-pressed',String(zoom));
   button.textContent=zoom?'还原纸面':'放大纸面';
   const tile=sheet.querySelector('[tabindex="0"]');
   if(tile)sheet.scrollLeft=tile.offsetLeft+tile.offsetWidth/2-sheet.clientWidth/2;
   tile?.scrollIntoView({block:'nearest',inline:'center'});
   return true
  }
  const s=read(),before=plate(s);
  let say='',placed=false;
  switch(key){
   case 'nwsInk':if(colors[+val])s.ink=+val;break;
   case 'nwsTool':if([1,2,3].includes(+val))s.tool=+val;break;
   case 'nwsSnip':{
    const tile=spot(+val);if(!tile)return true;
    const i=tile.index,cancel=+s.pattern[i]===s.tool;
    s.pattern=s.pattern.slice(0,i)+(cancel?0:s.tool)+s.pattern.slice(i+1);
    const n=copies[i];
    say=cancel?'补回了 '+n+' 处。':'剪出 '+n+' 处'+tools[s.tool]+'。再点补回。';
    break
   }
   case 'nwsBlank':s.pattern=blank;say=s.hung?'草稿清空了，窗上的那张还在。':'换了张整纸。';break;
   case 'nwsRestore':Object.assign(s,s.hung||{pattern:sample,ink:0});say=s.hung?'取回窗上那一张。':'取回手工版样张。';break;
   case 'nwsUndo':if(s.undo.length){Object.assign(s,s.undo.pop());say='退了一步。'}else say='还没动过这张纸。';break;
   case 'nwsHang':
    if(s.pattern===blank){say='先剪个小口子，让太阳进来吧。';break}
    if(match(s,s.hung)){say='这张还在窗上。';break}
    s.hung=plate(s);s.hungAt=Q.replyNow();placed=true;
    say='贴好了。向晚和慢半手各寄来一张回条。';break;
   default:return false
  }
  if(key!=='nwsUndo'&&!match(before,s)){s.undo.push(before);if(s.undo.length>24)s.undo.shift()}
  S.tasks.nws=s;persist();
  update(root,s,say);
  if(key==='nwsSnip'){
   const note=root.querySelector('.nws-status'),y=note.getBoundingClientRect().top;
   if(button.getBoundingClientRect().bottom-y<paper.clientHeight)note.scrollIntoView({block:'nearest'})
  }
  if(placed){
   if(S.wall==='nws')wallpaper();
   focusChoice(root.querySelector('.nws-saved [data-go]'))
  }
  return true
 }
 Q.modules.push({action,block,hydrate,wall,
  soundPanel(){
   if(S.guest||!read().hung)return '';
   return `<div class="choices">${b('wall','挂上窗花','nws','tool',pressed(S.wall==='nws'))}${a('nwsDesk','回报花手工桌')}</div>`
  }
 })
})();
