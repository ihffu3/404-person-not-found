// 周三的点歌卡。节目表和原卡沿用旧日期，回执按投进识字夹的日子落款。
(() => {
  'use strict';
  const page=(...v)=>Q.page(...v),say=(...v)=>Q.reply(...v);
  const connect=(from,to,title)=>(Q.more[from]??=[]).push([to,title]);
  connect('schedule','waniDesk','19:10 点歌本 · 周三那封信');
  connect('forum','waniBar','邻里闲聊 · 有人每周三给一条鱼点歌');
  connect('hutwaves-3','waniLog','周三的节目表夹在这里');
  connect('hutdad-2','waniAlbum','翻同一晚的宠物相册');
  connect('hutwaves-4','waniCard','那天写下的退卡记录');
  connect('radio','waniBar','听友问 · 那条鱼听得见吗？');

  page('waniTune','radio','晾衣绳，最后两声别剪','修琴佬','2012-07-13 09:18',
    '屋顶捡来的夹子拿开水烫了，一只声音脆，一只闷。我把它们夹在曲子末尾，晾了半宿，早上起来正好干。',{
      tags:'晾衣绳 凉衣绳 晒衣绳 橘色夹子 片尾 两拍 电台小样 修琴佬',
      links:[['weather','捡夹子那天，屋顶出了件事']]
    });
  say('waniTune','电波糖','2012-07-13 22:37','我的耳机可能坏了。右耳响完，左边又响了一下。');
  say('waniTune','修琴佬','2012-07-14 09:12','右手松一只，左手松一只。你把耳机调过来戴，就治好了。');
  say('waniTune','折耳朵','2012-07-14 18:08','把耳机分给同桌了，两个人都说只听到一声。');
  say('waniTune','水塔下','2012-07-18 21:18','今晚楼上有人晾被子，我跟着数到五，才想起你只捡回来俩。');
  say('waniTune','九号窗','2012-07-19 07:55','衬衫可以还我，夹子你留着吧。我没本事把它们晾得这么好听。');
  say('waniTune','电波糖','2012-11-07 23:56','收到张点这首的卡。还真有人专门叮嘱，两只夹子都要。');

  Q.people['蓝夹子']={
    id:'waniWash',ico:'star',sig:'浅色的衣裳先洗。',online:'夜里落闸前，周日晒好被子时',
    hobby:'留心口袋里洗不坏的小玩意',friends:['蚊香卷','修琴佬','电波糖'],
    avatars:['2012 衣架一只','2014 印歪的取衣牌','2023 两只夹子并排']
  };
  page('waniWash','home','南街洗衣店，口袋里的东西','蓝夹子','2012-11-03 20:52',
    '樟脑丸六颗，梧桐籽一把，玻璃弹珠两粒。柜台上都摆不下了。周三轮我收店，九点二十落闸，来认的朋友赶早。',{
      skin:'lemon',tags:'洗衣店 蓝夹子 失物 南街 周三 21:20 九点二十 落闸 收店'
    });
  say('waniWash','蚊香卷','2012-11-03 21:03','口袋里有只塑料小耗子不？猫坐在我大衣前面半天没挪过。');
  say('waniWash','蓝夹子','2012-11-04 10:11','领子一立，掉出来了。我拿个布兜送过去，别叫它见着我。');
  say('waniWash','蓝夹子','2012-11-07 21:11','挑最蓝的一只夹子夹在钥匙上，齿上磕掉一角。关灯摸一下就知道哪把开家门。');
  say('waniWash','九号窗','2012-11-08 07:59','我给取衣牌打个三角孔试试。昨天摸黑回家，揣回去一把开柜子的。');
  say('waniWash','蓝夹子','2013-03-14 20:54','查完店里的未接，十个有九个在九点四十二。我都爬完四层楼了，怎么接呀。');
  say('waniWash','电波糖','2014-08-21 00:13','怪我，一直挑播完那会儿拨。下次你来台里，柜台上叫我一声。');
  say('waniWash','蓝夹子','2023-08-16 17:41','旧店拆掉了，两粒弹珠还在，给桌前那只摇摇晃晃的笔筒压底。');

  page('waniAlbum','home','宠物相册 · 谁又把尾巴拍糊了','小鱼干爸','2013-03-13 20:49',
    '拍鱼的诀窍是先对准它要游去的地方。女儿照办，拍了一条清楚的水草。另两张连水都没有，她也要塞进这本相册。',{
      skin:'sea',tags:'宠物相册 金鱼 句号 黑点 小鱼干 鱼缸 文具盒 铅笔盒 鱼字卡 识字夹 点歌',
      links:[['hutdad','去我家看图标']]
    });
  say('waniAlbum','蚊香卷','2013-03-13 20:54','黑点儿都长在尾巴上了，它一转身，还有半边是白的。');
  say('waniAlbum','小鱼干爸','2013-03-13 20:56','给它起名字叫句号。小朋友说句号是在最末尾的。');
  say('waniAlbum','小光圈','2013-03-13 21:06','第二张怎么拍的？纸角折的地方能看见铅笔灰。');
  say('waniAlbum','小鱼干爸','2013-03-13 21:09','她不让我碰。她第一次把那个字写得四角都在格子里，拿蓝夹子夹上了。');
  say('waniAlbum','石头汤','2013-03-14 05:47','第三张我眼熟。这趟楼梯最下面两级该修了。');
  say('waniAlbum','小鱼干爸','2014-08-20 21:38','三张照片有两张贴进了识字夹。留下水里那个，一本相册它自己住。');
  say('waniAlbum','小鱼干','2023-08-17 16:23','爸把相册地址给我了。识字夹还开着，寄给那个字的旧卡片，我愿意收。');

  page('waniBar','forum','有人每周三都给一条鱼点歌','水塔下','2013-03-13 21:36',
    '排练回来路过南街，鱼缸边上摆了台收音机。主持人刚说完“给鱼”，它就拐了个弯。上礼拜也是它。给它听了多少回了？',{
      board:'邻里茶座',tags:'点歌 点鸽 点歌信 点歌的鱼 每周三给鱼点歌 每周三都给一条鱼点歌 金鱼 周三电台 夜班电台',
      links:[['waniTune','就是这首，两头都挺响']]
    });
  say('waniBar','蚊香卷','2013-03-13 21:39','它每天听见塑料袋都拐弯。你口袋里揣着宵夜吧？');
  say('waniBar','水塔下','2013-03-13 21:40','两只烧饼。一个半。');
  say('waniBar','折耳朵','2013-03-13 21:42','先说清，是“给鱼”还是“给余”？我后桌姓余，明天可不能闹笑话。');
  say('waniBar','电波糖','2013-03-13 21:48','水里游的这个字。我抄了今晚的点歌栏。',{links:[['waniLog','翻周三的值机簿']]});
  say('waniBar','小鱼干爸','2013-03-13 22:16','南街四楼那缸？我们家。鱼食袋叫她换成一个小铁罐了。',{links:[['waniAlbum','给你看一张没糊的']]});
  say('waniBar','水塔下','2013-03-13 22:22','四楼我得架个梯子才看得着。路口眼镜铺橱窗里也有一缸。');
  say('waniBar','折耳朵','2013-03-14 17:08','橱窗里是个电动景。你再等半分钟，它还从左边游回来。');
  say('waniBar','水塔下','2013-03-14 21:26','怪不得我手里的半个烧饼凉透了，它一个泡都不吐。');
  say('waniBar','电波糖','2014-08-20 22:32','周三盒子里的那张卡要还回去了。谁还记得它是哪年点的？',{links:[['waniCard','周三那只饭盒']]});

  page('waniLog','radio','周三值机簿 · 九点半前后','电波糖','2013-03-13 21:44',
    '今天报水位报快了，空出来十一秒。先把三张卡在桌上按顺序排开，还是照纸上的分秒放。谁要找曲名，按一下那行就行。',{
      tags:'时刻表 节目表 周三 值机簿 W17 W-17 晾衣绳 凉衣绳 电台 21:32 点歌 21:42 周三点歌',
      links:[['waniTune','曲子后面是谁弄的动静？'],['waniBar','听友在猜这个字']]
    });
  say('waniLog','水塔下','2013-03-13 21:49','空的十一秒里我听见谁在咳嗽。');
  say('waniLog','电波糖','2013-03-13 21:52','是我往回吸糖纸的声音。嘴里那块糖一半都粘上去了。');
  say('waniLog','纸飞机','2013-03-13 22:07','编号怎么还是上周的？我想点一首，得一周寄一张吗？');
  say('waniLog','电波糖','2013-03-13 22:11','卡右上角钉蓝钉，逢周三抽出来再播，满一盒才退。寄一回够了。');
  say('waniLog','蓝夹子','2013-03-14 20:48','回拨也在纸上那个时候吗？店里打烊，电话还搁老地方。',{links:[['waniWash','收店时间写在这儿']]});
  say('waniLog','小鱼干爸','2014-08-20 21:50','她这回没扔笔。听见那两个响，拿橡皮在桌上也敲了两下。');

  page('waniCard','radio','七只饭盒，周三那只合不上','电波糖','2014-08-20 22:17',
    '蓝钉卡到期了，照例回电，响到最后都没人接。信封正面一个字，背面叮嘱我别少放最后两响。还是先压在糖纸下面。',{
      tags:'无人接听 回拨 点歌信 饭盒 糖纸 W17 周三 蓝钉卡 收信人',
      links:[['waniLog','查蓝钉卡的播出时刻'],['waniWash','南街的关店时间'],['waniAlbum','听友拍的相册']]
    });
  say('waniCard','三块五','2014-08-20 22:29','先别沾浆糊。十年前我寄出去的那封，头一场雨把门牌给洗了。');
  say('waniCard','电波糖','2014-08-20 23:25','这封没有门牌。号码没打通，地址就得等人回来补。');
  say('waniCard','修琴佬','2014-08-21 10:24','我把夹子给你留着。生锈那只换过弹簧，敲起来差不多。');
  say('waniCard','电波糖','2018-06-02 22:13','她来过两次，都赶上我休班。今天交班，把糖纸和原卡挪进档案夹，封面写了一个星期三。');
  say('waniCard','电波糖','2023-08-17 17:29','寄件人今天到台里了，拿的是另一半糖纸。谁帮我认一下收件夹？',{links:[['waniDesk','去还信夹领原卡']]});

  page('waniDesk','radio','点歌本 · 把那封信还给鱼','电波糖','2023-08-17 17:24',
    '寄件人同意把原卡还给当年的收信人。周三的时刻表上有曲名，认领那家的相册里有收件标记。都对上，替我把信投回去吧。',{
      tags:'无人接听 点歌信 还信 周三 一条鱼点歌 寄信 收信人 点歌盒',
      links:[['waniCard','看看当年的退卡记录'],['waniBar','水塔下看见的那条鱼']]
    });
  say('waniDesk','蓝夹子','2023-08-17 17:28','交给认领的那位就好。店里的电话早就拆了，别再拨了啊。');
  say('waniDesk','九号窗','2023-08-17 17:39','封口带给你拿来了。上面有两条线，沿短的那条撕。');
  say('waniDesk','电波糖','2023-08-17 17:57','点歌本里空了一格。要是有回音，今晚就加上。');


  // 相册的三张照片采用同一尺寸。蓝夹子的缺口与信封上的折角相合。
  const colors={ink:'#202341',dark:'#49355e',pink:'#ee7779',paper:'#fff2ce',light:'#ffdb82'};
  function blueClip(d,x,y){
    const {box,poly}=d,{ink}=colors;
    box(x+3,y+4,8,28,'#7254696b');box(x,y,9,30,ink);
    box(x+1,y+1,7,28,'#327cc1');box(x+1,y+1,2,28,'#7dcaf4');
    box(x+1,y+13,7,4,ink);box(x+1,y+14,7,1,'#cdc4af');
    poly(ink,[x+4,y+25,x+9,y+30,x+9,y+25]);box(x+4,y+5,1,6,'#345485')
  }
  function goldfish(d,x,y,k=1){
    const {dot,box,poly,line}=d;
    const shape=(color,pts)=>poly(color,pts.map((v,i)=>(i%2?y:x)+v*k));
    shape('#a84950',[-18,-3,-42,-18,-37,-1,-46,13,-28,11,-16,4]);
    shape('#ff9663',[-18,-2,-40,-15,-34,1,-42,11,-29,9,-16,3]);
    shape('#ffb95e',[-13,-8,-7,-20,8,-16,14,-7]);
    dot(x,y,22*k,14*k,'#9e4858');dot(x+1*k,y,20*k,13*k,'#f77745');
    dot(x+1*k,y+4*k,17*k,8*k,'#ffe3ae');
    shape('#fff3da',[4,-12,9,-10,13,-7,6,-3,8,4,0,10,-9,8,-4,3,-7,-6]);
    shape('#ff984e',[-2,11,-9,18,5,15,7,8]);
    dot(x+13*k,y-4*k,4*k,4*k,colors.ink);dot(x+14*k,y-5*k,1*k,1*k,'#fff8dc');
    dot(x-32*k,y+5*k,3*k,3*k,colors.ink);
    line(x+18*k,y+3*k,x+21*k,y+2*k,colors.dark);
    box(x-16*k,y-6*k,4*k,k,'#ffbc77')
  }
  function tank(d){
    const {ctx,grad,box,line,dot,glow,poly}=d,{ink,paper}=colors;
    grad(0,144,'#41375c','#8b5364','#bd775d');
    box(13,9,262,124,ink);box(16,11,256,118,'#43718c');
    grad(20,105,'#59c5bf','#258b99','#145579','#203667');
    box(0,0,16,144,'#53394c');box(272,0,16,144,'#53394c');
    box(14,5,261,9,ink);box(23,13,242,3,'#e2ffe7');
    ctx.save();ctx.beginPath();ctx.rect(16,16,256,112);ctx.clip();
    for(let i=0;i<36;i++)box(18+(i*67)%240,18+i%4,5+i%9,1,'#ceffefba');
    for(let x of [48,70,151,251])poly('#e1ffe42e',[x,16,x+16,16,x-30,124,x-56,124]);
    glow(181,41,91,'#97f7c454');
    for(let j=0;j<20;j++){
      let x=j%2?28+(j*7)%42:229+(j*19)%39;
      let h=21+(j*23)%61;
      for(let k=0;k<h;k+=3){
        const q=x+Math.sin(k/9+j)*5;
        box(q,121-k,3,4,'#2e816a');
        if(k%9===0)dot(q+(k%18?-2:4),121-k,4,3,j%2?'#47926a':'#6fa76b')
      }
    }
    for(let i=0;i<123;i++){
      const x=19+(i*59)%249,y=119+i*13%10;
      dot(x,y,3+(i%5),1+i%3,['#826667','#e5a36e','#8f6685','#547991','#b98681'][i%5])
    }
    for(let i=0;i<31;i++){
      const x=26+(i*47)%235,y=30+(i*31)%77;
      dot(x,y,1+i%2,1+i%2,'#c4eff178');box(x-1,y-1,1,1,'#f2fff5')
    }
    goldfish(d,152,68,2);
    for(let i=0;i<3;i++){
      dot(202+6*i,60-10*i,3+i,3+i,'#dafff3a9');dot(202+6*i,60-10*i,2+i,2+i,'#439caa')
    }
    ctx.restore();box(13,128,262,13,ink);box(15,128,258,2,'#7d6276');box(0,141,288,3,'#ca8365');
    box(216,110,45,22,paper);ctx.fillStyle='#453e58';ctx.font='bold 14px KaiTi,"Microsoft YaHei"';ctx.fillText('句号',224,126);
    line(22,22,22,121,'#cfffe963',2)
  }
  function desk(d){
    const {ctx,box,line,dot,poly,grad,glow}=d,{ink,dark,paper,light}=colors;
    grad(0,144,'#754263','#d4795d','#edb273');
    for(let i=0;i<19;i++){
      box(0,8*i,288,1,'#6834576e');
      for(let j=0;j<6;j++)box((j*59+i*7)%288,i*8+3,12+j*4,1,'#ffb26966')
    }
    glow(128,76,121,'#ffec9d70');
    // 铅笔盒和压在透明槽里的第一张字卡。
    box(48,27,201,106,'#5d3758a1');box(41,20,202,106,ink);box(44,23,196,100,'#648aaf');
    box(44,23,196,2,'#c5f0f5');box(45,118,194,4,'#415884');
    box(51,30,182,81,ink);box(53,32,178,77,'#31406e');
    for(let i=0;i<3;i++){
      const x=58+i*11;
      poly('#ffdab1',[x+4,34,x+8,43,x,43]);box(x+3,34,2,4,ink);
      box(x,43,8,57,['#e67160','#f1a54c','#6aab70'][i]);box(x+1,43,2,56,'#ffe0a278');
      box(x,95,8,3,'#ffeebd');box(x,100,8,5,'#f3a8a3')
    }
    box(191,37,33,25,'#8f7192');box(194,36,30,21,'#f5d2b9');
    box(193,41,31,12,'#db6e6c');box(197,46,17,2,paper);
    for(let i=0;i<4;i++){box(189,69+i*9,37,7,i%2?'#92c9db':'#ecd6a1');box(192,70+i*9,2,4,dark)}
    box(94,23,94,93,'#2426409c');box(90,18,94,94,paper);box(93,21,88,88,'#bc6e66');box(95,23,84,84,'#ffedc3');
    for(let i=25;i<107;i+=4){box(137,i,1,2,'#da8b7b');box(70+i,64,2,1,'#da8b7b')}
    ctx.fillStyle='#44384d';ctx.font='bold 65px KaiTi,"Microsoft YaHei"';ctx.fillText('鱼',103,89);
    for(let i=0;i<17;i++)box(95+i*23%81,96+i*13%9,1,1,'#7662759b');
    blueClip(d,164,5);
    for(let i=0;i<4;i++)line(245+i*8,8,287,56-i*7,'#f6ba785e',3);
    dot(26,71,8,6,dark);dot(26,71,5,4,light);
    line(25,76,19,139,dark,2);line(27,77,31,126,dark,1)
  }
  function shop(d){
    const {ctx,box,line,dot,grad,glow,poly}=d,{ink,dark,paper,light}=colors;
    grad(0,144,'#292556','#593d70','#d47772');
    box(0,0,181,115,'#463764');box(184,0,104,115,'#372d52');
    for(let i=0;i<6;i++){
      let x=3+i*32;
      box(x,0,23,23,ink);box(x+2,1,19,17,i%3?'#7f6b97':'#f6b678');box(x+11,0,2,21,dark);box(x,9,22,2,dark)
    }
    box(0,29,180,4,ink);box(8,40,156,79,ink);box(11,44,150,68,'#4a557b');
    for(let i=0;i<14;i++){
      box(11,45+i*5,150,2,'#777998');box(11,47+i*5,150,1,'#b08c9d')
    }
    box(5,24,163,26,ink);box(7,26,159,22,'#b45e5e');box(10,28,153,18,'#ffd391');
    ctx.fillStyle='#6c344a';ctx.font='bold 15px "Microsoft YaHei",sans-serif';ctx.fillText('南 街 洗 衣 店',34,42);
    box(52,61,73,35,ink);box(54,63,69,31,'#faf1d1');
    ctx.fillStyle='#944047';ctx.font='bold 16px Consolas,monospace';ctx.fillText('21:20',67,84);
    box(174,0,8,117,ink);box(176,0,2,114,'#714d64');
    box(200,0,72,103,ink);box(206,0,63,93,'#795674');
    for(let i=0;i<10;i++){
      let x=188+5*i,y=111-10*i;
      box(x,y,87-5*i,9,ink);box(x,y,86-5*i,2,'#ed9a68');box(x+1,y+3,83-5*i,4,'#644763')
    }
    box(0,120,288,24,'#282844');box(0,122,288,1,'#8c6080');
    for(let j=0;j<5;j++)box(8+j*29,131+j%2*5,19,1,'#cc7c78');
    box(186,20,22,4,ink);dot(202,27,5,5,light);glow(200,30,37,'#ffc46eac');
    line(203,98,259,0,'#251f40',3);line(205,97,261,0,'#a28188');
    for(let i=0;i<4;i++)box(205+i*12,99-i*22,2,16,ink);
    for(let x of [12,167,278]){box(x,109,9,9,'#aa6357');dot(x+3,104,7,6,'#40715d')}
    poly('#ee8c5a',[77,113,101,113,110,117,60,117])
  }
  function envelope(d,sent){
    const {ctx,box,line,poly,grad}=d,{ink,dark,paper}=colors;
    grad(0,132,'#0a1f35','#203955');
    for(let i=0;i<56;i++)box(i*73%291,i*31%135,3,1,'#6b8b9899');
    box(26,20,244,104,'#061629a6');box(21,14,244,104,'#fde8bf');
    for(let i=0;i<22;i++)for(let y of [14,113]){
      let x=21+11*i;
      poly(i%2?'#587ba2':'#ce5d53',[x,y+5,x+4,y,x+11,y,x+7,y+5])
    }
    line(21,20,264,20,'#cfab91');line(21,111,264,111,'#cfab91');
    box(214,25,37,31,'#7a4557');box(215,26,35,29,'#fff4d7');box(217,28,31,25,'#6aa4b6');
    box(217,47,31,6,'#487486');box(222,41,19,4,paper);box(225,37,11,5,paper);box(229,34,2,3,dark);box(223,44,21,2,'#b35051');
    ctx.fillStyle=dark;ctx.font='bold 35px KaiTi,"Microsoft YaHei"';ctx.fillText('鱼',109,80);
    ctx.font='bold 15px KaiTi,"Microsoft YaHei"';ctx.fillText('收',160,82);line(91,89,179,89,'#a98479');
    ctx.font='12px Consolas,monospace';ctx.fillText('W17',36,103);
    blueClip(d,60,3);
    if(sent){
      ctx.save();ctx.translate(211,80);ctx.rotate(-.17);
      ctx.strokeStyle='#c65248';ctx.lineWidth=2;ctx.strokeRect(-33,-16,66,33);
      ctx.fillStyle='#ad4335';ctx.font='bold 17px "Microsoft YaHei"';ctx.textAlign='center';ctx.fillText('已签收',0,6);ctx.restore()
    }
  }

  const pictures=[
    ['句号','尾巴上有颗墨点的金鱼，鱼缸边贴着「句号」。','它游到水草底下，身子还在动，那粒墨点已经停下来了。',tank],
    ['铅笔盒','铅笔盒里，右下缺了角的蓝夹子夹着一个手写的鱼字。','我闺女给自己的识字夹贴了名牌。不会写全名，先写个「鱼」。夹子有个角叫钥匙磕掉了。',desk],
    ['回家路','南街洗衣店卷闸上挂着 21:20 的牌子，右边是上楼的台阶。','周三九点二十，洗衣店打烊。走回我们家，再爬四层，十二分钟。',shop]
  ];
  const rows=[
    ['21:22','水位简讯','播音员说到第三座桥，报时器响了，没有读点歌卡。'],
    ['21:32','《晾衣绳》','W17 蓝钉卡　／　给「鱼」。首播 2012.11.14，周三照播，末尾两响都留。'],
    ['21:42','听友回拨','拨南街洗衣店，铃响九声，无人接听。']
  ];
  const destinations=[
    ['眼镜铺 · 橱窗鱼缸','橱窗的鱼游够半分钟就会绕回来。折耳朵说，那是个电动景。'],
    ['南街 · 洗衣柜台','柜台是寄件人留的回拨处。要找的是信封正面那个字。'],
    ['小鱼干 · 识字夹','收件夹和相片上的蓝夹子合上了。']
  ];
  function state(){
    const raw=S.tasks.wani;
    return raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{}
  }
  function chosen(key,max,otherwise=-1){
    const i=state()[key];
    return Number.isInteger(i)&&i>=0&&i<max?i:otherwise
  }
  function button(key,label,i,current,cls='tool'){
    return b('wani'+key,label,i,cls,'aria-pressed="'+(i===current)+'"')
  }
  function bundle(items){return '<div class="choices">'+items.join('')+'</div>'}
  function alertText(msg){return '<div class="wani-say" role="status">'+esc(msg||'')+'</div>'}
  function seeDesk(){return a('waniDesk','2023 · 打开还信夹')}
  function playlist(s){
    const index=chosen('row',rows.length);
    return '<div class="wani-ledger"><b>江面电台　/　周三夜班</b><time>2013.03.13</time></div>'+
      '<div class="wani-timetable">'+rows.map(([time,title],i)=>'<button data-act="waniRow" data-val="'+i+
        '" aria-pressed="'+(i===index)+'"><time>'+time+'</time><b>'+title+'</b><span aria-hidden="true">▸</span></button>').join('')+'</div>'+
      alertText(index<0?'哪一栏念到了「鱼」？':rows[index][2])+
      (s.log?'<p class="wani-proof">✓ 还信夹收到了 W17 的播出条。</p>'+bundle([a('waniAlbum','去翻宠物相册'),seeDesk()]):'')+
      (index===2?bundle([a('waniWash','比对洗衣店的关门时间')]):'')
  }
  function album(s){
    const selected=chosen('photo',pictures.length,0),[title,alt,note]=pictures[selected];
    return '<figure class="wani-photo"><canvas width="288" height="144" data-wani-photo="'+selected+'" role="img" aria-label="'+alt+
      '"></canvas><figcaption>0'+(selected+1)+' / 03　'+title+'</figcaption></figure>'+
      '<div class="wani-tabs">'+pictures.map(([caption],i)=>button('Photo',caption,i,selected,'wani-tab')).join('')+'</div>'+
      '<p>'+note+'</p>'+
      (selected===2?'<small>家里听到音乐时，店里已经没人接电话了。</small>':'')+
      (s.album?'<p class="wani-proof">✓ 还信夹收到了写着「鱼」的名牌照。</p>':
        '<div class="choices">'+b('waniPick','把这张夹作认领照','','primary')+'</div>')+
      alertText(here().waniMiss&&selected!==1?selected===0?'鱼缸上已经标着「句号」了。信上写的是什么字？':'这张解释了电话为什么没人接。再找一张有手写名字的。':'')+
      bundle([a('waniLog','对一对周三的节目'),seeDesk()])
  }
  function currentReceipt(){
    return '<p class="wani-proof">电波糖　「一张卡，播了快两年。九点二十落闸，九点三十二到家，我九点四十二才往店里打电话。」</p>'+
      '<div class="wani-receipt"><b>转交回条　／　小鱼干</b>'+
      '<p>是我妈点的。她嫌我跑下楼接她，教我等最后两下再开门。我一直说我没跑。</p>'+
      '<p>第一下我已经蹲在三楼了。第二下，她抬头看我。</p></div>'+
      bundle([a('schedule','看看今晚的加播'),a('home','把点歌盒挂到风铃小屋')])
  }
  function postbox(s){
    const dest=chosen('to',destinations.length);
    const envelope='<figure class="wani-letter"><canvas width="288" height="132" data-wani-letter role="img" aria-label="信封右上贴着小船邮票，左下为 W17，缺角的蓝夹子下写着「鱼 收」。'+(s.sent?'已签收。':'')+'"></canvas></figure>';
    if(s.sent)return envelope+currentReceipt();
    const ready=s.log&&s.album&&dest===2;
    const steps=bundle([a('waniLog',s.log?'✓ W17 播出条':'翻周三时刻表'),a('waniAlbum',s.album?'✓ 鱼字名牌照':'找宠物相册')]);
    return envelope+steps+
      '<p class="wani-label">原卡要投到哪个收件处？</p>'+
      '<div class="wani-to">'+destinations.map(([title],i)=>button('To',title,i,dest,'wani-tab')).join('')+'</div>'+
      alertText(dest<0?'先对照信封的编号和收件标记。':dest===2&&!ready?'收件处先记下了。再给点歌本夹齐两样凭据。':destinations[dest][1])+
      (ready?'<p class="wani-proof">W17　／　周三 21:32　／　识字夹接受转交</p>'+bundle([b('waniSend','把原卡投进识字夹','','primary')]):'')
  }
  function player(s,home=false){
    const skin=home?chosen('skin',3,s.sent?1:0):0,fish=skin===1;
    const music=typeof Q.audio?.song==='function';
    const show=skin!==2||!home;
    let html='';
    if(show){
      html='<div class="wani-box'+(fish?' wani-aqua':'')+'">'+
        '<div class="wani-panel">'+(fish?'<canvas data-wani-gold width="96" height="52" aria-hidden="true"></canvas>':'<div class="wani-speaker" aria-hidden="true"></div>')+
        '<div class="wani-lcd"><small>江 面　/　点 歌 盒</small><b>晾衣绳</b><span>修琴佬　·　周三小段</span></div></div>'+
        '<div class="wani-keys">'+(music?b('waniListen','▷ 试听前奏','','wani-track'):'')+
        (typeof Q.audio?.stopSong==='function'?b('waniStop','停止试听','','wani-track'):'')+
        b('waniBeat','按一下夹子','','wani-track')+'</div>'+
        '<div class="wani-beat" role="status">'+(!s.beats?'末尾空两拍，轮到你了。':s.beats===1?'咔。　还差左手那只。':'咔。嗒。　两只夹子并排扣好了。')+'</div></div>'
    }
    if(home&&s.sent){
      html+='<div class="wani-skins"><b>小屋点歌盒</b>'+
        ['旧收音机','句号的鱼缸','收起'].map((name,i)=>button('Skin',name,i,skin,'wani-tab')).join('')+'</div>'
    }
    return html
  }
  function contents(id){
    const s=state();
    if(id==='waniLog')return playlist(s);
    if(id==='waniAlbum')return album(s);
    if(id==='waniDesk')return postbox(s);
    if(id==='waniTune')return player(s);
    if(id==='home')return player(s,true);
    if(id==='schedule')return '<div class="wani-added"><time>19:10</time><b>点歌本加播　《晾衣绳》</b>'+
      '<p>今天留两拍给收信人自己敲。她的回条落款还是一个「鱼」。</p>'+
      bundle([a('waniDesk','翻签收的旧信'),a('home','听小屋里的点歌盒')])+'</div>';
    if(id==='hutdad')return '<b>'+Q.postDate(s.sentDay)+'　小鱼干爸</b><p>铅笔扔了那么多回，掉到桌子底下，我得趴着捡。老说窗没关好，原来她每回都偷跑了。</p>';
    if(id==='hutwaves')return '<b>'+Q.postDate(s.sentDay)+'　电波糖</b><p>取走 W17，饭盒总算合上了。我打开看了一眼，又给它留了个空。</p>'+a('schedule','今晚能听见哪一首？');
    return ''
  }
  function mount(id){
    return '<section class="wani" data-wani="'+id+'">'+contents(id)+'</section>'
  }
  function paint(root){
    for(const c of root.querySelectorAll('[data-wani-photo]'))pictures[Number(c.dataset.waniPhoto)][3](art(c,288,144));
    for(const c of root.querySelectorAll('[data-wani-letter]'))envelope(art(c,288,132),state().sent);
    for(const c of root.querySelectorAll('[data-wani-gold]')){
      const d=art(c,96,52);
      d.grad(0,52,'#42cec2','#247498','#174c70');
      for(let i=0;i<14;i++)d.dot(4+i*43%87,4+i*15%43,1+i%2,1+i%2,'#cefff8b3');
      goldfish(d,59,25)
    }
  }
  function replaceBlock(button,key,val){
    const root=button.closest('[data-wani]');
    if(!root)return;
    const wasActive=document.activeElement===button;
    root.innerHTML=contents(root.dataset.wani);paint(root);
    if(wasActive){
      const next=[...root.querySelectorAll('button')].find(x=>x.dataset.act===key&&x.dataset.val===val)
        ||root.querySelector('[data-act=waniSend]')||root.querySelector('[data-go]');
      next?.focus({preventScroll:true})
    }
  }
  let previewPage='';
  function halt(){
    if(previewPage)Q.audio?.stopSong?.();
    previewPage=''
  }
  Q.modules.push({
    block(r){
      if(r.id==='schedule'&&state().sent)return mount('schedule');
      if(S.guest)return '';
      if(['waniLog','waniAlbum','waniDesk','waniTune'].includes(r.id))return mount(r.id);
      if(r.id==='waniCard')return '<div class="wani">'+seeDesk()+'</div>';
      if(r.id==='waniBar')return bundle([a('waniLog','听友补链 · 周三的节目时刻表'),a('waniAlbum','到底是哪条鱼？')]);
      if(r.id==='home'&&state().sent)return mount('home');
      return ''
    },
    tail(p){
      if(!state().sent||S.guest)return '';
      return ['hutdad','hutwaves'].includes(p.id)?mount(p.id):''
    },
    hydrate:paint,
    leave(){
      if(previewPage&&(S.hidden||here().id!==previewPage))halt()
    },
    action(key,val,button){
      if(!key.startsWith('wani')||!button?.closest('[data-wani]'))return false;
      const s=state();S.tasks.wani=s;
      let msg='';
      switch(key){
        case 'waniRow':
          s.row=+val;
          if(s.row===1&&!s.log){s.log=true;msg='W17 的播出条夹好了。'}
          break;
        case 'waniPhoto':s.photo=+val;here().waniMiss=false;break;
        case 'waniPick':
          if(chosen('photo',3,0)===1){s.album=true;here().waniMiss=false;msg='记下了那只缺角的蓝夹子。'}
          else {here().waniMiss=true;s.misses=(+s.misses||0)+1;msg='照片先留在相册里。看看另外两张。'}
          break;
        case 'waniTo':s.to=+val;break;
        case 'waniSend':
          if(!s.album||!s.log||s.to!==2||s.sent)return true;
          s.sent=true;s.sentDay=Q.playerDay();s.skin=1;msg='收件夹有了回音。今晚的节目表也更新了。';
          Q.audio?.ping?.();break;
        case 'waniSkin':
          if(!s.sent)return true;
          s.skin=+val;if(s.skin===2)halt();
          msg=['换回旧台。','句号游到小屋了。','挂件收好了，随时可以再挂出来。'][s.skin];break;
        case 'waniBeat':s.beats=s.beats===1?2:1;break;
        case 'waniListen':previewPage=here().id;Q.audio?.song?.();return true;
        case 'waniStop':halt();return true;
        default:return false
      }
      replaceBlock(button,key,val);
      persist();
      if(msg)notify(msg);
      return true
    }
  })
})();
