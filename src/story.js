'use strict';
// 值班内线与校对逻辑。线索按材料而非章节收集，展示与发稿分开。
function hasRead(id){return S.visited.includes(id)}
function evidencePath(){
 return !!(S.clues.past||hasRead('quote')||hasRead('old')||hasRead('offline')||S.tasks.impr?.done||
  S.clips.some(c=>c.image===1&&['old','imprLight','quote','offline'].includes(c.id)))
}
function oldTitle(){return S.clues.sub||S.clues.print}
function positionOK(){return S.clues.l62||S.clues.camera}
function canRelay(){return Q.parcelComplete()}
function canSend(){return !!Q.mayRewind?.(S)}
Q.tapeMissing=()=>{
 const c=S.clues;
 const part=(target,label,note)=>({target,label,note});
 if(!c.consent)return received('request')||received('return')?
  part('mailbox','去看信','还要核对来信允许听到哪里。'):
  part(hasRead('seek')?'relay':'seek',hasRead('seek')?'查站方代转':'看失物版原楼','后段要有本人回信。');
 if(!positionOK())return part('l62','看五寸印样','还要对清后窗是哪一台。');
 if(!c.catalog)return part('register','翻 3 号柜','还要查到原盒的交接号。');
 if(!c.terms)return part('terms','翻封套背面','还要核对小半卷留下的委托书。');
 if(!c.sync)return part('deck','对船钟','两卷的钟声还没对齐。');
 return null
};
Q.clippingKnown=()=>QCWorld.photoReturned()||hasRead('copies')||hasRead('source')||hasRead('reprint');
Q.hasPostNumber=()=>!!(S.clues.postNo||hasRead('seek')||oldTitle()||S.clues.proof);
Q.knowsDoor=()=>!S.guest&&!!(S.river?.flags.sawDoor||hasRead('missing'));
Q.seekCorrection=()=>{
 const c=S.clues;
 if(S.guest?!pressCorrected():!(c.proof||oldTitle()&&S.story.sawFullTitle))return '';
 const origin=S.guest?a('correction','勘误 ↗'):c.sub?a('sub','订阅信 ↗'):c.print?a('print','节目单背页 ↗'):'此前已核，出处未留存';
 const last=Q.endingReply('seek');
 const update=last?a('seek',(last.renew?'2024 续挂':'已结帖')+' · '+last.floor+' 楼 ↗'):'';
 return `<div class="archive-correction"><span>2023 校记</span>　原题「${Q.highlight('找拍黄雨衣的姑娘',activeHit)}」　${origin}　${update}</div>`
};
Q.seekMark=()=>{
 const specific=!S.guest&&(S.story.sawTransfer||Q.titleTimelineDone?.());
 const caption=specific?'2017 迁站借题':!S.guest&&oldTitle()?'题名有异':'迁站旧档';
 return a('migrate-3',caption,'archive-mark')
};
const correctionReady=()=>S.clues.path&&S.story.caption&&S.clues.fold&&S.clues.cite&&S.clues.proof&&S.clues.consent;
// 值班信按收件时间倒排。只看交图前已经到过的信，后来翻页不会让旧信改口。
const latePicture=()=>{
 const position=S.mail.indexOf('image');
 return position>=0&&['request','return','checked','slice'].some(id=>S.mail.indexOf(id)>position)
};
const proofCall='刚有人打电话来，说从专题翻到了旧楼，问我今年在哪儿能见着她。我没答。';
const letters={
 hello:['老贺','今晚交接 · 北栈旧图栏','今晚替向晚核对停航那天的照片。我的帖子在摄影版，原图挂在小港。',[['photo','摄影版 · 北栈，最后一班']]],
 get image(){
  const late=latePicture();
  const draft='照片下那行字，是早班照着旧网摘写的。那年的回条没夹进剪报袋。';
  if(S.river?.flags?.copiesAtHandover)return ['向晚','旧照和剪报一起收到了',
   '你把剪报夹在一块儿，我才看清，厚厚一叠都从同一张晚报上来。转到快讯，连“疑似”都丢了。\n\n我把旧照换回去了。底下那行字，麻烦你再看一眼。',
   [['topic','核对旧照下的图说'],['ledger','回看交给向晚的旧照']]];
  return ['向晚',late?'旧照收到了，图说还得核':'旧照下的半张剪报',
   late?'旧照我换回去了。'+draft+'\n\n你查过的材料都留着，咱们只把稿上没核准的地方过一遍。':
    S.river?.flags?.numberAtHandover?draft+'\n\n剪报上那半句话，和你查到的 3716 对上了。那“失踪”两个字，是从哪儿来的？':
    draft+'这“失踪”两个字，原来的启事里有吗？\n\n订书钉打穿了楼号，只剩「失物版 37□□」「北栈，十六号傍晚……」。',
   [['topic','看送审图说'],['ledger','回看交给向晚的旧照']]]
 },
 draft:['向晚','给你看一张七格校样','那一栏我先照你的批注收好了。\n\n图注是隔壁桌添的。可标题，是我挤掉了一个字。那晚只剩七格，今天我把铅笔稿从印厂取回来了。你看看，跟当年的原件差在哪儿？',[['proof','附件 · 七格校样'],['copies','读者的剪报桌']]],
 checked:['向晚','你贴回来的那个字','版样收到了。老排字工只看了一眼，就从铅字架最下面摸出一枚「拍」。\n\n我把它借来压在今天的版样上。'+proofCall,[['correction','看游客版试样']]],
 get request(){return ['重楼','已经转到原楼主信箱',Q.parcelReceipt(),[['topic','回报社 ↗']]]},
 get return(){return ['二两冰','是我，抱凳子的那个',Q.replyBody(),[]]},
 slice:['值班员小汪','剪辑单已装进信封','七秒整。信封上只贴版务编号。原带已经放回三号柜了。',[['deck','回听七秒']]],
 cs:['重楼','失物版 3716 有新回复','站方那份回执我收到了。\n\n刚才替 3716 换图标，我把鼠标在那把小锁上搁了好一会儿。值班这么多年，头一回给它上锁。结帖的话是她自己写的。',[['seek','看她在 22:21 留的那一行'],['correction','回校对席看回执']]],
 xs:['二两冰','仅你可见','收到了。\n\n我一直记得我没理她。原来我应了。',[['correction','回校对席看回执']]],
 ch:['向晚','寄给一年后的你','去年贴在报亭的勘误，背后还粘着一小块玻璃胶。三块五舍不得揭，连旧玻璃一块儿搬过去了。\n\n刚才旧楼又跳上来。我认得那个时间。两个字，还是两个字。',[['seek','看 2024 年的续挂'],['copies','翻回 2023 年的剪报窗']]],
 xh:['老贺','又有人问起一张旧页面','昨晚撤了专题。今天早上七点四十二，桃核往茶馆贴了张报错图。才沏一杯茶，楼里又在猜了。\n\n有人来问我要旧地址。我把那年的迁站公告给他看了。',[['rumor','去茶馆看桃核的帖子'],['correction','回校对席看回执']]]
};
// 新信按实际抵达的游戏时间盖戳。老备份没有分钟记录时只标原有次序。
const fixedTimes={
 hello:'2023-08-17 18:42',cs:'2023-08-17 22:24',xs:'2023-08-17 22:26',
 ch:'2024-08-16 20:31',xh:'2023-08-18 08:03',
 dawncs:'2023-08-18 07:52',dawnxs:'2023-08-18 08:10',
 dawnch:'2024-08-16 20:41',dawnxh:'2023-08-18 08:43'
};
function gameTime(){
 const time=1122+Math.min(214,S.night*6+S.visited.length);
 return String(Math.floor(time/60)).padStart(2,'0')+':'+String(time%60).padStart(2,'0')
}
function stampMail(id){
 // 按投递时的经历写信。信送到以后才收到的借条，不改动旧信。
 if(id==='checked'&&S.river?.flags?.lentType)S.river.flags.lentBeforeCall=true;
 if(!owns(fixedTimes,id))(S.tasks.incoming??={})[id]='2023-08-17 '+gameTime()
}
function letterTime(id){
 const at=fixedTimes[id]||S.tasks.incoming?.[id];
 if(!at)return '旧信 · 第 '+(S.mail.length-S.mail.indexOf(id))+' 封';
 return `<time class="sent" datetime="${at.replace(' ','T')}">${at}</time>`
}
function nextUnread(){
 // 交班后优先拆本次回执和后续来信。值班时仍按来信的先后读。
 if(S.ending)for(const id of [S.ending,'dawn'+S.ending])if(received(id)&&!S.read.includes(id))return id;
 for(let i=S.mail.length-1;i>=0;i--)if(!S.read.includes(S.mail[i]))return S.mail[i];
 return ''
}
function envelopeInfo(id){
 return esc(letters[id][0])+' · '+letterTime(id)+' · '+(S.read.includes(id)?'已读':'新信')
}
function loosePage(id){
 if(id==='image'){
  const w=window.QCWorld;
  const corner=S.river?.flags?.copiesAtHandover?a('copies','翻回夹好的剪报 ↗'):latePicture()?a('copies','三块五的剪报桌 ↗'):
   Q.hasPostNumber()?a('seek','拿半张剪报对一对 3716 原话 ↗'):
   w.numberTorn()?w.button('torn','翻旧照下的剪报','primary'):a('show','逆光社 · 散场代读 ↗');
  const meet=w.modern()?w.button('walk:editor','去编辑室问向晚 ↗','jump'):'';
  return `<div class="choices">${corner}${meet}</div>`
 }
 if(id!=='return')return '';
 const c=S.clues,found=S.clips.find(item=>item.id==='guest-blue');
 const quotation=found?esc(found.quote.slice(0,120)):'那天收摊我一直没关机。';
 const need=Q.tapeMissing();
 const next=canSend()?correctionReady()?a('release','看最后一版'):a('topic','回报社核稿'):
  need&&c.catalog?a(need.target,need.label):a('deck',need?'看放映的十秒':'回到成片断点');
 return `<aside class="archive-note"><div>${found?'我的摘录':'重楼夹的留言'} · 小半卷　2009.08.16</div>
  <p>${quotation}</p><div class="choices">${next}${a('guest-blue','后排留言')}${a('retire','话筒交接簿')}</div>
  <details class="mail-archive"><summary>重楼的便条 · ${S.story.returnNote?'2009 年那封退信':'后来联系上了吗？'}</summary>
  <p>九号窗那年只递来一个地址。留言本一改版，旧页只剩封面。没了署名和原话，我没敢往楼主信箱里转，只好退回去。</p>
  <p>今晚你对上了会员号，也核过原题和印样出处，我才敢替你递信。后来两人有没有私下联系，我这里没记载。</p>
  <div class="choices">${a('guest-lost','看九号窗的退信留言')}</div></details></aside>`
}
document.addEventListener('toggle',e=>{
 const details=e.target;
 if(!details.isConnected||!details.open||!details.matches('details.mail-archive')||S.guest||practice||!S.clues.consent)return;
 S.story.returnNote=true;persist()
},true);
function mailRow(id){
 return `<button data-act="mail" data-val="${id}">${icon('mail')}<span><b>${S.read.includes(id)?'':'● ' }${esc(letters[id][1])}</b><small>${envelopeInfo(id)}</small></span></button>`
}
function inbox(){
 const list=S.mail.filter(k=>owns(letters,k)).map(mailRow).join('');
 return Q.doorBox?Q.doorBox(list):`<section class="local"><h1>值班信箱</h1><div class="shelf">${list}</div></section>`;
}
function openMail(id){
 if(!id&&Q.doorOpen?.())return;
 if(!id)id=nextUnread()||S.mail[0];
 if(S.guest||!owns(letters,id)||!received(id))return;
 const [from,title,original,items]=letters[id];
 const text=id==='checked'&&S.river?.flags?.lentBeforeCall?
  '版样收到了。你借我的那枚「拍」，还压在大样右下角。借条先替我收着，交班我自己去还。\n\n'+proofCall:original;
 let paths=id==='hello'&&!S.shot&&here().id!=='camera'?[...items,['camera','回到长椅 · 昨天的投稿']]:items;
 if(id==='return'){paths=[];S.story.lastDesk='private'}
 if(id==='checked'&&!S.ending){
  const next=Q.tapeMissing();
  if(!S.clues.consent)paths=[...items,received('request')?['mailbox','查看站方回执']:['relay','去找能递信的人']];
  else if(!canSend())paths=[...items,next?[next.target,next.label]:['deck','回到成片断点']]
 }
 if(id==='slice')paths=[...items,...(!S.clues.terms?[['terms','核对旧剪辑授权']]:
  !correctionReady()?[['topic','回报社看待校图说']]:[])];
 if(!S.read.includes(id))S.read.push(id);
 if(id==='return')flag('consent');
 if(id===S.ending)Q.refreshDawn?.();
 // 信件盖在列表上时也更新底下的行。保留原按钮，关信后焦点和滚动位置仍然有效。
 if(here().id==='mailbox'){
  const shelf=paper.querySelector('.shelf');
  if(shelf){
   const top=paper.scrollTop;
   for(const k of S.mail){
    let button=shelf.querySelector('[data-act=mail][data-val="'+k+'"]');
    if(!button){
     shelf.insertAdjacentHTML('afterbegin',mailRow(k));
     button=shelf.firstElementChild;
     icons()
    }
    if(S.read.includes(k)){
     button.querySelector('b').textContent=letters[k][1];
     button.querySelector('small').innerHTML=envelopeInfo(k)
    }
   }
   paper.scrollTop=top
  }
  const counter=paper.querySelector('[data-act=postBox][data-val="0"]');
  const pending=S.mail.filter(k=>!S.read.includes(k)).length;
  if(counter)counter.textContent='值班信'+(pending?' ('+pending+')':'')
 }
 modal('值班信箱　/　'+from,`<div class="mail-story"><small>${letterTime(id)}</small><h2>${esc(title)}</h2>${id==='return'&&window.QCWorld?.responseLetter?QCWorld.responseLetter(text):`<p style="white-space:pre-line">${esc(text)}</p>`}
 ${['checked','slice','draft'].includes(id)?window.QCWorld?.pressDoor?.()||'':''}${id==='image'?loosePage(id)+links(paths):links(paths)+loosePage(id)}</div>${plug('letter',id)}<div class="splitfoot">${a('mailbox','全部来信') }${id==='request'?b('nextMail','读下一封信','','primary'):nextUnread()?b('letter',id.startsWith('dawn')||S.mail.indexOf(id)<S.mail.indexOf(nextUnread())?'补读较早的信':'下一封未读信'):b('close','收好')}</div>`);
 badge();persist();
}
function verdict(key,question){
 return `<div class="verdict"><b>${question}</b><div class="choices">${['支持','推翻','证据还不够'].map((t,i)=>b(key,t,i)).join('')}</div></div>`
}
function headerCaption(){
 return Q.captionDesk()
}
function proofDesk(){
 if(S.ending&&!S.clues.proof)return '<section class="rvType"><p>这份旧档没有留下核印过程。</p>'+a('source','看 B4 原刊 ↗')+a('correction','回校对席看回执 ↗')+'</section>';
 return QCWorld.typestick()
}
function relayMaterials(){return Q.parcelMaterials()}
function relayDesk(){return Q.parcelDesk()}
function clippingProgress(){
 const items=[['reprint','网摘链接'],['source','纸本引文号']];
 const count=items.filter(([id])=>hasRead(id)).length;
 return `<div class="paper-progress"><b>核对进度　${count} / 2</b><small>↓ 看本楼摘抄，↗ 查站外稿源。只记网摘和原刊。</small>${items.map(([id,title])=>
  `<span>${title} · ${hasRead(id)?'✓ 已查':'待查'}</span>`).join('')}</div>`
}
function storyBlock(r,n){
 const c=S.clues,s=S.story;
 if(S.guest&&['offline','release','relay','terms','deck','register','blue','proof','ledger','print','claim-1','errata'].includes(r.id))return '';
 switch(r.id){
 case 'old':case 'now':case 'offline':{
  const old=r.id!=='now';
  const image=old?'old':'now';
  const check=!old&&!evidencePath()?a('quote','看 7 楼的小图　↗'):b('compare','叠图对照');
  const imageKey=`<button type="button" data-act="zoom" data-val="${image}" title="查看原尺寸">${pic(old)}<span class="loupe">放大</span></button>`;
  const tools=S.guest?'':`<div class="rack">${check}${b('wall','设为壁纸',image,'jump')}</div>`;
  return `<div class="media ticketMedia">${imageKey}${tools}</div>`;
 }
 case 'photo':return `<div class="media"><button data-act="zoom" data-val="now">${pic()}</button></div>`;
 case 'ledger':
  return `<div class="ledger-check ticketBook">${QCWorld.ledgerImages()}${QCWorld.ledgerQuestion()}</div>`;
 case 'show':return S.guest?'':'<small class="map-caption">俯视示意图　·　扇形标出拍摄方向。长椅和渡船能一起入镜吗？</small>';
 case 'seek':return `<div class="rack archive-voice">${b('only',here().only?'显示全部回复':'只看楼主','','primary')}${a('missing','二两冰的小屋')}</div>
  ${!S.guest&&!S.ending&&Q.clippingKnown()?`<div class="archive-compare">${here().lays?
   `<del>失踪</del><span>这张启事里没有这个词。</span>${a('source','看晚报原刊')}`:
   b('layWord','拿剪报上的“失踪”来对照','','jump')} </div>`:''}`;
 case 'rules':return links([['seek',Q.hasPostNumber()?'回 3716 翻楼':'北栈的失物启事'],['topic','看晚报怎么写的']]);
 case 'migrate':return links([['claim','查摄影版取片单'],['errata','找晚报回条']]);
 case 'source':return `<div class="pressSlip proof-source">${Q.archivedPress(r.id)?'':'<p>图注　北浅候船室外，身穿黄雨衣的姑娘疑似失踪。</p>'}
  <small>值班编辑　／　引文 B4-0816-07</small>
  <div class="choices">${a('seek','按引文回失物版 3716 ↗')}${a('reprint','08:25 港口快讯 ↗')}${a('copies','读者剪报桌 ↗')}${Q.editionTrail()}</div></div>`;
 case 'reprint':return `<div class="pressSlip proof-source">摘编自 ${a('source','栖川晚报 · B4-0816-07 ↗')}
  <div class="choices">${a('copies','带回剪报桌 ↗')}${a('seek','按三块五抄的楼号找原帖 ↗')}${Q.editionTrail()}</div></div>`;
 case 'copies':return S.guest?links([['reprint','港口快讯'],['source','晚报原刊']]):Q.clippingDesk();
 case 'topic':return S.guest||S.ending?visitorNotice():headerCaption();
 case 'proof':return proofDesk();
 case 'sub':case 'print':return Q.originalSlip(r.id);
 case 'claim-1':case 'errata':{
  const door=!Q.knowsDoor()&&!S.guest&&!S.ending&&!S.clues.consent&&!received('request')&&!practice;
  return `<div class="rack">${door?a('missing','去她的小屋留言 ↗'):b('member','查签名链',r.id)}${a('relay','请站方代转')}</div>`
 }
 case 'register':return registerDesk();
 case 'relay':return relayDesk();
 case 'terms':return QCWorld.tapeMandate();
 case 'release':return releaseDesk();
 case 'cabbage':return S.guest?'':`<div class="splitfoot">${b('adopt',S.pet?'让小蟹带路':'领回我的桌面','','primary')}</div>`;
 case 'relayPic':return S.guest?'':crabDrawing();
 }
 return ''
}
// 封版后的楼层属于本次交班。换路线后用当前分支重取，旧楼的十五张回执不变。
Q.issueDay='2023-08-18';
Q.endingReply=page=>{
 const branch=S.ending;
 if(branch!=='cs'&&branch!=='ch')return;
 const solved=branch==='cs',seek=page==='seek';
 if(!seek&&(page!=='copies'||solved))return;
 const p=P[page],id=page+'-end',renew=seek&&!solved;
 const row=seek?{
   author:p.author,at:solved?'2023-08-17 22:21':'2024-08-16 20:16',
   text:solved?'找着了。谢谢大家。':'还找。',label:solved?'已结帖':'续挂',
   tags:'失物版 3716 北栈 黄雨衣 '+(solved?'已结帖 结帖':'续挂')
 }:{
   author:'三块五',at:Q.issueDay,label:'剪报窗',
   text:'我爸拿尺子压着那份旧报，叫我把勘误贴到最外面。底下给他留了一份，也改好了。',tags:'剪报窗'
 };
 return {...row,id,page,site:p.site,visibility:'public',root:renew?'renew':id,renew,
   endReply:branch,floor:p.rows.filter(pageAllowed).length+2};
};
function afterThread(p){
 const r=Q.endingReply(p.id);
 if(r){
  const seek=p.id==='seek',located=here().anchor===r.id||seek&&here().lastReply;
  return `<article id="r-${r.id}" data-record="${r.id}" class="reply${seek?' seek-receipt':''}${located?' located':''}">
   <div class="by">${seek?a('missing',r.author):esc(r.author)}<span>${r.floor} 楼</span>
    <time>${Q.highlight(r.at,activeHit)}</time>　${Q.highlight(r.label,activeHit)}</div>
   <p class="quote-text">${Q.highlight(r.text,activeHit)}</p>${seek?'':a('correction','读当日勘误 ↗')}
    ${r.renew&&Q.canReviewThanks()?b('edPastThanks','校对席 · 翻去年那张附言','','tool'):''}</article>`
 }
 if(p.id==='forum'&&S.ending==='xh')return a('rumor','新帖 · 又有人来问失效的门牌');
 return ''
}
function registerDesk(){
 const f=QCWorld.flags(),v=here(),c=S.clues;
 const category=v.cat||(c.catalog||hasRead('blue')?'noise':f.cabinet);
 const cases=[['paper','报刊剪存'],['docks','船务值班'],['noise','室内杂声']];
 const target=category==='docks'?a('retire','话筒两把 · 2008 交接簿 ↗'):
   category==='paper'?a('offline','图栏剪存 · 八月十六日 ↗'):
   category==='noise'?a('blue',c.catalog?'蓝单 26 · 乙后窗　✓ 已核 ↗':'蓝单 26 · 冲印店的纸袋 ↗','primary'):
   '<span>纸袋上的旧分类还在。</span>';
 return `<section class="rvTapeArchive">
   <div class="rvTapeCabinet">${cases.map(([k,t],i)=>b('category',`${i+1}　${t}`,k,'tool','aria-pressed="'+(k===category)+'"')).join('')}</div>
   <div class="rvTapeShelf" role="status">${target}${c.catalog?a('deck',c.sync?'回到校时台 ↗':'去电台校钟 ↗'):''}</div>
   ${QCWorld.tapeHistory()}</section>`;
}
function visitorNotice(stamped=false,heading=false,trial=''){
 const [title,text,issue]=Q.publicEdition(stamped,trial);
 const tag=heading?'h1':'h2';
 const correction=(stamped?(trial||S.story.public):S.ending[0])==='c';
 const show=!stamped&&correction&&here().hits?.length?s=>Q.highlight(s,activeHit):esc;
 const date=correction?`<br>${show('勘误刊出')}　<time datetime="${Q.issueDay}">${show(Q.issueDay.replaceAll('-','.'))}</time>`:'';
 return `<${tag}>${show(title)}</${tag}><p>${show(text)}</p><small class="ed-issue">${show(issue)}${date}</small>`
}
function visitorPage(){
 const e=S.ending,desk=!S.guest;
 const paths=e?({cs:a('seek','失物版 · 结帖 ↗'),xs:a('reprint','港口快讯 · 旧网摘 ↗'),ch:a('seek','2024 续挂 ↗')+a('copies','旧剪报窗 ↗'),xh:a('rumor','茶馆 · 新发问 ↗')})[e]:'';
 const doors=desk&&!e?(correctionReady()&&canSend()?a('release','回发稿台','primary'):'')+
  a('topic','回编辑室看图说')+(S.story.caption&&!S.clues.proof?a('proof','看七格校样'):''):'';
 const handover=desk&&e?plug('visit')+Q.editionVisit()+Q.editionReceipt():'';
 return frame('press',`<article class="lead ed-reader${handover?' ed-nightdesk':''}">
 ${e&&desk&&e!=='ch'?'<h1>'+endingNames[e]+'</h1>':''}
 ${handover}
 ${desk&&!e?`<section class="ed-sample-proof" aria-label="游客版试样">
   <div class="ed-pressmark"><b>栖川晚报</b><span>游客版试样</span></div>
   <div class="ed-column">${visitorNotice()}</div>
  </section>`:visitorNotice(false,desk&&e==='ch')}
 ${e?.startsWith('x')?Q.weatherColumn?.()||'':''}
 ${desk&&e?window.QCWorld?.revisit?.()||'':''}
 <div class="choices">${doors}
 ${desk?paths+(e&&S.read.includes(e)?b('mail','重读交班回执',e,'jump'):'')+b('guestSearch','以游客身份搜「北栈 黄雨衣」','','jump'):e?.startsWith('c')?a('source','查看原刊和更正日期 ↗'):a('press','回晚报首页 ↗')}
 </div></article>`)
}
function searchConsequences(q,v={}){
 if(!S.ending||!/(?:[黄黃].*雨|北[栈棧]|[勘更]误|匿名更正|B4-0816-07|3716)/i.test(q)||v.author||v.year||v.site&&!['press','forum'].includes(v.site))return '';
 const id=S.ending;
 const press=v.site==='forum'?'':id[0]==='c'?a('correction','勘误 · 北栈旧闻 ↗'):'专题已撤下。'+a('reprint','港口快讯 · 旧网摘 ↗');
 const forum=v.site==='press'?'':({cs:a('seek','失物版 · 原帖已结 ↗'),ch:a('seek','失物版 · 2024 年续挂 ↗'),xh:a('rumor','茶馆 · 404 是怎么回事？ ↗')})[id]||'';
 return press||forum?`<div class="found public-receipt">${press} ${forum}</div>`:''
}
function releaseDesk(){
 if(S.guest||practice)return '';
 if(S.ending)return `<h2>${endingNames[S.ending]}</h2><div class="choices">${a('correction','回校对席看回执 ↗')}${received(S.ending)?b('mail','查看交班回执',S.ending):''}${before?b('before','回到封版前'):''}</div>`;
 return correctionReady()&&canSend()?Q.editionDesk():Q.editionMissing()
}
function preview(){
 const s=S.story;
 if(S.ending||S.guest||practice||here().id!=='release')return;
 if(!s.public||!s.envelope)return reject('choices','网页和信封各选一种处理方式。');
 if(!correctionReady()||!canSend())return reject('seal','先确认片段边界、授权与身份，再决定是否寄出。');
 checkpoint();
 modal('发稿预览　/　校对席',Q.editionPreview(),'edition-preview')
}
function seal(){
 const s=S.story,k=s.public+s.envelope;
 if(S.guest||practice||S.ending||here().id!=='release'||!before||!owns(endingNames,k)||!canSend()||!correctionReady())return;
 if(!dlg.open||ins.querySelector('.ed-preview')?.dataset.draft!==k||before.story.public!==s.public||before.story.envelope!==s.envelope)return;
 S.ending=k;deliver(k);S.guest=false;S.lastFloor=null;rememberEndings();
 if(Q.morningSky())wallpaper();
 go('correction');Q.audio?.ending?.();window.QCWorld?.curtain?.();
}
Q.modules.push({allowed(r){return r.page!=='rumor'||S.ending==='xh'}});
Q.page('rumor','forum','有人记得北栈旧闻那一页吗','桃核','2023-08-18 07:42','昨天搜黄雨衣还有个专题。今早点进去，只剩 404。你们呢？图我裁窄了点。',{tags:'茶馆 桃核 报错图 404 此人不存在 红桃七 07:36',links:[['reprint','旧快讯还在'],['migrate','旧站早年的公告']]});
Q.reply('rumor','折耳朵','2023-08-18 07:55','上回我那儿也跳出过这行字。后来换个地址进去，连旧相册都在。别靠它认人。');

