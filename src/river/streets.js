'use strict';
// 同一街坊可以有几段回忆。只记得玩家亲自在现场做过的事，回信和奖品始终以原帖进度为准。
(()=>{
 const W=window.QCWorld,{button:b,main,row,slip}=W;
 const f=()=>W.ensure().flags;
 const streets=Object.create(null),houses=Object.create(null),events=Object.create(null);
 const areas=['栖川','北栈渡口','南门夜市','夜校机房','江面电台','西巷银幕','家属楼','晚报亭','西堤街口'];
 let town=[],home=null,done={};
 const readTown=()=>Q.atlasEntries();
 const find=key=>(S.river.scene==='city'?readTown():town).find(r=>r.key===key);
 const gifts=rows=>Object.fromEntries(rows.map(r=>[r.key,r.echo]));
 const now=id=>streets[id]?.phase||'dusk';
 W.flags=f;W.houses=houses;W.streets=streets;W.events=events;W.areas=areas;W.town=()=>town;W.storyOf=find;
 W.remember=(key,value=true)=>{
  if(S.guest||practice)return;
  f()[key]=value;persist(false);W.redraw()
 };
 W.spoke=(key)=>!!f()[key]||done[key];
 W.earned=key=>!!done[key];
 // 值班日期由来信推进。回看别年的街景，只切换布景里的时间。
 const today=()=>Q.playerDay?.()||'2023-08-17';
 const dated={past:'2008 / 08 / 16　复原图',windowTape:'2008 / 08 / 16　原带回放',quietPier:'2023 / 08 / 18'};
 const resolve=(value,r)=>typeof value==='function'?value(r):value;
 function period(id,stamp){
  const street=streets[id],r=S.river,day=today();
  const date=stamp||resolve(street?.date,r)||dated[id]||'';
  const parts=date.match(/^(\d{4})(?:\s*[.\/-]\s*(\d\d)(?:\s*[.\/-]\s*(\d\d))?)?/);
  const year=+(parts?.[1]||resolve(street?.year,r)||(street?2023:day.slice(0,4)));
  const when=parts?.[3]?parts.slice(1,4).join('-'):'';
  const old=year<+day.slice(0,4)||!!when&&when<day;
  const tag=id==='windowTape'?'原带回放':date.includes('复原')?(date.includes('复原图')?'复原图':'复原'):
   old?'旧景':when&&when>day?'后来补件':day==='2023-08-17'?'值班日':'回访';
  return {date,year,tag,old}
 }
 W.period=period;
 const names={room:'阁楼',city:'街坊图',past:'北栈',quietPier:'北栈江边',classroom:'夜校',hall:'候船室',
  noodle:'面馆',darkroom:'暗房',kiosk:'报亭',archive:'资料室',court:'球场',bus:'夜校站',carriage:'车厢',
  market:'南门蓝棚',tailor:'改衣铺',roof:'天台',press:'印刷间',editor:'编辑室',street:'西堤街口'};
 W.placeName=id=>names[id]||streets[id]?.title||'';
 W.travelLabel=(id,label,returning=false)=>{
  if(!streets[id]&&!dated[id]||!label||/20\d\d/.test(label))return label;
  const to=period(id),from=period(S.river?.scene);
  if(to.year===from.year)return label;
  const year=to.year,place=streets[id]?.title||'北栈';
  if(returning||/^回(?!看|放|忆|顾)/.test(label))return label+' · '+year+' 年';
  if(!to.old)return '回到 '+year+' 年 · '+place;
  if(id==='classroom')return '回看 2009 年夜校'+(label.includes('借盘')?'借盘登记':'');
  if(id==='bus')return '翻看 2022 年雨夜 · 末班车';
  if(id==='court')return '看 '+year+' 年球场旧景';
  if(id==='hall')return '回看 '+year+' 年候船室'+(label.includes('窗扣')?'的窗扣':'');
  if(id==='stadium')return '回看 '+year+' 年南堤接力赛';
  const part=id==='past'&&label.includes('完整')?'完整的北栈':place;
  return '回看 '+year+' 年 · '+part
 };
 W.markRoads=root=>{
  for(const title of root.querySelectorAll('.rvStop[data-w] b,.rvLocalStops button[data-w] b')){
   const id=title.closest('button').dataset.w.slice(5);
   title.textContent=W.travelLabel(id,title.textContent)
  }
 };
 W.road=(id,label,hot=false)=>owns(W.maps,id)?b('walk:'+id,label||streets[id]?.title||'前往',hot?'rvAccept':''):'';
 W.moves.walk=id=>{
  if(W.classic()||!owns(W.maps,id)||id==='opening')return;
  W.enter(id)
 };
 W.visitBtn=(key,label,hot=true)=>houses[key]&&owns(W.maps,houses[key])?b('visit:'+key,label||('去'+streets[houses[key]].title),hot?'rvAccept':''):'';
 W.moves.visit=k=>{
  const id=houses[k];
  if(W.classic()||!id||!owns(W.maps,id))return;
  W.enter(id,{meet:k})
 };
 W.moves.game=k=>{
  const item=find(k);if(!item)return;
  const old=S.river.scene;
  W.web(item.play,{bench:k,fromScene:old})
 };
 W.moves.look=k=>{
  const item=find(k);
  if(item)W.web(item.start,{fromScene:S.river.scene})
 };
 W.moves.reply=k=>{
  const item=find(k);
  if(item?.echo)W.web(item.replies.at(-1),{toReply:true,fromScene:S.river.scene})
 };
 W.challenge=(key,txt)=>main('game:'+key,txt||find(key)?.verb||'试试看');
 W.original=(k,txt='看原帖')=>b('look:'+k,txt);
 W.tell=(key,who,line,after,elsewhere='')=>{
  const item=find(key);if(!item)return;
  W.pop(who,slip(item.echo?after:line)+row(
    ...(item.echo?[main('reply:'+key,'读回信'),b('game:'+key,'再玩一次')]:[W.challenge(key)]),
    elsewhere,W.original(key)))
 };
 // 同一个手作台可放进实景，也可留在原帖，两边共用进度、输入和收起时的清理。
 W.playAt=(scene,title,skin,content,selector,ports,controller,action,start)=>{
  if(S.guest||practice||S.river.scene!==scene)return;
  W.pop(title,content,skin,controller);
  const root=W.panel.querySelector(selector);
  root.addEventListener('click',e=>{
   const btn=e.target.closest('button');
   if(!btn||btn.disabled)return;
   e.stopPropagation();e.preventDefault();
   const {act,go:id,val=''}=btn.dataset;
   if(id&&ports.includes(id)){W.web(id,{toReply:true,fromScene:scene});return}
   if(act){Q.audio?.key?.(act);action(act,val,btn)}
  });
  start(root)
 };
 W.refreshTown=()=>{town=readTown();done=gifts(town);W.hud()};
 W.moves.route=(i)=>W.web('atlas',{atlasArea:Number(i)||0});
 W.moves.work=k=>{
  const item=readTown().find(m=>m.key===k);if(item)W.web(item.play,{bench:k,fromScene:S.river.scene})
 };
 function inspect(id,h){
  f()[id+'_'+h.id]=true;
  if(h.story)f().met=h.id;
  persist(false);W.hud();
  if(h.action)h.action(h);
  else if(events[h.id])events[h.id](h);
  else if(h.story)W.tell(h.id,h.who,h.line,h.reply);
  else if(h.id==='exit')W.act('places');
  else W.examine(h.label,h.line)
 }
 const additions=['streetToys','streetNews','streetCast'];
 // 时段只改变街景。底单日期、跨年回程及寄信时间由原现场和玩家的来信决定。
 function localTime(id,r,t,completed,preview){
  const local=streets[id],base={phase:now(id),done:completed,year:period(id).year,...local?.env?.(r,t,completed)};
  base.nativePhase=base.phase;
  if(W.hourly?.(id)){
   const chosen=preview||r.flags.streetHour;
   if(['morning','dusk','night'].includes(chosen))base.phase=chosen
  }
  return base
 }
 function visitPaint(c,e,art,info){
  art.paint(c,e);
  if(e.layer!=='front'){
   W.streetLight?.(c,e);return
  }
  info.overlay?.(c,e);
  if(!e.name)return;
  for(const key of additions){
   const layer=W[key];
   if(layer?.paint){
    c.save();layer.paint(c,e);c.restore()
   }
  }
 }
 function location(info,r){
  const aim=r.flags.visit,active=info.focus?.(r,done);
  const picks=[...(typeof info.spots==='function'?info.spots():info.spots)];
  const phase=localTime(info.id,r,W.elapsed(),done).phase;
  for(const key of additions){
   const extra=W[key]?.spots?.(info.id,r,done,phase);
   if(extra?.length)picks.push(...extra)
  }
  const lead=active||picks.find(o=>o&&o.id===aim&&!done[aim]&&!f()[info.id+'_'+aim])?.id;
  return picks.filter(Boolean).map(p=>({
   ...p,bounds:p.bounds||info.zones?.[p.id],label:p.road?W.travelLabel(p.road,p.label):p.label,
   main:p.id===lead,face:p.face||'up',done:!!done[p.id]||!!f()[info.id+'_'+p.id],
   act:()=>inspect(info.id,p)
  }))
 }
 W.addPlace=(id,info)=>{
  const art=W.scenery?.[id];
  if(!art)return;
  streets[id]={id,...info};
  for(const key of info.keys||[])houses[key]=id;
  W.maps[id]={
   layout:()=>art.layout,dir:'up',back:info.back||'web',water:info.water,
   init(r,opt){
    town=readTown();done=gifts(town);home=streets[id];
    f()['been_'+id]=true;
    if(!opt.restore)f().visit=opt.meet||'';
    if(!opt.restore&&info.sound)Q.audio?.[info.sound]?.();
    info.init?.(r,opt,done)
   },
   paint:(c,e)=>visitPaint(c,e,art,info),env:(r,t)=>localTime(id,r,t,done),
   header:r=>W.keycap(resolve(info.date,r)||areas[info.area],resolve(info.heading,r)||info.title,W.actions()),
   spots:r=>location(streets[id],r),
   story:r=>{
    const tracked=find(r.flags.visit);
    if(info.story)return info.story(r,done);
    const label=info.hint?.(r,done)||(tracked&&tracked.key!==r.flags.met&&houses[tracked.key]===id&&!tracked.echo?tracked.note:'');
    return label?`<div class="rvMission">${esc(label)}</div>`:''
   },
   tick:info.tick,exit:()=>{info.leave?.();home=null}
  }
 };
 W.board=(id,who,line,reply,label)=>({id,label:label||who,story:true,who,line,reply});
 W.prop=(id,label,action,props={})=>({id,label,action,...props});
 W.walkTo=(place,label='出门',id='exit')=>W.prop(id,label,()=>W.act('walk:'+place),{sound:'door',road:place});
 W.stillFrame=(id,rows=readTown(),preview)=>{
  if(!owns(W.maps,id))return null;
  const a=document.createElement('canvas');a.width=480;a.height=270;
  const c=a.getContext('2d'),r=W.ensure(),ok=gifts(rows);
  c.imageSmoothingEnabled=false;
  const e={name:id,tasks:S.tasks,ending:S.ending,level:W.level(),t:2.2,elapsed:2.2,flags:r.flags,
   people:true,boat:0,intro:false,side:'',still:true,lamp:r.lamp,prints:r.picks,wall:r.paper,pet:S.pet,x:240,y:180,dir:'up',walking:false,
   ...localTime(id,r,2.2,ok,preview)};
  const m=W.maps[id];m.paint(c,{...e,layer:'back'});if(m.front!==false)m.paint(c,{...e,layer:'front'});
  return a
 };
 // 物件与故事不一定在同一家。原帖、近景和任务本都先认实际来处。
 function returnName(v,source){
  const spot=v.fromPlace?.spot;
  if(source==='hall'){
   if(spot==='steward')return '候船室东窗口';
   if(v.id==='stlBook')return '候船室借物簿';
   if(spot==='lens'||v.geometry)return '候船室取景框';
   if(spot==='parcel')return '候船室的纸箱'
  }
  if(source==='past')return v.geometry?'北栈长椅':v.fromPier?'北栈闸口':'北栈';
  if(source==='kiosk'&&spot&&spot!=='paper'){
   if(spot==='typo')return '报亭旧报架';
   if(spot==='vendor')return '报亭找三块五';
   return '报亭'
  }
  const doors={kiosk:'报亭玻璃窗',editor:'值班编辑室',archive:'资料室柜台',city:'实景街坊图',
    tailor:'北门改衣铺',noodle:'芦花面馆',darkroom:'照相馆暗房'};
  return doors[source]||W.placeName(source)
 }
 W.returnButton=(v,key,cls)=>{
  if(S.guest||W.classic())return '';
  const source=W.sourcePlace(v.fromScene),house=houses[key],dest=source||house;
  if(!dest||!owns(W.maps,dest))return '';
  const action=dest===house?'visit:'+key:'walk:'+dest;
  const rail=cls==='qb-visit';
  if(key==='rod'&&dest==='rails'){
   const visit=source||f().been_rails?'回桥边':'去桥边';
   return b(action,visit+(rail?'':'找小鱼干爸'),cls)
  }
  const label=source?W.travelLabel(dest,'回'+(rail?W.placeName(dest):returnName(v,dest)),true):
    (f()['been_'+dest]?'回到':'走进')+(rail?W.placeName(dest):streets[dest].title);
  return b(action,label,cls)
 };
 W.street=(box,v)=>{
  if(S.guest||W.classic())return;
  const source=W.sourcePlace(v.fromScene);
  if(!source&&!v.bench&&!v.anchor&&v.id!=='stool'&&!Q.streetPage?.(v.id))return;
  const item=Q.streetAt(v);
  if(item)W.closeup?.(box,v,item);
  if(box.querySelector('#web.qb-on,.rvGoOut,.rvPaperBack'))return;
  const sheet=box.querySelector('#web>.sheet');
  const lead=sheet?.querySelector(':scope>.lead');
  if(item&&lead){
   const link=W.returnButton(v,item.key,'rvPortal');
   if(link)lead.insertAdjacentHTML('beforebegin','<div class="rvGoOut">'+link+'</div>');
   if(v.id==='stlBook'&&source==='hall'&&S.tasks.stl?.done){
    const reward=lead.querySelector('.stlThanks .choices');
    reward?.insertAdjacentHTML('beforeend',b('visit:stl','去芦花面馆吃面','jump'))
   }
  }else if(source){
   const old=box.querySelector('[data-w="walk:'+source+'"]');
   if(old){old.textContent=W.travelLabel(source,'回'+returnName(v,source),true);return}
   const container=sheet||box.querySelector('.at-page>header')||box.firstElementChild;
   container?.insertAdjacentHTML('afterbegin',W.returnButton(v,'','jump rvPaperBack'))
  }
 };
 const items={
  ticket:['红船票','2023 年的长椅。我把它放在了'],
  paper:['缺角拓样','门头蹭掉了一角，轮廓能和凳底的摊位图对上。'],
  lens:['后窗取景框','从候船室后窗望出去，下沿压着短挡雨板，右边露出两颗铜螺丝。'],
  broth:['蓝边碗','碗底刻着一枝薄荷。芦花伯捎了酸梅姐的话，吃完还给南门蓝棚的桂姨。']
 };
 W.pack=items;
 W.pickup=(key,equip=false)=>{
  if(!owns(items,key)||S.guest||practice)return;
  const fresh=!f()['got_'+key];f()['got_'+key]=true;
  if(equip)f().carry=key;
  W.hud();persist(false);
  if(fresh){Q.audio?.ping?.();W.note('收进挎包　·　'+items[key][0])}
 };
 W.has=k=>k==='ticket'?S.shot:!!f()['got_'+k];
 // 甲板上学过的折法仍算数，船停在窗台时，挎包里不能再拿出一只。
 W.boatParked=()=>W.has('letterboat')&&['moored','lit'].includes(f().sillBoat);
 W.bowlDue=()=>W.has('broth')&&!f().bowlHome;
 const inBag=k=>k==='coupon'?W.couponInBag():W.has(k)&&!(k==='letterboat'&&W.boatParked()||k==='broth'&&f().bowlHome);
 W.inventory=()=>Object.keys(items).filter(inBag);
 // 借出去的实物只留借条，旧档拿在手里的也按当前状态显示。
 const receipt=['向晚的借条','「借走一枚『拍』，搁在我的大样上。交班后还给印刷间。　向晚」'];
 const heldItem=k=>k==='leadType'&&f().lentType?receipt:items[k];
 W.handlers.bag=()=>{
  const keys=W.inventory(),carry=keys.includes(f().carry)?f().carry:'';
  W.pop('帆布挎包',`<div class="rvPoints rvPockets">${keys.map(k=>b('hold:'+k,heldItem(k)[0],'',`aria-pressed="${carry===k}"`)).join('')}</div>`+
   (carry&&keys.includes(carry)?slip(heldItem(carry)[1]+(carry==='ticket'?(S.side==='R'?'右端。':'左端。'):'')):slip(keys.length?'选一件拿在手上，再去看看能用在哪儿。':'挎包里只有几粒沙。'))+
   (W.boatParked()?slip('折纸渡轮停在阁楼窗台。'):'')+
   row(carry==='broth'&&W.bowlDue()?(S.river.scene==='market'?main('seek:ndl','去蓝棚面摊'):W.road('market','去南门蓝棚还碗',true)):'',
    main('resume',carry?'拿好了':'收好'),b('pins','调查便签')))
 };
 W.moves.hold=k=>{
  if(!owns(items,k)||!inBag(k))return;
  f().carry=f().carry===k?'':k;persist(false);W.hud();W.act('bag')
 };
 W.handlers.pins=()=>{
  const facts=dutyFacts(),lead=typeof taskNote==='function'?taskNote(stage()):null;
  const letter=lead?.key==='relay'&&(lead.target==='relay'||lead.target==='@locate'&&lead.place==='relay')&&!S.guest&&!S.ending&&!Q.practicing?.()&&pageAllowed(P.relay);
  W.pop('随手记',slip(lead?.note?lead.note.replace(/<[^>]+>/g,''):home?areas[home.area]+' · '+home.title:'北栈停航十五周年')+
   '<div class="rvPoints">'+facts.slice(-3).map(([k,v])=>b('page:'+k,v)).join('')+'</div>'+
   row(letter?main('page:relay',lead.label):'',(letter?b:main)('resume','回到现场'),b('book','回电脑翻全本')))
 };
 W.bagBtn=()=>{
  const k=f().carry,item=k&&inBag(k)&&heldItem(k)?.[0];
  if(!item)return b('bag','挎包','rvBag');
  const short={negative:'五寸样',contact:'L62',spool:'乙卷卡',leadType:f().lentType?'借条':'拍字印',newsCut:'剪报'}[k]||item.slice(-4);
  const label=esc('挎包 · '+item);
  return `<button type="button" data-w="bag" class="rvBag" title="${label}" aria-label="${label}"><span>${label}</span><span aria-hidden="true">${esc(short)}</span></button>`
 };
})();
