// 同一条书签，摊开时两人各坐一头。夜校的练习单和长键不受改衣铺影响。
(()=>{
 'use strict';
 const A='卷线卡',B='大铁夹',C='半行字',D='桃红蜡笔',E='木线轴',F='图书角';
 function post(id,site,author,at,title,text,board,tags,links){
  Q.page(id,site,title,author,at,text,{board,tags,links});
  return (who,when,words,refs=[])=>Q.reply(id,who,when,words,{links:refs})
 }
 function pin(id,to,label){(Q.more[id]??=[]).push([to,label])}
 pin('typThread-2','wveSpool','线头别在帽子上的那位又来了');
 pin('typSlip-5','wveThumb','留的那一指头，有人量过');
 pin('typSlip-4','wveLoom','借这一格，织条书签');
 pin('typTongs-6','wveTin','夹子尾巴上缠的什么线');
 pin('pxdLost-7','wveLid','谁在瓶盖上绕了两圈');
 pin('pxdLost-6','wveAsk','两种颜色，这回往哪儿看');
 pin('typThread-1','wvePage','从袖口追到书里');
 pin('typSlip-2','wveRain','后来找的镇纸');

 const spool=post('wveSpool','pic',A,'2007-12-13 11:45','他把我新打的卡也别在了帽檐上',
  '昨天还在背他的姓怎么拼，今天进门，这位客人一低头，额头上印着我打的三个字。把卡拆下来，留个影。',
  '改衣铺·客人点头才照','卷线卡 线卡 帽檐 线头 织带 改袖口',[['typThread-2','给他打的头一张卡'],['wveThumb','从他手里借来的小机器']]);
 spool(E,'2007-12-13 12:10','我看见了，您给人家印了「灯芯绒」。');
 spool(A,'2007-12-13 12:26','他那个姓，末了还是写在背面了。');
 spool(B,'2007-12-13 13:44','今天中午这位师傅吃饭，先把帽子扣桌上，说叫我去认认新字。');
 spool(C,'2007-12-13 18:14','今晚给灯芯绒师傅留个座？');
 spool(A,'2007-12-13 18:35','您就留门边那块地方吧。他说他来教我，带着架子。');

 const thumb=post('wveThumb','radio',B,'2007-12-14 14:32','差一指头',
  '昨晚来了一位老先生，搬了台小木织机。说织一条这么宽的。我一比，刚好。等他一比，怎么少了一指头？',
  '夜校午休','手摇织机 木织机 织带 书签 经线 纬线 借书 手工课',[['typSlip-5','他说要空一格'],['wveSpool','老师傅的帽子'],['wveRain','下雨那天拿去压书了']]);
 thumb(C,'2007-12-14 14:40','他量的是四根手指并拢的宽，您把大拇指也伸直了。');
 thumb(B,'2007-12-14 14:43','我平常夹个花卷，一张手就是这么宽。');
 thumb(A,'2007-12-14 16:22','师傅把少的那一块补给你了，搁在窗台底下。');
 thumb(B,'2007-12-14 16:28','那儿就剩一块木头。');
 thumb(A,'2007-12-14 16:30','踩它。');
 thumb(B,'2007-12-14 20:42','报告！现在明白踏板干什么的了。刚才两脚一起踩，十二根线全跟我敬礼。');

 const rain=post('wveRain','room',F,'2008-06-10 18:11','借出去一本，借书牌却攒了两张',
  '大雨泡涨了夜校的门框，钥匙转不动。书从窗缝里递进去，两张卡从窗缝里递出来。各位商量好，一个人拿去填。',
  '流动书箱','雨夜 借书牌 窗缝 书签 故事接龙 灯芯绒',[['typSlip-2','他原来拿什么压纸'],['wveThumb','去年那台木头架子'],['wvePage','关于这本书，总有人来问']]);
 rain(A,'2008-06-10 18:38','我借头一个钟头。');
 rain(B,'2008-06-10 18:45','我从食堂上来就快关灯了，我借末尾那半个。');
 rain(F,'2008-06-10 18:52','我说怎么回回找你俩都要跑两趟。先填一张，夹个东西做记号吧。');
 rain(A,'2008-06-10 19:08','织了条带子，压纸不好使，夹在里头倒好。');
 rain(B,'2008-06-10 22:43','夹好了。看见箭头了，挺好找。窗缝里又给您递了张纸，别让它淋湿。');
 rain(F,'2008-06-11 07:56','……两张续借单。');

 const page=post('wvePage','press',C,'2010-12-05 16:16','哪位读者能告诉我小裁缝最后上没上船',
  '给晚报抄夜校的旧书目。只记得小裁缝背着一匹布上码头，一页到头。后半截得问以前右边座位上那位。',
  '停刊小册找书名','夜校 书签 借书 码头 小裁缝 上船 双人阅读 织带',[['typThread-1','他和线头的旧账'],['wveRain','当时填的两张卡'],['wveTin','柜门缝里的那截线'],['wveAsk','补一条给那本书']]);
 page(B,'2010-12-05 16:40','上了，船小，布得单买一张票。');
 page(A,'2010-12-05 17:12','讲胡话。船上都快坐满了，小裁缝站在岸上，把帆缝完才走。');
 page(B,'2010-12-05 17:45','我读的那一页他已经坐船上了啊。黄箭头指的那页，我记得准。');
 page(A,'2010-12-05 18:07','蓝箭头。左页。我都快把那一页翻掉了。');
 page(C,'2010-12-05 21:24','好，我在这行旁边留两个空，书名一个，箭头一个。');

 const tin=post('wveTin','dv',B,'2014-04-08 15:14','请把这一小段倒过来放',
  '同学给我转了夜校关灯前的录像。门缝里伸出一只夹子，尾巴上绕着黄线。往前一点儿，有个穿蓝袖套的正拆人家的东西。',
  '转带留言','铁夹 黄线 倒放 旧录像 夜校 带子',[['wvePage','两个人指的哪一页'],['typTongs-6','后来她问起这对夹子'],['wveLid','还有人留着同一卷线']]);
 tin(C,'2014-04-08 16:40','倒完了。您要不要看正常顺序的？');
 tin(B,'2014-04-08 17:12','手怎么一直在转，头还跟着一圈一圈歪？');
 tin(A,'2014-04-08 17:31','那是我。从你夹子上解下来四圈，织完还差两圈。');
 tin(B,'2014-04-08 17:45','夹子在我手里。我那会儿在干什么？');
 tin(A,'2014-04-08 17:50','低头，跟着歪。');
 tin(C,'2014-04-08 17:54','我不放了。放一回我也跟着歪一回。');

 const lid=post('wveLid','pic',D,'2019-06-15 17:39','瓶盖背后压着一只黄耳朵',
  '刚才找我妈围裙，在罐子里挑到半截蓝白线。往下翻还有个瓶盖，齿缝里夹着一点黄。谁闲着没事给瓶盖安了耳朵？',
  '取衣记','围裙 啤酒瓶盖 织带 双色 书签 衣领 织唛',[['pxdLost-7','围裙找着啦'],['wveTin','同一只夹子上拆下来的'],['wveAsk','四年后去找当事人']]);
 lid(E,'2019-06-15 17:56','一头拴起来好找。那半截蓝白的归你，这个别拿，改衣铺的。');
 lid(D,'2019-06-15 18:03','我把它搁回去了。楼上姐姐说拿这个能织条带子，像楼梯口的指路牌。');
 lid(A,'2019-06-15 18:22','哈哈。当年怕老师傅走错门，按他路上见的蓝箭头织的。');
 lid(D,'2019-06-15 18:40','你等下。刚才给我指路那位叔叔把本书往外一捅，我看见的明明黄的。');

 const ask=post('wveAsk','press',A,'2023-08-16 13:12','补登一条书签，问问朝哪边',
  '给夜校的《窗缝小报》装订合刊，才知道大伙儿都以为我织过两条书签。我找了一天，就找着一条剪穗子的收条。到底还要不要给右边那位补一条？',
  '改衣铺来信','手织书签 双面书签 织书签 蓝箭头 黄箭头 木织机 织带 织布机 手工 编织 夜校 织锦',[['wveLoom','踏两下，过一梭'],['wveLid','她从罐子里捡到什么'],['pxdLost-6','上回看错的是哪条带子'],['wvePage','那本书的两种结尾'],['typSlip-5','他非要留出的一指头']]);
 ask(B,'2023-08-16 13:33','补一条。现在还缺一个人。');
 ask(A,'2023-08-16 13:58','要不问问老师，当年还有谁和我们一起看的？');
 ask(C,'2023-08-16 14:24','我去扒一扒书箱底。');
 ask(F,'2023-08-16 14:36','外头还包着层旧报纸，上头写了个很大的「还」，别扔！');
 ask(B,'2023-08-16 16:19','老师手上那本一翻就散。让他慢慢来。');

 const loom=post('wveLoom','room',A,'2023-08-17 12:52','借你一架小木织机',
  '踩踏板提起蓝线，对上花样，送一梭。织好留在书里，读到哪儿就夹在哪儿。',
  '改衣铺·窗前','织带 织书签 双面书签 木织机 小织机 织布机 织布 织布游戏 编织 缝纫 踏板 梭子 经纬线 手作 手工 织布几 織布機',[['wveAsk','这条书签算谁的'],['wveThumb','谁借了头一台'],['wvePage','那人最后坐上船了吗'],['typSlip-4','那张往右挪过的单子']]);
 loom(E,'2023-08-17 13:06','梭子里有个小铜钱，有人往咱这儿投币。');
 loom(A,'2023-08-17 13:16','线轴短了，垫在里面正合适。');
 loom(D,'2023-08-17 14:25','我头一梭跑得太远，在袖子里。');
 loom(B,'2023-08-17 14:49','桌腿边有个接梭子的旧饭盒。搁到另一头去。');
 loom(D,'2023-08-17 14:56','多谢，接到了。这响声……食堂开了？');

 const events=[
  ['typSlip-5',1,A,'量到一指宽','你们俩把手都摊开了，我悄悄把老师那根粉笔拿来，比着画了道线。昨晚上去还在。人家刷了两回墙，哪想到我画在桌子底下。'],
  ['pxdLost-7',2,D,'另一只耳朵','给蓝的也安了个黄耳朵。现在两个瓶盖挨在罐子底下，我把它俩拴一块，取线时提溜一只，另一只在底下跟着转。'],
  ['wvePage',4,F,'《裁缝过江》','书找到了。左页上是裙子，右页上是花卷，认出来了吧？这期请全班接故事，两个结尾挨在一起。你们各把自己的那一页翻毛了。'],
  ['wveAsk-1',4,B,'缺的那个人','我说还缺一个，就是坐在织机前头的你。你给我们织了书签，自己看完了拿什么夹？合刊后面还留了两页，给你。']
 ];
 const ports=events.map(x=>x[0]);
 for(const [id,n,who,label] of events)Q.echoPlace(who,t=>t.wve?.level>=n,id,label);
 const plans=[
  {name:'起头 · 细格',count:2,picks:[1,2,1]},
  {name:'书腰 · 斜纹',count:4,picks:[3,6,12,9]},
  {name:'指路 · 山形',count:6,picks:[24,12,6,3,6,12,24]},
  {name:'自己的花样',count:6,picks:[]}
 ];
 const palettes=['湖蓝和杏黄','桑葚和米白','松针和蜜橘','葡萄和薄荷','朱红和藕白','靛蓝和桃粉'];
 const W=()=>window.QCWorld,G=()=>W().warp;
 const blank=()=>({level:0,table:0,n:0,lift:0,rows:[],design:[],original:false,palette:0,flip:false,clip:false});
 const read=()=>S.tasks.wve||blank(),won=d=>d.level===4;
 const is=(n,cap)=>Number.isInteger(n)&&n>=0&&n<cap;
 const width=t=>plans[t].count;
 const cloth=xs=>Array.isArray(xs)&&xs.length<=12&&xs.every(x=>is(x,63)&&x>0);
 const expand=(t,n)=>{let bits=0;for(let x=0;x<12;x++)if(n&1<<(x%width(t)))bits|=1<<x;return bits};
 const ptn=(t,steps=plans[t].picks.length)=>plans[t].picks.slice(0,steps).map(n=>expand(t,n));
 function ribbon(d){
  if(d.design.length&&!d.original)return d.design.map(n=>expand(3,n));
  return [0,1,2].flatMap(t=>d.level>t?ptn(t):[])
 }
 function sample(d){
  const m=d.table;
  return m===3?d.rows.map(x=>expand(3,x)):ptn(m,d.n)
 }
 function valid(d){
  if(!d||!is(d.level,5)||!is(d.palette,palettes.length)||typeof d.table!=='number'||!is(d.table+1,5)||
    !cloth(d.design)||!cloth(d.rows)||!is(d.n,8)||typeof d.flip!=='boolean'||typeof d.clip!=='boolean')return false;
  if(!won(d)&&(d.flip||d.clip||d.palette||d.design.length))return false;
  if(d.design.length&&d.design.length<3)return false;
  if(typeof d.original!=='boolean'||(d.original&&!d.design.length))return false;
  if(d.table===-1)return d.level>0&&d.lift===0&&d.n===0&&!d.rows.length;
  if(!is(d.lift,1<<width(d.table)))return false;
  if(d.table===3)return won(d)&&d.n===0;
  return !d.rows.length&&d.table===d.level&&d.n<plans[d.table].picks.length
 }
 Q.goodWeaving=valid;
 Q.weavePrint=()=>S.guest||!won(read())?null:G().photo(read());
 function save(d){
  if(S.guest||!valid(d))return;
  Q.saveAtStreet('wve',d);
  if(W().live())W().refreshTown();
  Q.weaveTab?.()
 }
 function enter(d,t){
  d.table=t;d.lift=d.n=0;d.rows=[]
 }
 function ready(d){
  if(d.table<0)return false;
  return d.table===3?d.lift>0&&d.lift<63&&d.rows.length<12:d.lift===plans[d.table].picks[d.n]
 }
 function weave(d){
  if(!ready(d))return;
  if(d.table===3){d.rows.push(d.lift);return}
  if(++d.n===plans[d.table].picks.length){
   d.level=Math.max(d.level,d.table+1);enter(d,-1)
  }
 }
 const side=d=>d.flip?'带布上船':'留下缝帆';
 Q.weaving={plans,palettes,read,ribbon,sample,expand,ptn,won,ready,blank,side};
 Q.weaveTab=()=>{
  const d=read();
  for(const node of [document.querySelector('#memo header'),document.querySelector('#inside .duty-intro')]){
   if(!node)continue;
   let el=node.querySelector('canvas.wve-mark');
   if(S.guest||Q.practicing()||!d.clip||!won(d)){el?.remove();continue}
   if(!el){
    el=document.createElement('canvas');el.className='wve-mark';el.width=58;el.height=106;
    el.setAttribute('role','img');
    if(node.tagName==='HEADER')node.querySelector('#jobDate').before(el);else node.prepend(el)
   }
   const signature=[d.palette,+d.flip,+d.original,...d.design].join('.');
   if(el.dataset.weave===signature)continue;
   el.dataset.weave=signature;
   el.title='自己织的书签 · '+palettes[d.palette]+' · '+side(d);
   el.setAttribute('aria-label',el.title);
   G().tab(el,d)
  }
 };

 const Bn=(k,label,n='',cls='',attrs='')=>b('wve'+k,label,n,cls,attrs);
 const row=(...items)=>'<div class="wve-keys">'+items.join('')+'</div>';
 const pic=alt=>'<canvas width="480" height="270" role="img" aria-label="'+esc(alt)+'"></canvas>';
 const choice=(el,on)=>el.setAttribute('aria-pressed',String(!!on));
 const prompt='<p class="wve-line" role="status"></p>';
 const primary=(k,txt)=>Bn(k,txt,'','wve-main');
 const off=cond=>cond?'disabled':'';
 const steps=d=>d.table===3?d.rows.length:d.n;
 function links(d){
  const list=events.flatMap(([id,n],i)=>d.level>=n?[a(id,['指宽','瓶盖','两个结尾','给你的信'][i])]:[]);
  return list.length?'<div class="wve-links">'+list.join('')+'</div>':''
 }
 function bench(d){
  const own=d.table===3,plan=plans[d.table];
  return `<canvas width="480" height="270" tabindex="0" role="application"
    aria-label="织机。按数字 1 到 ${plan.count} 换踏板，空格送梭。按问号看提示，退格拆一梭。"></canvas>
   <div class="wve-side">
    <div class="wve-head"><b>${plan.name}</b><span></span></div>
    ${prompt}
    <div class="wve-pad" data-pedals="${plan.count}" role="group" aria-label="提线踏板">${Array.from({length:plan.count},(_,i)=>
     Bn('Lift',String(i+1),i,'','aria-label="踏板 '+(i+1)+'" aria-pressed="false"')).join('')}</div>
    ${row(Bn('Send','送梭 →'),Bn('Undo','退一梭'))}
    ${own?row(Bn('Keep','收边保存','','wve-main',off(d.rows.length<3)),Bn('Quit','不换了')):row(Bn('Hint','看提示'))}
    ${own?'':links(d)}
   </div>`
 }
 function album(d){
  const ready=won(d),n=d.level;
  const name=['','起头织好了','接上了斜纹','箭头朝左','双面书签'][n];
  const note=['','卷线卡认出了开头。书腰还差四梭斜纹。','这段带子从书里露出来，两位同学记得的箭头却不一样。','蓝箭头指着「留下缝帆」。大铁夹明明记得小裁缝坐上了船。'][n];
  const actions=n<3?primary('Next',n===1?'织书腰 ›':'织个箭头 ›'):primary('Flip','把书签翻过来');
  return pic(name)+`<div class="wve-side"><div class="wve-head"><b>${name}</b><span>${ready?'':n+' / 3'}</span></div>
   <p class="wve-line" role="status">${ready?'':note}</p>
   ${ready?row(primary('Clip','夹进任务本'),Bn('Flip','翻面'))+
     row(Bn('Color','换线色'),Bn('New','自己织'))+(d.design.length?row(Bn('Style',d.original?'用我的花样':'看原来的箭头')):''):row(actions)}
   ${links(d)}
   </div>`
 }
 function block(r){
  if(S.guest)return r.id==='wveLoom'?'<p>改衣铺在给夜校装订合刊。</p>':'';
  if((r.id==='typThread-2'||r.id==='typSlip')&&here().fromScene==='tailor'&&!W().classic())
   return '<div class="rvGoOut">'+W().returnButton(here(),'','rvPortal')+'</div>';
  const d=read();
  if(r.id==='wveLoom')return '<section class="wve" aria-label="改衣铺的小木织机">'+(d.table===-1?album(d):bench(d))+'</section>';
  const i=ports.indexOf(r.id);
  if(i<0||d.level<events[i][1])return '';
  const [,n,who,title,story]=events[i];
  return `<aside class="wve-note" data-piece="${n}" data-echo-target>${pic(title)}<div>${Q.replyMark(r.id)}<b>${who} · ${title}</b><p>${story}</p>${a('wveLoom','回改衣铺 ↗')}</div></aside>`
 }
 let active=null;
 const say=(v,text)=>{v.line.textContent=text};
 function directions(d){
  const mask=plans[d.table].picks[d.n],drop=[],press=[];
  for(let i=0;i<width(d.table);i++){
   const bit=1<<i;
   if((d.lift^mask)&bit)(mask&bit?press:drop).push(i+1)
  }
  return [drop.length?'松开 '+drop.join('、'):'',press.length?'踩下 '+press.join('、'):''].filter(Boolean).join('，')+'。'
 }
 function guide(d){
  if(ready(d)){
   const start=d.table!==3?'对上了。':d.rows.length>=3?'可以收边了，或继续织。':'';
   return start+(steps(d)%2?'往左拖梭，或点「送梭」。':'往右拖梭，或点「送梭」。')
  }
  if(d.table===3){
   if(d.rows.length===12)return '已经十二梭了。收边换上新书签吧。';
   if(d.lift===63)return '得有线留在梭子底下。松开一块。';
   return d.rows.length>=3?'随时可以收边。':'踩一到五块踏板，织满三梭就能收边。'
  }
  if(d.table===0){
   if(d.n===0)return d.lift?'再踩一次就能松开。'+directions(d):'先踩 1，提起蓝线对准纸样。';
   return d.n===1?'第二梭要换一边。再踩一次就能松开。':'最后一梭，换回第一行的花纹。'
  }
  if(d.table===2&&d.n>3)return '纸样折住了。照着白边那行，倒着织回来。';
  if(d.n===0)return d.table===1?'同时踩两块，竖纹要跟纸样一样。':'先找纸样竖纹下面的两个数字。';
  return d.table===1?'两块一起右移，过了 4 回到 1。':'往左移一格，竖纹对准上排。'
 }
 function draw(v,opt){
  const d=read();
  if(d.table<0)G().piece(v.canvas,d,d.level);
  else G().board(v.canvas,d,{peek:v.peek,hint:v.hint,...opt})
 }
 function update(v,words=''){
  const d=read(),t=d.table;
  if(t<0){
   if(won(d)){
    v.tag.textContent=side(d);
    const clip=v.root.querySelector('[data-act=wveClip]');
    choice(clip,d.clip);clip.textContent=d.clip?'取下书签':'夹进任务本';
    v.canvas.setAttribute('aria-label',palettes[d.palette]+'书签 · '+side(d));
    const mine=d.design.length&&!d.original;
    say(v,words||palettes[d.palette]+'。'+(mine?'我的花样 · '+d.design.length+' 梭。':d.flip?'箭头指向右页。':'箭头指向左页。')+(d.clip?'已夹进任务本。':''))
   }
  }else{
   const n=steps(d),plan=plans[t],ok=ready(d);
   v.tag.textContent=t===3?n+' / 12':(n+1)+' / '+plan.picks.length;
   if(t===0&&!ok&&n===0&&!d.lift)v.hint=0;
   const wanted=plan.picks[d.n],directionsText=Array.from({length:plan.count},(_,i)=>wanted&1<<i?i+1:'').filter(Boolean);
   const target=t===3?'自选提线。':t===2&&n>3&&!v.peek?'倒织第 '+(7-n)+' 梭。':'纸样提起 '+directionsText.join('、')+'。';
   v.canvas.setAttribute('aria-label','织机。'+target+'数字选踏板，空格送梭，退格拆一梭。');
   for(const [i,btn] of v.pad.entries()){
    choice(btn,d.lift&1<<i);
    btn.classList.toggle('wve-hint',v.hint===i)
   }
   v.send.textContent=n%2?'← 送梭':'送梭 →';
   v.send.classList.toggle('wve-ok',ok);
   v.send.disabled=t===3&&n===12;
   v.root.querySelector('[data-act=wveUndo]').disabled=!n;
   if(t===3)v.root.querySelector('[data-act=wveKeep]').disabled=n<3;
   say(v,words||(v.peek&&!ok?directions(d):guide(d)))
  }
  draw(v)
 }
 function settle(v){
  if(!v.frame)return;
  cancelAnimationFrame(v.frame);v.frame=0;
  if(v.beating){v.beating=false;Q.audio?.loom('weft')}
  draw(v)
 }
 function tween(v,ms,paint){
  if(W().still()){paint(1);return}
  const start=performance.now();
  const tick=now=>{
   if(active!==v||!v.canvas.isConnected)return;
   const n=Math.min(1,Math.max(0,(now-start)/ms));
   v.frame=n===1?0:requestAnimationFrame(tick);
   paint(n)
  };
  tick(start)
 }
 function send(v,d,pulled=false){
  if(!ready(d)){
   if(d.table===3){update(v,guide(d));return}
   hint(v,d);return
  }
  const last={...d,rows:d.rows.slice()},right=steps(d)%2===0;
  Q.audio?.loom('swisht');
  weave(d);save(d);
  v.hint=-1;v.peek=false;
  if(d.table===-1)show(v,true);else update(v);
  if(d.table===3&&(d.rows.length===3||d.rows.length===12)){
   const saveButton=v.root.querySelector('[data-act=wveKeep]');
   if(d.rows.length===12)saveButton.focus({preventScroll:true});
   if(d.rows.length===12||document.activeElement===v.send)
    saveButton.scrollIntoView({block:'nearest',inline:'nearest'})
  }
  // 存档先记下完整的一梭。打纬还没落下就换页、按键或收起面板也不会吃掉这一行。
  v.beating=true;
  tween(v,pulled?160:315,n=>{
   if(v.beating&&n>.55){Q.audio?.loom('weft');v.beating=false}
   if(n===1){draw(v);return}
   const q=pulled?1:Math.min(1,n/.62);
   G().board(v.canvas,last,{x:43+394*(right?q:1-q),beat:Math.sin(Math.max(0,n-.55)*Math.PI/.45)})
  })
 }
 function hint(v,d){
  if(ready(d)){update(v);return}
  const delta=d.lift^plans[d.table].picks[d.n];
  v.hint=Math.log2(delta&-delta);v.peek=true;
  update(v,directions(d))
 }
 function turn(v,d){
  const old={...d},first=d.level===3;
  if(first)d.level=4;
  d.flip=!d.flip;
  save(d);Q.audio?.loom('swisht');
  if(first){
   show(v,true);
   say(v,'黄箭头指着上船那页。同一条书签，正反两面各读到一个结尾。')
  }else update(v);
  tween(v,400,n=>{
   G().photo(n<.5?old:d,v.canvas,Math.abs(Math.cos(n*Math.PI)))
  })
 }
 function control(v,key,val){
  if(active!==v||S.guest)return;
  settle(v);v.hold=null;
  const d=read(),t=d.table;
  if(t>=0){
   if(key==='wveSend'){send(v,d);return}
   if(key==='wveHint'&&t<3){hint(v,d);return}
   v.hint=-1;
   if(key==='wveLift'&&is(val,width(t))){
    d.lift^=1<<val;
    if(v.peek&&!ready(d)){
     const diff=d.lift^plans[t].picks[d.n];v.hint=Math.log2(diff&-diff)
    }
    Q.audio?.loom('treadle');save(d);update(v)
   }else if(key==='wveUndo'&&steps(d)){
    v.peek=false;
    d.lift=t===3?d.rows.pop():plans[t].picks[--d.n];
    Q.audio?.loom('swisht');save(d);update(v,'已退一梭，踏板也复原了。')
   }else if(t===3&&(key==='wveQuit'||key==='wveKeep'&&d.rows.length>=3)){
    if(key==='wveKeep'){
     d.design=d.rows.slice();d.original=false;Q.audio?.loom('weft')
    }
    enter(d,-1);save(d);show(v,true)
   }
   return
  }
  if(key==='wveNext'&&d.level<3){
   enter(d,d.level);save(d);show(v,true);return
  }
  if(key==='wveFlip'&&d.level>=3){turn(v,d);return}
  if(!won(d))return;
  if(key==='wveClip'){
   d.clip=!d.clip;save(d);update(v,d.clip?'夹好了。翻开任务本就能看到。':'已取下。书签收在相册里。')
  }else if(key==='wveColor'){
   d.palette=(d.palette+1)%palettes.length;save(d);update(v)
  }else if(key==='wveStyle'&&d.design.length){
   d.original=!d.original;save(d);show(v);
   focusChoice(v.root.querySelector('[data-act=wveStyle]'))
  }else if(key==='wveNew'){
   enter(d,3);save(d);show(v,true)
  }
 }
 function keys(v,e){
  if(!v||e.altKey||e.metaKey||e.ctrlKey||e.defaultPrevented||read().table<0)return;
  if(!v.root.contains(e.target)&&!W().panel.contains(v.root))return;
  const number=/^[1-6]$/.test(e.key)?Number(e.key)-1:-1;
  const act=number>=0?'wveLift':e.key==='Backspace'?'wveUndo':
    e.key==='?'?'wveHint':(e.key===' '||e.key==='Enter')&&e.target===v.canvas?'wveSend':'';
  if(!act)return;
  e.preventDefault();e.stopPropagation();
  if(!e.repeat)control(v,act,number)
 }
 function finger(v){
  const el=v.canvas;
  Q.dragSurface(el);
  function point(e){
   const box=el.getBoundingClientRect();
   return {x:(e.clientX-box.left)*480/box.width,y:(e.clientY-box.top)*270/box.height}
  }
  el.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0){v.hold=null;draw(v);return}
   settle(v);
   const {x,y}=point(e);
   el.setPointerCapture(e.pointerId);
   v.hold={id:e.pointerId,x,y,dir:steps(read())%2?-1:1}
  };
  el.onpointermove=e=>{
   const h=v.hold;
   if(h?.id!==e.pointerId||h.y<57||h.y>179||!ready(read()))return;
   const delta=(point(e).x-h.x)*h.dir;
   if(delta<0){draw(v);return}
   const slide=Math.min(394,delta);
   draw(v,{x:h.dir>0?43+slide:437-slide})
  };
  el.onpointerup=e=>{
   const h=v.hold;
   if(h?.id!==e.pointerId||v!==active)return;
   v.hold=null;
   const pt=point(e),dx=pt.x-h.x,dy=pt.y-h.y,d=read();
   if(Math.hypot(dx,dy)<15){
    draw(v);
    const n=width(d.table),gap=Math.min(404/n,97);
    if(h.y>=199){
     const i=Math.floor((h.x-240)/gap+n/2);
     if(is(i,n))control(v,'wveLift',i)
    }else if(h.y>=78&&h.y<=137&&(h.dir>0?h.x<89:h.x>391))control(v,'wveSend');
    return
   }
   if(h.y>=57&&h.y<=179&&dx*h.dir>=196&&Math.abs(dx)>Math.abs(dy)*1.5){
    send(v,d,true)
   }else update(v,dx*h.dir<-80?'梭子在另一头，顺着箭头拖。':'')
  };
  el.onpointercancel=el.onlostpointercapture=e=>{
   if(v.hold?.id===e.pointerId){v.hold=null;draw(v)}
  }
 }
 function show(v,focus=false){
  const d=read(),finished=d.table<0;
  v.hold=null;v.peek=false;v.hint=-1;
  v.root.innerHTML=finished?album(d):bench(d);
  v.canvas=v.root.querySelector('canvas');
  v.pad=[...v.root.querySelectorAll('[data-act=wveLift]')];
  v.send=v.root.querySelector('[data-act=wveSend]');
  v.tag=v.root.querySelector('.wve-head span');
  v.line=v.root.querySelector('.wve-line');
  if(!finished)finger(v);
  update(v);
  if(focus)focusChoice(finished?v.root.querySelector('button'):v.canvas)
 }
 function leave(){
  if(!active)return;
  if(active.frame)cancelAnimationFrame(active.frame);
  active.root.onkeydown=null;active.hold=null;active=null;
  Q.audio?.loomOff()
 }
 function mount(root,focus=false){
  leave();
  const v=active={root,frame:0};
  root.onkeydown=e=>keys(v,e);
  show(v,focus)
 }
 function action(k,val,btn){
  if(!k.startsWith('wve'))return false;
  if(!S.guest&&active?.root.contains(btn))control(active,k,+val);
  return true
 }
 function hydrate(el){
  if(S.guest)return;
  const root=el.querySelector('.wve');
  if(root)mount(root);
  for(const note of el.querySelectorAll('.wve-note'))G().piece(note.querySelector('canvas'),read(),+note.dataset.piece)
 }
 Q.weaving.open=()=>W().playAt('tailor','改衣铺 · 木织机','rvWeave',block({id:'wveLoom'}),'.wve',ports,
  {close:leave,key(e){keys(active,e)}},action,root=>mount(root,true));
 Q.weaving.flipPage=()=>{
  const d=read();
  if(!won(d)||!W().live()||S.river.scene!=='tailor')return;
  d.flip=!d.flip;save(d);Q.audio?.loom('swisht')
 };
 Q.modules.push({block,action,hydrate,leave})
})();
