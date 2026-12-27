// 周三棋摊。小港的牌子挂在座位上，三枚小印随人换班。
(() => {
  'use strict';
  const Z='重楼',G='小港值班员',X='向晚',M='慢半手';
  const connect=(from,to,title)=>(Q.more[from]??=[]).push([to,title]);
  const shelf=[];
  function thread(id,site,title,author,at,text,opts={}){
    if(site==='forum')opts.board='街坊棋摊';
    if(site==='pic')shelf.push(id);
    Q.page(id,site,title,author,at,text,opts);
    return (who,date,reply,links=[])=>Q.reply(id,who,date,reply,{links})
  }
  Q.people[M]={id:'ponyRoom',ico:'star',online:'吃过饭，把桌子腾出来的时候',
    sig:'慢一点，我去开个门。',hobby:'补裂了口的棋子，听人摆残局',
    friends:[Z,X,G],avatars:['2019 还没上漆的木马','2020 两个小板凳','2022 抵住门的半块砖']};
  connect('sgnBook-5','ponyStall','重楼说的那盘棋 · 桌脚下还垫着报纸');
  connect('sgnKeeper-7','ponyInk','谁在棋盘上写了蓝字？');
  connect('hutattic-6','ponyBoard','版务室门外还留着一张棋桌');
  connect('press','ponyRule','周末闲版 · 马腿怎么会绊在杯子上');

  const stall=thread('ponyStall','forum','搬站前摆一盘，下得慢的来',Z,'2017-06-28 18:37',
    '备份刚到一成。把门外那张象棋桌拖进来，垫了三天的晚报，左上角总算不晃了。先说好，我这里一有人问旧号码就得离席，回来还认这手棋。',{
      tags:'象棋 棋摊 摆棋 下棋 棋友 老棋友 轮班棋局 公用号 周三夜班',
      detail:'桌边抄了个方阵，横竖各五个点。只剩一匹马的时候，我俩就拿它给隔壁送东西。'
    });
  stall(G,'2017-06-28 18:41','晚班。正好我也要看门。红的给你，先把棋盘右下角那颗瓜子仁拿掉。');
  stall(Z,'2017-06-28 18:44','这是我的将。红漆磨掉了。');
  stall(G,'2017-06-28 18:46','那你当我没说。慢一点，我去开个门。');
  stall(X,'2017-06-28 19:23','有人问我昨天那张错字更正在哪。劳驾把桌脚底下的晚报抽出来，看看最外面是哪一天。');
  stall(Z,'2017-06-28 19:32','二十七号。抽完我的马一路滑到她手心里了。');
  stall(G,'2017-06-28 20:07','还你。我已经在桌角挖了个小窝，你再走开就放这儿。');
  stall(Z,'2017-06-29 00:16','回来的时候电脑说还得等五小时，桌上那匹马倒有人拿针线给补了只耳朵。明晚接着下？');
  stall(G,'2017-06-29 06:55','早班代看。针线盒我收了，轮到我就只能照样子摆回去。');
  stall(Z,'2017-07-02 12:43','刚在搬家单底下也问了一声。有知道那位什么时候来的，替我留个位置。',[['sgnBook-5','我问的那一楼']]);

  const slip=thread('ponySlip','pic','周三交班纸 · 桌上多了一只缺耳朵的马',G,'2017-07-05 07:11',
    '早班，掀开报纸掉出来的。昨晚谁把缝衣针插在木头马头上了？差一点扎着手。把它搁在纸船旁边，换班时从棋盘上递过去。',{
      tags:'早班 纸船 午班 蓝笔 晚班 铜铃 交班条 值班记录 小港公用号 棋盘',
      detail:'小港图栏　周三寄存簿，三只印盒各自收好。交班前盖完小印再传给下一位。只记印样，不写姓名。'
    });
  slip(Z,'2017-07-05 07:18','马是我落的。那根银白的是回形针，针尖在耳朵里面，两头都折进去了。');
  slip(G,'2017-07-05 12:03','午班。蓝笔在，马在，左耳没了。你们猜怎么着，刚才我把它跟三封信夹在一块儿了。');
  slip(X,'2017-07-05 12:27','有一封是不是拆过的黄信封？我寄给你们的棋题，里面还夹了半张街道图，别让它飞了。');
  slip(G,'2017-07-05 18:04','晚班，铜铃已经盖上。纸马耳朵是我剪的，折一道线让它翘起来就行。');
  slip(Z,'2017-07-05 18:26','果然是你！我把马留在你那儿，给我们俩占座，等忙过这个月。',[['ponyStall','备份那晚的棋摊']]);
  slip(G,'2017-07-05 20:03','行。三只印盒排在一起还怪好看的，给马也做一只？');

  const blueNote=thread('ponyInk','forum','马走日，我拿蓝笔描了一遍',G,'2018-03-07 12:33',
    '午班。昨儿看两个人下棋，明明都照着日字跳，偏说我这边的马出不去。我趁柜上没人，描了横竖两只日字。依我看，这匹马爬过去也够地方啊。',{
      tags:'马走日 马走曰 马走目 马走日字 蹩马腿 别马腿 蓝圆珠笔 棋谱 象棋 轮班',
      links:[['ponySlip','去年一起传的那匹马']]
    });
  blueNote(Z,'2018-03-07 12:41','你把搪瓷缸拿开一点。');
  blueNote(G,'2018-03-07 12:42','我没挡着它落脚的地方。');
  blueNote(X,'2018-03-07 13:05','你们柜台上那张格子纸还有吗？给我照相留一张，周末正好出个小题。');
  blueNote(G,'2018-03-07 17:54','照完了。顺便问一下，圆珠笔写在木板上拿什么擦？');
  blueNote(G,'2018-03-07 18:47','晚班。刚在小屋问过，一进论坛就破案了。你描的是杯底，杯子在这儿压了大半年。',[['sgnKeeper-7','报到时的那句气话']]);
  blueNote(Z,'2018-03-07 19:12','她擦掉上面那个日字了，下面还留了一横，我打算让它当河。');
  blueNote(G,'2018-03-08 07:19','早班来摆马。长了一条河，昨天写字那位得先教我怎么过河。');

  const rule=thread('ponyRule','press','周末闲版 · 马腿怎么会绊在杯子上',X,'2018-03-09 06:25',
    '读者画了两个「日」字寄来，一横一竖。先沿长边往前迈一格，脚底下得空着。再斜迈一格，就站到了日字的对角。先迈那一步，若正碰上杯底，这条路就不通。',{
      tags:'马走日 马走曰 象棋 马怎么走 象棋怎么玩 马走日象走田 小棋盘 不会下棋 蹩腿 绊马腿 蹩马脚 别马脚 走格 游戏',
      detail:'栖川晚报　D3 · 午后　把图横过来也一样。两格横着走，先看横着的第一格。两格竖着走，先看竖着的第一格。点下方那只搪瓷缸，可以试试。',
      links:[['ponyInk','小港寄来的疑问']]
    });
  rule(G,'2018-03-09 12:20','昨天一晚上睡不踏实，一闭眼看见我的缸在棋盘上跑。刚把纸样往柜台一搁，懂了。');
  rule(Z,'2018-03-09 12:52','要是换成玻璃杯呢？');
  rule(G,'2018-03-09 12:57','你今晚别喝茶了。');
  rule(X,'2018-03-10 00:39','有五位读者来问杯子能不能吃。小图只借用象棋里马的走法，杯子是桌上的障碍，不能吃。');
  rule(G,'2018-03-14 19:16','听见没，连杯子都懂得守在原地。重楼你上周说回来，到今天还是我对着你的空椅子。');
  rule(Z,'2018-03-15 00:28','今晚过了桥才想起来是星期三。椅子不用收，我明早来叠。');

  const room=thread('ponyRoom','home','木头马也得竖起耳朵听',M,'2019-06-12 21:08',
    '胶水干得慢。找了个晾袜子的卡子夹住耳朵，回头我爸在院子里喊，谁动了我棋盒里那颗黑马？这才发现补错了一匹。',{
      skin:'lemon',tags:'木头马 补棋子 残局 慢半手 板凳 耳朵',
      detail:'家里剩下一匹红的，经常跟黑的换耳朵。要是发现纸耳朵上有一道圆弧，那是从旧信封的邮戳边剪下来的。'
    });
  room(X,'2019-06-13 00:13','我有半袋退信，带城南邮戳的漂亮，一排杨树。下次给你剪马鬃。');
  room(M,'2019-06-15 10:45','马鬃不忙，给我留两张没盖满的。外甥女给两只马各画了一扇门，说有门才算有家。');
  room(Z,'2019-08-03 01:32','我也有匹缺耳朵的红马，跑到别人那儿住了两年。想给它盖间房，能不能传张门的样子？');
  room(M,'2019-08-03 08:28','先量量棋子，我家这扇门小，进得去的只能是兵。');
  room(M,'2021-03-10 07:56','今早拆了晾衣夹，等了快两年。压出来两道印子，像有人给马梳了个中分。');

  const move=thread('ponyMove','pic','挪凳子那天，把小印也带走',G,'2020-07-01 06:12',
    '七月换班。三只印盒从今天起各跟各的主人，柜上只留小港值班员这块牌。早晨第一件事，找铃。昨晚还在的，天亮就只剩一圈铜绿。',{
      tags:'调班 换班 交班记录 小港值班员 公用号 共用号 共用账号 三班倒 轮班 印盒',
      detail:'本月起，周三照新表坐。每人将上一年的印样贴回自己的盒底。柜上三道浅印是旧位置，不能用来排新座次。'
    });
  move(G,'2020-07-01 07:20','找着了。挂在自行车把上，跟真铃铛拴在一条绳上。我骑了一路，光顾着听响。');
  move(Z,'2020-07-01 08:05','家里翻出来半截棋谱，想还给以前跟我下棋的人。照老样子星期三晚上来行吗？');
  move(G,'2020-07-01 12:09','午班刚接手。你要是记得她那枚小印，就照印找。问账号我们仨都得答应。',[['ponySlip','旧簿子上三只印']]);
  move(G,'2020-07-01 18:12','晚班。我先把蓝笔锁抽屉里。谁都别笑，我写的那几个字到现在还会从木头里渗出来。',[['ponyInk','描过日字的那回']]);
  move(X,'2020-07-02 00:06','你们那张小题还有人要。上星期来了一封信，管它叫「喝茶让路图」。',[['ponyRule','看这只缸绊住谁了']]);

  const chessNews=thread('ponyPress','press','一张棋桌，三个人替同一匹马看门',X,'2021-11-03 06:15',
    '从街角往里数第三家，小港门前有张慢棋桌。一只小马隔几天才挪一下。有人问，为何两把椅子却备三盒印泥？小港拿来一本交班簿，三种小印下头，回回都签着同一个名字。',{
      tags:'轮班棋局 周三棋摊 公用账号 三枚印 慢棋 老棋友 小马走格',
      detail:'栖川晚报　D3 · 门口坐坐　每逢周三，桌上要传一匹木马。从早到晚，在每个人的印旁停一次才算交班。轮到别人之前路过他的印，算打了个招呼。',
      links:[['ponyStall','头一局原帖'],['ponyMove','三个人搬过一次位置']]
    });
  chessNews(M,'2021-11-03 08:05','印泥其实只有一盒。另两盒装的一个是零头，一个是瓜子仁。');
  chessNews(X,'2021-11-03 10:26','已在纸样边上写了，多谢。那颗瓜子仁谁还留着？');
  chessNews(Z,'2021-11-03 10:41','你千万别动那颗！');
  chessNews(G,'2021-11-03 12:07','午班。我在红漆掉光的那一面补了个字，现在分得清了。');
  chessNews(Z,'2021-11-04 00:32','这一局结在谁那儿，我想来想去没想明白。三个人都说陪我下过，一位摆子，一位画线，还有一位每回落子前都喊我等等。');

  const roster=thread('ponyRoster','pic','周三轮班表 · 两张纸共用一颗图钉',G,'2022-07-06 07:04',
    '下礼拜重新摆棋摊。门边钉着的还是五年前那张，掀开才看见新表压在底下。拿眼前的印样去找旧朋友，别忘了先翻到今年。',{
      tags:'轮班表 排班表 值班表 交班表 公用号 棋友 早午晚 找人 班次 图钉',
      detail:'每周三　早班 06 点到 12 点，午班 12 点到 18 点，晚班 18 点到 24 点。小印始终跟人。其余六天另排。',
      links:[['ponyMove','换凳子的那一天'],['ponySlip','旧纸上的印样']]
    });
  roster(X,'2022-07-06 07:33','上张黄纸，底下白纸。我昨天还纳闷儿，为什么七月六号印的是星期四。');
  roster(G,'2022-07-06 07:45','黄纸背面是旧台历。前台这几年没买过便签，重楼给的那一叠还很厚。');
  roster(Z,'2022-07-06 08:06','给晚班的口信撤回来吧，我照墙上的黄纸找错过两次。');
  roster(G,'2022-07-06 12:30','午班。第二次那张我捡着了，纸船折到一半，看见里面还有字，赶紧放平了。');
  roster(M,'2022-07-07 19:27','你们的长凳能坐三个人吗？我爸说他只看，不开口。');
  roster(Z,'2022-07-08 00:19','能。麻烦你带个坐垫，他上次拿的那张板凳矮，看着像坐在地上。');

  const board=thread('ponyBoard','forum','周三棋摊重开，找一位老棋友',Z,'2022-07-13 00:32',
    '最早陪我下棋的，是五年前周三值晚班的那位。她替我给马补了只耳朵。能不能帮我照旧交班簿走一遍，把那枚小印认回来？我想约她再下一盘。',{
      tags:'周三棋摊 老棋友 找棋友 寻棋友 找棋有 老棋有 棋友在哪 重楼的棋友 小港棋友 约一盘 找人下棋 周三下棋 轮班棋局 小马走格 跳马 马走日 马走曰 下象棋 下像棋 棋盘游戏 悔棋 公用号 共用账号 周三晚班',
      detail:'按早、午、晚的次序骑到印上。看不懂棋也没事，带圆圈的地方都能落脚。先把旧簿子走完，再去小港翻新表，看她换到了哪一班。',
      links:[['ponyRoster','小港的两张周三班表'],['ponyRule','杯子怎么会绊马腿'],['sgnBook-5','我第一次问起她'],['sgnKeeper-7','那年晚班擦过的字']]
    });
  board(X,'2022-07-13 00:49','刚拿棋纸走了一趟。你这匹马到纸船跟前，朝右望一眼，就得倒退。搪瓷缸里到底装了什么？');
  board(Z,'2022-07-13 00:54','去年搬家剩的半盒图钉，腾不出第三只手收。');
  board(G,'2022-07-13 06:09','早班开门。下雨，把棋桌往里拖了两尺。要来的人请把伞挂在外面，别把两只纸耳朵又淋软了。');
  board(M,'2022-07-13 07:43','这局可以悔棋吗？');
  board(Z,'2022-07-13 07:51','你从北门一路悔到南堤也没人拦着你。');
  board(G,'2022-07-13 12:16','午班。谁把伞挂错了，伞尖冲上，我一出门又下了场雨。');
  board(X,'2022-07-13 12:38','对不住！那把红的归我。隔壁摊有干毛巾，我跟他们打个招呼。');
  board(G,'2022-07-13 18:33','晚班。这次真没动笔，桌角那些圆圈是给你看路的，马一动它们跟着挪。');
  board(Z,'2022-07-14 00:22','我把对面那张椅子擦过了。早晨来的话我带热豆浆，晚点来，得自己敲门。');
  for(const id of ['ponyStall','ponySlip','ponyInk','ponyRule','ponyRoom','ponyMove','ponyPress','ponyRoster'])
    connect(id,'ponyBoard','周三棋摊 · 把马送回老棋友手里');

  const shifts=['早班','午班','晚班'],hours=['06—12','12—18','18—24'];
  const seals=['纸船','蓝笔','铜铃'],sprites=['boat','pen','bell'];
  // 两局按各自当年的班表交印，第二局从第一局的终点接着走。
  const games=[
    {at:20,mug:12,order:[0,1,2],sites:[11,8,1],year:2017},
    {at:1,mug:7,order:[2,0,1],sites:[21,0,14],year:2022}
  ];
  const state=()=>!S.guest&&S.tasks.pony&&typeof S.tasks.pony==='object'&&!Array.isArray(S.tasks.pony)?S.tasks.pony:{};
  const xy=n=>[n%5,Math.floor(n/5)];
  const address=n=>'ABCDE'[n%5]+(1+Math.floor(n/5));
  const square=n=>Number.isInteger(n)&&n>=0&&n<25;
  const sealAt=(game,k)=>seals[game.order[k]];
  function ruleAt(from,to,mug){
    if(to===mug)return 'cup';
    if(to===from)return 'horse';
    const [x,y]=xy(from),[u,v]=xy(to),dx=u-x,dy=v-y;
    if(!square(to)||Math.abs(dx*dy)!==2)return 'far';
    const first=from+(Math.abs(dx)===2?Math.sign(dx):5*Math.sign(dy));
    return first===mug?'leg':''
  }
  const places=Array.from({length:25},(_,i)=>i);
  const landings=(n,mug)=>places.filter(m=>!ruleAt(n,m,mug));
  function nextHop(here,to,mug){
    // 只对这一个印找下一步，走了别的路就从新位置重算。
    const q=[[here,null]],seen=new Set([here]);
    for(const [n,first] of q){
      for(const p of landings(n,mug)){
        if(p===to)return first??p;
        if(seen.has(p))continue;
        q.push([p,first??p]);seen.add(p)
      }
    }
    return null
  }
  function position(s){
    const mode=s.invited&&s.other?1:0,game=games[mode],field=mode?'replay':'steps';
    const raw=Array.isArray(s[field])?s[field]:[],path=[];
    let here=game.at,taken=0;
    for(const n of raw){
      if(!square(n)||ruleAt(here,n,game.mug)||taken===3)break;
      path.push(n);here=n;
      if(n===game.sites[taken])taken++
    }
    return {mode,game,field,path,here,taken,done:taken===3}
  }

  const ink='#302032',walnut='#5b3027',gold='#ffc759',milk='#ffefd1';
  // 24 点见方的小图。棋盘、交班纸和最后的回帖共用同一匹木马。
  function sprite(g,id,x,y,scale=1){
    const {box,line,dot,pt,poly,ctx}=g;
    ctx.save();ctx.translate(Math.round(x-12*scale),Math.round(y-12*scale));ctx.scale(scale,scale);
    switch(id){
      case 'horse':case 'ear':
        poly(ink,[3,21,4,17,8,13,7,9,3,10,5,6,9,3,12,3,16,0,16,5,20,9,23,13,21,17,18,17,13,14,11,19,19,19,20,22]);
        poly('#bd4e38',[5,18,9,13,8,8,5,9,7,6,12,4,14,4,10,13,10,19]);
        line(6,15,8,12,'#ff9961');line(7,8,12,5,'#ffb565');pt(8,16,'#fa9953');
        poly('#e9aa6a',[7,19,10,14,10,9,14,3,16,6,22,13,20,16,18,16,13,13,10,19]);
        poly('#fff2ca',[9,18,11,13,11,9,14,5,17,8,19,12,16,13,13,11,11,16]);
        line(15,6,19,10,'#fff9e1');box(15,8,2,2,ink);pt(15,8,'#314c57');
        box(20,12,1,2,ink);line(14,13,18,10,'#a33d37',2);pt(16,13,'#ffe599');
        box(3,18,16,3,ink);box(4,19,14,1,'#e6a74f');
        box(2,20,18,3,ink);box(3,21,16,1,'#ae4732');box(6,21,7,1,'#f97f48');
        if(id==='ear'){poly('#fff6dc',[11,4,12,0,15,2,14,6]);line(12,1,14,4,'#b89197');pt(13,3,'#c44f57')}
        break;
      case 'boat':
        box(2,19,20,2,'#285475');box(5,21,11,1,'#5fa1ac');
        poly(ink,[0,11,8,12,13,3,19,12,24,9,19,19,5,19]);
        poly('#fff7cd',[7,15,13,5,18,14]);poly('#dc9462',[13,6,18,14,13,14]);
        line(12,2,12,5,ink);poly('#e84a36',[12,1,18,3,12,5]);
        poly('#fef4ca',[2,12,12,14,17,18,6,18]);
        poly('#64b7c4',[7,18,22,11,18,18]);line(7,18,21,12,'#cafff1');pt(6,15,'#df7f5a');
        break;
      case 'pen':
        poly(ink,[1,23,4,15,17,1,20,1,23,4,22,7,9,20]);
        poly('#ffce77',[3,21,5,15,9,19]);line(3,21,5,19,'#373d66');
        poly('#2362ab',[5,15,17,2,21,5,9,19]);line(6,15,16,5,'#68d5ee');
        line(5,15,9,19,'#ceeff6');line(12,8,16,12,'#ffcf63');
        line(17,2,21,6,'#9fedef');line(19,8,15,12,'#fff4c7');
        line(10,21,19,21,'#275a92');pt(21,21,'#275a92');break;
      case 'bell':
        dot(12,4,3,3,ink);dot(12,4,2,2,'#f8be45');dot(12,4,1,1,ink);
        dot(12,19,3,3,ink);dot(12,19,2,2,'#d88a29');
        poly(ink,[2,19,2,16,5,13,5,10,8,6,12,5,17,7,19,11,19,14,22,16,22,19]);
        poly('#bc6c21',[4,17,7,12,7,9,11,6,16,8,18,14,20,17]);
        poly('#ffc846',[6,16,7,11,11,7,15,8,14,15]);
        line(11,8,8,12,'#fff4ac',2);box(7,14,9,1,'#f4972b');box(4,16,16,1,'#ffe383');
        poly('#cf383c',[10,6,5,2,3,6,8,8,5,11,11,7]);box(8,5,4,2,'#ff7360');break;
      case 'mug':
        box(16,8,7,10,ink);box(17,10,4,6,milk);box(18,11,2,4,walnut);
        box(2,7,17,13,ink);dot(10,19,8,3,ink);dot(10,18,7,3,'#6d9ab4');
        box(3,8,14,11,'#b0d0c9');box(4,9,10,10,milk);box(5,10,2,7,'#fff9df');
        box(3,16,14,1,'#296487');box(4,18,12,1,'#378b98');
        dot(10,7,8,4,ink);dot(10,7,7,3,'#a9e6df');dot(10,7,6,2,'#905430');
        box(6,6,5,1,'#d59442');box(9,12,3,2,'#d95c42');pt(10,11,'#d95c42');break
    }
    ctx.restore()
  }
  function wood(g,w,h,light){
    const {grad,box}=g;
    if(light)grad(0,h,'#ffd494','#edb474','#f4c688','#d6a065');
    else grad(0,h,'#7e4035','#985535','#683428');
    for(let j=0;j<h*2;j++){
      const x=(j*179+Math.floor(j*j/7))%w,y=(j*31+Math.floor(j/3))%h;
      box(x-10,y,4+j*13%47,1,j%3?'#743e260e':'#ffe4ae30')
    }
  }
  function stud(g,x,y){
    g.dot(x,y,4,4,walnut);g.dot(x,y-1,3,3,'#eda852');g.line(x-1,y-2,x+1,y,walnut);g.pt(x-2,y-2,'#ffffc8')
  }
  function ring(g,x,y,r,outer,inner){
    g.dot(x,y+2,r,r,'#62341e75');g.dot(x,y,r,r,outer);g.dot(x,y,r-2,r-2,inner)
  }
  const glyphs={
    A:'010101111101101',B:'110101110101110',C:'011100100100011',D:'110101101101110',E:'111100110100111',
    1:'010110010010111',2:'110001010100111',3:'110001010001110',4:'101101111001001',5:'111100110001110'
  };
  function label(g,x,y,ch){
    [...glyphs[ch]].forEach((v,i)=>{if(v==='1')g.box(x+i%3*2,y+Math.floor(i/3)*2,2,2,walnut)})
  }
  const ptAt=n=>xy(n).map(v=>46+48*v);
  function boardPaint(c,s){
    const {path,here,game,done,taken}=position(s);
    const g=art(c,284,284),{line,box,dot,star}=g;
    wood(g,284,284,true);
    for(const [offset,color,size] of [[0,walnut,4],[4,'#fff0b0',2],[6,'#a56b40',1],[9,'#b47743',1]]){
      for(let k of [offset,284-offset-size]){
        box(k,0,size,284,color);box(0,k,284,size,color)
      }
    }
    for(const x of [10,273])for(const y of [10,273])stud(g,x,y);
    for(let i=0;i<5;i++){
      const n=46+48*i;
      box(46,n+2,194,1,'#ffe4a4');box(n+2,46,1,194,'#ffe4a4');
      box(46,n,194,2,'#935634');box(n,46,2,194,'#935634');
      label(g,n-2,12,'ABCDE'[i]);label(g,14,n-4,String(i+1));
      label(g,n-2,262,'ABCDE'[i]);label(g,264,n-4,String(i+1))
    }
    for(const n of places){
      const [x,y]=ptAt(n);
      dot(x,y,3,3,'#753e2c');box(x-1,y-1,2,2,'#db9a53')
    }
    if(path.length){
      const [x,y]=ptAt(path.at(-2)??game.at),[u,v]=ptAt(here);
      for(let k=0;k<14;k++)dot(Math.round(x+(u-x)*k/14),Math.round(y+(v-y)*k/14),1,1,'#ae4c35');
      dot(x,y,5,5,'#934632');dot(x,y,3,3,'#f7b875')
    }
    game.sites.forEach((n,k)=>{
      const [x,y]=ptAt(n);
      if(k<taken){
        ring(g,x,y,9,'#23564c','#cfda8b');line(x-4,y,x-1,y+3,'#21504b',2);line(x-1,y+3,x+4,y-3,'#21504b',2)
      }else{
        ring(g,x,y,17,k===taken?'#9b352c':'#875736',k===taken?'#fff4bd':'#ffe5b8');
        sprite(g,sprites[game.order[k]],x,y);
        if(k===taken)star(x+13,y-11,'#fffbd2',3)
      }
    });
    const [mx,my]=ptAt(game.mug);dot(mx,my+9,15,5,'#78412c88');sprite(g,'mug',mx,my,1.35);
    if(!done)for(const n of landings(here,game.mug)){
      const [x,y]=ptAt(n),isStamp=game.sites.indexOf(n)>=taken;
      if(!isStamp)ring(g,x,y,8,'#144f54','#fff2ae');
      else{
        for(let j=0;j<48;j++){
          const t=j*Math.PI/24;
          box(x+19*Math.cos(t)-1,y+19*Math.sin(t)-1,3,3,'#144f54')
        }
      }
      if(n===s.hop){
        for(const d of [-1,1])for(const v of [-1,1]){
          line(x+v*21,y+d*21,x+v*12,y+d*21,'#a21c31',3);
          line(x+v*21,y+d*21,x+v*21,y+d*12,'#a21c31',3)
        }
        if(!isStamp)star(x,y,'#b02925',3)
      }
    }
    const [hx,hy]=ptAt(here);
    ring(g,hx,hy,20,'#592239','#aa3b36');dot(hx,hy,17,17,'#ffdc86');
    sprite(g,s.ear?'ear':'horse',hx,hy,1.4)
  }
  function lesson(g,clear){
    const {box,line,star,dot}=g;wood(g,240,120,true);
    for(let x=26;x<=212;x+=62)box(x,28,2,64,walnut);
    for(const y of [28,90])box(26,y,188,2,walnut);
    line(26,90,88,90,clear?'#2c6e6a':'#b5382d',3);
    for(let k=0;k<11;k++)dot(91+5*k,87-5*k,1,1,'#226056');
    ring(g,26,91,20,walnut,'#ffe897');sprite(g,'horse',26,90,1.5);
    ring(g,150,28,14,clear?'#21534b':walnut,milk);star(150,28,'#a64836',4);
    sprite(g,'mug',clear?211:88,85,2);
    if(clear)ring(g,89,91,7,'#21534b','#b2dfb7');
    else{
      line(77,52,96,70,'#a02a34',3);line(96,52,78,70,'#a02a34',3)
    }
  }
  function print(g,modern){
    const {box,line,poly,dot}=g;wood(g,240,120);
    for(let x=10;x<240;x+=49){box(x,0,2,120,'#562d27');box(x+2,0,1,120,'#cb7651')}
    box(24,14,202,102,'#52272b');box(19,11,204,101,modern?'#dfb36e':'#d6e7e5');
    box(12,7,204,100,modern?'#edf5ea':'#fff0bb');box(14,9,200,96,modern?'#f8fff2':'#fff5cd');
    box(21,27,184,1,'#ae916b');box(21,95,184,1,'#ae916b');
    for(let j=0;j<3;j++){
      const x=51+j*61;
      box(x-30,27,1,69,'#ae916b');box(x-13,86,26,2,'#ab8263');
      ring(g,x,58,24,modern?'#386461':'#af6d3f',modern?'#d5ede5':'#ffeab3');
      sprite(g,sprites[games[+modern].order[j]],x,58,1.7);
      for(let i=0;i<=j;i++)box(x-2-j*3+i*6,17,4,6,'#745749')
    }
    box(204,27,1,69,'#ae916b');line(208,18,221,6,ink);
    dot(218,9,5,5,'#57272e');dot(220,8,4,4,'#e45039');box(217,6,3,2,'#fff5b5');
    poly('#bd894f',[194,107,216,85,217,107]);poly('#ebd5a5',[193,107,194,85,216,85])
  }
  function boxes(g,lids){
    const {box,dot,pt,line}=g;
    wood(g,240,120);box(8,11,224,97,ink);box(11,14,218,90,'#c99958');
    box(15,18,210,82,'#48312b');box(16,24,208,72,'#2f6254');
    for(let i=0;i<88;i++)pt(17+59*i%207,25+79*i%68,'#558667');
    for(let j=0;j<3;j++){
      const x=52+j*68,y=59;
      if(j)box(x-35,20,3,79,walnut);
      dot(x,y+3,30,28,'#193737');dot(x,y,30,28,'#233b36');
      dot(x,y,26,24,'#61765a');dot(x,y,24,22,'#3c6d59');
      if(lids){
        ring(g,x,y-4,25,ink,'#d3ac75');ring(g,x,y-5,21,'#bd743b','#ffdcad');
        sprite(g,sprites[j],x,y-5,1.46)
      }else line(x-15,y+4,x+14,y-8,'#7e7958',2)
    }
    box(92,100,56,11,walnut);box(95,102,50,7,'#e4b04f');box(102,104,36,3,'#804835');
    for(const x of [12,227])for(const y of [15,104])stud(g,x,y)
  }
  function repair(g,ear){
    const {box,line,poly}=g;wood(g,240,120,true);
    for(let i=0;i<8;i++)line(25,28+i*8,125,28+i*8,'#e0ae64');
    box(15,18,108,85,'#aa754a');box(12,15,108,84,'#ffedc8');
    for(let i=0;i<7;i++)box(17,25+9*i,95,1,'#a2b0ad');
    poly('#ffd193',[12,15,48,15,12,47]);line(12,47,47,15,'#be9056');
    if(!ear){poly(milk,[30,33,42,25,63,54]);line(31,33,59,50,'#ae6b51',2)}
    sprite(g,'pen',71,65,2);sprite(g,ear?'ear':'horse',165,58,4);
    line(172,94,220,72,'#af7445',2);line(172,93,220,71,'#eee8d0')
  }
  // 重楼挂在原帖上的门口小图。老照片只有空椅，五年后多了两碗热豆浆。
  function doorstep(g,morning,watcher){
    const {box,line,dot,star,grad,pt,poly,wire}=g;
    const shade='#29243f',cold=morning?'#756076':'#433555',post=morning?'#a4533f':'#664057';
    grad(0,68,...(morning?['#797cbf','#eea999','#ffe9a2']:['#323969','#705991','#e39796']));
    dot(145,38,10,10,morning?'#fff6c0':'#ffcdae');
    if(!morning)dot(148,35,9,9,'#a27498');
    for(let k=0;k<14;k++){
      const x=(k*73)%231,y=12+k*3%26;
      box(x,y,16+k%8,1,'#ffd7ac80');box(x+4,y-2,7+k%4,2,'#ffe3c656')
    }
    for(let k=0;k<24;k++){
      const x=10*k,y=36+(k*11)%17;
      box(x,y,11,64-y,cold);box(x,y,1,64-y,'#f1bb9d');box(x+2,y-2,6,2,cold);
      for(let w=0;w<12;w++)if((w*7+k)%9<=2)box(x+2+w%2*4,y+3+4*Math.floor(w/2),2,2,morning?'#ffdd94':'#fff2af')
    }
    box(0,62,240,12,morning?'#9487a8':'#544e7c');
    for(let k=0;k<39;k++)box(k*49%227,63+k*7%10,4+k%9,1,k%3?'#fec3a1a8':'#ef95a8');
    box(0,72,240,48,shade);box(23,75,194,36,cold);
    for(let i=0;i<7;i++)box(20,78+i*5,200,1,'#39273e87');
    for(const x of [54,171]){
      box(x,18,3,60,shade);box(x-4,23,12,2,shade);box(x+2,27,1,45,'#ecaa77')
    }
    wire(54,23,171,23,12,shade);wire(54,25,171,23,15,shade);
    for(let x=0;x<225;x+=24){box(x,63,2,14,shade);box(x,62,2,1,milk)}
    box(0,66,240,2,shade);
    for(const x of [8,198]){
      box(x,0,32,120,shade);box(x+1,6,25,107,post);box(x+3,17,17,92,cold);
      box(x+21,16,2,94,'#edaa64');box(x+28,12,3,99,'#914952')
    }
    box(0,0,240,11,shade);box(0,8,240,4,post);
    for(let x=0;x<240;x+=10){
      box(x,10,8,4,x%20?'#ba765f':'#dfb281');box(x+1,14,6,1,cold)
    }
    line(36,12,36,28,shade);sprite(g,'bell',36,36,1.15);
    line(191,10,191,22,shade);dot(191,28,8,11,shade);dot(191,28,7,10,'#ff9356');
    box(188,20,6,16,'#ffc363');box(189,22,3,12,'#ffee9a');box(186,36,10,2,post);
    line(190,39,190,46,'#da5642',2);star(181,26,'#fffdbc',1);
    if(morning){
      // 向晚留在门上的红伞。这回朝下挂了。
      line(211,39,211,95,ink,2);line(211,39,216,39,milk);box(216,39,1,4,milk);
      poly('#972e42',[202,51,219,51,213,91,210,91]);poly('#f56441',[204,52,214,52,211,89]);
      line(212,53,211,82,'#ffac66');box(203,62,14,3,'#622639')
    }else{
      box(203,39,15,19,ink);box(202,38,15,19,'#edba81');
      for(let k=0;k<4;k++)box(204,43+3*k,10-k,1,'#8f5042');
      box(209,37,2,3,'#bc443e')
    }
    function chair(x){
      box(x-3,105,36,4,shade);box(x,62,4,45,shade);box(x+24,62,4,45,shade);
      box(x-1,62,30,8,shade);box(x,63,28,5,post);box(x,63,28,1,'#f3b76c');
      for(let n=0;n<3;n++)box(x+8+n*5,69,2,15,shade);
      box(x-2,83,32,6,shade);box(x-1,84,30,2,'#e79b58');box(x,96,28,3,shade)
    }
    chair(47);chair(158);
    box(74,105,85,5,shade);
    for(const x of [81,146]){box(x,84,6,23,shade);box(x+4,88,1,14,post)}
    poly(shade,[74,86,84,72,148,72,158,86,158,90,74,90]);
    poly('#d8915c',[76,85,85,73,147,73,156,85]);box(75,86,82,2,post);
    for(let i=0;i<5;i++){line(99+8*i,74,96+10*i,84,walnut);box(98,74+i*2,37,1,walnut)}
    sprite(g,'horse',117,73,.7);
    if(morning)for(const x of [88,144]){
      dot(x,80,7,2,shade);dot(x,77,6,4,'#77acbd');dot(x,75,6,2,milk);
      for(let i=0;i<8;i++)pt(x+Math.round(Math.sin(i)),71-i,'#fbf3db')
    }
    if(watcher){
      box(125,115,32,3,shade);box(128,101,3,15,shade);box(149,101,3,15,shade);
      box(125,98,30,6,shade);box(126,97,28,4,'#be6549');box(127,96,25,2,'#ffbf6d');
      for(let k=0;k<3;k++)box(131+k,92+k*2,18,1,'#fff1b5')
    }
  }
  for(const id of shelf)Q.covers[id]=()=>Q.coverCanvas('data-pony="'+id+'"',240,120);

  const row=(...items)=>'<div class="pony-row">'+items.join('')+'</div>';
  const picture=(id,alt,w=240,h=120)=>'<canvas width="'+w+'" height="'+h+'" data-pony="'+id+'" '+
    (alt?'role="img" aria-label="'+esc(alt)+'"':'aria-hidden="true"')+'></canvas>';
  const token=id=>picture(id,'',24,24);
  const key=(id,title,disabled=false)=>b('pony'+id,title,'','tool',disabled?'disabled':'');
  const goBoard=()=>a('ponyBoard',hasRead('ponyBoard')?'回棋摊':'去棋摊','primary');
  function souvenir(s,old=false){
    const title=old?'2017 · 备份那晚，两把空椅子替人看棋。':s.best?
      '2022 · 慢半手的爸爸来了，第三张凳子上多了三层报纸。':'2022 · 周三早班。两碗豆浆还冒着热气。';
    return '<figure class="pony-view">'+picture(old?'oldDoor':'newDoor',title)+'<figcaption>'+title+'</figcaption></figure>'
  }
  function sample(id,text,buttons=''){
    return '<figure class="pony-sample">'+picture(id,text)+'<figcaption>'+text+'</figcaption></figure>'+(S.guest?'':buttons)
  }
  const turns=game=>shifts.map((name,i)=>name+' · '+sealAt(game,i)).join('，');
  // 只有班表上这封待送的约帖需要越过棋盘。普通帖子、楼号和历史记录沿用原位置。
  Q.ponyInvite=other=>{
    const s=state();
    if(S.guest||here().id!=='ponyRoster'||!s.found||!s.checked||s.invited)return false;
    go('ponyBoard',{},other);
    // 标签已满时 go 会留在原处。不要去找另一页的约帖。
    if(here().id!=='ponyBoard'||S.hidden)return true;
    const letter=paper.querySelector('[data-pony-panel="ponyBoard"] .pony-letter');
    const choices=letter?.querySelector('[data-act=ponyMail]')?.parentElement;
    if(!choices)return true;
    const head=letter.getBoundingClientRect().top,keys=choices.getBoundingClientRect();
    const top=paper.getBoundingClientRect().top+paper.clientTop;
    const start=Math.max(head,Math.min(keys.top,keys.bottom-paper.clientHeight+24));
    paper.scrollTop+=start-top-12;
    // 先读抬头，再由玩家自己选班次。
    letter.tabIndex=-1;letter.setAttribute('role','group');
    letter.setAttribute('aria-label',letter.querySelector('strong').textContent);
    letter.focus({preventScroll:true});
    persist();
    return true
  };
  function rosterPage(s){
    const fresh=s.year===22,game=games[+fresh];
    const year=(value,label)=>b('ponyYear',label,String(value),'tool','aria-pressed="'+(fresh===(value===22))+'"');
    const back=s.found&&s.checked&&!s.invited?
      '<button type="button" class="primary" data-go="ponyBoard" data-pony-invite>回棋摊复原约帖</button>':
      a('ponyBoard',s.invited?'回棋摊':'到棋摊走一局','primary');
    return '<div class="pony-roster"><strong>周三交班　/　'+game.year+' 年</strong>'+
      (S.guest?'':row(year(17,'2017 · 黄纸'),year(22,'2022 · 翻到白纸')))+
      picture('ponyRoster',turns(game))+
      '<div class="pony-hours" aria-live="polite">'+shifts.map((v,i)=>'<div><b>'+v+'</b><span>'+hours[i]+'</span><strong>'+sealAt(game,i)+'</strong></div>').join('')+
      '</div><div class="pony-slip">'+(fresh?'白纸　·　新表。印盒随人，交班前点一次。':'黄纸　·　旧表。2022 年的白纸压在背面。')+'</div></div>'+
      (S.guest?'':row(back,a('ponyMove','换班时的记事')))
  }
  function cells(pos,s){
    const {here,game,taken,done}=pos;
    const buttons=places.map(n=>{
      const k=game.sites.indexOf(n);
      let stamp=k<0?'':'，'+shifts[k]+'的'+sealAt(game,k)+(k<taken?'已盖':'');
      if(n===here)stamp+='，马在这里';
      else if(n===game.mug)stamp+='，搪瓷缸';
      else if(!done){
        const why=ruleAt(here,n,game.mug);
        stamp+=why==='leg'?'，杯子挡住马腿':why?'，走不到':'，可以落脚'
      }
      if(s.hop===n)stamp+='，提示落点';
      const label=address(n)+stamp;
      return '<button type="button" data-act="ponyJump" data-val="'+n+'" title="'+label+'" aria-label="'+label+'" tabindex="'+(n===here?0:-1)+'"></button>'
    }).join('');
    return '<div class="pony-wood">'+picture('board','',284,284)+'<div class="pony-cells" role="group" aria-label="五乘五棋盘，方向键选点，回车走马">'+buttons+'</div></div>'
  }
  function explain(pos,s){
    const {game,here,taken,done,mode}=pos;
    if(done)return mode?'慢半手把棋桌往你这边推了推。再来？':'三道印齐了。晚班那枚铜铃还能在哪儿找到呢？';
    const next=sealAt(game,taken);
    if(square(s.hop))return '找红框的 '+address(s.hop)+'。走过去，再瞧瞧'+next+'。';
    switch(s.tip){
      case 'cup':return '搪瓷缸扎根了。马得落在旁边的空点上。';
      case 'horse':return '马在 '+address(here)+'。带青圈的地方都能去。';
      case 'far':return '够不着。沿一个方向走两格，再往旁边一格。瞧瞧青圈。';
      case 'leg':return address(game.mug)+' 的搪瓷缸挡住了第一步。换个方向绕过去。';
      case 'undo':return '上一步退回了，接下来找'+next+'。';
      case 'reset':return '重新摆好了。先把'+next+'取来。';
      case 'wait':return '这位还没接班。先到'+next+'那里，回头再来。';
      case 'seal':return '盖上了！下一站是'+shifts[taken]+'的'+next+'。';
      default:return '点青圈走马。先到'+shifts[taken]+'的'+next+'，搪瓷缸得绕开。'
    }
  }
  function desk(s){
    const pos=position(s),{path,taken,game,done,mode,here}=pos;
    const todo=shifts.map((name,i)=>{
      const badge=i<taken?'✓ 收到':i===taken?'去 '+address(game.sites[i]):address(game.sites[i]);
      return '<li class="'+(i===taken?'pony-due':i<taken?'pony-signed':'')+'">'+token(sprites[game.order[i]])+
        '<span>'+name+' · '+sealAt(game,i)+'</span><b>'+badge+'</b></li>'
    }).join('');
    const record=path.length?'　/　'+path.length+' 步':'　/　起点';
    const head='<div class="pony-banner"><strong>'+game.year+' · '+(mode?'慢半手的新棋局':'旧交班簿')+'</strong><span>马在 '+address(here)+record+'</span></div>';
    const instructions='<div class="pony-note" role="status">'+explain(pos,s)+'</div>';
    const knobs=row(key('Undo','悔棋',!path.length),key('Hint','指一步',done),key('Reset','重摆',!path.length));
    const stepcard='<div class="pony-card"><ol>'+todo+'</ol>'+instructions+knobs+'</div>';
    const best=Number.isSafeInteger(s.best)&&s.best>0?'<div class="pony-best">第二局最好成绩　'+s.best+' 步　·　'+(s.best===9?'慢半手说，连她也省不出一步了。':'慢半手拿铅笔比了比，也许还能少走几步。')+'</div>':'';
    return '<div class="pony-table">'+head+'<div class="pony-mat">'+cells(pos,s)+stepcard+'</div>'+
      '<div class="pony-help">方向键选点，回车走马。青圈能落脚，红底小马是你。'+a('ponyRule','看晚报的走法图')+'</div>'+best+'</div>'+
      (s.invited?welcome(s):s.found?invite(s):row(a('ponySlip','翻 2017 交班纸'),a('ponyRoster','查周三轮班表')))
  }
  function invite(s){
    const answer=s.miss===1?'午班格里夹着张纸条「一看是铜铃收，我又把刚折的纸船拆了」。':
      s.miss===2?'晚班格里有张蓝笔写的字条「我只描过日，找下一位」。':'';
    return '<div class="pony-letter"><strong>复原重楼的约帖　/　铜铃收</strong><div>2017 年给马补耳朵的那位值晚班。照 2022 年的周三班表，约帖该放回哪个信格？</div>'+
      (s.checked?row(...shifts.map((v,i)=>b('ponyMail','放进'+v+'格',String(i),'tool'))):
        row(a('ponyRoster','去翻 2022 年的白纸','primary')))+
      (answer?'<div class="pony-note" role="status">'+answer+'</div>':'')+
      (s.checked?row(a('ponyRoster','再对一眼新旧表')):'')+'</div>'
  }
  const personal='<b>慢半手</b>　我把小港的牌子摘了，用自己的号来应局。纸耳朵是我剪的，左耳背面还剩半个邮戳。';
  const reply='<b>重楼</b>　这回我先去开门。轮到你慢慢想。';
  function welcome(s){
    return '<div class="pony-letter"><strong>当年的回帖　·　2022 年 7 月 20 日</strong><div>'+personal+'</div><div>'+reply+'</div>'+
      (s.best?souvenir(s):'')+
      row(b('ponyMode',s.other?'看原来的棋局':'接慢半手的新棋局',s.other?'0':'1','primary'),a('sgnBook-5','回重楼原先问的那一楼'),a('sgnKeeper-7','看擦字那位的回复'),a('ponyRoom','去慢半手家'))+'</div>'
  }
  function answer(id,s){
    if(!s.invited)return '';
    let text='';
    if(id==='sgnBook-5')text='<b>重楼</b>　人找着了。等了五年才知道她叫慢半手。头一局我去查号码，回来她还按着那颗子，问我这一步想好了没有。';
    if(id==='sgnKeeper-7')text='<b>小港值班员　·　早班，铜铃</b>　蓝字是那年午班写的。现在他坐晚班，我坐早班。今早他替我把棋盘擦了一遍，没舍得动那一横。';
    if(id==='ponyStall')text='<b>慢半手</b>　桌脚底下的报纸给你换了新的。旧的攒满五年，摞一块儿够我爸垫高板凳了。';
    if(id==='ponyRoom')text='<b>慢半手</b>　补回去的那匹红马今天总算有房住了。重楼拿两个火柴盒拼的，进门连耳朵都不用低。';
    return text?'<div class="pony-letter"><strong>棋摊捎来的回帖　·　2022 年 7 月 20 日</strong><div>'+text+'</div>'+
      (id==='sgnBook-5'?souvenir(s):'')+
      row(goBoard(),a(id==='ponyRoom'?'sgnBook-5':'ponyRoom',id==='ponyRoom'?'看重楼的回帖':'到慢半手家看马'))+'</div>':''
  }
  function panel(id){
    const s=state();
    switch(id){
      case 'ponyRule':return sample(id,s.clear?'搪瓷缸挪到了右边。从马往右先走一格，再斜向右上，够得着星星。':'先朝右走一步，杯子正挡在脚下。右上角的星星暂时够不着。',row(b('ponyCup',s.clear?'把缸放回去':'挪开搪瓷缸')));
      case 'ponyRoom':return sample(id,s.ear?'邮戳露出半圈，纸耳朵立住了。棋摊那匹马也带上了。':'从旧信封的左上角剪一只小耳朵。',row(b('ponyEar',s.ear?'把耳朵收好':'给马补只耳朵'),goBoard()))+answer(id,s);
      case 'ponySlip':return sample(id,'2017 年周三　·　'+turns(games[0])+'。');
      case 'ponyMove':return sample(id,s.lids?'上次交班，这三只印盒从左到右是纸船、蓝笔、铜铃。':'柜台留下的三块浅印一样大。',row(b('ponyLids',s.lids?'带走印盒':'比一比搬走前')));
      case 'ponyRoster':return rosterPage(s);
      case 'ponyBoard':return S.guest?sample('ponySlip','公开的交班纸　·　'+turns(games[0])+'。'):desk(s);
      case 'ponyStall':return souvenir(s,!s.invited||!s.now)+(s.invited?row(b('ponyDoor',s.now?'看 2017 的空椅子':'看五年后的棋摊')):'')+answer(id,s);
      case 'sgnBook-5':case 'sgnKeeper-7':return answer(id,s);
      default:return ''
    }
  }
  function arrows(event){
    const cell=event.target.closest('[data-act=ponyJump]');
    if(!cell||S.guest||event.altKey||event.metaKey||event.ctrlKey)return;
    const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[event.key];
    if(!dir)return;
    event.preventDefault();event.stopPropagation();
    const [x,y]=xy(+cell.dataset.val),u=x+dir[0],v=y+dir[1];
    if(u>=0&&v>=0&&u<5&&v<5){
      const next=cell.parentNode.children[v*5+u];
      cell.parentNode.querySelector('[tabindex="0"]').tabIndex=-1;
      next.tabIndex=0;next.focus({preventScroll:false})
    }
  }
  function hydrate(el){
    const s=state();
    for(const c of el.querySelectorAll('canvas[data-pony]')){
      const id=c.dataset.pony,inline=c.closest('.pony');
      if(id==='board'){boardPaint(c,s);continue}
      if(sprites.includes(id)){sprite(art(c,24,24),id,12,12);continue}
      const g=art(c,240,120);
      switch(id){
        case 'oldDoor':case 'newDoor':doorstep(g,id==='newDoor',id==='newDoor'&&s.best);break;
        case 'ponyRule':lesson(g,s.clear);break;
        case 'ponyMove':boxes(g,inline?s.lids:true);break;
        case 'ponyRoom':repair(g,s.ear);break;
        default:print(g,id==='ponyRoster'&&(!inline||s.year===22))
      }
    }
    for(const grid of el.querySelectorAll('.pony-cells'))grid.addEventListener('keydown',arrows)
  }
  function play(s,key,val){
    const {mode,game,here,path,taken,done,field}=position(s);
    delete s.hop;s.tip='';
    if(key==='ponyUndo'){
      if(path.length){path.pop();s[field]=path;s.tip='undo'}
      return
    }
    if(key==='ponyReset'){s[field]=[];s.tip='reset';return}
    if(done)return;
    if(key==='ponyHint'){s.hop=nextHop(here,game.sites[taken],game.mug);return}
    const n=+val;
    s.tip=ruleAt(here,n,game.mug);
    if(s.tip)return;
    path.push(n);s[field]=path;Q.audio?.horse?.();
    const idx=game.sites.indexOf(n);
    if(idx>taken)s.tip='wait';
    if(idx!==taken)return;
    s.tip='seal';
    if(idx<2)return;
    if(mode)s.best=Number.isSafeInteger(s.best)&&s.best>0?Math.min(s.best,path.length):path.length;
    else s.found=true
  }
  function refreshPanel(root,button,key,val,s){
    const keyboard=button.matches(':focus-visible'),focused=document.activeElement===button;
    root.innerHTML=panel(root.dataset.ponyPanel);hydrate(root);
    let next=[...root.querySelectorAll('[data-act]')].find(b=>b.dataset.act===key&&b.dataset.val===val&&!b.disabled);
    if(key==='ponyMail'&&s.invited)next=root.querySelector('[data-act=ponyMode]');
    if(key==='ponyMode')next=root.querySelector('[data-act=ponyJump][tabindex="0"]');
    next??=root.querySelector('[data-act=ponyJump][tabindex="0"]')||root.querySelector('button');
    if(focused)next?.focus({preventScroll:true});
    if(keyboard||key==='ponyMode')next?.scrollIntoView({block:'nearest',inline:'nearest'});
    if(key==='ponyJump'&&position(s).done)root.querySelector('.pony-letter')?.scrollIntoView({block:'nearest',inline:'nearest'})
  }
  Q.modules.push({
    block(r){
      if(!r.id.startsWith('pony')&&r.id!=='sgnBook-5'&&r.id!=='sgnKeeper-7')return '';
      const body=panel(r.id);
      return body?'<section class="pony" data-pony-panel="'+r.id+'">'+body+'</section>':''
    },
    hydrate,
    action(key,val,button){
      if(!key.startsWith('pony')||S.guest)return false;
      const root=button?.closest('[data-pony-panel]');
      if(!root)return false;
      const s=state();
      switch(key){
        case 'ponyYear':s.year=val==='22'?22:17;if(s.year===22)s.checked=true;break;
        case 'ponyCup':s.clear=!s.clear;break;
        case 'ponyEar':s.ear=!s.ear;if(s.ear)Q.audio?.snip?.();break;
        case 'ponyLids':s.lids=!s.lids;break;
        case 'ponyDoor':s.now=!s.now;break;
        case 'ponyMode':if(s.invited)s.other=val==='1';s.tip='';delete s.hop;break;
        case 'ponyMail':
          if(!s.checked||!s.found)break;
          s.miss=+val;
          if(val==='0')s.invited=true;
          break;
        case 'ponyUndo':case 'ponyReset':case 'ponyHint':case 'ponyJump':play(s,key,val);break;
        default:return false
      }
      S.tasks.pony=s;persist();
      refreshPanel(root,button,key,val,s);
      if(key==='ponyMail'&&s.invited)notify('约帖归了位，底下压着 2022 年的回帖和一盘新棋。');
      return true
    }
  })
})();
