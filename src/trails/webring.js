// 同一行挂了两张计数图。两个图号不能当成两位访客。页脚上的链接只开本机风铃小屋。
(()=>{
 'use strict';
 const A='页尾巴',B='小铜轮',C='纸飞机',D='折耳朵',E='半片晴',F='小港值班员',G='重楼',H='三号机';
 function page(id,site,title,who,at,text,board,tags,links,extra={}){
  Q.page(id,site,title,who,at,text,{board,tags,links,...extra});
  return (writer,time,body,more=[])=>Q.reply(id,writer,time,body,more)
 }
 (Q.more['sgnAlbum-2']??=[]).push(['rblStrip','那两天，页脚还真来了一位客人']);
 (Q.more['sgnDoor-3']??=[]).push(['rblCut','两条尾巴都在！点开去年的屏幕录像']);
 Q.echoPlace(C,t=>!!t.rbl?.done,'sgnAlbum-2','纸飞机把第二双拖鞋收起来了');
 Q.echoPlace(D,t=>!!t.rbl?.done,'sgnDoor-3','折耳朵在两只猫之间安了一个门铃');

 const wheel=page('rblRolls','room','数数器拿走，记着把样板上的两个零换掉',B,'2007-10-16 14:05',
  '主页空间送一条灰扑扑的进度条，求了三次都不给改颜色。我把旧钟翻过来，拿铅笔拓了四个轮。新的一页做好，从末尾挑一种贴上去。每点亮一张数数图，轮子往前走一格。',
  '小站互助','主页空间 个人网页 计数轮 站长 机械字轮',[['rblClass','后来教室里用的纸样'],['rblDesk','试装一对猫']]);
 wheel(A,'2007-10-16 14:39','我的字比你的大，能不能把最后那个零挤瘦一点？');
 wheel(B,'2007-10-16 14:46','等数到十就匀了。');
 wheel(A,'2007-10-16 15:01','数到十了！我开十回都是我。');
 wheel(H,'2007-10-17 06:20','来看你一眼，十一。');
 wheel(C,'2011-03-21 15:55','只要图亮就算来过？那我做那张纸的背面也能算吧。',[['rblClass-2','背面画的是谁']]);
 wheel(B,'2016-10-04 08:54','拿走两张的过来看看。小铜轮连着走两格，会有谁敲两下门？',[['rblCut','人影在门外，门开了几次']]);

 const lesson=page('rblClass','dv','第一页教你藏猫，第二页教你找尾巴',A,'2011-03-21 13:04',
  '补放三月班的第一堂。页脚那一排好看的小图，都是隔壁过来敲门换的。两人一桌，把自己的名字写在糖纸上，给邻桌贴上，再把邻桌的名字拿回来。',
  '夜校公开课','做主页 换站标 小广告 夜校 手绘 个人网页',[['rblRolls','灰色的字轮，后来我涂了紫色'],['rblStrip','糖纸上的两只猫'],['rblDesk','在旧课桌试做一回']]);
 lesson(H,'2011-03-21 13:15','坐最后一排的捡到一堆别人的名字，每一张背后都写着阿姨好。');
 lesson(C,'2011-03-21 15:47','我画的。反过来有个阿姨提两碗小馄饨，好多人拿了正面就走了。');
 lesson(B,'2011-03-21 16:01','拿这张！我在碗底画了个圆圈，你那边一开，我这边就转。');
 lesson(A,'2011-03-21 16:39','直播到这里先掐了。有一桌挤进来只真猫，抢走了纸上那根细绳。');
 lesson(C,'2011-03-21 17:06','刚给阿姨看了，她说两碗用一只手端不牢，让我重画。');
 lesson(A,'2016-10-04 10:07','你这回找了两位帮手。姐姐收碗，妹妹递袋子。',[['rblStrip','出借两天的页脚']]);

 const strip=page('rblStrip','pic','借来两只黄猫，说好只在我家贴两晚',C,'2016-10-02 15:03',
  '翻到小港那条底片，就想起当年掉在地上的糖纸。给我的馄饨摊试挂个页脚。今天下午三点到四号下午三点，去站尾拿一双拖鞋，进来坐。',
  '站标收件夹','个人主页 贴图 页尾猫 两双拖鞋 88x31 门铃',[['sgnAlbum-2','两位都答应了'],['rblCut','头天晚上的访客'],['rblDesk','摊平这张皱巴巴的底片']]);
 strip(D,'2016-10-02 15:14','我那只往右推两步，眼镜腿就放稳了。');
 strip(A,'2016-10-02 16:27','我刚从楼下拿了一双。鞋码四十，谁来换双小点儿的？');
 strip(C,'2016-10-02 16:33','我在凳子下面多摆了一双。你带谁来啦？计数上刚刚明明添了两位。');
 strip(A,'2016-10-02 16:52','我就背了个书包。可别跟我说里面有东西。');
 strip(B,'2016-10-03 10:28','把书包放在门外再来一趟，我帮你留个录像。');
 strip(C,'2016-10-04 15:00','摘牌，两张都还了。大家落在这儿的东西明天去小港拿。',[['sgnAlbum','把底片还给值班的']]);

 const cut=page('rblCut','dv','书包在门外，人已经进来了。还有谁？',B,'2016-10-03 20:13',
  '页尾巴从我旁边过，拖鞋在木地板上啪嗒一声。她说后面没人。剪完回家路上我还在琢磨，第二双该给谁呢。',
  '录屏带','访客记录 书包 进站 挂件 小铜轮',[['rblStrip-3','纸飞机多摆的那双鞋'],['sgnDoor-3','隔年有人记得猫尾巴'],['rblDesk','打开录屏里的旧页脚']]);
 cut(F,'2016-10-03 21:08','你们小站开门，我在前台值晚班。只看见一个人抱着一大袋小馄饨过去。');
 cut(A,'2016-10-03 21:21','原来你盯着呢，我吃了十五个，留五个给你。');
 cut(D,'2016-10-04 07:39','我看了五遍。两扇门上的绳子拴在一块，一扯就都动了。');
 cut(C,'2016-10-04 07:43','眼神真好，我一直在数袋子里还剩几个。');
 cut(G,'2017-07-01 20:05','有人问我十七格原来有几只猫。这里两只，我那个格子里可放不下这一长条。',[['sgnDoor-3','旧站只够挂一张']]);
 cut(B,'2023-08-14 17:33','录像抄下来，一条裁成五段。眼下先把尾巴对齐，最后数一次。',[['rblDesk','五段歪斜的画面']]);

 const desk=page('rblDesk','room','个人网站 · 猫尾圈',A,'2023-08-15 10:20',
  '拼好两只猫的站标，带回小屋换两扇能串门的门牌。',
  '栖川建站班','个人网站 网页制作 网页制做 网页设计 主页制作 交换链接 链接按钮 访客计数器 网页计数器 网页计数气 猫尾圈 做网站 站长联盟 个人空间 小站 友链圈',[['rblCut','一个人从录像里走进来'],['rblClass','翻翻十几年前的讲义'],['rblRolls','数数器最初的说明']]);
 desk(D,'2023-08-15 11:14','给试作间续一下借条。这回借到两只猫肯把爪子从桌沿松开为止。');
 desk(E,'2023-08-15 11:56','别扶眼镜！它就喜欢歪着看人。');
 desk(A,'2023-08-15 15:32','等你换掉那对门牌，记得从自己家再出发一次。');
 desk(B,'2023-08-16 08:04','你家墙上的数字归你管，试作间里的拿根小棒一拨就能退。');

 Q.people[A]={id:'rblEnd',ico:'fish',sig:'拉到底再走，有人在那里等。',online:'从页顶滑下来',hobby:'收集邻居的站标，把糖纸剪成屏幕下面的小长条',friends:[C,B,D,G],avatars:['2007 蜷起的页角','2011 倒过来的糖纸','2023 两条猫尾巴']};
 Q.people[B]={id:'rblBell',ico:'pc',sig:'喀哒。一声够了。',online:'拿铅笔拓一只齿轮',hobby:'修旧钟和机械字轮，替做主页的人数脚步',friends:[A,H,F,C],avatars:['2007 黄铜齿轮','2012 字窗里的七','2022 挂线的门铃']};
 Q.doorbell.rblEnd=['到最底下了吗？','我往下又翻了一点，看见一双鞋。','鞋是你的，收好。上次把脚晾在页外，回来让猫把袜子叼走了。','rblStrip-2','那双借来的拖鞋'];
 Q.doorbell.rblBell=['要把你算进客人里吗？','我一会儿还要回来。','给你个寄包号吧。回来认头一双鞋，号码留到明天。','rblCut-1','那一大袋是什么'];
 const end=page('rblEnd','home','想在浏览器下面养一排邻居',A,'2007-10-17 12:40',
  '姨婆用糖纸包一角钱，塞在我书包夹层里。我把边边放平，一角钱刚好盖住半张，另一半给隔壁写名字。跟机房里的主页一样，每次点开都能去人家看看。',
  '一角书包','纸片 小站 站标收藏',[['rblClass','把名字留给隔壁'],['rblBell','去敲小铜轮的门'],['rblDesk','页脚试装台']],{skin:'pixel'});
 end(B,'2007-10-17 12:59','你写我的名字吧。楼上第三袋糖纸，蓝底的留给我。');
 end(H,'2007-10-17 13:07','刚刚看你把纸放在屏幕上比。');
 end(A,'2007-10-17 13:15','算出来，三颗糖刚好换一个邻居。');
 end(D,'2016-10-04 17:21','我不收你的糖，借两次都行。现在旁边那个小姑娘吃完了，口袋里还攥着糖纸。');
 end(A,'2023-08-16 12:26','这个口袋给你们留着，来一双住一双。');
 const bell=page('rblBell','home','别一次拨两个数，当心轮子里夹纸',B,'2007-10-16 14:13',
  '柜台下面抽出来一叠挂历。三月整个拿掉了，背后四个铜印，早知道就多描两张。家里有大钟的，拿张纸试试。',
  '小钟铺','拓印 字轮 旧钟 计数器纸样',[['rblRolls','小站那一排轮子'],['rblEnd','半张糖纸那么长的名字']],{skin:'lemon'});
 bell(A,'2007-10-16 16:22','我印出一个耳朵的形状。转一圈，少一小块。');
 bell(B,'2007-10-16 16:29','把你压纸那根指头拿开。');
 bell(F,'2012-01-05 08:04','刚刚把一张三月塞进信封了。幸好背后没有铜印。',[['sgnKeeper-3','重楼的三月']]);
 bell(B,'2012-01-05 08:55','不是我的，那年三月我单做了个七，现在还用它当头像。');
 bell(C,'2022-03-07 19:00','把七拿下来在门上挂只小铃吧，我把多的那根鞋带也给你。');

 const ink='#39294a',red='#c74c59',honey='#ed9246',gold='#ffc65a',cream='#fff5cb',pond='#43849c',sky='#86ced4';
 function cat(g,right,x,y){
  const {box,poly,dot,line,pt}=g;
  poly(ink,[x-10,y+4,x-10,y-11,x-3,y-6,x+3,y-6,x+9,y-11,x+10,y+6]);
  poly(honey,[x-8,y,x-8,y-8,x-2,y-4,x+2,y-4,x+8,y-8,x+8,y]);
  dot(x,y+1,10,8,ink);dot(x,y+1,9,7,gold);
  for(const a of [-4,0,4])box(x+a-1,y-5,2,a===0?4:3,honey);
  dot(x,y+4,6,3,cream);
  if(right){
   for(let a of [-5,2]){line(x+a,y,x+a+2,y+1,ink);line(x+a+2,y+1,x+a+4,y,ink)}
   box(x-11,y+6,23,5,ink);box(x-10,y+7,21,3,pond);box(x-7,y+7,12,1,sky);pt(x+7,y+8,cream)
  }else{
   for(let i of [-1,1]){
    dot(x+i*5,y+1+i,4,3,ink);dot(x+i*5,y+1+i,3,2,cream);box(x+i*5,y+i,1,3,ink)
   }
   line(x-2,y,x+1,y+1,ink);box(x-2,y+9,5,2,red)
  }
  box(x-1,y+3,3,1,red);pt(x,y+4,ink)
 }
 function wheelPic(g,x,y){
  for(let i=0;i<8;i++)g.box(x+Math.round(10*Math.cos(i*Math.PI/4))-2,y+Math.round(10*Math.sin(i*Math.PI/4))-2,5,5,honey);
  g.dot(x,y,10,10,ink);g.dot(x,y,9,9,gold);g.dot(x,y,6,6,honey);g.dot(x,y,4,4,ink);g.dot(x,y,3,3,cream)
 }
 Q.portrait('蜷起的页角',({box,line,poly})=>{
  box(4,2,23,28,ink);box(5,3,21,26,cream);for(let y=6;y<25;y+=4)box(8,y,y<18?15:8,2,pond);
  poly(ink,[14,29,14,17,27,17]);poly(gold,[15,26,15,18,24,18]);line(14,29,26,17,red,2)
 });
 Q.portrait('倒过来的糖纸',({box,poly,line})=>{
  poly(ink,[1,5,29,21,28,30,2,12]);poly(ink,[1,29,2,19,29,3,29,14]);
  for(let x of [6,24]){box(x-4,10,9,13,red);box(x-4,15,9,2,gold)}
  box(8,8,16,17,ink);box(9,9,14,15,pond);line(11,20,20,12,cream,3);box(12,12,3,3,cream)
 });
 Q.portrait('两条猫尾巴',g=>{
  const {ctx}=g;ctx.save();ctx.scale(.65,.65);cat(g,false,11,22);cat(g,true,36,22);ctx.restore();
  for(let i of [0,1]){g.line(7+i*16,21,7+i*16,26,honey,3);g.line(7+i*16,26,15,26,gold,3)}
  g.star(16,24,red,3)
 });
 Q.portrait('黄铜齿轮',g=>wheelPic(g,16,16));
 Q.portrait('字窗里的七',({box,line})=>{
  box(4,2,24,28,ink);box(5,3,22,26,pond);box(7,5,18,22,ink);box(10,8,12,3,cream);line(19,10,13,22,gold,3);box(6,16,20,1,pond)
 });
 Q.portrait('挂线的门铃',({box,line,poly,dot})=>{
  line(28,1,15,7,ink,2);dot(15,9,4,4,ink);dot(15,9,2,2,cream);dot(15,25,4,4,ink);dot(15,25,3,3,red);
  poly(ink,[4,24,9,10,21,10,27,24]);poly(gold,[6,22,10,11,20,11,24,22]);box(6,20,18,2,honey);box(11,13,2,4,cream)
 });

 const starters=['sgnLens','hutears'];
 const owner=id=>typeof id==='string'&&P[id]?.site==='home'&&Q.people[P[id].author]?.id===id;
 const distinct=doors=>Array.isArray(doors)&&doors.length===2&&doors[0]!==doors[1]&&doors.every(owner);
 const blank=()=>({height:[2,1,2,1,1],tried:false,done:false,show:false,doors:[...starters]});
 const connected=s=>s.height.every(i=>i===0);
 Q.goodRibbon=s=>!!s&&Array.isArray(s.height)&&s.height.length===5&&s.height.every(i=>[0,1,2].includes(i))&&
  distinct(s.doors)&&[s.tried,s.done,s.show].every(v=>typeof v==='boolean')&&(!s.tried||connected(s))&&(!s.done||s.tried)&&(!s.show||s.done);
 const state=()=>!S.guest&&Q.goodRibbon(S.tasks.rbl)?S.tasks.rbl:blank();
 const colors=['#68487b','#583e67','#42395d'];
 function ribbon(c,heights,joined){
  const g=art(c,176,31),{box,star,dot,pt,line}=g;
  box(0,0,176,31,ink);box(1,1,174,29,colors[0]);box(2,2,172,6,colors[1]);
  for(let x of [3,172]){
   const sign=x===3?1:-1;
   star(x+sign*2,6,cream,2);star(x+sign*22,4,gold,1);
   box(x+(x===3?0:-29),25,30,2,pond);box(x+(x===3?0:-29),27,30,1,sky)
  }
  function yarn(x,y,light){
   box(x,y-3,1,7,ink);box(x,y-2,1,5,light?honey:gold);pt(x,y-2,light?gold:cream)
  }
  for(let x=15;x<38;x++){
   const y=21-Math.round((x-15)*4/22);
   yarn(x,y,x%11>6);yarn(175-x,y,x%11>6)
  }
  cat(g,false,16,14);cat(g,true,159,14);
  // 每一片都能上下挪一格。切口处始终水平，色条相接时才表示两根线接牢了。
  const levels=[17,12,17,13,19,17];
  for(let i=0;i<5;i++){
   const x=38+i*20,offset=[0,6,-6][heights[i]];
   box(x,1,20,29,colors[(i%2)+1]);
   for(let a=0;a<20;a++){
    const y=levels[i]+Math.round((levels[i+1]-levels[i])*(1-Math.cos(Math.PI*a/19))/2)+offset;
    yarn(x+a,y,(i*20+a)%13>8)
   }
   if(i%2===1)star(x+10,25,sky,1);
   else star(x+9,5,cream,1)
  }
  for(let i=0;i<=5;i++){
   const x=37+i*20;
   if((heights[i-1]||0)===(heights[i]||0)){
    box(x,levels[i]-1+(heights[i]===1?6:heights[i]===2?-6:0),2,2,cream)
   }else{
    box(x,1,2,29,ink);box(x,2,2,3,red);box(x,26,2,3,red)
   }
  }
  if(!joined){
   for(let x of [31,144]){
    line(x,18,x,22,ink);line(x+1,18,x+1,22,cream);
    dot(x,24,5,5,ink);dot(x,24,4,4,honey);dot(x,24,3,3,cream);dot(x,24,2,2,ink);
    line(x,24,x+(x<88?-1:1),22,red)
   }
  }else{
   dot(87,13,4,4,ink);dot(87,13,3,3,red);star(87,13,cream,1);
   box(86,16,3,4,ink);box(87,16,1,3,cream);
   g.poly(ink,[81,25,84,19,90,19,93,25]);g.poly(gold,[83,24,85,19,89,19,91,24]);box(86,25,3,2,gold)
  }
 }
 const image=(ht=[0,0,0,0,0],joined=true)=>`<canvas data-joined="${joined}" data-rbl="${ht.join('')}" width="176" height="31" role="img" aria-label="左边是眼镜歪戴的黄猫，右边是枕着蓝袋的黄猫，${joined?'尾巴中间挂着小铃铛':(ht.some(Boolean)?'尾巴错开了，':'尾巴已接齐，')+'两端挂着两个计数轮'}"></canvas>`;
 function panel(s){
  const first=s.height.findIndex(Boolean),ready=first===-1,full=s.tried||s.done;
  const advice=ready?'尾巴接好啦。让页尾巴带着一双拖鞋，进门一次。':here().rblHint?
    '从左数第 '+(first+1)+' 段，再点 '+(3-s.height[first])+' 次。贴紧左边，接缝上的红点就会消失。':'点尾巴或数字换高度，从左往右消掉红线。';
  const turns=full?'':`<div class="rbl-row">${s.height.map((h,i)=>b('rblRoll',String(i+1),i,'rbl-key',
   `data-fit="${i<first||first<0}" aria-label="第 ${i+1} 段，${['中','下','上'][h]}，${(s.height[i-1]||0)===h?'左边已接好':'左边没接上'}，按一下换高度"`)).join('')}</div>`;
  const meter=s.done?'0029':s.tried?'0030':'0028';
  return `<div class="rbl-head"><b>猫尾圈　·　页脚试装</b><span>访客 <output class="rbl-meter">${meter}</output></span></div>
   <div class="rbl-cut">${image(s.height,s.done)}${turns}</div>
   ${full?s.done?`<div class="rbl-done"><b>0028 → 0029　一个人，一双鞋</b>
      <p>铃铛挂在两条尾巴的结上。这回进站只记一次。${Q.practicing()?'临时体验到这里，退出后保留原来的门牌。':'两张站标送到你家了，可以换成喜欢的街坊。'}</p>
      <div>${(Q.practicing()?'':b('rblGo','去我家选邻居','','jump'))+a('sgnAlbum-2','还掉一双拖鞋')+a('sgnDoor-3','去听折耳朵怎么说')}</div></div>`:
    `<div class="rbl-log"><b>0028 → 0030　她只来了一趟</b>
     <p>左图亮起，记一人。右图亮起，又记一人。两张图都装了轮子。</p>
     <div>${b('rblFix','拆掉两个轮子，合用一个门铃','','primary')+a('rblRolls','当年的使用说明')}</div></div>`:
    `<div class="rbl-guide"><span role="status" class="rbl-tip">${advice}</span>
     <div>${ready?b('rblTest','进站一次','','primary'):b('rblHint','帮我看断在哪','','jump')}${b('rblReset','重新排','','jump')}</div></div>`}`
 }
 Q.ribbonLinks=()=>{
  const s=state();
  if(!s.done)return '';
  const buttons=s.doors.map(id=>a(id,P[id].author,'rbl-door')).join('');
  return `<section class="rbl-footer" aria-label="我的友情链接"><div><b>猫尾圈 · 友情链接</b>
   ${s.show?b('rblEdit','换门牌','','jump')+b('rblTake','摘下','','jump'):b('rblHang','挂上站标','','jump')}</div>
   ${s.show?`<div class="rbl-pair">${image()}${buttons}</div>`:''}</section>`
 };
 function edit(s){
  const homes=Object.values(Q.people).map(x=>x.id).filter(id=>owner(id)&&pageAllowed(P[id]));
  const seen=new Set([...S.visited,...s.doors]);
  const sort=(a,b)=>Number(seen.has(b))-Number(seen.has(a))||P[a].author.localeCompare(P[b].author,'zh-CN');
  const entries=homes.sort(sort);
  const pick=(id,index)=>`<label for="rbl-${id}">${index?'右':'左'}门<select id="rbl-${id}">${entries.map(key=>
   `<option value="${esc(key)}" ${key===s.doors[index]?'selected':''}>${esc(P[key].author)}${seen.has(key)?' · '+(s.doors.includes(key)?'已挂':'去过'):''}</option>`).join('')}</select></label>`;
  modal('换两块门牌',`<form id="rbl-links">${image()}<p>点小图下面的名字，就能串门。去过的小屋排在前面，只改你家的页脚。</p>
   ${pick('left',0)+pick('right',1)}<p id="rbl-error" role="alert"></p>
   <div class="splitfoot">${b('rblOld','换回两姐妹','','jump')}<button class="primary">把门牌挂好</button></div></form>`)
 }

 function block(r){
  if(r.id==='rblStrip'||r.id==='rblCut')return `<figure class="rbl-photo">${image(r.id==='rblStrip'?undefined:blank().height,false)}<figcaption>${r.id==='rblStrip'?'小港底板　S-17 与 S-16 · 并排借用两晚':'录屏截图 · 五道接缝歪了'}　${a('rblDesk','去试装')}</figcaption></figure>`;
  if(r.id==='rblDesk')return S.guest?`<figure class="rbl-photo">${image(undefined,false)}<figcaption>借来的两只猫。回校对席可以试装页脚。</figcaption></figure>`:
    '<section class="rbl" aria-label="猫尾圈">'+panel(state())+'</section>';
  if(!['sgnDoor-3','sgnAlbum-2'].includes(r.id)||!state().done)return '';
  const who=r.id==='sgnDoor-3'?D:C;
  return `<aside class="rbl-return"><b>${who} · 捎话</b>
   <p>${who===D?'门铃就挂在中间。姐姐说让我看着，别给两只又多挂一个。断掉那格还归她，猫都在我这儿。':'八点来的一位两只脚，恰好一双拖鞋。多出来那双洗好晾在你窗下，天亮记得收。'}</p>
   ${a('rblDesk','看看中间那只门铃')+a('den','看我家的站标')}</aside>`
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('canvas[data-rbl]')){
   ribbon(c,Array.from(c.dataset.rbl,Number),c.dataset.joined==='true');
   const keys=c.parentElement.querySelectorAll('.rbl-key');
   if(keys.length)c.onclick=e=>{
    const rect=c.getBoundingClientRect(),x=176*(e.clientX-rect.left)/rect.width;
    keys[Math.max(0,Math.min(4,Math.floor((x-38)/20)))]?.click()
   }
  }
 }
 function home(s,next){
  S.tasks.rbl=s;refresh();focusChoice(paper.querySelector('[data-act="'+next+'"]'))
 }
 function action(key,val,button){
  if(!key.startsWith('rbl'))return false;
  if(S.guest)return true;
  let s=state();
  if(here().id==='den'&&s.done&&!Q.practicing()){
   if(key==='rblEdit'&&s.show)edit(s);
   if(key==='rblOld'&&$('rbl-links')){
    $('rbl-left').value=starters[0];$('rbl-right').value=starters[1];$('rbl-error').textContent='';
    focusChoice($('rbl-left'))
   }
   if(key==='rblTake'||key==='rblHang'){s.show=key==='rblHang';home(s,s.show?'rblEdit':'rblHang')}
   return true
  }
  if(key==='rblGo'&&here().id==='rblDesk'&&s.done&&!Q.practicing()){
   go('den');const pair=paper.querySelector('.rbl-footer');
   if(pair){pair.scrollIntoView({block:'center'});pair.querySelector('button')?.focus({preventScroll:true})}
   return true
  }
  const root=button.closest('.rbl'),k=+val;
  if(!root||here().id!=='rblDesk'||s.done)return true;
  let focus='[data-act=rblRoll]';
  if(key==='rblRoll'&&Number.isInteger(k)&&k>=0&&k<5&&!s.tried){
   s.height[k]=(s.height[k]+1)%3;
   focus=connected(s)?'[data-act=rblTest]':'[data-act=rblRoll][data-val="'+k+'"]'
  }else if(key==='rblHint'&&!s.tried){
   here().rblHint=true;focus='[data-act=rblRoll][data-val="'+s.height.findIndex(Boolean)+'"]'
  }else if(key==='rblReset'&&!s.tried){
   delete here().rblHint;s=blank()
  }else if(key==='rblTest'&&connected(s)&&!s.tried){
   s.tried=true;focus='[data-act=rblFix]'
  }else if(key==='rblFix'&&s.tried){
   s.done=s.show=true;focus='.rbl-done [data-go]'
  }else return true;
  S.tasks.rbl=s;root.innerHTML=panel(s);hydrate(root);focusChoice(root.querySelector(focus));persist();
  return true
 }
 function submit(form){
  if(form.id!=='rbl-links'||S.guest||here().id!=='den'||Q.practicing())return;
  const s=state(),doors=[$('rbl-left').value,$('rbl-right').value];
  if(!distinct(doors)||!doors.every(id=>pageAllowed(P[id]))){
   $('rbl-error').textContent='门牌重了。两边各选一家吧。';focusChoice($('rbl-right'));return
  }
  if(s.done&&s.show){s.doors=doors;shut();home(s,'rblEdit')}
 }
 Q.ribbonPrint=()=>{
  if(S.guest||!state().done)return;
  const c=document.createElement('canvas');ribbon(c,[0,0,0,0,0],true);return c
 };
 Q.modules.push({block,hydrate,action,submit})
})();
