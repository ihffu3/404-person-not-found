'use strict';
// 先按刊出的七字排一行，再松开一格。天头上的笔记只在玩家把原件找回来后出现。
(()=>{
 const W=QCWorld,{button:key,flags:f}=W;
 W.pack.leadType=['一枚「拍」字铅印','油墨还没干。把它放回原来的位置，题目里就多了一个拿相机的人。'];
 const metal=['穿','拍','找','借'],printed='找黄雨衣的姑娘',original='找拍黄雨衣的姑娘';
 const num=(n,last)=>Number.isInteger(n)&&n>=0&&n<=last?n:-1;
 const selected=()=>num(f().slug,metal.length-1),gap=()=>num(f().gap,printed.length);
 // 四版都核妥，带原件来抽字。已经放上去的试排铅字留在原位。
 const carried=()=>Q.titleTimelineDone()&&gap()<0&&selected()<0;
 const folded=()=>Q.foldHead()&&!carried();
 const valid=()=>here().id==='proof'&&!S.guest&&!S.ending&&!Q.practicing?.()&&oldTitle()&&!S.clues.proof;
 const lever=(id,txt,sel,cls,props='')=>key(id,txt,cls,`aria-pressed="${sel}" ${props}`);
 const erase=()=>num(S.story.erase,7);
 // 只存字架和格号。错样按当时排的字重印，不往题签、摘录或沿革里写猜想。
 function sample(lift,pos,s=-1){
  if(pos<0||!lift&&s<0)return null;
  const word=lift?original.slice(0,pos)+original.slice(pos+1):printed.slice(0,pos)+metal[s]+printed.slice(pos);
  const side=word===printed||word==='找穿黄雨衣的姑娘'?'coat':word===original?'camera':'';
  const note=side==='coat'?'镜头里，谁身上有雨衣？':side==='camera'?'镜头后，谁按的快门？':
   lift?'':
   pos===1?s===2?'两个「找」挨在了一起。':'读成了找借雨衣的人。':
   pos===0?'「找」前面多了个「'+metal[s]+'」。':pos===7?'「姑娘」后面还跟着「'+metal[s]+'」。':
   '「'+printed[pos-1]+'」和「'+printed[pos]+'」被隔开了。';
  return {word,note,side,lift,code:(lift?32:s*8)+pos,match:word===(lift?printed:original)}
 }
 const current=()=>folded()?sample(false,gap(),selected()):sample(true,erase());
 function lastMiss(){
  const code=num(f().typeTest,39);
  if(code<0)return f().trial?current():null;
  if(code>=32&&folded())return null;
  return sample(code>=32,code%8,Math.floor(code/8))
 }
 // 只画题目里的两个位置，不借用任何人的相片。
 function sight(side){
  if(!side)return '';
  const rear=side==='camera';
  return `<svg class="rvSight" data-side="${side}" viewBox="0 0 90 25" width="180" height="50" shape-rendering="crispEdges" aria-hidden="true">
   <rect width="90" height="25" fill="#2d293b"/>
   <path fill="#555068" d="M26 11h8V9h9V7h8V5h8V3h4v19h-4v-2h-8v-2h-8v-2h-9v-2h-8z"/>
   <path fill="#b3a9b2" d="M33 12h3v1h-3zm6 0h3v1h-3zm6 0h3v1h-3zm6 0h3v1h-3zm6 0h3v1h-3z"/>
   <g opacity="${rear?1:.68}">
    <path fill="#141429" d="M9 7h4V5h7v2h3v3h3V8h2v10h-2v-2h-3v3H9z"/>
    <path fill="#87b6c3" d="M10 8h4V6h5v2h3v10H10zM23 11h3v4h-3zM27 9h1v8h-1z"/>
    <path fill="#f8eed6" d="M10 8h12v2H10zM14 6h5v1h-5z"/>
    <path fill="#394359" d="M11 12h7v5h-7zM19 11h2v7h-2z"/>
    <path fill="#ed8158" d="M11 9h2v2h-2z"/>
   </g>
   <g opacity="${rear ? .66 : 1}">
    <path fill="#141429" d="M69 4h5v1h2v3h2v2h2v3h2v4h-4v4H65v-4h-4v-4h2v-3h2V8h2V5h2z"/>
    <path fill="#ecac46" d="M69 5h5v1h1v3h2v2h2v3h2v2h-4v-3h-1v7H66v-7h-1v3h-3v-2h2v-3h2V9h2V6h1z"/>
    <path fill="#fff393" d="M69 5h5v1h-5zM68 6h1v3h-1zM66 9h2v2h-2zM67 11h3v8h-3zM73 11h2v8h-2z"/>
    <path fill="#86513a" d="M70 7h3v3h-3zM71 10h1v10h-1z"/>
   </g>
   <path transform="translate(${rear?4:57},2)" fill="#fff6d4" d="M0 0h7v1H1v5H0zm22 0h7v6h-1V1h-6zM0 15h1v5h6v1H0zm28 0h1v6h-7v-1h6z"/>
  </svg>`
 }
 // 只在玩家试过的位置留缝。原刊仍是七个字，空铅不参与核印。
 function letters(word,mark=-1,space=-1){
  const line=[...word].map((ch,i)=>i===mark?`<strong class="rvPressed">${ch}</strong>`:`<span class="rvSort">${ch}</span>`);
  if(space>=0)line.splice(space,0,'<i class="rvSpace" aria-hidden="true"></i>');
  return line.join('')
 }
 const strip=(word,...args)=>`<div class="rvLetterStrip" role="img" aria-label="${word}">${letters(word,...args)}</div>`;
 function slip(visible){
  const sub=S.clues.sub;
  const title=sub?'订阅信　/　0817 号':'节目单　/　背页剪贴';
  if(S.clues.proof&&!oldTitle())return '<aside class="rvTitleSlip"><b>3716　旧校对记录</b><p>此前已核，来源未留存。</p></aside>';
  const copies=oldTitle()?[]:Q.titleCopies();
  if(copies.length){
   const name=k=>k==='sub'?'订阅信':'节目单背页';
   const compare=hasRead('seek')?copies.map(k=>b('carryTitle','用'+name(k)+'核原题',k,'primary')).join(''):
     a('seek','去看 3716 原帖 ↗','primary');
   return `<aside class="rvTitleSlip rvTitleRead">
    <b>${copies.map(name).join('、')}　原题已读</b>
    <p>${hasRead('seek')?'两边都翻过了，核一核首发记录。':'还缺 3716 原帖，先核发帖人和原话。'}</p>
    ${compare}
    <div>${a('sub','订阅信 ↗')}${a('print','节目单背页↗')}</div></aside>`
  }
  if(!oldTitle())return `<aside class="rvTitleSlip"><b>3716　原件待核</b>
    <p>拿当年的八字题签来对印。</p>
    <div>${a('sub','订阅信 ↗')}　${a('print','节目单背页 ↗')}</div></aside>`;
  return `<aside class="rvTitleSlip"><b>${title}</b>
   <time>首发　2008.08.17 08:36</time>
   <time>${sub?'寄出　2008.08.17 08:37':'剪存　2008.08.18 15:40'}</time><hr>
   <span>失物版　№ 3716</span>
   ${S.clues.proof?'':visible?`<strong>${original}</strong>`:key('unsealTitle','翻开原题','rvFoldedTitle')}
   <p>${esc(R.seek.text)}</p>${a(sub?'sub':'print','查看原件 ↗')}</aside>`
 }
 function waste(miss,older){
  const ref=miss.lift?printed:original,offsets=[];
  const text=[...miss.word].map((ch,i)=>{
   if(ref[i]===ch)return ch;
   offsets.push(i+1);return '<mark>'+ch+'</mark>'
  }).join('');
  const where=offsets[0]+(offsets.length>1?'–'+offsets.at(-1):'');
  const side=miss.side==='coat'?'镜头里 · ':'';
  return `<div class="rvWaste"><b>${older?'上次试印':'试印'}　${text}</b>
   ${side}<em><span>第 ${where} 格</span>仍有出入。</em></div>`
 }
 function impression(attempt,lift){
  const miss=lastMiss(),failed=miss&&!miss.match,same=failed&&miss.code===attempt?.code;
  const read=attempt?'<b>'+(lift?'抽去一字':'试排')+'　'+attempt.word+'</b>'+attempt.note:
   lift?'抽去哪一个字，才和报题一样？':gap()>=0?'再拣一枚铅字。':
   selected()<0?'拣一枚铅字，点格子试排。':'把「'+metal[selected()]+'」放在哪一格？';
  const hint='向右推墨，也可点按',label=lift?'与七格核印':'压上原件核印';
  return `<div class="rvImprint"><div class="rvReading" role="status" id="rvReading">${same?waste(miss,false):read}</div>
   ${key('impress',lift?'七格核印':'原件核印','primary rvRoller',`aria-label="${label}，${hint}" title="${hint}" aria-describedby="rvReading" ${attempt?'':'disabled'}`)}
   ${failed&&!same?waste(miss,true):''}</div>`
 }
 const windowStrip=(attempt,hint)=>`<div class="rvSpecimen" aria-hidden="true">${sight(attempt?.side)||hint}</div>`;
 function trials(){
  const s=selected(),g=gap(),attempt=current();
  const glyphs=metal.map((ch,i)=>lever('slug:'+i,ch,i===s,'rvSlug',`aria-label="铅字 ${ch}"`)).join('');
  const line=attempt?.word||printed.slice(0,Math.max(0,g))+'□'+printed.slice(Math.max(0,g));
  const slots=[...line].map((ch,i)=>{
   const spot=i===7?'末尾':'「'+printed[i]+'」前';
   return lever('gap:'+i,g<0?'＋':ch,g===i,'rvGap',`aria-label="第 ${i+1} 格，${spot}插入${s<0?'铅字':metal[s]}"`)
  }).join('');
  return `<div class="rvLetterStrip rvTrial${attempt?' rvSet':''}" aria-label="试排的八格题签">${slots}</div>
    <div class="rvGalley rvRack" aria-label="铅字架">${glyphs}${windowStrip(attempt,'↑ 拖字入格')}</div>
    ${impression(attempt,false)}`
 }
 function overlay(){
  const i=erase(),attempt=current();
  const row=[...original].map((ch,j)=>b('erase',ch,j,'rvGap',`aria-pressed="${i===j}" aria-label="试取第 ${j+1} 字 ${ch}"`)).join('');
  return `<div class="rvLetterStrip rvOverlay">${row}</div>
   <div class="rvGalley"><div class="rvTakeTray"><b>${original[i]||''}</b>取字槽</div>${windowStrip(attempt,'↓ 拖下或点取')}</div>
   ${impression(attempt,true)}`
 }
 function afterPrint(){
  const c=S.clues;
  if(S.ending)return a('correction','回看付印结果 ↗');
  const desk=c.fold?'topic':'copies';
  const label=c.fold?(hasRead(desk)?'回向晚的清样':'去核向晚的清样'):(hasRead(desk)?'回到剪报桌':'去剪报桌查“失踪”');
  const task=S.story.caption?'':a(desk,label+' ↗','primary');
  const next=c.consent?(canSend()?(S.story.caption?a('release','回发稿桌 ↗','primary'):''):a(c.catalog?'deck':'register',c.catalog?'回电台 ↗':'查原带目录 ↗')):
   received('request')?b('mail','看代转回执','request','jump'):a('relay','给原楼主写信 ↗');
  const question=c.consent?(S.story.caption?'':'她写来的话，只留在信箱里。'):received('request')?'重楼已经把信转出去了。':
   c.number||positionOK()?'这句话现在能递到原楼主那儿吗？':'这张照片是谁拍的，查到了吗？';
  return `<div class="rvFollow">${question?'<p>向晚　“'+question+'”</p>':''}
    <div class="choices">${task}${next}${!c.consent&&!received('request')&&!c.number?a('claim','翻取片条 ↗'):''}</div></div>`
 }
 function frame(){
  const locked=!!S.clues.proof,known=!folded(),have=!!oldTitle();
  const dated=Q.titleTimelineDone()&&!locked;
  const heading=`<div class="rvPressHead"><span>2011　付印</span>
   ${dated?'<b class="rvTimelineSeal" role="status">四版已核</b>':''}
   <span>00:12 向晚缩题　·　00:41 值班编辑添图注</span></div>`;
  const space=locked?1:!have?-1:known?erase():gap();
  const task=locked?`${strip(original,1)}
   <div class="rvStamped" role="status">
    <div>${sight('coat')}<span>少了一个“拍”，<span>读起来像在找镜头里的人。</span></span></div>
    <div>${sight('camera')}<strong>补回这个“拍”，<span>找的是镜头后面的人。</span></strong></div>
   </div>`:known?overlay():trials();
  const missing=locked&&Q.missingEdition();
  const edition=missing==='reprint'?a('reprint','对照 08:25 港口快讯 ↗'):a('source','查看刊成的 B4 ↗');
  const sorting=['sub','print'].some(k=>S.tasks.inquiry?.[k]?.line?.length);
  const trail=Q.titleTimelineDone()?`<details class="rvProofTrail" data-expand="proof/trail" ${here().open?.includes('proof/trail')?'open':''}>
    <summary>四版题名沿革 · 已核对</summary><ol class="rvHeadlineTrail">${Q.titleHistory()}</ol></details>`:
    have&&!S.ending&&(!missing||sorting)?Q.titleLink():'';
  return `${heading}
   <div class="rvTypeGrid"><section>${strip(printed,-1,space)}
   ${have||locked?`<div class="rvPressHead"><span>2008　${locked?'八字原题':known?(carried()?'带来的八字原题':'原件对印'):'八格试排'}</span>${locked?'<b class="rvSeal">校讫 · 2023.08.17</b>':''}</div>${task}`:''}
   </section>${slip(known)}</div>
   <div class="rvTypeFoot">${trail}${edition}</div>
   ${locked?afterPrint():''}`
 }
 W.typestick=()=>`<section class="rvType" aria-label="B4 排字单">${frame()}</section>`;
 function redraw(id,selector){
  const el=paper.querySelector('.rvType');
  if(!el)return;
  el.innerHTML=frame();
  const focus=el.querySelector(selector||'[data-w="'+id+'"]');
  if(focus)focusChoice(focus);
  if(id==='impress'){
   const proof=el.querySelector('.rvImprint');
   if(!W.still())proof.querySelector('.rvWaste')?.classList.add('rvFreshInk');
   if(proof.offsetHeight<paper.clientHeight){
    proof.scrollIntoView({block:'nearest',inline:'nearest'});
    // Edge 认为整张错样已露出时，nearest 会忽略给下一张试排纸留的下边距。
    const margin=parseFloat(getComputedStyle(proof).scrollMarginBottom);
    const room=paper.getBoundingClientRect().bottom-proof.getBoundingClientRect().bottom;
    if(room<margin&&proof.offsetHeight+margin<paper.clientHeight)paper.scrollTop+=Math.ceil(margin-room)
   }
  }
  setDutyNote();persist(false)
 }
 for(const [id,max] of [['slug',3],['gap',7]])W.moves[id]=val=>{
  if(!valid()||!folded()||num(+val,max)<0)return;
  f()[id]=+val;f().trial=false;Q.audio?.tapeSwitch?.();redraw(id+':'+val)
 };
 W.liftLetter=val=>{
  if(!valid()||folded()||num(+val,7)<0)return;
  S.story.erase=+val;f().trial=false;
  Q.audio?.tapeSwitch?.();redraw('',`[data-act=erase][data-val="${+val}"]`)
 };
 W.handlers.unsealTitle=()=>{
  if(!valid()||!folded())return;
  S.story.sawFullTitle=true;f().trial=false;redraw('','[data-act=erase]')
 };
 W.handlers.impress=()=>{
  if(!valid())return;
  const attempt=current();
  if(!attempt)return;
  Q.audio?.snip?.();
  if(!attempt.match){
   f().typeTest=attempt.code;
   if(!attempt.lift&&attempt.side==='coat')f().typeWear=true;
   f().trial=true;redraw('impress');return
  }
  delete f().typeTest;
  f().typeMethod=attempt.lift?'lift':'set';
  S.story.erase=1;S.story.sawFullTitle=true;f().trial=false;f().got_leadType=true;
  flag('proof');refresh();
  if(!W.still())paper.querySelector('.rvSeal')?.classList.add('rvFreshInk');
  const stamp=paper.querySelector('.rvStamped');
  if(stamp){stamp.tabIndex=-1;focusChoice(stamp)}
 };
 // 拿起的是反字，落到纸上才是正字。悬停时松开七格，松手才记位置。
 function pickUp(btn,desk){
  const lift=btn.dataset.act==='erase',index=+btn.dataset.val;
  const s=btn.matches('.rvSlug')?+btn.dataset.w.split(':')[1]:selected();
  const sheet=desk.querySelector('.rvLetterStrip'),viewer=desk.querySelector('.rvSpecimen');
  const slots=[...desk.querySelectorAll('.rvTrial .rvGap')];
  const before=slots.map(el=>el.textContent),view=viewer.innerHTML,line=sheet.innerHTML;
  const lead=document.createElement('i');
  lead.className='rvFloat';lead.setAttribute('aria-hidden','true');
  lead.textContent=lift?original[index]:metal[s];desk.appendChild(lead);
  let aim=null;
  function preview(el){
   if(aim===el)return;
   aim?.classList.remove('aim');aim=el;
   if(!el){
    sheet.innerHTML=line;viewer.innerHTML=view;
    slots.forEach((slot,i)=>slot.textContent=before[i]);return
   }
   el.classList.add('aim');
   const pos=lift?index:+el.dataset.w.split(':')[1],draft=sample(lift,pos,s);
   sheet.innerHTML=letters(printed,-1,pos);
   slots.forEach((slot,i)=>slot.textContent=draft.word[i]);
   viewer.innerHTML=sight(draft.side)||(lift?'松手抽字':'松手落字')
  }
  return {
   move(e){
    const rect=desk.getBoundingClientRect(),half=lead.offsetWidth/2;
    lead.style.left=Math.max(half,Math.min(e.clientX-rect.left,rect.width-half))+'px';
    lead.style.top=Math.max(0,Math.min(e.clientY-rect.top,rect.height))+'px';
    const hit=document.elementFromPoint(e.clientX,e.clientY)?.closest(lift?'.rvTakeTray':'.rvTrial .rvGap');
    preview(hit&&desk.contains(hit)?hit:null)
   },
   finish(apply){
    const drop=aim;preview(null);lead.remove();
    if(!apply||!drop)return;
    if(lift)W.liftLetter(index);
    else{f().slug=s;W.moves.gap(drop.dataset.w.split(':')[1])}
   }
  }
 }
 function roll(btn,desk,x){
  const r=btn.getBoundingClientRect(),travel=Math.max(30,Math.min(r.width*.73,r.right-x-r.width*.08));
  const slots=[...desk.querySelectorAll('.rvGap')];
  let wet=0;
  return {
   move(e){
    const inside=e.clientY>=r.top-16&&e.clientY<=r.bottom+16;
    const ink=inside?Math.max(0,Math.min(1,(e.clientX-x)/travel)):0;
    wet=Math.round(ink*slots.length);
    btn.style.setProperty('--ink',wet===slots.length?1:ink);
    slots.forEach((slot,i)=>slot.classList.toggle('rvWet',i<wet))
   },
   finish(apply){
    btn.style.removeProperty('--ink');slots.forEach(slot=>slot.classList.remove('rvWet'));
    if(apply&&wet===slots.length)W.handlers.impress()
   }
  }
 }
 // 只接管拖动。原来的点按、空格键、回车和辅助功能激活走同一组命令。
 const movable='.rvType :is(.rvSlug,.rvSet .rvGap[aria-pressed=true],.rvOverlay .rvGap,.rvRoller:enabled)';
 paper.addEventListener('pointerdown',e=>{
  const btn=e.target.closest(movable);
  if(!btn||!e.isPrimary||e.button!==0||!valid())return;
  const desk=btn.closest('.rvTypeGrid>section'),id=e.pointerId;
  const events=new AbortController(),opts={signal:events.signal};
  let action;
  function move(ev){
   if(ev.pointerId!==id)return;
   if(!action){
    if(Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<6)return;
    action=btn.matches('.rvRoller')?roll(btn,desk,e.clientX):pickUp(btn,desk);
    btn.classList.add('rvHeld')
   }
   action.move(ev)
  }
  function finish(ev){
   if(ev.pointerId!==undefined&&ev.pointerId!==id)return;
   events.abort();
   if(btn.hasPointerCapture(id))btn.releasePointerCapture(id);
   if(!action&&ev.type==='pointerup')return;
   btn.classList.remove('rvHeld');
   // 有些触屏松手后还会给原位补发一次 click，不能穿到换上的新纸。
   const block=new AbortController();
   window.addEventListener('click',tap=>{
    if(tap.detail&&tap.target.closest('.rvType')){tap.stopImmediatePropagation();tap.preventDefault()}
    block.abort()
   },{capture:true,signal:block.signal});
   window.addEventListener('pointerdown',()=>block.abort(),{capture:true,signal:block.signal});
   action?.finish(ev.type==='pointerup'&&btn.isConnected&&valid())
  }
  Q.dragSurface(btn);btn.setPointerCapture(id);
  btn.addEventListener('pointermove',move,opts);
  // 换页或按键重绘可能先移走原按钮。即使如此也要结束这次手势。
  for(const type of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(type,finish,opts);
  window.addEventListener('blur',finish,opts);
  window.addEventListener('keydown',key=>{if(key.key==='Escape')finish(key)},opts)
 });
 paper.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  const btn=e.target.closest('.rvType :is(.rvGap,.rvSlug)');
  if(!btn||!valid())return;
  e.preventDefault();
  const next=e.key==='ArrowLeft'?btn.previousElementSibling:btn.nextElementSibling;
  if(next?.matches('.rvGap,.rvSlug'))next.click()
 });
})();
