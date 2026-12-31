// 西门旧书市。铁盒仍垫在桌下，书在另外四双手里走过。
(() => {
  'use strict';
  const after=(where,id,label)=>(Q.more[where]??=[]).push([id,label]);
  const page=(id,site,title,author,at,text,opts)=>{
    Q.page(id,site,title,author,at,text,opts);
    return (who,when,body,links=[])=>Q.reply(id,who||author,when,body,links);
  };
  after('mthSlip-5','bkfThin','天亮后有人真抱了本书过来');
  after('mthGlass','bkfError','另一位读者记得桌下垫了本书');
  after('winThread-4','bkfBag','蓝布还能拿来给谁包书？');
  after('labCard-4','bkfFair','不用还的书，周末带来西门');
  after('press','bkfMarket','西门旧书市 · 拿一本换一本');
  after('dv','bkfSill','放映室西窗，借我一掌宽');
  after('bkfThin','bkfMarket','找那本薄了三指的书');
  after('bkfFair','bkfMarket','今年还摆摊吗？');
  after('bkfError','bkfMarket','去摊上把菜书换回来');
  after('bkfFold','bkfBag','纸船后来换了件布衣裳');
  after('bkfBag','bkfMarket','借桌上这本书逛一圈');
  after('bkfRain','bkfError','第二年报纸上写了什么');

  Q.people['青豆尖']={id:'bkfGreen',ico:'cabbage',online:'浇好北窗，等南窗的影子落到地板上',
    sig:'拿一根筷子，就能借它爬一层。',hobby:'在旧茶罐里种菜，给豆子搭楼梯',
    friends:['车圈儿','桃核','燕尾夹'],avatars:['2008 罐底第一粒豆','2010 竹筷上的卷须','2023 窗格里的白豆花']};
  Q.people['车圈儿']={id:'bkfWheel',ico:'ship',online:'把头一捆报纸送到老街之后',
    sig:'不赶趟，等你把报读完。',hobby:'把自行车铃拆开，看看里头的灰是哪个颜色',
    friends:['青豆尖','页脚注','三块五'],avatars:['2010 车圈夹着一朵花','2019 翘嘴的报袋','2020 绿漆车铃']};
  Q.people['页脚注']={id:'bkfMargin',ico:'folder',online:'午休去楼下翻完两箱书回来',
    sig:'读到哪儿，先吹口气。',hobby:'翻老书找前一位夹过的东西，照样折回去',
    friends:['图书角','车圈儿','线疙瘩'],avatars:['2010 一册有耳朵的书','2019 双层书签','2023 等着落字的笔尖']};
  for(const [name,peer] of [['桃核','青豆尖'],['三块五','车圈儿'],['线疙瘩','页脚注']]){
    const list=Q.people[name]?.friends;
    if(list&&!list.includes(peer))list.push(peer);
  }
  Q.doorbell.bkfGreen=['挤一挤，窗台上还能给你空个手肘的位置。那两根筷子得竖着，横过来，豆子就往邻居家去了。','豆子真会串门？','以前有一根爬上隔壁的晾衣绳。收衣服的人一拉，我坐在自家窗前，看见半件背心向我打招呼。','bkfThin-4','看看那件走错窗的背心'];
  Q.doorbell.bkfWheel=['来得早！报纸上还带着一圈麻绳印。要是看见头版的「川」字往外长叶子，也别急着去找编辑。','叶子打哪儿来的？','我拿报纸捆车筐里的花盆。有一天送完报，摸到一棵菜跟着最后一份走了，只好原路找回去。','bkfRain-2','去雨天的放映室认领一棵菜'];
  Q.doorbell.bkfMargin=['门铃夹在书里啦。你一来，我就翻到这儿。翻旧书有个讲究，往桌上敲之前先铺张白纸。','书里能敲出什么？','一小串铅笔屑，半张粮票，有时候还有人家刚接过头的毛线。最难放回去的是折成小船的那张。','bkfFold','把那条纸船托在手心看看'];

  const thin=page('bkfThin','dv','西门缺一本没人看的厚书','燕尾夹','2008-08-21 07:02',
    '刚才在小光圈那儿问了一句，单开个帖子找找。礼堂检票桌左边腿短，底下那只铁皮饼干盒还得装票。有没有谁家书架上白站着一本厚书，借它倒过来睡一觉？',{
      tags:'燕尾夹 西门 桌脚 垫桌脚 铁盒 饼干盒 铁皮盒 换铁盒 厚书 换书 礼堂 不看的书 有本不看的 拿书换铁盒',
      links:[['mthSlip-5','我的书明天还要预习']]});
  thin('青豆尖','2008-08-21 07:10','我找出本绿皮的，教人在窗台种菜。上午去买酱油，给你捎过去，半斤是有的。');
  thin('','2008-08-21 07:13','别论斤呀。盒子四指高呢。');
  thin('小半卷','2008-08-21 07:21','你倒是先跟人家借四个指头来。去年我照着你的手量过一回，裁短一截带子。');
  thin('青豆尖','2008-08-21 09:16','得多带几本。我昨天光看上头那棵豆子了，顺着绳子一直爬到隔壁，早上人家一收衣服，半件背心跑到我这扇窗来了。');
  thin('','2008-08-21 11:47','试过，书往盒边一竖，就比我一根手指头宽一点儿。书角给沾上酱油，赔你半张招新单。');
  thin('阿卷的同桌','2008-08-21 12:23','我的那半张只写了「自备」。备啥？');
  thin('','2008-08-21 12:31','铅笔。你先自备，我把你那半张的下半句也补上。');

  const green=page('bkfGreen','home','一只茶叶罐能长到几楼','青豆尖','2008-08-21 12:47',
    '进礼堂兜了一圈回来，我家豆子又高一头。书上画的茶罐方方正正，我家是圆的，只好多插一根筷子。书里刚才多了张纸，折小点正好给它写个名字。',{
      skin:'lotus',tags:'青豆尖 茶叶罐 豆架 西门 窗台 绿皮书 招新单',
      links:[['bkfThin-5','带着书去比高矮']]});
  green('桃核','2008-08-21 13:11','替豆子招新？');
  green('','2008-08-21 13:26','招两只来帮我拨绳子的手。工钱是一把豆苗，回家自己炒。');
  green('','2010-04-18 15:03','卖酱油那家店拆柜子，给我一捆扁木条。刚换到一本做架子的小书，今天起告别我家筷子。');
  green('车圈儿','2010-04-18 15:18','你那本的折角里头有一粒种子，我先替你下地了。花盆搁在车上，这会儿已经跑了三条街。');
  green('','2019-09-15 11:40','昨天去看电影，一眼认出我小时候给豆子起的小名，喊得一屋子人都回头。纸还在书里，豆子已经换了多少代。');
  green('','2023-08-17 08:22','打算骑车去一趟西门。空手去挨说，带盆菜去又怕颠坏了。我还缺一个能绑在筐底的架子。');

  const wheel=page('bkfWheel','home','我的后座现在能坐六棵葱','车圈儿','2010-04-17 05:21',
    '卖菜的阿姨捆多了，匀了一把给我。一路骑一路有股葱油饼味儿，我饿得不行。回到楼下才看见，报纸最里头还包着人家真要吃的那张饼。',{
      skin:'sea',tags:'车圈儿 送报 自行车 车筐 青葱 葱油饼'});
  wheel('三块五','2010-04-17 05:36','少吃一块边没事，留中间圈给我。');
  wheel('','2010-04-18 14:51','拿家里那本《小木作》换了本种菜的。把葱根照画摆开，正好够挤一只茶叶盒。');
  wheel('','2013-02-21 06:05','下楼扫雪，车座冻上了。楼下人指着葱问我怎么这把不怕冻。那是我画的。');
  wheel('','2019-09-14 22:49','今晚卸了一本书，换回一本自行车画册。我自己这辆倒着数，在第三张也能找着。');
  wheel('页脚注','2019-09-15 12:29','我倒过来找了半天，相片上只有车把。你认的是左边少了一圈皮的那个吗？');
  wheel('','2020-10-17 07:01','车把裹好了。换的绿胶带，和车铃一色。报袋还是晴天一副样，雨天一张嘴，油印味儿能滴到鞋面上。');

  const fair=page('bkfFair','press','西门书市，不论斤两只论喜欢','向晚','2010-04-18 08:33',
    '今天楼下摆十二张课桌。送书来的不收钱，看中别人手里那本，两人商量着换。值班的同学用半个土豆刻了个圆戳，换好去盖一下，回家好分清哪一本归你。',{
      board:'周末小集',tags:'西门书市 旧书市 二手书市 旧书摊 换书 一本换一本 图书交换 以书换书 土豆章',
      detail:'春日换书会　四月十八日　九点至下午三点\n个人拿来交换的书，盖半月花边圆戳。图书角的借阅本贴黄签，只许坐下读，傍晚原样交回。戳里一个「易」字，少年宫美术组写的。',
      links:[['labCard','认一认图书角往常用的章']]});
  fair('图书角','2010-04-18 08:52','刻得挺像。盖完搁边上晾一会儿，别忙着合。再合上一本，就有两个月亮了。');
  fair('三块五','2010-04-18 09:23','找个代我卖五分钟报的人。第三排有本书，一看名字就是我小时候没看完那本。');
  fair('青豆尖','2010-04-18 10:04','最左边有人要《一扇窗的菜地》没有？有一角是酱油色，自带半张社团招新单。看两年了，能背。',[['bkfThin','它跟我逛过一回礼堂']]);
  fair('车圈儿','2010-04-18 10:11','我有《小木作》，里面有一页教做小架子，不用钉钉。咱俩在土豆边上等。');
  fair('青豆尖','2010-04-18 11:32','换走啦。我找了半天摊子，原来土豆没了半拉，缩在油墨盒里。');
  fair('车圈儿','2010-04-18 11:40','圆戳盖到目录上了。「易」字正巧挨在「葱」字前面，楼下大伯还夸我买了本好书，容易种葱。');
  fair('页脚注','2010-04-18 14:09','麻烦在门口找找，有没有一本蓝封皮儿的，带回去的纸包里只剩我刚给它包的那层纸了。');

  const margin=page('bkfMargin','home','书先走了，我还抱着书皮','页脚注','2010-04-18 15:05',
    '书市关门。把两只袖子卷到手肘，给六本书包好牛皮纸。自己要带走那本，我把它拿出来理一理页码，包回去的时候竟能包成薄薄的一张。',{
      skin:'lemon',tags:'页脚注 包书皮 书市 书套 牛皮纸 书签',links:[['bkfFair-7','收摊时在报纸上找过']]});
  margin('图书角','2010-04-18 16:09','你往桌底下瞧过了吗？我最后数了七本，借阅单上倒只写了六本。');
  margin('','2010-04-18 16:17','谢谢，找到了！跟着图书角的小推车游街去了。');
  margin('','2014-10-22 12:12','接了份给人订校刊的活。看开头、看结尾，最爱看的是中间折进去那页，什么字体到了这儿都要鞠个躬。');
  margin('','2019-09-14 23:12','又换回一本绿的。上家把半张纸折了再折，卡在页缝里不肯下来。我拿针挑了一下，立刻多出个尖船头。');
  margin('线疙瘩','2020-10-15 23:00','一说有针我就醒了。那张画豆荚的插页能不能让我描一张？我想绣在旧布口袋上。');
  margin('','2020-10-16 12:43','明天带来。你有不用的布袋也带来一只，我老担心这回提走的又只剩张纸。');
  margin('','2023-08-17 10:55','桌子摆在报亭右手。给每本书配了条细绳，先把你要给人看的那页夹住，省得摊主满手墨还得从头翻。');

  const rain=page('bkfRain','dv','放映室开门收湿书，请在门口抖一抖','阿卷的同桌','2019-09-14 20:08',
    '楼下书市刚开锣就落雨，大家先上来坐。银幕前头拉了两道绳，只夹书衣。书页让它自己慢慢张开，借来的玻璃板还得还，别拿它去压。',{
      tags:'西门旧书市 二手书 逆光社 放映室 晾书 书衣 秋天 换书 夜市',
      links:[['bkfFair','以前在楼下摆的那一回']]});
  rain('燕尾夹','2019-09-14 20:13','领夹子之前先留个数。上回别人拿去夹裙角的，到现在还挂在别人家晒衣绳上。',[['capFoley','原来一盒有多少只']]);
  rain('车圈儿','2019-09-14 20:35','谁拿了今晚最后一份报？里面夹颗小白菜。连根的，求还。麻烦在窗台上留个碗，先把它泡里头。');
  rain('页脚注','2019-09-14 20:40','小白菜还你，我还想拿一本《车走街巷》换你的《一扇窗的菜地》。看到上面那角酱油色的了。');
  rain('车圈儿','2019-09-14 20:58','成，菜书归你。别把夹着的小纸船弄散了，有人给它取了名儿，压在豆荚底下。');
  rain('','2019-09-14 21:40','借点口风，窗台上那盘菜叫豌豆还是小白菜？刚有人指着书里的小绿点喊小豆包。');
  rain('青豆尖','2019-09-14 21:55','我喊的。豆包是纸上那一棵的小名，小白菜没见过我。');
  rain('小光圈','2019-09-15 09:21','你们昨晚散得早。夹在书里的小东西拍好了，在走廊窗台上透的光。',[['bkfFold','书缝里露出的船头']]);

  const fold=page('bkfFold','pic','旧书夹页，给纸船撑一把伞','小光圈','2019-09-15 09:05',
    '页脚注出门前叫我留张相。摊开的那一面有只小纸船，船里冒一根豆芽。纸四角都是绿的，左下角有块方印。有人问这是书还是信，我只好答，看你是从哪头打开的。',{
      tags:'旧书夹页 夹页插画 豌豆 绿皮书 一扇窗的菜地 豆包 折纸船 旧书市 书签',
      detail:'西门放映室　九月十四日　阴雨\n借用登记人　页脚注。纸长十六厘米，沿中缝有细小针孔，端头的两三笔让船帮折进去了。右下有个手写的「备」字。',
      links:[['bkfRain','借逆光社的窗子一晚'],['bkfMargin-4','纸尖从哪儿挑出来的']]});
  fold('页脚注','2019-09-15 09:13','唉呀，我光说垫张白纸，没说拿我包月饼的那张。桌子上那个圆印子也照进去了。');
  fold('阿卷的同桌','2019-09-15 09:28','自备。往前添个「自」字。我要找的铅笔说不定在你这儿。',[['bkfThin-6','我只领到两个字']]);
  fold('燕尾夹','2019-09-15 10:00','当年我横着撕，断在「自备」后面。这张只有铅笔，另一半才是自备。你那儿的备是后来补的？');
  fold('青豆尖','2019-09-15 10:08','是我写的「备用」。画坏一片豆叶，翻过来还有半张。方印是我拿橡皮刻了块小花盆，往纸上按倒了。');
  fold('线疙瘩','2020-10-15 22:53','我想照样拓一个出来，做完东西再把原样送回来。先在这儿排个队。');
  fold('页脚注','2020-10-16 12:44','不用排啦，明天我去一趟你们旧布摊。记得提醒我把袋子和书都带上。');

  const error=page('bkfError','press','垫过七年桌脚的书，又来上摊了','向晚','2020-10-17 07:16',
    '一位老读者送来手记。二〇〇八年，西门缺本书替下垫桌的铁盒。一册绿封面的《一扇窗的菜地》自此趴在礼堂里，直到七年后才重见天日。今天请认得这本书的读者到旧布摊来。',{
      board:'街坊藏书',tags:'旧书市 二手书市 绿皮书 一扇窗的菜地 垫桌脚 铁盒 西门书市 旧报 书的来历 误记',
      detail:'读者记忆　原稿手抄\n想来就是这本。有人说二〇一五年开过桌脚，我又见过书里那一块方印。我还记得桌边站着一个举了四根手指头的学生。\n署名　拄伞过街',
      links:[['bkfFold','认图插页'],['mthSlip-5','那年发问的人']]});
  error('车圈儿','2020-10-17 07:24','七年？我在中间那几年换了三条车链子，这本书跟了我不止一条。');
  error('三块五','2020-10-17 07:31','要是有人真把书抽出来看两页，再垫回去呢？那张桌子总有歇工的时候。');
  error('青豆尖','2020-10-17 08:02','试的时候我就站在旁边。四根手指是真的，不巧我那本只有一根多。',[['bkfThin-5','量完桌脚的回帖']]);
  error('页脚注','2020-10-17 08:35','西门夹书衣那天从车圈儿手里换来。纸船一直夹在里面，摸得到一道棱，底下那张纸还没敢摊。',[['bkfRain-4','下雨那一晚']]);
  error('燕尾夹','2020-10-17 09:22','我倒是清过桌脚。我在资料室留的字条，头两句写得很明白。',[['mthGlass','七年后那回清点']]);
  error('','2020-10-17 10:16','来稿那位又捎了把伞来，伞里夹着张纸。写的是「也许只比了比」，方印是什么他也想不起来了。');
  error('线疙瘩','2020-10-17 18:40','书在我这儿啦。揭开一角，圆戳旁边是个葱字。明天我把这摊上换书的事也贴出来。');
  error('','2020-10-18 19:28','已经收到。把夹页中缝里没露出来的那一行也找齐，咱们就能在这儿给老人家补个注。',[['bkfBag','最后这一趟有个布袋']]);

  const bag=page('bkfBag','dv','旧书摊散了，借来的夹子都还你了','线疙瘩','2020-10-18 18:53',
    '昨天用一只装布头的袋子和一本《小布偶》，换来页脚注那册《一扇窗的菜地》。看半天，只把两样东西摘出来了，一枚夹子，半截断线。夹页边上的小船和花盆我都要。',{
      tags:'旧书摊 旧书交换 换书 布头 布袋 线疙瘩 夹页 旧书包书皮',
      links:[['bkfMargin-6','谈好的袋子'],['bkfError','书摊上流出来的说法'],['winThread','我攒的旧布头']]});
  bag('燕尾夹','2020-10-18 19:07','夹子到手，断线是黑的还是蓝的？黑的是我拿来穿书脊的。');
  bag('','2020-10-18 19:15','有一点蓝，你等我把那个结挑开。别催我，给猫量脖子那回留下的三道印，握针时还能看得见。');
  bag('页脚注','2020-10-18 19:26','我的，前一天怕它被水洇了，用旧布包过一回。去的时候怕它掉，拿线拴在袋子里。');
  bag('卷边地图','2020-10-18 20:21','能不能再给我做只装地图的？我那张折痕快断了，拎着走，过一条街少一条。');
  bag('','2022-08-18 20:17','我还是舍不得把原画拆出来。今天见到有人拿旧布包书，连排乘法口诀都留在上头。我也给这书裹件衣裳。',[['winThread-4','窗户上那匹蓝布']]);
  bag('','2023-08-17 11:31','广播里说西门又开书市。我带去，谁有教人把叶脉拓在布上的书，等会儿在摊上见。');

  const sill=page('bkfSill','dv','西窗让一掌宽，今年试种一行字','燕尾夹','2023-08-17 11:51',
    '礼堂要摆小书架，先把那本绿皮的找回来好不好？我给它留了一掌宽。书里挑一页夹好，我就照着那一页，在边上摆一只茶叶罐。书架上的第一行字，想等它长出来。',{
      tags:'逆光社 西门 放映室 西窗 书架 菜书 一扇窗的菜地 旧书 书市',
      links:[['bkfBag-6','书刚带到西门'],['bkfThin','我借书那天的笑话']]});
  sill('阿卷的同桌','2023-08-17 11:58','我桌上有两把尺。谁说的一掌宽？换燕尾夹来比，恐怕还得把小指侧过来。');
  sill('青豆尖','2023-08-17 12:06','茶叶罐我来出。空的好几个，盆里的还不许人挪。');
  sill('发条司机','2023-08-17 12:15','有两只一样大的，给我留一只。闹钟里跑出来的小弹簧已经绕上铅笔尖了。');
  sill('','2023-08-17 12:23','借根铅笔也好。给晚报那条来信写两行，别让人家以为我们用书垫了这么久。',[['bkfError','原来的手记']]);
  sill('小半卷','2023-08-17 12:31','先把窗边那本字典给我递过来。找「葱」字，字大一点我要照着写，别把当中的点给丢了。');

  const market=page('bkfMarket','press','西门二手书市 · 夹好一页来换书','页脚注','2023-08-17 12:40',
    '替逆光社换回《一扇窗的菜地》。桌上有本多出来的《一尺花布》，拿上就能走。每个摊主都肯换，先翻到人家想看的那页，夹上书签。想换回来，到我这儿退一笔就是。',{
      board:'周末小集',tags:'旧书市 西门书市 二手书市 二手书摊 旧书摊 二手书 二手书巿 二首书市 旧书巿 二手书市场 旧书交易 旧书交换会 书市时间 换书会 换书 换铁盒 以书换书 图书交换 旧书交换 夹页 夹叶 翻书 旧书市场 借书 书签',
      detail:'书市服务桌　逆光社放映室楼下　8 月 17 日\n书市时间　13:00 至 17:30，沿墙摆三摊。\n只带一本书上路。手里的书夹好一页，跟摊上那册交换。换来的书归你带走，到下一摊接着换。按倒过来的顺序能退回以前换过的书。\n到了绿皮书，抽出里头折成小船的半张纸。给晚报核过题名，再替西窗挑一页。摊主给你留原稿，不收钱。',
      links:[['bkfSill','西窗上的空位'],['bkfError','帮晚报核一行题目'],['bkfFair','当年的圆戳']]});
  market('车圈儿','2023-08-17 12:45','雨一大，报袋张着嘴。我要找个带翻盖的，挂在车把横梁上，落雨也能跑。');
  market('青豆尖','2023-08-17 12:48','花盆怎么在篮子里站稳？今早一颠，土散了一地，车子刹得住，土还往前走。');
  market('线疙瘩','2023-08-17 12:55','我有一口袋叶子。带点筋脉的都行，最好给我看一眼怎么拓到布上。');
  market('','2023-08-17 13:11','摊主还给你报了一遍。不用在底下排队，楼上的柜台已经开了。');
  market('三块五','2023-08-17 13:27','我去报亭拿张空白价目表。拿书换书不要钱，那张表不写字就能交差。');
  market('燕尾夹','2023-08-17 13:39','翻到有菜那两页随便留一页给我。另一页也别折角，下回换着种。');

  const dark='#3c3033',rust='#ab412d',red='#d45132',gold='#ebb353',butter='#ffdf8d',
    china='#fef1c6',white='#fff9df',spruce='#1c574e',leaf='#5c933c',newLeaf='#a1c957',
    sea='#43818b',mist='#8bcbd1',blue='#345570',clay='#b07343',sand='#dfb977';
  function sprig({line,dot},x,y,tall,flower=false){
    line(x,y,x-1,y-tall,spruce,2);
    for(let k=0;k<3;k++){
      const side=k%2?1:-1,h=y-tall+2+Math.round(tall*k/4);
      dot(x+side*5,h,5,3,spruce);dot(x+side*5,h-1,4,2,k===2?newLeaf:leaf);
      line(x,h+3,x+side*6,h-1,spruce);
    }
    if(flower){
      dot(x-2,y-tall-2,4,3,rust);dot(x+2,y-tall-2,3,3,rust);
      dot(x-2,y-tall-3,3,2,white);dot(x+2,y-tall-3,2,2,white);
      dot(x,y-tall,2,1,gold);
    }
  }
  function tin({box,dot},x,y,w,h){
    box(x,y,w,h,dark);box(x+1,y+1,w-2,h-2,spruce);
    box(x+2,y+2,2,h-5,leaf);box(x+1,y+h-3,w-2,1,gold);
    dot(x+Math.floor(w/2),y,Math.floor(w/2),2,dark);box(x,y,w,1,clay);
    box(x+5,y+4,w-10,Math.max(2,h-9),butter);
  }
  function rim({dot,line},x,y,R){
    dot(x,y,R,R,dark);dot(x,y,R-2,R-2,china);dot(x,y,R-3,R-3,sea);
    dot(x,y,R-4,R-4,butter);
    for(let d=-1;d<=1;d++){
      line(x+(R-4)*d,y-(R-4),x-(R-4)*d,y+R-4,sea);
      line(x-(R-4),y+(R-4)*d,x+R-4,y-(R-4)*d,sea);
    }
    dot(x,y,3,3,dark);dot(x,y,2,2,red);
  }
  function bookIcon({box,line},x,y,color){
    box(x,y,17,21,dark);box(x+1,y+2,15,18,china);box(x+1,y+1,15,17,color);
    line(x+3,y+1,x+3,y+17,dark);box(x+5,y+4,9,5,white);box(x+6,y+6,7,1,dark);
  }
  const avatars=[
    g=>{tin(g,7,12,18,15);g.dot(16,9,6,4,spruce);g.dot(15,8,5,3,newLeaf);g.box(12,7,3,1,white)},
    g=>{g.line(11,28,18,3,clay,2);g.line(12,28,19,3,gold);sprig(g,16,28,18);g.line(15,11,22,6,spruce);g.line(22,6,21,9,spruce)},
    g=>{g.box(4,4,24,24,dark);g.box(6,6,20,20,sea);g.box(7,7,18,9,mist);g.box(16,6,2,20,china);sprig(g,14,26,15,true)},
    g=>{rim(g,15,16,12);g.dot(23,8,5,4,rust);g.dot(23,8,4,3,red);g.dot(23,8,2,2,butter)},
    g=>{const {box,line,poly}=g;box(4,9,24,17,dark);box(5,10,22,15,sea);box(7,18,18,5,mist);poly(dark,[4,10,8,3,26,6,28,11,12,16]);poly(china,[5,10,9,4,25,7,26,11,12,15]);line(9,6,21,8,blue);line(9,8,16,9,blue);box(11,15,4,5,rust)},
    g=>{g.box(3,23,26,4,dark);g.box(4,24,24,1,white);g.dot(15,16,11,10,dark);g.dot(15,16,10,9,spruce);g.dot(14,14,8,7,leaf);g.dot(12,11,4,1,white);g.line(23,18,27,12,dark,2);g.box(25,10,5,4,red);g.box(6,21,18,1,butter)},
    g=>{bookIcon(g,6,6,red);g.poly(china,[17,7,22,7,22,12]);g.line(16,7,22,13,dark);g.box(13,4,4,7,blue)},
    g=>{bookIcon(g,7,5,spruce);g.box(12,15,4,14,red);g.box(18,15,4,12,gold);g.box(11,28,2,2,red);g.box(21,26,2,2,gold)},
    g=>{const {line,poly,box}=g;box(4,19,24,8,white);line(6,24,22,24,sea);poly(dark,[5,21,7,14,22,2,28,7,12,20]);line(10,16,24,5,gold,3);line(11,19,26,6,red);poly(sand,[6,20,8,15,12,18]);box(5,20,2,2,dark)}
  ];
  ['青豆尖','车圈儿','页脚注'].forEach((name,i)=>Q.people[name].avatars.forEach((label,j)=>{
    Q.portrait(label.slice(5),avatars[i*3+j]);
  }));

  // 四本书都有封面和两处摊主做了记号的内页。按摊主留下的页码翻阅。
  const books=[
    ['一尺花布','红格书衣','领口边的碎布也够裁一只小袋。挑狭长的，短边有毛口也不要紧。',
      [6,'藏一枚顶针','取布角沿斜边卷，窄的一头收住，宽的一头穿上细绳。长不过一截指头。','图一　藏在袖口的小布袋'],
      [18,'给车把缝报袋','后片比前片多裁一掌，翻过来遮住袋口。两头各缝一双带子，系在横梁上，报纸上的字就不怕花。','图二　下雨也能送报的翻盖']],
    ['单车逛花市','湖蓝书衣','旧车驮花，一路招蜂。前筐一盆，后架两盆，最矮的一盆放前面。',
      [12,'让花盆坐稳','在篮底铺两层旧纸板，沿盆底画圈，上层挖去中间一块。把盆嵌进去，再绑牢底板。','图三　筐底下的圆座'],
      [34,'给车铃别朵花','从旧广告上剪下两圈花瓣，大小错开，缠在铃铛边上。打铃时看它跟不跟着点头。','图四　报纸做的风信子']],
    ['树叶的影集','杏黄书衣','同一棵树，早晨捡的叶子和傍晚的放在一块儿。画之前，先拿指头摸一摸背面。',
      [8,'纸上描边','用书脊压住叶柄，铅笔沿叶缘走一圈。松开手，锯齿边上留一道铅灰。','图五　沿叶尖走的线'],
      [26,'把叶脉拓到布上','有筋的那面薄薄抹一层颜料，朝下贴好。垫张旧报轻按，捏住叶柄，慢慢揭起来。','图六　蓝布上的白叶脉']],
    ['一扇窗的菜地','绿皮旧本','小书上的圆戳，贴着目录里一个「葱」字。书角褐色，旧折缝里有半张招新单。',
      [14,'窗沿一排葱','做面剩下的葱根别扔，栽进细长的盒子，靠窗排齐。等它冒起绿尖，在盒沿写下今天几号。','图七　把葱排成一行字'],
      [32,'豆子会爬楼','一只茶叶罐，两个底孔，三根筷子。沿筷子横着系几道棉绳，豆苗能选一条自己喜欢的路。','图八　要开白花的小豆包']]
  ];
  const stalls=[
    ['车圈儿','想找挂在车把上、雨天不进水的报袋。','十八页，给车把做个翻盖。这回报送到手，字还在纸上。'],
    ['青豆尖','想知道花盆在自行车筐里怎么坐得稳。','十二页的圆座正好。我有一沓过时的海报，带回去给盆量一量脚。'],
    ['线疙瘩','要把叶脉照原样拓在一块布头上。','二十六页，筋朝下！来，书你带走，里面有条纸船，先别让它翻了。']
  ];
  const correct=[2,1,2];
  const W=180,H=105;
  function draw(c){
    const g=art(c,W,H),{box:b,line:l,dot:d,poly:p,star,wire}=g;
    const k=c.dataset.bkf;
    function pot(x,y){
      p(dark,[x-15,y,x+15,y,x+11,y+20,x-11,y+20]);
      p(red,[x-13,y+1,x+13,y+1,x+9,y+18,x-9,y+18]);
      b(x-16,y,33,6,dark);b(x-15,y+1,31,4,gold);b(x-9,y+6,3,9,gold);
    }
    function bigLeaf(x,y,size,edge,core,vein){
      const path=[0,1, -9,-3, -17,-13, -14,-14, -16,-22, -12,-22, -11,-30, -8,-29, 0,-42, 8,-29, 11,-30, 12,-22, 16,-22, 14,-14,17,-13,9,-3];
      const v=(u,z)=>u.map((n,i)=>(i%2?y:x)+Math.round(n*z));
      p(edge,v(path,size));p(core,v(path,size*.88));l(x,y+7,x,y-size*38,vein);
      for(let i=0;i<4;i++)for(const s of [-1,1])l(x,y-size*(4+6*i),x+s*(13-2*i)*size,y-size*(14+6*i),vein);
    }
    function scene(){
      b(0,0,W,H,blue);b(1,1,W-2,H-2,mist);
      for(let y=1;y<56;y+=3)b(1,y,W-2,1,y>35?'#fcd698':'#a9dcd0');
      d(132,30,14,14,china);d(132,30,11,11,butter);
      for(let i=0;i<18;i++){
        const x=i*11,h=10+i*i%22;
        b(x,69-h,13,h,i%3?sea:blue);b(x,68-h,13,2,dark);
        for(let a=0;a<h-5;a+=6)for(let z=0;z<2;z++)b(x+3+z*5,72-h+a,2,3,(a+i+z)%3?blue:butter);
      }
      b(0,66,W,39,sea);wire(29,71,66,71,3,china);wire(81,76,144,74,2,butter);
      for(let x=0;x<180;x+=44){b(x,0,5,83,dark);b(x+1,1,2,81,clay);b(x+3,1,1,81,sand)}
      b(0,0,W,6,dark);b(1,4,W-2,1,butter);b(0,79,W,26,clay);b(0,78,W,3,dark);
      b(0,81,W,7,sand);b(0,92,W,2,dark);b(0,94,W,2,gold);
      for(const [x,y,w,col] of [[20,78,61,rust],[23,72,62,blue],[28,66,58,spruce]]){
        b(x,y,w,7,dark);b(x+1,y+1,w-2,5,col);b(x+7,y+2,w-10,3,china);b(x+3,y+1,1,5,butter);
      }
      b(37,64,6,17,red);b(38,79,4,3,red);
      if(k==='yard1'){
        b(101,66,61,20,dark);b(102,69,59,15,spruce);b(103,76,56,3,gold);
        for(let i=0;i<8;i++){
          const x=107+i*7,h=21+(i*i+1)%23;
          d(x,66,3,4,china);l(x,65,x-3,65-h,spruce,2);l(x+1,63,x+4,62-h,leaf,2);l(x,62,x,60-h,newLeaf);
        }
      }else{
        tin(g,111,65,32,22);
        l(120,64,110,14,clay,2);l(135,66,145,18,clay,2);
        wire(112,24,143,24,3,china);wire(115,37,142,37,3,china);
        sprig(g,124,64,41,true);sprig(g,136,66,28,true);
      }
      b(9,4,1,27,dark);b(7,29,5,4,rust);
      return;
    }
    if(k.startsWith('yard')){scene();return}
    b(0,0,W,H,china);
    for(let j=2;j<104;j+=4)for(let i=j%5;i<180;i+=9)b(i,j,1,1,'#e8d6a9');
    b(3,3,174,1,sand);b(3,H-5,174,1,sand);
    if(k==='slip'||k==='ship'||k==='stamp'){
      b(0,0,W,H,sea);
      for(let x=0;x<W;x+=5)l(x,0,x+17,H-1,'#578d93');
      b(10,12,158,87,dark);b(8,8,158,87,china);b(12,12,150,79,spruce);b(14,14,146,75,white);
      for(let y=15;y<91;y+=8)b(8,y,2,2,sea);
      b(86,9,1,85,sand);b(87,9,1,85,white);
      for(let y=16;y<88;y+=3)b(88,y,1,1,clay);
      if(k==='stamp'){
        for(const [x,y,w,col] of [[25,26,46,rust],[27,34,37,rust],[100,25,43,blue],[100,30,28,blue],[100,36,38,blue]])b(x,y,w,2,col);
        // 原纸背面的比较图。圆形换书戳两年后才盖在书的目录上。
        b(22,76,130,1,dark);
        b(27,66,43,10,dark);b(28,67,41,8,spruce);b(34,68,34,6,butter);
        b(45,67,6,13,rust);b(47,67,2,10,red);
        b(104,40,42,36,dark);b(106,42,38,32,blue);
        b(107,42,36,27,sea);b(109,43,2,25,mist);
        b(102,40,46,7,dark);b(103,41,44,4,sand);
        b(116,51,19,15,china);b(117,52,17,13,rust);d(125,58,5,4,butter);
        b(82,40,1,36,clay);b(97,40,1,36,clay);
        for(let y=40;y<=76;y+=9){b(78,y,5,1,clay);b(97,y,5,1,clay)}
        l(34,57,52,57,red,2);l(47,53,52,57,red,2);l(47,61,52,57,red,2);
        return;
      }
      for(let i=0;i<3;i++)wire(25+i*5,76+i*3,142-i*6,76+i*3,2,mist);
      p(dark,[29,54,82,62,137,49,116,74,52,74]);
      p(blue,[32,56,81,63,134,51,115,72,53,72]);p(sea,[32,56,82,63,115,72,53,72]);
      p(butter,[81,20,87,58,126,51]);p(red,[79,27,51,53,82,59]);
      sprig(g,84,61,29,true);l(84,61,81,20,clay);l(81,20,97,21,rust,2);
      d(40,34,9,9,gold);d(40,34,6,6,butter);
      if(k==='slip'){b(18,63,16,16,rust);b(20,65,12,12,china);pot(144,29)}
      else{p(sand,[112,89,158,49,162,92]);l(112,89,158,49,clay,2);b(18,16,34,2,leaf)}
      return;
    }
    const n=Math.floor(+k/3),page=+k%3,cover=[red,sea,gold,spruce][n];
    if(!page){
      d(90,89,51,6,sand);b(58,9,68,86,dark);b(57,8,67,86,dark);b(58,9,65,83,white);
      b(54,5,68,84,dark);b(56,6,64,81,cover);b(59,7,2,78,china);b(63,6,1,81,dark);
      b(70,12,44,17,china);b(71,13,42,15,clay);b(72,14,40,13,white);
      const glyphs=[
        ['000100000','111111111','001000000','010010000','101111110','001010010','001010010','001010110','000010000'],
        ['000100000','111111111','001000000','010010000','011111110','000010000','111111111','000010000','000010000'],
        ['000000100','000000100','111100100','100111111','100100100','100100100','111100100','000000100','000000100'],
        ['001000100','111111111','001000100','000111110','111000001','010010010','111111111','001010100','110010011']
      ];
      for(const [y,row] of glyphs[n].entries())for(let x=0;x<9;x++)if(row[x]==='1')b(88+x,16+y,1,1,dark);
      b(74,20,10,1,rust);b(101,20,9,1,rust);
      if(n===0){for(let y=35;y<81;y+=8)b(70,y,43,3,butter);for(let x=73;x<115;x+=8)b(x,34,3,46,china);b(73,42,35,20,blue);l(73,43,89,52,white,2);l(89,52,106,43,white,2)}
      if(n===1){rim(g,91,59,21);sprig(g,91,57,18,true)}
      if(n===2)bigLeaf(91,76,1.03,spruce,leaf,butter);
      if(n===3){d(90,52,19,20,leaf);d(90,52,17,18,butter);tin(g,76,63,30,18);sprig(g,90,63,22,true);p(clay,[115,79,120,74,120,86,110,86])}
      b(108,83,6,15,rust);b(109,83,1,13,red);
      return;
    }
    if(n===0){
      if(page===1){
        b(28,20,43,55,rust);b(30,22,39,51,red);
        for(let i=0;i<4;i++){b(33+i*9,22,2,51,butter);b(30,27+i*12,39,2,china)}
        l(32,70,67,24,blue,2);d(120,61,25,25,dark);d(120,60,23,24,blue);
        p(sea,[96,32,144,32,137,62,103,62]);wire(99,40,141,40,3,butter);
        for(let i=0;i<3;i++)b(109+8*i,24,3,21,blue);
      }else{
        b(15,25,148,6,dark);b(18,26,137,2,mist);b(29,31,14,9,clay);b(135,30,14,10,clay);
        for(let x=16;x<166;x+=15)l(x,7,x-5,17,mist);
        b(38,33,101,55,dark);b(41,35,95,50,rust);b(44,57,88,25,red);
        for(let x=48;x<134;x+=12)b(x,56,3,26,gold);
        p(dark,[38,32,139,32,139,55,87,70,38,56]);p(gold,[41,35,136,35,136,53,87,67,41,54]);
        for(const x of [49,125]){b(x,22,8,26,blue);b(x+1,23,2,23,mist)}
        b(82,61,11,13,blue);d(87,68,2,2,butter);
      }
    }else if(n===1){
      if(page===1){
        b(21,55,138,33,blue);b(24,58,132,27,sea);
        for(let x=26;x<155;x+=8)b(x,57,2,28,china);
        b(19,51,142,6,dark);b(21,52,138,3,gold);d(87,50,31,5,spruce);pot(87,29);sprig(g,87,29,14);
        l(110,24,133,24,rust,2);l(134,25,134,45,rust,2);l(134,45,127,38,rust,2);l(134,45,141,38,rust,2);
      }else{rim(g,85,54,38);sprig(g,119,65,38,true);sprig(g,57,51,19,true)}
    }else if(n===2){
      if(page===2){b(26,14,128,77,blue);b(31,18,118,68,sea);bigLeaf(89,75,1.24,china,mist,white);bigLeaf(52,73,.8,white,sea,china)}
      else{bigLeaf(68,76,1.35,spruce,leaf,butter);l(97,70,140,22,dark,7);l(98,70,140,23,gold,4);l(95,78,103,67,dark,2)}
    }else if(page===1){
      b(29,68,120,23,clay);b(33,72,112,14,gold);b(26,63,126,7,rust);
      for(let i=0;i<6;i++){
        const x=45+i*17,y=17+i*i%19;d(x,60,5,6,white);l(x-1,59,x-7,y+6,spruce,3);l(x+1,58,x+4,y+2,leaf,3);l(x-1,53,x-2,y-3,newLeaf,2);
      }
    }else{
      tin(g,62,61,59,30);
      for(const x of [72,90,108])l(x,61,x,15,clay,2);
      for(let i=0;i<3;i++)wire(72,21+i*14,108,21+i*14,4,spruce);
      sprig(g,73,63,29,true);sprig(g,90,61,46,true);sprig(g,112,60,17);
    }
  }
  Q.covers.bkfFold=()=>Q.coverCanvas('data-bkf="slip"',W,H);

  const valid=(v,n,lo=0)=>Number.isInteger(v)&&v>=lo&&v<=n;
  const clip=(v,n,lo=0)=>valid(v,n,lo)?v:lo;
  function read(){
    const x=S.tasks.bkf||{},step=clip(x.step,3);
    const opened=books.map((_,i)=>clip(x.opened?.[i],2)),tag=books.map((_,i)=>clip(x.tag?.[i],2));
    const seen=step===3&&x.seen===true,side=step===3?clip(x.side,2):0;
    const planted=seen&&Array.isArray(x.planted)?[...new Set(x.planted.filter(n=>n===1||n===2))]:[];
    // 葱苗、豆架各收一张回条。翻旧回条时不改晚报的首份补注。
    const days=Q.postDays(x.days,planted);
    return {step,opened,tag,side,seen,planted,done:planted.length>0,
      days,noteDay:planted.length?Q.recordedDay(x.noteDay):undefined,
      claim:seen?clip(x.claim,1,-1):-1,corner:!!x.corner};
  }
  const picture=(type,title)=>`<canvas width="${W}" height="${H}" role="img" data-bkf="${type}" aria-label="${title}"></canvas>`;
  const row=(...parts)=>`<div class="bkfRow">${parts.join('')}</div>`;
  const key=(name,label,v='',on=null,cl='tool',extra='')=>b('bkf'+name,label,v,cl,
    (on===null?'':'aria-pressed="'+on+'" ')+extra);
  const back=()=>a('bkfMarket','去西门换书');
  const pageInfo=(i,p)=>p?books[i][p+2]:null;
  const edge=(i,p)=>p?'第 '+pageInfo(i,p)[0]+' 页':'封面';
  const strip=s=>`<div class="bkfStrip">${books.map(([name],i)=>`<span class="${s.step===i?'bkfHeld':''}">${s.step===i?'手里':i<s.step?'已换出':'在摊上'} · ${name}</span>`).join('')}</div>`;
  function shelf(s){
    return `<div class="bkfShelf" role="group" aria-label="书摊上的四本书">${books.map(([title,cover],i)=>
      `<span aria-current="${s.step===i}" class="${i<s.step?'bkfGiven':''}">${picture(i*3,cover+'《'+title+'》'+(i<s.step?'，已换出':i===s.step?'，手里这本':'，在摊上'))}</span>`
    ).join('')}</div>`;
  }
  function bookLeaf(i,p,mark,open){
    const bk=books[i],f=pageInfo(i,p),note=f?f[3]:bk[1];
    return `<div class="bkfSpread" aria-hidden="${p!==open}">
      <div class="bkfLeft">${picture(i*3+p,note)}<small>${note}</small></div>
      <div class="bkfRight">
        ${mark&&p===mark?'<i class="bkfThread" aria-label="书签"></i>':''}
        ${f?`<small>${edge(i,p)}</small>`:''}
        <b>${f?f[1]:'目录'}</b>
        <div>${f?f[2]:bk[2]}</div>
        ${!p?`<div class="bkfIndex">${bk.slice(3).map(([n,t])=>`<span>${n}　${t}</span>`).join('')}</div>`:''}
      </div>
    </div>`;
  }
  function spread(s){
    const i=s.step,p=s.opened[i],mark=s.tag[i];
    const tab=[0,1,2].map(n=>key('Turn',edge(i,n),n,n===p,'bkfLeaf',
      'aria-label="翻到'+edge(i,n)+(n?'，'+pageInfo(i,n)[1]:'')+'"')).join('');
    return `<div class="bkfRead" role="group" aria-label="书摊借读本">
      <div class="bkfTab">${tab}</div>
      <div class="bkfBook">${[0,1,2].map(n=>bookLeaf(i,n,mark,p)).join('')}</div>
      ${row(key('Prev','‹ 前一页'),key('Next','翻一页 ›'),key('Tag',p&&p===mark?'取下书签':'夹在这页','',!!p&&mark===p,'bkfPin'))}
      ${mark?`<div class="bkfLabel">书签　${edge(i,mark)}　${pageInfo(i,mark)[1]}</div>`:''}
    </div>`;
  }
  const customer=s=>valid(here().bkfPeer,2,s.step)?here().bkfPeer:s.step;
  function trade(s){
    if(Q.compactReading()){
      const who=customer(s),[person]=stalls[who];
      const others=stalls.map(([name],i)=>i<s.step?'':key('Ask',name,i,i===who,'tool','aria-label="问问'+name+'"')).join('');
      const offers=s.tag[s.step]?stalls.map(([name],i)=>i<s.step?'':key('Trade','跟'+name+'换',i+1)).join(''):'';
      return `<aside class="bkfStalls bkfNearby">
        <div class="bkfRow" role="group" aria-label="问问摊主">${others}</div>
        <div class="bkfAsk">${a(Q.people[person].id,person)}　《${books[who+1][0]}》<span>${stalls[who][1]}</span></div>
        ${offers?row(offers):''}
      </aside>`
    }
    return `<div class="bkfStalls">
      ${stalls.map(([person,need],k)=>`<div class="bkfOwner${k<s.step?' bkfPast':''}">
        <div>${a(Q.people[person].id,person)}　<small>${k<s.step?'已换得《'+books[k][0]+'》':'《'+books[k+1][0]+'》'}</small></div>
        ${k<s.step?'':`<div>${need}</div>${key('Trade','换书',k+1,null,'tool','aria-label="跟'+person+'换书"')}`}
      </div>`).join('')}
    </div>`;
  }
  function insert(s){
    const back=s.side===2;
    return `<div class="bkfInsert">
      <b>夹页　·　${!s.side?'书缝里露出一角':back?'背面铅笔记':'正面豆苗图'}</b>
      ${s.side?picture(back?'stamp':'slip',back?'一指厚的绿书，四指高的铁盒':'纸船、豆芽和歪倒的花盆'):''}
      <div>${!s.side?'一道折痕从豆荚中间穿过去。':back?
        '〇八年八月廿一　书一指多厚，盒四指高。书还我，铁盒没动。方印旁边的小船，是给豆包画的。　青豆尖':
        '歪了的方印是一只花盆。折起来的纸船上，青豆尖写了「小豆包」，纸边还有「铅笔」两个字。'}</div>
      ${row(key('Open',!s.side?'抽出夹页':back?'翻回豆苗图':'翻到纸背','',null,'primary'),a('bkfFold','对照当年的照片'))}
    </div>`;
  }
  function proof(s){
    const give=s.planted.includes(s.tag[3])?'看'+edge(3,s.tag[3])+'回条':s.done?'给西窗换一页':'把书送到西窗';
    return `<div class="bkfStalls">${insert(s)}
      <div class="bkfCopy"><b>晚报补注　／　请替西门选一行</b>
        ${row(key('Claim','替下铁盒，垫了七年',0,s.claim===0,'bkfPick'),
          key('Claim','只比过厚薄，书又带回家',1,s.claim===1,'bkfPick'))}
        ${row(a('bkfError','看那条读者手记'),a('mthGlass','核对桌脚清单'))}
      </div>
      ${row(key('Give',give,'',null,'primary'),s.done&&s.tag[3]!==s.planted[0]?a('bkfSill','看上回的留言'):'')}
    </div>`;
  }
  function hint(s){
    const current=s.opened[s.step],mark=s.tag[s.step];
    if(current&&mark&&current!==mark)return '书签仍在'+edge(s.step,mark)+'。要改到这页，按「夹在这页」。';
    if(s.step<3){
      if(!current&&!mark&&Q.compactReading()){
        const [person,need]=stalls[customer(s)];
        return person+'　「'+need+'」'
      }
      if(!mark&&current)return '选好就按「夹在这页」，再找摊主换书。';
      if(!mark)return ['翻翻书，哪一页能帮车圈儿挡雨？','翻翻书，怎么让花盆在车筐里坐稳？','翻翻书，怎么把叶脉留在布上？'][s.step];
      return '书签夹好了。哪位摊主用得着这页？';
    }
    if(!s.seen)return '绿皮书到了。抽出夹页翻到背面，看看方印旁边的小字。';
    if(s.claim!==1)return '旧书没说谎。摊开夹页，帮晚报选一行补注。';
    if(s.planted.length===2)return '两种都种过了。夹好想看的那页，就能翻出那张回条。';
    if(s.planted.includes(mark))return '西窗收下了'+edge(3,mark)+'。想换个种法，翻到'+edge(3,3-mark)+'重新夹好。';
    if(!s.tag[3])return '题目核过了。两页种法都能用，夹一页送去放映室。';
    return '西窗留给你。夹在'+edge(3,s.tag[3])+'，送过去就照着那一页摆。';
  }
  function guestShelf(s){
    const notices=['服务桌出借','车圈儿','青豆尖','线疙瘩'];
    const display=books.map(([name,cover],i)=>'<div>'+picture(i*3,cover)+'<b>《'+name+'》</b><small>'+notices[i]+'</small></div>').join('');
    return '<section class="bkfBox"><div class="bkfTitle"><b>西门书市　·　开摊时的四本书</b></div><div class="bkfGuest">'+display+'</div></section>'+windowNote(s);
  }
  function marketDesk(s){
    return `<section class="bkfBox bkfMarket${s.opened[s.step]||s.tag[s.step]?' bkfReading':''}" data-book="${s.step}">
      <div class="bkfTitle"><b>手里《${books[s.step][0]}》</b>${here().bench==='bkf'?shelf(s):''}<small>已换 ${s.step} / 3</small></div>
      <div class="bkfMsg" role="status">${hint(s)}</div>
      <div class="bkfWork">${spread(s)}${s.step===3?proof(s):trade(s)}</div>
      ${row(s.step&&!s.done?key('Undo','退回上一笔'):'',a('bkfThin','查礼堂借书帖'),a('bkfRain','看雨夜的买卖'))}
      <details><summary>四本书的去向与退换</summary>
       ${strip(s)}
       <small>左右键翻页。一本换一本。${s.done?'书已送到西窗，仍可借阅和改夹另一页。':'送到西窗前，可以按相反的次序退换。'}</small>
      </details>
    </section>`;
  }
  const returns=[
    ['燕尾夹','我把剩下的葱根栽成一排。小半卷来看我写的「葱」，数完上面的笔画，又数了一回下面的根，说我两个地方都漏了点。'],
    ['青豆尖','把从前画的那张小船放旁边了。往后豆苗爬到哪儿，由它自己挑。你来西门千万别站在窗子底下，我那根晾衣绳还在。']
  ];
  function windowNote(s){
    if(!s.done)return S.guest?'':row(back());
    const n=s.planted[0],[who,text]=returns[n-1];
    return `<section class="bkfBox">
      <div class="bkfTitle"><b>放映室西窗　·　${pageInfo(3,n)[1]}</b><small>${Q.postDate(s.days[n])}　${edge(3,n)}</small></div>
      <div class="bkfReward">${picture('yard'+n,n===1?'折叠书架上排着一行葱':'西窗边茶罐上方开出白豆花')}<div>
        <small>收书回条　／　${who}　·　窗台布置图</small><div>${text}</div>
        ${S.guest?'':row(...s.planted.map(v=>key('Swap',v===1?'看葱苗':'看豆架',v,v===n)),a('bkfMarket','改夹另一页'))}
      </div></div>${row(a('bkfError','查看晚报补注'),a('mthSlip-5','告诉燕尾夹，书回来了'))}
    </section>`;
  }
  function echo(id,s){
    if(!s.done)return '';
    const n=s.planted[0];
    if(id==='bkfError')return `<div class="bkfMargin">
      <b>西门书市补注　／　${Q.postDate(s.noteDay)}　向晚</b>
      <div>这册书拿到礼堂比过厚薄，当天由青豆尖带回。小花盆的方印盖在夹页上。七年后从检票桌底下取出来的，是铁皮饼干盒。</div>
      <div class="bkfChain">${a('bkfFair-6','2010　车圈儿的圆戳')}${a('bkfRain-4','2019　页脚注收书')}${a('bkfBag','2020　线疙瘩的布袋')}${a('bkfSill','2023　放映室西窗')}</div>
    </div>`;
    const words={
      'mthSlip-5':'燕尾夹　「回来答自己当年那句。不看的书一本也没有，大家抢着看呢。现在轮到我了。」',
      'winThread-4':'线疙瘩　「书皮给它系了活扣。送到西窗那天，绳头上还挂着一小片白叶子。」',
      bkfThin:'青豆尖　「这回比的是书架。茶罐摆进去，空出一指多宽，正够塞这本。」'
    };
    return `<div class="bkfSmall">${picture('yard'+n,n===1?'西窗种葱的布置图':'茶罐豆架的布置图')}<div>
      <small>西门旧书市　·　${Q.postDate(s.noteDay)}</small><div>${words[id]}</div>
      ${a('bkfSill','看西窗的回条 · '+pageInfo(3,n)[1])}
    </div></div>`;
  }
  function photo(s){
    const open=S.guest||s.corner;
    return `<div class="bkfPhoto">${picture(open?'slip':'ship',open?'方盆红印旁，折痕两边有船帆和豆苗':'纸船图右下角还有一层折痕')}
      <div>${open?'小光圈　「那块方的带个盆沿，油墨没干就倒着按上去了。」':'右下角让包月饼的纸压住了一截。'}</div>
      ${row(S.guest?'':key('Corner',open?'压回纸角':'掀开压着的纸角','',open),a('bkfRain','看雨天的书摊'),back())}</div>`;
  }

  function report(text){
    const area=paper.querySelector('.bkfMsg');
    if(!area)return;
    area.textContent=text;
    const bound=paper.getBoundingClientRect(),pos=area.getBoundingClientRect();
    if(pos.bottom<bound.top||pos.top>bound.bottom)notify(text);
  }
  function showBook(){
    const book=paper.querySelector('.bkfRead');
    if(!book)return;
    const title=paper.querySelector('.bkfTitle').getBoundingClientRect().top;
    const view=book.getBoundingClientRect();
    const y=Math.max(title,Math.min(view.top,view.bottom-paper.clientHeight+14));
    paper.scrollTop+=y-paper.getBoundingClientRect().top-6;
  }
  // 只在新开书摊时找回手里的书。原楼定位、历史回退和读档沿用各自的浏览位置。
  const visited=new WeakSet();
  function resumeBook(v){
    if(S.hidden||S.guest||visited.has(v)||!['bkfMarket','bkfSill'].includes(v.id))return;
    visited.add(v);
    if(v.anchor||v.top||v.hits?.length||!S.tasks.bkf)return;
    const s=read();
    if(v.id==='bkfMarket'){
      if(s.step||s.opened[0]||s.tag[0])showBook();
    }else if(s.done)paper.querySelector('.bkfBox')?.scrollIntoView({block:'start'});
  }
  function slide(s,newPage,btn){
    if(!valid(newPage,2))return;
    const book=btn.closest('.bkfRead');
    if(!book)return;
    const y=book.getBoundingClientRect().top,marked=newPage>0&&s.tag[s.step]===newPage;
    s.opened[s.step]=newPage;
    const tabs=book.querySelectorAll('.bkfLeaf');
    tabs.forEach((tab,n)=>tab.setAttribute('aria-pressed',n===newPage));
    book.querySelectorAll('.bkfSpread').forEach((page,n)=>page.setAttribute('aria-hidden',n!==newPage));
    const pin=book.querySelector('.bkfPin');
    pin.textContent=marked?'取下书签':'夹在这页';
    pin.setAttribute('aria-pressed',marked);
    paper.querySelector('.bkfMsg').textContent=hint(s);
    // 提示换行也不让手下的翻页键挪位。只更新借读本，保留焦点和原帖。
    paper.scrollTop+=book.getBoundingClientRect().top-y;
    book.closest('.bkfMarket').classList.toggle('bkfReading',!!newPage);
    if(btn.dataset.act==='bkfTurn'&&document.activeElement===btn)tabs[newPage].focus({preventScroll:true});
    S.tasks.bkf=s;persist();
  }
  function closeOrder(s){
    if(!s.seen)return report('夹页只看一面还不够。请抽出来，翻到纸背。');
    if(s.claim!==1)return report(s.claim===0?'要是那年换走了，七年后谁又从桌脚下拖出铁盒？看看铅笔记。':'晚报还缺一行补注。');
    if(!s.tag[3])return report('还没有给西窗留书签。先夹在你想送去的那一页。');
    const p=s.tag[3],again=s.planted.includes(p),first=!s.done;
    s.noteDay??=Q.playerDay();
    s.days[p]??=Q.playerDay();
    s.planted=[p,...s.planted.filter(x=>x!==p)];
    s.done=true;S.tasks.bkf=s;persist();go('bkfSill');
    notify(again?'翻出了西窗'+edge(3,p)+'的收书回条。':first?'西窗收下了书。燕尾夹给当年借书的楼补了句话。':'西窗换了一页，两张回条都留好了。');
  }
  function action(k,v,btn){
    if(!k.startsWith('bkf'))return false;
    if(S.guest)return true;
    const id=here().id,s=read(),n=Number(v),i=s.step,p=s.opened[i],mark=s.tag[i];
    if(k==='bkfCorner'&&id==='bkfFold'){
      s.corner=!s.corner;S.tasks.bkf=s;refresh();return true;
    }
    if(k==='bkfSwap'&&id==='bkfSill'&&s.planted.includes(n)){
      const focused=btn===document.activeElement;
      s.planted=[n,...s.planted.filter(x=>x!==n)];S.tasks.bkf=s;refresh();
      if(focused)paper.querySelector('[data-act=bkfSwap][data-val="'+n+'"]')?.focus({preventScroll:true});
      return true;
    }
    if(id!=='bkfMarket')return true;
    if(k==='bkfAsk'&&valid(n,2,i)){
      here().bkfPeer=n;
      const area=btn.closest('.bkfNearby'),person=stalls[n][0];
      if(!area)return true;
      area.querySelectorAll('[data-act=bkfAsk]').forEach(chip=>chip.setAttribute('aria-pressed',String(btn===chip)));
      area.querySelector('.bkfAsk').innerHTML=a(Q.people[person].id,person)+'　《'+books[n+1][0]+'》<span>'+stalls[n][1]+'</span>';
      paper.querySelector('.bkfMsg').textContent=person+'　「'+stalls[n][1]+'」';
      persist();return true
    }
    let msg='',top=false;
    if(k==='bkfPrev'||k==='bkfNext'||k==='bkfTurn'){
      slide(s,k==='bkfTurn'?n:(p+(k==='bkfNext'?1:2))%3,btn);return true;
    }
    if(k==='bkfTag'){
      if(p===0){report('封面上放不住书签。按「翻一页」读内页，或在上边挑页码。');return true}
      s.tag[i]=mark===p?0:p;
      msg=mark===p?'书签取下来了，书还在手里。':edge(i,p)+'夹好了　·　'+pageInfo(i,p)[1]+'。'+(i<3?'挑一位用得上的摊主。':'这页想放到西窗吗？');
    }else if(k==='bkfTrade'&&valid(n,3,1)&&n>i){
      if(!mark){report('先替摊主翻到想学的那一页，再按「夹在这页」。');return true}
      if(n!==i+1){
        const who=stalls[n-1];
        report(who[0]+'　「我等的不是这本。'+who[1]+'」　书签还在，问问'+stalls[i][0]+'。');return true;
      }
      if(mark!==correct[i]){
        report(stalls[i][0]+'　「书没拿错，不过'+['这个袋子只够装顶针。去找宽一点、有翻盖的那页。','铃铛上有花可以，车筐里的盆还得有个座。','铅笔只能描个轮廓。我想留住的是叶子背面一条条的筋。'][i]+'」　换好页再夹一次。');return true;
      }
      s.step++;msg=stalls[i][0]+'接过《'+books[i][0]+'》。「'+stalls[i][2]+'」';
      top=true;
    }else if(k==='bkfUndo'&&i>0&&!s.done){
      s.step--;s.side=0;s.seen=false;s.claim=-1;
      msg='和'+stalls[i-1][0]+'换回来了。书签还在原处。';top=true;
    }else if(i===3&&k==='bkfOpen'){
      s.side=s.side===1?2:1;
      if(s.side===2)s.seen=true;
      msg=s.side===2?'纸背那行字还在。从前比过的厚度，都写在这里了。':'纸背鼓出一道线。翻过去看个究竟。';
    }else if(i===3&&k==='bkfClaim'&&valid(n,1)){
      if(!s.seen){report('这行话得跟夹页对一对。先把纸船抽出来，翻到背面。');return true}
      s.claim=n;msg=n===0?'若真垫了七年，车圈儿怎么在二〇一〇年就从书市带走了它？再选一回。':hint(s);
    }else if(i===3&&k==='bkfGive'){
      closeOrder(s);return true;
    }else return true;
    const focused=btn===document.activeElement,y=btn.getBoundingClientRect().top;
    if(top)delete here().bkfPeer;
    S.tasks.bkf=s;refresh();
    if(msg)report(msg);
    if(top)showBook();
    else if(k==='bkfTag')paper.scrollTop+=paper.querySelector('.bkfPin').getBoundingClientRect().top-y;
    if(focused){
      const target=top?'[data-act=bkfTurn][aria-pressed=true]':'[data-act="'+k+'"][data-val="'+v+'"]';
      const button=paper.querySelector(target);
      button?.focus({preventScroll:true});
      if(k==='bkfOpen')button?.scrollIntoView({block:'nearest'});
    }
    return true;
  }
  function flip(e){
    if(e.altKey||e.ctrlKey||e.metaKey||S.guest||!['ArrowLeft','ArrowRight'].includes(e.key))return;
    const button=e.target.closest('[data-act^="bkf"]');if(!button)return;
    const s=read(),n=s.opened[s.step];e.preventDefault();
    slide(s,(n+(e.key==='ArrowLeft'?2:1))%3,button);
  }
  Q.echoPlace('燕尾夹',tasks=>tasks.bkf?.done,'mthSlip-5','没垫桌脚的那本书，今天送到了西窗');
  Q.modules.push({
    block(r){
      switch(r.id){
        case 'bkfMarket':return S.guest?guestShelf(read()):marketDesk(read());
        case 'bkfFold':return photo(read());
        case 'bkfSill':return windowNote(read());
        case 'bkfError':case 'mthSlip-5':case 'winThread-4':case 'bkfThin':return echo(r.id,read());
        default:return '';
      }
    },
    action,after:resumeBook,
    hydrate(el){
      for(const c of el.querySelectorAll('canvas[data-bkf]'))draw(c);
      el.querySelector('.bkfRead')?.addEventListener('keydown',flip);
    }
  });
})();

