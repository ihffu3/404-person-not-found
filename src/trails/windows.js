// 雨檐那扇窗。旧日志的时分照录，续页只出现在回城以后的网页。
(() => {
  'use strict';
  const connect=(from,to,label)=>(Q.more[from]??=[]).push([to,label]);
  const entry=(id,site,title,owner,date,text,meta)=>{
    Q.page(id,site,title,owner,date,text,meta);
    return (author,at,reply,links=[])=>Q.reply(id,author||owner,at,reply,{links})
  };
  connect('huteaves-5','winBlue','蓝帘子上缝的星星');
  connect('huteaves-6','winCall','写给江面电台的那个问题');
  connect('radio','winCall','回城来信 · 晚亮十分钟的窗');
  connect('dv','winClass','旧相纸 · 毕业照里的一格灯');

  Q.people['勺柄朝上']={id:'winKey',ico:'folder',sig:'饭盒里多塞一把勺。',online:'夜市收摊，等最后一只饭盒',
    hobby:'管灶间的钥匙，给缺耳朵的锅配木柄',friends:['线疙瘩','石头汤','雨檐'],
    avatars:['2018 白瓷勺缺了一角','2020 钥匙穿过勺柄','2022 旧汤锅配了两只新耳朵']};
  Q.people['线疙瘩']={id:'winThread',ico:'star',sig:'线别咬，我这儿有小剪子。',online:'下工以后，坐上车以前',
    hobby:'捡边角布，替同屋的人补伞和袖子',friends:['勺柄朝上','蚊香卷','小半卷'],
    avatars:['2019 蓝线头绕在指上','2021 缝歪的一颗星','2022 一只手在窗边']};

  const key=entry('winKey','home','一把钥匙，为什么挂着调羹','勺柄朝上','2018-08-18 18:57',
    '楼里最后一家也搬去新房了。阿姨交钥匙的时候从兜里摸出一把调羹，往钥匙环上一穿。让我把门关紧，从灶间走到楼下。',{skin:'lemon',
      tags:'厨房 钥匙 借还簿 值灶 针织厂 旧家属楼 热饭 调羹'});
  key('石头汤','2018-08-18 19:06','你试过没有？手一甩，别人就知道开饭了。');
  key('','2018-08-18 19:12','我塞兜里了，蹲下系鞋带，调羹硌了我一下。阿姨就等我这一蹲呢。');
  key('','2019-08-18 20:03','裁床那几位拿走了。吃饭前我在大门口系着鞋带，一摸口袋，心里真空。');
  key('','2020-08-18 19:30','今天还回来一整串，车缝组怕它不响，又穿了两把。');
  key('线疙瘩','2021-08-18 19:36','借你一小截蓝布裹住，隔着墙也听得见，打盹的师傅还以为又要开饭了。');
  key('','2022-08-18 19:53','装箱的姑娘拿走一把勺，又送回来一锅汤。下次还这么借。',[['winThread','问她拿回去做什么了']]);

  const thread=entry('winThread','home','布头按大小装了三只鞋盒','线疙瘩','2019-04-12 17:40',
    '进了针织厂，分在装箱，偏偏我最爱缝缝补补。裁床师傅每天给我捎一小袋布头。今天最大的那块，给台扇做了顶防尘帽。',{skin:'star',
      tags:'星星 补丁 装箱 蓝布帘 小剪子 缝纫'});
  thread('蚊香卷','2019-04-12 18:04','最小的匀我一点。给白猫做个围脖，它一低头，红布全埋进毛里了。');
  thread('','2020-07-15 17:47','你家猫的围脖做好了。量它脖子的时候手上多了三道，我给围脖也绣了三道。');
  thread('','2021-08-19 12:08','中号盒空了。厨房窗边有三个旧烟洞，我用碗沿描的月亮太大，改剪三颗星。',[['winBlue','屋里朝外拍的']]);
  thread('雨檐','2022-08-18 19:48','去年光看见一片蓝，今年总算看清了。我妈以前拿那块布给我包过书。');
  thread('','2022-08-18 19:55','翻了半天才找到绳头，拿勺子挑的。布边上一排字，上边还有你的乘法口诀呢。',[['winKey','勺是借的，担保人也在这儿']]);
  thread('','2023-07-20 16:52','攒齐三盒了，今晚给汤摊上那两只矮凳做坐垫。谁还留着以前的大针？',[['huteaves-6','去汤摊的树底下认凳子']]);

  const bell=entry('winBell','radio','八一八纳凉夜 · 四组错峰铃','短铅笔','2019-08-18 17:54',
    '北门针织厂广播室借江面电台一角，登一下今年的饭点。今晚各组隔十分钟下工。楼上的小灶一年轮一家，先看谁挂钥匙，再找那一组的铃。',{
      tags:'针织厂 排班表 工厂 轮班 纳凉夜 班次 下工铃 饭点 八一八 厂庆 值灶',
      detail:'八一八厂庆夜专用。先下工的先去操场摆桌，轮到管灶的小组派一人提前上楼。其余日子听本车间通知。\n去年是样衣间老师傅带班，铃在 18:40。从今年起按表上四组轮流当值，隔年顺延一格。',links:[['winKey','借灶间钥匙']]});
  bell('电波糖','2019-08-18 17:59','厂里又叫我回来搭一晚班。第一组的铃正赶在桥面风力播完那会儿。你们那个响两遍，我要避多久？');
  bell('','2019-08-18 18:02','头一下敲的是木梆子。让够一首儿歌的头两句就行。');
  bell('','2020-08-18 17:56','车缝掌勺。新表油墨没干，我把手翻过来，五根手指上印了五个零。');
  bell('勺柄朝上','2020-08-18 19:32','谁听得清两下中间隔多久？我一头钻进蒸汽里，出来已经拿了四只空碗。',[['winTap','那一晚的值机记录']]);
  bell('','2021-08-18 18:02','锁边的先取钥匙。楼道里放了一把梯子，蓝布挂上去就能撤。');
  bell('线疙瘩','2022-08-18 18:45','今年轮到我们装箱了。第一桌的师傅好，给我压了碗面，拿一只更大的碗盖着。');

  const photo=entry('winClass','dv','毕业照最上面那截，别裁','小光圈','2019-08-18 20:12',
    '给雨檐找出十年前的原片。你蹲下去，杆子倒露得更全。旧楼三扇窗挨着，只有一扇的落水管拐了个弯，给那家的排气扇让地方。',{
      tags:'毕业照 毕业相 合照 照片 老楼 同一扇窗 厨房 雨檐 排气扇 蓝布帘',
      detail:'逆光社外拍册　2009.06.24　栖川二中操场\n背题「最后一排请略往左」。下缘只留一排头顶。黑色横杆在雨檐头上，肘弯状落水管从灶间的右上角绕过。',links:[['huteaves','当年发在小屋里的那张']]});
  photo('雨檐','2019-08-18 20:16','就是给排气扇让地方的那一扇。我爸说弯头费料，非要跟隔壁拼一根管。');
  photo('小半卷','2019-08-18 20:27','从桥上往回拍，三扇窗里倒有两扇会发亮。最左边那块玻璃正对着厂门。');
  photo('','2019-08-18 20:31','那块是反光。门口的车一拐，白点从玻璃上横着滑过去。');
  photo('雨檐','2020-08-18 19:16','车上的表没问题。今天的铃正好压着车上的整点报时，我拍的是铃响前一刻。',[['huteaves-3','车上写的那一句']]);
  photo('','2021-08-18 20:38','今年也对上了。管子生锈了，跟小时候比，多了一条红边。',[['winBlue','从楼里拍同一个弯']]);
  photo('雨檐','2022-08-18 20:49','我在街对面朝上看。十几年过去，站到杆子底下，还是想把脖子缩一缩。',[['winWave','举过手的那一小段']]);

  const tap=entry('winTap','radio','车缝组的铃，前面多了一声','电波糖','2020-08-18 19:11',
    '傍晚开着外线试播，收进来一声短的木头响，隔一小会儿才是铃声。导播把两个时刻都写在值机纸上了。耳机没带也能翻。',{
      tags:'江面电台 木梆子 车缝组 提前几分钟 试播 工厂 下工铃 整点报时',
      links:[['winBell','对一对厂里的排班表']]});
  tap('短铅笔','2020-08-18 19:14','我打的梆子。楼上听见就拿手碰一下灯绳，楼下看见灯亮了，把饭盒往窗口送。');
  tap('勺柄朝上','2020-08-18 19:16','说清楚，空的往楼上送。热的我们走楼梯端下去。上回一只饭盒烫穿了网兜。');
  tap('雨檐','2020-08-18 19:27','我还怪司机看错表。车上收音机报整点的时候，厨房的灯已经亮了一小会儿。',[['huteaves-3','那一分钟的留言']]);
  tap('','2021-08-18 19:24','今年轮到锁边，我刚给桥上压着喇叭的师傅念完一条来信，就听见第一声。');
  tap('短铅笔','2022-08-18 19:28','播音桌换了，老梆子没扔。两个点还是照旧，差整整一分钟。');

  const blue=entry('winBlue','dv','蓝窗帘背面的三颗星','线疙瘩','2021-08-18 19:47',
    '社里借我的镜头太近，只拍清了几道针脚。星星给我缝反了，站在屋子里，能看见收口，看不见脸。明天我去楼下瞧瞧。',{
      tags:'蓝布帘 兰布帘 蓝窗帘 星星 窗帘 补丁 针织厂 布头',
      links:[['winClass','沿落水管看屋外的旧照片']]});
  blue('小半卷','2021-08-18 19:51','别换镜头。你刚才录着像走了十二步，收音里第八步有一声叮。');
  blue('线疙瘩','2021-08-18 19:55','那是钥匙磕着碗。我腾出一只手把帘子推开，落水管就贴我脸上。');
  blue('酸梅姐','2021-08-18 20:06','我坐在树底下看，最小那颗碰着窗框，风一吹就露出来。左尖缺一角。',[['huteaves-4','我在这儿约了明年的座']]);
  blue('雨檐','2022-08-18 19:43','我坐你上回说的位置了。原先觉得帘子太短，今天一开窗，正好够人伸出胳膊。',[['huteaves-5','还给楼上挥了下手']]);
  blue('','2022-08-18 19:51','我看见一只手。那个角度，树叶子底下露出来一只左手，脚边上两把矮凳。');

  const wave=entry('winWave','dv','街口固定镜头，多留一秒','小半卷','2022-08-18 20:32',
    '雨檐说等我收机器，请我喝杯凉的。收的时候镜头没盖好，又带进来一秒。留了窗框和树下两只手，往前翻一点能看见递饭盒。',{
      tags:'招手 挥手 手势 饭盒 窗户 蓝帘子 星星 回城',
      links:[['winBlue','帘子上的缺口'],['huteaves-5','树荫下的那个人']]});
  wave('酸梅姐','2022-08-18 20:36','我只记得雨檐举着杯子，把衣领浇了个透。坐下了才跟我说，那杯汤没喝过。');
  wave('雨檐','2022-08-18 20:39','手里有东西就举不利索。我换左手了。');
  wave('线疙瘩','2022-08-18 20:47','前面那下我在让他们松绳，网袋勒住了。后头那一下，你得放慢了往树下面看。');
  wave('','2022-08-18 20:50','停在第二下，这时候袋子已经解了。谁拍的台阶？我鞋上多了个饭粒。');
  wave('雨檐','2023-07-20 17:13','绕过街口又坐回树下那只凳子。这回我先把杯子放地上了。',[['huteaves-6','从今天起不用赶回程车了']]);

  const call=entry('winCall','radio','同一扇窗，为什么每年都晚亮十分钟','雨檐','2022-08-18 21:12',
    '寄给电台四个钟点。每年八月十八我都走这座桥，小时候厨房的灯一亮，妈妈就会从里面探个头。我以为楼里这位也在等人。',{
      tags:'回城网友 十分钟 晚亮十分钟 晚亮十份钟 同一扇窗 一扇窗 窗户 毕业照 厂里排班 蓝布帘 亮灯',
      detail:'2019　18:49　买过一站。\n2020　18:59　司机让我看了三块表。\n2021　19:09　酸梅姐替我记下来的。\n2022　19:19　坐在路边，两根手指上都有汤。',links:[['huteaves-5','最后那晚的留言']]});
  call('酸梅姐','2022-08-18 21:18','去年你在车上，我在树下。灯一亮我就把那段话发了，你看看发帖的时间。',[['huteaves-4','就是这一条']]);
  call('短铅笔','2022-08-18 21:23','楼里那位？你猜猜四年的饭票，我盖了几个组的章。',[['winBell','八一八的铃点全在这儿']]);
  call('雨檐','2022-08-18 21:29','我妈搬家的时候把调羹也留下了，我还当她是忘了拿。');
  call('勺柄朝上','2022-08-18 21:35','阿姨来过几回，只拿走她那盆葱。偶尔上来吃，跟我们挤一条长凳。',[['winKey','翻过钥匙牌就看到了']]);
  call('电波糖','2022-08-18 21:43','我们收的是回城故事。讲那扇窗就好，门牌我用白纸糊住了。');
  call('线疙瘩','2023-07-20 17:28','今年你再来，我给你留靠窗的位子。坐到里面往下看，矮凳小得只剩两个点。',[['winWave','拍到了谁在挥手吗']]);
  call('','2023-08-17 08:20','明晚不用买票。我也想把这四年讲给妈妈听。谁来帮我把纸片按顺序别好？',[['huteaves-6','小屋里留个座']]);

  const navy='#262149',saffron='#ffd27b',cream='#fff2b2',blueInk='#293975';
  function pane(g,x,y,stars){
    const {box,pt,glow,poly,line,dot,star}=g;
    glow(x+21,y+16,45,'#ffba6277');
    box(x-2,y-2,48,42,navy);box(x,y,44,38,'#e39657');
    box(x+2,y+2,40,33,saffron);box(x+2,y+3,40,8,cream);
    for(let i=0;i<4;i++)box(x+3+i*5,y+27-i%2*3,3,7+i%2*3,['#955657','#cb6055','#895458','#ae754d'][i]);
    box(x,y+32,43,4,'#85474d');box(x+23,y+22,12,9,'#b35448');box(x+22,y+22,14,2,cream);
    box(x+28,y+20,3,2,navy);box(x+24,y+24,3,5,'#dea96c');
    for(const k of [0,2,-2])line(x+30+k,y+17+k,x+31+k,y+15+k,'#fff1ae');
    box(x+21,y,2,38,'#754065');box(x,y+11,44,2,'#754065');
    poly('#4267b0',[x,y,x+15,y,x+11,y+13,x+6,y+23,x+10,y+35,x,y+35]);
    poly('#5c88be',[x+3,y,x+11,y,x+5,y+22,x+7,y+34,x+3,y+35]);
    box(x,y+22,7,2,'#ec8768');box(x+3,y+22,3,1,saffron);
    if(stars){star(x+9,y+6,cream,2);star(x+4,y+14,cream,1);star(x+3,y+29,cream,2)}
    else for(let i=3;i<18;i+=5)box(x,y+i,8,1,'#a1badd');
    dot(x+36,y+6,5,5,'#9d554f');dot(x+36,y+6,4,4,cream);
    for(const [i,j] of [[-1,-4],[-4,2],[3,3]])line(x+36,y+6,x+36+i,y+6+j,'#af6650',2);
    pt(x+36,y+6,navy);box(x+17,y+4,3,2,'#fffdcf');glow(x+18,y+5,9,'#ffffc488')
  }
  function school(c,later){
    const g=art(c,252,125),{box,pt,grad,glow,dot,line,poly,wire,star}=g;
    grad(0,78,...(later?['#292867','#5e4f9a','#d485ac','#ffc486']:['#4b83b9','#a5c1d1','#ffc993','#ffdfa8']));
    for(let n=0;n<43;n++){
      if(later)pt((n*59+5)%252,(n*37+8)%41,n%3?'#c0cdfc':cream);
      else box((n*61+8)%263,14+(n*13)%24,2+n%12,1,'#ffe6bc9e')
    }
    if(later){dot(211,14,7,7,cream);dot(208,12,7,7,'#514889');star(219,15,saffron,1)}
    for(let x=-2;x<260;x+=15){
      const y=21+((x+2)*11)%23;
      box(x,y,13+x%9,40,'#776889');box(x+4,y-3,4,4,'#776889')
    }
    wire(-2,2,101,16,10,navy);wire(102,16,251,-6,21,navy);
    wire(-2,6,101,20,13,navy);wire(102,20,251,-2,24,navy);
    box(100,5,4,44,navy);box(92,14,19,2,navy);box(92,19,19,2,navy);box(103,7,1,36,'#b67971');
    for(let k=0;k<2;k++){box(166+5*k,26,4,19,navy);box(165+5*k,26,6,2,'#b17473')}
    box(0,40,252,85,later?'#6c5074':'#ac7369');
    for(let i=0;i<85;i++)box((i*53+8)%252,45+(i*17)%66,5+i%5,1,i%2?'#462d574c':'#ffc4923e');
    box(0,37,252,3,'#ffbb8c');box(0,39,252,5,'#403052');box(0,44,252,2,'#76526a');
    for(const x of [1,78,169,246]){box(x,46,5,59,'#674866');box(x+1,46,1,59,'#bc7e75')}
    for(const x of [20,104,188]){
      box(x-5,53,54,49,'#583c5b');box(x-4,52,51,3,'#f7ad83');
      box(x-3,56,49,43,'#71496a');box(x-1,57,46,39,navy);
      for(let i=0;i<2;i++)for(let j=0;j<3;j++)box(x+22*i,58+j*13,21,11,['#494d82','#7d79a6','#aa819a'][(i+j)%3]);
      box(x-6,98,56,3,navy);box(x-6,98,56,1,'#ec9b7c')
    }
    for(let n=0;n<2;n++)poly(n?'#ffd88d':'#ffac74',[27+8*n,91,45+8*n,61,50+8*n,61,33+8*n,91]);
    for(let n=0;n<7;n++)box(192+5*n,90-4*n,7,3,navy);
    for(let x of [89,180]){box(x,49,3,51,navy);box(x,49,1,48,'#a78680')}
    pane(g,104,58,later);
    for(let i=0;i<2;i++){
      const col=i?(later?'#d98566':'#abb4aa'):navy,k=i?2:5;
      line(144,40,144,48,col,k);line(144,48,156,55,col,k);line(156,55,156,108,col,k)
    }
    for(let y of [60,85])box(154,y,8,3,navy);
    box(0,102,252,4,navy);box(0,102,252,1,'#dda07d');box(0,106,252,19,'#67476d');
    for(let i=0;i<30;i++){
      const x=i%2?249-(i*7%23):i*5%18,y=50+(i*23)%71;
      dot(x,y,4+i%6,5+i%4,['#244560','#41616a','#69947f'][i%3])
    }
    if(!later){
      for(let i=0;i<13;i++){
        const x=i*21-2,y=117+((i*7)%5)+(i===5?5:0);
        dot(x,y,9,10,navy);dot(x-2,y-5,6,4,'#40334f');
        if(i%2===0){dot(x-5,y-8,3,3,navy);box(x-6,y-7,4,2,'#ef9979')}
        if(i%3)box(x+6,y,2,4,'#e19e7e');
        box(x-2,y-9,5,1,'#876174')
      }
    }else{
      wire(-3,92,253,78,25,navy);glow(122,72,30,'#ffc16344');star(115,66,'#fffcbc',2)
    }
  }
  function cloth(c,n){
    const {box,line,poly,pt,dot}=art(c,198,64);
    box(0,0,198,64,'#34589a');
    for(let x=0;x<202;x+=13){
      box(x,0,3,64,'#284785');box(x+3,0,3,64,'#345496');box(x+8,0,2,64,'#426aaa')
    }
    for(let y of [4,59])for(let x=0;x<198;x+=5)box(x,y,3,1,'#93abc9');
    const pattern=[0,-15,4,-5,15,-4,7,3,10,14,0,8,-11,14,-7,2,-15,-4,-4,-5];
    for(let k=0;k<3;k++){
      const x=33+66*k,y=[31,33,36][k],s=[1,1.28,.78][k];
      const a=pattern.map((v,i)=>(i%2?y:x)+Math.round(v*s));
      poly(navy,a.map(v=>v+2));poly(['#f4a969','#ffdf87','#f1b9c0'][k],a);
      for(let j=0;j<20;j+=2){
        const x1=a[j],y1=a[j+1],x2=a[(j+2)%20],y2=a[(j+3)%20];
        line(x1,y1,x2,y2,'#fffbc6');
        for(let u=1;u<9;u+=4){
          const X=x+(x1-x)*.82+(x2-x1)*u*.09,Y=y+(y1-y)*.82+(y2-y1)*u*.09;
          box(X,Y,2,1,'#a15859')
        }
      }
      if(k===2){line(x-12,y-4,x-9,y-2,'#335399',2);line(x-11,y-3,x-15,y+5,'#f8bbbd');pt(x-14,y+5,cream)}
      if(k===n){dot(x+13,10,3,3,navy);dot(x+13,9,3,3,'#de4e60');pt(x+12,8,cream);line(x+13,12,x+6,18,'#eee9dd')}
    }
  }
  function iron(c,back){
    const {box,line,dot,poly,star}=art(c,148,40);
    for(let i=0;i<3;i++){
      const x=57+i*6,y=10+i*7;
      line(26,23,x,y+4,navy,6);line(26,23,x,y+4,'#f5bb69',4);
      box(x-4,y,10,8,navy);box(x-3,y+1,8,6,'#f2af59');box(x-1,y,2,3,navy)
    }
    line(21,22,114,14,navy,9);line(21,23,114,15,'#8795a3',6);line(22,23,113,15,'#f6e9d7',2);
    dot(119,16,19,12,navy);dot(119,15,18,11,'#e9ecdc');dot(117,15,15,9,'#8494a5');
    dot(121,13,12,8,'#b5c9cb');line(117,10,123,9,'#fff7df',2);star(131,14,'#fffaf3',2);
    dot(24,21,14,13,navy);dot(24,20,13,12,'#d99557');dot(24,20,10,9,'#fff5ce');dot(24,20,8,7,'#976747');
    dot(24,21,7,6,'#fff5ce');line(25,27,23,33,navy,2);
    if(back)poly('#d35145',[16,11,3,6,4,21,17,17,21,24,23,16,36,7,22,5])
  }
  // 近景只画双方的手和饭盒。不补拍任何人的脸或门牌。
  function waveFrame(c,k){
    const g=art(c,196,106),{box,line,dot,poly,glow,wire,star}=g;
    g.grad(0,106,'#3c356f','#b879af','#ffac89','#925d7a');
    for(let i=0;i<13;i++){
      const x=i*11,y=37+((i*17)%35);box(x,y,9,85,'#574577');
      for(let j=2;j<38;j+=6)box(x+2,y+j,3,2,(j+x)%3===1?saffron:'#76528a')
    }
    wire(0,8,128,-6,24,navy);wire(0,13,128,-2,25,navy);
    star(64,8,cream,1);star(95,20,cream,2);
    box(113,0,83,106,'#704e70');box(113,0,5,106,'#ba7372');box(118,0,74,3,navy);
    for(let i=0;i<33;i++)box(121+(i*31)%70,5+i*7%100,5,1,'#c58f7959');
    pane(g,132,10,true);box(125,49,59,4,navy);box(125,49,59,1,'#fa976f');
    box(180,0,5,104,navy);box(181,0,2,103,'#ad6559');box(179,67,7,3,navy);
    box(147,19,3,30,'#71425c');box(141,48,28,2,'#ffc985');
    for(let i=0;i<43;i++){
      const x=i*19%110-11,y=68+((i*31)%52)+x*.23;
      dot(x,y,11,10,['#495275','#20395f','#2d305c','#313865'][i%4])
    }
    glow(150,35,26,'#ffd17755');
    function hand(x,y,flip,below){
      const tone=below?'#bc756a':'#ffce8b',sleeve=below?'#d66451':'#477eac';
      const X=x+flip*6,Y=y+21;
      line(x,y+4,X,Y,navy,8);line(x+1,y+3,X+1,Y-1,sleeve,6);
      line(x+1,y+2,x+flip*2+1,y+9,tone,5);box(x-1,y-6,9,12,navy);box(x,y-5,7,10,tone);
      for(let i=0;i<4;i++){const h=3+(i%3)+(i===1?2:0);box(x+2*i-1,y-6-h,3,h+3,navy);box(x+2*i,y-5-h,1,h+2,tone)}
      line(x+3-flip*3,y+2,x+3-flip*8,y-4,navy,3);
      line(x+4-flip*3,y+2,x+4-flip*8,y-3,tone);
      box(X-1,Y-3,10,5,sleeve)
    }
    if(k<=1){
      const y=k?52:72;
      line(139,41,125,y,navy,1);line(128,45,109,y,navy,1);
      box(106,y,22,12,navy);box(108,y+2,18,7,'#81a4ad');box(107,y+1,20,2,cream);box(114,y,6,2,'#df7048');
      for(let i=0;i<5;i++)line(106+i*4,y+2,110+i*4,y+11,'#765977');
      if(k===0)box(129,40,12,5,'#de945e')
    }
    if(k===1||k===3)hand(k===1?128:134,25,1,false);
    if(k>=2)hand(62,77,-1,true)
  }
  // 星空原画右侧，前排楼顶和电线杆之间。完全在画布内，不新建会吃掉点击的浮层。
  function litWindow(){
    const g=art(null,55,74),{box,line,pt,glow,star}=g;
    box(24,0,1,20,navy);box(19,3,11,1,navy);box(21,6,7,1,navy);pt(24,0,cream);
    box(14,11,14,8,'#493c72');box(15,12,10,1,'#ed967d');
    box(3,19,49,55,'#393564');box(47,19,5,55,'#65477b');box(0,18,54,3,navy);box(0,17,54,1,'#ea9293');
    for(let i=0;i<31;i++)box(4+i*11%40,25+i*7%46,3,1,'#59487c');
    for(const x of [8,20,32])for(const y of [25,42,59]){
      box(x-1,y-1,11,14,navy);box(x,y,9,12,'#5a5499');box(x+4,y,1,12,navy);box(x,y+4,9,1,navy);
      box(x-2,y+12,13,1,'#7d6798')
    }
    line(28,20,28,22,'#d78070');line(28,22,31,24,'#d78070');box(31,24,1,49,'#885584');
    glow(24,30,20,'#ff9e549e');box(19,24,11,14,navy);box(20,25,9,12,'#ffbe55');
    box(20,25,9,4,cream);box(24,25,1,12,'#af5c68');box(20,29,9,1,'#af5c68');
    box(20,25,3,12,'#3887b8');box(21,27,1,1,cream);star(21,32,cream,1);
    box(25,35,4,2,'#ac4150');box(26,34,2,1,cream);box(18,37,13,1,'#ffc17d');
    star(27,26,'#fff7c6',1);glow(26,30,10,'#fff78d70');
    for(let i=0;i<5;i++)pt(29+i%3,21-i*3,'#ffc685');
    return g.c
  }

  const groups=['裁床','车缝','锁边','装箱'];
  const observations=['18:49','18:59','19:09','19:19'];
  const times=['18:50','19:00','19:10','19:20'];
  const state=()=>S.tasks.win&&typeof S.tasks.win==='object'&&!Array.isArray(S.tasks.win)?S.tasks.win:{};
  const choose=(n,k,alt=-1)=>Number.isInteger(n)&&n>=0&&n<k?n:alt;
  const offset=s=>Number.isInteger(s.offset)&&Math.abs(s.offset)<=3?s.offset:0;
  const shifted=(n,d)=>{const t=1130+n*10+d;return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
  const relative=d=>d===0?'与下工铃同时':d<0?'铃前 '+(-d)+' 分钟':'铃后 '+d+' 分钟';
  const controls=(...args)=>'<div class="choices">'+args.join('')+'</div>';
  const status=text=>text?'<div class="win-note" role="status">'+esc(text)+'</div>':'';
  const canvas=(id,label)=>'<canvas data-win-art="'+id+'" role="img" aria-label="'+esc(label)+'"></canvas>';
  const press=(name,title,v,cur,cls='tool')=>b('win'+name,title,v,cls,'aria-pressed="'+(v===cur)+'"');
  const route=()=>a('winCall','回电台 · 四个钟点');
  const oldHome=()=>a('huteaves-6','回雨檐的小屋看留言');
  function progress(s){
    return controls(a('winClass',(s.photo?'✓ ':'')+'毕业照'),a('winBell',(s.timed?'✓ ':'')+'排班表'),a('winKey',(s.key?'✓ ':'')+'钥匙牌'))
  }
  function photoDesk(s){
    const k=choose(s.pane,3),later=!!s.later;
    const caption=['左边是反光的玻璃，白点跟着车走。看看落水管往哪儿拐。','中间这一格！落水管在右上角绕过排气扇。两年都在这里。','右边的斜线是一截楼梯，灯只随脚步亮。灶间那边有排气扇。'];
    const year=later?'2022.08.18':'2009.06.24';
    const img=canvas('school','屋顶横杆下有三扇窗，左窗斜着两道亮光，中窗右上角的落水管绕过圆形排气扇，右窗里有楼梯。'+(later?'蓝帘多了三颗星。':'前排露出一排同学的头顶。'));
    if(S.guest)return '<div class="win-film">'+img+'</div>';
    return '<div class="win-film"><div class="win-band"><b>DV　／　'+year+'</b><span>灶间在哪一格？</span></div><div class="win-crop">'+img+
      '<div class="win-grid">'+['左窗','中窗','右窗'].map((t,i)=>'<button type="button" data-act="winPane" data-val="'+i+'" aria-pressed="'+(i===k)+'"><span>'+t+'</span></button>').join('')+'</div></div></div>'+
      controls(press('Era','毕业照 · 09 年',0,+later),press('Era','街景 · 22 年',1,+later))+
      status(caption[k]||'雨檐说，家里的排气扇把落水管挤弯了。点照片上的窗。')+
      controls(s.photo&&!s.timed?a('winBell','看看四年饭点为什么不同'):s.photo&&!s.key?a('winKey','去找厨房钥匙'):'',route())
  }
  function keyTag(s){
    const flip=!!s.key&&!s.closed;
    const tag='<span class="win-tag">'+canvas('iron','钥匙环上穿着一把白铁调羹。')+
      '<b>'+(flip?'背面　·　值灶交接':'正面　·　旧灶间')+'</b><span>'+
      (flip?'2018　住户退钥。家属楼的厨房改作公用热饭间。八一八当晚按组借还。':'阿姨说，一下楼就能知道，钥匙还在不在自己身上。')+
      '</span>'+(flip?'<span class="win-stamp">裁床　→　车缝　→　锁边　→　装箱</span>':'')+'</span>';
    if(S.guest)return tag;
    return '<button type="button" class="win-turn" data-act="winTurn" aria-pressed="'+flip+'">'+tag+
      '<span class="win-flip">'+(flip?'翻回正面':'翻看背面的借用章')+'　↺</span></button>'+
      (s.key?status('八一八的开灶人换过四组。钥匙牌记好了。'):'')+
      controls(!s.photo?a('winClass','旧灶间是哪扇窗？'):!s.timed?a('winBell','再核对当班时间'):'',route())
  }
  function tape(s){
    const k=choose(s.tap,2);
    const events=['梆子　18:59','下工铃　19:00'];
    const words=['第一声短，听到这里楼上拉灯。窗子一亮，送饭盒的人就知道网袋放下来了。','第二声长，车缝组下工。开灯比它早了一分钟。'];
    return '<div class="win-log"><b>江面电台　外线值机纸　2020.08.18</b>'+
      events.map((name,i)=>{
        const ticks=Array.from({length:30},(_,j)=>'<i style="height:'+Math.round((i?Math.abs(Math.sin(j*.63))*.8/(1+j/30):Math.abs(Math.sin(j*.9))*4/(j+4))*89+8)+'%"></i>').join('');
        return S.guest?'<div>'+name+'</div>':'<button data-act="winTap" data-val="'+i+'" aria-pressed="'+(k===i)+'"><span>'+name+'</span><span class="win-bars" aria-hidden="true">'+ticks+'</span></button>'
      }).join('')+'</div>'+(!S.guest?status(words[k]||'点开这两笔，看看值机员的旁注。')+controls(route()):'')
  }
  function tuningNote(s,d){
    if(s.dialError)return '试灯和留言没重合。车缝组的下工铃在整点，灯是在铃前还是铃后亮的？';
    if(s.timed)return d===-1?'已对准。梆子早一分钟，灯跟着梆子亮。四次留言都能对上。':'原先对好的四个钟点已夹进节目笺。这里可以试别的时差。';
    return Q.compactReading()?'让试灯和四年留言对上。':'把「试灯」调到四年留言都吻合的位置。'
  }
  function dial(s){
    const d=offset(s);
    if(S.guest)return '<div class="win-log"><b>八一八　历年值灶表　／　下工铃</b>'+
      groups.map((group,i)=>'<div>'+(2019+i)+'　'+group+'　'+times[i]+'</div>').join('')+'</div>';
    const grid='<div class="win-meters" data-aligned="'+(!!s.timed&&d===-1)+'"><div class="win-line"><b>年份</b><b>当值</b><b>铃响</b><b>留言</b><b>试灯</b></div>'+
      groups.map((group,i)=>'<div class="win-line"><span>'+(2019+i)+'</span><span>'+group+'</span><span>'+times[i]+'</span><span>'+observations[i]+'</span><strong data-win-time="'+i+'">'+shifted(i,d)+'</strong></div>').join('')+'</div>';
    return '<div class="win-tuner">'+grid+
      '<div class="win-scale"><label for="winMinute">'+(Q.compactReading()?'试灯':'试着挪动开灯时刻')+'</label><output for="winMinute">'+relative(d)+'</output></div>'+
      '<div class="win-dial">'+b('winStep','早一分',-1,'tool',d===-3?'disabled':'')+
      '<input id="winMinute" type="range" min="-3" max="3" step="1" value="'+d+'" aria-valuetext="'+relative(d)+'">'+b('winStep','晚一分',1,'tool',d===3?'disabled':'')+'</div></div>'+
      controls(b('winAlign','把四行叠起来','','primary'),a('winTap','哪一声叫楼上开灯？'))+
      status(tuningNote(s,d))+
      controls(!s.photo?a('winClass','看看毕业照里是哪格窗'):'',route())
  }
  function stars(s){
    const k=choose(s.star,3);
    const notes=['靠左的橘布。裁床师傅剪掉半截袖子，布边留着排针眼。','中间是只倒过来的黄口袋。有一次盛了把瓜子，补进帘子里还沙沙响。','右边的粉星星缺一角，树下的人能看见。问问她，哪一天等到了雨檐。'];
    return '<div class="win-film">'+canvas('cloth','蓝布上缝着橘、黄、粉三颗布星。最右边一颗缺了个尖。')+'</div>'+
      (S.guest?'':controls(...['左边的橘星','中间的黄星','右边的粉星'].map((t,i)=>press('Star',t,i,k)))+
      status(notes[k]||'补帘子的人在三颗星下面各塞了一张小字条。')+controls(a('winWave','第二年那晚的街景'),route()))
  }
  function film(s){
    const k=choose(s.frame,4,0);
    const notes=['网兜从楼上垂下来。装好空饭盒，楼下的人把绳子绷紧。','第一下。楼上的人扬起手，让他们松绳。','树叶底下，一只左手举起来。杯子已经换到右手了。','第二下。饭盒早就拿走了，两个人还在挥手。'];
    return '<div class="win-film"><div class="win-band"><b>街口　008　／　'+['19:19:01','19:19:04','19:19:07','19:19:08'][k]+'</b><span>小半卷</span></div>'+
      canvas('wave',notes[k])+'</div>'+
      (S.guest?'':controls(...['放下网袋','第一下','树荫里','再留一秒'].map((t,i)=>press('Frame',t,i,k)))+status(notes[k])+
      (s.done&&k===3&&!s.echo?controls(b('winEcho','把这两下都剪进回信','','primary')):'')+
      (s.echo?status('雨檐把那只玻璃杯画在了回信的角落。'):'')+
      controls(route(),s.done?oldHome():''))
  }
  function desktopGift(s){
    const sky=S.wall==='sky';
    return '<div class="win-gift">'+canvas('tower','星空里一栋三层小楼，顶楼中间的窗口亮着，蓝帘子上有颗星。')+
      '<div><b>'+Q.postDate(s.day)+'　电波糖</b><p>四年，四个组。替你把灶间那盏灯留在了星空里。'+(sky?'在右边电线杆的左下方。':'你现在的壁纸照旧，换回星空就能看见。')+'</p>'+
      controls(b('winView',sky?'最小化看亮窗':'换回星空看亮窗','','primary'),
        sky&&['old','now','rod'].includes(s.previous)?b('winRestore','换回原壁纸'):'')+'</div></div>'+
      controls(a('winWave',s.echo?'再看隔街招手':'放到最后一秒，回封信'),oldHome())
  }
  const guesses=['车上的钟每年慢十分钟','厨房轮值，跟着当班的饭点亮灯','妈妈每年等晚一班的车'];
  function studio(s){
    if(s.done)return S.guest?status('回城故事　四个小组的热饭间，灯在饭铃前一分钟亮。'):desktopGift(s)+progress(s);
    if(S.guest)return '';
    const choice=choose(s.choice,3);
    const message={need:'先夹好毕业照、排班表和钥匙牌。打钩的留着，缺哪张就去看哪张。',guess:'给电台挑一句能核对的回话。',clock:'司机给雨檐看过三块表。可街边的酸梅姐也记下了同一刻。',mum:'阿姨回来过。但她还拿着这把钥匙吗？翻到钥匙牌背面看看。'};
    return '<div class="win-studio"><b>'+(s.key&&s.photo&&s.timed?'每年晚亮十分钟，为什么？':'先查三样旧物，找开灯的人')+'</b>'+progress(s)+'<div class="win-times">'+observations.map((t,i)=>'<span>'+(2019+i)+'　<strong>'+t+'</strong></span>').join('')+
      '</div></div><div class="win-answer">'+guesses.map((t,i)=>press('Choice',t,i,choice,'win-guess')).join('')+'</div>'+
      controls(b('winTell','录入节目笺','','primary'))+
      status((s.error==='need'&&s.key&&s.photo&&s.timed?'三张都齐了。挑一条说得通的回复。':Object.hasOwn(message,s.error)?message[s.error]:''))
  }
  function letter(s){
    if(!s.done)return '';
    return '<div class="win-return"><b>'+Q.postDate(s.echo?s.echoDay:s.day)+'　雨檐</b><p>'+
      (s.echo?'我把最后一秒给妈看了两遍。她拿着调羹，先挥一下叫我松手，又挥一下。我说碗都洗好了。她说，第二下是跟你打招呼呀。':'妈听到开灶的那一段，伸手往自己口袋里摸。她问，窗子里那个人，到底举了几回手？')+
      '</p>'+(S.guest?'':controls(a('winWave',s.echo?'再放一遍':'去看镜头多留的一秒')))+'</div>'
  }
  function panel(id){
    const s=state();
    switch(id){
      case 'winCall':return studio(s);
      case 'winBell':return dial(s);
      case 'winTap':return tape(s);
      case 'winClass':return photoDesk(s);
      case 'winKey':return keyTag(s);
      case 'winBlue':return stars(s);
      case 'winWave':return film(s);
      case 'huteaves-6':return letter(s);
      case 'winThread':return S.guest?'':controls(a('winBlue','中号盒里的布去了哪里'),route());
      default:return ''
    }
  }
  function wall(){
    if(S.wall!=='sky'||!state().done)return;
    const c=$('sky');
    if(c?.width===540&&c.height===310)c.getContext('2d').drawImage(litWindow(),414,163)
  }
  function hydrate(el){
    const s=state();
    for(const c of el.querySelectorAll('canvas[data-win-art]')){
      switch(c.dataset.winArt){
        case 'school':school(c,!!s.later);break;
        case 'iron':iron(c,!!s.key&&!s.closed);break;
        case 'cloth':cloth(c,choose(s.star,3));break;
        case 'wave':waveFrame(c,choose(s.frame,4,0));break;
        case 'tower':c.width=55;c.height=74;c.getContext('2d').drawImage(litWindow(),0,0);break
      }
    }
    for(const input of el.querySelectorAll('#winMinute')){
      input.oninput=()=>{
        if(S.guest)return;
        const d=Number(input.value),root=input.closest('[data-win-panel]');
        S.tasks.win=state();S.tasks.win.offset=d;S.tasks.win.dialError=false;
        input.setAttribute('aria-valuetext',relative(d));
        root.querySelector('output').textContent=relative(d);
        root.querySelectorAll('[data-win-time]').forEach(t=>t.textContent=shifted(+t.dataset.winTime,d));
        root.querySelector('.win-meters').dataset.aligned=String(!!S.tasks.win.timed&&d===-1);
        root.querySelectorAll('[data-act=winStep]').forEach(t=>t.disabled=d===3*(+t.dataset.val));
        root.querySelector('.win-note').textContent=tuningNote(S.tasks.win,d);
        persist()
      }
    }
  }
  function repaint(root,btn,key,val){
    const focused=document.activeElement===btn,active=btn.matches(':focus-visible');
    root.innerHTML=panel(root.dataset.winPanel);hydrate(root);
    if(!focused)return;
    const next=Array.from(root.querySelectorAll('[data-act]:not(:disabled)')).find(b=>b.dataset.act===key&&(b.dataset.val??'')===val)
      ||root.querySelector('input,button:not(:disabled)');
    if(!next)return;
    next.focus({preventScroll:true});
    if(active)next.scrollIntoView({block:'nearest',inline:'nearest'})
  }
  Q.modules.push({
    block(r){
      const html=panel(r.id);
      return html?'<section class="win-story" data-win-panel="'+r.id+'">'+html+'</section>':''
    },
    hydrate,wall,
    action(key,val,btn){
      if(!key.startsWith('win'))return false;
      const root=btn?.closest('[data-win-panel]');
      if(!root||S.guest)return false;
      const s=state();S.tasks.win=s;
      let toast='';
      switch(key){
        case 'winEra':s.later=+val===1;break;
        case 'winPane':
          s.pane=+val;
          if(s.pane===1&&!s.photo){s.photo=true;toast='毕业照已夹好。照片里的厨房找到了。'}
          break;
        case 'winTurn':
          if(s.key)s.closed=!s.closed;
          else{s.key=true;s.closed=false;toast='已记下旧灶间的四个借用章。'}
          break;
        case 'winTap':s.tap=+val;break;
        case 'winStep':
          s.offset=Math.min(3,Math.max(-3,offset(s)+Number(val)));s.dialError=false;
          break;
        case 'winAlign':
          s.dialError=offset(s)!==-1;
          if(s.dialError){s.misses=Number(s.misses||0)+1;toast='还差一点。可以查值机纸。'}
          else{s.timed=true;toast='四个时间都能对上了。'}
          break;
        case 'winStar':s.star=+val;break;
        case 'winFrame':s.frame=+val;break;
        case 'winChoice':s.choice=+val;s.error='';break;
        case 'winTell':
          if(s.done)break;
          if(!s.photo||!s.timed||!s.key)s.error='need';
          else if(s.choice===0)s.error='clock';
          else if(s.choice===2)s.error='mum';
          else if(s.choice!==1)s.error='guess';
          else{
            if(!s.done)s.day=Q.playerDay();
            s.done=true;s.error='';wallpaper();
            toast='江面电台收下了这四个钟点。星空里多了一盏灯。'
          }
          if(s.error){s.misses=Number(s.misses||0)+1;toast=s.error==='need'?'还有纸片没夹进来。':'再核一下回城的几句留言。'}
          break;
        case 'winEcho':
          if(s.done&&s.frame===3){
            if(!s.echo)s.echoDay=Q.playerDay();
            s.echo=true;toast='雨檐在小屋里回了一句话。'
          }
          break;
        case 'winView':
          if(!s.done)return true;
          if(S.wall!=='sky'){s.previous=S.wall;S.wall='sky';wallpaper()}
          hideWindow();return true;
        case 'winRestore':
          if(s.done&&['old','now','rod'].includes(s.previous)){
            S.wall=s.previous;delete s.previous;wallpaper();toast='原来的壁纸回来了，亮窗仍然留在星空里。'
          }
          break;
        default:return false
      }
      repaint(root,btn,key,val);persist();
      if(toast)notify(toast);
      return true
    }
  })
})();
