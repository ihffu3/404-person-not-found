// 旧报的名次仍由南堤纳凉赛核对。二〇二三年的重聚只收纪念物。
(()=>{
 'use strict';
 const A='鞋底朝天',B='跑掉一只',C='小满格',D='倒扣秒表',E='八号橘子',F='灯鞋';
 function post(id,site,name,when,title,words,board,tags,links){
  Q.page(id,site,title,name,when,words,{board,tags,links});
  return (who,date,line,refs=[])=>Q.reply(id,who,date,line,refs)
 }
 function pin(from,to,words){(Q.more[from]??=[]).push([to,words])}
 pin('srfCord-1','rlyWet','那双布鞋，第二天怎么干的');
 pin('srfShoe-4','rlyWet','鞋带短了一截的老毛病');
 pin('raceMeet-2','rlyLine','六个信封，多出来一张纸');
 pin('raceMeet-8','rlyStart','吃完约了再跑一棒');
 pin('raceClock-5','rlyFoot','两只右脚这回都找着了');
 pin('raceClock-6','rlySign','秒表旁边多了个翻牌架');
 pin('ndlPrint-6','rlySoup','接力表上的那道剪刀口');
 pin('rskOrder-7','rlyBox','鞋带回家了，盒子呢');
 pin('reulace-3','rlyTin','后来敲响了哪半边');
 pin('reulace-2','rlyFoot','把那条线量到跑道上');

 const wet=post('rlyWet','radio',B,'2008-08-17 17:04','体育站那条红绸先别收',
  '听友点将那条，打个招呼再收。我有两只湿布鞋在底下，机房的线不让挂了，借了张节目表垫着晒。路过的大个子，弯下腰看看还在不在？',
  '南堤点将台','晒鞋 鞋带 终点线 红绸 纸鞋 雨天 湿布鞋',[['srfCord-1','前一天挂在了哪儿'],['srfShoe-4','三年后还丢鞋带'],['rlySoup','新一张表也留给了接力队']]);
 wet(D,'2008-08-17 17:26','鞋在我怀里。刚收线的时候它俩一起扑过来的。');
 wet(B,'2008-08-17 17:40','一只里头是袜子，另一只没有。还有一只我带回去了。');
 wet(D,'2008-08-17 17:44','我知道。袜子压着一张小纸条，上面写着「还有一只我带回去了」。');
 wet(B,'2008-08-17 17:50','我妈写的。您翻过来看，有没有叮嘱我别忘了什么？');
 wet(D,'2008-08-17 18:07','有，拿鞋。');

 const note=post('rlyLine','press',A,'2011-08-17 15:47','多印了一张，来认一下背面',
  '六个信封加六张补条，邮局那边都出去了。回来一摸，口袋里还有张没盖章的，上面写着一、二、三，翻过来有三排歪歪扭扭的脚板印。谁往里塞的？',
  '送报口','寄报纸 补寄 六封信 纳凉赛 鞋印 脚印 接力表 小纸条',[['raceMeet-2','那天追着车问过'],['pcdSix-6','六封都送到了'],['rlyFoot','他照着纸条画了一回'],['rlyStart','这回想把纸条带去哪儿']]);
 note(E,'2011-08-17 16:11','我按过一个，刚涂完橘子。您闻闻。');
 note(A,'2011-08-17 16:25','我闻了。有股茶叶蛋味。');
 note(C,'2011-08-17 16:51','嘿，那张是我的。给你妈妈留的。');
 note(A,'2011-08-17 17:03','她拿走你写的字啦。她说那个一总也擦不掉。');
 note(C,'2011-08-17 17:30','不是名次，最前面那个一是我。从哪一排上来、把靴子交给谁，她在看台上老没看清。');
 note(A,'2011-08-17 18:12','我这就给她送去。手印你还盖不盖？');
 note(B,'2011-08-17 18:24','让她留一个。咱仨都跑进画里了，她还坐在外头。');

 const soup=post('rlySoup','radio',C,'2012-06-17 15:36','第三碗背后跟着一只靴子',
  '接力表贴在体育站窗口，第一格是面，第二格还是面，第三格的腿画得很长。小同学来读，问最后那一碗要不要自己跑去端。',
  '南门午间','接力表 跑步练习 接力棒 加个蛋 小剪刀 面馆 障碍跑',[['ndlPrint-6','是谁贴上的'],['rlyWet','上一张表垫过鞋'],['rlyBox','给最后一格添点儿东西']]);
 soup(A,'2012-06-17 15:52','还有谁看见我顺手画的小剪刀了？');
 soup(E,'2012-06-17 16:11','在最后一格，刀尖上粘了一小截面条。');
 soup(B,'2012-06-17 16:25','那是我新画的靴子。边上那一小截是鞋带。');
 soup(E,'2012-06-17 16:30','你画的这只我看见了。朝下这条腿跟我妈擀面杖一模一样。');
 soup(C,'2012-06-17 17:08','八号来领自己的碗。你再不来，蛋要滚到人家碗里去了。');

 const box=post('rlyBox','pic',F,'2013-05-06 18:14','多还你一个缺了角的鞋盒',
  '跑了两趟才换回正确的鞋。回来路过体育站，三只纸盒排在跑道边，小孩跨过去一个往回瞧一眼。我看里面都空着，也把手里这只搁下了。',
  '换货回来','鞋盒 跨栏 小跑道 田径场 跳栏 南堤 接力 障碍跑',[['rskOrder-7','这一双盒子哪来的'],['rlySoup','把纸盒排进接力表'],['rlyFoot','谁又把盒子挪了']]);
 box(A,'2013-05-06 18:31','那是我同学的，他拿去摆弯道。你搁的哪头？');
 box(F,'2013-05-06 18:42','顺着他那个弯再往前多放了一只。');
 box(B,'2013-05-06 18:51','怪不得我刚才一个劲绕，老跑不回去。');
 box(F,'2013-05-06 19:02','哈哈，我把直道也给卷进去了。');
 box(A,'2013-05-06 20:00','贴张红纸，好看，压扁了揭下来，能照样子再糊一张。');

 const foot=post('rlyFoot','room',A,'2014-11-23 08:20','照着纸条画接力区，右边又宽了一格',
  '拿一双鞋垫当尺子，量到最后一排，发现画出来的箭头通到卖水的摊上。来个会认左右脚的过来看看。橘子那边先别走。',
  '体育站样张','左右脚 量尺 接力区 交接棒 雨靴 鞋垫 铜哨',[['reulace-2','昨天画的那道线'],['raceClock-5','两只右靴的老账'],['rlyBox','怎么跨过那几个盒子'],['rlyTin','鞋垫底下那张纸'],['rlyLine','一开始照哪张画的']]);
 foot(E,'2014-11-23 08:31','我买好了。一瓶两根吸管？');
 foot(A,'2014-11-23 08:45','我叫你来认鞋垫。');
 foot(E,'2014-11-23 08:48','有一只脚跟上画着橘子，另一只也画着。我认不出来，你问问你妈妈。');
 foot(B,'2014-11-23 10:02','一只上面写了个 1，一只写 7。合起来就是我们的号码。');
 foot(A,'2014-11-23 10:56','问到了。她说照着格子画，量完那条线就带你们去喝汽水。');

 const tin=post('rlyTin','radio',B,'2018-05-06 20:15','饼干盒底下的声音给大家听一听',
  '压在上头的纸今天取走了。敲一下，尾巴后头有一声细的，听着像有人在里头追。重录三回，敲第三下的时候，旁边看热闹的也都跟着抬手。',
  '盒子响','鞋底朝天 饼干盒 铜哨 哨子 交接 回声',[['reulace-3','最早征的那段响'],['rlyFoot','拿来做尺子的鞋垫'],['rlySign','后来抬手有了新用处']]);
 tin(A,'2018-05-06 20:46','你拿空的那一层去敲了？');
 tin(B,'2018-05-06 21:02','盖子，底下我没动。');
 tin(E,'2018-05-06 21:15','那我上次去你家，拿着饼干盒当盘子吃完的那半块算哪个的？');
 tin(A,'2018-05-07 07:18','新买的。那一块怕是比你教的学生还大两岁。');

 const sign=post('rlySign','dv',D,'2023-08-16 14:24','来个人帮我翻一会儿牌子',
  '十二年前跑接力的几个回来借场地，我说借一分钟，谁按得准谁发令。这会儿他们蹲在看台上，一个个都去按自己的手表了。',
  '看台边','体育站 倒扣秒表 重聚 终点 冲线 加油 晚霞',[['raceClock-6','午后比的那一轮'],['rlyTin','听见声音先抬手'],['rlyStart','去起点见他们']]);
 sign(C,'2023-08-16 14:45','我妈说她来。她还带着上回那把遮阳伞。');
 sign(E,'2023-08-16 15:13','能不能把我叫过去看一次慢的？上回我正在穿鞋，轮到我伸手已经有人跑出去了。');
 sign(A,'2023-08-16 15:52','我妈也来。这回她站在交靴的地方。');
 sign(B,'2023-08-16 19:02','你们两家，别忘了把我妈捎上。我跑完给大家拎包。');
 sign(D,'2023-08-16 19:18','三位都说好啦。要了张空白的牌，商量了一个下午，还不许我看。');

 const start=post('rlyStart','room',C,'2023-08-17 10:54','再跑一棒',
  '鞋盒跨过去，彩带下头钻。跑到同伴跟前，把手里的靴子递过去。三个人，还是一人六十米。',
  '南堤体育站','跨栏 跑酷 接力赛 跳栏 障碍跑 街坊接力 田径 田径场 交靴 接棒 重聚赛 雨靴接力 运动会 田经 接力棒 小游戏',[['raceMeet-8','刚才那一桌吃面的人'],['rlySign','谁来翻牌'],['rlyLine','一张空白的小条']]);
 start(A,'2023-08-17 11:16','今早咬着牙又加练了一次。跑到我这儿，三位齐声喊手。');
 start(B,'2023-08-17 11:23','你就真把手递给她们了？');
 start(A,'2023-08-17 11:28','那倒没有，我真把靴子递给她们了。');
 start(E,'2023-08-17 11:32','跑完谁跟我来一场不停的？这回我自己做回旁边那道影子。');

 const events=[
  ['raceClock-5',5,'小满格','两只右脚','我伸出右手，你也伸出了右手。掌心里的雨靴晃了一下。前面一个小孩问认右脚有什么诀窍，我说，你得先认出谁来接你。'],
  ['ndlPrint-6',10,'鞋底朝天','这回真有第四碗','你把靴子递过去，我一扭头，桌上多出来一碗，里头还有一颗蛋。八号跟我说他没点。嘿，筷子都已经搁在他手上啦。'],
  ['raceMeet-2',15,'鞋底朝天','那张纸翻过来了','三位妈妈把牌子一翻——这回都看清啦！她们把三个手印留在牌子背面，叫我带回去，跟从前那张纸放在一块儿。'],
  ['rlyBox-3',15,'跑掉一只','收到合照了','谁刚才抱怨盒子碍事？来看看这张照片。咱仨脚都在地上。摆好姿势，八号突然喊了一声跨，全看他去了。']
 ];
 const ports=events.map(a=>a[0]);
 for(const [id,n,who,title] of events)Q.echoPlace(who,t=>t.rly?.path?.length>=n,id,title);
 const W=()=>window.QCWorld,L=()=>W().relayCourse,G=()=>W().embank;
 const read=()=>S.tasks.rly||L().blank();
 const quiet=()=>S.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches;
 Q.goodRelayRun=d=>L().validate(d);
 Q.relayPrint=()=>S.guest||!L().won(read())?null:G().photo(read());
 function save(d){
  if(S.guest)return;
  Q.saveAtStreet('rly',d);
  if(W().live?.())W().refreshTown()
 }
 const Bn=(k,label,n='',cls='',attrs='')=>b('rly'+k,label,n,cls,attrs);
 const row=(...v)=>'<div class="rly-keys">'+v.join('')+'</div>';
 const pic=txt=>'<canvas width="480" height="270" role="img" aria-label="'+esc(txt)+'"></canvas>';
 const raceTrack=()=>'<canvas width="480" height="270" role="application" tabindex="0" aria-label="雨靴接力，方向键上跨、下钻、向右递靴或冲线。"></canvas>';
 const complete=d=>L().won(d)&&!d.extra&&!d.trial;
 function links(d){
  const list=events.flatMap(([id,n],i)=>d.path.length>=n?[a(id,['第一棒','第二棒','加油牌','合照'][i])]:[]);
  return list.length?'<div class="rly-links">'+list.join('')+'</div>':''
 }
 function guide(i){
  const q=L();
  if(q.goal(i))return '冲过终点的红绸。';
  return {U:'跨过红鞋盒。',D:'低头，从彩带下钻过去。',H:'伸手，把雨靴交给下一棒。',
   F:'跨上去拿'+q.pickup(i,0)+'，钻下去拿'+q.pickup(i,1)+'。'}[q.course[i]]
 }
 const again=()=>quiet()?'':Bn('Race','连续跑');
 function plate(d){
  const q=L();
  return '<div class="rly-cabinet">'+q.pairs.map((names,j)=>{
   const selected=q.lowSide(d.shelf,j);
   const labels=names.map((name,n)=>q.has(d,j,n)?
    Bn('Set',name,2*j+n,'','aria-pressed="'+(selected===n)+'"'):
    Bn('Replay','拿'+name,j,'rly-togo'));
   return row(...labels)
  }).join('')+'</div>'
 }
 function album(d){
  const score=d.best.length?'　·　最高 '+L().score(d.best).total+' 分':'';
  const message=d.bits===63?'六件全啦！每棒挑一件留在合照里。':'再跑一棒，可以换到另一件。';
  return pic('三名队员的合影，妈妈们举起「这回都看清啦」')+
   `<div class="rly-side">
    <b>铜哨队 · 合照${score}</b>
    <p class="rly-line" role="status">${message}</p>
    ${plate(d)}${row(Bn('Legs','挑一棒重跑'),again())}${links(d)}
   </div>`
 }
 function result(d,s){
  const points=L().score(s.times);
  return pic('跑完全程，三个人一起举手')+
   `<div class="rly-side"><b>${s.improved?'新纪录！　':'跑完啦　'}${points.total} 分</b>
   <p class="rly-line" role="status">接上 ${points.ok}/15　·　正好 ${points.gold} 次<br>最长连击 ${points.peak}　·　最好 ${L().score(d.best).total} 分</p>
   ${row(again(),Bn('Home','回合照'))}${links(d)}</div>`
 }
 function legs(d){
  return pic('三个人，三棒任选')+`<div class="rly-side"><b>想重跑哪一棒？</b>
   ${L().names.map((name,i)=>row(Bn('Replay',(i+1)+'　'+name,i))).join('')}
   ${row(Bn('Home','回合照'))}</div>`
 }
 function course(d){
  const race=!!d.trial;
  const keys=['↑ 跨','↓ 钻','→ 递靴'].map((s,i)=>Bn('Hit',s,i));
  const options=race?row(Bn('Toggle','开跑','','rly-main'),Bn('Ghost','上次身影','','','aria-pressed="false"'),Bn('Quit','回合照')):
   d.extra?row(Bn('Quit','回合照')):'';
  return raceTrack()+`<div class="rly-side"><div class="rly-head"><b></b><span></span></div>
   <p class="rly-line" role="status"></p>
   <div class="rly-keys rly-pad">${keys.join('')}</div>
   ${options}${race?'':links(d)}
  </div>`
 }
 function block(r){
  if(S.guest)return r.id==='rlyStart'?'<p>铜哨队在等校对员。</p>':'';
  const d=read();
  if(r.id==='rlyStart')return '<section class="rly" aria-label="南堤雨靴接力">'+(complete(d)?album(d):course(d))+'</section>';
  const i=ports.indexOf(r.id);
  if(i<0||events[i][1]>d.path.length)return '';
  const [,,who,title,words]=events[i];
  return `<aside class="rly-note" data-leg="${i}" data-echo-target>
    ${pic(title)}<div>${Q.replyMark(r.id)}<b>${who} · ${title}</b><p>${words}</p>${a('rlyStart','回南堤体育站 ↗')}</div></aside>`
 }
 let active=null;
 function cancel(v){
  if(v.raf)cancelAnimationFrame(v.raf);
  v.raf=0
 }
 function leave(){
  if(!active)return;
  cancel(active);active.root.onkeydown=null;active=null;Q.audio?.relayOff?.()
 }
 function tape(d){
  const q=L();
  if(d.trial)return d.trial.slice();
  const s=d.extra?d.path.slice(0,d.extra.j*5)+d.extra.s:d.path;
  return Array.from(s,ch=>q.encode(ch,q.ideal))
 }
 function paint(v){
  const d=read();
  if(complete(d)){G().finish(v.canvas,d);return}
  G().draw(v.canvas,{p:v.p,trace:v.trace,word:v.p<v.until?v.word:'',fail:v.fail,
   challenge:!!d.trial,ghost:d.trial&&v.ghost?d.best:null,start:v.start,end:v.end})
 }
 function say(v,msg){
  const el=v.root.querySelector('.rly-line');
  if(el&&el.textContent!==msg)el.textContent=msg
 }
 function title(v,d){
  const q=L(),i=q.index(d),j=q.leg(i),need=q.course[i];
  if(i>=15)return;
  v.pad[2].textContent=q.goal(i)?'→ 冲线':'→ 递靴';
  const race=!!d.trial;
  for(const [k,btn] of v.pad.entries()){
   btn.classList.toggle('rly-on',!race&&q.match(i,q.code[k]));
   btn.disabled=race&&!v.running
  }
  const head=v.root.querySelector('.rly-head');
  head.querySelector('b').textContent=race?'连续跑':need==='F'?'带走哪一件？':q.goal(i)?'最后一步！':need==='H'?'交接区':d.extra?'再跑一棒':i?'跟上队友':'等你发令';
  head.querySelector('span').textContent=race?(i+1)+'/15':(i%5+1)+'/5';
  v.canvas.setAttribute('aria-description',guide(i));
  if(!race){
   say(v,guide(i));return
  }
  const toggle=v.root.querySelector('[data-act=rlyToggle]'),ghost=v.root.querySelector('[data-act=rlyGhost]');
  toggle.hidden=quiet();toggle.textContent=v.running?'暂停':v.p>q.station(i)-278||i?'接着跑':'开跑';
  ghost.hidden=!d.best.length;
  ghost.setAttribute('aria-pressed',String(v.ghost));
  say(v,quiet()?'减动效已开启，计时赛停在这里。':!v.running?'等脚下指针落在绿条里出手。金色正好。':guide(i))
 }
 function pause(v){
  if(!v||!v.running)return;
  v.running=false;cancel(v);title(v,read());paint(v)
 }
 function finish(v){
  cancel(v);
  if(v.settle){const done=v.settle;v.settle=null;done()}
 }
 function freeze(){
  if(!active)return;
  pause(active);finish(active);Q.audio?.relayOff?.()
 }
 function tick(v,ms,frame,done){
  finish(v);v.settle=done;
  if(quiet()||document.hidden){finish(v);return}
  const t=performance.now();
  function render(at){
   v.raf=0;
   if(v!==active||!v.root.isConnected)return;
   const u=Math.min(1,Math.max(0,(at-t)/ms));
   if(u>=1||quiet()){finish(v);return}
   frame(u);
   v.raf=requestAnimationFrame(render)
  }
  render(t)
 }
 function rejoice(v,d){
  Q.audio?.relay?.('finish');
  tick(v,1680,u=>G().finish(v.canvas,d,u*1.9),()=>paint(v))
 }
 function tell(v,line,dist,fail=false){
  v.word=line;v.fail=fail;v.until=v.p+dist
 }
 function cue(hit,i){
  const c=hit.ok?(hit.prize>=0?'prize':hit.ch==='H'?'pass':'foot'):'miss';
  Q.audio?.relay?.(c)
 }
 function nextUp(v,d){
  const q=L(),i=q.index(d);
  v.trace=tape(d);
  v.start=d.extra?d.extra.j*5:0;v.end=d.extra?v.start+5:q.count;
  v.p=q.station(i)-(d.trial?278:q.ideal);
  v.until=0;v.running=false;
  title(v,d);paint(v)
 }
 function guideHit(v,ch){
  // 起跳时这一步已入档，落地前的连按、滑动和方向键都不能抢走下一步。
  if(v.settle)return;
  const q=L(),d=read(),i=q.index(d);
  if(complete(d)||d.trial||i>=q.count)return;
  if(!q.match(i,ch)){
   say(v,'再试一次。'+guide(i));tell(v,guide(i),75,true);
   paint(v);Q.audio?.relay?.('miss');return
  }
  const trace=tape(d),mark=q.encode(ch,q.ideal),hit=q.hit(i,mark);
  trace.push(mark);
  const oldLinks=links(d);
  if(!q.step(d,ch))return;
  save(d);
  const done=complete(d),start=v.p,dist=done?197:q.span;
  const word=hit.prize>=0?'拿到了'+q.pickup(i,hit.prize):q.goal(i)?'过线！':ch==='H'?'交到'+q.names[q.leg(i)+1]+'手上':ch==='U'?'跨过去了':'刚好钻过';
  v.trace=trace;
  if(!done){
   if(oldLinks!==links(d)){
    v.root.querySelector('.rly-links')?.remove();
    v.root.querySelector('.rly-side').insertAdjacentHTML('beforeend',links(d))
   }
  }
  cue(hit,i);
  const key=document.activeElement;
  if(v.pad.includes(key))v.canvas.focus({preventScroll:true});
  for(const button of v.pad)button.disabled=true;
  v.root.setAttribute('aria-busy','true');
  say(v,word);
  v.until=0;
  tick(v,done?930:1110,u=>{
   v.p=start+dist*u;
   const msg=v.p>=q.station(i)&&v.p<q.station(i)+150?word:'';
   G().draw(v.canvas,{p:v.p,trace,word:msg,start:v.start,end:v.end})
  },()=>{
   v.root.removeAttribute('aria-busy');
   if(done)show(v,true,true);
   else{
    nextUp(v,d);
    if(v.pad.includes(key)&&document.activeElement===v.canvas)key.focus({preventScroll:true})
   }
  })
 }
 function running(v,now){
  v.raf=0;
  if(v!==active||!v.running||!v.root.isConnected)return;
  if(quiet()||document.hidden){pause(v);return}
  const d=read(),q=L(),i=q.index(d),spot=q.station(i);
  const elapsed=Math.max(0,Math.min(80,now-v.last));
  v.last=now;v.p+=elapsed*q.speed(i)/1000;
  if(v.p>=spot&&v.trace[i]==null)v.trace[i]=0;
  if(v.p>=spot&&!v.judged){
   v.judged=true;
   const hit=q.hit(i,v.trace[i]);
   tell(v,hit.prize>=0?'捡到'+q.pickup(i,hit.prize):hit.why,114,!hit.ok);
   cue(hit,i)
  }
  if(v.p>=spot+73){
   const result=q.log(d,v.trace[i]);save(d);
   v.judged=false;
   if(result.times){
    v.running=false;v.report=result;show(v,true,true);return
   }
   title(v,d)
  }
  paint(v);v.raf=requestAnimationFrame(t=>running(v,t))
 }
 function toggle(v){
  const d=read();
  if(!d.trial||quiet()||document.hidden)return;
  if(v.running){pause(v);return}
  v.running=true;v.last=performance.now();
  title(v,d);v.raf=requestAnimationFrame(t=>running(v,t))
 }
 function send(v,n){
  const d=read(),q=L(),ch=q.code[n];
  if(!ch||complete(d))return;
  if(!d.trial){guideHit(v,ch);return}
  if(!v.running)return;
  const i=q.index(d),lead=q.station(i)-v.p;
  if(v.trace[i]!=null||lead<0)return;
  if(lead>185){tell(v,'等等，绿条还没到',58,true);return}
  v.trace[i]=q.encode(ch,lead)
 }
 function control(v,k,n){
  const q=L(),d=read();
  if(k==='rlyHit'){send(v,n);return}
  if(k==='rlyToggle'){toggle(v);return}
  if(k==='rlyGhost'&&d.trial){
   v.ghost=!v.ghost;title(v,d);paint(v);return
  }
  if(k==='rlyQuit'&&q.won(d)){
   if(d.trial&&v.running)pause(v);
   d.extra=d.trial=null;save(d);show(v);return
  }
  if(!complete(d))return;
  finish(v);
  const num=m=>Number.isInteger(n)&&n>=0&&n<m;
  if(k==='rlySet'&&num(6)){
   const j=n>>1,h=n&1;
   if(q.has(d,j,h)){
    q.collect(d,j,h);save(d);paint(v);
    for(const b of v.root.querySelectorAll('[data-act=rlySet]')){
     const val=+b.dataset.val;
     b.setAttribute('aria-pressed',String(q.lowSide(d.shelf,val>>1)===(val&1)))
    }
    say(v,q.names[j]+'举起了'+q.pairs[j][h]+'。')
   }
   return
  }
  if(k==='rlyReplay'&&num(3)){
   d.extra={j:n,s:''};save(d);v.legs=false;v.report=null;show(v);return
  }
  if(k==='rlyRace'&&!quiet()){
   d.trial=[];save(d);v.legs=false;v.report=null;show(v);return
  }
  if(k==='rlyLegs'||k==='rlyHome'){v.legs=k==='rlyLegs';v.report=null;show(v)}
 }
 function keys(v,e){
  if(!v||e.altKey||e.metaKey||e.ctrlKey||e.defaultPrevented||complete(read()))return;
  const k=e.key;
  if(e.target!==v.canvas&&!v.root.contains(e.target)&&!W().panel?.contains(v.root))return;
  const n=['ArrowUp','ArrowDown','ArrowRight'].indexOf(k);
  if(n>=0){
   e.preventDefault();e.stopPropagation();
   if(!e.repeat)send(v,n);
   return
  }
  if(k===' '&&e.target===v.canvas&&read().trial){
   e.preventDefault();e.stopPropagation();if(!e.repeat)toggle(v)
  }
 }
 function finger(v){
  const el=v.canvas;
  let held;
  Q.dragSurface(el);
  el.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0){held=null;return}
   held={x:e.clientX,y:e.clientY,id:e.pointerId};el.setPointerCapture(e.pointerId)
  };
  el.onpointerup=e=>{
   if(held?.id!==e.pointerId||v!==active)return;
   const x=e.clientX-held.x,y=e.clientY-held.y;held=null;
   if(Math.max(Math.abs(x),Math.abs(y))<12)return;
   if(Math.abs(y)>Math.abs(x))send(v,y<0?0:1);
   else if(x>0)send(v,2)
  };
  el.onpointercancel=el.onlostpointercapture=()=>{held=null}
 }
 function show(v,focus=true,party=false){
  cancel(v);v.settle=null;v.judged=false;v.running=false;
  v.root.removeAttribute('aria-busy');
  const d=read(),end=complete(d);
  v.root.classList.toggle('rly-end',end);
  v.root.innerHTML=end?(v.legs?legs(d):v.report?result(d,v.report):album(d)):course(d);
  v.canvas=v.root.querySelector('canvas');
  if(end){
   if(party)rejoice(v,d);else paint(v)
  }else{
   v.pad=Array.from(v.root.querySelectorAll('[data-act=rlyHit]'));
   finger(v);nextUp(v,d)
  }
  if(focus)focusChoice(end?v.root.querySelector('button[aria-pressed="true"],button'):v.canvas)
 }
 function mount(root,focus=false){
  leave();
  const v=active={root,raf:0,ghost:true,legs:false};
  root.onkeydown=e=>keys(v,e);
  show(v,focus)
 }
 function action(k,val,btn){
  if(!k.startsWith('rly'))return false;
  if(!S.guest&&active?.root.contains(btn)&&(here().id==='rlyStart'||W().panel.contains(btn)))control(active,k,+val);
  return true
 }
 function hydrate(el){
  if(S.guest)return;
  const root=el.querySelector('.rly');
  if(root)mount(root);
  for(const card of el.querySelectorAll('.rly-note')){
   G().letter(card.querySelector('canvas'),read(),+card.dataset.leg)
  }
 }
 // 网页在挂好跑道后会把焦点交给正文。只在直接进场时接住它，读帖和检索仍留在原位。
 function after(v){
  if(v.id!=='rlyStart'||v.anchor||v.toReply||v.top||v.full||v.lastReply||S.guest||S.hidden||dlg.open)return;
  if(document.activeElement===paper&&active&&paper.contains(active.root)&&!complete(read()))
   active.canvas.focus({preventScroll:true})
 }
 window.addEventListener('blur',freeze);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)freeze()});
 Q.rainRelay={read,open(){
  W().playAt('stadium','南堤体育站 · 再跑一棒','rvRelayRun',block({id:'rlyStart'}),'.rly',ports,
   {close:leave,key(e){keys(active,e)}},action,root=>mount(root,true))
 }};
 Q.modules.push({block,action,hydrate,after,leave})
})();
