// 小屋脚印与旧楼的来信都留在校对席。只追踪虚构页面编号，留言不进全站搜索。
(() => {
 'use strict';
 const modes=['值班信','风铃留言','旧帖有动静'];
 const basics=[
  ['鱼泡泡','咕噜，鱼缸旁边给我留个位置。'],
  ['小纸船','折了条小船，顺水漂来串门。'],
  ['风铃','借过一点晚风。叮铃。']
 ];
 // 新邮票排在原三枚后面，老信的编号不受收图、读档或重玩影响。
 const postage=()=>basics.concat(Q.chatPostage?.()||[]);
 const stampIndex=n=>Number.isInteger(n)&&n>=0&&(n<basics.length||n<postage().length)?n:0;
 const valid=id=>!!P[id]&&Q.people[P[id].author]?.id===id;
 const thanks=['那天我差一点就关机了。多录了几秒，想不到有人等了这么久。谢谢你捎话。','当时在等什么？','候船室的灯熄了，江面上还有一小截。我想等它走到对岸。','guest-blue','再看她留在后排的那句话'];
 const canThank=id=>id==='huthalf'&&Q.canPassNote()&&(S.ending||S.river.flags.sawThanks);
 // 主动写起后窗那晚的手信也能先到。只问好、尚未收到本人来信时仍走普通回踩。
 const isThanks=(id,line)=>id==='huthalf'&&/谢谢|多谢|道谢|谢了|辛苦你|感谢/.test(line)&&
  (canThank(id)||S.clues.consent&&!S.guest&&!practice&&S.read.includes('return')&&/关机|停机|机器|那几秒|后窗|摄像|重楼|船钟/.test(line));
 const passed='话捎到了。下回去北栈，我去找重楼。';
 const canAdd=(id,s)=>canThank(id)&&[2,4].includes(s.stage)&&!s.slip&&s.greeting!==thanks[0];
 // 回信写下时定下后续。改脚印不会重写已收到的对话。
 const script=id=>id==='huthalf'&&S.tasks.bell?.[id]?.greeting===thanks[0]?thanks:
  valid(id)&&Array.isArray(Q.doorbell?.[id])?Q.doorbell[id]:null;
 const watchers=()=>Object.keys(S.ink).filter(id=>S.ink[id]&&valid(id));
 // 旧档没有落款，沿用最初显示的那天。回看时只读落款，不能跟着桌面翻日历。
 Q.postDate=day=>Q.recordedDay(day).replaceAll('-','.');
 Q.postDays=(days,keys)=>Object.fromEntries(keys.map(k=>[k,Q.recordedDay(days?.[k])]));
 // 用校对席的时钟。补看、读档或重访原楼不改变收信时间。
 Q.replyNow=()=>Q.playerStamp()||Q.playerDay()+' '+gameTime();
 Q.goodReplyTime=value=>typeof value==='string'&&/^\d{4}-\d{2}-\d{2} (?:[01]\d|2[0-3]):[0-5]\d$/.test(value)
  &&value.slice(0,10)===Q.recordedDay(value.slice(0,10));
 Q.replyTime=value=>Q.goodReplyTime(value)?
  `<time datetime="${value.replace(' ','T')}"><span>${value.slice(0,10)}</span> <span>${value.slice(11)}</span></time>`:
  '<span>收件时间未留存</span>';
 const received=to=>{
  const stamp=Q.echoReceived(to);
  return (stamp?'收件　':'')+Q.replyTime(stamp)
 };
 const dateLabel=day=>{
  const [year,month,date]=day.split('-');
  return year+' 年 '+Number(month)+' 月 '+Number(date)+' 日'
 };
 // 原对话按两次回音推进。后来补捎的便条单独夹在当时那句话后面。
 function read(id){
  const s=S.tasks.bell?.[id]||{};
  const stage=script(id)?([1,2,3,4].includes(s.stage)?s.stage:1):0;
  const note=s.slip;
  const slip=id==='huthalf'&&[2,4].includes(note?.at)&&note.at<=stage&&note.day===Q.recordedDay(note.day)?
   {at:note.at,day:note.day,reply:note.reply===Q.recordedDay(note.reply)?note.reply:undefined}:undefined;
  return {slip,
   stage,stamp:stampIndex(s.stamp),seen:s.seen===true,
   day:Q.recordedDay(s.day),editDay:s.editDay===Q.recordedDay(s.editDay)?s.editDay:undefined,
   answerDay:stage>=2?Q.recordedDay(s.answerDay):undefined,
   askDay:stage>=3?Q.recordedDay(s.askDay):undefined,
   followDay:stage===4?Q.recordedDay(s.followDay):undefined,
   greeting:typeof s.greeting==='string'&&s.greeting.length<=120?s.greeting:undefined,
   order:Number.isSafeInteger(s.order)&&s.order>=0?s.order:0
  }
 }
 function write(id,s){
  if(!valid(id))return;
  const d=S.tasks.bell??={};
  if(!s.order)s.order=1+Math.max(0,...watchers().map(k=>read(k).order));
  d[id]=s;
 }
 // 只有原信或后来补的便条已经收到答复，才算小半卷接到口信。
 Q.thanksDelivered=()=>{
  if(S.guest||practice||!S.ink.huthalf)return false;
  const s=read('huthalf');
  return !!s.slip?.reply||s.stage>=2&&s.greeting===thanks[0]
 };
 const passing=s=>s.slip&&!s.slip.reply;
 const waiting=s=>s.stage===1||s.stage===3||passing(s);
 const fresh=s=>s.stage>0&&!waiting(s)&&!s.seen;
 const news=()=>S.guest?0:watchers().filter(id=>fresh(read(id))).length;
 Q.doorUnread=news;
 const stamp=n=>`<canvas width="36" height="32" aria-hidden="true" data-post-stamp="${n}"></canvas>`;
 function draw(c){
  const n=+c.dataset.postStamp,g=art(c,36,32),{box,pt,line,dot,poly,star}=g;
  const ink='#362648',white='#fff9dd',night=['#344781','#156760','#853f68'][n],light=['#9ce8f0','#a6e7c3','#f6bdb3'][n];
  box(0,0,36,32,'#fff9dd');
  for(let i=1;i<36;i+=4){box(i,0,2,1,ink);box(i,31,2,1,ink)}
  for(let i=1;i<32;i+=4){box(0,i,1,2,ink);box(35,i,1,2,ink)}
  box(3,3,30,26,ink);
  if(n>=basics.length){
   box(4,4,28,24,['#e1f1ce','#fff2c2','#b5e6e8'][n-basics.length]);
   Q.paintPostage(g,n-basics.length);return
  }
  box(4,4,28,24,night);
  if(n===0){
   poly(ink,[7,10,16,15,8,22]);poly('#fc9457',[8,12,15,16,9,20]);
   dot(19,16,8,6,ink);dot(19,16,7,5,'#f9955b');dot(20,17,6,3,'#ffdf85');
   box(16,12,2,8,white);box(21,13,3,3,ink);pt(21,13,white);
   for(const [x,y,r] of [[28,12,1],[26,8,2],[9,24,1]]){dot(x,y,r,r,light);pt(x,y,night)}
   line(20,23,28,23,light);line(15,25,21,25,'#8096d5')
  }else if(n===1){
   dot(24,9,3,3,'#fed674');line(6,23,15,23,light);line(21,24,29,24,light);
   line(16,25,20,25,white);
   poly(ink,[5,12,13,15,18,7,23,15,30,12,24,22,12,22]);
   poly('#9bc6f8',[13,16,18,9,22,16]);poly(white,[7,14,24,20,13,20]);
   poly('#ffcd85',[29,14,14,20,23,20]);pt(18,12,white);star(10,8,white)
  }else{
   box(17,4,2,6,'#fbce70');dot(18,13,7,6,ink);dot(18,13,6,5,light);
   box(13,13,11,4,'#ffc269');box(11,16,15,2,ink);box(12,16,13,1,white);
   box(18,18,1,4,white);box(17,20,3,6,'#a0ecea');pt(18,22,night);box(14,10,2,2,white);
   for(let x of [7,28]){line(x,12,x,14,white);pt(x,17,light)}
  }
 }
 const message=(name,label,text,kind='')=>`<div class="postLine ${kind}" tabindex="-1" role="group" aria-label="${esc(name)} · ${label}"><b>${esc(name)}</b><small>${label}</small><p>${esc(text)}</p></div>`;
 function receipt(id){
  const s=read(id),talk=script(id),who=P[id].author;
  if(!talk||s.stage===1)return '';
  const [answer,ask,next,to,title]=talk;
  const dated=(name,day)=>day===s.day?name:name+' · '+dateLabel(day);
  const wave=id==='huthalf'&&['wave','greet'].includes(S.story.parcel?.question)&&Q.thanksDelivered()?
   '她点了两下头。第二下，怀里的凳子也跟着点了一下。':'';
  const extra=at=>s.slip?.at===at?message('值班校对员',dated('补一张纸条',s.slip.day),'当年后窗那几秒，有人托我说声谢谢。','postMe')+
    (s.slip.reply?message(who,dated('回条',s.slip.reply),passed+wave):''):'';
  let body=message(who,dated('回踩',s.answerDay),(s.greeting||answer)+(s.slip?'':wave))+extra(2);
  if(s.stage>=3)body+=message('值班校对员',dated('留给屋主',s.askDay),ask,'postMe');
  if(s.stage===4){
   body+=message(who,dated('又回了一趟',s.followDay),next);
   if(pageAllowed(R[to])&&pageAllowed(P[R[to].page]))body+=a(to,title,'postGo');
   if(talk===thanks&&pageAllowed(R['rhsMark-1']))body+=a('rhsMark-1','小半卷的放映室 · 桌下那把尺','postGo');
   body+=extra(4);
  }
  return body
 }
 Q.doorNote=id=>{
  const s=read(id),talk=script(id);
  const actions=[
   canAdd(id,s)&&b('postPass','替她补一句谢谢',id,'jump'),
   s.stage===2&&!waiting(s)&&b('postAsk',talk[1],id,'primary'),
   waiting(s)&&b('postCheck','到信箱看看',id,'primary'),
   !waiting(s)&&b('postBox','翻我的留言本',1),
   b('greet','改脚印',id,'jump'),b('postErase','收回脚印',id,'jump')].filter(Boolean).join('');
  const edit=s.editDay&&s.editDay!==s.day?' · '+dateLabel(s.editDay)+' 改':'';
  return `<aside class="postNote"><div class="postMark">${stamp(s.stamp)}<div><b>本机留言本</b><small>${dateLabel(s.day)}　·　只在校对席可见</small></div></div>
   ${message('值班校对员',postage()[s.stamp][0]+edit,S.ink[id],'postMe')}
   ${Q.tgmStamp?.()||''}
   ${receipt(id)}
   ${waiting(s)?'<p class="postWait">纸条留好了。逛一页回来，或先去信箱看看。</p>':''}
   <div class="choices">${actions}</div></aside>`
 };
 const thanksLine='北栈那晚，多亏你没关机。有人托我说声谢谢。';
 Q.doorWrite=(id,withThanks=false)=>{
  if(S.guest||!valid(id))return;
  const s=read(id),edit=!!S.ink[id];
  modal(edit?'改脚印':'风铃留言本',`<form id="postForm" data-page="${id}" data-stamp="${s.stamp}">
   <label for="greetingText">给 <b>${esc(P[id].author)}</b> 留一句</label>
   ${canThank(id)&&!edit?b('postThanks','替她道谢',id,'jump'):''}
   <textarea id="greetingText" rows="3" maxlength="120" placeholder="写句话，或挑一枚邮票。">${esc(S.ink[id]||(withThanks&&canThank(id)?thanksLine:''))}</textarea>
   <div class="postPicks">${postage().map(([label],i)=>`<button type="button" class="postPick" data-act="postPick" data-val="${i}" aria-pressed="${s.stamp===i}">${stamp(i)}<span>${label}</span></button>`).join('')}</div>
   <small id="postExample" aria-live="polite"></small>
   <div class="splitfoot"><small>只存在本机，游客看不到。${edit?'改动不会重发回信。':''}</small>
   <button type="submit" class="primary">${edit?'改好啦':'盖个脚印'}</button></div></form>`);
  preview();$('greetingText').focus()
 };
 function preview(){
  const form=$('postForm');if(!form)return;
  const empty=!$('greetingText').value.trim();
  $('postExample').textContent=empty?'留空就用票背这句　“'+postage()[+form.dataset.stamp][1]+'”':'邮票和你写的字会一起留下。';
 }
 // 只为已出现的变化留路标。每个目的地保留一项，不把装扮切换当作又一封来信。
 const echoes=new Map();
 Q.echoPlace=(name,test,to,title,stamp,message)=>{
  if(!echoes.has(to))echoes.set(to,{name,test,to,title,stamp,message})
 };
 for(const [name,test,to,title] of [
  ['白菜帮',t=>t.crab,'relayPic','你的那一笔跟着小蟹上了桌面'],
  ['机房',t=>t.lab?.claw!=null,'labPress','图书角留给你的三枚印章'],
  ['小鱼干',t=>t.rod?.cards?.length,'rodPost-10','爸爸的钓鱼帖子有了新回复'],
  ['夜班电台',t=>t.wani?.sent,'schedule','点歌的来信回到了节目表'],
  ['芦花伯',t=>t.stl?.done,'stool','塑料凳回单盖了章'],
  ['酸梅姐',t=>t.plum?.next,'plumask','有人照着新地址找到了店门'],
  ['鞋底朝天',t=>t.race?.done,'raceMeet','新附条多抄了六份'],
  ['逆光社',t=>t.cap?.solved,'capStrip','黑场那九秒，后台有话说'],
  ['小港图床',t=>t.sgn?.done,'sgnBook','迁站那页的旧签名又能点了'],
  ['夜班街坊',t=>t.win?.echo,'huteaves-5','窗边有了回音'],
  ['北栈资料室',t=>t.reu?.done,'reuwall','你的三张近况卡挂上了绳子'],
  ['放映留言板',t=>t.mth?.gift,'guest-3','那只小飞蛾有了新去处'],
  ['九号窗',t=>t.sew?.done,'hutnine-4','有人还记得那根针'],
  ['小港照相馆',t=>t.impr?.done,'now','试样的纸背也跟过来了'],
  ['天气短讯',t=>t.pen?.caught===7,'weather','挂在风里的小旗'],
  ['三块五',t=>t.cnr?.correct&&t.cnr.mark>=0,'hutcoin-2','报角盖了章，存根在这里'],
  ['白菜帮',t=>t.fin?.done,'cabbage-7','鱼缸里再数一遍'],
  ['末班车',t=>t.bus?.stamps,'busNight','站牌下新挂了一张票'],
  ['水塔下',t=>t.rhs?.done,'capFoley-3','放映散场以后'],
  ['糖纸船',t=>t.spn?.done,'spnSail','小船折好，放到节目表旁了'],
  ['向晚',t=>t.nct?.done,'nctClip','晚报给广播剧补了一行字'],
  ['重楼',t=>t.pony?.invited,'sgnBook-5','棋友回了一手，旧楼也有信'],
  ['雨棚夜校',t=>t.arc?.wins,'hut3-4','把杯垫搁在值日表边上']
 ])Q.echoPlace(name,test,to,title);
 const activeEcho=item=>item.test(S.tasks)&&pageAllowed(R[item.to])&&pageAllowed(P[R[item.to].page]);
 // 回帖的署名可能与原楼不同。只把当前桌面已收到的信交给街坊图和窗台。
 Q.echoInfo=to=>{
  const item=echoes.get(to);
  if(S.guest||!item||!activeEcho(item))return null;
  // 有些回条要认玩家贴出的那一张。只在收件人打开后按已交作品取词。
  return typeof item.message==='function'?{...item,message:item.message(S.tasks)}:item
 };
 Q.hasEcho=to=>!!Q.echoInfo(to);
 const observed=new WeakSet();
 Q.echoReceived=to=>{
  const item=Q.echoInfo(to);
  if(!item)return '';
  const stamp=item.stamp?item.stamp(S.tasks):S.tasks.echoStamp?.[to];
  return Q.goodReplyTime(stamp)?stamp:''
 };
 Q.replyMark=to=>Q.hasEcho(to)?`<small class="post-received">本次来信 · ${received(to)}</small>`:'';
 function pulse(update=false){
  const past=S.tasks.echo||{},items=[...echoes.values()],active=items.filter(activeEcho);
  if(update&&active.length){
   let n=Math.max(0,...items.map(e=>Number.isSafeInteger(past[e.to])?past[e.to]:0));
   for(const item of active)if(!Number.isSafeInteger(past[item.to])){
    past[item.to]=++n;
    // 旧档有成品却没留下邮戳时，不把读档时间补成来信时间。
    if(!item.stamp&&observed.has(S.tasks)){
     const book=S.tasks.echoStamp;
     if(!book||typeof book!=='object'||Array.isArray(book))S.tasks.echoStamp={};
     S.tasks.echoStamp[item.to]=Q.replyNow()
    }
   }
   S.tasks.echo=past
  }
  if(update)observed.add(S.tasks);
  return active.sort((x,y)=>(past[y.to]||0)-(past[x.to]||0))
 }
 // 打开信时让光标落在最新一句。下一次 Tab 直接追问，或跟着回信去看那一楼。
 function locate(edit=false){
  const lines=paper.querySelectorAll('.postNote > .postLine');
  const line=edit?lines[0]:lines[lines.length-1];
  if(!line)return;
  const note=line.closest('.postNote'),box=paper.getBoundingClientRect();
  const area=note.getBoundingClientRect(),spot=line.getBoundingClientRect();
  const room=Math.max(0,paper.clientHeight-24);
  const context=Math.min(spot.top-area.top,room*.25,Math.max(0,room-(area.bottom-spot.top)));
  paper.scrollTop+=spot.top-context-box.top-12;
  line.focus({preventScroll:true});
 }
 let openNote=null;
 // 纸电影等在原地完成，没切换网页时也按信箱的同一顺序收回话。
 Q.latestEcho=()=>S.guest||Q.practicing?.()?null:pulse(true)[0];
 function arrive(v){
  openNote=null;
  if(S.guest||S.hidden)return;
  // arrive 在换页前执行。仅从信箱进门时接管定位，旧帖锚点和历史页滚动照常处理。
  if(!v.anchor&&!v.top&&S.ink[v.id]&&paper.dataset.page==='mailbox'&&
     paper.querySelector('.postRows [data-post-door][data-go="'+v.id+'"]')){
   openNote=v;
   // 只在从原屋去信箱收信又折回时接着读。换一家、新开标签或后退到旧页，都各记各的。
   const t=tab();
   let i=t.at-1;
   while(t.stack[i]?.id==='mailbox')i--;
   const origin=t.stack[i];
   if(!v.open&&t.at===t.stack.length-1&&i<t.at-1&&origin?.id===v.id&&origin.open?.includes('reading/talk'))
    v.open=['reading/talk']
  }
  let arrived=false;
  for(const id of watchers()){
   const s=read(id);
   if(id!==v.id&&waiting(s)){
    if(passing(s))s.slip.reply=Q.playerDay();
    else{
     if(s.stage===1){
      s.greeting=isThanks(id,S.ink[id])?thanks[0]:Q.doorGreetings?.[id]?.(S.tasks,s.stamp)||undefined;
      s.answerDay=Q.playerDay()
     }else s.followDay=Q.playerDay();
     s.stage++
    }
    s.seen=false;s.order=0;write(id,s);arrived=true
   }else if(id===v.id&&fresh(s)&&openNote){s.seen=true;write(id,s)}
  }
  if(arrived){S.night++;Q.audio?.door?.()}
  pulse(true)
 }
 const hub=(view=1)=>go('mailbox',{postView:view});
 Q.doorOpen=()=>{
  if(S.guest)return false;
  const next=nextUnread();
  if(next&&(!S.ending||next===S.ending||next==='dawn'+S.ending))return false;
  if(watchers().some(id=>waiting(read(id))||fresh(read(id)))){hub(1);return true}
  // 已封版的旧催办保留未读和原件，不再抢在新回话前弹出。
  if(next||watchers().length||pulse().length){hub(0);return true}
  return false
 };
 Q.doorLink=()=>S.guest?'':`<div class="postWays">${b('postBox','风铃留言'+(news()?' ('+news()+')':''),1)}${b('postBox','旧帖有动静',2)}</div>`;
 // 每次打开信箱都有自己的查找条件。沿历史返回时保留，离开本次游戏时一起丢掉。
 const filters=new WeakMap();
 const replyLimit=12;
 const pager='<nav class="post-pages" aria-label="回信分页" hidden></nav>';
 function sorter(length,letters){
  if(letters&&length<5&&!filters.has(here()))return '';
  const choices=letters?[['all','全部'],['fresh','新回话'],['ask','可追问']]:[];
  const hint=letters?'昵称、留言或回话':'故事、玩法、回信人或站名';
  return `<section class="post-sort" aria-label="在这叠信中查找">
   <label for="post-term">找${letters?'留言':'回帖'}</label>
   <input type="search" id="post-term" maxlength="48" autocomplete="off" placeholder="${letters?'昵称或留言':'故事、回信人'}" aria-label="查${hint}" title="可按${hint}查找">
   ${b('postClear','清除','','jump')}
   <div class="post-kinds">${choices.map(([key,title])=>b('postKind',title,key,'tool')).join('')}<span class="post-count" role="status"></span></div>
   ${letters?'':pager}
   <div class="post-miss" hidden>没有合上的，换个词试试。 ${b('postClear','看全部','','jump')}</div>
  </section>`
 }
 function sortMail(root){
  const list=root.nextElementSibling,input=root.querySelector('#post-term');
  if(!list?.classList.contains('postRows')||S.guest)return;
  const visit=here(),letters=visit.postView===1;
  const state=filters.get(visit)||{text:'',kind:'all',page:Number.isSafeInteger(visit.postPage)?visit.postPage:0};
  filters.set(visit,state);input.value=state.text;
  const pages=letters?[]:[root.querySelector('.post-pages'),list.nextElementSibling].filter(Boolean);
  const titles=new Map();
  if(!letters)for(const row of Q.atlasEntries()){
   const terms=[row.title,Q.giftName(row.key)||'',...Q.playTerms.get(row.play)];
   for(const id of row.replies)titles.set(id,terms)
  }
  const indexed=[...list.querySelectorAll('.postRow')].map(button=>{
   const id=button.dataset.go,words=[...button.querySelectorAll('b,span>span')].map(n=>n.textContent);
   if(letters){
    const s=read(id),talk=script(id);
    words.push(S.ink[id],postage()[s.stamp][0]);
    if(talk&&s.stage>=2)words.push(s.greeting||talk[0]);
    if(talk&&s.stage>=3)words.push(talk[1]);
    return {button,words:words.map(Q.matchText),fresh:fresh(s),ask:s.stage===2}
   }
   words.push(...(titles.get(id)||[]),...Q.echoWords(id),P[R[id].page].title,Q.sites[R[id].site]);
   return {button,words:words.map(Q.matchText)}
  });
  function apply(){
   const terms=state.text.trim().split(/\s+/).map(Q.matchText).filter(Boolean).map(w=>letters?w:Q.playPhrase(w)||w);
   const found=indexed.filter(row=>(state.kind==='all'||row[state.kind])&&terms.every(t=>row.words.some(word=>word.includes(t))));
   const n=found.length,count=Math.max(1,Math.ceil(n/replyLimit));
   state.page=Math.max(0,Math.min(count-1,state.page));
   const from=letters?0:state.page*replyLimit;
   const visible=new Set(letters?found:found.slice(from,from+replyLimit));
   for(const row of indexed)row.button.hidden=!visible.has(row);
   for(const nav of pages){
    nav.hidden=count<=1;
    if(nav.hidden){nav.replaceChildren();continue}
    const opts=Array.from({length:count},(_,i)=>`<option value="${i}"${i===state.page?' selected':''}>${i+1}/${count}</option>`).join('');
    nav.innerHTML=b('postPage','上页',state.page-1,'tool','aria-label="上一页"'+(state.page?'':' disabled'))+
     `<select aria-label="回信页码">${opts}</select>`+
     b('postPage','下页',state.page+1,'tool','aria-label="下一页"'+(state.page<count-1?'':' disabled'))
   }
   root.querySelectorAll('[data-act=postKind]').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.val===state.kind));
   const countEl=root.querySelector('.post-count');
   countEl.textContent='找到 '+n+' / '+indexed.length+(letters?' 户':' 条');
   if(!letters&&n>replyLimit){
    const range=document.createElement('span');
    range.textContent=' · 第 '+(from+1)+(visible.size>1?'–'+(from+visible.size):'')+' 条';
    countEl.append(range)
   }
   root.querySelector('.post-miss').hidden=n>0
  }
  function search(){
   state.text=input.value;state.page=0;apply();
   if(!letters&&!state.text&&visit.postPage){visit.postPage=0;persist()}
  }
  function clear(){
   state.kind='all';input.value='';search();focusChoice(input)
  }
  function turn(page,select=false){
   const prev=state.page;state.page=page;apply();
   if(!state.text)visit.postPage=state.page;
   const direction=prev<page?'last-child':'first-child';
   const target=pages[0].querySelector(select?'select':'button:'+direction+':enabled');
   focusChoice(target||list.querySelector('.postRow:not([hidden])'));persist()
  }
  for(const nav of pages){
   nav.onchange=e=>turn(+e.target.value,true);
   nav.onclick=e=>{
    const item=e.target.closest('[data-act=postPage]');
    if(item){e.stopPropagation();turn(+item.dataset.val)}
   }
  }
  input.oninput=search;
  input.onkeydown=e=>{
   if(e.isComposing)return;
   if(e.key==='Enter'){
    e.preventDefault();focusChoice(list.querySelector('.postRow:not([hidden])'))
   }else if(e.key==='Escape'){e.preventDefault();clear()}
  };
  root.onclick=e=>{
   const btn=e.target.closest('button');
   if(!btn)return;
   e.stopPropagation();
   if(btn.dataset.act==='postClear')clear();
   if(btn.dataset.act==='postKind'){state.kind=btn.dataset.val;apply()}
  };
  apply()
 }
 function incoming(){
  const homes=watchers().sort((a,b)=>Number(fresh(read(b)))-Number(fresh(read(a)))||read(b).order-read(a).order);
  const intro='<div class="postHint">进小屋点「留脚印」，逛一页再回来。点屋主的名字就能回到留言那页。</div>';
  if(!homes.length)return intro+`<div class="choices">${a('cabbage','白菜帮的小鱼缸') }${a('hutwaves','去电波糖家') }${a('home','随便串门')}</div>`;
  const rows=homes.map(id=>{
   const s=read(id),talk=script(id),person=P[id].author;
   const tag=fresh(s)?'● 新回话':!s.stage?'脚印':waiting(s)?'等回音':s.stage===2?'可追问':'有回信';
   const text=!talk||s.stage<2?S.ink[id]:s.slip?.at===s.stage&&s.slip.reply?passed:s.stage===4?talk[2]:s.greeting||talk[0];
   return `<button type="button" class="postRow" data-post-door data-go="${id}">${stamp(s.stamp)}<span><b>${esc(person)}<small class="${fresh(s)?'postNew':''}">${tag}</small></b><span>${esc(text)}</span></span></button>`
  });
  return `<div class="postHint">只在校对席可见。点开门牌读回话，也能在屋里接着问。</div>${sorter(homes.length,true)}<div class="postRows">${rows.join('')}</div><div class="choices">${a('home','再去串串门')}</div>`
 }
 function revisit(rows){
  if(!rows.length)return `<div class="postHint">有人回帖或添了照片，这里就替你夹好那一楼。</div><div class="choices">${a('hut3','去三号机家') }${a('rodPost','捡一个钓鱼存档') }${a('nctWall','听一场雨')}</div>`;
  // 向晚的信寄在木马那一楼，仍记在剪报花的故事里。按每组最新一封排列。
  const owners=new Map(),groups=new Map();
  for(const row of Q.atlasEntries())for(const id of row.replies)owners.set(id,row);
  for(const item of rows){
   const owner=owners.get(item.to),key=owner?.key||item.to;
   if(!groups.has(key))groups.set(key,{story:owner?.title||P[R[item.to].page].title,items:[]});
   groups.get(key).items.push(item)
  }
  const deck=Array.from(groups.values(),({story,items})=>`<div class="post-story-group" role="group" aria-label="${esc(story)}">
   ${items.map(({to,name,title})=>`<button type="button" class="postRow post-reply" data-go="${esc(to)}">
    <strong class="post-story">${esc(story)}</strong>${icon(iconsBySite[R[to].site])}
    <span><b>${esc(name)}<small>${esc(Q.sites[R[to].site])}</small></b><span>${esc(title)}</span></span>
    <small class="post-received">${received(to)}</small></button>`).join('')}
  </div>`).join('');
  return `${sorter(rows.length,false)}<div class="postRows">${deck}</div>${pager}`
 }
 Q.doorBox=mainList=>{
  const updates=pulse(),view=[1,2].includes(here().postView)?here().postView:0;
  const counts=[S.mail.filter(k=>!S.read.includes(k)).length,news(),updates.length];
  const tabs=modes.map((m,i)=>b('postBox',m+(counts[i]?' ('+counts[i]+')':''),i,'tool','aria-pressed="'+(view===i)+'"')).join('');
  return `<section class="local post-inbox"><h1>值班信箱</h1><div class="postTabs" role="group" aria-label="信箱栏目">${tabs}</div>
   ${view===0?'<div class="shelf">'+mainList+'</div>':view===1?incoming():revisit(updates)}${view>0?Q.denMail?.(view)||'':''}</section>`
 };
 function action(k,val,btn){
  if(!['postPass','postThanks','postPick','postRead','postCheck','postAsk','postErase','postConfirm','postBox'].includes(k))return false;
  if(S.guest)return true;
  if(k==='postThanks'){
   const field=$('greetingText'),line=thanksLine;
   if(canThank(val)&&!S.ink[val]&&here().id===val&&dlg.open&&btn.closest('#postForm')?.dataset.page===val&&field){
    const draft=field.value;
    if(!isThanks(val,draft)&&draft.length+line.length+1<=field.maxLength)field.value=(draft?draft+'\n':'')+line;
    field.focus();preview()
   }
   return true
  }
  if(k==='postBox'){
   const n=Math.max(0,Math.min(2,Number(val)||0));
   if(here().id==='mailbox'&&here().postView===n&&!dlg.open)return true;
   hub(n);return true
  }
  if(k==='postPick'){
   const form=btn.closest('#postForm');if(!form||!postage()[+val])return true;
   form.dataset.stamp=val;
   for(const pick of form.querySelectorAll('[data-act="postPick"]'))pick.setAttribute('aria-pressed',String(pick===btn));
   preview();return true
  }
  if(!valid(val)||!S.ink[val]||here().id!==val)return true;
  const s=read(val);
  if(k==='postRead'){
   if(fresh(s)){s.seen=true;write(val,s);badge()}
   locate();persist()
  }else if(k==='postCheck')hub(1);
  else if((k==='postPass'&&canAdd(val,s))||(k==='postAsk'&&s.stage===2&&!waiting(s))){
   if(k==='postPass')s.slip={at:s.stage,day:Q.playerDay()};
   else{s.stage=3;s.askDay=Q.playerDay()}
   s.seen=true;write(val,s);refresh();
   const next=paper.querySelector('[data-act=postCheck]');next?.focus({preventScroll:true});next?.scrollIntoView({block:'nearest'});
  }else if(k==='postErase'){
   modal('收回脚印',`<p>清掉你留在「${esc(P[val].author)}」小屋的脚印和这次回话？</p>
    <div class="splitfoot">${b('close','留着吧')}${b('postConfirm','收回',val,'primary')}</div>`)
  }else if(k==='postConfirm'){
   delete S.ink[val];if(S.tasks.bell)delete S.tasks.bell[val];
   shut();refresh();paper.querySelector('[data-act=greet]')?.focus();notify('脚印已收回。')
  }
  return true
 }
 function submit(form){
  if(form.id!=='postForm'||S.guest)return;
  const id=form.dataset.page;
  if(!valid(id)||here().id!==id||!dlg.open)return;
  const edit=!!S.ink[id],s=read(id);
  const pick=stampIndex(+form.dataset.stamp);
  const line=$('greetingText').value.trim().slice(0,120)||postage()[pick][1];
  if(!edit)s.day=Q.playerDay();
  else if(line!==S.ink[id]||pick!==s.stamp)s.editDay=Q.playerDay();
  s.stamp=pick;S.ink[id]=line;
  write(id,s);shut();refresh();
  locate(edit);persist();
  notify(edit?'留言改好了。':s.stage?'脚印留好了，逛一页再来收回信。':'留言本上多了一枚脚印。')
 }
 // 有的来信带照片，有的只在旧网页下添一句话。先找专用回条，再给其余落点
 // 单独夹一行邮戳。原楼的落款、正文和折起的原件都保留各自的时间。
 function receipts(el){
  if(S.guest)return;
  for(const record of el.querySelectorAll('article[data-record]')){
   const id=record.dataset.record,item=Q.echoInfo(id);
   if(!item)continue;
   const card=record.querySelector('[data-echo-target]')||el.querySelector('[data-echo-for="'+id+'"]');
   if(card){card.dataset.echoFor=id;continue}
   const original=record.querySelector(':scope > details[data-expand]')||record.querySelector(':scope > .quote-text');
   if(!original)continue;
   original.insertAdjacentHTML('afterend',`<aside class="post-received" data-echo-target data-echo-for="${esc(id)}"><b>本次来信 · ${esc(item.name)}</b> ${received(id)}</aside>`)
  }
 }
 function hydrate(el){
  receipts(el);
  el.querySelectorAll('canvas[data-post-stamp]').forEach(draw);
  el.querySelectorAll('.post-sort').forEach(sortMail);
  const list=el.querySelector('.postRows');
  if(list)list.addEventListener('click',e=>{
   const row=e.target.closest('[data-go]');
   if(row&&filters.has(here()))filters.get(here()).target=row.dataset.go
  });
  const input=el.querySelector('#postForm textarea');if(input)input.oninput=preview
 }
 Q.modules.push({arrive,action,hydrate,submit,after(v){
  if(v===openNote){openNote=null;locate()}
  if(v.id!=='mailbox'||S.guest||S.hidden||dlg.open)return;
  const state=filters.get(v);
  if(state?.target){
   paper.querySelector('.postRow[data-go="'+state.target+'"]:not([hidden])')?.focus({preventScroll:true});
   delete state.target
  }
 }})
})();
