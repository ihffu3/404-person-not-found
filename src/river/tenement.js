'use strict';
// 北门外不是五张纸。让玩家自己撞上那扇像真的一样的玻璃门。
(()=>{
 const W=window.QCWorld,{flags:f,button:b,main,slip,row,prop,board,road,walkTo}=W;
 const papers=()=>Q.pawPapers,catLog=()=>papers().read(),leave=()=>b('resume','回院子');
 const peelBtn=(n,title)=>b('peel:'+n,(catLog().take.includes(n)?'✓ ':'')+title,'rvAccept');
 const bind=()=>main('album',catLog().done?'再看手翻书':'接上买冰单');
 W.pack.catBook=['白猫手翻书','一只蹲着的白猫，四张寻猫启事，一截买冰单。翻到最后它就回家。'];
 W.pack.filmStar=['星光片','有许多小孔。贴在灯上，会有一条小鱼落到墙上。'];
 W.handlers.album=()=>W.web('pawSlip',{fromScene:'yard'});
 W.moves.peel=i=>{
  if(!/^[0-5]$/.test(i))return;
  const n=+i,{wanted,spots,get,portrait}=papers();
  get(n);f().trailCat=true;W.hud();persist(false);
  const s=catLog(),step=wanted.indexOf(n);
  const hints=[['seek:glass','理发灯'],['seek:paw','绿信箱'],['seek:resident','补鞋摊的旧纸'],['seek:exit','北门公告板']];
  const missing=wanted.findIndex(v=>!s.take.includes(v));
  W.pop(spots[n][0]+'　·　'+s.take.length+' / 4',
   (step>=0?`<div class="rvFlip">${portrait(step)}</div>`:'')+slip(spots[n][3])+
   row(n===1?peelBtn(0,'从灯下揭纸'):s.take.length===4?bind():leave(),
    ...(n===1?[b('page:pawProof','看旧照片')]:missing!==-1?[b(hints[missing][0],'去找'+hints[missing][1])]:[leave()]))+
   (missing!==-1?row(b('game:paw','看北门全景')):''),'rvLow');
  hydrate(W.panel)
 };
 function notices(){
  const s=catLog();f().trailCat=true;W.hud();persist(false);
  if(s.done){
   W.pop('蚊香卷　·　纸上的猫',slip('贴启事的第二天它就跑回来了。后来有人把画翻成了小电影。你看见院里那只了吗？')+
    row(main('seek:cat','跟着爪印找'),bind(),b('reply:paw','读回信')));return
  }
  W.pop('绿信箱 · 旧启事',slip('「猫早回家了，可还有人来报信。帮我把四张有红爪印的纸揭下来好吗？翻到背面，留着画。」')+
   row(s.take.length===4?bind():peelBtn(2,'揭下绿信箱的纸'),b('game:paw','看北门全景'),W.original('paw')))
 }
 function glass(){
  W.pop('理发店 · 玻璃门',slip('红白蓝的灯在转。灯脚下压着一只耳朵，玻璃上也有个一模一样的影子。')+
   row(peelBtn(1,'摸摸玻璃'),peelBtn(0,'从灯下揭纸'),b('work:hct','坐上理发椅')))
 }
 function resident(){
  const ok=W.earned('paw');
  W.pop('北门口的邻居',slip(ok?'只剩爪印了。它要是再往纸箱里钻，你帮我跟它说一声，那是我女儿的校车。':'以前这儿摆过补鞋摊。那张纸被我收起来了，鞋油变成了球。还有一张在上楼的门口。')+
    row(ok?main('seek:cat','看看它在哪儿'):peelBtn(3,'翻旧纸的背面'),b('look:paw','看当年的讨论'),leave()))
 }
 function steps(){
  W.pop('北门 · 楼梯口',slip('往上是天台，门背后贴着两张寻物启事。一张盖着星星，一张留了爪印。')+
   row(road('roof','上天台',true),peelBtn(5,'看北门的爪印'),b('peel:4','认一认星星')))
 }
 function box(){
  const finished=catLog().done;
  W.pop('纸箱里窸窸窣窣',slip(finished?'冰棍箱盖压出了一个小窝，纸板上还留着几个牙印。':'有一行小脚印，穿过水洼，一直连到绿信箱下面。纸箱底下沾着一小截撕开的买冰单。')+
   row(finished?bind():main('seek:paw','沿着小脚印走'),b('work:mov','帮忙整理搬家箱'),leave()))
 }
 function cat(){
  W.pop('白猫　·　'+['阳台','旧纸箱','自行车座'][f().yardCat],
   slip(f().petCat?'手翻书的边沿多了两个小牙印。再翻一遍，它还是要追。':'白猫朝你慢慢地眨了眨眼，伸爪拨弄你书上的白猫。')+
   row(main('petCat','翻给它看'),leave()))
 }
 W.handlers.petCat=()=>{
  W.pickup('catBook',true);W.remember('petCat');
  W.pop('它蹭了蹭书脊',`<div class="rvFlip">${papers().portrait(4)}</div>`+slip('连耳朵露出来的位置都一模一样。')+row(leave(),bind()),'rvLow');hydrate(W.panel)
 };
 function headHome(r,opt,done){
  if(done.paw){
   if(!opt.restore||![0,1,2].includes(r.flags.yardCat)){
    const old=r.flags.yardCat;
    r.flags.yardCat=Number.isInteger(old)?(old+1+Math.floor(Math.random()*2))%3:Math.floor(Math.random()*3)
   }
   r.flags.got_catBook=true
  }
 }
 const spots=()=>[
   prop('paw','绿信箱 · 寻猫启事',notices,{story:true}),
   prop('glass','门玻璃的影子',glass),prop('box','湿爪印',box),
   prop('resident','问问提篮的邻居',resident,{at:[263,130],to:[263,156]}),
   board('mlk','奶站来信','咦，哪把钥匙系着蓝瓶盖？请替我送一次奶，认认哪一只箱子用得上它。','报纸的图说总算写对了，今天的瓶盖也归你。','蓝瓶盖的奶箱'),
   board('slv','纸壳哨','旧秤能记得上回称过多少斤。你帮我拨一下，怎么多了件压书的熨斗？','包了角的旧书在这儿呢。秤杆摆正了，心里才踏实。','晒被场的旧秤'),
   prop('exit','上楼的门',steps),
   ...(W.earned('paw')?[prop('cat','白猫',cat,{at:W.scenery.yard.cats[f().yardCat],to:[[186,160],[37,223],[195,160]][f().yardCat]})]:[])
 ];
 W.addPlace('yard',{title:'桥湾家属楼',area:6,keys:['paw','mlk','slv'],phase:'morning',date:'北门外　 /　雨过天晴',sound:'door',
  init:headHome,spots,hint:(r,d)=>r.flags.trailCat&&!d.paw?
   (catLog().take.length===4?'四张都在了。问问纸箱里还有什么。':'红爪印　'+catLog().take.length+' / 4'):''
 });
 W.handlers.skyWish=()=>{
  W.remember('skyWish');W.pickup('filmStar',true);
  W.pop('纸星星',slip('你对着星星许了愿。等了半天，楼下传来一声很小的「收到」。')+row(main('resume','收好透光片'),b('seek:shade','去看看白幕')))
 };
 W.addPlace('roof',{title:'水塔下的天台',area:6,keys:['win','sht'],phase:'night',date:'桥湾　 /　夜场',water:.08,
  spots:[
   board('sht','望远镜旁的铁盒','三道光从床单上划过，朝天拍的胶卷却是黑的。照照这张透光片。','西瓜船回来了。灯没灭，你还想在夜空里画什么？','接过透光片'),
   board('win','夜校的点名册','最后一个窗口一直亮着。看清窗帘的样子，每一年都有一点点不同。','老师认出了这盏灯。哪天路过，也进来听听课。','认认这扇窗'),
   prop('sky','看流星',()=>W.pop('七月的流星雨',slip('金星慢慢地向下沉。乘凉的人约好了，过十二点才说出自己的愿望。')+row(main('skyWish','许个愿'),b('page:shtFilm','看朝天拍的胶卷')))),
   prop('rope','晾衣绳',()=>W.examine('掉下来的夹子','夹子上缠了一截细铁丝。要借给放映队挂幕布。',W.road('screen','去露天影院')+W.road('mill','去厂里摇双篮'))),
   prop('shade','风里的白幕',()=>W.examine('幕布上的一条船',f().carry==='filmStar'?'透光片对准灯泡，一条小鱼游到了床单上。':'风吹开半截床单，背后有人用手电筒照着一只铁皮盒。',W.challenge('sht'))),
   prop('neighbor','乘凉的人',()=>W.examine('西瓜摊的小客人','「天上那几个点动起来的时候，我觉得船真开了。你看过那天的北栈吗？」',S.clues.path?main('past','看看江边'):b('page:photo','看一张照片')),{at:[268,128],to:[268,156]}),
   walkTo('yard','下楼')
  ]})
})();
