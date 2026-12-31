'use strict';
// 每年 8 月 16 日。版面上只有两个字，时间和迁站记录却能把「房子」与「人」分开。
(()=>{
 const W=window.QCWorld,{flags:f,button:b}=W;
 W.modern=()=>!W.classic()&&!S.guest&&!S.ending&&!practice;
 const tickets=Array.from({length:15},(_,i)=>2009+i);
 const editable=()=>!S.guest&&!S.ending&&!practice;
 const jump=(id,label,hot=false)=>b('trail:'+id,label,hot?'primary':'tool');
 const before=y=>y<2017;
 const clipped=()=>{
  const ids=[...S.pins.map(k=>S.clips.find(c=>c.key===k)),...S.clips];
  return [...new Set(ids.filter(c=>c&&R[c.id]?.renew).map(c=>+c.id.slice(6)).filter(y=>tickets.includes(y)))]
 };
 const years=()=>[f().yearA,f().yearB].filter(y=>tickets.includes(y));
 const crossed=()=>years().length===2&&before(f().yearA)&&!before(f().yearB);
 W.canOpenYears=()=>hasRead('seek')&&(!!S.clues.only||clipped().length>=2||crossed());
 W.needsYears=()=>editable()&&!S.clues.consent&&!received('request')&&!f().renewed&&hasRead('relay');
 W.renewQuestion=()=>{
  const [target,label,note]=!W.canOpenYears()?['seek','只看楼主','原账号在迁站前后都用过吗？']:
   !crossed()?['@years','比对续挂底单','找两张迁站前后的底单，看看日期。']:
   !hasRead('migrate')?['migrate','翻搬家公告',Q.knowsDoor()?'小屋打不开，信箱呢？':'搬家之后，信箱还在吗？']:
   !hasRead('rules')?['rules','查旧版规','这两字是怎么留在楼里的？']:
   hasRead('relay')?['@years','填写收件栏','迁站以后，这封信还能送到吗？']:
   ['@years','查联络方式','想问楼主一句“还找吗”，还能去哪儿问？'];
  return {note,label,target,place:target==='@years'?'seek':target,
   hints:['小屋的门牌和论坛会员号分开看。','旧站在 2017 年 7 月 1 日搬家。','各取一张搬家前后的底单，看版规和迁站说明。']}
 };
 W.moves.trail=id=>{
  if(!['seek','missing','migrate','rules','copies','topic','show','source','proof','claim','register','deck','terms','relay','release','l62','reprint','sub','print'].includes(id))return;
  if(dlg.open)shut();
  go(id)
 };
 // 只自动夹入亲自摘过的回执。手动换过的底单保留在原位。
 function fromClips(){
  if(f().renewed||crossed())return;
  const picks=clipped().slice(0,2);
  for(const y of picks){
   const side=before(y)?'yearA':'yearB';
   if(!tickets.includes(f()[side]))f()[side]=y
  }
  if(!crossed()&&picks.length>1&&!f().yearOther){
   f().yearOther=picks.find(y=>!years().includes(y))||0
  }
  f().crossYears=crossed();
  if(crossed())delete f().yearOther
 }
 const ticket=(y,caption)=>{
  if(!tickets.includes(y))return `<div class="rvEmptyDate"><span>${caption}</span><b>挑一张底单</b></div>`;
  const stamp=R['renew-'+y].at;
  return `<div class="rvDateTicket"><time>${stamp.slice(0,10).replaceAll('-','.')}</time><b>还找。</b><span>二两冰　${stamp.slice(11)}</span></div>`
 };
 function strip(){
  const line='<span class="rvMoveLine"><b><time>2017.07.01</time><br>旧站搬家</b></span>';
  const same=!crossed()&&tickets.includes(f().yearOther)&&years().length;
  let cells;
  if(same){
   const pair=[...years(),f().yearOther].sort((x,y)=>x-y).map(y=>ticket(y)).join('');
   cells=before(f().yearOther)?pair+line:line+pair
  }else cells=ticket(f().yearA,'搬家前')+line+ticket(f().yearB,'搬家后');
  return `<div class="rvDateStrip">${cells}</div>`
 }
 const proof=()=>`<div class="rvGround">
  ${f().yearB===2023?'':'<p><b>末次</b>　2023.08.16　18:09　还找。</p>'}
  ${hasRead('rules')?'<p><b>版规</b>　原账号点续挂，论坛才代贴。版主不能代续。</p>':''}
  ${hasRead('migrate')?'<p><b>公告</b>　'+(Q.knowsDoor()?'旧页没搬、主人不愿收录、地址不存在，看到的都是 404。论坛信箱单独保留。':'论坛会员号和信箱照旧。')+'</p>':''}
 </div>`;
 function receipt(){
  const s=Q.relayStep(),writing=s.target==='relay'&&!s.action;
  const ready=hasRead('relay')||received('request');
  const back=here().id==='relay'?b('foldParcel','回信封',writing?'primary':'jump'):jump('relay',ready?'回代转单':'去看代转单',writing);
  const lamp=W.mailboxLight();
  const hunt=!S.ending&&s.target==='claim-1'&&s.action==='member'&&S.clues.memberSeek&&!hasRead('claim');
  const next=hunt?a('claim','去照相丁的晾片架 ↗','primary'):Q.parcelButton(s);
  const address=S.clues.memberSeek||S.clues.number?'论坛会员 '+R.seek.member+' · 站内信箱':'失物版 3716 · 原楼主信箱';
  return `${crossed()?strip():'<p>此前已核，来源未留存。</p>'}
   <div class="rvPostalStamp"><b>${ready?'收件':'可联络'}　${esc(address)}</b>${Q.knowsDoor()&&ready?'<span>退件　风铃小屋旧地址</span>':''}</div>
   <p>原账号在 2023.08.16 续过挂。版面代贴了「还找。」${Q.knowsDoor()?'一张 404 看不出关门的缘故。':''}</p>
    ${hunt?'<p>2008.08.17，摄影版收了一批取片留言。谁还用这个号？</p>':''}
    <div class="choices">${S.ending?b('foldParcel','合起底单','primary'):(writing?'':next)+back}</div>
    ${hunt?`<details class="rvFindPrint"><summary>请重楼指一指</summary><div class="choices">${Q.parcelButton(s,'jump')}${a('errata','也可翻勘误第 42 条')}</div></details>`:''}
   ${lamp?'<details class="rvInkReview"><summary>回看凭据 · 两张底单的针孔</summary>'+lamp+'</details>':''}`
 }
 // 这里只试放收件条。没有写入代转信，也不替本人投递。
 function addressTrial(plan){
  return `<fieldset class="rvSort">
   <legend>${plan?'试填收件栏':'口信往哪儿递？'}</legend>
   <div class="rvAddressDock"><span class="rvAddressTag">${icon('mail')}二两冰 收</span>
   <small>拖到一格，或点选</small></div>
   <div class="rvBins">
    ${b('renew:auto','按空号退回','tool')}
    ${b('renew:active','论坛信箱','tool')}
    ${b('renew:word','小屋留言本','tool')}
   </div></fieldset>`
 }
 function sortAddress(){
  const tray=ins.querySelector('.rvSort'),tag=tray?.querySelector('.rvAddressTag');
  if(!tag)return;
  Q.dragSurface(tag);
  let hold;
  const clear=()=>{
   hold?.bin?.classList.remove('taking');hold?.copy?.remove();hold=null
  };
  const update=e=>{
   const bin=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-w^="renew:"]');
   hold.bin?.classList.remove('taking');
   hold.bin=bin&&tray.contains(bin)?bin:null;
   hold.bin?.classList.add('taking');
   if(!hold.copy){
    const copy=document.createElement('span');
    copy.textContent='二两冰 收';copy.className='rvAddressLift';copy.setAttribute('aria-hidden','true');
    tag.append(copy);hold.copy=copy
   }
   const box=tag.getBoundingClientRect();
   hold.copy.style.transform='translate('+(e.clientX-box.left)+'px,'+(e.clientY-box.top)+'px) translate(-50%,-70%)'
  };
  tag.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||!editable())return;
   clear();hold={id:e.pointerId,x:e.clientX,y:e.clientY};
   tag.setPointerCapture(e.pointerId)
  };
  tag.onpointermove=e=>{
   if(hold?.id!==e.pointerId||!hold.copy&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)<5)return;
   update(e)
  };
  tag.onlostpointercapture=tag.onpointercancel=e=>{
   if(hold?.id===e.pointerId)clear()
  };
  tag.onpointerup=e=>{
   if(hold?.id!==e.pointerId)return;
   if(hold.copy)update(e);
   const key=hold.bin?.dataset.w;
   clear();
   if(key&&dlg.open&&tray.isConnected)W.moves.renew(key.slice(6))
  }
 }
 function exhibit(message='',keep=''){
  if(S.guest||practice||S.ending&&!f().renewed)return;
  const top=dlg.open&&dlg.classList.contains('rvDates')?dlg.scrollTop:0;
  const seen=years(),step=W.renewQuestion();
  const done=f().renewed;
  let content;
  if(done)content=receipt();
  else if(!W.canOpenYears())content=`<p>先看看发帖人这些年还留了什么。</p>${jump('seek',Q.hasPostNumber()?'翻 3716 原楼':'翻北栈那张启事',true)}`;
  else{
   const picks=tickets.map(y=>b('year:'+y,String(y),'rvStampKey',`aria-pressed="${seen.includes(y)}"`)).join('');
   const ready=crossed()&&step.target==='@years';
   const plan=hasRead('relay');
   const knock=step.target==='migrate'&&W.modern()&&!plan&&!Q.knowsDoor();
   const choices=ready?addressTrial(plan):'';
   const lookup=keep==='renew:word'&&!Q.knowsDoor()?jump('missing','试试这张旧门牌 ↗'):'';
   const wrong=!crossed()&&tickets.includes(f().yearOther);
   const msg=wrong?'两张都在迁站'+(before(f().yearOther)?'前':'后')+'。留着 '+seen[0]+' 年这张，换另一张。':crossed()?'':'各挑一张搬家前后的回执。';
   const note=`<div class="rvYearNote" role="status">${esc(message||msg)}${lookup}</div>`;
   content=`<div class="rvYearList" aria-label="可换的底单">${picks}</div>
    ${crossed()?strip()+note:note+strip()}
    ${ready?'<details class="rvPostProof"><summary>版规与迁站公告</summary>'+proof()+'</details>':crossed()?proof():''}
    ${ready?choices:crossed()?`<div class="choices">${knock?jump('missing','到二两冰家留言',true):''}${jump(step.target,step.label,!knock)}</div>`:''}`
  }
  modal('失物版 3716　/　续挂底单',`<div class="rvYears">${content}</div>`,'rvDates');
  sortAddress();
  if(keep){
   dlg.scrollTop=top;
   ins.querySelector(`[data-w="${keep}"]`)?.focus({preventScroll:true});
   if(message)ins.querySelector('.rvYearNote')?.scrollIntoView({block:'nearest'})
  }
 }
 W.handlers.foldParcel=()=>shut();
 W.handlers.years=()=>{
  // 已核定的日期只读。封版后仍可翻看当时的底单，不再从新摘录里换卡。
  if(editable()&&!f().renewed&&W.canOpenYears()){fromClips();persist(false)}
  exhibit()
 };
 W.moves.year=y=>{
  if(!tickets.includes(+y)||!editable()||!W.canOpenYears()||f().renewed||!dlg.open||!ins.querySelector('.rvYears'))return;
  const k=before(+y)?'yearA':'yearB',prev=f()[k];
  if(prev!==+y&&tickets.includes(prev)&&!crossed())f().yearOther=prev;
  f()[k]=+y;f().crossYears=crossed();
  if(crossed())delete f().yearOther;
  persist(false);Q.audio?.tapeSwitch?.();setDutyNote();
  exhibit('','year:'+y)
 };
 W.moves.renew=value=>{
  if(!editable()||!crossed()||!dlg.open||f().renewed||W.renewQuestion().target!=='@years'||!ins.querySelector('.rvYears fieldset'))return;
  if(value!=='active'){
   f().wrongYear=true;persist(false);
   const hut=Q.knowsDoor()?'旧小屋打不开，留言板也进不去。续挂是在哪儿点的？':'小屋能留言吗？回执上只看得出她来过论坛。';
   exhibit(value==='auto'?'昨天还有人点过续挂。版规上说，谁能点？':hut,'renew:'+value);return
  }
  f().renewed=true;Q.audio?.snip?.();persist(false);refresh();exhibit()
 };
 function insert(after,html,cls='rvLead'){
  const el=document.createElement('div');el.className=cls;el.innerHTML=html;after.after(el);return el
 }
 W.under= (elements,caption,place,open=false)=>{
  const list=[...elements].filter(Boolean);
  if(!list.length)return;
  const notes=document.createElement('details');notes.className='rvBehind';
  notes.dataset.expand='source/'+caption;
  notes.open=open||!!here().open?.includes(notes.dataset.expand)||list.some(node=>node.matches('.located')||node.querySelector('mark'));
  const summary=document.createElement('summary');summary.textContent=caption;notes.append(summary);
  if(place)place.after(notes);else list[0].before(notes);
  notes.append(...list);
  return notes
 };
 function show(lead,v){
  const original=lead.querySelector('details[data-expand=show]'),sheet=lead.closest('.sheet');
  if(!original||lead.querySelector('.gate-paper'))return;
  const map=lead.querySelector('.opt-map'),legend=lead.querySelector('.map-caption');
  // 原楼、印样的阅读进度会变。返回时仍按这一页实际打开的入口摆放实物。
  const focus=!!(map&&(v.geometry||v.focusCamera));
  const heading=lead.querySelector('h1');
  if(Q.compactReading()&&heading&&!heading.childElementCount&&heading.textContent.startsWith(Q.sites.dv))
   heading.textContent=heading.textContent.slice(Q.sites.dv.length);
  const ticket=document.createElement('section');
  ticket.className='gate-paper';ticket.setAttribute('aria-label','逆光社 · 节目单留存件');
  const mark=text=>Q.highlight(text,activeHit);
  ticket.innerHTML=`<div><b>${mark('散场代读')}</b>　<time datetime="2008-08-18">2008.08.18</time><blockquote>${mark(R.seek.text)}</blockquote><small>${mark('不要在台下报名字。')}</small></div>
   <button type="button" data-go="seek" class="gate-stub"><span>${mark('失物版 '+R.seek.topic+'　›')}</span></button>`;
  const notes=document.createElement('details');
  notes.dataset.expand='show';notes.className='rvBehind gate-notes';
  notes.innerHTML='<summary>放映资料与留言</summary>';
  const link=lead.querySelector('[data-go=seek]');
  link?.remove();
  const full=original.querySelector('blockquote');
  const talk=sheet.querySelector(':scope > .qr-talk');
  const contents=[lead.querySelector(':scope > .by'),lead.querySelector(':scope > .quote-text'),full,
    ...lead.querySelectorAll(':scope > .choices,:scope > .added-links'),
    ...sheet.querySelectorAll(':scope > .reply'),talk].filter(Boolean);
  for(const el of contents)notes.append(el);
  notes.open=!!(v.open?.includes('show')||v.anchor&&v.anchor!=='show'||
    !focus&&(!Q.compactReading()||!v.fromPier&&!ticket.querySelector('mark')&&notes.querySelector('mark')));
  original.remove();lead.append(ticket);
  if(map){
   if(focus){
    lead.insertBefore(map,ticket);
    if(legend)map.before(legend);
    W.under([ticket],'散场代读与失物版票根',map)
   }else W.under([legend,map],'拍摄现场的机位图',ticket)
  }
  lead.append(notes);
 }
 function door(lead){
  const previous=tab().stack[tab().at-1];
  const label={seek:previous?.only?'回到十五年的回执':'回 3716 原楼',rules:'回续挂版规',relay:'回代转单',claim:'回取片留言',errata:'回勘误附签'}[previous?.id];
  const back=label?windowBack(label):a('seek',Q.hasPostNumber()?'回 3716 原楼':'翻北栈的失物启事');
  const mail=previous?.id==='migrate'&&editable()&&!f().renewed&&crossed()&&W.renewQuestion().target==='@years';
  lead.classList.add('rvLostHome');
  lead.innerHTML=`<div class="rvHomePlate">风铃小屋 · 二两冰</div><div class="error404">404</div>
    <h1>此人不存在。</h1><div class="choices">${back}${a('migrate',mail?'查收信办法 ↗':'迁站说明 ↗')}</div>`
 }
 const windowBack=label=>`<button type="button" data-act="back" class="jump">${label}</button>`;
 // 整帖里也读得到每年那两个字。只认亲眼看过的末次和另一年，不能替玩家比底单。
 let leaveThread;
 W.moves.renewStrip=()=>{
  if(editable()&&here().id==='seek'&&!here().only)paper.querySelector('#r-seek [data-act=only]')?.click()
 };
 function readThrough(paper,lead,v){
  const last=paper.querySelector('#r-renew-2023');
  if(!last||!lead.querySelector('[data-act=only]')||received('request'))return;
  insert(last,b('renewStrip','把楼主的回执连起来看','','jump'),'rvLastStamp');
  if(S.clues.only||typeof IntersectionObserver==='undefined')return;
  let earlier=false,latest=false,timer;
  const view=new IntersectionObserver(batch=>{
   for(const e of batch){
    const shown=e.isIntersecting&&e.intersectionRatio>=.6;
    if(e.target===last)latest=shown;
    else if(shown)earlier=true
   }
   clearTimeout(timer);
   if(earlier&&latest)timer=setTimeout(()=>{
    if(!last.isConnected||here()!==v||!editable()||dlg.open||document.hidden||S.hidden||!last.offsetHeight)return;
    if(!flag('only'))return;
    view.disconnect();
    setDutyNote();persist()
   },420)
  },{root:paper,threshold:.6});
  paper.querySelectorAll('.reply[data-record^="renew-"]').forEach(el=>view.observe(el));
  leaveThread=()=>{view.disconnect();clearTimeout(timer)}
 }
 W.yearsPage=(paper,v)=>{
  leaveThread?.();leaveThread=null;
  const lead=paper.querySelector('.sheet>.lead');if(!lead||v.missing)return;
  if(v.id==='show'){show(lead,v);return}
  if(v.id==='missing'){
   if(editable())f().sawDoor=true;
   door(lead);return
  }
  if(!editable())return;
  if(v.id==='seek'){
   if(v.fromParcel&&!v.only)lead.insertAdjacentHTML('afterbegin',
    '<div class="rvSeekTag">重楼回查 · 北栈<span>失物版　37<b>16</b></span></div>');
   if(!v.only){
    readThrough(paper,lead,v);
    const card=lead.querySelector(':scope>.by [data-act=member]');
    const link=lead.querySelector('.archive-voice [data-go=missing]');
    if(card&&link&&!Q.knowsDoor()){
     link.textContent='旧小屋 ↗';link.className='chip';card.before(link)
    }
    return
   }
   const roll=lead.querySelector('.qr-roll'),row=lead.querySelector('.archive-voice');
   if(!roll||!row)return;
   roll.after(row);
   row.classList.add('rvYearsLead');
   if(W.modern()&&hasRead('rules'))row.insertAdjacentHTML('beforeend','<span class="rvRuleNote">原账号点续挂，论坛才代贴。</span>');
   if(received('request'))return;
   const door=row.querySelector('[data-go=missing]');
   const checked=Q.knowsDoor();
   const contact=checked||hasRead('relay')||S.clues.memberSeek||f().renewed;
   if(door)door.textContent='敲敲二两冰的门 ↗';
   if(contact){
    const send=lead.querySelector('.added-links [data-go=relay]');
    if(send){
     send.textContent='给二两冰写信 ↗';send.setAttribute('aria-label','给二两冰写信，站方代转，2023 年补链');
     send.insertAdjacentHTML('beforeend','<small class="rvMailYear">2023 · 版务补链</small>');
     row.prepend(send)
    }else row.insertAdjacentHTML('afterbegin',a('relay','给二两冰写信 ↗'));
    if(checked&&!S.clues.cite)row.insertAdjacentHTML('beforeend',a(S.clues.fold?'topic':'copies',S.clues.fold?'核对报纸图说 ↗':'看晚报的剪报 ↗'))
   }
   if(hasRead('relay')||hasRead('rules')||hasRead('migrate')||clipped().length>=2||f().renewed){
    row.insertAdjacentHTML('beforeend',b('years',f().renewed?'看收件戳':'比对续挂底单','jump'))
   }
   if(checked&&door)door.remove();
   else if(door){
    door.classList.remove('jump');door.classList.add('primary');
    row.prepend(door);
    const rules=roll.querySelector('[data-go=rules]');
    if(rules&&W.modern())door.after(rules)
   }
   return
  }
  if(!['rules','migrate'].includes(v.id)||!hasRead('seek')||received('request'))return;
  const anchor=lead.querySelector(':scope>.quote-text')||lead.querySelector('h1');
  if(!anchor)return;
  const step=W.renewQuestion();
  const knock=v.id==='rules'&&W.modern()&&!Q.knowsDoor()&&!hasRead('migrate')&&!hasRead('relay')&&!f().renewed&&step.target==='@years';
  const action=knock?a('missing','去问二两冰 ↗','primary')+b('years',step.label,'jump'):f().renewed?a('relay',hasRead('relay')?'回代转单 ↗':'请站方代转 ↗'):step.target==='@years'?b('years',step.label,'primary'):jump(step.target,step.label,true);
  const plate=v.id==='migrate'&&!Q.knowsDoor()&&!f().renewed?a('missing','试开二两冰的旧门牌 ↗','jump'):'';
  insert(anchor,plate+action,'rvYearsLead')
 };
})();
