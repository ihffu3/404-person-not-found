// 早点摊。楼上既可以是回帖的上一位，也可以是住在二楼的人。
(() => {
  'use strict';
  const A='竹汽笛',B='早半刻',C='窗帘钩',W='桃红蜡笔',T='三角凳',E='折耳朵',N='话梅核',L='小票背面',M='木线轴',P='纸飞机',D='打孔纸';
  function post(id,site,who,at,title,body,opts){
    Q.page(id,site,title,who,at,body,opts);
    return (name,date,text,links=[])=>Q.reply(id,name||who,date,text,links);
  }
  const add=(from,to,label)=>(Q.more[from]??=[]).push([to,label]);
  add('pxdRub-8','brfAsk','对面复印店的回话，究竟吃什么');
  add('pxdCard-6','brfSign','眼镜铺的窗台量得下两个吗');
  add('crnBoard-7','brfSeed','这粒芝麻从哪个摊跟来的');
  add('pxdStool','brfMist','早上还没开机，饭团坐上了凳子');
  add('pxdWax','brfWake','隔壁的饭团也要长一双脚');
  add('ndlGroup','brfRoster','白天也有人约一顿，赶早的来');
  add('brfAsk','brfThread','早上隔街喊，今天上网回');
  add('brfAsk','brfSeed','旁边那笼子里的真芝麻');
  add('brfSign','brfThread','量好宽窄，替她跟一层楼');
  add('brfSeed','brfRoster','同一条街上，隔窗点早饭');
  add('brfSeed','brfThread','给砧板这家捎一袋');
  add('brfRoster','brfMist','后来一句「跟楼上」出了岔子');
  add('brfMist','brfDoor','究竟是谁站在二楼喊');
  add('brfDoor','brfSlip','一条楼梯的两张纸条');
  add('brfSlip','brfCall','饭团还没见面，两头先对上话');
  add('brfCall','brfTrial','第一次拿着半句话去领饭');
  add('brfTrial','brfAnswers','他们都喊了些什么');
  add('brfAnswers','brfThread','这回到你跟楼了');
  add('brfWake','brfThread','门口的蒸汽又起来了');
  add('brfSteam','brfThread','来挑一条纸腰带');
  add('brfBell','brfThread','一起跑一趟早饭');
  add('brfCurtain','brfThread','楼下在等人截单');
  Q.people[A]={id:'brfSteam',ico:'moon',sig:'你先拿着，烫了换只手。',online:'米泡下去，蒸布拧干，坐一会儿',
    hobby:'捏粢饭团，给饭甑配竹盖子，每年挑一根弯把的饭勺',friends:[W,C,B],avatars:['2012 冒气的木饭甑','2015 勺背一尾红鱼','2022 戴草帽的饭团']};
  Q.people[B]={id:'brfBell',ico:'ship',sig:'有个近道，昨天还通。',online:'头一班车过去，第二班还在转弯',
    hobby:'骑车给熟人捎早饭，画窄巷，攒临街各家第一声响',friends:[A,C,T],avatars:['2013 提篮闹钟','2016 车把上的小蛤蟆','2023 斜挎着的早晨']};
  Q.people[C]={id:'brfCurtain',ico:'star',sig:'二楼靠边那扇，帘子放不下来的就是。',online:'窗前那条晾衣绳收空以后',
    hobby:'改短窗帘，拿裁下来的边给人做拎袋，收旧窗户的铜搭扣',friends:[M,A,B],avatars:['2013 折回来的一尺蓝布','2015 二楼的小吊篮','2022 铜扣挂满星星']};
  Q.doorbell.brfSteam=['你这一步落得轻，我以为是隔壁在拍蒸布。每晚洗完一拍，巷子里的麻雀就都来了。','它们来吃白米饭？','来洗澡。石板中间有一小窝水，布一抖溅过去，三只小肚皮排排坐，翅膀打得我还要洗一道围裙。','brfSeed-4','那回也数过少了几颗'];
  Q.doorbell.brfBell=['好，脚印留在这条小巷。图上还空着一段，最窄那块我每回都得侧着推车。','空着的是哪一家？','一扇会动的门。里头两家推来推去，早晨卖豆浆的多用一块，下午缝纫机挪出来，豆浆就得往回退。','brfDoor-2','那次连楼梯也差点记错'];
  Q.doorbell.brfCurtain=['窗子底下添个脚印。今天我从楼上看，前后走过去三位，身上都带着我家同一匹布。','给三个人做了衣裳？','早班那位拿布头包饭，第二位用它挡住车篮的窟窿，最后一位停下脚步，朝我挥了挥昨天改短的裤腿。','brfSlip-2','楼下挂着的那半截'];

  const steam=post('brfSteam','home',A,'2012-04-12 11:41','隔壁锅一响，我家跟着吹',
    '饭甑盖上有个竹节眼，天一亮它先吱一声。隔壁一个小姑娘站在板凳上画画，回头问我阿姨你也卖船票呀。',{
      skin:'lemon',tags:'早市 粢饭 糯米饭团 早点摊 木饭甑 蒸米饭 竹盖'});
  steam(W,'2012-04-12 12:27','我还没画完烟囱。等你们两家都有白汽的时候，我再把烟囱往高了画。');
  steam(A,'2012-04-12 12:56','你给我画一只船头尖，船尾圆，船肚子里横躺一根油条。咬了第一口两头都得看住。');
  steam(T,'2012-04-13 08:04','最迟给我留到几点？我店里的粉没来，饭团千万别叫人抹上黑。');
  steam('','2012-04-13 10:20','凳子往外一摆就给你拿来。我自己掉的那几粒黑，有芝麻香。');
  steam('','2013-04-03 15:21','收摊捡到一条纸鱼，头上有夹子咬的印。有人拿回去煮汤没有？');
  steam('','2015-09-25 12:47','我家那位给饭勺背面烫了条鱼，打饭的时候朝我，刮米的时候朝人。客人现在都指着说就要它肚子底下这勺。');
  steam(C,'2015-09-25 19:05','尾巴下面那块锅巴给我，今早听见你在楼下敲，跟揭瓦片一样响。');
  steam('','2022-07-05 13:31','孩子给我捏了个替身，戴顶小草帽，坐在饭甑顶上。今天太阳一照，才知道这顶帽子怎么比人还容易掉汗。');

  const ask=post('brfAsk','forum',T,'2012-04-18 08:07','回对面，咸的，站柜台里喊了三天你听到没有',
    '小蜡笔，不要再拿盘子过来问啦。我要咸包子，那天喊完复印机就开动了，听说你在对面回了三遍两张一面印不下。我去拿，留在笼屉里。',{
      board:'早市闲话',tags:'早点摊 包子 甜咸 复印店 点早饭 甜包子 咸包子 早点牌',
      links:[['pxdRub-8','叫我往对面喊的那位'],['pxdCard-4','原来两只蒸好都没芝麻']]});
  ask(W,'2012-04-18 12:16','我妈倒是听清楚了。她问你那天说的到底是咸的还是闲的。她说闲的你就来。');
  ask('','2012-04-18 12:31','咸的！我闲下来上一回已经是年前了。给我一只，油纸托着，外头多折几道。');
  ask(A,'2012-04-18 13:08','两位，要不明天再往旁边挪一挪？我家萝卜干刚炒好，粢饭捏厚点，吃完就腾出两只手给你抱纸。');
  ask(T,'2012-04-18 13:27','你铺子在她左边还是我左边？');
  ask(A,'2012-04-18 13:33','站你店里往外看，我在你左边。手里那把饭勺落下来，正好能敲着她家蒸笼。',[['brfSteam','听声也找得着']] );
  ask(E,'2012-04-18 17:25','人在柜台边上，已经试过。小蜡笔把牌子借我抱走了，往窗台一摆，师傅说放大镜的地方没了。',[['pxdCard-6','我先借上了']] );
  ask(M,'2012-04-18 18:21','你明早往二楼也叫一声。师傅的围裙我补好了，装在蓝纸袋，别拿成底下那只咸包子。');
  ask(T,'2012-04-19 08:32','拿到了。咸包今天归我，明早换左边的。柜台后面备把小扫帚，谁吃甜的谁扫芝麻。');

  const sign=post('brfSign','pic',E,'2012-04-20 18:02','放大镜底下一颗，拿开还是一颗',
    '借了两张包子牌，练习量架子能排多宽。师傅叫我换把尺，我把手往玻璃上一放，比一下我的四根指头，居然合适。',{
      tags:'量宽窄 眼镜铺 包子牌 早点摊 玻璃窗 芝麻 折耳朵',
      detail:'立在左边的拿夹子咬住，黑点还剩一个。另一个有三条弯线。最前面浅绿色那把是师傅的尺，最后一排四条影子是我的手。',
      links:[['pxdCard-6','牌子借谁家的'],['brfAsk-6','挤掉哪一样东西的位子']]});
  sign(W,'2012-04-20 18:43','借去的那对旧样子，你看背后。上面多一粒饭的是邻居试着比过的那一张。');
  sign(A,'2012-04-20 19:19','我粘的。她妈给我的时候说你要做牌？我说拿来比一比，打明儿起看谁捏得出这么宽。');
  sign('','2012-04-20 19:40','要我吃的话窄点吧，米薄一圈才好。早上去一趟学校，咬到里面那截油条时已经快到班门口了。');
  sign(T,'2012-04-20 20:05','都给我。米厚，捏实，我有时候拿它当午饭。');
  sign(W,'2012-04-21 07:39','叔叔你不要举着饭团对复印机。上回我们家的包子叫你印出来，底下摊开一片，像我爸踩了一脚。');
  sign('','2012-04-21 08:12','交差了。夹子还给你，上头那颗是真的，取下来别往糖罐里扔。');
  sign(A,'2012-04-21 11:07','我这儿蒸饭你那儿上课，先替你捏个最瘦的。明早试试，油条给你稍微支出来一点。');

  const bell=post('brfBell','home',B,'2013-03-11 06:41','自行车的铃铛怎么也想吃早饭',
    '早上帮五金行开门，出门的时候手里拎两只饭团，一转弯车把上少一个。停车找了半天，袋子挂在铃铛底下，怎么拨它都不答应。',{
      skin:'sea',tags:'早饭 跑腿 五金行 车篮 饭团 铃铛'});
  bell(T,'2013-03-11 08:19','你在家拎好再出门。我窗台上摆了个闹钟，你从我门前过，我知道今天还有半刻钟就得开机。');
  bell(B,'2013-03-11 09:13','把钟装在篮子里，我一路走过去，前头几家一块儿开张。');
  bell('','2015-09-16 06:29','车筐前头开个小门。拿包子不必从上往下够，一伸手，底下刚好那只自己滚出来了。');
  bell(C,'2015-09-16 12:44','试过，从底下滚出来的是我那卷细铁丝。要不是你们家门口有块砖头拦着，得捡到巷口去。');
  bell('','2016-05-06 13:35','铃铛送修。换了个绿色的小蛤蟆，肚子捏一下叫一声，大家都管我叫卖青蛙的。');
  bell(A,'2016-05-06 15:18','你放手的时候那声像一壶水开了。开得也巧，正赶上隔壁抬锅盖。');
  bell('','2019-09-01 08:38','行里叫我去学给窗户配纱，站在凳子上划了两道，窗外就看见别人家的自行车都往哪儿走。');
  bell('','2023-08-17 06:18','今天不骑，换个挎包。把家里人捎到早市门口，回来发现袋里还有上回寄放的两块窗扣。');

  const curtain=post('brfCurtain','home',C,'2013-03-21 19:35','请教楼下各位，二楼窗帘短多少正好',
    '剪下来的这条是我比着一楼做的。上楼一挂，垂到窗外，风一吹刚好给底下站着等早饭的那位擦一把脸。',{
      skin:'vinyl',tags:'窗帘布 二楼 早饭 旧窗子 裁布'});
  curtain(B,'2013-03-21 19:57','站着的是我，好端端一个人，叫你擦了第三遍，钥匙从鼻子底下伸过去，都没看见锁眼。');
  curtain('','2013-03-21 20:09','我再折回来一尺。明天这时候要是你看见上面伸出五根手指，就是我问还要多少。');
  curtain(M,'2013-03-22 12:01','把多的扯下来给我。袋口加一圈边，勒手那道就都包进去了。');
  curtain('','2015-09-20 18:47','给竹篮缝了两条耳朵，从窗台垂到楼下。试着往上吊一包线，线轴重，篮子一歪，楼底下五金行说拆了一地的颜色。');
  curtain('','2016-05-09 19:24','门上的铜搭扣换成月牙形，绳子绕在上头，拿的时候总会打个小卷。晚上拿它挂星星不知道可不可以。');
  curtain(A,'2016-05-09 20:11','快挂。我熄灯以前抬头看两回，看不到月亮就要收衣裳。');
  curtain('','2022-07-02 20:20','够挂三颗。是儿子从一盒彩纸上给我剪的，叠起来贴在上头，有一颗后头还写着本周不用带跳绳。');
  curtain('','2023-08-16 20:30','收回去一颗，挂帘子。今天楼下有人往上头吹泡泡，飘到我窗前才破，沾到手里一股橘子味。');

  const seed=post('brfSeed','forum',L,'2013-04-03 17:41','找那粒芝麻的，先帮我把早饭倒过来想一遍',
    '卡还到妹妹手里之前，它跟一条纸鱼搁在我家抽屉上。今早买个饭团回来，凑给娃娃们看。大的做不成，小的原想切片白纸，捏两个角就能冒充。',{
      board:'街坊手艺',tags:'芝麻 砧板 公话卡 过家家 饭团 小厨房 黑芝麻 早点摊',
      links:[['crnBoard-7','酱油碟底下真有一粒'],['brfSteam-5','丢的鱼跑到这里来了']]});
  seed(N,'2013-04-03 17:52','找着你的半条鱼了。另一条纸折的没有尾巴，我妹妹说那条能游，跟着她去接水了。');
  seed(W,'2013-04-03 18:05','我家的牌子没掉芝麻。那是我画的，想摘下来，纸上就有个洞。',[['pxdCard','画在上面那三粒']] );
  seed(L,'2013-04-03 18:26','小竹夹上有两粒真货，粘着米。我把夹子带回去，夹在鱼背上那会儿，卡就在底下压着。刚再一看，只剩一粒了。');
  seed(A,'2013-04-03 18:45','小夹子是我让你拿去试的。今天你在左手边买那份黑芝麻拌糖，往袋口一夹，嗒嗒两声，正好给你那对纸娃娃留个菜。');
  seed(N,'2013-04-03 20:03','能对上。跟着米那面有两道细印。我妹妹说这粒先记在你饭钱上，等她把小灶台擦干净了再算。');
  seed(B,'2013-04-04 07:03','今天还要不要？我从那儿过，能捎。多一粒少一粒不管，你家的娃娃要是没吃饱，我车头还有一包。');
  seed(N,'2013-04-04 07:15','我要甜的！给我俩分一只，外头的饭留厚一点。我妹妹拿着，走到家门口正好剩下半只给我。');
  seed('','2013-04-04 08:49','谢谢，纸鱼抱回来了。今后小夹子只给鱼咬，别的顶多给它闻一闻。');

  const roster=post('brfRoster','forum',B,'2013-04-05 06:23','明早拼饭团，有窗户的探个头，没窗户的跟一楼',
    '前两天来回跑三趟，都是要捎饭的。隔壁南门三个人约好时间去吃面。我起得早，明天换我来约。谁家想夹哪样先回个帖，我拿篮子走一趟。',{
      board:'本地茶馆',tags:'早点 早餐 饭团 团购帖 糯米粢饭 早市 拼单 拼早饭 跟帖 楼上',
      links:[['brfSeed-6','过家家的也要一份'],['ndlGroup','晚上那顿是这么约的'],['brfBell','东西挂车上不怕丢吗']]});
  roster(T,'2013-04-05 08:15','萝卜干，油条折两个弯，再压点米。放楼下柜台，开门的如果是个女的就是我姐。');
  roster(C,'2013-04-05 08:51','跟楼上。多出来的那节油条另包，我拿来泡一碗豆浆。');
  roster(A,'2013-04-05 10:24','两份咸的一样厚，留根短的在外边。车来了别把篮子堆满，我摆横的，横着不会往下跑。');
  roster(E,'2013-04-05 12:46','我一个，比头一位的少一圈米。我那一小段油条记得从里面伸出来，要看得见。',[['brfSign-7','阿姨记性好不好']] );
  roster(A,'2013-04-05 13:31','你那小半寸我拿大拇指头量，准错不了。还有一袋黑芝麻的分成两截，明早挂我门口。');
  roster(N,'2013-04-05 13:51','两截给我和妹妹。妹妹刚在旁边看见这行字，叫妈妈明天千万别下来。她说来了一个人，两截就得分成三截。');
  roster('','2013-04-06 08:33','回来了，二楼那位把窗推开三次，最后把那截油条插进我车篮，说你跑三趟得匀一口。');
  roster(C,'2013-04-06 09:52','你还来吗？现在要吃饭的多了一个。我家小的醒了，满床找怎么少了一口。');

  const mist=post('brfMist','forum',B,'2015-09-22 08:31','跟楼上的那位下楼来一下，你们家早饭跟到别人家了',
    '昨晚上那帖我抄了三行。三角凳要萝卜干厚米，折耳朵跟楼上少圈饭，窗帘钩另要一只甜的。去行里取个篮子的工夫，回来看见早饭自己上楼去了。现在凳子上剩两袋，扎口都是蓝的。',{
      board:'本地茶馆',tags:'早饭 早点摊 跟楼上 拿错 团购 复印店 饭团 暗号 送错',
      links:[['brfRoster-2','头一回有人这样跟过'],['brfCurtain-4','谁给竹篮缝了两只耳朵']]});
  mist(T,'2015-09-22 08:39','我给你按住两袋。小的手一摸就知道是她那只。我这一只不对，底下透一角黑，今天该是萝卜干。');
  mist(E,'2015-09-22 08:44','我跟的你呀。萝卜干少饭，我说清楚了。今天怎么有人冲着楼上喊我名字。');
  mist(A,'2015-09-22 08:50','三只扎口都是一条蓝布上剪的。顶头的两袋我拿绳套在一起，车篓装不下，他叫我放在旁边一只凳子上。');
  mist(B,'2015-09-22 09:05','我车钥匙还在手里，您放下那会儿我还没回来。旁边有人推车？谁呀？');
  mist(W,'2015-09-22 12:19','我爸替隔壁还空板车去了。他说刚到凳子边上，楼上垂个篮子下来。他手里拿张小纸条，要给楼上捎饭。');
  mist('','2015-09-22 12:45','得，我把原纸翻一翻。三角凳今天甜的吃下去没？给我留一半。');
  mist(T,'2015-09-22 12:57','早换回来了。今天耽搁了半刻，账上还写得清。换之前，我姐也给这两只各照了一次。');
  mist(E,'2015-09-22 14:22','我的小袋没动，楼上还喊我。等我吃完再回头看，窗台上有张纸，上面画了两只眼睛。');
  mist(M,'2015-09-22 19:32','绳头的主意我出的，怪我手边只有一种蓝布。来取一块红的回去，站你那儿再看一眼，二楼到底看得见几条。');

  const door=post('brfDoor','forum',C,'2015-09-23 08:28','就是我家的篮子，垂下去捞了一只不肯上楼的',
    '我在二楼住了九年，头回有人把三角凳给我捎上来。一拎着掂量，好家伙，今早芝麻是用齐了家伙炒的，捏起来一条一条梆梆硬。拆开一看，好好的萝卜干。',{
      board:'街坊帮忙',tags:'吊篮 楼上 二楼 粢饭团 早点摊 交换 蓝绳 跟帖',
      links:[['brfMist-7','一早就在楼下等着换'],['brfBell-4','前两天那个篮子也没少掉东西']]});
  door(A,'2015-09-23 08:42','想起来了。来的人说要一只大的，跟楼上。你家的是大只甜的，底下那位是大只咸的。');
  door(B,'2015-09-23 08:48','这条巷里两架楼梯。阿叔推车到卖早饭这边，正对着你家。纸条谁写的？');
  door(W,'2015-09-23 12:20','我写了半张。有人喊复印店那位，又有人在隔壁接话，说眼镜铺的跟楼上。我爸说给我看看。');
  door(T,'2015-09-23 12:35','我姐撕下来的。下面一半她拿去卷钉子，上面半张留在她手里。晚上下班回来给你摊开。');
  door(C,'2015-09-23 13:08','我在楼上回了句要大的。阿叔听见了，往上一举，我点个头，他就把两袋连的那只大袋从绳上拆下来了。');
  door(E,'2015-09-23 14:18','明白了。那半张纸写我跟楼上，阿叔当我和楼上都跟一袋，才问谁拿大的。');
  door('','2015-09-23 16:43','我也明白了。早上他冲我比两个圈，我以为问我是不是要再加两个，差点把篮子提溜回去。');
  door(B,'2015-09-23 18:33','他比的是眼镜。眼镜铺学徒听见没有，赶明儿给人家打个招呼，问一句眼镜跟着谁。');

  const slip=post('brfSlip','pic',T,'2015-09-23 20:18','拆开钉子卷，纸头两截并给你们看',
    '上半截写「眼镜铺跟楼上，一大一小」。我就在它楼上，隔着这层纸我没地方坐了。下半截是「大只给复印店，另放一袋甜的给二楼」。',{
      tags:'跟楼上 纸条 饭团 拿错 蓝布条 复印店 眼镜铺',
      detail:'第一张，凳上原来两只拴在一起的是我和眼镜铺的两袋咸饭。第二张，换回去之前，我那袋甜的单扎一圈蓝布头。绳打活结，口上没字，三个口都是一样的蓝。',
      links:[['brfMist-1','余下两袋在我这儿'],['brfDoor-5','有人从篮子里接走咸的那袋']]});
  slip(W,'2015-09-23 20:39','我说后半截怎么挤不下，原来另一头还有一堆小洞。明早我抄到黑板上，看看我爸认得出来不。');
  slip(C,'2015-09-23 21:10','窗帘另一半还挂在楼下。还缺一幅当抹布的尽管开口，我明天再剪一根，给你写上「我真住楼上」。');
  slip(E,'2015-09-23 21:23','有个办法。你问我眼镜有几只眼，我说两只，再把饭给我。住几楼不打紧。');
  slip(B,'2015-09-24 06:17','一屋子人都知道是两只。问我眼镜几条腿，我还能多想片刻。');
  slip('','2015-09-24 08:08','那我呢？进门碰到我凳子那条短腿，左右数两趟还是三条。');
  slip(N,'2015-09-24 08:29','替你出个难的。三条腿的凳子站在四条腿的桌上，扛走这个桌子，是几条腿在走路？');
  slip(A,'2015-09-24 10:06','算上早半刻两条，看你们抬桌子几个人。早饭先拿来吃，吃完了慢慢抬。');

  const call=post('brfCall','forum',B,'2016-05-10 06:17','哪位先生教我的“跟楼上”，麻烦给我换半句',
    '早饭还是明早那一趟。你家说上半句，我把下半句画到纸带里头。对上才给。篮子上来之前先问过了，楼上保证明早不往下扔窗帘。',{
      board:'早市闲话',tags:'团购帖 回帖 早饭暗号 饭团 纸腰带 跑腿 暗语',
      links:[['brfSlip-3','眼镜几只眼这个太好猜了'],['brfDoor','二楼的窗帘']]});
  call(T,'2016-05-10 08:13','我问「凳子几条腿」，你答「三条还垫盖」。盖是底下那个瓶盖，我坐上去，最后一条腿正好。',[['pxdStool','凳脚底下的玩意儿']] );
  call(E,'2016-05-10 12:32','我问「镜框有多宽」，你答「四根手指」。量的是那回借来的两张包子牌，挤在一扇窗台上。',[['brfSign','给你看我手的影子']] );
  call(N,'2016-05-10 12:45','我问「砧板搁什么」，你答「一粒芝麻」。我妹妹打那以后有时候还往酱油碟底下瞧，怕人家又送菜来。',[['crnBoard-7','她朝我要账那一回']] );
  call(B,'2016-05-10 13:11','三家都抄下来。字写在里头，纸带外面画个不重样的记号，车一颠，掉头了照样找得着。');
  call(C,'2016-05-10 19:52','我这回下来取，站在二楼喊，窗边一排人会接下一句。早上谁答得快，饭团就叫谁拿走啦。');
  call(W,'2016-05-10 20:13','外头的记号我能不能画？给你们画个太阳、小鱼、铃铛。太阳拿我妈滚汤圆的勺比一圈就圆了。');
  call(M,'2016-05-10 20:39','饭团这么长，圈一圈，图可别到里头去。画在当中，压口那地方让开点。');
  call('','2016-05-10 21:01','讲好了。腕上那条蓝的我还留着，明早拿来把裤脚扎紧。它老往链条里钻。');

  const trial=post('brfTrial','forum',A,'2016-05-11 11:40','交卷，今天早上三家人，来了五个答题的',
    '最先来的是那位修眼镜的。还没张口，背后先有人伸出四个指头。她回头叫声姐，两个人各拿一头，那只纸包到巷口就没了。',{
      board:'早市闲话',tags:'暗号 早餐 粢饭团 取餐 试吃 三家人',
      links:[['brfCall-2','四根指头的缘故'],['brfRoster-4','她要伸出来那一小段']]});
  trial(E,'2016-05-11 12:05','我姐拿了油条就走，我在后头捏一路，剩个空心的筒，刚够往里填根手指。');
  trial(T,'2016-05-11 12:39','算我两个。我姐半路喊三条腿，我拦住她，叫她先把瓶盖也说上。刚才机子底下滚出来个小小的，她叫我撑着机器别动。');
  trial(A,'2016-05-11 12:48','得，前面两位把各家姐姐叫来，后面那家妹妹轮不着了。');
  trial(N,'2016-05-11 13:02','她在楼上看着。有个伙计两手离把骑过来，前头的纸袋子画一条鱼，尾巴扑到他小臂上，笑得她趴窗沿不起了。');
  trial(B,'2016-05-11 13:18','车靠墙放好了。两只手在解袖口。我到巷子口就看见自己的袖子和车把一人拉着鱼的一头。');
  trial(W,'2016-05-11 18:36','图是我的，尾巴也就那么长。下回把你夹在袋口那张蓝纸拿掉，雨淋得比鱼肚子还胖。');
  trial('','2016-05-11 18:50','还有半块咸蛋黄呢。饭里给它挖个窝，隔着米都能看见一块橘红的太阳。明天谁先试？');

  const answers=post('brfAnswers','press','向晚','2016-05-14 16:21','巷口听来的早饭，一句话也能分两截卖',
    '写摊头小记，没能比买饭的人来得早。车篮上只剩三条纸带，三句回话藏在里面。卖粢饭的指着街对面，让我先问那位正在往袜筒里塞蓝布条的。',{
      board:'巷子口',tags:'早餐 早点摊 粢饭团 团购 暗号 取饭 问答 跟楼上',
      detail:'凳子几条腿？三条还垫盖。镜框有多宽？四根手指。砧板搁什么？一粒芝麻。\n三户熟客自己拟的，答早了才好，担心漏掉哪句，过街到做窗帘的那扇窗户底下站一会儿。',
      links:[['brfTrial','凑热闹来的还有谁'],['brfCall-4','跑腿的人说话当真吗']]});
  answers(B,'2016-05-14 17:08','我倒是想知道报亭什么时候开张。时常过来只看见报纸在，人一个都没有。');
  answers('','2016-05-14 18:20','人在纸底下打包。下回你从一捆报纸那头叫一声「用绳吗」，回你「不用剪」那个就是。');
  answers(A,'2016-05-15 11:56','我今天学会了。早上打包那会儿，拿勺朝对面挥了一下，那头有只手举根新绳子，正好拿来拴盖。');
  answers(C,'2016-05-15 13:26','不能再来啦。我儿子刚吃完饭，从楼梯口跑上来说一个早市他现在能领四样东西。少个能领汽水的。');
  answers(N,'2016-05-15 14:07','泡泡几颗？自己来数。今天有瓶口开得急的，我刚数到第三颗，袖子全湿透了。');
  answers(E,'2016-05-15 16:29','再添个咸蛋黄，夹一小段油条的，薄薄一圈米就好。阿姨我明天有空来拿。');
  answers(A,'2016-05-15 16:58','好，你一来就往油条里面塞。省得给姐姐抽走剩下个筒。');

  const wake=post('brfWake','pic',W,'2022-07-05 16:07','阿姨叫我给饭团也安脚，正面几只，背面几只',
    '家里那张牌画好了，轮到旁边的。阿姨要一只晒得起太阳的饭团，我折顶草帽，沿上再插个小风车。翻到背面，天哪，两只脚在往回跑。',{
      tags:'早点招牌 饭团 纸带 暗号 高考后 画板 早点摊',
      links:[['pxdBoard','前面那只带脚的包子'],['brfSteam-8','草帽先戴上了']]});
  wake(A,'2022-07-05 16:20','前面我看见两条了。后面再有两条，我的饭团出了门总比别家的快。');
  wake(T,'2022-07-05 16:34','印反面的时候把牌子翻过来了。你要它都往右，前头一张画左脚，后头一张就该画右脚。');
  wake(B,'2022-07-05 17:18','借我画个车筐，早上我把饭团搁进去，就没人看见我在往里面塞卷尺了。');
  wake(W,'2022-07-05 17:43','借你半个。昨天我对着一只车筐横竖画了一上午，画出来的我妈要拿去蒸包子。');
  wake(E,'2022-07-05 19:28','我这里有一张太阳。上回粘在纸带上，留到现在，背后有一块橘黄透过来，一面一个。');
  wake(A,'2022-07-06 12:16','咸蛋黄做的，图是小蜡笔画的，我只管在里面放一颗。');
  wake('','2022-07-06 12:56','新画了一套。小鱼和铃铛上头都加只眼，问路的时候能往旁边看。');

  const thread=post('brfThread','forum',B,'2023-08-17 07:05','早点摊的团购帖 · 跟一层，替我跑三户人家',
    '放下车篮了。想玩一趟，来当半天跑腿的。跟着三家回帖，把粢饭团捏好，各扎一条花纸带。看清谁在后面改了主意再截单。纸带里头的半句话，过街还要还给人家。',{
      board:'本地茶馆',tags:'早点摊 早点摊的团购帖 早点摊团购 早餐团购 早餐团购帖 早餐摊 早餐拼单 早餐团够 早饭团购 早点团构 早点团购 早点团购贴 饭团团购 饭团游戏 饭团 饭团摊 贩团 粢饭 粢饭团 粢饭裹油条 糯米饭团 跟楼 跟帖 订早饭 取餐暗号 截单 早市 咸蛋黄 油条',
      detail:'阿姨的网上摊只管画饭团。跟帖和改口都留在这台电脑上。早饭没人掏钱，也不用在巷口真等。\n引用一家，挑米和馅，给每家留一张不同的纸带。三条都跟完了再截单。等人来问，答出下半句，把自己的纸带认回来。',
      links:[['brfMist','别给真楼上的又送一趟'],['brfWake','纸带从哪里来'],['brfAnswers','晚报上抄全了三句暗号'],['brfAsk','三角凳要的一只咸包']]});
  thread(T,'2023-08-17 07:11','我萝卜干，多裹一圈。今天复印机得连着转到下午。问「凳子几条腿」，记得把底下垫的也算上。',[['brfCall-1','瓶盖算不算腿']] );
  thread(E,'2023-08-17 07:19','我跟楼上，萝卜干，米薄薄的就行。还是问你镜框多宽，答的时候把手伸出来。',[['brfCall-2','量一把']] );
  thread(N,'2023-08-17 07:23','我们要的黑芝麻糖。米厚点，两头折好。还记得妹妹那块小砧板搁什么吗？',[['brfCall-3','我问的就是那个小的']] );
  thread(W,'2023-08-17 07:26','你们想要哪个记号自己挑，纸带里侧空的，字还可以改。给我留一条干净的拿来配帽檐。');
  thread(A,'2023-08-17 07:30','我手上三样都有。刚剥了个咸蛋黄，颜色比上回的橘太阳还深。那半根油条留在外面，先吃为敬。');
  thread(E,'2023-08-17 07:33','改改改，换咸蛋黄！米照旧薄。别再跟上头那户做成一样的，我姐在这里看着我呢。');
  thread(C,'2023-08-17 07:36','楼上不跟了。谁要是再喊楼上，我就问他走左边楼梯还是右边楼梯上来。');
  thread('','2023-08-17 07:41','我把车先靠边。截单以后，想改就解开纸带重写。要是只有人到了饭还在车里，先看看他问你的是哪半句。');

  const ink='#302136',burnt='#713331',brick='#ad462d',red='#d44036',coral='#fa7652',gold='#fdb935',lemon='#ffe57a',cream='#fff2c2',white='#fffdf0',
    rice='#f2d6a1',oak='#d28c50',cocoa='#8e5138',pine='#164b4a',teal='#287a74',lime='#c2de72',jade='#78bd7d',sky='#9fdee1',blue='#36689b';
  const flavors=['萝卜干','咸蛋黄','黑芝麻糖'],wraps=['薄米','厚米'],marks=['红太阳','蓝小鱼','绿铃铛'],ribbons=[red,blue,teal];
  const guests=[
    {name:T,food:0,wrap:1,call:'凳子几条腿？',reply:'三条还垫盖',replyId:'brfThread-1',wish:'萝卜干，米厚一点。我得吃到下午。',hint:'取条腿垫瓶盖的那句。'},
    {name:E,food:1,wrap:0,call:'镜框有多宽？',reply:'四根手指',replyId:'brfThread-2',wish:'原来想跟楼上。后来见了咸蛋黄，改口了。米要薄。',hint:'伸出一只手，把拇指藏起来。'},
    {name:N,food:2,wrap:1,call:'砧板搁什么？',reply:'一粒芝麻',replyId:'brfThread-3',wish:'黑芝麻糖，米要厚，跟妹妹分。',hint:'大勺子放不下，芝麻放得下。'}
  ];
  function motif(g,x,y,k){
    const {dot:d,box:b,line:l,poly:p}=g;
    d(x,y,14,14,ink);d(x,y,13,13,ribbons[k]);d(x,y,11,11,cream);
    if(!k){
      for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)b(x+i*8-1,y+j*8-1,3,3,red);
      d(x,y,7,7,brick);d(x,y,6,6,gold);d(x,y-2,4,3,coral);b(x-2,y-4,3,2,white);
    }else if(k===1){
      p(blue,[x-3,y,x-8,y-5,x-8,y+5]);p(teal,[x-2,y-4,x+3,y-8,x+6,y-3]);
      d(x+2,y,7,5,blue);d(x+3,y+1,6,3,sky);d(x+5,y-1,1,1,ink);b(x+1,y+1,1,2,blue);
    }else{
      d(x,y-7,3,2,pine);d(x,y-7,1,1,cream);d(x,y+6,2,3,brick);d(x,y,6,7,pine);
      b(x-8,y+2,17,4,pine);d(x,y,5,6,jade);b(x-6,y+3,13,2,lime);l(x-3,y-2,x-2,y-4,white);
    }
  }
  function vat({box:b,dot:d,line:l},x,y){
    d(x,y+9,15,5,ink);b(x-13,y-1,27,11,cocoa);
    for(let j=-11;j<13;j+=5)b(x+j,y,3,10,oak);
    b(x-13,y+7,27,2,burnt);d(x,y,14,5,ink);d(x,y-1,14,5,oak);d(x,y-2,11,4,gold);d(x,y-5,4,2,burnt);
    l(x-6,y-6,x-10,y-10,white,2);l(x-10,y-10,x-7,y-14,white,2);
    l(x+3,y-7,x+6,y-11,cream,2);l(x+6,y-11,x+3,y-14,cream,2);
  }
  function basket({box:b,dot:d,line:l},x,y){
    d(x,y-5,11,10,burnt);d(x,y-5,9,8,cream);b(x-13,y-3,27,14,ink);b(x-12,y-2,25,12,oak);
    for(let i=-10;i<=10;i+=5)b(x+i,y,2,10,gold);
    for(let i=1;i<9;i+=4)b(x-12,y+i,25,2,cocoa);
    b(x-13,y-3,27,3,burnt);l(x-9,y-2,x-9,y+8,red,2);l(x+8,y-2,x+8,y+8,red,2);
  }
  const icons=[
    g=>vat(g,15,16),
    ({line:l,dot:d,poly:p,box:b})=>{
      l(5,27,22,7,ink,5);l(5,27,22,7,oak,3);d(20,12,9,11,burnt);d(19,11,8,9,gold);
      d(20,10,5,3,red);p(brick,[12,6,17,10,12,15]);b(22,9,2,2,ink);b(18,11,2,1,cream);
    },
    ({dot:d,box:b,line:l})=>{
      d(15,19,12,10,ink);d(15,18,11,9,white);d(16,9,9,6,cocoa);d(16,9,8,5,oak);
      b(1,10,30,4,burnt);b(3,10,26,2,lemon);b(10,6,12,3,red);
      for(const x of [10,20]){b(x,17,2,3,ink);b(x-1,21,4,2,coral)}l(13,23,17,23,burnt);
    },
    g=>{basket(g,16,20);g.dot(15,9,8,8,brick);g.dot(15,9,6,6,white);g.line(15,9,14,4,ink);g.line(15,9,18,10,red,2)},
    ({box:b,dot:d,line:l})=>{
      l(1,19,29,22,ink,4);l(2,19,29,22,sky,2);d(16,17,11,8,pine);d(16,16,10,7,jade);
      for(const x of [10,22]){d(x,10,5,5,pine);d(x,10,4,4,white);d(x+1,10,2,2,ink)}
      l(12,17,19,18,burnt);b(13,19,5,2,coral);d(27,5,2,2,gold);
    },
    ({box:b,dot:d,line:l})=>{
      d(16,15,13,13,pine);d(16,15,11,11,teal);d(16,15,9,9,sky);b(6,16,20,6,red);
      d(19,15,6,6,gold);b(5,16,21,6,blue);b(11,17,8,2,cream);l(3,25,27,6,burnt,4);l(3,25,27,6,oak,2);
    },
    ({box:b,line:l})=>{
      b(3,4,26,25,ink);b(4,5,24,23,blue);for(let x=6;x<29;x+=6)b(x,5,3,22,sky);
      b(4,18,24,8,teal);for(let x=5;x<27;x+=4)b(x,22,2,2,cream);l(1,4,30,4,burnt,2);b(9,16,11,3,gold);
    },
    g=>{g.box(2,0,28,7,blue);g.box(3,1,26,4,sky);basket(g,16,19);g.line(4,1,10,16,teal,2);g.line(26,1,22,16,teal,2)},
    ({dot:d,line:l,star:s})=>{
      d(15,11,10,10,burnt);d(15,11,8,8,gold);d(15,11,6,6,ink);
      for(const x of [7,16,24]){l(x,13,x,x===16?26:22,cocoa,2);s(x,x===16?26:22,lemon,4)}
    }
  ];
  [A,B,C].forEach((n,i)=>Q.people[n].avatars.forEach((label,j)=>Q.portrait(label.slice(5),icons[i*3+j])));
  function meal(g,x,y,f,w,scale=1){
    const {box:b,dot:d,line:l,poly:p,ctx}=g;
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    const R=w?36:29,Y=w?33:26;
    d(0,Y+1,68,9,'#59252b66');
    for(let j=0;j<3;j++){d(63+7*j,-8-j,9,7,burnt);d(63+7*j,-9-j,8,6,oak);d(62+7*j,-10-j,5,3,gold)}
    d(41,0,R,Y,ink);b(-35,-Y,76,Y*2,ink);d(-36,0,R,Y,ink);
    d(41,-1,R-2,Y-2,rice);b(-35,1-Y,77,Y*2-3,rice);d(37,-6,R+2,Y-7,white);b(-35,1-Y,74,Y*2-14,white);
    for(let j=0;j<61;j++){
      const v=(j*37+9)%(Y*2-12)-Y+4,u=(j*23+7)%88-36;
      d(u,v,2,1,v>8?(j%2?cream:oak):(j%3?rice:cream));
    }
    p(cream,[6,1-Y,29,1-Y,35,0,30,Y-1,7,Y-1,12,0]);
    p(teal,[8,1-Y,27,1-Y,33,0,28,Y-1,9,Y-1,14,0]);
    for(const v of [-Y+8,0,Y-9]){d(21,v,3,3,cream);d(21,v,1,1,teal)}
    d(-36,0,R-1,Y-1,rice);d(-36,-1,R-4,Y-4,white);
    for(let j=0;j<24;j++){const t=j*Math.PI/12;d(-36+(R-5)*Math.cos(t),(Y-5)*Math.sin(t),2,1,j%2?rice:cream)}
    d(-36,0,20,18,burnt);d(-36,-1,18,16,f===2?ink:cocoa);
    if(f===0){
      for(let j=0;j<14;j++){
        const u=(j*17+3)%23-47,v=(j*7+2)%19-10;
        l(u,v,u+4,v+4,burnt,4);l(u,v,u+4,v+4,[gold,lime,oak,jade][j%4],2);
      }
    }else if(f===1){
      d(-36,0,14,14,brick);d(-37,-2,13,12,coral);d(-39,-4,10,9,gold);d(-43,-7,4,2,lemon);
    }else{
      for(let j=0;j<60;j++){
        const r=14*Math.sqrt((j+1)/60),t=j*2.4,u=-36+r*Math.cos(t),v=-1+r*Math.sin(t);
        b(u,v,2,1,[oak,white,cocoa,burnt][j%4]);
      }
    }
    for(let j=0;j<5;j++){d(j*5-46,10,5,5,burnt);d(j*5-46,9,4,4,oak);b(j*5-48,7,4,2,gold)}
    ctx.restore();
  }
  function cloth(g){
    const {box:b,dot:d,line:l,c}=g;
    b(0,0,c.width,c.height,'#f3cd8e');
    for(let x=0;x<c.width;x+=17)b(x,0,6,c.height,'#df905e6b');
    for(let y=0;y<c.height;y+=17)b(0,y,c.width,6,'#e9905070');
    for(let x=0;x<c.width;x+=17)for(let y=0;y<c.height;y+=17)b(x+2,y+2,2,2,'#ce6d4c');
    b(0,0,c.width,7,pine);b(0,c.height-7,c.width,7,pine);
    for(let x=5;x<c.width;x+=12)for(const y of [3,c.height-4])l(x,y,x+6,y,cream);
    d(c.width/2,c.height/2+5,c.width/2-17,c.height/2-12,cocoa);
    d(c.width/2,c.height/2,c.width/2-17,c.height/2-13,pine);
    d(c.width/2,c.height/2,c.width/2-20,c.height/2-16,sky);
    d(c.width/2,c.height/2,c.width/2-24,c.height/2-20,white);
  }
  function bag(g,x,y,k,scale=1){
    const {box:b,dot:d,line:l,poly:p,ctx}=g;
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);d(0,33,36,6,'#49243655');
    p(ink,[-29,-19,-22,-21,-23,-32,22,-32,21,-21,29,-19,34,31,-34,31]);
    p(oak,[-27,-18,-20,-21,-21,-30,20,-30,19,-20,27,-18,32,29,-32,29]);
    p(rice,[-27,-17,21,-17,26,25,-30,25]);l(-21,-27,20,-27,cream,3);l(-25,-17,-30,28,cocoa);
    b(-28,-11,57,33,cream);b(-30,-9,60,29,ribbons[k]);motif(g,0,5,k);
    l(-22,-21,18,-21,burnt,2);l(-17,-24,8,-24,gold);ctx.restore();
  }
  function still(g,kind){
    const {box:b,line:l,dot:d}=g;cloth(g);
    if(kind==='sign'){
      for(let i=0;i<2;i++){
        const x=38+119*i;b(x,22,113,77,cocoa);b(x+1,20,110,75,rice);b(x+4,23,104,68,white);
        d(x+54,66,32,17,cocoa);d(x+54,64,31,16,cream);d(x+54,55,24,11,cream);
        for(const q of [-12,0,12])l(x+q+54,47,x+54,57,oak,2);
        if(!i){for(const u of [43,55,61])d(x+u,41,2,1,ink)}
        else for(const u of [43,55,67]){l(x+u,44,x+u-4,38,sky,2);l(x+u-4,38,x+u,32,sky,2)}
        b(x+51,15,15,29,burnt);b(x+53,14,10,27,oak);b(x+55,15,3,23,lemon);
      }
      b(40,92,224,16,pine);b(41,93,222,14,jade);for(let x=45;x<262;x+=5)b(x,93,1,x%25===0?10:4,pine);
    }else if(kind==='slip'){
      for(let i=0;i<3;i++){
        const x=78+76*i,y=i===2?70:63;
        d(x,y+19,34,12,cocoa);d(x,y,34,i===1?21:27,oak);d(x-2,y-3,30,i===1?18:24,rice);
        b(x-4,y-34,8,68,blue);b(x-2,y-34,3,68,sky);
      }
      l(80,46,152,46,teal,3);l(155,45,165,36,teal,3);
    }else{
      for(const [x,z] of [[92,-1],[152,1]]){
        l(x,94,x+7*z,112,burnt,4);d(x+12*z,113,12,5,ink);d(x+12*z,111,11,4,red);
      }
      meal(g,126,63,1,1,1.16);
      for(const x of [114,145]){d(x,65,4,5,ink);b(x-1,63,2,3,white);d(x-1,74,4,2,coral)}
      l(124,72,128,76,burnt,2);l(128,76,134,70,burnt,2);
      d(153,29,25,15,burnt);d(152,27,24,14,oak);b(104,36,98,8,cocoa);b(106,36,94,5,gold);b(128,29,49,5,red);
      l(170,35,188,15,ink,2);d(189,16,7,7,coral);d(189,16,3,3,cream);motif(g,253,60,1);
    }
  }
  for(const id of ['Sign','Slip','Wake'])Q.covers['brf'+id]=()=>Q.coverCanvas('data-brf="'+id.toLowerCase()+'"',310,128);

  const valid=x=>Number.isInteger(x)&&x>=0&&x<3;
  const index=(x,v=0)=>valid(x)?x:v;
  const right=q=>q&&valid(q.who)&&q.food===guests[q.who].food&&q.wrap===guests[q.who].wrap;
  function list(rows){
    const out=[];
    if(Array.isArray(rows))for(const r of rows.slice(0,3)){
      if(!r||![r.who,r.food,r.mark].every(valid)||![0,1].includes(r.wrap)||out.some(q=>q.who===r.who))continue;
      out.push({who:r.who,food:r.food,mark:r.mark,wrap:r.wrap,changed:!!r.changed});
    }
    return out;
  }
  const allSet=rows=>rows.length===3&&rows.every(right)&&new Set(rows.map(q=>q.mark)).size===3;
  const kept=t=>{const rows=list(t?.kept);return allSet(rows)?rows:[]};
  function read(){
    const t=(!S.guest&&S.tasks.brf)||{},rows=list(t.rows),closed=!!t.closed&&allSet(rows);
    return {who:index(t.who),food:index(t.food),wrap:t.wrap===1?1:0,mark:index(t.mark),
      rows,closed,answer:index(t.answer,-1),got:closed&&Number.isInteger(t.got)?Math.max(0,Math.min(3,t.got)):0,
      kept:kept(t),day:Q.recordedDay(t.day)};
  }
  const rowFor=(s,id)=>s.rows.find(q=>q.who===id);
  const next=s=>s.rows[[2,0,1][s.got]];
  const brief=q=>flavors[q.food]+' · '+wraps[q.wrap]+' · '+marks[q.mark];
  const cv=(name,w,h,txt)=>'<canvas width="'+w+'" height="'+h+'" data-brf="'+name+'" '+(txt?'role="img" aria-label="'+esc(txt)+'"':'aria-hidden="true"')+'></canvas>';
  const act=(key,label,n='',on=null)=>b('brf'+key,label,n,'tool',on==null?'':'aria-pressed="'+on+'"');
  const lead=(key,label,n='')=>b('brf'+key,label,n,'primary');
  
  const quote=id=>a(guests[id].replyId,'看'+guests[id].name+'原话');
  const replyId=['pxdRub-8','pxdCard-6','crnBoard-7'];
  const seller=t=>kept(t.brf).length===3;
  function wrist(s){
    const cloth=['纸带放在外面，开袋认红太阳。','鱼头向着开口，别从鱼尾巴拆。','拿起没听见响，原来铃铛长在纸上。'];
    return '<aside class="brfKeeps"><b>早市留单　·　三袋都领齐了</b><div class="brfGifts">'+guests.map((p,i)=>{
      const q=s.kept.find(v=>v.who===i);
      return '<div>'+cv('gift'+i,210,100,brief(q))+'<span>'+p.name+' · '+marks[q.mark]+'</span>'+a(replyId[i],'找'+p.name+'回话')+'</div>';
    }).join('')+'</div><small>早半刻　'+cloth[s.kept[0].mark]+'</small></aside>';
  }
  function posts(s){
    const items=s.rows.map((q,i)=>{
      const p=guests[q.who],head=p.name+(q.changed?' · 已改口':'');
      return '<li data-brf-row="'+q.who+'"><b>跟帖 '+(i+1)+'</b>　回复 '+head+'<br>「给你带一只，'+brief(q)+'。」'+
        (!s.closed?act('Edit','改这层',q.who):'')+'</li>';
    });
    return '<section class="brfPosts"><b>本机跟帖　'+items.length+' / 3</b>'+
      (items.length?'<ol>'+items.join('')+'</ol>':'<div>纸还空着，先替一家报上来。</div>')+'</section>';
  }
  function info(s){
    if(!s.closed){
      if(s.rows.length===3)return '三户都跟了。留意折耳朵补的那一层，核好再截单。';
      return '跟着各家填一份，每条纸带只给一家。还差 '+(3-s.rows.length)+' 家。';
    }
    if(s.got===3)return '早半刻　「回来了！楼上的窗帘还在，这回没人把我的饭吊上去。」';
    const q=next(s);
    return s.answer<0?'听'+guests[q.who].name+'问上半句，选一句接话。':'话选好了，再挑一袋递给'+guests[q.who].name+'。';
  }
  const note=s=>'<div class="brfNote" role="status">'+esc(info(s))+'</div>';
  function chooser(s){
    const p=guests[s.who],now=rowFor(s,s.who);
    return '<div class="brfWho">'+guests.map((p,i)=>act('Edit',(rowFor(s,i)?'已跟 · ':'')+p.name,i,s.who===i)).join('')+'</div>'+
      '<div class="brfQuote"><b>引用 '+p.name+'</b>　'+p.wish+' '+quote(s.who)+(s.who===1?'　'+a('brfThread-6','看她后来改哪样'):'')+'</div>'+
      '<div class="brfCounter">'+cv('draft',310,128,'摊上的饭团，'+brief(s))+
        '<div class="brfPick"><div>'+flavors.map((label,k)=>act('Food',label,k,k===s.food)).join('')+'</div>'+
        '<div>'+wraps.map((label,k)=>act('Wrap',label,k,k===s.wrap)).join('')+'</div>'+
        '<div>'+marks.map((label,k)=>'<button type="button" data-act="brfMark" data-val="'+k+'" aria-pressed="'+(k===s.mark)+'" class="tool">'+
          cv('mark'+k,32,32)+'<span>'+label+'</span></button>').join('')+'</div></div></div>'+
      '<div class="brfCall">'+lead('Post',now?'改这层跟帖':'跟这层回帖')+act('Close','截单　'+s.rows.length+' / 3')+'</div>'+
      note(s)+posts(s);
  }
  function counter(s){
    if(s.got===3)return note(s)+wrist(s)+'<div class="brfCall">'+lead('Again','再开一帖，保留上次回话')+a('brfCall','想起第一次约暗号')+'</div>';
    const q=next(s),p=guests[q.who];
    return '<div class="brfQuote"><b>'+p.name+'来取 · '+(s.got+1)+' / 3</b>　「'+p.call+'」</div>'+
      '<div class="brfWho">'+[1,2,0].map(j=>act('Answer',guests[j].reply,j,j===s.answer)).join('')+'</div>'+
      '<div class="brfBags">'+[0,1,2].map(j=>{
        const packet=s.rows.find(r=>r.mark===j),taken=[2,0,1].slice(0,s.got).some(z=>s.rows[z].mark===j);
        return taken?'<div class="brfGone">'+cv('open'+j,130,94,brief(packet))+'<b>'+guests[packet.who].name+'已领</b></div>':
          '<button data-act="brfGive" data-val="'+j+'" type="button" class="tool">'+cv('bag'+j,130,94,'纸袋上画着'+marks[j])+'递'+marks[j]+'</button>';
      }).join('')+'</div>'+note(s)+'<div class="brfCall">'+a('brfAnswers','去晚报对三句')+
      (s.got===0?act('EditOrder','解开纸带，重新跟楼'):'')+'</div>'+posts(s);
  }
  function desk(s){
    const head='<header class="brfHead"><b>粢饭趁热 · 早市小摊</b><span>'+(S.guest?'纸袋留样':s.closed?'截单 · 已取 '+s.got+' 袋':'跟楼中')+'</span></header>';
    return '<section class="brfDesk" aria-label="粢饭摊跟楼取餐">'+head+(S.guest?cv('wake',310,128,'一只有脚的饭团戴着草帽')+
      '<p>游客能看旧帖和摊前留样。跟楼截单留给值班的街坊。</p>':(s.closed?counter(s):chooser(s))+
      (s.kept.length&&s.got!==3?wrist(s):'')+'<small>网页过家家 · 只存在本机，随时能接着玩。</small>')+'</section>';
  }
  const lines=[
    ['红太阳在我窗户上多升了一回。铁夹把它夹住，正好替发烫那台机子放半天假。','小鱼夹在试机纸里，走了一趟出来，尾巴多出一张。现在有两只替我看店。','把这个小铃铛拴在门把上，有人来开门，我得自己在里头应一声叮。'],
    ['太阳贴在镜片上，另一边空着。我姐问怎么一只眼睛起床了，另一只还没睡醒。','鱼在玻璃上游到最窄那一格。师傅问镜腿怎么少了一根，我借给它当船桨了。','铃铛我拿来压住师傅的尺。这回油条头露在外面，我赶在我姐前面一口吃掉了。'],
    ['那颗太阳顶得上一锅蛋黄。我妹妹剪下来给娃娃当荷包蛋，今天碟里不用再搁酱油了。','妹妹给纸鱼添了把刀。原来那张公话卡还留着呢，舍不得碰，今天开张用的是纸砧板。','铃铛拿来叫娃娃吃早饭。我妹妹说芝麻先别上，等人家把碟子洗完了再搁。']
  ];
  function echo(id,s){
    const i=replyId.indexOf(id);
    const q=i>=0?s.kept.find(v=>v.who===i):s.kept[0];
    const text=i>=0?guests[i].name+'　「'+['咸包我拿了，今天粢饭也是咸的。','牌子借过，四根手指刚好。','当年夹子上粘的那颗跟着米下来啦。'][i]+lines[i][q.mark]+'」':
      {'brfMist-3':'竹汽笛　「三条纸带三张脸。今天的楼上真的在楼上，伸个手下来问我还有没有锅巴。」',
       'brfDoor-5':'窗帘钩　「我下去拿自己的锅巴啦。往回走刚好碰上三家领饭的，帮他们把蓝绳收了一收，够扎一双裤腿。」',
       'brfCall-4':'早半刻　「头一条是'+marks[q.mark]+'，给'+guests[q.who].name+'。这次早上没喊错楼。现在五金行里的人还在问我，窗子几条腿？」'}[id];
    return '<aside class="brfEcho">'+cv('gift'+q.who,210,100,brief(q))+'<div><b>'+Q.postDate(s.day)+' · '+marks[q.mark]+'带回来了</b><p>'+esc(text)+'</p>'+
      a('brfThread','回去看三家的纸带')+'</div></aside>';
  }
  function block(r){
    const id=r.id;
    if(id==='brfThread')return desk(read());
    const images={
      brfSign:'两张旧样牌，夹住两颗芝麻。绿色的尺还压在下面。',
      brfSlip:'从左往右，大咸、小咸、大甜。前两袋原先扎在一起，三条都是一样的蓝。',
      brfWake:'小草帽上安了个风车，旁边那张纸签画的是鱼。'
    };
    if(images[id])return '<figure class="brfShot">'+cv(id.slice(3).toLowerCase(),310,128,images[id])+'<figcaption>'+images[id]+'</figcaption></figure>';
    if(S.guest)return '';
    const i=id==='brfThread-6'?1:guests.findIndex(q=>q.replyId===id);
    if(i>=0){
      const s=read();
      if(!s.closed)return '<div class="brfFollow">'+act('Quote',id==='brfThread-6'?'按新口味跟楼':'引用这层跟楼',i)+'</div>';
    }
    if([...replyId,'brfMist-3','brfDoor-5','brfCall-4'].includes(id)){
      const s=read();if(s.kept.length)return echo(id,s);
    }
    return '';
  }

  function select(s,i){
    const old=rowFor(s,i);
    s.who=i;s.food=old?.food??0;s.wrap=old?.wrap??0;
    s.mark=old?.mark??[0,1,2].find(k=>!s.rows.some(q=>q.mark===k))??0;
  }
  function printTip(text){
    const el=paper.querySelector('.brfNote');if(!el)return;
    el.textContent=text;
    const a=el.getBoundingClientRect(),p=paper.getBoundingClientRect();
    if(a.top<p.top||a.bottom>p.bottom)notify(text);
  }
  function draw(s,tip,focus,value='',up=false){
    S.tasks.brf=s;refresh();
    const root=paper.querySelector('.brfDesk');
    if(!root)return;
    const el=root.querySelector('[data-act="brf'+focus+'"][data-val="'+value+'"]');
    if(el)el.focus({preventScroll:true});
    const view=paper.getBoundingClientRect();
    if(up)paper.scrollTop+=root.getBoundingClientRect().top-view.top-7;
    if(el){
      const r=el.getBoundingClientRect();
      if(r.bottom>view.bottom||r.top<view.top)el.scrollIntoView({block:'nearest',inline:'nearest'});
    }
    if(tip)printTip(tip);
  }
  function action(key,value,button){
    if(!key.startsWith('brf'))return false;
    if(S.guest||S.hidden||here().id!=='brfThread'||!paper.querySelector('.brfDesk'))return true;
    const s=read(),n=Number(value),k=key.slice(3);
    const fail=m=>{printTip(m);return true};
    let focus=k,val=value,tip='',up=false;
    if(!s.closed){
      const owner=guests[s.who],old=rowFor(s,s.who);
      if(k==='Edit'||k==='Quote'){
        if(!valid(n))return true;
        select(s,n);
        if(k==='Quote'&&button?.closest('#r-brfThread-6'))s.food=1;
        focus='Edit';up=k==='Quote'||!!button?.closest('.brfPosts');
      }else if(k==='Food'&&valid(n))s.food=n;
      else if(k==='Wrap'&&(n===0||n===1))s.wrap=n;
      else if(k==='Mark'&&valid(n)){
        s.mark=n;
        const other=s.rows.find(q=>q.who!==s.who&&q.mark===n);
        if(other&&old)tip='这条归'+guests[other.who].name+'。点「改这层跟帖」会对调你们两条纸带。';
      }
      else if(k==='Post'){
        const taken=s.rows.find(q=>q.who!==s.who&&q.mark===s.mark);
        if(taken&&!old)return fail(marks[s.mark]+'已给'+guests[taken.who].name+'。换一条没用过的，别把两户又绑在一起。');
        if(taken){taken.mark=old.mark;taken.changed=true}
        const q={who:s.who,food:s.food,wrap:s.wrap,mark:s.mark,changed:!!old};
        if(old)s.rows[s.rows.indexOf(old)]=q;else s.rows.push(q);
        const free=guests.findIndex((_,i)=>!rowFor(s,i));
        tip=(taken?'和'+guests[taken.who].name+'换好纸带了。':'')+owner.name+'这层跟好了，'+brief(q)+'。';
        if(free!==-1){select(s,free);focus='Edit';val=free;tip+='接下来替'+guests[free].name+'报。'}
        else{focus='Close';tip+='三家都到了，可以截单了。'}
      }else if(k==='Close'){
        if(s.rows.length<3)return fail('先别收桌！还少'+guests.filter((_,i)=>!rowFor(s,i)).map(p=>p.name).join('、')+'的跟帖。');
        if(old&&(s.food!==old.food||s.wrap!==old.wrap||s.mark!==old.mark))
          return fail(owner.name+'这份刚改过。点「改这层跟帖」让大家看见，再来截单。');
        const error=s.rows.find(q=>!right(q));
        if(error){
          select(s,error.who);
          const want=guests[s.who];
          tip=want.name+'　「'+(s.who===1&&s.food===0?'我后面改口了，改成咸蛋黄！':want.wish)+'」　把这一层改了再截单。';
          focus='Edit';val=s.who;up=true;
        }else{
          s.closed=true;s.got=0;s.answer=-1;tip='截好啦。'+info(s);focus='Answer';val=1;up=true;
        }
      }else return true;
    }else if(s.got<3){
      const q=next(s),p=guests[q.who];
      if(k==='EditOrder'&&s.got===0){s.closed=false;s.answer=-1;select(s,s.rows[0].who);focus='Edit';val=s.who;up=true}
      else if(k==='Answer'&&valid(n)){s.answer=n;tip='你接了一句「'+guests[n].reply+'」。挑纸带把饭递过去。'}
      else if(k==='Give'&&valid(n)){
        if(s.answer===-1)return fail('先接一句暗号。'+p.name+'问的是「'+p.call+'」');
        if(s.answer!==q.who)return fail('话没接上。'+p.hint+'饭还在车里。');
        if(n!==q.mark)return fail('接上了，袋子却拿错啦。看看跟帖，'+p.name+'要的是'+marks[q.mark]+'。');
        s.got++;s.answer=-1;up=true;
        if(s.got===3){
          s.kept=list(s.rows);s.day=Q.playerDay();focus='Again';tip=info(s);
        }else{focus='Answer';val=1;tip=p.name+'领了'+marks[q.mark]+'。'+info(s)}
      }else return true;
    }else if(k==='Again'){
      s.rows=[];s.closed=false;s.got=0;s.answer=-1;select(s,0);
      focus='Edit';val=0;up=true;tip='另开一轮。上一回领齐的三条纸带留在下面，新的一轮送完再换。';
    }else return true;
    draw(s,tip,focus,val,up);
    return true;
  }
  function picture(c,s){
    const k=c.dataset.brf,g=art(c,c.width,c.height),j=+k.at(-1);
    if(['slip','sign','wake'].includes(k)){still(g,k);return}
    if(k.startsWith('mark')){motif(g,16,16,j);return}
    if(k.startsWith('bag')){bag(g,65,48,j,1.14);return}
    if(k.startsWith('open')){
      const q=s.rows.find(r=>r.mark===j);
      if(q)meal(g,62,49,q.food,q.wrap,.8);return;
    }
    cloth(g);
    if(k==='draft'){
      meal(g,125,65,s.food,s.wrap,1.24);
      bag(g,247,64,s.mark,1.04);
    }else{
      const q=s.kept.find(r=>r.who===j);
      if(q){meal(g,88,50,q.food,q.wrap,.81);motif(g,159,49,q.mark)}
    }
  }
  Q.echoPlace(T,seller,'pxdRub-8','三角凳终于喊清要哪一种');
  Q.echoPlace(E,seller,'pxdCard-6','眼镜铺量了量饭团有多宽');
  Q.echoPlace(N,seller,'crnBoard-7','小厨房也收到了画上的早点');
  Q.echoPlace(A,seller,'brfMist-3','今天锅巴留给了二楼');
  Q.echoPlace(C,seller,'brfDoor-5','楼上的篮子没再多拿一袋');
  Q.echoPlace(B,seller,'brfCall-4','纸带送回五金行');
  Q.modules.push({action,block,hydrate(el){
    const all=el.querySelectorAll('canvas[data-brf]');
    if(!all.length)return;
    const s=read();for(const c of all)picture(c,s);
  }});
})();
