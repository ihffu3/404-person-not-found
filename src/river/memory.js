'use strict';
// 复原图只认校对员查证过的版本。它能提示旧物在哪儿，但不充当第二份证据。
(()=>{
 const W=window.QCWorld,{main,button:b,row,slip,examine}=W;
 const r=()=>S.river, facts=()=>r().flags;
 const journey=['未标年代','渡船靠岸','白杠凳','后窗与候船室','广播室亮灯','收班的广播','最后一班船'];
 const page=(id,txt)=>main('page:'+id,txt);
 const pastSpot=()=>[
  {id:'gate',label:facts().gate?'附页 · 放映单':'闸口的纸角',face:'up',bounds:[244,120,306,173],main:!facts().gate,act:poster},
  {id:'bench',label:'试试当年的角度',face:'up',act:()=>W.act('angle')},
  {id:'boat',label:'渡船',face:'up',sound:'door',act:()=>W.act('depart')},
  {id:'rail',label:'救生圈',face:'up',act:()=>examine('铁丝旁的白痕','水面上有个小浮子。三号机把刚钓上来的鱼画在了签名档里。',W.visitBtn?.('rod')||page('rodPost','去看钓摊'))},
  {id:'window',label:'售票亭',face:'up',act:()=>examine('有人在窗口等','风把一条收据吹进了钱匣。纸上只剩半个梅字，像旧码头那家汤铺的印。',W.visitBtn?.('plum')||page('plumask','找酸梅汤铺'))},
  {id:'stools',label:W.restored()[2]?'白杠凳':'凳脚印',face:'up',act:()=>{
   facts().stools=true;Q.audio?.stool?.();W.hud();persist(false);
   examine('一圈压痕',S.tasks.stl?.done?'芦花伯把一只矮凳推过来。「你看，擦过多少遍，白杠还是白的。」':'三道白印正好卡住凳脚。船工刮了点白漆。「芦花面馆怕跟隔壁混，凳脚都刷一杠。」七楼那个人怀里的一摞，也是他家的？',W.visitBtn?.('stl')||page('stlLost','找借凳子的人'))
  }}
 ];
 // 复原图上的纸夹是向晚后来加的，不画进底片、档案原件或 2008 的片头。
 function archivedPier(ctx,env){
  W.pier(ctx,env);
  if(env.layer!=='back')return;
  const px=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
  ctx.save();
  px(260,136,27,28,'#2d1b48ac');px(258,134,27,28,'#523746');
  px(259,135,25,26,'#fff9c6');px(260,137,23,4,'#c88357');
  for(const y of [144,147,152,155])px(262,y,y===147?11:18,1,'#7d534a');
  px(279,156,5,5,'#d59976');px(281,158,3,3,'#eec1a1');
  px(267,128,9,10,'#372343');px(268,129,7,7,'#91dbd1');px(269,130,5,4,'#145861');
  px(264,134,15,5,'#362444');px(265,135,13,3,'#4d918e');
  px(266,135,11,1,'#ceffda');px(257,132,1,6,'#f9f6cd');px(255,134,5,1,'#ffffdc');
  ctx.restore()
 }
 let gateThumbnail='';
 W.gateSlip=()=>{
  if(W.classic()||!W.canBoard()||S.ending)return '';
  if(!gateThumbnail){
   const frame=document.createElement('canvas');frame.width=480;frame.height=270;
   archivedPier(frame.getContext('2d'),{year:2008,level:1,phase:'dusk',people:false,still:true,layer:'back'});
   const thumb=document.createElement('canvas');thumb.width=186;thumb.height=96;
   thumb.getContext('2d').drawImage(frame,154,76,186,96,0,0,186,96);
   gateThumbnail=thumb.toDataURL()
  }
  return `<figure class="gate-slip">
    <button type="button" data-w="openGate" aria-label="走进北栈复原图，查看闸口"><img alt="吊机对岸，散场单夹在两根闸柱之间" width="186" height="96" src="${gateThumbnail}"><span>2008.08.16　北栈复原图　›</span></button>
    <figcaption><b>2023 · 向晚补附</b>社团两天后印的节目单，我别在这幅复原图的闸口边上了。翻到背面看看。</figcaption></figure>`
 };
 W.handlers.openGate=()=>{
  if(W.classic()||!W.canBoard()||S.ending)return;
  shut();W.enter('past')
 };
 let sailing=-20;
 W.maps.past={
  layout:W.jetty,dir:'up',
  paint(ctx,env){archivedPier(ctx,{...env,year:2008,phase:'dusk',evidence:W.pierEvidence()})},
  init(d){d.flags.returned=true;sailing=-20},
  env:(data,t)=>({year:2008,phase:'dusk',level:Math.max(1,W.level()),side:'',boat:W.still()?0:Math.max(0,Math.min(1,(t-sailing)/8, (sailing+17-t)/5))}),
  header:()=>W.keycap('2008 / 08 / 16　复原图','北栈 · '+journey[Math.max(1,W.level())],W.actions()),
  story:()=>!facts().gate?'<div class="rvMission"><b>2023 · 向晚补附</b> 闸口的纸角</div>':'',
  spots:pastSpot,back:'web'
 };
 function poster(){
  W.pop('向晚补附　/　2023.08.17',
   '<div class="rvBill"><small>逆光社 · 2008.08.18 印</small><h3>北栈收班</h3><p>八月二十日　周三放映</p><span>散场前代读一则启事。详见背面。</span></div>'+
    row(main('bill','翻到背面'),b('resume','先收好')),'rvHandbill')
 }
 W.handlers.bill=()=>{
  facts().gate=true;W.hud();persist(false);
  W.pop('节目单背面　/　2008.08.18',
   '<div class="rvBill turned"><small>失物版　37□□</small><p>「北栈，十六号傍晚，烦请本人联系。」</p><span>纸的右上角缺了，剩下半个订书钉孔。</span></div>'+
   row(main('screening','核对社团留存的原件'),(!facts().been_noodle&&!S.tasks.stl?.done?b('walk:noodle','先去面馆 · 凳子借给了谁？'):b('resume','回渡口'))),'rvHandbill')
 };
 W.handlers.screening=()=>W.web('show',{fromPier:true});
 W.handlers.angle=()=>{
  W.pop('站到长椅前面',W.photo(true)+slip('这张图在谁的机器上？看看画面里的凳子和挡雨板。')+
   row(main('geometry','去试摆两台机器'),W.has('letterboat')?b('room',W.boatParked()?'回阁楼看窗台上的纸船':'带纸船回阁楼窗边'):'',b('resume','再看看')),'rvWide');hydrate(W.panel)
 };
 W.handlers.depart=()=>{
  if(!W.canBoard()){
   W.pop('江面上的空位',slip('先回摄影帖，把停航那天的照片和重拍照的图址对一对。')+
    row(page('photo','回摄影帖核图址'),b('resume','再看看')));return
  }
  W.pop('最后一班船　/　档案复原',slip('照片里的船还靠在岸边。检票员伸出手，等一张五角的红票。')+
   row(main('walk:ferry','登上甲板'),b('sendOff','在岸上目送它'),b('resume','再等等')))
 };
 W.handlers.sendOff=()=>{
  if(!W.canBoard())return;
  W.dismiss();
  if(sailing>W.elapsed()-16)return;
  sailing=W.elapsed();Q.audio?.tapeSwitch?.();
  W.note(W.still()?'船钟响了两声。最后一班渡轮离开了北栈。':'「前往江对岸的旅客，请收好您的船票。」')
 };
 W.handlers.book=()=>{W.web();showNotebook()};
 W.handlers.roomStyle=()=>W.pop('靠窗的旧书架',slip('旧墙纸的样本册，夹着一张停航纪念光盘。')+row(
  ...['sky','rose','mint','old','lilac'].map((k,i)=>b('paper:'+k,['晚风蓝','蜜桃汽水','薄荷糖','旧木窗','紫藤花'][i],'',`aria-pressed="${r().paper===k}"`)))+
  (seenEndings.size?'<h3>停航纪念光盘 · 回访</h3>'+row(...W.shelfFilms(),Q.endSlides?.()||''):'')+
  row(b('replay','重看片头'),b('resume','合上册子','rvAccept')));
 W.moves.paper=k=>{r().paper=k;persist(false);W.redraw();W.act('roomStyle')};
 W.handlers.radio=()=>{
  W.pop('旧收音机',slip(S.clues.cut?'工作台保留了你的剪辑单。私人选段只能在校对席按授权收听。':'窗边的天线缠着半截毛线，正对江面电台。')+
    row(...(Q.mayRewind(S)?[main('listenDesk','在校对席重放七秒')]:[]),Q.mayRewind(S)?b('page:radio','收听江面电台'):page('radio','收听江面电台'),...(S.clues.catalog?[b('page:deck','校时台')]:[]),b('openSettings','试听配乐')))
 };
 // 阁楼沿用相册顺序，陈列位置与线上窗台各自保留。只画眼前一页的六枚小图。
 const pageSize=6;
 const cabinet=()=>$('rvCaseList').cabinet;
 const findItem=k=>cabinet().items.find(m=>m.key===k);
 const itemName=k=>Q.giftName(k)||findItem(k)?.title||'旧相框';
 function photoIcon(key){
  const el=W.paperCanvas(17,17);el.setAttribute('aria-hidden','true');
  W.drawKeepsake(el.getContext('2d'),key);
  return el
 }
 function displayShelf(){
  const picks=r().picks,rail=$('rvRack');
  $('rvTitle').textContent='五格陈列架　·　'+picks.length+' / 5';
  rail.replaceChildren();
  for(let i=0;i<5;i++){
   const k=picks[i];
   if(k){
    rail.insertAdjacentHTML('beforeend',b('takeDown:'+i,'','','title="'+esc(itemName(k))+'" aria-label="收下第'+(i+1)+'格的'+esc(itemName(k))+'"'));
    rail.lastElementChild.append(photoIcon(k))
   }else rail.insertAdjacentHTML('beforeend','<span aria-hidden="true">'+(i+1)+'</span>')
  }
 }
 function displayItems(){
  const words=($('rvCaseFind')?.value||'').trim().split(/\s+/).map(Q.matchText).filter(Boolean);
  const list=cabinet().items.filter(m=>words.every(w=>
   [itemName(m.key),m.title,m.face?.author].some(s=>s&&Q.matchText(s).includes(w))||Q.streetMatch(m.r,w)));
  const pages=Math.max(1,Math.ceil(list.length/pageSize)),items=$('rvCaseList');
  const page=cabinet().page=Math.min(pages-1,Math.max(0,cabinet().page));
  cabinet().pages=pages;
  const label=$('rvPageText');
  if(label){
   label.textContent=list.length?page+1+' / '+pages:'0 / 0';
   for(const el of label.parentNode.querySelectorAll('button'))el.disabled=pages<2
  }
  items.replaceChildren();
  const shown=list.slice(pageSize*page,pageSize*(page+1));
  for(const m of shown){
   const pressed=r().picks.includes(m.key);
   items.insertAdjacentHTML('beforeend',b('keep:'+m.key,itemName(m.key),'',
    `aria-pressed="${pressed}" title="${esc(m.title)}"`));
   items.lastElementChild.prepend(photoIcon(m.key))
  }
  if(!list.length)items.innerHTML='<span>没找到，换个名字试试。</span>';
  // 在抽屉里找过一张照片，点“摆我的作品”就从找到的那张翻开。
  const prints=W.atticButton?.(shown.map(m=>m.key));
  if(prints){
   const prior=$('rvPanel').querySelector('.atticOpen');
   if(prior)prior.replaceWith(prints);
   else $('rvRack').before(prints)
  }
 }
 W.handlers.curios=()=>{
  if(S.guest||Q.practicing())return;
  const items=Q.albumItems(),back=W.atticDrawer?.(),draw=W.atticStart?.()||'',boat=W.boatButton?.(true)||'';
  if(!items.length&&!r().picks.length){
   return W.pop('五格陈列架',slip('五个杯垫晒褪了色。收到街坊的回信，就有东西可以摆上来了。')+
    row(boat,draw,b('page:atlas','逛街坊图'),b('resume','收好','rvAccept')))
  }
  const many=items.length>pageSize;
  W.pop('五格陈列架',
   `<div id="rvRack" class="rvCasePicks" role="group" aria-label="架上的纪念物，点一下收回"></div>
    <div id="rvCaseNote" role="status">点一下摆上，再点一下收回。</div>`+
   (many?`<form class="rvCasePage" role="search"><input type="search" id="rvCaseFind" aria-label="在纪念物里按故事、人或物件查找" maxlength="44" placeholder="故事、人或物件">
    <div>${b('casePage:-1','‹','','aria-label="上一页纪念物"')}<span id="rvPageText" aria-live="polite"></span>${b('casePage:1','›','','aria-label="下一页纪念物"')}</div></form>`:'')+
   '<div class="rvCaseList" id="rvCaseList" role="group" aria-label="可摆的纪念物"></div>'+
   row(boat,draw,b('wind','风铃小屋相册'),b('resume','收好','rvAccept')),'rvCase');
  $('rvCaseList').cabinet={items,page:back?.page||0};
  const field=$('rvCaseFind');
  if(field){
   field.value=back?.words||'';
   field.oninput=()=>{cabinet().page=0;displayItems()};
   field.form.onsubmit=e=>{
    e.preventDefault();e.stopPropagation();
    $('rvCaseList').querySelector('button')?.focus()
   }
  }
  displayShelf();displayItems();
  // 从作品回来时沿用刚才找的那一张。初次打开仍可直接输入查找词。
  const open=$('rvPanel').querySelector('.atticOpen');
  (back&&open||field||open||$('rvCaseList').querySelector('button')||$('rvRack').querySelector('button'))?.focus({preventScroll:true})
 };
 W.handlers.wind=()=>W.web('den');
 W.moves.casePage=d=>{
  if(!$('rvCaseList')||!$('rvPageText'))return;
  const count=cabinet().pages;
  if(count>1){cabinet().page=(cabinet().page+Number(d)+count)%count;displayItems()}
 };
 function place(key,slot){
  const i=r().picks.indexOf(key),added=i<0;
  const report=Q.toggleGift(key);
  $('rvCaseNote').textContent=report;
  if(added&&!r().picks.includes(key))return;
  W.redraw();displayShelf();displayItems();
  const choice=slot==null?null:$('rvRack').children[slot];
  const same=[...$('rvCaseList').querySelectorAll('button')].find(el=>el.dataset.w==='keep:'+key);
  (choice?.matches('button')?choice:same||$('rvCaseFind')||$('rvCaseList').querySelector('button')||$('rvPanel').querySelector('.rvAccept')).focus({preventScroll:true})
 }
 W.moves.keep=k=>{
  if($('rvCaseList')&&findItem(k))place(k)
 };
 W.moves.takeDown=n=>{
  if($('rvRack')&&r().picks[n])place(r().picks[n],+n)
 };
 W.handlers.restoreScene=()=>{if(W.canBoard())W.moves.changes(W.level())};
})();
