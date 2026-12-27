// 南门玩具医院。稍等的布样、修补单和布狗各有下落。台上只用示范布样，票上不填寄存人资料。
(() => {
  'use strict';
  const A='毛边剪',B='存根夹',C='黄蜡片',N='牛筋底',T='顶针婆婆',R='红穗儿',F='蓝围脖',J='小票背面',G='滚花杆',W='向晚',D='照相丁',V='值班员小汪',H='三块五',L='半掌宽',M='小半卷';
  function page(id,site,author,time,title,text,opts){
    Q.page(id,site,title,author,time,text,opts);
    return (who,at,line,links=[])=>Q.reply(id,who||author,at,line,links);
  }
  for(const [from,to,label] of [
    ['lioBraid-6','clnFine','还记得那根补鞋的针吗？来了一袋更小的病号'],
    ['crnScarf-1','clnDog','后来有人特意去看布狗为什么老张着嘴'],
    ['press','clnAsk','读者来信 · 想借阅一只耳朵垂下来的狗'],
    ['room','clnDesk','玩具医院开门了，给稍等走三针'],
    ['clnFine','clnSize','那张不合身的纸谁留着'],['clnFine','clnDesk','试试婆婆那根细的'],
    ['clnSize','clnOpen','小桌子摆到街上去了'],['clnDog','clnMat','早报来了，柜子垫稳没有'],
    ['clnDog','clnDesk','给它留个叼小票的地方'],['clnMat','clnPhoto','照相丁去了几趟才拍全'],
    ['clnPhoto','clnBill','这个口究竟缝了没有'],['clnOpen','clnBill','看那一张修补单'],
    ['clnOpen','clnDesk','坐到修补桌前'],['clnBill','clnList','什么东西进了资料室'],
    ['clnNews','clnAsk','四年后真的有人来借过'],['clnList','clnAsk','来调这一件的竟带了绳子'],
    ['clnAsk','clnMove','去那扇门口看一小段'],['clnAsk','clnDesk','医院的示范病号在这里'],
    ['clnMove','clnErr','拿画面回报亭问清楚'],['clnErr','clnDesk','让它再帮一回忙'],
    ['clnCut','clnDesk','替毛边剪接一下班'],['clnStub','clnDesk','拿一张不写姓名的练习票'],
    ['clnWax','clnDesk','去看图样站起来的样子']
  ])(Q.more[from]??=[]).push([to,label]);
  Q.people[A]={id:'clnCut',ico:'star',sig:'毛边朝外，给它留点胡子。',online:'收起修补桌，数完空线轴',
    hobby:'补绒玩具，替歪头的小狗在领口开个透气眼',friends:[N,B,C,F],avatars:['2009 一副圆头小剪','2013 条纹布的河马牙','2019 趴在补丁上的稍等']};
  Q.people[B]={id:'clnStub',ico:'mail',sig:'红联给你。蓝联我替你留着。',online:'店里打完最后一排齿孔',
    hobby:'给票本打孔，收边角纸，喜欢在柜台底下听评书',friends:[A,C,J],avatars:['2009 夹一只红纸鱼','2010 票本边的牙齿','2019 蓝碗里两颗小杏']};
  Q.people[C]={id:'clnWax',ico:'folder',sig:'竖着放一张，横着放一张，总有张看得清。',online:'查完抽屉边上的字条',
    hobby:'拓旧铺子的木招牌，给北栈的纸模型量盒子',friends:[A,B,D],avatars:['2009 蜡片蹭到木纹','2015 平信封长出长耳朵','2019 纸样上的小脚窝']};
  Q.doorbell.clnCut=['你把脚印留在这块布上了呀。刚才有只河马排在你前头，等我往它嘴上加两颗新牙。','旧牙给谁了？','一直留着呢。它来的时候两颗牙都躺在背带裤的兜里。兜底补结实些，往后它就可以自己带替换的了。','clnOpen-2','那天先谈好给谁看牙'];
  Q.doorbell.clnStub=['进店先替我拿一下票头，我往这边拉。纸又从齿边拐弯了，再走一寸就能给你撕出一棵树。','树下给我留个位置？','给你搬把不晃的凳子。我往下面垫了几张边角纸，撕剩的树影刚好盖着你两只脚。','crnScarf-3','这个柜子也吃过一张'];
  Q.doorbell.clnWax=['门口新拓了一块木牌，晾着呢。脚印往边上挪一点，别让上头那一横搭住你的鞋。','牌子上写的什么？','稍等。我拓到一半出去买饭，回来门口真有一个人抱着只大兔子，规规矩矩排着。','clnAsk-3','还有一位惦记那两个字'];

  const cut=page('clnCut','home',A,'2009-02-13 18:24','剪完耳朵剩下什么',
    '剪了一对兔耳朵，一长一短，找块布给短的接上。缝好了放到一边，脚底下有个小东西一晃一晃的。原来刚才捡了个长耳朵踩在鞋底下。',{skin:'lotus',tags:'毛边剪 布偶 兔耳 线轴 修玩具'});
  cut(N,'2009-02-13 19:10','我们捡到过一只耳朵里掉出来的东西。你这是整只贴走了啊。');
  cut('','2009-02-13 19:37','把这一只给你家那头狮子？够它捏着擦一回鼻子。');
  cut(T,'2009-02-13 20:02','星期天过来，把圆头那把带上。那边一小袋子在等了。');
  cut('','2010-01-25 15:19','师傅把圆头剪子还我了。上面拴股红线，一拎有个空线轴碰膝盖。人可以坐着知道东西在哪儿，真好。');
  cut('','2013-05-10 20:06','今天当班，挂号的喊我大夫，我手里正举着两颗河马牙，吓得赶紧把嘴闭上了。');
  cut(F,'2013-05-11 11:44','我老师傅说，量脖子时自己也会不由得往上仰。');
  cut('','2015-08-24 12:15','剪子有新工作。桌上找不着尺，我把它往那一摆，今天来五个半剪子长的小客人。');
  cut('','2019-03-27 18:35','带了个徒弟，叫我别把剪子伸给他看。他把那个空线轴挂到自己身上了，怕新来的找不到人。');

  const stub=page('clnStub','home',B,'2009-02-15 11:47','这儿有一把和膝盖一样高的椅子',
    '爸印票，我给他收票根。票本下面得有块硬东西，写字才好看。爸把我那把小椅子挪到柜台边，等我回来，上面坐了一摞等着打孔的黄纸。',{skin:'lemon',tags:'印票 齿孔 票本 南门 存根 印刷铺'});
  stub(C,'2009-02-15 12:11','那把椅子借给我站一下，匾上还有两个字够不着。');
  stub('','2009-02-15 12:39','等纸下班了，你问我爸。问之前把那两个字告诉我，我在底下看了三年。');
  stub(C,'2009-02-15 16:10','上面写的是南门。南字掉了一角，门字的点还在我手里。');
  stub('','2010-02-03 17:24','头一次自己切票，最底下那张留了一排小牙。伸到布狗跟前，它也冲我张嘴。');
  stub('','2013-05-10 12:28','医院那张活我接了。顺手印了两本带小脚丫的，盖在打针那一栏。说起来，来的有鱼，会不会弄错。');
  stub(A,'2013-05-10 21:04','鱼让它摆一下尾巴，一样管用。');
  stub('','2015-09-14 14:03','纸厂送的新纸窄一指。空着那一指的位置我拿浆糊瓶占了，省得每次对着别人的袖子找。');
  stub('','2019-03-24 17:40','我爸要走了小椅子。除了黄纸，它上头还钉着一块蓝铁皮，当初有人用它印过把巴掌大的蓝扇子。');

  const wax=page('clnWax','home',C,'2009-02-15 16:27','用指头捡回来了几个点',
    '拓印票铺的牌子。木头上的字一半斜一半平，我换手摸了摸，拇指沾回来一小块黑。摊开宣纸一按，正好把「门」字头上那个点补齐。',{skin:'sea',tags:'老招牌 拓印 黄蜡片 印票铺 木纹',links:[['clnStub-3','从椅子说起']]});
  wax(B,'2009-02-15 16:44','难怪站在街上看，我们家招牌老是歪。一条腿在你口袋里。');
  wax('','2009-02-15 17:13','晚点送回去。还差个盒子装，拿你们那只点心匣子怎么样？');
  wax('','2010-06-10 15:32','夏天出门不带蜡。去年两块粘在一起，费好大劲分开，最后是两条颜色一样的鱼。');
  wax(D,'2010-06-10 15:56','把鱼带来，搁在晒片的玻璃底下照。');
  wax('','2013-05-11 14:21','给北栈帮忙。量书脊用的纸尺放在这头，走到那头我自己还跟着往上长两格。桌子没拼平。');
  wax('','2015-08-26 16:08','入了五只平信封，两个角全翘着，往上捏一捏，像几对看门的耳朵。');
  wax(B,'2015-08-27 09:53','要是听见门外来送票本的，帮我喊一声，昨晚关门时把人家隔在外头了。');
  wax('','2019-03-25 17:32','谁来帮爱管闲事的量个盒子？我今天压着张纸想摊平，压着压着趴在上头睡着了。快递进来问盖章盖我还是盖纸。');


  const fine=page('clnFine','press',W,'2009-02-16 07:27','上回给狮子安眉毛，这回请给袋子里的几位排个队',
    '昨天南门洞里支了张小桌，修鞋的把自家针线箱送来，顶针婆婆看了两眼，把里头那根补鞋的退给人家。桌子底下一袋子旧玩具，打头的河马先举起一颗牙。',{
      board:'街坊搭手',tags:'玩具医院 补布偶 修娃娃 补鞋针 细针 背面 毛边剪 南门 顶针婆婆',
      detail:'南门洞周末小桌　第一张条子\n掉下来的零件请一块带来。先比一下原来的线眼。绒毛底下的细针从背面走，口子原来怎么留，照样子留。',links:[['lioBraid-6','去年牛筋底问的针'],['lioBraid-7','第二天怎么把眉毛盘好的']]});
  fine(N,'2009-02-16 08:34','我可没再拿那根戳绒线。去年我爹正好到门洞口，见我把他的针摆在白毛上，指了我半天。');
  fine(T,'2009-02-16 08:47','留着纳鞋。你把昨天我坐的那张小圆凳拿来就好。');
  fine(R,'2009-02-16 10:16','那我有根绒线，一端卷着的，谁缺个卷尾巴？');
  fine(A,'2009-02-16 11:41','昨天收了一条长尾巴，缺一只猴。尾巴本人不同意拿它配给河马。');
  fine(B,'2009-02-16 12:18','超市楼上想要一只看柜台的。你那袋子里有没有个能替人叼东西的？');
  fine(T,'2009-02-16 14:37','都是来补的，要还给人家。你画一张，擦桌子的格子布还有半块没动。');
  fine(A,'2009-02-16 16:12','我给你做。先说要叼多重的，别回头叫它咬着一袋米等你。');
  fine(B,'2009-02-16 18:24','小小一张纸，刮一阵风就跑。我要它帮忙留在跟前。');

  const size=page('clnSize','room',C,'2009-03-08 14:52','有谁肯借一只小狗的侧面给我描一圈',
    '给存根夹家的招牌拓了一份，又看见他在打包纸上画狗。上嘴唇画到票根最右边，装订那一摞给剪掉半个鼻子。我想留它做个样子，带去北栈的纸工小组。',{
      tags:'南门 布狗 纸样 票根 斜耳朵 纸工 裁剪图',links:[['clnFine-8','柜台缺个帮手']]});
  size(B,'2009-03-08 15:13','给你一整张。留着左边那片大耳朵，昨天有人建议做成能扇风的。');
  size(A,'2009-03-08 16:09','先试一条腿，里头塞两撮旧棉花，光靠它还站不住。');
  size(C,'2009-03-08 18:25','要不让它趴下。四条腿都冲着桌角，皮尺一抽出来，一只脚给带走了。');
  size(B,'2009-03-09 08:16','给它起个名字吧，印到小布条上缝肚子里。');
  size(A,'2009-03-09 09:44','稍等，我忙完这只河马。');
  size(B,'2009-03-09 10:15','印好了。稍等两个字大小正合适。');
  size(A,'2009-03-09 10:24','……倒挺适合放在柜台上。你再等一等，我给它配个能开合的嘴。');
  size(C,'2009-03-12 16:30','扁扁这张摁了你的图章，周六拿去。上头只有线和尺寸，叫它一声它不会理。');

  const dog=page('clnDog','forum',B,'2010-01-17 12:36','请问楼上的蓝围脖，我家稍等还喘得过气吗',
    '昨儿一条围脖罩住它整张脸。今天去对柜台，嘴里那张存包条不在了。有人说早上开门就滚在地上。找到垫柜子的那位了，问一下字还能不能看见。',{
      board:'本地茶馆',tags:'布狗 嘴巴 叼存包条 小票 蓝围脖 稍等 收银台 玩具医院',links:[['crnScarf-1','昨晚裹进去了'],['crnScarf-3','早上哪位在柜边']]});
  dog(G,'2010-01-17 12:47','我垫的是折过两次那张，露出一个狗鼻子。下头塞了别人的卡片吗？我明早再挪。');
  dog(F,'2010-01-17 13:09','今天留了个口。你蹲下来从正前方望过去，能看见它两边嘴角。');
  dog(J,'2010-01-17 14:14','我姐把存包条的另一半找出来了。狗叼的是头一张样票，一直给客人看要从哪儿撕。');
  dog(B,'2010-01-17 14:31','那好。你看上面是不是写着「稍等」，两个字倒着的？');
  dog(G,'2010-01-18 09:52','挪好了。写着，字倒没倒我不知道，刚才我人趴着，看上去挺正的。');
  dog(B,'2010-01-18 10:18','盖戳那一下他把票拿反了。用来教人家撕的那一张是倒的。给你拿块木片换。');
  dog(A,'2010-01-18 17:16','明早给它送一颗扣子，钉在围巾两头，暖和归暖和，别再把嘴给掩上。');
  dog(F,'2010-01-18 18:22','扣子留着，后面还得加条小绳。前面两搭得能松开，省得它一辈子都在等。');

  const mat=page('clnMat','press',W,'2010-01-21 07:03','布狗今天重新上班，打头的一张票请倒着看',
    '超市楼上的柜子稳了，底下换了木片。布狗稍等咬着一张倒字的样票坐回收银台。还有两位读者来信说，自己把这种小狗当成了找零用的钱袋，投了钱能不能给找回来？',{
      board:'读者信箱',tags:'玩具 狗嘴 存包条 倒字 样票 收银台 零钱 小木片',links:[['clnDog-6','最先说拿木片换的人'],['clnSize-6','谁给它起的名']]});
  mat(J,'2010-01-21 08:41','投进去的圆钱都滚到下巴底下。我姐过去一看，坐垫上留着两个印。');
  mat(B,'2010-01-21 09:13','我爸以为它肯存钱了，乐得找桶来搬回去。');
  mat(A,'2010-01-21 11:31','没做喉咙，就两片短绒，合在一块能夹纸。上头那片要是给你弄卷了，底下那片可兜不住。');
  mat(H,'2010-01-21 12:07','卖报的能借走吗？一块钱别往里塞，我插张写「已售完」的。');
  mat(T,'2010-01-21 13:41','做一只新的给你。你那儿晒，劝你别要深色的，过个夏天就剩一边脸。');
  mat(G,'2010-01-21 15:14','柜子底下木片多伸出来一截，过路的都伸脚给我踢一下。越踢越稳了。');
  mat(W,'2010-01-22 08:23','两个人各拿了自己的钱。来晚了的那位说狗替他把钱捂热了，嘱咐我一定写上。');
  mat(D,'2010-01-22 09:50','让这位小伙计坐稳点。下礼拜来给它拍张上班照，省得客人只认识尾巴。');

  const photo=page('clnPhoto','pic',D,'2010-01-27 14:38','请它往镜头这边笑，给我递了张票',
    '第一次过去它戴着围巾不肯露脸。第二次嘴边有个大拇指，挡着一半。今天把样票往外抽一抽，露出嘴角两点棕线。后背鼓起来一条，蓝围巾刚好给它遮住一截。',{
      tags:'稍等 布狗 工作照 嘴角 背缝 围脖 黄耳朵 旧玩具',links:[['clnMat','门口的读者来信'],['crnScarf','围脖是谁给的']]});
  photo(A,'2010-01-27 15:07','那条是我合最后一道口的时候手紧了点。往左右揉一揉，过段日子就平。');
  photo(B,'2010-01-27 15:32','大拇指那一张给我留一下。是我爸的手，印了二十多年票，只有指头上的蓝印一直没换过。');
  photo(C,'2010-01-27 17:01','看见小狗背上的三颗小记号。去年那会儿量得准吗？我纸上做了个尖，底下一格画圆。');
  photo(A,'2010-01-27 18:40','从脖子往下数，尖头、圆圈、小方块。剪开以后得认两边的线眼，我没敢全洗了。');
  photo(J,'2010-01-27 19:34','我刚抱它看，底下那个圆的呢？');
  photo(D,'2010-01-27 20:27','你拿倒啦。你抱着的是脸，左边白那个是眼睛。');
  photo(J,'2010-01-27 21:15','可不敢让它知道。我经常抱错它，还指望它给我看会儿桌子呢。');
  photo(F,'2010-01-28 12:43','我给围巾边边上添一行白辫子，戴上去遮到最上头那个尖就停。');


  const open=page('clnOpen','press',W,'2013-05-10 07:14','南门的玩具医院开张，第一天收了半挂车耳朵',
    '从前挤在门洞里的修补桌有了遮雨的地方。小朋友抱病号坐靠窗一排，来认领的拿一张画着爪子的票。当天补不完，可以商量好再接回家。',{
      board:'街头见闻',tags:'玩具医院 布偶医院 修布娃娃 玩偶医院 南门 旧玩具 顶针婆婆 牙齿',
      detail:'南门旧百货后进，原来配钥匙的小柜。周五下午，周日上午。\n收的是家里玩旧的布玩具。请带上掉下来的耳朵，先说好哪一块舍不得换。',links:[['clnFine','在门洞里接的几位']]});
  open(R,'2013-05-10 08:17','我们家的老头能来么？上次眉毛卷得好，伯伯带出去见人，一撩一边，另一边也动。');
  open(T,'2013-05-10 08:42','先收那只河马的两颗门牙。大的晚点来，我得请你的搭档扶手。');
  open(N,'2013-05-10 09:30','我能扶手。说好还跟头回一样，狮头往我背上一搁，等你给我说缝好了我再动。');
  open(A,'2013-05-10 11:06','这次河马衣兜还带了两颗牙。听它家里人说想有四颗，能留两颗咬巧克力。');
  open(B,'2013-05-10 13:18','新票下午到。谁给前面排队的捎个信，养在楼上柜台的稍等也要来一趟。');
  open(F,'2013-05-10 13:41','让它把围脖摘了借我两天，我把侧面磨白的地方缀片叶子。');
  open(H,'2013-05-10 14:54','那辆车停我这儿，耳朵一半是鞋垫。下回我也得请你们配过一双耳朵。');
  open(C,'2013-05-10 16:23','看见了，一条蓝围巾领着一只狗过马路。狗背上有条长口，露出两团白云。');

  const bill=page('clnBill','room',C,'2013-05-12 11:27','收来一张空白修补单，「留口」和「收口」都画勾行不行',
    '毛边剪往北栈送了一叠试印单，留给我们讲那几张玩具纸样。正好有只布狗两个格子全勾。我请当时几位照样写过，谁送的、哪天接回去、住哪楼一概不用填。',{
      board:'工艺样张',tags:'玩具医院 修补单 稍等 留口 收口 嘴巴 后背 细针 纸样 打勾',
      detail:'玩具医院　摹写示例\n稍等　一只　　留口　√　　收口　√\n附记　绒下旧眼三对，细线。试纸一张，票头向外。\n原单各自带走。纸工组只收画法和空白单。',links:[['clnOpen-8','过街时什么地方开了'],['clnPhoto-4','当年留下的三个记号']]});
  bill(V,'2013-05-12 12:09','问过旁边一位，说勾都是他画的，他看见桌上一支空笔在试水。');
  bill(A,'2013-05-12 12:37','那位是我爸。表格右下角三只小鸡是他试的，两个勾是我画的。');
  bill(N,'2013-05-12 13:20','我替它留过口。把嘴缝死了可不行，挂号的人都往它嘴里塞票。');
  bill(A,'2013-05-12 14:06','收口在背上。两块都还好好的，把走松的线补回原来的眼儿，绒毛一拢就看不见。');
  bill(B,'2013-05-12 15:23','拿我今儿带去那张小黄票试过，左角咬得住，右角也咬得住，就是拿不出来。');
  bill(T,'2013-05-12 16:08','你手指跟票一块塞进去，人家叫你松手你又不松。');
  bill(C,'2013-05-12 17:42','讲的时候我把背画在上半张，头画在下半张。展板上的人刚才跑来问，这只一共几条腿。');
  bill(J,'2013-05-13 09:28','四条。已经回柜台了，今天先听见后脑勺撞铃一声才开门。');

  const list=page('clnList','room',V,'2015-08-27 15:21','纸工小组旧件入册，稍等装进第九只平信封',
    '桥湾那条纸街旁边添了个抽屉。南门几户的做法，拓片归拓片，剪下来的图归图。平信封正面贴一样大的小画，哪样想看就指给我。',{
      board:'北栈纸工组',tags:'玩具医院 稍等 九号封 文件夹 馆藏 档案 纸样 裁剪图 信封 纸工组',
      detail:'南门手艺　平件　九号封\n《稍等》　纸样一张，票纸背面。折痕二道，脚窝处有打票的齿孔。附试印空表一张。\n纸样归纸工组使用，样子照布狗制作人所赠。',links:[['clnSize-8','那张扁的先来'],['clnBill','附的表怎么画']]});
  list(C,'2015-08-27 16:05','请在小画边上留一块写给远处的人看。前几天把两个信封角捏起来，那块活像狗耳朵。');
  list(A,'2015-08-27 17:11','门口有个人问，信封里装得下稍等么？折起来有多厚？我说你先把他耳朵往里塞。');
  list(B,'2015-08-27 17:22','你说完就走了，那位以为你们真打算把它寄到外地去。');
  list(V,'2015-08-27 17:35','我带他去看，两张都打开。他说自己手上也有一张，小时候拿披风的图纸叠过船。');
  list(F,'2015-08-28 09:51','真那只昨天歇在票本上。围脖太热，摘下来搭在钥匙柜边，我把叶子翻过来给它顶着。');
  list(J,'2015-08-28 10:23','我姐换班，从下月起，头顶的风扇和这位都留给修玩具的那家。');
  list(G,'2015-08-28 12:07','楼上要换成取号机了。问了好几遍，那台不会摇尾巴。');
  list(C,'2015-08-28 15:56','昨儿留的空白补齐了。我借根红笔，把纸字圈上。有一张图两面都能画，千万不要数出三件来。');

  const news=page('clnNews','press',W,'2015-09-02 07:38','北栈多收了个稍等，会叼票的那一只',
    '问起早几年到过南门的人，不少记得这只圆鼻子。北栈上星期整理纸工小组旧件，柜台上的老熟人稍等也在里头。小号单子留在报亭，想照着做的来抄。',{
      board:'晚报亭',tags:'稍等 旧布狗 玩具医院 纸工 误记 档案 九号封 报标题',
      detail:'栖川晚报　街角图闻　九月二日纸面\n北栈收下稍等　　照片为二〇一〇年南门柜上留影\n下接小框　按原大誊描，票纸旧孔还在后脚上。',links:[['clnList','北栈登记原条'],['clnPhoto','题图借这张']]});
  news(H,'2015-09-02 08:12','小号单子在窗台上，用我那根旧夹子夹住。嘴张太大，十几张叠一块才夹得住。');
  news(J,'2015-09-02 09:20','我姐早上给我带了早点，边上还跟着一只稍等。你们要的是哪只？');
  news(W,'2015-09-02 09:46','题图是五年前拍的。跟你姐吃早点那只有没有我同事画过的一只小黄耳朵？');
  news(F,'2015-09-02 10:03','有。正面看在你左手。下巴下面还压着我那截线，亲手打过好几回结，别剪。');
  news(B,'2015-09-02 11:11','报上讲的后脚有孔。你手里这个要有孔，棉花都得滚到馄饨锅里。');
  news(H,'2015-09-02 14:31','来抄的小朋友借了张白纸，纸不够长，自己肩上添了条尾巴，说回去缝在书包上。');
  news(A,'2015-09-02 15:38','真有尾巴的那只今儿领到我这了。旧百货后进，进来往左走，坐在风扇边上。');
  news(V,'2015-09-02 16:19','我们这里看九号封，不用等它下班。牌子上那两个字好像起了反作用，一拨拨人坐着等我来喊。');

  const ask=page('clnAsk','press',W,'2019-03-22 07:00','来信想借阅稍等，拿一张大报纸能不能包住它',
    '读者拿来四年前剪下的图闻，原想请资料室借一只旧布偶。九号封交到手里，她先往手上一掂，问这里头怎么轻成这样。写这篇的是我，剪报的上下两栏也请大家看看。',{
      board:'来信追问',tags:'玩具医院 旧布偶 借阅稍等 狗 找布狗 档案 馆藏 九号封 玩具医苑',
      detail:'来信节选，经来信人同意转登\n小时候我在南门等大人买东西，坐在它跟前，一手拉着自己书包的背带，另一头往它腿上一绕。想给家里人看看这些年我认得的那个。\n附件只登公开剪报，不登借阅人的信息。',links:[['clnNews','那张小标题'],['clnList','信封里到底多重']]});
  ask(V,'2019-03-22 08:23','昨天她拎来一捆软绳，想着要是借不到，照一张也行。到我这里，拍出的就只有两张白的。');
  ask(C,'2019-03-22 09:26','拿斜光照，腿后头那排小孔会出来。我带给你看的是原来那张图。');
  ask(B,'2019-03-22 09:52','她把那两个字给我看，我又说了句稍等，回头去翻账。等我再出来，门外她已经把一捆绳解开了。');
  ask(A,'2019-03-22 11:06','叫她别白跑，配钥匙的那张小柜前天也挪走了。我们修屋面，临时借用斜对门的理发店。');
  ask(T,'2019-03-22 13:13','理发的有两家。你们看门口花盆，种着半截铁梳子的才是。');
  ask(L,'2019-03-22 16:40','能隔着门拍吗？我替她拍稍等的后腿。有小孔我就搁那儿等，没有也把理由拍清楚。');
  ask(A,'2019-03-22 17:15','明天下午它在。你跟里头的人说一声，把边上收件簿拿开，只拍它。');
  ask(W,'2019-03-22 18:41','原话捎到了。她让我问有没有缺口的红凳子，我先去找旧照片。');

  const move=page('clnMove','dv',L,'2019-03-23 19:17','理发店门口，拍一只帮人排队的小狗',
    '第一遍有只手递梳子挡住了。第二遍搁近些，一只棕鼻子先贴在镜头上。第三遍终于能看见伸出来的两只脚，底下全是布，翻过来才看见个小黄方块。',{
      board:'一分钟外景',tags:'布狗 稍等 旧玩具 叼票 试拍 理发店 蓝围巾 后腿 修补单',
      links:[['clnAsk-7','约好只拍谁'],['clnPhoto','早先上班照']]});
  move(M,'2019-03-23 19:23','我听见有人一直喊下一位。画面里这个趴着的，怎么一次也不挪？');
  move(A,'2019-03-23 19:45','它管发下一张票。轮到它起身，就算医院里没有新病号，我该把桌子收了。');
  move(J,'2019-03-23 20:06','那块黄色的我知道，拆了我姐那只格子小包做的。外头两块都磨白了，还留下一格黄。');
  move(B,'2019-03-23 20:37','那根背带她绕了吗？她拿着的绳子我见过，是我小时候给纸箱子捆的扁绳。');
  move(L,'2019-03-23 21:11','绕了。后来她把绳子还给我看，折起来这么宽，往伸出来的两只脚中间一绕就合上。那段她留给自己。');
  move(F,'2019-03-24 09:04','尾巴末端那点蓝也是我的。围巾戴旧了，剪下最结实那一截拿来包尾巴。');
  move(A,'2019-03-24 09:54','缺口凳子问过了，早两年前去印票铺做客，挪到哪儿了谁也不知道。');
  move(B,'2019-03-24 10:16','人家等布狗，顺带找回一把凳子。家里两把都红，我等我爸进屋的时候给你摸摸。');

  const err=page('clnErr','press',W,'2019-03-26 07:09','更正小框，稍等的名字后面请留两个格子',
    '二〇一五年九月二日图闻，北栈收下的是《稍等》的纸样。照片上的布狗当年换去玩具医院守桌子，至今在那里上班。那一张图配这一行题目，叫人找了两条街，向来信的读者道歉。',{
      board:'读者核对',tags:'玩具医院 稍等 纸样 档案 更正 旧布偶 玩具医馆',
      detail:'资料室借阅页　稍等纸样。\n玩具医院门口　稍等，管发下一张票。\n门口的红凳子在印票铺找到，已借回供旧事展使用。',links:[['clnAsk','读者怎么找来的'],['clnMove','由谁管排队'],['clnNews','早先的标题']]});
  err(H,'2019-03-26 07:34','我把报亭里那份旧的拿出来，把纸样两字写在小狗尾巴边上了。别人早买走的怎么办？');
  err(W,'2019-03-26 08:25','这回印小框，刚好沿边剪下来贴过去。原件照旧，资料室的旁边夹一张。');
  err(C,'2019-03-26 09:12','借调拿到的两页我画了格子。标题后面那两个空格正好用上。');
  err(B,'2019-03-26 10:47','凳子没带回来那条绳。借去的人把背带剪短，给稍等编了个能挎票本的小包。');
  err(A,'2019-03-26 13:29','留着呢。发完最后一张以后，嘴就能歇一阵，包里装着底下那块硬纸板。');
  err(T,'2019-03-26 14:22','有人问能不能做个新的。照那张纸剪，翻背面，对好三对记号。只留下巴底下的口给它含票。');
  err(V,'2019-03-26 15:53','纸样可以照着画。画好了原封给我，别在上面补歪了的鼻子。原来的就是有点儿歪。');
  err(F,'2019-03-26 20:02','歪点吧，老了更像它。');

  const desk=page('clnDesk','room',A,'2023-08-17 09:14','南门玩具医院 · 给稍等补三针',
    '刚借来九号封，照原样做了一个给你试。稍等嘴上的缝、背上的缝，别一着急都给它收了。旧针眼还在，合上以后给它一张练习票，看这位小伙计肯不肯接班。',{
      board:'资料室试做桌',tags:'玩具医院 玩具医园 玩具医苑 玩具医馆 玩具医愿 修补布偶 修玩具 旧布娃娃 娃娃医院 毛绒玩具 布狗 稍等 缝小狗 缝布偶 穿针引线',
      detail:'纸样借自北栈纸工组。蓝围脖做了一条新围巾，存根夹捐了半本没印字的票。这张桌上的活，只在图上做。\n收口选细针，两边同样的记号一对一对接。不要穿过能放票的那道缝。',links:[['clnBill','收口和留口两项都勾'],['clnList','九号封借阅条'],['clnErr','找狗的读者'],['lioBraid-6','回到牛筋底找针那天'],['crnScarf-1','谁把票一块包进去了']]});
  desk(B,'2023-08-17 09:40','领票的先别走。我给你打个小口，顺着齿撕，出来的边会像它刚咬过一排。');
  desk(N,'2023-08-17 09:57','我那时候眼前就一根补鞋的，现在两根都摆着，你们慢慢选。');
  desk(F,'2023-08-17 10:38','线备了三种，跟它的小围巾都能配。尾巴别漏出来，后头一小截蓝的要留给我。');
  desk(J,'2023-08-17 10:52','那个咬票的地方和嘴里那会儿一样浅，稍微塞进一点就好了。');
  desk(C,'2023-08-17 11:41','门口的旧凳子又借回来了。你一坐下，腿就跟小时候一样，搁到它爪子旁边。');
  desk(T,'2023-08-17 13:29','线头要藏好，留一截在布里面。手劲太大，看着像它背上站了一条毛毛虫。');
  desk(A,'2023-08-17 14:18','要是不想它一辈子背着同一块补丁，随时过来换。桌子还是这张。');
  desk(R,'2023-08-17 15:21','能不能让靠门那张凳子多空十分钟？我领个大脑袋来复看一下眉毛。',[['lioBraid-8','它笑起来的样子']]);


  const ink='#301f38',wood='#6c3442',br='#9b5340',toast='#c86e42',tan='#e69a57',gold='#ffbe54',butter='#ffdb90',cream='#ffefbf',white='#fffceb',
    red='#c33e50',pink='#ff8a78',rose='#f35a60',blue='#296799',navy='#274464',lake='#21828d',mint='#71c7ae',light='#bbecce',green='#388354',lime='#bed859',violet='#73436d';
  const threads=[red,lake,violet],cloth=[pink,mint,'#c190cb'],names=['西红柿','豆苗','紫风车'];
  const marks=['尖头','圆圈','方块'];
  function plaque(g,x,y,w,h,color,rim=ink){
    g.box(x+1,y,w-2,h,rim);g.box(x,y+1,w,h-2,rim);g.box(x+1,y+1,w-2,h-2,color);
  }
  function oval(g,x,y,r,h,color,rim=ink){
    g.dot(x,y,r,h,rim);g.dot(x,y,r-1,h-1,color);
  }
  function badgeArt(g,x,y,k){
    const {box:b,dot:d,line:l,poly:p}=g;
    if(k===0){
      d(x-3,y,5,5,wood);d(x+3,y,5,5,wood);d(x,y+2,6,5,wood);d(x-3,y,4,4,red);d(x+3,y,4,4,red);d(x,y+2,5,4,red);
      b(x-6,y-2,3,2,pink);b(x-1,y-8,2,5,green);l(x-4,y-5,x+3,y-3,green,2);
    }else if(k===1){
      l(x,y+6,x,y-4,green,2);oval(g,x-4,y-1,5,3,lime,green);oval(g,x+4,y-5,5,4,mint,green);b(x-5,y-2,3,1,cream);b(x+3,y-6,4,1,lime);
      d(x,y+6,5,2,br);
    }else{
      p(violet,[x,y,x-4,y-8,x+2,y-8]);p(rose,[x,y,x+8,y-4,x+8,y+3]);
      p(blue,[x,y,x+5,y+8,x-2,y+8]);p(lake,[x,y,x-8,y+5,x-8,y-2]);d(x,y,2,2,gold);
    }
  }
  function stamp(g,x,y){
    const {dot:d,box:b,line:l}=g;
    oval(g,x,y-2,10,9,butter);oval(g,x-8,y-1,4,7,tan);oval(g,x+8,y-1,4,7,br);
    d(x,y+2,6,4,cream);for(const j of [-4,4])b(x+j,y-4,2,3,ink);
    d(x,y,2,1,ink);l(x,y+1,x+1,y+2,wood);b(x-4,y+3,8,1,wood);
  }
  const faces=[
    g=>{for(const i of [-1,1]){g.line(15+5*i,22,14-10*i,4,ink,3);g.line(16+5*i,22,15-10*i,4,white);oval(g,16+6*i,23,6,5,red);g.dot(16+6*i,23,3,2,cream)}
      oval(g,16,15,3,3,gold)},
    g=>{oval(g,16,14,14,10,violet);g.dot(16,19,12,8,'#b07cba');for(const x of [8,12,16,20])g.box(x,12,2,11,pink);
      for(const x of [10,20]){g.dot(x,12,2,1,wood);plaque(g,x-3,21,7,9,white)}},
    g=>{plaque(g,2,15,28,13,red);for(let a=4;a<29;a+=4)g.box(a,25,2,1,cream);stamp(g,16,14);
      for(const x of [9,23])oval(g,x,21,4,3,cream)},
    g=>{g.poly(wood,[2,7,15,16,2,24]);oval(g,17,15,12,8,red);g.dot(23,13,3,3,white);g.dot(24,13,1,1,ink);
      g.line(13,7,13,23,ink,3);g.line(14,7,14,23,cream);plaque(g,10,4,9,5,blue)},
    g=>{plaque(g,3,5,24,22,cream);g.box(5,7,20,6,red);for(let x=8;x<25;x+=4)g.box(x,26,2,3,white);
      for(const x of [8,23])for(let y=9;y<24;y+=4)g.pt(x,y,ink);g.box(12,16,8,2,blue);g.box(12,20,5,1,lake)},
    g=>{oval(g,16,19,13,9,blue);oval(g,16,15,14,6,white);for(const x of [10,21]){oval(g,x,13,6,6,gold,br);g.line(x,9,x+2,4,green,2);g.box(x-3,11,2,2,cream)}
      g.box(12,23,9,2,light)},
    g=>{plaque(g,2,8,28,19,toast);for(let i=0;i<4;i++)g.wire(4,i*4+10,26,i*4+11,-3,tan);g.dot(10,17,4,3,br);
      g.poly(ink,[13,17,20,4,29,8,24,20]);g.poly(gold,[15,16,21,6,28,9,23,19]);g.line(17,14,23,6,cream)},
    g=>{for(const a of [8,22])oval(g,a,12,5,10,tan);plaque(g,2,12,28,16,cream);g.line(3,13,16,21,br);g.line(16,21,28,13,br);g.dot(16,20,3,3,red)},
    g=>{plaque(g,5,3,22,26,white);g.line(7,7,23,7,blue);g.dot(16,20,6,5,br);for(const a of [10,16,22])g.dot(a,a===16?11:13,2,3,wood);g.line(8,26,21,26,tan)}
  ];
  [A,B,C].forEach((name,i)=>Q.people[name].avatars.forEach((s,j)=>Q.portrait(s.slice(5),faces[i*3+j])));

  // 练习桌。布狗翻身后，针眼直接落在背上的两排布边，成对的线在图里留下。
  const point=i=>[i%2?160:96,81+Math.floor(i/2)*40];
  function shop(g){
    const {box:b,line:l,dot:d,wire}=g;
    g.grad(0,190,'#93c5ba','#f6e6ba',cream);
    for(let x=2;x<256;x+=9){b(x,0,1,144,'#48888430');b(x+1,0,1,144,'#fffddc60')}
    plaque(g,4,7,66,90,blue,wood);b(7,10,60,84,light);d(25,24,10,10,butter);
    for(let i=0;i<5;i++){const x=7+i*12,y=46+i*29%20;b(x,y,11,89-y,lake);b(x,y,12,3,navy);b(x+2,y+7,3,8,cream);b(x+7,y+7,2,8,gold)}
    b(33,9,6,86,br);b(5,49,64,5,br);b(36,9,2,86,tan);b(4,49,64,1,cream);
    plaque(g,0,95,79,6,tan,wood);
    wire(6,2,82,0,14,ink);
    for(let i=0;i<4;i++){const x=8+i*15,y=[4,11,15,13][i];g.poly([red,mint,gold,pink][i],[x,y,x+12,y+1,x+6,y+13])}
    plaque(g,198,7,54,91,br,wood);b(201,10,48,82,tan);
    for(let i=0;i<5;i++){
      const h=i%2*5;plaque(g,202+i*9,16+h,9,35-h,[lake,red,butter,mint,wood][i]);
      b(204+i*9,21+h,5,10,cream);l(205+i*9,24+h,207+i*9,24+h,br);
    }
    b(201,50,48,4,wood);for(const y of [54,72]){plaque(g,202,y,46,18,tan,wood);plaque(g,215,y+4,20,8,cream,br);b(222,y+7,7,2,br)}
    b(0,127,256,63,wood);b(0,129,256,61,tan);
    for(let i=0;i<72;i++)b(i*37%256,130+i*17%60,i%17+3,1,i%3?toast:butter);
    d(128,169,108,16,br);d(128,166,106,15,lake);d(128,165,106,13,mint);
    for(let i=-9;i<=9;i++)b(128+i*10,175-Math.round(i*i*.08),4,1,cream);
    for(let j=0;j<2;j++){
      const x=19+j*215,y=123-j*6;
      oval(g,x,y+22,14,5,br);oval(g,x,y+20,14,5,butter);
      plaque(g,x-10,y,21,21,j?red:blue);for(let a=0;a<4;a++)l(x-8,y+3+a*4,x+7,y+1+a*4,j?pink:mint);
      oval(g,x,y,13,5,butter);d(x,y,4,2,wood);
    }
    wire(4,145,30,156,6,blue);wire(230,139,252,144,10,red);
  }
  function ear(g,x,y,color,angle){
    const {dot:d,line:l,pt}=g;
    oval(g,x,y,18,28,color);
    d(x+2*angle,y+14,14,16,color);l(x-8,y+14,x-3,y+22,wood,2);l(x-3,y+22,x+5,y+21,wood,2);
    for(let j=0;j<28;j++)pt(x-11+j*17%23,y-19+j*23%35,j%2?butter:toast);
  }
  function body(g,back){
    const {box:b,dot:d,line:l,pt}=g;
    oval(g,128,109,59,60,br);
    for(const x of [78,178]){
      oval(g,x,134,24,34,tan);oval(g,x,156,26,14,cream);
      for(const j of [-7,3])l(x+j,161,x+j-1,166,toast,2);
    }
    oval(g,128,63,66,52,tan);
    ear(g,73,62,back?br:gold,1);ear(g,183,62,back?gold:br,-1);
    d(128,56,49,42,butter);d(127,44,38,29,tan);
    for(let i=0;i<87;i++){const x=i*19%86-42,y=i*27%65-32;if(x*x+y*y<1490)b(128+x,52+y,2,1,i%3?toast:cream)}
    for(const a of [118,124,130]){l(a,14,a+6,8,wood,2);l(a+1,14,a+5,10,tan)}
    if(back){
      oval(g,128,120,62,58,tan);d(128,120,55,54,butter);
      l(128,64,128,176,br,2);l(131,66,131,173,cream);
      for(let i=0;i<85;i++){const x=i*31%104-52,y=i*43%102-51;if(x*x+y*y<2730)pt(127+x,120+y,toast)}
      plaque(g,79,47,98,19,blue);b(81,51,94,4,mint);b(85,59,84,2,light);
      for(let x=85;x<177;x+=7)b(x,54,3,3,cream);
      return;
    }
    d(128,123,40,37,cream);d(128,114,46,24,navy);d(128,110,47,24,blue);
    g.wire(84,103,172,103,25,light,3);g.wire(86,108,171,108,22,mint);
    for(let j=0;j<11;j++)b(90+j*7,113+Math.round(Math.sin(j*.31)*13),3,3,light);
    d(146,56,22,27,toast);
    for(const x of [106,150]){
      oval(g,x,54,9,11,wood);d(x-1,53,7,9,ink);d(x-3,50,2,2,white);b(x+3,57,2,2,tan);
      l(x-6,38,x+3,35,br,3);l(x-5,37,x+3,34,cream);
    }
    d(128,82,36,22,cream);
    for(const x of [107,149]){
      d(x,78,18,17,cream);d(x+(x<120?-9:9),76,6,3,pink);b(x-2,78,2,2,br);b(x+4,81,2,2,br);
    }
    d(126,70,12,8,ink);d(126,74,7,6,ink);b(120,66,7,2,'#a16b68');b(121,66,3,2,white);
    b(126,77,2,10,wood);d(128,91,21,5,wood);d(128,90,17,3,ink);b(119,93,17,2,pink);
    for(let x=0;x<2;x++)l(106+x*41,87,109+x*37,91,ink,2);
    oval(g,75,144,26,20,tan);oval(g,181,144,26,20,tan);
    for(const x of [75,181]){d(x,150,17,11,butter);for(const j of [-7,4])b(x+j,150,2,10,br)}
    d(204,149,9,9,blue);d(207,145,5,4,mint);
  }
  function repair(g,s){
    const {box:b,line:l,poly:p,dot:d}=g;
    const k=s.color;
    for(let j=0;j<3;j++){
      const y=point(j*2)[1];
      if(s.bits&(1<<j)){
        l(98,y+1,158,y+1,br,3);l(98,y-1,158,y-1,threads[k],3);b(102,y-1,50,1,cloth[k]);
        for(const x of [117,127,137])b(x,y-1,2,3,threads[k]);
      }else{
        p(wood,[128,y-15,135,y-5,136,y+5,128,y+16,122,y+5,122,y-7]);
        d(129,y,4,6,cream);d(126,y+3,4,5,white);
      }
    }
    if(s.pick>=0){
      const [x,y]=point(s.pick);
      g.wire(x,y,242,146,15,threads[k]);l(x,y,x+14,y-22,navy,2);l(x,y,x+13,y-20,white);
    }
  }
  function patch(g,x,y,k){
    plaque(g,x-12,y-12,25,25,cloth[k],wood);g.box(x-10,y-10,21,21,cream);
    for(let i=-9;i<10;i+=4){g.box(x+i,y-11,2,1,white);g.box(x+i,y+11,2,1,white)}
    badgeArt(g,x,y,k);
  }
  function dogArt(g,mode,k,s){
    shop(g);
    body(g,mode==='back');
    if(mode==='back'){repair(g,s);return}
    if(mode==='front')patch(g,79,141,k);
    if(mode==='done'||mode==='photo'){
      plaque(g,110,90,36,42,cream,br);g.box(111,91,34,5,gold);
      for(let i=0;i<7;i++)g.box(112+5*i,130,2,3,blue);
      if(mode==='done'){patch(g,79,141,k);badgeArt(g,128,111,k)}
      else {stamp(g,128,111);g.box(116,121,24,2,red)}
      g.box(117,125,22,1,wood);
    }
  }
  function draw(el){
    for(const c of el.querySelectorAll('canvas[data-cln]')){
      const g=art(c,c.width,c.height),key=c.dataset.cln;
      if(key==='stamp')patch(g,13,13,+c.dataset.clnK);
      else dogArt(g,key,+c.dataset.clnK,key==='back'?read():null);
    }
  }
  Q.covers.clnPhoto=()=>Q.coverCanvas('data-cln="photo"',256,190);


  const cv=(kind,k,alt)=>'<canvas width="256" height="190" data-cln="'+kind+'" data-cln-k="'+k+'" role="img" aria-label="'+alt+'"></canvas>';
  const lineUp=(...data)=>'<div class="clnRow">'+data.join('')+'</div>';
  const button=(key,label,val='',on)=>b('cln'+key,label,val,'clnBtn',on==null?'':'aria-pressed="'+on+'"');
  const valid=(n,max=2)=>Number.isInteger(n)&&n>=0&&n<=max;
  const complete=t=>t.cln?.done===true&&valid(t.cln.gift);
  function read(){
    const t=S.guest?{}:S.tasks.cln||{},seams=Array.isArray(t.seams)?[...new Set(t.seams.filter(n=>valid(n)))]:[];
    const pick=valid(t.pick,5)&&!seams.includes(t.pick>>1)?t.pick:-1;
    return {back:t.back===true,fine:t.fine===true||seams.length>0,color:valid(t.color)?t.color:0,
      seams,bits:seams.reduce((m,n)=>m|1<<n,0),pick,done:complete({cln:t}),gift:valid(t.gift)?t.gift:0,
      day:Q.recordedDay(t.day)};
  }
  const guide=s=>!s.back?'嘴上有个开口，背后也有一个。先看看哪一道要补。':
    !s.fine?'先挑针。绒毛底下有三对旧眼，得从原来的细孔里过去。':
    s.bits===7?'三针合上了。给它挑块补丁，递一张票试试。':
    s.pick>=0?'你挑了'+(s.pick%2?'右':'左')+'边的'+marks[s.pick>>1]+'。到另一边去找相同的记号。':
    '在背上点两个相同的记号，牵一根线。剩下'+(3-s.seams.length)+'对。';
  function eye(s,i){
    const [x,y]=point(i),n=i>>1,on=s.seams.includes(n);
    const label=(i%2?'右':'左')+'边的'+marks[n]+(on?'，已合上，点此拆掉这一针':'');
    return b('clnEye',on?'✓':['▲','●','■'][n],i,'clnEye'+(on?' clnClosed':''),
      'aria-pressed="'+(s.pick===i)+'" aria-label="'+label+'" title="'+label+'" style="left:'+x/2.56+'%;top:'+y/1.9+'%"');
  }
  function clothes(s){
    return '<div class="clnChoice" role="group" aria-label="补丁和线色">'+names.map((name,i)=>
      '<button class="clnBtn" type="button" data-act="clnColor" data-val="'+i+'" aria-pressed="'+(i===s.color)+'">'+
      '<canvas width="27" height="27" data-cln="stamp" data-cln-k="'+i+'" aria-hidden="true"></canvas>'+name+'</button>').join('')+'</div>';
  }
  function keepsake(s){
    return '<aside class="clnKeep">'+cv('done',s.gift,'稍等叼住练习票，前爪上补了'+names[s.gift])+
      '<div><b>试工通过　·　'+names[s.gift]+'小票</b><p>背上收口，嘴角留口。咬稳了，票头露在外面。'+
      ['小红果子凑近鼻子，馋得先去闻了一口。','票根冒了芽，这位小伙计等着你给它浇水。','风车转了一面，它把两只耳朵都翘起来了。'][s.gift]+'</p>'+
      lineUp(a('lioBraid-6','牛筋底看针脚'),a('crnScarf-1','送去柜台'),a('clnList-5','回九号封'))+'</div></aside>';
  }
  function clinic(s,note=''){
    if(S.guest)return '<figure class="clnArt">'+cv('photo',0,'蓝围巾的布狗稍等，嘴里叼着一张样票。')+'<figcaption>资料室公开试样　·　到校对席才能给它缝一缝。</figcaption></figure>';
    const mode=s.back?'back':s.done&&s.bits===7&&s.gift===s.color?'done':'front';
    const image=cv(mode,s.color,s.back?'背上三对记号，从上至下为尖头、圆圈和方块。两边相同的记号相接。':
      '稍等戴着蓝围巾，前爪上是'+names[s.color]+'补丁。'+(mode==='done'?'嘴里叼着练习票。':'它张着嘴，前爪伸到桌子边上。'));
    const holes=s.back?Array.from({length:6},(_,i)=>eye(s,i)).join(''):'';
    return '<section class="clnDesk" aria-label="南门玩具医院">'+
      '<div class="clnTitle"><b>南门　玩具医院</b><span>九号封纸样　·　示范桌</span></div>'+
      '<div class="clnWork"><div class="clnStage">'+
      lineUp(button('Front','看正面','',!s.back),button('Back','翻到背后','',s.back))+
      '<div class="clnCanvas">'+image+holes+'</div><div class="clnTag">'+(s.back?'肩头 ▲　腰间 ●　尾边 ■':'稍等　·　原先在柜台帮忙')+'</div></div>'+
      '<div class="clnTray"><div class="clnNote" role="status">'+(note||guide(s))+'</div>'+
      (s.back?'<b>挑根合用的针</b>'+lineUp(button('Needle','鞋摊粗针',0),button('Needle','补绒细针',1,s.fine)):
        '<p>旧修补单上写着「留口 √　收口 √」。</p>'+lineUp(button('Mouth','看看嘴角'),button('Turn','翻身找针眼')))+
      '<b>配套线和爪子上的补丁</b>'+clothes(s)+lineUp(button('Undo','退一针'),button('Test','递一张票试试'))+
      '</div></div><div class="clnBar">'+a('clnBill','翻当年的修补单')+a('clnPhoto-4','认针眼')+button('Again','重新试做')+'</div>'+
      (s.done?keepsake(s):'')+'</section>';
  }
  const echoes={
    'lioBraid-6':[N,[
      '老头子看完说缝得挺圆，问我晚上给不给他做个西红柿炒蛋。',
      '老头子说线没带出一根绒来。翻过爪子，发现豆苗底下藏着两片绿的，又赶紧替你按了回去。',
      '我爹照这个风车在鞋后跟上绣了一只。走一步，一只鞋追另一只。']],
    'crnScarf-1':[J,[
      '再往门口领，票都没松。上头那只红果子我姐看了嚷饿，拉着我去楼下买了一袋。',
      '我姐把票头露出来，豆苗站在嘴边。这一回围巾绕几道，都没压着它。',
      '拿风车票在我姐眼前晃一下。她掏出一枚回形针，给风车添了条柄，能插在柜台的玻璃缝里。']],
    'clnList-5':[F,[
      '我换了一截红线给它系围脖。你给的西红柿贴着蓝底，吃饭都不肯拿下来。',
      '我早年缀在围脖上的那片叶子，今天总算又长出一枝。挨着摆，好看。',
      '下次借来那张风车票，我想照着配四块布做个小兜，专放拆下的领扣。']]
  };
  function block(r){
    if(r.id==='clnDesk')return clinic(read());
    if(r.id==='clnPhoto')return '<figure class="clnArt">'+cv('photo',0,'圆鼻子，蓝围巾，嘴角两端有棕色短线，票头在外面。')+
      '<figcaption>收银台旧照摹画　·　嘴边留着两点棕线，票只夹在正中间。</figcaption></figure>';
    if(S.guest||!Object.hasOwn(echoes,r.id))return '';
    const s=read();if(!s.done)return '';
    const [who,words]=echoes[r.id];
    return '<aside class="clnEcho">'+cv('done',s.gift,'给稍等缝了'+names[s.gift]+'补丁')+
      '<div><b>'+Q.postDate(s.day)+'　'+who+'收到了'+names[s.gift]+'票</b><p>'+words[s.gift]+'</p>'+a('clnDesk','再去给稍等换件花样')+'</div></aside>';
  }
  function action(key,val){
    if(!key.startsWith('cln'))return false;
    if(S.guest||S.hidden||here().id!=='clnDesk')return true;
    const root=document.querySelector('#paper .clnDesk');
    if(!root)return true;
    const s=read(),n=Number(val);
    let text='',focus=key,v=val;
    const shift=(k,value='')=>{focus='cln'+k;v=String(value)};
    const turn=()=>{s.back=true;shift(s.fine?'Eye':'Needle',s.fine?Math.max(0,marks.findIndex((_,i)=>!s.seams.includes(i)))*2:1)};
    if(key==='clnAgain'){
      s.back=false;s.pick=-1;s.seams=[];s.color=0;s.fine=false;shift('Front');
      text=s.done?'新布样铺好了。上回试过的那只先留着，递票后才换。':'摊开另一份试样，随你重来。';
    }else if(key==='clnFront'){s.back=false;s.pick=-1}
    else if(key==='clnBack'||key==='clnTurn')turn();
    else if(key==='clnMouth'){
      text='舌头上还压着一条小齿印。嘴要留给它叼票，翻身再看。';
    }else if(key==='clnNeedle'&&s.back){
      if(n===0)text='这根太粗，当年牛筋底试过，一拔就带出绒。拿细的。';
      else if(n===1){s.fine=true;if(s.seams.length<3)turn()}
    }else if(key==='clnColor'&&valid(n)){
      s.color=n;text='选了'+names[n]+'，针线也一块配好。'+guide(s);
    }else if(key==='clnUndo'){
      if(s.pick>=0){s.pick=-1;text='松开线头，重选第一眼。'}
      else if(s.seams.length){s.seams.pop();s.back=true;text='最后一针退回来了。'}
      else text='线还没穿进去。'+guide(s);
    }else if(key==='clnEye'&&s.back&&valid(n,5)){
      const j=n>>1;
      if(!s.fine){text='先用细针穿好线，再从背上的记号走。';shift('Needle',1)}
      else if(s.seams.includes(j)){
        s.seams=s.seams.filter(i=>i!==j);s.pick=-1;text='拆开了'+marks[j]+'这一针，两边的眼还在。';
      }else if(s.pick<0)s.pick=n;
      else if(s.pick===n){s.pick=-1;text='这一眼放开了。'}
      else if((s.pick>>1)!==j){
        text='这么走会起一道斜褶。第一眼还在，找另一边的'+marks[s.pick>>1]+'。';
      }else{
        s.seams.push(j);s.pick=-1;
        if(s.seams.length===3)shift('Test');
      }
    }else if(key==='clnTest'){
      if(s.seams.length!==3){turn();text='先把背上的口收好。'+guide(s)}
      else{
        if(!s.done||s.gift!==s.color)s.day=Q.playerDay();
        s.done=true;s.gift=s.color;s.back=false;s.pick=-1;text='叼住了！小票留在下方，三位街坊都有回信。'
      }
    }else return true;
    s.bits=s.seams.reduce((m,i)=>m|1<<i,0);
    S.tasks.cln=s;
    root.outerHTML=clinic(s,text);
    const host=document.querySelector('#paper .clnDesk');
    draw(host);
    const target=Array.from(host.querySelectorAll('[data-act]')).find(el=>el.dataset.act===focus&&el.dataset.val===String(v));
    if(target){target.focus({preventScroll:true});target.scrollIntoView({block:'nearest',inline:'nearest'})}
    if(key==='clnTest'&&s.seams.length===3)host.querySelector('.clnKeep').scrollIntoView({block:'nearest'});
    else{
      const bounds=document.getElementById('paper').getBoundingClientRect(),note=host.querySelector('.clnNote');
      if(note.getBoundingClientRect().top<bounds.top||note.getBoundingClientRect().bottom>bounds.bottom)notify(note.textContent);
    }
    persist();return true;
  }
  Q.echoPlace(N,complete,'lioBraid-6','补鞋摊也收到了细针走出来的那张票');
  Q.echoPlace(J,complete,'crnScarf-1','布狗在老柜台又试了一回工');
  Q.echoPlace(F,complete,'clnList-5','从前那条围脖配了一个新花样');
  Q.modules.push({block,action,hydrate:draw});
})();
