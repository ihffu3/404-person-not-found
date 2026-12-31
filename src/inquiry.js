// 校对席只保留材料编号和玩家的摆法。文摘来自本机原件，选错后可以只换一张。
(()=>{
 'use strict';
 const sourceId='B4-0816-07';
 const original=k=>k==='sub'||k==='print';
 const headers={
  press:'三块五的剪报桌',sub:'订阅信 · 校回旧题',print:'放映单背页 · 校回旧题'
 };
 const order=k=>[k,'source','reprint','seek'];
 const routes=['source','reprint','unknown','other'];
 const labels=['直接摘自晚报','直接摘自快讯','同源，上一手不详','另有出处'];
 // 前三张的顺序沿用旧存档的 paths。简报只是对照件，不多一道判定。
 const scraps=[
  {id:'copies-1',leaf:'noon',name:'浮桥午讯',word:'港口快讯',steps:['wire','original']},
  {id:'copies-2',leaf:'screen',name:'售票屏幕',word:sourceId,steps:['screen']},
  {id:'copies-slip',leaf:'ledger',name:'北门摘记',word:'黄雨衣一件',steps:['ledger']}
 ];
 const bulletin={id:'copies-5',leaf:'bulletin',name:'航运简报'};
 const oldReasons=['home','renew','public','box']; // 只为读取旧代转草稿
 function ids(k){
  if(k==='press')return ['copies-1','source','copies-slip','reprint'];
  if(original(k))return ['source','seek',k,'photo'];
  return []
 }
 const picked=(items,names)=>items.length===names.length&&names.every(name=>items.includes(name));
 const group=(a,known,max)=>Array.isArray(a)&&a.length<=max&&new Set(a).size===a.length&&a.every(x=>known.includes(x));
 const all=['source','reprint','copies-1','copies-slip','seek','photo','print','sub','renew-2023','claim-1','claim-2','errata'];
 Q.goodInquiry=book=>{
  const object=o=>o&&typeof o==='object'&&!Array.isArray(o);
  return object(book)&&Object.entries(book).every(([key,v])=>
   (owns(headers,key)||key==='member'||key==='contact')&&object(v)&&group(v.cards,all,2)&&group(v.line,order(key),4)&&group(v.points,oldReasons,2)&&
   ['chronology','slid'].every(k=>!owns(v,k)||typeof v[k]==='boolean')&&
   (!owns(v,'strip')||[0,1,2].includes(v.strip))&&
   (!owns(v,'trace')||key==='press'&&v.open&&v.slid&&scraps[v.strip??0].steps.includes(v.trace))&&
   (!owns(v,'mark')||['typo','number'].includes(v.mark))&&
   Array.isArray(v.paths)&&v.paths.length===3&&v.paths.every(p=>p===''||routes.includes(p))&&
   typeof v.open==='boolean'&&Number.isInteger(v.help)&&v.help>=0&&v.help<=3)
 };
 function state(k){
  const book=S.tasks.inquiry??={};
  return book[k]??={cards:[],open:false,paths:['','',''],line:[],points:[],help:0}
 }
 function can(k){
  if(S.guest||Q.practicing?.()||!owns(headers,k))return false;
  if(k==='press')return !S.ending&&!S.clues.fold&&hasRead('source')&&hasRead('reprint');
  if(original(k))return !S.ending&&(S.clues[k]?!Q.titleTimelineDone():hasRead(k)||S.clips.some(c=>c.id===k));
  return false
 }
 function reasonFor(k,chosen){
  if(chosen.length<2)return '要并排两份。点一张夹好，再点一次可以取下。';
  const has=id=>chosen.includes(id);
  if(k==='press'){
   if(has('copies-slip'))return '北门值班簿是摊主另抄的记录。它写了衣服，不含那句失踪的判断。';
   if(has('copies-1'))return '浮桥的摘抄能往上追一层，可这里没抄全图注。找得到改动前后的两句话吗？';
   return picked(chosen,['reprint','source'])?'':'试试把写有完整图注的两张并排。'
  }
  if(original(k)){
   if(has('photo'))return '摄影版 2180 发于十六日晚。对一对纸上的发帖人、时分和开头一句。';
   if(has('source'))return '晚报也引了 3716 的原话，但晚了三年。它留下的是加工过的题，不能补首帖的题栏。';
   return picked(chosen,[k,'seek'])?'':'一张要有当时的标题，另一张要能指回同一楼的正文。'
  }
 }
 function cardData(id,k){
  const r=R[id],who=r.author;
  switch(id){
   case 'source':return k==='press'?['栖川晚报 · B4','北浅候船室外，身穿黄雨衣的姑娘疑似失踪。','纸本引文 '+r.citation]:
    ['晚报读者来信','「北栈，十六号傍晚，烦请本人联系。」','引自 3716 · 向晚'];
   case 'reprint':return ['港口快讯 · 网摘',r.text.split('。')[0]+'。','稿源链接 '+r.citation];
   case 'copies-1':return ['浮桥午讯 · 桃核抄本',r.text,'茶馆 · 剪报接龙'];
   case 'copies-slip':return ['北门值班簿 · 摘记',r.text,'摊主自存'];
   case 'sub':case 'print':return [id==='sub'?'订阅信 · 3716':'单背剪贴 · 3716',R.seek.text,'二两冰 · 首发 2008.08.17 08:36'];
   case 'photo':return ['摄影版 · 2180',r.text,who+' · 北栈，最后一班'];
   case 'seek':return ['失物版 · 3716 首帖',r.text,who]
  }
 }
 const flagText=(v)=>'aria-pressed="'+!!v+'"';
 function card(id,k,s){
  const [name,body,footer]=cardData(id,k);
  const when={sub:'寄出',print:'剪存',seek:'首发'}[id];
  const title=original(id)?(Q.foldHead()?'八字题签折在背面':'「'+titles[id]+'」'):'';
  return `<button type="button" class="inq-card" data-act="inqCard" data-val="${id}" ${flagText(s.cards.includes(id))}>
    <strong>${esc(name)}</strong><time>${when?when+'　':''}${R[id].at}</time>
    <span>${esc(body)}</span>${title?'<small>'+title+'</small>':''}<small>${esc(footer)}</small></button>`
 }
 function cards(k,s){
  const what=k==='press'?'哪两张保留了各自版本的整句图注？':
   '哪两份的主题号、首发时间和原话都对得上？';
  return `<p class="inq-ask">${what}</p>
    <div class="inq-deck">${ids(k).map(id=>card(id,k,s)).join('')}</div>`
 }
 // 2011 年的帖子归原作者。纸夹只出现在今天的校对席上。
 const deskDate='<span class="proof-date">我的校对 · <time>2023.08.17</time></span>';
 const archiveRows=()=>P.copies.rows.filter(r=>r.root==='source');
 function edges(){
  const names=['浮桥午讯','售票屏幕','码头茶座','航运简报','工会墙报','本地十行','车队转帖','同学录','菜市黑板','剪报窗'];
  const links=archiveRows().map((r,i)=>a(r.id,floorNumber(r)+' 楼 '+names[i]+' ↓')).join('');
  if(!Q.compactReading())return `<nav class="proof-edges" aria-label="十份摘抄对应的楼层">${links}</nav>`;
  const open=here().open?.includes('copyIndex')?' open':'';
  return `<details class="proof-edges" data-expand="copyIndex"${open}><summary>十张摘抄都收在这里</summary>
   <nav aria-label="十份摘抄对应的楼层">${links}</nav>
   ${here().all?'':b('unfold','读整帖','','jump')}</details>`
 }
 // 点抄本上的字只翻凭据。谁是上一手，由玩家另贴纸签。
 const chainMark={wire:'chainWire',original:'chainOriginal',screen:'chainScreen'};
 const pinned=()=>S.river?.flags?.chainBulletin===true;
 const bulletinLabel=()=>bulletin.name+(pinned()?' · 另夹':'');
 const pinLabel=on=>on?'取下简报':'另夹简报（不计数）';
 const leafButton=(leaf,label)=>b('chainRead',label,leaf,'chain-leaf','aria-expanded="false"');
 const publication=id=>R[id].at.slice(-5);
 const traceWord=(word,step)=>b('chainTrace',word,step,'chain-word');
 const chainTerms=line=>line.split('　').map(part=>part?'<span class="chain-term">'+esc(part)+'</span>':'').join('　');
 const missingHand='同源，<span class="chain-term">上一手不详</span>';
 function receipt(step,working=true){
  if(!step)return '';
  const wire=step==='wire',ledger=step==='ledger';
  const title=wire?'港口快讯　'+publication('reprint'):ledger?'北门值班簿　2008.08.16':'栖川晚报　'+publication('source');
  const head=working&&!ledger?b('chainHead',title,wire?'reprint':'source','chain-head',
   'aria-label="把'+title+'贴为上一手" title="拖到上一手，或点一下"'):'<b>'+title+'</b>';
  const body=wire?esc(R.reprint.detail.split('\n')[0]).replace(sourceId,traceWord(sourceId,'original')):
   ledger?'黄雨衣一件，收摊已领。':chainTerms(R.source.detail.split('\n')[2])+'<br>'+chainTerms('引文编号　'+sourceId);
  return `<section class="chain-receipt" data-step="${step}" tabindex="-1">
   <header>${head}${b('chainTrace',step==='original'?'‹ 快讯':'收起','back','jump')}</header>${body}</section>`
 }
 function chainCutting({leaf,id,name,word,steps},step){
  const r=R[id];
  const text=word?esc(r.text).replace(word,traceWord(word,steps[0])):esc(r.text);
  const pin=leaf==='bulletin'&&!S.ending?b('chainPin',pinLabel(pinned()),'','chain-pin',flagText(pinned())):'';
  return `<article class="chain-cutting" data-leaf="${leaf}">
   <header><b>${name}</b>${a(id,r.author+'　'+publication(id)+' 回帖 ↓')}</header>
   <p class="chain-quote">${text}</p>${leaf==='screen'?a('source','按编号查原刊 ↗'):pin}
   <div class="chain-file">${receipt(step)}</div></article>`
 }
 function chainMap(){
  return `<div class="chain-map"><b>十张摘抄　／　<span class="chain-term">${sourceId}</span></b>
   <div class="chain-route">
    <span>${a('source','栖川晚报 ↗')}<small>${chainTerms(publication('source')+'　疑似失踪')}</small></span>
    <i aria-label="转入">→</i><span>${a('reprint','港口快讯 ↗')}<small>${chainTerms(publication('reprint')+'　失踪')}</small></span>
    <i aria-label="转入">→</i><span>${leafButton('noon','浮桥午讯')}<small>${chainTerms(publication('copies-1')+'　桃核抄')}</small></span>
   </div>
   <div class="chain-branch"><span class="chain-break" aria-hidden="true">B4<i>?</i></span>${leafButton('screen','售票屏幕')}<span>${missingHand}</span></div>
   <div class="chain-branch">${leafButton('bulletin',bulletinLabel())}<span>「疑似」　晚报号尾数 07</span></div>
   <div class="chain-pane"></div></div>`
 }
 // 两张纸在同一个语节换行。原刊保留限定词，只有试删和网摘省去它。
 const copyTokens=['北浅','候船室外','，','身穿','黄雨衣','的','姑娘','疑似','失踪','。'];
 const paperToken=word=>word.length<2?word:'<span class="proof-token">'+word+'</span>';
 function captionLine(qualified,render=paperToken){
  const words=copyTokens.map(word=>word==='疑似'&&!qualified?'':render(word));
  return `<span class="proof-place">${words.slice(0,3).join('')}</span><span class="proof-coat">${words.slice(3,6).join('')}</span><span class="proof-end">${words.slice(6).join('')}</span>`
 }
 function cutting(id,brief){
  const source=id==='source',read=hasRead(id);
  const head=`<header>${a(id,source?'栖川晚报 B4 ↗':'港口快讯 ↗')}<time>${R[id].at.slice(-5)}</time></header>`;
  // 未翻过的纸，整块纸身都能点。报头单独链接到原站，避免两个按钮互相嵌套。
  if(brief&&!read)return `<section class="proof-scrap proof-missing">${head}
    <button type="button" class="paper-turn" data-act="readCutting" data-val="${id}">
     <span>北浅候船室外，<wbr>身穿黄雨衣的姑娘……</span><b>${source?'翻晚报':'翻快讯'}</b>
    </button></section>`;
  // 阅读区与点字区用同一条图注，尚未读齐时不让比较入口代替阅读。
  const compare=brief&&can('press');
  const typo=b('typo','北浅',id,'scrap-word','aria-label="圈出北浅"');
  const line=captionLine(source,word=>word==='北浅'?(compare?'':typo):paperToken(word));
  const excerpt=copyTokens.filter(w=>source||w!=='疑似').join('');
  // b() 只接收纯文字。这里的分行来自固定的图注词组，保留行内结构，避免把标签当成正文。
  const content=compare?typo+`<button type="button" data-act="fold" data-val="" class="paper-line" aria-label="${esc(excerpt)} 对照两行图注">${line}</button>`:line;
  return `<section class="proof-scrap${read?'':' proof-missing'}">${head}
   <div class="paper-caption">${content}</div><footer>${source?'引文':'稿源'}　${b('ringSource',sourceId,id,'scrap-number')}</footer></section>`
 }
 // 桌外与桌内只报同一个进度。简报是另夹的旁证，不会使分母变成四张。
 Q.pressProgress=()=>{
  const s=S.tasks.inquiry?.press;
  if(S.clues.fold||!atDesk()||!s?.open||!s.slid||!can('press'))return '';
  const count=s.paths.filter(Boolean).length;
  return '已贴 '+count+'/3 · '+(count===3?'待核对':'在看'+scraps[s.strip??0].name)+(pinned()?' · 另夹简报':'')
 };
 const nextCutting=s=>s?.open&&s.slid?'接着分剪报':s&&!s.open&&!s.mark?'接着选纸':'并排看图注';
 function syncTray(){
  const tray=paper.querySelector('.proof-desk .proof-tray'),button=tray?.querySelector('[data-act=fold]');
  if(!button||!can('press'))return;
  const state=S.tasks.inquiry?.press;
  button.textContent=nextCutting(state);
  tray.querySelector('#proofMatch').textContent=Q.pressProgress();
  setDutyNote();
  if(!dlg.open)focusChoice(button)
 }
 // 原稿与对照窗共用弹窗。只在放下剪报时刷新纸桌，不动玩家选过的楼层。
 dlg.addEventListener('close',()=>{
  if(here()?.id==='copies'&&!dlg.open&&ins.querySelector('.inq[data-file=press]'))syncTray()
 },true);
 Q.clippingDesk=()=>{
  if(S.clues.fold)return `<section class="proof-sorted">${deskDate}
   <div class="proof-folder">${chainMap()}
    <aside><b>北门值班簿　·　另存</b><p>黄雨衣一件，收摊已领。</p>${a('copies-slip','18:28 阿芳的摘记 ↓')}</aside></div>
   <div class="choices">${a(S.ending?'correction':'topic',S.ending?(S.guest?'看读者版 ↗':'回校对席看回执 ↗'):S.story.caption?'查看校样 ↗':'把剪报带到图说旁 ↗',S.ending||S.story.caption?'jump':'primary')}${a('copies-note','18:02 三块五的回条 ↓')}${here().all?b('fold','重新合拢','','jump'):''}</div>
   ${edges()}
   </section>`;
  const ready=can('press'),saved=S.tasks.inquiry?.press,compact=Q.compactReading();
  const next=['source','reprint'].filter(id=>!hasRead(id));
  const status=ready?Q.pressProgress()||(compact?'':'可比对两份原文'):
   next.length===2?compact?'':'点报头查原页':compact?'还差一份原页。':'另一张报头还没翻过';
  const label=next[0]==='source'?'查 06:30 晚报 B4 原刊':'查 08:25 港口快讯';
  const labelPair=nextCutting(saved);
  const brief=compact&&atDesk();
  const open=ready?b('fold',labelPair,'','primary'):
    !next.length||!atDesk()||brief?'':a(next[0],label+' ↗','primary');
  const other=`<section class="proof-scrap short"><header>${a('copies-1','浮桥午讯 ↓')}<time>13:02 抄</time></header>
     <div>只剩两行。<br>页脚「摘自港口快讯」</div>
     <footer>${a('copies-2','售票屏幕 ↓')}　${a('copies-5','航运简报 ↓')}</footer></section>`;
  return `<section class="proof-desk${brief?' two-papers':''}">${deskDate}
    <div class="paperStack proof-spread${S.hint>=2&&S.story.hintTopic?.startsWith('spread-')?' show-sources':''}${saved?.mark?' match-'+esc(saved.mark):''}">
     ${cutting('source',brief)}${cutting('reprint',brief)}${brief?'':other}
    </div>
    <div class="proof-tray"><span role="status" id="proofMatch">${status}</span>${open}</div>
    ${brief?'<details class="proof-later" data-expand="other-press"'+(here().open?.includes('other-press')?' open':'')+'><summary>其余剪报</summary>'+other+'</details>':''}
   </section>`
 };
 Q.sortClippings=(key,v)=>{
  if(S.guest||Q.practicing?.()||S.ending||S.clues.fold)return;
  // 已经找齐原页，摊开的是刚才那两份。主动返回选纸时，沿用手里的摆法。
  if(key==='fold'&&!can('press'))return;
  if(key!=='fold'&&Q.compactReading()&&!hasRead(v))return;
  const previous=S.tasks.inquiry?.press;
  const s=state('press');
  if(key==='fold'){
   if(!previous||(s.mark&&!s.open&&picked(s.cards,['source','reprint']))){
    s.cards=['source','reprint'];s.open=true
   }
  }else{
   if(!['source','reprint'].includes(v))return;
   s.cards=['source','reprint'];
   s.mark=key==='typo'?'typo':'number';
   const box=paper.querySelector('.proof-spread');
   if(box){
    box.classList.remove('match-number','match-typo');
    box.classList.add('match-'+s.mark)
   }
   const note=$('proofMatch');
   if(note)note.textContent=can('press')?(key==='typo'?'都写成了「北浅」。':'两个号能叠到一起。')+'再比一比句末。':
    (Q.compactReading()?(key==='typo'?'记下了「北浅」。':'记下了编号。')+'另一张呢？':'还要看原页。');
   Q.audio?.snip?.();persist();
   if(!can('press')){
    focusChoice(paper.querySelector('.proof-missing .paper-turn,.proof-tray .primary'));return
   }
   s.open=true
  }
  start('press')
 };
 // 初次只排出两行铅字。所有词都能点、拖或用键盘圈，选对就沿用原来的试删动作。
 const excerpt=captionLine(false);
 function proofWords(original=true){
  const words=captionLine(original,word=>{
   if(word.length<2)return word;
   const diff=word==='疑似';
   return b(diff?'inqSlide':'inqCompareWord',word,diff?'':word,'proof-word'+(diff?' proof-qualifier':''),
    flagText(false)+' aria-label="圈出'+word+'"')
  });
  const help=original?'晚报图注，圈出快讯删去的词':'快讯图注，点词和晚报对照';
  return `<div class="${original?'proof-words':'proof-reprint'}" role="group" aria-label="${help}">${words}</div>`
 }
 const sourceNames=['栖川晚报','港口快讯',missingHand,labels[3]];
 const sourceNote=key=>key==='source'||key==='reprint'?'← '+publication(key)+(key==='source'?' 晚报':' 快讯'):labels[routes.indexOf(key)]||'';
 function handSlot(source){
  if(!source)return '<span>上一手</span><span>拖放或点选纸签</span>';
  const stamp=source==='source'||source==='reprint'?publication(source)+'　':'';
  return `<b>${stamp}${sourceNames[routes.indexOf(source)]}</b>${b('chainUndo','取下','','jump')}`
 }
 function chainField(s,i){
  const active=i===(s.strip??0);
  const tags=routes.map((key,j)=>{
   if(i===1&&key==='other')return '';
   const note=j===0?publication(key)+'　'+R.source.author:j===1?publication(key)+'　摘编':'';
   return `<button type="button" data-act="inqSort" data-val="${i}:${key}" class="chain-tag"
    aria-label="${labels[j]} ${note}" ${flagText(s.paths[i]===key)}>${sourceNames[j]}${note?'<small>'+note+'</small>':''}</button>`
  }).join('');
  return `<fieldset ${active?'':'hidden'} aria-label="${scraps[i].name}的上一手">
   ${chainCutting(scraps[i],active?s.trace:'')}
   <section class="chain-slot">${handSlot(s.paths[i])}</section>
   <div class="chain-tags">${tags}</div></fieldset>`
 }
 function sort(s){
  const selected=s.strip??0;
  const putBack=b('inqSlide','疑似','','proof-word proof-qualifier',flagText(true)+' aria-label="放回疑似"');
  const pair=`<div class="proof-pair${s.slid?' slipped':''}">
   <header>${a('source','栖川晚报 / B4 ↗')}<time>06:30</time> <small>${sourceId}${s.slid?' · 试删':''}</small></header>
   ${s.slid?'<div>'+excerpt+'</div>':proofWords()}
   <hr><header>${a('reprint','港口快讯 ↗')}<time>08:25</time></header>
   ${s.slid?'<div>'+excerpt+'</div>':proofWords(false)}
   <footer role="status">${s.slid?putBack+'　两字一抹，推测就变成了断言。':''}</footer></div>`;
  const tabs=scraps.map(({name},i)=>`<button type="button" data-act="inqStrip" data-val="${i}" aria-current="${i===selected}">
    <b>${name}</b><span>${sourceNote(s.paths[i])}</span></button>`).join('');
  const slips=s.slid?`<aside class="chain-spare">${leafButton('bulletin',bulletinLabel())}<div class="chain-pane"></div></aside>
   <nav class="proof-tabs" aria-label="归档的三张纸，点纸边可重分">${tabs}</nav>`:'';
  const question=`<aside class="proof-push" tabindex="-1"><b>快讯漏掉了哪个词？</b><span>点词，或向左右推开。</span></aside>`;
  return `${deskDate}<div class="proof-compare">${s.slid?'':question}<div>${pair}${slips}</div>
   ${s.slid?'<div class="inq-sort">'+scraps.map((_,i)=>chainField(s,i)).join('')+'</div>':''}</div>`
 }
 // 纸面放得下时，允许往任意方向推。放大或横屏后，把竖划留给翻页。
 function fitWords(){
  if(!dlg.open)return;
  const words=ins.querySelector('.proof-words');
  if(!words)return;
  const free=dlg.scrollHeight<=dlg.clientHeight+1&&ins.scrollHeight<=ins.clientHeight+1;
  for(const line of ins.querySelectorAll('.proof-words,.proof-reprint'))line.classList.toggle('free-push',free);
  ins.querySelector('.proof-push span').textContent=free?'点词，或把它推开。':'点词，或向左右推开。'
 }
 window.addEventListener('resize',fitWords);
 // 推词可能没有 click，短推又可能补发一次。等到 touchend 再换纸，避免轻点穿到下面的纸边。
 document.addEventListener('pointerdown',event=>{
  const chip=event.target.closest?.('.proof-word');
  if(!chip||event.button!==0||!event.isPrimary)return;
  const {clientX:x,clientY:y,pointerId:id}=event;
  const ends=['pointerup','pointercancel','lostpointercapture'];
  const free=!!chip.closest('.free-push');
  chip.setPointerCapture(id);
  function move(e){
   if(e.pointerId!==id)return;
   const offset=n=>Math.max(-46,Math.min(46,n))+'px';
   chip.style.setProperty('--proof-drag',offset(e.clientX-x));
   if(free)chip.style.setProperty('--proof-drag-y',offset(e.clientY-y))
  }
  function release(e){
   if(e.pointerId!==id)return;
   for(const type of ends)chip.removeEventListener(type,release);
   chip.removeEventListener('pointermove',move);chip.style.removeProperty('--proof-drag');
   chip.style.removeProperty('--proof-drag-y');
   if(e.type!=='pointerup')chip.removeEventListener('touchend',push)
  }
  function push(e){
   if(e.touches.length||e.changedTouches.length!==1||!chip.isConnected||!dlg.open)return;
   const tip=e.changedTouches[0];
   const dx=Math.abs(tip.clientX-x),dy=Math.abs(tip.clientY-y);
   if(free?Math.max(dx,dy)>=4:dx>=4&&dx>dy){
    e.preventDefault();
    chip.click()
   }
  }
  if(event.pointerType==='touch')chip.addEventListener('touchend',push,{passive:false,once:true});
  chip.addEventListener('pointermove',move);
  for(const type of ends)chip.addEventListener(type,release)
 });
 // 移到下一张时纸边会多出上一份签名。标题栏下还放得下整组时连同末行一起带回。
 function fitStrip(){
  const tab=ins.querySelector('.proof-tabs [aria-current=true]').getBoundingClientRect();
  const card=ins.querySelector('.inq-sort fieldset:not([hidden])').getBoundingClientRect();
  const top=dlg.querySelector('.title').getBoundingClientRect().bottom+8;
  const bottom=dlg.getBoundingClientRect().bottom-14;
  const first=Math.min(tab.top,card.top),last=Math.max(tab.bottom,card.bottom);
  if(last-first>bottom-top)return;
  if(last>bottom)dlg.scrollTop+=last-bottom;
  else if(first<top)dlg.scrollTop+=first-top
 }
 function showStrip(s,n){
  if(s.strip!==n){
   delete s.trace;
   ins.querySelectorAll('.inq-sort .chain-file').forEach(el=>el.replaceChildren())
  }
  s.strip=n;
  const fields=ins.querySelectorAll('.inq-sort fieldset');
  fields.forEach((field,i)=>field.hidden=i!==n);
  ins.querySelectorAll('.proof-tabs button').forEach((button,i)=>{
   button.setAttribute('aria-current',i===n);
   button.querySelector('span').textContent=sourceNote(s.paths[i])
  });
  const field=fields[n];
  const feedback=$('inqFeedback');
  feedback.textContent='';
  field.querySelector('.chain-cutting').after(feedback);
  focusChoice(field.querySelector('.chain-word'));
  fitStrip()
 }
 function placeTag(s,index,source){
  const field=ins.querySelectorAll('.inq-sort fieldset')[index];
  s.paths[index]=source;
  field.querySelector('.chain-slot').innerHTML=handSlot(source);
  for(const tag of field.querySelectorAll('.chain-tag'))tag.setAttribute('aria-pressed',tag.dataset.val===index+':'+source);
  const empty=s.paths.indexOf('');
  showStrip(s,source&&empty>=0?empty:index);
  $('inqCount').textContent=tally('press',s);
  const finish=ins.querySelector('[data-act=inqCheck]');
  finish.className=empty<0?'primary':'tool';
  if(empty<0)focusChoice(finish);
  Q.audio?.snip?.();persist()
 }
 // 拖放和键盘共用一次贴签。取消、拖出空栏和浏览器补发的 click 都不能落笔。
 function prepareTag(tag){
  const field=tag.closest('fieldset');
  const slot=field.querySelector('.chain-slot');
  let moved=false;
  Q.dragSurface(tag);
  tag.addEventListener('click',e=>{if(moved&&e.detail)e.stopPropagation()});
  tag.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return;
   const {pointerId:id,clientX:x,clientY:y}=e;
   moved=false;
   tag.setPointerCapture(id);
   // 上一手的空栏、正在读的纸和它当前的页签等价。出处章本就在原纸上，需拖出才算。
   const tab=tag.closest('.proof-compare').querySelector('.proof-tabs [aria-current=true]');
   const targets=[slot,tab];
   if(!tag.closest('.chain-cutting'))targets.push(field.querySelector('.chain-cutting'));
   const over=(el,e)=>{
    const r=el.getBoundingClientRect();
    return r.width>0&&r.height>0&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom
   };
   function move(e){
    if(e.pointerId!==id)return;
    const dx=e.clientX-x,dy=e.clientY-y;
    if(!moved&&Math.hypot(dx,dy)<6)return;
    moved=true;tag.classList.add('lifted');
    tag.style.translate=dx+'px '+dy+'px';
    for(const target of targets){
     target.classList.add('can-receive');
     target.classList.toggle('receiving',over(target,e))
    }
   }
   const ends=['pointerup','pointercancel','lostpointercapture'];
   function release(e){
    if(e.pointerId!==id)return;
    for(const type of ends)tag.removeEventListener(type,release);
    tag.removeEventListener('pointermove',move);
    tag.classList.remove('lifted');
    for(const target of targets)target.classList.remove('receiving','can-receive');
    tag.style.removeProperty('translate');
    if(moved&&e.type==='pointerup'&&targets.some(target=>over(target,e))&&tag.isConnected&&dlg.open&&!field.hidden)tag.click()
   }
   tag.addEventListener('pointermove',move);
   for(const type of ends)tag.addEventListener(type,release)
  })
 }
 function readChain(action,value,btn){
  if(S.guest||Q.practicing?.()||!btn?.isConnected||btn.closest('[hidden]'))return;
  const desk=btn.closest('.proof-compare,.proof-sorted');
  if(!desk)return;
  const archive=desk.classList.contains('proof-sorted');
  const s=S.tasks.inquiry?.press;
  if(archive){
   if(dlg.open||!paper.contains(desk)||here().id!=='copies'||!S.clues.fold)return
  }else if(!dlg.open||!ins.contains(desk)||!can('press')||!s?.open||!s.slid)return;
  const pane=desk.querySelector('.chain-pane');
  if(action==='chainRead'){
   const leaf=value==='bulletin'?bulletin:archive&&scraps.find(x=>x.leaf===value&&x.leaf!=='ledger');
   if(!leaf)return;
   const open=btn.getAttribute('aria-expanded')!=='true';
   for(const tab of desk.querySelectorAll('.chain-leaf'))tab.setAttribute('aria-expanded',tab===btn&&open);
   pane.innerHTML=open?chainCutting(leaf):'';
   if(open)focusChoice(pane.querySelector('.chain-word,.chain-pin')||pane.querySelector('.jump'));
   return
  }
  if(action==='chainPin'){
   if(S.ending||!pane.contains(btn)||!btn.closest('[data-leaf=bulletin]'))return;
   const on=!pinned();
   QCWorld.flags().chainBulletin=on;
   btn.setAttribute('aria-pressed',on);btn.textContent=pinLabel(on);
   desk.querySelector('.chain-leaf[data-val=bulletin]').textContent=bulletinLabel();
   Q.audio?.snip?.();persist();return
  }
  if(action==='chainUndo'){
   if(!archive&&s.paths[s.strip??0])placeTag(s,s.strip??0,'');
   return
  }
  if(action==='chainHead'){
   if(!archive&&btn.closest('.chain-receipt')&&['source','reprint'].includes(value))placeTag(s,s.strip??0,value);
   return
  }
  const cut=btn.closest('.chain-cutting'),i=scraps.findIndex(x=>x.leaf===cut?.dataset.leaf);
  if(i<0||!archive&&i!==(s.strip??0))return;
  const file=cut.querySelector('.chain-file'),from=file.firstElementChild?.dataset.step;
  const back=value==='back',step=back?(from==='original'?'wire':''):value;
  if(!back&&(!scraps[i].steps.includes(step)||step==='original'&&from!=='wire'))return;
  if(!archive){
   if(step)s.trace=step;else delete s.trace
  }
  if(!S.ending){
   if(!back&&chainMark[step])QCWorld.flags()[chainMark[step]]=true;
   persist()
  }
  file.innerHTML=receipt(step,!archive);
  const head=file.querySelector('.chain-head');
  if(head)prepareTag(head);
  focusChoice(file.querySelector('.chain-word')||file.firstElementChild||cut.querySelector('.chain-word'))
 }
 const titles={sub:'找拍黄雨衣的姑娘',print:'找拍黄雨衣的姑娘',source:'找黄雨衣的姑娘',seek:'北栈的黄雨衣姑娘',reprint:'北栈黄雨衣姑娘失踪'};
 Q.foldHead=()=>!S.story.sawFullTitle&&!S.clues.proof&&S.story.erase!==1;
 // 翻过信封、读到题签、核过原楼是三件事。旧档只用有出处的摘录和已展开过的原页补记。
 const readMarks={sub:'readSubTitle',print:'readPrintTitle'};
 const titleName=k=>k==='sub'?'订阅信':'节目单背页';
 const pinnedClips=()=>S.pins.map(key=>S.clips.find(c=>c.key===key)).filter(Boolean);
 function titlePair(pins){
  if(pins?.length!==2)return;
  const copy=pins.find(c=>original(c.id)),note=pins.find(c=>c.id==='migrate-3');
  if(copy&&note)return {k:copy.id,copy,note}
 }
 function readTitle(k){
  const f=S.river?.flags;
  if(f?.[readMarks[k]]||S.clips.some(c=>c.id===k&&c.quote.includes(titles[k])))return true;
  if(!S.story.sawFullTitle||f?.readSubTitle||f?.readPrintTitle)return false;
  return S.story.postSource===k||S.tabs.some(t=>t.stack.some(v=>v.id===k&&v.open?.includes(k)))
 }
 Q.titleCopies=()=>['sub','print'].filter(readTitle);
 function bindOriginal(v){
  const sheet=paper.querySelector('#r-'+v.id+' details[data-expand="'+v.id+'"]');
  if(!sheet)return;
  const button=paper.querySelector('#r-'+v.id+' [data-act=clip][data-val="'+v.id+'"]');
  const byline=button?.parentElement;
  const move=()=>{
   if(!sheet.isConnected||v!==here()||!atDesk())return;
   if(sheet.open){
    const f=QCWorld.flags();
    if(!f[readMarks[v.id]]){
     // 旧档此前打开的那份题签也要留住，不能被首次写入的新标记盖掉。
     for(const k of Q.titleCopies())f[readMarks[k]]=true;
     f[readMarks[v.id]]=true;persist()
    }
   }
   // 原页的署名行收在「借阅记」中。展开时让它的摘录按钮跟着原件。
   if(button&&byline)(sheet.open?sheet:byline).append(button)
  };
  sheet.addEventListener('toggle',move);
  if(sheet.open)move()
 }
 function returnTitle(){
  if(here().only||S.clues.proof)return '';
  const from=priorPage(),pair=titlePair(pinnedClips());
  if(oldTitle())return '<div class="proof-return">'+a('proof','原题已核，回七格校样 ↗')+'</div>';
  const copies=Q.titleCopies();
  if(original(from)&&!copies.includes(from))copies.unshift(from);
  if(pair&&!copies.includes(pair.k))copies.unshift(pair.k);
  if(!copies.length)return '';
  return '<div class="proof-return">'+copies.map(k=>b('carryTitle','拿'+titleName(k)+'核原题',k,'jump')).join('')+'</div>'
 }
 function excerpts(k){
  const pair=titlePair(pinnedClips());
  if(!pair||pair.k!==k)return '';
  const line=(name,c)=>'<div><b>'+name+'</b> '+esc(c.quote)+'</div>';
  return `<aside class="inq-excerpts" aria-label="夹来的原句" tabindex="-1">
   ${line(titleName(k),pair.copy)}${line('2017 迁站补记',pair.note)}
   <footer>补记说的是迁入时的页眉。${hasRead('seek')?'原题还要对首发记录。':a('seek','先查 3716 原帖 ↗','primary')}</footer></aside>`
 }
 const labelsBySource={sub:'订阅信 · 八字题',print:'单背剪贴 · 八字题'};
 const lineLabel=id=>(Q.foldHead()&&labelsBySource[id])||titles[id]||'　';
 Q.titleTimelineDone=()=>['sub','print'].some(k=>{
  const s=S.tasks.inquiry?.[k];
  // 老版只有排完四张才能记下副本。新档另记按下核对键的时刻。
  return !!(S.clues[k]&&s?.open&&s.chronology!==false&&order(k).every((id,i)=>s.line[i]===id))
 });
 const originalId=()=>['sub','print'].find(k=>S.clues[k]&&S.tasks.inquiry?.[k]?.line?.length)||(S.clues.sub?'sub':'print');
 Q.missingEdition=()=>!hasRead('source')?'source':!hasRead('reprint')?'reprint':'';
 // 只有从四版题签点出去查原件，才在同一页签留下回桌的路。页内搜索和另开的标签各有自己的来处。
 Q.titleReturn=()=>{
  if(S.guest||S.ending||Q.practicing?.()||!oldTitle()||Q.titleTimelineDone())return;
  const {stack,at}=tab();
  for(let i=at;i>=0;i--){
   const v=stack[i],k=v.titleSource;
   if(original(k)&&S.clues[k]&&S.tasks.inquiry?.[k]?.open)return k;
   if(!['source','reprint','copies','proof','ledger','photo','quote','old','offline','topic','sub','print','migrate','now'].includes(v.id))break
  }
 };
 Q.titleLink=(k=originalId())=>{
  const n=S.tasks.inquiry?.[k]?.line?.length;
  return b('titleTimeline',n?'继续核四版 · '+n+'/4':
    S.clues.proof&&!Q.missingEdition()?'四版题名怎么变的？':'自己查四版题名',k,'jump')
 };
 Q.editionTrail=()=>atDesk()&&S.clues.proof&&oldTitle()&&!Q.missingEdition()&&!Q.titleTimelineDone()&&!Q.titleReturn()?Q.titleLink():'';
 const timing=['2008 · 首发','2011 · 06:30','2011 · 08:25','2017 · 迁入页'];
 Q.titleHistory=()=>order(originalId()).map((id,i)=>'<li><time>'+timing[i]+'</time><b>'+lineLabel(id)+'</b>'+a(id==='seek'?'migrate-3':id,'查看出处 ↗')+'</li>').join('');
 Q.originalSlip=id=>{
  const done=oldTitle();
  return `<section class="proof-attachment" data-original="${id}">
   <div class="rvStub"><b>失物版　№ 3716　${Q.foldHead()?'八字题签':'「'+titles[id]+'」'}</b>
   <span>${esc(R.seek.text)}</span><time>首发　2008.08.17 08:36　　二两冰</time>
   <time>${id==='sub'?'寄出　2008.08.17 08:37':'剪存　2008.08.18 15:40'}</time></div>
   <div class="choices">${S.ending?a('seek','看 3716 原帖 ↗')+a('proof','翻校样留底 ↗'):done?a('proof',S.clues.proof?'查看校样留底 ↗':'带去七格校样 ↗',S.clues.proof?'jump':'primary'):
    hasRead('seek')?b('original','对照原件与旧帖',id,'primary'):a('seek','按 3716 找原楼 ↗','primary')}
    ${!S.ending&&done&&!S.guest&&S.clues[id]&&!Q.titleTimelineDone()?Q.titleLink(id):''}
   ${!S.ending&&done&&!S.clues.consent&&!received('request')?a('relay','给楼主写信 ↗'):''}
   </div></section>`
 };
 // 对上楼号还没摊开四版。没拆开过题签的玩家可以留着封口，直接去试排。
 function paired(k){
  const title=Q.foldHead()?b('inqReadTitle','翻开八字题签','','jump'):esc(titles[k]);
  const mail=received('request')||S.clues.consent?'':a('relay','给楼主写信 ↗');
  modal(headers[k],`<section class="inq inq-paired" data-file="${k}" data-step="paired">
   <div class="inq-stub"><small>失物版　3716　·　${titleName(k)}</small>
    <span class="inq-seal">原件已核</span><strong>${title}</strong></div>
   <p class="inq-ask">报上只排得下七个字。少了哪一个？</p>
   <div class="choices">${b('inqSkipTime','带去七格校样 ↗','','primary')}</div>
   <footer>${Q.titleLink(k)}${mail}</footer></section>`,'inquiry');
  ins.scrollTop=0;focusChoice(ins.querySelector('.primary'));persist()
 }
 function timeline(k,s){
  const source=k==='print'?'单背剪贴':'订阅信';
  return `<p class="inq-ask">按先后夹起题签。<small>再点可取下。</small></p>
   <div class="inq-tags">${['reprint','seek','source',k].map(id=>b('inqOrder',lineLabel(id),id,'inq-tag',flagText(s.line.includes(id)))).join('')}</div>
   <ol class="inq-line">${timing.map((name,i)=>`<li><time>${name}</time><b>${lineLabel(s.line[i])}</b></li>`).join('')}</ol>
   <details class="inq-reading"><summary>查题签的日期与出处</summary>
    <ul><li>${a('reprint','港口快讯 ↗')}　2011.08.16　08:25　网摘。</li>
    <li>${a('migrate-3','老贺的补记 ↗')}　2017.07.02　迁入时借用了晚报专题名。</li>
    <li>${a(k,source+' ↗')}　首发 2008.08.17　08:36。${k==='sub'?'08:37 寄出。':'次日下午剪存。'}</li>
    <li>${a('source','晚报 B4 ↗')}　2011.08.16　06:30　七格付印。</li></ul></details>`
 }
 const hints={
  press:['错字能跟着剪刀走，语气也会变。','找同时保留失踪措辞和出处的两份材料。','纸本看 B4，网页看谁在八点多摘编。比一比句末。'],
  sort:['不是每一张纸都从报上剪下来。','先找写明摘自哪家的，再看屏幕末尾的编号。','午讯说明了快讯，屏幕留了原刊编号。另一本簿子早了三年。'],
  original:['一张纸要保留题名，另一张要有首发记录。','信封记寄出时间，背页记剪存时间。再找找首发时间。','认准 2008 年 8 月 17 日 08:36。把那一楼与当年保留八字题的原件并排。'],
  time:['先把有明确发布日期的两张放到中间。','现存首帖的发帖日期与题名借用日期相差九年。','八字原题、七格付印、快讯声称失踪、迁站借名。']
 };
 function type(k,s){return k==='press'?s.open?'sort':'press':s.open?'time':'original'}
 const captions={press:'并排核对',sort:'夹起同源剪报',original:'对上原件',time:'核对题名沿革'};
 function tally(k,s){
  const kind=type(k,s);
  return kind==='time'?s.line.length+' / 4 张题签':kind==='sort'?s.slid?'已贴 '+s.paths.filter(Boolean).length+' / 3 张':'':'已夹 '+s.cards.length+' / 2 张'
 }
 function draw(k,message=''){
  const s=state(k),kind=type(k,s),showTools=kind!=='sort'||s.slid;
  const content=kind==='sort'?sort(s):kind==='time'?timeline(k,s):(kind==='original'?excerpts(k):'')+cards(k,s);
  const note=kind==='time'?'3716 原件已核。可以先带走副本。':'';
  const exits=kind==='time'?b('inqSkipTime',S.clues.proof?'回七格校样':'先核七格印样','','jump')+
    (!received('request')&&!S.clues.consent?a('relay','先给楼主写信 ↗'):''):s.open?b('inqPrevious','‹ 另选两张纸','','jump'):'';
  modal(kind==='time'?'题名沿革　/　3716':headers[k],`<section class="inq" data-file="${k}" data-step="${kind}">${content}
   <div class="inq-response">
    ${note?'<p class="inq-note">'+note+'</p>':''}
    <p id="inqFeedback" role="status">${esc(message)}</p>
   </div>
   ${showTools?`<div class="inq-tools"><span id="inqCount" aria-live="polite">${tally(k,s)}</span>
    ${b('inqHelp','给点提示','','jump')}${b('inqReset',kind==='time'?'重排':'重选','','jump')}
    ${b('inqCheck',captions[kind],'',kind==='sort'&&s.paths.includes('')?'tool':'primary')}</div>`:''}
    <div class="inq-return">${exits}${b('close','保留摆法，先回去','','jump')}</div></section>`,'inquiry');
  ins.scrollTop=0;
  if(kind==='sort')ins.querySelectorAll('.proof-word').forEach(Q.dragSurface);
  // 大字窄屏时两份原刊就能占满一屏。让抽掉的两个字和下一张纸留在一起。
  const first=ins.querySelector('.inq-excerpts [data-go=seek]')||
    ins.querySelector('.inq-excerpts,.proof-push,[data-act=inqSlide],[data-act=inqOrder],[data-act=inqCard]');
  focusChoice(first);
  if(kind==='sort'&&!s.slid)fitWords();
  if(kind==='sort'&&s.slid){
   ins.querySelectorAll('.chain-tag,.chain-head').forEach(prepareTag);
   const active=ins.querySelector('.proof-tabs [aria-current=true]');
   if(active.getBoundingClientRect().bottom>Math.min(dlg.getBoundingClientRect().bottom,ins.getBoundingClientRect().bottom)){
    active.closest('.proof-tabs').scrollIntoView({block:'start',inline:'nearest'});
    focusChoice(active)
   }
   fitStrip()
  }
  if(kind==='time')Q.syncPapers();
  persist()
 }
 const checked=(k,s)=>!reasonFor(k,s.cards);
 function start(k){
  if(k==='member'){QCWorld.checkSignature();return}
  if(k==='contact'){if(!S.guest&&!Q.practicing?.())Q.sendParcel?.();return}
  if(!can(k))return;
  const s=state(k);
  if(original(k)&&S.clues[k]){
   s.cards=[k,'seek'];s.open=true;s.chronology=false
  }else{
   s.cards=s.cards.filter(i=>ids(k).includes(i));
   if(s.open&&!checked(k,s)){s.open=false;delete s.trace}
  }
  draw(k)
 }
 Q.openInquiry=start;
 function tell(text){
  const el=$('inqFeedback');
  el.textContent=text;el.scrollIntoView({block:'nearest',inline:'nearest'})
 }
 function wrong(k,why){
  S.tried[k]=(S.tried[k]||0)+1;S.loops+=2;persist();badge();
  tell(why)
 }
 function finish(k,s){
  if(!checked(k,s))return wrong(k,reasonFor(k,s.cards));
  if(!s.open){
   if(original(k)){
    if(!hasRead('seek')){
     tell('还没见过原楼，先按主题号找正文。');
     $('inqFeedback').insertAdjacentHTML('beforeend',a('seek','失物版 3716 ↗'));return
    }
    flag(k);s.chronology=false;s.help=0;
    if(!Q.foldHead()&&!S.clips.some(c=>c.id===k&&c.quote.includes(titles[k]))&&S.clips.length<clipLimit)
     addClip(makeClip(k,R[k].detail,{pagePos:{anchor:k,open:[k]}}));
    refresh();paired(k);return
   }
   s.open=true;s.help=0;draw(k);return
  }
  if(k==='press'){
   if(!s.slid)return;
   const expected=[R['copies-1'].via,'unknown','other'];
   const miss=expected.findIndex((value,i)=>s.paths[i]!==value);
   if(miss!==-1){
    showStrip(s,miss);
    const feedback=['浮桥午讯把上一手写在末尾。先看这一手，别跳过中间人。',
     '版号能追到 B4，看不出中间有没有隔着别的转载。',
     '这里签收的是一件雨衣。〇八年的值班簿没有抄三年后的报纸。'];
    return wrong(k,s.paths[miss]?feedback[miss]:'这张还没归档。点纸边可以换一张。')
   }
   flag('fold');shut();
   if(here().id==='copies'){
    here().all=false;here().anchor='';paper.scrollTop=0;refresh()
   }else go('copies');
   // 放大后整只纸夹常常超过一屏，直接跳到图说会把刚接好的稿源卷走。
   const title=paper.querySelector('.chain-map>b'),next=paper.querySelector('.proof-sorted [data-go=topic]');
   if(title&&next&&next.getBoundingClientRect().bottom-title.getBoundingClientRect().top>paper.clientHeight-32){
    title.tabIndex=-1;title.focus({preventScroll:true});
    title.closest('.proof-sorted').scrollIntoView({block:'start',inline:'nearest'})
   }else focusChoice(next);
   return
  }
  const expected=order(k);
  if(s.line.length!==4)return wrong(k,'四个时间都要贴好题签。');
  if(s.line[3]!=='seek')return wrong(k,'迁入页借来的是专题名。原楼写于 2008 年，今天看到的页眉却比晚报还晚。');
  if(s.line[0]!==k)return wrong(k,'原件有八个字，报社还没有碰过它。');
  if(!s.line.every((id,i)=>id===expected[i]))return wrong(k,'同一天，先出的七格报题，还是加了“失踪”的网摘？');
  s.chronology=true;shut();
  go('proof');
  // 先核印后补题签的人不用再看一遍排字桌，直接把核好的四版摊开。
  if(S.clues.proof&&here().id==='proof'){
   const trail=paper.querySelector('.rvProofTrail');
   if(trail){
    trail.open=true;
    const title=trail.querySelector('summary');
    title.focus({preventScroll:true});title.scrollIntoView({block:'start',inline:'nearest'})
   }
  }
 }
 function linked(pins){
  if(!pins?.length||pins.length>2)return;
  const from=pins.map(c=>c.id);
  if(new Set(from).size!==from.length)return;
  if(QCWorld.canReadCards(from))return {k:'member',from};
  const pair=titlePair(pins);
  // 补记说明 2017 年的题名来源，不能拿它顶替 2008 年的首发记录。
  if(pair&&can(pair.k))return {k:pair.k,from:[pair.k],transfer:true};
  const lead=from.find(original);
  const keys=lead?[lead]:['press','sub','print'];
  const k=keys.find(key=>can(key)&&from.every(id=>ids(key).includes(id)));
  if(k)return {k,from}
 }
 // 两张纸放到同一桌上，只把原件的落款和图注翻到外面。圈哪一栏由玩家决定。
 function sharedLines(pins){
  if(S.guest||Q.practicing()||pins.length!==2)return '';
  const from=pins.map(c=>c.id);
  if(!S.clues.number&&QCWorld.canReadCards(from))return 'member';
  if(picked(from,['source','reprint'])&&can('press'))return 'press';
  return ''
 }
 Q.pinProof=(pins,c)=>{
  const kind=sharedLines(pins);
  if(!kind)return '';
  const r=R[c.id];
  const ring=(field,label)=>b('inqCircle',label,field,'pin-ring','aria-pressed="false"');
  const line=kind==='member'?'<span>会员号</span>'+ring('member',r.member):
   '<span>图注</span>'+ring('typo','北浅')+'候船室外… '+ring('number',sourceId);
  return `<div class="pin-proof">${line}</div>`
 };
 function circle(field,btn){
  if(!btn?.isConnected||!ins.contains(btn)||!btn.closest('.pin-stage .pin-proof'))return;
  const pins=S.pins.map(key=>S.clips.find(c=>c.key===key)).filter(Boolean);
  const k=sharedLines(pins);
  if(!k||!(k==='member'?field==='member':['typo','number'].includes(field)))return;
  const prompts=ins.querySelector('#pinZone .pin-hint');
  const first=ins.querySelector('.pin-proof [aria-pressed=true]');
  first?.setAttribute('aria-pressed','false');
  if(btn===first){prompts.textContent=Q.inquiryNote(pins);return}
  btn.setAttribute('aria-pressed','true');
  if(first?.dataset.val!==field||first.closest('article')===btn.closest('article')){
   prompts.textContent='另一张上也有这一处吗？';
   Q.audio?.tapeSwitch?.();return
  }
  const ids=pins.map(c=>c.id);
  if(k==='member'){QCWorld.checkSignature(ids,'',true);return}
  const s=state('press');
  s.cards=['source','reprint'];s.open=true;s.mark=field;
  Q.audio?.snip?.();persist();start('press')
 }
 Q.inquiryNote=pins=>{
  if(sharedLines(pins))return '两边相同的地方，各圈一次。';
  const pair=titlePair(pins);
  if(!pair)return '';
  if(S.clues[pair.k])return '原题已核，可对照迁站时的题名。';
  return hasRead('seek')?'原题与迁站补记，带去核首发记录。':'原题与迁站补记，还缺 3716 原帖。'
 };
 Q.inquiryLink=pins=>{
  const match=linked(pins),key=match?.k;
  if(match?.transfer)return b('inqAlbum',S.clues[key]?'带去核题名沿革':'带去核原题','','primary inquiry-pair');
  return key?b('inqAlbum',key==='press'?'带到剪报桌':key==='member'?'带去核署名':'带去核原件','','tool inquiry-pair'):''
 };
 // 图说里的三个错误分别来自不同的误读。原图、入栏簿和启事可随时回看。
 const inkWords={place:'北栈停航当日',time:'19:55 整',coat:'穿黄雨衣的人',chair:'扶着一摞凳子',lost:'她后来失踪了。',last:'这是她最后一张照片。'};
 const strikeOut=['time','lost','last'];
 const pencil=()=>S.story.struck||[];
 Q.goodPencil=items=>group(items,Object.keys(inkWords),6);
 const hold=()=>S.story.heldDraft?`<span class="proof-held">已压稿 · 暂未刊登</span> ${a('correction','看游客版 ↗')}`:b('holdDraft','先压稿，稍后再核','','tool');
 const returned=()=>S.clues.path&&QCWorld.photoReturned();
 Q.publicProofReady=()=>!!(returned()&&hasRead('seek')&&S.clues.fold&&hasRead('source')&&hasRead('reprint'));
 const annotation=()=>{
  const note=S.clues.consent?'依本人意愿，不再刊登照片与人物描述。':
   hasRead('errata')?'当事人曾要求撤去照片。':'尚未取得刊登许可，暂隐人物与照片。';
  return note+(hasRead('errata')?b('readCorrection','第 42 条附签 ↗','','jump'):'')
 };
 const privateNote=()=>S.clues.consent?`<aside class="proof-quill">${S.clues.cut?'<b>七秒已封好</b>　':''}向晚　“她写给你的话，我不抄。${S.clues.fold?'那几张剪报有了，还得拿原件核稿。':oldTitle()?'原题核过了。咱们当年凭什么印上‘疑似失踪’？':'我们当年凭什么印上‘疑似失踪’？'}”</aside>`:'';
 function nextPage(){
  const c=S.clues;
  if(!c.path)return !evidencePath()&&hasRead('photo')?a('quote','查七楼的原始引文 ↗','primary'):a('ledger','图栏交接簿 · 核对照片 ↗','primary');
  if(!returned())return QCWorld.ticketPick();
  if(!hasRead('seek')){
   if(c.postNo||oldTitle())return a('seek','核对失物版原话 ↗','primary');
   return `<div class="proof-torn"><div><button type="button" class="jump" data-w="torn"><small>失物版　${Q.cutNumber}</small><br>
    北栈，十六号傍晚……<br>翻向晚的附件　›</button></div>${a('show','逆光社 · 散场代读 ↗')}</div>`
  }
  if(!c.fold)return a('copies','三块五的剪报桌 ↗','primary');
  if(!hasRead('source'))return a('source','核对晚报原刊 ↗','primary');
  if(!hasRead('reprint'))return a('reprint','核对快讯 ↗','primary');
  return b('absence','摊开向晚的清样','2','primary')
 }
 const evidence=()=>`<aside class="proof-review" aria-label="校对凭据">
   <p>${a('seek','3716 二两冰 ↗')}<span>${esc(R.seek.text)}</span></p>
   <p>${a('source','06:30 原刊 ↗')}<span>三年前的今天，北栈渡船停航。<br>疑似失踪。</span></p>
   <p>${a('reprint','08:25 快讯 ↗')}<span>失踪。　${a('copies','同源剪报 ↗')}</span></p>
   <p>${a('ledger','交接簿 ↗')}<span>19:55 入栏。</span></p>
   <details><summary>照片背后</summary>
    <p>${a('photo','摄影帖 ↗')}<span>「北栈，最后一班」。</span></p>
    <p>${a('offline','晚报图袋 ↗')}<span>穿黄雨衣的人，两手扶着凳子。</span></p></details></aside>`;
 function preview(){
  const draft=S.story.caption;
  return `<aside class="proof-preview"><strong>游客版试样</strong>
   ${draft?'':'<small id="captionScope">先预览图说。<br>报纸和信封，发稿时再定。</small>'}
   ${draft==='wait'?'<p>纪念图栏</p>今日图说暂缓刊登。':'<p>北栈停航当日，候船室外</p>暂不附图'}
   <small class="proof-editor">校对席旁注　${annotation()}</small>
   <div>${draft?a('correction','看游客版 ↗')+b('revoke','撤回，重新处理','','jump'):
    b('caption','只留地点，暂不配图','edit','tool','aria-describedby="copyReply captionScope"')+b('caption','整栏暂缓','wait','tool','aria-describedby="captionScope"')}</div></aside>`
 }
 Q.copySheet=()=>{
  const draft=S.story.caption,done=S.clues.inked||draft;
  const chip=id=>done?`<${strikeOut.includes(id)?'s':'span'}>${inkWords[id]}</${strikeOut.includes(id)?'s':'span'}>`:b('strike',inkWords[id],id,'red-word',flagText(pencil().includes(id)));
  const lines=`<div class="pencil-line"><div>${chip('place')}，${chip('time')}，</div>
    <div>一位${chip('coat')}${chip('chair')}。</div><div>${chip('lost')}${chip('last')}</div></div>
    ${done?'<aside id="copyReply" class="proof-quill">向晚　“收到。入栏的时候，快门早就按过了。”</aside>':
     b('checkCopy','把清样给向晚看','','primary')+'<p id="pencilNote" role="status">划去没有凭据的字句。再点可恢复。</p>'}`;
  const files=done?`<details class="proof-file" data-expand="topic/lines" ${here().open?.includes('topic/lines')?'open':''}>
   <summary>${draft?'查看清样和凭据':'校对凭据'}</summary>${draft?lines:''}${evidence()}</details>`:'';
  if(draft)return `${preview()}
   <div class="choices">${a('proof',S.clues.proof?'看核过的印样 ↗':'翻七格排字单 ↗')}${QCWorld.pressDoor?.()||''}</div>${files}`;
  return `<section class="redline" aria-label="向晚的校对清样">
   <div class="proof-lines">${lines}${done?files:''}</div>
   ${done?preview():evidence()}</section>`
 };
 Q.captionDesk=()=>{
  const c=S.clues;
  const title=`<header><b>${S.story.caption?'图说留底':'送审图说'}</b><time>校对席　2023.08.17</time></header>`;
  if(!c.cite&&!S.story.caption&&!returned())return `<section class="proofbox proof-copy">${title}
   <div class="proof-incoming"><div><b>北栈停航十五年　/　留图位</b>
    <p>向晚　“${!c.path&&!evidencePath()&&hasRead('seek')?'还缺摄影帖七楼当年引用的那张图。':'旧照夹回来，我再把图说和报角铺开。'}”</p></div>
   <div class="proof-next">${nextPage()}</div></div><footer>${hold()}${c.fold?'':a('copies','三块五的剪报桌 ↗')}</footer></section>`;
  return `<section class="proofbox proof-copy">${title}${QCWorld.ticketPair?.()||''}
    ${c.cite||S.story.caption?Q.copySheet():`<div class="proof-incoming">
     <div><p class="proof-risk">黄雨衣姑娘<mark>失踪</mark>前的最后一张照片</p>
     ${privateNote()||'<aside class="proof-quill">向晚　“早班照着网摘写的。原话有这两个字吗？”</aside>'}</div>
     <div class="proof-next">${nextPage()}</div></div>`}
    ${S.story.caption||c.inked?'':`<footer>${hold()}
      ${!c.cite&&c.consent&&(!c.fold||!hasRead('seek')||hasRead('source'))?a('source','2011 原刊 ↗'):''}
      ${!c.cite&&!hasRead('seek')?a('copies','三块五的剪报桌 ↗'):''}</footer>`}
  </section>`
 };
 function checkPencil(){
  const errors={
   place:'原刊写于 2011 年。北栈渡船是那天的几年前停航的？',
   coat:'那件衣服在旧图袋里也看得见。再认一眼颜色。',
   chair:'七楼在担心她看不见路。图里她扶着什么？',
   time:'交接簿写的是入栏时刻。按快门和上传图，一定在同一分钟吗？',
   lost:'回到启事，原话只有地点、时间和一句请联系。谁说过人失踪了？',
   last:'「最后一班」说的是渡船。能从这一张留底知道她以后还拍过几张吗？'
  };
  const bad=pencil().find(id=>!strikeOut.includes(id))||strikeOut.find(id=>!pencil().includes(id));
  if(bad){
   const el=$('pencilNote');
   el.textContent=errors[bad];el.scrollIntoView({block:'nearest'});
   S.tried.copy=(S.tried.copy||0)+1;S.loops+=2;persist();badge();return
  }
  flag('inked');refresh();
  const choice=paper.querySelector('[data-act=caption]');
  focusChoice(choice);
  choice?.parentElement.scrollIntoView({block:'nearest'})
 }
 const atDesk=()=>!S.guest&&!S.ending&&!Q.practicing?.();
 // 剪报桌在本页翻原件。只记玩家打开的这一份，报头仍能去原站看上下文。
 function openCutting(id){
  if(!atDesk()||here().id!=='copies'||S.clues.fold||!['source','reprint'].includes(id)||!pageAllowed(P[id]))return;
  const source=id==='source',r=R[id],other=source?'reprint':'source';
  const next=hasRead(other)?b('fold','对齐两行图注','','primary'):
   b('readCutting',source?'翻到 08:25 快讯':'翻到 06:30 晚报 B4',other,'primary');
  modal((source?'栖川晚报　B4':'港口快讯')+'　/　'+r.at,
   `<article class="press-original">
    <h3>${esc(P[id].title)}</h3>
    <p>${esc(r.text)}</p>
    ${source?'<p class="press-line">'+esc(r.detail.split('\n')[1])+'</p>':''}
    <footer>${source?'文字整理　'+esc(r.author)+'　·　图注　值班编辑':'稿源　栖川晚报网'}<br>${a(id,(source?'引文 ':'原文链接 ')+r.citation+' ↗')}</footer>
   </article><div class="choices">${next}${b('close','先放回桌上','','jump')}</div>`);
  rememberPageRead(id);
  refresh();
  // 已翻开的纸换成了原文。放下原件时，焦点还给留下的纸或刚出现的对照键。
  oldFocus=paper.querySelector('.proof-missing .paper-turn,.proof-tray .primary')||oldFocus;
  focusChoice(ins.querySelector('.primary'))
 }
 const priorPage=()=>tab().stack[tab().at-1]?.id;
 Q.modules.push({
  block(r){
   if(!atDesk())return;
   if(r.id==='seek')return returnTitle();
   if(r.id==='errata'&&priorPage()==='topic'&&(S.clues.inked||S.story.caption))
    return '<div class="proof-return">'+b('back','回向晚的校样','','jump')+'</div>'
  },
  after(v){
   if(original(v.id)&&atDesk())bindOriginal(v);
   if(!atDesk()||v.top||v.anchor||S.hidden||dlg.open)return;
   if(v.id!=='copies'||S.clues.fold||!['source','reprint'].includes(priorPage()))return;
   // 只从桌上出去翻原刊、快讯时才接着读纸夹。首次从报纸过来，保留三块五的开场白。
   const {stack,at}=tab();
   const prior=stack.slice(0,at).findLast(page=>!['source','reprint'].includes(page.id));
   if(prior?.id==='copies')focusChoice(paper.querySelector('.proof-missing .paper-turn,.proof-tray .primary'))
  },
  action(action,value,btn){
  if(action==='carryTitle'){
   if(atDesk()&&['proof','seek'].includes(here().id)&&original(value)&&hasRead('seek')&&can(value))start(value);
   return true
  }
  if(action==='readCutting'){
   openCutting(value);
   return true
  }
  if(action==='readCorrection'){
   if(atDesk()&&here().id==='topic'&&hasRead('errata')&&(S.clues.inked||S.story.caption)){
    go('errata',{open:['errata'],anchor:'errata',hits:['那张照片和报上的人物描述，我都没同意刊登']});
    const letter=paper.querySelector('#r-errata [data-expand=errata]');
    (letter?.querySelector('mark')||letter)?.scrollIntoView({block:'center',inline:'nearest'})
   }
   return true
  }
  if(action==='strike'||action==='checkCopy'){
   if(S.guest||Q.practicing?.()||here().id!=='topic'||S.ending||!S.clues.cite||S.clues.inked||S.story.caption)return true;
   if(action==='checkCopy'){checkPencil();return true}
   if(!owns(inkWords,value))return true;
   const items=S.story.struck??=[],i=items.indexOf(value);
   if(i===-1)items.push(value);else items.splice(i,1);
   btn.setAttribute('aria-pressed',i===-1);$('pencilNote').textContent='划去没有凭据的字句。再点可恢复。';persist();return true
  }
  if(action==='titleTimeline'){
   if(oldTitle()&&!S.guest&&!Q.practicing?.())start(original(value)&&S.clues[value]?value:originalId());return true
  }
  if(['chainRead','chainPin','chainTrace','chainUndo','chainHead'].includes(action)){
   readChain(action,value,btn);return true
  }
  if(!action.startsWith('inq'))return false;
  if(S.guest||Q.practicing?.()||!dlg.open)return true;
  if(action==='inqCircle'){circle(value,btn);return true}
  if(action==='inqAlbum'){
   const linkedPair=linked(S.pins.map(key=>S.clips.find(c=>c.key===key)).filter(Boolean));
   if(!linkedPair)return true;
   if(linkedPair.k==='member'){QCWorld.checkSignature(linkedPair.from);return true}
   if(linkedPair.transfer&&S.clues[linkedPair.k]){start(linkedPair.k);return true}
   const {k,from}=linkedPair,s=state(k);s.cards=from;s.open=false;delete s.trace;
   draw(k,linkedPair.transfer?'':'已夹好。再点一次可取下。');return true
  }
  const sheet=ins.querySelector('.inq'),k=sheet?.dataset.file;
  if(!can(k))return true;
  if(sheet.dataset.step==='paired'){
   if(action==='inqSkipTime')go('proof');
   if(action==='inqReadTitle'&&Q.foldHead()){
    S.story.sawFullTitle=true;QCWorld.flags()[readMarks[k]]=true;
    refresh();paired(k)
   }
   return true
  }
  const s=state(k),kind=type(k,s);
  if(action==='inqCompareWord'&&kind==='sort'&&!s.slid){
   const pair=btn.closest('.proof-pair');
   pair.classList.add('compared');
   for(const word of pair.querySelectorAll('.proof-word'))word.classList.toggle('paired',word.dataset.val===value);
   pair.querySelector('footer').textContent='两句都有「'+value+'」。哪一个只印在晚报上？';
   return true
  }
  if(action==='inqSlide'&&kind==='sort'){
   s.slid=!s.slid;delete s.trace;Q.audio?.snip?.();draw(k);return true
  }
  if(action==='inqStrip'&&kind==='sort'&&s.slid&&['0','1','2'].includes(value)){
   showStrip(s,+value);persist();return true
  }
  if(action==='inqSkipTime'&&kind==='time'&&S.clues[k]){go('proof');return true}
  if(action==='inqHelp'){
   s.help=Math.min(s.help+1,3);tell(s.help+' / 3　'+hints[kind][s.help-1]);persist();return true
  }
  if(action==='inqCheck'){finish(k,s);return true}
  if(action==='inqPrevious'&&kind==='sort'){s.open=false;s.help=0;delete s.mark;delete s.trace;draw(k);return true}
  if(action==='inqReset'){
   if(kind==='sort'){s.paths=['','',''];s.strip=0;delete s.trace}else if(kind==='time')s.line=[];
   else{s.cards=[];delete s.mark}
   draw(k);return true
  }
  const selector='[data-act="'+action+'"]';
  if(action==='inqSort'&&kind==='sort'){
   const [index,source]=value.split(':');
   if(!s.slid||!['0','1','2'].includes(index)||!routes.includes(source)||+index!==(s.strip??0))return true;
   if(!btn?.isConnected||!ins.contains(btn)||btn.closest('[hidden]')||index==='1'&&source==='other')return true;
   placeTag(s,+index,source);return true
  }else{
   const line=kind==='time'&&action==='inqOrder'&&order(k).includes(value)?s.line:
    !s.open&&action==='inqCard'&&ids(k).includes(value)?s.cards:null;
   if(!line)return true;
   const at=line.indexOf(value);
   if(at!==-1)line.splice(at,1);
   else if(line!==s.line&&line.length>=2){tell('已经选好两份了。先点一份取下，再换上这一份。');return true}
   else line.push(value);
   for(const el of ins.querySelectorAll(selector))el.setAttribute('aria-pressed',line.includes(el.dataset.val));
   if(line===s.line)ins.querySelectorAll('.inq-line b').forEach((el,i)=>el.textContent=lineLabel(line[i]))
  }
  $('inqFeedback').textContent='';$('inqCount').textContent=tally(k,s);if(kind==='time')Q.syncPapers();
  persist();return true
 }})
})();
