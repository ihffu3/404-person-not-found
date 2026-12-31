'use strict';
// 栖川在线 · 代转信封。凭据只核一次。站内核对与真正随信送出的东西分开记。
(()=>{
 const W=QCWorld, key=W.button;
 const cards={'claim-1':'L62 取片留言',errata:'勘误第 42 条附签'};
 const questions={greet:'你和拍照的人打过招呼吗？',wave:'隔着窗，你和拍照的人打过招呼吗？',lens:'见到拍长椅的姑娘，你想跟她说什么？',prints:'那两张五寸的，后来拿到了吗？'};
 // 收到回信后再查到后窗，也不改寄出时写下的那句。旧问句跟原存根走。
 const greeting=q=>['lens','wave','greet'].includes(q);
 const wording=q=>greeting(q)?q:positionOK()?'wave':'greet';
 const copies={sub:'0817 订阅信',print:'节目单背页'};
 const entries={'claim-1':'L62 取片留言 · 只附编号',errata:'勘误第 42 条附签 · 盖章联',mask:'L62 小样出处 · 后窗，人像已遮挡'};
 const rejects={
  rumor:['旧网摘','这行「失踪」从哪儿来的？传闻就别往她信箱里递了。'],
  phone:['旁人的电话','这号是旁人的。回邮用版务编号，别把人家的电话抄进去。'],
  whole:['整张照片','她没答应把整张照片寄出去。认得出人的地方先遮掉。']
 };
 const desk=()=>!S.guest&&!practice&&!S.ending;
 const filed=()=>!!(received('request')||received('return')||S.clues.consent);
 const draft=()=>S.story.parcel||{};
 const known=id=>typeof id==='string'&&owns(cards,id);
 const source=()=>filed()&&known(draft().proof)?draft().proof:known(S.clues.memberSlip)?S.clues.memberSlip:'';
 const original=()=>filed()&&owns(copies,draft().origin)?draft().origin:S.clues.sub?'sub':S.clues.print?'print':'';
 const fields={paper:entries,question:questions,proof:cards,origin:copies};
 Q.goodParcel=v=>!!v&&typeof v==='object'&&!Array.isArray(v)&&
  Object.entries(v).every(([k,x])=>k==='title'?typeof x==='boolean':
   owns(fields,k)&&typeof x==='string'&&owns(fields[k],x))&&
  (!v.proof||v.paper==='mask'||v.proof===v.paper)&&(!v.origin||!!(v.question&&v.title&&v.paper));
 Q.relaySource=()=>cards[source()]||(S.clues.number||filed()?'此前已核，来源未留存':'第二处署名');
 Q.relaySourceId=source;
 const knowsPrint=()=>source()==='claim-1'||S.story.sawClaim||hasRead('l62')||W.flags().lensCompared||S.tasks.stl?.done;
 const addressed=()=>!!(hasRead('seek')&&oldTitle()&&S.clues.number&&W.flags().renewed&&hasRead('migrate')&&hasRead('rules'));
 Q.relayReady=()=>!!(addressed()&&S.clues.l62);
 Q.canSignHere=()=>desk()&&!filed()&&addressed()&&!S.clues.l62&&hasRead('l62')&&W.flags().turned===true&&
   !!Q.lensCheck().ready&&['map','photo','frame'].includes(Q.lensEvidence());
 Q.parcelComplete=()=>{
  const d=draft();
  return desk()&&!filed()&&Q.relayReady()&&owns(questions,d.question)&&d.title===true&&
   (d.paper==='mask'||known(d.paper)&&d.paper===source())
 };
 const step=(target,label,note,action='',value='')=>({target,label,note,action,value});
 Q.relayStep=()=>{
  const c=S.clues,d=draft();
  if(received('return'))return step('mailbox','重读二两冰的信','她的回信留在值班信箱。','mail','return');
  if(c.consent)return step('register','翻馆藏目录','此前已核，本人许可已留存。');
  if(received('request'))return step('mailbox','查收代转回执','重楼已经转给原楼主。','mail','request');
  if(!hasRead('seek'))return Q.hasPostNumber()?step('seek','翻 3716 原楼',source()?'这张卡已夹好，还缺原楼署名。':'先看原楼主写的启事。'):
   step('seek','翻北栈那张启事',source()?'这张卡的署名，在失物版也能找到吗？':'收信人那一栏，该填谁？');
  if(!c.number){
   if(!c.memberSeek)return step('seek','翻原楼会员卡',source()?'另一张卡在手，还缺原楼署名。':'3716 的发帖人用的是哪个号？','member','seek');
   if(!source())return step('claim-1','看取片留言署名','原楼卡已夹好，再查一处署名。','member','claim-1');
   return step('relay','看原文，核对署名',Q.relaySource()+'与原楼是同一个号吗？','match')
  }
  if(!W.flags().renewed){
   if(W.canOpenYears?.()===false)return step('seek','只看楼主','原账号在迁站以后还用过吗？','only');
   if(W.flags().crossYears){
    if(!hasRead('migrate'))return step('migrate','查迁站公告',Q.knowsDoor()?'小屋打不开，论坛还能收信吗？':'搬家以后，旧号还能收信吗？');
    if(!hasRead('rules'))return step('rules','翻旧版规','「还找。」是谁贴的？')
   }
   return step('relay',W.flags().crossYears?'填写收件栏':'比对续挂底单','迁站前后，原账号还能收信吗？','years')
  }
  if(!hasRead('migrate'))return step('migrate','翻迁站公告','核实旧站的收信办法。');
  if(!hasRead('rules'))return step('rules','翻旧版规','核实原账号续挂的规则。');
  if(!oldTitle())return hasRead('print')?step('print','对照节目单背页','用原楼的首发记录核对当年剪下的题签。'):
   step('sub','查 3716 首发当天的订阅信','信封里留着楼主起的题目。');
  if(!c.l62){
   if(Q.canSignHere())return step('relay','核对摄制人','背签上有两个人名。谁掌机，谁冲印？');
   if(Q.lensCheck?.().ready)return step('l62','核对印样背签','机位对上了。背签和摄制记录，署名也对吗？');
   if(Q.printPicks?.().held==='1')return step('l62','看五寸样的右边',Q.boardEvidence()+'。窗扇是用什么固定的？');
   return knowsPrint()?step('l62','核对 L62 印样',Q.relaySource()+'已对上。印样从哪儿拍的？'):
    step('l62','看照相丁的五寸样','署名对上了。哪张照片能让她认出当年的事？')
  }
  if(!owns(questions,d.question))return step('relay','给二两冰写信','想请重楼替你问哪件事？');
  if(!d.title)return step('relay','附上已核原题','问题写好了，别忘了附原题。');
  if(!d.paper)return step('relay','选一件随信凭据','原题已附，还缺一件能认出来的东西。');
  return step('relay','查看待寄的信','寄出前，看看随信附了什么。')
 };
 Q.parcelMaterials=()=>{
  const c=S.clues;
  return [
   [hasRead('seek')&&(c.memberSeek||c.number),Q.hasPostNumber()?'3716 原楼会员卡':'失物版原楼会员卡','seek'],
   [c.number,Q.relaySource(),source()||(c.number?'':'claim-1')],
   [W.flags().renewed,'跨迁站续挂底单','seek'],
   [hasRead('migrate'),'迁站公告','migrate'],[hasRead('rules'),'失物版版规','rules'],
   [oldTitle(),oldTitle()?'原题 · '+copies[original()]:'带楼号的原题',original()||'sub'],
   [c.l62,(c.l62||knowsPrint()?'L62 对样':'五寸样片')+(c.l62&&Q.lensSource?.()?' · '+Q.lensSource():''),'l62']
  ]
 };
 // 同一楼还有“回到 3716”等普通链接。只有明确查卡的来路才在落地后翻卡。
 const cardLink=(id,label,cls='jump')=>
  `<button type="button" class="${cls}" data-go="${id}" data-member-card="${id}">${esc(label)} ↗</button>`;
 Q.followMemberCard=(btn,other)=>{
  const id=btn.dataset.memberCard;
  if(!id||id!==btn.dataset.go||id!=='seek'&&!known(id))return false;
  if(!desk()||filed()||!hasRead('seek')||!pageAllowed(R[id]))return false;
  const before=here(),page=R[id].page;
  if(other||S.hidden||before.id!==page){
   go(id,{all:id!==page},other);
   if(before===here())return true // 标签已满，旧页可能恰好也有同一处署名。
  }else shut();
  const chip=paper.querySelector(`[data-act=member][data-val="${id}"]:enabled`);
  if(here().id===page&&!dlg.open&&chip?.getClientRects().length){
   focusChoice(chip);
   W.showMember(id)
  }
  return true
 };
 Q.parcelButton=(s=Q.relayStep(),cls='primary')=>{
  if(s.action==='member'&&(s.value==='seek'||known(s.value)))return cardLink(s.value,s.label,cls);
  if(s.action==='years')return key('years',s.label,cls);
  if(s.action==='match'||s.action==='mail'||s.action&&here().id===s.target)return b(s.action,s.label,s.value,cls);
  return a(s.target,s.label+(here().id===s.target?'':' ↗'),cls)
 };
 const attached=()=>{
  const d=draft();
  return [d.title?'原题《找拍黄雨衣的姑娘》':'',owns(entries,d.paper)?entries[d.paper]:''].filter(Boolean)
 };
 Q.parcelReceipt=()=>{
  const d=draft();
  if(!d.origin)return '站方留底　'+(source()?Q.relaySource()+'与原楼同号。\n随信清单未留存。':'此前已核，来源未留存。');
  return '站方留底　'+Q.relaySource()+(source()?'与原楼同号':'')+'\n随信　'+attached().join('、')+
   '\n问题　'+(questions[d.question]||'')+'\n回邮　版务编号'
 };
 // 收件箱排列表时也会取回执的标题。只有真的拆开，才看得到随件的八字原题。
 Q.modules.push({letter(id){
  if(id==='request'&&draft().origin&&draft().title&&!S.guest&&!practice)S.story.sawFullTitle=true
 }});
 Q.replyBody=()=>{
  const opening=draft().question==='prints'?'我记得那两张五寸。后来取没取，我记不清了。留白边，是想让妈妈写上日期。那时我在找拍长椅的姑娘。':['wave','greet'].includes(draft().question)?'她隔着窗抬了抬手。我两只手都抱着凳子，只好冲她点了两下头。我找拍长椅的姑娘，就是想跟她说声谢谢。':draft().question==='lens'?'想跟拍长椅的姑娘说声谢谢。她隔着窗抬了抬手。我两只手都抱着凳子，只好冲她点了两下头。':'我找的是拍我的姑娘。';
  return [opening+'我想剪一卷给我妈，补一份退休礼物。那年我二十一，穿的是我妈的黄雨衣。这些年我翻来覆去看的，就那十秒。船钟响两下，画面就黑了。',
   '她走的那年，我把家里的磁带放了个遍。每一盘都有「各位旅客」。',
   '上回在菜场听见一个人叫我，声音像她。我拎着一袋豆子站了好久。',
   '我想留一句她下班以后叫我小名的声音。那天她喊了好几声，我好像只顾着搬凳子了。',
   '别放到网上，也别再登照片。要是真能剪下来，我想过两种办法。',
   '寄的话，只寄给我。我想随身带着。哪天又在菜场听见有人喊，就能听听是不是一样。',
   '留在馆里，就先替我收着。我把重楼给的取件号抄在旧船票背面了。等我敢听了，就带着票回北栈，坐到那张长椅上，自己按一下播放。'].join('\n\n')
 };
 const postmark=()=>W.flags().renewed?key('years','重看收件戳','jump'):'';
 const originals=()=>S.clues.number&&source()?b('viewMatch','对照两处署名原文','','jump'):'';
 function filing(){
  const rows=relayMaterials();
  return `<details class="parcel-files" data-expand="parcel-files" ${here().open?.includes('parcel-files')?'open':''}>
    <summary>核对底单</summary>
    <ul class="relay-list">${rows.map(([ok,title,id])=>`<li><span class="${ok?'filed':''}">${ok?'已核':'待查'}</span>${id?a(id,title+' ↗'):esc(title)}</li>`).join('')}</ul>
    ${W.flags().renewed?`<div class="choices">${postmark()}${W.mailboxLight()}</div>`:''}
    ${Q.hasIdSamples()?'<p class="rvSgnReply">'+(S.tasks.sgn?.done?'重楼　“歪眼镜猫回来了。” '+a('sgnThread','看修好的签名 ↗'):'重楼　“还有一格旧签名，也撞了名。” '+a('sgnDoor','看第十七格 ↗'))+'</p>':''}
   </details>`
 }
 function card(id,name,done){
  const digits=done&&id?R[id]?.member:'';
  return `<div class="parcel-card"><b>${esc(name)}</b>${digits?`<time>${esc(R[id].at.replaceAll('-','.'))}</time>`:''}
   <div class="parcel-digits" ${digits?'role="img" aria-label="会员号 '+esc(digits)+'"':'aria-hidden="true"'}>
    ${[...(digits||'·····')].map(x=>'<i>'+x+'</i>').join('')}
   </div>${S.clues.number&&digits&&id===source()?'<strong class="rvIdSeal">同一账号</strong>':''}</div>`
 }
 function registry(){
  const c=S.clues;
  return `<div class="parcel-registry">${card('seek',Q.hasPostNumber()?'3716 原楼':'失物版原楼',c.memberSeek||c.number)}
   ${card(source(),Q.relaySource(),!!source())}
   ${W.inkDates()}${c.number?'<p>她愿不愿意回信，得问她。</p>'+originals():b('wrongAvatar','按头像认人？','','jump')}
   ${filing()}</div>`
 }
 function editorReply(s){
  if(!hasRead('seek')){
   if(Q.hasPostNumber())return '楼号有了。你想问哪件事？先看看原话吧。';
   return S.clues.l62?'这张是北栈拍的吧？失物版有张启事，也提到十六号傍晚。':
    '你想问哪件事？北栈那帖提过「十六号傍晚」。'
  }
  if(s.action==='match')return '两张都在了。把两张卡放近看看。';
  if(s.action==='member'){
   if(source())return '这张我替你夹着。原楼上也留着一处署名。';
   if(S.clues.memberSeek)return '这张是楼里的。她在别处也签过名吗？';
   return '你想问哪件事？我得对过两处署名，才敢把信递出去。'
  }
  if(s.target==='migrate'||s.target==='rules')return '那年搬过家。信往哪儿送，得按当年的规矩来。';
  if(!W.flags().renewed)return '这号后来还有人用吗？我怕信白跑一趟。';
  if(!oldTitle())return (S.clues.l62?'样片核好了，可以附上遮了人像的小样出处。':'')+'我怕她记不得楼号，再捎上最初的题目吧。';
  return Q.lensCheck?.().ready?'看一眼背签。拍照的和洗照片的，别填反了。':
   '照相丁寄来一张五寸试样，背面有号。咱们得认出照片是从哪儿拍的。'
 }
 function pending(){
  const s=Q.relayStep();
  if(addressed()){
   const paired=Q.lensCheck?.().ready,board=Q.printPicks?.().held==='1';
   const needed=paired?'摄制人待核':board?Q.boardEvidence():'现场凭据待核';
   const direct=Q.canSignHere();
   const waiting=direct?(Q.envelopeLatch()?'B-02 的木窗扣和后窗的位置对上了。':'窗扣和挡雨板都对上了。')+'背签上，谁是掌机人？':paired?'窗扣和挡雨板都对上了。翻过来，看看谁拍的。':board?'窗扇是用什么固定的？':'照相丁寄来的五寸样，得先对上拍摄位置才能作凭据。';
   return `<div class="parcel-letter parcel-open"><h2>给 3716 的楼主　·　${draft().question?'已留稿':'草稿'}</h2>
    ${askLine()}<div class="parcel-wait"><b>随信　原题已核 · ${needed}</b><p>${waiting}</p>
    <div class="parcel-ways">${direct?key('letterCheck','核对背签与摄制记录','primary')+a('l62','重看 L62 原样 ↗'):Q.parcelButton(s)}</div></div></div>`
  }
  const other=s.target==='claim-1'?cardLink('errata','也可查勘误第 42 条附签'):s.target==='sub'?a('print','或翻节目单背页 ↗'):s.target==='print'?a('sub','或拆 0817 订阅信 ↗'):'';
  const years=!W.flags().renewed&&W.canOpenYears()&&s.action!=='years'&&!['migrate','rules'].includes(s.target)?key('years','比对续挂底单','jump'):'';
  const door=hasRead('seek')&&!Q.knowsDoor()?a('missing','去她的小屋留言 ↗'):'';
  const fragment=!hasRead('seek')&&!Q.hasPostNumber()&&(W.flags().gate||W.photoReturned());
  const route=fragment?a('show','拿 37□□ 去查代读原件 ↗','primary')+a('seek','请重楼按地点找 ↗'):Q.parcelButton(s);
  return `<div class="parcel-letter parcel-open"><h2>${Q.hasPostNumber()?'给 3716 的楼主':'收信人待核'}</h2>${door}
   <blockquote>“${esc(editorReply(s))}”<small>值班版主　重楼</small></blockquote>
   <div class="parcel-ways">${route}${other}${years}</div></div>`
 }
 const pick=(kind,id,text,on=false)=>key(kind+':'+id,text,'parcel-option',`aria-pressed="${on}" ${kind==='attach'?'draggable="true"':id==='prints'?'aria-describedby="parcelOrder"':''}`);
 function askLine(){
  const d=draft();
  // 冲印条只摘规格。店里的留边要求不替人签收，也不另记作看过摄影版认领。
  const [shop,order]=W.pack.printSlip;
  return `<div class="parcel-asks" role="group" aria-label="只问一件事">
    ${pick('ask','lens',questions[wording(d.question)],greeting(d.question))}
    <div id="parcelOrder">${a('claim-1','读二两冰的留言 ↗')}<span>${esc(shop)}　${esc(order.split('。')[0])}。</span></div>
    ${pick('ask','prints',questions.prints,d.question==='prints')}
   </div>`
 }
 function compose(){
  const d=draft(),item=source();
  if(d.title&&!S.guest&&!practice)S.story.sawFullTitle=true;
  const proof=item?pick('attach',item,item==='errata'?'盖章附签':'取片条编号',d.paper===item):'';
  return `<div class="parcel-letter"><h2>给 3716 的楼主</h2>
   ${askLine()}
   <div class="parcel-enclosure" role="group" aria-label="点一下或拖入信封">
    <div><b>题名选一张</b>${pick('attach','title','已核原题',!!d.title)}${pick('attach','rumor',rejects.rumor[0])}</div>
    <div><b>现场凭据选一件</b>${proof}${pick('attach','mask','遮挡的小样出处',d.paper==='mask')}
     ${pick('attach','phone',rejects.phone[0])}${pick('attach','whole',rejects.whole[0])}</div>
   </div>
   <div class="parcel-status" role="status"></div>
   <section class="parcel-preview" aria-label="站方实际寄件">
    <b>版务代转　·　仅原楼主收</b>
    <p>${esc(questions[d.question]||'写一句想问的话。')}</p>
    <span>随信　${esc(attached().join('、')||'点击附件，或拖到这里。')}</span>
   </section>
   <div class="parcel-bottom">${canRelay()?b('relay','请重楼转交','','primary'):'<span>'+esc(Q.relayStep().note)+'</span>'}</div>
   </div>`
 }
 Q.parcelDesk=()=>{
  if(filed()){
   const replied=received('return'),need=Q.tapeMissing();
   const next=!replied||!S.clues.consent?'':canSend()?correctionReady()?a('release','看最后一版 ↗'):a('topic','回报社核稿 ↗'):
    need?a(need.target,need.label+' ↗'):a('deck','回到成片断点 ↗');
   return `<section class="parcel-sent"><b>${replied?'二两冰回了信。':S.clues.consent?'此前已核，本人许可已留存。':'已经转到原楼主信箱。'}</b>
    <p>${esc(Q.relaySource())}　·　${draft().origin?'站方留底':'旧档'}</p>
    <div class="choices">${Q.parcelButton()}${received('request')&&replied?b('mail','查代转回执','request','jump'):''}${originals()}${next}</div>
    ${draft().origin?filing():postmark()}</section>`
  }
  return `<section class="relay-slip parcel-desk">${registry()}${Q.relayReady()?compose():pending()}</section>`
 };
 function keepEnvelope(focus){
  // 保持选中的附件和落点同时可见，避免拖到一半卷走下一排。大字放不下时优先留在手边。
  const target=paper.querySelector('.parcel-bottom [data-act=relay]')||paper.querySelector('.parcel-preview');
  if(target&&focus){
   const port=paper.getBoundingClientRect(),delta=target.getBoundingClientRect().bottom-port.bottom+10;
   if(delta>0&&focus.getBoundingClientRect().top-delta>=port.top+4)paper.scrollTop+=delta
  }
 }
 function choose(kind,id){
  if(!desk()||filed()||!addressed()||here().id!=='relay'||(kind==='attach'&&!Q.relayReady()))return;
  const letter=paper.querySelector('.parcel-letter');
  if(!letter)return;
  if(kind==='attach'&&owns(rejects,id)){
   const status=letter.querySelector('.parcel-status');
   status.textContent='重楼退回「'+rejects[id][0]+'」　'+rejects[id][1];
   status.scrollIntoView({block:'nearest'});
   keepEnvelope(letter.querySelector('[data-w="attach:'+id+'"]'));return
  }
  const d=S.story.parcel??={},prior=d.paper;
  if(kind==='ask'&&(id==='lens'||id==='prints')){
   const q=id==='lens'?wording(d.question):id;
   if(d.question===q)delete d.question;else d.question=q
  }
  else if(kind==='attach'&&id==='title')d.title=!d.title;
  else if(kind==='attach'&&(id==='mask'||known(id)&&source()===id)){
   if(id===d.paper)delete d.paper;else d.paper=id
  }else return;
  Q.audio?.tapeSwitch?.();
  const top=paper.scrollTop;
  letter.outerHTML=Q.relayReady()?compose():pending();
  if(prior&&d.paper&&prior!==d.paper)paper.querySelector('.parcel-status').textContent=
   '已换下'+({mask:'遮挡的小样出处',errata:'盖章附签','claim-1':'取片条编号'})[prior]+'。';
  const focus=paper.querySelector(`[data-w="${kind}:${id}"]`);
  paper.scrollTop=top;
  focus?.focus({preventScroll:true});
  // 写问句时不要把下一排凭据从指尖下挪走。夹入附件后才需要看信封。
  if(kind==='attach')keepEnvelope(focus);
  setDutyNote();persist()
 }
 W.moves.ask=id=>choose('ask',id);
 W.moves.attach=id=>choose('attach',id);
 let held='';
 paper.addEventListener('dragstart',e=>{
  const tag=e.target.closest('.parcel-enclosure [draggable]');
  if(!tag)return;
  held=tag.dataset.w.slice(7);e.dataTransfer.setData('text/plain',tag.textContent);e.dataTransfer.effectAllowed='copy'
 });
 paper.addEventListener('dragover',e=>{
  const tray=e.target.closest('.parcel-preview');
  if(!held||!tray)return;
  e.preventDefault();tray.classList.add('parcel-over');e.dataTransfer.dropEffect='copy'
 });
 paper.addEventListener('dragleave',e=>e.target.closest('.parcel-preview')?.classList.remove('parcel-over'));
 paper.addEventListener('dragend',()=>{held='';paper.querySelector('.parcel-over')?.classList.remove('parcel-over')});
 paper.addEventListener('drop',e=>{
  const tray=e.target.closest('.parcel-preview');
  if(!tray||!held)return;
  e.preventDefault();tray.classList.remove('parcel-over');choose('attach',held);held=''
 });
 Q.sendParcel=()=>{
  if(!desk())return;
  if(filed()){openMail(received('return')?'return':'request');return}
  if(!Q.parcelComplete()){
   if(here().id!=='relay')go('relay');
   return reject('relay',Q.relayStep().note)
  }
  const d=draft();
  if(source())d.proof=source();
  d.origin=original();
  shut();deliver('request');refresh();openMail('request')
 };
})();
