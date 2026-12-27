// 半层平台。镜中拍的是今年的人，不给当年的底片添上一个后来才看见的身影。
(()=>{
 'use strict';
 const D='茶缸盖',G='小茶匙',T='铜哨子',P='花纸绳',L='线疙瘩',H='照相丁';
 function post(id,site,title,who,at,text,board,tags,links){
  Q.page(id,site,title,who,at,text,{board,tags,links});
  return (name,time,line,to=[])=>Q.reply(id,name,time,line,to)
 }
 for(const [id,to,label] of [
  ['pgrSeat-6','rflBack','再给门后面的人留个位置'],
  ['movSteps-1','rflCord','长挂绳借两寸，拍一张两人照'],
  ['pgrCups-8','rflOrange','那两只缸子今年又上镜了']
 ])(Q.more[id]??=[]).push([to,label]);
 Q.echoPlace(D,t=>t.rfl?.printed>=0,'pgrSeat-6','茶缸盖收到了自己的这半边');
 Q.echoPlace(G,t=>t.rfl?.printed>=0,'movSteps-1','小茶匙把另一张别在了镜绳上');

 const test=post('rflSelf','pic','两个人出门，洗出来只有一个人',T,'2012-11-03 12:15',
  '本来想给丁叔拍张半身照。店门那扇镜子正对街，我往前挪一寸，丁叔往后挪一寸，后来就剩一件晾着的衣服。丁叔呢？',
  '第一次端相机','反光 玻璃 橱窗 借镜拍照',[['rflBack','背后也站着一个人'],['rflFrame','让我试一次']]);
 test(H,'2012-11-03 12:26','你拍的那件就是我的。怕你退到路上去，我伸手拉你了。');
 test(T,'2012-11-03 12:41','怪不得左边肩膀上有个小黑点。回头重照一张。');
 test(P,'2012-11-03 12:44','店门口请人扶一下玻璃，稍微转一点。楼道那面梳头镜天天这么借楼下的光。');
 test(H,'2012-11-04 07:17','试了。掌机的先别走。你一挪，后面的人也跟着动。');

 const back=post('rflBack','pic','给夜校那张相片洗个背面',G,'2013-04-25 20:06',
  '爸把照片翻过来，指着相纸厂那几个浅灰字说，你看，这儿正好能容得下我。他还拿两只杯子在桌子上比给我看。',
  '老相册','开水房 夜校谢幕 父女同框 倒影 旧照片背面',[['pgrSeat-6','我爸自己提的'],['rflSelf','铜哨子的试拍'],['rflFrame','来替我们补拍']]);
 back(T,'2013-04-25 20:17','下回你坐台前，我拿个小镜子，冲着门边。');
 back(G,'2013-04-25 20:21','你上回还把丁叔照成一件长袖衫了。');
 back(D,'2013-04-25 20:35','长袖也好。开水缸跟前有块圆圆的烫痕，拍得到就是我。');
 back(H,'2013-04-25 20:51','那卷洗完退给你们了。背面留着写个日子，等想好姿势来补一张。');
 back(D,'2013-04-26 05:50','她想得慢，我先练着。');

 const orange=post('rflOrange','room','我要是把耳朵对着你，哪一个是左边',D,'2017-07-06 21:20',
  '两只橘子杯，女儿一只我一只。机房的镜头里，抬左手，它也抬左手。打印出来它就改主意了。能不能都端在中间？',
  '视频试机','相机 镜像 橘子搪瓷杯 摄像头',[['pgrCups-8','有颗小水珠的那一只'],['rflCord','后来拿真镜子试了'],['rflFrame','看我们今年摆的姿势']]);
 orange(G,'2017-07-06 21:28','爸，您把杯耳捏住，别挡了上头的橘子。');
 orange(T,'2017-07-06 21:35','先举杯子，再把俩人挪到杯子后头。');
 orange(D,'2017-07-06 21:39','小孩举半天了。先放下吧。');
 orange(G,'2017-07-06 21:43','我都上班啦。您那把扫帚能先从屏幕里挪出去吗？');
 orange(D,'2017-07-06 21:46','你看我这边，有把扫帚好知道朝哪儿挪。');

 const cord=post('rflCord','radio','半层平台借个能站稳的，扶下镜子',P,'2023-08-17 10:08',
  '镜子给楼下小姑娘留着。刚巧有人想拿它照到拐角背后那个人，挂绳能放长一点。十分钟就好，别把梳子带走。',
  '听众来电','旧楼镜子 借挂绳 楼梯转角 补拍合影',[['movSteps-1','昨晚答应编长一点'],['rflBack','镜子另一头要站谁'],['rflFrame','把镜头借给我']]);
 cord(L,'2023-08-17 10:13','挂绳两头我留了活扣，转就行。');
 cord(T,'2023-08-17 10:18','已经在这儿站稳了。谁把一把塑料小梳子插我口袋里了？');
 cord(G,'2023-08-17 10:23','你替她拿一会儿。她正领我爸在拐弯那头走，走一步，问一句，照着了没。');
 cord(P,'2023-08-17 10:40','我找了个纸箱子，给她垫脚。');
 cord(D,'2023-08-17 10:46','适才说错了。站箱子上的是我。');

 const frame=post('rflFrame','pic','镜中父女 · 补拍一张合影',G,'2023-08-17 10:58',
  '我站窗边，爸爸站拐角后面。看取景框里的两道白角，先把我摆正，再转镜子找他。',
  '半层平台','镜子合照 镜中父女 父女合映 父女合影 补拍合照 镜中合影 谢幕照',[['rflBack','当年的照片翻到背面'],['rflOrange','一对橘子杯'],['rflCord','借来的长绳']]);
 frame(T,'2023-08-17 11:02','我只扶着一个边。要是哪张多出一只手，记得也给我洗一张。');
 frame(H,'2023-08-17 11:05','不用省底片。先拍，等下挑喜欢的。');
 frame(D,'2023-08-17 11:12','我没敢笑。我一笑，她先笑了，手一抖，橘子全朝下。');
 frame(G,'2023-08-17 11:16','给镜子留一张，另一张带回家，夹在旧相片背后。');
 const ink='#261f3f',wine='#71405a',honey='#ffc368',paperWhite='#fff3d2',turq='#72e1d7';
 const poses=['举杯','碰一碰','笑一个'];
 const read=()=>S.tasks.rfl||{pan:-2,turn:2,pose:0,shots:0,pick:-1,printed:-1};
 const good=n=>Number.isInteger(n)&&n>=-3&&n<=3;
 const ready=s=>s.pan===0&&s.turn===0;
 const chosen=(s,i)=>[0,1,2].includes(i)&&!!(s.shots&1<<i);
 Q.goodReflection=s=>good(s.pan)&&good(s.turn)&&[0,1,2].includes(s.pose)&&Number.isInteger(s.shots)&&s.shots>=0&&s.shots<8&&
  (s.pick===-1||ready(s)&&chosen(s,s.pick))&&(s.printed===-1||s.printed===s.pick&&chosen(s,s.printed));
 const tip=s=>s.pan?'移动相机，让小茶匙对准左框。':s.turn?'转镜子，把爸爸放进右框。':'两个人都在镜头里了。';
 function set(g,pan){
  const {r,p,oval,c,grad,glow,line,poly,rand,pick}=g;
  // 檐外晒的床单，远岸渡船和栏杆分别以自己的速度移动。
  r(0,0,360,182,grad(0,108,'#3886be','#8acadd','#f9e4b5'));
  for(let i=0;i<46;i++){
   const x=rand(384)-15-pan*2,y=14+rand(48);
   oval(x,y,6+rand(28),1+rand(3),'#fff4da58')
  }
  for(let j=0;j<2;j++)for(let x=-24-pan*(j+2);x<360;x+=6+rand(12)){
   const h=rand(28)+6-j*5,k=j?'#73728a':'#92a8ad';
   r(x,90-h,15,h,k);r(x-1,89-h,16,2,'#c29983');
   if(!rand(3)){line(x+7,90-h,x+7,71-h,k);line(x+3,77-h,x+10,77-h,k)}
   for(let y=93-h;y<86;y+=6)for(let i=0;i<3;i++)r(x+i*4+2,y,2,3,pick(['#566883','#eeaa83','#fbd699']))
  }
  r(0,90,360,55,grad(90,45,'#e9e5b6','#6aa8b4','#5e849c'));
  for(let i=0;i<95;i++)r(rand(365)-pan*4,90+rand(37),rand(17),1,pick(['#b3ece3','#ecebb0','#798eaa']));
  for(let x=38-pan*7;x<420;x+=144){
   poly('#27324f',x,103,x+41,103,x+36,108,x+4,108);r(x+7,99,26,4,paperWhite);r(x+14,95,13,5,'#bb5050');
   r(x+14,97,6,2,wine);r(x+1,108,38,2,'#fff8dba0')
  }
  r(0,127,360,56,'#42536a');r(0,124,360,5,'#f39a64');
  for(let x=-62-pan*13;x<415;x+=62){
   r(x,120,10,68,ink);r(x,122,7,64,wine);r(x,126,2,32,'#b5554a')
  }
  r(0,115,360,6,ink);r(0,115,360,2,'#ffc97e');
  const dx=-pan*16;
  r(dx+186,0,227,182,'#c1795f');r(dx+174,0,18,182,'#7a4351');r(dx+174,0,4,182,honey);
  for(let i=0;i<25;i++){r(200+dx,4+8*i,180,1,'#81414b77');r(201+dx,5+8*i,180,1,'#fcb57855')}
  for(let x=31-pan*12;x<400;x+=122){
   r(x,0,9,118,ink);r(x+1,0,6,115,'#8a534e');r(x+1,0,2,115,'#f3bd75')
  }
  for(let i=0;i<193;i++){
   const y=16+12*Math.sin(i*Math.PI/180),x=i+dx;
   p(x,y,ink);if(i%31===7){r(x,y-3,3,9,'#513348');r(x+1,y-2,1,6,honey)}
  }
  poly('#faf1d3',6+dx,18,60+dx,26,56+dx,59,8+dx,53);
  for(let x=14;x<56;x+=9)line(x+dx,21,x+dx-2,53,'#99c3c677',3);
  glow(41,36,91,'#ffe19686');glow(330,39,60,'#ffc87a55')
 }
 function enamel(g,x,y,drop){
  const {r,oval,line,p}=g;
  oval(x-14,y+9,8,8,ink);oval(x-14,y+9,6,6,paperWhite);oval(x-14,y+9,4,4,wine);
  r(x-15,y,30,26,ink);r(x-13,y+1,26,23,'#d4dcd6');r(x-10,y+2,22,20,paperWhite);
  r(x-16,y-1,32,5,'#253363');r(x-15,y,30,2,'#5f91c0');
  r(x-11,y+6,2,13,'#ffffff');r(x-10,y+23,21,1,'#a6b6c6');
  oval(x+1,y+15,7,6,'#d86736');oval(x+2,y+14,6,5,'#ff983c');
  line(x,y+8,x+4,y+5,'#488256',2);line(x+1,y+9,x-3,y+6,'#266455');
  if(drop){r(x+4,y+11,2,2,'#fff6a3');p(x+5,y+13,'#78bbba')}
 }
 function figure(g,x,y,father,pose){
  const {r,p,oval,c,path,line,poly,glow,rand}=g;
  // 两人各自在原地把杯子举到镜边。姿势按在成片中看到的方向画。
  c.save();c.translate(x,y);if(father)c.scale(-1,1);
  const dark=father?'#4b3642':'#30233d',skin=father?'#eca271':'#ffbf83',lit=father?'#ffbe81':'#ffd49a';
  const low=father?'#b35e49':'#de785c',coat=father?'#90443f':'#327773',edge=father?'#d96c4b':'#60b0a0',shade=father?'#62314b':'#2b405c';
  const smile=pose===2,high=pose===1;
  if(!father){
   oval(-18,22,17,24,ink);oval(-19,29,12,17,dark);
   oval(-25,45,9,13,ink);oval(-26,57,7,10,ink);
   r(-33,34,14,4,'#f27d53');r(-30,62,10,3,'#ec774f')
  }
  poly(ink,-16,25,-37,32,-45,45,-51,102,42,102,39,49,31,33,13,25);
  poly(coat,-16,27,-35,34,-43,47,-49,103,40,103,37,49,30,35,13,27);
  poly(edge,-8,27,18,29,30,37,32,50,-19,52,-36,36);
  poly(shade,-39,41,-25,71,-28,98,-47,97);
  poly(shade,23,42,18,92,33,92,34,60);
  if(father){
   for(let j=0;j<10;j++)r(-38,39+j*8,71,1,'#ffc45e6b');
   for(let j=0;j<8;j++)r(-34+j*9,36,2,60,'#431e305b');
   for(const u of [-22,20])r(u,32,7,48,'#2d3951');
   r(-24,59,55,45,'#384357');r(-24,60,55,2,'#788d8b');
   r(-18,71,24,17,'#304053');r(-18,71,24,2,'#708c99');r(-12,66,3,8,honey);
  }else{
   poly('#fff0bd',-18,30,-12,28,3,43,14,27,24,33,10,52,3,45,-4,52);
   r(1,45,2,55,'#a6d8b5');for(let j=0;j<4;j++)oval(5,52+j*11,1,1,paperWhite);
   for(const [a,b] of [[-31,39],[-20,49],[-27,75],[-11,72],[15,48],[21,41],[-37,63]]){
    r(a-2,b,5,1,'#efc575');r(a,b-2,1,5,paperWhite)
   }
  }
  r(-11,17,24,17,ink);r(-9,17,20,18,low);r(-6,27,15,8,skin);
  poly(lit,-8,32,12,31,4,41);
  // 发际、耳廓与朝窗一面暖光。
  c.save();if(smile)c.translate(0,3);
  oval(-1,-3,27,30,ink);
  oval(2,0,23,25,low);oval(4,-1,21,25,skin);oval(8,-3,17,22,lit);
  r(7,19,10,4,skin);
  oval(-19,5,6,7,dark);oval(-18,5,5,6,skin);r(-20,3,4,4,low);r(-18,6,2,3,low);
  poly(dark,-25,-2,-29,-17,-23,-29,-13,-36,4,-37,19,-32,27,-22,25,-10,15,-16,1,-13,-10,-10,-15,6,-18,-2);
  if(father){
   poly('#66525a',-25,-4,-25,-20,-12,-31,0,-34,18,-29,24,-23,10,-27,-3,-24,-14,-14,-18,1);
   poly('#9c8482',-25,-9,-18,-22,-9,-24,-15,-11,-19,0,-20,-7);
   for(let i=0;i<5;i++)line(-10+i*5,-28-i%3,0+i*5,-32+i,'#b49b84');
   path('#cd7a58',-1,-10,7,-11,16,-10);line(5,-7,14,-8,low);
  }else{
   oval(-18,-27,13,10,ink);oval(-26,-22,9,11,ink);
   poly(dark,-31,-18,-17,-34,8,-33,25,-22,26,-13,22,-17,16,-11,12,-17,2,-10,-6,-11,-14,5,-15,18,-22,23,-18,7,-21,-5);
   poly('#53334f',-29,-20,-18,-31,0,-33,13,-29,-3,-27,-19,-23);
   line(-21,-26,-12,-30,'#ac655f',2);line(-26,-15,-15,-19,honey,2);
   oval(-24,-14,3,3,'#ef8b57');p(-24,-15,paperWhite);oval(-20,12,2,2,honey)
  }
  for(const a of [-4,16]){
   line(a-5,-5,a-1,-7,dark,2);line(a-1,-7,a+5,-6,dark);
   if(smile){
    line(a-4,4,a,1,ink,2);line(a,1,a+4,4,ink,2)
   }else{
    r(a-4,1,9,2,ink);r(a-2,1,5,5,dark);p(a,2,paperWhite);r(a-1,5,3,1,'#9f5350')
   }
   r(a-5,9,8,2,father?'#dc8964':'#f2976c');
   if(father){
    path('#423044',a-8,-2,a+8,-2,a+7,6,a+5,9,a-3,9,a-7,6,a-8,-2);
    r(a-8,-3,16,2,'#5b3240');line(a-6,2,a-3,-1,'#fff2cb')
   }
  }
  if(father){r(4,0,5,2,dark);r(-18,0,7,2,dark);r(-13,10,5,1,low);r(14,11,6,1,low)}
  path(low,9,3,9,5,12,7,10,8,7,8);
  if(smile){r(1,13,13,4,wine);r(3,17,9,2,wine);r(2,13,11,2,paperWhite);r(5,17,6,1,'#ea8371')}
  else path('#914343',2,13,5,15,11,15,14,13);
  if(father){
   r(0,11,8,2,'#a76958');r(10,11,6,2,'#a76958');
   for(let j=0;j<6;j++)p(-4+j*3,20+j%2,wine)
  }
  c.restore();
  const u=high?49:34,v=high?32:54;
  // 杯耳外侧握拳，袖口遮住手腕。
  const cuff=father?'#bd684d':'#9dc994';
  poly(ink,28,35,39,43,44,62,40,79,24,74,22,55);
  poly(coat,29,37,37,45,42,61,39,74,26,70,24,54);
  poly(cuff,23,60,42,65,42,70,23,65);
  poly(ink,22,68,44,68,42,81,36,88,28,88,21,82);
  oval(32,78,9,8,low);
  const hx=u-20,hy=v+14;
  poly(ink,hx-7,hy-1,hx+6,hy-4,42,75,39,85,32,89,24,86);
  poly(skin,hx-5,hy+1,hx+5,hy-2,40,75,37,84,32,86,26,84);
  line(hx+4,hy+3,37,76,lit,2);
  path(low,hx-4,hy+6,hx+2,hy+3,hx+6,hy+4);
  path(low,27,81,31,84,35,83);
  poly(ink,-36,43,-26,57,-28,85,-47,89);
  poly(edge,-36,46,-28,58,-30,84,-45,85);
  poly(cuff,-44,77,-29,75,-29,83,-46,86);
  if(!smile){poly(ink,-45,86,-27,83,-27,100,-46,100);poly(skin,-43,87,-30,85,-30,99,-44,100)}
  if(smile){
   poly(ink,-49,28,-33,28,-27,75,-46,78);poly(skin,-47,29,-35,30,-30,73,-44,76);
   line(-37,35,-33,61,lit,2);
   poly(ink,-48,59,-30,56,-26,79,-46,84);poly(coat,-46,61,-32,58,-29,78,-45,82);
   poly(cuff,-47,59,-30,56,-29,61,-46,64);
   oval(-41,25,11,13,ink);oval(-41,25,9,11,lit);
   for(let j=0;j<4;j++){
    const h=[4,0,2,8][j];
    line(-50+j*5,20,-54+j*7,h,ink,5);line(-49+j*5,21,-53+j*7,h+1,lit,3)
   }
   line(-33,26,-29,17,ink,6);line(-32,27,-28,18,lit,4)
  }
  enamel(g,u,v,!father);
  oval(u-20,v+13,7,9,ink);oval(u-20,v+13,6,7,lit);
  for(let j=0;j<3;j++)r(u-21,v+11+j*3,6,1,low);
  c.restore()
 }
 function mirror(g,s){
  const {c,r,poly,line,p,oval,windowBox,glow}=g;
  const mid=242-s.pan*16,wide=72-Math.abs(s.turn)*3,x=mid-wide;
  for(let n of [-1,1]){
   line(mid,2,mid+n*(wide-4),27,ink,3);line(mid,2,mid+n*(wide-4),27,honey);
   r(mid+n*(wide-5),20,4,11,wine)
  }
  oval(mid,4,4,4,ink);oval(mid,3,2,2,honey);
  r(x-3,20,2*wide+10,165,'#421e3f8a');r(x-2,19,2*wide+4,162,ink);
  r(x,21,2*wide,160,'#984851');r(x+1,22,2*wide-2,1,honey);
  r(x+1,24,2,158,'#f19b68');r(x+2*wide-3,24,2,158,'#f19b68');
  r(x+4,24,2*wide-8,157,ink);
  windowBox(x+6,27,2*wide-12,153,()=>{
   const cx=242-s.pan*5+s.turn*28;
   r(x,26,2*wide,157,'#39647d');r(x,72,2*wide,32,'#688e8c');
   for(let j=-2;j<=2;j++){
    const a=cx+j*52-23;
    r(a,37,46,58,'#334059');r(a+2,39,42,54,'#ffc885');
    for(let i=0;i<4;i++)r(a+5+10*i,38,2,56,'#b07660');
    r(a+2,56,43,3,'#8c5157')
   }
   r(x,111,2*wide,64,'#414567');
   for(const u of [-43,43]){
    oval(cx+u,121,10,12,wine);r(cx+u-8,121,17,29,'#b45952');r(cx+u-9,118,19,5,honey);r(cx+u-3,108,7,9,honey)
   }
   figure(g,cx,79,true,s.pose);r(x,27,2*wide,154,'#87d4ec16');
   poly('#fffed635',x+8,28,x+37,28,x+7,68);
   poly('#fffddd36',x+wide*2-7,141,x+wide*2-7,171,x+wide*2-25,171);
   line(x+7,78,x+43,28,'#fffcdf60',2)
  })
 }

 function draw(c,s,print=false){
  const g=QCWorld.ink(c.getContext('2d'),261),{r,p,oval,glow,windowBox,line,label}=g;
  r(0,0,360,200,paperWhite);
  windowBox(5,5,350,170,()=>{
   set(g,s.pan);mirror(g,s);figure(g,112-s.pan*16,79,false,s.pose);
   glow(23,28,80,'#ffb36c4d');
   if(print){
    r(0,0,360,180,'#f583310c');
    if(s.pose===1){
     for(const [u,y] of [[174,96],[188,98],[181,85]]){
      r(u-3,y,7,1,honey);r(u,y-4,1,9,paperWhite);r(u-1,y-1,3,3,paperWhite)
     }
    }
   }else{
    // 两个对焦框固定在屏幕，移动脚架会同时改变镜内侧的构图。
    for(const [x,ok] of [[112,s.pan===0],[242,s.pan===0&&s.turn===0]]){
     for(const u of [-1,1])for(const v of [-1,1]){
      const a=x+u*37,y=77+v*39;
      for(const [off,col] of [[1,ink],[0,ok?turq:paperWhite]]){
       line(a+off,y+off,a-u*10+off,y+off,col,2);line(a+off,y+off,a+off,y-v*11+off,col,2)
      }
     }
     if(ok){line(x-6,33,x-1,37,turq,2);line(x-1,37,x+6,29,turq,2)}
    }
   }
  });
  if(print){
   label('2023.08.17',12,188,11,wine,'left');label('半层平台　·　'+poses[s.pose],346,188,11,ink,'right')
  }else{
   r(0,175,360,25,ink);r(0,0,360,5,ink);r(0,0,5,178,ink);r(355,0,5,178,ink);
   label('小茶匙',112,188,12,!s.pan?turq:paperWhite);label('茶缸盖',242,188,12,ready(s)?turq:paperWhite)
  }
 }
 const photo=(n,live=false)=>`<canvas role="img" class="${live?'rfl-live':'rfl-card'}" data-rfl="${live?'live':n}" width="360" height="200" aria-label="${live?'半层平台取景。'+tip(read()):'2023 年 8 月 17 日补拍，女儿在窗前，父亲在镜里。'+poses[n]}"></canvas>`;
 function table(s,advice=''){
  if(s.printed>=0)return `<strong>照片洗好了 · ${poses[s.printed]}</strong>${photo(s.printed)}<div class="rfl-delivered">
   ${a('pgrSeat-6','给爸爸的那张')}${a('movSteps-1','镜绳上的那张')}${b('rflTake','保存图片','','rfl-snap')}${a('den','去小屋')}</div>`;
  if(s.pick>=0)return `<strong>挑一张洗两份</strong>${photo(s.pick)}<div class="rfl-pair">
    ${poses.map((p,i)=>chosen(s,i)?b('rflChoose',p,i,'rfl-key',`aria-pressed="${i===s.pick}"`):'').join('')}</div>
    <div class="rfl-pair">${b('rflAgain','再拍一张','','rfl-key')}${b('rflPrint','洗出这张','','rfl-snap')}</div>`;
  const arrows=(key,name,u)=>`<div class="rfl-move">${b(key,'◀',-1,'rfl-key',`aria-label="${name}向左" ${u===-3?'disabled':''}`)}<span>${name}</span>${b(key,'▶',1,'rfl-key',`aria-label="${name}向右" ${u===3?'disabled':''}`)}</div>`;
  return `${photo(s.pose,true)}
   <div class="rfl-tools">${arrows('rflPan','相机',s.pan)}${arrows('rflTilt','镜子',s.turn)}</div>
   <div class="rfl-hint" role="status">${esc(advice||tip(s))}</div>
   <div class="rfl-pair">${b('rflPose','换姿势 · '+poses[s.pose],'','rfl-key')}${b('rflShoot','按快门','','rfl-snap')}</div>`
 }

 function block(r){
  if(S.guest)return r.id==='rflFrame'?'<p>校对席可以借三脚架，到楼梯上补拍。</p>':'';
  if(r.id==='rflFrame')return `<section class="rfl" aria-label="半层平台·补拍合影">${table(read())}</section>`;
  const s=read();
  if(!['pgrSeat-6','movSteps-1'].includes(r.id)||s.printed<0)return '';
  const msg=r.id==='pgrSeat-6'?['我俩一人捧了一颗橘子。旧相片背面那排灰字，叫我放进相册里头了。','杯子碰不着，照片上倒挨着了。你听，这声响是我在这边桌面上补的。','是她先笑的。楼下那个小姑娘在镜子外头挥手，她一看就忍不住了。'][s.printed]:
   '小茶匙　照片先别在绳子上，等小姑娘上学回来自己来取。她嫌我爸站得矮，把箱子都给他垫上了。';
  return `<aside class="rfl-reply">${photo(s.printed)}<p>${msg}</p>${a('rflFrame','翻到补拍那天')}</aside>`
 }
 function hydrate(el){
  if(S.guest)return;
  for(const c of el.querySelectorAll('canvas[data-rfl]')){
   const live=c.dataset.rfl==='live';draw(c,live?read():{pan:0,turn:0,pose:+c.dataset.rfl},!live)
  }
  const root=el.matches?.('.rfl')?el:el.querySelector('.rfl');
  if(root)root.onkeydown=e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
   const k=e.target.dataset.act;if(!['rflPan','rflTilt'].includes(k))return;
   e.preventDefault();
   if(!e.repeat)root.querySelector(`[data-act=${k}][data-val="${e.key==='ArrowLeft'?-1:1}"]`)?.click()
  }
 }
 function exportPhoto(c){
  const print=QCWorld.paperCanvas(1080,600),g=print.getContext('2d');
  g.drawImage(c,0,0,1080,600);
  const link=document.createElement('a');link.download='半层平台_20230817.png';link.href=print.toDataURL('image/png');link.click()
 }
 function action(key,v,btn){
  if(!key.startsWith('rfl'))return false;
  const root=btn.closest('.rfl');if(S.guest||!root||here().id!=='rflFrame')return true;
  const s=read(),n=+v;
  let sel=`[data-act="${key}"][data-val="${v}"]`,advice='';
  if(s.printed>=0){
   if(key==='rflTake')exportPhoto(root.querySelector('.rfl-card'));
   return true
  }
  if(key==='rflAgain'&&s.pick>=0){s.pick=-1;sel='[data-act=rflPose]'}
  else if(key==='rflChoose'&&chosen(s,n)&&s.pick>=0)s.pick=n;
  else if(key==='rflPrint'&&chosen(s,s.pick)){
   s.printed=s.pick;sel='.rfl-delivered [data-go]';Q.audio?.snip?.()
  }else if(s.pick>=0)return true;
  else if(key==='rflPan'||key==='rflTilt'){
   const k=key==='rflPan'?'pan':'turn';
   if(Math.abs(n)!==1||!good(s[k]+n))return true;
   s[k]+=n;if(Math.abs(s[k])===3)sel=`[data-act="${key}"][data-val="${-n}"]`
  }else if(key==='rflPose')s.pose=(s.pose+1)%3;
  else if(key==='rflShoot'){
   if(ready(s)){
    s.shots|=1<<s.pose;s.pick=s.pose;sel='[data-act=rflPrint]';Q.audio?.camera?.()
   }else{
    const moving=!!s.pan,side=moving?s.pan<0:s.turn>0;
    advice=moving?'小茶匙偏'+(side?'右，向右':'左，向左')+'移相机。':'爸爸偏'+(side?'右，向左':'左，向右')+'转镜子。';
    sel=`[data-act=${moving?'rflPan':'rflTilt'}][data-val="${(moving===side)?1:-1}"]`
   }
  }else return true;
  S.tasks.rfl=s;root.innerHTML=table(s,advice);hydrate(root);
  focusChoice(root.querySelector(sel));
  if(root.offsetHeight+6<paper.clientHeight)root.scrollIntoView({block:'nearest'});
  persist();return true
 }
 Q.mirrorPrint=()=>{
  const s=read();if(S.guest||s.printed<0)return;
  const c=QCWorld.paperCanvas(360,200);
  draw(c,{...s,pose:s.printed},true);return c
 };
 Q.modules.push({block,hydrate,action})
})();
