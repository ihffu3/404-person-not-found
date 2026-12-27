'use strict';
// 南门的夜市和庙会：店名会变，碗沿上的蓝圈和风里那颗星星留得久。
(()=>{
 const W=window.QCWorld,{button:b,main,row,slip,prop,board,walkTo,flags:f}=W;
 const dismiss=()=>b('resume','起身');
 W.pack.coupon=['一张旧面券','缺了半个角，背面写着「给第四个人」。'];
 W.pack.starcandy=['能透光的糖星','师傅把一根细线熬进了糖里。往灯上挂，影子刚好是一颗星。'];
 function voucher(){
  const from=f().ate||W.earned('stl');
  W.pop('蓝棚下的食客',slip(from?'「芦花伯说你认得那几只白杠凳。坐，面券给你，趁热。」':'「我们三个人来，每回都要多摆一只碗。这张券留给最后到的，你帮我交给面摊？」')+
   row(main('takeSoup',W.has('coupon')?'拿出面券':'接过面券'),b('look:ndl','面券上的四个字'),dismiss()))
 }
 W.handlers.takeSoup=()=>{
  W.pickup('coupon',true);
  W.pop('一张剪角的面券','<div class="rvCoupon"><b>南门　·　凭券用面</b><span>留给第四个人</span></div>'+
   row(main('resume','拿好，去面摊'),b('seek:ndl','过去坐下')))
 };
 W.handlers.cashSoup=()=>{
  if(!W.has('coupon'))return;
  f().carry='';W.remember('usedCoupon');W.hud();Q.audio?.spoon?.();
  W.tell('ndl','就这家　·　多一副碗筷','老板把一只青花碗倒扣在托盘最里边。「还差位朋友。先替他占个座？」','第四个人坐下了。你看，靠里的碗沿还留着他画的蓝线。')
 };
 function order(){
  if(f().carry==='coupon'&&!f().usedCoupon){
   W.pop('就这家',slip('老板往桌上搁了三双筷子。你手上那张券的剪口，正好能对上他身后那本账。')+row(main('cashSoup','把面券递给老板'),b('game:ndl','先看看菜单')));return
  }
  W.tell('ndl','蓝棚面摊',f().ate?'「蓝边碗？芦花伯喊你来的吧。浇头在左边挑。」':'三个人的桌子，怎么摆了四只碗？掀开蓝布看看他家的规矩。','上次那只花碗还在。它的主人后来坐到了你旁边。',b('seek:guest','问问食客'))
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
   if(!e.flags.usedCoupon)return;
   const {oval,r}=W.ink(c);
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
