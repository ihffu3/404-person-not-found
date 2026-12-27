// 换场三分钟。逆光社遇见河堤合唱团。演奏只用三种变调的同一枚车铃。
(() => {
 'use strict';
 const W='水塔下',V='半张谱',J='不踩踏板',T='纸飞机',K='修琴佬',M='小半卷',B='燕尾夹',E='电波糖';
 const page=(...args)=>Q.page(...args), reply=(...args)=>Q.reply(...args);
 const join=(id,to,label)=>(Q.more[id]??=[]).push([to,label]);
 Q.people[V]={id:'choSeat',ico:'star',online:'看完新闻，给谱子包好书皮',hobby:'指挥街坊合唱，给借来的校服签收',sig:'高声部帮忙把铁门带上，轻一点。',friends:[W,T,K,J],avatars:['2010 木头指挥棒','2014 从中间撕开的歌谱','2020 带拉链的黑领结']};
 Q.people[J]={id:'choStand',ico:'ship',online:'车棚最后一盏灯亮起来',hobby:'给同学调车闸，听一遍记得住铃声',sig:'我的车铃也会唱低音。',friends:[W,K,V,'星号笔'],avatars:['2016 车把上的手掌','2019 三只装铃的铁盒','2023 前筐睡了一只猫']};

 page('choWait','dv','换带子的时候，谁让出一把凳','水塔下','2008-08-21 17:36',
  '会吹口琴的那位，看得见吗？你那把凳子昨天还在第一排。散场时我在椅缝捡到一张纸，面上一个圆箭头，背后用铅笔写着「再来」。',
  {tags:'换带子 三分钟 换场时间 口琴 让座 反复记号',links:[['show-1','我先说要上台那一楼']]});
 reply('choWait',M,'2008-08-21 17:51','是我给你留的干净手帕吧。');
 reply('choWait',W,'2008-08-21 18:05','那能是手帕？一角印着琴行的门牌。手帕在我这儿，擦话筒擦黑了。');
 reply('choWait',B,'2008-08-21 18:17','别太自责。没开的东西特别招灰。');
 reply('choWait',W,'2008-08-21 18:34','我特地开了！正好让全场听见我咽了口唾沫。');
 reply('choWait',K,'2008-08-22 12:04','见过画这箭头的，老先生今天一早又到我这儿画了一遍。',[['hutreed','我家的修理小票'],['huttower','三分钟都在台下']]);
 reply('choWait',T,'2010-05-30 21:49','大门口那位穿白短袖的是你吗？站在高凳上拿话筒，第一排给你鼓了好几次掌。');
 reply('choWait',W,'2010-05-30 21:53','搭线的。拍手是帮我试话筒。');
 reply('choWait',V,'2010-05-31 07:42','你搭就搭，怎么连我的谱子也一块儿夹上去了。我要抬头才能指挥。',[['choSeat','两半纸之间正好够你站']]);

 page('choSeat','home','借过，谁把后半张谱看倒了',V,'2010-05-23 19:21',
  '明天去唱歌的各位，画个圆圈圈的地方可别出声。纸不够宽，我把谱分两列写，读到中间麻烦拐个直角，别直接冲到最后一句。',
  {skin:'vinyl',tags:'乐谱 合唱团 声部 指挥 换气 再来一次'});
 reply('choSeat',T,'2010-05-23 19:26','老师，圆圈上面那只小鸟是什么？');
 reply('choSeat',V,'2010-05-23 19:36','一口气。你画一只麻雀也行，换完气把它放走。');
 reply('choSeat',W,'2011-09-23 21:01','水塔的排练室我去听过了，墙外有人替你换气，一句追一句。',[['huttower-3','到底哪来的第二声']]);
 reply('choSeat',V,'2014-06-01 20:43','暑气上来，人也浮。排了个新队形，靠窗那半张给小的，近电扇那半张给大的。');
 reply('choSeat',K,'2014-06-01 20:54','刚给电扇上了油。你们唱一慢歌，叶片嗒，嗒，嗒，原来还有人等着它起头。');
 reply('choSeat',V,'2016-05-09 12:46','棚子底下听了一遍，那个骑车来的孩子颠得我指挥棒都跟着跳。');
 reply('choSeat',V,'2019-05-30 19:19','今年领结也得签收。今天给出去三十六个，拿回来三十七个，哪家猫的？');
 reply('choSeat',V,'2020-10-02 08:05','二十年前唱领唱的带女儿来了。说我这纸她熟，朝右下一行走，老以为还要唱个没完。');
 reply('choSeat',V,'2023-08-16 12:10','交给影像社团保管了。谁能让那三辆车连着出去再回来，过两天到我这拿半张谱。',[['choRide','给老片补一段车铃']]);

 page('choPaper','press','台上多出一排，合唱队骑车上台？','向晚','2010-05-31 16:40',
  '河堤学校借礼堂办演出，第三排同学的腰刚好让两只发亮的车把遮住。家长看完来信，想知道练车和唱歌每天怎么分时间。',
  {tags:'合唱队 合唱团 家长来信 河堤学校 自行车 节目单 演出',detail:'小报印到一半，学校拿来一张没裁过的合影。两边车架撑得牢牢的，车轱辘上还绕着一串纸花。问是谁推上去的，老师笑个不停，只说结尾有用。\n下期给您登那页节目单。孩子们自己写的，小字挤在底下。',links:[['choSeat','指挥在喊谁看错了谱']]});
 reply('choPaper',T,'2010-05-31 17:01','我站最后一排，脚底下垫两本字典。唱到一半往下一沉，芳芳的词典借人了。');
 reply('choPaper',V,'2010-05-31 18:12','字典没抽，你又把鞋蹬掉一只。我站你前头听见有东西落地。');
 reply('choPaper','卷边地图','2010-06-01 08:36','哪位有节目单？我背后画了撤场的路。人走西门，车走东门。');
 reply('choPaper','向晚','2010-06-01 10:28','拿到手一看，我只能借你南半张。北半张刚好拿去包指挥棒了。');
 reply('choPaper',T,'2010-06-02 12:14','最后面写「下晚自习」，在操场推着车走一圈。我们那排还得把队形走成个大大的回字。');
 reply('choPaper','向晚','2010-06-02 17:04','补上。两只车把是下个节目的道具。那两位在台下等久了，手里的自行车越等越靠前。');
 reply('choPaper',W,'2016-05-07 12:03','借一下旧车架。两个就够，我那新同学有一个。');
 reply('choPaper',V,'2019-05-27 16:50','记住我们那个穿法。先站好三排人，拍完再往车上挂花。');

 page('choStand','home','我的自行车有个地方死活不响',J,'2016-05-03 17:34',
  '我妈一上车，整条巷子都知道谁回来了。我把车链子、挡泥板、货架挨个儿拧紧，现在就剩铃不响。明早进巷子，还得自己喊声当心。',
  {skin:'sea',tags:'自行车铃 车闸 修车 响铃 河堤学校'});
 reply('choStand',K,'2016-05-03 17:40','把帽子拧松一点。里头那个小锤子伸不直手。');
 reply('choStand',J,'2016-05-03 18:11','刚才转了半圈，挺响。再转半圈，盖子飞了。');
 reply('choStand',W,'2016-05-04 19:42','今天教你那三个音，怎么听你弹前头第一个就笑？');
 reply('choStand',J,'2016-05-04 19:53','老师，你听我按一下。跟我妈的车一样。');
 reply('choStand',J,'2017-11-12 13:16','第一批没收了。放学挨个儿挂回车上，难的是原来哪一只是谁的。');
 reply('choStand',J,'2019-05-25 07:07','学校喊我回去帮忙，钥匙圈挂得腰疼。我说可以听声认车。老师让我先挑她那辆。我挑了门卫的饭车。');
 reply('choStand',J,'2020-09-30 20:31','给我寄来一份录像。两个人把推车拍成骑车，前轮好端端悬着，泥点子都没换地方。',[['choPaper','头一次被问起还在十年前']]);
 reply('choStand',K,'2020-09-30 20:42','来拿三条刹车线。你还欠我一个活动扳手。');
 reply('choStand',J,'2023-08-15 17:57','猫在我前筐睡过三回。早上还在里头，太阳一出来自己换到后座去。');

 page('choBand','dv','招募合唱团的第四个声部',W,'2016-05-10 18:55',
  '女高、女低、男声都有了。还缺三辆铃调得一辆比一辆高的车，来礼堂配一段过门。排练期间老师负责看车。请自备车锁。',
  {tags:'车铃合唱团 招募 招新 第四声部 自行车 进场曲 合唱社',links:[['choStand-4','我的第一位学生'],['huttower-5','三个音的那一天'],['choPaper','车架从哪里来']]});
 reply('choBand',B,'2016-05-10 19:36','我看看剧本。刚好借我们一辆，拍出城。人装作很累，轮子我来照看。');
 reply('choBand',J,'2016-05-10 19:48','拍个骑车的还得我给你蹬后轮啊？');
 reply('choBand',B,'2016-05-10 20:01','你抱着窗框跑，后头再一个人举棵树。轮子反而不难。');
 reply('choBand',K,'2016-05-10 20:29','带来了三只盖。红的最低，蓝的在中间，黄的最高。要是到了你们手里串了，我留着原样。');
 reply('choBand',W,'2016-05-11 09:22','早晨来收车，三位家长在走廊上等。原来我们弹到一半，把人家下班的车也借进来了。');
 reply('choBand',J,'2016-05-11 10:05','我妈说周六能唱，还让我问你第四个声部用不用系领结。');
 reply('choBand',V,'2019-05-29 20:30','演出借新领结。这个声部，系在把上。');
 reply('choBand',B,'2020-10-04 17:41','翻到领结后头两张小字，跟着唱一遍，人都走上去，第二回又走回来了。',[['choStrip','桌角压着的带子']]);

 page('choPin','pic','借一身校服，后领用回形针别好',T,'2019-08-22 18:37',
  '手工课剩的两只铁夹，抬头唱到最后一句能磕到后脑勺。我去翻五月底新拍的集体照，看有没有别人也被这么夹着。',
  {tags:'校服 合唱照片 毕业照 领结 河堤小学 合唱服 三个车把',links:[['finPin-1','我真丢过一颗扣子'],['choBand','回来唱第四声部']]});
 reply('choPin',W,'2019-08-22 18:54','我给第一排每个孩子都量过肩，衣服足够大，用不着夹。');
 reply('choPin',T,'2019-08-22 19:01','你把照片上下倒过来看一下。领结后头，别了张什么？');
 reply('choPin',M,'2019-08-22 19:17','照片上边那个小蓝点，我把镜头擦了七遍。你再往后翻，不管拍到哪一位，那个蓝点都在。');
 reply('choPin',V,'2019-08-22 19:44','听大家说得我心慌。翻出那批领结数过，卡片只在车把那三条上，给孩子系的没有。');
 reply('choPin',J,'2019-08-22 20:11','红的一条在我这里，我妈正对着菜谱描。她说三种颜色，顺序跟上桥似的。');
 reply('choPin',M,'2019-08-23 07:39','蓝点找着了，是天花板。打了个洞，屋顶下面蓝布棚，天晴就看得见。');
 reply('choPin',B,'2020-10-02 16:35','把字朝外别一遍让我拍，我拿黑布当衬。');

 page('choStrip','dv','下晚自习 · 车把的近景没剪进去',B,'2020-10-03 16:30',
  '校友会上借来的录像。广角一推，队尾三条领结都在摇，画外有人数一、二、三。最后那几秒我倒放过两回，怎么一到桥那头都没声？',
  {tags:'合唱团 演出录像 领结 自行车铃 七拍 八拍 下晚自习',links:[['choPin','集体照上有个夹子'],['choBand-4','红蓝黄，修琴师怎么说']]});
 reply('choStrip',J,'2020-10-03 16:40','过桥得换气，第四拍没人按。到家再歇一拍。');
 reply('choStrip',W,'2020-10-03 17:06','嘴巴要换气也就算了，怎么教得车铃都得喘口气。');
 reply('choStrip',V,'2020-10-03 17:12','那张纸你得连谱头一起看。红、蓝、黄，喘一口。掉头的时候先从黄的出发，走回去也要喘一口。');
 reply('choStrip',K,'2020-10-03 17:37','倒着放才有毛病，那空白一跑到前头，第一排的手就要跟着抬慢。');
 reply('choStrip',J,'2020-10-04 11:19','别拿第一个人张嘴的时候算，推车过线才算。');
 reply('choStrip',T,'2020-10-04 15:14','谁说我们骑到桥上去了。桥是两排凳子，凳子脚用胶布在地上画了四个方块。');
 reply('choStrip',W,'2020-10-04 18:33','录像末尾，有人一直朝我使眼色。我一低头，脚底下压着根鞋带。系好起来刚好赶上。');

 page('choRide','dv','车铃合唱团 · 过桥八拍',J,'2020-10-04 20:10',
  '老师把三辆车还给我，我把八个拍子送给你们。一起推车走过桥，再把车推回家。照领结上的纸片试一遍，然后让我听听你自己的走法。',
  {tags:'车铃合唱团 合唱队 自行车谱 自行车合唱 单车合奏 合唱圑 合唱团游戏 合昌团 合唱队的铃铛 车零合唱 车玲合唱 三个音 车铃琴 三只车铃 河堤合唱团 自行车铃声 自行车演奏 自行车铃合唱 音乐游戏 演奏 节奏 过桥八拍',links:[['choStrip-3','指挥口授的原谱'],['choPin','当年系在车把上的领结'],['huttower-5','教我唱三个音的老师'],['show-1','那天他在楼里问了句什么']]});
 reply('choRide',T,'2020-10-04 20:24','去的时候我坐靠窗，回来的时候靠过道。你这桥只过一趟吗？');
 reply('choRide',J,'2020-10-04 20:28','两趟。你别给桥上再装一扇窗，我扛不住。');
 reply('choRide',M,'2020-10-04 20:45','低的那只，手掌搭上去还能收得更短。妙在我把声音关了，看铃盖起落也能跟。');
 reply('choRide',W,'2020-10-04 21:15','换场三分钟，现在你让我唱什么都行。先说好，这回我不碰话筒了。',[['choWait','别提那块黑手帕']]);
 reply('choRide',V,'2021-08-20 08:40','请把车送回礼堂。演出结束借我们推到东门去，老师今晚真能把那几句唱完。');
 reply('choRide',W,'2021-08-21 21:32','今晚第一排还是会吹口琴的那位。他往旁边推了一把凳子，叫我赶快站上去。',[['huttower-6','他把最后一句接住了']]);
 reply('choRide',B,'2021-08-22 10:15','口琴吹完，后头小胳膊终于收起来了。那会儿真没人敢咳嗽。',[['rhsSound','那一晚纸上画了三个圈']]);
 reply('choRide',E,'2023-08-15 22:54','收一段短的，夹到本周节目开头。老规矩，骑到家了别一路按到楼上。',[['choAir','台口的自行车棚']]);

 page('choAir','radio','夜归的自行车，给你的车棚留了个位置',E,'2023-08-15 20:08',
  '校门对过的树底下多了三辆老车，给谁家留的？我跟管车人约好了，给这三辆各挑一个合适的位子，片头你们自己定。推到最里面那辆，记得扶一扶车架。',
  {tags:'车棚 片头 自行车 铃声 合唱团 过桥八拍',links:[['choRide','去车棚排演'],['choStand','车把底下的小锤子']]});
 reply('choAir',J,'2023-08-15 20:49','我把车擦一遍。老师骑的是那辆红的，红得不大显眼，靠车铃认。');
 reply('choAir',V,'2023-08-15 21:17','给大伙儿看一下原来那张谱。最后一折上是三个人的电话号码，我拿块布盖上。');
 reply('choAir',K,'2023-08-16 08:29','垫圈都换了。今晚打给我听的时候，能不能再留一格，我把窗子拉开。');
 reply('choAir',T,'2023-08-16 17:06','能不能一个铃把队伍领出门，剩下两个去门口喝汽水？');
 reply('choAir',E,'2023-08-16 17:37','成。你让谁打头就先留谁的车。位置改过也没事，门卫说车棚仍照旧锁。');
 reply('choAir',W,'2023-08-17 06:40','我从东门绕了一圈，第一辆单车已经回家，边上一道浅浅的泥印子。');

 page('choPress','press','骑车上台那张照片，有人找到左半边了','向晚','2023-08-16 11:02',
  '河堤学校的校友翻出节目单和两张半幅照片。把被车把挡住的两个人接上，前排还站着个试话筒的。这一栏放他捎回来的八拍。',
  {tags:'合唱队 自行车 合唱团 旧报 合影 母校 河堤 失物招领',links:[['choPaper-6','那天其实补过一行'],['choRide','听这张照片的另一半'],['choAir','到电台找片头']]});
 reply('choPress',M,'2023-08-16 11:33','靠左那张，后面还少了一截看台，蹲着挽裤管的各位就露了鞋尖。');
 reply('choPress',V,'2023-08-16 13:02','找见一只猫爪。谁把十九年的合照也一起塞进报社信箱了？我那年多出来的领结总算破案了。');
 reply('choPress',W,'2023-08-16 18:09','不挽裤管怎么干活。在第一页右上边，我还给礼堂洗了一排窗。');
 reply('choPress',T,'2023-08-16 18:26','劳烦编辑，给我认一下后排穿错鞋的是不是同一个。印的照片实在太小。');
 reply('choPress','向晚','2023-08-17 08:55','两只都擦得锃亮，一只有鞋带，一只没有。你自己说。');
 reply('choPress',T,'2023-08-17 09:37','那就不用认了。留个地址，我把另一只给他送回去。');

 for(const [src,dst,text] of [
  ['show-1','choWait','三分钟还没用上，后来捡了什么'],
  ['huttower-5','choRide','听听学生那三只车铃'],
  ['hutreed-6','choStand','有人嫌全车只剩一处不响'],
  ['finPin-1','choPin','穿校服站在最后一排的照片'],
  ['rhsSound-3','choStrip','车铃队也把一拍特地留空了'],
  ['choWait','choRide','后来他教孩子的三个音'],
  ['choStand','choRide','车修好以后，来走一次桥'],
  ['choBand','choRide','三辆车都凑齐了，来试试'],
  ['choPin','choStrip','领结的背面补拍了'],
  ['choPaper','choPress','十三年后，左半边也找到了'],
  ['choStrip','choRide','把两趟的八拍合到一起'],
  ['choRide','choAir','回电台的车棚'],['choAir','choPress','晚报上那张半幅照片']
 ])join(src,dst,text);
 Q.doorbell.choSeat=['门口那件白衬衫是给你披的。唱完窗户得开一开，风过来人就凉。','今天唱几句？','我特意空了两句给后头那排。你把眼睛抬一抬，看看有谁还比你高。','choPaper-1','去听纸飞机说后排的秘密'];
 Q.doorbell.choStand=['先进来，我把车推过去。你帮我听听，前筐是不是还有一点响？','铃盖又掉了？','铃盖倒在。这两天太阳晒得暖，里头有个家伙睡熟了还会呼噜。','choSeat-7','翻到老师清点领结那天'];
 Q.echoPlace('水塔下',t=>t.cho?.gift?.length,'huttower-5','后排的车铃，老师收到了');

 const ink='#242039',milk='#fff7cd',steel='#6a7099',rose='#df4a4a',peach='#ff906d',
 blue='#516ebe',aqua='#6be9e5',gold='#f8bd41',mint='#64c39a',choc='#663344',plum='#522956';
 const colors=[steel,rose,'#2d8ac3',gold];
 function bell(g,x,y,n,lit=false){
  const {box,dot,line,pt}=g;
  box(x-5,y,11,6,ink);dot(x,y,5,4,ink);dot(x,y,4,3,colors[n]);
  box(x-4,y,9,2,colors[n]);box(x-3,y-2,3,1,milk);box(x-5,y+3,11,1,steel);
  box(x,y-5,2,2,ink);line(x+4,y+1,x+7,y-2,ink,2);pt(x+7,y-2,milk);
  if(lit){for(const side of [-1,1]){line(x+side*6,y-5,x+side*9,y-8,milk);line(x+side*8,y,x+side*12,y,milk)}}
 }
 function bow(g,x,y,c){
  const {poly,box,pt}=g;
  for(const m of [1,-1]){
   poly(ink,[x,y-1,x+m*10,y-6,x+m*10,y+6,x,y+1]);
   poly(c,[x,y,x+m*9,y-4,x+m*9,y+4]);
   box(x+m*4-1,y,4,1,choc);pt(x+m*8,y-2,milk)
  }
  box(x-2,y-3,5,7,ink);box(x-1,y-2,3,5,c);pt(x-1,y-2,milk)
 }
 Q.portrait('木头指挥棒',g=>{
  for(const [x,y,c] of [[6,19,ink],[7,19,'#ae6a46'],[8,20,ink]])g.line(x,y,x+17,y-15,c,2);
  g.line(7,24,13,19,ink,5);g.line(8,25,14,20,'#bc734d',3);g.box(5,25,6,3,ink);g.star(26,4,milk)
 });
 Q.portrait('从中间撕开的歌谱',g=>{
  for(const [x,y] of [[3,4],[17,7]]){
   g.box(x,y,12,19,ink);g.box(x+1,y+1,10,17,milk);
   for(let j=5;j<=13;j+=2)g.line(x+2,y+j,x+9,y+j,'#b78279');
   g.line(x+6,y+4,x+6,y+11,ink);g.dot(x+5,y+11,2,1,ink);
   for(let k=0;k<4;k++)g.box(x===3?14:16,y+1+k*4,2,2,x===3?ink:milk)
  }
 });
 Q.portrait('带拉链的黑领结',g=>{
  g.box(14,2,4,28,choc);for(let i=3;i<28;i+=3)g.box(15,i,2,2,milk);
  bow(g,16,14,'#3e3a66');g.box(23,18,3,4,ink);g.pt(24,20,milk)
 });
 Q.portrait('车把上的手掌',g=>{
  g.line(3,14,27,14,ink,4);g.box(18,8,6,12,choc);g.box(10,10,11,17,ink);g.box(11,11,9,15,peach);
  for(let j=4;j<20;j+=4){g.box(j,8,5,10,ink);g.box(j+1,9,3,8,'#ffcd85');g.box(j+1,14,3,1,peach)}
  g.line(15,22,22,16,ink,4);g.line(16,22,22,16,'#ffcd85',2)
 });
 Q.portrait('三只装铃的铁盒',g=>{
  g.box(3,20,26,5,ink);g.box(4,21,24,3,'#9598c5');
  bell(g,9,16,1);bell(g,21,16,2);bell(g,15,9,3)
 });
 Q.portrait('前筐睡了一只猫',g=>{
  g.dot(16,16,12,7,choc);g.dot(16,16,11,6,'#ff9756');g.dot(11,13,6,5,gold);
  g.poly(choc,[6,12,6,6,10,9,14,6,15,12]);g.box(8,10,6,3,gold);g.box(7,13,3,1,ink);g.box(12,13,3,1,ink);
  g.box(3,17,26,2,ink);g.box(4,19,24,8,plum);
  for(let i=5;i<28;i+=3)g.box(i,19,1,7,'#dc9857');g.box(4,22,24,1,'#dc9857');g.star(24,6,milk)
 });
 function wheel(g,x,y){
  const {dot,pt,line}=g;
  for(let i=0;i<10;i++){
   const a=i*Math.PI/5;line(x,y,x+16*Math.cos(a),y+16*Math.sin(a),'#a798a5')
  }
  for(let i=0;i<108;i++){
   const a=i*Math.PI/54;
   for(const [r,c] of [[16,'#edd49d'],[17,ink],[18,ink]])pt(x+r*Math.cos(a),y+r*Math.sin(a),c)
  }
  dot(x,y,3,3,ink);dot(x,y,2,2,steel);pt(x,y,milk)
 }
 function bike(g,x,y,n,ring=0,bowtie=true){
  const {box,line,pt,poly,dot,star}=g;
  const color=colors[n],up=ring===n;
  dot(x+2,y+18,44,3,'#3c264b');wheel(g,x-25,y);wheel(g,x+25,y);
  const draw=(i,j,k,l,w=2,c=color)=>{
   line(x+i-1,y+j-1,x+k-1,y+l-1,ink,w+2);
   line(x+i,y+j,x+k,y+l,c,w)
  };
  draw(-25,0,-7,-19);draw(-25,0,1,2);draw(1,2,-10,-26);
  draw(1,2,18,-11);draw(-6,-16,14,-22);draw(25,0,13,-28);
  dot(x+1,y+2,5,5,ink);dot(x+1,y+2,4,4,'#f8cc94');dot(x+1,y+2,2,2,choc);
  line(x+1,y+2,x+5,y+(up?-6:9),ink,2);box(x+1,y+(up?-6:9),8,2,ink);
  box(x-17,y-28,15,4,ink);box(x-16,y-28,13,2,'#bb5a46');pt(x-15,y-28,'#f9c07e');
  draw(13,-28,17,-36,1,'#b8d0e4');draw(17,-36,8,-37,1,'#b8d0e4');
  box(x+5,y-39,9,4,ink);box(x+6,y-39,7,1,color);
  box(x-41,y-22,26,2,ink);line(x-36,y-21,x-25,y,ink);
  poly(ink,[x+18,y-33,x+40,y-33,x+38,y-20,x+21,y-20]);
  for(let i=22;i<=37;i+=3)box(x+i,y-31,1,10,'#ac7257');
  for(let i=22;i<=31;i+=4)box(x+21,y-i,17,1,'#e5a964');
  box(x+19,y-34,22,2,ink);box(x-43,y-21,4,4,rose);
  if(bowtie)bow(g,x+28,y-31,up?milk:color);
  bell(g,x+12,y-(up?44:41),n,up);
  if(up){
   star(x-13,y-49,milk,3);star(x+36,y-48,milk);dot(x-7,y-40,2,2,milk);
   line(x-5,y-40,x-5,y-48,milk);line(x-5,y-48,x-1,y-46,milk)
  }
 }
 function scene(c,ring=0,time=0,pose=0){
  const g=art(c,324,123),{box,pt,line,grad,wire,dot,star}=g;
  grad(0,76,'#474083','#a269b2','#f88a7b','#ffe88f');
  dot(238,48,15,15,'#ffed97');
  for(let k=0;k<44;k++){
   const x=(k*47+time*5)%324,y=5+k*13%34;pt(x,y,'#efb7ee');
   if(k%8===0)star(x,y,'#ffddc5',1)
  }
  for(let i=0;i<=27;i++){
   const x=i*13,y=37+(13*i+7)%23;box(x,y,12,36,'#63528b');box(x,y,6,36,'#584781');
   box(x+4,y-3,4,3,'#59477e');
   for(let k=0;k<4;k++)for(let m=0;m<3;m++)box(x+2+m*3,y+3+k*5,2,2,(i*m+k)%4<2?'#ffc472':'#362e63')
  }
  box(0,64,324,10,'#dd79a2');
  for(let j=0;j<54;j++)box(7*j%324,65+j%9,3+j%8,1,j%2?'#ffd88b':'#915590');
  box(0,74,324,49,'#574062');box(0,76,324,6,'#896384');
  for(let i=0;i<15;i++){box(i*24-8,88,1,30,'#473458');box(i*24,113,13,1,'#795168')}
  for(let i=3;i<324;i+=20){box(i,56,2,22,'#30294e');box(i,55,2,1,'#ffb5a5')}
  box(0,55,324,2,'#393156');box(0,62,324,1,ink);box(0,77,324,3,'#302643');
  for(const x of [14,295]){
   box(x,13,4,65,ink);box(x+1,12,1,60,'#ae7396');box(x-6,17,17,3,ink);box(x-5,12,3,6,ink);box(x+7,12,3,6,ink)
  }
  wire(-12,15,14,13,2,ink);wire(14,13,295,12,23,ink);wire(17,19,298,18,25,ink);wire(297,19,340,5,1,ink);
  for(let i=0;i<4;i++){const x=88+i*5;dot(x,27+i,2,2,ink);line(x-2,26+i,x-3,24+i,ink)}
  for(let i=0;i<3;i++)bike(g,54+i*108,98,i+1,ring,pose!==1);
  if(ring===-1){box(124,7,76,20,ink);box(127,10,70,14,'#ffe3a2');box(155,13,4,8,choc);box(165,13,4,8,choc)}
 }
 function collar(c,turned){
  const g=art(c,244,88),{box,line,poly,pt,dot}=g;
  for(let i=1;i<4;i++){
   const x=(i-1)*82;
   box(x,0,80,88,'#5e457a');box(x+1,1,78,86,'#b295c2');
   poly('#ffefcc',[x+4,24,x+24,10,x+40,20,x+56,10,x+75,22,x+75,82,x+4,82]);
   poly('#dbbea7',[x+25,10,x+36,25,x+28,43,x+16,17]);poly('#dbbea7',[x+55,10,x+42,25,x+51,43,x+65,17]);
   box(x+39,30,2,50,'#c68a75');
   for(const y of [50,62,74])dot(x+40,y,2,2,'#805070');
   box(x+13,27,54,4,ink);bow(g,x+40,29,colors[i]);
   if(turned){
    box(x+21,34,37,39,ink);box(x+22,35,35,37,milk);box(x+32,30,4,11,steel);
    for(let k=1;k<=3;k++)box(x+23+k*6,66-k*6,5,k*6,i===k?colors[k]:'#d6ab8d');
    line(x+26,67,x+51,67,choc);pt(x+26,46,rose)
   }
  }
 }
 Q.covers.choPin=()=>Q.coverCanvas('data-cho-collar="0"',244,88);
 const target=[1,2,3,0,3,2,1,0],keys=['歇','红','蓝','黄'],names=['歇一拍','红车 · 低','蓝车 · 中','黄车 · 高'];
 const valid=n=>Number.isInteger(n)&&n>=0&&n<=3;
 const tune=l=>Array.isArray(l)&&l.every(valid)?l.slice(0,12):[];
 const exact=a=>a.length===8&&a.every((t,i)=>t===target[i]);
 const playable=a=>a.length>=4&&a.some(Boolean);
 const story=['水塔下　听到了。头一拍你让我站稳脚，最后一拍我给后排递个眼神。','半张谱　红车先到，最重的声音落在脚跟上。跟着这一路走，我的指挥棒也能当拐棍了。','修琴佬　听开头就知道是蓝的。我那只垫圈打磨了两回，车主想要一耳朵听出是谁回来了。','不踩踏板　第一辆到校门的是黄车，挤在车棚里头。我推到半路才想起来，今天是来听的。'];
 function read(){
  const x=S.tasks.cho||{},line=tune(x.line);
  const free=x.free===true&&x.done===true,gift=tune(x.gift);
  return {done:x.done===true,free,slow:x.slow===true,turn:x.turn===true,giftDay:playable(gift)?Q.recordedDay(x.giftDay):undefined,
   line:free?line:line.slice(0,8),gift:playable(gift)?gift:[],edit:x.edit===true,prior:tune(x.prior),personal:tune(x.personal)}
 }
 const row=(...parts)=>'<div class="choButtons">'+parts.filter(Boolean).join('')+'</div>';
 const gallery=(id,caption,hold=false)=>`<figure class="choPhoto"><canvas data-cho-scene="${id}" width="324" height="123" role="img" aria-label="暮色里靠着江堤护栏的红、蓝、黄三辆自行车。${hold?'车把还没系花。':'车筐系着领结。'}"></canvas><figcaption>${caption}</figcaption></figure>`;
 const btn=(key,text,n='',sel=false,disabled=false,cls='tool')=>b('cho'+key,text,n,cls,(sel?'aria-pressed="true" ':'')+(disabled?'disabled':''));
 const along=(seq,len=seq.length,marker=-1)=>`<ol class="choTrack">${Array.from({length:len},(_,i)=>{
  const n=seq[i],tip=n==null?'空格':names[n];
  return `<li class="choN${n??'x'} ${i===marker?'choBad':''}" aria-label="第 ${i+1} 拍，${tip}"><small>${i+1}</small>${n==null?'·':keys[n]}</li>`
 }).join('')}</ol>`;
 function paperCard(s){
  return `<figure class="choPhoto"><canvas width="244" height="88" data-cho-collar="${+s.turn}" role="img" aria-label="三套校服依次别着红、蓝、黄领结。"></canvas><figcaption>${s.turn?'纸片上画着三格台阶，红色最低，蓝色居中，黄色最高。':'三个夹子全在领结后头。'}</figcaption>
   ${S.guest?'':row(btn('Pin',s.turn?'别回去':'把领结翻过来'),a('choRide','去听这三种颜色'))}</figure>`
 }
 function firstWrong(seq){return seq.findIndex((n,i)=>n!==target[i])}
 function notice(s,feedback){
  if(feedback)return feedback;
  if(s.free){
   if(s.line.length===12)return '谱写满了。听一遍，还能退一拍再接。';
   return playable(s.line)?'这一遍可以送去做片头，也可以接着写。':'轮到你谱一段了。四到十二拍，至少响一声。'
  }
  const n=firstWrong(s.line);
  if(n>=0){
   if(target[n]===0)return '到桥头了。第'+(n+1)+'拍，手先从车把上拿开。退一拍，换成歇。';
   if(s.line[n]===0)return '第'+(n+1)+'拍还在桥上。退一拍，听听这里该哪辆车过。';
   return '第'+(n+1)+'拍走岔了。'+(n>3?'回程先推最亮的那辆，再把上桥的顺序倒过来。':'上桥从低往高走。')+'退一拍就好。'
  }
  if(exact(s.line))return '桥两头都留出一口气了！这一版可以送台，也可以编自己的。';
  if(s.line.length===4)return '转弯。掉头从黄车起，一路走回去。';
  return '按颜色合拍，每一程的第四拍都歇。不限时，停多久都不算一拍。'
 }
 function machine(s,feedback){
  const bad=s.free?-1:firstWrong(s.line),n=s.line.length,max=s.free?12:8,full=n>=max||bad!==-1;
  const ok=s.free?playable(s.line):exact(s.line);
  const pad=[1,2,3,0].map(i=>btn('Ring',names[i]+'　'+i,i,false,full,'choKey choN'+i)).join('');
  return `<div class="choDeck" data-cho-machine>
   <div class="choHead"><b>${s.free?'写给校门口的车棚':'换场三分钟　·　过桥八拍'}</b><span>${n} ／ ${max}</span></div>
   <canvas data-cho-scene="tray" width="324" height="123" role="img" aria-label="河堤上依次停着红车、蓝车、黄车。车铃低、中、高。"></canvas>
   <div class="choKeys">${pad}</div>
   ${s.free?'':'<div class="choPattern">上桥　低 → 中 → 高　　 回来　高 → 中 → 低</div>'}
   ${along(s.line,max,bad)}
   <div class="choWord" role="status">${notice(s,feedback)}</div>
   ${row(btn('Play','听刚才的','user',false,!n),btn('Play','听示范','example'),btn('Slow',s.slow?'改回原速':'慢一点','',s.slow),btn('Undo','退一拍','',false,!n),btn('Clear',s.prior.length&&!n?'取回刚才那段':'重写','',false,!n&&!s.prior.length))}
   ${row(s.done?btn('Write',s.free?'回到校谱':'试着谱一段','',false,false,'tool'):'',ok?btn('Send','送去做片头','',false,false,'primary'):'',s.gift.length?a('choAir','车棚里那一版'):'',a('choPin','翻翻校服上的纸签'))}
   <small>按 1、2、3 响铃，0 留白。退格键退一拍。浏览器变调模拟三只铃。${S.quiet||reduce?'逐拍看片。':''}</small></div>`
 }
 function response(s,id){
  if(!s.gift.length)return '';
  let text=story[s.gift[0]];
  if(id==='huttower-5')text='水塔下　我把学生的曲子放在车筐里，推过礼堂，前排那位叔叔回身跟我挥了两遍手。';
  if(id==='show-1')text='小半卷　有人寄来一段铃声。我特地走到台下第一排坐了三分钟，这回台上的人先开了开关。';
  if(id==='choPress')text='向晚　这张照片旁边的小喇叭能用了。你按一下，校门里的三辆车一齐回来了。';
  return `<div class="choReceipt" data-cho-letter><b>片头来信　·　${Q.postDate(s.giftDay)}</b><p>${esc(text)}</p>${along(s.gift)}
   <span class="choWord" role="status">车棚留版　·　${s.gift.length} 拍</span>
   ${row(!S.guest?btn('Play','听留版','gift'):'',id!=='choAir'?a('choAir','到电台看回话'):'',id!=='huttower-5'?a('huttower-5','去老师家'):'',id==='choAir'?a('show-1','回三分钟那一楼'):'',a('choRide','回桥边试车'))}</div>`
 }
 function component(id,s){
  if(id==='choPin')return paperCard(s);
  if(id==='choRide')return S.guest?gallery(id,'放映用谱　红、蓝、黄、歇，黄、蓝、红、歇。'):machine(s);
  if(['choAir','choPress','show-1','huttower-5'].includes(id))return response(s,id);
  if(id==='choBand')return gallery(id,'礼堂后门，领结还锁在抽屉里。',true);
  if(id==='choStrip')return gallery(id,'三只铃从桥上过。领结后头别着纸。')+row(a('choRide','跟着走一回','primary'));
  if(id==='choStand')return gallery(id,'放学后，水塔下老师替我们看车。');
  return ''
 }
 function hydrate(root){
  root.querySelectorAll('canvas[data-cho-scene]').forEach(c=>scene(c,0,0,c.dataset.choScene==='choBand'?1:0));
  root.querySelectorAll('canvas[data-cho-collar]').forEach(c=>collar(c,c.dataset.choCollar==='1'))
 }
 let live=null;
 function stop(silent=true){
  if(silent)Q.audio?.stopCycle?.();
  if(!live)return;
  clearTimeout(live.timer);
  live.key.textContent=live.title;
  live.area.querySelectorAll('.choNow').forEach(el=>el.classList.remove('choNow'));
  live=null
 }
 function frame(area,i,n,sample=false){
  const c=area.querySelector('[data-cho-scene]');
  if(c)scene(c,n||-1,i);
  const strip=area.querySelector('.choTrack');
  for(let j=0;j<strip.children.length;j++)strip.children[j].classList.toggle('choNow',i===j);
  if(n)Q.audio?.cycle?.(n);else Q.audio?.stopCycle?.();
  if(sample)area.querySelector('.choWord').textContent='第 '+(i+1)+' 拍　'+names[n]
 }
 function listen(key,code,s){
  const area=key.closest('[data-cho-machine],[data-cho-letter]');
  if(!area)return;
  const step=S.quiet||reduce;
  if(live&&live.key===key&&!step){
   const last=live.pos-1;
   stop();area.querySelector('.choWord').textContent='停在第 '+(last+1)+' 拍。再按从头听。';return
  }
  if(live?.key!==key){
   stop();
   const seq=code==='example'?target:code==='gift'?s.gift:s.line;
   if(!seq.length)return;
   live={key,area,pos:0,seq,title:key.textContent,timer:0}
  }
  const ref=live;
  function play(){
   if(live!==ref)return;
   if(document.hidden||S.guest||S.hidden||dlg.open||!area.isConnected){stop();return}
   const f=live.pos;frame(area,f,live.seq[f],true);live.pos++;
   if(live.pos===live.seq.length){
    area.querySelector('.choWord').textContent+='　·　到家了';
    stop(false);return;
   }
   key.textContent=step?'下一拍':'暂停';
   if(!step)live.timer=setTimeout(play,s.slow?910:580)
  }
  play()
 }
 function action(key,val,button){
  if(!key.startsWith('cho')||!['choPin','choPlay','choRing','choWrite','choSend','choUndo','choClear','choSlow'].includes(key))return false;
  if(S.guest)return true;
  const root=button.closest('[data-cho-panel]');if(!root)return false;
  const s=read(),n=+val;
  if(key==='choPlay'){listen(button,val,s);return true}
  const max=s.free?12:8;
  let message='',move;
  const focus=button.matches(':focus-visible');
  stop();
  if(key==='choPin'){
   s.turn=!s.turn;
   S.tasks.cho=s;persist();root.innerHTML=paperCard(s);hydrate(root);
   root.querySelector('[data-act=choPin]')?.focus({preventScroll:true});return true
  }
  if(key==='choRing'){
   if(!valid(n)||s.line.length>=max||!s.free&&firstWrong(s.line)!==-1)return true;
   s.line.push(n);s.prior=[];move=n;
   if(!s.free&&exact(s.line))s.done=true;
  }else if(key==='choUndo'){
   s.line.pop()
  }else if(key==='choClear'){
   if(!s.line.length){s.line=s.prior.slice(0,max);s.prior=[]}
   else{s.prior=s.line;s.line=[]}
  }else if(key==='choWrite'&&s.done){
   if(s.free)s.personal=s.line;
   s.free=!s.free;s.line=s.free?s.personal.slice():target.slice();s.prior=[]
  }else if(key==='choSlow')s.slow=!s.slow;
  else if(key==='choSend'&&s.done&&(s.free?playable(s.line):exact(s.line))){
   s.gift=s.line.slice();s.giftDay=Q.playerDay();S.tasks.cho=s;go('choAir');notify('电台夹好片头了。三分钟那一楼也添了回话。');return true
  }
  S.tasks.cho=s;persist();root.innerHTML=machine(s,message);hydrate(root);
  if(move!==undefined)frame(root,s.line.length-1,move);
  if(focus){
   let next=root.querySelector('[data-act="'+key+'"][data-val="'+val+'"]:enabled');
   if(key==='choWrite')next=null;
   next??=root.querySelector('[data-act=choRing]:enabled,[data-act=choSend]:enabled')||root.querySelector('[data-act=choUndo]:enabled');
   if(!next?.isConnected)next=root.querySelector('button:enabled');
   next?.focus({preventScroll:true});next?.scrollIntoView({block:'nearest'})
  }
  return true
 }
 document.addEventListener('keydown',event=>{
  if(here().id!=='choRide'||S.guest||S.hidden||dlg.open||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.defaultPrevented)return;
  if(event.target!==document.body&&(!paper.contains(event.target)||event.target.closest('textarea,input,select')))return;
  if(!/^[0123]$/.test(event.key)&&event.key!=='Backspace')return;
  const button=paper.querySelector(event.key==='Backspace'?'[data-act=choUndo]':'[data-act=choRing][data-val="'+event.key+'"]');
  if(!button)return;
  event.preventDefault();if(!event.repeat&&!button.disabled)button.click()
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 window.addEventListener('pagehide',()=>stop());
 Q.modules.push({
  block(r){
   if(!['choRide','choPin','choBand','choStrip','choStand','choAir','choPress','show-1','huttower-5'].includes(r.id))return '';
   const body=component(r.id,read());return body?'<div data-cho-panel="'+r.id+'">'+body+'</div>':''
  },hydrate,action,leave:stop
 });
})();
