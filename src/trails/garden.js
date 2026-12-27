// 给风铃小屋添一条串门的小路。每次都由玩家选种、浇水与送菜，离开多久都不会坏。
(()=>{
 'use strict';
 const A='六楼种瓜',B='薄荷籽',C='风来迟',D='窗帘扣',E='白铜钩',F='折口吸管',G='扁豆荚',H='电波糖';
 function page(id,site,title,author,at,text,board,tags,links,extra={}){
  Q.page(id,site,title,author,at,text,{board,tags,links,...extra});
  return (who,when,line,more=[])=>Q.reply(id,who,when,line,more)
 }
 const neighbors=[['sodSeed',B],['lkrLate',C]];
 const letters=[
  ['lkrHook-7',C,'nbgBeans','豆苗隔着窗户，结识了三只菜盆','风来迟把扇子拴到了豆架上'],
  ['dyrDesk-4',D,'nbgMenu','还真做了一张会换菜名的牌子','窗帘扣把今日菜名挂在了门口'],
  ['sodStraw-3',B,'nbgGate','那道篱笆后来有了一把小钥匙','薄荷籽请你看刚打开的小门']
 ];
 for(const [id,name,to,caption,mail] of letters){
  (Q.more[id]??=[]).push([to,caption]);
  Q.echoPlace(name,t=>!!t.nbg?.book?.length,id,mail)
 }
 const gate=page('nbgGate','pic','小茶缸，绿篱笆，门后还空着三块地',B,'2011-03-14 18:10',
  '小门拔下来拍个正面，能看见四个弯。六楼拿图铺在自己主页下边，跟我说把鼠标放上去三只空盆都能装进来。我看了，怎么只有两只？',
  '主页装饰','头像边框 吸管 栏杆 花盆 茶缸',[['sodStraw-3','头一回借吸管'],['sodSeed','小门当年种着什么'],['nbgDesk','给三只盆种东西']]);
 gate(F,'2011-03-14 18:25','第三只在哪儿？我还要给它补扇小门吗？');
 gate(A,'2011-03-14 18:27','在最右边。把网页往左挪一点。');
 gate(B,'2011-03-14 18:31','我挪完，最左边那只没了。');
 gate(A,'2011-03-14 20:16','好啦，撤了那把大铁锹。');
 gate(B,'2011-03-15 17:20','现在认清了，我拿的那把钥匙只有一粒薄荷籽大。放右边这间合适。');
 gate(F,'2016-05-10 09:11','空的那个茶缸还有用吗？我看见它好几次，里面全是红笔。',[['sodSeed-6','红笔也跟着出来玩']]);

 const air=page('nbgAir','radio','六楼的听众说，有人偷走了他家一锅汤',H,'2011-03-17 19:30',
  '听了五分钟才听出来，是个放在网页上的小菜摊。楼下买饮料的姑娘过来，手一伸，把三个南瓜碰到篮里。六楼下午已经把碗洗好了。',
  '楼上楼下','菜篮子 小游戏 串门 收菜 一锅汤',[['nbgGate','从这扇门进去的'],['nbgSix','洗了碗的人'],['nbgDesk','看看今天能吃什么']]);
 air(B,'2011-03-17 19:35','还没到下班，他在留言板上写，谁来都可以拿。');
 air(A,'2011-03-17 19:38','那行是给你摘一个。后来我也按了一下，嗖的一声，连篮子都带走了。');
 air(F,'2011-03-17 19:50','关键是你洗了几个碗？');
 air(A,'2011-03-17 19:52','三个。');
 air(B,'2011-03-17 20:03','这样吧，我在外头雇你浇水。收上来的我给你报菜，你给我掀锅。');
 air(H,'2011-03-17 20:09','门房给你们打来电话，今晚真的有汤，在楼下。');

 const beans=page('nbgBeans','dv','隔壁的花又够过来了，先让它照一次正脸',C,'2021-10-11 09:15',
  '窗户推开一半，摆在左边的花转了个身。我急着录给他看，画面晃了好几下。我俩的手在半中间碰到一块，两边都开了水壶。',
  '窗台日记','牵牛花 借水 邻居 豆苗 豌豆',[['lkrHook-7','昨天还在摸人家背面'],['nbgAir','有人来摘菜'],['nbgDesk','提着水壶串个门']]);
 beans(E,'2021-10-11 09:41','我手伸出去是拦一拦。下面刚洗好一床被面。');
 beans(C,'2021-10-11 10:28','你手里小钩比昨天长了一指头。');
 beans(E,'2021-10-11 10:36','上面绕了根豆须，剪下来给你当扇穗？');
 beans(A,'2021-10-12 08:55','捎个水壶的图给我。以前那三个盆还在，正好两边各站一位。');
 beans(B,'2021-10-12 12:18','要浇几个盆？别一下子都接到我这边来。');
 beans(C,'2023-08-17 07:28','蜜蜂也过来两只。我拿扇子遮了一会儿太阳，它俩没个准点，哪盆都光顾一趟。',[['lkrHook-8','天刚亮就来串门了']]);

 const menu=page('nbgMenu','press','借来那张小纸屋，屋檐下先写一道菜',D,'2023-08-17 11:36',
  '我把正面空出来，让隔壁三家商量。两位说吃豆子，一位说吃南瓜。我站在帘子里面只能看见字的背面，把豆看成了一张四条腿的桌子。',
  '读者灶台','门口菜单 阳台食堂 菜牌 报菜名',[['dyrDesk-4','报尾留的空地方'],['ocmTop','以前有人把菜单塞进一条鱼里'], ['nbgBeans','站在左边的两位'],['nbgDesk','提一篮到门口']]);
 menu(G,'2023-08-17 11:52','我摊头有两张桌子。说实话，吃什么我还没想好。');
 menu(D,'2023-08-17 12:02','你们先往小屋的三个盆里种。我跟着写，写完就挂在原来那一楼。');
 menu(A,'2023-08-17 12:07','三只盆都种一样的成不成？');
 menu(D,'2023-08-17 12:09','你在电台拿走那三个南瓜的账，今天终于能平了。');
 menu(G,'2023-08-17 12:14','拿走的是楼下。他是洗碗的。');

 const desk=page('nbgDesk','home','三盆小灶 · 阳台菜园',A,'2023-08-17 13:08',
  '挑菜籽，再点空盆。点嫩苗能浇水，点熟果能收菜。凑一篮，隔壁就给你挂菜牌。',
  '邻居小游戏','网页农场 网页农厂 好友农场 偷菜 阳台菜园 农场游戏 种菜 浇菜 菜地 网页游戏 社区游戏 虚拟农场 三盆小灶',[['nbgMenu','谁在窗帘后头写字'],['nbgGate','茶缸边的绿篱笆'],['nbgBeans','牵牛花转过来啦']],{skin:'lemon'});
 desk(E,'2023-08-17 13:12','三盆都点过了。我这把水壶底子圆，一提起来淋了两家。');
 desk(C,'2023-08-17 13:31','要我帮忙就来敲门。手板搁桌子上有一会儿了。');
 desk(B,'2023-08-17 13:34','我给你们守门。如今只认你手里的小篮子，谁也不能替你收。');
 desk(D,'2023-08-17 14:07','窗口挺小，一次给你挑三个。收完再种，不必来擦黑板。');
 desk(A,'2023-08-17 14:09','菜牌留着给你装订。我试着把两盆交换位置，写出来的菜名还是原来那个。');
 Q.people[A]={id:'nbgSix',ico:'fish',sig:'水先留给最小的那盆。',online:'楼下收完被子',hobby:'在旧显示器里种南瓜，拿废鼠标垫给花盆接水',friends:[B,F,C,E],avatars:['2011 鼠标垫上的南瓜','2016 一把两头流水的壶','2023 篱笆上架着一颗番茄']};
 Q.doorbell.nbgSix=['我在洗碗，你来数数几个人。','把路过的也算上。','那三个盆都带上吧。借到一口大锅，今晚端得下。','nbgAir-4','当年洗了几个碗'];
 const six=page('nbgSix','home','楼房里哪里有泥，我想借一点',A,'2011-03-12 16:18',
  '气窗下面三只空花盆。懒得往上背土，先在电脑上画好。楼下一看就叫我把花盆送下去，说她早两年就种出来了。她以为我说的是薄荷。',
  '六楼北窗','盆栽 鼠标垫 旧显示器',[['nbgGate','楼下那道门'],['nbgAir','播到最后来的电话'],['nbgDesk','来我家窗台看看']],{skin:'pixel'});
 six(B,'2011-03-12 16:29','我说的泥！薄荷我得拿去压汽水纸。');
 six(F,'2011-03-12 17:07','她那份泥是喝过的茶叶，还能给你匀一点儿。');
 six(A,'2011-03-13 06:27','抱到一半，停在三楼。三楼门口也有个花盆。');
 six(A,'2016-05-10 15:10','水壶的嘴裂了一道小口，同时浇两盆。');
 six(A,'2021-10-12 11:29','再加一个弯，手够不到的地方，等隔壁过来搭把手。');
 six(A,'2023-08-17 08:10','窗下的篱笆晒得直打晃。中间添一根，等番茄长大压着。');

 const meals={
  '000':['三碗番茄面','面条在底下。第一个来的人把番茄吃完，才发现碗还没空。'],
  '001':['豌豆红汤','舀一勺看看，三颗绿的正绕着一块红的赛跑。'],
  '002':['南瓜盅炖番茄','窗帘扣缝了一块隔热垫，瓜太圆，最后还是得两个人端。'],
  '011':['豆饭浇红汁','米饭倒扣成一座小山。红汁从山上流下来，冲跑了一粒豆子。'],
  '012':['三家炒年糕','三户人家各拿一双筷子，刚好都能夹到自己种的。'],
  '022':['茄汁南瓜饼','饼上的笑脸出自卖汽水的小姑娘。挤到第二张，鼻子就没有了。'],
  '111':['青珠子烧豆腐','扁豆荚说豆腐他出，碗里那几颗青珠子得留给他数一数。'],
  '112':['豆蓉南瓜船','小船从长桌这头送出去，回来的时候多了一根黄瓜刻的桨。'],
  '122':['金瓜烩豌豆','豌豆沉在最底下，替你留了把长柄勺。'],
  '222':['六楼的南瓜汤','三个碗一起洗好了。这回让洗碗的人先喝第一碗。']
 };
 const crop=['番茄','豌豆','南瓜'];
 const batch=s=>s.pots.map(n=>n-10).sort().join('');
 const ready=s=>s.pots.every(n=>n>=10);
 const wet=s=>s.pots.some(n=>n>0&&n<10&&n%3);
 const blank=()=>({pots:[0,0,0],helped:0,seed:0,book:[],sent:false});
 Q.goodGarden=s=>!!s&&Array.isArray(s.pots)&&s.pots.length===3&&s.pots.every(n=>Number.isInteger(n)&&n>=0&&n<=12)&&
  [0,1,2].includes(s.seed)&&[0,1,2,3].includes(s.helped)&&Array.isArray(s.book)&&s.book.length<=10&&
  new Set(s.book).size===s.book.length&&s.book.every(x=>typeof x==='string'&&owns(meals,x))&&
  typeof s.sent==='boolean'&&(!s.sent||ready(s)&&s.book[0]===batch(s));
 const state=()=>!S.guest&&Q.goodGarden(S.tasks.nbg)?S.tasks.nbg:blank();

 const ink='#342643',pine='#215246',sage='#38804f',grass='#83b94d',light='#d1dc68',berry='#ca3d42',red='#fc6450',honey='#ffad3d',sun='#ffda60',cream='#ffecb0',milk='#fffbe2',clay='#ad5340',sky='#73b9d9',violet='#7064af';
 function produce(g,type,x,y){
  const {box,dot,line,pt,poly}=g;
  if(type===0){
   dot(x,y,8,7,ink);dot(x,y,7,6,berry);dot(x-1,y-1,5,4,red);dot(x-3,y-2,2,1,cream);
   line(x-4,y-5,x+4,y-4,pine,2);line(x,y-4,x+2,y-8,sage,2)
  }else if(type===1){
   line(x-7,y+4,x+7,y-4,pine,9);line(x-7,y+3,x+7,y-5,grass,7);
   for(let i=-1;i<=1;i++){dot(x+i*6,y-i*3,3,3,sage);dot(x+i*6-1,y-i*3-1,2,2,light)}
   line(x+7,y-5,x+10,y-8,sage,2)
  }else{
   box(x-1,y-11,3,8,pine);dot(x,y,11,8,ink);
   for(let i of [-1,1,0]){
    dot(x+i*5,y,5,7,clay);dot(x+i*5,y,4,6,honey);box(x+i*5-2,y-4,2,3,sun)
   }
  }
 }
 function can({box,dot,poly,line},x,y){
  dot(x+8,y,7,7,pine);dot(x+8,y,4,4,cream);poly(pine,[x-6,y,x-13,y-7,x-15,y-4,x-7,y+6]);
  box(x-9,y-6,18,15,ink);box(x-8,y-5,16,13,sage);box(x-7,y-4,3,11,grass);box(x-10,y-7,20,2,pine);
  line(x-16,y-4,x-13,y-8,honey,2);box(x+2,y-1,3,4,cream)
 }
 function building(g,n){
  const {box,dot,pt,line}=g;
  box(0,0,72,95,'#aacfe0');box(0,13,72,23,'#b3dedc');box(0,36,72,18,'#ffdbb8');
  if(n===2){dot(49,14,10,10,'#ffeca3');dot(49,14,8,8,milk)}
  for(const a of [6,20,39]){
   const x=(a*2+n*27)%80-6,y=4+(a+9*n)%21;
   dot(x,y,10,3,'#ebf1db');dot(x-3,y-2,4,3,milk)
  }
  for(let j=0;j<7;j++){
   const x=j*12-2,y=29+((j+6*n)*17)%20;
   box(x,y,13,48,[violet,'#6379a1','#897497'][j%3]);box(x-1,y-1,15,2,'#4a547a');
   for(let h=y+4;h<60;h+=7){box(x+2,h,3,4,j%2?sky:cream);box(x+7,h,3,4,'#46527c')}
   if(j===1||j===5){line(x+7,y-2,x+7,y-10,ink);box(x+3,y-8,9,1,ink)}
  }
  const shades=['#f39878','#85bca2','#6c9fab'];
  box(0,54,72,5,pine);box(0,55,72,3,cream);box(0,59,72,25,'#83a1a3');
  for(let x=3;x<72;x+=12){box(x,58,3,23,pine);box(x,58,1,23,cream)}
  box(0,76,72,19,clay);box(0,76,72,3,'#f7cca2');box(0,79,72,3,'#de7b57');
  const tint=shades[n];
  dot(36,89,29,4,'#80345199');
  box(14,65,44,23,ink);box(16,67,40,19,tint);box(18,68,3,13,cream);
  box(11,61,50,8,ink);box(13,62,46,5,tint);box(13,63,30,1,milk);
  dot(36,61,22,4,ink);dot(36,61,20,3,'#764339');
  for(let x=19;x<56;x+=5)pt(x,60+x%3,honey);
  box(28,71,16,10,cream);box(30,73,12,6,pine);
  for(let i=0;i<=n;i++)box(35+i*4-2*n,74,2,4,milk)
 }
 function drawPot(g,n,index){
  const {box,dot,line,star,pt}=g;
  building(g,index);
  if(!n){
   line(44,59,44,43,wood,2);box(34,36,21,12,ink);box(35,37,19,10,cream);
   box(39,41,11,2,sage);box(43,38,3,8,sage);return
  }
  if(n>=10){box(22,55,29,6,cream);produce(g,n-10,36,46);star(25,39,cream,2);star(48,47,milk,2);return}
  const q=(n-1)%3,kind=Math.floor((n-1)/3),height=[14,31,40][q];
  line(36,61,35,60-height,pine,3);
  for(let k=0;k<=q;k++){
   const y=54-k*12;
   for(let d of [-1,1]){
    const x=36+d*(8+2*k),b=y+(d===1?1:-3);
    line(36,y+3,x,b,pine,2);dot(x,b,8,5,pine);dot(x,b-1,7,4,sage);line(x-4,b+1,x+4,b-3,grass,2);pt(x-3,b-3,light)
   }
  }
  if(q===1){
   for(let t of [-1,1]){
    const x=36+t*7,y=28+t*3;
    for(let i=0;i<5;i++)dot(x+Math.round(Math.sin(i*1.257)*4),y+Math.round(Math.cos(i*1.257)*4),3,3,milk);
    dot(x,y,3,3,kind===1?violet:kind===0?sun:honey)
   }
  }else if(q===2){
   produce(g,kind,24,43);produce(g,kind,45,34);produce(g,kind,30,22);
   dot(56,14,4,3,ink);box(54,12,3,5,sun);dot(53,10,3,2,milk);dot(58,11,2,2,cream)
  }
 }
 const wood='#89553b';
 function basket(g,recipe){
  const {box,dot,line}=g;
  box(0,0,72,48,cream);dot(36,42,31,4,'#dda169');
  line(13,37,24,8,wood,3);line(24,8,49,8,wood,3);line(49,8,59,36,wood,3);
  for(let i=0;i<3;i++)produce(g,+recipe[i],18+i*18,i===1?16:22);
  box(8,26,56,15,wood);box(6,25,60,4,clay);
  for(let j=0;j<9;j++){box(10+j*6,29,4,11,honey);box(10+j*6,33,4,2,cream)}
 }
 Q.portrait('鼠标垫上的南瓜',g=>{g.box(1,9,30,19,ink);g.box(2,10,28,17,sky);produce(g,2,16,16)});
 Q.portrait('一把两头流水的壶',g=>{g.box(1,1,30,30,cream);can(g,16,16);g.line(24,15,29,9,pine,3);g.dot(29,15,1,2,sky);g.dot(3,15,1,2,sky)});
 Q.portrait('篱笆上架着一颗番茄',g=>{
  for(let i=2;i<31;i+=5)g.box(i,12,3,17,pine);
  g.box(1,17,30,3,grass);produce(g,0,15,14)
 });
 Q.gardenPrint=()=>{
  const s=state();
  if(!s.book.length)return;
  const c=document.createElement('canvas'),g=art(c,72,72);g.box(0,0,72,72,cream);
  g.ctx.translate(0,12);basket(g,s.book[0]);return c
 };

 const picture=(v,alt='')=>`<canvas data-nbg="${v}" ${alt?'role="img" aria-label="'+alt+'"':'aria-hidden="true"'}></canvas>`;
 function key(k,label,i='',more=''){
  return `<button type="button" data-act="nbg${k}" data-val="${i}" class="nbg-key" ${more}>${label}</button>`
 }
 function pots(s){
  return `<div class="nbg-pots" role="group" aria-label="阳台的三个盆">${s.pots.map((n,i)=>{
   const c=crop[n>=10?n-10:n?Math.floor((n-1)/3):s.seed],label=!n?'种'+c:n>=10?c+'入篮':n%3?n%3===1?'浇一次水':'再浇一次':'收'+c;
   return `<button type="button" data-act="nbgPot" data-val="${i}" class="nbg-pot" aria-label="第${i+1}盆，${n&&n<10&&n%3?c+'，':''}${label}" ${n>=10?'disabled':''}>${picture(i+'-'+n)}<span>${label}</span></button>`
  }).join('')}</div>`
 }
 function panel(s){
  const count=s.pots.filter(n=>n>=10).length,code=batch(s),book=here().nbgBook&&s.book.length;
  const journal=s.book.length?key('Book','菜谱 '+s.book.length+'/10','','aria-expanded="'+!!book+'"'):'';
  let side;
  if(s.sent){
   side=`<div class="nbg-gift">${picture('b'+code,'送出的一篮菜')}<strong>${meals[code][0]}</strong>
    <p role="status">${meals[code][1]}</p>
    <div class="nbg-row">${letters.map(([id,who])=>a(id,who)).join('')}</div>
    <div class="nbg-row">${key('Again','再种一篮')+journal}</div></div>`
  }else if(ready(s)){
   side=`<div class="nbg-send">${picture('b'+code,'刚摘的一篮菜')}<p role="status">收齐啦。送到楼下，看看三家人商量出什么菜名。</p>
    <div class="nbg-row">${key('Send','送去开饭')+journal}</div></div>`
  }else{
   const empty=s.pots.includes(0),need=wet(s),tip=empty?'挑好菜籽，点空盆。':need?s.helped===3?'接着点苗浇水。':'点苗浇水，或去邻居家借壶。':'熟啦。点挂果的盆，把菜收到篮里。';
   const visits=neighbors.map(([,name],i)=>s.helped&(1<<i)?`<span>${name}浇过了</span>`:key('Visit','去找'+name,i)).join('');
   side=`<div class="nbg-side"><strong>六楼阳台　·　已收 ${count}/3</strong>
    ${empty?`<div class="nbg-row" role="group" aria-label="挑菜籽">${crop.map((c,i)=>key('Seed',picture('s'+i)+c,i,'aria-pressed="'+(i===s.seed)+'"')).join('')}</div>`:''}
    <p role="status">${tip}${empty?'每盆浇两次水就熟。':''}</p>
    ${need&&s.helped!==3?`<div class="nbg-row">${visits}</div><small>每家能帮一次，一壶浇遍所有青苗。</small>`:need?'':`<small>关掉网页，菜也不会坏。</small>`}
    ${journal?`<div class="nbg-row">${journal}</div>`:''}</div>`
  }
  return pots(s)+side+(book?`<div class="nbg-book"><strong>窗帘扣的手写菜单</strong><ol>${s.book.map(x=>`<li><b>${meals[x][0]}</b>　${[...x].map(i=>crop[i]).join('、')}<br>${meals[x][1]}</li>`).join('')}</ol></div>`:'')
 }
 function block(r){
  const s=state();
  if(r.id==='nbgDesk'&&!S.guest)return `<section class="nbg" aria-label="三盆小灶">${panel(s)}</section>`;
  if(['nbgDesk','nbgBeans','nbgGate','nbgAir','nbgMenu'].includes(r.id)){
   const i={nbgDesk:3,nbgBeans:6,nbgGate:1,nbgAir:9,nbgMenu:5}[r.id];
   return `<figure class="nbg-sample">${picture('1-'+i,'窗台上的'+crop[Math.floor((i-1)/3)])}<figcaption>六楼发来的小图。${r.id==='nbgDesk'?'回校对席就能种上三盆。':a('nbgDesk','去阳台种一盆')}</figcaption></figure>`
  }
  if(S.guest)return '';
  const i=neighbors.findIndex(([id])=>id===r.id);
  if(i>=0&&s.pots.some(Boolean)&&!s.sent){
   const used=s.helped&(1<<i),line=used?'我那壶水给你浇过了。':!wet(s)?'没见着要浇水的嫩苗。':i?'我多拐了一个弯，壶嘴够得着你那儿。':'我接了满满一壶。趁我还没泡茶，要用吗？';
   return `<aside class="nbg-visit">${picture('w')}<div><strong>${neighbors[i][1]}在窗台边</strong><p>${line}</p>
   <div class="nbg-row">${!used&&wet(s)?key('Help','帮我浇一轮',i):''}${a('nbgDesk','回到阳台')}</div></div></aside>`
  }
  const j=letters.findIndex(([id])=>id===r.id);
  if(j<0||!s.book.length)return '';
  const dish=s.book[0],line=['扇子拴到豆架上了。进屋走几步，闻见菜香就知道哪桌。','今日的菜名挂在这里。纸屋门太小，最后一个字写到屋檐上去了。','篱笆上新开了扇小门。筷子能伸进来，正好夹一口。'][j];
  return `<aside class="nbg-letter">${picture('b'+dish,'邻居们收到了菜篮')}<div><b>${letters[j][1]}　·　${meals[dish][0]}</b><p>${line}</p>${a('nbgDesk','回小灶翻菜牌')}</div></aside>`
 }
 function hydrate(root){
  for(const c of root.querySelectorAll('canvas[data-nbg]')){
   const v=c.dataset.nbg;
   if(v==='w')can(art(c,32,32),16,16);
   else if(v[0]==='b')basket(art(c,72,48),v.slice(1));
   else if(v[0]==='s')produce(art(c,26,24),+v[1],13,13);
   else drawPot(art(c,72,95),+v.slice(2),+v[0])
  }
 }
 function action(k,val,trigger){
  if(!k.startsWith('nbg'))return false;
  if(S.guest)return true;
  const i=+val,root=trigger.closest('.nbg');let s=state(),focus='[data-act=nbgPot]:enabled';
  if(k==='nbgHelp'){
   if(here().id!==neighbors[i]?.[0]||s.sent||s.helped&(1<<i)||!wet(s))return true;
   s.helped|=1<<i;s.pots=s.pots.map(n=>n>0&&n<10&&n%3?n+1:n);S.tasks.nbg=s;
   go('nbgDesk');focusChoice(paper.querySelector(focus));return true
  }
  if(!root||here().id!=='nbgDesk')return true;
  if(k==='nbgBook'&&s.book.length){
   here().nbgBook=!here().nbgBook;focus='[data-act=nbgBook]'
  }else if(k==='nbgAgain'&&s.sent){s={...blank(),book:s.book};here().nbgBook=false}
  else if(s.sent)return true;
  else if(k==='nbgSeed'&&crop[i]){
   s.seed=i;focus='[data-act=nbgSeed][aria-pressed=true]'
  }else if(k==='nbgPot'&&crop[i]){
   const n=s.pots[i];if(n>=10)return true;
   s.pots[i]=!n?1+s.seed*3:n%3?n+1:10+Math.floor((n-1)/3);
   if(s.pots[i]<10)focus+='[data-val="'+i+'"]';
   else if(ready(s))focus='[data-act=nbgSend]'
  }else if(k==='nbgVisit'&&neighbors[i]&&wet(s)&&!(s.helped&(1<<i))){
   go(neighbors[i][0]);const box=paper.querySelector('.nbg-visit');
   box?.scrollIntoView({block:'center'});focusChoice(box?.querySelector('[data-act=nbgHelp]'));return true
  }else if(k==='nbgSend'&&ready(s)){
   const dish=batch(s);s.book=[dish,...s.book.filter(x=>x!==dish)];s.sent=true;here().nbgBook=false;focus='.nbg-gift [data-go]'
  }else return true;
  S.tasks.nbg=s;root.innerHTML=panel(s);hydrate(root);focusChoice(root.querySelector(focus));
  if(root.offsetHeight+6<paper.clientHeight)root.scrollIntoView({block:'nearest'});
  persist();return true
 }
 Q.modules.push({block,hydrate,action})
})();
