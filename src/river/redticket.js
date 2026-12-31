'use strict';
// 夜班的第一张桌样。
(()=>{
 const W=window.QCWorld;
 const f=()=>W.ensure().flags;
 const action=W.button;
 function focus(selector){
  const target=paper.querySelector(selector);
  if(!target)return;
  target.focus({preventScroll:true});
  const screen=paper.getBoundingClientRect(),item=target.getBoundingClientRect();
  if(item.bottom>screen.bottom||item.top<screen.top)target.scrollIntoView({block:'nearest'})
 }
 const compared=()=>!!(S.clues.compared||S.clues.pair||S.clues.path);
 W.photoReturned=()=>!!(f().returnedPhoto||received('image')||S.clues.cite);
 // 两张照片用同一片天空。沿取景框上沿续画电线和树梢，底片仍保留原尺寸。
 let skyPaper;
 function photoWall(){
  const screen=$('sky');
  if(!screen.dataset.ticketWall){screen.style.removeProperty('--ticket-sky');return}
  if(!skyPaper){
   const h=960,g=art(null,432,h),previous=seed;
   try{
    seed=817;
    g.grad(0,h,'#20275e','#283775','#344995','#435eba','#456cc8');
    for(let i=0;i<285;i++){
     const x=int(0,431),y=int(0,h-35);
     g.pt(x,y,pick(['#fcdfcd','#fffcec','#a3b9ff','#a791ed']));
     if(i%27===0)g.star(x,y,'#fff4dc')
    }
    g.ctx.translate(0,h);
    g.ctx.globalAlpha=.42;
    for(const [x,y,r] of [[40,-505,86],[390,-239,73],[-9,-114,81],[328,-65,41]])
     g.cloud(x,y,r,'#817cce','#d7a7e1','#5869bd');
    g.ctx.globalAlpha=1;
    const ink='#232040',leaves=['#a58087','#6c5683','#383661','#23204d'];
    for(let i=0;i<3;i++)g.wire(-4,-28+i*6,388,2+i*5,32+i*3,ink);
    g.wire(385,11,442,-12,6,ink);g.wire(387,21,449,-2,6,ink);g.wire(-10,13,92,-8,10,ink);
    g.box(386,-7,6,7,ink);g.box(386,-7,1,7,'#905b83');
    g.line(30,-2,33,-22,ink,6);g.line(34,-17,45,-32,ink,3);g.line(33,-16,20,-29,ink,3);
    for(const [x,y,r] of [[4,-11,28],[38,-25,25],[62,-6,19],[86,-1,15],[432,-3,15]])g.bush(x,y,r,leaves);
    skyPaper='url('+g.c.toDataURL()+')'
   }finally{seed=previous}
  }
  screen.style.setProperty('--ticket-sky',skyPaper)
 }
 // 纯网页和码头共用同一张收件照和时间。重放已经收下的稿子不替换它。
 W.webShot=()=>{
  if(here().id!=='camera'||S.guest||practice)return false;
  if(!S.shot){S.side=chosenSide();S.shot=true}
  if(S.wall==='now')wallpaper();
  f().webReceipt=true;Q.audio?.camera?.();refresh();
  if(!W.still())$('view')?.classList.add('expose');
  focus('[data-w=webTomorrow]');
  return true
 };
 W.handlers.webTomorrow=()=>{
  if(!f().webReceipt||here().id!=='camera')return;
  delete f().webReceipt;f().webMessage=true;
  Q.audio?.ping?.();refresh();focus('[data-w=openTicket]')
 };
 W.handlers.openTicket=()=>{
  if(!f().webMessage||here().id!=='camera')return;
  delete f().webMessage;f().pc=true;
  S.story.questionsOnly??=true;
  if(!S.read.includes('hello'))S.read.push('hello');
  go('photo')
 };
 const sourceNames={offline:'晚报图袋',imprLight:'六联试样',quote:'7 楼留底',old:'图床副本'};
 W.photoSource=()=>sourceNames[oldPhotoVia('')]||'旧档未留出处';
 const available=()=>!!(evidencePath()||S.clues.path);
 const pending=()=>S.clues.path&&!W.photoReturned();
 // 手选和透光板留样各有凭据，单纯拨过黄线不算选片。
 W.pickedPhoto=()=>!!(f().pickedPhoto&&S.clues.compared);
 W.photoAction=()=>W.pickedPhoto()||W.deskSample()?'把旧照交给向晚':'给向晚选照片';
 const openedBook=()=>f().ticketBookRead===true;
 const record=()=>!!f().replacement||openedBook()&&available()&&compared();
 function figure(old){
  const filing=pending();
  const identify=available()&&!S.clues.path&&!compared();
  const id=old?'old':'now',year=old?'2008':'2023';
  const entry=!old&&record()&&!S.clues.path;
  const date=old?'当晚 19:55 入栏':entry?'18:52 收件':'17 日 08:16 入栏';
  const label=old?W.photoSource():entry?'红票在'+(S.side==='R'?'右':'左'):'重拍组';
  const choose=identify?action('matchPrint:'+id,'选这张','jump',`aria-label="选这张，${year} 年拍摄"`):'';
  const view=b('zoom','查看原尺寸',id,'jump',`id="ticketSize-${id}" aria-label="查看${year}年原尺寸"`);
  const image=filing?`<button type="button" data-issue="${id}" data-w="${old?'returnPhoto':'checkReprint'}"
    ${old?'data-focus-next':''} aria-label="交给向晚，${year} 年 8 月 16 日，${label}">
    ${pic(old)}<span><time datetime="${year}-08-16"><bdi>${year}</bdi><i>.</i>08.16</time> 交给向晚</span></button>`:
   `<label for="ticketSize-${id}" data-val="${id}" class="ticketEnlarge">${pic(old)}</label>
   <figcaption><time datetime="${year}-08-16"><bdi>${year}</bdi><i>.</i>08.16 摄</time><span>${date}</span></figcaption>`;
  const drag=filing?' draggable="true" '+(old?'data-return-print':'data-reprint'):
   identify?' draggable="true" data-match-print="'+id+'"':'';
  return `<figure${drag}>${image}
   <div class="ticketTag"><small>${label}</small>${view}${choose}</div></figure>`
 }
 function missing(){
  return `<div class="ticketEmpty">
   <b>今天的图有了，旧帖当时用哪张？</b>
   ${a('quote','看 7 楼留底　↗','primary')}
   <div>${a('photo-4','5 楼的试印　↗')} ${a('offline','晚报图袋　↗')}</div>
  </div>`
 }
 const proofDesk=()=>W.photoReturned()&&!S.clues.postNo&&!hasRead('seek')&&!S.story.caption&&!S.ending;
 // 在送审页直接交差时，留一份小桌样在这次来稿上。重开清样后让出位置。
 W.ticketPair=()=>{
  if(!here().returnPair||!W.photoReturned()||S.clues.cite||S.story.caption||S.guest||S.ending)return '';
  return `<div class="ticketBook" tabindex="-1" role="region" aria-label="换好旧照的编辑室校样">
    <b>编辑校样 · 尚未刊出</b>
    <div class="ticketPhotos">
     <figure><button type="button" class="ticketEnlarge" data-act="zoom" data-val="old">${pic(true)}</button>
      <figcaption><time>2008 · 旧照已核回</time><span>${W.photoSource()}</span></figcaption></figure>
     <figure><button type="button" class="ticketEnlarge" data-act="zoom" data-val="now">${pic(false)}</button>
      <figcaption><time>2023 · 同一把长椅</time><span>红票在${S.side==='R'?'右':'左'}</span></figcaption></figure>
    </div></div>`
 };
 function photoAddress(){
  const count=available()&&compared()&&W.lightMarks().length;
  return `<div class="ticketAddress"><kbd>/beizhan/<wbr>today.jpg</kbd>
    ${count?b('compare','重看 '+count+' 处留样','','jump'):available()&&compared()&&!W.photoReturned()&&!S.guest?b('compare','叠图找不同','','jump'):''}</div>`
 }
 W.ticketPhotos=()=>{
  if(proofDesk()||pending())return '';
  return `<div class="ticketPhotos">
    ${available()?figure(true):missing()}${figure(false)}${photoAddress()}
   </div>`
 };
 // 同一份选片单既能从交接簿开，也能从送审图说开。点片、拖片与键盘共用判定。
 W.ticketPick=()=>{
  if(S.guest||!pending()||!['ledger','topic'].includes(here().id))return '';
  const ledger=here().id==='ledger',mark=W.deskSample(),picked=W.pickedPhoto()||!!mark;
  const lead=ledger?'图栏换了图，旧帖仍用原地址。':'';
  return `<section class="ticketPick" aria-label="${W.photoAction()}">
   <div class="ticketReturn" data-print-desk><div${mark?' class="ticketSample"':''}>
    ${mark?'<canvas width="64" height="48" aria-hidden="true"></canvas>':''}
    <b>${mark?'你圈出的'+mark+'，在这张旧照上。':lead+(picked?'':'哪张是停航那天拍的？')}</b>
    <span>${S.clues.fold?'剪报一并交给向晚。':''}照片只供核对，不会刊登。</span></div></div>
   <div class="ticketPickGrid${picked?' ticketPicked':ledger?' ticketPhotos':''}">
    ${figure(true)}${picked?'':figure(false)}
    <p id="ticketReply" role="status"></p>
    ${ledger?photoAddress():''}
   </div></section>`
 };
 const recordText=()=>`<div class="ticketRecord"><time>2023.08.17　08:16 入栏</time>
  <span>${esc(R.ledger.selection)}</span></div>`;
 // 校样只用在交图以后。残页、已核号码和已经读过的原话是三件不同的事。
 function briefReview(){
  const read=hasRead('seek'),number=Q.hasPostNumber(),via=oldPhotoVia('');
  const next=read?a('seek','对照原帖','primary'):number?a('seek','读失物版 3716','primary'):
   a('show','逆光社 · 散场代读　翻节目单','primary');
  const text=read||f().gate?esc(R.seek.text):'北栈，十六号傍晚……';
  const attached=!!(!number&&!read&&!f().gate&&W.numberTorn?.());
  const edge=`<strong>失物版 ${read||number?'3716':Q.cutNumber}</strong>${text}`;
  // 原件和送审稿分开。只有翻过向晚的附件，才留下闸口的回访入口。
  const slip=attached?`<button type="button" class="ticketFragment" data-w="torn">${edge}<span>翻向晚的附件 ›</span></button>`:
   `<div class="ticketFragment">${edge}</div>`;
  return `<div class="ticketReview ticketBrief" role="region" tabindex="-1" aria-label="换好旧照的送审稿">
   <div class="ticketLayout">
    <button data-act="zoom" data-val="old" class="ticketEnlarge" aria-label="看大图，2008 年原件">${pic(true)}</button>
    <div><strong>旧照已核${S.clues.path?' · 同址换图':''}</strong><time>2008.08.16</time>${via?'<span>'+W.photoSource()+'</span>':''}</div>
   </div>
   <div class="ticketDraft">${a('topic','送审图说 · 未刊 ↗','jump ticketByline')}
    <b>黄雨衣姑娘失踪前的最后一张照片</b>
    <div class="ticketOffset">
     ${slip}
     <p>向晚　原来的启事也这么写吗？</p>
     ${next}
    </div>
   </div>
   <button class="ticketReprint" data-go="now">${pic(false)}<span>重拍组　/　同一把长椅<br><small>2023.08.16　红票在${S.side==='R'?'右':'左'}</small></span></button>
  </div>${f().seenTorn&&!f().gate&&!number&&!read?W.gateSlip():''}`
 }
 function torn(){
  if(Q.compactReading()&&!S.ending&&!S.story.caption&&!S.clues.fold&&!oldTitle()&&
    (proofDesk()||!hasRead('seek')&&S.clues.postNo||here().knewSlip&&!S.clues.only))return briefReview();
  if(!proofDesk()){
   const lead=S.ending?'':continueWork();
   const earlier=here().knewSlip&&hasRead('seek')&&!S.clues.only&&!S.clues.fold&&!oldTitle()&&!S.ending;
   if(earlier)return `<div class="ticketFiled"><b>旧照已核回</b>
    <span>失物版 ${Q.cutNumber}　北栈，十六号傍晚……</span>
    <span>向晚　“这半张剪报，和你读过的 3716 说的是同一件事吗？”</span>
    ${a('seek','比对 3716 原话 ↗','primary')}</div>`;
   return lead?`<div class="ticketFiled"><b>${f().copiesAtHandover?'向晚已收下旧照和剪报':'编辑校样 · 旧照已核回'}</b>${lead}</div>`:''
  }
  const {gate,seenTorn}=f();
  const place=seenTorn&&!gate?W.gateSlip():'';
  const clipping=gate?esc(R.seek.text):
   `<strong>失物版 ${Q.cutNumber}</strong>北栈，十六号傍晚……`;
  const turn=gate||seenTorn;
  const slip=`<button type="button" data-go="${turn?'show':'topic'}" class="primary ticketFragment">
    ${clipping}<span>${turn?'查逆光社节目单':'看送审图说'}　↗</span></button>`;
  return `<div class="ticketReview" role="region" tabindex="-1" aria-label="已换回旧照的编辑室校样">
    <div class="ticketLayout">
     <div><b>停航十五年</b><small>编辑校样 · 尚未刊出</small></div>
     <button data-act="zoom" data-val="old" class="ticketEnlarge" aria-label="查看 2008 年原尺寸">${pic(true)}</button>
     <div><strong>旧照已核回</strong><span><time>2008.08.16</time> <span>${W.photoSource()}</span></span></div>
    </div>
    <div class="ticketPencil"><small>向晚批注</small>
     <b>黄雨衣姑娘<em>失踪</em>前的最后一张照片</b><p>图对了。可这两个字，原来的启事里有吗？</p>
     <div class="ticketOffset">${slip}${turn?a('topic','回送审图说　↗'):a('show','逆光社 · 散场代读　↗')}</div>
    </div>
    <button class="ticketReprint" data-go="now">${pic(false)}<span>重拍组　/　同一把长椅<br><small>2023.08.16　红票在${S.side==='R'?'右':'左'}</small></span></button>
   </div>${place}`
 }
 // 交接簿本身也属于报社。另记上一次实际停留的工作页，回桌时不覆盖它。
 const privateDesk=id=>personalPages.has(id)||id==='errata'||id==='mailbox'&&received('request');
 const typeDesk=id=>['proof','sub','print'].includes(id);
 const workPage=id=>privateDesk(id)||typeDesk(id)||['seek','topic','copies','source','reprint','correction'].includes(id);
 function continueWork(){
  const news=publicLead(),mail=personalLead(),c=S.clues;
  if(!hasRead('seek')&&c.postNo)return a('seek','失物版 3716　↗','primary');
  if(!mail&&!news)return '';
  const last=f().ticketDesk||tab().stack.slice(0,tab().at).reverse().find(v=>!v.guest&&!v.viewOnly&&workPage(v.id))?.id;
  if(typeDesk(last)&&!c.proof){
   if(!oldTitle()&&last!=='proof')return a(last,'接着核对原题　↗','primary');
   return a('proof','接着排七格印样　↗','primary')
  }
  if(mail&&privateDesk(last)){
   if(last==='relay'&&!c.consent&&mail!=='waiting')return a('relay','接着写代转单　↗','primary');
   if(last==='l62'&&!positionOK())return a('l62','接着核对印样　↗','primary');
   if(last==='deck'&&!c.sync)return a('deck','接着校对双钟　↗','primary');
   if(last==='blue'&&!c.catalog)return a('blue','接着核对蓝单　↗','primary');
   return taskButton(taskNote(mail),'primary')
  }
  const renew=last==='seek'&&mail==='renew'&&!c.fold;
  return taskButton(taskNote(renew?mail:news||mail),'primary')
 }
 function askPath(){
  const question='摄影版的照片怎么变了？';
  const caption=openedBook()?action('replacement',question,'jump','title="定位到交班判断"'):'<b>'+question+'</b>';
  return recordText()+`<div class="ticketTask">${caption}
   <div class="choices">${['图床换了照片','有人改了旧帖','收件时间记错了'].map((text,i)=>b('path',text,i,'tool')).join('')}</div>
   <p id="ticketReply" role="status"></p></div>`
 }
 W.ticketQuestion=()=>{
  if(W.photoReturned())return torn();
  if(pending())return W.ticketPick();
  if(!available())return '';
  if(!compared())return `<div class="ticketTask ticketSlot" data-match-slot>
    <b>哪张对得上七楼那句「还看得见路啊？」</b>${b('compare','把两张图叠起来','','tool')}
    <p id="ticketReply" role="status">也可把照片拖到这里。</p></div>`;
  if(!record())return `<div class="ticketTask"><b>${W.pickedPhoto()?'凳子快摞到她眼前了。这张图后来去哪儿了？':'2008 年那张，后来去哪儿了？'}</b>${action('replacement','翻 17 日的图栏登记','primary')}</div>`;
  return askPath()
 };
 // 原簿和桌面共用同一组判断。折起原簿时将问题和刚才答错的回话一起带回两张照片下。
 function readRegister(lead,desk,source,raw){
  if(S.guest||S.ending||practice||S.clues.path||W.photoReturned()||here().viewOnly||!raw)return;
  let byHand=false;
  function arrange(){
   if(!lead.isConnected||here().id!=='ledger'||S.guest||S.clues.path)return;
   let changed=false;
   if(source.open&&!openedBook()&&(byHand||here().open?.includes(source.dataset.expand))){
    f().ticketBookRead=true;changed=true
   }
   byHand=false;
   if(available()&&compared()&&record()){
    if(!f().replacement){f().replacement=true;changed=true}
    let task=lead.querySelector('.ticketTask');
    if(!task.querySelector('[data-act=path]')){
     task.outerHTML=askPath();
     task=lead.querySelector('.ticketTask')
    }
    const entry=lead.querySelector('.ticketRecord');
    entry.hidden=source.open&&raw.open;
    // 恢复存档时原簿与登记会先后触发 toggle。原位的按键不要再搬，以免丢失键盘焦点。
    if(source.open){
     if(raw.nextElementSibling!==entry)raw.after(entry,task)
    }else if(task.parentElement!==desk)desk.append(entry,task)
   }
   if(changed){badge();persist(false)}
  }
  source.querySelector('summary').addEventListener('click',()=>{byHand=true});
  source.addEventListener('toggle',arrange);
  raw.addEventListener('toggle',arrange);
  arrange()
 }
 // 来稿、慢钟及保存时间归到一处。折起时不再让换图结果抢在两张照片前面。
 W.prepareTicketBook=lead=>{
  const desk=lead?.querySelector('.ticketBook');
  if(!desk||desk.dataset.ready)return;
  desk.dataset.ready='1';
  const notes=[...lead.querySelectorAll(':scope>.by,:scope>.quote-text,:scope>details[data-expand],:scope>.choices,:scope>.added-links')];
  const brief=desk.querySelector('.ticketBrief');
  if(brief){
   notes.unshift(brief.querySelector('.ticketReprint'));
   const title=lead.querySelector(':scope>h1');
   if(title&&!title.childElementCount)title.textContent='北栈图栏'
  }
  const source=W.under(notes,brief?'重拍与原簿':'值班原簿、收件时间与原图',desk);
  if(brief&&source){
   source.querySelector('summary').title='重拍图、值班原簿、收件时间与原图';
   if(here().open?.includes('source/值班原簿、收件时间与原图'))source.open=true
  }
  if(source){
   const raw=source.querySelector('[data-expand=ledger]');
   if(raw){raw.open=true;raw.querySelector('summary').textContent='图栏登记原件'}
   const clock=$('r-ledger-1'),thread=clock?.closest('.qr-talk');
   if(clock){
    if(thread){thread.open=true;source.append(thread)}
    else source.append(clock);
    if(clock.querySelector('mark')||here().anchor==='ledger-1'||thread?.querySelector('mark,.located'))source.open=true
   }
   readRegister(lead,desk,source,raw);
   const revisit=W.photoReturned()&&!W.classic()&&!S.guest&&!practice?action('restoreScene','重看北栈复原图　↗','jump'):'';
   if(available()){
    // 原簿可能已带「摄影版老帖」或「查旧条目留底」。只补这次实际用过的出处。
    const via=oldPhotoVia();
    const see=source.querySelector(`[data-go="${via}"]`)?'':a(via,'看留底原件　↗');
    const forum=source.querySelector('[data-go=photo]')?'':a('photo','回摄影版　↗');
    const overlay=desk.querySelector('[data-act=compare]')?'':b('compare','叠图对照');
    if(overlay||see||forum||revisit)source.insertAdjacentHTML('beforeend',`<div class="choices">${overlay}${see}${forum}${revisit}</div>`)
   }
  }
  const slot=desk.querySelector('[data-match-slot]');
  if(slot){
   for(const item of desk.querySelectorAll('[data-match-print]')){
    touchPrint(item,slot,()=>W.moves.matchPrint(item.dataset.matchPrint));
    item.ondragstart=e=>e.dataTransfer.setData('text/plain','qichuan:'+item.dataset.matchPrint)
   }
   slot.ondragover=e=>{e.preventDefault();slot.classList.add('taking')};
   slot.ondragleave=()=>slot.classList.remove('taking');
   slot.ondrop=e=>{
    e.preventDefault();slot.classList.remove('taking');
    const key=e.dataTransfer.getData('text/plain');
    if(/^qichuan:(old|now)$/.test(key))W.moves.matchPrint(key.split(':')[1])
   }
  }
 };
 W.moves.matchPrint=which=>{
  if(!available()||compared()||here().id!=='ledger')return;
  if(which==='now'){
   $('ticketReply').textContent='2023 年这张，长椅'+(S.side==='R'?'右':'左')+'端是你的票。七楼说的那摞凳子呢？';
   return
  }
  if(which!=='old')return;
  f().photoVia=oldPhotoVia('');f().pickedPhoto=true;
  flag('compared');Q.audio?.snip?.();refresh();focus('[data-w=replacement]')
 };
 W.handlers.replacement=()=>{
  if(S.guest||here().id!=='ledger'||!available()||!compared()||S.clues.path)return;
  if(openedBook()&&paper.querySelector('#r-ledger [data-act=path]')){
   const book=paper.querySelector('#r-ledger > .rvBehind');
   const entry=paper.querySelector('#r-ledger .ticketRecord');
   if(book?.open){
    book.open=false;entry.hidden=false;
    const desk=paper.querySelector('#r-ledger .ticketBook'),task=book.querySelector('.ticketTask');
    if(task)desk.append(entry,task)
   }
   focus('[data-act=path]');
   entry.scrollIntoView({block:'center'});
   return
  }
  f().replacement=true;refresh();focus('[data-act=path]')
 };
 W.answerTicket=v=>{
  if(S.guest||here().id!=='ledger'||S.clues.path)return;
  if(!available()||!compared()||!record())return reject('path','先对两张照片，再核对 17 日的图栏登记。');
  if(v!=='0'){
   const hint=v==='1'?'7 楼随回帖保存的引用，指向的还是这个地址。看看 17 日早上谁动过它。':'值班员核过收据，服务器时间已经校正。慢四分钟，解释不了十五年。';
   const note=$('ticketReply');
   if(note)note.innerHTML=hint+(v==='1'?' '+action('quoteSource','回查 7 楼原始引用　↗','jump'):'');
   S.tried.path=(S.tried.path||0)+1;S.loops+=2;badge();persist();
   return
  }
  flag('path');refresh();
  // 从页底的值班原簿交班时，把选片要求和两张图一起带回视野。
  paper.querySelector('.ticketPick')?.scrollIntoView({block:'start'});
  focus('[data-w=returnPhoto]')
 };
 W.handlers.quoteSource=()=>{
  if(S.guest||here().id!=='ledger'||!record()||S.clues.path)return;
  go('quote',{open:['quoteSource']});
  paper.querySelector('[data-expand=quoteSource]')?.scrollIntoView({block:'nearest'});
  focus('[data-expand=quoteSource] summary')
 };
 // 平板没有鼠标的原生拖放。只接管照片上的触摸，日期、原簿和页边仍可上下滚动。
 let stopTouch=null;
 function touchPrint(item,slot,place){
  const face=item.querySelector('canvas');
  if(!face||!slot)return;
  Q.dragSurface(face);
  let hold=null,moved=false;
  const clean=()=>{
   hold?.copy?.remove();slot.classList.remove('taking');
   if(stopTouch===clean)stopTouch=null;
   hold=null
  };
  const over=e=>slot.contains(document.elementFromPoint(e.clientX,e.clientY));
  face.addEventListener('pointerdown',e=>{
   moved=false;
   if(e.pointerType==='mouse'||!e.isPrimary||e.button!==0||S.guest||dlg.open)return;
   stopTouch?.();
   hold={id:e.pointerId,x:e.clientX,y:e.clientY};stopTouch=clean;
   face.setPointerCapture(e.pointerId)
  });
  face.addEventListener('pointermove',e=>{
   if(e.pointerId!==hold?.id)return;
   if(!moved&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)<6)return;
   if(!hold.copy){
    moved=true;
    const copy=document.createElement('canvas');
    copy.width=face.width;copy.height=face.height;
    copy.className='ticketLift';copy.setAttribute('aria-hidden','true');
    copy.getContext('2d').drawImage(face,0,0);
    document.body.append(copy);hold.copy=copy
   }
   hold.copy.style.left=e.clientX+'px';hold.copy.style.top=e.clientY+'px';
   slot.classList.toggle('taking',over(e))
  });
  face.addEventListener('pointerup',e=>{
   if(e.pointerId!==hold?.id)return;
   const drop=moved&&over(e)&&slot.isConnected&&!S.guest&&!dlg.open;
   clean();if(drop)place()
  });
  for(const key of ['pointercancel','lostpointercapture'])face.addEventListener(key,e=>{
   if(e.pointerId===hold?.id)clean()
  });
  face.addEventListener('click',e=>{
   if(moved&&e.detail){e.preventDefault();e.stopPropagation();moved=false}
  },true)
 }
 function pickEvents(pick){
  const chip=pick.querySelector('.ticketSample canvas');
  if(chip)W.deskSample(chip);
  const drop=pick.querySelector('[data-print-desk]');
  for(const photo of pick.querySelectorAll('figure')){
   const which=photo.querySelector('[data-issue]').dataset.issue;
   touchPrint(photo,drop,which==='old'?W.handlers.returnPhoto:W.handlers.checkReprint);
   photo.ondragstart=e=>e.dataTransfer.setData('text/plain','qichuan-issue:'+which)
  }
  drop.ondragover=e=>{e.preventDefault();drop.classList.add('taking')};
  drop.ondragleave=()=>drop.classList.remove('taking');
  drop.ondrop=e=>{
   e.preventDefault();drop.classList.remove('taking');
   const key=e.dataTransfer.getData('text/plain');
   if(key==='qichuan-issue:old')W.handlers.returnPhoto();
   if(key==='qichuan-issue:now')W.handlers.checkReprint()
  }
 }
 W.handlers.checkReprint=()=>{
  if(S.guest||!pending()||!['ledger','topic'].includes(here().id))return;
  const note=paper.querySelector('.ticketPick #ticketReply');
  if(!note)return;
  note.innerHTML=`这是你 <time datetime="2023-08-16">2023 年</time>重拍的。红票还在<span>长椅</span><span>${S.side==='R'?'右':'左'}端。</span>`;
  note.scrollIntoView({block:'nearest'})
 };
 W.handlers.returnPhoto=()=>{
  if(S.guest||!pending()||!['ledger','topic'].includes(here().id))return;
  if(here().id==='topic')here().returnPair=true;
  if(here().id==='ledger'&&hasRead('seek')&&f().ticketDesk==='seek')here().knewSlip=true;
  if(Q.hasPostNumber())f().numberAtHandover=true;
  if(S.clues.fold)f().copiesAtHandover=true;
  f().returnedPhoto=true;deliver('image');refresh();
  const mounted=paper.querySelector('.ticketLayout');
  if(mounted){
   if(!W.still())mounted.animate([{transform:'translateX(-5px) rotate(-1deg)'},{transform:'none'}],{duration:260,easing:'ease-out'});
   const review=mounted.closest('.ticketReview'),next=review.querySelector('.ticketOffset .primary');
   const viewport=paper.getBoundingClientRect(),photo=mounted.getBoundingClientRect();
   if(photo.top<viewport.top||photo.bottom>viewport.bottom)review.scrollIntoView({block:'start'});
   // 大字、窄屏先停在换好的照片。自动跳到最后一个按钮会把图说卷出屏幕。
   const visible=next&&next.getBoundingClientRect().bottom<=viewport.bottom;
   (visible?next:review).focus({preventScroll:true})
  }else if(here().id==='topic'){
   const copy=paper.querySelector('.proofbox');
   if(copy)(copy.offsetHeight<=paper.clientHeight?copy:copy.querySelector('.ticketBook'))?.scrollIntoView({block:'start'});
   focus('.proofbox .ticketBook')
  }else focus('.ticketFiled .primary')
 };
 // 点击票面或人像时，以原片坐标放大。点其余位置或用键盘打开，先给完整的取景框。
 function locateDetail(e){
  if(!e.detail)return;
  const el=e.currentTarget,old=el.dataset.val==='old',image=el.querySelector('canvas');
  if(!image)return;
  const rect=image.getBoundingClientRect();
  const x=(e.clientX-rect.left)/rect.width*432,y=(e.clientY-rect.top)/rect.height*182;
  if(old?x<288||x>360||y<48||y>164:Math.abs(x-(S.side==='R'?234:145))>21||Math.abs(y-140)>16)return;
  e.preventDefault();e.stopPropagation();
  showZoom(el.dataset.val,false,[x/432,y/182])
 }
 // 夹图后剪贴簿会替换透光板。收起剪贴簿时，交接簿入口仍在刚才用过的图旁。
 function pairLink(){
  if(!S.clues.pair||S.clues.path||S.guest||practice||S.ending||here().viewOnly)return;
  const id=here().id;
  if(id==='ledger')return paper.querySelector('#r-ledger .ticketTask [data-act=path],#r-ledger [data-w=replacement]');
  if(id==='quote')return paper.querySelector('.ticketPost .rise');
  if(id==='imprLight')return paper.querySelector('.imprFrame [data-go=ledger]');
  if(!['old','now','offline'].includes(id))return;
  const lead=$('r-'+id),origin=lead?.querySelector('.ticketMedia .rack [data-act=compare]');
  if(!origin)return;
  const link=lead.querySelector('[data-go=ledger]');
  if(link){
   link.classList.add('primary');link.textContent='查图栏交接簿　↗';
   link.setAttribute('aria-label','查图栏交接簿');
   origin.after(link)
  }else origin.insertAdjacentHTML('afterend',a('ledger','查图栏交接簿　↗','primary'));
  return origin.nextElementSibling
 }
 function onPairReceipt(){
  const v=here(),target=pairLink();
  if(!target)return;
  dlg.addEventListener('close',()=>{
   if(dlg.open||here()!==v||!target.isConnected||!target.getClientRects().length||
    !dlg.classList.contains('scrapbook')||S.guest||S.clues.path)return;
   target.focus({preventScroll:true});
   target.scrollIntoView({block:'nearest'})
  },{once:true})
 }
 Q.modules.push({
  wall:photoWall,
  leave(){stopTouch?.()},
  hydrate(el){
   if(el===ins&&el.querySelector('.found')&&el.querySelector('.scrap-tools [data-go=ledger]'))onPairReceipt();
   if(el!==paper||here().id!=='now')return;
   const media=el.querySelector('#r-now > .ticketMedia');
   if(!media||media.querySelector('.ticketOrigin'))return;
   // 和图床的收件时间排在一起。仍由原页提供引用入口，沿用访问权限和回退栈。
   const origin=document.createElement('div'),link=el.querySelector('#r-now > .choices [data-go="photo"]');
   origin.className='ticketOrigin';
   origin.innerHTML=`<span>图栏地址</span><kbd>${esc(R.now.url).replace('/today.jpg','/<wbr>today.jpg')}</kbd>`;
   if(link)origin.append(link);
   media.prepend(origin)
  },
  after(v){
   if(!S.guest&&!practice&&!S.hidden&&!S.ending&&!v.viewOnly&&!v.missing&&workPage(v.id))f().ticketDesk=v.id;
   for(const thumb of paper.querySelectorAll('.ticketPost #view[data-act="zoom"],.ticketEnlarge'))thumb.onclick=locateDetail;
   if(v.id==='ledger'&&!S.guest)W.prepareTicketBook($('r-ledger'));
   if(['old','now','offline'].includes(v.id))pairLink();
   const pick=paper.querySelector('.ticketPick');
   if(pick)pickEvents(pick)
  }
 })
})();
