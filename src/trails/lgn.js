// 最后一次上线 · 西巷晒相台。照片下的日期是快门时间，翻过来才看得见谁在写。
(()=>{
 'use strict';
 const Pn='纸飞机',Y='燕尾夹',E='折耳朵',K='空两格',D='照相丁',M='卷边地图';
 function thread(id,site,title,author,at,text,board,tags,links,extra={}){
  Q.page(id,site,title,author,at,text,{board,tags,links,...extra});
  return (by,time,note,more=[])=>Q.reply(id,by,time,note,{links:more})
 }
 for(const [id,dest,label] of [
  ['rblStrip','lgnAsk','拖鞋没收走，留在了西巷'],
  ['rblStrip-3','lgnHome','后来那双鞋挪到哪儿去了'],
  ['sbtLine-3','lgnTimer','摄影师往哪边跑了'],
  ['hutplane-6','lgnHome','两个月亮那晚的照片'],
  ['hutplane','lgnPaper','阿公折的那一架，十几年后又飞起来了']
 ])(Q.more[id]??=[]).push([dest,label]);

 const timer=thread('lgnTimer','dv','相机放在窗台，十秒能跑多远',Y,'2012-03-22 17:20',
  '三个人在西巷等第四个入镜。他刚跑出两步，咣当一声，相机跟着他跑了。',
  '礼堂外拍','窗台合影 摄影师 全家福 窗框 四个人 定时 西巷 晒相台',
  [['sbtLine-3','隔天有人问起这张合影'],['lgnDesk','找一找第二张底片']]);
 timer(K,'2012-03-22 17:31','相机带子还挂在他脖子上呢。');
 timer(Y,'2012-03-22 17:40','第二回把带子压在相机底下。好，这回有四个脑袋。');
 timer(D,'2012-03-22 18:12','别裁掉最底下那条绿的。那是支相机的窗台。');
 timer(K,'2012-03-22 18:15','时间一到最右边那个还举着两只手，像个大写的丫。');
 timer(Y,'2012-03-22 19:01','他刚跑进来，喊我帮他接一下眼镜。',[['lgnPaper','后来送底片，恨不得多长一只手']]);

 const home=thread('lgnHome','home','窗台第四排　☆　请把鞋留在凳子底下',Pn,'2020-08-17 02:22',
  '相册最后一次上线　2020.08.17。把两个月亮洗在同一张纸上。传完这张，连个句号也放不下啦。',
  '纸飞机的相册页','个人主页 停更 最后一次上线 窗台第四排 访客 月亮 窗子 西巷',
  [['hutplane-6','那天半夜写下的两句话'],['rblStrip-3','门边为什么多放了双鞋'],['lgnAsk','还有谁来看'],['lgnDesk','拉过那晚的相纸']],{skin:'star'});
 home(E,'2020-08-17 06:28','怪不得你给两个月亮都配了拖鞋。');
 home(Pn,'2020-08-17 06:46','一双给我。另一双，给每次来都没在门上留名字的那位。');
 home(M,'2020-08-17 08:04','我昨晚来过。你这儿的门缝好大，进去时裤腿都沾上水了。');
 home(Pn,'2020-08-17 08:11','门还是好的。你看见的是楼下晾相片滴的水。');
 home(Y,'2020-08-17 08:55','刚路过，我去下面拧块抹布。',[['lgnPaper','拿东西来接水的人']]);

 const bag=thread('lgnPaper','pic','哪位把我的底片装进了馄饨皮袋子',Y,'2022-05-12 08:41',
  '左手一张窗台合影，右手两碗小馄饨。下楼的时候腾不出手，卖早饭的阿公就拿了只新袋子给我。',
  '西巷冲印','馄饨 机翼 包装纸 红碗 晒相台 早市 纸飞机 蓝格',
  [['hutplane','早市阿公的折法'],['lgnTimer','左手那张合影'],['lgnSill','纸袋子飞到哪里去了']]);
 bag(Pn,'2022-05-12 08:57','蓝方格，印着只红碗，飞得最好的那种？');
 bag(Y,'2022-05-12 09:03','还真给你说中了。走到街口刮了阵风，飞了。');
 bag(E,'2022-05-12 09:27','你的照片呢？');
 bag(Y,'2022-05-12 09:31','在里头，连着飞的。我拿筷子夹回来的。');
 bag(Pn,'2022-05-12 09:48','阿公说袋子得抬抬翅膀，光直着出去，过不了两张桌子。');

 const sill=thread('lgnSill','radio','每天开窗，先听到一声咔哒',E,'2022-09-18 07:35',
  '眼镜铺对面那根晒相绳，头一张早上冲街，过了七点背朝街。一连三天。今晚借个话筒，明早我听听有几个夹子。',
  '西巷晨间','相纸 照片背面 眼镜铺 铅笔 晒相绳 来访 访客',
  [['lgnHome','头一张上有两个月亮'],['lgnPaper','沿街问来的纸袋'],['lgnAsk','到底谁在翻']]);
 sill(K,'2022-09-18 12:16','听见拖着木头的声音没有？');
 sill(E,'2022-09-19 07:13','有。听着像在地上写了个长长的一。');
 sill(Y,'2022-09-19 07:45','他把小凳拖到绳子底下。铅笔就拿那根绳拴着，短了，得坐着写。');
 sill(E,'2022-09-19 07:50','今晚给他接一截眼镜绳。');

 const ask=thread('lgnAsk','forum','最后一次上线　这页相册停了三年，怎么还有新留言',Pn,'2023-08-17 13:18',
  '《窗台第四排》最后一张是三个夏天前的。今天早上，有人跟我说我家门口又添了一双鞋。能帮我拉过晒相绳看看吗？',
  '巷口问路','最后一次上线 个人主页 停更 访客 窗台第四排 西巷 晒相绳 新留言',
  [['lgnDesk','到西巷拉晒相绳'],['lgnHome','相册停在这一天'],['lgnSill','眼镜铺听见的动静']]);
 ask(E,'2023-08-17 13:22','我就在对面。等你留一张新的，我给他送副看小字的眼镜。');
 ask(Y,'2023-08-17 13:28','先找同一扇窗里的两个月亮。看相片下边的小日子，再翻背面。');
 ask(Pn,'2023-08-17 13:30','那天我折的两架飞机，都在窗台上。');
 ask(K,'2023-08-17 13:43','一串夹子里，还有一张我们四个人的吧？',[['lgnTimer','相机放在窗台那次']]);
 ask(E,'2023-08-17 14:05','有的。我刚去够了一下，还差一只手。');

 const desk=thread('lgnDesk','pic','西巷晒相台 · 窗台第四排',Y,'2023-08-17 14:28',
  '绳子两头相接，哪边都能拉。洗好的片子夹在靠街这面。',
  '西巷冲印','晒相绳 最后一次上线 西巷 拉绳 翻相片 窗台第四排 三联照',
  [['lgnAsk','纸飞机找的是哪一张'],['lgnTimer','谁跑进了合影'],['lgnPaper','机翼上的花纹']]);
 desk(D,'2023-08-17 14:35','写字用软铅笔，底下垫着我搁的厚纸板。');
 desk(Pn,'2023-08-17 14:49','从前教我折纸的那位，最怕捏卷相片。给他留圈白边。');
 desk(E,'2023-08-17 15:21','今天刚添的那张，一眼认得。靠左边有个碗。',[['lgnSill','顺绳子找一找铅笔']]);
 desk(Y,'2023-08-17 15:32','指的是边上那架小飞机，碗印在机翼上。');

 const voices=[
  ['rblStrip-3',1,Pn,'那双拖鞋后来搬了家','我把那双小的放在楼下，雨天借给来取相片的人。今天凳子底下又添了一双大号。谁来的？鞋尖还冲着窗台。'],
  ['sbtLine-3',2,Y,'第四个人赶上合影','最右边那个丫抢到了最后一秒。阿公那时端着碗站在窗外，笑得筷子直抖。他说我把四个人的鞋都照进来了，怎么漏了他的？'],
  ['lgnAsk-1',4,E,'他给你的照片留了一行字','我把眼镜递过去，问他字看得清吗。他推了推镜架，伸手跟我要铅笔。']
 ];
 for(const [id,min,name,title] of voices)Q.echoPlace(name,t=>t.lgn?.level>=min,id,title);
 const frames=[
  ['2012.03.22','三人试拍','窗下三个人，右边的相机带绷得笔直。','头一回。快门响了，第四个人还在拽带子。'],
  ['2020.08.17','天亮以后','朝阳晒着两架纸飞机。窗外一轮太阳。','六点多来过。太阳真好，鞋晾这儿了。'],
  ['2023.08.17','红碗机翼','蓝格纸飞机，左翼印一只红碗。下边挂着一支铅笔。','八月十五，晴，晒鞋。十六，雨，收鞋。十七，阿公又来。'],
  ['2020.08.17','两个月亮','窗里两个月亮，窗台两架纸飞机。木凳下有双鞋。','我把小鞋晾干了，又放了一双大的。旁边那张，第四个人跑进去没有？'],
  ['2022.05.12','纸袋遇风','左边蓝格子袋上有个红碗，下面两只筷子。','筷子把袋子夹住了。底片在里头睡得正香。'],
  ['2023.08.17','眼镜绳','蓝格纸飞机，旁边放了一副圆眼镜。机翼是空的。','我从街对面送来的眼镜绳又短了一截。折耳朵。'],
  ['2012.03.22','四人合影','绿窗台上，四个人挨着。右边那位举起了两只手。','都赶上了。我在窗外。今早添的那张，认一认蓝格飞机上的红碗。']
 ];
 // 认相片时只写底片上的旧标题。夹好后再按图上的事物给三联照起名。
 const negatives=['试拍一回','天亮以后','今早试飞','半夜两点','一阵风','店里送来的','再来一回'];
 const faceTitle=d=>d.level<3?negatives[d.index]:frames[d.index][1];
 const clues=[
  ['停更那一晚','2020.08.17。找窗里的两个月亮。'],
  ['第四个人呢？','2012.03.22。绿窗台上的四人照。'],
  ['谁每天来看？','2023.08.17。找蓝格机翼上的红碗。']
 ];
 const targets=[3,6,2];
 const sleeve=d=>d.level===2&&d.index===targets[2]&&d.back;
 const captions=['给我也留双鞋。','下一张，我来按快门。','窗边的座，给您留着。'];
 const answers=['鞋头朝外还是朝里？我给你摆好。','照相的也来坐。相机就搁那儿。','有个小凳就行。我坐矮些，孩子们看得见。'];
 const palettes=[['栗木','#833f37','#df8555'],['青竹','#24665c','#72b498'],['蓝布','#344777','#7499c8']];
 const blank=()=>({level:0,index:0,back:false,slip:false,slots:[],frame:0,print:[],trim:0,editing:false,done:false});
 const read=()=>S.guest?blank():S.tasks.lgn||blank();
 const num=(n,size)=>Number.isInteger(n)&&n>=0&&n<size;
 const photo=n=>num(n,frames.length);
 const strip=xs=>Array.isArray(xs)&&xs.length<=3&&new Set(xs).size===xs.length&&[...xs].every(photo);
 const fields=Object.keys(blank());
 function valid(d){
  if(!d||typeof d!=='object'||Array.isArray(d)||Object.keys(d).some(k=>!fields.includes(k))||
    !fields.every(k=>k==='slip'||Object.hasOwn(d,k)))return false;
  if(Object.hasOwn(d,'slip')&&(typeof d.slip!=='boolean'||d.slip&&!sleeve(d)))return false;
  if(!num(d.level,5)||!photo(d.index)||typeof d.back!=='boolean'||!num(d.frame,palettes.length)||!num(d.trim,palettes.length)||
    typeof d.editing!=='boolean'||d.done!==(d.level===4)||!strip(d.slots)||!strip(d.print))return false;
  if(d.level<3)return !d.slots.length&&!d.print.length&&!d.frame&&!d.trim&&!d.editing;
  if(!d.done)return !d.print.length&&!d.trim&&!d.back&&!d.editing;
  return !d.back&&d.print.length===3&&(d.editing||d.frame===d.trim&&d.slots.join()===d.print.join())
 }
 Q.goodLgn=valid;
 const world=()=>window.QCWorld;
 const wrap=i=>(i%frames.length+frames.length)%frames.length;
 const bark='#4d2d32',ivory='#fff5d8',ink='#29243e';
 // 晒相台、旧网页和带走的三联照共用同一套底片，避免翻到原帖反而认不出。
 const pine='#176463',apricot='#ed9b59',scarlet='#ca3f41',paperGold='#ffdb88',shade='#52314a';
 function friends(g,four){
  const {r,p,line,oval,poly,grad}=g;
  r(0,0,128,80,grad(0,70,'#345461','#ebbb74'));
  for(const x of [3,45,88]){
   r(x,3,38,58,shade);r(x+2,6,34,51,grad(4,50,'#8cbdaa','#ffe294','#ce6d50'));
   r(x+18,6,2,49,bark);r(x+2,19,34,2,bark);r(x+3,20,31,1,paperGold);
   for(let j=0;j<4;j++)line(x+4+j*6,14,x+5+j*6,13,'#fbd591')
  }
  for(const x of [0,116]){
   r(x,0,12,62,'#8e3249');
   for(let j=0;j<3;j++)r(x+j*4,0,2,60,j===2?'#67223c':'#c0544b');
   r(x,43,12,5,paperGold)
  }
  r(0,0,128,4,bark);r(0,3,128,1,'#eeb866');r(0,57,128,13,bark);
  for(let j=0;j<10;j++){
   const x=6+12*j,y=4+Math.sin(j*.9)*3+3;
   line(x-6,y-1,x+6,y+1,ink);
   poly([scarlet,pine,ivory][j%3],x-4,y,x+4,y,x,y+7)
  }
  // 前三个人都没动。按快门的那位第二次才赶上，眼镜还在手里。
  const clothes=[['#90384c','#dd5651'],['#a65429','#fab841'],['#155066','#44a7a1'],['#976246','#ffde89']];
  for(let j=0;j<(four?4:3);j++){
   const x=[21,48,77,105][j],y=[35,39,32,37][j],[dark,light]=clothes[j],hair=j===1?'#513348':ink;
   line(x-3,y+21,x-6,68,ink,5);line(x+3,y+21,x+6,68,ink,5);
   r(x-9,y+28,7,3,'#ffeecc');r(x+4,y+28,7,3,'#ffeecc');
   if(j===3){
    for(const s of [-1,1]){
     line(x-2+8*s,y+9,x-2+13*s,y-14,ink,5);
     line(x-1+8*s,y+9,x-1+13*s,y-14,light,3);
     oval(x+13*s,y-15,3,4,ink);oval(x+13*s,y-16,2,3,'#ffbd7e')
    }
    for(const a of [x-17,x-11]){oval(a,y-22,3,3,ink);oval(a,y-22,2,2,'#f9f1bf')}
   }else{
    for(const s of [-1,1]){
     r(x-2+s*9,y+7,6,16,ink);r(x-1+s*9,y+8,4,10,dark);
     oval(x+s*9,y+21,2,3,'#ffb974')
    }
   }
   r(x-9,y+5,19,20,ink);r(x-8,y+6,17,18,dark);r(x-6,y+6,14,16,light);
   poly(ivory,x-5,y+7,x+5,y+7,x,y+13);
   if(j===1)for(let k=0;k<2;k++)r(x-6,y+15+k*4,14,2,ivory);
   if(j===0||j===3){r(x-1,y+12,2,9,dark);p(x,y+14,ivory);p(x,y+18,ivory)}
   if(j===2){r(x-4,y+14,10,7,ivory);r(x-3,y+15,8,5,'#389491');p(x,y+17,paperGold)}
   if(j===1){oval(x-9,y-1,4,6,hair);oval(x+9,y-1,4,6,hair)}
   oval(x,y-1,10,11,hair);
   r(x-10,y-3,21,8,hair);r(x-8,y-4,17,10,apricot);r(x-7,y-3,15,8,'#ffca89');
   r(x-4,y+5,9,2,'#ffd492');r(x-4,y-1,2,3,ink);r(x+3,y-1,2,3,ink);
   r(x-7,y+2,3,1,'#f38268');r(x+5,y+2,3,1,'#f38268');r(x-1,y+3,3,1,bark);
   poly(hair,x-9,y-7,x+8,y-9,x+9,y-2,x+4,y-4,x,y-3,x-3,y-5,x-6,y-1);
   r(x-6,y-8,5,1,'#9c666e');r(x-3,y-9,4,1,'#73536e');
   if(j===0){r(x+5,y-7,6,3,paperGold);p(x+8,y-6,scarlet)}
   if(j===2){r(x-9,y-9,18,3,pine);r(x-9,y-7,18,1,'#74d3bc')}
  }
  if(!four){
   for(let j=0;j<33;j++)r(91+j,62-j,4,5,ink);
   for(let j=0;j<33;j+=3)p(93+j,63-j,'#e4a861');
   r(116,28,12,7,bark);r(117,29,11,4,'#ec9556')
  }
  r(0,67,128,13,'#104352');r(0,67,128,3,'#89d399');r(0,70,128,6,pine);
  for(let i=0;i<27;i++)r(g.rand(122),70+g.rand(6),6,1,'#89d39945');
  for(const x of [5,121]){r(x,72,2,2,ink);p(x,72,paperGold)}
 }
 function moonlight(g,night){
  const {r,p,line,oval,poly,grad,glow,rand,pick}=g;
  const sky=night?'#222047':'#ed7b4e';
  r(0,0,128,80,grad(0,54,sky,night?'#344b87':'#ffb960',night?'#a95378':'#ffecb2'));
  if(night){
   for(let j=0;j<44;j++)p(rand(126),rand(39),pick(['#a6b9ec',ivory,'#8b85a2']));
   for(const x of [32,84]){
    glow(x,17,17,'#d3deff4a');
    oval(x,17,10,10,ivory);oval(x-4,14,9,9,'#2c3762');p(x+5,19,'#f1c061')
   }
  }else{
   glow(85,18,31,'#fff286b6');oval(85,18,13,13,'#fff9c8');
   for(let j=0;j<14;j++)r(rand(104),14+rand(17),6+rand(17),1,'#fff4bbad')
  }
  for(let j=0;j<14;j++){
   const x=j*10-5,y=31+rand(13),roof=night?'#242443':'#6f4258';
   r(x,y,11,22,night?'#2e385f':'#ad6257');r(x-1,y,14,2,roof);r(x+7,y,4,20,roof);
   if(j%3===1)r(x+6,y-5,2,6,roof);
   for(let k=0;k<2;k++)r(x+2+k*4,y+4,2,4,pick([paperGold,apricot,roof,roof]))
  }
  r(0,49,128,10,night?'#253758':'#d77d52');
  for(let j=0;j<48;j++)r(rand(124),49+rand(8),1+rand(6),1,pick([paperGold,sky,shade,'#9bb5c0']));
  for(let x=0;x<128;x++)p(x,22+6*Math.sin(x/45),shade);
  r(112,18,2,34,ink);r(108,19,10,2,ink);
  for(const x of [2,60,120]){
   r(x,0,6,58,bark);r(x+1,0,2,58,'#c77857');r(x+4,0,3,58,ink)
  }
  for(let j=0;j<14;j++){
   const x=7+rand(110),y=rand(41);
   r(x,y,1,3,'#abedff73');p(x,y+2,ivory)
  }
  r(0,56,128,24,night?'#63374a':'#be644f');r(0,56,128,2,apricot);r(0,62,128,3,ink);
  for(let j=0;j<26;j++)r(rand(116),64+rand(16),3+rand(13),1,'#f894574d');
  for(const x of [14,78]){
   oval(x+17,58,15,2,shade);
   poly(ivory,x,50,x+38,43,x+12,59,x+9,54);
   poly('#779bcb',x+9,54,x+38,43,x+12,59);
   line(x+10,54,x+33,45,'#b1e6da');
   r(x+6,51,5,1,apricot)
  }
  r(34,60,59,5,ink);r(36,60,55,3,apricot);
  for(const x of [37,84]){r(x,65,6,15,ink);r(x+1,65,1,15,apricot)}
  for(const x of [48,64]){
   oval(x+6,73,7,5,ink);oval(x+6,72,6,4,'#ec7250');r(x+3,68,6,4,'#b6373b');r(x+3,68,6,1,ivory)
  }
 }
 function wing(g,id){
  const {r,p,line,oval,poly,path,grad,rand}=g;
  r(0,0,128,80,grad(0,76,'#8d4444','#da8050','#b35f40'));
  for(let i=0;i<62;i++)r(rand(115),rand(79),3+rand(17),1,rand(2)?'#82384759':'#ffd37059');
  for(let i=0;i<4;i++){r(0,i*20,128,2,shade);r(0,i*20+2,128,1,apricot)}
  poly('#ffdd7566',8,0,94,0,55,80,-11,80);
  poly('#ffe39154',100,0,125,0,89,80,61,80);
  for(let i=0;i<8;i++){const x=rand(30),y=rand(18);oval(x,y,7,3,pine);line(x-2,y,x+3,y-3,'#8ec07b')}
  let bx=37,by=35;
  if(id===4){
   r(20,19,77,49,'#47293ca6');r(18,15,76,50,ivory);
   r(43,5,59,42,ivory);r(46,8,53,33,shade);g.c.drawImage(image(0),46,8,53,33);
   r(18,27,76,38,'#fff1bb');r(18,27,76,2,leafRule);
   for(let i=0;i<10;i++)r(20+i*8,29,1,36,leafRule);
   for(let i=0;i<5;i++)r(18,29+i*8,76,1,leafRule);
   for(const y of [68,74]){line(43,y,121,y-8,bark,3);line(44,y,121,y-8,paperGold)}
   bx=54;by=43
  }else{
   poly('#40263ac9',10,43,108,19,54,68,48,55);
   poly(ivory,7,38,109,13,53,64,45,49);
   for(let i=0;i<11;i++)line(13+i*8,37-i*2,20+i*8,41-i*2.49,leafRule);
   line(17,40,100,16,leafRule);line(32,44,95,19,leafRule);
   poly('#80b8c1',45,49,35,60,54,53);
   line(45,49,109,13,'#346284');
   for(let j=0;j<5;j++)line(49+j*11,48-j*6,55+j*11,58-j*9,leafRule);
   line(50,56,93,27,leafRule);line(53,60,97,23,leafRule)
  }
  if(id!==5){
   // 把印红碗的包装纸折成机翼，露出的正是碗底那一圈红。
   oval(bx,by,12,7,ivory);oval(bx,by,10,6,scarlet);r(bx-11,by-6,22,6,ivory);
   r(bx-12,by-1,24,2,'#9d2636');r(bx-5,by+6,11,2,'#a12d35');
   for(const dx of [-5,1,6])path(scarlet,bx+dx,by-3,bx+dx-2,by-5,bx+dx,by-7);
   if(id===2){
    path(ink,111,0,115,13,115,25,108,35,98,34,96,27,103,24,105,32);
    line(105,28,89,66,ink,6);line(106,28,90,65,paperGold,4);
    line(106,27,104,33,'#e35749',5);poly(ivory,89,65,94,67,87,72);p(87,72,ink)
   }
  }else{
   path(pine,105,0,118,12,116,28,111,33,103,32,101,24,109,22,118,31,115,52);
   for(const x of [82,106]){
    oval(x,61,12,10,ink);oval(x,61,10,8,'#50869a');oval(x+1,60,8,7,'#a3cecb');line(x-4,61,x+1,56,ivory,2)
   }
  }
 }
 const leafRule='#7fb8c1';
 const pictures=[];
 function image(i){
  if(pictures[i])return pictures[i];
  const el=world().paperCanvas(128,80),g=world().ink(el.getContext('2d'),483+(i===6?0:i));
  if(i===0||i===6)friends(g,i===6);
  else if(i===1||i===3)moonlight(g,i===3);
  else wing(g,i);
  pictures[i]=el;
  return el
 }
 function hanging(g,i,x,y,col){
  const {r,panel,label}=g;
  r(x+4,y+4,138,120,'#261a39ae');r(x,y,138,120,ivory);
  g.c.drawImage(image(i),x+5,y+9);
  r(x+5,y+89,128,1,'#d6b081');
  label(frames[i][0],x+69,y+104,14,bark);
  panel(x+63,y-9,10,22,col,ivory,ink);r(x+65,y,6,2,bark);r(x+65,y-5,2,3,ivory)
 }
 // 留在街边的照片，背后才是阿公写的那页。打印给玩家的是正面。
 function pencil(g,ids,frame){
  const {r,panel,label,p,oval,path,poly,line,rand}=g;
  r(28,28,429,222,'#1e1c3f7d');panel(23,23,432,223,ivory,'#fffdf3','#c59568');
  for(let i=0;i<86;i++)r(31+rand(404),31+rand(205),rand(9)+1,1,'#9760411f');
  for(const y of [75,118,158,198,227])r(40,y,395,1,'#98c1bd');
  r(100,77,1,151,'#e7a693');
  label('窗台第四排　·　8 月 17 日',48,51,16,bark,'left');
  for(let j=0;j<3;j++){
   const x=290+j*49;
   r(x-2,35,46,32,'#976c64');g.c.drawImage(image(ids[j]),x,37,42,28);
   r(x+17,31,10,6,'#eab375')
  }
  for(const x of [61,414]){panel(x,13,10,21,'#c17b4e',ivory,ink);r(x+2,24,6,2,bark)}
  label('你',70,97,17,pine);label('阿公',70,138,17,bark);
  label(captions[frame],118,97,21,pine,'left');
  const msg=answers[frame],cut=msg.search(/[？。]/)+1;
  for(const [j,part] of [msg.slice(0,cut),msg.slice(cut)].entries()){
   for(let i=0;i<part.length;i++)label(part[i],128+22*i,138+40*j+rand(3)-1,22,ink)
  }
  // 早市袋子上熟悉的红碗，和那支拴了眼镜绳的铅笔。
  oval(414,154,17,13,scarlet);r(395,140,39,14,ivory);
  r(394,152,40,3,scarlet);r(407,166,14,3,scarlet);
  for(const x of [405,414,423])path(scarlet,x,148,x-2,144,x+1,140,x,137);
  path(pine,456,189,456,200,450,207,414,208);
  line(302,229,418,209,bark,11);line(302,228,418,208,paperGold,8);
  line(304,227,401,210,ivory);line(407,210,418,208,scarlet,8);
  poly('#f2c385',302,224,302,232,282,231);r(282,230,5,2,ink);p(281,231,ink)
 }
 function art(el,ids,frame,reverse=false){
  const c=el.getContext('2d'),g=world().ink(c,77),{r,panel,line,label,poly,p,rand}=g;
  c.imageSmoothingEnabled=false;
  const [,base,hi]=palettes[frame];
  r(0,0,480,270,base);
  if(frame===0){
   for(let i=0;i<260;i++)r(rand(462),rand(270),3+rand(23),1,i%2?'#efb46442':'#401d3452');
   for(let j=0;j<4;j++){r(0,j*68+1,480,2,bark);r(0,j*68+3,480,1,'#ffa86666')}
  }else if(frame===1){
   for(let i=0;i<30;i++){
    const x=i*16;
    r(x,0,2,270,'#17394368');r(x+3,0,3,270,'#a9e4c032');
    for(let j=0;j<3;j++){const y=rand(90)+j*90;r(x,y,16,2,'#9cc47886');r(x,y+2,16,2,'#071e3539')}
   }
  }else{
   for(let i=0;i<135;i++)r(0,i*2,480,1,'#645ca842');
   for(let i=0;i<120;i++)r(i*4,0,1,270,'#92bcee35');
   for(let i=0;i<80;i++){r(i*6,7,3,1,ivory);r(i*6,262,3,1,ivory)}
  }
  for(const x of [6,472])r(x,8,2,250,hi);
  if(reverse)return pencil(g,ids,frame);
  line(0,50,238,65,ink,2);line(238,65,478,50,ink,2);
  line(0,49,238,64,ivory,2);line(238,64,478,49,ivory,2);
  for(let n=0;n<3;n++)hanging(g,ids[n],20+151*n,n===1?64:55,hi);
  label('窗台第四排',240,30,17,ivory);
  panel(104,192,272,38,ivory,'#fffddf','#d49a66');r(116,222,248,1,'#deb381');
  label(captions[frame],240,210,19,bark);
  for(const x of [102,374]){r(x,206,6,7,ink);r(x,205,5,5,'#fc7a54');p(x,205,ivory)}
  poly(ivory,393,216,449,194,433,227,416,219);
  poly(leafRule,416,219,449,194,419,226);
  r(411,214,8,2,scarlet);r(413,216,4,2,scarlet);
  label('西巷晒相台　·　2023.08.17',240,244,14,ivory)
 }
 const originals={
  lgnHome:'窗台第四排最后一张照片，窗里有两个月亮。相册空间已满。',
  lgnTimer:'三人和四人两张合影，相机皮带旁，第四个人举起了双手。',
  lgnPaper:'蓝格子的馄饨袋上印了一只红碗，里头装着合影。'
 };
 function original(el){
  const c=el.getContext('2d'),g=world().ink(c,718),{r,panel,label,rand,p}=g;
  c.imageSmoothingEnabled=false;
  const page=el.dataset.lgn;
  if(page==='lgnTimer'){
   r(0,0,448,142,ink);
   for(const x of [0,224]){
    for(let j=0;j<13;j++)for(const y of [4,130])r(4+x+j*17,y,12,8,ivory);
    c.drawImage(image(x?6:0),x+23,16,178,111);
    label(x?'2':'1',x+11,72,14,paperGold)
   }
  }else if(page==='lgnHome'){
   panel(0,0,448,142,'#22204e','#8575b6',ink);
   for(let j=0;j<132;j++){
    const x=4+rand(437),y=4+rand(133);p(x,y,ivory);
    if(j%8===0){r(x-1,y,3,1,'#748bc5');r(x,y-1,1,3,'#d2C7ea')}
   }
   r(16,11,186,119,ivory);c.drawImage(image(3),20,15,178,111);
   label('☆　窗台第四排　☆',319,31,19,'#ffe0a1');
   label('最后上传　2020.08.17',319,58,16,ivory);
   panel(231,77,177,14,'#070b2c','#797fbc',ink);
   for(let j=0;j<21;j++)r(236+8*j,80,7,8,j>17?'#ed796f':'#849fe4');
   label('相册剩余　0 KB',319,110,16,'#dfdffa')
  }else{
   r(0,0,448,142,ivory);c.drawImage(image(4),5,5,211,132);
   const stamp=image(4);
   c.drawImage(stamp,37,29,35,30,247,6,152,130);
   r(224,8,1,126,'#ad8060')
  }
 }
 Q.lgnPrint=()=>{
  const d=read();if(!d.done)return null;
  const el=world().paperCanvas();art(el,d.print,d.trim);
  el.dataset.caption='窗台三联照 · '+d.print.map(i=>frames[i][1]).join('、');
  return el
 };
 Q.lgnWindow={image,read,dedication:()=>read().done?captions[read().trim]:''};
 function receipt(g,x,y,reveal){
  const {r,label,line,windowBox}=g;
  r(x+10,y+13,202,128,'#edd8b3');
  // 收据夹在相片上沿的旧纸套里。抽到哪儿就能看到哪一行。
  windowBox(x+10,y+35,202,106,()=>{
   const v=y-37+Math.round(76*reveal);
   r(x+25,v+2,180,101,'#bc956e');r(x+22,v,180,102,'#fff9da');
   line(x+39,v,x+39,v+99,'#d4a397');
   for(let i=0;i<4;i++)r(x+22,v+17+i*19,180,1,'#a7c3b5');
   for(let i=0;i<3;i++)label(['十五　晴，晒鞋','十六　雨，收鞋','十七　阿公又来'][i],x+46,v+10+i*19,16,'#514658','left');
   r(x+85,v+75,52,25,'#b34b39');label('↓',x+111,v+87,21,ivory)
  });
  r(x+9,y+12,204,26,'#8b5740');r(x+9,y+37,204,2,'#533436');
  label('八月 · 窗下记事',x+111,y+28,15,ivory)
 }
 const dateInk=d=>frames[d.index][0];
 function writing(d){
  if(d.index===targets[2]&&!d.slip){
   return sleeve(d)?'旧纸套下面露出一截纸条。往下抽。':'纸套上写着，先把两张旧相片挂好，再来抽这张纸条。'
  }
  return frames[d.index][3]
 }
 function picture(el,d,offset=0,sliding=0,picked=null){
  const c=el.getContext('2d'),g=world().ink(c,98),{r,p,panel,label,line,oval,grad,rand}=g;
  c.imageSmoothingEnabled=false;
  r(0,0,480,270,grad(0,260,'#154448','#427974','#f2b67b'));
  for(let x=0;x<480;x+=60){r(x,14,7,256,'#1c283048');r(x+7,14,1,256,'#fee6a66a')}
  r(0,0,480,16,bark);
  for(let j=0;j<50;j++)r(rand(443),rand(12)+2,5+rand(29),1,'#e59f6794');
  for(const x of [6,474]){
   oval(x,33,17,17,bark);oval(x,33,12,12,'#dfa365');
   for(let j=0;j<6;j++){
    const a=j*Math.PI/3+offset/21;
    line(x,33,x+11*Math.cos(a),33+11*Math.sin(a),bark,2)
   }
   oval(x,33,5,5,ink)
  }
  r(0,32,480,3,'#ffe1ab');
  for(let n=-2;n<=2;n++){
   const k=wrap(d.index+n),x=Math.round(129+n*242+offset),y=31;
   if(x>480||x+225<0)continue;
   const [date]=frames[k],back=!n&&d.back;
   r(x+4,y+5,222,174,'#31182b60');r(x,y,222,174,ivory);
   if(back){
    if(sleeve(d))receipt(g,x,y,d.slip?1:sliding);
    else{
     for(let j=0;j<4;j++)r(x+12,y+48+j*30,198,1,'#d0ad8f');
     const text=writing(d);
     for(let j=0;j<4;j++)label(text.slice(11*j,11*j+11),x+13,y+36+j*30,17,'#494250','left')
    }
   }else c.drawImage(image(k),x+7,y+9,208,130);
   if(!n)label(date,x+111,y+156,17,bark);
   else for(const x0 of [x+17,x+152]){r(x0,y+152,47,2,'#d9bd94');r(x0,y+157,28,2,'#d9bd94')}
   panel(x+102,y-14,18,33,n?'#b57852':'#df5351','#ffd09b',ink);
   r(x+104,y,14,3,bark);p(x+112,y+9,ivory)
  }
  if(d.level<3){
   label('◀',88,229,19,ink);label('▶',392,229,19,ink);
   label(d.back?'相纸背面':faceTitle(d),240,231,20,ink)
  }else{
   for(let j=0;j<3;j++){
    const x=88+j*105,k=d.slots[j];
    panel(x,213,96,53,palettes[d.frame][1],ivory,ink);
    if(photo(k))c.drawImage(image(k),x+10,216,76,47);
    else label('＋',x+48,240,23,ivory);
    if(picked?.at===j){r(x,213,96,4,'#ffb737');r(x,262,96,4,'#ffb737')}
   }
   if(picked){
    const x=Math.round(picked.x)-42,y=Math.round(picked.y)-35;
    r(x+3,y+4,83,59,'#32192c80');r(x,y,83,59,ivory);c.drawImage(image(picked.id),x+3,y+3,77,48)
   }
  }
 }
 const key=(k,label,value='',cls='',props='')=>b('lgn'+k,label,value,cls,props);
 const bar=(...items)=>'<div class="lgn-row">'+items.join('')+'</div>';
 const guide=d=>d.level<3?clues[d.level]:d.done&&!d.editing?
  ['西巷 · 窗台第四排','三联照挂好了。背面多了两行铅笔字。']:
  ['给阿公挑三张','他不上网，每天翻过相纸添字。'];
 function panel(d){
  const [heading,tip]=guide(d),view=d.done&&!d.editing;
  const controls=bar(key('Pull','← 上张',-1),key('Pull','下张 →',1));
  const nav=voices.filter(v=>v[1]<=d.level).map(([id,,who])=>a(id,who+'的回话')).join('');
  let actions=controls;
  if(view)actions=bar(key('Reply','翻看留言','','primary'),key('Edit','换一排照片'));
  else if(d.level<3){
   const hidden=sleeve(d)&&!d.slip;
   actions+=bar(key('Flip',d.back?'翻回正面':'翻看背面','',d.back?'':'primary'),
     hidden?key('Open','抽出纸条','','primary'):key('Pin','夹到窗边','',d.back?'primary':''))
  }else actions+=bar(key('Slot','夹一张','','',d.slots.length===3?'disabled':''),key('Undo','取下末张','','',d.slots.length?'':'disabled'))+
    bar(key('Frame','换边框 · '+palettes[d.frame][0]))+bar(key('Hang','挂到街边','','primary',d.slots.length===3?'':'disabled'),d.done?key('Cancel','保留原照'):'');
  const title=view?d.print.map(i=>frames[i][1]).join('、'):dateInk(d)+'　'+(d.back?'背签':faceTitle(d));
  return '<h3>'+heading+'</h3><p>'+tip+'</p><div class="lgn-board"><canvas width="480" height="270" tabindex="0" role="img"></canvas>'+
   '<div class="lgn-tools"><div class="lgn-label">'+title+'</div>'+actions+'<p role="status" class="lgn-note"></p></div></div>'+(nav?'<div class="lgn-letters">'+nav+'</div>':'')
 }
 function block(r){
  if(S.guest)return r.id==='lgnDesk'?'<p>晒相台上挂着几张旧相片。</p>':'';
  if(Object.hasOwn(originals,r.id))return '<figure class="lgn-contact"><canvas width="448" height="142" data-lgn="'+r.id+'" role="img" aria-label="'+originals[r.id]+'"></canvas></figure>';
  const d=read();
  if(r.id==='lgnDesk')return '<section class="lgn" aria-label="西巷晒相绳">'+panel(d)+'</section>';
  const note=voices.find(v=>v[0]===r.id&&v[1]<=d.level);
  if(note){
   const written=r.id==='lgnAsk-1'?'<p>你写的「'+captions[d.trim]+'」底下，又多了一行「'+answers[d.trim]+'」</p>':'';
   return '<aside class="lgn-letter" data-echo-target>'+Q.replyMark(r.id)+'<b>'+note[2]+' · '+note[3]+'</b><p>'+note[4]+'</p>'+written+a('lgnDesk','回晒相台 ↗')+'</aside>'
  }
  return ''
 }
 const hereNow=root=>!S.guest&&here().id==='lgnDesk'&&root?.isConnected&&paper.contains(root)&&!dlg.open;
 function doIt(root,k,val,focused){
  if(!hereNow(root)||!root.contains(focused))return;
  const before=read(),d={...before,slots:before.slots.slice()},view=d.done&&!d.editing;
  let note='';
  const fail=s=>{root.querySelector('.lgn-note').textContent=s};
  if(view){
   if(k==='Reply')return showMessage(root,d,root.querySelector('canvas').dataset.lgnSide!=='back');
   if(k!=='Edit')return;
   d.editing=true
  }else if(k==='Pull'&&Math.abs(val)===1){
   d.index=wrap(d.index+val);d.back=false;d.slip=false
  }else if(d.level<3){
   if(k==='Flip'){d.back=!d.back;d.slip=false}
   else if(k==='Open'&&sleeve(d)&&!d.slip)d.slip=true;
   else if(k==='Pin'){
    if(d.index!==targets[d.level])return fail('燕尾夹　“'+frames[d.index][2]+'”');
    if(!d.back)return fail('有铅笔印透出来了。翻个面读读。');
    if(sleeve(d)&&!d.slip)return fail('还有张纸条。往下抽出来。');
    note=['纸飞机捎来了一句话。','燕尾夹把合影夹在窗边了。','纸飞机　“我那页相册，原来搬到街上来了。”'][d.level++];
    d.back=false;d.slip=false
   }else return
  }else if(k==='Slot'){
   if(d.slots.includes(d.index))return fail('这一张已经在下面了。');
   if(d.slots.length>=3)return;
   d.slots.push(d.index)
  }else if(k==='Place'&&num(val,3)){
   const from=d.slots.indexOf(d.index);
   if(from!==-1){
    if(val>=d.slots.length||from===val)return;
    d.slots[from]=d.slots[val]
   }
   d.slots[Math.min(val,d.slots.length)]=d.index
  }else if(k==='Swap'&&Array.isArray(val)&&val.length===2&&val.every(n=>num(n,d.slots.length))){
   const [a1,b1]=val;
   if(a1===b1)return;
   [d.slots[a1],d.slots[b1]]=[d.slots[b1],d.slots[a1]]
  }else if(k==='Take'&&num(val,d.slots.length))d.index=d.slots.splice(val,1)[0];
  else if(k==='Undo'&&d.slots.length)d.index=d.slots.pop();
  else if(k==='Frame')d.frame=(d.frame+1)%palettes.length;
  else if(k==='Hang'&&d.slots.length===3){
   d.print=d.slots.slice();d.trim=d.frame;d.done=true;d.level=4;d.editing=false
  }else if(k==='Cancel'&&d.editing){
   d.slots=d.print.slice();d.frame=d.trim;d.editing=false
  }else return;
  if(!valid(d))return;
  Q.saveAtStreet('lgn',d);
  const changed=before.level!==d.level;
  if(changed)refresh();
  const next=paper.querySelector('.lgn');if(!next)return;
  if(changed){if(note)next.querySelector('.lgn-note').textContent=note}
  else{next.innerHTML=panel(d);mount(next,note)}
  // 夹好后，窄屏也要看得见下一张要找什么，不把人留在上一回的提交按钮上。
  if(changed||['Hang','Edit','Cancel'].includes(k)){
   const canvas=next.querySelector('canvas'),v=paper.getBoundingClientRect();
   const rail=paper.querySelector('.qb-rail')?.offsetHeight||0;
   const title=next.querySelector('h3').getBoundingClientRect(),rect=canvas.getBoundingClientRect();
   if(title.top<v.top+rail||rect.bottom>v.bottom){
    paper.scrollTop+=Math.max(title.top-v.top-rail-5,rect.bottom-v.bottom+3)
   }
   canvas.focus({preventScroll:true});return
  }
  const action=focused.dataset.act,button=action&&[...next.querySelectorAll('button:enabled')].find(x=>x.dataset.act===action&&x.dataset.val===focused.dataset.val);
  focusChoice(button||next.querySelector('canvas'))
 }
 function showMessage(root,d,reverse){
  const el=root.querySelector('canvas'),btn=root.querySelector('[data-act=lgnReply]');
  const note=reverse?'阿公写了「'+answers[d.trim]+'」':'你写的「'+captions[d.trim]+'」';
  btn.textContent=reverse?'翻回正面':'翻看留言';
  el.dataset.lgnSide=reverse?'back':'front';
  el.setAttribute('role','button');
  el.setAttribute('aria-label',(reverse?'':d.print.map(i=>frames[i][1]).join('、')+'。')+note+'。'+btn.textContent);
  root.querySelector('.lgn-note').textContent=note;
  art(el,d.print,d.trim,reverse)
 }
 function mount(root,note=''){
  const el=root.querySelector('canvas'),d=read(),frame=frames[d.index],view=d.done&&!d.editing;
  const pick=d.level>=3;
  if(view){
   showMessage(root,d,false);
   el.onclick=()=>doIt(root,'Reply',0,el);
   el.onkeydown=e=>{
    if(!['Enter',' '].includes(e.key)||e.altKey||e.metaKey||e.ctrlKey)return;
    e.preventDefault();e.stopPropagation();if(!e.repeat)el.click()
   };
   return
  }
  el.setAttribute('aria-label',frame[0]+'　'+(d.back?writing(d):frame[2])+
   (pick?'。左右键换照片，空格夹入。':'。左右键拉绳，空格翻面，回车夹相片。'));
  picture(el,d);
  root.querySelector('.lgn-note').textContent=note||(d.back?writing(d):
   pick?'拖动下排换位。题字「'+captions[d.frame]+'」':'左右拉绳，点中间的相片。');
  Q.dragSurface(el);
  const act=(k,n)=>doIt(root,k,n,el);
  el.onkeydown=e=>{
   if(!hereNow(root)||e.altKey||e.metaKey||e.ctrlKey)return;
   const op={ArrowLeft:['Pull',-1],ArrowRight:['Pull',1],Enter:[pick?'Slot':'Pin'],' ':[pick?'Slot':'Flip'],
    ArrowDown:sleeve(d)?['Open']:null}[e.key];
   if(!op)return;e.preventDefault();e.stopPropagation();if(!e.repeat)act(...op)
  };
  let held=null;
  const point=e=>{
   const box=el.getBoundingClientRect();
   return {x:(e.clientX-box.left)*480/box.width,y:(e.clientY-box.top)*270/box.height}
  };
  const slot=pt=>pick&&pt.x>=88&&pt.x<398&&pt.y>=206&&pt.y<=270?Math.floor((pt.x-88)/105):-1;
  el.onpointerdown=e=>{
   if(held||!e.isPrimary||e.button!==0||!hereNow(root))return;
   const pt=point(e);
   e.preventDefault();el.setPointerCapture(e.pointerId);held={id:e.pointerId,...pt,from:slot(pt),middle:pt.x>125&&pt.x<355&&pt.y<206}
  };
  el.onpointermove=e=>{
   if(e.pointerId!==held?.id)return;
   const pt=point(e),dx=pt.x-held.x,dy=pt.y-held.y;
   if(held.middle&&sleeve(d)&&!d.slip&&dy>0&&Math.abs(dx)<dy)picture(el,d,0,Math.min(.98,dy/100));
   else if(pick&&(num(held.from,d.slots.length)||held.middle&&dy>20)){
    picture(el,d,0,0,{...pt,id:d.slots[held.from]??d.index,at:slot(pt)})
   }else picture(el,d,Math.max(-242,Math.min(242,dx)))
  };
  el.onpointerup=e=>{
   if(e.pointerId!==held?.id)return;
   const h=held;held=null;picture(el,d);
   const pt=point(e),dx=pt.x-h.x,dy=pt.y-h.y,to=slot(pt);
   if(pt.x<0||pt.x>480||pt.y<0||pt.y>270)return;
   const tap=Math.hypot(dx,dy)<12;
   if(h.from>=0){
    if(tap)act(h.from>=d.slots.length?'Slot':'Take',h.from);
    else if(to>=0)act('Swap',[h.from,to])
   }else if(h.middle&&to>=0&&dy>24)act('Place',to);
   else if(h.middle&&sleeve(d)&&!d.slip&&(dy>55&&dy>Math.abs(dx)||tap))act('Open');
   else if(Math.abs(dx)>54&&Math.abs(dx)>Math.abs(dy))act('Pull',-Math.sign(dx));
   else if(tap){
    if(h.x<125||h.x>355)act('Pull',h.x<125?-1:1);
    else act(pick?'Slot':'Flip')
   }
  };
  el.onpointercancel=el.onlostpointercapture=e=>{
   if(e.pointerId===held?.id){held=null;picture(el,d)}
  }
 }
 function action(k,v,btn){
  if(!k.startsWith('lgn'))return false;
  if(btn&&!btn.disabled)doIt(btn.closest('.lgn'),k.slice(3),Number(v),btn);
  return true
 }
 function hydrate(el){
  if(S.guest)return;
  for(const root of el.querySelectorAll('.lgn'))mount(root);
  for(const art of el.querySelectorAll('canvas[data-lgn]'))original(art)
 }
 Q.modules.push({block,action,hydrate})
})();
