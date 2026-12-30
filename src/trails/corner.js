// B4 版角。只有读者来信能说明来信人的意思，工单只能核对当时在哪一道改了字。
(() => {
 'use strict';
 const page=(...v)=>Q.page(...v),say=(...v)=>Q.reply(...v);
 Q.people['半码']={id:'cnrHalf',ico:'star',online:'下雨天试好最后一双才回',hobby:'卖鞋垫，给小脚丫描边，养会开鞋盒的猫',sig:'两只脚都试，我们店里两只都卖。',friends:['三块五','九号窗','纸飞机','鞋底朝天'],avatars:['2009 一只黄胶鞋','2011 露在雨鞋里的猫耳朵','2018 半张描红纸','2022 小脚丫长大了']};
 Q.people['旧铅字']={id:'cnrLine',ico:'mail',online:'送样以后，偶尔清晨上线',hobby:'收集边角料，读印歪的路牌',sig:'楼下报亭有全张。',friends:['向晚','三块五','卷边地图','半码'],avatars:['2008 镜像的川字','2011 上下两道准线','2017 落在键盘上的字模','2020 一个毛边的句号']};

 page('cnrHalf','home','我家门槛上那把尺子','半码','2009-04-15 18:42',
  '小客人老是不肯换鞋，蹦两下，踩我门口的铜条，我就知道他这一季又长了几分。今天有个放学过来，光踩不买，踩到天黑还差一点才到去年他哥的地方。',
  {skin:'lotus',tags:'鞋店 鞋码 量脚 雨靴 小孩 老鞋铺',links:[['hutcoin','隔壁报亭']]});
 say('cnrHalf','纸飞机','2009-04-15 19:12','是我外甥。我知道他回去干什么了。找了抽屉里两双毛袜子，明天穿上再来。');
 say('cnrHalf','半码','2009-04-16 17:10','可不止两双，还在袜子跟上塞了一把花生。');
 say('cnrHalf','三块五','2011-08-12 06:47','十六号有个小方块空着，正好印把尺。你们要不要？');
 say('cnrHalf','半码','2011-08-12 09:11','要！量不了整只脚，量个脚趾头也成。给我留最靠边的，拿起来就能踩。');
 say('cnrHalf','向晚','2011-08-15 18:23','画样送过来了。你那只黄的，有一块白色印不上，凑着看像翻了的茶缸。',[['cnrEdge','只剩这么宽']]);
 say('cnrHalf','半码','2018-06-14 19:22','老铺快搬了。收铜条时，一个穿四十三的男生进来比脚，问我哥哥踩到的那个地方还找得着吗。');
 say('cnrHalf','纸飞机','2018-06-14 19:53','叫他赶紧走，后头跟来的才是他哥，四十二。');
 say('cnrHalf','半码','2022-09-11 08:19','新门口有半截路沿，上回那孩子领着小姑娘来量脚。父女俩都不要鞋，只要我拿粉笔蹲下来画个圈。');

 page('cnrLine','home','请借我一块反着写的招牌','旧铅字','2008-10-18 22:32',
  '印刷班家属楼要改门牌，想拿以前那块反字铜牌去当镜子照。我们小时候每天倒着看它，对着照了就会写。',
  {skin:'pixel',tags:'印刷 排版 印务 反字',links:[['hutdusk','晚班来稿人']]});
 say('cnrLine','向晚','2008-10-19 02:18','我试了。在镜子里也不知道你们那排字怎么念。');
 say('cnrLine','旧铅字','2008-10-19 11:02','早上去看了，铜牌拿下来了。你读的是撬牌子时刮掉的几道漆。');
 say('cnrLine','卷边地图','2011-08-16 06:14','昨晚你送来一沓纸，有个黑圈，圈外还有两个蓝耳朵。给学校的字帖也画一对吧。');
 say('cnrLine','旧铅字','2011-08-16 06:25','那个圈叫套准标。两边耳朵是两色没对上，都印准了你就看不见了。');
 say('cnrLine','三块五','2017-04-09 12:38','听说你把家里门牌印在鞋盒上了？');
 say('cnrLine','旧铅字','2017-04-09 13:03','换纸箱搬书。拿印台多试了两次，现在全楼道的鞋盒都往我家送。');
 say('cnrLine','旧铅字','2020-04-12 15:11','留了一块歪掉的版。窗前一照，阳光把那个空心的圈投在猫额头上，走过来一只长了三只眼的。');

 page('cnrEdge','pic','小黄鞋广告，只剩下半寸','向晚','2011-08-15 18:17',
  '明天 B4 右下这块，鞋筒往回收了点，右边让出一根直尺。去年那回印完裁掉半截“找零”，街坊说本店只找、不零。',
  {tags:'雨鞋广告 黄雨鞋 图样 报纸 方角 校样 版心',detail:'小样编号　B4 / 0816 / 右下角\n品名　黄胶雨鞋。鞋盒里带一对薄鞋垫。\n脚尖往左，跟在裁口。旁边细刻线不作实尺用，缩印会短。\n送样　向晚　收样　门口鞋摊。',links:[['cnrHalf','去鞋店的门槛量']]});
 say('cnrEdge','半码','2011-08-15 18:39','我还叮嘱脚尖朝右，脚尖朝右才是往我铺子里走嘛。');
 say('cnrEdge','向晚','2011-08-15 19:03','右边这条粗线是裁口。你舍得把大脚趾让给隔壁做汤的？');
 say('cnrEdge','半码','2011-08-15 19:08','那就朝左，价钱呢？');
 say('cnrEdge','向晚','2011-08-15 19:10','你那支红铅笔拴在店门口，只能请读者到了再看。');
 say('cnrEdge','旧铅字','2011-08-16 01:15','出来了，脚尖朝左，鞋跟到最下面那个小黑点还差一格。');
 say('cnrEdge','半码','2011-08-16 18:58','街坊拿了整张来，洞里的宽度刚好放下这只脚。谁拿了另一只？',[['cnrAsk','在茶馆等']]);

 page('cnrOrders','press','小夜班两联工单，抄错一格算谁的','旧铅字','2011-08-16 07:12',
  '样报分两路送。题头看蓝联，图下的字看黑联。有人把两联一起塞进值班桌的钥匙孔，我拿硬币顶了半天，还一张没签。',
  {tags:'B4 工单 两联 蓝黑联 蓝联 黑联 夜班 付印 题头 图片说明 栖川晚报 排字单 版次',board:'印务来信',
   detail:'栖川晚报　B4　付印登记\n十六日零时十二分　蓝联　读者来信第七条，题栏减至七格，向晚签。\n零时四十一分　黑联　来图及图说补入，值班编辑签。\n一点零五分　交印，角花和尺线照旧。\n接领封袋只在背面签字。先对版次，再看哪一行有改笔。',links:[['proof','看付印前的字样'],['source','按版号查十六日原刊'],['cnrEdge','页脚广告图']]});
 say('cnrOrders','向晚','2011-08-16 07:23','要签的那张在铁柜上面。桌子开不开都行，先把钥匙拔下来。');
 say('cnrOrders','旧铅字','2011-08-16 07:42','这就去。上回也是在铁柜上够着的东西，我脚底下垫的书是谁的？');
 say('cnrOrders','三块五','2011-08-16 08:10','黄皮字典，我的。把夹着的当天车次抄给我。');
 say('cnrOrders','向晚','2011-08-16 09:04','我的蓝联上是题头，图说得问后半夜接班那位。别把两张订在一块，班次也要抄。');
 say('cnrOrders','港口快讯','2011-08-16 10:28','我们早班是八点，不在这张纸上，值班的让我来借条目号。',[['reprint','八点二十五那一份']]);
 say('cnrOrders','旧铅字','2011-08-16 10:51','版面、月日、栏里自上而下第几条。纸本和网页把横杠抄全，别只抄个七。');
 say('cnrOrders','三块五','2011-08-16 18:30','那下班前有空来一趟吗？这边两叠纸都写了个七。',[['cnrSlip','报亭签收的那几张']]);

 page('cnrSlip','press','报亭簿 · 留给晚一步来的人','三块五','2011-08-16 18:20',
  '北门收两叠。一叠从体育那边来，一叠陪着昨天没卖完的报。有人在玻璃板上写“给七号”，两叠都给圈了。我把纸摊在了钥匙摊外面。',
  {tags:'报亭 签收 补条 复印件 回条簿 勘误号 42号回条 读者来信',board:'发行与代收',
   detail:'北门　补条交付簿\nC6－0815－03　体育短讯，参赛号十七，昨日刊。\nB4－0816－07　读者来信，回条四十二，今日刊。\n小字　两份纸送到手都是十六日。别拿到手的日子当登报日。',links:[['errata','四十二号的原件'],['raceC6','体育专版'],['copies-note','剪报下面还压着一张']]});
 say('cnrSlip','九号窗','2011-08-16 18:37','圈是我画的，圈那两处是担心七写得像一。我还给你配了根不掉毛的刷子。');
 say('cnrSlip','三块五','2011-08-16 18:43','钥匙摊老板把剪刀都给我了。借报的人比配钥匙的还急。');
 say('cnrSlip','向晚','2011-08-17 01:21','北门那份底下有没有一只鞋？明早我来一趟，带一份没剪过的。',[['hutdusk-2','先把回信夹好']]);
 say('cnrSlip','九号窗','2011-08-17 07:29','复了十份，复印机吃了一点纸边。每一张写着“原件另存”的都是真的，拿哪张都一样。',[['errata-2','复印件在这儿']]);
 say('cnrSlip','三块五','2011-08-17 08:10','我发了两张给卖花生糖的，包糖不能用，让她拿里面的号码去对。');

 page('cnrAsk','forum','谁把报上那只黄鞋剪走了','半码','2011-08-16 18:51',
  '三块五说报亭那张缺了块。我们买这么大个广告，就没个来问鞋的。刚有人掏给我看，剪口顺着鞋底，半道还拐了弯。是不是小孩剪回去作业去了？',
  {board:'本地茶馆',tags:'雨鞋 雨靴 鞋垫 小广告 鞋样 缺角 谁剪了鞋 剪报 报纸上的鞋',links:[['hutcoin-2','报亭小屋里那句话'],['cnrEdge','黄鞋原样']]});
 say('cnrAsk','鞋底朝天','2011-08-16 19:12','我们老师只说剪一件自己用得上的。我的交了，剪的是吃素包子送一小碟醋。');
 say('cnrAsk','三块五','2011-08-16 19:28','刚去问的配钥匙的。他说五个人来借过剪刀，最后那位把剪刀送还的时候，手里只有一张细条子。');
 say('cnrAsk','九号窗','2011-08-17 07:41','这个弯我认得。咱们窗台低，报纸铺上头，总有小脚丫伸过来。');
 say('cnrAsk','半码','2011-08-17 09:18','那等一会儿。有人在门外排队，小脚丫我数了，六只。');
 say('cnrAsk','半码','2011-08-17 11:05','出来了。这几位要我把鞋垫照那个弯剪。我说纸上这只鞋才两根手指大，你穿哪儿？');
 say('cnrAsk','鞋底朝天','2011-08-17 11:48','穿凳子腿上。楼底下嫌我们早上挪凳子吵，给钉只胶皮，省一顿骂。');
 say('cnrAsk','半码','2011-08-17 14:05','下回来拿。都给我算好，一张垫子剪六脚。脚头宽的先来。');
 say('cnrAsk','九号窗','2011-09-01 08:28','好，今天开学，楼上还有擦黑板的声音。下课了。咦？');
 say('cnrAsk','鞋底朝天','2011-09-01 12:05','老师让排成两排。我们一回就把凳子全挪了，您猜哪一排先？');
 say('cnrAsk','半码','2018-06-15 09:16','旧柜台清出来一张底样，六只全朝左，穿在凳子脚上倒也省事。谁拿去留个影？',[['cnrSet','那张底样和报角都在这儿']]);

 page('cnrSet','pic','灯下翻底样，六只鞋尖都朝左','旧铅字','2018-06-14 22:36',
  '鞋样纸背粘着两颗套准点，还沾到一笔蓝色。照片在台灯底下拍的，不许再拿它去当尺量。灯下那张长条来自 B4，窄的是体育专版。',
  {tags:'六只鞋 透明纸 2011 套印 准线 废纸 纸板鞋 垫脚 校样',links:[['cnrOrders','蓝墨从哪来'],['cnrAsk','教室楼下的老街坊'],['cnrLine','圈旁边的耳朵']]});
 say('cnrSet','三块五','2018-06-15 06:14','这小点我只在大张纸上见过。你把报社的废品袋搬回家了？');
 say('cnrSet','旧铅字','2018-06-15 06:52','我留的试版，拿给半码量样的。报亭剪下去的那个角在底下，浅一道深一道的是凳子脚印。');
 say('cnrSet','半码','2018-06-15 10:41','试版有好几张呢，拿胶带粘了一条长凳大小。贴的时候要错开，不然一掂就散了。');
 say('cnrSet','向晚','2020-07-23 23:02','搬电脑的时候从显示器后头抽出两张图层样，给我靠一靠，核个号。');
 say('cnrSet','旧铅字','2020-07-24 08:02','手电放在背后，把两个圆心推到一起。你昨晚拍来那张蓝线都快压到隔壁栏去了。');
 say('cnrSet','向晚','2021-02-09 00:36','换灯了，照出来还是一样的。蓝联和黑联写着不同的钟点。',[['hutdusk-5','换盏灯试了又试']]);

 page('cnrDesk','press','废广告垫底的那一页，还能借吗','九号窗','2023-08-17 10:18',
  '早上来了三拨，问那双黄雨鞋。翻回条簿才明白，垫在纸底下的小广告把鞋尖露出来了。帮我找出夹在读者来信那页的底纸，给它盖上过期章，行吗？',
  {tags:'过期广告 雨鞋广告 换广告 雨靴 废广告 脚垫 B4版角 套印 套准 对版 校样灯 工单 方角 找鞋 雨鞋牌子 雨协广告 雨鞋广吿',board:'报亭来信',
   detail:'北门复印台　借纸登记\n查十六日来信那页。剪下的四十二号回条在纸面上层，纸底粘的是试印广告。复印台留了两张散联，合到一起，各人认各人的笔。盖章只落在复印垫纸上，别伤了原稿。',links:[['raceBox-3','今早第三次来问'],['cnrSlip','哪张回条在读者来信里'],['cnrSet','台灯底下比线'],['cnrOrders','查手写签收的钟点']]});
 say('cnrDesk','半码','2023-08-17 10:28','我还存了点料。做双雨鞋怕是只够鞋帮，留个方块还能给小板凳用。');
 say('cnrDesk','鞋底朝天','2023-08-17 10:43','别再照纸上印的来！橡胶得厚一点儿，我小时候拿那张找去，险些抱了两只手套回家。');
 say('cnrDesk','向晚','2023-08-17 11:04','那张的题签我经手。去年翻过，当年的读者来件还在版务的订阅信封里，按主题号取。',[['proof','七格那张排字单']]);
 say('cnrDesk','九号窗','2023-08-17 11:16','对了，三块五，人家要是还问鞋码，把那根筷子拨到一边。我给你们塞了块旧铜尺。');
 say('cnrDesk','旧铅字','2023-08-17 12:08','铅笔在旁边。别在报头上写，朝右下，那里有一大块净地方。');
 const firstFloor=['cnrAsk','从首楼看，孩子们当年为什么找这只鞋'];
 say('cnrDesk','九号窗','2023-08-17 13:04','用完能借我一天吗？我家窗上还贴着一张早市特价鸡蛋，那个日子也到了。',{id:'cnrThank',cnrNew:true,links:[['hutcoin-2','夹回报亭玻璃下'],firstFloor]});
 say('cnrAsk','鞋底朝天','2023-08-17 13:32','帮九号窗问完章的事，又去教室量了一回。还剩两块老垫子呢，今天放学接着补。',{id:'cnrTeacher',cnrNew:true,links:[['cnrThank','门卫室夹着的借章条'],firstFloor]});

 for(const [from,to,txt] of [
  ['hutcoin-2',...firstFloor],['raceBox-3','cnrDesk','给过期雨鞋广告盖个章'],
  ['cnrAsk','cnrDesk','帮九号窗分开垫纸和回条'],['cnrSlip','cnrDesk','玻璃下的底纸露出来了'],
  ['cnrSet','cnrDesk','用准线复原那一块'],['cnrLine','cnrOrders','收班前一蓝一黑两张联'],
  ['proof','cnrOrders','查付印工单的两次签字'],['errata-2','cnrSlip','北门报亭的交付簿'],
  ['cnrEdge','cnrSet','七年后找到的底样'],['cnrHalf','cnrAsk','剪走方角那一天'],
  ['copies-note','cnrSlip','北门报亭那一摞补条'],['reprint-3','cnrSlip','小纸条的来处'],
  ['cnrOrders','cnrDesk','把蓝联与黑联叠起来看']
 ])(Q.more[from]??=[]).push([to,txt]);
 const colors=['#183c6c','#872f30','#63366f'];
 const seals=['存样 · 停售','旧刊留底','此款过期'];
 const slips=['C6 · 0815 · 03','B4 · 0816 · 07','港口快讯 · 摘编'];
 const note={
   sport:'八月十五日，体育版。这里的雨靴是比赛借来的，找错了一天。',
   copy:'摘报上引了读者来信的号，底下却写着「图片从略」。哪儿容得下这只鞋？',
   match:'蓝联压着黑联。横着拖动蓝十字，叠到黑十字上。',
   left:'蓝十字落在黑十字左边。',right:'蓝十字落在黑十字右边。',
   near:'两色十字靠近了。看看中间那一横。',
   aligned:'两道准线合上了。蓝联的签字和黑联的签字在同一分钟吗？',
   first:'零时十二分是题头缩短的钟点，图说还没进版。',
   web:'八时二十五分，摘报网站才挂出文字。纸本在清晨就送到北门了。',
   confirmed:'黑联盖在蓝联上面。七格已经排好，二十九分钟后才添上图说。收好两联，挑个章吧。'
 };
 const read=()=>{
  const d=S.tasks.cnr||{};
  return {i:[0,1,2].includes(d.i)?d.i:-1,x:Number.isInteger(d.x)&&Math.abs(d.x)<=5?d.x:-3,
    mark:[0,1,2].includes(d.mark)?d.mark:-1,correct:d.correct===true,tip:Object.hasOwn(note,d.tip)?d.tip:'',
    day:Q.recordedDay(d.day),stampedAt:Q.goodReplyTime(d.stampedAt)?d.stampedAt:undefined}
 };
 const recorded=d=>d.mark>=0&&d.correct;
 for(const [id,t] of [['cnrEdge','proof'],['cnrSet','stack']])
   Q.covers[id]=()=>Q.coverCanvas('data-cnr="'+t+'"',356,166);
 const canvas=(what,label)=>`<canvas width="356" height="166" data-cnr="${what}" role="img" aria-label="${esc(label)}"></canvas>`;
 function draw(c,d,id=c.dataset.cnr){
  const {box,line,dot,pt,poly,ctx}=art(c,356,166);
  const dark='#372c3e',red='#993842',blue='#255997',gold='#ffbc42',tan='#df8c2a',cream='#fff4cd',burnt='#79503d';
  const write=(s,x,y,n=12,fill=dark)=>{
   ctx.font='bold '+n+'px SimSun,"Microsoft YaHei",serif';ctx.fillStyle=fill;ctx.fillText(s,x,y)
  };
  function cross(x,y,k){
   dot(x,y,7,7,k);dot(x,y,5,5,cream);
   line(x-10,y,x+10,y,k);line(x,y-10,x,y+10,k)
  }
  function shoe(x,y,u=1){
   const shape=(col,arr)=>poly(col,arr.map((n,i)=>(i%2?y:x)+n*u));
   shape(dark,[17,0,41,0,41,29,43,33,43,45,39,48,3,48,0,45,0,37,4,33,16,29,19,25]);
   shape(gold,[19,2,39,2,39,28,41,34,41,41,2,41,2,37,6,34,17,31,21,26]);
   shape(tan,[34,3,39,3,39,30,41,35,41,41,21,41,36,35]);
   box(x+18*u,y+4*u,22*u,3*u,red);box(x+3*u,y+40*u,38*u,2*u,burnt);
   box(x+22*u,y+9*u,3*u,15*u,cream);box(x+7*u,y+35*u,7*u,2*u,cream);
   for(let j=0;j<9;j++)box(x+(4+j*4)*u,y+45*u,2*u,u,cream)
  }
  function stamp(n,x=285,y=103){
   ctx.save();ctx.translate(x,y);ctx.rotate(-.13);
   const col=colors[n];box(-47,-15,95,32,col);box(-45,-13,91,28,cream);box(-43,-11,87,24,col);box(-42,-10,85,22,cream);
   ctx.textAlign='center';write(seals[n],0,5,13,col);ctx.restore()
  }
  box(0,0,356,166,'#776056');
  for(let y=4;y<166;y+=6)line(0,y,356,y-4,y%4?'#78594f':'#725148');
  if(id==='stack'){
   for(let j=0;j<3;j++){box(14-j*3,6+j*6,324,137,'#421f3c');box(15-j*3,7+j*6,321,134,j===2?'#efd3a2':'#c1a782')}
   for(let j=0;j<6;j++){shoe(18+j*52,50);for(let i=0;i<48;i+=4)pt(65+j*52,50+i,burnt)}
   for(let i=0;i<3;i++){box(12+i*112,113,86,10,'#cd9a59');box(15+i*112,116,78,3,'#e6ba76')}
   write('旧 纸 夹　·　样 鞋 一 排',23,39,12,red);cross(280,33,blue);cross(287,33,dark);return
  }
  if(id==='proof'||id==='mark'){
   box(18,7,320,150,cream);box(24,13,308,138,burnt);box(25,14,306,136,cream);
   for(let j=0;j<16;j++)box(320,j*8+21,j%2?5:9,1,burnt);
   shoe(43,29,2);write('北 门 鞋 摊',165,45,18,red);box(156,54,147,2,red);
   write('黄胶雨鞋',166,76,19);write('薄 鞋 垫 成 双 赠 送',166,95,12);
   write('B4   2011 · 08 · 16',44,142,12,burnt);
   if(id==='mark'&&recorded(d))stamp(d.mark,276,122);
   return
  }
  const dx=+d.x*6;
  box(10,6,336,154,'#302034');box(9,5,334,152,cream);
  box(18,31,316,2,dark);box(17,127,317,1,dark);
  for(const i of [58,291]){cross(i,18,dark);cross(i+dx,18,blue)}
  write('栖 川 晚 报  /  B4',118,23);
  write('题签 00:12',40+dx,54,14,blue);write('排七格　向晚',40+dx,75,13,blue);
  for(let j=0;j<7;j++){box(39+dx+j*17,88,15,18,blue);box(40+dx+j*17,89,13,16,cream)}
  if(d.x){
   box(169,37,90,81,'#d0dcdf');
   for(let y=39;y<116;y+=4)for(let x=171;x<258;x+=6)box(x+y%8/2,y,1,1,'#98b5c8');
   for(const y of [51,72,89])box(178,y,y===89?51:62,4,'#7997ab');
   write('黑联待套印',180,111,11,blue)
  }else{
   write('补图 00:41',177,54,13);write('图说签入',174,74,12);write('值班编辑',174,92,12)
  }
  box(263,38,1,84,dark);shoe(272,55);
  write('B4  /  0816  /  07',27,145,11,burnt);write('送印　01:05',177,145,11,dark);
  if(recorded(d))stamp(d.mark)
 }
 const btn=(k,t,v='',sel=false)=>b('cnr'+k,t,v,'tool',typeof sel==='boolean'&&v!==''?'aria-pressed="'+sel+'"':'');
 const position=d=>d.x===0?'十字线重合':
   ['left','right'].includes(d.tip)?(d.x<0?'偏左':'偏右')+Math.abs(d.x)+' 格':'对齐十字';
 const plateLabel=d=>position(d)+'。'+(d.x?'蓝十字在黑十字'+(d.x<0?'左侧。':'右侧。'):'')+
   '蓝联，零时十二分，排七格，向晚。'+(d.x?'黑联待套印。':'黑联，零时四十一分，补图说，值班编辑。');
 const printTimes=d=>'蓝联　00:12　题签 · 向晚<br>'+(d.x?'黑联　待套印':'黑联　00:41　图说 · 值班编辑');
 const question=x=>x===0?`<b>哪一次添上图说？</b><div class="choices">${['00:12 题签','00:41 配图','08:25 转载'].map((s,i)=>btn('Time',s,i,null)).join('')}</div>`:'';
 // 移动蓝联时保留原按钮和整篇报纸。整页重绘会重新插入页首跳转条，滚动位置随之累加。
 function shift(card,d){
  const c=card.querySelector('[data-cnr=rig]');
  draw(c,d);
  c.setAttribute('aria-label',plateLabel(d));
  card.querySelector('.cnrDock b').textContent=position(d);
  card.querySelector('.cnrRig small').innerHTML=printTimes(d);
  card.querySelector('.cnrNote').textContent=note[d.tip];
  card.querySelector('.cnrQuestion').innerHTML=question(d.x)
 }
 function place(card,d,x){
  const old=Math.abs(d.x);
  d.x=Math.max(-5,Math.min(5,x));
  d.tip=d.x===0?'aligned':Math.abs(d.x)<old?'near':d.x>0?'right':'left';
  S.tasks.cnr=d;shift(card,d);persist()
 }
 function dragPlate(c){
  const card=c.closest('.cnrCard');
  let hand;
  c.onpointerdown=e=>{
   if(hand||!e.isPrimary||e.button!==0||S.guest||here().id!=='cnrDesk')return;
   const d=read();
   if(d.i!==1||d.correct)return;
   hand={id:e.pointerId,start:e.clientX,d,x:d.x,step:c.getBoundingClientRect().width*6/c.width};
   c.setPointerCapture(e.pointerId)
  };
  const move=e=>{
   if(!hand||e.pointerId!==hand.id)return;
   const {start,step,d}=hand;
   const dx=e.clientX-start;
   // 以蓝十字为准。手指越过黑十字时停在套准处，松手以后还能继续向两边挪。
   const raw=d.x+Math.round(dx/step);
   const x=Math.abs(dx)<3?d.x:d.x&&d.x*raw<=0?0:Math.max(-5,Math.min(5,raw));
   if(hand.x===x)return;
   hand.x=x;draw(c,{...d,x})
  };
  c.onpointermove=move;
  c.onpointerup=e=>{
   if(!hand||e.pointerId!==hand.id)return;
   move(e);
   const {d,x}=hand;hand=null;
   if(!c.isConnected||S.guest||here().id!=='cnrDesk')return;
   const current=read();
   if(current.i!==1||current.correct||current.x!==d.x||x===d.x){draw(c,current);return}
   place(card,current,x)
  };
  c.onlostpointercapture=c.onpointercancel=e=>{
   if(hand?.id===e.pointerId){hand=null;draw(c,read())}
  }
 }
 Q.cornerPrint=()=>{
  const d=read();
  if(S.guest||Q.practicing()||!recorded(d))return null;
  const c=document.createElement('canvas');
  draw(c,d,'mark');
  c.dataset.caption='黄胶鞋底样 · '+seals[d.mark];
  return c
 };
 // 两张午后借章条有原始楼层和时刻。玩家盖好章，另收一张当天的便条。
 const replies=['三块五把鞋价擦了，鞋尖没舍得擦。','留底那张我拿旧刊包好了，鞋尖朝外。','这枚章借我！窗上的特价鸡蛋也该盖一个。'];
 function now(d){
  const at=d.stampedAt||Q.echoReceived('hutcoin-2');
  return `<div class="cnrNow"><b>九号窗</b> ${Q.replyTime(at)}<br>${replies[d.mark]}</div>`
 }
 function corner(d){
  const correct=recorded(d),hint=d.tip?note[d.tip]:'先找准报纸。三张都跟北门沾边，认一认是哪一张。';
  const plates=`<div class="cnrRig">${canvas('rig',plateLabel(d))}
   <div class="cnrDock">${btn('Shift','← 蓝联左移',-1,null)}<b aria-live="polite">${position(d)}</b>${btn('Shift','蓝联右移 →',1,null)}</div>
   <small>${printTimes(d)}</small></div>`;
  return `<section class="cnrCard"><div class="cnrLabel"><strong>北门复印台</strong><span>十六日　读者来信</span></div>
   ${d.i!==1?`<div class="cnrPick">${slips.map((v,i)=>`<button type="button" data-act="cnrSlip" data-val="${i}" aria-pressed="${i===d.i}"><b>${['体育短讯','来信栏','网页留存'][i]}</b><span>${v}</span><small>${['比赛借靴','页脚广告','图片从略'][i]}</small></button>`).join('')}</div>`:d.correct?canvas('mark',correct?'鞋样已加盖「'+seals[d.mark]+'」':'小黄鞋，二〇一一年八月十六日，纸底留画押处'):plates}
   <div class="cnrNote" role="status">${correct?now(d):esc(hint)}</div>
   ${!d.correct&&d.i===1?`<div class="cnrQuestion">${question(d.x)}</div>`:''}
   ${d.correct?`<div class="choices">${seals.map((t,i)=>btn('Seal',t,i,d.mark===i)).join('')}</div>`:''}
   ${correct?`<div class="choices">${a('cnrThank','翻出午后的借章条','primary')}${a(...firstFloor)}${a('sub','取版务原件')}</div>`:''}
   ${correct?'<details><summary>垫子和报纸的去处</summary>':''}
   <div class="cnrFoot">${d.i===1&&!d.correct?btn('Back','换张底纸'):''}${correct?a('cnrTeacher','教室还剩两块垫子')+a('errata','夹回第 42 号')+a('proof','查七格校样'):''}${a('cnrSlip','翻报亭簿')}${a('cnrOrders','核两次签字')}</div>
   ${correct?'</details>':''}</section>`
 }
 Q.modules.push({
  allowed(r){return !r.cnrNew||recorded(read())},
  visual(r){
   if(r.id==='cnrEdge')return `<div class="cnrFig">${canvas('proof','广告小样，鞋尖朝左，右侧有一条刻线。')}</div>`;
   if(r.id==='cnrSet')return `<div class="cnrFig">${canvas('stack','三层裁纸，一排六只脚，蓝黑标记重叠。')}</div>`
  },
  block(r){
   if(!['cnrDesk','raceBox-3','hutcoin-2','cnrOrders','cnrAsk','cnrSlip'].includes(r.id))return '';
   const d=read();
   if(r.id==='cnrDesk')return S.guest?links([['cnrAsk','是谁剪了那块广告']]):corner(d);
   if(r.id==='cnrOrders')return `<div class="choices">${a('print','按主题号翻社团剪贴')}${S.guest?'':a('sub','按主题号翻版务信封')}</div>`;
   if(!recorded(d)||S.guest)return '';
   if(r.id==='cnrSlip')return `<div class="rack">垫纸盖了「${seals[d.mark]}」章。${a('cnrThank','读午后的借章条')}</div>`;
   return `<aside class="cnrReceipt"><div>${canvas('mark','黄胶鞋，章印为'+seals[d.mark])}</div><div><b>报亭夹页　${Q.postDate(d.day)}</b><p>${r.id==='raceBox-3'?'门口没再问价，倒有个老主顾要借印章。':r.id==='hutcoin-2'?'九号窗捎话　'+replies[d.mark]:'又有人来取那张旧鞋样。'}</p>${a('cnrTeacher','翻 2023 年的借章留言')}${a('cnrDesk','回到复印台')}</div></aside>`
  },
  hydrate(el){
   for(const c of el.querySelectorAll('[data-cnr]')){
    draw(c,read());
    if(c.dataset.cnr==='rig'&&c.closest('.cnrCard'))dragPlate(c)
   }
  },
  action(key,v,button){
   if(!key.startsWith('cnr'))return false;
   if(S.guest||here().id!=='cnrDesk')return true;
   const d=read(),n=Number(v);
   let k=key,value=v;
   switch(key){
    case 'cnrSlip':
     if(d.correct||![0,1,2].includes(n))return true;
     d.i=n;d.tip=['sport','match','copy'][n];
     if(n===1){k='cnrShift';value=d.x>0?'-1':'1'}
     break;
    case 'cnrShift':{
     const card=button?.closest('.cnrCard');
     if(!card||d.i!==1||d.correct||Math.abs(n)!==1)return true;
     place(card,d,d.x+n);return true
    }
    case 'cnrTime':
     if(d.i!==1||d.x||![0,1,2].includes(n))return true;
     d.tip=['first','confirmed','web'][n];
     if(n===1){d.correct=true;k='cnrSeal';value='0'}
     break;
    case 'cnrSeal':
     if(!d.correct||![0,1,2].includes(n))return true;
     if(d.mark!==n){d.day=Q.playerDay();d.stampedAt=Q.replyNow()}
     d.mark=n;break;
    case 'cnrBack':
     if(d.correct)return true;
     d.i=-1;d.tip='';k='cnrSlip';value='0';break;
    default:return false
   }
   S.tasks.cnr=d;refresh();
   paper.querySelector(`[data-act="${k}"][data-val="${value}"]`)?.focus();
   if(key==='cnrSeal')notify('垫纸盖好「'+seals[n]+'」。');
   return true
  }
 });
})();
