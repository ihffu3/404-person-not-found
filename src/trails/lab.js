// 夜校三号位。缓存下来的小图和当年传给下一台的画稿分开保存。
(()=>{
 'use strict';
 const page=(...a)=>Q.page(...a),say=(...a)=>Q.reply(...a);
 const connect=(from,id,title)=>(Q.more[from]??=[]).push([id,title]);
 connect('cabbage-3','labPost','看那台绿屏电脑闹了什么事');
 connect('hut3-2','labPost','论坛里把图贴出来了');
 connect('relayPic','labMap','是哪十四台机？找座位');
 connect('rodMat','labCard','鼠标垫下面压过一张借书卡');
 connect('pic','labSheet','机房夜校 · 像素小图');
 connect('hutplane','labWind','往窗外飞的那一架');
 page('labPost','forum','三号机又把我主页换成螃蟹了','三号机','2009-05-04 12:31',
 '周一午休，开机，按小房子，满屏一只蟹。我把地址改回导航站，老师过来验收，按一下，又是它。它还朝老师招手。',{board:'电脑互助',tags:'电脑机房 主页变了 螃蟹 旁蟹 螃谢 三号机 3号机 绿色显示器',links:[['labMap','先看哪张桌子'],['labSheet','我记得它去年还没钳子']]});
 say('labPost','重楼','2009-05-04 12:34','先别重装。小房子旁边一共有几颗钮？');
 say('labPost','三号机','2009-05-04 12:35','向左，向右，停，房子。房子是粉笔画上去的。');
 say('labPost','水塔下','2009-05-04 12:37','……你点的会不会是桌面上一张照片。');
 say('labPost','三号机','2009-05-04 12:39','不是照片，我拿鼠标在蟹背上一搭，出了一行「下一位请往右传」。');
 say('labPost','折耳朵','2009-05-04 12:42','传给我那个？我一直以为是发给右手边的人。最后一排靠墙的怎么办？');
 say('labPost','路由表','2009-05-04 12:45','你们坐的背对背。去年暑期班排的座位表在图床。我正好去取黑板擦。',{links:[['labMap','把两排连起来看']]});
 say('labPost','小光圈','2009-05-04 13:04','拍了张。粉笔印歪歪扭扭，右下角有个点。等我压小再传。');
 say('labPost','白菜帮','2009-05-04 18:26','中午那个点是不是还在闪？不是坏点！那是我专门给它添的腮。');
 say('labPost','重楼','2009-05-04 18:32','粉笔小房子是接力板自己的首页。机器记住的是昨晚最后一个开的文件。把它另存到小屋，作业本别再搁上面了。',{links:[['labSheet','右下角放大图'],['cabbage','去原作者家']]});
 say('labPost','三号机','2009-05-05 12:29','试了。网页上有两间房子，粉笔的打开蟹，蓝色的才回导航站。以后不随便拦老师了。');
 page('labMap','pic','夜校机房 · 凳子底下的号码','路由表','2008-08-15 21:05',
 '开班照只拍出两排后脑勺。老师让我拿点阵图把号补齐。第一排面朝黑板，从左坐到右，第二排面朝门，背靠背，挨着过道的两台用一根插线板。',{tags:'座位表 十四台 机房接力 三号机 3号机 头像', links:[['relayPic','贴在白板上的十四格'],['labSheet','每画一笔存一张']]});
 say('labMap','纸飞机','2008-08-15 21:22','过道那两台的鼠标线都没插好，明天我来。');
 say('labMap','路由表','2008-08-15 21:26','一号的椅子刚刷了漆。坐着觉得凉快的先看看裤子。');
 say('labMap','小光圈','2008-08-15 22:06','我在四号。班长坐十一号时，我一抬头居然没看见他。');
 say('labMap','三号机','2008-08-16 21:51','十一号和你背靠背呢。第一排传到最靠过道的七号，就转身递给背后那个。');
 say('labMap','纸飞机','2008-08-16 22:51','七传八那一下听见插线板响，我心都凉了。幸好是有人嗑瓜子。');
 say('labMap','路由表','2008-08-17 09:02','昨晚没传完那张，我赶着还书，先画在纸上了。谁看见我的小蓝本没有？',{links:[['labCard','找那张还书卡']]});
 page('labSheet','pic','一格一格数出来的钳子','小光圈','2009-05-04 17:58',
 '别盯着大图看。左钳是一块红，放到八倍才看出有三个人的笔迹。最右边那个白格子里，鼠标点下去会出现一支笔。',{tags:'像素 头像接力 钳子 画笔 螃蟹',links:[['labPost','原来的求助'],['relayPic','回到接力板']]});
 say('labSheet','折耳朵','2009-05-04 18:03','方格小人好看。现在换头像，只剩圆圆一截边给人看。');
 say('labSheet','路由表','2009-05-04 18:05','看清楚右下角那行小字了吗？笔尖是蘸了墨，还是漏印的一个点？');
 say('labSheet','白菜帮','2009-05-04 18:08','等下，我找到那张纸的照片了。长钳、短钳、能夹车票的钳。中间那版给老师签过名。');
 say('labSheet','三号机','2009-05-05 12:31','纸上长钳那条黑边原来是还书的日戳，怪不得我怎么描都不对。');
 say('labSheet','图书角','2017-07-03 14:12','迁站那天拆了旧桌子。十四号机跟前的窗缝里有一截尺，还有张扁扁的纸飞机。谁折的？',{links:[['labWind','小飞机的照片']]});
 page('labCard','room','借阅卡 · 最后一枚章盖在反面','图书角','2008-08-17 08:54',
 '借出《楼下的生物课》一本。封底的卡夹不见了，收书时只好把日期敲到画纸上。还书人一直站在柜台跟前等印泥干。',{tags:'借书证 归还日期 第十四格 画纸 借书卡 还书印',links:[['labMap','查他的那台电脑'],['labWind','那张纸后来去哪儿了']]});
 say('labCard','三号机','2008-08-17 09:04','蓝本是我的！背面小方格是从书里描的招潮蟹。');
 say('labCard','图书角','2008-08-17 09:21','不对，你的蓝本里是俩乒乓球拍。这个翻开缝里还掉出一撮沙子。');
 say('labCard','路由表','2008-08-17 11:08','我的。昨天跑着还书，口袋里的粉笔掉进去了。大钳和小钳我都画了，最后十来格还空着。');
 say('labCard','图书角','2008-08-17 11:20','下回来把卡夹带着。夜校下课铃和闭馆铃差五分钟，够走过来。');
 say('labCard','路由表','2015-08-16 21:17','现在下课我得多等一会儿。以前借书的那拨小孩，来帮我把桌上的球都收回去了。');
 Q.people['路由表']={id:'labWind',ico:'pc',sig:'从最靠里的那台往外传。',online:'末班车之前',hobby:'给坏键盘配脚垫',friends:['三号机','图书角','纸飞机'],avatars:['2008 门缝里的一架飞机','2015 红面球拍','2022 对折的借阅卡']};
 page('labWind','home','能飞过两排机子的纸','路由表','2008-08-18 21:10',
 '最后一格没能留在电脑里。我把有印子的纸叠成飞机，想飞到教室门口。它掉在两排机器中间，我到放学也没够着。',{skin:'star',tags:'纸飞机 还书卡 机房 最后一格',links:[['labCard','那枚印子长这样'],['hut3','去找绿屏的同桌']]});
 say('labWind','纸飞机','2008-08-18 21:14','给机翼往上折一点。你那架不会摔，就是落地以后一直滑。');
 say('labWind','路由表','2011-04-28 20:42','我在墙上粘了个纸环，比着扔，一共十七次。最后把纸环砸下来了。');
 say('labWind','路由表','2015-08-17 19:40','回去教小孩打球，第一天练捡球。有个孩子贴地一看，喊了声教练，墙脚有蟹。');
 say('labWind','图书角','2017-07-03 14:16','我从窗框里给你揭下来了。红印刚好骑在翅膀缝上，折起来就成两只钳子。');
 say('labWind','路由表','2017-07-03 21:25','寄到老地址就行。夜校隔壁那个柜台还收信吗？');
 say('labWind','图书角','2017-07-04 08:32','收。现在改借球拍了。');
 say('labWind','路由表','2022-11-11 21:10','把它摊平，拿书压了一冬天。红点现在像一枚小按钮。');
 say('labWind','路由表','2023-08-17 10:26','图书角把纸折回去复印给我。行了，那只蟹今年能自己夹票。',{links:[['labPress','试试新钳子']]});
 Q.people['图书角']={id:'labPress',ico:'folder',sig:'球拍按号还，书按架还。',online:'下午四点开柜',hobby:'在卡片背面练反字',friends:['路由表','三号机','白菜帮'],avatars:['2008 红圆章','2014 蓝色卡匣','2023 两只蟹钳']};
 page('labPress','home','给它一对能响的钳','图书角','2023-08-17 10:30','把投递口移到小蓝本背面。顺着机位走，抄下最后一台电脑里的小图，再把还书章折起来看看。三副钳子都能试，点螃蟹试试松紧。',{skin:'pixel',tags:'蟹钳 印章 桌宠 机房',links:[['labMap','查座位表'],['labCard','借阅卡背面'],['relayPic','补好第十四格']]});
 say('labPress','三号机','2023-08-17 10:38','我带的那个显示器会把红钳照成黑的。今天终于看见它脸红。');
 say('labPress','路由表','2023-08-17 10:45','给它夹一张票，哪头都行。小时候我攒了三盒车票，想拿来换一张船票。');
 say('labPress','白菜帮','2023-08-17 10:49','我还是喜欢最初那对。它一抬手，总感觉像要跟我击掌。');

 const models=['红豆钳','蓝尺钳','金色大钳'];
 const tools=['开信箱','翻剪贴簿','叫小蟹'];
 const trayNames=['小蟹替你打开值班信箱','小蟹替你打开剪贴簿','叫来桌面小蟹，击掌或带路'];
 const fills=['#ff574c','#4dbcf0','#ffb735'], highlights=['#ffc9a2','#aaf2ff','#fff09c'];
 const status=()=>S.tasks.lab??={};
 function claw(can,style){
  can.width=24;can.height=24;
  const c=can.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(jewel('crab'),0,0);
  const shade=fills[style]||fills[0],light=highlights[style]||highlights[0];
  function rect(x,y,w,h,col=ink){c.fillStyle=col;c.fillRect(x,y,w,h)}
  for(const m of [0,1]){
   c.save();if(m){c.translate(24,0);c.scale(-1,1)}
   c.clearRect(0,0,7,10);
   if(style===0){
    rect(1,4,5,7);rect(0,6,7,4);rect(1,6,5,3,shade);rect(2,5,3,5,shade);rect(2,6,2,1,light);rect(4,3,2,4);rect(4,3,1,2,'#fff2cd')
   }else if(style===1){
    rect(0,1,3,9);rect(5,2,2,8);rect(1,7,5,4);rect(1,2,1,7,shade);rect(2,8,4,2,shade);rect(1,3,1,1,light);rect(5,5,1,3,shade);rect(2,4,1,1,light);rect(2,6,1,1,light)
   }else{
    rect(1,3,5,8);rect(0,5,8,5);rect(0,2,3,5);rect(5,1,3,4);rect(1,3,1,3,shade);rect(6,2,1,4,shade);rect(2,4,3,1,'#ffec8b');rect(1,6,6,3,shade);rect(2,7,4,3,shade);rect(2,6,2,2,light)
   }
   c.restore()
  }
 }
 // 小光圈留下的是接力板的缓存。先把白格、腮和格号还原在原画上，再从这张图取右下角。
 // 铅笔只在照片里试一下，不替玩家给第十四格交稿，也不读取后来挑选的钳子。
 function printCorner(pair,pen){
  const source=pair.querySelector('[data-lab-source]'),zoom=pair.querySelector('[data-lab-crop]');
  const {ctx,box,pt,line}=art(source,32,24);
  box(0,0,32,24,'#a8dbc3');
  for(let y=0;y<24;y+=2)box(0,y,32,1,'#bbe6cb');
  box(0,0,32,2,'#245770');box(1,0,5,1,'#94edda');
  for(let x=24;x<31;x+=3)box(x,0,2,1,'#ffde8c');
  ctx.drawImage(jewel('crab'),1,0);
  box(18,13,2,3,'#ffbf92');pt(19,14,pen?'#bc1730':'#940d29');
  box(24,12,8,8,'#234e68');box(25,13,6,6,'#fff');
  if(pen){
   line(26,16,28,14,ink,2);line(27,17,29,15,ink);
   line(27,16,29,14,'#f39832');pt(29,14,'#e84259');
   pt(26,17,'#ffcf73');pt(25,18,ink)
  }
  // 右下是格号 14。单像素字和笔尖一样也会被放进取景框。
  box(22,20,10,4,'#245770');
  box(24,20,1,4,'#fff4bd');pt(23,21,'#fff4bd');
  box(27,20,1,3,'#fff4bd');box(28,22,2,1,'#fff4bd');box(29,20,1,4,'#fff4bd');
  const enlarged=art(zoom,128,96);
  enlarged.ctx.drawImage(source,16,12,16,12,0,0,128,96)
 }
 function cachePhoto(){
  const start=S.guest?'<div class="lab-pair">':'<button id="lab-pen" type="button" data-act="labPen" class="lab-pair" aria-pressed="false" aria-label="点白格，试试第十四格的画笔">';
  const pair=`${start}
   <span><span class="lab-img"><canvas data-lab-source width="32" height="24" role="img" aria-label="接力板上的小蟹，黄框圈住右腮和第十四格"></canvas><span class="lab-corner"></span></span>原图</span>
   <span><span class="lab-img lab-zoom"><canvas data-lab-crop width="128" height="96" role="img" aria-label="右下角放大图，右腮有一粒红点，旁边的白格下面是 14"></canvas></span>右下角</span>
   ${S.guest?'</div>':'</button>'}`;
  return `<figure class="lab-cache">${pair}
   <figcaption><span>右腮那点红，像颗痣。</span>${S.guest?'':'<label for="lab-pen"><span class="lab-hint" role="status">点白格试笔。</span></label>'}</figcaption></figure>
   ${S.guest?'':`<div class="lab-counter">${a('labPress','去图书角柜台','primary')}<span>三副钳子的试样</span></div>
    <div class="lab-case lab-samples">${models.map((name,i)=>`<button data-act="labDetail" data-val="${i}" class="tool"><canvas data-lab-claw="${i}" aria-hidden="true"></canvas>${name}　＋</button>`).join('')}</div>`}`
 }
 // 在机房实地找座与平面图路线使用相同的登记，试错不会清空已经交接过的两台。
 function passSeat(n){
  const s=status(),idx=s.pass||0;
  if(idx===3||S.guest)return '';
  if(n!==[7,8,14][idx])return n===3&&idx===0?'三号是被小蟹占了主页的那台。先看哪台挨着过道。':['窗在左手边。过道在另一头。','不用走到门口，原地转身就好。','顺着第二排的号，往门框那头找。'][idx];
  s.pass=idx+1;return ''
 }
 Q.labRoute={seat:passSeat,card:blueCard,resume,follow,stamp(){if(!S.guest)status().stamp=true}};
 function follow(button,other){
  const target=button.dataset.go;
  if(target==='labPress'&&!S.guest&&button.closest('#r-relayPic .lab-next,#r-labSheet .lab-counter'))
   return showStep('labPress',{},other);
  if(target!=='labSheet'||here().id!=='labPost'||!button.closest('#r-labPost-9'))return false;
  go('labSheet',{},other);
  if(here().id!=='labSheet'||S.hidden)return true;
  const photo=paper.querySelector('#r-labSheet .lab-cache');
  if(!photo)return true;
  const box=photo.getBoundingClientRect(),view=paper.getBoundingClientRect();
  if(box.bottom>view.bottom)paper.scrollTop+=Math.max(0,box.top-view.top-8);
  photo.querySelector('button')?.focus({preventScroll:true});
  persist();
  return true
 }
 function resume(_last,origin,button){
  const s=S.tasks.lab||{};
  if(S.guest||Q.practicing()||!S.tasks.crab||s.claw!=null)return false;
  // 任务本里点未收的那封信，才接着办下一件事。普通的「续上页」仍读原位置。
  if(!button?.closest('#memo,#jobPages'))return false;
  return showStep(s.pass!==3?'labMap':!s.stamp?'labCard':'labPress',origin)
 }
 function showStep(next,origin,other=false){
  const v=here();
  if(!other&&next===v.id&&!v.anchor&&!v.hits?.length&&!S.hidden)shut();
  else go(next,origin||{},other);
  if(here().id!==next||S.hidden)return true;
  const target=paper.querySelector('.lab-case,.lab-hall,[data-act=labFold],.lab-counter button');
  if(target){
   if(!target.matches('button'))target.tabIndex=-1;
   focusChoice(target);
   persist()
  }
  return true
 }
 function seatboard(){
  const s=status(),n=s.pass||0;
  const pc=i=>`<button class="lab-pc${(i===7&&n>0)||(i===8&&n>1)||(i===14&&n>2)?' passed':''}" data-act="labSeat" data-val="${i}" aria-label="第 ${i} 台电脑">${icon(i===3?'crab':'pc')}<b>${String(i).padStart(2,'0')}</b></button>`;
  return `<section class="lab-hall">
  <div class="lab-black">夜校　·　黑板</div>
  <div class="lab-rows">${[1,2,3,4,5,6,7,14,13,12,11,10,9,8].map(pc).join('')}</div>
  <div class="lab-exits"><b>← 门口</b> <span>第二排　·　背对黑板</span> <b>过道 ↑</b></div></section>
  <div class="choices">${n===3?a('labCard','十四号留了一张卡','primary'):b('labReset','重走传图路线')}</div>
  <p role="status" class="lab-msg">${['先点第一排靠过道的那台。','站起来，身后是谁？','沿第二排往门边传。最后一台是谁？','第十四台靠着门框。下面压着一本小蓝本。'][n]}</p>`
 }
 // 蓝本背面的铅笔稿和日戳共用一张方格纸。印章的末笔与右脚共用落点，
 // 折痕从「还」字里穿过，和后来在柜台挑的桌宠钳子无关。
 function stampPrint(c){
  const {ctx:g}=art(c,640,320),red='#b23437',pencil='#2c537d',seam=170;
  g.scale(2,2);g.lineJoin='round';g.lineCap='round';
  const stroke=(path,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.stroke(new Path2D(path))};
  g.fillStyle='#eff7ff';g.fillRect(0,0,320,160);
  g.fillStyle='#daeaf9';g.fillRect(seam,0,320-seam,160);
  for(let i=0;i<=320;i+=16)stroke('M'+i+' 0v160','#abc9df',.6);
  for(let i=0;i<=160;i+=16)stroke('M0 '+i+'h320','#abc9df',.6);
  const foot=220;
  for(const side of [0,1]){
   g.save();if(side){g.translate(320,0);g.scale(-1,1)}
   stroke('M215 76L245 63L249 48 M221 89L255 81L267 99 M'+foot+' 100L248 100L257 122 M211 117L233 121L234 139',pencil,4);
   stroke('M183 55L187 39',pencil,4);
   g.beginPath();g.arc(188,35,7,0,7);g.fillStyle=pencil;g.fill();
   g.fillStyle='#fff';g.fillRect(185,30,4,4);
   // 纸缝两侧的两道弧印，合在原稿上就是高举的大钳。
   const claw=new Path2D('M244 54C224 52 219 25 235 13L244 33L266 13C276 32 267 53 244 54Z');
   g.fillStyle=red;g.fill(claw);
   stroke('M231 31Q233 45 246 47','#ffe4d6',2.6);
   g.restore()
  }
  for(const [rx,ry,w] of [[64,46,3],[60,42,1.5]]){
   g.beginPath();g.ellipse(160,94,rx,ry,0,0,Math.PI*2);
   g.strokeStyle=red;g.lineWidth=w;g.stroke()
  }
  stroke('M112 69H137V81H113 M113 76V94Q113 99 119 99H135Q140 99 140 91',red,3.8);
  stroke('M164 68H193 M182 69Q175 81 163 87 M178 76V93 M184 79L194 87 M151 68L157 73 M149 81H157L153 87L157 92L148 100',red,3.6);
  stroke('M153 96C168 90 173 106 202 100H'+foot,red,4);
  g.textAlign='center';g.fillStyle=red;g.font='bold 17px Consolas,monospace';
  g.fillText('08 · 16',160,123);
  // 纸脊处的印泥稍浅，左右两面仍能对齐。
  g.fillStyle='#4876a044';g.fillRect(seam-3,0,3,160);
  g.fillStyle='#ffffffaa';g.fillRect(seam,0,1.6,160);
  stroke('M'+seam+' 2v18 M'+seam+' 142v16',pencil,1.3);
 }
 function blueCard(){
  const s=status();
  return `<div class="lab-card">
   <div><b>夜校借阅证　·　14</b><small>　续借一次</small></div>
   ${s.stamp?`<div class="lab-fold"><canvas data-lab-print width="640" height="320" aria-label="八月十六日的已还章。折痕穿过还字，右脚接着最后一捺，两道红印成了举起的蟹钳。" role="img"></canvas></div><small>折痕穿过「还」字，那捺刚好碰到右脚。</small>`:`<p>2008-08-11　借　楼下的生物课</p><p>2008-08-16　还　见背面</p>`}</div>
   <div class="choices">${s.stamp?a('labPress','去柜台套印','primary'):b('labFold','把纸翻过来，沿线对折','','primary')}</div>`
 }
 function cabinet(){
  const s=status();
  if(s.pass!==3||!s.stamp||!S.tasks.crab)return `<div class="lab-counter">${s.pass!==3?a('labMap','还没查过最后的座位'):''}${!s.stamp?a('labCard','还缺那枚章'):''}${!S.tasks.crab?a('relayPic','先让小蟹夹到船票','primary'):''}</div>`;
  return `<div class="lab-case" role="group" aria-label="图书角柜台，挑一副钳子">${models.map((t,i)=>`<button class="tool" data-act="labClaw" data-val="${i}" aria-pressed="${s.claw===i}"><canvas data-lab-claw="${i}" aria-hidden="true"></canvas>${t}<small>${tools[i]}</small></button>`).join('')}</div>
  ${s.claw!=null?`<p>图书角　「点任务栏上的印章，${trayNames[s.claw]}。」</p>${b('labClear','换回原来的钳子')}`:''}`
 }
 Q.petClaw=()=>{
  const k=S.tasks.lab?.claw;
  return Number.isInteger(k)&&models[k]?{name:models[k],paint:can=>claw(can,k)}:null
 };
 Q.crabPrint=()=>{
  if(S.guest||Q.practicing())return null;
  const look=petLook();
  if(!look.pose)return null;
  const c=document.createElement('canvas');c.width=c.height=24;
  paintPet(c,look);
  c.dataset.caption='机房小蟹 · '+look.label;
  return c
 };
 Q.updatePet=()=>{
  const pet=$('pet'),look=petLook(),{label,claw:style}=look;
  if(S.guest)pet.hidden=true;
  pet.setAttribute('aria-label',label?'戳戳螃蟹 · '+label:'戳戳螃蟹');
  // 存档恢复时，徽标可能还没被 icons() 换成画布。
  for(const home of [pet,$('petHome')]){
   const slot=home?.firstElementChild;
   if(!slot)continue;
   const can=slot.matches('canvas')?slot:jewel('crab');
   if(can!==slot)slot.replaceWith(can);
   paintPet(can,look)
  }
  let button=$('labTask');
  if(!S.pet||!style){button?.remove();return}
  if(!button){
   button=document.createElement('button');button.id='labTask';button.dataset.act='labTap';
   button.innerHTML='<canvas aria-hidden="true" width="24" height="24"></canvas>';$('tray').insertBefore(button,$('clock'))
  }
  button.title=style.name+' · '+trayNames[S.tasks.lab.claw];
  button.setAttribute('aria-label',button.title);
  paintPet(button.firstElementChild,look)
 };
 const justDrew=new WeakSet();
 Q.modules.push({
  block(r){
   if(r.id==='labSheet')return cachePhoto();
   if(S.guest)return '';
   if(r.id==='labMap')return seatboard();
   if(r.id==='labCard')return blueCard();
   if(r.id==='labPress')return cabinet();
   if(r.id==='relayPic'&&S.tasks.crab)return `<div class="lab-next">${a('labPress','柜台还有三副钳子',S.tasks.lab?.claw==null?'primary':'jump')}</div>`;
   if(r.id==='labPost'&&S.tasks.lab?.claw!=null)return '<p class="lab-good">三号机刚回了一句　「瞧见没，现在它归你管。」</p>'
  },
  hydrate(el){
   const pair=el.querySelector('.lab-pair');
   if(pair)printCorner(pair,pair.getAttribute('aria-pressed')==='true');
   const book=el.querySelector('#r-relayPic .crabbook'),next=el.querySelector('.lab-next');
   if(book&&next){
    book.prepend(next);
    const caption=book.querySelector('#pieceCaption'),pose=crabPoses[S.tasks.crab-1];
    if(caption&&pose)caption.textContent='第 14 格　·　小蟹把红票'+pose[0]+'。'
   }
   if(book&&!S.tasks.crab)book.addEventListener('click',e=>{
    if(e.target.closest('[data-act=drawCrab]'))justDrew.add(here())
   });
   for(const c of el.querySelectorAll('canvas[data-lab-print]'))stampPrint(c);
   for(const c of el.querySelectorAll('canvas[data-lab-claw]'))claw(c,Number(c.dataset.labClaw))
  },
  after(v){
   if(justDrew.delete(v)&&!S.guest&&!S.hidden&&!v.anchor&&!v.hits?.length)
    focusChoice(paper.querySelector('.lab-next [data-go=labPress]'))
  },
  action(k,v,button){
   if(!k.startsWith('lab'))return false;
   if(S.guest)return true;
   const n=Number(v);
   if(k==='labPen'){
    const pen=button.getAttribute('aria-pressed')!=='true';
    button.setAttribute('aria-pressed',pen);
    button.closest('.lab-cache').querySelector('.lab-hint').textContent=pen?'收起画笔。':'点白格试笔。';
    printCorner(button,pen);
    return true
   }
   if(k==='labDetail'){
    modal('柜台试样　/　'+models[n],`<canvas data-lab-claw="${n}" class="lab-large" role="img" aria-label="${models[n]}放大的像素图"></canvas><p>${['图书角把钳尖磨成了两粒小红豆。','尺子缺了一个角。图书馆量书脊的那一把。','两只大钳拼一对日戳。左右一合，字就挤到中间。'][n]}</p>${a('labPress','去柜台试一试')}`);
    return true
   }
   const s=status();
   switch(k){
    case 'labSeat':{
     const error=passSeat(n);
     if(error)reject('seat',error);else refresh();
     break
    }
    case 'labReset':s.pass=0;refresh();break;
    case 'labFold':Q.labRoute.stamp();refresh();break;
    case 'labClaw':
     s.claw=n;S.pet=true;refresh();notify('点任务栏上的印章，'+trayNames[n]+'。');break;
    case 'labClear':delete s.claw;refresh();break;
    case 'labTap':
     if(!S.quiet&&!reduce&&!document.hidden)$('labTask').animate([{transform:'rotate(-10deg)'},{transform:'rotate(12deg)'},{transform:'none'}],{duration:340});
     if(s.claw===0)openMail();
     else if(s.claw===1)album();
     else touchPet();
     break;
    default:return false
   }
   return true
  }
 });
})();
