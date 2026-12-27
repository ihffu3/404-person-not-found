// 江面电台 · 回水湾。公开的是等信的老办法，匿名画信从来不进站内索引。
(() => {
  'use strict';
  const A='二号浮标',B='水纹纸',C='贝壳扣',D='电波糖',E='七粒豆',F='小满杯',
    G='毛线背心',H='梨核儿',J='印匣子',K='余一寸',L='梧桐哨',M='小票背面',N='向晚',
    T='三号机',U='海螺耳',V='砚边草',Y='雨檐',Z='小半卷';
  const add=(from,to,title)=>(Q.more[from]??=[]).push([to,title]);
  function post(id,site,name,at,title,body,opts){
    Q.page(id,site,title,name,at,body,opts);
    return (who,time,line,links=[])=>Q.reply(id,who||name,time,line,{links})
  }
  add('dplCover-1','btlSleeve','小账簿不动，再折一道给画信留的套');
  add('dplPouch-4','btlSleeve','那双兔耳朵，还借给回水湾的空信套做过样子');
  add('crnMenu-7','btlSpoon','那把长睫毛的勺子，掉在江边能当桨吗');
  add('radio','btlRiver','回水湾 · 拾一只漂流瓶，交个画信的笔友');

  Q.people[A]={id:'btlFloat',ico:'ship',sig:'漂到第二颗浮子那里，就拐弯啦。',online:'从堤上拐回来，裤脚还没干',
    hobby:'替江面电台画小网页，收集往不同方向吹的风向袋',friends:[D,E,B,C],
    avatars:['2015 石头拴着白浮子','2016 扁瓶里的半轮月','2020 挨在一起的两颗蓝浮标']};
  Q.people[B]={id:'btlPaper',ico:'star',sig:'纸留宽点，干了要缩。',online:'今天的第一张纸揭起来以后',
    hobby:'在纸铺试颜色，爱给空信封画一圈没走完的小路',friends:[A,C,K,V],
    avatars:['2015 半干的水纹纸','2016 墨蓝小浪盖住船尾','2022 鞋带系住的空信套']};
  Q.people[C]={id:'btlButton',ico:'moon',sig:'翻到桌子底下看一眼。',online:'小铺门关了一半，手头还有一句',
    hobby:'接手旧货摊以后单辟了一个抽屉，收留落单的纽扣',friends:[B,A,F,Z],
    avatars:['2015 缺齿的贝壳扣','2020 纸船捡走一根针','2022 蓝绿线缠的别针']};
  Q.doorbell.btlFloat=['我给靠岸这头系了一根线。你拉一下，桌子底下就响，谁来都能听见。','桌子底下挂着什么？',
    '一只喝空了的搪瓷杯。去年有只壁虎住进去了，我把杯子摘了两个月。换上来一把钥匙，才发现我一直找的是它。','btlLamp','那晚打铃的也是这只杯子'];
  Q.doorbell.btlPaper=['刚裁剩一条纸，正好够裹你送来的东西。你看，水纹转了一圈，接上的地方在哪儿？','纸头上那块小白呢？',
    '你真看出来了！原先是个小气泡，我拿它当灯画。每回晾纸，都惦记下一张能冒出来几盏。','btlFloatPic','找找哪一盏是吹出来的'];
  Q.doorbell.btlButton=['谢谢，放进最上面这层吧。有几颗扣子认生，硬塞进去，隔天会给你弹出来。','最认生的长什么样？',
    '透明的。昨天早上扫进簸箕，晚上去掸桌布，又从桌布里飞出来。今天在它脚上捆了一根红线。','btlTray','来看看抽屉里住了谁'];
  Q.echoPlace(A,t=>t.btl?.done,'btlAsk','等一宿的那个人回岸了');
  Q.echoPlace(B,t=>t.btl?.done,'dplCover-1','信套留了一道空边');
  Q.echoPlace(C,t=>t.btl?.done,'crnMenu-7','纸勺边搁了只贝壳扣');

  const homeA=post('btlFloat','home',A,'2015-01-12 20:04','靠水的桌子比里头冷两度',
    '电台借我一张桌子。桌腿垫了张折过的潮汐表，一边薄一边厚。铅笔滚到边沿，我得伸手接。明儿把本子挪到左边，想看它还往哪里滚。',{
      skin:'sea',tags:'电台 二号浮标 靠江的桌子 潮水 铅笔'});
  homeA(D,'2015-01-12 20:15','垫高的那条腿底下有一只杂志角，你把杂志还我，桌子就平了。');
  homeA('','2015-01-12 20:23','拿出来了。您那本只有封面，书芯往哪儿跑了？');
  homeA(E,'2015-01-13 08:26','分了三家。来拿之前说一声，给我点工夫把中间那几张熨平。');
  homeA(B,'2015-04-20 11:51','你那个扁瓶子量好没有？我家晾纸用的夹子，松到头只能咬两层。');
  homeA(C,'2016-04-03 09:10','路过来补个信儿，江上第二颗白的换蓝了。第一颗还在那儿，一动也不动。');
  homeA('','2020-02-20 16:03','在家画桌子。抽屉底下那块毛边怎么画都不对，画着画着，手心倒痒起来了。');
  homeA('','2022-06-30 17:42','还在。新来的把杯子往上面一放，嗬一声，说会自己走路。小伙子手比我快，接住了。');

  const homeB=post('btlPaper','home',B,'2015-02-17 13:16','这种蓝，干透以后才像昨天那条江',
    '给铺子试一盆墨。刚压到纸上是黑的，晾到一半发亮，越过一条晾绳，看见江里打鱼那只小船，像是纸没晾好，从右上角流了下去。',{
      skin:'lotus',tags:'纸铺 水纹纸 墨蓝 试颜色 晾纸'});
  homeB(A,'2015-02-17 13:24','装一张给我。好认么，我站在卖卷饼的地方了。');
  homeB('','2015-02-17 13:27','往右看，挂了四排蓝袜子的就是我这儿。先别走，等我把那只船描下来。');
  homeB(C,'2015-02-17 13:36','看见了。那几双袜子到底是纸还是真的？');
  homeB('','2015-02-17 15:01','从左数到中间那根铁丝是纸，剩下的有人拿着篮子来收了。');
  homeB(K,'2016-05-08 19:57','想练一排横，一提笔，那横顺着你这条水纹起起伏伏。直的那一页给我留着。');
  homeB('','2020-04-11 10:14','直的那页没舍得用。今天翻出来比一比，是河堤那一块儿，直得很，落了一个鞋印。');
  homeB('','2022-05-01 12:03','天气好，晾出来才发现纸头缺一角。哪个手巧的把这块折到背后，成了一只耳朵？');

  const homeC=post('btlButton','home',C,'2015-03-09 09:46','买一件旧外套，拆出第三排扣子',
    '扣眼一排，面上两排，里子翻开，贴着缝又藏了一排。一共十四颗。卖衣服的伯伯说他没见过，拿手摸了半天，讲这是在跟他躲猫猫。',{
      skin:'lemon',tags:'贝壳扣 纽扣 旧货摊 里子 扣子'});
  homeC(B,'2015-03-09 10:20','里头一排是不是缝到毛领上的？我们冬天发的衣服能把一层毛全拆出来。');
  homeC('','2015-03-09 10:52','没毛。一排全在大腿那里，坐下去发出一串响。倒适合穿着起立鼓掌。');
  homeC(A,'2015-03-09 11:23','借给台里用一回。有一段要马蹄声，我拿两个椰子壳拍了半天，听着像关抽屉。');
  homeC('','2016-03-12 15:42','三月又穿上它。那排往下挪了两寸，我大概是瘦了，也可能扣子坐不住。');
  homeC(F,'2020-03-11 20:34','你摊上有硬纸板吗？收音机缺一个后盖，圆孔我自己挖。');
  homeC('','2020-03-11 20:47','有。给你留一块画了三根天线的，摆在后面朝墙，谁也看不见。');
  homeC('','2022-06-07 10:11','听见有人说捡了把勺。上次我捡到的一把是真的，早上拿来喝汤，漏了半碗。');

  const lamp=post('btlLamp','radio',A,'2015-04-27 18:12','回水湾试灯，今晚收一行画',
    '先把江面画出来，等水纹纸把瓶子晾干。今晚谁想跟不认识的人讲一句话，挑一件从座位上看得见的东西，画给我们试试。试灯用的几张，愿意给大家看的我先贴在下面。',{
      board:'江边杂音',tags:'回水湾 试灯 瓶子 匿名 画信 江边小站',
      detail:'我把一只搪瓷杯的把拴在桌边。节目收尾了，楼上拉一把线，杯子一响，我就知道该开灯。杯口太薄，头一次下手轻，外头那声船笛替我打了铃。',
      links:[['btlFloat','老往左边歪的桌子'],['btlPaper','一条水纹试了好多天']]});
  lamp(C,'2015-04-27 18:26','画了个外套袖口。袖口外头那一颗没钉牢，我再给它添两针。');
  lamp(F,'2015-04-27 19:09','我的杯子也借你，底下一圈茶色，放在白纸上转两转就是车轱辘。');
  lamp(Y,'2015-04-27 19:28','我这儿是两只刮雨的，画快一点它们就碰头，慢了只剩玻璃。');
  lamp(D,'2015-04-27 19:48','楼下准备。我一拉绳怎么扯下来一双袜子，还是湿的。');
  lamp('','2015-04-27 19:52','拿上楼还给纸铺！你要找的是绿线头，绿的。');
  lamp(B,'2015-04-27 20:34','袜子拿到了。你们杯子还没响，我从窗边看见水上已经亮了一点。');
  lamp('','2015-04-27 20:46','点错了，把电脑上的月亮当成开灯的钮了。今晚先不收回去，看它能亮多久。');
  lamp(E,'2015-04-27 21:08','快看，有一排小船过去。第三只上的灯给挤扁了，跟你桌上那瓶一个样。');

  const ask=post('btlAsk','forum',C,'2015-05-04 06:47','我等了一晚上，瓶子怎么不回信',
    '昨天关摊的时候接到一幅鞋带，底下有一行小字，问我左脚先还是右脚先。我把脚伸到桌子底下试了两次，老老实实回了。开着那页直到天亮，水还在走，字没多一个。我这个答案太没意思了吧。',{
      board:'本地茶馆',tags:'等信 没有回信 瓶子 回水湾 匿名 画信 漂流瓶 笔友',
      links:[['btlLamp','原来在哪儿开的灯'],['btlButton','坐下来就响的衣服']]});
  ask(B,'2015-05-04 06:53','难怪早上过去你桌上摆着鞋，给我吓一跳。还以为价签让我一脚踢掉了。');
  ask('','2015-05-04 07:00','牌子压在鞋底下。我还趁等的时候给两只鞋带都洗了。');
  ask(T,'2015-05-04 07:17','把小窗缩到最底下再拉起来试过没？我上次等图，缩了一下满了半张。');
  ask('','2015-05-04 07:23','试过了。最大的发现是底下还压了一页，问我上次那件外套卖不卖。');
  ask(A,'2015-05-04 08:12','你还在那一面水上？去隔壁看看再回来。那瓶口得出了这道弯才能转向。');
  ask('','2015-05-04 08:18','好了！就去问了一句外套给谁穿。回来两双鞋并排搁在马路牙子上，左边那双带子是红的。');
  ask(D,'2015-05-04 10:52','这事咱们开头讲一下吧。好几个人来问我，是不是夜里谁把水闸关了。');
  ask('','2016-06-18 09:22','一年多了，那位后来一直画鞋。我出摊的时候也比以前多揣了根红的。');
  ask('','2020-07-19 20:13','后来有人把我编成守了一礼拜。真就一晚上，第二天开摊我还睡过了头。');

  const crease=post('btlCrease','forum',B,'2015-05-16 12:20','要塞进扁瓶的纸，谁肯让它短半寸',
    '专栏里那条岸越画越细，能藏纸的地方不到巴掌。我想把画折一下，怕有人正好在当中画了自己喜欢的东西。摊开一看，脸上多一道，怪不好意思的。',{
      board:'街坊手艺',tags:'折纸 扁瓶 画信 尺寸 纸套 回水湾',
      links:[['btlAsk-6','两双鞋刚好隔着一条缝']]});
  crease(K,'2015-05-16 12:48','把尺还我，先给你量。我上回借出去是半尺，回来只剩四寸半。');
  crease('','2015-05-16 12:59','你那把是卷尺，往左边白铁皮里摸一摸，剩下的缩回去了。');
  crease(C,'2015-05-16 14:16','先把手指头往图上搁。挡住哪儿就舍不得挪开的那块，让它朝外。');
  crease(V,'2015-05-16 15:04','折两边吧。纸往后翻，右边勾左边，拿一截短线从中间穿过去。');
  crease(A,'2015-05-16 16:22','电脑上不用真折，先画小的，手点一下，叫它自己把那半寸长回来。');
  crease('','2015-05-16 16:57','成了。你来点一下，我的手往上一搁，像把那双鞋踩扁了。');
  crease(J,'2015-05-17 09:43','剩下的窄条给我，夹书里当页码。要是有人写过字就别带，拿清清爽爽的。');
  const sheet=post('btlFloatPic','pic',B,'2016-04-09 16:34','这张试色纸上，留了一盏没上墨的灯',
    '江水分三道画，先来最淡的一层。小气泡破了，露出来一颗白点。抬头看见江上的浮子，我把白点留下，底下补一丢丢红，拿铅笔尖敲了一下就够了。',{
      board:'水粉试样',tags:'蓝浮标 试色纸 油墨 小气泡 回水湾 灯',
      detail:'没有拿谁的信来印。这张最早是铺里试色的次品，架子顶上晾了十七天，我嫌它太白。如今照着这个口子给江边的小站安了一盏灯，最喜欢这一块了。',
      links:[['btlPaper','晾成袜子的那批纸'],['btlFloat','浮子先换了个颜色']]});
  sheet(A,'2016-04-09 16:50','最大的那颗？我看着像江面上又升起来一道月亮。');
  sheet('','2016-04-09 17:08','最大的那个拿碗扣着画的。你顺着小旗子那根线往下看，拐弯的地方。');
  sheet(C,'2016-04-09 19:15','上面怎么还有两条淡的褶子？');
  sheet('','2016-04-09 19:24','架子上夹过两只晾衣夹。揪下来一搓，有一半的蓝留在夹子屁股上。');
  sheet(E,'2016-04-10 08:32','给我切一小截带褶子的看看？昨晚上一直说要涨水，你们连纸都起浪了。');
  sheet(B,'2016-04-10 10:19','原纸不剪。等我把晾衣夹打开，找一只还没干透的给你再印两个印。');
  sheet(F,'2016-04-10 20:55','你窗底下有一排蓝点儿，我还当有人提着一袋葡萄过去，一路掉。');

  const shore=post('btlShore','radio',D,'2016-06-17 21:04','夜话答客，瓶子还在转的时候该做什么',
    '今天热线倒过来，第一通就问能不能先走。能！昨天在摊上陪我挑袜子的那位，劳你重说一下怎么等到第二封的吧。我坐在桌前不好比划，你说得明白。',{
      board:'夜话慢递',tags:'等瓶子 回水湾 信件 第二封 收不到 瓶子不回信',
      links:[['btlAsk-5','那一道弯，先得走出去'],['btlFloatPic','小灯亮在哪一头']]});
  shore(C,'2016-06-17 21:09','我走了。');
  shore('','2016-06-17 21:10','……你真的走啦？');
  shore(C,'2016-06-17 21:11','又回来了。刚去人家屋里看那只夹子。这样就行，出门几步的工夫，回来再看水。');
  shore(A,'2016-06-17 21:17','我试过一气按八次刷新，瓶子和我都有点晕。后来把旁边那盏灯标了个逛字。');
  shore(T,'2016-06-17 21:53','难怪有人来我屋里站一站又走，我以为又是那张图装不出，刚想重传。');
  shore(B,'2016-06-18 08:28','再站一会儿也有意思。昨晚逛到天亮，想起来得回信，进门先跟那边的朋友说了句晚安。');
  shore(D,'2016-06-18 09:45','我得替卖袜子的更正，昨天挑的是袖套。好像长得差不多，就留心看它两头是不是通的。');
  shore(E,'2020-06-04 19:07','台里又借走那只杯子了。我把这段抄出来压在底下，画了两只脚印。');

  const tray=post('btlTray','pic',C,'2016-10-02 09:43','旧摊最顶上那格，装的都只剩一个',
    '拆掉的风衣扣，一只裂了口的贝壳，一截睡在瓶子里的短铅笔。爷爷把它们装在抽屉的最上一层，叫它们散客。我把纸隔板换了个方向，总算能看见每一格。',{
      board:'柜子里',tags:'散客 贝壳扣 纽扣 抽屉 短铅笔 旧摊',
      links:[['btlButton','第三排扣子那件大衣']]});
  tray(Z,'2016-10-02 10:14','中间最白的是不是能扣在镜头盖上？我的盖子上次滚到排水沟了。');
  tray('','2016-10-02 10:24','看着像盖子啊，实物只有小指甲盖大，两个孔，缺一个角。凑近了有一股海腥气。');
  tray(B,'2016-10-02 12:15','铅笔送我削一削？上次被人削了一半，露出来的那根尖尖的老往一边歪。');
  tray('','2016-10-02 12:49','先别削，爷爷用它记数，在纸上一躺画一条粗线，给姑娘小伙挑扣子的时候他就来这么一下。');
  tray(A,'2016-10-03 18:42','这小东西要是装上电脑，拿手机看会不会连那两个孔都找不见？');
  tray('','2020-06-04 12:36','后来试过。两孔只剩一孔，我索性画大了点，反而像个潜水的戴了副大眼镜。');
  tray(M,'2022-06-07 09:14','想请你给我认一件捡到的。楼梯口，弯的，背后有根长睫毛。我看它快眨眼了。',[['crnMenu-7','刚才捡的那把勺']] );

  const notice=post('btlNotice','press',N,'2020-07-11 08:40','江面电台重开小湾，等信那位没有等七天',
    '小站换了一层新的水色。旧听众听见消息，拎着一双洗过的鞋来找我们。前两天预告里写的“一等就是七天”，今天改一下，摊主守了一夜，天亮开摊以前已经收到了。',{
      board:'城里人',tags:'预告更正 等信 一星期 回水湾 电台 漂流瓶 瓶子',
      detail:'写预告时我看着桌上的旧台历。鞋子底下有七道铅笔印，我顺手数了，摊主一听就笑，说是他爷爷拿短铅笔记的，当天摊上有人来挑过七回，和等信毫无关系。头一晚的来往，给我们看的只有两双鞋带。那双旧鞋今天穿不下了。',
      links:[['btlAsk-6','摊主第二天早上讲的'],['btlTray-4','纸上粗粗的一道']]});
  notice(C,'2020-07-11 09:01','预告还说我穿着来。我是拎着来的！脚后跟已经进去不了。');
  notice('','2020-07-11 09:04','好在见面以后我把穿字挪走了。你说爷爷记数用的纸都在，还有我买手套那回吗？');
  notice(C,'2020-07-11 09:40','在。他在旁边写了个红。红手套还是红的钱包，麻烦您对一对。');
  notice(B,'2020-07-11 11:15','我认识他画的这个字，最后一笔拖出去半尺，是说线不够了，要进红的。');
  notice(A,'2020-07-11 12:24','先说一件，旧的那些信我手里没有。这次瓶子里装的是这次的。');
  notice(G,'2020-07-12 07:24','它要往哪边走？我坐窗边给外孙女比划半天，手伸到被子外面拿不回来。');
  notice('','2020-07-12 08:01','屏幕朝自己，左边进来，绕一绕出去。回来不必按原方向，试过了，从别家门口也能进。');
  notice(E,'2020-07-19 19:05','灯开了，桌边围了一圈人。摊主在喝冷茶，说这回少不得多逛两家。');

  const quiet=post('btlQuiet','radio',E,'2020-07-17 19:52','不开话筒的来信，在这儿问一句',
    '前面一位听众停了好久，想问打开的东西能不能不念。我们把话筒推开，这边写。小湾里两边说的话，都不拿进节目。想让街坊看你摆的桌子，得自己另开一帖。',{
      board:'值班桌',tags:'画信 公开 不公开 匿名 交朋友 话筒 笔友',
      links:[['btlLamp','那回肯把桌面给人看的几位'],['btlNotice','这回瓶子里是新画的']]});
  quiet(C,'2020-07-17 20:03','我桌子可以看，桌底下先别看，一排鞋。');
  quiet(U,'2020-07-17 20:09','要是两个人正好画了一样的东西呢，认错了照样接着讲吗？');
  quiet('','2020-07-17 20:14','瓶颈上有一样小东西，冲它去。先前有两个画同一锅烧饼的，拣起来一看，一个拴白线，一个打黑结。');
  quiet(A,'2020-07-17 20:22','还碰见过画两扇一样的门。谁也别去敲，我上回去找一扇蓝门，走了一条街都是蓝的。');
  quiet(H,'2020-07-17 20:41','可以只说半句吗？今天的话说到一半就忘了，半小时以后躲在被窝里突然想起来了。');
  quiet('','2020-07-17 20:52','可以。合上先搁一边。桌上有位朋友每次都从嗯开始，后头几天才攒出个像样的嘛。');
  quiet(B,'2020-07-18 09:15','谁来领个空纸套？铺里裁了好多，退到水边那屋里，最下边一层。');
  quiet(D,'2020-07-18 12:36','我挑最短的那个。先前话筒收走的时候，忘了它的套子在哪儿了。');

  const river=post('btlRiver','radio',A,'2020-07-19 18:00','回水湾漂流瓶 · 捞一封匿名笔友的画信',
    '风车、青柚和弯月，三只瓶子都靠岸了。挑一只看看。想回话，选一句，封好再送出去。离开这页去逛逛，回头再看。纸是那头的朋友亲手画的，名字谁也没问。',{
      board:'江边小站',tags:'漂流瓶 捞漂流瓶 漂流瓶交友 匿名交友 匿名笔友 笔友 匿名聊天 捡瓶子 捞瓶子 拾瓶 瓶中信 画信 回信 交笔友 交朋友 写信 扔瓶子 回水湾 江面电台 交友 漂留瓶 飘流瓶 漂流平 漂流萍 漂流瓶子 漂流苹 匿名漂流瓶 纸条 秘密',
      detail:'同一面水刷再多遍，瓶子都还在那儿。出门到小屋坐一会儿，或去楼上翻翻别的帖子，回身再拿。第一张画一个人看，后头慢慢才有两个人的份。觉得哪句不合适，趁还没拐弯可以把塞子拔回来。',
      links:[['btlAsk','那年有人等了一宿'],['btlQuiet','来信会念出来吗'],['btlFloatPic','岸边那盏灯怎么画的']]});
  river(B,'2020-07-19 18:12','原纸在铺里量过，摆桌上有手掌大。实在看不清就把画摊开，能长一截。');
  river(C,'2020-07-19 18:21','我挑到了喜欢的。没跟你说是哪一个，猜也不告诉你。');
  river(F,'2020-07-19 18:47','可不可以全都捡起来？一手拿一只，胳膊底下夹一只。');
  river('','2020-07-19 18:49','行。上头的记号跟着瓶走，别用胳膊把它挡住。');
  river(T,'2020-07-19 19:39','鼠标上那颗球又毛了，拣不动。还好制表键能一个一个轮到。');
  river(Y,'2020-07-19 20:08','车停好进来试的。写一半去了一趟屋里，回来我挑的那行还等着，倒没急着替我送走。');
  river(A,'2020-07-20 07:53','先别往真水里扔！楼下有个小的打算把牛奶拿去喂鱼，好腾个瓶子出来。');
  river(C,'2020-07-20 08:05','已经拦住了。瓶子给我了，我今天负责把奶喝完。');
  river(E,'2022-06-29 19:11','有人拿了一摞纸套来。每封有自己的窝了，纸扣子朝外，大老远瞧见还挺气派。',[['btlSleeve','空的那一只']] );

  const spoon=post('btlSpoon','forum',C,'2022-06-07 13:06','拿小勺子当桨，船往哪边转',
    '原主找到了，楼梯口捡的纸勺给纸娃娃照镜子。拿着玩一会儿之前，照样描了一把。勺背那根长睫毛一低头正好挠着手心，贴到纸船上，船往一边歪。',{
      board:'街坊手艺',tags:'纸勺 睫毛 小镜子 船桨 折船 匿名 画信 纸娃娃',
      links:[['crnMenu-7','捡到时说长睫毛'],['crnMenu-8','主人已经领回去'],['btlTray','桌子里还比它小的那些']]});
  spoon(L,'2022-06-07 13:24','给我一张描的行吗？这次想照到两只眼睛，得一手拿一个。');
  spoon('','2022-06-07 13:35','画好一对了，手柄一长一短，你比划一下。');
  spoon(M,'2022-06-07 14:20','原来你低头看那半天是在研究桨。以为饭店的汤里又有东西。');
  spoon(A,'2022-06-07 18:55','纸船向掌心转，你站到另外一边去试试？身子先别动，转那张纸。');
  spoon(B,'2022-06-07 19:23','借你的勺头给我压张纸。吊在纸套外面，能当一颗活动的扣。');
  spoon('','2022-06-07 20:02','用贝壳吧。贝壳上天然两个眼，拿一条线打个结就拴住了。');
  spoon(L,'2022-06-08 12:39','拿到了。纸娃娃一手一把，长的那把顶到头发，把卷儿给撑开一个。');
  spoon(C,'2022-06-24 18:52','扣子送去电台了。没动你的桨，这条船自个儿趴在桌角睡着呢。',[['btlRiver','那一面水上有三个等信的']] );

  const sleeve=post('btlSleeve','room',B,'2022-06-24 16:18','账簿有个旧信封，画信也想要个空套',
    '毛线背心的账簿两边卷，我们没拆人家的封口。旁边拿余纸另外折了一份，送到江面电台。短边先叠进去，两只小耳朵露在外头，长边拿一颗扣子挽起来。',{
      board:'街坊抄本',tags:'旧信封 账簿 兔耳朵 纸套 漂流瓶 画信 笔友 贝壳扣',
      links:[['dplCover-1','那本账是谁在接着写'],['dplPouch-4','原来想给封口系耳朵'],['btlCrease','最早留的那半寸'],['btlSpoon-6','纸扣改成贝壳扣']]});
  sleeve(G,'2022-06-24 16:41','你拿的那张也卷。压在床板下头，过个晌午再拿，要我给你寻一摞旧字帖么？');
  sleeve('','2022-06-24 16:58','别忙。有一边想让它卷起来，那头留给人拇指伸进去，往外一推就开。');
  sleeve(H,'2022-06-24 17:01','我家那个还在。刚才一开，外婆藏的糖也跟着出来了，滚得比拇指快。');
  sleeve(C,'2022-06-24 18:40','贝壳扣寄上来两颗。粘左边那个，右边那个我装在兜里有些天了，怕跟你的纸串色。');
  sleeve(A,'2022-06-24 19:27','已经挂在回水湾了。开口朝左，想看正面先把结往右拨一下。',[['btlRiver','拣一只带记号的瓶子']] );
  sleeve(J,'2022-06-25 09:15','柜子里能不能留一只空套给人照着学？我只摆外头那一层，里面装什么谁也看不到。');
  sleeve('','2022-06-25 09:39','行。红线长到最下面那根就是，试完挂回原处。扣子不算咱们的，借来戴两天。');
  sleeve(V,'2022-06-26 11:02','给我也留一条余纸，铺子里还有么？我练了三天那个折痕，今天卷得都能站起来了。');

  for(const [from,to,caption] of [
    ['btlFloat','btlLamp','借我一张桌子给小湾开灯'],['btlPaper','btlFloatPic','后来把这些白点都留住了'],
    ['btlButton','btlAsk','摆一摊鞋等消息'],['btlLamp','btlRiver','灯还亮着，进来拾一封'],
    ['btlAsk','btlRiver','换我来等一封画信'],['btlCrease','btlRiver','看纸怎么长回来'],
    ['btlFloatPic','btlRiver','回水湾灯下找瓶子'],['btlShore','btlRiver','过完弯，回去见一面'],
    ['btlTray','btlRiver','扣子给谁了，绕去回水湾'],['btlNotice','btlRiver','新画的三只，都在江边'],
    ['btlQuiet','btlRiver','回画信的小桌子']
  ])add(from,to,caption);
  // 画里只有瓶颈上的记号。三位写信人都不与站内账号关联。
  const pals=[
    {name:'风车',place:'晒衣坝',walk:['btlFloatPic','去看纸上那盏灯'],tag:'胭脂红',
      sheets:[
        ['风把床单吹得鼓鼓的。等最后一件白衬衣收进去了，底下那块空地就轮到我用。地上有条歪歪扭扭的白线，你替我挑个起点好不好？',
          '晒衣绳下，一条白线绕着空地转弯，墙边停着红车。',['给衬衣钉个一号','弯里搁只橘子','听铃响就出发']],
        ['这车子借来三天了，车座放到最低，脚才刚够着地。你看我画的那只手，托住后座一下又松开了。我还不敢回头，怕把车把带歪。你给我画个看得见的东西吧。',
          '晾绳旁停了一辆红色单车，后座下有一只小手。',['地上画一条鱼','给车把系朵花','让红围巾领路']],
        ['说出来你别笑，扶车的是我儿子。我总跟他说学不会就再来一回，昨天他把这句话还给我了。今天骑到了晒衣坝门口，白衬衣已经挂了回去。我还想绕一圈。',
          '戴着头盔的大人骑过门口，小孩在后面挥手，车头别着红风车。',['替你多晒一会儿衬衣','下一圈我也来','车铃借我按两下']]
      ],
      replies:[
        ['好，衬衣上钉了个大大的一。头一回有人给我排到头一号。','橘子放在弯里，我兜了两圈还没压着它。','我真摇了两下铃，楼上探出三颗脑袋。'],
        ['那条鱼陪我游了一整段路。','花梗在把手上绕得牢牢的，我低头就看见。','红围巾扬起来的时候，我发现自己一直在笑。']
      ],
      last:['衬衣就留给你，我会自己拐弯了。','我在门口留一段空路，一人骑一边。','叮铃，叮铃。听见没有？今天两只脚都没落地。']},
    {name:'青柚',place:'菜场末排',walk:['btlTray','去看旧货摊的抽屉'],tag:'豆绿色',
      sheets:[
        ['我这排今儿收得早。剩一只柚子躺在摊子上，拿菜叶给它铺张床，倒像一座小岛。岛上还空着一大片地方。你要是坐船来，想看见什么？',
          '收市后的一盏灯，竹篮里的柚子下垫着菜叶，旁边有一只空秤盘。',['一根葱做的塔','番茄晒太阳','豆角搭个桥']],
        ['岛边上照旧有家菜摊，菜摊里又坐着一只小柚子。我把秤砣推到一边，拿粉笔画路。画到第三排的时候，手停住了。那排摊子下礼拜就要拆。你肯帮我记一样吗？',
          '铺满粉笔路的黑价牌，围着一座柚子岛，底下搁着一把红柄小秤。',['记下红柄的小秤','记一串打结的蒜','记住你的蓝凳子']],
        ['我爸最后一天在这儿卖菜，收摊还在说总算能睡到自然醒。他嘴上厉害，绕到第三排站了好久。我偷偷把这张发给他了。他圈住一块说，你小时候就睡在这儿，脑袋挨着葱。',
          '菜市外面卷帘门拉下，粉笔画的一张小床铺在柚子旁边，空中挂着收摊的纸灯。',['把岛留给早起的人','替小床加个枕头','托你给摊主问声好']]
      ],
      replies:[
        ['我把葱尖削得细细的，船过来先看见这座塔。','番茄晒得发烫，背面还有一个没晒红的小月牙。','桥长得快，今天到对岸了，明天兴许能勾住你的袖子。'],
        ['把红秤描了三遍，最后一遍手没抖。','蒜辫子打好结，挂回那根老钉子。','蓝凳子还在，下头一道划痕，我划的。']
      ],
      last:['明天起早，拿一只纸船去接你。','一根葱压住枕头角，睡着了都不会滑下去。','他刚回一句，说下回船靠岸，头一把青菜留给你。']},
    {name:'弯月',place:'顶楼小棚',walk:['btlShore','去电台看看夜话'],tag:'蜜黄色',
      sheets:[
        ['还没下雨，棚顶上搬了三个罐子。宽的那只装过年糕，细的那只装过茶，还有一只原来装什么我也不知道。你先挑一个，等水下来，我替你听。黑板上能画出响的样子。',
          '夜里棚檐下摆了三只不同的罐子，最左边一只宽，最右边一只细。',['宽口的年糕罐','中间那只没名的','最细那只茶罐']],
        ['隔着顶棚听，像前面一排人各拿一支笔敲桌子。有一个敲得特别重，我伸手去按，手在半道上停了。你给这一下取个名字吧。先有了名字，我能好过点。',
          '雨珠落在罐盖上，窗框后有一块用粉笔写满高低线条的小黑板。',['楼上挪凳子','天上的人翻书','圆滚滚的猫跳下来']],
        ['我从小怕打雷，到现在还怕。遇上这样一晚，就给头顶上听到的每个响动配一张小画。有人把画接过去，我就没工夫数下一声了。今夜这张给你，月亮好像也有点困。',
          '窗外的雨已经停了。小罐子映着半轮月，檐下挂着一张画。',['我收好这一夜','我给月亮掖被角','下场雨换我来画']]
      ],
      replies:[
        ['咚。年糕罐把声音留在肚子里，过了一会儿又咚。','这只没名字的急得很，哒哒哒哒，一口气描了四笔。','茶罐响了一下，很高，像小勺轻轻磕到杯沿。'],
        ['挪完凳子该坐下了，今晚上终于肯歇一歇。','翻了好厚一本书，最末一页刚过去。','你那只猫落地一滚，居然在我梦里打了一宿呼噜。']
      ],
      last:['我把那只罐子倒扣着，替你收住一截月亮。','它也给你留了半边被子，往这儿靠靠。','那我坐窗边等，先把三只罐子的灰都掸干净。']}
  ];
  const W=288,Ht=162;
  const ink='#312745',wine='#893952',red='#d95257',rose='#f9a08b',salmon='#f47751',
    tan='#c1774a',brown='#744039',earth='#8d5742',gold='#f8af4b',sun='#ffdd78',
    butter='#ffeab1',cream='#fff3cc',milk='#fffaf1',paperBlue='#c1e4d5',navy='#2d3564',
    teal='#216865',sea='#429f95',light='#80ceae',lime='#b2d267',leaf='#599049',
    deep='#1d465e',blue='#3876a2',sky='#73b5d4',ice='#bce6f1',lilac='#a396c8',plum='#66446d';
  const dark=[wine,teal,brown],mid=[red,leaf,gold],pale=[rose,lime,sun];
  const round=Math.round,clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
  function trace(g,p,c=ink,k=1){
    for(let i=2;i<p.length;i+=2)g.line(p[i-2],p[i-1],p[i],p[i+1],c,k)
  }
  function patch(g,p,c,b=ink){
    g.poly(c,p);trace(g,[...p,p[0],p[1]],b)
  }
  function frame(g,x,y,w,h,c,b=ink){
    g.box(x,y,w,h,b);g.box(x+1,y+1,w-2,h-2,c)
  }
  function dab(g,x,y,r,s,c,b=ink){
    g.dot(x,y,r,s,b);g.dot(x,y,Math.max(1,r-1),Math.max(1,s-1),c)
  }
  function bow(g,x,y,u,v,h,c,k=1){
    let a=x,b=y;
    for(let j=1;j<=24;j++){
      const t=j/24,X=round(x+(u-x)*t),Y=round(y+(v-y)*t+4*t*(1-t)*h);
      g.line(a,b,X,Y,c,k);a=X;b=Y
    }
  }
  function at(g,x,y,z,fn,angle=0){
    g.ctx.save();g.ctx.translate(round(x),round(y));g.ctx.scale(z,z);
    if(angle)g.ctx.rotate(angle);
    fn();g.ctx.restore()
  }
  function moon(g,x,y,r,bg){
    g.dot(x,y,r,r,butter);g.dot(x+round(.38*r),y-round(.23*r),r-1,r-1,bg);
    g.star(x+round(.7*r),y+1,milk,2)
  }
  function fruit(g,x,y,r=9){
    dab(g,x,y,r,r-1,lime,teal);
    g.dot(x+1,y,Math.max(1,r-3),Math.max(1,r-3),sun);
    g.box(x-1,y-r-3,2,6,earth);g.dot(x+3,y-r,4,2,leaf);
    g.box(x-round(r/2),y-3,3,2,milk);g.box(x+1,y+2,2,1,gold)
  }
  function fan(g,x,y){
    at(g,x,y,1,()=>{
      for(let i=0;i<4;i++){
        patch(g,[0,0,-8,-5,-8,-9,0,-9],i%2?rose:red,wine);
        patch(g,[0,0,-8,-5,-4,-5],i%2?milk:sun,wine);g.ctx.rotate(Math.PI/2)
      }
      dab(g,0,0,3,3,sun,brown)
    })
  }
  function button(g,x,y,r,c=cream){
    dab(g,x,y,r,r,c,earth);g.dot(x,y,r-2,r-2,tan);g.dot(x,y,r-3,r-3,c);
    g.box(x-3,y-1,2,3,brown);g.box(x+1,y-1,2,3,brown);g.box(x-3,y-r+1,5,1,milk)
  }
  function boat(g,x,y,c=rose){
    patch(g,[x-14,y-4,x-7,y+4,x+7,y+4,x+14,y-4],c,wine);
    patch(g,[x-9,y,x,y-11,x+9,y],cream,wine);g.line(x,y-10,x,y,wine)
  }
  function pin(g,x,y){
    dab(g,x,y,5,5,sky,deep);g.box(x-2,y-3,4,2,ice);
    g.line(x,y+5,x,y+13,wine);g.box(x-2,y+11,5,2,red)
  }
  Q.portrait('石头拴着白浮子',g=>{
    bow(g,10,11,22,22,6,earth,2);dab(g,10,10,7,7,milk,navy);
    g.box(5,10,11,4,sky);dab(g,23,23,6,4,plum);g.box(19,21,5,1,lilac)
  });
  Q.portrait('扁瓶里的半轮月',g=>{
    frame(g,12,2,9,6,tan);frame(g,10,6,13,4,light);
    patch(g,[12,10,20,10,28,15,28,26,24,29,7,29,4,26,4,15],navy);
    moon(g,15,19,7,navy);g.line(6,16,11,12,ice);g.line(21,27,26,25,light)
  });
  Q.portrait('挨在一起的两颗蓝浮标',g=>{
    for(let j=0;j<3;j++)bow(g,0,14+j*6,31,14+j*6,2,teal,2);
    pin(g,10,13);pin(g,21,9);g.star(25,22,milk,3)
  });
  Q.portrait('半干的水纹纸',g=>{
    frame(g,4,6,24,21,cream);g.box(6,12,20,13,sky);
    for(let j=0;j<3;j++)bow(g,7,13+4*j,25,13+4*j,2,blue);
    g.box(8,3,3,7,tan);g.box(21,2,3,7,brown);g.dot(21,16,2,2,milk)
  });
  Q.portrait('墨蓝小浪盖住船尾',g=>{
    boat(g,16,18);for(let j=0;j<3;j++)bow(g,0,17+j*4,31,20+j*3,3,j%2?sky:navy,3);
    g.star(24,7,cream,3)
  });
  Q.portrait('鞋带系住的空信套',g=>{
    frame(g,3,9,26,20,cream);trace(g,[4,11,15,22,27,11],earth);
    dab(g,10,8,4,6,rose,wine);dab(g,20,8,4,6,rose,wine);
    g.line(15,12,15,23,wine,2);button(g,15,20,5)
  });
  Q.portrait('缺齿的贝壳扣',g=>{
    button(g,15,16,12,milk);patch(g,[23,9,27,12,20,13],earth);g.star(9,11,butter,3)
  });
  Q.portrait('纸船捡走一根针',g=>{
    boat(g,16,23,light);g.line(9,21,24,5,ink,2);g.line(10,21,25,5,milk);
    bow(g,24,6,4,5,6,red,2);g.star(24,5,sun,3)
  });
  Q.portrait('蓝绿线缠的别针',g=>{
    dab(g,8,24,5,5,cream);trace(g,[4,23,21,4,27,7,10,28],ink,2);
    frame(g,20,3,9,7,gold);for(let j=0;j<5;j++)g.line(10+2*j,15-2*j,17+2*j,20-2*j,j%2?blue:teal,2)
  });
  // 岸边只有瓶子和记号，不拿私人画信当缩略图。
  const berths=[[57,107],[144,121],[228,99]];
  function mark(g,i,x,y){
    if(i===0)fan(g,x,y);
    if(i===1)fruit(g,x,y);
    if(i===2){dab(g,x,y,11,11,navy,brown);moon(g,x-1,y,7,navy)}
  }
  function bottle(g,i,x,y,angle){
    at(g,x,y,1,()=>{
      const tint=[ice,paperBlue,butter][i],edge=[blue,teal,tan][i];
      frame(g,-6,-37,13,13,tan,brown);g.box(-3,-35,3,7,gold);
      patch(g,[-6,-26,6,-26,6,-19,17,-11,17,10,13,15,-13,15,-17,10,-17,-11,-6,-19],edge,navy);
      patch(g,[-5,-25,5,-25,5,-17,15,-10,15,8,11,13,-11,13,-15,9,-15,-10,-5,-17],tint,edge);
      frame(g,-9,-30,19,6,tint,navy);g.box(-6,-29,9,1,milk);
      g.line(-13,-8,-6,-14,milk,2);g.box(-14,-6,2,9,milk);g.box(8,10,4,1,milk);
      at(g,0,2,1,()=>{
        frame(g,-11,-6,23,13,cream,earth);g.box(-10,-5,21,3,milk);g.box(-1,-5,3,11,mid[i]);
        g.box(-8,3,5,1,tan);g.box(5,3,4,1,tan)
      },-.24);
      g.box(-8,-23,17,3,dark[i]);g.box(-6,-23,12,1,pale[i]);
      bow(g,4,-23,15,-13,-4,dark[i],2);mark(g,i,15,-11)
    },angle)
  }
  let skyPlate;
  function landscape(){
    if(skyPlate)return skyPlate;
    const g=art(null,W,Ht),{box,line,dot,grad,star,glow}=g;
    grad(0,92,navy,'#8765a1','#df8198','#ffc177');
    for(let i=0;i<61;i++)box((i*67+6)%284,4+(i*17)%46,i%7===0?2:1,1,i%3?ice:butter);
    for(const x of [21,78,177,252])star(x,x%17+6,cream,x===78?3:2);
    dot(211,29,14,14,butter);dot(218,24,13,13,'#986aa0');glow(211,31,39,'#fee89044');
    for(let x=0;x<288;x+=12){
      const y=43+x*11%19;
      box(x,y,12,32,plum);box(x+2,y-4,7,4,plum);box(x+4,y-8,1,5,plum);
      for(let n=0;n<6;n++)box(x+1+4*(n%3),y+2+4*Math.floor(n/3),2,2,(x+n)%7<3?sun:'#ae7c95')
    }
    for(let i=0;i<16;i++){
      const x=i*20-8,y=55+(i*11)%9;
      box(x,y,19,15,navy);box(x+1,y+1,18,2,blue);
      for(let j=0;j<3;j++)box(x+2+5*j,y+5,3,4,j%2?gold:cream)
    }
    for(const x of [41,145,248]){
      line(x,29,x,70,navy,3);line(x-5,48,x+8,48,navy,2);
      if(x<248)for(let j=0;j<2;j++)bow(g,x,29+4*j,x+104,29+4*j,17,navy);
      dot(x+1,28,2,2,sun);glow(x+1,28,8,'#ffbf7266')
    }
    box(0,67,W,6,ink);box(0,71,W,2,red);
    grad(73,89,'#e19a9b','#825794','#424887','#233562');
    for(let j=0;j<105;j++){
      const x=(j*37)%W,y=76+(j*23)%83;
      box(x,y,2+j%12,1,j%2?'#f7bfc662':'#91dfff61')
    }
    for(const x of [22,87,177,213,268]){
      for(let j=0;j<16;j++)box(x+(j*23%9)-8,74+j*3,7+j%7,1,j%3?x===213?butter:rose:'#ffe6a944')
    }
    for(const x of [0,273]){
      box(x,52,15,112,ink);box(x+1,53,12,109,brown);box(x+4,54,2,97,tan);
      frame(g,x,34,15,24,navy);frame(g,x+2,36,11,16,sun);
      box(x+5,37,4,14,cream);glow(x+6,44,23,'#ffc45566')
    }
    bow(g,0,119,47,160,13,ink,3);bow(g,240,160,286,118,18,ink,3);
    skyPlate=g.c;return skyPlate
  }
  function water(g,t,s){
    const {ctx,box,star,dot}=g;
    ctx.drawImage(landscape(),0,0);
    for(let i=0;i<3;i++){
      const [x,v]=berths[i],phase=t*.00165+i*1.84;
      const y=v+round(2.4*Math.sin(phase));
      dot(x,v+16,23,3,navy);dot(x-3,v+16,19,2,sky);
      bottle(g,i,x,y,(i===1?-.16:.25)+Math.sin(phase)*.045);
      for(let j=0;j<4;j++)box(x-21+j*6+round(Math.sin(phase+j)*3),v+13+j*3,17-j*2,1,j%2?ice:sky);
      if(s?.list[i].ans.length&&!s.list[i].wait)star(x-23,y-25,sun,4);
      if(i===s?.sel)star(x-18,y-12,milk,2)
    }
    for(let j=0;j<8;j++)star(20+j*29,81+j*29%70,j%2?milk:sky,Math.sin(t*.002+j)>.4?2:1)
  }
  function sketch(g){
    const {box,line}=g;
    for(let j=0;j<480;j++){
      const x=3+(j*39+j*j)%280,y=3+(j*61+j*j*j)%157;
      box(x,y,j%4+1,1,j%2?'#67322a19':'#fffdeb36')
    }
    for(let i=0;i<3;i++){
      box(i,i,W-2*i,1,cream);box(i,Ht-1-i,W-2*i,1,cream);
      box(i,i,1,Ht-2*i,cream);box(W-1-i,i,1,Ht-2*i,cream)
    }
    for(let j=0;j<54;j++){
      const x=5*j+9;line(x,3,x+1,4+j%2,cream);line(x,157,x+1,155-j%2,cream)
    }
  }
  function bike(g,x,y,rider){
    at(g,x,y,1,()=>{
      for(const w of [-36,35]){
        dab(g,w,0,23,23,cream,ink);dab(g,w,0,21,21,sky,earth);g.dot(w,0,20,20,butter);
        for(let j=0;j<10;j++){
          const a=2*Math.PI*j/10;
          g.line(w,0,w+round(19*Math.cos(a)),round(19*Math.sin(a)),tan)
        }
        dab(g,w,0,4,4,cream);g.box(w-16,-14,3,3,milk)
      }
      for(const [c,d,k] of [[wine,-1,5],[salmon,0,3]]){
        trace(g,[-36+d,0,-11+d,-31,2+d,0,26+d,-33,35+d,0],c,k);
        trace(g,[-36+d,0,2+d,0,-11+d,-31,-16+d,-42],c,k);
        trace(g,[-11+d,-31,26+d,-33,22+d,-49,32+d,-52],c,k)
      }
      g.box(-45,-30,29,3,ink);g.box(-25,-44,21,5,ink);
      dab(g,3,1,7,7,sun);g.line(3,1,10,8,ink,2);g.box(9,8,9,2,navy);
      g.box(21,-53,14,3,teal);dab(g,29,-56,4,3,sun);
      if(rider){
        trace(g,[-11,-46,8,-28,12,4],navy,7);g.box(11,7,15,4,wine);
        patch(g,[-17,-43,-13,-68,-2,-70,6,-42],sea,deep);
        trace(g,[-7,-63,10,-48,23,-52],teal,6);g.dot(24,-50,4,3,rose);
        dab(g,-6,-80,12,12,butter,earth);g.box(-2,-82,2,3,ink);g.box(4,-81,2,2,ink);
        g.box(-1,-76,5,1,wine);g.dot(-13,-78,5,6,brown);
        g.dot(-8,-89,12,6,red);g.box(-18,-89,23,5,red);g.box(-19,-86,28,2,wine);
        g.box(-10,-93,8,2,rose);g.dot(-20,-79,5,5,earth);
        g.line(34,-36,45,-70,earth,2);fan(g,45,-71)
      }
    })
  }
  function field(g,n,ans){
    const {box,dot,line}=g;
    g.grad(0,80,sky,ice,butter);
    dot(237,24,15,15,sun);dot(237,24,11,11,cream);
    for(let j=0;j<26;j++){
      const x=j*12,y=51+j*13%17;
      box(x,y,11,34,j%2?tan:salmon);box(x+3,y+4,4,8,butter)
    }
    box(0,72,W,30,teal);box(0,75,W,23,light);
    for(let j=0;j<19;j++)box(j*17,77,2,23,paperBlue);
    box(0,102,W,60,'#eabb87');
    for(let j=0;j<32;j++)box(j*67%282,104+j*43%49,12,1,tan);
    bow(g,19,147,239,134,-42,milk,3);
    line(18,12,18,111,brown,4);line(145,7,145,108,brown,4);
    bow(g,18,12,145,8,12,ink);
    patch(g,[30,20,51,25,89,23,80,66,52,62,27,66],milk,earth);
    trace(g,[38,30,33,59,48,57,52,60,73,55,77,36],sky);
    patch(g,[94,26,104,21,113,25,120,18,135,23,132,35,126,34,130,56,99,58,102,37,95,39],cream,teal);
    for(const x of [32,78,100,123])box(x,15+(x===123?0:5),3,10,earth);
    if(n===0){
      at(g,215,109,.65,()=>bike(g,0,0,false));fan(g,44,113);
      frame(g,16,116,58,17,teal);for(let x=23;x<73;x+=8)box(x,119,4,11,light)
    }else{
      if(n===1){
        bike(g,183,121,false);
        patch(g,[23,139,45,112,84,108,101,92,120,92,123,107,95,124,54,131,48,157,26,157],blue,deep);
        trace(g,[34,134,52,118,91,115,102,105],sky,3);
        frame(g,112,91,10,18,ice,deep);line(116,93,116,107,blue);
        patch(g,[122,95,131,95,139,90,149,90,153,93,142,99,126,103,122,103],butter,earth);
        trace(g,[135,95,143,90,144,86,147,86,147,91],earth);
        line(141,95,149,92,tan);line(141,97,150,94,tan);box(132,96,5,2,rose)
      }else{
        bike(g,181,120,true);
        line(74,106,68,135,ink,5);line(74,106,84,135,ink,5);
        frame(g,63,84,22,27,gold);dab(g,74,77,11,11,butter);dot(73,71,11,6,earth);
        box(76,78,2,2,ink);line(82,98,100,81,gold,5);dot(103,79,4,5,rose);
        line(258,38,258,118,teal,5);line(266,38,266,118,teal,5);box(253,33,22,6,red)
      }
      if(ans[0]===0)trace(g,[109,39,114,34,114,48],red,3);
      if(ans[0]===1){dab(g,52,127,8,8,salmon);dot(54,119,4,2,leaf)}
      if(ans[0]===2)for(let j=0;j<3;j++)line(218+j*3,58+j*4,226+j*3,51+j*4,red,2)
    }
    if(ans[1]===0){
      dab(g,206,148,17,7,sky,blue);patch(g,[222,147,232,140,232,155],sky,blue);
      dot(197,146,2,2,navy)
    }
    if(ans[1]===1){
      for(const j of [0,1,2,3,4])dot(207+round(Math.cos(j*1.26)*6),65+round(Math.sin(j*1.26)*6),4,4,red);dot(207,65,4,4,sun)
    }
    if(ans[1]===2)patch(g,[174,48,154,41,143,49,127,45,140,56,154,51,175,53],red,wine)
  }
  function basket(g,x,y){
    patch(g,[x-53,y,x+51,y,x+41,y+25,x-39,y+25],gold,earth);
    for(let j=0;j<9;j++)g.line(x-45+j*11,y+1,x-37+j*9,y+20,earth,2);
    for(let j=0;j<5;j++)bow(g,x-52+j*2,y+j*5,x+51-j*2,y+j*5,4,j%2?sun:tan,2)
  }
  function market(g,n,ans){
    const {line,box,dot,star}=g;
    g.grad(0,122,plum,wine,salmon);
    for(let j=0;j<19;j++){
      const x=j*16;
      box(x,0,16,17,j%2?red:cream);dot(x+7,16,8,5,j%2?red:cream)
    }
    for(const x of [4,190]){
      frame(g,x,26,96,97,teal,ink);for(let j=0;j<9;j++)box(x+2,29+j*10,91,3,sea)
    }
    line(233,9,233,42,ink,2);
    dab(g,233,53,15,17,sun,wine);g.glow(233,55,38,'#ffb85370');
    box(228,49,10,9,milk);box(223,37,21,4,red);box(225,67,17,4,red);
    box(0,120,W,42,brown);for(let j=0;j<8;j++)box(0,122+5*j,W,2,tan);
    if(n){
      frame(g,22,28,188,110,tan,brown);frame(g,27,33,178,99,deep,cream);
      for(const [x,y,k] of [[31,52,15],[103,60,3],[68,83,-18],[49,106,-7]])
        bow(g,x,y,x+88,y+8,k,milk,2);
      for(let j=0;j<13;j++)box(34+(29*j)%167,39+(45*j)%90,5,2,light);
      g.line(130,46,185,111,milk);g.line(113,62,160,97,rose)
    }
    const x=n===0?125:101,y=n?82:93;
    if(!n){
      basket(g,x,113);
      for(let j=0;j<7;j++)dot(x-43+13*j,110+j%3,15,8,j%2?leaf:lime)
    }else{
      bow(g,x-40,110,x+42,103,7,light,3);
      boat(g,x+32,115,rose)
    }
    at(g,x,y,1.3,()=>fruit(g,0,0,25));
    for(let j=0;j<24;j++){
      const u=x+9+j*7%17,v=y-9+j*11%27;
      if((u-x)**2+(v-y)**2<692)box(u,v,1+j%2,1,j%2?gold:butter)
    }
    dot(x-8,y-29,6,3,leaf);line(x-10,y-30,x,y-26,lime);
    if(n<2||ans[1]===0){
      frame(g,197,121,68,18,sea);frame(g,212,105,30,22,teal);
      dab(g,227,110,15,15,milk);line(228,110,218,101,red,2);
      box(196,88,61,5,red);dab(g,225,86,31,6,ice);box(199,84,52,2,milk)
    }
    if(ans[0]===0){
      box(x-13,y-40,6,19,milk);for(const j of [-1,0,1])line(x-11,y-34,x-12+9*j,y-51,lime,3)
    }
    if(ans[0]===1){
      dab(g,79,72,13,12,red,wine);line(71,59,86,63,teal,3);g.box(73,66,4,3,rose)
    }
    if(ans[0]===2){
      for(let j=0;j<3;j++)bow(g,x-55+j,y+9+j,x+17,y+j,-24,leaf,4);
      for(let j=0;j<5;j++)dot(x-43+j*11,y-8-j%3*4,3,3,lime)
    }
    if(n===2){
      frame(g,149,77,50,27,rose,brown);frame(g,148,99,51,8,gold,brown);
      box(151,107,5,12,tan);box(192,107,5,12,tan);dab(g,162,92,10,6,cream);
      for(let j=0;j<3;j++)line(174+6*j,89,178+6*j,96,cream,2);
      if(ans[1]===1){
        line(245,46,245,78,tan,4);
        for(let j=0;j<6;j++)dab(g,244+10*(j%2),69+9*Math.floor(j/2),7,7,cream,brown)
      }
      if(ans[1]===2){
        frame(g,216,116,52,9,sky);for(const x of [218,256])frame(g,x,125,9,22,blue)
      }
    }
    for(let j=0;j<4;j++)star(38+57*j,131+8*(j%2),butter,2);
    line(49,140,73,144,milk,3)
  }
  function tin(g,x,y,w,h,c){
    frame(g,x-w,y-h,2*w+1,h,c,ink);dab(g,x,y,w,5,c);
    g.box(x-w+1,y-5,2*w-1,5,c);
    dab(g,x,y-h,w+1,5,ice,navy);g.box(x-w+4,y-h+7,4,h-11,milk);
    g.box(x+w-5,y-h+6,3,h-9,'#3922465e');
    g.line(x-w+2,y-7,x+w-2,y-7,plum)
  }
  function roof(g,n,ans){
    const {line,box,dot,star}=g;
    g.grad(0,Ht,navy,n===1?plum:blue,n===2?rose:lilac);
    for(let i=0;i<39;i++)box(i*61%281,8+i*17%73,2,1,ice);
    for(let j=0;j<24;j++){
      const x=j*13,y=56+j*19%30;
      box(x,y,12,60,j%2?navy:plum);
      for(let k=0;k<4;k++)box(x+2+k%2*5,y+4+Math.floor(k/2)*6,3,3,(k+j)%3?sky:sun)
    }
    if(n===2){
      for(let y=-19;y<=19;y++)for(let x=-19;x<=19;x++)
        if(x*x+y*y<19*19&&(x-8)**2+(y+5)**2>18*18)box(151+x,34+y,1,1,butter);
      star(161,37,milk,3)
    }
    if(n===1)for(let j=0;j<73;j++){
      const x=j*31%288,y=j*23%103;
      line(x,y,x-4,y+9,'#d2ffff99')
    }
    box(0,117,W,45,brown);for(let j=0;j<6;j++)box(0,120+7*j,W,4,tan);
    box(9,6,6,119,wine);box(273,6,6,119,wine);
    box(0,0,W,14,ink);for(let j=0;j<17;j++)box(j*17,4,13,13,blue);
    frame(g,22,30,97,50,tan,brown);frame(g,26,34,89,42,deep);
    box(80,74,13,3,milk);box(35,73,17,4,gold);box(35,76,17,2,brown);
    for(let j=0;j<3;j++){
      for(let i=0;i<5;i++)box(33+14*i,47+j*10,10,1,'#ffefbb80');
      if(ans[0]===j){
        const y=41+10*j;
        if(!j)bow(g,35,y,96,y,6,butter,2);
        if(j===1)for(let k=0;k<4;k++)trace(g,[35+15*k,y+4,41+15*k,y-1,47+15*k,y+4],rose,2);
        if(j===2)trace(g,[32,y+4,58,y+4,63,y-3,69,y+4,106,y+4],light,2)
      }
    }
    for(const [x,w,h,c,i] of [[64,37,34,red,0],[140,28,49,sea,1],[211,21,63,gold,2]]){
      tin(g,x,131,w,h,c);
      if(ans[0]===i){
        for(const dx of [-15,0,15])line(x+dx,122-h,x+dx*1.4,115-h,cream,2);
        star(x,128-h,milk,3)
      }
      if(n===2){
        g.dot(x,131-h,8,3,navy);g.dot(x-1,131-h,5,2,butter);g.dot(x+1,130-h,5,2,navy)
      }
      if(!i){box(x-16,111,32,9,cream);box(x-13,115,26,1,red)}
      if(i===1)button(g,x,107,8,sun);
      if(i===2){g.line(207,109,214,88,teal,2);dot(206,99,4,2,leaf);dot(214,94,4,2,leaf)}
    }
    if(n===2){
      bow(g,173,16,272,17,12,ink);
      frame(g,193,26,53,40,cream,brown);box(208,22,4,10,salmon);
      if(ans[1]===0){
        frame(g,209,34,6,25,brown);frame(g,213,43,19,6,tan);
        box(228,48,4,11,brown)
      }
      if(ans[1]===1){
        patch(g,[201,36,217,40,235,35,235,55,218,58,201,54],rose,wine);
        line(218,40,218,57,brown);
        for(let j=0;j<3;j++)box(204,42+4*j,11,1,wine)
      }
      if(ans[1]===2){
        patch(g,[208,42,209,32,216,38,222,38,229,32,229,45],gold,brown);
        dab(g,218,47,13,10,gold,brown);box(212,44,2,4,ink);box(222,44,2,4,ink);
        trace(g,[215,51,218,52,221,50],wine)
      }
    }
    for(let j=0;j<6;j++)g.star(16+41*j,140+j%2*7,cream,2)
  }
  function indoor(g,k){
    const {box,line,dot}=g;
    if(k==='plate'){
      g.ctx.drawImage(landscape(),0,0);
      box(0,76,W,86,blue);
      for(let j=0;j<32;j++)bow(g,-3,76+3*j,W+1,79+3*j,j%2?2:6,[teal,sky,deep,ice][j%4]);
      for(let x of [80,208]){
        line(x,32,x,100,navy,3);patch(g,[x,32,x+31,40,x,48],red,wine);
        dab(g,x,97,12,10,sky);box(x-9,94,18,4,milk)
      }
      bow(g,80,50,208,50,26,navy,2);dot(143,76,5,5,milk);box(140,82,7,3,red);g.star(142,76,cream,7)
    }else{
      g.grad(0,Ht,brown,tan);
      for(let i=0;i<6;i++){
        const x=11+(i%3)*90,y=10+Math.floor(i/3)*71;
        frame(g,x,y,87,67,butter,earth);frame(g,x+4,y+4,79,59,tan,earth);
        if(i===1)button(g,x+43,y+34,23,milk);
        else if(i===2){
          frame(g,x+12,y+19,63,29,sea);frame(g,x+8,y+26,8,15,gold);
          box(x+19,y+27,50,9,ice);box(x+28,y+30,32,4,red);box(x+19,y+40,31,2,milk)
        }else if(i===4)at(g,x+43,y+43,2,()=>boat(g,0,0));
        else for(let j=0;j<4;j++)button(g,x+25+35*(j%2),y+21+24*Math.floor(j/2),11,[sky,light,sun,rose][(j+i)%4])
      }
    }
    sketch(g)
  }
  function pocket(g,i){
    const c=i<0?sky:pale[i],b=i<0?blue:dark[i],{box,line}=g;
    for(const x of [22,58]){
      dab(g,x,15,7,13,cream,brown);
      dab(g,x,14,4,9,c,b);
      line(x,23,39,33,b,2)
    }
    frame(g,6,21,71,42,c,brown);
    if(i>=0){
      for(let j=0;j<3;j++){
        frame(g,14+j*3,13+j*4,52,31,cream,brown);
        box(26+j*3,17+j*4,20,1,tan)
      }
      at(g,43,30,.6,()=>mark(g,i,0,0))
    }
    patch(g,[6,23,43,40,76,23,76,62,6,62],c,b);
    trace(g,[6,61,32,39,47,39,76,61],b);
    for(let j=0;j<12;j++)box(11+j*5,58,3,1,cream);
    box(13,35,54,3,b);box(17,35,49,1,cream);
    button(g,58,36,8,milk);bow(g,53,36,70,54,8,wine,2);line(50,38,44,57,wine,2)
  }
  const wrapper=i=>'<canvas data-btl="pocket" data-btl-index="'+i+'" width="82" height="66" role="img" aria-label="兔耳纸套和一粒贝壳扣'+(i<0?'，里面空着':'，里面放着三封信')+'"></canvas>';
  const num=(x,k,d=0)=>Number.isInteger(x)&&x>=0&&x<=k?x:d;
  const count=s=>s.list.filter(p=>p.ans.length===3).length;
  function state(){
    const o=S.guest?{}:S.tasks.btl||{};
    const list=pals.map((_,i)=>{
      const f=o.list?.[i]||{},ans=Array.isArray(f.ans)?f.ans.slice(0,3).map(x=>num(x,2)):[];
      const wait=!!(f.wait&&ans.length&&ans.length<3);
      const page=Math.min(2,ans.length-Number(wait));
      return {ans,wait,page,at:num(f.at,page,page),draft:num(f.draft,2,-1),fresh:!!f.fresh}
    });
    return {list,sel:num(o.sel,2,-1),big:!!o.big,done:list.some(f=>f.ans.length===3)}
  }
  function save(s){
    s.done=count(s)>0;S.tasks.btl=s;persist()
  }
  function arrive(v){
    if(S.guest||S.hidden||!S.tasks.btl||v.id==='btlRiver'||!Q.pages[v.id]||!pageAllowed(Q.pages[v.id]))return;
    const s=state();let changed=false;
    for(const f of s.list){
      if(!f.wait)continue;
      changed=true;f.wait=false;f.page=f.ans.length;f.at=f.page;f.draft=-1;f.fresh=true
    }
    if(changed){s.big=false;S.tasks.btl=s}
  }
  // 浏览器通常还原离开时的卷动位置。只有新信刚到，才把画纸开头带回视野。
  function after(v){
    if(v.id!=='btlRiver'||S.hidden||S.guest||!S.tasks.btl)return;
    const s=state(),f=s.list[s.sel];
    if(!f?.fresh)return;
    const root=paper.querySelector('[data-btl-root="btlRiver"]');
    if(!root)return;
    f.fresh=false;S.tasks.btl=s;
    const view=paper.getBoundingClientRect(),r=root.getBoundingClientRect();
    const leaf=root.querySelector('.btl-leaf');
    if(!leaf)return;
    const edge=r.height<view.height-8?r.top:leaf.getBoundingClientRect().top;
    paper.scrollTop+=edge-view.top-5
  }
  const canvas=(type,label='',extra='')=>'<canvas data-btl="'+type+'" width="288" height="162" role="img" aria-label="'+esc(label)+'" '+extra+'></canvas>';
  const tab=(key,title,n,active)=>b(key,title,n,'tool','aria-pressed="'+(active===n)+'"');
  const rank=['第一封','第二封','第三封'];
  function status(f){
    return f.wait?'在路上':f.ans.length===3?'已收好':f.draft>=0?'未封口':f.ans.length?rank[f.page]:'待拾'
  }
  function lake(s){
    const choices=pals.map((p,i)=>b('btlPick',p.name+' · '+status(s.list[i]),i,'tool')).join('');
    const tips='蓝紫色暮江，远岸灯火亮着。从左到右依次是风车、青柚、弯月三个瓶子。';
    return '<div class="btl-duo"><div class="btl-water">'+canvas('water',tips)+'</div><div class="btl-pier">'+
      (S.guest?'<b>回水湾 · 访客岸边</b><p>看得到江上的瓶子。画信和回话要回到自己的桌面才能打开。</p>':
      '<strong>拣一只，记住瓶口的结</strong>'+choices+
      '<small>信套收好 '+count(s)+' / 3　只在本机相见</small>'+b('btlRipple','停一停江水','','tool'))+'</div></div>'
  }
  function letter(s){
    const i=s.sel,f=s.list[i],p=pals[i],j=f.at,done=f.ans.length===3;
    const [msg,alt,options]=p.sheets[j];
    const prev=j?p.replies[j-1][f.ans[j-1]]:'';
    const top='<div class="btl-tabs">'+b('btlBack','‹ 回水边')+
      rank.slice(0,f.page+1).map((v,k)=>tab('btlPage',v,k,j)).join('')+
      b('btlZoom',s.big?'折回原样':'摊开画纸')+'</div>';
    const page='<div class="btl-duo btl-leaf'+(s.big?' btl-big':'')+'"><div class="btl-picture"'+(s.big?' tabindex="0" aria-label="放大画面，可用左右键查看"':'')+'>'+
      canvas('letter',alt+prev,'data-btl-index="'+i+'" data-btl-page="'+j+'"')+'</div><div class="btl-copy"><b>'+p.name+'　/　'+p.place+'</b>'+
      (prev?'<div class="btl-personal">'+prev+'</div>':'')+msg+'</div></div>';
    const sent='<div class="btl-sent">我回了　'+(options[f.ans[j]]||'')+'</div>';
    if(j<f.page)return top+page+sent+b('btlPage','往后翻一封',j+1);
    if(done)return top+page+sent+'<div class="btl-end">'+wrapper(i)+'<b>'+p.name+'在纸边添了一句</b>　'+p.last[f.ans[2]]+
      '<div>画信收进了'+p.tag+'的纸套。'+(count(s)===3?'三只套齐了，抽屉里的小湾也拼拢了。':'回水边还能捡别的瓶子。')+'</div>'+
      '<div class="btl-tabs">'+b('btlBack',count(s)===3?'回水边看三张画':'回水边看瓶子','sealed')+a('btlSleeve','看看空套')+a('btlAsk','回当年等信的楼')+'</div></div>';
    if(f.wait)return top+page+sent+'<div class="btl-end"><b>信还在弯里。</b> 去别的公开页逛一圈，再按浏览器的后退回来。刷新本页不算。'+
      '<div class="btl-tabs">'+a(p.walk[0],p.walk[1],'primary')+b('btlUndo','取回改一句')+'</div></div>';
    return top+page+'<div class="btl-answers">'+options.map((v,k)=>tab('btlChoose',v,k,f.draft)).join('')+'</div>'+
      '<div class="btl-tabs btl-seal">'+b('btlSend',j===2?'封好第三封':'封好送出去','','primary')+
      '<span role="status">'+(f.draft<0?'先挑一句。':'会寄出「'+options[f.draft]+'」。')+'</span></div>'
  }
  function riverPage(s){
    const room=s.sel<0?lake(s):letter(s);
    return '<div class="btl-label"><b>江面电台　·　回水湾</b><span>画信专席</span></div><div class="btl-inner">'+room+'</div>'+
      (count(s)===3&&s.sel<0?'<div class="btl-reward"><b>三只纸套的背面，拼成你在信里去过的地方</b>'+
        pals.map((p,i)=>canvas('letter',p.place,'data-btl-index="'+i+'" data-btl-page="2"')).join('')+'</div>':'')
  }
  const old={
    'dplCover-1':'水纹纸另折了一件空套，短边卷起，能伸进去一个拇指。旧账簿还裹在它原来的信封里。',
    'crnMenu-7':'贝壳扣留下两颗扣子，挨着描下的纸勺，刚好是一双眼睛。原来那把小镜子跟纸娃娃走了。',
    btlAsk:'贝壳扣看见你手上那只纸套，往旁边挪了挪鞋。地方给你坐，今天轮到我出去逛一圈。'
  };
  function block(r){
    if(!r.id.startsWith('btl')&&!old[r.id])return '';
    const id=r.id,s=state();
    let out='';
    if(id==='btlRiver')out=riverPage(s);
    else if(old[id]&&s.done)out='<div class="btl-echo"><b>从回水湾回来</b>　'+old[id]+' '+a('btlRiver','收好画信')+'</div>';
    else if(id==='btlTray'||id==='btlFloatPic'){
      const isTray=id==='btlTray';
      out='<figure class="btl-print">'+canvas(isTray?'tray':'plate',isTray?'六个格子里装着各种扣子、短铅笔和一只纸船。':'江上两颗蓝浮子之间垂下的细线中间，是纸上没上色的一盏灯。')+
        '<figcaption>'+(isTray?'旧货摊 · 贝壳扣最上层的抽屉':'水纹纸试样 · 绳子拐弯处，露出一点白')+'</figcaption></figure>'
    }else if(id==='btlSleeve'||id==='btlSpoon'){
      out='<div class="btl-echo">'+(id==='btlSleeve'?wrapper(-1)+'<div>空套试样 · 红线拨到右边，留一小段在外面。</div>':'')+a('btlRiver','到江面电台拾一封画信','primary')+'</div>'
    }
    return out?'<section class="btl" data-btl-root="'+id+'">'+out+'</section>':''
  }
  Q.covers.btlTray=()=>Q.coverCanvas('data-btl="tray"',W,Ht);
  Q.covers.btlFloatPic=()=>Q.coverCanvas('data-btl="plate"',W,Ht);
  let running=null,frozen=false;
  function stop(){
    if(!running)return;
    cancelAnimationFrame(running.frame);running=null
  }
  function motion(c,s){
    stop();
    const root=c.closest('.btl'),toggle=root.querySelector('[data-act=btlRipple]');
    const g=art(c,W,Ht);
    water(g,0,s);
    if(S.guest||!toggle)return;
    toggle.disabled=reduce||S.quiet;
    const still=toggle.disabled||frozen;
    toggle.textContent=toggle.disabled?'江面已静止':frozen?'让水动起来':'停一停江水';
    if(still||document.hidden||dlg.open||S.hidden)return;
    const task=running={frame:0};
    let last=-100;
    function tick(now){
      if(running!==task)return;
      if(!c.isConnected||S.hidden||document.hidden||dlg.open||S.quiet||S.guest){stop();return}
      if(now-last>90){
        const v=paper.getBoundingClientRect(),r=c.getBoundingClientRect();
        if(r.bottom>=v.top&&r.top<=v.bottom)water(g,now,s);
        last=now
      }
      task.frame=requestAnimationFrame(tick)
    }
    task.frame=requestAnimationFrame(tick)
  }
  function hydrate(el){
    if(el===ins){
      stop();
      const c=paper.querySelector('[data-btl=water]');
      if(c)motion(c,state())
    }
    if(!el.querySelector('canvas[data-btl]'))return;
    const s=state();
    for(const c of el.querySelectorAll('canvas[data-btl]')){
      const k=c.dataset.btl;
      if(k==='water'){
        motion(c,s);
        if(!S.guest)c.onclick=e=>{
          const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*Ht/r.height;
          const i=berths.findIndex(([a,b])=>Math.abs(x-a)<=41&&Math.abs(y-b+8)<42);
          if(i>=0)c.closest('.btl').querySelector('[data-act=btlPick][data-val="'+i+'"]').click()
        }
      }else if(k==='pocket'){
        const i=+c.dataset.btlIndex;
        if(i===-1||!S.guest)pocket(art(c,82,66),i)
      }else{
        const g=art(c,W,Ht);
        if(k==='letter'){
          if(S.guest)continue;
          const i=num(+c.dataset.btlIndex,2),n=num(+c.dataset.btlPage,2),f=s.list[i];
          [field,market,roof][i](g,n,f.ans.slice(0,n));sketch(g)
        }else indoor(g,k)
      }
    }
  }
  function repaint(root,s,act,v){
    const focus=root.contains(document.activeElement),view=paper.getBoundingClientRect();
    stop();save(s);
    root.innerHTML=riverPage(s);hydrate(root);
    let target=[...root.querySelectorAll('[data-act]')].find(q=>q.dataset.act===act&&q.dataset.val===String(v));
    target??=root.querySelector('[data-act="'+act+'"]')||root.querySelector('button');
    if(focus)target?.focus({preventScroll:true});
    if(!target)return;
    let r=root.getBoundingClientRect();
    if(r.height>view.height-10){
      const a=target.getBoundingClientRect();
      const end=target.closest('.btl-end')?.getBoundingClientRect();
      if(end&&end.height<view.height-9)r=end;
      else if(act==='btlPage'||act==='btlZoom'||act==='btlBack'&&v!=='sealed'){
        const start=target.closest('.btl-tabs')?.getBoundingClientRect()||a;
        paper.scrollTop+=start.top-view.top-5;return
      }else r=a.bottom-r.top<view.height-10?{top:r.top,bottom:a.bottom,height:a.bottom-r.top}:a
    }
    if(r.top<view.top+4||r.bottom>view.bottom-4)paper.scrollTop+=r.top-view.top-Math.max(4,(view.height-r.height)/2)
  }
  function action(key,v,source){
    if(!key.startsWith('btl'))return false;
    if(S.guest)return true;
    const s=state(),i=s.sel,f=s.list[i],n=num(+v,2),root=source.closest('[data-btl-root=btlRiver]');
    if(!root)return true;
    let next=key;
    if(key==='btlRipple'){frozen=!frozen;motion(root.querySelector('[data-btl=water]'),s);return true}
    if(key==='btlPick'){s.sel=n;s.big=false;s.list[n].fresh=false;next='btlBack'}
    else if(!f)return true;
    else if(key==='btlBack'){s.sel=-1;s.big=false;next='btlPick';v=i}
    else if(key==='btlZoom')s.big=!s.big;
    else if(key==='btlPage')f.at=Math.min(n,f.page);
    else if(key==='btlUndo'&&f.wait){
      f.wait=false;f.draft=f.ans.pop();f.at=f.page=f.ans.length;next='btlChoose';v=f.draft
    }else if(!f.wait&&f.at===f.page&&f.ans.length<3){
      if(key==='btlChoose')f.draft=n;
      else if(key==='btlSend'){
        if(f.draft<0){
          root.querySelector('[role=status]').textContent='封口还是空的。挑一句喜欢的，再封上。';
          root.querySelector('[data-act=btlChoose]').focus();return true
        }
        f.ans.push(f.draft);f.draft=-1;f.wait=f.ans.length<3;s.big=false;
        next=f.wait?'btlUndo':'btlBack';if(!f.wait)v='sealed'
      }else return false
    }else return true;
    repaint(root,s,next,v);
    if(key==='btlSend'&&s.done&&f.ans.length===3)notify('收好了，画只留在你的纸套里。');
    return true
  }
  Q.modules.push({block,arrive,after,hydrate,leave:stop,action});
  function resume(){
    const c=paper.querySelector('[data-btl=water]');
    if(c&&!S.hidden&&!document.hidden&&!dlg.open)motion(c,state())
  }
  document.addEventListener('visibilitychange',()=>document.hidden?stop():resume());
  window.addEventListener('pagehide',stop);
  dlg.addEventListener('close',resume)
})();
