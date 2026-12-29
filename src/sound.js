'use strict';
// 所有文件取自 B 的快门或为本作录制的 Sound 原创素材。只在首次操作后播放。
(()=>{
 const root=new URL('sound/',document.currentScript.src);
 const tracks=['room','late','home'],titles=['夏末机房','收报以后','回信'];
 const levels={treadle:['world',.41],swisht:['world',.31],weft:['world',.47],ovation:['world',.48],passboot:['world',.40],popbook:['world',.53],ratchet:['world',.32],catchpin:['world',.30],notch:['world',.35],gems:['world',.36],sip:['world',.43],pour:['world',.4],lid:['world',.4],ankle:['world',.48],heel:['world',.45],feather:['world',.41],grain:['world',.39],birds:['world',.54],glass:['world',.57],rim:['world',.74],cycle:['world',.46],beans:['world',.69],spoon:['world',.64],chime:['keys',.39],horse:['keys',.56],snip:['keys',.53],key:['keys',.43],switch:['keys',.54],ping:['keys',.30],shutter:['keys',.56],bell:['world',.69],stool:['world',.6],water:['world',.38],fan:['world',.18],room:['music',.49],late:['music',.63],home:['music',.58],waltz:['music',.55]};
 // 同一地点只铺一层近声。江风另按距水面的远近混入。
 const local={shower:.24,coach:.25,printing:.21,motor:.21,skillet:.41,insects:.11};
 for(const [k,volume] of Object.entries(local))levels[k]=['world',volume];
 const district={
  noodle:'skillet',market:'skillet',fair:'skillet',booth:'motor',screen:'motor',press:'printing',
  stadium:'insects',mill:'insects',court:'insects',street:'shower',bus:'shower',carriage:'coach',yard:'insects',roof:'insects',bank:'insects',kiosk:'insects'
 };
 // 水边入夜才有虫声。沿街的摊和作坊保留原来的声源，淡进淡出时不叠加同一段。
 const eveningBank=new Set(['city','rails','marsh','bridge']);
 const streetLevel={
  insects:{morning:.38,dusk:.76,night:1},
  motor:{morning:.32,dusk:.8,night:1},
  skillet:{morning:.42,dusk:.92,night:1},
  printing:{morning:.8,dusk:1,night:.48}
 };
 const indoor=new Set(['room','classroom','tailor','arcade','darkroom','archive','studio','editor','rink']);
 const clips={},last={},active=new Set();
 const chimes=new Set();
 let ctx=null,buffer=null,loaded=null,bellVersion=0;
 function prepareBell(){
  if(!Q.bellWav||!window.AudioContext)return;
  if(!ctx){
   ctx=new AudioContext({latencyHint:'interactive'});
   const bytes=Uint8Array.from(atob(Q.bellWav),s=>s.charCodeAt(0));
   loaded=ctx.decodeAudioData(bytes.buffer).then(b=>{buffer=b;return true}).catch(()=>false);
  }
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
 }
 function stopBells(){
  ++bellVersion;
  for(const {src,gain} of chimes){
   gain.gain.cancelScheduledValues(ctx.currentTime);
   gain.gain.setTargetAtTime(0,ctx.currentTime,.005);
   src.stop(ctx.currentTime+.026)
  }
  chimes.clear()
 }
 function scheduleBells(delays){
  stopBells();if(!delays.length||!maxLevel('bell'))return;
  prepareBell();if(!ctx||!loaded)return;
  const token=bellVersion,at=ctx.currentTime;
  const queue=()=>{
   if(!buffer||token!==bellVersion||!maxLevel('bell'))return;
   for(const delay of delays){
    const src=ctx.createBufferSource(),gain=ctx.createGain();
    src.buffer=buffer;gain.gain.value=maxLevel('bell');
    src.connect(gain);gain.connect(ctx.destination);
    const note={src,gain};chimes.add(note);
    src.onended=()=>{chimes.delete(note);src.disconnect();gain.disconnect()};
    src.start(Math.max(ctx.currentTime,at+delay))
   }
  };
  if(buffer)queue();else loaded.then(queue)
 }
 let unlocked=false,preview='',previewPage='',wasQuiet=false;
 const played=new Set(),endedAt=new Map(),repeated=new Set();
 let lastStation='',lastMusicAt=null,lastDesk=null,lastPage='',replyCount=0;
 const music=k=>tracks.includes(k);
 function make(key){
  const item=new Audio(new URL(key+'.wav',root).href);
  item.preload='auto';item.volume=0;
  item.loop=key==='water'||key==='fan'||Object.hasOwn(local,key);
  // 只从实际开声算间隔，试听和点唱也算。排队、被拦截的 play() 不算。
  if(music(key)||key==='waltz')item.onplaying=()=>{
   if(!item.paused&&item.goal>0&&maxLevel(key))lastMusicAt=Date.now()
  };
  if(key==='water'){
   // 数据迟到时，从真正可播放的一刻开始淡入。折返后按新的目标音量处理。
   item.onplaying=()=>{
    if(item.goal>0&&!item.fade&&!item.volume)fade(item,item.goal,840)
   };
   item.onprogress=item.onloadeddata=item.onsuspend=item.onerror=()=>{
    if(item.goal===0&&!item.fade&&!item.paused)pauseSilent(item)
   }
  }
  item.onended=()=>{
   active.delete(item);
   if(preview===key){preview='';mode()}
   else if(music(key)&&borrowed?.node!==item)endedAt.set(key,Date.now())
  };
  item.onpause=()=>{if(item.paused)active.delete(item)};
  return item
 }
 function take(key){
  return clips[key]??=make(key)
 }
 function maxLevel(key){
  const [group,mix]=levels[key];return S.sound.all||document.hidden||conflict?0:S.sound[group]/100*mix
 }
 function pauseSilent(node){
  // 过早 pause 会让浏览器取消水声的字节流。静音后让同一个元素读完，期间不占用声部。
  if(node===clips.water&&!node.error){
   const ranges=node.buffered;
   if(node.readyState<2||!ranges.length||ranges.end(ranges.length-1)<node.duration-.01){
    active.delete(node);return
   }
  }
  node.pause()
 }
 function fade(node,target,ms,stop=false){
  if(node.fade)cancelAnimationFrame(node.fade);
  node.fade=0;node.goal=target;
  if(node===clips.water&&node.readyState<2){
   if(target&&!node.volume)return;
   if(stop)ms=0
  }
  if(!ms||node.volume===target){
   node.volume=target;if(stop&&!target)pauseSilent(node);return
  }
  const from=node.volume,t=performance.now();
  function frame(now){
   const phase=Math.min(1,Math.max(0,(now-t)/ms));
   node.volume=Math.max(0,Math.min(1,from+(target-from)*phase));
   if(phase<1)node.fade=requestAnimationFrame(frame);
   else{node.fade=0;if(stop&&!target)pauseSilent(node)}
  }
  node.fade=requestAnimationFrame(frame)
 }
 function start(x,key,atZero=false){
  if(music(key))pauseOtherTracks(key);
  x.tag=key;if(atZero)x.currentTime=0;
  active.add(x);x.play().catch(()=>active.delete(x))
 }
 // 试听、点唱与本幕曲目共用同一声部。切曲前暂停旧曲，保留它的续播位置。
 function pauseOtherTracks(key){
  for(const name of tracks){
   const node=clips[name];
   if(name!==key&&node&&!node.paused)fade(node,0,0,true)
  }
 }
 // 点唱机与桌面共用原曲，退片时把机房配乐送回借出前的时刻。
 let borrowed=null;
 function giveBack(){
  const hold=borrowed;if(!hold)return;
  borrowed=null;
  const {node,was}=hold;
  hold.last=node.currentTime;hold.closed=true;
  fade(node,0,0,true);active.delete(node);
  node.removeEventListener('ended',hold.end);
  node.removeEventListener('error',hold.bad);
  try{node.currentTime=was}catch{}
 }
 function spin(key,at){
  giveBack();
  if(!['room','home','late','waltz'].includes(key)||here().id!=='jukPlay'||S.hidden||!maxLevel(key))return null;
  stopSong();pauseOtherTracks(key);unlocked=true;
  const node=take(key),hold={node,key,was:node.currentTime,closed:false,ended:false,failed:false,last:at};
  borrowed=hold;node.tag=key;fade(node,0,0,true);
  hold.end=()=>{if(borrowed===hold)hold.ended=true};
  hold.bad=()=>{if(borrowed===hold){hold.failed=true;giveBack()}};
  node.addEventListener('ended',hold.end);
  node.addEventListener('error',hold.bad);
  active.add(node);
  try{
   node.currentTime=at;
   node.play().catch(hold.bad);
   fade(node,maxLevel(key),95)
  }catch{hold.bad()}
  return hold
 }
 function stopAll(){
  cancelWater();giveBack();stopBells();
  for(const x of active)fade(x,0,0,true);
  active.clear()
 }
 function effect(key,delay=0){
  if(!unlocked||!maxLevel(key)||performance.now()-(last[key]??-5000)<delay)return;
  last[key]=performance.now();
  const x=take(key);
  fade(x,maxLevel(key),0);
  start(x,key,true)
 }
 function single(key){
  Q.pauseJuk?.();unlocked=true;
  if(!maxLevel(key))return notify('现在是静音，或这一路音量为零。');
  if(preview&&clips[preview])fade(clips[preview],0,0,true);
  preview=key;previewPage=here().id;
  const x=take(key);start(x,key,true);fade(x,maxLevel(key),100);
  mode()
 }
 function bed(key,allowed,scale=1){
  let x=clips[key];
  if(preview===key||borrowed?.key===key)return;
  const target=allowed?maxLevel(key)*scale:0;
  if(!target&&(!x||x.paused))return;
  x=take(key);
  if(target>0&&x.paused){
   if(music(key)&&(x.ended||played.has(key)&&(x.currentTime===0||x.currentTime>=x.duration-.012)))return;
   if(music(key))played.add(key);
   start(x,key)
  }else if(target>0&&key==='water')active.add(x);
  if(x.goal!==target||x.paused)fade(x,target,target ? 840 : 310,!target)
 }
 // 普通跨站只回奏一次。漫游中的新回信或回屋可以再听，至少隔十分钟。
 function soundtrack(which,site,quiet,occasion){
  const changed=!!site&&!!lastStation&&site!==lastStation;
  if(site)lastStation=site;
  const node=clips[which],now=Date.now();
  const due=occasion ? lastMusicAt!==null&&now-lastMusicAt>=600000 :
   changed&&!repeated.has(which)&&now-endedAt.get(which)>=240000;
  if(due&&!quiet&&!borrowed&&!S.guest&&!Q.practicing?.()&&maxLevel(which)&&
     node?.paused&&endedAt.has(which)&&!tracks.some(k=>clips[k]&&!clips[k].paused)){
   repeated.add(which);played.delete(which);endedAt.delete(which);
   fade(node,0,0);node.currentTime=0
  }
  for(const k of tracks)bed(k,!quiet&&which===k,repeated.has(k) ? .68 : 1)
 }
 let waterTimer=0;
 function cancelWater(){
  clearTimeout(waterTimer);waterTimer=0
 }
 function waterLevel(){
  const id=here().id,site=P[id]?.site;
  if(!unlocked||!maxLevel('water'))return 0;
  if(window.QCWorld?.live?.())return QCWorld.current()?.water??(['opening','jetty','past'].includes(S.river.scene)?.70:0);
  if(S.hidden)return 0;
  if(id==='camera')return .62;
  return (id==='photo'||id==='quote'||site==='pic'||site==='dv') ? .85 : 0
 }
 function river(){
  const level=waterLevel();
  if(!level){cancelWater();bed('water',false);return}
  // 路过图床或刚开机就用地址栏时，不必先请求整段水声。
  if(clips.water){bed('water',true,level);return}
  if(!waterTimer)waterTimer=setTimeout(()=>{
   waterTimer=0;
   const now=waterLevel();
   if(now)bed('water',true,now)
  },220)
 }
 function mode(){
  const id=here().id,site=P[id]?.site;
  // 信箱在 arrive 时给每封新回帖记一次序号。读档、重玩归来和同页重绘不算新到。
  const count=Object.keys(S.tasks.echo||{}).length;
  const occasion=lastDesk===S&&(count>replyCount||id==='den'&&lastPage!=='den');
  if(lastDesk!==S)lastStation='';
  lastDesk=S;lastPage=id;replyCount=count;
  if(!unlocked||document.hidden||S.sound.all||conflict){lastStation='';stopAll();preview='';return}
  if(borrowed&&(window.QCWorld?.live?.()||S.hidden||id!=='jukPlay'||!maxLevel(borrowed.key)))giveBack();
  if(preview&&(id!==previewPage||S.hidden&&!dlg.open||window.QCWorld?.live?.()&&!dlg.open)){fade(take(preview),0,105,true);preview=''}
  const room=window.QCWorld?.live?.();
  if(S.hidden&&!dlg.open&&!room){
   stopBells();
   for(const x of active)if(!x.loop&&!music(x.tag))fade(x,0,75,true)
  }
  const name=room?S.river.scene:'';
  const silent=room?name==='studio':S.hidden||id==='deck'||site==='radio';
  const which=S.ending?'home':S.clues.path?'late':'room';
  soundtrack(which,site,silent||!!preview,occasion);
  bed('fan',room?indoor.has(name):!S.hidden&&id!=='deck'&&site!=='pic',name==='studio'?.61:1);
  const phase=name==='city'?QCWorld.cityHour(S.river):room&&QCWorld.hourly?.(name)?QCWorld.env().phase:'';
  const nightWater=phase==='night'&&eveningBank.has(name);
  const near=nightWater||name==='finale'&&S.ending==='cs'?'insects':district[name];
  const volume=name==='screen'||name==='street'||name==='noodle'?.58:nightWater?.66:1;
  for(const key of Object.keys(local))bed(key,near===key,volume*(streetLevel[key]?.[phase]??1));
  river();
  if(room){stopBells();wasQuiet=true;return}
  if(id==='deck')prepareBell();
  if(id==='deck'&&wasQuiet!==true)effect('switch',400);
  wasQuiet=id==='deck'
 }
 function update(){
  if(S.sound.all){stopAll();preview='';return}
  // 已按时间排入的船钟也跟随环境声滑杆，包括下一次还未敲响的那一声。
  for(const {gain} of chimes){
   const at=ctx.currentTime,level=maxLevel('bell');
   gain.gain.cancelScheduledValues(at);
   // 音频时钟停住时淡变不会前进。先记住滑杆值，恢复时从这个音量起播。
   if(ctx.state!=='running'||!at)gain.gain.value=level;
   else gain.gain.setTargetAtTime(level,at,.008)
  }
  if(borrowed)fade(borrowed.node,maxLevel(borrowed.key),85);
  for(const x of active)if(!x.loop&&x!==borrowed?.node&&(!music(x.tag)||preview===x.tag))fade(x,maxLevel(x.tag),100);
  mode()
 }
 function stopSong(){
  if(!preview)return;
  const x=take(preview);
  preview='';fade(x,0,120,true)
 }
 function unlock(){if(!unlocked){unlocked=true;mode()}}
 document.addEventListener('pointerdown',unlock,{capture:true,once:true});
 document.addEventListener('keydown',unlock,{capture:true,once:true});
 document.addEventListener('visibilitychange',mode);
 window.addEventListener('pagehide',stopAll);
 document.addEventListener('close',()=>{
  if(preview&&here().id!==previewPage)preview='';
  if(preview&&dlg===document.querySelector('#popup')&&!dlg.open){fade(take(preview),0,160,true);preview=''}
  mode()
 },true);
 Q.audio={
  mode,update,ending:mode,spin,giveBack,
  key(key){unlock();if(!['shoot','reelPlay','reelSync','mute','nctPad','nctSolo','flyStep','flyGo','choRing','choPlay','choSolo','clkTry','pawPeek','umbShoot','ponyJump','ponyEar','sesTilt','sesUndo','jziServe','jziRace','jziAgain','jziHit','jugPick','jugTaste','kalTurn','kalColor','kalZoom','kalKeep','kalShake','egrTake','egrStep','egrTrack','egrPlay','pulStep','pulUndo','pulMenu','bkpMove','bkpGo','bkpSwap','bkpCheck','bkpClose','rlyHit','wveLift','wveSend','wveUndo','wveFlip','testSong','testStop'].includes(key))effect('key',95)},
  camera(){effect('shutter',360)},ping(){effect('ping',800)},
  scheduleBells,stopBells,stopSong,song(){single('room')},
  stool(){effect('stool',400)},tapeSwitch(){effect('switch',400)},
  beans(){effect('beans',320)},spoon(){effect('spoon',280)},door(){effect('chime',800)},
  cycle(note){
   if(![1,2,3].includes(note)||!unlocked||!maxLevel('cycle'))return;
   const x=take('cycle');x.preservesPitch=false;x.playbackRate=[1,.70,.875,1.05][note];
   effect('cycle',85)
  },
  stopCycle(){if(clips.cycle&&!clips.cycle.paused)fade(clips.cycle,0,55,true)},
  marble(kind){
   if(S.hidden||dlg.open)return;
   effect(kind==='wall'||kind==='pin'?'rim':'glass',135)
  },
  stopMarble(){
   for(const k of ['glass','rim'])if(clips[k]&&!clips[k].paused)fade(clips[k],0,38,true)
  },
  horse(){effect('horse',140)},snip(){effect('snip',225)},
  loom(kind){
   if(!S.hidden&&!dlg.open&&['treadle','swisht','weft'].includes(kind))effect(kind,75)
  },
  loomOff(){for(const k of ['treadle','swisht','weft'])if(clips[k]&&!clips[k].paused)fade(clips[k],0,38,true)},
  relay(kind){
   if(!S.hidden&&!dlg.open)effect(({finish:'ovation',miss:'catchpin',prize:'gems',pass:'passboot'})[kind]||'heel',115)
  },
  relayOff(){for(const key of ['ovation','passboot','heel','gems','catchpin'])if(clips[key]&&!clips[key].paused)fade(clips[key],0,38,true)},
  book(kind){
   if(!S.hidden&&!dlg.open)effect(({shift:'notch',cut:'snip',mark:'chime'})[kind]||'popbook',kind==='turn'?290:130)
  },
  bookOff(){for(const key of ['popbook','notch','snip','chime'])if(clips[key]&&!clips[key].paused)fade(clips[key],0,42,true)},
  pulley(kind){
   if(!S.hidden&&!dlg.open)effect(({dish:'spoon',stop:'catchpin',meal:'lid'})[kind]||'ratchet',155)
  },
  pulleyOff(){for(const key of ['spoon','ratchet','catchpin','lid'])if(clips[key]&&!clips[key].paused)fade(clips[key],0,36,true)},
  prism(event){
   if(!S.hidden&&!dlg.open)effect(event==='shake'?'gems':event==='save'?'glass':'notch',130)
  },
  prismOff(){for(const k of ['notch','gems','glass'])if(clips[k]&&!clips[k].paused)fade(clips[k],0,35,true)},
  soupPour(n){effect(n>2?'pour':'sip',105)},
  soupLid(){effect('lid',140)},
  soupStop(){for(const key of ['sip','pour','lid'])if(clips[key]&&!clips[key].paused)fade(clips[key],0,35,true)},
  kick(i){if(!S.hidden&&!dlg.open&&[0,1,2].includes(i))effect(['ankle','heel','feather'][i],110)},
  stopKick(){for(const key of ['ankle','heel','feather'])if(clips[key]&&!clips[key].paused)fade(clips[key],0,38,true)},
  seeds(won){if(won)effect('birds',130);else effect('grain',105)},
  seedsStop(){for(const key of ['grain','birds'])if(clips[key]&&!clips[key].paused)fade(clips[key],0,38,true)},
  studioPause(){for(const key of ['beans','spoon','switch','stool'])if(clips[key]&&!clips[key].paused)fade(clips[key],0,45,true)},
  get count(){return chimes.size+[...active].filter(x=>!x.paused).length}
 };
 Q.modules.push({
  after(){mode()},
  soundPanel(){
   return `<small>表演采用逐时文字记录。电台可听到船钟。</small>
   <div class="choices">${tracks.map((k,i)=>b('testSong','▷ '+titles[i],k)).join('')}${b('testStop','停止试听')}${b('stoolSound','试听凳脚')}</div>`
  },
  action(k,v){
   if(k==='testSong'&&tracks.includes(v)){single(v);return true}
   if(k==='testStop'){stopSong();return true}
   if(k==='stlPlace'&&!S.guest)effect('stool',400);
   if(k==='stoolSound'){effect('stool',300);return true}
   return false
  }
 })
})();
