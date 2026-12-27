// 针线包认领和公用大针是两笔手续。坐垫只在本机缝好后才会出现在旧楼。
(() => {
  'use strict';
  const join=(from,to,label)=>(Q.more[from]??=[]).push([to,label]);
  function thread(id,site,title,owner,at,text,opts){
    Q.page(id,site,title,owner,at,text,opts);
    return (name,date,line,links=[])=>Q.reply(id,name||owner,date,line,links);
  }
  join('hutnine-4','sewair','落下的针线包，后来领到了吗？');
  join('winThread-6','sewbench','给桂花树下那对凳子拼坐垫');
  join('weather-3','sewnews','晚报登了九号窗的扣子画');
  join('plumwalk-6','sewshop','修伞铺的女儿说起一只旧罐头');
  join('press','sewfair','街坊来稿 · 针线摊的出借簿');
  join('radio','sewbox','耳朵认物 · 铁罐怎么会报数？');
  join('room','sewbench','借一根大针 · 汤摊的两块拼布');
  Q.people['顶针婆婆']={id:'sewmother',ico:'star',sig:'剩两指长的线，留给我。',online:'午睡起来，老花镜找着以后',
    hobby:'收各家穿不进针眼的粗线',friends:['九号窗','伞骨头','线疙瘩'],
    avatars:['2009 铜顶针一枚','2014 橘子罐头','2023 布头扎的小粽子']};
  Q.people['伞骨头']={id:'sewshop',ico:'fish',sig:'伞搁门外，人进来。',online:'收最后一把湿伞的时候',
    hobby:'替旧伞拼一格不一样的颜色',friends:['咸水阿芳','顶针婆婆','酸梅姐'],
    avatars:['2010 蜷起来的伞尖','2016 一朵铁皮花','2021 补了蓝角的红伞']};
  for(const [host,visitor] of [['九号窗','顶针婆婆'],['线疙瘩','顶针婆婆'],['咸水阿芳','伞骨头']]){
    const f=Q.people[host]?.friends;
    if(f&&!f.includes(visitor))f.push(visitor);
  }

  const air=thread('sewair','radio','晚风沿岸走 · 三只蓝布包，谁落在这儿了','电波糖','2012-07-11 19:07',
    '下午跟着顶针婆婆学缝扣子，散场，桌上多了三只一模一样的针线包。两只约好让我们拍照登报，还有一只？收音机前那位，把手伸进兜里摸摸。',{
      tags:'针线包 针线抱 针线袋 遗失物 白衬衣 袖扣 扣子 蓝布包 电台 认领',
      links:[['weather','傍晚那阵风'],['hutnine-4','屋顶收衣服的来信']]});
  air('修琴佬','2012-07-11 19:09','给你放在桌上那只是从楼梯口捡来的，差点跟白衬衣卷到一道儿。');
  air('','2012-07-11 19:11','你早说啊。我刚把三只摆成品字形，举起来让听众看个仔细。');
  air('水塔下','2012-07-11 19:12','看见了。跟往常一样，整面都是我家收音机的洞。');
  air('九号窗','2012-07-11 19:17','我一挽袖子就知道谁家了。今晚我也在窗口，明早过去认，可以先画张图给你。');
  air('顶针婆婆','2012-07-11 19:24','我剪的一块蓝斜纹，边角都裁得一模一样。你翻过来，后头扣子他们自己缝的。');
  air('','2012-07-12 08:22','纸条压在录音机底下了。刚才领走一只，人家还坐下给我缝了个耳机套。',[['hutnine','画图的那位']]);
  air('向晚','2012-07-13 08:26','三张背面的小样都还给你们。报上只登了线描，读者已经来问我那颗扣子有脸盆大吗。',[['sewnews','晚报的那颗扣子']]);

  const list=thread('sewledger','room','广播室代收簿 · 针眼里的一截线','九号窗','2012-07-12 09:02',
    '凭记号领回一个。头一次坐在登记台外头，椅子比里面矮，签字得把胳膊抬老高。下班回去我也往外头摆个高凳。',{
      tags:'签收联 认领 回单 大针 绿线 针线包 收条',
      detail:'七月十二日早班　广播室暂收物品\n一只蓝斜纹小包。大针一根，针鼻里还穿着一截旧线。\n领回前核图，领回后核内件。复写联背面附线样。',
      links:[['sewair','听昨天的广播'],['hutnine-4','昨天还在发愁']]});
  list('电波糖','2012-07-12 09:17','我把纸翻了个面，夹的那截线留在这头了。您那边够用吗？');
  list('','2012-07-12 09:29','够。床单上那对青蛙的后腿各差两针，算好了剪的。');
  list('折耳朵','2012-07-12 12:11','连这都得登记？上次我说眼镜袋里什么也没有，那位大哥瞪了我一眼。',[['hutears','当时差一点没认成']]);
  list('','2012-07-12 12:24','我跟他讲过了，能讲清袋子缝在哪一边也成。你那个我还画了两条腿。',[['hutnine','认不认得这张画']]);
  list('值班员小汪','2023-08-16 14:57','收好。小纸条揭开扫了两遍，线头压扁了，颜色没掉。本人同意留个图，签名那半页不翻拍。',[['sewnews','拿当年的线描图来比']]);

  const news=thread('sewnews','press','针线包领到了，报上这颗纽扣请照原样登','向晚','2012-07-13 06:24',
    '读者九号窗手绘，昨日拿这张画领回了丢在电台的针线包。美编照常画了个叉，读者特意赶来一趟，借去两寸栏头，亲手描过一遍。',{
      tags:'纽扣 钮扣 扣子 白衬衫 针线包 认领 晚报 失物 手绘',
      detail:'栖川晚报　七月十三日　邻居来信\n四只眼的白扣。上面两个眼搭一座桥，下面两个眼也搭一座桥。两座桥平平的，不许相交。\n附记　这是包背的扣子，衬衣上那颗还没找着。',
      links:[['sewair','听众猜哪一只'],['sewledger','广播室签收联']]});
  news('三块五','2012-07-13 06:41','早上小朋友照着报纸抄，抄进暑假作业。抬头写的「等号」。');
  news('九号窗','2012-07-13 07:03','四个眼两条线，少跑一趟路。劳您把那张画还我，我得拿它去配个小一号的。');
  news('顶针婆婆','2012-07-13 14:15','配衬衣的？门脸朝北的柜台，里头一排小抽屉。别带报纸来，带袖口来。');
  news('','2012-07-13 15:20','已经夹在第六页送去了。店里把空抽屉借我一格吧，信越放越高，看不见对面同事了。');
  news('九号窗','2012-07-19 08:12','衬衣今天能拿回来了。先钉扣子，往后不用拿个发卡别着。',[['waniTune-5','夹子也有下落了']]);
  news('九号窗','2014-09-20 17:20','问大针的往这里看。包还在我抽屉里，里面最长的那根今天起你们也能用了。',[['sewfair','街口新摆了一张桌']]);

  const fair=thread('sewfair','press','一张窄桌借针线，登记只写带来的那件东西','顶针婆婆','2014-09-20 15:12',
    '街口的小修摊开张。有人掏了一裤袋扣子，一颗颗数了又塞回去。我问到底肯留哪颗，他指着我袖口说，您少了一颗，我替您配。',{
      tags:'大针 借针 针线摊 顶针婆婆 绿耳朵 出借簿 旧货 手艺',
      detail:'九月二十日　收件底联\n姜黄皮尺一卷，伞骨头寄放。\n九号窗从蓝布包里抽大针一枚，针眼穿绿线认记。针入公用筒，布包随身带回。\n横杠白扣两颗，留作柜台比样。',
      links:[['sewledger','那只蓝布包的签收联'],['sewnews','针线包上缝了颗什么扣'] ]});
  fair('三块五','2014-09-20 15:44','桌脚下面那沓报纸我先不拿了。今天来补书包的男娃，着急得连人带桌挪了半尺。');
  fair('伞骨头','2014-09-20 15:55','量完把尺子给我卷回去。上个月落在门口那根，车轮一过，多了三公分。');
  fair('九号窗','2014-09-20 16:36','请在我那件旁边写个「绿耳朵」。眼儿够大，家里的鞋带细一点都能穿过去。');
  fair('','2014-09-20 16:47','写好了，公用的东西搁在橘子罐里。盖子上我给钉了三粒铜扣，摸黑也认得。');
  fair('酸梅姐','2014-09-21 08:06','借走绿耳朵半宿，缝好三条围裙带。今天伞铺开门前就还进橘子罐里了。');
  fair('','2016-04-23 16:10','桌子撤了，三只罐分三家领走，大针依旧凭本子借。哪家收了哪只，等电台今晚报给你们。');

  const box=thread('sewbox','radio','耳朵认物 · 三只铁罐分了家','电波糖','2016-04-23 20:14',
    '桌上有三只盖子。领罐子的人伸手一摸，摸到一颗铜扣就敲一下。每敲完一轮，领走的人报个去处。怕吵醒孩子的，看我手抄的就行。',{
      tags:'铜扣 橘子罐 红伞铺 针线摊 移交 修伞 电台 听写 大针',
      links:[['sewfair','小修摊刚开那一日'],['sewshop','街上那把伞']]});
  box('修琴佬','2016-04-23 20:18','第一个敲这么响，耳机里像开了个修车摊。能不能叫后面两位手下留情。');
  box('','2016-04-23 20:21','是你自己敲的。节目重放，你再好好听听那声咳嗽。');
  box('伞骨头','2016-04-23 20:28','我爸一直问话筒收进去没有。回家他把盖子垫在胳膊肘下，吃一口饭敲一遍。');
  box('顶针婆婆','2016-04-23 20:39','本子跟公用筒一道。借东西的写个绰号就行，平日人家还拿这个本子垫饭碗，别往上写住址。');
  box('九号窗','2016-04-24 08:27','我留的针昨天刮开线头了？借它的那位来我这拿一截新的，颜色还一样。');
  box('伞骨头','2023-07-21 09:05','爸昨天念叨有人找那根大针。我把几张旧借条翻出来，报上那页夹得牢，抽不动。',[['winThread-6','隔壁要缝凳子的那位']]);

  const granny=thread('sewmother','home','顶针有两排小坑是我自己敲的','顶针婆婆','2009-03-12 14:52',
    '以前裁缝店门口有把小凳子。裁缝坐着歇脚，我蹲着学他拿针。头一样学会的就是把针屁股顶在铜箍上，我敲了两排浅坑，哪一排顺手用哪一排。',{
      skin:'lotus',tags:'顶针婆婆 缝纫 裁缝 铜顶针 旧凳'});
  granny('咸水阿芳','2009-03-12 15:19','我看见那两排了。您把顶针套我手上，往下一滑，直接套在面棍上。');
  granny('','2012-07-11 15:51','今天上电台教人缝扣子。我说针从背面上来，一屋子人都把布摁在桌上，等它自己上来。');
  granny('九号窗','2012-07-11 16:33','您没说另一只手做什么，我还给隔壁那位鼓了两下掌。');
  granny('','2014-09-21 14:37','借针头一天，给我还回来两根。晚上对账才晓得，人家看我眼睛眯得辛苦，另送一根穿好线的。',[['sewfair','借物摊头一天']]);
  granny('','2016-04-23 14:18','窄桌搬回家，头一次坐在家里吃饭还能把脚踩在横档上。以前做活踩这儿，老嫌它矮。');
  granny('伞骨头','2016-04-23 15:06','左边那条腿底下贴的票别揭，是我爸试了好几回才垫平的。');
  granny('','2023-07-21 14:26','线疙瘩拿来一袋布。最小的一块拿来给她扎个粽子，别看就这么点大，能装三粒绿豆，摇着响。',[['winThread-6','她还想给凳子穿件衣裳']]);

  const shop=thread('sewshop','home','伞铺门口请把耳朵收进去','伞骨头','2010-06-04 15:10',
    '门牌师傅爬梯子，我爸在下面收伞，哗啦一声，我正仰着脸看他俩。从耳朵里倒水的时候才想起来，伞是我递给我爸的。',{
      skin:'lemon',tags:'伞骨头 红伞铺 修伞 铁锚巷 伞骨',
      links:[['plumblue-2','梯子上那位也挨了浇']]});
  shop('咸水阿芳','2010-06-04 15:34','喊你妈拿块干布，我刚把围裙上擦过面粉的地方让出来给你爸擦了。');
  shop('','2011-08-16 16:03','大姨，我爸说今天又有人来换伞骨，手里报纸剪得只有碗口大。地址只剩「修」字，怎么找来的？',[['copies-4','原来是您剪的']]);
  shop('','2014-09-19 20:34','陪爸理抽屉。黄色皮尺两条，头对齐，尾巴差了我一截小手指。他把短的拿给我，说我手小。');
  shop('','2016-04-24 18:10','昨夜电台带回来的铁罐，搁进店里第二层搁板。比我额头高两指，盖子还盖那么紧。',[['sewbox','爸头一回在电台报店名']]);
  shop('','2021-05-12 19:51','轮到我给铺子开门了。他还是每天路过两趟，头一趟帮我把门开了，第二趟帮我关。');
  shop('酸梅姐','2023-07-19 17:24','匀我一小段不怕水的布，给凳子做底。咱们这棵树上下雨，老比巷子里多下半天。',[['stlSoup','换回来六只红凳']]);
  shop('','2023-07-20 17:33','阿姐，蓝的黄的各给你留一块。缝厚东西要用的那根针，我爸说得先在老本上对个记号。',[['winThread-6','我替线疙瘩问了一声']]);

  const bench=thread('sewbench','room','借根大针，给汤摊的两只矮凳缝坐垫','线疙瘩','2023-08-17 11:26',
    '上个月裁好两块底，光拿细线绷了一圈，坐久了就跑。听说九号窗有根针能吃下四层布。她说早就送给街坊了。今天大伙带了几张纸来，你帮我对一下，借到针就能缝。',{
      tags:'坐垫 座垫 坐店 针线包 针线抱 大针 借针 拼布坐垫 汤摊 线疙瘩 矮凳 凳垫 桂花树',
      links:[['winThread-6','最初找大针的留言'],['hutnine-4','十一年前那天的袖扣'],['stlSoup-3','树下的两只凳子']]});
  bench('九号窗','2023-08-17 11:41','小汪给我的签收联还带着一截线。包背那颗扣子，我当年对着晚报看，画得比真的还圆。',[['sewnews','两座小桥的画法'],['sewledger','当年签收的小纸条']]);
  bench('顶针婆婆','2023-08-17 12:02','把第一天那张单子翻出来。你要借的东西，原主人舍得给，搁到今天都好使。',[['sewfair','开张那天的手记']]);
  bench('伞骨头','2023-08-17 12:16','我爸把广播里报店名的那段留在旧手机里了。每次人家来找铺子，他都捧着电话放给我听。',[['sewbox','三只罐子分头走']]);
  bench('雨檐','2023-08-17 12:36','一只留给左撇子，一只留给右撇子。换手拿杯的时候，我挪个座。');
  bench('','2023-08-17 13:14','给你做成两块照镜子的。五排布，翻个面，哪一片在外头我都记着。');
  bench('酸梅姐','2023-08-17 15:48','给我缝两根带子，夜里收摊，把它们背靠背一捆，拎着就回来了。');

  // 织物图案只存 25 个色号和一套配色。每次回访都可重新画出两面。
  const palettes=[
    ['梅子红',['#fff0c8','#b73458','#145f6b','#f39c38'],['本白','梅红','松绿','橘黄']],
    ['蓝花碗',['#fff5dc','#235598','#4fa597','#e86a51'],['米白','钴蓝','湖绿','柿红']],
    ['桂花糖',['#fff1ce','#de761d','#41754d','#782f4b'],['奶白','桂黄','叶绿','桑葚']]
  ];
  const patterns=[
    ['桂花','0101011311033301131101012','雨檐','我换了个座位，花旁边那片小叶子也跟我换了边。今早还以为是树上掉下来的。'],
    ['撑把伞','0010001110111110020002200','伞骨头','小客人坐下去还惦记着伞柄。坐一会儿就站起来，看看自己把它压弯了没有。'],
    ['小鱼','0000201112133110111200002','酸梅姐','两条鱼对着游。我把汤搁在当中，回来只剩半杯，找谁算账？']
  ];
  const bags=['甲','乙','丙'],bagMarks=['平行双杠，朱红线头','交叉针脚，青草绿线头','平行双杠，青草绿线头'];
  const jars=[['修琴摊',1,'修琴佬说，拿回去收拆下的旧弹簧。'],['红伞铺',3,'掌柜对着话筒报了两遍店名，身后有个姑娘说，爸，伞别挡着人家。'],['照相摊',2,'丁师傅问空铁罐装得下几只胶卷筒。']];
  const designOK=d=>d&&Number.isInteger(d.p)&&!!palettes[d.p]&&typeof d.m==='string'&&/^[0-3]{25}$/.test(d.m);
  const fresh=()=>({p:0,m:patterns[0][1]});
  const copy=d=>({p:d.p,m:d.m});
  const same=(a,b)=>a.p===b.p&&a.m===b.m;
  const names=d=>patterns.find(row=>row[1]===d.m)||['自拼花样',d.m,'线疙瘩','你给我留了道从没走过的线。两块铺开的时候，我跑到马路对面去看了好久。'];
  const label=d=>palettes[d.p][0]+' · '+names(d)[0];
  function read(){
    const x=S.tasks.sew||{};
    const snap=(list,n)=>Array.isArray(list)?list.filter(designOK).slice(0,n).map(copy):[];
    const s={clip:x.clip===true,slip:x.slip===true,loan:x.loan===true,jar:x.jar===true,
      open:Number.isInteger(x.open)?x.open&7:0,heard:Number.isInteger(x.heard)?x.heard&7:0,
      pick:x.pick===true&&x.clip===true&&x.slip===true,
      note:typeof x.note==='string'?x.note.slice(0,120):'',source:typeof x.source==='string'?x.source:'',
      ink:[0,1,2,3].includes(x.ink)?x.ink:1,
      current:designOK(x.current)?copy(x.current):fresh(),history:snap(x.history,6),undo:snap(x.undo,25)};
    s.done=complete(s)&&s.history.length>0;
    if(s.done){s.day=Q.recordedDay(x.day);s.cushionDay=Q.recordedDay(x.cushionDay)}
    return s;
  }
  const complete=s=>s.pick&&s.loan&&s.jar;
  const art=(type,n,caption)=>'<canvas width="'+(type==='street'?196:76)+'" height="'+(type==='street'?103:56)+'" data-sew="'+type+'" data-sew-n="'+n+'" role="img" aria-label="'+esc(caption)+'"></canvas>';
  const street=(d,mode='saved')=>art('street',mode,'桂花树下两只红矮凳，坐垫左右相对。'+label(d));
  function tools(canvas){
    const g=canvas.getContext('2d');
    const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
    function oval(x,y,rx,ry,c){
      for(let i=-ry;i<=ry;i++){
        const w=Math.round(rx*Math.sqrt(1-i*i/(ry*ry)));
        rect(x-w,y+i,w*2+1,1,c);
      }
    }
    function line(x,y,u,v,c,w=1){
      const len=Math.max(Math.abs(u-x),Math.abs(v-y),1);
      for(let i=0;i<=len;i++)rect(Math.round(x+(u-x)*i/len),Math.round(y+(v-y)*i/len),w,w,c);
    }
    return {rect,oval,line};
  }
  function token(canvas,kind,n){
    const {rect:r,oval:o,line:l}=tools(canvas);
    const dark='#382940',cream='#ffebbd',gold='#ffbc57',red='#bd354e',green='#238466';
    const button=(x,y,radius,cross)=>{
      o(x+1,y+1,radius,radius,dark);o(x,y,radius,radius,'#b88158');o(x,y,radius-1,radius-1,'#fff8df');
      o(x,y,radius-3,radius-3,'#e2c59d');
      const m=Math.floor(radius*.37);
      for(const i of [-m,m])for(const j of [-m,m])o(x+i,y+j,1,1,dark);
      for(const i of [-m,m])l(x-m,y+i,x+m,cross?y-i:y+i,dark,radius>11?2:1);
    };
    r(0,0,76,56,'#efd8ab');
    for(let j=0;j<56;j+=7)r(0,j,76,1,'#e8c998');
    if(kind==='front'||kind==='bag'){
      r(10,11,56,39,dark);r(12,12,52,36,'#235578');r(12,12,52,19,'#5387a2');r(12,30,52,2,dark);
      for(let x=14;x<64;x+=5){r(x,14,3,1,cream);r(x,45,3,1,cream)}
      for(let y=18;y<=43;y+=5){r(14,y,1,3,cream);r(61,y,1,3,cream)}
      if(kind==='front'){
        for(let x=20;x<60;x+=9){l(x,25,x+3,22,cream);l(x+3,22,x+6,25,cream)}
        r(33,28,9,11,dark);r(34,28,7,9,'#9a573f');r(36,33,3,2,gold);
      }else{
        button(28,29,9,n===1);
        l(42,42,52,18,dark,2);l(42,42,52,18,'#ffffff');o(53,17,2,3,cream);r(53,16,1,2,dark);
        const c=n===0?'#fa574d':'#79ed94';
        l(52,17,47,9,c,2);l(47,9,53,6,c,2);l(53,6,62,8,c,2);l(62,8,65,16,c,2);
      }
    }else if(kind==='clip'){
      r(7,6,63,45,dark);r(6,5,63,44,'#faf0cc');
      for(let i=0;i<9;i++)r(11,11+i*4,52-i%3*3,1,'#927d6d');
      button(38,27,18,false);
    }else if(kind==='slip'){
      r(10,7,55,43,dark);r(9,6,55,43,'#fff1cb');
      for(let i=0;i<5;i++)r(14,13+i*7,45,1,'#c99378');
      if(n){
        for(let i=0;i<=48;i++){const x=12+i,y=27+Math.round(5*Math.sin(i*.19));r(x,y,1,3,green);r(x,y,1,1,'#619d48')}
        r(17,24,7,15,'#c99b5899');r(48,22,7,16,'#c99b5899');
      }else{r(16,18,27,3,dark);r(16,24,17,2,dark);r(43,30,13,13,red);r(44,31,11,11,cream);r(46,33,7,7,red)}
    }else{
      const lit=kind==='lid',ink=lit?'#6b4265':'#72647c';
      o(38,48,24,4,dark);r(14,16,49,29,dark);o(38,44,23,5,ink);r(15,16,47,28,ink);
      r(17,18,5,23,'#b5a0b4');r(23,21,1,18,cream);r(27,23,25,16,'#dfad68');r(28,24,23,14,cream);
      const total=jars[n][1];
      for(let j=0;j<3;j++)r(31,27+j*3,16-3*j,1,ink);
      o(38,15,24,7,dark);o(38,12,24,7,'#78544c');o(38,11,23,6,gold);o(38,11,20,5,'#da7350');
      if(lit)for(let k=0;k<total;k++){const x=38+10*k-5*(total-1);o(x,11,4,3,dark);o(x,10,3,2,gold);r(x-1,9,2,1,cream)}
      else r(16,9,45,4,'#704659');
    }
  }
  function drawStreet(canvas,d){
    const {rect:r,oval:o,line:l}=tools(canvas);
    const night='#31243d',lilac='#716479',red='#b63b42',coral='#ff7050',butter='#ffdc84';
    // 树枝、远巷、左侧修伞摊和卖汤的暖灯箱。
    r(0,0,196,103,'#506680');r(0,4,196,58,'#6c8395');
    for(let i=0;i<7;i++){
      const x=i*29,y=4+(i*23)%22;
      r(x,y,28,48,'#45506a');r(x-1,y-1,30,3,'#30374b');
      for(let t=0;t<6;t++)r(x+4+t%3*8,y+5+Math.floor(t/3)*10,5,7,(i+t)%4?'#26394f':'#edb861');
    }
    r(0,50,196,53,lilac);r(0,53,196,2,night);
    for(let j=0;j<5;j++){
      r(0,59+j*10,196,1,'#51405b');
      for(let x=-10+(j%2)*17;x<196;x+=34){r(x,60+j*10,1,10,'#4f435c');r(x+2,60+j*10,30,1,'#917e8b')}
    }
    r(9,14,35,40,night);r(11,19,31,30,'#9b6072');r(13,22,27,26,'#3d364e');r(25,10,2,41,night);
    for(let i=0;i<16;i++){
      r(25-i,14+Math.floor(i*.6),i*2+2,3,red);
      r(26,14+Math.floor(i*.6),Math.floor(i*.6)+1,2,'#ff8757');
    }
    r(126,0,70,56,night);r(130,14,63,26,'#feae60');r(131,18,61,21,'#ffd983');
    for(let i=0;i<4;i++)r(133+i*19,13,2,28,'#853f45');
    r(124,41,72,16,'#884345');r(122,38,74,4,night);r(125,38,71,1,'#ffd784');
    for(let i=0;i<6;i++){r(126+i*12,0,11,15,'#9b364a');r(126+i*12,13,11,2,'#f1ae60');r(125+i*12,15,12,1,night)}
    for(const x of [139,158,177]){
      o(x,33,6,5,'#6d4243');r(x-4,27,9,10,'#854754');r(x-5,26,11,2,night);r(x-3,30,6,5,butter);r(x-1,31,2,3,red);
    }
    r(180,6,9,15,night);r(181,7,7,13,'#702e3a');r(183,8,1,10,butter);r(185,9,1,6,butter);
    o(52,59,22,5,'#403451');
    l(46,12,49,52,night,10);l(46,14,48,51,'#744147',6);l(48,12,50,49,'#a25e4c',2);
    l(54,54,41,58,night,3);l(55,55,61,57,night,3);l(53,34,78,9,night,5);l(53,30,24,9,night,5);
    for(let i=0;i<34;i++){
      const x=(i*41)%123,y=(i*7)%22-4;
      o(x,y,13,8,'#203f42');o(x+1,y-3,11,6,i%2?'#296753':'#378066');
      for(let k=0;k<3;k++){r(x-6+4*k,y+2-k,3,1,'#74ac67');r(x-3+4*k,y-k,2,2,k%2?'#ffb145':'#ffdf78')}
    }
    for(let i=0;i<46;i++)r((i*37)%196,54+(i*13)%48,i%3+1,1,i%3?'#efa351':'#fff09e');
    const stool=(x,y,reverse)=>{
      o(x+19,y+29,24,5,'#493850');
      for(const [dx,h] of [[2,21],[29,21],[0,28],[31,28]]){
        r(x+dx,y+4,6,h,night);r(x+dx+1,y+6,4,h-3,red);r(x+dx+1,y+6,1,h-5,coral);
      }
      r(x,y+20,35,3,red);r(x,y+20,35,1,coral);
      r(x-2,y+3,41,9,night);r(x-1,y+4,39,7,red);r(x,y+5,37,2,coral);
      r(x-1,y-14,39,18,night);r(x-2,y-12,41,14,night);r(x,y-15,37,2,night);
      r(x,y-13,37,18,'#995650');r(x,y-14,37,17,'#ffdd93');
      for(let i=0;i<25;i++){
        const a=x+1+(reverse?4-i%5:i%5)*7,b=y-13+Math.floor(i/5)*3;
        r(a,b,7,3,palettes[d.p][1][+d.m[i]]);r(a,b,7,1,'#ffffff30');
        r(a+2,b+1,2,1,'#ffffff8a');r(a+6,b,1,3,'#29132c40');
      }
      for(let i=0;i<8;i++)r(x+2+4*i,y+3,2,1,'#fff2bd');
      r(x+34,y+3,2,8,butter);r(x+36,y+5,3,2,butter);
    };
    stool(104,63,true);stool(53,68,false);
    o(163,83,15,3,'#523854');r(155,65,12,19,night);r(156,66,10,17,'#ededbd');
    r(157,70,8,10,'#a12f4f');r(158,69,2,10,'#f26964');r(158,67,3,3,'#fff7c1');
    l(163,73,169,56,night);r(155,63,12,3,'#ffc272');r(156,63,7,1,'#fff8be');
  }
  const row=(...pieces)=>`<div class="sewWays">${pieces.join('')}</div>`;
  const linkBack=(t='还差哪一张？')=>a('sewbench',t);
  const boxTitle=(heading,time,content)=>`<section class="sewPaper"><div class="sewTitle"><b>${heading}</b><small>${time}</small></div>${content}</section>`;
  const status=s=>`<div class="sewMsg" role="status">${esc(s)}</div>`;
  const button=(key,title,val,chosen,cls='tool')=>b('sew'+key,title,val,cls,'aria-pressed="'+chosen+'"');
  const piece=(title,caption,form,content)=>`<div class="sewLine">${form}<div><b>${title}</b><div>${caption}</div>${content}</div></div>`;
  const post=(key,t,val,style='tool')=>b('sew'+key,t,val,style);
  const note=(s,id,base)=>status(s.source===id?s.note||base:base);
  function bagProof(s){
    if(S.guest)return '';
    const clues=[s.clip?'✓ 扣上两道平线':a('sewnews','取晚报扣子样'),s.slip?'✓ 针眼穿绿线':a('sewledger','翻签收联背面')];
    return row(...clues);
  }
  function sketch(s){
    const back=s.slip||S.guest;
    return boxTitle('领回记录　·　复写联','2012.07.12',piece(
      back?'袋内的大针留样':'早班 08:16　签收',
      back?'针眼那截是青草绿。揭掉的胶带上还粘着两根毛。':'纸底透出一条弯弯的绿印。原件背后夹着一小截线。',
      art('slip',+back,back?'两道胶带压着一截绿线':'盖好章的签收纸'),
      S.guest?'':row(s.slip?'✓ 线样已夹好':post('slip','翻过来，夹好线样','','primary'),s.slip&&!s.clip?a('sewnews','再拿那张纽扣画'):a('sewair','去电台翻包'),linkBack())));
  }
  function clipping(s){
    return boxTitle('晚报插图　·　四孔白扣','铅笔原稿',piece(
      '两座平桥','上边一杠，下边一杠。画旁边有一排擦掉的针脚。',
      art('clip',0,'一颗四孔白扣，针脚缝成两道平行的横线。'),
      S.guest?'':row(s.clip?'✓ 扣子样已夹好':post('clip','夹下这张扣子样','','primary'),s.clip&&!s.slip?a('sewledger','再翻签收联'):a('sewair','去电台翻包'),linkBack())));
  }
  function pouch(s){
    const cards=bags.map((v,i)=>{
      const open=S.guest||!!(s.open&(1<<i));
      return `<div class="sewCard">${art(open?'bag':'front',i,open?v+'包背面，'+bagMarks[i]:v+'包正面，蓝斜纹')}
        <b>${v}包</b><div>${open?bagMarks[i]:'蓝斜纹，棕扣带'}</div>
        ${S.guest?'':row(button('turn',open?'看正面':'翻到背面',i,open),open&&!s.pick?post('bag','对这只',i):s.pick&&i===2?'✓ 已认出':'')}</div>`;
    }).join('');
    return boxTitle('电台留样　·　哪只归九号窗？','三只蓝布包',
      bagProof(s)+`<div class="sewStrip">${cards}</div>`+(S.guest?'':
        note(s,'sewair',s.pick?'丙包跟签收联对上了。':'先看包背，扣子的针脚和针眼里的线都要对。')+
        row(s.pick&&!s.loan?a('sewfair','后来她留下了什么？'):'',linkBack(complete(s)?'去缝坐垫':'回借针桌'))));
  }
  function counter(s){
    return boxTitle('小修摊　·　九月二十收件','2014 年',
      `<div class="sewStub"><div>伞骨头　｜　黄皮尺一卷</div><div>九号窗　｜　绿耳朵一枚 · 从针线包抽出</div>
      <div>手写　｜　包带回，针放进橘子罐。</div><b>公用筒记号　盖上三粒铜扣</b></div>`+
      (S.guest?'':note(s,'sewfair',s.loan?'记下了。沿着三颗铜扣找去。':'请把九号窗留下的那件夹进借物簿。')+
      row(...(s.loan?['✓ 穿绿线的大针',!s.jar?a('sewbox','哪家领了橘子罐？'):'']:
        ['整只蓝布包','穿绿线的大针','一卷黄皮尺'].map((v,i)=>post('loan',v,i))),linkBack(complete(s)?'去缝坐垫':'回借针桌'))));
  }
  function lids(s){
    const cards=jars.map(([place,count,line],i)=>{
      const heard=S.guest||!!(s.heard&(1<<i));
      return `<div class="sewCard">${art(heard?'lid':'tin',i,heard?place+'领的盖子有'+count+'颗铜扣':'铁罐盖，铜扣背在后头')}
       <b>${heard?place:'第'+(i+1)+'段'}</b>${heard?`<div class="sewKnock">${'当 '.repeat(count)}　${count} 下</div><div>${line}</div>`:''}
       ${S.guest?'':row(button('tap',heard?'重看手抄':'翻开手抄',i,heard),heard&&!s.jar?post('jar','去这家借',i):s.jar&&i===1?'✓ 借处对上':'')}</div>`;
    }).join('');
    return boxTitle('电台手抄　·　数一数敲了几下','2016 年',
      `<div class="sewStrip">${cards}</div>`+(S.guest?'':note(s,'sewbox',s.jar?'伞铺接了公用筒，借针还得补齐前两份记录。':'对着收件底联，找出公用筒后来去了哪儿。')+
        row(!s.loan?a('sewfair','翻开张那天的底联'):s.jar&&!s.pick?a('sewair','去认蓝布包'):'',linkBack(complete(s)?'去缝坐垫':'回借针桌'))));
  }
  function lead(s){
    const step=(flag,title,k,txt)=>`<div class="sewStep"><span>${flag?'✓':'□'}　${title}</span>${a(k,txt)}</div>`;
    return boxTitle('桂花树下　·　借针桌','2023.08.17',
      step(s.pick,'一　找领回的蓝布包','sewair','翻电台的三只包')+
      (!s.pick?bagProof(s):'')+
      step(s.loan,'二　看哪件东西留给街坊','sewfair','查小修摊收件单')+
      step(s.jar,'三　认领罐子的店','sewbox','看耳朵认物手抄')+
      status('借条齐了就能动手。酸梅姐想要一对能认出左右的坐垫。'));
  }
  function stitchCell(d,i){
    const c=+d.m[i],at=here().sewAt;
    const active=Number.isInteger(at)&&at>=0&&at<25?at:0;
    return `<button type="button" class="sewCell sewC${c}" data-act="sewcell" data-val="${i}" tabindex="${i===active?0:-1}" aria-label="第 ${Math.floor(i/5)+1} 排第 ${i%5+1} 格，${palettes[d.p][2][c]}"></button>`;
  }
  function workshop(s){
    const d=s.current,saved=s.history[0],unchanged=saved&&same(saved,d);
    const swatches=palettes[d.p][2].map((t,i)=>button('ink',t,i,s.ink===i,'sewSwatch sewC'+i));
    const colourStyle=palettes[d.p][1].map((c,i)=>'--sew'+i+':'+c).join(';');
    const archive=s.history.map((v,i)=>button('restore',(i?'第 '+(i+1)+' 张':'正在用')+' · '+label(v),i,same(v,d))).join('');
    return `<section class="sewPaper sewWork" style="${colourStyle}">
      <div class="sewTitle"><b>伞铺出借　·　绿耳朵一枚</b><small>坐垫铺样</small></div>
      <div class="sewHalf"><div class="sewView">${street(d,'draft')}
        <div class="sewName">${esc(label(d))}　·　${unchanged?'已铺好':'试样'}</div>
        <div>左边照样缝，右边反着缝。点格子换布，先在树下比一比。</div></div>
      <div class="sewMat" role="group" aria-label="五排拼布，方向键挪格，空格铺布">${Array.from({length:25},(_,i)=>stitchCell(d,i)).join('')}</div></div>
      <div class="sewControls">
        ${row('布头',...swatches)}
        ${row('整套',...palettes.map(([name],i)=>button('hue',name,i,d.p===i)))}
        ${row('底样',...patterns.map(([name,m],i)=>button('motif',name,i,d.m===m)))}
        <small>方向键挪格，空格铺一块。换底样会重铺，拆一针可以退回。</small>
      </div>
      ${note(s,'sewbench','正拿着'+palettes[d.p][2][s.ink]+'布。'+(saved?'改样期间，树下照旧。':'点「缝好」再把针还给伞铺。'))}
      ${row(s.undo.length?post('undo','拆一针'):'',unchanged?'':post('finish',saved?'换上这一对':'缝好，铺上两只凳子','','primary'),saved?a('winThread-6','到树下看留言'):'')}
      ${saved?'<div class="sewShelf"><b>线疙瘩的样本夹</b>　留最近六张。翻一张出来，还能接着改。'+row(archive)+'</div>':''}
    </section>`;
  }
  function echo(s,id){
    if(!s.done)return '';
    const d=s.history[0],[,,who,words]=names(d);
    if(id==='hutnine-4'||id==='sewshop-7'){
      const answer=id==='hutnine-4'?'九号窗　「那根针还在用？你替我看一眼，线短了来换。」':'伞骨头　「收到了。大针放回橘子罐，绿线又接了一截。」';
      return `<div class="sewReceipt"><b>${Q.postDate(s.day)}　还针回条</b><div>${answer}</div>${a('winThread-6','针缝出来的那一对')}</div>`;
    }
    const [author,line]=id==='winThread-6'?['线疙瘩','借到了。两块都试坐过了，坐左边的那位起身，顺手把右边也拍平了。']:[who,words];
    return boxTitle('树底下的回帖　·　'+label(d),Q.postDate(s.cushionDay),
      `<div class="sewEcho">${street(d)}<div><b>${author}</b><div>${line}</div></div></div>`+
      row(id==='winThread-6'?a('stlSoup-3','看谁先坐下了'):a('winThread-6','看线疙瘩的回话'),a('sewshop-7','还针回条'),S.guest?'':a('sewbench','再配一对')));
  }

  function choose(s,key,n){
    switch(key){
      case 'sewclip':s.clip=true;return '报样夹好了，包背的两道横线不会交叉。';
      case 'sewslip':s.slip=true;return '翻到了。大针里留了一截绿线。';
      case 'sewturn':s.open^=1<<n;return s.open&(1<<n)?bags[n]+'包，'+bagMarks[n]+'。':'回到正面。';
      case 'sewbag':
        if(!s.clip||!s.slip)return '还没法签字。先去'+(!s.clip?'晚报夹下扣子画。':'广播室翻签收联。');
        if(!(s.open&(1<<n)))return '先把这只包翻过来。';
        if(n===0)return '扣子一样，可这只留下的是红线。翻翻另外两只。';
        if(n===1)return '线头颜色对了。扣子上交叉的针脚，像不像报上画的两座平桥？';
        s.pick=true;return '两条平线、绿线头，丙包对上了。';
      case 'sewloan':
        if(n===0)return '包拿回家了。底联上写的是从里面抽出来的一件东西。';
        if(n===2)return '皮尺是伞铺寄放的。找找九号窗亲手留的那件。';
        s.loan=true;return '绿耳朵进了橘子罐。记下盖上的三粒铜扣。';
      case 'sewtap':s.heard|=1<<n;return jars[n][0]+'。敲了'+jars[n][1]+'下。';
      case 'sewjar':
        if(!s.loan)return '手抄留着。得先查收件单上的公用筒记号。';
        if(!(s.heard&(1<<n)))return '先翻开这一段。';
        if(n!==1)return jars[n][0]+'的盖子只有'+jars[n][1]+'颗铜扣。公用筒盖上钉了三颗，再翻一段。';
        s.jar=true;return '红伞铺留着这本借针簿。'+(s.pick?'可以去铺样了。':'再去对一下当年领回的蓝布包。');
    }
    return '';
  }
  function change(s,key,n){
    const d=copy(s.current);
    switch(key){
      case 'sewink':s.ink=n;return '拿起'+palettes[d.p][2][n]+'，点拼布板上的任意一格。';
      case 'sewcell':d.m=d.m.slice(0,n)+s.ink+d.m.slice(n+1);break;
      case 'sewmotif':d.m=patterns[n][1];break;
      case 'sewhue':d.p=n;break;
      case 'sewrestore':
        if(!s.history[n])return '';
        Object.assign(d,s.history[n]);break;
      case 'sewundo':
        if(s.undo.length)s.current=s.undo.shift();
        return '拆了一针，回到'+label(s.current)+'。';
      default:return '';
    }
    if(same(s.current,d))return '这一块已经是这个花色了。';
    s.undo=[copy(s.current),...s.undo].slice(0,25);
    s.current=d;
    if(key==='sewcell')return '第 '+(Math.floor(n/5)+1)+' 排第 '+(n%5+1)+' 格缝上了'+palettes[d.p][2][s.ink]+'布。';
    return (key==='sewrestore'?'取出旧样　':'试样　')+label(d)+'。';
  }
  function move(e){
    const t=e.target;
    if(t.dataset.act!=='sewcell'||e.altKey||e.ctrlKey||e.metaKey)return;
    const n=+t.dataset.val,x=n%5,y=Math.floor(n/5);
    const next={ArrowUp:n-(y?5:0),ArrowDown:n+(y<4?5:0),ArrowLeft:n-(x?1:0),ArrowRight:n+(x<4?1:0),Home:y*5,End:y*5+4}[e.key];
    if(!Number.isInteger(next))return;
    e.preventDefault();
    const target=t.parentElement.children[next];
    if(target){
      t.tabIndex=-1;target.tabIndex=0;here().sewAt=next;target.focus();
    }
  }
  const routes={
    sewnews:{sewclip:1},sewledger:{sewslip:1},sewair:{sewturn:3,sewbag:3},
    sewfair:{sewloan:3},sewbox:{sewtap:3,sewjar:3},
    sewbench:{sewcell:25,sewink:4,sewhue:3,sewmotif:3,sewundo:1,sewrestore:6,sewfinish:1}
  };
  Q.modules.push({
    block(r){
      if(r.id==='sewnews')return clipping(read());
      if(r.id==='sewledger')return sketch(read());
      if(r.id==='sewair')return pouch(read());
      if(r.id==='sewfair')return counter(read());
      if(r.id==='sewbox')return lids(read());
      if(r.id==='sewbench'){
        const s=read();
        if(S.guest)return s.done?echo(s,r.id):'<div class="sewReceipt">借条还压在资料室的玻璃板下。花样画好才会挂出来。</div>';
        return complete(s)?workshop(s):lead(s);
      }
      if(['winThread-6','stlSoup-3','hutplum-6','hutnine-4','sewshop-7'].includes(r.id))return echo(read(),r.id);
    },
    hydrate(el){
      el.querySelector('.sewMat')?.addEventListener('keydown',move);
      for(const c of el.querySelectorAll('canvas[data-sew]')){
        const kind=c.dataset.sew,n=c.dataset.sewN;
        if(kind==='street'){
          const s=read();
          drawStreet(c,n==='draft'?s.current:s.history[0]||fresh());
        }else token(c,kind,+n);
      }
    },
    action(key,val,btn){
      if(!key.startsWith('sew'))return false;
      const id=here().id,n=Number(val),limit=routes[id]?.[key];
      if(S.guest||!limit||!Number.isInteger(n)||n<0||n>=limit)return true;
      const s=read(),editing=id==='sewbench';
      if(editing&&!complete(s))return true;
      if(key==='sewfinish'){
        if(s.history.length&&same(s.history[0],s.current))return true;
        s.history=[copy(s.current),...s.history.filter(d=>!same(d,s.current))].slice(0,6);
        s.day??=Q.playerDay();s.cushionDay=Q.playerDay();
        s.done=true;s.note='';s.undo=[];
        S.tasks.sew=s;persist();go('winThread-6');
        notify('坐垫铺好了，伞铺也回了张还针条。');return true;
      }
      if(key==='sewcell')here().sewAt=n;
      s.note=(editing?change:choose)(s,key,n);s.source=id;
      const focused=btn===document.activeElement;
      S.tasks.sew=s;refresh();
      if(!editing&&s.note)notify(s.note);
      if(focused){
        const old=paper.querySelector('[data-act="'+key+'"][data-val="'+val+'"]');
        const fallback=paper.querySelector('.sewPaper .sewMsg,.sewPaper .sewWays button');
        if(old)old.focus({preventScroll:true});
        else if(fallback){fallback.tabIndex=-1;fallback.focus({preventScroll:true});fallback.scrollIntoView({block:'nearest'})}
      }
      return true;
    }
  });

})();
