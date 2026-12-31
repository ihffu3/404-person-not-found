'use strict';
// 印样上的物件、背签与摄制组的留档。对样桌与网页共享观察，回看不补写出处。
(()=>{
 const W=QCWorld,{button:key,flags:f,main}=W;
 const modern=()=>W.modern();
 W.pack.contact=['L62 小样','背面写着「乙，候船室后窗」。右边的木窗扣拦住雨衣，下沿有一条刷漆的木板。'];
 W.pack.spool=['乙卷取带卡','蓝单 26，北栈，后窗，08.08.16。拿去电台的取带柜。卡上没有私人录音。'];
 const atPrint=()=>!S.guest&&!practice&&here().id==='l62';
 const frameTrip=()=>W.classic()?'':key('walk:hall',S.tasks.stl?.done?'去 2023 年的候船室':'回看 2008 候船室');
 const solved=()=>!!S.clues.l62;
 const atTable=()=>atPrint()&&dlg.open&&ins.querySelector('.rvPrintEvidence');
 const atLetter=()=>here().id==='relay'&&dlg.open&&ins.querySelector('.rvLetterProof')&&Q.canSignHere();
 const atStamp=()=>atTable()||atLetter();
 const papers={
  map:['逆光社 · 北栈取景图','后窗对着长椅。乙机压低，挡雨板就进了画面。'],
  photo:['照相丁 · 候船室全景','芦花面馆和售票口之间，乙机紧贴后窗那块短板。'],
  frame:['候船室 · 2008 旧景复原','拿来的取景框与印样叠过，下沿亮漆正好相合。'],
  prior:['旧校对记录','下沿已核过，保留原来的判断。'],
  print:['照相丁 · 五寸试印','窗扣和黑边都在相纸白边以内。']
 };
 function sourceSlip(){
  const source=Q.lensEvidence(),paper=papers[source];
  if(!paper)return '';
  const detail=Q.lensCheck().frame&&!solved()?'现场叠过印样，窗扣和挡雨板都对上了。':paper[1];
  return `<div class="rvLensSlip"><strong>${Q.lensSource()}</strong>　${paper[0]}<div>${detail}</div></div>`
 }
 function afterPrint(){
  // 迁站的借题没有「拍」字。对过楼号，也可能还没有打开题签。
  if(S.clues.consent){
   const reply='二两冰说，她找的是拍她的姑娘。';
   return reply+(S.clues.catalog?'蓝单 26 上也记着这台乙机的带子。':'收摊后，小半卷把那卷带子交给了谁？')
  }
  return hasRead('seek')&&(oldTitle()||S.clues.proof)&&!Q.foldHead()?'楼主要找的是这位摄制员吗？':''
 }
 function printNext(primary='primary'){
  if(S.clues.consent)return a('guest-blue','去原页看交带留言 ↗');
  // 楼号会从节目单、剪报等处先拿到。没读启事时先循照片上的取片栏查人。
  if(!hasRead('seek')){
   const trace=S.story.sawClaim||S.clues.memberSlip==='claim-1'?
    a('seek',Q.hasPostNumber()?'翻 3716 原楼 ↗':'翻北栈的失物启事 ↗',primary):
    a('claim-1','查谁来取片 ↗',primary);
   return trace+key('trail:relay','问版主')
  }
  return key('trail:relay',hasRead('relay')?'把印样带回代转单':'带小样去代转',primary)
 }
 // 已经拿机位图、旧照或后窗现场作过证，最后一笔只核谁掌机。
 const checkName=()=>Q.lensCheck().frame||['map','photo','frame'].includes(Q.lensEvidence());
 function pressDesk(signed){
  const person=!signed&&checkName();
  const tip=person?'这两个名字，谁在后窗掌机？':'拖背签，或点对应记录。';
  const drag=person?'把背签拖到摄制人名下，或点选一个名字':'把背签拖到对应的摄制记录上，或点选一条记录';
  const rows=signed?'<b>北栈收班　乙机　<span>小半卷</span></b>长椅方向，留五寸试印':
   person?key('pressRail','照相丁','rvRecord')+key('pressPrint','小半卷','rvRecord'):
   key('pressRail','甲机 · 江面　十秒成片','rvRecord')+key('pressPrint','乙机 · 长椅　五寸试印','rvRecord');
  return `<div class="rvRegisterPair${signed?' rvPressed':''}"${signed?'':' role="group" tabindex="-1" aria-label="'+drag+'"'}>
    <div${signed?'':' class="rvBackSlip"'}><small>L62 背签 · 08.17</small><b>乙，候船室后窗　<span>小半卷</span></b>北栈冲印 <span>照相丁</span>
     ${signed?'':'<div class="rvSlipTip" role="status">'+tip+'</div>'}</div>
    <div><small>${person?'08.16　乙机 · 摄制人':'逆光社摄制记录 · 08.16'}</small>${rows}</div>
   </div>${signed?`<div class="rvPressResult"><b>我找到了守后窗的人。</b> L62 由小半卷拍摄，照相丁冲印。${afterPrint()}</div>`:''}`
 }
 // 松手时才压签。拖动时保留原件和两条可用键盘选择的记录。
 function holdSlip(pair){
  const slip=pair.querySelector('.rvBackSlip'),rows=[...pair.querySelectorAll('.rvRecord')];
  let hand,ghost;
  function over(e){
   const el=document.elementFromPoint(e.clientX,e.clientY);
   return rows.find(row=>row.contains(el))
  }
  function clear(){
   ghost?.remove();ghost=hand=null;
   slip.classList.remove('rvLifted');
   for(const row of rows)row.classList.remove('rvLanding')
  }
  Q.dragSurface(slip);
  slip.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary)return;
   e.preventDefault();
   hand={id:e.pointerId,x:e.clientX,y:e.clientY};
   slip.setPointerCapture(e.pointerId)
  };
  slip.onpointermove=e=>{
   if(hand?.id!==e.pointerId)return;
   if(!ghost){
    if(Math.hypot(e.clientX-hand.x,e.clientY-hand.y)<5)return;
    ghost=document.createElement('span');
    ghost.className='rvMovingSlip';ghost.textContent='L62　背签';ghost.setAttribute('aria-hidden','true');
    pair.append(ghost);slip.classList.add('rvLifted')
   }
   const box=pair.getBoundingClientRect(),hit=over(e);
   ghost.style.left=Math.max(3,Math.min(box.width-ghost.offsetWidth-3,e.clientX-box.left-ghost.offsetWidth/2))+'px';
   ghost.style.top=Math.max(0,Math.min(box.height-ghost.offsetHeight,e.clientY-box.top-ghost.offsetHeight*1.45))+'px';
   for(const row of rows)row.classList.toggle('rvLanding',row===hit)
  };
  slip.onpointerup=e=>{
   if(hand?.id!==e.pointerId)return;
   const row=ghost&&over(e);
   clear();
   if(row&&pair.isConnected&&atStamp())row.click()
  };
  slip.onpointercancel=slip.onlostpointercapture=clear
 }
 W.handlers.letterCheck=()=>{
  if(here().id!=='relay'||!Q.canSignHere()||!paper.querySelector('.parcel-wait'))return;
  const source=Q.envelopeLatch()?'B-02 · 木窗扣':Q.lensSource();
  modal('代转单　/　L62 署名',`<div class="rvProofPic rvLetterProof">
   <div class="rvLeadText"><b>${source}</b><span>后窗 · 乙机</span></div>
   <div class="rvPrintPress">${pressDesk(false)}</div>
   <div class="rvFoot">${b('close','放回信旁')}</div></div>`,'rvProofWindow');
  const pair=ins.querySelector('.rvRegisterPair');
  holdSlip(pair);focusChoice(pair)
 };
 W.handlers.pressRail=()=>{
  if(!atStamp())return;
  const tip=ins.querySelector('.rvSlipTip');
  if(!tip)return;
  tip.textContent=checkName()?'这是冲印店的章。背签上还有谁的名字？':'甲机在临江栏杆，拍不到窗扣。';
  tip.classList.add('rvMismatch');
  tip.scrollIntoView({block:'nearest'})
 };
 function updatePhoto(active,showPress=false){
  const root=atTable();if(!root)return;
  const [,x,y,info]=Number.isInteger(active)&&Q.printDetails[active]||[];
  const detail=root.querySelector('.rvCutout'),sample=root.querySelector('.rvMarked canvas');
  const status=root.querySelector('.rvPictureMsg');
  const {held,chosen}=Q.printPicks(),pins=held+chosen;
  const {ready,signed,need}=Q.lensCheck();
  if(!root.querySelector('.rvLensSlip')&&Q.lensEvidence())root.querySelector('.rvPrintNotes').insertAdjacentHTML('afterbegin',sourceSlip());
  const found=!!info;
  detail.hidden=!found;
  if(found){
   const c=detail.getContext('2d');c.imageSmoothingEnabled=false;
   const sx=Math.max(0,Math.min(224,Math.round(300*x)-38)),sy=Math.max(0,Math.min(164,Math.round(210*y)-23));
   c.drawImage(sample,sx,sy,76,46,0,0,152,92)
  }
  status.textContent=info||'点照片看局部。';
  const nextPart=found?(active+1)%Q.printDetails.length:0;
  root.querySelector('.rvInspect').textContent=(found?'下一处 · ':'看局部 · ')+Q.printDetails[nextPart][0];
  root.querySelectorAll('.rvRegion').forEach((btn,i)=>{
   btn.setAttribute('aria-pressed',String(pins.includes(i)));
   btn.classList.toggle('rvPinned',held.includes(i));
   btn.setAttribute('aria-label',Q.printDetails[i][0]+(held.includes(i)?'，已有凭据，查看局部':''))
  });
  root.querySelector('.rvPrintQuestion').textContent=signed?'五寸试印　·　北栈收班':ready?(checkName()?'乙机在后窗。对照背签与摄制记录，补上署名。':'机位已核。还需核对背签与摄制记录。'):
   '临江栏杆边，拍得到这张照片吗？';
  root.querySelector('.rvPickLabel').textContent=ready?'已核的两处固定物':held?Q.boardEvidence()+'，再选一处固定物':'选两处固定物，排除临江机位';
  const why=[];
  if(chosen.includes('2'))why.push('凳子能整摞搬走。');
  if(chosen.includes('3'))why.push('从临江栏杆也看得见渡轮。');
  root.querySelector('.rvVerdict').textContent=why.length?why.join('')+'换一处。':
   need===1&&chosen?'还差一处。':need===2&&f().fixedBoard&&f().fixedLatch?'局部看过了，选出能作证的两处。':'';
  root.querySelector('.rvPrintPress').innerHTML=ready?pressDesk(signed):'';
  const pair=root.querySelector('.rvRegisterPair');
  if(ready&&!signed)holdSlip(pair);
  const action=solved()?printNext('rvAccept'):
   ready?'':key('printAngles','去原页看机位图 ↗');
  root.querySelector('.rvFoot').innerHTML=action+frameTrip()+b('close',solved()?'收好':'放下照片');
  if(showPress&&ready&&!signed){
   focusChoice(pair);
   pair.lastElementChild.scrollIntoView({block:'nearest'})
  }
 }
 function look(id){
  if(!atTable()||!Number.isInteger(id)||!Q.printDetails[id])return;
  Q.notePrint(id);
  updatePhoto(id);
  persist(false)
 }
 function compare(){
  if(!atPrint()||!(here().optBack||f().turned||solved()))return;
  if(here().optBack)f().turned=true;
  const buttons=Q.printDetails.map(([name],i)=>key('trace:'+i,name,'rvRegion')).join('');
  modal('照相丁　/　L62 对样',`<div class="rvProofPic rvPrintEvidence">
    <div class="rvLeadText"><b class="rvPrintQuestion"></b><span>铅笔背签　乙，候船室后窗</span></div>
    <div class="rvPrintBoard">
     <div class="rvMarked"><canvas role="img" aria-label="L62 五寸试印。右侧是木窗扣，一摞凳子伸到下沿的黑边上方，长椅背后有船。"></canvas></div>
     <div class="rvPrintNotes">${sourceSlip()}<canvas class="rvCutout" width="152" height="92" hidden aria-hidden="true"></canvas><div class="rvPictureMsg" role="status"></div>
      <button type="button" class="tool rvInspect"></button></div>
    </div>
    <div class="rvPrintKeys" role="group" aria-labelledby="print-choice"><b id="print-choice" class="rvPickLabel"></b>${buttons}</div>
    <div class="rvVerdict" role="status"></div><div class="rvPrintPress"></div><div class="rvFoot"></div></div>`,'rvProofWindow');
  const sample=ins.querySelector('.rvMarked canvas');
  Q.opticalPrint(sample,'front');
  sample.onclick=e=>{
   const box=sample.getBoundingClientRect(),id=Q.printTarget((e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height);
   if(id>=0)look(id)
  };
  ins.querySelector('.rvInspect').onclick=()=>look(Number.isInteger(f().printDetail)?(f().printDetail+1)%Q.printDetails.length:0);
  if(solved())seal('.rvLeadText','机位已核');
  updatePhoto(f().printDetail,true);
  persist(false)
 }
 W.handlers.comparePrint=compare;
 W.handlers.printAngles=()=>{
  if(!atTable())return;
  shut();go('show',{geometry:true})
 };
 W.moves.trace=id=>{
  if(!atTable()||!/^[0-3]$/.test(id))return;
  const {held,chosen}=Q.printPicks();
  if(held.length===2||held.includes(id))return look(+id);
  // 只改主动选择的名额。已有两项时先换掉不能排除临江机位的一项。
  if(chosen.includes(id))f().printPicks=chosen.replace(id,'');
  else{
   const drop=chosen.match(/[23]/)?.[0]||chosen[0];
   f().printPicks=(held.length+chosen.length<2?chosen:chosen.replace(drop,''))+id
  }
  Q.notePrint(+id);
  updatePhoto(+id,true);
  placeCheck(paper.querySelector('.opt-photo'));
  persist(false);badge()
 };
 W.handlers.pressPrint=()=>{
  const letter=atLetter();
  if(!(atTable()||letter)||!Q.lensCheck().ready||(solved()?S.clues.l62Operator:!f().turned))return;
  // 旧校对可以重看两张签。回看不改原来的凭据，也不补领物件。
  if(!solved()){
   f().l62Via=Q.lensEvidence()||'print';
   flag('l62');f().got_contact=true
  }
  flag('l62Operator');Q.audio?.camera?.();
  if(letter){
   shut();refresh();
   focusChoice(paper.querySelector('[data-w="attach:title"]'));
   notify('L62 已核。小半卷掌机，照相丁冲印。');return
  }
  const evidence=paper.querySelector('.opt-photo');
  if(evidence)W.traceButton(evidence,evidence.dataset.face);
  updatePhoto(f().printDetail);
  if(!ins.querySelector('.rvEvidenceStamp'))seal('.rvLeadText','机位已核');
  ins.querySelector('.rvPressResult')?.scrollIntoView({block:'nearest'});
  ins.querySelector('.rvFoot button')?.focus();
  persist();badge()
 };
 function placeCheck(el){
  const check=el?.querySelector('[data-w=comparePrint]');
  if(!check)return;
  const {ready}=Q.lensCheck();
  check.textContent=solved()?'重看对样':ready?'核对背签与摄制记录':'对照背签找机位';
  // 核实机位后，下一步留在翻面键旁。大字时不用绕过整张照片和原帖。
  if(ready)el.querySelector('.opt-toolbar').prepend(check);
  else if(!check.closest('.opt-result'))el.querySelector('.opt-result').append(check)
 }
 // 看完局部以后，核签按钮留在放大镜的说明旁。保留同一个按钮和读屏顺序。
 W.detailCheck=el=>{
  if(!atPrint()||solved()||!f().turned||!Q.lensCheck().ready)return;
  const check=el.querySelector('[data-w=comparePrint]');
  if(!check)return;
  check.textContent='核对背签与摄制记录';
  el.querySelector('.opt-result').prepend(check);
  setDutyNote()
 };
 W.traceButton=(el,keyFace)=>{
  if(!atPrint())return;
  const tool=el.querySelector('.opt-toolbar'),flip=tool.querySelector('[data-act=optFlip]');
  const result=el.querySelector('.opt-result');
  if(!f().turned&&!solved()&&keyFace!=='back'){
   result.innerHTML=sourceSlip();
   return
  }
  flip.className='tool';
  tool.querySelector('[data-w=comparePrint]')?.remove();
  const check=key('comparePrint','对照背签找机位',solved()?'tool':'primary');
  result.innerHTML=sourceSlip()+(solved()?printNext()+frameTrip():'')+check;
  placeCheck(el)
 };
 function seal(selector,text){
  const stamp=document.createElement('span');stamp.className='rvEvidenceStamp';
  stamp.textContent=text;ins.querySelector(selector)?.append(stamp);
  if(!W.still())stamp.animate([{opacity:0,scale:1.35},{opacity:1,scale:.95,offset:.75},{scale:1}],{duration:290,easing:'ease-out'})
 }
 // 柜里的旧分类、蓝色复写联与电台只记一份卷号。看到一张纸，不代表读过它前后的留言。
 const dates=['2009.08.16','2010.01.04','2008.08.16'];
 // 当年社展没有录下礼堂。B-03 来自另一场演出，见水塔下当晚的留言与车铃合唱团回帖。
 // 索引写带头能看见的物件，机位由玩家拿手上的封套和试印来对。
 const takes=[
  ['A-01','栏杆边','船钟两声。镜头越过栏杆，江面在第十秒转黑。'],
  ['B-02','木窗扣','船钟两声。画面右边有半截木窗扣，下沿遮着一块挡雨板。'],
  ['B-03','礼堂','2021.08.21 车铃合唱团。「水塔下」唱完，口琴接尾。2023.08.17 补入索引。']
 ];
 const pageOpen=()=>!S.guest&&!practice&&here().id==='blue';
 const handling=()=>pageOpen()&&dlg.open&&ins.querySelector('.rvCarbon');
 const dated=(author,day)=>P.guest.rows.find(r=>r.author===author&&r.at.startsWith(day))?.id;
 const filed=dated('照相丁','2010-01-04'),indexed=dated('小半卷','2023-08-17');
 const clipped=id=>!!id&&S.clips.some(item=>item.id===id);
 const sources=['guest-lost',filed,indexed].filter(Boolean);
 function rememberReply(id){
  if(id==='guest-lost')S.story.returnNote=true;
  else if(id===filed)f().readNoise=true;
  else if(id===indexed)f().readTapeIndex=true;
 }
 function hasReply(id){
  return id==='guest-lost'?S.story.returnNote:id===filed?f().readNoise:f().readTapeIndex;
 }
 function updateHistory(){
  const note=paper.querySelector('.rvTapeMemo,.rvTapeArchive,.rvTapeTrail');
  if(!note||S.guest||practice)return;
  if(S.story.returnNote)note.querySelector('.added-links [data-go=guest-lost]')?.remove();
  note.querySelector('.rvTapeHistory')?.remove();
  note.insertAdjacentHTML(note.matches('.rvTapeTrail')?'afterbegin':'beforeend',W.tapeHistory());
 }
 // 信箱在原网页上方。翻看夹页后，底下已经打开的纸条也添上这一行。
 dlg.addEventListener('toggle',e=>{
  if(e.target.matches('details.mail-archive[open]')&&S.story.returnNote&&!paper.querySelector('[data-year-slide="2009"]'))updateHistory();
 },true);
 // 翻到某楼只记该楼。继续滚读时看正文是否真正落入窗口，不拿整页加载当作读过。
 function readReplies(target,clip=false){
  if(S.guest||practice||S.hidden||document.hidden||dlg.open||W.live()||here().id!=='guest')return;
  const view=paper.getBoundingClientRect();
  let anchor;
  for(const id of sources){
   if(hasReply(id)||target&&target!==id)continue;
   const line=$('r-'+id)?.querySelector('.quote-text');
   if(!line||!paper.contains(line)||line.closest('details:not([open])'))continue;
   const rect=line.getBoundingClientRect();
   const shown=Math.min(rect.bottom,view.bottom)-Math.max(rect.top,view.top);
   if(!clip&&(!rect.height||shown+1<Math.min(rect.height,view.height*.8)))continue;
   anchor??=line;
   rememberReply(id);
  }
  if(!anchor)return;
  const top=anchor.getBoundingClientRect().top;
  updateHistory();
  // 便条在原回复上方。补一行后，正在读的那行留在原位。
  if(!clip||top>=view.top&&top<view.bottom)paper.scrollTop+=anchor.getBoundingClientRect().top-top;
  persist();
 }
 paper.addEventListener('scroll',()=>{
  if(here().id==='guest'&&paper.scrollTop!==here().top)readReplies();
 },{passive:true});
 paper.addEventListener('click',e=>{
  const id=e.target.closest('[data-act=clip]')?.dataset.val;
  if(sources.includes(id))readReplies(id,true);
 });
 W.tapeHistory=()=>{
  if(S.guest||practice)return '';
  const knownBlue=hasRead('blue'),datedIndex=knownBlue||hasRead('register'),flags=f();
  // 正文留在九号窗的原楼、重楼的便条和清册。页边只标已查到的年份和出处。
  const fullDate=datedIndex&&here().id!=='register';
  const readings=[
   S.story.returnNote===true&&[2009,'一封退信 · 九号窗','guest-lost'],
   (knownBlue||flags.readNoise||flags.cabinet==='noise'||clipped(filed))&&[2010,'室内杂声 · 照相丁',filed],
   (datedIndex||flags.readTapeIndex||clipped(indexed))&&[2023,
     fullDate?'8.16 数字化，次日可查':'8.17 能按号查了 · 小半卷',fullDate?'register':indexed]
  ].filter(Boolean);
  if(!readings.length)return '';
  return `<div class="rvTapeHistory" aria-label="已查到的记录">${readings.map(([year,title,source])=>
   `<div data-year-slide="${year}"><time>${year}</time>${source?a(source,title+' ↗'):'<b>'+title+'</b>'}
    ${year===2009&&here().id==='guest'?'<p>后来是否私下联系，没留下记录。</p>':''}</div>`
  ).join('')}</div>`;
 };
 const backLabel=()=>Q.mayRewind(S)?'看剪辑单 ↗':Q.tapeCleared()?'回到成片断点 ↗':S.clues.sync?'回校时台 ↗':'去电台校钟 ↗';
 W.tapeMandate=()=>{
  const approved=S.clues.terms;
  return `<section class="rvMandate">
   <header><strong>${here().id==='terms'?'捐赠签收联':'封套背面　/　小半卷的委托'}</strong><time>2023.08.16</time></header>
   <div class="rvMandateLines">
    <div><b>公开对照</b><p>十秒成片、两声船钟。</p></div>
    <div><b>只交本人</b><p>家人交谈须核本人回信，不夹带旁人。</p></div>
   </div>
   <div class="rvMandateFoot"><span>原带留馆。${approved?'　✓ 范围已核':''}</span>
    ${approved?a('deck',backLabel(),'primary'):b('agree','按此范围核听','','primary')}</div>
  </section>`;
 };
 W.confirmMandate=el=>{
  if(S.guest||practice||S.clues.terms||!el?.isConnected||!el.closest('.rvMandate'))return;
  const modalBack=handling()&&ins.contains(el);
  if(!modalBack&&(dlg.open||here().id!=='terms'||!paper.contains(el)))return;
  if(!flag('terms'))return;
  Q.audio?.snip?.();
  if(modalBack){
   refresh();drawBack();
   focusChoice(ins.querySelector('.rvMandate [data-go=deck]'));
  }else{
   refresh();focusChoice(paper.querySelector('.rvMandate [data-go=deck]'));
   notify('已核范围，原带留馆。');
  }
 };
 function blueSlip(){
  return `<aside class="rvTapeTrail">${W.tapeHistory()}
    <div class="rvTapeBack">
      ${a('terms',S.clues.terms?'委托书已核　✓ ↗':'翻看封套背面 ↗',S.clues.catalog&&!S.clues.terms?'primary':'jump')}
      ${a('deck',backLabel(),S.clues.catalog&&S.clues.terms?'primary':'jump')}
    </div></aside>`;
 }
 function arrange(lead,id){
  if(id==='register'){
   // 交带人的原话仍可直接翻查。节目资料库和其他馆藏随补链保留年份。
   if(Q.compactReading())W.under(lead.querySelectorAll(':scope>.added-links'),'节目资料库与入柜条');
   return;
  }
  const documentBox=lead.querySelector('.opt-document'),trail=lead.querySelector('.rvTapeTrail');
  if(documentBox&&trail){
   const folder=document.createElement('section'),tools=document.createElement('div');
   folder.className='rvTapeFolder';tools.className='rvTapeTools';
   documentBox.before(folder);folder.append(documentBox);
   // 细节、放大镜读数和已核结果跟着扫描件走，不重绘镜片或复制按钮。
   tools.append(...documentBox.querySelectorAll('.opt-details,.opt-reading,.opt-result'),trail);
   documentBox.append(tools);
   const hints=documentBox.querySelector('.opt-hints');
   hints.innerHTML=Q.inputHint('点图放大，拖动镜片。','点图放大，拖动镜片或按方向键。');
   documentBox.querySelector('.opt-mat').append(hints);
   const caption=documentBox.querySelector('.opt-caption');
   caption.textContent=caption.textContent.replace(/\d{4}\.\d{2}\.\d{2}/,'$&\u00a0填单');
   const check=documentBox.querySelector('[data-act=optCheck]');
   if(S.clues.catalog)check.className='tool';
   else check.textContent='拿封套比对三盒带子';
   for(const el of lead.querySelectorAll(':scope>.choices [data-go=terms],:scope>.choices [data-go=deck],:scope>.added-links [data-go=deck]')){
    if(el.closest('.added-links')?.querySelectorAll('button').length===1)el.closest('.added-links').remove();
    else el.remove();
   }
  }
  const panel=lead.querySelector('.rvTapeFolder,.rvMandate');
  const original=lead.querySelector(':scope>details[data-expand="'+id+'"]');
  if(!panel||!original)return;
  // 一次打开即见原件、原话和出处。沿用旧档展开状态，也保留检索命中的高亮。
  const title=id==='blue'?'移交记录和扫描件释文':'签收页及委托原文';
  const contents=[...lead.querySelectorAll(':scope>.by,:scope>.quote-text'),original.querySelector('blockquote')];
  const verified=S.clues.catalog&&(id==='blue'?positionOK():S.clues.terms&&S.clues.consent);
  if(verified&&Q.compactReading())contents.push(...lead.querySelectorAll(':scope>.choices,:scope>.added-links'));
  W.under(contents,title,panel,original.open);
  original.remove();
 }
 Q.modules.push({
  arrive(v){
   if(S.guest||practice)return;
   // 旧档里的原楼摘录可以作证，只有「去过留言板」这一页的历史不算。
   if(['guest','register','blue'].includes(v.id)){
    for(const id of sources)if(!hasReply(id)&&clipped(id))rememberReply(id);
   }
   if(v.id==='register'&&!v.cat)v.cat=S.clues.catalog||hasRead('blue')?'noise':f().cabinet;
  },
  after(v){
   if(v.id==='guest'&&sources.includes(v.anchor))readReplies(v.anchor);
    if(atPrint()&&v.fromScene==='hall'&&v.optBack&&!v.top&&!v.deskFocus&&Q.lensCheck().ready&&!solved())
     focusChoice(paper.querySelector('.opt-photo [data-w=comparePrint]'))
  },
  block(r){
   if(S.guest||practice)return '';
   if(r.id==='blue')return blueSlip();
   if(r.id==='guest-blue'){
    return `<aside class="rvTapeMemo"><div class="added-links"><span>后来补入 · 2023</span>
     ${a('blue','3 号柜 · 蓝单 26 ↗')}${S.story.returnNote?'':a('guest-lost','九号窗后来的回复 ↗')}</div>
     ${W.tapeHistory()}</aside>`;
   }
   if((r.id===filed||r.id===indexed)&&here().anchor===r.id){
    return `<aside class="added-links"><span>后来补入 · 2023</span>${a('blue','3 号柜 · 蓝单 26 ↗')}</aside>`;
   }
   return '';
  },
  hydrate(el){
   if(el===paper&&atPrint()&&!hasRead('seek')){
    const link=el.querySelector('#r-l62 .added-links [data-go=relay]');
    if(link)link.textContent='问版主'
   }
   if(el!==paper||S.guest||practice||!['register','blue','terms'].includes(here().id))return;
   const lead=el.querySelector('.lead');
   if(lead)arrange(lead,here().id);
  }
 });
 function catalog(){
  if(!pageOpen())return;
  const done=!!S.clues.catalog;
  const row=(name,values,index)=>values.map((label,i)=>key(name+':'+i,label,'rvGear',`aria-pressed="${i===index}"`)).join('');
  modal('蓝单 26　/　按交接号找原带',`<div class="rvProofPic rvCarbon">
   <div class="rvArchiveSlip"><div class="rvLabels"><canvas role="img" aria-label="北栈影像暂存单。封套写北栈，乙，后窗，08.08.16。带头两声船钟。2009.08.16 填单，2010.01.04 入柜。"></canvas></div></div>
   <div class="rvTapeCompare">
    <fieldset><legend>2023 年索引　/　带头画面</legend>${row('reel',takes.map(t=>t[0]+' '+t[1]),f().take)}</fieldset>
    <fieldset><legend>录制日期</legend>${row('index',dates,f().dateIndex)}</fieldset>
    <div class="rvPictureMsg" role="status">${takes[f().take]?.[2]||'两盒都有船钟。哪一盒拍到了封套上写的地方？'}</div>
    <div class="rvFoot">${main('fileTape','核对封套')}${b('close','放回清册')}</div>
   </div></div>`,'rvProofWindow rvCarbonWindow');
  const target=ins.querySelector('canvas');
  Q.opticalPrint(target,'blue');
  if(done)drawBack();
  else focusChoice(ins.querySelector('.rvGear[aria-pressed=true]')||ins.querySelector('.rvGear'));
 }
 // 核到原卷，才把交带人今年的便条夹在留存联下。退信仍以九号窗的原楼为准。
 function reelNote(){
  const returned=S.story.returnNote===true;
  const limit='后来是否私下联系，没留下记录。';
  if(!hasRead('seek'))return returned?
   '<div class="rvReturnLink">2009 年退信时，九号窗只看到新封面。'+limit+'</div>':'';
  // 小半卷在小屋的 2009.09.02 日志里，记过开学后自己寄链接的结果。
  const reply=returned?'退信说只剩封面。我寄给自己一试，嘿，一张合照。':'';
  return `<div class="rvReturnLink">
   <div class="rvReelNote" role="note" tabindex="-1"><b>小半卷　·　2023.08.17</b>
    2008 年贴 3716，没想过是找我。我拍的是长椅呀。2009 年托九号窗捎网址到论坛信箱。${reply}后来只翻「北栈」，哪想到翻「室内杂声」。</div>
   ${returned?'〔附记〕'+limit:a('guest-lost','看九号窗的回话 ↗')}</div>`
 }
 function drawBack(){
  const box=ins.querySelector('.rvTapeCompare');
  if(!box||!S.clues.catalog)return;
  if(!ins.querySelector('.rvEvidenceStamp'))seal('.rvLabels','准予调卷');
  if(!ins.querySelector('.rvReturnLink'))ins.querySelector('.rvArchiveSlip').insertAdjacentHTML('beforeend',reelNote());
  box.innerHTML=`<div class="rvTapeMatch" tabindex="-1">
    <header><strong>首次按号检索</strong><time>2023.08.17</time></header>
    <b>蓝单 26 → 室内杂声 → B-02 · 乙后窗</b>
    <div><time>2008.08.16</time> 录制，2010 年入柜。昨晚数字化，今天起才可凭交接号调卷。</div>
   </div>
   ${W.tapeMandate()}<div class="rvFoot">
    ${!S.clues.terms?key('trail:deck',S.clues.sync?'船钟已校 · 回校时台 ↗':'先校公共船钟 ↗','tool'):''}
    ${modern()?W.road('studio','去江面电台'):''}
    ${b('close','收起封套')}</div>`;
 }
 function showMessage(message,stamp=''){
  const box=ins.querySelector('.rvPictureMsg'),labels=ins.querySelector('.rvLabels');
  box.textContent=message;
  labels.querySelector('.rvTapePoint')?.remove();
  if(stamp){
   const hint=document.createElement('span');
   hint.className='rvTapePoint';hint.dataset.point=stamp;hint.setAttribute('aria-hidden','true');
   labels.append(hint);
  }
 }
 W.handlers.catalog=()=>catalog();
 for(const [name,field] of [['reel','take'],['index','dateIndex']]){
  W.moves[name]=i=>{
   if(!handling()||S.clues.catalog||!['0','1','2'].includes(i))return;
   f()[field]=+i;
   for(const el of ins.querySelectorAll(`[data-w^="${name}:"]`))el.setAttribute('aria-pressed',String(el.dataset.w===name+':'+i));
   Q.audio?.tapeSwitch?.();persist(false);
   showMessage(takes[f().take]?.[2]||'日期记下了。对照封套选一盒带子。');
  };
 }
 W.handlers.fileTape=()=>{
  if(!handling()||S.clues.catalog)return;
  const {take,dateIndex}=f();
  if(take!==1)return showMessage(take===2?'封套写的是「后窗」。礼堂那盒是 2021 年车铃合唱团的演出。':
    take===0?'甲机也有两声船钟，镜头却架在江边。找找封套上的「乙」。':'先挑一盒。封套上写着哪台机器？','place');
  if(dateIndex!==2)return showMessage(dateIndex===0?'这是「填单」日期。这卷送到冲印店时，已经录好多久了？':
    dateIndex===1?'红章盖的是入柜日期。开机在这以前。':'卷号对了。录制日期也要核对。',dateIndex===0?'form':dateIndex===1?'stamp':'date');
  flag('catalog');f().got_spool=true;f().carry='spool';f().readNoise=true;
  Q.audio?.snip?.();refresh();drawBack();
  // 单列下留言在检索回执上方。由留言起头，读完顺次就能看到回执和委托书。
  const note=ins.querySelector('.rvReelNote');
  if(note){
   note.focus({preventScroll:true});
   note.scrollIntoView({block:'start'})
  }else focusChoice(ins.querySelector('.rvTapeMatch'));
 };
})();
