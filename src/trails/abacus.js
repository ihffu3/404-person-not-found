(() => {

  'use strict';
  const T='竹尺头',D='橡皮屑',SHEET='糯米纸',M='卷边地图';
  const join=(from,id,label)=>(Q.more[from]??=[]).push([id,label]);
  function thread(id,site,title,author,date,text,opts){
    Q.page(id,site,title,author,date,text,opts);
    return (who,time,line,links=[])=>Q.reply(id,who||author,time,line,{links});
  }
  join('raceScraps-5','abcAsk','珠算班的孩子在找食指上的小桥');
  join('hutmap-2','abcMap','拿去走迷宫的那张街道图');
  join('abcPhoto','raceScraps-5','小指归档以后，卷边地图认出了桥');
  join('abcAsk','raceScraps-5','回看玻璃板下的第 40 号');
  Q.echoPlace(M,t=>t.abc?.done,'raceScraps-5','多出来的一截路，这回能从头走到尾了');

  const map=thread('abcMap','pic','旧码头那条一米小路，我在街道图上接长了',M,'2010-06-05 10:17',
    '昨晚答应放大给孩子们看的。旧码头拆到只剩一截的路，我给它续了十几个弯。从积木盒里借来一座小桥，画在纸上，又悄悄还回去了。过河去找方格窗，找得到吗？',
    {board:'手绘旧城',tags:'旧街道图 街道地图 一米小路 旧码头 迷宫 纸桥 小桥 积木桥 手绘地图 地图迷宫',
      links:[['hutmap-2','原先那一米还在小屋里']]});
  map('纸飞机','2010-06-05 10:22','找到了。进了画着三个点的窗口，怎么又回到江边了。');
  map('','2010-06-05 10:31','三个点的是风筝，底下还有条线呢！');
  map(T,'2010-06-05 10:40','借教室用两张。我们班有个小的在算盘上给珠子找出口，找两天了。');
  map(SHEET,'2010-06-05 11:08','图要多大？我手边一百只糕盒都没折，平摊下来抵张练习纸。');
  map(D,'2010-06-06 19:27','老师压着我的手画了个圈。胳膊伸得不够长，路拐到一半叫袖子堵了。');
  map('','2010-06-06 19:54','拿回家给我瞧瞧。下次我把袖口画成个山洞，进去就能少走一大截。');
  map(T,'2019-07-04 15:28','这张纸又用了一回，桥堍两竖碰上了一个指节。',[['abcPhoto','叠到一块儿看看']]);

  const ask=thread('abcAsk','forum','珠算班的口诀图，谁走过食指上的小桥',D,'2013-07-10 16:23',
    '放假给弟弟送书，照着旧画从码头那头绕，弟弟和我两个人把同一扇铁门敲了两遍。我记得指头上有座小桥，过了桥就是上课的方格窗。现在改从哪儿走？',
    {board:'街巷问路',tags:'珠算班 珠算课 旧街道图 指头上的小桥 手指上的小桥 食指上的桥 食指小桥 食指上的小桥 食指上的小乔 小指头 口诀图 旧码头 手指图 一米小路',
      links:[['abcMap','找着了，老师垫在底下的图'],['abcDust','发问人的作业本']]});
  ask('三块五','2013-07-10 16:31','铁门敲的是报亭后头放旧刊的棚子。你弟弟临走问我，哥哥是不是走丢了。');
  ask('','2013-07-10 16:33','……我就在门口啊。');
  ask('三块五','2013-07-10 16:36','他说平常都是你叫他跟紧点，今天你老盯着鞋尖，一抬头还问他走到哪儿了。');
  ask(SHEET,'2013-07-10 17:10','送书走店里穿堂，过来吃两块绿豆糕再走。我店后墙上有排方窗户，教室正对着它。');
  ask(T,'2013-07-10 18:02','你是不是拿了晚报上那只手？你们那年的画印过一次。小指后来补回去了，食指我从没动过。');
  ask('九号窗','2013-07-10 18:12','记得这张。暑期班，八月十三日，第四十号。那一小截我还给它套了个邮票袋。');
  ask('','2013-07-10 19:46','送到了，老师把两块糕都拿走了。弟弟说他知道哪儿有桥，等他再长高一点就够得着。');
  ask(M,'2019-07-04 15:35','刚在老师的图下面认出我的笔迹。我原以为你们问的是纸坊桥，闹了半天，问的是人家手上这个。',[['abcPhoto','看这两条桥栏杆']]);
  ask('','2020-06-06 19:24','弟弟刚好够着橱顶，把一只扁纸盒拿下来了。我还以为他早忘了。',[['abcEnd','两个人挤在窗下铺路']]);

  const trace=thread('abcPhoto','pic','暑期班右手图 · 食指有座桥，小指有道缝',T,'2019-07-04 14:58',
    '清教具柜，最薄那张描图纸粘在街道图上。垫到玻璃底下才看清，两张的左下角扎的是同一个图钉眼。把纸揭起来，食指上两道短横还在，横底下的水却没了。',
    {board:'教具翻拍',tags:'珠算班 珠算 珠算口诀图 手指图 食指上的小桥 旧街道图 右手图 第40号 第四十号 缺了小指 补印小指 报纸剪图 小指图样 暑期班 描图纸',
      detail:'2010 年，学生右手按在薄纸上，手背朝上。圈出拇指和食指，练习拨珠。2011 年借给暑期班启事，印刷时最右侧的小指被裁掉一截。8 月 13 日补印。\n食指上两条短线，间距和底图那座小桥的两道栏杆一样。',
      links:[['abcMap','把手拿开，看原来的小路'],['abcAsk','谁在教室外敲铁门'],['abcWood','教具柜的主人']]});
  trace(D,'2019-07-04 15:16','这手是我的。指甲沟那个三角我记得，削铅笔的时候把指甲也一块儿削了。');
  trace('','2019-07-04 15:23','指甲沟我没描。三角是纸上沾的一点铅笔灰。要说是你的手，你给我指出哪根手指头最歪。');
  trace(D,'2019-07-04 15:31','小指。上课刚学会收小指，您让我放平描，我怎么也摊不开了。');
  trace(M,'2019-07-04 15:37','实地那截路在地上只剩一米。画迷宫才给它接到水边，桥也是拿积木照着画的。打听它在哪儿的那位还在吗？');
  trace(D,'2019-07-04 15:45','在在在。那两横是我自己描的。走迷宫走一半老师就收走了，先把走到哪儿记下来。');
  trace(SHEET,'2019-07-04 16:31','你们俩来店里取一下盒子。过了九年了，外面印的电话号码还少一位，我用不了了。');
  trace('向晚','2019-07-07 11:48','老师借我一张叠好的。这回排图，四边各留两指宽，谁也别挤。',[['abcNews','周末版 · 课桌上的一米路']]);

  const news=thread('abcNews','press','一米长的路，拿一盒纸砖来铺','向晚','2019-07-07 11:37',
    '一家糕点铺把过时的纸盒送进了珠算班。孩子们把盒盖剪成小方块，凑齐十块就找同桌借根皮筋。老师在黑板上贴了一张旧街道图，图上的路七拐八弯，一头走到另一头要走多少步？',
    {board:'周末闲版',tags:'珠算班 旧街道图 糕点盒 迷宫 纸砖 一米路 手工课 方格窗 十进位 旧教室',
      links:[['abcPhoto','班里那张两层的图'],['abcShop','糕点铺门口']]});
  news(SHEET,'2019-07-07 12:02','别照盒上的电话订糕。最后那个 8 我们好几年前就添上了。');
  news('','2019-07-07 12:15','知道，我打过。接电话的是个小姑娘，她说要替我记下来，放学帮忙跑一趟。');
  news('橡皮屑','2019-07-07 13:08','剪出来一半印着「宜早」，一半印着「食用」，铺到拐角就成了「食用宜早」。');
  news(T,'2019-07-07 13:26','先别剪了。整捆九捆，零头两小碟，一碟七块，一碟五块。教室里的老算盘还差一根档。');
  news('三块五','2019-07-07 14:04','我送去一根。旧报夹的竹条，比原来的粗点，珠子套得上。');
  news(D,'2020-06-06 15:25','试过了，粗的那根最安静。网上这盘我放在窗口，一边切纸一边能用。',[['abcLesson','来拨这三档']]);

  const lesson=thread('abcLesson','room','珠算班开窗上课 · 一把能拨的算盘',T,'2020-06-06 14:08',
    '凑到镜头前头的几个脑袋往后退退。今天只用三档，右边起是个、十、百。梁上面一颗当五，下面一颗当一，挨拢横梁的一串才算。把两碟零头跟九捆整砖收在同一盘里。',
    {board:'旧课件',tags:'算盘 算盘小游戏 珠算班 珠心算 珠算课堂 珠算课 珠算口诀 电子算盘 算盘怎么用 拨算盘 拨珠 拨珠子 上珠 下珠 十进位 进位 练算盘 三档算盘 一上四下 学珠算 学算盘 拔珠 朱算班 珠蒜班 算盆 蒜盘 算磐 拨蒜盘',
      detail:'一档里，离梁近的一颗下珠记 1。把第二颗下珠向上推，前面那颗也会一起靠梁，就记 2。上珠向下靠梁，再添 5。\n左边一档顶右边十个。同样一颗下珠，在个位是 1，十位是 10，百位是 100。算乱了可以拿回这一题开始时的数。',
      links:[['abcNews','两碟九捆打哪儿来'],['abcPhoto','老师按住的是哪两根手指'],['abcEnd','下课去窗边看看']]});
  lesson('图书角','2020-06-06 14:16','我点了排在最底下的，四颗一齐上来。手边的那把也试了试，确实是挤一串。');
  lesson('','2020-06-06 14:21','要退一颗，拨刚才那一串里头离梁最远的。想全退，就从梁边上第一颗往下推。');
  lesson(D,'2020-06-06 14:33','亏我还拿铅笔往两颗珠子缝里戳。老师您在教室放的那罐铅笔为什么都没尖，我大概知道了。');
  lesson(SHEET,'2020-06-06 15:03','合两小碟时我又想找上头那颗五。一抬头，刚才收七块的时候就把它拨过来了。');
  lesson('','2020-06-06 15:09','这就到换捆的时候了。原来的五跟手里的五扎成一捆，右边那两块先搁着，别动。');
  lesson(M,'2020-06-06 15:27','十位空着我老觉得像缺了一截路。抄到本子上，两个数中间到底要不要留个格？');
  lesson('','2020-06-06 15:32','写个零。别空着，回头一折纸它俩又跑一块儿去了。');
  lesson('九号窗','2020-06-06 20:12','我把小指放回邮票袋，旁边再腾个信封，装今天走完的这条路。');

  const end=thread('abcEnd','forum','两个人一条纸巷，桥归谁踩头一脚',SHEET,'2020-06-06 18:10',
    '店门口的两兄弟把小时候的纸板迷宫又拿出来了。一个说自己先画了桥，一个说是自己从橱顶把盒子够下来的。两只手都搁在桥头，再争下去，桥该从中间折了。',
    {board:'街巷问路',tags:'珠算 迷宫 纸巷 小桥 橱顶 街道图 糕点盒 一米小路',
      links:[['abcLesson','先把要铺的纸砖拨到盘上'],['abcAsk','那年没找着桥的兄弟俩']]});
  end('三块五','2020-06-06 18:32','让弟弟先走，哥哥穿的鞋太大。这个我记得。');
  end(D,'2020-06-06 19:16','轮不到我俩。盒里滚出来一截铅笔，已经顺着桌子斜过去了。');
  end(M,'2020-06-06 19:35','你小时候问过，纸上绕的这些弯到底有多远。我把手指头搁第一格，数到桥头是第三十五。');
  end('','2020-06-06 19:47','窗子这头也给它贴上纸砖了。那两片印着店名的，就一头一片。');
  end(T,'2020-06-06 20:19','我把算盘搁在桌角，压压纸。十年前按下去的是个巴掌，今天两个大人一人一头才展得开。');
  end(D,'2020-06-07 10:31','今早换弟弟送书。我把穿堂的门扶着等，等半天不见人。他在门口教别人怎么走了。');

  Q.people[T]={id:'abcWood',ico:'folder',sig:'把珠子拨清楚了，手拿开。',online:'听见教室外的车铃以后',hobby:'挑直竹条做算盘档，修孩子们交来的坏文具',
    friends:[D,SHEET,'图书角',M],avatars:['2010 缺了头的竹尺','2013 教室的一档珠','2020 横在镜头前的铅笔']};
  const wood=thread('abcWood','home','尺子从二开始，也好用',T,'2010-04-09 17:18',
    '讲台上有把竹尺，头上少了一截，得从二往后数。刚来一个小朋友，量了橡皮的长短，报五。我说得把开头借来的二还掉。他当真递给我两块橡皮。',
    {skin:'sea',tags:'竹尺 珠算班 算盘档 算盘 手工教具 珠算老师'});
  wood(D,'2010-04-09 18:02','您收好了，下周我来借。');
  wood('','2013-07-10 18:39','今天收了两个学生和两块糕。以前来上课老坐后头那个，今天给弟弟把课桌挪到了头一排。',[['abcAsk','窗外谁来问路']]);
  wood('','2019-07-04 14:36','薄纸上的指头又找到了。小指单装，二十来张纸夹在一本自然课里，翻到叶脉那一页就看得到。');
  wood('','2020-06-06 12:43','在家开课，笔一举起来镜头就去找笔尖，人和算盘全糊成一片。暂且把笔横过来，拿它指横梁。');
  wood('图书角','2020-06-06 13:11','横着搁我就看清了，笔杆上还印着发给图书室的字。');

  Q.people[D]={id:'abcDust',ico:'star',sig:'卷起来别压坏那座桥。',online:'订完最后一沓讲义',hobby:'把角上有花纹的橡皮用到只剩那只角',
    friends:[T,SHEET,M,'纸飞机'],avatars:['2010 两色橡皮砖','2019 纸桥的红栏杆','2020 窗前的三叠讲义']};
  const dust=thread('abcDust','home','今天上课捡回来一颗木头枣',D,'2010-04-09 18:14',
    '教室门槛底下捡到的。中间有个洞，拿绳子穿起来了。弟弟看见就冲我伸手，给他拿近点儿看，差点连绳一起进了嘴。',
    {skin:'lemon',tags:'算盘珠 木头枣 兄弟 迷宫 旧码头'});
  dust(T,'2010-04-09 18:32','先收起来。下星期一拿回教室，最左边那把算盘少了一颗下珠。');
  dust('','2010-04-12 18:35','装上去了。老师把绳子还给我了，现在穿在书包的拉链头上。');
  dust('','2013-07-10 20:05','领弟弟去上课，坐第一排。他说我把书放下就能走，路上别把自己丢了。',[['abcAsk','他一路都在笑的事']]);
  dust('','2019-07-04 17:50','头一次替老师印教材。手形选了原大，印完在掌心比一比，纸上的我离现在的指尖还差两节。',[['abcPhoto','小时候的手']]);
  dust(SHEET,'2019-07-04 18:12','盒盖上要按如今这双手开洞，两边抠着才提得动。先留两个给你弟。');
  dust('','2020-06-06 19:52','拿回教室那颗珠子今天还在，老师说听声就认得。我快把耳朵塞到喇叭里了，还是听不出是哪颗。');

  Q.people[SHEET]={id:'abcShop',ico:'mail',sig:'纸片都给你攒着，来拿吧。',online:'糕模洗好浮起来的时候',hobby:'在点心盒上刻窗花，拿边角料给隔壁教室做教具',
    friends:[D,T,'三块五'],avatars:['2010 绿豆糕纸托','2013 铺子的小方窗','2019 打了结的糕盒']};
  const shop=thread('abcShop','home','印了店名那一面折进里面去',SHEET,'2010-05-02 13:08',
    '店里新来的小工怕折坏了字，搁好一盒糕，抖开一看，店名在最里头。他说这样每吃一块就能认一个字。剩最后一块，保准记得这家店。',
    {skin:'pixel',tags:'糕点铺 绿豆糕 纸盒 纸托 穿堂 方格窗'});
  shop('三块五','2010-05-02 13:56','我的盒里只看见一个「再」。明儿来一盒凑个「来」。');
  shop('','2010-05-02 14:22','你念到盒底下的客气话去了。再来两个字是我写的。');
  shop('','2013-07-10 17:50','穿堂上加了一块「去上课」的牌。先挂在门外，打烊了翻一面写「回家」。');
  shop('','2019-07-04 18:46','给隔壁的旧盒还剩半摞，孩子蹲在门口挑，都想拿盖上有「再」字那只。');
  shop(D,'2019-07-04 19:10','为什么拿「来」字的少？');
  shop('','2020-06-07 09:12','我也才晓得。那群孩子商量好，把「再」留在教室，把「来」寄给已经毕业的同桌。你去翻翻信箱。',[['abcEnd','昨天铺好的纸巷']]);

  Q.doorbell.abcWood=[
    '有支笔掉地上了，劳驾你往讲台里踢一踢。这盒铅笔我一天得捡五次。',
    '是盒子破了吗？',
    '笔太短，碰一下就滚出来。有人拿它去拨珠子，还偷偷把最短的那一支放到了最底下。',
    'abcLesson-3','是谁认出了这罐铅笔'
  ];
  Q.doorbell.abcDust=[
    '刚收了一张从前同桌寄来的纸片，盒底上印的。攥在手里热乎乎的，还真想吃点甜的。',
    '那上面写的什么？',
    '一个「来」。我记得他当年找了半天才拿到个「再」。跑到糕点店问，他们说这事已经约好一年了。',
    'abcShop-6','听店里说那两个字'
  ];
  Q.doorbell.abcShop=[
    '你经过穿堂没有？小木牌转不过来啦。我站门外念了一遍，连送面的都往教室里去。',
    '木牌反面写的什么？',
    '回家。小孩子站在门里面，得踮起脚尖把它拨过去，才肯迈出第一步。',
    'abcEnd-6','那会儿得踮脚的小家伙，后来学会给人指路了'
  ];
  for(const id of ['abcMap','abcPhoto'])Q.covers[id]=()=>Q.coverCanvas('data-abc="'+id+'"',324,156);

  const ink='#382b42',chalk='#fff2d1',red='#aa4838',teal='#31716b';
  function rectangle(g,x,y,w,h,color,frame=ink){
    g.box(x,y,w,h,frame);g.box(x+1,y+1,w-2,h-2,color);
  }
  function smallBridge(g,x,y){
    const {box,line,pt}=g;
    box(x,y+8,28,5,'#437d84');
    for(let j=0;j<6;j++){
      const t=y+[4,2,0,0,2,4][j];
      box(x+2+j*4,t+4,4,6,ink);box(x+2+j*4,t+4,3,5,'#f7b057');
      box(x+2+j*4,t+4,3,1,chalk);pt(x+3+j*4,t+8,'#a65336');
    }
    for(const a of [0,1]){
      const Y=y+7*a;
      line(x+1,Y+4,x+10,Y,ink,2);box(x+10,Y,9,2,ink);line(x+18,Y,x+25,Y+4,ink,2);
      for(let k=0;k<3;k++)box(x+2+k*11,Y+(k===1?-1:2),2,5,ink);
      line(x+1,Y+3,x+10,Y-1,'#d95235');box(x+10,Y-1,9,1,'#d95235');line(x+18,Y-1,x+25,Y+3,'#d95235');
    }
  }
  function pointer(g,x,y,type){
    const {box,line,poly}=g;
    if(type===0){
      line(x-5,y+2,x+3,y-6,ink,5);line(x-4,y+2,x+3,y-5,'#ee8e3e',3);
      line(x-3,y+2,x+3,y-4,'#ffe788');line(x+3,y-6,x+7,y-2,ink);
      box(x+4,y-6,3,2,'#f48479');box(x-6,y+4,3,2,ink);box(x-5,y+4,2,1,'#ebc794');
    }else if(type===1){
      poly(ink,[x-6,y-1,x-3,y-5,x+7,y-5,x+7,y+1,x+4,y+5,x-6,y+5]);
      poly('#99f0bc',[x-5,y,x-2,y-4,x+6,y-4,x+3,y]);
      box(x-5,y+1,8,3,'#27a890');box(x-5,y,3,4,'#fe9683');box(x-4,y-1,2,1,'#ffd0a7');
      box(x+4,y,2,2,'#27615e');
    }else{
      poly(ink,[x-6,y-7,x+7,y+6,x-6,y+6]);poly('#d8acff',[x-5,y-4,x+4,y+5,x-5,y+5]);
      poly(ink,[x-3,y,x,y+3,x-3,y+3]);box(x-4,y+4,2,1,'#9569bf');
    }
  }
  function school(g,x,y){
    const {box,poly}=g;
    rectangle(g,x,y+5,22,18,'#e6a96d');
    poly(ink,[x-3,y+7,x+4,y,x+17,y,x+24,y+7]);
    poly('#498b8c',[x,y+6,x+4,y+1,x+17,y+1,x+21,y+6]);
    box(x+4,y+1,14,1,'#9be4c4');rectangle(g,x+4,y+8,14,13,'#92cecf');
    box(x+10,y+8,2,13,ink);box(x+4,y+14,14,1,ink);box(x+6,y+10,3,2,chalk);
    box(x+2,y+21,18,2,ink);box(x+2,y+21,18,1,'#99513c');
  }
  Q.portrait('缺了头的竹尺',g=>{
    const {box,line}=g;
    rectangle(g,3,11,26,10,'#ffa854');box(4,12,23,3,'#ffe18d');
    for(let k=0;k<10;k++)box(7+2*k,12,1,k%3===0?5:3,ink);
    line(4,12,6,15,ink);line(6,15,4,20,ink);box(10,17,4,2,red);box(23,18,2,1,red);
  });
  Q.portrait('教室的一档珠',g=>{
    const {box,dot}=g;
    rectangle(g,7,2,18,28,'#a35438');box(9,4,14,24,'#eed4a6');
    box(15,4,2,24,ink);box(8,11,16,2,ink);
    for(const y of [8,15,18,23,26]){
      dot(16,y,6,2,ink);dot(16,y,5,1,y<=18?'#e96e46':'#9c5a39');box(13,y-1,3,1,chalk);
    }
  });
  Q.portrait('横在镜头前的铅笔',g=>{
    const {box,dot,poly}=g;
    rectangle(g,5,8,22,16,'#766b88');dot(17,15,6,6,ink);dot(17,15,4,4,'#6fc4d1');box(14,12,3,2,'#dbfbef');
    rectangle(g,7,17,22,6,'#fcab46');box(8,18,19,1,'#fff297');box(24,18,3,4,'#ff796a');
    poly(ink,[7,17,1,20,7,23]);box(5,19,2,2,'#e3ac79');
  });
  Q.portrait('两色橡皮砖',g=>{
    const {box,poly}=g;
    poly(ink,[3,13,10,6,29,6,29,18,23,25,3,25]);poly('#c4ffe1',[4,14,11,7,28,7,22,14]);
    box(4,14,18,10,'#4ba296');box(4,14,6,10,'#fa8778');poly('#ffb894',[4,14,11,7,17,7,10,14]);
    poly('#2e777b',[23,14,28,8,28,18,23,24]);box(11,16,9,2,chalk);box(12,20,6,1,ink);
  });
  Q.portrait('纸桥的红栏杆',g=>{
    g.box(9,3,14,26,'#70bbe4');g.box(12,5,6,1,chalk);g.box(14,24,7,1,'#c9ebee');smallBridge(g,2,10);
  });
  Q.portrait('窗前的三叠讲义',g=>{
    school(g,5,3);
    for(const [x,y,c] of [[4,19,'#f19365'],[14,16,'#d0bb67'],[12,24,'#67b5ae']]){
      rectangle(g,x,y,15,6,c);g.box(x+1,y+2,12,2,chalk);g.box(x+3,y+2,6,1,'#b89982');
    }
  });
  Q.portrait('绿豆糕纸托',g=>{
    const {box,dot}=g;
    dot(16,21,14,7,ink);dot(16,20,13,6,chalk);
    for(let y=19;y>=12;y--){
      dot(16,y,10,6,ink);dot(16,y,9,5,y===12?'#f0db80':'#bd9545');
    }
    for(const [x,y] of [[11,12],[16,9],[21,12],[16,15]])box(x-1,y-1,3,2,'#a57f3c');
    box(14,11,5,3,'#90a454');
  });
  Q.portrait('铺子的小方窗',g=>school(g,5,5));
  Q.portrait('打了结的糕盒',g=>{
    const {box,dot,line}=g;
    rectangle(g,5,11,22,15,'#bb604a');rectangle(g,3,9,26,8,'#ea7e57');box(14,10,4,15,'#ffe79a');
    for(const x of [11,20]){dot(x,7,4,4,ink);dot(x,7,3,3,'#ffca68');dot(x,7,1,1,red);}
    line(10,13,15,7,ink);line(16,7,22,13,ink);box(14,6,4,4,'#ffd98b');
  });

  // 第 36 块在食指上。首尾各占一块，再数中间的十捆。
  const path=[[18,134]];
  for(const [dx,dy] of [[8,0],[0,-4],[-6,0],[0,-3],[7,0],[0,-4],[10,0],[0,-3],[14,0],[0,4],[-9,0],[0,4],[10,0],[0,6],[-9,0]]){
    for(let i=0;i<Math.abs(dx+dy);i++){
      const [x,y]=path[path.length-1];
      path.push([x+8*Math.sign(dx),y+8*Math.sign(dy)]);
    }
  }
  const pieces=['短铅笔','双色橡皮','三角板'];
  const landmarks=[
    [1,'铁门口','店名印在下面。把这一块倒过来，认得出半个「再」。'],
    [9,'第一次拐弯','墙根下有个小洞，那颗滚丢的算盘珠从这儿溜出去了。'],
    [21,'旧码头','橡皮屑在路边画了双大鞋，鞋尖碰到路对面。'],
    [35,'桥头','站在桥头，下一步正好踩在食指中间。'],
    [36,'指头上的桥','扶好两边的栏杆。纸折起来，桥就能跟你去上课。'],
    [37,'桥那头','把摸过铅笔芯的手擦一擦，别在薄纸上留手印。'],
    [60,'糕点铺后墙','上头挂着块小木牌。你走过去，它翻了一面。'],
    [82,'旧教室窗下','屋里有人把珠子推得哗啦响。中间轻轻一声，有一颗走在粗竹档上。'],
    [102,'方格窗','窗台上也压着半个字。「来」。两头合起来，约好了再来。']
  ];
  const stop=at=>landmarks.filter(([pos])=>pos<=at).at(-1);
  function street(c,overlay=0,s=null){
    const g=art(c,324,156);
    const {box,pt,dot,line,poly,ctx}=g;
    const faded=overlay===2;
    box(0,0,324,156,'#eddfb3');
    for(let i=0;i<324;i+=8)box(i,0,1,156,'#decfa6');
    for(let j=0;j<156;j+=8)box(0,j,324,1,'#decfa6');
    for(let k=0;k<410;k++)pt((91*k)%324,(k*k+13*k)%156,k%2?'#fff3d7':'#ddc699');
    box(157,0,4,156,'#60483825');box(161,0,3,156,'#fff7d5');
    if(!faded){
      const river=[112,0,124,21,124,58,134,90,123,117,129,156,100,156,99,125,107,92,102,58,102,22,93,0];
      poly('#58867d',river);
      poly('#75bfbe',[110,0,122,22,122,59,131,91,121,117,126,156,102,156,101,125,109,91,104,58,104,21,96,0]);
      for(let n=0;n<18;n++){
        const x=109+n%3*3+(n>8&&n<14?4:0);
        box(x,n*8+5,4+n%4,1,n%2?'#fff0c1':'#92d7c4');
      }
      for(const [x,y] of [[9,48],[17,61],[148,111],[164,130],[184,103],[199,117],[263,69],[275,66],[297,44],[178,10],[40,119],[270,109],[302,141],[153,33]]){
        box(x-1,y,3,7,'#885539');dot(x,y-2,6,7,'#477e66');dot(x-1,y-4,5,6,'#7aa660');
        box(x-4,y-7,4,2,'#c8cc76');pt(x,y-4,'#fcdb91');
      }
      for(const [x,y,w,h] of [[14,15,28,18],[46,15,24,17],[40,51,32,13],[133,71,28,26],[178,56,19,22],[229,39,21,12],[293,8,21,19],[302,83,13,35]]){
        rectangle(g,x,y,w,h,'#cba875','#926953');
        box(x+2,y+2,w-4,h-6,'#cf8561');box(x+2,y+2,w-4,2,'#ffe6ae');
        for(let i=4;i<w-3;i+=6)box(x+i,y+4,2,h-9,'#aa654b');
      }
      school(g,207,101);
      box(214,124,8,7,teal);box(215,125,2,5,'#76baa0');
      rectangle(g,7,114,20,14,'#7d8782');
      for(let x=10;x<25;x+=4)box(x,116,2,11,'#44495a');
      box(16,117,4,3,'#ffedac');
      for(const [x,y] of [[76,67],[137,41],[185,12],[297,71],[198,137],[62,109]]){
        box(x,y,2,9,ink);box(x-2,y,6,4,ink);box(x-1,y+1,4,2,'#ffe388');
      }
      for(let i=1;i<path.length;i++){
        const [x,y]=path[i-1],[xx,yy]=path[i];
        line(x-3,y-3,xx-3,yy-3,'#b29172',7);line(x-2,y-2,xx-2,yy-2,'#fff3cc',5);
      }
      smallBridge(g,100,40);
      for(let i=0;i<path.length;i++){
        const [x,y]=path[i];
        if(!s){
          if(i%2===0)box(x-1,y-1,3,2,'#9b7458');
          continue;
        }
        const passed=i<s.pos,edge=i===0||i===101;
        box(x-3,y-3,7,7,edge?'#8c3d38':passed?'#944e32':'#594954');
        box(x-2,y-2,5,5,edge?'#e76342':passed?'#eda442':Math.floor((i-1)/10)%2?'#8cc8ac':'#6bafbc');
        box(x-2,y-2,4,1,'#fff2cd');
        if(edge||i===35)box(x-1,y,3,2,'#fff8d1');
      }
      if(s){
        const [x,y]=path[s.pos-1];
        dot(x,y,9,9,ink);dot(x,y,8,8,'#fffac8');pointer(g,x,y,s.piece);
      }
      line(296,112,305,105,teal);line(305,105,312,114,teal);
      box(303,107,3,20,teal);box(304,109,1,14,chalk);
      box(28,13,42,1,'#f8deae');
    }
    if(overlay){
      const outline=[[78,144],[75,128],[45,99],[44,92],[48,86],[54,86],[67,91],[85,105],[94,99],
        [94,32],[97,22],[103,17],[121,17],[128,24],[131,33],[131,86],[136,78],[137,24],[142,14],[148,11],[159,11],
        [165,17],[168,24],[168,79],[173,83],[175,35],[179,27],[185,24],[196,24],[203,31],[204,92],
        [208,92],[210,64],[215,58],[227,58],[233,65],[233,117],[227,137],[223,144],[78,144]];
      ctx.globalAlpha=faded ? .82 : .46;
      poly('#fff2c1',outline.flat());
      ctx.globalAlpha=1;
      for(let i=1;i<outline.length;i++)line(...outline[i-1],...outline[i],ink,2);
      for(const [x,y,w] of [[102,24,20],[143,18,19],[180,31,17],[215,63,13]]){
        box(x,y,w,1,'#af7760');box(x,y+1,1,7,'#af7760');box(x+w-1,y+1,1,7,'#af7760');
        box(x+1,y+8,w-2,1,'#b68b6d');box(x+3,y+2,w-6,2,'#fff4d9');
      }
      for(const [x,y] of [[104,65],[144,57],[181,68],[215,93]]){
        line(x,y,x+10,y-1,'#af7760');box(x+2,y+2,8,1,'#c19064');
      }
      for(const y of [40,51]){line(102,y,110,y-3,red,2);line(110,y-3,118,y-3,red,2);line(118,y-3,126,y,red,2);}
      for(let x=207;x<235;x+=4)box(x,83,2,1,red);
      box(208,52,29,31,'#e184572f');
      for(let i=0;i<6;i++){
        box(208+i*5,52,3,1,red);box(208,53+i*5,1,3,red);box(236,53+i*5,1,3,red);
      }
      line(264,41,239,61,red,2);box(239,57,2,6,red);box(240,61,6,2,red);
      line(67,26,90,43,red,2);box(84,43,7,2,red);box(89,38,2,6,red);
      for(const [x,y,label] of [[16,27,'食指'],[251,37,'补印小指']]){
        rectangle(g,x-3,y-15,label.length*13+6,21,'#fff7d5',red);
        ctx.font='bold 13px "Microsoft YaHei",sans-serif';ctx.fillStyle=red;ctx.fillText(label,x,y);
      }
    }
    box(1,1,322,1,'#a4835c');box(1,153,322,1,'#a4835c');
    for(const x of [10,313]){
      dot(x,145,4,4,'#815941');dot(x,144,3,3,'#da7361');pt(x-1,143,chalk);
    }
  }

  const places=['百','十','个'],scale=[100,10,1];
  const rounds=[
    ['拨出碟里的 7 块。','五块和两块都放在个位。',7],
    ['再倒一碟，7 ＋ 5。','原来的五和新来的五合成一捆，放到十位。',12],
    ['添 9 捆，每捆 10 块。12 ＋ 90。','原来一捆，加九捆正好一百。十位空下，个位两块照留。',102]
  ];
  const number=(n,max,otherwise=0)=>Number.isInteger(n)&&n>=0&&n<=max?n:otherwise;
  function read(){
    const t=S.guest?{}:S.tasks.abc||{},done=t.done===true;
    return {done,stage:number(t.stage,done?3:2),value:S.guest?7:number(t.value,999),
      previous:number(t.previous,999,null),hint:t.hint===true,error:t.error===true,
      pos:number(t.pos,102,1)||1,piece:number(t.piece,2),map:number(t.map,2),photo:number(t.photo,2,1)};
  }
  const digit=(value,col)=>Math.floor(value/scale[col])%10;
  const on=(d,n)=>n===0?d>=5:n<=d%5;
  function moved(value,col,n){
    const d=digit(value,col);
    // 下一颗靠梁会连带中间所有珠子。退珠时，离梁更远的那一截跟着退。
    const next=n===0?(d+5)%10:d-d%5+(on(d,n)?n-1:n);
    return value+(next-d)*scale[col];
  }
  function guide(s){
    if(s.stage===3)return null;
    const goal=rounds[s.stage][2];
    for(let col=2;col>=0;col--){
      const d=digit(s.value,col),wanted=digit(goal,col);
      if(d===wanted)continue;
      const n=(d>=5)!==(wanted>=5)?0:wanted%5+(wanted%5<d%5?1:0);
      return {which:col*5+n,text:places[col]+'位'+(n?'的下珠，从横梁往下数第 '+n+' 颗':'的上珠')+
        (on(d,n)?'，往外退。':'，拨向横梁。')};
    }
    return null;
  }
  function bead(c){
    const g=art(c,64,24),{box,poly,pt}=g;
    const type=c.dataset.type,active=type[1]==='1',top=type[0]==='5';
    const [shadow,base,light,spark]=top?
      (active?['#762339','#d74735','#ff7653','#ffdb85']:['#653040','#983d37','#ca6850','#ffac6b']):
      (active?['#834627','#dc8b2d','#ffbf49','#fff9b6']:['#693928','#a4582e','#cb8543','#ffd197']);
    poly('#321d33',[2,10,15,1,48,1,61,10,61,15,49,23,14,23,2,15]);
    poly(shadow,[4,10,16,2,47,2,59,10,59,15,48,22,15,22,4,15]);
    poly(base,[4,10,16,2,47,2,59,10,59,13,48,19,15,19,4,13]);
    poly(light,[5,10,17,3,46,3,58,10,58,12,5,12]);
    box(16,4,23,2,spark);box(12,7,9,2,spark);box(6,12,51,1,shadow);
    box(15,17,14,1,light);box(45,7,6,1,base);pt(50,9,spark);
    box(29,1,6,2,ink);box(29,21,6,2,ink);
    if(active){box(27,7,9,1,spark);box(29,8,5,2,spark);}
  }
  const label=(col,n)=>places[col]+'位'+(n?'下珠第'+n+'颗':'上珠');
  function columns(s,next){
    return places.map((place,col)=>{
      const d=digit(s.value,col);
      let beads='';
      for(let n=0;n<5;n++){
        const active=on(d,n),i=col*5+n,slot=n?3+n+(active?0:1):(active?2:1);
        const desc=label(col,n)+(active?'已靠梁':'离梁')+'，点一下拨到 '+moved(s.value,col,n);
        const cls='abc-bead abc-slot'+slot+(next===i?' abc-light':'');
        const image=`<canvas data-abc="bead" width="64" height="24" data-type="${n?1:5}${+active}" aria-hidden="true"></canvas>`;
        beads+=S.guest?`<span class="${cls}" role="img" aria-label="${label(col,n)}${active?'已靠梁':'离梁'}">${image}</span>`:
          `<button class="${cls}" type="button" data-act="abcBead" data-val="${i}" data-direction="${(n?active:!active)?1:-1}" aria-label="${desc}" title="${desc}" aria-pressed="${active}">${image}</button>`;
      }
      return `<div class="abc-rod" role="group" aria-label="${place}位，现在是 ${d}"><div class="abc-beam" aria-hidden="true"></div>${beads}</div>`;
    }).join('');
  }
  function notice(s,next){
    if(S.guest)return '游客看样盘。右边一颗红珠靠梁当五，两颗黄珠靠梁当二，合起来是七。';
    if(s.stage===3)return '课交完了，算盘留给你随便拨。回到第一题，纸巷也还在。';
    if(!next)return '拨齐了。点「交给老师」结清这一笔。';
    const [_,hint,target]=rounds[s.stage];
    const missed=s.error?(s.value<target?'还差 ':'多了 ')+Math.abs(s.value-target)+' 块。':'';
    return missed+(s.hint||s.error?hint+'　下一步，'+next.text:'上珠一颗当五，下珠一颗当一，挨拢横梁才算。');
  }
  function desk(s){
    const next=guide(s),finished=s.stage===3,shown=s.hint||s.error;
    const buttons=finished?b('abcReplay','再上一堂','','abc-key'):b('abcCheck','交给老师','','abc-key abc-primary')+
      b('abcHint',shown?'自己试试':'看指法','','abc-key','aria-pressed="'+shown+'"');
    const tools=S.guest?'':`<div class="abc-buttons">${buttons}
      ${b('abcUndo','撤回一拨','','abc-key',s.previous==null?'disabled':'')}
      ${b('abcClear','清盘','','abc-key')}
      ${finished?'':b('abcStart','本题重来','','abc-key')}</div>`;
    return `<div class="abc-lesson">
        <div class="abc-top"><b>${S.guest?'样盘':finished?'下课以后':'第 '+(s.stage+1)+' / 3 笔'}</b><span>${finished?'纸砖收齐，纸路铺好了。':rounds[s.stage][0]}</span></div>
        <div class="abc-read"><span>盘上 <b>${s.value}</b> 块</span><span>${places.map((place,col)=>place+'位 '+digit(s.value,col)).join('　')}</span></div>
        <div class="abc-frame">
          <div class="abc-places">${places.map((place,col)=>`<b>${place}　${digit(s.value,col)}</b>`).join('')}</div>
          <div class="abc-grid" role="group" aria-label="三档算盘，从左到右依次为百、十、个位，每档一颗上珠四颗下珠">${columns(s,shown?next?.which:null)}</div>
        </div>
        <div class="abc-feedback">${notice(s,next)}</div>
        ${tools}
        ${S.guest?'':'<div class="abc-help">点珠或上下拖。方向键选珠，回车键拨动。每往左一档，珠值就乘十。</div>'}
      </div>`;
  }
  function slip(id,s){
    const n=id==='abcMap'?s.map:s.photo;
    const captions=['卷边地图的纸上迷宫。画在纸上的桥，正好能接去小方窗。','叠上手背描纸，食指盖住桥，小指补印那一截在最右边。','撤掉底图。食指只剩两道栏杆，小指上那道细缝还在。'];
    return `<figure class="abc-card"><canvas width="324" height="156" data-abc="${id}" data-layer="${n}" role="img" aria-label="${captions[n]}"></canvas>
      <figcaption>${captions[n]}</figcaption>
      ${S.guest?'':`<div class="abc-buttons">${['街道图','叠上右手','只看描纸'].map((t,i)=>b('abcLayer',t,i,'abc-key','aria-pressed="'+(n===i)+'"')).join('')}</div>`}
      ${a('abcLesson','借一把算盘，给小路铺纸砖')}</figure>`;
  }
  function caption(s){
    const [,place,text]=stop(s.pos);
    return `第 ${s.pos} 块 · ${place}　${text}`;
  }
  function gift(s,id){
    if(S.guest||!s.done)return '';
    const own=id==='abcLesson';
    const tails={
      'raceScraps-5':'卷边地图　「邮票袋给你留着。小指归九号窗管，食指上这座桥你收好。」',
      'hutmap-2':'卷边地图　「我家小的也够得着了。她跟我一人牵一头，正好把一米拉直。」',
      abcEnd:'糯米纸　「过桥时看好脚底。我把印了店名的那两片翻过来了。」'
    };
    const figure=`<canvas width="324" height="156" data-abc="lane" role="img" aria-label="纸上迷宫，${pieces[s.piece]}在第 ${s.pos} 块，${stop(s.pos)[1]}。"></canvas>`;
    if(!own)return `<aside class="abc-card"><b>夹回旧页的纸巷 · 本机留念</b>${figure}
      <div>${tails[id]}</div>${a('abcLesson','带着'+pieces[s.piece]+'回去走下一步')}</aside>`;
    return `<section class="abc-card abc-prize" aria-label="纸巷留念">
      <div class="abc-top"><b>一米纸巷</b><span>十捆和两块，一共 ${path.length} 块。</span></div>
      ${figure}
      <div class="abc-progress"><label>沿路走 <input data-abc-walk type="range" min="1" max="${path.length}" step="1" value="${s.pos}" aria-valuetext="${caption(s)}"></label></div>
      <div class="abc-position" role="status">${caption(s)}</div>
      <div class="abc-buttons">${[[1,'铁门口'],[36,'上小桥'],[60,'找糕铺'],[102,'到窗前']].map(([n,t])=>b('abcStop',t,n,'abc-key')).join('')}</div>
      <div class="abc-buttons"><span>换个走子</span>${pieces.map((t,i)=>b('abcPiece',t,i,'abc-key','aria-pressed="'+(s.piece===i)+'"')).join('')}</div>
      <div class="abc-links">${a('raceScraps-5','夹回那张补印回条')}${a('hutmap-2','给一米小路的主人看看')}${a('abcEnd','去看两兄弟抢桥')}</div>
    </section>`;
  }
  function block(r){
    const id=r.id;
    if(id==='abcMap'||id==='abcPhoto')return slip(id,read());
    if(id==='abcLesson'){
      const s=read();
      return `<section class="abc-desk" aria-label="珠算班的纸砖账"><div class="abc-live" role="status" aria-live="polite"></div>
        <div class="abc-contents">${desk(s)}</div></section>${gift(s,id)}`;
    }
    if(['raceScraps-5','hutmap-2','abcEnd'].includes(id))return gift(read(),id);
    return '';
  }

  function bindGrid(grid){
    grid.onkeydown=e=>{
      if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||!e.target.matches('button.abc-bead'))return;
      const i=+e.target.dataset.val,n=i%5,col=Math.floor(i/5);
      let to;
      switch(e.key){
        case 'ArrowLeft':to=((col+2)%3)*5+n;break;
        case 'ArrowRight':to=((col+1)%3)*5+n;break;
        case 'ArrowUp':to=col*5+(n+4)%5;break;
        case 'ArrowDown':to=col*5+(n+1)%5;break;
        case 'Home':to=col*5;break;
        case 'End':to=col*5+4;break;
        default:return;
      }
      e.preventDefault();e.stopPropagation();grid.querySelector('[data-val="'+to+'"]').focus();
    };
    let drag=null,blocked=null;
    grid.querySelectorAll('.abc-bead').forEach(Q.dragSurface);
    grid.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0||S.guest)return;
      const el=e.target.closest('button.abc-bead');
      if(!el)return;
      blocked=null;drag={el,id:e.pointerId,y:e.clientY,x:e.clientX};
      el.setPointerCapture(e.pointerId);
    };
    const allowed=e=>{
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(Math.max(Math.abs(dx),Math.abs(dy))<6)return 0;
      return Math.abs(dx)<Math.abs(dy)&&dy*Number(drag.el.dataset.direction)>0?1:-1;
    };
    grid.onpointermove=e=>{
      if(!drag||drag.id!==e.pointerId||reduce||S.quiet)return;
      drag.el.classList.toggle('abc-shift',allowed(e)>0);
    };
    grid.onpointerup=e=>{
      if(!drag||drag.id!==e.pointerId)return;
      drag.el.classList.remove('abc-shift');
      blocked=allowed(e)<0?drag.el:null;
      drag=null;
    };
    grid.onpointercancel=()=>{
      if(drag)drag.el.classList.remove('abc-shift');
      drag=null;
    };
    // 指针已捕获，拖到珠外仍会产生一次原生 click。反方向推到边上时不移动。
    grid.onclick=e=>{
      if(e.detail&&blocked===e.target.closest('button.abc-bead')){
        e.stopPropagation();e.preventDefault();blocked=null;
      }
    };
  }
  function hydrate(root){
    for(const c of root.querySelectorAll('canvas[data-abc]')){
      const key=c.dataset.abc;
      if(key==='bead')bead(c);
      else if(key==='lane')street(c,0,read());
      else street(c,number(+c.dataset.layer,2,key==='abcPhoto'?1:0));
    }
    for(const grid of root.querySelectorAll('.abc-grid'))if(!S.guest)bindGrid(grid);
    for(const walk of root.querySelectorAll('[data-abc-walk]')){
      walk.oninput=()=>{
        const s=read(),panel=walk.closest('.abc-prize');
        if(!s.done||S.guest||!panel)return;
        s.pos=number(+walk.value,102,1)||1;S.tasks.abc=s;
        const c=panel.querySelector('canvas');
        street(c,0,s);
        c.setAttribute('aria-label',pieces[s.piece]+'　'+caption(s));
        walk.setAttribute('aria-valuetext',caption(s));
        panel.querySelector('.abc-position').textContent=caption(s);
      };
      walk.onchange=()=>{if(!S.guest)persist();};
    }
  }
  function setFocus(el,box){
    if(!el)return;
    el.focus({preventScroll:true});
    const view=paper.getBoundingClientRect();
    let {top,bottom}=el.getBoundingClientRect();
    function include(node){
      if(!node)return;
      const rect=node.getBoundingClientRect();
      const start=Math.min(top,rect.top),end=Math.max(bottom,rect.bottom);
      if(end-start<=view.height-8){top=start;bottom=end;}
    }
    if(box){
      include(box);
      // 小屏先保住焦点和算盘的位名，换走子时尽量把纸路也留在眼前。
      const pieces=box.matches('.abc-desk')?
        ['.abc-frame','.abc-read','.abc-feedback','.abc-top','.abc-buttons']:['canvas','.abc-position','.abc-top'];
      for(const key of pieces)include(box.querySelector(key));
    }
    if(top<view.top+3)paper.scrollTop+=top-view.top-4;
    else if(bottom>view.bottom-3)paper.scrollTop+=bottom-view.bottom+4;
  }
  function action(key,val,button){
    if(!/^abc[A-Z]/.test(key))return false;
    if(S.guest)return true;
    const s=read(),n=+val;
    if(key==='abcLayer'){
      if(!['abcMap','abcPhoto'].includes(here().id)||number(n,2,-1)===-1)return true;
      s[here().id==='abcMap'?'map':'photo']=n;
      S.tasks.abc=s;refresh();
      setFocus(paper.querySelector('[data-act="abcLayer"][aria-pressed="true"]'),paper.querySelector('.abc-card'));
      persist();return true;
    }
    if(here().id!=='abcLesson')return true;
    if(key==='abcStop'||key==='abcPiece'){
      if(!s.done)return true;
      if(key==='abcPiece')s.piece=number(n,2,s.piece);
      else s.pos=number(n,102,s.pos)||1;
      S.tasks.abc=s;refresh();
      setFocus(paper.querySelector('[data-act="'+key+'"][data-val="'+n+'"]'),paper.querySelector('.abc-prize'));
      persist();return true;
    }
    const panel=button?.closest('.abc-desk');
    if(!panel)return true;
    const was=s.value;
    let focus='[data-act="'+key+'"]',follow=false,won=false;
    switch(key){
      case 'abcBead':
        if(number(n,14,-1)===-1)return true;
        s.value=moved(was,Math.floor(n/5),n%5);
        focus+='[data-val="'+n+'"]';follow=true;break;
      case 'abcUndo':
        if(s.previous===null)return true;
        s.value=s.previous;s.previous=null;focus='[data-act="abcBead"][data-val="10"]';break;
      case 'abcStart':
        if(s.stage>=3)return true;
        s.value=s.stage?rounds[s.stage-1][2]:0;follow=true;break;
      case 'abcClear':s.value=0;break;
      case 'abcHint':s.hint=!(s.hint||s.error);follow=true;break;
      case 'abcCheck':
        if(s.stage>=3)return true;
        if(s.value!==rounds[s.stage][2]){s.error=true;s.hint=true;}
        else{
          s.error=false;s.previous=null;s.stage++;
          if(s.stage===3){s.done=true;s.hint=false;won=true;}
        }
        follow=true;break;
      case 'abcReplay':
        if(!s.done)return true;
        Object.assign(s,{stage:0,value:0,previous:null,hint:false});follow=true;break;
      default:return false;
    }
    if(key!=='abcCheck')s.error=false;
    if(s.value!==was&&!['abcReplay','abcUndo'].includes(key))s.previous=was;
    S.tasks.abc=s;
    if(won){
      refresh();
      setFocus(paper.querySelector('[data-abc-walk]'),paper.querySelector('.abc-prize'));
      persist();return true;
    }
    panel.querySelector('.abc-contents').innerHTML=desk(s);hydrate(panel);
    panel.querySelector('.abc-live').textContent='盘上 '+s.value+'。'+notice(s,guide(s));
    if(follow&&s.stage<3){
      const next=guide(s);
      if(!next)focus='[data-act="abcCheck"]';
      else if(s.hint)focus='[data-act="abcBead"][data-val="'+next.which+'"]';
      else if(key==='abcCheck'||key==='abcReplay')focus='[data-act="abcBead"][data-val="10"]';
    }
    setFocus(panel.querySelector(focus),panel);
    persist();return true;
  }
  Q.modules.push({block,hydrate,action});
})();

