'use strict';
// 摊子停在原处，人可以走出几步。每班只留一次亲手碰过的小物件。
(()=>{
 const W=window.QCWorld,{prop,button,main,row,slip}=W;
 const hours=['morning','dusk','night'];
 const cup=m=>m?'系'+m+'的茶缸':'茶缸';
 // x、y 是放下东西的位置。人从桌边往回走，玩家从另一侧靠近。
 function stop(place,x,y,side,steps,z=1){
  const far=x-side*(27*z+steps),end=x+side*11*z;
  return {place,x,y,side,steps,z,at:[x,y-24*z],to:[x+side*18*z,y+8/z],
   face:side>0?'left':'right',bounds:[Math.min(far,end),y-32*z,Math.max(far,end),y+2*z]}
 }
 const neighbors=[
  {
   id:'castTea',name:'桂姨 · 送凉茶',marks:['蓝绳','红绳'],pace:13,
   route:[stop('rails',282,207,1,16),stop('market',195,192,1,12),stop('bank',180,208,1,20)],
   recognition:'桂姨把壶嘴转了个向，给你腾出块干地方。',
   together:'你翻过来的那只杯子，桂姨一路端到了江堤。',
   wait:'桂姨抹了抹搪瓷缸的口沿。',
   talk:[
    {
     ask:()=> '「跑得最慢的那个人，回回只喝得着茶叶梗。今儿我单给他留一缸。系根什么绳认好呢？」',
     do:['系蓝绳','系红绳'],
     reply:m=> '桂姨提着'+m+'晃了晃，缸子叮地撞了一下壶。「黄昏我在南门蓝棚。你来听，还是这个响。」',
     again:m=> m+'上多了一道活结。「好解。天热，他手心都是汗。」',
     news:d=>d.rod?'橘猫过来闻闻壶嘴，又回去等那条没卖的鱼。':
      W.flags().returnedPhoto?'换回照片后，你再过芦桥，总会多看一眼桥洞下的船。':''
    },
    {
     ask:m=> '「'+cup(m)+'倒扣着，他当我收摊了，刚又从棚边跑过去。跑这么慢，我还没喊住！」',
     do:['把茶缸翻过来'],
     reply:m=> '桂姨往'+cup(m)+'里添了半杯。「入夜去西塘江堤等他。跑完最后一圈，正好凉。」',
     again:m=> '一片小薄荷叶浮在'+cup(m)+'里。「我走到江堤那头，叶子也该沉了。」',
     news:d=>d.ndl?'桂姨拿筷子敲了敲蓝边碗。「这下凑齐一桌了。」':''
    },
    {
     ask:(m,d)=> d.jog?'「白背心又去跑第二圈了。劳驾，把'+cup(m)+'往灯下挪挪。」':
      '「他老怕叫人等。我一喊，他又要跑快。你把'+cup(m)+'往灯下挪挪。」',
     do:['把茶放到灯下'],
     reply:m=> cup(m)+'在灯下亮了一圈。远远有人挥了挥手。桂姨的手也跟着举了起来。',
     again:m=> '风吹动'+cup(m)+'里的茶，灯影一圈圈地散开。「清早我还在芦桥烧水。」',
     news:(d,helped)=>d.jog&&helped?'「穿白背心那个喝上了。喏，洗干净又给我接了半缸水。」':''
    }
   ]
  },
  {
   id:'castCart',name:'苹苹 · 小司机',marks:['星星','小鱼'],pace:17,
   route:[stop('yard',307,190,1,12),stop('tailor',313,248,1,10,2),stop('store',306,227,1,20)],
   recognition:'苹苹踩住车绳，把身边那个空座指给你。',
   together:'你捏过的线头上，多了一只歪歪扭扭的蝴蝶结。',
   wait:'苹苹拿指头当喇叭，叭叭按了两声。',
   talk:[
    {
     ask:()=> '「这是我的校车。猫趴在车窗边，太阳把它晒成一摊了。拿块布给它遮遮吧，你会剪什么？」',
     do:['剪颗星星','剪条小鱼'],
     reply:m=> '苹苹把'+m+'别在车顶。「黄昏去北门改衣铺缝车帘。我们那站，叫缝纫机。」',
     again:m=> '她把'+m+'翻到背面，又翻回来。「猫坐在里面，也得看得见花呀。」',
     news:d=>d.paw?'「能借我看看你的手翻书吗？我得看清楚，它上车先抬哪只脚。」':
      W.flags().yard_resident?'提篮的邻居在楼道里喊了一声苹苹。「妈，我还没收车！」':''
    },
    {
     ask:m=> '「'+(m||'花')+'这面朝里。穿根线，就能让帘子跑了。你帮我拿一下线头。」',
     do:['捏住线头'],
     reply:m=> '她一抽，'+m+'帘子就合上了。「下一站，桥湾百货！入夜发车，等橱窗亮。」',
     again:m=> '她把'+m+'帘子一开一合。「我小声点拉，里头有人睡着了。」',
     news:d=>d.wve?'卷线卡把织书签剩下的一截线绕在了车把上。':''
    },
    {
     ask:m=> '「百货站到了。你来报站吧。我叫了半天，'+m+'帘子后面一点动静都没有。」',
     do:['拉开车帘，轻声报站'],
     reply:m=> '一对白耳朵从'+m+'帘子底下顶出来。苹苹捂住嘴。「嘘，它要坐到终点。」',
     again:m=> '灯把'+m+'帘子的影子印在一小团白毛上。「明早头班车，从家属楼开。」',
     news:d=>d.wnd?'「纸橱窗里那辆车，归谁开？能不能换我坐一站？」':''
    }
   ]
  },
  {
   id:'castReed',name:'金婆婆 · 编草虫',marks:['长须','弯须'],pace:9,
   route:[stop('marsh',379,244,-1,14,2),stop('bridge',181,216,1,18),stop('street',145,222,1,20)],
   recognition:'金婆婆没抬头，先挪开篮子让你坐。',
   together:'你在桥上拢住的那对翅膀，落了一串细雨珠。',
   wait:'金婆婆把草叶抿平，又对在一起。',
   talk:[
    {
     ask:()=> '「这把草是昨儿割下来的，晾一夜才好折。咱给蚂蚱做对什么胡子？」',
     do:['留长须','折弯须'],
     reply:m=> '她拿'+m+'在你手背上扫了一下。「活的吧？黄昏带到江桥风口，试试翅膀。」',
     again:m=> m+'蚂蚱卡在篮子缝里。「得，自己找了个窝。」',
     news:d=>d.egr?'「你镜头里那只白鹭，脚弯起来的时候，跟我手里这个结一模一样。」':''
    },
    {
     ask:m=> '「风往这边扯，'+m+'蚂蚱的翅膀可别散了。替我拢一拢，我手上还差一道。」',
     do:['拢住两片草翅膀'],
     reply:m=> '她把'+m+'蚂蚱放进篮子。「我先带着。入夜来西堤街口，咱俩送它上船。」',
     again:m=> '金婆婆把'+m+'蚂蚱举到耳边。「簌簌的。入夜来西堤街口找我。」',
     news:d=>d.ktf?'风筝线稳下来了。她捻捻手里的细线，也跟着松了一点。':
      S.clues.sync?'船钟响了两下。你等着第二声的回音，听见草叶也答了一声。':''
    },
    {
     ask:m=> '「孩子的船还少个掌舵的。我这只'+m+'蚂蚱，瞧着行不行？」',
     do:['扶它坐进纸船'],
     reply:m=> '船头沉了沉，'+m+'蚂蚱的两条腿搭在船帮上。「坐稳喽，开船！」',
     again:m=> '金婆婆顺着雨水找那只'+m+'蚂蚱。「明早去白鹭汀，再拾两片草给它编双桨。」',
     news:()=>W.flags().sailingPaper?'雨檐下的孩子踮起脚，跟着水流走了两步。':''
    }
   ]
  },
  {
   id:'castPrint',name:'阿添 · 小学徒',marks:['兔子','小鸭'],pace:16,
   route:[stop('street',328,213,1,16),stop('press',271,211,-1,21),stop('booth',274,209,-1,13)],
   recognition:'阿添举起手，想起指头上有墨，又缩了回去。',
   together:'你剪下的纸边还在。阿添说，弟弟拿它当蛇玩了一路。',
   wait:'阿添把铅笔夹回耳后。',
   talk:[
    {
     ask:()=> '「照相馆送了些硬纸板。我弟个子矮，散场找不见我。给他画个一举起来就认得的东西吧。」',
     do:['画只兔子','画只小鸭'],
     reply:m=> '阿添描粗了'+m+'的轮廓。「黄昏来晚报印刷间。我师傅有把剪刀，能剪两层牛皮纸。」',
     again:m=> '他把'+m+'举过头顶，又蹲下来比比高度。「得再接一截柄。」',
     news:d=>d.umb?'他从伞亭借了一张旧借伞牌，垫着纸角，免得沾湿。':''
    },
    {
     ask:m=> '「'+(m?'这只'+m:'这块纸板')+'我可不敢剪。师傅说我手一转弯，就跟骑车似的，净往沟里拐。」',
     do:['贴着铅笔印剪一圈'],
     reply:m=> '纸边蜷成一条，'+(m||'小纸人')+'立起来了。「入夜送到西巷放映室去。你也来，给你留个凳。」',
     again:m=> '阿添给'+(m||'纸片')+'接了根筷子。墨还没干，手心先印了半个黑影。',
     news:()=>S.clues.proof?'压过七格校样的手指上，还有一小块和他一样的墨迹。':''
    },
    {
     ask:m=> '「我弟在最后一排。你把这'+(m?'只'+m:'块纸板')+'举起来，试试他认不认得。」',
     do:['举到灯前'],
     reply:m=> '第一排还没回头，后排已经有双小手比出了'+(m||'纸片')+'的影子。阿添笑得肩膀直抖。',
     again:m=> '一大一小两只手，正轮着举'+(m||'纸片')+'。「清早我还去西堤街口拿纸，你想画什么？」',
     news:d=>d.elp?'「那只小象还会撑伞呢。我弟把回形针都掰弯了。」':
      d.cap?'「你接好的片头，他非要看两遍。第二遍，专等着听人笑。」':''
    }
   ]
  }
 ];

 function locate(place,phase){
  const i=hours.indexOf(phase);
  const person=neighbors.find(n=>n.route[i]?.place===place);
  return person&&{person,i,site:person.route[i]}
 }
 function familiar(place,phase){
  const person=locate(place,phase)?.person;
  if(!person||S.guest||W.classic())return '';
  const seen=person.route.some(site=>S.river.flags[site.place+'_'+person.id]===true);
  return seen?person.name.split(' · ')[0]:''
 }
 // 早班在两种做法里选一种，另两班各留一个动作。只说过话的由街景自己的来访记录辨认。
 function detail(person,i,flags){
  const stored=flags[person.id];
  const bits=Number.isInteger(stored)&&stored>=0&&stored<=14&&(stored&3)!==3?stored:0;
  const choice=bits&3;
  return {bits,choice,mark:person.marks[choice-1]||'',helped:!!(bits&[3,4,8][i]),made:i>0&&!!(bits&4)}
 }
 function chat({person,i},here,done,answer=false){
  const f=W.flags(),t=person.talk[i],{helped,mark,made}=detail(person,i,f);
  const met=person.route.some((site,j)=>j!==i&&f[site.place+'_'+person.id]);
  const before=answer||here&&helped?'':here?person.wait:i===2&&made?person.together:met?person.recognition:'';
  const line=answer?t.reply(mark):helped?t.again(mark):t.ask(mark,done);
  const news=answer?'':t.news(done,helped);
  const actions=helped?[]:t.do.map((text,n)=>main('neighbor:'+person.id+':'+n,text));
  if(person.id==='castTea'&&W.bowlDue()&&!practice&&!S.guest)actions.unshift(main('giveBowl','把蓝边碗交给桂姨'));
  // 在对话框盖住脚边的小物件时，同一张立绘在标题边保留一个定格。
  const closeup=W.paperCanvas(84,66),c=closeup.getContext('2d');
  closeup.setAttribute('aria-hidden','true');c.scale(2,2);
  const site={...person.route[i],x:28,y:30,side:1,z:1};
  drawPerson(c,{person,i,site},{phase:hours[i],still:true,t:0,flags:{...f,sailingPaper:false}});
  W.pop(person.name,slip(before+line)+(news?slip(news):'')+
   row(...actions,(helped?main:button)('resume',helped?'再会':'先走了')),'rvLow',{close:()=>closeup.remove()});
  W.panel.querySelector('header').prepend(closeup)
 }
 function spots(place,r,done,phase){
  const visit=locate(place,phase);
  if(!visit)return [];
  const {person,site:{at,to,bounds,face}}=visit;
  const here=!!r.flags[place+'_'+person.id];
  return [prop(person.id,person.name,()=>chat(visit,here,done),{at,to,bounds,face,radius:18})]
 }
 W.moves.neighbor=(id,n)=>{
  const e=W.env(),visit=locate(e.name,e.phase);
  if(!visit||id!==visit.person.id||!['0','1'].includes(n)||n==='1'&&visit.i!==0||
     W.panel.hidden||!W.panel.querySelector('[data-w="neighbor:'+id+':'+n+'"]'))return;
  const {bits,helped}=detail(visit.person,visit.i,e.flags);
  if(helped)return;
  W.remember(id,bits|[1+Number(n),4,8][visit.i]);
  chat(visit,true,e.done,true)
 };
 // 先在桌边忙一会儿，转身取东西，再走回来。来回的脚步随走过的距离交替。
 const {round,sin,min,max,abs}=Math;
 const ink='#271e42',paper='#fff2c8',red='#d74146',gold='#ffc658',sky='#92e4ed';
 const clothes={
  // 上衣，阴影，领口，裤脚，肤色
  castTea:['#d64f60','#8b3554','#fff0b1','#44446a','#f7b178'],
  castCart:['#f08b47','#ab4351','#fff59b','#245a86','#ffca96'],
  castReed:['#7762b4','#483976','#ffe484','#3e3554','#e6a16d'],
  castPrint:['#277c79','#284960','#9de0b7','#433759','#f3a471']
 };
 function movement(t,still,site,i,pace){
  const {steps,z}=site,travel=max(.65,steps/(pace*z)),speed=steps/travel;
  const hold=3+i*.38,rest=1.5,cycle=hold+travel*2+rest;
  const a=still?1.4:t%cycle,b=a-hold,far=b>=travel&&b<travel+rest;
  const offset=round(max(0,min(steps,b*speed,(cycle-a)*speed)));
  const walking=b>0&&!far,turn=b>0&&b<travel+rest;
  const work=max(0,min(1,(a-.32)*1.7,(hold-a-.32)*1.7));
  const stride=walking?round(3*sin(offset/z*.55))*(turn?1:-1):0;
  const lift=far?sin((b-travel)/rest*Math.PI):0;
  return {t:still?1.4:t,offset,walking,turn,work,stride,lift,
   blink:!still&&!walking&&t%4.9>4.74}
 }
 function shoes(g,stride,pants,kid){
  const {line,r,p}=g;
  for(const side of [-1,1]){
   const x=side*(stride||1)-2,lift=side*stride<0?1:0;
   line(-2,kid?-7:-9,x,-4-lift,ink,4);
   line(-1,kid?-6:-8,x+1,-4-lift,pants,2);
   r(x,-4-lift,6,4,ink);r(x+1,-4-lift,3,2,pants);
   r(x+1,-2-lift,4,1,kid?'#ffbf65':side<0?'#b08584':paper);
   p(x+4,-3-lift,kid?red:gold)
  }
 }
 function head(g,id,skin,rim,blink){
  const {r,p,line,oval}=g;
  const old=id==='castReed',child=id==='castCart',tea=id==='castTea';
  const hair=old?'#988aab':tea?'#633040':'#37304f';
  const shine=old?'#ece1d6':tea?'#b96348':'#6f5776';
  if(child){
   oval(-7,-23,3,3,ink);r(-9,-22,4,5,ink);r(-8,-23,2,5,hair);
   p(-8,-24,shine);r(-9,-18,4,1,red);p(-9,-17,gold)
  }
  if(tea||old){
   oval(-5,-26,3,3,ink);oval(-5,-26,2,2,hair);r(-6,-28,3,1,rim);
   if(old){line(-8,-25,-3,-27,gold);p(-8,-26,red)}
  }
  r(-6,-25,13,9,ink);r(-5,-26,11,11,ink);r(-3,-27,7,1,ink);
  r(-5,-24,10,7,hair);r(-4,-25,9,8,hair);r(-3,-26,7,2,hair);
  r(0,-23,6,7,'#c57462');r(1,-22,5,6,skin);r(-2,-20,3,3,skin);p(6,-18,skin);
  r(0,-24,6,3,hair);r(0,-23,2,3,hair);
  r(-4,-25,3,1,rim);r(-2,-24,5,1,shine);p(-5,-23,shine);
  p(4,-16,'#ad4c52');r(2,-18,2,1,'#e7826a');r(4,-20,1,blink?1:2,ink);
  if(old){
   r(-1,-20,4,1,'#664569');r(2,-21,5,4,ink);
   r(3,-20,3,2,'#c3ddcf');p(3,-20,paper);p(5,-19,ink);
   r(-2,-23,4,1,shine);p(0,-22,paper);p(-1,-17,gold)
  }else if(tea){
   line(-5,-25,4,-26,red);r(-5,-24,2,4,'#ffe6a4');r(-6,-23,4,2,'#fff3c4');
   r(-5,-23,2,2,'#f1774b');p(-2,-17,paper)
  }else if(child){
   r(-6,-25,3,3,'#8edbca');r(-7,-25,3,1,'#ddfff0');p(-6,-22,gold);
   r(2,-22,2,1,hair);r(5,-22,1,2,hair)
  }else{
   // 挡油墨的折纸帽，铅笔塞在耳后。
   r(-7,-27,12,4,ink);r(-5,-29,10,3,ink);
   r(-6,-26,10,2,'#d89861');r(-5,-27,9,2,paper);r(-4,-28,8,2,rim);
   line(-4,-27,0,-25,'#cc9661');r(1,-26,3,1,'#9e6765');r(3,-24,5,1,ink);
   line(-5,-22,0,-20,ink,2);line(-5,-22,0,-20,gold);p(-5,-22,red)
  }
 }
 function figure(g,id,s,rim){
  const {c,r,p,line}=g,[shirt,shadow,collar,pants,skin]=clothes[id];
  const child=id==='castCart',rise=abs(s.stride)===3?1:0;
  const reach=round(s.work*3),stretch=6+reach;
  const tea=id==='castTea',lift=round((tea?5:3)*s.work+4*s.lift);
  shoes(g,s.stride,pants,child);
  c.translate(0,rise+(child?3:0));
  // 远手在身后，近手抓着各自的家什。
  const elbow=s.walking?-s.stride-2:-5;
  line(-4,-15,elbow-2,-11,ink,4);line(-3,-14,elbow-1,-11,shadow,2);
  r(elbow-2,-11,4,4,ink);r(elbow-1,-10,2,2,skin);
  const bottom=child?-9:-7;
  r(-5,-16,10,17+bottom,ink);r(-4,-15,8,15+bottom,shadow);
  r(-2,-15,6,14+bottom,shirt);r(-4,-14,1,4,rim);
  r(-4,-16,8,2,collar);p(-3,-16,rim);
  if(id==='castTea'){
   r(0,-14,4,8,'#d39070');r(1,-14,3,7,paper);
   r(-5,-10,8,1,'#f9cf8f');r(-6,-11,2,3,red);p(-6,-10,gold)
  }else if(child){
   r(-7,-14,6,6,ink);r(-6,-13,4,4,'#428e92');r(-6,-13,4,1,'#82ede3');p(-5,-11,gold)
  }else if(id==='castReed'){
   r(-6,-10,12,4,ink);r(-5,-10,10,3,shadow);r(0,-10,5,2,shirt);
   for(let k=0;k<3;k++)p(-3+3*k,-9,paper);
   line(-5,-17,-1,-15,gold)
  }else{
   line(3,-15,-5,-9,'#733c47',2);line(3,-15,-5,-9,gold);
   r(-7,-11,6,5,ink);r(-6,-10,4,3,'#a75143');r(-6,-10,4,1,'#ec8a50');p(-4,-9,gold)
  }
  const handX=s.walking?5+round(s.stride/2):stretch;
  const handY=-10-lift+(tea?-1:s.walking?1:0);
  line(-2,-14,handX-2,handY-2,ink,4);line(-1,-13,handX-1,handY-1,shirt,2);
  r(handX-4,handY-2,2,3,collar);p(-1,-14,rim);
  c.save();c.translate(s.work>.5?1:0,s.work>.5?1:0);head(g,id,skin,rim,s.blink);c.restore();
  r(handX-2,handY-1,4,4,ink);r(handX-1,handY,2,2,skin);
  return [handX,handY]
 }

 function kettle(g,s,m){
  const {r,p,line,path}=g;
  path(ink,-4,4,-3,1,-1,-1,2,-1,4,1,4,4);r(-1,-1,3,1,'#884b43');
  r(-4,3,9,5,ink);r(-3,2,7,7,ink);
  r(-3,3,7,4,'#237387');r(-3,4,6,4,'#39aaa7');
  r(-2,3,5,1,sky);r(-2,4,2,2,paper);r(-2,7,5,1,'#247685');p(1,4,sky);
  r(-1,1,3,2,ink);p(0,1,red);r(0,5,3,1,red);p(1,6,paper);
  line(3,5,6,1,ink,2);line(3,5,6,1,'#66cac9');r(5,1,3,1,ink);
  if(s.work>.96&&m.open){
   const end=m.lit?11:9;
   path('#da813a',7,2,end,4,end,6);
   p(end,3+Math.floor(s.t*8)%3,paper)
  }
 }
 function teaStand(g,s,m){
  const {r,p,glow,oval,path}=g;
  if(m.lit){glow(4,-8,16,'#ffbc6c90');oval(5,1,10,1,'#ffcb6867')}
  for(const x of [-7,5]){r(x,-5,3,6,ink);r(x+1,-4,1,4,'#c86c48')}
  r(-9,-6,19,4,ink);r(-8,-5,17,2,'#803e47');r(-8,-5,17,1,'#f99e57');
  const x=m.lit?3:1;
  path(ink,x+3,-10,x+6,-10,x+6,-7,x+3,-7);
  r(x-3,-11,8,6,ink);r(x-2,-10,6,4,paper);r(x+2,-10,2,4,'#94d2d9');
  r(x-3,m.open?-11:-6,8,1,'#344874');
  if(m.open){
   r(x-2,-10,5,1,'#b76738');p(x,-10,gold);p(x+1,-10,'#78b967');
   p(x,-8,red);p(x+1,-8,red);p(x,-7,red)
  }
  if(m.choice){
   const tie=m.choice===1?'#307de1':'#e64048';
   const flick=round(sin(s.t*3));
   path(ink,x+5,-8,x+4,-6,x+7+flick,-4);path(ink,x+6,-7,x+6,-6,x+8+flick,-4);
   r(x+4,-8,3,2,tie);p(x+5,-8,m.choice===1?sky:'#ffbd7f');
   path(tie,x+5,-7,x+6,-5,x+8+flick,-4)
  }
 }
 function curtain(g,x,y,choice){
  const {r,p}=g;
  if(choice===1){
   r(x-2,y,5,1,gold);r(x-1,y,3,2,gold);r(x,y-2,1,3,paper);
   p(x-1,y+2,gold);p(x+1,y+2,gold)
  }else if(choice===2){
   r(x-3,y-1,2,3,'#ff7159');r(x-1,y-1,3,3,'#ef6649');r(x+2,y,1,1,'#ffaf6a');
   r(x-1,y-1,3,1,'#ffbd95');p(x+1,y,ink)
  }
 }
 function littleBus(g,s,m,z){
  const {c,r,p,oval,line,path}=g;
  const step=round(s.offset/z),wheel=min(5,round(step*.34));
  // 先把车绳拉直，小纸箱才跟着人挪。车沿仍在同一个触点里。
  c.save();c.translate(-wheel,0);
  oval(0,0,11,2,'#1d183e58');
  const slack=step>5?-4:-2;
  path(ink,-11-step+wheel,-6,-10-round(step/3),slack,-8,-4);
  path(gold,-11-step+wheel,-7,-10-round(step/3),slack-1,-8,-5);
  const y=m.made?-13:-11;
  r(-10,y,20,11,ink);r(-9,y+1,18,9,'#c77847');r(-9,-6,18,3,'#f1a64c');
  r(-10,y,20,1,'#854047');r(-9,y,18,1,paper);
  r(-8,y+1,16,6,ink);r(-7,y+1,14,5,'#376683');p(-8,-4,'#ffcc65');
  for(const x of [-7,4]){
   oval(x+1,-1,3,2,ink);r(x,-2,3,2,'#6499a4');p(x+1+round(sin(wheel)),-2,paper)
  }
  path('#834043',-7,-5,-5,-4,6,-4);r(7,-5,2,2,paper);
  if(m.lit){
   r(-7,y+1,3,5,'#55b9b8');r(4,y+1,3,5,'#55b9b8');
   const lift=round(sin(s.t*1.8)*.7);
   r(-4,y+3+lift,7,4,paper);
   for(const x of [-4,1]){r(x,y+1+lift,2,3,paper);p(x,y+2+lift,'#f1a383')}
   p(-3,y+4+lift,ink);p(1,y+4+lift,ink);p(-1,y+5+lift,red);
   curtain(g,6,y+3,m.choice)
  }else{
   if(m.made){
    r(-7,y+1,14,5,'#519990');
    for(let u=-7;u<=6;u+=4)r(u,y+1,1,5,'#a5e2bf')
   }else line(2,y+1,2,y+6,'#f9bb64');
   curtain(g,m.made?0:-3,y+3,m.choice)
  }
  c.restore()
 }
 function grasshopper(g,m,flap){
  const {r,p,line,path}=g;
  path(ink,-5,0,-3,-3,0,0,-2,2);line(-4,0,-3,-2,gold);
  r(-4,-2,7,3,ink);r(1,-3,4,4,ink);r(-3,-1,6,1,'#9ac849');
  r(2,-2,2,2,'#dfec75');p(3,-2,ink);p(1,1,gold);
  line(-3,-1-flap,1,-1,'#e0df64');
  if(m.made)r(0,-2,1,3,'#fb5846');
  if(m.choice===1){
   line(3,-3,7,-6,'#bbdf40');line(3,-3,4,-7,'#f6f277')
  }else if(m.choice===2){
   path('#b9d446',2,-2,0,-5,-2,-5);path('#eef186',3,-3,3,-6,1,-6)
  }else{p(2,-4,gold);p(4,-4,gold)}
 }
 function reeds(g,s,m,sailing){
  const {c,r,p,line,poly,path}=g;
  for(let j=0;j<5;j++){
   const x=1+j,tip=-4+j*2+round(1.4*sin(1.7*s.t+j*.18));
   const top=-[12,16,14,18,13][j];
   line(x,-5,tip,top,ink,2);line(x+1,-5,tip+1,top,j%2?'#85b561':'#d8d95e');
   p(tip+1,top-1,'#f2ea7a')
  }
  path(ink,-7,-6,-4,-11,2,-11,6,-6);
  r(-8,-7,17,5,ink);r(-7,-6,15,6,ink);r(-6,-6,13,5,'#af6639');
  for(let v=-6;v<-1;v+=2)r(-6,v,13,1,'#edac4b');
  for(let u=-5;u<7;u+=3)line(u,-5,u+1,-2,'#ffe1a0');
  r(-8,-8,17,2,ink);r(-7,-7,15,1,'#fda341');
  if(m.lit&&!sailing){
   poly('#ffefba',-12,-4,-5,-1,4,-5,1,0,-8,0);
   poly('#ffa364',-8,-2,-3,-8,0,-2);
   c.save();c.translate(-5,-6);grasshopper(g,m,round(sin(s.t*4)));c.restore()
  }
 }
 function cutout(g,choice,shade){
  const {r,p,line}=g;
  if(choice===1){
   r(-3,-3,2,4,shade);r(1,-3,2,4,shade);r(-3,0,6,3,shade);
   r(-2,2,4,2,shade);p(-2,1,paper);p(1,1,paper)
  }else if(choice===2){
   r(0,-2,3,4,shade);r(-3,1,5,2,shade);r(-2,3,3,1,shade);p(1,-1,paper);
   line(3,0,4,0,'#ff8a38');line(-3,2,-4,0,shade)
  }else{
   r(-1,-2,3,3,shade);line(-2,2,2,2,shade);r(-1,1,3,3,shade)
  }
 }
 function scrap(g,s,m){
  const {r,p,c,glow,line}=g;
  for(let j=0;j<3;j++){
   const x=-9+j%2,y=-3-2*j;
   r(x,y,18,3,ink);r(x+1,y+1,16,1,'#eec590')
  }
  r(-6,-7,2,7,red);r(-6,-6,1,5,'#ffaa67');
  for(let k=0;k<3;k++)line(-4+k,-6,-4+k,-3,k===1?paper:'#ec9f4f');
  c.save();c.translate(3,m.lit?-14:-10);
  if(m.lit){
   glow(0,0,16,'#ffcc6bda');r(-1,3,2,6,ink);r(-1,3,1,6,gold);
   r(-5,-5,11,10,'#ffed96')
  }else if(!m.made){
   r(-6,-5,12,10,ink);r(-5,-4,10,8,paper);r(-5,3,10,1,'#da9a6e')
  }else{
   r(-1,3,1,5,'#7a443e');r(-5,-4,10,8,'#614565')
  }
  if(m.choice||m.made||m.lit)cutout(g,m.choice,m.made&&!m.lit?paper:ink);
  else{r(-3,-2,5,1,'#b47762');r(-3,0,3,1,'#9b6b66');p(3,2,red)}
  c.restore()
 }
 function carry(g,id,s,m,i){
  const {r,p,line,path}=g;
  if(id==='castTea')kettle(g,s,m);
  if(id==='castCart'){
   if(i===1){
    r(1,-2,3,5,'#f7bf6a');r(1,-1,3,3,'#e15356');r(0,3,5,1,ink);
    if(s.work>.9)path(paper,3,1,5,-1,8,-2)
   }else{r(0,0,4,2,'#e77057');r(2,0,1,2,paper)}
  }
  if(id==='castReed'&&!m.lit)grasshopper(g,m,round(sin(s.t*6)));
  if(id==='castPrint'){
   if(i===1){
    const spread=1+round(1+sin(s.t*5));
    r(0,0,4,3,ink);p(1,1,red);p(2,1,gold);
    line(2,1,6,-spread,sky);line(2,0,6,spread,paper)
   }else if(i===0){
    line(-1,-4,3,2,ink,2);line(-1,-4,3,2,gold);p(-1,-4,red)
   }else{
    r(0,1,5,3,ink);r(0,1,4,2,'#7096b9');r(4,0,2,4,gold);
    if(m.lit&&s.work>.8)r(5,1,3,2,paper)
   }
  }
 }
 function drawPerson(c,visit,e){
  const {person,site,i}=visit,{id}=person;
  const {x,y,side,z}=site,g=W.ink(c),s=movement(e.t,e.still,site,i,person.pace);
  const m=detail(person,i,e.flags);
  m.open=i!==1||m.made;m.lit=i===2&&m.helped;
  const rim=e.phase==='night'?sky:e.phase==='morning'?paper:'#ffbf84';
  c.save();c.translate(x,y);c.scale(side*z,z);
  if(id!=='castCart')g.oval(0,0,11,2,'#1d183e58');
  if(id==='castTea')teaStand(g,s,m);
  if(id==='castCart')littleBus(g,s,m,z);
  if(id==='castReed')reeds(g,s,m,e.flags.sailingPaper);
  if(id==='castPrint')scrap(g,s,m);
  c.save();c.translate(-16-s.offset/z,0);
  g.oval(0,-1,8,2,'#24183665');g.oval(0,-1,5,1,'#22163777');
  if(s.turn)c.scale(-1,1);
  c.translate(...figure(g,id,s,rim));
  carry(g,id,s,m,i);
  c.restore();c.restore();
  // 黄伞孩子已放船时，草虫跟原来的船一道走，岸上不再多摆一只。
  if(id==='castReed'&&m.lit&&e.flags.sailingPaper){
   const t=e.still?5:e.t;
   c.save();c.translate(254+round(t*12%144),224+round(4*sin(t)));
   grasshopper(g,m,1);c.restore()
  }
 }
 let crossing;
 function paint(c,e){
  if(e.people===false)return;
  const visit=locate(e.name,e.phase);
  if(!visit)return;
  const {y,z,bounds}=visit.site;
  // 自由行走可能穿过摊前。只在两人交错时，从这一层扣掉前方玩家的轮廓。
  if(!e.noActor&&e.y>=y-6*z&&e.y<=y+32*z&&e.x>=bounds[0]-9*z&&e.x<=bounds[2]+9*z){
   crossing??=W.paperCanvas();
   const q=crossing.getContext('2d');
   q.clearRect(0,0,480,270);drawPerson(q,visit,e);
   q.save();q.globalCompositeOperation='destination-out';
   W.actor(q,e.x,e.y,{...e,look:'hero'});
   q.restore();c.drawImage(crossing,0,0)
  }else drawPerson(c,visit,e)
 }
 W.streetCast={spots,paint,familiar,present:id=>locate(W.env().name,W.env().phase)?.person.id===id}
})();
