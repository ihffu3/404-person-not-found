'use strict';
// 南门的夜市和庙会：店名会变，碗沿上的蓝圈和风里那颗星星留得久。
(()=>{
 const W=window.QCWorld,{button:b,main,row,slip,prop,board,walkTo,flags:f}=W;
 const dismiss=()=>b('resume','起身');
 const inscription='留给第四个人';
 W.pack.coupon=['剪角面券','2012 年南门夜市。背面手写着「'+inscription+'」。'];
 W.couponInBag=()=>W.has('coupon')&&!f().usedCoupon&&!S.tasks.ndl?.done;
 W.fileCoupon=()=>{
  if(!W.couponInBag())return false;
  if(f().carry==='coupon')f().carry='';
  f().usedCoupon=true;
  return true
 };
 W.pack.starcandy=['能透光的糖星','师傅把一根细线熬进了糖里。往灯上挂，影子刚好是一颗星。'];
 function voucher(){
  if(S.tasks.ndl?.done){
   W.pop('蓝棚下的食客',slip('「三个人的面吃完了，第四个人那只花碗也包好了。你瞧，报纸上还沾着汤呢。」')+
    row(main('reply:ndl','读拼桌的回信'),dismiss()));return
  }
  if(f().usedCoupon){
   W.pop('蓝棚下的食客',slip('「券已经夹在老板的账本里了。去看看他怎么摆那四只碗？」')+
    row(main('seek:ndl','去蓝棚面摊'),dismiss()));return
  }
  const from=f().ate||W.earned('stl');
  W.pop('蓝棚下的食客',slip(from?'「芦花伯说你认得那几只白杠凳。还认得这张旧面券吗？拿给老板看看。」':'「那年就来了三个人，桌上倒有四只碗。这张旧券你帮我拿给老板看看？」')+
   row(main('takeSoup',W.has('coupon')?'拿出面券':'接过面券'),b('look:ndl','查旧面券的来历'),dismiss()))
 }
 W.handlers.takeSoup=()=>{
  if(f().usedCoupon||S.tasks.ndl?.done)return;
  W.pickup('coupon',true);
  W.pop('一张剪角的面券','<div class="rvCoupon"><b>南门夜市　·　2012</b><span>'+inscription+'</span></div>'+
   row(main('seek:ndl','拿好，去面摊'),b('resume','先收进挎包')))
 };
 W.handlers.cashSoup=()=>{
  if(!W.fileCoupon())return;
  persist(false);W.redraw();W.hud();Q.audio?.spoon?.();
  W.tell('ndl','就这家　·　多一副碗筷','老板把旧券夹回账本。「那天总共只下了三碗面。你猜，第四只碗怎么走的？」','老板翻开账本。面券旁边，画了一只花碗。')
 };
 // 蓝边碗是芦花伯借来盛面的那只，和拼桌券上的第四只、客人挑的花碗分开放。
 function tea(c,sip=-1){
  const {r,line,poly,oval,rand}=W.ink(c,72);
  const ink='#291f3c',blue='#285092',ivory='#fff4cc',mint='#70b576';
  r(0,0,272,103,'#9c4940');
  for(let y=0;y<103;y+=23){r(0,y,272,2,'#522c41');r(0,y+2,272,1,'#e59558')}
  for(let i=0;i<102;i++)r(rand(267),rand(100),4+rand(16),1,i%3?'#6b324659':'#fff2ad46');
  // 棚里的蓝印粗布，缝边的线有两处打了结。
  r(17,0,94,103,'#25426a');r(20,0,88,103,'#3d6584');
  for(let j=0;j<15;j++)for(const x of [23,26,101,104])r(x,7*j,1,4,'#ffdda1');
  for(let j=0;j<7;j++)for(let i=0;i<4;i++){
   const x=36+i*18+j%2*7,y=j*17+2;
   r(x-2,y,5,1,'#7ab0a7');r(x,y-2,1,5,'#9ed6b8')
  }
  // 红搪瓷壶，提梁、木柄、壶口和一线茶水。
  oval(58,45,39,15,'#27193690');
  for(const [y,rx,ry,col] of [[28,33,27,ink],[27,31,25,'#b73d3c'],[22,29,21,'#ed6941'],[20,24,15,ink],[20,21,13,'#9d2b31']])oval(56,y,rx,ry,col);
  poly(ink,77,21,103,25,113,39,111,44,79,41);
  poly('#ef6043',79,24,102,27,111,39,110,42,79,38);
  line(89,27,100,28,'#ffb25f',2);
  oval(110,41,5,4,ink);oval(110,41,3,2,'#e48d3c');
  for(let j=0;j<2;j++){line(32,24+j,41,4+j,ink,3);line(72,4+j,79,23+j,ink,3)}
  r(39,0,36,11,ink);r(41,2,32,6,'#96513f');r(43,2,27,2,'#f4a454');
  oval(55,20,10,5,'#6d2239');oval(55,18,7,4,ink);r(52,16,6,1,'#ffcc89');
  oval(170,83,63,14,'#2a143c88');
  for(const [y,rx,ry,col] of [[66,55,29,ink],[64,52,29,'#929ec2'],[62,52,28,ivory],[59,53,25,blue],[55,54,23,ink],[54,52,22,ivory],[54,49,19,blue],[54,47,17,ivory],[56,44,14,'#b3552f'],[54,42,12,'#df8134']])oval(164,y,rx,ry,col);
  for(let i=0;i<7;i++)r(139+i*8,58+Math.sin(i)*2,4,1,'#ffd66f');
  if(sip<0){
   line(110,41,138,52,'#ad5737',3);line(110,41,138,52,'#ffbc46',2);
   oval(139,54,10,3,'#f69a3d');r(138,54,8,1,'#fee78c');r(130,52,3,1,ivory)
  }else{
   const h=Math.round(sip*6),w=Math.round(sip*15);
   oval(164,54,47,17,ivory);
   oval(164,53,44,14,'#dab584');oval(164,54,41,13,'#efd6a4');
   oval(164,56+h,43-w,14-h,'#9f502a');oval(164,54+h,41-w,12-h,'#d5792e');
   r(146+w,56+h,11,1,'#ffdd7d');r(159+w,56+h,4,1,'#ffdd7d');
   r(134,48,5,2,'#d6843d');r(138,48,3,1,'#ffe2a0')
  }
  const drift=Math.round(Math.max(0,sip)*6);
  for(const [x,y] of [[173-drift,53+drift],[187-drift,48+drift*2],[180-drift,57+drift]]){
   oval(x,y,7,3,'#254646');oval(x,y-1,6,2,mint);line(x-3,y,x+5,y-2,'#b8e990')
  }
  for(let i=0;i<4;i++)line(169+i*4,87,171+i*4,84,blue);
  for(let i=0;i<2;i++){
   line(224+i*8,92,246+i*8,18,ink,4);line(225+i*8,92,247+i*8,18,'#ffb15a',2);
   line(246+i*8,22,243+i*8,30,'#c73738',2)
  }
 }
 const handBack=()=>W.bowlDue()?main('giveBowl','把蓝边碗交给桂姨'):'';
 W.handlers.giveBowl=()=>{
  const stall=S.river.scene==='market';
  if(S.guest||practice||!W.bowlDue()||!stall&&!(W.streetCast?.present('castTea')&&!W.panel.hidden&&W.panel.querySelector('[data-w=giveBowl]')))return;
  if(f().carry==='broth')f().carry='';
  W.remember('bowlHome');W.hud();Q.audio?.spoon?.();
  serveTea(stall,false)
 };
 function serveTea(stall,sipped){
  const label=sipped?'喝过的蓝边碗，茶浅了一截，三片薄荷漂到了一处。':'蓝边碗回到茶壶旁。桂姨往茶里添了三片薄荷。';
  W.pop(stall?'南门蓝棚　·　桂姨':'桂姨　·　送凉茶',`<canvas class="rvSupper" width="272" height="103" role="img" aria-label="${label}"></canvas>`+
   slip(sipped?'你坐了一会儿。碗边沾了一小圈茶渍，刚好压住那道蓝线。桂姨把壶往你这边推了推。':
    '桂姨接过碗，往里斟了半碗凉茶。「芦花伯借走那天，壶里的薄荷才冒芽。你看，都能摘了。」')+
   row(sipped?main('resume','起身'):main('sipMint','坐下喝口茶'),!stall?'':f().carry==='coupon'&&W.couponInBag()?b('cashSoup','再把面券递给老板'):
    W.earned('ndl')?b('reply:ndl','读拼桌的回信'):b('game:ndl','看看今晚的菜单')));
  const canvas=W.panel.querySelector('.rvSupper'),c=canvas.getContext('2d');
  if(!sipped||W.still()){tea(c,sipped?1:-1);return}
  const start=performance.now();
  function drink(now){
   if(!canvas.isConnected||W.panel.hidden)return;
   const t=Math.min(1,Math.max(0,(now-start)/620));
   tea(c,1-(1-t)**2);
   if(t<1)requestAnimationFrame(drink)
  }
  drink(start)
 }
 W.handlers.sipMint=()=>{
  if(f().bowlHome&&!W.panel.hidden&&W.panel.querySelector('[data-w=sipMint]'))serveTea(S.river.scene==='market',true)
 };
 function order(){
  if(f().carry==='coupon'&&W.couponInBag()){
   W.pop('就这家',slip('老板往桌上搁了三双筷子。你手上那张券的剪口，正好能对上他身后那本账。')+row(main('cashSoup','把面券递给老板'),handBack(),b('game:ndl','先看看菜单')));return
  }
  if(W.bowlDue()){
   W.pop('蓝棚面摊',slip('桂姨把壶嘴转了个向，给你腾出块干地方。「咦，芦花伯那碗面吃完啦？」')+
    row(handBack(),W.earned('ndl')?b('reply:ndl','读拼桌的回信'):b('game:ndl','先看看菜单'),b('seek:guest','问问食客'),dismiss()));
   return
  }
  W.tell('ndl','蓝棚面摊',f().bowlHome?'「蓝边碗搁壶边了。今晚来碗什么面？」':'三个人的桌子，怎么摆了四只碗？掀开蓝布看看他家的规矩。','「那只花碗，你们包得可仔细。走前还问我讨了两张旧报纸。」',b('seek:guest','问问食客'))
 }
 W.addPlace('market',{title:'南门 · 蓝棚底下',area:2,phase:'dusk',date:'傍晚　 /　灯刚亮',keys:['ndl','mrb'],sound:'spoon',
  spots:[
   prop('ndl','蓝棚面摊',order,{story:true}),
   board('mrb','洗衣店的孙女','外公那两颗玻璃球，一黄一蓝。你能把两颗都留在格子里吗？','黄的在这儿，蓝的也在。难怪那年外公忽然学起了削铅笔。','石板上的弹珠'),
   prop('wash','洗衣店门牌',()=>W.examine('晒过太阳的纸牌','前门收衣服，后门拿衣服。'+(S.tasks.mdr?.step===4?'门牌上晃过一辆小车，是隔壁又在放灯片了。':'后门对着修理铺。'),main('work:kpsTag','认一认晾衣牌')+W.road('worklight','去夜修铺看双窗机'))),
   prop('sew','借针摊',()=>W.examine('针匣上的画','碗要配桌子，凳子也配个坐垫吧。花样你来挑。',main('work:sew','绣一块坐垫'))),
   prop('guest','等人的食客',voucher),
   walkTo('fair','穿过南门逛庙会')
  ],
  overlay(c,e){
   const {oval,r}=W.ink(c);
   if(e.flags.bowlHome){
    oval(369,108,10,3,'#341f49');oval(369,105,9,5,'#fff3db');r(363,108,13,1,'#2554a9');
    oval(369,103,10,3,'#22386a');oval(369,103,8,2,'#f6dc9f');oval(369,103,6,1,'#c56131');r(371,102,3,1,'#528333')
   }
   if(!e.flags.usedCoupon&&!(e.flags.got_coupon&&e.tasks?.ndl?.done))return;
   oval(337,141,7,2,'#633845');oval(337,138,7,4,'#fde0a7');
   oval(337,136,7,2,'#213764');oval(337,135,6,1,'#eab676');
   r(332,139,11,1,'#32557b')
  }
 });
 function fire(){
  const have=f().carry==='starcandy'&&!f().hungSugar;
  W.pop('庙会试灯',slip(have?'那颗星的挂绳正好绕过灯轴。把灯慢慢转起来。':f().hungSugar?'灯底下多了一颗琥珀色的星，跟着歪头猫晃啊晃。':'先转一转。六面纸门里，有一只歪头猫替眼镜铺看摊。')+
   row(have?main('hangSugar','挂上糖星'):'',W.challenge('ltn'),W.original('ltn')))
 }
 function paintSugar(c,x,y,s=1){
  const {poly,r,p,glow}=W.ink(c);
  const pts=[];
  for(let i=0;i<10;i++){const a=Math.PI*i/5-1.57;pts.push(x+Math.cos(a)*(i%2?4:8)*s,y+Math.sin(a)*(i%2?4:8)*s)}
  glow(x,y,15*s,'#ffe76a8e');poly('#983442',...pts);poly('#ffb646',...pts.map((v,i)=>v+(i%2?-1:0)));r(x-3*s,y-2*s,4*s,s,'#fff89a');p(x+2*s,y+2*s,'#fff3a6')
 }
 W.handlers.hangSugar=()=>{
  if(!W.has('starcandy'))return;
  f().carry='';W.remember('hungSugar');W.hud();Q.audio?.door?.();
  W.pop('灯下的星',slip('灯一转，桌上落了一圈小小的光。卖糖的师傅冲你比了个拇指。')+row(main('resume','看它转一圈'),b('game:ltn','换一张灯片')),'rvLow')
 };
 W.handlers.sugarStar=()=>{
  W.pickup('starcandy',true);
  W.pop('刚拉好的糖星','<canvas class="rvSupper" width="180" height="48" aria-label="糖丝绕成的一颗五角星" role="img"></canvas>'+
   row(main('resume','拿去灯下'),b('seek:ltn','走向走马灯')));
  const c=W.panel.querySelector('canvas').getContext('2d'),{r,label}=W.ink(c);
  r(0,0,180,48,'#57284b');paintSugar(c,40,24,2);label('别让它化了',116,24,12,'#ffdd8b')
 };
 W.addPlace('fair',{title:'南门庙会',area:2,phase:'night',date:'入夜　 /　试灯',keys:['ltn','tos','lio'],sound:'door',
  spots:[
   prop('ltn','走马灯',fire,{story:true}),
   board('tos','竹圈摊主','套中的青蛙归你。那只巴掌大的凳子要是有人认得，让他来叫我。','下次坐后排看电影，记得把你套走的那件带上。','扔一只竹圈'),
   board('lio','狮头里的小伙子','「我跟着他走。」「可我只看见你的脚跟！」你来试试，两个人能不能一块儿把狮子带出城门。','你们选的狮衣还挂在城门口，孩子们都抢着要钻。','南门醒狮'),
   prop('toy','玩具铺',()=>W.examine('签收单 · 玩具医院','柜子底下有一只缝过两遍的耳朵。小客人想请你修件旧玩具。',main('work:cln','打开工具箱'))),
   prop('sugar','卖糖的师傅',()=>W.pop('卖糖的师傅',slip(f().hungSugar?'「你看，天上也有一颗。那边家属楼今晚有人在数星星。」':'「这颗算我请。挂在灯下好看，要是放在口袋里呀，可就化了。」')+
    row(f().hungSugar?W.road('roof','去天台看星星',true):main('sugarStar','接过一颗糖星'),b('work:tgm','拼一张糖纸'),b('resume','回庙会')))),
   walkTo('market','去蓝棚')
  ],
  overlay(c,e){
   if(!e.flags.hungSugar)return;
   const {line}=W.ink(c),a=82+(e.still?0:Math.round(3*Math.sin(e.t*2.2)));
   line(82,116,a,133,'#f99252');paintSugar(c,a,136)
  }
 })
})();
