// 纸娃娃的两面。发样、衣裳、手里的东西和衬纸都由同一张小画板画出来。
(()=>{
 'use strict';
 const A='小翻领',B='梧桐哨',C='水纹纸',D='海鸥夹',E='木刨花',F='贝壳扣',G='双线缝',H='蓝围脖';
 function page(id,site,title,who,at,text,board,tags,links,extra={}){
  Q.page(id,site,title,who,at,text,{board,tags,links,...extra});
  return (writer,time,body,more=[])=>Q.reply(id,writer,time,body,more)
 }
 (Q.more['hctSample-5']??=[]).push(['dlxCurl','梧桐哨抱来了要烫头的那一位']);
 (Q.more['btlPaper-7']??=[]).push(['dlxEar','纸铺送去小翻领家的那一角']);
 Q.echoPlace(B,t=>!!t.dlx?.print,'hctSample-5','梧桐哨把你的头像摆在了镜子前');
 Q.echoPlace(C,t=>!!t.dlx?.print,'btlPaper-7','水纹纸请你看看墙上那排空信封');

 Q.people[A]={id:'dlxHut',ico:'star',sig:'今天也给铅笔穿一件。',online:'在晾衣架旁边对色',hobby:'画小尺寸的衣服，拆旧领子给笔尖缝帽子',friends:[B,C,G,D],avatars:['2012 一颗花扣压住格子领','2014 木梳上的三个卷','2022 站稳了的小翻领']};
 Q.doorbell.dlxHut=['有只袖子丢在你门口。','我去拿另一只凑一对。','别忙，缝在一块正好当长筒袜。明天给纸娃娃看。','dlxTape-3','原来多了一只袖口'];
 const hut=page('dlxHut','home','送一套小衣裳，自己带脸过来',A,'2012-02-12 17:11',
  '练习本后皮有六条裙子，第一条画在乘法表上，太短了，一坐下能看见七八五十六。余下五条描进电脑，裁成方块。你发一张光着脑门的小头像过来，我替你套上。',
  '衣架边的电脑','手绘衣裳 小头像 装扮铺 练习本',[['dlxTape','那天怎么把袖子放反了'],['dlxCurl','去借几个卷儿'],['dlxDesk','现在能自己试啦']],{skin:'lemon'});
 hut(B,'2012-02-12 17:29','等我把她头上两根面条拿掉再照。');
 hut(E,'2012-02-12 17:57','够呛，前天看她，已经粘住了。',[['mrbWood-1','第一次烫发的材料']]);
 hut(A,'2012-02-13 12:14','那就连着拍，正缺卷头发的。');
 hut(G,'2012-02-13 20:37','右边那条袖子让我拿去画袜子了。扣子缝袜口，能挂床沿上。');
 hut(B,'2012-02-13 20:46','图传好了。你把衣裳给我也发一件，我在纸上给她穿一回。');
 hut(A,'2022-05-02 10:10','我翻过来了。你送来的纸人怎么长着三只耳朵？',[['dlxEar','那只多出来的']]);

 const tape=page('dlxTape','dv','录屏求救，一抬左手就跟自己打架',A,'2012-02-15 22:03',
  '原图在左边，预览在右边。请看我把袖子拖过去，松手。多了一只手！再点小眼睛，多出来的手没了，手里的铅笔悬在半空。录了四回，每回都这样。',
  '画画班交换带','屏幕录像 图层 手绘纸样 闪动头像',[['dlxHut','一套小衣裳'],['dlxDesk','试试改好的两层纸']]);
 tape(B,'2012-02-15 22:15','我试过把铅笔擦掉。她正好拿着我想要的那把勺。');
 tape(G,'2012-02-15 22:23','你一件上衣有几只袖子？');
 tape(A,'2012-02-15 22:27','我服了。上衣连手描了一遍，后来又在手里补一只袖口。');
 tape(D,'2012-02-16 08:17','小窗里那个举着勺的，给我留着行不？我想知道长头发能不能盖住勺。');
 tape(B,'2012-02-16 09:02','她照镜子呢。师傅帮我看看刘海，右边比昨天还塌，你要收工了我就明天问。');
 tape(A,'2012-02-16 19:42','录屏留在这儿献丑。以后有人多长手，来找我。头发归隔壁管。',[['dlxCurl','后来师傅攒了几种发样']]);

 const curl=page('dlxCurl','pic','请看这张侧脸，剪到衣领上头一指宽',B,'2014-09-06 15:24',
  '镜子跟前站不住，先拿一本菜谱托着后脑勺。她没肩膀，算到头发往回打卷的地方，就算脖子到头了。海鸥夹师傅说，客人来得太平，搁桌子上谈。',
  '拐角发样','烫发 毛线 卷发 手绘侧脸',[['hctSample-5','跟师傅约的下午'],['dlxTape','举着铅笔的小窗'],['dlxDesk','在相纸上试头发']]);
 curl(D,'2014-09-06 15:42','我当时说的太平是指上一位客人剪了半个钟头，安安静静的。');
 curl(B,'2014-09-06 15:50','那位客人一低头就顶到菜谱。');
 curl(A,'2014-09-07 09:08','样子收到。卷的那款在头像里只剩三个圈儿，够了吗？');
 curl(D,'2014-09-07 10:04','第三个口朝下，别让它绕回去。');
 curl(H,'2019-05-20 11:02','借您这三个圈，给南门店里的厨师理理头发。',[['crnLock','厨师上班了']]);
 curl(B,'2022-05-03 18:27','她下回去就能自己坐好。记住哪边短点儿就成。',[['dlxEar','这回的靠背挺结实']]);

 const ear=page('dlxEar','room','纸铺收样簿 · 有只耳朵没画在脸上',C,'2022-05-02 09:04',
  '取来柜台底下那张水纹纸，压平，右角还是要翘。隔壁说这张借出去过。收样袋里多了一双隔着窗打招呼的小鞋，鞋跟正好卡在折印上。',
  '栖川纸铺','纸耳朵 纸托 折痕 展柜 样纸',[['btlPaper-7','昨天发现的折角'],['dlxDesk','试着翻过来'],['dlxHut-6','是谁在数耳朵']]);
 ear(B,'2022-05-02 09:31','那张是我借过的。还的时候给你把纸压了两天。');
 ear(C,'2022-05-02 09:44','我就说怎么会有本菜谱在这儿。');
 ear(A,'2022-05-02 10:09','我这张纸人背后也粘着一只。粘得真结实。');
 ear(B,'2022-05-02 10:19','明天把你们的都带来。我给她照张侧面，看见了就明白。');
 ear(F,'2022-06-07 13:40','那把小镜子能借我看看吗？有个长柄我得再量一次。',[['btlSpoon-2','镜子一长一短']]);
 ear(C,'2022-06-08 12:44','我在她脚底下压了几张空信封。脚后跟儿小，别从柜缝里掉下去。');

 const desk=page('dlxDesk','pic','小翻领的方格衣橱 · 纸娃娃换装',A,'2022-06-09 13:16',
  '给她搭一套头像，翻到背面，看看多出来的那只耳朵能派什么用场。',
  '手绘头像铺','头像装扮 头象装扮 换装游戏 纸娃娃换装 换装小游戏 像素换装 装扮空间 小翻领 头像制作 纸人换衣',[['dlxCurl','卷发怎么只剩三个圈'],['dlxEar','晒两天还翘的纸角'],['dlxHut','给小翻领送袖子']]);
 desk(B,'2022-06-09 13:29','这回她有两只勺了。有一阵只有一把，每次照镜子都得把手举到脑门。');
 desk(A,'2022-06-09 13:46','我拿她试过了。方的放小屋里，长条的做书签，分开用。');
 desk(C,'2022-06-09 15:18','那张蓝的最底下有一行细墨，是我家河对面的屋顶。');
 desk(E,'2022-06-10 06:22','颜色随你。我早晨来，谁都没挑那件黄围裙，先替它喊一声。');
 desk(B,'2022-06-10 12:02','我穿了三回。今天去学校门卫室，让她替我坐在窗口半天。');

 const ink='#3c2849',plum='#79416a',paperWhite='#fff9dc',white='#fffaf5',cream='#ffe2af',pink='#ef716f',gold='#ffbf48',sea='#176779',mint='#67d4c4',blue='#488bc3',tea='#a06142';
 const hair=[['#553246','#9e4a3c','#ee9555'],['#252242','#45356f','#9282ca'],['#842b36','#e05b43','#ffa967'],['#783c53','#bd7342','#ffcc5d']];
 const clothes=[[plum,'#e45171','#ff976e'],['#214469','#278489','#6ed7bc'],['#6f413c','#ef983c','#ffdc66'],['#3e3577','#665cae','#b1b5ed']];
 function pattern(g,kind){
  const {box,star,line,dot,pt}=g;
  const [main,tone,lit]=[['#f49fa5','#fbc2b0','#ffdcc1'],['#489fb9','#72cada','#b9f0de'],['#413770','#684c95','#9562a2'],['#f1c064','#f8d57c','#ffe7a9']][kind];
  box(0,0,96,96,main);
  if(kind===0){
   for(let i=0;i<96;i+=12){
    box(i,0,6,96,tone);box(0,i,96,6,tone);
    for(let j=0;j<96;j+=12)box(i,j,6,6,lit)
   }
  }else if(kind===1){
   for(let y=0;y<96;y+=8)for(let x=-6;x<96;x+=12){
    const r=x+y%16;
    box(r,y,8,2,tone);box(r+2,y-1,4,1,lit);box(r+9,y+2,3,2,tone)
   }
   for(let x=0;x<96;x+=10){box(x,82,11,11,sea);line(x,81,x+5,76,sea,2);line(x+5,76,x+10,81,sea,2);box(x+4,82,2,3,gold)}
  }else if(kind===2){
   for(let i=0;i<5;i++)box(0,26+i*12,96,12,i<3?tone:lit);
   dot(77,19,10,10,cream);dot(73,15,10,10,main);
   for(let i=0;i<55;i++)pt(3+i*29%89,2+i*i*11%72,white);
  }else{
   for(let i=-20;i<178;i+=11){line(i,0,i-96,96,tone,6);line(i+3,0,i-93,96,lit,1)}
  }
  for(const [x,y] of [[15,16],[83,42],[10,67],[72,73],[64,7]])star(x,y,kind===2?gold:white,x%3+1);
  for(let i=2;i<94;i+=5){box(i,2,3,1,white);box(i,93,3,1,white);box(2,i,1,3,white);box(93,i,1,3,white)}
 }
 function doll(g,pick,back=false,folded=false){
  const {box,dot,line,poly,star,pt}=g;
  const [h,o,p,k]=pick,[edge,shade,light]=hair[h],[seam,fabric,trim]=clothes[o];
  const skin='#ffd3ab',blush='#f48d7e';
  pattern(g,k);
  dot(48,86,32,4,'#4e224f46');
  if(folded){poly(ink,[56,51,67,84,85,84]);poly(cream,[59,56,68,82,81,82]);line(70,80,76,80,tea)}
  // 白边、脚和背后的粘纸襻
  dot(48,31,28,26,paperWhite);poly(paperWhite,[31,41,64,41,72,75,24,75]);
  for(let d of [-1,1]){
   const x=48+d*8;
   box(x-6,67,13,20,paperWhite);box(x-4,69,9,14,ink);box(x-3,71,7,10,cream);box(x-3,74,7,2,pink);
   dot(x+d,82,6,3,ink);box(x-3,81,7,2,seam);pt(x-2,81,white);
   line(48+d*14,47,48+d*22,60,paperWhite,12)
  }
  if(back){
   dot(48,31,25,23,tea);dot(48,31,24,22,'#e6b589');
   poly(tea,[35,45,61,45,68,72,28,72]);poly(cream,[36,45,60,45,66,70,30,70]);
   for(let y=17;y<65;y+=6)box(32,y,32,1,'#b1655d75');
   for(let x=35;x<60;x+=4)box(x,35,2,1,plum);
   poly(ink,[33,37,62,37,80,78,46,78]);poly(paperWhite,[35,38,61,38,78,76,47,76]);
   for(let x=38;x<64;x+=4)box(x,42,2,1,pink);
   for(let y=50;y<69;y+=5)line(46+(y-50)*.3,y,61+(y-50)*.3,y,tea);
   line(81,48,69,41,plum,2);line(69,41,75,41,plum,2);line(69,41,70,47,plum,2);
   dot(76,73,5,5,pink);star(76,73,cream,3);return
  }
  // 远侧发束
  if(h===1)for(const x of [25,71]){
   dot(x,41,9,19,edge);dot(x,40,7,17,shade);box(x-5,37,2,7,light);dot(x,22,8,5,pink);box(x-5,21,10,2,gold)
  }
  if(h===2){box(23,30,50,20,edge);box(25,25,46,23,shade);box(26,39,2,4,light)}
  if(h===3){dot(48,13,13,10,edge);dot(48,12,11,8,shade);dot(44,8,5,2,light);box(37,14,22,3,mint)}
  // 圆领、袖子和裙摆
  for(const d of [-1,1]){
   line(48+d*12,49,48+d*21,59,seam,10);
   line(48+d*12,49,48+d*21,58,trim,7);
   dot(48+d*23,60,5,5,ink);dot(48+d*23,60,4,4,skin)
  }
  poly(ink,[36,45,60,45,69,71,27,71]);poly(fabric,[37,46,59,46,66,69,30,69]);
  if(o===0){
   for(let y=54;y<70;y+=6)for(let x=39;x<60;x+=6)box(x,y,2,2,trim);
   box(32,65,32,3,paperWhite)
  }else if(o===1){
   for(let y=55;y<69;y+=4)box(37,y,23,2,trim);
   line(40,52,48,59,paperWhite,2);line(48,59,56,52,paperWhite,2);
   poly(pink,[48,57,53,63,48,62,44,64])
  }else if(o===2){
   box(39,50,18,17,trim);box(41,58,14,6,seam);box(43,59,10,4,fabric);
   box(38,52,2,3,white);box(56,52,2,3,white)
  }else{
   for(let d of [-1,1]){dot(48+d*5,53,6,4,paperWhite);line(48+d*7,60,48+d*10,67,trim,2)}
   for(let y=57;y<67;y+=4)box(47,y,3,2,gold)
  }

  // 脸和刘海
  dot(48,31,24,22,edge);dot(48,30,22,20,shade);
  dot(48,35,20,16,ink);dot(48,35,19,15,skin);
  for(const x of [38,58]){
   dot(x,36,3,5,ink);box(x-1,32,2,2,white);box(x,38,2,1,plum);
   dot(x+(x<48?-3:3),42,4,2,blush);pt(x,41,cream)
  }
  box(46,42,5,2,plum);box(45,41,1,2,ink);box(51,41,1,2,ink);
  if(h===0){
   for(const x of [32,48,64]){
    const y=x===48?18:22;
    dot(x,y,10,10,edge);dot(x,y,9,8,shade);dot(x-2,y,4,4,edge);box(x-2,y-1,4,3,light);
    box(x-4,y-6,9,2,light)
   }
  }else if(h===1){
   for(let x=31;x<=63;x+=8)dot(x,x===47?21:20,6,7,shade);
   box(33,17,17,3,light);box(54,17,6,3,light);star(61,25,gold,4)
  }else if(h===2){
   box(29,18,38,10,shade);box(29,27,38,2,edge);
   for(let x=35;x<55;x+=6)box(x,19,4,3,light);
   box(56,22,9,3,gold);box(55,21,4,5,white)
  }else{
   poly(shade,[27,19,55,16,40,26,27,31]);poly(shade,[45,16,65,17,70,30,59,27]);
   line(33,22,40,18,light,2);dot(64,20,5,5,pink);star(64,20,white,3)
  }
  // 一件手持物。借来的勺子一把长一把短。
  if(p===0)for(const d of [-1,1]){
   const x=48+d*28,y=d>0?50:44;
   line(x,y+4,48+d*23,62,ink,3);line(x,y+4,48+d*23,62,mint);
   dot(x,y,5,7,ink);dot(x,y,4,6,'#87b8cd');dot(x+1,y-1,2,4,white)
  }
  if(p===1){
   line(71,63,75,44,tea,3);line(71,62,75,44,gold);
   for(let i=0;i<5;i++){const x=75+Math.round(Math.cos(i*1.2566)*6),y=43+Math.round(Math.sin(i*1.2566)*6);dot(x,y,5,5,pink);dot(x,y,4,4,cream)}
   dot(75,43,5,5,tea);dot(75,43,4,4,gold);pt(74,42,white)
  }
  if(p===2){
   line(70,62,79,42,ink,6);line(70,62,79,42,gold,4);
   poly(ink,[76,41,83,36,82,44]);poly(cream,[78,41,82,38,81,43]);line(69,65,71,60,pink,5)
  }
  if(p===3){
   box(65,53,21,15,ink);box(66,54,19,12,cream);box(76,55,8,10,mint);
   line(68,58,73,58,tea);line(68,60,73,60,tea);line(68,62,71,62,tea);star(80,60,white,2)
  }
  if(folded){star(18,19,white,4);star(78,34,gold,3);star(9,26,white,2)}
 }
 Q.portrait('一颗花扣压住格子领',({box,dot,poly})=>{
  for(let i=0;i<30;i+=5){box(0,i,32,3,pink);box(i,0,3,32,pink)}
  poly(ink,[2,7,15,4,29,7,24,26,16,19,7,26]);poly(cream,[4,8,16,6,27,8,23,23,16,17,8,23]);
  for(const x of [12,19])for(const y of [12,19])dot(x,y,4,4,pink);
  dot(16,16,4,4,plum);dot(16,16,3,3,gold)
 });
 Q.portrait('木梳上的三个卷',({box,dot})=>{
  box(2,16,28,5,ink);box(3,17,26,3,gold);
  for(let i=3;i<30;i+=3)box(i,20,2,8,tea);
  for(let x of [7,16,25]){dot(x,11,5,5,ink);dot(x,11,4,4,pink);dot(x,11,2,2,cream)}
 });
 Q.portrait('站稳了的小翻领',g=>{g.ctx.save();g.ctx.scale(1/3,1/3);doll(g,[0,3,0,1],false,true);g.ctx.restore()});

 const sets=[['发型','三圈卷','小双辫','齐刘海','高丸子'],['衣裳','莓子裙','水手服','小围裙','翻领衫'],['手上','两把勺','太阳花','木铅笔','连环画'],['衬纸','桃方格','水纹纸','弯月亮','蛋黄糖']];
 const blank=()=>({pick:[0,0,0,0],turn:false,print:null,wear:false,editing:true});
 const valid=row=>Array.isArray(row)&&row.length===4&&row.every(i=>Number.isInteger(i)&&i>=0&&i<=3);
 Q.goodDoll=s=>!!s&&valid(s.pick)&&(s.print===null||valid(s.print))&&['turn','wear','editing'].every(k=>typeof s[k]==='boolean')&&
  (!s.wear||!!s.print)&&(s.editing||!!s.print&&!s.turn&&s.pick.join('')===s.print.join(''));
 const state=()=>!S.guest&&Q.goodDoll(S.tasks.dlx)?S.tasks.dlx:blank();
 const desc=pick=>pick.map((v,i)=>sets[i][v+1]).join('、');
 const pic=(pick,kind='flat')=>`<canvas data-dlx="${pick.join('')}" data-side="${kind}" width="96" height="96" role="img" aria-label="${kind==='back'?'背后有只长纸耳，耳尖盖着花戳':desc(pick)}"></canvas>`;
 const btn=(key,label,val='',props='')=>b('dlx'+key,label,val,'dlx-btn',props);
 function shelf(s){
  return sets.map(([name,...items],i)=>`<div role="group" aria-label="${name}" class="dlx-row"><b>${name}</b>${items.map((label,n)=>
   btn('Pick',label,i*4+n,`aria-pressed="${s.pick[i]===n}"`)).join('')}</div>`).join('')
 }
 function panel(s){
  const {pick,turn,editing}=s;
  const stage=`<figure class="dlx-stage">${pic(pick,turn?'back':editing?'flat':'stand')}<figcaption>${turn?'背面 · 沿红虚线往外折':editing?'正面 · 四样都能换':'纸脚站稳了'}</figcaption></figure>`;
  let controls;
  if(!editing){
   const stand=['一手一把，这次她认得出自己的两只眼睛了。','头发往哪儿梳都行，她有办法让花跟着太阳转。','我还没替她摆好，她就把两只鞋在纸上描了一圈。','借她看完这一页，我在后面按着书角。'][pick[2]];
   controls=`<div class="dlx-gift"><strong>多出来的是张小靠背</strong>
    <p>梧桐哨　「${stand}」</p><p>${desc(pick)}</p>
    <div class="dlx-strip">${Q.practicing()?'':btn('Wear',s.wear?'去看小屋头像':'挂到小屋签名旁')}${btn('Edit','再搭一套')}</div>
    <div class="dlx-strip">${a('hctSample-5','梧桐哨来信')+a('btlPaper-7','看纸铺的信封')}</div></div>`
  }else if(turn){
   controls=`<div class="dlx-back"><strong>纸耳朵背后写着什么？</strong>
    <p>把我往外折。一头抵着她的背，另一头挨着桌子。</p>
    <div class="dlx-strip">${btn('Fold',s.print?'折好，换掉旧头像':'折出纸脚，收下头像')+btn('Turn','翻回正面')}</div></div>`
  }else{
   controls=`<div class="dlx-set">${shelf(s)}<div class="dlx-strip">${btn('Mix','随便搭搭')+btn('Turn','翻到背面 ↷')+(s.print?btn('Undo','留旧头像'):'')}</div></div>`
  }
  return stage+controls
 }
 Q.dollBadge=()=>{
  const s=state();
  return s.wear?`<div class="dlx-badge">${pic(s.print,'stand')}${a('dlxDesk','换装')+b('dlxTake','取下','','jump')}</div>`:''
 };
 Q.dollPrint=()=>{
  const s=state();
  if(!s.print)return;
  const c=document.createElement('canvas');doll(art(c,96,96),s.print,false,true);return c
 };
 function block(r){
  if(r.id==='dlxDesk'&&!S.guest)return `<section class="dlx" aria-label="方格衣橱">${panel(state())}</section>`;
  const sample={
   dlxTape:[[1,1,2,3],'暂停在递铅笔以前，手和袖子各一层。'],
   dlxCurl:[[0,0,0,2],'样张 03　·　照一下第三个小卷儿。'],
   dlxEar:[[2,3,1,1],'展柜后侧 · 蓝衬纸右下角有个折印。'],
   dlxDesk:[[3,1,3,1],'小翻领的展示样张。回校对席可以自己搭一套。']
  }[r.id];
  if(sample)return `<figure class="dlx-photo">${pic(sample[0],r.id==='dlxEar'?'back':'flat')}<figcaption>${sample[1]} ${r.id==='dlxDesk'?'':a('dlxDesk','我也试试')}</figcaption></figure>`;
  if(!['hctSample-5','btlPaper-7'].includes(r.id)||!state().print)return '';
  return `<aside class="dlx-reply">${pic(state().print,'stand')}<div>${r.id==='hctSample-5'?'梧桐哨　给她剪了这么多年头发，今天还是头一回。她端端正正坐住，镜子里的师傅先站起来了。':'水纹纸　墙上贴一只空信封，纸脚往里一插，隔窗就能跟你打招呼。左边还有一溜空的，等同学们放学。'} ${a('dlxDesk','翻翻方格衣橱')}</div></aside>`
 }
 function hydrate(root){
  for(const c of root.querySelectorAll('canvas[data-dlx]')){
   doll(art(c,96,96),Array.from(c.dataset.dlx,Number),c.dataset.side==='back',c.dataset.side==='stand')
  }
 }
 function action(key,val,button){
  if(!key.startsWith('dlx'))return false;
  if(S.guest)return true;
  const s=state();
  if(key==='dlxTake'&&here().id==='den'&&s.wear&&!Q.practicing()){
   s.wear=false;refresh();focusChoice(paper.querySelector('[data-act=denEdit]'));return true
  }
  const root=button.closest('.dlx');
  if(!root||here().id!=='dlxDesk')return true;
  let focus='[data-act=dlxTurn]';
  if(key==='dlxPick'&&s.editing&&!s.turn&&Number.isInteger(+val)&&+val>=0&&+val<16){
   s.pick[Math.floor(+val/4)]=+val%4;focus=`[data-act=dlxPick][data-val="${val}"]`
  }else if(key==='dlxMix'&&s.editing&&!s.turn){
   s.pick=s.pick.map(n=>(n+1+Math.floor(3*Math.random()))%4);focus='[data-act=dlxMix]'
  }else if(key==='dlxTurn'&&s.editing){
   s.turn=!s.turn;if(s.turn)focus='[data-act=dlxFold]'
  }else if(key==='dlxFold'&&s.editing&&s.turn){
   s.print=s.pick.slice();s.turn=s.editing=false;focus='.dlx-gift button'
  }else if(key==='dlxEdit'&&s.print&&!s.editing){
   s.editing=true;focus='[data-act=dlxPick][aria-pressed=true]'
  }else if(key==='dlxUndo'&&s.print&&s.editing){
   s.pick=s.print.slice();s.turn=s.editing=false;focus='[data-act=dlxEdit]'
  }else if(key==='dlxWear'&&s.print&&!s.editing&&!Q.practicing()){
   s.wear=true;go('den');focusChoice(paper.querySelector('.dlx-badge button'));return true
  }else return true;
  S.tasks.dlx=s;root.innerHTML=panel(s);hydrate(root);focusChoice(root.querySelector(focus));
  if(root.offsetHeight+6<paper.clientHeight)root.scrollIntoView({block:'nearest'});
  persist();
  return true
 }
 Q.modules.push({block,hydrate,action})
})();
