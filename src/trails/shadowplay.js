// 小象借伞。纸偶演给幕前的人看，证据和回话留在各自的旧楼。
(()=>{
 'use strict';
 const A='烤地瓜皮',B='一勺星屑',C='一小团蓝',D='小半卷',E='窗帘钩',F='卷尺猫';
 function film(id,site,title,who,at,text,board,tags,links){
  Q.page(id,site,title,who,at,text,{board,tags,links});
  return (user,date,line,targets=[])=>Q.reply(id,user,date,line,targets)
 }
 const pin=(from,to,name)=>(Q.more[from]??=[]).push([to,name]);
 pin('wthAsh-8','elpBox','一匣子碎纸，交了两份作业');
 pin('shtLight-6','elpHook','那把借走的伞，为什么会少一截？');
 pin('wthFelt-1','elpSnow','小王后来又放了一次学');
 pin('wthGlass-4','elpWheels','地瓜车怎么一到放学就往下溜');
 pin('shtHook-5','elpHook','差一小截的问号，换谁来挑');
 const hook=film('elpHook','pic','伞把留了一个空，回形针别粘死',B,'2016-05-12 20:02',
  '昨晚有人来量帘子。我把那把小伞从光底下移出来，往粉墙上一放，伞脚底下的弯还挂在墙上。我拿指甲刮了两下，居然会动。',
  '社团小照','找伞 归还纸伞 幕布 蘑菇 问号 回形针',[['shtLight-6','去年借的那把'],['shtHook-5','我还怪人家没贴齐'],['elpStage','替它接一个弯']]);
 hook(E,'2016-05-12 20:15','回形针。我拿一头扣在帘子上了，伞拔走它留下。');
 hook(B,'2016-05-12 20:22','你家小的临走把问号也带走了？');
 hook(E,'2016-05-12 20:29','口袋里一翻，半包话梅。问号留给你，我只拿了那个点。');
 hook(F,'2016-05-13 07:24','借我试试。拿个关节长的来，能不能不动帘子就够到？');
 hook(B,'2016-05-13 10:13','能。你把钩子带上，伞自己会张开。');

 const box=film('elpBox','dv','碎纸盒上写着一斤半',C,'2018-09-19 16:31',
  '后门收了一匣包装纸，打开底下有根草编的小鼻子。手工课给它剪两片耳朵，打了八个眼儿。胶水刚收好，那鼻子自己拱起来，挑走我一只回形针。',
  '放映社手工桌','皮影 小象 烤地瓜 纸影戏 戏偶',[['wthAsh-8','送来这匣纸的师傅'],['wthAsh-5','草叶子编的头一只'],['elpHook','放映社在找回形针'],['elpStage','举杆试一场']]);
 box(A,'2018-09-19 16:52','草绳是我捆盒子用的。那一斤半谁订的？取的时候别只认字，炉子边上还搁着给他那袋。');
 box(C,'2018-09-19 17:06','刚看过，您写的那个半是倒过来的。');
 box(A,'2018-09-19 17:12','那是写给我自己的。吃饭之前先给家里留半个。');
 box(F,'2018-09-19 18:50','今天给它试了把小雨伞。灯一开，伞下露出一双大脚。');
 box(C,'2018-09-19 19:04','你往右躲躲。我在台下就看见你袜子上的两条白杠。');
 box(D,'2018-09-20 12:01','灯往后撤一格，长鼻子就够得着半张幕。留给孩子试，三节课都能排满。');

 const snow=film('elpSnow','dv','白纸片快扫干净的时候，里面有一小片绿的',D,'2018-12-16 16:20',
  '小王说，再演一回。刚才最后一阵雪，鼻子从炉子里伸出来，有个小孩把手伸过幕布，夹着一片草等着呢。我们把绳子重新理好了。',
  '映后补场','雪花 草叶 地瓜车 小象 伞把',[['wthFelt-1','答应替他扫地的那位'],['elpBox','地瓜袋上的草绳'],['elpStage','把纸雪抖下来']]);
 snow(C,'2018-12-16 16:24','那小的还在？');
 snow(D,'2018-12-16 16:27','已经走了，托我替他喂。');
 snow(A,'2018-12-16 16:45','我到车边看一眼，竹篮里少了一片葱。');
 snow(E,'2018-12-16 18:19','我给那个问号拴了条细绳，搁在幕前能看见个小黄点。');
 snow(B,'2018-12-16 19:35','点也带来啦？今晚能把这把伞带回去吗？');

 const wheels=film('elpWheels','press','礼堂招领，缺半边的纸轮子',A,'2021-10-14 06:58',
  '小铺装在糖罐里，远看会往下溜。我翻出当年演戏那辆比了比，大轮里粘了层纸，小轮的那半圈掉了。扫过地的记得那是个什么颜色不？',
  '西巷招领','纸轮子 大耳朵 地瓜摊 手工课',[['wthGlass-4','糖罐里的是这一辆吗'],['elpSnow','那天最后离场的人'],['elpStage','看看车轮']]);
 wheels(D,'2021-10-14 09:01','绿色。我记得拿绿色的给小象垫过脚。');
 wheels(A,'2021-10-14 09:25','那是耳朵。');
 wheels(C,'2021-10-14 09:50','橘红，装在小王的工作证里。孩子拿去问过能不能换半片地瓜。');
 wheels(D,'2021-10-14 10:02','找着了。工作证背面贴了俩眼睛，一个睁着一个闭着，睁着的那只给您？');
 wheels(A,'2021-10-14 10:19','都留着。车子我给垫了块小木头，这样就停得住。');

 const stage=film('elpStage','dv','炉子里的小象 · 幕后借伞',B,'2023-08-15 20:41',
  '今年的最后一场，孩子跟炉子都在等伞。给谁都成，剩下的一位我来接。',
  '幕后的两根杆','皮影戏 皮影 纸影戏 影偶 送伞 小象借伞 小像借伞 演皮影戏 放映伞 找伞 木偶 戏台 拿伞',[['elpHook','留下的问号'],['elpBox','八个小孔'],['elpSnow','纸雪里的葱'],['elpWheels','滚掉了半圈']]);
 stage(A,'2023-08-15 20:48','我先把炉门开一条缝。里面住的那位刚睡醒。');
 stage(D,'2023-08-15 21:01','小王又来了，手上拿着一把空簸箕。');
 stage(B,'2023-08-15 21:06','替我告诉他，那片绿的放进来，等会儿有用。');
 stage(D,'2023-08-15 21:12','他已经知道了。人都没来齐，最后一排先坐了个抱葱的。');

 const addresses=['shtLight-6','wthAsh-8','wthFelt-1'];
 const deposit=[
  [B,'那把小纸伞坐在第一排回来了','小孩把伞送回来的时候，手还挡在伞沿上头，说有一片雪睡着了。','摊主在纸伞底下留了张地瓜袋，袋里的伞把还是暖的。'],
  [A,'地瓜的包装纸多了八颗铆钉','我把地瓜剖成两半，小孩伸手接的时候，伞底下又伸出一根小鼻子。','那把伞替我看摊了。我腾出一双手送孩子，他走一路，回头跟纸象招了八遍手。'],
  [D,'小王扫完了最后一场雪','最后那片绿的还是喂它了。小王守着那只空簸箕，笑得坐到了地上。','车上的热气一出来，伞整个撑圆了。小王不肯扫那块水印，说要留一截弯月。']
 ];
 for(const [i,[name,title]] of deposit.entries())Q.echoPlace(name,t=>!!t.elp?.seen,addresses[i],title);

 const W=()=>window.QCWorld;
 const model=()=>({phase:0,x:157,y:82,seen:0,last:-1});
 const read=()=>S.tasks.elp||model();
 const pens=[[165,124],[247,88],[181,85],[264,76]];
 const limits=[108,275,54,132];
 const legal=(v,l,r)=>Number.isInteger(v)&&v>=l&&v<=r;
 Q.goodShadow=s=>legal(s.phase,0,3)&&legal(s.x,limits[0],limits[1])&&legal(s.y,limits[2],limits[3])&&
  legal(s.seen,0,3)&&legal(s.last,-1,1)&&(s.seen?s.last>=0&&(s.seen&(1<<s.last))!==0:s.last===-1)&&
  (s.phase<3||s.last>=0&&s.x===pens[s.last+2][0]&&s.y===pens[s.last+2][1]);
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const lerp=(a,b,u)=>a+(b-a)*u;
 const smooth=(t,a,b)=>{const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)};
 const art=W=>W.paperCanvas(320,180);
 const stops=[0,1.45,3.25,5.4,7.7,10.2];
 const colors=['#8b2e40','#1b655f'];
 const lead='#321e34',rim='#552230',paper='#ffe9a4',gold='#e4983c',red='#a62734',
  bright='#f15137',jade='#14615c',lake='#28475c',blue='#286779';
 const targets=s=>s.phase===2?[2,3]:s.phase<2?[s.phase]:[];
 const near=s=>targets(s).find(i=>Math.hypot(s.x-pens[i][0],s.y-pens[i][1])<=14);
 const note=['卷起地上的回形针。','把弯钩接到伞柄下。','把伞送给孩子或地瓜摊。'];
 const moves=['卷起来','接伞把','递给孩子','递给摊主'];
 const texts=[
  ['雪又下了。','孩子把纸伞撑高了一点。','鼻尖还露在雪里。','一只地瓜，掰成两半。','“这半给你。这片葱……也给你。”','回家的时候，伞上还睡着一片雪。'],
  ['雪又下了。','伞尖挂在最高那根烟囱上。','“你看好炉子，我送他。”','热气鼓满了伞。','有人听见一声长长的呵欠。','收伞时，一弯月亮留在了车顶。']
 ];
 // 八段纸管逐节求解，重力决定初始弯折方向。画面上的铆钉就在关节中心。
 function links(bx,by,x,y){
  const count=8,len=9,chain=[];
  for(let i=0;i<=count;i++){
   const q=i/count;
   chain.push([lerp(bx,x,q)+Math.sin(q*Math.PI)*3,lerp(by,y,q)+24*Math.sin(q*Math.PI)])
  }
  function set(i,j){
   const a=chain[i],b=chain[j],dx=a[0]-b[0],dy=a[1]-b[1],k=len/(Math.hypot(dx,dy)||1);
   a[0]=b[0]+dx*k;a[1]=b[1]+dy*k
  }
  for(let k=0;k<14;k++){
   chain[count]=[x,y];for(let j=count-1;j>=0;j--)set(j,j+1);
   chain[0]=[bx,by];for(let j=1;j<=count;j++)set(j,j-1);
   if(Math.hypot(x-chain[count][0],y-chain[count][1])<.12)break
  }
  return chain
 }
 function rivet(g,x,y,n=2){
  g.oval(x,y,n+1,n+1,rim);g.oval(x,y,n,n,gold);g.p(x-1,y-1,paper);g.p(x,y,lead)
 }
 function wheel(g,x,y,r,angle=0){
  g.oval(x,y,r,r,lead);g.oval(x,y,r-2,r-2,'#ae4b32');
  for(let i=0;i<6;i++){
   const a=i*1.0472+angle;
   g.line(x,y,x+(r-2)*Math.cos(a),y+(r-2)*Math.sin(a),paper)
  }
  rivet(g,x,y,1)
 }
 function logo(g,x,y,col){
  for(const [dx,dy] of [[-3,0],[0,-3],[3,0],[0,3]])g.oval(x+dx,y+dy,2,2,col);
  g.oval(x,y,1,1,lead)
 }
 let set,front;
 function makeScene(){
  set=art(W());front=art(W());
  const g=W().ink(set.getContext('2d'),218),{r,p,line,poly,oval,path,glow,rand,pick,grad}=g;
  r(0,0,320,180,grad(5,172,'#e76d3a','#ffb553','#ffe9a4','#f6a24a'));
  glow(157,71,129,'#fffbc6f0');glow(239,65,64,'#fffae290');
  for(let i=0;i<1400;i++)r(rand(320),rand(160),rand(4)+1,1,i%2?'#8f411413':'#ffefad50');
  for(let i=0;i<7;i++)r(23+i*49,9,2,160,'#9b4f2521');
  oval(243,45,16,16,'#fffac6');
  oval(238,41,15,15,'#ffe599');glow(245,46,40,'#fff79670');
  for(let j=0;j<2;j++)for(let i=0;i<6;i++){
   const x=8+i*59+j*13,y=53+rand(19)+j*15;
   poly(j?'#c8754077':'#a63a353f',x-62,115,x-22,y+9,x-5,y+4,x,y,x+30,y+17,x+65,112);
   poly('#fff4b37d',x-21,y+9,x-5,y+4,x,y,x+17,y+10,x+6,y+7,x+5,y+10,x-4,y+6)
  }
  for(let i=0;i<14;i++){
   const x=11+i*23,y=89+rand(10);
   r(x,y,18,38,'#c47547');r(x+4,y-6,4,9,'#b36548');
   poly('#904443',x-4,y+5,x+9,y-8,x+21,y+5);
   path('#fff3b4',x-3,y+4,x+9,y-8,x+14,y-3);r(x+2,y+9,6,6,'#ffe7a2');r(x+5,y+9,1,6,rim)
  }
  for(const x of [46,111,201,287]){
   line(x,99,x-6,67,'#7b4243',3);path('#7b4243',x-2,77,x+8,69,x+13,62);
   for(let j=0;j<8;j++){
    let u=x+rand(23)-12,v=68-rand(12);
    line(x-4,77,u,v,'#934540');r(u,v,3,2,'#b34132');p(u,v-1,paper)
   }
  }
  r(8,112,304,40,'#ffd585');r(8,111,304,3,'#fff4bd');
  // 放学钟。绳子和纸雪分开，在演出时才会上下动。
  r(77,54,4,68,'#8d4e40');r(42,55,37,4,'#75403f');r(54,56,1,9,lead);
  poly('#993936',48,74,50,66,54,63,60,67,63,74);r(47,73,18,2,lead);r(54,74,3,3,gold);
  r(11,144,297,6,'#ba5c38');
  for(let i=0;i<8;i++)r(5,150+4*i,312,4,i%2?'#933e36':'#ad4632');
  for(let i=0;i<100;i++)r(rand(310),146+rand(28),rand(9)+1,1,pick([rim,'#c55b3e',gold]));
  const f=W().ink(front.getContext('2d'));
  for(let i=0;i<2;i++){
   f.c.save();if(i){f.c.translate(319,0);f.c.scale(-1,1)}
   f.r(0,0,12,180,lead);f.r(6,0,2,180,gold);
   for(let j=0;j<4;j++){
    const x=43-j*8;
    f.poly([red,rim,red,lead][j],9,0,x+28,0,x,23,x-12,55,16,85,x-7,148,8,169);
    f.line(x-1,19,x-10,44,bright);
   }
   f.poly(red,7,31,29,38,24,58,15,82,19,116,27,148,8,152);
   f.path(gold,28,38,19,76,19,95,29,148);
   f.r(8,78,16,8,lead);f.r(8,79,16,2,gold);f.r(8,84,16,1,gold);
   rivet(f,21,82);f.r(23,84,2,10,gold);f.r(22,92,4,7,red);
   f.c.restore()
  }
  f.r(0,0,320,10,lead);f.r(9,4,302,2,'#b44337');
  for(let j=0;j<10;j++){
   f.oval(16+j*32,8,18,9,lead);f.oval(16+j*32,7,17,8,red);
   f.r(16+j*32,14,1,7,rim);f.r(15+j*32,19,3,5,gold);
   f.p(16+j*32,20,paper);f.r(5+j*32,5,21,2,'#d75636')
  }
  f.panel(110,4,100,20,rim,gold,lead);f.r(113,7,94,14,'#913130');
  f.label('小 象 借 伞',160,14,11,paper);logo(f,120,14,gold);logo(f,201,14,gold);
  f.r(0,158,320,22,lead);f.r(0,155,320,3,'#792f37');f.r(0,155,320,1,'#ffb350');
  for(let i=0;i<16;i++){
   const x=6+i*21,y=172+(i%4)*2;
   f.oval(x,y,11,13,lead);f.oval(x,y+1,10,11,'#20192e');f.r(x-4,y-10,8,1,rim);
   if(i%3===1)f.oval(x+4,y-8,4,5,'#20192e')
  }
 }


 function elephant(g,tx,ty,pace,blink,t){
  const {poly,oval,line,path,r,p,c}=g;
  const x=clamp(tx-50,95,222),y=97+Math.round(Math.cos(t*5)*pace);
  const bones=links(x,y,tx,ty);
  oval(x-51,142,39,4,'#9743336e');
  // 扦子在纸偶身后，黄铜销钉把四条腿铰在身子上。
  line(x-59,y+4,x-73,160,lead,2);line(x-58,y+4,x-72,160,paper);
  for(let i=0;i<4;i++){
   const far=i<2,a=(i%2?-37:-71)+x,v=pace*Math.sin(t*11+(i===1||i===2?Math.PI:0)),h=Math.max(0,-v*4);
   const col=far?lake:jade;
   poly(lead,a-7,110,a+6,112,a+3+v*8,140-h,a-9+v*8,140-h);
   line(a-5,114,a-6+v*8,132-h,col,8);
   r(a-10+v*8,134-h,15,7,lead);r(a-8+v*8,135-h,12,4,col);
   for(let j=0;j<3;j++)r(a-4+v*8+j*3,137-h,2,2,gold);
   r(a-8+v*4,127,10,2,red);r(a-6+v*4,126,8,1,paper);rivet(g,a-2,117,1)
  }
  path(lead,x-75,y,x-88,y+8,x-90,y+22,x-94,y+28);
  line(x-90,y+20,x-91+Math.cos(t*4)*3,y+25,lead,2);
  oval(x-53,y+4,33,25,lead);oval(x-53,y+4,31,23,jade);
  oval(x-56,y+4,28,20,'#247c70');
  for(let k=0;k<6;k++)r(x-79+k*9,y+13,3,2,paper);
  poly(lead,x-80,y-15,x-76,y+4,x-59,y+15,x-41,y+4,x-39,y-15);
  poly(red,x-77,y-14,x-74,y+3,x-59,y+12,x-44,y+3,x-42,y-14);
  path(gold,x-77,y-10,x-73,y+2,x-59,y+10,x-45,y+2,x-43,y-10);
  r(x-75,y-12,34,3,gold);logo(g,x-59,y-1,paper);
  for(const d of [-10,10])rivet(g,x-59+d,y-4,1);
  // 鼻子由末梢往回画，免得根部的铆钉盖住眼睛。
  line(tx+1,ty,tx+19,160,'#5a3439',1);
  for(let i=bones.length-1;i>0;i--){
   const [a,b]=bones[i-1],[u,v]=bones[i],w=7-Math.floor(i/2);
   line(a-w,b-w,u-w,v-w,lead,w*2+1);oval(a,b,w,w,lead);oval(u,v,w,w,lead);
   line(a-w+2,b-w+2,u-w+2,v-w+2,i%2?jade:'#27837a',w*2-3);
   oval(a,b,w-1,w-1,jade);oval(u,v,w-1,w-1,'#2d7769');
   if(i!==1){p(a,b,gold);p(a+1,b-1,paper)}
  }
  oval(tx,ty,5,5,lead);oval(tx,ty,4,4,jade);r(tx,ty-4,3,2,paper);r(tx+1,ty,3,2,lead);
  oval(x-19,y-4,23,23,lead);oval(x-19,y-4,21,21,'#2a8375');
  const turn=Math.sin(t*4)*.12;
  c.save();c.translate(x-26,y-9);c.rotate(turn);
  oval(-9,3,15,20,lead);oval(-9,3,13,18,'#ae3236');oval(-8,3,10,15,'#eb7032');
  for(let j=-2;j<=2;j++)line(-4,2,-16+Math.abs(j)*2,j*5+4,rim);
  logo(g,-9,5,paper);rivet(g,0,0);c.restore();
  if(blink)path(lead,x-15,y-8,x-11,y-6,x-7,y-8);
  else{
   oval(x-11,y-8,5,5,lead);oval(x-11,y-8,4,4,paper);oval(x-9,y-8,2,3,lead);p(x-8,y-9,paper)
  }
  r(x-16,y-2,5,2,red);path(lead,x-15,y+3,x-10,y+5,x-6,y+3);
  poly(rim,x-39,y-25,x-24,y-34,x-6,y-26,x-5,y-20,x-38,y-20);
  r(x-40,y-26,36,4,red);r(x-36,y-23,31,2,gold);rivet(g,x-22,y-30)
 }
 function figure(g,x,y,coat,young,walk,t,flip=false){
  const {c,line,r,oval,p,poly}=g;
  c.save();c.translate(x,y);if(flip)c.scale(-1,1);
  const w=Math.round(Math.sin(t*11)*walk*5);
  for(const n of [-1,1]){
   line(n*3-2,-12,n*3-2+n*w,-4,lead,4);r(n*3-2+n*w,-3,7,3,lead)
  }
  if(!young)c.scale(1.14,1.28);
  poly(lead,-7,-23,7,-23,10,-9,-10,-9);
  poly(coat,-6,-22,6,-22,8,-11,-8,-11);
  r(-8,-14,15,2,gold);r(2,-21,1,10,lead);p(4,-17,paper);p(4,-15,paper);
  oval(0,-30,10,10,lead);oval(2,-29,7,8,'#ffb259');oval(-3,-28,2,2,red);
  if(young){
   oval(-5,-35,7,6,rim);r(1,-32,8,3,lead);p(8,-29,lead);
   r(2,-28,2,2,lead);r(8,-29,2,2,'#ed9047');r(5,-25,2,1,lead);
   r(-8,-24,16,4,bright);poly(red,-5,-24,-6,-21,-16,-18+walk,-14,-22)
  }else{
   r(-9,-37,17,5,'#69433d');r(-10,-34,22,2,lead);r(-5,-37,10,1,gold);
   r(4,-29,2,2,lead);r(7,-29,3,3,gold);r(2,-25,6,1,rim);
   r(-5,-22,11,12,paper);r(-4,-16,9,4,duskInk)
  }
  line(-6,-20,2+Math.floor(w/3),-16,lead,5);r(5+Math.floor(w/3),-17,4,5,gold);
  c.restore()
 }
 const duskInk='#844045';
 function oven(g,t,open=true){
  const {r,line,poly,oval,panel}=g;
  oval(263,141,31,4,'#b35439');wheel(g,246,134,8);wheel(g,277,135,7);
  r(282,136,11,4,rim);r(281,134,11,2,'#d76a34');
  line(220,116,240,125,lead,3);r(219,115,8,3,red);
  panel(232,115,58,14,red,bright,lead);r(235,121,51,2,gold);
  r(273,92,6,24,lead);r(271,90,10,4,lake);
  panel(245,98,30,24,duskInk,red,lead);oval(260,98,15,4,lead);oval(260,97,12,3,lake);
  r(251,103,18,17,lead);r(253,105,14,12,open?'#f34a1f':lake);
  if(open){
   const y=110+Math.sin(6*t)*2;
   poly(gold,253,114,255,109,258,112,260,y-5,264,112,266,109,266,116,253,116);
   oval(260,114,3,2,paper);g.glow(260,111,19,'#ff6b295e')
  }
  for(const [x,y] of [[239,111],[235,116],[243,116],[282,113]]){
   oval(x,y,5,3,rim);oval(x,y,4,2,'#ab3423');r(x-2,y-2,4,1,gold)
  }
  for(let i=0;i<4;i++){
   const a=(i+t*1.1)%4;
   oval(275+Math.sin(a*1.7)*4,87-a*7,2+a,1+a,'#fffbce91')
  }
 }


 function pinHook(g,x,y){
  const {r,path}=g;
  for(let w=3;w>0;w-=2){
   const b=(w-1)/2,d=w===3?lead:paper;
   for(const [i,j,X,Y] of [[0,-8,0,1],[0,1,-3,5],[-3,5,-9,5],[-9,5,-12,2],[-12,2,-12,-2],[-12,-2,-8,-5],[-8,-5,-6,-3],[-6,-3,-6,0]]){
    g.line(x+i-b,y+j-b,x+X-b,y+Y-b,d,w)
   }
  }
 }
 function umbrella(g,x,y,spread,clip=true,tint=red){
  const {r,line,poly,oval,path,c}=g;
  c.save();c.translate(Math.round(x),Math.round(y));
  r(-1,-41,3,38,lead);r(0,-34,1,31,gold);
  if(clip)pinHook(g,0,0);
  const w=4+spread*33,h=-5-spread*21;
  poly(lead,-w,h,-w*.8,h-7,-w*.4,-40,0,-44,w*.4,-40,w*.8,h-7,w,h,w*.5,h-3,0,h,-w*.5,h-3);
  for(let i=-2;i<2;i++){
   const a=w*i*.5,b=a+w*.5,Y=h-Math.abs(i%2)*3-1,Z=h-Math.abs((i+1)%2)*3-1;
   poly(i%2?tint:bright,0,-42,a*.77,lerp(Y,-42,.26)-3,a,Y,(a+b)/2,(Y+Z)/2-2,b,Z,b*.77,lerp(Z,-42,.26)-3);
   line(0,-42,a,Y,lead);line(a,Y,b,Z,rim);
   if(spread>.8){r(a-1,Y,2,6,red);r(a-2,Y+5,4,3,bright);r(a-1,Y+4,2,1,gold)}
  }
  line(0,-42,w,h-1,lead);r(-2,-46,5,5,lead);r(-1,-46,2,3,gold);
  if(spread>.6){
   for(let i=-2;i<2;i++)oval((i+.5)*.4*w,-33,2,1,paper);
   r(w-1,h-1,2,7,gold);r(w-2,h+5,4,3,red)
  }
  c.restore()
 }
 function marker(g,x,y,n,t){
  const {oval,r,line,label}=g;
  g.glow(x,y,23,'#ffdb3ce0');
  for(let j=0;j<12;j++){
   const a=j*Math.PI/6+t*.9,b=a+.28;
   line(x+15*Math.cos(a),y+15*Math.sin(a),x+15*Math.cos(b),y+15*Math.sin(b),lead,2);
   line(x+14*Math.cos(a),y+14*Math.sin(a),x+14*Math.cos(b),y+14*Math.sin(b),paper)
  }
  if(n<2){
   const v=y-(n?-24:24);
   r(x-6,v-7,13,13,rim);r(x-5,v-6,11,11,red);label(String(n+1),x,v,10,paper)
  }
 }
 function scene(canvas,s,t=0,still=false){
  if(!set)makeScene();
  const c=canvas.getContext('2d'),g=W().ink(c,151);
  const {r,p,line,poly,oval,path}=g;
  c.imageSmoothingEnabled=false;c.drawImage(set,0,0);
  const show=s.phase===3,fly=show?t:0,kind=s.last,boy=kind===0;
  const give=smooth(fly,0,1.65),after=smooth(fly,2,4.3),again=smooth(fly,4.8,7.3),end=smooth(fly,7.5,10.1);
  let x=s.x,y=s.y,ax=247,ay=88,openness=.18;
  const kidX=show?(boy?186+16*after:186+9*again+123*end):186;
  if(show){
   const ang=fly*3;
   if(boy){
    x=181-21*give+17*again+Math.sin(ang)*2;y=85+29*give+8*after-16*end+Math.sin(ang*2)*3;
    ax=kidX-4;ay=85+11*give-Math.sin(fly*2)*2
   }else{
    x=264-100*give+12*again;y=76+25*give+8*Math.sin(ang);
    ax=264+10*give;ay=76+11*give-Math.sin(fly*2)*3;
   }
   openness=.82+.18*give
  }else if(s.phase===2){ax=x;ay=y;openness=.82}
  if(!show){
   for(let i=0;i<2;i++)line(242+i*7,10,246+i,52,lead);
  }
  for(let i=0;i<(show?90:20);i++){
   const v=show?(i*17+t*(19+i%8))%160:i*17%160;
   const u=(i*53+12*Math.cos(i+t*1.7))%285+17;
   if(v<20||v>146||s.phase>=2&&Math.abs(u-ax)<34&&v>ay-33)continue;
   r(u-1,v-1,1+(i%2),1+(i%3),'#fffbd9');p(u+1,v,'#fffccb')
  }
  if(s.phase<2)marker(g,...pens[s.phase],s.phase,t);
  if(s.phase<2)umbrella(g,ax,ay,openness,false);
  if(s.phase===0)pinHook(g,pens[0][0]+5,pens[0][1]);
  // 演员的移动分三层。桌上的影偶向前探，地瓜摊和孩子都在幕布前方。
  if(s.phase>=2){
   oven(g,t);
   if(show&&!boy&&end>.5){
    oval(275,95,6,4,paper);oval(273,93,6,4,lake)
   }
  }
  const pace=show&&!still?Math.sin(give*Math.PI):0;
  elephant(g,x,y,pace,t%3.3>3.04,t);
  if(s.phase===1)pinHook(g,x+3,y+1);
  if(s.phase>=2){
   const step=show?(boy?Math.sin(after*Math.PI):Math.sin(end*Math.PI)):0;
   if(show&&!boy){
    const adultX=236-21*again+123*end;
    figure(g,adultX,151,jade,false,Math.sin(again*Math.PI)+step,t,end<.04);
    if(again>.92)line(kidX+5,135,adultX-3,131,lead,2)
   }
   if(show&&boy){
    figure(g,kidX,142,red,true,step,t,true);
    line(ax,ay+1,kidX-5,125,lead,2);r(kidX-6,121,5,5,gold);
   }else figure(g,kidX,show?151:142,red,true,step,t,!show);
   umbrella(g,ax,ay,openness);
   if(show&&boy){
    const px=231-(241-kidX)*after;
    if(fly>2.2){
     oval(px+6,123,7,4,rim);oval(px+5,122,5,3,gold);
     oval(px-5,123,6,4,red);r(px-8,120,6,2,paper)
    }
    if(fly>4.7){
     const u=lerp(kidX-4,x,again),v=lerp(119,y,again);
     line(u,v,u-6,v-11,jade,2);line(u,v,u+4,v-13,lake,2);r(u-2,v-11,2,10,jade);
     if(fly>8)r(ax+10,ay-38,4,2,paper)
    }
   }
   if(show&&!boy){
    r(ax,ay+4,2,5,red);r(276,ay+4,1,5,paper)
   }
  }
  if(s.phase===2)for(const i of targets(s))marker(g,...pens[i],i,t);
  c.drawImage(front,0,0);
 }


 const screen=(id,name,props='')=>`<canvas data-elp="${id}" width="320" height="180" aria-label="${esc(name)}" ${props}></canvas>`;
 const snapshot=(n,at=7.3)=>{
  const c=art(W());scene(c,{phase:3,last:n,x:pens[2+n][0],y:pens[2+n][1]},at,true);return c
 };
 Q.shadowPrint=()=>!S.guest&&read().seen?snapshot(read().last):null;
 const reduced=()=>S.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches;
 let stageRun=null;
 function pause(s){
  if(s.frame)cancelAnimationFrame(s.frame);s.frame=0;s.playing=false;
  const btn=s.root.querySelector('[data-act=elpPlay]');
  if(btn)btn.textContent=s.t>=stops.at(-1)?'重放':s.t?'继续':'放映'
 }
 function stop(){
  if(!stageRun)return;
  pause(stageRun);
  if(stageRun.dirty)persist(false);
  stageRun=null
 }
 function moment(u){
  return stops.reduce((i,v,j)=>u>=v?j:i,0)
 }
 function show(s){
  const state=read();
  scene(s.c,state,s.t,reduced());
  const n=moment(s.t);
  if(n!==s.shot){
   s.shot=n;
   s.root.querySelector('.elp-line').textContent=texts[state.last][n];
   s.root.querySelector('.elp-count').textContent=(n+1)+' / '+stops.length;
   const bar=s.root.querySelector('progress');
   bar.value=n+1;
   if(s.playing&&n===1)Q.audio?.snip?.()
  }
 }
 function screenTime(s){
  if(s.t>=stops.at(-1))s.t=0;
  if(reduced()){
   s.t=stops[(moment(s.t)+1)%stops.length];show(s);pause(s);return
  }
  s.playing=true;
  s.root.querySelector('[data-act=elpPlay]').textContent='暂停';
  let previous=performance.now(),paint=0;
  function run(time){
   if(s!==stageRun||!s.c.isConnected)return;
   if(document.hidden||S.hidden||dlg.open||reduced()){pause(s);return}
   s.t=Math.min(stops.at(-1),s.t+Math.max(0,Math.min(130,time-previous))/1000);
   previous=time;
   if(time-paint>46||s.t>=stops.at(-1)){show(s);paint=time}
   if(s.t>=stops.at(-1))pause(s);
   else s.frame=requestAnimationFrame(run)
  }
  show(s);s.frame=requestAnimationFrame(run)
 }
 function curtain(d){
  const name=d.last?'地瓜摊':'孩子';
  const other=d.seen===3?b('elpOther',d.last?'看孩子那场':'看摊主那场','','elp-btn'):'';
  return screen('screen','小象借伞 · 伞给了'+name,'role="img"')+
   `<div class="elp-wing"><div class="elp-caption">
    <p class="elp-line" aria-live="polite" aria-atomic="true">${texts[d.last][0]}</p>
    <progress max="6" value="1" aria-label="场次"></progress>
    <div class="elp-bar">${b('elpStep','‹',-1,'elp-btn','aria-label="上一幕"')}<span class="elp-count">1 / 6</span>
    ${b('elpStep','›',1,'elp-btn','aria-label="下一幕"')}
    ${reduced()?'':b('elpPlay','重放','','elp-hot')}</div>
    </div><div class="elp-wrap">${b('elpAgain','换人接伞','','elp-btn')+other}</div>
    <div class="elp-letters">${a(addresses[0],'伞还给谁了？')+a(addresses[1],'炉子边的回话')+a(addresses[2],'散场以后')}</div></div>`
 }
 function controls(d){
  const show=d.phase===3;
  if(show)return curtain(d);
  const names=['回形针','伞柄','孩子','地瓜摊'];
  const step=note[d.phase],legend='用方向键移动象鼻，回车卷起。'+step;
  const buttons=targets(d).map(n=>b('elpAim','移到'+names[n],n,'elp-btn')).join('');
  return screen('work',legend,'role="application" tabindex="0" aria-describedby="elpOrder"')+
   `<div class="elp-wing">
    <div class="elp-order" id="elpOrder"><b>${d.phase+1} / 3</b> ${step}</div>
    <p role="status" class="elp-note">拖象鼻到光圈，松手。</p>
    <div class="elp-wrap">${buttons}${b('elpGrab','卷一下','','elp-hot')}</div>
   </div>`
 }
 function block(r){
  if(S.guest)return r.id==='elpStage'?'<p>回到校对席才能从幕后接杆。</p>':'';
  const d=read();
  if(r.id==='elpStage')return `<section class="elp" aria-label="小象借伞">${controls(d)}</section>`;
  const i=addresses.indexOf(r.id);if(!d.seen||i<0)return '';
  const [name,title]=deposit[i];
  return `<aside class="elp-mail" data-echo-target>${screen(i,title,'role="img"')}
    <div>${Q.replyMark(r.id)}<b>${name} · 谢幕</b><p>${deposit[i][2+d.last]}</p>${a('elpStage','回到小戏台')}</div></aside>`
 }
 function begin(root,play=false){
  stop();
  const c=root.querySelector('canvas'),s=stageRun={root,c,playing:false,t:0,shot:-1,frame:0,dirty:false};
  if(read().phase===3){
   s.t=play&&!reduced()?0:play?stops[0]:stops.at(-1);
   if(play&&!reduced())screenTime(s);
   else show(s);
   return
  }
  const move=(x,y,remember)=>{
   const d=read();
   if(d.phase>=3)return;
   d.x=clamp(Math.round(x),limits[0],limits[1]);d.y=clamp(Math.round(y),limits[2],limits[3]);
   S.tasks.elp=d;
   const n=near(d),msg=n===undefined?'拖象鼻到光圈，松手。':moves[n]+'，松手或按回车。';
   const note=root.querySelector('.elp-note');if(note.textContent!==msg)note.textContent=msg;
   root.querySelector('[data-act=elpGrab]').textContent=n===undefined?'卷一下':moves[n];
   scene(c,d);
   s.dirty=!remember;if(remember)persist(false)
  };
  s.move=move;
  const point=(e,save=false)=>{
   const rect=c.getBoundingClientRect();
   move((e.clientX-rect.left)*320/rect.width,(e.clientY-rect.top)*180/rect.height,save)
  };
  let pointer=null;
  Q.dragSurface(c);
  c.onpointerdown=e=>{
   if(pointer!==null||e.button!==0)return;
   e.preventDefault();c.focus({preventScroll:true});pointer=e.pointerId;c.setPointerCapture(pointer);
   point(e)
  };
  c.onpointermove=e=>{if(pointer===e.pointerId)point(e)};
  c.onpointerup=e=>{
   if(pointer!==e.pointerId)return;pointer=null;point(e,true);grab(s)
  };
  c.onpointercancel=c.onlostpointercapture=e=>{
   if(pointer!==e.pointerId)return;pointer=null;s.dirty=false;persist(false)
  };
  c.onkeydown=e=>{
   if(e.ctrlKey||e.altKey||e.metaKey)return;
   if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)grab(s);return}
   const deltas={ArrowUp:[0,-1],ArrowRight:[1,0],ArrowDown:[0,1],ArrowLeft:[-1,0]};
   if(!owns(deltas,e.key))return;
   const [x,y]=deltas[e.key],d=read(),n=e.shiftKey?3:10;
   e.preventDefault();move(d.x+x*n,d.y+y*n,true)
  };
  scene(c,read())
 }
 function refreshStage(s,play=false){
  const root=s.root;
  stop();root.innerHTML=controls(read());
  begin(root,play);
  const focus=read().phase===3?root.querySelector('[data-act=elpPlay]')||root.querySelector('[data-act=elpStep][data-val="1"]'):root.querySelector('canvas');
  focusChoice(focus);
  if(root.offsetHeight+8<=paper.clientHeight)root.scrollIntoView({block:'nearest'})
 }
 function grab(s){
  if(stageRun!==s||S.guest||read().phase>=3)return;
  const d=read(),i=near(d);
  if(i===undefined){
   const [x,y]=pens[targets(d).sort((a,b)=>Math.abs(pens[a][0]-d.x)-Math.abs(pens[b][0]-d.x))[0]];
   const horizontal=Math.abs(x-d.x)>Math.abs(y-d.y);
   const direction=horizontal?(x<d.x?'左':'右'):(y<d.y?'上':'下');
   s.root.querySelector('.elp-note').textContent='再往'+direction+'一点，钩住发亮的圆圈。';
   return
  }
  [d.x,d.y]=pens[i];d.phase++;
  if(d.phase===2){d.x=218;d.y=68}
  if(d.phase===3){d.last=i-2;d.seen|=1<<d.last}
  S.tasks.elp=d;s.dirty=false;persist(false);
  if(i===0)Q.audio?.snip?.();else Q.audio?.ping?.();
  refreshStage(s,d.phase===3)
 }
 function action(k,v,btn){
  if(!k.startsWith('elp'))return false;
  const s=stageRun,d=read(),n=+v;
  if(!s||!s.root.contains(btn)||here().id!=='elpStage'||S.guest)return true;
  if(k==='elpAim'&&targets(d).includes(n)){
   s.move(...pens[n],true);
   focusChoice(s.root.querySelector('[data-act=elpGrab]'))
  }else if(k==='elpGrab')grab(s);
  else if(d.phase===3){
   if(k==='elpStep'&&Math.abs(n)===1){
    pause(s);s.t=stops[(moment(s.t)+n+stops.length)%stops.length];show(s);pause(s)
   }else if(k==='elpPlay'){
    if(s.playing)pause(s);else screenTime(s)
   }else if(k==='elpAgain'){
    d.phase=2;d.x=218;d.y=68;persist(false);refreshStage(s)
   }else if(k==='elpOther'&&d.seen===3){
    d.last=1-d.last;[d.x,d.y]=pens[2+d.last];persist(false);refreshStage(s,true)
   }
  }
  return true
 }
 function hydrate(el){
  if(S.guest)return;
  const root=el.querySelector('.elp');
  if(root)begin(root);
  if(!read().seen)return;
  for(const img of el.querySelectorAll('.elp-mail canvas')){
   const n=Number(img.dataset.elp);
   img.getContext('2d').drawImage(snapshot(read().last,[1.45,5.4,7.7][n]),0,0)
  }
 }
 Q.modules.push({block,hydrate,action,leave:stop})
})();
