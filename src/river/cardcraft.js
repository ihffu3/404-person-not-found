'use strict';
// 136 × 144 的左片，每个像素占四位。存档只含本机笔迹，右岸一律取自街坊原画。
(()=>{
 const W=QCWorld,P=Q.cards,{button:key,main}=W;
 const L=136,F=144,A=L*F;
 const palette=['','#37244f','#68569a','#bf6a91','#fb5c5f','#ffa95a','#ffe98e','#fffce6','#8de8c7','#3ca69e','#3a629f','#7a493c'];
 const colors=['橡皮','墨紫','蓝莓','豆沙','朱红','柑橘','鹅黄','云白','薄荷','松绿','江蓝','棕色'];
 const tools=['star','bird','lamp'];
 const stamps=[
  ['...*...','...*...','..***..','*******','..***..','...*...','...*...'],
  ['***.....***','...**.**...','.....*.....'],
  ['..***..','...*...','.*****.','*******','*******','*******','.*****.','...*...','...*...']
 ];
 W.inkReady=()=>!W.classic()&&!S.guest&&!practice;
 function decode(s){
  const a=new Uint8Array(A);
  if(!s||s.length!==A*2/3)return a;
  const bytes=atob(s);
  for(let i=0;i<bytes.length;i++){const n=bytes.charCodeAt(i);a[2*i]=n>>4;a[2*i+1]=n&15}
  return a
 }
 function encode(a){
  if(!a.some(Boolean))return '';
  const raw=new Uint8Array(A/2);
  for(let i=0;i<raw.length;i++)raw[i]=a[i*2]<<4|a[2*i+1];
  return btoa(String.fromCharCode(...raw))
 }
 function putInk(c,dots){
  let last=-1;
  for(let i=0;i<dots.length;i++){
   const n=dots[i];if(n===0||!palette[n])continue;
   if(last!==n)c.fillStyle=palette[last=n];
   c.fillRect(i%L,Math.floor(i/L),1,1)
  }
 }
 W.markBank=(ctx,piece)=>{
  if(!piece||S.guest)return;
  if(piece.empty){const pair=P.layers({...piece,to:-1});ctx.drawImage(pair.sky,0,0,L,F,0,0,L,F)}
  if(piece.ink)putInk(ctx,decode(piece.ink))
 };
 const board=()=>here().id==='pcdPost'&&W.inkReady();
 // 同一帧里量取收窗后的桌面，再还原原窗口。预览不写壁纸、站内记录或回片。
 function measureWall(view){
  const sky=$('sky'),win=$('main'),prior=sky.dataset.pcdWall,hidden=win.hidden;
  try{
   sky.dataset.pcdWall=view;win.hidden=true;
   const r=sky.getBoundingClientRect(),fit=getComputedStyle(sky).objectFit==='contain';
   const w=fit?Math.min(r.width,r.height*2*L/F):r.width,h=fit?w*F/(2*L):r.height;
   const items=[...$('shortcuts').querySelectorAll('button')].map(el=>({
    rect:el.getBoundingClientRect(),icon:el.querySelector('canvas'),label:el.textContent.trim()
   })).filter(el=>el.rect.width);
   return {x:r.x+(r.width-w)/2,y:r.bottom-h,w,h,items,
     memo:$('memo').getBoundingClientRect(),bar:$('tray').getBoundingClientRect()}
  }finally{
   win.hidden=hidden;
   if(prior===undefined)delete sky.dataset.pcdWall;else sky.dataset.pcdWall=prior
  }
 }
 function tryWall(a,view){
  const wall=$('rvWallProof'),mask=$('rvCoverMask');
  const {x,y,w,h,items,memo,bar}=measureWall(view);
  wall.width=innerWidth;wall.height=innerHeight;wall.dataset.icons=items.length;
  const g=wall.getContext('2d'),m=mask.getContext('2d');
  g.imageSmoothingEnabled=false;
  g.fillStyle=['#252257','#263c72','#130f38'][view];g.fillRect(0,0,wall.width,wall.height);
  g.drawImage(P.landscape(view,-1),x,y,w,h);
  g.drawImage(a,x,y,w/2,h);
  m.clearRect(0,0,L,F);
  let covered=false;
  const block=rect=>{
   if(!rect.width||!rect.height||rect.left>=x+w/2||rect.right<=x||rect.top>=y+h||rect.bottom<=y)return;
   covered=true;
   const i=(rect.left-x)*2*L/w,j=(rect.top-y)*F/h,dx=rect.width*2*L/w,dy=rect.height*F/h;
   m.fillStyle='#211f5099';m.fillRect(i,j,dx,dy);
   m.strokeStyle='#ffdf8d';m.setLineDash([2,2]);m.strokeRect(i,j,dx,dy)
  };
  g.textAlign='center';g.textBaseline='middle';g.lineWidth=4;
  for(const {rect:r,icon,label} of items){
   block(r);
   const size=Math.min(r.width*.74,r.height*.68),cx=r.left+r.width/2,cy=r.bottom-r.height*.15;
   if(icon)g.drawImage(icon,cx-size/2,r.y,size,size);
   g.font='bold '+Math.max(10,Math.min(16,r.height/5))+'px "Microsoft YaHei",sans-serif';
   g.strokeStyle='#151b49';g.strokeText(label,cx,cy,r.width);
   g.fillStyle='#fff';g.fillText(label,cx,cy,r.width)
  }
  if(memo.width){
   block(memo);
   const pad=memo.width*.12;
   g.fillStyle='#39244255';g.fillRect(memo.x+4,memo.y+4,memo.width,memo.height);
   g.fillStyle='#ffe99a';g.fillRect(memo.x,memo.y,memo.width,memo.height);
   g.fillStyle='#ecb465';g.fillRect(memo.x,memo.y,memo.width,9);
   g.font='bold '+Math.min(24,memo.width*.13)+'px "Microsoft YaHei",sans-serif';
   g.fillStyle='#684536';g.fillText('任务本',memo.x+memo.width/2,memo.y+pad+10);
   g.fillStyle='#c39961';
   for(let i=memo.y+pad+42;i<memo.bottom-10;i+=26)g.fillRect(memo.x+pad,i,memo.width-2*pad,2)
  }
  block(bar);g.fillStyle='#bcb9f0';g.fillRect(bar.x,bar.y,bar.width,bar.height);
  g.fillStyle='#665788';g.fillRect(bar.x,bar.y,bar.width,3);
  ins.querySelector('[data-w=wallGuide]').hidden=!covered;
  ins.querySelector('.rvWallSheet p').textContent=covered?'试铺　·　右岸留给回片':'左岸没有遮挡　·　右岸留给回片'
 }
 window.addEventListener('resize',()=>{
  const canvas=$('rvInk');
  if(canvas&&dlg.open&&(!$('rvCoverMask').hidden||!$('rvWallProof').parentElement.hidden))canvas.preview?.()
 });
 function workspace(){
  if(!board())return;
  const s=P.data(),pens=palette.map((p,i)=>key('pen:'+i,i?'':'擦','inkWell',`title="${colors[i]}" aria-label="${colors[i]}" style="--ink:${p||'#f9f3db'}"`)).join('');
  const brushes=['针尖','彩铅','粗笔'].map((v,i)=>key('inkSize:'+[1,2,4][i],v)).join('');
  const motifs=['星光','飞鸟','灯笼'].map((v,i)=>key('inkStamp:'+tools[i],v)).join('');
  modal('蓝筒摊　/　画你的半边江',`<div class="rvPencils">
    <div class="rvPad"><canvas id="rvInk" width="136" height="144" role="application" tabindex="0" aria-label="在左岸作画。方向键移动，空格落笔，按住 Shift 移动加快。Z 撤销。"></canvas><canvas id="rvCoverMask" width="136" height="144" hidden aria-hidden="true"></canvas><i hidden></i></div>
    <section><h2>${P.scenes[s.view]}</h2><div class="rvPenRack">${pens}</div><div class="rvBrushes">${brushes}${motifs}</div>
    <div class="rvBrushes">${key('inkUndo','撤一笔')}${key('blankPad','空出江面')}</div>
    <div class="rvNib" role="status"></div><div class="rvFoot">${key('wallTry','试铺桌面')}${main('dryInk','晾干，收笔')}</div></section>
   </div>
   <section class="rvWallSheet" hidden>
    <canvas id="rvWallProof" role="img" aria-label="左岸画片铺到桌面，标出图标、任务本和任务栏的位置"></canvas>
    <p>试铺　·　右岸留给回片</p>
    <div class="rvFoot">${key('wallReturn','回画板')}${main('wallGuide','标出遮挡再画')}</div>
   </section>`,'rvProofWindow rvInks');
  const a=$('rvInk'),c=a.getContext('2d'),pad=a.parentElement,help=ins.querySelector('.rvNib'),cursor=pad.querySelector('i');
  const history=[],bg=P.layers({...s,to:-1}).sky;
  let n=6,tool='',size=2,active=false,x=66,y=53,dots=decode(s.ink),plain=s.empty;
  function redraw(){
   c.drawImage(plain?bg:P.landscape(s.view,-1),0,0);putInk(c,dots);
   cursor.style.left=(x+.5)/L*100+'%';cursor.style.top=(y+.5)/F*100+'%';
   ins.querySelector('[data-w=inkUndo]').disabled=!history.length
  }
  function controls(){
   ins.querySelectorAll('.rvPenRack button,.rvBrushes button').forEach(el=>{
    const [cmd,val]=el.dataset.w.split(':');
    if(cmd==='inkUndo')return;
    const pressed=cmd==='pen'?+val===n:cmd==='inkSize'?!tool&&+val===size:cmd==='inkStamp'?tool===val:plain;
    el.setAttribute('aria-pressed',pressed);
    if(cmd==='blankPad')el.textContent=plain?'恢复底图':'空出江面'
   });
   help.textContent=colors[n]+'　·　'+(tool?['星光','飞鸟','灯笼'][tools.indexOf(tool)]:size+' 像素')+'　可拖画，或方向键移动、空格落笔。'
  }
  function remember(){
   if(history.length>=36)history.shift();
   history.push([dots.slice(),plain])
  }
  function save(){
   if(!board()||!a.isConnected)return;
   s.flip=false;s.ink=encode(dots);s.empty=plain;S.tasks.pcd=s;persist(false);
   const cover=paper.querySelector('.pcd-art canvas');
   if(cover)cover.getContext('2d').drawImage(a,0,0)
  }
  const point=(x,y)=>{if(x>=0&&x<L&&y>=0&&y<F)dots[y*L+x]=n};
  function mark(x,y){
   if(tool){
    const icon=stamps[tools.indexOf(tool)];
    icon.forEach((r,i)=>Array.from(r).forEach((v,j)=>{if(v==='*')point(x+j-(r.length>>1),y+i-(icon.length>>1))}));return
   }
   for(let u=0;u<size;u++)for(let v=0;v<size;v++)point(x+u-(size>>1),y+v-(size>>1))
  }
  function paint(e,line){
   const r=a.getBoundingClientRect(),i=Math.min(L-1,Math.max(0,Math.floor((e.clientX-r.left)/r.width*L))),j=Math.min(F-1,Math.max(0,Math.floor((e.clientY-r.top)/r.height*F)));
   if(line&&tool)return;
   const steps=line?Math.max(1,Math.abs(i-x),Math.abs(j-y)):1;
   for(let k=1;k<=steps;k++)mark(Math.round(x+(i-x)*k/steps),Math.round(y+(j-y)*k/steps));
   x=i;y=j;redraw()
  }
  Q.dragSurface(a);
  a.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   e.preventDefault();cursor.hidden=true;active=true;
   a.setPointerCapture(e.pointerId);remember();paint(e,false)
  };
  a.onpointermove=e=>{if(active&&e.isPrimary)paint(e,true)};
  a.onlostpointercapture=a.onpointerup=a.onpointercancel=()=>{if(active){active=false;save()}};
  function undo(){
   const last=history.pop();if(!last)return;
   [dots,plain]=last;controls();redraw();save()
  }
  a.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp',' ','Enter','z','Z'].includes(e.key))return;
   e.stopPropagation();e.preventDefault();cursor.hidden=false;
   const dx=e.shiftKey?8:1;
   if(e.key==='z'||e.key==='Z'){undo();return}
   if(e.key===' '||e.key==='Enter'){remember();mark(x,y);save()}
   x=Math.max(0,Math.min(L-1,x+dx*((e.key==='ArrowRight')-(e.key==='ArrowLeft'))));
   y=Math.max(0,Math.min(F-1,y+dx*((e.key==='ArrowDown')-(e.key==='ArrowUp'))));redraw()
  };
  a.onfocus=()=>cursor.hidden=false;
  a.onblur=()=>cursor.hidden=true;
  const studio=pad.parentElement,proof=ins.querySelector('.rvWallSheet'),mask=$('rvCoverMask');
  const trial=ins.querySelector('[data-w=wallTry]');
  a.preview=()=>tryWall(a,s.view);
  function livePaper(guides){
   mask.hidden=!guides;trial.textContent=guides?'收起标线':'试铺桌面';
   proof.hidden=true;studio.hidden=false;a.focus({preventScroll:true});
   pad.scrollIntoView({block:'nearest',behavior:'instant'})
  }
  proof.onkeydown=e=>{
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();livePaper(false)}
  };
  // 当前纸面自己接收笔盒事件，关窗后释放画布。
  a.choose=(cmd,value)=>{
   if(cmd==='wallTry'){
    if(!mask.hidden){livePaper(false);return}
    a.preview();studio.hidden=true;proof.hidden=false;
    const guide=proof.querySelector('[data-w=wallGuide]');
    (guide.hidden?proof.querySelector('[data-w=wallReturn]'):guide).focus({preventScroll:true});
    proof.scrollIntoView({block:'nearest',behavior:'instant'});return
   }
   if(cmd==='wallReturn'||cmd==='wallGuide'){livePaper(cmd==='wallGuide');return}
   if(cmd==='pen'&&palette[+value]!==undefined)n=+value;
   if(cmd==='inkSize'&&[1,2,4].includes(+value)){tool='';size=+value}
   if(cmd==='inkStamp'&&tools.includes(value))tool=value;
   if(cmd==='inkUndo'){undo();return}
   if(cmd==='blankPad'){remember();plain=!plain;redraw();save()}
   if(cmd==='dryInk'){save();shut();P.redraw();return}
   controls()
  };
  controls();redraw();a.focus({preventScroll:true})
 }
 W.handlers.ink=workspace;
 for(const cmd of ['pen','inkSize','inkStamp'])W.moves[cmd]=v=>$('rvInk')?.choose?.(cmd,v);
 for(const cmd of ['dryInk','blankPad','inkUndo','wallTry','wallReturn','wallGuide'])W.handlers[cmd]=()=>$('rvInk')?.choose?.(cmd);
 function picture(piece,right=true){
  const canvas=W.paperCanvas(272,F),c=canvas.getContext('2d');
  c.drawImage(P.landscape(piece.view,right?piece.to:-1),0,0);W.markBank(c,piece);return canvas
 }
 W.envelope=()=>{
  if(!board())return;
  const s=P.data();
  modal('桥头邮筒　/　给'+P.names[s.to],`<div class="rvEnvelope">
   <div class="rvPocket"><figure></figure><div class="rvCover"><small>栖川　/　江面电台听众会</small><b>${P.names[s.to]} 收</b><em>${P.marks[s.seal]}</em></div></div>
   <p>${esc(s.line.trim()||P.autoNotes[s.view])}</p>
   ${s.list.some(m=>m.to===s.to&&m.view===s.view)?'<p>这位街坊已有同景回片。投寄后，回片夹会换成新作。</p>':''}
   <div class="rvFoot">${b('close','再改改')}${main('foldCard','装入信封')}${key('dropCard','投入蓝筒','rvAccept','hidden')}</div>
  </div>`,'rvProofWindow');
  const canvas=picture(s,false);canvas.setAttribute('aria-label','左片 · '+P.scenes[s.view]);
  ins.querySelector('.rvPocket figure').append(canvas)
 };
 W.handlers.foldCard=()=>{
  const holder=ins.querySelector('.rvEnvelope');if(!holder)return;
  holder.classList.add('folded');holder.querySelector('[data-w=foldCard]').hidden=true;
  const el=holder.querySelector('[data-w=dropCard]');el.hidden=false;el.focus();Q.audio?.tapeSwitch?.()
 };
 W.handlers.dropCard=()=>{
  if(!board()||!ins.querySelector('.rvEnvelope.folded')||!dlg.open)return;
  shut();P.send();Q.audio?.ping?.()
 };
 const position=piece=>piece.joined?0:piece.shift??2;
 W.splitBanks=(c,piece)=>{
  const ctx=c.getContext('2d');ctx.imageSmoothingEnabled=false;
  ctx.fillStyle='#543445';ctx.fillRect(0,0,c.width,c.height);
  const whole=picture(piece);
  const gap=piece.joined?0:3;
  ctx.drawImage(whole,0,0,L,F,0,0,L,F);
  ctx.drawImage(whole,L,0,L,F,L+gap,position(piece)*6,L,F)
 };
 W.moves.putBanks=id=>{
  const s=P.data(),piece=s.list[id];
  if(!W.inkReady()||!piece?.back||!Number.isInteger(+id))return;
  const joined=piece.joined;
  modal(P.names[piece.to]+'　/　江的另一边',`<div class="rvJoinBoard" data-item="${+id}"><div class="rvBoth">
   <canvas id="rvBoth" width="272" height="144" role="img" aria-label="左岸与右岸的江面，向上或向下移动右片拼合"></canvas>
   <input type="range" orient="vertical" min="-4" max="4" step="1" value="${position(piece)}" aria-label="右片位置" id="rvSeam" ${joined?'hidden':''}></div>
   <div class="rvPictureMsg" role="status">${joined?'江面已经接起来了。':'让天际线接在一起。拖动右片，或者用下面的按键。'}</div>
   <div class="rvFoot">${joined?main('keepWall','把江景铺上桌面'):key('nudge:-1','上移 ↑')+key('nudge:1','下移 ↓')+main('stitch','拼起来')}${b('close','收进回片夹')}</div>
   </div>`,'rvProofWindow');
  const slider=$('rvSeam'),can=$('rvBoth'),note=ins.querySelector('.rvPictureMsg');
  const render=()=>{
   const d=position(piece);W.splitBanks(can,piece);
   slider.value=d;slider.setAttribute('aria-valuetext',d?(d<0?'偏高':'偏低')+Math.abs(d)+' 格':'齐平')
  };
  slider.oninput=()=>{
   if(piece.joined)return;
   piece.shift=Number(slider.value);
   S.tasks.pcd=s;persist(false);render();
   note.textContent=slider.getAttribute('aria-valuetext')
  };
  let drag=null;
  Q.dragSurface(can);
  can.onpointerdown=e=>{
   if(joined||!e.isPrimary)return;
   drag={y:e.clientY,d:position(piece)};can.setPointerCapture(e.pointerId)
  };
  can.onpointermove=e=>{
   if(!drag||!e.isPrimary)return;
   slider.value=drag.d+Math.round((e.clientY-drag.y)*F/6/can.getBoundingClientRect().height);
   slider.oninput()
  };
  can.onpointerup=can.onpointercancel=can.onlostpointercapture=()=>{drag=null};
  render();
  if(joined)animate(can,piece);else slider.focus({preventScroll:true})
 };
 W.moves.nudge=n=>{
  const slider=$('rvSeam');if(!slider||!['-1','1'].includes(n))return;
  slider.value=+slider.value+(+n);slider.oninput()
 };
 function currentPair(){
  if(!W.inkReady()||!dlg.open)return null;
  const index=ins.querySelector('.rvJoinBoard')?.dataset.item;
  const s=P.data(),piece=s.list[index];
  return piece?.back?{s,index,piece}:null
 }
 W.handlers.stitch=()=>{
  const pair=currentPair();if(!pair)return;
  const {s,index,piece}=pair,dy=position(piece);
  if(dy){
   ins.querySelector('.rvPictureMsg').textContent=dy<0?'右岸太高了。两边的水面要落在同一条线上。':'右岸太低了。试着把它往上抬。';
   return
  }
  piece.joined=true;piece.shift=0;s.open=+index;S.tasks.pcd=s;
  Q.audio?.snip?.();persist(false);refresh();W.moves.putBanks(index);reward()
 };
 W.handlers.keepWall=()=>{
  const pair=currentPair();if(!pair?.piece.joined)return;
  shut();P.wallpaper(pair.piece)
 };
 // 纸面上最后一层才是手绘。船从桥洞下游过，白鹭从拼缝旁的浅滩起飞。
 function film(can,piece){
  const c=can.getContext('2d'),{r,p,line,path,poly,oval}=W.ink(c);
  const {sky,banks,ship}=P.layers(piece),v=piece.view;
  if(piece.ink)putInk(banks.getContext('2d'),decode(piece.ink));
  c.imageSmoothingEnabled=false;
  function egret(t){
   const fly=Math.min(1,Math.max(0,(t-1.25)/6.8));
   if(fly>=1)return;
   const lift=Math.min(1,fly*4),stride=Math.sin(fly*34);
   const x=Math.round(132-160*fly**1.4),y=Math.round(114-65*(1-(1-fly)**3)-26*fly+stride*lift*2);
   const white='#fffce3',light='#ddd9ef',shadow='#55416c',end=y+Math.round(10-lift*11);
   const leg=x+Math.round(lift*12);
   for(const dx of [0,2]){line(x+dx,y+1,leg+dx,end,shadow);r(leg+dx-1,end,3,1,'#e48550')}
   const beak=x+Math.round(-6-lift*5);
   poly(light,x-3,y,x+4,y-3,x+6,y-1,x+2,y+2,x-3,y+2);
   oval(x,y,5,2,white);path(white,x-4,y,x-3,y-4,beak,y-5);
   path(white,x-3,y-1,x-2,y-4,beak,y-6);
   r(beak-6,y-5,6,1,'#e48049');oval(beak,y-6,2,1,white);p(beak-1,y-6,shadow);
   if(lift){
    const swing=7*stride,tip=Math.cos(fly*34-.9)*2;
    poly(white,x-3,y,x,y-swing,x+6,y-swing+tip,x+12,y-swing*1.4+tip,x+5,y+1);
    line(x+1,y-swing,x+8,y-swing+tip,light)
   }
  }
  return t=>{
   const x=Math.round((t*16+117)%345-58),y=Math.round(111+v*2+Math.sin(t*2.6)*.9);
   c.drawImage(sky,0,0);
   for(let i=0;i<45;i++)r((i*63+Math.sin(i+t*1.2)*3+273)%272,87+i*31%56,1+Math.round(2+2*Math.sin(t*3+i)),1,i%2?'#fff5cd9c':'#a3ebef97');
   for(let i=0;i<6;i++)r(x-i*5+Math.sin(t*4+i)*3,y+1+i%3,5-i%3,1,'#fff6d3ae');
   c.drawImage(ship,x-10,y-21);c.drawImage(banks,0,0);
   if(v===1)for(let i=0;i<36;i++){
    const j=(t*44+i*59)%159;line(i*13%280-j/6,j,i*13%280-j/6-1,j+3,'#fff9e467')
   }
   if(v===2)for(let i=0;i<14;i++)if(Math.sin(t*2+i)>.65)r(i*61%271,i*23%52,2,1,'#fff1bf');
   egret(t%21.56);
  }
 }
 // 只在纸面可见时走帧。动效暂停下保留寄到的原画。
 let screen=null,preview=null,timer=0,frame=0;
 function animate(can,piece){
  preview={can,draw:film(can,piece),t:0};W.cardSync()
 }
 W.cardWall=(can,piece)=>{
  screen=can&&piece?.joined&&W.inkReady()?{can,draw:film(can,piece),t:0}:null;
  W.cardSync()
 };
 function job(){
  if(preview&&(!dlg.open||!preview.can.isConnected))preview=null;
  if(document.hidden||!W.inkReady()||W.still()||W.live())return;
  if(dlg.open)return preview;
  if(S.wall==='pcd'&&(S.hidden||!S.wide))return screen
 }
 function stop(){
  clearTimeout(timer);cancelAnimationFrame(frame);timer=frame=0
 }
 W.cardSync=()=>{
  stop();
  let last=performance.now();
  function draw(now){
   const item=job();if(!item)return;
   item.t+=Math.min(.25,(now-last)/1000);last=now;
   item.draw(item.t);
   timer=setTimeout(()=>{frame=requestAnimationFrame(draw)},85)
  }
  if((screen||preview)&&job())frame=requestAnimationFrame(draw)
 };
 window.addEventListener('pagehide',stop);
 window.addEventListener('pageshow',W.cardSync);
 document.addEventListener('visibilitychange',W.cardSync);
 dlg.addEventListener('close',W.cardSync);
})();
