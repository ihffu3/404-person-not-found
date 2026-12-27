// 街口背后的小操场。旧摄像机、灯杆、粉笔猫和球场共用同一块地。
(()=>{
 'use strict';
 const W=window.QCWorld,{prop,main,button:b,slip,row}=W;
 const A=W.courtArt,K=Q.matchCourt;
 const layout={
  spawn:[236,236],walk:[22,171,459,249],
  blocks:[[22,171,72,192],[80,171,132,187],[193,171,256,190],[329,171,377,187]],
  spots:{jzi:[147,148],player:[356,133],kit:[55,163],power:[308,52],tail:[161,243],exit:[429,122]},
  approach:{jzi:[157,192],player:[312,192],kit:[53,202],power:[294,176],tail:[143,223],exit:[427,176]},
  zones:{kit:[32,142,78,183],power:[287,38,326,69],tail:[157,224,250,264],exit:[402,96,454,154],
   jzi:[65,75,166,180],player:[324,75,382,180]}
 };
 const active=()=>S.river.scene==='court';
 const day=f=>[0,1,2].includes(f.courtHour)?f.courtHour:2;
 const labels=['早自习之前','放学以后','晚场开灯'];
 const dates=['2010 / 11','2014 / 07','2023 / 08'];
 const power=()=>['看 2014 年球场旧景','回看 2023 年的晚场','看 2010 年球场旧景'][day(W.flags())];
 let dust=-4;
 function paint(c,s){
  const g=W.ink(c,62),{r,p,line,path,oval,panel,label}=g;
  const j=day(s.flags),t=s.still?0:s.t;
  if(s.layer==='front'){
   if(s.flags.courtCat){
    path('#fff7d0',168,257,162,238,189,229,211,241,205,257,169,257);
    line(183,234,192,222,'#fff7d0');path('#fff7d0',187,231,213,227,214,238,204,240);
    r(203,233,3,2,'#fff7d0');r(180,244,5,1,'#fff7d0');
    path('#fff7d0',208,257,221,249,235,250,249,237,241,249,209,261);
    if(!s.still&&t-dust<1.2){
     for(let i=0;i<42;i++){
      const z=(t-dust)*(.55+g.rand(57)*.01);
      if(z<0||z>=1)continue;
      r(190+(g.rand(92)-46)*z,248-z*47*(1.2-z),2,2,'#fff4dc')
     }
    }
   }
   return
  }
  c.drawImage(A.backdrop(j),0,0);A.wind(g,t,j);
  c.save();c.translate(0,-34);
  A.players(g,j,t,.92,0,-1,s.tasks.jzi?.point===3);
  A.bird(g,156,175,.25+.04*Math.sin(t*2),j);
  c.restore();
  // 灯杆下的分牌随着玩家的三次回球一格格翻过来。
  panel(257,107,57,36,'#322344','#ffce91','#281738');
  for(let i=0;i<3;i++){
   const lit=s.tasks.jzi?.point>i,x=262+16*i;
   panel(x,114,15,22,lit?'#faeeaa':'#584969','#ffbe74','#2f1d43');
   label(lit?''+(i+1):'·',x+7,126,13,lit?'#831e45':'#fff7ba');
   r(x+3,110,2,6,'#181533');r(x+8,110,2,6,'#181533')
  }
  const won=s.tasks.jzi?.point===3;
  if(won){
   panel(195,153,25,19,'#fff1ca','#fff5da','#88434c');
   c.drawImage(A.souvenir(s.tasks.jzi.photo),197,155,21,13)
  }
 }
 function pitch(){
  const n=K.read().point;
  W.pop('毛线背心 · 西堤水塔下',slip(n===3?'她朝你一摆手。比比看谁能让毽子在天上多待一会儿？':
   n?'前头那'+n+'脚我算着呢。换一边，再接一个。':'一人站一边。看哪边的圈亮了，就用哪边的鞋接。')+
   row(main('jziGo',n===3?'翻照片，挑战连踢':'上场对踢'),b('game:jzi','玩网页版'),b('look:jzi','找鞋的主人'))+
   (n===3?row(b('reply:jzi','取那张底片')):''))
 }
 function photos(){
  W.pop('板凳上的相机',slip(K.read().point===3?'快门一响，场上场下四个人都笑了。':'没装镜头盖。左边红红的一角，谁也舍不得裁。')+
   row(K.read().point===3?main('jziGo','翻开相册'):b('jziGo','上场试一试'),b('page:jziThumb','底片洗出来了么'),b('game:ocm','去旧货市场试机')))
 }
 function chalk(){
  W.pop('球场边的粉笔猫',slip(W.flags().courtCat?'两只猫靠在一起。你往左边挪了半步，还能看出两截尾巴。':'水冲走了半只猫，鞋印旁边还有一小块白粉笔。')+
   row(main('jziCat',W.flags().courtCat?'用鞋底擦一下':'再添一只猫'),b('game:tgm','拼回当年的七巧板'),b('page:jziChalk','看看谁来过')))
 }
 W.handlers.jziGo=()=>K.open();
 W.handlers.jziCat=()=>{
  if(!active())return;
  dust=W.elapsed();W.remember('courtCat',!W.flags().courtCat);
  Q.audio?.tapeSwitch?.();W.dismiss();W.hud()
 };
 W.handlers.jziLight=()=>{
  if(!active())return;
  const i=(day(W.flags())+1)%3;
  W.remember('courtHour',i);W.dismiss();W.hud();W.note(dates[i]+'　'+labels[i]);Q.audio?.tapeSwitch?.()
 };
 W.scenery.court={layout,paint};
 W.addPlace('court',{
  title:'水塔下的小操场',area:8,phase:'dusk',keys:['jzi'],sub:'站在外婆对面的月亮里',
  date:()=>dates[day(W.flags())]+'　西堤',
  env:()=>({actorScale:2}),init(){dust=-4},
  spots:()=>[
   {id:'jzi',label:'外婆的毽子',story:true,action:pitch},
   prop('player','梨核儿',()=>W.pop('梨核儿 · 我的两位老师',slip(K.read().point===3?'看过毽子啦？那卷录像带里，我也当了一回老师。':'我带了双红鞋。脚边的圈一亮，换你来。')+
    row(main('jziGo','试试红鞋'),W.challenge('vcr','翻家里的录像带'),b('page:jziHome','昨天的帖子')))),
   prop('power',power(),W.handlers.jziLight),prop('kit','旧相机',photos),prop('tail','粉笔印',chalk),
   W.walkTo('street','回到街口')
  ],
  hint(){return K.read().point===3?'三张照片，外加一张旧底片。点相机翻看。':'走到外婆旁边，接她的毽子。'}
 })
})();
