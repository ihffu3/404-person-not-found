// 江面电台把八分钟的值班带做成了本地试播台。电话和图床共用一根线，不发网络请求。
(()=>{
 'use strict';
 const A='回铃',B='第六声',C='纸飞机',D='茶缸盖',E='小茶匙',F='白菜帮',G='三号机',H='电波糖',J='铜哨子';
 function page(id,site,title,who,at,text,board,tags,links,extra={}){
  Q.page(id,site,title,who,at,text,{board,tags,links,...extra});
  return (name,time,body,more=[])=>Q.reply(id,name,time,body,more)
 }
 (Q.more['finPocket-4']??=[]).push(['mdmWire','哥哥来认领那根电话线']);
 (Q.more['pgrFind-8']??=[]).push(['mdmPot','电台翻到一卷更早的「请讲」']);
 Q.echoPlace(A,t=>!!t.mdm?.done,'finPocket-4','这回，回铃替妹妹守到了最后一格');
 Q.echoPlace(D,t=>!!t.mdm?.done,'pgrFind-8','茶缸盖想起了第一次说请讲的地方');

 const wire=page('mdmWire','forum','我拔的。桌上还有半碗馄饨，先别砸门',A,'2007-07-15 00:13',
  '我妹等一条鱼露头，门口有人等我开门。我把线从猫背上拔下来，插到座机上，守着等它响。等了半天，原来楼下那人就抱着个敲门的架势，一只手拎馄饨，一只手捧着汤。',
  '深夜互助','一根线 座机 白扣子 拔掉电话线 忙音',[['finPocket-4','她说等鱼只差半秒'],['mdmShow','隔年真的等来三通'],['mdmDesk','去电台替她收完']]);
 wire(C,'2007-07-15 00:16','我们家门口有个门铃，你是不是忘了？');
 wire(A,'2007-07-15 00:17','捧着汤那个也忘了。');
 wire(F,'2007-07-15 00:25','小蓝鱼明天也在的。上头的泡我改小一号，先别把这张扔了。');
 wire(C,'2007-07-15 00:29','算了，今天先看碗里的。十三个，剩下的应该在我哥那半碗。');
 wire(B,'2007-07-15 11:14','昨晚我给你打了次电话，嘟嘟两下，不肯接。刚刚再打，有个小的代你接了，说给你五分钟穿裤子。');
 wire(A,'2007-07-15 11:19','穿好了。刚才还得把听筒换个地方，线不够长。');
 wire(C,'2008-06-30 19:21','我哥把那张图又带去夜校了。见着他让他顺便把空饭盒拿回来。',[['mdmShow','八分钟，看看网够不够用']]);

 const show=page('mdmShow','radio','晚七点，一根线够不够传过一缸鱼',B,'2008-06-30 15:07',
  '八分钟节目，三通预约来电。原定楼下接电话，楼上把压轴那张图收进来。刚到夜校一看，楼上楼下分的是同一个号。广播照常，听众帮忙在纸上给我挪挪位置。',
  '晚间串台','夜校热线 上网 接听 收鱼 江面夜话',[['mdmCard','看完手写的三张条'],['mdmWire','小蓝鱼和馄饨'],['mdmDesk','把你的排法拨一次']]);
 show(H,'2008-06-30 15:16','楼道拉着线，不要跨。蜷一截拿凳子压住，否则又有人抱走一头。');
 show(D,'2008-06-30 15:40','你们谁来水房接一下？上回我一说喂，对面也说喂，到最后一壶水都开了。');
 show(B,'2008-06-30 16:03','您说请讲试试。我给您把这两个字写在听筒背面。');
 show(J,'2008-06-30 17:39','我就排中间行吗？头一段乐队排练，末一段家里叫吃饭。');
 show(C,'2008-06-30 18:10','最后一通给我留着，我到楼下用隔壁的座机。谁都不许先给他提醒。');
 show(A,'2008-06-30 18:56','猫亮了，前面一排小灯从左到右跑。');
 show(F,'2008-06-30 19:15','来晚了。草稿里那颗扣子看着晃眼吗？我拿白水粉点的，很厚。');
 show(H,'2008-07-01 09:28','昨晚值班的小伙子连纸都折回家了。下回借个信封来折，别动我的通话表。',[['mdmCard','纸上的三道折痕']]);

 const card=page('mdmCard','pic','听筒垫纸，折过三道，第二道穿过名字',H,'2008-07-01 09:02',
  '给昨晚没赶上的看看。字写在一起的两分钟，挑一分钟空出来就够了。别看开头那格是空白，灯亮着，正收第一口呢。',
  '电台台本','电话预约 单线 八个格子 号码簿',[['mdmShow','开播前的留言'],['mdmDesk','看小灯排时间']],{
   detail:'19:01 或 02　水房师傅试接。\n19:03 或 04　排练室吹哨的小伙子。\n19:06 或 07　拎着空饭盒的小姑娘。纸上原来只写了“盒”。'
  });
 card(B,'2008-07-01 09:42','没写饭，怕让她哥看见。');
 card(D,'2008-07-01 11:12','电话贴在壶上了，第一句我听得可清楚。');
 card(J,'2008-07-01 15:11','那是我烧水还是你排练？两边都响得很。');
 card(G,'2010-02-25 10:34','听筒垫纸边上八个圆圈借用一下，给下载的小窗排八个灯。',[['mdmCats','那排小灯旁边写着几个字']]);

 const cats=page('mdmCats','room','最后一盏绿灯一灭，就得从头来过吗',A,'2010-02-27 10:35',
  '头年家里换了宽带。前天整理柜子，白盒子还缠着两根短线，线那头系着我妹的粉橡皮筋。借机房的旧系统，给它再跑一次。有人愿意把收了一半的图留着接着收吗？',
  '老机器再开张','老猫 灯号 宽带 续传 下载器 进度条',[['mdmCard-4','三号机在桌边画了一排小灯'],['mdmDesk','让出线路，再从断开的地方接上']]);
 cats(G,'2010-02-27 10:46','开小窗，点“记住断开的地方”。我用过，昨晚等不及去睡了，今天回来只少一角。');
 cats(F,'2010-02-27 11:24','少哪一角？要是右下，恰好差一块水草。');
 cats(A,'2010-02-27 11:29','画面齐的。他把窗口开到桌沿外面去了。');
 cats(C,'2010-02-27 13:09','先摁住那个蓝条，往里拽。还有，我找这根橡皮筋找了一秋天。');
 cats(G,'2010-02-27 14:02','拽进来了，连底下那行保存也能点了。');

 const pot=page('mdmPot','radio','师傅，是你先说的请讲，还是我',B,'2013-04-14 20:18',
  '茶缸师傅的女儿来问。我想起夜校那台机子，背后贴了一溜便条，刚才打电话过去，接电话的人照着念了前三行。头一句还在。',
  '听众找带子','值台 接电话 夜校 水房 请讲',[['pgrFind-8','家里那位比画了个碗'],['mdmShow-3','写在听筒背面的两个字'],['mdmDesk','让师傅再接一回']]);
 pot(E,'2013-04-14 20:32','难怪。他两只手忙不过来，把听筒夹在肩上，对着锅盖也来一句。');
 pot(D,'2013-04-14 20:39','一锅汤炖了四十分钟，剩下八分钟叫我接班。八分钟我在行。');
 pot(B,'2013-04-14 21:03','我说我写过，他说自己会。后来一个比一个客气，谁都不肯先搁电话。');
 pot(H,'2022-06-30 14:06','便条带来了，背面的胶都干了，只有压在听筒下面那块还粘手。',[['mdmDesk','给第一个电话留一分钟']]);

 const showDesk=page('mdmDesk','radio','拨号上网 · 一根线，八分钟',H,'2022-06-30 17:26',
  '点时间格，在上网和接电话间切换。收满十二格图，接齐三通电话。',
  '旧节目试播台','拨号上网 拔号上网 断点续传 断点续穿 电话占线 上网卡 网速 调制解调器 拨号猫 老式上网 断网 来电显示 电话线 进度条 拨号声 掉线',[['mdmCard','手写的三个约定'],['mdmCats','说说会记住进度的下载小窗'],['mdmPot','谁在锅边接电话']]);
 showDesk(B,'2022-06-30 18:27','绿灯亮几粒，收进来几格。灯少的时候说两句，划得来。');
 showDesk(E,'2022-06-30 19:16','我爸拿筷子在报纸上点了三下，说他还会排。');
 showDesk(A,'2022-06-30 19:32','把屏幕右下角给我妹空着，那块她小时候拿橡皮圈过。');
 showDesk(C,'2022-06-30 19:39','我找了好几年的那根！快把饭盒也交了。');

 Q.people[A]={id:'mdmKnot',ico:'pc',sig:'你先接，一会儿我再来。',online:'盘到第三圈电话线',hobby:'把掉线的下载接起来，帮妹妹留一只旧饭盒',friends:[B,C,G,F],avatars:['2007 电话线上的粉皮筋','2009 绿灯满格的猫','2022 蓝鱼红尾巴']};
 Q.people[B]={id:'mdmSix',ico:'moon',sig:'等一等，有人从屋里往外跑。',online:'把秒针拨慢一点',hobby:'替没接通的听众多等两声，记夜校热线的接听时刻',friends:[A,D,H,J],avatars:['2008 一圈圈的听筒线','2013 贴住喂的便签','2022 六下铃声']};
 Q.doorbell.mdmKnot=['桌上这根粉的能借一下吗？','拿去吧，别捆得太紧。','我把电话线收起来了。皮筋往空饭盒上套，汤没洒出来，人先给烫着了。','mdmCats-4','原来拿它捆过什么'];
 Q.doorbell.mdmSix=['我先挂了，再给你打一个？','你别动，我就在这儿。','第六声前接起来了。窗下的小孩在跳绳，刚刚轮到我替他数。','mdmShow-2','找水房的听筒'];
 const knot=page('mdmKnot','home','家里只有一台机子，妹妹却有两只鼠标',A,'2007-07-15 13:20',
  '手边一只接着线，膝上那只没接，拿给我，说好了一人一只。等我把线绕出来，已经没我的位子了。',
  '饭盒隔层','线圈 鼠标 鼠标垫 旧电脑',[['mdmWire','昨晚上没吃完的半碗'],['mdmCats','橡皮筋最后用在这里']],{skin:'pixel'});
 knot(C,'2007-07-15 14:01','大拇指边上那颗还有用。摁一下，听着跟真的一样。');
 knot(G,'2007-07-15 14:48','给我。我摁一排比一比，第三台的鼠标今天像在嚼豆子。');
 knot(A,'2009-09-02 12:18','换了根线，旧猫上那几盏灯，快收完的时候齐刷刷灭过一次。');
 knot(B,'2009-09-02 12:20','你给我送来。机房展柜还差一只带胡须的。');
 knot(C,'2022-06-30 20:02','这次膝上那只我来拿。你给我留一根线就行。');
 const six=page('mdmSix','home','邻居说我这个号起得像是报时的',B,'2008-06-28 18:20',
  '听热线的都知道，响到第四声还没人来，话筒一转就给下一位了。真有跑得慢的。后面再加两声，我打过招呼了。',
  '电台门后','热线 话筒 接线员 铃声',[['mdmShow','这回去夜校接'],['mdmPot','一张没扔的便条']],{skin:'lotus'});
 six(D,'2008-06-28 19:44','四声我能把水关了，六声差不多能到。回头你打一个试试。');
 six(H,'2008-06-29 07:02','有听众来信，说爱听等人的这几秒，隔壁门响、拖鞋趿拉两步、忙着把嘴里的面条咽下去。');
 six(B,'2008-06-29 07:30','第三样是导播。明天我给她换粥。');
 six(E,'2013-04-15 08:14','昨天我在边上听着呢。下次能不能就贴张纸，教我爸听完怎么挂？');
 six(B,'2022-06-30 21:05','今年拿去展的那张纸，背面总算添了句再见。');

 const ink='#2c2848',violet='#645579',red='#e56961',rust='#9c4554',cream='#fff1bb',peach='#efa375',mint='#9df3b9',teal='#278582',aqua='#66ced4',ocean='#354f88',orchid='#a986a6';
 function fish(g,x,y,blue){
  const {box,dot,poly,pt}=g;
  const shade=blue?ocean:rust,body=blue?'#5684e3':red;
  poly(ink,[x+5,y,x+14,y-6,x+13,y+6]);poly(red,[x+6,y,x+13,y-4,x+12,y+4]);
  poly(shade,[x-4,y-3,x+1,y-8,x+5,y-2]);
  dot(x,y,8,5,ink);dot(x,y,7,4,shade);dot(x,y-1,7,3,body);
  box(x-3,y-4,6,1,blue?aqua:peach);dot(x-4,y-1,2,2,cream);box(x-5,y-1,2,2,ink);
  if(blue){dot(x+2,y,2,2,'#ffffff');pt(x+2,y,ocean)}
 }
 function modem(g,x,y,n){
  const {box,line,poly}=g;
  for(let a of [1,18]){poly(ink,[x+a,y,x+a+3,y-7,x+a+8,y]);poly(peach,[x+a+1,y,x+a+3,y-5,x+a+6,y])}
  box(x,y,27,13,ink);box(x+1,y+1,25,10,orchid);box(x+2,y+1,23,8,cream);box(x+4,y+3,19,5,ink);
  for(let i=0;i<3;i++)box(x+6+6*i,y+4,3,3,i<n?mint:violet);
  for(let j of [-1,1])for(let s of [-1,1])line(x+(j<0?2:24),y+8,x+(j<0?-2:28),y+8+2*s,ink)
 }
 function handset(g,x,y){
  const {box}=g;
  box(x-13,y-3,27,7,ink);box(x-11,y-4,23,3,ink);box(x-12,y-2,25,5,red);box(x-10,y-3,21,2,peach);
  for(let a of [-15,7]){
   box(x+a,y-1,9,9,ink);box(x+a+1,y,7,5,red);box(x+a+2,y-1,5,2,peach);box(x+a+1,y+5,7,2,rust)
  }
 }
 Q.portrait('电话线上的粉皮筋',({box,dot})=>{
  for(let x of [10,15,20]){dot(x,16,9,12,ink);dot(x,16,7,10,aqua)}
  box(2,11,27,3,ink);box(2,15,27,3,ink);box(2,12,27,2,'#ff8594');box(2,16,27,2,red);dot(7,14,4,4,red);dot(6,13,2,2,cream)
 });
 Q.portrait('绿灯满格的猫',g=>modem(g,2,12,3));
 Q.portrait('蓝鱼红尾巴',g=>{g.dot(14,17,14,13,aqua);fish(g,12,18,true);g.dot(6,7,2,2,cream);g.pt(8,3,cream)});
 Q.portrait('一圈圈的听筒线',g=>{
  handset(g,15,7);
  for(let i=1;i<7;i++){g.dot(i*4,21,3,6,ink);g.dot(i*4,21,1,4,cream)}
  g.line(26,12,26,21,ink,2)
 });
 Q.portrait('贴住喂的便签',g=>{
  g.box(5,5,23,23,ink);g.box(6,6,21,21,cream);g.box(11,2,10,7,teal);handset(g,15,16);g.box(11,23,9,1,red)
 });
 Q.portrait('六下铃声',g=>{
  handset(g,15,19);
  for(let i=0;i<6;i++)g.line(4+i*4,6+(i-2)**2,4+i*4,3+(i-2)**2,ink,2)
 });

 const speed=[2,3,1,2,1,3,3,1];
 const calls=[
  {name:'水房',who:D,slots:[1,2],line:'请讲！……我在，水开了，您大点儿声。'},
  {name:'乐队',who:J,slots:[3,4],line:'我吹一声。听见两声的话，隔壁那壶归您管。'},
  {name:'饭盒',who:C,slots:[6,7],line:'哥，碗架上怎么还有一副空筷子？盒呢？'}
 ];
 const atCall=i=>calls.find(c=>c.slots.includes(i));
 const phone=(mask,i)=>!!(mask&(1<<i));
 const time=i=>'19:0'+i;
 function check(mask,at){
  let got=0;
  for(let i=0;i<at;i++)if(!phone(mask,i))got+=speed[i];
  const hit=calls.filter(c=>c.slots.some(i=>i<at&&phone(mask,i)));
  return {count:Math.min(12,got),hit,done:at===8&&hit.length===3&&got>=12}
 }
 Q.goodMdm=s=>!!s&&Number.isInteger(s.at)&&s.at>=0&&s.at<=8&&Number.isInteger(s.mask)&&s.mask>=0&&s.mask<256&&
  s.done===check(s.mask,s.at).done;
 const fresh=()=>({mask:0,at:0,done:false});
 const state=()=>!S.guest&&Q.goodMdm(S.tasks.mdm)?S.tasks.mdm:fresh();

 function picture(c,s,frame){
  const g=art(c,264,74),{box,dot,line,pt,star}=g;
  const {count}=check(s.mask,s.at),last=s.at-1,talk=s.at>0&&phone(s.mask,last);
  box(0,0,264,74,'#403454');box(0,0,264,26,'#765375');box(0,26,264,22,'#534261');
  for(let i=0;i<6;i++){
   const x=120+24*i;box(x,2,20,37,ink);box(x+1,3,18,35,i%2?'#975976':'#ac6580');
   box(x+2,4,16,28,i%2?'#694977':violet);for(let j=0;j<3;j++)box(x+4+4*j,23-(i%3)*4,2,2,(j+i)%2?cream:peach);
  }
  box(0,47,264,27,rust);box(0,48,264,18,'#ac7169');box(0,66,264,2,'#df9571');
  for(let x=1;x<264;x+=21)box(x,70,16,1,'#bb6964');
  // 荧屏按到达顺序逐列展开。旧稿的红尾蓝鱼只带一颗白扣子。
  box(3,2,112,65,ink);box(5,3,108,59,peach);box(5,3,108,56,cream);
  box(8,6,102,50,violet);box(10,8,99,48,ink);box(12,10,96,45,teal);
  for(let n=0;n<6;n++){
   const x=14+n*17;
   for(let j=0;j<3;j++)line(x,54,x-3+j*4,47-(n+j)%4*2,j%2?mint:'#7ac77b',2)
  }
  for(let x=13;x<98;x+=18)box(x,11+(x%3),11,1,aqua);
  const shift=frame*4;
  fish(g,36+shift,24,false);fish(g,80-shift,40,false);
  if(frame!==2)fish(g,55-shift,34,true);
  for(let i=0;i<4;i++){
   const x=101-i*14,y=16+(i*7+frame*9)%27;
   dot(x,y,2,2,mint);dot(x,y,1,1,teal);pt(x,y-2,cream)
  }
  if(frame===1&&count===12)star(54,30,cream,2);
  if(count<12){
   box(12+8*count,10,(12-count)*8,45,'#282847');
   for(let i=count;i<12;i++){box(13+8*i,12,1,41,'#39385a');box(15+8*i,31,3,2,violet)}
   box(12+8*count,10,1,45,mint)
  }
  for(let i=0;i<12;i++)box(13+8*i,57,6,2,i<count?teal:orchid);
  box(39,62,40,4,ink);box(41,62,36,3,orchid);
  const glow=talk?peach:mint;
  line(116,40,126,40,ink,3);line(126,40,126,56,ink,3);line(126,56,139,56,ink,3);
  box(116,41,11,1,talk?violet:mint);box(127,41,1,16,talk?violet:mint);
  box(115,57,35,1,talk?violet:mint);
  line(159,56,204,56,ink,3);box(159,57,43,1,talk?peach:violet);
  modem(g,136,49,talk||last<0?0:speed[last]);
  box(141,14,15,20,ink);box(142,15,13,18,cream);
  for(let i=0;i<4;i++)box(144,20+i*3,8,1,red);
  box(145,12,7,5,teal);
  // 右侧的电话摘机时抬起听筒，灯色之外还可看位置。
  const x=221;
  box(x-22,36,44,27,ink);box(x-21,35,42,24,red);box(x-20,33,40,23,peach);
  dot(x,46,11,10,ink);dot(x,46,10,9,cream);dot(x,46,5,4,red);
  for(let i=0;i<10;i++)dot(x+Math.round(8*Math.sin(i*.55)),46+Math.round(7*Math.cos(i*.55)),1,1,violet);
  const arm=talk?15:30;
  for(let y=arm+5;y<61;y+=4){box(244,y,6,3,ink);box(245,y,5,1,peach)}
  line(232,arm+5,246,arm+5,ink,2);handset(g,x,arm);
  if(talk){star(199,17,cream,3);star(244,10,cream,2)}
  const ring=atCall(last);
  for(let j=0;j<3;j++){
   const u=174+j*8,active=ring===calls[j];
   box(u,42,6,12,ink);box(u+1,43,4,10,active?glow:violet)
  }
 }

 const stage=(frame=0)=>`<canvas class="mdm-display" width="264" height="74" data-frame="${frame}" role="img" aria-label="桌上一台显像管电脑、一只拨号猫，旁边是红色座机"></canvas>`;
 const lead=(name,value='',title,kind='mdm-key')=>b('mdm'+name,title,value,kind);
 function timeline(s){
  return `<div class="mdm-slots">${speed.map((rate,i)=>{
   const take=phone(s.mask,i),target=atCall(i)?.name||'无约',symbol=take?'接听':'收 '+rate+' 格';
   const label=time(i)+'，'+target+'，可收 '+rate+' 格，现在'+(take?'接听':'上网');
   const mark=s.at===i+1?'now':s.at>i?'played':'';
   const content=`<span>${time(i)}</span><b>${target}</b><span class="mdm-lamps" aria-hidden="true">${[1,2,3].map(n=>n<=rate?'<i></i>':'<i class="dim"></i>').join('')}</span><span>${symbol}</span>`;
   return s.at?`<div class="mdm-line ${mark}" data-call="${take}" aria-label="${label}">${content}</div>`:
    `<button class="mdm-line" data-act="mdmSlot" data-val="${i}" aria-label="${label}" aria-pressed="${take}" data-call="${take}">${content}</button>`
  }).join('')}</div>`
 }
 function words(s){
  const i=s.at-1,prior=check(s.mask,i),slot=atCall(i);
  if(phone(s.mask,i)){
   if(!slot)return '听筒里安安静静。这一分钟没人约，鱼图停在原处。';
   if(prior.hit.includes(slot))return slot.name+'刚打完了。下一格能接着收图。';
   return slot.who+'　'+slot.line
  }
  const rest=12-prior.count,extra=rest?'收到 '+Math.min(speed[i],rest)+' 格。':'图已经齐了。';
  if(slot&&!prior.hit.includes(slot))return extra+(i===slot.slots[0]?slot.name+'还会再打一回。':slot.name+'听见了忙音。');
  return (i>0&&phone(s.mask,i-1)?'线路重新接通，从上次的位置接着收。':'')+extra
 }
 function receipt(s,result){
  const {hit,count,done}=result;
  const log=`<ol class="mdm-log">${calls.map(c=>{
   const when=c.slots.find(i=>phone(s.mask,i));
   return when==null?`<li>${c.name} · 两次都占线。给 ${c.slots.map(time).join(' 或 ')} 留一分钟。</li>`:
    `<li><b>${time(when)} ${c.who}</b>　${c.line}</li>`
  }).join('')}</ol>`;
  if(done)return `<div class="mdm-done"><b>三通都接到了，图也齐了。</b>
   <div class="mdm-ops">${lead('Frame','','看下一帧')+a('finPocket-4','让哥哥把线还回来')+a('pgrFind-8','厨房里的请讲')}</div>
   ${log}</div>`;
  const lost=12-count;
  return `<div class="mdm-result"><b>${hit.length<3?'有人占线。':''}${lost?'鱼图还差 '+lost+' 格。':''}</b>
   <div class="mdm-ops">${lead('Edit','','改一下排法','primary')}<span>同一位听众只留一分钟，尽量选灯少的那格。</span></div>${log}</div>`
 }
 let timer=0;
 function panel(s,running=false){
  const result=check(s.mask,s.at),preview=check(s.mask,8),meter=s.at?result:preview;
  const busy=s.at>0&&s.at<8;
  return `<div class="mdm-head"><b>江面热线　·　${s.at===8?'播完了':busy?time(s.at-1):'排一排'}</b>
   <span>${s.at?'已收':'预计'}　图 ${meter.count}/12　电话 ${meter.hit.length}/3</span></div>
   ${stage()}<div role="progressbar" aria-label="${s.at?'收到的':'预计能收到的'}图" aria-valuemin="0" aria-valuemax="12" aria-valuenow="${meter.count}" class="mdm-progress"><i style="width:${meter.count/12*100}%"></i></div>
   ${s.at===8?receipt(s,result):`${timeline(s)}
    <div class="mdm-caption" role="status">${!s.at?
     (here().mdmHint?'同名两格挑灯少的接听，水房先试 19:02。':'一盏灯收一格。每家各接听一次。'):
      words(s)}</div>
    <div class="mdm-ops">${running?lead('Pause','','暂停','primary'):lead('Play','',busy?'接着试拨':'开始试拨','primary')}
     ${!running?lead('Step','','走一分钟'):''}${lead('Skip','','直接看结果')}
     ${s.at?lead('Edit','','改排法','jump'):lead('Help','','提示','jump')+lead('Clear','','全改回上网','jump')}</div>`}`
 }
 function block(r){
  if(r.id==='mdmDesk')return S.guest?'<div class="mdm mdm-guest">'+stage()+'<p>一根线拨号的老节目，回校对席可以试排。</p></div>':'<section class="mdm" aria-label="八分钟试播">'+panel(state())+'</section>';
  if(!['finPocket-4','pgrFind-8'].includes(r.id)||!state().done)return '';
  const fishPost=r.id==='finPocket-4';
  return `<aside class="mdm-return"><b>${fishPost?A:D}　·　补一句</b>
   ${fishPost?stage(1):''}
   <p>${fishPost?'那天她收进来一半就让我给掐了。我守到最后一分钟，蓝的从水草里钻出来了。还她一缸鱼，连那颗白扣子一起。':'学会那天手心都是水，话筒背面的字洇了一团。我把纸拿回家，揭开锅盖，往里一看有八只馄饨，脱口就来了。'}</p>
   ${a('mdmDesk','再看当班记录')+a(fishPost?'mdmKnot':'mdmPot',fishPost?'问问饭盒在哪':'是谁写的便条')}</aside>`
 }

 function draw(c,s){
  const f=+c.dataset.frame;
  picture(c,s,f);
  if(s.done)c.setAttribute('aria-label',['鱼图收齐，蓝鱼红尾巴出现在草边','白扣子露出来了，红尾巴朝右','蓝鱼藏进水草，两条红鱼在外面'][f])
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('.mdm-display'))draw(c,S.guest?{mask:0,at:3}:state())
 }
 const stop=()=>{clearTimeout(timer);timer=0};
 function update(el,s,focus,running=false){
  stop();
  s.done=check(s.mask,s.at).done;S.tasks.mdm=s;
  const auto=running&&s.at<8;
  el.innerHTML=panel(s,auto);draw(el.querySelector('canvas'),s);
  if(focus){
   const next=el.querySelector(s.at===8?(s.done?'[data-act=mdmFrame]':'[data-act=mdmEdit]'):focus);
   focusChoice(next)
  }
  persist();
  if(auto)timer=setTimeout(()=>{
   if(!el.isConnected||here().id!=='mdmDesk'||S.tasks.mdm!==s||S.guest){stop();return}
   const focused=el.contains(document.activeElement);
   if(S.hidden||document.hidden||dlg.open){update(el,s,null);return}
   s.at++;update(el,s,focused?'[data-act=mdmPause]':null,true)
  },620)
 }
 function action(key,val,button){
  if(!key.startsWith('mdm'))return false;
  const el=button.closest('.mdm');
  if(!el||here().id!=='mdmDesk'||S.guest)return true;
  const s=state(),i=+val;
  if(s.done){
   if(key==='mdmFrame'){
    const c=el.querySelector('canvas');
    c.dataset.frame=(+c.dataset.frame+1)%3;draw(c,s);
    button.textContent='第 '+(+c.dataset.frame+1)+' 帧 · 下一帧'
   }
   return true
  }
  let focus='[data-act=mdmPlay]';
  if(key==='mdmSlot'&&!s.at&&Number.isInteger(i)&&i>=0&&i<8){
   s.mask^=1<<i;focus='[data-act=mdmSlot][data-val="'+i+'"]'
  }else if(key==='mdmClear'&&!s.at){s.mask=0;focus='[data-act=mdmSlot]'}
  else if(key==='mdmHelp'&&!s.at){here().mdmHint=!here().mdmHint;focus='[data-act=mdmHelp]'}
  else if(key==='mdmEdit'){s.at=0;focus='[data-act=mdmSlot]'}
  else if(key==='mdmSkip')s.at=8;
  else if(key==='mdmStep'&&s.at<8){s.at++;focus='[data-act=mdmStep]'}
  else if(key==='mdmPlay'&&s.at<8){s.at++;focus='[data-act=mdmPause]'}
  else if(key!=='mdmPause')return true;
  update(el,s,focus,key==='mdmPlay');return true
 }
 Q.modules.push({block,hydrate,action,leave:stop,clock(){
  if(!timer||!S.hidden)return;
  const el=paper.querySelector('.mdm');
  if(el&&here().id==='mdmDesk'&&!S.guest)update(el,state(),null);
  else stop()
 }})
})();
