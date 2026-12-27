// 逛街用的相片借用人到现场会见到的画面。纯网页的小图只印物件，不提前发信或取纪念品。
(()=>{
 'use strict';
 const W=window.QCWorld;
 const welcome=['skf','jzi','jug','smm','rly','bkp','eht','pul','wve','lgn','egr','kal','mdr','mtg','elp','glw','ses','wnd','ped','rfl','arc','pxd','pcd'];
 const styles={all:'随便逛',more:'接着玩',game:'玩游戏',look:'解个谜',make:'动手做',show:'看场戏',visit:'访街坊'};
 const groups=Object.keys(styles);
 function sort(rows){
  const lead=welcome.map(key=>rows.find(m=>m.key===key)).filter(Boolean);
  const queues=[[],[],[]];
  for(const item of rows){
   if(welcome.includes(item.key))continue;
   queues[W.houses[item.key]?0:W.workshops.has(item.key)?1:2].push(item)
  }
  // 同一组尽量有现场、实物、网页各一张。换完整本前每条街坊故事都露一次脸。
  while(lead.length<rows.length)for(const q of queues)if(q.length)lead.push(q.shift());
  return lead
 }
 function pile(rows,v){
  const rest=rows.filter(r=>r.more).sort((a,b)=>a.seq-b.seq);
  const options=groups.filter(k=>k==='all'||(k==='more'?rest.length:rows.some(r=>r.kind===k)));
  const type=options.includes(v.atlasBag)?v.atlasBag:'all';
  let cards=type==='more'?rest:sort(type==='all'?rows:rows.filter(r=>r.kind===type));
  const hints=new Map();
  if(type==='all'){
   // 从街上带回一个地名，给上次动过手的故事留一格。没有进度时从完整相册顺次补齐。
   const recent=rest[0];
   const street=W.streets[v.fromScene]?.area||W.streets[S.river?.scene]?.area||
    rows.find(r=>r.key===S.river?.flags.visit)?.area||recent?.area||cards[0]?.area;
   const local=cards.find(r=>r.area===street&&r!==recent&&r.new)||cards.find(r=>r.area===street&&r!==recent);
   const first=[local,recent].filter(Boolean);
   const pick=cards.find(r=>r.new&&!first.includes(r)&&r.area!==street&&(!recent||r.kind!==recent.kind))||
    cards.find(r=>r.new&&!first.includes(r));
   if(local)hints.set(local,Q.streetNames[local.area]);
   if(recent)hints.set(recent,'接着玩');
   if(pick&&recent){first.push(pick);hints.set(pick,'随便逛')}
   cards=[...first,...cards.filter(r=>!first.includes(r))]
  }
  const at=Number.isSafeInteger(v.atlasDeal)&&v.atlasDeal>=0?v.atlasDeal%cards.length:0;
  return {cards,at,type,options,hints}
 }
 function tickets({cards,at,type,hints}){
  return Array.from({length:Math.min(3,cards.length)},(_,i)=>{
   const t=cards[(at+i)%cards.length];
   const resume=(type==='more'||hints.get(t)==='接着玩')&&t.last;
   const scene=!resume&&!W.classic()&&W.houses[t.key];
   const action=resume?'data-act="atlasResume" data-val="'+t.key+'"':scene?'data-w="visit:'+t.key+'"':
    !W.classic()&&W.workshops.has(t.key)?'data-w="work:'+t.key+'"':'data-go="'+esc(t.play)+'"';
   const place=scene?W.streets[scene].title:t.title;
   const where=scene?W.travelLabel(scene,place):place;
   const dated=where!==place;
   const done=!t.remaining.length,caption=dated?where:resume?'接着玩':hints.get(t)||where;
   const label=resume?'接着玩，'+t.title:(done?'已收齐回信，':'')+t.verb+'，'+where;
   return `<button type="button" class="at-trip" data-trip="${t.key}" ${action} aria-label="${esc(label)}">
    <canvas width="240" height="135" aria-hidden="true"></canvas>
    <span><b>${done?'✓ ':''}${esc(resume?t.title:t.verb)} ↗</b><small${dated?' class="at-period"':''}>${esc(caption)}</small></span></button>`
  }).join('')
 }
 W.tripMenu=(rows,v)=>{
  const {type,options,cards}=pile(rows,v);
  const choices=options.map(k=>`<option value="${k}"${type===k?' selected':''}>${styles[k]}</option>`);
  return `<div class="at-deck"><select id="at-bag" aria-label="按玩法挑相片">${choices.join('')}</select>`+
   b('atlasDeal','换三张','','at-lucky',cards.length<=3?'hidden':'')+'</div>'
 };
 W.offerTrips=(rows,v)=>{
  if(S.guest||rows.length<3)return '';
  return `<nav class="at-rides" aria-live="polite" aria-label="点相片就能去">${tickets(pile(rows,v))}</nav>`
 };
 W.dealTrips=(kind)=>{
  const strip=paper.querySelector('.at-rides');
  if(!strip||S.guest||here().id!=='atlas')return;
  const rows=Q.atlasEntries(),v=here();
  if(rows.length<3)return;
  const bag=pile(rows,v);
  if(kind&&bag.options.includes(kind)){
   v.atlasBag=kind;v.atlasDeal=0
  }else v.atlasDeal=(bag.at+3)%bag.cards.length;
  const current=pile(rows,v);
  strip.innerHTML=tickets(current);
  paper.querySelector('[data-act=atlasDeal]').hidden=current.cards.length<=3;
  drawStrip(strip,rows);persist(false)
 };

 let viewer;
 W.leaveTrips=()=>{viewer?.disconnect();viewer=null};
 W.showTrips=el=>{
  const atlas=el.querySelector('.at-page');
  if(!atlas||S.guest)return;
  W.leaveTrips();
  const rows=Q.atlasEntries(),strip=atlas.querySelector('.at-rides');
  if(strip){
   drawStrip(strip,rows);
   const select=atlas.querySelector('#at-bag');
   if(select)select.onchange=()=>W.dealTrips(select.value)
  }
  // 只在列表快滚到眼前时拍小样。同一条街拍一次就够，不保留整幅大画布。
  const index=new Map(rows.map(x=>[x.key,x])),cache=new Map();
  const io=viewer=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(batch=>{
   if(viewer!==io)return;
   for(const entry of batch){
    if(!entry.isIntersecting)continue;
    const block=entry.target,item=index.get(block.closest('[data-stop]')?.dataset.stop);
    io.unobserve(block);
    if(!item||!block.isConnected)continue;
    const k=item.echo?item.key:W.houses[item.key]||item.key,mini=W.paperCanvas(112,63);
    if(cache.has(k))mini.getContext('2d').drawImage(cache.get(k),0,0);
    else{snapshot(mini,item,rows);cache.set(k,mini)}
    mini.setAttribute('aria-hidden','true');
    block.replaceChildren(mini)
   }
  },{root:paper,rootMargin:'180px'});
  for(const box of atlas.querySelectorAll('.at-icon')){
   if(io)io.observe(box);
   else{
    const item=index.get(box.closest('[data-stop]')?.dataset.stop);
    if(item){const c=W.paperCanvas(112,63);snapshot(c,item,rows);box.append(c)}
   }
  }
 };
 function drawStrip(el,rows){
  for(const btn of el.querySelectorAll('[data-trip]')){
   const row=rows.find(m=>m.key===btn.dataset.trip);
   if(row)snapshot(btn.querySelector('canvas'),row,rows)
  }
 }
 W.tripPicture=(row,rows)=>{
  const c=W.paperCanvas(240,135);
  c.setAttribute('aria-hidden','true');
  snapshot(c,row,rows);
  return c
 };
 function snapshot(canvas,row,rows){
  const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
  const work=Q.completedWork?.(row);
  const src=work||W.sample(row,rows,true)||webStamp(row);
  c.imageSmoothingEnabled=false;
  const scale=work?Math.min(w/src.width,h/src.height):Math.max(w/src.width,h/src.height);
  if(work){
   c.fillStyle='#312644';c.fillRect(0,0,w,h);
   canvas.dataset.original=row.key
  }
  const dw=Math.round(src.width*scale),dh=Math.round(src.height*scale);
  c.drawImage(src,Math.round((w-dw)/2),Math.round((h-dh)/2),dw,dh)
 }
 // 旧网页印在同一批便携显示器上。屏幕里的剪影各归自己的故事。
 function webStamp(row){
  const a=W.paperCanvas(112,63),{r,p,line,oval,poly,panel,grad,glow,rand,pick}=W.ink(a.getContext('2d'),row.area);
  const night='#1d2045',sky='#519cc0',mint='#73edce',lemon='#ffdd72',white='#fff6cb',ice='#c3effa',
        red='#ed5361',pink='#ff97a6',rose='#b34465',green='#259876',plum='#62467c',key=row.key;
  const colors=[plum,'#305f8f','#8e414f','#4254a6','#1d6488','#543783','#337577','#aa574d','#54516f'];
  const ground=colors[row.area];
  r(0,0,112,63,grad(0,63,ground,night,'#453150'));
  for(let j=0;j<38;j++)r(rand(110),rand(60),1+rand(6),1,pick([pink,ice,lemon])+'80');
  r(0,50,112,13,'#291835');r(0,51,112,1,rose);
  panel(13,1,86,59,'#dcc1a1',white,'#754a5d');
  panel(17,4,78,48,night,plum,white);r(20,7,72,42,grad(7,42,ground,night));
  for(let x=21;x<40;x+=3)r(x,54,1,3,plum);
  r(79,54,5,2,row.echo?lemon:mint);r(88,53,4,3,plum);
  glow(57,27,33,ice+'29');
  function fish(x,y,col){
   oval(x,y,11,7,col);poly(col,x+7,y,x+16,y-7,x+16,y+7);
   r(x-6,y-3,4,4,night);p(x-5,y-2,white);r(x,y+1,6,2,white)
  }
  function note(x,y,col){
   oval(x,y,5,3,col);r(x+3,y-17,3,17,col);r(x+3,y-17,8,3,col);r(x+10,y-15,2,5,col)
  }
  function cat(x,y,col){
   poly(col,x-11,y,x-12,y-11,x-2,y-5,x+4,y-5,x+12,y-11,x+11,y+6,x-11,y+6);
   oval(x,y+2,12,8,col);
   for(const dx of [-6,4])r(x+dx,y,3,4,night);
   r(x-1,y+4,3,2,red)
  }
  function pencil(x,y){
   line(x,y,x+16,y-15,night,7);line(x+1,y+1,x+16,y-14,lemon,5);
   line(x+1,y+1,x+16,y-14,white,2);line(x+14,y-12,x+16,y-14,red,5);
   r(x-1,y+5,3,3,night)
  }
  switch(key){
   case 'typ':
    r(20,40,72,2,mint);
    for(let x=22;x<90;x+=9)r(x,44,5,1,white);
    for(let j=0;j<3;j++)r(26-j*2,25+j*6,12,2,ice);
    r(47,19,24,12,red);r(49,21,8,8,ice);r(60,21,9,8,ice);
    r(39,28,41,10,red);r(74,30,6,4,lemon);
    for(const x of [47,70]){oval(x,36,5,5,night);oval(x,36,2,2,white)}break;
   case 'fin':
   case 'lft':
   case 'drf':
    for(let i=0;i<10;i++)oval(23+rand(62),11+rand(33),1,1,sky);
    if(key==='fin'){
     r(29,12,47,4,ice);r(72,12,5,33,ice);r(29,43,48,2,sky);fish(50,30,lemon)
    }else if(key==='lft'){
     oval(75,18,7,7,lemon);r(20,35,72,1,ice);fish(42,19,mint);fish(63,39,pink)
    }else{
     panel(46,23,33,22,white,ice,rose);line(47,24,61,36,red,2);line(61,36,76,24,red,2);fish(40,19,red)
    }break;
   case 'sgn':
    for(let i=0;i<2;i++){
     const x=44+i*23,y=23+i*8;
     oval(x,y,15,10,i?pink:lemon);oval(x,y,10,5,night)
    }
    r(48,25,16,5,white);break;
   case 'wani':
    oval(48,28,17,17,night);oval(48,28,13,13,rose);oval(48,28,11,11,night);
    oval(48,28,6,6,lemon);oval(48,28,2,2,night);note(68,30,mint);break;
   case 'juk':
    panel(30,13,52,31,pink,ice,rose);panel(35,18,42,15,night,red,plum);
    for(let x of [43,68]){oval(x,25,5,5,white);oval(x,25,2,2,ground)}
    r(41,37,30,4,rose);r(51,20,10,3,lemon);break;
   case 'vot':
    panel(39,18,43,25,mint,white,green);line(53,18,28,9,white,2);
    oval(52,30,9,9,night);oval(52,30,5,5,sky);
    r(64,23,14,5,night);r(72,22,1,7,red);oval(70,34,4,4,plum);break;
   case 'race':
   case 'reu':
   case 'ime':
   case 'inkb':
    panel(39,10,35,37,white,ice,lemon);
    for(let y=16;y<=39;y+=5)r(43,y,y%2?21:26,2,y===16?red:sky);
    if(key==='race'){oval(52,26,9,8,red);oval(52,26,7,6,white);r(46,25,12,2,ground);pencil(62,27)}
    if(key==='reu'){panel(51,17,15,16,pink,ice,red);oval(58,22,3,3,night);r(54,27,9,4,night);r(33,21,10,3,mint)}
    if(key==='ime')for(let x=27;x<84;x+=10)panel(x,32,10,11,x===47?lemon:ice,white,sky);
    if(key==='inkb'){panel(27,16,23,30,pink,white,rose);for(let y=20;y<41;y+=5)r(47,y,5,2,night);pencil(57,33)}break;
   case 'cht':
    panel(29,12,36,18,mint,white,green);poly(mint,36,26,44,28,36,35);
    for(let x=36;x<61;x+=8)r(x,20,4,3,night);
    panel(51,25,33,16,white,white,rose);poly(white,69,39,76,39,76,46);r(58,31,17,2,rose);break;
   case 'pxd':
   case 'dlx':
   case 'rbl':
    if(key==='pxd'){
     for(let x=24;x<85;x+=5)r(x,10,1,36,sky);
     for(let y=10;y<46;y+=5)r(24,y,61,1,sky);
     cat(48,25,lemon);pencil(62,31)
    }else if(key==='dlx'){
     panel(39,10,35,36,pink,white,rose);cat(56,25,ice);r(49,35,15,3,red)
    }else{
     oval(55,27,27,16,lemon);oval(55,27,24,13,night);cat(55,27,mint);r(77,23,8,4,pink)
    }break;
   case 'brf':
    oval(56,35,24,10,red);oval(56,33,24,9,lemon);
    for(let x of [42,55,68]){
     oval(x,27,9,8,white);r(x-3,18,6,3,lemon);line(x,15,x+2,10,white)
    }break;
   case 'nph':
    for(let i=0;i<8;i++)panel(37+i%3*13,9+Math.floor(i/3)*13,13,13,[red,mint,ice,lemon][i%4],white,night);
    break;
   case 'cmb':
    for(let i=0;i<7;i++)r(25+rand(44),9+rand(10),8+rand(14),2,pick([mint,white,pink]));
    r(22,40,67,2,lemon);
    for(let x of [24,45,66]){panel(x,23,21,15,ice,mint,red);r(x+4,26,12,6,night);r(x+7,37,7,3,sky)}
    break;
   case 'srf':
    for(let x=23;x<90;x+=8)r(x,x%3+38,6,2,mint);
    poly(white,29,25,84,25,71,38,42,38);poly(lemon,34,25,55,10,73,25);poly(pink,29,25,55,34,84,25);
    break;
   case 'flr':
    r(38,36,35,5,red);panel(36,15,40,17,pink,white,red);panel(30,26,52,11,red,pink,rose);
    for(let x of [31,75])panel(x,22,7,19,lemon,white,red);
    r(53,26,3,10,pink);break;
   default:
    for(let t=0;t<5;t++){
     const x=29+13*t,y=t%2?18:31;
     glow(x,y,14,pink+'b0');r(x-5,y-1,11,3,lemon);r(x-1,y-7,3,15,white)
    }
  }
  for(let y=8;y<48;y+=3)r(20,y,72,1,'#171d4038');
  return a
 }
})();
