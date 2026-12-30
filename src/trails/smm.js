// 江堤冰室。老卡只在副本上作拓，第三张才是玩家留下的明信片。
(()=>{
 'use strict';
 const G='绿帽檐',B='七粒豆',I='冰柜勺',D='电波糖',P='前排小字',F='花纸扣',H='背胶朝上';
 function post(id,site,author,at,title,text,board,tags,links){
  Q.page(id,site,title,author,at,text,{board,tags:'江堤冰室 明信片 暑假 '+tags,links});
  return (who,time,words,refs=[])=>Q.reply(id,who,time,words,{links:refs})
 }
 const more=(from,to,title)=>(Q.more[from]??=[]).push([to,title]);
 more('pcdGreen-7','smmRide','车篓里那张没投进筒的片子');
 more('btlQuiet-6','smmGlass','后面那个字，印在玻璃上了');
 more('nctBean-5','smmGlass','竹筛旁的冰室橱窗');
 more('bthIce','smmTable','冰碗底下，两朵带缺口的花');
 more('pcdPost-2','smmAsk','另外两张完整的明信片');

 const table=post('smmTable','pic',I,'2018-08-27 16:55','刨冰吃完，桌上开了两朵花',
  '给小卖部后头的冰室拍张桌面，印在明信片背后。靠窗的胶垫掉了一瓣，靠柜的掉了两瓣。碗底一淌水，两朵花自己就印出来了。',
  '店里打样','杯垫 梅花 缺口 刨冰 玻璃珠',[['bthIce','守冷饮柜的蓝帽子']]);
 table(F,'2018-08-27 17:02','掉的两瓣上回让我捡着了。小熊有了耳朵。');
 table(G,'2018-08-27 17:18','柜边那位是我。车一靠墙，一转身就能把碗接过来。');
 table(B,'2018-08-27 17:41','另一个碗也接过去，空了双手，给你做五分钟的雨。');
 table(I,'2018-08-27 17:55','闭店捡了三颗豆、两把勺、一张写着「暑假」的纸。');
 table(B,'2018-08-27 18:04','纸归我们俩。说好了，谁先放暑假谁来喊。');

 const ride=post('smmRide','pic',G,'2020-07-22 16:28','送了八趟，车篓里还躺着一张',
  '冰室今年送的明信片，画的是我歇在堤上的车。路过电台八趟，还在车篓里。谁说画片摊的人最会寄东西？',
  '小棚收工照','绿帽檐 自行车 铅笔 橡皮 压痕 没有寄出的暑假',[['smmTable','往年印的是两张座位'],['pcdGreen','我开的小棚']]);
 ride(H,'2020-07-22 16:39','邮票沾在车座上了？');
 ride(G,'2020-07-22 16:47','还没贴。今天带出门的橡皮，回来短了半截。');
 ride(P,'2020-07-22 17:05','你往纸上写字跟我刻章似的。铅笔放平了蹭，能印出好几行。');
 ride(G,'2020-07-22 17:24','你蹭一张试试看。右上那个桃色的圈留给我。');
 ride(I,'2020-07-22 17:38','那个有两个缺口的圈？手一松，冰碗搁你纸上了。');

 const glass=post('smmGlass','radio',B,'2022-08-04 17:18','谁把我的字从纸上请到了玻璃上',
  '冰室印了我那只竹筛。背后写了点字，趁墨水没干塞回相框。今儿想拿出来寄，玻璃上多了一封倒过来的信。',
  '关掉话筒以后','七粒豆 倒字 玻璃 镜子 反印 竹筛',[['btlQuiet-6','一个嗯，要等几天'],['nctBean-5','那只借出去的竹筛']]);
 glass(D,'2022-08-04 17:28','把镜子贴上去，试试读。');
 glass(B,'2022-08-04 17:36','拿了粉盒里的。镜子有点小，只照见最后一个字。');
 glass(D,'2022-08-04 17:42','怎么念？');
 glass(B,'2022-08-04 17:47','嘛。');
 glass(I,'2022-08-04 18:05','你那只碗压出来一个青圈，正好缺一瓣。我拿玻璃纸把字描下来了。');
 glass(B,'2022-08-04 18:17','搁你那儿吧。过了夏天再拿。');

 const ask=post('smmAsk','press',I,'2023-08-16 14:15','没有寄出的暑假',
  '冰室要收起老桌子了。两张没寄出的明信片，一张让橡皮擦过，一张字印反了。两个老朋友都说，要是老位子还在，就回来吃碗冰。谁能把卡片摆回各自的座上？摹本给你了。',
  '江堤来稿','没有寄出的暑假 拼明信片 绿帽檐 七粒豆 冰柜勺 冰碗',[['smmRide','小棚的车篓'],['smmGlass','电台那块玻璃'],['smmTable','冰碗摆过的桌子']]);
 ask(I,'2023-08-16 14:17','明晚收桌子。要是他俩来了，我就在这层告诉你。');
 ask(G,'2023-08-16 14:22','你把那桌子再留一天。我的那张，空白那面给大伙儿看也行。');
 ask(B,'2023-08-16 14:40','镜子也给你们。字照出来，麻烦替我摆在碗边上。');
 ask(I,'2023-08-16 15:08','好。原片各自拿着。留给我两张照样印的，刮花也不要紧。');
 ask(H,'2023-08-16 15:24','印了几份？我小时候光收带邮票的，这次想留张没寄的。');
 ask(I,'2023-08-16 15:31','另有白卡。画你爱吃的那一碗。');

 const desk=post('smmDesk','room',I,'2023-08-17 14:01','江堤冰室 · 明信片拼桌',
  '先翻那辆自行车。两张卡整张留着，别裁。窗下有把削扁的铅笔。',
  '橙皮冰柜','明信片拼桌 拼明信片 没有寄出的暑假 铅笔 拓印 杯印 寄信',[['smmAsk','冰室为什么收桌子'],['smmTable','杯垫的老照片'],['smmRide','那辆车'],['smmGlass','那块玻璃']]);
 desk(P,'2023-08-17 14:12','有压痕的地方是白字。拿橡皮擦的那头蹭可不行。');
 desk(F,'2023-08-17 14:25','小熊也来了，这回抱紧耳朵，一瓣也不往下掉。');
 desk(I,'2023-08-17 14:31','让它靠玻璃坐着。我们这儿给没写地址的片子留了扇窗。');
 desk(B,'2023-08-17 14:52','借摆一张。我做雨的那只盒子，可不可以拿来装冰？');
 desk(I,'2023-08-17 14:57','可以装勺子。要装冰的话，先把底下几个小眼堵上。');
 more('smmAsk','smmDesk','翻一张明信片');
 more('smmTable','smmAsk','旧桌面要收起来了');
 more('smmRide','smmAsk','另外一张没寄的');
 more('smmGlass','smmAsk','冰室把摹本借出来了');
 more('smmRide-3','smmDesk','拿那支铅笔试一试');
 more('smmGlass-2','smmDesk','借粉盒镜子照一照');

 const letters=[
  ['pcdGreen-7',G,'擦掉的那一行',d=>d.rub===7,
   '给豆送画，见人枕着饼干盒睡着了。说好谁先放假谁喊，我却老问人家哪天歇，像催人交作业。回去就擦了。邮筒早送回电台了，我这张还在车篓里。'],
  ['btlQuiet-6',B,'镜子里的半句话',d=>d.mirror===7,
   '我也没寄。上回一约，帽檐把两天的画一天送完，吃冰时手还在抖。那回我说有人从「嗯」攒到「嘛」，我自己也差不多。今天我先喊了。'],
  ['smmAsk-1',I,'8 月 17 日 · 多摆的一只碗',d=>d.done,
   '你留下的片子一夹上去，窗外就有人撑住了车。七粒豆先坐下了。两个人各带两把勺，多的两把齐齐朝着你。暑假有多长？他俩说，吃完再算。']
 ];
 const blank=()=>({sheet:0,back:false,rub:0,mirror:0,pick:0,hat:-1,bean:-1,ice:-1,stamp:-1,bits:0,kept:-1,printBits:0,done:false});
 const keys=Object.keys(blank());
 const number=(n,hi,lo=0)=>Number.isInteger(n)&&n>=lo&&n<=hi;
 // 最早的留座片只选口味和印章，没有自摆的果肉。读旧片不改存档。
 const withBits=d=>!owns(d,'bits')&&!owns(d,'printBits')?{...d,bits:0,printBits:0}:d;
 function valid(value){
  if(!value||typeof value!=='object'||Array.isArray(value))return false;
  const d=withBits(value);
  if(Object.keys(d).length!==keys.length||!keys.every(k=>owns(d,k)))return false;
  const {sheet,back,rub,mirror,pick,hat,bean,ice,stamp,bits,kept,printBits,done}=d;
  if(!number(sheet,4)||typeof back!=='boolean'||!number(rub,7)||!number(mirror,7)||
    !number(pick,1)||!number(hat,1,-1)||!number(bean,1,-1)||!number(ice,2,-1)||
    !number(stamp,2,-1)||!number(kept,8,-1)||done!==(kept>=0))return false;
  if(!number(bits,32767)||!number(printBits,32767)||ice<0&&bits||!done&&printBits)return false;
  if(sheet<1&&mirror||sheet>=1&&rub!==7||sheet>=2&&(mirror!==7||back))return false;
  if(sheet<2&&(pick||hat!==-1||bean!==-1)||hat===bean&&hat!==-1)return false;
  if(sheet<3)return !done&&ice===-1&&stamp===-1;
  if(hat!==1||bean!==0||pick!==0||done&&(ice<0||stamp<0))return false;
  return sheet===3||done&&kept===ice*3+stamp&&bits===printBits
 }
 const read=()=>!S.guest&&S.tasks.smm?withBits(S.tasks.smm):blank();
 const W=()=>window.QCWorld;
 const names=['橘子','青梅','红豆'],motto=['冰化以前，放个假','这一勺，慢慢吃','有空，来挤一挤'];
 Q.goodSmm=valid;
 Q.smmPrint=()=>{
  if(S.guest||!valid(S.tasks.smm)||!read().done)return null;
  const c=W().paperCanvas(),id=read().kept;
  c.dataset.caption='江堤留座片 · '+names[Math.floor(id/3)]+'冰 · '+motto[id%3];
  draw(c,keepsake(read()));
  return c
 };
 const keepsake=d=>({...d,sheet:4,ice:Math.floor(d.kept/3),stamp:d.kept%3,bits:d.printBits});
 Q.smm={blank,read,names,motto,visitor,draw,keepsake};
 for(const [id,who,title,test,text] of letters)Q.echoPlace(who,t=>!!t.smm&&test(t.smm),id,title,null,text);
 const key=(act,title,v='',cls='',attrs='')=>b('smm'+act,title,v,cls,attrs);
 const hot=(act,title)=>key(act,title,'','smm-hot');
 const pressed=on=>'aria-pressed="'+!!on+'"';
 const row=body=>'<div class="smm-row">'+body+'</div>';
 const doneCard=d=>(d.sheet?d.mirror:d.rub)===7;
 const records=['车篓 · 2020','竹筛 · 2022','旧桌 · 2018','留一张自己的','江堤留座片'];
 const lines=[['豆，','哪天歇，','喊我。'],['帽檐，','你放假','了嘛？']];
 function description(d){
  if(d.sheet<2){
   if(!d.back)return d.sheet?'竹筛旁的卡，玻璃底下压着字。':'两人都说，老位子还在就回来吃冰。车篓里这张，写给谁的？';
   const mask=d.sheet?d.mirror:d.rub;
   const text=lines[d.sheet].map((s,i)=>mask&1<<(d.sheet?2-i:i)?s:'□').join('');
   if(mask===7)return text+'\n'+(d.sheet?'青圈缺一瓣。':'桃圈缺两瓣。');
   const how=d.sheet?'沿着倒字滑动镜子。':'在压痕上蹭一蹭铅笔。';
   return (mask?text+' ':'')+how
  }
  if(d.sheet===2)return d.hat>=0&&d.bean>=0?'看看花瓣的缺口。拖动卡片可以换座。':'把两张卡拖回原座，让水印缺口对上。';
  if(d.sheet===3){
   if(d.ice<0)return d.stamp<0?'都在等对方放假。留碗冰吧。':'印好了。挑个口味吧。';
   return d.stamp<0?'点冰面摆料，再印一句话。':'点冰面添料，摆好了就夹到窗边。'
  }
  return names[d.ice]+'冰 · '+motto[d.stamp]+'\n两人到齐了。去冰室找冰柜勺。'
 }
 function controls(d){
  if(d.sheet<2){
   const a=d.sheet?'Mirror':'Rub',mask=d.sheet?d.mirror:d.rub;
   const turn=key('Flip',d.back?'看图':'翻到背面');
   if(doneCard(d))return row(hot('Next',d.sheet?'摆回旧桌':'下一张')+turn);
   if(!d.back)return row(turn);
   return row(['左','中','右'].map((s,i)=>key(a,(d.sheet?'照':'擦')+s,i,'',pressed(mask&1<<i))).join(''))+row(turn)
  }
  if(d.sheet===2)return row(key('Pick','车篓片',0,'',pressed(!d.pick)+' aria-label="车篓片，桃圈缺两瓣"')+
    key('Pick','竹筛片',1,'',pressed(d.pick)+' aria-label="竹筛片，青圈缺一瓣"'))+
   row(['靠窗','靠柜'].map((s,i)=>{
    const seat=s+(d.hat===i?' · 车篓':d.bean===i?' · 竹筛':'');
    return key('Seat',seat,i,'','aria-label="'+seat+'，胶垫缺'+(i?'两':'一')+'瓣"')
   }).join(''))+row(hot('Match','对一对杯印')+key('Album','翻旧片'));
  if(d.sheet===3)return row(names.map((s,i)=>key('Ice',s,i,'',pressed(d.ice===i))).join('')+
   key('Scatter','换个摆法','','',d.ice<0?'disabled':''))+
   row(motto.map((s,i)=>key('Stamp',s,i,'',pressed(d.stamp===i))).join(''))+
   row(key('Keep','夹到冰室窗边','','smm-hot',d.ice<0||d.stamp<0?'disabled':'')+(d.done?key('Cancel','保留原片'):''));
  return row(hot('Again','重做一张')+key('Album','翻旧片'))
 }
 const faces=['夕阳下，一张没贴邮票的卡从自行车篓里探出来。','雨下到竹筛跟前，豆子滚在筛里。'];
 const archive={smmRide:0,smmGlass:1,smmTable:2};
 function block(r){
  if(S.guest)return r.id==='smmDesk'?'<p>江堤冰室，窗台留给没贴邮票的明信片。</p>':'';
  if(r.id==='smmDesk')return `<section class="smm" aria-label="江堤冰室的明信片"><canvas width="480" height="270" tabindex="0" role="application"></canvas>
    <div class="smm-side"><b></b><p class="smm-line" role="status"></p><div class="smm-keys"></div></div></section>`;
  if(owns(archive,r.id)){
   const id=archive[r.id],alt=faces[id]||'旧桌上两只胶垫，左靠窗少一瓣，右靠柜少两瓣。';
   return `<figure class="smm-archive"><canvas data-smm-face="${id}" width="480" height="270" role="img" aria-label="${alt}"></canvas></figure>`
  }
  const letter=letters.find(x=>x[0]===r.id);
  if(!letter||!letter[3](read()))return '';
  const [id,who,title,,text]=letter;
  const art=id==='smmAsk-1'?'<figure class="smm-archive" data-smm-print></figure>':'';
  return `<aside class="smm-reply" data-echo-target>${Q.replyMark(id)}<b>${who} · ${title}</b><p>${text}</p>${art}${a('smmDesk','回冰室 ↗')}</aside>`
 }
 const navy='#192144',pine='#124459',teal='#187c84',mint='#8fdfbc',water='#78dbeb',
  cream='#fff5cd',paperWhite='#fff8e4',gold='#ffca65',peach='#ffac6b',coral='#ee684d',
  tomato='#bd4141',claret='#66304b',shade='#432649',oak='#984843';
 const syrup=['#f28c30','#3d9d67','#9c414d'],shadeIce=['#bd4b2b','#196b51','#612643'];
 const shapes=[0b01010_10101_01010,0b00000_11111_00000,0b01010_01010_10001,0b00100_01010_10001,0];
 function strip(g,x,y,w,h,color){
  const {r,line}=g;
  r(x,y,w,h,color);
  for(let i=2;i<w-1;i+=5)line(x+i,y,x+i-3,y+h-1,'#fff5cd4c')
 }
 function frame(g){
  const {r,panel,grad,p,rand}=g;
  r(0,0,480,270,grad(0,270,pine,teal,pine));
  for(let y=0;y<270;y+=12)r(0,y,480,1,'#bceadc32');
  r(16,13,455,255,'#0e1936a5');
  panel(11,8,456,252,grad(8,252,paperWhite,'#ffebbf','#efc994'),'#ffffff',oak,navy);
  for(let i=0;i<720;i++)p(15+rand(449),12+rand(242),i%4?'#af643033':'#ffffffbd');
  for(let x=19;x<455;x+=17){r(x,12,8,2,x%2?coral:teal);r(x+4,13,5,2,x%2?coral:teal)}
 }
 // 两年印的片子画着同一段江岸。一次是收摊后的晴天，一次下着大雨。
 function river(g,wet=false){
  const {r,p,oval,line,poly,path,grad,pick,rand,glow}=g;
  const far=wet?'#435088':'#ab5a69';
  r(20,18,440,198,wet?grad(18,119,'#26376e','#5669a5','#e8aec0'):grad(18,112,'#438ca3','#ffab78','#ffe4a1'));
  if(!wet){
   glow(328,79,79,'#ffcd7966');
   oval(329,77,32,32,'#ffd99a');oval(329,77,28,28,'#fff2af');
   for(let i=0;i<7;i++)r(293+rand(18),81+3*i,53,1,'#ffad7466')
  }
  for(let j=0;j<22;j++){
   const x=22+rand(364),y=27+rand(56);
   const tone=wet?'#bec4e748':'#fff2b9a0';
   r(x,y,12+rand(42),1,tone);
   if(j%2===0)r(x+8,y-2,5+rand(31),2,tone)
  }
  poly(far,20,86,54,75,110,84,161,64,247,100,285,98,355,92,407,75,459,90,459,115,20,115);
  for(let x=23;x<447;x+=18){
   const y=91+rand(13),color=pick([navy,shade,far,wet?pine:oak]);
   r(x,y,17,113-y,color);r(x-1,y,18,2,navy);
   for(let i=0;i<3;i++)r(x+2+i*5,y+4,3,4,pick([cream,gold,peach,color]));
   if(x%5===0){r(x+2,y-10,4,11,color);r(x+1,y-10,6,1,navy)}
  }
  r(20,111,440,59,wet?grad(111,59,'#716591','#354d80',pine):grad(111,59,'#d58174','#5588a1','#225170'));
  for(let i=0;i<285;i++){
   const x=21+rand(424),y=111+rand(54);
   r(x,y,2+rand(12),1,(wet?pick([water,cream,teal,'#c68ed5']):pick([mint,peach,cream,pine]))+'83')
  }
  if(!wet){
   for(let i=0;i<44;i++)r(307+rand(35),110+rand(44),3+rand(23),1,pick(['#ffcf70',cream,'#ffa45d']));
   for(let [x,y,s] of [[241,52,7],[259,62,5],[278,44,4]])path(navy,x-s,y-2,x-2,y-1,x,y+1,x+2,y-1,x+s,y-3)
  }
  const x=wet?303:359;
  poly(navy,x,126,x+57,126,x+47,132,x+8,132);
  r(x+9,121,33,5,wet?peach:cream);r(x+14,116,17,5,navy);
  for(let i=0;i<3;i++)r(x+15+i*6,117,3,3,gold);
  line(x+38,125,x+38,109,navy);r(x+38,109,7,3,coral);
  r(x+4,132,61,1,cream);
  if(wet){
   for(let i=0;i<186;i++){
    const x=28+rand(428),y=23+rand(128);
    line(x,y,x-2,y+7,'#c3f8f58c');if(i%4===0)p(x,y,cream)
   }
  }
 }
 function bike(g){
  const {r,oval,panel,line,poly,path,rand,pick}=g;
  river(g);
  // 堤栏和背面补了两次的旧车篮。
  r(20,168,440,48,'#97556a');
  for(let y=169;y<=214;y+=9){
   r(20,y,440,2,'#693952');r(20,y+2,440,1,'#f3a570');
   for(let x=33+y%21;x<447;x+=61)line(x,y+3,x-10,y+8,claret)
  }
  for(const x of [26,97,168,239,310,381,452]){
   panel(x-3,117,8,55,pine,'#578795',navy);r(x-5,117,12,4,navy);r(x-5,117,12,1,gold)
  }
  r(20,122,440,6,navy);r(20,122,440,2,'#c37866');r(20,153,440,4,pine);
  oval(214,205,154,8,'#351f498f');
  for(const x of [121,307]){
   for(let i=0;i<18;i++){
    const angle=Math.PI*i/9;
    line(x,163,x+Math.cos(angle)*40,163+Math.sin(angle)*40,'#d4caba97')
   }
   for(let i=0;i<400;i++){
    const angle=i*Math.PI/200;
    for(const [radius,tone,size] of [[43,navy,5],[40,'#f5cb8c',2],[38,pine,2]]){
     r(x+radius*Math.cos(angle)-size/2,163+radius*Math.sin(angle)-size/2,size,size,tone)
    }
   }
   oval(x,163,6,6,navy);oval(x,162,3,3,mint);
   r(x-32,143,5,3,peach)
  }
  for(const [x,y,u,v] of [[120,163,176,105],[120,163,202,165],[174,101,203,166],[275,104,305,161],
    [202,165,275,109],[177,109,276,103],[278,110,265,77]]){
   line(x-3,y-3,u-3,v-3,navy,7);line(x-2,y-2,u-2,v-2,mint,4);line(x-2,y-2,u-2,v-2,cream)
  }
  poly(pine,115,157,200,153,207,177,117,168);
  oval(203,165,14,14,navy);oval(203,165,11,11,teal);oval(203,165,6,6,cream);
  line(202,164,217,180,navy,3);r(210,179,19,5,navy);r(212,179,14,2,gold);
  line(184,167,168,207,navy,3);
  r(67,105,88,5,navy);r(69,105,84,2,peach);line(81,109,120,163,navy,2);
  panel(157,96,38,9,claret,peach,navy);oval(164,98,11,5,claret);
  line(242,79,270,76,navy,4);line(240,79,253,78,coral,4);
  line(284,112,334,112,navy,4);
  for(const j of [0,1,2]){
   panel(291+j*11,80-j*5,30,28,cream,paperWhite,oak);
   r(293+j*11,84-j*5,17,2,j%2?coral:teal)
  }
  poly(navy,281,89,355,89,346,121,289,121);
  poly('#ce724b',285,93,351,93,344,118,292,118);
  for(let j=0;j<5;j++)r(286+j,94+5*j,64-2*j,2,'#f8b770');
  for(let j=0;j<6;j++)r(292+9*j,93,2,24,oak);
  r(280,87,77,5,navy);r(281,88,75,2,gold);
  oval(106,98,29,11,navy);oval(105,97,27,9,teal);
  oval(104,91,22,13,pine);oval(106,89,17,10,'#56935f');
  r(83,94,43,4,mint);oval(125,99,23,3,pine);oval(125,98,20,2,'#87ba62');
  for(const [x,y] of [[23,51],[47,32],[83,27],[418,32],[452,41]]){
   for(let i=0;i<17;i++){
    const u=x+rand(46)-23,v=y+rand(35)-17;
    oval(u,v,5+rand(9),5+rand(6),pick([navy,pine,teal,'#386b5d']));
    r(u-3,v+5,5,2,mint)
   }
  }
  for(let i=0;i<64;i++){
   const x=rand(2)?21+rand(47):369+rand(89),y=205+rand(20);
   line(x,y,x+rand(12)-6,y-5-rand(17),pick([pine,navy,teal,mint]),2)
  }
 }
 function rain(g){
  const {r,panel,oval,poly,line,path,rand,pick}=g;
  river(g,true);
  for(const x of [29,274,431])panel(x,15,13,151,oak,peach,navy);
  r(20,159,440,59,oak);r(20,160,440,3,peach);
  for(let i=0;i<65;i++)r(25+rand(403),166+rand(46),6+rand(23),1,pick([peach,claret,coral]));
  oval(311,189,109,16,'#44224a9e');
  // 旧饼干盒的红扣。竹筛斜倚在窗台上，落下来的豆子在罐口排成一圈。
  panel(293,122,105,60,teal,mint,navy);
  oval(345,181,51,14,navy);oval(345,179,50,12,teal);
  panel(304,142,81,32,coral,gold,claret);g.label('饼  干',344,158,16,cream);
  oval(345,122,55,18,navy);oval(345,121,53,16,mint);oval(345,120,48,13,pine);
  for(let i=0;i<75;i++){
   const x=rand(80)-40,y=rand(14)-5;
   oval(345+x,121+y,4,3,pick([gold,peach,'#e68f44']));r(345+x,120+y,2,1,cream)
  }
  oval(163,202,115,11,'#4c254ab5');
  for(const [u,v,s] of [[113,76,navy],[109,73,oak],[105,70,gold],[101,67,oak],[98,64,'#d5854c']])oval(165,132,u,v,s);
  for(let y=-59;y<61;y++){
   const len=Math.floor(97*Math.sqrt(1-y*y/4096));
   for(let x=-len;x<len;x++)if((x+167+y*2)%11===0||(x+167-y*2)%11===0)r(165+x,132+y,1,2,(x+y)%2?oak:'#ffc367')
  }
  for(let i=0;i<31;i++){
   const a=i*Math.PI*2/31,u=Math.cos(a),v=Math.sin(a);
   line(164+98*u,132+65*v,164+108*u,131+71*v,i%3?cream:coral,2)
  }
  for(const [x,y] of [[123,119],[175,89],[168,145],[211,135],[195,163],[139,160],[113,148]]){
   oval(x,y+2,10,8,oak);oval(x,y,8,7,gold);oval(x-2,y-2,4,2,cream);path(claret,x+5,y+2,x+2,y+4,x,y+4)
  }
  for(let i=0;i<3;i++){
   oval(295+i*44,198-i%2*6,6,5,claret);oval(295+i*44,196-i%2*6,5,4,gold)
  }
  for(const x of [72,217,304,404]){
   line(x,19,x+3,48,cream);
   poly(cream,x,42,x-2,49,x+2,53,x+5,49)
  }
 }
 function face(g,i){
  frame(g);
  g.windowBox(20,18,440,198,()=>i?rain(g):bike(g));
  g.r(20,216,440,2,navy);
  g.label(i?'竹筛借给了雨':'车歇在江堤上',31,236,16,pine,'left');
  g.label(i?'2022 · 夏':'2020 · 夏',405,236,15,claret,'right');
  g.poly(oak,429,259,466,226,466,259);
  g.poly(cream,429,259,429,226,466,226);
  g.path(coral,431,251,431,228,456,228)
 }
 // 十二瓣橡胶碗垫。两处缺口始终朝上和右，画在老照片、摹本和桌面上的位置相同。
 function waterMark(g,x,y,rad,missing,col){
  const {oval,line}=g;
  const edge=Math.max(2,Math.round(rad*.14));
  for(let i=0;i<12;i++){
   if(i===0||i===3&&missing===2)continue;
   const m=Math.PI*i/6,s=Math.sin(m),c=Math.cos(m),l=rad-edge;
   oval(x+rad*s,y-rad*c,edge,edge,col);
   line(x+l*s-edge/2,y-l*c-edge/2,x+rad*s-edge/2,y-rad*c-edge/2,col,edge);
   for(let j=-4;j<=4;j++){
    const a=m+j*.063;
    oval(x+l*Math.sin(a),y-l*Math.cos(a),1,1,col)
   }
  }
 }
 function pencil(g,x,y){
  const {poly,line,r}=g;
  poly(navy,x-2,y+2,x+6,y-14,x+70,y-42,x+77,y-30,x+15,y+1);
  poly(gold,x+7,y-13,x+69,y-40,x+74,y-31,x+15,y-1);
  line(x+14,y-11,x+69,y-36,coral,3);
  line(x+10,y-12,x+68,y-38,cream);
  poly('#edb679',x+2,y-2,x+8,y-12,x+15,y-2);
  r(x-2,y,6,2,shade)
 }
 function graphite(g,x,exposed,idx){
  const {r,label,rand,line,pick}=g;
  r(x-65,88,127,68,'#b7927826');
  if(!exposed){
   for(let j=0;j<34;j++){
    const x1=x-61+rand(95),y1=98+rand(51);
    line(x1,y1,x1+rand(18),y1+1,'#b79d753d')
   }
   // 笔画压进相纸，一明一暗，在擦过之前只隐约看得出痕迹。
   label(lines[0][idx],x+1,125,29,'#b9956820');
   label(lines[0][idx],x,124,29,'#ffffe951');
   return
  }
  for(let j=0;j<82;j++){
   const y=86+rand(64);
   line(x-65+rand(7),y+rand(5),x+58+rand(7),y-rand(7),pick(['#31303f85','#3b365478','#473e5591']),3)
  }
  for(let j=0;j<120;j++){
   const y=93+rand(54);
   line(x+rand(34)-63,y,x+20+rand(40),y-6,pick(['#363349ae','#6a6a77ca','#132d424e']))
  }
  label(lines[0][idx],x,126,29,navy);
  label(lines[0][idx],x,124,29,'#fff9df')
 }
 function reflected(g,x,y,idx){
  // 玻璃上整行反印。用一片小镜子只能照进一截，先读哪头都行。
  const {c,label}=g;
  c.save();c.translate(x,y);c.scale(-1,1);
  label(lines[1][2-idx],0,0,29,pine);c.restore()
 }
 function mirrorGlass(g,slot){
  const {r,oval,line,panel,label}=g,x=106+slot*134;
  line(x+42,146,x+66,166,navy,11);line(x+44,147,x+66,166,coral,7);
  oval(x+71,171,6,6,claret);oval(x+71,170,3,3,peach);
  panel(x-65,82,130,76,teal,mint,navy);
  panel(x-61,86,122,68,'#d7f8ed','#fff',water,pine);
  for(let j=0;j<10;j++)line(x+14+j,88,x-44+j,152,'#fff9dd99');
  r(x+33,96,16,2,'#fff');r(x+39,90,2,14,'#fff');
  label(lines[1][2-slot],x,122,29,navy)
 }
 function letter(g,d,drag){
  frame(g);
  const {r,line,panel,oval,poly,label,grad,rand}=g,mirror=d.sheet===1;
  const opened=(mirror?d.mirror:d.rub)|(drag?.trace||0);
  if(mirror){
   panel(22,21,435,220,grad(21,220,'#9bcbd0','#dae5cf','#8abdb6'),paperWhite,teal,pine);
   poly('#fffed644',38,22,88,22,196,237,146,237);
   poly('#ebffff4e',325,22,345,22,453,222,453,236,439,236);
   for(let i=0;i<64;i++){const x=30+rand(418),y=28+rand(203);r(x,y,2,2,'#d0f3dc')}
  }
  label(mirror?'隔着玻璃':'铅笔压痕',43,42,16,mirror?pine:claret,'left');
  for(let i=0;i<6;i++)r(44+i*17,57,14,5,mirror?pine:oak);
  label(mirror?'七粒豆':'绿帽檐',332,45,19,claret,'right');
  waterMark(g,396,53,26,mirror?1:2,mirror?teal:tomato);
  for(let i=0;i<3;i++){
   const x=106+i*134;
   if(mirror){
    reflected(g,x,121,i);
    if(opened&1<<i)label(lines[1][2-i],374-i*134,199,23,pine);
    else r(337-i*134,206,71,2,'#346677')
   }else graphite(g,x,opened&1<<i,i)
  }
  if(mirror){
   const slot=Number.isInteger(drag?.pos)?drag.pos:opened===7?-1:Math.floor(Math.log2(opened));
   if(slot>=0)mirrorGlass(g,slot);
   if(!opened){
    oval(91,189,44,20,claret);oval(91,187,41,18,coral);oval(91,185,36,14,'#d7f8ed');
    line(67,195,84,174,'#fff',4);line(126,188,175,204,claret,8);line(126,187,175,203,coral,5)
   }
  }else{
   for(const y of [73,165,191,217])r(39,y,400,1,'#bf967125');
   for(let i=0;i<24;i++)r(44+rand(159),177+rand(34),rand(5)+2,2,'#9d63477e');
   r(240,194,134,2,'#945a4f');r(240,216,116,2,'#945a4f');
   panel(383,176,44,51,'#fff0cd','#b06950','#b06950','#bf8166');
   label('贴',405,191,13,oak);label('票',405,212,13,oak);
   if(drag?.tool==='trace')pencil(g,drag.x,drag.y);
   else pencil(g,105,214)
  }
 }
 const cardXY=(seat,n)=>({x:seat<0?120+240*n:120+240*seat,y:seat<0?211:91});
 function coaster(g,seat){
  const {oval,r,panel,label}=g,x=120+240*seat;
  panel(x-106,28,212,126,'#e9aa69','#ffe197','#955151',claret);
  for(let k=0;k<9;k++)r(x-99,34+13*k,196,1,'#b868482b');
  oval(x,91,50,50,'#d68d57');oval(x,91,39,39,'#dd975f');
  waterMark(g,x,91,44,seat+1,claret);
  label(seat?'靠柜':'靠窗',x,15,18,cream);
  for(const a of [-95,95])for(const b of [39,142]){oval(x+a,b,3,3,claret);r(x+a-1,b-1,2,1,gold)}
 }
 function slipCard(g,d,i,placed,held){
  const {r,panel,oval,label,line}=g,{x,y}=held||cardXY(placed,i);
  const col=i?'#116e72':'#ad3441',selected=d.pick===i,hi=selected?gold:navy;
  if(placed<0||held){
   r(x-97,y-40,202,90,'#15153098');
   panel(x-100,y-44,200,89,cream,paperWhite,oak,hi);
   panel(x-93,y-36,61,72,i?pine:'#9fd7cd',navy,navy);
   if(i){
    for(let j=0;j<6;j++)line(x-82+j*8,y-30,x-90+j*8,y-13,water);
    oval(x-63,y+5,24,22,gold);oval(x-63,y+5,21,18,oak);
    for(let j=0;j<7;j++)oval(x-76+j%3*11,y-3+Math.floor(j/3)*9,3,3,gold)
   }else{
    for(let j=0;j<2;j++){
     oval(x-77+27*j,y+7,12,12,navy);oval(x-77+27*j,y+7,9,9,peach)
    }
    line(x-77,y+7,x-60,y-10,teal,3);line(x-60,y-10,x-50,y+7,teal,3);
    r(x-74,y-20,19,7,teal);r(x-56,y-11,15,6,claret)
   }
   waterMark(g,x+61,y,29,i?1:2,col);
   label(i?'竹筛':'车篓',x,y-10,18,col);label(i?'22':'20',x,y+12,15,pine);
   if(selected){r(x-98,y-44,196,4,gold);r(x-98,y+41,196,4,gold)}
  }else{
   // 摹本是透明描片。内圈叠进去，外圈仍是木桌上褪色的原印。
   r(x-100,y-54,200,108,'#fff0cb3d');
   r(x-100,y-54,200,2,hi);r(x-100,y+52,200,2,hi);
   r(x-100,y-54,2,108,hi);r(x+98,y-54,2,108,hi);
   oval(x,y,34,34,'#ffecd0');
   waterMark(g,x,y,30,i?1:2,col);
   label(i?'豆':'帽',x,y+1,21,col);
   label(i?'22':'20',x-74,y-34,16,pine);
   for(let k=0;k<3;k++)r(x+58,y+17+k*8,27,2,col);
   if(selected)r(x-98,y-54,196,4,gold)
  }
 }
 function pair(g,d,drag){
  const {r,panel,label,grad,rand}=g;
  r(0,0,480,270,grad(0,270,shade,oak,'#c0754c'));
  for(let i=0;i<150;i++)r(rand(441),rand(163),6+rand(38),1,'#ffe6a847');
  panel(2,159,476,110,pine,peach,navy);
  for(let i=0;i<2;i++){
   coaster(g,i);
   if(!d||drag?.card===i||[d.hat,d.bean][i]>=0){
    const x=120+i*240;
    if(!d){
     label(i?'靠柜的胶垫':'靠窗的胶垫',x,192,19,cream);
     label(i?'少了两瓣':'少了一瓣',x,226,18,mint)
    }else if(d.hat>=0&&d.bean>=0){
     // 两张都摆上桌以后，话跟着座位走，换座也不会把谁写给谁弄反。
     const j=d.bean===i?1:0;
     label(j?'七粒豆 · 2022':'绿帽檐 · 2020',x,190,17,mint);
     label(lines[j].join(''),x,226,20,cream)
    }else label(i?'竹筛 · 2022':'车篓 · 2020',x,211,18,mint)
   }
  }
  if(!d)return;
  for(let i=0;i<2;i++)if(drag?.card!==i)slipCard(g,d,i,i?d.bean:d.hat,null);
  if(drag?.card!==undefined)slipCard(g,d,drag.card,-1,drag)
 }
 // 座位不互换。做雨的靠窗，送画的靠柜台。冰室和留座片都画这一对人。
 function visitor(g,x,y,hat,t){
  const {c,r,oval,line,poly,path,panel}=g;
  c.save();c.translate(x,y);if(hat)c.scale(-1,1);
  const skin='#ffc181',cheek='#f38062',shirt=hat?'#43876e':'#c06454',trim=hat?mint:gold;
  const lift=Math.round(Math.max(0,Math.sin(t*1.9+(hat?0:2)))**2*12);
  const lean=-Math.round(lift/6),blink=((t+(hat?1.2:0))%4.3)<.12;
  oval(-2,-5,20,17,navy);oval(-2,-4,18,16,shirt);
  r(-6,-18,14,22,cream);r(-4,-18,10,15,trim);
  for(let i=0;i<3;i++)r(-5,-9+4*i,13,2,shirt);
  if(!hat){
   oval(-15,-29,12,14,navy);oval(-20,-35,10,12,navy);oval(-22,-37,7,8,shade);
   for(let j=0;j<3;j++)r(-23+j*3,-43+j*3,2,6,claret);
   r(-17,-40,4,9,coral)
  }
  oval(1,-32,18,19,navy);oval(1,-31,16,16,shade);
  oval(4,-30,13,14,skin);oval(12,-29,6,8,skin);
  oval(3,-20,7,3,peach);r(3,-23,5,5,skin);
  oval(-9,-28,5,5,peach);r(-11,-30,4,3,cheek);
  poly(navy,-15,-36,-8,-45,10,-46,17,-38,12,-38,6,-35,3,-39,-3,-34,-3,-37,-9,-29,-12,-31);
  r(4,-34,3,blink?1:4,navy);r(14,-34,2,blink?1:4,navy);
  r(3,-37,5,1,shade);r(13,-37,3,1,shade);
  r(0,-28,4,2,cheek);r(15,-28,2,2,cheek);
  r(7,-24,5,1,claret);r(12,-25,1,1,claret);
  if(hat){
   oval(0,-45,17,12,navy);oval(0,-46,15,10,'#146253');r(-15,-47,30,7,'#218169');
   oval(4,-49,7,6,'#47986b');r(-2,-58,5,3,navy);
   r(4,-51,3,7,cream);r(2,-49,7,3,cream);
   r(-8,-43,33,5,navy);r(-6,-43,30,3,'#7dc979');r(11,-43,12,1,cream)
  }else{
   path(coral,-16,-29,-15,-45,-10,-50,6,-50,10,-48);
   oval(-13,-30,7,9,navy);oval(-13,-31,6,7,coral);oval(-13,-31,4,5,gold);
   r(-14,-34,2,6,claret);
   path(navy,-14,-21,-17,-14,-14,-6,-5,0,0,0)
  }
  line(-15,-10,-10,1,navy,8);line(-14,-10,-9,1,trim,6);
  line(-9,3,5,2,navy,5);line(-8,3,6,2,skin,4);oval(8,3,5,4,skin);
  const px=21+lean,py=-5-lift;
  line(16,-10,px-4,py,navy,9);line(17,-9,px-3,py+1,trim,7);
  line(px+3,py+6,px-3,py-8,navy,3);line(px+4,py+6,px-2,py-8,water,1);
  oval(px-3,py-8,5,3,navy);oval(px-3,py-9,4,2,cream);
  oval(px,py,5,5,navy);oval(px,py,4,4,skin);
  c.restore()
 }
 const iceXY=i=>({x:90+i%5*34,y:106+22*Math.floor(i/5)});
 function topping(g,x,y,n){
  const {r,oval,poly,line}=g;
  oval(x,y+6,14,5,'#854a4855');
  if(n===0){
   oval(x,y,14,9,shadeIce[n]);oval(x,y,13,8,syrup[n]);oval(x,y-1,12,6,gold);
   for(let j=-2;j<=2;j++)line(x+j*4,y-3,x+j*3,y+5,syrup[n],2);
   r(x-6,y-6,9,2,cream);r(x+4,y-4,4,2,cream)
  }else if(n===1){
   oval(x,y,11,10,shadeIce[n]);oval(x,y-1,10,9,syrup[n]);oval(x+3,y-3,4,4,'#aada6c');
   r(x+2,y-5,4,2,cream);r(x-3,y-9,3,5,pine);
   poly('#155d4f',x-2,y-6,x-8,y-11,x-15,y-10,x-10,y-6);r(x-10,y-9,5,1,mint)
  }else{
   for(const dx of [-5,5]){
    const yy=y+(dx>0?3:-3);
    oval(x+dx,yy,8,6,shadeIce[n]);oval(x+dx,yy-1,7,5,syrup[n]);
    r(x+dx-4,yy-4,6,2,'#f29472');r(x+dx-3,yy+2,6,1,claret)
   }
  }
 }
 function sundae(g,d,drag){
  const {r,line,panel,poly,label,oval,rand,pick,grad}=g,color=syrup[d.ice]||teal;
  // 琉璃碗和斜搁的长柄勺。糖水沿着冰塔流，留下几道窄窄的亮边。
  oval(158,205,108,10,'#803734a0');
  poly(navy,172,128,244,40,255,33,263,34,268,41,264,49,190,141);
  poly(mint,176,130,246,42,256,35,262,36,266,41,262,48,187,137);
  line(258,39,212,91,cream,3);oval(258,41,3,3,pine);
  oval(158,202,58,11,navy);oval(158,201,55,10,mint);oval(158,201,49,7,pine);
  oval(158,196,34,9,navy);oval(158,193,31,9,teal);
  for(let i=0;i<2;i++){
   const w=i*3;
   poly(i?grad(163,36,teal,pine,navy):navy,
    43+w,151,273-w,151,260-w,172,226-w,189,184-w,198,131+w,198,88+w,187,53+w,173)
  }
  for(let i=0;i<15;i++){
   const a=i*Math.PI/14;
   line(158+Math.cos(a)*108,146,158+Math.cos(a)*95,171+20*Math.sin(a),i%3?teal:water,3)
  }
  oval(158,149,116,28,navy);oval(158,148,114,26,mint);oval(158,146,112,24,'#f7fce3');
  oval(158,144,109,23,'#71bec8');
  oval(158,134,104,27,'#bbefe7');
  for(const [x,y,w,h] of [[87,122,31,30],[227,118,30,25],[160,113,88,46],[157,92,57,34]]){
   oval(x,y,w,h,'#b7ede7');oval(x,y-1,w-1,h-3,'#fffee8')
  }
  for(let i=0;i<340;i++){
   const x=60+rand(195),y=61+rand(98);
   if((x-158)**2/103**2+(y-127)**2/69**2<1)r(x,y,2+rand(6),1+rand(4),pick(['#fff','#ceece5','#c1e5dc','#ede6b6']))
  }
  if(d.ice>=0){
   const bright=[gold,'#b3da77','#f49784'][d.ice],dark=shadeIce[d.ice];
   const juice=grad(59,35,bright,color,dark);
   for(let x=107;x<211;x++){
    const edge=Math.sqrt(1-((x-159)/52)**2);
    const y=77-17*edge+Math.round(Math.cos(x/6));
    r(x,y,1,5+22*edge+4*Math.sin(x/7),juice)
   }
   for(const [x,y,dy] of [[110,74,23],[132,80,43],[149,77,19],[177,82,29],[197,77,46]]){
    const bend=x<159?-1:1;
    for(let j=0;j<dy;j++){
     const dx=x+Math.round(bend*j*j/116),dx1=7-Math.round(4*j/dy);
     r(dx,y+j,dx1,1,dark);r(dx+1,y+j,dx1-2,1,color);
     if(j>dy/4&&j<dy*.7)r(dx+1,y+j,1,1,bright)
    }
    oval(x+2+bend*dy*dy/116,y+dy,3,4,dark)
   }
   for(let i=0;i<55;i++){
    const x=119+rand(78),y=68+rand(11);
    r(x,y,1+rand(5),1+rand(3),pick([color,bright,'#ffface']))
   }
   r(151,65,19,2,cream);r(140,67,9,2,cream);
   const bits=d.bits^(drag?.bits||0);
   for(let i=0;i<15;i++){
    const {x,y}=iceXY(i);
    if(bits&1<<i)topping(g,x,y,d.ice);
    else if(d.sheet===3)oval(x,y,3,3,'#4064757d');
    if(drag?.cursor===i){
     r(x-16,y-11,33,2,navy);r(x-16,y+10,33,2,navy);
     r(x-16,y-11,2,23,navy);r(x+15,y-11,2,23,navy)
    }
   }
  }
  line(63,170,98,185,mint,3);line(204,186,249,169,water,2);
  panel(126,169,65,22,cream,gold,oak);label(d.ice<0?'冰室':names[d.ice],158,180,15,claret)
 }
 function gift(g,d,drag){
  const {r,line,panel,oval,windowBox,label,grad,poly}=g;
  frame(g);
  windowBox(20,18,440,198,()=>{
   river(g);
   for(const x of [23,268,450])panel(x,18,10,160,claret,peach,navy);
   for(let i=0;i<20;i++){
    const x=17+24*i,col=i%2?cream:coral;
    r(x,18,24,10,col);oval(x+12,28,12,7,col)
   }
   panel(20,153,440,66,grad(153,66,peach,oak),gold,claret);
   for(let y=163;y<215;y+=15)r(24,y,435,1,'#ba5847');
   for(const j of [0,1]){
    const x=313+j*100;
    visitor(g,x,148,!!j,1);
    oval(x,164,27,7,'#86334198');
    oval(x,157,21,11,navy);oval(x,156,19,10,teal);oval(x,152,23,8,mint);
    oval(x,150,22,8,cream);oval(x,146,16,9,cream);oval(x,140,10,5,j?coral:gold)
   }
   sundae(g,d,drag);
   panel(295,181,142,28,'#fff2c3','#fff',oak);
   label('江 堤 冰 室',366,195,18,claret)
  });
  if(d.stamp>=0)label(motto[d.stamp],239,236,23,claret);
  else r(135,246,210,1,'#ae6c5e');
  for(const x of [67,411]){
   oval(x,236,8,8,x<100?teal:coral);
   line(x-4,236,x+4,236,cream,2);line(x,232,x,240,cream,2)
  }
 }
 function draw(c,d,drag){
  const g=W().ink(c.getContext('2d'),37);
  if(d.sheet<2)return d.back?letter(g,d,drag):face(g,d.sheet);
  if(d.sheet===2)return pair(g,d,drag);
  gift(g,d,drag)
 }
 const alt=(d,status)=>{
  if(d.sheet<2){
   if(!d.back)return faces[d.sheet]+'按回车翻面。';
   if(doneCard(d))return status+'按回车看下一张。';
   return status+'按一、二、三查看左中右。按回车继续。'
  }
  if(d.sheet===2)return '两片水印，桃圈缺两瓣，青圈缺一瓣。左桌靠窗缺一瓣，右桌靠柜缺两瓣。'+
   '当前选中'+(d.pick?'竹筛片。':'车篓片。')+'按左右方向键放卡。下方也有选片和座位按钮。';
  const view='窗前坐着七粒豆和绿帽檐，柜边有碗'+(names[d.ice]||'白')+'冰。';
  if(d.sheet===4)return view+status;
  return view+(d.ice<0?'在下方选口味。':'方向键移动勺子，空格落料，落在原处可取走。')+(d.stamp>=0?motto[d.stamp]:'')
 };
 function showPaper(root,c){
  c.focus({preventScroll:true});
  if(root.closest('.qb-on'))paper.scrollTop=0;
  else c.scrollIntoView({block:'nearest'})
 }
 function repaint(root,d,focus){
  const c=root.querySelector('canvas'),album=owns(root.dataset,'album');
  const page=album?{...d,sheet:+root.dataset.album,back:root.dataset.turn==='yes'}:d;
  const status=description(page),active=album||d.sheet<3||d.sheet===3&&d.ice>=0;
  const links=letters.filter(x=>x[3](d)).map(([id,who])=>a(id,who+'的信')).join('');
  const albumKeys=()=>row(['车篓片','竹筛片'].map((s,i)=>key('View',s,i,'',pressed(page.sheet===i))).join(''))+
    row(key('Turn',page.back?'翻到正面':'翻到背面')+hot('Return',d.done?'看留座片':'回拼桌'));
  root.querySelector('.smm-side b').textContent=records[page.sheet];
  root.classList.toggle('smm-compose',!album&&d.sheet===3);
  root.querySelector('.smm-line').textContent=status;
  root.querySelector('.smm-keys').innerHTML=(album?albumKeys():controls(d))+
   (links?'<div class="smm-links">'+links+'</div>':'');
  const swipe=!album&&(d.sheet<2&&d.back||d.sheet===2||d.sheet===3&&d.ice>=0);
  c.tabIndex=active?0:-1;
  c.dataset.tool=swipe?'drag':active?'flip':'view';
  c.setAttribute('role',active?'application':'img');
  c.setAttribute('aria-label',records[page.sheet]+'。'+(album?(page.back?status:faces[page.sheet])+'按回车翻面。':alt(d,status)));
  draw(c,page);
  if(focus==='canvas')showPaper(root,c);
  else if(focus)focusChoice(root.querySelector(focus)||root.querySelector('button:not(:disabled)'))
 }
 const at=root=>root?.isConnected&&root.offsetWidth&&!S.guest&&!dlg.open&&!S.hidden&&here().id==='smmDesk'&&paper.contains(root)&&!W().live();
 function commit(root,d,focus){
  if(!at(root)||!valid(d)||owns(root.dataset,'album'))return;
  Q.saveAtStreet('smm',d);
  repaint(root,d,focus);
  badge()
 }
 function seat(d,n){
  const first=d.pick?'bean':'hat',other=d.pick?'hat':'bean';
  if(d[other]===n)d[other]=d[first];
  d[first]=n;
  d.pick=d[other]<0?1-d.pick:0
 }
 function action(k,val,btn){
  if(!k.startsWith('smm'))return false;
  const root=btn?.closest('.smm');
  if(!at(root)||btn.disabled||btn.dataset.act!==k||btn.dataset.val!==String(val)||!btn.offsetWidth)return true;
  const d={...read()},n=+val,card=d.sheet<2,slot=d.sheet===2,design=d.sheet===3;
  const warn=text=>{
   root.querySelector('.smm-line').textContent=text;
   showPaper(root,root.querySelector('canvas'));
   return true
  };
  let focus='[data-act="'+k+'"][data-val="'+val+'"]';
  if(owns(root.dataset,'album')){
   if(k==='smmView'&&number(n,1))root.dataset.album=String(n);
   else if(k==='smmTurn')root.dataset.turn=root.dataset.turn==='yes'?'no':'yes';
   else if(k==='smmReturn'){
    delete root.dataset.album;delete root.dataset.turn
   }else return true;
   repaint(root,d,'canvas');return true
  }
  switch(k){
   case 'smmAlbum':
    if(!slot&&d.sheet!==4)return true;
    root.dataset.album='0';root.dataset.turn='yes';
    repaint(root,d,'canvas');return true;
   case 'smmFlip':if(!card)return true;d.back=!d.back;break;
   case 'smmRub':case 'smmMirror':
    if(!d.back||d.sheet!==(k==='smmRub'?0:1)||!number(n,2))return true;
    d[d.sheet?'mirror':'rub']|=1<<n;
    if(doneCard(d))focus='[data-act=smmNext]';
    break;
   case 'smmNext':
    if(!card||!doneCard(d))return true;
    d.sheet++;d.back=false;break;
   case 'smmPick':if(!slot||!number(n,1))return true;d.pick=n;break;
   case 'smmSeat':if(!slot||!number(n,1))return true;seat(d,n);break;
   case 'smmMatch':
    if(!slot)return true;
    if(d.hat<0&&d.bean<0)return warn('桌上还是空的。先给两张卡片挑个座。');
    if(d.hat<0||d.bean<0)return warn('还有一张在手里。挑个位置放下它。');
    if(d.hat!==1)return warn('靠窗的垫子只缺一瓣，桃圈却有两个缺口。把它们换个座。');
    d.sheet=3;d.pick=0;break;
   case 'smmIce':case 'smmStamp':
    if(!design||!number(n,2))return true;
    if(k==='smmIce'&&d.ice<0)d.bits=shapes[0];
    d[k==='smmIce'?'ice':'stamp']=n;break;
   case 'smmScatter':
    if(!design||d.ice<0)return true;
    d.bits=shapes[(shapes.indexOf(d.bits)+1)%shapes.length];break;
   case 'smmKeep':
    if(!design||d.ice<0||d.stamp<0)return true;
    d.kept=d.ice*3+d.stamp;d.printBits=d.bits;d.done=true;d.sheet=4;break;
   case 'smmAgain':if(d.sheet!==4)return true;d.sheet=3;break;
   case 'smmCancel':
    if(!design||!d.done)return true;
    Object.assign(d,keepsake(d));break;
   default:return false
  }
  commit(root,d,['smmNext','smmMatch','smmKeep','smmAgain','smmCancel','smmFlip'].includes(k)?'canvas':focus);
  return true
 }
 function hitCard(d,x,y){
  for(const i of [0,1]){
   const seat=i?d.bean:d.hat,pos=cardXY(seat,i);
   if(Math.abs(x-pos.x)<=105&&Math.abs(y-pos.y)<=(seat<0?49:56))return i
  }
  return -1
 }
 // 一笔抬完才收好。指头滑得再快，中间蹭到的一个字、洒下的一粒豆也不会跳过。
 function stroke(drag,x,y){
  const dx=x-drag.x,dy=y-drag.y,n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/9)||1;
  for(let i=1;i<=n;i++){
   const xx=drag.x+dx*i/n,yy=drag.y+dy*i/n;
   if(drag.tool==='trace'&&xx>38&&xx<442&&yy>=75&&yy<=167){
    drag.pos=Math.floor((xx-38)/135);
    drag.trace|=1<<drag.pos
   }else if(drag.tool==='ice'&&xx>=73&&xx<243&&yy>=95&&yy<161){
    drag.cursor=Math.floor((xx-73)/34)+5*Math.floor((yy-95)/22);
    drag.bits|=1<<drag.cursor
   }
  }
  drag.x=x;drag.y=y
 }
 const wired=new WeakSet();
 function bind(root){
  const c=root.querySelector('canvas');
  if(wired.has(c))return;
  wired.add(c);
  Q.dragSurface(c);
  let drag=null,cursor=7;
  const xy=e=>{
   const box=c.getBoundingClientRect();
   return [(e.clientX-box.left)*480/box.width,(e.clientY-box.top)*270/box.height]
  };
  const describe=text=>root.querySelector('.smm-line').textContent=text;
  const cancel=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   drag=null;
   if(at(root))repaint(root,read())
  };
  c.onpointerdown=e=>{
   if(!at(root)||drag||!e.isPrimary||e.button||c.dataset.tool==='view')return;
   const [x,y]=xy(e),d=read(),tool=c.dataset.tool==='flip'?'flip':d.sheet<2?'trace':d.sheet===2?'seat':'ice';
   drag={x,y,id:e.pointerId,startX:x,startY:y,source:S.tasks.smm,tool,trace:0,bits:0};
   if(tool==='seat'){
    const card=hitCard(d,x,y);
    if(card>=0)drag.card=card
   }
   c.setPointerCapture(e.pointerId);
   stroke(drag,x,y);
   if(tool!=='flip')draw(c,d,drag)
  };
  c.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   if(!at(root)||drag.source!==S.tasks.smm)return cancel(e);
   stroke(drag,...xy(e));
   if(drag.tool!=='flip')draw(c,read(),drag)
  };
  c.onpointercancel=c.onlostpointercapture=cancel;
  c.onpointerup=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   if(!at(root)||drag.source!==S.tasks.smm)return cancel(e);
   const [x,y]=xy(e),d={...read()},held=drag;
   drag=null;
   const tap=Math.hypot(x-held.startX,y-held.startY)<13;
   if(owns(root.dataset,'album')){
    if(tap&&held.tool==='flip')root.querySelector('[data-act=smmTurn]').click();
    return
   }
   stroke(held,x,y);
   if(held.tool==='flip'&&tap)d.back=true;
   else if(held.tool==='trace'){
    if(doneCard(d)&&tap)d.back=false;
    else if(held.trace)d[d.sheet?'mirror':'rub']|=held.trace;
    else{
     draw(c,d);describe(d.sheet?'顺着玻璃上的倒字照一照。':'从纸中间那道压痕上蹭过去。');
     return
    }
   }else if(held.tool==='seat'&&x>=0&&x<480&&y>=0&&y<270){
    if(!tap&&held.card!==undefined)d.pick=held.card;
    if(y<160&&(tap||held.card!==undefined))seat(d,x>=240?1:0);
    else if(held.card!==undefined){
     d.pick=held.card;
     if(!tap)d[d.pick?'bean':'hat']=-1
    }else return draw(c,d)
   }else if(held.tool==='ice'){
    if(!held.bits){draw(c,d);describe('点冰碗里的小圆点，添一粒，再点一回取走。');return}
    d.bits^=held.bits;cursor=held.cursor
   }else return draw(c,d);
   commit(root,d)
  };
  const spot=()=>{
   if(!at(root)||read().sheet!==3||read().ice<0||!c.matches(':focus-visible'))return;
   draw(c,read(),{cursor});
   describe('第'+(Math.floor(cursor/5)+1)+'排，第'+(cursor%5+1)+'格。'+
    (read().bits&1<<cursor?'放着'+names[read().ice]+'。':'还空着。')+'方向键移动，空格添取。')
  };
  c.onfocus=spot;
  c.onblur=()=>{
   if(!drag&&at(root)&&read().sheet===3){
    draw(c,read());describe(description(read()))
   }
  };
  c.onkeydown=e=>{
   if(!at(root)||e.metaKey||e.ctrlKey||e.altKey||drag||c.dataset.tool==='view')return;
   const k=e.key,go=k==='Enter'||k===' ',d={...read()};
   if(!go&&!['1','2','3','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(k))return;
   e.preventDefault();e.stopPropagation();
   if(go&&e.repeat)return;
   if(owns(root.dataset,'album')){
    if(go)root.querySelector('[data-act=smmTurn]').click();
    return
   }
   if(d.sheet<2){
    if(!d.back&&go)d.back=true;
    else if(d.back&&doneCard(d)&&go)return root.querySelector('[data-act=smmNext]').click();
    else if(d.back&&(go||/^[123]$/.test(k))){
     const field=d.sheet?'mirror':'rub';
     const i=go?[0,1,2].find(i=>!(d[field]&1<<i)):+k-1;
     d[field]|=1<<i
    }else return
   }else if(d.sheet===2){
    if(go&&d.hat>=0&&d.bean>=0)return root.querySelector('[data-act=smmMatch]').click();
    if(k==='ArrowLeft'||k==='ArrowRight')seat(d,k==='ArrowRight'?1:0);
    else if(go)d.pick=1-d.pick;
    else return
   }else if(d.sheet===3&&d.ice>=0){
    if(k==='ArrowLeft'||k==='ArrowRight')cursor=5*Math.floor(cursor/5)+(cursor+(k==='ArrowRight'?1:4))%5;
    else if(k==='ArrowUp'||k==='ArrowDown')cursor=(cursor+(k==='ArrowUp'?10:5))%15;
    else if(go)d.bits^=1<<cursor;
    else return;
    if(go)commit(root,d);
    spot();return
   }else return;
   commit(root,d)
  }
 }
 Q.modules.push({block,action,hydrate(el){
  if(S.guest)return;
  for(const c of el.querySelectorAll('[data-smm-face]')){
   const id=+c.dataset.smmFace,g=W().ink(c.getContext('2d'),37);
   if(id===2)pair(g,null);else face(g,id)
  }
  for(const slot of el.querySelectorAll('[data-smm-print]')){
   const c=Q.smmPrint();if(!c)continue;
   c.setAttribute('role','img');c.setAttribute('aria-label',c.dataset.caption);
   slot.replaceChildren(c)
  }
  for(const root of el.querySelectorAll('.smm')){
   repaint(root,read());
   bind(root)
  }
 }})
})();
