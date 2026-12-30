(() => {
  'use strict';
  // 第四格一直是空桶。小鱼干爸记得分数，孩子记得放回水里以后出现的字。
  const page=(...args)=>Q.page(...args);
  const say=(id,author,at,text,links=[])=>Q.reply(id,author,at,text,{links});
  const post=(...args)=>say('rodPost',...args);
  page('rodPost','forum','最后一个钓鱼存档，谁还打得开','小鱼干爸','2015-06-20 21:36',
    '芦桥钓摊今天只剩一张停站通知。家里那台机子还认第四格，点下去桶里是零。明明陪她钓了两年，我记得有个三十三来着。谁能看看？',
    {board:'旧游戏站',tags:'钓鱼 调鱼 钓鱼存档 钓鱼存挡 调鱼存档 调鱼存挡 芦桥钓摊 父女 旧游戏',links:[['hutdad-3','刚才在小屋借机器的留言']]});
  post('三号机','2015-06-20 21:43','先别点新开。第四格的角上有个折痕，纸翻过来还有东西。');
  post('石头汤','2015-06-20 21:52','三十三斤？我钓过一条，拎上来跟汤勺差不多长。');
  post('小鱼干爸','2015-06-20 22:04','不是斤。女儿念完会把手往我手背上一放，咔嚓一下换个数。');
  post('蚊香卷','2015-06-20 22:11','你俩去年夏天在机房还闹过呢。她拿橡皮量半天，你一挪鼠标，鱼跑了。');
  post('纸飞机','2015-06-20 22:32','空格提竿的那版？我每次按早都能钓上来一截水草。最后一页全是绿的。');
  post('三号机','2015-06-21 08:22','三号位的鼠标垫拍给你了。她画的小竖线还在。',[['rodMat','原尺寸 · 鼠标垫右下角']]);
  post('三号机','2015-06-21 12:19','把旧站存下来的那一页安到小屋了。甩两竿试试，我去吃饭。',[['rodPond','开第四格，接昨天那一盘']]);
  post('小鱼干爸','2015-06-21 12:42','进了！桶里的数一会儿一，一会儿零。抽屉里的攻略缺了半边，回头再看。');
  post('石头汤','2015-06-21 13:02','我把桶给你看住了，刚才有一只橘猫伸头进来数过。');
  post('小鱼干爸','2023-08-17 12:09','翻出来了。原来少的半张压在旧相册底下，连米粒都还粘在上头。',[['rodBook','资料室里合好的攻略'],['rodLetter','她现在写字给我看了']]);

  page('rodMat','pic','三号位的黑线，是谁画的','三号机','2015-06-21 08:18',
    '鼠标垫上这一横我擦了三回。今天拿她落在这儿的橡皮比了比，正好两个头都对齐。左边那团灰是橡皮屑。别放大，丢人。',
    {tags:'钓鱼 鼠标垫 橡皮 尺子 芦桥 三号机',links:[['rodPost','借旧机器的人'],['hut3','三号位的其他照片']]});
  say('rodMat','蚊香卷','2015-06-21 08:37','右上角又凹进去一点。她每次写错字总拣那边擦。');
  say('rodMat','小鱼干爸','2015-06-21 09:06','那是我擦的。她叫我别把尺子用短了，我给她买了一袋新的。');
  say('rodMat','白菜帮','2015-06-21 12:24','有条白肚皮的小鱼，尾巴劈两叉。量到中间还是最长那根？');
  say('rodMat','小鱼干爸','2015-06-21 12:51','她说量短的那根。天稍微热一点，鱼尾巴就卷了，得给它算宽松点。');
  say('rodMat','三号机','2015-06-22 12:19','今天给那道黑线贴了层透明胶。鼠标经过时会颠一下。',[['rodPond','过不去这道坎的鱼']]);

  page('rodPond','home','芦桥钓摊 · 第四格还能玩','三号机','2015-06-21 12:16',
    '旧站挂了。我从机房那台慢机器里搬出一片水，连着桥、猫和别人没玩完的那一竿。第一下是鱼试探，等浮漂沉了再提。',
    {skin:'pixel',tags:'钓鱼 调鱼 游戏 甩竿 收竿 提竿 芦桥 芦乔 浮漂 小鱼干爸 存档 存挡',
     links:[['rodPost','谁还开得了存档？'],['rodMat','给小鱼量身的尺子']]});
  say('rodPond','纸飞机','2015-06-21 12:26','点完甩竿，手别挪。盯着漂，再按一下空格，桥洞里那条红的就出来了。');
  say('rodPond','石头汤','2015-06-21 12:30','学会了，今天中午吃水草拌面。');
  say('rodPond','三号机','2015-06-21 12:36','老汤，打开慢慢钓。等你揭完锅盖它还咬着呢。');
  say('rodPond','小鱼干爸','2015-06-22 20:12','小时候我替她提竿。后来她嫌我手快，往我掌心塞了把瓜子。');
  say('rodPond','电波糖','2015-06-24 18:44','那把瓜子我听见过。点歌录音里，沙啦啦，还当是信号不稳。',[['rodSound','听众来稿 · 有杂音的十秒']]);
  say('rodPond','小鱼干','2023-08-17 12:04','桥洞那条，我终于能自己钓了。爸把攻略的上半截也送来了。',[['rodBook','那时写在纸背的字']]);

  page('rodSound','radio','猜猜纸盒里噼啪响的是什么','电波糖','2014-07-03 19:40',
    '上周三收的十秒钟，一家人围着一台电脑。来信说有三种响声，一个脆，一个闷，最后那个我听了四遍，仍然猜是屋里进了雨。',
    {tags:'芦桥 钓鱼 游戏 声音 猜谜 纸盒 瓜子 杂音',detail:'听写纸　06 月 25 日晚\n00:01　啪。两个人一起说「慢点」。\n00:04　哐，桌子跟着震。\n00:07　沙啦啦。大人笑，小孩让他把手摊开。',links:[['hutwaves','电波糖的听信笔记']]});
  say('rodSound','修琴佬','2014-07-03 19:55','头一个像敲小木鱼，第二个有个弹簧音，琴盖可没这么松。');
  say('rodSound','石头汤','2014-07-03 20:05','一个鼠标一个空格。最后那个是我家锅里掀了盖，水汽落到油上。');
  say('rodSound','小鱼干爸','2014-07-03 20:28','跟锅沾点边，炒过的。我把手一摊，她用纸盒给我续了一把。');
  say('rodSound','电波糖','2014-07-03 21:12','葵花子！奖品收音机罩还在。明天我带一只去，给你们罩鼠标。');
  say('rodSound','三号机','2015-06-24 19:03','那块空格键换好了，手轻轻一碰就行。',[['rodPond','试试新空格键']]);

  page('rodBook','room','芦桥钓摊攻略 · 合起来再翻面','值班员小汪','2023-08-17 11:38',
    '两张纸沿着油点接得严丝合缝。正面写「等漂全沉」，反面一排鱼字旁，右边空着。第四格放回去的鱼，刚好能给这页补字。',
    {tags:'钓鱼攻略 识字卡 认字 鱼名屏保 父女 存档 小鱼干爸 纸背',links:[['rodPond','读第四格存档'],['rodLetter','看交来纸片的人']]});
  say('rodBook','小鱼干爸','2023-08-17 11:45','大字是我写的。她当时的规矩是，一人写一边，不许越过格子中间那道线。');
  say('rodBook','小鱼干','2023-08-17 11:53','你也越过。写鱼底下那一横，老是蹭到我手腕。');
  say('rodBook','三号机','2023-08-17 12:02','难怪你们的桶从来都是空的。机房里那帮小的老说，第四格有个谁也钓不着的大东西。');
  say('rodBook','值班员小汪','2023-08-17 12:16','把接缝放大了看，纸背写着「明天爸爸考我」。明天两个字给圈了三回。');
  say('rodBook','小鱼干爸','2023-08-17 12:30','后来考没考成我忘了。写到明天的时候，小姑娘已经枕着袖子睡着了。');

  Q.people['小鱼干']={id:'rodLetter',ico:'fish',sig:'这回换你把手放上来。',online:'暑假午后，等人下班时',
    hobby:'把旧纸条描在方格本里',friends:['小鱼干爸','三号机','电波糖'],
    avatars:['2015 橡皮上画的小鱼','2019 一截蓝铅笔','2023 一只空桶']};
  page('rodLetter','home','爸，菜单上这四个字念一遍','小鱼干','2023-07-04 22:23',
    '他还在拿食指沿着屏幕边慢慢找。问我鱼要是游回去了，关了机明天还能不能接着玩。我写了张卡，贴在当年他给我贴鱼字的地方。',
    {skin:'lemon',tags:'自动保存 钓鱼 识字卡 父女 小鱼干 老游戏',links:[['hutdad','我爸当年写的小屋日记'],['rodPost','他找了八年的那一格'],['rodSound','我第一次给电台录音']]});
  say('rodLetter','小鱼干爸','2023-07-04 22:37','自动保存。会念了，先别揭，过两天还得用。');
  say('rodLetter','蚊香卷','2023-07-05 07:51','你爸以前下雨天拿塑料袋包着你的字卡，自己那份饭倒给淋湿了。');
  say('rodLetter','小鱼干','2023-07-05 13:11','饭盒的胶圈坏了。他不肯换，怕换了兜里那袋卡就塞不进去。');
  say('rodLetter','小鱼干爸','2023-08-16 21:56','饭盒找到了，盖子上压着半张纸，字倒很清楚。');
  say('rodLetter','小鱼干','2023-08-17 12:11','另一半放相册里了。爸，你把它们寄到一个地方了。',[['rodBook','资料室回单 · 两片已收到']]);

  // 2011 年那张错了一个字的网摘，真把人带到了跳蚤市场。
  page('reedRod','forum','转一根北浅牌鱼竿，送两支漂','小鱼干爸','2011-08-15 21:06',
    '四米五的手竿，十五块，芦桥桥头面交。竿梢的红线是女儿缠的，她说得分她五毛。',
    {board:'跳蚤市场',tags:'北浅牌 卖鱼竿 芦桥 手竿 二手 浮漂'});
  say('reedRod','蚊香卷','2011-08-16 09:24','我是来找北栈的。你这根竿子我今早点开三回了。',[['reprint-1','害我走错门的那两个字']]);
  say('reedRod','小鱼干爸','2011-08-16 09:31','那你多看一回。她刚才给两支漂也缠上了。');
  say('reedRod','蚊香卷','2015-06-20 22:16','以后谁来找这家的钓鱼帖，往这边走。那根竿子早归我了。',[['rodPost','小鱼干爸找存档的帖子']]);
  (Q.more['reprint-1']??=[]).push(['reedRod','当时那张鱼竿广告']);
  (Q.more['hutdad-3']??=[]).push(['rodPost','最后一格钓鱼存档，后来呢？']);
  (Q.more.forum??=[]).push(['rodPost','旧游戏站 · 最后一个钓鱼存档']);


  const fish=[
    {spot:'芦苇边',x:116,name:'鲫鱼',right:'即',word:'小鱼干问「妈妈喊你，你要立什么答应？」',after:'立即的即。我说马上，她说不方便写进格子里。',body:'#a9e4da',back:'#609cbc',tail:'#5785ae',no:32},
    {spot:'桥洞下',x:202,name:'鲤鱼',right:'里',word:'「爸爸，水桶里面的那个字。」',after:'手抖，里字写到鱼肚子里了。爸说没关系，它吃饱了。',body:'#ffb451',back:'#ee654a',tail:'#ec5555',no:33},
    {spot:'浮灯旁',x:283,name:'鲶鱼',right:'念',word:'「会读了，就大声什么给我听？」',after:'念。爸念完忽然考我，想他的那个字要怎么写？',body:'#b0abff',back:'#8475bf',tail:'#765398',no:34}
  ];
  const pickIndex=n=>Number.isInteger(n)&&fish[n]?n:1;
  const waterY=93;
  const dark='#272856',cream='#fff3b5';
  function swimSprite(k){
    const {c,box,dot,line,poly,pt}=art(null,42,24),f=fish[k],ry=[7,8,6][k];
    poly(dark,[24,10,39,3,36,12,39,21,23,14]);
    poly(f.tail,[25,11,37,6,34,12,37,18,25,13]);
    line(32,10,35,8,cream); line(32,14,35,16,f.body);
    poly(dark,[10,8,16,1,24,3,28,9,26,14,21,23,16,16]);
    poly(f.tail,[12,7,17,3,23,5,25,11,20,21,18,14]);
    dot(16,12,k===2?14:13,ry+1,dark);
    dot(16,12,k===2?13:12,ry,f.body);
    for(let x=6;x<=27;x++){
      const h=Math.round(ry*Math.sqrt(1-((x-16)/12)**2));
      box(x,12-h,1,Math.max(1,Math.floor(h*.48)),f.back);
      if(x<24)box(x,12+h-Math.round(h*.33),1,Math.round(h*.33)+1,'#ffedb6');
    }
    if(k!==2)for(let y=9;y<=13;y+=3)for(let x=15+(y%2)*2;x<27;x+=4){
      pt(x,y,f.back);box(x+1,y+1,2,1,cream);
    }
    poly(f.tail,[15,13,22,13,20,17,17,16]);line(17,14,19,15,cream);
    box(6,9,6,5,cream);box(7,8,4,7,cream);box(7,10,4,4,dark);pt(8,10,'white');
    box(3,14,3,1,dark);box(9,15,3,1,'#e98984');
    if(k===2){line(3,14,0,17,cream);line(4,15,3,19,cream);}
    return c;
  }
  let sprites,bank;
  function school(){return sprites??=fish.map((_,i)=>swimSprite(i));}
  function river(){
    const {c,box,line,poly,dot,pt,grad,star,glow,wire}=art(null,352,148);
    grad(0,68,'#5352a7','#b075c6','#fb92a0','#ffd387');
    glow(277,44,36,'#fff0a18c');dot(277,44,11,11,'#ffefac');
    star(119,12,cream,2);star(311,15,cream);pt(86,21,cream);
    for(let i=0;i<50;i++)box((i*119)%350,19+(i*7)%32,4+(i*31)%37,1,i%2?'#ffe8bd51':'#f5919488');
    for(let [x,y] of [[74,39],[141,27],[304,31]]){
      for(let i=0;i<4;i++){
        const dy=i===2?-3:0;
        dot(x+i*8,y+dy,8,4,'#ffbda9');dot(x+i*8,y+dy+2,8,4,'#ec91a3');
      }
      box(x-10,y+4,47,2,'#e18ca5');
    }
    for(let x=0;x<352;x+=6){
      const y=Math.round(55+Math.sin(x/9)*3+Math.cos(x/19)*4);
      box(x,y,9,67-y,'#9d6a9c');box(x,y,1,67-y,'#fbab97');
    }
    for(let x=0,i=1;x<352;x+=12,++i){
      const tall=x<130||x>295,h=(i*71)%17,w=8+(i*19)%6,y=50+(tall?0:7)+Math.floor(h*.62);
      box(x,y,w,68-y,'#65528b');box(x+w-3,y,3,68-y,'#ab6c94');box(x,y,w,1,'#f5a195');
      for(let yy=y+3;yy<66;yy+=4)for(let xx=x+1;xx<x+w-2;xx+=4)box(xx,yy,2,2,(xx+yy)%3?'#ebad91':'#654779');
    }
    box(0,66,352,3,'#53477e');
    grad(69,79,'#fd9b95','#997ebc','#5160a8','#354e8b','#26366b');
    for(let i=1;i<176;i++){
      const x=(i*i+59*i)%352, y=69+(i*101)%78;
      box(x,y,2+i%13,1,y>99?'#8ab9dc38':i%2?'#ffb99179':'#8568b4');
    }
    for(let i=0;i<25;i++)box(257+i*51%34,70+i*2,4+i*87%22,1,i<12?'#ffdd98':'#fab29991');
    // 芦桥。桥下有两枚灯影，鱼灯夹在第三根木桩上。
    for(const x of [140,190,240]){
      box(x-5,54,11,22,dark);box(x+4,56,2,19,'#ba6d8f');
      box(x-8,73,17,4,'#453669');box(x-10,76,23,1,'#ee9f9e');
      for(let i=0;i<4;i++)box(x-6+i%2,78+i*2,10-i,1,'#574483');
    }
    for(const x of [140,190]){
      for(let i=0;i<51;i++)box(x+i,54,1,4+Math.round(8*(1-Math.sin(i*Math.PI/50))),dark);
    }
    box(124,52,129,5,dark);box(124,52,129,1,'#fd966f');box(126,48,123,1,dark);
    for(let i=0;i<11;i++)box(128+i*12,46,2,8,dark);
    for(const x of [146,230]){
      box(x,36,2,19,dark);box(x-2,34,6,6,dark);box(x-1,35,4,4,cream);glow(x,37,12,'#ffba7455');
      for(let i=0;i<4;i++)box(x-1+i%2,75+i*3,3+i,1,'#ffce83');
    }
    box(299,71,3,19,dark);box(296,69,9,9,dark);box(298,70,5,6,cream);glow(300,72,14,'#ff9d62a6');
    for(let i=0;i<5;i++)box(296+i%3,89+i*3,11-i,1,'#ffc189');
    box(0,92,352,1,'#a2d9dc75');
    // 近岸的旧电线、长芦叶和栈道。
    wire(-5,7,105,-16,13,dark);wire(-5,13,112,-10,14,dark);box(24,0,4,91,dark);
    box(17,13,20,2,dark);line(26,29,41,14,dark,2);box(39,13,8,5,dark);box(40,17,6,2,cream);
    glow(42,19,14,'#ffc5606a');
    for(let i=0;i<11;i++){
      const x=326+(i*13)%30,y=79-(i*11)%24;
      line(x,100,x-3,y,'#283968',2);box(x-4,y-4,3,9,dark);box(x-3,y-3,1,6,'#f3a66b');
      line(x,100,x+6,y+9,'#325485',2);line(x+6,y+9,x+9,y+4,dark);
    }
    for(let i=0;i<50;i++){
      const x=(i%2?2:350)+(i%2?1:-1)*(i*13%48);
      line(x,147,x+(i*17%15)-7,106+(i*41)%39,i%2?'#1a3757':'#246577',2);
    }
    for(let x of [9,64]){
      box(x,83,6,26,dark);box(x+4,83,1,24,'#885782');box(x-1,105,10,1,'#9e7fa4');
      for(let i=0;i<4;i++)box(x+i,111+i*3,5-i,1,'#282e64');
    }
    box(0,80,83,8,dark);box(0,80,82,4,'#ae5f79');box(0,80,81,1,'#fac178');
    for(let x=7;x<82;x+=12)box(x,80,2,5,dark);
    // 橘猫守桶。桶底那一格没有画鱼。
    box(12,68,13,12,dark);box(13,70,11,9,'#4385bf');box(12,69,13,2,'#b0f3db');
    line(12,69,17,64,dark);line(17,64,24,69,dark);
    for(let i=0;i<10;i++)dot(28+i,71+Math.round(4*Math.sin(i*.3)),2,2,i%4<2?'#df8058':'#ffba60');
    dot(40,71,8,9,dark);dot(40,71,7,8,'#eb8755');dot(43,74,4,5,cream);
    poly(dark,[34,62,35,50,42,55,48,55,54,50,55,64,49,68,37,68]);
    poly('#ffb969',[35,62,36,53,42,57,48,57,53,53,54,63,48,67,38,67]);
    box(40,60,2,3,dark);box(50,60,2,3,dark);box(45,63,2,1,dark);box(42,56,2,3,'#df8954');box(46,56,2,3,'#df8954');
    for(let x of [35,45])box(x,77,6,3,'#ffe9af');
    for(let [x,y] of [[92,96],[140,119],[303,107],[318,116],[56,137]]){
      dot(x,y,10,2,'#267878');box(x-6,y-1,10,1,'#7dcc98');box(x+2,y,3,1,'#1a506f');
    }
    dot(94,92,3,2,'#ffd3b2');box(93,89,2,4,'#fca2a7');
    return c;
  }
  function drawGame(canvas,k,phase,frame){
    const {ctx,box,dot,line,star}=art(canvas,352,148);
    ctx.drawImage(bank??=river(),0,0);
    const {x}=fish[k], dip=phase==='bite', up=phase==='caught', live=phase==='wait'||dip;
    const tilt=live?Math.sin(frame*.65):0,weed=phase==='early',raised=up||weed;
    const tipX=Math.round(88+(x-88)*.33),tipY=raised?20:dip?52:40;
    line(58,79,tipX,tipY,dark,3);line(57,79,tipX,tipY,'#fbd697');
    line(61,76,69,72,'#daa768',2);dot(67,74,3,3,dark);dot(67,74,2,2,'#ef8a58');
    if(phase!=='bucket'){
      const aim=raised?tipX+16:x;
      const floatY=raised?35:dip?101:phase==='wait'?waterY+Math.round(tilt*2):waterY;
      line(tipX+1,tipY,aim,floatY-5,'#fff5c7');line(aim,floatY,aim,raised?54:110,'#f2f5c998');
      box(aim-1,floatY-7,3,9,dark);box(aim,floatY-6,1,6,cream);box(aim-2,floatY-4,5,4,'#ff512e');
      box(aim-2,floatY,5,2,'#fff7cb');
      if(!raised)for(let i=0;i<3;i++)box(aim-8+i*6,waterY+(i%2),4+i,1,'#87efdf');
      if(weed)for(let j=0;j<15;j++){
        box(aim+Math.sin(j*.6)*3,54+j,3,1,'#5dae62');box(aim-2+Math.cos(j*.4)*2,53+j,2,1,'#2f7965');
        if(j%3===0)box(aim+4-j%4,56+j,3,1,'#c6d75e');
      }
      if(dip||up){
        for(let i=0;i<7;i++)box(x-13+i*4,waterY-1-(i*7+frame)%6,2,2,cream);
        star(aim+9,floatY-5,'#fffdb1',3);
      }
    }
    if(up||phase==='bucket'){
      if(up)ctx.drawImage(school()[k],tipX-3,51);
      else ctx.drawImage(school()[k],6,60,20,12);
    }else{
      const dx=dip?0:phase==='wait'?Math.max(0,28-frame*2):22;
      const y=dip?102:119+Math.round(tilt*2);
      ctx.drawImage(school()[k],x+dx-5,y,30,17);
      for(let j=0;j<3;j++)dot(x+dx-8-j*2,y+7-((frame+j*5)%15),1,1,'#a9f1e5');
    }
  }
  function matArt(c,measured,pos){
    const {ctx,box,line,poly,pt}=art(c,296,94);
    box(0,0,296,94,'#4b4d86');box(0,0,296,4,'#777aaf');
    for(let i=0;i<550;i++)pt(i*19%296,(i*i+23*i)%94,'#676898');
    for(let i=0;i<50;i++)box(i*6,86,3,2,'#aaa3cb');
    box(68,72,130,2,'#151638');box(68,64,2,14,'#161738');box(197,62,2,16,'#181738');
    for(let i=0;i<13;i++)box(68+i*10,67,1,6,'#292949');
    const [x,y]=pos||(measured?[68,44]:[137,25]);
    box(x+3,y+2,130,27,'#2f3259');poly('#f0b69e',[x,y+5,x+6,y,x+118,y,x+130,y+4,x+130,y+24,x,y+24]);
    box(x+1,y+7,128,5,'#ffdfc0');box(x+20,y,80,26,'#fef5d5');box(x+24,y,50,26,'#3e79a3');
    box(x+77,y,3,26,'#6ca7c0');line(x+99,y+4,x+99,y+19,'#ce9878');
    ctx.drawImage(school()[1],x+29,y+2,34,20);
    for(let j=0;j<32;j++)box(12+(j*39)%38,23+j*j%58,2,1,'#b9b5d3');
    if(measured){ctx.drawImage(school()[0],72,8,66,36);ctx.drawImage(school()[2],211,29,58,31);}
  }


  function fishReply(){
    const stamp=Q.echoReceived('rodPost-10');
    if(!stamp)return '<b>小鱼干</b> '+Q.replyMark('rodPost-10');
    const h=Number(stamp.slice(11,13));
    const when=stamp.slice(0,10)!==Q.playerDay()?'':h<6?'凌晨':h<12?'今早':h<18?'今天下午':'今晚';
    return '<b>'+(when?when+'的新回复 · ':'')+'小鱼干</b> '+Q.replyMark('rodPost-10')
  }
  function state(){
    const store=activityView('rod');
    let s=store.rod;
    if(!s||typeof s!=='object'||Array.isArray(s))s=store.rod={};
    const valid=list=>Array.isArray(list)?[...new Set(list.filter(k=>Number.isInteger(k)&&fish[k]))]:[];
    s.spot=pickIndex(s.spot);
    s.cards=valid(s.cards);
    s.loose=valid(s.loose).filter(k=>!s.cards.includes(k));
    if(!['caught','bucket','sent'].includes(s.landed))s.landed='';
    return s;
  }
  const still=()=>reduce||S.quiet;
  const slow=s=>still()||!!s.slow;
  const command=(name,text,val='',cls='tool',props='')=>b('rod'+name,text,val,cls,props);
  const stamp=k=>`<canvas width="42" height="24" data-rod-fish="${k}" aria-hidden="true"></canvas>`;
  function paintFish(el){
    for(const c of el.querySelectorAll('canvas[data-rod-fish]'))c.getContext('2d').drawImage(school()[pickIndex(+c.dataset.rodFish)],0,0);
    for(const c of el.querySelectorAll('canvas[data-rod-cat]'))boatCat(c);
    for(const c of el.querySelectorAll('canvas[data-rod-shore]'))riverbank(c);
  }
  let pond=null,phase='idle',raf=0,begin=0,frame=0;
  function stopCast(){
    cancelAnimationFrame(raf);
    raf=0;
  }
  function water(s){
    if(!pond)return;
    const c=pond.querySelector('canvas');
    drawGame(c,s.spot,phase,frame);
    const f=fish[s.spot],held=['caught','bucket'].includes(phase),casting=['wait','bite'].includes(phase);
    const manual=slow(s);
    const messages={
      idle:f.spot+'。等红漂整个没进水里，再提竿。',
      wait:manual?'浮漂轻轻晃了一下。先按「等一等」。':'浮漂轻轻晃了一下。还没沉……',
      bite:'沉下去了，提竿！',
      early:'太早了，钩上挂着半根水草。等漂沉到底再提。',
      late:'只剩一圈水纹。打开「慢慢钓」，它会等你。',
      paused:'这竿先收起来，回来接着钓。',
      caught:'一尾'+f.name+'！小猫正往桶里瞧。鱼要留在哪儿？',
      bucket:'桶里有了 1 尾，纸背依旧空空的。猫替你看着它。',
      sent:s.cards.includes(s.spot)?f.name+'游回水里了。这张字卡已经收过。':f.name+'摆了摆尾巴，第四格背面多了一行铅笔字。'
    };
    const get=k=>pond.querySelector('[data-rod="'+k+'"]');
    get('say').textContent=messages[phase];
    // 鱼先停在原来提竿的地方。连按或双击到这里，不应该替玩家决定鱼的去处。
    const landed=get('landed');
    landed.hidden=!held;
    if(held){
      landed.innerHTML=stamp(s.spot)+f.name;
      paintFish(landed);
    }
    get('main').textContent=casting?'提竿':held?'放回河里':phase==='idle'?'甩竿':'再钓一竿';
    get('keep').hidden=!held;
    get('keep').disabled=phase==='bucket';
    get('keep').textContent=phase==='bucket'?'已放进桶':'放进桶里';
    get('step').hidden=!(manual&&phase==='wait');
    get('step').textContent='等一等';
    get('slow').disabled=still();
    get('slow').textContent=still()?'已改分步钓':'慢慢钓';
    get('slow').setAttribute('aria-pressed',String(manual));
    get('bucket').textContent='桶里 '+(phase==='bucket'?1:0)+' 尾';
    get('access').hidden=!s.loose.length&&!s.cards.length;
    get('current').textContent=s.loose.length?'纸背有 '+s.loose.length+' 个字等你补完。':'字卡 '+s.cards.length+' / 3';
    pond.dataset.phase=phase;
    for(const btn of pond.querySelectorAll('[data-act="rodSpot"]')){
      btn.disabled=held||casting;
      btn.setAttribute('aria-pressed',String(+btn.dataset.val===s.spot));
    }
    c.setAttribute('aria-label','芦桥钓摊，'+f.spot+'。'+messages[phase]);
  }
  function interrupt(){
    if(!pond||!['wait','bite'].includes(phase))return;
    stopCast();phase='paused';frame=0;water(state());
  }
  function step(now){
    if(!pond?.isConnected||S.hidden||document.hidden||dlg.open||still()){
      interrupt();return;
    }
    const s=S.tasks.rod,elapsed=now-begin,drop=1500+s.spot*220;
    if(elapsed>=drop+2300){
      phase='late';frame=0;water(s);stopCast();return;
    }
    if(elapsed>=drop&&phase==='wait'){phase='bite';water(s);}
    const next=Math.floor(elapsed/88);
    if(frame!==next){
      frame=next;drawGame(pond.querySelector('canvas'),s.spot,phase,frame);
    }
    raf=requestAnimationFrame(step);
  }
  function act(s){
    stopCast();
    frame=0;
    if(phase==='wait')phase='early';
    else if(phase==='bite')s.landed=phase='caught';
    else if(phase==='caught'||phase==='bucket'){
      s.landed=phase='sent';
      if(!s.cards.includes(s.spot)&&!s.loose.includes(s.spot))s.loose.push(s.spot);
    }else{
      s.landed='';
      phase='wait';
      if(!slow(s)){begin=performance.now();raf=requestAnimationFrame(step);}
    }
    water(s);
    if(phase==='caught')pond.querySelector('[data-rod="landed"]').focus({preventScroll:true});
    persist();
  }
  function game(){
    return `<section class="rod-game" aria-label="芦桥钓摊小游戏">
      <div class="rod-hud"><strong>芦桥钓摊</strong><span>04　小鱼干</span><span data-rod="bucket"></span></div>
      <canvas class="rod-water" width="352" height="148" role="img" aria-label="桥下钓鱼"></canvas>
      <div class="rod-places" aria-label="钓点">${fish.map((f,k)=>command('Spot',f.spot,k,'rod-key')).join('')}</div>
      <div class="rod-body">
        <div class="rod-actions">
          <span class="rod-landed" data-rod="landed" hidden tabindex="-1"></span>
          ${command('Keep','放进桶里','','rod-key','data-rod="keep" hidden')}
          ${command('Act','甩竿','','rod-key rod-go','data-rod="main"')}
          ${command('Step','等一等','','rod-key','data-rod="step" hidden')}
          ${command('Slow','慢慢钓','','rod-key','data-rod="slow"')}
        </div>
        <div class="rod-say" data-rod="say" role="status"></div>
        <small>选中甩竿，按空格下钩，再按提竿。慢慢钓可以一步一步来。</small>
        <div class="rod-access" data-rod="access" hidden><span data-rod="current"></span> ${a('rodBook','翻到攻略背面 ↗','rod-key rod-go')}</div>
      </div>
    </section>`;
  }
  function shelf(s,chosen){
    const item=k=>stamp(k)+' <b>'+fish[k].name+'</b>';
    if(chosen===undefined)return '<div class="rod-cards">'+s.cards.map(k=>'<span>'+item(k)+'</span>').join('')+'</div>';
    return `<div class="rod-cards" role="group" aria-label="翻看识字卡">${s.cards.map(k=>
      `<button type="button" data-act="rodTurn" data-val="${k}" aria-pressed="${k===chosen}" aria-label="翻到第 ${fish[k].no} 页，${fish[k].name}">${item(k)}</button>`).join('')}</div>`
  }
  function cardText(k){
    const f=fish[k];
    return '<b>第 '+f.no+' 页　'+f.name+'</b>　'+f.after
  }
  function switches(s){
    const on=S.wall==='rod';
    return `<div class="rod-switches">${command('Show','预览屏保')}${command('Wall',on?'收起鱼名屏保':'装上鱼名屏保')}
      ${on?command('Tint',s.night?'换成晚霞色':'换成深水色'):''}</div>`;
  }
  function fathersNote(s){
    if(s.cards.includes(1))return '三十三是「鲤」那张的页码！那年每放回一条鱼，她就在本子上添一个字。难怪两年，桶都是空的。';
    if(s.cards.length===2)return '三十二、三十四……中间少的正是我记得的三十三。小鱼干，空桶先借爸坐一会儿。';
    return s.cards[0]===2?'三十四！三十三就在前一页吧？我还以为她盯着水桶数鱼呢。':'都写到三十二了。怪不得她钓完就放，桶里一条也没有。再翻一页，三十三呢？'
  }
  function book(){
    const s=state(),k=s.loose.at(-1),f=fish[k];
    const chosen=s.cards.includes(s.page)?s.page:s.cards.at(-1),last=fish[chosen];
    const pending=f?`<div class="rod-note">
      ${stamp(k)}<div><small>识字卡　${f.no} 号　·　${f.name}</small><br><b>${f.word}</b></div></div>
      <div class="rod-quiz"><span class="rod-grid">鱼</span> ＋ <span class="rod-grid rod-gap">？</span> ＝ ${f.name[0]}</div>
      <div class="rod-switches">${[2,0,1].map(i=>command('Join',fish[i].right,i,'rod-paper')).join('')}</div>
      <p id="rodHint" role="status">拖进空格，或点一张。</p>`:'';
    const done=last?`${shelf(s,chosen)}
      <p class="rod-front" role="status">${cardText(chosen)}</p>
      <div class="rod-reply"><b>小鱼干爸　·　刚刚</b><br>${fathersNote(s)}</div>
      ${switches(s)}
      <small>${s.cards.length===3?'三张并在一处，橘猫也跟着上了屏保。':'换个钓点，还能替这张屏保添条鱼。'}</small>`:'';
    return `<section class="rod-book" aria-label="纸背识字卡">${pending||(!last?'<p>米粒下面有一行小字。「不装进桶里的，才算我的。」</p>':'')}
      ${done}<div class="rod-links">${a('rodPond',last?'回芦桥钓一竿':'去桥下放回一条鱼')}${last?a('rodPost-10','看爸爸的后记'):''}</div></section>`;
  }
  function mat(){
    const s=state();
    return `<div class="rod-mat"><div class="rod-board"><canvas data-rod-mat width="296" height="94" role="img" aria-label="蓝色鼠标垫上的橡皮和一条黑线"></canvas>
        <span class="rod-eraser${s.measured?' rod-aligned':''}" aria-hidden="true"></span></div>
      <div class="choices">${command('Measure',s.measured?'挪回原处':'拿橡皮比一比')}
      <span>${s.measured?'两头刚刚好。尾巴短过这条线的，小鱼干要送它回河里。':'黑线有多长？'}</span></div></div>`;
  }
  function block(r){
    if(S.guest&&['rodPond','rodBook'].includes(r.id))return '<div class="rod-follow">游客只能看旧站的公开留言。读盘请回到校对席。</div>';
    switch(r.id){
      case 'rodPond':return game();
      case 'rodMat':return mat();
      case 'rodBook':return book();
      case 'rodPost-10':return Q.hasEcho('rodPost-10')&&state().cards.length?`<div class="rod-follow" data-echo-target data-echo-for="rodPost-10">${fishReply()}<p>爸，你把第三十三页翻过来。你替我写了鱼字，上头的小撇还带着一个指头印。是你教我按鼠标那根手指。</p>${a('rodLetter','看她今年新做的字卡')}</div>`:'';
      default:return '';
    }
  }


  // 只在模拟桌面进入屏保。浏览器打开时不计空闲，也不接管用户系统。
  let idleTimer=0,auto=false;
  function boatCat(c){
    const {box,dot,poly,line}=art(c,59,36);
    for(let i=0;i<4;i++)box(5+i*12,31+i%2*2,9,1,'#ffeba9');
    poly(dark,[1,17,22,22,29,12,39,21,57,16,48,30,11,30]);
    poly('#d4b8df',[11,22,28,13,47,21,35,25,15,24]);
    dot(29,15,9,8,dark);dot(29,15,8,7,'#ffac54');
    poly(dark,[18,12,18,1,25,6,33,6,40,1,40,13,36,18,22,18]);
    poly('#ffac54',[19,12,19,3,25,7,33,7,39,3,39,13,35,17,23,17]);
    for(const x of [23,32]){
      box(x,12,4,1,dark);box(x-1,11,1,1,dark);box(x+4,11,1,1,dark);
      box(x-1,14,3,1,'#db715e');
    }
    box(28,14,2,1,dark);box(28,7,2,3,'#db715e');
    poly('#ffeac2',[3,19,30,24,46,29,12,29]);poly('#fff8da',[55,18,17,29,47,29]);
    line(19,28,32,25,'#a786bc');box(12,24,3,1,'#b98496');box(38,26,7,1,'#b98496');
    for(const x of [21,33]){dot(x,22,3,2,dark);dot(x,22,2,1,cream);}
  }
  function riverbank(c){
    const {box,dot,star,pt,line,glow}=art(c,480,210);
    for(let i=0;i<61;i++){
      const x=i*187%480, y=3+(i*17+i*i*3)%74;
      if(i%11===0)star(x,y,cream,2);else pt(x,y,'#ffdfd8cc');
    }
    glow(409,29,19,'#ffe6b944');dot(409,29,7,7,'#ffe9b3');dot(406,27,6,6,'#7967a8');
    for(let x=-10,i=0;x<480;x+=8,i++){
      const h=2+Math.round(7*(1+Math.sin(i*.23)))+((i*25)%11),y=98-h;
      box(x,y,7,h,'#34367588');box(x+7,y+1,2,h-1,'#252d66aa');
      if(i%4===1)box(x+2,y-3,2,3,'#34367588');
      for(let j=0;j<h-2;j+=4)box(x+1+(j+i)%4,y+j+1,2,1,(i+j)%3===1?'#ffd795':'#ffba946e');
      for(let j=0;j<h;j+=4)box(x+(i+j)%4,99+j,4,1,'#ffd3944d');
    }
    line(0,98,479,98,'#ffca8880');
    for(let i=0;i<90;i++)box((i*73)%480,104+(i*137)%104,i*37%19+2,1,'#c2d7ff37');
    for(let i=0;i<14;i++)box(410+6*Math.sin(i*22),100+2*i,12-i*.5,1,'#ffeda592');
  }
  function schoolView(s,preview){
    const rows=s.cards.map((k,i)=>`<span class="rod-drift drift-${i}">
      ${stamp(k)}<span class="rod-name"><b>${fish[k].name}</b><small>鱼 ＋ ${fish[k].right}</small></span>
    </span>`).join('');
    return `<span class="rod-screen${s.night?' deep':''}${s.pause?' held':''}${preview?' show':''}">
      ${preview?'<canvas class="rod-shore" data-rod-shore aria-hidden="true"></canvas>':''}
      <span class="rod-rings"></span>${rows}${s.cards.length===3?'<canvas class="rod-cat" data-rod-cat aria-hidden="true"></canvas>':''}
    </span>`;
  }
  function wall(){
    document.getElementById('rodDesk')?.remove();
    if(S.wall==='rod'&&state().cards.length){
      const layer=document.createElement('div');
      layer.id='rodDesk';
      layer.setAttribute('aria-hidden','true');
      layer.innerHTML=schoolView(state(),false);
      $('twinkle').append(layer);
      paintFish(layer);
    }
    arm();
  }
  function soundPanel(){
    return S.tasks.rod&&state().cards.length?`<section class="rod-options"><b>芦桥 · 鱼名屏保</b>
      ${shelf(state())}${switches(state())}<small>装到桌面，最小化后看鱼。按 Esc 退出预览。</small></section>`:'';
  }
  function showSaver(automatic=false){
    const s=state();
    if(!s.cards.length)return;
    auto=automatic;
    modal('芦桥钓摊　/　鱼名屏保',`<button class="rod-view" type="button" data-act="close" aria-label="轻点水面，退出鱼名屏保">${schoolView(s,true)}</button>
      <div class="rod-switches"><small>点水面或按 Esc 退出</small>
      ${!still()?command('Pause',s.pause?'继续游':'暂停游动','','tool','id="rodPause"'):''}
      ${command('Tint',s.night?'换成晚霞色':'换成深水色')}${b('close','退出屏保')}</div>`,'rod-wide');
  }
  function arm(){
    clearTimeout(idleTimer);
    if(S.wall!=='rod'||!S.hidden||document.hidden||dlg.open||still()||!state().cards.length||S.tasks.rod.pause)return;
    idleTimer=setTimeout(()=>{
      if(S.wall==='rod'&&S.hidden&&!document.hidden&&!dlg.open&&!still())showSaver(true);
    },60000);
  }
  function wake(){
    if(auto&&dlg.open&&dlg.classList.contains('rod-wide'))shut();
    if(S.wall==='rod'&&S.hidden)arm();
  }
  function pauseSaver(){
    if(still())return;
    const s=state();
    s.pause=!s.pause;
    for(const el of document.querySelectorAll('.rod-screen'))el.classList.toggle('held',s.pause);
    if($('rodPause'))$('rodPause').textContent=s.pause?'继续游':'暂停游动';
    arm();persist();
  }
  // 拖远了才算拿起。松在格子外、切出窗口都放回原位，轻点仍走原按钮。
  function carry(el,begin){
    Q.dragSurface(el);
    let moved=false;
    el.addEventListener('click',e=>{
      if(moved&&e.detail){e.preventDefault();e.stopImmediatePropagation()}
    },true);
    el.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      const {clientX:x,clientY:y,pointerId:id}=e,step=begin();
      moved=false;
      el.setPointerCapture(id);
      const move=ev=>{
        if(ev.pointerId!==id)return;
        const dx=ev.clientX-x,dy=ev.clientY-y;
        if(!moved&&Math.max(Math.abs(dx),Math.abs(dy))<5)return;
        moved=true;
        return step.drag(dx,dy,ev)
      };
      const finish=ev=>{
        if(ev.pointerId!==id)return;
        el.onpointermove=el.onpointerup=el.onpointercancel=el.onlostpointercapture=null;
        const drop=ev.type==='pointerup'&&move(ev);
        step.putBack();
        if(drop&&el.isConnected)el.click()
      };
      el.onpointermove=move;
      el.onpointerup=el.onpointercancel=el.onlostpointercapture=finish
    }
  }
  function eraser(c){
    const handle=c.nextElementSibling,measured=!!state().measured;
    matArt(c,measured);
    if(!handle?.classList.contains('rod-eraser'))return;
    handle.onclick=()=>c.closest('.rod-mat').querySelector('[data-act=rodMeasure]').click();
    carry(handle,()=>{
      const {width,height}=c.getBoundingClientRect(),goal=measured?[137,25]:[68,44];
      return {
        drag(dx,dy){
          const x=Math.round((measured?68:137)+dx*296/width);
          const y=Math.round((measured?44:25)+dy*94/height);
          const near=Math.abs(x-goal[0])<29&&Math.abs(y-goal[1])<22;
          matArt(c,false,near?goal:[Math.max(0,Math.min(166,x)),Math.max(0,Math.min(67,y))]);
          return near
        },
        putBack(){matArt(c,measured)}
      }
    })
  }
  function letters(book){
    const gap=book.querySelector('.rod-gap');
    if(!gap)return;
    for(const piece of book.querySelectorAll('.rod-paper'))carry(piece,()=>({
      drag(dx,dy,e){
        const r=gap.getBoundingClientRect();
        const over=e.clientX>=r.left-5&&e.clientX<=r.right+5&&e.clientY>=r.top-5&&e.clientY<=r.bottom+5;
        piece.style.translate=dx+'px '+dy+'px';
        piece.classList.add('rod-held');gap.classList.toggle('rod-over',over);
        return over
      },
      putBack(){
        piece.style.removeProperty('translate');piece.classList.remove('rod-held');
        gap.classList.remove('rod-over')
      }
    }))
  }
  function hydrate(el){
    paintFish(el);
    const mat=el.querySelector('canvas[data-rod-mat]');
    if(mat)eraser(mat);
    const page=el.querySelector('.rod-book');
    if(page)letters(page);
    const box=el.querySelector('.rod-game');
    if(!box)return;
    pond=box;frame=0;phase=state().landed||'idle';
    water(state());
    box.onkeydown=e=>{
      if(e.key==='Escape'||e.key==='Pause')interrupt();
      if((e.repeat||e.target.dataset.rod==='landed')&&(e.key===' '||e.key==='Enter'))e.preventDefault();
    };
  }
  function leave(){
    stopCast();
    pond=null;
    arm();
  }
  function action(key,val){
    if(!key.startsWith('rod'))return false;
    const s=state();
    switch(key){
      case 'rodSpot':
        if(!pond||['wait','bite','caught','bucket'].includes(phase))break;
        s.spot=pickIndex(+val);s.landed='';phase='idle';water(s);break;
      case 'rodAct':
        if(pond)act(s);return true;
      case 'rodSlow':
        if(!pond||still())break;
        s.slow=!s.slow;
        if(phase==='wait'||phase==='bite'){
          stopCast();
          if(!s.slow){begin=performance.now()-(phase==='bite'?1500+s.spot*220:0);raf=requestAnimationFrame(step);}
        }
        water(s);break;
      case 'rodStep':
        if(pond&&phase==='wait'&&slow(s)){
          phase='bite';water(s);
          pond.querySelector('[data-rod="main"]').focus({preventScroll:true});
        }
        break;
      case 'rodKeep':
        if(pond&&phase==='caught'){
          s.landed=phase='bucket';water(s);
          pond.querySelector('[data-rod="landed"]').focus({preventScroll:true});
        }
        break;
      case 'rodMeasure':
        s.measured=!s.measured;
        refresh();return true;
      case 'rodJoin':{
        const k=s.loose.at(-1),chosen=pickIndex(+val);
        if(!fish[k]||!$('rodHint'))break;
        if(k!==chosen){
          $('rodHint').textContent='这一张拼出'+fish[chosen].name+'。把它留给'+fish[chosen].spot+'那条，换一张试试。';
          break;
        }
        s.cards.push(k);s.loose.pop();s.page=k;
        if(S.wall==='rod')wall();
        refresh();
        notify('「'+fish[k].name+'」贴好了。'+['','小鱼干刚刚回了帖。','屏保里可以养两条鱼了。','三张认全，橘猫上船了！'][s.cards.length]);
        return true;
      }
      case 'rodTurn':{
        const k=+val,front=paper.querySelector('.rod-book .rod-front');
        if(!front||S.guest||!s.cards.includes(k))return true;
        s.page=k;
        for(const tab of paper.querySelectorAll('.rod-cards [data-act=rodTurn]'))tab.setAttribute('aria-pressed',+tab.dataset.val===k);
        front.innerHTML=cardText(k);
        front.scrollIntoView({block:'nearest'});
        break
      }
      case 'rodShow':showSaver();break;
      case 'rodWall':{
        if(!s.cards.length)break;
        const on=S.wall==='rod';
        if(!on)s.previous=S.wall;
        S.wall=on&&['old','now','sky'].includes(s.previous)?s.previous:on?'sky':'rod';
        wallpaper();
        if(here().id==='rodBook')refresh();
        if(dlg.open)settings();
        notify(on?'收好屏保了。字卡都留在攻略背面。':'鱼上了桌面。最小化浏览器或点「预览屏保」看看。');
        break;
      }
      case 'rodPause':pauseSaver();return true;
      case 'rodTint':
        s.night=!s.night;
        if(S.wall==='rod')wall();
        for(const el of document.querySelectorAll('.rod-screen'))el.classList.toggle('deep',s.night);
        for(const btn of document.querySelectorAll('[data-act="rodTint"]'))btn.textContent=s.night?'换成晚霞色':'换成深水色';
        break;
      default:return false;
    }
    persist();return true;
  }

  document.addEventListener('keydown',e=>{
    if(e.key==='Pause'&&!e.repeat&&((dlg.open&&dlg.classList.contains('rod-wide'))||(!dlg.open&&S.hidden&&S.wall==='rod'))){
      e.preventDefault();auto=false;pauseSaver();return;
    }
    if(S.wall==='rod'&&S.hidden)wake();
  });
  document.addEventListener('pointermove',()=>{if(S.wall==='rod'&&S.hidden)wake();},{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupt();arm();});
  dlg.addEventListener('close',()=>{auto=false;arm();});
  Q.modules.push({block,hydrate,action,leave,soundPanel,wall});
})();

