'use strict';
// 站里的原件仍可展开。把当前要处理的一件事留在外面，场景可以替代同一段网址往返。
(()=>{
 const W=QCWorld,{button:key}=W;
 const all=(el,sel)=>[...el.querySelectorAll(sel)];
 function site(lead,id,title,hint,at=null){
  if(!W.streets[id]||!lead||W.classic()||
    here().fromScene===id&&lead.closest('.sheet')?.querySelector('.rvPaperBack[data-w="walk:'+id+'"]'))return;
  const enter=document.createElement('button');
  enter.type='button';enter.dataset.w='walk:'+id;enter.className='rvWalkCard';
  const pic=W.stillFrame(id);
  if(pic){pic.setAttribute('aria-hidden','true');enter.append(pic)}
  enter.insertAdjacentHTML('beforeend',`<span><b>${esc(title)}　›</b><small>${esc(hint)}</small></span>`);
  if(at)at.after(enter);else lead.append(enter);
  return enter
 }
 W.siteLink=site;
 function feature(btn,text){
  if(!btn)return;
  btn.classList.remove('jump','tool');btn.classList.add('primary');
  if(text)btn.textContent=text
 }
 function clip(lead){
  const desk=lead.querySelector('.proof-desk,.proof-sorted');
  if(!desk)return;
  const links=all(lead,':scope>.choices,:scope>.added-links'),v=here();
  const original=lead.querySelector(':scope>.quote-text'),heading=lead.querySelector('h1');
  // 查某一楼、主动展开或搜原话时保持在原帖。首访把楼主最后的疑问移到两张纸上方。
  if(!desk.classList.contains('two-papers')||!original||!heading||v.anchor||v.all||v.toReply||
     lead.parentElement.querySelector('mark,.located,[data-echo-target]')){
   W.under(links,'当年的原页链接',desk);return
  }
  const sheet=lead.parentElement,thread=sheet.querySelector('.qr-thread');
  const last=original.textContent.trim().match(/[^。！？]+？$/u);
  if(!last)return;
  const title=document.createElement('h1');
  title.textContent=last[0];heading.before(title);
  // 以原帖替换闲聊折叠。一次开合就能读到全部原楼、边报和签名。
  const groups=all(sheet,':scope>.qr-fold');
  // 旧档可能停在一组回帖或圆剪报背面。合并后沿用展开状态，手动合上仍由阅读记录优先。
  const reading=!!v.qrFull||groups.some(group=>group.open)||!!sheet.querySelector('.qr-round[open]');
  for(const group of groups)group.replaceWith(...all(group,':scope>.reply'));
  const rows=all(sheet,':scope>.reply');
  const count=rows.length;
  thread?.remove();
  W.under([heading,original,...links,...rows],count?'原帖和 '+count+' 条回复':'三块五的原帖',desk,reading);
  sheet.classList.add('qr-uncut');
  heading.setAttribute('aria-level','2');
  lead.classList.add('rvPaperPair')
 }
 Q.cutNumber='37<i class="rvClippingStaple" role="img" aria-label="末两位被订书钉打穿">□□</i>';
 W.numberTorn=()=>!!(!S.guest&&!S.ending&&S.clues.path&&W.photoReturned()&&!hasRead('seek')&&!S.clues.postNo&&!oldTitle());
 W.handlers.torn=()=>{
  if(!W.numberTorn())return;
  W.ensure().flags.seenTorn=true;persist(false);
  modal('向晚的附件　/　2023.08.17',`<div class="rvTorn">
   <div class="rvFragment"><span>失物版　${Q.cutNumber}</span>
   <b>北栈，十六号傍晚……</b>${a('show','逆光社 · 散场代读 ↗')}</div>
   ${W.gateSlip()}
   <div class="choices">${a('source','查 2011 年原刊 ↗')}${b('search','搜这半句','北栈 十六号傍晚','jump')}${here().id==='topic'?'':a('topic',hasRead('topic')?'回送审图说 ↗':'看送审图说 ↗')}</div></div>`)
 };
 W.pressReady=()=>!S.guest&&!practice&&!S.ending&&correctionReady()&&canSend();
 W.pressDoor=()=>W.pressReady()?a('release','去发稿台看最后一版','primary'):'';
 function edit(lead){
  const group=lead.querySelector('.proofbox');
  if(!group)return;
  W.under(all(lead,':scope>.quote-text,:scope>.choices,:scope>.added-links,details[data-expand=topic]'),'来稿与出处',group)
 }
 function corrected(lead){
  if(!S.story.caption||S.clues.proof||S.ending)return;
  site(lead,'press','去印刷间取样','向晚　“那年报题只有七格。原来的信，多一个字。”')
 }
 // 图栏把两份实物摆出来。初次判断只给观察结果，成功后才写出解释。
 W.ledgerImages=()=>W.ticketPhotos();
 W.ledgerQuestion=()=>W.ticketQuestion();
 W.responseLetter=txt=>`<section class="rvReturn parcel-response">${txt.split('\n\n').map(p=>'<p>'+esc(p)+'</p>').join('')}</section>`;
 function focusLedger(lead){
  W.prepareTicketBook(lead)
 }
 // 没查完的材料可以照常点击。查过的原件移入同一只信封。
 function focusRelay(lead){
  const desk=lead.querySelector('.parcel-desk,.parcel-sent');if(!desk)return;
  W.guideParcel(desk);
  const notes=W.under(all(lead,':scope>.by,:scope>.quote-text,:scope>.choices,:scope>.added-links,:scope>.rvWalkCard'),'代转说明与原帖',desk,!Q.compactReading());
  if(notes?.querySelector('mark'))notes.open=true
 }
 function focusDeck(lead){
  Q.arrangeDeck(lead)
 }
 function index(lead,v){
  const {id}=v;
  switch(id){
   case 'copies':clip(lead);break;
   case 'topic':edit(lead);break;
   case 'correction':corrected(lead);break;
   case 'source':case 'reprint':{
    const slip=lead.querySelector('.proof-source');
    if(!slip)break;
    W.under(all(lead,':scope>.choices,:scope>.added-links'),'附页和来函',slip);
    if(id==='reprint'&&!hasRead('source')&&!S.clues.fold)feature(slip.querySelector('[data-go=source]'));
    else if(id==='source'&&!hasRead('reprint')&&!S.clues.fold)feature(slip.querySelector('[data-go=reprint]'),'对照 08:25 网摘 ↗');
    else if(hasRead('reprint')&&hasRead('source')&&!S.clues.fold)feature(slip.querySelector('[data-go=copies]'),'带回剪报桌 ↗');
    if(id==='source'&&W.flags().shelfB4)site(lead,'press','回印刷间','B4 版留在原刊架上。');
    break
   }
   case 'proof':{
    const tray=lead.querySelector('.rvType');
    if(tray)W.under(all(lead,':scope>.added-links,:scope>.choices,:scope>.quote-text,details[data-expand=proof]'),'原版、付印单和订阅记录',tray);
    break
   }
   case 'relay':
    if(Q.relayStep().target==='l62')site(lead,'darkroom','也可去照相丁的暗房','那张五寸小样还留在暗房。');
    break;
   case 'l62':
    if(!S.clues.l62)site(lead,'darkroom','去照相丁的暗房','把五寸小样从相纸里洗出来。');
    break;
   case 'register':
    if(!v.cat&&!S.clues.catalog)site(lead,'archive','去资料室翻 3 号柜','柜门上贴着冲印店的纸条。');
    if(S.clues.catalog)site(lead,'studio','去江面电台','取带卡上盖着三号柜的章。');
    break;
   case 'blue':if(S.clues.catalog)site(lead,'studio','去江面电台','值班室的双盘机还开着。');break;
   case 'sub':case 'print':{
    const original=lead.querySelector('details[data-expand="'+id+'"]');
    const slip=lead.querySelector('.proof-attachment');
    if(original&&slip){
     slip.after(original);
     original.querySelector('summary').textContent=Q.foldHead()?'翻开题签，读完整原件':'重看原件'
    }
    break
   }
   case 'terms':if(Q.mayRewind(S)&&correctionReady())site(lead,'editor','去晚报社看版样','向晚在编辑室。');break;
  }
 }
 // 从署名来，再从署名走。把两张凭据各自的原文留在上面，副本收在旁边。
 function signaturePage(lead,v){
  const claim=v.id==='claim',sheet=lead.parentElement;
  const slip=claim?sheet.querySelector('#r-claim-1'):lead;
  if(!slip)return;
  const member=slip.querySelector('.by [data-act=member]');
  if(!member)return;
  if(claim){
   const original=all(lead,':scope>.by,:scope>.quote-text,:scope>.choices');
   W.under(original,'照相丁的招领帖 · L59 到 L63',null,v.anchor==='claim'||!!v.all&&v.anchor!=='claim-1');
   slip.classList.add('rvPrintOrder')
  }else{
   W.under(all(lead,':scope>.qr-action,:scope>.choices,:scope>.added-links'),'来函所附 · 原刊和原楼');
   slip.classList.add('rvLetterStub')
  }
  // 查看过的署名有一枚小夹印。切换凭据后，不把另一张也误标成已盖章。
  const attached=S.clues.memberSlip===slip.dataset.record;
  member.classList.add('rvSealControl');
  member.textContent=attached?'✓ 已夹签名':'查会员号';
  if(attached&&S.clues.number)member.textContent='✓ 署名已核';
  slip.querySelector('.rack [data-act=member]')?.remove();
  const mail=slip.querySelector('.rack [data-go=relay]');
  if(mail&&(hasRead('relay')||attached)){
   mail.textContent=attached?(hasRead('relay')?'带签名回代转单 ↗':'带签名去代转 ↗'):'回代转单 ↗';
   if(attached)feature(mail)
  }
 }
 function openingThread(lead,v){
  W.under(all(lead,':scope>.choices,:scope>.added-links'),'版规与站务补链');
  if(v.only||v.all||v.anchor&&v.anchor!=='seek'||v.toReply||S.clues.only)return;
  const sheet=lead.parentElement,control=sheet.querySelector('.qr-thread .qr-full');
  if(!control||sheet.querySelector('.reply :is(mark,[data-echo-target]),.reply.located,.qr-fold[open]')&&!v.qrFull)return;
  sheet.classList.add('rvFirstPost');
  const sync=()=>{
   control.setAttribute('aria-expanded',String(!!v.qrFull));
   control.textContent=v.qrFull?'收起回复':'读整帖'
  };
  sync();control.addEventListener('click',sync);
 }
 // 早到发稿台只递出一张待查的纸条。整份清单和原页出处仍可主动翻阅。
 function waitingCard(lead){
  const card=lead.querySelector('.ed-wait'),actions=card&&all(card,'.choices > button');
  if(!actions?.length)return;
  const [next,...rest]=actions;
  feature(next);
  const filed=W.under([...rest,...all(lead,':scope>.choices,:scope>.added-links')],'向晚的封版清单',card);
  if(filed&&rest.length){
   const list=document.createElement('div');list.className='choices';
   list.append(...rest);filed.querySelector('summary').after(list)
  }
  card.classList.add('rvHeldProof');
  if(!S.story.caption&&!S.clues.cut){
   const note={ledger:'旧帖和稿子上贴的，是同一张照片吗？',seek:'稿上说人失踪了。原来的启事里，写的是哪一句？',
    copies:'这几张剪报，算几家人问过了？',topic:'把能核实的那部分留给我。'}[next.dataset.go];
   if(note)card.querySelector('p').textContent='“'+note+'”'
  }
 }
 function contactPrint(lead){
  const doc=lead.querySelector('.opt-photo'),quote=lead.querySelector(':scope>.quote-text');
  const hint=doc?.querySelector('.opt-hints');
  if(!doc||!hint||!quote)return;
  hint.before(quote);
  hint.innerHTML=Q.inputHint('点图放大，拖动镜片。','点图放大，可拖动或按方向键。');
  const detail=lead.querySelector(':scope>details[data-expand]');
  const saved=W.under([...all(lead,':scope>.by'),detail?.querySelector('blockquote')],'照相丁的原帖和参数',doc,detail?.open);
  if(saved&&saved.querySelector('blockquote'))detail.remove()
 }
 // 街坊图、全城搜索和屋主门牌共用同一条路。门牌不占支线名额。
 W.photoShop=(query,style='jump',area=0)=>{
  if(S.guest||practice||!query||!W.streets.darkroom||area&&area!==W.streets.darkroom.area)return '';
  const word=query.replace(/\s+/gu,'');
  if(!/^(?:(?:照相丁|丁叔|丁师傅|西堤照相馆|照相馆)(?:的?暗房)?|暗房|西堤暗房)$/u.test(word))return '';
  if(!W.access().street&&!hasRead('l62')&&!S.clues.l62)return '';
  return W.classic()?a('l62','照相丁的暗房 · 晾片架 L62 ↗',style):key('walk:darkroom','去照相丁的暗房 ↗',style)
 };
 W.casePage=(box,v)=>{
  if(S.guest||practice||v.missing)return;
  if(v.id==='hutding')box.querySelector('.home-strip')?.insertAdjacentHTML('beforeend',W.photoShop('照相丁'));
  if(v.id==='l62'&&(S.ending||S.clues.l62)&&!W.classic()&&!box.querySelector('[data-w="walk:darkroom"]')){
   const photo=box.querySelector('.opt-photo');
   photo?.insertAdjacentHTML('afterend',W.photoShop('暗房'))
  }
  if(S.ending)return;
  const lead=box.querySelector('.sheet>.lead');if(!lead)return;
  index(lead,v);
  if(v.id==='ledger')focusLedger(lead);
  if(v.id==='relay')focusRelay(lead);
  if(v.id==='deck')focusDeck(lead);
  if(['sub','print','release'].includes(v.id)){
   const target=lead.querySelector('.rvComposing,details[data-expand=print],details[data-expand=sub]');
   if(target){
    const isSlip=v.id!=='release';
    const parts=all(lead,':scope>.by,:scope>.quote-text');
    // 题签已有回原楼或对印的动作。原页的重复路标随借阅记保留，完整网页仍在原处。
    if(isSlip&&Q.compactReading())parts.push(...all(lead,':scope>.choices'));
    W.under(parts,isSlip?'借阅记和原出处':'向晚的排版要求',target)
   }
  }
  if(Q.compactReading()&&['rules','migrate'].includes(v.id)){
   // 避免同时把“去哪里核签名”和“信能不能收到”当成眼前的问题。
   const active=lead.querySelector(':scope>.rvYearsLead');
   const records=all(lead,':scope>.choices,:scope>.added-links').filter(group=>{
    if(group.matches('.added-links'))return true;
    if(v.id==='rules')return !!active;
    if(group.querySelector('[data-go=rules]'))return !!active?.querySelector('[data-w="trail:rules"]');
    return !!active||!!group.querySelector('[data-go=claim],[data-go=errata]')
   });
   W.under(records,v.id==='migrate'?'签名出处与站务链接':'启事、晚报与代转');
   lead.classList.add('rvCounterNotice')
  }
  if(Q.compactReading()){
   if(v.id==='seek')openingThread(lead,v);
   if(v.id==='release')waitingCard(lead);
   if(v.id==='l62')contactPrint(lead);
   if(v.id==='claim'||v.id==='errata')signaturePage(lead,v)
  }
 }
})();
