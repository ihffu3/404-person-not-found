'use strict';
// 编辑室来电簿只放在当班的抽屉里。来电时间不晚于各自拆开的晨信或次年回信。
// 翻页只重读已有的记录，不会再给谁打电话，也不替原楼主回帖。
(()=>{
 const log={
  cs:['2023-08-18 07:38','西门报亭 · 三块五',
    '我爸把眼镜盒那份也改了。可来买报的人照着版号翻到了旧帖。问我，贴更正的姑娘是不是就住这条街？',
    '更正是报社贴的。下次有人问起，你把我这支分机给他。','source','按来电人念的版号翻原刊'],
  ch:['2024-08-16 18:24','面摊 · 阿芳',
    '去年那张补条晒得看不清了。今天有人抄了版号去查，回来问我，窗子后头那个姑娘现在住哪儿。',
    '我再给你印一张。窗子后头是谁，纸上不用添。','reprint','翻阿芳留着的那张旧摘'],
  xs:['2023-08-18 07:19','西门报亭 · 三块五',
    '卖伞的把今天那栏剪走了。他原来年年剪停航的专题。你猜他今早问的什么？',
    '雾几点散？我把天气栏也给咱们留了一份。旧摊上还有那年的网摘。','reprint','去早市翻旧网摘'],
  xh:['2023-08-18 08:31','值班员小汪',
    '有人举着一张报错图来认人。说专题撤了，叫我翻开簿子，他只看一眼姓什么。',
    '我把簿子合上了。等了会儿，他跟门外的人对起表来。','rumor','去茶馆看他们在对哪只表']
 };
 // 看过附言，也已经查清摄影者，才给出代捎口信的入口。
 Q.canPassNote=()=>!S.guest&&!practice&&!!S.clues.consent&&
   !!(S.ending||S.read.includes('return')&&(S.clues.l62Operator||S.clues.terms));
 document.addEventListener('toggle',event=>{
  const fold=event.target;
  if(!fold.isConnected||!fold.matches('details.ed-claim-fold[open]')||S.guest||practice||
    !S.read.includes('return')||S.river.flags.sawThanks)return;
  S.river.flags.sawThanks=true;persist(false)
 },true);
 // 附言先夹在当年的回信里。次年能核对原话，不能据此断定她为何又续挂。
 Q.canReviewThanks=()=>!S.guest&&!practice&&S.ending==='ch'&&received('return')&&S.read.includes('return');
 Q.attachedThanks=(again=false,fromPost=false)=>{
  if(S.guest||practice||!received('return')||!S.read.includes('return')||again&&S.ending!=='ch')return '';
  const passed=Q.thanksDelivered();
  const corner=again?'<i class="ed-hand">“我还想当面……”</i>翻去年那张附言':'随信便条 · 请重楼留着';
  const reply=passed?'你替她捎的那声谢谢，小半卷收到了。':'';
  return `${again&&reply?'<p class="ed-thanks">小半卷收到了口信。</p>':''}<details class="ed-claim-fold${again?' ed-last-year':''}">
    <summary>${corner}</summary>
    <blockquote>要是拍长椅的姑娘也来取东西，能帮我留个口信吗？我还想当面跟她说声谢谢。</blockquote>
    <small>二两冰　·　2023.08.17</small>
    ${passed?'<p>'+(again?'重楼　你替她捎过了。她还想自己当面说。':reply)+'</p>':S.ending?'<p>重楼　口信已留，等她本人来问。</p>':''}
    ${again&&!fromPost?a('seek','去看她次年的那一楼 ↗'):''}
    ${Q.canPassNote()?passed?a('huthalf','看小半卷的回话 ↗'):S.ink.huthalf?
      a('huthalf','翻给小半卷的留言 ↗'):b('edThanks','替她写给小半卷 ↗','','jump'):''}
   </details>`
 };
 function current(){
  const e=S.ending;
  return !S.guest&&!practice&&S.tasks.dawn===e&&owns(log,e)&&here().id==='correction'?log[e]:null
 }
 const readKey=()=> 'readCall_'+S.ending;
 const logLabel=()=>S.river.flags[readKey()]?'翻值班来电簿':'未读 · 翻值班来电簿';
 Q.callStub=()=>current()?b('edCall',logLabel(),'','jump',S.river.flags[readKey()]?'':'data-unread="true"'):'';
 Q.callFromLetter=()=>{
  const item=current();
  if(!item)return '';
  return b('edLineSlip','来电 · '+item[1].split(' · ').at(-1),'','jump')
 };
 function openLog(back=false){
  const record=current();
  if(!record)return;
  const [date,caller,question,answer,target,label]=record;
  if(back&&!S.river.flags[readKey()]){
   S.river.flags[readKey()]=true;
   paper.querySelectorAll('[data-act=edCall]').forEach(link=>{link.textContent=logLabel();delete link.dataset.unread});
   persist()
  }
  modal('栖川晚报　/　编辑室来电簿',`<article class="ed-line-card" data-ed-line="${S.ending}">
   <header><b>${caller}</b><time datetime="${date.replace(' ','T')}">${date}</time></header>
   <canvas width="236" height="75" role="img" aria-label="${back?'听筒搁下，电话旁添了一行手记':'电话旁压着一张对折的值班记录'}"></canvas>
   <p>「${question}」</p>
   ${back?`<blockquote><b>${S.ending==='xh'?'小汪又说':'向晚回话'}</b>${answer}</blockquote>`:''}
   <div class="choices">${back?Q.slipAction()+a(target,label+' ↗'):b('edAnswer','掀开下半张','','primary')}
    ${b('close','合上来电簿','','jump')}</div></article>`,'ed-line-log');
  const card=ins.querySelector('.ed-line-card');
  phone(card.querySelector('canvas'),back);
  if(back)focusChoice(card.querySelector('[data-act=edOpen],[data-go]'))
 }
 function phone(canvas,back){
  const {r,path,p,oval,rand,grad}=QCWorld.ink(canvas.getContext('2d'),9);
  const ink='#312842',shade='#752e3c',berry='#ba3c40',fire='#ed7051',paper='#fff1ce',ice='#a7d7cc';
  r(0,0,236,75,grad(0,75,'#804454','#c37055','#88424b'));
  for(let i=0;i<70;i++)r(rand(236),rand(75),rand(30)+3,1,i%2?'#eaa96b40':'#4d304241');
  // 单独一面值班联。没有电话号码，也没有从私人信封里抄出来的内容。
  r(111,9,92,62,'#542134');r(109,7,90,62,paper);
  r(124,8,1,60,'#e7b09d');
  for(let j=0;j<6;j++){
   r(111,16+j*9,86,1,'#afbab4');r(113,13+j*9,3,3,'#9d6948');
   if(j<3||back)for(let i=0;i<10;i++)r(129+6*i,12+j*9+rand(2),rand(4)+2,2,j<3?'#554761':'#407585')
  }
  if(!back){r(109,37,90,32,'#e7c092');r(110,37,88,1,'#a07a5a');r(109,66,90,2,'#f3dbab')}
  r(158,0,5,17,ink);r(159,2,3,14,'#99b4bc');r(160,4,1,12,paper);
  path(ink,219,10,219,55,216,65,213,55,213,10,219,10);
  r(214,10,5,45,back?'#23786e':'#dba541');r(215,11,1,43,paper);r(214,12,5,4,ink);
  // 老式按键分机、螺旋线和搭在机座上的听筒。
  for(let y=0;y<8;y++)path(ink,10,24+5*y,16,27+5*y,9,29+5*y);
  path(ink,11,64,13,67,30,67,32,59);
  r(25,18,69,48,ink);r(23,44,74,19,ink);r(25,39,69,22,shade);
  r(27,18,64,38,berry);r(30,19,58,31,fire);r(28,38,61,17,berry);
  r(38,25,44,8,ink);r(40,26,40,5,ice);r(44,28,16,1,'#306465');
  for(let i=0;i<12;i++){
   const x=42+i%3*13,y=35+Math.floor(i/3)*6;
   r(x,y,11,5,ink);r(x,y,10,4,i===11?ice:paper);p(x+4,y+1,shade)
  }
  const x=back?18:11,y=back?7:3;
  r(x+3,y,76,11,ink);r(x+5,y+1,72,7,berry);r(x+8,y+1,65,2,fire);
  for(const i of [x,x+62]){
   r(i,y+3,20,18,ink);r(i+1,y+3,18,16,shade);r(i+1,y+3,18,11,berry);r(i+3,y+4,12,2,fire)
  }
 }
 Q.modules.push({
  letter(id){return id==='return'?Q.attachedThanks():''},
  action(key,val,button){
   if(key==='edPastThanks'){
    if(!Q.canReviewThanks()||here().id!=='seek'||!paper.contains(button)||!button.closest('#r-seek-end'))return true;
    modal('私人校对席　·　2023 年随信便条',Q.attachedThanks(true,true));
    ins.querySelector('.ed-last-year').open=true;
    return true
   }
   if(key==='edThanks'){
    const note=button?.closest('.ed-claim-fold[open]');
    if(!note||!(dlg.open?ins:paper).contains(note)||!Q.canPassNote()||S.ink.huthalf)return true;
    S.river.flags.sawThanks=true;
    go('huthalf');Q.doorWrite('huthalf',true);return true
   }
   if(key==='edLineSlip'){
    if(dlg.open&&ins.contains(button)&&button.closest('.ed-more'))openLog();
    return true
   }
   if(key==='edCall'){if(!dlg.open)openLog();return true}
   if(key!=='edAnswer')return false;
   if(dlg.open&&ins.querySelector('.ed-line-card')?.dataset.edLine===S.ending)openLog(true);
   return true
  }
 })
})();
