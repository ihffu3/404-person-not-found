// 南门夜修铺。双窗机只装得下送来的两卷画片。
(()=>{
 'use strict';
 const K='空格帽',F='半行字',J='砖缝里',D='三号机',B='图书角',H='白线手套',Spoon='方孔勺';
 function page(id,site,author,when,title,text,board,tags,links){
  Q.page(id,site,title,author,when,text,{board,tags,links});
  return (who,at,line,refs=[])=>Q.reply(id,who,at,line,{links:refs})
 }
 for(const [id,to,label] of [
  ['blbBorrow-5','mdrLamp','那张图后来真的画在了薄纸上'],
  ['dkpClean-1','mdrLamp','灯罩里还有个小东西'],
  ['dkpMove-3','mdrName','又碰上了两份同名的'],
  ['typTeach-2','mdrGlass','搪瓷杯的两个轮子'],
  ['typRide-7','mdrBench','后排的小人坐稳了么'],
  ['arcVisit-1','mdrAsk','空格帽又抱了一台主机过来']
 ])(Q.more[id]??=[]).push([to,label]);

 const lamp=page('mdrLamp','pic',K,'2020-07-15 23:58','小板凳，到点了你怎么还坐这儿',
  '下班拔掉柜台那盏灯，屏幕上那盏还亮着。一张薄纸描下来，拉绳从灯罩里一直垂到板凳脚。留着给晚班当座位牌。',
  '雨棚随拍','台灯 小板凳 灯绳 雨棚 夜班 空格帽 红点',[['blbBorrow-5','头一张薄纸'],['dkpClean-1','拉绳藏在哪儿'],['mdrGlass','老师带来一只杯子']]);
 lamp(H,'2020-07-16 00:04','看了眼钟，昨天那班车开走了。我也还坐这儿。');
 lamp(K,'2020-07-16 00:06','别跑。我跟面馆说了，等你下楼才捞。');
 lamp(J,'2020-07-16 08:21','你给我的纸上，灯里有颗红的。昨天夜里这张怎么没了？');
 lamp(K,'2020-07-16 11:42','手一松，拉绳就缩回去了。你得等到它甩回来。');

 const glass=page('mdrGlass','dv',F,'2022-02-16 19:20','试放四格，杯口里那截白的别擦',
  '前些年搬回来的搪瓷杯，缺个把。画的时候还是没给它补上。粉笔装进去，放到最后一格，杯子自己跑了。',
  '手翻片试放','半行字 搪瓷杯 车轮 粉笔 归途 双窗 动画',[['typTeach-2','最早画杯子的那块黑板'],['mdrLamp','另一幅画'],['mdrName','两张题签写重了'],['mdrAsk','要用一台旧电脑试放']]);
 glass(B,'2022-02-16 19:46','我的杯子！当年给您蹭掉一个把儿，又赔了我俩轮儿。');
 glass(F,'2022-02-16 19:57','这个走得慢。车上有截粉笔，短得夹不住，一颠就掉。');
 glass(D,'2022-02-16 20:11','我看中间那格，像一盏反扣的灯。');
 glass(K,'2022-02-16 21:33','你把片子拿倒了。哪有灯绳往天上飘的。');
 glass(F,'2022-02-16 22:04','把最右边那两格空着。跟我写黑板一样，留给后一堂。');

 const names=page('mdrName','forum',D,'2022-06-01 10:28','这回两个人都把文件叫作「回家」',
  '南门做了台小电脑，给小孩演两张会动的画。交上来两个文件，同名，纸袋还一样。柜台那位和老师各自领走一个，出门没几步又一起回来了。',
  '夜校小制作','旧电脑 同名文件 回家 归途 灯片 双窗机',[['dkpMove-3','老师以前怕小车找不到家'],['mdrGlass','先看看杯口'],['mdrBench','两位回来借东西']]);
 names(K,'2022-06-01 10:43','我回来借根绳子。手里的东西腾不开，没法拉门。');
 names(F,'2022-06-01 11:07','我借他的灯。放一遍，屏幕右边空这么多，看着有点孤单。');
 names(D,'2022-06-01 11:14','给您开了两扇小窗。原来的图都留在各人的纸袋里，第二遍用描的。');
 names(K,'2022-06-01 11:20','记得两片都叫回家。谁也没说要改。');

 const bench=page('mdrBench','press',H,'2022-06-03 17:05','两张薄片隔着柜台玻璃对上了',
  '那边有人把灯贴到玻璃上，我在这边把车往回挪了两格。两颗白扣子叠成一颗，车上多出个座位。又一阵风，把两张吹散了。',
  '南门来稿','两扇窗 试机 叠着看 座位 双窗机 玩具小车',[['typRide-7','坐在后排的那一位'],['mdrName','来借灯的人'],['mdrAsk','双窗机送修']]);
 bench(F,'2022-06-03 17:19','小人手里还有一截粉笔。那天让他拿着笔上车，才想起没给他画张凳子。');
 bench(Spoon,'2022-06-03 17:36','你们俩站在门口比，比到面都坨了。');
 bench(H,'2022-06-03 17:41','凳子有了，车还没走。谁知道这趟车开到哪？');
 bench(K,'2022-06-03 18:22','小的说，谁把它修好了，听谁的。');

 const ask=page('mdrAsk','forum',K,'2023-08-16 22:38','午夜维修站 · 谁能把两张「回家」分开',
  '南门蓝棚底下借张桌子。去年那台双窗机又不亮了，柜台上就搁着我跟老师托修的两张图。硬盘不翻。旧电脑肚子里摇一摇，有三块玩具灯片在响。',
  '南门夜修铺','午夜维修站 旧电脑 修电脑 空格帽 收件 找回文件 同名图片 归途 灯片',[['mdrDesk','给双窗机插上灯片'],['mdrName','是谁把名字写重了'],['mdrBench','车上少一张凳子'],['arcVisit-1','上回搬主机']]);
 ask(F,'2023-08-16 22:46','杯子给我留着。我想看一眼，空格帽家小孩捏的那个小人坐稳了没有。');
 ask(J,'2023-08-16 22:55','上回借灯那张小纸我还收着。纸上那点红，拿手背蹭了几下，没掉。',[['mdrLamp','灯绳甩回来时才看得见']]);
 ask(D,'2023-08-17 07:12','插片上凸出来的头，要落在空圈里。挤在一处，两盏都要闹脾气。');
 ask(H,'2023-08-17 07:46','玻璃擦过了，留了两颗扣子。');
 ask(K,'2023-08-17 15:17','我去搬机器。门口劳驾留一只手。');

 const desk=page('mdrDesk','room',K,'2023-08-17 17:16','南门夜修铺 · 双窗机',
  '拿一块灯片，把亮点插进空圈。三排灯都亮了，试着开机。',
  '午夜维修站','修旧电脑 维修站 玩具机 灯片 找回文件 双窗机 午夜 同名 回家',[['mdrAsk','谁来送修'],['mdrLamp','灯绳那张纸'],['mdrGlass','会跑的杯子'],['mdrBench','两颗白扣']]);
 desk(D,'2023-08-17 17:22','试过了，两面都能插。背过来，亮点就左右掉个头。');
 desk(K,'2023-08-17 17:32','只开柜台上的两个小窗。片子可以来回摇。');
 desk(F,'2023-08-17 17:40','留两张描片给我。小孩的车还差最后一段路。');
 desk(Spoon,'2023-08-17 18:01','收摊前跟我说一声，我这儿灯也给你留着。');

 const ports=['blbBorrow-5','dkpMove-3','mdrAsk-1'];
 const responses=[[K,'灯罩里那一点红'],[F,'搪瓷杯找到了车轮'],[F,'后排还有一座']];
 ports.forEach((id,i)=>Q.echoPlace(responses[i][0],tasks=>tasks.mdr?.step>=i+2,id,responses[i][1]));
 const stops=['南门面馆','雨棚旧址','夜校门口'];
 const chips=[6,26,5],holes=[20,6,11],colors=['#ffd16b','#68efc8','#ff9176'];
 const blank=()=>({step:0,pick:-1,slots:[-1,-1,-1],flip:0,film:0,reels:[0,0],shift:-2,stop:-1,first:-1,lights:0});
 const current=()=>S.tasks.mdr||blank();
 const integer=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
 const reverse=n=>[0,1,2,3,4].reduce((k,i)=>k*2+((n>>i)&1),0);
 const dots=(d,i)=>d.flip&(1<<i)?reverse(chips[i]):chips[i];
 const fits=(d,j)=>d.slots[j]>=0&&dots(d,d.slots[j])===holes[j];
 const lit=d=>holes.every((_,i)=>fits(d,i));
 const home=d=>d.step===4;
 const fields=Object.keys(blank()),rows=['上排','中排','下排'];
 const bit=(n,i)=>!!(n&(1<<i));
 const positions=n=>[1,2,3,4,5].filter(i=>bit(n,i-1)).join('、');
 const listOf=(arr,n,a,z)=>Array.isArray(arr)&&arr.length===n&&Object.keys(arr).length===n&&
   Array.from({length:n},(_,i)=>i).every(i=>Object.hasOwn(arr,i)&&integer(arr[i],a,z));
 function good(d){
  if(!d||typeof d!=='object'||Object.getPrototypeOf(d)!==Object.prototype||Object.keys(d).length!==fields.length||
    fields.some(k=>!Object.hasOwn(d,k))||!integer(d.step,0,4)||!integer(d.pick,-1,2)||
    !integer(d.flip,0,7)||!integer(d.film,0,1)||!integer(d.shift,-3,3)||
    !integer(d.stop,-1,2)||!integer(d.first,-1,2)||!integer(d.lights,0,31))return false;
  if(!listOf(d.slots,3,-1,2)||!listOf(d.reels,2,0,3))return false;
  const used=d.slots.filter(i=>i>=0);
  if(new Set(used).size!==used.length||!home(d)&&d.lights)return false;
  if(d.step===0&&(d.film||d.reels.some(Boolean)||d.pick<0&&(used.length||d.flip)))return false;
  if(d.step>0&&(d.pick!==-1||!lit(d)))return false;
  if(d.step>=2&&(d.reels[1]!==3||d.film!==0))return false;
  if(d.step<3)return d.shift===-2&&d.stop===-1&&d.first===-1;
  if(d.reels[0]!==3||d.stop>=0&&d.shift!==0)return false;
  return home(d)?d.first>=0&&d.stop>=0:d.first===-1
 }
 Q.goodMdr=good;
 const bulbs=['#ff7052','#ffc05f','#98f6da','#ffc05f','#ff7052'];
 Q.midnight={blank,home,stops,bulbs,glows:(d,i)=>bit(d.lights,i),fits};
 function act(k,v,label,hot=false,props='',short=''){
  if(short&&!props.includes('aria-label='))props+=named(label);
  const btn=b('mdr'+k,short?'':label,v,hot?'mdr-hot':'mdr-key',props);
  return short?btn.replace('</button>','<span class="mdr-wide">'+esc(label)+'</span><span class="mdr-mini">'+esc(short)+'</span></button>'):btn
 }
 const on=yes=>'aria-pressed="'+!!yes+'"';
 const named=s=>' aria-label="'+esc(s)+'"';
 const line=(...els)=>'<div class="mdr-row">'+els.join('')+'</div>';
 const desc=[
  ['像杯口，也像灯罩。摇到片尾看看。','白边上磕掉了一小块蓝。','杯口里多了一截短粉笔。','没把的搪瓷杯，长出了两个轮子。'],
  ['也是一圈白边。往右拉动下边的摇柄。','底下有把矮板凳。','灯绳要甩回来了。','灯罩里露出一点红。矮板凳照亮了。']
 ];
 function clue(d){
  if(!d.step)return lit(d)?'三排齐了。按键开机。':d.pick<0?'拖动灯片，亮点对空圈。':'挑一排插进去。反了就点灯片翻面。';
  if(d.step<3)return desc[d.film][d.reels[d.film]];
  if(home(d))return '车到了'+stops[d.stop]+'。点亮天上的灯，给小车留个记号。';
  return d.shift?'两人各留一张描片。拖着小车，把白扣叠在一起。':d.stop<0?'灯下的矮凳，正好安在后排。想带老师去哪儿？':'灯照着半截粉笔。开往'+stops[d.stop]+'？'
 }
 function panel(d){
  if(!d.step)return line(...chips.map((_,i)=>act('Pick',i,'灯片 '+(i+1),false,on(i===d.pick)+
     named('灯片 '+(i+1)+(bit(d.flip,i)?' 背面':' 正面')+'，亮点在第 '+positions(dots(d,i))+' 格'),String(i+1))))+
   line(...holes.map((mask,i)=>act('Slot',i,rows[i]+(fits(d,i)?' ✓':''),false,
     named(rows[i]+'，空圈在第 '+positions(mask)+' 格'+(d.slots[i]<0?'，空着':'，灯片 '+(d.slots[i]+1)+(fits(d,i)?' 已亮':' 没对齐'))),rows[i][0])))+
   line(act('Turn','','翻一面'),act('Power','','开机',lit(d)));
  if(d.step<3){
   const end=d.reels[d.film]===3;
   const next=end?d.film?'拉灯绳':'推杯子':'摇一格 ›';
   return line(...['蓝边','橙边'].map((v,i)=>act('File',i,v+(d.step===2&&i?' · 已还':' · 回家'),false,d.step===2&&i===1?'disabled':on(i===d.film),d.step===2&&i?'已还':v)))+
    line(act('Wind',-1,'倒一格',false,'','‹ 倒'),act('Wind',1,next,false,'',end?next:'摇 ›'))+
    line(act('Give','',d.step===1?'递给空格帽':'递给半行字',true))
  }
  if(d.shift)return line(act('Move',-1,'← 挪一格',false,'','← 挪'),act('Move',1,'挪一格 →',false,'','挪 →'))+line(act('Join','','试放两张',true));
  const lamps=home(d)?'<div class="mdr-row mdr-lights" role="group" aria-label="归途上的五盏灯">'+
   [0,1,2,3,4].map(i=>act('Bulb',i,bit(d.lights,i)?'●':'○',false,on(bit(d.lights,i))+named('第 '+(i+1)+' 盏灯'))).join('')+'</div>':'';
  return lamps+line(...stops.map((name,i)=>act('Stop',i,name,false,on(d.stop===i),['面馆','雨棚','夜校'][i])))+
   line(act('Run','',home(d)?'再跑一趟':'开往这一站',true))
 }
 function message(d,i){
  if(!i)return '就是这点红！拿铅笔描的时候，孩子说灯泡都画好了，为什么不点亮？现在手一松，它就亮给他看。';
  if(i===1)return '两份「回家」都在。刚才杯子跑到玻璃边上停了，轮子前面亮了半颗白扣子。把隔壁那半颗推过来试试。';
  return ['面馆给后排摆了第三双筷子。','车停在当年那扇往外拉的门前。两个人伸着手等对方先推。','小车停在夜校门口。我趴在玻璃上看，黑板上那只杯子还没开走。'][d.first]+
   '小人手里攥着半截粉笔，坐在你安好的凳子上。旁边还有一座，修车的师傅，上来吧。'
 }
 function block(r){
  if(S.guest)return '';
  const d=current(),i=ports.indexOf(r.id);
  if(r.id==='mdrDesk')return '<section class="mdr" aria-label="午夜维修站 · 双窗机"><canvas role="group" tabindex="0" width="480" height="270"></canvas><div class="mdr-side"><b></b><p class="mdr-msg" role="status" aria-atomic="true"></p><div class="mdr-keys"></div><div class="mdr-links"></div></div></section>';
  if(i<0||d.step<i+2)return '';
  const alt=['灯罩里那颗红点','带轮子的搪瓷杯','第一趟开往'+stops[d.first]][i];
  return '<aside class="mdr-note" data-echo-target>'+Q.replyMark(r.id)+'<canvas class="mdr-stamp" data-slip="'+i+'" role="img" aria-label="'+alt+'" width="160" height="90"></canvas><b>'+responses[i].join(' · ')+'</b><p>'+message(d,i)+'</p>'+a('mdrDesk','回双窗机 ↗')+'</aside>'
 }
 const ink='#10142d',navy='#1b2846',plum='#412c4b',teal='#326774',blue='#3893b0',ice='#98f6da',
  mint='#5ce7b4',cream='#fff7cc',brass='#ffc05f',gold='#f99942',rust='#a54d39',coral='#ff7052';
 function housing(g){
  const {r,panel,oval,grad}=g;
  r(0,0,480,270,ink);
  panel(3,3,474,264,grad(3,264,'#457687','#245064','#193749'),'#9ad2bf','#376170',ink);
  r(5,5,469,3,'#649a9c');r(6,262,468,2,'#101b35');
  for(const x of [13,466])for(const y of [14,255]){
   oval(x,y,5,5,ink);oval(x,y,4,4,teal);oval(x-1,y-1,3,3,'#a5c9b4');
   g.line(x-2,y+2,x+2,y-2,navy)
  }
 }
 function plate(g,d,i,x,y,used=false){
  const {r,panel,label,oval,line}=g,selected=d.pick===i,col=colors[i],shine=selected?cream:col;
  panel(x-1,y-25,185,53,ink,ink,ink);
  if(selected){
   r(x-3,y-26,188,53,cream);
   r(x-2,y-25,186,51,gold)
  }
  panel(x,y-23,182,47,used?navy:col,shine,'#375569',ink);
  r(x+4,y-19,174,36,used?'#193548':'#183a54');
  r(x+4,y-19,174,2,ink);r(x+6,y-16,23,32,used?teal:col);
  label(String(i+1),x+17,y,21,ink);
  for(let j=0;j<5;j++){
   const u=x+47+28*j,bright=bit(dots(d,i),j);
   r(u-6,y-20,12,3,used?teal:brass);
   r(u-6,y+17,12,4,used?teal:brass);
   for(let a=-4;a<=4;a+=4)r(u+a,y+17,1,4,ink);
   if(bright){
    oval(u,y,11,11,ink);oval(u,y-1,9,9,used?teal:col);
    oval(u,y-2,6,6,used?'#769795':cream);
    if(!used){r(u-4,y-5,5,2,'#fff');g.glow(u,y,21,col+'75')}
   }else{
    oval(u,y-1,5,5,ink);r(u-3,y-1,7,1,teal)
   }
  }
  const dx=bit(d.flip,i)?-1:1,side=x+(dx===1?9:24);
  line(side,y+11,side+dx*13,y+11,navy,2);
  g.poly(navy,side+dx*14,y+12,side+dx*9,y+8,side+dx*9,y+16)
 }
 function board(c,d,opt){
  const g=QCWorld.ink(c,120),{r,panel,label,oval,glow,path,poly,line}=g;
  const drag=opt.drag,selected=drag?.chip??d.pick;
  housing(g);
  panel(17,32,195,199,'#12213c',ink,'#579493');
  panel(233,32,225,199,'#12334b',ink,'#76b9ae');
  label('玩 具 灯 片',113,20,15,cream);label('对 准 空 圈',340,20,15,cream);
  for(let i=0;i<3;i++){
   const y=yOf(i),fitted=fits(d,i),k=d.slots[i],occupied=k>=0;
   const target=drag?.row===i||opt.row===i;
   const mark=target?cream:fitted?mint:occupied?coral:'#4d8d96';
   const saved=d.slots.indexOf(i);
   plate(g,d,i,23,y,saved>=0&&!drag);
   for(let j=-1;j<=1;j++){
    const x=209;
    path(selected===i?brass:'#152844',x,y+6*j,216,y+6*j,220+2*j,y+8*j,235,y+8*j);
   }
   if(i===selected||target){
    r(211,y-3,10,7,brass);
    poly(brass,220,y-9,232,y,220,y+9)
   }
   panel(237,y-27,215,55,mark,mark,ink);
   panel(241,y-23,207,47,navy,ink,'#326079');
   if(occupied){
    r(244,y-20,152,3,colors[k]);r(244,y+17,152,3,colors[k]);
    r(245,y-17,2,35,colors[k]);r(393,y-17,2,35,colors[k]);
    label(String(k+1),405,y,17,colors[k])
   }
   for(let j=0;j<5;j++){
    const x=264+28*j,need=bit(holes[i],j),litHere=occupied&&bit(dots(d,k),j);
    if(!need&&!litHere){
     oval(x,y+1,5,5,'#36546a');oval(x,y-1,5,5,ink);r(x-3,y-1,7,1,teal);
     continue
    }
    oval(x,y+1,12,12,ink);oval(x,y,11,11,need?cream:coral);
    oval(x,y,8,8,ink);
    if(litHere&&need){
     oval(x,y,7,7,colors[k]);oval(x-1,y-1,5,5,cream);
     glow(x,y,16,colors[k]+'67')
    }else if(litHere){
     line(x-4,y-4,x+3,y+3,coral,2);line(x+3,y-4,x-4,y+3,coral,2)
    }
   }
   panel(416,y-17,28,34,ink,teal,'#3c6475');
   oval(430,y,9,9,fitted?mint:occupied?coral:'#3e6470');
   if(fitted){
    glow(430,y,opt.motion==='hit'&&k===d.pick?18+Math.round((1-opt.t)*60):20,'#62fec086');
    line(424,y-1,427,y+2,ink,2);line(427,y+2,434,y-5,ink,2)
   }else if(occupied)r(425,y-1,11,3,ink);
   else r(426,y-5,6,2,'#60868c')
  }
  panel(24,232,158,27,d.pick<0?'#517a89':'#588b90','#aad4b4',ink);
  label('↔  翻一面',101,245,16,cream);
  for(let i=0;i<13;i++)r(198+i*8,238,5,14,ink);
  const ready=lit(d);
  panel(316,232,139,27,ready?brass:'#325669',cream,ink);
  oval(336,245,7,7,ink);oval(336,245,4,4,ready?mint:coral);
  label('开 机',390,245,17,ready?ink:cream);
  if(drag){
   const x=clamp(drag.x-90,8,290),y=clamp(drag.y,31,240);
   c.globalAlpha=.85;
   plate(g,{...d,pick:drag.chip},drag.chip,x,y);
   c.globalAlpha=1
  }
 }
 // 两卷片头只剩同一圈白边，末格才看清是灯绳还是粉笔。
 function tyre(g,x,y,k,spin=0){
  const {oval,r}=g;
  oval(x,y,k,k,ink);oval(x,y-1,k-2,k-2,plum);
  oval(x,y,k-4,k-4,ink);oval(x,y,k-6,k-6,brass);
  const radius=k-8;
  for(let i=0;i<3;i++){
   const angle=spin+2*Math.PI*i/3;
   r(x-1+radius*Math.sin(angle),y-1+radius*Math.cos(angle),3,3,rust)
  }
  oval(x,y,2,2,cream)
 }
 function seatArt(g,x,y){
  const {r,panel,line}=g;
  for(const i of [-1,1]){
   line(x+i*17,y-24,x+i*21,y-4,ink,6);
   line(x+i*17+1,y-23,x+i*21+1,y-5,rust,4);
   line(x+i*17+1,y-23,x+i*21+1,y-5,gold,1)
  }
  r(x-18,y-14,41,4,ink);r(x-17,y-13,38,2,rust);
  panel(x-25,y-31,56,10,rust,brass,plum);
  r(x-22,y-29,49,3,gold);r(x-10,y-28,6,2,cream)
 }
 function lampArt(g,x,y,frame,swing=0,pull=0){
  const {r,panel,oval,poly,line,glow}=g,litLamp=frame===3;
  if(frame>0){
   if(litLamp){
    poly('#ffe58146',x-36,y+37,x+37,y+37,x+65,y+125,x-70,y+125);
    glow(x,y+80,86,'#ffbd5266')
   }
   panel(x-52,y+114,33,8,teal,ice,ink);
   line(x-40,y+114,x-40,y+43,ink,6);line(x-38,y+114,x-38,y+42,brass,2);
   line(x-40,y+43,x-17,y+20,ink,5);line(x-38,y+43,x-15,y+20,brass,2)
  }
  panel(x-5,y-1,11,10,rust,cream,ink);
  poly(ink,x-49,y+37,x-27,y+5,x+27,y+5,x+50,y+37,x+50,y+42,x-49,y+42);
  poly(frame?gold:teal,x-46,y+37,x-25,y+7,x+25,y+7,x+47,y+37);
  poly(frame?brass:blue,x-45,y+37,x-25,y+7,x-11,y+7,x-22,y+37);
  poly(frame?rust:navy,x+20,y+37,x+12,y+7,x+25,y+7,x+46,y+37);
  line(x-14,y+9,x+2,y+9,cream,2);
  oval(x,y+39,49,7,ink);oval(x,y+39,46,5,frame?brass:ice);
  oval(x,y+40,41,3,litLamp?cream:navy);
  if(frame>1){
   const side=litLamp?25+Math.round(swing*9):54,end=y+83+Math.round(pull*27);
   line(x+24,y+40,x+side,end,ink,2);line(x+25,y+40,x+side+1,end,cream);
   oval(x+side,end,3,4,brass);oval(x+side,end,2,2,rust)
  }
  if(litLamp){
   oval(x,y+43,10,8,cream);glow(x,y+46,50,'#ffdf799b');
   oval(x+24,y+40,6,6,ink);oval(x+24,y+40,5,5,'#ff352d');
   r(x+22,y+37,3,2,'#fffdcc');glow(x+24,y+40,18+pull*32,pull>.5?'#ff774aac':'#ff351937')
  }
 }
 function chalkCup(g,x,y,frame,roll){
  const {r,poly,oval,line,panel}=g;
  if(frame===3)for(const dx of [-37,37])tyre(g,x+dx,y+92,14,roll*5);
  poly(ink,x-59,y+15,x+60,y+15,x+53,y+82,x+45,y+87,x-44,y+87,x-52,y+82);
  poly(frame?'#bfddce':teal,x-56,y+16,x+57,y+16,x+51,y+81,x+43,y+84,x-42,y+84,x-50,y+80);
  poly(frame?'#fff3c8':blue,x-51,y+19,x+31,y+19,x+26,y+77,x-45,y+77);
  line(x-46,y+25,x-42,y+71,'#fffef1',3);
  line(x+48,y+24,x+43,y+76,'#729ca2',3);
  if(frame){
   panel(x-45,y+78,90,6,'#246d85',blue,navy);
   for(const dx of [-38,-30,-22])r(x+dx,y+57,4,1,blue);
   oval(x+2,y+51,13,13,'#286a88');oval(x+2,y+51,10,10,ice);
   for(let j=-1;j<=1;j++)r(x-5+5*(j+1),y+48+j*2,4,7,'#2d7694')
  }
  oval(x,y+15,60,9,ink);oval(x,y+15,58,7,frame?blue:ice);
  oval(x,y+14,54,5,cream);oval(x,y+14,49,4,navy);
  if(frame){
   r(x-19,y+17,6,5,plum);r(x-13,y+18,3,3,teal);r(x-18,y+17,4,1,brass)
  }
  if(frame>=2){
   poly(ink,x+12,y+15,x+19,y-19,x+30,y-17,x+24,y+16);
   poly(cream,x+14,y+16,x+21,y-17,x+28,y-15,x+22,y+16);
   line(x+19,y+12,x+25,y-13,'#fff');
   for(let j=0;j<6;j++)r(x+32+j*4,y-14+j*j,2,2,cream)
  }
  if(frame===3){
   for(const [dx,dy,n] of [[-79,73,11],[-106,82,32],[-91,91,18]])r(x+dx,y+dy,n,2,ice);
   r(x-120,y+100,49,1,blue)
  }
 }
 function recipient(g,x,y,teacher){
  const {r,oval,panel,poly}=g;
  const hair=teacher?'#604459':ink,shirt=teacher?'#5c825e':teal;
  panel(x-26,y+20,54,40,shirt,ice,ink);
  poly(cream,x-14,y+21,x+1,y+37,x+15,y+21);
  r(x-17,y+36,13,7,navy);r(x-14,y+37,7,2,teacher?cream:brass);
  if(teacher)r(x-11,y+31,4,7,cream);
  oval(x,y-2,24,24,ink);oval(x,y-1,22,22,hair);
  oval(x-1,y+4,18,19,'#d78659');oval(x-3,y+3,16,17,'#ffcc84');
  oval(x+18,y+7,4,6,'#f1a568');
  if(teacher){
   poly(hair,x-19,y-3,x-22,y-14,x-10,y-26,x+10,y-25,x+21,y-14,x+18,y+6,x+6,y-9,x-6,y-4,x-2,y-11);
   poly('#b7b6a8',x-18,y-15,x-13,y-23,x+9,y-24,x+15,y-18,x+2,y-20,x+6,y-15,x-4,y-19);
   r(x+14,y-8,4,11,'#b7b6a8')
  }else{
   oval(x+3,y-16,21,13,ink);oval(x+3,y-16,19,11,'#2d587b');
   r(x-17,y-17,37,11,'#386689');
   panel(x-26,y-10,39,6,'#6096ac',ice,navy);panel(x-7,y-23,17,8,cream,brass,rust)
  }
  for(let i=0;i<2;i++){
   const j=x-17+16*i;
   if(teacher){oval(j+6,y+5,8,7,navy);oval(j+6,y+5,6,5,'#ffa572')}
   else panel(j,y+1,15,10,'#feb275',gold,rust);
   r(j+2,y+3,5,1,cream);r(j+5,y+5,3,4,ink);r(j+2,y+12,5,2,'#f68d58')
  }
  r(x-4,y+5,5,2,ink);r(x-5,y+15,7,1,plum);r(x-6,y+14,1,1,plum);r(x+2,y+14,1,1,plum)
 }
 function film(g,d,opt){
  const {r,panel,oval,line,glow,label,grad}=g,f=d.film,n=d.reels[f],teacher=d.step===2;
  const t=opt.motion==='last'?opt.t:1,col=f?brass:ice;
  const pull=opt.motion==='detail'?Math.sin(opt.t*Math.PI):0;
  housing(g);
  panel(16,12,324,247,'#1d2c48','#79abac',ink);
  for(let j=0;j<2;j++){
   const x=22+156*j,active=f===j,tint=j?brass:ice;
   panel(x,16,151,30,active?tint:navy,active?cream:teal,ink);
   r(x+6,21,6,20,active?navy:tint);
   label(teacher&&j?'已 还':'回 家',x+69,32,17,active?ink:tint);
   for(let i=0;i<4;i++)r(x+108+9*i,29,6,7,i===d.reels[j]?active?ink:tint:active?'#0003':teal)
  }
  panel(21,49,314,158,ink,ink,'#87a9a5');
  g.windowBox(26,53,303,149,()=>{
   r(26,53,303,149,grad(53,149,'#0d1d36',f?'#333352':'#133e55'));
   for(let x=34;x<326;x+=15)r(x,54,1,147,'#74bdea15');
   for(let y=63;y<200;y+=15)r(26,y,303,1,'#74bdea15');
   for(let i=0;i<4;i++){
    const x=i%2?316:35,y=i>1?192:62;
    r(x,y,i%2?-8:8,2,col);r(x,y,2,i>1?-8:8,col)
   }
   for(let i=0;i<30;i++)r(43+g.rand(265),65+g.rand(122),2,1,'#fff5ad79');
   label((n+1)+' / 4',63,76,14,col);r(47,87,34,1,col);
   if(!n){
    oval(177,123,63,10,ink);oval(177,123,60,8,col);
    oval(177,124,55,5,ink);glow(177,123,48,col+'38');
    r(130,116,26,2,cream)
   }else if(f){
    oval(177,188,75,6,ink);seatArt(g,175,190);
    lampArt(g,177,63,n,Math.sin(t*Math.PI*2)*(1-t)-pull*.6,pull)
   }else{
    const x=n===3?145+Math.round(t*52+pull*47):146;
    oval(x,186,71,6,ink);chalkCup(g,x,80-Math.round(3*pull),n,t+pull*.75);
    if(pull)for(let j=0;j<12;j++)r(x-122+j*5,149+g.rand(30),1+Math.round(pull),2,cream)
   }
   for(let y=53;y<202;y+=4)r(26,y,303,1,'#13234219')
  });
  for(let i=0;i<4;i++){
   const x=66+72*i;
   if(i<3){r(x,231,72,7,ink);r(x,233,72,2,i<n?col:teal)}
   oval(x,234,9,9,ink);oval(x,234,6,6,i<=n?col:teal);
   if(i===n){
    panel(x-17,214,35,38,col,cream,teal);
    for(let j=-1;j<=1;j++){r(x-1+j*7,222,3,21,navy);r(x+j*7,223,1,20,teal)}
   }
  }
  panel(349,14,114,241,'#19263d',ice,ink);
  r(354,19,104,107,grad(19,110,teacher?'#224351':'#573442',teal));
  for(let i=0;i<5;i++)r(356,27+i*19,99,1,'#fff4bd20');
  recipient(g,406,65,teacher);
  panel(354,110,104,33,navy,teal,ink);label(teacher?F:K,406,127,18,cream);
  const active=n===3||opt.drag?.x>346;
  panel(358,155,96,84,active?brass:'#ad9273',cream,plum);
  panel(364,160,84,29,ink,navy,cream);
  panel(374,148,64,48,col,cream,plum);
  for(let j=0;j<4;j++)r(381+13*j,154,8,4,navy);
  label('回家',406,174,15,ink);
  panel(358,183,96,64,active?'#ffe8a0':'#d3b589',cream,rust);
  line(360,184,407,210,rust);line(451,184,407,210,rust);
  oval(406,200,8,8,rust);oval(406,200,5,5,active?coral:gold);
  label('递 还',406,227,17,plum);
  if(opt.drag&&opt.drag.y<215){
   const x=opt.drag.x,y=opt.drag.y;
   panel(x-29,y-20,58,40,col,cream,teal);label('回家',x,y,16,ink)
  }
 }
 // 纸上的两张图各自完整。玻璃窗对齐以后，台灯的矮凳才会落进小车后座。
 function passenger(g,x,y,id){
  const {r,poly,oval,line,panel}=g,hair=[plum,'#563946','#796074'][id];
  panel(x-12,y+9,25,23,[coral,blue,'#588365'][id],cream,ink);
  poly(cream,x-6,y+10,x+1,y+18,x+8,y+10);
  oval(x,y,14,14,ink);oval(x,y,12,12,hair);
  oval(x+2,y+2,10,10,'#e09252');oval(x+4,y+2,8,9,'#ffcd8a');
  poly(hair,x-10,y+1,x-10,y-7,x-5,y-12,x+7,y-12,x+13,y-5,x+5,y-6,x+7,y-3,x-1,y-6,x-5,y+3);
  if(id===2){
   r(x-6,y-11,11,3,'#cac6ab');r(x-9,y-9,4,7,'#cac6ab');
   for(const j of [x+1,x+10]){
    oval(j,y+2,5,5,ink);oval(j,y+2,4,4,'#ffbc76');r(j-2,y,3,1,cream)
   }
   line(x+5,y+24,x+14,y+28,ink,5);line(x+14,y+28,x+22,y+19,ink,5);
   line(x+6,y+24,x+15,y+28,brass,3);line(x+15,y+28,x+23,y+19,brass,3);
   oval(x+24,y+19,4,4,'#fda967');line(x+25,y+16,x+29,y+8,ink,5);line(x+26,y+16,x+30,y+9,cream,3)
  }
  if(!id)for(const j of [-9,4])r(x+j,y-13,6,4,cream);
  r(x+1,y+1,2,3,ink);r(x+10,y+1,2,3,ink);
  r(x+4,y+8,5,1,plum);r(x+8,y+7,2,1,plum)
 }
 function carriage(g,x,joined,spin=0){
  const {r,poly,oval,panel,line,glow}=g;
  oval(x,211,112,5,'#0d13288c');
  for(const dx of [-64,64])tyre(g,x+dx,195,16,spin);
  r(x-82,181,166,10,navy);r(x-73,185,147,3,ink);
  if(joined){
   // 半行字让出来的位置。靠背比老师坐的板凳略矮。
   panel(x-1,135,17,19,rust,brass,plum);
   r(x+2,138,11,3,coral);r(x+2,144,11,2,brass)
  }
  // 两个早到的乘客，前排一人一扇门。
  passenger(g,x+31,127,0);passenger(g,x+63,128,1);
  line(x+72,143,x+81,151,ink,5);line(x+74,139,x+68,148,brass,3);
  poly(ink,x+72,121,x+83,121,x+99,160,x+89,160);
  poly(ice,x+75,123,x+81,123,x+96,158,x+92,158);
  line(x+78,122,x+83,129,cream,2);
  poly(ink,x-98,152,x+100,152,x+92,183,x+83,188,x-83,188,x-91,182);
  poly('#a8dbcc',x-95,155,x+97,155,x+89,181,x+81,185,x-81,185,x-88,180);
  poly(cream,x-91,155,x+93,155,x+87,178,x+80,181,x-81,181,x-86,178);
  panel(x-101,150,203,10,blue,ice,ink);
  for(const i of [-80,14,47])r(x+i,160,2,22,'#648d92');
  for(const i of [19,52])panel(x+i,164,12,5,teal,ice,navy);
  panel(x-72,161,74,20,navy,teal,ink);
  if(joined){
   r(x-69,164,68,14,rust);
   for(let i=0;i<2;i++)line(x-51+i*34,164,x-54+i*40,174,brass,4);
   panel(x-64,160,57,6,gold,cream,plum)
  }else{
   for(let i=0;i<8;i++)r(x-68+i*8,167,5,2,ice);
   r(x-65,175,61,1,teal)
  }
  panel(x-35,179,70,11,'#f5c886',cream,plum);
  r(x-30,181,59,4,'#fff3d6');
  panel(x-102,167,13,12,coral,brass,ink);panel(x+87,163,13,13,brass,cream,ink);
  if(joined){
   poly('#ffea904b',x+100,165,x+164,151,x+164,193,x+100,174);
   glow(x+98,169,29,'#ffcf5c8d');r(x+89,166,7,6,cream)
  }
 }
 function pin(g,x,left){
  g.windowBox(x+(left?-13:0),19,13,28,()=>{
   g.oval(x,33,12,12,ink);g.oval(x,33,10,10,cream);
   for(const y of [30,36])g.oval(x+(left?-4:4),y,2,2,teal)
  })
 }
 function overlay(g,d,opt){
  const {r,panel,label,grad,poly,glow,line}=g,offset=opt.offset??d.shift*43;
  const car=240+offset,joined=Math.abs(offset)<6;
  housing(g);
  panel(15,13,450,207,ink,ink,ice);
  g.windowBox(19,17,442,199,()=>{
   r(19,17,442,199,grad(17,199,'#0e1b32','#19445c'));
   for(let x=25;x<460;x+=43)r(x,18,1,197,'#4491a380');
   for(let y=21;y<210;y+=22)r(19,y,442,1,'#4491a36b');
   for(let j=0;j<2;j++){
    const x=j?car:240,col=j?ice:brass;
    r(x-117,21,234,189,col+'13');
    for(const y of [20,212])r(x-118,y,236,2,col);
    for(const dx of [-118,116])r(x+dx,20,2,193,col);
    poly('#fffde31b',x-114,22,x-103,22,x-114,74)
   }
   lampArt(g,205,49,3);seatArt(g,205,180);
   if(joined)passenger(g,205,118,2);
   carriage(g,car,joined,offset/11);
   pin(g,240,false);pin(g,car,true);
   if(!joined){
    const side=Math.sign(offset),tip=240+15*side;
    line(car-12*side,33,tip,33,cream,2);
    poly(cream,tip,34,tip+side*8,27,tip+side*8,41)
   }else glow(240,33,opt.motion==='align'?22+46*(1-opt.t):22,'#ffcf7a90')
  });
  if(d.shift){
   r(63,241,355,5,ink);
   for(let i=-3;i<=3;i++)r(240+43*i,233,3,i?20:23,i?teal:cream);
   panel(car-19,225,38,31,ice,cream,navy);
   for(let i=-1;i<=1;i++)r(car+i*7,231,3,18,teal);
   label('←',45,240,22,ice);label('→',434,240,22,ice)
  }else for(let i=0;i<3;i++){
   const x=23+i*148,onRoute=d.stop===i;
   panel(x,226,140,31,onRoute?brass:navy,ice,ink);
   label(stops[i],x+70,242,16,onRoute?ink:cream)
  }
 }
 function noodles(g){
  const {r,label,panel,poly,oval,line,glow}=g;
  panel(-14,43,143,143,plum,rust,ink);
  r(3,91,117,92,'#9c4735');r(8,97,105,74,'#e89140');r(13,99,95,68,'#ffca69');
  for(let i=0;i<4;i++)r(19+i*26,97,5,62,rust);
  for(let j=0;j<5;j++){
   const x=3+j*25;
   panel(x,62,25,44,j%2?rust:coral,brass,plum);
   r(x+4,71,3,29,'#ffcc743c');r(x+1,99,22,2,brass)
  }
  panel(-3,47,137,17,navy,brass,ink);r(0,60,129,3,coral);
  label('面',66,83,21,cream);
  for(let i=0;i<3;i++){
   const x=22+i*35;
   poly(navy,x-14,140,x+15,140,x+8,153,x-9,153);
   poly(cream,x-12,141,x+12,141,x+6,151,x-7,151);
   r(x-9,145,18,2,blue);oval(x,140,12,2,navy);r(x-9,139,17,2,brass);
   for(const u of [0,4])line(x+u,139,x+9+u,120,navy,2);
   g.path('#ffffd0ab',x-3,136,x-9,133,x-5,128,x-9,121)
  }
  panel(-5,153,138,35,rust,gold,ink);r(2,155,126,6,brass);
  panel(364,63,129,122,plum,rust,ink);
  for(let i=0;i<5;i++){
   const x=373+i*21;
   panel(x,83,18,74,'#edb470',cream,plum);
   for(let j=0;j<4;j++)r(x+4,93+j*11,8,5,j===i?rust:plum)
  }
  for(const x of [134,368,449]){
   r(x-1,25,2,34,navy);oval(x,68,13,18,plum);oval(x,68,11,16,'#ee5138');
   oval(x,68,6,15,gold);r(x-8,52,16,3,plum);r(x-7,82,15,3,plum);r(x-2,86,4,12,coral);
   glow(x,68,34,'#ff894955')
  }
  glow(66,128,91,'#ffd06033')
 }
 function shelter(g){
  const {r,label,panel,poly,oval,line}=g;
  panel(-4,64,145,117,teal,ice,ink);
  for(let j=0;j<2;j++){
   const x=5+66*j;
   panel(x,82,64,94,navy,'#488eae',ink);
   poly('#4690a941',x+4,163,x+4,129,x+50,84,x+59,84,x+59,105);
   r(x+7,151,50,21,teal);r(x+6,155,52,1,ice);
   panel(j?x+7:x+47,114,10,22,brass,cream,ink);
   r(j?x+10:x+50,117,4,15,teal)
  }
  r(4,45,126,5,ink);
  for(let i=0;i<7;i++){
   const x=4+18*i;
   poly(i%2?'#2f6495':'#3c94be',x,49,x+18,49,x+26,85,x+8,85);
   r(x+8,85,18,7,i%2?'#214869':'#2d5e98');r(x+8,84,18,2,ice)
  }
  panel(45,55,55,23,'#204071',ice,navy);label('雨棚',72,67,15,cream);
  panel(355,71,136,111,navy,teal,ink);
  for(let i=0;i<14;i++)r(360,78+i*7,121,5,i%3?teal:'#274a63');
  panel(373,44,87,93,navy,blue,ink);
  r(383,62,66,60,'#18425a');
  for(let j=0;j<3;j++){
   oval(395+j*22,111,10,5,teal);oval(395+j*22,111,8,4,'#18425a')
  }
  oval(413,84,13,13,brass);oval(413,84,8,8,navy);
  line(422,93,445,116,brass,4);line(433,108,428,113,brass,4);
  r(383,49,65,3,ice)
 }
 function school(g){
  const {r,label,panel,poly,oval,line}=g;
  panel(-5,51,147,131,'#805450','#f5bb79',ink);
  panel(3,66,133,86,'#1f5251',brass,plum);
  for(let j=0;j<5;j++){
   r(12,78+j*12,48,1,'#a6dfb945');
   for(let i=0;i<5;i++)r(14+i*9,82+j*12-2*(i%2),4+g.rand(4),2,'#fff8d891')
  }
  oval(96,100,24,4,cream);oval(96,100,22,3,'#1f5251');
  g.path(cream,73,101,77,122,115,122,119,101);
  for(const x of [83,108]){oval(x,127,5,5,cream);oval(x,127,4,4,'#1f5251')}
  r(6,151,124,4,brass);r(36,147,13,4,cream);r(57,143,25,8,plum);
  panel(352,64,144,124,teal,ice,ink);
  for(let j=0;j<3;j++){
   const x=360+39*j;
   panel(x,72,38,87,'#ecb878',gold,navy);r(x+3,75,31,33,'#ffdf95');r(x+2,106,34,4,navy);
   poly('#4f9292',x+2,74,x+2,137,x+12,119,x+19,74);
   r(x+4,139,30,18,plum);r(x+3,137,32,4,rust);
   line(x+19,142,x+23,149,brass,2)
  }
  panel(371,39,81,26,teal,ice,navy);label('夜　校',412,53,15,cream);
  for(let i=0;i<3;i++){r(347-3*i,165+7*i,136+3*i,7,navy);r(347-3*i,165+7*i,136+3*i,2,teal)}
 }
 function skyLamps(g,d){
  const {r,oval,glow,line}=g;
  let x0=-5,y0=-2;
  for(let i=0;i<=5;i++){
   const x=i===5?484:bulbX(i),y=i===5?-1:bulbY(i)-9;
   line(x0,y0,x,y,ink,3);line(x0,y0,x,y,'#50939c');
   x0=x;y0=y
  }
  for(let i=0;i<5;i++){
   const x=bulbX(i),y=bulbY(i),onNow=bit(d.lights,i),col=bulbs[i];
   r(x-3,y-10,8,7,ink);oval(x,y,10,10,ink);oval(x,y,8,8,onNow?col:'#6383a0');
   oval(x,y,6,6,onNow?cream:navy);r(x-4,y-5,4,2,cream);
   if(onNow){
    glow(x,y,34,col+'8c');
    for(const u of [-1,1])line(x+11*u,y+7,x+14*u,y+10,cream,2)
   }
  }
 }
 function journey(g,d,opt){
  const {r,grad,rand,oval,panel,label,glow}=g;
  const progress=opt.motion==='run'?opt.t:1,u=(1-progress)**2;
  const far=Math.round(25*u),near=Math.round(161*u),col=[coral,ice,brass][d.stop];
  r(0,0,480,270,grad(0,191,'#11162f','#363966',d.stop===1?'#567b93':'#e7886b'));
  for(let i=0;i<92;i++)r(rand(480),rand(108),1+rand(2),1,'#fcffe19e');
  oval(307+far,77,16,16,cream);oval(313+far,73,15,15,'#373764');glow(308+far,76,43,'#ffe99433');
  for(let i=-2;i<21;i++){
   const x=far+25*i,y=97+rand(53);
   r(x,y,26,194-y,navy);r(x+2,y-3,17,4,plum);r(x+6,y-7,1,10,ink);
   for(let j=0;j<5;j++)for(let k=0;k<3;k++)r(x+4+7*k,y+4+8*j,4,4,rand(7)?teal:brass)
  }
  r(0,173,480,71,grad(173,71,plum,navy,ink));r(0,179,480,3,col+'88');
  for(let i=0;i<99;i++)r(rand(480),187+rand(43),3+rand(26),1,i%3?col+'5c':'#ecebc93d');
  for(let i=-3;i<9;i++)r(i*62+near,217,32,3,'#ffe89e74');
  g.c.save();g.c.translate(near,0);
  [noodles,shelter,school][d.stop](g);
  g.c.restore();
  skyLamps(g,d);
  g.c.save();
  g.c.translate(-Math.round(367*u),Math.round(2*Math.sin(progress*22)));
  seatArt(g,205,180);lampArt(g,205,49,3,u*.8);
  passenger(g,205,118,2);carriage(g,240,true,-u*21);
  g.c.restore();
  r(0,227,480,43,ink);r(0,229,480,2,teal);
  panel(86,235,308,28,navy,teal,ink);
  label('归途　·　'+stops[d.stop],240,249,18,cream);
  for(const x of [8,402])for(let j=0;j<4;j++){
   panel(x+j*18,243,15,12,teal,ink,'#385569');
   if(j===d.stop)r(x+3+j*18,246,9,6,col)
  }
 }
 function art(c,d,opt={}){
  if(!d.step)return board(c,d,opt);
  const g=QCWorld.ink(c,93);
  if(d.step<3)film(g,d,opt);
  else if(home(d))journey(g,d,opt);
  else overlay(g,d,opt)
 }
 function stamp(el){
  const d=current(),i=Number(el.dataset.slip),c=el.getContext('2d');
  if(S.guest||!integer(i,0,2)||d.step<i+2)return;
  c.imageSmoothingEnabled=false;
  if(i===2){
   // 只夹第一趟车的旧票。重新排灯和换站不改最初回来的那封信。
   const first=QCWorld.paperCanvas();
   art(first.getContext('2d'),{...d,stop:d.first,lights:holes[d.first]});
   c.drawImage(first,0,0,160,90);
   const stub=QCWorld.ink(c,7);
   stub.r(0,74,160,16,ink);stub.label('归途 · '+stops[d.first],80,82,12,cream);
   return
  }
  const g=QCWorld.ink(c,123),col=i?ice:brass;
  g.r(0,0,160,90,ink);g.panel(11,3,138,84,navy,col,teal);
  for(const x of [3,152])for(let j=0;j<6;j++)g.r(x,6+14*j,5,8,cream);
  c.save();c.translate(80,45);c.scale(.58,.58);
  if(i)chalkCup(g,0,-44,3,0);
  else{lampArt(g,0,-62,3);seatArt(g,0,62)}
  c.restore()
 }
 Q.mdrPrint=()=>{
  const d=current();
  if(S.guest||!home(d))return null;
  const sheet=QCWorld.paperCanvas();art(sheet.getContext('2d'),d);
  sheet.dataset.caption='小车的归途灯片 · '+stops[d.stop];
  sheet.setAttribute('aria-label',sheet.dataset.caption+'。'+(d.lights?'第 '+positions(d.lights)+' 盏灯亮着。':'五盏灯都熄了。'));
  return sheet
 };
 const clamp=(n,a,z)=>Math.max(a,Math.min(z,n));
 const yOf=i=>64+66*i;
 const bulbX=i=>72+84*i;
 const bulbY=i=>31-3*(i-2)**2;
 let deskView;
 const live=v=>v&&v===deskView&&!S.guest&&!S.hidden&&!dlg.open&&here().id==='mdrDesk'&&
   v.root.isConnected&&paper.contains(v.root)&&v.root.getClientRects().length>0;
 function canvasHint(v,d){
  if(!d.step){
   const pick=d.pick<0?'尚未拿灯片。':'拿着灯片 '+(d.pick+1)+'，亮点在第 '+positions(dots(d,d.pick))+' 格。';
   return pick+rows[v.row]+'空圈在第 '+positions(holes[v.row])+' 格。数字一至三拿灯片，上下选排，空格翻面，回车插入。三排亮后回车开机。'
  }
  if(d.step<3)return ['蓝','橙'][d.film]+'边，第 '+(d.reels[d.film]+1)+' 格。'+clue(d)+' 数字一或二选片，左右摇片，片尾按空格试放，回车交还。';
  if(d.shift)return '小车在白扣'+(d.shift<0?'左边':'右边')+Math.abs(d.shift)+' 格。左右挪动两扇窗。';
  return clue(d)+(home(d)?'数字一至五点亮各盏灯，左右换站。':'数字一至三选站。')+'回车发车。'
 }
 function draw(v,extra={},d=current()){
  art(v.g,d,{row:v.showRow?v.row:-1,...extra})
 }
 function calm(v){
  cancelAnimationFrame(v.raf);v.raf=0;v.hold=null;
  v.canvas.classList.remove('mdr-holding')
 }
 function animate(v,motion,duration){
  if(QCWorld.still()){
   if(motion==='detail')draw(v,{motion,t:.5});
   return
  }
  const start=performance.now();
  function tick(now){
   if(!live(v)){
    // 弹窗或最小化打断发车时，让柜台停在玩家已经选定的那一站。
    if(v===deskView&&v.root.isConnected&&!S.guest)draw(v);
    v.raf=0;return
   }
   const t=QCWorld.still()?1:clamp((now-start)/duration,0,1);
   if(t===1){draw(v);v.raf=0;return}
   draw(v,{motion,t});
   v.raf=requestAnimationFrame(tick)
  }
  draw(v,{motion,t:0});
  v.raf=requestAnimationFrame(tick)
 }
 function renderDesk(v,feedback='',key='',val=''){
  const {root,canvas}=v,d=current(),n=holes.filter((_,i)=>fits(d,i)).length;
  calm(v);draw(v);
  canvas.setAttribute('aria-label',canvasHint(v,d));
  canvas.title=!d.step?'数字 1～3 选灯片，↑↓ 选排，空格翻面，回车插入或开机':
   d.step<3?'数字 1、2 选片，←→ 摇片，回车交还':
   d.shift?'左右拖动小车，或按 ← → 对齐白扣':home(d)?'数字 1～5 换灯，←→ 换站，回车试跑':'数字 1～3 选站，回车发车';
  canvas.dataset.stage=d.step;
  root.querySelector('.mdr-side b').textContent=['亮灯 '+n+' / 3','空格帽 · 灯里一点红','半行字 · 没把的搪瓷杯','两份「回家」','小车的归途灯片'][d.step];
  root.querySelector('.mdr-msg').textContent=feedback||clue(d);
  root.querySelector('.mdr-keys').innerHTML=panel(d);
  const notes=ports.flatMap((id,i)=>d.step>=i+2?[a(id,['空格帽回信','半行字回信','给你的座位'][i]+' ↗')]:[]);
  if(d.step===1)notes.push(a('mdrLamp','找那张薄纸 ↗'));
  if(d.step===3&&d.shift)notes.push(a('mdrBench','问白线手套 ↗'));
  root.querySelector('.mdr-links').innerHTML=notes.join('');
  if(key){
   const target=Array.from(root.querySelectorAll('button:enabled')).find(el=>el.dataset.act===key&&el.dataset.val===String(val))||root.querySelector('button:enabled');
   target?.focus({preventScroll:true})
  }
 }
 function seat(d,j){
  const old=d.slots.indexOf(d.pick);
  if(old>=0)d.slots[old]=d.slots[j];
  d.slots[j]=d.pick
 }
 function cue(d,j){
  if(lit(d))return clue(d);
  if(fits(d,j))return rows[j]+'亮了。再拿一块。';
  const m=dots(d,d.pick);
  if(reverse(m)===holes[j])return rows[j]+'正好左右反了。点一下这块灯片翻面。';
  const excess=positions(m&~holes[j]),missing=positions(holes[j]&~m);
  return rows[j]+(excess?'第 '+excess+' 格顶住了。':'还空着第 '+missing+' 格。')+'换一排试试。'
 }
 function control(v,k,val='',source='button',extra=-1){
  if(!live(v)||!good(current()))return;
  const i=/^-?[0-4]$/.test(String(val))?Number(val):NaN,d=JSON.parse(JSON.stringify(current()));
  const show=(note='')=>renderDesk(v,note,source==='button'?k:'',val);
  const before=d.step;
  let note='',motion='',duration=380;
  v.showRow=source==='key';
  if(d.step===0){
   if(k==='mdrPick'&&integer(i,0,2))d.pick=i;
   else if(k==='mdrTurn'&&d.pick>=0){
    d.flip^=1<<d.pick;
    const j=d.slots.indexOf(d.pick);
    note=j<0?'灯片 '+(d.pick+1)+' 已翻到'+(bit(d.flip,d.pick)?'背面':'正面')+'，亮点在第 '+positions(dots(d,d.pick))+' 格。':cue(d,j)
   }else if(k==='mdrSlot'&&integer(i,0,2)&&(d.pick>=0||integer(extra,0,2))){
    if(integer(extra,0,2))d.pick=extra;
    seat(d,i);v.row=i;note=cue(d,i);
    if(fits(d,i))motion='hit'
   }else if(k==='mdrLift'&&integer(i,0,2)&&d.slots[i]>=0){
    d.pick=d.slots[i];d.slots[i]=-1
   }else if(k==='mdrPower'&&lit(d)){d.step=1;d.pick=-1}
   else return show(d.pick<0?'先拿一块灯片。':'暗着的那排还没对齐。')
  }else if(d.step<3){
   if(k==='mdrFile'&&integer(i,0,1)&&d.step===1)d.film=i;
   else if(k==='mdrWind'&&i===1&&d.reels[d.film]===3){
    show(d.film?'灯绳垂到凳脚。手一松，里面的红点就亮了。':'车轮一转，半截粉笔又往杯里缩了一下。');
    return animate(v,'detail',740)
   }
   else if(k==='mdrWind'&&Math.abs(i)===1)d.reels[d.film]=clamp(d.reels[d.film]+i,0,3);
   else if(k==='mdrSeek'&&integer(i,0,3))d.reels[d.film]=i;
   else if(k==='mdrGive'){
    if(d.reels[d.film]<3)return show('再摇几格，等片尾亮出来。');
    if(d.step===1&&d.film!==1)return show('空格帽把杯子推回来。我的灯罩里有一点红，你看另一卷？');
    d.step++;d.film=0;
    if(d.step===2)note='空格帽收起了灯。半行字来接会跑的杯子了。'
   }else return;
   if(d.step===before&&d.reels[d.film]===3)motion='last'
  }else if(d.shift&&((k==='mdrMove'&&Math.abs(i)===1)||(k==='mdrSlide'&&integer(i,-3,3)))){
   d.shift=k==='mdrSlide'?i:clamp(d.shift+i,-3,3);
   if(!d.shift){motion='align';duration=500}
  }else if(k==='mdrJoin'&&d.shift)return show('白扣还错着。小车再往'+(d.shift<0?'右':'左')+'挪 '+Math.abs(d.shift)+' 格。');
  else if(k==='mdrStop'&&!d.shift&&integer(i,0,2))d.stop=i;
  else if(k==='mdrBulb'&&home(d)&&integer(i,0,4)){
   d.lights^=1<<i;
   note='第 '+(i+1)+' 盏灯'+(bit(d.lights,i)?'亮':'灭')+'了。修理铺窗边也换了样。'
  }
  else if(k==='mdrRun'&&!d.shift){
   if(d.stop<0)return show('给老师挑一站。');
   if(d.first<0){d.first=d.stop;d.lights=holes[d.stop]}
   else note=['三碗面还冒着热气。老师把筷子在桌上墩了两下。','还是那扇门。这回白线手套先往外拉。','黑板上的杯子还在等人给它补个把手。'][d.stop];
   d.step=4;motion='run';duration=1400
  }else return;
  if(!good(d))return;
  Q.saveAtStreet('mdr',d);
  show(note);
  if(motion)animate(v,motion,duration)
 }
 function action(k,v,btn){
  if(!k.startsWith('mdr'))return false;
  if(deskView&&btn&&!btn.disabled&&btn.closest('.mdr')===deskView.root)control(deskView,k,v);
  return true
 }
 function keyboard(v,e){
  if(!live(v)||e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;
  const d=current(),k=e.key,num=/^[1-5]$/.test(k)?Number(k)-1:-1;
  const horiz=k==='ArrowRight'?1:k==='ArrowLeft'?-1:0;
  if(num<0&&!horiz&&!['ArrowUp','ArrowDown','Enter',' '].includes(k))return;
  e.preventDefault();e.stopPropagation();
  if(e.repeat&&!horiz)return;
  const send=(a0,n)=>control(v,'mdr'+a0,n,'key');
  if(!d.step){
   if(num>=0&&num<3)send('Pick',num);
   if(k==='ArrowUp'||k==='ArrowDown'){
    v.row=(v.row+(k==='ArrowUp'?2:1))%3;v.showRow=true;
    renderDesk(v,rows[v.row]+'，第 '+positions(holes[v.row])+' 格有空圈。回车插入。')
   }
   if(k===' ')send('Turn');
   if(k==='Enter')lit(d)?send('Power'):send('Slot',v.row)
  }else if(d.step<3){
   if(num>=0&&num<2&&d.step===1)send('File',num);
   if(horiz||k===' ')send('Wind',horiz||1);
   if(k==='Enter')send('Give')
  }else if(d.shift){
   if(horiz)send('Move',horiz);
   else if(k==='Enter'||k===' ')send('Join')
  }else{
   if(num>=0)home(d)?send('Bulb',num):num<3&&send('Stop',num);
   if(horiz)send('Stop',d.stop<0?horiz===1?0:2:(d.stop+horiz+3)%3);
   if(k==='Enter'||k===' ')send('Run')
  }
 }
 // 拖到一半只画预览。两指捏合、滚动或移出玻璃时，原来的灯片还留在托盘上。
 function fingers(v){
  const el=v.canvas;
  Q.dragSurface(el);
  const point=e=>{
   const box=el.getBoundingClientRect();
   return {x:Math.round((e.clientX-box.left)*480/box.width),y:Math.round((e.clientY-box.top)*270/box.height)}
  };
  const rowAt=y=>y>=32&&y<229?Math.round((y-64)/66):-1;
  const frameAt=x=>clamp(Math.round((x-66)/72),0,3);
  const bulbAt=x=>clamp(Math.round((x-72)/84),0,4);
  const target=(d,x,y)=>{
   if(!d.step){
    if(y>=226)return x>303?'power':x<184?'turn':'';
    if(rowAt(y)<0)return '';
    return x<211?'chip':x>=224?'slot':''
   }
   if(d.step<3)return x>=348?'give':y<49?'tab':y>207?'wind':'sheet';
   if(d.shift)return 'glass';
   if(home(d))return y<=62?'bulb':'run';
   return y>213?'stop':''
  };
  const isInside=pt=>pt.x>=0&&pt.x<=480&&pt.y>=0&&pt.y<=270;
  const send=(key,n,x)=>control(v,'mdr'+key,n,'touch',x);
  el.onpointerdown=e=>{
   if(!live(v)||e.button!==0)return;
   calm(v);draw(v);
   if(!e.isPrimary)return;
   const {x,y}=point(e),d=current(),kind=target(d,x,y),j=rowAt(y);
   if(!kind)return;
   if(e.pointerType==='mouse')el.focus({preventScroll:true});
   el.setPointerCapture(e.pointerId);
   v.hold={x,y,kind,j,id:e.pointerId,chip:kind==='chip'?j:kind==='slot'?d.slots[j]:-1};
   if(['chip','slot','wind','glass','sheet'].includes(kind))el.classList.add('mdr-holding')
  };
  el.onpointermove=e=>{
   const h=v.hold;
   if(h?.id!==e.pointerId||!live(v))return;
   const pt=point(e),dx=pt.x-h.x;
   if(!isInside(pt))return draw(v);
   const d=current();
   if(Math.hypot(dx,pt.y-h.y)<7)return draw(v);
   if(h.chip>=0){
    const row=pt.x>=224?rowAt(pt.y):-1;
    draw(v,{drag:{chip:h.chip,row,...pt}})
   }else if(h.kind==='wind'){
    const reels=d.reels.slice();
    reels[d.film]=frameAt(pt.x);
    draw(v,{drag:pt},{...d,reels})
   }else if(h.kind==='sheet')draw(v,{drag:pt});
   else if(h.kind==='glass'){
    const offset=clamp(d.shift*43+dx,-129,129);
    draw(v,{offset,drag:pt})
   }
  };
  el.onpointerup=e=>{
   const h=v.hold;
   if(h?.id!==e.pointerId||!live(v))return;
   const pt=point(e),{x,y}=pt,d=current(),kind=target(d,x,y),j=rowAt(y),dx=x-h.x;
   const tap=Math.hypot(dx,y-h.y)<13;
   calm(v);draw(v);
   if(!isInside(pt))return;
   if(!tap&&h.chip>=0){
    if(kind==='slot'&&j>=0)return send('Slot',j,h.chip);
    if(h.kind==='slot'&&kind==='chip')return send('Lift',h.j);
    return
   }
   if(h.kind==='wind'&&x<348)return send('Seek',frameAt(x));
   if(h.kind==='sheet'&&kind==='give')return send('Give');
   if(h.kind==='glass'&&!tap)return send('Slide',clamp(Math.round(d.shift+dx/43),-3,3));
   if(!tap||kind!==h.kind)return;
   if(kind==='chip')return d.pick===j?send('Turn'):send('Pick',j);
   if(kind==='slot'){
    if(d.slots[j]!==-1&&(d.pick<0||d.pick===d.slots[j]))return d.pick<0?send('Pick',d.slots[j]):send('Turn');
    return send('Slot',j)
   }
   if(kind==='turn')return send('Turn');
   if(kind==='power')return send('Power');
   if(kind==='tab')return send('File',x<171?0:1);
   if(kind==='sheet')return send('Wind',d.reels[d.film]===3||x>168?1:-1);
   if(kind==='give')return send('Give');
   if(kind==='glass')return send('Move',x>=240+d.shift*43?1:-1);
   if(kind==='stop')return send('Stop',clamp(Math.floor(x/160),0,2));
   if(kind==='run')return send('Run');
   if(kind==='bulb')send('Bulb',bulbAt(x))
  };
  el.onpointercancel=el.onlostpointercapture=e=>{
   if(v.hold?.id===e.pointerId){calm(v);draw(v)}
  }
 }
 function leave(){
  if(deskView)calm(deskView);
  deskView=undefined
 }
 function hydrate(el){
  el.querySelectorAll('.mdr-stamp').forEach(stamp);
  const root=el.querySelector('.mdr');
  if(!root||S.guest)return;
  leave();
  const canvas=root.querySelector('canvas');
  const v=deskView={root,canvas,row:0,showRow:false,g:canvas.getContext('2d')};
  canvas.onkeydown=e=>keyboard(v,e);
  fingers(v);
  renderDesk(v)
 }
 Q.modules.push({block,action,hydrate,leave})
})();
