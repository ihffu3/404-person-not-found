// 西塘放映组。两次活动分年题签，给同一座桥留足三秒。
(()=>{
 'use strict';
 const A='空两格',B='半秒钟',C='莲子芯',D='砖缝里',E='半步远',F='四号电池',G='燕尾夹',H='电波糖',I='海螺耳';
 function page(id,site,title,who,at,text,board,tags,links,extra={}){
  Q.page(id,site,title,who,at,text,{board,tags,links,...extra});
  return (name,time,body,more=[])=>Q.reply(id,name,time,body,more)
 }
 (Q.more['flyRepeat-8']??=[]).push(['sbtStill','莲子芯要的那段，洗出来了']);
 (Q.more['jogLamp-6']??=[]).push(['sbtTalk','两声「我啊」，替谁留在银幕上']);
 Q.echoPlace(C,t=>!!t.sbt?.done,'flyRepeat-8','莲子芯给奶奶搬了把靠背椅');
 Q.echoPlace(D,t=>!!t.sbt?.done,'jogLamp-6','砖缝里听见了第二声我啊');

 const talk=page('sbtTalk','radio','把这两个字借来，做一次听写',H,'2015-05-02 09:04',
  '昨晚半步远说有顶帽子跑了两趟。他说完我在看秒针，就两下的工夫，门口有个小的也说了遍我啊。两个声音叠在一块儿，拿来给新来的练练笔。',
  '周六交班','口述稿 谁的声音 重音 蓝帽 听写',[['jogLamp-6','砖缝里一早就来了'],['sbtClock','谁记下了先后'],['sbtDesk','银幕上的两秒钟']]);
 talk(D,'2015-05-02 09:12','就是我弟！他以为收音机里的人问他。');
 talk(E,'2015-05-02 09:15','怪不得那边也有人应。我看看，咱俩戴的帽子是不是一样的蓝？');
 talk(D,'2015-05-02 09:20','没有，他提着上衣两只袖子，把自己的脑袋往里一塞。');
 talk(B,'2015-05-02 11:00','还得麻烦你们再放一遍。第一声我找着了，第二声正好夹在门开和门关的中间。');
 talk(H,'2015-05-02 11:41','再放一遍可以。请门口几位先别学。');
 talk(A,'2019-09-08 14:27','给你俩写在同一行，中间留两格，坐在后排一眼也分得开。',[['sbtPaper','后排在纸上画了道门']]);

 const still=page('sbtStill','pic','最下面那条白边先别裁掉',C,'2021-10-14 12:07',
  '我奶奶想看的就是这段。按停了给她瞧，最下面一行小字挡着桥脚，字灭了车又跑起来了。四号舅舅把字和图分开寄来，足有两个信封。',
  '放映回执','桥面 停住的车 奶奶留影 片中一帧',[['flyRepeat-8','散场前跟拍片的要过'],['sbtClock','字幕栏留到哪一秒'],['sbtDesk','用一条空白换这段桥']]);
 still(F,'2021-10-14 12:12','那个厚信封别随手扔啊！邮票底下还有一张胶卷。');
 still(C,'2021-10-14 13:06','正要问您。底下这片亮亮的是第二天夜里骑车的吗？');
 still(F,'2021-10-14 13:40','嗯，二〇一〇年。过桥那一圈，三个人在路口捏了闸。后面有人指着水边叫我往下拍。',[['flyRepeat','车子停下以后']]);
 still(A,'2021-10-14 16:48','我把那三秒里头的字全移开，留一张干干净净的给她。');
 still(C,'2021-10-14 19:58','三秒够了。我坐边上，给她按暂停。');
 still(B,'2022-08-16 09:30','看见桥边的小碗没，里面还有一颗莲子。上星期试放胳膊架高一点就看得见。');

 const sheets=page('sbtPaper','dv','最后一排的同学，请把白纸竖起来',A,'2011-09-08 18:12',
  '今天讲挂字幕。调个位置，不想挡住人家新买的鞋。前排说往下，后排使劲摆手。去后排坐一回，纸上的人只剩两条裤腿，鞋在前面那位的脑袋上。',
  '剪辑课','外挂字条 练习 后排 字卡 纸门',[['sbtLine','空出来的两个方格'],['sbtClock','放映员用过的秒表']]);
 sheets(G,'2011-09-08 18:23','我搬把椅子过来坐最后一排。要我把帽子摘了吗？');
 sheets(A,'2011-09-08 19:07','帽子换到膝盖上。帽檐底下的字我只看得见上半拉。');
 sheets(B,'2011-09-08 20:14','纸竖着叠成三扇门。左边的先开，右边的后来。中间那个正对一双鞋，空着。');
 sheets(G,'2011-09-09 12:31','走到中间时，两边的门把手一人扶一个。放完一场我要画张图了。');
 sheets(I,'2018-05-24 20:09','我那条名字太长，过这道门怕被夹一截。手里有没有多一张？',[['votEar-5','落在队尾的字']]);
 sheets(A,'2018-05-24 20:17','来吧，拿第二扇。门开着，字能在中间等你。');

 const clock=page('sbtClock','room','停表上的三道红线，谁也别去擦',B,'2022-08-15 18:15',
  '剪了十二秒西塘。前面取二〇一五年的蓝帽，后面接二〇一〇的夜骑。把那天电台问答和摄影师的手记配在一块儿。手记写的「往下」，当时真有人喊。',
  '剪片交接','场记表 挪时间 红线 西塘 两点光',[['sbtTalk','谁在门口答了一声'],['sbtStill','谁在看桥'],['sbtDesk','带着场记去挂字幕']],{
   detail:'01 秒，蓝帽举手，头两声排在一行。\n04 秒，刹车灯同亮，三辆车停了。\n06 至 08 秒，不叠字，给奶奶看桥。\n09 秒，镜头往下，两只小灯一起飞离水面。'
  });
 clock(F,'2022-08-15 18:28','我当时也往下瞧了，录下来一双自己的鞋。');
 clock(G,'2022-08-15 18:43','那双鞋上回见就没系鞋带。你怎么穿着它跑的？');
 clock(F,'2022-08-15 18:46','站着拍的，跑的是镜头。这次把鞋剪了，湖边那段留下来。');
 clock(C,'2022-08-15 20:23','奶奶说自己的碗也可以剪。舍不得里面那颗莲子，想让你把它粘回去。');

 const desk=page('sbtDesk','dv','西塘字幕组 · 给桥留三秒',A,'2022-08-16 18:08',
  '对着动作给三行字幕定出场时间，每行亮两秒。第六到第八秒请留白。',
  '短片作坊','字幕组 字幕祖 时间轴 字幕文件 打轴 srt 外挂字幕 滚动字幕 西塘短片 口述字幕 逐帧 字幕条',[['sbtClock','场记表 · 三道红线'],['sbtTalk','第一句，门外有个小孩'],['sbtStill','后面三秒留给谁']]);
 desk(E,'2022-08-16 18:14','一看这个手势，我就知道那顶帽子还没还回去。');
 desk(I,'2022-08-16 19:03','你们的字这回一点都不走？');
 desk(A,'2022-08-16 19:21','等人家看完再下去。走的是背后那座桥。');
 desk(C,'2022-08-16 20:00','搬椅子去啦。别急着把灯关了。');

 Q.people[A]={id:'sbtLine',ico:'pc',sig:'两个空格，给说话的人换口气。',online:'站到放映厅的最后一排',hobby:'剪字幕纸条，留两个字的宽度给隔壁答话的人',friends:[B,G,I,C],avatars:['2011 一扇纸门','2018 排在最后的字','2022 桥下的两盏小灯']};
 Q.people[B]={id:'sbtHand',ico:'star',sig:'慢半秒，等一等说话的人。',online:'擦停表的玻璃',hobby:'给旧影片找出第一格动作，修停表和鞋扣',friends:[A,F,D,H],avatars:['2011 捡来的秒针','2012 鞋扣上的星','2022 三道红线的表']};
 Q.doorbell.sbtLine=['靠过道坐吗？','我坐后排，门口给你留一个。','成。你坐好把手伸过来试试，挡住了谁的字，我就替它挪一挪。','sbtPaper-3','后排的纸门'];
 Q.doorbell.sbtHand=['这个表每圈差半秒，还用得上吗？','借我拿去给后排的同学计时。','她每次都等屏幕黑了再离开。多出来的半秒够她再看见自己一次。','sbtClock-1','镜头边的那双鞋'];
 const line=page('sbtLine','home','把空格按两次的习惯',A,'2011-09-09 13:45',
  '打完一句换人了，就空两格。机房有个键一按连跳八下，恰好能站进去我们全班最短的一排。',
  '空行簿','打字 间距 空格 跳行',[['sbtPaper','把纸条举高一点'],['sbtHand','找个合用的表']],{skin:'lemon'});
 line(B,'2011-09-09 15:31','你们一排才站四个？');
 line(A,'2011-09-09 15:49','三个，还有个给我们拍照的。');
 line(G,'2012-03-23 13:22','上回那位摄影师把相机摆在窗台，人钻进镜头里拍了个全家福。');
 line(I,'2019-09-08 14:44','空格借我一点，最后那个字不愿意掉队。');
 line(A,'2019-09-08 15:07','让它站摄影师边上，够得着。');
 const hand=page('sbtHand','home','停表有三种，从手里掉下去都一样快',B,'2011-09-08 20:36',
  '手心有汗，顺着手腕滑到鞋扣那儿。师傅把停表捡起来一修，说表带坏了，针没事。后来关了灯，我在棉袜上又摸到一根。',
  '放映前后','表带 针 钟表 片头',[['sbtClock','后来我给表盘画了三道线'],['sbtPaper','手心为什么都是汗']],{skin:'lotus'});
 hand(G,'2011-09-08 21:04','我那根别针找一晚上了。先别收，等我过去试试。');
 hand(B,'2011-09-08 21:12','别针还你。鞋扣我自己来，找个白点的石子描个印。');
 hand(H,'2012-03-24 17:17','师傅把一块星星给你放前台了。拿去粘在扣上，看你这回还能不能找着。');
 hand(B,'2012-03-24 18:03','关灯试了，刚坐下就知道那只鞋滚哪儿去了。');

 const ink='#282244',plum='#49365e',dusk='#745277',red='#e57864',gold='#ffc979',cream='#fff2bc',teal='#6ccebd',sky='#619ed0';
 function arch(g,x,y,w,h){
  const {box,line}=g;
  for(let i=0;i<w;i++){
   const k=i/(w-1),u=Math.abs(k-.5)*2,a=Math.round(h*(.15+.44*u**1.55));
   const q=k<.24?k/.24:k>.76?(k-.76)/.24:(k-.24)/.52;
   const rise=(k<.24||k>.76 ? .29 : .61)*Math.sqrt(Math.max(0,1-(q*2-1)**2));
   const drop=Math.max(a+2,Math.round(h*(1-rise)));
   box(x+i,y+a,1,drop-a,plum);box(x+i,y+drop-2,1,3,ink);box(x+i,y+a,1,2,ink);
   box(x+i,y+a-1,1,1,red);box(x+i,y+a-5,1,1,ink);box(x+i,y+a-6,1,1,gold);
   if(!(i%5))box(x+i,y+a-4,1,5,ink);
   if(!(i%14))box(x+i,y+a-7,2,7,ink);
   if(!(i%6))box(x+i,y+drop-2,1,1,dusk);
   if(!(i%13))box(x+i,y+a+2,6,1,dusk)
  }
  for(let k of [.24,.76]){
   const mx=Math.round(x+k*w);
   box(mx-5,y+h-6,10,7,ink);box(mx-4,y+h-6,6,3,dusk);line(mx-5,y+h-7,mx+4,y+h-7,red)
  }
 }
 function torch(g,x,y,small=false){
  const {line,box,dot,glow}=g,n=small?12:30;
  box(x-1,y-n,2,n,ink);box(x-2,y-4,4,4,ink);box(x,y-n,1,n-3,dusk);
  line(x-3,y-n,x+4,y-n,ink);dot(x,y-n-3,small?3:5,small?4:7,ink);
  dot(x,y-n-3,small?2:4,small?3:6,gold);box(x-1,y-n-(small?5:7),2,small?5:9,cream);
  glow(x,y-n-3,small?10:20,'#ffb65466')
 }
 let scenery=null;
 function shore(){
  if(scenery)return scenery;
  const g=art(null,320,128),{c,box,grad,dot,poly,line,pt,star,glow,wire}=g;
  let n=731;
  const rng=m=>{n=(n*16807)%2147483647;return Math.floor(n*m/2147483647)};
  grad(0,78,'#413575','#875b9b','#ea8386','#ffcb98');
  for(let i=0;i<54;i++)pt(rng(320),rng(34),i%2?'#ffd6ac':'#b79bc3');
  for(let [x,y] of [[59,11],[129,24],[186,8],[284,31]])star(x,y,cream,1);
  glow(218,26,29,'#ffc56966');dot(218,26,10,10,'#ffedbc');dot(214,23,9,9,'#98639b');
  for(let [x,y,w] of [[-5,20,75],[70,36,61],[110,26,38],[229,24,63],[181,43,46]]){
   for(let i=0;i<9;i++){
    const a=x+rng(w),radius=3+rng(10);
    dot(a,y,radius,1+rng(5),'#d87c94')
   }
   box(x,y+3,w,2,'#f7968a');box(x+5,y+5,w-7,1,'#ffbb91')
  }
  for(let j=0;j<2;j++)for(let x=0;x<320;){
   const w=6+rng(10),h=8+rng(18)+Math.floor(Math.abs(x-156)/16),y=77-h+6*j,wall=[plum,dusk,'#826788','#544875'][j*2+rng(2)];
   box(x,y,w,h,wall);box(x,y,w,1,'#f19e8e');box(x+1,y-3,3+rng(4),3,wall);
   for(let z=y+3;z<76;z+=5)for(let u=x+2;u<x+w-1;u+=4){
    box(u,z,2,3,rng(3)?[gold,red,'#ffc591'][rng(3)]:plum)
   }
   if(rng(4)===2){line(x+3,y-8,x+3,y,ink);box(x,y-7,7,1,plum)}
   x+=w+1
  }
  grad(76,52,'#996483','#635d90','#273f6b');
  for(let j=0;j<210;j++){
   const x=rng(320),y=76+rng(49);
   box(x,y,2+rng(9),1,['#efa382','#4e4a7d','#a8729b','#dc8992','#6297b0'][rng(5)])
  }
  for(let x of [60,118,161,202,258])for(let i=0;i<14;i++)box(x-4+rng(9),77+2*i,1+rng(i<8?8:4),1,i%3===0?gold:'#ee8d7e');
  arch(g,33,42,254,37);
  for(let [x,y] of [[60,59],[118,51],[161,48],[202,51],[258,59]])torch(g,x,y,true);
  for(let [x,y] of [[102,51],[109,51],[206,51]]){
   dot(x,y-6,1,2,ink);box(x-1,y-5,3,5,ink);box(x-1,y-5,2,2,red)
  }
  for(let x of [0,25,289,310]){
   const y=x%2?58:43;
   box(x-12,y,36,85-y,ink);box(x-11,y+1,32,77-y,plum);
   for(let r=y+5;r<74;r+=8)for(let j=0;j<4;j++)box(x+j*6-8,r,3,5,rng(3)?gold:red);
   poly(ink,[x-18,y+2,x+4,y-9,x+27,y+2]);line(x-19,y+1,x+4,y-10,red)
  }
  for(let x of [16,298]){
   box(x,2,3,81,ink);box(x-5,8,13,2,ink);box(x-3,14,11,2,ink);box(x+2,4,1,74,dusk)
  }
  wire(0,5,17,9,1,ink);wire(17,9,299,9,10,plum);wire(17,15,299,15,14,'#49305b');
  wire(299,8,320,2,1,ink);wire(299,15,320,9,2,ink);
  for(let [x,y] of [[28,83],[265,90],[240,93],[73,90]]){
   poly(ink,[x-8,y,x+10,y,x+6,y+3,x-5,y+3]);box(x-4,y-2,7,2,dusk);pt(x-3,y-2,cream)
  }
  for(let x=0;x<320;x+=8){
   const y=111+rng(11)-Math.floor(Math.abs(150-x)/6);
   for(let j=0;j<6;j++)line(x,y+14,x+rng(15)-8,y+rng(10),['#2d3155','#37546a',ink][j%3],2);
   dot(x,y+15,12,7,ink)
  }
  // 桥墩边一位戴帽子的观众，碗沿上剩一颗莲子。
  dot(103,103,5,6,ink);box(98,108,11,7,ink);box(99,108,7,3,red);
  dot(103,98,6,3,gold);box(95,99,16,2,cream);box(99,98,9,1,red);
  box(111,109,7,2,cream);box(112,111,5,1,sky);pt(114,108,gold);
  scenery=c;return c
 }

 function rider(g,x,y,travel,light,color){
  const {line,dot,box,pt,glow,ctx}=g;
  ctx.save();ctx.translate(Math.round(x),y);
  // 以实际走过的距离转车轮。两脚相差半圈，膝盖朝前弯。
  const turn=travel/13;
  for(let hub of [-20,20]){
   dot(hub,0,14,14,ink);dot(hub,0,12,12,'#524570');
   dot(hub,0,11,11,'#6a5a7c');
   for(let i=0;i<8;i++){
    const a=turn+Math.PI*i/4;
    line(hub,0,hub+Math.cos(a)*11,11*Math.sin(a),i===0?cream:'#9886a2')
   }
   dot(hub,0,2,2,ink)
  }
  for(let [x1,y1,x2,y2] of [[-20,0,-9,-18],[-20,0,0,-3],[0,-3,-9,-18],[0,-3,12,-18],[-9,-18,12,-18],[20,0,9,-26]]){
   line(x1,y1,x2,y2,ink,3);line(x1+1,y1+1,x2+1,y2+1,color)
  }
  line(7,-26,16,-26,ink,2);box(-13,-21,11,3,ink);
  for(let k of [-1,1]){
   const a=travel/29,px=7*Math.cos(a)*k,py=-3+7*Math.sin(a)*k;
   const dx=px+9,dy=py+22,d=Math.hypot(dx,dy),bend=Math.sqrt(Math.max(0,15**2-d*d*.25));
   const kneeX=(-9+px)/2+dy/d*bend,kneeY=(-22+py)/2-dx/d*bend;
   line(-9,-22,kneeX,kneeY,ink,k<0?4:5);line(kneeX,kneeY,px,py,k<0?plum:ink,3);
   box(px-1,py,7,2,k===1?cream:dusk);line(0,-2,px,py+2,plum)
  }
  line(-10,-24,2,-37,ink,10);line(-9,-24,3,-36,color,8);
  line(-5,-29,1,-24,cream,2);line(4,-33,8,-24,ink,5);line(9,-23,16,-26,ink,3);
  box(14,-27,4,3,'#f5b88a');dot(7,-40,6,7,ink);dot(9,-39,4,5,'#e89b76');
  dot(6,-43,7,5,color);box(1,-43,15,2,cream);pt(12,-40,ink);box(8,-37,6,2,ink);pt(12,-37,cream);
  box(-22,-18,13,2,ink);box(-24,-17,4,3,light?'#ffef88':'#9f3e50');
  if(light){dot(-23,-16,3,3,red);dot(-23,-16,2,2,'#fff3ae');glow(-23,-16,13,'#ff826996')}
  ctx.restore()
 }
 function cap(g,raised,t){
  const {box,line,dot,poly,glow}=g;
  box(0,111,320,17,ink);box(0,111,320,2,red);
  torch(g,255,97);torch(g,74,97);
  poly(ink,[111,127,115,89,138,77,156,77,175,95,179,127]);
  poly('#447995',[116,127,119,91,135,82,157,81,171,96,175,127]);
  box(122,102,44,4,teal);box(123,111,41,2,gold);
  line(116,94,107,113,ink,10);line(109,113,126,120,ink,8);
  box(137,73,15,13,'#bd735d');dot(144,62,18,20,ink);dot(147,63,14,17,'#f1ad84');
  dot(132,64,4,6,'#d9846d');box(140,63,2,4,ink);box(154,63,2,4,ink);
  line(145,72,151,71,red,2);if(raised)box(146,73,5,2,ink);
  dot(144,49,19,12,'#344881');dot(141,47,15,9,'#536dba');box(125,49,40,6,'#30447e');
  box(141,50,34,3,sky);box(145,53,32,2,ink);dot(146,44,3,3,cream);
  const lift=(1-Math.cos(Math.PI*Math.max(0,Math.min(1,(t-.55)/.45))))/2;
  const mx=192+15*Math.sin(Math.PI*lift)+(raised?Math.sin(t*8)*4:0),my=105-61*lift;
  const dx=mx-169,dy=my-91,len=Math.hypot(dx,dy),bend=Math.sqrt(Math.max(0,28**2-len*len/4));
  const ex=169+dx/2-dy*bend/len,ey=91+dy/2+dx*bend/len;
  line(165,88,ex,ey,ink,10);line(166,89,ex+1,ey+1,'#4279a7',7);
  line(ex,ey,mx,my,ink,8);line(ex+1,ey+1,mx+1,my,'#ed9d73',6);
  dot(mx+3,my,6,8,'#f1ad84');for(let h=0;h<4;h++)box(mx+h*3-1,my-11-h%2*2,2,9,'#f7c093');
  if(raised){glow(mx+5,my,19,'#ffe89344');g.star(210,34,cream,3)}
  line(90,123,106,81,plum,4);box(102,85,9,17,ink);dot(107,81,8,10,ink);
  for(let y=75;y<=86;y+=3)box(102,y,11,1,plum);
  box(104,95,5,2,raised?red:dusk)
 }
 function scene(c,t){
  const g=art(c,320,128),{ctx,box,line,dot,star,glow}=g;
  ctx.drawImage(shore(),0,0);
  for(let i=0;i<12;i++){
   const x=76+i*14+Math.sin(t*2+i)*3;
   box(x,82+i%5*5,3+i%4,1,i%2?gold:sky)
  }
  if(t<3)cap(g,t>=1,t);
  else if(t<6){
   box(0,82,320,46,plum);box(0,83,320,2,red);
   for(let x=0;x<320;x+=56)box(x,121,28,2,dusk);
   const d=185*(1-Math.min(1,t-3))**2;
   for(let i=0;i<3;i++){
    const x=62+94*i-d;
    dot(x,116,36,3,ink);rider(g,x,102,-d,t>=4,[red,teal,gold][i])
   }
  }else if(t>=9){
   const dt=t-9;
   for(let k of [-1,1]){
    const x=166+k*(19+dt*13)+Math.sin(dt*3+k)*9,y=83-dt*(13+k*3)+Math.cos(dt*4)*5*k;
    line(x-1,y-2,x-4,y-5,teal);line(x+1,y-1,x+4,y-4,teal);
    glow(x,y,13,'#b1ff9d90');star(x,y,'#eeff9c',3);box(x-4,100+4*k,9,1,teal)
   }
  }
 }

 Q.portrait('一扇纸门',({box,poly})=>{
  box(4,3,23,27,ink);box(6,5,19,23,plum);box(18,6,6,22,gold);
  poly(cream,[6,5,19,8,19,31,6,28]);box(14,17,3,3,red);box(22,15,2,2,teal)
 });
 Q.portrait('排在最后的字',({box,line})=>{
  box(2,4,28,23,ink);box(3,5,26,21,dusk);box(5,21,11,3,cream);
  box(21,7,3,3,gold);box(16,10,13,2,gold);box(16,11,2,3,gold);box(27,11,2,3,gold);
  box(19,14,7,2,cream);line(25,16,22,18,cream,2);box(17,18,11,2,cream);box(22,19,2,5,cream);box(20,23,4,1,cream)
 });
 Q.portrait('桥下的两盏小灯',g=>{
  g.grad(0,32,plum,red,gold,sky,plum);arch(g,1,8,30,10);
  g.star(13,19,cream,2);g.star(20,17,teal,2);
  for(let i of [12,19])g.box(i,24,5,1,gold)
 });
 Q.portrait('捡来的秒针',({dot,line,box})=>{
  dot(9,22,7,7,ink);dot(9,22,5,5,gold);dot(9,22,3,3,ink);line(12,19,26,3,ink,3);line(12,19,26,3,red,2);box(26,3,3,2,cream)
 });
 Q.portrait('鞋扣上的星',({box,line,dot,star})=>{
  box(8,5,14,17,ink);dot(17,21,13,6,ink);box(10,7,10,9,red);box(8,19,19,4,dusk);box(5,25,24,2,cream);
  line(9,12,21,16,cream,2);line(21,12,9,16,cream,2);star(21,12,gold,5)
 });
 Q.portrait('三道红线的表',({box,line,dot})=>{
  box(12,1,8,7,ink);dot(16,17,13,13,ink);dot(16,17,11,11,cream);
  for(let k of [7,10,13])box(k,8,2,4,red);
  line(16,17,24,14,ink,2);line(16,17,12,13,dusk,2);dot(16,17,2,2,red)
 });

 const cues=[
  {label:'我啊！　我啊。',when:'蓝帽子举起手',sec:1,seek:0},
  {label:'〔三辆车停住〕',when:'三颗刹车灯同时亮',sec:4,seek:3},
  {label:'再往下点。',when:'两点光飞出水面',sec:9,seek:8}
 ];
 const descriptions=['蓝帽子在话筒前。','手举起来了。','他还在挥手。','三辆车入画。','刹车灯一起亮起。','车停在桥前。','留白 · 桥脚露出来了。','留白 · 帽檐底下有只碗。','留白 · 风吹着水面。','两点光刚飞起来。','小灯分开，越飞越高。','灯快飞到桥上了。'];
 const stamp=n=>'00:'+String(n).padStart(2,'0');
 const tick=n=>Number.isInteger(n)&&n>=0&&n<12;
 const right=(s,i)=>s.times[i]===cues[i].sec;
 const finished=s=>cues.every((_,i)=>right(s,i));
 Q.goodSbt=s=>!!s&&tick(s.at)&&[0,1,2].includes(s.pick)&&Array.isArray(s.times)&&s.times.length===3&&
  s.times.every(n=>n===-1||tick(n))&&typeof s.done==='boolean'&&(!s.done||finished(s));
 const fresh=()=>({at:0,pick:0,times:[-1,-1,-1],done:false});
 const state=()=>!S.guest&&Q.goodSbt(S.tasks.sbt)?S.tasks.sbt:fresh();
 const plate=()=>'<canvas class="sbt-frame" width="320" height="128" role="img" aria-label="西塘夜桥，路灯映在水面上"></canvas>';
 const file=()=>`<div class="sbt-framebox">${plate()}<span class="sbt-caption" hidden></span><span class="sbt-date"></span></div>`;
 const button=(key,label,value='',cls='sbt-key',extra='')=>b('sbt'+key,label,value,cls,extra);
 function deskView(s){
  return `<section class="sbt" aria-label="西塘字幕工作台"><div class="sbt-strip">${file()}
   <div class="sbt-bar">${button('Prev','−1 秒')+button('Play','放映')+button('Next','+1 秒')}<output class="sbt-time">${stamp(s.at)}</output></div>
   <label class="sbt-track"><input type="range" id="sbt-seek" min="0" max="11" value="${s.at}" aria-label="拖动或用左右键逐秒看片"><span class="sbt-pins" aria-hidden="true"></span></label>
   <div class="sbt-read" role="status"></div></div>
   <div class="sbt-work">${work(s)}</div></section>`
 }
 function work(s){
  if(s.done)return `<div class="sbt-gift"><b>给桥留的三秒</b><p>第三排的椅子挪好了。你可以放完这十二秒，也可以留住这一幕。</p>
    <div>${button('Still','停在桥边')+b('wall','设为桌面','sbt','sbt-key')+b('wall','恢复机房','sky','jump')}</div>
    <div>${a('flyRepeat-8','把画面留给奶奶')+a('jogLamp-6','听见第二声了吗')}</div></div>`;
  const n=cues.filter((_,i)=>right(s,i)).length;
  return `<div class="sbt-head"><b>校对字幕　${n}/3</b>${button('Guide','看场记','','jump')}</div>
   <div class="sbt-cues">${cues.map((c,i)=>{
    const mark=right(s,i)?'✓ ':s.times[i]>=0?'△ ':'';
    const pos=s.times[i]<0?'待定':stamp(s.times[i]);
    return button('Cue',mark+c.label+'　'+pos,i,'sbt-key','aria-pressed="'+(s.pick===i)+'"')
   }).join('')}</div>
   ${finished(s)?button('Send','把短片送到放映厅','','primary'):
    '<div class="sbt-task">找「'+cues[s.pick].when+'」的第一秒</div>'+button('Mark','从这一秒挂字','','primary')}
   ${here().sbtGuide?`<div class="sbt-guide">拖动进度条或点 ±1 秒。找到动作开头再挂字。${a('sbtClock','翻场记表看秒数')}</div>`:''}`
 }
 function judgment(s){
  if(s.done||right(s,s.pick)||s.times[s.pick]<0)return '';
  const t=s.times[s.pick],goal=cues[s.pick].sec;
  if(t>=5&&t<=8)return '上次挡住了桥。';
  return t<goal?'上次早了。':'上次晚了。'
 }
 function updateRead(el,s){
  const pos=s.at;
  el.querySelector('#sbt-seek').value=pos;
  el.querySelector('.sbt-time').textContent=stamp(pos);
  const desc=descriptions[pos],when=pos<3?'2015 · 夜跑':'2010 · 西塘';
  el.querySelector('.sbt-date').textContent=when;
  el.querySelector('.sbt-date').hidden=pos>=6&&pos<=8;
  el.querySelector('.sbt-frame').setAttribute('aria-label',when+'，'+desc);
  const active=cues.filter((_,i)=>s.times[i]>=0&&pos>=s.times[i]&&pos<s.times[i]+2);
  const caption=el.querySelector('.sbt-caption');
  caption.hidden=!active.length;caption.textContent=active.map(c=>c.label).join(' ');
  const read=el.querySelector('.sbt-read');
  read.textContent=desc+judgment(s);
  const pins=el.querySelector('.sbt-pins');
  pins.innerHTML=s.times.map((t,i)=>t===-1?'':'<i class="'+(right(s,i)?'ok':'fix')+'" style="left:'+t*100/12+'%;width:'+Math.min(2,12-t)*100/12+'%"></i>').join('')
 }
 function block(r){
  if(r.id==='sbtDesk')return S.guest?`<figure class="sbt-print">${plate()}<figcaption>西塘活动留影 · 回校对席可以给短片配字幕。</figcaption></figure>`:deskView(state());
  if(r.id==='sbtStill')return `<figure class="sbt-print">${plate()}<figcaption>莲子芯 · 西塘长桥　${a('sbtDesk','拿这幅画去试放')}</figcaption></figure>`;
  if(!['flyRepeat-8','jogLamp-6'].includes(r.id)||!state().done)return '';
  const pond=r.id==='flyRepeat-8';
  return `<aside class="sbt-return"><b>${pond?C:D}　·　放映厅里</b>
   ${pond?plate():''}<p>${pond?'奶奶说这一段别动。等我站起来找遥控器，她转过脸来，把桥洞底下那颗莲子指给了我。':'他一眼认出蓝帽子。说第一声是队长，第二声是他，字跟在后面的时候他还对了一次口型。'}</p>
   ${a('sbtDesk','回到西塘放映厅')+a(pond?'jogLamp-6':'flyRepeat-8',pond?'看看谁又答了一声':'去看那三秒钟')}</aside>`
 }

 let play=null;
 function stop(){
  if(!play)return;
  cancelAnimationFrame(play.id);
  const el=play.el;play=null;
  if(el.isConnected)el.querySelector('[data-act=sbtPlay]').textContent='放映'
 }
 function commit(el,s,edit=false,focus=''){
  S.tasks.sbt=s;
  if(edit)el.querySelector('.sbt-work').innerHTML=work(s);
  scene(el.querySelector('canvas'),s.at);
  updateRead(el,s);
  if(focus)focusChoice(el.querySelector(focus));
  persist()
 }
 function start(el,s){
  const frame=el.querySelector('canvas');
  if(s.at===11||s.done&&s.at===6)s.at=0;
  commit(el,s);
  el.querySelector('[data-act=sbtPlay]').textContent='暂停';
  const first=s.at,startTime=performance.now();
  let last=first;
  play={el,id:0};
  function loop(now){
   if(!play||play.el!==el)return;
   if(!el.isConnected||S.hidden||document.hidden||dlg.open||S.guest||here().id!=='sbtDesk'||S.tasks.sbt!==s){stop();return}
   const t=first+Math.max(0,now-startTime)/1000;
   const value=Math.min(11,Math.floor(t));
   if(s.at!==value){s.at=value;updateRead(el,s);persist()}
   const f=reduce||S.quiet?value:Math.floor(t*18)/18;
   if(f!==last&&f<12){last=f;scene(frame,f)}
   if(t>=12){stop();return}
   play.id=requestAnimationFrame(loop)
  }
  play.id=requestAnimationFrame(loop)
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('.sbt-print canvas,.sbt-return canvas'))scene(c,6);
  const root=el.querySelector('.sbt');
  if(!root||S.guest)return;
  const s=state();
  scene(root.querySelector('canvas'),s.at);updateRead(root,s);
  root.querySelector('#sbt-seek').oninput=e=>{
   if(here().id!=='sbtDesk'||S.guest)return;
   const current=state();
   stop();current.at=Number(e.target.value);commit(root,current)
  }
 }
 function action(key,val,btn){
  if(!key.startsWith('sbt'))return false;
  const el=btn.closest('.sbt');
  if(S.guest||here().id!=='sbtDesk'||!el)return true;
  const s=state(),i=Number(val);
  if(key==='sbtPlay'){
   if(play)stop();
   else start(el,s);
   return true
  }
  stop();
  if(key==='sbtPrev'||key==='sbtNext'){
   s.at=Math.min(11,Math.max(0,s.at+(key==='sbtNext'?1:-1)));commit(el,s);return true
  }
  if(s.done){
   if(key==='sbtStill'){s.at=6;commit(el,s)}
   return true
  }
  let focus='[data-act=sbtMark]';
  if(key==='sbtCue'&&Number.isInteger(i)&&cues[i]){
   s.pick=i;s.at=s.times[i]>=0?s.times[i]:cues[i].seek;
   focus='[data-act=sbtCue][data-val="'+i+'"]'
  }else if(key==='sbtMark'){
   s.times[s.pick]=s.at;
   if(right(s,s.pick)){
    const next=cues.findIndex((_,j)=>!right(s,j));
    if(next<0)focus='[data-act=sbtSend]';
    else{s.pick=next;s.at=cues[next].seek;focus='#sbt-seek'}
   }
  }else if(key==='sbtGuide'){
   here().sbtGuide=!here().sbtGuide;focus='[data-act=sbtGuide]'
  }else if(key==='sbtSend'&&finished(s)){
   s.done=true;s.at=6;focus='[data-act=sbtStill]'
  }else return true;
  commit(el,s,true,focus);return true
 }
 function wall(){
  if(S.wall!=='sbt'||S.guest||!state().done)return;
  scene($('sky'),6);$('twinkle').replaceChildren()
 }
 Q.captionPrint=()=>{
  if(S.guest||!state().done)return;
  const c=document.createElement('canvas');scene(c,6);return c
 };
 Q.modules.push({block,action,hydrate,wall,leave:stop})
})();
