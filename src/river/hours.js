'use strict';
// 同一天的三个时段。街景能翻看，旧年的复原资料和收到的信仍停在自己的日子。
(()=>{
 const W=QCWorld,{button:b}=W;
 const streets=new Set('rails yard market street bank bridge marsh store tailor press booth kiosk studio fair rink screen sunporch coolbox worklight oldgate signalroom'.split(' '));
 const times={morning:'清晨',dusk:'黄昏',night:'入夜'};
 const atTime=()=>W.ensure().scene;
 const valid=id=>!practice&&!S.guest&&(id==='city'||W.hourly(id));
 const hour=k=>typeof k==='string'&&owns(times,k);
 W.cityHour=r=>hour(r.flags.streetHour)?r.flags.streetHour:r.flags.mapDay?'morning':'dusk';
 W.streetHourName=id=>{
  const value=W.flags().streetHour;
  return times[hour(value)?value:W.streets[id].phase]
 };
 W.hourTitle=(id,text)=>{
  const value=W.flags().streetHour;
  if(!W.hourly(id))return text;
  const review=W.period(id).old;
  if(!hour(value)&&(!review||id!=='coolbox'))return text;
  // 拨光不会把交接班的原时刻挪到夜里，也不让早班招牌变成日期的一部分。
  const day=String(text).match(/^\d{4}(?:\s*\/\s*\d\d){0,2}/)?.[0]||W.period(id).year;
  return day+'　'+(review||id==='press'?'回看':'')+W.streetHourName(id)
 };
 W.hourKey=id=>{
  if(!valid(id))return '';
  return b('daylight','换时段','rvTimeKey','aria-haspopup="dialog"')
 };
 // 只把亲口打过招呼的人编进相片。打开照片、拨光和走到街口都不会代替见面。
 function faces(){
  const byName=new Map();
  for(const part of Object.keys(times))for(const place of streets){
   const who=W.streetCast?.familiar(place,part);
   if(!who||!W.streets[place]||W.streets[place].listed===false)continue;
   if(!byName.has(who))byName.set(who,{who});
   byName.get(who)[part]=place
  }
  return [...byName.values()].filter(row=>Object.keys(times).every(k=>row[k]))
 }
 function showHours(id,selected=-1){
  const current=W.env().phase;
  const known=id==='city'?faces():[],friend=known[selected];
  const view=Object.entries(times).map(([k,title])=>{
   const person=id==='city'?'':W.streetCast?.familiar(id,k);
   const stamp=person?`<small class="rvHourName">${esc(person)}</small>`:'';
   const where=friend?`<small class="rvMeetHere">${esc(W.travelLabel(friend[k],W.placeName(friend[k])))} ↗</small>`:'';
   return `<button type="button" class="rvHourCard" data-w="streetHour:${k}" ${friend?'':'aria-pressed="'+(current===k)+'"'}><span>${title}${stamp}${where}</span></button>`
  }).join('');
  const names=known.map(({who},i)=>b('followFriend:'+i,who,'',`aria-pressed="${selected===i}"`)).join('');
  W.pop(id==='city'?'栖川的一天':W.placeName(id),
   (names?`<div class="rvHourFriends">找熟人${names}</div>`:'')+
   `<div class="rvHoursBoard" data-street="${id}" data-friend="${selected}">${view}</div>
    <div class="rvHourFoot">${b('streetHour:reset','回到原景')}<small>${friend?'选一张相片，去找'+esc(friend.who)+'。':'换个时段逛逛。旧档和信件的时间不变。'}</small></div>`,'rvHours');
  const rows=Q.atlasEntries();
  for(const el of W.panel.querySelectorAll('.rvHourCard')){
   const part=el.dataset.w.split(':')[1];
   let pic;
   if(id==='city'&&!friend){
    pic=W.paperCanvas();
    W.maps.city.paint(pic.getContext('2d'),{phase:part,layer:'back',still:true,t:0,flags:W.flags()})
   }else pic=W.stillFrame(friend?friend[part]:id,rows,part);
   pic.setAttribute('aria-hidden','true');el.prepend(pic)
  }
 }
 // 认识街坊以后，地图原来的快切键让位给找人。所有时段仍能从相片切换。
 W.knowsNeighbors=()=>faces().length>0;
 W.handlers.neighbors=()=>{
  if(!valid('city')||atTime()!=='city'||!W.panel.hidden||W.current()!==W.maps.city)return;
  const friends=faces();
  if(!friends.length)return;
  const last=W.previous(),selected=friends.findIndex(person=>Object.keys(times).some(k=>person[k]===last));
  showHours('city',Math.max(0,selected));
  W.panel.querySelector('.rvHourFriends [aria-pressed=true]')?.focus({preventScroll:true})
 };
 W.handlers.daylight=()=>{
  const id=atTime();
  if(!valid(id)||!W.panel.hidden||W.current()!==W.maps[id])return;
  showHours(id);
  W.panel.querySelector('.rvHourCard[aria-pressed=true]')?.focus({preventScroll:true})
 };
 W.moves.followFriend=key=>{
  const cards=W.panel.querySelector('.rvHoursBoard');
  if(!valid('city')||atTime()!=='city'||W.panel.hidden||cards?.dataset.street!=='city'||!/^\d+$/.test(key)||!faces()[key])return;
  showHours('city',cards.dataset.friend===key?-1:Number(key));
  W.panel.querySelector(`[data-w="followFriend:${key}"]`)?.focus({preventScroll:true})
 };
 W.moves.streetHour=value=>{
  const id=atTime(),cards=W.panel.querySelector('.rvHoursBoard');
  if(!valid(id)||W.panel.hidden||!cards||cards.dataset.street!==id||!hour(value)&&value!=='reset')return;
  const f=W.flags(),friend=id==='city'&&value!=='reset'&&faces()[cards.dataset.friend];
  if(value==='reset')delete f.streetHour;
  else f.streetHour=value;
  if(friend){W.moves.walk(friend[value]);return}
  W.dismiss(false);W.hud();Q.audio?.mode?.();persist(false);
  $('rvHeader').querySelector('[data-w=daylight]')?.focus({preventScroll:true})
 };
 W.hourly=id=>streets.has(id);
 // 每扇窗后先画天空，瓦檐、缆线、晾衣绳和远处楼房仍由现场画在前面。
 const vistas={
  yard:['morning',160,0,160,104,222,46,12],
  street:['dusk',0,0,480,115,193,39,11],
  market:['dusk',0,0,480,112,239,59,15],
  fair:['night',0,0,480,112,315,28,14],
  screen:['night',0,0,480,130,345,20,13],
  booth:['dusk',120,28,95,57,182,47,9],
  tailor:['dusk',79,18,194,96,178,44,13],
  sunporch:['dusk',60,12,329,113,270,44,13],
  coolbox:['dusk',102,28,222,98,242,56,12],
  worklight:['night',21,21,158,44,93,40,8],
  signalroom:['night',18,23,214,92,71,53,10],
  store:['dusk',0,0,480,95,453,18,12],
  rink:['night',0,0,480,55,340,38,10]
 };
 W.hourSky=(c,id,part)=>{
  const [original,x,y,w,h,u,v,bigness]=vistas[id];
  if(!hour(part)||part===original)return;
  c.save();c.beginPath();c.rect(x,y,w,h);
  if(id==='coolbox')c.rect(415,51,46,96);
  c.clip();
  const {r,p,line,oval,glow,grad,rand,pick}=W.ink(c,x*51+v*16+u);
  const night=part==='night',gold=part==='dusk';
  const colors=night?['#15245e','#414592','#9566aa','#ff9783']:gold?['#574696','#994a93','#fc9576','#ffcf82']:
    ['#2788bc','#78cedd','#ffe8ba','#ffbc89'];
  r(x,y,w,h,grad(y,h,...colors));
  if(id==='coolbox'){
   r(415,51,46,96,grad(y,h,...colors));
   for(let j=0;j<6;j++)r(415+rand(45),55+rand(38),night?1:10,1,night?'#fff0b8':'#ffe8cd91')
  }
  if(night)for(let i=0;i<w*h/270;i++){
   const a=x+rand(w),j=y+rand(.74*h);
   if(i%16===0){r(a-1,j,3,1,'#a7caff');r(a,j-1,1,3,'#d8e0ff')}
   p(a,j,pick(['#ffffd3','#ffe9d1','#a0bbff','#9486db']))
  }
  const sunX=u+(gold?4:night?-6:1),sunY=v+(gold?6:0);
  glow(sunX,sunY,56,night?'#d8ccff63':gold?'#ffc06cad':'#fff2a7a0');
  const radius=gold?bigness+1:bigness;
  oval(sunX,sunY,radius,radius,night?'#fff8cd':'#fff9c4');
  if(night){
   oval(sunX-4,sunY-3,2,1,'#f9ddb4');oval(sunX+4,sunY+2,2,2,'#f3dcbb');
   r(sunX-2,sunY+radius-4,3,1,'#ecd9b6')
  }
  const fog=night?['#493c7a','#6c62a2','#a88bbc']:gold?['#b95881','#ef847b','#ffbd86']:['#9ccfda','#e9ece0','#fff8da'];
  for(let j=0;j<Math.max(4,w/54);j++){
   const a=x+rand(w),b=y+rand(Math.max(3,h*.54))+9;
   if(Math.abs(a-sunX)<radius*2&&Math.abs(b-sunY)<radius)continue;
   for(let i=0;i<15;i++){
    const dx=rand(48)-24,n=Math.max(2,9-Math.round(Math.abs(dx)*.35)),cy=b+rand(4);
    oval(a+dx,cy,8,n,fog[0]+'c4');
    oval(a+dx,cy-2,8,n-1,fog[1]+'df');
    r(a+dx-4,cy-n-2,8,1,fog[2])
   }
  }
  for(let i=0;i<w/9;i++)r(x+rand(w),y+.2*h+rand(.65*h),rand(25)+4,1,night?'#c8adfc41':'#ffffcb76');
  if(!night&&w>125)for(let j=0;j<3;j++){
   const a=u-32+j*11,b=v+4+(j%2)*5;
   line(a-4,b-2,a,b,'#543c59');line(a,b,a+4,b-2,'#543c59')
  }
  c.restore()
 };
 // 店里保留原来的招牌、底稿和手作。只换光源，室外光从哪块玻璃照进来逐处定。
 const plans={
  yard:{ceiling:70,lanterns:[[102,87,27],[324,107,27],[348,104,28],[421,91,46],[65,107,38],[403,25,27]],pools:[[61,158,73,9],[349,155,53,7],[427,161,52,8]],glass:[[8,83,78,43],[291,85,73,45],[398,84,43,31],[396,13,42,30]],rays:[[155,276,116,260,24]]},
  street:{ceiling:66,lanterns:[[59,67,39],[313,64,40],[321,125,43],[376,132,33],[158,144,29]],pools:[[73,180,79,10],[323,180,53,11],[396,201,38,5]],glass:[[6,68,111,29],[265,75,98,22],[272,116,29,42],[348,110,62,40]],rays:[[152,237,102,270,103]]},
  market:{ceiling:82,lanterns:[[291,82,38],[20,163,40],[352,95,43],[432,83,35],[394,175,29],[70,95,25],[200,111,21],[249,107,19]],pools:[[398,205,57,8],[43,193,67,9]],glass:[[310,70,141,35],[5,89,91,34]],rays:[[155,268,111,249,-21]]},
  kiosk:{ceiling:68,lanterns:[[196,89,49],[287,101,42],[256,43,37],[356,105,19],[433,88,35],[68,114,34],[141,105,22]],pools:[[236,176,95,13],[424,157,45,9],[87,174,63,8]],glass:[[182,72,149,63],[344,92,49,33],[411,71,43,63]],rays:[[210,328,106,263,-87]]},
  press:{ceiling:41,inside:true,lanterns:[[69,31,32],[199,15,39],[373,22,42],[178,120,52],[299,75,29],[419,74,22]],pools:[[213,192,81,11],[299,155,39,7]],glass:[[395,49,47,40],[337,43,41,59]],rays:[[18,89,33,235,156],[99,161,33,254,137]]},
  booth:{ceiling:53,inside:true,lanterns:[[275,43,41],[426,61,48],[249,108,24],[89,180,19],[399,191,24]],pools:[[265,175,56,8],[408,137,36,5]],glass:[[224,80,51,34],[403,64,46,44]],rays:[[125,152,56,230,67],[159,210,56,249,79]]},
  tailor:{ceiling:51,inside:true,lanterns:[[48,40,39],[159,101,28],[251,124,45],[337,120,48],[337,47,24]],pools:[[242,178,62,11],[350,195,35,8]],glass:[[272,21,111,31],[305,124,77,21]],rays:[[85,146,65,253,110],[160,217,65,255,119]]},
  sunporch:{ceiling:44,inside:true,lanterns:[[368,50,49],[289,145,21]],pools:[[342,189,62,11],[164,189,34,8]],lit:[[94,85,48],[152,97,54],[208,92,44],[288,113,53],[359,136,34]],glass:[[101,115,103,21],[411,46,57,31]],rays:[[76,136,47,239,99],[197,281,54,252,95]]},
  coolbox:{ceiling:42,inside:true,lanterns:[[69,61,34],[360,50,39],[364,92,22]],pools:[[78,195,51,9],[335,202,62,11]],lit:[[55,104,53],[151,150,72],[214,144,66],[275,149,65]],glass:[[340,81,52,22],[9,15,77,37],[423,92,32,24]],rays:[[115,184,67,240,79],[220,292,64,254,92],[419,449,70,225,-69]]},
  worklight:{ceiling:50,inside:true,lanterns:[[268,48,45],[132,109,33]],pools:[[217,154,58,8]],glass:[[267,14,120,24],[102,84,65,49]],rays:[[32,105,37,213,93],[409,449,71,239,-56]]},
  oldgate:{ceiling:55,lanterns:[[204,76,29],[293,76,29],[315,92,33],[462,92,32]],pools:[[204,179,45,9],[298,176,39,9],[365,202,37,8]],lit:[[118,139,67],[228,133,54],[386,170,69],[273,151,39]],glass:[[337,88,108,50],[344,41,95,28],[23,87,42,34]],rays:[[181,240,79,238,-97]]},
  signalroom:{ceiling:50,inside:true,lanterns:[[212,126,32],[347,81,44]],pools:[[200,188,43,7]],glass:[[300,39,129,80]],rays:[[27,93,56,229,123],[154,218,41,252,110]]},
  store:{ceiling:39,lanterns:[[29,65,28],[86,60,40],[375,65,41],[365,23,24],[262,64,54]],pools:[[192,191,74,11],[305,191,73,8]],glass:[[28,4,80,21],[363,5,64,21],[122,36,235,27]],rays:[[174,327,117,256,-55]]},
  fair:{ceiling:42,lanterns:[[89,101,27],[209,115,27],[429,150,27]],rays:[[259,349,106,233,-78]]},
  screen:{ceiling:24,lanterns:[[111,160,25],[326,39,25]],rays:[[46,147,107,195,59]]},
  rink:{ceiling:48,lanterns:[[258,74,28],[110,125,32]],rays:[[141,264,105,200,-72]]}
 };
 // 路灯落在有缝隙的砖地上，远离灯口的反光逐渐消失。
 function puddle(ctx,x,y,width,height,color){
  ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(width,height);
  const g=ctx.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
  ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore()
 }
 const plansCache=new Map();
 function litLayer(id,phase,native){
  const key=id+phase+native;
  if(plansCache.has(key))return plansCache.get(key);
  const cfg=plans[id],night=phase==='night',early=phase==='morning',inner=cfg.inside;
  const shade=W.paperCanvas(),light=W.paperCanvas();
  const wash=shade.getContext('2d'),lamp=light.getContext('2d');
  const base=W.ink(wash,363);
  const {r,poly,glow,rand,line,grad}=W.ink(lamp,70);
  const y=cfg.ceiling;
  if(night){
   base.r(0,0,480,270,base.grad(0,270,'#ccc8ff',inner?'#8975bd':'#666bbc',inner?'#605d9f':'#5458a4','#5961a7'));
   // 夜里相纸、桌签和摊主靠近灯口，保留纸面本来的明暗，不把柔光盖到字上。
   for(const [x,v,d] of cfg.lit||[])base.glow(x,v,d,'#fff5d5ed');
   const windowLight=inner?'#ffb66021':'#ffac6736';
   for(const [x,top,w,h] of cfg.glass||[]){
    base.r(x,top,w,h,'#ffcf9677');
    r(x,top,w,h,grad(top,h,'#ffb9470f',windowLight))
   }
   // 暖色从灯口落到地上。砖地的反光沿横缝断开。
   for(const [x,ly,d] of cfg.lanterns){
    base.glow(x,ly,d*1.4,'#fff9d4ed');
    glow(x,ly,d,'#ff984f4c');
    glow(x,ly,d/2,'#ffdf835b')
   }
   for(const [x,ly,w,h] of cfg.pools||[]){
    puddle(wash,x,ly,w*1.7,h*2,'#ffd09786');
    puddle(lamp,x,ly,w*1.3,h*1.9,'#ffbb6838');
    const wet=id==='yard'||id==='street';
    for(let i=0;i<w/2;i++){
     const dx=rand(w*2)-w,dy=(rand(h*2)-h)*(1-Math.abs(dx/w));
     r(x+dx,ly+dy,rand(7)+1,1,wet?'#ffd77634':'#ffe6b414')
    }
   }
   if(id==='market'){
    for(const [x,v] of [[143,18],[164,24],[182,28],[203,30],[223,29],[244,28],[264,26],[285,20],[304,15]]){
     base.glow(x,v,13,'#fff1cbd4');glow(x,v,11,'#ffc56b50')
    }
   }
   if(id==='yard'){
    for(let i=0;i<7;i++){
     const x=119+rand(45),top=27+rand(13);r(x,top,2,3,'#ffdf97a6')
    }
   }
   if(id==='street'||id==='yard'){
    for(let i=0;i<40;i++){
     const x=170+rand(103),top=60+rand(35);
     if(id==='yard'&&(x<209||x>266))continue;
     r(x,top,2,2,i%3?'#ffd475a8':'#8fdaffab')
    }
   }
   if(id==='press'){
    for(const [x,a,w,h] of [[109,74,51,44],[164,108,83,22],[348,80,37,29]])base.r(x,a,w,h,'#fff5d1ad')
   }
   if(id==='store')base.r(122,44,230,139,'#efebe798')
  }else{
   const open=early&&native==='night';
   base.r(0,0,480,270,base.grad(0,270,'#ffffff',early?'#e6f8f1':'#ffc793',early?'#fffad6':'#ffb9ae'));
   r(0,y,480,270-y,grad(y,270-y,...(early?['#72deff12',open?'#ffde8f33':'#edfdff08',open?'#ffbd9a29':'#ffe7b318']:
    ['#f9777410','#ff786d25','#c84a6c22'])));
   for(const [x,u,top,bottom,d] of cfg.rays||[]){
    const drift=early?d:-d*.75;
    const a=x+drift,end=u+drift,foot=bottom;
    const material=(color,hi,tail='00')=>grad(top,foot-top,color+'00',color+hi,color+tail);
    if(early){
     poly(material('#ffecb6',inner?'21':'1a'),x,top,u,top,end,foot,a,foot);
     poly(material('#fff7c0','14'),x+11,top,u-8,top,end-13,foot,a+10,foot);
     line(x+8,top,a+8,foot,'#fff5c518',1);
     base.poly(material('#605098','33'),u,top,u+26,top,end+59,foot,end+2,foot);
     if(inner)poly('#fff3b515',a,foot-12,end,foot-12,end+52,foot+4,a+46,foot+4)
    }else{
     poly(material('#ffc56b','1e'),x,top,u,top,end+10,foot,a-24,foot);
     line(u,top,end+10,foot,'#ffc98424',1)
    }
    glow((x+u)*.5,top,inner?55:87,early?'#ffeca836':'#ffae6b52')
   }
   if(early&&['screen','fair','rink'].includes(id)){
    for(let i=0;i<3;i++){
     const x=[87,192,360][i];
     base.poly('#38387830',x,164,x+24,164,x+50,197,x+24,197)
    }
   }
  }
  // 一次只保留最近两处的六版，避免逛完整城后在显存里留几十张大图。
  if(plansCache.size>=6)plansCache.delete(plansCache.keys().next().value);
  const layers={shade,light};
  plansCache.set(key,layers);return layers
 }
 W.streetLight=(c,e)=>{
  const {name:id,phase,nativePhase}=e;
  if(!owns(plans,id)||phase===nativePhase||!hour(phase)||!nativePhase)return;
  const {shade,light}=litLayer(id,phase,nativePhase);
  c.save();c.globalCompositeOperation='multiply';c.drawImage(shade,0,0);
  c.globalCompositeOperation='screen';c.drawImage(light,0,0);
  c.restore();
  const {r,p,rand,glow}=W.ink(c,179);
  const t=e.still?0:e.t||0;
  if(phase==='night'){
   for(const [x,y,d] of plans[id].lanterns){
    if(Math.sin(x+t*.8)>.3)glow(x,y,d*.69,'#f8a95913')
   }
   if(['yard','kiosk','street','market'].includes(id))for(let i=0;i<8;i++){
    const x=10+rand(440)+6*Math.sin(t*.7+i),y=161+rand(49)+4*Math.sin(t*1.5+2*i);
    if(Math.sin(t+i*.8)<.2)continue;
    glow(x,y,5,'#f0ec774b');r(x,y,2,1,'#fff8a3')
   }
  }else if(phase==='morning'){
   for(const [x,u,head,bottom,d] of plans[id].rays||[]){
    for(let i=0;i<24;i++){
     const a=rand(103)*.0097,y=head+a*(bottom-head);
     const pos=x+a*d+rand(u-x)+3*Math.cos(t+2*i);
     p(pos,y+Math.cos(t*.65+i)*5,i%2?'#ffffab99':'#fff7dfdd')
    }
   }
  }
 };
 const cityLayer=()=>{
  const plate=W.paperCanvas(),{r,glow,p,rand,line}=W.ink(plate.getContext('2d'),1808);
  for(let i=0;i<69;i++)p(rand(480),rand(40),'#eee7c0b5');
  for(const [x,y] of [[62,61],[151,35],[293,99],[415,19],[48,204],[172,198],[287,192],[412,171]]){
   glow(x,y,31,'#ffc95e59');glow(x,y,15,'#f8795d65')
  }
  for(const [x,y,n] of [[33,85,6],[147,70,8],[274,106,4],[398,91,4],[392,188,6]]){
   for(let i=0;i<n;i++)r(x+i*6,y+rand(4)-4,2,3,'#fff5bc')
  }
  for(let x=15;x<470;x+=24){glow(x,238,6,'#efbb8556');line(x-1,238,x+1,238,'#ffd180')}
  return plate
 };
 let nightMap;
 W.cityLights=c=>{
  nightMap??=cityLayer();
  c.save();c.globalCompositeOperation='multiply';c.fillStyle='#6376bb';c.fillRect(0,0,480,270);
  c.globalCompositeOperation='screen';c.drawImage(nightMap,0,0);c.restore()
 };
})();
