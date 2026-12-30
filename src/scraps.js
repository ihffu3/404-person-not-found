'use strict';
// 只替换屏上正在看的操作提示。触摸、鼠标和外接键盘共用一套控件，不重绘原件。
{
 let touch=globalThis.matchMedia?.('(pointer:coarse)').matches||false;
 Q.inputHint=(tap,key)=>`<i class="inputHint" data-tap="${esc(tap)}" data-keytip="${esc(key)}">${esc(touch?tap:key)}</i>`;
 Q.useTapHints=next=>{
  if(next===touch)return;
  touch=next;
  for(const tip of document.querySelectorAll('i.inputHint'))
   tip.textContent=touch?tip.dataset.tap:tip.dataset.keytip
 }
}
// 同一张底片可以有几份不同的存件。旧档的 key 也被对照栏引用，只读它，不改写。
const photoPlaces={quote:'7 楼留底',old:'图床副本',offline:'晚班图袋',imprLight:'六联试样'};
const sampleStamp={at:'2008-08-16 20:23',author:'小港照相馆',source:'old',version:1};
function savedPhotoVia(c){
 if(c.image!==1||!owns(photoPlaces,c.id))return '';
 if(c.id!=='old')return c.id;
 if(owns(photoPlaces,c.via))return c.via;
 return owns(photoPlaces,c.pagePos?.id)?c.pagePos.id:'old'
}
function oldPhotoVia(fallback='old'){
 const page=here().id;
 if(S.guest)return ['old','quote','offline'].includes(page)?page:'old';
 if(dlg.open){
  const from=ins.querySelector('#ticketKeep,#rvLoupe')?.dataset.photoVia;
  if(owns(photoPlaces,from))return from;
  if(dlg.classList.contains('scrapbook')){
   const sources=new Set(S.clips.filter(c=>S.pins.includes(c.key)).map(savedPhotoVia).filter(Boolean));
   if(sources.size===1)return [...sources][0]
  }
 }
 if(['old','quote','offline'].includes(page))return page;
 if(page==='imprLight'&&S.tasks.impr?.done)return 'imprLight';
 const last=tab().stack[tab().at-1];
 if(page==='ledger'&&last&&!last.viewOnly&&owns(photoPlaces,last.id)&&(last.id!=='imprLight'||S.tasks.impr?.done))return last.id;
 const previous=S.river?.flags.photoVia;
 if(owns(photoPlaces,previous))return previous;
 const saved=S.clips.find(savedPhotoVia);
 if(saved)return savedPhotoVia(saved);
 if(S.tasks.impr?.done)return 'imprLight';
 return S.visited.findLast(id=>id!=='imprLight'&&owns(photoPlaces,id))||fallback
}
// 视口独立于浮窗。局部坐标始终相对于 432×182 原图；拖动松手不摘录。
function mountViewer(old,crop,id,prior){
 const box=$('rvLoupe'),frame=$('zoomImage'),toggle=$('rvMagnify'),pan=$('rvPan');
 let pick=null;
 const center=()=>[(box.scrollLeft+box.clientWidth/2)/frame.offsetWidth,(box.scrollTop+box.clientHeight/2)/frame.offsetHeight];
 const fit=(large,at)=>{
  frame.style.width=large?'200%':'100%';box.classList.toggle('magnified',large);
  toggle.textContent=large?'看全图':'放大两倍';
  pan.innerHTML=crop?'点图摘录，拖动移图':large?Q.inputHint('拖动移图，轻点缩小','拖动或用方向键移图'):'点图放大';
  box.scrollLeft=frame.offsetWidth*at[0]-box.clientWidth/2;
  box.scrollTop=frame.offsetHeight*at[1]-box.clientHeight/2
 };
 const pos=e=>{
  const r=frame.getBoundingClientRect();
  return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height].map(v=>Math.max(0,Math.min(.999,v)))
 };
 box.center=center;
 fit(prior?prior.zoom:false,prior?.at||[old ? .77 : S.side==='R' ? .54 : .34,.58]);
 toggle.onclick=()=>fit(!box.classList.contains('magnified'),center());
 Q.dragSurface(frame);
 frame.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  pick={id:e.pointerId,x:e.clientX,y:e.clientY,u:box.scrollLeft,v:box.scrollTop};
  frame.setPointerCapture(e.pointerId);box.classList.add('holding')
 };
 frame.onpointermove=e=>{
  if(!pick||pick.id!==e.pointerId)return;
  const dx=e.clientX-pick.x,dy=e.clientY-pick.y;
  if(!pick.moved&&Math.hypot(dx,dy)<6)return;
  pick.moved=true;box.scrollLeft=pick.u-dx;box.scrollTop=pick.v-dy
 };
 frame.onpointercancel=frame.onlostpointercapture=()=>{pick=null;box.classList.remove('holding')};
 frame.onpointerup=e=>{
  if(!pick||e.pointerId!==pick.id)return;
  const moved=pick.moved;pick=null;box.classList.remove('holding');
  if(moved)return;
  const [x,y]=pos(e);
  if(crop)clipImage(id,Math.floor(x*432),Math.floor(y*182));
  else fit(!box.classList.contains('magnified'),[x,y])
 };
 box.onkeydown=e=>{
  const delta={ArrowLeft:[-34,0],ArrowRight:[34,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];
  if(delta){e.preventDefault();e.stopPropagation();box.scrollLeft+=delta[0];box.scrollTop+=delta[1]}
  if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle.click()}
 }
}
function showZoom(id,crop=false,at=null){
 if(S.guest&&here().id==='offline')return;
 const old=id!=='now',via=old?oldPhotoVia():'now',offline=via==='offline',print=via==='imprLight';
 if(S.guest)crop=false;
 const last=crop&&$('rvLoupe');
 const prior=last?{zoom:last.classList.contains('magnified'),at:last.center()}:at?{zoom:true,at}:null;
 const img=`<div class="overpic" id="zoomImage">${pic(old)}</div>`;
 const view=`<div id="rvLoupe" data-photo-via="${via}" tabindex="0" role="region" aria-label="原片，按回车缩放、用方向键移动">${img}</div>
   <div class="rvMagnifier"><time>${old?'2008.08.16':'2023.08.16'}</time><span id="rvPan"></span><button id="rvMagnify" class="tool" type="button">放大两倍</button></div>`;
 const title=offline?'晚班图袋　/　离线留图':print?'六联试样　/　拼合原件':via==='old'?'小港图床　/　小图副本':old?'摄影版 7 楼　/　引用留底':'长椅重拍　/　原件';
 const stamp=offline?'21:04　晚报资料组另存':print?'20:23　照相馆试印':old?'20:31　白菜帮留底':S.guest?'图栏重拍组':'18:52　我的重拍投稿';
 const point=old?[330,112]:[S.side==='R'?234:145,140];
 const marks=[['牌子',68,55],['长椅',177,133],['江面',233,89],['路灯',371,55],[old?'黄雨衣':'红票',...point]];
 const link=old?(S.guest?a('photo','回 1 楼','primary'):b('compare','叠图对照','','primary')):a('quote','看 7 楼留底','primary');
 modal(title,`${view}
 <div class="splitfoot"><div><b>${stamp}</b><br><kbd>/beizhan/today.jpg</kbd></div>
 ${S.guest||crop?'':'<div class="photo-clip"><button id="rvClipWhole" class="tool" type="button">夹整张</button>'+b('crop','摘录局部',id)+'</div>'}${a(via,print?'查看背印':offline?'回图袋':via==='quote'?'回 7 楼':'查看图床条目')}${link}</div>
 ${crop?`<div class="choices">点图摘录，或选　${marks.map(([name,x,y])=>b('cropAt',name,id+':'+x+':'+y)).join('')}</div>`:''}`,'big ticketZoom');
 mountViewer(old,crop,id,prior);
 if(!S.guest&&!crop)$('rvClipWhole').onclick=()=>clipImage(id)
}
function compare(){
 if(S.guest)return;
 const via=oldPhotoVia('');
 QCWorld.study();
 const desk=ins.querySelector('#ticketKeep');
 if(via&&desk)desk.dataset.photoVia=via
}
function clipImage(id,x,y){
 if(S.guest)return;
 const image=id==='now'?0:1;
 const item=x==null?makeClip(id,'',{image}):makeClip(id,'局部　'+x+' × '+y,{x,y,image});
 const prior=findClip(item);
 if(prior){markScrap(prior);album();notify(x==null?'这份原件已经夹过了。':'这份原件的同一处已经夹过了。');return}
 if(addClip(item))album()
}
const clipLimit=200;
// 临时书签只跟当前这本走。重读原处或再夹同一句，不挪动旧卡，也不动固定栏。
let scrapMark=null;
function markScrap(item,query=''){
 scrapMark={item,query,first:S.clips[0]}
}
function findClip(item){
 const via=savedPhotoVia(item);
 if(via||item.image===0&&item.id==='now'){
  return S.clips.find(c=>c.image===item.image&&
   (via?savedPhotoVia(c)===via:c.id==='now'&&(c.side||S.side)===(item.side||S.side))&&
   (item.x==null?c.x==null:c.x===item.x&&c.y===item.y))
 }
 return S.clips.find(c=>c.key===item.key)
}
const hasClip=item=>!!findClip(item);
function makeClip(id,quote='',extra={}){
 const r=R[id],text=(quote||r.text).slice(0,4500);
 const key=id+'#'+text+(extra.image!=null&&extra.x==null?'#image':'')+(extra.image===0?'#'+S.side:'');
 const item={id,key,quote:text,side:S.side,source:r.root,at:r.at,author:r.author,version:r.version,...extra};
 if(item.image===1&&owns(photoPlaces,id))stampPhoto(item,id==='old'?oldPhotoVia():id);
 if(item.image===0&&id==='now')item.pagePos??={anchor:id,open:[id]};
 return item
}
function stampPhoto(item,via){
 const r=R[via],key='old#'+via+'#'+(item.x==null?'image':item.x+','+item.y);
 Object.assign(item,{id:'old',key,via,source:r.root,at:r.at,author:r.author,version:r.version,pagePos:{id:via,anchor:via}});
 if(via==='imprLight'){
  Object.assign(item,sampleStamp);
  if(item.x==null)item.quote='小港照相馆六联试样 · 2008-08-16 20:23　/beizhan/today.jpg　逆光社 / 北栈组';
  return
 }
 item.pagePos.open=[via==='quote'?'quoteSource':via];
 if(item.x==null)item.quote=via==='offline'?r.text:R.old.text
}
function missingPhotos(){
 return [makeClip('old','',{image:1}),makeClip('now','',{image:0})].filter(item=>!hasClip(item))
}
function savePhotoPair(){
 if(S.guest||!evidencePath()||!oldPhotoVia('')||!(S.clues.compared||S.clues.pair||S.clues.path))return;
 // 先核对两份存件分别需要的格数。空位不够时，整套都不动。
 const missing=missingPhotos();
 const need=missing.length,firstPair=!S.clues.pair;
 if(S.clips.length+need>clipLimit)return notify('剪贴簿空位不足。请先取下几份摘录，留出 '+need+' 格再来。');
 // 单收过试印时，补齐的这一对也照叠图的顺序排。已有其他摘录或钉选时沿用原顺序。
 if(firstPair&&S.clips.length===1&&!S.pins.length&&need===1&&missing[0].image===0)S.clips.push(missing[0]);
 else S.clips.unshift(...missing);
 flag('past');flag('now');flag('pair');persist();badge();
 album(need?'两张图已收好。图址相同，保存时间相隔十五年。':'这两个出处都已经夹过了。');
 if(need)reward();
 if(window.QCWorld?.freshAlbum&&Q.compactReading()&&!S.clues.path&&need&&!S.pins.length&&S.clips.length===2){
  QCWorld.freshAlbum();
  // 初次收据只留一枚折页。出处、版本与原件一同翻开，回到普通剪贴簿后仍能分别对照。
  for(const card of ins.querySelectorAll('.rvSnap')){
   const original=card.querySelector('.scrap-original'),info=card.querySelector('.scrap-source')?.closest('details');
   if(!original||!info||info===original)continue;
   info.classList.add('scrap-original');
   info.append(original.querySelector('div'));
   original.remove()
  }
 }
 if(firstPair&&!S.clues.path)focusChoice(ins.querySelector('[data-go=ledger]'))
}
// 「今日一图」出现了两次。先在原簿上记下选区所在行，避免按字面总取第一条。
const ledgerRange=new WeakMap();
document.addEventListener('selectionchange',()=>{
 const selection=getSelection();
 if(!selection?.rangeCount||selection.isCollapsed)return;
 const block=document.querySelector('#r-ledger [data-expand=ledger] blockquote');
 if(!block||S.guest)return;
 const range=selection.getRangeAt(0),text=selection.toString().trim();
 if(!text)return;
 if(block.contains(range.startContainer)&&block.contains(range.endContainer)){
  const before=range.cloneRange();
  before.selectNodeContents(block);before.setEnd(range.startContainer,range.startOffset);
  const from=before.toString().length+range.toString().indexOf(text);
  ledgerRange.set(block,{text,from})
 }else if(document.querySelector('#r-ledger .ticketRecord')?.contains(range.commonAncestorContainer)){
  ledgerRange.set(block,{text,from:R.ledger.detail.lastIndexOf('\n')+1})
 }else ledgerRange.delete(block)
});
function ledgerClip(quote,extra){
 const r=R.ledger,raw=r.detail,block=document.querySelector('#r-ledger [data-expand=ledger] blockquote');
 const selection=ledgerRange.get(block),from=selection?.text===quote?selection.from:raw.indexOf(quote);
 const source=block?.closest('.rvBehind')?.dataset.expand;
 const pagePos={...extra.pagePos,anchor:'ledger',open:['ledger',source].filter(Boolean)};
 // 没圈字就收原簿。圈到登记中间的字，按原有的换行把日期、来稿和图址一并收下。
 let text=quote||raw,at=r.at;
 if(quote&&from>=0){
  const start=raw.lastIndexOf('\n',from-1)+1,end=raw.indexOf('\n',from+quote.length);
  text=raw.slice(start,end<0?raw.length:end);
  at=text.slice(0,16);pagePos.hits=[at];
  if(!text.includes(r.url))text+='\n图栏地址　'+r.url
 }
 return makeClip('ledger',text,{...extra,pagePos,at})
}
function clip(id,quote='',extra={}){
 if(S.guest||!R[id])return;
 if(id==='migrate'&&!quote&&Q.compactReading()&&!Q.knowsDoor()&&!paper.querySelector('#r-migrate [data-expand="oldAddresses"][open] [data-expand="addressRules"][open]')){
  quote=R.migrate.text.split('。')[0]+'。'
 }
 if(id==='sub'||id==='print'||id==='migrate-3'){
  const section=id==='migrate-3'?'transfer':id;
  if(paper.querySelector('#r-'+id+' details[data-expand="'+section+'"][open]')){
   if(!quote&&section!=='transfer')quote=R[id].detail;
   extra={...extra,pagePos:{...extra.pagePos,anchor:id,open:[section]}}
  }
 }
 // 这两页的图注也印在整图卡上。单选的文字仍按原句另夹。
 const picture=!quote&&(id==='old'||id==='now')&&extra.image==null&&id===here().id;
 if(picture)extra={...extra,image:id==='old'?1:0};
 const print=id==='imprLight'&&extra.image===1&&S.tasks.impr?.done;
 const item=id==='ledger'?ledgerClip(quote,extra):makeClip(id,quote,extra);
 const prior=findClip(item);
 if(prior){
  markScrap(prior);
  return notify('这条已夹过，打开剪贴簿会翻到它。')
 }
 if(addClip(item))notify(id==='ledger'?(quote?'已夹好选中的登记。':'已夹好完整登记。圈选其中几个字也能单夹那一行。'):
   picture?'照片和图注一起夹好了。':print?'已单独夹好六联试样和背印。':'已夹好，可以从剪贴簿回到原处。')
}
function addClip(item){
 if(S.guest)return;
 if(S.clips.length>=clipLimit)return notify('剪贴簿已满，请移出几条后再摘。');
 S.clips.unshift(item);
 if(['quote','old','offline'].includes(item.id))flag('past');
 if(item.id==='now')flag('now');
 persist();badge();return true
}
function clipType(c){
 if(c.image!=null)return c.x==null?'整图':'局部';
 if(Number.isFinite(c.head)||Array.isArray(c.pagePos?.spnSeek))return '时间片';
 return '文字'
}
function clipRecord(c){
 const via=savedPhotoVia(c);
 return via==='imprLight'?{...R[via],...sampleStamp,url:R.old.url}:R[via||c.id]
}
function clipTitle(c){
 const r=clipRecord(c);
 if(r.id==='imprLight'&&c.image===1)return '小港照相馆 · 六联试样';
 return P[r.page].title+(r.page!==r.id?' · '+floorNumber(r)+' 楼':'')
}
const clipTime=c=>String(c.at??clipRecord(c).at).slice(-5);
function clipSummary(c){
 // 把区分图片的出处放在最前面，大字模式也看得见。
 const label=c.image===0?((c.side||S.side)==='R'?'右侧红票':'左侧红票'):photoPlaces[savedPhotoVia(c)];
 return label?label+' · '+clipTime(c)+' · '+clipType(c):clipType(c)+' · '+clipTitle(c)
}
function scrapOriginal(c,r){
 // 只展开已拿到的照片来路和交接簿原文。其他摘录仍按各自的查阅权限回原处。
 if(c.id!=='ledger'&&!(c.image===0&&c.id==='now'||savedPhotoVia(c)))return '';
 const print=r.id==='imprLight';
 const text=print?'小港照相馆　柜台试样 06\n2008-08-16　20:23\n图栏　'+R.old.url+'\n逆光社 · 北栈组　红 ↓ 2\n原纸上的名字已遮。图像取自当时的图栏。':r.detail;
 const lines=text.split('\n').map(line=>{
  const marked=c.id==='ledger'&&c.quote!==text&&c.quote.includes(line);
  return marked?'<mark>'+esc(line)+'</mark>':esc(line)
 }).join('\n');
 return '<details class="scrap-original"><summary><span>展开原件</span><span>收起原件</span></summary><div>'+lines+'</div></details>'
}
function clipCard(c,id,tag='',replace='',pins=null){
 const r=clipRecord(c),type=clipType(c),sel=S.pins.includes(c.key);
 const lock=Q.tapeClipAllowed?.(c)===false;
 const caption=s=>r.id==='imprLight'?esc(s).replace('六联试样','<span class="ticketName">六联试样</span>'):esc(s);
 const text=lock?'这段只在获准的校对席核听。':caption(c.quote);
 const img=c.image!=null?pic(!!c.image,'',c.side||S.side):'';
 const via=savedPhotoVia(c);
 const earlier=via==='offline'?'同图更早留底　'+a('quote','摄影版 7 楼 · '+R.quote.at.slice(-5)):'';
 const source=via==='old'&&!c.via?'图床副本':img?'取自':'摘自';
 const ticket=c.image===0&&c.id==='now'?((c.side||S.side)==='R'?' · 红票在右':' · 红票在左'):'';
 const url=r.url;
 const path=(img||c.id==='ledger')&&url?`<span>图址 <kbd>${esc(url)}</kbd></span>`:'';
 // 有些备份已经记下了 via，尚未保存页面位置。直接沿来处跳转，避免重写旧卡。
 const target=via&&via!==(c.pagePos?.id||c.id)?'data-go="'+via+'"':'';
 const meta=lock?'江面电台 · 私人时间片':esc(c.author??r.author)+'　<time>'+esc(c.at??r.at)+'</time> · v'+esc(c.version??r.version)+ticket;
 const pinText=sel?'移出对照':replace?'换下 '+replace:'并排对照';
 const name=pinText+'，'+clipTitle(c)+'，'+pinnedLine(c).slice(0,36);
 const pick=b('pin',pinText,id,'tool','aria-pressed="'+sel+'" aria-label="'+esc(name)+'"');
 const topPick=!tag&&S.clips.length>2;
 return `<article class="scrap ${sel?'selected':''}" draggable="true" data-drag="${id}">
 <div class="scrap-top">${tag?'<span class="pin-tag">'+tag+'</span>':''}<span class="scrap-type">${type}</span><b>${caption(clipTitle(c))}</b>${topPick?pick:''}</div>
 <small class="scrap-meta">${meta}</small>
 ${pins?Q.pinProof(pins,c):''}
 ${img}
 <small class="scrap-source"><span>${source} <kbd>${esc(img&&c.id==='now'?domains.pic:address(r.id))}</kbd></span>${path}</small>
 <blockquote>${text}</blockquote>
 ${earlier?'<small class="scrap-earlier">'+earlier+'</small>':''}
 ${lock?'':scrapOriginal(c,r)}
 <div class="choices">${topPick?'':pick}${lock?a('deck','去电台　↗'):b('origin','回原处',id,'jump',target)}${b('discard','取下',id,'chip')}</div></article>`
}
const isPhotoCrop=c=>c.image!=null&&Number.isFinite(c.x)&&Number.isFinite(c.y);
// 右侧需留住黄雨衣和凳脚。两年同一位置用同一取景，配对时按较大的那一框取两张。
const rightCrop=c=>c.x>=272&&c.x<=365&&c.y>=58;
function drawPhotoCrop(card,c,wide){
 const canvas=card.querySelector('canvas'),ctx=canvas.getContext('2d');
 const w=wide?288:144,h=wide?122:61;
 const x=Math.max(0,Math.min(432-w,c.x-w/2));
 const y=Math.min(182-h,rightCrop(c)?Math.max(50,c.y-h+1):Math.max(0,c.y-Math.floor(h/2)));
 ctx.imageSmoothingEnabled=false;
 const original=imgSets[c.image?'old':(c.side||S.side)==='R'?'R':'L'];
 ctx.drawImage(original,x,y,w,h,0,0,432,182);
 const label=`取样点（${c.x}，${c.y}）　截取 ${w} × ${h} 像素`;
 card.querySelector('blockquote').textContent=label;
 canvas.setAttribute('aria-label',clipSummary(c)+'，'+label);
 // 只在展开时取整图，框线单独盖在上面；原片的像素和取样点保持不变。
 const detail=card.querySelector('.scrap-original');
 if(!detail)return;
 detail.ontoggle=()=>{
  const current=detail.querySelector('.scrap-whole');
  if(!detail.open)return current?.remove();
  if(current)return;
  const figure=document.createElement('figure'),full=canvas.cloneNode(),frame=document.createElement('i');
  figure.className='scrap-whole';
  full.getContext('2d').drawImage(original,0,0);
  full.setAttribute('aria-label',clipSummary(c)+'的整张原图，框内为取样范围');
  frame.style.cssText=`left:${x/432*100}%;top:${y/182*100}%;width:${w/432*100}%;height:${h/182*100}%`;
  figure.append(full,frame);detail.querySelector('summary').after(figure)
 }
}
const yearPair=items=>items.some(savedPhotoVia)&&items.some(c=>c.id==='now'&&c.image===0);
// 短引文跟着对照台走。私人时间片在失去核听资格时不出现在引文或本内查找里。
function pinnedLine(c){
 if(Q.tapeClipAllowed?.(c)===false)return '私人时间片';
 return c.image!=null?clipSummary(c).replace(/ · 整图$/,''):c.quote.replace(/\s+/g,' ').trim()||clipTitle(c)
}
function pinBar(pinned,action){
 const n=pinned.length,c=pinned[0];
 let note='';
 if(n===2){
  const inquiry=Q.inquiryNote?.(pinned);
  if(inquiry)note=inquiry;
  else if(pinned.some(v=>v.id==='ledger'))note=S.clues.path?'图栏已核对，这里只并排查看。':'这里只并排查看。请回交接簿作判断。';
  else if(pinned.every(savedPhotoVia))note='同一张旧照　A '+clipTime(c)+'　B '+clipTime(pinned[1]);
  else if(pinned.every(isPhotoCrop))note='局部按相同比例显示';
  else if(yearPair(pinned))note=S.clues.path?'图栏已核对。':'同一图址，回交接簿核对登记。';
  else if(c.id===pinned[1].id)note='同一份原件，只并排查看。';
  else if(c.source&&c.source===pinned[1].source)note='稿源相同，各自保留出处。';
  else note='并排查看，各自保留出处。'
  const glimpses=pinned.map((v,i)=>'<span><b>'+(i?'B':'A')+'</b>'+esc(pinnedLine(v))+'</span>').join('');
  return `<div class="pin-zone pin-head" id="pinZone" data-count="2">
   <div class="pin-note" role="status"><strong>已选两份</strong> <span class="pin-hint">${esc(note)}</span></div>
   <div class="pin-glance">${glimpses}</div>
   ${action?'<div class="scrap-tools pin-carry">'+action+'</div>':''}${b('clearPins','清空对照')}</div>`
 }
 const summary=n===1?`<div class="pin-stage" data-count="1"><span class="pin-name">${esc(pinnedLine(c))}</span><span class="pin-slot">还差一份</span></div>`:
  '<span class="pin-hint">拖到这里，或点两份摘录上的「并排对照」</span>';
 return `<div class="pin-zone pin-head" id="pinZone" data-count="${n}">
 <strong role="status">${['并排对照台','已选一份','已选两份'][n]}</strong>${summary}
 ${n?b('clearPins','清空对照'):''}</div>`
}
function bindScrapFind(query){
 const field=$('scrapFind');
 if(!field)return;
 const fold=s=>s.toLowerCase().replace(/\s+/g,'');
 const cards=Array.from(ins.querySelectorAll('.folder [data-drag]'),el=>{
  const c=S.clips[+el.dataset.drag],r=clipRecord(c);
  const content=Q.tapeClipAllowed?.(c)===false?'私人时间片 江面电台':
   [clipSummary(c),clipTitle(c),c.quote,c.at||r.at,c.author||r.author,address(r.id),r.url].join('|');
  return {el,text:fold(content)}
 });
 function match(){
  const terms=field.value.trim().split(/\s+/).map(fold);
  let hits=0;
  for(const {el,text} of cards){
   el.hidden=!terms.every(word=>text.includes(word));
   if(!el.hidden)hits++
  }
  $('scrapHits').textContent=field.value.trim()?hits+' / '+cards.length:cards.length+' 份';
  field.parentElement.classList.toggle('has-matches',!!field.value.trim()&&hits>0);
  $('scrapEmpty').hidden=!!hits
 }
 field.value=query;
 field.oninput=match;
 field.onkeydown=e=>{
  if(e.isComposing)return;
  if(e.key==='Escape'&&field.value){e.preventDefault();field.value='';match()}
  if(e.key==='Enter'||e.key==='ArrowDown'){
   e.preventDefault();
   focusChoice(ins.querySelector('.folder .scrap:not([hidden]) [data-act=pin]'))
  }
 };
 match()
}
function album(fresh='',picked=-1){
 if(S.guest)return modal('访客身份',privateDesk());
 const previous=dlg.open&&dlg.classList.contains('scrapbook');
 const head=ins.querySelector('#pinZone'),n=Number(head?.dataset.count);
 const mark=!previous&&!fresh&&scrapMark&&scrapMark.first===S.clips[0]&&S.clips.includes(scrapMark.item)?scrapMark:null;
 scrapMark=null;
 const query=previous?$('scrapFind')?.value||'':mark?.query||'';
 const pinSelector='[data-act="pin"][data-val="'+picked+'"]';
 const anchor=previous&&ins.querySelector(pinSelector);
 const top=anchor&&anchor.getBoundingClientRect().top;
 const pinned=S.pins.map(key=>S.clips.find(c=>c.key===key)).filter(c=>c&&R[c.id]);
 const compareTwo=pinned.length===2;
 // 清空对照只撤下 A/B。翻到本子中间时，用还在屏内的旧卡定住这一页。
 let place;
 if(previous&&n&&!pinned.length&&picked<0&&dlg.scrollTop>0&&ins.querySelectorAll('.scrap').length===S.clips.length){
  const above=head.getBoundingClientRect().bottom,below=dlg.getBoundingClientRect().bottom;
  for(const btn of ins.querySelectorAll('.folder .scrap:not([hidden]) [data-act=pin]')){
   const r=btn.getBoundingClientRect();
   if(r.top>=above&&r.bottom<=below){place={i:btn.dataset.val,y:r.top};break}
  }
 }
 // 第一份先在原位标记，第二份选定后才把两张卡搬上双栏台。
 const list=S.clips.filter(c=>R[c.id]&&(!compareTwo||!S.pins.includes(c.key)));
 const total=list.length+(compareTwo?2:0),paired=S.clues.pair;
 const sameImageLink=yearPair(pinned);
 if(sameImageLink)pinned.sort((a,b)=>b.image-a.image);
 const receipt=fresh||(previous&&picked>=0&&ins.querySelector('.found')?.textContent);
 const stage=compareTwo?`<div class="pin-stage" data-count="2" data-pictures="${pinned.every(c=>c.image!=null)}">${pinned.map((c,i)=>clipCard(c,S.clips.indexOf(c),i?'对照 B':'对照 A','',pinned)).join('')}</div>`:'';
 const replace=compareTwo?pinned[0].key===S.pins[0]?'A':'B':'';
 const register=compareTwo&&pinned.some(c=>c.id==='ledger');
 const ledger=sameImageLink?'核对交接簿':register?'回交接簿':paired?'去查交接簿':'';
 const overlay=compareTwo&&!sameImageLink?'叠看旧照和重拍':'叠图对照';
 const carry=Q.inquiryLink?.(pinned)||'';
 const ledgerLink=ledger?a('ledger',ledger,sameImageLink||register||!compareTwo?'primary':'jump'):'';
 const action=compareTwo?carry||((sameImageLink||register)&&ledgerLink):'';
 const nav=(paired||sameImageLink?b('compare',overlay,'',compareTwo?'jump':'tool'):a('quote','第 7 楼的图'))+
  (action===ledgerLink?'':ledgerLink)+(QCWorld.photoReturned()?a('show','逆光社放映单'):'')+
  (!window.QCWorld?.access||QCWorld.access().guest?a('correction','看游客页'):'')+(compareTwo?'':carry);
 const tools='<div class="choices scrap-paths '+(action?'':'scrap-tools')+'">'+nav+'</div>';
 const filter=list.length&&(total>2||query)?`<label class="scrap-search">${compareTwo?'<span>在其余摘录中找</span>':''}<input type="search" id="scrapFind" aria-label="查找原句、出处或时间" placeholder="搜原句、出处" title="用空格分开原句、出处或时间" autocomplete="off"><output id="scrapHits" for="scrapFind"></output></label>`:'';
 const restHead=compareTwo?`<div class="rest-head">${list.length?'<b>其余摘录</b><small>换下 '+replace+'，保留 '+(replace==='A'?'B':'A')+'。摘录仍在本里。</small>':''}${tools}</div>`:'';
 modal('我的剪贴簿　/　'+total+' 份',`${receipt?'<div class="found">'+esc(receipt)+'</div>':''}
 ${!compareTwo?'<div class="scrap-dock">'+tools+filter+'</div>':''}
 ${!total?'<p>这儿还没有摘录。在帖子里选中一小段话再按「摘录」，或者放大照片，选一处想留下的地方。</p>':
 `${pinBar(pinned,action)}${compareTwo?filter:''}${stage}${restHead}
 ${filter?'<p id="scrapEmpty" hidden>其余摘录里没有这句。清掉查找词可看全部。</p>':''}
 ${list.length?'<div class="folder">'+list.map(c=>clipCard(c,S.clips.indexOf(c),'',replace)).join('')+'</div>':''}`}`,'big scrapbook'+(total>2?' scrap-many':''));
 const widePair=compareTwo&&pinned.every(isPhotoCrop)&&pinned.some(rightCrop);
 for(const el of ins.querySelectorAll('[data-drag]')){
  const c=S.clips[+el.dataset.drag];
  if(isPhotoCrop(c))drawPhotoCrop(el,c,rightCrop(c)||widePair&&pinned.includes(c));
  el.querySelector('[data-act=origin]')?.addEventListener('click',()=>markScrap(c,$('scrapFind')?.value));
  // 只有循着背印回柜台才翻面。打开剪贴簿或展开原件都不动原桌。
  if(savedPhotoVia(c)==='imprLight')el.querySelector('[data-act=origin]')?.addEventListener('click',()=>{
   if(!S.guest&&S.tasks.impr?.done)S.tasks.impr.flip=true
  });
  el.ondragstart=e=>e.dataTransfer.setData('text/plain',el.dataset.drag)
 }
 bindScrapFind(query);
 for(const drop of ins.querySelectorAll('#pinZone,.pin-stage[data-count="2"]')){
  drop.ondragover=e=>e.preventDefault();
  drop.ondrop=e=>{
   e.preventDefault();
   const i=e.dataTransfer.getData('text/plain');
   if(/^\d+$/.test(i)&&S.clips[+i]&&!S.pins.includes(S.clips[+i].key))pin(+i)
  }
 }
 if(anchor&&!compareTwo&&n<2){
  const same=ins.querySelector(pinSelector);
  dlg.scrollTop+=same.getBoundingClientRect().top-top;
  same.focus({preventScroll:true})
 }
 // 两份题签已夹齐。大字模式下若焦点还跟着第二张卡，会把核对入口卷出窗外。
 if(compareTwo&&picked>=0){
  const next=ins.querySelector('.pin-carry .inquiry-pair');
  if(next)next.focus({preventScroll:true});
  else if(query&&!ins.querySelector('.pin-stage').offsetWidth)focusChoice(ins.querySelector('.folder .scrap:not([hidden]) [data-act=pin]'))
 }
 if(place){
  const btn=ins.querySelector('[data-act=pin][data-val="'+place.i+'"]');
  dlg.scrollTop+=btn.getBoundingClientRect().top-place.y;
  btn.focus({preventScroll:true})
 }else if(previous&&n&&!pinned.length&&query)focusChoice(ins.querySelector('.folder .scrap:not([hidden]) [data-act=pin]')||$('scrapFind'));
 if(mark){
  const card=ins.querySelector('[data-drag="'+S.clips.indexOf(mark.item)+'"]');
  if(card&&!card.hidden){
   card.classList.add('scrap-marked');
   const control=card.querySelector('[data-act=pin]');
   control.focus({preventScroll:true});
   if(card.getBoundingClientRect().bottom>dlg.getBoundingClientRect().bottom)control.scrollIntoView({block:'center'})
  }
 }
}
function pin(i){
 const key=S.clips[i].key;
 S.pins=S.pins.includes(key)?S.pins.filter(k=>k!==key):[...S.pins.slice(-1),key];
 const selected=S.pins.map(k=>S.clips.find(c=>c.key===k)).filter(Boolean);
 if(yearPair(selected)){
  flag('compared');badge();
  if(here().id==='ledger')refresh()
 }
 persist();album('',i)
}

