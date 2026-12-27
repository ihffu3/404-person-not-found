// 西堤旱冰场。每过一根桩就记一笔，跑到一半关窗也能在原地穿回鞋。
(()=>{
 'use strict';
 const A='外八字',B='灯鞋',C='花护膝',D='风箱扣',T='电波糖',L='小茶船',F='半勺醋',M='小半卷',N='不踩踏板',H='鞋底朝天';
 function put(id,site,title,author,at,text,opts){
  Q.page(id,site,title,author,at,text,opts);
  return (who,at,text,links=[])=>Q.reply(id,who||author,at,text,{links})
 }
 const joint=(id,to,name)=>(Q.more[id]??=[]).push([to,name]);
 Q.people[A]={id:'rskRack',ico:'image',hobby:'给旧鞋配一样高的轮，练倒滑',online:'西堤开了路灯以后',sig:'不敢停，先冲我来。',friends:[B,C,D,N],avatars:['2007 枣红的鞋拔子','2012 磨小一边的轮','2019 蓝鞋架上的灯泡']};
 Q.people[B]={id:'rskLight',ico:'star',hobby:'画地上的反光，攒荧光条',online:'我妈喊收衣裳的时候',sig:'一只亮也行，夜里就知道哪只是左脚。',friends:[C,A,M,T],avatars:['2011 轮子里的月牙','2012 黄光的小尾巴','2022 旧旱冰鞋开花']};
 Q.people[C]={id:'rskKnee',ico:'ship',hobby:'给小辈扎辫子，自己学新花样',online:'摊上的汤卖光才来',sig:'扶手上谁的汗，我给擦了。',friends:[F,B,A,L],avatars:['2008 擀面杖上的围裙','2012 两朵歪菊花','2023 追着星光的鞋']};
 Q.doorbell.rskRack=['鞋带放松点。你脚底下还垫着我的收据。','怎么一只轮亮一只轮暗？','借出去的时候让他俩自己配的对。左脚吃荧光，右脚吃电。给它俩留一个晚上，说不定能商量好。','rskBulb-3','给轮子记一笔电费'];
 Q.doorbell.rskLight=['你的脚印等一等，我把灯关了看一眼。','有光吗？','有一点，橘色的。我把底板转过来，找到一小片糖纸。回去问了我妈，她说明天要碰见你，让你再来吃一颗。','rskFloor-4','把糖纸贴在栏杆上'];
 Q.doorbell.rskKnee=['你进来前滑了多远？我刚才从案板边一直出溜到这儿。','擦过地了？','粉落在拖鞋上了。别拿扫帚，我在地上走个八字，给你看上礼拜新学的。','rskClub-6','她这趟绕出了什么花'];
 const rack=put('rskRack','home','换了筐，就没两只肯站到一块','外八字','2007-06-02 16:20',
 '有人把小号鞋往大号筐里撂，扭头跑了。我的左脚都站着，右脚都躺着。裤脚挽到膝盖，在地上来回蹲了半个钟头，给我理出一双自己的凉鞋。',{skin:'star',tags:'旱冰场 租鞋 配对 鞋柜 西堤'});
 rack(N,'2007-06-02 16:37','我给你夹一对，拿那种晒大被子用的。老客夹蓝，头回来夹粉。');
 rack('','2007-06-02 17:15','昨天有个新手，走的时候两只夹子都还挂在裤腰上。');
 rack('','2009-08-13 20:46','架子做好了。我给每一层留了个空位，好叫小孩坐下去试。今天第一件存进去的东西是半个瓜。');
 rack(C,'2010-03-12 11:02','最低那层我坐着刚好。你说的先系一条腿，我先开始练了。');
 rack('','2010-03-12 11:18','系一只鞋。你腿别一块系进去。');
 rack('','2012-07-13 08:56','一大早去门边看，红色那筐瘪了。边上压得好齐，有双胳膊在这儿扶了一夜。',[['rskHalf','昨天门口一下挤了好几位']]);
 rack('','2019-07-18 17:55','架子顶上拧了只灯泡。装好一抬头，全是下班站在门前照镜子的。');
 rack(B,'2019-07-18 18:12','我以为是给你新换那颗牙照相。');
 rack('','2022-12-19 17:03','架子进屋，大风天不用追袜子了。上礼拜有位在门口朝我挥了半天手，叫我别动，他一直拿我当旗子看。');
 const light=put('rskLight','home','地上有个小钩跟着我跑',B,'2011-10-03 19:24',
 '我往左它往左，我把腿抬起来，它就到我妈裤脚上去了。爸把轮轴拧开，取出一截比指甲还窄的亮片。爸，这个能不能装回去？我的鞋成了两只黑的。',{skin:'sea',tags:'鞋灯 拆轮 反光条 月牙 轮轴'});
 light(A,'2011-10-03 19:49','拆到了里头那个垫片，带来我给你扣上。你爸左手那把钳子正好够着。');
 light('','2011-10-03 21:05','好。钳子留纸条了，他睡觉前会把全套工具带到床底下。');
 light('','2012-07-11 19:02','我妈让我明天戴一条会响的绳。左手系了一条不够，她说你不是还剩只手。');
 light(C,'2012-07-11 22:21','别系太紧。我得离你远一点才听得出是从哪头过来。');
 light('','2012-07-14 09:17','两只手腕各印了一圈边，圆得像是我刚钻过家里的下水管。');
 light('','2015-02-21 18:28','上完最后一节，教练喊换方向，跟我一起来的那位把凳子转了个面接着嗑瓜子。');
 light('','2019-07-20 00:13','借到一台可以把快门开很长的。回头一看，我妈的脚比我会画画。',[['rskFloor','她画的第一圈']]);
 light(M,'2019-07-20 12:25','里边有个结，刚好能当鼻尖。你要我给它描一副眼镜吗？');
 light('','2022-08-07 16:02','鞋底裂了，洗净挑反面朝墙，塞了一把土养小花。今天我爸过来，说要帮我翻一翻鞋垫。');
 const knee=put('rskKnee','home','面皮要摞宽一点，有人拿我当凳子',C,'2008-11-15 14:13',
 '把案板收拢坐一会儿，闺女滑到跟前，正好朝我腿上一坐。她假装看天，我假装不知道。过一会儿换了个方向，又来了。旁边摊子说还看不出来呀，她不会停。',{skin:'lemon',tags:'西堤夜市 馄饨摊 停车 轮滑'});
 knee(F,'2008-11-15 14:24','你得起来，勺子碰得响，我这儿不停有人来问是不是汤开了。');
 knee('','2008-11-15 15:00','学会停了再喊我。这孩子在我眼前滑了四圈，没一回让我看清脸。');
 knee('','2010-03-12 11:47','刚才自己试了只鞋。抬脚不算难，落地的时候地板先往前走了。');
 knee(B,'2011-11-03 20:15','答应人家的事还记不记得？星期四。');
 knee('','2012-07-12 14:40','记得。穿上长裤一出门，路边那只狗冲着我膝头的两朵菊花叫了半天。');
 knee('','2012-07-13 00:26','早上揉面不必喊我，今儿我睡里间，旁边还得给我让半张床出来。');
 knee('','2019-07-19 21:49','徒弟家的小孩跟我学打辫子的花样。他坐着，我滑一圈，回来就往里编三股。');
 knee('','2022-08-09 08:33','天气太闷。把两个护膝拆下来一个套在水壶上，一个借给喊开场的当话筒。');
 knee('','2023-07-31 18:11','下午上过一堂蛮好玩的课，每个人背后夹着个名字。老师绕两圈，念出你叫什么就下课。最后只剩我跟她。');
 const half=put('rskHalf','forum','昨天那半支舞，收摊以后接上了没有',T,'2012-07-13 08:24',
 '西堤卖馄饨的摊子，昨晚八点半。有位拉琴拉得好端端的，听见旁边拍了两下栏杆，忽然把琴合上了。要是嫌我离音箱太近，我下次站远点，别跟我客气。',{board:'栖川生活',tags:'旱冰 轮滑 舞曲 半首 手风琴 馄饨摊 电波糖',links:[['jukPair-7','昨天在这里问过一回']]});
 half(D,'2012-07-13 08:42','你有没有看见地上那只黄的？');
 half('','2012-07-13 08:45','放醋的壶？摊子收了才看见，壶嘴堵着一个小孩的塑料勺。');
 half(A,'2012-07-13 08:51','她看见的该是我那条线吧。我才漆的，鞋一蹭，袜子上都是。');
 half(B,'2012-07-13 09:05','我有一只亮黄的。当时我站在摊子跟前，眼睛往场子里看。');
 half('','2012-07-13 09:08','想起来了，场边头一个抓住栏杆的就是你！');
 half('半张谱','2012-07-13 10:22','从我这边听，先是啪、啪。隔了一阵又是咔啦咔啦，十来步又来一下。以为你们菜切得挺有劲。');
 half(F,'2012-07-13 10:30','那一阵大家都在外头，我们锅里只剩两片姜。');
 half(C,'2012-07-13 11:57','第二趟是我先叫她把手放下来的。那两个声音，离得远了才分得清。');
 half(D,'2012-07-13 12:02','我把后面的谱翻完了。折回来一看，绕过她们要费的那个劲，比拉一页还久。',[['rskLine','我跟档口借了张送餐单']]);
 half('','2012-07-13 12:11','成。下个星期四我还来坐，养一养耳朵。');
 half(B,'2019-07-20 00:34','那时候我们两个离得多远，昨晚有人给量出来了。',[['rskFloor','地上两条光']]);
 half('','2022-08-11 18:22','新来的小朋友连我的座位都画进去了。锅边拿只黄壶的就是我。',[['rskRink','借双轮子上场']]);
 const line=put('rskLine','radio','点了两盘馄饨，一盘顺时针',D,'2012-07-13 11:43',
 '背面补了几笔，画的是这星期四西堤的地。A 是摊子，B 是我坐的地方。舞曲要在这儿停一下。我旁边有人一直在数，三四、三四，每数一次还把勺把在桌边敲两下。',{tags:'西堤 乐谱 送餐单 舞池 两下 接着拉',detail:'临时小节目　7 月 12 日晚\n一、小孩子开场。\n二、借一只手风琴。琴和人一起归还。\n三、靠墙这一排给大人。隔壁举手的时候请收声。\n四、刚才没拉完的留给散场。',links:[['jukKey-5','我爸那天也在摊上']]});
 line(L,'2012-07-13 12:04','我敲我敲。我嫌收摊收得太快，还有人没跟上呢。');
 line('','2012-07-13 12:19','你后来还朝我使眼色，莫非是等我进拍子？');
 line(L,'2012-07-13 12:25','有只鞋朝你去了，让你让一下。');
 line(T,'2012-07-13 14:23','这个写顺时针的单子是谁下的，认识吗？');
 line(F,'2012-07-13 18:28','左手收钱，右手下面，顺着收完一圈，碰见就能吃。');
 line(B,'2012-07-13 18:49','一大一小两个碗吧。我俩在最里边，头一回叫我妈她还不肯走。');
 line('','2012-07-13 19:01','我快饿死，半页曲子我一口气就拉完了。灯要关了，你俩倒好，回来问能再加一圈吗。');
 line(C,'2012-07-15 08:24','就让他歇会儿。我来给你们拍一段节拍。');
 const post=put('rskOrder','forum','求购左脚一只，三十七码，响不响没关系',B,'2013-05-04 15:17',
 '去年买的右脚还很新，左脚底下的铁架动了，师傅看过让我别再穿。这一款店里都找不到。谁有坏了右脚的，正好合一对。',{board:'跳蚤市场',tags:'二手旱冰鞋 轮滑鞋 左右脚 双排 装电池 修鞋',links:[['rskLight','我这双鞋还挺亮的']]});
 post(H,'2013-05-04 15:31','说得我有点心动。我家两只都在，纸壳盒子坏了一头，打开一看，哪头就少一只。');
 post(A,'2013-05-04 16:24','昨天说要收你的右脚，是替别人收。有一位正好想留一双给徒弟。');
 post('','2013-05-04 16:47','报个数，徒弟一共有几只脚？');
 post(A,'2013-05-04 17:07','她比别的人还多两只。前两只扶着杆子，后两只才穿鞋。');
 post(C,'2013-05-04 19:35','听出来了，你们等着。');
 post('','2013-05-05 09:11','早上我妈背着包来接我，包里两只全是左脚，穿上才知道这家店换名字搬到什么地方去了。');
 post(H,'2013-05-05 10:52','我这双盒子你还要不要？');
 post('','2013-05-05 12:16','要！正愁怎么把多买的那只带回去换。');
 post('','2022-08-07 16:13','老帖留一下。那只坏的现在大概有三片叶子了。',[['rskLight-8','露台上翻了个身']]);


 const bulb=put('rskBulb','room','西堤鞋架失物单 · 胶轮里面有星星',A,'2015-05-09 18:05',
 '蓝架上捡到的，鞋带上别着半张演出证。问过主人，她说在楼上给人梳头，先拿出来给孩子们看一会儿。天黑关灯，拉一下后带，墙上有一颗小星星。',{tags:'西堤 失物招领 滑轮 旱冰鞋 星光 灯鞋',detail:'登记　05 月 09 日　17:30　借用一双\n领取　同日　20:14　原主带小朋友试了一圈后穿回。原架留有空电池盒一只。',links:[['rskKnee','她给谁梳头？']]});
 bulb(C,'2015-05-09 18:44','我再一会儿下来。小朋友说得在后脑勺扎一排能摇的。');
 bulb('三号机','2015-05-09 19:08','借来摆我电脑边上整一夜，能把星星留下来吗？');
 bulb(B,'2015-05-09 19:17','那你第二天可得交电费了。一粒糖一颗星。打哈欠的时候算你便宜点。');
 bulb('','2015-05-09 19:21','有人过来交了两块。仓库那台电扇给我左右上下各打了个影，两块糖可能不够用。');
 bulb(C,'2015-05-09 20:23','带人走了一趟。她后脑勺那排东西从灯箱上挂下来，一眼就认出来自己的鞋。');
 bulb('','2018-05-12 17:59','小朋友自己用纸折了五角的灯。开门前我点一点，关门后我给它摘下来。');
 bulb('三号机','2019-07-19 18:00','我过来看看，顺便给你们那颗星带两粒糖。');
 const floor=put('rskFloor','pic','十秒钟的地板，光是顺着谁走的',B,'2019-07-19 22:17',
 '黄的走在前头，白的慢慢兜到外边。有人说白色那双在追我，滑到跟前要摔，才伸手去拽。我留着原片，麻烦谁替我看看我俩到底差多远。',{tags:'旱冰场 轮滑 轨迹 光绘 慢门 西堤 两条光 长曝光',detail:'架在三脚架上，镜头朝西，门在右方。曝光 10 秒，十七毫米，F9。栏杆正中段包了一圈糖纸，两盏灯投在上头的影子是并排的。',links:[['rskHalf-8','七年前就听见她说先把手放开'],['rskLight-6','我留下来的一小段'] ]});
 floor(M,'2019-07-19 22:24','原片给我。这两只鞋之间，伸开三把大伞都碰不到。');
 floor('','2019-07-19 22:31','我也是这么说的。有人说是我后来跑太快。');
 floor(N,'2019-07-19 22:40','白的每两步靠近一下，两步再远一点。我骑车教人的时候，也爱这么走。');
 floor(C,'2019-07-19 22:58','你把中间那根栏杆上的糖纸还我。等你往我这边再滑一次，我给你粘个尾巴。');
 floor('','2019-07-19 23:03','我先去拿。回来告诉你刚才掉在右手那颗糖被谁踩碎了。');
 floor(A,'2019-07-20 09:11','最外头那一圈我拿皮尺绕过。两尺多出来一点的是你的鞋带。');
 floor(M,'2019-07-20 11:24','刚才跟修片子的同学看过，白的有两个把手，连影子都是笑着的。');
 floor('','2019-07-21 19:40','我让他把这一段也发出来了。',[['rskRail','伸手想抓住什么']]);
 const rail=put('rskRail','dv','把三脚架再抬高一寸，能看见她手上那个碗',M,'2019-07-21 19:12',
 '来收碗的兜着一圈白光。我喊小心，她空出一只手跟我挥了挥。把画面暂停，碗底对着我的镜头，背后有两颗扣子，咔啦咔啦响。',{tags:'旱冰 慢镜头 练习 铁碗 扣子 套绳',links:[['rskFloor','黄白两圈光'],['jukShoe-7','那年给封面拍鞋'] ]});
 rail(B,'2019-07-21 19:21','哪有那么大的碗！我们家只有装票子的那只这么大。');
 rail(M,'2019-07-21 19:28','你别动，我给你看放大的。');
 rail(C,'2019-07-21 19:34','帮我把后面那两颗扣子拍牢，等哪天磨掉了好跟卖针线的讲。');
 rail(F,'2019-07-21 20:18','我来认领，前一阵让她敲扁了一个，正好当托盘，放下去就能立住。');
 rail(T,'2019-07-21 22:26','咔啦咔啦。是这个声音！我那天一直以为摊上有人在备第二天的咸菜。');
 rail(C,'2019-07-22 08:08','那天是她带我。七年够我把这几步学会了。');
 rail(B,'2019-07-22 10:55','我妈我可以作证，最厉害那回倒着滑出场，袜子是干的，裤腿不小心进了水。');
 rail('','2019-07-22 11:06','再去拍的时候把我那一截也拍下来吧，我还是只会倒着走。');
 const club=put('rskClub','forum','星期四空五个名额，年纪比孩子大的请举手',C,'2019-08-01 08:45',
 '小的在中间直溜溜地转，大的沿外圈慢慢来。来一个人，我就学一个名字。有个规矩，领你的那个要面朝你滑，眼睛只能往你这边看。别紧张，能伸手我就够得着。',{board:'同城约伴',tags:'成人班 毕业典礼 新手 旱冰场 老年 大人 轮滑 领滑',links:[['rskRack','借鞋去外八字家'],['rskRail-6','我练了多久'] ]});
 club(T,'2019-08-01 08:57','我报名。我能跟车同时出发，骑到我家楼下就慢了，能学会转弯吗？');
 club('','2019-08-01 09:21','你从哪边来？贴着那一道黄线就能过来。');
 club(F,'2019-08-01 10:13','能跟这个班借走两只手吗？我晚上一个人收拾不过来。');
 club(L,'2019-08-01 10:26','我来，围裙上先给我缝一个装鞋的兜，我老担心一忙就忘了。');
 club(A,'2019-08-01 15:55','五个名额，一人带来一位，给小茶船留一位。她不爱穿人家穿过的鞋，自己来配了两回。');
 club('','2019-08-02 06:19','头一次上课，所有人一块儿滑了个大大的“人”。算我一笔，算他们一捺，收笔的时候都到桌边了。');
 club(T,'2019-08-02 07:22','经过桌子我也没把那壶醋扫下来。现在可以带我往回滑了吗？');
 club('','2021-10-09 09:52','今晚穿平底鞋。我们先把滑过的路线描出来，叫孩子们拿去上微机课。');
 club(B,'2022-08-11 16:30','老师给我一张光盘，问我能不能把当年学第一回的也放进去。我要留一圈给新生。',[['rskRink','现在可以借鞋了']]);
 const slip=put('rskSlip','press','星期四晚上，大人们也有毕业照',T,'2022-08-13 09:35',
 '看台下摆过一排椅子，给放学后等孩子的人。西堤托管班试着换了一次位置，让来接人的大人站进去，孩子们在外圈带他们走。十年过去，凳子还在，坐的人越来越少。',{tags:'轮滑夜校 旱冰场 毕业照 接孩子 西堤 夜场',detail:'栖川晚报　街角一课\n“叫别人先走，我才听见自己的轮子。”花护膝说。第一次下场，手掌上扎着四根细刺，坐在摊前一根根挑。那是紧紧抓木栏杆留下的。隔夜她找来一摞砂纸，把常去的那个角来回磨了三遍。后来那里有一块很浅的凹，夜里年轻人滑过去，把水壶放进去歇脚。\n通讯员　电波糖',links:[['rskClub','当时怎么报名'],['rskHalf','我蹲在摊边的那一晚'],['rskRink','电脑教室里的留影']]});
 slip('向晚','2022-08-13 10:02','校稿的同学睡着了吗？本版通讯员的名字，签在毕业名单倒数第二排。');
 slip('','2022-08-13 10:10','我往树荫里躲了躲。拍照的人站镜头后面，要不我们还得加一个位置。');
 slip(M,'2022-08-13 10:37','待会儿我拿双空鞋摆桌边。把照片一洗，我也在了。');
 slip(B,'2022-08-13 14:01','那块凹以前归我。抹上水，一抬头就是月亮。');
 slip(C,'2022-08-13 14:42','说了给你留着就留着。别再往里头倒橘子水就行，过去我一直以为那圈蚂蚁是来吃木头的。');
 slip(A,'2022-08-14 17:50','只找到一张空椅子，有位坐在靠背上，旁边搁着她手里的鞋。');
 slip('','2022-08-15 08:29','今天去看，椅子上多一块小牌，“有点累”。我往下一坐，正好给它挡住了。');
 const rink=put('rskRink','forum','穿上双排鞋，西堤旱冰场还亮着',B,'2022-08-11 14:50',
 '机房暑期班，借用西堤那一晚的三排灯。领滑的人倒着走，你朝亮着的拱门过来。第一圈慢慢来，我兜里有几颗糖，滑到了分给你。',{board:'小游戏',tags:'滑旱冰 旱冰场 旱冰鞋 早冰场 溜冰场 遛冰场 轮滑 轮滑鞋 论滑 滑轮 双排鞋 绕桩 滑冰 旱冰 旱冰夜场 滑旱兵',links:[['rskHalf','那晚谁让琴停了'],['rskFloor','黄白两道光'],['rskClub-6','老师写了一个人字']]});
 rink(A,'2022-08-11 15:09','租鞋的还没开门，一排小孩蹲在门外等我。你上回教给他们的这一圈，说下回要带我一起滑。');
 rink(N,'2022-08-11 16:02','我在里头试了个大转弯。旁边的同学立起来扶我的椅背。');
 rink(C,'2022-08-11 17:03','我选黄色的这双，轮子在灯下一亮，用不着盯着自己的脚看了。');
 rink(T,'2022-08-11 17:58','朝我脸上画的那个点是痣吗？');
 rink('','2022-08-11 18:04','点了一下鼠标，没擦干净。要留吗？');
 rink(T,'2022-08-11 18:15','留，现场那一天有只小飞虫，就在这么个位置。');
 rink(D,'2022-08-12 12:28','还想排个露天的。我这边准备个老办法，拿粉笔在地上画。');
 rink(B,'2023-07-31 20:00','把去年没走完的带来。最后一圈，背后夹个名字。叫一声你就毕业了。',[['rskKnee-8','给老师也贴一张']]);
 joint('jukPair-7','rskHalf','琴声断的那一晚，隔壁还有个旱冰场');
 joint('jukShoe-7','rskRail','八年以后，这双有轮子');
 joint('vcrTail-3','rskFloor','地上的两道光把我们绕进去了');
 joint('rskRail','rskRink','坐到第三排的小电脑前试一趟');
 joint('forum','rskRink','西堤夜场 · 今天谁陪你滑旱冰');
 joint('rskLine','rskRink','琴声停了，换你来带路');


 const ink='#231b44',cream='#fff5d7',aqua='#64eddf',blue='#5275ce',wine='#8c345d',red='#fc5b64',gold='#ffce62',orange='#d86140',leaf='#397c73',pink='#fe95b0';
 function rect(g,x,y,w,h,c){g.box(x,y,w,h,ink);g.box(x+1,y+1,w-2,h-2,c)}
 function wheel(g,x,y,r,c){
  g.dot(x,y,r,r,ink);g.dot(x,y,r-1,r-1,c);g.dot(x,y,r-3,r-3,ink);g.pt(x,y,gold);g.box(x-2,y-r+2,3,1,cream)
 }
 function boot(g,flower){
  const {box,dot,line,poly,star}=g;
  poly(ink,[5,6,16,6,18,13,27,16,29,19,29,23,4,23,4,16]);
  poly(flower?red:blue,[6,7,15,7,17,14,26,17,28,19,28,22,5,22,5,17]);
  box(4,6,13,3,cream);box(5,20,23,2,cream);box(7,23,18,1,gold);
  for(let i=0;i<3;i++)line(13+i*2,11+i*2,17+i*2,10+i*2,cream);
  star(10,15,gold,2);for(let x of [9,23])wheel(g,x,4,flower?aqua:gold);
  if(flower){
   for(const [x,y,c] of [[5,3,cream],[12,2,gold],[19,6,pink]]){line(11,7,x,y,leaf);dot(x,y,2,2,c);g.pt(x,y,orange)}
  }else{star(22,5,cream,3);star(27,8,gold,1)}
 }
 const portraits=[
  g=>{g.line(6,23,20,4,ink,5);g.line(7,24,21,5,wine,3);g.dot(7,24,5,5,ink);g.dot(7,24,4,4,red);g.box(5,22,2,2,cream);g.line(6,21,19,5,pink);rect(g,20,3,7,8,wine);g.box(22,5,3,3,cream)},
  g=>{wheel(g,13,16,11,red);wheel(g,22,20,7,blue);g.star(6,6,cream,2)},
  g=>{rect(g,2,13,28,16,blue);g.box(4,17,24,1,ink);g.box(4,23,24,1,ink);for(let i=0;i<3;i++){g.box(5+i*8,18,5,3,cream);g.box(4+i*8,20,6,2,i===1?gold:red)}g.line(16,0,16,5,ink,2);g.dot(16,9,6,5,ink);g.dot(16,8,5,5,gold);g.star(15,7,cream,2)},
  g=>{wheel(g,16,16,13,blue);g.dot(16,16,8,8,ink);g.dot(15,15,6,6,cream);g.dot(18,13,6,6,ink);g.star(20,14,gold,2)},
  g=>{g.line(2,3,12,9,ink,2);g.line(12,9,24,6,ink,2);g.dot(24,7,4,4,gold);g.line(24,9,17,19,wine,6);g.line(25,10,18,20,red,4);g.poly(gold,[18,21,4,30,8,19,14,16]);g.star(9,21,cream,2)},
  g=>boot(g,true),
  g=>{rect(g,5,7,21,21,cream);g.line(7,8,2,2,wine,2);g.line(23,8,29,1,wine,2);g.box(9,18,13,6,red);g.line(4,16,22,6,ink,6);g.line(5,17,23,7,'#ce764e',4);g.line(5,17,23,7,gold,1)},
  g=>{for(const [x,y,h] of [[9,12,blue],[21,19,leaf]]){rect(g,x-6,y-9,13,19,h);for(let i=0;i<6;i++)g.dot(x+Math.round(3*Math.cos(1.05*i)),y+Math.round(3*Math.sin(1.05*i)),2,2,cream);g.dot(x,y,2,2,gold)}},
  g=>boot(g,false)
 ];
 [A,B,C].forEach((who,i)=>Q.people[who].avatars.forEach((t,j)=>Q.portrait(t.slice(5),portraits[3*i+j])));
 function picture(c,seconds=10){
  const {grad,box,dot,line,pt,glow,star}=art(c,288,120);
  grad(0,120,'#151739','#524279','#211c45');
  for(let j=0;j<80;j++){const x=j*61%288,y=45-(j*29%23);
   box(x,y,14,48-y,'#201643');for(let k=0;k<3;k++)box(x+2+4*k,y+2,2,3,j%4===0?gold:'#a67794')
  }
  for(let i=0;i<8;i++){box(i*43,35,2,27,ink);box(i*43+1,35,1,24,'#ad81b5')}
  box(0,42,288,2,cream);box(0,49,288,1,orange);box(144,42,5,5,red);
  for(let i=0;i<28;i++)box((i*47)%288,55+i*23%65,10+i%18,1,'#9976bb43');
  for(let i=0;i<2;i++){
   const col=i?cream:gold;
   let prev=null;
   for(let step=0;step<=seconds*26;step++){
    const a=step/260*Math.PI*2-.6+i*.51;
    const x=144+(102+i*23)*Math.cos(a),y=77+(18+i*9)*Math.sin(a)+6*Math.sin(a*2);
    if(prev){
     line(prev.x,prev.y,x,y,col);
     line(prev.x,prev.y+3,x,y+3,col+'99');
     line(prev.x,prev.y+8,x,y+8,col+'33')
    }
    if(step%9===0)glow(x,y,6,col+'55');
    prev={x,y}
   }
   star(prev.x,prev.y,col,3);glow(prev.x,prev.y,10,col+'aa')
  }
  dot(206,13,6,6,cream);dot(203,11,6,6,'#252048');star(234,19,cream);pt(252,10,aqua)
 }
 Q.covers.rskFloor=()=>Q.coverCanvas('data-rsk-photo="10"',288,120);
 function backdrop(g,n){
  const {box,dot,line,grad,pt,wire,star,glow,poly}=g;
  const light=[aqua,gold,pink][n],mid=['#8853b2','#c16181','#4a4ca1'][n];
  grad(0,62,'#282454',mid,n===2?'#8c7fdd':'#ffad82');
  for(let i=0;i<51;i++)pt(i*73%300,(i*i*31+i*5)%34,i%2?cream:'#bebdea');
  glow(209,21,20,'#fbb2a768');dot(209,21,9,9,cream);
  if(n===2)dot(205,18,9,9,'#38387d');
  for(let i=0;i<22;i++){
   const x=i*15,y=41-((i*13+11)%18);
   box(x,y,16,64-y,'#473574');box(x+3,y-3,6,3,'#493575');box(x+1,y,14,1,'#d77ca0');
   for(let j=0;j<3;j++)for(let k=0;k<3;k++)box(x+2+5*k,y+3+j*5,3,2,((i+j*4)*7+k)%3?'#60538e':gold)
  }
  box(0,49,300,15,ink);box(0,49,300,3,'#765da0');
  wire(-4,-7,304,-7,21,ink);wire(-4,-14,304,-12,23,ink);
  for(let j=0;j<17;j++){let x=j*18+5,y=16-(x-150)**2/1130;box(x,y-2,1,3,ink);dot(x,y+1,2,2,j%2?gold:light);glow(x,y+1,6,light+'66')}
  for(let side of [0,1]){
   g.ctx.save();if(side){g.ctx.translate(300,0);g.ctx.scale(-1,1)}
   box(0,17,50,55,ink);box(0,20,48,26,'#6d365b');box(0,24,45,18,'#ffd888');
   for(let j=0;j<7;j++){box(j*8,15,8,10,j%2?red:'#fff1cb');dot(j*8+4,24,4,2,j%2?red:cream)}
   box(0,40,50,4,orange);box(0,41,49,1,gold);
   for(let i=0;i<6;i++){
    let x=4+18*i,y=31+Math.floor(i*4.3);
    dot(x,y,4,5,ink);dot(x,y+1,3,3,'#ffb992');box(x-5,y-3,10,3,ink);box(x-4,y+5,9,11,[red,blue,aqua,pink][i%4]);
    if(i===1&&side){pt(x,y+2,ink);rect(g,x+2,y+5,6,5,gold)}
   }
   for(let i=0;i<5;i++){let x=17+i*21,y=45+i*3;line(x,y,x,y+27,ink,3)}
   line(0,40,118,60,ink,4);line(0,41,119,61,cream);line(0,53,118,61,ink,3);
   g.ctx.restore()
  }
  grad(63,87,'#52396d','#544985','#292550');
  poly('#43336e',[0,99,108,63,192,63,299,99,299,150,0,150]);
  for(let lane=0;lane<3;lane++){
   const x=150+(lane-1)*26,X=150+(lane-1)*119;
   poly(lane===1?'#71568a':'#665491',[x-12,63,x+12,63,X+58,150,X-58,150])
  }
  for(let i=0;i<4;i++){
   const x=111+i*26,X=-29+i*119;
   line(x,63,X,150,ink,2);line(x+1,63,X+1,150,light)
  }
  for(let j=0;j<2;j++){
   const offset=j===0?0:299,sign=j?-1:1;
   line(110*sign+offset,60,offset,88,'#241d46',4);line(110*sign+offset,61,offset,89,gold,2);
   for(let i=0;i<9;i++){const x=offset+sign*13*i,y=87-i*3;box(x,y+6,4,3,light);box(x,y+10,4,8,'#f3eab235')}
  }
  for(let i=0;i<46;i++){const x=(i*43)%300,y=64+i*13%85;box(x,y,3+i%7,1,i%3?'#bdbdee48':'#f8aacc55')}
  star(230,13,cream,2)
 }


 const rounds=[
  {label:'初学场',stops:[1,0,1,2,1],tint:aqua,old:'jukPair-7',stamp:'两颗响扣',name:T,
   note:'你把声音领回来了。她把两颗扣子拴在手腕上，倒着滑给妈妈听。风箱扣一收琴，头一回没扶栏杆的人就跟上来了。'},
  {label:'双人场',stops:[0,2,2,1,0,1,2],tint:gold,old:'rskFloor-4',stamp:'橘子糖纸',name:C,
   note:'黄的是闺女，白的是我。拐过这一道，换我倒着滑给她看。我的手伸出去，给她手腕上系了多出来的一圈糖纸。'},
  {label:'毕业场',stops:[2,0,1,0,0,2,1,2,0],tint:pink,old:'jukShoe-7',stamp:'一寸毕业照',name:M,
   note:'这回拍得更窄。上下两双轮子，黄的和白的正好碰了一下。我洗了三份，第三份给你。鞋尖并一并，咱们算一排。'}
 ];
 const lanes=['左','中','右'];
 const layer=new WeakMap();
 function rider(g,x,y,t,n,near,tilt=0){
  const {box,dot,line,star,poly}=g;
  g.ctx.save();g.ctx.translate(Math.round(x),Math.round(y));
  const suit=near?[red,'#349fab','#8a6dd0'][n]:'#ffd25e',edge=near?[wine,'#305080','#523d82'][n]:orange;
  const sway=Math.sin(t*Math.PI*2),stride=Math.cos(t*Math.PI*2),lean=Math.round(tilt*5+sway*2),hip=Math.round(tilt*2);
  const bounce=Math.round(Math.abs(stride)*2);
  dot(0,0,16,3,'#261b4899');
  function joint(x,y,X,Y,d,col){line(x-Math.floor(d/2),y-Math.floor(d/2),X-Math.floor(d/2),Y-Math.floor(d/2),ink,d);
   line(x-Math.floor(d/2)+1,y-Math.floor(d/2)+1,X-Math.floor(d/2)+1,Y-Math.floor(d/2)+1,col,d-2)}
  for(let i of [-1,1]){
   const foot=Math.round(i*(6+Math.max(0,sway*i)*9)),knee=hip+Math.round(5*i+stride*3),fy=-5-Math.round(Math.max(0,stride*i)*4);
   joint(hip+3*i,-20+bounce,knee,-13,7,'#454d94');joint(knee,-13,foot,fy,5,cream);
   box(knee-2,-14,5,4,ink);box(knee-1,-13,3,2,edge);
   rect(g,foot-4,fy-2,9,5,suit);for(let side of [-2,2]){dot(foot+side,fy+3,2,2,ink);box(foot+side-1,fy+2,2,2,near?cream:gold)}
  }
  g.ctx.translate(lean,bounce);
  for(let i of [-1,1]){
   const up=Math.round(i*stride*3),k=i*15;
   joint(5*i,-30,i*10,-26+up,6,suit);joint(i*10,-26+up,k,-28+up,5,cream);dot(k,-28+up,2,2,'#ffb48c');
   if(!near){box(k-2,-32+up,1,4,red);dot(k,-33+up,2,2,gold)}
  }
  poly(ink,[-7,-33,6,-33,9,-29,6,-24,8,-18,-8,-18,-6,-24,-8,-29]);
  poly(suit,[-5,-32,5,-32,7,-29,4,-24,6,-19,-6,-19,-4,-24,-6,-29]);
  box(-6,-22,13,3,edge);box(-6,-21,13,1,cream);star(0,-27,cream,3);
  dot(0,-38,8,8,ink);dot(0,-38,6,6,near?'#44304b':'#ffbe99');
  if(!near){box(-4,-38,2,2,ink);box(2,-38,2,2,ink);box(-1,-35,3,1,wine)}
  if(!near){dot(-9,-39,3,3,ink);dot(8,-41,4,3,ink)}
  dot(0,-42,9,6,ink);dot(0,-42,8,5,suit);box(-8,-41,17,2,edge);box(-7,-43,15,1,cream);box(-4,-46,6,1,cream);box(-1,-43,3,3,cream);
  if(near){box(-3,-38,6,2,ink);box(-2,-38,4,1,gold)}
  g.ctx.restore()
 }
 function gate(g,z,n,open){
  const {box,dot,line,star,poly,glow}=g;
  const Y=Math.round(63+82*z),spacing=26+90*z;
  for(let i=0;i<3;i++){
   const x=Math.round(150+(i-1)*spacing),w=Math.round(8+22*z),h=14+Math.round(z*45);
   if(i===open){
    const lamp=rounds[n].tint;
    for(let sign of [-1,1]){
     const X=x+sign*w;box(X-2,Y-h,5,h,ink);box(X-1,Y-h,3,h-1,lamp);box(X-4,Y-2,9,3,ink);
     box(X-1,Y+1,2,6,lamp+'98');glow(X,Y-h,8,lamp+'77')
    }
    box(x-w-3,Y-h-4,w*2+7,7,ink);box(x-w-2,Y-h-3,2*w+5,5,lamp);
    for(let k=-w;k<=w;k+=5)box(x+k,Y-h-2,2,2,cream);
    dot(x,Y-h,7,7,ink);star(x,Y-h,cream,4);
    poly(lamp,[x-6,Y+1,x,Y-6,x+6,Y+1,x,Y-1]);box(x-1,Y+2,3,4,lamp)
   }else{
    const a=Math.round(w*.55),b=Math.round(h*.42);
    dot(x,Y,a+4,2,'#321e5bb3');poly(ink,[x-a,Y-1,x-1,Y-b,x+1,Y-b,x+a,Y-1]);poly(orange,[x-a+2,Y-2,x,Y-b+3,x+a-2,Y-2]);
    box(x-a-1,Y-3,a*2+3,3,ink);box(x-a,Y-2,a*2+1,1,red);
    box(x-Math.round(a*.52),Y-Math.round(b*.35)-2,Math.round(a*1.05),3,cream)
   }
  }
 }
 function scene(c,n,index,lane,phase=0,from=lane,pulse=0,stumble=false){
  const steps=rounds[n].stops,won=index>=steps.length;
  let layerInfo=layer.get(c);
  if(!layerInfo||layerInfo.n!==n){const bg=art(null,300,150),lead=art(null,48,56);backdrop(bg,n);rider(lead,24,51,.3,n,false);layerInfo={n,bg:bg.c,lead:lead.c,g:art(c,300,150)};layer.set(c,layerInfo)}
  const {g,bg}=layerInfo,{ctx,box,line,star,dot,glow}=g;
  ctx.drawImage(bg,0,0);
  const roll=1-(1-phase)**2,x=150+((from+(lane-from)*roll)-1)*99;
  for(let k=0;k<7;k++){
   const z=((k+phase)/7)**1.6,y=63+82*z;
   for(let sign of [-1,1])box(150+sign*(13+45*z)-1,y,3,1+Math.round(6*z),cream)
  }
  if(phase>0&&phase<.92)gate(g,.46+phase*.68,n,lane);
  if(!won)gate(g,phase>0?.12+phase*.34:.46,n,steps[index]);
  if(won){
   for(let k=1;k<43;k++){const a=k*67%290+5,b=k*47%92+17;box(a,b,k%3+1,3,[gold,aqua,pink][k%3]);if(k%8===0)star(a,b,cream,3)}
   glow(150,75,30,'#fcd1ab85');
   ctx.drawImage(layerInfo.lead,132,36,36,42);line(66,77,234,77,red,2);for(let i=0;i<24;i++)box(67+i*7,77,4,2,cream)
  }else{
   const tx=150+(steps[index]-1)*44;
   ctx.drawImage(layerInfo.lead,tx-12,31,24,28);
   for(let i=0;i<3;i++){const h=8-i*2;box(136+i*10,5,8,6,ink);box(137+i*10,6,6,4,i===steps[index]?gold:'#796ba2');if(i===steps[index])star(140+i*10,7,cream,h/4|0)}
  }
  for(let sign of [-1,1]){line(x+sign*6,136,x+sign*10-(lane-from)*(1-roll)*6,149,'#eadcedb0',2)}
  rider(g,x,140,phase*1.45+pulse,n,true,(lane-from)*Math.sin(phase*Math.PI)*.54);
  if(stumble){for(const h of [-18,-24,20]){dot(x+h,138,2,1,cream);star(x+h,131,gold,2)}}
 }


 const safe=(v,top=2,fall=0)=>Number.isInteger(v)&&v>=0&&v<=top?v:fall;
 function read(){
  const d=S.tasks.rsk||{},n=safe(d.n);
  return {n,at:rounds.map((r,i)=>safe(d.at?.[i],r.stops.length)),won:rounds.map((r,i)=>d.won?.[i]===true),
   best:rounds.map((r,i)=>safe(d.best?.[i],r.stops.length)),run:rounds.map((r,i)=>safe(d.run?.[i],r.stops.length))}
 }
 function save(d){S.tasks.rsk=d;persist()}
 rounds.forEach((r,n)=>Q.echoPlace(r.name,t=>t.rsk?.won?.[n]===true,r.old,r.stamp+' · 西堤旱冰场捎来的回话'));
 const reduced=()=>S.quiet||reduce;
 function image(n,pos){return `<canvas width="300" height="150" data-rsk="${n}" data-pos="${pos}" role="img" aria-label="西堤夜场 · ${rounds[n].label}，有三条灯道。"></canvas>`}
 function reward(r,n){
  return `<aside class="rsk-stamp">${image(n,r.stops.length)}<div><b>${r.name} · ${r.stamp}</b><p>${r.note}</p>${a('rskRink','回西堤，换双鞋再滑')}</div></aside>`
 }
 const banner=(n,pos)=>`<div class="rsk-sky">${image(n,pos)}<div class="rsk-bar" aria-hidden="true"><span></span></div></div>`;
 const choices=(d,n)=>rounds.map((r,i)=>b('rskClass',r.label+' '+d.at[i]+'/'+r.stops.length+(d.won[i]?' ★':''),i,'rsk-option',`aria-pressed="${i===n}"`)).join('');
 function tip(n,step){
  const col=rounds[n].stops[step];
  return col===undefined?'平稳到站。':'第 '+(step+1)+' 道门 · '+lanes[col]+'道亮着星星。'
 }
 function show(d){
  const {n,at,won,best}=d,r=rounds[n],pos=at[n],end=pos>=r.stops.length;
  const next=won.findIndex(v=>!v);
  return `<section class="rsk" aria-label="西堤旱冰场">
   <header><b>西堤旱冰场</b><span>星期四 · 借鞋处</span></header>
   <div class="rsk-route">${choices(d,n)}</div>
   ${banner(n,pos)}
   ${end?`<div class="rsk-win"><b>${r.stamp} · 最长连过 ${best[n]} 门</b><p>${['灯鞋在栏杆尽头接住你，解下了两根细绳。','花护膝换了个方向滑到前面，伸手递来一颗糖。','白光绕过黄光，兜了一圈回到你身边。小半卷按下快门。'][n]}</p>
    <div class="choices">${a(r.old,'翻回话 · '+r.name)}${next>=0?b('rskClass','去'+rounds[next].label,next,'rsk-key'):a('rskSlip','去晚报看毕业照') }${b('rskAgain','从头滑这圈','','rsk-key')}</div></div>`:
   `<div class="rsk-hint" role="status">${tip(n,pos)}</div>
    <div class="rsk-gates">${lanes.map((name,i)=>b('rskGo',name+'道 · '+(i+1),i,'rsk-key','aria-pressed="false"')).join('')}</div>
    <div class="rsk-controls">${reduced()?'':b('rskAuto','连着滑','','rsk-key','aria-pressed="false"')}
     <span class="rsk-runs">连过 ${d.run[n]} 门　·　最好 ${best[n]}</span></div>
    <div class="rsk-guide">朝亮灯的门滑，点左、中、右或在场内按 1、2、3。选错会停在门前。${reduced()?'慢慢来，不限时。':'按「连着滑」后每道门有两秒半选路，可以随时停。'}</div>`}
   ${won.some(Boolean)?`<div class="rsk-album">我的留影 ${rounds.map((row,i)=>won[i]?a(row.old,row.stamp):'').join(' ')}</div>`:''}
  </section>`
 }
 function block(r){
  if(r.id==='rskRink')return S.guest?`<div class="rsk"><header>西堤旱冰场　·　星期四夜场</header>${image(0,0)}</div>`:show(read());
  if(r.id==='rskFloor')return `<section class="rsk-pic"><canvas width="288" height="120" role="img" aria-label="慢门留下的黄白两道轮迹" data-rsk-photo="10"></canvas>
   <label>看前几秒 <input type="range" min="1" max="10" step="1" value="10" aria-label="慢门经过秒数"><output>10 秒</output></label>
   <p>黄光靠里，白光靠外。${a('rskRail','把机位抬高一点')}</p></section>`;
  const n=rounds.findIndex(v=>r.id===v.old);
  if(n>=0&&!S.guest&&read().won[n])return reward(rounds[n],n);
  return ''
 }
 let station;
 function quit(s=station){
  if(!s)return;
  cancelAnimationFrame(s.raf);s.raf=0;s.auto=false;s.moving=false;s.progress.style.width='0%';
  if(s.btn){s.btn.textContent='连着滑';s.btn.setAttribute('aria-pressed','false')}
 }
 function leave(){quit();station=null}
 function focus(sel,near=false){
  const el=paper.querySelector('.rsk '+sel);
  if(!el)return;
  el.focus({preventScroll:true});
  const rect=el.getBoundingClientRect(),vis=paper.getBoundingClientRect();
  if(near||rect.top<vis.top||rect.bottom>vis.bottom)el.scrollIntoView({block:'nearest'})
 }
 function printStep(s){
  const {d,keys,box,auto}=s,n=d.n;
  keys.forEach((key,i)=>key.setAttribute('aria-pressed',String(i===s.lane)));
  box.querySelector('.rsk-route').innerHTML=choices(d,n);
  box.querySelector('.rsk-runs').textContent='连过 '+d.run[n]+' 门　·　最好 '+d.best[n];
  s.hint.textContent=tip(n,d.at[n])+(auto?'　现在选的是'+lanes[s.lane]+'道。':'')
 }
 function paused(s){
  return s!==station||S.hidden||document.hidden||dlg.open||S.guest||here().id!=='rskRink'||!s.box.isConnected||reduced()
 }
 function halt(s){
  quit(s);
  if(s!==station||!s.box.isConnected)return;
  const {n,at}=s.d;
  if(at[n]===rounds[n].stops.length&&!S.hidden&&here().id==='rskRink'&&!dlg.open&&!S.guest){refresh();return}
  scene(s.canvas,n,at[n],s.lane);printStep(s);
  s.hint.textContent='扶稳了。'+tip(n,at[n])
 }
 function countdown(s){
  if(!s.auto)return;
  const start=performance.now();
  const run=now=>{
   if(paused(s)){halt(s);return}
   const q=(now-start)/2500;
   if(q>=1){s.raf=0;s.progress.style.width='0%';cross(s,s.lane);return}
   s.progress.style.width=(100-100*q)+'%';
   s.raf=requestAnimationFrame(run)
  };
  s.raf=requestAnimationFrame(run)
 }
 function cross(s,lane){
  const {d,canvas}=s,n=d.n,r=rounds[n],j=d.at[n],origin=s.lane;
  if(j===r.stops.length)return;
  if(s.moving){cancelAnimationFrame(s.raf);s.moving=false}
  s.lane=lane;
  if(lane!==r.stops[j]){
   quit(s);d.run[n]=0;save(d);printStep(s);
   scene(canvas,n,j,lane,0,lane,0,true);
   s.hint.textContent='鞋头挨上路桩，退半步。'+tip(n,j)+' 前面滑过的都算数。';return
  }
  d.run[n]++;d.best[n]=Math.max(d.best[n],d.run[n]);d.at[n]++;
  const end=d.at[n]===r.stops.length;
  if(end){
   const first=!d.won.some(Boolean);d.won[n]=true;save(d);quit(s);refresh();focus('.rsk-win [data-go]');notify(r.name+'在老帖上回了话。'+(first?'窗台边的抽屉里也添了留影。':''));return
  }
  save(d);printStep(s);
  if(reduced()){scene(canvas,n,j+1,lane);return}
  const start=performance.now();s.moving=true;
  const run=now=>{
   if(paused(s)){halt(s);return}
   const q=Math.min(1,Math.max(0,(now-start)/525));
   scene(canvas,n,j+1,lane,q,origin);
   if(q<1)s.raf=requestAnimationFrame(run);
   else{s.moving=false;s.raf=0;scene(canvas,n,j+1,lane);countdown(s)}
  };
  s.raf=requestAnimationFrame(run)
 }
 function goLane(v){
  const s=station;if(!s||s.box!==paper.querySelector('.rsk'))return;
  if(s.auto){
   s.lane=v;printStep(s);
   if(!s.moving)scene(s.canvas,s.d.n,s.d.at[s.d.n],v);
  }else cross(s,v)
 }
 function action(k,val){
  if(!k.startsWith('rsk')||S.guest||here().id!=='rskRink')return false;
  const s=station,d=read(),lane=safe(+val);
  if(k==='rskClass'||k==='rskAgain'){
   if(k==='rskAgain'){d.at[d.n]=0;d.run[d.n]=0}
   else d.n=lane;
   save(d);refresh();focus('[data-act="rskClass"][aria-pressed="true"]');return true
  }
  if(!s)return true;
  if(k==='rskGo'){goLane(lane);return true}
  if(k==='rskAuto'&&s.btn&&!reduced()){
   if(s.auto)halt(s);
   else{
    quit(s);s.auto=true;s.btn.textContent='先停一停';s.btn.setAttribute('aria-pressed','true');
    printStep(s);scene(s.canvas,d.n,d.at[d.n],s.lane);countdown(s)
   }
   return true
  }
  return false
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('canvas[data-rsk-photo]')){
   picture(c);
   const bar=c.closest('.rsk-pic')?.querySelector('input');
   if(bar)bar.oninput=()=>{picture(c,+bar.value);bar.nextElementSibling.textContent=bar.value+' 秒'}
  }
  for(const c of el.querySelectorAll('canvas[data-rsk]')){
   const n=+c.dataset.rsk,j=+c.dataset.pos,lane=rounds[n].stops[j-1]??1;
   scene(c,n,j,lane);
   const box=c.closest('.rsk');
   if(!box||!box.querySelector('.rsk-gates')||S.guest)continue;
   station={d:read(),box,canvas:c,keys:[...box.querySelectorAll('[data-act=rskGo]')],lane,btn:box.querySelector('[data-act=rskAuto]'),
    hint:box.querySelector('.rsk-hint'),progress:box.querySelector('.rsk-bar span'),auto:false,moving:false,raf:0};
   const s=station;
   s.keys[lane].setAttribute('aria-pressed','true');
   box.onkeydown=e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.repeat||s!==station)return;
    if(e.key==='Escape'&&s.auto){e.stopPropagation();e.preventDefault();halt(s);return}
    if(!/^[123]$/.test(e.key))return;
    const index=Number(e.key)-1;e.preventDefault();e.stopPropagation();
    s.keys[index].focus({preventScroll:true});goLane(index)
   }
  }
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&station)halt(station)});
 Q.modules.push({block,action,hydrate,leave})
})();