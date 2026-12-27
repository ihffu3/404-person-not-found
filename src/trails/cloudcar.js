// 2016 年的帘布小剧场。把三条弹幕收回去，看看火车的真正乘客。
(()=>{
 'use strict';
 const A='贴底飞',B='窗帘扣',C='短铅笔',D='小枕木',E='电波糖',F='勺柄朝上',G='小半卷',H='图书角';
 function page(id,site,title,author,at,text,board,tags,links,extra={}){
  Q.page(id,site,title,author,at,text,{board,tags,links,...extra});
  return (who,when,line,more=[])=>Q.reply(id,who,when,line,more)
 }
 const since=[
  ['trnDesk-7',B,'cmbSleeve','后来还真寄出了一串云','窗帘扣说，手可以放下了'],
  ['winBell-2',C,'cmbBang','三年前这块梆子还赶过一班车','短铅笔给你盖了个出站章']
 ];
 for(const [id,who,to,title,note] of since){
  (Q.more[id]??=[]).push([to,title]);
  Q.echoPlace(who,t=>t.cmb?.done,id,note)
 }
 const sleeve=page('cmbSleeve','pic','拆了蓝帘子，按春天说的寄去三团云',B,'2016-09-08 16:13',
  '白布是旧衬衣的两个袖头，磨薄的地方塞棉絮。剪完刚好一大两小。蓝帘子给你挂后面，第三幅上头有几个眼儿，拉远点当星星。',
  '布头交易','桌上火车 衣袖 云团 棉花 布景 别针',[['trnDesk-7','四月许过一串云'],['trnLoop-7','刚退下来的蓝布'],['cmbDesk','片子底下有人喊我']]);
 sleeve(D,'2016-09-08 16:36','线一头拴着什么？刚才碰到桌沿，两头一齐沉下去了。');
 sleeve(B,'2016-09-08 16:59','铅笔。另一头是我拿钥匙和人换来的半块橡皮，等你拿它刻出个什么。');
 sleeve(H,'2016-09-08 17:21','昨天那两节车厢还在我家碗柜里，别急着刻。');
 sleeve(A,'2016-09-08 21:18','我可以让看电影的人也搭个车。片子底下留块空给我。');
 sleeve(G,'2016-09-09 09:33','最底下一排放桌腿。');
 sleeve(A,'2016-09-09 10:02','那我蹲下来拍，往上给你空三排。');

 const bang=page('cmbBang','radio','木梆子借出去半夜，第二天带个精致的小窟窿回来',C,'2016-09-10 09:46',
  '昨晚楼下演戏，拿去当发车铃。刚把它搁回桌子上，里面一截蓝线头落了出来。我没说借给你们钻呀。',
  '播音室借条','出站 发车 木梆子 线轴 飞线 帘布',[['cmbSleeve','收件的人说只拆过这只包'],['cmbDesk','有人让它开车'],['cmbStub','窟窿一头有把铅笔']]);
 bang(F,'2016-09-10 09:54','别急着骂。上星期谁敲得起劲，小木钉飞到我盆里了？');
 bang(C,'2016-09-10 10:06','我还以为是你炒菜掉出来一粒花生。');
 bang(B,'2016-09-10 11:20','孔是现成的。我顺手把三朵云穿在上面，手酸了就放下来歇歇。');
 bang(D,'2016-09-10 11:49','昨晚你出去吃夜宵以后，我给它找了个能搭手的。');
 bang(E,'2016-09-10 12:03','我来拿听众来信，开门看到你们几个站成一排，手里什么都没有。');
 bang(C,'2019-08-18 20:31','今晚用了这根，还缠了一小截蓝线。饭点一到，小孩子全趴窗子上学火车。',[['winBell-2','后来厂里拿它报饭点']]);

 const desk=page('cmbDesk','dv','云上慢车 · 弹幕小剧场',A,'2016-09-11 14:00',
  '三位扶云的人各留了一行字。点带「云」字牌的三条弹幕，替他们接手。嫌跑得快，先把画面定住。',
  '放映室','弹幕 弹慕 弹幕墙 滚动评论 云上慢车 站内弹幕 满屏字 抓弹幕 发弹幕 放弹幕 飞字 飘字 弹幕视频 关弹幕',[['cmbSleeve','布景拿什么缝的'],['cmbBang','取景那晚丢了颗钉子'],['cmbCrowd','有人带着板凳来坐火车']]);
 desk(B,'2016-09-11 14:14','我那条刚写完，跑得比云还快。');
 desk(H,'2016-09-11 14:35','有空位，给我在最后一节留个座。碗擦干了，今晚送回去。');
 desk(A,'2016-09-11 14:43','底下有几个现成的牌子。先叫他们几个松开手，轮到你时，挑个喜欢的挂上。');
 desk(D,'2016-09-11 18:59','有点后悔把车漆成红的。隔老远认成烧开了的茶壶，伸手就来拔盖。');
 desk(C,'2016-09-12 08:35','大家都以为我在最左边。看见中间露半截铅笔了没？');
 desk(A,'2023-08-15 17:28','上面抓不住就按定住，六句话会排好队，拿键盘也能挨个挑。');

 const crowd=page('cmbCrowd','radio','征集车厢里的一样东西，免票，能搁在掌心就行',E,'2016-09-12 18:01',
  '听众把家里的小家具送到活动室，打算搭那班在桌上跑的车。一人一件。片子右下角的小小一张板凳已经有人坐了，坐着的是一块方糖。',
  '晚风来信','听众投递 家具 方糖 末班车',[['cmbDesk','排着队给火车捎句话'],['cmbBang-5','开门看见空着的手'],['cmbWindow','有位乘客掉了下来']]);
 crowd(H,'2016-09-12 18:10','凳子是我带的。方糖我放在前头给司机，怎么抢我的座位。');
 crowd(D,'2016-09-12 18:14','下坡，骨碌过去的。');
 crowd(A,'2016-09-12 18:20','我带了个磁铁，刚一放上去三只轮子全停了。');
 crowd(F,'2016-09-12 18:25','带一粒花生，顺便试试能不能堵个小眼。');
 crowd(C,'2016-09-12 18:46','你别动那个眼。她穿过蓝线以后，我拿手电筒一照，往墙上打了一个月亮。');

 const win=page('cmbWindow','press','活动室里的一次脱轨，滚下来的是乘客',G,'2016-09-13 16:10',
  '小车出站，最后一节挂着的棉花扫掉了车上的方糖。它滚到两只空线轴中间，从头跟到了尾。坐在桌边上的人看着它，谁也没伸手拿。',
  '街坊供稿','针织厂 影子戏 观众 来信 小板凳',[['cmbCrowd-1','谁带来的凳子'],['cmbDesk','棉花往哪边飘'],['cmbFly','窗子底下那行字是谁写的']]);
 win(D,'2016-09-13 16:11','车好好的，能换个题目吗？');
 win(G,'2016-09-13 16:32','换过了。原来叫活动室里的一次翻车。');
 win(H,'2016-09-13 16:57','那两只空轴让给我吧。我拿它俩当桌子腿，再找一片饼干搁上头。');
 win(B,'2016-09-13 17:09','等会儿，还得靠它们收线。');
 win(A,'2016-09-13 19:45','听明白了。先把你手头这趟开完，再过来吃饭。');

 Q.people[A]={id:'cmbFly',ico:'ship',hobby:'往短片底下塞悄悄话，替最晚进来的人看座位',online:'闭幕灯亮以后',sig:'我在椅子缝里也能看完。',friends:[G,H,D,C],avatars:['2010 半张折起来的板凳','2016 最后一排的蓝线轴','2023 车头上冒出一朵布云']};
 Q.doorbell.cmbFly=['后排留了两张小板凳。','你坐这张，我去挪挪放映机。','怎么坐下去这么硌？谁在上头留了一块糖。','cmbCrowd-1','板凳的失主'];
 const fly=page('cmbFly','home','看电影的脚，放哪里合适？',A,'2010-07-06 19:15',
  '我家那只折凳太低，坐下来两条腿戳在最前面，过路的全来踩我的脚。穿了双新鞋，回家一只大一只小。求换高一点的。',
  '后排座位','放映员 折叠凳 电影 户外放映 贴底飞',[['cmbWindow','后来给人留了一只更小的'],['cmbDesk','我拿字给你占座']]);
 fly(H,'2010-07-06 19:45','借你一只饭桌底下的，坐完给我放回去。');
 fly(A,'2010-07-07 20:10','今天后面又坐了个更矮的，我把饭凳借他了。明天还。');
 fly(A,'2014-08-07 16:35','今年在墙上放映，终于学会坐在最外边，搭一条腿在台阶底下，够得着卖冰的。');
 fly(G,'2016-09-10 13:03','怎么打出来一排字，正好贴在大家脚底下飞过去的？');
 fly(A,'2016-09-10 13:08','定了个位置，挪了一下午。往上一点就错过大家的鞋底了。');
 fly(A,'2023-08-15 17:35','这几年家里多出六只折凳。手生了，掰了半天不知道该先拉哪头。');

 Q.people[C]={id:'cmbStub',ico:'star',hobby:'拿短铅笔画下工表，借梆子给厂里的娃娃排戏',online:'食堂收空碗的时候',sig:'末尾有个零，翻过来再看一遍。',friends:[E,B,F,A],avatars:['2012 手指那么长的黄铅笔','2016 带根蓝线的梆子','2020 擦过油墨的手']};
 Q.doorbell.cmbStub=['你听过一把铅笔滚下楼吗？','一把从楼梯上滚下去，就剩两支肯停。','剩下一支给你，替我记下哪儿该打个结。','cmbSleeve-2','铅笔的另一头'];
 const stub=page('cmbStub','home','一把铅笔削到多短才舍得丢',C,'2012-06-17 11:22',
  '播音桌下的小抽屉关不上。攒了两大把短的，扔又舍不得。先挑一支穿了根棉线，从有小洞的那头拴牢了，挂在门口给来借东西的人写名字。',
  '广播室杂物','铅笔头 借物 梆子 下工 广播室',[['cmbBang','偶尔也能借到另一块木头'],['winBell-2','后来这间屋里有两种铃'],['cmbFly','来借过一大把的人']]);
 stub(E,'2012-06-17 11:36','你再找两支把水槽边上那张桌子垫平一点。');
 stub(C,'2012-06-17 12:20','一头圆一头六角的，放下去还往你那里滚。');
 stub(A,'2016-09-08 17:10','能借我六支吗？有三个人得腾出手去扶云，得给每个人捎一副拐。');
 stub(C,'2016-09-08 17:25','匀你五支。最后一支得留给你签名。');
 stub(C,'2020-08-18 18:51','今天都用上了。隔壁窗口那一排全来对我的表，谁来都问有没有笔。',[['winTap-1','楼上看得见的那一下']]);
 stub(C,'2023-08-15 18:12','第一支还挂着。摸过去，六条棱都平了。');

 const ink='#252344',navy='#242f60',lineBlue='#4892ce',teal='#41bab8',shale='#4b5484',haze='#9cbacc',stitch='#bce8d9',paperWhite='#fff4cd',yellow='#ffd95b',orange='#e89244',red='#c63f4c',pink='#ff7461',tan='#bc7973',brown='#783f51',skin='#f5bf8f';
 function puff({dot,box,pt},x,y,z){
  const r=z?6:4;
  for(const [dx,dy,cr] of [[-r-1,1,r],[0,-2,r+2],[r+2,1,r+1]]){
   dot(x+dx,y+dy+1,cr+1,cr,navy);dot(x+dx,y+dy,cr+1,cr,haze);
   dot(x+dx,y+dy-1,cr,cr-1,paperWhite)
  }
  box(x-r*2,y,4*r+1,r-1,paperWhite);
  for(let i=-r*2;i<r*2;i+=3)box(x+i,y+2,2,1,tan);
  pt(x-2,y-1,brown);pt(x+2,y-1,brown)
 }
 function spool({dot,line,box},x,y,t){
  dot(x,y,9,9,ink);dot(x,y,8,8,orange);dot(x,y,7,7,brown);dot(x,y,6,6,skin);
  for(let i=0;i<5;i++){
   const a=1.25663*i+t;dot(x+Math.round(4*Math.cos(a)),y+Math.round(4*Math.sin(a)),1,1,brown)
  }
  dot(x,y,2,2,ink);box(x,y-1,1,2,yellow)
 }
 function car(g,x,y,engine,t){
  const {box,dot,line,poly,pt}=g;
  if(engine){
   box(x+13,y-13,19,12,ink);box(x+14,y-12,17,9,red);box(x+15,y-11,16,3,pink);
   box(x+24,y-18,6,6,ink);box(x+22,y-21,10,4,navy);box(x+22,y-21,10,1,orange);
   box(x+17,y-16,4,3,orange);box(x+18,y-17,2,2,yellow);
   box(x-1,y-22,17,22,ink);box(x,y-20,15,18,red);box(x+1,y-19,13,10,orange);box(x+2,y-18,11,9,navy);
   dot(x+7,y-12,3,3,skin);dot(x+6,y-14,3,1,brown);pt(x+9,y-12,ink);
   box(x-3,y-23,21,3,ink);box(x-2,y-23,19,1,pink);box(x+3,y-7,8,2,yellow);
   dot(x+32,y-7,3,4,ink);dot(x+32,y-7,2,3,yellow);box(x+32,y-9,2,3,paperWhite);
   poly(pink,[x+31,y-3,x+38,y+4,x+31,y+4])
  }else{
   box(x-1,y-15,34,14,ink);box(x,y-14,32,11,teal);
   box(x-2,y-16,36,3,ink);box(x-1,y-16,34,1,haze);
   for(let j=2;j<32;j+=8){
    box(x+j,y-12,5,6,navy);box(x+j,y-12,5,5,paperWhite);box(x+j+1,y-8,3,2,orange)
   }
   box(x,y-5,32,1,yellow)
  }
  box(x-3,y-3,38,4,ink);box(x-2,y-3,36,1,orange);box(x-7,y,43,2,ink);
  for(let q=0;q<3;q++){
   const xx=x+5+q*10,yy=y+2;
   dot(xx,yy,5,5,ink);dot(xx,yy,4,4,q===1&&engine?red:shale);
   const dy=2*Math.sin(t),dx=2*Math.cos(t);
   line(xx,yy,xx+dx,yy+dy,stitch);pt(xx,yy,skin)
  }
  if(engine)line(x+5+2*Math.cos(t),y+2+2*Math.sin(t),x+25+2*Math.cos(t),y+2+2*Math.sin(t),paperWhite,1)
 }
 function backdrop(g){
  const {box,dot,line,pt,star,poly,grad}=g;
  grad(0,110,'#18284e','#395ca6','#9978a0');
  for(let x=-2;x<224;x+=17){
   box(x,0,6,100,'#222a632e');box(x+6,0,2,94,'#8ed2e33c');
   for(let y=1;y<90;y+=5)box(x+4,y,1,2,'#adf6ff38')
  }
  for(let i=0;i<60;i++){
   const x=(i*49+23)%216,y=8+((i*i*29+13*i)%69);
   if(i%11===0)star(x,y,yellow,i%2?2:3);else pt(x,y,i%4===0?yellow:stitch)
  }
  dot(187,21,11,11,orange);dot(187,20,10,10,yellow);dot(191,17,9,9,'#345396');
  for(let i=0;i<6;i++){
   const x=i*46-15,y=73-[12,1,7,18,3,9][i];
   poly(shale,[x-32,94,x,y,x+54,94]);
   for(let j=3;j<34;j+=5)line(x+j,y+j*.67,x+j+2,y+(j+2)*.67,haze)
  }
  for(let i=0;i<9;i++){
   const x=i*28-8,y=[73,78,81,70,74,81,71,83,69][i];
   box(x,y,20,32,navy);box(x+1,y,17,23,i%2?teal:'#5674a0');box(x+4,y-7,3,6,navy);
   poly(ink,[x-2,y,x+10,y-9,x+21,y]);line(x-1,y,x+10,y-9,tan);
   for(let w=2;w<17;w+=5)for(let h=4;h<17;h+=6)box(x+w,y+h,3,4,(w+i+h)%3?yellow:navy)
  }
  box(0,94,216,28,brown);box(0,95,216,15,orange);box(0,96,216,4,skin);
  for(let x=0;x<216;x+=6){box(x,103,4,1,tan);box(x+1,109,2,1,paperWhite)}
  for(let x=1;x<216;x+=5)box(x,114,3,1,skin);
  box(0,97,216,3,ink);box(0,97,216,1,stitch);
  for(const x of [0,211]){
   box(x,0,5,104,brown);box(x+2,0,2,104,tan)
  }
 }

 let stage;
 function draw(g,mask,done,t=0){
  const {box,dot,line,pt,ctx}=g;
  if(!stage){stage=document.createElement('canvas');backdrop(art(stage,216,122))}
  ctx.drawImage(stage,0,0);
  const speed=done?15:4,dx=done?Math.floor((t*speed+170)%376)-160:42+Math.round(9*Math.sin(t*.44)),phase=done?t*3:1.8*Math.sin(t*.44);
  for(let j=0;j<3;j++){
   const held=mask&(1<<j),x=held?dx+16+j*40:48+j*60+Math.round(Math.sin(t+j)*3),
    y=(held?[51,58,49][j]:[60,54,62][j])+Math.round(Math.sin(t*1.7+j)*1.8);
   if(held){
    const end=dx+17+j*40;
    line(x,y+3,end,74,stitch);box(end-2,73,5,2,yellow);
    if(j<2)line(x+6,y+3,x+35,y+(j===0?8:-6),teal)
   }else{
    line(x,0,x,y,stitch);line(x,y,x+(j===0?-20:20),107,lineBlue)
   }
   puff(g,x,y,j===1)
  }
  for(let j=0;j<3;j++)car(g,dx+j*40,89,j===2,phase);
  for(let i=0;i<3;i++){
   const f=(i+t*1.25)%3;
   dot(dx+106-f*3,66-f*3,Math.floor(f+1),Math.floor(f+1),i===0?haze:paperWhite)
  }
  for(const x of [16,199]){
   line(x,110,x<100?199:16,108,lineBlue,2);
   spool(g,x,109,phase*.55)
  }
  const sugar=done?17+Math.round((t*speed+88)%175):98;
  box(sugar-3,102,7,7,tan);box(sugar-3,101,6,6,paperWhite);box(sugar-2,101,4,1,'#fff');
  pt(sugar-2,105,haze);pt(sugar+1,103,tan);
  if(!done&&!(mask&2)){
   line(104,5,120,0,ink,4);line(104,5,120,0,yellow,3);box(97,0,9,6,skin);box(101,3,3,5,skin)
  }
 }
 Q.portrait('半张折起来的板凳',({box,line})=>{
  line(6,11,23,27,brown,3);line(24,11,7,27,ink,3);box(4,9,23,4,orange);box(16,9,1,4,ink);box(4,9,10,1,skin)
 });
 Q.portrait('最后一排的蓝线轴',g=>{g.box(6,5,20,22,lineBlue);g.box(4,3,24,4,orange);g.box(4,25,24,4,orange);spool(g,16,16,1)});
 Q.portrait('车头上冒出一朵布云',g=>{g.box(1,1,30,30,navy);puff(g,16,11,true);g.box(10,22,14,7,red);g.box(19,18,5,5,orange);g.box(9,20,8,3,skin)});
 Q.portrait('手指那么长的黄铅笔',({line,box})=>{
  line(5,22,21,6,ink,7);line(6,22,21,7,yellow,5);line(20,8,23,5,red,6);line(3,26,7,22,skin,4);box(2,28,3,2,navy)
 });
 Q.portrait('带根蓝线的梆子',({box,dot,line})=>{
  box(2,11,27,10,brown);box(3,11,25,7,orange);box(5,13,17,1,paperWhite);dot(24,15,2,2,ink);line(24,15,16,26,lineBlue,2);line(17,25,7,23,teal)
 });
 Q.portrait('擦过油墨的手',({box,pt})=>{
  for(let i=0;i<4;i++){box(9+i*4,5-[0,2,1,-2][i],3,15,skin);box(9+i*4,8,3,3,navy)}
  box(9,17,15,11,skin);box(5,13,3,10,skin);box(7,19,6,6,skin);box(5,13,3,3,navy);box(12,22,6,1,brown)
 });
 Q.cloudPrint=()=>{
  if(S.guest||!S.tasks.cmb?.done)return;
  const c=document.createElement('canvas');draw(art(c,216,122),7,true,2);return c
 };

 const comments=[
  [B,'袖口别起毛','窗帘扣把左边这团系在末节车厢上，手终于能垂下来。'],
  [H,'谁把山端走了','图书角去盛饭了。等一会儿，山还会回来。'],
  [C,'借支铅笔','中间那团的线松了。短铅笔扔下小木棍，比了一下大拇指。'],
  [G,'糖要滚啦','小半卷把镜头压低，正好看见一只角磕掉的方糖。'],
  [D,'烟囱烫不烫','小枕木把最后一只别针插进了烟囱里，右边的云坐了车头。'],
  [F,'先别关窗','勺柄朝上的花生刚刚飞出去。谁在外面，请递回来。']
 ];
 const my=['山我端回来了','请方糖坐稳','给我留个靠窗的座'];
 const blank=()=>({mask:0,still:false,done:false,line:-1});
 Q.goodCloud=s=>!!s&&Number.isInteger(s.mask)&&s.mask>=0&&s.mask<=7&&typeof s.still==='boolean'&&typeof s.done==='boolean'&&
  (!s.done||s.mask===7)&&Number.isInteger(s.line)&&s.line>=-1&&s.line<my.length&&(s.line===-1||s.done);
 const state=()=>!S.guest&&Q.goodCloud(S.tasks.cmb)?S.tasks.cmb:blank();
 const count=s=>[1,2,4].filter(n=>s.mask&n).length;
 const freeze=s=>!!(s.still||S.quiet||reduce);
 const note=s=>s.done?'梆子一落，三团云跟着火车一起进了站。':s.mask===7?'三根线都拴好了，开车吧。':'认准「云」字，点三条。';
 const key=(k,label,i='',more='')=>`<button type="button" data-act="cmb${k}" data-val="${i}" class="cmb-key" ${more}>${label}</button>`;
 const call=s=>freeze(s)?(S.quiet||reduce?'换一格':'继续放映'):'定住画面';
 const personal=s=>s.done&&s.line>=0?`<span class="cmb-own">我　${my[s.line]}</span>`:'';
 function flyer(s,i){
  const [who,text]=comments[i],tag=i%2===0,taken=tag&&s.mask&(1<<(i>>1));
  return `<button type="button" class="cmb-fly" data-act="cmbCatch" data-val="${i}" aria-label="${taken?'已接手，':tag?'云，':''}${who}，${text}" ${taken?'disabled':''}>${tag?`<b>${taken?'✓':'云'}</b>`:''}${text}</button>`
 }
 function panel(s,line){
  const screen=`<div class="cmb-theatre">
   <canvas class="cmb-film" role="img" aria-label="红色小火车在蓝帘子前穿行，车上拴了${count(s)}朵布云"></canvas>
   ${s.done?personal(s):`<div class="cmb-stream" role="group" aria-label="旧站弹幕">${[0,1,3,2,4,5].map(i=>flyer(s,i)).join('')}</div>`}
   </div>`;
  const tools=`<div class="cmb-tools">
   ${key('Still',call(s))}<strong>布云 ${count(s)}/3</strong>
   ${s.mask===7&&!s.done?key('Loose','拉线开车'):''}
  </div><p role="status" class="cmb-note">${line||note(s)}</p>`;
  const gift=`<div class="cmb-gift"><b>选一句弹幕，留在自己的放映页</b>
   <div class="cmb-row">${my.map((x,i)=>key('Line',x,i,'aria-pressed="'+(s.line===i)+'"')).join('')}${s.line>=0?key('Line','撤下',-1):''}</div>
   <div class="cmb-row">${a('trnDesk-7','窗帘扣的包裹')+a('winBell-2','短铅笔盖的章')}</div>
  </div>`;
  return screen+`<div class="cmb-house">${tools}${s.done?gift:`<div class="cmb-guide">${s.mask!==7?'点错也能听他们说话。按 Tab 选字时，弹幕会停下来。':'木梆子只有一把，握住它的人在中间。'}</div>`}</div>`
 }
 function block(r){
  if(r.id==='cmbDesk'&&!S.guest){
   const s=state();
   return `<section class="cmb" aria-label="云上慢车" data-still="${+freeze(s)}">${panel(s)}</section>`
  }
  if(['cmbSleeve','cmbCrowd','cmbWindow','cmbDesk','cmbBang'].includes(r.id)){
   return `<figure class="cmb-photo"><canvas role="img" aria-label="蓝帘布景，三节小火车"></canvas><figcaption>${r.id==='cmbDesk'?'回校对席就能接住三朵云。':a('cmbDesk','挤到前排看看车窗')}</figcaption></figure>`
  }
  const i=since.findIndex(([id])=>id===r.id);
  if(i<0||!state().done)return '';
  return `<aside class="cmb-return"><canvas role="img" aria-label="云朵拴在小火车上"></canvas><div><b>${i?'北门小站 · 验讫':'蓝线团寄到了'}</b><p>${i?'拿手头的木梆子蘸了点红泥，盖一下，票背面多出一轮小白月亮。你再来坐车，给门口看那个小圆就行。':'小枕木把线绕在车轮上，车轮一转，三个人都能把手放下来了。你猜还捎回来什么？半块方糖，四个角磕掉一个。'}</p>${a('cmbDesk','再看一回小火车')}</div></aside>`
 }

 let playing;
 const positions=new WeakMap();
 function stop(){
  if(!playing)return;
  cancelAnimationFrame(playing.id);playing=null
 }
 function show(root,s){
  stop();root.dataset.still=String(+freeze(s));
  const g=art(root.querySelector('.cmb-film'),216,122);
  let t=positions.get(root)??(s.done?2:0);
  draw(g,s.mask,s.done,t);
  if(freeze(s))return;
  const clip={id:0};
  playing=clip;
  let then=performance.now();
  function tick(now){
   if(clip!==playing)return;
   if(!root.isConnected||S.hidden||here().id!=='cmbDesk'||S.guest){stop();return}
   if(freeze(s)){root.dataset.still='1';root.querySelector('[data-act=cmbStill]').textContent=call(s);stop();return}
   if(dlg.open||document.hidden)then=now;
   else if(now-then>=66){
    t+=Math.min(.12,(now-then)*.001);then=now;
    positions.set(root,t);draw(g,s.mask,s.done,t)
   }
   clip.id=requestAnimationFrame(tick)
  }
  clip.id=requestAnimationFrame(tick)
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('.cmb-photo canvas,.cmb-return canvas')){
   const sent=!!c.closest('.cmb-return');draw(art(c,216,122),sent?7:0,sent,sent?2:0)
  }
  const root=el.querySelector('.cmb');if(root&&!S.guest)show(root,state())
 }
 function action(k,val,btn){
  if(!k.startsWith('cmb'))return false;
  const root=btn.closest('.cmb');if(!root||here().id!=='cmbDesk'||S.guest)return true;
  const i=Number(val),s=state(),fromKeys=btn.matches(':focus-visible');
  let focus='[data-act=cmbStill]',line;
  if(k==='cmbStill'){
   if(S.quiet||reduce){
    positions.set(root,((positions.get(root)??(s.done?2:0))+1.5)%11)
   }else s.still=!s.still
  }else if(k==='cmbCatch'&&!s.done&&comments[i]){
   const [who,,reply]=comments[i];line=who+'　'+reply;
   if(i%2){root.querySelector('.cmb-note').textContent=line;return true}
   s.mask|=1<<(i>>1);
   if(s.mask===7){line+=' 可以开车啦。';focus='[data-act=cmbLoose]'}
   else if(fromKeys)focus='[data-act=cmbCatch]:enabled'
  }else if(k==='cmbLoose'&&!s.done&&s.mask===7){
   s.done=true;positions.set(root,2);focus='[data-act=cmbLine][data-val="0"]'
  }else if(k==='cmbLine'&&s.done&&(i===-1||my[i])){
   s.line=i;focus='[data-act=cmbLine][data-val="'+Math.max(i,0)+'"]'
  }else return true;
  S.tasks.cmb=s;root.innerHTML=panel(s,line);show(root,s);
  if(fromKeys)focusChoice(root.querySelector(focus));
  else if(root.offsetHeight+8<paper.clientHeight)root.scrollIntoView({block:'nearest'});
  persist();return true
 }
 Q.modules.push({block,hydrate,action,leave:stop})
})();
