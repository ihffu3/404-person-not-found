// 旧报架向南，跑过防汛墙就是当年的体育站。背面有三位妈妈的手印。
(()=>{
 'use strict';
 const W=window.QCWorld,A=W.embank,C=W.relayCourse,P=W.runner;
 const {main,button:b,row,prop,slip,road}=W;
 const {ink,deep,navy,grape,wine,red,clay,hot,salmon,amber,gold,lemon,peach,rice,milk,paper,
  jade,teal,mint,leaf,sea,aqua,marine,ocean,gray,wood}=P.colors;
 const layout={
  spawn:[239,228],walk:[18,183,463,253],
  blocks:[[18,183,88,200],[101,183,167,212],[196,183,309,195],[327,183,390,210],[406,183,458,194]],
  spots:{rly:[136,151],box:[45,159],mums:[254,107],chrono:[368,151],peg:[117,242],exit:[440,123]},
  approach:{rly:[145,223],box:[57,219],mums:[252,205],chrono:[369,221],peg:[176,240],exit:[444,209]}
 };
 function ladies(g,t){
  const {r,oval,panel,line,poly}=g;
  for(let i=0;i<3;i++){
   const x=220+i*34,y=140+Math.round(2*Math.sin(t*3+i));
   const coat=[salmon,aqua,mint][i];
   panel(x-11,y,23,37,coat,milk,wine);
   r(x-8,y+29,6,20,ink);r(x+2,y+28,6,20,ink);
   r(x-10,y+46,8,3,wine);r(x+3,y+46,9,3,wine);
   oval(x,y-9,13,14,ink);oval(x,y-7,11,10,rice);
   for(let s of [-1,1]){
    const u=x+s*4;
    if(i===1){oval(u,y-7,4,4,ink);oval(u,y-7,3,3,paper)}
    r(u-1,y-8,2,3,ink);
    line(x+10*s,y+6,x+13*s,y-17,ink,5);
    line(x+11*s,y+6,x+14*s,y-17,coat,3)
   }
   r(x-2,y-2,5,2,red);r(x-2,y+6,4,4,leaf);r(x-2,y+14,4,4,teal);
   oval(x+8,y-18,6,6,i===2?gray:grape);
   if(i===0){oval(x,y-19,12,6,amber);r(x-15,y-16,31,4,lemon)}
  }
 }
 function paint(c,s){
  if(s.layer==='front')return;
  const g=W.ink(c,117),{r,oval,label,line,panel,glow,p,poly}=g;
  const d=s.tasks.rly||C.blank(),won=C.won(d),n=C.leg(d.path.length),t=s.still?2.2:s.t;
  A.backdrop(c,n,1010);
  // 棚底的点名台跟着跑过的棒数亮灯。
  const light=won||s.flags.rlyLights;
  for(let u of [26,399]){
   panel(u,45,8,134,gray,milk,ink);panel(u-17,40,43,24,ink,amber,navy);
   for(let i of [-1,0,1]){
    r(u+i*12,45,9,12,light?lemon:marine);
    if(light)glow(u+i*12,51,32,'#ffdf8577')
   }
  }
  for(let x of [96,173])panel(x,98,6,97,teal,mint,ink);
  poly(ink,76,96,95,75,184,75,201,96,201,102,76,102);
  for(let i=0;i<8;i++){
   const x=78+i*15;
   poly(i%2?rice:hot,x,94,x+17-i*4,77,x+29-i*4,77,x+15,94,x+15,99,x,99)
  }
  panel(98,101,80,38,deep,lemon,ink);label('铜 哨 队',137,120,15,paper);
  for(let x of [112,153])panel(x,188,8,23,wood,salmon,wine);
  panel(99,173,70,24,red,gold,ink);
  for(let j=0;j<3;j++){
   const x=110+j*21;
   oval(x,184,7,7,ink);oval(x,184,6,6,d.path.length>=(j+1)*5?lemon:grape);
   if(d.path.length>=(j+1)*5)glow(x,184,13,'#fff26f8c')
  }
  c.save();c.translate(133,135+Math.round(2*Math.sin(t*2.1)));c.scale(1.9,1.9);
  P.boot(g,0,1);c.restore();
  // 纸箱、晒在上面的鞋。
  for(let i=0;i<2;i++){
   const x=18+i*9,y=181-i*20;
   panel(x,y,56,19,i?red:wood,lemon,ink);
   panel(x-3,y-3,62,6,i?hot:amber,rice,ink);
   r(x+6,y+5,24,8,rice);r(x+8,y+7,16,2,clay)
  }
  P.boot(g,40,142,1);P.boot(g,59,142);
  ladies(g,t);
  const high=80+Math.round(Math.sin(t*2));
  for(let x of [206,299])panel(x,high+24,4,38,wood,amber,ink);
  panel(188,high-13,134,42,ink,peach,deep);
  panel(190,high-11,130,38,won?red:teal,lemon,ink);
  if(won&&s.flags.rlyPalm){
   for(let j=0;j<3;j++){
    const x=215+j*38,y=high+10;
    oval(x,y+3,8,7,milk);
    for(let i=-2;i<=2;i++)r(x+i*4-1,y-10+Math.abs(i)*2,3,13,lemon)
   }
  }else label(won?'这回都看清啦':d.path.length?'伸　手　呀':'南堤体育站',254,high+8,16,rice);
  const post=352;
  W.actor(c,331,180,{look:'vendor',dir:'left',actorScale:1,phase:n<2?'dusk':'night',still:s.still,t});
  panel(post,169,7,38,wood,salmon,ink);panel(post+24,169,7,38,wood,salmon,ink);
  panel(post-13,155,57,32,deep,aqua,ink);label(d.best.length?C.score(d.best).total:'17',post+15,171,15,lemon);
  oval(post+15,132,22,22,ink);oval(post+15,132,19,19,rice);
  for(let k=0;k<12;k++)p(post+15+16*Math.cos(k*Math.PI/6),132+16*Math.sin(k*Math.PI/6),ink);
  line(post+15,132,post+15+14*Math.sin(t),132-14*Math.cos(t),red,2);
  r(post+11,102,9,9,gold);r(post+9,99,13,5,ink);
  panel(437,125,7,70,wood,rice,grape);
  poly(ink,407,112,451,112,451,107,475,124,451,142,451,137,407,137);
  poly(teal,409,114,453,114,453,112,471,124,453,137,453,134,409,134);
  label('报亭',431,124,13,lemon);
  // 夹子上的号码布仍是 08。碰一下，给体育站开灯。
  panel(96,231,38,21,milk,gold,clay);label('08',115,242,14,red);
  r(97,226,5,12,amber);r(126,226,5,12,amber)
 }
 const read=()=>Q.rainRelay.read();
 function running(){
  const d=read(),end=C.won(d);
  W.pop('17 号 · 铜哨队',slip(d.trial?'秒表停着，队友在下一格等你。':end?'拿你喜欢的三件照相。要不要跟上次的影子比一回？':
   '拿这只靴子跑三棒。碰到鞋盒跨过去，彩带下头钻，到了队友跟前伸手。')+
   row(main('rlyGo',d.trial||d.extra?'接着跑':end?'看合照':d.path?'继续接力':'带上雨靴'),b('game:rly','用网页跑'),
    b('look:rly','那张没盖章的纸'),end?b('reply:rly','看回信'):''))
 }
 W.handlers.rlyGo=()=>Q.rainRelay.open();
 W.handlers.rlyFlip=()=>{
  if(S.river.scene!=='stadium'||!C.won(read()))return;
  W.remember('rlyPalm',!W.flags().rlyPalm);W.dismiss();W.hud();W.note(W.flags().rlyPalm?'三个手印，还带着一点红印油。':'她们挥了挥牌子。')
 };
 W.handlers.rlyPlug=()=>{
  if(S.river.scene!=='stadium')return;
  W.remember('rlyLights',!W.flags().rlyLights);W.dismiss();W.hud();W.note(W.flags().rlyLights?'跑道两边的灯亮了。':'灯熄了，风还在吹。')
 };
 W.scenery.stadium={layout,paint};
 W.addPlace('stadium',{
  title:'南堤体育站',area:7,phase:'dusk',keys:['rly'],
  date:()=>'2023 / 08 / 17　重聚赛',
  env:()=>({actorScale:2,phase:['morning','dusk','night'][C.leg(read().path.length)]}),
  spots:[
   {id:'rly',label:'接力雨靴',story:true,action:running},
   prop('mums','加油牌',()=>W.pop('看台 · 妈妈们',slip(C.won(read())?'一个字一个字写的。你们要是再跑快点，后半截可就看不着了。':'三位妈妈挤过来挡住牌子。说好了，跑完全程再看。')+
    row(C.won(read())?main('rlyFlip','翻面'):main('rlyGo','上场'),b('page:rlySign','谁借的牌子')))),
   prop('box','鞋盒',()=>W.pop('一摞纸壳盒',slip('最大的那盒，左边磨掉一个角，右边粘着点草。')+
    row(main('rlyGo','去跑道'),b('page:rlyBox','谁留下的鞋盒'),road('rink','去半首旱冰场')))),
   prop('chrono','倒扣秒表',()=>W.pop('倒扣秒表',slip(read().best.length?'最好的一回 '+C.score(read().best).total+' 分。前一棒的影子追上来了吗？':'当年的成绩归当年。今天只看你们能不能把靴子稳稳递到最后。')+
    row(main('rlyGo','试跑'),b('look:race','看当年的来信'),b('page:rlyFoot','看地上的线')))),
   prop('peg','08 号',()=>W.pop('旧号码布',slip(C.won(read())?'压在 08 底下的开关拨到最右边。要等大家吃完宵夜才关。':'边上两枚木夹子，夹着一条拉灯绳。')+
    row(C.won(read())?'':main('rlyPlug',W.flags().rlyLights?'关灯':'拉开场灯'),b('page:reuorange','八号橘子的小屋')))),
   W.walkTo('kiosk','回西门晚报亭')
  ],
  hint(){return C.won(read())?'再去看看加油牌的背面。':'到红棚下拿雨靴，替铜哨队跑三棒。'}
 })
})();
