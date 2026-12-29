// 雨里送晚报。六户朝街的门，报亭的车把和收车后的回信共用一件装饰。
(()=>{
 'use strict';
 const A='车圈儿',B='页脚注',C='青豆尖',D='三块五',E='线疙瘩',F='照相丁';
 function entry(id,site,title,who,at,text,board,tags,links){
  Q.page(id,site,title,who,at,text,{board,tags,links});
  return (name,time,note,to=[])=>Q.reply(id,name,time,note,to)
 }
 for(const [id,to,txt] of [
  ['bkfWheel-6','pedBag','鞋面上印了半个报头的那天'],
  ['bkfRain-2','pedBowl','那颗小白菜有地方住了吗？'],
  ['bkfMarket-1','pedRide','借车圈儿的车子跑一趟晚班'],
  ['slvNews-2','pedPie','只卖半个烧饼的铺子搬到西门了']
 ])(Q.more[id]??=[]).push([to,txt]);
 Q.echoPlace(B,t=>t.ped?.gift>=0,'bkfRain-2','窗台的小碗里长出两片叶子');
 Q.echoPlace(A,t=>t.ped?.gift>=0,'bkfWheel-6','车把上留着你挑的那一件');

 const pie=entry('pedPie','press','店招只画半个，烧饼还是整个吗',A,'2013-03-02 06:35',
  '读者要我把报放卖烧饼那家的右边。铺子挪到西门，招牌也跟着搬了。一轮月亮缺了一大口。老板说画的是有馅的那面。',
  '街巷读报','烧饼招牌 送报员 路牌认店',[['slvNews-2','当年那一半算谁的'],['pedMap','雨天跑的这条街'],['pedRide','认认哪家在它右边']]);
 pie(D,'2013-03-02 07:00','你把来路说清。你朝着招牌站，还是站柜台后面？');
 pie(A,'2013-03-02 07:12','站路面上。早上六点半，空肚子。');
 pie(B,'2013-03-02 07:21','那你抬手就能把报搁我窗台。玻璃底下接着本旧书。');
 pie(A,'2013-03-02 07:43','放好了。正好同一版，一面卖豆油，一面找雨伞。');
 pie(B,'2013-03-02 16:56','吃到一半了才想起来给你看里头的馅。拿油纸擦了个圆印，明早自己来认。');

 const bowl=entry('pedBowl','radio','谢谢借碗的，明天先还碗',B,'2019-09-15 07:14',
  '昨晚撤了放映室门口那两根绳。没人认的青菜先带回来了，一夜喝下半碗水。你还要它吗？',
  '早班寻物','雨天书市 小白菜 白碗 一扇窗的菜地',[['bkfRain-2','昨晚来找菜的人'],['pedMap','左邻的半个烧饼'],['pedRide','把最后一份留在窗台上']]);
 bowl(A,'2019-09-15 07:22','根没折就好。你把菜书翻到插一张画片的地方，里头夹着它小时候。');
 bowl(C,'2019-09-15 07:34','长着两片叶，跟小豆包分不出。小豆包的罐子有把手。');
 bowl(B,'2019-09-15 07:48','找着了。画的一道弯上吊了两根须，下面还写着“勿食”。');
 bowl(A,'2019-09-15 07:52','下班去换。你把那把窗台上的扫帚挪开一点，我胳膊短。');
 bowl(B,'2019-09-15 18:11','碗你拿走了，怎么把我的勺子也带走了？');
 bowl(A,'2019-09-15 18:26','糟糕。这回明早我站下面敲勺子，你听见了记得开窗。');

 const bag=entry('pedBag','room','旧报上的字能不能转印到两只鞋上',A,'2020-10-17 17:36',
  '出了报亭就下雨。车篮里一卷报纸，底下是我的两只鞋。到门口左鞋上一个“川”，右鞋上什么也没有。图我传机房了。',
  '下课以后','横梁 送报自行车 报袋漏雨 车圈儿',[['bkfWheel-6','早上刚把车把裹好'],['pedApron','拿书皮试做一个盖子'],['pedRide','借我跑一趟']]);
 bag(E,'2020-10-17 17:59','你这印成了三道，是鞋上那三道缝。跟下面那行小字合不起来。');
 bag(D,'2020-10-17 18:06','不许用今天的晚报试。');
 bag(F,'2020-10-17 18:24','下次在上面垫一张没字的纸，就知道是缝还是川了。');
 bag(A,'2020-10-18 06:48','雨停了。光等有人路过的时候给我泼一盆水。');
 bag(B,'2020-10-18 07:03','你从我家楼下往哪边走？我刚洗了一碗菜。');

 const map=entry('pedMap','press','两条鱼碰头，相馆夹在中间',D,'2022-06-21 16:30',
  '抄份西门的替班单。两家鱼招，冲印铺夹在中间。往右是半个烧饼和页脚注的书窗。有人把“晒相纸”写成“晒书衣”，害我打了一上午电话。',
  '替班簿','西门 送报路线 鱼招 冲印铺 窗台',[['pedPie','饿着肚子认的招牌'],['pedBowl','咱们这儿有个借碗的人'],['pedRide','跨上车认门']]);
 map(F,'2022-06-21 16:44','我晾的是试洗的空纸。你要看我家的盘，四个角，扁的。');
 map(B,'2022-06-21 17:05','我晾的才是书衣。窗台一直摆的是圆碗。');
 map(A,'2022-06-21 18:49','我朝着人家铺子站，纸上写的右边就是我右手。车往哪头骑都一样。');
 map(C,'2022-06-21 19:01','那鱼呢？');
 map(A,'2022-06-21 19:17','鱼也一样。掉头转过去，它还冲你吐泡呢。');

 const apron=entry('pedApron','radio','讲完这一段，让他上街试试',E,'2023-08-17 14:20',
  '我给他借了个旧书套，专门裁出长长的背面盖住口。没淋过雨，从台阶到拐角兜了一圈，回来说铃下面那朵纸花很牢。',
  '下午茶','车把铃 横梁翻盖 报套',[['bkfMarket-1','有人在旧书市找图样'],['pedBag','起因是湿了一只鞋'],['pedRide','上街送三份晚报']]);
 apron(A,'2023-08-17 14:30','纸花是你从吊扇上摘的？怎么比我前灯还圆。');
 apron(E,'2023-08-17 14:42','把袖珍广告剪成两半，卷回来。你要不要干脆在铃旁边插把葱？');
 apron(C,'2023-08-17 15:16','我有。绿皮旧本上画的那个尺寸，剪掉黄尖刚好比铃高一头。');
 apron(B,'2023-08-17 15:45','你们商量好了没？要下雨了，窗台上刚擦干净。');

 const run=entry('pedRide','press','西门跑一趟 · 三份晚报',A,'2023-08-17 16:30',
  '三份卷好了。看门口的东西认地址，停车摇一下铃。慢点骑，我不赶时间。',
  '车圈儿的替班单','送报纸 骑车送报 自行车送报 晚报投递 送抱纸 派报 送报小游戏',[['pedMap','三块五的替班单'],['pedBowl','找碗的留言'],['pedBag','怎么漏的雨']]);
 run(D,'2023-08-17 16:34','你走了以后我才发现，手上还多一份。');
 run(A,'2023-08-17 16:36','给你的。');
 run(D,'2023-08-17 16:37','我卖报的，天天看。');
 run(A,'2023-08-17 16:39','你翻读者版那栏，有人写西门的报亭。头一行“早起那家，总多送我半个烧饼”。');
 // 透过报亭看出去。楼影、招牌和路面的反光用不同的速度离开画面。
 const width=384,height=184,blockW=156;
 const pen='#272039',wine='#573754',cream='#fff3c1',gold='#ffbc62',mist='#a3ebe0';
 const signs=['西门晚报','春江','照相','双鱼','烧饼','旧书'];
 const fronts=[
  ['#a55048','#ffd576','#773545','#f0ac73'],
  ['#655991','#89e8d9','#354775','#89bbb9'],
  ['#bc645d','#fff2ce','#844453','#f7b687'],
  ['#238889','#fcde8a','#35416b','#95c7a6'],
  ['#b24c3f','#ffd689','#853c53','#ffb259'],
  ['#756097','#f8cfae','#52375a','#d38585']
 ];
 const W=()=>window.QCWorld;
 const canvas=(w,h,seed,paint)=>{
  const layer=W().paperCanvas(w,h);
  paint(W().ink(layer.getContext('2d'),seed));
  return layer
 };
 function sky(g,wet){
  const {r,oval,rand,line,p,grad,pick,glow}=g;
  r(0,0,620,140,grad(0,98,...(wet?['#454986','#818cb2','#edacac']:['#7654a0','#f19088','#ffdc86'])));
  glow(395,44,60,'#ffb455b0');oval(395,44,18,18,'#ffedab');
  for(let j=0;j<68;j++){
   const x=rand(624),y=rand(60);
   r(x,y,rand(56)+5,1+rand(3),pick(['#442c682e','#ffd39566','#67518545','#ffbf9e3a']))
  }
  for(let col of ['#975f85','#5e4c7c','#3b365a']){
   for(let x=-5;x<620;){
    const w=13+rand(27),y=(col==='#975f85'?24:col==='#5e4c7c'?50:80)+rand(33);
    r(x,y,w,140-y,col);r(x-1,y,w+2,2,'#3e34573f');
    r(x+3,y-6,9,6,col);line(x+8,y-6,x+8,y-12,col);line(x+4,y-11,x+12,y-11,col);
    p(x+8,y-13,cream);
    for(let j=y+6;j<128;j+=6)for(let i=x+4;i<x+w-2;i+=6)r(i,j,3,3,pick(['#fcc690','#fc9e69','#30225588','#312158a0']));
    x+=w+rand(7)
   }
  }
 }
 function veg(g,x,y,tall=false){
  const {r,line,oval}=g;
  r(x-7,y-3,14,4,pen);r(x-6,y-5,12,5,'#ac5845');r(x-7,y-5,14,1,'#ef9665');
  for(const n of [0,-1,1]){
   const top=y-12-(tall?6:2)+Math.abs(n)*3;
   line(x,y-6,x+n*6,top,'#b5ce6c',2);
   oval(x+n*5,top,4,5,'#295556');oval(x+n*5,top-2,3,3,'#73ae61');r(x+n*5-2,top-4,3,2,'#d0de79')
  }
 }
 function fishSign(g,x,left){
  const {c,r,p,poly,oval,line}=g;c.save();c.translate(x,51);if(left)c.scale(-1,1);
  poly(pen,-15,0,-26,-9,-25,10,-15,3);poly('#ff8259',-15,1,-24,-6,-23,7);
  oval(0,1,18,10,pen);oval(0,0,16,8,cream);oval(-2,1,13,6,'#e65a44');
  poly('#b43448',-10,-4,-5,-9,3,-8,5,-5);r(8,-5,5,9,cream);
  oval(11,-2,2,2,pen);p(12,-3,'#ffffff');
  for(let u=0;u<3;u++)line(u*5-10,-3,u*5-10,2,'#ffac60',2);
  for(const [u,v] of [[21,-1],[25,-5],[24,-10]])oval(u,v,1,1,mist);
  c.restore()
 }
 // 骑手在窗台左下角停下。碗和匙留在帽檐右边，送到后把菜根浸进去。
 function bookBowl(g,x,served=false){
  const {r,oval,line}=g;
  const blue='#2153ac',rim='#416fcb',china='#fffce6';
  r(x-17,108,35,5,pen);r(x-16,108,33,3,'#ce6a4f');r(x-14,109,31,1,cream);
  // 矮圈足、瓷身和青花边。
  r(x-7,105,15,4,pen);r(x-6,106,13,2,rim);
  oval(x,98,15,9,pen);oval(x,98,14,8,china);
  r(x-11,102,23,2,'#9dbedd');r(x-7,104,15,1,blue);
  oval(x,97,16,5,pen);oval(x,97,15,4,blue);
  oval(x,96,14,3,china);oval(x,96,12,2,'#64baba');r(x-9,95,7,1,'#b1ffdb');
  line(x+5,96,x+17,85,pen,4);line(x+6,96,x+18,85,'#ffbd43',2);
  oval(x+18,85,2,2,pen);oval(x+18,85,1,1,gold);
  if(served){
   for(const [a,b] of [[0,84],[-8,87],[5,88]]){
    line(x-2,96,x+a,b,cream,3);
    oval(x+a,b,4,5,'#184d4c');oval(x+a,b-1,3,3,'#64b746');
    line(x+a-1,b+1,x+a+1,b-2,'#c4e963')
   }
  }
  r(x-12,98,24,1,china);r(x-10,99,19,2,rim);
  for(const a of [-6,0,6])r(x+a,99,2,2,china)
 }
 function shop(g,i,x){
  const {p,r,oval,path,glow,line,label,poly,rand,pick,panel}=g;
  const [trim,light,shade,wall]=fronts[i],top=[36,24,29,21,31,24][i];
  r(x-65,top,130,131-top,pen);r(x-63,top+2,126,126-top,wall);
  // 雨棚下的纵深。靠门的暖窗、老木框和一角放下的百叶。
  for(let y=top+3;y<128;y+=6)r(x-62,y,124,1,'#46153931');
  r(x-49,top-5,24,5,pen);r(x-47,top-4,20,3,trim);
  r(x-68,top,136,6,pen);r(x-66,top,132,2,light);
  for(let j=-63;j<65;j+=6)r(x+j,top+2,4,4,shade);
  r(x-62,61,124,66,shade);r(x-57,82,114,47,pen);
  for(let u=-53;u<55;u+=18){
   r(x+u,84,15,37,'#583852');r(x+u,85,15,19,'#f18659');r(x+u,85,15,6,'#ffc262');
   r(x+u,92,15,1,shade);r(x+u+6,86,1,20,'#76434c');
   for(let j=0;j<3;j++){
    const w=rand(3)+2,h=rand(9)+4;
    r(x+u+4*j,110-h,w,h,shade)
   }
  }
  r(x-12,82,30,47,pen);r(x-9,84,23,43,shade);r(x-7,86,19,22,'#d36648');
  for(let u=-7;u<12;u+=5)r(x+u,86,3,21,'#ffbb59');
  for(let y=111;y<125;y+=4)r(x-7,y,19,3,trim);
  r(x+9,107,2,6,cream);
  r(x-60,109,49,18,shade);r(x+18,109,39,18,shade);
  for(const u of [-60,18]){r(x+u,109,40,3,pen);r(x+u,109,40,1,light)}
  for(let u=-59;u<=60;u+=119)panel(x+u-3,78,7,53,trim,light,shade);
  r(x-64,127,128,4,pen);r(x-62,127,124,1,wall);
  r(x-67,129,134,3,wine);r(x-67,129,134,1,'#f09970');
  panel(x-48,36,96,30,shade,light,pen);
  if(i===1||i===3)fishSign(g,x,i===3);
  else if(i===4){
   oval(x-14,50,12,12,pen);oval(x-14,50,10,10,'#ffb33d');
   for(let n=0;n<15;n++)r(x-22+rand(9),44+rand(13),2,1,cream);
   poly(shade,x-13,38,x,38,x,62,x-13,62,x-13,56,x-16,53,x-12,50,x-16,48);
   label('饼',x+14,51,16,cream)
  }else label(signs[i],x,51,16,cream);
  r(x-68,64,136,17,pen);
  for(let j=0;j<15;j++){
   const u=x-66+j*9,col=j%2?light:trim;
   r(u,65,9,16,col);r(u,65,9,2,'#fff2c13d');r(u,75,9,3,'#39213b47');
   oval(u+4,81,4,2,col)
  }
  for(const j of [-50,49]){glow(x+j,88,24,'#ffaf384a');oval(x+j,87,3,4,'#ffe69a')}
  if(i===2||i===5){
   line(x-57,85,x-15,87,pen);
   for(const u of [-54,-41,-28]){
    const w=i===5?9:11,h=i===5?10:13;
    r(x+u,87,w,h,'#b59093');r(x+u,87,w-1,h-1,'#fff6d8');r(x+u+4,85,2,4,'#3e6966')
   }
   if(i===2){panel(x-49,103,29,6,'#bdc4c0',cream,'#6c5a7f');r(x-47,104,25,1,'#5f5f7b')}
   else bookBowl(g,x-17)
  }
  if(i===4)for(const u of [-41,-28,-35]){
   oval(x+u,103-(u===-35?7:0),6,5,'#db8241');r(x+u-3,101-(u===-35?7:0),6,2,'#ffe89d')
  }
  if(i===0)for(let j=0;j<6;j++){
   r(x-51+j%2*3,105-j*3,28,3,'#b69085');r(x-51+j%2*3,105-j*3,28,2,cream)
  }
  if(i===1||i===3)for(const u of [-52,-35]){
   line(x+u,84,x+u,91,wine);
   oval(x+u,97,6,9,'#cd392e');r(x+u-4,92,2,10,'#fe9162');
   r(x+u-3,88,6,2,pen);r(x+u-2,106,4,2,gold)
  }
  // 对应每一份的报箱，送到后伸出一张报纸。
  panel(x+25,97,25,25,'#517379','#acd1af','#3b495f');r(x+28,101,19,4,pen);r(x+35,111,5,4,gold);
  veg(g,x-57,132,true);
  line(x+67,129,x+67,29,pen,3);line(x+69,129,x+69,29,'#b4795d');
  r(x+65,25,9,15,pen);r(x+66,26,6,11,cream);
  glow(x+68,32,25,'#ffd47669');
  for(let j=0;j<blockW;j++){
   const y=13+Math.sin(j/blockW*Math.PI)*13;
   p(x-88+j,y,pen);p(x-88+j,y+5,pen);if(j%21===8){line(x-88+j,y,x-88+j,y+9,wine);r(x-89+j,y+8,3,3,pick([cream,mist,gold]))}
  }
 }
 function street(g,wet){
  const {r,p,oval,grad,rand,pick,line}=g;
  r(0,121,1200,63,grad(121,63,'#7d5b76','#50396a','#2c294c'));
  for(let i=0;i<6;i++){
   const x=192+blockW*i;
   shop(g,i,x);
   for(let j=0;j<90;j++){
    const u=x-61+rand(113),y=133+rand(50);
    r(u,y,3+rand(18),1,pick(['#f7a36660','#f4726645',fronts[i][0]+'65','#b8cffa29']))
   }
   for(let y=133;y<183;y+=2)r(x+60+rand(7),y,rand(10)+3,1,'#ffc8786e')
  }
  for(let x=0;x<1200;x+=21){
   r(x,137,20,3,'#483252');r(x,136,20,1,'#e09f8f');r(x,138,20,1,'#281c39');
   if(x%3===0)r(x,176,12,1,'#fff1ba96')
  }
  for(const x of [74,1076]){
   // 老榕树与靠巷口的长椅。路口留出一缝，能看见车子骑过来的方向。
   oval(x,134,49,3,'#22203a7a');r(x-4,70,8,65,pen);r(x+1,70,3,60,'#7c4654');
   for(const [u,v,w] of [[-29,78,22],[17,77,24],[0,51,28],[-24,54,21],[23,55,20]]){
    line(x,105,x+u,v,pen,4);line(x+1,105,x+u,v,wine,2);
    for(let j=0;j<260;j++){
     const a=rand(628)/100,d=Math.sqrt(rand(99)/100)*w,f=Math.sin(a)*d,k=x+u+Math.cos(a)*d,y=v+f*.74;
     const tint=f<-10?pick(['#70a074','#89835d','#539172']):f<2?pick(['#416360','#355769','#355a55']):pick(['#282c4a','#25374f']);
     r(k,y,rand(5)+2,2,tint);r(k+1,y-1,3,4,tint);if(j%7===0)p(k+1,y-2,'#ffd27f')
    }
   }
   for(let u=-27;u<28;u+=54)r(x+u,116,4,19,pen);
   for(let y=115;y<125;y+=6){r(x-34,y,68,6,pen);r(x-33,y+1,66,3,'#aa5a43');r(x-33,y+1,66,1,gold)}
   r(x-35,128,71,4,pen);r(x-35,127,71,2,'#e38c59');veg(g,x+43,134,true)
  }
 }
 function bike(g,s,turn,dir,lean){
  const {r,line,poly,p,oval,c}=g;
  c.save();c.translate(141,160);c.scale(dir,1);
  const maroon='#53253c',tire='#211832',green='#56cbbb',skin='#ffb573',cap='#e44247';
  const crank=turn*.086,hips=[-10,-29+Math.round(Math.sin(crank*2))];
  const spoke=(x,y,u,v,col,n=2)=>line(x,y,u,v,col,n);
  function leg(a,col){
   const ankle=[Math.round(3+6*Math.cos(a)),Math.round(-1+6*Math.sin(a))];
   const bend=[Math.round(4+4*Math.cos(a)),Math.round((ankle[1]-32)/2-3*Math.cos(a))];
   for(const [u,v] of [[hips,bend],[bend,ankle]]){
    line(u[0]-2,u[1]-2,v[0]-2,v[1]-2,tire,6);line(u[0]-1,u[1]-1,v[0]-1,v[1]-1,col,4)
   }
   r(ankle[0]-3,ankle[1]-1,9,4,tire);r(ankle[0]-2,ankle[1]-1,7,2,cream)
  }
  oval(0,13,43,3,'#24193199');
  for(const x of [-23,23]){
   oval(x,0,14,14,tire);oval(x,0,12,12,'#c1ae96');oval(x,0,11,11,'#584463');
   for(let j=0;j<10;j++){
    const a=j*Math.PI/5+turn/14;
    line(x,0,x+11*Math.cos(a),11*Math.sin(a),'#92768b')
   }
   oval(x,0,3,3,tire);p(x,0,cream)
  }
  leg(crank+Math.PI,'#333753');
  for(const [x,y,a,h] of [[-23,0,-9,-24],[-23,0,3,-1],[-9,-24,3,-1],[-10,-22,14,-20],[3,-1,14,-20],[10,-28,23,0]]){
   line(x-1,y-1,a-1,h-1,tire,4);line(x,y,a,h,green,2)
  }
  r(-37,-19,19,3,tire);r(-34,-25,15,6,maroon);r(-33,-24,13,3,gold);
  r(-16,-27,13,4,tire);r(-14,-27,10,1,'#bc6b55');
  oval(3,-1,4,4,tire);oval(3,-1,2,2,gold);
  r(10,-31,12,3,pen);r(18,-32,4,3,green);
  poly(tire,20,-25,37,-25,34,-9,22,-9);
  poly('#b57d4c',21,-24,36,-24,33,-11,23,-11);
  if(s.given<3)for(let j=0;j<3-s.given;j++){
   r(22+j*4,-29-j%2*4,5,11,'#a57056');r(23+j*4,-29-j%2*4,3,10,cream)
  }
  r(21,-20,15,9,'#357171');r(22,-19,13,6,'#529485');r(26,-17,5,2,cream);
  if(s.cover){
   r(19,-27,19,11,pen);r(20,-26,17,8,'#197876');r(20,-26,17,2,'#baebbc');r(27,-20,3,4,gold)
  }
  leg(crank,'#515087');
  // 一边握把，一边在收报人跟前抬起右手。
  c.save();c.translate(0,hips[1]+29);
  poly(pen,-16,-27,-10,-47,1,-48,6,-35,-5,-24);
  poly('#e78b38',-14,-28,-9,-46,0,-46,4,-36,-6,-27);
  poly('#ffd366',-12,-34,-8,-45,-3,-45,-5,-34);
  line(-10,-43,-3,-32,'#94483e',2);
  r(-17,-41,7,12,maroon);r(-16,-40,5,7,'#a84e49');
  r(-6,-58,14,14,pen);r(-3,-55,10,10,skin);r(7,-51,2,3,skin);
  r(-6,-55,5,8,pen);r(-3,-52,3,3,skin);r(-4,-46,5,3,skin);
  p(5,-52,pen);p(6,-48,maroon);p(4,-49,'#f36d56');
  r(-7,-59,15,5,pen);r(-5,-61,11,2,pen);r(-6,-58,13,4,cap);
  r(-5,-60,10,3,cap);r(-4,-59,7,1,'#ff9d56');r(-4,-55,16,2,pen);
  for(const [x,y,u,v,col] of [[-2,-42,5,-34,gold],[5,-34,lean?24:13,lean?-40:-30,skin]]){
   line(x-1,y-1,u-1,v-1,pen,5);spoke(x,y,u,v,col,3)
  }
  c.restore();
  if(s.gift!==-1)ornament(g,17,-34,s.gift);
  c.restore()
 }
 function ornament(g,x,y,n){
  if(n===1){
   for(const u of [-3,0,3]){
    g.line(x,y,x+u,y-8+u%2,'#4b9e64',2);g.p(x+u,y-8+u%2,'#e7ffa3')
   }
   g.r(x-2,y-3,7,2,cream)
  }else{
   for(const [u,v] of [[-3,0],[3,0],[0,-3],[0,3]])g.oval(x+u,y+v,2,2,'#fa6262');
   g.oval(x,y,2,2,'#ffe67f')
  }
 }
 let painted,frame=0;
 function ride(c,s,from=s.pos,to=s.pos,phase=1,ring=false){
  const wet=s.given>0&&s.given<3;
  const g=W().ink(c.getContext('2d'),48);
  if(!painted)painted={
   sky:[false,true].map(v=>canvas(620,140,410,d=>sky(d,v))),
   road:canvas(1200,height,16,d=>street(d))
  };
  const x=Math.round((from+(to-from)*phase)*blockW),{r,line,oval,p,rand}=g;
  g.c.drawImage(painted.sky[+wet],-Math.round(x*.23),0);g.c.drawImage(painted.road,-x,0);
  for(let i=0;i<s.given;i++){
   const u=192+targets[i]*blockW-x;
   if(u< -80||u>470)continue;
   const v=ring&&i===s.given-1?phase:1;
   g.glow(u+37,99,31,'#faff8e5c');
   if(v<1){
    const a=172+(u+29-172)*v,b=121-24*v-26*Math.sin(Math.PI*v);
    r(a-1,b-1,18,10,pen);r(a,b,16,8,cream);r(a,b+1,15,1,wine);r(a+8,b,1,8,wine)
   }else{
    r(u+30,95,14,9,pen);r(u+31,95,12,8,cream);r(u+32,96,9,1,'#cd694c');r(u+35,99,7,1,'#685361');
    line(u+50,99,u+53,102,cream,2);line(u+53,102,u+60,93,cream,2);
    if(i===2)bookBowl(g,u-17,true)
   }
  }
  bike(g,s,x,from>to&&phase<1?-1:1,ring&&phase<.7);
  if(wet){
   r(0,0,width,height,'#1f448422');
   for(let i=0;i<105;i++){
    const u=(rand(width)+width-x%width)%width,y=(rand(height)+Math.floor(phase*115))%height;
    line(u,y,u-2,y+4,i%3?'#c1d9f06b':'#f4ededab');
    if(i%6===0)r(u,146+i%34,4,1,'#b6e4ff98')
   }
  }
  if(s.given===3){
   for(let i=0;i<20;i++)p(rand(width),rand(36),cream);
   g.glow(58,42,102,'#ff904352');g.glow(362,66,77,'#ffce7340')
  }
 }
 function stop(){
  if(frame)cancelAnimationFrame(frame);frame=0;painted=null
 }
 function show(c,s,from,ring=false){
  if(frame)cancelAnimationFrame(frame);frame=0;
  if((from===s.pos&&!ring)||S.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches)return ride(c,s);
  const start=performance.now();
  function run(now){
   frame=0;
   if(!c.isConnected)return;
   const v=document.hidden||S.hidden||S.quiet||dlg.open?1:Math.max(0,Math.min(1,(now-start)/(ring?520:650)));
   ride(c,s,from,s.pos,v*v*(3-2*v),ring);
   if(v<1)frame=requestAnimationFrame(run)
  }
  run(start)
 }

 const targets=[3,2,5];
 const sceneNames=['报亭','右游的鱼','冲印店','左游的鱼','烧饼铺','旧书窗'];
 const alt=[
  '靠着一捆湿报纸，右手边有条向右游的鱼。',
  '鱼头向右。左边是报亭，右边晾着白纸。',
  '两条鱼夹着晒相纸的窗子，窗台放着方盘。右边的鱼头向左。',
  '鱼头向左。左边晾着白纸，右边是半个烧饼。',
  '半个烧饼。左边是鱼，右边晾着白纸。',
  '晾着白书衣的窗台上有只蓝边圆碗，勺柄朝右，左邻是半个烧饼。'
 ];
 const jobs=['找向左游的鱼。','找晾白纸的窗，右邻是条鱼。','最后一份有棵菜，找摆圆碗的窗。'];
 const mistakes=['「我的留在亭里了。往右骑！」','「我家鱼嘴向右，你再瞧瞧。」','「这个是洗相片的方盘。另一户在烧饼铺旁。」','「看见了，我那条鱼嘴巴朝左。」','「刚出炉的烧饼。左边卖鱼，右边晾书。」','「我家晾的是书衣。冲印店在两条鱼中间。」'];
 const note=['「这份是干的！」刚落雨，把翻盖扣好。','「相片收进来啦。你那棵小白菜呢？」','「勺子这回没丢。挑一样挂在车把上吧。」'];
 const read=()=>S.tasks.ped||{pos:0,given:0,cover:false,gift:-1};
 const done=s=>s.gift>=0;
 const choice=['纸做的风信子','两根新葱'];
 Q.goodPedal=s=>Number.isInteger(s.pos)&&s.pos>=0&&s.pos<=5&&[0,1,2,3].includes(s.given)&&
  typeof s.cover==='boolean'&&[-1,0,1].includes(s.gift)&&
  (!s.cover||s.given>=1)&&(s.cover||s.given===0||s.given===1&&s.pos===3)&&
  (s.given===3?s.pos===5:!done(s));
 const picture=(s,extra='')=>`<canvas data-ped="${extra}" width="384" height="184" role="img" aria-label="西门，${alt[s.pos]}${done(s)?'车把上系着'+choice[s.gift]+'。':''}"></canvas>`;
 const sealed=s=>s.given===1&&!s.cover;
 const book=()=>S.tasks.bkf?.step>0;
 function line(s){
  if(done(s))return '西门晚报亭那辆车上，已经挂好你挑的'+choice[s.gift]+'。';
  if(sealed(s)||s.given===3)return note[s.given-1];
  if(s.pos===0)return book()?'你换来的第十八页，缝成了车把上的翻盖。':'车圈儿借来个旧书套，给报袋添了翻盖。';
  return '按铃送到这一户，不合适还能再找。'
 }
 function controls(s){
  if(done(s))return `<div class="ped-thanks">${a('bkfRain-2','看窗台上的菜')}${a('bkfWheel-6','车圈儿的回话')}${a('den','带走纪念照')}</div>`;
  if(s.given===3)return `<div class="ped-bell">${b('pedGift',choice[0],0,'ped-control')}${b('pedGift',choice[1],1,'ped-control')}</div>`;
  const move=dir=>{
   const right=dir===1,disabled=s.pos===(right?5:0);
   return `<button type="button" class="ped-control" data-act="pedMove" data-val="${dir}" aria-label="向${right?'右':'左'}骑" ${disabled?'disabled':''}>${right?'<span class="ped-move-text">往右 </span>→':'←<span class="ped-move-text"> 往左</span>'}</button>`
  };
  return `<div class="ped-order">${move(-1)}
   ${sealed(s)?b('pedSeal','扣翻盖','','ped-control ped-send'):b('pedRing','按铃送报','','ped-control ped-send')}
   ${move(1)}</div>`
 }
 function hud(s){
  const title=s.given<3?jobs[s.given]:done(s)?'收车了，雨也停了。':'给车把添个记号';
  return `<div class="ped-title"><b>${title}</b><span aria-label="送到 ${s.given} 份，共 3 份">${s.given} / 3</span></div>
   ${picture(s)}<div class="ped-pips" aria-hidden="true">${signs.map((v,i)=>`<i class="${s.pos===i?'here ':''}${targets.slice(0,s.given).includes(i)?'delivered':''}"></i>`).join('')}</div>
   ${controls(s)}<div class="ped-line" role="status">${esc(line(s))}</div>`
 }

 function block(r){
  if(S.guest)return r.id==='pedRide'?'<p>送报车停在西门。回校对席后能借它跑一趟。</p>':'';
  if(r.id==='pedRide')return `<section class="ped" aria-label="西门送报车">${hud(read())}</section>`;
  if(!['bkfRain-2','bkfWheel-6'].includes(r.id)||!done(read()))return '';
  const bowl=r.id==='bkfRain-2',s=read();
  const msg=bowl?'页脚注　上回你说“先把它泡里头”，我找了一只碗，摆了四年。今天这棵刚好塞得下。':
   '车圈儿　干的！我把一张废票放在袋底试过，连铅笔字都没花。'+(s.gift?'早市有人追着我跑了半条街，问我葱怎么卖。':'那朵风信子一打铃就点头，我从巷口点到报亭。');
  return `<aside class="ped-reply">${picture(bowl?s:{...s,pos:0},bowl?'bowl':'stand')}<p>${msg}</p>${a('pedRide','回送报车')}</aside>`
 }
 function hydrate(el){
  if(S.guest)return;
  for(const c of el.querySelectorAll('canvas[data-ped]')){
   const s=read();ride(c,c.dataset.ped==='stand'?{...s,pos:0}:s)
  }
  const root=el.querySelector('.ped');
  if(root)root.onkeydown=e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||!['ArrowRight','ArrowLeft'].includes(e.key))return;
   const next=root.querySelector(`[data-act=pedMove][data-val="${e.key==='ArrowLeft'?-1:1}"]`);
   if(next){e.preventDefault();if(!e.repeat)next.click()}
  }
 }
 function action(key,val,btn){
  if(!['pedMove','pedRing','pedSeal','pedGift'].includes(key))return false;
  const root=btn.closest('.ped');
  if(!root||here().id!=='pedRide'||S.guest)return true;
  const s=read(),from=s.pos,n=+val,info=root.querySelector('.ped-line');
  let msg='',focus='[data-act='+key+'][data-val="'+val+'"]',ring=false;
  if(key==='pedMove'&&s.given<3&&Math.abs(n)===1){
   if(sealed(s)){
    info.textContent='雨下大啦。扣好翻盖再出发，报纸才不会湿。';
    focusChoice(root.querySelector('[data-act=pedSeal]'));return true
   }
   if(from+n<0||from+n>5)return true;
   s.pos+=n;
   if(s.pos===0||s.pos===5)focus='[data-act=pedRing]'
  }else if(key==='pedSeal'&&sealed(s)){
   s.cover=true;msg=book()?'照你换来的图样系紧了，水直接滚下去。':'看，水从书套上滚下去了。';focus='[data-act=pedRing]';Q.audio?.snip?.()
  }else if(key==='pedRing'&&!sealed(s)&&s.given<3){
   Q.audio?.cycle?.(2);
   if(s.pos!==targets[s.given]){
    info.textContent=targets.slice(0,s.given).includes(s.pos)?'「这份已经收到了，铃倒是可以多听一声。」':mistakes[s.pos];
    return true
   }
   msg=note[s.given++];ring=true;
   focus=s.given===1?'[data-act=pedSeal]':s.given===3?'[data-act=pedGift]':'[data-act=pedRing]'
  }else if(key==='pedGift'&&s.given===3&&!done(s)&&[0,1].includes(n)){
   s.gift=n;focus='.ped-thanks [data-go]';Q.audio?.cycle?.(3)
  }else return true;
  S.tasks.ped=s;root.innerHTML=hud(s);
  if(msg)root.querySelector('.ped-line').textContent=msg;
  show(root.querySelector('canvas'),s,from,ring);
  focusChoice(root.querySelector(focus));
  if(root.offsetHeight+8<paper.clientHeight)root.scrollIntoView({block:'nearest'});
  persist();return true
 }
 Q.pedalPrint=()=>{
  if(S.guest||!done(read()))return;
  const c=W().paperCanvas(width,height);
  const previous=painted;ride(c,read());painted=previous;return c
 };
 Q.modules.push({block,hydrate,action,leave:stop})
})();
