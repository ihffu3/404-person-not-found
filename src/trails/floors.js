// 电台的两支听众队。旧论坛一人一楼，按轮放出预先写好的回帖。
(()=>{
 'use strict';
 const A='慢一楼',B='修琴佬',C='电波糖',D='石头汤',E='压脚板',F='鱼尾纹',G='燕尾夹',H='半截天线';
 function page(id,site,title,author,at,text,board,tags,links,extra={}){
  Q.page(id,site,title,author,at,text,{board,tags,links,...extra});
  return (who,when,line,more=[])=>Q.reply(id,who,when,line,more)
 }
 const doors=[
  ['clkColumn-6',B,'flrCall','打错电话的师傅后来带了一张小沙发来','修琴佬给你挪了个座'],
  ['votDust-6',C,'flrLoop','有一份奖品，非得能坐人才行','电波糖把忘记领走的奖品挂上去了']
 ];
 for(const [id,who,to,label,mail] of doors){
  (Q.more[id]??=[]).push([to,label]);
  Q.echoPlace(who,t=>!!t.flr?.claim,id,mail)
 }
 const call=page('flrCall','radio','打错号的那位，明年的价目表还要吗',B,'2007-10-15 09:58',
  '对方说要，拿来折沙发用。我说我那张刚糊墙上。他一声不吭就把电话挂了。昨晚门口搁了件东西，夹在一块玻璃底下，写着「提前来给您占一个」。',
  '隔壁那根外线','笑话 明年 铺面 折沙发 占座',[['clkColumn-6','前两天那把电话'],['flrLate','原来是来占座的'],['flrDesk','你也来抢一回']]);
 call(F,'2007-10-15 10:20','抬玻璃之前先找找下面有没有修表的价目表。今早门口那张只剩四角了。');
 call(A,'2007-10-15 10:38','我撕的是去年那张，四个角贴在您的纸上。现在我贴回去了。');
 call(F,'2007-10-15 10:50','表上还留个窟窿。');
 call(A,'2007-10-15 10:52','中间那一小方给他做了坐垫。您过来坐。');
 call(B,'2007-10-15 11:12','扯开一看，坐垫底下写着换表带三块。');
 call(C,'2007-10-15 13:12','尺寸还可以。你给听众做个新的，我帮你们俩分个先后。',[['flrNight','谁排前头']]);

 const night=page('flrNight','forum','今晚抢沙发，先说好，抢到二楼的坐地上',A,'2007-10-16 18:00',
  '一楼是我。二楼先别忙着喊沙发。照着我家的门牌数，十一楼那位才有座。我跟播音室的师傅试过几遍，排在最前头的人最吃亏。',
  '水区','占座 盖小楼 板凳 楼层 旧站 纸座椅',[['flrCall','沙发从哪儿来'],['flrDesk','进听众队排一回'],['flrLate','看看门牌']]);
 night(H,'2007-10-16 18:01','一听十一个人，楼底下已经有人举着电话过来了。');
 night(F,'2007-10-16 18:03','到你们就报一二三。我要放三位上去，得按几次？');
 night(A,'2007-10-16 18:05','按一次三。按完等对面，手痒先去剥一颗花生。');
 night(C,'2007-10-16 18:09','交代一下，连沙发一共才六厘米。谁叫了辆三轮来搬，劳驾去门口把车钱付了。');
 night(B,'2007-10-16 18:14','我来。正好有东西要回去拿。');
 night(A,'2007-10-16 18:21','再念一次，一楼算我的，后面只留十个座。一桌点完人，另一桌接着点。');
 night(F,'2007-10-16 20:30','刚上去四个，又上去四个。我还在底下剥花生呢。');

 const loop=page('flrLoop','dv','给最小的奖品留个提手，麻烦从后面给我拍一张',C,'2009-03-05 12:30',
  '两年前有位听众抱走一把折出来的纸沙发。春天潮，压扁了，想问能不能再发一把。你们做布罩的时候，能不能拿下脚料给我留半巴掌大，背上带个小圈？',
  '道具借条','绳耳 纸家具 电台奖品 座套 布样',[['votDust-6','昨天借了一只绳耳'],['flrNight','上一把当年怎么送的'],['flrDesk','再上十一楼去认一认']]);
 loop(E,'2009-03-05 12:42','拿什么量，您的手还是我的手？');
 loop(C,'2009-03-05 12:57','喂！一张三寸照大小就差不多。');
 loop(G,'2009-03-05 14:19','有人抱着收音机来排队。你把借条翻过来，背面写清楚给谁坐。');
 loop(H,'2009-03-05 17:11','试过了，一只小闹钟坐上去正正好。');
 loop(E,'2009-03-06 09:00','针脚从布边上走，给右边留个空，免得把人家上发条的地方挡住。');
 loop(C,'2009-03-21 09:11','收音机的三件摆到另一头去。今天开票，那件最大的罩上去试过好多回了。',[['votOld','另一头排了三件']]);

 const reg=page('flrReg','press','昨夜有奖热线没打通，十一号来领一张纸',F,'2007-10-17 09:15',
  '晚报热线把号转来转去，我说十一楼有奖，他叫我在门卫室等电梯。门卫拿报纸糊了一个小信封，刚好盛下那几颗花生米。',
  '报边小字','热线 读者留言 领奖单 门牌号',[['flrNight-7','八个已经上去了'],['flrCall-5','奖品还有里子'],['flrDesk','让对面先去剥花生']]);
 reg(B,'2007-10-17 10:01','你手里那串号让我看一眼，到底谁领的？');
 reg(F,'2007-10-17 10:13','上头印的换表带三块。别叫人家知道是我的纸。');
 reg(C,'2007-10-17 12:28','等下回，谁坐上去谁留个照片。机房把两桌的发言都抄在一张单子上了。');
 reg(A,'2007-10-17 13:16','按一下送出阵势挺大，放出来一个，后面跟着两个。一下子都朝我叫。');
 reg(B,'2007-10-17 13:17','那叫喝彩。');
 reg(A,'2009-03-05 18:23','好，两桌照旧。沙发的衣裳我去领。',[['flrLoop','隔年再领一个']]);

 const desk=page('flrDesk','radio','有奖抢楼 · 十一楼抢沙发',A,'2009-03-07 18:51',
  '你带听众队，和师傅队轮流叫人。每次上 1 到 3 位，谁的人占到 11 楼，谁就抱走小沙发。',
  '听众游戏','抢楼 抢搂 抢楼游戏 有奖抢楼 论坛盖楼 抢沙发 抢板凳 版主抢楼 楼层游戏 水区盖楼 论坛小游戏 轮流报数',[['flrNight','第一回的招贴'],['flrReg','谁去门卫室了'],['flrLoop','送到手上的沙发有多大']]);
 desk(C,'2009-03-07 18:58','我坐听众席，算替我们楼下买早点的大婶来的。');
 desk(F,'2009-03-07 19:10','我这边都是手上有活的，排好了，往里放。');
 desk(D,'2009-03-07 19:28','下船就往这儿跑。头两位一来，后面几位就好办了。');
 desk(G,'2009-03-07 19:46','那边师傅要是只送一个上来，你打算怎么办？');
 desk(D,'2009-03-07 19:51','我在袋子里搁四个汤圆。他夹走一个，剩下的我全包。');
 desk(A,'2023-08-16 21:46','从前发出去得等一会儿。现在用楼下这张旧单子，叫好人，两边的帖子一块儿翻给你看。');

 Q.people[A]={id:'flrLate',ico:'pc',online:'每逢整点晚来一分钟',hobby:'修旧论坛上的层号，用价目表糊一套小家具',sig:'我从一楼上来。',friends:[B,C,F,E],avatars:['2007 十一号的蓝瓷牌','2009 扶手上的绿方格','2023 坐在沙发上的闹钟']};
 Q.doorbell.flrLate=['往上走。','你数了几步？十一？我看看。','你连门口那块青砖也数上了。算，今天算。','flrNight-6','哪一级算第一楼'];
 const late=page('flrLate','home','九个台阶上来，门口的蓝牌子写十一',A,'2007-01-06 09:17',
  '收信先送到下面修表的铺子，再往上走九个台阶，正对着天井那间就是。信上只要写十一号，他们就认得我。',
  '门牌小记','门牌 电台小编 楼层 楼梯',[['flrNight','拿门牌号办的活动'],['flrCall','楼下那通电话'],['flrDesk','十一号等着你']]);
 late(F,'2007-01-06 09:46','十一的信今早一口气收到三封。都要我拆吗？');
 late(A,'2007-01-06 09:49','千万别。给我妈买了个小礼物，让你拆一遍，她一看就知道。');
 late(F,'2007-01-07 10:28','下来。你妈在柜台等着你拆，非说心里有数。');
 late(A,'2009-03-08 20:05','她看上了那只沙发。问到尺寸，摸着小闹钟来回比画好几趟。');
 late(A,'2015-01-08 09:27','换了新门牌。旧的铆钉起出来了，四个小圆眼里还塞着去年的挂历。');
 late(A,'2023-08-16 22:03','上楼以后那只小闹钟还是快一点。催我早下楼，偏偏抢不到第一。');

 const seats=[
  [[C,'我替楼下卖早点的来，点名的时候大点声。'],[D,'刚把汤放下，有人给我留张纸巾吗？'],[G,'听众席的举个手。我数前面，后头你们自己数。'],[H,'手腾不出来，竖根天线替我。'],['海螺耳','要是耳朵也算，一人可就能上来两回。'],['小红针','沙发往我这边挪半寸，我给你量准。'],['弯匙把','六厘米。我的勺子也能上去坐一坐。'],['一角五','票根留好了，到门口换两颗汤圆。']],
  [[F,'站着也行。谁有空就替我把水壶盖上。'],[B,'没空。左手这根线一松，整卷都要弹开。'],[E,'我来剪一截，你先别动。'],['鱼骨梳','前头让一让，我从镜子里瞧不清。'],['扣子眼','纸的够坐几回啊？拿来给我瞧瞧。'],['折角壶','六厘米得是个小屁股。底下还用垫水泥吗？'],['白铜钩','先拿我的钩子挂半天，晾一晾胶。'],['三角凳','把两边再抬高一点，好搁胳膊。']]
 ];
 const prizes=[
  ['先看看',''],
  ['靠窗格子','修琴佬把沙发搁在窗下，一下午来了三只小麻雀，谁都坐不稳。'],
  ['夜班蓝点','电波糖把提手挂上，轻轻一拨，蓝布上的点点跟着摇一圈。'],
  ['小花扶手','慢一楼带回去一只闹钟。现在每逢整点，沙发就跟着在桌面上走两步。']
 ];
 // 楼主占首层。对方会留四的倍数，无必胜招时轮换派人。
 function build(steps){
  const posts=[[2,A,'一楼留给我。十一楼见！']],used=[0,0];
  function send(team,n){
   for(let i=0;i<n;i++)posts.push([team,...seats[team][used[team]++]])
  }
  for(const [i,n] of steps.entries()){
   if(![1,2,3].includes(n)||n+posts.length>11)return;
   send(0,n);
   const gap=11-posts.length;
   if(gap)send(1,gap%4||1+i%3)
  }
  const gap=11-posts.length,won=!gap&&posts[10][0]===0;
  return {posts,used,gap,won}
 }
 const blank=()=>({steps:[],claim:0});
 Q.goodFloor=s=>{
  if(!s||!Array.isArray(s.steps)||s.steps.length>5||![0,1,2,3].includes(s.claim))return false;
  const queue=build(s.steps);
  return !!queue&&(!s.claim||queue.won)
 };
 const state=()=>!S.guest&&Q.goodFloor(S.tasks.flr)?S.tasks.flr:blank();
 const chalk='#fff6cf',lemon='#ffde59',peach='#f29b70',brick='#964051',ink='#2f2447',rose='#d44c56',roseHi='#ff8367',lake='#23827e',mint='#65cda5',blue='#346399',sky='#69bdd9',wood='#89422d';
 function clock({box,line,dot,pt},x,y){
  line(x-4,y+4,x-6,y+9,ink,2);line(x+3,y+4,x+4,y+9,ink,2);
  for(const d of [-1,1])dot(x+5*d,y-6,4,3,brick);
  dot(x,y,8,8,ink);dot(x,y,7,7,lemon);dot(x,y,6,6,chalk);
  for(let i=0;i<4;i++)pt(x+[5,0,-5,0][i],y+[0,-5,0,5][i],brick);
  line(x,y,x,y-4,ink);line(x,y,x+3,y+2,blue);pt(x,y,rose)
 }
 function couch({box,line,dot,star,pt},x,y,kind){
  const base=[rose,lake,blue,brick][kind],lit=[roseHi,mint,sky,roseHi][kind];
  box(x-13,y+7,4,6,ink);box(x+9,y+7,4,6,ink);
  box(x-13,y-10,26,18,ink);box(x-11,y-12,22,19,ink);
  box(x-12,y-9,24,16,base);box(x-10,y-11,20,15,base);box(x-9,y-10,18,1,lit);
  for(let j=-8;j<=7;j+=4)for(let i=-8;i<=8;i+=4){
   if(kind===1){box(x+i,y+j,4,1,lit);box(x+i,y+j,1,4,lit)}
   else if(kind===2)pt(x+i+(j%8?2:0),y+j,chalk);
   else if(kind===3){if((i-j)%8===0)star(x+i,y+j,lemon,1)}
   else box(x+i,y+j,2,2,brick)
  }
  box(x-12,y+2,24,8,ink);box(x-11,y+3,22,5,base);box(x-10,y+3,20,1,chalk);
  for(const i of [-16,10]){
   box(x+i,y-3,7,13,ink);box(x+i+1,y-2,5,10,base);box(x+i+1,y-2,5,2,lit);pt(x+i+2,y-2,chalk)
  }
 }
 function print(g,kind,show=true){
  const {box,dot,line,pt}=g;
  box(0,0,62,48,chalk);
  for(let i=0;i<48;i+=4){box(0,i,62,1,'#f4d497');box(i,0,1,48,'#ffdfad')}
  box(0,35,62,14,peach);box(0,34,62,1,wood);dot(32,42,24,3,brick);
  line(27,15,27,9,wood,2);line(34,9,34,14,wood,2);line(27,8,34,8,wood,2);
  couch(g,31,28,kind);if(show)clock(g,31,21);
  for(const [x,y] of [[10,14],[51,22],[47,6]])g.star(x,y,brick,2)
 }
 Q.portrait('十一号的蓝瓷牌',({box})=>{
  box(2,4,28,24,ink);box(3,5,26,22,chalk);box(4,6,24,20,blue);
  for(const x of [11,20]){box(x,10,3,12,chalk);box(x-2,11,2,2,chalk);box(x-2,21,7,2,chalk)}
 });
 Q.portrait('扶手上的绿方格',g=>couch(g,16,17,1));
 Q.portrait('坐在沙发上的闹钟',g=>{couch(g,16,18,3);clock(g,16,13)});
 Q.floorPrint=()=>{
  const n=state().claim;if(!n)return;
  const c=document.createElement('canvas'),g=art(c,32,32);couch(g,16,18,n);clock(g,16,13);return c
 };

 const photo=(kind=0,withClock=false)=>`<canvas data-flr="${kind}" data-clock="${+withClock}" role="img" aria-label="${prizes[kind][0]+(withClock?'，坐着小闹钟的纸沙发':'，一张小纸沙发')}"></canvas>`;
 const key=(name,text,i='',extra='')=>`<button type="button" class="flr-key" data-act="flr${name}" data-val="${i}" ${extra}>${text}</button>`;
 const hints=new WeakSet();
 function panel(s){
  const {posts,gap,won,used}=build(s.steps),last=posts[posts.length-1],hint=hints.has(here())&&!s.claim;
  const log=`<div class="flr-thread">
   <div class="flr-heading"><strong>新帖在前</strong><span>${posts.length} / 11 楼</span></div>
   <div class="flr-level" role="img" aria-label="已有 ${posts.length} 层，听众 ${used[0]} 层，师傅 ${used[1]} 层">${Array.from({length:11},(_,i)=>`<span data-team="${posts[i]?.[0]??3}">${i+1}</span>`).join('')}</div>
   <ol reversed class="flr-log" tabindex="0" aria-label="完整帖子，新帖在前">${posts.slice().reverse().map(([team,name,text],i)=>`<li data-team="${team}"><b>${posts.length-i} 楼　${name}</b> <small>${['听众','师傅','楼主'][team]}</small><div>${text}</div></li>`).join('')}</ol>
  </div>`;
  let side;
  if(won){
   const gift=s.claim?`<div class="flr-gift">${doors.map(([id,name])=>a(id,name+'的回话')).join('')}</div>`:'';
   side=`<div class="flr-prize">${photo(s.claim,!!s.claim)}
    <b>${last[1]}帮听众队抢到了！</b>
    <p role="status">${s.claim?prizes[s.claim][1]:'给小沙发挑一块布，寄个样子回去。'}</p>
    <div class="flr-row">${[1,2,3].map(i=>key('Prize',prizes[i][0],i,'aria-pressed="'+(s.claim===i)+'"')).join('')}</div>${gift}</div>`
  }else{
   const seatsLeft=Math.min(gap,3),next=seats[0].slice(used[0],used[0]+seatsLeft).map(v=>v[0]).join('、');
   const info=gap?`<b>听众队 · 轮到你</b>
    <p role="status">${posts.length>1?'刚才师傅队上了 '+posts.slice(posts.findLastIndex(p=>p[0]===0)+1).length+' 位。':''}到 11 楼还差 ${gap} 位。</p>
    <div class="flr-row">${[1,2,3].map(n=>key('Play','上 '+n+' 位',n,n>gap?'disabled':'')).join('')}</div>
    <small>排队中　${next}</small>`:
    `<div class="flr-lost" role="status"><b>${last[1]}抢到 11 楼了。</b><p>这回归师傅队。想想怎么让他们只剩四个空位。</p></div>`;
   side=`<div class="flr-queue">${photo(0,!gap)}${info}
    <div class="flr-row">${s.steps.length?key('Undo','退一轮')+key('Clear','重新排'):''}${key('Hint',hint?'收起小抄':'看小抄','','aria-expanded="'+!!hint+'"')}</div>
    ${hint?`<div class="flr-hint">让师傅队接手时，留下八个或四个空位。他们上几位，你就补到四位。最开始有十个空位。</div>`:''}
    </div>`
  }
  return log+side
 }
 function block(r){
  if(r.id==='flrDesk'&&!S.guest)return `<section class="flr" aria-label="有奖抢楼">${panel(state())}</section>`;
  if(['flrCall','flrNight','flrDesk','flrLoop','flrReg'].includes(r.id)){
   return `<figure class="flr-sample">${photo(0,r.id==='flrLoop')}<figcaption>六厘米的小沙发。${r.id==='flrDesk'?'回校对席就能排队。':a('flrDesk','去电台抢十一楼')}</figcaption></figure>`
  }
  const i=doors.findIndex(([id])=>id===r.id);
  if(i<0)return '';
  const {claim}=state();if(!claim)return '';
  const answer=i?'那位打电话来的，今天一早抱着收音机过来了。看见奖品，他把收音机留在这儿，坐了一天。':'专门给你留了个座。上头有只小闹钟，坐不下的时候，两位往中间挤一挤。';
  return `<aside class="flr-return">${photo(claim,true)}<div><strong>${prizes[claim][0]} · 第十一楼</strong><p>${answer}</p>${a('flrDesk','回去翻翻整栋楼')}</div></aside>`
 }
 function hydrate(root){
  for(const c of root.querySelectorAll('canvas[data-flr]'))print(art(c,62,48),+c.dataset.flr,c.dataset.clock==='1');
 }
 function action(k,val,btn){
  if(!k.startsWith('flr'))return false;
  const root=btn.closest('.flr');if(!root||here().id!=='flrDesk'||S.guest)return true;
  const s=state(),result=build(s.steps),i=+val;
  let focus='[data-act='+k+'][data-val="'+val+'"]:enabled';
  if(k==='flrPrize'&&result.won&&[1,2,3].includes(i))s.claim=i;
  else if(result.won)return true;
  else if(k==='flrPlay'&&[1,2,3].includes(i)&&i<=result.gap){
   s.steps.push(i);const next=build(s.steps);
   if(next.won)focus='[data-act=flrPrize]';
   else if(!next.gap)focus='[data-act=flrUndo]'
  }else if(k==='flrUndo'&&s.steps.length)s.steps.pop();
  else if(k==='flrClear'){s.steps=[];hints.delete(here())}
  else if(k==='flrHint')hints.has(here())?hints.delete(here()):hints.add(here());
  else return true;
  S.tasks.flr=s;root.innerHTML=panel(s);hydrate(root);
  focusChoice(root.querySelector(focus)||root.querySelector('[data-act=flrPlay]'));
  if(root.offsetHeight+6<paper.clientHeight)root.scrollIntoView({block:'nearest'});
  persist();return true
 }
 Q.modules.push({block,hydrate,action})
})();
