// 桥湾百货。购物袋上的三张门面、三件小物，和玻璃后面那间会换招牌的店。
(()=>{
 'use strict';
 const A='扁豆荚',B='反面蓝',C='糖纸船',D='红圆点',E='黑水尺',F='双引号';
 function thread(id,site,title,who,at,body,board,words,links){
  Q.page(id,site,title,who,at,body,{board,tags:words,links});
  return (author,date,text,more=[])=>Q.reply(id,author,date,text,more)
 }
 function pin(id,to,label){(Q.more[id]??=[]).push([to,label])}
 pin('dyrDot-5','wndReceipt','桥湾百店开张第一天，扁豆荚捡了张收据');
 pin('dyrDot-6','wndLeft','那个字补回去以后');
 pin('imeDesk-7','wndCart','反面蓝交的那组小画，有人收到了');
 pin('spnRead-5','wndWater','报名表背面，后来印到了哪里？');
 pin('dyrPod','wndReceipt','有一笔账，一拍手就没了');
 const receipt=thread('wndReceipt','room','桥湾百店第一家，记账的得拴根线',A,'2011-09-11 15:43',
  '老百货招牌上少了个字。我来占一家，卖豆花。爸用过的账纸扫进电脑，柜台后面立一支笔，留个空给我家老会计。',
  '画图角','桥湾百店 豆花摊 守摊的 记账',[['dyrDot-5','招牌我亲眼看见的'],['dyrPod','老会计的两道横'],['wndGame','摆一间小店']]);
 receipt(F,'2011-09-11 15:54','会计名字几个字？我留多大一块空？');
 receipt(A,'2011-09-11 16:02','一块橡皮大。站这儿往左一歪，能把最后一笔压住。');
 receipt(D,'2011-09-11 17:20','招牌上那个字让人拿去补漆啦。你开吧，楼下有人问你明天咸的甜的。');
 receipt(A,'2011-09-11 17:41','都行。收据先给他，纸往外抽快一点，边上被啄了个洞。');
 receipt(F,'2011-09-12 09:01','昨天多开了两张，记账的也吃？');
 receipt(A,'2011-09-12 09:24','它要两把小米。另两张归你了，机房门口还蹲着两个说来帮我尝。');

 const left=thread('wndLeft','pic','右边这个红圈留着，别拿掉',D,'2012-02-18 20:04',
  '招牌补上去多了个字，底下小姑娘做的门脸就被挡严实了。师傅说，给你们锯个洞，从哪儿开？我在纸上给他点了一下。',
  '柜台里面看','桥湾百货 橱窗 贴纸 货字 灯绳',[['dyrDot-6','打折的红点粘了第二回'],['wndReceipt','放在最左边的那一家'],['wndGame','到玻璃后面换招牌']]);
 left(A,'2012-02-18 20:16','锯完怎么是我爸在洞里？');
 left(D,'2012-02-18 20:25','他推车从对街过，映在了玻璃上。');
 left(A,'2012-02-18 20:41','拉一下旁边那根绳！我又看不到他了。');
 left(D,'2012-02-18 20:48','灯开了。外面黑，里面亮，看里头。');
 left(F,'2012-02-19 09:32','那给我复印三张黑纸。教室里那台换不过来，我拿手翻。');

 const waterPost=thread('wndWater','radio','第二个杯子我拿来开了个渡口',C,'2014-03-09 16:12',
  '黑水尺让我们给两只杯子画水位。第一只规规矩矩照着读的数画，第二只水浅了点，我用报名表折了个东西放进去，把它压到正好。',
  '听众来图','测水位 杯口 纸船 报名表',[['spnRead-5','昨天领的表'],['spnFold','舅舅给我弄了一场大风'],['wndGame','借桥湾的一格水面']]);
 waterPost(E,'2014-03-09 16:17','那张纸上的姓名呢？');
 waterPost(C,'2014-03-09 16:21','夹在里面。');
 waterPost(E,'2014-03-09 16:31','我说刚才拆开一张，第一行写着张大江。');
 waterPost(C,'2014-03-09 16:34','我的在靠水壶那头，别拆，底下还有个乘客。');
 waterPost(A,'2014-03-09 19:18','接回来啦。两粒小米，人家不肯下去，伸着脖子想坐第二趟。',[['wndReceipt-6','原来还会替我收钱']]);

 const cart=thread('wndCart','room','图交了三天，怎么摆在铲子底下',B,'2017-07-09 11:40',
  '输入法那组小画交上去了，落下一张门面。我要给店里人拍个照，得把个子矮的种到第一排。最好是个能一铲一铲把他们请上来的相馆。',
  '旧课件','小铲子 相馆 萝卜 合照 小画',[['imeDesk-7','我说的是这一组'],['imeBlue','相片包里蓝的那一面'],['wndGame','试试把两张叠起来']]);
 cart(F,'2017-07-09 12:11','前排得请几位？');
 cart(B,'2017-07-09 12:27','三根。');
 cart(D,'2017-07-09 12:38','我给前三位借三顶绿帽子。');
 cart(B,'2017-07-09 12:55','自带。那把铲子别洗，上头的小红印还得给相片袋盖章。');
 cart(A,'2017-07-09 16:42','把你交的两张图夹反了，门脸在后面。试试看，我还给绳子画了个结。');

 const open=thread('wndGame','room','桥湾百店 · 橱窗开张',D,'2023-08-16 16:17',
  '给我换一扇橱窗。挑门面、摆件，拉灯绳。橱窗里的小店归你，有三个老主顾还攥着收据。',
  '画图角','开家小店 摆橱窗 店面布置 百货橱窗 开橱窗 开小店 自己开店 橱窗搭配 橱窗布置 桥湾百店 桥弯百店 橱窗招牌 小店拼图 桥湾百货',
  [['wndReceipt','借记账的'],['wndWater','借一只杯'],['wndCart','借小画'],['wndLeft','玻璃上的红圈']]);
 open(A,'2023-08-16 17:02','我爸今天看见了。把车停到那块玻璃前头，半天没过马路。');
 open(C,'2023-08-16 17:23','他看见自己了？');
 open(A,'2023-08-16 17:47','嗯，跟上回一个样。现在往旁边让让，我来拉这根绳。');
 open(D,'2023-08-16 19:05','店里交班，柜台上摆最后亮灯的那一间。打烊了也别急着走。');

 const shops=['照相馆','豆花铺','小渡口'],bits=['小铁铲','麻雀','纸船'];
 const names=['一寸萝卜照','看这边呀','一船合影','挖一勺云','两横豆花','顺水送甜','沙滩小站','候鸟专船','杯中渡口'];
 const trades=[
  '快门一响，三个萝卜一齐缩回了土里。还好，底片上留了三顶头发。',
  '镜头上站了一只真的。全家人都笑了，只有小孩跟着把嘴尖了起来。',
  '三张大头照排进船舱。浪一打，就轮到下一位坐在中间。',
  '师傅拿铲子贴着锅边走，给你舀起整整一朵白云。',
  '账上最后两横，啄了一口小米就飞走了。',
  '一客两碗。甜的靠近岸，咸的撑到对面。',
  '小铲子在沙里划了一条线，拧开水龙头，支流通航了。',
  '空船回岸，船沿站了一排。售票员数到最后，收了一口袋谷子。',
  '船刚靠上杯沿，舅舅把电扇拧到了一档。又得跑一趟了。'
 ];
 const guests=[
  {n:0,name:B,to:'imeDesk-7',wish:'三根萝卜想拍张一寸照，得先请出土。',hint:'把小铁铲摆到照相馆。',title:'一寸白底，三根都笑了',
   answer:'收到了。拿小铁铲往相片袋上一按，三个红戳。来领的那位把蓝纸翻了面，又按上半个。'},
  {n:4,name:A,to:'dyrDot-5',wish:'豆花摊缺个会记账的，工钱是两把小米。',hint:'麻雀的尾巴能给豆花铺记账。',title:'桥湾百店的小会计下班了',
   answer:'我爸刚刚又把账本拿起来对着光看。那两横飞掉以前，还在甜的那头多记了三笔。往柜台下一看，三只崽。'},
  {n:8,name:C,to:'spnRead-5',wish:'我在杯口设了站，报名表折两下就能靠岸。',hint:'把纸船停在小渡口。',title:'杯里停了一艘载客的小船',
   answer:'刚才有个小朋友把船拿去，沿着杯子绕了一圈。他折了一张两毛的票，给我垫在杯子下面，怕它烫手。'}
 ];
 const third='dyrDot-6';
 const read=()=>S.tasks.wnd||{front:1,toy:0,book:0,last:-1};
 const now=s=>s.front*3+s.toy;
 const ownsPhoto=(s,n)=>!!(s.book&(1<<n));
 const absent=s=>guests.find(g=>!ownsPhoto(s,g.n));
 const live=s=>s.last===now(s);
 const count=s=>names.reduce((n,_,i)=>n+Number(ownsPhoto(s,i)),0);
 const three=n=>Number.isInteger(n)&&n>=0&&n<3;
 Q.goodShop=s=>three(s.front)&&three(s.toy)&&Number.isInteger(s.book)&&s.book>=0&&s.book<512&&
  (!s.book?s.last===-1:Number.isInteger(s.last)&&s.last>=0&&s.last<9&&ownsPhoto(s,s.last));
 for(const g of guests)Q.echoPlace(g.name,t=>t.wnd&&ownsPhoto(t.wnd,g.n),g.to,g.title);
 Q.echoPlace(D,t=>t.wnd?.book,third,'红圆点把新招牌留在玻璃后面');
 function change(which,i){
  if(S.guest)return;
  const s=read();
  if((which==='front'||which==='toy')&&three(i))s[which]=i;
  else if(which==='light'){
   s.last=now(s);s.book|=1<<s.last;
   Q.audio?.door?.()
  }else if(which==='review'&&Number.isInteger(i)&&i>=0&&i<9&&ownsPhoto(s,i)){
   s.front=Math.floor(i/3);s.toy=i%3;s.last=i
  }else return;
  S.tasks.wnd=s;
  if(S.river?.flags.storeGlass)S.river.flags.storeGlass=false;
  if(which==='light')Q.latestEcho();
  persist(false);return s
 }

 // 从同一块橱窗做工作台、店面和纪念照，224 × 140，左下方的玻璃风铃跟着店的配色走。
 const ink='#2b233f',coal='#1d203e',wood='#773c48',sun='#ffd582',white='#fff3cf',
  jade='#3b9d91',water='#8cddcb',red='#d54a56',rose='#ff8d6b',violet='#84518a',blue='#38628a';
 function shovel(g,x,y){
  const {line,poly,r,path}=g;
  line(x-5,y+5,x+6,y-7,ink,4);line(x-4,y+5,x+7,y-7,'#f6a250',2);
  line(x+4,y-10,x+10,y-4,ink,3);line(x+4,y-10,x+10,y-4,red,2);
  poly(ink,x-8,y-2,x+3,y+8,x-3,y+12,x-11,y+12,x-11,y+4);
  poly('#8eb7c4',x-7,y,x+1,y+7,x-5,y+11,x-10,y+11,x-10,y+5);
  path(white,x-8,y+8,x-7,y+4,x-6,y+4,x-3,y+1);
  line(x-4,y+9,x-1,y+7,'#51718c',2);r(x-9,y+9,3,2,red);r(x-6,y+9,1,1,rose)
 }
 function bird(g,x,y,flip=false){
  const {r,poly,oval,p,c,line}=g;
  c.save();c.translate(x,y);if(flip)c.scale(-1,1);
  line(-3,3,-4,7,ink);r(-6,7,4,1,ink);r(1,3,1,5,ink);r(-1,7,4,1,ink);
  poly(ink,2,0,13,-4,8,3,2,5);
  line(4,1,9,-1,'#c58049',2);
  oval(0,0,7,6,ink);oval(0,0,6,5,'#c77b44');oval(-2,2,4,3,white);
  oval(-4,-5,5,5,ink);oval(-4,-5,4,4,'#9e5b3e');r(-6,-5,5,4,'#fbe4b1');
  r(-8,-6,5,2,ink);p(-6,-6,'#ffed9a');r(-4,-4,2,2,ink);
  r(-11,-5,3,2,ink);r(-11,-5,2,1,sun);
  oval(2,0,4,3,'#714044');r(0,-2,5,1,rose);r(2,0,3,1,sun);c.restore()
 }
 function boat(g,x,y){
  const {poly,line,path}=g;
  poly(ink,x-16,y-5,x-4,y-3,x+1,y-11,x+6,y-3,x+16,y-6,x+9,y+5,x-8,y+5);
  poly(white,x-13,y-3,x-3,y-1,x+1,y-9,x+6,y-1,x+13,y-4,x+8,y+4,x-7,y+4);
  poly('#78bbb9',x-11,y-2,x-3,y-1,x,y+1,x-6,y+3);
  poly('#5f83b1',x-1,y+1,x+1,y-8,x+6,y-1);
  path(blue,x-6,y+3,x+1,y,x+10,y-2);
  line(x+2,y+2,x+8,y,red)
 }
 const marks=[shovel,bird,boat];
 function boxCamera(g,x,y){
  const {r,line,oval,panel,p}=g;
  line(x,y+6,x-12,y+29,ink,3);line(x+1,y+8,x+14,y+29,ink,3);
  line(x,y+6,x,y+29,wood,2);line(x-1,y+9,x-10,y+28,rose);line(x+2,y+9,x+14,y+28,sun);
  r(x-5,y-12,12,6,ink);r(x-3,y-11,7,2,water);
  panel(x-16,y-8,31,18,wood,'#f7af68',ink);r(x-14,y-5,26,11,'#b4674c');
  for(let i=-13;i<13;i+=3)r(x+i,y-5,1,10,wood);
  oval(x+1,y+1,9,9,ink);oval(x+1,y+1,7,7,rose);oval(x+1,y+1,6,6,coal);oval(x+1,y+1,4,4,blue);
  oval(x+2,y+2,2,2,ink);r(x-2,y-2,3,2,water);p(x+5,y+2,white);
  r(x-13,y-10,4,2,red);r(x+11,y-6,2,3,sun)
 }
 function bowl(g,x,y,k=0){
  const {r,poly,oval}=g;
  r(x-5,y+7,11,2,ink);
  poly(ink,x-14,y,x+15,y,x+9,y+7,x-8,y+7);
  poly(k?jade:'#708cc0',x-12,y,x+13,y,x+7,y+6,x-7,y+6);
  r(x-5,y+6,11,2,white);r(x-10,y+2,21,2,white);r(x+5,y+2,4,2,water);
  oval(x,y,14,4,ink);oval(x,y,12,3,white);oval(x,y,10,2,sun);
  for(const [i,j] of [[-7,0],[1,-1],[4,1],[-3,1],[8,-1]])r(x+i,y+j,3,1,k?red:jade)
 }
 function radish(g,x,y,light){
  const {r,line,p,oval,poly}=g;
  for(const i of [-1,1,0]){
   line(x,y-5,x+i*3,y-12,'#20445b',3);r(x+i*3-1,y-13+i,4,5,'#399557');r(x+i*3,y-13+i,2,3,'#b3dd64')
  }
  poly(ink,x-6,y-3,x-3,y-7,x+4,y-7,x+7,y-3,x+5,y+4,x,y+10,x-5,y+4);
  oval(x,y-1,5,5,light?white:'#ff8950');r(x-3,y+3,7,2,light?sun:'#e45a45');r(x-1,y+5,3,2,light?white:rose);
  p(x+1,y+7,white);r(x-3,y-2,1,2,ink);r(x+2,y-2,1,2,ink);r(x-1,y+1,2,1,red)
 }
 function photo(g,s,lamp){
  const {r,p,line,poly,oval,path}=g;
  r(9,32,206,83,lamp?'#87d8c5':'#6d8894');
  oval(127,66,18,18,lamp?'#fff7be':'#e4baa8');
  for(let n=0;n<2;n++)for(let i=0;i<6;i++){
   const x=16+i*44+13*n,y=50+(i*3)%7+n*14;
   poly(n?jade:'#5595a2',x-33,89,x-12,y+7,x,y,x+35,87);
   if(!n)poly(white,x-9,y+5,x,y,x+8,y+5,x+3,y+4,x,y+7,x-3,y+4)
  }
  r(10,84,205,35,blue);r(82,85,65,1,sun);r(115,79,29,1,water);
  for(let i=0;i<14;i++)r(82+(i*13)%76,83+(i*3)%12,3+i%7,1,water);
  for(const x of [8,177]){
   r(x,37,38,62,wood);
   for(let i=0;i<6;i++)r(x+i*6,37,5,58-i%2*4,i%2?'#a44157':'#db5b59');
   for(let i=0;i<5;i++)r(x+i*6,44,2,50,rose);
   r(x,74,38,4,ink);r(x,75,38,2,sun)
  }
  oval(129,107,67,6,ink);oval(129,105,65,5,red);oval(129,104,56,3,rose);
  boxCamera(g,54,77);
  if(s.toy===0){
   for(let k=0;k<3;k++)radish(g,111+k*18,93-(k%2)*5,k!==1);
   shovel(g,173,92)
  }else if(s.toy===1){
   bird(g,53,57);bird(g,114,96,true);bird(g,134,95);bird(g,158,96)
  }else{
   for(const [i,who] of ['kid','vendor','aunt'].entries()){
    g.c.save();g.c.translate(97+i*27,76);g.c.rotate((i-1)*.12);
    r(0,0,22,22,ink);r(1,1,20,20,white);r(2,2,18,16,water);
    g.windowBox(2,2,18,16,()=>QCWorld.actor(g.c,11,33,{look:who,dir:'down',still:true}));g.c.restore()
   }
   g.c.save();g.c.translate(135,104);g.c.scale(2.9,1.2);boat(g,0,0);g.c.restore()
  }
 }
 function tofu(g,s,lamp){
  const {r,p,line,poly,oval,path}=g;
  r(8,30,208,78,lamp?'#ec995b':'#ae6c59');
  for(let i=0;i<20;i++){
   r(12+i*10,42,1,52,'#854658');r(13+i*10,42,1,52,'#ffbb6e')
  }
  r(88,43,109,40,wood);r(91,44,103,36,'#5c3448');
  for(const y of [48,65]){
   for(let j=0;j<6;j++){
    let x=96+j*16,k=(j+(y===48?1:0))%3;
    r(x,y,10,12,[water,white,'#ffcc68'][k]);r(x-1,y-2,12,3,[blue,red,wood][k]);
    r(x+2,y+3,6,6,white);r(x+4,y+4,2,3,red)
   }
   r(88,y+11,109,2,rose);r(91,y+13,103,3,ink)
  }
  for(let i=0;i<4;i++){
   r(18+i*15,43+(i%2),13,23+i%2*3,wood);r(19+i*15,43+(i%2),11,22+i%2*3,white);
   g.label(['甜','咸','辣','凉'][i],24+i*15,55+i%2,10,red);
  }
  r(11,85,204,28,wood);r(11,85,204,12,'#c37957');r(11,96,204,1,sun);
  for(let i=0;i<15;i++)r(11+i*14,99,10,13,'#945045');
  oval(62,104,34,5,'#622f3a');
  r(31,82,61,21,ink);oval(61,102,30,6,ink);
  r(33,83,57,20,'#c57348');oval(61,101,28,5,'#c57348');
  for(let i=0;i<9;i++)r(36+i*6,85,2,20,wood);
  r(32,97,59,3,coal);r(33,98,58,1,violet);
  oval(61,84,31,10,ink);oval(61,84,29,9,sun);oval(61,84,26,7,wood);oval(61,85,26,6,white);
  r(47,82,18,2,sun);r(59,84,18,2,sun);
  for(const x of [52,64,73])path('#fff2cbac',x,80,x+3,75,x+1,71,x-2,69,x,66);
  if(s.toy===0){
   shovel(g,77,76);
   for(const [x,y] of [[96,68],[102,65],[109,68],[118,66],[126,70]])oval(x,y,6,4,white);
   bowl(g,118,86);bowl(g,150,92,1);bowl(g,179,83)
  }else if(s.toy===1){
   bowl(g,182,89,1);
   g.panel(104,66,59,30,'#f9df9a',white,wood);r(132,67,2,27,'#d68a5c');
   for(let i=0;i<4;i++)r(107,71+i*6,52,1,'#d586625c');
   g.label('正 正',119,78,10,ink);g.label('正',143,78,10,ink);
   bird(g,151,71,true);bird(g,110,98);bird(g,129,99,true);
   for(let i=0;i<7;i++)r(115+i*4,99+i%3,2,1,sun)
  }else{
   r(97,83,115,19,ink);r(98,84,113,14,jade);r(102,86,106,6,water);
   for(let i=0;i<5;i++)r(107+19*i,89+i%3,10,1,white);
   for(const x of [126,173]){
    bowl(g,x,84,Number(x===173));boat(g,x,94)
   }
  }
 }
 function ferry(g,s,lamp){
  const {r,p,line,poly,oval,path}=g;
  r(10,38,203,51,g.grad(40,45,'#9269ac','#ff9e76','#ffdf87'));
  oval(75,66,13,13,'#fff2b0');
  for(let i=0;i<19;i++){
   let x=11+11*i,h=g.rand(15);
   r(x,74-h,10,12+h,'#a85469');r(x+1,76-h,8,9+h,'#825278');
   for(let j=0;j<3;j++)r(x+1+j*3,77-h,2,2,sun)
  }
  r(10,81,203,34,g.grad(81,35,'#fb9d82','#556990','#334f7b'));
  for(let i=0;i<55;i++){
   const x=12+g.rand(196),y=83+g.rand(28);
   r(x,y,4+g.rand(8),1,x>48&&x<82?sun:i%3===0?water:'#eb96ac')
  }
  r(10,69,204,4,blue);r(10,70,204,1,white);
  for(let x=27;x<=190;x+=80){
   r(x,61,4,21,ink);r(x,48,3,25,ink);r(x+1,48,2,30,violet);
   r(x-1,47,5,2,sun);line(x-23,69,x,49,ink);line(x,49,x+27,69,ink);
   for(let i=0;i<3;i++)line(x+4,54+i*4,x+19-i*6,68,white)
  }
  if(s.toy===0){
   poly('#be784b',5,110,5,89,49,87,102,92,116,100,157,114,26,126);
   poly(sun,6,104,6,89,41,88,94,92,129,108,22,120);
   line(31,113,68,103,jade,6);line(68,103,81,104,blue,5);line(81,105,122,101,water,5);
   r(49,74,3,21,ink);r(50,74,16,10,red);r(54,76,3,3,white);shovel(g,92,88);
   boat(g,172,95)
  }else if(s.toy===1){
   r(74,85,76,17,coal);r(76,85,71,16,white);r(69,82,87,4,red);
   for(let x=81;x<145;x+=13)r(x,88,8,7,blue);
   poly(ink,49,97,176,97,163,109,69,109);r(58,99,109,3,red);
   r(73,105,83,1,sun);for(const x of [84,104,129,151])bird(g,x,74,x<116)
  }else{
   oval(117,107,55,6,ink);oval(165,90,19,15,ink);oval(165,90,17,13,white);oval(165,90,13,10,blue);
   poly(ink,57,79,171,79,156,107,82,110,64,97);poly(white,60,79,168,79,154,105,83,108,67,97);
   r(77,98,80,2,red);oval(114,80,56,9,ink);oval(114,80,53,7,white);oval(114,81,49,6,water);
   g.c.save();g.c.translate(114,79);g.c.scale(1.9,1.9);boat(g,0,0);g.c.restore();bird(g,115,56);
   r(141,64,2,17,wood);r(141,63,15,8,red);r(141,63,6,2,sun)
  }
 }
 function paint(s,force){
  const c=QCWorld.paperCanvas(224,140),g=QCWorld.ink(c.getContext('2d')),lamp=force??live(s);
  const {r,p,line,path,oval,poly,grad,panel,glow,label}=g;
  const [tint,lip,sky]=[[jade,'#235472','#b5e7c5'],[red,'#8f3d52','#ffde8a'],['#675998','#403366','#e3c0df']][s.front];
  r(0,0,224,140,ink);
  for(let i=0;i<14;i++){
   r(2,i*10+1,220,9,wood);
   for(let j=0;j<9;j++)r(3+j*26-(i%2)*13,i*10+2,25,7,'#854956')
  }
  r(10,24,204,94,coal);
  g.windowBox(12,36,200,77,()=>[photo,tofu,ferry][s.front](g,s,lamp));
  for(const x of [5,209]){
   panel(x,20,10,98,lip,tint,ink);r(x+2,22,2,88,rose);
   for(const y of [48,103])panel(x-2,y,14,6,wood,sun,ink)
  }
  if(lamp){
   glow(62,55,52,'#ffbd554a');glow(175,57,51,'#ffcc5f60')
  }else{
   r(13,39,196,74,'#30254a61');poly('#b3cddd29',13,42,79,42,18,113,13,113);
   poly('#dde7f131',103,42,115,42,54,113,42,113)
  }
  panel(6,3,212,30,lip,tint,coal);panel(12,5,200,25,tint,sky,ink);
  for(const x of [30,193]){
   oval(x,17,10,10,lip);oval(x,17,9,9,white);
   g.c.save();g.c.translate(x,17);g.c.scale(.67,.67);marks[s.toy](g,0,0);g.c.restore()
  }
  const text=lamp?names[now(s)]:shops[s.front]+' · '+bits[s.toy];
  label(text,113,19,lamp?18:14,ink);label(text,112,17,lamp?18:14,lamp?'#fff6aa':white);
  r(4,31,216,3,coal);
  for(let i=0;i<15;i++){
   const x=7+i*14,col=i%2?tint:sky;
   poly(col,x+1,31,x+13,31,x+15,40,x+16,43,x,43,x,41);
   r(x,42,14,3,ink);r(x+2,44,10,3,ink);r(x+1,40,12,3,col);r(x+3,43,8,2,col);
   r(x+2,38,11,1,i%2?lip:'#ffefe2')
  }
  for(let i=0;i<14;i++){
   const x=14+i*15;
   if(lamp)glow(x,44,8,'#ffd0569a');
   r(x,45,3,3,ink);p(x+1,46,lamp?white:violet);if(lamp)r(x,45,3,2,sun)
  }
  r(0,113,224,27,coal);panel(3,113,218,6,wood,sun,ink);
  for(let i=0;i<11;i++)panel(4+i*20,119,17,15,lip,tint,ink);
  r(0,133,224,7,wood);r(1,134,222,1,rose);
  panel(52,116,120,20,'#f6cf85',white,'#d57250');label(lamp?'桥湾百店　·　开张':'桥湾百店　·　试摆',112,126,11,ink);
  for(const x of [22,201]){
   line(x,48,x,57,sun);oval(x,62,5,7,ink);oval(x,62,4,6,lamp?sun:rose);r(x-2,68,5,2,ink);r(x,70,1,6,red);
   if(lamp){glow(x,62,19,'#fda33c88');r(x-2,60,2,4,white)}
  }
  return c
 }

 function proof(n){
  return paint({front:Math.floor(n/3),toy:n%3},true)
 }
 Q.shopPrint=()=>!S.guest&&read().last>=0?proof(read().last):null;
 Q.shopWindow={read,paint,change,now,shops,bits,names,guests,trades,absent,live,marks,third,ownsPhoto};
 function photograph(kind,label){
  return `<canvas data-wnd="${kind}" width="224" height="140" role="img" aria-label="${esc(label)}"></canvas>`
 }
 function panel(s){
  const lit=live(s),n=now(s),prior=ownsPhoto(s,n),want=absent(s),done=guests.find(x=>x.n===n);
  const buttons=(items,i,key)=>items.map((name,j)=>b('wnd'+key,name,j,'wnd-tab','aria-pressed="'+(j===i)+'"')).join('');
  const wish=want?`<div class="wnd-want"><span><b>${want.name}</b>　${want.wish}</span>
   <details><summary>暗示</summary>${want.hint}</details></div>`:'<div class="wnd-want"><b>三位老主顾都来过了。</b>　最后亮灯的那家，留在街上。</div>';
  const note=lit?trades[n]:'挑门面和摆件，再拉灯绳。';
  const alt=shops[s.front]+'里摆着'+bits[s.toy]+(lit?'，亮着灯的招牌写着'+names[n]:'，等着开门');
  const hook=lit?a(done?.to||third,done?done.name+'来领了':'红圆点的回话','wnd-lit'):b('wndLight',prior?'拉灯绳 · 换回这家':'拉灯绳 · 开张','','wnd-lit');
  const archive=s.book?`<details class="wnd-saved"><summary>招牌夹　${count(s)} / 9</summary>
   <div>${names.map((name,i)=>ownsPhoto(s,i)?b('wndReview',name,i,'wnd-tab','aria-pressed="'+(i===s.last)+'"'):'').join('')}</div>
   <div>${a(third,D)+guests.filter(x=>ownsPhoto(s,x.n)).map(x=>a(x.to,x.name)).join('')}</div></details>`:'';
  return `<div class="wnd-display">${photograph('stage',alt)}</div>
   <div class="wnd-card">
    <div role="group" aria-label="门面">${buttons(shops,s.front,'Front')}</div>
    <div role="group" aria-label="摆件">${buttons(bits,s.toy,'Toy')}</div>
    <div class="wnd-last" role="status"><span>${note}</span>${hook}</div>
    ${wish}${archive}
   </div>`
 }
 function block(r){
  if(S.guest)return r.id==='wndGame'?'<p>到校对席来，红圆点留着一扇橱窗。</p>':'';
  if(r.id==='wndGame')return `<section class="wnd" aria-label="桥湾百店">${panel(read())}</section>`;
  if(!read().book)return '';
  const claim=guests.find(x=>x.to===r.id);
  if((!claim||!ownsPhoto(read(),claim.n))&&r.id!==third)return '';
  const i=claim?claim.n:read().last;
  return `<aside class="wnd-mail">${photograph(i,names[i])}<div><b>${names[i]}</b><p>${claim?claim.answer:'我从柜台望出去，看见有人用手指顺着招牌写了一遍。把那个红点贴给你。今天不打折，今天是开业头一天。'}</p>${a('wndGame','去换招牌')}</div></aside>`
 }
 function hydrate(el){
  if(S.guest)return;
  for(const c of el.querySelectorAll('canvas[data-wnd]')){
   const n=c.dataset.wnd;
   c.getContext('2d').drawImage(n==='stage'?paint(read()):proof(+n),0,0)
  }
 }
 function action(k,v,btn){
  if(!k.startsWith('wnd'))return false;
  const root=btn.closest('.wnd');
  if(S.guest||!root||here().id!=='wndGame')return true;
  const s=change(k.slice(3).toLowerCase(),+v);
  if(!s)return true;
  root.innerHTML=panel(s);hydrate(root);
  if(k==='wndLight'&&!S.quiet)root.querySelector('.wnd-display').classList.add('wnd-open');
  const chosen=k==='wndFront'||k==='wndToy'?root.querySelector(`[data-act="${k}"][data-val="${v}"]`):root.querySelector('.wnd-lit');
  focusChoice(chosen);
  if(root.offsetHeight+6<paper.clientHeight)root.scrollIntoView({block:'nearest'});
  return true
 }
 Q.modules.push({block,hydrate,action})
})();
