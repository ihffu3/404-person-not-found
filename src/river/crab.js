'use strict';
// 第十四只。它只捡这张桌上已经有的东西。临时的动作、击掌和小样都不写进存档。
(()=>{
 const pet=$('pet'),river=$('river');
 const active=()=>S.pet&&!S.guest&&!Q.practicing();
 const objects={
  fish:   ['小鱼','它隔着玻璃跟小鱼吐泡泡。'],
  pc:     ['小电脑','它学着你敲键盘。专敲那根最长的。'],
  star:   ['收藏星','你点亮一颗星，它也摘了一颗。'],
  paper:  ['小纸条','你夹好一张纸，它把翘起来的角压平了。'],
  clip:   ['回形针','它把空出来的回形针拗成了一颗心。'],
  wall:   ['壁纸一角','它把壁纸揭开一角。后面还藏着一张。'],
  mark:   ['书签','那页折了一个角，它认得路。'],
  leaf:   ['绿萝','窗台上的绿萝，又多了一片小叶子。'],
  file:   ['档案袋','它把两把钳子都洗干净了，才来摸纸。'],
  mail:   ['信封','它用钳尖敲敲信封。没拆，等你呢。'],
  cup:    ['搪瓷杯','桌边推来一杯水。小蟹也歇一会儿。'],
  camera: ['照相机','一看见镜头，它就把钳子摆得高高的。'],
  photos: ['两张相片','它把两张相片沿着桌边磕了磕，对齐了。'],
  frame:  ['装好的相片','相片换好了。它把空出来的小夹子别在胸口。'],
  reel:   ['胶片','从片盒里捞出一小截片头。对着灯，亮晶晶的。'],
  tape:   ['磁带','它伸出一只钳尖，帮你把松开的带子卷回去。'],
  case:   ['带盒','带盒扣上了。它守着，没再碰过开关。'],
  press:  ['小报纸','报纸翻了个面，露出它那双黑豆眼。'],
  radio:  ['收音机','它把天线拨了一个小弯，偏着头听。'],
  glass:  ['放大镜','隔着放大镜，看见自己的钳尖有这么大。'],
  moon:   ['小月亮','有个圆东西落进了水里。一捞，碎了一池子。'],
  sun:    ['小太阳','窗台上暖烘烘的。它把两只钳子摊开晒。'],
  boat:   ['小渡船','水面上多了艘小渡船。它在岸边挥了半天钳子。'],
  bowl:   ['面碗','蓝棚底下借来的碗，碗边还挂着一根面。'],
  disk:   ['软盘','它从机房带回一张软盘。贴纸上按了个小钳印。'],
  light:  ['纸灯笼','它勾着灯笼的提手，走一步，晃一下。'],
  lights: ['五彩灯串','它把夜市那排灯也挂上了。连颜色都跟你拨的一样。'],
  bells:  ['两片贝壳','咔哒。灯绳上多了两片小贝壳。']
 };
 const sites={forum:'pc',pic:'camera',home:'fish',press:'press',room:'file',dv:'reel',radio:'radio'};
 const scenes={
  classroom:'disk',arcade:'disk',market:'bowl',noodle:'bowl',studio:'radio',kiosk:'press',press:'press',
  booth:'camera',screen:'reel',roof:'moon',yard:'leaf',hall:'file',room:'cup',fair:'light',
  ferry:'boat',past:'boat',rails:'fish',bank:'fish',bridge:'light',jetty:'camera',
  city:'glass',editor:'press',darkroom:'camera',archive:'file',quietPier:'sun',windowTape:'tape'
 };
 // 只冲洗亲自走过的普通街景。原带和私人影像不进这个小相框。
 const streetPhotos={
  bus:'雨滴在相框上。它一颗一颗擦干净了。',
  carriage:'车子一拐，它也跟着横挪了一步。',
  street:'这张歪了一点。它说街口的风大。',
  rink:'它在相框前溜了一圈。横着溜的。',
  store:'它把小相框擦得跟橱窗一样亮。',
  cabin:'窗上有雾。它拿钳尖给自己画了个圆脸。',
  court:'它拿钳子比了比。接毽子倒是很合适。',
  marsh:'它也学白鹭站。收起一条腿，底下还剩一排。',
  mill:'它夹住照片的一角，像在试一块新料子。',
  stadium:'它从相框这头跑到那头。下一棒轮到你。',
  tailor:'相片上缠了一小截线。它没舍得剪。',
  sunporch:'它夹住了自己的影子，等着晒干。',
  coolbox:'两只钳子一收，相纸上多出一圈水印。',
  worklight:'灯亮一格，它就横着爬一格。',
  oldgate:'它在门槛上坐着，旁边还空出一小块。',
  signalroom:'窗外一闪。它把相纸贴在脸上当车窗。'
 };
 const knownScene=key=>owns(scenes,key)||owns(streetPhotos,key)?key:'';
 const from=(key)=>({key,label:objects[key][0],line:objects[key][1]});
 function broughtBack(place){
  const flags=S.river?.flags||{},used=key=>Number.isInteger(flags[key])&&flags[key]>=0;
  if(place==='market'&&used('toyBulbs')){
   const colors=window.QCWorld?.streetToys?.bulbColors?.(flags.toyBulbs);
   if(colors?.length===5)return {...from('lights'),colors}
  }
  if(place==='rails'&&used('toyBoat'))return {...from('boat'),label:'系绳小船',line:'你在岸上牵船，它在桌上牵。绳子一松，船就调头。'};
  if(place==='yard'&&used('toyRain'))return {...from(Q.morningSky?.()?'sun':'moon'),line:'你在水洼里点的那圈波纹，把它的影子也晃散了。'};
  if(place==='booth'&&used('toyDisc'))return {...from('reel'),label:'画片',line:'它把看过的画片倒着摇了一遍。'};
  if(owns(streetPhotos,place)||place==='bridge'&&used('toyWheel')){
   const town=window.QCWorld,print=town?.stillFrame?.(place);
   if(print)return {
    key:'print',print,label:town.placeName(place)+' · 街照',
    line:streetPhotos[place]||'风车在相框里停住了。它鼓起腮帮，想再吹一圈。'
   }
  }
  return from(scenes[place]||'pc')
 }
 let owner,previous,current,scene='',round=0;
 // 只准从本机已经收到的成品取原图。旧档有回信而底片缺失时，让小蟹捧个信封。
 function souvenir(key){
  if(!key||key==='lab'||!Q.albumWork)return;
  const row=Q.atlasEntries().find(it=>it.key===key&&it.echo);
  if(!row)return;
  const print=Q.albumWork(row);
  if(!print)return {...from('mail'),line:'它把街坊的回信抱来，摆在桌边。'};
  const label=print.dataset.caption||(key==='pxd'?'晾画绳上的小画':row.title+' · 留样');
  return {key:'print',source:key,label,print,line:'「'+label+'」也有一张小的了。它自己挑的框。'}
 }
 // 顺序只决定读档时的纪念物。自由调查时，新添的那一项优先。
 function progress(){
  const c=S.clues,f=S.river?.flags||{};
  return {
   end:S.ending&&'sun',cut:c.cut&&'case',sync:c.sync&&'tape',catalog:c.catalog&&'tape',
   consent:c.consent&&'mail',number:c.number&&'file',l62:c.l62&&'file',
   proof:c.proof&&'press',cite:c.cite&&'paper',fold:c.fold&&'press',
   frame:f.returnedPhoto&&'frame',path:c.path&&'boat',pair:c.pair&&'photos',shot:S.shot&&'camera'
  }
 }
 function observe(){
  const v=here(),desk=S.tasks.den,slot=S.river?.picks?.at(-1);
  const recent=S.tasks.atlas?.book?.[0],hung=v.id==='den'&&desk?.row?.[v.denPlace??1];
  const work=recent?.id===v.id?recent.key:hung||slot;
  return {
   page:v,marks:progress(),stars:S.stars.length,clips:S.clips.length,mail:S.mail.length,
   notes:Object.keys(S.ink).length,home:S.tasks.crabHome,look:petLook().label,wall:S.wall,
   misses:Object.values(S.tried).reduce((n,m)=>n+Number(m||0),0),hidden:S.hidden,
   work,slot,task:recent?.key,echo:Object.keys(S.tasks.echo||{}).length,
   version:work&&JSON.stringify(S.tasks[work])
  }
 }
 function reaction(s,place){
  const old=previous,id=s.page.id;
  // 在街边做成的新作优先。只是散步的话，别让上次的手工在最小化时又抢回来。
  const arrived=old&&s.echo>old.echo,placed=old&&s.slot!==old.slot;
  const changed=!old||s.work!==old.work||s.version!==old.version;
  const print=arrived?s.task:placed?s.slot:!place&&changed?s.work:'';
  if(print&&s.echo&&(!old||placed||print===s.task||id==='den')){
   const gift=souvenir(print);
   if(gift && (gift.print||!place))return gift
  }
  if(changed&&current?.source&&current.source===s.work&&!place){
   return {...from('clip'),line:'你把画收起来了。它也收好小相框。'}
  }
  if(place)return broughtBack(place);
  if(old){
   const key=Object.keys(s.marks).find(k=>s.marks[k]&&!old.marks[k]);
   if(key)return from(s.marks[key]);
   if(s.misses>old.misses)return from('cup');
   if(s.home!==old.home && s.home)return from('mark');
   if(s.stars!==old.stars)return from(s.stars>old.stars?'star':'clip');
   if(s.clips!==old.clips)return from(s.clips>old.clips?'paper':'clip');
   if(s.notes>old.notes)return from('leaf');
   if(s.look!==old.look){
    const line=['红豆钳敲键盘。哒哒，哒哒，专挑空格。','它拿新钳子量了量，正好横跨三个键。','新钳子好沉。两个一起落下，敲出一排字。'][S.tasks.lab?.claw];
    return line?{...from('pc'),line}:from('pc')
   }
   if(s.mail>old.mail||s.echo>old.echo)return from('mail');
   if(s.wall!==old.wall)return from(s.wall==='sky'?(Q.morningSky?.()?'sun':'moon'):'wall');
   if(s.page===old.page)return current;
  }
  const known=Object.values(s.marks).find(Boolean);
  if(known&&['ledger','topic','proof','deck','release','correction','relay','register','print'].includes(id))return from(known);
  const tool={den:'leaf',search:'glass',mailbox:'mail',camera:'camera',photo:'camera',
   quote:s.marks.pair||'camera',dead:'glass',missing:'glass',atlas:'glass',start:'glass'};
  return from(tool[id]||sites[P[id]?.site]||'pc')
 }
 const cream='#fff3c4',gold='#ffd55b',peach='#ffa65c',red='#f05958',
  navy='#26204c',violet='#74488b',rose='#ffb2ae',mint='#88ece0',blue='#4871bb',sky='#a9e2ff';
 function sprite(){
  const {pose,claw}=petLook(),base=jewel('crab');
  claw?.paint(base);
  return {pose,base}
 }
 // 从原像素图分开壳、钳、脚。上举时把螯臂接回肩膀，票的位置由接力画决定。
 function actor(g,model,x,y,paw='',eye='',stride=0){
  const {ctx:c,box:b,line:l,pt,dot:d}=g,{pose,base}=model;
  const lift=paw==='both'?2:0;
  c.save();c.translate(x,y-lift);
  for(const dir of [-1,1]){
   const side=dir<0?'left':'right',high=paw===side||paw==='both';
   for(let i=0;i<3;i++){
    const ankle=12+dir*(4+i*3),h=17-i+lift;
    const step=stride*(i===1?-1:1),toe=ankle+dir+step;
    l(12+dir*(2+i),15,ankle,h,ink,2);
    l(12+dir*(3+i),15,ankle,h,peach);
    l(ankle,h+1,toe,h+3-(dir*step>0?1:0),ink);
    pt(ankle,h+1,red)
   }
   const arm=high?-4:paw?3:stride*dir;
   const dx=high?2*dir:0;
   l(dir<0?5:18,13,dir<0?3+dx:19+dx,8+arm,ink,3);
   l(dir<0?6:19,13,dir<0?4+dx:20+dx,8+arm,red);
   const sx=dir<0?0:16;
   c.drawImage(base,sx,0,8,10,sx+dx,arm,8,10);
   if(pose===crabPoses[0]&&dir>0){
    c.save();c.translate(dx,arm);petTicket(c,pose);c.restore()
   }
  }
  c.drawImage(base,4,11,17,5,4,11,17,5);
  c.drawImage(base,7,9,11,9,7,9,11,9);
  for(const i of [8,16]){
   d(i,10,3,3,ink);
   if(eye==='blink'||eye==='smile'){
    d(i,10,2,2,peach);b(i-1,10,3,1,ink);
    if(eye==='smile'){pt(i-2,11,ink);pt(i+2,11,ink)}
   }
   else{
    d(i,10,2,2,'#fffeda');
    const x=i+(eye==='left'?-2:eye==='right'?0:-1),y=eye==='up'?8:9;
    b(x,y,3,3,navy);pt(x+2,y,'#ffffff')
   }
  }
  b(6,13,2,1,rose);b(17,13,2,1,rose);
  if(eye==='smile'){b(11,14,3,1,'#ff9465');pt(10,14,ink);pt(14,14,ink);b(11,15,3,1,ink)}
  if(pose!==crabPoses[0]){
   if(pose===crabPoses[2])c.translate(1,-1);
   petTicket(c,pose)
  }
  c.restore()
 }

 // 桌边的小东西。来信一律封口，照相机里不印人脸；只给玩家自己的作品装上相框。
 function objectImage(item){
  const familiar={pc:'pc',star:'star',fish:'fish',mail:'mail',file:'folder',moon:'moon',sun:'sun',boat:'ship',wall:'image'};
  if(familiar[item.key])return jewel(familiar[item.key]);
  const {c,ctx,box:b,pt:p,dot:d,line:l,poly,star}=art(null,24,24);
  const rim=(x,y,w,h,color)=>{b(x,y,w,h,navy);b(x+1,y+1,w-2,h-2,color)};
  const lens=(x,y,r,color)=>{d(x,y,r,r,navy);d(x,y,r-1,r-1,color)};
  const handle=(coords,col,width=1)=>{
   for(let i=2;i<coords.length;i+=2)l(coords[i-2],coords[i-1],coords[i],coords[i+1],col,width)
  };
  switch(item.key){
   case 'disk':
    rim(3,3,18,18,blue);b(4,4,1,16,sky);rim(7,3,11,8,sky);b(13,4,3,5,navy);
    rim(6,12,12,9,cream);b(7,17,10,3,red);p(19,17,cream);b(8,13,4,1,blue);
    break;
   case 'press':case 'paper':case 'mark':
    rim(4,5,16,16,'#cd8d79');rim(2,3,17,17,cream);b(4,6,13,2,red);
    for(let i=10;i<18;i+=2){b(4,i,6,1,violet);b(12,i,5,1,violet)}
    if(item.key==='press'){
     rim(4,10,6,5,peach);b(20,5,1,14,navy);b(21,5,1,14,cream);
    }else if(item.key==='mark'){
     b(11,1,6,14,navy);b(12,2,4,12,red);b(13,4,2,2,cream);b(13,13,2,2,navy);
    }else{
     handle([7,5,7,2,10,2,10,9,5,9,5,4],navy,2);
     handle([7,5,7,2,10,2,10,8,5,8,5,4],mint);
    }
    break;
   case 'clip':{
    const path=[10,8,6,4,3,4,1,7,1,10,11,20,20,10,20,6,17,3,14,3,7,10,11,15,16,10];
    handle(path,navy,3);handle(path.map(n=>n+1),rose);star(18,5,cream);
    break
   }
   case 'leaf':
    rim(7,13,12,9,peach);rim(5,12,15,4,red);b(10,17,2,3,cream);
    handle([12,12,12,7,19,2],navy,2);
    for(const [x,y] of [[5,6],[17,3],[18,8]]){
     poly(navy,[x-3,y,x+2,y-2,x+6,y,x+5,y+5,x,y+5]);
     poly('#81c969',[x-1,y,x+2,y-1,x+5,y,x+4,y+4,x+1,y+4]);b(x+1,y,2,1,cream)
    }
    break;
   case 'glass':
    l(12,12,18,18,navy,5);l(14,14,19,19,peach,2);lens(9,9,8,blue);lens(9,9,6,sky);
    handle([6,9,6,7,8,5,10,5],cream);p(13,10,cream);
    break;
   case 'reel':
    lens(10,12,9,sky);d(10,12,7,7,blue);d(10,12,1,1,cream);
    for(const [x,y] of [[10,7],[10,17],[5,12],[15,12]])d(x,y,2,2,navy);
    handle([10,20,20,20,21,18],navy,2);b(14,20,5,1,rose);
    break;
   case 'radio':
    l(5,9,16,1,navy,2);l(5,9,16,1,cream);p(17,1,red);rim(1,7,22,14,peach);
    rim(3,9,18,4,cream);b(14,9,1,4,red);lens(17,16,3,rose);p(16,15,cream);
    for(const y of [14,16,18])b(4,y,8,1,navy);
    break;
   case 'camera':
    rim(7,4,8,6,cream);rim(17,5,4,4,red);rim(1,7,22,13,cream);b(2,11,20,6,blue);
    lens(12,14,6,sky);lens(12,14,4,violet);b(10,12,2,2,cream);b(4,9,2,1,red);
    break;
   case 'frame':case 'photos':{
    const photo=(x,y)=>{
     rim(x,y,15,15,cream);b(x+2,y+2,11,9,blue);b(x+2,y+2,11,5,sky);
     b(x+9,y+3,2,2,gold);poly('#3d8e8a',[x+2,y+9,x+6,y+5,x+12,y+10,x+2,y+10]);
    };
    if(item.key==='photos'){photo(1,2);photo(8,8)}
    else{photo(5,6);rim(10,2,5,6,peach);b(11,3,1,3,cream)}
    break
   }
   case 'print':{
    const image=item.print,scale=Math.min(20/image.width,17/image.height);
    const w=Math.max(1,Math.round(image.width*scale)),h=Math.max(1,Math.round(image.height*scale));
    const x=Math.floor((24-w)/2),y=20-h;
    rim(x-2,y-2,w+4,h+5,cream);ctx.drawImage(image,x,y,w,h);
    b(8,y-3,8,2,rose);b(9,y-3,3,1,cream);
    break
   }
   case 'case':case 'tape':
    rim(1,5,22,15,'#675598');rim(3,7,18,8,rose);b(7,10,11,3,navy);
    for(const x of [7,16]){lens(x,11,3,cream);p(x,11,navy)}
    rim(5,16,14,4,sky);b(8,17,8,1,blue);
    if(item.key==='case'){rim(12,12,9,9,peach);rim(11,15,11,7,gold);b(16,17,1,3,navy)}
    break;
   case 'bowl':
    rim(8,19,9,4,blue);poly(navy,[1,11,23,11,22,15,17,21,7,21,2,15]);
    poly(cream,[2,12,22,12,21,15,16,20,8,20,3,15]);b(4,16,16,1,blue);
    d(12,11,11,3,navy);d(12,11,10,2,peach);
    for(const x of [5,9,13,17])b(x,10,2,2,gold);
    handle([11,10,14,3,14,11,16,12,16,17],gold);
    l(11,5,22,2,navy,2);l(11,5,22,2,rose);l(12,6,23,5,navy);
    break;
   case 'cup':
    rim(13,8,10,10,cream);rim(15,10,6,6,blue);rim(4,6,14,16,cream);
    b(5,7,12,2,blue);b(5,19,12,2,sky);b(5,9,2,8,'#fffdf2');
    b(8,11,2,1,red);b(12,11,2,1,red);b(7,12,8,2,red);
    b(8,14,6,1,red);b(9,15,4,1,red);b(10,16,2,1,red);p(8,12,rose);
    break;
   case 'lights':{
    const bulbs=[[3,7],[7,13],[12,8],[17,13],[21,7]];
    for(let x=0;x<24;x++){
     const y=Math.round(4-((x-12)/7)**2);
     b(x,y,1,2,navy);p(x,y,peach)
    }
    bulbs.forEach(([x,y],i)=>{
     const color=item.colors[i];
     l(x,Math.round(4-((x-12)/7)**2),x,y,navy);
     b(x-1,y-3,3,2,navy);lens(x,y,3,color);p(x-1,y-1,cream);
     if(color!=='#76637b')star(x,y+5,cream,1)
    });
    break;
   }
   case 'light':
    rim(8,1,8,22,gold);d(12,11,10,8,navy);d(12,11,9,7,red);
    d(12,11,5,7,peach);d(12,11,2,6,gold);b(9,4,6,1,navy);b(9,18,6,1,navy);
    break;
   case 'bells':
    for(const [x,y,color] of [[1,7,rose],[12,11,mint]]){
     l(11,2,x+5,y,navy,2);l(11,2,x+5,y,peach);
     poly(navy,[x,y+2,x+2,y,x+8,y,x+10,y+2,x+10,y+6,x+6,y+10,x+3,y+10,x,y+6]);
     poly(color,[x+1,y+3,x+3,y+1,x+7,y+1,x+9,y+3,x+9,y+6,x+5,y+9,x+1,y+6]);
     l(x+3,y+3,x+5,y+8,cream);l(x+7,y+3,x+5,y+8,cream);p(x+5,y+2,cream)
    }
    rim(9,1,6,4,red);star(20,6,cream);break
  }
  return c
 }


 const width=64,height=38;
 // 一条十一格的透明像素片，三种击掌帧也直接给键鼠使用。静帧和暂停不安排任何回调。
 function film(item){
  const g=art(null,width*11,height),{ctx:c,dot:d,box:b,pt,star,line:l}=g;
  const model=sprite(),gift=objectImage(item);
  const frames=[
   ['','left',0],['','',1],['','blink',0],['left','left',0],['right','right',0],
   ['both','up',0],['both','smile',0],['','up',-1],['','smile',0],['left','smile',1],['right','smile',-1]
  ];
  frames.forEach(([hand,eye,step],i)=>{
   c.save();c.translate(i*width,0);
   const bounce=hand==='both'?3:step,leans=hand==='left';
   d(32,33,29,3,'#181036aa');b(6,33,52,1,'#814f86');
   for(let j=0;j<5;j++)b(6+j*10+(step+j)%3,34+j%2,4+j%3,1,j%2?mint:blue);
   const small=item.key==='star',x=6+(leans?2:0),y=10-bounce;
   if(small)c.drawImage(gift,x+3,y+4,18,18);else c.drawImage(gift,x,y);
   if(item.key==='cup'||item.key==='bowl'){
    for(const xx of [x+7,x+11]){
     const yy=y+2-xx%3;
     l(xx,yy,xx-step-1,yy+3,cream);l(xx-step-1,yy+3,xx,yy+5,cream)
    }
   }else if(item.key==='fish'||item.key==='boat'){
    d(30,y+6,2,2,mint);d(30,y+6,1,1,blue);pt(29,y+5,cream);pt(27,y+1,sky)
   }else if(item.key==='radio'){
    b(x+19,y+1,2,6,cream);b(x+19,y+1,5,2,cream);d(x+18,y+7,2,1,cream)
   }else if(i%3!==2)star(x+1,y+3,cream,i%2?1:2);
   actor(g,model,35+step-(leans?2:0),12,hand,eye,step);
   if(hand==='left'||hand==='both')star(32,6,gold);
   if(hand==='right'||hand==='both')star(60,4,cream,1);
   if(eye==='smile')star(28,5,cream,1);
   c.restore()
  });
  const strip=document.createElement('span');
  strip.className='crabFilm';
  strip.setAttribute('aria-hidden','true');
  strip.style.backgroundImage='url('+g.c.toDataURL()+')';
  return strip
 }

 // 只站在窗口和任务栏空出来的位置。放不下一只时由开始菜单叫它，最小化后再露面。
 function fit(){
  if(!active()||pet.hidden||!pet.classList.contains('crabReady'))return;
  const w=innerWidth,ground=Math.min(innerHeight,$('tray').getBoundingClientRect().top)-5;
  const stops=[main,$('shortcuts'),$('memo')].map(el=>el.getBoundingClientRect())
   .filter(rect=>rect.width>0&&rect.height>0);
  const free=(x,y,r,b)=>stops.every(s=>x>s.right+5||r<s.left-5||y>s.bottom+5||b<s.top-5);
  const desired=S.hidden?w*.64:w*.155;
  for(const size of [256,192,128,112,96,80]){
   if(size>desired)continue;
   const h=Math.ceil(size*height/width),x=w-size-9;
   const candidates=[[x,ground-h]];
   if(S.hidden)candidates.push([8,ground-h],[x,Math.min(ground-h,74)]);
   for(const [left,top] of candidates){
    if(top<0||!free(left,top,left+size,top+h))continue;
    pet.style.setProperty('--crab-width',size+'px');
    pet.style.setProperty('--crab-right',(w-left-size)+'px');
    pet.style.setProperty('--crab-bottom',(innerHeight-top-h)+'px');
    pet.removeAttribute('data-tucked');
    return
   }
  }
  pet.setAttribute('data-tucked','')
 }
 function show(item,renew=false){
  const label=['戳戳螃蟹',petLook().label,item.label].filter(Boolean).join(' · ');
  pet.setAttribute('aria-label',label);
  if(!renew&&item===current&&pet.querySelector('.crabFilm'))return;
  current=item;
  pet.title=item.label+'　·　点它击掌，或按方向键抬钳';
  pet.setAttribute('aria-keyshortcuts','ArrowLeft ArrowUp ArrowRight ArrowDown');
  const strip=film(item),old=pet.querySelector('.crabFilm');
  if(old)old.replaceWith(strip);else pet.append(strip);
  pet.classList.add('crabReady')
 }
 function reset(){
  watch(false);
  owner=previous=current=null;scene='';round=0;
  pet.querySelector('.crabFilm')?.remove();
  pet.classList.remove('crabReady');
  for(const name of ['title','data-tucked','data-paw','aria-keyshortcuts'])pet.removeAttribute(name)
 }
 function update(){
  if(owner && (owner!==S||!active()))reset();
  if(!active())return;
  if(!owner){owner=S;watch(true)}
  if(S.river?.scene){
   scene=knownScene(S.river.scene);return
  }
  const now=observe(),prior=previous,next=reaction(now,scene);
  scene='';
  show(next,now.look!==prior?.look);
  previous=now;
  if(!prior||now.hidden!==prior.hidden)fit()
 }
 const hands={ArrowLeft:'left',ArrowUp:'both',ArrowRight:'right',ArrowDown:''};
 function point(hand){
  if(!hand)pet.removeAttribute('data-paw');
  else if(active()&&pet.dataset.paw!==hand)pet.dataset.paw=hand
 }
 pet.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||!active())return;
  const rect=pet.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width;
  point(x<.68?'left':x>.80?'right':'both')
 });
 pet.addEventListener('keydown',e=>{
  if(!active()||e.altKey||e.ctrlKey||e.metaKey||!owns(hands,e.key))return;
  e.preventDefault();point(hands[e.key])
 });
 for(const ev of ['blur','pointerleave','pointercancel'])pet.addEventListener(ev,()=>point(''));
 // 有些工作台只刷新自己的画布，不走桌面时钟。在本次按钮处理完以后读同一份成品。
 function afterClick(e){
  if(!previous||!active()||owner!==S||S.river?.scene)return;
  const act=e.target.closest('[data-act]')?.dataset.act;
  if(act&&(act==='wall'||act.startsWith('den')||previous.task&&act.startsWith(previous.task)))update()
 }
 // 只记最后走过的地方，不运行自己的计时器。换档、送回家或离开页面时停止观察。
 const layout=new ResizeObserver(fit),street=new MutationObserver(()=>{
  const key=river.dataset.scene;
  if(active()&&key&&owner===S)scene=knownScene(key)
 });
 function watch(on){
  if(on){
   for(const el of [main,$('memo'),$('tray'),$('shortcuts')])layout.observe(el);
   if(river)street.observe(river,{attributes:true,attributeFilter:['data-scene']});
   window.addEventListener('resize',fit);window.addEventListener('click',afterClick)
  }else{
   layout.disconnect();street.disconnect();
   window.removeEventListener('resize',fit);window.removeEventListener('click',afterClick)
  }
 }
 window.addEventListener('pagehide',()=>{point('');watch(false);pet.classList.add('crabAway')});
 window.addEventListener('pageshow',()=>{
  pet.classList.remove('crabAway');
  if(active()&&owner===S){watch(true);fit()}
 });
 Q.modules.push({clock:update});


 // 白菜帮的留言里，灯绳上拴着两片贝壳。窗台上每碰对一次，就亮一盏小灯。
 function sill(canvas,item,hand,count,miss){
  const g=art(canvas,176,64),{ctx:c,box:b,dot:d,pt:p,line:l,wire,star,grad}=g;
  const morning=Q.morningSky?.();
  const low=morning?'#39899a':'#3d376e',dark=morning?'#296578':'#27274e';
  grad(0,45,...(morning?['#70c9de','#e2e4bd','#ffcd8a']:['#423574','#8b73bf','#ffae8c']));
  d(88,12,7,7,cream);
  if(!morning){d(85,10,7,7,'#665199');star(92,8,cream,1);star(53,16,cream);star(100,8,mint,1)}
  for(let i=0;i<23;i++){
   const x=i*8,y=30+i*7%11;
   b(x,y,9,45-y,low);
   for(let j=0;j<3;j++)b(x+1+j*2,y+2,1,2,(i+j)%2?gold:rose);
   if(i%3===0)b(x+3,y-4,1,5,dark);
  }
  wire(0,9,91,0,8,dark);wire(90,0,175,7,6,dark);
  b(0,42,176,8,blue);
  for(let i=0;i<28;i++)b(i*23%176,42+i*3%7,3+i%4,1,i%3?sky:peach);
  for(const x of [0,168]){
   b(x,0,8,55,dark);b(x+2,0,4,54,low);b(x+4,0,1,50,'#ad82a7')
  }
  b(0,49,176,15,navy);b(0,50,176,2,'#ffc481');b(0,52,176,7,'#d67b5a');
  for(let i=0;i<19;i++)b(i*19%176,52+i*3%7,5+i%7,1,i%3?'#bb6452':'#eb9661');
  b(0,60,176,3,'#773c51');b(0,60,176,1,rose);
  d(87,54,28,3,'#51214499');d(34,54,23,2,'#51214499');
  for(let i=0;i<3;i++){
   const x=122+i*16,y=[9,12,12][i]+3;
   l(x,5,x,y,navy);b(x-2,y-3,5,4,navy);
   d(x,y+2,5,5,navy);d(x,y+2,4,4,count>i?gold:violet);
   if(count>i){d(x,y+2,3,3,cream);star(x+6,y+5,cream,1)}
   else b(x-2,y,2,2,rose)
  }
  if(item.print){
   b(6,14,56,40,navy);b(7,15,54,38,cream);b(8,16,52,34,dark);
   b(23,12,19,5,rose);b(25,13,10,1,cream)
  }else c.drawImage(objectImage(item),12,8,48,48);
  const ready=!!hand,done=count===3;
  const eye=miss?'blink':done?'smile':hand||'left';
  c.save();c.translate(64,15);c.scale(2,2);
  actor(g,sprite(),0,0,done?'both':hand,eye==='both'?'up':eye,0);
  c.restore();
  if(done){
   l(141,16,141,27,navy);
   c.drawImage(objectImage(from('bells')),126,22,32,32);
   star(159,36,gold);star(57,13,cream);star(118,43,mint)
  }else{
   const cup=objectImage(from('cup'));
   c.drawImage(cup,129,28,29,29);
   for(const x of [137,143]){l(x,35,x+2,32,cream);l(x+2,32,x+1,29,cream)}
  }
  if(ready&&!miss)for(const x of [64,111]){
   if(hand==='both'||hand===(x===64?'left':'right')){
    star(x,6,gold,3);star(x,6,cream);p(x+5,4,cream)
   }
  }
 }
 Q.crabVisit=()=>{
  if(!active())return '';
  update();
  if(!current)return '';
  return `<section id="crabPlay" aria-label="和小蟹击掌">
    <div class="crabSill"><canvas width="176" height="64" aria-hidden="true"></canvas>
     <div class="crabPalms" hidden>
      <button type="button" data-clap="left" aria-label="碰左钳"></button>
      <button type="button" data-clap="right" aria-label="碰右钳"></button>
     </div>
    </div>
    <div class="crabReply">
     <p role="status" aria-atomic="true"></p>
     <button type="button" class="rise" data-clap="start">和它击掌</button>
    </div>
    <div class="crabHands" role="group" aria-label="碰它举起的钳子" hidden>
    ${[['left','左边','←','Left'],['both','两边','↑','Up'],['right','右边','→','Right']].map(([id,name,key,dir])=>
      `<button type="button" class="rise" data-clap="${id}" aria-keyshortcuts="Arrow${dir}"><span aria-hidden="true">${key}</span>${name}</button>`
    ).join('')}
    </div>
   </section>`
 };
 function meet(box){
  const item=current,field=box.querySelector('.crabSill'),board=field.firstChild;
  if(item.print){
   const original=item.print,copy=document.createElement('canvas');
   copy.width=original.width;copy.height=original.height;
   copy.getContext('2d').drawImage(original,0,0);
   copy.id='crabPrint';copy.setAttribute('role','img');copy.setAttribute('aria-label',item.label);
   field.append(copy)
  }
  const line=box.querySelector('[role=status]'),begin=box.querySelector('[data-clap=start]');
  const keys=box.querySelector('.crabHands'),palms=box.querySelector('.crabPalms');
  const name={left:'左边',both:'两边',right:'右边'};
  let order=[],step=0,other='';
  function draw(miss=false){
   const cue=other||order[step];
   line.textContent=!order.length?item.line:!cue?objects.bells[1]:cue==='both'?'两边一起碰。':
    (miss?'扑空了，再试试':other?'还差':'碰一下')+name[cue]+'。';
   if(cue)line.setAttribute('aria-label','第'+(step+1)+'下，'+line.textContent);
   else line.removeAttribute('aria-label');
   sill(board,item,cue,step,miss)
  }
  function play(hand){
   if(!active()||owner!==S||!dlg.open||document.hidden||pet.classList.contains('crabAway')||!box.isConnected)return;
   if(hand==='start'){
    const shift=(item.key.length+round++)%3;
    const seq=['left','both','right'];
    order=seq.slice(shift).concat(seq.slice(0,shift));
    if(round%2===0)order.reverse();
    step=0;begin.hidden=true;keys.hidden=palms.hidden=false;
    draw();focusChoice(keys.children[1]);
    return
   }
   if(keys.hidden||!order[step])return;
   // 两钳一起举时，用一只手也能分别去碰，不限先后和间隔。
   if(order[step]==='both'&&hand!=='both'&&!other){
    other=hand==='left'?'right':'left';draw();return
   }
   if(hand!==order[step]&&hand!==other){draw(true);return}
   other='';
   step++;
   if(!S.sound.all)Q.audio?.snip?.();
   if(step===order.length){
    show(from('bells'));keys.hidden=palms.hidden=true;begin.hidden=false;
    begin.textContent='再碰一次';focusChoice(begin)
   }
   draw()
  }
  box.addEventListener('click',e=>{
   const button=e.target.closest('[data-clap]');
   if(!button)return;
   e.stopPropagation();
   play(button.dataset.clap)
  });
  box.addEventListener('keydown',e=>{
   if(keys.hidden||!hands[e.key]||e.altKey||e.ctrlKey||e.metaKey)return;
   e.preventDefault();
   if(!e.repeat)play(hands[e.key])
  });
  draw()
 }
 const ready=new WeakSet();
 Q.modules.push({hydrate(el){
  if(el!==ins||!active())return;
  const box=el.querySelector('#crabPlay');
  if(box&&current&&!ready.has(box)){ready.add(box);meet(box)}
 }});

})();

