'use strict';
// 夹在排版桌边的实物只供夜班自己看。两栏各有来路，未经过的步骤没有纪念物。
(()=>{
 const W=QCWorld,{button:b}=W;
 const places={public:'pressMargin',envelope:'mailMargin'};
 const keeps={
  stl:['芦花面馆','白杠凳　八把'],
  race:['校运会补条','预赛一　决赛三'],
  impr:['旧花窗','两格都姓郝'],
  drf:['旧留言本','小鱼　已到'],
  pony:['棋摊约帖','慢半手']
 };
 const available=()=>!S.guest&&!practice&&!S.ending&&here().id==='release'&&correctionReady()&&canSend();
 function notes(group){
  if(!available()||!owns(places,group))return [];
  const f=W.flags(),items=[],brief=(id,name,body,first,second)=>items.push({id,name,body,first,second});
  if(group==='public'){
   if(S.clues.proof&&['set','lift'].includes(f.typeMethod)){
    const letter=f.typeWear===true?'你试印的「穿」让人站在镜头里。换回「拍」，她才走到镜头后。':
     f.typeMethod==='lift'?'八格排得好好的。一抽掉「拍」，要找的人就换了。':'同一行七个字。把「拍」挤回去，你才读出当年要找谁。';
    const borrowed=f.lentType||received('checked');
    brief('type',borrowed?'向晚的铅字':f.typeWear?'错样':'铅字「拍」',
     letter+(borrowed?'向晚还拿它压着大样。':''),'剪报上少的那个「拍」，有了更正的依据。','七格错样收入库房，不再拿来招徕读者。')
   }
   if(S.clues.fold){
    if(f.chainScreen===true)brief('screen','售票屏','你循着版号找到 B4。要让售票屏再滚一回，却连该找哪家转载都说不准。',
     '剪报能补，售票屏那一手未必收得到。','售票屏抄走的那句，还会留在别处。');
    if(f.chainWire===true)brief('wire','快讯',f.chainOriginal===true?'你从「港口快讯」追到 B4。那一叠摘抄，开头是同一篇报道。':'你沿着摘抄翻回港口快讯。上面也有一行小小的出处。',
     '港口快讯有了可以回引的更正。','港口快讯不会跟着这里一起撤。');
    if(f.chainBulletin===true)brief('ledger','简报','你另夹的航运简报也印了「疑似」。编号尾数 07，还是同一篇。只有阿芳的值班簿，单记了件雨衣。',
     '那张简报还写着「疑似」，这回有勘误可贴了。','撤掉报上的专题，航运简报上的「疑似」还在。')
   }
   const marks=W.lightMarks();
   if(marks.includes(f.lightLast))marks.unshift(...marks.splice(marks.indexOf(f.lightLast),1));
   for(const id of marks){
    const sample={
     lightTicket:['红票','你框到的红票在长椅'+(S.side==='R'?'右':'左')+'边。十五年前，同一处是露出来的木纹。','红票教过你旧帖也会换图。这回只更正文字。','红票还在新图上，专题不再给人领路。'],
     lightCoat:['黄雨衣','灯下那截袖口贴着红凳。你在原片上停得再久，也看不出她叫什么。','能说明报上哪句错了，不用再登那件黄雨衣。','读者版上连黄雨衣的影子都没有了。'],
     lightStools:['红凳','你找的那摞红凳，后来一只也没留在栏杆边。','搬凳子的身影留在原片里，报上只登勘误。','旧照片往后的事，留给搬凳子的人。'],
     lightBoat:['渡船','一格格舷窗还亮着。你把白框挪回今天，江面上只剩倒影。','渡船停航这么久了，旧版号还查得到。','明天这里要印过江的人用得上的天气。']
    }[id];
    if(sample)brief(id,...sample)
   }
   if(S.tasks.sgn?.done)brief('sgn','旧签名','你也曾顺着一条旧链接走进别人家。那只歪眼镜猫早就搬走了。',
     '从旧址找来的人，能看见这次勘误。','点进来的人少了，门外那条旧链接还在。');
   if(Q.hasEcho('stool'))brief('stl','还凳回单','你顺着凳脚上一道白杠，就找到了芦花面馆。阿芳那天借了八把，一把没少。',
     '凳脚不必再上报。只要留个版号，拿着旧报的人就能对上。','连那道白杠也不登。你知道凭它能找到多远。');
   if(Q.hasEcho('raceMeet'))brief('race','六份补条','铜哨队预赛第一，决赛第三。你校完名次，报亭多印了六份补条，寄往六个村子。',
     '像校运会那样，留一张能贴回旧报的勘误。','这回旧报传到了哪儿，谁也说不准。撤下的只有这一页。');
   if(Q.hasEcho('now'))brief('impr','旧花窗','六个孩子分一张照片。纸背写了六个姓，有两格姓郝。你把一条船拼回了江上。',
     '像那扇花窗，散在各家的纸片有了对照。','花窗搬上公交车，孩子连纸背的姓都看清了。报上不再添一笔。')
  }else{
   if(Q.mayRewind(S)&&f.frameLatch===true&&f.frameKnock===true&&f.frameReply===true){
    const rows=Q.recoveredCues(),gap=(rows[3][0]-rows[2][0]).toFixed(1);
    brief('frame','两格声响','你把窗扣对齐，分别按住两处。凳脚一响，隔了 '+gap+' 秒，画面里的人抬了抬头。那是复原图，声音才是她等的。',
     '凳脚响完之后那一声，今晚就放进她信箱。','凳脚响完之后那一声，留给她挑个日子听。')
   }
   if(Q.hasEcho('huthalf-3'))brief('drf','退信鱼','你试投的小鱼到了。小半卷特地补了一句，那年捎的信，至今没有回执。',
     '这次寄到核过的信箱。不必再跟着小鱼试投。','这回先寄号码。收得到信，和想要拆信，是两件事。');
   if(Q.hasEcho('sgnBook-5'))brief('pony','棋摊约帖','重楼等了五年，才知道棋友叫慢半手。第一局他离了座，回来时她还按着那颗子。',
     '棋友等了五年。这盘棋轮到你走，今晚就寄。','把棋留在原处。等她想好，再走这一步。')
   if(W.sameMailbox())brief('years','收件戳',f.yearA+' 和 '+f.yearB+' 年那两排孔都亮了。搬过家以后，她还会在八月回来点一下。',
    '她用过的旧信箱，今晚收到的是七秒。','她用过的旧信箱，今晚只收到取件通知。');
   if(W.witnessReceipt('cats'))brief('cats','黄猫','你找出两姐妹没对上的号孔。同一只黄猫，底下是两个信箱。',
    '按核过的会员号投递，头像换了也投得准。','取件时还要对旧号，不会凭同一只黄猫认人。');
   if(W.witnessReceipt('names'))brief('names','改名簿','凌晨那两张卡上都写着「一寸光」。你看过号孔，知道这个名字先后属于两个人。',
    '收件栏按会员号填。就算改了昵称，也能寄到。','哪怕又换过名字，她也能凭旧号来取。');
   if(S.story.parcel?.origin&&received('return')){
    const prints=S.story.parcel.question==='prints';
    brief('letter',prints?'五寸取片条':'回信',prints?'你问的是那两张五寸。她忘了取没取，还记得想让妈妈在白边上写日期。':'她回了你关于拍照人的问题，又说起那天在菜场，拎着一袋豆子站了好久。',
     '信里说「只寄给我」。到手以后，要不要听由她定。','信里也说「先替我收着」。票背那个号码等她来用。')
   }
  }
  return items
 }
 const picked=(group,items)=>items.find(x=>x.id===W.flags()[places[group]])||items[0];
 const top=group=>picked(group,notes(group));
 W.clipButton=group=>{
  const note=top(group);
  if(!note)return '';
  const fixed=W.flags()[places[group]]===note.id;
  const label=(fixed?'已夹 · ':'')+note.name;
  return b('reviewNotes:'+group,label+' ›','rvClipButton'+(fixed?' rvClipped':''),'aria-label="翻开桌边纸夹 · '+esc(label)+'"')
 };
 W.clipThought=k=>{
  const note=top(k==='c'||k==='x'?'public':'envelope');
  return note?k==='c'||k==='s'?note.first:note.second:''
 };
 function show(group,id,keep=false){
  const items=notes(group),item=id?items.find(n=>n.id===id):picked(group,items);
  if(!item)return;
  const choose=items.map(n=>b('turnNote:'+n.id,n.name,'','aria-pressed="'+(item.id===n.id)+'"')).join('');
  modal('我的纸夹　/　'+(group==='public'?'报纸':'信封'),`<section class="rvMemos" data-group="${group}" data-key="${item.id}">
    <div class="rvMemoTabs" role="group" aria-label="翻看留样">${choose}</div>
    <figure><canvas width="240" height="96" role="img" aria-label="${esc(item.name)}"></canvas>
    <figcaption>${esc(item.body)}</figcaption></figure>
    <div class="choices">${b('useNote',group==='public'?'压在报纸旁':'压在信封旁','primary')}<small>只有你能看到</small></div>
   </section>`);
  draw(ins.querySelector('.rvMemos canvas'),item);
  if(keep)ins.querySelector('.rvMemoTabs [aria-pressed=true]')?.focus({preventScroll:true})
 }
 W.moves.reviewNotes=group=>{
  if(!dlg.open&&paper.querySelector('.rvComposing'))show(group)
 };
 W.moves.turnNote=id=>{
  const shell=ins.querySelector('.rvMemos');
  if(dlg.open&&shell)show(shell.dataset.group,id,true)
 };
 W.handlers.useNote=()=>{
  const shell=ins.querySelector('.rvMemos');
  if(!dlg.open||!shell)return;
  const {group,key}=shell.dataset;
  if(!notes(group).some(n=>n.id===key))return;
  W.flags()[places[group]]=key;
  Q.audio?.snip?.();shut();refresh();
  paper.querySelector('[data-w="reviewNotes:'+group+'"]')?.focus({preventScroll:true});
  persist(false)
 };
 function draw(canvas,{id}){
  const c=canvas.getContext('2d');
  c.imageSmoothingEnabled=false;
  const {r,p,oval,path,line,label,grad,rand}=W.ink(c,17);
  const ink='#30283f',cream='#fff6d9',teal='#257071',rust='#a4312b',sun='#ffcc64';
  r(0,0,240,96,grad(0,96,'#754047','#bb6850','#77383a'));
  for(let i=0;i<27;i++)r(rand(234),rand(96),rand(120),1,i%2?'#d080584d':'#5f253647');
  if(id.startsWith('light')){
   // 显示当时玩家框心截下来的两小格，保留站位与票的左右。
   const xy=W.flags()[id],x=xy%432,y=Math.floor(xy/432);
   for(const old of [true,false]){
    const left=old?9:127;
    r(left+2,9,105,84,'#542335');r(left,7,105,84,cream);
    c.drawImage(pier(old,S.side),x-32,y-24,64,48,left+9,10,88,66);
    label(old?'2008.08.16':'2023.08.16',left+52,83,10,ink)
   }
   return
  }
  r(24,12,197,78,'#4c2434');r(20,9,197,78,cream);
  for(let y=22;y<=80;y+=10)r(23,y,190,1,'#dfd6b6');
  if(owns(keeps,id)){
   const stamp=W.paperCanvas(17,17),[head,sub]=keeps[id];
   W.drawKeepsake(stamp.getContext('2d'),id);
   c.drawImage(stamp,32,13,68,68);
   label(head,154,35,14,ink);label(sub,154,58,12,teal)
  }else if(id==='type'){
   r(43,16,55,60,'#52495f');r(43,16,52,54,'#817a78');r(48,21,42,44,ink);
   label('拍',69,44,32,'#efdcab');
   label('找黄雨衣的姑娘',153,37,13,ink);
   path(rust,111,47,119,42,126,47);line(119,45,119,52,rust,2);
   label(W.flags().typeWear?'穿':'拍',119,61,15,rust);
   if(W.flags().typeWear){line(111,67,127,52,rust,2);label('拍',144,61,17,teal)}
  }else if(id==='frame'){
   r(20,14,197,66,ink);
   for(let i=0;i<19;i++){r(24+i*10,17,7,3,cream);r(24+i*10,74,7,3,cream)}
   for(let i=0;i<178;i++){
    const h=Math.round((i<43?2:i<48?16:i<63?5:i<113?1:i<147?14:2)*(rand(10)+2)/13);
    r(i+30,41-h,1,2*h+1,'#84d0a3')
   }
   for(const [x,i] of [[73,2],[143,3]]){
    r(x,24,2,32,sun);label(Q.recoveredCues()[i][0].toFixed(1),x,64,11,sun)
   }
  }else if(id==='cats'||id==='names'||id==='years'){
   const years=id==='years',cats=id==='cats';
   for(let i=0;i<2;i++){
    const x=34+i*91;
    r(x,16,78,61,i?'#deeaf1':'#ffdf9e');
    if(cats){
     const pic=W.paperCanvas(32,32);Q.paintPortrait(pic,'2017 公用黄猫');c.drawImage(pic,x+23,21)
    }else label(years?String(i?W.flags().yearB:W.flags().yearA):'一寸光',x+39,39,16,ink);
    const number=years?R.seek.member:(cats?['04502','04836']:['04836','08436'])[i];
    label(number,x+39,64,14,teal)
   }
  }else if(id==='letter'){
   r(46,20,148,56,'#d1925c');r(48,22,144,51,'#f0d299');
   path('#b16b40',48,23,120,56,192,23);path('#bf864e',49,72,94,46);path('#bf864e',145,46,192,72);
   r(165,26,19,23,cream);r(167,28,15,18,teal);oval(175,34,4,4,sun);
   label(S.story.parcel.question==='prints'?'5″ × 2':'回 信',119,63,13,ink)
  }else if(id==='screen'){
   r(36,19,164,55,ink);r(39,22,158,49,'#663638');r(42,25,152,43,'#292432');
   label('B4-0816-07',118,49,20,'#ffc45b');
   for(let x=44;x<194;x+=4){p(x,28,sun);p(x,65,sun)}
  }else{
   label(id==='ledger'?'航运社　/　简报':id==='sgn'?'一寸光　/　老签名':'港口快讯',118,28,15,ink);
   r(49,40,143,2,teal);label(id==='ledger'?'疑似　　　　… 07':id==='sgn'?'88 × 31':'B4-0816-07',117,58,13,rust)
  }
  path('#504352',29,19,29,5,38,5,38,27,33,27,33,10);
  path('#d5d5bd',30,19,30,4,39,4,39,26,34,26,34,10)
 }
})();
