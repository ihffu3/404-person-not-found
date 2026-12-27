// 旧门口吃一顿下课饭。三角尺的第四张纸背面没写过字，借来折一个桌签。
(()=>{
 'use strict';
 const quote='双引号',clear='透明书皮',ruler='三角尺',pad='小格本',camera='半截天线',books='图书角',stamp='橡皮章';
 const pin=(id,to,text)=>(Q.more[id]??=[]).push([to,text]);
 function post(id,site,who,at,title,body,tags,links){
  Q.page(id,site,title,who,at,body,{tags:'夜校 下课饭 校门 毕业留言册 '+tags,board:'窗边一排',links});
  return (name,date,text,refs=[])=>Q.reply(id,name,date,text,{links:refs})
 }
 pin('inkbClear-6','mtgTree','那摞纸底下垫的是什么');
 pin('inkbCards-8','mtgCorner','第四张纸，给它腾个座');
 pin('imeQuote','mtgAsk','今晚要补的后半个引号');
 pin('inkbSet','mtgHinge','师傅再来量门，少了什么');
 pin('inkbSeat-6','mtgCorner','相机后头的人也要吃饭');
 const tree=post('mtgTree','pic',clear,'2015-06-25 18:09','借一块天，垫在毕业留言底下',
  '我在街这头等最后一班下课，隔着书皮描了对面的树。字还没收齐，画得最像的是树杈上那只晾干的球鞋。',
  '透明纸 水塔 老树 树杈 天际线',[['inkbClear-6','原来是一人一张'],['mtgCorner','后来多出来的桌签']]);
 tree(pad,'2015-06-25 18:24','那是两只。另一只挂在背面。');
 tree(clear,'2015-06-25 18:32','背面没有鞋，水塔倒是有两座。');
 tree(camera,'2015-06-25 19:06','我刚挪过那张纸。把塔顶的细针往实景里捅，捅到只剩一根，树就长回去了。');
 tree(quote,'2015-06-25 20:53','下课了！吃饭！');
 tree(ruler,'2015-06-25 21:09','等等，我的尺子还没找着。');
 tree(pad,'2015-06-25 21:11','问问挂在树上的那双鞋。');
 const corner=post('mtgCorner','room',ruler,'2018-05-26 11:38','背面空着的那张，能不能别粘死',
  '给毕业册装页的同学，我加的第四张纸窄得很。拿两头往里一折，能自己站起来。等吃下课饭，替人占个位置。',
  '桌签 占座 第四张纸 三角尺 留言册',[['inkbCards-8','谁要给纸留座'],['mtgTree','垫在底下的那张天'],['mtgHinge','桌签该摆在哪扇门口']]);
 corner(quote,'2018-05-26 11:44','背面留白？写上你的名字，免得服务员给它端碗饭。');
 corner(ruler,'2018-05-26 11:47','就想请他端碗饭来。收完尺子、推好桌子，老是只赶上收碗。');
 corner(clear,'2018-05-26 12:15','我折了张复印的。原页已经还给图书角了。');
 corner(books,'2018-05-26 12:46','收到了。夹着一双筷子，两根都没拆。');
 corner(quote,'2020-06-26 21:34','我欠你的后半个引号，先借桌签用一下。',[['mtgTomorrow','问号后面还差两点']]);
 const tomorrow=post('mtgTomorrow','forum',quote,'2020-06-26 21:32','“明天还会见面吗？',
  '收拾毕业留言，纸边有这么一句。开头一红一蓝，是我的笔迹。后面那两点谁擦了？',
  '毕业 同桌 迟到 明天还会见面吗',[['imeQuote','我在黑板上占两个地方'],['mtgCorner','两根没拆的筷子']]);
 tomorrow(pad,'2020-06-26 21:41','你还欠一半？我以为是我按漏了。');
 tomorrow(ruler,'2020-06-26 21:46','你那天说，下课饭见了面，把引号补全。我在新大门等了一刻钟。');
 tomorrow(clear,'2020-06-26 21:52','糟糕。我们在门口借了一张桌子，腿短，拿半块砖支着。');
 tomorrow(ruler,'2020-06-26 21:57','我那边没有砖，倒有两道电动栏杆。');
 tomorrow(quote,'2020-06-26 22:02','怪我。毕业册上抄着校门两个字，没抄哪一个。',[['mtgHinge','两年后，旧门也拆了']]);
 const hinge=post('mtgHinge','dv',ruler,'2022-09-04 16:21','校门卸下来那天，镜头横着睡了一觉',
  '我哥去卸西边小门，把录像机搁在自行车篮里。屏幕里「夜校」两个字倒了，拧正以后还是反的。谁能替我认认门往哪边开？',
  '门牌 倒影 西门 铰链 录像 旧校门 拆门',[['inkbSet','我哥带走的半把尺'],['mtgTomorrow','两个门口的两拨人'],['mtgAsk','原来是为了约一顿饭']]);
 hinge(camera,'2022-09-04 16:39','录的是橱窗里的影儿。把字翻到能念，牌子上那颗豁牙得朝上。');
 hinge(ruler,'2022-09-04 17:12','我垫了把椅子看，墙上留着两颗固定牌子的铜钉，一高一低。');
 hinge(clear,'2022-09-04 18:28','书皮借你。把钉眼也描上。');
 hinge(stamp,'2022-09-04 20:31','推门那会儿，听见铁底下拖过地的声音没？');
 hinge(ruler,'2022-09-04 20:40','找着了，砖上留个小月牙。门开到底，我哥就在月牙尖上垫块砖。');
 const ask=post('mtgAsk','press',quote,'2023-08-17 11:39','明天还会见面吗？',
  '当年约在校门吃下课饭，等出了两个门口。我把第四张纸折好了。今晚上，谁能顺着毕业册里的线找回旧门？这回咱们给最后走的那位留双筷子。',
  '校门聚餐 同学会 约定 迟到 明天 老同学',[['mtgDesk','叠起三年的街景'],['mtgCorner','第四张纸怎么站起来'],['mtgTomorrow','那回都在等谁'],['inkbCards-8','毕业册里的约定']]);
 ask(ruler,'2023-08-17 11:51','我也来。这回尺子交给我哥，我只管来吃饭。');
 ask(pad,'2023-08-17 12:08','我带四个搪瓷碗，谁来解释一下，那张纸喝不喝汤？');
 ask(clear,'2023-08-17 12:28','问过它了，别浇汁。');
 ask(quote,'2023-08-17 13:20','旧门拆过，只剩门牌上的钉子和脚底下那道弯。',[['mtgHinge','卸门那段带子']]);
 const desk=post('mtgDesk','room',clear,'2023-08-17 14:03','夜校旧门 · 三张街景叠着看',
  '书皮、门牌的倒影和今天的街景。把树和水塔叠在一起，看看门开到哪儿停。',
  '找校门 叠照片 叠街景 透视 套准 摆桌 桌签',[['mtgAsk','谁还没吃上下课饭'],['mtgTree','认一认水塔'],['mtgHinge','门往哪边开']]);
 desk(books,'2023-08-17 14:21','原件不往桌上端。书皮和那张小卡都洗印过了，放心折。');
 desk(camera,'2023-08-17 15:48','街景在原来那双鞋底下拍的。前进两步，水塔就会往旁边跑。');
 desk(quote,'2023-08-17 16:22','我把汤搁到窗口。你们谁看见他，替我喊一声。');

 const mail=[
  ['inkbCards-8',quote,'那张空纸有地方放了','我在复印件上添了两点，一红一蓝，立起来正好是双眼睛。这家伙坐得端端正正的，一直瞅着最后一班下课的方向。'],
  ['inkbClear-6',clear,'门拆了，地上的记号还在','把最底下那张纸抽出来，手指沿着门扇走了一回。你看，月牙尖上缺了半块砖。原来拿去垫桌脚了。'],
  ['mtgAsk-1',ruler,'这次，迟到的人赶上了','']
 ];
 for(const [i,[id,who,title]] of mail.entries())Q.echoPlace(who,t=>t.mtg?.level>i,id,title);

 const fields=['level','done','x','y','turn','flip','gate','signal','dish','cloth'];
 const blank=()=>({level:0,done:false,x:-3,y:0,turn:0,flip:false,gate:0,signal:0,dish:0,cloth:0});
 const read=()=>S.guest?blank():S.tasks.mtg||blank();
 const within=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
 function valid(d){
  if(!d||typeof d!=='object'||Array.isArray(d)||Object.keys(d).length!==fields.length||
     !fields.every(k=>Object.hasOwn(d,k))||!within(d.level,0,3)||d.done!==(d.level===3)||
     !within(d.x,-4,4)||!within(d.y,-2,2)||!within(d.turn,0,3)||typeof d.flip!=='boolean'||
     !within(d.gate,0,3)||!within(d.signal,0,2)||!within(d.dish,0,2)||!within(d.cloth,0,3))return false;
  if(!d.done&&(d.signal||d.dish||d.cloth))return false;
  if(d.level!==1&&(d.turn||d.y||d.flip))return false;
  if(d.level<2)return d.gate===0;
  if(!within(d.x,-2,2)||d.gate<3&&d.x!==-2)return false;
  return !d.done||d.x===0&&d.gate===3&&d.signal!==0
 }
 Q.goodMtg=valid;
 const dishes=['番茄拌面','三鲜馄饨','桂花凉糕'],cloths=['海蓝格','柿子红','荷叶绿','葡萄紫'];
 function reply(d,i){
  if(i!==2)return mail[i][3];
  return (d.signal===1?'有人提着一盏小灯来接我。走了半条街，灯底下才露出两个笑眯眯的点。':'从街口就看见那扇窗，桌签的影子印在白帘上。走近一点，看见一桌人也齐刷刷探出头。')+
   '我到的时候，筷子还架在碗上。我借了两支笔，把“明天还会见面吗？”后面的引号补上了。明天我先来。'
 }

 const night='#20213b',jade='#19606b',ink='#33334d',cream='#fff0c1',gold='#ffbe55',rust='#b65346';
 const swatches=['#286381','#a44048','#247263','#694678'];
 // 和双引号的旧头像一样，一红一蓝。在发卡、灯面和桌签上都认得出。
 function pair(g,x,y,w=3,bright=false){
  const {r,p}=g;
  for(const i of [0,1]){
   const u=x+i*(w+2),color=(bright?['#ff7568','#86e9ff']:['#b33944','#215891'])[i];
   r(u,y,w,w+1,color);p(u,y+w+1,color);p(u-1,y+w+2,color);
   if(w>2)p(u+1,y,cream)
  }
 }
 // 同一块桌布、四份晚饭，直接画进街口、纪念照和阁楼。
 function bowl(g,x,y,dish){
  const {r,p,line,oval,path,poly}=g;
  oval(x+1,y+1,12,4,'#1f1b3b88');
  if(dish===2){
   oval(x,y-3,11,5,night);oval(x,y-4,10,5,cream);oval(x,y-4,9,4,'#a8cec4');
   for(const i of [-4,0,4]){
    const v=y-(i?0:3);r(x+i-3,v-9,7,7,'#cc8851');r(x+i-3,v-10,6,5,'#fff4c9');
    p(x+i-1,v-9,'#d05239');p(x+i+1,v-8,gold)
   }
  }else{
   oval(x,y-2,10,6,night);oval(x,y-3,9,6,'#ecd8a6');
   r(x-6,y,13,1,ink);oval(x,y-6,11,5,night);oval(x,y-6,10,4,cream);
   oval(x,y-6,9,3,dish===0?'#b84636':'#efa854');
   if(dish===0){
    path(gold,x-7,y-6,x-3,y-8,x-1,y-6,x+2,y-6,x+5,y-7,x+7,y-6);
    for(const n of [-5,1,5]){
     r(x+n-1,y-10+Math.abs(n)%3,3,3,'#f7673b');p(x+n,y-10,'#fead67');p(x+n+1,y-6,'#4c8a54')
    }
   }else{
    for(const n of [-6,-2,3,6]){
     const v=y+(n%2);oval(x+n,v-7,2,2,cream);p(x+n,v-8,'#f1c06d');p(x+n-1,v-5,'#459659')
    }
    poly(cream,x+5,y-8,x+10,y-16,x+12,y-16,x+7,y-6)
   }
  }
  line(x-8,y-3,x+10,y-6,rust);line(x-8,y-5,x+10,y-8,'#772e38')
 }
 function meal(g,d,x,y){
  const {r,p,line,oval,poly}=g,col=swatches[d.cloth];
  oval(x,y+24,65,5,'#35143560');
  for(const k of [-51,46]){
   r(x+k,y+3,7,25,night);r(x+k+1,y+8,3,19,rust)
  }
  poly(night,x-54,y-17,x+54,y-17,x+63,y,x+63,y+9,x-63,y+9,x-63,y);
  poly(col,x-52,y-15,x+52,y-15,x+61,y,x+61,y+7,x-61,y+7,x-61,y);
  for(let k=-48;k<50;k+=12){
   const u=x+k;
   if(!d.cloth)line(u,y-15,x+k*1.18,y+6,'#fff5c644',2);
   else if(d.cloth===1)poly('#ffc07c',u-4,y+3,u,y,u+4,y+3,u,y+6);
   else if(d.cloth===2){oval(u,y+2,4,2,'#90cb72');line(u-3,y+1,u+2,y+4,'#cdedaa')}
   else{oval(u,y+3,4,1,'#e6b7e6');oval(u,y+3,1,3,'#c59acf');p(u,y+3,cream)}
  }
  if(!d.cloth)for(let j=-12;j<7;j+=7)r(x-52,y+j,104,2,'#fff6e744');
  r(x-60,y,120,1,cream);
  for(const dx of [-41,-16,16,41])bowl(g,x+dx,y-(Math.abs(dx)>20?9:3),d.dish);
  poly(night,x-9,y-8,x-5,y-22,x+6,y-22,x+11,y-8);
  poly(cream,x-8,y-9,x-4,y-21,x+5,y-21,x+9,y-9);
  pair(g,x-3,y-17,2)
 }
 function tower(g,x,y){
  const {c,r,p,line,poly,panel}=g;
  c.save();c.translate(x,y);
  for(const i of [-12,8]){r(i,21,4,66,ink);r(i+1,25,1,60,'#ab6d62')}
  for(let v=30;v<=67;v+=18){line(-9,v,8,v+17,ink,2);line(8,v,-9,v+17,ink,2)}
  panel(-17,8,35,18,'#c3775b',cream,rust,night);
  r(-17,12,35,3,'#f5ba82');r(-13,9,2,15,'#ed9967');r(-11,9,1,15,'#f9b175');
  poly(ink,-20,9,0,0,20,9);poly('#6d4c69',-17,8,0,1,6,8);
  line(0,0,20,9,'#ffde9d');r(-1,-11,2,15,ink);p(-1,-11,gold);
  c.restore()
 }
 function lamp(g,x,y){
  const {r,p,oval,line,glow,path}=g;
  glow(x,y+4,29,'#ffba4097');path(night,x-7,y-6,x-5,y-14,x,y-17,x+6,y-14,x+7,y-6);
  oval(x,y,10,11,night);oval(x,y,9,10,rust);oval(x,y,7,9,gold);oval(x,y,5,9,cream);
  r(x-7,y-10,15,3,rust);r(x-7,y+8,15,3,rust);r(x-2,y+11,5,6,gold);
  pair(g,x-4,y-3)
  line(x-2,y+12,x-4,y+17,rust)
 }
 function spareCutlery(g,x,y){
  const {line,r,poly}=g;
  for(let j of [0,4])line(x+j,y-14,x+j+5,y+1,rust,2);
  poly('#f9f1c4',x,y-6,x+10,y-8,x+13,y+5,x+4,y+7);r(x+4,y-4,5,3,rust)
 }
 function street(g){
  const {r,p,line,oval,glow,grad,panel,pick,rand}=g;
  r(0,0,360,186,grad(0,142,'#425788','#ce7b85','#ffce85'));
  oval(248,46,19,19,cream);glow(248,46,44,'#ffca7488');
  for(let i=0;i<30;i++)r(rand(360),rand(66),6+rand(30),1,'#ffedcc88');
  for(let x=0;x<360;x+=14){
   const y=63+rand(34);
   r(x,y,14,65,pick(['#61527b','#896181','#624d68']));
   for(let v=y+6;v<110;v+=10)r(x+4,v,5,3,pick([gold,'#8f7084','#e49c68']))
  }
  // 2015 年的叉梧桐和水塔，在抄下来的街景里也有同样的轮廓。
  tower(g,280,21);
  r(0,103,360,34,'#995e5e');r(0,103,360,4,'#f5b972');
  for(let x=0;x<360;x+=18)r(x,110,1,28,ink);
  r(0,137,360,49,grad(137,49,'#f5b172','#985764'));
  for(let y of [142,153,168,185])r(0,y,360,1,'#6e4252');
  for(let x=-10;x<380;x+=38)line(x,137,x+(x-180)*.22,185,'#805059');
  panel(304,68,56,69,'#7c4156','#e98753',ink);panel(310,80,49,38,cream,gold,rust);
  r(334,80,2,38,ink);r(310,92,49,2,ink);glow(331,98,32,'#ffb45777');
  r(298,69,62,7,ink);r(298,69,62,2,gold);
  for(let x of [131,234]){
   r(x-6,67,13,70,'#77495b');r(x-4,67,3,70,'#e6945e');
   panel(x-8,65,17,6,ink,cream,rust);
   oval(x,60,5,6,cream);glow(x,60,19,'#ffe273bb')
  }
  r(126,75,114,6,ink);r(126,76,114,1,'#fc9765');
  for(let [x,y] of [[146,73],[216,80]]){oval(x,y,4,4,night);oval(x,y,3,3,gold);p(x,y,cream)}
  for(let i=0;i<42;i++)oval(77+rand(78)-40,32+rand(27)-14,15,11,pick(['#174454','#28635e','#34806f']));
  line(77,129,74,74,night,10);line(77,128,75,76,'#925a4f',6);
  for(let x of [52,102]){line(76,76,x,42,night,7);line(77,74,x+1,43,'#a05549',4)}
  for(let i=0;i<24;i++)r(rand(123),20+rand(30),4,2,'#e9d57988');
  for(let j=0;j<=40;j++){
   const a=j*Math.PI/80;
   r(136+44*Math.cos(a),132+28*Math.sin(a),3,2,'#ffe19f')
  }
 }
 // 描图的轮廓单独描边，树杈、塔尖和钉子始终留在透明层下面。
 function tracing(g,d){
  const {c,r,p,line,poly,oval,path}=g;
  c.save();c.translate(d.x*14,0);
  const color=d.x?'#8ffaff':'#fff394';
  r(46,5,260,104,'#8cffe21e');
  poly('#d4fbed23',52,7,96,7,59,108,47,108,47,21);
  path(night,46,5,306,5,306,109,46,109,46,5);
  path('#9ceede',47,6,305,6,305,108,47,108,47,6);
  const stroke=(x,y,u,v)=>{
   line(x-1,y-1,u-1,v-1,night,4);line(x,y,u,v,color,2)
  };
  stroke(55,44,79,78);stroke(79,78,105,44);stroke(79,78,81,103);
  stroke(263,47,263,29);stroke(263,29,280,21);stroke(280,21,298,29);
  stroke(298,29,298,47);stroke(298,47,263,47);stroke(280,21,280,10);
  for(const [x,y] of [[79,78],[280,20]]){
   oval(x,y,5,5,night);oval(x,y,4,4,color);oval(x,y,2,2,night);p(x,y,cream)
  }
  // 拉手在透明皮下沿，露出两枝箭头。
  r(151,97,54,18,night);r(152,98,52,16,jade);
  for(let i=-1;i<=1;i++)r(177+i*4,102,2,9,cream);
  for(let dir of [-1,1]){
   const u=178+dir*20;
   line(u,106,u-dir*8,106,color,2);line(u,106,u-dir*5,101,color,2);line(u,106,u-dir*5,111,color,2)
  }
  c.restore()
 }
 function plaque(g,d){
  const {c,r,p,line,path,label,poly,oval}=g;
  c.save();c.translate(181+d.x*14,76+d.y*12);c.rotate(d.turn*Math.PI/2);
  if(d.flip)c.scale(-1,1);
  // 反面的影印件保留透光的钉孔，哪颗铜钉偏到一侧也看得出。
  r(-53,-19,106,38,'#153b53a9');r(-52,-18,104,36,'#05586252');
  const border=(x,y,w,h,color)=>path(color,x,y,x+w,y,x+w,y+h,x,y+h,x,y);
  border(-53,-19,106,38,night);border(-52,-18,104,36,cream);
  border(-50,-16,100,32,gold);
  poly(night,12,-19,28,-19,20,-10);
  line(13,-19,20,-12,cream);line(27,-19,20,-12,cream);r(19,-14,3,2,gold);
  label('夜 校',0,0,19,cream);
  for(const [x,y] of [[-35,-3],[35,4]]){
   for(let j=0;j<40;j++){
    const a=j*Math.PI/20;
    for(const [rad,color] of [[7,night],[6,cream],[5,night]])p(x+rad*Math.cos(a),y+rad*Math.sin(a),color)
   }
  }
  c.restore();
  // 铜钉高出墙面，叠了玻璃也透亮。
  for(const [x,y] of [[146,73],[216,80]]){
   oval(x,y,4,4,night);oval(x,y,3,3,gold);r(x-1,y-2,2,1,cream);p(x+1,y+1,rust)
  }
 }
 function door(g,gate,guide=true){
  const {c,r,line,oval}=g,a=gate*Math.PI/6,x=136+44*Math.cos(a),y=132+28*Math.sin(a);
  for(let j=0;j<6;j++){
   const xx=136+(x-136)*j/5,yy=132+(y-132)*j/5;
   line(xx,yy-49,xx,yy,night,3);line(xx+1,yy-49,xx+1,yy,'#ac6857')
  }
  for(let j of [0,14,48]){line(136,132-j,x,y-j,night,3);line(136,132-j,x,y-j,gold)}
  oval(x,y,5,4,night);oval(x,y,3,3,gold);
  if(!guide)return;
  if(gate<3){
   line(x-2,y-18,x-2,y-4,night,5);line(x-1,y-18,x-1,y-4,gold,3);
   line(x-5,y-8,x,y-3,cream,2);line(x+5,y-8,x,y-3,cream,2)
  }else{
   c.save();c.globalAlpha=.73;
   oval(x,y,11,6,night);oval(x,y,9,5,cream);oval(x,y,6,3,rust);
   c.restore()
  }
 }
 function folded(g,u){
  const {oval,poly,r,p,line}=g;
  oval(u,167,21,3,'#3c244b77');
  poly(night,u-15,167,u-7,144,u+8,144,u+17,167);
  poly(cream,u-13,165,u-6,146,u+7,146,u+14,165);
  poly('#eea55f',u-13,165,u-6,146,u-4,146,u-8,165);
  line(u-8,164,u+13,164,'#dca65f');
  pair(g,u-4,152)
 }
 function animatePaper(g,d){
  if(!d.level){tracing(g,d);return}
  if(d.level===1){plaque(g,d);return}
  const {c}=g;
  c.save();c.globalAlpha=.88-d.gate*.14;plaque(g,{x:0,y:0,turn:0,flip:false});c.restore();
  door(g,d.gate);
  if(d.gate===3)folded(g,137+d.x*37)
 }
 // 桌签借来的是复印件。三位同学往里让，把第四个碗端到镜头前。
 function supper(g,d,arrival){
  const {c,r,p,line,oval,poly,glow,panel,label}=g;
  r(0,0,360,186,'#28103d3d');
  for(let x of [131,234]){glow(x,60,36,'#ffb86486');oval(x,60,4,5,cream)}
  const windowSeat=d.signal===2;
  if(windowSeat){
   r(312,82,46,34,'#fff2c3');glow(336,98,45,'#ffd05add');
   // 白帘上的影子也有两只小眼睛。
   poly('#b05d43',319,115,326,92,340,92,350,115);
   for(let x of [329,336]){r(x,99,4,6,cream);p(x-1,105,cream)}
  }else{
   for(let j=0;j<8;j++)r(310,81+j*4,48,2,'#995456');
   r(232,67,2,28,night);lamp(g,233,108)
  }
  // 先走到桌子边，再坐下。纸上人和进到旧门时是同一拨。
  const toSeat=Math.min(1,arrival*1.25),step=toSeat*(2-toSeat);
  const x=Math.round(137+(1-step)*(windowSeat?170:73)),y=Math.round(144+Math.sin(Math.PI*step)*11);
  const actor=(x,y,look,dir='down',walking=false)=>QCWorld.actor(c,x,y,{look,dir,walking,t:arrival*2.3,still:arrival===1,actorScale:1.75,phase:'dusk'});
  actor(100,147,'student',arrival<.65?'right':'down');actor(175,147,'aunt');
  // 双引号的发卡、透明书皮手里的绿书角、三角尺的一半尺。
  pair(g,101,106,3,true);
  panel(178,125,11,14,'#86c5ae',cream,jade);r(181,126,5,9,cream);
  actor(x,y,'worker',toSeat===1?'down':'left',toSeat<1);
  poly('#fadb75',x-13,y-24,x-13,y-11,x+1,y-11);poly(rust,x-11,y-19,x-11,y-13,x-5,y-13);
  meal(g,d,137,156);
  for(let i=0;i<8&&d.dish!==2;i++){
   const u=98+i*11,dy=(arrival*63+i*36)%17;
   line(u,137-dy,u+Math.sin(i*3+dy),134-dy,'#fff9dcaf')
  }
  // 半块垫脚砖和留给画面外那个人的凳子。
  r(80,181,14,3,rust);r(81,181,12,1,gold);
  panel(121,173,33,13,rust,cream,night);r(125,181,25,5,ink);r(124,175,27,3,'#e38854');
  panel(206,141,148,34,night,gold,rust);
  label('“明天还会见面吗？',275,151,12,cream);
  if(arrival>.63)pair(g,325,146+Math.min(0,Math.round((arrival-.8)*28)),3,true);
  if(arrival>.8)label('“明天我先来。”',280,165,12,gold)
 }
 function draw(canvas,d,arrival=1){
  const c=canvas.getContext('2d'),g=QCWorld.ink(c,614);
  c.imageSmoothingEnabled=false;street(g);
  if(!d.done)animatePaper(g,d);
  else supper(g,d,arrival)
 }
 Q.mtgPrint=()=>{
  if(S.guest||!read().done)return null;
  const d=read(),el=QCWorld.paperCanvas(360,186);draw(el,d);
  el.dataset.caption='旧门下的饭桌照 · '+(d.signal===1?'提灯去接':'窗前留灯')+' · '+cloths[d.cloth]+' · '+dishes[d.dish];
  return el
 };

 // 三份来历各自停在当年，和本次留下的饭桌照分开。
 const sources={
  mtgTree:['2015.06.25　隔着书皮往街对面看','树杈上挂着一双鞋，往右能看到水塔尖。'],
  mtgCorner:['2018.05.26　第四张纸的复印件','窄纸折成一个空白桌签，旁边搁着一双未拆的筷子。'],
  mtgHinge:['2022.09.04　车篮里的录像机','倒影里的夜校门牌向左躺着，铁门底下的轮子压出一道弧。']
 };
 function source(id){
  const [title,alt]=sources[id];
  return `<figure class="mtg-clue"><canvas width="360" height="116" data-mtg-source="${id}" role="img" aria-label="${alt}"></canvas><figcaption>${title}</figcaption></figure>`
 }
 function printSource(canvas){
  const c=canvas.getContext('2d'),g=QCWorld.ink(c,614),{r,line,p,oval,panel,poly,label,windowBox,rand}=g;
  c.imageSmoothingEnabled=false;
  switch(canvas.dataset.mtgSource){
   case 'mtgTree':
    street(g);plaque(g,{x:0,y:0,turn:0,flip:false});door(g,0,false);
    for(const x of [87,101]){
     line(92,46,x,66,night);r(x-4,62,7,9,cream);r(x-4,68,11,5,rust);r(x-5,72,12,2,cream)
    }
    r(0,0,360,116,'#28a2c31b');poly('#fffdf332',0,75,109,0,161,0,0,113);
    for(let i=0;i<44;i++)p(rand(360),rand(116),cream);
    break;
   case 'mtgCorner':
    r(0,0,360,116,'#905151');
    for(let y=0;y<116;y+=19){
     r(0,y,360,2,ink);
     for(let n=0;n<23;n++)r(rand(340),y+3+rand(15),rand(34),1,'#ee9f6f70')
    }
    for(let i=0;i<3;i++){
     const x=26+i*8,y=22-i*4;
     panel(x,y,115,92,cream,'#fffbd5','#d39e72');
     for(let j=0;j<4;j++){oval(x+8,y+15+17*j,2,2,rust);r(x+18,y+18+17*j,84,1,'#90b2ae')}
    }
    label('毕业留言',104,31,14,jade);label('你那边也…',105,52,12,ink);
    poly(ink,121,96,170,40,232,40,261,96);
    poly('#d7a378',125,94,171,42,194,42,145,94);
    poly(cream,158,94,184,42,231,42,257,94);
    line(166,88,246,88,rust);line(185,45,230,45,'#fffafd',2);
    for(let x of [275,286])line(x,13,x+23,103,'#ffcc87',5);
    poly(cream,282,52,305,46,319,105,296,111);r(294,63,11,10,rust);r(296,65,7,6,cream);
    break;
   case 'mtgHinge':
    r(0,0,360,116,night);
    for(let n=0;n<3;n++){
     windowBox(3+120*n,9,114,98,()=>{
      c.save();c.translate(60+n*120,58);c.rotate(-Math.PI/2);c.scale(-1,1);c.translate(-181,-112);
      street(QCWorld.ink(c,614));plaque(g,{x:0,y:0,turn:0,flip:false});door(g,n,false);c.restore()
     });
     r(5+120*n,92,35,14,ink);label('0'+(n+1),22+120*n,99,11,cream)
    }
    for(let x=5;x<360;x+=13){r(x,2,7,4,cream);r(x,110,7,4,cream)}
    break
  }
 }

 const notes=[
  ['书皮上的天','mtgTree','2015'],
  ['橱窗里的门牌','mtgHinge','2022'],
  ['门脚的月牙','mtgHinge','2022'],
  ['第四张纸','mtgCorner','2018'],
  ['旧门下的饭桌照','mtgAsk','约饭帖']
 ];
 const topic=d=>d.level<2?notes[d.level]:d.done?notes[4]:d.gate<3?notes[2]:notes[3];
 const faced=d=>!d.turn&&!d.flip;
 const fit=d=>!d.x&&!d.y&&faced(d);
 const family=d=>d.level===0?'tree':d.level===1?'sign':d.done?'meal':d.gate<3?'swing':d.x?'paper':'invite';
 function hint(d){
  if(!d.level)return d.x?'拖动书皮，套住树杈和塔尖。':'对齐了，压住书皮。';
  if(d.level===1){
   if(d.turn)return '转正门牌，让豁口朝上。';
   if(d.flip)return '字反了。翻一面再看。';
   return fit(d)?'两颗铜钉，正好扣住！':'把钉孔套在两颗铜钉上。'
  }
  if(!d.done){
   if(d.gate<3)return '顺着地上的月牙推开旧门。';
   if(d.x)return '把桌签挪到门轮停下的地方。';
   return '三角尺还没来。怎么让他看见？'
  }
  return (d.signal===1?'他跟着灯来了。':'他看见了亮着的窗。')+dishes[d.dish]+' · '+cloths[d.cloth]
 }
 function describe(d){
  const dx=d.x?'向'+(d.x>0?'左':'右')+'挪'+Math.abs(d.x)+'格。':'';
  const dy=d.y?'向'+(d.y>0?'上':'下')+'挪'+Math.abs(d.y)+'格。':'';
  if(!d.level)return dx+'左右方向键挪动，回车压好。';
  if(d.level===1)return (d.turn?'还需顺时针转'+(4-d.turn)+'次。':'')+(d.flip?'两字是反的。':'')+dx+dy+'R 键转动，F 键翻面，方向键挪动，回车扣好。';
  if(!d.done)return d.gate<3?'门扇推开了'+d.gate+'格，共三格。回车推开，左键拉回。':dx+'左右方向键挪桌签。对准后按 Tab 选择怎么接他。';
  return '三个同学坐在一桌，替你留着第四个碗。'+(d.signal===1?'门边挂着接人用的灯。':'窗上有桌签的影子。')+
   '三角尺补上后半个引号。“明天还会见面吗？”“明天我先来。”'
 }
 function key(act,text,short=text,val='',hot=false){
  const compact=short===text?text:'<span class="mtg-long">'+text+'</span><span class="mtg-mini">'+short+'</span>';
  return `<button type="button" class="tool mtg-btn${hot?' primary':''}" aria-label="${text}" data-act="mtg${act}" data-val="${val}">${compact}</button>`
 }
 function buttons(d){
  const slide=key('Left','← 左移','←')+key('Right','右移 →','→');
  switch(family(d)){
   case 'tree':return slide+key('Fix','压好书皮','压好','',true);
   case 'sign':return slide+key('Up','↑ 抬高','↑')+key('Down','↓ 放低','↓')+
    key('Turn','↻ 转直角','转')+key('Flip','翻面','翻')+key('Fix','扣住门牌','扣好','',true);
   case 'swing':return key('Open','推开门扇','推门','',true)+key('Close','往回拉','拉回');
   case 'paper':return slide+key('Close','往回拉','拉回');
   case 'invite':return slide+key('Meet','提灯去接他','提灯接',1,true)+key('Meet','把窗子点亮','亮窗等',2);
   case 'meal':return key('Dish','换一道菜','换菜')+key('Cloth','换桌布')
  }
 }
 function heading(d){
  const [name,id,year]=topic(d);
  return `<b>${name}</b><button type="button" class="jump" data-go="${id}"
    aria-label="翻看${sources[id]?.[0]||'约饭帖'}">${year} ↗</button>`
 }
 function bench(d){
  return `<section class="mtg" aria-label="旧门街景夹">
    <div class="mtg-top">${heading(d)}</div>
    <canvas class="mtg-pic" width="360" height="186" role="img" ${d.done?'':'tabindex="0"'} aria-label="${hint(d)}"></canvas>
    <p class="mtg-line" role="status">${hint(d)}</p>
    <div class="mtg-controls" data-mtg-part="${family(d)}">${buttons(d)}</div>
    <div class="mtg-post">${mail.map(([id,name],i)=>d.level>i?a(id,name+'的信'):'').join('')}</div>
   </section>`
 }
 function block(r){
  if(Object.hasOwn(sources,r.id))return source(r.id);
  if(S.guest)return r.id==='mtgDesk'?'<p>毕业册的原件还在图书角。</p>':'';
  const d=read();
  if(r.id==='mtgDesk')return bench(d);
  const i=mail.findIndex(t=>t[0]===r.id);
  if(i<0||d.level<=i)return '';
  return `<aside class="mtg-letter" data-echo-target>${Q.replyMark(r.id)}<b>${mail[i][1]} · ${mail[i][2]}</b>
   <p>${reply(d,i)}</p>${a('mtgDesk','回到旧门口')}</aside>`
 }

 let view;
 const active=v=>v&&view===v&&!S.guest&&here().id==='mtgDesk'&&paper.contains(v.root);
 const bound=(n,limit)=>Math.max(-limit,Math.min(limit,n));
 const actionEl=(v,id)=>v.root.querySelector('[data-act="mtg'+id+'"]');
 function update(v,d,msg=''){
  const {canvas,line,tools}=v;
  if(tools.dataset.mtgPart!==family(d)){
   const focused=tools.contains(document.activeElement)&&document.activeElement.dataset.act;
   v.root.querySelector('.mtg-top').innerHTML=heading(d);
   tools.dataset.mtgPart=family(d);tools.innerHTML=buttons(d);
   if(focused)(tools.querySelector('[data-act="'+focused+'"]')||canvas).focus({preventScroll:true})
  }
  const max=d.level===2?2:4;
  for(const [id,limit] of [['Left',d.x===-max],['Right',d.x===max],['Up',d.y===-2],['Down',d.y===2],['Close',!d.gate]]){
   const el=actionEl(v,id);if(el)el.disabled=limit
  }
  const guide=msg||hint(d);
  line.textContent=guide;
  canvas.setAttribute('aria-label',topic(d)[0]+'。'+guide);
  canvas.setAttribute('aria-description',describe(d));
  if(!d.done){
   const sign=d.level===1,card=d.level===2&&d.gate===3;
   canvas.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight'+(card?'':' Enter Space')+
    (sign?' ArrowUp ArrowDown R F':''));
   canvas.title=sign?'方向键挪动 · R 转直角 · F 翻面 · 回车扣好':
     card?'左右挪桌签 · Tab 选接人的办法':d.level?'回车推门 · 左键往回拉':'左右挪书皮 · 回车压好'
  }
 }
 function stop(v){
  if(v.frame)cancelAnimationFrame(v.frame);
  v.frame=0
 }
 function arrive(v,d){
  if(QCWorld.still())return;
  stop(v);
  const start=performance.now();
  function paint(t){
   if(!active(v))return;
   const distance=Math.min(1,Math.max(0,(t-start)/1700));
   draw(v.canvas,d,distance);
   v.frame=distance<1?requestAnimationFrame(paint):0
  }
  paint(start)
 }
 function show(v,before,after){
  stop(v);
  if(!before||QCWorld.still()||before.level!==after.level||after.done||before.flip!==after.flip){
   draw(v.canvas,after);return
  }
  const start=performance.now(),duration=before.gate!==after.gate?260:140;
  const angular=before.turn===3&&after.turn===0?4:after.turn;
  function paint(t){
   if(!active(v))return;
   const q=Math.max(0,(t-start)/duration);
   if(q>=1){draw(v.canvas,after);v.frame=0;return}
   const f=1-(1-q)**3,step={...before};
   for(const k of ['x','y','gate','turn'])step[k]+=((k==='turn'?angular:after[k])-before[k])*f;
   draw(v.canvas,step);
   v.frame=requestAnimationFrame(paint)
  }
  v.frame=requestAnimationFrame(paint)
 }
 function commit(v,d,msg='',drag=false){
  if(!active(v)||!valid(d))return;
  const before=read();
  Q.saveAtStreet('mtg',d);
  if(before.level!==d.level){
   refresh();
   if(active(view)){
    const focus=d.done?actionEl(view,'Dish'):view.canvas;
    focus.focus({preventScroll:true});
    align(view);
    if(d.done)arrive(view,d)
   }
   return
  }
  show(v,drag?null:before,d);update(v,d,msg)
 }
 function change(v,k,val=''){
  if(!active(v)||v.drag)return;
  const d={...read()},lev=d.level;
  let msg='';
  if((k==='Left'||k==='Right')&&(lev<2||lev===2&&d.gate===3))
   d.x=bound(d.x+(k==='Left'?-1:1),lev===2?2:4);
  else if(lev===1&&k==='Turn')d.turn=(d.turn+1)%4;
  else if(lev===1&&k==='Flip')d.flip=!d.flip;
  else if(lev===1&&(k==='Up'||k==='Down'))d.y=bound(d.y+(k==='Up'?-1:1),2);
  else if(lev<2&&k==='Fix'){
   if(!lev){
    if(d.x)msg='树杈还分着。蓝线往'+(d.x<0?'右':'左')+'挪。';
    else Object.assign(d,{level:1,x:-2,y:1,turn:3,flip:true})
   }else if(d.turn)msg='牌子还歪着，先让豁口朝上。';
   else if(d.flip)msg='字是反的。录到了橱窗的倒影。';
   else if(d.x||d.y)msg='铜钉还没扣住，再往'+(d.x?d.x<0?'右':'左':d.y<0?'下':'上')+'挪。';
   else Object.assign(d,{level:2,x:-2})
  }else if(lev===2&&k==='Open'&&d.gate<3)d.gate++;
  else if(lev===2&&k==='Close'&&d.gate){d.gate--;d.x=-2}
  else if(lev===2&&k==='Meet'&&d.gate===3&&!d.x&&(val==='1'||val==='2'))Object.assign(d,{level:3,done:true,signal:+val});
  else if(d.done&&k==='Dish')d.dish=(d.dish+1)%3;
  else if(d.done&&k==='Cloth')d.cloth=(d.cloth+1)%4;
  else return;
  commit(v,d,msg)
 }
 function action(k,val,btn){
  if(!k.startsWith('mtg'))return false;
  if(active(view)&&view.tools.contains(btn)&&!btn.disabled&&btn.dataset.act===k&&btn.dataset.val===String(val??''))
   change(view,k.slice(3),btn.dataset.val);
  return true
 }
 function keys(v,e){
  if(!active(v)||e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
  const d=read(),swing=d.level===2&&d.gate<3,submit=e.key==='Enter'||e.key===' ';
  const name=e.key.length===1?e.key.toLowerCase():e.key;
  const act=submit?(d.level<2?'Fix':swing?'Open':''):
   ({ArrowLeft:swing?'Close':'Left',ArrowRight:swing?'Open':'Right',ArrowUp:'Up',ArrowDown:'Down',r:'Turn',f:'Flip'})[name];
  const btn=act&&actionEl(v,act);
  if(!btn)return;
  e.preventDefault();e.stopPropagation();
  if(!btn.disabled&&(!e.repeat||e.key.startsWith('Arrow')))change(v,act)
 }
 function finger(v){
  const el=v.canvas;
  Q.dragSurface(el);
  const point=e=>{
   const box=el.getBoundingClientRect();
   return {x:(e.clientX-box.left)*360/box.width,y:(e.clientY-box.top)*186/box.height}
  };
  function cancel(){
   if(!v.drag)return;
   v.drag=null;el.removeAttribute('data-held');if(active(v))draw(el,read())
  }
  function moving(e,snap){
   const a=v.drag,p=point(e),d={...a.d},dx=p.x-a.x,dy=p.y-a.y;
   const grid=n=>snap?Math.round(n):n;
   if(d.level===2&&d.gate<3){
    d.gate=Math.max(0,Math.min(3,grid(d.gate+(dy-dx)/24)))
   }else{
    const table=d.level===2;
    d.x=bound(grid(d.x+dx/(table?37:14)),table?2:4);
    if(d.level===1)d.y=bound(grid(d.y+dy/12),2)
   }
   return d
  }
  el.onpointerdown=e=>{
   if(!active(v)||read().done||!e.isPrimary||e.button!==0){cancel();return}
   stop(v);
   el.focus({preventScroll:true});el.setPointerCapture(e.pointerId);
   v.drag={...point(e),id:e.pointerId,d:read()};el.setAttribute('data-held','')
  };
  el.onpointermove=e=>{
   if(!active(v)||v.drag?.id!==e.pointerId)return;
   draw(el,moving(e,false))
  };
  el.onpointerup=e=>{
   if(!active(v)||v.drag?.id!==e.pointerId)return;
   const {x,y,d:original}=v.drag,p=point(e),next=moving(e,true);
   v.drag=null;el.removeAttribute('data-held');
   if(Math.hypot(x-p.x,y-p.y)<4){
    if(original.level===0)change(v,p.x<178+original.x*14?'Left':'Right');
    else if(original.level===1)change(v,'Turn');
    else if(original.gate<3)change(v,'Open');
    else commit(v,{...original,x:bound(Math.round((p.x-137)/37),2)},'',true)
   }else commit(v,next,'',true)
  };
  el.onpointercancel=el.onlostpointercapture=cancel
 }
 function align(v){
  if(!active(v)||!paper.clientHeight)return;
  const rail=paper.querySelector('.qb-rail'),clip=paper.getBoundingClientRect();
  const top=clip.top+(rail?.offsetHeight||0)+4,bottom=clip.bottom-4;
  const canvas=v.canvas.getBoundingClientRect(),keys=v.tools.getBoundingClientRect();
  if(canvas.top<top||keys.bottom>bottom)paper.scrollTop+=Math.floor(canvas.top-top)
 }
 function leave(){
  if(!view)return;
  stop(view);view=null
 }
 function hydrate(el){
  for(const canvas of el.querySelectorAll('[data-mtg-source]'))printSource(canvas);
  const root=el.querySelector('.mtg');
  if(!root||S.guest||!paper.contains(root)||here().id!=='mtgDesk')return;
  leave();
  const v=view={root,canvas:root.querySelector('.mtg-pic'),line:root.querySelector('.mtg-line'),tools:root.querySelector('.mtg-controls')};
  const d=read();
  draw(v.canvas,d);update(v,d);
  if(!d.done){finger(v);v.canvas.onkeydown=e=>keys(v,e)}
 }
 Q.mtg={read,meal,lamp,tower,spareCutlery,pair};
 Q.modules.push({block,hydrate,action,leave})
})();
