// 铁锚巷的雨天。街坊的照片是后来拍的，玻璃纸八角窗是放映社的做法。
(() => {
 'use strict';
 const A='拄伞过街',B='灯泡梨',C='落雨收衣',U='伞骨头',F='咸水阿芳',T='纸飞机',H='蓝瓷钉',M='酸梅姐',Z='向晚',K='小半卷',V='小港值班员';
 const page=(...args)=>Q.page(...args),say=(...args)=>Q.reply(...args);
 Q.people[A]={id:'umbRound',ico:'folder',sig:'收报的有一点私心，想把哪一角留给自己。',online:'送完最后一捆报上来歇歇',hobby:'剪圆纸，专留街边一小块图案',friends:[U,'三块五',B,C],avatars:['2009 手捏一片圆','2013 串在绳上的夹子','2022 纸板上晒报']};
 Q.people[B]={id:'umbPane',ico:'moon',sig:'玻璃上画了鱼，开窗别吓着它。',online:'玻璃擦透以后',hobby:'画商店橱窗，爱把雨点描得特别大',friends:[C,H,U,A],avatars:['2009 一盏梨子灯','2014 橱窗里画雨','2018 沾颜料的木梯']};
 Q.people[C]={id:'umbRoof',ico:'star',sig:'下来时把楼顶那扇小门带上呀。',online:'收衣服顺手拔下来的网线接好时',hobby:'楼顶晒书，跟人换一件不怕雨的东西',friends:[B,A,T,'雨檐'],avatars:['2013 两件条纹衫','2018 屋顶的半个彩虹','2022 玻璃纸折的船']};

 page('umbRound','home','圆的也能送，哥你别扔',A,'2009-03-20 18:33',
  '早班送报，七号桌要体育，八号桌要字谜。楼上小姑娘只要一只圆的。问她什么圆的，她拿钢尺一比，能盖住桌面那个疤就行。',
  {skin:'lemon',tags:'圆剪报 报童 送报纸 拄伞过街 旧剪报'});
 say('umbRound',B,'2009-03-20 18:53','疤在我放橡皮的地方，对吧？我小时候跟房东借那张桌子画画。');
 say('umbRound',A,'2009-03-20 19:12','那家三张桌子。新来的说一个疤是一个班，看来你得读三回。');
 say('umbRound','三块五','2009-03-21 08:40','你把一叠吃喝栏挪去哪里了，有人等着圈铺子。');
 say('umbRound',A,'2009-03-21 09:12','都在车架下。上面搁着我的饭盒，小的那个。');
 say('umbRound',A,'2011-08-16 18:13','今天午后拿到一只新剪的圆，跑去铺里问价，师傅笑了一阵，把他的铜钱塞给我，嘱咐我下次拿铜钱画，省纸。');
 say('umbRound',A,'2013-06-25 06:25','谁收走两枚最小的？我还要拿去当小狗的眼睛。');
 say('umbRound',B,'2013-06-25 10:24','借我画梨。小狗借我一天，明儿你来，连狗带梨一块还。');
 say('umbRound',A,'2018-05-09 12:17','最后一趟自己送的报纸卷起来塞进车篓，后座还剩我弟。他问明早是不是能睡过八点。');
 say('umbRound',A,'2022-08-07 09:57','去中学门口取孩子的书，保安没认出来我，认得我那辆车。铃盖儿瘪了个窝，拿胶泥补过。');

 page('umbPane','home','订一扇开着也像关了的窗',B,'2009-09-22 19:02',
  '第一天跟师父到门市去画玻璃。里外都亮。他叫我伸手推一推再落笔。伸出去我就够着店里那筐秋梨了。店主给了一只，说是赔我的笔。',
  {skin:'sea',tags:'橱窗招牌 玻璃彩绘 梨子灯'});
 say('umbPane',H,'2009-09-22 20:04','隔了半条街看到你师父蹲在地上，笑得直不起腰。');
 say('umbPane',B,'2009-09-22 21:50','后来就把梨摆在那里，开着能看见一个，关上多一个倒影。');
 say('umbPane',A,'2013-06-26 12:29','还了我一只睁眼一只闭眼的狗。你也给他旁边摆个梨。');
 say('umbPane',B,'2013-06-26 13:15','一只眼睛留在玻璃上。画完一看，不得了，地上的梨冲我抛媚眼。');
 say('umbPane',B,'2014-06-20 17:35','今天画了一整扇雨，店里小姑娘出门拿把伞，开了门，哗啦一下又收回去。');
 say('umbPane',U,'2014-06-20 17:42','我。回去拿另一把。没下雨，正好去接我爸，省得他撑两把挤车门。');
 say('umbPane',B,'2018-05-12 15:04','梯子也上了色，以后就靠这一架认得出活干到哪里。');
 say('umbPane',B,'2022-08-06 20:54','小工学得快，一面有两条鱼，一面长着水草。这下开窗知道先放哪一边了。');

 page('umbDrop','forum','街名剪没了，人倒一脚踏进来',U,'2011-08-16 16:21',
  '拿大头剪刀来找我爸借小剪刀的请排一下队。还有件事，那位攥着一圆片报纸来的哥哥，你走的时候手里多了一样东西，照你那片报纸，在中间又能画个圆。',
  {board:'街坊互助',tags:'修伞 换伞骨 玻璃纸 圆剪报 找零',links:[['sewshop-2','隔壁也问过了'],['copies-4','大姨说是她扣着碗剪的']]});
 say('umbDrop','三块五','2011-08-16 16:28','剪刀我都交了。你爸爸从外头找进来的也许是我的袖套，松紧带缩成一圈，那东西大小差不多。');
 say('umbDrop',U,'2011-08-16 16:34','比它硬得多。我妈说这几天少得很，留好了哟。');
 say('umbDrop',H,'2011-08-16 17:19','我递给他的，穿孔小铜片一包，补个钉眼。少一枚也行。');
 say('umbDrop',A,'2011-08-16 18:18','刚看见！我当是师傅故意白送，原来还得交钱的。');
 say('umbDrop',U,'2011-08-16 18:43','我爸说这叫押。押在你那儿一枚铜的，押在我这儿一枚透亮的，你天晴了再来。');
 say('umbDrop',A,'2011-08-16 20:04','现在能不能换？我看你们家楼梯口的小孩在拿卷尺量我那块玻璃，说想挪去玩万花筒。');
 say('umbDrop',F,'2011-08-16 20:27','你两个听过我妹夫的玩笑，回去都给我写一遍。我听不懂的好回去问他。');
 say('umbDrop',A,'2011-08-17 07:33','他要替我补上一眼。我赶早班，路还没湿，不如把伞留在那里等你爸做完。');
 say('umbDrop',U,'2011-08-17 12:45','他给你那块是软的，莫拿它当玻璃瓶子磕。补好放台子上了。');

 page('umbCut','pic','钱眼大的那片亮，放大了看',A,'2013-06-25 07:14',
  '大雨天扛着一摞新报，看不见前面的人。修伞师傅往伞面上补了一小块软亮片，遮住脸还能瞧出去。这儿原来勾了个碗那么大的圈，师傅嫌大，把硬币往中间一按。',
  {tags:'修雨伞 透明伞 补丁 小窗 修伞摊 晴雨伞',links:[['umbDrop-5','当年换来换去的两个圆'],['umbRound-5','拿回家的铜钱']]});
 say('umbCut',B,'2013-06-25 10:36','这里能看见什么？我从柜台往外望，光望见你的眉毛。');
 say('umbCut',A,'2013-06-25 10:57','一只橱窗里的梨，鼻子下面挨着一只狗。');
 say('umbCut','三块五','2013-06-25 15:45','那你下次送报，走外头时把伞稍微转一下。今天有人到店里说，看一只眼睛在巷子里走来走去，很威风。');
 say('umbCut',C,'2013-06-25 18:20','有两只眼就好了。我要看风往哪里吹，还要看天上有没有衣架掉下来。');
 say('umbCut',U,'2013-06-25 20:14','那得在它旁边补一只。师傅说他要想想。');
 say('umbCut',T,'2014-06-20 19:32','我借照片放大了一遍，给画雨的那家送去了。下回开着窗，该能看见雨在空中站一会儿。',[['umbPane-5','这场雨白天也有']]);
 say('umbCut',A,'2018-05-09 13:20','伞给弟弟了。他问我为什么每到大晴天还撑着它，我等你们替我答。');

 page('umbRoof','home','最靠边的一件，能不能自己进来',C,'2013-06-26 17:00',
  '洗一双袜子也要跑到楼顶。总以为半干的时候翻一面就好了，刚晾上就听见人喊收衣服，可下来一看，楼前一滴雨都没有。',
  {skin:'pixel',tags:'晒台 收衣裳 晾衣绳 看天气 楼道灯'});
 say('umbRoof',B,'2013-06-26 17:27','楼前没下，楼后下了。我正站在墙根下，一条腿已经湿了。');
 say('umbRoof',C,'2013-06-26 17:38','你别动，等我把袜子拧干，跟你换一双。');
 say('umbRoof',A,'2014-06-18 07:30','你们那根绳子再往东一点，别挂着楼道灯，昨天晚上回去，隔老远看见红的，站了一会儿又绿了。');
 say('umbRoof',C,'2014-06-18 08:15','是我哥那两件背心，晾干一件收一件，你是不是还站在原地没敢过街。');
 say('umbRoof',C,'2018-06-04 18:25','单位那栋楼顶也能上去，没人晾衣服。我带了两只夹子，想把借来的书吹干。');
 say('umbRoof',T,'2018-06-04 19:12','朝阳面夹着，楼下不至于只看见你把图书馆的封条晾飞了。');
 say('umbRoof',C,'2022-08-08 20:11','把那袋透明纸抖出来了。十张糊船，十张补书，还剩一张够一个人钻过去。');
 say('umbRoof',C,'2023-06-17 11:04','搬到一楼，往外递衣架的手又抬往天上去了，差点把隔壁的信箱拎上来。');

 page('umbWind','radio','报雨的时候请讲清楚墙的哪一面',C,'2014-06-19 20:15',
  '街角这阵雨大，电台说过一会儿会往江边去。昨天下午的一阵却躲在墙背后下完了。我把衣架从天台搬到楼下，看见路的一边是雨，一边是送晚报的人。',
  {tags:'阵雨 报天气 阴晴 雨脚 听众来信',links:[['umbRoof','去年也这样下过']]});
 say('umbWind','电波糖','2014-06-19 20:26','报到你来信这会儿，录音窗终于湿了。后头已经有人端着杯子等着出门。');
 say('umbWind',A,'2014-06-19 20:42','报是干的。哪家的要是捏着发皱，那是折得急。');
 say('umbWind',C,'2014-06-19 20:46','好，我家那份靠近电台的半边是皱的。');
 say('umbWind',U,'2014-06-19 21:04','我爸给他补过一个透亮的眼。他每回还要拿下来擦，怕它见水也起皱。',[['umbCut','眼睛有多大']]);
 say('umbWind',K,'2014-06-20 08:18','给我借一天！我想试试看，一块玻璃纸能不能拍出两边不同的天气。');
 say('umbWind',A,'2014-06-20 08:39','下雨来铺子找我。不下雨别来了，我照例去你们学校门口晒太阳。');
 say('umbWind',K,'2014-06-20 10:12','刚好，要借你那边的太阳用用。');

 page('umbReel','dv','借伞当镜头，画面怎么少了一半',K,'2014-06-21 19:34',
  '把相机藏在伞里，隔着那块亮的看街。原来人在往前走，手就爱转伞。只拍到了修车的气筒，师傅一打气，镜头已经转到他车铃上去了。',
  {tags:'雨天镜头 玻璃纸 透光 转伞 跟拍 天气',links:[['umbWind-5','昨天早上开口借的']]});
 say('umbReel','照相丁','2014-06-21 20:03','后来那段红的呢？我盯了好久，红完又红。');
 say('umbReel',K,'2014-06-21 20:06','那块布没让他拆下来。修伞的姑娘又从柜子里给了我一块新的，叫我拿回去先试着折。');
 say('umbReel',B,'2014-06-21 20:32','画八道杠，再把边儿拢起来。你要是隔着两块亮的拍，一个看近，一个看远，就能把脚底下也顾上。');
 say('umbReel',T,'2014-06-21 20:56','一只眼看一边？你们先拍。明天把图给我看，我睁着一只眼来。');
 say('umbReel',U,'2014-06-22 09:03','多出来那片红布归我吧。我爸门口那把待修好久了。');
 say('umbReel',K,'2014-06-22 17:31','门口红的补好了，我们那把还剩两个缺口。今天拿透明的糊上，一下亮了。');
 say('umbReel',B,'2018-04-26 16:52','我那本画梨的本子翻到底，也画了这把伞，两个眼中间是一整片红。');
 say('umbReel',K,'2018-04-26 19:37','想想办法给它们挪个位置。两个眼要是老盯着同一块玻璃，人家又该喊我进去坐了。');

 page('umbLetter','press','送报人的剪报，圆圆一张是拿来问路的？',Z,'2018-05-10 15:03',
  '送报的老朋友最后一回经过报社，带走了几份旧报。我们还记得有人在雨具店问路，手里举着一个圆，背面透了个「修」字。那个人是你吗？',
  {tags:'圆形广告 街坊帮忙 铁锚巷 修理雨伞 报纸 读者问路',links:[['umbRound-8','昨天的告别帖'],['umbDrop','那次认领启事']]});
 say('umbLetter',A,'2018-05-10 15:18','从报社到他家一共几块铺路砖我都记得。我和师傅打照面的时候，连门口的狗都认识我。');
 say('umbLetter',Z,'2018-05-10 15:49','你家人他也认得？');
 say('umbLetter',A,'2018-05-10 16:03','我弟蹲在伞底下系鞋带，整个人都罩起来他也认得。鞋带上绑了两粒豆，走一步响一下。');
 say('umbLetter',F,'2018-05-10 18:20','你们谁在外头说我把人家地址剪掉的，再说一声。我按着碗边下剪刀，那背后有字我哪儿知道。');
 say('umbLetter',A,'2018-05-10 18:37','那张剪报我要来描样儿的，想补一扇小窗。您要是挨着字边剪，倒让我为难了。',[['umbCut','后来小窗只开了这么点']]);
 say('umbLetter',U,'2018-05-10 20:25','我爸在旁边看，摸了几回自己衣兜，一扭头说铜的那一枚没还。');
 say('umbLetter',A,'2018-05-10 20:29','你问问他，有这么大笔账，记在哪本上？');
 say('umbLetter',U,'2018-05-10 20:53','找到了。借给社团一个大圆规，要回来在你家账上画个圈。');
 say('umbLetter',T,'2020-07-23 22:15','开一扇窗好补，多松了一根骨头怎么补？家里有一把愣是收不拢。',[['finTurn-6','借了双筷子']]);

 page('umbSketch','pic','八根伞骨，两块会走的亮斑',B,'2018-05-11 19:43',
  '把两扇窗的样子重新画了。近的一扇用金线锁边，藏在左手碰得到的地方。远的一扇绕着伞顶换位子，外头缝一圈海蓝线。雨点会直接落在你眼睛前面。',
  {tags:'伞布 图样 海蓝 金边 万花筒 玻璃纸 伞面',links:[['umbReel-7','旧本子里两扇窗的样子']]});
 say('umbSketch',U,'2018-05-11 20:26','我大姨问，亮的这片带不带花？');
 say('umbSketch',B,'2018-05-11 20:40','隔着花去哪儿看路。让她拿去对着桂花树看一眼，什么都有了。');
 say('umbSketch',F,'2018-05-11 21:13','我还在呢。你爸叮嘱我跟你说，金边那眼要对着气筒，蓝边那眼对着车铃，别先去喝汤。');
 say('umbSketch',K,'2018-05-11 21:31','修伞铺门口那把伞一张开，天一半就红了，有没有做小一号的？');
 say('umbSketch',U,'2018-05-12 08:44','给你看柜子里那把小的。红伞我爸舍不得拆，顶上有个地方补一回留一回记号。');
 say('umbSketch',C,'2022-08-08 20:19','我有大张的纸，给我也裁一个。让我哥挂屋顶，一盏灯照过来亮两盏。',[['umbRoof-7','一张剩下的玻璃纸']]);
 say('umbSketch',B,'2022-08-09 10:33','要挂到屋顶，那张开边的地方得留宽一点。风大，一夜能给你撕八个角。');

 page('umbDry','dv','晾干的三截片子，哪一截在中间',T,'2022-08-09 15:45',
  '放映单上画了个小亭子，下面挂着三段不连的样片。我把伞上的两条线描亮一些，隔着它向外看，墙根的绿芽、地上的红点也能对上。',
  {tags:'小亭子 老放映 手绘样片 八角窗',links:[['umbSketch','两种颜色的线'],['plumwalk','有绿芽的那条街']]});
 say('umbDry',K,'2022-08-09 16:27','补胎的在第一截。画面上有两条高低不齐的黑弧线，一条车胎一条我裤腿。');
 say('umbDry',H,'2022-08-09 17:38','配钥匙那家在中间。蓝色的线要转远点，找到那块蓝补丁。金线里面留给剪刀，柄朝外。');
 say('umbDry',C,'2022-08-09 19:08','把蓝边的抽出来一片，能不能按原处装回去？我看见半颗星。');
 say('umbDry',T,'2022-08-09 20:14','是桂花，等你转过来金黄一簇，准吓一跳。蓝的那边搁一碗冰，别给我碰翻了。');
 say('umbDry',M,'2022-08-09 21:18','最后一段借我们挂几天。有人从门外经过，手里还握着十年前的杯子。');
 say('umbDry',K,'2022-08-10 08:05','你好歹让他喝一口。拍那天我们几个人吃了半天的桂花。风刮过来，个个杯里都有。');

 page('umbWalk','dv','转一转，伞上的两扇窗',K,'2023-08-10 19:25',
  '从补胎铺到桂花树，跟我走一趟。先转整把伞，把金边对准头一样东西，再挪蓝边那一格，找到第二样。两样都看清了，就把这个街口拍下来。',
  {tags:'转伞 修伞 修散 修伞铺 透明伞 雨伞 万花筒 街景 伞骨 修雨伞 撑伞',links:[['umbDry','三段样片是谁排的'],['umbSketch','看两扇小窗的图样']]});
 say('umbWalk',A,'2023-08-10 19:41','送报时候我最想多长一只手，去扶住它那块亮玻璃。你们居然做出两块来。');
 say('umbWalk',B,'2023-08-10 20:19','借了你一块亮的，换了两扇窗。你弟弟现在还绑着会响的鞋带吗？');
 say('umbWalk',A,'2023-08-10 20:28','不绑了。他牵着孩子，孩子打伞，路上只听见孩子骂他走得慢。');
 say('umbWalk',C,'2023-08-10 20:53','那两截绳子我哥拿去晾照片了。照片上也有你，撑伞看不到脸，雨水从膝盖上往下淌。');
 say('umbWalk',K,'2023-08-11 15:08','放映前给学生看了一遍，负责打灯的问我，走到酸梅汤那里以后能不能一直不出来。');
 say('umbWalk',M,'2023-08-11 15:21','行。给他留把凳子。');
 say('umbWalk',U,'2023-08-15 18:57','店里来取伞的想找你。手里一把伞一双筷子，他把伞收回去了，筷子也一并收回去了。',[['finTurn-6','认不认得这个人']]);

 page('umbLoan','room','借伞架上空着三只钩子',V,'2023-08-16 16:40',
  '街坊拿放映社的片子做了一套借伞牌，沿街三个地方画在八角顶上。等拍齐了就能挑一把挂上来。来借的人自己取，出了太阳自己还。',
  {tags:'借伞架 漂流雨伞 便民柜 认领 领伞 归还',links:[['umbWalk','到逆光社的八角窗里走一趟'],['umbLetter','送报师傅的那张圆纸']]});
 say('umbLoan',U,'2023-08-16 18:12','我的铺子给你留个大钩子。离门槛远一点，进门的人要把伞搁下来抖一抖。');
 say('umbLoan',T,'2023-08-16 19:19','机房那回借来的筷子我还没有还。借伞要不要先还筷子？');
 say('umbLoan',A,'2023-08-16 22:13','我打算来借一把给车子挡太阳。铃盖又翘了，好好的响声怕晒掉一半。');
 say('umbLoan',H,'2023-08-17 06:56','三只钩都装好了。最小那只底下我拿一截车内胎包过，不响，省得隔壁小宝宝早醒。');
 say('umbLoan',V,'2023-08-17 08:23','一把被躲雨的人拿去了。过了一刻钟，自己送回来两把，说家里多了一把放了很久的。');
 say('umbLoan',B,'2023-08-17 10:20','他拿了你家那把来换我家这把，我早上的一筐梨没淋雨。最后拿去那把是我的。');

 const join=(id,to,label)=>(Q.more[id]??=[]).push([to,label]);
 join('sewshop-2','umbDrop','那张圆剪报，落下一样东西');
 join('ndlColumn-5','umbLetter','他还拿过一张用碗剪的纸');
 join('finTurn-6','umbWalk','先看看伞上的两扇窗');
 join('plumwalk-6','umbSketch-5','为什么门口那把红伞舍不得拆');
 join('umbDrop','umbLetter','七年后，送报的人开口了');
 join('umbRound','umbCut','去看最小的圆');
 join('umbPane','umbSketch','招牌画师的两扇小窗');
 join('umbReel','umbWalk','带着它穿过铁锚巷');
 join('umbCut','umbWind','听一回双面下雨');
 join('umbLetter','umbReel','谁把雨伞借去拍了电影');
 join('umbSketch','umbWalk','试一试两道镶边');
 join('umbWalk','umbLoan','资料室门口的借伞处');
 Q.doorbell.umbRound=['把纸摊开给我瞧瞧。挺好，右边少一小弯，那块小弯我拿去贴柜子了。','柜子上原来是什么？','一只乌龟，小孩上回撕了它的腿。我朝它脚边贴了四个轮子，叫它快跑。','umbPane-4','隔壁也借去一块给梨做眼睛'];
 Q.doorbell.umbPane=['给你切了一半梨。籽上别沾水，我拿纸接着呢。','要种出一棵树？','给孩子装在一把纸伞里，摇起来教他听听大雨还是小雨。走远了还以为我家漏了。','umbWind-1','电台刚才喊了会儿下雨'];
 Q.doorbell.umbRoof=['夹子借你夹好袖口，今天风怪大。楼上的照片都跑去对面看热闹了。','要帮你收回来吗？','你等天暗一点。对面走廊灯一亮，很好找的。我哥那件红背心挂在最前头。','umbDry-3','问问晾在后面的那一张'];

 const ink='#211d42',deep='#28295c',lilac='#9380ca',board='#59438c',denim='#3152a4',
  tide='#177a94',sky='#72e7ff',red='#db4957',tomato='#ff6650',maroon='#812e55',
  gold='#ffbf48',cream='#fff5bd',milk='#fffdf5',peach='#ffaf86',salt='#acc8f3',
  mint='#5dd0a0',pine='#116566',plum='#69355a',wood='#a54c42',pear='#dfed77';
 // 小图中的颜色和意象会跟着街口改变，金线、蓝线另用圆与菱形标记。
 function badge(g,x,y,n){
  const {box,line,dot,star,poly,pt}=g;
  switch(n){
   case 0:
    box(x-8,y+8,17,3,ink);box(x-7,y+8,12,1,gold);
    box(x-6,y-5,8,14,ink);box(x-5,y-4,6,12,red);box(x-4,y-3,1,9,peach);
    box(x-3,y-10,2,6,ink);box(x-9,y-11,14,3,ink);box(x-8,y-11,10,1,peach);
    box(x+7,y-4,2,12,ink);line(x+1,y+7,x+8,y+7,ink,2);box(x+5,y-6,6,3,ink);pt(x+7,y-5,cream);break;
   case 1:
    box(x-9,y+3,18,6,ink);dot(x-1,y+1,9,7,ink);dot(x-1,y+1,8,6,gold);
    box(x-9,y+3,17,2,wood);box(x-5,y-3,4,2,cream);box(x-5,y-8,8,3,ink);
    line(x+6,y+3,x+10,y-3,ink,2);dot(x+10,y-4,2,2,red);star(x+6,y-8,milk);break;
   case 2:
    for(let d of [-1,1]){
     dot(x+5*d,y+6,5,4,ink);dot(x+5*d,y+6,4,3,red);dot(x+5*d,y+6,2,2,cream);
     line(x+d*3,y+3,x-8*d,y-11,ink,3);line(x+d*3+1,y+3,x-8*d+1,y-11,salt)
    }
    dot(x+1,y-1,1,1,gold);break;
   case 3:
    box(x-10,y-9,20,18,ink);box(x-9,y-8,18,16,denim);box(x-8,y-7,16,14,'#328ada');
    for(let d of [-1,1])for(let i=-6;i<7;i+=4){box(x+i,y+d*6,2,1,cream);box(x+d*7,y+i,1,2,cream)}
    poly(sky,[x+2,y+7,x+9,y,x+9,y+7]);box(x-5,y-3,3,1,milk);break;
   case 4:
    line(x-7,y+9,x+7,y-6,pine,2);dot(x+6,y+5,6,4,pine);line(x+2,y+7,x+9,y+3,mint);
    for(let [dx,dy] of [[-6,1],[2,-6],[-5,-6]]){
     for(let d of [-1,1]){dot(x+dx+d*3,y+dy,2,2,gold);dot(x+dx,y+dy+d*3,2,2,'#ffdc5c')}
     box(x+dx-1,y+dy-1,3,3,wood);pt(x+dx,y+dy-1,cream)
    }break;
   case 5:
    dot(x,y,11,8,ink);dot(x,y,10,7,milk);box(x-4,y+7,9,2,ink);box(x-6,y+4,12,1,denim);
    dot(x,y-2,11,4,ink);dot(x,y-2,10,3,wood);
    for(const [a,b] of [[-6,-7],[-1,-9],[4,-6]]){box(x+a,y+b,5,5,sky);box(x+a,y+b,4,1,milk);box(x+a,y+b+4,5,1,denim)}
    break;
   case 6:dot(x,y,10,10,ink);dot(x,y,9,9,wood);dot(x,y-1,8,8,gold);box(x-3,y-4,7,7,wood);
    box(x-2,y-3,5,5,cream);pt(x-4,y+3,peach);star(x+3,y-6,cream);break;
   case 7:
    dot(x,y+3,8,7,ink);dot(x,y-3,5,5,ink);dot(x,y+3,7,6,pear);dot(x,y-3,4,5,pear);
    line(x,y-6,x+2,y-11,wood,2);dot(x+6,y-8,4,2,pine);box(x-4,y+1,2,4,milk);pt(x+3,y+5,wood);break;
   case 8:
    dot(x,y-2,8,8,ink);dot(x,y-2,7,7,gold);box(x-5,y-7,5,2,cream);box(x-4,y+3,8,7,ink);
    for(let k=0;k<3;k++)box(x-3,y+4+k*2,6,1,salt);
    line(x-2,y+2,x-4,y-2,wood);line(x+2,y+2,x+4,y-2,wood);line(x-4,y-2,x+4,y-2,wood);break;
   case 9:
    box(x-7,y-9,14,17,ink);box(x-5,y-7,10,15,peach);
    for(let i=-6;i<7;i+=3)line(x-5,y+i,x+4,y+i+1,red,2);
    for(let d of [-1,1]){box(x-9,y-1+d*8,18,3,ink);box(x-8,y-1+d*8,15,1,gold)}
    line(x+4,y+3,x+10,y+10,red);break;
   case 10:
    poly(ink,[x-11,y-3,x-6,y+3,x-2,y+2,x+4,y+9,x+10,y-9]);
    poly(milk,[x-9,y-3,x-6,y+2,x+8,y-8]);poly(salt,[x-3,y+2,x+4,y+7,x+8,y-7]);
    line(x-6,y+2,x-6,y+6,ink);line(x-6,y+6,x-2,y+2,ink);break;
   case 11:
    box(x-5,y-7,11,17,maroon);box(x-4,y-6,9,15,tomato);
    box(x-8,y-8,17,3,ink);box(x-6,y-9,13,2,tomato);
    box(x-5,y+3,11,2,cream);box(x-3,y-4,1,5,peach);line(x+2,y-10,x+7,y-13,ink,2);break
  }
 }
 function peg(g,x,y,n){
  g.line(x-2,y-5,x+1,y+5,ink,3);g.line(x+1,y-6,x-2,y+5,ink,3);
  g.line(x-1,y-5,x+2,y+4,n);g.line(x+2,y-6,x-1,y+4,n);g.box(x,y,2,2,milk)
 }
 function shirt(g,x,y,c){
  g.poly(ink,[x-3,y,x+3,y,x+6,y+3,x+5,y+6,x+4,y+6,x+4,y+12,x-4,y+12,x-4,y+6,x-5,y+6,x-6,y+3]);
  g.box(x-3,y+1,7,10,c);g.box(x-4,y+3,9,2,c);g.box(x-3,y+6,7,1,milk);g.box(x-3,y+9,7,1,milk);g.box(x-1,y,3,2,ink)
 }
 Q.portrait('手捏一片圆',g=>{
  g.dot(15,13,10,10,ink);g.dot(15,13,9,9,cream);for(let n=0;n<4;n++)g.box(9,9+n*2,6+n,1,wood);
  g.poly(ink,[4,27,5,16,10,15,12,19,18,16,21,19,14,27,14,32]);g.box(6,17,4,10,peach);g.line(8,23,17,17,peach,3)
 });
 Q.portrait('串在绳上的夹子',g=>{g.wire(0,9,32,5,6,ink);peg(g,7,13,gold);peg(g,16,14,mint);peg(g,24,10,tomato)});
 Q.portrait('纸板上晒报',({box,line,dot})=>{
  dot(24,6,5,5,gold);line(10,4,5,27,ink,3);box(4,8,24,20,ink);box(5,9,22,18,wood);box(9,10,15,15,cream);
  for(let i=0;i<5;i++)box(11,13+2*i,10-i%2*2,1,i===0?red:ink);box(14,6,3,6,ink)
 });
 Q.portrait('一盏梨子灯',g=>{g.line(15,1,15,11,ink,2);g.glow(15,16,16,'#ffb8009a');badge(g,15,17,7);g.star(26,10,cream)});
 Q.portrait('橱窗里画雨',g=>{
  g.box(3,3,26,26,ink);g.box(5,5,22,22,denim);
  for(let i=0;i<6;i++){let x=8+i%3*6,y=8+9*Math.floor(i/3);g.line(x,y,x-2,y+4,sky);g.pt(x-1,y+4,milk)}
  g.line(13,30,24,16,wood,2);g.box(22,15,4,4,peach)
 });
 Q.portrait('沾颜料的木梯',g=>{
  for(let x of [5,19])g.line(x,28,x+6,3,ink,3);
  for(let i=0;i<5;i++){g.box(11-i,6+i*5,15,3,ink);g.box(11-i,7+i*5,14,1,gold)}
  g.box(12,8,4,5,red);g.box(19,16,5,4,sky);g.box(13,11,1,5,tomato)
 });
 Q.portrait('两件条纹衫',g=>{g.wire(0,6,32,8,4,ink);shirt(g,9,9,tomato);shirt(g,23,10,pine)});
 Q.portrait('屋顶的半个彩虹',g=>{
  [red,gold,mint,sky,denim].forEach((c,k)=>g.dot(20,24,17-k*2,17-k*2,c));g.box(16,2,18,27,board);
  g.box(0,22,32,10,ink);g.box(0,23,32,1,peach);g.box(23,10,2,6,peach);g.star(21,5,milk)
 });
 Q.portrait('玻璃纸折的船',g=>{
  g.poly(ink,[2,15,8,15,15,4,22,15,30,15,23,25,8,25]);g.poly(sky,[10,15,15,7,22,19,4,16,9,23,22,23,28,16]);
  g.poly(milk,[16,7,22,16,16,19]);g.line(4,16,16,20,denim);g.box(4,26,19,2,denim);g.star(25,9,cream)
 });

 const symbols=['气筒','车铃','剪刀','蓝补丁','桂花','冰碗','铜钱','秋梨','灯泡','线轴','纸飞机','茶杯'];
 const directions=['上','右上','右','右下','下','左下','左','左上'];
 const scenes=[
  {name:'补胎铺',map:[9,0,10,1,8,2,11,7],aim:[1,3],hint:'气筒右下边，有一声清脆的铃。',desc:'车铃跟着气筒一上一下，车篓里那捆晚报却稳稳当当。'},
  {name:'修伞铺',map:[3,6,9,7,10,2,0,8],aim:[5,0],hint:'剪刀朝着左下，蓝布补在最上面。',desc:'橱窗里的人抬了一下头。修伞姑娘拿剪刀在空中划了个圆。'},
  {name:'桂花树',map:[2,7,4,0,8,11,5,9],aim:[2,6],hint:'花在右边，碗隔着伞尖正对它。',desc:'画面里飘过一小团金黄。最后一格，冰碗里多了颗花。'}
 ];
 const vertices=[[104,4],[170,4],[225,49],[225,107],[170,152],[104,152],[49,107],[49,49]];
 const spots=[[137,29],[178,42],[195,78],[178,114],[137,127],[96,114],[79,78],[96,42]];
 const edge=[['#ac3756','#cf4a59','#9b3457'],['#3856ad','#4b7fc2','#394786'],['#176779','#239181','#305480']];
 const dyes=['石榴红','海水蓝','青竹绿'];
 function street(g,w,h,d=0){
  const {box,line,dot,pt,grad,star,wire,glow}=g;
  const road=h-31;
  grad(0,road,board,lilac,'#fa9ca5',peach);
  for(let i=0;i<29;i++)pt((i*29+5)%w,(i*7+6)%23,cream);
  for(let i=0;i<18;i++){
   const x=i*18,top=road-26-i*23%34;
   box(x,top,17,road-top,board);box(x+4,top-3,6,3,board);
   for(let y=top+4;y<road-1;y+=7)for(let j=0;j<3;j++)box(x+j*5+2,y,2,3,(i+j+y)%5===1?lightGold:deep)
  }
  wire(0,6,w-1,10,19,ink);wire(0,9,w-1,15,22,ink);
  box(0,road,w,32,deep);box(0,road+1,w,3,lilac);
  for(let j=0;j<34;j++){let x=(j*73)%w,y=road+6+(j*19%23);box(x,y,2+j%13,1,j%2?board:denim)}
  for(const [a,m] of [[0,1],[w,-1]]){
   const x=m===1?5:w-47,y=h-100+(d%3)*3;
   box(x,y,43,70,ink);box(x+1,y+2,40,55,d?plum:'#5f548d');box(x+5,y+9,31,47,ink);box(x+7,y+11,27,41,lightGold);
   for(let u=0;u<7;u++)box(x+u*6,y+2,6,11,u%2?peach:tomato);
   box(x+24,y+13,2,42,ink);box(x+8,y+27,27,2,wood);
   for(let i=0;i<3;i++)box(x+7+i*7,y+41,5,11,i===2?pine:maroon);
   box(x,y+54,42,4,maroon);box(x,y+57,42,2,peach);
   box(a+27*m,road+5,4,17,'#f5976355');box(a+33*m,road+7,2,9,'#f5976355');
   const z=a+12*m;
   box(z,15,3,road-5,ink);box(z-6,18,15,2,ink);box(z-5,16,2,4,ink);
   line(z,33,z+m*18,25,ink,2);box(z+m*18-4,24,11,3,ink);box(z+m*18-3,27,9,2,cream);glow(z+m*18,29,13,'#ffdd7890')
  }
  if(d===2)for(const [x,y] of [[9,34],[24,40],[44,35],[w-35,48],[w-10,39]]){
   dot(x,y,23,18,pine);dot(x+5,y-3,16,13,'#398575');
   for(let j=0;j<7;j++)star(x-12+j*4,y-7+(j*8)%19,gold,1)
  }
  for(let i=1;i<57;i++){let x=(i*59)%w,y=(i*41)%h;line(x,y,x-1,y+4,i%4?'#a8d5ff80':'#ffedf5b0')}
 }
 const lightGold='#ffca7b';
 function wheel(g,n,goldAt,blueAt,scheme=0,explored=[]){
  const {box,poly,pt,line,dot,star}=g;
  street(g,274,156,n);
  poly(ink,vertices.flatMap(([x,y])=>[x-3,y+5]));poly(ink,vertices.flat());
  for(let t=0;t<8;t++){
   const [x,y]=vertices[t],[X,Y]=vertices[(t+1)%8],[cx,cy]=spots[t];
   const base=edge[scheme][(8+t-goldAt)%8%3],glint=t===goldAt||t===blueAt;
   const fill=glint?t===goldAt?'#ffe399':'#bdf8ef':base;
   poly(fill,[x,y,X,Y,137,78]);
   for(let j=0;j<6;j++){
    let x1=x+(137-x)*.12+((X-x)*j/7)*.88;
    let y1=y+(78-y)*.12+((Y-y)*j/7)*.88;
    pt(x1,y1,glint?wood:'#ffffff94')
   }
   if(glint){dot(cx,cy,17,17,ink);dot(cx,cy,16,16,t===goldAt?gold:sky);dot(cx,cy,14,14,cream)}
   badge(g,cx,cy,scenes[n].map[t]);
   if(!glint){
    dot(cx,cy,15,15,base+(explored.includes(t)?'48':'8e'));star(cx-14,cy-8,peach,1)
   }
  }
  for(let t=0;t<8;t++){
   const [x,y]=vertices[t],[X,Y]=vertices[(t+1)%8];
   line(x,y,137,78,ink);line(x,y,X,Y,ink,2);line(x,y+2,X,Y+2,'#ffe5cd87');
   dot(x,y,3,3,ink);dot(x,y,2,2,gold)
  }
  for(const t of [goldAt,blueAt]){
   const [x,y]=vertices[t],[X,Y]=vertices[(t+1)%8],c=t===goldAt?gold:sky;
   line(x,y,X,Y,c,2);line(x,y,137,78,c,2);line(X,Y,137,78,c,2);
   const cx=Math.round(137+(spots[t][0]-137)*.48),cy=Math.round(78+(spots[t][1]-78)*.48);
   if(t===goldAt){dot(cx,cy,5,5,ink);dot(cx,cy,3,3,gold)}
   else{poly(ink,[cx,cy-6,cx+6,cy,cx,cy+6,cx-6,cy]);poly(sky,[cx,cy-4,cx+4,cy,cx,cy+4,cx-4,cy])}
  }
  dot(137,78,10,9,ink);dot(137,77,8,7,wood);dot(137,76,7,6,gold);
  dot(137,75,4,4,plum);box(135,73,2,2,milk)
 }
 function open(g,x,y,n,tag){
  const {box,poly,line,dot,pt}=g,cols=edge[n];
  line(x,y-5,x,y+63,ink,3);line(x+1,y-5,x+1,y+62,gold);
  for(let i=0;i<11;i++)line(x-6+Math.cos(Math.PI*i/10)*6,y+61+Math.sin(Math.PI*i/10)*6,x-6+Math.cos(Math.PI*(i+1)/10)*6,y+61+Math.sin(Math.PI*(i+1)/10)*6,ink,3);
  const outline=[[-55,32],[-49,19],[-37,10],[-21,4],[0,0],[21,4],[37,10],[49,19],[55,32]];
  poly(ink,outline.flatMap(([a,k])=>[x+a,y+k]));
  for(let j=0;j<4;j++){
   const left=x-54+27*j;
   for(let k=0;k<27;k++){
    const dx=left-x+k+1,b=Math.abs(dx);
    const upper=b<=21?Math.floor(4*b/21)+1:b<=37?5+Math.floor((b-21)*6/16):b<=49?11+Math.floor((b-37)*9/12):20+Math.floor((b-49)*13/6);
    const lower=28+Math.floor(4*Math.abs(k-13)/13);
    for(let h=upper;h<=lower;h++)g.pt(x+dx,y+h,cols[Math.min(3,Math.max(0,Math.floor(2+dx*32/(27*h))))%3])
   }
   const r=left+27;
   line(x,y+1,left,y+33,ink);line(left,y+33,left+14,y+29,ink);line(left+14,y+29,r,y+33,ink);
   dot(left,y+33,1,1,gold)
  }
  line(x,y+1,x-27,y+33,ink);
  line(x,y+1,x+27,y+33,ink);line(x,y+1,x,y+32,maroon);
  if(tag===-1){
   dot(x-8,y+20,7,7,ink);dot(x-8,y+20,6,6,sky);dot(x-8,y+20,4,4,denim);line(x-11,y+21,x-7,y+17,iceBlue)
  }else{
   box(x-2,y+37,23,24,ink);box(x-1,y+38,21,22,cream);line(x,y+38,x+1,y+25,ink);
   badge(g,x+9,y+49,[1,3,4][tag])
  }
  dot(x,y,2,2,ink);pt(x-1,y,milk)
 }
 const iceBlue='#d0f6ff';
 // 从同一卷里挑一格夹进伞牌。三处都拍下了前后几格，留下的一格跟着借伞人。
 const instants=[
  ['气筒提起来，铃盖上的水珠也跟着抬头。','车胎鼓了。车铃叮一声，报纸还是齐的。','报纸一角没湿。铃盖上的水珠飞出去了。'],
  ['一把剪刀探出橱窗。','她剪下一个蓝圆片，隔着圆孔跟我眨眼。','补丁在光下透出半颗星。'],
  ['桂花从叶尖滑下来。','再往左一点，就掉进冰碗里了。','碗里多了一朵，谁也没舍得先吃。']
 ];
 function tyre(g,x,y,r){
  const {dot,line,pt}=g;
  dot(x,y,r,r,ink);dot(x,y,r-3,r-3,board);dot(x,y,r-4,r-4,salt);dot(x,y,r-5,r-5,deep);
  for(let n=0;n<12;n++){
   const a=Math.PI*n/6;
   line(x,y,x+Math.cos(a)*(r-5),y+Math.sin(a)*(r-5),lilac);
   pt(x+Math.cos(a)*(r-2),y+Math.sin(a)*(r-2),denim)
  }
  dot(x,y,4,4,ink);dot(x,y,2,2,cream)
 }
 function delivery(g,k){
  const {box,dot,line,star,poly,glow,wire}=g;
  // 逆光的车篓，铁丝后面压着一捆折好的报。
  box(0,8,100,71,ink);box(0,12,96,54,wood);
  for(let j=0;j<4;j++){
   box(3+j*23,17,20,39,'#feba75');
   box(3+j*23,45,20,10,'#eb7957')
  }
  tyre(g,74,35,15);tyre(g,24,35,15);
  for(let j=0;j<10;j++)box(j*11,-2,11,j%2?16:19,j%2?pine:mint);
  // 裤脚与踏板。手心随活塞抬起，软管一直连到气门上。
  poly(ink,[0,25,24,29,35,65,29,104,39,108,38,115,0,115]);
  poly(denim,[0,29,20,32,31,65,24,101,9,102,13,64,0,49]);
  line(18,59,13,94,board,3);line(20,33,30,62,lilac,2);
  box(7,97,20,5,salt);box(9,102,18,3,deep);box(4,111,34,2,cream);
  tyre(g,130,104,35);
  for(const [x,y,X,Y] of [[227,72,151,58],[150,58,130,104],[150,58,193,105],[150,58,154,34],[154,34,139,27],[140,26,112,27]]){
   line(x-1,y-1,X-1,Y-1,ink,6);line(x,y,X,Y,tide,4);line(x,y,X,Y,sky)
  }
  line(110,26,125,26,ink,7);line(111,27,123,27,wood,4);
  box(166,33,50,8,ink);
  for(let i=0;i<4;i++){
   const x=166+i%2*2,y=25+i*5;
   box(x,y,46,8,ink);box(x+1,y+1,43,5,cream);
   box(x+4,y+2,18,1,i?wood:maroon);box(x+4,y+4,30,1,'#bf8663')
  }
  box(192,25,3,24,wood);box(192,25,1,24,peach);
  poly(ink,[161,45,219,45,211,75,170,75]);
  poly(wood,[164,48,215,48,209,72,172,72]);
  for(let j=0;j<5;j++)line(167+j*10,49,174+j*8,72,peach);
  for(let j=0;j<3;j++)box(167+2*j,50+7*j,47-j*4,2,ink);
  box(160,44,59,3,lightGold);
  wire(55,97,111,82,21,ink);wire(55,98,111,83,21,ink);
  box(42,103,26,5,ink);box(44,103,22,2,gold);
  box(49,57,12,47,ink);box(51,59,8,42,red);box(52,60,2,39,peach);
  const z=[27,48,35][k];
  box(53,z,4,58-z,ink);box(54,z,1,58-z,cream);
  line(5,15,45,z-7,ink,12);line(5,16,43,z-6,tide,9);
  box(36,z-3,37,7,ink);box(38,z-2,32,3,wood);
  dot(50,z-4,10,6,ink);dot(50,z-4,8,5,peach);
  for(let j=0;j<3;j++){box(48+4*j,z-5,3,7,lightGold);box(48+4*j,z-6,3,1,cream)}
  const y=[19,21,18][k];
  glow(139,y,21,'#ffdf7e99');badge(g,138,y,1);
  if(k===1){line(148,11,151,8,gold,2);line(152,18,156,17,cream,2)}
  star([136,139,157][k],[10,7,13][k],milk,2)
 }
 function tailor(g,k){
  const {box,pt,line,dot,star,poly,wire,glow}=g;
  // 暖灯、挂起的布样和压在窗边的针线盒。
  box(13,0,206,123,ink);box(18,2,196,112,wood);box(24,4,184,99,maroon);
  box(28,8,176,86,lightGold);
  for(let i=0;i<6;i++){
   const x=i<3?29+i*16:160+(i-3)*15;
   box(x,9,13,85,ink);box(x+1,10,11,84,[red,pine,deep][i%3]);box(x+3,11,2,82,i%3===1?mint:peach);
   for(let j=0;j<3;j++)box(x+1,61+j*4,11,1,cream)
  }
  box(77,5,80,50,'#e97d4c');glow(115,27,28,'#fff593ae');
  for(let i=0;i<11;i++){
   box(19+i*18,0,18,16,i%2?cream:red);
   dot(27+i*18,15,9,5,wood);dot(27+i*18,13,9,5,i%2?cream:red)
  }
  box(15,0,5,101,ink);box(211,0,5,101,ink);
  // 手举圆孔，蓝补丁从裁口旁边滑过，眼睛眨一下。
  const y=[59,52,55][k];
  dot(99,y-28,10,9,ink);dot(98,y-30,6,5,board);line(88,y-33,110,y-27,red,2);
  dot(105,y,23,26,ink);dot(103,y+4,17,19,peach);
  dot(101,y-12,17,9,ink);dot(92,y-5,8,9,ink);dot(117,y-10,9,13,ink);
  dot(118,y+7,4,5,peach);dot(120,y+11,2,2,cream);
  box(100,y+1,2,4,ink);pt(100,y+1,cream);
  if(k===1)line(109,y+3,114,y+2,ink,2);
  else{box(111,y+1,2,4,ink);pt(111,y+1,cream)}
  line(104,y+10,109,y+10,maroon);box(109,y+9,2,1,maroon);
  box(96,y+6,5,2,tomato);box(112,y+6,5,2,tomato);
  poly(ink,[69,99,74,y+27,97,y+18,115,y+18,142,y+24,155,102]);
  poly(pine,[72,100,78,y+28,98,y+20,107,y+29,114,y+20,139,y+26,151,102]);
  poly(mint,[91,y+22,101,y+29,106,y+49,92,y+41]);line(125,y+25,118,y+44,mint,2);
  box(15,98,201,21,ink);box(14,99,203,6,peach);box(14,106,203,7,wood);
  for(let j=0;j<13;j++)box(19+14*j,101+j%3,8,1,'#b75048');
  const bx=[151,111,153][k],by=[64,55,74][k];
  // 框边四条布绕过眼睛，圆孔内留下视线。
  for(let j=-19;j<=19;j++){
   const gap=Math.abs(j)<=10?Math.round(Math.sqrt(110-j*j)):0;
   for(let dir of [-1,1]){
    const start=dir>0?gap:-20;
    box(bx+start,by+j,20-gap,1,ink);
    if(Math.abs(j)<18)box(bx+start+1,by+j,18-gap,1,denim);
    if(Math.abs(j)<17)box(bx+start+2,by+j,16-gap,1,'#368cde')
   }
  }
  for(let j=0;j<7;j++){box(bx-15+j*5,by-16,2,1,cream);box(bx+16,by-15+j*5,1,2,cream)}
  if(k===2){
   dot(bx,by,10,10,tide);star(bx+4,by-4,cream,4);
   poly(denim,[bx-1,by-10,bx+10,by-10,bx+10,by+2])
  }
  const elbow=k===1?144:153;
  for(const [tone,w] of [[ink,12],[pine,8]]){
   line(135,87,elbow,92,tone,w);
   line(elbow,92,bx+16,by+10,tone,w)
  }
  dot(bx+16,by+9,6,5,ink);dot(bx+16,by+9,5,4,peach);
  line(bx+12,by+8,bx+17,by+8,lightGold);
  const tx=[72,82,71][k],ty=[72,62,80][k];
  line(80,93,tx-4,ty+7,ink,10);line(80,93,tx-4,ty+7,mint,7);
  dot(tx-3,ty+8,8,5,peach);
  for(const dir of [-1,1]){
   dot(tx+7*dir,ty+7,6,6,ink);dot(tx+7*dir,ty+7,5,5,red);dot(tx+7*dir,ty+7,3,3,cream);
   const x=tx-dir*[9,3,7][k];
   line(tx+3*dir,ty+3,x,ty-18,ink,4);line(tx+3*dir+1,ty+3,x+1,ty-18,salt,2)
  }
  for(const dx of [-7,7])dot(tx+dx,ty+8,2,2,peach);
  star(tx+1,ty,cream,2);glow(tx,ty,8,'#ffe7994c');
  for(let j=0;j<2;j++)badge(g,40+15*j,91-j*4,9);
  wire(166,100,202,97,9,red);badge(g,187,89,6)
 }
 function sweet(g,k){
  const {box,dot,poly,line,pt,glow,star}=g;
  // 透过树荫，雨丝落在江面上。花落下时，碗里的水纹只亮一圈。
  box(0,67,232,20,tide);box(0,64,232,3,deep);
  for(let i=0;i<46;i++)box(15+i*41%214,70+i*17%14,4+i%9,1,i%3?mint:salt);
  for(let i=0;i<6;i++)box(8+i*42,59,3,28,deep);
  box(0,59,232,3,board);box(0,59,232,1,peach);
  poly(ink,[182,87,178,43,102,7,136,0,189,28,201,16,212,26,197,45,206,91]);
  poly(wood,[187,87,183,39,119,7,143,0,189,33,203,21,207,27,192,45,201,88]);
  for(const [x,y,r] of [[7,25,29],[47,8,24],[82,2,17],[101,12,12],[128,3,23],[167,11,26],[202,14,31],[231,39,28]]){
   dot(x,y,r+4,r+2,deep);dot(x-2,y-1,r+2,r,pine);dot(x-3,y-5,r,r-1,'#388364');
   for(let n=0;n<12;n++){
    const u=x+Math.round(r*Math.cos(n*2.2)*.8),v=y+Math.round(r*Math.sin(n*2.2)*.73);
    line(u-3,v-2,u+3,v+1,n%3?pine:mint,3);
    if(n%4===1)star(u,v+3,gold,2)
   }
  }
  line(153,21,115,29,ink,2);line(117,29,105,35,pine,2);badge(g,128,31,4);
  box(0,86,232,40,ink);box(0,87,232,32,wood);box(0,87,232,3,peach);
  for(let i=0;i<25;i++)box(i*43%220,90+i*7%27,4+i%23,1,i%2?'#c36850':'#853149');
  dot(113,107,58,7,maroon);dot(113,105,43,6,cream);dot(113,104,36,5,gold);
  dot(113,101,16,5,ink);dot(113,99,13,5,salt);
  dot(113,81,38,21,ink);dot(113,81,36,19,milk);
  dot(116,81,33,17,salt);dot(113,79,34,15,milk);
  dot(113,79,39,12,ink);dot(113,78,37,11,milk);dot(113,78,34,8,wood);
  for(const [x,y] of [[95,74],[125,71],[107,65],[116,76],[99,78]]){
   poly(tide,[x-7,y-6,x+5,y-10,x+9,y+1,x-5,y+4]);
   poly(sky,[x-6,y-6,x+4,y-9,x+7,y,x-5,y+3]);
   poly(iceBlue,[x-6,y-6,x+4,y-9,x+6,y-4,x-4,y-1]);box(x-2,y-6,4,1,milk)
  }
  for(const x of [92,105,119,132]){line(x,92,x+4,96,denim);line(x+4,96,x+8,92,denim)}
  line(137,78,167,52,ink,5);line(137,78,167,52,lightGold,3);line(137,78,167,52,cream);
  const x=[111,120,130][k],y=[32,50,76][k];
  if(k===2){dot(130,76,11,3,peach);dot(130,76,9,2,wood)}
  glow(x,y,12,'#ffcf4dbb');
  for(const d of [-1,1]){dot(x+d*3,y,2,2,gold);dot(x,y+d*3,2,2,'#ffda53')}
  box(x-1,y-1,3,3,wood);pt(x,y-1,cream);
  for(let i=0;i<4;i++)star(36+i*6,98+i*7%10,gold,1)
 }
 function still(g,n,k){
  const {box,line,poly}=g;
  street(g,232,126,n);
  [delivery,tailor,sweet][n](g,k);
  for(let j=1;j<28;j++){
   const x=(j*137)%230,y=(j*73+k*9)%120;
   if(x<41||x>193)line(x,y,x-2,y+5,'#c9efff92')
  }
  for(const x of [0,231])for(const y of [0,125]){
   const dx=x?-1:1,dy=y?-1:1;
   poly(ink,[x,y,x+dx*19,y,x,y+dy*19]);
   line(x+15*dx,y+5*dy,x+5*dx,y+15*dy,x?sky:gold)
  }
  for(const y of [0,122]){
   box(0,y,232,4,ink);
   for(let x=4;x<231;x+=12)box(x,y+1,6,2,'#dbb99b')
  }
 }
 function frame(g,n){
  street(g,232,112,n);open(g,116,16,n,-1);
  for(let i=0;i<4;i++)g.line(60+i*29,55,58+i*29,60,sky)
 }
 function ticket(g,n,c){
  g.box(0,0,128,80,'#ffe6ad');g.box(3,3,122,74,'#fff3d2');
  for(let i=0;i<13;i++){g.box(2+i*10,2,4,2,wood);g.box(2+i*10,76,4,2,wood)}
  open(g,64,8,c,n);
 }
 Q.covers.umbCut=()=>Q.coverCanvas('data-umb-pic="cut"',232,112);
 Q.covers.umbSketch=()=>Q.coverCanvas('data-umb-pic="sketch"',274,156);

 const keepers=[
  [A,'ndlColumn-5','报架','车铃','借了你这把，我才发现车铃是今天街上唯一没淋到雨的。我也想坐进车篓了。'],
  [U,'sewshop-2','伞铺','补丁','我问过爸爸啦。他那天看见送报人先把伞放门外，就知道他来补什么，连铜钱都给他挑好了。'],
  [T,'finTurn-6','机房','桂花','失主领回筷子了。新借的伞一收，那朵桂花正好露在外头，明天我认得它。']
 ];
 keepers.forEach(([name,id,where],i)=>Q.echoPlace(name,t=>Number.isInteger(t.umb?.gifts?.[i]),id,where+'收到了借伞牌',null,keepers[i][4]));
 const ok=(n,max)=>Number.isInteger(n)&&n>=0&&n<max;
 const mod=n=>(n+8)%8;
 function load(){
  const s=S.tasks.umb||{},saved=[0,1,2].filter(n=>Array.isArray(s.shots)&&s.shots.includes(n));
  const p=ok(s.at,3)?s.at:0,gold=ok(s.gold,8)?s.gold:0;
  const blue=ok(s.blue,8)&&gold!==s.blue?s.blue:mod(gold+2);
  return {at:p,gold,blue,which:s.which===1?1:0,shots:saved,seen:[0,1,2,3,4,5,6,7].filter(n=>Array.isArray(s.seen)&&s.seen.includes(n)||n===gold||n===blue),
   recipient:ok(s.recipient,3)?s.recipient:0,dye:ok(s.dye,3)?s.dye:0,adjust:s.adjust===true,
   frames:[0,1,2].map(n=>ok(s.frames?.[n],3)?s.frames[n]:2),
   prints:[0,1,2].map(n=>ok(s.prints?.[n],3)?s.prints[n]:2),
   gifts:[0,1,2].map(n=>ok(s.gifts?.[n],3)?s.gifts[n]:null),miss:ok(s.miss,20)?s.miss:0,tip:!!s.tip}
 }
 const sign=(n,cls='')=>`<canvas class="umbBadge ${cls}" data-umb-sign="${n}" width="28" height="28" aria-hidden="true"></canvas>`;
 const paperCard=(n,c)=>`<canvas width="128" height="80" class="umbCard" data-umb-card="${n}:${c}" role="img" aria-label="${dyes[c]}的伞，牌上是${keepers[n][3]}"></canvas>`;
 function photo(n,k,pick=false){
  const label=scenes[n].name+' · '+symbols[2*n]+'与'+symbols[2*n+1]+'。'+instants[n][k];
  const image=`<canvas width="232" height="126" data-umb-still="${n}:${k}" role="img" aria-label="${label}"></canvas>`;
  return pick?`<button type="button" class="umbStill" data-act="umbFlip" aria-label="${label} 点一下换一格">${image}<span>${k+1} / 3　换一格 ›</span></button>`:image
 }
 function controls(key,opts,on){
  return `<div class="umbTabs">${opts.map((title,i)=>b(key,title,i,'umbBtn','aria-pressed="'+(i===on)+'"')).join('')}</div>`
 }
 function tabShot(s,n){
  return b('umbTrip',(s.shots.includes(n)?'✓ ':'')+scenes[n].name,n,'umbBtn','aria-pressed="'+(s.at===n)+'"')
 }
 function pane(s){
  const st=scenes[s.at],a1=st.map[s.gold],a2=st.map[s.blue],taken=s.shots.includes(s.at);
  const status=s.shots.length===3?'三截都拍到了。资料室门口挂着一排新伞牌。':s.shots.length+' / 3　·　沿街样片';
  const capture=taken&&a1===2*s.at&&a2===2*s.at+1;
  const head=`<div class="umbBar"><b>逆光社　/　雨天外拍</b><small>${status}</small></div>
    <div class="umbTabs">${[0,1,2].map(n=>tabShot(s,n)).join('')}</div>`;
  const more=s.shots.length===3?a('umbLoan','去挂借伞牌 →','primary'):taken?b('umbTrip','去下一处 →',[0,1,2].find(n=>!s.shots.includes(n)),'primary'):'';
  if(capture&&!s.adjust){
   const k=s.frames[s.at];
   return `<section class="umbFilm umbProof">${head}${photo(s.at,k,true)}
    <div class="umbWords" role="status">${instants[s.at][k]}</div>
    <div class="umbPoint">${b('umbRetake','重新取景','','umbBtn')}${more}</div></section>`
  }
  const view=`<div class="umbDisc"><canvas width="274" height="156" data-umb-pic="reel" role="img" aria-label="${st.name}的八角伞。金边看到${symbols[a1]}，蓝边看到${symbols[a2]}。"></canvas>
   ${spots.map(([x,y],i)=>`<button type="button" data-act="umbLook" data-val="${i}" style="left:${x*100/274}%;top:${y*100/156}%" aria-label="${directions[i]}方${s.seen.includes(i)?'的'+symbols[st.map[i]]:'的剪影'}，把${s.which?'蓝':'金'}边移到这里" aria-pressed="${(s.which?s.blue:s.gold)===i}"></button>`).join('')}
  </div>`;
  return `<section class="umbFilm">${head}
    <div class="umbAim"><b>找这两样</b>
    ${['● 金边','◆ 蓝边'].map((w,n)=>`<span>${w} ${sign(s.at*2+n)}${symbols[s.at*2+n]}</span>`).join('')}</div>
    ${view}
    <div class="umbKeys">
    ${[0,1].map(i=>`<div><b>${i?'◆ 蓝边':'● 金边'}　${symbols[i?a2:a1]}${(i?a2:a1)===s.at*2+i?' ✓':''}</b><div class="umbTabs">
     ${b('umbTurn',i?'‹ 挪蓝边':'‹ 转伞',i?-2:-1,'umbBtn') }
     ${b('umbTurn',i?'挪蓝边 ›':'转伞 ›',i?2:1,'umbBtn')}
    </div></div>`).join('')}</div>
    <div class="umbPoint umbPick"><span>也可直接点图</span>${controls('umbWhich',['挪金边','挪蓝边'],s.which)}</div>
    <div class="umbWords" role="status">${capture?st.desc:'先转伞让金边对准第一样，再单挪蓝边。点图移好金边，会自动改移蓝边。'}</div>
    ${s.tip?`<div class="umbHint">${st.hint}</div>`:''}
    <div class="umbPoint">${b('umbShoot',capture?'重拍这截':'按快门','','primary')}
    ${s.miss>=2||s.tip?b('umbHint',s.tip?'收起场记':'看看场记','','umbBtn'):a('umbDry','片场记号')}
    ${more}</div>
   </section>`
 }
 function loans(s){
  const i=s.recipient,c=s.dye,delivered=s.gifts[i]===c&&s.prints[i]===s.frames[i];
  if(s.shots.length!==3)return `<div class="umbMail">${paperCard(2,0)}<div>样片拿到 ${s.shots.length} 截，集齐三截才好做牌子。<br>${a('umbWalk','带伞去拍胶片')}</div></div>`;
  return `<div class="umbRack">
   <b>借伞牌　/　换把伞给街坊</b>
   <div class="umbRow umbPair">${paperCard(i,c)}${photo(i,s.frames[i],true)}</div>
   <div class="umbPickShot" role="status">给${keepers[i][0]}的${keepers[i][3]}伞牌，夹上${scenes[i].name}这一格。</div>
   ${controls('umbColor',dyes,c)}${controls('umbWho',keepers.map((x,j)=>(s.gifts[j]!=null?'✓ ':'')+x[2]),i)}
   <div class="umbPoint">${b('umbGive',(delivered?'已挂到':'挂到')+keepers[i][2],'','primary',delivered?'disabled':'')}</div>
   ${delivered?`<p class="umbThank" role="status" tabindex="-1"><b>${keepers[i][0]}</b>　${keepers[i][4]}</p>`:''}
   <div class="umbTags">${keepers.map(([name,id,where],n)=>s.gifts[n]===null?'':a(id,(i===n?'翻旧帖 · ':'')+where+' · '+dyes[s.gifts[n]])).join('')}</div>
  </div>`
 }
 function content(id,s){
  if(id==='umbCut')return `<figure class="umbPrint"><canvas width="232" height="112" data-umb-pic="cut" aria-label="红伞上有一眼透亮的圆窗，街上的灯透着暖光" role="img"></canvas><figcaption>在伞骨旁边，两排线缝上去。　2013.06</figcaption></figure>`;
  if(id==='umbSketch'||id==='umbWalk'&&S.guest)return `<figure class="umbPrint"><canvas width="274" height="156" data-umb-pic="sketch" role="img" aria-label="八片红布里的两扇小窗，一扇锁金边，一扇镶蓝边"></canvas><figcaption>八股伞　/　灯泡梨画的第一张</figcaption></figure>`;
  if(S.guest)return '';
  if(id==='umbWalk')return pane(s);
  if(id==='umbLoan')return loans(s);
  const i=keepers.findIndex(k=>k[1]===id);
  if(i<0||s.gifts[i]===null)return '';
  return `<aside class="umbMail" data-echo-target><div class="umbPair">${paperCard(i,s.gifts[i])}${photo(i,s.prints[i])}</div>
    <div>${Q.replyMark(keepers[i][1])}<b>${keepers[i][0]}　·　今日借伞</b><br>${keepers[i][4]}<br>${a('umbLoan','回资料室换把伞')}</div></aside>`
 }
 function hydrate(root){
  for(const item of root.querySelectorAll('[data-umb-sign],[data-umb-card],[data-umb-pic],[data-umb-still]')){
   const g=art(item,item.width,item.height);
   if(item.hasAttribute('data-umb-sign'))badge(g,14,14,+item.dataset.umbSign);
   else if(item.hasAttribute('data-umb-card'))ticket(g,...item.dataset.umbCard.split(':').map(Number));
   else if(item.hasAttribute('data-umb-still'))still(g,...item.dataset.umbStill.split(':').map(Number));
   else if(item.dataset.umbPic==='cut')frame(g,0);
   else if(item.dataset.umbPic==='sketch')wheel(g,0,1,3);
   else{const s=load();wheel(g,s.at,s.gold,s.blue,s.at,s.seen)}
  }
 }

 function action(key,val,btn){
  if(!['umbLook','umbTrip','umbShoot','umbTurn','umbHint','umbWhich','umbColor','umbWho','umbGive','umbFlip','umbRetake'].includes(key))return false;
  if(S.guest)return true;
  const root=btn.closest('[data-umb-slot]');if(!root)return false;
  const s=load(),st=scenes[s.at],n=+val,id=root.dataset.umbSlot,keyboard=btn.matches(':focus-visible');
  let say='',target='[data-act="'+key+'"][data-val="'+val+'"]';
  function rotate(step){s.gold=mod(s.gold+step);s.blue=mod(s.blue+step)}
  function reveal(){
   for(const a of [s.gold,s.blue])if(!s.seen.includes(a))s.seen.push(a);
   say='金边　'+symbols[st.map[s.gold]]+'　·　蓝边　'+symbols[st.map[s.blue]];
   if(s.gold===st.aim[0])say+=s.blue===st.aim[1]?'。两扇窗都齐了，按快门。':'。金边对好了，单挪蓝边。'
  }
  switch(key){
   case 'umbLook':
    if(!s.which){rotate(n-s.gold);s.which=1;reveal()}
    else if(n===s.gold)say='这一片归金边。要挪金边，先按下面的「挪金边」。';
    else{s.blue=n;reveal()}
    break;
   case 'umbTurn':{
    const d=Math.sign(n);
    if(Math.abs(n)===1)rotate(d);
    else{s.blue=mod(s.blue+d);if(s.blue===s.gold)s.blue=mod(s.blue+d)}
    reveal();break
   }
   case 'umbWhich':s.which=n;say='下一次点图移'+(n?'蓝':'金')+'边。';break;
   case 'umbHint':s.tip=!s.tip;break;
   case 'umbRetake':s.adjust=true;target='[data-act=umbShoot]';break;
   case 'umbFlip':{
    const place=id==='umbWalk'?s.at:s.recipient;
    if(!s.shots.includes(place))return true;
    s.frames[place]=(s.frames[place]+1)%3;
    target='[data-act=umbFlip]';break
   }
   case 'umbTrip':{
    s.adjust=false;s.at=n;s.tip=false;s.miss=0;s.which=0;s.seen=[];
    const pair=s.shots.includes(n)?scenes[n].aim:[0,2];s.gold=pair[0];s.blue=pair[1];break
   }
   case 'umbShoot':
    if(s.gold!==st.aim[0]||s.blue!==st.aim[1]){
     say=s.gold!==st.aim[0]?'镜头里的'+symbols[st.map[s.gold]]+'挡住了画面。先转伞，把金边对准'+symbols[s.at*2]+'。':
      '第一样看清了。金边别动，把蓝边挪到'+symbols[s.at*2+1]+'上就好。';
     s.miss=Math.min(19,s.miss+1)
    }else{
     if(!s.shots.includes(s.at))s.shots.push(s.at);
     Q.audio?.camera?.();s.adjust=false;s.tip=false;s.miss=0;target='[data-act=umbFlip]'
    }
    break;
   case 'umbWho':s.recipient=n;break;
   case 'umbColor':s.dye=n;break;
   case 'umbGive':
    if(s.shots.length!==3)return true;
    s.gifts[s.recipient]=s.dye;s.prints[s.recipient]=s.frames[s.recipient];S.tasks.umb=s;persist();
    refresh();
    const note=paper.querySelector('.umbThank');
    if(keyboard)note?.focus({preventScroll:true});
    note?.scrollIntoView({block:'nearest'});
    return true
  }
  S.tasks.umb=s;persist();root.innerHTML=content(id,s);hydrate(root);
  if(say)root.querySelector('.umbWords').textContent=say;
  if(key==='umbShoot'&&root.querySelector('.umbProof'))root.querySelector('.umbProof').scrollIntoView({block:'nearest'});
  if(keyboard){
   const next=root.querySelector(target)||root.querySelector('button:enabled');
   next?.focus({preventScroll:true});next?.scrollIntoView({block:'nearest'})
  }
  return true
 }
 Q.modules.push({
  block(r){
   if(!['umbCut','umbSketch','umbWalk','umbLoan'].includes(r.id)&&!keepers.some(x=>x[1]===r.id))return '';
   const body=content(r.id,load());
   return body?`<div data-umb-slot="${r.id}">${body}</div>`:''
  },action,hydrate
 });
})();
