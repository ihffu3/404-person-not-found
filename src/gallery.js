// 小港图床的冲印夹。只取公开、固定的旧图，不取玩家的作品或通关图。
(()=>{
 'use strict';
 const groups=['全部','街口','江岸','窗前','夜场'];
 const album=[
  ['ltnMarket','庙会试灯','弯月下面，三顶彩棚刚挂上灯笼。',50],
  ['pawLane','北门口','理发店外的邮筒和窗台，街边亮着一排小灯。',34],
  ['busGlass','十六路早班','从车里看出去，河沿的房子落进彩色窗格。',45],
  ['arcPhoto','雨棚里的高分榜','老电脑旁的小黑板，窗外撑着橘红的伞。',50],
  ['trnWindow','过桥以前','从火车窗里望见青山、江水和砖窑。',57],
  ['wthGauge','第二场雨','桥头亮着黄灯，两条小船冒着雨过江。',35],
  ['vcrPrint','灯塔收工前','斜阳里一条小船驶过红白条纹的灯塔。',69],
  ['btlFloatPic','纸上浮灯','两面红旗垂下的细线上留着一颗白点。',50],
  ['slvPrint','晾衣绳上的太阳','阳台的小秤上挂着秤砣，衣裳晾在夕阳里。',59],
  ['wthFeet','白墙外的脚印','亮着灯的房子，杉树和一串雪地脚印。',51],
  ['umbCut','伞上的小窗','大雨里一把红伞，伞面有一小块透亮的蓝。',45],
  ['clkGlass','月亮值夜班','黄闹钟停在桌沿，窗外月牙刚升起来。',19],
  ['oacKnot','桥上有月亮','观众仰头看露天银幕上的桥和水。',56],
  ['choBand','桥头排练','夕阳落到楼后，三辆自行车靠在桥边。',50],
  ['rhsBoard','纸板小剧场','红幕拉开，公共汽车开到水塔旁。',48],
  ['rskFloor','十秒钟的光','月牙下的旱冰场留下两圈金白色的光。',67]
 ].map(([id,name,alt,x],i)=>({id,name,alt,x,group:1+Math.floor(i/4)}));
 // 两张原楼插图沿用旧帖本身的画布。只从录像印样裁去冰箱贴的外框。
 const stills={
  trnWindow:()=>Q.coverCanvas('data-trn-time="6" data-side="0"',320,144),
  choBand:()=>Q.coverCanvas('data-cho-scene="choBand"',324,123)
 };
 const cache=new Map();
 function available(item){
  const row=Q.pages[item.id];
  return row?.visibility==='public'&&pageAllowed(row)&&typeof (stills[item.id]||Q.covers[item.id])==='function'
 }
 function prepare(items){
  const need=items.filter(t=>!cache.has(t.id));
  if(!need.length)return;
  const holder=document.createElement('div');
  holder.innerHTML=need.map(({id})=>'<div>'+(stills[id]||Q.covers[id])()+'</div>').join('');
  // 与图床目录共用原绘图钩子，画好就取出像素，不挂到正在浏览的页面。
  for(const mod of Q.modules)if(mod!==plugin)mod.hydrate?.(holder);
  need.forEach(({id},i)=>{
   let c=holder.children[i].querySelector('canvas');
   if(!c)return;
   if(id==='vcrPrint'){
    const g=art(null,222,142);g.ctx.drawImage(c,-23,-10);c=g.c
   }
   c.remove();cache.set(id,c)
  })
 }
 function copy(target,id){
  const c=cache.get(id);
  if(c)art(target,c.width,c.height).ctx.drawImage(c,0,0)
 }
 function wall(){
  const c=$('sky');
  // 设置也能换壁纸。若玩家正好在看这叠图，同步桌面标记。
  if(here().id==='gallery'&&paper.querySelector('.gal')){
   const current=view(here()).current;
   const footer=paper.querySelector('.gal-tools');
   if(footer)footer.innerHTML=status(current);
   for(const t of paper.querySelectorAll('.gal-slide')){
    const item=album.find(scene=>scene.id===t.dataset.val);
    if(item&&(!!t.querySelector('em')!==(item===current))){
     t.outerHTML=card(item,current);
     copy(paper.querySelector('.gal-slide[data-val="'+item.id+'"] canvas'),item.id)
    }
   }
  }
  delete c.dataset.galWall;c.style.removeProperty('--gal-focus');
  if(S.wall!=='gal')return;
  const saved=S.tasks.gal,item=album.find(t=>t.id===saved?.id&&available(t));
  if(!item)return;
  prepare([item]);if(!cache.has(item.id))return;
  copy(c,item.id);
  c.dataset.galWall=item.id;
  c.style.setProperty('--gal-focus',position(saved.focus,item.x)+'%');
  $('twinkle').replaceChildren()
 }
 const position=(n,fallback)=>Number.isInteger(n)&&n>=0&&n<=100?n:fallback;
 const pad=n=>String(n).padStart(2,'0');
 function view(v){
  const data=v[S.guest?'galGuest':'galDesk']||{};
  const group=Number.isInteger(data.group)&&groups[data.group]?data.group:0;
  const list=album.filter(t=>(!group||t.group===group)&&available(t));
  const item=list.find(t=>t.id===data.id);
  const saved=!S.guest&&S.wall==='gal'&&S.tasks.gal;
  const current=saved&&album.find(t=>t.id===saved.id&&available(t));
  const focus=item?position(data.focus,current===item?position(saved.focus,item.x):item.x):50;
  return {group,list,item,current,focus}
 }
 function heading(title,other){
  return '<header class="gal-head"><h1><span aria-hidden="true"></span>'+title+'</h1>'+other+'</header>'
 }
 function status(current){
  if(S.guest)return '<small>游客可翻看大图和原帖。回校对席后可设壁纸。</small>';
  const text=current?b('galCurrent','桌面上的图 · '+current.name,'','jump'):S.wall==='sky'?'<small>当前桌面 · 夏末机房</small>':'';
  return text+b('galReset','换回夏末机房','','tool',S.wall==='sky'?'disabled':'')
 }
 function card(t,current){
  const row=Q.pages[t.id];
  return '<button type="button" class="gal-slide" data-act="galPick" data-val="'+t.id+'" aria-label="预览'+t.name+'，'+esc(row.author)+'，'+row.at.slice(0,4)+'年。'+t.alt+(current===t?'当前桌面':'')+'">'+
   '<canvas aria-hidden="true" data-gal-image="'+t.id+'" style="--gal-focus:'+t.x+'%"></canvas>'+
   '<span><b>'+t.name+'</b><time>'+row.at.slice(0,4)+'</time></span>'+
   (current===t?'<em>桌面</em>':'')+'</button>'
 }
 function indexPage({list,group,current}){
  return heading('小港壁纸库','<small>点小图看大图 · '+list.length+' 张</small>')+
   '<nav class="gal-tabs" aria-label="按景色挑选">'+groups.map((s,i)=>b('galGroup',s,i,'tool','aria-pressed="'+(i===group)+'"')).join('')+'</nav>'+
   '<div class="gal-prints">'+list.map(t=>card(t,current)).join('')+'</div>'+
   '<footer class="gal-tools">'+status(current)+'</footer>'
 }
 function preview({item:t,list,current,focus}){
  const row=Q.pages[t.id];
  return heading(t.name,'<div class="gal-count">'+pad(list.indexOf(t)+1)+' / '+pad(list.length)+'</div>'+b('galIndex','回缩略图'))+
   '<div class="gal-board"><div class="gal-mat"><div class="gal-print" title="点图或拖动白框取景">'+
   '<canvas data-gal-image="'+t.id+'" role="img" aria-label="'+esc(t.alt)+'"></canvas><i class="gal-frame" aria-hidden="true"></i></div></div>'+
   '<div class="gal-side"><div class="gal-turn">'+b('galPrev','‹ 上张')+b('galNext','下张 ›')+'</div>'+
   '<div class="gal-guide"><label><span>白框内铺满桌面</span><input class="gal-adjust" type="range" min="0" max="100" value="'+focus+'" aria-label="移动桌面取景框"></label>'+
   '<div><span class="gal-from">左</span>'+b('galCenter','居中','','jump')+'<span class="gal-to">右</span></div></div>'+
   (S.guest?'':b('galSet','设为壁纸',t.id,'primary'))+
   '<small>'+Q.inputHint('轻点取景，或拖动白框。','点图取景 · ← → 翻页\nEsc 回缩略图')+'</small></div></div>'+
   '<div class="gal-credit"><strong>'+esc(row.author)+'</strong><time>'+row.at.slice(0,10)+'</time>'+a(t.id,'回原帖 · '+row.title)+'</div>'+
   '<footer class="gal-tools">'+status(current)+'</footer>'
 }
 Q.gallery=v=>{
  const model=view(v);
  if(!model.list.length)return '<p>这叠底片暂时没找到。</p>';
  return '<section class="gal" aria-label="小港图床壁纸库">'+(model.item?preview(model):indexPage(model))+'</section>'
 };
 function draft(){
  const key=S.guest?'galGuest':'galDesk',v=here();
  if(!v[key]||typeof v[key]!=='object'||Array.isArray(v[key]))v[key]={};
  return v[key]
 }
 function crop(el){
  const c=el.querySelector('.gal-print canvas');
  if(!c)return;
  const frame=el.querySelector('.gal-frame'),bar=el.querySelector('.gal-adjust');
  const ratio=innerWidth/Math.max(1,innerHeight)/(c.width/c.height);
  const w=Math.min(1,ratio)*100,h=Math.min(1,1/ratio)*100;
  frame.style.width=w+'%';frame.style.height=h+'%';
  frame.style.left=(100-w)*bar.value/100+'%';frame.style.top=(100-h)*bar.value/100+'%';
  el.querySelector('.gal-from').textContent=ratio>1?'上':'左';
  el.querySelector('.gal-to').textContent=ratio>1?'下':'右';
  c.parentElement.classList.toggle('gal-tall',ratio>1);
  bar.setAttribute('aria-valuetext',(ratio>1?'从上到下':'从左到右')+' '+bar.value+'%')
 }
 function attach(el){
  const root=el.querySelector('.gal');if(!root)return;
  const canvases=[...root.querySelectorAll('canvas[data-gal-image]')];
  const shown=new Set(canvases.map(c=>c.dataset.galImage));
  prepare(album.filter(t=>shown.has(t.id)&&available(t)));
  for(const c of canvases)copy(c,c.dataset.galImage);
  const bar=root.querySelector('.gal-adjust');
  if(bar){
   const c=canvases[0];
   c.parentElement.style.setProperty('--gal-ratio',c.width/c.height);
   crop(root);
   bar.oninput=()=>{draft().focus=+bar.value;crop(root)};
   bar.onchange=()=>persist();
   // 画面只能沿有余量的轴移动。触屏保留另一轴，仍然能滚页面。
   const print=c.parentElement,frame=print.querySelector('.gal-frame');
   let drag=null;
   Q.dragSurface(print);
   print.onpointerdown=e=>{
    if(e.button!==0||!e.isPrimary)return;
    const vertical=print.classList.contains('gal-tall');
    const axis=vertical?'clientY':'clientX',length=vertical?'height':'width',origin=vertical?'top':'left';
    const box=c.getBoundingClientRect(),size=frame.getBoundingClientRect()[length];
    const room=box[length]-size;
    if(room<1)return;
    const center=Math.max(0,Math.min(100,(e[axis]-box[origin]-size/2)/room*100));
    drag={axis,room,start:e[axis],prior:+bar.value,center,id:e.pointerId,moved:false};
    print.setPointerCapture(e.pointerId)
   };
   print.onpointermove=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e[drag.axis]-drag.start;
    if(!drag.moved&&Math.abs(dx)<3)return;
    drag.moved=true;bar.value=String(Math.round(drag.prior+dx*100/drag.room));bar.oninput()
   };
   print.onpointerup=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    if(!drag.moved){bar.value=String(Math.round(drag.center));bar.oninput()}
    drag=null;persist()
   };
   print.onpointercancel=()=>{if(drag){bar.value=String(drag.prior);bar.oninput();drag=null}}
  }
  root.onkeydown=e=>{
   if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
   const left=e.key==='ArrowLeft',right=e.key==='ArrowRight';
   if(bar){
    if(e.target===bar&&e.key!=='Escape')return;
    const key=left?'galPrev':right?'galNext':e.key==='Escape'?'galIndex':'';
    if(key){e.preventDefault();root.querySelector('[data-act='+key+']').click()}
   }else if(e.target.dataset.act==='galPick'&&(left||right)){
    const buttons=[...root.querySelectorAll('[data-act=galPick]')];
    e.preventDefault();buttons[(buttons.indexOf(e.target)+(left?-1:1)+buttons.length)%buttons.length].focus()
   }
  }
 }
 window.addEventListener('resize',()=>{
  const root=document.querySelector('.gal');if(root)crop(root)
 });
 function draw(key,val,top){
  const root=paper.querySelector('.gal');
  root.outerHTML=Q.gallery(here());attach(paper);
  const next=paper.querySelector('.gal');
  const control=[...next.querySelectorAll('button:not(:disabled)')].find(t=>t.dataset.act===key&&(val===undefined||t.dataset.val===String(val)))||next.querySelector('button');
  if(Number.isFinite(top))paper.scrollTop=top;
  else if(top===true)paper.scrollTop+=next.getBoundingClientRect().top-paper.getBoundingClientRect().top-4;
  control?.focus({preventScroll:true});
  if(control){
   const box=control.getBoundingClientRect(),pane=paper.getBoundingClientRect();
   if(box.bottom>pane.bottom||box.top<pane.top)control.scrollIntoView({block:'nearest'})
  }
  persist()
 }
 function action(key,val,button){
  if(!key.startsWith('gal')||here().id!=='gallery'||!button?.closest('.gal'))return false;
  const {group,list,item,current,focus}=view(here()),d=draft();
  switch(key){
   case 'galGroup':
    if(!groups[+val])break;
    d.group=+val;delete d.id;delete d.focus;
    draw(key,val,true);break;
   case 'galPick':case 'galCurrent':{
    const t=key==='galPick'?list.find(t=>t.id===val):current;
    if(!t)break;
    if(!item)d.top=paper.scrollTop;
    if(!list.includes(t))d.group=0;
    d.id=t.id;delete d.focus;draw('galNext',undefined,true);break
   }
   case 'galIndex':
    if(!item)break;
    delete d.id;delete d.focus;draw('galPick',item.id,d.top);break;
   case 'galPrev':case 'galNext':
    if(!item)break;
    d.id=list[(list.indexOf(item)+(key==='galPrev'?-1:1)+list.length)%list.length].id;
    delete d.focus;draw(key,undefined,true);break;
   case 'galCenter':{
    const bar=paper.querySelector('.gal-adjust');
    if(bar){bar.value='50';bar.oninput();persist()}break
   }
   case 'galSet':
    if(S.guest||!item||val!==item.id)break;
    S.tasks.gal={id:item.id,focus};S.wall='gal';wallpaper();
    draw(key);notify('已铺上「'+item.name+'」。最小化浏览器就能看见。');break;
   case 'galReset':
    if(S.guest)break;
    S.wall='sky';wallpaper();
    draw(item?'galSet':'galGroup',item?undefined:group);notify('换回了夏末机房。');break;
   default:return false
  }
  return true
 }
 const plugin={hydrate:attach,action,wall};
 Q.modules.push(plugin)
})();
