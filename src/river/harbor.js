'use strict';
// 同一份回单，两条独立的调查路径。纸片来自三次转手，机位和数量必须自己核对。
(()=>{
 const W=window.QCWorld,{prop,board,walkTo,road,button:b,main,row,slip,flags:f}=W;
 const st=()=>Q.stools.state(),hour=()=>f().noodleAfter?'19:48':'19:11';
 const now=()=>S.tasks.stl?.done?'2023 / 08 / 17　回访':'2008 / 08 / 16　'+hour()+'　复原';
 const hall=()=>road('hall','进候船室',true);
 const noodleWay=()=>f().been_noodle?'回芦花面馆':'去芦花面馆';
 const film=()=>main('film','对照两张底片');
 function leaveFilm(s){
  const scene=S.river.scene;
  if(!s.done&&s.seen===3){
   if(scene==='noodle')return s.bits!==7?main('seek:chair','翻凳底的纸片'):!W.has('paper')?main('seek:sign','拓眼前的招牌'):hall();
   if(scene==='hall')return s.bits!==7||!W.has('paper')?road('noodle',noodleWay(),true):main('seek:book','查借物簿')
  }
  return b('resume','放下底片')
 }
 const receipt=()=>main('receipt','去电脑翻 2023 借物簿');
 const previous=()=>b('resume','再看看');
 function quest(){
  const s=st();
  if(f().met!=='stl'&&f().visit!=='stl')return '';
  let label='',button='';
  if(s.done){
   if(!f().ate)label='芦花伯在面馆给你留了碗面。'
  }else if(s.seen!==3){
   label='收摊前后，照片里那摞白杠凳去哪儿了？';
   if(f().touchedTime)button=b('film','对照底片')
  }else if(s.bits!==7)label='阿芳的三对凳子，底下贴着什么？';
  else if(!W.has('paper'))label=S.river.scene==='noodle'?'拓下眼前招牌右端的斜口。':noodleWay()+'看招牌右端的缺口。';
  else if(S.river.scene!=='hall')label='借物簿在后窗那边的候船室。';
  else label='看过凳子和门牌，可以补回单了。';
  return label?`<div class="rvMission"><b>收摊以后</b>${label}${button}</div>`:''
 }
 function alter(){
  if(st().done)return;
  f().noodleAfter=!f().noodleAfter;f().touchedTime=true;f().met='stl';
  W.dismiss();W.hud();persist(false);Q.audio?.stool?.();
  W.note(hour()+(f().noodleAfter?'　铁门半落，店门口传来几声脆响。':'　汤刚端出去。长队挤进了候船室。'))
 }
 function stack(){
  const s=st();f().met='stl';
  if(s.done){
   W.pop('芦花伯 · 开饭',slip(f().ate?'今儿白杠凳随便坐。再给你煮一碗？':'我家老伴说，阿芳那年把凳子全还了，她记了十五年。瞧，我们给你留了个座。')+
    row(main('eat',f().ate?'再来一碗':'坐下吃面'),b('receipt','看补好的回单'),previous()));return
  }
  const after=f().noodleAfter;
  W.pop('芦花伯　·　'+hour(),slip(after?'脚上刷白的才是我的。你数数，回来的有几只？':'队尾把我家的凳子全搬过去了。你看，都怪这油壶，纸上连个字都瞧不清了。')+
   row(main('hour',after?'回到收摊前':'快进到收摊后'),b('film','看看底片'),W.original('stl')),'rvLow')
 }
 W.handlers.hour=alter;
 W.handlers.film=()=>W.moves.film(f().noodleAfter?'in':'out');
 W.moves.film=key=>{
  if(!['in','out'].includes(key))return;
  const art=Q.stools.film(key),s=st();
  if(!s.done){
   f().noodleAfter=key==='in';f().touchedTime=true
  }
  W.hud();persist(false);
  const btn=(k,txt)=>b('film:'+k,txt,'',`aria-pressed="${k===key}"`);
  W.pop('小光圈　·　卷尾',`<div class="rvStrip">${Q.stools.viewer(key,art)}</div><small>底片留存　2008.08.16　${key==='out'?'18:03　领章处':'19:31　芦花面馆'}</small>`+
   row(btn('out','16A　收摊前'),btn('in','17A　收摊后'),b('stoolEdges','沿坐面描出压痕','stlRidgeKey','aria-pressed="false"'))+
   slip(key==='out'?'先数坐面的亮边，再看凳脚下的白漆。':'认得这块门头吗？缺口在右边。')+
   row(leaveFilm(s),b('page:stlPair','去电脑看照片留言')),'rvPrints');hydrate(W.panel)
 };
 W.handlers.stoolEdges=()=>Q.stools.ridges(W.panel);
 function chairs(){
  f().met='stl';
  const s=st(),pair=Q.stools.sheets.map(v=>v.year+' · '+v.who);
  const latest=Q.stools.sheets[f().latestSlip];
  W.pop('阿芳的六只套凳',slip('「俩俩套好，一凳压一片。揭下来是我当年摆摊的地方。」')+
   Q.stools.marks()+
   '<div class="rvLaterSlips"><b>后来补件　/　2023.08.17</b>　每次转手，买家都翻开一对。照着凳底照片拓摊位图。<b role="status">'+Q.stools.progress(s)+'</b></div>'+
   `<div class="rvPairs">${pair.map((v,i)=>`<button data-w="lift:${i}" aria-pressed="${!!(s.bits&(1<<i))}"><canvas width="74" height="52"></canvas>${v}</button>`).join('')}</div>`+
   `<div class="rvTracings">${pair.map((v,i)=>s.bits&(1<<i)?Q.stools.slip(i):'<span>未拓</span>').join('')}</div>`+
   (latest?slip(latest.year+' 年　'+latest.who+'　'+latest.hint):'')+
   row(s.bits===7?!W.has('paper')?main('seek:sign','拓眼前招牌的缺角'):s.seen===3?hall():film():previous(),b('page:'+(latest?.id||'stlTag'),'去电脑看转手原帖')),'rvPrints');
  W.panel.querySelectorAll('.rvPairs canvas').forEach((can,i)=>{
   const {r,line,poly,oval,panel,label}=W.ink(can.getContext('2d'));
   const on=(s.bits&(1<<i))!==0;
   oval(37,45,31,4,'#45264452');
   for(const x of [13,54])for(const j of [0,1]){
    const a=x===13?-4:4;
    line(x+j*2,18,x+a+j*3,40+j*3,'#421f3c',6);
    line(x+1+j*2,18,x+1+a+j*3,40+j*3,'#df4045',3)
   }
   for(const y of [on?29:15,6]){panel(8,y,57,11,'#cb383e','#ff9c62','#902439');r(17,y+2,31,1,'#ffca72')}
   if(on){
    poly('#4a213f',13,5,60,5,67,27,7,27);
    poly('#e95742',15,7,58,7,64,25,10,25);
    panel(18,9,38,15,'#f8ca8c','#fff3b2','#b15b4e');
    label(['售票','乙','芦花'][i],37,16,9,'#633445')
   }else{
    panel(28,21,18,15,'#ffd598','#fff6c2','#a75b5a');label('芳',37,28,11,'#9d3940')
   }
  });
 }
 W.moves.lift=n=>{
  if(!/^[012]$/.test(n))return;
  Q.stools.trace(+n);f().latestSlip=+n;
  Q.audio?.stool?.();W.hud();persist(false);chairs();
  W.panel.querySelector(`[data-w="lift:${n}"]`)?.focus({preventScroll:true})
 };
 W.handlers.receipt=()=>W.web('stlBook');
 // 沿面馆原景的木牌描边。拓纸和招牌的缺角、钉眼同位。
 function signCut(rub,piece=false){
  const ink=rub?'#61554c':'#351e37',light=rub?'#fff0c9':'#fff1b7';
  return `<div class="rvSignCut">
   <svg viewBox="10 42 148 49" role="img" aria-label="${rub?'铅笔拓样':'芦花面馆的红木招牌'}，馆字右上角缺了一块，断面向右下方倾斜。">
    <rect x="10" y="42" width="148" height="49" fill="${rub?'#f4deb2':'#492938'}"/>
    ${rub?`<defs><pattern id="rvPencil" width="9" height="5" patternUnits="userSpaceOnUse">
      <rect width="9" height="5" fill="#6c6466"/><path d="M-1 2L7 0M2 5L10 3" stroke="#c3afa0" stroke-width=".72"/>
     </pattern></defs>`:'<path d="M10 46H158M10 88H158" stroke="#784340" stroke-width="2"/>'}
    <path data-outline d="M17 49H133L151 66V84H17Z" fill="${rub?'url(#rvPencil)':'#932f43'}" stroke="${ink}" stroke-width="2"/>
    <path d="M19 81V51H132L149 67V81H19" fill="none" stroke="${rub?'#e9d5ae':'#db794f'}" stroke-width="1.6"/>
    <path d="M22 53H130M22 78H146" stroke="${rub?'#463d45':'#e19658'}"/>
    <text x="33 60 87 114" y="74" font-weight="bold" font-size="19" fill="${light}">芦花面馆</text>
    <path d="M132 51L148 67M135 52l5 4" stroke="${light}" stroke-width="1.6"/>
    <path d="M133 48H151V66" stroke="${rub?ink:light}" stroke-dasharray="2 2" fill="none"/>
    <g fill="${ink}" stroke="${rub?'#e7d4aa':'#d89750'}" stroke-width=".7"><circle cx="26" cy="72" r="1.8"/><circle cx="143" cy="72" r="1.8"/></g>
   </svg>${piece?Q.stools.slip(2):''}</div>`
 }
 W.handlers.stamp=()=>{
  W.pickup('paper',true);
  const s=st();
  W.pop('拓下了缺口',signCut(true,s.bits&4)+slip(s.bits&4?'酸梅姐那片「芦花」，斜口对上了。':'铅笔蹭过纸面，右上角留下一道斜口。凳底哪片摊位图也有这个缺口？')+
   row(s.bits!==7?main('seek:chair','去翻芳字凳'):s.seen!==3?film():hall(),previous()))
 };
 function sign(){
  W.pop('芦花面馆 · 老招牌',signCut(false)+slip('芦花伯送面，扁担磕掉了招牌右端一角。拓下斜口，去对凳底的摊位图。')+
   row(main('stamp',W.has('paper')?'拿出缺角拓样':'拓下这道缺口'),b('film','看照片'),previous()))
 }
 function windowSeat(){
  W.pop('后窗 · 逆光社',slip(f().carry==='lens'&&f().lensCompared?'取景框贴上去刚刚好。画面下沿压着一截挡雨板，左手边能看见面馆。':'一块很短的挡雨板。窗台下的三脚架有一张借用标签，从后面能看得更清楚。')+
   row(hall(),b('page:show','社团的放映单'),previous()))
 }
 function plumLabel(){
  if(!S.tasks.stl?.done)return '北门梅汤摊';
  return S.tasks.plum?.done?'新铺留影':'搬迁启事'
 }
 function plumView(view){
  if(S.river.scene!=='noodle')return;
  const found=!!S.tasks.plum?.done,next=found&&!!S.tasks.plum?.next;
  const replay=Q.playerDay()>'2023-08-17'&&!next;
  const taste=Q.plumTaste(S.tasks.plum)||'双份冰';
  const old=view==='old',photo=view==='new'&&found;
  const name=old?'北门梅汤摊 · 2008':photo?'铁锚巷 · 新铺留影':'酸梅姐 · 搬迁启事';
  const line=old?'「自带杯少收一角。」折角菜单旁，挂着一块旧铜摊证。':
   photo?(next?'酸梅姐说「新来的邮差认得梅花碗了。你的汤，'+taste+'。」':'蓝瓷牌钉好了。芦花伯说，明早趁凉推车来。'):
   '「跑了三次，邮差都说找不到我的铺子。你记得桂花树下收钱那张桌子吗？」';
  const date=old?'2008.08.16　北栈北门':next?'2023.08.18　次晨来信附照':(replay?'回看 ':'')+'2023.08.17　店铺目录附照';
  const label=old?'折角菜单和十八号铜摊证':'铁锚巷三十八号蓝瓷门牌，'+(next?'柜台上有两只暖瓶':'隔壁挂着红伞');
  const picture=old||photo?`<div class="rvStrip"><canvas data-plum-print width="190" height="120" role="img" aria-label="${label}"></canvas></div><small>${date}</small>`:'';
  W.pop(name,picture+slip(line)+row(
   old&&found?main('plumView:new','翻看铁锚巷新铺照'):'',
   next?main('reply:plum','读回信'):W.challenge('plum',found?'看补过的目录':replay?'回看 2023.08.17 · 补门牌':old?'去电脑补店铺目录':'补门牌'),
   !old&&W.bowlDue()?road('market','帮酸梅姐把碗捎回南门蓝棚'):'',
   next?b('game:plum','再玩一次'):'',
   !old?b('plumView:old','看北门旧摊'):!found&&S.tasks.stl?.done?b('plumView:notice','看搬迁启事'):'',
   W.original('plum','读芦花伯的来信')));
  if(picture)W.panel.querySelector('[data-plum-print]').getContext('2d')
   .drawImage(W.scenery.noodle.plumPrint(next,true,old),0,0)
 }
 W.moves.plumView=plumView;
 function plumStop(){
  plumView(!S.tasks.stl?.done?'old':S.tasks.plum?.done?'new':'notice')
 }
 W.handlers.eat=()=>{
  f().ate=true;
  const home=f().bowlHome;
  if(!home)W.pickup('broth',true);
  Q.audio?.spoon?.();
  W.hud();W.pop('芦花伯　·　靠窗这碗',`<canvas class="rvSupper" width="272" height="103" role="img" aria-label="蓝边瓷碗，青葱、荷包蛋和一小碟笋干"></canvas>`+
   slip('「阿芳来吃面，总是多摆一只碗。后来我才知道，那是等收摊最晚的那个人。」')+
   row(main('resume',home?'这碗在店里吃':'端起蓝边碗'),W.road('market',home?'去蓝棚吃夜宵':'吃完捎给南门蓝棚的桂姨'),b('page:stlLost','听听街坊怎么说')));
  const {r,line,poly,oval,panel,rand,pick,glow}=W.ink(W.panel.querySelector('canvas').getContext('2d'));
  r(0,0,272,103,'#a34f48');
  for(let y=0;y<103;y+=23){r(0,y,272,2,'#5f344c');r(0,y+2,272,1,'#ee9d65')}
  for(let i=0;i<105;i++)r(rand(267),rand(100),rand(16),1,pick(['#782f4656','#f8ab605b']));
  glow(131,58,108,'#f794627a');
  for(const [x,y,w,h,col] of [[120,85,67,10,'#48234388'],[116,81,23,8,'#291e43'],[116,81,21,6,'#e8caa1'],[116,40,59,44,'#271c3b'],[116,40,57,42,'#dfb491'],[127,39,45,40,'#ffe7b7'],[116,43,58,29,'#315588'],[116,39,59,28,'#292650'],[116,39,57,26,'#fff2be'],[116,39,51,22,'#ca6547'],[116,39,50,20,'#ed9952']])oval(x,y,w,h,col);
  for(let i=0;i<16;i++){
   const x=88+rand(53),y=31+rand(18);oval(x,y,10,4,'#ffd577');oval(x,y,8,3,'#db813c')
  }
  oval(135,41,18,11,'#bd623b');oval(135,39,18,11,'#fff0c4');oval(138,38,8,7,'#e76922');oval(139,36,7,5,'#ffb726');r(141,33,3,2,paperColor);
  for(let i=0;i<28;i++)r(80+rand(33),31+rand(16),4,3,pick(['#4a7547','#234b41','#96b34e']));
  for(let i=0;i<7;i++)r(82+12*i,54+Math.sin(i*.5)*4,4,1,'#fff8a6');
  for(let i=0;i<3;i++)for(let j=0;j<22;j++)r(96+i*20+Math.sin((j+i*8)*.3)*3,j+2,3,2,'#fff6dc39');
  oval(217,54,28,15,'#643040');oval(217,50,27,14,'#eeb686');oval(217,49,23,9,'#76504a');
  for(let i=0;i<14;i++)line(203+rand(22),46+rand(7),216+rand(16),47+rand(7),pick(['#f9ab4b','#c0622e']),2);
  panel(200,74,17,17,'#af3144','#fda271','#691c41');
  for(const y of [75,81]){line(161,y+14,256,y,'#532036',3);line(161,y+14,256,y,sunColor)}
 };
 const paperColor='#fff1ca',sunColor='#ffb777';
 function steward(){
  const when=st().done?'十五年前':f().noodleAfter?'刚才':'今天';
  W.examine('售票员','「'+when+'这儿发停航纪念章。领章的人从我这东窗口，一直排到西头的芦花面馆。阿芳怕老人站不住，去借了凳子。」',receipt()+road('noodle',noodleWay()))
 }
 function booking(){
  const s=st(),hint=W.has('paper')?'缺角拓样贴在面馆一栏。东窗在右手，街口的墙在左手。':
   (s.bits!==7?'夹页里缺图纸。阿芳的三对套凳，后来都搬到了面馆门口。':'从西头排到东头。两头的商号，一家卖票，一家卖面。');
  W.pop('候船室的借物簿','<div class="rvLaterSlips"><b>后来补件　/　2023.08.17</b>'+
   (s.done?'北栈资料室 · 归还联':'芦花伯「'+Q.stools.oldNote+'」')+'</div>'+
   Q.stools.marks()+slip(s.done?'一枚新印章压在旧油渍上，旁边多了一张照相丁寄来的全景。':hint)+row(receipt(),road('noodle',noodleWay()),previous()))
 }
 function useLens(){
  const {frame,ready,signed}=Q.lensCheck();
  const tried=f().lensTried===true||!!f().lensSide||frame;
  const gap=frame?'窗扣和挡雨板都对上了。':'乙机的位置已核。';
  const text=signed?'L62 背签和摄制记录已核过。乙机就在这扇窗后。':
   ready?gap+'还需核对背签与摄制记录。':
   positionOK()?Q.lensSource()+'，乙机在后窗。把印样覆到窗景上，看看哪儿能对上。':
   '两道旧脚印，一处在临江栏杆边，一处紧挨这扇窗。把镜头架在哪儿，才能拍到长椅？';
  const replay=!tried?'看 2008 年的窗景':ready?'重看 2008 年的窗景':'再试一次取景';
  W.pop('候船室后窗 · '+(tried?'旧景复原':'取景框'),slip(text)+
   row(ready?b('page:l62',signed?'重看 L62 背签':'回电脑核对 L62 背签','rvAccept','data-reverse data-return'):'',
    (ready?b:main)('frame',replay),b('geometry','去电脑看机位图'),previous()))
 }
 W.handlers.geometry=()=>W.web('show',{geometry:true});
 const byRail=()=>f().lensSide==='rail';
 function showWindow(){
  if(S.river.scene!=='hall')return;
  const rail=byRail(),side=rail?'rail':'window',layer=!!f().lensOverlay;
  const field=rail?'望向江面，远岸和船在栏杆前，长椅在身后。':'窗外有一排木椅。右边是木窗扣，挡雨板横过下沿。';
  const feedback=!layer?field+'资料室在框边夹了一张 L62 副本。原样是照相丁次日洗的。':rail?'比不上。这里只有江面，长椅在身后，哪来的窗扣和黑边？':
   '窗扣、板沿和长椅都对上了。乙机就在后窗。'+(Q.lensCheck().signed?'背签与摄制记录已核。':'还需核对背签与摄制记录。');
  const choose=(k,v)=>b('sight:'+k,v,'',`aria-pressed="${side===k}"`);
  W.pop('取景框　·　2008.08.16 旧景复原',`<div class="rvWindowTrial">
   <div class="rvMarked">
    <canvas role="img" aria-label="${field}"></canvas>
    ${layer?'<canvas class="rvPrintLayer" role="img" aria-label="叠上的 L62 五寸印样，2008 年 8 月 16 日拍摄。"></canvas>':''}
    <div class="rvFrameTime">据 L62 试印复原至收摊前，船还靠着岸。</div>
   </div>
   <div class="rvViewTools">
    <div class="rvButtons rvViewSide">${choose('rail','临江栏杆')}${choose('window','候船室后窗')}</div>
    <p role="status">${feedback}</p>
    ${layer?'<label class="rvPhotoMix"><span>看窗景</span><input type="range" min="0" max="100" value="65" aria-label="调节 L62 印样透明度"><span>看印样</span></label>':''}
    ${row(!layer?main('overlayPrint','覆上 L62 印样'):b('overlayPrint','揭起印样'),
        layer&&!rail?b('page:l62','回电脑核对 L62 背签','rvAccept','data-reverse data-return'):b('geometry','去电脑看机位图'),
        previous())}
   </div></div>`,'rvWide rvLensFrame');
  const board=W.panel.querySelector('.rvMarked'),mix=W.panel.querySelector('.rvPhotoMix input');
  Q.windowView(board.querySelector('canvas'),side);
  if(layer){
   const pictureLayer=board.querySelector('.rvPrintLayer');
   Q.opticalPrint(pictureLayer,'front');
   const opacity=Number.isInteger(f().lensOpacity)?Math.max(0,Math.min(f().lensOpacity,100)):65;
   mix.value=opacity;
   pictureLayer.style.opacity=opacity/100;
   mix.oninput=()=>{pictureLayer.style.opacity=+mix.value/100;f().lensOpacity=+mix.value;persist(false)}
  }
 }
 W.handlers.frame=()=>{
  if(S.river.scene!=='hall')return;
  f().lensTried=true;f().lensOverlay=false;showWindow();persist(false)
 };
 W.moves.sight=side=>{
  if(!['rail','window'].includes(side)||S.river.scene!=='hall'||!W.panel.querySelector('.rvWindowTrial'))return;
  f().lensSide=side;f().lensOverlay=false;
  Q.audio?.tapeSwitch?.();showWindow();persist(false)
 };
 W.handlers.overlayPrint=()=>{
  if(S.river.scene!=='hall'||!W.panel.querySelector('.rvWindowTrial'))return;
  f().lensOverlay=!f().lensOverlay;
  if(f().lensOverlay){
   f().lensOpacity=65;
   if(!byRail()){
    if(!W.has('lens'))W.pickup('lens',true);
    Q.confirmLens('frame');Q.audio?.camera?.();W.hud()
   }
  }
  showWindow();persist(false)
 };
 W.addPlace('hall',{title:'北栈候船室',area:1,year:2008,water:.27,date:now,sound:'door',story:quest,
  spots:()=>[
   {...walkTo('noodle',noodleWay()),bounds:[10,49,74,155]},
   prop('stack',st().done?'阿芳':'数凳子',()=>st().done?W.examine('咸水阿芳','「那天要是没有这几只凳子，队里的老人们可站不住。」',road('noodle','去吃碗面')):W.pop('队伍经过的地方',slip(f().noodleAfter?'地上只剩白痕，刚刚搬去了面馆。':'分成两摞。刷白漆的腿都朝外，数上面的坐面正好。')+row(main('hour',f().noodleAfter?'回到队伍还在时':'等到收摊'),film(),road('noodle',noodleWay())),'rvLow'),{bounds:[130,133,207,179]}),
   prop('clock','拨动站钟',()=>st().done?W.examine('十九点四十八分','钟早停了，惦记这笔账的人没停。'):W.act('hour'),{bounds:[291,46,327,79]}),
   prop('lens',positionOK()?'后窗的乙机':'后窗取景框',useLens,{bounds:[221,106,266,180]}),
   prop('book','借物簿',booking,{bounds:[371,133,429,168]}),
   prop('steward','东窗口',steward,{bounds:[350,74,416,126]}),
   prop('parcel','广播室的纸箱',()=>W.examine('广播室 · 交班的纸箱','箱盖上画着两支话筒。交接簿要等到当晚 21:22 才有记录。',S.clues.catalog?main('page:deck','去电脑看校时台'):b('page:retire','去电脑查当夜交接簿')),{bounds:[293,126,326,158]})
  ]});
 W.addPlace('noodle',{title:'芦花面馆',area:1,year:2008,keys:['stl','plum'],story:quest,water:.24,date:now,sound:'door',
  spots:()=>[
   prop('stl',st().done?'芦花伯 · 吃面':f().noodleAfter?'白杠凳':'问芦花伯',stack,{story:true,bounds:[66,96,155,197]}),
   prop('chair','翻看芳字凳',chairs,{sound:'stool',bounds:[347,153,422,198]}),
   prop('window','摄影后窗',windowSeat,{bounds:[168,70,277,166]}),
   prop('sign','招牌上的缺口',sign,{bounds:[17,49,151,84]}),
   prop('plum',plumLabel(),plumStop,{story:true,bounds:[286,57,398,152]}),
   prop('exit','去江边',()=>W.pop('灯下的巷口',row(W.road('hall','候船室'),S.clues.path?main('past','北栈渡口'):'',W.road('rails','芦桥钓摊'),b('game:jug','去后来的汤摊'),b('places','街坊图'))),{bounds:[427,131,466,165]})
  ]});
 W.addPlace('rails',{title:'芦桥钓摊',area:1,phase:'morning',keys:['rod','trn'],water:.63,date:'芦桥 · 回看清晨',
  spots:[
   board('rod','小鱼干爸','她最喜欢我把鼠标挪给她。第四格那个旧存档，你能帮忙接着钓一竿吗？','有一条鱼她一直没舍得卖。橘猫蹲在这里等。','接过钓竿'),
   board('trn','站台值班员','进站和出站的车头对不上？上去吧。就坐蓝帘旁边，别换座。','你拍过的那节车厢回来了。车头还会换到另一边。','坐绿皮车'),
   prop('float','桥下的漂',()=>W.examine('浮标沉下去','一动就提竿，只能钩起一团水草。等它整个扎下去。',W.challenge('rod'))),
   prop('clock','站台时刻表',()=>W.examine('折返站','到站后会有一阵挂钩声。换了方向，东西就像倒着跑。',W.challenge('trn')+W.road('cabin','坐芦桥夜渡'))),
   prop('bench','长凳上的本子',()=>W.examine('橘猫坐过的半张攻略',S.tasks.smm?.done?'猫爪旁边放着两把冰勺。勺背上，各刻了半轮橘子。':'猫爪压着一排短线。底下还垫了张冰室的旧广告。',b('page:rodBook','看看拼起来的那页')+W.road('coolbox','沿江堤去吃冰'))),
   walkTo('noodle','去面馆')
  ]})
})();
