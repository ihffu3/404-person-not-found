// 雨靴里的脚。十三年前那张来回片背面，终于能贴三张从江滩拍回来的照片。
(()=>{
 'use strict';
 const A='鹭鸶脚',B='小光圈',C='九号窗',D='扁豆荚',E='海螺耳',F='电波糖';
 function post(id,site,who,at,title,body,board,tags,refs){
  Q.page(id,site,title,who,at,body,{board,tags,links:refs});
  return (author,date,text,links=[])=>Q.reply(id,author,date,text,links)
 }
 const pin=(id,to,txt)=>(Q.more[id]??=[]).push([to,txt]);
 pin('dyrLens-4','egrPole','那只鸟到底坐在哪儿');
 pin('pcdLeg-5','egrFirst','雨靴画好了，底下还缺一张参考照');
 pin('pcdPaint-5','egrFirst','那张答应画脚的空纸');
 pin('votOld-3','egrTuft','找一把白鹭的梳子');
 pin('pcdPair-4','egrBag','旧字典里夹着一份清单');
 pin('pcdPost-6','egrLight','一起数腿，去江滩看鸟');
 pin('pcdPost-7','egrDeck','腿是两条，怎么给洗了两只右脚');

 const pole=post('egrPole','dv',D,'2008-05-17 08:09','借你肩膀停一停',
  '摄像机搬到西塘堤上。小光圈肯让我试，扶着木桩站了十来分钟。一团蓝的飞过来，刚落下，画面上只剩他的后脑勺。',
  '试机片段','翠鸟 拍鸟 肩膀 西塘 木桩 对准 飞鸟 白鹭汀',[['dyrLens-4','到底坐的哪边肩膀'],['egrHide','有人把那根桩留了下来']]);
 pole(B,'2008-05-17 08:21','搁你你不回头？他在我右边喊，来了来了。我右边是江。');
 pole(E,'2008-05-17 09:46','有个办法，你站远点，让他站在你前头。');
 pole(D,'2008-05-17 09:55','已经很远了。喊了三句，没一句是我。');
 pole(F,'2008-05-18 16:07','是我！我妈叫我回去拎菜，手上还有一盘磁带。');
 pole(B,'2008-05-18 16:41','第一回喊的时候，它真往我这儿看了。');
 pole(D,'2008-05-24 09:28','谁再有它的照片，帮我看一眼。胸口那块颜色，电视机上跟我家橘子皮一模一样。',[['egrLight','桩子还在最右边']]);

 const tuft=post('egrTuft','radio',E,'2009-03-26 19:15','谁在梳头，梳子跟着走',
  '我画的白鹭在江面电台贴了三天。第一天背后插把梳子，第二天拿橡皮擦了。第三天往实地跑一趟，后脑勺还真垂着两根细白毛。',
  '听友画信','观鸟 白鹭 头发 梳子 喜帖 栖川江面电台',[['votOld-3','有人劝我先别画'],['egrFirst','有个比我还心急的']]);
 tuft(B,'2009-03-26 19:42','你站哪个口子看见的？我从卖鱼那边上去，第一眼全是水。');
 tuft(E,'2009-03-26 19:56','堤顶转个弯，有个凹下去的地方，刻了四个字。');
 tuft(F,'2009-03-27 08:55','不许停车。');
 tuft(E,'2009-03-27 09:23','记错了，三个。白鹭汀。');
 tuft(D,'2009-03-27 16:30','这地方我们来过。去的时候木头板子上有个结，胶鞋踩上去嘎啦一声。',[['egrPole','试机那天没录下来的声音']]);

 const first=post('egrFirst','pic',A,'2010-05-12 17:27','哪位有脚露在外头的一张',
  '今天我占了一个好地方，连它身后两根细细的毛都看清楚了。它一直站着，水也一直不往下落。那张答应人家的白纸我还随身带着。',
  '想借张照片','白鹭 鹭鸶脚 水鸟 江边 看鸟 白鹭汀 抬脚 观鸟 画画 参考照 露脚 白纸',[['pcdPaint-5','说好知道脚趾的样子就寄'],['egrLight','去白鹭汀拍一张'],['egrBag','多年以后，收画的回信']]);
 first(B,'2010-05-12 18:04','朝它喊抬脚试试。');
 first(A,'2010-05-12 18:21','我没喊。我自己抬了半天，想叫它看着学。');
 first(C,'2010-05-12 20:03','寄给我看那张，照旧。空白的也给你算邮资。');
 first(A,'2016-06-02 18:20','早上那张穿靴子的你们收到啦？这张纸我想留着。',[['pcdLeg-5','我怎么想起画雨靴的']]);
 first(C,'2016-06-02 18:45','收到了。不好意思，撕邮票的时候把右边那只的靴跟掀了一下。');
 first(A,'2016-06-02 18:51','没关系，露出来的地方我还没画呢。');

 const hide=post('egrHide','press',F,'2019-03-29 16:40','西塘旧堤拆下来的木桩，原地留一根',
  '沿江新铺了一段栈道。验收这天，工人把旧桩上的锈钉一一拔净，留着一截。有人把观鸟镜往那儿一架，末班轮渡靠了岸，镜子还排着队。',
  '桥头一角','白鹭汀 观鸟 望远镜 西塘江堤 栈道 拍鸟 木桩 湿地',[['egrPole','十一年前，谁在这里拍过'],['egrBag','先在窗口领个袋子'],['egrLight','沿新栈道去观鸟镜']]);
 hide(E,'2019-03-29 17:04','我今天也在排。请教一声，轮到我了，脚底下的凳子为何越垫越高？');
 hide(F,'2019-03-29 17:09','前头净是托儿所的小孩。我蹲着记名字，一抬头发现大人也全都蹲着。');
 hide(B,'2019-03-31 08:42','今早走过那边，凳子一大一小，摞在一起。不踩也看得见。');
 hide(D,'2019-03-31 16:05','木头桩上来过翠鸟吗？');
 hide(F,'2019-03-31 16:26','你要看蓝的，往右看。要看绿的，水草里一只绿头的，正在往左游。');

 const bag=post('egrBag','room',C,'2019-10-12 14:10','那本字典借我用了一下',
  '返还之前，多夹进一张洗印清单。白鹭抬脚的、俯身的、展翅的，各留一张。三张排起来，贴在原来那幅画的背面，刚好。',
  '窗口留物','字典 一寸照 雨靴 白鹭 临摹 三张 照片 暗房 洗印',[['pcdPair-4','她先查了一个谢字'],['egrFirst','原来的画缺了一角'],['egrDeck','先洗出来的两只脚'],['egrLight','帮她攒齐三个动作']]);
 bag(A,'2019-10-12 15:44','才翻到！你怎么知道我今天要找「汀」？');
 bag(C,'2019-10-12 16:00','我还在「鹭」和「雨」各夹了一张。');
 bag(A,'2019-10-12 16:21','那我要洗九张了。');
 bag(C,'2019-10-12 16:28','你洗三张就好。我装相片的袋子留下三个，哪天来领。');
 bag(B,'2019-10-14 10:06','那我拍张鸟站在水里的给你？');
 bag(A,'2019-10-14 11:20','站在水里的我有。闭上眼睛就有。');

 const deck=post('egrDeck','dv',B,'2020-06-05 06:54','洗出来的两只右脚',
  '同一个位置拍了两卷，拿回去配对。最满意的那两张左边一只朝东，右边一只朝西。小孩比我眼睛尖，说你看水上那朵花，两张都缺了同一瓣。',
  '清早试拍','摄影 白鹭 左右脚 连拍 取景框 白鹭汀 倒放 抓拍',[['egrTuft','两根白毛在什么地方'],['egrPost','第二天报上有张勘误'],['egrLight','自己来挑一格']]);
 deck(D,'2020-06-05 07:35','背面冲着灯泡再看一遍。');
 deck(B,'2020-06-05 08:45','底片翻了。两边是同一只脚。可惜，已经夹在信封里寄了一份给报馆。');
 deck(A,'2020-06-05 11:30','还有我这份。我拿它练了两个钟头。');
 deck(B,'2020-06-05 11:48','对不住！');
 deck(A,'2020-06-05 12:45','我今天倒会画右脚了。');

 const errata=post('egrPost','press',F,'2020-06-06 14:49','昨日照片说明订正',
  '「左脚迈开，右脚紧跟」改成「右脚迈开」。后面空了一小行，排字的师傅掏出小铅笔，画了一排水波纹。',
  '看图订正','一只右脚 勘误 排字 白鹭 水波纹 江边 报纸',[['egrDeck','底片是怎样翻过来的'],['egrLight','江堤上的新照片']]);
 errata(C,'2020-06-06 15:18','开过一上午窗口，收到两封铅笔画的波纹，一封圆珠笔画的。');
 errata(E,'2020-06-06 15:25','有一截是我女儿画的。问她那是水么，她说你把纸举起来。');
 errata(E,'2020-06-06 15:29','举得比眼睛高一点，她就在纸下头比出两个剪刀手。当脚趾。');
 errata(A,'2020-06-06 16:03','啊，我也试了一下。胳膊不够长。');
 errata(C,'2020-06-06 16:33','纸放我这儿，我来举。');

 const light=post('egrLight','radio',A,'2023-08-17 06:07','借白鹭抬一脚',
  '我想把小时候那幅画翻过来，贴三张照片。你替我管快门，等它抬脚、俯身、展翅。顺序随你，错过了可以往回拨。',
  '白鹭汀观鸟席','白鹭汀 白路汀 白鹭 白露 观鸟 拍鸟 看鸟 望远镜 取景框 观鸟镜 湿地 翠鸟 野鸭 鸟类 摄影 抬脚 俯身 展翅 鹭鸶脚',[['egrFirst','那张白纸等了十三年'],['egrHide','木桩上还有个老朋友'],['pcdPost-6','一会儿还要去刻字']]);
 light(B,'2023-08-17 06:09','我管哪样？');
 light(A,'2023-08-17 06:10','管住嘴。上回我刚看见一点黄的，你就大喊脚脚脚。');
 light(D,'2023-08-17 06:14','镜头挪到最右边，木桩上那只也给我留个影。');
 light(F,'2023-08-17 06:18','往左边找找，水里有只绿头的。');
 light(C,'2023-08-17 06:32','还没起床的慢慢来。我把袋子搁在了白鹭汀的告示牌下。');
 light(A,'2023-08-17 08:45','刚才把笔尖蘸黑，忽然觉得给白鹭画一双胶鞋，其实也挺神气的。',[['egrBag','藏在字典里的洗印单']]);

 const ports=['pcdPaint-5','pcdPair-4','dyrLens-4','pcdPost-6'];
 const letters=[
  [A,'白纸用上了','我把印出来的脚放在窗玻璃后面，白纸蒙上去，照着画。爸端着半个柚子站在旁边，我说，这次倒得借一点光。'],
  [C,'袋口别朝下','对着水低头的这张，我贴上去了。把袋子竖起来，嘴尖的那一点水还悬在那儿。你说我怎么忍心拿指头按呢。'],
  [D,'给肩膀腾个地方','拿你那张飞起来的，跟十多年前试机那块玻璃叠到一块儿。小光圈回一回头，能看见一对翅膀从自己肩上长出来了。'],
  [B,'数完了，该换我抬了','她说要给我拍一张，也得抬着脚。两脚换了八趟她才从镜头后面站起来，拿我小时候那句话还给我。你站在水里，我怎么拍得着？']
 ];
 const W=()=>window.QCWorld,art=()=>W().herons;
 const count=s=>s?.roll?.slice(0,3).filter(Boolean).length||0;
 const earned=(s,i)=>i===3?count(s)===3:!!s?.roll?.[i];
 letters.forEach(([who,title],i)=>Q.echoPlace(who,t=>earned(t.egr,i),ports[i],title));
 const fresh=()=>({roll:Array(6).fill(null),cover:0});
 const read=()=>S.tasks.egr||fresh();
 const valid=(n,l,r)=>Number.isInteger(n)&&n>=l&&n<=r;
 function negative(t,i){
  return Array.isArray(t)&&t.length===4&&valid(t[0],0,255)&&valid(t[1],105,375)&&valid(t[2],76,180)&&
   valid(t[3],0,2)&&art().inside(...t)===i
 }
 Q.goodEgret=s=>!!s&&Array.isArray(s.roll)&&s.roll.length===6&&s.roll.every((t,i)=>t===null||negative(t,i))&&
  valid(s.cover,0,7)&&(s.cover>=6?count(s)===3:!!s.roll[s.cover]);
 Q.egretPrint=()=>{
  const s=read();
  return S.guest?null:art().print(s)
 };
 const note=(s,i)=>i===2&&s.roll[3]?'你还拍到了那只翠鸟。胸口的颜色没记错！我特意剥了一只橘子，搁在你的照片下面。':
  i===3&&s.roll[4]?'我们都以为你忙着数腿。照片送回来，怎么还多了一只绿脑袋？电波糖管我借去，说要给他妈看。':'';
 const labels=['晨光','黄昏','月夜'];
 const remarks=['第一次这么清楚。脚趾头像剥开的橘子。','鸟弯下来，水里的鸟也赶来碰它的嘴尖。','一抬头，两只脚都在天上。','木桩的老客人！把这一张捎给扁豆荚。','水草里的绿脑袋。电波糖早瞧见你了。','自留的一格。对准白鹭，再给它来一张。'];
 const stamp=([f,,,n])=>labels[n]+' · 第 '+(f+1)+' 格';
 const surface=(alt,live=false)=>`<canvas width="${live?480:210}" height="${live?256:152}" aria-label="${esc(alt)}" ${live?'tabindex="0" role="application"':'role="img"'}></canvas>`;
 const link=(s,j)=>earned(s,j)?a(ports[j],letters[j][0]):'';
 const extras=s=>count(s)===3?!s.roll[3]?'右边的木桩上，是谁来了？':!s.roll[4]?'左边水草里还有个绿脑袋。':'两位不在清单上的也到齐了。':'';
 function lettersPanel(s){
  const html=ports.map((_,j)=>link(s,j)).join('');
  return html?'<div class="egr-mail">回信 '+html+'</div>':''
 }
 const button=(key,label,n='',cls='',props='')=>b('egr'+key,label,n,cls,props);
 function strip(s,selected=-1){
  return art().names.map((name,i)=>{
   const got=!!s.roll[i];
   if(i>=3&&!got)return '';
   const active=i===selected;
   return button(got?'Photo':'Find',(got?i===s.cover?'★ ':'✓ ':'')+name,i,active?'egr-on':'',
    'aria-label="'+(got?'翻看':'找一格')+name+(got&&i===s.cover?'，封面':'')+'"'+(active?' aria-current="true"':''))
  }).join('')
 }
 function camera(v){
  const s=read(),total=count(s);
  return surface('白鹭汀。点江面取景，方向键挪动，空格拍照。',true)+`<div class="egr-side">
    <div class="egr-top"><b>白鹭 ${total}/3</b><span class="egr-lamp"></span></div>
    <div class="egr-keys egr-main">${button('Take','拍照','','egr-act')}${button('Play','停住')}${button('Track','跟拍','','','aria-pressed="'+!!v.follow+'"')}</div>
    <div class="egr-keys egr-range">${button('Step','‹',-1,'','aria-label="上一格"')}<input type="range" min="0" max="255" value="${v.f}" aria-label="逐格看动作">${button('Step','›',1,'','aria-label="下一格"')}${button('Day',labels[v.n])}</div>
    <div class="egr-keys egr-list">${strip(s)}</div>
    <div class="egr-tip" role="status">${total===3?extras(s):'点江面取景，或点动作找一格。'}</div>
   </div>`
 }
 function painting(v){
  const s=read(),i=v.photo,old=i===6;
  const title=old?'二〇一六 · 穿雨靴':'二〇二三 · 晾雨靴';
  const line=v.pinned?'整张画都夹进相册啦。':old?'那年我照着家门口的两只鞋，把画拼完了。':'这次我知道脚怎么画啦。爸说鞋不能丢，往岸边挪一挪。';
  return `<div class="egr-paper"><canvas width="420" height="304" role="img" aria-label="${title}，${line}"></canvas></div>
   <div class="egr-side"><b>${title}</b><div class="egr-tip" role="status">${line}</div>
   <div class="egr-keys">${button('Flip',old?'看背面':'看正面',old?7:6,'egr-act')}${button('Photo','翻照片',0)}
    ${s.cover===i?'<span class="egr-star">★ 封面</span>':button('Pin','当封面')}</div>
   ${lettersPanel(s)}</div>`
 }
 function album(v){
  if(v.photo>=6)return painting(v);
  const s=read(),i=v.photo,replace=v.pending,shot=replace||s.roll[i],full=count(s)===3;
  const next=s.roll.findIndex((x,k)=>!x&&k<3);
  const headline=art().names[i]+' · '+(replace?'新旧选一张':full?'三张齐啦':count(s)+' / 3');
  const info=replace?'旧照还在。要换成刚拍的这一张吗？':
   v.pinned?'封面换好啦，栈道边的相框也换了。':
   i<3&&full&&!v.looked?'「我照着你的照片画了脚，把雨靴摆在岸上晾着。」':remarks[i];
  const go=next>=0?button('Find','找'+art().names[next],next,'egr-act'):button('Flip','翻旧画',6,'egr-act');
  const again=button('Back','接着拍');
  const select=i===s.cover?'<span class="egr-star">★ 封面</span>':button('Pin','当封面');
  const choose=button('Keep','留新照',1,'egr-act')+button('Keep','留原照',0);
  const print=(piece,prefix)=>'<div class="egr-paper">'+surface(prefix+headline+'，'+stamp(piece))+'<span>'+prefix+stamp(piece)+'</span></div>';
  return `${replace?'<div class="egr-pair">'+print(replace,'新 · ')+print(s.roll[i],'原 · ')+'</div>':print(shot,'')}
   <div class="egr-side">
    <b>${headline}</b><div class="egr-tip" role="status">${info}</div>
    <div class="egr-keys">${replace?choose:go+again+select}</div>
    ${replace?'':`<div class="egr-keys egr-list">${strip(s,i)}</div>`+lettersPanel(s)}
   </div>`
 }
 function block(r){
  if(S.guest)return r.id==='egrLight'?'<p>观鸟镜和底片留在校对席。</p>':'';
  const s=read();
  if(r.id==='egrLight')return `<section class="egr" aria-label="白鹭汀观鸟镜">${camera({follow:true,n:0,f:44})}</section>`;
  const i=ports.indexOf(r.id);
  if(i<0||!earned(s,i))return '';
  const [who,title,text]=letters[i],bonus=note(s,i);
  return `<aside class="egr-note" data-letter="${i}" data-echo-target>${surface(title)}<div>${Q.replyMark(r.id)}<b>${who} · ${title}</b><p>${text}</p>${bonus?'<p>'+bonus+'</p>':''}${a('egrLight','去江边翻照片')}</div></aside>`
 }
 let active=null;
 const quiet=()=>S.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const within=(v,x,y)=>{v.x=Math.max(105,Math.min(375,Math.round(x)));v.y=Math.max(76,Math.min(180,Math.round(y)))};
 function save(s){
  Q.saveAtStreet('egr',s);
  if(W().live?.())W().refreshTown()
 }
 function stop(v){
  if(!v)return;
  if(v.raf)cancelAnimationFrame(v.raf);
  v.raf=0;v.io?.disconnect();v.io=null
 }
 function leave(){stop(active);active=null}
 function paint(v){
  if(v.photo>=0){
   if(v.photo>=6){v.canvas.getContext('2d').drawImage(art().folio(read(),v.photo),0,0);return}
   const t=v.pending||read().roll[v.photo];
   v.canvas.getContext('2d').drawImage(art().still(t),0,0);
   if(v.pending)v.root.querySelectorAll('canvas')[1].getContext('2d').drawImage(art().still(read().roll[v.photo]),0,0);
   return
  }
  if(v.follow)within(v,...art().locate(v.f,0));
  const slot=art().frame(v.canvas,v.f,v.x,v.y,v.n);
  const name=art().names[slot];
  const lamp=v.root.querySelector('.egr-lamp');
  const label=(read().roll[slot]?'✓ ':'')+name;
  if(lamp.textContent!==label){
   lamp.textContent=label;
   lamp.dataset.slot=slot;
   v.shutter.setAttribute('aria-label','拍照，'+name)
  }
  v.slider.value=v.f;
  v.slider.setAttribute('aria-valuetext','第 '+(v.f+1)+' 格，'+name);
  v.track.setAttribute('aria-pressed',String(v.follow));
  v.track.setAttribute('aria-label','跟拍白鹭');
  v.play.textContent=v.pause?'播放':'停住';
  v.play.hidden=quiet();
  v.day.textContent=labels[v.n];
  v.day.setAttribute('aria-label',labels[v.n]+'，换成'+labels[(v.n+1)%3])
 }
 function roll(v){
  if(v.raf||v.photo>=0||v.pause||!v.visible||quiet())return;
  v.raf=requestAnimationFrame(now=>{
   v.raf=0;
   if(active!==v||!v.root.isConnected||v.photo>=0||v.pause||!v.visible)return;
   if(S.hidden||document.hidden||dlg.open||quiet()){v.pause=true;paint(v);return}
   if(now>=v.next){
    v.next=Math.max(now+16,v.next+62.5);
    v.f=(v.f+1)%256;paint(v)
   }
   roll(v)
  })
 }
 function point(v,x,y){
  v.follow=false;v.pause=true;within(v,x,y);paint(v)
 }
 function controls(v){
  const find=k=>v.root.querySelector('[data-act=egr'+k+']');
  v.shutter=find('Take');v.day=find('Day');v.track=find('Track');v.play=find('Play');
  v.slider=v.root.querySelector('input');
  v.slider.oninput=()=>{v.pause=true;v.f=+v.slider.value;paint(v)};
  const el=v.canvas;
  function aim(e){
   const a=el.getBoundingClientRect();
   point(v,(e.clientX-a.left)*480/a.width,(e.clientY-a.top)*256/a.height)
  }
  Q.dragSurface(el);
  el.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   v.drag=e.pointerId;el.setPointerCapture(e.pointerId);aim(e)
  };
  el.onpointermove=e=>{if(e.pointerId===v.drag)aim(e)};
  el.onlostpointercapture=el.onpointercancel=()=>{v.drag=null};
  el.onpointerup=e=>{
   if(e.pointerId!==v.drag)return;
   aim(e);v.drag=null;
   if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId)
  };
  v.visible=true;
  if(typeof IntersectionObserver!=='undefined'){
   v.io=new IntersectionObserver(entries=>{
    if(active!==v||v.canvas!==el)return;
    v.visible=entries[entries.length-1].isIntersecting;
    if(v.visible){v.next=performance.now()+540;roll(v)}
   });
   v.io.observe(el)
  }
 }
 function show(v,focus=true){
  stop(v);v.drag=null;
  const albumNow=v.photo>=0;
  v.root.classList.toggle('egr-album',albumNow);
  v.root.innerHTML=albumNow?album(v):camera(v);
  v.canvas=v.root.querySelector('canvas');
  if(!albumNow)controls(v);
  paint(v);
  v.next=performance.now()+700;roll(v);
  if(focus)focusChoice(v.root.querySelector('.egr-act'))
 }
 function key(v,e){
  if(!v||v.photo>=0||e.target!==v.canvas||e.altKey||e.metaKey||e.ctrlKey)return;
  const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(!d&&e.key!==' '&&e.key!=='Enter')return;
  e.preventDefault();e.stopPropagation();
  const step=e.shiftKey?1:8;
  if(d)point(v,v.x+d[0]*step,v.y+d[1]*step);
  else if(!e.repeat)take(v)
 }
 function mount(root,day,focus=false){
  leave();
  const s=read(),done=count(s)===3;
  const missing=done?0:s.roll.slice(0,3).indexOf(null);
  const v=active={
   root,n:day,f:art().shots[missing],follow:true,pause:quiet()||count(s)>0,photo:done?s.cover:-1,
   looked:done,pinned:false,pending:null
  };
  root.onkeydown=e=>key(v,e);
  show(v,focus)
 }
 function take(v){
  const shot=[v.f,v.x,v.y,v.n],i=art().inside(...shot);
  if(!negative(shot,i))return;
  Q.audio?.camera?.();
  const s=read(),old=s.roll[i];
  v.photo=i;v.pinned=false;v.looked=false;
  if(!old){
   if(!s.roll.some(Boolean))s.cover=i;
   s.roll[i]=shot;save(s)
  }else if(old.some((n,j)=>n!==shot[j]))v.pending=shot;
  show(v)
 }
 function command(v,k,n){
  const s=read();
  if(v.pending){
   if(k!=='egrKeep'||!valid(n,0,1))return;
   if(n){s.roll[v.photo]=v.pending;save(s)}
   v.pending=null;v.looked=!n;show(v);return
  }
  if(k==='egrFind'&&valid(n,0,4)){
   v.f=art().shots[n];v.follow=n<3;v.photo=-1;v.pause=true;
   within(v,...art().locate(v.f,n));show(v);return
  }
  if(k==='egrFlip'&&valid(n,6,7)&&count(s)===3){
   v.photo=n;v.pinned=false;show(v);return
  }
  if(k==='egrPhoto'&&valid(n,0,5)&&s.roll[n]){
   v.photo=n;v.pinned=false;v.looked=true;show(v);return
  }
  if(v.photo>=0){
   if(k==='egrPin'){
    s.cover=v.photo;save(s);v.pinned=true;show(v);return
   }
   if(k==='egrBack'&&v.photo<6){
    [v.f,v.x,v.y,v.n]=s.roll[v.photo];
    v.follow=v.photo<3&&v.x===art().pose(v.f).aim[0]&&v.y===art().pose(v.f).aim[1];
    v.photo=-1;v.pause=quiet();show(v)
   }
   return
  }
  if(k==='egrTake'){take(v);return}
  if(k==='egrDay')v.n=(v.n+1)%3;
  if(k==='egrTrack')v.follow=!v.follow;
  if(k==='egrPlay'&&!quiet()){v.pause=!v.pause;v.next=performance.now()+60}
  if(k==='egrStep'&&Math.abs(n)===1){v.pause=true;v.f=(v.f+n+256)%256}
  paint(v);roll(v)
 }
 function action(k,val,btn){
  if(!k.startsWith('egr'))return false;
  if(!S.guest&&active?.root.contains(btn)&&(here().id==='egrLight'||W().panel.contains(btn)))command(active,k,+val);
  return true
 }
 function hydrate(el){
  if(S.guest)return;
  const root=el.querySelector('.egr');
  if(root)mount(root,0);
  for(const card of el.querySelectorAll('.egr-note')){
   const i=+card.dataset.letter,s=read();
   const photo=i===3?art().folio(s,7):art().still(s.roll[i]);
   card.querySelector('canvas').getContext('2d').drawImage(photo,0,0,210,152)
  }
 }
 function freeze(){
  if(active&&active.photo<0&&!active.pause){active.pause=true;paint(active)}
 }
 window.addEventListener('blur',freeze);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)freeze()});
 Q.egretLens={read,count,open(day){
  W().playAt('marsh','白鹭汀 · 取景','rvEgret',block({id:'egrLight'}),'.egr',ports,
   {close:leave,key(e){key(active,e)}},action,root=>mount(root,day,true))
 }};
 Q.modules.push({block,action,hydrate,leave})
})();
