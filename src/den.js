'use strict';
// 校对席里的小屋。旧头像取自屋主公开的历年图册，来信只查原帖已发生的变化。
(()=>{
 const prints={
  cnd:'车尾一张糖纸',
  jog:'穿背心的小路',
  cht:'晚课纸船',
  rbl:'两条猫尾巴',
  mdm:'蓝鱼红尾巴',
  sbt:'桥下的两盏小灯',
  dlx:'站稳了的小翻领',
  lft:'从车窗里游过去的鱼',
  nph:'从掌心飞起来的伞',
  dkp:'月亮盘面',
  nbg:'篱笆上架着一颗番茄',
  cmb:'车头上冒出一朵布云',
  srf:'两边高高翘起的折纸船',
  flr:'坐在沙发上的闹钟',
  glw:'手电筒里的星',
  wve:'指向两页的书签',
  lgn:'窗台三联照',
  smm:'江堤留座片',
  mdr:'小车的归途灯片',
  mtg:'旧门下的饭桌照',
  eht:'五分钟夜车票',
  rly:'南堤重聚赛合照',
  bkp:'长凳上的立体书',
  pul:'针织厂的纳凉席',
  egr:'白鹭汀的第一卷胶片',
  kal:'挂在车把上的花',
  jug:'汤摊第一桌',
  jzi:'外婆接住的那一脚',
  skf:'爸爸的三本大字书',
  ses:'跟在车后的麻雀',
  elp:'伞沿下的一片纸雪',
  wnd:'招牌下的红圆点',
  rfl:'镜绳上的两只橘子杯',
  ped:'雨里的绿车铃',
  drf:'小鱼住进了空格',
  nws:'一刀剪出八扇窗',wbk:'暖壶旁的小星星',grt:'夹子送还的画',rsk:'追着星光的鞋',crn:'卷毛猫的小围兜',pxd:'长出叶子的蜡笔',dpl:'睡在笔架上的蚕',
  inkb:'课桌上的半扇窗',wed:'窗花里的小茶车',ocm:'咬住一口晚霞的鲤鱼',frq:'红针过半格',
  fly:'藏在袖口的萤火虫',cln:'趴在补丁上的稍等',sod:'汽水瓶里一盏小灯',ime:'两岔尾纸燕',
  sht:'载满星光的小船',dyr:'绿口袋里的早雀',blb:'连瓣纸水仙',lio:'咬住一片小青菜',
  wth:'玻璃球里的晚自习',hct:'藏在蓝围布里的小燕子',lex:'冒汽的三角米糕',lkr:'外套上的银杏牌',
  trn:'一截长长的绿皮车',pgr:'一对歪把搪瓷杯',brf:'戴草帽的饭团',btl:'扁瓶里的半轮月',
  stl:'八把白杠凳的还单',rod:'咬钩的鲫鱼',plum:'半杯梅汤',abc:'教室的一档珠',ndl:'醋瓶底的花砖',
  ltn:'绕圈的灯',pony:'还没上漆的木马',kpsTag:'印歪的取衣牌',mrb:'蓝珠里的小树',lab:'举着笔的左钳',
  kpsNib:'一截蓝铅笔',arc:'交回去的铜钥匙',typ:'一枚回车键',fin:'橡皮上画的小鱼',sgn:'缺角的招牌',
  wani:'小收音机',clk:'拧上发条的小车',nct:'铁皮月饼盒',spn:'冒泡的折纸船',cho:'绿漆车铃',
  oac:'一盏梨子灯',mth:'一根红尾巴',cap:'镜头盖',rhs:'带线头的星星',paw:'白耳朵',
  mov:'掌心的小货车',kpsSill:'抵住门的半块砖',win:'蓝布帘上的星星',sew:'缝歪的一颗星',race:'方格布上的 17',
  cnr:'一只黄胶鞋',reu:'写满字的收条',bkf:'一册有耳朵的书',umb:'补了蓝角的红伞',impr:'六张脸的窗户',
  pen:'绿色冰棍',bus:'前挡风玻璃',pcd:'红杆排笔',mlk:'缺口奶票',ktf:'一弯翘翅',
  bth:'冰勺里的玻璃珠',tgm:'摊平的杨梅糖',pkt:'海绿盘角的双耳',slv:'小葫芦秤砣',cbx:'两耳朵的长脖子',
  juk:'薄荷柠檬水',vcr:'绿把手跳绳',tos:'两颗铁皮蛙眼',vot:'缩进去的天线'
 };
 const gifts=[{key:'leaf',title:'杯里的绿萝',desc:'快关机的时候，靠窗的同学掐了一小枝给我。'},
  {key:'mug',title:'缺口的蟹杯',desc:'杯底还贴着机房的座号。用来盛回形针，正好不用洗。'},
  {key:'fan',title:'纸风车',desc:'风有点小。把它搬到电扇边上试试。'}];
 // 老头像仍能按原题名检索。相册和物件标签写的是玩家手里的成品。
 const keepsakes={ndl:'拼桌赠碗',wed:'第八桌留影',cnr:'黄胶鞋盖章底样',lab:'小蟹和北栈红票',bth:'汽水摊四连张',
  ocm:'西堤试机照',hct:'镜边的发样',mth:'银幕蛾影',cnd:'取糖口全景'};
 Q.giftName=k=>(k==='ndl'&&Q.noodleGift())||keepsakes[k]||prints[k];
 const faces=new Map();
 function pictureList(){
  if(!faces.size)for(const [author,row] of Object.entries(Q.people)){
   for(const label of row.avatars||[])faces.set(label.slice(5),{author,id:row.id,label})
  }
  const list=Q.atlasEntries(),order=r=>Math.max(0,...r.replies.map(id=>Number(S.tasks.echo?.[id])||0));
  const won=list.filter(r=>r.echo).sort((l,r)=>order(r)-order(l)).map(r=>{
   const face=r.key==='stl'?{author:'芦花伯',id:Q.people['芦花伯'].id,label:'2023 '+prints.stl}:
     faces.get(prints[r.key])||faces.get(Q.people[P[R[r.start].page].author]?.avatars?.at(-1)?.slice(5));
   return {key:r.key,title:r.title,face,r}
  });
  return {items:[...won,...gifts],hints:list.filter(r=>!r.echo).sort((l,r)=>l.seq-r.seq)}
 }
 const names=['日落时分','薄荷清晨','夜班的灯','过一阵雨'],frames=['樱木框','白边照','小金框'];
 const integer=(v,n,k=0)=>Number.isInteger(v)&&v>=0&&v<n?v:k;
 // 每个打开的小屋各记自己的查找词，关掉网页后不写进备份。
 const queries=new WeakMap();
 const scopes={all:'全部',shown:'已摆窗台',away:'未摆'};
 const types={all:'全部类型',work:'可重画作品',stamp:'普通纪念物'};
 // 同一张照片从草稿变成成品时会换来源。用本次浏览的进度核对，避免每打一个字重绘整本相册。
 const classified=new WeakMap();
 function isWork(m,v){
  if(!m.r||!works[m.key])return false;
  if(!classified.has(v))classified.set(v,new Map());
  const shelf=classified.get(v),source=JSON.stringify(S.tasks[m.key]);
  const before=shelf.get(m.key);
  if(before&&before.source===source)return before.own;
  const own=!!picture(m)?.own;
  shelf.set(m.key,{source,own});return own
 }
 const login='机房靠窗的位子，借给晚来的人。';
 function state(v=here()){
  const {items,hints}=pictureList(),find=key=>items.find(t=>t.key===key),d=S.tasks.den||{};
  const row=Array.isArray(d.row)?d.row:['leaf','','mug','','fan'];
  const slots=Array.from({length:5},(_,i)=>row.indexOf(row[i])===i&&find(row[i])?row[i]:'');
  const data={row:slots,sky:integer(d.sky,4),frame:integer(d.frame,3),visits:integer(d.visits,1000000),note:typeof d.note==='string'?d.note.slice(0,48):login};
  const replay=items.length>3&&v.denMode==='replay',place=integer(v.denPlace,5,1);
  // 用未筛选前的抽屉决定是否显示开关，避免一搜或一摆就丢掉筛选。
  const large=items.length>24;
  const scope=large&&typeof v.denScope==='string'&&owns(scopes,v.denScope)?v.denScope:'all';
  const area=large?integer(v.denArea,Q.streetNames.length):0;
  const kind=large&&typeof v.denKind==='string'&&owns(types,v.denKind)?v.denKind:'all';
  const query=items.length>8?queries.get(v)||'':'',words=query.trim().split(/\s+/).map(Q.matchText).filter(Boolean);
  const found=items.filter(m=>{
   if(replay&&!m.r)return false;
   if(area&&area!==m.r?.area)return false;
   if(kind!=='all'&&(!m.r||isWork(m,v)!==(kind==='work')))return false;
   if(scope!=='all'&&slots.includes(m.key)!==(scope==='shown'))return false;
   if(!words.length)return true;
   const local=[m.title,prints[m.key],keepsakes[m.key],Q.giftName(m.key),m.key==='pxd'&&Q.pixelName(),m.face?.author,m.face?.label,m.desc].filter(Boolean).map(Q.matchText);
   return words.every(w=>local.some(t=>t.includes(w))||m.r&&Q.streetMatch(m.r,w))
  });
  const pages=Math.max(1,Math.ceil(found.length/8)),page=Math.min(integer(v.denPage,items.length),pages-1);
  return {data,items,find,hints,place,page,pages,active:find(slots[place]),replay,large,scope,kind,area,query,found,batch:found.slice(page*8,page*8+8)}
 }
 Q.denWay=()=>`<div class="den-way">${S.guest?'':a('den','我的风铃小屋')+ ' · '}${a('roll','街坊通讯录')}</div>`;
 Q.denMail=view=>{
  if(S.guest)return '';
  if(view===1)return '<div class="den-way">'+a('roll','按昵称、爱好和头像找人 → 街坊通讯录')+'</div>';
  const count=Q.atlasEntries().filter(r=>r.echo).length;
  return count?'<div class="den-way">'+a('den','有 '+count+' 张纪念照，带回我的窗台 →')+b('denList','临时重玩','replay','jump')+'</div>':''
 };
 Q.denFind=(q,site,author,n)=>{
  if(site&&site!=='home'||!q&&!author)return '';
  const name=(author||q).replace(/^[@＠]/,'').trim(),person=owns(Q.people,name)?Q.people[name]:null;
  const hits=[];
  if(person&&P[person.id]&&pageAllowed(P[person.id]))hits.push(a(person.id,'去'+name+'家'));
  const town=/附近网友|谁在线|好友|通讯录|通迅录|联系人|电子名片|用过的头像|街坊名册|你可能认识|网友地图|找人|屋主/.test(q);
  if(town)hits.push(a('roll','翻街坊通讯录'));
  else if((!n&&name&&name.length<25)||person)hits.push(b('rollFind','去通讯录找人',name,'jump'));
  if(!S.guest){
   if(/我的小屋|我的小乌|我的风铃|我家|我的[主首]页|个人主页|我的空间|纪念品|收藏品|访问量|谁来过|论坛勋章|我玩过的|我点的歌|写日记|窗台|装扮|相框|值班校对员/.test(q))hits.push(a('den','回我的风铃小屋'));
   if(/最近浏览|访问记录|浏览记录|收藏夹|我的收藏|上次打开/.test(q))hits.push(b('more','翻收藏和最近关闭','','jump'));
   if(/收件箱|我的信箱|回信箱/.test(q))hits.push(a('mailbox','看值班信箱'));
   if(/谁来过|我的留言|我留过言|我的脚印/.test(q))hits.push(b('postBox','翻风铃留言',1,'jump'));
   if(/我玩过的|我的回信|回访旧帖/.test(q))hits.push(b('postBox','旧帖有动静',2,'jump'));
   if(/电脑桌面|桌面壁纸|换壁纸|桌面背景/.test(q))hits.push(a('pic','去图床挑壁纸'));
   if(/我点的歌|我的歌单/.test(q))hits.push(a('jukPlay','看我的歌单'));
  }
  if(/故事地图|随便看看|时间线|顺藤摸瓜/.test(q))hits.push(a('atlas','翻街坊图'));
  return hits.length?`<div class="den-way">${hits.join(' · ')}</div>`:''
 };



 // 有作品时从玩家保存的版本重新出图，不抓操作页，也不把图片塞进存档。
 const works={
  wve:'weavePrint',rly:'relayPrint',bkp:'popBookPrint',pul:'pulleyPrint',egr:'egretPrint',kal:'prismPrint',jug:'soupPrint',jzi:'kickPrint',skf:'bookTripPrint',ses:'seedPrint',elp:'shadowPrint',wnd:'shopPrint',dlx:'dollPrint',nws:'flowerPrint',nph:'albumPrint',nbg:'gardenPrint',cmb:'cloudPrint',flr:'floorPrint',
  lgn:'lgnPrint',smm:'smmPrint',mdr:'mdrPrint',mtg:'mtgPrint',eht:'ehtPrint',
  drf:'driftPrint',ped:'pedalPrint',rfl:'mirrorPrint',glw:'glowPrint',pcd:'postcardPrint',pxd:'pixelPrint',
  tgm:'paperSignPrint',inkb:'schoolPrint',sbt:'captionPrint',rbl:'ribbonPrint',sht:'starsPrint',
  wed:'weddingPrint',cnr:'cornerPrint',lab:'crabPrint',bth:'boothPrint',ocm:'exposurePrint',hct:'hairPrint',
  mth:'mothPrint',cnd:'sugarPrint',ndl:'noodlePrint'
 };
 // 第一张留样就能进相册和阁楼。街坊图等这条街的回信都到了才换图。
 Q.albumWork=row=>row?.echo&&!S.guest&&!Q.practicing()&&Q[works[row.key]]?.();
 Q.completedWork=row=>row?.echo&&!row.remaining.length&&Q.albumWork(row);
 // 芦花伯寄来的照片。白漆留在凳脚上，桌边是刚补齐的那张回单。
 function stoolStamp(){
  const c=QCWorld.paperCanvas(96,96);
  const {r,p,oval,poly,grad,label}=QCWorld.ink(c.getContext('2d'),8);
  const ink='#412337',rim='#99273a',hot='#de4236',lit='#ff8c5e',cream='#fff7d4';
  r(0,0,96,96,grad(0,95,'#2c233f','#7d384b','#ed9264'));
  for(let x=-6;x<96;x+=17){r(x,0,16,36,'#833440');r(x,0,2,37,'#ae534a');r(x+15,0,1,36,ink)}
  r(0,2,88,19,ink);r(0,4,87,15,'#ab3434');r(0,4,85,1,lit);
  label('芦 花 面 馆',44,11,12,cream);r(83,2,7,5,'#6b3840');r(86,7,4,4,'#7b3642');
  r(0,34,96,7,'#492537');r(0,38,96,3,'#81404a');
  for(let y=41;y<96;y+=12){r(0,y,96,1,'#94404a');r(0,y+1,96,1,'#f7ab74')}
  oval(44,82,43,6,'#832e3988');
  for(const [x,y]of [[10,29],[46,37]]){
   for(const u of [x+2,x+23]){
    const v=u<x+7?-3:3;
    poly(ink,u,y+12,u+9,y+12,u+v+9,y+47,u+v,y+47);
    poly(hot,u+2,y+19,u+7,y+19,u+v+7,y+45,u+v+2,y+45);
    r(u+v+1,y+36,7,4,cream);p(u+v+2,y+40,lit)
   }
   for(let i=3;i>=0;i--){
    const t=y+i*6;
    r(x,t,36,10,ink);r(x+1,t+1,34,7,rim);r(x+2,t+1,32,5,hot);
    r(x+3,t+1,28,1,lit);r(x+3,t+2,3,2,cream);
   }
   r(x+3,y-1,29,3,lit);r(x+12,y+1,10,2,rim)
  }
  r(50,68,45,26,ink);r(48,66,45,26,cream);
  r(50,68,41,1,'#c58453');r(50,89,41,1,'#c58453');
  oval(55,84,5,4,'#edca82');oval(55,84,4,3,'#f2da98');
  label('八把',62,78,11,ink);r(74,71,16,16,rim);r(75,72,14,14,'#ffead2');
  label('还',82,79,12,rim);r(78,72,5,1,rim);
  return c
 }
 function picture(item){
  if(!item?.r||S.guest||Q.practicing())return;
  if(item.preview)return item.preview;
  const work=Q.albumWork(item.r);
  const canvas=work||(item.key==='stl'?stoolStamp():item.face&&Q.paintPortrait(document.createElement('canvas'),item.face.label));
  if(!canvas)return;
  // 部分早期备份只留了回信标记。沿用街坊头像，注明底片缺失。
  const caption=item.key==='stl'?'芦花伯 · 两摞白杠凳，油纸上补了一个「还」。':work?work.dataset?.caption||Q.giftName(item.key)||item.title:
    keepsakes[item.key]?'旧头像 · '+item.face.label+'（原图未留存）':'';
  return item.preview={canvas,own:!!work,caption}
 }
 Q.albumItems=()=>S.guest||Q.practicing()?[]:pictureList().items.filter(m=>m.r);
 // 实物陈列在阁楼，风铃窗台摆的是相片。只更改玩家亲自选中的那一件。
 Q.toggleGift=k=>{
  const picks=S.river?.picks;
  if(S.guest||Q.practicing()||!picks)return '';
  const index=picks.indexOf(k),name=Q.giftName(k)||'旧相框';
  if(index>=0)picks.splice(index,1);
  else{
   if(!Q.atlasEntries().some(r=>r.key===k&&r.echo))return '';
   if(picks.length>=5)return '陈列架满了，先收回一件。';
   picks.push(k)
  }
  persist(false);Q.audio?.snip?.();
  return index<0?'「'+name+'」摆在了第 '+picks.length+' 格。':'已收回「'+name+'」。'
 };
 const frameLabel=k=>S.river.picks.includes(k)?'从阁楼陈列架取下':'放上阁楼陈列架';
 const shelfStamp=(k,stamp)=>{
  const pos=S.river.picks.indexOf(k);
  return pos<0?stamp:'阁楼 · 第 '+(pos+1)+' 格'
 };
 // 相片背面只夹已经送到这张桌上的信。回信入口沿用旧楼的定位和可见性。
 const returnLetter=new WeakMap();
 function lettersKey(m,one=''){
  const ids=m.r.replies,first=a(ids[0],one||'翻回信');
  if(ids.length===1)return first;
  const all='翻看 '+ids.length+' 封回信';
  if(!one)return b('denLetters',all,m.key,'jump');
  return '<span class="den-bundle">'+first+b('denLetters','共 '+ids.length+' 封 ›',m.key,'jump','aria-label="'+all+'"')+'</span>'
 }
 function postcard(m){
  const list=m.r.replies.map(id=>{
   const item=Q.echoInfo(id);
   return '<button type="button" data-go="'+esc(id)+'"><b>'+esc(item.name)+'</b><span>'+esc(item.title)+'</span></button>'
  });
  return '<section class="den-letters off-echo" aria-label="相片背面的回信"><header>'+
   b('denAlbum','翻回照片',m.key,'den-btn')+'<strong>'+list.length+' 封来信</strong></header>'+list.join('')+'</section>'
 }
 function album(id='',direction=0,flip=false,fromReply=''){
  if(S.guest||Q.practicing())return;
  const photos=Q.albumItems(),n=photos.length;
  if(!n)return;
  const start=id?photos.findIndex(m=>m.key===id):0;
  if(start<0)return;
  const pos=(start+direction+n)%n,m=photos[pos],pic=picture(m);
  if(!pic)return;
  const next=(d,txt)=>b('denTurn',txt,d,'den-btn',`aria-label="${d<0?'上一张':'下一张'}纪念照"`);
  const from=m.r.replies[0];
  flip=flip&&m.r.replies.length>1;
  const named=m.key==='pxd'&&pic.own&&Q.pixelName();
  const line=Q.echoInfo(from),caption=named?m.title:pic.caption||m.face?.label||line?.title||Q.giftName(m.key)||m.title;
  const stamp=pic.own?'本机留影':m.key==='stl'?'芦花伯 寄':(m.face?.author||'街坊')+'的旧头像';
  const w=window.QCWorld,home=w&&!w.classic()&&S.river.flags.pc;
  const shelf=home?b('denHang',frameLabel(m.key),m.key,'den-btn','aria-pressed="'+S.river.picks.includes(m.key)+'"'):'';
  const work=home&&pic.own?w.button('hangOwn:'+m.key,'给作品选阁楼位置','den-btn'):'';
  modal('窗台相册　'+(pos+1)+' / '+n,
   `<section class="den-album" data-photo-key="${m.key}" data-source="${pic.own?'work':'stamp'}" aria-label="纪念照">
    <div class="den-strip">${n>1?next(-1,'‹ 上一张'):''}<strong aria-live="polite">${esc(named||m.title)}</strong>${n>1?next(1,'下一张 ›'):''}</div>
    ${flip?postcard(m):`<figure><div class="den-large"></div><figcaption><span>${esc(caption)}</span><small${home?' class="den-position" role="status" data-stamp="'+esc(stamp)+'"':''}>${esc(home?shelfStamp(m.key,stamp):stamp)}</small>${shelf}${work}</figcaption></figure>`}
    <div class="choices off-echo">${(flip?'':lettersKey(m,(line?.name||'街坊')+'的回信'))+a(m.r.play,'回到「'+m.r.verb+'」')}
      ${b('denLocate','去小屋窗台',m.key,'primary')}</div>
   </section>`,'den-zoom');
  const zone=ins.querySelector('.den-album');
  if(flip){
   zone.querySelector('.den-letters').onclick=e=>{
    const link=e.target.closest('[data-go]'),v=here();
    if(link&&v.id==='den'&&m.r.replies.includes(link.dataset.go))
     returnLetter.set(v,[m.key,link.dataset.go])
   };
  }else{
   const box=zone.querySelector('.den-large'),image=document.createElement('canvas');
   image.width=pic.canvas.width;image.height=pic.canvas.height;
   image.getContext('2d').drawImage(pic.canvas,0,0);
   image.setAttribute('role','img');image.setAttribute('aria-label',named||caption);
   image.style.aspectRatio=image.width+' / '+image.height;
   image.style.width=Math.min(100,65*image.width/image.height)+'%';
   box.append(image)
  }
  if(n>1){
   zone.onkeydown=e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    if(e.key==='Home'||e.key==='End')album(photos[e.key==='Home'?0:n-1].key);
    else album(m.key,e.key==='ArrowLeft'?-1:1)
   };
   if(!flip)zone.querySelector(`[data-act=denTurn][data-val="${direction<0?-1:1}"]`).focus({preventScroll:true})
  }
  if(flip)focusChoice([...zone.querySelectorAll('.den-letters [data-go]')].find(el=>el.dataset.go===fromReply)||zone.querySelector('[data-act=denAlbum]'))
 }

 function drawThing(g,x,y,item,frame,spin){
  if(!item)return;
  const {box,dot,poly,line,star,pt,ctx}=g,shade='#382947',ivory='#fff5ce',gold='#ffcf67',coral='#f37155';
  ctx.save();ctx.translate(x-16,y-32);
  const r=(x,y,w,h,c)=>{box(x,y,w,h,shade);box(x+1,y+1,w-2,h-2,c)};
  if(item.key==='leaf'){
   for(const [i,j,s] of [[6,9,0],[13,3,1],[23,6,2],[26,14,0],[11,13,2],[19,11,1],[6,18,1]]){
    line(15,22,i,j,'#24594e',2);dot(i,j,5,3,shade);dot(i,j-2,3,3,shade);
    dot(i,j,4,2,['#289475','#74be75','#a6ce60'][s]);dot(i,j-2,2,2,s===2?'#a6ce60':'#65ca7a');box(i-2,j-2,3,1,'#e7f89c')
   }
   r(10,19,12,12,'#a4d6e1');box(11,25,10,4,'#669dcc');box(10,28,2,2,shade);box(20,28,2,2,shade);
   line(16,18,15,28,'#42856f');line(13,18,17,27,'#488561');box(12,21,1,6,ivory);box(12,23,8,1,ivory);box(19,25,1,3,ivory);
  }else if(item.key==='mug'){
   r(20,16,10,11,coral);r(22,18,6,6,ivory);r(4,14,20,17,ivory);box(5,27,18,3,'#8ecdd4');box(4,14,20,2,'#387fb3');box(7,14,2,1,shade);
   dot(14,23,4,2,coral);dot(8,21,2,2,coral);dot(20,21,2,2,coral);box(8,19,1,2,ivory);box(20,19,1,2,ivory);
   for(let u of [12,16]){box(u,20,1,2,shade);box(u,24,1,2,coral)}
   for(let i=0;i<3;i++){let X=8+i*4,Y=3+(i%2)*3;line(X,13,X+i-1,Y,shade,2);line(X+1,13,X+i,Y,[gold,'#80d8c1',coral][i])}
  }else if(item.key==='fan'){
   r(15,10,3,20,'#e7a464');r(8,27,17,4,coral);box(10,28,4,1,ivory);
   ctx.save();ctx.translate(16,12);
   for(let i=0;i<4;i++){
    ctx.rotate(Math.PI/2);poly(shade,[0,1,-2,-9,6,-12,9,-6,2,2]);poly(['#f77c66','#b698e7','#7adecf',gold][(i+spin)%4],[0,0,-1,-8,6,-11,8,-6,2,1]);poly('#fff1c5',[0,0,1,-6,6,-10,3,-6])
   }
   ctx.restore();dot(16,12,3,3,shade);dot(16,12,2,2,gold);pt(15,11,ivory)
  }else if(item.face){
   const [ed,body,glint]=[['#542a3a','#b65f45','#ffd194'],['#765060','#fff9dc','#fffcff'],['#743e43','#efad42','#fff59a']][frame];
   if(frame!==1){poly(shade,[11,23,22,23,27,31,6,31]);box(10,28,13,2,ed)}
   box(2,1,28,frame===1?30:28,ed);box(3,2,26,frame===1?28:26,body);box(3,2,26,1,glint);box(3,2,1,25,glint);
   const work=picture(item)?.canvas;
   box(5,4,22,22,ed);
   if(work){
    const scale=20/Math.max(work.width,work.height);
    const w=Math.max(1,Math.round(scale*work.width)),h=Math.max(1,Math.round(scale*work.height));
    box(6,5,20,20,'#24233e');ctx.imageSmoothingEnabled=false;
    ctx.drawImage(work,Math.round(16-w/2),Math.round(15-h/2),w,h)
   }
   if(frame===2)for(let l of [3,28])for(let t of [2,27])star(l,t,glint,1);
   if(frame===1){box(10,27,11,1,'#927382');pt(23,27,coral)}
  }else{
   r(4,11,24,18,ivory);line(5,12,16,21,'#b26b48');line(16,21,26,12,'#b26b48');dot(16,21,3,3,coral);star(16,21,ivory,1)
  }
  ctx.restore()
 }
 function vista(canvas,s){
  const g=art(canvas,320,128),{box,dot,line,pt,star,wire,poly,grad,glow}=g,sky=s.data.sky;
  const [top,haze,hot,lit,bank,roof,brick,shut,fabric,fold,glint]=[
    ['#4e56aa','#cb86c2','#ffb084','#fff4b7','#ae729e','#7f5a94','#43427d','#59569f','#714f83','#9f6087','#ffb689'],
    ['#4695b9','#7ed8cd','#ffedb5','#fffbe7','#69bcb7','#5fa0a8','#547684','#9dd8cd','#5a7899','#75bcaa','#ffefb7'],
    ['#252354','#413e89','#ad7db3','#fff4b6','#61538f','#383365','#242747','#4b447d','#332952','#58456f','#9379b7'],
    ['#505684','#878ab1','#e6b7c0','#fff1cf','#767598','#63587d','#444368','#6b709e','#405576','#687b9d','#a7ccdb']
  ][sky];
  grad(0,82,top,haze,hot);box(0,81,320,34,bank);
  const night=sky===2,rain=sky===3;
  for(let k=1;k<=68;k++){
   const x=(k*97+k*k*7)%320,y=(k*47+k*k)%54;
   if(night||!rain&&k%5===0)k%8?pt(x,y,lit):star(x,y,lit,k%3+1);
   if(!night)box(x,y+4,k%18+1,1,lit+'39')
  }
  const sun=night?212:sky===1?118:219,Y=night?25:sky===1?36:53;
  if(!rain){
   glow(sun,Y,36,lit+'ba');dot(sun,Y,11,11,lit);
   if(night)dot(sun-4,Y-4,10,10,'#3d3b85')
  }
  for(let i=0;i<4;i++){
   const x=[47,130,236,305][i],y=[24,44,9,33][i];
   for(let j=-8;j<=8;j++){
    let z=9-(Math.abs(j)>>1),X=x+j*5,H=y+Math.round(j*j/12+Math.sin(j*2+i)*2);
    dot(X,H,z,z-3,night?haze:rain?'#b2b1c5':hot);dot(X,H+2,z,z-3,night?'#323067':rain?'#7d81a7':haze)
   }
  }
  for(let x=0;x<320;x++){
   const y=63+Math.round(Math.sin(x/14)*5+Math.sin(x/37)*6+Math.cos(x/6)*2);
   box(x,y,1,82-y,bank)
  }
  for(let i=0;i<35;i++){
   const x=i*10,y=64+(i*17%13);box(x,y,9,82-y,roof);box(x+4,y-2,4,2,roof);
   for(let k=0;k<4;k++)box(x+2+(k%2)*4,y+3+4*(k>>1),2,1,k&&i%3?shut:lit)
  }
  box(0,82,320,15,haze);box(0,82,320,1,hot);
  for(let k=0;k<110;k++)box(k*47%320,82+(k*11)%10+Math.floor(k/9),1+k%9,1,k%3?hot:lit);
  for(let i=0;i<8;i++){
   const x=55+i*29,y=78;wire(x,y,x+29,y,-6,brick);box(x,y-2,2,8,brick);box(x,y-8,29,2,brick);box(x,y-8,29,1,lit)
  }
  for(let i=0;i<4;i++){
   const x=[0,42,251,280][i],y=[42,62,56,38][i];
   box(x,y,46,105-y,brick);box(x-2,y-2,49,2,roof);box(x+12,y-6,18,4,brick);box(x+19,y-14,1,8,brick);box(x+15,y-12,9,1,brick);
   for(let u=0;u<5;u++)for(let v=0;v<6;v++){
    const on=(i*3+u*17+v*13)%7>=(sky===1?6:4);
    box(x+3+u*8,y+4+v*8,5,5,on?(u%2?lit:hot):shut);box(x+5+u*8,y+4+v*8,1,5,brick)
   }
  }
  wire(0,0,319,23,17,brick);wire(0,6,319,20,22,brick);wire(0,25,89,3,12,brick);
  for(let x of [157,166]){dot(x,27,2,2,brick);dot(x+1,25,1,1,brick);line(x,28,x-3,31,brick);pt(x+3,25,brick)}
  if(rain)for(let i=0;i<110;i++){
   const x=i*79%320,y=(i*i+47*i)%100;line(x,y,x-2,y+5+i%4,'#e8fffe97');pt(x-2,y+8,'#fffef7')
  }
  box(0,94,320,8,'#49365b');box(0,95,320,2,glint);box(0,99,320,2,fold);
  for(let x of [75,238]){box(x,0,5,96,'#49365b');box(x+4,0,1,96,glint);box(x+1,0,1,96,fold)}
  for(let side of [0,1]){
   const x=side?319:0,t=side?-1:1;
   for(let k=0;k<5;k++){
    const X=x+t*(44-k*8);poly(k%2?fabric:fold,[x,0,X,0,x+t*(19-k*2),61,X-t*14,102,x,102]);
    line(X,0,x+t*(19-k*2),61,k===0?glint:fabric);line(x+t*(19-k*2),61,X-t*14,101,glint)
   }
   box(x-t,58,t*24,5,'#4b3457');box(x-t,59,t*24,2,goldTrim(sky));dot(x+t*21,61,3,3,glint)
  }
  const brown='#513046',lip=sky===2?'#936279':'#cd7e65';
  box(0,100,320,28,brown);box(0,102,320,15,lip);box(0,103,320,3,glint);box(0,117,320,1,'#ffcd94');
  box(0,120,320,8,'#754055');box(0,121,320,1,lip);
  for(let i=0;i<42;i++)box((i*73)%319,105+i%11,2+i%9,1,'#803b4c65');
  for(let i=0;i<5;i++){
   const x=44+58*i,it=s.find(s.data.row[i]);dot(x,110,19,3,it?'#572e49a6':'#99536372');
   if(it)drawThing(g,x,111,it,s.data.frame,sky);
   else{box(x-5,108,11,2,'#fff0c3');box(x,105,2,8,'#fff0c3')}
   if(i===s.place){box(x-16,115,32,3,'#ffda61');poly('#fff1a9',[x-6,125,x,119,x+6,125]);star(x+20,84,lit,2)}
  }
 }
 function goldTrim(sky){return sky===2?'#c7866b':'#ebaf68'}


 function info(s){
  const {active:m,place:i}=s;
  const title=`<b>第 ${i+1} 格 · ${m?esc(m.title):'空着'}</b>`;
  if(!m)return title+'<span>点下面的一件小东西摆上来。</span>';
  const face=m.face,pic=picture(m);
  const label=pic?.caption||(face?face.author+'的旧头像 · '+face.label:'街坊寄来的信');
  return title+(m.desc?`<span>${m.desc}</span>`:`<span>${esc(label)}</span>
    <span class="den-links">${b('denAlbum','看大图',m.key,'jump')+a(m.r.replies[0],'翻回信')+(m.r.replies.length>1?lettersKey(m):'')+b('denReplay','再玩一次',m.key,'jump','title="从头重玩，原进度和收藏不变"')+(face?a(face.id,'去屋主家'):'')}</span>`)+
   b('denAway','收起来','','jump')
 }
 const ctrl=(k,label,value,pressed)=>b(k,label,value,'den-btn','aria-pressed="'+pressed+'"');
 function categories(s){
  if(!s.large)return '';
  const pick=(id,caption,data,current)=>`<select id="den-${id}" aria-label="${caption}" aria-controls="den-results">${
   Object.entries(data).map(([k,label])=>`<option value="${k}"${String(current)===k?' selected':''}>${label}</option>`).join('')
  }</select>`;
  return `<div class="den-categories">${pick('area','按街坊找纪念照',Q.streetNames,s.area)}${pick('kind','按作品类型找纪念照',types,s.kind)}</div>`
 }
 function printsView(s){
  const {items,query,replay}=s,count=items.length-3;
  const filterBar=s.large?`<div class="den-scopes" role="group" aria-label="按是否已摆上窗台筛选">${Object.entries(scopes).map(([id,label])=>ctrl('denScope',label,id,s.scope===id)).join('')}</div>`:'<label for="den-find">翻抽屉</label>';
  return `<section class="den-shelf" aria-label="我的抽屉">
   <div class="den-toolbar"><b>我的抽屉 <span>纪念照 ${count} 张</span></b>
   ${count?`<span class="den-links">${ctrl('denMode','摆上窗台','sill',!replay)+ctrl('denMode','临时重玩','replay',replay)}</span>`:''}</div>
   <small>${replay?'点一张照片从头玩。退出后回到这里，保留原进度和窗台摆法。':'先点窗台上的位置，再选物件。选到已摆的，会交换位置。收到故事的第一封回信就有纪念照。'}</small>
   ${items.length>8?`<div class="den-look">${filterBar}${categories(s)}<input type="search" id="den-find" aria-label="查找故事、玩法、街坊或物件" maxlength="44" autocomplete="off" value="${esc(query)}" placeholder="故事或物件" title="查故事、玩法、街坊或物件，可以用空格隔开多个词" aria-controls="den-results">${b('denClear','清空','','jump')}</div>`:''}
   <div id="den-results">${results(s)}</div></section>`
 }
 function results(s){
  const {page,pages,data,found,replay,query,scope,kind,area}=s;
  const narrowed=kind!=='all'||area;
  const count=narrowed||query.trim()||scope!=='all'?'<span class="den-found">找到 </span>'+found.length+(replay?' 张':' 件'):'';
  if(!found.length&&narrowed)return `<p class="den-empty" role="status">这组条件下没有纪念照。${b('denReset','清除筛选','','jump')}</p>`;
  if(!found.length&&scope!=='all')return `<p class="den-empty" role="status">「${scopes[scope]}」里没有${query.trim()?'符合条件的':''}${replay?'纪念照':'物件'}。${b('denScope','看全部','all','jump')}</p>`;
  if(!found.length)return '<p class="den-empty" role="status">'+(replay?'没找到能重玩的纪念照。试试换个词，或切到「摆上窗台」找摆件。':'没有找到。换个词试试，或清空搜索。')+'</p>';
  return `${count||pages>1?`<div class="den-toolbar"><span role="status">${count}</span>${pages>1?
   `<span class="den-pager">${b('denPage','上页',(page+pages-1)%pages,'jump','aria-label="上一页"')} ${page+1}/${pages} ${b('denPage','下页',(page+1)%pages,'jump','aria-label="下一页"')}</span>`:''}</div>`:''}
   <div class="den-grid">${s.batch.map(m=>{
    const n=data.row.indexOf(m.key),where=replay?'从头重玩 ↗':n===-1?'摆上窗台':'在第 '+(n+1)+' 格';
    const action=replay?'data-act="denRun"':'data-act="denPut" aria-pressed="'+(n===s.place)+'"';
    return `<button class="den-print" ${action} data-val="${m.key}" aria-label="${esc(m.title)} · ${where}">
     <canvas width="32" height="32" data-den="${m.key}" aria-hidden="true"></canvas>
     <span>${esc(m.title)}<small>${where}</small></span></button>`
   }).join('')}</div>`
 }
 function drawPhotos(el,s){
  for(const icon of el.querySelectorAll('canvas[data-den]'))drawThing(art(icon,32,32),16,32,s.find(icon.dataset.den),s.data.frame,s.data.sky)
 }
 function showPrints(){
  const s=state(),area=$('den-results');
  area.innerHTML=results(s);drawPhotos(area,s);
  return area
 }
 function filter(field){
  const v=here();
  queries.set(v,field.value.slice(0,44));v.denPage=0;
  showPrints();revealResults()
 }
 function revealResults(jump=false){
  const first=paper.querySelector('.den-print,.den-empty'),shelf=paper.querySelector('.den-shelf');
  if(!first||!shelf)return;
  const vp=paper.getBoundingClientRect(),bottom=first.getBoundingClientRect().bottom;
  if(jump||bottom>vp.bottom){
   const edge=shelf.getBoundingClientRect().top;
   // 放大字号时优先让输入框和命中项同屏。
   const buttons=shelf.querySelector('.den-links')?.getBoundingClientRect().top;
   const start=bottom-edge<vp.height-12?edge:bottom-buttons<vp.height-12?buttons:($('den-find')||first).getBoundingClientRect().top;
   paper.scrollTop+=start-vp.top-6
  }
 }
 function openShelf(){
  revealResults(true);
  ($('den-find')||paper.querySelector('.den-print'))?.focus({preventScroll:true})
 }
 function notes(s,v){
  const n=integer(v.denNext,s.hints.length),offer=s.hints[n];
  const footsteps=Object.keys(S.ink).filter(id=>S.ink[id]&&P[id]&&pageAllowed(P[id])&&Q.people[P[id].author]?.id===id)
   .sort((l,r)=>(S.tasks.bell?.[r]?.order||0)-(S.tasks.bell?.[l]?.order||0));
  const track=footsteps.slice(0,5).map(id=>a(id,P[id].author)).join(' ');
  return `<div class="den-scrap">
   <div><b>去过的门牌</b><div class="den-links">${track||'还没给街坊留过脚印。'}</div>
    <div class="den-links">${a('roll','翻通讯录')+b('postBox','风铃留言',1,'jump')+b('postBox','旧帖有动静',2,'jump')}</div></div>
   <div><b>下楼走一圈</b>${offer?`<p>${esc(offer.note)}</p><div class="den-links">${offer.last?b('atlasResume','接着逛 · '+offer.title,offer.key,'jump'):a(offer.start,offer.title)}
    ${s.hints.length>1?b('denNext','换一家',(n+1)%s.hints.length,'jump'):''}</div>`:'<p>每一站都带回照片啦。</p>'}
    <div class="den-links">${a('atlas','摊开街坊图')+a('jukPlay','去电台排歌')}</div></div></div>
    ${Q.ribbonLinks?.()||''}${Q.tgmStamp?.()||''}`
 }
 Q.den=v=>{
  if(S.guest)return '';
  if(Q.practicing())return `<section class="den"><header><h1>我的风铃小屋</h1></header>
   <div class="den-wrap"><p>正在重玩「${esc(practice.row.title)}」。原来的纪念照都在窗台上，这一轮的操作只留到退出为止。</p>
   ${b('denExit','退出重玩，回到窗台','','primary')}</div></section>`;
  const s=state(v),{data:d,items,find,place}=s;
  const count=String(d.visits).padStart(5,'0');
  return `<section class="den"><header><div><h1>我的风铃小屋</h1><small>值班校对员　·　本机第 <code>${count}</code> 次打开</small></div>
   <span class="den-links">${a('home','风铃首页')+a('roll','通讯录')+(items.length>3?b('denAlbum','翻相册','','jump')+b('denJump','翻抽屉 ↓','','jump'):'')}</span></header>
   ${Q.wornBadge?.()||''}<div class="den-note">${Q.dollBadge?.()||''}<span>${esc(d.note)||'今天没有留字。'}</span>${b('denEdit','改签名档','','jump')}</div>
   ${Q.lightBadge?.()||''}
   ${Q.classMemory?.()||''}<div class="den-window">
    <canvas width="320" height="128" aria-label="${names[d.sky]}，架空线上的雀，桥下的江面与靠窗的一排纪念品" role="img" id="denView"></canvas>
    <div class="den-positions">${d.row.map((key,i)=>{
     const explain='第 '+(i+1)+' 格 · '+(find(key)?.title||'空着');
     return b('denPick','',i,'den-pick',`aria-pressed="${i===place}" aria-label="${esc(explain)}" title="${esc(explain)}"`)
    }).join('')}</div>
   </div>
   <div class="den-wrap">
    <div class="den-toolbar"><span class="den-links">${names.map((t,i)=>ctrl('denSky',t,i,i===d.sky)).join('')}</span>
     ${items.length>3?b('denFrame','换相框 · '+frames[d.frame],'','den-btn'):''}</div>
    <div class="den-info" role="status">${info(s)}</div>
    ${printsView(s)}
    ${notes(s,v)}
   </div></section>`
 };
 function repaint(k,val){
  refresh();
  const el=paper.querySelector('[data-act="'+k+'"]'+(val==null?'':'[data-val="'+val+'"]'));
  if(el){el.focus({preventScroll:true});const rect=el.getBoundingClientRect(),vp=paper.getBoundingClientRect();
   if(rect.bottom>vp.bottom||rect.top<vp.top)el.scrollIntoView({block:'nearest'})}
 }
 // 常驻在浏览器工具栏下方，最小化时移到桌面。切换页面、标签都能找回退出键。
 function practiceBar(){
  let bar=$('denPractice');
  if(!Q.practicing()){bar?.remove();return}
  if(!bar){
   bar=document.createElement('nav');bar.id='denPractice';
   bar.setAttribute('aria-label','临时重玩');
   bar.innerHTML=`<b>重玩不存档</b><span>${esc(practice.row.title)}</span>
    ${b('denAgain','从头再来','','den-btn')+b('denExit','退出重玩','','den-btn','title="回到我的窗台"')}`;
  }
  if(S.hidden){if(bar.parentNode!==document.body)document.body.append(bar)}
  else if(bar.parentNode!==main)main.insertBefore(bar,paper)
 }
 // 存档入口还可能来自开始菜单、浏览器菜单、警告条和发布预览。
 const saveActions=new Set(['storage','import','export','loadOK','before','beforeOK','reset','resetOK','freshCopy','freshOK']);
 document.addEventListener('click',e=>{
  if(!Q.practicing()||!saveActions.has(e.target.closest('button')?.dataset.act))return;
  e.preventDefault();e.stopPropagation();
  if(!$('drawer').hidden)setDrawer(false,true);
  modal('临时重玩',`<p>本轮不会写入存档。请先回到窗台，再管理原来的存档。</p>
   <div class="choices">${b('close','继续重玩')+b('denExit','退出重玩，回到窗台','','primary')}</div>`)
 },true);
 function action(k,val,btn){
  if(k==='denExit'&&Q.practicing()){Q.exitPractice();return true}
  if(k==='denAgain'&&Q.practicing()){playPractice();return true}
  if(!k.startsWith('den')||S.guest||Q.practicing())return false;
  if(k==='denLetters'){album(val,0,true);return true}
  if(k==='denAlbum'){
   const back=btn?.closest('.den-letters');
   album(val);
   if(back)focusChoice(ins.querySelector('[data-act=denLetters]'));
   return true
  }
  if(k==='denHang'){
   if(dlg.open&&ins.querySelector('[data-photo-key]')?.dataset.photoKey===val){
    const before=S.river.picks.includes(val);
    const msg=Q.toggleGift(val),status=ins.querySelector('.den-position');
    if(!msg||!status)return true;
    status.textContent=before===S.river.picks.includes(val)?'架满，先取一件':shelfStamp(val,status.dataset.stamp);
    const key=ins.querySelector('[data-act=denHang]');
    key.textContent=frameLabel(val);key.setAttribute('aria-pressed',S.river.picks.includes(val))
   }
   return true
  }
  if(k==='denTurn'){
   const current=ins.querySelector('[data-photo-key]')?.dataset.photoKey;
   if(dlg.open&&current&&Math.abs(+val)===1)album(current,+val);
   return true
  }
  if(k==='denList'){
   if(Q.atlasEntries().some(r=>r.echo))go('den',{denMode:'replay',denFocus:true});
   else go('atlas');
   return true
  }
  if(k==='denLocate'){
   const n=pictureList().items.findIndex(item=>item.key===val&&item.r);
   if(n<0)return true;
   const options={denMode:'sill',denScope:'all',denArea:0,denKind:'all',denPage:Math.floor(n/8)};
   shut();
   if(here().id==='den'){
    queries.delete(here());Object.assign(here(),options);refresh()
   }else go('den',options);
   focusChoice(paper.querySelector(`[data-act=denPut][data-val="${val}"]`));return true
  }
  if(here().id!=='den')return false;
  const v=here(),s=state(v),d=s.data,index=Number(val);let key=k,match;
  switch(k){
   case 'denJump':openShelf();return true;
   case 'denMode':
    v.denMode=val==='replay'?'replay':'sill';v.denPage=0;match=v.denMode;break;
   case 'denScope':
    if(!s.large||!owns(scopes,val))return true;
    v.denScope=val;v.denPage=0;match=val;break;
   case 'denReset':
    Object.assign(v,{denScope:'all',denArea:0,denKind:'all',denPage:0});
    queries.delete(v);refresh();openShelf();return true;
   case 'denClear':{
    const field=$('den-find');
    if(field){field.value='';filter(field);focusChoice(field)}
    return true
   }
   case 'denRun':{
    const row=s.replay&&s.batch.find(m=>m.key===val)?.r;
    if(row)playPractice(row,true);
    return true
   }
   case 'denReplay':
    if(s.active?.key===val&&s.active.r)playPractice(s.active.r);
    return true;
   case 'denEdit':
    modal('我的签名档',`<form id="denForm"><label for="denGreeting">窗边留一句</label><textarea rows="3" maxlength="48" id="denGreeting">${esc(d.note)}</textarea><div class="splitfoot"><small>只在这台电脑显示</small><button class="primary">贴在窗边</button></div></form>`);return true;
   case 'denPage':{
    // 只替换照片和页码，窗口、筛选和输入光标仍留在这层抽屉。
    const direction=btn?.matches(':first-child')?'first-child':'last-child';
    v.denPage=integer(index,s.pages);
    focusChoice(showPrints().querySelector('.den-pager button:'+direction));
    persist();return true
   }
   case 'denNext':v.denNext=integer(index,s.hints.length);break;
   case 'denSky':d.sky=integer(index,4);match=d.sky;break;
   case 'denFrame':d.frame=(d.frame+1)%3;break;
   case 'denPick':v.denPlace=integer(index,5);match=v.denPlace;break;
   case 'denAway':d.row[s.place]='';key='denPick';match=s.place;break;
   case 'denPut':{
    const item=s.find(val);if(!item)return true;
    const old=d.row.indexOf(val);
    if(old>=0)d.row[old]=d.row[s.place];
    d.row[s.place]=val;key='denPick';match=s.place;
    notify('第 '+(s.place+1)+' 格 · '+item.title);break
   }
   default:return false
  }
  S.tasks.den=d;repaint(key,match);return true
 }
 Q.modules.push({
  clock:practiceBar,
  arrive(v){
   if(v.id==='den'&&!S.guest&&!Q.practicing()&&!v.denOpened){
    v.denOpened=true;
    const s=state(v).data;s.visits=Math.min(s.visits+1,999999);S.tasks.den=s
   }
  },
  hydrate(el){
   const c=el.querySelector('#denView');if(!c||S.guest)return;
   const s=state();vista(c,s);
   drawPhotos(el,s);
   const field=el.querySelector('#den-find');
   if(field){
    for(const select of el.querySelectorAll('.den-categories select'))select.onchange=()=>{
     const visit=here();
     if(select.id==='den-area')visit.denArea=+select.value;
     else visit.denKind=select.value;
     filter(field);persist()
    };
    field.oninput=()=>filter(field);
    field.onkeydown=e=>{
     if(e.isComposing)return;
     if(e.key==='Enter'){e.preventDefault();focusChoice(el.querySelector('.den-print'))}
     else if(e.key==='Escape'){e.preventDefault();action('denClear')}
    }
   }
   c.parentElement.onkeydown=e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    const n=Number(e.target.closest('[data-act="denPick"]')?.dataset.val);
    if(!Number.isInteger(n))return;
    e.preventDefault();e.stopPropagation();action('denPick',e.key==='End'?4:e.key==='Home'?0:(n+(e.key==='ArrowLeft'?4:1))%5)
   }
  },
  after(v){
   const from=returnLetter.get(v);
   if(from){
    returnLetter.delete(v);
    if(!S.guest&&!S.hidden&&!Q.practicing()&&!dlg.open&&Q.hasEcho(from[1]))album(from[0],0,true,from[1])
   }
   if(v.id==='den'&&v.denFocus&&!S.guest&&!Q.practicing()){
    delete v.denFocus;openShelf()
   }
  },
  action,
  submit(form){
   if(form.id!=='denForm'||here().id!=='den'||S.guest)return;
   const d=state().data;d.note=$('denGreeting').value.trim().slice(0,48);
   S.tasks.den=d;shut();repaint('denEdit');notify('签名档贴好了。')
  }
 })
})();
