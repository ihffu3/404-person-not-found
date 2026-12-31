// 便签与任务本共用同一条下一步。跨页只带路，到了现场只定位，判断留给校对员。
(()=>{
 'use strict';
 const chapters=[
  ['旧照','camera photo past same paired deliverPhoto'],
  ['半张剪报','find'],['失物启事','renew'],
  ['读者剪报','spread'],['送审图说','assess caption'],['七格印样','proof'],
  ['站方代转','relay waiting'],
  ['广播结束','catalog sync cut terms'],
  ['确认发布','finish'],['交班以后','end']
 ];
 const chapter=key=>chapters.find(([,keys])=>keys.split(' ').includes(key))?.[0]||'';
 const seat='旧站校对员';
 const under=text=>'<span class="underline">'+text+'</span>';
 const dawn=()=>S.ending&&S.tasks.dawn===S.ending;
 function direct(step){
  const c=S.clues,id=here().id,key=step.key,hereNow=!S.hidden;
  const point=(label,selector)=>Object.assign(step,{label,selector,target:'@locate'});
  const next=(note,label,target)=>Object.assign(step,{note,label,target,place:target});
  step.chapter=key==='renew'&&c.only?'还找。':chapter(key);
  switch(key){
   case 'camera':{
    const f=S.river?.flags||{};
    if(f.webReceipt||f.webMessage){
     const nextDay=f.webReceipt;
     next(nextDay?'小港已经收件。':'向晚有一封交班短信。',nextDay?'收好收件条':'打开摄影帖','camera');
     if(id==='camera'&&hereNow)point(step.label,nextDay?'[data-w=webTomorrow]':'[data-w=openTicket]')
    }else if(id==='camera'&&hereNow)point('找到快门','[data-act=shoot]');
    break
   }
   case 'photo':
    step.note='替向晚核对停航当天的照片。';
    if(id==='photo'||hasRead('photo'))next(step.note,'七楼的小图','quote');
    else next(step.note,'摄影版原帖','photo');
    break;
   case 'past':next('交接簿里少一张旧图。谁还留着？','翻七楼留底','quote');break;
   case 'same':step.note='两份留底，什么地方不一样？';break;
   case 'paired':
    step.note='两张图，怎么只写了一个地址？';
    if(id==='ledger'&&hereNow){
     if(S.river.flags.replacement)point('对照图栏登记','[data-act=path]');
     else point('翻图栏登记','[data-w=replacement]')
    }
    break;
   case 'deliverPhoto':
    if(['ledger','topic'].includes(id)&&hereNow)point(QCWorld.photoAction(),'[data-w=returnPhoto]');
    break;
   case 'find':
    if(c.postNo||oldTitle()||c.proof){
     next('这半句是谁写的？','失物版 3716','seek')
    }else if(S.river.flags.gate)next('纸角的后半句，社团还留着吗？','散场代读','show');
    else if(hasRead('topic')||S.story.heldDraft)next('剪报写“失踪”，原话怎么说？','逆光社 · 散场代读','show');
    else if(['source','print','sub'].includes(id)&&hereNow){
     step.note='这份原件写着哪一楼？';
     if(id==='sub')next(step.note,'失物版 3716','seek');
     else point('看原件','details[data-expand="'+id+'"] > summary')
    }
    break;
   case 'renew':
    if(c.only){
     next('昨天还在续挂。今天能敲开她的门吗？','二两冰的小屋','missing');
     step.hints=['昨天有一张新回执。','楼主名字下面连着旧主页。','回到回执，敲敲二两冰的门。']
    }else{
     step.note='楼主后来又说过什么？';
     if(id==='seek'&&hereNow)point('只看楼主','[data-act=only]')
    }
    break;
   case 'spread':
    if(id==='copies'&&hereNow&&Q.compactReading()&&!S.guest&&!S.ending&&!practice&&Q.missingEdition()){
     const first=!hasRead('source');
     step.note=hasRead('source')||hasRead('reprint')?'另一张的图注怎么写？':'两家都去过现场吗？';
     step.hints=['两家都去过现场吗？','两张纸下边都印了编号。',first?'翻开晚报那张纸，看看纸边。':'翻开快讯那张纸，看看纸边。'];
     point(first?'翻晚报 B4 原刊':'翻港口快讯','.two-papers [data-act=readCutting][data-val="'+(first?'source':'reprint')+'"]');
     break
    }
    if(c.proof&&['source','reprint'].includes(step.target))break;
    if(!hasRead('copies'))step.note='「失踪」这说法怎么传开的？去'+under('三块五的剪报桌')+'，查查有几份独立消息。';
    else if(hasRead('reprint')&&hasRead('source')){
     const sorting=S.tasks.inquiry?.press?.slid;
     step.note=sorting?Q.pressProgress()||'这些纸条上，能查明'+under('上一手')+'的是哪几张？':'原刊和网摘说的是同一个人。对齐两行，'+under('哪几个字')+'不见了？';
     if(id==='copies'&&hereNow){
      if(!sorting)step.hints=['两家都去过现场吗？','两张纸下边都印了编号。','把两行图注并排，读到末尾。'];
      point(sorting?'接着分剪报':'比一比图注','.proof-tray [data-act=fold]')
     }
    }
    break;
   case 'assess':
    step.note='剪报已合拢。回到晚报，判断'+under('这些转载')+'够不够支撑图注。';
    if(id==='topic'&&hereNow)point('核剪报与原话','[data-act=absence]');
    break;
   case 'caption':
    if(!c.inked){
     step.note='向晚把图说拆开了。对照'+under('桌上的留底')+'，把没有凭据的字句划掉。';
     step.hints=['新闻里有些话比照片说得多。','交接簿记的是什么时刻？「最后一班」说的又是什么？','地点、衣服、凳子都有出处。仔细核对拍摄时间、人物下落和照片先后。'];
     if(id==='topic'&&hereNow)point('找到校对清样','[data-act=strike]');
     break
    }
    step.note='清样核好了。选择'+under('改写或缓刊')+'，回话给向晚。';
    step.hints=['画面能证明的事都保留下来了。','现在可以只交现场说明，也可以先把稿子放一放。','回晚报专题确认这一版。不影响最后的发稿选择。'];
    if(id==='topic'&&hereNow)point('处理图注','[data-act=caption]');
    break;
   case 'proof':
    if(!oldTitle()){
     step.note=S.story.sawFullTitle?'原件有了，真是这张启事吗？':'七格的印样，缺了哪个字？';
     if(['sub','print'].includes(id)&&hereNow)point('核对这份原件','[data-act=original]');
     else if(hasRead('proof'))next(step.note,'翻订阅信','sub')
    }else{
     step.note=S.story.sawFullTitle?'七格的样子，和哪一字有关？':'那枚少掉的铅字，应该放在哪儿？';
     if(id==='proof'&&hereNow)point('回到字盘','[data-w^="slug:"],[data-act=erase],[data-w=impress]')
    }
    break;
   case 'relay':{
    if(!hereNow)break;
    if(step.action==='years')step.target='@years';
    else if(step.action==='match')step.target='@memberPair';
    else if(id==='relay'&&Q.canSignHere?.())point('核对摄制人','[data-w=letterCheck]');
    else if(step.action==='only'&&id==='seek')point('只看楼主','[data-act=only]');
    else if(step.target==='sub'&&['print','sub'].includes(id))point('对照这份原件','[data-act=original]');
    else if(step.target==='l62'&&id==='l62'){
     if(QCWorld.flags().turned||here().optBack){
      const ready=Q.lensCheck?.().ready;
      step.note=ready?'机位已对上。背签和摄制记录能合上吗？':c.camera?'机位有了。还有哪处固定物能作证？':'印样和机位图，哪里能对上？';
      point(ready?'去压背签':'并排看印样','[data-w=comparePrint]')
     }else point('看背签','[data-act=optFlip]')
    }else if(step.action==='member'){
     if(step.target==='seek'&&id==='seek')point('翻原楼会员卡','[data-act=member][data-val=seek]');
     if(step.target==='claim-1'&&['claim','errata'].includes(id))point('看另一处署名','[data-act=member][data-val="'+(id==='claim'?'claim-1':'errata')+'"]')
    }else if(step.target==='relay'&&id==='relay'){
     const d=S.story.parcel||{};
     point(step.label,canRelay()?'[data-act=relay]':!d.question?'[data-w^="ask:"]':!d.title?'[data-w="attach:title"]':'[data-w="attach:errata"],[data-w="attach:claim-1"],[data-w="attach:mask"]')
    }
    break
   }
   case 'waiting':
    if(received('return'))next('信箱里有一张新信纸。','读来信','@return');
    break;
   case 'catalog':
    if(!c.catalog){
     step.note='去馆藏目录找'+under('后窗那卷带子')+'。照相丁会把它归在哪一类？';
     if(id==='register'&&hereNow){
      if(here().cat==='noise')next('找到一张蓝单。打开它，'+under('核对交接号')+'和卷号。','打开蓝单','blue');
      else point('去选类别','[data-act=category]');
     }else if(id==='blue'&&hereNow){
      step.note='蓝单找到了。'+under('封套上的日期')+'和入柜章写的是同一天吗？核对交接号和卷号。';
      point('查看登记号','[data-act=optCheck]');
     }
    }else if(id==='l62'&&hereNow)point('对照后窗','[data-w=comparePrint],[data-act=optFlip]');
    break;
   case 'sync':
    step.note=hasRead('deck')?'两边都录到两声船钟。各标第一声，'+under('移动乙卷')+'，再用第二声复核。':'打开'+under('校时台')+'，听听甲片和乙卷录到了哪段共同的声音。';
    if(id==='deck'&&hereNow){
     const part=Q.tapeGuide?.();
     if(part==='shift'){
      step.note='两次第一声都标好了。把'+under('乙卷左移')+'，让两对钟声合上。';
      point('找左移秒数','[data-tape=offset]')
     }else point(part==='B'?'定位乙卷':'定位甲片',part==='B'?'[data-tape=posB]':'[data-tape=posA]')
    }
    break;
   case 'cut':{
    step.note='她想听妈妈下班后怎么叫她。';
    if(id!=='deck'||!hereNow)break;
    const part=Q.tapeGuide?.();
    if(part==='excerpt')point('查看截取区','[data-tape=start]');
    else if(part==='more'){
      step.note='她想听妈妈下班后怎么叫她。';
     point('找到「下一处」','[data-act=reelPeak][data-val="1"]')
    }else if(part==='seam'){
      step.note='她想听妈妈下班后怎么叫她。';
     point('找到成片断点','[data-act=reelEnd]')
    }else{
     step.note='两轨又错开了。重新'+under('校准双钟')+'，就能找回成片断点。';
     point('回到校准区','[data-tape=offset]')
    }
    break
   }
   case 'terms':
    step.note=c.cut?'旧剪辑还在。先复核委托范围。':'谁可以听后窗的原卷？';
    if(id==='terms'&&hereNow)point('核对使用范围','[data-act=agree]');
    break;
   case 'finish':
    step.note='最后两件事。分别决定'+under('网页和信封')+'的去处，先看预览再确认。';
    if(id==='release'&&hereNow){
     if(!S.story.public)point('看公开页选项','[data-act=public]');
     else if(!S.story.envelope)point('看信封选项','[data-act=envelope]');
     else point('找到预览键','[data-act=preview]');
    }
    break;
   case 'end':
    if(dawn()){
     const notes={cs:'报纸出了，旧帖里也有了新回音。',ch:'报纸出了，旧帖里也有了新回音。',xs:'专题撤下了，信箱里留着一封回信。',xh:'专题撤下了，茶馆里倒有了新发问。'};
     step.note=notes[S.ending];
     Object.assign(step,{label:'看回信夹页',target:'@edition'},Q.editionProgress?.());
    }else if(S.read.includes(S.ending)){
     step.note='回执已收。'+Q.nextLetterTime(S.ending)+'还有'+under('一封来信')+'。';
     step.target='@nextDay';step.label='拆下一封信';
    }else{
     const notice={cs:'更正登出来了。',xs:'专题撤下了。',ch:'一年过去了。勘误还贴在报亭吗？',xh:'隔天早上，专题已经撤下。'};
     step.note=notice[S.ending]+'先拆开'+under('值班回执')+'，看看城里发生了什么。'
    }
  }
  if(!S.guest&&!practice){
   if(c.consent&&['spread','assess','caption','proof'].includes(key)){
    step.chapter='核对旧稿';
    if(key==='spread')step.note=!hasRead('copies')?'她已经回信。再核一核旧报的'+under('转载出处')+'。':step.note;
    if(key==='assess')step.note='撇开私人回信，单凭转载能'+under('证实失踪')+'吗？';
    if(key==='proof'&&!oldTitle())step.note='当年的题目原本有几个字。订阅信里留着吗？'
   }
   if(key==='catalog'&&!c.catalog&&(c.sync||hasRead('blue'))){
    step.note=(c.sync?'双钟已经对齐。':'蓝单已经找到。')+'还要核实'+under('封套上的卷号和拍摄日')+'。';
    next(step.note,'核对蓝单封套','blue');delete step.selector;
    if(id==='blue'&&hereNow)point('核对蓝单封套','[data-act=optCheck]')
   }
  }
  return step
 }
 Q.directTask=direct;
 // 鼠标和键盘都把同一个目标带到纸面中央。展开外层折页，不替玩家点选证据。
 Q.focusPaperPart=selector=>{
  if(!selector)return false;
  const choices=[...paper.querySelectorAll(selector)].filter(el=>!el.disabled&&!el.closest('[hidden]'));
  // 重开半张清样时，优先回到玩家上次专门选中的那一行。
  const target=choices.includes(document.activeElement)?document.activeElement:
   choices.find(el=>el.getClientRects().length)||choices[0];
  if(!target)return false;
  for(let el=target.parentElement;el&&el!==paper;el=el.parentElement)if(el.tagName==='DETAILS')el.open=true;
  if(!target.getClientRects().length)return false;
  if(target.tabIndex<0)target.tabIndex=-1;
  target.scrollIntoView({block:'center',inline:'nearest'});
  target.focus({preventScroll:true});
  if(!target.classList.contains('task-located')){
   target.classList.add('task-located');
   target.addEventListener('blur',()=>target.classList.remove('task-located'),{once:true})
  }
  return true
 };
 Q.locateTask=(key=stage())=>{
  const step=taskNote(key);
  if(!step.selector)return;
  shut();
  if(Q.focusPaperPart(step.selector)){
   const target=document.activeElement;
   if(step.action==='member'&&target?.dataset.act==='member')target.click();
   return
  }
  if(step.place&&step.place!==here().id)go(step.place);
  else{paper.focus({preventScroll:true});notify('这一栏已收起。可以从任务本重看原件。')}
 };
 // 经过网页只留足迹。动作、来信或亲手追踪才夹进任务本。
 const paused=k=>S.story.paused?.includes(k);
 Q.beginStory=(k,manual=false)=>{
  if(!k||S.guest||practice||paused(k)&&!manual)return false;
  if(manual&&paused(k))S.story.paused=S.story.paused.filter(v=>v!==k);
  const active=S.story.following??=[];
  if(active.includes(k))return false;
  active.push(k);
  return true
 };
 Q.storyTracked=row=>{
  if(!row||paused(row.key))return false;
  if(S.story.following?.includes(row.key)||row.replies?.length||row.echo===true||S.story.taskPin===row.key)return true;
  if(row.key==='stl'){
   const s=S.tasks.stl||{};
   return !!(s.seen||s.bits||s.count||s.owner>=0||s.order?.length||s.done||S.river?.flags.got_paper||S.river?.flags.touchedTime)
  }
  // 工作台的打开状态和滚动位置只供续读，动手后才会另记 following。
  return false
 };
 // 收藏只存网址。选择追踪时才夹进任务本，离开提示仍然保留收藏。
 function dismissOffer(focus=false){
  const offer=$('saveOption');
  if(!offer)return;
  const origin=offer.closest('#inside')?ins.querySelector('[data-act=star]'):$('star');
  offer.remove();
  if(focus)origin?.focus({preventScroll:true})
 }
 Q.offerStory=saved=>{
  if(!saved){dismissOffer();return false}
  dismissOffer();
  const row=Q.streetAt();
  if(!row||S.guest||practice||Q.storyTracked(row))return false;
  const parent=dlg.open?ins.querySelector('.choices'):$('star');
  if(!parent||!parent.getClientRects().length)return false;
  const offer=document.createElement('aside');offer.id='saveOption';
  offer.setAttribute('aria-label','收藏与支线');
  offer.innerHTML='<span role="status">已收藏</span>'+b('watchStory','追踪「'+row.title+'」',row.key,'jump')+
    b('keepBookmark','只收藏','','jump');
  parent.after(offer);
  if(!dlg.open){
   const rect=parent.getBoundingClientRect();
   offer.style.top=Math.round(rect.bottom+4)+'px';
   offer.style.left=Math.max(6,Math.min(rect.right-offer.offsetWidth,innerWidth-offer.offsetWidth-7))+'px'
  }
  return true
 };
 for(const type of ['focusin','pointerdown'])document.addEventListener(type,event=>{
  if(!event.target.closest('#saveOption,[data-act=star]'))dismissOffer()
 },true);
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('saveOption')){
   e.preventDefault();e.stopPropagation();dismissOffer(true)
  }
 },true);
 Q.modules.push({leave:()=>dismissOffer(),action:k=>{
  if(k==='keepBookmark'){dismissOffer(true);return true}
 }});
 function played(key){
  if(!Q.beginStory(key))return;
  queueMicrotask(()=>{setDutyNote();persist(false)})
 }
 function recordPlay(event){
  if(S.guest||practice||S.hidden)return;
  const el=event.target,button=el.closest('button'),act=button?.dataset.act;
  const key=Q.streetTask?.(here().id,act);
  if(!key||paused(key))return;
  if(event.type==='click'&&act&&!button.disabled)Q.keepHomeMove(key);
  if(S.story.following?.includes(key))return;
  if(el.closest('.by,.site-mast,.added-links,.threadEnd,.at-tail,.at-skip,[data-go],[data-w]'))return;
  const group=key.startsWith('kps')?'kps':key;
  // 只接本玩法发出的动作。返回、目录、折叠和提示都可先看。
  if(button){
   if(button.disabled||!act?.startsWith(group)&&!(key==='lab'&&act==='drawCrab'))return;
   // 按钮保留焦点时，左右键仍可能由外层画布接走。
   const activate=event.type!=='keydown'||event.key==='Enter'||event.key===' ';
   if(activate&&(button.getAttribute('aria-disabled')==='true'||/(Hint|Help|Rules)$/.test(act)))return
  }
  if(event.type==='click'&&button||event.type==='input'||event.type==='change'){
   played(key);return
  }
  if(event.type==='keydown'&&(event.altKey||event.metaKey||event.ctrlKey||event.repeat||
    ['Tab','Escape','?','Shift','Control','Alt','Meta'].includes(event.key)))return;
  if(event.type.startsWith('pointer')&&(!event.isPrimary||event.button!==0))return;
  // 有些游戏在画布上直接接键、落笔或拖放，处理完还会拦住冒泡。
  // 先记一份本件的状态，等处理器跑完再核对。移焦和触屏滚动不能算动手。
  const tasks=S.tasks,prior=JSON.stringify(tasks[group]);
  const canvas=el.closest('canvas');
  const lifted=event.type==='pointerup'&&canvas&&
   (canvas.onpointerdown||canvas.onpointerup||canvas.onclick||
    event.pointerType!=='touch'&&canvas.hasPointerCapture(event.pointerId));
  setTimeout(()=>{
   if(tasks!==S.tasks||paused(key)||practice||S.guest||S.story.following?.includes(key))return;
   // 像素画板在落笔时就接手指针，离开时才存草稿，松手前离页也要能续画。
   const handled=event.defaultPrevented&&(event.type==='drop'||event.type==='keydown'&&canvas||
    event.type==='pointerdown'&&canvas?.onpointerdown);
   if(handled||lifted||prior!==JSON.stringify(tasks[group]))played(key)
  },0)
 }
 for(const type of ['click','input','change','keydown','pointerdown','pointerup','drop'])
  paper.addEventListener(type,recordPlay,true);
 function pages(list){
  if(S.guest||Q.practicing?.()||!Q.atlasEntries)return [];
  list=list||Q.atlasEntries();
  const now=Q.streetAt(here(),list);
  const seen=list.filter(Q.storyTracked);
  for(const row of seen){
   if(row.new)row.more=true;
   row.current=now?.key===row.key;
   row.pinned=S.story.taskPin===row.key;
   row.recent=row.replies.slice().sort((x,y)=>(S.tasks.echo?.[y]||0)-(S.tasks.echo?.[x]||0))[0]
  }
  return seen.sort((a,b)=>Number(b.pinned)-Number(a.pinned)||Number(b.current)-Number(a.current)||Number(b.more)-Number(a.more)||a.seq-b.seq)
 }
 const mark=r=>r.more?(r.new?'新线索':r.replies.length?r.replies.length+'/'+r.total+' 封':'未完'):'已收信';
 function resume(r,cls='jump'){
  if(!r.more&&r.recent)return a(r.recent,'看回信',cls);
  return r.last?b('atlasResume',r.last.field?'接着玩':'续上页',r.key,cls,'aria-label="'+(r.last.field?'接着玩':'续读')+esc(r.title)+'，上次停在'+esc(pageTitle(r.last.id))+'"'):a(r.start,'读原帖',cls)
 }
 function replyLink(id,cls){
  const name=Q.echoInfo(id)?.name||R[id]?.author||'街坊';
  const tag=Q.replyTag(id,name);
  return a(id,name+(tag==='回信'?'的回信':tag),cls)
 }
 function giftLetter(id,index){
  const item=Q.echoInfo(id);
  if(!item?.message)return replyLink(id,'jump job-reply');
  const name=esc(item.name),label=Q.replyTag(id,item.name);
  const subject=label==='回信'?item.title:label.replace(/^ · /,'');
  return `<details class="job-letter"${index<0?'':' name="job-packet"'}${index?'':' open'}>
    <summary>${name} · ${esc(subject)}</summary>
    <p>${esc(item.message)}</p>${a(id,'翻到 '+R[id].at.slice(0,4)+' 年的旧帖','jump job-reply')}
   </details>`
 }
 function rowHTML(r){
  const flags=r.current&&r.more?'正在这里':mark(r);
  const replies=r.replies.map(id=>giftLetter(id,-1)).join('');
  return `<li class="job-row" data-job="${r.key}">
    <div><span>${flags}</span>${a(r.start,r.title,'job-name')}${b('jobPin',r.pinned?'取消置顶':'置顶',r.key,'job-pin','aria-pressed="'+r.pinned+'" aria-label="'+(r.pinned?'取消置顶':'置顶')+esc(r.title)+'"')}</div>
    <p>${esc(Q.replyProgress(r)||r.note)}</p>
    <div>${r.more?b('pauseStory','暂不追踪',r.key,'jump'):''}${r.more&&r.last?resume(r):''}${a(r.play,r.verb)}${replies}${r.echo?b('denAlbum','看纪念照',r.key,'jump','aria-label="看'+esc(r.title)+'的纪念照"'):''}</div>
   </li>`
 }
 function entry(r){
  const name=r.title.trim();
  if(!r.more&&r.replies.length){
   const links=r.key==='impr'?a(r.recent,'看回赠的双面照','job-link'):
    r.replies.length<=2?r.replies.map(id=>replyLink(id,'job-link')).join(''):
    b('jobLetters','翻 '+r.replies.length+' 份回赠',r.key,'job-link');
   return `<li class="job-finished"><b>${esc(name)}</b>${links}</li>`
  }
  const jump=r.more?(r.last?b('atlasResume',name,r.key,'job-link'):a(r.start,name,'job-link')):a(r.recent||r.play,name,'job-link');
  return `<li>${jump}<span>${r.pinned?'置顶':mark(r)}</span></li>`
 }
 // 按眼前这一条故事查回信。许多工作台原地完成，等到换页才更新会把已收信的任务留作“未完”。
 let watch;
 function gift(row){
  watch=row?{row,place:here(),tasks:S.tasks}:null;
  const key=$('giftKey'),earned=row?.echo;
  key.hidden=!earned;
  if(!earned){
   key.textContent='';key.removeAttribute('aria-label');key.removeAttribute('title');delete key.dataset.val;delete key.dataset.act;
   return
  }
  const name=Q.giftName(row.key)||row.title;
  const title='打开「'+row.title+'」的纪念照 · '+name;
  if(key.dataset.val!==row.key){
   key.dataset.act='denAlbum';key.dataset.val=row.key;
   key.innerHTML='<span aria-hidden="true">✦ </span><span class="got">已入</span>相册';
   key.title=title;key.setAttribute('aria-label',title)
  }
 }
 Q.syncReceipt=()=>{
  if(!watch||S.guest||watch.tasks!==S.tasks||watch.place!==here())return;
  const {replies,remaining}=watch.row;
  if(!remaining.some(Q.hasEcho)&&replies.every(Q.hasEcho))return;
  Q.latestEcho();
  setDutyNote()
 };
 // 只把玩家自己动过、离开时尚未办完的纸夹在便签边。纯浏览不计。
 function papers(dock=false){
  if(S.guest||practice||S.ending)return '';
  const c=S.clues,s=S.story,book=S.tasks.inquiry||{},links=[];
  const key=['sub','print'].find(id=>c[id]&&book[id]?.open&&book[id].line?.length);
  if(key&&!Q.titleTimelineDone()){
   const n=book[key].line.length;
   links.push(b('titleTimeline','继续核四版 · 题签 '+n+'/4',key,'job-link','title="继续排四版题签"'))
  }
  const away=id=>!dock||here().id!==id||S.hidden;
  if(away('relay')&&s.parcel?.question&&!received('request')&&!received('return')&&!c.consent)
   links.push(a('relay','未寄的信','job-link'));
  if(away('topic')&&c.cite&&!s.caption&&(c.inked||s.struck?.length)){
   const label=c.inked?'回清样 · 三处已划':'已划 '+s.struck.length+' 处';
   links.unshift(QCWorld.streetSeat?.()?.v.id==='topic'?b('last',label,'','job-link'):a('topic',label,'job-link'))
  }
  return links.join('')
 }
 Q.syncPapers=(readOnly=false)=>{
  const edge=document.querySelector('#memo .job-papers'),saved=readOnly?'':papers(true);
  edge.hidden=!saved;
  if(edge.innerHTML!==saved)edge.innerHTML=saved
 };
 // 默认底栏只负责本页。正文滑走才提供原地定位，不翻开材料也不替玩家选答案。
 let dockObserver,localTarget,dockRevision=0;
 function pageTool(view,footer){
  dockObserver?.disconnect();localTarget=null;
  const rev=++dockRevision;
  const quiet=Q.compactReading()&&!!view.key&&!S.ending&&S.story.questionsOnly!==false;
  footer.classList.toggle('page-tool',quiet);
  footer.classList.remove('page-away');
  if(!quiet)return;
  for(const k of ['go','val','memberCard'])delete footer.dataset[k];
  const label=$('taskShort');
  $('dockStep').textContent=footer.lastElementChild.textContent='';
  function display(away){
   footer.classList.toggle('page-away',away);
   footer.dataset.act=away?'paperFocus':'jobRoute';
   label.textContent=away?'定位本页':'显示方向';
   footer.setAttribute('aria-label',away?'定位到本页的操作处':'在便签中显示方向')
  }
  display(false);
  // 等原帖、物件、打开的折页和上次阅读位置全都就位后再观察。
  requestAnimationFrame(()=>{
   if(rev!==dockRevision||S.hidden||!footer.isConnected)return;
   const at={
    photo:'[data-go=quote]',ledger:'.ticketOffset .primary,.ticketFiled .primary,.ticketTask button',
    show:'.gate-stub',seek:'[data-act=only]',copies:'.proof-missing .paper-turn,.proof-tray .primary',
    deck:'.tape-cut:not([hidden]) button,.tape-keys [data-tape=play]'
   }[here().id];
   for(const sel of [view.selector,at,'.qr-action button,.lead .primary,.lead .qr-picks button']){
    if(!sel)continue;
    localTarget=[...paper.querySelectorAll(sel)].find(el=>!el.disabled&&el.getClientRects().length);
    if(localTarget)break
   }
   if(!localTarget||!window.IntersectionObserver)return;
   dockObserver=new IntersectionObserver(([entry])=>{
    if(rev===dockRevision&&entry.target===localTarget)display(!entry.isIntersecting&&localTarget.getClientRects().length>0)
   },{root:paper});
   dockObserver.observe(localTarget)
  })
 }
 Q.journalSummary=(view,early)=>{
  // 路过一条支线允许打开街坊图，不把这次访问当成接下了任务。
  Q.weaveTab?.();
  const readOnly=!!view.act&&!view.key,book=$('jobList'),count=$('sideCount'),all=$('fullBook');
  const seen=readOnly?[]:Q.atlasEntries(),list=readOnly?[]:pages(seen),pending=list.filter(r=>r.more).length;
  const row=readOnly?null:Q.streetAt(here(),seen);
  if(!readOnly&&S.river?.flags&&(row||here().id==='atlas'))S.river.flags.explore=true;
  gift(row);
  const title=readOnly?'':(view.key==='end'?'回访':'主线')+' · '+view.chapter;
  const head=$('jobTitle'),back=view.act==='jobRoute'&&(
   view.key==='photo'&&hasRead('photo')&&here().id!=='photo'?['photo','回 2180 号帖']:
   view.key==='finish'&&here().id!=='release'&&!S.story.public&&!S.story.envelope?['release','继续看最后一版']:null);
  head.hidden=readOnly;
  if(back){
   head.innerHTML=a(back[0],'主线 · '+back[1]+'\u00a0↗','job-where');
   if(back[0]==='photo')head.firstElementChild.title='回摄影版 · 北栈，最后一班'
  }
  else if(title){
   head.innerHTML=b('jobOpen',title,'','job-where');
   head.firstElementChild.title=view.label
  }else head.textContent='';
  $('jobTop').textContent=readOnly?'机房便签':'任务本';
  Q.syncPapers(readOnly);
  const add=row&&!Q.storyTracked(row);
  const watchButton=$('watchStory');
  watchButton.hidden=!add;
  if(add){watchButton.textContent='＋ 追踪「'+row.title+'」';watchButton.dataset.val=row.key}
  $('sideNotes').hidden=readOnly||!list.length&&!add;all.hidden=readOnly;
  $('noteFold').hidden=readOnly;
  document.body.classList.toggle('note-folded',!!S.story.noteFolded&&!readOnly);
  $('jobDate').textContent=readOnly?'':Q.playerDay().slice(5).replace('-',' / ');
  const nearby=!readOnly&&!hasRead('atlas')&&seen.filter(r=>r.echo&&!r.remaining.length).length===1;
  const html=list.length?'<ul>'+list.slice(0,2).map(entry).join('')+'</ul>'+
   (nearby?a('atlas','逛附近 · 街坊图 ↗','job-nearby'):''):'';
  if(book.innerHTML!==html)book.innerHTML=html;
  count.textContent=list.length?(pending?pending+' 未完':'有回赠')+' · 共 '+list.length:'尚未发现';
  const key=$('logKey'),short=$('taskShort');
  key.toggleAttribute('data-both',early);
  key.title=title+'　'+view.label+(early?'　向晚的委托和站方代转':'')+(pending?'　支线未完 '+pending:'');
  key.setAttribute('aria-label','任务本，'+key.title);
  const asking=view.act==='jobRoute';
  short.textContent=readOnly?'':asking?view.note.replace(/<[^>]+>/g,''):view.label;
  $('jobBadge').hidden=!pending;$('jobBadge').textContent=pending||'';
  const footer=$('taskDock');
  footer.hidden=readOnly;
  footer.lastElementChild.textContent=asking?'显示方向':view.selector?'定位 ›':'去看看 ›';
  footer.setAttribute('aria-label',title+'，'+view.label);
  for(const k of ['act','val','go','memberCard']){
   const value=$('clip').dataset[k];
   if(value==null)delete footer.dataset[k];else footer.dataset[k]=value
  }
  $('dockStep').textContent=title;
  const question=view.note.replace(/<[^>]+>/g,'');
  $('dockStep').title=question;
  const tab=$('noteTab');
  tab.textContent=question||'便签';tab.title=question;tab.setAttribute('aria-label','展开便签，'+question);
  document.body.classList.toggle('note-muted',!!S.story.noteMuted);
  pageTool(view,footer);
 };
 const filters={all:'全部',more:'未完',echo:'有回信'};
 let filter='all',page=0;
 const perPage=6;
 const query=()=>$('jobQuery')?.value.trim().slice(0,44)||'';
 const filterByText=(list,words)=>list.filter(r=>words.every(w=>Q.streetMatch(r,w)));
 function section(list,term){
  if(!list.length)return '<p class="job-empty">玩过一笔，或选“追踪”，便会在这里留一页。</p>';
  const words=term.split(/\s+/).map(Q.matchText).filter(Boolean);
  const match=term?words.length?filterByText(list,words):[]:list;
  const choices=Object.entries(filters).map(([key,name])=>b('jobMode',name+' '+match.filter(r=>key==='all'||r[key]).length,key,'tool','aria-pressed="'+(filter===key)+'"')).join('');
  const rows=match.filter(r=>filter==='all'||r[filter]),n=Math.ceil(rows.length/perPage);
  page=Math.min(page,Math.max(n-1,0));
  const pager=n>1?`<nav class="job-pager" aria-label="任务本支线翻页">
   ${b('jobPage','‹ 上页',-1,'jump',!page?'disabled':'')}<span>${page+1} / ${n}</span>${b('jobPage','下页 ›',1,'jump',page+1===n?'disabled':'')}</nav>`:'';
  const text=term&&!match.length?'已发现的故事里没有这条。可以换个词，或去街坊图看看。':'这栏还没有记录。';
  const html=rows.length?'<ul class="jobs">'+rows.slice(page*perPage,(page+1)*perPage).map(rowHTML).join('')+'</ul>':'<p class="job-empty">'+text+'</p>';
  return `<div class="job-modes" role="group" aria-label="支线状态">${choices}${pager}</div>${html}`
 }
 function repaint(reset){
  if(reset)page=0;
  $('jobPages').innerHTML=section(pages(),query())
 }
 Q.journalPages=()=>{
  filter='all';page=0;
  const list=pages();
  const box=list.length>perPage?`<form id="jobFind" role="search" aria-label="查已发现的支线">
    <input id="jobQuery" type="search" aria-label="支线名称、人物或物件" placeholder="名称、人物或物件" maxlength="44" autocomplete="off">
    <button type="submit" class="tool">找支线</button>${b('jobClear','清空','','jump')}</form>`:'';
  const pausedRows=Q.atlasEntries().filter(r=>paused(r.key));
  const rest=pausedRows.length?`<details class="job-paused"><summary>暂不追踪 · ${pausedRows.length}</summary><div class="choices">${pausedRows.map(r=>b('watchStory','继续追踪 · '+r.title,r.key,'jump')).join('')}</div></details>`:'';
  const row=Q.streetAt();
  const add=row&&!Q.storyTracked(row)?b('watchStory','追踪「'+row.title+'」',row.key,'jump'):'';
  const left=papers();
  const extra=left?'<nav class="job-papers" aria-label="未完稿"><b>还夹在桌边</b>'+left+'</nav>':'';
  return extra+`<section class="job-section" aria-label="已发现的支线">
    <header><h3>支线 · 已发现 ${list.length}</h3>${QCWorld.doorNote?.()?QCWorld.button('stepOut',QCWorld.doorLabel(),'jump'):a('atlas','逛街坊图 ↗')}</header>
    ${QCWorld.keptIce?.()?QCWorld.button('keptIce','夹页 · 江堤冰室的邀约 ↗','jump'):''}
    ${add}${box}<div id="jobPages" aria-live="polite">${section(list,'')}</div>${rest}</section>`
 };
 ins.addEventListener('input',e=>{
  if(e.target.id==='jobQuery'&&!e.isComposing)repaint(true)
 });
 Q.modules.push({
  submit(form){if(form.id==='jobFind'){repaint(true);focusChoice($('jobPages').querySelector('.job-name')||$('jobQuery'))}},
  action(key,val){
   if(key==='jobOpen'){
    if(!S.guest&&!practice&&!$('jobTitle').hidden)$('clip').click();
    return true
   }
   if(key==='paperFocus'){
    if(localTarget?.isConnected&&localTarget.getClientRects().length){
     localTarget.scrollIntoView({block:'center',inline:'nearest'});
     localTarget.focus({preventScroll:true})
    }
    return true
   }
   if(key==='hideNote'){
    if(S.guest||practice)return true;
    S.story.noteFolded=true;S.story.noteMuted=true;
    if(dlg.open)shut();
    setDutyNote();persist();$('logKey').focus({preventScroll:true});return true
   }
   if(key==='foldNote'){
    if(S.guest||practice)return true;
    if(dlg.open)shut();
    S.story.noteFolded=!S.story.noteFolded;
    delete S.story.noteMuted;
    setDutyNote();persist();
    const targets=S.story.noteFolded?['noteTab','logKey']:['noteFold','taskDock','logKey'];
    (targets.map(id=>$(id)).find(el=>el?.getClientRects().length)||paper).focus({preventScroll:true});return true
   }
   if(key==='pauseStory'||key==='watchStory'){
    const entry=Q.atlasEntries().find(r=>r.key===val);
    if(!entry||S.guest||practice)return true;
    dismissOffer(!!$('saveOption')?.contains(document.activeElement));
    if(key==='watchStory')Q.beginStory(val,true);
    else{
     const list=S.story.paused??=[];
     if(!list.includes(val))list.push(val);
     if(S.story.taskPin===val)delete S.story.taskPin
    }
    persist();setDutyNote();
    if(dlg.open&&$('jobPages'))showNotebook();
    notify(key==='pauseStory'?'进度留在原处，任务本暂时收起这一页。':'已夹进任务本。');return true
   }
   if(key==='jobLetters'){
    const row=pages().find(r=>r.key===val);
    if(row?.replies.length)modal(row.title+' · 回赠','<div class="choices">'+
     row.replies.map(giftLetter).join('')+'</div>');
    return true
   }
   if(key==='jobStyle'||key==='jobRoute'){
    if(S.guest||Q.practicing?.()||S.ending)return true;
    const ask=key==='jobStyle'&&val==='ask';
    S.story.questionsOnly=ask;
    for(const option of ins.querySelectorAll('.job-style button'))
     option.setAttribute('aria-pressed',(option.dataset.val==='ask')===ask);
    setDutyNote();QCWorld.desktop?.();Q.refreshTapeHints?.();persist();
    if(ask)notify('便签只留疑问。需要时再点「显示方向」。');
    else if(key==='jobRoute'&&window.QCWorld?.modern?.()){
     notify('已展开方向。点任务本可切回「只留疑问」。',3200)
    }
    return true
   }
   if(!['jobPin','jobMode','jobPage','jobClear'].includes(key))return false;
   if(S.guest||Q.practicing?.()||!dlg.open||!$('jobPages'))return true;
   if(key==='jobMode'&&owns(filters,val))filter=val;
   else if(key==='jobPage'&&['-1','1'].includes(val))page=Math.max(0,page+Number(val));
   else if(key==='jobClear'){$('jobQuery').value='';filter='all'}
   else if(key==='jobPin'&&pages().some(r=>r.key===val)){
    if(S.story.taskPin===val)delete S.story.taskPin;
    else S.story.taskPin=val;
    persist();setDutyNote()
   }else return true;
   repaint(key!=='jobPage');
   const zone=$('jobPages');
   const same=Array.from(zone.querySelectorAll('button:enabled')).find(el=>el.dataset.act===key&&el.dataset.val===val);
   focusChoice(key==='jobClear'?$('jobQuery'):same||zone.querySelector('.job-name')||zone.querySelector('button'));
   return true
  }
 });
})();
