'use strict';
// 晚报八月十八日的天气纸带。三幅画共用同一段江岸，试伞也只动眼前这张纸。
(()=>{
 const shifts=[
  {when:'清晨',report:'江雾贴水，桥灯还亮着。',view:'晨雾里，桥头的灯连成一串。',
   talk:['卖伞的翻来覆去看了半天。','伞沿上，雾结了一串珠子。']},
  {when:'午后',report:'江边起风，有一阵急雨。',view:'雨丝斜斜地落在青石路上。',
   talk:['「才翻个面，雨就下来了！」','头一位客人长着六根胡须。']},
  {when:'薄暮',report:'雨停了，西天露出晚霞。',view:'晚霞映红江水，街灯刚亮。',
   talk:['卖伞的等猫洗完脸再收摊。','「这把伞，拿几条鱼来换？」']}
 ];
 // 排在时刻旁的三个单色铅字。窄栏只留能读清的时刻。
 const symbols=[
  'M4 6V4H5V2H7V1H10V2H12V4H13V6Z M0 7H13V9H0Z M5 10H17V12H5Z M1 13H12V15H1Z',
  'M1 9V5H3V4H5V2H7V1H11V3H13V5H15V6H16V9Z M3 11H5V14H3Z M8 12H10V15H8Z M13 11H15V14H13Z',
  'M8 0H10V3H8Z M2 3H4V5H2Z M14 3H16V5H14Z M3 10V8H5V6H7V5H11V6H13V8H15V10Z M0 11H17V13H0Z M5 14H12V16H5Z'
 ];
 const inks=[
  {sky:['#70b6c9','#a0d6db','#e0eece','#ffe9b2'],cloud:'#fffbde',mount:'#89afbd',town:'#6791a3',
   water:['#6bb1b6','#4a91a0','#336b83'],wake:'#c2eeee',bridge:'#426580',tree:'#22645e',leaf:'#82b867',road:'#bb9b80'},
  {sky:['#526997','#7791b2','#95aec6','#acc7d0'],cloud:'#b7cbd0',mount:'#6b87a4',town:'#445f84',
   water:['#648caa','#486d94','#314e71'],wake:'#bcdbdf',bridge:'#384864',tree:'#19464b',leaf:'#509e70',road:'#7c8196'},
  {sky:['#785787','#d67578','#fc995d','#ffdc86'],cloud:'#feb274',mount:'#956184',town:'#674b73',
   water:['#b56c85','#81577d','#504a77'],wake:'#fba576',bridge:'#42355e',tree:'#223a48',leaf:'#727a47',road:'#99747b'}
 ];
 const dark='#282337',gold='#ffe29a';
 function riverside(g,i){
  const {r,p,line,path,oval,poly,glow,rand,pick}=g;
  const ink=inks[i],fog=i===0,rain=i===1,dusk=i===2;
  const sun=fog?108:150;
  for(let y=0;y<4;y++){
   r(0,y*10,228,12,ink.sky[y]);
   if(y)for(let k=0;k<24;k++)r(rand(228),10*y-rand(3),rand(16)+2,1,ink.sky[y])
  }
  for(const [x,y,w] of [[63,9,45],[139,6,42],[172,21,62],[87,24,33]]){
   for(let k=0;k<7;k++)r(x+rand(w)-12,y+rand(4),6+rand(19),1,ink.cloud);
   r(x,y+3,w,1,ink.cloud)
  }
  if(!rain){
   glow(sun,19,23,'#fff5b1ad');oval(sun,19,9,9,dusk?'#ffe680':'#fffce1');
   r(sun-21,22,33,2,ink.cloud);r(sun-2,25,30,1,ink.cloud)
  }
  poly(ink.mount,0,37,48,13,71,25,90,21,129,34,148,29,166,30,189,21,206,29,228,18,228,48,0,48);
  for(let x=22;x<228;x+=6+rand(6)){
   const h=rand(10)+5,y=43-h;
   r(x,y,10,h,ink.town);r(x+1,y,1,h,'#fff7d64a');
   if(h>10){r(x+1,y-2,5,2,ink.town);r(x+4,y-5,1,5,ink.town)}
   for(let b=0;b<5;b++)r(x+2+3*rand(3),y+2+rand(h-2),1,1,dusk?gold:ink.cloud)
  }
  if(fog){
   r(0,15,228,30,'#edffea42');r(0,23,228,20,'#f7fff387');
   for(let k=0;k<15;k++)r(rand(213),27+rand(12),16+rand(46),2,'#f5fff08f')
  }
  for(let y=0;y<3;y++)r(0,43+y*9,228,9,ink.water[y]);
  for(let k=0;k<120;k++)r(rand(228),43+rand(25),2+rand(12),1,pick([ink.wake,ink.bridge,ink.water[1]]));
  if(!rain)for(let k=0;k<30;k++){
   const a=k/2+3;
   r(sun+rand(a*2)-a,44+rand(23),1+rand(7),1,pick([gold,'#fff7c9',ink.wake]))
  }
  // 对岸的三孔桥。雾压到桥面，只剩下点灯的那一排栏杆。
  for(let x=84;x<216;x+=46){
   for(let a=0;a<=46;a++){
    const h=Math.round(9*Math.sqrt(1-Math.pow((a-23)/23,2)));
    r(x+a,37,1,11-h,ink.bridge);p(x+a,47-h,ink.town)
   }
   r(x-3,45,7,4,ink.bridge);r(x-5,48,11,1,ink.wake)
  }
  r(84,36,144,2,ink.bridge);r(84,36,144,1,ink.cloud);
  for(let x=85;x<228;x+=11){
   r(x,33,1,4,ink.bridge);
   if(!rain&&x%2){
    glow(x,33,4,'#ffbe4db0');r(x,32,2,2,'#fff6bd');r(x-2,50+rand(6),4,1,gold)
   }
  }
  if(fog){
   r(71,34,157,14,'#f3fff657');r(62,41,166,12,'#f3fff676');
   for(let k=0;k<18;k++)r(68+rand(143),40+rand(13),rand(25)+6,1,'#ffffed81')
  }else if(!rain){
   for(const [x,y] of [[87,17],[96,12],[111,15]])path(ink.bridge,x-2,y-1,x,y+1,x+1,y-1,x+3,y-2)
  }
  // 湿石阶、江堤的铁链和灯。
  r(0,68,228,16,ink.road);r(0,68,228,2,ink.cloud);
  for(let x=4;x<228;x+=28){
   line(x,70,x-6,83,'#2d214752');
   if(rain||dusk)r(x+2,71+rand(12),7+rand(13),1,ink.wake)
  }
  r(0,76,228,1,'#43385855');
  for(let x=65;x<228;x+=36){
   path(dark,x,58,x+7,61,x+18,63,x+29,61,x+36,58);
   r(x-2,55,5,15,dark);r(x-1,56,2,13,ink.town);
   r(x-3,55,7,2,dark);r(x-2,55,5,1,ink.cloud);r(x-3,68,7,2,dark)
  }
  r(198,20,3,51,dark);r(198,27,1,42,ink.town);r(196,67,7,4,dark);
  poly(dark,190,18,197,11,201,11,208,18,206,20,192,20);
  r(193,18,12,10,dark);r(195,19,8,7,rain?'#d3e4d3':'#ffca63');r(198,19,1,7,dark);
  r(197,9,4,4,dark);r(195,28,8,2,dark);
  if(!rain){
   glow(199,22,15,'#ffba5068');r(196,20,2,5,'#fff6c0');r(200,20,2,5,'#fff6c0');
   for(let k=0;k<8;k++)r(197+rand(6)-3,71+rand(12),2+rand(6),1,'#ffe1889c')
  }
  line(227,2,180,-2,ink.tree,5);
  for(let x=172;x<237;x+=5){
   const len=3+rand(10)+(x>209?18:0);
   for(let y=0;y<len;y+=2){
    const a=x-Math.floor(y/(rain?2:4));
    r(a,y,2,2,ink.tree);line(a,y,a-(y%4?-3:2),y+2,pick([ink.leaf,ink.tree]),2)
   }
  }
  if(rain)for(let k=0;k<125;k++){
   const x=rand(228),y=rand(83);line(x,y,x-1,y+2,'#daf4ff8f')
  }
 }
 function market(g,i,open){
  const {r,p,line,path,poly,oval,panel}=g;
  const shade=inks[i].bridge,cream='#fff1cf',red='#d54239',wood='#98533e',ink='#533342';
  // 报亭在左手，卖伞的站在檐下看报。
  r(0,20,25,53,dark);r(0,30,23,37,wood);
  panel(0,32,20,25,'#f4db9a',cream,'#c98b64');
  r(3,35,14,3,red);r(3,40,6,8,shade);
  for(let y=40;y<51;y+=3)r(11,y,5,1,wood);
  r(0,57,24,3,dark);r(1,60,21,11,'#285d60');
  r(0,13,33,3,dark);poly(dark,0,16,33,16,40,26,39,31,0,31);
  for(let x=0;x<33;x+=7){
   const light=x%2===0;
   poly(light?'#fff2bd':'#3b9184',x,16,x+7,16,x+11,25,x+11,29,x+5,29,x+5,25);
   r(x+5,25,6,3,light?'#e7b578':'#23766e')
  }
  r(0,25,5,4,cream);line(0,16,4,25,cream,4);
  oval(35,75,18,3,'#42244079');r(25,59,15,14,dark);
  for(const x of [25,35]){r(x+1,60,3,12,shade);r(x,72,8,4,dark);r(x+1,74,5,1,wood)}
  panel(21,47,20,17,'#417b76','#90c4ac','#235461',dark);
  r(25,57,12,7,'#354866');r(25,52,2,9,'#354866');
  r(23,34,15,14,dark);oval(32,41,8,8,dark);r(27,37,12,9,'#f3aa70');
  r(28,40,12,5,'#ffcd8b');r(29,46,8,3,'#d88452');
  r(23,32,13,5,ink);r(25,31,10,2,red);r(21,36,21,2,dark);r(21,35,19,1,red);
  r(22,38,6,5,ink);r(25,42,3,3,'#f3aa70');r(28,40,13,1,dark);
  panel(32,39,6,5,cream,'#e1f4e9','#dcdcd7',dark);p(35,42,dark);r(34,45,3,1,ink);
  // 两折报纸换一面，露出小小的蓝图。
  const y=i===0?44:46;
  poly(dark,29,y,41,y+2,54,y,51,y+16,40,y+18,31,y+16);
  poly(cream,30,y+1,41,y+3,53,y+1,50,y+15,40,y+17,32,y+15);
  line(41,y+3,40,y+16,'#b69b80');r(33,y+4,6,2,red);r(43,y+4,7,1,wood);
  for(let a=7;a<14;a+=2){r(33,y+a,6,1,'#967e77');r(43,y+a,6,1,'#967e77')}
  r(i===1?33:43,y+6,6,5,shade);r(31,y+10,4,3,'#faac66');r(49,y+9,4,3,'#faac66');
  // 竹筒里有把可试撑的花伞。伞骨、布瓣和边缘的小水珠分别落笔。
  oval(69,76,21,3,'#42244072');
  for(const [x,c] of [[54,'#4c90a2'],[66,'#f99b33']]){
   line(x,48,60,73,dark,3);poly(c,x-3,52,x+5,52,63,72,57,72);line(x,52,60,72,cream)
  }
  panel(53,62,19,14,wood,'#f5b050','#773042',dark);r(54,65,17,1,gold);r(54,72,17,1,gold);
  r(72,31,3,42,dark);r(73,32,1,37,'#e5ad64');
  if(open){
   poly(dark,46,41,50,34,58,27,69,23,78,23,88,27,96,34,101,41,101,44,46,44);
   poly(red,47,41,52,34,61,27,70,24,77,24,88,28,95,34,100,41);
   poly('#ff9252',52,39,63,29,72,24,64,34,63,40);
   poly('#ffbd62',75,24,87,30,95,39,85,40,83,34);
   for(const x of [47,58,69,80,91]){
    oval(x+4,41,5,2,red);r(x,42,9,1,'#ff9963');
    if(i!==2){r(x+4,44,1,2,'#edfffa');p(x+4,46,'#a5e1f2')}
   }
   for(const [x,a] of [[59,35],[72,30],[80,37],[90,34],[68,38]]){
    r(x-1,a,3,1,cream);r(x,a-1,1,3,cream);p(x,a,'#ffd658')
   }
   r(72,20,3,4,dark);p(73,20,gold)
  }else{
   poly(dark,73,28,81,65,69,65);poly(red,73,31,79,63,70,63);
   line(73,35,72,63,'#ff8448');r(70,52,8,3,dark);r(71,53,6,1,gold);
   for(let a=0;a<3;a++)r(72+a*2,58+a,1,2,cream)
  }
  // 收伞时猫在栏边，撑开便换到伞脚。
  const x=open?87:126;
  oval(x,78,12,2,'#42244080');path(dark,x+4,76,x+12,75,x+14,72,x+13,70);
  path('#b84e23',x+5,75,x+11,74,x+13,72,x+13,70);
  oval(x+2,72,6,6,dark);oval(x+2,72,5,5,'#ed7938');r(x-3,73,4,4,cream);
  r(x-8,64,11,8,dark);poly(dark,x-8,66,x-8,60,x-4,64,x-1,64,x+2,60,x+2,67);
  r(x-7,65,9,6,'#ffae56');r(x-6,68,6,3,cream);p(x-6,66,dark);p(x,66,dark);p(x-3,68,red);
  for(const a of [-9,1]){r(x+a,68,3,1,dark);r(x+a,70,3,1,dark)}
  for(const a of [-4,3])r(x+a,76,3,2,cream)
 }
 function weatherColumn(trial=''){
  const published=S.ending[0]==='x';
  const sample=!S.ending&&!S.guest&&!practice&&here().id==='release'&&(trial||S.story.public)==='x';
  if(!published&&!sample)return '';
  return `<details class="weather-column" data-weather-column>
   <summary aria-label="江上天气，2023年8月18日预报，气象纸带"><b>江上天气</b><time datetime="2023-08-18"><span>2023年</span>8月18日预报</time><span class="wc-pull">拨纸带</span><span class="wc-fold">收起</span></summary>
   <div class="wc-sheet">
    <canvas role="img" width="228" height="84"></canvas>
    <div class="wc-print">
     <div class="wc-controls">
      <label class="wc-tape">
       ${shifts.map((s,i)=>`<span aria-hidden="true"><svg viewBox="0 0 17 16" fill="currentColor" shape-rendering="crispEdges"><path d="${symbols[i]}"/></svg>${s.when}</span>`).join('')}
       <input aria-label="拨气象纸带" type="range" min="0" max="2" step="1" value="0">
      </label>
      <label class="wc-try"><input type="checkbox" aria-label="撑开花伞"><span>撑伞</span></label>
     </div>
     <div class="wc-lines" role="status" aria-atomic="true"><b></b><span></span></div>
    </div>
   </div>
  </details>`
 }
 function hydrate(root){
  for(const col of root.querySelectorAll('[data-weather-column]:not([data-printed])')){
   col.dataset.printed='';
   const bar=col.querySelector('input[type=range]'),umbrella=col.querySelector('input[type=checkbox]');
   const scene=col.querySelector('canvas'),words=col.querySelector('.wc-lines');
   // 同一张小报反复翻看，保持雾气和桥灯落在同一组像素上。
   const image=scene.getContext('2d',{willReadFrequently:true});
   const hours=col.querySelectorAll('.wc-tape span');
   function update(){
    const i=bar.valueAsNumber,s=shifts[i],open=umbrella.checked;
    hours.forEach((tag,n)=>tag.classList.toggle('wc-now',n===i));
    bar.setAttribute('aria-valuetext',s.when+'，'+s.report);
    umbrella.nextElementSibling.textContent=open?'收伞':'撑伞';
    words.firstElementChild.textContent=s.report;
    words.lastElementChild.textContent=s.talk[+open];
    scene.setAttribute('aria-label',s.view+(open?'报亭边的红花伞撑开了，猫蹲在伞下。':'卖伞的在报亭边看报，猫蹲在栏边。'));
    const g=QCWorld.ink(image,18);
    riverside(g,i);market(g,i,open)
   }
   col.open=innerWidth>=720&&innerHeight>=610&&parseFloat(getComputedStyle(col).fontSize)<21;
   col.addEventListener('input',update);
   // 在纸页底端展开时，让新增的几行紧跟报签入眼。首次排版不抢回执的位置。
   col.querySelector('summary').addEventListener('click',()=>requestAnimationFrame(()=>{
    if(col.isConnected&&col.open)col.scrollIntoView({block:'nearest',inline:'nearest'})
   }));
   update()
  }
 }
 Q.weatherColumn=weatherColumn;
 Q.modules.push({hydrate})
})();
