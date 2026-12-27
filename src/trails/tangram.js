// 机房图签社。缩小图里相邻的两块同色，板上仍有七件。
(()=>{
 'use strict';
 const O='油纸角',Y='一寸粉笔',F='鱼骨梳',J='三号机',L='老贺',U='冰柜勺',V='前排小字',X='小光圈';
 function thread(id,site,title,author,at,body,opts){
  Q.page(id,site,title,author,at,body,opts);
  return (who,time,text,links=[])=>Q.reply(id,who||author,time,text,{links})
 }
 function link(from,to,label){(Q.more[from]??=[]).push([to,label])}
 Q.people[O]={id:'tgmWax',ico:'image',online:'裁完最后一刀',hobby:'包书皮，给糖果纸熨褶',sig:'桌上那七块糖纸别给我扫走了。',friends:[Y,F,J,V],avatars:['2007 透光的两层糖纸','2014 铁夹子尖','2020 摊平的杨梅糖']};
 Q.people[Y]={id:'tgmChalk',ico:'folder',online:'擦完小黑板',hobby:'画墙报，替人把地图塞进行李箱',sig:'一根粉笔到我手上只剩一寸，够画操场了。',friends:[O,F,L,'卷边地图'],avatars:['2007 一寸白粉笔','2013 带指印的板擦','2023 蓝墙上的白跑道']};
 Q.people[F]={id:'tgmComb',ico:'star',online:'楼下理发店熄了半边灯',hobby:'给熟客留刘海，借小孩的蜡笔涂鱼',sig:'一把梳子有三十四根齿，我这把不大一样。',friends:[O,Y,X,U],avatars:['2007 缺一根齿的木梳','2015 红蓝转筒','2023 托盘上的两根胡须']};
 Q.doorbell.tgmWax=['你脚印沾了点糯米纸，进来我拿湿毛巾给你揩掉。你把那一角给我留着。','这么点也能拼吗？','用来当胡子，一边一根。你等等，我去给猫另一边也做两根。','tgmFoil-4','折得太细就看不见了'];
 Q.doorbell.tgmChalk=['鞋底留下一行白。我拿刷子沿着你的路线描了一条，正好通到美术教室。','回来走哪边？','倒着走。我们班练过，前三个人摔过，第四个学会了先把桌子推开。','tgmYard-3','操场上还有第二条路'];
 Q.doorbell.tgmComb=['抓到你了，刚才那个影子是不是你？店门口的转灯碰上你手指，一圈里少照了一道蓝。','我站哪儿能添回去？','你站左边拿面镜子。现在多了一道，我今天可以提前五分钟关灯。','tgmMirror','来看镜子里游过来的那条鱼'];

 const wax=thread('tgmWax','home','抽屉里躺着一张小被子',O,'2007-06-12 19:08',
 '橘子糖外头那层纸展开，亮的一面朝下，拿语文书压一夜。第二天我抽出来，上头还睡着半条卷起来的龙。',{skin:'lemon',tags:'油纸 糖纸 纸艺 书皮'});
 wax(F,'2007-06-12 19:19','换我们店的电话本压，我坐上面给你加点分量。');
 wax('','2007-06-12 20:40','你下来。龙没了，纸上多了个黄瓜形的裤扣。');
 wax('','2008-03-19 18:27','换吃薄荷糖。两张绿叠在一起，窗外看上去早放了半个月暑假。');
 wax(Y,'2010-04-26 15:19','借你那叠绿的，给教室最后一排补点树荫。窗外那棵香樟给修得跟拖把似的。');
 wax('','2014-07-02 21:10','铁夹子生锈。蓝纸上留了两枚棕色月牙，有个小孩拿去当小船了。');
 wax('','2020-09-07 23:03','办公室订了两袋杨梅糖。把纸都摊平，三个工位看着我干。后来每人发了我一张。');
 wax('','2023-08-16 16:07','来借一把小剪子的去对门，我这把只管开快递。');
 const chalk=thread('tgmChalk','home','谁把方块画成了饭团',Y,'2007-06-14 16:43',
 '拿一截小粉笔去画七巧板。第一块就叫值日生擦掉底下两角，补上半片海苔。肚子跟着响了一声。',{skin:'mint',tags:'板报 黑板画 粉笔 饭团'});
 chalk(O,'2007-06-14 16:51','请把作业写在海苔上。我们抄完了吃。');
 chalk('','2007-06-18 21:38','今天换画三角形，总有一条边鼓出去。老贺建议直接交给卖粽子的。');
 chalk('','2009-06-04 18:17','黑板搬了家。地上还留一道青印，跟当年我们班最高的人差不多高。');
 chalk('','2013-03-07 17:51','又回这间教室。现在我可以站上去揪掉窗户角上的蜘蛛网，下面的小孩鼓掌。');
 chalk(F,'2013-03-07 20:25','当上美术老师了？');
 chalk('','2013-03-07 22:10','少年宫代半学期课。我上去的那把凳子，还是当年我坐的。');
 chalk('','2015-10-16 19:52','教两个班画在地上的棋盘。铃响了，两个班架着我问能不能再换一次马。');
 chalk('','2023-07-13 09:04','蓝墙只许我画三圈跑道，小的那个瘪成豌豆。隔壁班的硬说在上头跑第一有优势。');
 const comb=thread('tgmComb','home','洗头送个小纸人，刘海自己剪',F,'2007-06-15 16:09',
 '爸爸叫我在理发店里看门。我站着无聊，拿梳子在纸人脑袋上划线，齐刷刷三十三根。我回头数了一遍，新梳子上明明有三十四根齿。',{skin:'star',tags:'理发店 梳子 刘海 剪纸'});
 comb(Y,'2007-06-15 16:12','你梳子最中间缺那颗牙，昨儿我就看见了。');
 comb('','2007-06-15 16:24','我还拿它贴着窗户往大街上看。行人走过当中那一格，突然就迈一大步。');
 comb('','2008-01-27 19:51','给雪人剪了一次。碎的都留在手心里，回家攥开，没了。');
 comb('','2010-05-02 20:30','爸爸给我围上围裙。第一天只准扫头发，扫成一只刺猬，顾客进来差点叫出声。');
 comb('','2015-05-05 16:41','店顶上那根三色转筒坏了。我刷掉白漆，转起来像小时候摁着手背量脉搏。');
 comb(O,'2020-11-09 18:36','我那个失手的刘海能不能救？刚才照镜子，想到你家那把梳子。');
 comb('','2020-11-09 18:40','来，坐。你要是不急的话，过半个月也能救。');
 comb('','2023-08-16 20:39','小徒弟给我刮了回脸。托盘上剩两根笔直的胡须，拿出去送给对门那只猫了。');

 const club=thread('tgmClub','forum','【图签社】想让这只纸猫躺着走',O,'2007-06-19 17:03',
 '机房签名栏矮得很。我把七巧板拼的猫往里一塞，两只耳朵全削平了。谁有办法让它矮一点？先说好，七片糖纸都得用。',{board:'涂鸦版',tags:'七巧板 拼板 机房 论坛签名 糖纸 瓦猫 图签社',links:[['tgmWax','养猫的纸压好了没有'],['tgmChalk','黑板上还有一张方的']]});
 club(J,'2007-06-19 17:06','把显示器横过来。');
 club(L,'2007-06-19 17:09','三号机同学现在把显示器扶好，把自己的头横过来。');
 club(F,'2007-06-19 17:13','让它卧着？我在纸上给它支了一条胳膊，旁边那位说像考完试的我。');
 club('','2007-06-19 17:35','卧不下，最后那片长腰怎么都进不去。老贺让我连同黑边一起缩小。');
 club(Y,'2007-06-19 17:40','给你一截粉笔，先把两块大三角占的地方画出来。猫脸我用正方形，尖朝上。');
 club('','2007-06-19 18:02','成啦！小图我先放图床。大图等周三上机，今天退了机时卡，余额还够五分钟。');
 club('前排小字','2007-06-20 16:25','你这缩小的怎么数都只有六个颜色。左边的耳朵跟脸长一块去了。',[['tgmFoil','放大以后数一数']]);
 club('','2007-06-20 16:36','我明明裁了七片，手指头上还有七点胶水。');
 club(F,'2010-04-06 17:33','今天老贺又来量签名，拿的是直尺。那把透明三角板还在你那儿吗？',[['capSign-1','这回量的是会动的']]);
 club('','2010-04-06 17:42','我桌上只有七巧板。真有一阵只有六块，后来在作业本里找到了第七块，写满了「改」。');
 club(Y,'2014-07-04 15:06','少年宫来的大个子认得这张脸，他一人拼了两只。角度相同，肚子里切法不一样。',[['tgmYard','地上的白线']]);
 club('','2023-08-17 12:30','现在的电脑把耳朵也画得出来了。试试挂在最后一楼底下。',[['tgmPlay','拼一条自己的签名']]);
 const foil=thread('tgmFoil','pic','屋顶上那只，少了一条缝',O,'2007-06-20 16:16',
 '图签社的头像先挂这儿。给它攒到九条命，我要继续画一只吃鱼的。小图只有六色，放大看别笑。',{tags:'瓦猫 六色 签名图 缩略图 耳朵',links:[['tgmClub-5','粉笔画的图纸']]});
 foil(V,'2007-06-20 16:26','左耳跟脸都是紫的，难不成你给它裁了一块菜刀形的板？');
 foil(Y,'2007-06-20 16:31','隔壁电脑上也是紫的。昨儿我看到你手里的那片是粉色。');
 foil('','2007-06-20 16:38','昨儿纸还在这儿。上机老师说机时到了，我把文件存得特别小。');
 foil(F,'2007-06-20 17:30','左胡子只有一根。给它再弄一根吧，刮风容易倒。');
 foil('','2007-06-20 17:45','胡子一边两根都粘了，缩小以后这根掉进瓦缝里去了。');
 foil(X,'2013-03-11 18:05','今儿帮忙洗教室照片，墙上那张有道亮缝。拍大点寄给你们。',[['tgmFilm-2','胶片里站在最左边的小孩']]);
 foil('','2023-08-16 16:22','原来的文件找着了，在光盘上跟三十份值日表挤在一起。原图那格能翻过来看了。');

 const ruler=thread('tgmRule','room','有刻度的那块先别往盒里搁',V,'2010-04-25 11:47',
 '救命。上一回图签社数出来只有六块，今天我去找透明三角板，柜底下果真垫了一块。那猫耳朵不会给我拿走了吧。',{tags:'三角板 冰柜 透明 尺子 七巧板 失物认领',links:[['bthIce-2','柜底下那把尺子'],['tgmFoil-1','像把菜刀的猫耳朵']]});
 ruler(U,'2010-04-25 11:51','你又把那块耳朵画多大？我的冰柜重，拿纸一垫恐怕一早上就糊了。');
 ruler('','2010-04-25 11:54','我想的那套是塑料壳的，半透明。美术柜第二层。');
 ruler(O,'2010-04-25 12:16','大号那盒借给楼下幼儿班拼房子了，我去查。小的收在火柴盒里，一角也不缺。');
 ruler(U,'2010-04-25 13:31','我蹲地上念了一圈。一，二，三，一串小字，最后一截是纸标，上头还有半个名字。');
 ruler(Y,'2010-04-25 13:42','美术柜里那堆拼起来正好一页挂历大，哪有这么多字。');
 ruler('','2010-04-25 14:12','知道了。能不能晚两天再去换？我没敢说给我爸，他也到处找那把尺。');
 ruler('','2016-06-05 17:59','柜换了，尺子也起来了。柜脚的方印子洗不掉，小卖部说借去压两年货单。');
 ruler('','2023-08-16 18:17','收着了。爸第一句话，待会儿量西瓜用。',[['bthIce-7','送还时到底谁长高了']]);

 const film=thread('tgmFilm','dv','展示墙边上，站了一班扁人',X,'2013-03-10 19:28',
 '少年宫让我帮忙扫一盒老胶片。小孩得斜着站，才不把自己贴在后头的画给挡住。照片左边那个扁得都快挤进门缝了。',{tags:'展览 洗相片 贴画 少年宫 侧身',links:[['tgmChalk-5','现在带他们画画的是谁']]});
 film(F,'2013-03-10 19:37','左边那道缝是我。我爸头一天给我推了个平头，正着照跟我表妹似的。');
 film('','2013-03-11 14:39','你头顶怎么有只紫耳朵的猫？');
 film(F,'2013-03-11 14:59','人家左耳是粉的。紫的是它那张四方脸。');
 film('','2013-03-11 17:57','底片发红，我调回白墙再看一遍。耳朵尖儿蹭到了胶带，跟脸当中有条白线。');
 film(O,'2013-03-11 18:13','原来墙上这张还在！老师让我送几张去班里展出，回来的时候袋子空空的，只有颗泡泡糖。',[['tgmFoil-6','图床有人来认画']]);
 film(Y,'2013-03-11 18:24','哪年的？我明天去问保管室。');
 film(F,'2013-03-11 18:33','零七年暑假。我爸那阵还留着胡子，跟画上那只猫一个样。');
 film(Y,'2013-03-13 21:04','旧画归到手工那间教室，最高那扇柜门后边。没带人字梯，才摸到一只猫脚。');

 const yard=thread('tgmYard','press','大操场多了一块斜的跳房子',Y,'2014-07-04 09:28',
 '昨天画的地面七巧板，今早一块白线都没掉。值班室借我半截旧网带，围住了蹲在角落里的猫。周末照样能来，带自己的小板凳。',{tags:'跳房子 七巧板 操场 第二种拼法 粉笔',links:[['tgmFilm-7','原样取自七年前的展示墙']]});
 yard('向晚','2014-07-04 10:07','早版上印了一张俯拍图。有两个小孩在旁边争，尾巴究竟往哪儿翘。');
 yard('','2014-07-04 10:13','他俩要一人往一边画。我补了半个操场，两张脸冲着对方，停战五分钟。');
 yard('','2014-07-04 10:52','有个大个子绕远路，从后腿走了一道，挪了大角和长腰。站远了看，居然又合成了同一只猫。');
 yard(O,'2014-07-04 15:30','把白线留着，下午去。我爸想知道那两片到底能不能换地方。');
 yard(F,'2014-07-04 15:41','我去拿拖把。你们给尾巴尖儿让个座，我店门口还有一只真猫。');
 yard('','2014-07-05 06:55','落雨了。两只一块儿趴地上，拿手一擦，谁也分不出左边右边。');
 yard('向晚','2014-07-05 08:05','昨天拍的两张都在。今天晚一点给你送去。');
 yard('','2014-07-05 21:36','相纸收到。小的那个举着一只鞋，原来在拿鞋底当板擦。');
 const mirror=thread('tgmMirror','home','剪短两分，往左游的鱼就要掉头',F,'2015-05-09 17:19',
 '小孩一上椅子就哭。给镜子贴条拼好的鱼，再给对面也贴一条，问他谁先游出去。他抬头看了三分钟，把刘海给我了。',{skin:'sea',tags:'梳子鱼 七巧板 理发 镜子 刘海',links:[['tgmComb','那把梳子的岁数']]});
 mirror(Y,'2015-05-09 17:25','一面镜子还不够贴？');
 mirror('','2015-05-09 17:34','后头有面小的，剪完让你瞧后脑勺。两面一碰，够我开个鱼摊。');
 mirror(O,'2015-05-09 21:36','眼睛点在哪儿了？我们店门口那只被画在尾巴里，给鱼憋得头都红了。');
 mirror('','2015-05-09 21:47','左边红的那块。五号那片要整个翻到背面，背后的胶最好先洗干净。');
 mirror(Y,'2015-05-10 18:22','我趁你关门上街望了一眼，眼珠子怎么到窗子上了。');
 mirror('','2015-05-10 18:31','人家剪完头发要把眼睛带回家。我给他一张干净的贴纸，换回来一朵小红花。');

 const water=thread('tgmWater','radio','理发店，给等人的那一位',F,'2015-05-12 19:55',
 '梳子鱼的第一位客人今天又来了，发梢还没长半毫米。他爸在椅子上睡了快半小时，孩子趴我柜台上拼了条船。想放首短的，唱完叫他。',{tags:'发廊 叫醒 帆船 糖纸 儿童点歌',links:[['tgmMirror-4','剪头时碰见的那条鱼']]});
 water('电波糖','2015-05-12 20:01','短的播完一首半了。人醒了没有？');
 water('','2015-05-12 20:05','醒了，现在轮到他拼。船底剩一片塞不进，问儿子，儿子只肯用手比划。');
 water(Y,'2015-05-12 20:07','有块小角尖朝上搁船肚子底。蓝的扶着船帆站。');
 water('','2015-05-12 20:11','塞进去了。小的问「我都把船开到江心了，你怎么才来？」');
 water('电波糖','2015-05-12 20:17','节目单最后有一截空白借给你们开回来。下船前帮我叫一下门口骑车的，他也睡了。');
 water('','2023-08-17 10:40','今天轮到小的送他爸过来理头发。两个人坐在镜子里，比当年高了一截的是小的，矮了半头的是我。');
 const box=thread('tgmBox','room','转一副七巧板，盒盖有个牙印',O,'2020-09-08 10:39',
 '抽屉收拾出去一尺宽。谁要这个盒子，来取，条件是拼回方块。竖着放盖子关不上，路上会撒。',{tags:'赠送 收纳 免费转让 方块 益智玩具',links:[['tgmWax-6','又攒起了糖纸']]});
 box('纸飞机','2020-09-08 10:47','先让人看看牙有多大。');
 box('','2020-09-08 10:52','只有一颗，小时候试过铁的盒子硬还是牙硬。盒子赢了。');
 box(Y,'2020-09-08 11:08','我想要。我用粉笔在正中画了个十字，两块大的放进去了，剩下的谁来接。');
 box(F,'2020-09-08 11:10','先把你左下角那三条线抹了。照那样拼得上八块。');
 box(Y,'2020-09-08 13:29','我换了件衬衫去拿，磨蹭两小时。对门那个小孩先我一步，已经拎着走了。');
 box('','2020-09-08 14:01','那个小孩说「老师怕你反悔让我跑快点」。你要不先回教室看看。');
 box(Y,'2020-09-08 14:46','看见了。人比铁盒子高三块砖头，正拿着给高年级上课。');
 box('','2023-08-17 10:14','铁盒子还在吗？我画了一套，想看我的牙印留在哪个角。');
 box(Y,'2023-08-17 10:23','右上。年年有人问是什么动物咬的，我说快灭绝了，看一眼少一眼。');
 const play=thread('tgmPlay','forum','一把糖纸 · 七巧板图签铺',Y,'2023-08-17 11:50',
 '图签社借来一把彩纸，请你给回帖末尾添一小条画。白帆、瓦猫、梳子鱼和铁盒任选，七块都摆下就能挂。',{board:'涂鸦版',tags:'七巧板 七巧版 七桥板 7巧板 软纸拼图 拼图 拼板 图签 糖纸猫 梳子鱼 益智 签名档',links:[['tgmClub','那年究竟剪了几片'],['tgmFoil','图床那只六色猫'],['tgmRule','三角板借用条'],['tgmBox-9','盒盖牙印的位置']]});
 play(O,'2023-08-17 11:56','裁歪了，长腰那片可以翻身。背面我拿花纸又裱了一层。');
 play(F,'2023-08-17 12:08','镜子上那个鱼摊还缺一条。谁做得好，把它借给我挂两天？',[['tgmMirror','梳子鱼当店员的日子']]);
 play(J,'2023-08-17 12:12','我拿尺子量过，468。老贺今天出门，回来你们再装也行。',[['capSign-1','回到上回量签名的地方']]);
 play(L,'2023-08-17 12:17','看见了。你把猫耳朵往里收一收，正好。');
 play(U,'2023-08-17 12:42','铅笔盒也试着拼了一遍，盖子还是合不上。掀开一看，我那把小勺子压在最底下。',[['bthIce-2','还有一只脚垫了东西']]);
 play('','2023-08-17 14:02','别急，拼不下去借截粉笔。我给你描一块，印子粘不住就拿手扶着。');
 link('capSign-1','tgmClub','上回被丈量的七巧板，耳朵还在吗');
 link('bthIce-2','tgmRule','有个同学以为垫在底下的是猫耳朵');
 link('tgmRule','tgmPlay','柜脚那块不能拼的，换这七块试试');
 link('tgmClub','tgmPlay','图签社重新摆摊 · 来拼一条');
 link('tgmYard','tgmPlay','自己试试第二种拼法');
 link('tgmMirror','tgmPlay','替镜子鱼点眼睛');
 link('tgmFoil','tgmPlay','你来试试七种颜色能不能用上');
 link('tgmBox','tgmPlay','试一试收进老铁盒');
 link('tgmWater','tgmPlay','把那一张帆竖起来');
 link('tgmClub-5','tgmWater','粉笔做了一只船');
 link('tgmComb','tgmMirror','今晚来的顾客，头顶有条鱼');
 link('tgmChalk','tgmYard','把板报搬到地上画');
 link('tgmWax','tgmClub','收个头发剪短了的纸猫');
 link('room','tgmBox','有人送个铁盒，得自己装回去');
 link('tgmPlay','tgmWater','电台那只船还开着吗');

const bases=[
 [[0,0],[4,0],[2,2]],[[0,0],[4,0],[2,2]],
 [[0,0],[2,0],[0,2]],[[0,1],[1,0],[2,1],[1,2]],
 [[0,1],[1,0],[3,0],[2,1]],[[0,0],[2,0],[1,1]],[[0,0],[2,0],[1,1]]
];
function polyAt(i,r=0,f=0,a=0,b=0){
 let xy=bases[i].map(([x,y])=>[f?-x:x,y]);
 for(let j=0;j<r;j++)xy=xy.map(([x,y])=>[-y,x]);
 let x0=Math.min(...xy.map(p=>p[0])),y0=Math.min(...xy.map(p=>p[1]));
 return xy.map(([x,y])=>[x-x0+a,y-y0+b])
}
function paintArea(p){
 const X=p.map(v=>v[0]),Y=p.map(v=>v[1]),set=[];
 for(let y=Math.min(...Y);y<Math.max(...Y);y++)for(let x=Math.min(...X);x<Math.max(...X);x++)for(let j=0;j<4;j++){
  const px=x+[.5,.86,.5,.14][j],py=y+[.14,.5,.86,.5][j];
  let hit=false;
  for(let n=0,m=p.length-1;n<p.length;m=n++){
   const [u,v]=p[n],[s,t]=p[m];
   if((v>py)!==(t>py)&&px<(s-u)*(py-v)/(t-v)+u)hit=!hit
  }
  if(hit)set.push((y*18+x)*4+j)
 }
 return set
}
// 一格分成四瓣，斜边恰好沿分界线走。两块小板可互换，轮廓相同的解一概收下。
 const sketches=[[[0,0,0,4],[3,0,2,0],[2,0,2,2],[0,0,3,4],[1,0,4,2],[2,0,2,5],[3,0,5,3]],[[3,0,1,2],[2,0,1,4],[1,0,2,3],[0,0,1,1],[0,1,4,5],[3,0,1,0],[1,0,2,0]],[[1,0,0,1],[1,0,4,1],[1,0,1,0],[0,0,2,2],[1,0,2,3],[2,0,1,5],[3,0,2,1]],[[0,0,0,0],[1,0,2,0],[3,0,0,2],[0,0,0,1],[0,1,1,3],[2,0,1,2],[3,0,0,0]]];
 const titles=['白帆','瓦猫','梳子鱼','收回盒里'];
 const cut=['霞红大角','杏黄大角','青三角','堇色方块','蓝长腰','粉小角','绿小角'];
 const cl=['#ff805e','#ffce54','#46d5cc','#bd9dff','#51a7fa','#ff92c8','#a1e160'];
 const db=[];
 function make(m){
  if(db[m])return db[m];
  const ref=sketches[m].map((pose,i)=>polyAt(i,...pose));
  const range=(p,d)=>p.flat().map(t=>t[d]);
  const x0=Math.min(...range(ref,0)),y0=Math.min(...range(ref,1));
  const w=Math.max(...range(ref,0))-x0,h=Math.max(...range(ref,1))-y0;
  const sample=ref.map(t=>t.map(([x,y])=>[x-x0,y-y0]));
  const cells=new Map(sample.flatMap(paintArea).map((v,i)=>[v,1n<<BigInt(i)]));
  const poses=bases.map((_,i)=>{
   const list=[];
   for(let f=0;f<=(i===4?1:0);f++)for(let r=0;r<(i===3?1:i===4?2:4);r++)for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const xy=polyAt(i,r,f,x,y),face=paintArea(xy);
    if(!face.every(v=>cells.has(v)))continue;
    list.push({r,f,x,y,xy,mask:face.reduce((s,v)=>s|cells.get(v),0n),
     cx:xy.reduce((s,p)=>s+p[0],0)/xy.length,cy:xy.reduce((s,p)=>s+p[1],0)/xy.length})
   }
   return list
  });
  const memo=new Map();
  function fits(bits,left){
   if(!left)return true;
   const key=(bits<<7n)|BigInt(left);
   if(memo.has(key))return memo.get(key);
   let fewest=null,n=-1;
   for(let i=0;i<7;i++)if(left&1<<i){
    const ok=poses[i].filter(p=>!(p.mask&bits));
    if(!fewest||ok.length<fewest.length){fewest=ok;n=i}
    if(!ok.length)break
   }
   const good=fewest.some(p=>fits(bits|p.mask,left^(1<<n)));
   if(memo.size>3500)memo.clear();memo.set(key,good);return good
  }
  return db[m]={w,h,poses,sample,fits}
 }
 const num=(v,max,fallback=0)=>Number.isInteger(v)&&v>=0&&v<=max?v:fallback;
 function empty(){return Array(7).fill(-1)}
 function review(m,row){
  const t=make(m),slots=empty();
  let bits=0n,left=127;
  for(let i=0;i<7;i++){
   const k=num(row?.[i],t.poses[i].length-1,-1),p=t.poses[i][k];
   if(p&&!(bits&p.mask)){bits|=p.mask;left^=1<<i;slots[i]=k}
  }
  return {slots,bits,left}
 }
 function safe(m,row){
  const v=review(m,row);return make(m).fits(v.bits,v.left)?v.slots:empty()
 }
 function options(m,src){
  const t=make(m),v=review(m,src.slots);
  const i=v.slots[src.pick]===-1?src.pick:v.slots.indexOf(-1);
  const next=i<0?[]:t.poses[i].map((p,k)=>({...p,k})).filter(p=>!(v.bits&p.mask));
  const j=num(src.step,next.length-1);
  return {...v,i,next,j,pose:next[j],can:p=>!!p&&t.fits(v.bits|p.mask,v.left^(1<<i))}
 }
 const limits=[7,2,2,8];
 function seams(m,row){
  const board=make(m);
  return row.map((k,i)=>board.poses[i][k].mask.toString(16)).sort().join('/')
 }
 function bestHint(m,v){
  const t=make(m),goal=t.sample[v.i],cells=paintArea(goal);
  const shape=v.next.findIndex(p=>paintArea(p.xy).every(x=>cells.includes(x))&&v.can(p));
  return shape<0?v.next.findIndex(v.can):shape
 }
 function addPrint(collection,m,row){
  if(!row||row.includes(-1))return;
  const key=seams(m,row),found=collection.findIndex(p=>seams(m,p)===key);
  if(found>=0)collection[found]=row.slice();
  else if(collection.length<limits[m])collection.push(row.slice())
 }
 function data(raw=S.tasks.tgm){
  const m=num(raw?.m,3);
  const boards=titles.map((_,k)=>{
   const v=raw?.boards?.[k],row=safe(k,v?.slots);
   return {slots:row,pick:num(v?.pick,6),step:num(v?.step,200),
    undo:Array.isArray(v?.undo)?v.undo.slice(-9).filter(Array.isArray).map(a=>a.slice(0,7).map(n=>num(n,200,-1))):[]}
  });
  const album=titles.map((_,k)=>{
   const ok=safe(k,raw?.album?.[k]);return ok.includes(-1)?null:ok
  });
  const tag=num(raw?.tag,3,-1);
  const printed=titles.map((_,k)=>{
   const pages=[],saved=raw?.printed?.[k];
   if(Array.isArray(saved))for(const r of saved.slice(0,limits[k]))addPrint(pages,k,safe(k,r));
   addPrint(pages,k,album[k]);return pages
  });
  return {m,boards,album,printed,tag:album[tag]?tag:-1,tint:num(raw?.tint,2),signed:raw?.signed===true,
   days:Q.postDays(raw?.days,[1,2].filter(i=>album[i])),
   pairDay:printed[1].length===2?Q.recordedDay(raw?.pairDay):undefined,
   signedDay:raw?.signed===true?Q.recordedDay(raw.signedDay):undefined}
 }
 function keep(s,row){
  const list=s.boards[s.m].undo;list.push([...row]);if(list.length>9)list.shift()
 }

 const ink='#282750',deep='#1a2040',milk='#fff7ce',gold='#ffce67',blue='#58b5ec',red='#ef6d70';
 const heads=[
  ({poly:p,line:l,box:b,star:s})=>{p(ink,[4,7,27,3,29,21,9,27]);p('#f9a856',[5,8,26,4,28,20,10,26]);p('#bc6489',[3,14,19,8,26,24,8,29]);p('#ff926a',[6,13,20,9,24,21,10,25]);l(5,9,22,6,milk);s(16,16,milk,3);b(12,21,5,1,gold)},
  ({line:l,box:b})=>{b(5,13,22,11,ink);b(6,14,20,8,'#55689d');b(5,13,22,2,'#afc8ef');b(3,22,26,3,ink);b(3,23,21,1,'#9ebfda');for(let x of [8,20]){l(x,17,x+1,5,ink,2);l(x+3,17,x+1,5,'#766d8a',2)}b(9,4,13,2,ink);b(11,4,9,1,milk);b(15,22,3,3,'#b35a3c')},
  ({poly:p,star:s,dot:d,line:l})=>{p(ink,[2,7,12,10,21,8,29,6,28,24,19,21,10,22,3,26]);p('#ff907d',[4,9,16,12,27,8,26,22,15,18,5,24]);d(15,16,8,8,'#952d52');for(let i=0;i<13;i++)d(10+i*5%12,11+i*3%11,2,2,i%2?red:'#db4475');l(16,9,19,4,'#358c66',2);s(11,13,milk,2)},
  ({box:b,line:l,pt})=>{b(2,3,28,25,ink);b(3,4,26,21,'#317266');for(let x=0;x<7;x++)pt(5+x*3,18+x%3,milk);l(11,15,18,8,'#d8d2be',5);l(11,14,18,7,milk,3);b(2,25,28,3,'#9d6245');b(8,24,11,2,'#a9c4d3')},
  ({box:b,dot:d,line:l})=>{b(3,11,25,13,ink);b(4,12,23,11,'#537486');b(4,18,23,5,'#264957');b(3,9,25,8,ink);b(4,10,23,6,'#d69950');l(5,11,24,11,gold);for(let i=0;i<4;i++)l(8+4*i,6-i%2,9+4*i,11,milk,2);d(17,13,2,2,'#fcdf96')},
  ({box:b,line:l,star:s})=>{b(0,0,32,32,'#4167a1');for(let y=3;y<30;y+=6)b(1,y,31,1,'#345789');for(let j=0;j<3;j++){l(0,22+j*4,24,6+j*4,milk,2);l(24,6+j*4,31,6+j*4,milk)}l(8,11,15,24,gold,2);s(6,6,red,2)},
  ({box:b,line:l})=>{b(3,8,26,7,ink);b(4,9,24,5,'#bc653d');b(5,10,20,1,gold);for(let i=0;i<11;i++)if(i!==5){b(3+2*i,14,2,11,ink);b(3+2*i,14,1,10,'#feb36e')}l(26,14,26,25,ink,2);b(26,14,1,10,'#b45839')},
  ({box:b,line:l,dot:d})=>{d(16,6,6,4,ink);d(16,6,4,3,gold);b(8,6,16,21,ink);b(10,7,12,19,milk);for(let j=0;j<15;j++)l(10,11+j,21,7+j,[red,red,red,milk,milk,blue,blue,blue,milk][j%9]);b(11,7,2,19,'#ffffff7a');b(8,25,16,3,ink);b(9,26,14,1,blue)},
  ({box:b,line:l,dot:d,wire:w})=>{d(16,20,14,7,ink);d(16,19,13,6,'#9caad3');d(16,17,12,5,milk);w(6,12,26,19,-2,ink);w(4,17,23,21,-4,ink);b(16,5,10,2,ink);b(23,7,3,4,red);l(4,3,15,14,ink)}
 ];
 [O,Y,F].forEach((who,i)=>Q.people[who].avatars.forEach((label,k)=>Q.portrait(label.slice(5),heads[i*3+k])));
 function part(g,xy,u,v,k,fill,edge,shine=false){
  const verts=xy.map(([x,y])=>[Math.round(x*k+u),Math.round(y*k+v)]);
  g.poly(fill,verts.flat());
  if(!edge)return;
  for(let i=0;i<verts.length;i++){
   const [x,y]=verts[i],[a,b]=verts[(i+1)%verts.length];
   if(shine&&Math.min(a,x)+Math.min(y,b)>0&&k>7){
    const mx=verts.reduce((n,t)=>n+t[0],0)/verts.length,my=verts.reduce((n,t)=>n+t[1],0)/verts.length;
    const dx=Math.sign(mx-(x+a)/2),dy=Math.sign(my-(y+b)/2);
    g.line(x+dx,y+dy,a+dx,b+dy,my>(y+b)/2?'#ffffff8a':'#4b245139')
   }
   g.line(x,y,a,b,edge)
  }
 }
 const size=(m,k=22)=>({k,x:128-make(m).w*k/2,y:81-make(m).h*k/2});
 function face(g,m,x,y,k){
  const {line:l,box:b,star:s,dot:d}=g;
  if(m===1){
   const a=x+k,v=y+2*k,r=k>=12?2:1;
   for(const sign of [-1,1]){
    b(a+sign*k*.35-r,v-r*2,r*2,r*2,ink);if(r>1)b(a+sign*k*.35-1,v-r*2,1,1,milk);
    if(k>8)for(let j=0;j<2;j++)l(a+sign*k*.53,v+4+j*3,a+sign*(k+5),v+1+7*j,milk)
   }
   b(a-r,v+1,r*2+1,r,ink);if(k>9)b(a,v+3,1,2,ink)
  }else if(m===2){
   const a=Math.round(x+1.38*k),v=Math.round(y+2.64*k),r=Math.max(1,Math.floor(k/4));
   d(a,v,r,r,milk);d(a-1,v,Math.max(1,r-2),Math.max(1,r-2),ink);if(k>8)b(a-2,v-1,1,1,milk)
  }else if(m===0){
   const a=x+2*k;
   l(a,y,a,y-k*.32,ink);g.poly(red,[a-1,y-k*.37,a-k*.68,y-k*.27,a-1,y-k*.08]);
   if(k>8)s(x+4*k,y+5*k,milk,3)
  }else if(k>7){b(x+k*4-7,y+1,4,3,'#e7b278');b(x+k*4-6,y,2,2,ink)}
 }
 function panorama(g,m){
  const {line:l,box:b,pt,star:s,wire:wire,dot:d,grad,glow}=g,night=m===1;
  if(m===2){
   grad(0,166,'#8ad6d5','#4174af','#343664','#242148');
   for(let i=0;i<12;i++)b(19*i+5,i%3,9+3*i%7,3,'#ffffff62');
   for(let i=0;i<9;i++)l(30*i,5,30*i-80,157,'#baf8ef14',5);
   for(let i=0;i<28;i++){
    const x=i%2?i*19%49:209+i*11%41,y=12+(i*31)%137,r=1+i%4;
    d(x,y,r,r,'#88dedf');d(x,y,r-1||1,r-1||1,'#4b74a7');pt(x-1,y-1,milk)
   }
   for(let i=0;i<23;i++){
    const x=i%2?i*29%69:190+i*7%66,h=10+i*11%42,col=['#347484','#52799c','#359092','#2b315a'][i%4];
    for(let n=0;n<h;n++)b(x+Math.sin(n/7)*4,167-n,3+n%2,1,col);
    d(x,165,3+i%9,4+i%5,ink)
   }
  }else if(m===3){
   grad(0,166,'#bd7062','#a45765','#7a4261');
   for(let i=0;i<32;i++)b((i*97)%71,i*7%166,123+i%51,1,'#ffd78f29');
   const {x,y,k}=size(m,32);
   for(let j=0;j<4;j++)b(x-9+2*j,y-9+2*j,4*k+19-4*j,4*k+19-4*j,[ink,'#ffe588','#b46845',deep][j]);
   for(let j=0;j<7;j++)b(x-5+19*j,y+4*k+6,8,1,milk);
   for(let i=0;i<2;i++){
    let a=i?210:16,v=i?102:18;
    b(a-1,v+1,32,39,ink);b(a,v,30,38,milk);
    for(let j=0;j<6;j++)b(a+4,v+8+4*j,21,1,'#dcc78b');
    l(a+8,v+10,a+21,v+23,red,2);l(a+10,v+20,a+17,v+13,red,2);b(a+7,v-2,12,6,'#eea967')
   }
   l(8,140,43,68,ink,6);l(9,141,44,69,'#fda462',4);l(9,141,44,69,'#ffd78b');
   d(227,32,11,11,ink);d(227,31,10,10,'#ce6944');d(227,31,5,5,gold);d(227,31,3,3,ink)
  }else{
   if(night)grad(0,166,'#282759','#605499','#c982a3','#fad484');
   else grad(0,166,'#6668b5','#dc99bb','#ffd695');
   const X=night?210:36,Y=night?26:74;
   glow(X,Y,36,'#fff6ac5c');d(X,Y,night?10:15,night?10:15,milk);
   if(night)d(X-4,Y-4,9,9,'#514786');
   for(let j=0;j<26;j++)pt(3+67*j%248,2+13*j%78,milk);
   [[16,47],[56,18],[203,60],[237,12]].forEach(([x,y],n)=>s(x,y,n%2?gold:milk,2));
   for(let i=0;i<23;i++){
    let x=i*12-5,y=99+(i*37)%22-(night?15:0);
    b(x,y,13,39,'#574875');b(x+1,y-3,6,4,'#574875');
    for(let r=0;r<6;r++)b(x+1+r%2*5,y+2+Math.floor(r/2)*8,3,4,(i+r)%3?'#3d3765':'#ffd87a')
   }
   if(night){
    wire(0,26,255,5,36,'#30254a');wire(0,31,255,11,31,'#30254a');
    b(25,13,3,128,ink);b(16,22,23,3,ink);b(20,19,4,4,ink);b(31,19,4,4,ink);
    b(0,139,256,27,ink);
    for(let i=-2;i<25;i++){let x=i*12;b(x,145,12,2,'#d99989');l(x,146,x-8,165,'#785883',2);l(x+1,146,x-7,165,'#b47986')}
    b(0,146,256,3,'#f3a47e');b(0,149,256,1,'#74547c')
   }else{
    grad(119,47,'#eaaa9d','#a279a6','#616298');
    for(let i=0;i<63;i++)b(i*79%245,120+i*17%46,i%21+2,1,i%4?'#7f65a68c':'#ffdcac');
    for(let i=0;i<9;i++)b(33-i*7%12,121+i*4,i*3%18+1,1,gold);
    for(let i=0;i<2;i++){let x=209+16*i;b(x,89-i*8,2,32+i*8,ink);b(x-3,90-i*8,8,4,gold);b(x-4,88-i*8,10,2,ink)}
    wire(209,98,226,90,6,ink);wire(226,90,255,81,9,ink)
   }
  }
 }

 function painted(g,m,row,x,y,k,crop){
  const board=make(m);
  if(crop){
   // 六色的预览稿把左耳和方脸合成同一色块。
   const base=[[0,0],[2,2],[1,3],[0,2]];
   part(g,base,x,y,k,cl[3],ink,true)
  }
  for(let i=0;i<7;i++){
   if(crop&&(i===3||i===5))continue;
   const piece=row?board.poses[i][row[i]]?.xy:board.sample[i];
   if(piece)part(g,piece,x,y,k,cl[i],deep,true)
  }
  if(!row||!row.includes(-1))face(g,m,x,y,k)
 }
 const spec=m=>size(m,m===3?32:22);
 function desk(c,m,row,preview,crop=false){
  const g=art(c,256,166),t=make(m),{x,y,k}=spec(m);
  panorama(g,m);
  if(row?.includes(-1)){
   for(const xy of t.sample)part(g,xy,x,y+3,k,'#151238','#151238');
   for(const xy of t.sample)part(g,xy,x,y,k,'#343264','#343264');
   for(let j=0;j<=t.w;j++)for(let i=0;i<=t.h;i++)g.box(x+j*k-1,y+i*k-1,2,2,'#ffefcba3')
  }
  painted(g,m,row,x,y,k,crop);
  if(preview?.pose){
   const {pose,i}=preview;
   part(g,pose.xy,x,y,k,cl[i]+'aa',milk);
   for(let j=0;j<pose.xy.length;j++){
    const [a,v]=pose.xy[j],[b,w]=pose.xy[(j+1)%pose.xy.length];
    const n=2*Math.max(Math.abs(b-a),Math.abs(v-w));
    for(let h=0;h<n;h++)g.box(x+k*(a+(b-a)*h/n)-1,y+k*(v+(w-v)*h/n)-1,3,3,gold);
    g.star(x+k*a,y+k*v,milk,3)
   }
   g.star(x+pose.cx*k,y+pose.cy*k,deep,3);g.star(x+pose.cx*k,y+pose.cy*k,milk,2)
  }else for(let j of [0,1,2])g.star(19+92*j,18+43*j,'#fff7be',j===1?2:3)
 }
 function tile(c,i){
  const g=art(c,26,19),p=polyAt(i);
  part(g,p,13-Math.max(...p.map(t=>t[0]))*3,10-Math.max(...p.map(t=>t[1]))*3,6,cl[i],deep,true)
 }
 const sayings=['空着的坐位，留给顺风。','今晚瓦上，少算一只。','借你的镜子，游到对岸。','放学了，先把耳朵收好。'];
 const inks=['海盐','晚霞','薄荷'];
 function strip(c,s,m){
  const g=art(c,234,42),{box:b,star:st,wire:w}=g;
  const [light,shade,mid]=[['#698ddd','#263663','#b4ddea'],['#f39c84','#793857','#fff3b1'],['#4ab4a1','#214964','#d9fdb3']][s.tint];
  g.grad(0,42,light,shade);
  for(let j=0;j<7;j++)b(3+j*35,3,10,1,mid);
  w(0,32,233,21,10,mid+'99');w(0,30,233,23,13,shade);
  for(let j=0;j<17;j++)g.pt(206+7*j%28,4+11*j%30,mid);
  for(let i=0;i<7;i++)b(211-i,9+i*3,3+i*2,2,cl[i]);
  st(197,12,milk);st(224,30,milk);st(8,28,milk);
  painted(g,m,s.album[m],m===3?12:11,m===3?7:6,m===3?7:5);
  for(let i=0;i<40;i+=4){b(0,i,2,2,milk);b(232,i,2,2,milk)}
 }
 const canv=(what,label,w=256,h=166)=>`<canvas data-tgm="${what}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}"></canvas>`;
 function badge(s,m){
  return `<div class="tgm-sig">${canv('sig'+m,titles[m]+' · '+inks[s.tint]+'色糖纸签名',234,42)}<span>${sayings[m]}</span></div>`
 }
 function placed(s){
  if(S.guest||s.tag<0)return '';
  return `<aside class="tgm-own"><small>我的糖纸签名 · 本机可见</small>${badge(s,s.tag)}
   <div class="choices">${a('tgmPlay','回图签社')} ${b('tgmTint','换底色')} ${b('tgmRemove','摘下来')}</div></aside>`
 }
 Q.tgmStamp=()=>!S.guest&&S.tasks.tgm?.tag>=0?placed(data()):'';
 Q.hasPaperSig=()=>!S.guest&&S.tasks.tgm?.tag>=0&&data().tag>=0;
 Q.covers.tgmFoil=()=>Q.coverCanvas('data-tgm="thumb"',256,166);
 Q.echoPlace(J,t=>t.tgm?.signed===true,'capSign-1','老贺把尺子送回图签社');
 Q.echoPlace(U,t=>!!t.tgm?.album?.[1],'bthIce-2','猫耳朵终于从柜子底下出来了');
 Q.echoPlace(Y,t=>Array.isArray(t.tgm?.printed?.[1])&&t.tgm.printed[1].length===2,'tgmYard-3','操场两只猫，贴到一张相纸上了');
 Q.echoPlace(F,t=>!!t.tgm?.album?.[2],'tgmMirror-4','门口游来一条七色的鱼');
 const pressed=ok=>`aria-pressed="${!!ok}"`;
 const disabled=ok=>ok?'disabled':'';
 const help=['三角帆要吃满风，先认清桅杆是哪条直边。','猫脸尖朝上，两枚小角一左一右。','有的鱼头在左，有的鱼尾巴在左，留意蓝板的正反。','先找两个大角，共用正中的一个尖。'];
 const ended=['一条白帆，刚好赶上小的那个喊开船。','两只耳朵都画进来了。','镜子前边游过一条，背后又多出一条。','铁盒合上了。看右上角，那颗牙大概没赢。'];
 const notices={
  stuck:'这里放得下，可余下的拼不满了。试试换位，或借根粉笔。',
  good:'这一片照着粉线放就好。',pick:'点一块空位试摆，描边的就是手里这一片。',
  moved:'换个位置。边上有星星的这片还在手上。',old:'退回上一步了。先前拼好的图还在签名夹里。',
  sole:'这一处空白只放得下一种摆法。',flat:'剩下的空位没有别的方向了。',
  take:'这一片又回到手上了。',start:'糖纸重新摊开，已经存进签名夹的画还在。',
  on:'挂好了。去论坛页尾和自己留过言的小屋看看。',off:'收下来了，随时可以再挂。',color:'底纸换了一张。'
 };
 function finish(m,row){
  if(m!==1)return ended[m];
  const t=make(m);
  if(t.poses[3][row[3]].y===3)return '这只的方块挪到了前腿。怪不得操场上要画两只！';
  return '和墙上那张一样，方脸和左耳当中有根线。'
 }
 function prints(s,m){
  if(!s.album[m])return '';
  return `<div class="tgm-slip">
   <small>分缝照 · ${s.printed[m].length} / ${limits[m]}　同形换色只收一张。点小样复原。</small>
   <div class="tgm-spread">${s.printed[m].map((r,i)=>`<button data-act="tgmLoad" data-val="${i}" title="放回第 ${i+1} 张" aria-label="放回第 ${i+1} 张${titles[m]}分缝照">${canv('s'+m+i,titles[m]+'第'+(i+1)+'种')}</button>`).join('')}</div>
   ${m===1&&s.printed[1].length===2?a('tgmYard-3','去操场看两只猫合照'):''}
  </div>`
 }
 function board(s,note=''){
  const m=s.m,d=s.boards[m],v=options(m,d),n=v.slots.filter(k=>k>=0).length;
  const can=v.i>=0,who=cut[v.i],label=can?`${titles[m]}，${n} 片已摆。手持${who}，预览${v.j+1}。按左右键换位置，回车放下。`:titles[m]+'已经拼好';
  const action=(key,name,falsy=false)=>b('tgm'+key,name,'',key==='Drop'?'primary':'tool',disabled(falsy)+(key==='Next'||key==='Prev'?' aria-label="'+(key==='Next'?'下一个位置':'上一个位置')+'"':''));
  return `<section class="tgm" aria-label="图签社的七巧板">
   <div class="tgm-tabs">${titles.map((name,i)=>b('tgmMode',(s.album[i]?'★ ':'')+name,i,'tool',pressed(m===i))).join('')}</div>
   <div class="tgm-stage">
   <div class="tgm-mat">${can?`<button type="button" class="tgm-board" data-act="tgmMat" aria-label="${label}">${canv('table',label)}</button>`:canv('table',label)}</div>
   <div class="tgm-buttons">
    <div class="tgm-counter"><b>${can?who:'收工啦'}</b>　${n} / 7</div>
    <div class="tgm-tiles">${cut.map((name,i)=>`<button type="button" title="${(v.slots[i]===-1?'选择':'取回')+name}" data-act="tgmPick" data-val="${i}" aria-label="${(v.slots[i]===-1?'选择':'取回')+name}" ${pressed(v.i===i)} class="${v.slots[i]===-1?'':'tgm-used'}">${canv('p'+i,name,26,19)}<span>${v.slots[i]===-1?i+1:'✓'}</span></button>`).join('')}</div>
    ${can?`<div class="tgm-step">${action('Prev','◀')}<span>${v.j+1} / ${v.next.length} 处</span>${action('Next','▶')}</div>
     <div class="tgm-key">${action('Turn','转一转',v.i===3)}${v.i===4?action('Flip','翻面'):''}${action('Drop','放下')}${action('Help','借粉笔')}</div>`:''}
    <div class="tgm-key">${action('Undo','撤销',!d.undo.length)}${n?action('Clear','重拼'):''}</div>
    <div class="tgm-line" role="status">${notices[note]||(can?help[m]:finish(m,v.slots))}</div>
   </div></div>
   ${can?'<small>点图试摆，点 ✓ 拿回。也能用左右键换位，回车放下，数字 1–7 拿板。</small>':''}
   ${s.album[m]?`<div class="tgm-print"><b>签名夹 · ${titles[m]}　${inks[s.tint]}色</b>${badge(s,m)}${prints(s,m)}
    <div class="choices">${b('tgmTint','换底色')}${s.tag===m?b('tgmRemove','摘下来'):b('tgmWear','挂作签名','','primary')}
     ${s.tag===m?b('tgmLook','去论坛看成品'):''}${a(['tgmWater-4','tgmFoil','tgmMirror-4','tgmBox-9'][m],['听开船的故事','回去找那条缝','到镜子前看看','找找牙印'][m])}</div>
     ${S.tasks.cap?.sig?'<small>挂上糖纸会收起小电影，摘下后可以接着放。</small>':''}
     </div>`:''}
   </section>`
 }
 function block(r){
  if(r.id==='tgmFoil')return `<figure class="tgm-frame">${canv('thumb','旧图里的猫脸和左耳同色')}<figcaption>2007 · 论坛缩略图　${b('tgmPeek','翻看七色原图')}</figcaption><small role="status">左边那只耳朵和脸，是一整块吗？</small></figure>`;
  if(r.id==='tgmPlay')return S.guest?`<figure class="tgm-frame">${canv('boat','图签社的白帆')}<figcaption>白帆样片 · 校对席留有七块糖纸。</figcaption></figure>`:board(data());
  if(S.guest||!S.tasks.tgm)return '';
  const z=S.tasks.tgm;
  if(r.id==='tgmYard-3'&&z.printed?.[1]?.length===2){
   const q=data();
   if(q.printed[1].length===2)return `<aside class="tgm-mail"><b>一寸粉笔　${Q.postDate(q.pairDay)}</b>　你看，尾巴没换地方。换了座位的是那张方脸。
    <div class="tgm-two">${canv('s10','第一张瓦猫分缝照')}${canv('s11','另一张瓦猫分缝照')}</div>${a('tgmPlay','也借我那张白帆的')}</aside>`
  }
  if(r.id==='capSign-1'&&z.signed)return `<aside class="tgm-mail"><b>三号机　${Q.postDate(z.signedDay)}</b>　老贺把尺给我了，说明天自己量。刚把它翻过来，背面贴着你那条糖纸的样子。${a('tgmPlay','再拼一条')}</aside>`;
  if(r.id==='bthIce-2'&&z.album?.[1])return `<aside class="tgm-mail"><b>冰柜勺　${Q.postDate(z.days?.[1])}</b>　看过你拼的七块了。给前排小字放个心，透明那把还给你爸，猫耳朵记得留在猫头上。${a('tgmFoil','去看耳朵')}</aside>`;
  if(r.id==='tgmMirror-4'&&z.album?.[2])return `<aside class="tgm-mail"><b>鱼骨梳　${Q.postDate(z.days?.[2])}</b>　新来的有七色。拿镜子照我自己的时候，它在背后吐了三个泡泡。${a('tgmPlay','把小鱼放回纸上')}</aside>`;
  return ''
 }

 function display(s,key,val,note){
  S.tasks.tgm=s;
  const prev=paper.querySelector('.tgm');
  if(!prev){
   refresh();notify(notices[note]||'图签纸好了。');return
  }
  const was=prev.getBoundingClientRect().top;
  prev.outerHTML=board(s,note);const next=paper.querySelector('.tgm');hydrate(next);
  const btn=(k,v)=>[...next.querySelectorAll('button:not([disabled])')].find(el=>el.dataset.act===k&&(v===undefined||el.dataset.val===String(v)));
  const active=btn(key,val)||btn('tgmDrop')||btn('tgmWear')||btn('tgmLook')||btn('tgmNext');
  paper.scrollTop+=next.getBoundingClientRect().top-was;
  const mat=next.querySelector('.tgm-stage'),box=mat.getBoundingClientRect(),tray=paper.getBoundingClientRect();
  if(!['tgmWear','tgmRemove','tgmLook','tgmTint'].includes(key)){
   if(box.height<tray.height-8&&(box.top<=tray.top||box.bottom>tray.bottom))paper.scrollTop+=box.top-tray.top-4
  }
  if(active){
   active.focus({preventScroll:true});
   const r=active.getBoundingClientRect();if(r.y<tray.y||r.bottom>tray.bottom)active.scrollIntoView({block:'nearest'})
  }
  persist()
 }
 function hydrate(el){
  let s;
  const st=()=>s||=data();
  for(const c of el.querySelectorAll('[data-tgm]')){
   const id=c.dataset.tgm;
   if(id==='thumb')desk(c,1,null,null,true);
   else if(id==='boat')desk(c,0,null);
   else if(id==='table'){
    const t=st(),m=t.m,b=t.boards[m];
    desk(c,m,b.slots,options(m,b))
   }else if(/^s[0-3][0-7]$/.test(id))desk(c,+id[1],st().printed[+id[1]][+id[2]]);
   else if(id.startsWith('sig'))strip(c,st(),+id.slice(3));
   else if(/^p[0-6]$/.test(id))tile(c,+id[1])
  }
  const zone=el.matches?.('.tgm')?el:el.querySelector('.tgm');
  if(!zone||S.guest)return;
  const mat=zone.querySelector('.tgm-board');
  if(mat)mat.onclick=e=>{
   if(e.detail===0){mat.dataset.val='';return}
   const r=mat.querySelector('canvas').getBoundingClientRect(),t=st(),m=t.m,b=t.boards[m],v=options(m,b),{k,x,y}=spec(m);
   const a=((e.clientX-r.left)*256/r.width-x)/k,h=((e.clientY-r.top)*166/r.height-y)/k;
   let cost=Infinity,step=0;
   v.next.forEach((p,j)=>{
    const d=(p.cx-a)**2+(p.cy-h)**2+(v.pose.r!==p.r ? .32:0)+(v.pose.f!==p.f ? .25:0);
    if(d<cost){step=j;cost=d}
   });
   mat.dataset.val=String(step)
  };
  zone.onkeydown=e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
   const key={ArrowLeft:'Prev',ArrowRight:'Next',ArrowUp:'Turn',ArrowDown:'Flip'}[e.key];
   const hit=key?zone.querySelector('[data-act="tgm'+key+'"]'):/^[1-7]$/.test(e.key)?zone.querySelector('[data-act=tgmPick][data-val="'+(Number(e.key)-1)+'"]'):null;
   if(hit&&!hit.disabled){e.preventDefault();e.stopPropagation();hit.click();paper.querySelector('.tgm-board')?.focus({preventScroll:true})}
  }
 }
 function action(key,val,btn){
  if(!key.startsWith('tgm'))return false;
  if(key==='tgmPeek'){
   const fig=btn.closest('.tgm-frame'),now=btn.getAttribute('aria-pressed')!=='true',cap=fig.querySelector('canvas');
   btn.setAttribute('aria-pressed',String(now));btn.textContent=now?'看六色小图':'翻看七色原图';
   cap.setAttribute('aria-label',now?'左耳粉色，与方脸之间有道线。':'紫色的左耳和紫脸连在一起。');
   desk(cap,1,null,null,!now);
   fig.querySelector('small').textContent=now?'2023 读盘 · 粉色的耳朵，紫色的方脸。那条缝还在。':'左边那只耳朵和脸，是一整块吗？';
   return true
  }
  if(S.guest)return true;
  const s=data(),m=s.m,d=s.boards[m],v=options(m,d),j=Number(val);
  let note='';
  const move=dir=>{d.step=(v.j+v.next.length+dir)%v.next.length;note=v.next.length===1?'sole':'moved'};
  switch(key){
   case 'tgmMode':s.m=num(j,3);break;
   case 'tgmMat':if(val!==''){d.step=num(j,v.next.length-1);note='moved';break}
    // 键盘点击画板，直接按当前白边放下。
   case 'tgmDrop':{
    if(v.i<0)return true;
    if(!v.can(v.pose)){note='stuck';break}
    keep(s,d.slots);d.slots[v.i]=v.pose.k;d.pick=Math.max(0,d.slots.indexOf(-1));d.step=0;
    if(!d.slots.includes(-1)){
     s.album[m]=[...d.slots];addPrint(s.printed[m],m,d.slots);
     if(m===1||m===2)s.days[m]??=Q.playerDay();
     if(m===1&&s.printed[1].length===2)s.pairDay??=Q.playerDay();
     Q.audio?.ping?.();key='tgmWear';val=''
    }
    break
   }
   case 'tgmPick':{
    if(num(j,6,-1)<0)return true;
    note='pick';
    if(d.slots[j]!==-1){keep(s,d.slots);d.slots[j]=-1;note='take'}
    d.pick=j;d.step=0;break
   }
   case 'tgmPrev':if(v.i>=0)move(-1);break;
   case 'tgmNext':if(v.i>=0)move(1);break;
   case 'tgmTurn':
   case 'tgmFlip':{
    if(!v.pose)break;
    const p=v.pose,turn=key==='tgmTurn',n=v.i===4?2:4;
    const choices=v.next.map((p,i)=>({...p,j:i})).filter(q=>turn?q.r!==p.r&&q.f===p.f:q.f!==p.f);
    if(!choices.length){note='flat';break}
    const diff=q=>((q.r+n-p.r)%n)*100+(q.cx-p.cx)**2+(q.cy-p.cy)**2;
    choices.sort((a,b)=>diff(a)-diff(b));d.step=choices[0].j;note='moved';break
   }
   case 'tgmHelp':if(v.i>=0){d.step=bestHint(m,v);note='good'}break;
   case 'tgmUndo':if(d.undo.length){
    const row=safe(m,d.undo.pop());d.pick=Math.max(0,row.findIndex((x,i)=>x===-1&&d.slots[i]!==-1));d.slots=row;d.step=0;note='old'
   }break;
   case 'tgmLoad':{
    const row=s.printed[m][num(j,7,-1)];if(!row)return true;
    keep(s,d.slots);s.album[m]=d.slots=row.slice();key='tgmWear';val='';break
   }
   case 'tgmClear':keep(s,d.slots);d.slots=empty();d.pick=0;d.step=0;note='start';break;
   case 'tgmWear':if(s.album[m]){s.tag=m;s.signedDay??=Q.playerDay();s.signed=true;note='on';key='tgmLook'}break;
   case 'tgmTint':s.tint=(s.tint+1)%3;note='color';break;
   case 'tgmRemove':s.tag=-1;note='off';break;
   case 'tgmLook':{
    go('tgmClub');const own=paper.querySelector('.tgm-own');own?.scrollIntoView({block:'center'});own?.querySelector('button')?.focus({preventScroll:true});persist();return true
   }
  }
  display(s,key,val,note);return true
 }
 Q.paperSignPrint=()=>{
  if(S.guest)return;
  const s=data(),i=s.tag>=0?s.tag:s.album.findIndex(Boolean);
  if(i<0)return;
  const c=document.createElement('canvas');strip(c,s,i);return c
 };
 Q.modules.push({action,block,hydrate,tail(p){return p.site==='forum'&&p.id!=='tgmPlay'?Q.tgmStamp():''}})
})();
