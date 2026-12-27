// 机房的同桌功能。复原稿中的座位由发帖者自己说明，玩家留言只保存在校对席。
(()=>{
 'use strict';
 const A='灰按钮',B='闪两下',C='透明书皮',D='小格本',E='橡皮章',F='双引号',G='半行字',J='三号机',L='纸飞机';
 function page(id,site,title,who,at,text,board,tags,links,extra={}){
  Q.page(id,site,title,who,at,text,{board,tags,links,...extra});
  return (name,time,body,more=[])=>Q.reply(id,name,time,body,more)
 }
 (Q.more['inkbNames-8']??=[]).push(['chtScreen','三张桌名真贴到屏幕上了']);
 (Q.more['inkbSail-8']??=[]).push(['chtAir','拎热水瓶的第四个人来认领']);
 (Q.more['typBook-7']??=[]).push(['chtFiles','右键另存，两张都叫同桌']);
 Q.echoPlace(F,t=>!!t.cht?.sent,'inkbNames-8','双引号把桌面的图标留了下来');
 Q.echoPlace(C,t=>!!t.cht?.sent,'inkbSail-8','透明书皮在门口添了一把椅子');
 Q.echoPlace(J,t=>!!t.cht?.sent,'typBook-7','三号机改好了三张图的文件名');

 const screen=page('chtScreen','pic','投票结束。今天起，不许再把桌子抬上楼了',A,'2009-04-16 11:47',
  '双引号说想把名字搬到电脑上。今天早班刚开门，竟然有人把桌子摆在玻璃板上描，两个脚打滑，差点带走我一缸热茶。重画。我把三张图做得跟聊天框里的小脸一样大。',
  '传图须知','桌牌 图标 头像 桌子 小脸 另存',[['inkbNames-8','原来的提议'],['chtKey','为什么是灰的'],['chtDot','三张小脸装在哪儿'],['chtRoom','回机房，给同桌捎张图']]);
 screen(F,'2009-04-16 12:14','停。我指的是开机以后，不是把桌子往机器上放。');
 screen(B,'2009-04-16 12:55','谁投票了？');
 screen(A,'2009-04-16 13:10','我，修理师傅，还有差点被压扁的茶缸。');
 screen(C,'2009-04-16 15:37','只有十六格宽？帆尖我擦一半行不行？');
 screen(D,'2009-04-17 07:45','昨天从靠墙那头过来。我那张动了。眨了两次眼，又不动了。');
 screen(B,'2009-04-17 08:49','收到，眨眼的是我，图没有动。我在你背后贴了两张圆胶布。');

 const files=page('chtFiles','room','机房回收盘里有三个「同桌」',G,'2017-07-04 13:42',
  '三号机留在楼里的纸条我看到了。三个座位，各自画的小图传上去都叫“同桌”。拿回家先选了第一张，第二张又问要不要替换。别急着按，换个名字试试。',
  '旧软件柜','同名 另存 覆盖 存图 机房座位',[['typBook-7','问老师的原帖'],['chtIndex','名字一样，边角不一样'],['chtRoom','试试找回整套图']]);
 files(J,'2017-07-04 14:09','师傅您来晚了一步。我这里已经存成了同桌、同桌二、最后一个同桌、真是最后一个同桌。');
 files(A,'2017-07-04 14:22','把文件夹往右拖。空出来的第一格，昨天趴在玻璃板上睡着的我。');
 files(J,'2017-07-04 14:34','真有张照片。你睡觉的时候人家把机房关门时间写在了你袖子上。');
 files(G,'2017-07-05 08:08','睡觉那张交还本人才算数。图标的原稿交到资料室，放回同一页之前，我得问他们各自坐在哪边。');
 files(B,'2017-07-05 09:01','我找着以前的值日生了。有个消息窗从早晨亮到现在。');

 const air=page('chtAir','dv','烧开水的那位，镜头里就你一个没坐下',C,'2015-06-29 09:48',
  '台里的合影发过来，最右边的人两手都提着热水瓶。那天我喊同桌，前三位应了，他站在外面也跟着喊了一声。大哥，请问咱俩什么时候坐过一桌？',
  '节目花絮','合影 水瓶 录音室 节目 回声',[['inkbSail-8','当时几个人答应了'],['chtDot','有个名字总在闪'],['chtRoom','去四人桌看看']]);
 air(B,'2015-06-29 10:22','我替他答。夜校不够椅子，你俩合用一把，你先上半节，他坐下半节。');
 air(L,'2015-06-29 10:45','证人来了。上半节他也在，站门口帮值班的发杯子。');
 air(C,'2015-06-29 11:06','跟我换过一次班？我以为是每个星期来送水的师傅。');
 air(A,'2015-06-29 11:49','每个星期都是我。机房右下角说“你的同桌已上线”，喇叭里咕噜咕噜两声，常有人问是不是水开了。');
 air(C,'2015-06-29 12:16','原来你就是下半节。我习题写一半，有人把第一页答案添在最后一页，害我一直舍不得往后翻。');

 const index=page('chtIndex','room','另存为之前，看一眼尖尖冲哪边',B,'2019-07-07 14:52',
  '找到了给三张小图包边的旧文件。每张四边都画得很满，左边有个小尖的是收来的，右边有个小尖的是发出去的。原稿一张也没有，尖尖长在消息框上。',
  '软件捐赠单','本机 发出 收到 聊天气泡 另存为 机房旧图标',[['chtFiles','几张图同名'],['chtScreen','画的时候把茶缸挪开'],['chtRoom','试用桌牌和邮票']]);
 index(A,'2019-07-07 15:18','我还以为是鱼在吐泡泡，拿笔替另外两只也补了一串。');
 index(D,'2019-07-07 16:03','可巧，我那枚真能吐。');
 index(E,'2019-07-07 16:14','你们把消息框去掉前，能不能替我拓一张？屋顶边有一截我想留着当烟囱。');
 index(C,'2019-07-08 13:20','船帆的尖也保住了。我把副本贴到班里那张旧表上，空的那个座位算谁的？');
 index(A,'2019-07-08 16:02','先留着吧。值日生也得坐下来。');

 const draft=page('chtWait','dv','截下来每一帧都有人正在输入',B,'2012-09-21 16:20',
  '交片那天我录了一小段桌面。右下角的人敲敲停停，鼠标挪开再回去，底下一行“正在输入”亮过二十回。一共两分半，他只发来两个字。',
  '录桌练习','正在输入 闪动 上线 掉线 离开 聊天记录',[['chtDot','闪的时候往哪看'],['chtFiles','消息框上的小图后来同名了']]);
 draft(J,'2012-09-21 17:12','在吗？');
 draft(B,'2012-09-21 17:16','在。');
 draft(J,'2012-09-21 17:22','哦，我是说他发来的那两个字。');
 draft(A,'2012-09-21 19:55','“换班”。我在门口试新键盘，打到中间忘了怎么收尾，又整行擦干净。');
 draft(C,'2012-09-21 20:16','看见那行字亮着，我去还水瓶，转回来它还亮着。那两分钟，我可以大大方方在座位上多赖一会儿。');

 const room=page('chtRoom','room','同桌聊天室　·　四个人，三张桌牌',A,'2023-08-16 18:24',
  '资料室把夜校的聊天框装回来了。三位老同学各挑了当年的一句话，请你把画在桌上的小图还给他们。聚齐了，咱们给第四个座位留句话。',
  '机房复原室','聊天室 聊夭室 机房聊天 群聊 表情包 聊天室记录 同桌聊天室 私聊 桌牌 老表情 机房聊天记录 表情图 聊天框 夜校同桌',[['chtScreen','三张图为什么住进电脑'],['chtAir','门外也有人喊同桌'],['chtFiles','存到哪里去了']]);
 room(E,'2023-08-16 18:39','先说好，原件刻在橡皮上，不能拿来当垫脚的。');
 room(A,'2023-08-16 18:45','橡皮我可不敢借。我还发现一张脸，拿到我那台上边角会闪。');
 room(F,'2023-08-16 19:03','开机看见熟人坐在边上，今天这堂课好上多了。');
 room(D,'2023-08-16 19:45','给风铃小屋捎了一套。纸做的，舔一舔就能往上贴。');
 room(C,'2023-08-16 20:07','第四把椅子还给你留着呢。关掉窗口也没关系，我们都在。');

 Q.people[A]={id:'chtKey',ico:'pc',sig:'上半节你来，下半节我来。',online:'抱着两个热水瓶',hobby:'把老机房里灰掉的按钮重新点亮，给图书角搬凳子',friends:[B,C,J,F],avatars:['2007 灰色回车帽','2015 瓶盖下的半节课','2023 晚课纸船']};
 Q.people[B]={id:'chtDot',ico:'star',sig:'打好了招呼，等你回车。',online:'拣好了一小包像素',hobby:'给老聊天框画小脸，把新消息的提示灯贴在窗台边',friends:[A,D,E,L],avatars:['2007 窗角的新消息','2009 墨水小鱼','2019 开门小屋']};
 Q.doorbell.chtKey=['今天下半节有人坐吗？','我把本子扣着，给你留座。','揭开来，是两页答案。怕风吹跑，我把瓶盖放在第一个空上了。','chtAir-5','第一页的答案'];
 Q.doorbell.chtDot=['给你一张气泡纸，尖尖放哪一边？','靠我这边吧，我手里正好有支笔。','把尖尖再画大一点。底下这张桌子还没有名字，给下一位也留块空。','chtIndex-3','借一截烟囱'];
 const keyPost=page('chtKey','home','先别关，让我看看那颗灰的能不能按',A,'2007-12-11 20:16',
  '上回有人按了半天“送出”，使劲到把鼠标从垫子上按了下去。难得老师没管。一个字打进去，它自己就亮了。',
  '机房水房','按钮 灰色 上机 打字',[['typBook','打完一整行才放车'],['chtWait','一行字打了两分半']],{skin:'lotus'});
 keyPost(G,'2007-12-11 21:07','在隔壁看着呢。前面那台还没插上鼠标。');
 keyPost(A,'2007-12-12 09:22','插上了，垫子底下有张图，画着半个小指头。');
 keyPost(B,'2007-12-12 10:17','少了个指头的手形光标。那是我刚发出去的第一张，凑齐五根我再换。');
 keyPost(C,'2015-06-29 13:10','下半节同学！以后我先把纸留在桌肚里。水瓶别太靠近，我的书皮遇热会卷。');
 keyPost(A,'2023-08-16 21:41','刚还完最后一只壶。好久没摸这只鼠标，底下还压着那半根指头。');

 const dotPost=page('chtDot','home','把窗口关小，右下角那只眼睛就亮了',B,'2007-12-12 22:13',
  '今天画了个小眼睛。新消息来眨两下，不要催。做了几张倒过来试一试，好像有人在抬眉毛。',
  '小脸摊','消息灯 闪烁 表情画 十六格',[['chtScreen','后来的十六格小脸'],['chtWait','正在输入几个字'],['chtRoom','三张一起带走']],{skin:'lemon'});
 dotPost(D,'2009-04-17 11:46','那两张圆胶布找到了。能不能替我在里面各画一个黑点，正好给我贴铅笔盒？');
 dotPost(B,'2009-04-17 18:14','明儿拿走吧。盒盖那条鱼有两只眼睛了。');
 dotPost(E,'2019-07-07 16:23','我那间小屋还差一扇窗，能不能跟你借一只眼？');
 dotPost(B,'2019-07-07 16:55','留到晚上看。开灯之前屋里一片漆黑，开了灯还能瞧见桌上放着一只水瓶。');

 const ink='#33294a',peach='#fa8b65',leaf='#91e0aa',sea='#298397',gold='#ffce57',milk='#fff5d1',berry='#af4261';
 function face(g,id){
  const {box,line,dot,poly,pt,star}=g;
  if(id===0){
   poly(ink,[1,6,15,17,1,26]);poly(peach,[3,10,12,17,3,23]);poly(ink,[12,13,12,4,24,9]);
   dot(18,16,12,9,ink);dot(18,16,10,7,sea);dot(20,17,8,6,leaf);dot(24,14,3,3,milk);dot(25,14,1,1,ink);
   for(let i=0;i<3;i++)line(11+i*3,14,12+i*3,17,sea);
   line(24,19,26,19,ink);star(8,5,gold);pt(22,10,milk)
  }else if(id===1){
   box(5,12,23,17,ink);box(7,12,19,15,milk);box(21,3,5,12,ink);
   poly(ink,[0,15,15,1,31,15]);poly(berry,[4,14,15,4,27,14]);line(8,11,15,5,peach);
   box(9,16,8,8,ink);box(10,17,6,6,gold);box(12,17,1,6,peach);box(18,16,7,13,ink);
   poly(sea,[19,16,24,18,24,30,19,27]);pt(21,22,milk);dot(16,10,2,2,gold);box(2,28,15,2,sea)
  }else{
   for(const y of [24,27])for(let x=y%2?2:6;x<32;x+=9)box(x,y,7,2,sea);
   poly(ink,[0,13,12,14,14,1,29,16,24,24,6,24]);poly(peach,[3,15,26,16,23,22,7,22]);
   poly(ink,[5,20,14,4,24,17]);poly(milk,[7,19,15,7,19,16]);poly(gold,[7,21,26,17,23,22]);box(14,4,2,12,ink);
   poly(berry,[15,2,26,5,15,7]);star(5,7,gold)
  }
 }
 const names=['墨水小鱼','开门小屋','晚课纸船'];
 names.forEach((name,i)=>Q.portrait(name,g=>face(g,i)));
 Q.portrait('灰色回车帽',g=>{
  g.box(3,6,26,21,ink);g.box(4,7,24,18,'#9697ae');g.box(5,8,21,14,'#cecfe0');
  g.line(21,10,21,16,ink,2);g.line(10,16,21,16,ink,2);g.poly(ink,[8,17,14,13,14,21])
 });
 Q.portrait('瓶盖下的半节课',g=>{
  for(let x of [1,15]){
   g.box(x+2,2,10,6,ink);g.box(x+3,3,8,3,gold);g.box(x,7,14,23,ink);g.box(x+2,9,10,19,x===1?peach:sea);
   g.box(x+2,12,10,6,milk);g.box(x+4,14,6,1,ink);g.box(x+4,19,2,6,gold)
  }
 });
 Q.portrait('窗角的新消息',g=>{
  g.box(2,3,28,22,ink);g.box(3,4,26,20,milk);g.box(4,5,24,4,sea);g.dot(14,15,9,5,ink);g.dot(14,15,8,4,leaf);
  g.dot(16,15,4,4,sea);g.dot(16,15,2,2,ink);g.pt(15,14,milk);g.dot(24,24,6,6,ink);g.dot(24,24,5,5,berry);g.star(24,24,gold,3)
 });

 const letters=[
  [names[0],'咕嘟。给你捎条住铅笔盒的小鱼。'],
  [names[1],'过来敲敲门。灯亮了我就知道你在家。'],
  [names[2],'窗边折的纸船，靠岸时替我收一收。']
 ];
 const seats=[
  {who:C,place:'靠窗',icon:2,first:'还记得我坐哪儿吗？下课把书皮卷起来，就能看见河。',ask:'得有一面能兜风的东西。我小时候叠它，一堂课能折满一条河。',yes:'帆尖还在！这回船没沉，我把你的名字折到里头。',source:'inkbNames-3'},
  {who:E,place:'靠门',icon:1,first:'隔着这道门就能闻见晚饭。我的印章要怎么摆才正？',ask:'我在最上面添了个小烟囱。天黑看得见窗里亮着一盏灯。',yes:'进门慢些，印台没收。恭喜你，掌心里有一间自己的房子啦。',source:'inkbNames-2'},
  {who:D,place:'靠墙',icon:0,first:'靠墙那张桌子今天还在吗？铅笔盒里养的那一只，脾气可大。',ask:'有条尾巴，没腿。趴在盒盖上朝我吐泡泡。',yes:'认得！眼睛还是我亲手粘上去的两粒小圆点。',source:'inkbNames-1'}
 ];
 const defaults=['盒盖替你掀开一点。','给下半节的同学留把椅子。','一起坐到窗边吧。'];
 const closing=['我把椅子往墙那边挪了挪，连鱼带铅笔盒都能坐下。','今天水瓶搬到地上。你来得正好，坐我旁边吧。','风来了！给你挪张桌，窗台底下还有两只桨。'];
 const code=v=>Number.isInteger(v)&&v>=0&&v<=7;
 const lineOK=v=>typeof v==='string'&&v.length<=40&&!/[\r\n]/.test(v);
 const choice=i=>Number.isInteger(i)&&i>=0&&i<3;
 Q.goodCht=s=>!!s&&code(s.ok)&&code(s.asked)&&Array.isArray(s.miss)&&s.miss.length===3&&s.miss.every(i=>i===-1||choice(i))&&
  (choice(s.tab)||s.tab===3&&s.ok===7)&&choice(s.bye)&&lineOK(s.note)&&
  (s.sent===null||s.ok===7&&choice(s.sent.face)&&lineOK(s.sent.line)&&s.sent.line.trim().length>0);
 const blank=()=>({ok:0,asked:0,miss:[-1,-1,-1],tab:0,bye:1,note:'',sent:null});
 const state=()=>!S.guest&&Q.goodCht(S.tasks.cht)?S.tasks.cht:blank();
 Q.chatPostage=()=>!S.guest&&S.tasks.cht?.sent&&Q.goodCht(S.tasks.cht)?letters:[];
 Q.paintPostage=(g,i)=>{
  const stamp=art(null,32,32);
  face(stamp,i);g.ctx.drawImage(stamp.c,5,3,26,26)
 };
 const sticker=i=>`<canvas width="32" height="32" data-cht="${i}" role="img" aria-label="${names[i]}"></canvas>`;
 const picked=(s,i)=>!!(s.ok&(1<<i));
 const count=s=>seats.filter((_,i)=>picked(s,i)).length;
 function message(author,body,i=-1,mine=false){
  return `<div class="cht-msg${mine?' mine':''}"><b>${esc(author)}</b><span>${choice(i)?sticker(i):''}${esc(body)}</span></div>`
 }
 function roster(s){
  const rows=seats.map((person,i)=>{
   const label=person.place+' · '+person.who;
   return `<button type="button" class="cht-who" data-act="chtSeat" data-val="${i}" aria-pressed="${s.tab===i}" aria-label="${label}，${picked(s,i)?'已收到':'等回图'}">
    ${picked(s,i)?sticker(person.icon):'<span class="cht-dot">●</span>'}<span>${esc(person.who)}<small>${person.place}${picked(s,i)?' ✓':''}</small></span></button>`
  });
  if(s.ok===7)rows.push(b('chtSeat','四人桌',3,'cht-who','aria-pressed="'+(s.tab===3)+'"'));
  return '<div class="cht-people" role="group" aria-label="同桌名单">'+rows.join('')+'</div>'
 }
 function tray(action,selected){
  return '<div class="cht-tray" role="group" aria-label="机房表情包">'+names.map((name,i)=>
   `<button type="button" data-act="${action}" data-val="${i}" aria-label="${action==='chtFace'?'发':'选'}${name}" ${action==='chtBye'?'aria-pressed="'+(i===selected)+'"':''}>${sticker(i)}<span>${name}</span></button>`).join('')+'</div>'
 }
 function conversation(s){
  const i=s.tab,p=seats[i],done=picked(s,i),miss=s.miss[i],asked=!!(s.asked&(1<<i));
  let log=message(p.who,p.first);
  if(asked){
   log+=message('我','给个提示？',-1,true)+message(p.who,p.ask);
   log+=a(p.source,'翻翻当年的座位帖 ↗','jump cht-source')
  }
  if(done)log+=message('我',names[p.icon],p.icon,true)+message(p.who,p.yes);
  else if(choice(miss)){
   const hint=[i===0?'这位会游泳，我那张得浮在水面上。':'这位会游泳，我想给它找个遮雨的地方。','门能打开啦。可我的桌牌上没有屋顶。','这条船请先留在窗边，我还在等自己的那张。'][miss];
   log+=message('我',names[miss],miss,true)+message(p.who,hint)
  }
  return `<div class="cht-log" role="log" aria-label="与${p.who}的对话">${log}</div>
   <div class="cht-compose">${done?b('chtNext',s.ok===7?'去四人桌 ↗':'下一张空桌 ↗','','primary'):
   '<div class="cht-line"><b>回一张表情</b>'+b('chtAsk',asked?'看原帖 ↗':'问问同桌','','jump')+'</div>'+tray('chtFace')}</div>`
 }
 function reunion(s){
  const {sent}=s;
  const log=message(A,'拎了两瓶水回来。第四把椅子谁坐？')+message(C,'留给把图找齐的那位。')+
   (sent?message('我',sent.line,sent.face,true)+message(A,closing[sent.face]):'');
  const extra=sent&&!here().chtEdit?`<div class="cht-earned"><b>三枚新邮票已放进留言本</b>
   <div class="choices">${a('inkbClear','去窗边同学家留脚印')}${a('den','带回窗台')}${a('inkbSail-8','水瓶谁拿走了')}${a('inkbNames-8','看桌面')}${a('typBook-7','看文件名')}</div>
   ${b('chtChange','换一句话','','jump')}</div>`:
   `<form id="cht-form" class="cht-compose">
    <label for="cht-text">给四人桌留句话，或选张表情</label>${tray('chtBye',s.bye)}
    <div class="cht-line"><input id="cht-text" type="text" maxlength="40" autocomplete="off" value="${esc(s.note)}" placeholder="${defaults[s.bye]}"><button type="submit" class="primary">送出</button></div>${sent?b('chtCancel','保留原句','','jump'):''}
   </form>`;
  return `<div class="cht-log" role="log" aria-label="四人桌">${log}</div>${extra}`
 }
 function panel(s){
  return `<div class="cht-title"><b>▤　夜校同桌</b><span>已收图　${count(s)} / 3</span></div>
   <div class="cht-window">${roster(s)}<div class="cht-main">${s.tab===3?reunion(s):conversation(s)}</div></div>
   <div class="cht-foot">离线重演　·　发言只留在本机校对席</div>`
 }
 function block(r){
  if(r.id==='chtRoom')return S.guest?'<aside class="cht-visitor">档案展品　·　十六格桌牌原稿<div>'+names.map((_,i)=>sticker(i)).join('')+'</div>回校对席可以试用这间聊天室。</aside>':
   '<section class="cht" aria-label="夜校聊天室">'+panel(state())+'</section>';
  if(!['inkbNames-8','inkbSail-8','typBook-7'].includes(r.id))return '';
  const {sent}=state();if(!sent)return '';
  const which={
   'inkbNames-8':[F,'早班我来开机，三张桌牌齐齐整整。光标还没过去，先认出了你留的'+names[sent.face]+'。','typBook-7','再看同名文件'],
   'inkbSail-8':[C,'下半节那位坐下了，瓶子放在门边。我们拿了四把椅子靠在一起，终于能一起念完一个题目。','inkbNames-8','去看那张小桌'],
   'typBook-7':[J,'靠墙存鱼，靠门存屋，窗边还剩一点空。纸船存下来，落在任务栏上面，跟着开始键出发。','inkbSail-8','给同学留把椅子']
  };
  const [name,text,id,label]=which[r.id];
  return `<aside class="cht-return">${sticker(sent.face)}<div><b>${name}　·　机房来信</b><p>${text}</p>${a(id,label)}${a('chtRoom','回到四人桌')}</div></aside>`
 }

 function hydrate(el){
  for(const canvas of el.querySelectorAll('canvas[data-cht]'))face(art(canvas,32,32),+canvas.dataset.cht);
  const box=el.querySelector('#cht-text'),log=el.querySelector('.cht-log');
  if(box)box.oninput=()=>{
   if(S.guest||here().id!=='chtRoom')return;
   const s=state();
   s.note=box.value.slice(0,40);S.tasks.cht=s;persist()
  };
  if(log)log.scrollTop=log.scrollHeight
 }
 function refreshChat(root,s,focus){
  S.tasks.cht=s;
  root.innerHTML=panel(s);
  hydrate(root);
  focusChoice(root.querySelector(focus));persist()
 }
 function action(key,val,button){
  if(!key.startsWith('cht'))return false;
  const root=button.closest('.cht');
  if(!root||here().id!=='chtRoom'||S.guest)return true;
  const s=state(),i=s.tab,k=+val;
  const first='[data-act=chtFace],[data-act=chtNext],#cht-text,.cht-earned [data-go]';
  let focus=first;
  if(key==='chtSeat'&&(choice(k)||k===3&&s.ok===7))s.tab=k;
  else if(key==='chtAsk'&&i<3){
   if(s.asked&(1<<i)){go(seats[i].source);return true}
   s.asked|=1<<i;s.miss[i]=-1;focus='.cht-source'
  }else if(key==='chtFace'&&i<3&&choice(k)){
   if(seats[i].icon===k){s.ok|=1<<i;s.miss[i]=-1}
   else{s.miss[i]=k;focus='[data-act=chtAsk]'}
  }else if(key==='chtNext'&&picked(s,i)){
   const ix=seats.findIndex((_,j)=>!picked(s,j));s.tab=ix<0?3:ix
  }else if(key==='chtBye'&&choice(k)&&i===3){
   s.bye=k;focus='#cht-text'
  }else if(key==='chtChange'&&s.sent){
   here().chtEdit=true;s.bye=s.sent.face;focus='#cht-text'
  }else if(key==='chtCancel'&&s.sent){
   delete here().chtEdit;s.note=s.sent.line;s.bye=s.sent.face
  }else return true;
  refreshChat(root,s,focus);return true
 }
 function submit(form){
  if(form.id!=='cht-form'||S.guest||here().id!=='chtRoom')return;
  const root=form.closest('.cht'),s=state();
  if(!root||s.tab!==3||s.ok!==7)return;
  s.note=form.querySelector('input').value.slice(0,40);
  s.sent={face:s.bye,line:s.note.trim()||defaults[s.bye]};
  delete here().chtEdit;
  refreshChat(root,s,'.cht-earned [data-go]')
 }
 Q.modules.push({block,hydrate,action,submit})
})();
