// 九号窗的画册。借两个公开页面试旧地址，只捎一条画在空格里的鱼。
(()=>{
 'use strict';
 const A='九号窗',B='小半卷',C='水塔下',D='折耳朵',E='慢半拍',F='照相丁';
 function sheet(id,site,title,author,at,text,board,tags,links){
  Q.page(id,site,title,author,at,text,{board,tags,links});
  return (who,when,line,more=[])=>Q.reply(id,who,when,line,more)
 }
 function pin(id,to,label){(Q.more[id]??=[]).push([to,label])}
 pin('hutnine-2','drfFrame','空格里的鱼游到哪儿了？');
 pin('huthalf-3','drfDoor','同一条旧地址，怎么又能点开了？');
 pin('guest-lost','drfFrame','九号窗画在空格里的鱼');
 pin('grtAsk-1','drfBasin','夹子嘴里那条鱼，有人给它画了条河');
 Q.echoPlace(A,t=>t.drf?.sent,'hutnine-2','失物画册里多了两道水纹');
 Q.echoPlace(B,t=>t.drf?.sent,'huthalf-3','合照里的师傅认出了那把钥匙');

 const frame=sheet('drfFrame','press','请留这个空格，里面养了鱼',A,'2009-08-18 12:17',
  '上午给失物栏送图，你们把这格裁掉啦。留言本换了，旧地址点开一个白封面。我照着画下来，多添了条小鱼。它小得很，你找找。',
  '来稿袋','白封面 留言本改版 旧地址 空框鱼 失物画册',[['hutnine-2','看我早上画的那条鱼'],['guest-lost','我在后排留的那条'],['drfDesk','拿鱼试一次旧地址']]);
 frame(D,'2009-08-18 12:27','看到一个墨疙瘩。');
 frame(A,'2009-08-18 12:35','你把眼镜擦擦，它在朝左吐泡。');
 frame(D,'2009-08-18 12:53','有了。印出来比戳在信封上的日期还小一圈。谁丢的？');
 frame(A,'2009-08-18 13:14','我画完就拿来交稿了，没试过怎么带它回去。');
 frame(F,'2009-08-19 06:52','我这儿有扁扁的方缸，给你装一只。就是家里人管它叫显影盘。');

 const door=sheet('drfDoor','dv','自己寄给自己，拆开是别人',B,'2009-09-02 22:53',
  '把上回的地址从记事本里整行粘过来，寄到我自己那头。打开一看，封面换成一群人了。第一排那个抓着一把钥匙的，哪位？',
  '旧簿补页','旧地址 开学 留言本改版 社团照 退信',[['huthalf-3','后来有人认出他了'],['drfFrame','八月那次的空格'],['drfDesk','两张回条放一起试']]);
 door(C,'2009-09-02 22:58','你怎么还在用旧的？新本子把整排留言挤成一页了。');
 door(B,'2009-09-02 23:03','就想看看那行字还能不能把我带回原地。');
 door(C,'2009-09-02 23:08','给我看看。');
 door(B,'2009-09-02 23:10','只贴合照吧。谁来借机器，这里都写过名字，我得先问一圈。');
 door(F,'2009-09-03 06:56','抓钥匙这位左边那只脚，踩着我的胶卷盒。行了，我知道为什么扣不上了。');
 door(C,'2010-05-03 23:22','礼堂开门的！拿着钥匙的那只手刚好把墙上“闲人免进”四个字挡了。',[['huthalf-4','我刚回过你那一条']]);

 const basin=sheet('drfBasin','radio','洗相片的方盘能不能养小鱼',D,'2012-07-04 19:12',
  '值班的借我两分钟，说件正经事。丁叔有只没用过的白盘子，九号窗在盘底画了一尾鱼。谁去接杯水？我手上还有别的东西。',
  '点播前后','方盘 假鱼 小画册 接水',[['drfFrame-5','丁叔还真给她留了一只'],['drfFlow','盘底的图样'],['drfDesk','给她接点水']]);
 basin(E,'2012-07-04 19:14','你手上有什么？');
 basin(D,'2012-07-04 19:15','话筒。');
 basin(A,'2012-07-04 19:17','别倒。圆珠笔画的，一沾水就剩根骨头。');
 basin(E,'2012-07-04 19:28','用蓝透明纸吧。我给你折条一拐弯儿就能流到盘子里的。');
 basin(D,'2012-07-04 20:05','刚提起来看了一下，搁下去的时候河变三截了。我把中间那段往上滑一点。');

 const flow=sheet('drfFlow','room','美工桌旁捡到三条河',E,'2019-05-28 20:03',
  '当年拿透明书皮做的水道，搬桌子才看清胶带把哪面粘住了。三格各自能滑，鱼鼻子挨着的那一段会变亮。把亮的送到最右边。',
  '旧课件复原','透明书皮 送鱼 美工桌 试投',[['drfBasin-5','就是在这儿滑开的'],['drfDesk','我来接水路']]);
 flow(B,'2019-05-28 20:24','跟我们站一个毛病，昨天的桥接不到今天的岸。');
 flow(A,'2019-05-29 08:07','桥不用修。我的画册还缺这条鱼，你把岸往这边挪一挪。');
 flow(E,'2019-05-30 13:13','我把岸边那个空格剪开了。往里塞一张纸，正好看见鱼尾巴。');
 flow(F,'2019-05-30 18:33','方盘借了七年，盘子呢？');
 flow(A,'2019-05-30 18:46','你瞧你冲印店门口那块“钥匙放这里”。翻过来。');

 const desk=sheet('drfDesk','dv','退信里的鱼 · 旧址试投',B,'2023-08-16 21:27',
  '借九号窗的鱼，替两页旧日历试个地址。送回她的画册就好。',
  '旧本子','退信鱼 退信漁 试投小鱼 接水路 旧站试投 退信里的鱼 留言薄 留言簿 小鱼退信',[['drfFrame','白封面'],['drfDoor','钥匙师傅'],['drfFlow','三条纸河']]);
 desk(E,'2023-08-16 21:33','找回蓝书皮了，背面还粘着一行“算术，五年二班”。');
 desk(A,'2023-08-16 21:38','我多画一串水泡，你替我留条出路。');
 desk(B,'2023-08-16 21:45','只放两个公开的落脚页。谁收过谁的留言，我手里可没回执。');
 desk(D,'2023-08-16 22:04','明天去看画册，先去配副眼镜。',[['grtAsk-1','鱼还叫人惦记着']]);

 // 三张独立胶片。每块只换河道，未与来水接通的部分保持暗色。
 const paths=[[[0,2],[1,0],[2,1]],[[0,1],[2,0],[0,2]],[[0,2],[2,0],[1,1]]];
 const labels=['上','中','下'],where=['新封面','社团合照'],dates=['8 月 18 日','9 月 2 日'];
 const read=()=>S.tasks.drf||{seen:0,date:-1,tiles:[0,0,0],sent:false};
 function flowTo(t){
  let y=1;
  for(let i=0;i<3;i++){
   const [from,to]=paths[i][t[i]];
   if(from!==y)return [i,y];
   y=to
  }
  return [3,y]
 }
 const fits=t=>flowTo(t).join()==='3,0';
 Q.goodDrift=s=>[0,1,2,3].includes(s.seen)&&[0,1,-1].includes(s.date)&&
  (s.date<0?s.seen===0:!!(s.seen&(1<<s.date)))&&Array.isArray(s.tiles)&&s.tiles.length===3&&
  s.tiles.every(v=>[0,1,2].includes(v)&&(!v||s.seen===3))&&typeof s.sent==='boolean'&&(!s.sent||fits(s.tiles));
 function draw(c,s){
  if(c.hasAttribute('data-date'))s={...s,date:+c.dataset.date};
  const g=c.getContext('2d'),kind=c.dataset.drf;
  const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
  const navy='#293255',aqua='#9cfaeb',ivory='#fff6cc',pink='#f57264';
  const stamp=(x,y,rows,colors)=>rows.split('/').forEach((line,j)=>[...line].forEach((ch,i)=>{
   if(colors[ch])rect(x+i,y+j,1,1,colors[ch])
  }));
  const fish=(x,y,left=false)=>{
   g.save();if(left){g.translate(x*2+17,0);g.scale(-1,1)}
   stamp(x,y,'......##......./#....#oo###..../#o###oo++++#.../#oooooo#++x+#../#o###o++++++#../#....#++o###.../......###......',{'#':'#82394c',o:pink,'+':'#ffc35f',x:navy});
   rect(x+15,y+1,2,2,ivory);rect(x+19,y-2,2,2,ivory);g.restore()
  };
  const sky=['#3e4282','#7964a1','#c67d9e','#f7957e','#ffbf82','#ffe89e'];
  sky.forEach((col,i)=>rect(0,i*7,240,7,col));
  for(let x=0;x<240;x+=13){
   const h=(x*27)%19+4;
   rect(x,44-h,12,h,'#645884');rect(x,44-h,12,1,'#513d67');rect(x+2,47-h,2,2,ivory)
  }
  rect(0,42,240,36,'#384875');
  for(let i=0;i<90;i++)rect(i*i*13%238,43+i*21%33,1+i%8,1,['#7587ad','#697bae','#c198a0','#8296be'][i%4]);
  if(kind==='stamp'){
   // 白纸窗与相片按两个公开回条重绘，任何一张都不声称是私信。
   rect(46,8,148,61,navy);rect(48,9,144,58,ivory);rect(50,11,140,9,'#485f99');
   for(let i=0;i<3;i++)rect(54+i*6,14,3,3,[pink,'#f6cf6a',aqua][i]);
   rect(53,23,134,39,'#fffdf2');
   if(s.date===1){
    rect(53,23,134,39,'#b6dee0');rect(53,41,134,21,'#8ca284');
    for(const [x,y,n] of [[78,25,0],[108,24,1],[136,25,2],[162,25,3],[92,36,1],[119,36,2],[146,36,0]]){
     const jacket=['#57688f','#a15553','#e5bc6f','#456475'][n];
     rect(x-5,y,12,10,navy);rect(x-4,y+4,10,8,'#ffca9e');rect(x-1,y+6,1,2,navy);rect(x+3,y+6,1,2,navy);
     rect(x-7,y+12,16,14,jacket);rect(x-4,y+12,8,2,ivory)
    }
    stamp(128,45,'..xxx./.xooox/.xooox/..xxx./...x../...x../...xx./...x../...xx.',{x:ivory,o:navy})
   }else if(s.date===0){
    rect(74,32,92,22,'#c4ad96');rect(75,33,90,20,'#fffdf2');
    for(let i=0;i<6;i++)rect(92+i*10,40,6,5,'#947989')
   }else{
    rect(88,28,64,29,'#8f7586');rect(89,29,62,27,'#ffdc9b');
    for(let i=0;i<28;i++){rect(89+i,29+Math.floor(i*.54),2,1,'#a16a62');rect(149-i,29+Math.floor(i*.54),2,1,'#a16a62')}
    rect(136,32,9,8,ivory);rect(137,33,7,6,'#599784')
   }
   fish(114,47,true);return
  }
  const [lit,end]=flowTo(s.tiles),Y=y=>20+y*19;
  for(const x of [30,90,150]){
   rect(x,6,60,66,navy);rect(x+1,7,58,64,'#4f6795');rect(x+1,7,58,2,'#b1d1dc');
   for(const y of [11,67]){
    for(const u of [x+4,x+54])rect(u,y,2,2,ivory);
    rect(x+26,y,8,1,'#a8bfdb')
   }
  }
  for(let i=0;i<3;i++){
   const [from,to]=paths[i][s.tiles[i]],x=30+i*60;
   for(const [w,col] of [[11,'#202f56'],[8,i<lit?'#49dbca':'#9d9ec3'],[3,i<lit?'#cbffef':'#6679ae']]){
    for(let d=0;d<60;d++){
     const y=d<20?Y(from):d<40?Y(from)+Math.round((Y(to)-Y(from))*(d-20)/20):Y(to);
     rect(x+d,y-(w>>1),1,w,col)
    }
   }
   for(const [u,v] of [[x+2,from],[x+54,to]])rect(u,Y(v)-6,3,12,i<lit?ivory:'#bed0e0')
  }
  rect(0,32,30,14,navy);rect(0,34,30,10,aqua);
  rect(210,8,28,25,navy);rect(210,9,26,22,ivory);rect(210,12,24,16,s.sent?aqua:'#9dc7dc');
  if(!s.sent){rect(236,16,3,8,pink);fish(7,36)}
  if(s.sent)fish(215,17,true);
  else if(lit>0){
   rect(24+60*lit,Y(end)-2,4,4,ivory);rect(21+60*lit,Y(end)-5,2,2,ivory)
  }
 }
 const art=(k,desc)=>`<canvas data-drf="${k}" width="240" height="78" role="img" aria-label="${desc}"></canvas>`;
 function panel(s){
  const {tiles,seen,date,sent}=s,[count,y]=flowTo(tiles);
  let step=sent?'九号窗签收了画册里的鱼':seen===3?'挪动蓝书皮，把水接到右上角':'同一行旧地址，换一天试投';
  const msg=sent?'她在方框上多画了一圈，留着明年量鱼长没长。':seen===3?
   (fits(tiles)?'水进画册了。现在可以放鱼！':count===3?'水从最右边流走了，空格在上面。':`亮到第 ${count+1} 格前，来水在${labels[y]}。`):
   date<0?'只捎小鱼，看看从哪里退回来。':'再试另一天。';
  return `<strong>${step}</strong>
   <div class="drf-trace">${dates.map((d,i)=>{const caption=seen&(1<<i)?where[i]:'试投';
    return seen===3?`<span><canvas data-date="${i}" data-drf="stamp" width="240" height="78" aria-hidden="true"></canvas>${d} · ${caption}</span>`:b('drfTry',d+' · '+caption,i,'drf-key',`aria-pressed="${date===i}"`)
   }).join('')}</div>
   <div class="drf-view"><div class="drf-cel">${sent?'<i class="drf-swim" aria-hidden="true"></i>':''}${art(seen===3?'stream':'stamp',seen===3?'从左侧中部接到右上角，水会沿接通的路亮起':date<0?'装着小鱼的信封':'小鱼落在'+where[date])}${seen===3&&!sent?'<div class="drf-hit" aria-hidden="true"><i></i><i></i><i></i></div>':''}</div>
   ${seen===3&&!sent?`<div class="drf-strip">${tiles.map((j,i)=>{
    const [from,to]=paths[i][j],title=`移动第${i+1}格，左边${labels[from]}，右边${labels[to]}`;
    return b('drfSlide','↕ '+['左','中','右'][i],i,'drf-tile',`aria-label="${title}" title="${title}"`)
   }).join('')}</div>`:''}</div>
   <div class="drf-line"><span role="status">${msg}</span>${seen===3&&!sent?b('drfSend','放鱼进画册','','primary',fits(tiles)?'':'disabled'):''}</div>
   ${sent?`<div class="drf-prize">${a('hutnine-2','翻九号窗的画册','jump')}${a('huthalf-3','听小半卷回话')}${a('den','带回小屋')}</div>`:''}`
 }

 function block(r){
  if(S.guest)return r.id==='drfDesk'?'<p>回到校对席就能借鱼试投。</p>':'';
  if(r.id==='drfDesk')return `<section class="drf" aria-label="退信里的鱼">${panel(read())}</section>`;
  if(!['hutnine-2','huthalf-3'].includes(r.id)||!read().sent)return '';
  const nine=r.id==='hutnine-2';
  return `<aside class="drf-answer">${nine?art('stream','小鱼住进了画册右上角'):art('stamp','第一排举着钥匙的师傅').replace('<canvas','<canvas data-date="1"')}<p>${nine?'到了！它还是朝左吐泡。画册压在玻璃底下，我刚才用指头顺着水纹，走了一路。':'师傅把那串钥匙数了一遍，少的那把在他自己手里。这次收到的只有你送回去的小鱼。那年捎的信，我这里仍然没有回执。'}</p>${a('drfDesk','回试投台')}</aside>`
 }
 function hydrate(root){
  if(S.guest)return;
  for(const c of root.querySelectorAll('canvas[data-drf]'))draw(c,read());
  const frame=root.querySelector('.drf-hit');
  if(frame)[...frame.children].forEach((spot,i)=>{
   spot.onclick=()=>spot.closest('.drf-view').querySelectorAll('[data-act=drfSlide]')[i].click()
  })
 }
 function action(k,v,btn){
  if(!k.startsWith('drf'))return false;
  const root=btn.closest('.drf');if(S.guest||!root||here().id!=='drfDesk')return true;
  const s=read(),i=+v;
  if(s.sent)return true;
  let q='';
  if(k==='drfTry'&&[0,1].includes(i)&&s.seen!==3){
   s.seen|=1<<i;s.date=i;q=s.seen===3?'[data-act=drfSlide]':`[data-act=drfTry][data-val="${1-i}"]`
  }else if(k==='drfSlide'&&s.seen===3&&[0,1,2].includes(i)){
   s.tiles[i]=(s.tiles[i]+1)%3;q=`[data-act=drfSlide][data-val="${i}"]`
  }else if(k==='drfSend'&&s.seen===3&&fits(s.tiles)){
   s.sent=true;q='.drf-prize [data-go]';if(!S.quiet)root.classList.add('drf-arrival')
  }else return true;
  S.tasks.drf=s;
  root.innerHTML=panel(s);hydrate(root);focusChoice(root.querySelector(q));
  if(root.offsetHeight+6<paper.clientHeight)root.scrollIntoView({block:'nearest'});
  persist();return true
 }
 Q.driftPrint=()=>{
  if(S.guest||!read().sent)return;
  const c=QCWorld.paperCanvas(240,78);c.dataset.drf='stream';draw(c,read());return c
 };
 Q.modules.push({block,hydrate,action})
})();
