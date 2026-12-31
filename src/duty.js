'use strict';
// 一份校样，一封私信。调查可以交错进行，始终从已经拿到的材料推导下一步。
function publicLead(){
 const c=S.clues;
 if(!c.path){
  if(evidencePath()||S.tasks.impr?.done)return c.pair||c.compared?'paired':'same';
  if(hasRead('ledger')&&!['camera','photo'].includes(here().id))return 'past';
  return hasRead('photo')||S.shot&&!S.river?.flags.webMessage&&!S.river?.flags.webReceipt?'photo':'camera'
 }
 if(!QCWorld.photoReturned())return 'deliverPhoto';
 if(!hasRead('seek'))return 'find';
 if(oldTitle()&&!c.proof&&['sub','print','proof'].includes(here().id))return 'proof';
 if(!c.fold)return 'spread';
 if(!c.cite)return 'assess';
 if(!S.story.caption)return 'caption';
 if(!c.proof)return 'proof';
 return ''
}
function personalLead(){
 const c=S.clues;
 if(!c.consent){
  if(received('return')||received('request'))return 'waiting';
  if(!hasRead('seek'))return hasRead('relay')?'relay':'';
  if(!hasRead('relay')&&!c.number&&!S.river?.flags.renewed&&(!c.only||!hasRead('missing')))return 'renew';
  return 'relay'
 }
 if(!c.catalog||!positionOK())return 'catalog';
 if(!c.terms&&!(here().id==='deck'&&!c.sync))return 'terms';
 if(!c.sync)return 'sync';
 if(!canSend())return 'cut';
 return ''
}
const personalPages=new Set(['relay','claim','l62','migrate','rules','register','deck','blue','terms','retire','guest','missing']);
const pressPages=new Set(['ledger','old','now','offline','photo','quote','topic','copies','source','reprint','proof','correction']);
// 正循着 3716 五楼的引文找白菜帮时，回看已交过的照片不算换回报社。
function lookingBack(v){
 if(!['photo','quote'].includes(v.id)||!QCWorld.photoReturned()||hasRead('copies')||S.clues.fold)return false;
 const {stack,at}=tab();
 for(let i=at-1;i>=0;i--){
  const page=stack[i].id;
  if(page==='seek')return true;
  if(!['photo','quote'].includes(page))return false
 }
 return false
}
function stage(){
 if(S.ending)return 'end';
 const news=publicLead(),mail=personalLead(),id=here().id;
 if(!mail||!news)return news||mail||'finish';
 if(mail==='renew'&&(id==='seek'||lookingBack(here())))return mail;
 if(personalPages.has(id)||id==='mailbox'&&(mail==='waiting'||S.clues.consent))return mail;
 if(pressPages.has(id))return news;
 if(['print','sub','show'].includes(id)&&!hasRead('seek'))return news;
 if(['rules','seek','errata','sub','print'].includes(id)&&hasRead('relay')&&!S.clues.consent)return mail;
 return S.story.lastDesk==='private'?mail:news
}
Q.deskVisit=v=>{
 if(S.guest||practice||S.ending)return;
 if(pressPages.has(v.id)&&!lookingBack(v))S.story.lastDesk='press';
 if(personalPages.has(v.id)||v.id==='seek'&&!S.clues.only||v.id==='mailbox'&&received('request'))S.story.lastDesk='private';
 if(v.id==='seek'){
  // 版主按地点回查，存根只夹在这一次打开的原楼，不冒充亲自看过节目单。
  if(!v.anchor&&!S.clues.postNo&&!oldTitle()&&tab().stack[tab().at-1]?.id==='relay')v.fromParcel=true;
   if(v.only&&!S.clues.only)flag('only');
  flag('postNo')
 }
};
// 正常便签只写当前的一个疑问，主动请求时才逐层给方向、方法和原页。
const dutySteps={
 camera:['今晚替晚报核对一张<span class="underline">北栈旧照</span>。先看看昨天，你拍了什么？','回到长椅','camera','桌上有一份昨天的投稿。','点照片可以换边，红票的位置由你选。','在长椅下方选左端或右端，按快门。记住票放在哪边。','camera'],
 photo:['替向晚核对停航当天的照片。','看七楼的留底','quote','老贺说这张照片是什么时候的？','楼下有人存过当时的小图。','摄影版第七楼的附件里有一张留底。','quote'],
 past:['交接簿上有两次记录。谁留着<span class="underline">当年的照片</span>？','翻晚报旧图','offline','交接日期有了。还要知道最早放在这个地址的是什么。','摄影版的七楼和晚报都有留底，挑一份就够。','打开晚报的旧图袋，叠图对照，再去看交接簿。','offline'],
 same:['两张图拍在同一个地方。<span class="underline">图片地址</span>也相同吗？','叠图对照','@compare','看看两张照片各是哪年拍的。','叠图窗口里有原图的地址，留意它写了几次。','从 7 楼打开叠图，记下图片出处，再找有日期的图栏记录。','quote'],
 paired:['两张照片共用<span class="underline">一个图址</span>。谁在什么时候动过它？','查图栏交接簿','ledger','楼上的发帖时间和图片入栏的时间是两回事。','小港图床的值班员记下了每次入栏的时间。','打开交接簿，对照旧条目和这次来稿，在图下作判断。','ledger'],
 deliverPhoto:['两张图都找到了。哪张是停航当天的？','选一张交给向晚','ledger','对一对照片的年份。','向晚只拿它和旧稿对照。','在交接簿选停航那年的照片，交给向晚。','ledger'],
 find:['剪报写“失踪”，原话怎么说？','看送审图说','topic','印刷纸上还看得出半个楼号。','逆光社在散场时念过一则启事。','打开节目单，顺着票根回到失物版原楼。','show'],
 renew:['其他人说了这么多，楼主呢？','回 3716 找楼主的回话','seek','先把围观的人筛掉。','原帖可以只留一个人的发言。','在原楼点「只看楼主」，留意最后一次发言的日期。','seek'],
 spread:['几张剪报写的是同一件事。几家记者<span class="underline">亲自问过</span>？','翻剪报','copies','有一处错字跟着几张剪报走。','光凭错字还不够。找网摘的稿源链接和纸本的引文号。','从港口快讯查上游原文，回剪报桌核对出处。','copies'],
 assess:['十份剪报已经合拢。凭它们，<span class="underline">图注</span>里那句话站得住吗？','核对专题图注','topic','找到同一个源头，不等于知道事情的全貌。','把原楼的用词和当年那篇报道对一对。','在北栈专题判断这些转载本身能证明什么。','topic'],
 caption:['图注里还有<span class="underline">两个字</span>，有出处吗？','处理待刊图注','topic','到过北栈，能不能推出这是最后一面？','现在轮到你处理这张照片的说明了。','回专题改写图注，也可以先缓刊。','topic'],
 proof:['七格装不下原题。少掉的是哪个字？','看七格校样','proof','印刷前，哪个字占了第八个格子？','订阅信和节目单背面有当时的原件。','把原件与原楼对上，试印两版，看看镜头落在哪一侧。','proof'],
 relay:['旧主页打不开，楼主还能<span class="underline">收到信</span>吗？','查站方代转','relay','头像、名字都能换。旧站搬家后还保留了什么？','核对原帖与认领回帖或读者回条的署名。','代转单列出了随信材料。打开还没打勾的那一行。','relay'],
 waiting:['信已交给版主。看看<span class="underline">代转回执</span>后面还有什么。','读代转回执','@request','答案不在旧主页。','版主寄回了代转回执。','到代转页读回执，再读下一封信。','relay'],
 catalog:['放映厅里早就黑了。<span class="underline">后窗</span>那卷呢？','查馆藏目录','register','冲印店的带子可能分错了类。','从社团留言查蓝色复写联，或翻室内杂声。','去资料室查交接号，再看乙机机位或印样背签。','register'],
 sync:['两台机器一起听见了<span class="underline">船钟</span>。开机相差多久？','去校时台','deck','两台机器不是同时开的。','先找出两下紧挨着的船钟。','在两轨各标第一声，用两个时间之差移动乙卷，再核对第二声。','deck'],
 cut:['成片放完了。<span class="underline">磁带还在走。</span>','回校时台','deck','拖过甲片的终点，留意乙卷的字幕。','先别急着收尾。听听最后一句后面还有什么。','在乙卷标起点和终点，试听、封存。别带进前后旁人的交谈。','deck'],
 terms:['翻过蓝单，小半卷准我们听到哪里？','翻封套背面','terms','两个人的允许都有范围。','公开成片和私人对话分开登记。','翻开封套背面的委托书，确认核听范围。','terms'],
 finish:['该交班了。分别决定<span class="underline">网页和信封</span>的去处。','去发稿台','release','网页读者和信件收件人不同。','两件事可以分别作决定。','在发稿台预览游客页面，再决定是否封口。','release'],
 end:['这一版已经发出。回来看看<span class="underline">谁回了信</span>。','看回信','@ending','同一件事在城里有几种说法。','游客看到的，和值班信箱里不同。','从回访页切换游客身份，再搜一次「北栈 黄雨衣」。','correction']
};
function taskNote(key){
 const [note,label,target,first,second,third,place]=dutySteps[key];
 const step={key,note,label,target,hints:[first,second,third],place};
 const adapt=fields=>Object.assign(step,fields);
 const c=S.clues;
 const sample=key==='deliverPhoto'&&QCWorld.deskSample();
 if(sample)adapt({
  note:'把你圈出'+sample+'的那张旧照交给向晚。',label:'把旧照交给向晚',
  hints:['旧照上有你留的那一格。','照片只供核对，不会刊登。','到交接簿，点旧照下的「交给向晚」。']
 });
 else if(key==='deliverPhoto'&&QCWorld.pickedPhoto())adapt({
  note:'向晚在等你选的那张旧照。',label:'把旧照交给向晚',
  hints:['你已选好停航那年的照片。','向晚只拿它和旧稿对照。','到交接簿，点旧照下的「交给向晚」。']
 });
 if(key==='photo'&&here().id!=='photo'&&!hasRead('quote'))
  adapt({label:'回摄影版看原帖',target:'photo'});
 if(key==='spread'&&c.proof&&Q.missingEdition()&&['proof','source','reprint'].includes(here().id)){
  const next=Q.missingEdition(),fromPaper=next==='reprint';
  adapt({note:fromPaper?'报上的话，快讯是怎么写的？':'七格题目底下，原刊还写了什么？',
   label:fromPaper?'对照港口快讯':'看晚报 B4 原刊',target:next,place:next})
 }else if(key==='spread'&&hasRead('copies')){
  if(!hasRead('reprint'))adapt({note:'这几份剪报从哪儿抄来？先找<span class="underline">快讯的稿源</span>。',label:'查港口快讯',target:'reprint',place:'reprint'});
  else if(!hasRead('source'))adapt({note:'快讯附了稿源。去核对<span class="underline">纸本引文号</span>。',label:'去看晚报原刊',target:'source',place:'source'});
  else adapt({note:'网摘链接和纸本引文号都找到了。哪些剪报<span class="underline">出自一稿</span>？',label:'回剪报桌',hints:['每一张都算一次采访吗？','先对照稿源链接和纸本引文号。','回到剪报桌，选出足以证明它们同源的依据。']})
 }
 if(key==='relay'){
  const s=Q.relayStep();
  const hints=Q.canSignHere?.()?['窗扣和机位已经对过了。','照相丁盖的是冲印章。','在代转单旁打开背签，选出掌机的人。']:s.action==='years'?QCWorld.renewQuestion().hints:
   s.target==='l62'&&Q.lensCheck?.().ready?['机位对过了。','把背签上的字和摄制记录对在一起。','翻印样背面，并排看印样，再把背签压在摄制记录上。']:
   s.target==='l62'?['背面的标记指向哪扇窗？','比对印样与摄制记录里不会移动的物件。',c.camera?'机位已核，看看窗扣。':'翻到背面，把印样和摄制记录并排，查两处固定物。']:
   s.target==='sub'||s.target==='print'?['信封上有主题号。','另一份原件夹在节目单背面。','核对首发信息与楼号；先写信可暂缓排题名沿革。']:
   ['名字可能会换，来信要递到原账号。',s.note,s.label+'，看看信封上还空着哪一栏。'];
  adapt({...s,place:s.target,hints});
 }
 if(key==='catalog'&&c.catalog)adapt({note:'哪个机位看得到后窗？',label:'把背签与摄制记录并排',target:'l62',place:'l62'});
 return Q.directTask(step)
}
function taskButton(step,cls='jump'){
 if(step.selector)return b('dutyAction',step.label,'@focus-'+step.key,cls);
 if(step.action==='member'&&Q.parcelButton)return Q.parcelButton(step,cls);
 if(step.action==='years')return b('dutyAction',step.label,'@years',cls);
 if(step.action==='match'||step.action==='mail')return b(step.action,step.label,step.value,cls);
 return step.target.startsWith('@')?b('dutyAction',step.label,step.target,cls):a(step.target,step.label,cls)
}
// 搜索里问“我该做什么”时读同一张值班便签，不提前点亮线索或消耗台灯的提示。
function dutyAnswer(){
 let title,detail,buttons;
 if(S.guest){
  title='正在用游客身份看栖川';
  detail='游客只能翻公开的网页。想接着核对旧照，先回校对席。';
  buttons=b('exitGuest','回校对席','','primary')
 }else if(Q.practicing?.()){
  title='正在临时重玩';
  detail='回到窗台就能接着原来的进度。这里的选择只在这次重玩里有效。';
  buttons=b('denExit','回到窗台','','primary')
 }else{
  const step=taskNote(stage()),post=step.key==='end'&&S.tasks.dawn===S.ending;
  title=post?'交班后的栖川':step.key==='end'?'交班回执':'任务本 · 下一步';
  detail=step.key==='camera'&&!S.shot?'你是栖川的旧站校对员。晚报编辑向晚请你核对北栈旧照。先回到昨天的长椅，任选一边放红票，按快门，记住票的位置。':step.note;
  buttons=taskButton(step,'primary')+(step.key==='photo'&&step.target==='quote'?a('photo','回看摄影版原帖'):'')+b('notebook',post?'交班后去哪儿':'翻任务本','','jump')+
   (post?a('atlas','逛街坊图'):b('hint','给一点提示','','jump'))
 }
 return `<section class="duty-answer" aria-label="值班问路"><strong>${title}</strong><p>${detail}</p><div class="choices">${buttons}</div></section>`
}
function dutyAction(key){
 if(key==='@memberPair'){shut();clickGeneral('match');return}
 if(key==='@return'){openMail('return');return}
 if(key?.startsWith('@focus-')&&owns(dutySteps,key.slice(7)))return Q.locateTask(key.slice(7));
 switch(key){
  case '@locate':Q.locateTask();break;
  case '@years':if(QCWorld.canOpenYears()){shut();QCWorld.act('years')}break;
  case '@nextDay':if(S.ending)clickGeneral('dawnRead');break;
  case '@edition':if(S.ending)clickGeneral('edOpen');break;
  case '@compare':compare();break;
  case '@rain':searchFor('黄雨衣');break;
  case '@hello':openMail('hello');break;
  case '@request':openMail('request');break;
  case '@ending':openMail(S.ending);break;
  case '@dawn':openMail('dawn'+S.ending);break
 }
}
function dutyStamp(){
 if(Q.playerDay()==='2023-08-17')return '8 月 17 日　值班记';
 return S.ending==='ch'?'次年 8 月 16 日':'8 月 18 日　回访'
}
// 便签先留一个问题和玩家手上的材料。方向可以单独展开，不催促读信的人。
function deskPrompt(){
 const step=taskNote(stage()),key=step.key,c=S.clues;
 if(!S.story.questionsOnly||key==='end')return step;
 const note={
  find:step.note,
  renew:c.only?step.note:'楼主后来又说过什么？',
  spread:Q.pressProgress()||(hasRead('source')&&hasRead('reprint')?'两份报道用的词一样吗？':
   hasRead('copies')?'两家都去过现场吗？':'「失踪」这个说法是从哪儿传开的？'),
  assess:'能从原话里找到报纸上的说法吗？',
  caption:c.inked?'现场说明，今天就刊吗？':'照片到底能证明哪几句话？',
  sync:c.catalog?'两台机器，都听到了什么？':'钟声能把两段带子对上吗？',
  catalog:hasRead('blue')||c.catalog?step.note:'收摊以后，后窗的带子去了哪里？',
  cut:'她想听妈妈下班后怎么叫她。',
  finish:'给城里人看的，和寄给她的，是同一件事吗？'
 }[key]||step.note;
 return {key,chapter:step.chapter,note,label:'显示方向',act:'jobRoute'}
}
function branchButton(button,step){
 for(const k of ['act','go','val','w','memberCard'])delete button.dataset[k];
 if(step.act)button.dataset.act=step.act;
 else if(step.selector){button.dataset.act='dutyAction';button.dataset.val='@focus-'+step.key}
 else if(step.target.startsWith('@')){button.dataset.act='dutyAction';button.dataset.val=step.target}
 else button.dataset.go=step.target;
 if(step.action==='member'&&button.dataset.go)button.dataset.memberCard=step.value;
}
function setDutyNote(){
 const practice=Q.practicing?.();
 const view=S.guest?{note:S.guestReading?.length?'游客只读。回到校对席，会记下你读过的<span class="underline">公开材料</span>。判断还得自己做。':'访客只能看<span class="underline">公开的网页</span>。值班信箱还留在桌上。',label:'回校对席',act:'exitGuest'}:
  practice?{note:'临时重玩。退出后，原来的进度和收藏都还在。',label:'回窗台',act:'denExit'}:deskPrompt();
 $('dutyDate').textContent=practice?'临时重玩':S.guest?'游客浏览':dutyStamp();
 $('prompt').innerHTML=view.note;
 const cmd=$('clip');
 cmd.textContent=view.label+(view.act==='jobRoute'?'':view.selector?' ←':' ↗');
 let fold=$('rvFoldDirection');
 if(!S.guest&&!practice&&!S.ending&&!S.story.questionsOnly){
  if(!fold){
   fold=document.createElement('button');fold.id='rvFoldDirection';fold.dataset.act='jobStyle';fold.dataset.val='ask';
   fold.textContent='只留疑问';cmd.after(fold)
  }
 }else fold?.remove();
 branchButton(cmd,view);
 $('logKey').hidden=$('light').hidden=S.guest||practice;
 const second=$('also');
 const news=publicLead(),mail=personalLead(),free=S.ending&&S.tasks.dawn===S.ending;
 // 从取片簿提前问到版主，另一份委托仍在。摄影帖首屏照旧只留照片。
 const early=!!(!practice&&!S.guest&&!S.ending&&mail&&news&&!QCWorld.photoReturned());
 Q.journalSummary(view,early);
 const show=early||!practice&&!S.guest&&(free||!S.ending&&(hasRead('seek')||S.clues.consent));
 second.hidden=!show;
 if(!show)return;
 if(free){branchButton(second,{act:'notebook'});second.textContent='交班后去哪儿 ›';return}
 if(stage()==='finish'){
  branchButton(second,{target:'terms'});second.textContent='核听委托书 ↗';
  second.setAttribute('aria-label','查看核听委托书');return
 }
 const privateFirst=stage()===mail;
 const key=privateFirst?news:mail;
 const label=privateFirst?(early?'向晚':'报社'):S.clues.consent?'她的委托':'代转';
 const other=key?taskNote(key):null;
 branchButton(second,other||{act:'notebook'});
 const line=other?other.label:!privateFirst&&canSend()?'七秒封存 · 待交班':'✓ 已备好';
 second.textContent=label+' · '+line+(other?' ›':'');
 second.setAttribute('aria-label',label+'，'+line)
}
function dutyFacts(){
 const c=S.clues,items=[];
 if(c.path)items.push(['ledger',QCWorld.photoReturned()?'旧照已交给向晚':'同一图址已核']);
 else if(c.pair||c.compared)items.push(['quote','已对照两张图']);
 if(hasRead('seek'))items.push(['seek','原楼已找到']);
 if(oldTitle())items.push([c.sub?'sub':'print','八字题已对号']);
 if(c.fold)items.push(['copies','同源剪报已合拢']);
 if(S.story.caption)items.push(['topic','图注已处理']);
 if(c.proof)items.push(['proof','已核对原题']);
 if(c.number)items.push([Q.relaySourceId()||'relay',Q.relaySource()]);
 if(c.consent)items.push(['relay','楼主已回信']);
 if(c.catalog)items.push(['register','卷号已确认']);
 if(c.terms)items.push(['terms','委托范围已核']);
 if(c.sync)items.push(['deck','两声船钟已对齐']);
 if(canSend())items.push(['deck',S.ending?'七秒已封存':'七秒已封存 · 待交班']);
 return items
}
// 交班后顺着信件遇见第一家街坊。沿用街坊图的回话和去向，不额外计分。
function offDuty(){
 if(!S.ending||S.tasks.dawn!==S.ending||S.guest||Q.practicing?.())return '';
 const places=Q.atlasEntries();
 const caption='图上标了 '+places.length+' 处。跟着蓝牌走，挑一家坐坐。';
 const resume=Q.resumeStreet(places);
 const again=places.some(row=>row.more)?b('atlasContinue',resume?'逛到一半的地方':'接着上次逛','','jump'):'';
 const [route,entry,detail,label]={
  cs:[['grt','pcd','wbk'],'grtDesk','报亭换了玻璃。还有扇窗能放电影。','拉一张纸电影'],
  xs:[['pcd','nws','wbk'],'pcdPost','还想寄点什么？江边有人等着接画。','画半张明信片'],
  ch:[['race','nws','grt'],'raceMeet','晚报还夹着一份勘误，关乎三个荷包蛋。','翻翻南堤赛报'],
  xh:[['clk','grt','wbk'],'clkRun','桃核的表走得快，修钟摊的闹钟会跑。','给闹钟装轮子']
 }[S.ending];
 const line=route.map(k=>places.find(r=>r.key===k)).filter(Boolean);
 const stop=line.find(r=>!r.echo)||places.find(r=>r.new)||places.find(r=>!r.echo);
 let suggestion='';
 if(stop){
  const [next,note,text]=stop.key===route[0]?[entry,detail,label]:[stop.play,stop.note,stop.verb];
  suggestion=`<div class="off-letter"><span>${esc(note)}</span>${a(next,text+' ↗')}</div>`
 }
 const last=Q.latestEcho();
 const where=last&&places.find(row=>row.replies.includes(last.to));
 const reply=last?'<div class="off-echo">'+a(last.to,where?'读「'+where.title+'」的回话 ↗':last.title+' ↗')+'</div>':'';
 return `<nav class="off-duty" aria-label="交班后去处">${Q.atlasCard(caption)}
  ${resume?'<div class="off-resume">'+resume+'</div>':''}
  ${reply}${suggestion}
  <div class="choices">${a('den','回我的风铃小屋')}${a('badges','论坛勋章')}${a('almanac','往年今日')}${again}</div></nav>`
}
function showNotebook(){
 if(S.guest||Q.practicing?.())return;
 const current=stage(),news=publicLead(),mail=personalLead();
 const rows=[];
 function add(title,key,done){
  const step=key&&taskNote(key);
  if(key==='camera'&&!S.shot)step.note='把票放好，给今天的长椅拍张照。';
  const btn=step?taskButton(step,'duty-link'):'';
  rows.push('<section class="duty-item'+(current===key?' duty-current':'')+'"><h3>'+title+'</h3><p>'+(step?step.note:done)+'</p>'+btn+'</section>')
 }
 if(S.ending)add('回访','end');
 else if(current==='finish')add('交班','finish');
 else{
  const press=()=>add(hasRead('seek')&&QCWorld.photoReturned()?'报社':'向晚的委托',news,'图说和原题都核好了。');
  const letter=()=>{if(mail||S.clues.consent)add(S.clues.consent?'她的委托':'代转',mail,'七秒已封存。交班时再定交付方式。')};
  if(mail&&current===mail){letter();press()}else{press();letter()}
 }
 const facts=dutyFacts();
 const first=current==='camera';
 const off=offDuty();
 const side=!off&&Q.sideStory?.();
 const aside=side==='收摊以后'?'这里记着那摞凳子的去向。想接着查照片里的人，随时回校对席。':'这段街坊故事可以慢慢玩，随时从这里回到校对席。';
 const detour=side?'<div class="duty-detour">正在逛「'+esc(side)+'」。'+aside+'</div>':'';
 const both=!!(S.clues.consent&&news&&!canSend());
 const intro=both?'她的回信留在信封里。公开稿还得从原刊里查。':first?'向晚想用一张停航当天的照片。':'';
 const help=off?'回访印记收在 '+b('storage','我的存档 ↗','','jump')+' 里。':'';
 const trail=facts.length?'<details class="duty-facts"><summary>沿途材料 · '+facts.length+'</summary><div class="choices">'+facts.map(([id,name])=>a(id,'✓ '+name)).join('')+'</div></details>':'';
 const style=S.ending?'':`<div class="job-style" role="group" aria-label="桌面便签">
  <span>桌面便签</span>${[['route','写下一步'],['ask','只留疑问']].map(([id,title])=>
   b('jobStyle',title,id,'tool','aria-pressed="'+((id==='ask')===!!S.story.questionsOnly)+'"')).join('')}
   ${b('foldNote',S.story.noteFolded?'展开便签':'收起便签','','jump')}
   ${S.story.noteMuted?'':b('hideNote','完全隐藏','','jump')}</div>`;
 modal('任务本　·　'+dutyStamp(),'<div class="duty-sheet">'+detour+(intro?'<p class="duty-intro">'+intro+'</p>':'')+rows.join('')+off+
  trail+Q.journalPages()+style+(help?'<p class="duty-help">'+help+'</p>':'')+'<div class="splitfoot">'+
  b('hint','给我一点提示')+b('close','回到刚才的页面')+'</div></div>','duty-log');
 Q.weaveTab?.()
}
function hint(){
 if(S.guest||Q.practicing?.())return;
 const step=taskNote(stage()),origin=step.key+'-'+step.place;
 // 换了调查目标或重新点开提示，就从最轻的一层开始。
 S.hint=dlg.open&&dlg.classList.contains('duty-hint')&&S.story.hintTopic===origin?Math.min(3,S.hint+1):1;
 S.story.hintTopic=origin;
 if(step.key==='spread'&&here().id==='copies')paper.querySelector('.proof-spread')?.classList.toggle('show-sources',S.hint>=2);
 modal('台灯下的便条　·　'+S.hint+' / 3','<p>'+step.hints[S.hint-1]+'</p><div class="choices">'+
  (S.hint===3?taskButton({...step,label:'带我到那一层'},'primary'):b('hint','再给一个方向'))+b('close','先自己找')+'</div>','duty-hint');
 persist()
}
