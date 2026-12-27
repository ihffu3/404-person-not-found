// 书写社。旧信封、旧衣架各系一道纸签，画和票都照旧收着。
(() => {
  'use strict';
  const A='砚边草',B='余一寸',C='印匣子',G='毛线背心',P='梨核儿',D='四号电池',E='海螺耳',F='压脚板',H='半截天线',J='小半卷';
  function post(id,site,who,date,title,text,opt){
    Q.page(id,site,title,who,date,text,opt);
    return (name,at,body,links=[])=>Q.reply(id,name||who,at,body,links);
  }
  const add=(from,to,label)=>(Q.more[from]??=[]).push([to,label]);
  add('vcrAir-8','dplAsk','当年谁接了这四个大字');
  add('votPress-7','dplHook','钉子上没挂奖状，家里倒多了张纸');
  add('votEar-3','dplRoll','她妈妈要写的那一张，找到半截');
  add('vcrPrint-8','dplCover','账本上那些圈，后来拿什么套好');
  add('votEar-5','dplComb','最后一个字，这回用梳子追');
  add('vcrPrint','dplDesk','给装画的信封写四个字');
  add('dplAsk','dplRoll','同一张格纸，十年后还有人用');
  add('dplAsk','dplDesk','去书写社把这四个字写完');
  add('dplHook','dplRoll','带回家那张纸的照片');
  add('dplHook','dplDesk','给这根衣架添张手写的');
  add('dplRoll','dplTurn','把压在下面的字放出来');
  add('dplTurn','dplSwap','谁在社里头一个交了学费');
  add('dplSwap','dplPouch','去资料室翻一翻旧练习簿');
  add('dplPouch','dplCover','来借旧簿子的那家人');
  add('dplPouch','dplComb','还拿得出那把梳子吗');
  add('dplCover','dplInk','一张纸上怎样让两个人都留个记号');
  add('dplComb','dplInk','来刻印的也要留一撮头发');
  add('dplInk','dplDesk','试试看，一盒朱砂能蘸几下');
  add('dplGrass','dplDesk','笔洗在这里，纸在那边');
  add('dplBox','dplDesk','开匣子挑一方印');
  add('dplEdge','dplDesk','给纸条齐个边');
  Q.people[A]={id:'dplGrass',ico:'fish',sig:'洗笔水搁远点，喝茶的也在。',online:'晚饭后，把饭桌挪到窗下',
    hobby:'在旧挂历背面写大字，用水盂栽铜钱草',friends:[C,B,G],avatars:['2009 豁口里的铜钱草','2011 两只洗笔碗','2019 睡在笔架上的蚕']};
  Q.people[B]={id:'dplEdge',ico:'image',sig:'裁好再量，尺寸最稳。',online:'修完最后一张相框的玻璃',
    hobby:'装画，听评书，给小画配过大的框子',friends:[A,E,C],avatars:['2011 纸边一寸红','2019 框里一小块天','2022 蜻蜓落在直尺上']};
  Q.people[C]={id:'dplBox',ico:'folder',sig:'盖在手背上的，记得先照镜子。',online:'把今天刻的字印正过来看完',
    hobby:'刻小肖形印，收各式点心匣，爱看窗上的鸟脚印',friends:[A,F,B],avatars:['2009 松鼠松子匣','2019 落雪的三趾印','2022 红底白梳子']};
  Q.doorbell.dplGrass=['你留下的脚印是干的。我今早浇完花往屋里走，拖鞋底下一个绿圈跟了我半间屋。','铜钱草也跟进来了？','一片叶子。卡在鞋底破洞里，倒把洞塞牢了。摘走那片，水立刻冒了出来。','dplAsk-4','原来还拿碗接过水'];
  Q.doorbell.dplEdge=['脚印留在白边上，刚好。昨天收了一幅画，送来的小姑娘说四边都得给她留足地方。','还要在边上画什么？','她家那条狗。追着自己尾巴跑，正中间怎么画都不够长，沿四条边才跑得完一圈。','dplTurn-4','这一回我压住了别人一条边'];
  Q.doorbell.dplBox=['地上多了你的脚印，窗台上多了两行小叉。偏有一行只来不走，我把窗户打开又看了一遍。','有一只鸟留下了？','有一只把脚缩到肚子底下，蹲着打盹。我在纸上替它画了只小板凳，叫它换只脚。','dplInk-5','还有一双小脚挤进了印里'];

  const ask=post('dplAsk','forum',A,'2009-12-07 08:04','接楼下那位的活，大字四个，小字十来个',
    '活动室后头黑板报是我写的。奖状能写，两个收奖的要不要自己来？晚上饭桌腾出来，砚台我带。小的坐靠窗这头，灯泡就在上头。',{
      board:'书写社',tags:'求字 写字 毛笔字 手写奖状 家里 两个人 四个大字 书写社',
      links:[['vcrAir-8','六点半那会儿谁在问'],['vcrVest','小凳子已经有人包好脚']]});
  ask(G,'2009-12-07 08:31','坐我家那头能看得见我写反了没有吗？我想给她写一个大大的好。');
  ask(A,'2009-12-07 08:44','纸先对折再对折，展开四个格子。你只想写一个好，就往当中那么一写。剩的让她补。');
  ask(P,'2009-12-07 12:27','我想两个都当老师。早晨她教我，放学我教她。能一行就把我俩都写上吗？');
  ask(A,'2009-12-07 13:05','你来我还得拿只碗。你外婆说上回你学写雨，四点从纸上滴到桌子上去了。');
  ask(C,'2009-12-07 15:22','要用印说一声。门房给我的橡皮我还没擦过，刻两只手，一边一只好不好？');
  ask(D,'2009-12-07 20:34','来接人。门里那张纸铺着有一桌大，最右边的角搁在谁膝盖上？');
  ask(G,'2009-12-07 20:58','搁我这儿。题头商量好了，一人一手。小字写「你教我一手，我也教你一手」。今晚先描描，等我俩挑好画，再往上搁。');
  ask(A,'2009-12-07 21:12','那我先留个样儿，大的带回去给你们接着描。多划了半摞格子，愿意来的楼里喊一声。');

  const grass=post('dplGrass','home',A,'2009-12-08 19:08','左手边那碗，喝不得',
    '洗笔的碗跟家里吃面的一样，沿上磕了个豁。今早孩子把班里分的铜钱草领回来，问我能不能把碗借给它住。一住笔就没地方洗了。',{
      skin:'lotus',tags:'铜钱草 水盂 书写社 笔洗 大字',
      links:[['dplAsk-4','昨天晚上多带的那只']]});
  grass(C,'2009-12-08 19:46','我那只泡饼干的碗给你。碗底画了两条鱼，你们一家能分得清吗？');
  grass('','2009-12-08 20:12','看得见鱼的时候都分得清。写过三行，鱼要到清早才出来。');
  grass('','2011-08-24 20:03','添一只新碗，跟那只鱼的挨着。一个管头一道，一个管第二道。到今天，面倒是全盛在小锅里吃了。');
  grass(B,'2011-08-25 16:16','那只豁口的借我描几天。草沿着豁口往下长，家里正缺个趴着的东西做样子。');
  grass('','2019-05-02 19:27','搭笔的架子上趴着一条白胖子。哪家小同学把我的笔架连桑叶一起请回去吧，留我一支笔够用了。');
  grass(P,'2019-05-02 20:05','是不是门口那个拿鞋盒的？她今天问了我三回，一盒吐司吃完能不能替她养蚕。');
  grass('','2022-06-24 20:36','蚕宝宝当年的主人来交练习。她把一条长横写到纸外面去了，桌角一条胖尾巴，像来看过我。');
  grass('','2023-08-17 07:04','花盆今天分了屋。左手边仍旧是那只豁碗，拿去讲课的这一株随了把小勺子，叫人家少浇一口。');

  const box=post('dplBox','home',C,'2009-12-11 17:06','我有个藏松子的匣子，盖子一按就开',
    '从前里面装松子糖，我舅从外地一趟带回两盒。现在红盒装印，蓝盒搁擦手的纸。两只松鼠一蹲，连给我开柜门的都跟着屈了腿。',{
      skin:'lemon',tags:'松鼠 印匣 橡皮章 印章 刻印 手艺',
      links:[['dplAsk-5','那块还没有擦过的橡皮']]});
  box(A,'2009-12-11 18:28','我看见蓝盒里还有颗松子，替你剥了半天，牙齿都快咬红了。');
  box('','2009-12-11 18:45','老兄！那是昨儿才刻的，给它留个仁吧。');
  box('','2011-09-11 10:19','中秋又多只扁的。铁盖正好给我当小镜子用，照字反过来缺了哪一笔。老婆照了照，说少画半根眉毛。');
  box('','2019-01-09 08:09','煤棚上一行鸟印，前头三趾分得挺开。小的叫我把它刻在章上，出了门往雪里按，说他刚才也来过。');
  box(B,'2019-01-09 09:26','来我店门口按一个。前面有一串锯齿底的，我想知道这俩谁脚大。');
  box('','2022-06-28 17:38','蓝盒归人家装梳子，换我一块小木头。今晚试一试露出齿尖，两道印贴到一块儿刚好打场架。');
  box(F,'2022-06-28 19:08','擦手纸挪哪儿啦？上来帮你把盒子擦了一遍，左手盖出半棵树，右手还差一截树干。');
  box('','2023-08-17 09:56','擦手纸搁红盒里。旧章搬到我舅今年带来的新盒里。一个透明小窗，连着看了两天，还有两只松鼠没过来。');

  const edge=post('dplEdge','home',B,'2011-05-05 12:37','我家相框最小能小到多小',
    '来裱画的拿来一张红纸，夹在公交月票后面，说总共就这么一根红线，尽力做。裁玻璃那位叫我明天来，他回去找个眼镜片。',{
      skin:'vinyl',tags:'裱框 装裱 量尺寸 月票 纸边 红纸'});
  edge(A,'2011-05-05 19:22','巧了，前天有人来学写横，写完拿了剪刀沿上下那么一剪，剩下这么一条。');
  edge('','2011-05-06 12:44','我也当是别人剪下来的。今天来取画说是她女儿划的，横过来一艘船，竖起来是桅杆。做好给她摇一摇，两样都有。');
  edge('','2012-01-15 11:53','放假裁剩半个框，搭窗边晾了一宿，清早一拉窗帘，带回两只鸽子。');
  edge('','2019-05-18 07:48','新做的小框不贴背。朝南举起来，框里面一块蓝，旁边还有个正往里探头的。');
  edge(E,'2019-05-18 09:23','探头的是我。拿来拍个开头，等人走过去，剩下的半条街都在框外面响。');
  edge('','2022-06-26 12:21','以前拿尺子拍苍蝇，现在不敢，顶上停了一只大蜻蜓。前后两双翅，伸得比直尺还直。');
  edge(C,'2022-06-26 13:36','那就拿它量一量。尾巴占几格？我手边有块石头，还缺一条尾巴伸进来。');
  edge('','2022-06-26 15:23','量到第三格它挪了个地方。明天我去借两把尺，搭个直角，横竖都给你。');

  const hook=post('dplHook','forum',E,'2011-08-24 07:57','替我妈占一个座，她说毛笔头也该梳一下了',
    '昨晚我跟她说奖状先不忙挂，她问那学写大字还来得及吗？她当年有一支毛笔，藏在毛线篮里。昨天梳完了，羊毫梳出一篮子灰。',{
      board:'书写社',tags:'学写字 奖状 旧毛笔 海螺耳 一枚钉子 衣架',
      links:[['votEar-3','钉子上挂毛巾那阵'],['votPress-5','我妈先准备了什么']]});
  hook(A,'2011-08-24 08:14','凳子管够。练大字的格纸我还有，带回两张去，家里桌子抹抹干净就能开写。',[['dplAsk-8','前次两个人来只用了一张']] );
  hook(E,'2011-08-24 08:25','她问上回那四个字，她能不能也照着写？我替她拿了把塑料梳子，笔毛紧贴着梳背，都朝一个方向。');
  hook(G,'2011-08-24 08:47','你写，我俩还没挑好底下放什么。她带来两张糖纸，我收过来放在本子里了。');
  hook(B,'2011-08-24 09:22','找块板垫一下。书写社那个圆桌，手靠在边上往下一压，跟前的人就知道你在写竖。');
  hook('','2011-08-24 18:54','拿回来了。她在第一格写个一，楼底下人喊买菜了。她拿铅笔走得比毛笔快，在下面交代了我一句话。');
  hook(F,'2011-08-24 19:11','你就趁机翻翻她的毛线篮。那条毛巾顶上还缺个挂耳，我找不出她家那种蓝。');
  hook('','2012-01-14 18:12','衣架拿回来了。我妈把练习的纸折两折，夹在写字那本书里。那天她买菜回来，我正在拿筷子夹她的笔毛。',[['votPress-7','空出来的钉子正好用上']]);
  hook(A,'2012-01-14 20:45','这笔只要还在筷子上夹得住，拿来教大家写点。前些天我有一支，写完三点水自己瘦成了一竖。');


  const roll=post('dplRoll','pic',B,'2019-05-18 15:22','社里收笔迹，我拍到一张让我妈高兴坏了的',
    '来拍画框的带来一本旧字帖。把里面那张折得厚厚的纸抽出来，上头一个大字，底下一个小字。我妈说她认得，这是当年咱们这里画白鹭的那位拿的一等奖。她还记得报上登了一整排。',{
      board:'街坊晒图',tags:'旧照片 一等奖 奖状 练习纸 书写社 画框 纸边 一等',
      detail:'用两片废相框把折角压住了。灯从右面打过来，左边有幅梳齿一样的影子。左下角那团灰是铅笔字，我拿手一蹭，少了个角。',
      links:[['dplEdge-5','今天早上来拍小框的人'],['votPress','她当年在报摊看见的鸟']]});
  roll(H,'2019-05-18 15:44','阿姨能再替我认一眼么，我家那条小船排在哪儿？当年上头那一盏灯我画了三回。');
  roll(B,'2019-05-18 16:03','她说那天有风，可能在背面。我再压平一点看看，别给人家压坏了。');
  roll(A,'2019-05-18 16:34','你先数数格子。一排有四个格子的话，头一个字好多人家都有。底下小字也该有一行。');
  roll(J,'2019-05-18 17:16','这故事我还添过半截。晾起来那天风倒是不小，最后面有一只跟人打了个照面。',[['votStill','还给人家取了乳名']] );
  roll(E,'2019-05-18 18:49','余一寸你叫阿姨先别高兴，我妈才进门，听了立刻回头去看墙上那个钉子。拿纸来，右手那道木框拆掉。');
  roll('','2019-05-18 18:57','框没钉上，两块木头摆着压角的。底下那卷我还当是账单呢，怕给人家价钱也照进去。');
  roll(E,'2019-05-18 19:06','准你揭。看见个菜字往回卷一点，后头有盐有醋的，用不着一道登。');
  roll(C,'2019-05-18 19:27','我来按着纸头。两只匣子够不够沉，不够我再把月饼盒也拿来。');

  const turn=post('dplTurn','forum',E,'2019-05-19 09:41','我妈拿了个“一等”，当年那桌人请进',
    '右手那截木头拿走，纸自己卷回去一半。借两只铁盒把它压住。这回我把四个格子都摊给大伙儿看，铅笔字只抄到句号。',{
      board:'书写社',tags:'一等 等我买完菜 折页 一人一手 海螺耳 练字纸 大字 奖状',
      detail:'头一个格子里的「一」是毛笔写的，底下写着「等我买完菜回来再写。」第二格那个「人」字，她买完菜头一回写，第二笔分了岔。后面两格没填。昨晚上我问她，叫谁等？她说也没别人了，桌边就蹲着个手痒的。',
      links:[['dplRoll','压着折角的那张照片'],['dplHook-5','当年铅笔走得比毛笔快'],['votOld-5','那年票箱封了没再开']]});
  turn(A,'2019-05-19 10:07','等了这一桌人。第二个格子那一点墨往右下拖着，你看像不像你妈拿的菜篮子。');
  turn(H,'2019-05-19 10:22','我给她家那只鸟让了里子。你们仨要是再叫我给它让一回地方，这次往外挪，让它从领口探个头。',[['votLining','晒过的这一面朝哪儿']] );
  turn(E,'2019-05-19 10:37','我拿去给她看，她说原来只打算写「一人一手」。我在旁边磨了半天墨，等她出门就开始摆弄毛笔。她这句话是防我的。');
  turn(B,'2019-05-19 11:03','回家挨说了。我妈说以后不许我给人家装画两头都扣上，留个边叫人看清楚。我把店里那块「一等玻璃」也翻过去了。');
  turn(F,'2019-05-19 12:49','当年那只衣架没收走吧？拿一截细绳往左右拴，纸上两个大字正好在下面，怎么抖都掉不下来。');
  turn(E,'2019-05-19 13:08','还在。她说还欠两个字，等什么时候我肯坐下来跟她认真学一手，她再接着给我写。');
  turn(C,'2019-05-19 14:16','算我一个旁听的。开课前我得先和你们借个铅笔，好久没见有人把一个等字写得像头上顶着小花盆。');

  const swap=post('dplSwap','forum',A,'2019-06-01 08:14','小黑板借回来了，想学写字的带一样拿手的来',
    '见过一对轮着当老师的。今天社里腾张桌，谁来找我学写字，我得反过来跟他学一样。一个钟头，头半个我管，后半个听你的。先说好，不学喝酒。',{
      board:'书写社',tags:'一人一手 互教 学费 交换 手写字 练字 师生 大字',
      links:[['dplTurn-6','谁还欠两个字'],['dplAsk-3','最先想到两个都当老师的人']]});
  swap(C,'2019-06-01 08:33','学怎么洗印泥盒？把盒沿一抹，十根指头摊开，你猜哪根是干净的。');
  swap(B,'2019-06-01 09:12','我带根棉绳去。教你空手量一寸，记在手上，下回人问带了尺子没有，把手伸出来。');
  swap(A,'2019-06-01 09:29','你俩先后排好。隔壁菜摊领了个小娃娃来，非要拿她的系鞋带换我写一个鱼。');
  swap(P,'2019-06-01 13:11','学会了吗？外婆教我那会儿两边打结，我头一回把两只鞋系在一块儿，站起来才知道不对。');
  swap('','2019-06-01 13:40','她叫我打两只耳朵，回头要加条尾巴。现在脚上两只小白兔，到家都舍不得脱。后来到的呢？');
  swap(B,'2019-06-01 14:02','人在门外。我正在教提菜篮那个大姐，量完手上这寸，她要我陪她去扯段松紧带。');
  swap(C,'2019-06-01 16:18','我到的时候屋里还剩一只鞋。谁捡到一张红纸还给我，今天右手小拇指头按下来的那一点太像一颗枇杷了。');
  swap('','2019-06-01 16:37','收到练习簿里了。你带小拇指头一起来领，按上吻合才许带走。');

  const pouch=post('dplPouch','room',C,'2022-04-30 16:10','写在反面的东西，整理时能不能也给留一页',
    '书写社三年前那本练习簿交来啦。正面全是习字，背面什么都有。刚才听说要裁下来贴进册子，我这会儿才跑上楼，剪刀还没有开张吧？',{
      board:'民间抄本',tags:'练习簿 练习本 双面 手拓 书写社 枇杷 一人一手',
      detail:'扉页是借用登记，合上。大家点头给看的三张：一条鱼背面系着一双兔耳朵，一寸长的横翻过去画着一只左手，点成枇杷的那张后面还有人用铅笔添了一张张着的嘴。',
      links:[['dplSwap-8','原来说对过手指就还我'],['dplSwap-2','那一寸写在哪只手上']]});
  pouch('值班员小汪','2022-04-30 16:24','剪的是托纸。给你们挖了口小窗，整张往四角里一塞，两边都能看。');
  pouch(C,'2022-04-30 16:33','吓一跳，半路赶着上来，手里还捏着一只烙饼，那张嘴朝我这边张得更大了。');
  pouch(B,'2022-04-30 17:22','一寸那页别照实量。我往手上比过，那天拇指斜过去了，得从指头肚量起。');
  pouch(G,'2022-05-01 06:43','把前头那只兔子借我画一个行吗？我有个信封，封口一打开就翘起来，我要给它系双耳朵。');
  pouch(A,'2022-05-01 07:20','跟我来，鞋还留着，给你看看怎么系。你家那张纸挑好画没有？');
  pouch(P,'2022-05-01 09:17','她回家找鞋带去了。现在拿了个大信封等着装两张，最上面要写字的地方才这么长。',[['vcrPrint-4','装画那只信封']] );
  pouch('值班员小汪','2022-05-01 09:31','等你俩系好了也来教教我，这册子翻到背面要散，我拿鞋带绑了六个扣，再拆就得用剪刀了。');

  const comb=post('dplComb','dv',E,'2022-06-21 20:44','小片名才四个字，我妈拿一把梳子坐到第三排',
    '她要看我怎么叫片名从右边走进来，我说先听你的课。她把我头发重新分开，让我照她的样子给自己梳一次。我们俩头顶上翘的方向正好相反，弄完照镜子，看着像大门开了。',{
      board:'片名练习',tags:'梳头 手写字幕 片名 师生 母女 卷毛鹭 一人一手',
      links:[['votEar-7','谁头上那撮向右'],['dplTurn-6','一直拖到今天才上这堂课']]});
  comb(J,'2022-06-21 21:15','你们用的什么片名？我今天去拿片，刚走到门口，幕上出现一个大大的手。');
  comb(E,'2022-06-21 21:32','一人一手。第三个字走完，最后那个滑到一半不动了。是我妈拿她的梳子压住了键。');
  comb(F,'2022-06-21 21:55','小时候我妈也给我梳。她先绕到我背后，我一路往前挪，她就一路跟。你们怎么让自己坐住的？');
  comb(E,'2022-06-21 22:18','把发梢理开，一小绺一小绺往上梳。我以前在耳朵那里老打结，还以为真有一只小海螺住在里面。',[['votEar','梳到这里要停一下']] );
  comb(H,'2022-06-22 07:52','课学完了，剩下那两个大字收到了没有？我爸伸手量一下，最后那个手字比他手掌宽一寸。');
  comb('','2022-06-22 12:39','昨晚拿回家她就坐下写齐了。字帖和原样都还她。我想摹下一份，搭她那只老衣架底下。上面四个字，下面说她教我梳头，我教她排片名。');
  comb(A,'2022-06-22 13:16','来摹。还有一户正好要写这几个字，纸边留一道空，拐角上好给人家盖个小章。');

  const cover=post('dplCover','forum',P,'2022-06-23 13:14','装画那个信封，画拿出来以后，它就没用了么',
    '先把问题贴这儿。外婆想给信封系带子，让两只耳朵能垂下来。到时候照片拿开，一张上墙一张去冰箱，我俩教来教去那本小账簿塞进里面。',{
      board:'书写社',tags:'大信封 奖状照 账簿 小账本 冰箱 画 纸套 一人一手',
      links:[['vcrPrint-8','学会一样画一个圈'],['dplPouch-4','两只耳朵长在哪儿'],['dplAsk-7','当年说好写哪两句']]});
  cover(G,'2022-06-23 13:37','有的用。她小时候那个本子两头卷，给它套上信封，四边压平了我好接着往里写。');
  cover(B,'2022-06-23 14:22','另做一道宽纸套在外面。左右两头折到背面挽起来，纸上写字，信封上原来有的字就都保住了。');
  cover(D,'2022-06-23 15:18','我就想知道上回写了一半那张清单还在不在，妈，我找着一盒毛线，里面的红够不够给你打四只？');
  cover(G,'2022-06-23 15:59','够。清单去年写完就拿去买菜了。谁再问我缺什么，一支写小字的好笔，刚才就想起来了。',[['vcrPrint-6','去年那张清单还没它']] );
  cover(P,'2022-06-23 18:39','行，画还是一人一张。大字留给你，我把小字照你那张又写一遍，写得最像的居然是中间那个逗号。');
  cover(E,'2022-06-23 19:31','我跟你学！我家也有个老师，想拿纸套在木头杆上，两头一弯，下面还好挂件衣服。',[['dplComb-6','她自己那张已经写完啦']] );
  cover(B,'2022-06-23 20:41','两张一块儿裁，头尾两道对折，不用糨糊。写完装画那个留个记号，省得我把梳子塞给你俩。');
  cover(G,'2022-06-24 06:16','梳子真给我，我就拿来梳一梳毛线。我们那个画一只梨，底下留个小圈，正好给她又记上一笔。');

  const ink=post('dplInk','forum',C,'2022-06-29 17:52','一把梳子一颗梨，剩一块石头刻什么',
    '两张纸放一块儿，梳齿和梨把子谁也碰不着谁。桌角还有一小方石头，刻个两边都能用的吧。想了半天想不出，上来请几个当过老师又当过学生的出出主意。',{
      board:'书写社',tags:'印章 石头 肖形印 篆刻 朱砂 书写社 梳子 梨子 钤印 钤章',
      links:[['dplCover-8','说好给梨子留个圈'],['dplComb-4','梳子先走发梢']]});
  ink(B,'2022-06-29 18:10','师傅一个徒弟一个，刻两只巴掌。我的借你比划，手大，拇指头尖最容易认。');
  ink(G,'2022-06-29 18:26','手大不好刻。试试看桌子底下，俩人坐一块儿，谁家老师的脚不爱往学生那边伸？');
  ink(A,'2022-06-29 19:22','好家伙，低头一看，一双皮鞋冲我踢着呢。我把桌子又往那边挪了点。');
  ink(E,'2022-06-29 19:55','同意。左脚长一点，右脚小一点，我穿我妈的拖鞋，她穿自己的。踩过蓝砖，地上两只大小脚。');
  ink(C,'2022-06-30 12:47','长的短的各一只。印里头朝前排好。我倒过来刻，刻到一半拿起石头一看，幸好两只脚没有一齐往左拐。');
  ink(P,'2022-06-30 14:18','给我看看。用我外婆的话讲，盖在字上头，一人一手就成了一人一脚。');
  ink('','2022-06-30 15:41','那就留底下两个角。碰到小字也不成，脸朝上，先在印盒里轻轻蘸一回。三方都能借，自己挑。');
  ink(B,'2022-06-30 16:23','我留两块没有折痕的给你们。纸套绕到底下，梨也好脚也好，给我离那道折印远点。');

  const deskPost=post('dplDesk','forum',A,'2023-08-17 11:32','手写奖状　｜　桌上两张纸，留给两对小老师',
    '一人一手。到我这儿来，先试四个大字，再挑一方小印。纸做成活的，取下来就能看原来的信封和衣架。谁先来领看你先写哪张。',{
      board:'书写社',tags:'手写奖状 手写奖壮 手写奖狀 奖状 书法 写字 毛笔 描红 描字 练毛笔字 写大字 一人一手 老论坛 书写社 钤章 铃章 钤印 盖章 盖印 书法游戏 印泥 肖形印 刻章 练书法',
      detail:'四格从左往右写，每笔从绿点起到红圈收。写好把章蘸红，往纸脚留白处按，别盖住小字。身边没有笔，点「跟写一笔」也行。\n两份纸签分开收。旧信封里面放账簿，衣架这一份贺她俩学会新手艺。旧照片谁也别拿走，收音机罩的票也不用再数啦。',
      links:[['dplAsk-7','大字和小字的来历'],['dplCover','这两张纸怎么套'],['dplTurn','她家那“一等”'],['dplInk','看看石头上刻了什么']]});
  deskPost(B,'2023-08-17 11:50','桌面是我拿相框木料拼的。纸脚两块留白，左边右边都可以。字底下空得不多，往旁边挪挪。');
  deskPost(G,'2023-08-17 12:04','今天先拿账簿等你。新一圈是我教她把开了口的毛衣补得认不出哪里坏过。');
  deskPost(E,'2023-08-17 12:15','刚把衣架上那件衬衣拿下去。正面照着她写的四个字，背后我也有一句，等纸一递过来我就写。');
  deskPost(C,'2023-08-17 12:32','印盖完拿起来，朝上看看有没有漏哪个角。真想换一方，你来，我把小盒子再打开。');
  deskPost(P,'2023-08-17 13:04','补得很像。早上挤破一颗蓝莓蹭到袖子上，洗完找了一中午也没找着那个老地方。');
  deskPost(A,'2023-08-17 13:25','现在知道我为什么用深色的袖套了吧。我的这副左边写过一整行，今天换到右边接着写。');


  const dark='#272138',plum='#642c41',red='#b52428',coral='#e95c45',gold='#ffbf4c',lemon='#ffe696',paperTone='#fff1cd',
    ivory='#fffbe9',rust='#aa512c',tan='#db9050',pine='#194845',teal='#217a70',mint='#73c589',lime='#ccda6b',blue='#35639a',ice='#96d8df';
  function combMark(g,x,y,base,teeth){
    g.dot(x,y-4,10,6,base);g.box(x-10,y-4,21,5,base);
    g.line(x-6,y-4,x-2,y-6,teeth);g.line(x-2,y-6,x+3,y-4,teeth);
    for(let i=-10;i<=10;i+=3)g.box(x+i,y,2,8,base);
  }
  function pearMark({line:l,dot:d},x,y,color){
    l(x-1,y-5,x+2,y-10,color,2);l(x+2,y-8,x+6,y-8,color,2);l(x+4,y-7,x+7,y-6,color,2);
    d(x-1,y-3,5,4,color);d(x,y+4,8,6,color);
  }
  function feetMark({dot:d},x,y,col){
    for(const i of [-1,1]){
      const q=x+i*5,r=y+2*i;
      d(q-i,r+5,2,3,col);d(q,r,3,4,col);
      d(q-i*2,r-6,1,2,col);d(q+i,r-6,1,1,col);d(q+i*3,r-5,1,1,col);
    }
  }
  function cut(g,x,y,index,col=red,base=ivory){
    const {box:b}=g;
    b(x-14,y-14,29,29,col);b(x-12,y-12,25,25,base);b(x-11,y-11,23,23,col);
    [pearMark,combMark,feetMark][index](g,x,y,base,col);
    b(x-14,y-9,1,3,base);b(x+11,y+13,3,2,base);b(x+10,y-12,2,2,base);
  }
  const portraits=[
    ({dot:d,box:b,poly:p,line:l})=>{
      p(dark,[3,16,29,16,25,26,20,29,11,29,7,26]);p(ice,[5,17,27,17,23,25,18,27,11,26,7,23]);
      d(16,17,12,3,blue);d(16,17,11,2,pine);l(11,17,8,10,mint,2);l(18,17,21,7,teal,2);
      for(const [x,y] of [[8,11],[22,7],[15,7]]){d(x,y,5,4,pine);d(x,y-1,4,3,mint);l(x,y,x+2,y-2,lime)}
      b(20,16,3,4,paperTone);l(20,14,24,22,lime,2);d(24,22,4,3,teal);d(25,21,3,2,lime);
    },
    ({box:b,dot:d,line:l})=>{
      for(const [x,y,ink] of [[10,14,dark],[21,22,ice]]){
        d(x,y+3,10,6,blue);b(x-5,y+7,11,3,dark);d(x,y,10,5,ivory);d(x,y,8,3,ink);
        l(x-5,y+4,x+3,y+5,ice);l(x,y,x+6,y-12,plum,3);l(x,y,x+6,y-12,tan);
      }
      b(16,21,2,2,ivory);
    },
    ({line:l,dot:d,box:b})=>{
      b(3,23,26,3,rust);for(const x of [5,23])b(x,19,3,10,plum);l(2,17,27,17,dark,4);b(3,17,25,2,tan);
      for(let j=0;j<5;j++){const x=25-4*j,y=j===2?11:13;d(x,y,4,4,pine);d(x,y,3,3,ivory);b(x,y+2,2,2,lemon)}
      d(7,12,5,5,pine);d(7,11,4,4,ivory);l(4,11,6,11,plum);l(7,11,9,11,plum);l(3,5,10,4,gold);
    },
    ({box:b,line:l,dot:d})=>{
      b(4,5,24,22,plum);b(5,6,22,19,tan);b(7,8,18,15,ivory);l(8,16,23,13,red,3);l(11,15,21,13,coral);
      b(16,25,14,4,lemon);for(let i=17;i<30;i+=3)b(i,25,1,2,dark);d(5,6,1,1,gold);
    },
    ({box:b,dot:d,poly:p})=>{
      b(3,4,26,25,dark);b(4,5,24,23,rust);b(6,7,20,19,gold);b(7,8,18,17,blue);b(7,13,18,12,ice);
      d(20,12,3,3,lemon);d(12,16,4,2,ivory);d(15,16,5,1,ivory);p(pine,[7,25,11,20,16,23,21,18,25,20,25,25]);
      for(const x of [5,26])for(const y of [6,26])b(x,y,1,1,ivory);
    },
    ({box:b,line:l,dot:d,poly:p})=>{
      b(1,22,30,6,dark);b(2,22,28,5,lemon);for(let x=2;x<=29;x+=3)b(x,22,1,x%2?4:2,plum);
      for(const i of [-1,1]){
        for(const y of [4,11]){
          p(pine,[16,15,16+i*11,y-2,16+i*14,y+1,16+i*12,y+4,16,17]);
          l(16,15,16+i*12,y,ice,2);l(17,16,17+i*11,y+1,ivory);
        }
        d(16+i*3,18,2,2,pine);d(16+i*3,18,1,1,lime);
      }
      b(15,4,3,15,rust);b(16,4,1,13,coral);l(15,18,11,22,pine);l(17,18,22,22,pine);
    },
    ({box:b,dot:d,poly:p})=>{
      b(3,4,26,25,plum);b(4,5,24,20,red);b(5,6,22,18,gold);b(6,7,20,16,coral);
      d(11,13,5,6,rust);d(13,13,3,3,coral);d(15,18,5,4,rust);d(19,13,4,4,lemon);
      p(rust,[16,12,16,7,20,10]);b(20,12,2,2,dark);d(22,19,2,3,tan);b(19,16,6,2,plum);b(12,25,7,3,lemon);
    },
    ({box:b,dot:d,line:l,star:s})=>{
      b(2,3,28,25,blue);b(3,4,26,21,ice);b(3,13,26,14,ivory);d(8,14,5,3,ivory);
      for(const [x,y] of [[10,23],[22,15]]){
        for(const i of [-1,0,1])l(x,y-2,x+4*i,y-(i?5:7),blue,2);
        l(x,y,x,y-2,blue,2);
      }
      s(9,8,ivory);s(17,24,gold);
    },
    g=>{
      g.box(2,2,30,30,dark);cut(g,15,15,1);
      g.line(4,2,18,2,gold);g.line(2,3,2,10,lemon);g.box(23,23,3,4,coral);
      g.box(5,21,1,3,tan);g.box(11,4,2,2,red);
    }
  ];
  for(const [i,n] of [A,B,C].entries())Q.people[n].avatars.forEach((s,j)=>Q.portrait(s.slice(5),portraits[i*3+j]));

  function photo(g,open){
    const {ctx,box:b,line:l,dot:d}=g;
    b(0,0,356,152,'#36505b');
    for(let y=0;y<152;y+=7)l(0,y,355,y+13,'#425f6b');
    b(18,9,318,133,dark);b(15,7,318,133,tan);b(17,9,314,129,rust);b(28,18,293,111,plum);
    b(35,25,281,98,'#d0b485');b(32,22,281,98,paperTone);
    for(let i=0;i<4;i++){
      const x=45+65*i;b(x,28,63,58,'#c26952');b(x+1,29,61,56,ivory);
      for(let m=3;m<58;m+=4){b(x+31,28+m,1,2,'#eacac1');b(x+m,56,2,1,'#eacac1')}
      l(x-2,22,x-2,119,'#caa776');l(x-1,22,x,119,ivory);
    }
    ctx.save();ctx.fillStyle=dark;ctx.font='bold 55px KaiTi,serif';ctx.fillText('一',49,73);
    if(open)ctx.fillText('人',114,73);
    ctx.fillStyle='#645346';ctx.font='17px KaiTi,serif';ctx.fillText('等我买完菜回来再写。',47,110);ctx.restore();
    if(open){
      for(const [x,col] of [[9,blue],[303,red]]){b(x,68,35,45,dark);b(x,67,34,43,col);b(x+3,69,28,37,lemon);b(x+4,70,26,35,col);d(x+17,87,8,9,gold);d(x+17,86,5,7,rust)}
    }else{
      b(68,19,245,103,'#8b663e58');b(74,21,240,99,'#fbdfaf');b(72,21,5,99,ivory);
      for(let i=0;i<4;i++)b(84+i*58,29,1,83,'#d1b283');
      for(const x of [21,70]){
        b(x+6,2,24,148,'#46223355');b(x,0,23,148,plum);b(x+2,0,18,148,rust);b(x+2,0,3,148,tan);
        for(let y=3;y<140;y+=7)l(x+7,y,x+17,y+3,'#c36c32');
        d(x+11,12,2,2,gold);d(x+11,135,2,2,gold);
      }
      l(207,108,281,41,dark,7);l(207,107,281,40,gold,5);l(201,116,206,111,paperTone,3);b(199,118,3,2,dark);l(275,45,282,38,coral,5);
    }
  }
  Q.covers.dplRoll=()=>Q.coverCanvas('data-dpl="fold"',356,152);

  // 每个点依次是纸面横坐标、纵坐标和笔肚宽。描写只存偏离范字的少量坐标。
  const strokes=[
    ['一　横',[113,138,6],[121,141,14],[153,138,9],[192,134,9],[210,132,15],[222,136,6]],
    ['人　撇',[311,83,6],[316,91,14],[305,132,12],[286,164,9],[261,185,1]],
    ['人　捺',[309,119,4],[324,140,7],[341,161,11],[356,174,17],[374,178,1]],
    ['一　横',[393,138,6],[400,141,14],[438,137,8],[474,134,9],[493,131,15],[503,136,6]],
    ['手　撇',[624,83,7],[617,86,14],[586,96,9],[553,101,2]],
    ['手　短横',[552,126,7],[559,129,12],[586,125,8],[615,122,10],[636,123,7]],
    ['手　长横',[534,154,6],[542,157,13],[575,154,9],[603,152,8],[637,150,12],[650,153,5]],
    ['手　竖钩',[589,96,6],[595,103,10],[594,146,12],[594,184,12],[589,198,14],[568,181,1]]
  ].map(([name,...pts])=>({name,pts}));
  const W=760,Ht=344,N=strokes.length,names=['给外婆和梨核儿','给海螺耳母女'],
    imprints=['小梨印','木梳印','双足印'],pens=['羊毫','小狼毫','枯笔'],inks=['#21252b','#192f3a','#49404a'],
    lines=['你教我一手，我也教你一手','你教我梳头，我教你排片名'],cornerNames=['左下','右下'];
  const draft=i=>({steps:[],pen:0,seal:i,wet:false,pos:-1});
  const ok=(n,max)=>Number.isInteger(n)&&n>=0&&n<max;
  function clean(row,i){
    if(!row||!Array.isArray(row.steps))return draft(i);
    const steps=[];
    for(let j=0;j<Math.min(N,row.steps.length);j++){
      const s=row.steps[j];
      if(!Array.isArray(s)||!ok(s[0],3)||!(s.length===1||s.length===strokes[j].pts.length*2+1)||
        !s.slice(1).every(v=>Number.isInteger(v)&&Math.abs(v)<=14))break;
      steps.push(s.slice());
    }
    return {steps,pen:ok(row.pen,3)?row.pen:0,seal:ok(row.seal,3)?row.seal:i,wet:!!row.wet,
      pos:steps.length===N&&ok(row.pos,2)?row.pos:-1};
  }
  const finished=p=>p.pos>=0&&p.steps.length===N;
  const has=(tasks,i)=>finished(clean(tasks.dpl?.papers?.[i],i));
  function read(){
    const t=(!S.guest&&S.tasks.dpl)||{};
    return {side:t.side===1?1:0,drafts:[0,1].map(i=>clean(t.drafts?.[i],i)),
      papers:[0,1].map(i=>{
        const saved=clean(t.papers?.[i],i);
        return finished(saved)?{...saved,day:Q.recordedDay(t.papers[i].day)}:null
      })};
  }
  function brush(ctx,k,step,guide=false){
    const style=step[0],pts=strokes[k].pts.map(([x,y,w],j)=>[x+(step[2*j+1]||0),y+(step[2*j+2]||0),w]);
    const cat=(a,b,c,d,t)=>b+.5*t*((c-a)+t*((2*a-5*b+4*c-d)+t*(-a+3*b-3*c+d)));
    ctx.save();ctx.fillStyle=guide?'#b784727a':inks[style];ctx.globalAlpha=1;
    for(let j=1;j<pts.length;j++){
      const a=pts[j-2]||pts[j-1],b=pts[j-1],c=pts[j],d=pts[j+1]||c;
      const span=Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1]));
      for(let u=0;u<span;u++){
        const t=u/span,m=n=>cat(a[n],b[n],c[n],d[n],t),x=m(0),y=m(1),w=Math.max(1,m(2))*[1,.62,.9][style];
        const rx=.45*w,ry=.56*w;
        if(style<2){
          ctx.beginPath();ctx.ellipse(x,y,rx,ry,-.6,0,Math.PI*2);ctx.fill();
        }else{
          const ang=Math.atan2(c[1]-b[1],c[0]-b[0]),dx=Math.sin(ang)*rx,dy=-Math.cos(ang)*ry;
          for(let i=-6;i<=6;i++){
            if(Math.sin((i*21+x+y)*.084)>.71||Math.cos(i*12.44+x*y)>.955)continue;
            ctx.fillRect(x+i*dx/6,y+i*dy/6,1.7,1.7);
          }
        }
      }
    }
    ctx.restore();
  }
  function label(ctx,text,x,y,size,color,bold=false){
    ctx.save();ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font=(bold?'bold ':'')+size+'px KaiTi, STKaiti, SimSun, serif';
    ctx.fillText(text,x,y);ctx.restore();
  }
  function sheet(g,i,p,final=false,hover=null){
    const {ctx,box:b,line:l,dot:d}=g;
    const edge=i?'#195e66':'#973934',shade=i?'#338f89':'#ca5944',trim=i?'#d8ece0':'#f8d8b3';
    b(0,0,W,Ht,'#543133');
    for(let j=0;j<13;j++){
      const x=j*63-11;b(x,0,62,Ht,['#824433','#915435','#a5613c'][j%3]);
      for(let k=0;k<6;k++)l(x+4+k*9,0,x+9+k*9,Ht,'#e6a56e42',2);
    }
    b(23,19,727,318,'#2c212c66');b(17,12,726,318,edge);b(23,18,714,306,tan);b(26,21,708,300,shade);
    b(38,32,684,277,paperTone);
    for(let j=0;j<48;j++){
      const x=27+j*15;d(x,26,3,3,lemon);d(x,315,3,3,lemon);
    }
    for(let j=0;j<19;j++){d(32,36+j*15,3,3,lemon);d(727,36+j*15,3,3,lemon)}
    for(let j=0;j<550;j++){
      const x=40+(j*119.7)%674,y=35+(j*j*5.879)%269;
      b(x,y,j%4+1,1,j%5?'#d9894a26':'#fff9e3');
    }
    for(const x of [48,680]){
      for(const y of [42,266]){
        const top=y<100?y:y+32,dir=y<100?1:-1;
        const left=x<100?x:x+32,side=x<100?1:-1;
        for(const q of [0,12]){
          l(left+q*side,top,left+q*side,top+(32-q)*dir,edge,2);
          l(left,top+q*dir,left+(32-q)*side,top+q*dir,edge,2);
        }
        b(left+(side===1?4:-8),top+(dir===1?4:-8),5,5,shade);
      }
    }
    if(i===0){
      l(104,41,313,41,edge,3);l(445,41,652,41,edge,3);
      for(const x of [104,652]){d(x,41,7,7,edge);d(x,41,4,4,lemon)}
    }else{
      b(111,40,538,3,edge);for(let j=0;j<32;j++){const x=120+16*j;b(x,42,3,7+(j%2)*3,edge)}
    }
    b(307,32,145,36,edge);b(311,34,137,32,shade);b(314,36,131,28,edge);
    label(ctx,'书 写 社',380,51,22,ivory,true);
    const n=p.steps.length;
    if(!final){
      for(let j=0;j<4;j++){
        const x=101+j*140;
        b(x,76,130,132,trim);b(x+2,78,126,128,ivory);
        for(let q=0;q<128;q+=7){b(x+65,77+q,1,4,trim);b(x+1+q,142,4,1,trim)}
      }
      for(let j=n;j<N;j++)brush(ctx,j,[0],true);
    }
    p.steps.forEach((step,j)=>brush(ctx,j,step));
    if(!final&&n<N){
      const pts=strokes[n].pts,[x,y]=pts[0],[u,v]=pts.at(-1);
      ctx.save();ctx.setLineDash([4,4]);ctx.beginPath();ctx.strokeStyle=pine;ctx.lineWidth=2;
      for(const pt of pts)ctx.lineTo(pt[0],pt[1]);
      ctx.stroke();ctx.restore();
      d(x,y,13,13,ivory);d(x,y,10,10,teal);d(x,y,4,4,ivory);
      d(u,v,12,12,ivory);d(u,v,10,10,red);d(u,v,7,7,paperTone);
      if(hover?.length){
        ctx.save();ctx.strokeStyle=inks[p.pen];ctx.lineWidth=p.pen===1?5:9;ctx.lineJoin=ctx.lineCap='round';ctx.beginPath();
        for(const pt of hover)ctx.lineTo(pt[0],pt[1]);
        ctx.stroke();ctx.restore();
      }
    }
    b(177,218,406,2,shade);
    label(ctx,lines[i],380,247,30,dark,true);
    label(ctx,i?'母 女 互 授　·　衣 架 留 念':'师 生 互 赠　·　账 簿 留 念',380,282,20,edge,true);
    for(const k of [0,1]){
      const x=k?636:124;
      if(p.pos===k){
        ctx.save();ctx.translate(x,258);ctx.rotate(k?-.038:.043);ctx.scale(2.6,2.6);
        cut(g,0,0,p.seal,red,paperTone);ctx.restore();
      }else if(!final&&n===N){
        ctx.save();ctx.strokeStyle=p.wet?red:shade;ctx.setLineDash([8,5]);ctx.lineWidth=3;ctx.strokeRect(x-37,221,74,74);ctx.restore();
        label(ctx,cornerNames[k],x,259,22,edge,true);
      }
    }
  }
  const sample=i=>({...draft(i),steps:strokes.map(()=>[0]),pos:1});
  const noteFor=p=>(p.steps.length?[...new Set(p.steps.map(q=>pens[q[0]]))].join('、'):pens[p.pen])+
    '，'+imprints[p.seal]+(p.pos>=0?'在'+cornerNames[p.pos]:'');
  const paperText=(i,p)=>names[i]+'的纸签，一人一手。'+lines[i]+'。'+p.steps.length+' 笔。'+noteFor(p);
  const cv=(kind,w,h,label)=>'<canvas width="'+w+'" height="'+h+'" data-dpl="'+kind+'" role="img" aria-label="'+esc(label)+'"></canvas>';
  const echoSheet=(i,p)=>cv('paper'+i,W,Ht,paperText(i,p));
  const act=(key,label,n='',selected=null)=>b('dpl'+key,label,n,'tool',selected==null?'':'aria-pressed="'+selected+'"');
  function hint(p){
    if(p.steps.length<N)return '第 '+(p.steps.length+1)+' 笔 · '+strokes[p.steps.length].name+'。绿点起，拖到红圈收笔，或点「跟写一笔」。';
    if(p.wet)return '印面红了，点纸的左下或右下。中间一行是留给老师的话。';
    if(finished(p))return '印落在'+cornerNames[p.pos]+'。满意就把纸签「挂回旧楼」，换印可再蘸一次。';
    return '大字写完了！挑一方印，蘸印泥，再盖到左右两个空角中的一个。';
  }
  function renderDesk(state){
    const {side:i,papers,drafts}=state,p=drafts[i];
    const heading='<header class="dplHead"><b>栖川书写社</b><span>一人一手　·　四字八笔</span></header>';
    if(S.guest)return '<section class="dplDesk">'+heading+echoSheet(0,sample(0))+
      '<p>社里留下的样张。游客能看字帖和旧楼，写字钤章留给值班的街坊。</p></section>';
    const tabs=names.map((name,j)=>act('Page',(papers[j]?'已挂 · ':'')+name,j,i===j)).join('');
    const returned=papers.map((doc,j)=>doc?a(j?'votPress-7':'vcrAir-8',j?'到衣架旁看回话':'去看外婆的信封'):'').join('');
    const seals=imprints.map((name,j)=>'<button type="button" class="tool" data-act="dplSeal" data-val="'+j+'" aria-pressed="'+(p.seal===j)+'">'+
      '<canvas width="32" height="32" data-dpl="seal'+j+'" aria-hidden="true"></canvas>'+name+'</button>').join('');
    const count=p.steps.length;
    return '<section class="dplDesk" aria-label="手写奖状">'+heading+
      '<div class="dplPages">'+tabs+'</div>'+
      '<div class="dplPaper">'+cv('write',W,Ht,paperText(i,p))+'</div>'+
      '<div class="dplNote" role="status">'+esc(hint(p))+'</div>'+
      '<div class="dplBar">'+b('dplStep',count===N?'八笔已写好':'跟写一笔　'+count+' / '+N,'','primary')+
      act('Undo',p.pos>=0?'揭下印样':'退一笔')+act('Clean','另铺白纸')+'</div>'+
      '<div class="dplOptions"><div class="dplRow"><b>挑笔</b>'+pens.map((label,j)=>act('Pen',label,j,p.pen===j)).join('')+'</div>'+
      '<div class="dplRow"><b>挑印</b>'+seals+'</div></div>'+
      '<div class="dplRow dplStamp">'+act('Red',p.wet?'印面蘸好了':'蘸印泥','',p.wet)+act('Press','盖左下',0,p.pos===0)+
      act('Press','盖右下',1,p.pos===1)+b('dplSave','挂回旧楼','','primary')+'</div>'+
      '<div class="dplSmall">'+lines[i]+'。'+(papers[i]?'再挂一次才换掉旧楼上的字。':'写到一半也会留着。')+
      '换笔从下一笔起。'+(papers[1-i]?act('Copy','借另一张的字'):'')+'</div>'+
      (returned?'<div class="dplSaved">'+returned+'</div>':'')+'</section>';
  }

  const redNotes=[
    ['毛线背心　「我找到一根和梨把一样弯的毛线。拿去把纸套一穿，来回解了三回，都没再翘起来。」',
      '毛线背心　「小梳子到了。她今天给我梳头，我把信封顶到脑袋上比给她看，大小还差好几号呢。」',
      '毛线背心　「旧簿子背后有她画的两只鞋。把纸套挪一下，好了，这两只小脚也有鞋穿了。」'],
    ['海螺耳　「背面补一句，给最会把一只梨削成一根长带子的老师。她说星期天我再来学这一手。」',
      '海螺耳　「背面补一句，这一把梳子你先用。她拿来跟印上的对齿，少一根的果然还在我手上。」',
      '海螺耳　「背面补一句，今晚我穿小的。她把两双拖鞋都摆到门口，手指按着那个小脚印不许我再挑。」']
  ];
  function echo(id){
    const state=read(),{papers}=state;
    let i=state.side;
    if(id==='vcrAir-8'||id==='dplRoll-3')i=0;
    else if(id==='votPress-7'||id==='dplTurn-4')i=1;
    else if(id==='dplInk-5'){if(!papers[i])i=1-i}
    else return '';
    const p=papers[i];
    if(!p)return '';
    const msgs={
      'vcrAir-8':redNotes[0][p.seal],'votPress-7':redNotes[1][p.seal],
      'dplRoll-3':'砚边草　「第一格我也写过许多回。你这张我等到最后一钩才拿起来看，那本小账簿的封口刚好让了半寸。」',
      'dplTurn-4':'余一寸　「左边右边都留出来了。现在从门口往她家一望，母女俩的一人一手，哪个字都没少。」',
      'dplInk-5':'印匣子　「'+imprints[p.seal]+'压在'+cornerNames[p.pos]+'，我把印底擦干净了。'+
        (papers[0]&&papers[1]?'两张齐了，借我把它们排一排吧。':'赶紧给另一家也留点朱砂，匣子搁我门口就成。')+'」'
    };
    return '<aside class="dplEcho"><b>'+Q.postDate(p.day)+'　书写社 · '+names[i]+'</b>'+echoSheet(i,p)+
      (id==='dplInk-5'&&papers[1-i]?echoSheet(1-i,papers[1-i]):'')+
      '<p>'+esc(msgs[id])+'</p><div class="dplSaved">'+a('dplDesk','回书写社再写一张')+
      (id==='vcrAir-8'?a('vcrPrint','信封里原有的两张画'):'')+
      (id==='votPress-7'?a('dplComb-6','后来拿来互教的两件本事'):'')+'</div></aside>';
  }
  function block(r){
    if(r.id==='dplDesk')return renderDesk(read());
    if(r.id==='dplRoll'||r.id==='dplTurn'){
      const open=r.id==='dplTurn',desc=open?'一、人。下头写着「等我买完菜回来再写。」':'左边木条底下，一个大写的一和一行铅笔字开头的等。';
      return '<figure class="dplPhoto">'+cv(open?'open':'fold',356,152,desc)+'<figcaption>'+
        esc(desc)+'　'+a(open?'dplRoll':'dplTurn',open?'再看昨天折住的样子':'隔天把木条拿开')+'</figcaption></figure>';
    }
    if(!S.guest&&['vcrAir-8','votPress-7','dplRoll-3','dplTurn-4','dplInk-5'].includes(r.id))return echo(r.id);
    return '';
  }
  const ready=()=>!S.guest&&!S.hidden&&here().id==='dplDesk'&&paper.querySelector('.dplDesk');
  function hintNow(tip){
    const el=paper.querySelector('.dplNote');
    if(!el||!tip)return;
    el.textContent=tip;
    const box=el.getBoundingClientRect(),view=paper.getBoundingClientRect();
    if(box.top<view.top||box.bottom>view.bottom)notify(tip);
  }
  function update(s,tip,from){
    if(!ready())return;
    S.tasks.dpl=s;
    const selected=from?.dataset.act,n=from?.dataset.val;
    refresh();
    if(selected){
      const item=paper.querySelector('[data-act="'+selected+'"][data-val="'+n+'"]');
      if(item){
        item.focus({preventScroll:true});
        const r=item.getBoundingClientRect(),bounds=paper.getBoundingClientRect();
        if(r.top<bounds.top||r.bottom>bounds.bottom)item.scrollIntoView({block:'nearest',inline:'nearest'});
      }
    }
    hintNow(tip||hint(s.drafts[s.side]));
  }
  function action(key,value,from){
    if(!key.startsWith('dpl'))return false;
    if(!ready()||drag)return true;
    const s=read(),i=s.side,p=s.drafts[i],count=p.steps.length,n=Number(value);
    const bad=msg=>{hintNow(msg);return true};
    let tip='';
    switch(key.slice(3)){
      case 'Page':
        if(!ok(n,2))return true;
        s.side=n;
        break;
      case 'Step':
        if(count===N)return bad(hint(p));
        p.steps.push([p.pen]);
        break;
      case 'Pen':
        if(!ok(n,3))return true;
        p.pen=n;
        tip=count===N?'字已写好。退一笔再换'+pens[n]+'写，原先的几笔就不用动。':pens[n]+'落笔。'+hint(p);
        break;
      case 'Clean':
        s.drafts[i]=draft(i);
        tip='另铺一张，先写第一个一。'+(s.papers[i]?'已经挂好的还在旧楼。':'');
        break;
      case 'Undo':
        if(p.pos>=0){p.pos=-1;p.wet=false;tip='印揭下来了。可以重新蘸印泥，也可以再退一笔。'}
        else if(count){p.steps.pop();p.wet=false}
        else return bad('纸上还没有墨迹。先试试从绿点往右拖。');
        break;
      case 'Copy':
        if(!s.papers[1-i])return true;
        p.steps=s.papers[1-i].steps.map(a=>a.slice());p.pen=p.steps.at(-1)[0];p.pos=-1;p.wet=false;
        tip='另一张的笔迹摹好了。选好印章，蘸一点印泥。';
        break;
      case 'Seal':
        if(!ok(n,3))return true;
        if(p.seal!==n){p.seal=n;p.wet=false;p.pos=-1}
        tip=imprints[n]+'。'+hint(p);
        break;
      case 'Red':
        if(count<N)return bad('笔还拿在手上，写好剩下的 '+(N-count)+' 笔再蘸印泥。');
        p.wet=true;
        break;
      case 'Press':
        if(count<N)return bad('四个大字还缺 '+(N-count)+' 笔，写完再钤章。');
        if(!p.wet)return bad('印面还没红。先蘸一下印泥。');
        if(!ok(n,2))return bad('盖在这里要把小字压住了。换纸脚左边或右边的空框，印泥还在。');
        p.wet=false;p.pos=n;
        break;
      case 'Save':
        if(!finished(p)||p.wet)return bad('纸还不能挂。'+hint(p));
        s.papers[i]={...clean(p,i),day:Q.playerDay()};
        tip=(i?'字挂到衣架下啦，去看看背后那一句。':'字套在信封外面了，去外婆楼里看看。')+
          (s.papers[1-i]?'两份都留好了。':'还可以换另一张纸接着写。');
        break;
      default:return true;
    }
    update(s,tip,from);
    return true;
  }
  // 用笔尖的实际路线，按弧长取样。大字保留起伏，键盘跟写用的是零偏移范字。
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  function sampleStroke(p,path,tolerance){
    const points=strokes[p.steps.length].pts;
    if(dist(points[0],path[0])>tolerance)return '起笔偏了一点。请从实心绿点按下，别从红圈往回走。';
    if(dist(points.at(-1),path.at(-1))>tolerance||dist(path[0],path.at(-1))<dist(points[0],points.at(-1))*.42)
      return '还差一段，笔先提起来了。再从绿点拖到红圈。';
    const lengths=pts=>{
      const out=[0];
      for(let k=1;k<pts.length;k++)out.push(out[k-1]+dist(pts[k],pts[k-1]));
      return out;
    };
    const base=lengths(points),run=lengths(path),off=[p.pen];
    if(run.at(-1)>base.at(-1)*2.35)return '这笔转了好几道弯。提笔重写，跟着虚线试试。';
    let h=1;
    for(let j=0;j<points.length;j++){
      const pos=base[j]/base.at(-1)*run.at(-1);
      while(h<path.length-1&&run[h]<pos)h++;
      const t=(pos-run[h-1])/(run[h]-run[h-1]||1);
      for(let k=0;k<2;k++){
        const delta=path[h-1][k]*(1-t)+path[h][k]*t-points[j][k];
        if(Math.abs(delta)>tolerance+10)return '这一笔走到了格子外边，靠近虚线再写一次。';
        off.push(Math.round(Math.max(-14,Math.min(14,delta*.63))));
      }
    }
    p.steps.push(off);
    return '';
  }
  let drag=null;
  function attach(c){
    function paint(){
      const s=read(),p=s.drafts[s.side];
      sheet(art(c,W,Ht),s.side,p,false,drag?.path);
    }
    function eventPoint(e){
      const r=c.getBoundingClientRect();
      return [W*(e.clientX-r.left)/r.width,Ht*(e.clientY-r.top)/r.height];
    }
    Q.dragSurface(c);
    c.addEventListener('pointerdown',e=>{
      if(e.button!==0||!e.isPrimary||drag||!ready())return;
      const s=read(),p=s.drafts[s.side],pt=eventPoint(e);
      const tolerance=Math.max(24,Math.min(53,W*16/c.getBoundingClientRect().width));
      if(p.steps.length<N&&dist(pt,strokes[p.steps.length].pts[0])>tolerance){
        hintNow('请从实心绿点起笔，向空心红圈走。也可以按「跟写一笔」。');return;
      }
      c.setPointerCapture(e.pointerId);
      drag={id:e.pointerId,path:[pt],tolerance};
      if(p.steps.length<N)paint();
    });
    c.addEventListener('pointermove',e=>{
      if(!drag||e.pointerId!==drag.id)return;
      const pt=eventPoint(e);
      if(!ready()||dist(pt,drag.path.at(-1))<2||drag.path.length>=360)return;
      drag.path.push(pt);paint();
    });
    c.addEventListener('pointerup',e=>{
      if(!drag||e.pointerId!==drag.id||!ready())return;
      const s=read(),p=s.drafts[s.side],{path,tolerance}=drag,pt=eventPoint(e);
      drag=null;
      if(p.steps.length===N){
        const [x,y]=pt,n=y>=191&&y<=317&&Math.abs(x-124)<=62?0:y>=191&&y<=317&&Math.abs(x-636)<=62?1:2;
        action('dplPress',String(n));return;
      }
      path.push(pt);
      const msg=sampleStroke(p,path,tolerance);
      if(msg){paint();hintNow(msg)}
      else update(s);
    });
    for(const type of ['pointercancel','lostpointercapture'])c.addEventListener(type,e=>{
      if(!drag||drag.id!==e.pointerId)return;
      drag=null;
      if(c.isConnected)paint();
    });
  }
  Q.echoPlace(G,t=>has(t,0),'vcrAir-8','外婆给旧信封打了个结');
  Q.echoPlace(E,t=>has(t,1),'votPress-7','衣架下有一句留给妈妈的话');
  Q.echoPlace(A,t=>has(t,0),'dplRoll-3','来认那一横的看到了最后一钩');
  Q.echoPlace(B,t=>has(t,1),'dplTurn-4','这回师傅给纸边留足了一寸');
  Q.echoPlace(C,t=>has(t,0)||has(t,1),'dplInk-5','印匣子把新印样排好了');
  Q.modules.push({block,action,leave(){drag=null},hydrate(el){
    const all=el.querySelectorAll('canvas[data-dpl]');
    if(!all.length)return;
    const s=read();
    for(const c of all){
      const what=c.dataset.dpl,g=art(c,c.width,c.height);
      if(what==='open'||what==='fold')photo(g,what==='open');
      else if(what==='write'){
        sheet(g,s.side,s.drafts[s.side]);if(!S.guest)attach(c);
      }else if(what.startsWith('paper')){
        const i=+what.at(-1);sheet(g,i,s.papers[i]||sample(i),true);
      }else if(what.startsWith('seal'))cut(g,16,16,+what.at(-1));
    }
  }});
})();
