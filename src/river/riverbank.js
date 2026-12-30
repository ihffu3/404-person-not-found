'use strict';
// 江面电台。取带卡只调出母带；公开的船钟和需来函才能听的尾段始终分开。
(()=>{
 const W=QCWorld,{prop,board,walkTo,main,button:b,row,road,slip,flags:f}=W;
 const web=(id,title)=>main('page:'+id,title);
 const post=(id,title)=>b('work:'+id,title);
 const back=()=>b('resume','再逛逛');
 const call=(who,msg,...buttons)=>W.pop(who,slip(msg)+row(...buttons),'rvLow');
 const known=()=>S.clues.catalog;
 W.pack.shade=['纸灯罩','巡夜人教我把旧节目表卷成一个筒。对着水面，就能遮住街灯的倒影。'];
 W.pack.ribbon=['半截蓝风尾','风旗上拆下来的。系在风筝上，看看江面哪一层的风稳。'];
 function vault(){
  if(!known()){
   if(f().cabinet==='noise'||f().readNoise||hasRead('blue')){
    call('取带柜　/　旧电台','蓝单还在。拿封套上的机位和日期对一下。',web('blue','拿出蓝单 26 ↗'),b('page:deck','先校船钟 ↗'),back());return
   }
   const lock=owns(W.maps,'archive')?road('archive','去 3 号柜找实物'):'';
   call('取带柜　/　旧电台','两个纸袋都写着「北栈」。值班员留了张条，先查冲印店的复写联。',web('register','翻资料室清册 ↗'),lock,b('page:deck','先校船钟 ↗'));return
  }
  if(!W.has('spool'))W.pickup('spool',true);
  W.pop('开柜凭证　/　26','<div class="rvCoupon"><b>后窗　B-02</b><span>原带留馆　·　数字副本</span></div>'+
   slip(f().onDesk?'纸袋空了。右盘上就是后窗那卷。':S.clues.sync?'两声钟已经校好，桌上还留着上次的标记。':'左盘是当年放映的十秒，右盘还绕着试机的空带。')+
   row(f().onDesk?main('seek:deck','回双盘机'):S.clues.sync?web('deck','回到校时台 ↗'):main('drawTape','插卡，把乙卷装上右盘'),b('page:blue','重看封套 ↗')))
 }
 W.handlers.drawTape=()=>{
  if(!known()||!W.has('spool'))return;
  f().carry='';W.remember('onDesk');W.hud();Q.audio?.tapeSwitch?.();
  call('乙卷　/　B-02','右盘转了小半圈。指针一连跳了两次。',main('seek:deck','到机器前坐下'),back())
 };
 // 回放台的两点记号只接灯泡。现场没有将私人音轨接到广播的开关。
 function marked(f){
  return f.frameLatch===true&&f.frameKnock===true&&f.frameReply===true&&Q.mayRewind(S)
 }
 W.handlers.studioLamps=()=>{
  if(W.current()!==W.maps.studio||!marked(f())||!W.panel.querySelector('[data-w=studioLamps]'))return;
  W.remember('quietLamps',!f().quietLamps);W.dismiss();
  W.note(f().quietLamps?'先亮左灯，再亮右灯。喇叭里一声也没有。':'值机员替你拔下了灯线。')
 };
 function lamps(c,e){
  const cue=Q.recoveredCues(),gap=cue[3][0]-cue[2][0];
  const {r,oval,panel,glow}=W.ink(c);
  panel(146,80,42,11,'#3e3751','#ba805c','#472644');
  r(158,85,18,1,'#dfbd78');
  for(const i of [0,1]){
   const x=153+28*i;
   const bright=e.still||((e.t+4-gap*i)%4)<.5;
   const color=i?'#7bfff4':'#ffd155';
   oval(x,85,5,5,'#28183c');
   if(bright)glow(x,85,17,color+'b0');
   oval(x,85,3,3,bright?color:i?'#447a81':'#ac6342');
   r(x-1,83,2,2,bright?'#fffcd7':'#ddad8a')
  }
 }
 function deck(){
  const c=S.clues;
  if(!known()){
   const read=f().cabinet==='noise'||f().readNoise||hasRead('blue');
   call('双盘机','十秒江面，两声船钟。画面到这儿黑了。',read?web('blue','核对蓝单 26 ↗'):main('seek:tape','去取带柜'),b('page:deck',c.sync?'回到校时台 ↗':'先校两声船钟 ↗'));return
  }
  const ready=Q.mayRewind(S),canHear=Q.tapeCleared();
  const need=Q.tapeMissing();
  const missing=need&&need.target!=='deck'?b('page:'+need.target,need.label+' ↗'):'';
  const line=ready?'布条上多了两道铅笔印。只交本人。':!c.sync?'两台机器开机的时间不一样。':canHear?'放映带已经走完。乙卷的右盘还在转。':'船钟对齐了。后段还贴着封条。';
  call('广播室　/　双盘机',line,web('deck',ready?'看剪辑单 ↗':c.sync?'回到成片断点 ↗':'比对两次船钟 ↗'),missing,marked(f())?b('studioLamps',f().quietLamps?'关掉试灯':'照着两道印子试灯'):'',!f().onDesk&&!c.sync?b('seek:tape','看取带柜'):back())
 }
 W.addPlace('studio',{title:'江面电台',area:4,date:'沿江大楼　 /　深夜',phase:'night',keys:['wth','cbx'],sound:'tapeSwitch',
  focus:r=>r.flags.visit?null:known()&&!S.clues.cut?f().onDesk||S.clues.sync?'deck':'tape':null,
  spots:[
   board('wth','值机室窗台','下课铃只响过一遍。三个人同时伸出手去，有人摸到水，有人接到了雪。','收音机上那三只玻璃罐，贴的是你给它们分的天气。','窗台气象站'),
   prop('deck','双盘机',deck),
   prop('speaker','夜班值机员',()=>call('值机员　/　老喻',S.clues.cut?'「那天话筒都关了。没想到还有另一部机器在转。」':W.earned('nct')?'「饼干盒里的雨声，听着比外面的还真。给你留了个夜班。」':'「听个响，你就知道是哪儿的船。丁师傅拿来的，画面不清，搁在杂声里了。」',b('seek:tape','找带子'),post('nct','给深夜剧场配雨声'),post('spn','排一段水位播报'),road('signalroom',S.tasks.eht?.ticket?.length===5?'隔壁的夜车又亮了':'隔壁有个五分钟站'))),
   prop('tape','取带柜',vault),
   board('cbx','电话筒那头','「我这头听得到开饭铃。你呢？别挂，听听月亮被谁咬掉了一口。」','电话亭多出三张月牙卡。女儿给每一张都画了条长脖子。','公用电话亭'),
   walkTo('bank','下楼去江堤')
  ],
  overlay(c,e){
   if(e.flags.quietLamps&&marked(e.flags))lamps(c,e);
   if(!e.flags.onDesk)return;
   const {p,glow,r}=W.ink(c),t=e.still?0:e.t;
   r(165,174,27,9,'#d3edee');r(166,181,21,1,'#6db0c7');
   for(let i=0;i<4;i++)r(169+i*5,176,2+i%2,4,'#344465');
   for(let i=0;i<2;i++){
    const x=145+48*i;
    p(x+12*Math.sin(2*t),111+12*Math.cos(2*t),'#fee6af');
    glow(x,111,11,'#e9aa5c73')
   }
  }});
 function moon(){
  if(f().moonShade){
   call('筒里那一小片水',W.earned('fly')?'水里落了两只星星。铃铛一响，它们又飞起来了。':'月亮跟着水摇。旁边两点小光，一前一后，偏偏逆着水走。',main('seek:fly','顺着光找过去'),back());return
  }
  call('月影',W.has('shade')?'把纸筒贴到眼前，江岸的灯就进不来了。':'街灯太亮了。月亮旁边像有两个小点，眨眼就看不清了。',W.has('shade')?main('screenMoon','用纸筒挡住路灯'):main('seek:lamp','到路灯下找找'),back())
 }
 W.handlers.screenMoon=()=>{if(W.has('shade')){W.remember('moonShade');W.dismiss();W.note('灯影暗了。两点光贴着水草往西飞。')}};
 W.handlers.rollShade=()=>{W.pickup('shade',true);W.dismiss();W.note('卷好纸筒。江上的月亮有几个影子？')};
 W.handlers.streamer=()=>{W.pickup('ribbon',true);W.dismiss();W.note('蓝布条顺着江风指向放风筝的人。')};
 W.addPlace('bank',{title:'西塘江堤',area:4,date:'西塘　 /　乘凉夜',phase:'night',keys:['fly','jog'],water:.45,
  spots:[
   prop('fly','水草里的光',()=>W.tell('fly','少年宫的车铃',f().moonShade?'「原来你也看见了。前面那颗亮一拍，后面那颗就要跟上。」':'「桥上的车都停了，水草里还有两只小车铃在打拍子。」','一串小绿灯领着骑车的孩子回家。',b('seek:moon','看看水里的月亮')),{story:true}),
   prop('moon','月影',moon),
   prop('lamp','街灯下的节目单',()=>call('巡夜人','他摘下昨夜的节目单。「卷个小筒，靠水那面看得清楚些。」',main('rollShade','卷成遮光筒'),road('studio','跟他去电台'))),
   board('jog','西塘听友会','「刚跑过的那拨，最后一个还穿着白背心。跑完把灯留给他。」','茶亭边多了两盏红灯。最慢的那个人也喝上了茶。','借背心'),
   prop('tea','歇脚茶亭',()=>call('茶亭老板',W.earned('jog')?'「还差你这一杯，别客气。广播室的门还开着。」':'「他们沿亮灯那边跑，背心传到最后一个身上，我就开茶。」',road('studio','上楼去电台',true),b('look:juk','茶室借半首歌'),b('seek:jog','等他们跑回来'),road('marsh','去白鹭汀看鸟'))),
   walkTo('bridge','走上江桥')
  ],
  overlay(c,e){
   if(!e.flags.moonShade)return;
   const {r,p,glow}=W.ink(c),t=e.still?1.8:e.t;
   for(let i=0;i<2;i++){
    const x=113+31*Math.cos(t*.8-i*.68),y=125+6*Math.sin(t*2+i);
    glow(x,y,6,'#c6f08f88');p(x,y,'#fcffb2');r(x-1,y+4,3,1,'#b3e596')
   }
  }});
 W.addPlace('bridge',{title:'江桥风口',area:4,date:'西塘　 /　傍晚',phase:'dusk',keys:['cho','ktf'],water:.47,
  spots:[
   board('cho','后排的同学','「别一听见前排响就抢，我的铃铛也想来一下。」','他们又骑过来一遍。最后一声从你身后响起来。','车铃合唱团'),
   prop('ktf','风筝线轴',()=>W.tell('ktf','江边放线的人',W.has('ribbon')?'「蓝条被吹平了。把这三只送到一块，才看得出形状。」':'「云上有三点红，你看是鱼尾巴，还是燕子的翅膀？」','风筝停在一股稳风上，线轴自己转起来了。',b('seek:wind','看看风旗')),{story:true}),
   prop('boat','船尾的信袋',()=>call('江心小船','邮差骑车来的时候，船已经靠好了。「你画哪一岸？」',main('seek:post','去桥头邮筒'),road('bank','下桥看萤火虫'))),
   prop('post','桥头邮筒',()=>call('投递口　/　各画一岸',W.earned('pcd')?'对岸的回片已经到了。你们画的两片江水，隔着邮戳接在一起。':'左边留给你。右边寄给从另一扇窗看江的人。',main('work:pcd',W.earned('pcd')?'取出拼好的画':'铺开一张明信片'),b('look:pcd','翻翻来信'))),
   prop('wind','风旗',()=>call('两层风','桥面这层往西，桥顶那层往东。旗子缝边挂着一截退了色的蓝布条。',main('streamer','系在手腕上'),b('seek:ktf','试放风筝'))),
   walkTo('studio','去江面电台')
  ]});
})();
