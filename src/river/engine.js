'use strict';
// 栖川场景。只保留一个绘图循环和一张画布，场景变化只换布局与事件。
(()=>{
 const W=window.QCWorld;
 const area=document.createElement('section');
 area.id='river';area.hidden=true;
 area.setAttribute('aria-label','栖川 · 现场');area.setAttribute('role','region');area.tabIndex=-1;
 area.innerHTML=`<div id="rvField"><div id="rvPlane"><canvas id="rvScene" width="480" height="270" aria-hidden="true"></canvas>
  <div id="rvSites"></div><div id="rvFoot" hidden></div></div>
  <button type="button" class="rvPan" data-pan="-1" aria-label="向左看" hidden>←</button>
  <button type="button" class="rvPan" data-pan="1" aria-label="向右看" hidden>→</button></div>
  <div id="rvHeader"></div>
  <div id="rvGuide"><div id="rvStory"></div><p id="rvLookHint" hidden>左右拖动画面，点名字直达。</p><nav id="rvStops" aria-label="现场可达的地方"></nav></div>
  <div id="rvNearby"></div>
  <div id="rvPanel" role="dialog" aria-modal="true" aria-labelledby="rvTitle" hidden></div>
  <div id="rvCaption" role="status"></div>`;
 document.body.insertBefore(area,$('popup'));
 const canvas=$('rvScene'),ctx=canvas.getContext('2d',{alpha:false}),plane=$('rvPlane'),box=$('rvField'),panel=$('rvPanel'),spots=$('rvSites'),foot=$('rvFoot');
 ctx.imageSmoothingEnabled=false;
 const keys=new Set(),moveKeys={ArrowRight:[1,0],d:[1,0],ArrowLeft:[-1,0],a:[-1,0],ArrowDown:[0,1],s:[0,1],ArrowUp:[0,-1],w:[0,-1]};
 let map=null,floor,layout,outside,targets=[],going=[],aim='',near='',dir='down',walking=false,owner=null;
 let time=0,dtLast=0,drawLast=0,frame=0,wakeup=0,hintTime=0,previousScene='',dirty=true;
 let focusBack=null,scale=1,offset=0,top=0,cam=240,span=480,running=false;
 let viewX=null,drag=null,ignoreClick=false,panned=false,lastAim=0,trigger=null;
 let entry=null,intermission=null,interaction='';
 const arrows=[...box.querySelectorAll('.rvPan')],stops=$('rvStops'),guide=$('rvGuide');
 const returns=[];
 const spotBy=id=>targets.find(t=>t.id===id);
 const xy=()=>[owner.x,owner.y];
 const face=value=>{
  dir=value;
  if(owner.journey)owner.journey.dir=dir
 };
 W.panel=panel;W.root=area;W.elapsed=()=>time;W.current=()=>map;
 W.button=(k,text,cls='',props='')=>{
  const to=k.startsWith('walk:')?k.slice(5):k.startsWith('visit:')?W.houses?.[k.slice(6)]:k==='past'?'past':'';
  const label=to&&W.travelLabel?W.travelLabel(to,text):text;
  return `<button type="button" data-w="${esc(k)}" class="${cls}" ${props}>${esc(label)}</button>`
 };
 W.main=(k,title)=>W.button(k,title,'rvAccept');
 W.note=(txt,delay=3200)=>{
  clearTimeout(hintTime);$('rvCaption').textContent=txt;
  hintTime=setTimeout(()=>$('rvCaption').textContent='',delay)
 };
 W.env=()=>{
  const r=owner||W.ensure(),name=r.scene;
  return {name,ending:S.ending,tasks:S.tasks,t:time,year:name==='room'?W.period(name).year:2023,phase:Q.morningSky?.()?'morning':'night',level:W.level(),people:true,boat:0,intro:false,
   still:W.still(),wall:r.paper,side:S.shot?S.side:'',lamp:r.lamp,mail:!r.flags.pc||S.mail.some(id=>!S.read.includes(id)),pet:S.pet,prints:r.picks,flags:r.flags,
   x:r.x,y:r.y,dir,walking,elapsed:time,...map?.env?.(r,time)}
 };
 const setPos=([x,y])=>{owner.x=Math.round(x*100)/100;owner.y=Math.round(y*100)/100};
 function background(on){
  for(const s of ['.desk','#drawer','#tray','#pet','.skip'])document.querySelector(s).inert=on;
  document.body.classList.toggle('rvAway',on);W.cardSync?.()
 }
 function markTarget(id=''){
  aim=id;
  for(const el of spots.children)el.classList.toggle('approaching',!!id&&el.dataset.spot===id);
  for(const el of stops.children)el.classList.toggle('approaching',!!id&&el.dataset.stop===id)
 }
 function stop(){
  going=[];if(aim)markTarget();walking=false;keys.clear();foot.hidden=true
 }
 function park(){
  if(frame)cancelAnimationFrame(frame);frame=0;clearTimeout(wakeup);wakeup=0;
  dtLast=0;drawLast=0;
 }
 const limit=x=>Math.min(480-span/2,Math.max(span/2,x));
 function beyond(side){
  if(!floor||span>=480)return null;
  const edge=cam+side*(span/2-12/scale);
  return targets.find(item=>side*(item.at[0]-edge)>0&&side*(limit(item.at[0])-cam)>.5)
 }
 function positionArrow(el,side){
  // 避开贴着画框的机位、木偶和门把手，优先让出前景中的物件。
  const edge=cam+side*span/2;
  const free=radius=>[184,99,144,63,221,37,233].find(y=>targets.every(({at:[x,v]})=>
   Math.abs((x-edge)*scale+side*26)>radius||Math.abs((v-y)*scale)>radius));
  const y=Math.max(3,Math.round(top+(free(47)??free(28)??184)*scale-22))+'px';
  if(el.style.top!==y)el.style.top=y
 }
 function recenter(jump=false){
  const x=limit(viewX??map?.focus?.(time)??owner.x);
  cam=jump||W.still()||Math.abs(cam-x)<.3?x:cam+(x-cam)*.20;
  const dx=span===480?offset:Math.round((span/2-cam)*scale);
  plane.style.transform=`translate3d(${dx}px,${top}px,0)`;
  for(const el of arrows){
   const side=+el.dataset.pan,hide=!beyond(side);
   if(el.hidden!==hide)el.hidden=hide;
   if(!hide)positionArrow(el,side)
  }
 }
 function sizeTargets(){
  // 夜校借盘时陆续开放两排电脑，数量会在同一幕内变化。
  box.classList.toggle('rvDense',scale<1.4&&targets.length>12)
 }
 function fit(initial=false){
  if(!running)return;
  const w=box.clientWidth,h=box.clientHeight;
  scale=Math.min(h/270,w/(map.whole||floor&&!stops.offsetWidth?480:215));
  if(!scale)return;
  span=Math.min(480,w/scale);offset=Math.floor((w-480*scale)/2);top=Math.floor((h-270*scale)/2);
  sizeTargets();
  $('rvLookHint').hidden=!floor||span>=480||panned;
  plane.style.width=Math.ceil(480*scale)+'px';plane.style.height=Math.ceil(270*scale)+'px';
  if(initial&&floor){
   const lead=targets.find(t=>t.main)||targets.find(t=>t.story&&!t.done)||targets.find(t=>t.story);
   if(lead)viewX=lead.at[0]*.72+owner.x*.28
  }
  recenter(true);W.redraw()
 }
 function lookAt(x){
  viewX=limit(x);recenter(true)
 }
 function place(el,[x,y]){
  el.style.left=(100*x/480)+'%';el.style.top=(100*y/270)+'%'
 }
 function point(e){
  const rect=plane.getBoundingClientRect();
  return [(e.clientX-rect.left)*480/rect.width,(e.clientY-rect.top)*270/rect.height]
 }
 function walk(p,spot){
  if(!floor||!panel.hidden)return;
  // 点物件时让它留在手指下，便于原处再点一次。点路面和按方向键才跟随人物。
  stop();viewX=null;
  if(spot&&span<480)viewX=Math.abs(spot.at[0]-cam)<=span/2?cam:spot.at[0];
  W.redraw();
  going=floor.path(xy(),p);
  if(!going.length){W.note('这里过不去。沿着路试试。');return}
  if(spot)markTarget(spot.id);
  if(W.still()){arrive(going.at(-1),spot);return}
  if(!aim||span<480){place(foot,going[going.length-1]);foot.hidden=false}
  area.focus({preventScroll:true})
 }
 function arrive(at,item){
  stop();setPos(at);nearUI();lookAt(item?.at[0]??owner.x);persist(false);W.redraw();
  if(item)interact(item)
 }
 function interact(item){
  if(!item)return;
  stop();W.redraw();
  interaction=item.id;
  if(item.face)face(item.face);
  if(item.sound)Q.audio?.[item.sound]?.();
  if(item.act)item.act(item);else map.touch?.(item);
  trigger=null;if(panel.hidden)interaction=''
 }
 function choose(id,immediate=false,source=null){
  const item=spotBy(id);
  if(!item||!panel.hidden||!running)return;
  const rapid=aim===id&&performance.now()-lastAim<460;
  lastAim=performance.now();
  trigger=focusTarget(area,source||[...spots.children].find(el=>el.dataset.spot===id));
  if(!floor||item.remote)interact(item);
  else if(immediate||rapid||W.dist(item.to,xy())<10)arrive(item.to,item);
  else walk(item.to,item)
 }
 W.choose=choose;
 function closest(){
  if(!floor)return null;
  let best=null,d=Infinity;
  for(const s of targets){
   const dist=W.dist(xy(),s.to);
   if(dist<d&&dist<=(s.radius||32)){d=dist;best=s}
  }
  return best
 }
 function nearUI(force=false){
  const sel=closest(),id=sel?.id||'';
  if(!force&&near===id)return;
  near=id;
  for(const button of spots.children)button.classList.toggle('near',button.dataset.spot===id);
  for(const button of stops.children)button.classList.toggle('near',button.dataset.stop===id);
  $('rvNearby').innerHTML=!sel||map.noNearby?'':W.button('use',sel.label,'use')+'<kbd>E</kbd>'
 }
 function renderTargets(){
  targets=(map.spots?.(owner)||[]).filter(Boolean).map(s=>{
    const p=s.at||layout.spots[s.id],to=s.to||layout?.approach?.[s.id]||p;
    return {...s,at:p,to:floor?floor.nearest(to):to}
  });
  sizeTargets();spots.replaceChildren();stops.replaceChildren();
  for(const item of targets){
   const el=document.createElement('button');
   el.type='button';el.dataset.spot=item.id;el.setAttribute('aria-label',item.label);el.title=item.label;
   el.className='rvSpot'+(item.main?' glowing':'')+(item.done?' visited':'')+(item.at[1]<52?' lower':'')+(item.at[0]>435?' edgeR':item.at[0]<45?' edgeL':'');
   place(el,item.at);
   el.innerHTML=`<i></i><span>${esc(item.label)}</span>`;
   el.onfocus=()=>{if(span<480&&el.matches(':focus-visible'))lookAt(item.at[0])};
   spots.append(el)
  }
  if(floor){
   for(const item of targets){
    const btn=document.createElement('button');
    btn.type='button';btn.dataset.stop=item.id;btn.textContent=item.label;
    if(item.main)btn.classList.add('rvAccept');
    btn.onfocus=()=>{if(span<480&&btn.matches(':focus-visible'))lookAt(item.at[0])};
    stops.append(btn)
   }
  }
  if(aim)markTarget(aim);
  nearUI(true)
 }
 // 场景换过招牌，或纸面换页后，按控件的动作找回焦点。
 function focusTarget(root,el){
  if(!el||!root.contains(el)||el===root)return null;
  const key=['spot','stop','w','act','pan'].find(k=>el.dataset[k]);
  return {el,key,value:el.dataset[key],val:el.dataset.val,id:el.id}
 }
 function restoreTarget(root,ref){
  if(!ref)return null;
  if(root.contains(ref.el)&&!ref.el.disabled)return ref.el;
  if(ref.id&&root.contains($(ref.id)))return $(ref.id);
  if(ref.key)return [...root.querySelectorAll('[data-'+ref.key+']')].find(el=>
   !el.disabled&&el.dataset[ref.key]===ref.value&&el.dataset.val===ref.val)
 }
 W.hud=()=>{
  if(!running)return;
  // 球场进门时可能还是今天，拨过灯才是旧景。拨回今天也随之收起回程。
  if(entry){
   const crossed=W.period(owner.scene).year!==entry.year;
   if(crossed&&returns.at(-1)!==entry)returns.push(entry);
   if(!crossed&&returns.at(-1)===entry)returns.pop()
  }
  if(floor&&W.sourcePlace(owner.scene))owner.journey=journey();
  else delete owner.journey;
  const active=panel.hidden&&focusTarget(area,document.activeElement);
  $('rvHeader').innerHTML=map.header?.(owner)||'';
  $('rvStory').innerHTML=map.story?.(owner)||'';
  W.markRoads?.(guide);
  renderTargets();map.ready?.();
  if(active&&panel.hidden&&!active.el.isConnected)(restoreTarget(area,active)||area).focus({preventScroll:true});
  W.redraw()
 };
 W.redraw=()=>{dirty=true;run()};
 W.keycap=(date,title,actions)=>{
  const key=owner?.scene,hasDate=W.streets?.[key]||['past','room','windowTape','quietPier'].includes(key);
  let stamp=W.hourTitle?.(key,date||'')||date||'',badge='';
  if(hasDate){
   const {year,tag}=W.period(key,date);
   if(!stamp&&key==='room')stamp=Q.playerDay().replaceAll('-',' / ');
   if(!/^\d{4}/.test(stamp))stamp=year+'　'+stamp;
   stamp=stamp.replace(/　(复原图|复原|原带回放)$/,'');
   if(!stamp.includes(tag))badge=`<span class="rvYearTag">${esc(tag)}</span>`
  }
  const when=stamp.replace(/　\s*\/\s*　/g,'　').split(/　| +(?=\d\d:\d\d)/)
   .filter(Boolean).map(s=>'<span>'+esc(s)+'</span>').join(' ');
  const back=returns.at(-1);
  const route=back?W.button('returnPlace','回 '+back.year+' '+W.placeName(back.key),'rvBackPlace'):'';
  const heading=title.split(' · ').map(part=>'<span>'+esc(part)+'</span>').join(' · ');
  return `<div class="rvPlace"><time>${when}${badge}${W.hourKey?.(key)||''}</time><strong tabindex="-1">${heading}</strong></div><div class="rvTools">${route}${actions||''}${W.button('pause','菜单','rvPause','aria-label="暂停与菜单"')}</div>`
 };
 function cover(v){
  for(const el of [box,$('rvHeader'),guide,$('rvNearby')])el.inert=v;
  area.classList.toggle('covered',v)
 }
 let panelController=null;
 function detachPanel(){
  const ctl=panelController;
  panelController=null;ctl?.close?.()
 }
 W.pop=(title,html,kind='',controller=null)=>{
  const opening=panel.hidden;
  const old=panel.querySelector('.rvBody');
  const same=!opening&&panel.className===kind&&($('rvTitle').textContent===title||kind==='rvHandbill');
  const scroll=same?old.scrollTop:0,active=same&&focusTarget(panel,document.activeElement);
  const height=same?old.parentElement.getBoundingClientRect().height:0;
  detachPanel();panelController=controller;stop();
  $('rvCaption').textContent='';
  if(opening){
   focusBack=trigger||focusTarget(area,document.activeElement);
   cover(true);
   panel.innerHTML=`<div class="rvBox"><header><h2 id="rvTitle" tabindex="-1"></h2>${W.button('resume','×','rvClose','aria-label="返回场景"')}</header><div class="rvBody"></div></div>`
  }
  panel.className=kind;
  const body=panel.querySelector('.rvBody');
  // 翻到字少的一面时纸框仍在原位，换页签或缩小窗口也能正常收起。
  body.parentElement.style.minHeight=height?'min(100%,'+height+'px)':'';
  $('rvTitle').textContent=title;body.innerHTML=html;
  W.markRoads?.(body);
  panel.hidden=false;
  body.scrollTop=scroll;
  const retained=restoreTarget(panel,active);
  const first=body.querySelector('.rvAccept:not(:disabled)');
  (retained||(first&&body.scrollHeight<=body.clientHeight?first:$('rvTitle'))).focus({preventScroll:true});
  W.redraw()
 };
 W.dismiss=(focus=true)=>{
  if(panel.hidden)return;
  detachPanel();panel.hidden=true;panel.replaceChildren();cover(false);
  if(focus&&running){
   const back=restoreTarget(area,focusBack);
   const marker=back?.dataset.stop&&[...spots.children].find(el=>el.dataset.spot===back.dataset.stop);
   (back?.offsetWidth?back:marker||area).focus({preventScroll:true})
  }
  focusBack=null;interaction='';W.redraw()
 };

 function leave(){
  running=false;stop();park();W.dismiss(false);
  entry=null;interaction='';returns.length=0;
  $('rvCaption').textContent='';map?.exit?.();map=null;floor=null;targets=[];outside=null;
  area.hidden=true;area.removeAttribute('data-scene');owner=null;
  background(false)
 }
 W.stop=leave;
 W.handlers.returnPlace=()=>{
  const dest=returns.at(-1);
  if(dest)W.enter(dest.key)
 };
 // 入口单列：灯光改变日期时，hud 会判断它是否需要显示为跨年回程。
 // 每张原帖各留一份快照，标签页切换和读档都能回到当时的站位。
 function journey(){
  return {key:owner.scene,dir,route:returns.filter(place=>place!==entry),entry}
 }
 const standing=()=>({at:xy(),dir,meet:typeof owner.flags.visit==='string'?owner.flags.visit:''});
 const bookmark=()=>({...journey(),...standing(),spot:interaction});
 W.sceneBookmark=()=>owner===S.river&&floor&&W.sourcePlace(owner.scene)?bookmark():null;
 function travel(key,opts){
  // 街坊图上没有人物坐标。按原帖或街区页的门牌点亮来处，读档仍在同一区。
  if(!running&&key==='city'&&here().fromScene===key&&opts.area===undefined){
   const page=here(),area=page.id==='atlas'?page.atlasArea:Q.streetAt(page)?.area;
   if(Number.isInteger(area)&&area>0&&W.areas[area])opts={...opts,area}
  }
  const page=!running&&!opts.restore&&here().fromScene===key?here().fromPlace:null;
  const replay=running&&owner.scene==='opening'&&opts.at&&intermission?.owner===S.river;
  const saved=opts.restore?S.river.journey:replay?intermission.place:page;
  intermission=null;
  if(saved?.key===key&&W.sourcePlace(key)){
   entry=saved.entry;returns.splice(0,returns.length,...saved.route);
   return {...opts,dir:saved.dir,...(opts.restore?{}:{at:saved.at,meet:saved.meet})}
  }
  if(key==='opening'&&running&&floor&&owner.flags.replay)intermission={owner,place:bookmark()};
  entry=null;
  if(!running||opts.restore||!floor||!W.maps[key].layout){returns.length=0;return opts}
  const source=owner.scene;
  if(key===source)return opts;
  const prior=returns.findIndex(place=>place.key===key);
  if(prior>=0){
   const [back]=returns.splice(prior);
   return {at:back.at,dir:back.dir,meet:back.meet,...opts}
  }
  const {year}=W.period(source);
  if(W.sourcePlace(source)&&(typeof W.streets[key]?.date==='function'||W.period(key).year!==year)){
   entry={key:source,year,...standing()}
  }
  return opts
 }
 W.enter=(key,opts={})=>{
  if(S.guest||practice||!owns(W.maps,key))return;
  if((key==='past'||key==='ferry')&&!W.canBoard()){
   if(opts.restore){S.river.scene='';delete S.river.journey}
   W.web('photo');notify('北栈复原图还没对上。回摄影帖核对原图地址。');return
  }
  if(key==='windowTape'&&!Q.mayRewind(S))return;
  if(key==='finale'&&!owns(endingNames,S.ending)||key==='quietPier'&&!['xs','xh'].includes(S.ending))return;
  const r=W.ensure(),next=W.maps[key];
  opts=travel(key,opts);
  if(!running){rememberScroll();outside=document.activeElement;plug('leave')}
  else map?.exit?.();
  if(dlg.open)shut();
  setDrawer(false);stop();park();W.dismiss(false);
  previousScene=r.scene;owner=r;r.scene=key;interaction='';delete r.journey;
  area.hidden=false;area.dataset.scene=key;map=next;
  layout=typeof next.layout==='function'?next.layout():next.layout;
  floor=layout?W.floor(layout):null;
  if(floor){
   setPos(floor.nearest(opts.at||((opts.restore&&previousScene===key)?xy():layout.spawn)))
  }
  dir=opts.dir||map.dir||'down';near='';running=true;dirty=true;
  time=0;viewX=null;drag=trigger=null;guide.scrollTop=0;
  area.classList.remove('fading','expose');
  area.classList.toggle('rvWalk',!!floor);
  $('rvCaption').textContent='';background(true);
  area.focus({preventScroll:true});
  map.init?.(r,opts);W.hud();fit(!opts.restore&&!opts.at);
  if(key==='city'&&panel.hidden)$('rvHeader').querySelector('strong')?.focus({preventScroll:true});
  draw();run();Q.audio?.mode?.();persist(false)
 };
 W.web=(dest,opts={})=>{
  const back=outside;
  const source=W.sourcePlace(owner?owner.scene:opts.fromScene);
  opts={...opts};delete opts.fromScene;delete opts.fromPlace;
  if(dest&&source&&!W.classic()&&dest!=='camera'&&!(source==='room'&&dest==='photo')){
   opts.fromScene=source;
   if(owner&&floor)opts.fromPlace=bookmark()
  }
  if(owner){owner.scene='';delete owner.journey}
  leave();
  S.hidden=false;
  const seat=W.streetSeat?.();
  if(dest)go(dest,opts,seat?.v===here()&&S.tabs.length<10);
  else if(seat&&!opts.keepTab)W.returnToSeat();
  else{render();(back&&back.isConnected&&back.offsetWidth?back:paper).focus({preventScroll:true})}
  Q.audio?.mode?.()
 };
 W.resume=()=>{
  if(running)leave();
  W.ensure();
  if(W.live()&&owns(W.maps,S.river.scene))W.enter(S.river.scene,{restore:true});
  else if(!S.guest&&!practice){S.river.scene='';W.desktop?.()}
 };
 W.previous=()=>previousScene;
 W.paused=()=>!panel.hidden||dlg.open||document.hidden;
 function stepMovement(dt){
  let dx=0,dy=0,was=walking;
  const speed=174*dt;
  for(const k of keys){dx+=moveKeys[k][0];dy+=moveKeys[k][1]}
  if(keys.size){
   const dist=Math.hypot(dx,dy)||1;
   dx=dx*speed/dist;dy=dy*speed/dist;
   const p=xy();
   if(floor.straight(p,[p[0]+dx,p[1]]))p[0]+=dx;
   if(floor.straight(p,[p[0],p[1]+dy]))p[1]+=dy;
   setPos(p);
  }else if(going.length){
   const b=going[0],d=W.dist(b,xy());
   const amount=Math.min(1,speed/(d||.01));
   dx=(b[0]-owner.x)*amount;dy=(b[1]-owner.y)*amount;
   if(d<=speed){setPos(b);going.shift()}else setPos([owner.x+dx,owner.y+dy]);
  }
  if(dx||dy)face(Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down'));
  walking=!!(dx||dy);
  if(walking||was){dirty=true;nearUI()}
  if(!keys.size&&!going.length&&(aim||walking||was)){
   foot.hidden=true;walking=false;
   if(aim){
    const chosen=spotBy(aim);markTarget();
    persist(false);interact(chosen);
   }else persist(false)
  }
 }
 function draw(){
  if(!map)return;
  const e=W.env(),drawMap=map.paint;
  ctx.save();ctx.imageSmoothingEnabled=false;
  drawMap(ctx,{...e,layer:'back'});
  if(floor&&!e.noActor)W.actor(ctx,Math.round(owner.x),Math.round(owner.y),{...e,look:'hero'});
  if(map.front!==false)drawMap(ctx,{...e,layer:'front'});
  ctx.restore();
  if(span<480)recenter();
  dirty=false
 }
 function run(){
  if(!running||frame||document.hidden)return;
  if(wakeup){clearTimeout(wakeup);wakeup=0}
  frame=requestAnimationFrame(tick)
 }
 function tick(now){
  frame=0;
  if(!running||document.hidden)return;
  const paused=W.paused(),dt=dtLast?Math.max(0,Math.min(.16,(now-dtLast)/1000)):0;
  dtLast=now;
  if(!paused){
   time+=dt;
   const m=map;
   if(floor)stepMovement(Math.min(.055,dt));
   if(map===m&&running)map.tick?.(time)
  }
  if(!running)return;
  if(dirty||!paused&&(!W.still()||map.animate)&&now-drawLast>=64){
   draw();drawLast=now
  }
  // 人停下后只刷新水光和街景。菜单和静帧等待下一次输入。
  if(W.paused()){park();return}
  if(keys.size||going.length||walking){run();return}
  if(W.still()&&!map.animate||map.idle?.()){park();return}
  if(!frame)wakeup=setTimeout(run,Math.max(12,64-(performance.now()-drawLast)))
 }
 function blur(){
  if(!running)return;
  drag=null;
  if(walking||keys.size||going.length){stop();persist(false);W.redraw()}
 }
 window.addEventListener('blur',blur);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){blur();park()}else run()});
 window.addEventListener('pagehide',park);
 window.addEventListener('pageshow',run);
 window.addEventListener('resize',()=>fit());
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>fit()).observe(box);
 dlg.addEventListener('close',()=>{if(running&&panel.hidden)W.redraw()});
 // 镜头和人物各有位置。拖看街景只动镜头，松手后不自动弹回脚下。
 document.addEventListener('pointerdown',()=>{ignoreClick=false},true);
 box.addEventListener('pointerdown',e=>{
  if(!running||!panel.hidden||!floor||span>=480||e.button!==0)return;
  if(!e.isPrimary){drag=null;return}
  const button=e.target.closest('button');
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,cam,button,sliding:false}
 });
 box.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.sliding){
   if(Math.max(Math.abs(dx),Math.abs(dy))<8)return;
   ignoreClick=true;
   if(drag.button?.dataset.pan||Math.abs(dx)<=Math.abs(dy)){drag=null;return}
   box.setPointerCapture(e.pointerId);
   panned=drag.sliding=true;stop();trigger=null;W.redraw()
  }
  lookAt(drag.cam-dx/scale)
 });
 // 快速横拖后，浏览器有时只派发下一次触控的按下与抬起，不再合成 click。
 // 在抬起时认一次短按；若随后仍收到合成事件，不让它落在刚移过来的纸面上。
 box.addEventListener('pointerup',e=>{
  if(e.pointerType!=='touch'||drag?.id!==e.pointerId||drag.sliding)return;
  const {button,x,y}=drag;
  drag=null;ignoreClick=true;
  if(Math.max(Math.abs(x-e.clientX),Math.abs(y-e.clientY))>=8)return;
  if(button)button.click();else selectPoint(e)
 });
 for(const event of ['pointerup','pointercancel','lostpointercapture']){
  box.addEventListener(event,e=>{if(drag?.id===e.pointerId&&(!drag.sliding||event!=='lostpointercapture'||e.target===box))drag=null})
 }
 for(const el of arrows)el.onclick=()=>{
  const side=+el.dataset.pan;
  if(!beyond(side))return;
  panned=true;stop();trigger=null;lookAt(cam+side*span*.67);W.redraw();
  if(el.hidden)area.focus({preventScroll:true})
 };
 function selectPoint(e){
  if(!running||!panel.hidden)return;
  const p=point(e);
  if(p.some((v,i)=>v<0||v>(i?270:480)))return;
  if(!floor){map.fieldTap?.(p,e);return}
  const hit=W.hitSpot(owner.scene,layout,targets,p);
  if(hit)choose(hit.id);else{trigger=null;walk(p)}
 }
 box.addEventListener('click',e=>{if(!e.target.closest('button'))selectPoint(e)});
 W.act=(key,el)=>{
  if(!key||S.guest||practice)return;
  const custom=map?.action?.(key,el);
  if(custom)return;
  if(key==='use')interact(closest());
  else if(key==='resume')W.dismiss();
  else if(key==='web')W.web();
  else if(owns(W.handlers,key))W.handlers[key](el);
  else W.route?.(key,el)
 };
 document.addEventListener('click',e=>{
  // 等点击落定后才换提示，避免切换输入方式时换行，挪走正按着的按钮。
  if(e.pointerType)Q.useTapHints?.(e.pointerType!=='mouse');
  if(ignoreClick&&e.detail){
   ignoreClick=false;e.stopImmediatePropagation();e.preventDefault();return
  }
  const el=e.target.closest('[data-w],[data-spot],#rvStops [data-stop]');
  if(!el||el.disabled)return;
  e.stopPropagation();e.preventDefault();
  if(deskDrawer.contains(el))setDrawer(false);
  if(el.dataset.stop)choose(el.dataset.stop,true,el);
  else if(el.dataset.spot)choose(el.dataset.spot,false,el);
  else W.act(el.dataset.w,el)
 },true);
 function keyName(e){return e.key.length===1?e.key.toLowerCase():e.key}
 document.addEventListener('keydown',e=>{
  if(!e.repeat&&!e.isComposing&&/^(Tab|Enter|Escape| |Arrow\w+)$/.test(e.key))Q.useTapHints?.(false);
  if(!running||dlg.open)return;
  const k=keyName(e);
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  const explore=owner.flags.pc&&(floor||owner.scene==='city');
  if(explore&&panel.hidden&&!e.repeat&&['b','n','m'].includes(k)){
   e.preventDefault();e.stopImmediatePropagation();
   W.act({b:'bag',n:'pins',m:'discover'}[k]);return
  }
  e.stopImmediatePropagation();
  if(k==='Tab'){
   const host=panel.hidden?area:panel;
   const list=[...host.querySelectorAll('button:enabled,input:enabled,summary,select:enabled,textarea:enabled,a[href],[tabindex="0"]')].filter(b=>b.offsetWidth&&b.tabIndex>=0&&!b.closest('[inert]'));
   const i=list.indexOf(document.activeElement);
   if(list.length&&(i<0||!e.shiftKey&&i===list.length-1||e.shiftKey&&i===0)){
    e.preventDefault();(e.shiftKey?list.at(-1):list[0]).focus()
   }
   return
  }
  if(k==='Escape'){
   e.preventDefault();
   if(!panel.hidden)W.dismiss();
   else W.act(returns.length?'returnPlace':map.back||'pause');
   return
  }
  if(!panel.hidden){panelController?.key?.(e);return}
  if(k in moveKeys&&floor){
   e.preventDefault();going=[];if(aim)markTarget();trigger=null;viewX=null;foot.hidden=true;keys.add(k);run();area.focus({preventScroll:true});
  }else if(k==='e'||(k==='Enter'||k===' ')&&!e.target.closest('button,summary')){
   e.preventDefault();
   if(!e.repeat){
    if(map.key)map.key(k);else if(closest())interact(closest());else W.act('discover')
   }
  }
 },true);
 document.addEventListener('keyup',e=>{
  if(!running||dlg.open)return;
  const k=keyName(e);
  if(keys.delete(k)){if(!keys.size){walking=false;W.redraw();persist(false)}e.preventDefault()}
 },true);
})();
