'use strict';
// 夜校读卡器。两张署名按同一列的首位划齐，照片中是谁留给本人回答。
(()=>{
 const W=QCWorld,{prop,flags:f,road,main,button:b,slip,row}=W;
 const tab=(id,txt)=>main('page:'+id,txt);
 const say=(title,text,...actions)=>W.pop(title,slip(text)+row(...actions),'rvLow');
 const views={seek:'失物版 3716','claim-1':'L62 取片留言',errata:'勘误第 42 条附签'};
 const has=id=>id==='seek'?!!S.clues.memberSeek:S.clues.memberSlip===id||S.story[id==='errata'?'sawErrata':'sawClaim']===true;
 const current=()=>S.story.parcel?.proof||S.clues.memberSlip;
 const available=()=>['claim-1','errata'].filter(has);
 const chosen=()=>available().includes(f().compareId)?f().compareId:available().includes(current())?current():available()[0];
 function signed(id){
  const r=R[id],title=r.renew?'3716 · 续挂回执':views[id];
  const holes=[...r.member].map(x=>`<i style="--hole:${+x}">${x}</i>`).join('');
  return `<div class="rvRegistry"><div><small>${title}　<time>${esc(r.at.replaceAll('-','.'))}</time></small>
    <b class="rvCardName">${esc(r.author)}${id==='seek'&&!Q.knowsDoor()?'　'+a('missing','她的旧小屋 ↗'):''}</b><div>${esc(r.text)}</div></div>
    <div class="rvPunch" role="img" aria-label="会员号 ${esc(r.member)}">${holes}</div></div>`
 }
 function others(id){
  return available().filter(other=>other!==id).map(other=>b('idChoose:'+other,'换看'+views[other],'jump')).join('')
 }
 const multiple=()=>S.clues.memberSeek&&available().length;
 const locked=()=>received('request')||received('return')||S.clues.consent||S.ending;
 function resumeLetter(){
  const step=Q.relayStep(),mail=step.action==='mail'?Q.parcelButton(step):'';
  const cls=mail?'jump':'primary';
  return mail+(here().id==='relay'?b('foldParcel','回代转单',cls):a('relay','看代转单 ↗',cls))
 }
 function reader(focus=''){
  if(S.guest||practice)return;
  const c=S.clues,id=c.number&&locked()?current():chosen();
  const checked=c.number&&id===current();
  if(!multiple()&&!c.number){
   const card=c.memberSeek?'seek':id;
   modal('旧站会员卡',`<section class="rvReader">${card?signed(card):''}<p>版主重楼按会员号留了索引，还有一处署名可对。</p>
    <div class="choices">${c.memberSeek?a('claim-1','看 L62 取片留言 ↗','primary')+a('errata','或看勘误第 42 条来函 ↗'):a('seek',Q.hasPostNumber()?'看 3716 原楼 ↗':'看北栈失物启事 ↗','primary')}
     ${a('relay',hasRead('relay')?'回代转单 ↗':'看代转单 ↗')}</div></section>`);return
  }
  if(!id||!owns(views,id)){
   modal('已核署名','<p>此前已核，来源未留存。</p>'+a('relay','看代转进度 ↗'));return
  }
  const confirmed=id==='errata'?'附签只证明这位会员向晚报写过信。':'「抱凳子的是我」是取片人当年的自述。';
  modal('旧站会员卡　/　并排核署名',`<section class="rvReader">
   <h2>${checked?'两个地方，都是这个号。':'两处署名，是同一个账号吗？'}</h2>
   ${signed('seek')}
   <div id="rvRolling">${signed(id)}</div>
   ${checked?`<p class="rvReadHint">${confirmed}</p>`:`<p class="rvReadHint">${c.number?'核准后将换用这张代转凭据。':'凭哪一栏核实？点下方选项，或拖动穿孔号码叠卡。'}</p>${checkRail()}`}
   <div class="choices">${checked?resumeLetter():''}
   ${locked()?'':others(id)}${checked?a(id,'重读这处署名 ↗'):''}</div></section>`,'rvProofWindow');
  if(!checked)guidePlate();
  if(focus)focusChoice(ins.querySelector(`[data-w="${focus}"]`)||ins.querySelector('.choices button'))
 }
 function readCard(id){
  const c=S.clues;
  if(id==='seek')flag('memberSeek');
  if(['claim-1','errata'].includes(id)){
   S.story[id==='errata'?'sawErrata':'sawClaim']=true;
   if(!c.number){c.memberSlip=id;f().compareId=id}
  }
 }
 W.showMember=id=>{
  if(S.guest||practice||!R[id]?.member)return;
  const r=R[id],c=S.clues;
  readCard(id);
  const receipt=r.renew&&r.page==='seek';
  let next;
  const alternate=c.number&&id!==current()&&available().includes(id);
  if(c.number)next=`<p>已核　${esc(Q.relaySource())}</p>${alternate&&!locked()?
   matchLink('拿这张和首帖对照',id):matchLink(alternate?'回看已核的两张卡':'对照两处署名原文')}${a('relay','看代转单 ↗')}`;
  else if(multiple())next=matchLink('看原文，核对署名')+a('relay',hasRead('relay')?'回代转单 ↗':'看代转单 ↗');
  else if(c.memberSeek)next=a('claim-1','去看取片留言原帖 ↗','primary')+a('errata','或看勘误第 42 条来函 ↗');
  else if(receipt&&!locked())next=Q.parcelButton({action:'member',value:'seek',label:'翻首帖会员卡'});
  else next=a('seek',Q.hasPostNumber()?'去看 3716 原楼 ↗':'去看北栈失物帖 ↗','primary');
  const note=receipt?(c.memberSeek?'首帖的署名已经夹好了。再翻翻这座楼以外的。':'这张记的是续挂。她发启事时的落款，在首帖上。'):'我翻了署名索引，另一处也有这个名字。';
  const card=receipt||owns(views,id)?signed(id):`<div class="idcard"><b>${esc(r.author)}</b>　<kbd>№ ${esc(r.member)}</kbd><p>${esc(r.at)}</p></div>`;
  modal('旧站会员卡',`<section class="rvReader">${card}${c.number||multiple()?'':'<p>版主重楼　“'+note+'”</p>'}<div class="choices">${next}</div></section>`);
  setDutyNote();persist()
 };
 const matchLink=(text,id='')=>`<button type="button" class="primary" data-act="match" data-val="${id}">${text}</button>`;
 // 剪贴簿只带来落款。续挂、冲印店的答复或两张副签不能替代首帖。
 W.canReadCards=ids=>{
  if(S.guest||practice||locked()||!ids?.length||ids.length>2||new Set(ids).size!==ids.length||
     !ids.every(id=>owns(views,id)&&R[id].member))return false;
  if(ids.length===2)return ids.includes('seek');
  return ids[0]==='seek'?!!available().length:has('seek')
 };
 W.checkSignature=(ids,fromCard,inked=false)=>{
  if(S.guest||practice)return;
  if(ids){
   if(!W.canReadCards(ids)||!ids.every(id=>S.clips.some(c=>c.id===id&&S.pins.includes(c.key))))return;
   ids.forEach(readCard);
   f().compareId=ids.find(id=>id!=='seek')||current()||chosen();
   if(inked&&ids.length===2&&!S.clues.number){verifyCard(f().compareId);return}
   setDutyNote();persist()
  }else if(S.clues.number&&current()){
   // 从另一张会员卡打开就看手上的卡。回到代转单或信已寄出，只按正式凭据回看。
   f().compareId=!locked()&&available().includes(fromCard)?fromCard:current()
  }
  reader()
 };
 W.moves.idChoose=id=>{
  if(!dlg.open||locked()||!available().includes(id))return;
  f().compareId=id;persist(false);reader('idPress')
 };
 W.handlers.idPress=()=>{
  if(dlg.open&&ins.querySelector('#rvRolling'))verifyCard(chosen())
 };
 function verifyCard(id){
  const c=S.clues;
  if(S.guest||practice||locked()||!multiple()||!available().includes(id)||R[id].member!==R.seek.member)return;
  f().compareId=id;
  if(id==='claim-1'||(c.number&&current()==='claim-1'))f().checkedPrintClaim=true;
  if(id!==current()&&S.story.parcel?.paper!=='mask'&&S.story.parcel)delete S.story.parcel.paper;
  c.memberSlip=id;flag('number');Q.audio?.snip?.();shut();
  if(here().id==='relay')refresh();else go('relay');
  notify(id==='errata'?'勘误第 42 条附签与原楼同号。':'取片留言与原楼同号。照片里是谁，等她自己说。')
 }
 // 这两叠反例与失物启事无关。上、下联来自同一本公开改名簿。
 const samples={
  cats:{field:'idCatHole',ids:['04502','04836'],names:['折耳朵','半片晴'],from:'migrate-1',label:'看两姐妹的留言 ↗'},
  names:{field:'idNameHole',ids:['04836','08436'],names:['一寸光','一寸光'],from:'sgnBook',label:'看搬家单原页 ↗'}
 };
 W.witnessReceipt=kind=>{
  if(S.guest||!owns(samples,kind))return false;
  const {field,ids}=samples[kind],idx=f()[field]-1;
  return Number.isInteger(f()[field])&&idx>=0&&idx<5&&ids[0][idx]!==ids[1][idx]
 };
 Q.hasIdSamples=()=>!practice&&!S.guest&&W.witnessReceipt('cats')&&W.witnessReceipt('names');
 function checkRail(){
  const key=(method,name,kind)=>b(method,name,'rvRivet',kind&&W.witnessReceipt(kind)?'data-checked aria-label="'+name+'，已找到反例"':'');
  return `<div class="rvChecks" role="group" aria-label="凭哪一栏核对会员身份">
   ${key('idNames','昵称','names')}${key('idPress','五位会员号')}${key('idCats','头像','cats')}
  </div>`
 }
 function guidePlate(){
  const tray=ins.querySelector('.rvChecks'),cards=[...ins.querySelectorAll('.rvReader .rvRegistry')];
  if(tray)dragNumbers(ins,cards,'.rvPunch',tray)
 }
 // 代转单上已经有两处署名。只叠本次摊开的两张号卡，不能替玩家续挂或寄信。
 W.guideParcel=desk=>{
  if(!desk||S.guest||practice||locked()||S.clues.number||Q.relayStep().action!=='match')return;
  const cards=[...desk.querySelectorAll('.parcel-card')],id=Q.relaySourceId();
  if(!id||!multiple()||cards.length!==2||cards.some(c=>!c.querySelector('.parcel-digits[role=img]')))return;
  dragNumbers(desk,cards,'.parcel-digits',null,id)
 };
 function dragNumbers(root,cards,handle,tray,id){
  if(cards.length!==2)return;
  let drag=null;
  const clear=e=>{
   if(e.pointerId!==drag?.id)return;
   drag.grip.style.removeProperty('transform');
   drag.grip.classList.remove('is-held');
   drag.target?.classList.remove('is-under');
   drag=null
  };
  const under=e=>{
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return null;
   const hit=document.elementFromPoint(e.clientX,e.clientY);
   if(drag.other.contains(hit))return drag.other;
   const key=hit?.closest('button');
   return tray?.contains(key)?key:null
  };
  cards.forEach((card,index)=>{
   const grip=card.querySelector(handle);
   grip.dataset.cardGrip='';
   Q.dragSurface(grip);
   grip.addEventListener('pointerdown',e=>{
    if(drag||!e.isPrimary||e.button!==0||locked())return;
    e.preventDefault();
    grip.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,grip,other:cards[1-index]};
    grip.classList.add('is-held')
   });
   grip.addEventListener('pointermove',e=>{
    if(e.pointerId!==drag?.id)return;
    const key=under(e);
    if(drag.target!==key){
     drag.target?.classList.remove('is-under');
     key?.classList.add('is-under');
     drag.target=key
    }
    const box=root.getBoundingClientRect();
    const dx=Math.min(box.right-20,Math.max(box.left+20,e.clientX))-drag.x;
    grip.style.transform='translate('+dx+'px,'+(e.clientY-drag.y)+'px) rotate(-2deg)'
   });
   grip.addEventListener('pointerup',e=>{
    if(e.pointerId!==drag?.id)return;
    const target=under(e),matched=target===drag.other;
    clear(e);
    if(!root.isConnected)return;
    if(tray){
     const key=matched?tray.querySelector('[data-w=idPress]'):target;
     if(key&&dlg.open&&ins.contains(key))key.click()
    }else if(matched&&!dlg.open&&here().id==='relay'&&!S.clues.number&&id===Q.relaySourceId()&&Q.relayStep().action==='match'){
     verifyCard(id)
    }
   });
   for(const event of ['lostpointercapture','pointercancel'])grip.addEventListener(event,clear)
  })
 }
 function example(kind){
  if(S.guest||practice||!owns(samples,kind))return;
  const {names,ids,from,label,field}=samples[kind];
  const cats=kind==='cats',saved=W.witnessReceipt(kind)?f()[field]-1:-1;
  const figures=names.map((name,i)=>{
   const art=cats?'<canvas width="32" height="32" aria-label="公用黄猫"></canvas>':
     '<time>'+(i?'00:18 起':'00:04 前')+'</time>';
   return `<figure>${art}<figcaption>${name}<br><b>${ids[i]}</b></figcaption></figure>`
  }).join('');
  const holes=[...ids[0]].map((a,i)=>{
   const lower=ids[1][i];
   return `<button type="button" data-w="idHole:${i}" style="--upper:${a};--lower:${lower}"
    aria-label="第 ${i+1} 格，左卡 ${a}，右卡 ${lower}" aria-pressed="${saved===i}">
    <span>${a}</span><i aria-hidden="true"></i><span>${lower}</span></button>`
  }).join('');
  const back=multiple()?matchLink('换回两张署名卡'):a('seek',Q.hasPostNumber()?'查 3716 会员号 ↗':'查北栈失物帖的会员号 ↗','primary');
  modal('迁站登记　/　'+(cats?'同一张头像':'同一个昵称'),`<section class="rvReader rvCasebook" data-pair="${kind}">
    <div class="${cats?'rvCats':'rvNames'}">${figures}</div>
    <p>${cats?'姐妹俩都挑了这只黄猫。':'2017 年 7 月 1 日，两个改名的人先后用过这名字。'}哪一格的孔没对上？</p>
    <div class="rvRuler" role="group" aria-label="两张号卡叠在一起的孔位">${holes}</div>
    <p class="rvPinNote" role="status"></p>
    <div class="choices">${back}${a(from,label)}</div></section>`);
  for(const canvas of ins.querySelectorAll('.rvCats canvas'))Q.paintPortrait(canvas,'2017 公用黄猫');
  if(saved>=0)showPin(ins.querySelector('.rvCasebook'),kind,saved)
 }
 function showPin(book,kind,i){
  const [a,b]=samples[kind].ids,miss=a[i]!==b[i];
  const keys=book.querySelectorAll('.rvRuler button');
  keys.forEach((el,n)=>el.setAttribute('aria-pressed',String(n===i)));
  const note=book.querySelector('.rvPinNote');
  note.classList.toggle('is-miss',miss);
  note.textContent='第 '+(i+1)+' 格'+(miss?'错开了。'+a[i]+' 和 '+b[i]+'，是两个信箱。':'重合了。再试试别的孔。');
  return miss
 }
 W.moves.idHole=value=>{
  const book=ins.querySelector('.rvCasebook'),kind=book?.dataset.pair;
  if(!dlg.open||!book||S.guest||practice||!owns(samples,kind)||!/^([0-4])$/.test(value))return;
  const i=+value;
  if(showPin(book,kind,i)&&!locked()){
   if(!W.witnessReceipt(kind))Q.audio?.snip?.();
   f()[samples[kind].field]=i+1;persist(false)
  }
 };
 W.handlers.idNames=()=>{
  if(dlg.open&&ins.querySelector('.rvChecks')&&!locked())example('names')
 };
 W.handlers.idCats=()=>example('cats');
 // 两张底单由玩家亲自挑选。换附签要重新过灯，不能用模糊的旧存档补造来源。
 function mailbox(){
  if(S.guest||practice||!S.clues.number||!S.clues.memberSeek||!f().renewed)return null;
  const a=f().yearA,b=f().yearB,id=Q.relaySourceId();
  if(!Number.isInteger(a)||a<2009||a>=2017||!Number.isInteger(b)||b<2017||b>2023||
    !['errata','claim-1'].includes(id)||!has(id))return null;
  const A=R['renew-'+a],B=R['renew-'+b],num=R.seek.member;
  if(!A?.renew||!B?.renew||[A,B,R[id]].some(r=>r.member!==num)||!/^\d{5}$/.test(num))return null;
  return {a,b,id,A,B,num,code:id+'-'+a+'-'+b}
 }
 W.sameMailbox=()=>{
  const m=mailbox();
  return !!m&&f().idInk===m.code
 };
 W.mailboxLight=()=>{
  const m=mailbox();if(!m)return '';
  if(S.ending&&!W.sameMailbox())return '';
  return b('idDates',W.sameMailbox()?'重看叠印':'把续挂底单叠在号卡上','jump')
 };
 W.inkDates=()=>{
  const m=mailbox();
  return W.sameMailbox()?'<span class="rvInkStamp">'+m.a+' · '+m.b+'　同一信箱</span>':''
 };
 W.handlers.idDates=()=>{
  const m=mailbox();
  if(!m||S.ending&&!W.sameMailbox())return;
  const fromYear=dlg.open;
  if(fromYear?!ins.querySelector('.rvYears .rvPostalStamp'):!paper.querySelector('.parcel-files[open]'))return;
  const {A,B,num,id,code}=m;
  const label=r=>esc(r.at.slice(0,10).replaceAll('-','.'))+'　'+esc(r.at.slice(11));
  const lit=W.sameMailbox();
  const pins=[...num].map(n=>`<span style="--d:${n}"><i></i><b>${n}</b><i></i></span>`).join('');
  modal('重楼的收件灯',`<section class="rvReader rvLaminate" data-return-to="${fromYear?'years':'parcel'}">
   <h2>${esc(views[id])}　/　${esc(num)}</h2>
   <div class="rvInkStrip">
    <time>${label(A)}　还找。</time>
    <div class="rvInkCells" aria-hidden="true">${pins}</div>
    <time>${label(B)}　还找。</time>
    <label>往右推灯，看两排针孔<input type="range" min="0" max="5" step="1" value="${lit?5:0}"></label>
   </div>
   <div class="rvInkSeal" role="status"></div>
   <div class="choices">${b('inkDone',fromYear?'回收件戳':'合起底单','primary')}</div>
   </section>`);
  const rail=ins.querySelector('.rvInkStrip input'),message=ins.querySelector('.rvInkSeal');
  const cells=ins.querySelectorAll('.rvInkCells span');
  const paint=()=>{
   const level=rail.valueAsNumber;
   cells.forEach((cell,i)=>cell.classList.toggle('is-lit',i<level));
   rail.setAttribute('aria-valuetext',level+' 格，'+(level?'两张底单都是 '+[...num.slice(0,level)].join(' '):'还没过灯'));
   if(level===5&&dlg.open&&ins.contains(rail)&&!S.ending&&mailbox()?.code===code&&!W.sameMailbox()){
    f().idInk=code;Q.audio?.snip?.();persist(false)
   }
   message.textContent=level===5?'同一信箱。重楼把两张底单夹回了信封。':level?'亮了 '+level+' 格。':'';
  };
  rail.addEventListener('input',paint);paint();
 };
 W.handlers.inkDone=()=>{
   const view=ins.querySelector('.rvLaminate');
   if(!dlg.open||!view)return;
   if(view.dataset.returnTo==='years'){refresh();W.handlers.years()}
   else{
    shut();refresh();
    paper.querySelector('.parcel-files [data-w="idDates"]')?.focus()
   }
 };
 W.pack.printSlip=['五寸取片条','L62，两张，相纸下沿留白边。2008.08.17 二两冰在摄影版留言，未见签收记录。'];
 W.pack.negative=['显出黑边的五寸样','照相丁说，他把放大机擦了两遍。黑边每次都出现在同一个位置。'];
 const step=()=>[1,2,3].includes(f().develop)?f().develop:0;
 const stages=['白纸进了盆，先让影像出来。','船影出来了，凳子的红色还在变深。该让它停下了。','一摞红凳，露出一角雨衣。要把它留住，才能拿到亮处。','一截窗扣浮出来了。黑边总贴着画面下沿，怎么洗也没用。'];
 function tray(message='',focus=''){
  const n=step();
  const actions=[2,3,1].map(i=>b('bath:'+i,['','显影','停显','定影'][i],'',i<=n?'disabled':'' )).join('');
  W.pop('照相丁　/　冲印小样',`<div class="rvRedBath dev${n}"><canvas role="img" aria-label="${stages[n]}"></canvas></div>`+
   slip(message||stages[n])+(n===3?row(main('seek:clip','把相纸夹上晾架'),b('page:l62','在电脑上翻看背签','','data-reverse')):row(actions,b('resume','放下木夹'))),'rvPrints');
  const pic=W.panel.querySelector('canvas');Q.opticalPrint(pic,'front');
  if(focus)W.panel.querySelector('[data-w="'+focus+'"]:enabled')?.focus({preventScroll:true})
 }
 W.moves.bath=value=>{
  if(S.river.scene!=='darkroom'||!['1','2','3'].includes(value))return;
  const n=step();
  if(+value!==n+1){
   tray(n===0?'木夹碰到盆底，还是一张白纸。先让它显出影子。':'还在显色。得先停在这个深浅。','bath:'+value);return
  }
  Q.audio?.tapeSwitch?.();W.remember('develop',n+1);
  if(n===2)W.pickup('negative',true);
  W.hud();tray()
 };
 function drying(){
  const finished=step()===3;
  say('晾片架　/　L62',finished?'两张样片在红灯下粘在了一起。一揭开，背面还有几个歪歪的字。':'架子上夹着旧底片。下面的空位，留给两张带白边的小样。',
   finished?b('page:l62','翻到样片背面','rvAccept','data-reverse'):main('seek:bath','去显影盆'),finished?b('page:claim-1','翻摄影版的冲印留言'):b('page:l62','直接看扫描件'))
 }
 W.handlers.slipDing=()=>{
  W.pickup('printSlip',true);say('取片条　/　八月十七号','「二两冰在摄影版留了话，要留相纸底下的白边。我回她晚上七点来拿。后来拿没拿，这儿没留下签收记录。」',tab('claim-1','看认领留言'),b('seek:clip','去晾架上看看'))
 };
 W.addPlace('darkroom',{title:'西堤照相馆 · 暗房',area:8,phase:'night',date:'2023 / 08 / 17　冲印店',sub:'L62 · 洗出黑边的来历',sound:'door',
  focus:()=>S.clues.l62?'ding':step()===3?'clip':'bath',
  spots:[
   prop('bath','显影盆',()=>tray()),prop('clip','晾片架',drying),
   prop('lamp','红灯',()=>say('红灯边的纸条','纸条压在开关下。丁师傅写的三个词被水泡得快看不清了。「显，停，定。」',main('seek:bath','去试一张'))),
   prop('tin','旧胶卷罐',()=>say('罐里有一截黑片','照相丁把拍坏的几格都留下了。孩子们借去看灯，一还回来，里面又多一张小画。',main('work:ocm','试试这卷胶片'),b('work:bth','去汽水摊拍大头贴'))),
   prop('ding','照相丁',()=>say('照相丁',step()===3?'「我还以为是放大机脏了。小半卷说，画里那道黑边是后窗的挡雨板，要留着。你再看看右边，什么挡住了雨衣？」':'「二两冰要洗两张五寸的，叮嘱我留着相纸底下的白边。画里那道黑边？小半卷说也留着，那是后窗的挡雨板。」',main('slipDing','问当年的冲印留言'),b('seek:bath','自己洗一张'))),
   prop('exit','离开暗房',()=>say('门口的风铃','外面雨还没停。',road('street','回到西堤街口',true),road('hall',S.tasks.stl?.done?'回访 2023 候船室 · 看旧窗景':'回看 2008 候船室 · 看窗扣'),b('web','回电脑')))
  ]});
 function file(message=''){
  const key=f().cabinet;
  const groups={noise:['室内杂声','冲印纸袋　/　影像模糊。里头有一张蓝色存根，第 26 号。','blue','取下复写联'],paper:['报刊剪存','报纸里夹着图栏撤下来的小图。没见录像带。','offline','翻 2008 年旧报'],docks:['船务值班','交接的是话筒。登记到站的末班船后面没有拍摄人。','retire','查船务交接单']};
  const slot=owns(groups,key)?groups[key]:null;
  W.pop('北栈资料室　/　3 号柜',`<div class="rvCabinet">${['paper','docks','noise'].map((k,i)=>b('bin:'+k,(i+1)+'　'+groups[k][0],'',`aria-pressed="${k===key}"`)).join('')}</div>`+
   slip(message||slot?.[1]||'柜子按旧纸袋上的字分。丁师傅把画面看不清的都放在哪一格？')+
   row(slot?tab(slot[2],slot[3]):b('seek:wang','问小汪'),b('page:register','看全柜清册')),'rvLow')
 }
 W.moves.bin=k=>{
  if(!['paper','docks','noise'].includes(k)||S.river.scene!=='archive')return;
  if(k==='noise'&&!S.guest&&!practice)f().readNoise=true;
  W.remember('cabinet',k);Q.audio?.tapeSwitch?.();file();
  W.panel.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})
 };
 const archiveReceipt=()=>b('page:correction',S.ending.endsWith('s')?'到电脑查看签收回执 ↗':'到电脑看自取联 ↗','rvAccept','data-return');
 function keeper(){
  if(!S.ending){
   const text=S.clues.catalog?'封套核好了。原件留在馆里，电台能查到副本。':'收到的是录像，纸袋上却记着杂声。翻柜子的时候我也上过这当。';
   return say('值班员小汪','「'+text+'」',S.clues.catalog?main('seek:tape','看封签'):main('seek:case','到 3 号柜前'),road('darkroom','去问照相丁'))
  }
  const line={
   cs:'重楼转交的那件，她收到了。你看，这里只留回执。',
   xs:S.tasks.edition?.tucked?'你折的纸船我夹在签收册里。翻到小船那页，就能看见「已交本人」。':'本人已签收。我留了个空信封，画上两道水纹，想拿它当书签。',
   ch:'换柜子那天，旧取件号我也抄过去了。她拿去年的票来，照样能取。',
   xh:'早晨有人来打听。我把登记簿合上了。信封没拆，等她自己来。'
  }[S.ending];
  say('值班员小汪','「'+line+'」',archiveReceipt(),b('seek:box',S.ending.endsWith('s')?'翻签收册':'看存取联'))
 }
 function receipt(){
  const e=S.ending,posted=e?.endsWith('s');
  const desc={
   cs:'站方的转交章下面写着「已交本人」。住址、电话都没留。',
   xs:S.tasks.edition?.tucked?'书口露出一只水纹纸船。翻开这一页，签收栏写着「已交本人」。':'回执夹进了签收册。只记交付，不摘录她的回信。',
   ch:'2024 年的新联压着旧联。号码相同，取件日空着。',
   xh:'封口完整。铜夹压着自取联，取件日空着。'
  }[e]||(S.clues.consent?'她给的范围和捐赠条款各放一侧。要带走副本，两边都得看。':'捐赠者只留了查阅范围。要把录音带出去，先得有人同意收。');
  const title=e?posted?'签收册　/　已交本人':'存取联　/　留柜':'查阅登记';
  W.pop(title,slip(desc)+Q.claimNotice()+row(e?archiveReceipt():tab('terms','看捐赠条款'),b('seek:wang','问问小汪')),'rvLow')
 }
 function archiveCounter(c,e){
  if(!e.ending)return;
  const {r,line,panel,poly}=W.ink(c,42);
  const ink='#382237',leaf='#fff5bf',cover='#135e60',brick='#ae3b35';
  if(e.ending==='xh'){
   panel(245,162,24,17,cover,'#89bd9d',ink);
   r(247,163,1,14,ink);r(252,166,13,6,leaf);r(255,168,8,2,brick);
   panel(278,163,30,15,'#f2c287',leaf,ink);
   line(279,164,292,172,'#935044');line(292,172,306,164,'#935044');r(291,171,4,3,brick)
  }else if(e.ending==='ch'){
   for(const x of [279,293]){
    panel(x,163,14,15,'#b9dfd9',leaf,ink);
    r(x+3,166,8,2,'#315981');r(x+3,170,8,1,'#315981');
    if(x===279)r(x+3,173,8,1,'#315981')
   }
  }else{
   panel(276,162,32,16,leaf,'#fff9db',ink);r(279,165,11,2,cover);r(279,170,22,1,cover);
   r(297,164,8,8,brick);r(298,165,6,6,leaf);r(300,167,3,3,brick);
   if(e.ending==='xs'&&S.tasks.edition?.tucked){
    poly('#69c3c3',249,173,257,163,257,173);poly('#ffdead',258,166,264,173,258,173);
    poly(ink,246,173,267,173,262,179,251,179);poly('#db4f3d',248,174,265,174,262,178,252,178)
   }
  }
 }
 function tapeCase(){
  if(S.ending)return say('原带封签',S.ending.endsWith('s')?'原带留馆。寄出的那七秒已经交给本人。':'原带留馆。自取件还封着，没人在这里拆听。',archiveReceipt(),b('seek:wang','问小汪'));
  say('贴着封签的两只匣子',S.clues.catalog?'带号和封套都核好了。数字副本已经送往江面电台。':'老匣子只写一个编号。你需要找到照相丁当年填的蓝联。',S.clues.catalog?road('studio','拿卡去电台',true):main('seek:case','看 3 号柜'),b('page:guest-blue','读小半卷的交接留言'))
 }
 // 现场沿用电脑上的时钟。次年换联是晚间读到的回条里明确提及的上午。
 const nightShift=()=>Q.playerDay()==='2023-08-17';
 function archiveDate(){
  if(S.ending==='ch')return '2024 / 08 / 16　回看上午换联';
  const clock=Q.playerStamp().slice(11)||gameTime();
  return Q.playerDay().replaceAll('-',' / ')+'　'+clock+(nightShift()?'　夜班':'　上午')
 }
 W.addPlace('archive',{title:'北栈资料室',area:7,date:archiveDate,phase:'night',env:()=>({phase:nightShift()?'night':'morning'}),sub:'捐赠物与旧封套',sound:'door',overlay:archiveCounter,
  focus:()=>S.ending?'box':S.clues.catalog?'tape':'case',
  spots:[
   prop('case','3 号柜',()=>file()),
   prop('paper','报纸架',()=>say('旧报纸按年装订','这里的图是夹在报纸里的，没有跟着图床一起换走。',tab('offline','看装订进袋的照片'),b('page:source','再翻三年后的报道'))),
   prop('box','交付登记',receipt,{at:[289,155],bounds:[242,151,311,181]}),
   prop('wang','小汪',keeper,{at:[230,124],bounds:[206,117,235,154]}),
   prop('tape','录音柜',tapeCase),
   prop('exit','出门',()=>say('走廊尽头','向左是报亭。电台的天线从右边一排屋顶上探出来。',road('kiosk','去报亭',true),road('studio','上电台'),road('editor','去找向晚')))
  ]});
})();
