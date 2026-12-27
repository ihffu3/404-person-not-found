// 热的走楼梯。木楼是孩子们搭的厂庆小戏台。挂上去的只有空碗和勺子。
(()=>{
 'use strict';
 const A='勺柄朝上',B='窗帘钩',C='短铅笔',D='线疙瘩',E='电波糖',F='小半卷';
 function post(id,site,who,at,title,body,board,tags,links){
  Q.page(id,site,title,who,at,body,{board,tags,links});
  return (author,date,text,refs=[])=>Q.reply(id,author,date,text,refs)
 }
 const pin=(id,to,text)=>(Q.more[id]??=[]).push([to,text]);
 pin('winTap-2','pulHole','烫穿的网兜，补好了');
 pin('brfDoor-7','pulTwine','后来有人真要了两只篮子');
 pin('cmbBang-1','pulPin','盆里的钉子还给谁了');
 pin('winWave-3','pulArm','绳子松开的一秒，谁接住了');
 pin('winKey-5','pulSong','一串勺子让谁睡着了');
 pin('shtHook-1','pulRail','右边那头能不能垂到楼下');
 pin('winBell-4','pulHall','四只空碗挤在一架木楼上');

 const twine=post('pulTwine','room',B,'2015-09-26 08:31','二楼撤下来的蓝绳，谁要',
  '对门换窗帘，留了一根。原本拴在买早饭的篮子上，放下去一趟，卖饭团的冲我比两个圈。我打算照他的意思，再拴一个篮子。',
  '街坊余料','吊篮 蓝绳 篮子 早点 二楼 窗帘钩 竹篮 网兜',[['brfDoor-7','那天原来在比划什么'],['pulRail','后来这根绳挂上了小楼']]);
 twine(E,'2015-09-26 09:07','我能从门里往外比两个圈，教你看反面。');
 twine(B,'2015-09-26 09:38','好呀。你先把眼镜搁我这里，省得我一看就会。');
 twine(C,'2015-09-27 11:51','留给我。想和厂里的小孩搭一架能升能降的舞台。');
 twine(B,'2015-09-27 12:05','家里有两只小篮子。绳子归你，篮子得一早送回来，我家有人只吃楼下那口热的。');
 twine(C,'2015-09-27 12:11','我起床早，一块儿给你送上去。甜饭团？');
 twine(B,'2015-09-27 12:15','甜的。底下要是有人说跟楼上，麻烦你再问他一声。');

 const pinpost=post('pulPin','pic',A,'2016-09-11 13:12','这粒花生怎么敲不碎',
  '蓝搪瓷盆里捡到一颗。昨天有人咬定是花生，今天拿给他看，细的一头刻了个三，粗的一头有一圈绿漆。劳驾原主报一报二在哪儿。',
  '认领处','小木钉 木梆子 花生 针织厂 木楼 铁盆',[['cmbBang-1','那天谁在敲梆子'],['pulRail','缺第三颗钉子的地方']]);
 pinpost(C,'2016-09-11 13:29','二在我袖子里，我正去你那儿。');
 pinpost(E,'2016-09-11 13:40','你梆子上打了几个洞啊？');
 pinpost(C,'2016-09-11 13:52','它躺在窗台上，跟三个钉子挤。敲下去，第一颗碰着第二颗，第三颗没留神，掉下去了。');
 pinpost(A,'2016-09-11 18:14','那第一颗呢？');
 pinpost(C,'2016-09-11 18:36','留在窗台。明天去拿，还得借你的盆。');

 const rail=post('pulRail','radio',C,'2017-06-02 17:43','小楼第一次排演，楼上楼下都说自己按了上',
  '两只竹篮穿在同一条绳上。左边一提，右边一落。第一排的小个子搬了张板凳当指挥，抬起胳膊，下边就有两个小孩打架。',
  '厂门口的小戏','升降机 双吊篮 提篮 滑轮 吊筐 空碗 提绳 竹篮 木楼',[['shtHook-1','放长一点，小的才够得着'],['pulTwine','两只篮子借来的时候'],['pulPin','第三颗钉子原来飞了'],['pulHall','来管黄篮子']]);
 rail(B,'2017-06-02 18:03','哪个小个子？要是我们家那个，他一抬手是要你们闭嘴。');
 rail(A,'2017-06-02 18:15','一边刷点黄油漆，一边刷点蓝的。叫他只管黄的。');
 rail(C,'2017-06-03 10:01','照办。刚才我说黄的往上，小孩说你自己怎么还坐在下面。');
 rail(B,'2017-06-03 10:13','你把那件黄背心换了。');
 rail(C,'2017-06-04 10:58','今天换了。背心搭在楼口的绳上，这回大家齐心，一起把它拽上去了。');

 const hole=post('pulHole','press',A,'2020-08-19 07:12','谁给网兜补了一只耳朵',
  '饭盒把网兜烫穿的时候，汤是往我围裙上跑的。从那天起，热的全走楼梯。昨天收回四只空碗，兜底倒摸出一只尖耳朵。',
  '北门生活版','网兜 空碗 热的走楼梯 饭盒 灶间 针织厂 送饭 饭篮',[['winTap-2','电台里还得说清楚一遍'],['pulRail','有人拿这事排戏'],['pulHall','帮我送回四只碗']]);
 hole(D,'2020-08-19 08:29','摸摸还有没有一只。头一次替人补网兜，想打成一只猫，刚打完耳朵，车来了。');
 hole(A,'2020-08-19 08:41','找到了。那只缠在调羹上。');
 hole(D,'2020-08-19 09:02','要把耳朵拉开才能拿，别拽绳头。我今晚去教你。');
 hole(C,'2020-08-19 11:26','我们明晚借网兜演一遍，你们谁来演汤？');
 hole(A,'2020-08-19 12:08','我！这个我记得最牢。');

 const song=post('pulSong','radio',E,'2021-08-19 13:16','征集一串裹好布的声音',
  '录到半夜，听见楼上先是钥匙碰勺子，勺子碰勺子，后来就剩钥匙碰门板。我把最后两声剪下来，想请楼上的听一听，中间是在忙什么？',
  '往来留声','纳凉夜 开饭 厨房 钥匙 调羹 蓝布 铃 录音',[['winKey-5','原来蓝布在这里'],['pulHole','勺柄上还绕过一只耳朵'],['pulArm','传到树下那把勺子']]);
 song(D,'2021-08-19 13:51','裹勺子。怕闹醒师傅。');
 song(C,'2021-08-19 14:12','师傅说他听惯了，叮当两下，正好翻个身。昨晚一声也没听见，他睁着眼等到你睡着。');
 song(D,'2021-08-19 14:48','怎么不敲墙告诉我呢？');
 song(A,'2021-08-19 16:05','他怕吵着你。');
 song(E,'2021-08-20 08:13','我找着一小段，裹到一半的时候掉了一只，弹了两下。师傅说这两下管用。');

 const arm=post('pulArm','dv',F,'2022-08-19 12:44','往下挪一个台阶，多看见一只手',
  '前一卷拍着网兜解开的地方。今天放后面这卷，底下的人先接住那把勺子，顺手给绳子打了个蝴蝶结。绿树叶底下一双小手也在打。',
  '收工后','小楼 手势 录像 网兜 调羹 楼梯 饭盒',[['winWave-3','松绳的那一回'],['pulSong','布裹着的那把勺'],['pulTable','最后那桌']]);
 arm(D,'2022-08-19 13:10','哎，原来会解的在楼下。怪不得我教了一晚上，第二天送回来又是死结。');
 arm(A,'2022-08-19 13:44','我老实说，那个结是我打的。看你忙得没空坐下，想多留你一会儿。');
 arm(D,'2022-08-19 14:21','那碗面也算你的了？');
 arm(A,'2022-08-19 14:38','第一桌压好的，一直给你盖着。');
 arm(D,'2022-08-19 14:45','你可以直说。');
 arm(A,'2022-08-19 14:58','明年还来？');
 arm(D,'2022-08-19 15:02','来。');

 const last=post('pulTable','pic',D,'2023-08-16 17:27','这次我先把碗摆下',
  '年年摆桌子，摆到最后，总多出一双筷子。开头以为是送错的，后来才明白。今天自己给自己留了个座，在树下，挨着帮我打结的人。',
  '桥湾操场','桌子 什锦炒饭 座位 木梆 饭碗 竹篮 小馄饨',[['pulArm','我答应过要来'],['pulHall','先把空碗提上去']]);
 last(C,'2023-08-16 18:05','那明天谁管绳？孩子们排到第三场，还差一个手。');
 last(B,'2023-08-16 18:14','指挥回来了。比我还高半个头，跟我讲舞台左边那个绳，要打个活结。');
 last(A,'2023-08-16 19:13','我带了个空坛子。吃完谁的汤还有，拿去装。');
 last(D,'2023-08-16 19:20','坐好了。你看着桌子，我去端。');

 const hall=post('pulHall','room',C,'2023-08-17 16:40','热的走楼梯',
  '小戏台开张。黄篮收碗，蓝篮接勺。你管黄的，蓝的会跟着反向升降。收齐后，黄篮送到灶，蓝篮送到桌。',
  '厂庆前一天','双吊篮 吊蓝 吊篮 木楼 搬运 空碗 饭盒 滑轮 升降机 传菜 提篮 勺子 双篮 针织厂 收碗 番外 加赛',[['pulHole','网兜上的一双耳朵'],['pulTable','谁留了个座'],['winBell-4','那四只碗是谁收的']]);
 hall(A,'2023-08-17 16:53','今年不教孩子演泼汤啦？我还带了围裙。');
 hall(C,'2023-08-17 16:58','演。多了三场。');
 hall(F,'2023-08-17 17:12','绳子往上提到头，黄的停在灶前，蓝的正好挨着楼下那桌。');
 hall(B,'2023-08-17 17:47','当心别去撞晾出来的大花被，昨天我晒上去，今早还没干。');
 hall(D,'2023-08-17 18:08','今天的都是小碗，坐下的都能添一回。');


 const destinations=['winTap-2','brfDoor-7','cmbBang-1','winWave-3'];
 const letters=[
  [A,1,'今天没溅在围裙上','你收第一只碗的时候，我把围裙往下一摘。十来双眼睛等着看我演泼汤呢。幸好刚下来的那只蓝篮，里面还有一把会打滑的勺子。'],
  [B,2,'两个圈这回都用上了','早饭摊的阿叔来了。我在上面指，他在下面比，两个比划的人总算看懂了。孩子在后头说，原来我小时候就是你俩教坏的。'],
  [C,3,'第三颗钉子也在场','轮子停住的时候，往上面瞧。钉子上那个三让我刷上一层漆，想了想，又揭开了。以后真磕进谁的盆里，我们也好认。'],
  [D,3,'蝴蝶结松开了','我的碗底压着一截绳头。拽了一下，对面那位就把碗挪开，看看自己的碗底。我们俩谁也没舍得再拉。等我吃完这碗，他居然还在等我先松手。']
 ];
 const W=()=>window.QCWorld,H=()=>W().rig,G=()=>W().dumbwaiter,M=()=>W().canteen;
 const names=['试绳','换手','四只碗','窄巷','同窗','再添一勺'];
 const read=()=>S.tasks.pul||H().blank();
 const stage=d=>H().levels[d.j],state=d=>H().run(stage(d),d.path),won=d=>H().complete(stage(d),state(d));
 const taps=d=>d.path.length+d.base;
 const unlocked=d=>d.got===6?4:Math.min(3,d.got);
 const low=()=>S.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches;
 letters.forEach(([author,n,title],i)=>Q.echoPlace(author,t=>t.pul?.got>=n,destinations[i],title));
 Q.goodPulley=d=>H().validate(d);
 Q.pulleyPrint=()=>S.guest||!read().got?null:M().print(read());
 function save(d){
  if(S.guest)return;
  Q.saveAtStreet('pul',d);
  if(W().live?.())W().refreshTown()
 }
 const Bn=(k,label,n='',cl='',a='')=>b('pul'+k,label,n,cl,a);
 const caption=(d)=>['第一桌','第二桌','第三桌','加演一','加演二','加演三'][d.j]+' · '+names[d.j];
 const photo=(label)=>`<canvas width="480" height="270" role="img" aria-label="${esc(label)}"></canvas>`;
 const arrows=['↑','↓','←','→'],verbs=['黄升蓝降','黄降蓝升','一起左移','一起右移'];
 const guides=['提黄篮，蓝篮跟着往下降。','放低黄篮，蓝篮往上升。','两只篮子一起往左。','两只篮子一起往右。'];
 const startHelp=['按 ↑ 接碗。黄篮升，蓝篮降。','黄篮收碗，蓝篮接勺。绕开红被子。','这回有四只碗，先试试两边一起接。'];
 function choices(d){
  const max=Math.min(5,d.got);
  return `<div class="pul-row pul-slots">${names.slice(0,max+1).map((name,j)=>{
   const gold=d.best[j]===H().levels[j].min;
   const top=gold?'★ ':d.best[j]?'✓ ':'';
   return Bn('Round',top+(j+1),j,j===d.j?'pul-mark':'','aria-label="重新玩 '+name+(gold?'，已达最少步数':'')+'"')
  }).join('')}</div>`
 }
 function dishes(d){
  return `<div class="pul-row pul-dishes">${M().titles.slice(0,unlocked(d)).map((name,i)=>
    Bn('Menu',name,i,i===d.dish?'pul-mark':'','aria-pressed="'+(i===d.dish)+'"')).join('')}</div>`
 }
 function mail(d){
  return '<div class="pul-mail">'+letters.map(([who,n],i)=>n<=d.got?a(destinations[i],who):'').join('')+'</div>'
 }
 function view(d){
  if(!won(d)){
   const keys=[2,0,1,3].map(i=>Bn('Step',arrows[i],i,'','aria-label="'+verbs[i]+'"')).join('');
   return `<canvas width="480" height="302" tabindex="0" role="application" aria-label="方向键移动黄篮，蓝篮上下相反。"></canvas>
    <div class="pul-info">
     <div class="pul-title"><b>${caption(d)}</b><span class="pul-total"></span></div>
     <p class="pul-talk" role="status"></p>
     <div class="pul-row pul-keys" role="group" aria-label="移动黄篮">${keys}</div>
     <div class="pul-row">${Bn('Hint','指一步')+Bn('Undo','退一步')+Bn('Reset','重来')}</div>
     ${d.got>=3?Bn('Album','回餐桌'):''}
    </div>`
  }
  const extra=d.j>=3,all=d.got===6;
  const next=d.j===d.got-1?d.got:Math.min(6,d.j+1);
  const advance=next<6?Bn('Round',next<3?'下一桌':next===3?'试试加演':'下一场',next,next<3?'pul-main':''):'';
  const min=stage(d).min,steps=taps(d);
  const count=steps===min?'★ '+steps+' 步，刚好！':steps+' 步 · 最少 '+min+' 步';
  const say=extra?(all?'替你留了一碗桂花小圆子。':'还有 '+(6-d.got)+' 场，演完有夜宵。'):
   ['空碗上去了。热面从楼梯上下来。','楼下多了一双筷子。','放下绳子，你也来坐。'][d.j];
  return photo('纳凉夜的小灶，'+M().titles[d.dish])+`<div class="pul-info">
   <div class="pul-title"><b>${caption(d)} · 开饭</b></div>
   <p class="pul-talk" role="status">${say}</p><span class="pul-time">${count}</span>
   <div class="pul-row">${advance}${Bn('Round','再来',d.j)}${Bn('Album','看餐桌','',d.got>=3?'pul-main':'')}</div>
   ${mail(d)}</div>`
 }
 function album(d){
  return photo('厂庆夜，'+M().titles[d.dish])+`<div class="pul-info">
   <b>你想坐哪桌？</b><p class="pul-talk" role="status">${M().titles[d.dish]}，已经夹进相册。</p>
   ${dishes(d)}
   <div class="pul-time">挑一场重演</div>${choices(d)}
   <div class="pul-row">${Bn('Return','回小楼','','pul-main')}</div>${mail(d)}</div>`
 }
 function block(r){
  if(S.guest)return r.id==='pulHall'?'<p>这架小楼和演出照片留在校对席。</p>':'';
  const d=read();
  if(r.id==='pulHall')return `<section class="pul" aria-label="双吊篮">${view(d)}</section>`;
  const i=destinations.indexOf(r.id);
  if(i<0||d.got<letters[i][1])return '';
  const [who,n,title,text]=letters[i];
  return `<aside class="pul-note" data-table="${n}">${photo(title)}<div><b>${who} · ${title}</b><p>${text}</p>${a('pulHall','去树下吃饭')}</div></aside>`
 }

 let active=null;
 function cancel(v){
  if(v.raf)cancelAnimationFrame(v.raf);
  v.raf=0
 }
 function leave(){
  if(!active)return;
  cancel(active);active.root.onkeydown=null;active=null;Q.audio?.pulleyOff?.()
 }
 function motion(v,ms,draw){
  cancel(v);
  if(low()||document.hidden){draw(1);return}
  const start=performance.now();
  function frame(t){
   v.raf=0;
   if(active!==v||!v.root.isConnected)return;
   const u=low()?1:Math.min(1,Math.max(0,(t-start)/ms));
   draw(u);
   if(u<1)v.raf=requestAnimationFrame(frame)
  }
  frame(start)
 }
 function describe(l,s){
  function coord(p,i){
   const [x,y]=H().cell(l,p,i);
   return (y+1)+'行'+(x+1)+'列'
  }
  const bits=[];
  for(let i of [0,1]){
   const items=[],closed=[];
   [...l.grid].forEach((ch,p)=>{
    if(ch===(i?'X':'#'))closed.push(coord(p,i));
    if((H().bit[ch]&(1<<i))&&!(s.mask&l.loads[p]))items.push(coord(p,i))
   });
   bits.push((i?'蓝篮':'黄篮')+coord(s.p,i)+'。'+(items.length?(i?'勺在':'碗在')+items.join('、')+'。':'')+
    (i?'桌在':'灶在')+coord(l.goal,i)+'。'+(closed.length?'被子在'+closed.join('、')+'。':''))
  }
  return '方向键移黄篮，蓝篮上下相反。'+bits.join('')
 }
 function report(v,d,s,line,tip=null){
  const l=stage(d),[a,b]=H().left(l,s);
  v.root.querySelector('.pul-total').textContent=taps(d)+' 步';
  const undo=v.root.querySelector('[data-act=pulUndo]');
  if(undo===document.activeElement&&!d.path)focusChoice(v.canvas);
  undo.disabled=!d.path;
  if(!line){
   if(!a&&!b)line='收齐了！黄篮送到灶，蓝篮送到桌。';
   else if(!d.path){
    line=startHelp[d.j]||'红被子挡路。先收齐碗和勺。';
    if(d.j===0)tip=0
   }else if(s.p===l.goal)line='还少'+(a?a+' 只碗':'')+(a&&b?'和':'')+(b?b+' 把勺':'')+'，回头找找。';
   else if(!a)line='碗齐了。让蓝篮接上剩下的勺子。';
   else if(!b)line='勺齐了。再找 '+a+' 只碗。';
   else line='黄篮收碗，蓝篮接勺。'
  }
  v.tip=tip;
  v.root.querySelector('.pul-talk').textContent=line;
  v.canvas.setAttribute('aria-label',describe(l,s));
  for(const b of v.root.querySelectorAll('[data-act=pulStep]'))b.classList.toggle('pul-lit',tip===+b.dataset.val)
 }
 function draw(v){
  const d=read();
  if(v.album||won(d))M().supper(v.canvas,d);
  else G().board(v.canvas,d.j,state(d),{tip:v.tip,block:v.block})
 }
 function freeze(){
  if(active){cancel(active);draw(active);Q.audio?.pulleyOff?.()}
 }
 function change(v,k){
  const d=read(),l=stage(d),old=state(d),q=H();
  if(v.album||q.complete(l,old))return;
  cancel(v);v.block=null;
  if(k==='hint'){
   const i=q.dirs.indexOf(q.guide(l,old)[0]);
   report(v,d,old,arrows[i]+' '+guides[i],i);draw(v);return
  }
  let now=null;
  if(k==='back'&&d.path){
   d.path=d.path.slice(0,-1);now=state(d)
  }else if(k==='reset'){
   d.path='';d.base=0;save(d);report(v,d,state(d));draw(v);return
  }else if(q.dirs.includes(k)){
   now=q.play(d,k);
   if(!now){
    const p=v.block=q.adjacent(l,old.p,k);
    const words=p<0?'这边到头了，换个方向。':l.grid[p]==='#'?'黄篮碰到红被子了。':'蓝篮那边有红被子。';
    report(v,d,old,words);Q.audio?.pulley?.('stop');
    motion(v,190,u=>G().board(v.canvas,d.j,old,{block:p,shake:Math.sin(u*4*Math.PI)*(1-u)*5}));
    return
   }
  }
  if(!now)return;
  save(d);
  if(q.complete(l,now)){
   Q.audio?.pulley?.('meal');show(v,true,true);return
  }
  const ok=k!=='back'&&old.mask!==now.mask;
  Q.audio?.pulley?.(k==='back'?'stop':ok?'dish':'turn');
  const both=ok&&q.bit[l.grid[now.p]]===3&&now.mask!==l.mask;
  report(v,d,now,both?'同一扇窗，一手碗，一手勺！':'');
  motion(v,ok?285:175,u=>G().board(v.canvas,d.j,now,{from:old,u,tip:v.tip}))
 }
 function key(v,e){
  if(!v||e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||v.album||won(read()))return;
  const k={ArrowUp:'U',ArrowDown:'D',ArrowLeft:'L',ArrowRight:'R'}[e.key];
  if(!k)return;
  e.preventDefault();e.stopPropagation();
  if(!e.repeat||performance.now()-v.last>155){v.last=performance.now();change(v,k)}
 }
 // 拨动任一只篮子，或点它要去的窗。右边先换算回黄篮的方向。
 function controls(v){
  const el=v.canvas;
  let held;
  Q.dragSurface(el);
  el.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0){held=null;return}
   held={id:e.pointerId,x:e.clientX,y:e.clientY};
   el.setPointerCapture(e.pointerId)
  };
  el.onpointercancel=el.onlostpointercapture=()=>{held=null};
  el.onpointerup=e=>{
   if(!held||held.id!==e.pointerId||active!==v)return;
   const x=held.x,y=held.y;held=null;
   const a=el.getBoundingClientRect(),u=(x-a.left)*480/a.width,side=u>=240?1:0;
   let dx=e.clientX-x,dy=e.clientY-y;
   if(Math.max(Math.abs(dx),Math.abs(dy))<12){
    const d=read(),[bx,by]=G().where(stage(d),state(d).p,side);
    dx=u-bx;dy=(y-a.top)*302/a.height-by;
    if(Math.max(Math.abs(dx),Math.abs(dy))<21)return
   }
   if(side)dy=-dy;
   change(v,Math.abs(dx)>Math.abs(dy)?dx<0?'L':'R':dy<0?'U':'D')
  }
 }
 function show(v,focus,animate=false){
  cancel(v);v.tip=v.block=null;
  const d=read(),meal=won(d)||v.album;
  v.root.innerHTML=v.album?album(d):view(d);
  v.canvas=v.root.querySelector('canvas');
  if(!meal){controls(v);report(v,d,state(d))}
  if(animate)motion(v,3750,u=>M().supper(v.canvas,d,u,u===1));
  else draw(v);
  if(focus)focusChoice(meal?v.root.querySelector('.pul-main, .pul-dishes .pul-mark'):v.canvas)
 }
 function command(v,k,n){
  const d=read();
  if(k==='pulRound'&&Number.isInteger(n)&&n>=0&&n<=Math.min(5,d.got)){
   d.path='';d.base=0;d.j=n;v.album=false;save(d);show(v,true);return
  }
  if(k==='pulMenu'&&v.album&&Number.isInteger(n)&&n>=0&&n<unlocked(d)){
   d.dish=n;save(d);Q.audio?.pulley?.('dish');show(v,true,true);return
  }
  if(k==='pulAlbum'&&d.got||k==='pulReturn'){
   v.album=k==='pulAlbum';show(v,true);return
  }
  const move={pulStep:H().dirs[n],pulUndo:'back',pulReset:'reset',pulHint:'hint'}[k];
  if(move)change(v,move)
 }
 function action(k,val,btn){
  if(!k.startsWith('pul'))return false;
  if(!S.guest&&active?.root.contains(btn)&&(here().id==='pulHall'||W().panel.contains(btn)))command(active,k,+val);
  return true
 }
 function mount(root,focus=false,album=false){
  leave();
  const v=active={root,album,last:0,raf:0};
  root.onkeydown=e=>key(v,e);
  show(v,focus)
 }
 function hydrate(el){
  if(S.guest)return;
  const root=el.querySelector('.pul');
  if(root)mount(root);
  for(const card of el.querySelectorAll('.pul-note')){
   const n=+card.dataset.table;
   M().supper(card.querySelector('canvas'),{...read(),got:n,dish:n-1})
  }
 }
 window.addEventListener('blur',freeze);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)freeze()});
 Q.pulley={read,open(album=false){
  W().playAt('mill','北门针织厂 · 热的走楼梯','rvPulley',block({id:'pulHall'}),'.pul',destinations,
   {close:leave,key(e){key(active,e)}},action,root=>mount(root,true,album&&!!read().got))
 }};
 Q.modules.push({block,action,hydrate,leave})
})();