function member(id){QCWorld.showMember(id)}
function matchNumbers(id){QCWorld.checkSignature(undefined,id)}
function storyAction(key,v,el){
 const c=S.clues,s=S.story;
 switch(key){
 case 'letter':openMail(dlg.open?nextUnread():'');break;
 case 'mail':openMail(v);break;
 case 'nextMail':
  if(S.guest||practice||!received('request'))return;
  deliver('return');openMail('return');if(here().id==='relay')refresh();break;
 case 'hint':hint();break;
 case 'notebook':showNotebook();break;
 case 'dutyAction':dutyAction(v);break;
 case 'path':
  QCWorld.answerTicket(v);break;
 case 'layWord':
  if(here().id==='seek'&&Q.clippingKnown()&&!S.guest&&!practice&&!S.ending){
   here().lays=true;refresh();paper.querySelector('.archive-compare [data-go=source]')?.focus()
  }
  break;
 case 'only':here().only=!here().only;if(!S.guest&&here().only)flag('only');refresh();break;
 case 'unfold':here().all=true;if(Q.compactReading())here().qrFull=true;refresh();break;
 case 'typo':case 'ringSource':case 'fold':
  if(S.guest||Q.practicing?.()||here().id!=='copies')return;
  if(c.fold){here().all=false;here().qrFull=false;here().anchor='';refresh();break}
  Q.sortClippings(key,v);break;
 case 'holdDraft':
  if(S.guest||Q.practicing?.()||S.ending||s.caption||here().id!=='topic')return;
  s.heldDraft=true;refresh();notify('稿子已压在编辑桌上，先不刊登。');break;
 case 'absence':
  if(S.guest||Q.practicing?.()||S.ending||s.caption||here().id!=='topic'||v!=='2')return;
  if(!Q.publicProofReady())return;
  flag('cite');refresh();focusChoice(paper.querySelector('[data-act=strike]'));break;
 case 'caption':{
  if(S.guest||Q.practicing?.()||here().id!=='topic'||!c.cite||!c.inked||S.ending||!['edit','wait'].includes(v))return;
  s.caption=v;delete s.heldDraft;
  const first=!received('draft')&&!received('checked');
  if(first)deliver(c.proof?'checked':'draft');
  go('correction');notify(!first?'报样已改好。':c.proof?'向晚把你核过的铅字压在了桌角。':'向晚寄来一张七格校样。');break
 }
 case 'revoke':
  if(S.guest||Q.practicing?.()||!s.caption||S.ending||here().id!=='topic')return;
  delete s.caption;s.heldDraft=true;refresh();break;
 case 'original':
  if(S.ending||S.guest||Q.practicing?.()||!['sub','print'].includes(v)||here().id!==v)return;
  Q.notePostSource(v);
  if(oldTitle())go('proof');else Q.openInquiry(v);break;
 case 'erase':QCWorld.liftLetter(v);break;
 case 'member':member(v);break;
 case 'match':case 'viewMatch':matchNumbers(v);break;
 case 'wrongAvatar':QCWorld.handlers.idCats();break;
 case 'relay':Q.sendParcel();break;
 case 'category':{
  if(S.guest||practice||here().id!=='register'||!['noise','paper','docks'].includes(v))return;
  here().cat=v;
  const f=QCWorld.flags();
  f.cabinet=v;
  if(v==='noise')f.readNoise=true;
  const shelf=paper.querySelector('.rvTapeArchive');
  if(shelf){
   const template=document.createElement('template');
   template.innerHTML=registerDesk();
   shelf.querySelector('.rvTapeShelf').innerHTML=template.content.querySelector('.rvTapeShelf').innerHTML;
   shelf.querySelector('.rvTapeHistory')?.remove();
   shelf.insertAdjacentHTML('beforeend',QCWorld.tapeHistory());
   for(const button of shelf.querySelectorAll('[data-act=category]'))button.setAttribute('aria-pressed',String(button.dataset.val===v));
  }
  setDutyNote();persist();break
 }
 case 'agree':QCWorld.confirmMandate(el);break;
 case 'denyPublic':return reject('deny','捐赠人没有同意公开原带。只可用十秒成片和船钟。');
 case 'public':case 'envelope':
  if(S.ending||S.guest||practice||dlg.open||here().id!=='release'||!(key==='public'?['c','x']:['s','h']).includes(v))return;
  if(!correctionReady()||!canSend())return;
  if(s[key]===v)delete s[key];else s[key]=v;
  Q.audio?.snip?.();Q.updateEdition();
  break;
 case 'clearDraft':
  if(S.ending||S.guest||practice||dlg.open||here().id!=='release')return;
  delete s.public;delete s.envelope;Q.updateEdition();break;
 case 'preview':preview();break;
 case 'seal':seal();break;
 case 'guestSearch':S.guest=true;if(['nws','sbt','pcd'].includes(S.wall))wallpaper();searchFor('北栈 黄雨衣');break;
 case 'exitGuest':exitVisitor(v);QCWorld.checkPreferences?.();break;
 case 'camera':case 'seek':case 'copies':case 'topic':case 'proof':case 'register':case 'deck':case 'terms':case 'release':go(key);break;
 case 'search':searchFor(v);break;
 default:return false;
 }
 return true
}
