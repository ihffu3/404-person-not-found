'use strict';
// 西巷。礼堂散场票和三十九号回条隔了三年，翻到背面才知道该带哪张去补看。
(()=>{
 const W=QCWorld,{prop,board,walkTo,main,button:b,row,road,slip,flags:f}=W;
 const pause=()=>b('resume','再看看');
 const text=(who,msg,...actions)=>W.pop(who,slip(msg)+row(...actions),'rvLow');
 W.pack.halfwing=['半只飞蛾','检票口收走的一半。翅尖像被针扎过。另一半藏在小光圈的纸帽子里。'];
 function vendor(){
  const found=W.has('halfwing');
  W.pop('戴帽子的叔叔',slip(found?'「那年票上有一只蛾。你抬头，它还在那块布上呢。」':'他从垫桌脚的铁盒里找出半张散场票。「你看，连你手里那点光，都漏到我这边来了。」')+
   row(found?main('seek:mth','到幕布前'):main('stub','借半张散场票'),b('work:bth','跟他拍四连张'),road('sunporch',S.tasks.lgn?.done?'去看你挂的三联照':'去隔壁晒相台'),pause()))
 }
 W.handlers.stub=()=>{
  W.pickup('halfwing',true);W.dismiss();W.note('半张票背面有两个小孔。拿到幕布前试试。')
 };
 function shadow(){
  if(W.has('halfwing')&&!f().wings){
   text('银幕前　/　缺一边的影子','银幕上的蛾子只剩左翼。试着把手里的那半边也照到幕上。',main('raiseStub','把票根举到光柱前'),W.challenge('mth','自己排一次影子'));return
  }
  W.tell('mth','小光圈',f().wings?'「两个透光的小点！你是从铁盒里翻到的？」':'「师傅撕下来半张票。翅尖剩一个小口，两个眼儿都还透光。」','你排的那一幕，成了今夜的加映。有人坐在前排举起了手。',b('seek:vendor','去找检票的人'))
 }
 W.handlers.raiseStub=()=>{
  if(!W.has('halfwing'))return;
  f().carry='';W.remember('wings');W.hud();Q.audio?.snip?.();
  W.pop('小光圈　/　合影',slip('纸边的锯齿碰到了一起。灯光穿过翅膀，银幕上闪出四颗星。')+
   row(main('resume','看看银幕'),W.challenge('mth','把另外几幕也排出来'),b('page:mthHat','看那顶帽子')),'rvLow')
 };
 function wings(c,e){
  if(!e.flags.wings)return;
  const {poly,r,path}=W.ink(c),t=e.still?0:e.t;
  const x=175+18*Math.sin(t*.45),y=68+5*Math.cos(t*1.3),w=12+3*Math.sin(t*5);
  for(let d of [-1,1]){
   const dx=n=>x+d*w*n;
   poly('#502d51',x,y,dx(.38),y-6,dx(.83),y-9,dx(1),y-7,dx(.85),y-1,dx(.6),y+1,dx(.72),y+5,dx(.54),y+8,x,y+4);
   poly('#ed9975',dx(.22),y,dx(.8),y-7,dx(.7),y-2,dx(.44),y);
   for(const i of [-4,2])r(dx(i<0?.58:.4)-1,y+i,2,2,'#fff792');
   path('#352643',x,y-3,x+2*d,y-6,x+3*d,y-6)
  }
  r(x-1,y-3,3,9,'#2b2549')
 }
 W.addPlace('screen',{title:'西巷露天影院',date:'礼堂西门　 /　夜场',area:5,phase:'night',keys:['oac','mth','cnd'],sound:'door',overlay:wings,
  spots:[
   board('oac','放映队　/　三十九号','「幕布两面都能坐。你拿的是哪一面的旧票？」','两边的座位都坐满了。玻璃板底下那张回条终于见了光。','拉起幕布'),
   prop('mth','幕上的影子',shadow,{story:true}),
   prop('cnd','全景推车',()=>{
    const order=Q.cndRequest();
    W.tell('cnd','扫街的推车',order,order+'　全景已经贴在小车背面。孩子们从一扇窗数到了另一扇窗。')
   },{story:true}),
   prop('screen','旧舞台',()=>text('节目单　/　散场后','师傅把社团的油印单贴在灯箱后面。下边露出半行字，反着的。',road('booth','进放映室看原件',true),b('page:show','在电脑上看正面'),b('work:sbt','把字幕留给后排'))),
   prop('vendor','检票的叔叔',vendor),walkTo('booth','进放映室')
  ]});
 function strips(c,good){
  const {r,poly,oval}=W.ink(c),wave='#675985',snow='#ffeca8';
  r(0,0,320,72,'#251f37');
  for(let x=2;x<320;x+=10){r(x,2,6,4,'#e9dabe');r(x,66,6,4,'#e9dabe')}
  for(let i=0;i<5;i++){
   let x=4+i*63,j=good?i:4-i;
   c.save();c.translate(x,10);r(0,0,60,52,'#eaae86');r(0,25,60,27,wave);
   if(j>2){r(0,0,60,52,'#211831');if(j===4){r(14,4,32,44,'#f0dfab');for(let h=0;h<6;h++)r(18,9+5*h,23-h%2*10,2,h===2?'#ad534c':'#544364');r(21,39,13,2,'#b24947')}}
   else{
    oval(45,13,7,7,snow);
    for(let k=0;k<8;k++)r((k*19+j*4)%50,26+3*k,6,1,k%2?'#df8762':'#a36983');
    let u=j*7;poly('#332841',u,29,u+39,29,u+34,35,u+6,35);
    r(u+4,20,27,9,'#efd489');r(u+7,14,15,6,'#8b4253');r(u+3,24,29,2,'#3d415b')
   }
   c.restore()
  }
 }
 function projectionist(){
  const s=S.tasks.rhs,n=s?.done?s.seen?.[0]:null;
  const memory=[
   '「车开上水塔顶那会儿，后排有个小孩站到椅子上，也想看看江。」',
   '「第八颗星停在摩天轮上。灯都亮了，前排还坐着俩人，等它转回来。」',
   '「晾衣绳那站，有人指着银幕喊，白衬衣该收啦！我还真抬头看了眼窗外。」'
  ][n];
  text('放映员',memory||'「那辆木头小车，开到第八颗星就没路了。你看，桌下还有三块布景，挑一块给它当终点？」',
   memory?main('page:rhsMark','重看那一场'):main('seek:rhs','看看桌下的小车'),
   b('seek:reel',f().leader?'翻片卷里的剪贴':'一起穿片'),pause())
 }
 function project(msg=''){
  const yes=f().leader;
  W.pop('放映员　/　纸条夹在哪一头？','<div class="rvStrip"><canvas class="rvFilm" width="320" height="72" role="img" aria-label="'+(yes?'江面，船，切黑，启事':'启事，黑场，船，江面')+'"></canvas></div>'+
   slip(msg||(yes?'船钟两声，切黑。这时才轮到小半卷替人读启事。':'「先放江面，散场才读启事。刚才谁把带子倒回去一半来着？」'))+
   row(...(yes?[main('page:print','取下末尾的剪贴'),b('page:show','翻节目单正面')]:[b('thread:0','照现在的方向穿片'),b('thread:1','从另一端穿片')]),pause()),'rvPrints');
  strips(W.panel.querySelector('canvas').getContext('2d'),yes)
 }
 W.moves.thread=i=>{
  Q.audio?.tapeSwitch?.();
  if(i==='1'){W.remember('leader');project('船尾过去一片黑。灯再亮时，一张带楼号的剪贴从接缝里落了下来。')}
  else project('启事先进了镜头。片子里的船正倒着回港。')
 };
 // 只借那条透光板里的船。纸片贴在玻璃的内侧，白天看剪影，入夜亮舷窗。
 const sawBoat=()=>!S.guest&&!!f().lightBoat&&W.lightMarks().includes('lightBoat');
 function windowLight(){
  const foundBoat=sawBoat(),hung=foundBoat&&f().paperFerry;
  const line=hung?'窗外的江面空了。窗里这班船，舷窗还是一扇一扇亮着。':
   S.clues.l62?'从这里能望见栈桥，但照片上那只木窗扣，只有候船室才有。':
   foundBoat?'玻璃上贴着半截废片。那排方窗，和你在底片上框住的一样。':'玻璃映出身后的投影，江上多了一条船。';
  text('玻璃上的倒影',line,
   foundBoat?main('showFerry',hung?'取下纸船':'照着底片剪艘纸船'):'',
   b('page:l62','翻印样上的窗'),b('work:grt','让纸电影动起来'),b('work:vcr','看一段家庭录像'))
 }
 W.handlers.showFerry=()=>{
  if(W.current()!==W.maps.booth||!sawBoat()||!W.panel.querySelector('[data-w=showFerry]'))return;
  W.remember('paperFerry',!f().paperFerry);W.dismiss();Q.audio?.snip?.();
  W.note(f().paperFerry?'银幕一亮，船就开了。':'剪下来的船夹回了片盒。')
 };
 function ferry(c,e){
  if(!e.flags.paperFerry||!sawBoat())return;
  const {r,poly,line,glow}=W.ink(c);
  const t=e.still?0:e.t,x=148+Math.round(8*Math.sin(.79*t)),y=97+Math.round(Math.sin(2.1*t));
  line(147,34,x+8,y-19,'#ffc984');line(182,34,x+33,y-16,'#fce5b5');
  c.save();c.translate(x,y);
  glow(20,-7,26,e.phase==='night'?'#ffad39b8':'#ffd79459');
  poly('#2f2146',-2,-6,45,-6,37,3,5,3);
  poly('#cb4437',1,-5,42,-5,36,1,6,1);r(3,-4,37,2,'#ffec97');
  r(4,-16,34,10,'#35284a');r(5,-15,32,9,'#f3bc87');r(4,-16,34,2,'#aa3b48');
  r(8,-21,20,5,'#43314b');r(9,-20,18,4,'#f3c789');r(7,-22,22,2,'#d14541');
  for(let i=0;i<6;i++){
   r(6+i*5,-13,4,6,'#402944');
   r(7+i*5,-12,2,4,e.phase==='night'||i<1+Math.round((.5+.5*Math.sin(t*1.5))*5)?'#fff8a1':'#5a7ca0')
  }
  r(33,-24,1,8,'#45284a');r(34,-24,6,3,'#eb3533');c.restore()
 }
 W.addPlace('booth',{title:'西巷放映室',area:5,date:'逆光社　 /　开场前',phase:'dusk',overlay:ferry,keys:['cap','rhs','lkr','elp'],sound:'door',
  spots:[
   board('cap','放映组试片','「明明黑了九秒，后排的人怎么全在笑？」','剪回的片头里，笑声在黑场前面。','剪片头'),
   board('rhs','课桌底下的车站','「今晚星星不落地，停在什么地方得听报站。」','最后一颗星稳稳停在你排的站上。','星星靠站'),
   board('elp','碎纸盒里的小象','「伞脚那截弯还挂在帘子上。拿象鼻捡回来，试试能不能撑开。」','回形针扣住了伞。小象站到了箱子上，下一场你还挑谁来接伞？','演皮影戏'),
   board('lkr','两把同号的扇子','「认领十二号？失物和衣钩可各有一套号码。」','扇子回了两个人手里。柜上的十二号终于清清爽爽。','验扇子'),
   prop('reel','片卷与油印单',()=>project()),
   prop('projectionist','放映员',projectionist),
   prop('window','朝北的窗',windowLight),
   walkTo('screen','回到银幕前')
  ]});
})();
