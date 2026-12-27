// 老渡口勺子没刻度，倒到空或者满。锅盖响到第七下是从石头汤的小屋借来的约定。
(()=>{
 'use strict';
 const A='石头汤',B='纸月牙',C='绒布圈',D='雨檐',E='半勺醋',F='七粒豆';
 const post=(id,site,who,when,title,text,board,tags,links)=>{
  Q.page(id,site,title,who,when,text,{board,tags,links});
  return (who,date,body,refs=[])=>Q.reply(id,who,date,body,refs)
 };
 const pin=(id,to,txt)=>(Q.more[id]??=[]).push([to,txt]);
 pin('mlkPaper-4','jugNeck','瓶里的葱重新长了一截');
 pin('mlkRetire-2','jugThread','系上蓝线，试试你家能装多少');
 pin('hutsoup-2','jugMeter','你后来真数到第七下了吗');
 pin('rodSound-2','jugEar','一勺和半勺听得出来么');
 pin('stlBus-5','jugStools','第一天开摊，最后那两只凳子');
 pin('nctLetter-1','jugTwo','两个人都坐下来以后，锅谁看');
 pin('nctLetter-3','jugTwo','挪了三回的那张凳子');
 pin('hutsoup-6','jugOrder','那锅汤还在，谁给你留的');
 pin('nctEdit-5','jugTray','把汤分好再切葱');

 const neck=post('jugNeck','press',A,'2010-05-11 11:17','认领昨天的罐头瓶，另寻失主一名',
  '我妈刚才打来电话。我们家的瓶子里有半根葱，拿错的那只瓶底有一道蓝印。她拿我认回的瓶子盛满水往锅里一倒，跟从前差了两口。',
  '桥湾问物','送奶站 玻璃瓶 蓝毛线 瓶里的葱 北栈 量水',[['mlkPaper-4','昨天拿错的那只'],['jugThread','两只瓶子换了身衣服'],['jugTray','照着蓝线量量']]);
 neck(B,'2010-05-11 11:24','把你妈请到电话那头，问问短了两口，还是多出来两口。');
 neck(A,'2010-05-11 12:02','短。我怎么算都只有一口。');
 neck(C,'2010-05-11 16:45','找对了！线是我系的，瓶子是我家的，我管浇花。我弟弟那只小一点，他给葱浇。');
 neck(A,'2010-05-11 17:08','贪嘴问一句。那葱谁吃？');
 neck(C,'2010-05-11 18:53','养了快俩月，长了三截，我弟拿尺子量完，把尺子留下看门。');
 neck(B,'2010-05-12 07:09','换过来了。把你家那两口写在底上了，数一数。');

 const meter=post('jugMeter','press',A,'2012-03-06 19:12','北栈渡船上，一锅汤怎么带给两家',
  '我妈让我一边捎半锅。大锅能盛八碗，蓝壶五碗，白缸三碗，平常那把勺子出门时给她拿回去了。我说还有半根葱能探一探，她拿去切了。',
  '三餐问答','倒汤 分一半 分水 八五三 平分一锅汤 量杯 轮渡',[['hutsoup-2','我替她数过七下'],['jugEar','现在改听了'],['jugStools','忘带勺的后来开起摊子'],['jugTray','把蓝壶递给我']]);
 meter(E,'2012-03-06 19:27','遇着了。大锅在我家，壶里面半勺晃来晃去的。你拿什么量的？');
 meter(A,'2012-03-06 19:59','那半勺是添的。照我妈的法子，大锅跟蓝壶里一样多，添进去她才放心。');
 meter(D,'2012-03-06 20:24','她的法子管用吗？我要是带着汤过江，下船的时候能剩半锅就算我手稳。');
 meter(A,'2012-03-06 21:44','全程不许我估。她让我倒就倒，倒满了才能停，倒空也成。过了江我还比平时多腾出一只手。');
 meter(F,'2012-03-07 09:13','想了一晚上，你是怎么听出来满了的？');

 const ear=post('jugEar','radio',F,'2014-07-04 12:17','带一只耳朵来试，另一只留给路上的车铃',
  '借来三个搪瓷家伙。我告诉他，有声音就成，里头装多少无所谓。他不干，坐在旁边等我倒清水，一杯一杯，把满的那个音记下来。',
  '江面采声课','搪瓷杯 倒水声 锅盖响 空锅 蓝壶',[['rodSound-2','锅边上一阵雨'],['jugMeter-5','上回问了没来得及答'],['jugTwo','后来隔着一桌，他又把耳朵凑过来'],['jugTray','现在就听']]);
 ear(A,'2014-07-04 12:28','你自己试试，大壶嘴靠近一点，满的时候差不多在喊人。');
 ear(C,'2014-07-04 13:07','我手里有一块厚绒布，托着壶底。省得大家听完只记得放下来的那声。');
 ear(F,'2014-07-04 13:11','那一声好听，先别省。');
 ear(E,'2014-07-05 08:03','录的时候我让了一步，有人给我端了两只碗来，说听一会儿也累了。');
 ear(A,'2014-07-05 09:40','说她不吃，还攥着只空碗站那儿，边搅边听。');

 const thread=post('jugThread','room',C,'2016-06-18 17:04','三只杯子，给蓝线找个新用处',
  '送奶站搬旧箱时，从最底下滚出俩线团，纸月牙认得。给大锅配了一件，蓝壶配一件，白缸太小，套在把上。谁还会那道分水题？',
  '旧箱子手工班','蓝毛线 套杯 退瓶 量水 玻璃罐 一大一小',[['mlkRetire-2','等了六年的线'],['jugNeck','拿回来的瓶子少两口水'],['jugTray','先试一锅清水']]);
 thread(B,'2016-06-18 17:30','你要浇葱，你弟要浇花，剩下一点冲掉瓶底的泥。');
 thread(C,'2016-06-18 17:41','又倒了。我弟只管那根葱。你拿哪个杯子去都好，给我俩一样多的水。');
 thread(B,'2016-06-18 17:56','记下了。蓝壶三份，白缸三份，锅里还有两份。');
 thread(C,'2016-06-18 18:27','我俩浇完站门口等，谁也不肯把杯子交出去，等我妈用锅里的水把俩泥脚也冲了。');

 const stools=post('jugStools','pic',D,'2018-11-19 07:11','想要张收摊前的照片，认认昨晚坐哪儿',
  '昨晚我替楼上买汤，到跟前不想动了。老板把我塞进第一桌靠右的空位，给了我一只烫烫的热水袋。早晨来还，他说那张桌子边上一直就一把凳。',
  '北栈街坊','开张 热水袋 借凳子 汤摊 候船室 两碗汤',[['hutsoup-4','老板记得我'],['stlBus-5','小一点的凳子在哪'],['jugTwo','谁说了句「加一把」'],['jugTray','过来帮手']]);
 stools(A,'2018-11-19 08:10','我也想找张照片。妈走之前跟我说，第一桌俩凳子不能挪开的。');
 stools(D,'2018-11-19 09:02','我起身时腿一软，倒是扶了好一阵。好像看见凳底下还有一道白边。');
 stools(C,'2018-11-19 10:24','一把坐的，一把搁饭盒。走之前一个扣在另一个上头，擦地的阿姨抬着两把一起走了。');
 stools(A,'2018-11-19 11:06','找到了。那俩黏在一块儿，我还没舍得拆。凳子一翻，里头夹着昨晚第一份菜单。');

 const two=post('jugTwo','radio',E,'2021-03-09 21:17','昨儿个换了一张桌，第二把凳子一直没空',
  '问老板要一勺醋。他端着碗，在他妈旁边坐下了。我等了足有两三分钟，他妈把空的那只碗往旁边一放，站起来要给我拿。我就跟她说「我说的是半勺，我自己找」。',
  '夜班车收工','小摊第一桌 司机 末班车 分汤 坐下来吃饭 放下漏勺',[['nctLetter-3','他说手还往锅那边伸'],['nctLetter-1','想让她放下漏勺'],['jugStools','留了好多年的一把凳子'],['jugOrder','今年得有人守锅'],['jugTray','先坐下一起吃']]);
 two(A,'2021-03-09 21:26','你找的是哪一瓶？我妈起身后又把那几瓶换了个地方。');
 two(E,'2021-03-09 21:34','她指给我的。你站起来，两个凳子别动，她坐下来正好看见酱油和醋。');
 two(F,'2021-03-09 21:55','我坐了半天都没想到你俩是母子。你说坐下坐下，她还说我自己家有炉子。');
 two(D,'2021-03-10 09:26','路过听见有人夸汤，她一边答应一边往摊外头让，已经让到马路牙子边上了。');
 two(A,'2021-03-10 11:23','她又拐回来添汤。她那碗都搁凉了，还是从我碗里舀了去。');

 const order=post('jugOrder','press',D,'2023-08-17 12:35','征半小时的掌勺，管一顿饭',
  '北栈汤摊第一桌，今天我占了。替老板和他妈妈占的。只要还剩一个客人，他家俩人就有一个吃不上热的。谁来接一会儿手？',
  '读者搭把手','汤摊 七下就开饭 分一半 平分 倒汤 搭把手 老渡口',[['hutsoup-6','早上在老房子那儿听见的响声'],['jugTwo','上回坐下来吃是哪一年'],['jugMeter','当年装船的法子'],['jugTray','过来接一会儿锅']]);
 order(B,'2023-08-17 12:44','我带两只小瓶来。一大一小的缸子还在吗？');
 order(A,'2023-08-17 13:41','缸子带来了，蓝线套还是你给的。锅里刚好两份，要不给你们先盛着？');
 order(D,'2023-08-17 13:58','不用。你手上的勺子给我，我就坐门口。');
 order(E,'2023-08-17 14:03','漏勺也给她。');

 const tray=post('jugTray','room',A,'2023-08-17 16:48','七下就开饭',
  '先给浇葱的俩孩子倒点水。每回倒到一边空，或者另一边满。试好了，换我妈那口汤锅。',
  '夜校家常题','分汤 倒汤 分水 八五三 倒水游戏 量杯 平分汤 分量 倒水谜题 七下就开饭',[['jugOrder','给我占了两个座'],['jugThread','蓝线量水的来历'],['jugMeter','两家一人一半'],['jugEar','听一勺水'],['jugStools','第一张菜单']]);
 tray(B,'2023-08-17 17:02','我帮你数着，想往回倒就喊我。');
 tray(F,'2023-08-17 17:04','锅盖交给我，保证最后才响。');
 tray(D,'2023-08-17 17:13','楼上的人都说没闻到味道，走到门口又都问今天是什么汤。');
 tray(A,'2023-08-17 18:41','我妈连袖子都挽好了。劳驾谁找点事，先让她两只手都占着。');

 const ports=['mlkRetire-2','hutsoup-2','nctLetter-1','hutsoup-6'];
 const slips=[
  [B,'两双泥脚，冲干净了','蓝壶拿给他俩。您看见锅里那一点水了吗？还够妈妈洗一洗粘在脚边的泥。'],
  [A,'我妈撂下勺了','她说自己那份少了，挪到我这边来。两只碗拼着一瞧，没话了，偷偷往我碗里拨过去一只馄饨。'],
  [E,'漏勺替你拿着','她见了我手上的漏勺，说你也找个理由吃一碗呀。我站过她站的地方。锅口的热气扑过来，什么借口都想好了。'],
  [D,'第一桌添了两把新凳','催了半天，你俩总算肯坐下。门口那只热水袋还在，刚刚我把手放进去了，好暖和。']
 ];
 slips.forEach(([who,name],i)=>Q.echoPlace(who,t=>t.jug?.got>=(i===0?1:2),ports[i],name));
 const vessel=['锅','蓝壶','白缸'];
 const menu=['试水 · 浇葱浇花','第一桌 · 两碗一样多','夜摊 · 换口大锅'];
 const meals=['清汤','葱绿','葱白'];
 const questions=['蓝壶和白缸各装 3 份水。','把汤平分，锅和蓝壶各 4 份。','锅和蓝壶各 5 份，这回换大壶。'];
 const intro=['先点锅，再选壶或缸。倒空或倒满才停。','倒到一边空，或者另一边满。','大壶装 7 份。每只碗盛半锅。'];
 const W=()=>window.QCWorld.soupArt;
 const read=()=>S.tasks.jug||{round:0,path:[0],count:0,got:0,best:[0,0,0],taste:[2,1]};
 const valid=(n,k)=>Number.isInteger(n)&&n>=0&&n<k;
 // 每一张菜单都从起点列出所有可能的水位。反向看哪一倒更接近终点，走偏时也能接着问。
 function recipe(cap,goal){
  const poses=[[cap[0],0,0]],ids=new Map([[poses[0].join(),0]]),steps=[],from=[];
  for(const [idx,fill] of poses.entries()){
   const options=steps[idx]=[];
   for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    if(i===j)continue;
    const amount=Math.min(fill[i],cap[j]-fill[j]);
    if(!amount)continue;
    const to=fill.slice();to[i]-=amount;to[j]+=amount;
    const key=to.join();
    if(!ids.has(key)){ids.set(key,poses.length);poses.push(to)}
    const target=ids.get(key),move={from:i,to:j,litres:amount,target};
    options.push(move);(from[target]??=[]).push({idx,move})
   }
  }
  const end=ids.get(goal.join()),queue=[end],dist=[],guide=[];
  dist[end]=0;
  for(const n of queue)for(const {idx,move} of from[n]){
   if(dist[idx]!=null)continue;
   dist[idx]=dist[n]+1;guide[idx]=move;queue.push(idx)
  }
  return {cap,goal,poses,steps,end,guide,dist}
 }
 const orders=[recipe([8,5,3],[2,3,3]),recipe([8,5,3],[4,4,0]),recipe([10,7,3],[5,5,0])];
 const last=s=>s.path.at(-1);
 const finished=s=>orders[s.round].end===last(s);
 const top=32;
 Q.goodLadle=s=>{
  if(!valid(s.round,3)||!valid(s.got,4)||s.round>s.got||!Number.isSafeInteger(s.count)||s.count<0)return false;
  const {poses,steps,end}=orders[s.round],p=s.path;
  if(!Array.isArray(p)||p.length<1||p.length>top||s.count<p.length-1||
    s.count===p.length-1&&p[0]!==0||p.some(i=>!valid(i,poses.length)))return false;
  if(!p.every((id,i)=>!i||p[i-1]!==end&&steps[p[i-1]].some(m=>m.target===id)))return false;
  return (s.round<s.got||!finished(s))&&Array.isArray(s.taste)&&s.taste.length===2&&s.taste.every(i=>valid(i,3))&&
   Array.isArray(s.best)&&s.best.length===3&&s.best.every((v,i)=>i<s.got?Number.isSafeInteger(v)&&v>=orders[i].dist[0]:v===0)
 };
 Q.soupPrint=()=>!S.guest&&read().got?W().dinner(read()):null;
 function save(s){
  if(S.guest)return;
  S.tasks.jug=s;persist(false)
 }
 function serve(s){
  const n=s.round;
  s.best[n]=Math.min(s.best[n]||s.count,s.count);
  s.got=Math.max(s.got,n+1)
 }
 function start(s,n){
  if(n>s.got||!valid(n,orders.length))return;
  s.round=n;s.path=[0];s.count=0;save(s)
 }

 const stamp=(alt,game=false)=>`<canvas width="480" height="254" aria-label="${esc(alt)}" ${game?'tabindex="0" role="application"':'role="img"'}></canvas>`;
 const tab=(name,n,css='')=>b('jugTable',name,n,css||'jug-paper');
 const again=s=>tab('再分一次',s.round);
 const letterRow=s=>'<div class="jug-letters">'+ports.slice(0,s.got>1?4:1).map((id,i)=>a(id,['蓝线','石头汤','半勺醋','雨檐'][i])).join('')+'</div>';
 const bowlName=(s,i)=>(i?'他':'妈')+' · '+meals[s.taste[i]];
 function finishCard(s){
  const j=s.round,{dist}=orders[j];
  const score=s.best[j]===dist[0]?s.count===dist[0]?'最少 '+s.count+' 次':'这次 '+s.count+' 次，最好 '+s.best[j]+' 次':'这次 '+s.count+' 次，最少只用 '+dist[0]+' 次';
  const add=j===0?'开饭，倒汤':j===1?'再试大锅':'回第一桌';
  const line=['剩两份，给俩孩子洗泥脚。','娘俩总算吃了顿热的。点碗换葱花。','头一回，他俩同时下了班。点碗换葱花。'][j];
  return stamp(line)+`<div class="jug-side">
   <b>${score}</b><p>${line}</p>
   ${j?'<div class="jug-taste">'+[0,1].map(i=>b('jugTaste',bowlName(s,i),i)).join('')+'</div>':''}
   <div class="jug-keys">${tab(add,j===2?1:j+1,'jug-hot')+again(s)}</div>
   ${letterRow(s)}</div>`
 }
 function kitchen(s){
  if(finished(s))return finishCard(s);
  return stamp('用数字 1、2、3 选锅、蓝壶和白缸。先点倒出的，再点接的。',true)+
   `<div class="jug-side">
   <b>${questions[s.round]}</b>
   <div class="jug-pots">${vessel.map((name,i)=>b('jugPick',name,i,'jug-vessel')).join('')}</div>
   <div class="jug-status" role="status"></div>
   <div class="jug-keys">${b('jugUndo','退一步')+b('jugGuide','提示一倒')+b('jugReset','重来')}</div>
   ${s.got>s.round?'<div class="jug-keys">'+b('jugAlbum','看上次的照片')+'</div>':''}</div>`
 }
 function block(r){
  if(S.guest)return r.id==='jugTray'?'<p>两只杯子放在校对席。</p>':'';
  const s=read();
  if(r.id==='jugTray')return `<section class="jug" aria-label="锅边分汤">${kitchen(s)}</section>`;
  const i=ports.indexOf(r.id);
  if(i<0||!s.got||i&&s.got===1)return '';
  const [who,title,body]=slips[i];
  return `<aside class="jug-post" data-plate="${i}">
   ${stamp(title)}<div><b>${who} · ${title}</b><p>${body}</p>${a('jugTray','回到小摊')}</div></aside>`
 }
 let live=null;
 function tell(v,msg){
  const n=v.root.querySelector('.jug-status');
  if(n&&n.textContent!==msg)n.textContent=msg
 }
 const amount=(s=read())=>orders[s.round].poses[last(s)];
 function paint(v){
  const s=read(),c=v.canvas.getContext('2d');
  if(v.album||finished(s)&&!v.motion){c.drawImage(W().dinner(s,v.album?s.got-1:s.round),0,0);return}
  const {cap,goal}=orders[s.round];
  W().view(c,{round:s.round,cap,goal,fill:amount(s),pick:v.pick,over:v.over,motion:v.motion})
 }
 function feedback(v,msg=''){
  const s=read(),fill=amount(s),m=orders[s.round];
  for(const btn of v.root.querySelectorAll('[data-act=jugPick]')){
   const i=+btn.dataset.val;
   btn.setAttribute('aria-pressed',String(v.pick===i));
   btn.classList.toggle('jug-aim',v.over===i&&i!==v.pick);
   btn.setAttribute('aria-label',vessel[i]+'，现有 '+fill[i]+'，容量 '+m.cap[i]+'，要留 '+m.goal[i]);
   btn.classList.toggle('jug-ok',fill[i]===m.goal[i])
  }
  const undo=v.root.querySelector('[data-act=jugUndo]');
  if(undo)undo.disabled=s.path.length<=1;
  tell(v,msg||(v.pick>=0?'从'+vessel[v.pick]+'倒进哪一只？':s.count?'已倒 '+s.count+' 次。先选从哪儿倒。':intro[s.round]));
  paint(v)
 }
 function leave(){
  if(live?.raf)cancelAnimationFrame(live.raf);
  live=null;Q.audio?.soupStop?.()
 }
 function ready(v){
  if(v.raf)cancelAnimationFrame(v.raf);
  v.raf=0;v.motion=null;
  if(finished(read())){refresh(v);Q.audio?.soupLid?.();return false}
  paint(v);return true
 }
 function animate(v,move){
  v.motion={...move,q:0};feedback(v,'倒了 '+move.litres+' 份。共 '+read().count+' 次。');
  const start=performance.now(),ms=move.litres>2?740:585;
  let sounded=false;
  const tick=now=>{
   if(v!==live||!v.root.isConnected)return;
   const q=v.motion.q=Math.max(0,Math.min(1,(now-start)/ms));
   if(!sounded&&q>=.23){
    if(!document.hidden&&!S.hidden&&!dlg.open)Q.audio?.soupPour?.(move.litres);
    sounded=true
   }
   if(q===1||document.hidden||S.hidden||dlg.open){ready(v);return}
   paint(v);v.raf=requestAnimationFrame(tick)
  };
  if(S.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches){
   if(!finished(read()))Q.audio?.soupPour?.(move.litres);
   ready(v);return
  }
  v.raf=requestAnimationFrame(tick)
 }

 function input(v,k,n){
  if(S.guest||v!==live||here().id!=='jugTray'||v.motion&&!ready(v))return;
  const s=read();
  if(k==='jugAlbum'&&s.got>s.round){refresh(v,true);return}
  if(k==='jugResume'&&v.album){refresh(v);return}
  if(v.album)return;
  if(finished(s)){
   if(k==='jugTaste'&&s.round>0&&valid(n,2)){
    s.taste[n]=(s.taste[n]+1)%3;save(s);
    v.root.querySelector('[data-act=jugTaste][data-val="'+n+'"]').textContent=bowlName(s,n);
    v.canvas.setAttribute('aria-label',bowlName(s,0)+'，'+bowlName(s,1));paint(v);
    Q.audio?.spoon?.()
   }
   if(k==='jugTable'&&valid(n,3)&&n<=s.got){start(s,n);refresh(v)}
   return
  }
  const m=orders[s.round],node=last(s);
  if(k==='jugGuide'){
   const {from,to}=m.guide[node];
   v.pick=from;v.over=to;feedback(v,vessel[from]+' → '+vessel[to]+'。点'+vessel[to]+'倒入。');return
  }
  if(k==='jugReset'){
   start(s,s.round);refresh(v);return
  }
  if(k==='jugUndo'&&s.path.length>1){
   s.path.pop();s.count--;v.pick=v.over=-1;save(s);feedback(v,'退回上一步。已倒 '+s.count+' 次。');return
  }
  if(k!=='jugPick'||!valid(n,3))return;
  v.over=-1;
  if(v.pick===n){v.pick=-1;feedback(v);return}
  if(v.pick<0){
   if(!amount(s)[n]){feedback(v,vessel[n]+'是空的。先选装着的那只。');return}
   v.pick=n;feedback(v);return
  }
  const move=m.steps[node].find(t=>t.from===v.pick&&t.to===n);
  if(!move){feedback(v,vessel[n]+'满了。换个地方倒。');return}
  v.pick=-1;s.path.push(move.target);s.count++;
  if(s.path.length>top)s.path.shift();
  if(finished(s))serve(s);
  save(s);animate(v,move)
 }
 function refresh(v,album=false){
  const root=v.root,s=read();
  leave();root.innerHTML=album?stamp('上次留下的纪念照')+'<div class="jug-side">'+b('jugResume','回到刚才那一倒')+letterRow(s)+'</div>':kitchen(s);
  mount(root,album);
  focusChoice(root.querySelector('button'));
  if(root.offsetHeight<paper.clientHeight-8)root.scrollIntoView({block:'nearest'})
 }
 function mount(root,album=false){
  root.onkeydown=null;root.setAttribute('aria-label',menu[read().round]);
  const canvas=root.querySelector('canvas');
  const v=live={root,canvas,pick:-1,over:-1,raf:0,motion:null,album};
  if(album){paint(v);return}
  if(finished(read())){
   paint(v);
   if(read().round!==0){
    canvas.classList.add('jug-food');
    canvas.onclick=e=>{
     const b=canvas.getBoundingClientRect();
     input(v,'jugTaste',Number(e.clientX>=b.left+b.width/2))
    }
   }
   return
  }
  feedback(v);
  const pos=e=>{
   const b=canvas.getBoundingClientRect();
   const x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
   return x<0||x>=1||y<0||y>1?-1:Math.floor(3*x)
  };
  let drag=null;
  Q.dragSurface(canvas);
  canvas.onpointerdown=e=>{
   if(drag||e.button!==0||!e.isPrimary)return;
   if(v.motion&&!ready(v))return;
   const start=pos(e);
   if(start<0)return;
   drag={id:e.pointerId,start,prev:v.pick};
   canvas.setPointerCapture(e.pointerId);canvas.focus({preventScroll:true})
  };
  canvas.onpointermove=e=>{
   if(e.pointerId!==drag?.id||!amount()[drag.start])return;
   const i=pos(e);
   if(i===drag.start&&v.over<0)return;
   v.pick=drag.start;v.over=i;paint(v)
  };
  const cancel=e=>{
   if(e.pointerId!==drag?.id)return;
   v.pick=drag.prev;v.over=-1;drag=null;feedback(v)
  };
  canvas.onlostpointercapture=canvas.onpointercancel=cancel;
  canvas.onpointerup=e=>{
   if(e.pointerId!==drag?.id)return;
   const dest=pos(e),{start,prev}=drag;
   drag=null;v.over=-1;v.pick=prev;
   if(dest<0){feedback(v);return}
   if(start!==dest){
    if(!amount()[start]){feedback(v,'这只是空的。');return}
    v.pick=start
   }
   input(v,'jugPick',dest)
  };
  root.onkeydown=e=>{
   if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
   const i=['1','2','3'].indexOf(e.key);
   if(i>=0){e.preventDefault();e.stopPropagation();input(v,'jugPick',i)}
   else if(e.key==='Backspace'){e.preventDefault();e.stopPropagation();input(v,'jugUndo')}
  }
 }
 function action(k,val,btn){
  if(!k.startsWith('jug'))return false;
  if(live&&live.root.contains(btn))input(live,k,+val);return true
 }
 function hydrate(el){
  if(S.guest)return;
  const root=el.querySelector('.jug');if(root)mount(root);
  for(const note of el.querySelectorAll('.jug-post')){
   const n=+note.dataset.plate;
   note.querySelector('canvas').getContext('2d').drawImage(W().dinner(read(),n?read().got-1:0),0,0)
  }
 }
 Q.modules.push({block,action,hydrate,leave})
})();
