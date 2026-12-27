'use strict';
// 只把已见过的景物放到灯台上。四张透明片用同一根灯柱和同一条长椅套准。
(()=>{
 const W=window.QCWorld;
 const cards={
  cs:{label:'晚报',colors:['#62b7cc','#ffd4ac','#fff3b4','#66afb1','#ffe798','#7c8d99','#628481'],
   crop:[24,4],line:['天亮了，晚报还夹在风里。','背面也沾了一点红油墨。']},
  xs:{label:'耳机线',colors:['#7e75c4','#ed8ba5','#ffd187','#785daa','#ffa769','#955d88','#52487b'],
   crop:[53,71],line:['耳机线绕过椅背，垂到木板上。','风沿着线，打了个松松的弯。']},
  ch:{label:'蓝格纸',colors:['#488dd3','#a5dee5','#ffe7c2','#428fae','#e5f7da','#6684a0','#416283'],
   crop:[136,68],line:['一张蓝格纸，在栏杆上晒太阳。','横着的格子线，刚好接上江面。']},
  xh:{label:'水痕',colors:['#525782','#c88aa3','#ffc68d','#646b99','#ffbf80','#70618a','#4f4c73'],
   crop:[107,77],line:['长椅上的水痕，干了一半。','积水里还站着半座塔。']}
 };
 // 相叠的两层各留住自己的原物。只有它们重合的地方才会出现另一件小东西。
 const pairs={
  csxs:['耳机线牵来一只晚报折的帆船。','收一收线，小船就靠岸了。'],
  csch:['纸飞机一边是油墨，一边是蓝格。','翻过来，机翼下有道红边。'],
  csxh:['雨把晚报的彩印洗到了天上。','江面也留下一截彩虹。'],
  xsch:['耳机线上挂了一只蓝纸风铃。','风一过，纸穗就指向对岸。'],
  xsxh:['水圈套着水圈，江面成了唱片。','耳机线落在了最外面那道纹上。'],
  chxh:['第一滴雨落下来，蓝格纸撑成了伞。','伞下的长椅，还留着一块干地方。']
 };
 const width=192,height=108,cream='#fff2bd',ink='#282342';
 const mix=(a,b,t=.5)=>'#'+[1,3,5].map(i=>{
  const at=s=>parseInt(s.slice(i,i+2),16);
  return Math.round(at(a)*(1-t)+at(b)*t).toString(16).padStart(2,'0')
 }).join('');
 function sky(g,p,lit,rainbow){
  const {box,pt,line,dot,star}=g;
  for(let i=0;i<18;i++){
   const t=i/17;
   box(0,i*3,width,3,t<.64?mix(p[0],p[1],t/.64):mix(p[1],p[2],(t-.64)/.36))
  }
  if(lit){
   for(let i=0;i<54;i++)pt((i*71+23)%192,(i*17+i*i)%37,i%4?cream:'#a6efff');
   for(const [x,y] of [[76,17],[146,8],[176,17]])star(x,y,cream,1)
  }
  const sun=lit?'#fff9bd':'#fff9db';
  dot(119,30,18,18,sun+'1a');dot(119,30,13,13,sun+'33');dot(119,30,10,10,sun);
  // 江雾和碎云。翻片时不换位置。
  for(const [x,y,k] of [[-8,19,2],[8,32,2],[56,27,1],[105,35,1],[125,16,2],[161,30,1]]){
   const c=lit?'#c8ace557':'#fff8d37a';
   box(x,y,22*k,k,c);box(x+5*k,y-k,11*k,k,c);box(x+8*k,y-2*k,6*k,k,c);
   box(x-4*k,y+2*k,9*k,1,c);box(x+18*k,y+2*k,12*k,1,c)
  }
  if(rainbow){
   const colors=['#ec686b','#ffb250','#fff79d','#78ecbb','#61ade2','#a780c9'];
   for(let i=0;i<colors.length;i++){
    const r=49-i*2;
    for(let a=0;a<145;a++)line(97+Math.cos(a/46)*r,55-Math.sin(a/46)*r,
     97+Math.cos((a+1)/46)*r,55-Math.sin((a+1)/46)*r,colors[i],2)
   }
  }
 }
 function shore(g,p,lit){
  const {box,pt,line,dot,poly}=g;
  const haze=mix(p[1],p[5]);
  for(let x=0;x<width;x++){
   const y=Math.floor(45+Math.cos(x*.075)*3+Math.sin(x*.16)*2);
   box(x,y,1,56-y,haze)
  }
  for(let n=0,x=-4;x<width;n++){
   const h=5+(n*7)%12,w=5+(n*3)%7,y=55-h,side=n%2?p[5]:mix(p[5],p[6]);
   box(x,y,w,h,side);box(x,y,w,1,p[2]);box(x,y+1,2,h-1,p[6]);
   if(n%4===2){box(x+2,y-3,3,3,side);pt(x+3,y-4,'#f9715c')}
   for(let i=x+3;i<x+w-1;i+=3)for(let j=y+2;j<54;j+=4){
    const on=(i+j*13)%7<(lit?5:2);
    box(i,j,2,2,on?p[4]:p[6]);if(on&&lit)box(i,j,2,1,cream)
   }
   x+=w+1
  }
  // 对岸水塔的铁架、屋顶和右边那根细管是四张片子共用的定位点。
  const dark=mix(ink,p[6],.48);
  for(const x of [149,161]){box(x,34,2,21,dark);box(x+1,34,1,16,p[5])}
  for(const y of [36,43]){line(150,y,162,y+7,dark);line(162,y,150,y+7,dark)}
  box(145,26,21,9,dark);box(146,27,19,7,p[5]);box(147,27,6,6,p[4]);
  for(const x of [149,153,157,161])box(x,27,1,7,p[6]);
  box(144,33,23,2,dark);box(144,31,24,1,p[6]);box(166,27,1,24,dark);
  poly(dark,[142,26,155,19,168,26]);poly('#c15f56',[143,25,155,19,158,25]);
  line(143,25,155,19,p[4]);box(155,16,1,4,dark);pt(155,15,'#ff6e54');
  line(0,54,191,54,dark,2);box(0,56,width,29,p[3]);
  for(let i=0;i<170;i++){
   const x=(i*37+3)%192,y=56+(i*i*3+i*11)%25;
   box(x,y,1+i%9,1,i%3?dark+'3f':p[2]+'96')
  }
  for(let y=56;y<81;y+=2){
   const w=4+(y*13)%18;
   box(119-Math.floor(w/2)+y%3,y,w,1,p[4]);box(116,y+1,4,1,p[2]);
   box(145+(y%3)*2,y,18-y%5,1,p[6]+'aa')
  }
  for(let i=0;i<4;i++){
   const x=69+i*6,y=33-i%3*3;
   line(x,y,x+2,y+1,dark);line(x+2,y+1,x+4,y,dark)
  }
 }
 function landing(g,p,lit){
  const {box,pt,line,dot,poly,wire}=g;
  const blue=mix(p[6],ink),body=mix(p[6],'#aa5b42',.55),edge=mix(p[4],'#d67058');
  // 木码头和沿岸围栏。
  box(0,81,width,27,blue);
  for(let i=0;i<5;i++){
   const y=82+i*6;
   box(0,y,width,5,body);box(0,y,width,1,edge);
   for(let k=0;k<24;k++)box((k*67+i*33)%190,y+1+(k+i)%4,3+(k*29)%12,1,k%3?'#35244752':'#fbc59663');
   for(let x=-18+i%2*45;x<width;x+=86)line(x,y,x-1,y+4,blue)
  }
  for(const x of [5,30,65,137,179]){
   box(x,69,4,18,ink);box(x,69,1,17,p[5]);box(x-1,68,6,2,ink);box(x,68,4,1,cream)
  }
  box(0,71,width,2,ink);box(0,70,width,1,p[5]);box(0,77,width,1,blue);
  // 旧式路灯，电线正好从报夹上面穿过。
  wire(-3,4,72,-2,10,ink);wire(-3,1,62,-2,6,blue);
  box(12,16,4,80,ink);box(13,17,1,77,p[5]);box(10,82,8,15,ink);box(11,83,2,13,p[5]);
  box(8,95,12,3,ink);box(9,95,9,1,p[5]);box(11,28,6,2,ink);
  if(lit){dot(14,17,14,14,'#ffb04827');dot(14,17,10,10,'#ffbd594c')}
  poly(ink,[6,12,22,12,19,24,9,24]);poly(lit?cream:p[2],[8,13,20,13,18,22,10,22]);
  box(13,13,1,9,edge);box(6,11,17,2,ink);poly(blue,[6,11,14,5,22,11]);
  line(6,11,14,5,p[4]);box(13,3,2,3,ink);box(10,24,8,2,ink);
  // 白杠长椅。
  box(20,98,100,4,'#201d3b80');
  for(const x of [32,103]){box(x,65,5,34,ink);box(x+1,67,2,28,p[6]);box(x-2,97,9,3,ink)}
  for(let i=0;i<3;i++){
   const y=63+i*7;
   box(24,y,92,7,ink);box(25,y+1,90,5,i===1?'#cb9d79':'#a96047');
   box(25,y+1,90,1,i===1?cream:edge);box(25,y+2,90,3,i===1?'#fce5b3':'#c57850');
   for(const x of [33,105]){pt(x,y+2,ink);pt(x+1,y+2,p[4])}
  }
  poly(ink,[24,84,115,84,121,91,18,91]);box(18,91,104,3,ink);
  for(let j=0;j<3;j++){box(24-j*2,84+2*j,92+4*j,2,edge);box(24-j*2,85+2*j,92+4*j,1,'#925045')}
  box(19,90,101,2,'#d99159');box(20,90,98,1,cream);
  // 右侧系船柱。
  box(171,95,21,4,ink);box(176,81,11,16,ink);box(174,80,15,5,ink);
  box(175,80,13,1,p[4]);box(176,81,11,2,p[5]);box(177,85,3,10,p[6]);
  for(let i=0;i<3;i++)line(173,86+i*2,189,88+i*2,'#e7ab66')
 }
 function newsprint(g,reverse){
  const {box,pt,line,poly}=g;
  poly(ink,[29,11,55,7,58,26,33,32,34,21]);
  poly('#f5d696',[30,12,54,8,57,25,34,31,35,22]);
  poly('#fff4d7',[30,12,54,8,56,22,50,27,34,30]);
  line(32,14,52,11,'#9d3b44',2);line(35,17,54,14,'#765676');
  for(let j=0;j<4;j++){
   line(35,19+j*2,43,18+j*2,'#956b6e');
   line(46,17+j*2,53-j%2*3,16+j*2,'#637689')
  }
  poly('#d39162',[50,21,56,22,51,27]);line(50,21,56,22,cream);
  box(42,6,4,8,ink);box(43,6,2,7,'#d54e44');pt(44,8,cream);
  if(reverse){box(35,25,4,3,'#ce4246');pt(39,25,'#dc6858')}
 }
 function phones(g){
  const {box,line,wire,dot}=g;
  for(const [dy,col] of [[1,ink],[0,'#f2efe6']]){
   wire(58,90+dy,75,66+dy,17,col);wire(75,66+dy,82,65+dy,-5,col);
   wire(82,65+dy,92,84+dy,3,col);wire(77,82+dy,92,84+dy,9,col);
   line(77,82+dy,74,79+dy,col)
  }
  for(const [x,y] of [[58,89],[74,78]]){
   dot(x,y,4,3,ink);dot(x,y,3,2,'#fffbdb');box(x-2,y-1,2,3,'#596785');
   box(x+1,y+1,4,2,ink);box(x+1,y,4,2,'#accbe2')
  }
 }
 function graph(g){
  const {box,pt,line,poly}=g;
  box(142,71,27,24,ink);box(143,72,25,22,'#d8f7ef');
  for(let x=145;x<168;x+=4)box(x,73,1,20,'#7ab6d6');
  for(let y=73;y<94;y+=4)box(143,y,25,1,'#86c7dd');
  line(143,79,166,79,'#397d9c');box(154,72,1,22,'#5a99c1');box(155,72,1,22,'#ecffff');
  poly('#6eb9c4',[160,94,168,85,168,94]);poly('#ffeed0',[160,94,160,86,168,86]);
  box(147,67,7,7,ink);box(148,67,5,6,'#537ca3');pt(149,68,cream);box(149,71,3,1,cream)
 }
 function puddle(g,p){
  const {dot,box,line,pt}=g;
  dot(133,101,31,4,p[6]);dot(130,100,24,3,p[1]);dot(152,100,14,3,p[1]);
  box(147,98,13,1,p[6]);box(150,99,9,2,p[6]);box(152,101,5,1,p[6]);
  box(128,99,13,1,cream);box(141,102,7,1,p[4]);box(109,100,9,1,cream);
  dot(99,87,12,2,'#854759');box(97,86,9,1,'#e68a79');box(102,86,4,1,cream);
  for(const [x,y] of [[23,37],[122,75],[171,44],[183,22],[65,44],[96,89],[87,96],[50,103],[170,99]]){
   line(x,y,x-2,y+4,'#edfbff90');pt(x-2,y+4,cream)
  }
 }
 function extra(g,key,p){
  const {box,pt,line,poly,dot,wire,star}=g;
  if(key==='csxs'){
   // 纸船，帆沿用了报头的那道红。
   wire(82,65,121,57,-4,ink);
   poly(ink,[99,56,136,56,130,63,105,63]);poly('#dc6950',[101,57,134,57,129,62,106,62]);
   line(105,59,131,59,cream);box(118,31,2,26,ink);
   poly(ink,[116,30,116,55,97,55]);poly('#fdf5d6',[115,34,115,53,100,53]);
   line(105,50,114,50,'#ce5545',2);line(110,45,114,45,'#626180');
   poly(ink,[121,34,134,55,121,55]);poly('#fff2bd',[122,39,131,53,122,53]);
   poly('#e34841',[120,31,130,33,120,36]);
   for(const x of [94,108,126,137])box(x,64,8,1,cream)
  }else if(key==='csch'){
   // 两只机翼分别来自晚报和格子纸。
   for(let x=56;x<92;x+=4)box(x,Math.round(34-7*Math.sin((x-56)/15)),2,1,cream);
   poly(ink,[77,18,129,8,98,40,91,29]);
   poly('#fff4ce',[80,19,125,10,92,27]);poly('#bbe4eb',[93,28,125,10,98,37]);
   poly('#578cc6',[93,28,125,10,99,30]);line(84,19,102,16,'#da6a55',2);
   for(let x=99;x<111;x+=4)line(x,28-(x-99)*.6,x+1,34-(x-99),'#578cc6');
   star(132,8,cream,2)
  }else if(key==='csxh'){
   for(let i=0;i<6;i++)box(78+i*7,58+i%3*3,8,2,['#ec686b','#ffb250','#fff79d','#78ecbb','#61ade2','#a780c9'][i]);
   star(57,26,cream);star(87,9,cream);star(131,22,cream)
  }else if(key==='xsch'){
   wire(39,-6,129,-4,13,ink);wire(39,-7,129,-5,13,cream);line(82,7,82,13,ink);
   dot(82,24,11,11,ink);dot(82,24,10,10,'#52b4c2');dot(81,22,8,8,'#a6e6db');
   box(73,24,19,3,'#e35e54');box(70,31,25,3,ink);box(71,31,23,2,cream);
   box(78,16,4,2,'#fffde1');box(76,18,2,4,'#fffde1');
   dot(82,35,2,2,'#ffbe5f');line(82,35,87,41,ink);
   poly(ink,[84,42,91,38,103,51,95,56]);poly('#bbf4ef',[85,42,90,39,101,51,95,55]);
   for(let i=0;i<4;i++)line(87+i*2,44+i*3,92+i*2,41+i*3,'#4f93b6');
   star(66,24,cream);star(100,33,cream,1)
  }else if(key==='xsxh'){
   for(let j=0;j<5;j++)dot(125,62,25-4*j,7-j,j%2?p[5]:ink);
   dot(125,62,7,3,'#d75760');dot(125,62,2,1,cream);
   for(let x=109;x<125;x+=4)line(x,59,x+4,56,'#a0ecf6');
   wire(82,64,103,60,-7,ink);wire(82,63,103,59,-7,cream);box(102,59,4,3,cream);
   star(145,59,cream,2);star(134,67,cream,1)
  }else if(key==='chxh'){
   box(117,36,2,49,ink);line(118,81,118,85,ink,2);line(118,85,122,88,ink,2);
   line(122,88,126,85,ink,2);box(126,82,2,4,ink);
   for(let x=-25;x<=25;x++){
    const h=Math.floor(Math.sqrt(625-x*x)*.74),y=54-h;
    const shade=Math.abs(x)>14?'#356ab0':Math.abs(x)>5?'#549cdc':'#9fe8f3';
    box(118+x,y,1,h+1,ink);
    if(h>1)box(118+x,y+1,1,h-1-(Math.abs(x)%10<2?0:2),shade)
   }
   for(let i=0;i<5;i++){
    const x=93+i*10;
    line(x,54,x+5,51,ink);line(x+5,51,x+10,54,ink)
   }
   line(117,35,110,53,cream);line(118,35,126,53,cream);
   line(97,47,139,47,'#beeefa');box(117,33,3,4,ink);pt(118,33,cream)
  }
 }
 function expose(c,chosen,lit=false,reverse=false){
  const g=art(c,width,height),keys=Object.keys(cards).filter(k=>chosen.includes(k)),key=keys.join('');
  const palette=cards[keys[0]].colors,night=['#161d48','#4c428b','#e77e88','#414072','#ffec8b','#535390','#2b2c58'];
  const p=palette.map((color,i)=>{
   const normal=keys[1]?mix(color,cards[keys[1]].colors[i]):color;
   return lit?mix(normal,night[i],.78):normal
  });
  if(reverse){g.ctx.translate(width,0);g.ctx.scale(-1,1)}
  sky(g,p,lit,key==='csxh');shore(g,p,lit);landing(g,p,lit);
  if(keys.includes('cs'))newsprint(g,reverse);
  if(keys.includes('xs'))phones(g);
  if(keys.includes('ch'))graph(g);
  if(keys.includes('xh'))puddle(g,p);
  if(keys.length===2)extra(g,key,p);
  if(lit){
   for(const [x,y] of [[14,15],[119,31],[155,16],[67,9],[163,58]])g.star(x,y,'#fffadb',2);
   if(keys.includes('cs'))g.star(51,22,cream,1);
   if(keys.includes('xs'))g.star(75,77,'#b6ffff',2);
   if(keys.includes('ch'))g.line(162,92,167,87,cream);
   if(keys.includes('xh')){g.box(148,99,3,1,'#ffcf7d');g.star(154,102,cream,1)}
  }
  return keys.length===2?pairs[key][+reverse]:cards[key].line[+reverse]
 }
 function available(){
  return S.guest||Q.practicing()?[]:Object.keys(cards).filter(k=>seenEndings.has(k))
 }
 Q.endSlides=()=>available().length?W.button('endSlides','叠放灯片','tool lsOpen','aria-haspopup="dialog"'):'';
 function thumb(button){
  const k=button.dataset.sheet,[x,y]=cards[k].crop;
  const source=document.createElement('canvas');
  expose(source,[k]);
  art(button.querySelector('canvas'),46,30).ctx.drawImage(source,x,y,46,30,0,0,46,30)
 }
 function tray(ids){
  if(ids.length<2)return '';
  return '<div class="lsTray" role="group" aria-label="可叠放的灯片">'+ids.map(k=>{
   const label=cards[k].label+' · '+endingNames[k];
   return '<button type="button" data-sheet="'+k+'" aria-pressed="false" title="'+esc(label)+'" aria-label="'+esc(label)+'">'+
    '<canvas width="46" height="30" aria-hidden="true"></canvas><span>'+cards[k].label+'</span></button>'
  }).join('')+'</div><div class="lsHint"></div>'
 }
 W.handlers.endSlides=entry=>{
  const ids=available();
  if(!ids.length||dlg.open||document.hidden||!entry?.isConnected||!entry.matches('[data-w=endSlides]'))return;
  const shelf=entry.closest('#rvPanel')&&W.current()===W.maps.room&&!W.panel.hidden;
  if(!shelf&&!(entry.closest('#paper .rvReturnVisit')&&!S.hidden))return;
  modal('北栈 · 叠放灯片','<section data-ls-box data-layers="'+ids[0]+'">'+
   '<figure class="lsGate"><canvas data-ls-view width="192" height="108" role="img"></canvas>'+
   '<figcaption data-ls-line role="status"></figcaption></figure>'+
   '<div class="lsTools"><button type="button" data-ls="flip" aria-pressed="false">翻面</button>'+
   '<button type="button" data-ls="lamp" aria-pressed="false">透光</button>'+
   '<button type="button" data-ls="put">'+(shelf?'放回书架':'回到回执')+'</button></div>'+
   tray(ids)+'</section>','lsWindow');
  const root=ins.querySelector('[data-ls-box]');
  const canvas=root.querySelector('[data-ls-view]'),caption=root.querySelector('[data-ls-line]');
  const flip=root.querySelector('[data-ls=flip]'),lamp=root.querySelector('[data-ls=lamp]');
  const buttons=root.querySelectorAll('[data-sheet]');
  const pressed=el=>el.getAttribute('aria-pressed')==='true';
  // 次序和灯的开关只在这个窗口上。关掉时随窗口一起取走。
  function render(){
   const chosen=root.dataset.layers.split(' '),lit=pressed(lamp),reverse=pressed(flip);
   const words=expose(canvas,chosen,lit,reverse);
   root.classList.toggle('lsLit',lit);
   root.classList.toggle('lsBack',reverse);
   caption.textContent=words;
   canvas.setAttribute('aria-label','北栈长椅 · '+chosen.map(k=>cards[k].label).join('与')+
    (reverse?'，背面':'，正面')+(lit?'，透光。':'。')+words);
   flip.textContent=reverse?'翻回':'翻面';
   lamp.textContent=lit?'熄灯':'透光';
   for(const button of buttons)button.setAttribute('aria-pressed',String(chosen.includes(button.dataset.sheet)));
   if(buttons.length)root.querySelector('.lsHint').textContent=chosen.length===1?'再点一张叠起来。':'再点一次抽出来。'
  }
  root.addEventListener('click',e=>{
   const button=e.target.closest('button');
   if(!button||!root.isConnected||!dlg.open)return;
   e.stopPropagation();
   if(button.dataset.ls==='put'){
    shut();
    if(entry.isConnected&&entry.getClientRects().length)entry.focus({preventScroll:true});
    return
   }
   if(document.hidden)return;
   const allowed=available(),chosen=root.dataset.layers.split(' ');
   if(!ids.every(k=>allowed.includes(k))||!chosen.every(k=>ids.includes(k))){shut();return}
   if(button===flip||button===lamp)button.setAttribute('aria-pressed',String(!pressed(button)));
   else{
    const k=button.dataset.sheet;
    if(!ids.includes(k))return;
    if(chosen.includes(k)){
     if(chosen.length<2)return;
     root.dataset.layers=chosen.find(n=>n!==k)
    }else root.dataset.layers=chosen[0]+' '+k
   }
   render()
  });
  buttons.forEach(thumb);
  render();
  flip.focus({preventScroll:true})
 };
})();
