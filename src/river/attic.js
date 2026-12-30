'use strict';
// 值班阁楼里的三张加印照。五格托架、风铃窗台和这里各有自己的摆法。
(()=>{
 const W=window.QCWorld,{button:b,main}=W;
 const places=[
  {id:'Book',name:'书架',at:[51,54],to:[81,161],face:'up',bounds:[18,36,83,78],crop:[3,23,96,64]},
  {id:'Pane',name:'窗前',at:[130,44],to:[136,155],face:'up',bounds:[106,28,154,61],crop:[82,11,96,64]},
  {id:'Table',name:'圆桌',at:[395,221],to:[395,193],face:'down',bounds:[373,205,416,236],crop:[347,187,96,64]}
 ];
 const allowed=()=>S.river?.scene==='room'&&S.river.flags.pc&&!S.guest&&!Q.practicing()&&!W.classic();
 const tag=id=>'attic'+id;
 // 小屋里只说眼前摆着的物件。打开大图时再读整句题签。
 const pieces={
  eht:'夜车票',mtg:'饭桌照',mdr:'归途灯片',smm:'留座片',lgn:'三联照',cnd:'取糖口全景',
  rbl:'猫尾圈',sbt:'桥下字幕',dlx:'衣橱',nph:'网络相册',nbg:'小菜园',cmb:'云上慢车',
  flr:'沙发',drf:'退信鱼',ped:'送报车',rfl:'合影',wnd:'百店图',elp:'陶象',ses:'街景',
  skf:'船窗留影',jzi:'毽子照',jug:'汤摊',kal:'万花筒',egr:'白鹭照',pul:'吊篮',
  bkp:'立体书',rly:'接力海报',wve:'书签',glw:'灯箱',ocm:'试机照',wed:'婚宴留影',
  inkb:'同学录',sht:'流星雨',hct:'发型照',pxd:'像素画',tgm:'糖纸',bth:'大头贴',
  pcd:'明信片',ndl:'花碗',cnr:'黄胶鞋底样',mth:'蛾影',lab:'小蟹'
 };
 const albums=new WeakMap();
 let looking='';

 // 每次回阁楼重读成品。开抽屉之前只冲洗架上的几张和封面，走动时不碰相册。
 function album(fresh=false){
  if(!allowed())return;
  const room=S.river;
  if(!fresh&&albums.has(room))return albums.get(room);
  const items=Q.albumItems(),prints=new Map(),byKey=new Map(items.map(m=>[m.key,m]));
  function get(m){
   if(!m)return;
   if(!prints.has(m.key)){
    const canvas=Q.albumWork(m.r);
    prints.set(m.key,canvas&&{key:m.key,page:m.r.play,canvas,
     piece:canvas.dataset.atticLabel||pieces[m.key]||'作品',
     caption:canvas.dataset.caption||Q.giftName(m.key)||m.title})
   }
   return prints.get(m.key)
  }
  const lookup=key=>get(byKey.get(key)),cover=get(items.find(get)),frame={},keys=[];
  for(const {id} of places){
   const key=room.flags[tag(id)],work=key&&!keys.includes(key)&&lookup(key);
   keys.push(work?key:'');
   if(work)frame[id]=work.canvas
  }
  if(W.boatParked())frame.boat=room.flags.sillBoat;
  const data={cover,keys,lookup,frame:keys.some(Boolean)||frame.boat?frame:null,all:()=>items.map(get).filter(Boolean)};
  albums.set(room,data);return data
 }
 W.atticLabel=()=>album(true)?.cover?'抽屉 · 摆作品':'';
 W.atticFrames=s=>s.flags===S.river?.flags&&s.tasks===S.tasks?album()?.frame:null;
 W.atticSpots=()=>{
  const a=album();
  if(!a?.frame)return [];
  return places.flatMap(({id,name,at,to,face,bounds},i)=>{
   const key=a.keys[i],label=key&&name+' · '+a.lookup(key).piece;
   return key?[{id:tag(id),label,at,to,face,bounds,radius:12,act:()=>{
    if(looking===id)W.root.focus({preventScroll:true});
    else open(key,true)
   }}]:[]
  })
 };

 // 折纸渡轮不占照片夹或五格托架。只记它停在哪里，灯是否开着。
 const brought=()=>allowed()&&W.has('letterboat');
 W.boatSpot=()=>allowed()&&W.boatParked()&&{id:'sillBoat',label:'窗台纸船',at:[140,106],to:[143,155],
  face:'up',bounds:[131,99,149,112],radius:10,act:()=>W.act('watchBoat')};
 W.boatButton=drawer=>{
  if(!brought())return '';
  if(W.boatParked())return b(drawer?'seek:sillBoat':'watchBoat','看窗台上的纸船');
  return drawer?b('seek:window','把纸船带到窗台'):main('setBoat','把纸船放上窗台')
 };
 function leaveBoat(note){
  W.dismiss();W.hud();persist(false);W.note(note,5200)
 }
 W.handlers.setBoat=()=>{
  if(!brought()||W.boatParked())return;
  const f=S.river.flags;
  f.sillBoat='moored';
  if(f.carry==='letterboat')f.carry='';
  leaveBoat('船停好了。凑近看看船舷。')
 };
 W.handlers.packBoat=()=>{
  if(!allowed()||!W.boatParked())return;
  const f=S.river.flags;
  delete f.sillBoat;f.carry='letterboat';
  leaveBoat('小船又回到了手心。')
 };
 W.handlers.boatGlow=()=>{
  if(!allowed()||!W.boatParked())return;
  const f=S.river.flags,light=f.sillBoat!=='lit';
  f.sillBoat=light?'lit':'moored';
  leaveBoat(light?'灯亮了，回甲板告诉孩子吧。':'灯关了，船头还朝着江。')
 };
 function boatDetail(canvas,lit){
  const c=canvas.getContext('2d'),{r,p,line,path,poly,oval,glow,label}=W.ink(c);
  c.imageSmoothingEnabled=false;
  // 从窗台上方取眼前这段江面，保留值班夜和次晨各自的光。
  c.drawImage($('rvScene'),132,69,45,24,0,0,180,96);
  r(0,0,180,54,'#231d445e');
  r(0,50,180,5,'#3d2854');r(0,52,180,1,'#bb7e92');
  r(0,55,180,24,'#935d71');r(0,55,180,1,'#ffce99');r(0,76,180,2,'#e39980');
  for(const [x,y,w] of [[0,61,25],[13,70,48],[141,58,33],[132,67,48],[119,72,42]])r(x,y,w,1,'#73415e');
  oval(90,65,63,5,'#543450');oval(90,66,54,2,'#372642');
  const ink='#3e203d',paper='#fff0bc',rim=lit?'#ffcb6c':'#db806b';
  if(lit)glow(90,48,63,'#ffb338a8');
  poly(ink,16,26,61,37,90,5,119,37,164,26,138,66,42,66);
  poly(paper,55,46,90,8,125,46);
  poly(lit?'#ffb53c':'#d9675b',90,8,124,45,90,49);
  line(90,11,90,41,'#be544d');line(92,14,92,40,paper);
  label('伍',81,32,9,'#a94848');label('角',100,32,9,lit?'#8a4035':paper);
  poly('#b14b4e',20,29,90,45,160,29,137,64,43,64);
  poly(lit?'#ffa33e':'#ef9b76',20,29,132,64,43,64);
  poly(rim,159,30,137,64,66,64);
  path(paper,20,29,90,46,160,29);
  line(26,37,79,55,'#fff2c6');line(152,39,95,58,'#af4347');
  r(43,62,94,2,paper);r(47,60,87,1,'#ab504c');
  for(let i=0;i<7;i++){
   const x=48+i*14,y=i===6?51:53;
   oval(x,y,4,4,lit?'#dc6938':'#9f4e4c');
   if(lit)glow(x,y,10,'#fff471db');
   oval(x,y,3,3,lit?'#fffcb2':ink);p(x-1,y-1,lit?'#ffffff':'#937194');
   if(i===6)line(x+3,y-3,x+5,y-4,'#694957');
   if(lit)r(x-2,68,5,1,'#ffd274')
  }
 }
 W.handlers.watchBoat=()=>{
  if(!allowed()||!W.boatParked())return;
  const lit=S.river.flags.sillBoat==='lit';
  W.pop('窗台上的折纸渡轮',
   '<canvas class="atticBoat" width="180" height="78" role="img" aria-label="旧票折出两个翘起的船头，七扇小窗'+(lit?'亮着灯':'还暗着')+'"></canvas>'+
   W.slip(lit?'两头都是船头，往哪边看都有七盏灯。孩子在甲板上数岸边的灯，也正好数到七。':
    '船舷上扎了七个小眼。最后一个歪了，边上还沾着铅笔灰。船肚里刚好能放一颗小灯。')+
   W.row(main('boatGlow',lit?'关掉小灯':'点亮七扇小窗'),b('packBoat','拿回纸船'),b('resume','留在窗台')));
  boatDetail(W.panel.querySelector('.atticBoat'),lit)
 };
 function copy(canvas,source){
  canvas.width=source.width;canvas.height=source.height;
  canvas.getContext('2d').drawImage(source,0,0)
 }
 W.atticStart=()=>allowed()&&!album()?.cover&&Q.atlasEntries().some(m=>m.key==='pxd')?
  b('page:pxdBoard','画一张，挂回旧帖'):'';
 W.atticButton=keys=>{
  const a=album();
  if(!a?.cover)return;
  const cover=a.lookup(keys.find(a.lookup))||a.cover;
  if(W.panel.querySelector('.atticOpen')?.dataset.work===cover.key)return;
  const el=document.createElement('button');
  el.type='button';el.className='atticOpen';el.dataset.w='attic';
  el.dataset.work=cover.key;el.title=cover.caption;
  el.setAttribute('aria-label','摆我的作品，从「'+cover.caption+'」开始，放大或换位置');
  el.innerHTML='<canvas aria-hidden="true"></canvas><span>摆我的作品</span><small>放大 · 换位置 ›</small>';
  copy(el.firstChild,cover.canvas);
  return el
 };

 const batch=6;
 const session=()=>allowed()&&$('atticAlbum')?.session;
 W.atticDrawer=()=>session()?.drawer;
 const selected=v=>v.works[v.index];
 const arrow=(step,kind='atticTurn')=>b(kind+':'+step,step<0?'‹':'›','atticArrow',
  'aria-label="'+(step<0?'上一':'下一')+(kind==='atticTurn'?'张作品':'页作品')+'"');
 function open(key,large=false){
  const a=album();
  if(!a?.cover)return;
  const works=a.all(),index=Math.max(0,works.findIndex(m=>m.key===key));
  const drawer={words:$('rvCaseFind')?.value,page:$('rvCaseList')?.cabinet?.page};
  show({works,index,keys:a.keys.slice(),history:[],drawer},large)
 }
 function show(v,large){
  const many=v.works.length>1,pages=v.works.length>batch;
  const original='<canvas role="img" data-attic-original></canvas>';
  const name='<b id="atticName" aria-live="polite"></b>';
  const number=many?'<span id="atticNumber"></span>':'';
  const display=large?
   `<div class="atticSheet">
     <div id="atticLens" role="region" aria-label="作品细节">${original}</div>
     <div class="atticLegend">${many?arrow(-1):''}${name}${number}${many?arrow(1):''}</div>
    </div>`:
   `<div class="atticSheet">
     ${many?arrow(-1):''}
     <button type="button" data-w="atticZoom" draggable="true"><span class="atticMat">${original}</span>
      <span class="atticLegend">${name}<span>放大</span></span></button>
     ${many?arrow(1):''}
    </div>`;
  const slots=large?'':`<div class="atticArrange">
    <div class="atticTip"><span role="status" id="atticNote"></span>${b('atticUndo','撤销','','disabled')}</div>
    <div class="atticPlaces" role="group" aria-label="摆放位置">${places.map(({id,name})=>
     `<button type="button" data-w="atticPlace:${id}" data-site="${id}">
       <canvas width="96" height="64" aria-hidden="true"></canvas><span>${name}</span><small></small></button>`).join('')}
    </div></div>`;
  const roll=large||!many?'':`<div class="atticStrip">${pages?arrow(-1,'atticPage'):''}
    <div id="atticRoll" role="group" aria-label="挑一张作品"></div>${pages?arrow(1,'atticPage'):''}</div>`;
  const end=`<div class="rvButtons atticActions">
   ${large?b('atticScale','放大两倍','','aria-pressed="false" aria-controls="atticLens"'):number+b('curios','五格陈列架')}
   ${b('atticOrigin','回原帖')}${large?main('atticEdit','摆放作品'):main('atticSee','回阁楼看看')}</div>`;
  W.pop(large?'我的作品':'摆我的作品',`<section id="atticAlbum">${display+slots+roll+end}</section>`,
   large?'atticLarge':'atticEditor',{key:keys});
  const root=$('atticAlbum');
  root.session=v;
  if(large)pan($('atticLens'));
  else draggable(root);
  update(v);
  (root.querySelector('[data-w=atticZoom]')||$('rvTitle')).focus({preventScroll:true})
 }
 function keys(e){
  if(e.shiftKey||e.isComposing)return;
  const v=session();
  if(!v)return;
  if(e.target===$('atticLens')&&e.target.classList.contains('atticDouble'))return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')turn(v,e.key==='ArrowLeft'?-1:1);
  else if(e.key==='Home'||e.key==='End')turn(v,(e.key==='Home'?0:v.works.length-1)-v.index);
  else return;
  e.preventDefault()
 }
 function magnify(){
  const lens=$('atticLens');
  if(!session()||!lens)return;
  const big=lens.classList.toggle('atticDouble');
  const control=$('atticAlbum').querySelector('[data-w=atticScale]');
  control.textContent=big?'缩回全图':'放大两倍';
  control.setAttribute('aria-pressed',String(big));
  lens.tabIndex=big?0:-1;
  if(big){
   lens.scrollLeft=(lens.scrollWidth-lens.clientWidth)/2;
   lens.scrollTop=(lens.scrollHeight-lens.clientHeight)/2;
   lens.focus({preventScroll:true});
   lens.scrollIntoView({block:'nearest'})
  }
 }
 function pan(lens){
  let hold;
  lens.onpointerdown=e=>{
   if(!lens.classList.contains('atticDouble')||e.pointerType!=='mouse'||e.button!==0)return;
   if(e.target===lens&&(e.offsetX>=lens.clientWidth||e.offsetY>=lens.clientHeight))return;
   hold=[e.clientX+lens.scrollLeft,e.clientY+lens.scrollTop];
   lens.setPointerCapture(e.pointerId)
  };
  lens.onpointermove=e=>{
   if(!hold||!lens.hasPointerCapture(e.pointerId))return;
   lens.scrollLeft=hold[0]-e.clientX;lens.scrollTop=hold[1]-e.clientY
  };
  lens.onlostpointercapture=()=>{hold=null}
 }

 // 小片直接从房间两层原图取景，光照、灯和墙纸都跟着眼前的阁楼。
 function view(){
  const c=W.paperCanvas().getContext('2d'),e={...W.env(),still:true};
  W.roomPaint(c,{...e,layer:'back'});
  W.roomPaint(c,{...e,layer:'front'});
  return c.canvas
 }
 function update(v,notice=''){
  const item=selected(v),root=$('atticAlbum'),canvas=root.querySelector('[data-attic-original]');
  copy(canvas,item.canvas);canvas.dataset.atticOriginal=item.key;
  canvas.setAttribute('aria-label',item.caption);
  canvas.style.setProperty('--ratio',canvas.width/canvas.height);
  const zoom=root.querySelector('[data-w=atticZoom]');
  // 摆放时只写长题签的片名。大图里能读到选的花样、时间和贴纸。
  $('atticName').textContent=zoom&&item.caption.length>12?item.caption.split(' · ')[0]:item.caption;
  if($('atticNumber'))$('atticNumber').textContent=(v.index+1)+' / '+v.works.length;
  if(!zoom){
   if($('atticLens').classList.contains('atticDouble'))magnify();
   return
  }
  zoom.dataset.work=item.key;zoom.title=item.caption;zoom.setAttribute('aria-label','放大'+item.caption);
  const at=v.keys.indexOf(item.key),picture=view();
  root.querySelector('[data-w=atticSee]').textContent=at<0?'回阁楼看看':'去'+places[at].name+'看看';
  if(!notice&&at<0)$('atticNote').innerHTML=Q.inputHint('选一处摆上。','点位置，或把作品拖过去。');
  else $('atticNote').textContent=notice||'在'+places[at].name+'，点别处移动。';
  root.querySelector('[data-w=atticUndo]').disabled=!v.history.length;
  for(const [i,el] of root.querySelectorAll('[data-site]').entries()){
   const {crop,name}=places[i],key=v.keys[i],here=i===at;
   const action=here?'收回':key?(at<0?'替换':'换位'):at<0?'摆上':'移来';
   el.lastElementChild.textContent=action;
   el.firstElementChild.getContext('2d').drawImage(picture,...crop,0,0,96,64);
   el.dataset.work=key;el.draggable=!!key;
   el.setAttribute('aria-pressed',String(here));
   const old=key&&v.works.find(work=>work.key===key).caption;
   el.setAttribute('aria-label',name+'，'+action+(key?old:item.caption));
   el.title=name+' · '+(old||'空位')
  }
  if($('atticRoll'))film(v)
 }
 function film(v){
  const rail=$('atticRoll'),start=batch*Math.floor(v.index/batch);
  const focus=rail.contains(document.activeElement);
  rail.replaceChildren();
  for(const work of v.works.slice(start,start+batch)){
   const on=selected(v)===work,pos=v.keys.indexOf(work.key);
   rail.insertAdjacentHTML('beforeend',b('atticPick:'+work.key,'','',
    `draggable="true" data-work="${work.key}" title="${esc(work.caption)}" aria-pressed="${on}"
     aria-label="${esc(work.caption+(pos<0?'':'，已在'+places[pos].name))}"`));
   const el=rail.lastChild,mini=W.paperCanvas(90,60),c=mini.getContext('2d');
   const scale=Math.min(90/work.canvas.width,60/work.canvas.height);
   const w=Math.round(scale*work.canvas.width),h=Math.round(scale*work.canvas.height);
   const x=Math.round((90-w)/2),y=Math.round((60-h)/2);
   c.fillStyle='#fff9dd';c.fillRect(x,y,w,h);c.drawImage(work.canvas,x,y,w,h);
   mini.setAttribute('aria-hidden','true');el.append(mini);
   if(pos>=0)el.className='atticOn'
  }
  if(focus)rail.querySelector('[aria-pressed=true]').focus({preventScroll:true})
 }
 function turn(v,step){
  const n=v.works.length;
  v.index=(v.index+step+n)%n;
  update(v)
 }
 function choose(key){
  const v=session();
  if(!v)return;
  const index=v.works.findIndex(item=>item.key===key);
  if(index>=0){v.index=index;update(v)}
 }
 function save(v,notice){
  const flags=S.river.flags;
  places.forEach(({id},i)=>{
   if(v.keys[i])flags[tag(id)]=v.keys[i];
   else delete flags[tag(id)]
  });
  persist(false);Q.audio?.snip?.();W.hud();
  update(v,notice)
 }
 function place(id,dragged){
  const v=session(),to=places.findIndex(p=>p.id===id);
  if(!v||to<0||!$('atticNote'))return;
  const key=dragged||selected(v).key,index=v.works.findIndex(item=>item.key===key);
  if(index<0)return;
  const from=v.keys.indexOf(key),old=v.keys[to],dest=places[to].name;
  if(dragged&&from===to)return;
  v.history.push({keys:v.keys.slice(),index:v.index});
  v.index=index;
  if(from===to){
   v.keys[to]='';save(v,'已从'+dest+'收回。')
  }else{
   if(from>=0)v.keys[from]=old;
   v.keys[to]=key;
   save(v,old?(from>=0?places[from].name+'和'+dest+'换了位。':dest+'换成了'+v.works[index].piece+'。'):'摆在了'+dest+'。')
  }
 }
 function undo(){
  const v=session();
  if(!v?.history.length)return;
  Object.assign(v,v.history.pop());save(v,'已还原上一步。');
  if(!v.history.length)$('atticAlbum').querySelector('[data-w=atticZoom]').focus()
 }
 // “去看看”和直接点地点名用同一落脚点。落脚时先看实景，再点照片才看大图。
 function see(){
  const v=session();
  if(!v)return;
  const dest=places[v.keys.indexOf(selected(v).key)];
  W.dismiss();
  if(!dest)return;
  looking=dest.id;
  try{W.choose(tag(looking),true)}finally{looking=''}
 }

 // 拖照片、拖桌上的相框和用键盘选位置走同一条换位逻辑。
 function draggable(root){
  let source='',over;
  const clear=()=>{over?.classList.remove('atticDrop');over=null};
  root.ondragstart=e=>{
   source=e.target.closest('[data-work]')?.dataset.work;
   if(!source){e.preventDefault();return}
   e.dataTransfer.setData('text/plain',source);e.dataTransfer.effectAllowed='move'
  };
  root.ondragover=e=>{
   if(!source)return;
   const slot=e.target.closest('[data-site]');
   if(slot!==over){clear();over=slot;over?.classList.add('atticDrop')}
   if(slot){e.preventDefault();e.dataTransfer.dropEffect='move'}
  };
  root.ondragleave=e=>{if(!over?.contains(e.relatedTarget))clear()};
  root.ondragend=()=>{source='';clear()};
  root.ondrop=e=>{
   const id=e.target.closest('[data-site]')?.dataset.site;
   if(!source||!id)return;
   e.preventDefault();clear();place(id,source);source=''
  }
 }
 W.moves.hangOwn=key=>{
  if(S.guest||Q.practicing()||W.classic()||!S.river.flags.pc||!dlg.open)return;
  if(ins.querySelector('.den-album[data-source=work]')?.dataset.photoKey!==key)return;
  W.enter('room');
  open(key)
 };
 W.handlers.attic=el=>open(el?.dataset.work);
 W.handlers.atticEdit=()=>{const v=session();if(v)show(v,false)};
 W.handlers.atticZoom=()=>{const v=session();if(v)show(v,true)};
 W.handlers.atticOrigin=()=>{const v=session();if(v)W.web(selected(v).page)};
 W.handlers.atticUndo=undo;
 W.handlers.atticScale=magnify;
 W.handlers.atticSee=see;
 W.moves.atticTurn=step=>{const v=session();if(v)turn(v,+step)};
 W.moves.atticPage=step=>{
  const v=session();
  if(!v)return;
  const n=Math.ceil(v.works.length/batch);
  const page=(Math.floor(v.index/batch)+Number(step)+n)%n;
  turn(v,page*batch-v.index)
 };
 W.moves.atticPick=choose;
 W.moves.atticPlace=id=>place(id)
})();
