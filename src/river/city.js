'use strict';
// 栖川导览图。八块蓝牌落在实际街景上，沿江的渡船和十六路当作地图上的方向标。
(()=>{
 const W=window.QCWorld,{button:b,row,slip}=W;
 const marks=[null,[302,118],[174,233],[67,109],[421,108],[293,219],[177,98],[416,214],[57,228]];
 const midnight='#281e46',peach='#ffbe7b',cream='#fff2c1';
 function river(x){return Math.round(153+11*Math.sin(x/69-.4)-x*.032)}
 const edge=midnight;
 const caches=[];
 function tiles(light){
  if(caches[+light])return caches[+light];
  const board=W.paperCanvas(),g=W.ink(board.getContext('2d'),157);
  const {r,p,line,path,poly,oval,glow,panel,label,grad,rand,pick,windowBox}=g;
  const grass=light?'#6fa284':'#466579',shade=light?'#386a66':'#35446b',high=light?'#bbbe72':'#797d89';
  const water=light?'#55a6b2':'#555689',deep=light?'#35778f':'#36376b';
  const sand=light?'#eac392':'#ae7984',road=light?'#c28c76':'#795979';
  r(0,0,480,270,grass);
  function tree(x,y,z=5){
   oval(x+2,y,z+2,2,shade);
   r(x-1,y-5,2,7,midnight);
   oval(x,y-z,z,z,midnight);oval(x-1,y-z-1,z-1,z,shade);
   oval(x-2,y-z-3,z-2,z-2,grass);
   r(x-3,y-z*2+1,z-2,1,high);r(x-1,y-z-1,2,1,high)
  }
  function roadV(x,w,y1,y2,tilt){
   for(let y=y1;y<=y2;y++){
    const u=x+Math.round((y-y1)*tilt);
    r(u-2,y,w+4,1,shade);r(u-1,y,w+2,1,sand);r(u,y,w,1,road);if(y%11<5)r(u+w/2,y,1,1,cream)
   }
  }
  function home(x,y,w=13,h=18,roof=0,tall=false){
   const face=pick(light?['#ebb17f','#ddb495','#e1c58c','#c87960']:['#744e78','#956071','#b67474','#685277']);
   const top=roof||pick(['#874567','#45436a','#4d5c76','#903c62','#424166']);
   r(x-2,y-1,w+5,3,shade);r(x,y-h,w,h,edge);
   r(x+1,y-h+3,w-2,h-4,face);r(x+w-4,y-h+4,3,h-5,'#4c244770');
   for(let j=y-h+6;j<=y-3;j+=5)for(let i=x+2;i<=x+w-5;i+=4){
    r(i,j,3,3,midnight);
    r(i,j+1,2,2,pick(light?['#6e8292',cream,'#4a607b']:['#483962',peach,'#ffda8c','#502d4c','#fb805c']))
   }
   if(tall){
    panel(x,y-h,w,6,top,sand,midnight);r(x+3,y-h-2,6,3,edge);p(x+4,y-h-1,sand)
   }else{
    poly(midnight,x-2,y-h+5,x+2,y-h-1,x+w-3,y-h-1,x+w+2,y-h+5);
    poly(top,x-1,y-h+4,x+2,y-h,x+w-3,y-h,x+w,y-h+4);
    r(x+2,y-h,w-5,1,sand);r(x-1,y-h+5,w+2,1,midnight)
   }
  }
  for(let i=0;i<2900;i++){
   const x=rand(479),y=rand(270);r(x,y,rand(4)+1,1,pick([shade+'90',high+'aa',high+'68']))
  }
  for(let y=4;y<280;y+=42){
   r(0,y-6,480,12,shade);r(0,y-5,480,10,sand);r(0,y-4,480,8,road);
   for(let x=0;x<480;x+=11)r(x,y,6,1,cream);
  }
  for(let x of [-1,111,222,342,468])roadV(x,10,0,269,(x%3-1)/11);
  for(let j=0;j<7;j++){
   const y=34+j*42;
   for(let x=-8;x<470;x+=15){
    if([0,111,222,342,468].some(n=>Math.abs(n-x)<14))continue;
    if(rand(5)<2)for(let k=0;k<4;k++)tree(x+rand(10),y-9+rand(14),rand(4)+4);
    else home(x,y-rand(4),15,10+rand(16),0,!!rand(2))
   }
  }
  for(let x=-5;x<480;x+=7){
   const y=river(x);
   if(rand(3))tree(x,y-31-rand(4),rand(5)+4)
  }
  for(let x=0;x<480;x++){
   const y=river(x);
   r(x,y-30,1,59,shade);r(x,y-29,1,56,sand);r(x,y-28,1,54,road);
   r(x,y-24,1,46,edge);r(x,y-23,1,44,deep);r(x,y-18,1,37,water);
   r(x,y-25,1,2,cream);r(x,y+21,1,2,sand);
   if(x%8===0)r(x,y-24,1,6,midnight);
   if(x%17===0)r(x,y+21,2,3,edge);
  }
  for(let i=0;i<400;i++){const x=rand(480);r(x,river(x)-15+rand(34),1+rand(9),1,pick([deep,'#7fa3bb','#ffe89d80','#90d1d69b']))}
  for(let x of [118,353]){
   const y=river(x);
   r(x-4,y-32,23,57,midnight);r(x-3,y-32,20,56,road);r(x-2,y-32,1,56,peach);r(x+15,y-32,1,56,peach);
   for(let i=0;i<9;i++)r(x+6,y-32+i*6,1,3,cream);
   for(let u of [x-5,x+14]){
    for(let j=0;j<3;j++){
     const v=y-24+20*j;
     panel(u-1,v-12,6,15,'#4b4569','#fa9272',edge);
     r(u-1,v-13,6,2,cream);glow(u+2,v-12,6,'#ffbf667a')
    }
    path(cream,u+1,y-37,u+1,y-20,u+1,y-15,u+1,y+2,u+1,y+4)
   }
  }
  for(let x of [280,311]){
   for(let i=0;i<16;i++)r(x,river(x)-24+i*2,6,2,i%2?'#f8aa73':'#99535c');
   for(const a of [x-2,x+6]){r(a,river(x)-25,2,33,midnight);r(a,river(x)-24,1,32,'#ffc47a')}
  }
  const shore=river(292)-29;
  home(276,shore,36,27,'#28546b');panel(279,shore-22,30,12,'#2f5875',peach,'#31233d');label('北 栈',294,shore-16,8,cream);
  for(let i of [252,324]){tree(i,shore,9);tree(i+7,shore-4,7)}
  // 学校、家属楼的水塔与东面的电台塔。
  for(let x of [26,75])home(x,95,23,29,'#8e4457',true);
  home(44,90,37,31,'#873e59',true);panel(57,56,12,13,'#824052','#fcba84',midnight);oval(63,62,4,4,cream);
  line(63,60,63,63,edge);r(63,62,3,1,edge);r(65,43,1,14,edge);poly('#fe5e42',66,43,79,46,66,49);
  for(let i=0;i<3;i++)home(144+i*23,84+i*3,23,34+i%2*8,'#544769',true);
  for(let u of [144,154])r(u,38,2,17,edge);
  panel(141,30,18,14,shade,peach,midnight);r(142,32,16,2,high);poly(midnight,139,31,150,25,161,31);
  home(388,94,44,18,'#36445c',true);
  for(let u of [402,427]){line(u,80,414,27,midnight,2);line(u+1,80,415,27,peach)}
  for(let i=0;i<5;i++){const a=414-i*2;line(a,36+i*9,414+i*2,43+i*9,midnight);r(a-1,36+i*9,4+i*4,2,'#fe9168')}
  r(414,19,2,26,midnight);r(413,18,4,4,'#f94241');
  // 旱冰场、南门的庙会、西巷露天银幕与晚报摊。
  oval(54,207,33,14,midnight);oval(54,206,31,12,'#b75f77');oval(54,206,26,8,'#ffb969');oval(54,206,22,6,'#774577');
  for(let x=33;x<75;x+=7){r(x,197+Math.cos(x)*4,2,5,cream);p(x,197+Math.cos(x)*4,'#ff6542')}
  for(const x of [145,166,187]){
   poly(midnight,x-3,209,x+8,190,x+20,209);r(x,208,18,11,edge);
   poly(x===166?'#f7a746':'#e76051',x-1,208,x+8,192,x+18,208);r(x+3,210,11,6,'#ffbe6f');
   for(let j=0;j<3;j++)oval(x+j*6+2,208,2,3,'#e33846');
   glow(x+8,210,16,'#ffac4a70')
  }
  panel(265,169,50,32,'#403159','#ee9870','#30263e');panel(267,171,46,28,'#ffd790','#fff1ac','#d08c6d');
  oval(300,180,4,4,'#ed7966');poly('#775072',269,194,280,182,290,190,295,186,310,194);
  r(270,198,3,11,edge);r(306,198,3,11,edge);
  home(392,194,42,25,'#256356');r(392,180,42,7,'#8b383f');
  for(let i=0;i<6;i++)r(393+i*7,180,4,8,'#ffc07f');
  r(405,163,16,12,cream);label('报',413,169,10,wineColor);
  if(!light)for(let i=0;i<32;i++){let x=rand(470),y=river(x)+(i%2?-26:23);r(x,y-5,1,6,midnight);r(x-1,y-6,3,2,'#ffe78d');glow(x,y-6,8,'#ffbd6c73')}
  r(0,0,480,40,grad(0,40,'#1b163ddc','#27174300'));r(0,235,480,35,grad(235,35,'#27174300','#1b163dd0'));
  caches[+light]=board;return board
 }
 const wineColor='#862e3b';
 function paint(c,e){
  const {r,line,panel,poly,glow}=W.ink(c);
  c.drawImage(tiles(e.phase==='morning'),0,0);
  if(e.phase==='night')W.cityLights?.(c,e);
  const t=e.still?1.8:e.t;
  const x=Math.floor((275+t*10)%510)-12,y=river(x)+Math.round(2*Math.sin(t*2));
  if(Math.abs(x-124)>21&&Math.abs(x-358)>21){
   r(x-16,y+4,27,1,cream);r(x-20,y+6,15,1,'#a1b8de');
   poly(midnight,x-12,y-1,x+14,y-1,x+9,y+5,x-11,y+5);
   r(x-10,y+1,20,2,'#e74d43');panel(x-10,y-7,19,7,'#ffe3a1',cream,'#b5594a');
   for(let u=-7;u<8;u+=4)r(x+u,y-5,2,3,'#364157');
   r(x-3,y-10,4,4,edge);r(x-3,y-9,3,1,'#ed6e4e');
   line(x+5,y-5,x+5,y-10,cream);r(x+6,y-10,4,2,'#fd7146')
  }
  const u=Math.floor(500-t*21%523);panel(u,246,25,10,'#dc734e',cream,midnight);
  r(u+1,248,23,4,midnight);for(let j=0;j<5;j++)r(u+2+4*j,248,3,3,j===0?cream:'#71abb3');
  for(let j of [5,19])r(u+j,254,4,4,midnight);
  if(t%2<1)glow(414,18,8,'#f97468e0')
 }
 let routes=[],latest=0;
 function district(n){
  const places=Object.values(W.streets).filter(info=>info.area===n&&info.listed!==false&&(info.id!=='ferry'||S.clues.path||S.ending));
  if(n===1&&S.clues.path)places.unshift({id:'past',title:'旧照片里的北栈',keys:[]});
  const local=routes.filter(r=>r.area===n),other=local.filter(r=>!W.houses[r.key]);
  function scene(info){
   const keys=local.filter(x=>info.keys?.includes(x.key));
   return `<button class="rvStop" data-w="walk:${info.id}"><span><b>${esc(info.title)}</b><small>${esc(keys.map(m=>(m.echo?'✓ ':'')+m.title).join(' / ')||info.sub||'从照片继续调查')}</small></span></button>`
  }
  const anywhere=(rows,work)=>rows.length?`<details class="rvArc"><summary>${work?'动手试试':'邻居的网页'}　${rows.length}</summary><div class="rvPoints">${rows.map(m=>b((work?'work:':'look:')+m.key,(m.echo?'✓ ':'')+m.title)).join('')}</div></details>`:'';
  W.pop(W.areas[n],`<div class="rvStops">${places.map(scene).join('')}</div>`+
    anywhere(other.filter(m=>W.workshops.has(m.key)),true)+anywhere(other.filter(m=>!W.workshops.has(m.key)),false)+
    row(b('route:'+n,'上网看本区全部帖子'),b('resume','看别处')),'rvTravel');
  for(const [i,el] of [...W.panel.querySelectorAll('.rvStop')].entries()){
   const img=W.stillFrame(places[i].id,routes);if(img){img.setAttribute('aria-hidden','true');el.prepend(img)}
  }
  W.panel.querySelector('.rvStop')?.focus({preventScroll:true})
 }
 W.handlers.places=source=>{
  if(S.river.scene==='city'){W.dismiss();return}
  W.keepSeat?.();
  const v=here(),n=source?.closest('.at-window')&&v.id==='atlas'?v.atlasArea:0;
  const from=Number.isInteger(n)&&n>0&&W.areas[n]?n:0;
  W.enter('city',{area:from});
  if(from)district(from)
 };
 W.handlers.atlasOnline=()=>W.web('atlas');
 W.handlers.mapSun=()=>{
  const f=W.flags(),next=W.cityHour(S.river)!=='morning';
  f.mapDay=next;
  f.streetHour=next?'morning':'dusk';
  W.hud();Q.audio?.mode?.();persist(false)
 };
 // 竖屏给路牌留出单独一层，下面只放三张能直接走过去的相片。
 const compact=matchMedia('(max-aspect-ratio:4/5) and (min-height:620px)');
 const suggestions=[
  ['noodle','收摊后，凳子去了哪儿？','stl'],
  ['yard','纸箱后面露出一条白尾巴。','paw'],
  ['classroom','三号机上画着半只螃蟹。','lab'],
  ['bridge','骑过江桥，按拍子摇响车铃。','cho'],
  ['bus','雨里还有一班车。','bus'],
  ['stadium','拎好雨靴，第三棒在等你。','rly'],
  ['kiosk','找一张缺角的旧报纸。','bkf'],
  ['market','热汤和刚点上的夜市灯。','ndl'],
  ['screen','银幕还空着，今晚放什么？','oac'],
  ['cabin','船开了，擦开窗上的雾。','skf'],
  ['court','有人在水塔下等你接毽子。','jzi'],
  ['tailor','踩踏板、送一梭，织一条书签。','wve'],
  ['sunporch','拉一下绳，看看窗台第四排。','lgn'],
  ['coolbox','两碗冰，当年是谁坐这桌？','smm'],
  ['worklight','给修理铺的双窗机接上灯片。','mdr'],
  ['oldgate','叠起三张街景，找回旧校门。','mtg'],
  ['signalroom','找回断掉的链接，让夜车开起来。','eht'],
  ['mill','树荫下给你留了一双筷子。','pul'],
  ['marsh','等白鹭抬脚，替它拍张照。','egr'],
  ['store','给百货店摆一扇新橱窗。','wnd'],
  ['booth','用光和影演一头小象。','elp']
 ];
 let photos=[];
 function townPage(){
  const first=W.showIceShop?.();
  const ice=first&&!compact.matches?b('walk:coolbox','江堤冰室 · 两碗冰，当年是谁坐这桌？','rvAccept'):'';
  const links='<div class="rvMission">'+(ice||'选一块路牌。')+b('atlasOnline','上网查门牌')+'</div>';
  if(!compact.matches)return links;
  const picks=suggestions.filter(([id])=>W.streets[id]).map(([id,what,k],i)=>{
   const nearby=W.streets[id].area===latest;
   const seen=W.flags()['been_'+id],mail=k&&routes.find(m=>m.key===k)?.echo;
   return {id,what:mail?'街坊回了一封信。':what,index:first&&id==='coolbox'?-20:i+(seen?20:0)+(mail?10:0)-(nearby?12:0)}
  }).sort((a,b)=>a.index-b.index).slice(0,3);
  photos=picks.map(({id})=>id);
  return links+`<div class="rvLocalStops" aria-label="随便走走">${picks.map(({id,what})=>`<button data-w="walk:${id}" type="button">
    <span><b>${esc(W.streets[id].title)}</b><small>${esc(what)}</small></span></button>`).join('')}</div>`
 }
 function populate(){
  if(W.current()!==W.maps.city)return;
  W.root.querySelectorAll('.rvLocalStops button').forEach((btn,i)=>{
   const img=W.stillFrame(photos[i],routes);
   if(img){img.setAttribute('aria-hidden','true');btn.prepend(img)}
  })
 }
 compact.addEventListener('change',()=>{if(W.current()===W.maps.city)W.hud()});
 W.maps.city={
  whole:true,paint,front:false,water:.27,back:'web',env:r=>({phase:W.cityHour(r)}),
  init(r,opt={}){
   r.flags.leftStreet=true;
   routes=Q.atlasEntries();
   latest=opt.area||routes.find(m=>m.key===r.flags.met)?.area||W.streets[W.previous()]?.area||1;
   if(r.flags.mapDay===undefined)r.flags.mapDay=!!Q.morningSky?.()
  },
  header:r=>W.keycap('栖 川   /   '+({morning:'白昼',dusk:'黄昏',night:'入夜'}[W.cityHour(r)]),'街坊图',(W.knowsNeighbors()?b('neighbors','找熟人','', 'aria-haspopup="dialog"'):b('mapSun',W.cityHour(r)==='morning'?'看晚霞':'看清晨'))+b('room','回阁楼')+b('web','回电脑')),
  spots:()=>marks.slice(1).map((at,i)=>({id:'d'+(i+1),at,remote:true,main:i+1===latest,label:W.areas[i+1],act:()=>district(i+1)})),
  story:townPage,ready:populate
 };
})();
