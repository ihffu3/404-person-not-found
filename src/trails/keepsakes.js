// 风铃小屋，头像背题。原图的年份和这次整理公开的日期分开记，旧帖不另插楼。
(() => {
  'use strict';
  const notes=[
    {
      id:'kpsNib',who:'小鱼干',home:'rodLetter',from:'rodLetter-3',avatar:1,
      title:'蓝铅笔穿一件报纸袖子',icon:'一截蓝铅笔',link:'饭盒外头的小口袋，还装过一支笔',
      at:'2015-09-01 19:16',publicAt:'2023-08-17 15:26',
      text:'新铅笔太长，合不上盒子。斜着放，左上角和右下角全归它。今天先照着它画一道线，等能放直了再画一道。',
      tags:'蓝铅笔 一截蓝铅笔 短铅笔 铅笔头 蓝铅比 铅笔套 纸套 报纸袖子 小屋头像 头像背面',
      detail:'方格本上沿　按纸上的日子抄。只描了铅笔和我卷的纸袖子，底下垫着的纸另收。左边尖，右边平，平的那头缠过一圈透明胶。',
      entries:[
        ['2016-04-14 17:48','放直了。铅笔盒里那把小尺横过来就把笔挤到上头，今天放学一路咯噔咯噔。'],
        ['2019-09-01 18:57','换小屋的图。照着旧线描了两遍，原来能从左上角顶到右下角的，现在只剩手心这么长。写半行字，手指头就碰到纸。'],
        ['2020-02-28 15:31','拿旧报纸搓了个小筒，套在蓝的那头。露出来半个「晴」。写完拔下来，掉个头扣住笔尖，就不扎兜了。'],
        ['2023-08-17 15:26','找到纸袖子啦。爸爸塞在饭盒外面的小袋里，底下还压了根细皮筋。我拿回去在方格本上试了一下，笔芯能用。','',[['rodLetter-3','那只装得太满的小袋子']]],
        ['2023-08-17 15:41','皮筋原先拴在勺子上。蓝铅笔放进去，我一摸，咦，今天勺柄怎么变圆了。','小鱼干爸'],
        ['2023-08-17 16:02','你还把纸筒挪到尖的那头，说这样好，碰着勺子不掉灰。我可还要拿它写字啊。']
      ],
      ask:'她写字时，纸筒套在哪一头？',options:['套住笔尖','套在平头上'],answer:1,
      captions:['蓝铅笔缩到手心这么长，右边留着半截报纸。','带着半个「晴」字的纸筒盖住笔尖。','报纸接在笔尾，笔尖在方格纸上画出一朵小云。'],
      words:['翻到纸背，看看她给铅笔做的袖子。','小鱼干爸　「好啦，这样往袋里插，碰不到勺子。」　她的本子还摊着呢。','小鱼干　「接起来，手指头就不蹭纸了。纸套上只剩半个『晴』，我在本子上补一片云。」'],
      echoTitle:'短铅笔又够长了，饭盒旁多了一朵云',
      sender:'小鱼干爸',echo:'「我把小勺子找回来了。饭盒外面挤一挤，原来放得下两根柄。一根管吃，一根画今天的天气。」'
    },
    {
      id:'kpsTag',who:'蓝夹子',home:'waniWash',from:'waniWash-4',avatar:1,
      title:'歪了一格的取衣牌',icon:'印歪的取衣牌',link:'九号窗要试的三角孔，后来打在哪儿了',
      at:'2014-04-19 13:16',publicAt:'2023-08-17 16:18',
      text:'我把取衣牌印歪了。平放在桌上怪难看的，挂上铁丝架，斜着看，红框倒是正的。拍一张当小图，省得回回跟人说那家晾衣架也歪的。',
      tags:'取衣牌 取衣票 三角孔 洗衣店 取衣单 衣架 留底联 取衣排 头像背面 南街洗衣店',
      detail:'南街洗衣店　空白试样。挂在衣架上的正牌，顶上一直是圆孔。另有两张薄的，一张交到客人手里，一张留柜台。我只留了印歪的这套空样，没有客人的号。',
      entries:[
        ['2014-04-20 10:34','记得你说要试三角孔。第一回一挤钳子，两层一起穿了个洞，往窗上一贴，看见对面一粒绿灯。'],
        ['2016-11-12 16:23','试成了。两张分开，一张给客人，纸边光光的。另一张在抽屉里，灯关早了也能摸到那个三角。'],
        ['2018-09-02 20:10','这套空白的夹在账本扉页。来帮忙的小姑娘照着画了一排小山，山脚下写「手指头要从这里走」。'],
        ['2023-08-17 16:18','昨儿说起笔筒里的两粒玻璃珠。今天把笔筒挪开，底下还压着一张旧牌。我把印坏的空样翻出来，正好配成一套。','',[['waniWash-7','弹珠压底的笔筒']]],
        ['2023-08-17 16:30','早上我在抽屉里试了试。大拇指一抹就能分出来。哪年要的三角孔，翻回去可真远。','九号窗',[['waniWash-4','拿错钥匙以后说的那句']]],
        ['2023-08-17 16:38','那时想等试好了回你一声，我在抽屉里回了多少声，愣没回到网上。拿这套纸给你看。']
      ],
      ask:'她摸黑找牌，三角孔该留在哪一联？',options:['留柜台的那联','给客人的那联'],answer:0,
      captions:['斜红印取衣牌挂在衣架上，右下搁着两张空白小联。','一枚三角孔落在柜台抽屉里的浅色纸角。','提包里的那联露出三角孔，柜台里仍是一沓整边的纸。'],
      words:['翻过来，给空白的取衣票打个孔。','蓝夹子　「对，抽屉里摸到一个小尖角，顺手就能抽出来。下回就给九号窗看这一联。」','九号窗　「这张拿回家了，店里关了灯，你还能从哪儿摸？」'],
      echoTitle:'那回说要试的三角孔，隔了十来年摸着了',
      sender:'九号窗',echo:'「我试着没开台灯，摸了一下就抽出了柜台这联。好用。可惜我今天又把钥匙留在了窗台上。」'
    },
    {
      id:'kpsSill',who:'慢半手',home:'ponyRoom',from:'ponyRoom-2',avatar:2,
      title:'两张小板凳和半块砖',icon:'抵住门的半块砖',link:'外甥女画的纸门，后来架到两张小板凳上',
      at:'2020-05-23 11:27',publicAt:'2023-08-17 17:02',
      text:'外甥女把去年的两扇小门带来了。家里两张小板凳刚好一样高，一边架一扇。中间还得有条路，我爸搭了一把木尺，一撒手，木尺顺着凳沿出溜下去了。',
      tags:'两个小板凳 两张板凳 半块砖 旧砖 纸门 木尺 搭桥 小木马 板登 头像背面',
      detail:'院门口的图　外甥女后来把小路改成一截硬纸，折两下，挂在两边凳沿。她自己画的两扇门，跟我家外头的绿木门要分开看。',
      entries:[
        ['2020-05-24 10:09','你那截尺子借我量量，大概有几棵小杨树那么长？我从报纸上剪一排送过去。','向晚'],
        ['2020-05-24 10:48','短的能站六棵。别把第七棵的头也剪下来，她要一棵一棵数。'],
        ['2021-10-03 15:34','院门一合，风把小路掀起来，树全倒了。外甥女说，小姨你别走，站在门口挡一会儿。直到吃饭，她都没让我进屋。'],
        ['2022-04-09 12:29','捡回来半块旧砖，顶着绿门，刚好空出两只手。挑它当小图，她说怎么不把站岗的我也画进去。'],
        ['2023-08-17 17:02','今天她又找出两扇小门。去年那张小图只画到门槛，这次把凳子和门一起画出来。','',[['ponyRoom-2','她头一回给木马画的门']]],
        ['2023-08-17 17:20','我在纸上点了六下，怪事，最末一棵头上有个圆点，好像还接了个小脑袋。','向晚'],
        ['2023-08-17 17:33','你就爱多剪半棵。那是她从路后头探出来，给站岗的那位放饭呢。']
      ],
      before:'外甥女喊「小姨，别松手！」门一合，纸树就倒。我两手撑着门，哪还能帮她搬凳子？',
      ask:'让小姨歇一会儿，砖放在哪道门旁？',options:['挪到凳上的纸门旁','抵住院子的绿木门'],answer:1,
      captions:['两把小板凳上架着纸路，砖头在地上，院门没抵住。','半块砖把一扇小纸门挡严了。','院门被红砖抵住，六棵小树和两扇纸门都立在凳上。'],
      words:['翻过当年的小图，两张板凳都在门槛里头。','慢半手　「门是站住了，可这下谁也过不去。你倒是给我留个放脚的地方呀。」','慢半手　「站了一下午的岗，今天让给这块砖。腾出手来，给她把第六棵树也摁平了。」'],
      echoTitle:'两扇小门立住了，站岗的人回屋吃饭',
      sender:'慢半手',echo:'「刚把纸路收起来，她又添了个牌子，写着『小姨下班』。我爸看见了，拿笔在底下加了个『准』。」'
    }
  ];

  for(const m of notes){
    const {id,home,from,who,title,text,tags,at,publicAt,detail}=m;
    Q.page(id,'home',title,who,at,text,{skin:Q.pages[home].skin,tags,detail,publicAt});
    for(const [date,body,name,links=[]] of m.entries){
      Q.reply(id,name||who,date,body,{links,publicAt:date<publicAt?publicAt:date});
    }
    (Q.more[from]??=[]).push([id,m.link]);
    (Q.more[id]??=[]).push([from,'回到小屋那一层']);
    Q.echoPlace(m.sender,t=>t.kps?.[id]?.kept===true,from,m.echoTitle);
  }

  // 三张头像之外各画一幅摊开的原物。0 为正面，1 为背面，2 和 3 是两种摆法。
  const W=224,H=112,ash='#352938',plum='#633249',red='#c14242',coral='#eb7962',rose='#f7ab93',
    white='#fffce5',cream='#fff1bd',wheat='#ebc987',butter='#ffda67',brass='#c88238',tan='#d7975b',
    wood='#a25c3d',brown='#6d4332',navy='#30426b',blue='#3a72a2',sky='#7bb9d7',mist='#b4e2e5',
    pine='#22534c',jade='#31856c',mint='#8bd4ae',leaf='#b5cf58';
  function pineBoards(g){
    const {box:b,line:l}=g;
    b(0,0,W,H,brown);
    for(let i=0;i<H;i+=18){
      b(0,i,W,17,i%4?tan:'#d18451');b(0,i,W,2,wheat);
      for(let x=i*5%64-37;x<W;x+=77){
        b(x,i,1,17,wood);l(x+5,i+5,x+49,i+6,wood);b(x+24,i+12,38,1,wheat);
      }
    }
  }
  function pencil(g,side){
    const {line:l,dot:d,poly:p,box:b}=g;
    b(0,0,W,H,navy);
    for(let x=1;x<W;x+=6)l(x,0,x+64,H,blue);
    b(7,5,207,107,ash);b(5,4,207,108,wheat);b(7,5,203,107,white);
    for(let x=11;x<207;x+=11)b(x,7,1,104,'#bad6dc');
    for(let y=8;y<H;y+=11)b(9,y,198,1,'#bad6dc');
    b(22,5,1,H,coral);b(25,5,1,H,rose);
    for(let y=10;y<112;y+=21){d(11,y,4,4,wheat);d(12,y,3,3,navy);b(0,y-1,13,2,sky);b(0,y-1,13,1,white)}
    // 用过的长度线，边上没有写名字的纸。
    for(const [i,len] of [140,100,52].entries()){
      const y=16+6*i;l(36,y,36+len,y,blue);b(36+len,y-2,1,5,blue);b(36,y-2,1,5,blue);
    }
    b(176,11,19,12,wheat);b(178,10,19,12,cream);b(181,13,12,1,red);b(181,16,8,1,red);
    function tube(x,y){
      b(x,y,72,20,navy);b(x+2,y+1,68,17,wheat);b(x+2,y+3,68,10,white);
      d(x+2,y+10,3,9,navy);d(x+2,y+10,2,7,brass);d(x+2,y+10,1,5,ash);
      for(let n=0;n<3;n++){b(x+8,y+5+3*n,18-((n+2)*3)%5,1,brown);b(x+42,y+5+3*n,19-3*n,1,plum)}
      l(x+28,y+1,x+23,y+17,tan);l(x+66,y+1,x+60,y+17,tan);
      b(x+31,y+3,7,10,blue);b(x+32,y+4,5,8,cream);b(x+31,y+7,7,1,blue);
      b(x+29,y+15,11,1,red);
    }
    if(side===0){
      // 头像上那截斜放的铅笔。
      p(brown,[43,93,58,62,115,12,139,38,81,87]);
      p(blue,[44,91,58,60,115,10,139,36,80,85]);p(sky,[58,60,115,10,132,28,76,78]);
      p(wheat,[44,91,58,60,80,85]);p(ash,[44,91,50,77,60,87]);
      l(58,60,68,64,wood,2);l(68,64,70,74,wood,2);l(70,74,80,85,wood,2);
      l(69,63,118,20,white,3);l(106,18,130,43,navy,3);l(106,17,130,42,mist,2);
      tube(125,69);
      return;
    }
    const x=side===2?85:side===3?62:45,y=side===1?48:56;
    if(side===3){
      d(64,70,24,7,blue);d(65,70,23,6,mist);d(51,65,9,8,blue);d(51,65,8,7,mist);
      d(66,61,11,11,blue);d(66,61,10,10,mist);d(75,66,9,8,mist);
      b(44,65,31,8,mist);b(46,70,5,1,white);b(54,67,8,1,white);
    }
    b(x+14,y,66,20,ash);b(x+15,y+1,64,18,blue);b(x+15,y+2,64,12,sky);
    p(brown,[x,y+10,x+16,y,x+16,y+20]);p(wheat,[x+1,y+10,x+16,y+2,x+16,y+18]);
    p(ash,[x,y+10,x+6,y+6,x+6,y+14]);b(x+15,y+3,61,3,mist);
    l(x+16,y+1,x+20,y+7,wood);l(x+20,y+7,x+15,y+15,wood);
    b(x+70,y+1,5,18,navy);b(x+71,y+1,2,18,mist);
    tube(side===1?126:side===2?35:129,side===1?78:56);
    if(side===2){b(99,56,8,1,brown);b(99,57,8,17,wheat);b(99,59,8,10,white)}
  }
  function hanger(g){
    const {box:b,line:l}=g;
    l(92,12,92,8,navy,3);l(92,8,98,4,navy,3);l(98,4,109,5,navy,3);l(109,5,115,13,navy,3);
    l(115,13,107,22,navy,3);l(107,22,107,26,navy,3);
    for(const x of [17,199]){l(107,26,x,59,pine,4);l(x,59,x,68,pine,4)}
    b(17,68,186,5,ash);b(18,68,183,2,jade);b(99,23,19,8,red);b(100,24,17,2,white);
  }
  function ticket(g,side){
    const {box:b,line:l,poly:p,dot:d}=g;
    if(!side){
      b(0,0,W,H,sky);
      for(let j=0;j<H;j+=12)b(0,j,W,6,mist);
      b(2,78,220,34,brown);b(2,80,220,6,wheat);b(2,86,220,26,tan);
      b(10,84,59,20,pine);b(11,85,57,16,jade);b(14,88,13,10,mint);b(32,91,16,4,cream);
      hanger(g);
      p(ash,[74,49,94,30,124,30,144,49,144,104,74,104]);
      p(cream,[76,50,95,32,123,32,142,50,142,102,76,102]);
      d(109,43,6,6,brass);d(109,43,4,4,brown);l(109,43,102,28,ash,2);
      p(red,[82,68,123,54,134,82,93,96]);p(white,[85,69,122,57,131,81,94,93]);
      l(92,72,120,62,red,3);l(97,81,121,73,red,2);l(102,86,115,81,red,2);
      b(109,98,21,1,wood);
      for(let j=0;j<2;j++){b(155+j*6,77+j*4,46,21,brown);b(156+j*6,78+j*4,44,18,j?white:cream)}
      return;
    }
    pineBoards(g);
    b(6,10,112,96,ash);b(7,11,110,92,wood);b(9,13,106,79,brown);
    for(let x=15;x<110;x+=11){b(x,18,7,70,tan);b(x,20,7,1,wheat)}
    b(8,91,108,13,tan);b(9,91,105,2,wheat);b(54,95,21,5,ash);b(55,95,19,2,butter);
    p(pine,[126,45,208,31,221,86,138,102]);p(jade,[128,47,206,34,218,84,140,99]);
    l(144,38,149,16,pine,4);l(149,16,181,12,pine,4);l(181,12,191,34,pine,4);
    for(const x of [21,136]){
      const Y=x===21?24:29;
      b(x+1,Y+3,74,51,ash);b(x,Y,74,50,wheat);b(x+1,Y+1,72,45,x===21?cream:white);
      for(let j=0;j<3;j++)b(x+6,Y+10+10*j,61,1,tan);
      l(x+6,Y+5,x+24,Y+5,plum,2);b(x+53,Y+17,9,16,red);b(x+54,Y+18,7,14,white);
      b(x+55,Y+22,5,1,red);b(x+55,Y+26,5,1,red);
      if((x===21&&side===2)||(x===136&&side===3)){
        p(x===21?brown:pine,[x+9,Y+4,x+20,Y+18,x-1,Y+18]);l(x+9,Y+3,x+20,Y+17,wood);
        l(x+2,Y+19,x+20,Y+19,white);
      }
    }
    b(134,75,81,12,pine);b(135,76,79,9,jade);b(136,76,77,2,mint);d(175,79,4,3,butter);
  }
  function horse(g,x,y,reverse=false){
    const {poly:p,line:l,dot:d,box:b}=g;
    const facing=reverse?-1:1;
    const silhouette=[-9,9,-6,2,-8,-4,-3,-10,1,-14,3,-9,10,-4,11,0,6,2,0,-1,2,8];
    p(brown,silhouette.map((n,i)=>Math.round((i%2?y:x)+n*(i%2?1:facing)*1.1)));
    p(tan,silhouette.map((n,i)=>(i%2?y:x)+n*(i%2?1:facing)));
    d(x+facing*3,y-6,1,1,ash);l(x,y-2,x-2*facing,y+6,wheat,2);
    b(x-11,y+7,18,3,brown);b(x-10,y+7,16,2,butter);
  }
  function bench(g,side){
    const {box:b,poly:p,line:l,dot:d}=g,closed=side===2;
    b(0,0,W,H,cream);b(0,33,W,42,mint);b(0,39,W,3,jade);b(0,74,W,38,tan);
    for(let n=0;n<4;n++){b(0,78+n*10,W,1,brown);for(let j=0;j<6;j++)b(j*46+(n%2)*23,78+n*10,1,10,wood)}
    b(6,0,75,77,brown);b(11,0,66,74,navy);b(13,2,61,70,blue);
    d(56,27,12,12,white);d(56,27,9,9,butter);b(13,42,62,28,sky);
    for(let j=0;j<6;j++){const x=13+10*j;d(x,51,7,9,jade);b(x,59,2,11,pine)}
    p(butter,[35,54,76,44,105,93,41,110]);p(wheat,[59,65,75,49,91,83,60,96]);
    const u=closed?73:43;
    p(ash,[11,0,u,7,u,88,11,73]);p(jade,[13,2,u-2,9,u-2,86,13,72]);
    p(pine,[17,10,u-7,15,u-7,74,17,67]);p(mint,[19,12,u-9,17,u-9,71,19,65]);
    p(jade,[20,13,u-10,18,u-10,70,20,64]);d(u-6,45,4,4,brown);d(u-6,44,3,3,butter);
    for(const x of [96,169]){
      for(const i of [x+2,x+33]){
        b(i,66,7,32,brown);b(i+1,68,5,28,wood);b(i+2,69,2,26,tan);
      }
      b(x+8,81,26,5,brown);b(x+9,81,24,2,tan);
      b(x,60,43,11,ash);b(x+1,61,41,9,wood);b(x+1,61,41,4,wheat);b(x+3,62,30,1,white);
    }
    if(side){
      // 两扇纸门，中间挂一条窄路。门口塞砖就没法过去。
      for(let i=0;i<6;i++){
        const x=132+i*9,y=24+i%3*3;
        l(x,56,x,y+6,brown,2);d(x,y,4,10,pine);d(x,y-1,3,8,leaf);
        l(x,y+6,x,y-2,jade);l(x,y+1,x+3,y-3,jade);
      }
      b(100,55,107,6,brown);b(101,54,105,5,white);
      for(const x of [105,183]){
        b(x,24,22,32,ash);b(x+1,25,20,30,wheat);b(x+5,30,12,25,navy);
        p(red,[x-3,26,x+11,16,x+25,26]);l(x+1,26,x+22,26,plum);
        b(x+6,31,10,24,sky);b(x+12,31,4,23,blue);b(x+14,44,2,2,white);
      }
      if(side===3){horse(g,153,44);d(177,17,4,4,ash);d(177,18,3,3,wheat);b(175,17,1,1,brown);b(178,17,1,1,brown)}
      else horse(g,192,91,true);
    }else{horse(g,117,50);horse(g,191,50,true)}
    const x=side===3?34:closed?101:60,y=side===3?79:closed?40:91;
    p(ash,[x,y+5,x+15,y-2,x+26,y,x+23,y+4,x+31,y+7,x+31,y+16,x,y+15]);
    p(red,[x+1,y+6,x+15,y,x+24,y,x+21,y+5,x+29,y+8,x+29,y+14,x+1,y+13]);
    p(coral,[x+1,y+6,x+14,y,x+24,y,x+21,y+5,x+4,y+9]);l(x+3,y+9,x+21,y+5,plum);
    b(x+9,y+11,7,1,rose);b(x+24,y+10,2,2,plum);
  }
  function draw(c){
    const [id,stage]=c.dataset.kps.split('/');
    const painter={kpsNib:pencil,kpsTag:ticket,kpsSill:bench}[id];
    if(painter)painter(art(c,W,H),Number(stage));
  }

  // 读者试摆的图和主人公开的字分开放。翻回正面、重试另一摆法，都留住已经收到的附记。
  function allowed(r){
    const m=notes.find(x=>x.id===r.page);
    return !m||(pageAllowed(Q.pages[m.home])&&pageAllowed(Q.records[m.from]));
  }
  function state(m){
    const raw=!S.guest&&S.tasks.kps?.[m.id];
    return {side:[1,2,3].includes(raw?.side)?raw.side:0,kept:raw?.kept===true,
      day:raw?.kept===true?Q.recordedDay(raw.day):undefined};
  }
  function visual(r){
    const m=notes.find(x=>x.id===r.id);
    return m?'<div class="kpsDate">头像背面　·　'+esc(m.who)+' 于 '+m.publicAt.replaceAll('-','.')+' 整理公开。早年的字照原来落款排。</div>':'';
  }
  function picture(m,side){
    const alt=side===1&&!m.before?m.ask:m.captions[side?side-1:0];
    return '<canvas data-kps="'+m.id+'/'+side+'" width="'+W+'" height="'+H+'" role="img" aria-label="'+esc(alt)+'"></canvas>';
  }
  function card(m){
    const {side,kept}=state(m),flip=side?'翻回正面':'翻到纸背',pic=picture(m,side);
    const view=S.guest?'<div class="kpsImage">'+pic+'</div>':
      '<button type="button" data-act="kpsFlip" data-val="" class="kpsImage">'+pic+'<span>'+flip+' ↷</span></button>';
    const choices=side?'<div role="group" class="kpsOptions" aria-label="'+m.ask+'">'+m.options.map((text,i)=>
      b('kpsPlace',text,i,'tool','aria-pressed="'+(side===i+2)+'"')).join('')+'</div>':'';
    const mark=kept?'<div class="kpsKept">已夹回小屋　'+a(m.from,'去看原帖上的附记')+'</div>':'';
    return '<section class="kpsCard '+m.id+'" aria-label="'+esc(m.icon)+'的手记"><div class="kpsHead"><b>'+esc(Q.people[m.who].avatars[m.avatar])+'</b><span>头像小样 ／ '+(side?'背':'正')+'</span></div>'+
      view+(m.before?'<p>'+esc(m.before)+'</p>':'')+(S.guest?'<p>游客可读手记，试摆留给值班的街坊。</p>':
        (side?'<p class="kpsAsk">'+m.ask+'</p>':'')+choices+
        '<div role="status" class="kpsWords">'+(side===1?'挑一处放上去，两种都能试。':m.words[side?side-1:0])+'</div>'+mark)+'</section>';
  }
  function block(r){
    const m=notes.find(x=>x.id===r.id||x.from===r.id);
    if(!m||!pageAllowed(Q.pages[m.id]))return '';
    if(r.id===m.id)return card(m);
    const s=state(m);
    if(s.kept)return '<aside class="kpsEcho '+m.id+'" aria-label="头像背面的回话">'+picture(m,2+m.answer)+
      '<div><b>'+Q.postDate(s.day)+'　·　夹在头像背后的附记</b><p>'+esc(m.sender+'　'+m.echo)+'</p></div></aside>';
    return '';
  }
  function hydrate(el){
    for(const c of el.querySelectorAll('canvas[data-kps]'))draw(c);
    if(el.id!=='inside')return;
    for(const shelf of el.querySelectorAll('.paw-shelf[data-paw-name]')){
      const m=notes.find(x=>x.who===shelf.dataset.pawName);
      if(!m||!pageAllowed(Q.pages[m.id])||shelf.nextElementSibling?.classList.contains('kpsShelf'))continue;
      shelf.insertAdjacentHTML('afterend','<div class="kpsShelf"><span>'+esc(Q.people[m.who].avatars[m.avatar])+'　·　附页</span>'+a(m.id,'读头像背面的字《'+m.title+'》')+'</div>');
    }
  }
  function action(key,val){
    if(key!=='kpsFlip'&&key!=='kpsPlace')return false;
    const m=notes.find(x=>x.id===here().id);
    if(!m||S.guest||!pageAllowed(Q.pages[m.id]))return true;
    const next=state(m);
    if(key==='kpsFlip')next.side=next.side===0?1:0;
    else{
      if(!next.side||!['0','1'].includes(String(val)))return true;
      next.side=2+Number(val);
      if(Number(val)===m.answer&&!next.kept){next.kept=true;next.day=Q.playerDay()}
    }
    if(!S.tasks.kps||typeof S.tasks.kps!=='object'||Array.isArray(S.tasks.kps))S.tasks.kps={};
    S.tasks.kps[m.id]=next;
    refresh();
    const target=key==='kpsFlip'?'.kpsImage':'.kpsOptions button[data-val="'+val+'"]';
    document.querySelector('.kpsCard '+target)?.focus({preventScroll:true});
    return true;
  }
  Q.modules.push({allowed,visual,block,hydrate,action});
})();
