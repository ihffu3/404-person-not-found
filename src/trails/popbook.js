// 《他记得自己撑伞》。“来”与“回”留在两幅纸景里。蓝页散了，剪报和猫的手翻书仍旧各走各的。
(()=>{
 'use strict';
 const A='推子响',B='雨檐',C='半瓶浆糊',D='小半卷',E='三块五',F='海螺耳';
 function post(id,site,who,date,title,words,board,tags,links){
  Q.page(id,site,title,who,date,words,{board,tags,links});
  return (name,at,text,refs=[])=>Q.reply(id,name,at,text,refs)
 }
 const pin=(id,to,label)=>(Q.more[id]??=[]).push([to,label]);
 pin('pawProof-2','bkpBlue','卷进灯里的蓝纸找着了');
 pin('pawChair-3','bkpBlue','纸人是从什么书上掉的');
 pin('pawChair-6','bkpSeat','那一叠报纸最后垫了几层');
 pin('pawChair-7','bkpAlone','他坚持自己撑过伞');
 pin('pawSlip-5','bkpAlone','伞下面那位怎么不见了');
 pin('skfType-4','bkpPane','另一本书也靠了船窗');
 pin('skfDeck-1','bkpShelf','去长凳上翻蓝皮书');

 const blue=post('bkpBlue','room',C,'2007-06-02 08:06','在弯玻璃里找到一张蓝纸',
  '理发店昨天问的那块。早上去取，正面倒是光的，站到旁边它就靠着红道道转过来了。拿不准是谁画的，刘海一直搭到眼皮上。',
  '捡来的纸片','理发店 转花灯 蓝纸 蓝书皮 理发灯 纸人 刘海 小人书',[['pawProof-2','昨天是谁在找'],['pawChair-3','我说纸人会上楼'],['bkpSeat','他坐着那把椅子'],['bkpBook','把纸人从灯上揭下来']]);
 blue(A,'2007-06-02 08:33','灯还没擦就有人收了我的旧报纸钱。这一页你得给我留张收条。');
 blue(C,'2007-06-02 08:46','带个空本子过来。要剪四处，连着的地方你下手轻点。');
 blue(B,'2007-06-02 10:52','我弟站在穿衣镜前头用手把刘海往下拽。他想看看自己有没有画长。');
 blue(A,'2007-06-02 12:04','后头那一圈卷毛也替我问问，想好了没有。');
 blue(B,'2007-06-02 12:38','吃饭的时候说好了。洗过手又来问，能不能先给我试一边。');
 blue(D,'2007-06-03 18:21','我试过。回家我爸看着我的右耳朵，说我左边那家店手艺好。');
 blue(A,'2007-06-03 19:14','上回你弟拿张秃头画片进来，围布才搭上就跑了。这次坐住了，头一回真让我剪。');

 const seat=post('bkpSeat','press',A,'2012-03-15 08:14','谁家还收旧报？等我拆完椅子上的',
  '店里那叠是照一个小孩的个头攒的。昨天他一坐，镜子里连眉毛都找不着。我抽了上面一摞，看见了八分。再抽一摞，他自己打了声招呼。',
  '旧报去处','理发椅 垫报纸 增高垫 旧报纸 理发店 照镜子 剪头发',[['pawChair-6','昨天想拆掉几层'],['bkpBlue','从前刘海还长一点'],['bkpPrint','拆下来的旧报做什么'],['bkpBook','你来垫高试试']]);
 seat(E,'2012-03-15 08:58','卖我吧。谁来送印件，包上两层，红印油不蹭大衣。');
 seat(C,'2012-03-15 09:41','找一张带家具广告的给我。打算照这架椅子做一把巴掌大的。');
 seat(B,'2012-03-15 10:29','顺手给我照一下最底下那张吧。我弟说自己记得上头一条鱼。');
 seat(A,'2012-03-15 13:04','拿起来一看，粘在坐垫底下了。蓝的，尾巴上一颗星。');
 seat(C,'2012-03-15 13:40','你别撕，我拿张纸印回来，小椅子底下也得有一条。');

 const print=post('bkpPrint','radio',E,'2013-05-29 13:20','小朋友来问纸门面怎么站住',
  '午间节目那本样书还在外头转。借到手请替我看一眼，第二页背后有没有我那把钢尺？书已经走到第三所学校了，我还在拿筷子比划。',
  '动手角','纸雕 折纸 弹出书 立体书 纸房子 机关书 转灯 钢尺',[['bkpSeat','小椅子用的哪张纸'],['bkpAlone','有一页得斜着看'],['bkpShelf','还有一次漂到江中央']]);
 print(C,'2013-05-29 13:43','您这把尺子是打哪儿到哪儿十五公分？');
 print(E,'2013-05-29 13:48','从零到十五。');
 print(C,'2013-05-29 14:06','我这儿有把写着十四的，零那头叫人弯成了个直角。');
 print(A,'2013-05-29 14:20','上次咱俩发愁那根灯柱老往前倒，后来怎么就不倒了？');
 print(E,'2013-05-29 14:31','……让它在里头多站一阵吧。');

 const alone=post('bkpAlone','dv',B,'2017-03-03 20:16','他说第一天是自己撑伞的',
  '我把小时候拍的两张纸景摆给他看。弟弟一口咬定第一次是一个人来的，理发师偏要拉着我说，那天我奶奶也在。你们瞧瞧，伞底下能挤几个人？',
  '北门附近','奶奶 理发店 雨伞 一个人 蓝纸 折页 相片 纸景',[['pawChair-7','昨天他怎么跟我说的'],['pawSlip-5','转到最高处的人'],['bkpPrint','老是站不住的那根柱子'],['bkpPane','有张照片朝错边了'],['bkpBook','还有一面，转给你看']]);
 alone(A,'2017-03-03 20:42','说一句，今天没有拉你。我正拿着剪刀。');
 alone(C,'2017-03-03 21:10','那把伞伞骨上带一根挂线，我剪它的时候把灯绳也卷进去了。');
 alone(F,'2017-03-03 21:46','伞柄从袖子里长出来的吗？');
 alone(B,'2017-03-03 22:03','我弟说他才不会把袖子缝成那样。袖口太松，甩两下橡皮就没了。');
 alone(D,'2017-03-04 06:40','昨天刚学了个招。把相机放在书角，贴着纸往里照。');
 alone(B,'2017-03-04 08:06','照了。拍到半个柜台，一排脚，和奶奶买豆浆用的老饭缸。');

 const pane=post('bkpPane','pic',D,'2022-03-14 16:32','把店门搬上船，车站就跑进了镜子',
  '从船舱左边推到右边，竹帘后头那对纸鞋慢慢错开了。等我去按快门，船转了个弯，对岸的人看见一扇理发店的门从江心开过去。',
  '窗边试片','纸样 立体画 机关书 拍反光 蓝皮书 侧面 玻璃门 芦桥',[['skfType-4','船窗还能当第二面玻璃'],['bkpAlone','最早试拍的那次'],['bkpShelf','这次把书借到哪儿了']]);
 pane(C,'2022-03-14 17:13','我让你带来那本书，你真抱着来啦？');
 pane(D,'2022-03-14 17:51','在报纸里包了两层，门口还有个小孩问，洗个头得多少钱。');
 pane(E,'2022-03-14 20:11','下回帮我带把小钳子。书里有一根直角的钢尺，想把它取出来量量。');
 pane(A,'2022-03-15 08:34','没问题。小钳子放柜台里。拍完照记得把我那几个小药瓶按高低放好。');
 pane(F,'2022-03-15 08:49','高的在后面。每次船一晃就有个闷声，是它远远敲一下门。');

 const shelf=post('bkpShelf','press',F,'2023-08-15 08:43','芦桥这班船的长凳上添了一本',
  '三册书搁右手，薄薄那本放左手。前天有人一路站着，忍到靠岸才说，想知道撑伞的那一页怎么了。今天能帮我问问做书的吗？',
  '摆渡消息','芦桥 立体书 夜渡 拉拉书 水上阅览室 翻翻书 蓝皮书 纸艺',[['skfDeck-1','有几只鸟在对面'],['bkpPane','上船拍照还惹人问价'],['bkpBook','这里就能翻开']]);
 shelf(C,'2023-08-15 09:20','最后一页还空着，给坐船的人自己添。');
 shelf(B,'2023-08-15 10:16','今年轮到我弟去接奶奶了。快下船告诉我一声，他老爱在那儿撑开伞等。');
 shelf(A,'2023-08-15 10:35','今天晴啊。');
 shelf(B,'2023-08-15 10:49','他以前个子矮，怕别人找不着。现在头顶上撑那么大一把伞，我从对岸就看见他了。');

 const book=post('bkpBook','room',C,'2023-08-16 16:07','他记得自己撑伞',
  '摊开那本蓝书。小孩头一次来剪发，够不着镜子。把底下的纸条往右拉一拉，先让他看见自己。',
  '船上的小书桌','立体书 立体输 机关书 翻翻书 拉拉书 蓝书皮 理发椅 立体画 剪影 纸雕 弹出书 转花灯 垫报纸 理发灯 纸片人 芦桥',[['bkpAlone','小孩记得的那一天'],['bkpShelf','谁在对岸等'],['pawProof-2','蓝皮书少了一角']]);
 book(A,'2023-08-16 16:19','你看他，又要剪一样的。我这里可不退。');
 book(D,'2023-08-16 16:51','把纸条拉到最右边看。我靠在窗边看的时候，就露了这么一小块。');
 book(B,'2023-08-16 18:11','奶奶看完往理发店打电话了，劈头一句，你们还留着那年那叠报纸呢？');
 book(A,'2023-08-16 18:40','跟她说，最底下一层得刮，舍不得。');

 const mail=[
  ['pawChair-6',A,'旧报纸','一张都没卖','今天拿同一摞再给他垫一遍。垫好，镜子里只剩领口一道扣子。他把脸凑回去，还跟小时候一样说，就这么剪。'],
  ['pawProof-2',C,'蓝纸人','蓝纸上有人','小家伙画自己，连裤腿蹭到的粉笔灰都点了上去。刚才我拿这张给他瞧，头一句便问我，您怎么没照着我画的剪？'],
  ['pawChair-7',B,'两张相片','我问了两遍','我弟赶着答了两遍「我」。听到我问的是回家，才咧了一下嘴。半天，忽然想起来回去的路上给奶奶拎过一缸豆浆。'],
  ['skfType-4',D,'渡船','对岸有把伞','那一页正好立在船窗边。我把相机举起来，纸上站着两个人，江边也站着两个人。那边先挥的手。']
 ];
 const ports=mail.map(e=>e[0]);
 for(let i=0;i<mail.length;i++)Q.echoPlace(mail[i][1],t=>t.bkp?.done>i,ports[i],mail[i][3]);
 const W=()=>window.QCWorld,L=()=>W().foldBook;
 const blank=()=>({j:0,done:0,lift:0,turn:0,look:0,lean:3,ink:1,first:1,pair:false});
 const read=()=>S.tasks.bkp||blank();
 const int=(n,m)=>Number.isInteger(n)&&n>=0&&n<=m;
 Q.goodBookFold=s=>!!s&&int(s.done,4)&&int(s.j,Math.min(3,s.done))&&
  int(s.lift,6)&&int(s.turn,15)&&int(s.look,6)&&int(s.lean,6)&&int(s.ink,2)&&int(s.first,1)&&
  typeof s.pair==='boolean'&&(!s.pair||s.j===2&&s.done>=2)&&
  (s.done<3?s.first===1||s.done===2:s.first===0)&&
  (s.done>=3||s.ink===1&&s.lean===3)&&(s.done>=2||!s.look)&&(s.done>=1||!s.turn);
 const finish=d=>L().print({...d,j:3,pair:false});
 Q.popBookPrint=()=>S.guest||read().done!==4?null:finish(read());
 function save(d){
  if(S.guest)return;
  Q.saveAtStreet('bkp',d);
  if(W().live?.())W().refreshTown()
 }
 const off=()=>S.quiet||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const key=d=>L().names[d.j];
 const tones=['湖蓝','朱红','松绿'];
 const low=['抽一层','往左转','转回正面','向左偏'];
 const high=['垫一层','往右转','往侧面转','向右偏'];
 const check=['剪刘海','留个影','对照两张','把书留在船上'];
 const row=(...v)=>'<div class="bkp-row">'+v.join('')+'</div>';
 const Bn=(k,label,n='',cls='',attrs='')=>b('bkp'+k,label,n,cls,attrs);
 function line(d){
  if(d.pair)return d.done>=3?'“来”和“回”，两个人各记住了一头。':'照先后排好两张图。';
  const j=d.j,ok=L().ready(d);
  if(j===0)return d.done?'剪好了。记得他现在的刘海吗？':
   ok?'眼睛正对箭头。可以剪了。':d.lift<4?'垫高报纸，让眼睛对上镜里的箭头。':'太高了。抽掉几层看看。';
  if(j===1){
   if(d.done>=2)return '一个小孩，自己撑着小蓝伞。';
   if(ok)return '长刘海，蓝伞。正好在灯中央。';
   if(d.turn===3||d.turn===5)return '看到了！再让他往中间靠一格。';
   return '转动花灯，把长刘海的蓝纸人转到正中。'
  }
  if(j===2)return ok?'花布袖子，圆眼镜。伞是奶奶拿的。':
   d.look?'另一双鞋露出来了。再侧一点。':'伞下只有他？从侧面看看这本书。';
  return d.done>=4?'换他来接奶奶了。你选的伞留在船上。':'翻到今天。替他挑把伞，等奶奶下船。'
 }
 function attribute(d){
  const a=['垫了 '+d.lift+' 层','花灯第 '+(d.turn+1)+' 格','书侧转 '+d.look+' 格',
    tones[d.ink]+'伞，'+(d.lean===3?'居中':d.lean<3?'向左偏 '+(3-d.lean)+' 格':'向右偏 '+(d.lean-3)+' 格')];
  return a[d.j]+'。'+line(d)
 }
 function palette(d){
  return row(...tones.map((s,i)=>Bn('Paint',s,i,'','aria-pressed="'+(i===d.ink)+'"')))
 }
 function stamps(d){
  if(!d.done)return '';
  return '<div class="bkp-mail">'+mail.slice(0,d.done).map(([id,who,label])=>a(id,label)).join('')+'</div>'
 }
 function browse(d){
  if(!d.done)return '';
  return '<div class="bkp-row bkp-pages">'+L().binding.slice(0,d.done+1).map((s,i)=>
   Bn('Go',String(i+1),i,'','aria-label="翻到第 '+(i+1)+' 页，'+s+'" aria-pressed="'+(d.j===i)+'"')).join('')+'</div>'
 }
 const picture=attrs=>'<canvas width="480" height="308" '+attrs+'></canvas>';
 function view(d){
  const j=d.j,done=d.done>j,pair=d.pair;
  let art,controls='',action='',head=L().binding[j];
  if(pair){
   head='两张照片';
   art=picture(done?'role="img" aria-label="来时男孩独自打蓝伞，回去奶奶撑着红伞。"':'tabindex="0" role="button"');
   if(!done)action=row(Bn('Swap','交换位置'),Bn('Check','夹进书里','','bkp-main'));
   controls=Bn('Back','再看门口')
  }else{
   art=picture('tabindex="0" role="slider" aria-label="'+head+'" aria-valuemin="0" aria-valuemax="'+L().limits[j]+'"');
   controls=row(Bn('Move',low[j],-1),Bn('Move',high[j],1));
   if(j===3)controls+=palette(d);
   if(!done||j===2)action=Bn('Check',check[j],'','bkp-main');
   if(done&&j===3)action=Bn('Close','合上再翻')
  }
  if(done&&j<3)action+=Bn('Go',j===2?'翻到今天':'翻一页',j+1,'bkp-main');
  return art+`<div class="bkp-info">
    <div class="bkp-head"><b>${j+1}　${head}</b><span></span></div>
    <p role="status" class="bkp-talk">${line(d)}</p>
    ${controls}<div class="bkp-row bkp-action">${action}</div>${browse(d)}${stamps(d)}
   </div>`
 }
 function block(r){
  if(S.guest)return r.id==='bkpBook'?'<p>这本立体书收在校对席。</p>':'';
  const d=read();
  if(r.id==='bkpBook')return '<section class="bkp" aria-label="立体书">'+view(d)+'</section>';
  const i=ports.indexOf(r.id);
  if(i<0||d.done<=i)return '';
  const [,who,,title,words]=mail[i];
  return `<aside class="bkp-note" data-spread="${i}" data-echo-target>
   ${picture('role="img" aria-label="'+title+'"')}
   <div>${Q.replyMark(r.id)}<b>${who} · ${title}</b><p>${words}</p>${a('bkpBook','回船上翻书')}</div></aside>`
 }
 let active=null;
 function cancel(v){
  if(v.raf)cancelAnimationFrame(v.raf);
  v.raf=0
 }
 function paint(v,d=read(),open=1){
  L().render(v.canvas,d,{open,pair:d.pair})
 }
 function leave(){
  if(active){
   active.root.onkeydown=null;cancel(active);active=null;Q.audio?.bookOff?.()
  }
 }
 function freeze(){
  if(!active)return;
  cancel(active);paint(active);Q.audio?.bookOff?.()
 }
 // 书翻到哪一页以存档为准。翻页中接着动手，直接接管下一页。
 function flip(v,before){
  if(off()){paint(v);return}
  const d=read(),both=before&&!before.pair;
  const from=performance.now(),end=both?925:610,pivot=both ? .42 : 0;
  function go(t){
   v.raf=0;
   if(v!==active||!v.root.isConnected)return;
   const u=off()?1:Math.min(1,Math.max(0,(t-from)/end));
   if(u<pivot)paint(v,before,1-u/pivot);else paint(v,d,(u-pivot)/(1-pivot));
   if(u<1)v.raf=requestAnimationFrame(go)
  }
  go(from)
 }
 function announce(v,s){
  const el=v.root.querySelector('.bkp-talk');
  if(el.textContent!==s)el.textContent=s
 }
 function refresh(v,d){
  const el=v.canvas,l=L();
  const n=d[key(d)],last=l.limits[d.j];
  if(d.pair){
   if(d.done<3)el.setAttribute('aria-label','交换两张相片。现在左侧是'+(d.first?'短刘海的孩子和奶奶，右侧是独自撑伞的长刘海孩子。':'独自撑伞的长刘海孩子，右侧是短刘海的孩子和奶奶。'))
  }else{
   el.setAttribute('aria-valuenow',n);
   el.setAttribute('aria-valuetext',attribute(d));
   v.root.querySelector('.bkp-head span').textContent=[d.lift+' 层',(d.turn+1)+'/16',d.look+'/6',tones[d.ink]][d.j];
   for(let b of v.root.querySelectorAll('[data-act=bkpMove]')){
    const edge=d.j!==1&&(+b.dataset.val<0?n===0:n===last);
    b.setAttribute('aria-disabled',String(edge));
    const sign=+b.dataset.val;
    const guide=d.j===0?Math.sign(4-n):d.j===2?1:0;
    b.classList.toggle('bkp-guide',d.done===d.j&&!l.ready(d)&&guide===sign)
   }
   for(let b of v.root.querySelectorAll('[data-act=bkpPaint]'))b.setAttribute('aria-pressed',String(d.ink===+b.dataset.val))
  }
  v.root.classList.toggle('bkp-ready',d.pair||l.ready(d));
  announce(v,line(d))
 }
 function to(v,n){
  const d=read(),i=key(d),max=L().limits[d.j];
  if(d.pair||!Number.isFinite(n))return;
  n=Math.min(max,Math.max(0,Math.round(n)));
  cancel(v);
  if(d[i]!==n){
   d[i]=n;save(d);Q.audio?.book?.('shift')
  }
  refresh(v,d);paint(v,d)
 }
 function move(v,k){
  const d=read();
  if(d.pair)return;
  const n=d[key(d)]+k;
  to(v,d.j===1?(n+16)%16:n)
 }
 function swap(v){
  const d=read();
  if(d.done!==2||!d.pair)return;
  d.first=1-d.first;save(d);paint(v,d);refresh(v,d);
  announce(v,d.first?'红伞在前，蓝伞在后。':'蓝伞在前，红伞在后。');
  Q.audio?.book?.('turn')
 }
 function bind(v){
  const el=v.canvas;
  let hold=null;
  Q.dragSurface(el);
  const pos=e=>{
   const b=el.getBoundingClientRect();
   return {x:(e.clientX-b.left)*480/b.width,y:(e.clientY-b.top)*308/b.height}
  };
  const slider=(x,max)=>to(v,(x-51)*max/378);
  el.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0){hold=null;return}
   const d=read();
   if(d.pair&&d.done>=3)return;
   el.setPointerCapture(e.pointerId);
   const {x,y}=pos(e);
   hold={x,y,id:e.pointerId,from:d[key(d)],max:L().limits[d.j],tab:y>=252}
  };
  function update(e,end){
   if(v!==active||hold?.id!==e.pointerId)return;
   const d=read(),b=hold,{x,y}=pos(e),dx=x-b.x,dy=y-b.y;
   if(end)hold=null;
   if(d.pair){
    if(end&&(Math.abs(dx)<15||(x>240)!==(b.x>240)))swap(v);
    return
   }
   if(b.tab){slider(x,b.max);return}
   if(Math.abs(dx)>=8||b.moved){
    b.moved=true;to(v,b.from+dx*(d.j===1?1/32:1/45))
   }else if(end&&Math.abs(dy)<12)move(v,x>240?1:-1)
  }
  el.onpointermove=e=>update(e,false);
  el.onpointerup=e=>update(e,true);
  el.onlostpointercapture=el.onpointercancel=()=>{hold=null}
 }
 function show(v,focus=true,turn=false,before=null){
  cancel(v);
  const d=read();
  v.root.innerHTML=view(d);v.canvas=v.root.querySelector('canvas');
  refresh(v,d);bind(v);
  if(turn)flip(v,before);else paint(v,d);
  if(focus){
   const n=v.root.querySelector('.bkp-action .bkp-main');
   focusChoice(d.done>d.j&&n?n:v.canvas)
  }
 }
 function complete(v,d){
  const j=d.j;
  if(d.pair){
   if(d.done!==2)return;
   if(d.first){announce(v,'再看小孩的眉毛。头发是越剪越短的。');return}
  }else{
   if(!L().ready(d)){
    const text=['把眼睛和两边的箭头对齐。','找一把蓝伞，转到两枚箭头之间。','把书往右侧转，看看灯柱后面。'];
    announce(v,text[j]);return
   }
   if(j===2){
    d.pair=true;save(d);Q.audio?.book?.('turn');show(v);return
   }
  }
  if(j!==d.done)return;
  d.done++;save(d);
  Q.audio?.book?.(j===0?'cut':'mark');show(v)
 }
 function turn(v,n){
  const d=read();
  if(!int(n,Math.min(3,d.done)))return;
  const before={...d};
  d.j=n;d.pair=false;save(d);
  Q.audio?.book?.('turn');show(v,true,true,before)
 }
 function keydown(v,e){
  if(!v||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return;
  const el=v.canvas,d=read();
  if(e.target!==el&&!(W().panel?.contains(v.root)&&!v.root.contains(e.target)))return;
  const k=e.key;
  if(k===' '||k==='Enter'){
   e.preventDefault();e.stopPropagation();
   if(!e.repeat){
    if(d.pair)swap(v);
    else if(d.done>d.j&&d.j<3)turn(v,d.j+1);
    else complete(v,d)
   }
   return
  }
  const delta={ArrowRight:1,ArrowLeft:-1,ArrowUp:1,ArrowDown:-1}[k];
  if(!delta&&k!=='Home'&&k!=='End')return;
  e.preventDefault();e.stopPropagation();
  if(d.pair){if(!e.repeat&&delta)swap(v)}
  else if(delta)move(v,delta);
  else to(v,k==='End'?L().limits[d.j]:0)
 }
 function command(v,k,n){
  const d=read();
  if(k==='bkpCheck')complete(v,d);
  if(k==='bkpMove'&&Math.abs(n)===1){move(v,n);return}
  if(k==='bkpGo')turn(v,n);
  if(k==='bkpClose')turn(v,0);
  if(k==='bkpSwap')swap(v);
  if(k==='bkpPaint'&&d.j===3&&int(n,2)){
   d.ink=n;save(d);cancel(v);refresh(v,d);paint(v,d)
  }
  if(k==='bkpBack'&&d.pair){d.pair=false;save(d);show(v)}
 }
 function action(k,val,btn){
  if(!k.startsWith('bkp'))return false;
  if(btn?.getAttribute('aria-disabled')==='true')return true;
  if(!S.guest&&active?.root.contains(btn)&&(here().id==='bkpBook'||W().panel.contains(btn)))command(active,k,+val);
  return true
 }
 function mount(root,focus=false){
  leave();
  const v=active={root,raf:0};
  root.onkeydown=e=>keydown(v,e);
  show(v,focus,!read().pair)
 }
 function hydrate(el){
  if(S.guest)return;
  const root=el.querySelector('.bkp');
  if(root)mount(root);
  for(const card of el.querySelectorAll('.bkp-note')){
   const j=+card.dataset.spread,d={...read(),j,lift:4,turn:4,look:6};
   L().render(card.querySelector('canvas'),d,{pair:j===2,photo:true})
  }
 }
 window.addEventListener('blur',freeze);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)freeze()});
 Q.popupBook={read,open(){
  W().playAt('cabin','芦桥夜渡 · 他记得自己撑伞','rvBookFold',block({id:'bkpBook'}),'.bkp',ports,
   {close:leave,key(e){keydown(active,e)}},action,root=>{Q.audio?.book?.('turn');mount(root,true)})
 }};
 Q.modules.push({block,action,hydrate,leave})
})();
