'use strict';
// 甲板属于复原档案。只用今天红票的复印件检票，照片里的原件不会离开长椅。
(()=>{
 const W=QCWorld,{button:b,main,row,slip,flags:f,prop,road}=W;
 W.canBoard=(x=S)=>!x.guest&&!practice&&!!(x.clues.path||x.ending);
 const punched=()=>W.has('punched');
 const on=()=>!!f().sailed,land=()=>!!f().docked;
 const say=(title,msg,...items)=>W.pop(title,slip(msg)+row(...items),'rvLow');
 const time=17;let castAt=0;
 function at(t){
  if(!on())return 0;
  if(W.still()||land())return 1;
  return Math.min(1,Math.max(0,(t-castAt)/time))
 }
 function finish(){
  f().docked=true;f().crossing=1000;W.hud();W.redraw();persist(false);W.note('靠岸了。舷窗里，北栈只剩一排灯。',5200)
 }
 W.pack.punched=['打过孔的红票','一张复印件。检票钳在船头上留了一弯月牙，原票还在相片里。'];
 W.pack.letterboat=['折纸渡轮','孩子把两角叠在了一起。「这样不管我朝哪头走，都有个船头。」阁楼窗台正好看得见江。'];
 function ticket(){
  W.pop('收班前　/　检票',`<div class="rvRip ${punched()?'punched':''}"><b>北栈　→　江心渡</b><span>末班　 伍角　 08.16</span></div>`+
   slip(punched()?'「船头上有个月牙，是老钳子咬出来的。别丢，回来看夕阳还能用。」':'「今天这张票可坐不上当年的船。复印一张给我，你把原件收好。」')+
   row(punched()?main('seek:bell','去拉船钟'):main('punchTicket','递过复印的红票'),b('resume','放回挎包')))
 }
 W.handlers.punchTicket=()=>{
  if(!W.canBoard()||S.river.scene!=='ferry')return;
  W.pickup('punched',true);W.dismiss();Q.audio?.tapeSwitch?.();W.note('咔哒，船票缺了一小角。船长朝你指了指钟绳。',4700)
 };
 function bell(){
  if(!punched()){say('钟绳','售票窗里有人探出头来。「先让师傅在票上打个记号！」',main('seek:ticket','拿出船票'));return}
  if(land()){say('钟声散在水上','原来回声比船慢这么多。从对岸听，只像敲了一声。',main('repeatTrip','再过一次江'),road('past','回到照片'));return}
  if(on()){say('两声船钟','第一声是离开，第二声是让岸上的人知道，船已经开了。',main('resume','松开钟绳'),b('dockNow','看靠岸'));return}
  say('手搭在麻绳上','「等最后一位坐下了你就拉。要拉两次，对岸听得见。」',main('castOff','拉响两声，开船'),b('resume','再等等'))
 }
 W.handlers.castOff=()=>{
  if(!W.canBoard()||!punched()||S.river.scene!=='ferry')return;
  castAt=W.elapsed();Object.assign(f(),{sailed:true,docked:false,crossing:0});
  W.dismiss();W.hud();W.redraw();Q.audio?.scheduleBells?.([.04,1.05]);persist(false);
  if(W.still())finish();else W.note('两声船钟。木栈桥慢慢退到身后。')
 };
 W.handlers.repeatTrip=()=>{
  if(!W.canBoard()||S.river.scene!=='ferry')return;
  Object.assign(f(),{sailed:false,docked:false,crossing:0});W.enter('ferry')
 };
 W.handlers.dockNow=()=>{if(on()){W.dismiss();finish()}};
 W.handlers.paperBoat=()=>{
  if(S.river.scene!=='ferry'||!W.canBoard()||W.has('letterboat'))return;
  W.pickup('letterboat',true);W.dismiss();
  W.note('「把船带回阁楼，停在窗台上吧！」',5600)
 };
 function child(){
  const folded=W.has('letterboat');
  let line='小孩把废票叠成了船。两边都翘着尖尖的角，你看不出它要往哪头开。';
  if(folded)line='他往岸边指。「你家阁楼朝江吗？停在窗台上，我坐船就能看见。」';
  if(W.boatParked())line=f().sillBoat==='lit'?
   '他贴着玻璃从岸边数过去。「一、二……第七盏！跟咱们船上的灯一样。下次过江我就认得你家啦。」':
   '「船停在窗台上啦？」他从铅笔盒里抽出一支短铅笔。「我给它扎了七个小窗，拿盏小灯照照看。」';
  say('一大一小两个乘客',line,folded?b('deckSit','挨着坐一会'):main('paperBoat','跟他折一只'),b('page:show','看当年的节目单'))
 }
 // 只在当前甲板换坐姿。船照常开，离开或读档后仍站在长凳前。
 let seat=null,figure;
 function sitByChild(deck,e){
  if(!seat||deck.canvas!==$('rvScene'))return;
  // 船舱已经入夜的部分不能再盖一遍暗色。只给新坐下的乘客和箱子上色。
  figure||=W.paperCanvas(42,50);
  const c=figure.getContext('2d');
  c.clearRect(0,0,42,50);c.save();c.translate(-123,-139);
  const {r,p,line,oval,panel,poly,windowBox}=W.ink(c),ink='#211e45',pants='#394373';
  // 乘客把小绿箱挪到脚边。坐板在 168 行，前脚刚好挨着甲板。
  oval(145,183,18,3,'#24133766');
  r(151,165,6,4,ink);r(152,166,4,2,'#43335f');
  panel(148,168,12,16,'#477a7c','#c7dcad','#24415c');
  r(149,172,9,2,'#ffe6bb');r(154,175,1,8,'#ffbc71');
  const t=e.still?0:e.t,lift=Math.max(0,Math.round(Math.sin(1.8*t)));
  for(const [knee,foot,y] of [[132,131,181-lift],[138,137,183]]){
   line(136,165,knee-2,167,ink,6);line(knee-2,167,foot-2,y-3,ink,5);
   line(136,166,knee-1,168,pants,4);line(knee-1,168,foot-1,y-3,pants,3);
   line(136,166,knee,168,'#776e98');
   r(foot-4,y-3,7,4,ink);r(foot-2,y-3,4,2,pants);
   r(foot-3,y-1,5,1,'#edbd99');p(foot-2,y-3,'#ffe28d')
  }
  const up=Math.round(.5-.5*Math.cos(t*1.35));
  windowBox(130,143,18,25,()=>W.actor(c,138,174-up,{...e,look:'hero',dir:'left',walking:false}));
  line(137,160-up,132,165,ink,4);line(137,161-up,133,165,'#b65443',3);
  line(137,160-up,133,164,'#f2a24b',2);r(131,165,3,2,'#ffcc9e');
  if(!W.boatParked()){
   poly(ink,125,160,130,161,133,157,136,161,140,160,136,166,129,166);
   poly('#fff9d9',130,162,133,158,136,162);
   poly('#e2a777',133,158,136,162,134,162);
   poly('#ffdb98',126,161,133,163,139,161,135,165,130,165);
   line(129,162,132,163,'#fffad6');p(135,163,'#d34c46')
  }
  const dark=Math.max(0,Math.min(1,(e.crossing-.13)/.84));
  c.globalCompositeOperation='source-atop';c.globalAlpha=dark*dark*(3-2*dark);
  r(123,139,42,50,'#07134452');c.restore();
  deck.drawImage(figure,123,139)
 }
 function rise(focus=true){
  if(!seat)return;
  window.removeEventListener('keydown',deckKeys,true);
  seat.remove();seat=null;
  $('rvPlane').style.marginLeft='';W.root.classList.remove('rvSitting');
  if(!focus)return;
  W.redraw();
  const stop=$('rvStops').querySelector('[data-stop=bench]');
  (stop?.offsetWidth?stop:$('rvSites').querySelector('[data-spot=bench]')||W.root).focus({preventScroll:true})
 }
 function deckKeys(e){
  if(!seat||dlg.open||e.ctrlKey||e.altKey||e.metaKey)return;
  const k=e.key.toLowerCase();
  if(!['enter',' ','escape','e','arrowleft','arrowright','arrowup','arrowdown','a','w','s','d','b','n','m'].includes(k))return;
  e.preventDefault();e.stopPropagation();
  if(!e.repeat&&!['b','n','m'].includes(k))rise()
 }
 W.handlers.deckSit=()=>{
  if(seat||W.current()!==W.maps.ferry||!W.canBoard()||!W.has('letterboat'))return;
  W.dismiss(false);
  seat=document.createElement('button');seat.type='button';seat.dataset.w='deckRise';seat.className='rvRise';
  seat.innerHTML='<span>'+Q.inputHint('点任意处起身','点任意处起身　·　Esc')+'</span>';
  seat.setAttribute('aria-label','起身，回到甲板');
  seat.setAttribute('aria-description','你挨着折纸船的孩子坐在长凳上。'+(W.boatParked()?'小船留在阁楼窗台。':'小船搁在膝上。')+'按回车、空格或 Esc 起身。');
  // 沿用北栈长椅的全屏画框，竖屏把机位移向船尾，最多移到画面左沿。
  $('rvPlane').style.marginLeft='clamp(0px, min(88.8889dvh, 105vw) - 50vw, min(40dvh, 47.25vw))';
  W.root.classList.add('rvSitting');W.root.append(seat);seat.focus({preventScroll:true});
  window.addEventListener('keydown',deckKeys,true);W.redraw()
 };
 W.handlers.deckRise=()=>rise();
 function bow(){
  if(land()){say('回头望','楼顶一盏灯亮起来。一扇又一扇，沿江排到电台的天线底下。',road('bridge','到桥上看一眼',true),road('past','回北栈'),b('room',W.has('letterboat')&&!W.boatParked()?'带纸船回阁楼窗边':'回阁楼'));return}
  if(on()){say('迎风的船头','窗里的灯一盏一盏浮上江面。你听见身后的孩子偷偷数，数到第七盏就停下。',main('resume','站着吹会儿风'),b('dockNow','快进到靠岸'));return}
  say('护栏边','一只手拉住岸上的缆绳。绳子松开的时候，码头就开始往后走了。',punched()?main('seek:bell','去拉船钟'):main('seek:ticket','去检票'))
 }
 W.addPlace('ferry',{title:'末班渡轮',sub:'在甲板上看一场落日',date:'2008 / 08 / 16　复原图',area:1,year:2008,water:.7,phase:'dusk',back:'web',
  init(r,o){castAt=o.restore?-Math.max(0,Math.min(1000,+f().crossing||0))*.001*time:0},
  env:(r,t)=>({crossing:at(t),noActor:!!seat}),
  overlay:sitByChild,
  focus:()=>!punched()?'ticket':!on()?'bell':land()?'exit':'bow',
  hint:()=>!punched()?'把红票给船员看。':!on()?'最后一位旅客坐下了。':'',
  tick(t){
   if(!on()||land())return;
   const p=at(t);
   if(p>=1){finish();return}
   const value=Math.floor(p*100)*10;
   if(value!==f().crossing){f().crossing=value;if(value%50===0)persist(false)}
  },
  leave(){rise(false);Q.audio?.stopBells?.()},
  spots:[
   prop('ticket','检票窗',ticket),
   prop('bench','折纸的孩子',child),
   prop('pilot','船长',()=>say('船长',land()?'「看，最后那盏白灯。熄了才算收班。」':on()?'「以前看这两排灯就知道要靠哪头的岸。小心脚下。」':'「钟响的时候看一眼岸上。赶上最后这趟，总有人要挥个手。」',land()?b('repeatTrip','再走一次'):main('seek:bell','去船钟旁'),b('resume','听水声'))),
   prop('bow','到船头去',bow),
   prop('bell','拉船钟',bell),
   prop('exit','下船',()=>say('跳板边',land()?'这趟过江到这里停了。捏紧打过孔的票，你还能回到那张照片。':'你随时可以从档案里回来。下次再走，票根还在。',road('past','回到北栈',true),b('web','回电脑')))
  ]
 });
 const cards=['红票','渡船','白杠凳','后窗','广播间','收班','黄昏'];
 const title=i=>i===0&&!S.shot?'长椅':cards[i];
 // 480 × 270 底片上的实际位置。框住后窗和机架、广播桌、喇叭。
 const marks=[
  [157,175,73,27],[156,61,158,72],[305,155,29,50],[111,97,52,75],[331,88,57,78],[389,85,35,28],[301,142,56,64]
 ];
 const harbour=()=>W.canBoard()?main('past','走进北栈'):main('page:photo','回摄影帖核图址');
 function next(n){
  if(n===2)return b('walk:hall','去候船室');
  if(n===3)return b('walk:darkroom','去暗房看印样');
  if(n===4)return b('walk:studio','去江面电台');
  if(n===6&&W.canBoard())return b('walk:ferry','登上渡船');
  return ''
 }
 function description(n){
  switch(n){
   case 0:return !S.shot?'2023 年。长椅还在北栈。':'2023 年。红票在长椅的'+(S.side==='R'?'右':'左')+'端。';
   case 1:return '摄影帖的两张照片用过同一个图址。找回十六日的旧照，渡船回来了。';
   case 2:
    if(S.tasks.stl?.done)return '面馆回单上，八把白杠凳一把不少。收摊前，它们摞在长椅旁。';
    if(S.clues.l62)return '看 L62 印样的下沿。雨衣旁的一摞红凳，凳脚还露在外面。';
    return '取片留言里提到抱凳子。回看摄影帖的旧照，长椅旁果然有一摞红凳。';
   case 3:{
    const via=Q.lensSource?.()||(S.tasks.stl?.done?'据旧照':'此前已核，来源未留存');
    return via+'。候船室后窗，三脚架对着长椅。木窗扣就在镜头旁。'
   }
   case 4:return '来信和蓝单 26 补上了广播员的工作位置。灯下两只带盘，右手边是话筒。';
   case 5:return '对齐两声船钟，剪出收班的片刻。喇叭歇了，后窗的机器还在转。';
   case 6:return W.restored()[2]?'停航前的黄昏。抱凳子的人从长椅前经过。':'停航前的黄昏。广播间门外亮起一盏灯。'
  }
 }
 // 复原图只夹公开的原件。私信与封存的声音仍留在校对席。
 function references(available){
  const out=[];
  if(available[1])out.push(['page:ledger','摄影帖图址记录']);
  if(available[2]){
   if(S.tasks.stl?.done)out.push(['page:stlBook','面馆回单']);
   else if(!S.clues.l62)out.push(['page:claim-1','取片留言']);
   if(S.clues.l62)out.push(['page:l62','L62 印样'])
  }
  const via=available[3]&&Q.lensEvidence?.();
  if(via==='map')out.push(['geometry',available[5]?'放映单 · 机位图与两声船钟':'逆光社机位图']);
  if(via==='frame')out.push(['walk:hall','候船室的取景框']);
  if(available[4])out.push(['page:blue','蓝单 26']);
  if(available[5]&&via!=='map')out.push(['page:show','放映单上的船钟']);
  return out
 }
 function paintPhoto(out,n){
  const c=out.getContext('2d'),e={year:n?2008:2023,level:n,phase:'dusk',evidence:W.pierEvidence(n),side:n||!S.shot?'':S.side,people:true,still:true,boat:0,t:2.5};
  W.pierPaint(c,{...e,layer:'back'});W.pierPaint(c,{...e,layer:'front'})
 }
 W.moves.changes=raw=>{
  const n=Number(raw),k=W.priorPhoto(n);
  if(!Number.isInteger(n)||k<0||!W.restored()[n]||S.guest||practice)return;
  const [x,y,w,h]=n===6&&!W.restored()[2]?[319,100,30,36]:marks[n];
  modal('北栈复原图　/　'+title(n),`<figure class="rvBeforeAfter">
   <div class="rvPairPier">
    <canvas id="rvPrior" width="480" height="270" aria-label="上一张 · ${title(k)} · ${description(k)}" role="img"></canvas>
    <div class="rvNewView"><canvas id="rvPresent" width="480" height="270" aria-label="这一张 · ${title(n)} · ${description(n)}" role="img"></canvas>
     <i aria-hidden="true" style="left:${100*x/480}%;top:${100*y/270}%;width:${100*w/480}%;height:${100*h/270}%"></i></div>
    <input id="rvRestoreRange" aria-label="叠看之前和现在的北栈" type="range" min="0" max="100" value="100">
   </div>
   <figcaption id="rvChangeLine" role="status"></figcaption></figure>
   <div class="rvChangeBar"><button id="rvPrevChange" class="tool">◀ ${title(k)}</button><button id="rvNextChange" class="tool">${title(n)} ▶</button>
    <div class="choices">${next(n)}${harbour()}</div></div>
   <details class="rvPierDetail"><summary>放大框内细节</summary>
    <canvas id="rvDetail" width="${w}" height="${h}" aria-hidden="true" style="--ratio:${w/h}"></canvas>
   </details>`,'big rvPierAlbum');
  paintPhoto($('rvPrior'),k);paintPhoto($('rvPresent'),n);
  const slider=$('rvRestoreRange'),before=$('rvPrevChange'),now=$('rvNextChange'),line=$('rvChangeLine');
  const detail=$('rvDetail'),fold=detail.parentElement;
  // 直接从两张底片取同一块像素。推开分界线时，小图也沿同一处建筑交替。
  function enlarge(){
   if(!fold.open)return;
   const split=Math.max(0,Math.min(w,Math.round(480*slider.value/100)-x));
   const c=detail.getContext('2d');
   c.drawImage($('rvPrior'),x,y,w,h,0,0,w,h);
   if(split)c.drawImage($('rvPresent'),x,y,split,h,0,0,split,h)
  }
  fold.ontoggle=()=>{
   if(!fold.open)return;
   enlarge();fold.scrollIntoView({block:'nearest'})
  };
  function slide(value){
   const full=value===100,old=value===0;
   slider.value=value;
   slider.parentElement.style.setProperty('--reveal',value+'%');
   slider.setAttribute('aria-valuetext',full?title(n):old?title(k):'叠看 '+value+'%');
   before.setAttribute('aria-pressed',String(old));
   now.setAttribute('aria-pressed',String(full));
   const label=full?description(n):old?description(k):title(n)+'　/　'+title(k);
   if(line.textContent!==label)line.textContent=label;
   enlarge()
  }
  before.onclick=()=>slide(0);now.onclick=()=>slide(100);
  slider.oninput=()=>slide(+slider.value);slide(100)
 };
 W.handlers.board=()=>{if(!S.guest&&!practice)reconstruct(W.level())};
 W.moves.restoreView=n=>{
  if(S.guest||practice||!Number.isInteger(+n)||+n<0||!W.restored()[+n])return;
  reconstruct(+n,true)
 };
 function reconstruct(n,focus=false){
  const year=n?2008:2023,available=W.restored(),facts=references(W.pierEvidence(n));
  const keys=cards.map((_,i)=>b('restoreView:'+i,!available[i]?'·':title(i),'',`aria-label="${!available[i]?'未复原':title(i)}" aria-pressed="${i===n}" ${!available[i]?'disabled':''}`)).join('');
  const text=description(n);
  W.pop('软木板　/　北栈的七张相片',`<div class="rvArchiveStrip">${keys}</div>
    <figure class="rvPanorama"><canvas width="480" height="270" role="img" aria-label="${year} · ${title(n)}"></canvas><figcaption><b>${year}.08.16</b>　${text}</figcaption></figure>`+
    row(...(n?[b('changes:'+n,'和上一张叠看')]:[]),harbour(),W.canBoard()?b('walk:ferry','登船'):b('resume','收好'),b('book','翻开任务本'))+
    (facts.length?`<details><summary>夹在背后的出处</summary><div class="rvPoints">${facts.map(([id,label])=>b(id,label)).join('')}</div></details>`:''),'rvAlbum');
  paintPhoto(W.panel.querySelector('canvas'),n);
  if(focus)W.panel.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})
 }
})();
