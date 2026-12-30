'use strict';
// 同一张桌上的两个决定。印刷稿和转交件各有自己的去处。
(()=>{
 const W=QCWorld,{button:key,main,slip,row}=W;
 const choices={
  c:['匿名更正','那个『拍』字，是我们排丢的。','夹了十二年的剪报，终于有字可改。有人会顺着版号再去找她。'],
  x:['撤下专题','刚才贴电话号码的那楼删了。','明早这栏提醒过江的人躲急雨。围观的人从新报查不回旧楼，旧剪报仍写着“失踪”。'],
  s:['定向寄出','只寄给我。我想随身带着。','她今晚就能把这七秒带走，什么时候听由她定。寄出不能收回。'],
  h:['凭号自取','等我敢听了，就带着票回北栈。','号码在她票背。哪天坐回长椅听，由她挑。她不来，谁也领不走。']
 };
 function choice(group,k){
  const [name,excerpt]=choices[k];
  // 纸条直接引用当班材料。没收到向晚来电记录的旧存档，仍看 2011 年删帖回话。
  const reason=k==='x'&&received('checked')?'今年在哪儿能见着她？':excerpt;
  const who=k==='c'?'编辑部':k==='x'?(received('checked')?'来电':'老贺'):'';
  return `<button type="button" data-act="${group}" data-val="${k}" class="ed-choice rvStrip" aria-pressed="${S.story[group]===k}" aria-label="${name}" aria-describedby="strip-${k}"><strong>${name}</strong><span id="strip-${k}">${who?`<b>${who}</b>`:''}「${reason}」</span></button>`
 }
 const choicesFor=(group,heading,prompt,keys,reference)=>{
  const isPublic=group==='public';
  return `<section role="group" class="rvLeaf" aria-labelledby="rvPrompt-${group}">
   <header><span><b>${heading}${W.clipButton(group)}</b><strong id="rvPrompt-${group}">${prompt}</strong></span>
   <canvas data-rv-print="${group}" width="142" height="155" role="img"></canvas></header>
   ${keys.map(id=>choice(group,id)).join('')}
   <div class="rvRefs">${reference}${isPublic?b('edSample','游客试读两版','','jump',S.story.public?'':'disabled'):a('terms','委托书 ↗')+b('edPacket','试拆两封','','jump',S.story.envelope?'':'disabled')}</div>
  </section>`
 };
 const callText=()=>S.read.includes('checked')?'向晚记的来电':'来电 · 未读';
 const oldCall=()=>!S.guest&&received('checked')?b('mail',callText(),'checked','jump'):'';
 W.compose=()=>`<section class="rvComposing ed-desk" aria-label="校对席 · 封版前">
  <div class="rvLayoutChoices">
   ${choicesFor('public','01　报纸','明天，读者能看到什么？',['c','x'],b('edFiles','2011 原楼','','jump')+oldCall())}
   ${choicesFor('envelope','02　信封','七秒什么时候到她手里？',['s','h'],b('mail','她的原信','return','jump'))}
  </div>
  <div class="rvLayoutActions">
   <span role="status" aria-live="polite"></span>
   ${b('clearDraft','收回两张','','jump')}
   ${b('preview','看报样和信封 ›','','primary')}
  </div>
 </section>`;
 // 桌边的夹片留在私人终校。公开版只读 visitorNotice。
 const weight=k=>{
  const note=W.clipThought(k);
  if(!note)return choices[k][2];
  const price={c:'剪报能改，版号也能引人再去找她。',x:'新报只登急雨预报，从这页查不回旧楼。旧剪报仍写着“失踪”。',
   s:'寄出不能收回。听的日子由她定。',h:'号码在她票背。她不来，录音就不离柜。'};
  return '<span class="rvCostMemo">'+esc(note)+'</span>'+price[k]
 };
 W.lastProof=()=>{
  const {public:p,envelope:m}=S.story,send=m==='s';
  return `<section class="ed-preview rvLastProof" data-draft="${p+m}">
   <header><b>${choices[p][0]}　与　${choices[m][0]}</b>${b('close','回去换纸条 ›','','jump')}</header>
   <div class="rvSamples">
    <article class="publicSample">
     <b>游客能看见</b>${visitorNotice(true)}
    </article>
    <article class="ed-private">
     <b>仅校对席能看见</b>
     <h2>${send?'站方转交 · 本人签收':'留在资料室 · 旧号有效'}</h2>
     <p>${send?'只寄给二两冰本人。':'不寄录音，通知发到原信箱。本人凭取件号和原会员号领取。'}只装七秒，原带留馆。</p>
     <small>乙卷　<span>00:49–00:56</span>　·　${p==='c'?'匿名更正':'专题退出检索'}，不登原图</small>
    </article>
    <p class="ed-cost">${weight(p)}</p><p class="ed-cost">${weight(m)}</p>
   </div>
   <div class="splitfoot">
    <small>${storageOK?'已留封版前存档。':'封版前存档仅保留在本窗口。'}</small>
    ${b('seal','确认'+(p==='c'?'更正':'撤下')+'并'+(send?'寄出':'留柜'),'','primary')}
   </div>
  </section>`
 };
 function table(c){
  const {public:u,envelope:m}=S.story;
  const g=c.getContext('2d'),{r,poly,path,p,line,oval,grad,label,rand,panel}=W.ink(g,42);
  const ink='#332642',straw='#fff1be',warm='#e08757',rust='#ac403d',pale='#fff9d8',green='#266361',jade='#98bf9b',wood='#623443';
  const left=choices[u]?.[0]||'空版',right=choices[m]?.[0]||'未封口';
  c.setAttribute('aria-label','公开页，'+left+'。私人信封，'+right+'。');
  r(0,0,284,155,grad(0,155,'#412842','#8a4a4c','#633840'));
  for(let y=0;y<155;y+=24){r(0,y,284,1,wood);r(0,y+1,284,1,'#a06958')}
  for(let j=0;j<65;j++)r(rand(284),rand(155),4+rand(22),1,j%2?'#ff886923':'#2916332b');
  // 版心中的文字只会印上已经核过的事实。
  r(17,12,126,139,ink);panel(12,9,126,137,straw,pale,'#bc895e');
  r(19,17,110,2,rust);label('栖 川 晚 报',74,30,14,rust);
  r(20,41,110,1,ink);r(20,44,110,1,ink);
  if(u==='c'){
   r(20,51,110,43,'#fffadb');r(21,51,3,43,rust);
   label('勘 误',73,61,12,rust);label('原帖寻找拍摄者',76,79,11,ink);
   r(21,93,107,1,rust);r(112,55,9,9,rust);r(114,57,5,5,straw)
  }else if(u==='x'){
   r(20,51,110,44,'#736799');r(20,58,110,29,grad(58,29,'#815793','#ec9d7e','#ffce8a'));
   oval(65,73,10,10,'#ffec9a');
   for(let i=20;i<=129;i+=3){const y=82+rand(5);r(i,y,3,94-y,ink)}
   r(20,87,110,8,'#846895');
   for(let i=0;i<30;i++)r(21+rand(105),88+rand(7),2+rand(4),1,'#ebb994');
   label('江上天气',97,62,11,pale)
  }else{
   r(20,51,110,44,'#e8cc9e');label('留　白',75,73,14,'#93614a');
   for(let i=0;i<109;i+=4){p(20+i,51,wood);p(20+i,94,wood)}
  }
  for(let i=0;i<3;i++){
   r(20+i*38,101,32,3,ink);
   for(let j=0;j<8;j++)r(20+i*38,108+j*4,23+rand(10),1,'#8a6c55')
  }
  // 七秒的磁带搁在下一格。没有把本人姓名印上纸面。
  r(166,13,90,50,ink);panel(162,10,90,49,'#393555','#77789f','#131632');
  r(168,15,78,36,'#cf8f5c');r(168,15,78,9,pale);r(168,48,78,4,rust);
  label('B   /   0 7 s',206,20,8,ink);
  for(const x of [183,231]){oval(x,36,10,10,ink);oval(x,36,5,5,'#e5debf');oval(x,36,3,3,ink)}
  r(195,32,24,8,ink);r(196,34,22,4,'#ad8263');r(201,34,13,4,straw);
  // 回形针、蜡笔和折线。
  for(let i=0;i<2;i++)path(i?'#f6d680':ink,258+i,18,265+i,18,265+i,41,256+i,41,256+i,22,261+i,22,261+i,36);
  r(146,71,129,75,ink);panel(143,67,128,75,m==='h'?'#ded3a0':'#fff1c4',pale,'#be895b');
  poly(m==='s'?'#ebc37f':'#e0bb8a',145,69,269,69,209,108);
  path('#a97759',145,69,209,108,269,69);
  line(145,138,190,98,'#b78d6a');line(269,138,225,98,'#b78d6a');
  if(m){
   const color=m==='s'?rust:green;
   r(167,107,81,23,color);r(169,109,77,19,straw);label(m==='s'?'站方代转':'留柜自取',208,119,13,color);
   if(m==='s'){
    r(246,73,16,19,pale);r(248,75,12,15,rust);
    path(straw,249,83,253,78,257,83,253,86,249,83)
   }else{
    panel(182,62,51,17,jade,straw,green);label('凭号领取',208,71,10,ink)
   }
  }else label('？',208,118,16,'#8a5b4c');
  line(10,143,47,122,ink,5);line(10,142,47,121,rust,4);line(10,141,47,120,warm);poly(pale,47,120,55,117,49,125);
  p(55,117,ink)
 }
 function showDraft(frame){
  const {public:p,envelope:m}=S.story;
  const printed=W.paperCanvas(284,155);
  table(printed);
  for(const c of frame.querySelectorAll('[data-rv-print]')){
   const isPublic=c.dataset.rvPrint==='public';
   c.getContext('2d').drawImage(printed,isPublic?0:-142,0);
   c.setAttribute('aria-label',isPublic?(p==='c'?'报上排入文字勘误':p==='x'?'照片栏换成江上天气':'报纸留白'):
    (m==='s'?'信封盖上站方转交戳':m==='h'?'信封露出旧号存取联':'七秒装袋，待选去处'))
  }
  for(const btn of frame.querySelectorAll('.rvStrip')){
   btn.setAttribute('aria-pressed',String(S.story[btn.dataset.act]===btn.dataset.val))
  }
  const actions=frame.querySelector('.rvLayoutActions');
  actions.querySelector('[role=status]').textContent=!(p||m)?'点纸条，或按住标题拖到上方。':[
   p==='c'?'凭版号能翻回旧帖':p==='x'?'问路的人查不到地名':'报纸待定',
   m==='s'?'今晚到手，想听再听':m==='h'?'只发通知，等她来领':'信封待定'
  ].join('　·　');
  frame.querySelector('[data-act=edSample]').disabled=!p;
  frame.querySelector('[data-act=edPacket]').disabled=!m;
  actions.querySelector('[data-act=clearDraft]').disabled=!(p||m);
  actions.querySelector('[data-act=preview]').disabled=!(p&&m)
 }
 Q.updateEdition=()=>{
  const frame=paper.querySelector('.rvComposing');
  if(!frame)return;
  const focus=document.activeElement;
  showDraft(frame);
  if(focus?.disabled)focusChoice(frame.querySelector('.rvStrip'));
  persist()
 };
 Q.modules.push({letter(id){
  if(id==='checked'){
   const link=paper.querySelector('.rvLeaf [data-act=mail][data-val=checked]');
   if(link)link.textContent=callText()
  }
 },hydrate(host){
  const frame=host.querySelector('.rvComposing');if(!frame)return;
  showDraft(frame);
  // 鼠标、笔和手指共用一次指针捕获。原生拖放启动时会取消指针，不能并用。
  let held=null;
  for(const btn of frame.querySelectorAll('.rvStrip')){
   const leaf=btn.closest('.rvLeaf'),target=leaf.querySelector('header');
   const mine=e=>held?.btn===btn&&held.id===e.pointerId;
   const moved=e=>Math.hypot(e.clientX-held.x,e.clientY-held.y)>=(e.pointerType==='touch'?10:5);
   const over=e=>target.contains(document.elementFromPoint(e.clientX,e.clientY));
   let dragged=false;
   function clear(){
    held.copy?.remove();held=null;
    leaf.classList.remove('rvHover','rvOver')
   }
   Q.dragSurface(btn.querySelector('strong'));
   btn.onpointerdown=e=>{
    if(held||!e.isPrimary||e.button!==0)return;
    dragged=false;
    held={btn,id:e.pointerId,x:e.clientX,y:e.clientY};
    btn.setPointerCapture(e.pointerId)
   };
   btn.onpointermove=e=>{
    if(!mine(e)||!dragged&&!moved(e))return;
    if(!dragged){
     dragged=true;
     const copy=held.copy=document.createElement('span');
     copy.className='rvFlying';copy.setAttribute('aria-hidden','true');
     copy.textContent=btn.getAttribute('aria-label');
     frame.appendChild(copy);leaf.classList.add('rvHover')
    }
    const bounds=frame.getBoundingClientRect(),copy=held.copy,half=copy.offsetWidth/2;
    copy.style.left=Math.min(bounds.width-half,Math.max(half,e.clientX-bounds.left))+'px';
    copy.style.top=Math.min(bounds.height,Math.max(copy.offsetHeight,e.clientY-bounds.top))+'px';
    leaf.classList.toggle('rvOver',over(e))
   };
   btn.onpointercancel=btn.onlostpointercapture=e=>{if(mine(e))clear()};
   btn.onkeydown=e=>{
    if(e.key==='Escape'&&held?.btn===btn){dragged=true;clear();e.preventDefault()}
   };
   btn.onpointerup=e=>{
    if(!mine(e))return;
    dragged=dragged||moved(e);
    // 以松手时本栏的实物为准。拖回原处、跨栏、重复放置都不撤销已有决定。
    const place=dragged&&over(e)&&btn.getAttribute('aria-pressed')!=='true';
    clear();
    if(place)btn.click()
   };
   btn.onclick=e=>{
    // 捕获指针后，松手还会派发一次鼠标点击。键盘和上面的明确放置仍可通行。
    if(dragged&&e.detail){e.preventDefault();e.stopPropagation()}
   }
  }
 }});
 // 每一镜都带着自己的日期。放映后的电脑仍停在来信被收到的那一刻。
 const endings={
  cs:{path:'kiosk',door:'8 月 18 日清晨 · 去报亭',length:14,
   shots:[2.1,7.75,12.9],times:[4.4,9],
   marks:[['2023 / 08 / 17　22:21','失物版 · 3716'],['2023 / 08 / 18　清晨','西门报亭 · 她家窗边'],['2023 / 08 / 18　清晨','报亭玻璃前']],
   words:['每年八月都是那句「还找」。今晚，楼里换了句话。','三块五钉上勘误。她把那七秒放进了菜篮。','「爸，看这个『拍』。她找的是拍照的人。」']},
  xs:{path:'quietPier',door:'8 月 18 日薄暮 · 回长椅',length:15,
   shots:[2.1,7.1,14.5],times:[4.5,11.6],
   marks:[['2023 / 08 / 17　22:26','值班信箱'],['2023 / 08 / 18　薄暮','北栈长椅'],['2023 / 08 / 18　薄暮','北栈江边']],
   words:['回信只落在你的信箱里。旧楼没有动静。','晚报登的是江上天气。她又按了一次播放。','一截耳机线垂在长椅边。江风把它吹得轻轻晃。']},
  ch:{path:'archive',door:'2024 年 8 月 16 日 · 回看上午换联',length:15,
   shots:[2.6,7.5,14.4],times:[4.3,9.8],
   marks:[['2023 / 08 / 18　清晨','西门报亭'],['2024 / 08 / 16　20:16','失物版 · 3716'],['2024 / 08 / 16　回看上午','北栈资料室']],
   words:['三块五把下面压着的那份旧报，也改了一个字。','又是八月十六。楼里只多了这一行。','小汪把旧号誊到新联上。取件日那一格，留给她自己写。']},
  xh:{path:'quietPier',door:'8 月 18 日薄暮 · 去看江面',length:15,
   shots:[2,8,14],times:[4.6,9.4],
   marks:[['2023 / 08 / 18　07:42','茶馆 · 桃核的截图'],['2023 / 08 / 18　早上','北栈资料室'],['2023 / 08 / 18　薄暮','北栈江边']],
   words:['今天早上，桃核贴了一张 404。茶馆里又猜了起来。','有人来打听。小汪合上登记簿。「等她自己来。」','风从江面吹过来，空椅上的水痕干了一半。']}
 };
 // 画面中才能读到的字，也写进听读说明和纯网页的回访卡。
 const printLine=(k,i)=>({
  cs:['找着了。谢谢大家。','豆荚旁的随身听停在 00:00 / 00:07。'],
  xs:['我一直记得我没理她。原来我应了。'],
  ch:['','还找。'],
  xh:['截图右上角是 07:36，牌面上露出一张红桃七。']
 })[k][i]||'';
 function stillPlace(c,name,e){
  const place=W.scenery[name];
  for(const layer of ['back','front'])place.paint(c,{...e,layer})
 }
 function workstation(c,k,t){
  const {r,p,panel,grad,label,line,oval,rand}=W.ink(c,816);
  const forum=k==='cs'||k==='ch',late=k==='ch',rumor=k==='xh';
  const rim='#211d3f',blue='#33436d',card='#fcf7dc',rust='#ad4137';
  r(0,0,480,270,grad(0,270,rumor?'#527ca1':'#171938',rumor?'#e5af86':'#4c4575','#341e36'));
  for(let i=0;i<42;i++){
   const x=rand(480),y=80+rand(84);
   r(x,y,18,120,'#231a438c');
   for(let j=0;j<6;j++)r(x+4,y+5+j*7,3+rand(9),2,j%3?'#b9786550':'#f4c38478')
  }
  r(0,210,480,60,'#4e2941');
  for(let i=0;i<18;i++)r(rand(480),210+rand(52),13+rand(58),1,'#fd965633');
  panel(169,202,142,18,'#876757','#dbb490','#573448');
  panel(88,24,304,186,'#caa391','#ffdfac','#73444a');
  panel(98,34,284,161,'#211e40','#79484a','#ecc085');
  r(102,38,276,153,grad(38,153,'#171740','#353762'));
  r(108,43,264,142,forum?'#e5ecfa':rumor?'#27635b':'#f9f2d5');
  r(108,43,264,21,rumor?'#484695':forum?'#235478':'#483868');
  label(rumor?'栖川茶馆 · 附图':forum?'栖川在线　／　失物与寻人':'值班信箱　／　仅你可见',120,54,11,card,'left');
  r(351,49,11,10,'#f0d7bf');line(354,51,358,56,blue);line(358,51,354,56,blue);
  if(forum){
   const years=late?[2022,2023,2024]:[2022,2023,2023];
   for(let i=0;i<3;i++){
    const y=74+i*35;
    if(i===2)r(114,y-2,251,32,'#fff2cf');
    const color=i===2?rust:blue;
    label(String(years[i]),121,y+13,14,color,'left');
    label(i===2&&!late?'08.17':'08.16',164,y+13,11,color,'left');
    label(i===2&&!late?'找着了。谢谢大家。':'还找。',205,y+13,i===2?15:13,i===2?rust:blue,'left');
    r(118,y+30,244,1,'#9bb1d2')
   }
  }else if(rumor){
   for(let i=0;i<4;i++)panel(122+i*11,77+i*8,30,44,'#584898','#c9bced','#322e73');
   panel(143,110,34,51,card,'#fff','#b48774');
   label('7',150,120,14,rust);label('♥',161,136,19,rust);
   panel(189,85,153,75,'#f5f1e6','#fff','#948878');
   label('404',264,109,23,rust);label('此人不存在',265,137,13,rim);
   r(108,170,264,15,'#babae1');label('07:36',320,54,11,card);
  }else{
   label('二两冰',126,83,13,rust,'left');r(125,97,215,1,'#b9a583');
   label('我一直记得我没理她。',126,114,15,rim,'left');
   label('原来我应了。',126,147,17,rim,'left')
  }
  for(let i=0;i<69;i++)r(108,44+2*i,264,1,'#1814370b');
  for(let i=0;i<9;i++)r(105+i*5,199,3,5,'#5d464d');
  oval(368,201,4,3,rim);p(368,201,'#c9ee98');r(366,200,4,2,Math.floor(t*2)%2?'#a5df8d':'#72c8b0')
 }
 function closeRegister(c,e,t){
  stillPlace(c,'archive',{...e,finale:false,ending:'xh',year:2023,phase:'morning'});
  const {r,panel,label,line,oval,path,poly,grad,rand}=W.ink(c,803);
  const q=Math.min(1,Math.max(0,(t-5.15)/2.15)),bend=Math.sin(Math.PI*q);
  const cover='#15514f',ink='#342338',gold='#f1c57d',paper='#ffefc8',red='#ab352c';
  r(0,0,480,270,'#1b10385b');
  // 木桌、未启封的自取件和压在它上面的登记簿。合上左页时，信封才露出来。
  r(89,57,314,160,'#23153677');
  panel(84,52,314,159,ink,'#d98e62',ink);
  r(86,54,310,148,grad(54,148,'#b56846','#d58b54','#94523d'));
  for(let i=0;i<134;i++){
   const x=87+rand(284),y=55+rand(146);
   r(x,y,2+rand(23),1,i%4?'#5c343539':'#ffc17d63')
  }
  for(let y=82;y<201;y+=29){r(87,y,309,1,'#723b3d');r(87,y+1,309,1,'#fdb478')}
  r(87,202,309,2,'#eb9557');r(88,204,306,4,'#733f3c');
  for(let j=0;j<3;j++){
   poly('#ffdd842b',111+j*43,54,130+j*43,54,222+j*43,202,201+j*43,202)
  }
  line(108,162,115,91,ink,6);line(107,161,114,90,red,4);line(106,159,113,91,'#f79368');
  poly(ink,104,162,110,163,106,172);poly(gold,105,161,109,162,106,169);
  r(110,95,8,4,gold);r(109,99,8,2,ink);
  r(131,99,91,59,'#30193366');panel(128,95,90,58,'#e6aa6e',paper,ink);
  poly('#f8d299',129,96,216,96,173,127);
  path('#994832',130,97,173,128,215,97);
  line(130,150,158,118,'#aa6546');line(215,150,187,118,'#aa6546');
  oval(173,127,8,7,'#783439');oval(173,126,7,6,red);oval(173,125,4,4,'#e6643e');
  r(135,100,24,13,paper);label('自取',147,106,10,ink);
  r(186,136,26,2,'#b47653');
  // 页边绕书脊转动。近侧缩短，书页鼓起，手指始终压在移动的边沿上。
  r(242,72,109,121,'#3319368f');
  panel(238,67,110,121,cover,'#80b493',ink);
  for(let j=0;j<3;j++)panel(239,71+j,105,111,ink,paper,'#b28b65');
  panel(239,69,104,112,paper,'#fff7da','#845d51');
  for(let j=0;j<9;j++){
   const y=83+j*11;
   r(244,y,94,1,'#94a7a3');r(248,y-5,13,2,'#95837c');
   r(272,y-5,25+(j%4)*5,2,'#998579')
  }
  for(const x of [266,320])r(x,75,1,99,'#a09188');
  const edge=238-Math.round(108*Math.cos(Math.PI*q)),w=Math.abs(edge-238),h=Math.round(9*bend);
  const left=Math.min(238,edge);
  r(237,68,4,117,ink);
  if(w>2){
   r(left+1,184-h,w,5+h,'#34233876');
   panel(left,67-h,w,118+h,q>.5?cover:'#f2daa8',q>.5?'#95c399':paper,ink);
   if(w>9){
    r(left+3,70-h,w-6,1,gold);r(left+3,181,w-6,1,gold);
    if(q<.5)for(let y=81-h;y<179;y+=11)r(left+4,y,w-8,1,'#8aa696');
    else{
     r(243,69-h,3,114+h,'#103836');
     for(let y=73-h;y<180;y+=6)r(248,y,1,3,'#9eac8b')
    }
   }
   if(q<.5)r(edge,68-h,2,114+h,'#be9360');
   else if(w>83){
    panel(254,95-h,66,39,paper,gold,'#ac745b');
    r(258,99-h,58,1,red);r(258,129-h,58,1,red);
    label('登记簿',287,114-h,16,cover);
    if(w>95){
     r(287,164,38,1,'#94bbaa');
     for(let j=0;j<3;j++)r(327+j*3,146,1,14,'#8bb191')
    }
   }
  }
  const x=edge+Math.round(42*Math.max(0,Math.min(1,(t-7.65)/1.1))),y=89-h;
  c.save();c.translate(x,y);
  poly('#2d19354a',-15,4,7,-28,35,-23,19,16,4,27,-7,27);
  const skin='#ffc98e',shade='#bf6650';
  poly(ink,-4,9,-7,-6,8,-30,31,-19,19,8,5,14);
  poly(shade,-3,8,-5,-6,9,-28,29,-18,18,8,5,12);
  for(const [a,b,len] of [[18,0,10],[12,2,15],[6,3,19],[0,2,17]]){
   line(a,b,a-5,b+len,ink,7);line(a,b,a-5,b+len,shade,5);
   line(a-1,b,a-6,b+len-2,skin,3);line(a-6,b+len-4,a-6,b+len-2,paper,2)
  }
  poly(skin,-9,0,-4,-10,9,-28,27,-17,18,3,7,5,-3,3);
  path(ink,-3,-12,-14,-3,-17,6,-12,8,-4,1);
  poly(shade,-5,-10,-13,-3,-16,5,-12,7,-2,1);
  poly(skin,-4,-11,-13,-3,-15,4,-11,4,-1,-3);
  line(-14,1,-14,4,paper,2);
  poly(ink,3,-25,31,-98,72,-98,33,-11);
  poly('#326d68',5,-26,33,-98,70,-98,32,-13);
  line(8,-31,35,-19,'#91a990',4);line(13,-44,40,-32,'#235253',2);
  line(44,-61,58,-94,'#458a76',4);line(23,-38,44,-92,'#235253',2);
  c.restore()
 }
 function pierTrace(c,kind,t,settled=false){
  const {r,path}=W.ink(c,20);
  if(kind==='xh'){
   for(const [x,w] of [[159,8],[171,17],[192,4],[204,7]]){
    r(x,186,settled?Math.ceil(w*.6):w,2,settled?'#bb796a':'#7c5269');r(x+1,186,w-3,1,'#db9792')
   }
   if(settled){
    for(let i=0;i<8;i++)r(288+i*5+Math.round(3*Math.sin(t*1.6+i)),106+i*4,5+i%3,1,'#fff1a3')
   }
  }else{
   const d=Math.round(2*Math.sin(t*2));
   path('#251d3c',204,189,205+d,200,209+d,206,213+d,205,215,201,213,189);
   r(213,188,3,2,'#ffd692')
  }
 }
 // 已见片尾的副本只从该支剧本与播放头绘制，拒用当前场景的任务物件和来信。
 // 玻璃里的勘误跟窗边的菜篮在同一个早晨。信已经交到她手上，不替她按下播放。
 let basketFront;
 function kitchen(c,t){
  const {r,p,oval,line,path,poly,grad,panel,label,rand}=W.ink(c,818);
  const ink='#392540',wood='#9d5144',honey='#eea356',cream='#fff1b8',gold='#ffd37b';
  const green='#38593d',leaf='#96bd43',sun='#e9f589';
  r(0,0,272,270,grad(0,270,'#97cfd3','#fbe294','#fca064'));
  // 纱窗外，楼顶的水箱和早船的白线。
  oval(207,37,20,20,'#fffbb9');
  for(let i=0;i<18;i++){
   const x=17*i,y=58+rand(19);
   r(x,y,18,38,'#c58872');r(x+1,y,17,24,'#dfa06d');r(x+9,y-4,6,4,'#bc7b6f');
   for(let j=0;j<3;j++)r(x+3+j*5,y+5,3,4,'#795e68')
  }
  r(0,83,272,36,'#659999');
  for(let i=0;i<95;i++)r(rand(272),84+rand(30),3+rand(8),1,i%4?'#bfe0bf':'#ffe795');
  r(0,25,272,6,'#7b534f');r(0,25,272,2,cream);
  for(const x of [14,174,253]){
   r(x,0,11,101,wood);r(x+1,0,7,101,honey);r(x+6,0,2,101,cream)
  }
  r(0,96,272,28,wood);r(0,96,272,3,cream);r(0,100,272,5,honey);
  r(0,112,272,158,grad(112,158,'#ae6352','#ce784e','#ef9553'));
  for(let i=0;i<190;i++)r(rand(272),115+rand(155),3+rand(20),1,i%3?'#723f4535':'#ffcc756c');
  for(let y=133;y<270;y+=35){r(0,y,272,1,wood);r(0,y+1,272,1,honey)}
  poly('#ffe78060',189,112,247,112,136,270,52,270);
  for(let i=0;i<7;i++)p((rand(272)+Math.floor(t*6))%272,rand(93),'#fff9d2');
  // 菜篮背面的藤圈和把手。远边的枝豆先露出一截。
  oval(129,233,130,15,'#7136488a');
  oval(136,163,113,49,ink);oval(136,162,111,48,gold);
  oval(136,163,106,44,wood);oval(136,164,103,40,'#623341');
  const arc=(x,y,w,color)=>{
   for(let i=0;i<=150;i++){
    const a=Math.PI*i/150;
    r(x+102*Math.cos(a),y-116*Math.sin(a),w,w,color)
   }
  };
  arc(129,150,13,ink);arc(130,151,10,wood);arc(131,151,7,honey);arc(131,151,2,cream);
  for(let x=110;x<163;x+=3){
   const y=34+Math.floor((x-136)**2/175);
   r(x,y,3,14,ink);r(x,y+1,2,11,'#b45743');r(x,y+2,2,3,'#ffab61')
  }
  function pod(x,y,dx,dy){
   const X=i=>x+dx*i,Y=i=>y+dy*i;
   line(x,y,X(3),Y(3),green,9);
   line(X(3)+4,Y(3)+4,X(3.45)+4,Y(3.45)+4,green,2);
   for(let i=0;i<4;i++)oval(X(i)+4,Y(i)+4,8,8,green);
   for(let i=0;i<4;i++){
    oval(X(i)+4,Y(i)+3,7,6,leaf);
    oval(X(i)+5,Y(i)+1,4,3,'#cbe56c');r(X(i)+4,Y(i)-1,4,1,sun)
   }
  }
  pod(60,142,-11,-9);pod(195,132,8,-12);pod(217,151,9,-10);
  // 信跟录音机一起落在豆荚之间。手只捏住信角。
  const u=Math.max(0,Math.min(1,(t-5.54)/1.26)),ease=u*u*(3-2*u);
  const rise=Math.max(0,Math.min(1,(t-6.73)/.68));
  const x=55+Math.round((1-ease)*12),y=78-Math.round((1-ease)*80);
  c.save();c.translate(x,y);
  r(5,6,151,102,'#28162e7a');
  panel(0,0,153,105,'#efbf73',cream,wood);
  poly('#ffe4a3',2,2,150,2,76,48);
  path('#b67552',2,2,76,48,150,2);
  r(5,6,63,19,'#a3353a');r(6,7,61,17,'#fff3bc');label('本人收',36,15,13,'#a3353a');
  // 随身录音机，计时停在带头。
  panel(17,29,125,89,'#34344b','#efb56f',ink);
  panel(21,33,117,50,'#50647a','#9aa8a7','#293144');
  r(26,38,106,17,'#213239');label('00:00 / 00:07',79,47,12,'#d6f698');
  r(26,59,106,20,ink);r(29,61,99,15,'#cd7948');
  for(const a of [46,109]){
   oval(a,69,7,7,ink);oval(a,69,4,4,'#f2d5a5');oval(a,69,2,2,ink)
  }
  r(61,65,33,7,'#502e40');r(64,66,23,5,'#fcd788');
  for(let i=0;i<4;i++)panel(24+i*28,86,26,14,'#8c8ea1','#dad1bb',ink);
  poly(ink,32,88,32,98,42,93);r(62,90,6,6,ink);r(90,90,2,6,ink);r(94,90,2,6,ink);
  oval(120,93,3,3,'#b84640');
  if(rise<1){
   c.translate(Math.round(47*rise),-Math.round(117*rise*rise));
   poly('#863f41',121,-13,125,-21,158,-41,168,-70,210,-70,208,-12,173,10,162,18,154,25,149,21,144,16,139,9,121,13,115,11,111,6,112,0);
   poly('#f3a368',113,2,123,-10,144,-19,164,-41,201,-28,193,-9,164,10,158,22,154,20,146,1,133,9,117,12,113,8);
   poly('#ffca82',113,2,128,-14,146,-24,161,-44,175,-30,144,-6,135,3,117,8,113,6);
   oval(122,4,6,4,'#ffe1a5');
   poly(ink,153,-49,166,-100,226,-100,217,-54,200,-13);
   poly('#337576',155,-50,168,-100,224,-100,215,-55,200,-16);
   line(155,-50,198,-18,'#7bcdb4',3)
  }
  c.restore();
  pod(19,146,10,8);pod(76,176,-9,-11);pod(230,144,-10,10);
  pod(178,180,14,-3);pod(49,172,13,0);
  // 交错的竹篾在篮沿下收窄。
  if(!basketFront){
   basketFront=document.createElement('canvas');
   basketFront.width=229;basketFront.height=83;
   const strip=W.ink(basketFront.getContext('2d')).p;
   const bow=(x,w)=>Math.round(17*(1-((x-136)/w)**2));
   for(let j=0;j<64;j++){
    const w=113-Math.floor(j/3);
    for(let a=-w;a<=w;a++){
     const x=136+a,y=164+j+bow(x,w);
     const xx=Math.round(a*113/w)+120,b=Math.floor(j/7),stripe=(Math.floor(xx/11)+b)%2;
     strip(x-22,y-163,Math.abs(a)===w||j>61?ink:j<8?(j===0?ink:j<3?cream:j>6?wood:xx%9<2?wood:honey):
       j%7===0||xx%11===0?'#813a38':j%7===1?stripe?gold:honey:stripe?'#d57b3f':j%7>5?'#973e36':'#ae5736')
    }
   }
  }
  c.drawImage(basketFront,22,163);
  for(const x of [35,228]){
   panel(x,160,10,21,wood,honey,ink);
   for(let n=0;n<5;n++)r(x-1,163+n*3,12,2,n%2?gold:'#e08152')
  }
  pod(12,242,12,1);oval(97,257,6,4,green);oval(98,256,5,3,leaf);p(100,255,cream)
 }
 function morningPair(c,e,t){
  const u=Math.min(1,Math.max(0,(t-4.88)/.76)),q=u*u*(3-2*u);
  c.save();c.translate(-Math.round(153*q),0);
  stillPlace(c,'kiosk',{...e,ending:'cs',year:2023,phase:'morning',t:Math.max(0,t-2)});
  c.restore();
  if(!q)return;
  c.save();c.translate(480-Math.round(272*q),0);
  kitchen(c,t);
  c.fillStyle='#372442';c.fillRect(-4,0,6,270);
  c.fillStyle='#ffe789';c.fillRect(-2,0,2,270);
  c.restore()
 }
 function project(c,opts,i){
  const {ending:k,t}=opts;
  const e={...opts,layer:'back',finale:true,people:true,noActor:true,level:6,flags:{},done:{},tasks:{}};
  c.save();c.imageSmoothingEnabled=false;
  if((i===0&&k!=='ch')||(i===1&&k==='ch'))workstation(c,k,t);
  else if(k==='cs'&&i===2)W.filmGlass(c,Math.min(1,Math.max(0,(t-9.12)/1.63)));
  else if(k==='cs')morningPair(c,e,t);
  else if(k==='ch'&&!i){
   stillPlace(c,'kiosk',{...e,ending:'cs',year:2023,phase:'morning',t:7.8+t})
  }else if(k==='ch')stillPlace(c,'archive',e);
  else if(k==='xh'&&i===1)closeRegister(c,e,t);
  else{
   const sec=k==='xs'?t-1.2:Math.min(13.8,Math.max(0,(t-9.4)*2.12));
   W.lastPier(c,{...e,t:sec});
   if(i===2&&(k==='xh'||sec>=12.2))pierTrace(c,k,t)
  }
  c.restore()
 }
 W.filmButton=k=>key('archiveFilm:'+k,endingNames[k],'rvSavedReel','aria-label="重看片尾 · '+esc(endingNames[k])+'"');
 W.shelfFilms=()=>[...seenEndings].filter(k=>owns(endings,k)).map(W.filmButton);
 W.moves.archiveFilm=k=>{
  if(!owns(endings,k)||!seenEndings.has(k)||S.guest||practice)return;
  const copy=endings[k],onShelf=!dlg.open&&!!W.current(),onPage=!dlg.open&&!W.current(),still=W.still();
  const trigger=document.activeElement;
  modal('回访册　/　'+endingNames[k],`<figure class="rvCopyBox">
   <canvas id="rvCopy" width="480" height="270" role="img"></canvas>
   <figcaption><span id="rvCopyMark"></span><strong id="rvCopyWords" role="status"></strong></figcaption></figure>
   <div class="rvCopyControls"><button class="tool" id="rvCopyBack">上一幕</button>
   ${still?'':'<button class="tool" id="rvCopyPlay">暂停</button>'}<button class="tool" id="rvCopyNext">下一幕</button>
   <button class="primary" id="rvCopyDone">${onShelf?'放回书架':onPage?'回到回执':'放回存档册'}</button></div>`,'big rvProjector');
  const canvas=$('rvCopy'),ctx=canvas.getContext('2d');
  const play=$('rvCopyPlay'),previous=$('rvCopyBack'),next=$('rvCopyNext');
  const env={ending:k,still:false,year:k==='ch'?2024:2023,phase:k[0]==='x'?'dusk':'morning'};
  let at=0,pos=0,rolling=!still,then=0,frame=0;
  const live=()=>dlg.open&&canvas.isConnected&&!S.guest&&!practice;
  function paintCopy(){
   project(ctx,{...env,t:still?copy.shots[at]:pos},at);
   const mark=copy.marks[at].join('　·　');
   if(canvas.dataset.mark!==mark){
    canvas.dataset.mark=mark;
    canvas.setAttribute('aria-label',mark+'　'+printLine(k,at));
    $('rvCopyMark').textContent=mark+'　·　'+(at+1)+' / 3'
   }
   const words=$('rvCopyWords');
   if(words.textContent!==copy.words[at])words.textContent=copy.words[at];
   previous.disabled=at===0;
   next.textContent=at===2?'从头看':'下一幕';
   if(play)play.textContent=rolling?'暂停':pos>=copy.length?'重放':'继续'
  }
  function update(now){
   frame=0;
   if(!live()||!rolling||document.hidden)return;
   if(!then||now-then>=64){
    if(then)pos=Math.min(copy.length,pos+Math.min(.18,(now-then)/1000));
    then=now;
    at=pos>=copy.times[1]?2:pos>=copy.times[0]?1:0;
    if(pos>=copy.length)rolling=false;
    paintCopy()
   }
   if(rolling)frame=requestAnimationFrame(update)
  }
  function run(){
   if(!frame&&live()&&rolling&&!document.hidden)frame=requestAnimationFrame(update)
  }
  function stop(){
   cancelAnimationFrame(frame);frame=0;then=0
  }
  function move(to){
   stop();at=to;
   pos=rolling?(to?copy.times[to-1]:0):copy.shots[to];
   paintCopy();run()
  }
  if(play)play.onclick=()=>{
   stop();rolling=!rolling;
   if(rolling&&pos>=copy.length)move(0);
   else{paintCopy();run()}
  };
  next.onclick=()=>move((at+1)%3);
  previous.onclick=()=>{move(Math.max(0,at-1));if(!at)next.focus({preventScroll:true})};
  function visible(){if(document.hidden)stop();else run()}
  function dispose(){
   stop();document.removeEventListener('visibilitychange',visible);dlg.removeEventListener('close',dispose)
  }
  dlg.addEventListener('close',dispose);
  document.addEventListener('visibilitychange',visible);
  $('rvCopyDone').onclick=()=>{
   dispose();
   if(onShelf||onPage)shut();else storage();
   (onPage?trigger:(onShelf?W.panel:ins).querySelector('[data-w="archiveFilm:'+k+'"]'))?.focus({preventScroll:true})
  };
  paintCopy();run();
  (play||next).focus({preventScroll:true})
 };
 const valid=()=>!S.guest&&!practice&&owns(endings,S.ending);
 const reel=()=>endings[S.ending];
 let index=0,still=false,played=0;
 function fixed(){
  return W.still()
 }
 function subtitle(){
  return `<div class="rvFilm rvReel"><div class="rvDate">${esc(endingNames[S.ending])}　·　${index+1} / 3</div>
   <div id="rvSubtitle" role="status" aria-label="${esc(reel().words[index]+'　'+printLine(S.ending,index))}">${esc(reel().words[index])}</div>
   ${fixed()?main('stillFrame',index<2?'下一幕　›':'去收回执　›'):''}</div>`
 }
 function end(){
  if(W.current()===W.maps.finale)W.web()
 }
 function advance(){
  if(W.current()!==W.maps.finale||W.paused())return;
  if(index===2){end();return}
  index++;
  played=reel().times[index-1];
  W.hud();
  if(fixed())$('rvStory').querySelector('button')?.focus({preventScroll:true});
  if(S.ending==='xs')Q.audio?.tapeSwitch?.();
  else if(index===1&&S.ending==='ch')Q.audio?.door?.();
  else if(index===1&&S.ending==='cs')Q.audio?.snip?.()
 }
 let startAt=0;
 W.maps.finale={
  front:false,
  init(){
   index=played=startAt=0;still=fixed()
  },
  get water(){return S.ending?.[0]==='x'?.65:.1},
  whole:true,
  env:()=>({finale:true,noActor:true,year:S.ending==='ch'&&index?2024:2023,phase:S.ending[0]==='x'?'dusk':'morning'}),
  header:()=>W.keycap(...reel().marks[index],key('leaveFilm','跳至回执')),
  story:subtitle,back:'pause',
  paint(c,e){
   // 减动效逐张看关键帧，不会自动切镜头。
   const opts={...e,t:fixed()?reel().shots[index]:played,still:false};
   project(c,opts,index)
  },
  tick(t){
   const dt=Math.max(0,t-startAt);startAt=t;
   if(still!==fixed()){still=fixed();$('rvStory').innerHTML=subtitle();W.redraw()}
   if(still)return;
   played+=dt;
   if(played>=reel().length){end();return}
   if(index<2&&played>=reel().times[index])advance()
  },
  key:advance
 };
 W.handlers.stillFrame=advance;
 W.handlers.leaveFilm=end;
 W.handlers.seeFilm=()=>{if(valid())W.moves.archiveFilm(S.ending)};
 W.curtain=()=>{
  if(!valid()||W.classic())return;
  W.enter('finale')
 };
 W.handlers.endShelves=()=>{
  if(!valid()||W.classic()||here().id!=='correction'||dlg.open)return;
  W.enter('room');W.act('curios')
 };
 W.revisit=()=>{
  if(!valid())return '';
  const {path,door,marks,words}=reel();
  const field=W.classic()?`<details class="rvPrintFrames" open><summary>回访 · 三个片刻</summary>
   ${words.map((line,i)=>'<p><time>'+marks[i][0]+'</time>　'+esc(line)+(printLine(S.ending,i)?'<br><b>'+printLine(S.ending,i)+'</b>':'')+'</p>').join('')}</details>`:'';
  const walk=W.classic()?b('settings','现场与显示设置','','jump'):key('walk:'+path,door,'tool')+key('past','回看 2008 年北栈','jump')+key('endShelves',Q.albumItems().length?'回阁楼摆纪念品':'回阁楼看陈列架','jump');
  return field+`<div class="rvReturnVisit">${walk}${key('seeFilm','重看片尾','jump')}${Q.endSlides?.()||''}</div>`
 };
 const alone=()=>S.ending==='xs';
 let reflection=-20,seat=null,dry=0,glint=false;
 // 近景借用同一片落日。长椅外侧没有人，石板缝里还存着一点水。
 const drops=[55,125,195,265];
 const poolEdge=[9,129,30,111,71,108,88,95,130,94,149,98,166,94,206,94,
  227,98,265,93,271,106,312,116,298,133,307,142,275,146,258,158,181,155,
  156,165,75,161,64,153,17,151,26,139,9,129];
 function clipPool(c){
  c.beginPath();
  for(let i=0;i<poolEdge.length;i+=2)c.lineTo(poolEdge[i],poolEdge[i+1]);
  c.clip()
 }
 function bankView(wire){
  const far=W.paperCanvas(),base=W.paperCanvas(320,180),c=base.getContext('2d');
  for(const layer of ['back','front'])W.pier(far.getContext('2d'),{
   year:2023,phase:'dusk',side:'',t:1,still:true,boat:0,people:false,level:0,flags:{},layer
  });
  const {r,oval,path,line,poly,grad,rand,pick,p}=W.ink(c,1818);
  const shade='#302142',light='#ffd590';
  function wood(y,h,side){
   const tone=side?'#9f5354':'#c47256';
   r(0,y,320,h+4,shade);r(0,y+2,320,h-2,tone);
   r(0,y+2,320,2,side?'#f49c71':light);
   r(0,y+h-3,320,3,side?'#753e55':'#9d5353');
   for(let i=0;i<56;i++){
    const x=rand(319),dy=y+5+rand(h-8);
    line(x,dy,x+5+rand(45),dy+rand(3)-1,pick(['#74374c60','#ffc07c77','#60264746']))
   }
   for(const x of [21,299]){
    oval(x,y+Math.floor(h*.54),5,4,'#6e3d49');
    oval(x,y+Math.floor(h*.54)-1,4,3,'#493251');
    r(x-2,y+Math.floor(h*.54)-3,4,1,light);p(x-3,y+Math.floor(h*.54)-2,'#e38766')
   }
  }
  if(!wire){
   c.drawImage(far,120,30,320,105,0,0,320,87);
   for(const x of [14,292]){
    r(x-2,26,18,88,shade);r(x,29,7,67,'#674250');r(x+1,29,2,66,'#c48568')
   }
   wood(40,18,true);wood(64,15,true);
   for(const y of [84,110,136])wood(y,25,false);
   r(0,139,320,18,'#ef985959');
   r(0,163,320,17,'#663955');r(0,166,320,11,'#834050');r(0,170,320,1,'#ac5453');
   for(const x of [0,302]){
    r(x,80,18,100,shade);r(x+3,82,11,80,'#543457');
    r(x+3,84,3,75,'#905969');r(x+4,83,10,3,'#e59873')
   }
   // 两枚老节疤，抹开水痕才看得清。
   for(const [x,y] of [[75,103],[216,126]]){
    oval(x,y,18,4,'#925055');oval(x,y,15,3,'#e79866');
    oval(x+3,y,9,2,'#b75e51');r(x-1,y-1,8,2,'#6b3749')
   }
  }else{
   r(0,0,320,180,grad(0,180,'#39294a','#855572','#a87577'));
   for(let i=0;i<3;i++){
    const x=-13+i*147;
    line(x,54,x-37,180,'#593955',3);line(x+3,54,x-34,180,'#c1847c')
   }
   for(const y of [63,99,167]){
    r(0,y,320,3,'#4f365a');r(0,y+3,320,1,'#eaa782')
   }
   for(let i=0;i<195;i++)r(rand(320),rand(175),1+rand(7),1,pick(['#ffd39655','#442e504d']));
   poly('#37284791',0,43,320,43,320,62,246,79,0,88);
   // 一洼浅水倒着映出站牌那头的天际线，石缝在水下仍然可见。
   poly('#463453',...poolEdge);
   c.save();clipPool(c);
   c.globalAlpha=.84;c.translate(0,174);c.scale(1,-1);
   c.drawImage(far,119,34,320,92,0,0,320,81);c.restore();
   path('#e3a282',...poolEdge);
   path('#ffde96',27,150,62,150,74,159,117,160);
   path('#ffcd91',232,155,258,156,269,147,288,146);
   for(let i=0;i<80;i++)r(39+rand(229),114+rand(36),2+rand(10),1,pick(['#ffd28d60','#77648a77']));
   for(const x of [34,267]){
    r(x,16,24,69,shade);r(x+3,24,9,59,'#5c3c5d');r(x+4,28,2,48,'#ae7075');
    r(x-5,79,34,8,shade);r(x-2,80,29,2,'#84506a')
   }
   wood(-5,21,false);wood(17,22,true);r(0,39,320,5,shade);
   path('#ffcb8c',172,93,180,94,191,93);r(177,93,7,2,'#fff2ac')
  }
  return base
 }
 // 线没动。水里的那一截随视线横移，两道碎光合拢时才看得出船头。
 function drawGlint(c,shift,joined,u,fold){
  const {r,path,line,poly,glow,oval}=W.ink(c);
  const cord=[[230,2],[224,8],[212,12],[208,18],[207,28],[204,44],[194,61],
   [187,68],[182,80],[180,90],[174,89],[169,82],[165,68],[158,44],[151,25],[151,4]];
  function cable(reflect){
   for(let i=1;i<cord.length;i++){
    const pt=([x,y])=>reflect?[x+shift,98+(90-y)*.66]:[x,y];
    const [x,y]=pt(cord[i-1]),[x2,y2]=pt(cord[i]);
    line(x,y,x2,y2,reflect?'#452a51':'#201b39',3);
    line(x,y+1,x2,y2+1,reflect?'#89536b':'#b57b83')
   }
  }
  cable(false);
  c.save();clipPool(c);cable(true);c.restore();
  r(176,91,7,2,'#ffe099');r(177+shift,98,7,2,'#fff1bb');
  for(let i=0;i<5;i++){
   const x=180+shift+Math.round((joined?1-u:1)*Math.sin(i*3.8)*16);
   r(x-23-i*5,106+i*9,16,1,'#ffdfac');r(x+14+i*4,108+i*9,12,1,'#c7d5d3')
  }
  if(!joined){
   oval(180+shift,99,4,2,'#ffb96c');r(178+shift,98,5,2,'#fff5c9');
   return
  }
  line(181,92,181,100,'#fff0ab',2);
  const x=218+Math.round(u*15),y=129+Math.round(Math.sin(u*Math.PI*2)*2);
  glow(x,y,29,'#ffdd7e75');
  // 只有亲手折过的那一边才显出书签的颜色。帆、红船底和小旗都只在水里。
  poly(fold?.bottom?'#c24848':'#fecc78',x-22,y,x+23,y,x+13,y+9,x-10,y+9);
  poly(fold?.bottom?'#ff9360':'#ffeeb6',x-22,y,x-11,y+8,x+4,y+7);
  if(fold?.top){
   r(x-1,y-17,2,19,'#483853');
   poly('#fffbd9',x-2,y-15,x-2,y,x-18,y);
   poly('#ffc784',x+2,y-14,x+16,y,x+2,y);
   if(fold.tucked){
    poly('#b13e49',x,y-18,x+12,y-16,x,y-12);
    line(x-15,y+6,x+15,y+6,'#ffba84');
    for(let k=-18;k<14;k+=10)path('#9de3cf',x+k,y+15,x+k+5,y+13,x+k+10,y+15)
   }
  }else{
   poly('#ffefc8',x-13,y,x+2,y-10,x+16,y);
   poly('#e69e78',x+2,y-10,x+3,y,x+16,y)
  }
  path('#fff9d3',x-24,y-1,x+3,y+3,x+24,y-1);
  r(x-20,y+10,35,1,'#a7d0d6');r(x-10,y+12,17,1,'#ffda87');
  // 最后经过的是两盏车灯。手松开就能回去，不必等灯过桥。
  if(u>.48&&u<1){
   const head=Math.round(250-(u-.48)*388);
   for(const k of [head,head+7]){glow(k,111,6,'#fff4ad77');r(k,111,3,1,'#fffbd6')}
  }
 }
 const waterMarks=[
  [-30,-6,-20,-10,-14,-14,6,-14,23,-10,30,-6,26,0,18,5,22,9,9,15,-7,15,-24,11,-30,6,-30,-6],
  [-32,1,-27,-5,-13,-8,-4,-15,16,-14,28,-10,30,-4,21,5,8,7,3,16,-9,17,-29,11,-32,1],
  [-29,2,-27,-8,-21,-13,-4,-13,5,-17,14,-15,26,-4,29,5,20,13,11,12,3,20,-14,17,-29,10,-29,2],
  [-31,0,-25,-7,-11,-9,-4,-13,14,-12,30,-7,28,4,15,8,8,14,-5,13,-18,6,-27,8,-31,0]
 ];
 function drawBoard(c,mask,hx,done){
  const {r,p,oval,poly,path,rand}=W.ink(c,84);
  drops.forEach((x,i)=>{
   const y=115+(i%2?4:-6);
   if(!(mask&(1<<i))){
    const shape=waterMarks[i].map((n,j)=>n+(j%2?y:x));
    poly('#673354bb',...shape);path('#884454',...shape);
    path('#f1a06c',...shape.slice(-12));path('#ffdc91',...shape.slice(-10,-6));
    for(let k=0;k<5;k++)r(x-17+(i*15+k*12)%23,y-7+k*4,9+(k+i)%7,1,k%2?'#b9727688':'#4d274c63');
    const a=x-8+i*3;
    r(a-9,y-8,14,1,'#e2958b');r(a,y-9,7,2,'#ffcb88');r(a+12,y-4,6,1,'#ffcb88')
   }
   for(let j=0;j<3;j++){
    const a=x-22+rand(44),b=i%2?91+rand(5):142+rand(10);
    oval(a,b,2,2,'#79475a');r(a-1,b-1,3,1,'#fdc38a');p(a-1,b-1,'#ffedba')
   }
  });
  for(const y of [109,135]){r(15,y,290,2,'#4d2c49');r(15,y+2,290,1,'#efa372')}
  // 手帕边上的两股蓝线始终顺着木纹，折角留给指尖。
  const x=done?276:Math.round(hx),y=done?157:136;
  oval(x,y+10,32,8,'#49204173');
  poly('#3a384f',x-25,y-11,x+23,y-15,x+32,y+12,x-20,y+17);
  poly('#f3e6bf',x-23,y-10,x+22,y-13,x+30,y+10,x-19,y+15);
  for(let d=-13;d<=17;d+=10)path('#9db4ab',x+d,y-10,x+d+5,y+12);
  for(const d of [-6,-3,8])path('#5e8995',x-20,y+d,x+22,y+d-3);
  poly('#afc9c1',x-23,y-10,x-19,y+14,x-8,y+5);
  path('#fff9df',x-23,y-10,x-8,y+5,x-18,y+13);
  r(x+14,y+4,3,3,'#c84a45');r(x+16,y+5,3,3,'#be5145')
 }
 function dryPlace(mask){
  return mask===15?'整张椅面都干了':(mask&3)===3?'左边干了':(mask&12)===12?'右边干了':'中间干了'
 }
 // 倒影和干座只属于眼前这一次北栈。书签仍要回到自己的校对席亲手折。
 function byBench(wire){
  const branch=wire?'xs':'xh';
  if(W.current()!==W.maps.quietPier||seat||!valid()||S.ending!==branch)return;
  const fold=wire&&S.tasks.dawn==='xs'&&S.tasks.edition?.branch==='xs'?S.tasks.edition:null;
  const letter=S.tasks.dawn!=='xs'?'回校对席看信':fold?.tucked?'看夹好的纸船':fold?'接着折书签':'回去折书签';
  const button=(name,text,label=text)=>`<button type="button" data-bank="${name}" aria-label="${label}">${text}</button>`;
  const label=wire?'椅边垂着一截耳机线。左右拖动、点按或用左右箭头挪动倒影。':
   '四块水痕，抹干挨着的两块。拖动、点按，或用左右箭头选位置，按空格擦。';
  const hands=button('left','←',wire?'向左挪倒影':'手帕向左')+
   (wire?'':button('wipe','擦这里'))+button('right','→',wire?'向右挪倒影':'手帕向右');
  const end=(wire?button('letter',letter):'')+button('again',wire?'再看一次':'再试一次')+
   key('resume',wire?'回岸上':'收起手帕');
  let pos=-4,place=1,mask=0,done=false,drag=null,frame=0;
  W.pop(wire?'椅脚下的倒影':'留个干座',
   `<canvas width="320" height="180" tabindex="0" role="application" aria-label="${label}" aria-describedby="bankLine"></canvas>
    <div class="bankWords"><div class="bankLine" id="bankLine" role="status"></div>
    <div class="bankActions bankHands">${hands}</div>
    <div class="bankActions bankEnd" hidden>${end}</div></div>`,'rvBank',{
    close(){cancelAnimationFrame(frame);drag=null;W.panel.classList.remove('rvBank')},
    key(e){
     if(e.target!==canvas||done||drag)return;
     const action={ArrowLeft:'left',ArrowRight:'right',Enter:'wipe',' ':'wipe'}[e.key];
     if(!action||wire&&action==='wipe')return;
     e.preventDefault();if(!e.repeat)act(action)
    }
   });
  const panel=W.panel,canvas=panel.querySelector('canvas'),c=canvas.getContext('2d'),base=bankView(wire);
  const words=panel.querySelector('.bankLine'),tools=panel.querySelector('.bankHands'),finish=panel.querySelector('.bankEnd');
  const live=()=>valid()&&S.ending===branch&&W.current()===W.maps.quietPier&&canvas.isConnected;
  function draw(u=1){
   c.drawImage(base,0,0);
   if(wire)drawGlint(c,16*(drag?.pos??pos),done,u,fold);
   else drawBoard(c,drag?.mask??mask,drag?.x??drops[place],done)
  }
  function settle(){
   const start=performance.now();
   let last=0;
   function calm(t){
    if(!live())return;
    const u=W.still()||document.hidden?1:Math.min(1,(t-start)/2700);
    if(t-last>=65||u>=1){draw(u);last=t}
    if(u<1)frame=requestAnimationFrame(calm);
    else words.textContent=fold?.tucked?'红旗晃了晃。桥上的车声又近了。':'像一只纸船。桥上的车声又近了。'
   }
   frame=requestAnimationFrame(calm)
  }
  function update(first=false){
   done=wire?pos===0:!!(mask&(mask>>1));
   tools.hidden=done;finish.hidden=!done;
   if(!done){
    if(wire)words.textContent=first?'左右挪动水里的线影，接上垂下的那一头。':
     '线影还在'+(pos<0?'左':'右')+'边。再挪一点。';
    else{
     const here=['最左边','中间偏左','中间偏右','最右边'][place];
     words.textContent=first?'顺着木纹擦过两块相邻的水痕。':
      mask&(1<<place)?here+'干了。往旁边再抹一点。':here+'这块还湿着。'
    }
    draw();return
   }
   if(wire){
    glint=true;
    words.textContent=fold?.tucked?'你折的那只纸船。连小红旗都像。':
     fold?.top&&!fold.bottom?'上面那道折痕，在水里成了船帆。':
     fold?.bottom&&!fold.top?'水里那抹红，像你折出的船底。':'风歇了。两道水纹合成一只小船。';
    if(W.still())draw();else{draw(0);settle()}
   }else{
    dry=mask;
    words.textContent=dryPlace(mask)+'，留给下一个歇脚的人。';
    draw()
   }
   W.redraw();canvas.focus({preventScroll:true})
  }
  function act(action){
   if(!live()||drag)return;
   if(action==='again'&&done){
    cancelAnimationFrame(frame);
    pos=-4;place=1;mask=0;glint=false;dry=0;
    update(true);W.redraw();canvas.focus();return
   }
   if(action==='letter'&&wire&&done){
    W.web('correction',{fromScene:'quietPier'});
    // 还没拆的晨信只定位，由玩家决定什么时候读，不在江边翻日历。
    focusChoice(paper.querySelector('.ed-visit button:enabled')||paper.querySelector('[data-act=dawnRead]'));
    return
   }
   if(done)return;
   if(action==='wipe'&&!wire)mask|=1<<place;
   else if(action==='left'||action==='right'){
    const dx=action==='left'?-1:1;
    if(wire)pos=Math.max(-5,Math.min(5,pos+dx));
    else place=Math.max(0,Math.min(3,place+dx))
   }else return;
   update()
  }
  for(const btn of panel.querySelectorAll('[data-bank]'))btn.onclick=e=>{
   e.stopPropagation();act(btn.dataset.bank)
  };
  // 抬手才落定。持住手帕时把两次采样之间的木纹也擦过，快划不漏水痕。
  function point(e){
   const b=canvas.getBoundingClientRect();
   return {x:(e.clientX-b.left)*320/b.width,y:(e.clientY-b.top)*180/b.height}
  }
  function follow(e){
   const {x,y}=point(e);
   if(wire){
    const step=Math.abs(x-drag.start)>5?pos+Math.round((x-drag.start)/16):Math.round((x-180)/16);
    drag.pos=Math.max(-5,Math.min(5,step))
   }else{
    if(y>=73&&y<=163){
     const a=Math.min(x,drag.x),b=Math.max(x,drag.x);
     drops.forEach((center,i)=>{if(center>=a-32&&center<=b+32)drag.mask|=1<<i})
    }
    drag.x=Math.max(28,Math.min(289,x))
   }
  }
  Q.dragSurface(canvas);
  canvas.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||done||!live())return;
   canvas.focus({preventScroll:true});
   const {x}=point(e);
   drag={id:e.pointerId,start:x,x,mask,pos};
   canvas.setPointerCapture(e.pointerId);
   if(!wire){follow(e);draw()}
  };
  canvas.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return;
   follow(e);draw()
  };
  canvas.onpointerup=e=>{
   if(drag?.id!==e.pointerId||!live())return;
   follow(e);
   if(wire)pos=drag.pos;
   else{mask=drag.mask;place=Math.max(0,Math.min(3,Math.round((drag.x-55)/70)))}
   drag=null;update()
  };
  canvas.onpointercancel=canvas.onlostpointercapture=e=>{
   if(drag?.id===e.pointerId){drag=null;draw()}
  };
  update(true);canvas.focus({preventScroll:true})
 }
 W.handlers.liftGlint=()=>byBench(true);
 W.handlers.drySeat=()=>byBench(false);
 // 再访时只见垂下的线。她按播放的那一刻留在片尾，旧票也不从照片里取出来。
 function looseWire(c,t){
  const {r,p,path}=W.ink(c);
  path('#302044',196,188,199,187,204,188,204,190);
  r(194,186,5,3,'#302044');r(195,186,3,1,'#d7b69a');r(191,187,3,1,'#ffe5a0');
  r(212,186,5,4,'#302044');r(212,186,4,2,'#e77859');p(213,186,'#ffd77c');
  const d=Math.round(2*Math.sin(t*2));
  path('#e3a699',204,192,205+d,197,206+d,200);
  p(212+d,205,'#f2c5a2')
 }
 function sitByWater(c,e,t){
  const {r,p,oval,path,line,windowBox}=W.ink(c);
  const ink='#211933',pants='#394373',x=alone()?165:217;
  // 膝盖伸出座板，前脚落地，后脚轻轻点一下。另一端的耳机线或水痕仍然看得见。
  const up=e.still?0:Math.max(0,Math.round(1.3*Math.sin(t*1.7)));
  oval(x+4,192,12,2,'#3e204c91');oval(x+10,203,11,2,'#251b4373');
  for(const [knee,foot,height] of [[11,13,201-up],[6,6,203]]){
   line(x-3,188,x+knee-2,190,ink,5);line(x+knee-2,190,x+foot-2,height-4,ink,5);
   line(x-2,189,x+knee-1,191,pants,3);line(x+knee-1,191,x+foot-1,height-4,pants,3);
   line(x,189,x+knee,191,'#776e98');
   r(x+foot-2,height-3,7,4,ink);r(x+foot-1,height-3,4,2,pants);
   r(x+foot-1,height-1,5,1,'#edbd99');p(x+foot+2,height-3,'#ffe28d')
  }
  // 沿用校对员的发梢、红领巾和背包。手从肩上弯到膝头，身子随呼吸微动。
  const lift=e.still?0:Math.round(.5+.48*Math.sin(1.16*t));
  windowBox(x-9,163,18,27,()=>W.actor(c,x,197-lift,{...e,look:'hero',dir:'right',walking:false}));
  path(ink,x+1,182-lift,x+3,184,x+7,186,x+8,189,x+3,189);
  line(x,184-lift,x+5,187,'#b65443',3);line(x,183-lift,x+4,186,'#f2a24b',2);
  line(x,183-lift,x+3,185,'#ffe28d');r(x+5,187,3,2,'#ffcc9e');p(x+7,188,'#f19e6c')
 }
 // 坐姿只属于这一次停留。沿用现场的绘图和水声，存档只记得来过长椅。
 function riseHint(){
  if(!seat)return;
  const {button}=seat;
  button.classList.remove('quiet');
  clearTimeout(seat.timer);seat.timer=setTimeout(()=>button.classList.add('quiet'),4200)
 }
 function getUp(focus=true){
  if(!seat)return;
  clearTimeout(seat.timer);
  window.removeEventListener('keydown',atBench,true);
  seat.button.remove();seat=null;
  W.root.classList.remove('rvSitting');
  if(!focus)return;
  W.redraw();
  const stop=$('rvStops').querySelector('[data-stop=bench]');
  (stop?.offsetWidth?stop:$('rvSites').querySelector('[data-spot=bench]')||W.root).focus({preventScroll:true})
 }
 function atBench(e){
  if(!seat||dlg.open||e.ctrlKey||e.altKey||e.metaKey)return;
  if(e.key==='Tab'){riseHint();return}
  // 截住行走和背包快捷键，避免在看不见的地点移动。浏览器本身的组合键仍可用。
  const k=e.key.toLowerCase();
  if(!['enter',' ','escape','e','arrowleft','arrowright','arrowup','arrowdown','a','w','s','d','b','n','m'].includes(k))return;
  e.preventDefault();e.stopPropagation();
  if(!e.repeat&&!['b','n','m'].includes(k))getUp()
 }
 W.maps.quietPier={
  layout:W.jetty,dir:'up',back:'web',water:.73,front:false,
  init(){reflection=-20;dry=0;glint=false},
  exit(){getUp(false);dry=0;glint=false},
  paint(c,e){
   const t=e.still?1:e.t;
   if(!alone()&&(e.t-reflection<12||e.still&&reflection>=0)){
    W.lastPier(c,{...e,still:false,t:e.still?6:e.t-reflection})
   }else for(const layer of ['back','front'])W.pier(c,{...e,layer});
   if(dry){
    // 不动原片里的空椅，只在当前现场露出已经抹过的座板。
    c.save();c.beginPath();c.rect(0,0,480,270);
    [[159,8],[171,17],[192,4],[204,7]].forEach(([x,w],i)=>{if(dry&(1<<i))c.rect(x,186,w,2)});
    c.clip('evenodd')
   }
   pierTrace(c,S.ending,t,!!W.flags().returnedBench);
   if(dry)c.restore();
   if(alone())looseWire(c,t);
   if(glint){
    const {r,path}=W.ink(c),x=209+Math.round(Math.sin(t*1.7));
    r(198,209,25,2,'#655076');r(203,211,15,1,'#d4867d');
    path('#ffe29a',x-5,208,x-2,210,x+2,210,x+5,208);r(x,208,2,1,'#fff2c4')
   }
   if(seat)sitByWater(c,e,t)
  },
  env:()=>({phase:'dusk',year:2023,side:'',boat:0,level:0,people:false,noActor:!!seat}),
  header:()=>W.keycap('2023 / 08 / 18　薄暮','北栈再访',W.actions()),
  spots:()=>[
   {id:'bench',label:'长椅',face:'up',main:alone(),act:()=>{
    const note=alone()?(glint?'椅脚下的船影在晃。那截耳机线还垂在原处。':
     '椅边垂着一截耳机线。拍照那天，你把红票放在了'+(S.side==='L'?'左':'右')+'端。'):
     dry?dryPlace(dry)+'。钉帽旁边，几颗水珠还亮着。':'长椅空着。木纹深的地方，还有几道没干透的水痕。';
    W.pop('靠江的一头',slip(note)+
     row(main('sitDown',alone()?'坐下来，听一会儿江水':'坐下，等江风吹过'),
      alone()?key('liftGlint',glint?'再看一次倒影':'看线的倒影'):key('drySeat',dry?'再抹一回':'擦擦椅上的水痕'),key('resume','沿江走走')))
   }},
   {id:'rail',label:'江面',face:'up',main:!alone(),act:()=>{
    W.pop('栏杆外头',slip(alone()?'对岸亮起灯。这里能听见桥上的车声，听不见长椅那头的耳机。':'落水的霞光像一排船窗。一阵风过来，窗子也跟着动了。')+
     row(alone()?main('seek:bench','去长椅'):main('seeWake','等一道波纹')+key('seek:bench','去长椅看看水痕'),key('resume','回岸上')))
   }},
   {id:'window',label:'停售的红票',face:'up',act:()=>W.examine('玻璃里面',alone()?'票价表还贴在原处。票样下面，有谁拿铅笔添了一只小船。':'玻璃上映着空椅，水痕却一点也映不出来。',alone()?key('readOwn','回电脑看昨晚的信 ↗'):key('page:rumor','回电脑看今晨的截图 ↗','','data-return'))},
   {id:'gate',label:'当年的检票口',face:'up',act:()=>W.examine('检票口','闭上眼，还能想起北栈收班前最后一刻的样子。',main('past','回看 2008 年北栈'))}
  ]
 };
 W.handlers.sitDown=()=>{
  if(W.current()!==W.maps.quietPier||seat||!valid())return;
  W.remember('returnedBench');W.dismiss(false);reflection=-20;
  const button=document.createElement('button');
  button.type='button';button.className='rvRise';button.dataset.w='standUp';
  button.innerHTML='<span>'+Q.inputHint('点任意处起身','点任意处起身　·　Esc')+'</span>';
  button.setAttribute('aria-label','起身，回到长椅边');
  button.setAttribute('aria-description','你坐在北栈长椅上。'+(alone()?'耳机线随风轻晃。':dry?'钉帽边有几颗水珠。':'椅上的水痕又浅了一点。')+'夕阳照在江上。按回车、空格或 Esc 起身。');
  seat={button};W.root.classList.add('rvSitting');W.root.append(button);
  button.onpointermove=riseHint;button.focus({preventScroll:true});riseHint();
  window.addEventListener('keydown',atBench,true)
 };
 W.handlers.standUp=()=>getUp();
 W.handlers.readOwn=()=>{
  if(!valid()||!alone())return;
  W.web('correction',{fromScene:'quietPier'});clickGeneral('mail','xs')
 };
 W.handlers.seeWake=()=>{
  if(W.current()!==W.maps.quietPier||alone())return;
  reflection=W.elapsed();W.remember('reflection');W.dismiss();W.note('你朝江心望去。')
 };
})();
