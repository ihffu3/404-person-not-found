'use strict';
// 晚报街从清晨摆摊到午夜付排。三块五的缺角剪报只帮忙认架号，证据仍须自己核过。
(()=>{
 const W=QCWorld,{main,button:b,slip,row,flags:f,board,prop,road,walkTo}=W;
 const page=(id,label,hot=true)=>b('page:'+id,'到电脑'+label+' ↗',hot?'rvAccept':'','data-return');
 const say=(name,msg,...actions)=>W.pop(name,slip(msg)+row(...actions),'rvLow');
 const news=()=>S.ending==='cs'||S.ending==='ch';
 const issued=()=>S.ending==='ch'?'2024 / 08 / 16':S.ending?'2023 / 08 / 18':'2023 / 08 / 17';
 const drawn=()=>S.tasks.edition?.branch==='cs'&&S.tasks.edition.pin;
 const cut=()=>S.story.heldDraft&&!S.story.caption;
 const stubReady=()=>!S.guest&&S.clues.fold&&f().chainScreen===true;
 function oldRack(){
  const tagged=f().blankStub;
  const note=stubReady()?tagged?'售票屏那份还夹着空签。三块五用铅笔写了版号，上一手那一格没填。':'三块五递过来一截票根。「你找到 B4 了。可是谁转给售票屏的，这一栏怎么填？」':
   '每一张都把北栈写成了北浅。字错得一样，能证明哪个人先错吗？';
  say(stubReady()?'栏里空了一格':'一处错字',note,
   stubReady()?main('clipStub',tagged?'取下空签':'夹一张空签'):'',
   page('copies','对照剪报',!stubReady()),b('look:race','再看一份旧勘误'),b('work:nws','拿废报剪花'),road('stadium','去南堤跑接力'))
 }
 W.handlers.clipStub=()=>{
  if(W.current()!==W.maps.kiosk||!stubReady()||!W.panel.querySelector('[data-w=clipStub]'))return;
  W.remember('blankStub',!f().blankStub);W.dismiss();Q.audio?.snip?.();
  W.note(f().blankStub?'「那我给它留个空。谁要来填，得把下一张纸也带上。」':'三块五把空签收回了铅笔盒。')
 };
 function pane(c,e){
  const {r,oval,line,label,panel}=W.ink(c,51);
  if(stubReady()&&e.flags.blankStub){
   line(362,112,382,125,'#573648');
   panel(363,111,24,31,'#fff4d2','#fff6cf','#b58969');
   label('B4',375,120,11,'#7e323c');r(367,128,16,9,'#326263');r(368,129,14,7,'#fff7d3');
   r(370,106,7,8,'#5f3051');r(371,107,5,5,'#e24b3b');r(372,108,3,1,'#ffd784')
  }
  if(!e.ending&&(cut()||S.story.caption)){
   panel(204,78,34,46,'#fff1bd','#fffbd2','#a26554');
   r(207,83,28,1,'#b43f41');r(207,102,28,1,'#b43f41');
   if(S.story.caption==='edit'){
    label('北栈',221,93,11,'#553642');
    for(let i=0;i<3;i++)r(207,107+i*4,25-i%2*5,1,'#8b674c')
   }
  }
  if(e.ending==='ch'){
   // 换报夹在 18:10 以后。旧勘误留在后层，斜阳落在外层玻璃和地面上。
   r(0,0,480,270,'#cc674127');
   for(const x of [187,194,221])line(x,124,x+25,78,'#fff6ac46',3)
  }
  if(e.ending?.startsWith('x')){
   panel(204,78,34,46,'#fff1bd','#fffbd2','#a26554');
   label('江上',221,86,9,'#513249');label('天气',221,96,9,'#513249');
   r(207,102,28,16,'#719db0');oval(218,108,4,4,'#ffe89b');
   for(let i=0;i<4;i++)line(208+i*5,114,215+i*5,114,'#ffe7b0')
  }
  if(e.ending==='cs'&&drawn()){
   const t=S.tasks.edition,y=t.pin==='low'?108:82;
   panel(241,y,19,15,'#ffe4b5','#fffed1','#a26041');
   if(t.picture==='tree'){
    r(249,y+7,2,5,'#573447');oval(250,y+6,5,4,'#3f805b')
   }else{
    r(244,y+6,13,2,'#97584b');r(244,y+9,13,1,'#703e47');
    r(S.side==='L'?245:253,y+7,3,2,'#f12b25')
   }
   r(249,y+1,2,2,'#9e372d')
  }
 }
 W.pack.newsCut=['报亭的缺角剪报','捏住右上角看，旧报号剩下 B4 和一横。印刷间留着同一天的合订本。'];
 function stand(){
  if(S.ending){
   const words={cs:drawn()?'「你贴的那张小画，我爸走过去了，又折回来瞧了一眼。叫我给他留着。」':'「我爸夹了十二年的剪报，今天肯让我往上面添一个字了。」',ch:'「旧报夹搬过来，去年的更正还在。你看，胶带都脆了。」',xs:'「今早的报纸留了一栏给江上的雾。卖伞的翻来覆去看了半天。」',xh:'「有人问我，老报纸在不在。我刚把今天的天气贴上去，他就翻起底下那层了。」'};
   say('三块五',words[S.ending],main('seek:paper','去看玻璃窗'),page('correction','回校对席看回执',false));return
  }
  say('三块五　/　旧报不单卖',S.clues.fold?'「值班簿我收好啦。我爸的旧剪报怎么办？他把它夹在相册里，连个角都舍不得丢。」':'「我爸老说，十家报纸都写了。可这十张纸，怎么连折痕都在同一个地方？」',
    main('pickNews',W.has('newsCut')?'把报角捏在手里':'接过缺角剪报'),page('copies','翻他的剪报桌',false),b('work:cnr','帮他补广告的一角'))
 }
 W.handlers.pickNews=()=>{W.pickup('newsCut',true);W.dismiss();W.note('报角上有 B4 字样。印刷间就在右边。')};
 const ink='#38233a',peach='#ffd99d',cream='#fff4d5',carmine='#a13436',teal='#28625f';
 // 两层报夹的纸色和胶带不同。勘误照当日读者版排，不取信箱、相册或夹页里的话。
 function glassNotice(g,x,old,reprint){
  const {r,p,poly,label,rand,grad,panel,line}=g;
  r(x+4,24,162,159,'#3b23357a');
  panel(x,20,162,159,old?grad(20,159,'#dca658','#f7d38e','#efbb74'):grad(20,159,'#fffde7','#fff4d5','#fce6bd'),
   old?'#f7c96e':cream,old?'#916044':'#ce8b60');
  if(old){
   for(let i=0;i<172;i++)p(x+2+rand(157),22+rand(154),'#aa633656');
   r(x+10,42,142,121,'#fff9c01c');
   r(x+1,116,160,2,'#ba733d36');r(x+1,118,160,1,'#fff3b390')
  }
  const head=old?'#933d2c':carmine,body=old?'#624337':ink;
  label('栖 川 晚 报',x+81,36,17,head);
  r(x+9,47,144,2,head);r(x+9,50,144,1,head);
  label(reprint?'2024.08.16 · 重印':Q.issueDay.replaceAll('-','.')+' · 刊',x+81,60,12,body);
  label('勘 误',x+81,78,17,head);
  r(x+13,78,36,1,head);r(x+113,78,36,1,head);
  Q.correctionLines.forEach((s,i)=>label(s,x+81,97+17*i,11,body));
  r(x+16,159,130,1,old?'#98674c':'#aa6753');
  label('B4-0816-07',x+81,168,10,body);
  for(const u of [x+4,x+147])for(const y of [25,171]){
   r(u,y,11,3,ink);r(u+1,y,9,1,'#fffdf6');r(u+2,y+2,7,1,'#bd9680')
  }
  if(old){
   for(const [a,b] of [[x-5,37],[x+133,34],[x+5,180]]){
    poly('#663f3161',a,b,a+5,b+7,a+28,b-10,a+23,b-17);
    poly('#ebac3b73',a,b-2,a+5,b+5,a+28,b-12,a+23,b-19);
    line(a,b-1,a+22,b-18,'#ffdf83');
    for(let i=0;i<3;i++)line(a+9+i*3,b+1-i*2,a+7+i*3,b-4-i*2,'#89533b8a')
   }
  }
 }
 function paintGlass(ctx,early,card,pos,film=false){
  const g=W.ink(ctx,77),{r,p,line,panel,poly,rand,grad,windowBox}=g;
  r(0,0,432,218,ink);
  panel(3,3,426,197,teal,'#8cc391','#112e44');
  panel(9,9,414,184,'#90514a','#492b3f','#fcc27b');
  r(13,13,406,176,grad(13,176,'#703945','#b27958','#a96048'));
  for(let i=0;i<600;i++)r(14+rand(400),14+rand(171),rand(4)+1,1,i%3?'#fcb45940':'#4d29393a');
  for(const [x,y,w,h] of [[21,24,100,72],[24,103,96,74],[306,27,103,71],[307,106,100,69]]){
   r(x+3,y+3,w,h,'#4e27357a');panel(x,y,w,h,'#f5d598',cream,'#b3744e');
   r(x+7,y+8,w-14,6,carmine);r(x+7,y+16,w-14,1,carmine);
   for(let i=0;i<9;i++)for(let j=0;j<2;j++)r(x+7+44*j,y+21+i*5,27+rand(12),2,'#90614b');
   r(x+9,y+21,35,23,'#6c7880');r(x+10,y+22,33,16,'#9eb097');
   for(let i=0;i<6;i++)r(x+11+5*i,y+39-rand(9),4,5,'#526173');
   p(x+5,y+4,ink)
  }
  if(early){
   // 近景留出右边的小画。片尾还没有钉画，两张报纸可在取景框内并排摊开。
   glassNotice(g,film?196:135,false,false);
   if(!film)morningGlass(g,card)
  }else{
   glassNotice(g,237,true,false);
   windowBox(12,12,408,178,()=>eveningGlass(g,pos))
  }
  // 报亭条纹雨篷、推拉槽和螺钉。
  for(let x=0;x<432;x+=24){
   const light=x%48===0;
   r(x,0,24,7,light?'#ffdf9e':'#cf4c43');r(x+1,7,23,3,light?'#efb577':'#9f3442');
   r(x,10,24,2,'#3e1c346b')
  }
  for(const y of [192,197]){
   r(11,y,408,2,ink);r(11,y+2,408,1,'#f6bd72')
  }
  r(0,201,432,17,'#944949');r(0,202,432,4,'#e6a060');r(0,202,432,1,'#fcda83');
  for(let i=0;i<38;i++)r(rand(416),209+rand(9),16,1,'#51253a4f');
  for(const x of [5,423])for(const y of [15,184]){
   r(x,y,4,4,ink);r(x+1,y,3,3,'#b7baa0');r(x+1,y+1,2,1,ink)
  }
  if(early)morningFront(g,card,pos,film);
  else if(pos>.58)pointAt(g,393,104,Math.min(1,(pos-.58)/.42),false)
 }
 // 梧桐叶在外层玻璃上；推开后仍能透过两片玻璃看清后层胶带的裂口。
 function leaf(g,x,y,scale){
  const {c,poly,line}=g;
  c.save();c.translate(x,y);c.scale(scale,scale);
  poly('#443550',-2,0,-12,-1,-9,-5,-18,-12,-8,-10,-6,-15,-4,-10,0,-22,5,-11,8,-15,8,-10,18,-14,11,-5,15,-3,3,0,0,6);
  line(0,3,0,-16,'#182b3c');line(0,-2,-13,-11,'#243747');line(0,-2,12,-10,'#243747');
  c.restore()
 }
 function eveningGlass(g,pos){
  const {c,r,poly,oval,line,panel,label}=g;
  const shift=Math.round(191*pos);
  r(13,13,405,176,'#f4ac4421');
  poly('#ffffce35',355,13,376,13,278,189,257,189);
  line(394,12,296,187,'#ffe79951',2);
  c.save();c.translate(-shift,0);
  r(12,13,406,176,'#40565c82');
  panel(22,17,166,165,'#d19860','#ffcd72','#53283c');
  panel(26,20,157,157,'#b26b46','#562038','#f5c06d');
  // 新夹左侧夹着同一天的报纸，保留了向晚还没贴上东西的角。
  for(let i=0;i<3;i++){
   const a=36+i*4,b=36-i*3;
   panel(a,b,119,80,'#ffeabe',cream,'#b87a53');
   r(a+6,b+7,107,2,carmine);r(a+6,b+24,107,1,carmine);
   label('八月十六日',a+58,b+16,12,ink);
   for(let j=0;j<9;j++)for(let k=0;k<3;k++)r(a+7+k*36,b+30+j*5,24+(j%4)*2,1,'#784b43')
  }
  for(const x of [43,154])for(const y of [125,162]){
   r(x,y,11,2,'#ffdc99');r(x===43?x:x+9,y===125?y:y-9,2,11,'#ffdc99')
  }
  glassNotice(g,208,false,true);
  poly('#ffec9933',234,12,268,12,169,190,135,190);
  poly('#ffffe136',112,12,128,12,32,190,16,190);
  for(const a of [137,282,302,389])line(a,12,a-98,190,'#fffbbe5f',2);
  c.save();
  c.globalAlpha=.25;
  poly('#252e43',17,190,10,190,14,159,75,70,105,44,87,74);
  for(const [x,y,u,v] of [[62,96,153,25],[49,112,159,129],[126,117,208,159],[80,79,110,0],[101,65,193,61],[97,120,115,179]]){
   line(x,y,u,v,'#232c42',3);
   for(let i=0;i<4;i++){
    const a=x+(u-x)*(i+1)/4,b=y+(v-y)*(i+1)/4;
    leaf(g,Math.round(a),Math.round(b),i%2?1.15:-1)
   }
  }
  for(const [x,y,k] of [[385,59,1.7],[370,35,1.2],[351,27,.75],[203,136,1.25],[229,162,-1],[247,183,1.6]])leaf(g,x,y,k);
  c.restore();
  panel(388,11,27,181,'#386461','#aeb978','#342c3d');
  panel(392,68,18,63,'#652f3a','#fecc78','#361e37');
  panel(396,74,11,51,'#bd7945','#fee69d','#683038');
  for(let i=0;i<6;i++)r(398,82+i*6,6,2,'#8b492e');
  for(const y of [26,167]){oval(401,y,4,4,ink);oval(401,y-1,3,3,'#fed280');r(399,y-1,5,1,ink)}
  c.restore()
 }
 function morningGlass(g,card){
  const {c,r,poly,panel,oval,line}=g;
  const y=card?.pin==='high'?25:108;
  if(card){
   panel(302,y,115,70,cream,'#fffceb','#79433b');
   r(307,y+5,105,59,'#ffb773');oval(385,y+21,10,10,'#fff8c6');
   r(307,y+45,105,19,'#698397');
   for(let i=0;i<5;i++)r(324+i*12,y+50+i%2*4,8,1,'#e2c286');
   if(card.picture==='tree'){
    poly('#703e3f',349,y+62,356,y+29,366,y+28,365,y+62);
    for(const [x,z] of [[333,30],[356,21],[382,35],[355,38]]){
     oval(x,y+z,19,12,'#205550');oval(x,y+z-4,18,10,'#51844b');oval(x-5,y+z-8,9,4,'#aeae4c')
    }
   }else{
    for(const x of [325,389])r(x,y+26,5,32,ink);
    for(const dy of [26,34,45]){
     r(319,y+dy,81,6,ink);r(321,y+dy,77,3,'#e28f52');r(321,y+dy,77,1,'#ffe3a0')
    }
    const left=S.side==='L'?325:373;
    r(left,y+40,20,9,'#a42d35');r(left+1,y+41,18,6,'#fa3e27');r(left+3,y+43,10,1,'#ffd381')
   }
   oval(359,y+3,4,4,ink);oval(360,y+2,3,3,'#c63d33');r(358,y,3,1,peach)
  }else{
   r(304,25,110,150,'#b27050');r(306,27,106,146,'#c58353');
   for(const a of [313,393])for(const z of [33,162]){
    r(a,z,12,2,peach);r(a===313?a:a+10,z===33?z:z-10,2,12,peach)
   }
  }
  for(const a of [62,99,202,238,372])line(a,15,a-75,181,'#fff8bf52',2);
  poly('#fffacd2c',60,15,176,15,94,187,17,187,17,104);
  poly('#bdfff345',375,15,390,15,312,186,298,186);
  for(const x of [316,349,392]){
   c.save();c.globalAlpha=.19;leaf(g,x,19+(x%22),1.3);c.restore()
  }
  // 指尖擦开的轨迹停在最后一颗钉，或钉好的画上。
  const [tx,ty]=fingerTarget(card);
  for(let i=0;i<4;i++){
   const x=tx-(4-i)*11,z=ty+Math.floor((4-i)*(card?.picture==='tree'?6:2));
   oval(x,z,3,5,'#fffde469');line(x-2,z-2,x,z-3,'#ffffe9ac')
  }
 }
 function fingerTarget(card){
  if(!card)return [284,171];
  const y=card.pin==='high'?25:108;
  return card.picture==='tree'?[365,y+30]:[S.side==='L'?334:382,y+43]
 }
 function pointAt(g,x,y,v,two,child=false){
  const {c,r,oval,poly,line,path}=g;
  const skin='#ffc58c',tan='#cd7052',nail='#ffe3b5',shirt=child?'#2a7270':'#695083';
  c.save();
  c.translate(Math.round(x),Math.round(y+(1-v)*134));
  if(child)c.scale(.85,.85);
  // 手背朝向窗外，袖口在掌根，指腹在玻璃上投下第二道很短的影子。
  for(const [a,b] of [[-3,0],[9,two?3:25]]){
   oval(a-3,b+3,7,9,'#52344352');
   r(a-4,b+4,11,31,'#51333e4e')
  }
  poly(ink,-2,51,32,42,91,188,20,188);
  poly(tan,1,52,30,43,88,188,22,188);
  poly(skin,6,55,29,45,86,188,43,188);
  for(const [a,b] of [[-4,0],[8,two?Math.round(Math.sin(v*26)*4)+4:23],[19,25],[29,32]]){
   const k=a===29?5:6;
   oval(a,b+5,k,k,ink);r(a-k,b+5,k*2+1,39-b,ink);
   oval(a,b+5,k-1,k-1,tan);r(a-k+1,b+4,k*2-1,37-b,tan);
   oval(a+1,b+5,k-2,k-2,skin);r(a-k+3,b+4,k*2-3,35-b,skin);
   if(b<16){r(a-2,b+3,6,6,nail);line(a-3,b+14,a+2,b+14,tan)}
  }
  poly(ink,-10,24,-18,26,-19,34,-9,51,-1,60,28,60,36,44,35,37,-7,38);
  poly(tan,-10,25,-17,28,-17,34,-8,50,0,59,27,59,34,43,34,35,-8,34);
  poly(skin,-11,26,-15,28,-14,34,-4,48,7,56,27,56,33,43,33,34,-6,34,-5,42);
  line(-9,27,-5,41,'#ac5749');path('#b66345',1,31,3,39,7,40);
  line(1,60,36,50,ink,5);line(1,61,36,51,nail,3);
  poly(ink,0,66,40,53,92,195,20,195);poly(shirt,2,67,39,55,89,195,22,195);
  line(8,74,39,63,child?'#8dd2b2':'#c1a8e0',3);line(10,81,42,70,ink);
  line(14,91,29,177,'#392a4759',4);
  c.restore()
 }
 function foldedNews(g,u,film){
  const {c,r,p,line,poly,panel,label}=g;
  const x=18+Math.round((film?2:-5)*u),y=148-Math.round(43*u);
  const w=99+Math.round((film?67:17)*u),h=47+Math.round(49*u);
  // 半张纸先压在盒里，折线两旁露出磨白的纸纤维。红字和校对符号都在原题之外。
  panel(x+3,y+6,w,h,'#a46748','#9c5e3a',ink);panel(x,y,w,h,'#f6d799',cream,'#805343');
  r(x+2,y+2,w-4,h-4,'#eac184');
  if(u<.34){
   label('2011.08.16',x+w/2,y+14,13,ink);
   label('B4',x+22,y+33,16,carmine);
   for(let i=0;i<4;i++)r(x+43,y+26+5*i,w-51-i%2*6,2,'#a16b52');
   r(x+w-8,y+3,1,h-8,'#ba7b4b');r(x+w-7,y+3,2,h-8,'#ffe1a0');
   return
  }
  const center=x+w/2;
  g.windowBox(x+2,y+2,w-4,h-4,()=>{
   r(x+7,y+6,w-14,h-13,'#f4d9a1');
   label('2011.08.16',x+42,y+18,film?13:11,ink);
   label('B4',x+w-21,y+18,film?15:13,ink);
   r(x+9,y+28,w-18,1,carmine);
   const step=film?21:15,k=Math.round(center-3*step);
   for(const [i,word] of [...P.source.title].entries())label(word,k+i*step,y+46,film?20:15,ink);
   for(const fold of [k+Math.round(step*1.5),k+Math.round(step*4.5)]){
    r(fold,y+1,2,h-2,'#ad865d65');r(fold+2,y+1,2,h-2,'#fffadc91');
    for(let i=0;i<13;i++)p(fold+1+i%3,y+i*7,'#fffdde')
   }
   for(let i=0;i<3;i++)r(x+52,y+65+i*7,w-66-i%2*17,2,'#9a674c');
   if(u<.72)return;
   c.save();c.translate(k+10,y+59);c.rotate(-.12);
   const s=(a,b,m,n)=>line(a,b,m,n,'#b42c27',2);
   s(-6,3,0,-4);s(-1,-4,5,3);
   s(-15,11,-4,10);s(-9,5,-9,27);s(-9,27,-13,24);s(-14,21,-3,15);
   s(7,5,2,10);s(0,10,-1,28);s(0,10,14,9);s(14,9,12,26);s(12,26,0,26);s(1,18,12,17);
   c.restore()
  });
  poly('#c78954',x+w-17,y+h,x+w-1,y+h-15,x+w-2,y+h);
  poly('#fff3c2',x+w-17,y+h,x+w-2,y+h-14,x+w-17,y+h-14)
 }
 function morningFront(g,card,pos,film){
  const {r,c,oval,line,panel,poly}=g,child=Math.max(0,pos-1);
  const open=pos>1?Math.max(0,1-child*2.2):pos;
  // 磨掉漆的铰链、镜圈和弯脚；压住旧剪报的那根镜腿随纸抬起。
  oval(70,206,68,8,'#45203892');
  for(const [a,b,col] of [[0,0,ink],[2,3,'#7d3438'],[5,6,'#432039']]){
   panel(9+a,87+b,120-2*a,54-b,col,col,a===2?'#e4834c':ink);
   r(10+a,84+b,116-2*a,7,col)
  }
  for(const u of [24,92]){r(u,132,23,9,ink);r(u+1,133,21,6,'#bc8046');r(u+2,134,19,2,'#ffe19e')}
  panel(6,140,126,69,'#722c35','#f39758','#361b38');
  panel(11,143,116,60,'#562434','#351b31','#e87448');
  r(56,203,23,8,ink);r(58,204,20,5,'#e4a44f');r(60,205,16,1,cream);
  for(const x of [41,97]){
   for(const [k,col] of [[0,ink],[2,'#f8c97e'],[3,'#643235'],[5,'#739499']])oval(x,110,25-k,20-k,col);
   g.windowBox(x-15,98,30,25,()=>{
    poly('#badebb',x-19,97,x+4,93,x-10,119,x-19,117);
    line(x+11,94,x-4,121,'#fffaed',2)
   })
  }
  line(64,106,73,106,ink,4);line(65,106,73,106,peach);
  foldedNews(g,open,film);
  if(open<.32){
   const y=185-open*185;
   line(117,109,125,151,ink,4);line(124,151,73,y,ink,5);line(124,151,73,y,'#d39960',2);
   line(71,y,38,y+2,ink,5);line(71,y,38,y+2,'#ae5f3b',2)
  }
  if(!child)return;
  const [x,y]=fingerTarget(card);
  const walk=card?.picture==='bench',v=Math.min(1,child*1.9);
  pointAt(g,x-Math.round((1-child)*(walk?68:33)),y,v,walk,true);
  if(card?.picture==='tree'){
   c.save();c.globalAlpha=.4*child;leaf(g,x+Math.round(23*(1-child)),y+10,1);c.restore()
  }
 }
 // 近看公示窗只翻手边的纸。离开即放回原位，右边的小画和补条仍以回信夹页为准。
 // 片尾只取父亲带来的旧报。今晨玩家选的画还没钉上去。
 W.filmGlass=(ctx,open)=>{
  ctx.save();
  ctx.fillStyle=ink;ctx.fillRect(0,0,480,270);
  // 片尾让出下方字幕。存档册的字在画框外，可以看见完整的报头。
  ctx.translate(-1,W.current()===W.maps.finale?-63:-13);ctx.scale(1.3,1.3);
  paintGlass(ctx,true,null,open*open*(3-2*open),true);
  ctx.restore()
 };
 function closePaper(actions){
  const early=S.ending==='cs',card=early&&drawn()?S.tasks.edition:null;
  const issuedAt=early?Q.issueDay:'2024-08-16',last=early?2:1,dir=early?1:-1;
  const afterMail=!early&&S.tasks.dawn==='ch';
  const printed=afterMail&&S.tasks.edition?.branch==='ch'&&S.tasks.edition.printed;
  const later=afterMail?`<aside class="kgLater" hidden>
   <span><time datetime="2024-08-16T20:41">20:41</time> 收信后 · 阿芳面摊<br>
   ${printed?'价目表挪开了。等面的人也能念全这两行。':'窗框压着旧补条，最下面那个「更」字只露出半边。'}</span>
   ${printed?'<b>原帖要找<br>拍照的人</b>':''}</aside>`:'';
  const child=!card?'小孩挨个儿数订书钉。「爷爷，右下角这颗松了。」小手指在那儿摁了好一会儿。':
   (card.pin==='high'?'三块五挪来凳子。孩子踩上去，':'孩子蹲下来，')+(card.picture==='tree'?
    '隔着玻璃摸树梢。一片真叶子的影子，正好落在指头上。':
    `两根手指在长椅上走，走到${S.side==='L'?'左':'右'}端的红票跟前，停住了。`);
  const steps=early?[
   ['摊开旧报 →','勘误钉在正中。三块五他爸打开眼镜盒，镜腿底下压着一小块旧报。'],
   ['看小手印 →','折痕边，三块五手写了个<strong>「拍」</strong>。<br>「爸，给你换张新的？」「这张好，你写的字大。」'],
   ['再看一遍',child]
  ]:[
   ['← 推开玻璃','三块五抬起新报夹。「老贺，树影也拍进去啊。」隔着玻璃，勘误露出两道纸边。'],
   ['推回玻璃 →',`<strong>${Q.issueDay.replaceAll('-','.')}</strong>　拎菜篮的阿姨招招手。「你来看，去年就说是找拍照的啦。」`]
  ];
  let step=0,pos=0,frame=0,drag=null,slid=false;
  W.pop('报亭的公示窗',`<div class="kgWindowView">
   <button type="button" class="kgLook rvAccept" aria-describedby="kgWords kgPrint" aria-keyshortcuts="ArrowLeft ArrowRight Home End">
    <canvas width="432" height="218" aria-hidden="true"></canvas>
    <span class="kgBand"><time class="kgDate" datetime="${issuedAt}">${issuedAt.replaceAll('-','.')} <span>${early?'清晨':'傍晚'}</span></time><span class="kgGrip"></span></span>
   </button>
   <p class="kgWords" id="kgWords" role="status" aria-atomic="true"></p>
   <span id="kgPrint" hidden></span>${later}
  </div>`+actions,'kgWindow',{key,close(){drag=null;cancelAnimationFrame(frame)}});
  const look=W.panel.querySelector('.kgLook'),ctx=look.querySelector('canvas').getContext('2d');
  const note=W.panel.querySelector('.kgLater');
  ctx.imageSmoothingEnabled=false;
  function paint(v){
   pos=v;
   paintGlass(ctx,early,card,v)
  }
  function show(at,animate=true){
   cancelAnimationFrame(frame);
   step=Math.max(0,Math.min(last,at));
   const [grip,words]=steps[step];
   look.dataset.step=step;
   look.querySelector('.kgGrip').textContent=grip;
   look.setAttribute('aria-label',grip.replace(/[←→]/g,'').trim());
   W.panel.querySelector('.kgWords').innerHTML=words;
   const view=early?step===1?'剪报原题「'+P.source.title+'」，「找」后添了「拍」。':'清晨的报亭。':
    step?'今年的重印和去年晒黄的原件并排。':'傍晚，树影落在重印的勘误上。';
   W.panel.querySelector('#kgPrint').textContent=view+Q.publicEdition().join('。');
   if(note)note.hidden=!step;
   if(!animate||W.still()||pos===step){paint(step);return}
   const from=pos,start=performance.now(),duration=early&&step===2?760:400;
   function tick(now){
    const u=Math.max(0,Math.min(1,(now-start)/duration));
    paint(from+(step-from)*u*u*(3-2*u));
    if(u<1)frame=requestAnimationFrame(tick)
   }
   frame=requestAnimationFrame(tick)
  }
  function key(e){
   if(e.target!==look||drag)return;
   const next={ArrowLeft:step-dir,ArrowRight:step+dir,Home:0,End:last};
   if(owns(next,e.key)){e.preventDefault();show(next[e.key])}
  }
  // 整片玻璃都能拉。只捕获横拖，竖向仍由弹窗滚动。取消时连同树影一起退回。
  look.onpointerdown=e=>{
   if(!e.isPrimary||e.button||drag)return;
   slid=false;
   drag={id:e.pointerId,x:e.clientX,w:look.clientWidth};
   look.setPointerCapture(e.pointerId)
  };
  look.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return;
   const dx=e.clientX-drag.x;
   if(!slid&&Math.abs(dx)<6)return;
   slid=true;cancelAnimationFrame(frame);
   const advance=Math.max(-1,Math.min(1,dx*dir/(drag.w*.44)));
   paint(Math.max(0,Math.min(last,step+advance)))
  };
  look.onpointerup=e=>{
   if(drag?.id!==e.pointerId)return;
   drag=null;
   if(slid)show(Math.round(pos));
   else if(e.pointerType==='touch'){
    // 横拖后的首次轻触未必会合成 click。抬手即翻，随后同一触点的 click 不再翻第二遍。
    slid=true;show(step===last?0:step+1)
   }
  };
  look.onpointercancel=look.onlostpointercapture=e=>{
   if(drag?.id!==e.pointerId)return;
   drag=null;show(step,false)
  };
  look.onclick=e=>{
   if(!slid||!e.detail)show(step===last?0:step+1);
   slid=false
  };
  show(0,false)
 }
 function windowPaper(){
  const item=S.ending||S.story.caption||cut()?'correction':S.clues.fold?'topic':'copies';
  const actions=row(main('seek:vendor','先问三块五'),page(item,item==='correction'?'看公示原页':S.clues.fold?'看图说':'看剪报桌',false),road('press','进印刷间'));
  if(news())return closePaper(actions);
  const sayWhat=S.ending?'玻璃下换成了《江上天气》。要过江的人读完，把伞捆上车后座。翘起来的报角底下，还露着那份旧网摘。':
   S.story.caption==='edit'?'窗里只剩一行小字，「北栈停航当日，候船室外」。没附图。':S.story.caption==='wait'||cut()?'纪念图栏还空着。旁边的报纸往这格挪了半寸。':S.clues.fold?'报纸上印了一行「读者来信」。配图的说明却署着值班编辑的名字。':'玻璃里是今天的晚报。窗下还压着一张旧的，标题里有个「找」。';
  W.pop('报亭的公示窗',slip(sayWhat)+actions,'rvLow')
 }
 W.addPlace('kiosk',{title:'西门晚报亭',date:()=>issued()+(S.ending==='ch'?'　傍晚换报夹':S.ending?'　早班':'　回看早班'),area:7,phase:'morning',env:()=>({phase:S.ending==='ch'?'dusk':'morning'}),keys:['bkf','wed','ped'],overlay:pane,
  focus:r=>r.flags.visit?'':S.ending?'paper':W.has('newsCut')?'exit':!S.clues.fold?'vendor':'',
  spots:[
   board('ped','车圈儿的绿铃车','「三份报，能帮忙跑一趟吗？认准屋檐底下的招牌，停好车按铃。」','最后一份留给了窗沿上的小碗。车把上的礼物，雨里也没掉。','骑车送报'),
   board('bkf','西窗旧书摊','「书是书，皮是皮。你要找的那本，封面上未必写着它自己的名字。」','那张书皮回来了。有人在里面补了一行，下回书和书衣一起借。','挑本旧书'),
   board('wed','第八包糖','「席上只有七桌。还有一个人隔着网线呢，能替他分一包吗？」','旧报架上贴着喜帖。隔着网线的那一桌也有了名字。','帮忙分糖'),
   prop('paper','公示窗',windowPaper,{at:[252,78],bounds:[174,73,264,133]}),prop('vendor','问三块五',stand,{at:[319,113],bounds:[270,82,340,153]}),
   prop('typo','旧报架',oldRack),
   walkTo('press','去印刷间')
  ]});
 function drawer(){
  if(W.has('newsCut')&&!f().shelfB4){
   say('原刊柜　/　断了一角','最下面一册的右上角少了一块。剪口和你手里这片纸像一对锯齿。',main('fileNews','把报角贴上去'),page('source','直接查原刊',false));return
  }
  say('B4　/　读者来信',f().shelfB4?'B4-0816-07。纸上的压痕一直通到图说下面。':'付印号写在图注的右下角。转出去的时候，有人把它裁掉了。',
    page('source','查看 2011 年原刊'),page('reprint','追查港口快讯',false))
 }
 W.handlers.fileNews=()=>{
  if(!W.has('newsCut'))return;
  f().carry='';W.remember('shelfB4');W.hud();Q.audio?.snip?.();drawer()
 };
 function compose(){
  say('七格校样',S.clues.proof?'机台上压了一张新样。墨色最浓的地方，是重新添回去的那一格。':oldTitle()?'「七格是印出来的。你把尺松开，照最早的信再排一行。」':'一行七个字。铅字盘上有一排浅浅的印子，比纸上的字多一个。',
    page('proof',S.clues.proof?'看核过的铅印':oldTitle()?'松开版框，排字':'取出七格校样'),!oldTitle()?road('booth','去放映室找原件'):road('editor','去编辑室'))
 }
 // 试印后带走的是铅印。向晚可能先寄来借字的信，也可能当面向玩家借字。
 const borrowed=()=>W.has('leadType')&&(!!f().lentType||received('checked'));
 function typeTray(){
  if(!W.has('leadType'))return '师傅把铅字反过来摆。油墨沾上了手指，按到纸上，字才是正的。';
  if(!borrowed())return '「拍」还在机台上。字脚那道细线，连你带走的印样上都有。';
  if(S.ending)return '向晚把压版样的那枚铅字还回来了。师傅把她那张借条留在格子边。';
  return '「向晚拿那枚铅字压版样去了。」师傅把取字条翻过来。背面是她的名字。'
 }
 W.addPlace('press',{title:'晚报印刷间',date:'2023 / 08 / 17　回看黄昏交班',area:7,phase:'dusk',sub:'剪报、原刊和七格校样',env:()=>({level:S.clues.proof?3:1,borrowed:borrowed()}),sound:'door',
  focus:()=>S.clues.proof?'exit':S.story.caption||oldTitle()?'set':W.has('newsCut')&&!f().shelfB4?'source':'copies',
  spots:()=>[
   prop('type','铅字盘',()=>say('磨亮的字脚',typeTray(),main('seek:set','去压一张样'),b('work:nws','试一张报花'))),
   prop('set','七格校样',compose),
   prop('copies','摊开的剪报',()=>say('压在玻璃下的快讯',S.clues.fold?'桌上只剩两叠。左边一厚叠都有稿源，右边那张很薄，沾了一点面汤。':'右边有个稿源号。用手按一按，能透到下面那张纸上。',page('copies','比一比摘抄'),page('reprint','看快讯稿源',false),road('kiosk','去报亭找三块五'))),
   prop('source','原刊柜',drawer),
   prop('master','排字的老师傅',()=>say('老师傅',S.clues.proof?'「我那天就站在这儿。那张稿子要是换到明天登，边上就能腾出一个字。」':'「一格挤不下，谁都觉得少一个字没事。你看过最早的信吗？」',page('sub','看版务订阅信'),main('seek:set','回到字盘'))),
   walkTo('editor',S.ending?'穿过走廊找向晚':'去夜班编辑室找向晚')
  ]});
 const finished=()=>!!correctionReady()&&canSend();
 function nextDesk(){
  const c=S.clues;
  if(S.ending)return 'correction';
  if(!c.path)return 'ledger';
  if(W.numberTorn())return 'topic';
  if(!c.fold)return 'copies';
  if(!c.cite||!S.story.caption)return 'topic';
  if(!c.proof)return 'proof';
  if(!c.consent)return 'relay';
  if(!positionOK())return 'l62';
  if(!c.catalog)return 'register';
  if(!c.terms)return 'terms';
  if(!c.cut||!c.sync)return 'deck';
  return finished()?'release':'topic'
 }
 const closeLines={
  cs:['更正印好了。三块五留着一张旧剪报，去报亭看看他怎么改。','回校对席看回执'],
  xs:['专题已经撤了。我把江上天气排了进去，明早要过江的人用得上。','回校对席看回执'],
  ch:['去年那版已经更正。今天有人把回条带到新报亭，我夹进报册了。','回校对席翻新回条'],
  xh:['这版我撤了。那张旧图，别再从咱们这儿给人指路了。','回校对席看撤稿回执']
 };
 function nightdesk(){
  const c=S.clues,id=nextDesk();
  const tips={
   correction:closeLines[S.ending],
   ledger:['先别把这张新图送到印厂。当年图栏里放的什么？','查图栏'],
   copies:[c.consent?'她的信，我不抄。咱们当年凭什么在报上印「疑似失踪」？':'稿子堆得这么高。是不是十个人都见过她？','接过剪报'],
   topic:[W.numberTorn()?'网摘剪下来那会儿，报亭还没发补条。去翻翻订书钉压住的半张纸，找找最初那句话。':cut()?'这页先压住了。照片下面那行字，哪几个能留下？':c.consent?'她说给你听的，咱们放一边。那年的图注，拿旧报再核一次。':'你看这句话，我能负责到哪一个字？',W.numberTorn()?'拿起清样':'校对图说'],
   proof:['我拿回了一张七格的印样。你能替我找找，我把哪一格挤掉了？','看七格校样'],
   relay:[received('request')?'版务来过电话。信箱里那张回执，给你留着。':positionOK()?'窗子对上了。这次，信能递到原楼主那儿吗？':'题目能改了。隔着那扇窗拍的人，找到了吗？','翻代转单'],
   l62:['影像袋里有扇窗。去看看它在不在你认的那个位置。','看取片小样'],
   register:['她的信你收好。我能帮你找带子。','翻移交清册'],
   deck:[c.sync?'两声钟对准了。放映那段停下的地方，窗边的带子还在走吗？':'那晚的钟，两卷里都有。','回双盘机'],
   terms:['捐赠者让谁听？再看一眼小半卷签的字。','看转交条款'],
   release:['版面交给你。明早来买报纸的人，应该读到什么？','坐下排版']
  };
  const [line,label]=tips[id];
  say('向晚　/　'+(S.ending?'交班后':'夜班'),'「'+line+'」',page(id,label),
   S.ending?news()?road('kiosk','去看报亭玻璃窗'):page('reprint','翻旧网摘',false):
   W.has('leadType')?b('lendType',f().lentType?'看看那枚铅字':borrowed()?'收下她的借条':'把铅字借给她'):road('press','翻看'+W.streetHourName('press')+'的印刷间'))
 }
 W.handlers.lendType=()=>{
  if(!W.has('leadType')||S.ending||W.current()!==W.maps.editor||!W.panel.querySelector('[data-w=lendType]'))return;
  if(f().lentType){W.dismiss();W.note('大样的右下角被压出了一方浅印。');return}
  const already=borrowed();
  W.remember('lentType');W.dismiss();W.hud();Q.audio?.snip?.();
  W.note(already?'向晚把借条塞进了你的挎包。大样右下角，一道墨印还湿着。':'她把「拍」字压在大样上，给你写了一张借条。')
 };
 function layout(){
  const c=S.clues,s=S.story,id=nextDesk();
  const line=S.ending?news()?'只有短短两行。勘误下面还留着原刊版号。':'原专题样张已收进抽屉。桌上摊着《江上天气》。':
   finished()?'左边是读者明天会看到的。信封单放在右边。':
   !correctionReady()&&c.cut?'信封已经封好。向晚把旧刊放在了上面，那行图注还要核。':
   !correctionReady()&&c.consent?'她的回信夹在信封里。向晚翻开旧刊，校的是报上的字。':
   s.heldDraft&&!s.caption?'空版上压了一支红笔。稿子暂缓，等你核实再排。':
   c.proof?borrowed()?'借来的铅字压在角上，纸都压出一个浅坑。':'向晚用红笔在两格中间补了一个「拍」。':'向晚拿纸镇压住一张空样。原刊的图注还夹在后面。';
  const act={correction:'看交班回执',release:'取过版样',ledger:'查图栏',copies:'核剪报',topic:'校图说',proof:'核原题',relay:'看代转单',register:'查交接号',l62:'核小样',deck:'看双盘机',terms:'查委托书'}[id];
  say(S.ending?'读者版存样':'桌上那张版样',line,page(id,act),b('seek:desk','问向晚'))
 }
 function mail(){
  const c=S.clues;
  const line={cs:'只余一张站方的转交回执。上面写着「已交本人」。',xs:S.tasks.edition?.tucked?'小汪的回执写在册里，书口露出一只纸船。':'转交件由本人签收。抽屉里只留底联。',ch:'自取联换过一次，取件号没换。原件仍在资料室。',xh:'信封留在柜中。有人来问过，没能翻到登记簿。'}[S.ending]||
   (c.cut?'牛皮纸贴着封条，上面没有收件人的真名。':c.consent?'信封下压着她寄来的话。袋子里还没有带子。':'台灯照着一张薄薄的代转单。');
  say('牛皮纸信封',line,S.ending?page('correction','看交班回执'):c.consent?c.terms?page(c.cut?'release':'register',c.cut?'查发稿底联':'翻馆藏清册'):page('terms','核对交付范围'):page('relay','看代转单'),b('work:dyr','翻一本交换日记'))
 }
 function phone(){
  const e=S.ending;
  const message={cs:'「楼主自己结的帖。我给这栋楼上了锁。」',xs:'「信我转交了。楼里留什么话，得让她自己写。」',ch:'「又续上了。旧楼还是照老规矩，只记下这次续挂。」',xh:'「外面问地址的人不少，老贺只给看了那张公告。」'}[e]||
   (S.clues.consent?'「信送到了。她的回话留在你信箱，别往楼里转。」':received('request')?'「代转单已收。你看看信箱。」':'「别在楼里贴联系方式。把想问的话捎给我。」');
  say('重楼　/　站务值班',message,e?page(e==='xh'?'migrate':'seek',e==='xh'?'看公告':'翻原楼'):page('relay','查代转单'),b('work:pgr','看看旧寻呼机'))
 }
 function windowView(){
  const msg={cs:'天亮后，报亭玻璃窗会贴上那两行勘误。',xs:'楼下已经收摊了。明天窗里只登江上天气。',ch:'报亭收摊了。两层玻璃中间还压着去年的勘误。',xh:'窗里撤掉了那张预告。今早的茶馆却多了一张截图。'}[S.ending]||'楼下最后一摊也收了。透过玻璃，只看得见自己的脸。';
  say('西门外',msg,road('kiosk',S.ending==='ch'?'回看傍晚换报夹':S.ending?'去看早班报亭':'回看今早的报亭',true),main('room','回阁楼'))
 }
 function editionOverlay(c,e){
  const {r,label,oval,grad}=W.ink(c,22);
  if(e.ending==='xh'||e.ending==='ch'){
   r(250,52,27,18,'#ffe9b9');
   label(e.ending==='xh'?'18':'16',263,61,15,'#5b3244')
  }
  if(e.ending==='xh'){
   const sun=grad(36,63,'#8cd9f8af','#ffcb9b70','#98d6e24c');
   for(const [x,w] of [[23,48],[74,52],[130,30],[245,3],[281,17]])r(x,39,w,55,sun);
   r(0,0,480,270,'#ffdeb322')
  }
  if(!e.ending?.startsWith('x'))return;
  r(195,117,49,22,'#fff3c9');r(196,118,46,1,'#b23835');
  r(198,120,15,16,'#766a98');oval(205,126,4,4,'#ffcd87');r(198,132,15,4,'#5e8c9c');
  label('天气',228,128,10,'#5e3840')
 }
 W.addPlace('editor',{title:'值班编辑室',area:7,phase:'night',sub:'向晚的校样与读者版',env:()=>({level:S.clues.proof?3:1,borrowed:borrowed(),phase:S.ending==='xh'?'morning':'night'}),date:()=>S.ending==='ch'?'2024 / 08 / 16　晚班':S.ending==='xh'?'2023 / 08 / 18　早班交接':S.ending?'2023 / 08 / 17　夜班交班':'2023 / 08 / 17　夜班',sound:'door',overlay:editionOverlay,
  focus:()=>!S.ending&&finished()?'layout':'desk',
  spots:[
   prop('layout','桌上大样',layout,{at:[208,108],bounds:[184,109,251,164]}),
   prop('mail','牛皮纸信封',mail,{at:[284,101],bounds:[265,87,317,158]}),
   prop('desk','向晚',nightdesk,{at:[150,74],bounds:[107,74,176,156]}),
   prop('phone','版务电话',phone,{bounds:[335,108,383,158]}),
   prop('window','报亭那盏灯',windowView,{bounds:[36,55,94,99]}),
   walkTo('kiosk','去报亭')
  ]});
})();
