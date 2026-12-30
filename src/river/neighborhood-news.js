'use strict';
// 一封已收到的信，在另一条街上多留下一件东西。实物和近况都不占楼、不给第二份奖。
(()=>{
 const W=window.QCWorld;
 const news=[
  {
   key:'abc',link:'raceScraps-5',who:'三块五',where:'kiosk',at:[405,218],to:[363,202],face:'right',
   title:'手掌地图',turn:['摊开手掌','把小指折回去'],
   look:[d=>'手掌图上，食指的小桥通进折缝。桥边画着'+(['一支短铅笔','一块双色橡皮','一把三角板'][d.piece]||'一支短铅笔')+'，跟纸巷里一样。','沿着小指走到底，一扇方格窗。底下用铅笔写着「送书的走这边」。'],
   say:'来问路的小孩隔着玻璃举了五根手指头。我数到第三份晚报，才瞧见他食指上画着座桥。'
  },{
   key:'nct',link:'nctClip',who:'小半卷',where:'screen',at:[101,200],to:[116,222],face:'left',local:true,
   title:'饼干铁盒',turn:['把盒子放斜','慢慢放平'],
   look:['放映机脚边多了个饼干盒，七粒黄豆摊在铁皮上。盖子里衬着一块小绒布。','豆子顺着斜面滚进绒布里。一粒慢了半拍，单独敲了一下盒沿。'],
   say:'跟电台学了摇豆子。排下雨那段，后排有个孩子举手，能不能小一点？他想听见人家开门。现在归他摇。'
  },{
   key:'cnr',link:'hutcoin-2',who:'外八字',where:'rink',at:[403,244],to:[363,218],face:'right',
   title:'黄鞋脚印',turn:['把鞋尖转朝前','照原样摆回去'],
   look:[d=>'两只黄鞋印脚尖相对。纸垫背面透出半寸广告，角上盖着「'+(['存样 · 停售','旧刊留底','此款过期'][d.mark]||'旧刊留底')+'」。','鞋尖并排朝前。两个鞋跟各留了四个小圆点，轮子正好坐进去。'],
   say:'借了张旧广告的复印件，反过来描一遍就有一双。最小那个每回脱完都喊我，今天头一次自己把鞋摆齐了。'
  },{
   key:'kal',link:'umbRound-9',who:'值班员小汪',short:'小汪',where:'archive',at:[262,68],to:[258,151],local:true,
   title:'窗闩上的花',turn:['拨一下彩线','让花合起来'],
   look:[d=>'窗闩上也挂了一朵伞铺的小花。'+['雨蓝','茶黄','藤紫'][d.kept?.pal??0]+'色的六片花瓣合得紧紧的。','花瓣一瓣隔着一瓣，灯光从中间漏出去，在窗外的墙上开了朵亮花。'],
   say:'照送报师傅车把上那朵花，我也做了一朵。他来了我就拨开花瓣。他知道我看见了，不按铃。屋里有俩孩子在看书。'
  },{
   key:'wve',link:'wvePage',who:'卷线卡',where:'cabin',at:[375,219],to:[332,222],face:'right',local:true,
   title:'两头的书签',turn:['把带尾搭到右页','收回带尾'],
   look:[d=>'船上的《裁缝过江》夹着条新书签。'+Q.weaving.palettes[d.palette]+'，两股线刚好压住左页的裙角。','一条带子搭住了两个结尾。右边的花卷上多了一粒铅笔点的芝麻。'],
   say:'照你织的花样又织了条长的。借书的俩人，一个要夹裙子，一个要夹花卷。船靠岸了还在那儿一人攥着一头。'
  },{
   key:'pen',link:'weather',who:'小满格',where:'stadium',at:[103,63],to:[179,209],
   title:'两面风旗',turn:['升起下面那面','降回棚檐边'],
   look:[d=>'两面旗，一高一低，旗尖各指一头。跟冰棍车那张合影用的一样，都是「'+(['红格布','蓝条纹','小黄鸭'][d.flag]||'红格布')+'」。','升过棚顶，两面旗就朝同一个方向飘了。棚下的号码牌还得两只手扶住。'],
   say:'卖冰棍的教我多看一面旗。棚底下的风居然往回吹！我把举牌的小孩挪到里边，省得他一举手，牌子就拍自己脑门。'
  },{
   key:'oac',link:'raceScraps-1',who:'水塔下',where:'roof',at:[394,242],to:[349,230],face:'right',
   title:'反坐的小凳',turn:['给小凳掉个头','转回白幕后头'],
   look:['晒席上两把小凳背靠背。凳脚各画着半张蓝票，拼起来是三十九号。','两把凳子都朝着白幕。凳背上一左一右，画着两弯朝向相反的月亮。'],
   say:'看过三十九号那张合影，我在床单背后也添了座。刚才影子船出来，两边一块儿喊「往这儿划」。'
  },{
   key:'paw',link:'hutcoil-1',who:'酸梅姐',where:'fair',at:[56,229],to:[89,228],face:'left',local:true,
   title:'猫爪小台阶',turn:['拉出下面一层','推回去'],
   look:['灯摊前多了一级木台阶。踏板上印着寻猫启事那样的小红爪，边上有个能勾住手指的洞。','底下还藏着矮矮一级。红爪旁边多了一双沾着糖渣的小鞋印。'],
   say:'起先给纸上的猫画了级台阶。隔壁木匠照着钉了一只。现在看灯的孩子一个个排好，轮到自己就说，不用抱我。'
  },{
   key:'brf',link:'brfCall-4',who:'窗帘钩',where:'mill',at:[219,161],to:[218,219],
   title:'晚饭纸带',turn:['提起三只盖子','盖好饭碗'],
   look:[d=>'桌边三只饭碗，盖上夹着早点摊的纸带。从左往右，'+d.kept.slice(0,3).map(q=>['红太阳','蓝小鱼','绿铃铛'][q.mark]).join('、')+'。','白饭、拌面、小圆子。纸带照原样系在盖上，隔着窗玻璃都认得出来。'],
   say:'把早点摊那三个记号借给了厂里的师傅。他眼尖，老远看见我提着哪只盖，就知道该往哪碗添汤。'
  },{
   key:'fin',link:'cabbage-7',who:'照相丁',where:'darkroom',at:[427,210],to:[368,205],face:'right',
   title:'小鱼选片条',turn:['抽出下一格','退回上一格'],
   look:['冲印盘边多了条选片样张。两颗白扣子都在，右边只露着一点黄。','黄夹子尾巴也游进框里。这格下面用蜡笔画了个圈。'],
   say:'柜台上摆了那三条鱼。来洗动图的小孩自己挑一格给我看，刚才有个坚持要洗鱼尾巴。问他为什么，说另一半在同桌那儿。'
  },{
   key:'race',link:'raceMeet',who:'电波糖',where:'studio',at:[277,70],to:[265,190],
   title:'报分翻牌',turn:['翻到决赛','翻回预赛'],
   look:['话筒上方钉了块小牌，蓝底写着「预赛」。夹子里是乙组早上的报分条。','橘红那面写着「决赛」。这一面有自己的夹子，只夹下午的单子。'],
   say:'把铜哨队那张勘误条压在话筒底下，报分先读牌。才念了「乙组预赛」，有人打电话进来，问几时能听到决赛。'
  },{
   key:'typ',link:'arcKey-5',who:'向晚',where:'editor',at:[79,244],to:[146,228],face:'left',
   title:'样纸上的小车',turn:['推到行尾','推回行头'],
   look:[d=>'键帽小车停在样纸左边。车牌印着「'+(d.gift&1?'XI AN':'XIAN')+' / '+(d.gift&2?'PI AO':'PIAO')+'」，正好压住下一行。','小车开到了右边。车顶凹槽里卧着一小段红铅笔，朝着接班的人。'],
   say:'跟夜校学着做了辆空格车。我念一行，对桌推一行。念到「路口慢行」，他当真踩了一脚刹车。'
  },{
   key:'lgn',link:'lgnAsk-1',who:'折耳朵',where:'store',at:[342,158],to:[328,194],local:true,
   title:'借来的老花镜',turn:['对准相纸','把眼镜搁下'],
   look:[d=>'镜腿上缠着一截'+['栗色线','竹青线','蓝布条'][d.trim]+'，和你给相片挑的边框一个颜色。','最小那行字放大了。「看过。比昨天又长高一毫米。」底下是两道铅笔印。'],
   say:'阿公说镜腿磨耳朵。给他缠了根线，他试戴完，站在百货店门口把一张小孩的照片看了两遍。'
  },{
   key:'smm',link:'smmAsk-1',who:'冰柜勺',where:'market',at:[314,192],to:[327,216],
   title:'冰碗底下',turn:['把碗端起来','把碗放回去'],
   look:[d=>'面摊送来两把长勺，换了一碗'+Q.smm.names[Math.floor(d.kept/3)]+'冰。两把勺的柄都朝外。',d=>'垫纸上印着「'+Q.smm.motto[d.kept%3]+'」。两个小勾，一个往左，一个往右。'],
   say:'俩人端着一碗冰去吃面。回来还我碗，碗底干干净净地躺着两颗蒜。'
  },{
   key:'mdr',link:'mdrAsk-1',who:'半行字',where:'court',at:[212,173],to:[217,199],
   title:'会跑的课间操',turn:['飞快翻到底','翻回第一页'],
   look:['小操场上捡到一本订反了的练习本。拇指一松，一只搪瓷杯跳下了板凳。',d=>'轮子从方格里冒出来。小车一路滑到'+['南门面馆','雨棚旧址','夜校门口'][d.stop]+'，后排的小人举起一只手。'],
   say:'保管室说有人捡了我的作业本。我去认领，门房的小孩已经把小车开了十几趟。'
  },{
   key:'mtg',link:'mtgAsk-1',who:'三角尺',where:'yard',at:[178,92],to:[189,161],
   title:'车篓里的纸门',turn:['把纸门推开','轻轻合上'],
   look:[d=>'一张印着'+['海蓝格','柿子红','荷叶绿','葡萄紫'][d.cloth]+'的饭桌照，沿原先的门轴对折，正好卡在车篓上。',d=>(d.signal===1?'灯笼底下':'窗子那头')+'有人探出头。「今晚还吃'+['番茄拌面','三鲜馄饨','桂花凉糕'][d.dish]+'吗？」'],
   say:'我把那扇纸门留在我哥的自行车上。第二天打开，背面粘着一把汤勺。'
  },{
   key:'eht',link:'ehtAsk-1',who:'半个钟',where:'street',at:[366,132],to:[368,198],local:true,
   title:'橱窗那班夜车',turn:['拨亮五扇窗','放回纸遮片'],
   look:['旧货摊的电视关着。荧光屏上有一道窄缝，露出半只车轮。',d=>'五扇车窗照着你的灯亮了。头一盏在'+['店门','窗口','屋顶'][d.ticket[0]]+'，沿街亮到第五盏，车才开。'],
   say:'有人站在旧货摊前头等了整整五分钟。老板看他没走，把自己的凳子借给了他。'
  }
 ];
 const byKey=new Map(news.map(n=>[n.key,n])),byPlace=new Map(news.map(n=>[n.where,n]));
 // 只认对应的末封回信。万花筒、织带等在半途已有回信，街坊图亮起还不够。
 const earned=n=>!!n&&!S.guest&&!Q.practicing()&&Q.hasEcho(n.link);
 const seen=n=>S.river?.flags?.[n.where+'_nn'+n.key]===true;
 const turned=(n,flags)=>flags['nnTurn_'+n.key]===true;
 const home=n=>Q.people[n.who]?.id;
 const available=n=>earned(n)&&(!n.local||seen(n));
 const onSite=n=>earned(n)&&!W.classic()&&W.live()&&S.river.scene===n.where&&W.earned(n.key)&&!dlg.open;

 function sealTime(d){
  // 场地回到 2023 年。只标出实际盖章那一刻，不拿旧楼或今天的时钟代填。
  return '<br><small>报亭夹页 · '+(Q.goodReplyTime(d.stampedAt)?d.stampedAt+' 补盖':d.day&&d.day===Q.recordedDay(d.day)?Q.postDate(d.day)+' 补盖':'补盖时间未留存')+'</small>'
 }
 function show(n){
  if(!onSite(n)||!seen(n))return;
  const side=+turned(n,W.flags()),line=n.look[side];
  W.pop(n.title,`<div class="nn-object" data-news="${n.key}">
    <canvas width="50" height="38" aria-hidden="true"></canvas>
    <p role="status">${esc(typeof line==='function'?line(S.tasks[n.key]):line)}${n.key==='cnr'?sealTime(S.tasks.cnr):''}</p>
    <div>${W.button('newsTurn:'+n.key,n.turn[side],side?'':'rvAccept')}${W.button('newsRead:'+n.key,'读'+(n.short||n.who)+'的近况 ↗',side?'rvAccept':'')}</div>
   </div>`,'nn-detail');
  picture(W.panel.querySelector('.nn-object canvas'),n)
 }
 function openObject(key){
  const n=byKey.get(key);
  if(!W.panel.hidden&&onSite(n)&&seen(n)&&W.panel.querySelector('.nn-object')?.dataset.news===key)return n
 }
 W.moves.newsTurn=key=>{
  const n=openObject(key);if(!n)return;
  W.remember('nnTurn_'+key,!turned(n,W.flags()));
  show(n)
 };
 W.moves.newsRead=key=>{
  const n=openObject(key);if(!n)return;
  W.web(n.link,{toReply:true,fromScene:n.where});
  const note=paper.querySelector('.nn-note[data-news="'+key+'"]');
  if(note){
   note.scrollIntoView({block:note.offsetHeight+16>paper.clientHeight?'start':'center'});
   note.focus({preventScroll:true})
  }
 };
 W.streetNews={
  spots(id,r,done){
   const n=byPlace.get(id);
   if(!n||!done[n.key]||W.classic()||!earned(n))return [];
   const {at,to,face}=n,[x,y]=at;
   return [W.prop('nn'+n.key,n.title,()=>show(n),{
    at,to,face:face||'up',bounds:[x-17,y-13,x+17,y+13],radius:18
   })]
  },
  paint(c,e){
   const n=byPlace.get(e.name);
   if(!n||!e.done[n.key]||e.year<2023||W.classic()||!earned(n))return;
   draw(c,n,e,...n.at)
  }
 };

 // 占位的模板不参与楼层文字、摘录、查号或计数。排完版才把近况贴在原楼外。
 function matching(r,v){
  if(v.anchor&&v.anchor!==r.id)return;
  return news.find(n=>n.link===r.id||r.site==='home'&&r.author===n.who&&r.id===home(n))
 }
 function block(r){
  const n=matching(r,here());
  if(!available(n))return '';
  const hut=home(n),fromHome=r.id===hut;
  const who=!fromHome&&P[hut]&&pageAllowed(P[hut])?a(hut,n.who+' ↗'):esc(n.who);
  const day=Q.playerDay();
  const dest=W.travelLabel(n.where,(seen(n)?'回':'去')+W.placeName(n.where)+'看'+n.title,seen(n));
  const label=dest.includes(n.title)?dest:dest+' · '+n.title;
  return `<template class="nn-port"><aside class="nn-note" data-news="${n.key}" data-source="${r.id}" tabindex="-1" aria-label="${n.who}的站内近况">
   <div class="nn-line"><strong>${who}</strong><span>街坊近况</span><time datetime="${day}">${day.replaceAll('-','.')} 查阅</time></div>
   <div class="nn-body"><canvas width="50" height="38" aria-hidden="true"></canvas><div>
   <p>${esc(n.say)}</p>
   ${W.classic()?'':b('nnVisit',label,n.key,'jump')}
   ${fromHome?a(n.link,'看收到的回信 ↗'):''}</div></div>
   </aside></template>`
 }
 function after(v){
  for(const insert of paper.querySelectorAll('template.nn-port')){
   const record=insert.closest('article[data-record]');
   const n=record&&matching(R[record.dataset.record],v);
   if(record&&available(n)){
    picture(insert.content.querySelector('canvas'),n);
    record.after(insert.content)
   }
   insert.remove()
  }
 }
 function action(key,val,btn){
  if(key!=='nnVisit')return false;
  const n=byKey.get(val),v=here();
  if(W.live()||S.hidden||dlg.open||W.classic()||!available(n)||!paper.contains(btn))return true;
  const slip=btn.closest('.nn-note'),source=R[slip?.dataset.source];
  if(!source||slip.dataset.news!==val||source.page!==v.id||matching(source,v)!==n)return true;
  W.enter(n.where,{at:n.to,dir:n.face||'up'});
  document.querySelector('#rvSites [data-spot="nn'+val+'"]')?.focus({preventScroll:true});
  return true
 }
 Q.modules.push({block,after,action});

 function picture(canvas,n){
  draw(canvas.getContext('2d'),n,{flags:S.river?.flags||{},tasks:S.tasks,phase:'dusk',still:true},25,19)
 }
 function draw(c,n,e,x,y){
  c.save();c.translate(x,y);
  art[n.key](W.ink(c),turned(n,e.flags),e.tasks[n.key],e);
  c.restore()
 }
 // 同一张小画用于街景、手里拿近的实物和网页缩图。中心留给实物，地上的影子随天色走。
 const ink='#2b203e',umber='#73384a',rust='#bb533c',oak='#dc814a',
  gold='#ffbd5a',honey='#ffde88',cream='#fff1c2',white='#fffbe6',
  red='#da3f4c',lake='#286588',sky='#73cfdb',mint='#b1efc8';
 const rest=(g,e,w=15,y=10)=>g.oval(1,y,w,2,e.phase==='morning'?'#88492f71':'#190f36a6');
 // 把盒沿按整像素抬起，斜放时仍能数清七粒豆子。
 const tins=[];
 function beanTin(tilt){
  if(tins[+tilt])return tins[+tilt];
  const layer=W.paperCanvas(32,28),{c,r,p,oval,panel,line}=W.ink(layer.getContext('2d'));
  c.translate(16,14);
  oval(0,-3,13,9,ink);oval(0,-4,12,8,sky);oval(0,-4,11,7,lake);
  panel(-6,-9,13,6,red,gold,umber);r(-3,-7,7,1,cream);
  r(-14,-1,29,9,ink);oval(0,7,14,4,ink);
  r(-13,0,27,7,'#57729c');oval(0,7,13,3,lake);r(-11,5,3,4,sky);r(-10,6,1,2,white);
  oval(0,0,14,5,ink);oval(0,0,13,4,white);oval(0,0,12,3,'#584461');oval(7,0,4,2,'#a94263');
  const seeds=tilt?[[-2,0],[3,-1],[3,2],[6,-1],[6,2],[9,0],[12,1]]:[[-10,0],[-7,-1],[-5,2],[-2,-1],[0,2],[3,-1],[6,1]];
  for(const [x,y] of seeds){
   line(x-1,y+1,x+1,y+1,umber);r(x-1,y-1,2,2,gold);p(x,y-1,cream)
  }
  r(-5,6,11,2,red);r(-3,6,7,1,honey);
  if(!tilt)return tins[0]=layer;
  const sheet=W.paperCanvas(32,36),out=sheet.getContext('2d');
  for(let i=0;i<8;i++)out.drawImage(layer,i*4,0,4,28,i*4,i,4,28);
  return tins[1]=sheet
 }
 // 电台翻牌的一行只有 23 个像素，逐点排印。
 const glyphs={
  预:[0b11111011111,0b00010000100,0b01100011111,0b00100010001,0b11111010101,
      0b00101010101,0b00100010101,0b00100010101,0b00100000100,0b00100001010,0b01100010001],
  决:[0b10000001000,0b01000001000,0b00001111110,0b00000001010,0b00000001010,
      0b00011111111,0b01000010100,0b01000010100,0b10000100010,0b10001000010,0b00010000001],
  赛:[0b00000100000,0b11111111111,0b10010001001,0b00111111100,0b00010001000,
      0b11111111111,0b01000000010,0b10111111101,0b00100100100,0b00101010100,0b00010001000]
 };
 const art={
  lgn(g,on,d,e){
   const {r,panel,oval,line}=g;
   rest(g,e,17,10);
   const cord=[oak,'#34ac8d',lake][d.trim],stock=on?white:cream;
   panel(-14,-11,28,19,stock,white,gold,ink);
   r(-11,-9,21,8,sky);
   for(let x=-10;x<=7;x+=6){
    const y=-6-d.print[(x+10)/6]%3;
    oval(x+2,y,2,2,umber);r(x,y+2,4,-y-2,[rust,'#25765a',lake][d.trim])
   }
   r(-10,2,9,1,umber);r(2,2,5,1,umber);r(-6,4,10,1,oak);
   const y=on?2:8;
   for(const x of [-7,7]){
    oval(x,y,6,6,ink);oval(x,y,5,5,gold);oval(x,y,4,4,on?white:sky);
    if(on){r(x-2,y-2,4,1,umber);r(x-3,y+1,6,1,umber)}
    else r(x-2+(e.still?0:Math.round(2*Math.sin(e.t*1.4))),y-2,2,2,white)
   }
   r(-2,y-1,5,2,ink);line(12,y,17,y-8,ink,2);line(13,y,18,y-8,cord,2);
   line(-12,y,-17,y-6,ink,2);r(-17,y-6,3,2,cord)
  },
  smm(g,on,d,e){
   const {r,panel,oval,line}=g;
   const fruit=['#ff8b39','#72c461','#bb4454'][Math.floor(d.kept/3)];
   if(e.name){
    rest(g,e,18,21);
    for(const x of [-13,9])panel(x,11,5,11,lake,sky,ink);
    panel(-16,6,32,9,lake,mint,ink)
   }else rest(g,e,16);
   panel(-14,0,28,11,cream,white,honey,ink);r(-9,5,18,1,rust);
   if(on){
    for(const dir of [-1,1]){
     line(3*dir,4,5*dir,7,lake,2);line(5*dir,7,9*dir,2,lake,2)
    }
   }
   const y=on?-9:3;
   oval(0,y+2,11,6,ink);oval(0,y+1,10,6,sky);
   oval(0,y,11,5,lake);oval(0,y-1,10,5,white);
   for(const [x,h] of [[-6,0],[0,-2],[5,0]])oval(x,y+h,3,2,fruit);
   for(const s of [-1,1]){
    line(7*s,y-2,15*s,y-7,ink,3);line(7*s,y-3,15*s,y-8,cream,1);
    oval(16*s,y-8,2,1,sky)
   }
  },
  mdr(g,on,d,e){
   const {r,panel,oval,line}=g;
   rest(g,e);
   panel(-17,-9,34,21,umber,honey,rust,ink);
   panel(-14,-11,29,20,cream,white,gold,ink);r(-10,-10,1,18,red);
   for(let y=-6;y<=6;y+=4)r(-9,y,23,1,'#aac8be');
   for(let y=-8;y<8;y+=4)r(-16,y,5,2,ink);
   const x=on?5:-3;
   if(on){
    for(const j of [-2,5])oval(x+j,5,2,2,ink);
    r(-7,-2,5,1,lake);r(-5,1,4,1,lake);r(x-6,1,16,3,red);
    r(x+6,-8,2,9,ink);r(x+4,-8,6,5,[rust,lake,'#347a67'][d.stop])
   }
   panel(x+1,-4,4,5,gold,cream,umber,ink);
   panel(x-5,-5,8,7,white,cream,sky,ink);r(x-4,-4,6,2,red);
   if(on){oval(x-3,-7,2,2,ink);line(x-1,-4,x+1,-8,umber,1)}
  },
  mtg(g,on,d,e){
   const {r,oval,panel,line}=g;
   if(e.name==='yard'){line(-1,10,-1,26,ink,3);line(-1,10,-1,26,gold)}
   const cloth=[lake,rust,'#237258','#754f88'][d.cloth];
   panel(-14,-12,29,24,cloth,honey,cream,ink);
   for(let x=-10;x<15;x+=4)r(x,-10,1,20,'#ffffff60');
   for(let y=-9;y<11;y+=4)r(-12,y,25,1,'#fedd886d');
   if(on){
    panel(-10,-10,20,17,ink,oak,rust,umber);
    r(-17,-8,6,17,cream);r(11,-9,6,17,gold);
    oval(0,-5,4,4,gold);r(-2,-6,1,1,ink);r(2,-6,1,1,ink);r(-8,2,17,3,oak);
    oval(0,2,6,3,white);oval(0,1,5,2,[rust,honey,gold][d.dish]);
    line(3,1,8,-3,mint,2)
   }else{
    r(-1,-11,2,22,ink);r(-5,2,3,2,gold);r(3,2,3,2,gold);
    panel(-7,-9,14,6,white,honey,gold,ink);r(-4,-7,8,1,red)
   }
  },
  eht(g,on,d,e){
   const {r,panel,oval}=g;
   rest(g,e,18);
   panel(-19,-10,38,21,ink,cream,lake,ink);
   for(let x=-13;x<=13;x+=25)oval(x,11,3,3,ink);
   for(let i=0;i<5;i++){
    const x=-16+i*7,stop=d.ticket[i];
    r(x,-7,5,11,lake);r(x,-6,5,9,on?'#395582':ink);
    if(on&&(e.still||Math.floor(e.t*2)%10>=i)){
     r(x,-1-stop*3,5,3,[gold,honey,mint][stop]);
     r(x+1,-1-stop*3,2,1,white)
    }else r(x,0,5,1,'#526896')
   }
   r(-17,6,34,2,on?red:umber);r(!on?-15:e.still?12:Math.min(12,Math.floor(e.t*2)%10*7-15),6,4,2,honey)
  },
  abc(g,wide,d,e){
   const {r,p,line,path,poly,panel}=g;
   rest(g,e);
   panel(-16,-10,wide?33:25,22,e.phase==='night'?'#ffdaa4':cream,white,'#bd8750',ink);
   for(const x of [-8,0,8])r(x,-9,1,19,'#ebc78b');
   for(const y of [-4,1,6])r(-15,y,wide?30:22,1,'#f3d496');
   // 口诀图上那只手。沿小指的折线能找到方格窗。
   path(umber,-12,4,-9,1,-7,1,-7,-6,-5,-6,-5,0,-4,-8,-2,-8,-2,-1,-1,-6,1,-6,1,0,2,-4,4,-4,4,4,1,8,-6,8,-11,5);
   path(lake,-15,-1,-11,-3,-9,-3,-5,-1,-2,-2);
   path(sky,-15,0,-11,-2,-9,-2,-5,0,-2,-1);
   r(-8,-5,4,5,rust);r(-7,-5,2,5,honey);r(-8,-4,4,1,oak);r(-8,-2,4,1,oak);
   for(const x of [-6,-3,0,3,6])p(x,3,red);
   if(d.piece===1){
    r(-14,4,5,4,lake);r(-12,4,3,4,'#ed7978');r(-13,4,3,1,sky)
   }else if(d.piece===2){
    path(lake,-14,3,-14,8,-9,8,-14,3);p(-13,7,sky)
   }else{
    line(-14,8,-10,4,lake,2);p(-14,9,ink);p(-9,4,red)
   }
   if(wide){
    panel(8,-1,6,7,lake,sky,sky,ink);r(9,2,4,1,white);r(11,0,1,5,white);
    poly(red,6,-1,11,-6,15,0)
   }else{
    poly('#cd9256',7,-9,7,9,0,9);path(gold,0,8,7,-8,7,8,0,8);
    r(5,6,2,1,white)
   }
  },
  nct(g,tilt,d,e){
   rest(g,e,14);
   g.c.drawImage(beanTin(tilt),-16,tilt?-19:-14)
  },
  cnr(g,paired,d,e){
   const {c,r,p,panel,oval,path}=g;
   rest(g,e,16);
   panel(-16,-9,33,21,'#efc182',cream,'#b47958');
   for(const y of [-6,-3,1,4,7])r(-13,y,26,1,'#ad664e66');
   r(0,-8,1,18,'#d78964');
   for(const dir of [-1,1]){
    c.save();c.translate(7*dir,0);
    if(!paired)c.rotate(-dir*Math.PI/2);
    oval(0,-3,4,5,umber);r(-3,-1,7,7,umber);oval(0,5,3,2,umber);
    oval(0,-3,3,4,gold);r(-2,-1,5,7,gold);oval(0,5,2,1,oak);
    path(cream,-2,-4,-1,-6,1,-6);
    for(const x of [-2,2])for(const y of [2,4])p(x,y,ink);
    c.restore()
   }
   const seal=[red,'#764564','#a7423c'][d.mark]||red;
   r(-15,6,5,4,seal);r(-14,7,3,1,cream);p(-12,8,cream)
  },
  kal(g,open,d,e){
   const {line,r,oval,poly,p,glow}=g;
   const colors=[[lake,sky,'#bfeeff'],['#b54c32',gold,'#ffeb8a'],['#61348f','#bb86ea','#f8c5ff']];
   const pal=colors[d.kept?.pal??0],t=2*Math.PI/6;
   if(e.phase==='night'||open)glow(0,0,21,open?'#ffe7b462':'#a995ff49');
   r(0,-17,1,8,ink);r(1,-17,1,8,honey);
   oval(0,0,13,13,ink);oval(0,0,12,12,gold);oval(0,0,11,11,umber);oval(0,0,10,10,open?cream:ink);
   for(let i=0;i<6;i++){
    const a=t*i+(open?.1:.55),b=open?.32:.52;
    const pt=(x,v)=>[Math.cos(x)*v,Math.sin(x)*v];
    poly(pal[0],0,0,...pt(a-b,6),...pt(a,11),...pt(a+b,6));
    poly(pal[1],0,0,...pt(a-b,6),...pt(a,11),...pt(a+.12,6));
    line(...pt(a,7),...pt(a+.1,9),pal[2]);p(...pt(a+1,4),gold)
   }
   oval(0,0,3,3,umber);oval(0,0,2,2,open?white:gold);p(-1,-1,white);
   if(open)line(-1,11,-9,16,gold);else r(-1,11,1,6,gold)
  },
  wve(g,both,d,e){
   const {r,p,path,panel,oval,poly}=g;
   rest(g,e,17);
   panel(-17,-8,35,20,'#8a3345',red,umber);
   for(const x of [-15,0]){
    panel(x,-10,16,19,cream,white,'#ca9259',umber);r(x+3,-7,9,1,rust);
    for(const y of [-5,-3,5])r(x+3,y,10,1,'#c69869')
   }
   poly('#ea6078',-9,-2,-6,-2,-4,4,-12,4);
   oval(9,1,3,2,oak);path(white,7,1,9,-1,11,1,9,2,8,1,9,0);
   const dye=W.warp.inks[d.palette],weave=Q.weaving.ribbon(d);
   const strip=(x,back)=>{
    r(x,-10,6,22,dye[0]);
    for(let i=0;i<21;i++)for(let j=0;j<5;j++){
     const high=weave[i%weave.length]&(1<<j);
     p(x+j,-10+i,dye[!!high!==back?1:4])
    }
    for(let j=0;j<6;j+=2)r(x+j,11,1,j===2?4:3,dye[back?5:2])
   };
   strip(-5,false);
   if(both){strip(2,true);r(-4,-11,11,2,dye[2]);p(10,0,ink)}
  },
  pen(g,raised,d,e){
   const {r,p,line,poly,oval}=g;
   const colors=[['#cb3950','#fc7053',cream],['#145e97','#4fbbd5',white],['#d26824','#f6b43a','#fff8a3']][d.flag]||[red,oak,cream];
   r(-1,-13,3,30,ink);r(0,-13,1,30,cream);oval(0,-14,2,2,ink);oval(0,-14,1,1,gold);
   const flag=(y,dir)=>{
    const x=dir*15,end=y+(e.still?0:Math.round(Math.sin(e.t*2+y)*1.2));
    poly(ink,dir,y-1,x+dir,end+3,dir,y+9);
    poly(colors[0],dir,y,x,end+3,dir,y+8);
    poly(colors[1],dir,y+1,x-dir,end+3,dir,y+6);
    if(d.flag===1){
     for(const a of [3,6,9])line(dir*a,y+2,dir*a,y+4,colors[2])
    }else if(d.flag===2){
     r(dir*4,y+3,dir*4,2,colors[2]);r(dir*6,y+1,dir*2,2,colors[2]);p(dir*8,y+2,red)
    }else{
     for(let i=0;i<5;i++)p(dir*(i+3),y+2+i%2,cream)
    }
   };
   flag(-11,1);flag(raised?-1:5,raised?1:-1);
   r(-3,15,7,2,umber);r(-2,15,5,1,gold)
  },
  oac(g,same,d,e){
   const {c,r,p,line,oval,panel}=g;
   rest(g,e,17);
   function seat(x,dir,s){
    c.save();c.translate(x,0);c.scale(dir,1);
    for(const leg of [-5,3]){
     r(leg,2,4,9,ink);r(leg+1,2,2,8,rust);r(leg+1,7,2,2,sky)
    }
    r(-5,-8,3,13,ink);r(-4,-8,1,13,oak);
    panel(-7,-9,10,9,s,cream,umber);
    oval(-2,-5,2,2,honey);oval(-2+(x<0?-dir:dir),-6,2,2,s);
    panel(-6,0,14,5,s,honey,umber);
    line(-4,0,-2,-2,ink);r(-2,-2,8,2,oak);p(-1,-1,cream);
    c.restore()
   }
   seat(-9,same?1:-1,lake);seat(8,1,'#b3454a')
  },
  paw(g,pulled,d,e){
   const {r,p,line,poly,panel,oval}=g;
   rest(g,e,16,pulled?13:8);
   for(const x of [-12,7]){
    r(x,-2,6,11,ink);r(x+1,0,4,8,umber);r(x+1,5,2,3,rust)
   }
   panel(-13,-6,27,13,oak,gold,rust);r(-11,1,23,5,umber);
   poly(ink,-16,-3,-11,-10,12,-10,16,-3);
   poly(gold,-15,-3,-10,-9,11,-9,15,-3);
   panel(-16,-4,33,5,oak,honey,rust);
   for(const x of [-5,5]){
    r(x-1,-6,3,2,red);p(x-2,-7,red);p(x,-8,red);p(x+2,-7,red)
   }
   if(pulled){
    poly(ink,-11,1,11,1,15,9,-15,9);
    poly(honey,-10,2,10,2,14,9,-14,9);
    for(const x of [-5,3]){
     oval(x,4,2,1,rust);r(x-1,6,3,2,rust);p(x+1,6,gold)
    }
    line(-13,11,-13,13,ink,2);line(12,11,12,13,ink,2)
   }
   const y=pulled?8:1;
   panel(pulled?-15:-11,y,pulled?31:23,5,rust,oak,umber);
   r(-3,y+2,7,1,ink);r(-2,y+3,5,1,honey)
  },
  brf(g,open,d,e){
   const {r,p,line,path,oval,poly}=g;
   rest(g,e,19);
   for(let i=0;i<3;i++){
    const x=12*i-12,y=open?-6:1,mark=d.kept[i].mark;
    poly(ink,x-6,2,x+6,2,x+4,10,x-4,10);
    poly('#b6dfe1',x-5,3,x+5,3,x+3,9,x-3,9);
    r(x-3,6,7,1,lake);r(x-4,9,9,1,ink);
    oval(x,2,6,2,ink);oval(x,2,5,1,i===1?oak:cream);
    if(i===0)r(x-3,0,6,1,white);
    if(i===1)path(honey,x-4,2,x-2,0,x,2,x+2,0,x+4,2);
    if(i===2)for(const a of [-3,0,3])oval(x+a,1,1,1,'#f3a189');
    oval(x,y-1,6,2,ink);oval(x,y-1,5,1,white);
    r(x-4,y-9,9,9,ink);r(x-3,y-8,7,7,cream);
    if(mark===0){oval(x,y-5,2,2,red);p(x-1,y-6,gold)}
    if(mark===1){oval(x-1,y-5,1,2,lake);r(x+1,y-6,2,3,lake);p(x-1,y-6,sky)}
    if(mark===2){r(x-1,y-7,3,4,'#23735e');r(x-2,y-4,5,1,'#279969');p(x,y-3,rust)}
    line(x-2,y-10,x+1,y-10,red)
   }
  },
  fin(g,next,d,e){
   const {r,p,oval,poly,panel}=g;
   rest(g,e,16);
   panel(-18,-10,37,21,'#3d2b43',rust,umber);
   panel(-15,-7,31,15,lake,sky,'#253853');
   for(let x=-15;x<=15;x+=4){
    r(x,-8,2,1,honey);r(x,8,2,1,honey)
   }
   for(const [x,y] of [[-10,-4],[0,4],[-2,-1],[11,-3],[6,3],[-13,4]])p(x,y,sky);
   for(let i=0;i<3;i++){
    const x=[-8,0,next?8:12][i],y=i===1?2:-2;
    if(next||i!==2){
     poly(i===2?gold:mint,x+1,y,x+5,y-3,x+5,y+3);
     oval(x,y,3,2,[red,oak,gold][i]);r(x-1,y-2,3,1,white);p(x-2,y,ink);
     if(i<2)r(x,y-1,2,2,white)
    }else r(x,y,2,3,gold)
   }
   if(next){oval(8,11,4,2,red);oval(8,11,2,1,cream)}
  },
  race(g,final){
   const {r,p,path,line,panel}=g;
   for(const x of [-9,8]){r(x,-16,2,8,ink);r(x,-16,1,8,gold)}
   panel(-13,-10,27,21,final?'#a53739':'#195579',final?gold:sky,ink);
   r(-10,7,21,1,final?gold:sky);
   for(const [i,word] of [final?'决':'预','赛'].entries()){
    const glyph=glyphs[word];
    for(let a=0;a<11;a++)for(let b=0;b<11;b++)if(glyph[a]&(1024>>b))p(i*12+b-11,a-5,white)
   }
   const x=final?5:-8;
   r(x,-12,4,6,umber);r(x,-12,4,4,cream);
   path(ink,x+1,-12,x+1,-14,x+3,-14,x+3,-12);
   line(x+1,-11,x+2,-11,gold);p(x+2,-9,rust)
  },
  typ(g,end,d,e){
   const {r,p,oval,panel,poly,path}=g;
   rest(g,e,18);
   panel(-18,2,37,10,cream,white,'#c98359');
   for(let y=4;y<=9;y+=2)for(let x=-15;x<=13;x+=5)r(x,y,4,1,'#9e5853');
   const x=end?6:-8;
   panel(x-8,-6,17,11,sky,white,lake);
   poly(ink,x+8,-3,x+11,-3,x+13,2,x+12,5,x+7,5);
   r(x+8,-2,3,5,oak);r(x+11,1,2,2,gold);
   for(const a of [x-4,x+7]){oval(a,5,3,3,ink);oval(a,5,1,1,honey)}
   panel(x-8,-2,17,6,cream,white,'#ca875d');
   path(umber,x-4,0,x-4,1,x+4,1,x+4,0);
   r(x-6,-8,13,2,ink);r(x-5,-8,11,1,red);p(x+6,-8,honey)
  }
 };
})();
