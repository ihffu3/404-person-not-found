// 海盐汽水的第三条鱼。三份附件都留在图床里，小屋只换回读者挑出的那一份。
(() => {
  'use strict';
  const C='白菜帮',T='三号机',P='纸飞机';
  const connect=(from,to,caption)=>(Q.more[from]??=[]).push([to,caption]);
  const shelf=[];
  function thread(id,title,name,at,text,opts,site='pic'){
    Q.page(id,site,title,name,at,text,opts);
    if(site==='pic')shelf.push(id);
    return (author,date,reply,links=[])=>Q.reply(id,author,date,reply,{links})
  }
  connect('cabbage-7','finDesk','海盐汽水 · 去三号机那里翻翻原图');
  connect('help','finPeek','另一种存错法 · 小窗看图');
  connect('pic','finBox','小图寄存袋 · 同名的三个夏天');
  connect('hut3-6','finTurn','用那枚空格键翻过的水族箱');

  const pocket=thread('finPocket','新做的缸，最小的先不放进来',C,'2007-07-13 20:51',
    '两条红的，一条蓝的。蓝的往哪儿搁都像是后来贴上去的。晚饭前试着把它藏到草里，让它自己找个时候出来，顺眼多了。先传张草稿，借机房的屏幕看一眼。',{
      tags:'海盐汽水 水族箱 小屋横幅 鱼缸 草图 试色',
      detail:'小图栏第七格。红鱼是照着早餐摊塑料帘画的，蓝鱼是妹妹拿水彩笔点的。这里截的是试色那趟，背景还没裁成横条。'
    });
  pocket(P,'2007-07-13 21:06','我妈也买过那种塑料帘。下雨天一掀，两条红鱼贴脸上。');
  pocket(T,'2007-07-14 12:18','第三台看着全是绿的。把显示器拍了一下，好了半秒，蓝的还真有一条。');
  pocket(C,'2007-07-14 19:17','你别拍啦。蓝的腰上有颗白扣子，看颜色拿不准就数扣子。');
  pocket(P,'2007-07-15 00:07','白扣子给气泡盖住了。刚等它露出来，我哥拔了电话线。');
  pocket(C,'2007-07-15 19:43','我叫我妹拿湿手指点着屏幕等，等它游到手底下就喊。现在玻璃上全是指印。');
  pocket(T,'2007-07-16 12:26','给你把这趟留在公用机里了。名字太长，后半截只看得见三个点。');

  const peek=thread('finPeek','小窗看图 1.4 怎么把鱼吃了',T,'2008-04-23 12:12',
    '拿它排值日表上的小照片，顺手把白菜的缸存到桌面。一共看见两条鱼。再存一次还是两条。原附件拖回小窗里，连按几下空格，第三条倒游出来了。',{
      tags:'小窗看图 小窗看途 小窗看囹 另存预览 丢帧 少一条鱼 静图 旧软件 旧看图软件',
      detail:'存图那一排，左边的格子窗叫做「存预览」，只送出眼前一格。右边画着一串小窗，鼠标停久一点才肯写「留整卷」。'
    });
  peek(C,'2008-04-23 19:40','两条就两条，替我瞧瞧右上角那串泡还在不在？我一粒一粒拿橡皮擦出来的。');
  peek(T,'2008-04-24 12:16','在。大泡边上蹭掉一点蓝漆的地方也在。');
  peek(P,'2008-04-24 22:11','你存预览了吧。昨天我把一盏会转的灯笼存回家，照了一晚上墙。');
  peek(T,'2008-04-25 12:14','……俩按钮上都是窗户，谁知道右边还有个把手！');
  peek(C,'2008-04-25 19:57','我试了，趁蓝的出来再按左边，这回三条鱼都罚站。');
  peek(T,'2008-04-26 12:22','在传图须知上补了一句。公用机的鼠标垫下面还压着一份，换座的帮忙传传。',[['finPocket','旧缸试色']]);

  const stamp=thread('finStamp','方脑袋请自取，夹子别还我',P,'2009-08-12 22:37',
    '给白菜裁了个头像，正正方方的。她把鱼打回来，说缺个尾巴算什么全身照。我又挪了一下，这回只缺一点嘴。',{
      tags:'头像 黄夹子鱼 夹子尾 头像框 海盐汽水 黄夹仔鱼',
      detail:'原来那只红尾巴换掉了。她妹妹拿我夹薯片袋的黄夹子，蘸了点颜料在作业纸上按了一下。下面垫了六张纸，六张都不敢交。'
    });
  stamp(C,'2009-08-12 22:42','我就猜是你，桌上留了一袋敞着口的薯片。');
  stamp(P,'2009-08-12 22:46','压住鱼嘴的那条白线是裁切框，拖过去一点还有救。');
  stamp(T,'2009-08-13 12:19','能把没裁的那张发来吗？我拿把尺子比，尾巴跟昨天那条的颜色不一样。');
  stamp(C,'2009-08-13 20:03','叫黄夹子鱼了。你那条红尾巴是前年试色的，连腰上的扣子都少一颗。',[['finPocket','试色用的小蓝鱼']]);
  stamp(P,'2009-08-13 23:27','签名档塞不下了。方图给你们放这儿，我先把自己的飞机换回来。');
  stamp(C,'2009-08-14 21:53','带嘴的我存着啦。妹妹还想给它配个吹泡泡的圈，被我劝住了。');

  const box=thread('finBox','三份海盐汽水，拆包还跟没拆一样',T,'2010-06-27 12:15',
    '机房清盘。把三个座位的「海盐汽水」都留下来了，挨个装进小港寄存袋。缩成小图一模一样。传到一半管理员拔了灯，我摸黑写的甲乙丙。',{
      tags:'小图寄存袋 压缩包 海盐汽水 同名附件 机房 旧看图软件',
      detail:'甲在第三台，乙在讲台，丙在最靠窗的那排。解开后查过，每个袋里都只有一个文件。小窗看图默认停在头一格。'
    });
  box(C,'2010-06-27 19:17','一份给同学拿来做空间顶图，一份打印值日表，第三份我也记不起来还欠谁了。');
  box(P,'2010-06-27 22:39','讲台那张有墨点。上回教室门口贴了一整学期，六月的值日生还有我。');
  box(T,'2010-06-28 12:23','墨点怪鼓，不赖你。我从纸上抠了老半天，原图上根本没那块黑。');
  box(C,'2010-06-28 19:33','别拿一样的当重份删了啊，蓝的小时候尾巴红，你容易认错。',[['finStamp','长大后的方头像']]);
  box(P,'2010-06-29 00:15','给袋口画个尾巴不就行了。我明天去借支黄荧光笔。');
  box(T,'2010-06-29 12:24','晚了一步，三袋全订一块儿了。下回请你来拆。',[['finPeek','小窗两种存法']]);

  const print=thread('finPrint','柜台下那张六连印，小心揭',P,'2018-07-26 23:16',
    '复印店把玻璃台面抬起来了。底下除了价目表，还有一条宝贝，白菜当年拿去问能不能印成贴纸的六格鱼。老胶带把中间两格粘一块了。',{
      tags:'六连印 六格鱼 鱼贴纸 复印店 旧图 纸样',
      detail:'纸上有两条浅压痕。放平能看见一头是大红鱼，一头是小红鱼，最中间那条蓝的，白扣子排成一横。'
    });
  print(C,'2018-07-27 19:32','我都忘了还欠两毛钱没给。那天口袋一掏，摸到一颗塑料珠子。');
  print(T,'2018-07-28 12:28','这纸条还能翻吗？第一格看着跟讲台上的值日表一样。',[['finBox','三个座位留下的图']]);
  print(P,'2018-07-28 22:41','我用学生证把两层慢慢铲开了。边上那团白的是纸毛，中间并排两颗才是扣子。');
  print(C,'2018-07-29 20:06','当时就要了中间那格做贴纸。尾巴全露出来，气泡又没挡着扣子，贴铅笔盒上正好。');
  print(T,'2018-07-30 12:18','我小时候还以为六条蓝鱼轮班出来。心疼最后一条，刚来就要下班。');
  print(P,'2018-07-31 23:59','柜台让我留着，我把小票也夹进去了。价目表上「彩印」那格是后来拿笔补的。');

  const pin=thread('finPin','两个扣子怎么缝上去的',C,'2019-08-17 20:12',
    '妹妹给我寄了一只旧笔袋。翻过来，鱼还在，腰上两颗衬衫扣一颗发黄一颗发亮。她说图里那条是照这条做的。我俩打了一晚上电话，谁也记不起来哪条在先。',{
      tags:'黄夹子鱼 两颗白扣 蓝鱼 笔袋 贴纸',
      detail:'剪个小窗，压一压画出来的鱼跟布头上的鱼。那年我刚学缝扣子，针脚全藏在里衬，手伸进去取笔常被线头勾住。',
      links:[['finPrint','翻出来的六连印'],['finStamp','纸飞机裁的方图']]
    },'home');
  pin(P,'2019-08-18 00:13','发黄的是我校服领子上那颗吧？唱合唱的时候开了个口，老师让我站最后面。');
  pin(C,'2019-08-18 20:04','校服扣子四个眼，这颗两个。别讹我。');
  pin(T,'2019-08-19 12:21','图上这俩扣眼我盯了很久，放大一看，每颗也就几个点。');
  pin(P,'2019-08-19 22:57','找到校服了，领口上别了支回形针。你家妹妹还记不记得那只夹子？');
  pin(C,'2019-08-20 19:52','她记得是烤肉味的薯片。什么都记得，除了把袋子夹回去。');
  pin(T,'2019-08-21 12:13','我再找找那几个附件。上次拼音打成海燕汽水，翻出来一堆运动会的照片。');

  const turn=thread('finTurn','空格掉了，拿根筷子试播',T,'2020-07-19 12:06',
    '给旧机器搬家，地上落了一排键帽。索性拿根没掰开的筷子按空格底下的小圆点。我按六下，鱼从草里钻出来，游过了窗框。换讲台那份，筷子按劈了也只有两条红的。',{
      tags:'空格键 筷子 小窗看图 翻格 逐帧 蓝鱼',
      detail:'我把小窗的翻格键临时挪到这张图下头。游动时试着盯那串大泡泡。两扣和黄尾能一块儿看明白的那格，我欠白菜一张。',
      links:[['finBox','翻当年装的三袋'],['finPin','核对笔袋上的鱼']]
    });
  turn(C,'2020-07-19 19:37','以前问你要张全家福，你发来六张照片。桌子、板凳、风扇一应俱全，没一个人。');
  turn(T,'2020-07-20 12:17','你在机房里喊给鱼拍个全家福，最后四个字让下课铃盖了。');
  turn(P,'2020-07-20 23:41','我找到了机房照片，桌上有半张脸。音箱上那张亮片里照出来的。');
  turn(C,'2020-07-21 19:58','就要三条都上镜的，腰上两颗白扣别让泡泡挡着，黄尾也别裁了。');
  turn(T,'2020-07-22 12:25','给我点日子，原来放照片的地址变成登记表了。我在小港另搭个窗。');
  turn(P,'2020-07-23 21:38','筷子给我留着，我那把伞松了根骨头。');

  const desk=thread('finDesk','海盐汽水少了条鱼？借你一扇小窗',T,'2021-08-15 12:08',
    '三只旧袋都能开了。替白菜挑张全家福做封面吧。两颗白扣、黄夹子尾巴都要露全。小屋里的那一份还得会游，别像我当年，揣着一张预览就走。',{
      tags:'海盐汽水 海燕汽水 海盐气水 黄夹子鱼 黄夹仔鱼 小窗看图 小窗看途 小窗看囹 鱼少一条 气泡 蓝鱼 丢帧 动图 逐格 失鱼 旧软件 找鱼 头像少了一条鱼',
      detail:'借用的是小窗看图 1.4 的老样子。挑一袋，打开逐格，按图找一张中意的封面。下面两只存图钮都能用，带窗把的才把整卷装回小屋。',
      links:[['finPrint','当年挑的贴纸'],['finTurn','去试播页按空格翻图'],['finPeek','小窗看图的两个存图钮']]
    });
  desk(P,'2021-08-15 22:15','啊，连标题栏那只歪窗框都照搬了。我当年拿尺子贴着量过，右边低一个点。');
  desk(C,'2021-08-16 19:22','不许给它补齐。妹妹每回开小窗，都伸手扶一下显示器。');
  desk(T,'2021-08-17 12:13','讲台上那份我也放进来了。有人管我要过单张，打印值日表少费点蓝墨水。');
  desk(P,'2021-08-17 23:42','别把小时候的红尾巴挑走了。现在有一只黄夹子，方头像里能看出岔。',[['finStamp','黄夹子那一边']]);
  desk(C,'2021-08-18 19:04','要是按错就再挑。整袋都在，谁手快也抹不掉。');
  desk(T,'2021-08-19 12:21','新做的窗不收筷子。放心摁，空格底下我加了根弹簧。',[['cabbage','去白菜帮的小屋看缸']]);
  // 从早年的附件回来时，保留原帖的时间，补链由站栏单列。
  for(const id of ['finBox','finPeek','finPocket','finStamp','finPrint','finTurn','finPin'])
    connect(id,'finDesk','三号机后来搭的小窗 · 找回第三条鱼');

  const ink='#202544',W=216,H=108;
  const bags=['甲','乙','丙'];
  const stage=[[0,0],[25,63],[56,57],[88,50],[127,56],[187,61]];
  const state=()=>S.guest?{}:S.tasks.fin||{};
  const index=(n,len=6)=>Number.isInteger(n)&&n>=0&&n<len?n:0;
  // 甲是试色，乙来自讲台的预览，丙才是后来给小屋画的鱼。
  function describe(bag,i){
    if(!i||bag===1)return '水里两条红鱼，左边只有草和一串气泡。';
    const tail=bag===0?'红尾巴，一颗扣子':'黄夹子尾，两颗白扣';
    if(i===1)return '蓝鱼从水草里探出头，尾巴还藏着。';
    if(i===2)return '蓝鱼的'+(bag===0?'红':'黄')+'尾巴露了出来，一颗白扣藏在泡泡后。';
    if(i===3)return '三条鱼都在。蓝鱼'+tail+'，从头到尾看得清。';
    if(i===4)return '一枝粉珊瑚挡住了蓝鱼的腰。';
    return '蓝鱼已经游出半张脸，'+(bag===0?'红':'黄')+'尾巴还在缸里。'
  }
  // 夹子、背鳍、扣子都用同一套坐标，布贴和纸样也照这套打版。
  function blue(g,x,y,draft=false,scale=1,reverse=false,bend=0){
    const {ctx,box,pt,poly,dot,line}=g;
    ctx.save();ctx.translate(Math.round(x)+(reverse?36*scale:0),Math.round(y));ctx.scale(reverse?-scale:scale,scale);
    const hi=draft?'#ffa68a':'#fff38a',gold=draft?'#f75b67':'#ffc537',shade=draft?'#b53760':'#ec762f';
    poly(ink,[12,10,1,1+bend,0,3+bend,3,11,0,19+bend,3,20+bend,12,15]);
    poly(gold,[11,11,2,4+bend,5,11,2,18+bend,10,14]);
    line(3,5+bend,8,10,hi);line(3,17+bend,8,13,shade);
    box(6,11,5,2,shade);pt(5,10,hi);
    poly(ink,[12,7,17,0,22,1,26,6]);poly('#4bdcd8',[15,6,18,1,21,2,23,5]);
    line(19,2,17,5,'#b6fff1');
    poly(ink,[8,9,12,6,18,4,26,4,31,6,35,10,35,14,30,18,26,19,16,19,11,16,8,15]);
    poly('#306cce',[9,10,13,7,18,5,26,5,30,7,34,10,34,14,29,17,25,18,16,18,12,15,9,14]);
    poly('#54c7ef',[10,10,14,7,19,5,26,5,30,7,33,10,27,9,22,8,14,9]);
    line(19,5,25,5,'#bdffe9');box(26,6,3,1,'#efffdf');
    poly('#99f4ee',[11,14,20,15,26,14,33,14,30,16,25,18,16,18]);
    box(17,16,12,1,'#f4ffde');box(21,17,5,1,'#ffdfb4');
    poly(ink,[17,15,24,15,21,20,16,21]);poly('#4ac8ce',[18,15,23,15,20,19,18,20]);
    for(const cx of draft?[16]:[14,21]){
      dot(cx,11,3,3,'#244592');dot(cx,11,2,2,'#fffadd');box(cx-1,9,3,2,'#ffffff');
      pt(cx-1,11,'#9498c7');pt(cx+1,11,'#9498c7')
    }
    box(28,9,3,4,ink);pt(28,9,'#fff');pt(30,11,'#525197');
    box(26,13,3,1,'#ff8e9d');box(32,13,3,1,ink);pt(31,12,ink);
    ctx.restore()
  }
  function bubble(g,x,y,r){
    const {dot,box,pt}=g;
    dot(x,y,r,r,'#bcfffead');if(r>2)dot(x,y,r-1,r-1,'#27b4d199');
    box(x-Math.floor(r/2),y-r+1,Math.max(1,Math.floor(r*.78)),1,'#fffde0');
    pt(x-r+1,y,'#daffff');pt(x+1,y+r-1,'#abffff')
  }
  function weed(g,x,y,len,bow,palette){
    const {line,box}=g,[edge,leaf,glint]=palette;
    for(let k=0;k<len;k++){
      const xx=Math.round(x+bow*k/len+Math.sin(.19*k)*2);
      line(xx-1,y-k,xx+1,y-k,edge);box(xx,y-k,1,1,glint);
      if(k%5===0){
        const d=k%10?1:-1,tip=xx+5*d;
        line(xx,y-k,tip,y-k-6,edge,3);line(xx,y-k-1,tip,y-k-6,leaf,2);
        line(tip,y-k-7,tip+d,y-k-8,glint)
      }
    }
  }
  function tank(g,bag=2,i=3){
    const {ctx,grad,pt,line,box,star,poly,dot}=g;
    grad(0,H,'#a4ffea','#49d9d8','#208dc1','#325da6','#203760');
    for(const x of [12,37,42,51,96,110,161,185,221,251]){
      const w=5+x%19;
      poly('#ddfff429',[x,0,x+w,0,x-58,H,x-w-49,H])
    }
    for(let k=1;k<=91;k++){
      box(k*31%W,k*k%9,(k*17)%14+1,1,'#eefff2a8');
      const x=(k*119+17)%W,y=8+(k*47)%84;
      pt(x,y,'#d1fff4bf');if(k%8===2)bubble(g,x,y,2+k%3)
    }
    for(const x of [12,28,51,85,91,119,183,196,213])
      weed(g,x,99,19+x%28,x%27-13,['#2465a2','#2277ad','#3fa5c0']);
    for(let k=0;k<76;k++){
      const x=k*109%W,y=98+Math.floor(3*Math.sin(.11*x))+k%5;
      dot(x,y,8,6,'#17386a');dot(x,y,7,5,k%3?'#41609d':'#295382');
      box(x-3,y-4,5,1,k%5?'#6292bf':'#8397d1')
    }
    ctx.drawImage(jewel('fish'),129,7,54,54);
    ctx.drawImage(jewel('fish'),176,27,35,35);
    if(i&&bag!==1)blue(g,...stage[i],bag===0,1,false,[0,-1,1,0,1,-1][i]);
    for(const p of [[17,49,4],[20,39,2],[18,32,3],[80,68,8],[81,53,5],[78,43,3],[82,34,2],[86,27,4],[195,27,3],[190,21,2],[192,14,5]])bubble(g,...p);
    for(const [x,y] of [[34,24],[112,33],[57,49],[98,79],[169,72],[205,32]])star(x,y,'#fff7c9',2);
    // 贝壳、夹缝里的海星与两丛水草。
    dot(112,96,11,2,'#143962');
    poly('#904f76',[103,89,105,85,112,83,119,85,121,89,115,96,109,96]);
    for(let n=-2;n<=2;n++){
      const x=111+3*n,y=84+Math.abs(n);
      line(111+n,94,x,y,'#f29987',3);line(111+n,94,x,y,'#ffe6ad');box(x,y,3,1,'#fffcc4')
    }
    box(111,95,5,1,'#ffb97c');
    for(const [x,h,bow] of [[0,40,9],[11,55,-6],[13,42,15],[22,39,13],[33,27,5],[43,20,7],[203,23,-6],[212,40,8]]){
      weed(g,x,104,h,bow,['#133765','#149992','#89f3b5'])
    }
    for(const [x,h,bow] of [[141,35,-1],[149,32,-2],[136,16,-6]])
      weed(g,x,100,h,bow,['#7c416e','#ed8186','#ffce95']);
    for(let j=0;j<52;j++){
      const x=(j*37)%W,y=102+j%6;
      dot(x,y,3+j%7,3+j%4,'#122b57');box(x-1,y-2,4,1,'#1b5271')
    }
    poly('#fa9c74',[59,96,64,96,67,91,68,96,74,96,70,99,72,103,67,101,62,103,64,99]);
    star(67,98,'#ffe394')
  }
  function tile(g,x,y,w,h,color){
    g.box(x,y,w,h,ink);g.box(x+1,y+1,w-2,h-2,color);
    g.box(x+1,y+1,w-2,1,'#fffde7');g.box(x+1,y+2,1,h-3,'#fffde7');
    g.box(x+1,y+h-2,w-2,1,'#617695')
  }
  function sheetGrid(g,color,grid){
    g.box(0,0,W,H,color);
    for(let i=0;i<H;i+=6)g.box(0,i,W,1,grid);
    for(let i=0;i<W;i+=6)g.box(i,0,1,H,grid)
  }
  function paste(g,x,y,w,h,which,frame){
    const small=art(null,W,H);tank(small,which,frame);g.ctx.drawImage(small.c,x,y,w,h)
  }
  function proof(g,peel){
    const {box,pt}=g;sheetGrid(g,'#774833','#834d345c');
    for(let i=0;i<6;i++){
      const x=6+i%3*69,y=5+Math.floor(i/3)*50;
      box(x+1,y+1,68,48,'#3b293e');box(x,y,68,48,'#fff5d9');
      paste(g,x+2,y+4,64,32,2,i);
      for(let j=0;j<=i;j++)box(x+4+j*3,y+40,2,3,'#445477');
      box(x+42,y+41,20,1,'#d3b894');pt(x+62,y+42,'#a68167')
    }
    if(!peel){
      for(let k=0;k<3;k++){
        const y=9+k*32;box(8,y+3,59,30,'#a3694266');box(7,y,59,30,'#ebce8fef');
        box(8,y+1,57,1,'#fff5c6');box(11,y+26,48,2,'#d6ae6e');
        for(let i=0;i<9;i++)box(8+6*i,y,2,2,'#e7b472')
      }
      g.poly('#fff8db',[51,73,65,88,65,73])
    }else{
      const large=art(null,W,H);tank(large,2,3);
      box(86,11,122,88,'#251c31aa');box(82,8,122,88,'#fff6da');
      g.ctx.drawImage(large.c,81,41,57,36,86,12,114,72);
      for(let k=0;k<4;k++)box(89+k*3,88,2,4,'#5a4a6b');
      for(let k=0;k<2;k++)g.dot(189+k*6,89,2,2,'#dd8a53');
      g.line(67,78,82,65,'#fff7be',2);g.line(67,69,82,30,'#fff7be',2)
    }
  }
  function textile(g,paperSide){
    const {box,line,pt,dot}=g;
    sheetGrid(g,'#5477a4','#43648c');
    for(let i=0;i<216;i+=4){box(i,4,3,5,'#242e55');box(i,5,3,2,'#d4cbaf');box(i+1,6,2,1,'#868694')}
    tile(g,174,2,11,10,'#ca9d51');tile(g,182,4,26,6,'#f3c66f');box(201,6,4,2,'#99554d');
    if(paperSide)tile(g,25,15,165,89,'#bcebe1');
    blue(g,36,15,false,4);
    if(!paperSide){
      for(let i=0;i<284;i++)line(i*19%214,14+i*43%94,i*19%214+1,15+i*43%94,'#e5d9e43a');
      for(const x of [93,121]){
        dot(x,61,11,11,'#182c5d');dot(x,60,10,10,x===93?'#f9db9d':'#fff4cd');dot(x,60,7,7,'#dfc48c');
        dot(x,60,6,6,x===93?'#f9db9d':'#fff4cd');box(x-4,59,3,3,ink);box(x+2,59,3,3,ink);
        line(x-3,60,x+3,60,'#e98866')
      }
      for(let i=0;i<22;i++){box(i*10,14,6,1,'#fff2c6');box(i*10,103,6,1,'#fff2c6')}
      for(const [x,y] of [[25,31],[184,77],[138,23]])g.star(x,y,'#ffeab0',3)
    }
  }
  function square(g,shift){
    const {box,line,poly,ctx}=g;
    sheetGrid(g,'#eedeb0','#cdb590');tile(g,58,4,100,100,'#4ca5bf');
    ctx.save();ctx.beginPath();ctx.rect(61,7,94,94);ctx.clip();
    for(let k=0;k<6;k++)bubble(g,63+k*17,21+Math.floor(9*Math.sin(k)),k%3+2);
    blue(g,shift?69:48,30,false,3);
    ctx.restore();
    for(let k=0;k<4;k++){
      const x=k%2?157:58,d=k%2?-1:1,y=k<2?4:103,z=k<2?1:-1;
      line(x,y,x+d*8,y,'#fffce9',2);line(x,y,x,y+z*8,'#fffce9',2)
    }
    poly('#fffdec',[13,69,51,54,39,78,31,68]);line(31,68,50,55,'#c79b8e');
    box(159,58,38,2,'#997253');poly('#997253',shift?[197,54,204,59,197,64]:[164,54,157,59,164,64])
  }
  function envelope(g,which){
    const {box,poly}=g;
    sheetGrid(g,'#385883','#426794');
    for(let i=0;i<3;i++){
      const x=i*69+6,y=which===i?13:24;
      tile(g,x,y+5,62,61,'#deb269');tile(g,x+5,y+1,26,6,'#ffdc93');
      tile(g,x+3,y+11,56,33,'#fff6d9');paste(g,x+5,y+13,52,26,i,0);
      poly('#ac6c41',[x,y+36,x+62,y+36,x+60,y+68,x+3,y+68]);
      poly('#ffdb88',[x+1,y+37,x+61,y+37,x+59,y+65,x+4,y+65]);
      box(x+2,y+37,59,2,'#fff2c7');box(x+13,y+43,37,14,'#fff8d9');
      for(let j=0;j<=i;j++)box(x+18+j*5,y+47,3,6,'#8d534a');
      box(x+41,y+44,5,5,'#cf7454');box(x+39,y+52,8,2,'#cf7454');
      if(which===i)g.star(x+49,y-3,'#ffe876',3)
    }
  }
  function littleWindow(g,i){
    const {box,line}=g;
    sheetGrid(g,'#72bfa9','#64b99e');tile(g,26,3,164,102,'#d4d3c7');
    box(29,6,158,10,'#305ea3');box(31,8,8,6,'#ade2ec');box(42,10,31,2,'#fefcd9');
    for(let x=159;x<=179;x+=10)tile(g,x,7,8,8,'#cfcbc0');
    line(181,9,184,12,ink);line(184,9,181,12,ink);
    paste(g,30,18,156,78,0,i);box(30,97,156,4,'#f7ecca');
    box(30+i*26,97,26,4,'#164693');g.poly('#fffddd',[158,84,158,100,162,96,167,103,169,101,166,94,172,94])
  }
  function picture(c,kind,s,cover){
    const g=art(c,W,H);
    switch(kind){
      case 'finPocket':tank(g,0,3);break;
      case 'finPeek':littleWindow(g,s.flip?3:0);break;
      case 'finStamp':square(g,s.shift);break;
      case 'finBox':envelope(g,index(s.bag,3));break;
      case 'finPrint':proof(g,s.peel);break;
      case 'finPin':textile(g,s.patch);break;
      case 'finTurn':tank(g,2,cover?1:index(s.turn));break;
      case 'finDesk':tank(g,2,3);break;
      case 'post':tank(g,index(s.post?.bag,3),index(s.post?.i));break;
      default:tank(g,index(s.bag,3),index(+kind))
    }
  }
  for(const id of shelf)Q.covers[id]=()=>Q.coverCanvas('data-fin="'+id+'"',W,H);
  function artTag(kind,title){
    return '<canvas width="'+W+'" height="'+H+'" data-fin="'+kind+'" '+
      (title?'role="img" aria-label="'+esc(title)+'"':'aria-hidden="true"')+'></canvas>'
  }
  function choose(key,name,val,selected){
    return b('fin'+key,name,String(val),'tool','aria-pressed="'+(selected===val)+'"')
  }
  const controls=(...items)=>'<div class="fin-row">'+items.join('')+'</div>';
  const sources=bag=>'<div class="fin-pick" role="group" aria-label="机房寄存袋">'+bags.map((name,j)=>choose('Bag',name+'袋',j,bag)).join('')+'</div>';
  const hints={
    flat:'乙袋只有一格。讲台那张印在纸上就够了，再开一袋吧。',
    still:'预览印在窗下了。小屋得带上后头几格，纸片上的鱼游不动。',
    closed:'现在只看得见头一格。切到「逐格」，看看草里藏的是什么。',
    young:'这只腰上只缝过一颗扣子，是试色那年画的。换一袋看看。',
    empty:'这会儿蓝的还在草里。往后翻，等它游到亮处。',
    hidden:'留张能数出两颗白扣、看全黄尾巴的。试试旁边一格？',
    back:'封面贴好了，六格一张不少。去白菜帮的小屋看第三条鱼。'
  };
  function frameStrip(bag,i){
    return '<div class="fin-strip" role="group" aria-label="六格鱼，选一格做封面，可用左右键">'+stage.map((_,j)=>
      '<button type="button" data-act="finFrame" data-val="'+j+'" aria-pressed="'+(i===j)+'" aria-label="第'+(j+1)+'格。'+describe(bag,j)+'">'+
      artTag(j)+'<span>'+(j+1)+'</span></button>').join('')+'</div>'
  }
  function viewer(s){
    const bag=index(s.bag,3),single=bag===1,i=!s.open||single?0:index(s.frame);
    const explanation=s.open?(single?'这袋只有一格，换个袋子试试。':'点小图或用左右键挑封面，留意白扣和黄尾。'):'只看头一格。切到「逐格」再找找。';
    const label=bags[bag]+'袋　'+(s.open?(i+1)+' / '+(single?1:6):'预览');
    const post=s.post?'<div class="fin-post">'+artTag('post',describe(index(s.post.bag,3),index(s.post.i)))+
      '<span>存下的预览<br>'+bags[index(s.post.bag,3)]+'袋 · 第 '+(index(s.post.i)+1)+' 格<br>只这一张</span></div>':'';
    const hint=Object.hasOwn(hints,s.hint)?hints[s.hint]:'';
    return '<div class="fin-window"><div class="fin-bar"><strong>小窗看图　1.4</strong><span>海盐汽水</span></div>'+
      '<div class="fin-shelf">'+sources(bag)+'<div class="fin-pick" role="group" aria-label="浏览方式">'+
      choose('View','头一格',0,+!!s.open)+choose('View','逐格',1,+!!s.open)+'</div></div>'+
      '<div class="fin-image">'+artTag(i,describe(bag,i))+'</div>'+
      '<div class="fin-info" role="status"><b>'+label+'</b><span>'+describe(bag,i)+'</span></div>'+
      (s.open&&!single?frameStrip(bag,i):'')+
      '<div class="fin-line">'+explanation+'</div>'+
      controls(b('finKeep','存预览','still'),b('finKeep','留整卷给小屋','roll','primary'))+
      (hint?'<div class="fin-info fin-feedback" role="status">'+hint+'</div>':'')+
      '</div>'+
      (s.done?'<div class="fin-return">黄夹子鱼已经游回去了。再翻旧图，小屋也会留着这六格。'+
        controls(a('cabbage','看鱼游一圈','primary'),a('cabbage-7','看白菜帮的回话'))+'</div>':'')+
      post
  }
  function still(id,description,actions=''){
    return '<figure class="fin-sample">'+artTag(id,description)+'<figcaption>'+description+'</figcaption></figure>'+
      (S.guest?'':actions)
  }
  function panel(id){
    const s=state();
    switch(id){
      case 'finDesk':return S.guest?still(id,'小港展样 · 蓝鱼从两条红鱼身边游过。'):viewer(s);
      case 'finPocket':return still(id,'试色 · 蓝鱼背着一颗白扣子，尾巴还是红的。');
      case 'finPeek':return still(id,s.flip?'打开原图，翻到蓝鱼游出来那格。':'桌上的预览只拍到两条红鱼。',
        controls(b('finFlip',s.flip?'看桌面预览':'翻开原图')));
      case 'finStamp':return still(id,s.shift?'尾巴开了个小岔，嘴尖挤出了方框。':'嘴刚好，黄夹子尾又让方框裁去了一截。',
        controls(b('finShift',s.shift?'把嘴挪回来':'挪一挪，看尾巴')));
      case 'finBox':return still(id,'第三台、讲台、靠窗那排，袋口分别画了一道、两道和三道。',controls(sources(index(s.bag,3)),a('finDesk','拿'+bags[index(s.bag,3)]+'袋去小窗')));
      case 'finPrint':return still(id,s.peel?'揭开的左下角，两颗白扣并排，嘴和黄尾都没碰着纸边。':'左边两张给旧胶带粘住了。',controls(b('finPeel',s.peel?'把票条覆回去':'慢慢揭胶带')));
      case 'finPin':return still(id,s.patch?'纸上的两颗扣子一样白，尾巴上的黄漆一点没掉。':'妹妹的旧笔袋。左边那颗开始发黄，右边一颗还很亮。',controls(b('finPatch',s.patch?'看笔袋':'压上纸样')));
      case 'finTurn':return still(id,'第 '+(index(s.turn)+1)+' 格　'+describe(2,index(s.turn)),controls(b('finNext','下一格　空格键'),a('finDesk','去小窗找全家福')));
      case 'cabbage-7':return s.done?'<div class="fin-return"><strong>白菜帮　·　补在鱼缸边上</strong><br>数了三遍，这回有三条了。妹妹一看封面就说，你瞧，扣子明明是我先缝的。'+controls(a('cabbage','去页顶看第三条鱼'),a('finDesk','翻翻旧袋子'))+'</div>':'';
      case 'cabbage':return s.done?'<div class="fin-return"><strong>海盐汽水　·　三条都到家了</strong>'+
        controls(b('finSwim',reduce||S.quiet?'游一小格':'让黄夹子鱼游一圈'),a('cabbage-7','缸边的回话'),a('finDesk','旧看图窗'))+'</div>':'';
      default:return ''
    }
  }
  // 小屋原画仅保存在当前画布旁。重新打开、访客切换、暂停动画均从单帧重新绘制。
  const tanks=new WeakMap();
  let swimTimer=0,swimButton;
  function fishAt(c,t){
    const {base,ctx}=tanks.get(c);
    const k=t*Math.PI*2,a=Math.sin(k),x=190+Math.round(26*a-11*a*a),y=47+Math.round(8*Math.sin(2*k)-24*a*a);
    ctx.drawImage(base,0,0);
    const layer=art(null,40,24);
    blue(layer,1,1,false,1,Math.cos(k)<0,Math.round(Math.sin(4*k)));
    ctx.drawImage(layer.c,x-20,y-12)
  }
  function stop(){
    if(swimTimer)clearInterval(swimTimer);
    swimTimer=0;
    if(swimButton?.isConnected)swimButton.textContent=reduce||S.quiet?'游一小格':'让黄夹子鱼游一圈';
    swimButton=null
  }
  function swim(button){
    const c=document.querySelector('#pool #seaart');
    if(!c||!tanks.has(c))return;
    if(swimTimer){stop();fishAt(c,0);return}
    c.scrollIntoView({block:'nearest',inline:'nearest'});
    const run=tanks.get(c);
    if(reduce||S.quiet){
      run.n=(run.n+1)%12;fishAt(c,run.n/12);
      button.textContent='游一小格 · '+(run.n+1)+'/12';return
    }
    swimButton=button;button.textContent='停在封面';
    let n=0;
    swimTimer=setInterval(()=>{
      if(!c.isConnected||S.guest||S.quiet||++n>=64){
        stop();if(c.isConnected)fishAt(c,0);return
      }
      fishAt(c,n/64)
    },70)
  }
  function arrow(e){
    const target=e.target.closest('[data-act="finFrame"]');
    if(!target||S.guest||e.altKey||e.ctrlKey||e.metaKey)return;
    const d=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
    if(!d)return;
    e.preventDefault();e.stopPropagation();
    const next=target.parentNode.children[(+target.dataset.val+d+6)%6];
    next.focus({preventScroll:true});next.click()
  }
  function hydrate(el){
    const s=state();
    for(const c of el.querySelectorAll('canvas[data-fin]'))picture(c,c.dataset.fin,c.closest('.fin')?s:{},!c.closest('.fin'));
    for(const strip of el.querySelectorAll('.fin-strip'))strip.addEventListener('keydown',arrow);
    const tank=el.querySelector('#pool #seaart');
    if(s.done&&tank&&!tanks.has(tank)){
      const base=art(null,tank.width,tank.height);base.ctx.drawImage(tank,0,0);
      tanks.set(tank,{base:base.c,ctx:tank.getContext('2d'),n:0});
      tank.dataset.finReturned='1';tank.setAttribute('role','img');
      tank.setAttribute('aria-label','两颗白扣、黄夹子尾的蓝鱼回到了两条红鱼身边。');
      fishAt(tank,0)
    }
  }
  function save(s,what){
    const bag=index(s.bag,3),i=s.open&&bag!==1?index(s.frame):0;
    if(what==='still'){s.post={bag,i};return 'still'}
    if(bag===1)return 'flat';
    if(!s.open)return 'closed';
    if(!i)return 'empty';
    if(bag===0)return 'young';
    if(i!==3)return 'hidden';
    s.done=true;return 'back'
  }
  document.addEventListener('keydown',e=>{
    if(e.key!==' '||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||S.guest||S.hidden||dlg.open||here().id!=='finTurn')return;
    if(e.target!==paper&&e.target!==document.body)return;
    const flip=paper.querySelector('[data-act=finNext]');if(!flip)return;
    e.preventDefault();if(!e.repeat)flip.click()
  });
  Q.modules.push({
    block(r){
      if(r.id!=='cabbage'&&r.id!=='cabbage-7'&&!r.id.startsWith('fin'))return '';
      const body=panel(r.id);
      return body?'<section class="fin" data-fin-panel="'+r.id+'">'+body+'</section>':''
    },
    hydrate,
    leave:stop,
    action(key,val,button){
      if(!key.startsWith('fin')||S.guest)return false;
      const root=button?.closest('[data-fin-panel]');
      if(!root)return false;
      const s=state(),id=root.dataset.finPanel;
      if(key==='finSwim'){swim(button);return true}
      if(id==='finDesk'||key==='finBag')s.hint='';
      switch(key){
        case 'finFlip':s.flip=!s.flip;break;
        case 'finShift':s.shift=!s.shift;break;
        case 'finPeel':s.peel=!s.peel;break;
        case 'finPatch':s.patch=!s.patch;break;
        case 'finNext':s.turn=(index(s.turn)+1)%6;break;
        case 'finBag':s.bag=index(+val,3);s.frame=0;break;
        case 'finView':s.open=val==='1';break;
        case 'finFrame':s.frame=index(+val);break;
        case 'finKeep':s.hint=save(s,val);break;
        default:return false
      }
      const focus=button===document.activeElement,keyboard=button.matches(':focus-visible');
      S.tasks.fin=s;persist();
      root.innerHTML=panel(id);hydrate(root);
      const win=key==='finKeep'&&s.hint==='back';
      const next=win?root.querySelector('[data-go=cabbage]'):
        [...root.querySelectorAll('[data-act]')].find(b=>b.dataset.act===key&&b.dataset.val===val);
      if(focus||win)next?.focus({preventScroll:true});
      if(keyboard||win)next?.scrollIntoView({block:'nearest',inline:'nearest'});
      if(key==='finKeep')notify(hints[s.hint]);
      return true
    }
  })
})();
