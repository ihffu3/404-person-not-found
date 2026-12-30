'use strict';
// 北栈透光板。黄线分开两次曝光，白框在两张原片上截取完全相同的一格。
(()=>{
 const W=window.QCWorld;
 const width=432,height=182,halfW=32,halfH=24;
 const clamp=(x,low,high)=>Math.max(low,Math.min(high,Math.round(x)));
 // 和 pier() 中的船舱、凳面、衣袖、票心同坐标。看准框心，不按颜色判别。
 const details={
  lightBoat:{old:true,name:'渡船',image:'一排方窗的渡船',other:'江面上的倒影',
   read:'长椅背后，渡船露出一排方窗。',retry:'这一张，江面上只剩倒影。'},
  lightCoat:{old:true,name:'黄雨衣',image:'亮黄色雨衣',other:'空着的灯下',
   quote:'七楼写的「穿黄雨衣的那个」，在灯下。',
   read:'路灯底下，黄色的衣角挡住了栏杆。',retry:'这张灯下空着，再看看另一格。'},
  lightStools:{old:true,name:'红凳',image:'一摞红凳子',other:'栏杆和空地',
   quote:'怪不得七楼问「还看得见路啊？」',
   read:'一只套着一只，摞得比肩膀还高。',retry:'这张没挡住栏杆。另一张挡住了什么？'},
  lightTicket:{old:false,name:'红票',image:'翘起白角的红票',other:'椅面上的木纹',
   read:'票角翘着，露出一点白边。',retry:'这张能看清木纹，那条缝没被挡住。'}
 };
 function subject(x,y,side,kept=false){
  const ticket=side==='R'?234:145;
  if(Math.abs(x-ticket)<=24&&Math.abs(y-140)<=13)return 'lightTicket';
  if(x>=279&&x<=316&&y>=72&&y<=159&&(kept||y>=76))return 'lightStools';
  if(x>=317&&x<=366&&y>=61&&y<=152){
   if(kept||y>=79||y>=64&&x>=326&&x<=352)return 'lightCoat'
  }
  if(x>=169&&x<=263&&y>=55&&y<=100){
   // 船舱左上是对岸的吊臂，只有两根桅杆高过舱顶。旧档夹在边缘的样仍可回看。
   if(kept||y>=84||y>=72&&x>=178&&x<=253||y>=64&&x>=185&&x<=243||x>=202&&x<=232)return 'lightBoat'
  }
  return ''
 }
 // 存档只留实际按过的原片中心。误点、单纯划过分界或读取旧进度均不补记。
 W.lightMarks=(state=S)=>Object.keys(state.river?.flags||{}).filter(key=>{
  if(!owns(details,key))return false;
  const at=state.river.flags[key];
  if(!Number.isInteger(at))return false;
  const x=at%width,y=Math.floor(at/width);
  return x>=halfW&&x<=width-halfW&&y>=halfH&&y<=height-halfH&&subject(x,y,state.side,true)===key
 });
 // 不从屏幕或合成后的分界图取色，移框、改字号和横竖屏都不重采样原片。
 function expose(canvas,old,cx,cy){
  const ctx=canvas.getContext('2d');
  ctx.drawImage(imgSets[old?'old':S.side],cx-halfW,cy-halfH,halfW*2,halfH*2,0,0,canvas.width,canvas.height)
 }
 // 只带回亲手在旧照上留的那格。看过重拍的红票，仍需自己选片。
 W.deskSample=canvas=>{
  if(S.guest||!S.clues.compared)return '';
  const marks=W.lightMarks().filter(key=>details[key].old);
  const flags=S.river.flags,key=marks.includes(flags.lightLast)?flags.lightLast:marks.at(-1);
  if(!key)return '';
  if(canvas)expose(canvas,true,flags[key]%width,Math.floor(flags[key]/width));
  return details[key].name
 };
 const title=key=>key==='lightTicket'?(S.side==='L'?'左端':'右端')+'红票':details[key].name;
 const skyline=['旧照里的江岸','吊机不见了，高楼多了。','重拍时的天际线'];
 // pier() 中吊臂与楼顶占据的范围，按左沿、右沿、最高点排。
 const towers=[[32,38,31],[85,140,36],[140,172,24],[164,201,42],
  [304,319,35],[319,335,26],[336,369,43],[382,397,24]];
 function elsewhere(x,y){
  if(x>=40&&x<=96&&y>=40&&y<79)return ['北栈牌','两张都写着「北栈」，连底下那道白线都对得上。'];
  if(x>=333&&x<=359&&y>=34&&y<=44)return ['路灯','灯罩的边线重合了。'];
  if(Math.hypot(x-281,y-54)<=17)return ['落日','两张都有这轮落日。'];
  if(y<83&&towers.some(([left,right,top])=>x>=left&&x<=right&&y>=top))return skyline;
  if(y<62)return ['晚霞和电线','电线垂下来的弧度没变。'];
  if(y<83)return ['远山','两张都拍到了对岸的山影。'];
  if(x>=80&&x<=288&&y>=102)return ['长椅','两张都有这把长椅，连木纹也对得上。'];
  if(y>=95)return ['栏杆和栈道','栏杆还在原来的位置。'];
  return ['江面','两张都拍到了水光。']
 }
 function sample(old){
  const year=old?'2008':'2023';
  return `<button type="button" class="lightSample" id="light${old?'Old':'New'}">
   <canvas width="${halfW*2}" height="${halfH*2}" aria-hidden="true"></canvas>
   <span><time>${year}</time> <em>留样</em></span></button>`
 }
 function lightTable(old){
  return `<section class="lightTable" aria-label="北栈两次曝光">
   <div class="overpic" style="--split:50%">${pic(true)}${pic()}<i aria-hidden="true"></i>
    <input type="range" id="wipe" min="0" max="100" value="50" aria-label="黄线分界，左面是原件，右面是重拍" aria-describedby="lightHint">
    <button type="button" id="lightGlass" aria-label="白色取景框" aria-describedby="lightHint lightNote">
     <span id="lightFrame"></span></button>
   </div>
   <div class="rvCurtain">
    <button type="button" id="rvThen" class="tool"><time>2008.08.16</time> <span>${old}</span></button>
    <div id="rvEvidence"><span id="rvSeen" role="status"></span><span id="lightHint"></span></div>
    <button type="button" class="tool" id="rvNow"><time>2023.08.16</time> <span>重拍组</span></button>
   </div>
   <div class="lightFilm">
    ${sample(true)}
    <div class="lightCard" id="lightNote" role="status"><small>留样 · 可选</small><b id="lightAsk"></b><span id="lightRead"></span></div>
    ${sample(false)}
    <div id="lightMarks" role="group" aria-label="点留样回看同一处" hidden></div>
   </div>
  </section>`
 }
 function mountLight(track,change){
  const glass=$('lightGlass'),frame=$('lightFrame'),slider=$('wipe'),marks=$('lightMarks');
  const note=$('lightRead'),ask=$('lightAsk'),samples=[$('lightOld'),$('lightNew')];
  let x,y,pick,reported,target;
  function hint(control){
   const keys=control===slider?'拖竖线换图，方向键拨黄线。':control===glass?'方向键移白框，回车选局部。':'点日期换图。';
   $('lightHint').innerHTML=Q.inputHint('拖竖线或点日期换图。',keys)
  }
  for(const control of [slider,glass]){
   control.onfocus=()=>hint(control);
   control.onblur=()=>hint()
  }
  function feedback(key='',wrong='',far=false){
   const full=marks.querySelectorAll('[data-mark]').length===4;
   const message=key||(far?wrong||'skyline':full?'':wrong);
   if(reported===message)return;
   reported=message;
   if(key){
    ask.textContent=(details[key].old?'2008':'2023')+' · '+title(key);
    const fromReply=hasRead('quote')&&oldPhotoVia('')==='quote';
    note.textContent=(full?'四处已收齐。':'')+((fromReply&&details[key].quote)||details[key].read)
   }else if(full){
    ask.textContent='四处留样已收齐';
    note.textContent=far?'对岸也变了，'+(wrong||skyline[1]):'点小图回看。'
   }else if(far){
    ask.textContent='对岸也变了';
    note.textContent=(wrong||skyline[1])+'留样只看近处。'
   }else{
    ask.textContent='江面和栈道上，什么只拍到一次？';
    note.textContent=wrong||'点图移动白框，再点有它的那格。'
   }
   note.parentElement.dataset.ink=key||full?'saved':far?'':wrong?'retry':''
  }
  function aim(cx,cy){
   x=clamp(cx,halfW,width-halfW);y=clamp(cy,halfH,height-halfH);
   frame.style.left=(x-halfW)/width*100+'%';frame.style.top=(y-halfH)/height*100+'%';
   let saved='';
   for(const button of marks.querySelectorAll('[data-mark]')){
    const id=button.dataset.mark,selected=track[id]===y*width+x;
    button.setAttribute('aria-pressed',String(selected));
    if(selected)saved=id
   }
   target=saved||subject(x,y,S.side);
   const part=details[target],background=part?null:elsewhere(x,y);
   samples.forEach((btn,i)=>{
    const old=i===0,kept=!!saved&&part.old===old;
    expose(btn.querySelector('canvas'),old,x,y);
    const label=part?(part.old===old?part.image:part.other):(!old&&background[2])||background[0];
    btn.setAttribute('aria-label',(old?'2008':'2023')+' 年局部，'+label+(kept?'，已留样':background===skyline?'，远景':'，点按留样'));
    btn.toggleAttribute('data-kept',kept);
    const status=btn.querySelector('em'),text=kept?'已留':background===skyline?'远景':'留样';
    if(status.textContent!==text)status.textContent=text
   });
   feedback(saved,'',background===skyline)
  }
  function restore(key){
   const at=track[key];
   aim(at%width,Math.floor(at/width));
   // 只在留样和主动回看时避开白框。普通移框、拨动黄线互不牵动。
   const margin=halfW+4;
   slider.value=details[key].old?Math.max(+slider.value,Math.ceil((x+margin)*100/width)):
    Math.min(+slider.value,Math.floor((x-margin)*100/width))
  }
  function remember(key){
   const at=track[key];
   let button=marks.querySelector('[data-mark='+key+']');
   if(!button){
    button=document.createElement('button');button.type='button';button.dataset.mark=key;
    button.innerHTML=`<canvas width="${halfW*2}" height="${halfH*2}" aria-hidden="true"></canvas><span>${title(key)}</span>`;
    button.title='重看留样，'+title(key);button.setAttribute('aria-label',button.title);
    button.onclick=()=>{track.lightLast=key;restore(key);change();persist(false)};
    if(marks.hidden){
     marks.innerHTML='<span class="lightEmpty" aria-hidden="true"></span>'.repeat(4);
     marks.hidden=false
    }
    marks.querySelector('.lightEmpty').replaceWith(button)
   }
   expose(button.querySelector('canvas'),details[key].old,at%width,Math.floor(at/width))
  }
  function take(old){
   const key=target;
   if(!key){
    const background=elsewhere(x,y);
    if(background===skyline)return feedback('',old?'旧照里还有吊机。':'重拍时多了高楼。',true);
    return feedback('',background[1])
   }
   if(details[key].old!==old)return feedback('',details[key].retry);
   track[key]=y*width+x;track.lightLast=key;
   remember(key);restore(key);change('sample')
  }
  samples[0].onclick=()=>take(true);samples[1].onclick=()=>take(false);
  frame.style.width=halfW*2/width*100+'%';frame.style.height=halfH*2/height*100+'%';
  const saved=W.lightMarks();
  saved.forEach(remember);
  if(saved.length)restore(saved.includes(track.lightLast)?track.lightLast:saved[0]);
  else aim(69,57);
  // 取景框可以拿住边角拖。按在黄线附近先等一小段位移，轻点仍可取线下的物件。
  Q.dragSurface(glass);
  glass.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   const r=glass.getBoundingClientRect(),cx=(e.clientX-r.left)*width/r.width,cy=(e.clientY-r.top)*height/r.height;
   const held=Math.abs(cx-x)<=halfW&&Math.abs(cy-y)<=halfH;
   pick={id:e.pointerId,r,x:held?x:cx,y:held?y:cy,u:e.clientX,v:e.clientY,
    line:!held&&Math.abs(e.clientX-r.left-slider.value*r.width/100)<10};
   glass.setPointerCapture(e.pointerId);
   if(!held&&!pick.line)aim(cx,cy)
  };
  glass.onpointermove=e=>{
   if(e.pointerId!==pick?.id)return;
   const dx=e.clientX-pick.u,dy=e.clientY-pick.v;
   if(!pick.moved){
    if(Math.hypot(dx,dy)<4)return;
    // 从船舱往椅面竖着找，也可能正好按中分界。只有横拨黄线才切片。
    if(Math.abs(dy)>Math.abs(dx))pick.line=false;
    pick.moved=true
   }
   if(pick.line){
    const previous=slider.value;
    slider.value=(e.clientX-pick.r.left)/pick.r.width*100;
    if(slider.value!==previous)change('slide')
   }else aim(pick.x+dx*width/pick.r.width,pick.y+dy*height/pick.r.height)
  };
  glass.onpointerup=e=>{
   if(e.pointerId!==pick?.id)return;
   if(!pick.moved)aim((e.clientX-pick.r.left)*width/pick.r.width,(e.clientY-pick.r.top)*height/pick.r.height);
   else if(pick.line)persist(false);
   pick=null
  };
  glass.onpointercancel=glass.onlostpointercapture=()=>{pick=null};
  glass.onkeydown=e=>{
   const step=e.shiftKey?1:10,dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
   if(!dir)return;
   e.preventDefault();e.stopPropagation();aim(x+dir[0]*step,y+dir[1]*step)
  };
  glass.onclick=e=>{if(!e.detail)samples[0].focus()}
 }
 W.study=()=>{
  if(!evidencePath()&&!S.clues.path)return modal('北栈　/　找旧图',`<p>今天的图有了。旧帖当时用哪张？</p><div class="choices">${a('quote','看 7 楼的小图　↗','primary')}${a('photo-4','读 5 楼　↗')}${a('offline','晚报图袋　↗')}</div>`);
  const old=W.photoSource(),view=!!(S.clues.compared||S.clues.path||S.clues.pair);
  const missing=evidencePath()&&oldPhotoVia('')?missingPhotos():null;
  const collect=missing?b('pair',!missing.length?'看已夹的两张':missing.length===2?'夹两张原图':missing[0].image?'补夹旧图':'补夹新图'):a('quote','到 7 楼核对原件');
  modal('北栈　/　透光板',`${lightTable(old)}
   <div class="rvFind" id="ticketKeep" hidden><div>同一个图址　<kbd>/beizhan/<wbr>today.jpg</kbd></div>
    <div class="choices">${collect}${here().id==='ledger'?b('close','回交接簿','','primary'):a('ledger','查交接簿　↗','primary')}</div></div>`,'big ticketOverlay');
  const slider=$('wipe'),track=S.river.flags;
  const change=kind=>{
   const x=+slider.value;
   slider.parentElement.style.setProperty('--split',x+'%');
   slider.setAttribute('aria-valuetext',x===100?'2008 年全图':x===0?'2023 年全图':'旧图在左 '+x+'%，新图在右 '+(100-x)+'%');
   $('rvThen').setAttribute('aria-pressed',String(x===100));
   $('rvNow').setAttribute('aria-pressed',String(x===0));
   if(kind){
    if(x===100||kind!=='date')track.sawOld=true;
    if(x===0||kind!=='date')track.sawNew=true
   }
   const left=track.sawOld||view,right=track.sawNew||view;
   $('rvSeen').textContent=left&&right?'':left?'再看重拍照':right?'再看旧照':'';
   const solved=left&&right;
   if(solved&&kind&&(flag('compared')||kind==='sample')){
    track.photoVia=oldPhotoVia('');badge();Q.audio?.snip?.();
    if(here().id==='ledger'||paper.querySelector('.ticketPost .rise[data-act=compare]')){
     const review=oldFocus?.closest('.ticketAddress');
     refresh();
     // 初次对照后回到下一步，复看则回到图址旁的留样。登记已经翻开时也要能回去。
     if(!oldFocus?.isConnected)oldFocus=(review&&paper.querySelector('.ticketAddress [data-act=compare]'))||
      paper.querySelector('[data-w=replacement],.ticketPost .rise')||paper.querySelector('#r-ledger [data-act=compare]')
    }
   }
   $('ticketKeep').hidden=!solved;
   if(kind&&kind!=='slide')persist(false)
  };
  // 用鼠标拨到任一端后，可接着按方向键微调。键盘选日期保留原有的 Tab 顺序。
  for(const [button,value] of [[$('rvThen'),100],[$('rvNow'),0]]){
   button.onclick=e=>{
    slider.value=value;change('date');
    if(e.detail&&e.pointerType==='mouse')slider.focus({preventScroll:true})
   }
  }
  slider.oninput=()=>change('slide');
  slider.onchange=()=>persist(false);
  mountLight(track,change);change();slider.focus({preventScroll:true})
 };
 W.freshAlbum=()=>{
  const list=ins.querySelector('.folder'),tools=ins.querySelector('.scrap-tools');
  if(list&&tools){
   for(const k of ['.pin-zone','.rest-head','[data-go=correction]'])ins.querySelector(k)?.setAttribute('hidden','');
   for(const card of list.querySelectorAll('.scrap')){
    const item=S.clips[+card.dataset.drag];
    if(!item||item.image==null||item.x!=null||!['old','now'].includes(item.id))continue;
    card.classList.add('rvSnap');
    const info=document.createElement('details');
    info.innerHTML='<summary>出处与版本</summary>';
    info.append(...card.querySelectorAll(':scope>small'));
    card.append(info);
    const label=card.querySelector('.scrap-top b');
    if(label)label.textContent=item.image===1?'2008 · 留底的黄雨衣':'2023 · 红票在'+((item.side||S.side)==='L'?'左':'右')
   }
   const ledger=tools.querySelector('[data-go=ledger]');
   if(ledger)ledger.textContent='查图栏交接簿　↗'
  }
 };
})();
