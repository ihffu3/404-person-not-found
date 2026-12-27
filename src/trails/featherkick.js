// 西堤水塔下，梨核儿的另一节体育课。翻老照片只把相纸上能看见的部分交给玩家。
(()=>{
 'use strict';
 const A='梨核儿',B='毛线背心',C='水塔下',D='跑掉一只',E='四号电池',F='一寸粉笔';
 const post=(id,site,who,when,title,text,board,tags,links)=>{
  Q.page(id,site,title,who,when,text,{board,tags,links});
  return (who,date,body,refs=[])=>Q.reply(id,who,date,body,refs)
 };
 const pin=(id,dest,text)=>(Q.more[id]??=[]).push([dest,text]);
 pin('vcrCrop-7','jziTwo','外婆数一脚怎么算');
 pin('vcrEdit-7','jziThumb','手指头底下，竟还有半张相纸');
 pin('vcrVest-4','jziSeat','找到了，小板凳在第一排');
 pin('srfCord-3','jziYarn','借你的那根鞋带能吊几个毽子');
 pin('tgmYard-8','jziChalk','用鞋底擦出一块球场');
 pin('huttower-3','jziHome','排练室外的一场老比赛');

 const yarn=post('jziYarn','room',D,'2008-09-03 12:07','打听一下谁把鞋带搓成线了',
  '十三号前头晾过两只鞋。少的那条鞋带今天见着啦，在西堤水塔下。老太太把它拆成三股，一股吊一个毽子，教隔壁小孩拿鞋帮够。',
  '西堤放学后','毽子 鞋带 机房 湿布鞋 十三号 西堤 水塔下',[['srfCord-3','过道这头只剩下一根带子'],['jziSeat','借鞋带的老太太'],['jziCourt','去跟她踢一阵']]);
 yarn(B,'2008-09-03 17:54','拿你头一天跑丢那根换的。在球场捡到，都快给踩成宽面条了。');
 yarn(D,'2008-09-03 18:11','我就问一句，你们后来把毽子还悬在那儿么？');
 yarn(B,'2008-09-03 18:48','你来之前，都给她收起来了。她说怕你追过去。');
 yarn(D,'2008-09-03 19:13','留一根给我。昨天踢得好好的，叫我一脚踢上棚子，天黑才取下来。');
 yarn(B,'2008-09-04 07:35','把带子晾干了再来，棚子上一脚一个泥印，小卖部那位找你呢。');

 const seat=post('jziSeat','dv',B,'2010-11-21 07:15','小凳子齐了，缺一块软和的地方',
  '西堤水塔下，新地刚抹好。领着梨核儿去踢毽子，毽子掉地上，啪地一响，楼里有个小娃跟着醒。隔一会儿又一响，隔一会儿又醒。',
  '放映社借地方','院子 水塔 体育课 响片 毽球 毛线背心 外婆 练脚',[['vcrVest-4','左边那把穿袜子的小凳'],['jziYarn','拿鞋带拴着练'],['jziThumb','蹲在凳子后头的那个人'],['jziCourt','放学后在这儿踢']]);
 seat(C,'2010-11-21 09:14','我们排练室有块旧幕布，缺了角的。要多少？');
 seat(E,'2010-11-21 11:01','她已经拆了一只棉拖，袜子都给四把凳子穿上了。');
 seat(B,'2010-11-21 13:26','看了一上午。落地前用鞋沿轻轻一接，一点动静都没有。她能接住第一个，再来一个就绕过去了。');
 seat(A,'2010-11-21 15:13','我去接第二个了，第一个找不着。');
 seat(B,'2010-11-21 16:42','在外婆脚上搁着呢。');
 seat(C,'2010-11-22 10:33','下回让她往我这儿踢。有个镜头想贴着地拍。');

 const chalk=post('jziChalk','pic',F,'2014-07-06 17:18','操场边上两只鞋印，脚尖冲着脚尖',
  '地上那只粉笔猫叫雨冲掉啦。今天去看，有人蹲在猫肚子上，把自己的脚描了个圈，拿手在边上蹭掉一块，叫对面的人跟着站。',
  '地上的画','站位 脚印 粉笔画 踢毽子 球场 画圈',[['tgmYard-8','第一次拿鞋底当板擦'],['jziSeat-5','谁的脚上有只毽子'],['jziTwo','约好画两个圈'],['jziCourt','站到右边']]);
 chalk(D,'2014-07-06 17:53','给我多画几道成不？我站不住正中间那小块。');
 chalk(A,'2014-07-06 18:27','一开始没有圈，我总挤到外婆那边。等两只鞋碰上了，毽子还挂在天上。');
 chalk(B,'2014-07-06 19:14','她以为非要接到才算。我数的是来回。');
 chalk(F,'2014-07-07 08:14','我给你们画了两小块月亮。手擦掉那头留着，两弯的尖尖正好对上。');


 const thumb=post('jziThumb','dv',C,'2018-03-03 12:49','这张片子洗出来，请留下左边那块红',
  '刚才在晚报丢了句大话，回家找出底片，手指确实在上面。我从架子后头伸手，原想试试她踢得有多高。底下两只脚，一个穿布鞋，一个穿着红皮鞋。上头还伸出另一只手。',
  '片头片尾','底片 遮挡 档案 手指头 毽子 体育老师',[['vcrEdit-7','投晚报时只说了一半'],['jziSeat-6','摆镜头的地方'],['jziTwo','外婆记得那一脚'],['jziCourt','把底片挂在水塔脚下']]);
 thumb(E,'2018-03-03 13:04','大拇指按在相机上，我记得，你还把架子往前踢了一截。');
 thumb(C,'2018-03-03 13:17','对，怕她摔着，就想站起来。镜头只在动的那一下按响了。');
 thumb(A,'2018-03-03 17:57','我一直张着嘴干吗？');
 thumb(C,'2018-03-03 19:11','隔着半个场子，记不清你喊的什么了。借来的那台只能拍照片。');
 thumb(B,'2018-03-04 07:33','她叫我等等。她还没叫完，我的脚已经到她脚跟底下了。');
 thumb(E,'2018-03-04 08:26','给我扫一张带红边的。昨天我妈拿笔比划了一下，说红的留着。');

 const two=post('jziTwo','radio',B,'2020-09-18 06:36','早锻炼点名，我带一个算两个',
  '电台问我今年能踢几个。我数了一百多，梨核儿说她一回只踢了两下。我俩怎么也对不上。你们这边数数，踢出去一个，等她还给我，算不算两个？',
  '早班热线','锻炼 搭档 踢毽 毽球 两个人 外婆的一脚',[['vcrCrop-7','她问我教过哪一项'],['jziChalk-3','以前数来回'],['jziThumb','想留的那一角'],['jziHome','听她自己来报数'],['jziCourt','我给你扔一个']]);
 two(A,'2020-09-18 07:50','她拨一下就记一个，脚尖拦一下又算一个，到了我这儿，她跟我一起伸脚，还要添一个。');
 two(D,'2020-09-18 12:10','我站边上过。碰一下响两声，一声铁片，一声好。');
 two(C,'2020-09-18 21:22','报一下今天的，来去一共六十三。楼上的人把落地那声也算进去了。');
 two(B,'2020-09-19 07:16','落地那声是我搬小凳子。你留着，我下回踢够。');
 two(A,'2020-09-19 12:31','起早上班只好陪一刻钟。下次坐您对面，从出门就开始数。');

 const home=post('jziHome','dv',A,'2023-08-16 21:23','明晚水塔下，找个替我接三脚的人',
  '我跟外婆约好下班再来。洗片的把一张老底片塞进空白的计数牌，旁边写了三个数。想劳烦你拿我这双红鞋上去试试。第一下她会等你。',
  '放学铃后','踢键子 踢毽子 水塔下 西堤外婆 练脚 对踢 拿鞋帮接',[['huttower-3','排练室在水塔下'],['jziTwo-2','听人报数'],['jziYarn','有根鞋带在旧机房'],['jziThumb','该不该裁掉左边'],['jziCourt','接过红鞋，上场']]);
 home(C,'2023-08-16 21:27','数是我写的。你外婆教我在牌子上记，一年记一脚，三张叠在一块儿看。');
 home(D,'2023-08-16 21:33','左边我能借站一会儿么？我带着晾好的鞋带来的。');
 home(B,'2023-08-17 07:09','老地方有空，靠着我站一排。要教就教一样，你们一块儿上，我可顾不过来。');
 home(A,'2023-08-17 12:08','好！你们先去，到时候我带吃的，还有那张没写过字的牌。');

 const court=post('jziCourt','room',E,'2023-08-17 16:17','这一脚算谁的',
  '你站在右边。外婆先开球，接回来三次，就能看清那张底片。',
  '放学后的小操场','踢毽子 踢键子 鸡毛毽 毽子游戏 两个人 对踢 水塔球场 练习 挑战',[['jziHome','那双鞋的主人'],['jziThumb','水塔下的底片'],['jziChalk','两块月亮当界线'],['jziSeat','板凳放一排']]);
 court(A,'2023-08-17 16:20','刚才还有一阵风，拿上红的那个沉点儿。');
 court(B,'2023-08-17 16:39','我等得住。她开头那天，光问能不能扔了，就问了二十遍。');
 court(D,'2023-08-17 17:14','她扔完你们还要人捡吗？我在树底下坐半天了。');


 const ports=['vcrCrop-7','srfCord-3','vcrVest-4','vcrEdit-7'];
 const letters=[
  [A,'她拿鞋尖帮了我一下','红鞋那天没碰着毽子，外婆脚跟抵了我一下，说「接住啦，下一脚踢给我」。等我慢慢转过身，她还把脚搁在半空里。'],
  [D,'手腕上绑着我的鞋带','我管递毽子。那两位没等我把手伸开，自己先踢了一轮。那条带子昨天还在我手上，进屋解下来晾，刚又找不着了。'],
  [B,'第一排的凳子还空着','她头一回离地时，我就想着，要是这一下能多停一停就好了。那双小红鞋，才掏钱做，第二年春天就穿不进了。'],
  [C,'给左边的大拇指留了个位置','洗出来才看见，我把手指头伸到前面，正好给她们比了个一。拍片前说过的，我负责记数。']
 ];
 letters.forEach(([name,subject],i)=>Q.echoPlace(name,t=>t.jzi?.point===3,ports[i],subject));
 const W=()=>window.QCWorld,art=()=>W().courtArt;
 const read=()=>S.tasks.jzi||{point:0,best:0,photo:3};
 const valid=(n,hi)=>Number.isInteger(n)&&n>=0&&n<=hi;
 Q.goodJian=s=>valid(s.point,3)&&valid(s.best,9999)&&valid(s.photo,3)&&
  (s.point===3||s.photo===3&&s.best===0);
 Q.kickPrint=()=>S.guest||read().point!==3?null:art().souvenir(read().photo);
 const won=()=>read().point===3;
 const reduced=()=>S.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const labels=['第一次碰到鞋帮。','脚画了个圈，正好踩在粉笔线上。','下了班还没来得及摘围裙。','毽子还在人家手里，脚尖倒碰到了一块。'];
 const pics=['红鞋','月亮','夜场','原片'];
 const picture=(alt,board=false)=>`<canvas width="480" height="270" aria-label="${esc(alt)}" ${board?'tabindex="0" role="application"':'role="img"'}></canvas>`;
 const scene=(board)=>picture(board?'左边是外婆，你站右边。按左右方向键接毽子。':'水塔下的两个人',board);
 const mail=()=>'<div class="jzi-letters">'+ports.map((k,j)=>a(k,['梨核儿','跑掉一只','外婆','水塔下'][j])).join('')+'</div>';
 const up=(text)=>b('jziServe',text,'','jzi-prime');
 const hold=()=>b('jziPause','暂停');
 const back=()=>b('jziBook','看照片');
 const keys=()=>b('jziHit','← 接左边',0,'jzi-l')+b('jziHit','接右边 →',1,'jzi-r');
 function panel(v){
  const s=read(),show=v.phase==='album',finish=v.phase==='over';
  if(show){
   const photos=pics.map((name,j)=>b('jziPhoto',name,j,j===s.photo?'jzi-prime':'')).join('');
   return picture(labels[s.photo])+`<div class="jzi-actions">
    <b>${s.photo===3?'水塔下寄回的底片':'夹在相册里的照片'}</b>
    <div class="jzi-tell" role="status">${labels[s.photo]}</div>
    <div class="jzi-group">${photos}</div>
    <div class="jzi-group">${b('jziAgain','再来三脚')+(!reduced()?b('jziRace','挑战连踢'):'')}</div>
    ${s.best?'<span>最长连踢 '+s.best+' 下</span>':''}${mail()}</div>`
  }
  if(finish)return scene(false)+`<div class="jzi-actions"><b>连踢 ${v.streak} 下　最高 ${s.best}</b>
    <div class="jzi-tell">${v.streak?'外婆笑着把毽子又捡了起来。':'亮圈一出现就能出脚，落地前还能换边。'}</div>
    <div class="jzi-group">${reduced()?'':b('jziRace','再试一次','','jzi-prime')}${back()}</div></div>`;
  const ready=v.phase==='ready',ramp=ready?up(v.j?'接着踢':'请外婆发球'):keys();
  return scene(true)+`<div class="jzi-actions">
   <b class="jzi-status"></b><div class="jzi-tell" role="status"></div>
   <div class="jzi-group jzi-pad">${ramp}</div>
   <div class="jzi-group">${ready||reduced()?'':hold()}${won()?back():''}</div>
   </div>`
 }
 const first=()=>won()?'album':'ready';
 function block(r){
  if(S.guest)return r.id==='jziCourt'?'<p>场边的鞋和照片留在校对席。</p>':'';
  if(r.id==='jziCourt')return `<section class="jzi" aria-label="西堤踢毽子">${panel({phase:first(),j:read().point})}</section>`;
  if(!won())return '';
  const i=ports.indexOf(r.id);
  if(i<0)return '';
  const [name,title,reply]=letters[i];
  return `<aside class="jzi-note" data-film="${i}">${picture(title)}
    <div><b>${name} · ${title}</b><p>${reply}</p>${a('jziCourt','翻开场边相册')}</div></aside>`
 }
 let active=null;
 function save(fields){
  if(S.guest)return;
  Q.saveAtStreet('jzi',{...read(),...fields})
 }
 function leave(){
  if(active?.raf)cancelAnimationFrame(active.raf);
  Q.audio?.stopKick?.();active=null
 }
 function draw(v){
  const c=v.canvas.getContext('2d');
  if(v.phase==='album'){c.drawImage(art().souvenir(read().photo),0,0);return}
  art().match(c,v);
  if(v.paused){
   const {r,label}=W().ink(c);
   r(0,0,480,270,'#1b143c8f');r(179,106,122,51,'#201834');label('歇一歇',240,132,23,'#fff2b4')
  }
 }

 function show(v){
  const phase=v.phase,tell=v.root.querySelector('.jzi-tell');
  if(!tell||phase==='album'||phase==='over')return;
  const side=v.side?'右':'左',head=v.live?'连踢 '+v.streak+' 下　最高 '+read().best:'和外婆对踢 · '+(v.j+(phase==='back'?1:0))+' / 3';
  const line=v.paused?'按继续回到场上。':
   phase==='ready'?'你在右边。看亮圈，选左或右。':
   phase==='back'?v.live?(v.streak===read().best?'新纪录！':'接住了！'):['外婆说，站远一点儿。','放学了！再来一脚。','快看当年的底片。'][v.j]:
   phase==='miss'?'外婆替你垫了一脚。再试试。':
   v.mistake?'外婆把毽子托住了，接'+side+'边。':
   v.choice>=0&&phase==='serve'?'准备接'+(v.choice?'右':'左')+'边。':
   v.live?'落地前，接'+side+'边！':('亮圈在'+side+'，接'+side+'边。');
  const tag=v.root.querySelector('.jzi-status');
  if(tag.textContent!==head)tag.textContent=head;
  if(tell.textContent!==line)tell.textContent=line;
  if(phase==='ready')return;
  const pause=v.root.querySelector('[data-act=jziPause]');
  if(pause)pause.textContent=v.paused?'继续':'暂停';
  for(let button of v.root.querySelectorAll('[data-act=jziHit]')){
   const n=+button.dataset.val;
   button.classList.toggle('jzi-on',v.choice===n);
   button.setAttribute('aria-disabled',v.paused||!['serve','hold'].includes(phase)?'true':'false')
  }
 }
 function focus(v,k=''){
  const q=k&&v.root.querySelector('[data-act="'+k+'"]');
  focusChoice(q||v.root.querySelector('button'));
  if(W().panel.contains(v.root))v.root.closest('.rvBody').scrollTop=0;
  else if(v.root.offsetHeight<paper.clientHeight-8)v.root.scrollIntoView({block:'nearest'})
 }
 function swap(v,k=''){
  v.root.innerHTML=panel(v);hook(v);show(v);draw(v);focus(v,k)
 }
 function resetClock(v,phase){
  v.phase=phase;v.u=0;v.stamp=performance.now()
 }
 function running(v){
  return !v.paused&&['serve','back','miss'].includes(v.phase)
 }
 function roll(v){
  if(v.raf||!running(v)||reduced())return;
  v.raf=requestAnimationFrame(now=>{
   v.raf=0;
   if(active!==v||!v.root.isConnected||!running(v))return;
   if(document.hidden||dlg.open||S.hidden){pause(v,true);return}
   if(reduced()){settle(v);return}
   const dt=Math.max(0,Math.min(.09,(now-v.stamp)/1000));
   const speed=v.live?Math.max(.56,1.32-v.streak*.055):1.24;
   const span=v.phase==='miss'?.55:v.phase==='back'?speed*.72:speed;
   v.u=Math.min(1,v.u+dt/span);v.stamp=now;v.t+=dt;
   if(v.u>=1){
    if(v.phase==='back'){advance(v);return}
    if(v.phase==='miss'){endRace(v);return}
    resolve(v);return
   }
   draw(v);roll(v)
  })
 }
 function pause(v,stop){
  if(v.raf)cancelAnimationFrame(v.raf);
  v.raf=0;v.paused=stop;v.stamp=performance.now();
  show(v);draw(v);roll(v)
 }
 function serve(v,begin=false){
  v.mistake=false;v.choice=-1;
  v.side=v.live?Math.floor(Math.random()*2):[0,1,0][v.j];
  resetClock(v,reduced()?'hold':'serve');
  if(begin)swap(v);
  else{show(v);draw(v)}
  Q.audio?.kick?.(0);roll(v)
 }
 function receive(v){
  v.mistake=false;
  if(v.live){
   v.streak=Math.min(9999,v.streak+1);
   if(v.streak>read().best)save({best:v.streak})
  }else if(read().point<=v.j){
   save({point:v.j+1});
   if(won()&&W().panel.contains(v.root))W().refreshTown()
  }
  Q.audio?.kick?.(v.side+1);
  if(reduced()){advance(v);return}
  resetClock(v,'back');show(v);draw(v);roll(v)
 }
 function advance(v){
  if(v.live){v.j=Math.floor(v.streak/4)%3;serve(v);return}
  if(v.j<2){v.j++;serve(v);return}
  Q.audio?.camera?.();album(v)
 }
 function resolve(v){
  if(v.choice===v.side){receive(v);return}
  if(v.live){resetClock(v,'miss');show(v);draw(v);roll(v);return}
  v.mistake=v.choice!==-1;v.choice=-1;v.phase='hold';show(v);draw(v)
 }
 function hit(v,n){
  if(!valid(n,1)||v.paused||!['serve','hold'].includes(v.phase))return;
  if(v.phase==='serve'){v.choice=n;show(v);draw(v);return}
  if(n===v.side){receive(v);return}
  v.mistake=true;show(v);draw(v)
 }
 function endRace(v){
  if(v.raf)cancelAnimationFrame(v.raf);
  v.raf=0;v.paused=false;v.phase='over';v.u=1;
  swap(v)
 }
 function album(v){
  if(v.raf)cancelAnimationFrame(v.raf);
  v.raf=0;v.paused=false;v.live=false;v.phase='album';
  swap(v)
 }
 function settle(v){
  if(v.live)endRace(v);
  else if(v.phase==='back')advance(v);
  else{v.paused=false;v.phase='hold';v.choice=-1;show(v);draw(v)}
 }

 function command(v,k,n){
  if(!v||S.guest||active!==v)return;
  if(k==='jziServe'&&v.phase==='ready'){serve(v,true);return}
  if(k==='jziHit'){hit(v,n);return}
  if(k==='jziPause'&&['serve','back','hold','miss'].includes(v.phase)){
   pause(v,!v.paused);return
  }
  if(!won())return;
  if(k==='jziBook'){album(v);return}
  if(k==='jziPhoto'&&v.phase==='album'&&valid(n,3)){
   save({photo:n});
   for(const btn of v.root.querySelectorAll('[data-act=jziPhoto]')){
    btn.classList.toggle('jzi-prime',+btn.dataset.val===n);
    btn.setAttribute('aria-pressed',String(+btn.dataset.val===n))
   }
   v.root.querySelector('b').textContent='已夹进相册 · '+pics[n];
   v.root.querySelector('.jzi-tell').textContent=labels[n];
   v.canvas.setAttribute('aria-label',labels[n]);draw(v);
   return
  }
  if(k==='jziAgain'&&v.phase==='album'||k==='jziRace'&&!reduced()&&['album','over'].includes(v.phase)){
   v.streak=0;v.live=k==='jziRace';v.j=0;v.t=0;serve(v,true)
  }
 }
 function key(v,e){
  if(e.altKey||e.metaKey||e.ctrlKey)return;
  if(['ArrowLeft','ArrowRight'].includes(e.key)&&['serve','hold','back'].includes(v.phase)){
   e.preventDefault();e.stopPropagation();if(!e.repeat)hit(v,Number(e.key==='ArrowRight'))
  }
 }
 function hook(v){
  v.canvas=v.root.querySelector('canvas');
  const c=v.canvas;
  if(v.phase==='album'){
   for(const btn of v.root.querySelectorAll('[data-act=jziPhoto]'))btn.setAttribute('aria-pressed',String(+btn.dataset.val===read().photo));
   return
  }
  c.onclick=e=>{
   const area=c.getBoundingClientRect(),x=(e.clientX-area.left)/area.width;
   if(v.phase==='ready'){command(v,'jziServe');return}
   if(!['serve','hold'].includes(v.phase)||v.paused)return;
   // 两个接球圈都在场地右边。点左半场等同于选左圈。
   hit(v,Number(x>art().yard.kid/480))
  }
 }
 function action(k,val,btn){
  if(!k.startsWith('jzi'))return false;
  if(active&&active.root.contains(btn)&&(here().id==='jziCourt'||W().panel.contains(btn)))command(active,k,+val);
  return true
 }
 function mount(root){
  leave();
  const v=active={root,phase:first(),j:Math.min(2,read().point),u:0,side:0,choice:-1,t:0,live:false,paused:false,raf:0,streak:0};
  root.onkeydown=e=>key(v,e);hook(v);show(v);draw(v);
  return v
 }
 function hydrate(el){
  if(S.guest)return;
  const root=el.querySelector('.jzi');if(root)mount(root);
  for(const note of el.querySelectorAll('.jzi-note')){
   note.querySelector('canvas').getContext('2d').drawImage(art().souvenir([2,3,0,3][+note.dataset.film]),0,0)
  }
 }
 function freeze(){
  if(active&&running(active))pause(active,true)
 }
 window.addEventListener('blur',freeze);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)freeze()});
 Q.matchCourt={
  read,open(){
   W().playAt('court','水塔下 · 这一脚算谁的','rvVolley',block({id:'jziCourt'}),'.jzi',ports,
    {close:leave,key(e){if(active)key(active,e)}},action,root=>{const v=mount(root);focus(v)})
  }
 };
 Q.modules.push({block,action,hydrate,leave})
})();
