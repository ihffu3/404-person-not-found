'use strict';
// 发稿台的夹层。纸夹只记在这次翻阅中，六段原话始终取自各自的楼层。
(()=>{
 const W=QCWorld,w=416,h=108;
 function wood(g){
  const {r,grad,pick,rand,line}=g;
  r(0,0,w,h,grad(0,h,'#754043','#c8784e','#884443'));
  for(let i=0;i<530;i++){
   const x=rand(w),y=rand(h);
   line(x,y,x+rand(54),y+rand(3)-1,pick(['#49203725','#ffb25d39','#2e1c3b26']))
  }
  for(let y=19;y<h;y+=39){
   r(0,y,w,2,'#49213f8c');r(0,y+2,w,1,'#efa762b0')
  }
 }
 function printRun(g,x,y,n,ink){
  while(n>2){
   const size=Math.min(n,2+g.rand(13));
   g.r(x,y,size,1,ink);
   x+=size+2;n-=size+2
  }
 }
 function clipping(g,x,y,width,height,stock){
  const {r,p,rand}=g;
  r(x+3,y+4,width,height,'#30193282');r(x,y,width,height,stock);
  for(let i=0;i<width;i+=2){
   r(x+i,y-rand(3),2,3,stock);r(x+i,y+height,2,rand(3),stock)
  }
  for(let i=0;i<100;i++)p(x+rand(width),y+rand(height),'#9b593c36')
 }
 function spectacles(g){
  const {r,oval,path,poly,grad,label,line}=g;
  // 硬壳眼镜盒。上盖夹着剪报，镜框与折起的镜腿搭在下部的绒面上。
  function shell(x,y,ww,hh,d,col){
   for(const a of [x+d,x+ww-d])oval(a,y+hh/2,d,hh/2,col);
   r(x+d,y,ww-2*d,hh+1,col)
  }
  oval(106,98,94,9,'#371c3890');
  shell(17,7,175,52,22,'#281a33');shell(19,8,171,46,21,'#347678');
  shell(22,10,165,42,19,'#88baa0');shell(23,11,163,42,18,'#24203c');
  shell(26,14,157,38,17,grad(13,40,'#192036','#2c4658','#4a7e77'));
  r(50,29,108,17,'#263748');r(50,29,108,1,'#5f9993');
  clipping(g,56,6,95,59,'#fae4ae');
  r(58,10,91,2,'#613942');r(58,13,91,1,'#613942');
  label('B4',68,23,11,'#a13a2d');r(78,16,1,14,'#ab7060');
  label('疑似失踪',112,23,14,'#382440');
  path('#b8402b',83,32,90,31,107,31,110,30);
  for(let y=35;y<46;y+=3)for(const x of [60,90,121])printRun(g,x,y,25,'#a27b59');
  r(101,6,1,40,'#8b544438');r(102,7,1,39,'#fff9d9');
  r(27,46,153,3,'#172039');
  for(const x of [40,148]){
   r(x,44,15,5,'#342337');r(x+1,45,13,2,'#eab865')
  }
  shell(12,50,186,52,25,'#251c36');shell(14,48,182,50,23,'#225062');
  shell(14,47,182,48,23,'#9ecead');shell(16,48,178,46,22,'#203148');
  shell(19,51,172,40,21,grad(51,40,'#16203c','#274354','#467675'));
  r(93,95,24,6,'#172039');r(94,95,22,4,'#ac6a3f');r(95,95,20,2,'#e6ac5e');r(99,95,9,1,'#ffeda8');
  line(33,61,153,81,'#161831',3);line(180,62,69,80,'#171934',3);
  line(34,61,153,81,'#b57a51');line(179,62,69,80,'#e59d52');
  for(const x of [69,141]){
   oval(x,74,32,17,'#151b33a3');oval(x,70,32,17,'#231b30');
   oval(x,70,31,16,'#bd6438');oval(x,69,31,16,'#ffe496');
   oval(x,69,29,14,'#753935');oval(x,70,28,13,grad(57,26,'#233855','#577a87','#81b0a2'));
   line(x-23,69,x+19,76,'#e4bd8954',2);
   poly('#c8f5df71',x-22,73,x-9,58,x+1,58,x-17,79);
   line(x+6,59,x-12,80,'#e0f4d6ae');r(x+13,60,5,1,'#fbf6c2');
   r(x-8,53,18,1,'#fff9b9')
  }
  path('#272033',98,68,103,64,107,64,112,68);
  path('#ffd476',98,67,103,63,107,63,112,67);r(102,63,5,1,'#fff8b2');
  for(const x of [32,171]){r(x,62,8,4,'#302032');r(x+1,62,6,2,'#f1ae53')}
 }
 function deleted(g){
  const {r,path,oval,line,grad,label,panel,poly}=g;
  // 只画被删的楼层，不补写来电号码。
  oval(296,99,86,8,'#301c37a8');
  panel(251,85,75,16,'#8c6970','#dba884','#4d354e');
  r(261,86,55,11,'#624756');
  panel(216,7,145,86,'#866878','#bd8d7a','#573b50');
  panel(215,4,143,86,'#d3ad8b','#ffebb4','#976458');
  panel(220,9,113,75,'#594259','#875b59','#f4cc9c');
  r(223,11,107,70,'#231d3d');r(225,13,103,66,grad(13,66,'#326076','#263150'));
  r(228,15,97,14,'#192441');label('北栈，十六号傍晚',276,22,12,'#dbffe0');
  for(const y of [31,60]){
   r(230,y,9,10,'#61aea3');r(233,y+1,3,4,'#224561');r(232,y+6,5,3,'#224561');
   for(let i=0;i<3;i++)printRun(g,242,y+i*4,74-i*9,'#a3d6b8')
  }
  r(230,42,94,15,'#15203b');
  for(let i=0;i<3;i++)printRun(g,233,45+i*4,81,'#233351');
  r(248,42,57,15,'#a23f4a');label('那楼删了',276,50,11,'#fff8c6');
  poly('#c5fcff19',225,13,285,13,233,79,225,79);
  for(let y=14;y<79;y+=2)r(225,y,103,1,'#0b22471a');
  for(let i=0;i<8;i++)r(338,15+i*3,14,1,'#81555a');
  oval(344,67,5,5,'#75515b');oval(343,66,4,4,'#efc099');r(340,76,7,3,'#634040');r(341,76,5,2,'#a3f4aa');
  // 抬起的话筒和弹簧线。
  for(let x=386;x>339;x-=5){
   oval(x,98,4,5,'#2e1935');oval(x,98,2,3,'#935146');r(x-2,94,3,1,'#ea9665')
  }
  path('#251d38',386,98,393,96,392,88,385,84);
  line(375,29,394,72,'#341a34',7);line(374,27,391,71,'#7f253e',8);
  line(374,27,390,71,'#d74140',6);line(374,27,390,71,'#ff8758',2);
  for(const [x,y] of [[373,25],[392,77]]){
   oval(x,y,14,11,'#331e3a');oval(x-1,y-2,13,10,'#912643');
   oval(x-2,y-4,11,8,'#e0443d');oval(x-4,y-5,8,6,'#74243d');
   oval(x-4,y-6,8,5,'#a2283e');
   for(const d of [-4,0,4])r(x-5+d,y-7,2,2,'#481f3a');
   r(x-7,y-12,7,1,'#ffd286')
  }
 }
 function carbon(g){
  const {r,path,poly,panel,label,oval,grad}=g;
  // 夹层的两个句尾来自同一引文。对齐末字，留出网摘没有的两格。
  for(const [i,y] of [8,58].entries()){
   const x=i?24:16;
   clipping(g,x,y,177,40,i?'#f9d8ac':'#faebc6');
   r(x+7,y+5,60,17,i?'#7e3549':'#244752');
   label(i?'港口快讯':'晚报 B4',x+37,y+14,11,'#ffefba');
   label(i?'08:25':'06:30',x+37,y+30,12,'#68383d');
   r(x+71,y+5,1,30,'#aa785a');
   label(i?'失踪':'疑似失踪',181,y+17,18,'#2c253a','right');
   printRun(g,x+78,y+32,88,'#846155');
   if(i){
    for(const u of [109,128])r(u,y+25,15,1,'#b33235')
   }else{
    path('#be4234',140,5+y,134,3+y,112,3+y,106,6+y,105,23+y,112,28+y,138,28+y,144,23+y,144,9+y,137,5+y)
   }
  }
  // 一沓十份，上面压着玻璃板。
  panel(218,4,188,100,grad(4,100,'#568b8c','#254753'),'#a5daba','#1f344b');
  for(let i=9;i>=0;i--){
   const x=242+i,y=13+i*2;
   r(x+2,y+2,133,63,'#1b2b3f70');r(x,y,133,63,i?'#c2ae8e':'#f3e9c3');
   r(x+1,y+62,131,1,'#956e61');r(x+132,y,1,63,'#b88565')
  }
  label('读者回条 042',307,26,14,'#374155');r(249,35,118,1,'#a26b5a');r(249,37,118,1,'#a26b5a');
  label('B4-0816-07',284,47,11,'#6c4e50');
  for(let y=55;y<69;y+=4)printRun(g,251,y,62,'#af8060');
  r(318,44,49,22,'#ae3e39');r(320,46,45,18,'#f9eabb');label('已收件',342,55,13,'#a93634');
  r(222,7,180,93,'#b3ffff18');poly('#e0ffff55',228,98,291,7,320,7,257,98);
  poly('#eeffef40',263,98,326,7,333,7,270,98);poly('#dcfff629',344,98,401,9,401,34,359,98);
  path('#dcffef',222,96,222,7,400,7);
  for(const x of [229,394])for(const y of [15,92]){
   oval(x,y,4,4,'#143148');oval(x,y-1,3,3,'#e6b96b');r(x-2,y-1,5,1,'#6c454b')
  }
 }
 function picture(open){
  const el=W.paperCanvas(w,h),g=W.ink(el.getContext('2d'),20110816);
  wood(g);
  if(open)carbon(g);
  else {spectacles(g);deleted(g)}
  return el
 }
 function bindFold(fold){
  const pull=fold.querySelector('summary'),art=pull.querySelector('canvas'),ctx=art.getContext('2d');
  const front=picture(false),back=picture(true);
  let frame=0,pos=0,hold=null,dragged=false;
  function slide(t){
   pos=Math.min(1,Math.max(0,t));
   const width=art.width,dx=Math.round(width*pos),left=width-dx;
   for(let i=0;i<w/width;i++){
    ctx.drawImage(back,i*width,0,width,h,0,i*h,width,h);
    if(left)ctx.drawImage(front,i*width+dx,0,left,h,0,i*h,left,h)
   }
   if(dx&&left){
    ctx.fillStyle='#2c182f6e';ctx.fillRect(left,0,5,art.height);
    ctx.fillStyle='#e6b568';ctx.fillRect(left-2,0,2,art.height)
   }
  }
  // 小屏把实物上下摆，仍能看清同一行缺掉的两个字。
  const compact=matchMedia('(max-width:480px) and (min-height:500px)');
  function arrange(){
   art.width=compact.matches?w/2:w;
   art.height=compact.matches?h*2:h;
   ctx.imageSmoothingEnabled=false;
   slide(pos)
  }
  compact.addEventListener('change',arrange);
  dlg.addEventListener('close',()=>{
   compact.removeEventListener('change',arrange);
   cancelAnimationFrame(frame)
  },{once:true});
  function settle(){
   cancelAnimationFrame(frame);
   const from=pos,to=Number(fold.open),began=performance.now();
   art.setAttribute('aria-label',fold.open?
    '06:30 晚报写“疑似失踪”，08:25 网摘写“失踪”。玻璃板下压着十份回条。':
    '眼镜盒里的 B4 剪报印着“疑似失踪”。“北栈，十六号傍晚”的帖子里，贴电话号码的楼层已删。');
   if(W.still()||from===to){slide(to);return}
   function step(now){
    if(!art.isConnected||!dlg.open)return;
    const t=Math.min(1,Math.max(0,(now-began)/220));
    slide(to+(from-to)*(1-t)**3);
    if(t<1)frame=requestAnimationFrame(step)
   }
   frame=requestAnimationFrame(step)
  }
  Q.dragSurface(pull);
  pull.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return;
   dragged=false;
   hold={id:e.pointerId,x:e.clientX,y:e.clientY,start:Number(fold.open)};
   pull.setPointerCapture(e.pointerId)
  });
  pull.addEventListener('pointermove',e=>{
   if(e.pointerId!==hold?.id)return;
   const dx=hold.x-e.clientX;
   if(!dragged){
    if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(hold.y-e.clientY))return;
    dragged=true;
    cancelAnimationFrame(frame)
   }
   slide(hold.start+dx/art.clientWidth)
  });
  function finish(e){
   if(e.pointerId!==hold?.id)return;
   const was=hold.start;
   hold=null;
   if(!dragged)return;
   if(e.type==='pointerup'&&Math.abs(pos-was)>.16)fold.open=!was;
   else settle()
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture'])pull.addEventListener(event,finish);
  pull.addEventListener('click',e=>{
   if(dragged&&e.detail)e.preventDefault();
   dragged=false
  });
  pull.addEventListener('keydown',e=>{
   if(hold||e.ctrlKey||e.altKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
   e.preventDefault();fold.open=e.key==='ArrowLeft'
  });
  fold.addEventListener('toggle',settle);
  arrange();
  settle()
 }
 function record(id,phrase){
  const rec=R[id],key=esc(phrase);
  const cite=rec.author+(id==='errata'?' · 第 42 条':'')+' ↗';
  return '<blockquote><header>'+a(id,cite)+'<time datetime="'+esc(rec.at.replace(' ','T'))+'">'+esc(rec.at)+'</time></header>'+
   '<p>'+esc(rec.text).replace(key,'<mark>'+key+'</mark>')+'</p></blockquote>'
 }
 W.readerFold=()=>{
  if(S.guest||S.ending||practice||here().id!=='release'||!correctionReady()||!canSend())return;
  modal('发稿台　/　2011 年剪贴','<div class="ed-report">'+
   '<details><summary aria-keyshortcuts="ArrowLeft ArrowRight"><canvas role="img"></canvas>'+
   '<span class="rf-tab"><span>← 拉开看回条</span><span>收回夹层 →</span></span></summary>'+
   '<div class="rf-notes rf-receipt">'+record('errata-1','夹入十六日 B4 版')+record('errata-2','复了十份')+'</div></details>'+
   '<div class="rf-notes">'+record('seek-11','剪下来装眼镜盒里了')+record('seek-13','贴电话号码的那楼删了')+
   record('seek-12','“疑似”两个字')+record('errata','照片和人物描述，也请一并撤下')+'</div>'+
   '<div class="splitfoot">'+b('close','放回发稿台','','primary')+'</div></div>','reader-fold');
  for(const link of ins.querySelectorAll('.ed-report [data-go]')){
   const source=link.dataset.go==='errata'?'查看原信':'回到原楼';
   link.setAttribute('aria-label',link.textContent.replace(' ↗','')+'，'+source)
  }
  bindFold(ins.querySelector('.ed-report details'))
 }
})();
