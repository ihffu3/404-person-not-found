// 发稿台的两张底联只在校对席显示。公开预览与实际游客页共用 visitorNotice。
(() => {
 'use strict';
 // 游客版只取公开决定。换信封、阅读私信或重看另一支片尾都不能改变报样。
 // 报亭和已存片尾使用交班时印出的原件，不随当前存档的公开选择改变。
 Q.correctionLines=Object.freeze(['原启事寻找的是拍摄者。','本报原图注所称','“疑似失踪”缺乏依据，','现撤回图注，向当事人致歉。']);
 Q.publicEdition=(stamped=false,trial='')=>{
  const s=S.story,kind=stamped?(trial||s.public):S.ending[0];
  if(kind==='c')return ['勘误 · 北栈旧闻',Q.correctionLines.join(''),'栖川晚报　·　原刊 2011.08.16　B4-0816-07'];
  if(kind==='x')return ['这页已经撤下','专题停止收录。旧网摘仍由原站保管。','栖川晚报　·　8 月 18 日读者版改登《江上天气》'];
  if(s.caption==='edit')return ['北栈停航当日，候船室外','暂不附图。','栖川晚报　·　纪念图栏'];
  if(s.caption==='wait'||s.heldDraft)return ['纪念图栏',s.caption==='wait'?'今日图说暂缓刊登。':'本栏暂未刊登。','栖川晚报　·　读者版'];
  return ['北栈，最后一班','读者征集　/　你还留着停航那天的照片吗？','栖川晚报　·　纪念图栏']
 };
 Q.visitorTitle=()=>Q.publicEdition()[0];
 Q.visitorSummary=()=>Q.publicEdition().slice(1).join('　');
 // 信封先到、清样未核时，向晚只指出她还能查的公开材料。
 Q.editionMissing=()=>{
  const c=S.clues,s=S.story;
  const missing=[
   [c.path,'ledger','核图栏交接簿'],[hasRead('seek')||c.cite,'seek','读失物版原启事'],
   [c.fold,'copies','核原刊和转载'],[c.cite&&s.caption,'topic',s.heldDraft?'重开压下的图说':'校对图说'],
   [c.proof,'proof','对照七格印样'],[c.consent,'relay',received('return')?'读本人回信':'查站方代转'],
   [positionOK(),'l62','核后窗机位'],[c.catalog,'register','查原带交接号'],
   [c.terms,'terms','核转交范围'],[c.sync&&c.cut,'deck',c.sync?'回到成片断点':'到电台核钟']
  ].filter(([done])=>!done);
  const line=c.cut&&!correctionReady()?'向晚把封好的信放回抽屉。「她的信我不抄。报上那几个字，还得拿原刊来核。」':
   !correctionReady()?'向晚把纸样翻回背面。报上的话，得先找出凭据。':'读者版校样已收。等转交件备齐，两边就能一起封口。';
  return `<section class="ed-wait"><p>${line}</p><div class="choices">${missing.map(([,id,t])=>id==='relay'&&received('return')?b('mail',t,'return','jump'):a(id,t+' ↗')).join('')||a('topic','看校对记录 ↗')}</div></section>`
 };
 const ready=()=>!S.guest&&!S.ending&&!practice&&here().id==='release'&&correctionReady()&&canSend();
 Q.editionDesk=()=>ready()?QCWorld.compose():'';
 Q.editionPreview=()=>{
  if(!ready()||!owns(endingNames,S.story.public+S.story.envelope))return '';
  return QCWorld.lastProof()
 };
 // 试读只翻眼前两张报样。版号能给夹着旧报的人一个准信，原刊也留着当年的引文。
 function morningIndex(){
  const {citation,detail}=R.source;
  return `<details class="ed-lookup"><summary>拿 ${esc(citation)} 查原刊</summary>
   <div><canvas width="268" height="86" aria-hidden="true"></canvas>
    <span>图注撤回。原文引自<br><b>${esc(detail.split('来处　')[1])}</b></span>
   </div></details>`
 }
 function drawIndex(c){
  const {r,p,line,oval,grad,panel,label,rand}=QCWorld.ink(c.getContext('2d'),24);
  const ink='#392739',wine='#aa302b',paper='#fff4cd',mat='#274552',light='#fffde5';
  r(0,0,268,86,grad(0,86,mat,'#4f7977',mat));
  for(let n=0;n<480;n++)p(rand(268),rand(86),n%2?'#13254130':'#dcffe51f');
  // 报摊压着的剪报与调出来的索引卡。红线只牵版号，不牵人名。
  r(13,9,109,73,'#1e2c35');r(9,5,109,73,'#e7c792');r(9,5,105,71,paper);
  r(14,9,93,2,ink);r(14,12,93,1,ink);label('B4',28,23,14,ink);
  label('2011.08.16',74,24,11,ink);r(14,31,93,1,ink);
  for(let y=35;y<69;y+=4)for(let x=16;x<=80;x+=32)r(x,y,21+rand(9),1,'#9b8261');
  const g=c.getContext('2d');g.save();g.translate(58,51);g.rotate(-.105);
  panel(-38,-12,76,25,'#ffe6af',wine,wine);r(-36,-10,72,1,wine);r(-36,10,72,1,wine);
  label('图注撤回',0,0,15,wine);g.restore();
  r(158,22,98,54,'#122e36');r(153,9,53,12,'#c57845');r(155,7,49,11,'#fdca79');
  r(152,17,101,55,'#d9a060');r(152,17,101,52,light);
  for(let y=26;y<66;y+=9)r(155,y,95,1,'#b5cac4');
  r(165,17,1,52,'#de9080');label('失物与寻人',208,32,13,ink);
  label('3716',208,53,20,'#17516a');
  const pins=[[107,25],[126,28],[136,39],[147,44],[159,43]];
  for(let i=1;i<pins.length;i++){
   const [x,y]=pins[i-1],[u,v]=pins[i];
   line(x,y+2,u,v+2,'#482a3299',2);line(x,y,u,v,'#ff6556',2)
  }
  for(const [x,y] of [pins[0],pins[4]]){
   oval(x+1,y+2,4,4,ink);oval(x,y,4,4,wine);oval(x,y-1,3,3,'#ed4f46');p(x-1,y-2,light)
  }
 }
 // 拆的是试装件。只在眼前的信封里换底纸，不取私人声轨，也不读写封版前存档。
 function drawEnvelope(c,send,opened){
  const {r,p,line,path,poly,oval,panel,label,grad,rand}=QCWorld.ink(c.getContext('2d'),73);
  const edge='#36293b',wood='#845248',cream='#ffedc4',milk='#fff8dd',fold='#dbac79';
  const red='#a63838',teal='#205453',dark='#1d3143',mint='#afd4bc',stamp=send?red:teal;
  r(0,0,300,126,grad(0,126,'#a76451','#674043',edge));
  for(let y=6;y<126;y+=28){r(0,y,300,1,edge);r(0,y+1,300,1,'#c17c5e')}
  for(let i=0;i<95;i++)r(rand(294),rand(126),rand(19)+3,1,i%2?'#ffddab24':'#1b102a30');
  // 半幅方格纸，桌边压着一枚红色铅笔头。
  r(0,13,38,109,edge);r(0,10,35,112,cream);
  for(let i=0;i<10;i++){r(0,18+i*10,33,1,'#c6c7ac');if(i<4)r(2+i*10,11,1,109,'#c6c7ac')}
  r(12,0,10,71,edge);r(13,0,8,64,red);r(14,0,2,65,'#f58b59');
  poly(edge,12,65,22,65,17,82);poly('#edc399',13,66,21,66,17,76);
  const x=opened?35:66,y=opened?37:17,w=166,h=92;
  if(opened){
   poly(edge,x,y,x+82,1,x+w,y);
   poly(fold,x+6,y,x+82,4,x+w-6,y)
  }
  r(x+2,y+3,w+2,h+2,edge);panel(x,y,w,h,'#edc585',cream,wood);
  if(opened){
   poly('#bb835e',x+2,y+2,x+w-2,y+2,x+83,y+54);
   path(wood,x+1,y+2,x+83,y+55,x+w-2,y+2)
  }
  poly('#f3d399',x+2,y+h-2,x+82,y+35,x+w-2,y+h-2);
  path('#bf8457',x+1,y+h-1,x+82,y+35,x+w-2,y+h-1);
  if(!opened){
   poly('#ffe7b9',x+1,y+1,x+w-2,y+1,x+82,y+56);
   path(wood,x+1,y+1,x+82,y+56,x+w-2,y+1);
   r(x+68,y+44,29,18,red);r(x+70,y+46,25,14,'#d55442');
   path(cream,x+76,y+53,x+80,y+56,x+88,y+50);
   r(x+42,y+66,80,21,stamp);r(x+44,y+68,76,17,cream);
   label(send?'站 方 转 交':'取 件 通 知',x+82,y+76,12,stamp);
   for(let i=0;i<12;i++)p(x+40+i*6,y+8,'#b17f59');
   return
  }
  if(send){
   // 短带的两个齿轮和透明磁窗。
   r(112,19,166,98,edge);panel(108,15,166,98,dark,'#697e94',edge);
   r(114,20,154,69,'#e9a55c');r(114,20,154,23,milk);
   label('乙 · 后窗     00:49 – 00:56',191,32,10,edge);
   for(let i=0;i<4;i++)r(114,71+i*4,154,3,i%2?red:'#ec7743');
   for(const x of [144,238]){
    oval(x,61,15,15,edge);oval(x,61,10,10,milk);oval(x,61,6,6,dark);
    for(const [dx,dy] of [[-7,0],[6,0],[0,6],[0,-7]])r(x+dx-1,60+dy,3,3,edge)
   }
   r(166,51,50,20,edge);r(168,53,46,16,cream);r(169,56,44,10,mint);
   for(let i=0;i<11;i++)r(170+i*4,55,1,i%2?3:6,teal);
   poly('#4d5468',135,110,143,94,239,94,247,110);
   for(const x of [151,169,213,231])oval(x,103,4,4,edge)
  }else{
   // 通知上不填取件日期。不会给玩家或当事人编造一个领取时刻。
   r(125,13,155,95,edge);panel(121,10,155,95,milk,'#feffe8','#c9aa71');
   r(127,15,142,23,teal);label('到 件 通 知',198,27,14,milk);
   label('凭旧号领取',198,52,13,teal);
   for(let i=0;i<23;i++)r(130+i*6,68,3,1,'#a1836a');
   label('取件日',154,86,12,edge);r(183,92,76,1,edge);
   path('#5b6b7b',247,13,247,5,260,5,260,28,252,28,252,10);
   path('#eff3e8',246,13,246,4,259,4,259,27,251,27,251,10)
  }
 }
 function packetFace(seal,open){
  const send=seal.closest('.ed-packet').querySelector('[aria-pressed=true]').dataset.val==='s';
  seal.setAttribute('aria-expanded',String(open));
  seal.querySelector('span').textContent=open?'合起样件':'拆开看看';
  ins.querySelector('#edUnfold').textContent=open?
   (send?'七秒副本。下次在菜场听见有人喊她，她能掏出来听听，像不像。':'只有通知。她带旧船票来，才填取件日。她想坐回那张长椅，自己按下播放。'):
   (send?'寄到她手里的那封。':'发到她原信箱的那封。');
  drawEnvelope(seal.querySelector('canvas'),send,open)
 }
 // 样件只读取桌面选择。还没选时翻开第一份，翻页不写入信封或报样。
 function sampleEnvelope(kind=S.story.envelope||'s',turned=false){
  if(!ready()||!['s','h'].includes(kind))return;
  const tab=(k,title)=>b('edSwap',title,k,'tool',`aria-pressed="${kind===k}"`);
  modal('信封样件　/　只试拆，不寄出',`<section class="ed-packet">
   <div class="ed-turn" role="group" aria-label="试拆她收到的信封">${tab('s','定向寄出')}${tab('h','凭号自取')}</div>
   <button type="button" class="ed-wrapper" data-act="edSlip" aria-expanded="false" aria-controls="edUnfold">
    <canvas width="300" height="126" aria-hidden="true"></canvas><span></span>
   </button>
   <p id="edUnfold" role="status"></p>
   <div class="splitfoot">${b('close','回到发稿台','','primary')}</div>
  </section>`,'ed-courier');
  packetFace(ins.querySelector('.ed-wrapper'),false);
  if(turned)focusChoice(ins.querySelector('.ed-turn [aria-pressed=true]'))
 }
 function sample(kind=S.story.public||'c',turned=false){
  if(!ready()||!['c','x'].includes(kind))return;
  const tab=(k,title)=>b('edTrial',title,k,'tool',`aria-pressed="${kind===k}"`);
  modal('游客试读　/　翻页不改稿',`<div class="ed-turn" role="group" aria-label="对看两份报样">
    ${tab('c','刊登勘误')}${tab('x','换登天气')}</div>
   <article class="publicSample ed-alone">${visitorNotice(true,false,kind)}</article>
   ${kind==='x'?Q.weatherColumn(kind):morningIndex()}
   <div class="splitfoot">${b('close','回到发稿台','','primary')}</div>`,'ed-visitor');
  const page=ins.querySelector('.ed-lookup');
  if(page){
   drawIndex(page.querySelector('canvas'));
   page.addEventListener('toggle',()=>{if(page.open&&page.isConnected)page.scrollIntoView({block:'nearest'})})
  }
  if(turned)focusChoice(ins.querySelector('.ed-turn [aria-pressed=true]'))
 }
 // 站方能证明通知送到了信箱。取件栏只有本人来时才填，通知不作签收用。
 Q.claimNotice=()=>!S.guest&&!practice&&['ch','xh'].includes(S.ending)?
  '<span>到件通知已送达原信箱。<span role="img" aria-label="取件日空白" style="white-space:nowrap">取件日　____</span>　未回报拆阅情况</span>':'';
 Q.editionReceipt=()=>{
  const e=S.ending;
  if(S.guest||!owns(slips,e))return '';
  const stamp=Q.playerStamp(),paperwork={
   cs:'转交回执　·　站方已交本人',
   xs:'签收册　·　已交本人'+(S.tasks.edition?.tucked?'，书口夹着一只纸船':''),
   ch:'自取联　·　旧号已誊入新联',
   xh:'自取联　·　外人未获查阅，封口完整'
  }[e];
  const date=e==='ch'?'次年回访':e==='xh'?'翻回今晨来信':S.tasks.dawn===e?'晨间来信':'翻回昨晚来信';
  const time=S.tasks.dawn!==e&&S.read.includes(e)?'<time>'+stamp+'</time>':'';
  return `<aside class="ed-receipt"><b>校对席　·　${date}</b>${time}<span>${paperwork}</span>${Q.claimNotice()}${Q.callStub?.()||''}</aside>`
 };
 // 拆到下一封信才出现夹页。读档和翻页都不会替玩家在底联上落笔。
 const slips={
  cs:{title:'三块五留的那一角',invite:'给报亭添一张画',target:'copies',by:'三块五',link:'去剪报桌看玻璃板',start:{picture:'',pin:''}},
  xs:{title:'小汪的水纹书签',invite:'拿空信封折个书签',target:'terms',link:'翻签收单背面',start:{top:false,bottom:false,tucked:false}},
  ch:{title:'阿芳面摊的小窗',invite:'去阿芳的面摊排字',target:'reprint',by:'卷边地图',link:'去旧网摘看补条',start:{line:'',printed:false}},
  xh:{title:'桃核的快表',invite:'拿两张截图对对表',target:'rumor',by:'水塔下',link:'翻茶馆的截图对照',start:{minute:36,merged:false}}
 };
 const sorts=['原帖','要找','拍照','的人'];
 Q.goodEdition=function(t,ending,dawn){
  if(!t||typeof t!=='object'||Array.isArray(t)||typeof t.branch!=='string'||!owns(slips,t.branch))return false;
  if(arguments.length>1&&(t.branch!==ending||t.branch!==dawn))return false;
  const keys=Object.keys(slips[t.branch].start);
  if(Object.keys(t).length!==keys.length+1||!keys.every(k=>owns(t,k)))return false;
  switch(t.branch){
   case 'cs':return ['','bench','tree'].includes(t.picture)&&['','low','high'].includes(t.pin)&&(!t.pin||!!t.picture);
   case 'xs':return keys.every(k=>typeof t[k]==='boolean')&&(!t.tucked||t.top&&t.bottom);
   case 'ch':return typeof t.line==='string'&&/^[0-3]{0,4}$/.test(t.line)&&new Set(t.line).size===t.line.length&&
     typeof t.printed==='boolean'&&(!t.printed||t.line==='0123');
   case 'xh':return Number.isInteger(t.minute)&&t.minute>=0&&t.minute<=59&&typeof t.merged==='boolean'&&(!t.merged||t.minute===30)
  }
 };
 function slip(){
  const e=S.ending;
  if(!owns(slips,e)||e!==S.tasks.dawn)return null;
  return S.tasks.edition||{branch:e,...slips[e].start}
 }
 function filed(t){return t.pin||t.tucked||t.printed||t.merged}
 Q.slipAction=()=>{
  const t=slip();
  if(!t||S.guest||practice)return '';
  const info=slips[t.branch];
  return b('edOpen',filed(t)?'重看 · '+info.title:info.invite,'','jump')
 };
 Q.editionProgress=()=>{
  const t=slip();
  if(!t||S.guest||practice||!S.tasks.edition)return;
  if(!filed(t))return {note:slips[t.branch].title+'，还差一点。',label:'接着做回信夹页'};
  const note={cs:'画已贴在报亭的玻璃上。',xs:'小汪的签收册里露出一只纸船。',ch:'阿芳已把补条贴在面摊的小窗上。',xh:'两张截图的钟对上了。谁先转的，还不知道。'};
  return {note:note[t.branch],label:'重看回信夹页'}
 };
 function place(t){
  const {target,by}=slips[t.branch];
  if(filed(t)&&['cs','ch'].includes(t.branch)){
    const last=P[target].rows.filter(r=>r.afterMail===t.branch).at(-1);
    if(last)return last.id
  }
  return by?P[target].rows.find(r=>r.afterMail===t.branch&&r.author===by).id:target
 }
 function result(t){
  switch(t.branch){
   case 'cs':return (t.pin==='high'?'三块五把凳子挪到玻璃底下。孩子踩上去，':'那孩子蹲到和画一般高，')+
    (t.picture==='bench'?'拿两根手指沿着长椅走，一直走到红票跟前。':'伸手去摸画里的树。玻璃上落了一片真叶子的影子。');
   case 'xs':return '小汪合上签收册，书口露出一只船。底联上没抄那两句话，只写了「已交本人」。';
   case 'ch':return '「原帖要找拍照的人。」阿芳把价目表往边上挪了一指宽。等面的人踮起脚，这回看全了。';
   case 'xh':return '截屏时大约是 07:30。两张红桃七叠得严丝合缝，茶馆那张右边少了半个垃圾桶。谁先转的，还不知道。'
  }
 }
 const stamp=(title,value,on)=>b('edWork',title,value,'tool','aria-pressed="'+on+'"');
 const key=(title,value,primary=false)=>b('edWork',title,value,primary?'primary':'tool');
 const clock=m=>'07:'+String(m).padStart(2,'0');
 function work(t){
  switch(t.branch){
   case 'cs':return `<span>勘误钉在中间。给数订书钉的小孩画张小画，贴在右边吧。</span>
     <div class="ed-tools">${stamp('长椅红票','bench',t.picture==='bench')}${stamp('报亭树梢','tree',t.picture==='tree')}</div>
     ${t.picture?'<div class="ed-tools">'+key('钉在上沿','high')+key('钉在低处','low')+'</div>':''}`;
   case 'xs':return `<span>回执已经入册。沿两道水纹把空信封往里折，看看能拼出什么。再点一下就展开。</span>
     <div class="ed-tools">${stamp('折上边','top',t.top)}${stamp('折下边','bottom',t.bottom)}</div>
     ${t.top&&t.bottom?key('把小船夹回签收册','tuck',true):''}`;
   case 'ch':{
    const type=[...t.line].map(i=>sorts[i]),full=type.length===4;
    return `<span>面摊的窗框压住了补条。每行四个字，给这份旧摘重排一句话。</span>
     <div class="ed-type" aria-label="补条试样">${[0,1,2,3].map(i=>'<strong>'+(type[i]||'··')+'</strong>').join('')}</div>
     <div class="ed-tools">${[2,0,3,1].map(i=>b('edWork',sorts[i],i,'tool',t.line.includes(String(i))?'disabled':'')).join('')}
      ${type.length?key('退一组','back'):''}</div>
     ${full?t.line==='0123'?key('印在旧摘旁边','print',true):'<span>向晚把纸翻了个面。「从原帖说起。要找谁来着？」</span>':''}`
   }
   case 'xh':return `<span>左边是桃核随信附的整图，右边是一楼的裁图。钟快了六分钟。拨回来，再叠一叠红桃七。</span>
     <div class="ed-clock"><span>截图 07:36</span><strong>校对 ${clock(t.minute)}</strong></div>
     <div class="ed-tools">${[['退五分','-5'],['退一分','-1'],['进一分','1'],['进五分','5']].map(([title,v])=>key(title,v)).join('')}</div>
     ${t.minute===30?key('对齐两张红桃七','merge',true):''}`
  }
 }
 function scene(t){
  const label={
   cs:!t.picture?'报亭玻璃右边空着一角':(t.picture==='tree'?'一张树梢画':'长椅'+(S.side==='L'?'左':'右')+'端有红票的画')+
     (t.pin==='high'?'钉在玻璃上沿':t.pin?'钉在玻璃低处':'还没有钉好'),
   xs:t.tucked?'书口露出一只纸船':t.top&&t.bottom?'两条水纹合成一只小船':t.top?'信封上沿已经折好':t.bottom?'信封下沿已经折好':'有两道蓝色水纹的空信封',
   ch:t.printed?'四组铅字印成了两行补条，贴在价目表旁':'面摊的旧网摘和等着排印的铅字',
   xh:t.merged?'红桃七对上了，茶馆裁图右边少了半个垃圾桶':'左边是私信整图，右边是茶馆裁图。两张都露出红桃七和 404。截图显示 07:36，校对钟显示 '+clock(t.minute)
  }[t.branch];
  return `<canvas data-ed-art="${t.branch}" width="208" height="100" role="img" aria-label="${label}"></canvas>`
 }
 // 旧备份没有发稿前存档时不悬空挂按钮。
 function nextEdition(t){
  if(!filed(t)||!before||S.guest)return '';
  return `<aside class="ed-revisit">
   <div>${b('before','回到发布前','','jump')}${b('storage','查看存档与备份','','jump')}</div>
   <small>${storageOK?'重选前会在本机另存这条路线。':'重选前会在本窗口暂存这条路线。离开前请导出备份。'}</small></aside>`
 }
 Q.editionVisit=()=>{
  const t=slip();
  if(!t||S.guest)return '';
  const data=slips[t.branch];
  const glass=t.branch==='ch'&&!QCWorld.classic()?QCWorld.button('walk:kiosk','傍晚 · 去看两层玻璃','jump'):'';
  return `<section class="ed-visit" aria-label="回信夹页">
   ${scene(t)}<div><h3>${data.title}</h3>
   ${filed(t)?'<span>'+result(t)+'</span><div class="ed-tools">'+a(place(t),data.link)+glass+'</div>':work(t)}</div>${nextEdition(t)}</section>`
 };
 function turn(t,v){
  switch(t.branch){
   case 'cs':
    if(v==='bench'||v==='tree')t.picture=v;
    else if(t.picture&&(v==='low'||v==='high'))t.pin=v;
    break;
   case 'xs':
    if(v==='top'||v==='bottom')t[v]=!t[v];
    if(v==='tuck'&&t.top&&t.bottom)t.tucked=true;
    break;
   case 'ch':
    if(v==='back')t.line=t.line.slice(0,-1);
    else if(/^[0-3]$/.test(v)&&!t.line.includes(v))t.line+=v;
    if(v==='print'&&t.line==='0123')t.printed=true;
    break;
   case 'xh':
    if(['-5','-1','1','5'].includes(v))t.minute=Math.max(0,Math.min(59,t.minute+Number(v)));
    if(v==='merge'&&t.minute===30)t.merged=true;
    break
  }
 }
 // 取原楼的日期与原话，两边的理由都能追到当年的收件记录。
 function files(){
  QCWorld.readerFold()
 }
 function openSlip(){
  if(here().id==='correction'){
   shut();
   if(S.hidden)hideWindow()
  }else go('correction');
  const area=paper.querySelector('.ed-visit');
  if(!area)return;
  area.scrollIntoView({block:'nearest'});
  focusChoice(area.querySelector('button:enabled'))
 }
 Q.modules.push({
  // 旧网摘由港口快讯保管。先给原刊的更正出处，快讯自己的补记随回帖出现。
  visual(r){
   if(!['cs','ch'].includes(S.ending))return '';
   if(r.id==='reprint'){
    const follow=r.rows.find(x=>x.afterMail==='ch'&&x.author==='港口快讯'&&pageAllowed(x));
    return `<aside class="ed-crossref" aria-label="这篇网摘的原刊有更正">
     ${a('correction','原刊勘误 · 寻找的是拍摄者 ↗')}<time datetime="${Q.issueDay}">${Q.issueDay.replaceAll('-','.')}</time>
     ${follow?a(follow.id,'快讯补记见 '+floorNumber(follow)+' 楼 ↗'):''}</aside>`
   }
   if(r.id!=='source')return '';
   return `<aside class="ed-amendment" aria-label="栖川晚报编辑部勘误">
    <div>${a('correction','编辑部勘误 ↗')}<time datetime="${Q.issueDay}">${Q.issueDay.replaceAll('-','.')}</time></div>
    ${esc(Q.publicEdition()[1])}</aside>`
  },
  action(k,v,button){
   if(['edRouteOK','edResume','edDelete'].includes(k)){Q.routeAction(k,v);return true}
   if(k==='edPacket'){if(!dlg.open)sampleEnvelope();return true}
   if(k==='edSlip'){
    if(ready()&&dlg.open&&dlg.classList.contains('ed-courier')&&ins.contains(button)&&button.closest('.ed-packet'))
     packetFace(button,button.getAttribute('aria-expanded')!=='true');
    return true
   }
   if(k==='edSwap'){
    if(dlg.open&&dlg.classList.contains('ed-courier')&&button?.closest('.ed-turn')&&button.getAttribute('aria-pressed')!=='true')sampleEnvelope(v,true);
    return true
   }
   if(k==='edSample'){sample();return true}
   if(k==='edTrial'){
    if(dlg.open&&dlg.classList.contains('ed-visitor')&&button?.closest('.ed-turn')&&button.getAttribute('aria-pressed')!=='true')sample(v,true);
    return true
   }
   if(k==='edFiles'){files();return true}
   if(k!=='edWork'&&k!=='edOpen')return false;
   const t=slip();
   if(!t||S.guest)return true;
   if(k==='edOpen'){openSlip();return true}
   if(here().id!=='correction'||filed(t))return true;
   turn(t,v);S.tasks.edition=t;
   refresh();
   const area=paper.querySelector('.ed-visit');
   focusChoice(sameButton(area,button)||area.querySelector('.primary')||area.querySelector('button:enabled'));
   return true
  },
  letter(id){
   if(S.guest)return '';
   if(id===S.ending&&(id==='ch'||id==='xh')){
    const line=id==='ch'?'今年换了新柜子。我把旧取件号也抄过去了。她拿去年的票来，照样能取。':'早晨有人来打听。我说，拿得出取件号，还要请重楼对过会员号。没让他翻簿子。';
    return `<aside class="ed-claim"><b>北栈资料室　·　自取联</b><span>录音未寄　／　等本人来取</span>${Q.claimNotice()}<p>${line}　——小汪</p>${id==='ch'?Q.attachedThanks?.(true)||'':''}</aside>`
   }
   if(!id.startsWith('dawn')&&id!=='xs')return '';
   const t=slip();
   if(!t)return '';
   if(id==='dawn'+t.branch)return `<div class="ed-more">${Q.slipAction()}${Q.callFromLetter()}</div>`;
   if(id==='xs'&&t.tucked)return `<aside class="ed-inset">${scene(t)}${a('terms','水纹书签夹在签收册里')}</aside>`;
   return ''
  },
  block(r){
   if(!S.ending||S.tasks.dawn!==S.ending)return '';
   const info=slips[S.ending];
   if(info.target!==r.page)return '';
   const t=slip();
   // 只有报亭的小画和面摊的补条面向街坊。书签和截图对照永远留在校对席。
   if(S.guest&&(t.branch==='xs'||t.branch==='xh'))return '';
   if(place(t)!==r.id)return '';
   if(!filed(t))return S.guest?'':'<div class="ed-more">'+b('edOpen',info.invite,'','jump')+'</div>';
   const labels={cs:'报亭玻璃上的新画',xs:'签收册背面 · 校对席',ch:'面摊新贴的补条',xh:'校对席对照 · 未跟帖'};
   const publicWork=t.branch==='cs'||t.branch==='ch';
   const stamp=Q.playerStamp();
   const when=publicWork?`<time datetime="${stamp.replace(' ','T')}">${stamp}</time>`:'';
   return `<aside class="ed-inset${publicWork?' ed-postscript':''}">${scene(t)}<div><strong>${labels[t.branch]}</strong>${when}<br>${result(t)}
    ${S.guest?'':'<div>'+b('edOpen','回到回信夹页','','jump')+'</div>'}</div></aside>`
  },
  hydrate(root){
   // 作品贴在最后一楼之后。摘录原楼时不会把后来动手的东西归给发帖人。
   for(const el of root.querySelectorAll('.reply > .ed-postscript'))el.parentElement.after(el);
   for(const c of root.querySelectorAll('[data-ed-art]'))draw(c,slip())
  }
 });
 // 每张夹页按眼下的纸样重画。画面不取用摄影帖的旧照或私信附件。
 const ink='#403348',red='#bc4436',cream='#fff2ca',blue='#34688b';
 function draw(c,t){
  const g=art(c,208,100);
  ({cs:stand,xs:book,ch:supper,xh:copies})[t.branch](g,t)
 }
 function sheet({box},x,y,w,h,fill){
  box(x+2,y+2,w,h,'#38284266');box(x,y,w,h,ink);box(x+1,y+1,w-2,h-2,fill)
 }
 function lettering({ctx},str,x,y,n,color=ink){
  ctx.font='bold '+n+'px SimSun,"Microsoft YaHei",serif';ctx.fillStyle=color;ctx.fillText(str,x,y)
 }
 function stand(g,t){
  const {box,pt,dot,line,poly,grad}=g;
  grad(0,100,'#3b626d','#82b7a1','#f7ca8c');
  for(let x=3;x<208;x+=50){
   box(x,0,6,100,ink);box(x+1,0,3,100,'#a46144');box(x+1,0,1,100,'#fdb775')
  }
  for(const [x,y,color] of [[14,18,'#facf94'],[13,49,'#dfbc87'],[156,36,'#d4b676']]){
   sheet(g,x,y,36,37,color);box(x+4,y+4,23,3,red);
   for(let i=0;i<6;i++)box(x+4,y+11+i*4,i%2?21:27,1,'#876253')
  }
  sheet(g,60,15,75,70,cream);lettering(g,'栖川晚报',68,33,15,red);
  box(65,36,65,1,red);box(65,38,65,1,red);lettering(g,'勘误',66,54,13);
  for(let i=0;i<3;i++)box(95,43+i*4,34,2,'#73584e');
  for(let j=0;j<2;j++)for(let i=0;i<5;i++)box(66+j*33,58+i*4,i===4?20:29,2,'#80675d');
  for(let x=62;x<129;x+=16){box(x,15,7,3,ink);box(x+1,15,5,1,'white')}
  for(const dx of [0,6,94])line(8+dx,9,51+dx,88,'#fff8',dx===6?1:3);
  box(0,0,208,12,ink);
  for(let x=0;x<208;x+=16){
   const light=x%32===0;
   box(x,0,16,9,light?cream:'#e87044');box(x+1,8,14,3,light?'#ecbf81':'#b34434')
  }
  box(0,88,208,12,ink);box(0,89,208,4,'#b97447');box(0,90,208,1,'#ffc178');
  if(!t.picture){
   for(const x of [143,190])for(const y of [22,72]){
    box(x,y,8,2,cream);box(x===143?x:x+6,y===22?y:y-6,2,8,cream)
   }
   return
  }
  const y=t.pin==='low'?47:t.pin==='high'?15:31;
  sheet(g,142,y,57,38,'#fff8e3');box(146,y+4,49,28,'#fcb883');
  dot(184,y+11,5,5,'#fffabe');box(146,y+23,49,9,'#597a91');
  if(t.picture==='tree'){
   poly('#673c3e',[166,y+32,169,y+13,175,y+13,173,y+32]);
   for(const [x,z] of [[157,15],[168,11],[181,17],[169,18]]){
    dot(x,y+z,10,7,'#22544b');dot(x,y+z-2,9,5,'#478d51');dot(x-3,y+z-5,5,2,'#b5bd56')
   }
  }else{
   for(const x of [155,183])box(x,y+15,3,15,ink);
   for(const z of [15,19,24]){
    box(151,y+z,39,3,ink);box(152,y+z,37,1,'#f2d390')
   }
   const x=S.side==='L'?154:177;
   box(x,y+21,10,5,red);box(x+1,y+22,8,2,'#ff6651');pt(x+6,y+23,cream)
  }
  if(t.pin){dot(170,y+3,3,3,ink);dot(170,y+2,2,2,red);pt(169,y+1,'white')}
 }
 function book(g,t){
  const {box,poly,dot,line,pt}=g;
  box(0,0,208,100,'#9d604f');
  for(let x=4;x<210;x+=21)line(x,0,x-4,100,'#744b4b',2);
  sheet(g,12,11,184,82,'#1d5c67');
  for(const x of [17,104]){
   sheet(g,x,9,87,80,'#e5b67a');sheet(g,x,6,85,79,cream);
   for(let y=20;y<82;y+=9){
    box(x+5,y,75,1,'#a6bcb4');box(x+6,y-4,11,2,'#947660');box(x+22,y-4,25+(y%7)*4,2,'#947660')
   }
  }
  box(101,7,3,79,'#845d52');box(104,7,4,79,'#d4b277');
  if(t.tucked){
   sheet(g,74,61,62,36,'#9bdbd0');box(16,7,176,64,ink);box(17,7,174,61,'#1a605d');
   box(20,66,169,1,'#83bd97');sheet(g,73,20,64,30,cream);lettering(g,'已交本人',78,40,13,red);
   ship(g,105,87,true,true);return
  }
  const top=t.top?31:13,bottom=t.bottom?68:86;
  sheet(g,48,top,111,bottom-top,'#d7eee0');
  for(const [x,d] of [[49,1],[157,-1]]){
   line(x,top+1,x+29*d,48,'#609497');line(x,bottom-2,x+29*d,48,'#609497')
  }
  for(const [fold,y,step] of [[t.top,31,1],[t.bottom,67,-1]]){
   if(fold)box(49,y+(step<0?-16:1),109,16,'#92d4ce');
   else for(let i=50;i<157;i+=6)box(i,y,3,1,blue);
   const v=y+(fold?12:-7)*step;
   for(let x=51;x<154;x+=13){
    line(x,v,x+6,v-2,blue);line(x+6,v-2,x+12,v,blue)
   }
  }
  ship(g,104,51,t.top,t.bottom);
  if(t.top&&t.bottom){dot(147,39,3,3,'#e89758');pt(146,38,cream)}
 }
 function ship({box,line,poly},x,y,top,bottom){
  if(top){
   box(x-1,y-15,2,16,ink);poly(cream,[x-2,y-13,x-2,y-2,x-14,y-2]);
   poly('#ffcc81',[x+1,y-12,x+11,y-2,x+1,y-2]);line(x,y-15,x+6,y-14,red,2)
  }
  if(bottom){
   poly(ink,[x-19,y,x+19,y,x+12,y+8,x-12,y+8]);poly(red,[x-17,y+1,x+17,y+1,x+11,y+6,x-11,y+6]);
   box(x-12,y+2,24,1,'#fbad7b')
  }
 }
 function supper(g,t){
  const {box,grad,line,poly,dot}=g;
  grad(0,100,'#353755','#607c86','#995646');
  for(const x of [2,98,202])box(x,0,4,100,ink);
  for(let i=0;i<8;i++){
   box(26*i,0,25,16,red);box(26*i,15,25,2,ink);box(26*i,12,25,2,'#ffaf66')
  }
  box(0,83,208,17,'#80403c');box(0,83,208,3,'#eda75f');
  const x=t.printed?21:30;
  sheet(g,x,19,67,53,'#ffe195');
  for(let i=0;i<4;i++){
   box(x+7,26+i*11,28-i%2*6,3,'#67403a');box(x+47,26+i*11,11,3,red)
  }
  for(const x of [12,109,188]){line(x,17,x,27,ink);dot(x,29,5,8,red);box(x-1,23,2,11,'#ffa555')}
  sheet(g,117,22,62,57,'#d0b692');
  for(let i=0;i<11;i++)box(122,29+i*4,i%3?53:45,2,'#8b6964');
  const paperX=t.printed?114:107,paperY=t.printed?31:39;
  sheet(g,paperX,paperY,82,44,cream);
  for(const [i,v] of [...t.line].entries()){
   lettering(g,sorts[v],paperX+6+35*(i%2),paperY+18+18*(i>>1),16,t.printed?red:ink)
  }
  for(let i=t.line.length;i<4;i++)box(paperX+6+35*(i%2),paperY+18+18*(i>>1),31,1,'#a38a74');
  line(39,79,78,45,ink,2);line(41,79,82,49,ink,2);
  poly(ink,[8,72,65,72,55,92,20,92]);poly(cream,[10,73,63,73,53,90,21,90]);
  box(14,79,46,3,blue);dot(36,73,27,5,ink);dot(36,73,24,4,'#efad4c');
  for(const x of [23,32,44]){line(x,67,x+3,59,'#fffb',2);line(x+3,59,x,54,'#fffb',2)}
  for(let i=0;i<4;i++){
   const x=101+i*24;
   if(t.line.includes(String(i)))box(x,86,22,10,'#4a3132');
   else {sheet(g,x,79,22,17,'#8f979c');box(x+3,84,16,6,ink);box(x+5,86,12,2,'#ccccbf')}
  }
 }
 // 三处都从同一张桌面取像素。茶馆附件沿垃圾桶中线裁掉右边，放大图也只用公开部分。
 const wide=232,tall=144,cut=214;
 function peachScreen(){
  const g=art(null,wide,tall),{box,line,dot,poly}=g;
  box(0,0,wide,tall,'#176966');
  box(0,0,wide,24,'#494e99');box(0,24,wide,2,'#c0c5df');
  sheet(g,6,3,13,17,'#f6edcb');box(10,7,5,7,red);
  lettering(g,'纸牌',25,17,12,'#eeefff');lettering(g,'07:36',149,18,17,'#fffbd4');
  for(let i=0;i<3;i++){
   const x=7+i*9,y=38+i*6;
   sheet(g,x,y,42,60,'#d8e0f7');box(x+3,y+3,36,54,'#33438f');
   for(let k=6;k<53;k+=6)box(x+5,y+k,30,2,'#728bd0')
  }
  sheet(g,34,56,44,65,'#fffdf4');lettering(g,'7',37,72,16,red);
  for(const [i,j] of [[0,0],[1,0],[0,1],[1,1],[0,2],[1,2],[.5,.5]]){
   const a=48+i*17,b=76+j*15;
   dot(a,b,2,2,red);dot(a+4,b,2,2,red);poly(red,[a-2,b+1,a+6,b+1,a+2,b+6])
  }
  sheet(g,86,38,109,74,'#fff6db');box(88,40,105,10,'#ece1bd');
  box(182,42,8,6,'#a9403e');line(184,43,187,46,'white');line(187,43,184,46,'white');
  lettering(g,'404',111,81,30,'#9d372e');lettering(g,'此人不存在',95,101,16);
  box(201,102,26,26,ink);box(203,103,22,23,'#c4dbc7');
  for(let i=0;i<5;i++)box(205+i*4,106,2,17,'#68848c');
  box(198,96,32,7,ink);box(199,97,30,4,'#f0f5d8');box(210,93,8,3,'#dbe9da');
  box(207,90,2,2,'#fffce2');
  box(0,132,wide,12,'#b7bddc');box(0,132,wide,1,'#eff2ff');
  sheet(g,3,134,25,8,'#dce3e9');box(6,136,5,4,blue);box(14,137,10,2,ink);
  return g.c
 }
 Q.drawTeaImage=(c,kind)=>{
  if(S.ending!=='xh'||kind==='letter'&&(S.guest||S.tasks.dawn!=='xh'))return;
  const frame=peachScreen();
  if(kind==='corner')art(c,40,48).ctx.drawImage(frame,174,84,40,48,0,0,40,48);
  else art(c,kind==='letter'?wide:cut,tall).ctx.drawImage(frame,0,0)
 };
 function copies(g,t){
  const {box,line,ctx}=g,frame=peachScreen();
  box(0,0,208,100,'#323552');
  for(let x=3;x<208;x+=13)for(let y=3;y<100;y+=13)box(x,y,2,2,'#4a5273');
  if(t.merged){
   ctx.drawImage(frame,6,14,wide/2,tall/2);
   box(113,14,9,72,'#c5c9dca6');
   for(let y=14;y<86;y+=6)box(113,y,1,3,'#ffdd61');
   for(const [x,dx] of [[21,1],[47,-1]])for(const [y,dy] of [[40,1],[76,-1]]){
    line(x,y,x+dx*7,y,'#ffdd61');line(x,y,x,y+dy*5,'#ffdd61')
   }
   sheet(g,130,27,69,46,cream);lettering(g,'约',137,45,12);lettering(g,clock(t.minute),137,64,17,red)
  }else{
   lettering(g,'私信整图',24,13,12,cream);lettering(g,'茶馆裁图',129,13,12,cream);
   ctx.drawImage(frame,5,17,wide*.4,tall*.4);
   ctx.drawImage(frame,0,0,cut,tall,111,17,cut*.4,tall*.4);
   sheet(g,56,79,96,20,cream);lettering(g,'校对 '+clock(t.minute),65,94,13,red)
  }
 }
})();
