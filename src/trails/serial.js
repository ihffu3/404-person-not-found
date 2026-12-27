// 《末班鱼》每层楼都有人同时按下回复。保留两种下一句，按引用关系翻出四层短篇。
(()=>{
 'use strict';
 const A='楼下接',B='少半页',C='梨核儿',D='燕尾夹',E='七粒豆',F='纸飞机',G='小半卷',H='电波糖';
 function post(id,site,title,author,at,text,board,tags,links,extra={}){
  Q.page(id,site,title,author,at,text,{board,tags,links,...extra});
  return (who,when,line,more=[])=>Q.reply(id,who,when,line,more)
 }
 (Q.more['btlQuiet-5']??=[]).push(['lftNew','另起一篇，今天把话头递给楼下']);
 (Q.more['dyrWide-8']??=[]).push(['lftRoof','燕尾夹画好了，给一条鱼搭了个车站']);
 Q.echoPlace(C,t=>!!t.lft?.shelf,'btlQuiet-5','梨核儿把新写的下半句带来给你看');
 Q.echoPlace(D,t=>!!t.lft?.shelf,'dyrWide-8','燕尾夹在纸屋檐底下等你下车');
 const first=post('lftPool','forum','楼下续一句，轮到谁都别写天亮',A,'2013-04-14 20:12',
  '刚才看见公交车开过去，车窗里游着一条大红鱼。谁都能接，点要续的那一楼右下角的「引用」。我明天四点出摊，还得拿这个哄自己睡觉。',
  '一页闲书','网络文学 故事接龙 论坛接龙 楼下继续 深夜读物 红鱼',[['lftBook','楼里怎么有两种印本'],['lftRoof','缺个站台'],['lftDesk','翻开今晚这一篇']]);
 first(B,'2013-04-14 20:17','它去接最后一班洗衣店的工人。谁没带伞，谁就能上。');
 first(F,'2013-04-14 20:17','它是来看我们的。鱼缸里坐着十来个盯着鱼看的人。');
 first(A,'2013-04-14 20:18','等一下。明明刚刚只有一个二楼，我回完怎么到第四楼来了。');
 first(B,'2013-04-14 20:19','我两边都想看。楼上的两位各往下写一回。');
 first(F,'2013-04-14 20:22','我给她们带伞了，全是透明的，只要低头谁也看不见。');
 first(H,'2013-04-14 20:31','愿意给夜里值班的人读一读吗？车窗外头那段我很喜欢。');
 first(A,'2013-04-15 04:08','好啊。昨夜看到透明伞那句，睡着了。怕不够长，我又开了一篇。',[['lftAir','播音室里的两张抄件']]);

 const air=post('lftAir','radio','试读《末班鱼》时，车开进站里两遍',H,'2013-04-19 22:05',
  '前一页说工人上车，后一页说玻璃缸里数人。夹在当中的一页，标着五月雨天才念。三位写东西的朋友白天都同意借稿，刚刚只有一个赶到。他问另一个车站在哪儿。',
  '被窝里的小书','电台读书 试读稿 末班车 深夜节目',[['lftPool-1','工人的那一班'],['lftPool-2','鱼缸里那一班'],['lftBook','两叠纸']]);
 air(A,'2013-04-19 22:19','拿去排版的人看我图省事，捡了一叠印。另一叠让他拿来垫纸刀了。');
 air(B,'2013-04-19 22:26','没垫。订在后头，书得倒着拿。我在站台等你。');
 air(F,'2013-04-19 22:43','我跟着你念到倒数第二行，鱼抬头看了一眼鱼，差点给我绕晕了。');
 air(H,'2013-04-20 01:15','两本都送到。下次我坐在中间，左手一摞，右手一摞。');
 air(B,'2013-05-11 19:35','落雨了！现在可以把中间那一页拆下来念了。');
 air(A,'2013-05-11 20:08','你那一页背面有字吗？我翻来覆去，只有一只雨鞋的画。');

 const book=post('lftBook','room','自印小书 13 号 · 两个封面，一根长钉',B,'2013-04-21 18:24',
  '画红鱼的那面有五根水草，画蓝鱼的那面有四根。翻到订钉，数一数自己已经看了几页。有一页印重了，上面那句今天还在传，标点也没改。',
  '自印本交换','同人小报 骑马钉 正反装 自印本 楼层引用',[['lftPool','两位同时写了第二句'],['lftAir','那位坐在中间的人'],['lftPrint','书袋里还夹了什么']]);
 book(A,'2013-04-21 19:10','我翻蓝的。写到她们撑开伞下车，这一句结尾是个问号。');
 book(B,'2013-04-21 19:12','你看看前面，问话的是鱼。');
 book(F,'2013-04-21 19:26','我这本问号让钉子吃了一半。它们全都特别肯定。');
 book(B,'2013-04-22 08:43','拿来换吧。书都在，封皮被当成两面都能寄的明信片，少了五张。');
 book(D,'2020-06-15 11:33','拿了本没钉过的，摊在录影机上，两头看上去很像站牌。',[['lftRoof','给两头搭一段檐']]);
 book(C,'2020-07-18 21:46','这次我先想了个新的开头，谁来接呢？',[['lftNew','夜里一辆空公交车']]);

 const roof=post('lftRoof','dv','借一下这个尖顶，放在雨停前的公交站',D,'2020-06-16 10:12',
  '画好啦。老师让我留他摊开手那一下。尖顶没动，换了张新纸，左面写「上车」，右面也写「上车」。把小书摊在那里，能顺着哪一面看到天亮？',
  '分镜交换','纸站台 双面插页 纸屋檐 折纸',[['dyrWide-8','那次举手借画'],['lftBook-5','订书钉旁边的蓝鱼'],['lftDesk','掀起车站的顶']]);
 roof(G,'2020-06-16 10:41','手也画了吗？');
 roof(D,'2020-06-16 11:04','伸那么长有什么用？换了个红绿灯。他一松手，灯就变绿。');
 roof(A,'2020-06-16 11:28','站台记得给我留个卖早点的位置。夜里四点，我就去。');
 roof(B,'2020-06-16 12:30','你在上面画个时刻表吧，上面每个钟点都能点，自己往下翻。');
 roof(D,'2020-07-18 22:08','都给你留着。车来了，头一个上去买票的就是画画的人。');

 const fresh=post('lftNew','radio','被窝里想的那半句，归被窝。另送一辆夜车',C,'2020-07-18 21:38',
  '七粒豆说，广播站有本两头都能翻的书。我写一个公开的新开头，往下你们来。同一层谁先回都行，明早起来我挨个看。',
  '小书重开','故事开头 旧栏目 晚安车票 短故事',[['btlQuiet-5','昨天只问了半句'],['lftBook','看一眼老书'],['lftDesk','上车选下一句']]);
 fresh(E,'2020-07-18 21:42','躺好啦，我把站牌插在枕头边。');
 fresh(A,'2020-07-18 21:44','打了四个字，发出去一看又有人跟我挤在同一分钟。');
 fresh(C,'2020-07-18 21:47','挤吧挤吧，我把座位画宽点。');
 fresh(B,'2020-07-18 22:14','有人发了个句号，以为他要收尾。点头像一看，人家是想给车添个轮子。');
 fresh(C,'2020-07-19 09:06','我认得。点儿是我教他画的。');

 const desk=post('lftDesk','radio','末班鱼 · 今晚的故事接龙',C,'2020-07-19 21:30',
  '每到一站，挑一层楼接着读。翻过三站收车票，换个答法，末班车就开去别的地方。',
  '借你一盏灯','故事接龙 故事接笼 接龙小说 论坛接文 短篇连载 楼下继续 楼下接 网络文学 短篇小说 互动小说 接龙故事 睡前故事 末班鱼',[['lftNew','梨核儿给的新开头'],['lftPool','七年前的红鱼'],['lftRoof','车站是谁画的']]);
 desk(A,'2020-07-19 21:41','别光看最上面那一行，最下面有个人等着收伞。');
 desk(B,'2020-07-19 22:03','我要把整本小书都订进去。空白页留着画你最后看见的车站。');
 desk(E,'2020-07-19 23:05','收回一张车票。塞进茶叶筒转一圈，翻出来闻见好大一股芝麻味。');
 desk(C,'2020-07-20 07:15','六点到站。我妈给我把枕巾拽了两回，我一直以为车窗漏风。');

 Q.people[A]={id:'lftStall',ico:'fish',sig:'锅开了，下一句交给楼下。',online:'头一锅豆浆刚滤好',hobby:'摆早点摊，收摊后给长篇连载画天亮以前的插图',friends:[B,C,F,H],avatars:['2010 起雾的小碗','2013 从车窗里游过去的鱼','2020 月牙上栓着小汤勺']};
 Q.people[B]={id:'lftPrint',ico:'mail',sig:'折角那一页先别翻。',online:'订书钉又少一根',hobby:'用试机的花纸印短篇，把喜欢的那一页留在书背',friends:[A,D,F,G],avatars:['2011 订在左边的红线','2013 长了两张脸的小书','2020 站牌背面的小红灯']};
 Q.doorbell.lftStall=['今早的豆浆要烫的还是晾一晾？','先给窗边那位。','它得用个大杯子。上回给它一碗，它连尾巴尖儿都塞不下。','lftPool-2','在车窗里看人的那位'];
 Q.doorbell.lftPrint=['书要装进纸袋吗？','袋子留给下一位。','那我从右上角撕点纸给你当书签。你还没翻到问号那句吧。','lftBook-3','少了一小截的问号'];
 const stall=post('lftStall','home','卖完第二锅，就轮到我睡觉',A,'2010-08-02 04:53',
  '巷子里谁买豆浆总是要两根吸管？昨天看见把两根接起来，沿着栏杆一直伸到台阶底下。下回拿上小锅子下来，我就装到锅里。',
  '四点钟的摊位','早点 豆浆 吸管 连载作者',[['lftPrint','早起那位印书的'],['lftPool','睡前发的帖子'],['lftDesk','去窗边等车']],{skin:'pixel'});
 stall(F,'2010-08-02 05:17','他在台阶底下给邻居放报纸。多一只手拿杯子还得添张桌子。');
 stall(A,'2010-08-02 06:20','我把小桌子搬下去了。一转身下面多了一份报纸。');
 stall(B,'2011-11-03 06:19','桌子还在吗？我有一摞试印书想放在那儿。');
 stall(A,'2011-11-03 06:34','留两本给我细看。别写着写着就太阳出来了，挡我睡觉。');
 stall(A,'2013-04-16 04:36','贴了张鱼在玻璃上，等卖完这锅，把尾巴填红。');
 stall(A,'2020-07-20 04:10','掀盖时用勺子撇了个弯月亮，忽然想起来，应该给鱼也带一勺。');

 const print=post('lftPrint','home','四张废纸，折一本能揣兜里的书',B,'2011-11-02 23:55',
  '试机往往印两张上个月的日历，一张满是方格，一张缺一截。按格子一折，顺手把短一截的那张包在里面，记下这两天坐车听来的话。',
  '少半页印务','插页 手装书 掌中本',[['lftBook','重印清单'],['lftStall-3','书摊的位置'],['lftDesk','不用纸也能翻']],{skin:'lemon'});
 print(A,'2011-11-03 04:59','你先记下最要紧的那句。明早四点，豆浆不涨价。');
 print(F,'2011-11-03 07:20','刚看完第二页，最后一行倒了，一转过来发现校样员居然在问我吃了没有。');
 print(B,'2013-04-14 21:55','想把今晚的回帖也订一本。有人回上面一句，有人回前面三句，摆在一起简直像三条鱼缠在一起。');
 print(B,'2013-05-11 19:41','雨天那张的字在鞋底。拿对面的台灯照。');
 print(G,'2020-06-16 14:28','封皮上两个孔还在，正好能把分镜挂在一起。');
 print(B,'2020-07-20 15:01','这回订成一排火车票大小的纸，鱼从头到尾游一回，要打八个孔。');

 // 各楼的作者、接法和正文。相邻两个跟帖可以同时引用同一条，读者自己选。
 const thread={
  '':[C,'上车','夜里十二点，末班车空着肚子进站。前门吐出一粒小气泡，泡泡里坐着一条红鱼。它问我，想买一张到哪儿的票？'],
  '0':[A,'去河底的早点摊','我掏出一枚热乎乎的铜板。红鱼把它贴在方向盘上，车头一低，钻到了河床底下。锅盖正一上一下地跳。'],
  '1':[B,'去屋顶的候车室','我指指头上的灯。红鱼抬了抬眼皮，公交车顺着路灯爬了上去。最高的房顶上，还有一位乘客坐在瓦片上。'],
  '00':[D,'揭锅盖','锅里有一轮月亮，黄澄澄的。卖早点的把围裙一擦，说你可算来了，赶快把你的东西领走。'],
  '01':[F,'先敲两下','锅里也敲了两下。再敲一声，锅盖滑开一条缝，一串小水饺踮着脚问，赶不赶得上第一班？'],
  '10':[E,'请那位上来','门开了，一个穿雨鞋的小姑娘拎着透明伞上车。她把伞一撑，满车厢都下起了小雨。'],
  '11':[H,'也坐到瓦片上','走近一看，坐着的竟是一张报纸。它让我替它按住左下角。那里写着今天的风，可是风已经把自己吹跑了。'],
  '000':[C,'请鱼把它送回去','红鱼含住月亮，慢慢浮上水面。天亮了，河面上剩下一圈圈金光。早点摊收上来一只空碗，碗底的云还在动。','月亮过早'],
  '001':[B,'切一半给摊主','他收下半轮，放在锅沿煎。另一半我带回家，夹进闹钟里。第二天四点，妈从我枕头下摸出一只热乎乎的蛋。','四点的月牙蛋'],
  '010':[A,'把后门打开','水饺骨碌碌往里滚，滚到最后一排，挨个挤好。数了三遍，多了一个。红鱼脸一红，从椅子底下捡回自己的气泡。','多一位乘客'],
  '011':[G,'替它们买团体票','售票员撕了张长条，一头抹酱油，另一头蘸醋。水饺们站成一排把它举过头顶。票上写着，春游。','春游专车'],
  '100':[F,'伸手接雨','我接到半捧芝麻，前排接到一把糖。小姑娘从雨鞋里掏出两张刚烙的薄饼。那天夜里，我们一路卷着吃回去。','芝麻雨'],
  '101':[D,'请她把伞收好','她一收伞，车里的小雨全钻进了伞尖。下车时她把伞倒插在楼顶。那是这栋楼第一次有了自己的喷泉。','楼顶的喷泉'],
  '110':[H,'找风去','我追下七层楼，在晾台上抓到风的一只袖子。它说刚刚把人家小孩的作业吹散了，我陪它一张一张捡到天亮。','风的检讨书'],
  '111':[C,'替它补一行字','我写，今夜无风。报纸读完伸了个懒腰，把我盖得严严实实。清早在楼下等车的人，都读到了我做的梦。','早报头条']
 };

 const night='#191e46',deep='#292857',purple='#604183',mint='#68d6cb',sea='#3376a2',peach='#ffa868',gold='#ffd260',hot='#ea505b',ivory='#fff3bd',chalk='#fffdf0',rust='#912c47';
 function fish({box,dot,pt,line,poly},x,y){
  poly(night,[x-6,y,x-15,y-7,x-13,y,x-15,y+6]);poly(hot,[x-6,y,x-14,y-5,x-12,y,x-13,y+4]);
  dot(x,y,10,7,night);dot(x,y,9,6,hot);dot(x+1,y+2,7,3,peach);
  line(x-4,y-5,x-1,y-8,rust,2);line(x-2,y-5,x+3,y-5,peach,2);box(x-1,y-4,4,2,ivory);
  dot(x+5,y-1,3,3,chalk);dot(x+6,y-1,2,2,night);pt(x+7,y,chalk);
  line(x-6,y+2,x-2,y,gold,2);box(x+8,y+2,2,1,rust)
 }
 function sheet({box,line,poly},x,y){
  poly(night,[x-1,y+1,x+16,y-1,x+21,y+14,x+3,y+16]);poly(chalk,[x,y+2,x+15,y,x+19,y+13,x+4,y+15]);
  line(x+3,y+5,x+13,y+3,hot,2);for(let k=7;k<=11;k+=2)line(x+4,y+k,x+14,y+k-1,sea)
 }
 function scene(g,key){
  const {box,line,dot,star,pt,poly}=g;
  const river=key[0]==='0',roof=key[0]==='1',last=key.length===3;
  const bright=['000','001','011','110','111'].includes(key);
  const rows=river?[night,'#283265','#22537e','#266b87','#428f9d','#62a79c']:
   bright?[purple,'#8656a0','#b571a2','#eb9495',peach,ivory]:[night,deep,'#343a75','#4e4588','#805599','#bc7194'];
  for(let k=0;k<6;k++)box(0,k*12,180,12,rows[k]);
  for(let i=0;i<55;i++){
   const x=(i*53+8)%179,y=(i*i*13+i*3+4)%55;
   if(river&&i%6===1){dot(x,y,3,3,'#7bd6db');dot(x,y,2,2,sea);pt(x-1,y-1,chalk)}
   else pt(x,y,i%4?mint:ivory)
  }
  if(!river){
   dot(26,17,11,11,ivory);dot(22,14,10,10,rows[0]);
   for(let x=1;x<180;x+=9){
    const y=37+(x*x+16)%22;box(x,y,10,67-y,deep);
    for(let a=y+3;a<65;a+=5)for(let z=x+1;z<x+7;z+=4)box(z,a,2,3,(a+z)%7<2?peach:purple);
    if(x%4===0){line(x+4,y-1,x+4,y-9,night);pt(x+4,y-9,hot)}
   }
   for(let x=0;x<180;x++){
    const y=9+Math.floor(8*Math.sin(x*Math.PI/88));pt(x,y,night);if(x%19===1)dot(x,y+1,1,2,gold)
   }
  }else{
   for(let i=0;i<47;i++)box(i*31%179,i*i%16,6+i%8,1,sea);
   for(let x=2;x<180;x+=16){
    const y=42+x*x%22;
    line(x-2,68,x,y,mint);line(x,64,x-5,y+2,deep,3);line(x,63,x+4,y,sea,3)
   }
  }
  box(0,66,180,14,river?'#2d5371':night);box(0,67,180,2,river?'#71b7b5':'#997090');
  for(let i=0;i<16;i++)box(i*12-2,76,6,1,river?sea:purple);
  // 夜班公交，红鱼的气泡在驾驶位。
  const shift=key==='010'?-8:0;
  g.ctx.save();g.ctx.translate(shift,0);
  box(12,30,74,34,night);box(14,28,67,5,night);box(13,31,71,31,peach);
  box(15,29,65,6,ivory);box(13,50,71,11,hot);box(14,54,70,2,rust);
  for(let i=0;i<3;i++){
   box(16+i*13,35,12,14,night);box(17+i*13,36,10,11,sea);box(18+i*13,36,3,9,mint);
   if(key==='010'){dot(22+i*13,43,4,3,ivory);pt(23+i*13,43,night)}
  }
  box(55,34,28,16,night);box(56,35,26,14,sea);dot(70,42,10,10,mint);dot(70,42,9,9,sea);fish(g,70,42);
  box(22,30,12,3,night);box(24,31,6,1,gold);box(79,53,6,4,ivory);
  for(const x of [27,69]){dot(x,62,7,7,night);dot(x,62,4,4,sea);dot(x,62,2,2,ivory)}
  poly('#ffed9b45',[85,54,121,46,120,67,85,57]);g.ctx.restore();
  if(!river){
   box(119,26,3,41,night);box(163,26,3,41,night);box(112,23,60,5,night);
   poly(night,[109,24,136,10,175,24]);poly(hot,[113,22,136,11,170,22]);line(116,22,137,12,peach,2);
   for(let i=120;i<170;i+=8)box(i,24,4,2,gold);
   box(117,58,51,3,night);box(130,60,4,7,night);box(154,60,4,7,night);
   if(!roof){box(136,32,14,22,ivory);for(const y of [34,38,42,46,50])box(138,y,10,2,y===34?hot:sea)}
   else if(key==='1'){box(128,34,21,24,deep);dot(138,36,8,7,deep);box(133,36,10,2,ivory);box(137,36,3,1,night)}
   else if(key[1]==='0'){
    const jet=key==='101';
    if(!jet){dot(145,49,5,5,night);box(141,53,9,9,'#fb9594');box(141,48,8,4,peach);box(139,62,5,5,gold);box(146,62,5,5,gold)}
    box(147,37,2,jet?30:18,night);dot(148,38,18,9,night);dot(148,38,17,8,hot);box(128,38,41,8,rows[3]);box(130,37,37,1,'#fb9594');
    for(let i=0;i<25;i++){
     const x=i*19%50+119,y=i*31%35+28;
     if(jet){const a=i-12;dot(148+a*2,34-Math.floor(14*Math.sin((i/24)*Math.PI)),1,2,mint)}
     else line(x,y,x-1,y+2,last?gold:mint)
    }
   }else{
    sheet(g,132,41);
    if(key==='110'){sheet(g,88,17);sheet(g,153,33);line(115,13,146,7,ivory)}
    if(key==='111'){sheet(g,108,48);dot(155,47,5,5,peach);box(151,46,7,1,night);box(125,54,32,3,ivory)}
   }
  }
  else{
   box(114,55,47,8,night);box(116,57,43,3,rust);dot(138,55,24,6,night);
   box(115,48,46,8,night);box(116,49,44,6,sea);box(117,49,42,2,mint);
   for(const x of [122,153]){box(x,62,3,6,night);box(x+1,62,1,6,hot)}
   if(key==='0'){dot(137,43,22,5,night);dot(138,42,20,4,mint);box(133,36,10,5,night);star(121,37,ivory,3)}
   else if(key[1]==='0'){
    dot(138,key==='000'?18:38,13,13,peach);dot(138,key==='000'?18:38,11,11,gold);
    if(key==='001')box(124,25,28,13,rows[2]);
    else star(134,key==='000'?16:35,ivory,4);
    if(key==='000')for(let i=0;i<7;i++)box(121+i*5,35+i%2*3,6,1,ivory)
   }else{
    for(let i=0;i<(key==='010'?1:4);i++){
     const x=120+i*12,y=i%2===0?43:37;
     dot(x,y,6,5,night);dot(x,y,5,4,ivory);pt(x-2,y,night);pt(x+2,y,night);line(x-2,y+4,x-4,y+6,night)
    }
    if(key==='011'){box(111,21,55,10,ivory);for(let x=114;x<166;x+=7)box(x,23,4,6,hot);box(117,31,1,10,ivory);box(156,31,1,6,ivory)}
   }
  }
  for(let x=2;x<180;x+=9)box(x,77,6,1,'#8584b7');
 }
 Q.portrait('起雾的小碗',({box,dot,line})=>{
  dot(16,19,13,8,night);dot(16,19,12,7,sea);box(10,26,13,2,night);dot(16,17,12,4,ivory);
  for(const x of [9,16,23]){line(x,15,x-3,10,peach,2);line(x-3,10,x+1,4,ivory,2)}
 });
 Q.portrait('从车窗里游过去的鱼',g=>{
  g.box(2,3,28,26,night);g.box(4,5,24,20,sea);g.box(6,5,4,20,mint);fish(g,17,15);g.box(3,26,26,2,hot)
 });
 Q.portrait('月牙上栓着小汤勺',({dot,line})=>{
  dot(14,15,12,12,gold);dot(9,11,11,11,night);line(21,7,12,22,hot,2);dot(11,21,4,5,ivory);line(11,20,13,18,mint)
 });
 Q.portrait('订在左边的红线',g=>{
  sheet(g,5,8);for(let y=11;y<=25;y+=4)g.box(3,y,10,2,hot)
 });
 Q.portrait('长了两张脸的小书',({box,dot,line})=>{
  box(1,6,30,21,night);
  for(let x of [2,17]){box(x,7,13,18,ivory);box(x+3,13,2,3,night);box(x+9,13,2,3,night);line(x+4,19,x+8,x===2?20:18,hot,2)}
 });
 Q.portrait('站牌背面的小红灯',({dot,box})=>{
  box(14,1,4,30,night);box(4,4,24,19,night);box(5,5,22,17,sea);box(7,7,18,11,deep);dot(16,12,5,5,hot);dot(14,10,2,2,ivory)
 });

 const ends=Object.keys(thread).filter(x=>x.length===3).sort();
 const blank=()=>({path:'',shelf:0,bookmark:-1});
 const saved=(s,i)=>Number.isInteger(i)&&i>=0&&i<8&&!!(s.shelf&(1<<i));
 Q.goodSerial=s=>!!s&&typeof s.path==='string'&&owns(thread,s.path)&&Number.isInteger(s.shelf)&&s.shelf>=0&&s.shelf<256&&
  (s.shelf?saved(s,s.bookmark):s.bookmark===-1)&&(s.path.length<3||s.bookmark===ends.indexOf(s.path));
 const state=()=>!S.guest&&Q.goodSerial(S.tasks.lft)?S.tasks.lft:blank();
 const image=path=>`<canvas width="180" height="80" role="img" aria-label="夜班鱼车 · ${thread[path][3]||thread[path][1]}" data-lft="${path}"></canvas>`;
 const btn=(key,name,val='',props='')=>b('lft'+key,name,val,'lft-key',props);
 function tickets(s){
  const found=ends.filter((x,i)=>saved(s,i));
  return found.length?`<div class="lft-tickets"><b>车票 ${found.length} / 8</b>${found.map(path=>btn('PickEnd',thread[path][3],ends.indexOf(path),`aria-pressed="${s.path===path}"`)).join('')}</div>`:''
 }
 function novel(s){
  let list='';
  for(let i=0;i<=s.path.length;i++){
   const [who,,body]=thread[s.path.slice(0,i)];
   list+=`<li><b>${who}</b>　${body}</li>`
  }
  return `<ol class="lft-story" tabindex="-1" aria-label="从第一楼读起">${list}</ol>`
 }
 function panel(s){
  const {path}=s,[who,,body,title]=thread[path],done=path.length===3,open=!!here().lftRead;
  const read=btn('Text',open?'合上前文':'看前文','','aria-expanded="'+open+'"');
  const seat=done?`<div class="lft-end"><strong>收下车票 · ${title}</strong>
   <p>${body}</p><div class="lft-actions">${btn('Back','退一站')+btn('First','从头读')}</div>
   <div class="lft-actions">${a('btlQuiet-5','梨核儿续了半句')+a('dyrWide-8','找画站台的人')}</div></div>`:
   `<div class="lft-seat"><p aria-live="polite">${body}</p><div class="lft-pick" role="group" aria-label="选下一句">${['0','1'].map(n=>{
     const [name,line]=thread[path+n];
     return btn('Go',line,n,`title="接上${name}的下一句"`)
    }).join('')}</div></div>`;
  return `<div class="lft-stage">
    <div class="lft-sign"><b>${path.length+1} 楼 · ${who}</b><span>${done?'到站':'选下一句　'+(path.length+1)+' / 3'}</span></div>
    ${image(path)}
    ${!done&&path?`<div class="lft-actions">${btn('Back','退一站')+read}</div>`:''}
   </div>${seat}${done||open&&path?novel(s):''}${tickets(s)}`
 }
 function block(r){
  if(r.id==='lftDesk'&&!S.guest)return `<section class="lft" aria-label="末班鱼接龙">${panel(state())}</section>`;
  if(['lftPool','lftRoof','lftNew','lftDesk'].includes(r.id)){
   const line=r.id==='lftPool'?'旧帖插画　车窗里那一尾红的。':r.id==='lftRoof'?'燕尾夹的分镜 · 红绿灯刚放行':r.id==='lftNew'?'新开头，头一辆车到了。':'梨核儿 · 夜里十二点，末班车空着肚子进站。';
   return `<figure class="lft-clipping">${image(r.id==='lftRoof'?'1':'')}<figcaption>${line} ${r.id==='lftDesk'?'回校对席可以续读。':a('lftDesk','去接下一句')}</figcaption></figure>`
  }
  if(!['btlQuiet-5','dyrWide-8'].includes(r.id))return '';
  const s=state();
  if(!s.shelf)return '';
  const path=ends[s.bookmark],title=thread[path][3];
  return `<aside class="lft-letter">${image(path)}<div><strong>你留的《${title}》</strong><p>${r.id==='btlQuiet-5'?
   '梨核儿　后半句有了。车子空着肚子进去，打着饱嗝出来。它一打嗝，最后一排都往上跳。':
   '燕尾夹　插套上这面写你下车的地方，翻过来空着。要是有人从那头上车，把票递给我。'}</p>${a('lftDesk','回车站翻票夹')}</div></aside>`
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('canvas[data-lft]'))scene(art(c,180,80),c.dataset.lft)
 }
 function action(key,val,button){
  if(!key.startsWith('lft'))return false;
  const root=button.closest('.lft');
  if(S.guest||!root||here().id!=='lftDesk')return true;
  const s=state();
  if(key==='lftGo'&&['0','1'].includes(val)&&s.path.length<3){
   s.path+=val;
   if(s.path.length===3){s.bookmark=ends.indexOf(s.path);s.shelf|=1<<s.bookmark}
  }else if(key==='lftBack'&&s.path)s.path=s.path.slice(0,-1);
  else if(key==='lftFirst')s.path='';
  else if(key==='lftPickEnd'&&saved(s,+val)){s.path=ends[+val];s.bookmark=+val}
  else if(key==='lftText')here().lftRead=!here().lftRead;
  else return true;
  if(key!=='lftText')delete here().lftRead;
  S.tasks.lft=s;
  root.innerHTML=panel(s);hydrate(root);
  if(key==='lftText'&&here().lftRead){
   focusChoice(root.querySelector('.lft-story'));
   persist();return true
  }
  const focus=key==='lftText'?'lftText':s.path.length===3?'lftBack':'lftGo';
  focusChoice(root.querySelector('[data-act='+focus+']'));
  const stage=root.querySelector('.lft-stage'),seat=root.querySelector('.lft-seat,.lft-end');
  const view=paper.getBoundingClientRect(),top=stage.getBoundingClientRect().top,bottom=seat.getBoundingClientRect().bottom;
  if(bottom-top<paper.clientHeight-12&&(top<view.top||bottom>view.bottom))paper.scrollTop+=top-view.top-10;
  persist();return true
 }
 Q.modules.push({block,hydrate,action})
})();
