// 江堤冰室。落地窗对着江，靠柜台那块胶垫少两瓣，两个座位随时能坐。
(()=>{
 'use strict';
 const W=window.QCWorld,M=Q.smm;
 const {prop,main,button:b,slip,row}=W;
 const ink='#17213e',wood='#8e4443',edge='#e9804e',oak='#ba5a44',cream='#fff3ca',honey='#ffbd65',
  lemon='#ffe28c',red='#ef6749',lake='#126075',sea='#2d898e',mint='#92dfc4',blue='#417eb8',sky='#aeeffa';
 const layout={
  spawn:[265,233],walk:[15,169,465,254],
  blocks:[[14,169,101,199],[120,169,290,201],[321,169,402,195]],
  spots:{smm:[205,147],smmKeeper:[55,106],smmSnow:[361,123],smmPane:[265,67],smmShade:[131,61],exit:[441,108]},
  approach:{smm:[203,216],smmKeeper:[55,214],smmSnow:[357,212],smmPane:[270,213],smmShade:[133,214],exit:[437,188]},
  zones:{smm:[120,94,290,179],smmKeeper:[12,72,91,159],smmSnow:[326,79,396,168],
   smmPane:[214,34,314,84],smmShade:[108,37,161,89],exit:[411,46,471,168]}
 };
 function wall(g,phase){
  const {r,panel,oval,poly,pick,label,grad,rand,line}=g;
  r(0,0,480,270,grad(0,184,ink,lake,sea,wood));
  for(let y=0;y<169;y+=15)for(let x=0;x<480;x+=16){
   r(x,y,15,14,pick(['#327e82','#3b9090','#569e91']));r(x+1,y,13,1,'#b6d99976')
  }
  r(0,167,480,105,grad(167,103,'#55344a','#995048','#c0704c'));
  for(let y=169;y<270;y+=15){
   r(0,y,480,2,'#452d45');r(0,y+2,480,1,'#ffb16b');
   for(let x=rand(68);x<480;x+=87){r(x,y,2,15,'#4c3044');r(x+8,y+7,16+rand(48),1,'#f9b66560')}
  }
  // 窗框把玻璃上的光投在空地上，给绕过桌子的人留出通道。
  const light=phase==='night'?'#5bc8bd29':phase==='morning'?'#fff9da3b':'#ffda7e30',slope=phase==='morning'?-51:55;
  for(const [x,dx] of [[106,81],[202,113],[416,45]]){
   poly(light,x,170,x+dx,170,x+dx+slope,270,x+slope,270);
   for(const y of [218,253])line(x+(y-170)*slope/100,y,x+dx+(y-170)*slope/100,y,'#ffe3ac29',2)
  }
  for(let i=0;i<142;i++)r(rand(473),172+rand(95),2+rand(4),1,i%2?'#5a2a423c':'#ffd1884d');
  oval(52,194,61,8,'#2513328c');oval(362,190,53,11,'#2513328c');
  panel(405,168,68,15,wood,edge,ink);
  for(let i=0;i<14;i++)r(409+i*4,171,2,10,i%2?lake:mint);
  panel(90,183,19,11,oak,lemon,ink);r(94,176,11,12,cream);
  for(let i=0;i<4;i++)line(97+i,181,90+i*5,163,lemon,2);
  panel(94,19,239,117,wood,honey,ink);panel(402,34,78,144,oak,honey,ink);
  r(102,28,222,98,grad(28,98,'#774576','#fb7e6a',lemon,'#fda655'));
  r(415,51,46,96,grad(51,96,'#cf655c',honey,cream,lake));
  oval(253,78,19,19,lemon);oval(253,78,16,16,cream);
  W.hourSky?.(g.c,'coolbox',phase);
  poly('#65435b',102,81,122,74,150,79,179,70,205,84,244,90,301,74,323,82,323,94,102,94);
  for(let i=0;i<14;i++){
   const x=102+i*16,y=79+rand(14);
   r(x,y,14,97-y,pick(['#764159','#4c3955','#99545c']));r(x-1,y-1,16,2,ink);r(x+2,y+3,4,2,honey);
   r(x+8,y+3,3,2,i%3?sky:ink);
   if(i%4===0){r(x+3,y-5,2,5,ink);r(x+2,y-6,4,1,honey)}
  }
  r(102,94,222,33,grad(94,33,'#ad5d66','#497199','#185865'));
  for(let i=0;i<90;i++)r(104+rand(206),95+rand(29),2+rand(12),1,pick([cream,honey,mint,lake]));
  for(let i=0;i<14;i++)r(244+rand(19),95+2*i,4+rand(11),1,phase==='night'?sky:lemon);
  for(const x of [148,285]){
   line(x,43,x+44,89,'#fff7ce32',2);line(x+6,45,x+50,91,'#fff7ce22')
  }
  for(const x of [99,192,319])panel(x,26,6,104,wood,honey,ink);
  panel(91,125,245,9,oak,honey,ink);
  for(let i=0;i<6;i++)r(98+i*40,130,27,1,'#ffc58176');
  for(let i=0;i<2;i++){
   const x=302+i*8;
   panel(x,112-i*5,7,14+i*5,i?lake:blue,sky,ink);
   panel(x+1,107-i*5,5,7,i?mint:sky,cream,lake);
   r(x+2,117,3,4,cream)
  }
  // 玻璃上本来留着一只空夹，收到第三张片子才真夹上去。
  line(207,35,257,42,ink);line(257,42,314,34,ink);
  panel(255,36,7,12,honey,cream,wood);r(256,40,5,2,oak);
  for(let i=0;i<10;i++){
   const x=94+i*24,s=i%2?red:cream;
   poly(s,x+4,6,x+18,6,x+24,28,x,28);oval(x+12,28,12,6,s)
  }
  r(0,0,480,7,ink);r(0,6,480,3,oak);
  panel(8,14,76,37,lake,mint,ink);label('冰　室',45,32,18,cream);
  for(const x of [12,77])for(const y of [18,44])oval(x,y,1,1,cream);
  r(5,67,28,3,ink);r(6,66,25,1,honey);
  for(let i=0;i<3;i++){
   const x=8+i*8;
   panel(x,55+(i%2)*3,7,12-(i%2)*3,[red,sky,lemon][i],cream,ink)
  }
  panel(327,154,73,41,lake,sky,ink);
  panel(332,162,63,27,sea,mint,ink);
  for(let i=0;i<5;i++)r(337,166+i*4,33,2,ink);
  panel(376,166,14,18,cream,honey,wood);r(380,169,6,11,blue);r(378,172,10,5,red);
  for(let i=0;i<4;i++){r(413+i*13,48,10,96,'#8fdbd64a');r(414+i*13,51,1,88,'#ffefafba')}
  panel(406,146,66,27,wood,lemon,ink);panel(413,153,52,15,oak,honey,ink);
  line(425,94,438,79,wood);line(453,94,438,79,wood);oval(438,79,3,3,ink);
  panel(423,92,32,24,cream,'#fff',wood);label('堤',439,104,16,ink);
  panel(460,94,7,31,ink,honey,wood);r(461,96,4,21,honey);r(462,97,2,14,cream)
 }
 // 花纸扣在旧帖里捡的两瓣胶垫，正好补上小熊的耳朵。
 function bear(g){
  const {r,oval}=g;
  oval(291,124,10,2,ink);
  oval(291,119,6,6,ink);oval(291,119,5,5,honey);oval(291,120,3,4,cream);
  for(const x of [285,297]){
   oval(x,122,3,3,ink);oval(x,122,2,2,edge);
   oval(x,106,4,4,ink);oval(x,106,3,3,red);r(x-1,104,2,2,cream)
  }
  oval(291,111,8,7,ink);oval(291,111,7,6,honey);oval(291,113,4,3,cream);
  r(287,109,2,2,ink);r(294,109,2,2,ink);r(290,112,3,2,wood);
  r(288,117,6,2,lake);r(290,117,2,3,sea)
 }
 function windowDrops(g,t){
  const {r,line}=g;
  for(let i=0;i<24;i++){
   const x=107+i*9,y=36+Math.floor((43*i+t*(14+i%6*2))%79);
   if(x>184&&x<202)continue;
   line(x,y,x-2,y+6,'#d8f9ff81');r(x-3,y+6,3,2,'#245a8896');r(x-3,y+5,2,2,'#f6fbdece')
  }
 }
 function keeper(g,t){
  const {r,oval,poly,panel,line,label}=g;
  const x=55,y=98+Math.round(Math.sin(t*2));
  panel(35,y+14,40,42,sea,mint,ink);
  r(42,y+17,26,38,cream);r(46,y+26,18,14,blue);
  oval(x,y,16,18,ink);oval(x,y+2,14,14,'#f59b66');oval(x+2,y+1,11,13,'#ffca89');
  oval(x-1,y-11,18,10,ink);oval(x-1,y-12,16,8,blue);
  r(42,y-9,36,5,ink);r(43,y-9,33,3,sky);r(71,y-7,2,2,ink);
  for(const dx of [-5,7])r(x+dx,y,3,t%4<.15?1:4,ink);
  r(x+1,y+8,4,1,wood);
  const dy=Math.round(Math.sin(t*4)*3);
  line(37,121,23,127,ink,9);line(38,121,24,127,sea,7);
  line(23,127,31,143+dy,ink,7);line(24,128,32,143+dy,cream,5);
  oval(35,144+dy,6,5,honey);line(34,143+dy,24,118+dy,ink,3);oval(24,116+dy,6,8,sky);
  panel(3,143,96,52,lake,mint,ink);panel(1,141,101,9,wood,honey,ink);
  panel(12,157,77,29,cream,lemon,wood);label('橘 瓣 冰',50,171,14,wood)
 }
 function ice(g,n){
  const {r,oval,panel,label,line}=g;
  panel(339,81,54,22,red,honey,ink);label('刨冰',366,92,13,cream);
  panel(342,104,45,53,lake,mint,ink);r(349,118,31,31,ink);
  panel(351,109,28,11,mint,cream,lake);r(361,118,8,6,sky);
  const a=n*Math.PI/2;
  line(382,111,389+7*Math.sin(a),109-9*Math.cos(a),ink,4);
  oval(391+7*Math.sin(a),111-9*Math.cos(a),5,4,red);
  oval(364,146,17,6,blue);oval(364,142,17,5,mint);
  if(n)oval(364,141,12,3+4*n,cream);
  if(n===3)oval(366,129,7,4,honey)
 }
 function table(g,d){
  const {r,oval,panel,label,line}=g;
  oval(206,192,89,12,'#291b3582');
  for(const x of [127,267]){
   panel(x,154,12,44,wood,edge,ink);r(x+2,184,8,4,oak);r(x+2,192,8,3,honey)
  }
  panel(118,139,174,36,wood,honey,ink);r(121,140,168,24,'#e59657');
  r(121,163,168,2,honey);r(124,170,161,1,oak);
  for(let j=0;j<8;j++)r(122+19*j,143+j%3*7,7+j,1,'#b3514349');
  for(let j=0;j<2;j++)oval(126+j*158,169,1,1,honey);
  for(const [x,col] of [[149,mint],[260,'#ff9870']]){
   oval(x,151,19,7,ink);oval(x,150,18,6,col);oval(x,150,13,4,'#9845455e');
   for(let i=1;i<12;i++){
    if(i===3&&x===260)continue;
    const a=i*Math.PI/6;
    oval(x+15*Math.sin(a),150-5*Math.cos(a),2,1,cream)
   }
   if(d.done){
    oval(x,145,14,8,ink);oval(x,144,13,7,lake);r(x-6,147,11,2,sky);
    oval(x,142,16,6,mint);oval(x,140,15,6,cream);oval(x,137,12,7,cream);
    for(const dx of [-6,1,7])oval(x+dx,134+dx%3,4,3,x===149?honey:red);
    const dir=x===149?1:-1;
    line(x+16*dir,158,x+36*dir,158,ink,2);
    oval(x+32*dir,158,5,3,ink);oval(x+32*dir,157,4,2,sky);line(x+16*dir,157,x+32*dir,157,cream)
   }
  }
  for(let i=0;i<3;i++)panel(179+i*5,137-i*3,47,28,cream,'#fff',ink);
  r(193,132,38,13,sea);r(194,142,36,4,honey);
  label('明信片',209,153,10,wood)
 }
 let background,last,print,printID;
 function showCard(g,d){
  const id=d.kept+'/'+(d.printBits||0);
  if(!print||id!==printID){
   print=W.paperCanvas();M.draw(print,M.keepsake(d));printID=id
  }
  g.r(226,46,71,40,'#15132d8f');
  g.c.drawImage(print,224,44,70,39);
  g.panel(255,39,7,11,honey,cream,ink);g.r(256,42,5,2,oak)
 }
 function chime(g,t,turn){
  const {r,line,oval,panel,label}=g,x=124+Math.round(Math.sin(t*2.1)*4);
  line(119,26,124,48,ink);
  oval(124,53,11,11,lake);oval(124,52,9,9,sky);oval(124,53,6,6,sea);
  oval(125,55,4,4,red);oval(122,50,3,2,cream);r(116,59,17,3,ink);r(117,59,15,1,mint);
  line(125,63,x,69,cream);panel(x-7,68,14,20,turn?red:cream,honey,ink);
  label(turn?'嗯':'嘛',x,77,10,turn?cream:wood)
 }
 function paint(c,e){
  if(e.layer==='front')return;
  if(!background||last!==e.phase){
   background=W.paperCanvas();last=e.phase;wall(W.ink(background.getContext('2d'),113),last)
  }
  c.drawImage(background,0,0);
  const g=W.ink(c),{r,poly,oval}=g,t=e.still?1:e.t,d=!S.guest&&e.tasks?.smm||M.blank();
  // 江面只看得见几根亮线从桥墩底下漂过，窗框挡住后半截。
  for(let i=0;i<12;i++){
   const x=105+(i*43+t*(3+i%4))%197,y=97+(i*7)%26;
   if(x<178||x>199)r(x,y,5+i%6,1,'#fff5bbad')
  }
  for(const [x,y] of [[69,61],[360,50]]){
   r(x,4,2,y-12,ink);oval(x,y,7,8,cream);
   poly(ink,x-16,y,x-8,y-13,x+8,y-13,x+16,y);
   poly(red,x-14,y-2,x-7,y-12,x+7,y-12,x+14,y-2);r(x-16,y,32,2,lemon)
  }
  if(d.done&&e.flags.smmRain)windowDrops(g,t);
  chime(g,t,e.flags.smmBell);
  bear(g);
  if(d.done){
   showCard(g,d);
   M.visitor(g,150,141,false,t);
   M.visitor(g,261,141,true,t)
  }
  keeper(g,t);ice(g,iceLevel(e.flags));table(g,d)
 }
 const hereNow=()=>!S.guest&&!Q.practicing()&&W.live()&&S.river.scene==='coolbox';
 const validButton=(el,key)=>hereNow()&&el?.isConnected&&el.offsetWidth&&
   el.dataset.w===key&&el.closest('#rvPanel:not([hidden])');
 function work(){
  const d=M.read();
  const tip=d.done?'窗上夹着你留的那张。旧片和玻璃都还在。':d.sheet===3?'两只碗找着座了。你想吃什么冰？':
   d.sheet===2?'杯印的缺口，还能在老桌上找到。':d.rub||d.back?'两张明信片还摊着，按刚才的样子给你留的。':'十七号晚上收桌子。他俩都说，老位子还在，就回来吃冰。';
  W.pop('明信片拼桌',slip(tip)+row(main('game:smm',d.done?'看留座片':d.sheet===3?'留一张片':d.rub||d.back?'接着拼':'翻明信片'),
   d.done?b('smmVisit','挤一挤'):b('look:smm','读冰室的信'),d.rub===7?b('reply:smm','看回信'):''))
 }
 function inset(title,c,copy,keys,controller=null){
  W.pop(title,'<div class="smm-inset"></div><div class="smm-talk">'+copy+keys+'</div>','smm-booth',controller);
  document.querySelector('#rvPanel .smm-inset').append(c)
 }
 // 轮轴和冰碗在同一平面。每摇一个齿是一个停靠点，停下能回到街上看机器。
 function shave(c,n,a){
  const g=W.ink(c.getContext('2d'),28);
  const {r,line,poly,oval,panel,grad,pick,rand,label}=g;
  r(0,0,320,157,grad(0,157,ink,lake,sea));
  for(let i=8;i<320;i+=16)for(let y=0;y<136;y+=16)r(i,y,15,15,pick(['#93ffde19','#67ccf64a','#5ab9e434']));
  panel(0,133,320,24,wood,honey,ink);r(0,142,320,4,oak);
  panel(24,15,145,124,lake,sky,ink);
  panel(39,24,114,106,ink,mint,sea);
  panel(50,30,94,45,sky,cream,blue);
  for(let i=60;i<120;i+=23)line(i,32,i-9,54,cream,2);
  for(const x of [16,157])panel(x,7,22,134,sea,mint,ink);
  panel(10,5,177,23,red,honey,ink);label('江 堤 牌',96,16,15,cream);
  panel(43,30,109,5+n*8,oak,honey,ink);
  panel(41,61,111,12,lake,mint,ink);panel(75,69,47,8,sea,mint,ink);
  if(n===1||n===2){
   for(let i=0;i<25;i++)r(80+rand(34),78+rand(19),rand(5)+1,rand(4)+1,pick([cream,mint,sky]))
  }
  for(let j=0;j<4;j++)oval(97,134-j,48-j*4,7,ink);
  poly(ink,39,107,155,107,148,125,114,134,80,134,46,124);
  poly(blue,43,109,151,109,144,123,114,131,80,131,48,122);
  r(69,124,49,3,sky);oval(97,109,57,13,ink);oval(97,108,55,12,mint);oval(97,108,51,10,lake);
  if(n){
   oval(97,110,44,9,sky);
   if(n>1){oval(97,103,51,12,cream);oval(97,96,40,16,cream)}
   else oval(97,111,34,6,cream);
   for(let i=0;i<46;i++)r(68+rand(53),n>1?86+rand(23):108+rand(7),2+rand(4),2,pick([sky,'#eceabb','#fff']));
   if(n===3){
    oval(97,92,25,12,red);oval(97,90,24,11,honey);oval(97,89,22,9,lemon);
    for(let j=0;j<7;j++)line(78+j*6,85,83+j*5,98,edge,2);
    line(80,88,86,85,cream,2);r(99,86,8,2,cream)
   }
  }
  panel(168,62,77,21,lake,sky,ink);
  const cx=240,cy=73;
  for(const [rad,col] of [[63,ink],[60,edge],[58,red],[52,ink],[48,lake]])oval(cx,cy,rad,rad,col);
  for(let k=0;k<6;k++){
   const v=a+k*Math.PI/3,x=cx+Math.cos(v)*50,y=cy+Math.sin(v)*50;
   line(cx-4,cy-4,x-4,y-4,ink,9);line(cx-2,cy-2,x-2,y-2,edge,5);line(cx-2,cy-2,x-2,y-2,honey);
   oval(x,y,4,4,ink);oval(x,y,2,2,mint)
  }
  oval(cx,cy,17,17,ink);oval(cx,cy,14,14,oak);oval(cx,cy,10,10,lemon);
  const x=cx+Math.cos(a)*53,y=cy+Math.sin(a)*53;
  line(cx-3,cy-3,x-3,y-3,ink,8);line(cx-2,cy-2,x-2,y-2,sky,5);
  oval(x,y,12,12,ink);oval(x,y,9,9,honey);oval(x-3,y-4,4,3,cream)
 }
 const levels=['冰砖放妥了。转右边的把手。','碗底铺上薄薄一层。','再摇一下。留点地方摆橘瓣。','你那一碗，正好能端走了。'];
 const iceLevel=flags=>[1,2,3].includes(flags.smmIce)?flags.smmIce:0;
 const level=()=>iceLevel(W.flags());
 function machine(){
  const c=W.paperCanvas(320,157),n=level(),angle=(n-1)*Math.PI/2;
  const act=n===3?'端走一碗':'摇一格';
  c.className='smm-shaver';c.setAttribute('role','button');c.tabIndex=0;
  c.setAttribute('aria-label','手摇刨冰机。'+levels[n]+act);
  const take=()=>{
   if(c.isConnected&&n===level())document.querySelector('#rvPanel [data-w=smmSnow]')?.click()
  };
  const key=e=>{
   if(e.target===c&&!start&&!e.repeat&&(e.key==='Enter'||e.key===' ')){
    e.preventDefault();take()
   }
  };
  let start=null;
  inset('手摇刨冰机',c,slip(levels[n]),row(main('smmSnow',act),b('page:bthIce','打冰人的小屋')),{key});
  shave(c,n,angle);
  Q.dragSurface(c);
  const aim=e=>{
   const box=c.getBoundingClientRect();
   return Math.atan2(157*(e.clientY-box.top)/box.height-73,320*(e.clientX-box.left)/box.width-240)
  };
  c.onpointerdown=e=>{
   if(e.button||!e.isPrimary||!hereNow()||start)return;
   start={a:aim(e),id:e.pointerId};c.setPointerCapture(e.pointerId)
  };
  c.onpointermove=e=>{
   if(e.pointerId===start?.id&&n!==3)shave(c,n,angle+aim(e)-start.a)
  };
  c.onpointercancel=c.onlostpointercapture=e=>{
   if(e.pointerId===start?.id){start=null;shave(c,n,angle)}
  };
  c.onpointerup=e=>{
   if(e.pointerId===start?.id){start=null;take()}
  }
 }
 W.handlers.smmSnow=el=>{
  if(!validButton(el,'smmSnow'))return;
  const n=level();
  W.remember('smmIce',(n+1)%4);
  if(n===3)atWindow(0);else machine()
 };
 // 现刨的一碗端到窗台。吃的是自己的橘瓣冰，不占两位老朋友的位子。
 function atWindow(bite){
  const c=W.paperCanvas(320,157),g=W.ink(c.getContext('2d'),102);
  const {r,line,poly,oval,panel,grad,rand,pick}=g;
  r(0,0,320,89,grad(0,89,'#535b9a','#ef9670',lemon));
  oval(68,33,18,18,cream);
  for(let x=0;x<320;x+=12){
   const h=rand(13)+4;r(x,53-h,12,h,'#665370');
   if(h>10)r(x+5,55-h,3,3,honey)
  }
  r(0,52,320,49,grad(52,49,'#ef9670',blue,lake));
  for(let k=0;k<107;k++){
   const x=rand(318);r(x,54+rand(40),3+rand(11),1,Math.abs(x-68)<17?lemon:pick([sky,'#86698c','#eb9c69']))
  }
  const x=222+15*bite;
  poly(ink,x-30,60,x+27,60,x+22,67,x-21,67);
  r(x-21,51,40,9,cream);r(x-18,49,27,3,ink);
  for(let k=0;k<5;k++)r(x-17+7*k,54,5,4,lake);
  r(x-24,62,45,2,red);line(x-27,68,x-53,71,sky,2);
  for(const y of [8,117,304])panel(y,0,8,96,lake,mint,ink);
  for(let y=0;y<8;y++)r(0,y,320,1,y===7?ink:oak);
  for(let j=0;j<3;j++)panel(-2,89+23*j,324,24,j===0?honey:oak,honey,wood);
  oval(155,139,79,11,wood);oval(151,138,52,6,ink);
  poly(ink,74,99,228,99,212,125,182,139,120,139,91,125);
  poly(blue,79,100,223,100,209,122,181,135,121,135,94,122);
  line(94,120,122,130,sky,3);line(122,130,181,130,sky,3);
  for(const [rx,ry,col] of [[77,29,ink],[74,27,mint],[68,24,lake],[64,21,sky],[50,15,cream]])oval(151,99,rx,ry,col);
  // 一点青花露出来，最后一勺才看清尾巴。
  oval(151,100,14,7,blue);poly(blue,162,100,174,93,172,107);
  r(142,98,3,3,cream);r(150,94,5,2,mint);r(154,98,3,2,mint);
  if(bite<2){
   const cx=bite?133:151,cy=bite?95:82;
   oval(cx,cy,bite?30:57,bite?14:26,cream);
   if(!bite)oval(cx,cy-12,43,22,cream);
   for(let k=0;k<41;k++)r(cx+(rand(39)-19)*(bite?1:2),cy-8+rand(bite?16:22),rand(4)+1,2,pick([sky,'#ffdeb4','#fff']));
   if(!bite){
    oval(151,65,29,13,red);oval(151,62,28,13,honey);oval(151,62,25,10,lemon);
    for(let j=0;j<7;j++)line(130+j*7,57,136+j*5,71,edge,2)
   }
  }
  const sx=[192,206,240][bite],sy=[87,48,137][bite],tx=[279,285,305][bite],ty=[36,65,113][bite];
  line(sx,sy,tx,ty,ink,10);line(sx,sy,tx,ty,sky,6);line(sx,sy-2,tx,ty-2,cream,2);
  oval(sx,sy,20,9,ink);oval(sx,sy-1,18,7,sky);oval(sx,sy-2,14,5,blue);
  if(bite===1){oval(sx,sy-5,17,8,cream);oval(sx,sy-10,10,6,honey);r(sx-6,sy-13,8,2,lemon)}
  c.className='smm-orange';c.setAttribute('role','img');
  const detail=['你把橘瓣冰端到窗边。','第一勺舀走了橘瓣。露出一点蓝。','吃完了。碗底一尾青花鱼，朝着渡船游。'][bite];
  c.setAttribute('aria-label',detail);
  const eat=bite===2?main('smmAgain','再摇一碗'):b('smmTaste',bite?'吃掉最后一勺':'舀一勺','rvAccept','data-scoop="'+bite+'"');
  inset('窗边 · 橘瓣冰',c,slip(detail),row(eat,b('page:bthIce','打冰人的小屋')))
 }
 W.handlers.smmTaste=el=>{
  if(validButton(el,'smmTaste')&&['0','1'].includes(el.dataset.scoop))atWindow(+el.dataset.scoop+1)
 };
 W.handlers.smmAgain=el=>{
  if(validButton(el,'smmAgain'))machine()
 };
 W.handlers.smmBell=el=>{
  if(!validButton(el,'smmBell'))return;
  W.remember('smmBell',!W.flags().smmBell);W.dismiss();
  W.note(W.flags().smmBell?'纸签转过来，写着「嗯」。':'风一吹，又是一个「嘛」。')
 };
 function windowCard(){
  const c=Q.smmPrint();
  if(!c)return W.pop('小木夹',slip('两块玻璃之间，留着一张明信片的空。')+
   row(main('game:smm','看看明信片'),b('page:smmGlass','那块反字玻璃')));
  c.className='smm-window-print';c.setAttribute('role','img');c.setAttribute('aria-label',c.dataset.caption);
  inset('小木夹',c,slip(c.dataset.caption),row(main('game:smm','翻回旧片'),b('smmVisit','去桌边坐坐')))
 }
 function reunion(n,flavour,waiting=false){
  const c=W.paperCanvas(276,136),g=W.ink(c.getContext('2d'),49);
  const {r,line,panel,oval,rand,grad,pick}=g;
  r(0,0,276,136,grad(0,118,ink,'#614671','#ef8b60'));
  oval(137,50,28,28,lemon);oval(137,50,25,25,cream);
  for(let j=0;j<21;j++){
   const x=14*j,y=64+rand(10);
   r(x,y,13,84-y,pick([lake,'#523355',ink]));r(x+4,y+3,3,3,honey)
  }
  r(0,80,276,29,grad(80,29,wood,lake));
  for(let i=0;i<84;i++)r(rand(271),80+rand(19),2+rand(7),1,pick([mint,sky,honey]));
  for(const x of [1,21,249,269])panel(x,0,7,104,oak,honey,ink);
  for(let x=0;x<276;x+=22){
   const col=x%44===0?red:cream;
   r(x,0,22,10,col);oval(x+11,10,11,6,col)
  }
  for(const i of [0,1])M.visitor(g,64+i*148,94,!!i,n+1);
  panel(0,91,276,45,grad(91,45,honey,wood),honey,ink);
  for(let y=98;y<136;y+=11)r(1,y,274,1,'#a95a425e');
  for(const [x,y,col] of [[65,103,honey],[212,103,red],[138,121,[honey,mint,red][flavour]]]){
   oval(x,y+2,25,7,'#54344593');oval(x,y,19,6,ink);oval(x,y-2,20,7,blue);
   oval(x,y-6,21,6,mint);oval(x,y-8,20,5,cream);oval(x,y-11,15,8,cream);
   for(const dx of [-6,1,7])oval(x+dx,y-14+dx%3,4,3,col)
  }
  for(const a of [-1,1]){
   const x=138+(n===1?6:36)*a,y=n===1?76:111;
   line(x,y,x+a*18,y+(n===1?3:10),ink,4);line(x,y,x+a*18,y+(n===1?3:10),sky,2);
   oval(x,y,7,5,ink);oval(x,y-1,6,4,sky);oval(x,y-2,4,2,cream)
  }
  if(n===1){
   line(131,65,127,54,red,2);line(137,66,138,47,red,2);line(143,65,150,54,red,2)
  }else if(n===2&&!waiting)for(let i=0;i<26;i++){
   const x=36+rand(208),y=20+rand(63);
   if(x>98&&x<177||y<32)line(x,y,x-3,y+8,sky,2)
  }
  c.className='smm-tableau';c.setAttribute('role','img');
  c.setAttribute('aria-label',['两位朋友让出桌子正中，给你摆好两把勺。','两把勺子在头顶碰了一下。','窗外下起豆子大的雨，两人笑着吃冰。'][n]);
  return c
 }
 // 两人碰过勺子，留在原座听雨。雨点在窗外落下，桌上的勺子不再举起来。
 function sitInRain(flavour){
  const c=reunion(2,flavour,true),ctx=c.getContext('2d');
  const base=W.paperCanvas(c.width,c.height);
  base.getContext('2d').drawImage(c,0,0);
  const {line,r}=W.ink(ctx,17);
  let frame,at=-1;
  function rain(t){
   const beat=Math.floor(t/90);
   if(beat===at)return;
   at=beat;ctx.drawImage(base,0,0);
   for(let i=0;i<37;i++){
    const y=18+(i*27+beat*(4+i%3))%69;
    const x=29+i*31%217-Math.floor((y-18)/4);
    if(y>29&&(x<102||x>173))continue;
    if(y<76)line(x,y,x-1,y+4+i%3,i%3?'#fff8df94':'#aeeffaac',1);
    else if(y>=81){
     const size=Math.floor((y-79)/2);
     r(x-size,84+i%4,2*size,1,sky)
    }
   }
   for(const x of [102,174]){
    const a=(x+beat)%29;
    if(a<8)r(x,16,2,1+Math.floor(a/3),sky);
    else if(a<14)r(x,18+Math.floor((a-8)**2*2.25),2,4,sky)
   }
  }
  function animate(t){
   if(!c.isConnected||W.still())return;
   rain(t);frame=requestAnimationFrame(animate)
  }
  rain(0);
  inset('8 月 17 日入夜 · 靠窗和靠柜',c,slip('雨点敲着铁皮棚。两把勺子，一左一右，搁在你的'+M.names[flavour]+'冰旁边。'),
   row(b('resume','把座让给别人'),b('smmVisit','重看相遇','','data-smm-beat="0"')),
   {close:()=>cancelAnimationFrame(frame)});
  if(!W.still())frame=requestAnimationFrame(animate)
 }
 W.handlers.smmVisit=el=>{
  if(!validButton(el,'smmVisit')||!M.read().done)return;
  const beat=el.dataset.smmBeat,flavour=Math.floor(M.read().kept/3);
  if(W.flags().smmRain&&(beat===undefined||beat==='3'))return sitInRain(flavour);
  const n=beat==='1'||beat==='2'?Number(beat):0;
  const talk=[
   ['帽檐，今天真放假了嘛？','嗯。车钥匙压在你碗底下呢。','碰一碰勺子'],
   ['这声音好。再碰一下，树上就能掉雨点了。','来。你左手，我右手。','再碰一下'],
   ['还真下了。这回我可没带豆子。',M.names[flavour]+'冰别端走。咱们连雨一起等完。','再坐一会儿']
  ][n];
  if(n===2&&!W.flags().smmRain)W.remember('smmRain');
  inset('8 月 17 日入夜 · 靠窗和靠柜',reunion(n,flavour),slip('七粒豆　'+talk[0])+slip('绿帽檐　'+talk[1]),
   row(b('smmVisit',talk[2],'rvAccept','data-smm-beat="'+(n+1)+'"'),b('resume','把座让给别人')))
 };
 function counter(){
  if(M.read().done)return W.pop('冰柜勺',slip('他俩一人多带了把勺。都说是给你的。')+
   row(main('smmVisit','去桌边坐坐'),b('game:smm','翻翻明信片')));
  W.pop('冰柜勺',slip('别把人家纸上的水印擦了。两个碗垫，可比我记得清楚。')+
   row(main('game:smm','摊开明信片'),b('page:smmTable','看看旧桌子')))
 }
 W.scenery.coolbox={layout,paint};
 W.addPlace('coolbox',{title:'江堤冰室',area:1,keys:['smm'],phase:'dusk',date:'2023 / 08 / 17　刨冰供应',
  env:()=>({actorScale:2}),
  spots:[
   prop('smm','明信片',work,{story:true}),
   prop('smmKeeper','冰柜勺',counter),
   prop('smmSnow','刨冰机',machine),
   prop('smmShade','风铃',()=>W.pop('玻璃珠风铃',slip('汽水瓶里倒出来一颗玻璃珠。风往江上吹，纸签只露半句话。')+
    row(main('smmBell','翻一面'),b('page:btlQuiet-6','听那句没讲完的话')))),
   prop('smmPane','窗上的夹子',windowCard),
   W.walkTo('rails','到芦桥钓摊')
  ],hint:()=>M.read().done?W.flags().smmRain?'雨点顺着玻璃滑下来，留座片在屋里，淋不着。':'窗上多了一张明信片。':'窗下的明信片，还留着两只碗底的水印。'
 })
})();
