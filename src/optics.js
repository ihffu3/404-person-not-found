// 北栈的三份实物。平面图、照片、交接联都在本机按需绘制，不读外部图像。
(() => {
  'use strict';
  const clamp = (n,lo=0,hi=1) => Math.max(lo,Math.min(hi,n));
  const spots = {
    rail:{x:18,y:36,title:'临江栏杆'},
    window:{x:69,y:56,title:'后窗'},
    desk:{x:29,y:82,title:'广播台'}
  };
  const roll = () => ['A','B'].includes(here().optRoll) ? here().optRoll : '';
  const face = () => here().id==='blue' ? 'blue' : here().optBack ? 'back' : 'front';
  const known = key => !!S.clues[key];
  // 首次核实时留下出处，后来绕路收集的物件不能改写已经夹进信里的凭据。
  const sources={map:'据机位图',photo:'据旧照',frame:'用带回的取景框比过',
    print:'据 L62 背签与窗扣',prior:'此前已核，来源未留存'};
  const lensFlags=()=>QCWorld.flags();
  Q.lensEvidence=()=>{
    const f=lensFlags();
    const valid=k=>k==='map'?f.lensMap===true:k==='photo'?S.tasks.stl?.done===true:
      k==='frame'?f.got_lens===true&&f.lensCompared===true:k==='print'&&f.fixedBoard&&f.fixedLatch;
    if(known('l62'))return valid(f.l62Via)?f.l62Via:'prior';
    if(known('camera'))return valid(f.lensVia)?f.lensVia:'prior';
    return ''
  };
  Q.lensSource=()=>sources[Q.lensEvidence()]||'';
  Q.boardEvidence=()=>({photo:'旧照里有这块挡雨板',map:'机位图标出了挡雨板',prior:'旧档已核挡雨板'})[Q.lensEvidence()]||'挡雨板已核';
  // 旧档 fixedLatch / fixedBoard 只证明放大镜看过。机位依据可抵一处，
  // 新档主动放大过窗扣，可配合机位图或现场照片。默认镜头、扫过相片都不算。
  Q.envelopeLatch=()=>{
    const f=lensFlags();
    return !S.guest&&!practice&&f.turned===true&&known('catalog')&&f.got_spool===true&&f.take===1&&f.dateIndex===2&&
      ['map','photo'].includes(Q.lensEvidence())
  };
  Q.printPicks=()=>{
    const f=lensFlags();
    const frame=known('camera')&&f.got_lens===true&&f.lensCompared===true;
    const via=Q.lensEvidence(),matched=Q.envelopeLatch()||f.markedLatch===true&&['map','photo'].includes(via);
    const held=known('l62')||frame||matched?'01':via?'1':'';
    let chosen=typeof f.printPicks==='string'&&/^[0-3]{1,2}$/.test(f.printPicks)?f.printPicks:'';
    if(held)chosen=held==='01'?'':chosen.includes('0')?'0':chosen.replace('1','').slice(-1);
    return {frame,held,chosen}
  };
  Q.lensCheck=()=>{
    const {frame,held,chosen}=Q.printPicks(),pins=held+chosen;
    const need=Number(!pins.includes('0'))+Number(!pins.includes('1'));
    return {frame,ready:need===0,signed:known('l62')&&known('l62Operator'),need}
  };
  Q.confirmLens=via=>{
    if(S.guest||practice||!['map','photo','frame'].includes(via))return false;
    const f=lensFlags();
    if(via==='frame'&&!f.got_lens||via==='photo'&&!S.tasks.stl?.done)return false;
    if(via==='frame')f.lensCompared=true;
    if(via==='map')f.lensMap=true;
    if(!f.lensVia||!known('camera'))f.lensVia=via;
    return flag('camera')
  };
  // 对照的是 8 月 16 日的建筑位置。画面上方临江，排椅与北栈牌在室外栈桥。
  function station(canvas,preview='') {
    const {ctx,box,line,dot,poly,grad}=art(canvas,384,188);
    const ink='#17192e',steel='#454365',cream='#ffe4a1';
    grad(0,48,'#59578b','#53758f','#4e9ba4','#92bab0');
    for(let i=0;i<88;i++){
      const x=(i*83+i*i*29)%384,y=(3+i*17)%45;
      box(x,y,4+(i*11%21),1,i%3===1?'#d6f8d6a0':i%2?'#b0d8dc64':'#363d795a');
    }
    // 船身在两机都看得见的江面上，正对栈桥中央的长椅。
    ctx.save();ctx.translate(-120,0);
    line(268,27,247,44,steel);line(351,29,368,43,steel);
    poly('#3e566c',[249,23,262,11,341,11,365,21,365,28,346,38,263,38,249,29]);
    poly(ink,[249,20,262,8,341,8,365,18,365,25,346,35,263,35,249,26]);
    poly('#fc9264',[251,20,263,10,340,10,363,19,363,24,345,33,263,33,251,25]);
    box(266,12,75,18,ink);box(267,13,73,16,'#fae2ac');box(269,15,69,10,'#e7b482');
    for(let i=0;i<8;i++)box(270+9*i,26,5,2,'#53517d');
    box(287,16,37,7,'#fbe6bb');box(303,15,6,9,ink);box(304,17,4,5,'#dd785e');
    for(let i=0;i<3;i++){box(242-i*9,20+i*3,5,1,'#d5f9ef');box(237-i*10,17+i*2,5,1,'#a5ded4')}
    ctx.restore();
    // 旧青石砖与斜向的灯影。
    grad(47,141,'#aa8e88','#7c7091','#4c4d73');
    for(let y=48;y<188;y+=9){
      line(0,y,383,y,'#3d3b5b6b');
      for(let x=(y%2?8:0);x<384;x+=19)line(x,y,x,y+9,'#413c644e');
    }
    for(let i=0;i<97;i++)box(i*43%384,49+(i*11%135),3+i%6,1,i%3?'#ffdb9f39':'#4643674d');
    box(0,43,384,5,ink);box(0,43,384,1,cream);
    for(let x=9;x<385;x+=22){
      box(x-1,42,5,8,ink);box(x,42,3,3,steel);
      box(x,42,3,1,'#edbd8e');
    }
    function bench(x,y){
      box(x+2,y+4,42,11,'#2d294fa6');box(x,y,42,11,ink);
      for(let i=0;i<3;i++){
        box(x+1,y+i*3+1,40,2,i===0?'#ffba79':'#c9755a');
        for(let j=0;j<2;j++)box(x+4+j*32,y+1+i*3,1,1,'#634d60');
      }
    }
    bench(140,65);bench(194,65);
    box(110,52,19,10,ink);box(111,53,17,8,'#216199');
    box(113,54,6,6,'#ffeaac');box(121,54,5,6,'#ffeaac');
    box(115,54,2,6,'#315076');box(122,56,3,2,'#315076');
    for(let n=0;n<4;n++){
      let x=258+(n%2)*13,y=63+Math.floor(n/2)*11;
      box(x+2,y+4,11,8,'#372e4c83');box(x,y,10,10,ink);box(x+1,y+1,8,8,'#c45248');
      box(x+1,y+1,8,1,'#ffaf80');box(x+4,y+4,2,2,'#763347')
    }
    for(let x of [16,314,366]){
      line(x,54,x+10,74,'#56325986',2);dot(x,54,5,4,ink);dot(x,54,3,3,'#f99759');dot(x,53,2,2,cream);
    }
    // 候船室剖面，后窗的遮雨板、广播台的两支话筒、售票小窗。
    box(48,98,290,77,'#292643b3');box(42,91,290,78,ink);
    box(44,93,286,74,'#d09169');box(47,97,280,67,'#ecbf8c');
    for(let y=100;y<165;y+=6){
      box(47,y,280,1,'#af7158a3');box(47,y+1,280,1,'#ffde9f');
      for(let x=48+(y%4)*5;x<327;x+=25)box(x,y+1,1,5,'#b77b5f');
    }
    for(let x of [52,168,237]){
      box(x,89,56,10,ink);box(x+2,90,52,8,'#83b9c7');box(x+2,93,52,2,'#e3e1c4');
      for(let i=1;i<4;i++)box(x+13*i,90,2,8,steel);
    }
    box(237,87,56,3,'#6f3b38');
    // 只有当前试景的范围亮起。临江只收船，后窗还收进排椅和凳子。
    if(preview==='rail'||preview==='window'){
      const rail=preview==='rail',light=rail?'#ffe6a3':'#b7ffbb';
      const field=rail?[70,49,133,3,236,3,251,17,254,39]:[265,99,86,73,95,30,113,3,312,3,354,11];
      poly(light+'43',field);
      for(let i=0;i<field.length;i+=2){
        const next=(i+2)%field.length;
        line(field[i],field[i+1],field[next],field[next+1],light)
      }
    }
    box(134,96,6,67,ink);box(135,97,2,65,'#b8765d');
    box(267,126,6,38,ink);box(268,127,2,35,'#b8765d');
    box(269,125,62,5,ink);box(270,125,57,2,'#b8765d');
    box(48,100,81,23,'#533f5b');box(50,102,77,19,'#9a5f4d');box(51,103,75,1,cream);
    box(86,105,20,13,ink);box(88,106,16,6,'#708f9c');
    for(let j=0;j<5;j++)box(88+j*3,114,2,2,j===3?'#fa5f4f':'#ffe2ac');
    for(let x of [62,74]){
      dot(x,116,4,2,ink);line(x,116,x+3,108,ink,2);dot(x+3,108,3,3,ink);
      dot(x+3,107,2,2,x===62?'#ce3d41':'#7788aa');
    }
    for(let x of [151,202])for(let y of [110,132])bench(x,y);
    box(172,162,47,9,'#7d6571');box(172,166,47,2,cream);
    box(279,135,40,19,ink);box(281,137,36,15,'#b57550');box(289,139,13,9,'#faf0c3');box(309,138,5,5,'#5f9989');
    // 两侧的梧桐树。固定格点，不改变桌面随机数流。
    for(let [x,y] of [[24,115],[9,98],[360,137],[376,109],[18,166],[365,180]]){
      dot(x+4,y+5,18,14,'#28284494');dot(x,y,16,14,'#222946');
      for(let k=0;k<14;k++){
        const dx=x+Math.round(Math.cos(k*4)*12),dy=y+Math.round(Math.sin(k*4)*11);
        dot(dx,dy,6,5,'#242840');dot(dx,dy-1,5,4,k%2?'#365461':'#35506a');dot(dx-1,dy-3,3,2,'#538078')
      }
      dot(x,y,8,7,'#456e6b');dot(x-2,y-4,6,3,'#71927a')
    }
    ctx.font='bold 10px "Microsoft YaHei",sans-serif';
    ctx.fillStyle=ink;ctx.fillRect(13,9,71,17);
    ctx.fillStyle='#c8fcf7';ctx.fillText('↑　栖 川 江',20,21);
    ctx.fillStyle='#ffebbe';ctx.fillText('候 船 室',173,184)
  }

  // 试印和现场都按底片的 432 × 182 坐标取景。左边保留站牌，右边保留路灯杆。
  const throughWindow=(ctx,source)=>ctx.drawImage(source,36,0,387,182,11,10,278,164);
  function printFront(canvas) {
    const g=art(canvas,300,210),{ctx,box}=g;
    box(0,0,300,210,'#fff9ea');box(9,8,282,180,'#d7c9ba');
    throughWindow(ctx,imgSets.old);
    windowHardware(g);
    ctx.fillStyle='#5d4d4f';ctx.font='bold 9px Consolas,monospace';
    ctx.fillText('L62',12,200);ctx.fillStyle='#976044';ctx.fillText('08  08  16',231,200);
    for(let i=0;i<9;i++)box(34+2*i,194,1,6,i%3===0?'#46373f':'#ae9881');
  }
  function windowHardware({box,line,dot,poly}) {
    const ink='#1a182c';
    box(11,10,4,176,ink);box(15,10,1,176,'#7a534f');
    box(272,10,17,176,ink);box(274,10,14,176,'#6f433c');box(275,10,2,176,'#ca8250');
    for(let i=0;i<25;i++)box(277+i*11%10,12+i*23%154,1,4+i%13,i%2?'#b87049':'#492d37');
    // 木窗扣的轴、压片、铜头螺丝。
    box(267,76,19,38,ink);box(268,77,17,35,'#a9714c');box(269,79,15,31,'#775440');
    for(let y of [82,106]){
      dot(277,y,3,3,ink);dot(277,y,2,2,'#ffcc7c');line(276,y+1,278,y-1,'#533548')
    }
    poly(ink,[243,88,277,88,281,92,281,98,245,102,238,99,238,92]);
    poly('#ad6a46',[244,90,276,90,279,93,279,97,245,100,240,98,240,93]);
    line(244,90,276,90,'#ffda83');line(241,94,276,92,'#d99456',2);
    dot(274,94,4,4,ink);dot(274,94,2,2,'#b47650');dot(273,93,1,1,'#fff7cd');
    box(11,168,278,18,ink);box(11,169,278,3,'#352636');box(11,168,278,1,'#935a48');
    for(let j=0;j<24;j++)box(11+(j*33)%256,172+(5*j)%13,7+(j*11)%9,1,'#4a3340');
  }
  // 取景时的遮挡层。木扣、螺钉和挡雨板在印样和逐格复原里使用同一套坐标。
  Q.windowMask=canvas=>windowHardware(art(canvas,300,210));

  // 从 2008 年码头复原江面和渡轮。近处用底片上的固定点重建，
  // 不沿用试印中的船位、凳子或人物，逐格回放时人物要从木扣后走过。
  function rebuildPier(pier){
    const {c,ctx,box,line,wire,poly,grad,glow,dot}=art(null,432,182);
    const dark='#1d193b',metal='#443461',gold='#ffc17a';
    grad(0,34,'#252451','#605699','#ac7ab9');
    // 把天际线接到窗外。渡轮保留岸景里的长宽比，两侧延伸到路灯和站牌。
    for(const [x,w,left,width] of [[106,53,0,144],[159,168,144,151],[327,31,295,112]])
      ctx.drawImage(pier,x,42,w,101,left,34,width,89);
    for(let i=0;i<26;i++)box(40+i*73%334,3+i*31%29,1+i%2,1,i%3?'#fff6d7ad':'#ffe3aa6e');
    glow(273,60,56,'#ffda9138');
    // 栈桥砖缝、锻铁栏杆和排椅下的阴影。
    grad(123,59,'#da886f','#9c5973','#644566','#352a52');
    for(const y of [126,135,149,170]){
      box(0,y,432,1,metal);box(0,y+1,432,1,'#ffb17f')
    }
    for(let i=-7;i<7;i++)line(200+i*29,123,200+i*71,181,'#734568');
    for(let i=0;i<68;i++)box(i*53%406,125+i*17%45,3+i%11,1,i%2?'#ffb57c':'#894564');
    for(let x=7;x<432;x+=39){
      box(x,97,3,27,dark);box(x+2,97,1,27,'#c67286');box(x-1,121,5,3,dark)
    }
    box(0,98,432,3,dark);box(0,98,432,1,gold);box(0,112,432,2,metal);
    // 三道线分别落在同一根灯杆的横担上。老牌的外沿、灯罩及支架均可拿来对位。
    for(let i=0;i<3;i++)wire(-4,-28+i*6,388,2+i*5,32+i*3,dark);
    box(386,0,6,140,dark);box(386,0,1,140,'#a56580');
    box(381,127,15,14,dark);box(365,8,46,3,dark);
    for(const x of [371,382,396,405])box(x,4,3,5,dark);
    line(386,59,353,38,dark,2);box(345,36,42,2,dark);
    poly(dark,[332,41,339,35,352,35,359,41]);box(333,41,25,3,'#fff8b9');
    glow(345,43,28,'#ffad4666');
    // 站牌旁的梧桐。枝杈对得上，树影随光线变化。
    line(26,77,68,4,dark,4);line(29,37,54,10,dark,3);
    for(const [x,y,r] of [[43,10,19],[70,0,20],[63,19,15],[87,6,10]]){
      dot(x,y,r,r,dark);
      for(let i=0;i<54;i++){
        const u=x+Math.round(r*Math.cos(i*4)*(i%9)/8),v=y+Math.round(r*Math.sin(i*4));
        box(u,v,2+i%4,1+i%3,i%3?'#413960':v>y?'#865a85':'#5c507f')
      }
    }
    box(66,40,5,97,dark);box(66,70,1,66,'#b26b83');
    box(43,43,52,32,dark);box(45,45,48,27,'#ffeab9');box(46,46,46,25,'#145375');
    ctx.font='17px "Microsoft YaHei",sans-serif';ctx.fillStyle='#fff3c5';ctx.textAlign='center';
    ctx.fillText('北',59,64);ctx.fillText('栈',79,64);box(54,68,30,1,'#90c9cb');
    poly('#34274fa8',[49,158,247,158,304,178,12,178]);
    for(const x of [117,255]){
      box(x,103,6,59,dark);box(x+2,141,5,24,dark);
      line(x+2,143,x-7,164,dark,4);box(x-9,165,13,3,dark);line(x+2,149,x+10,158,metal,3)
    }
    for(let y=106;y<=127;y+=7){
      box(94,y,184,7,dark);box(95,y,182,5,'#ae4d49');box(95,y,182,1,'#ffd290');
      box(95,y+2,182,2,'#da7352');
      for(let i=0;i<10;i++)box(98+(i*33+y*9)%159,y+1+i%4,4+i%7,1,i%2?'#a34b53':'#ffa868');
      for(const x of [118,257])box(x,y+2,2,2,metal)
    }
    poly(dark,[95,133,277,133,289,145,289,149,83,149,83,145]);
    poly('#ffa16d',[96,133,276,133,287,145,85,145]);
    box(91,137,191,1,'#a24f51');box(86,142,200,1,'#a24f51');box(85,145,202,2,'#a24f51');
    line(86,141,86,127,dark,3);line(86,127,104,124,dark,3);
    line(281,142,281,126,dark,3);line(267,124,281,126,dark,3);
    return c
  }
  Q.windowView=(canvas,where)=>{
    const g=art(canvas,300,210),{ctx,box,line,poly}=g;
    const pier=document.createElement('canvas');pier.width=480;pier.height=270;
    QCWorld.pierPaint(pier.getContext('2d'),{year:2008,level:3,people:false,fromWindow:true,
      phase:'dusk',layer:'back',still:true,side:'',boat:0});
    if(where==='rail'){
      ctx.drawImage(pier,79,19,296,139,0,0,300,210);
      box(0,193,300,5,'#211b36');box(0,192,300,1,'#ffd78f');
      for(const x of [25,187,270]){box(x,187,8,23,'#241b3d');box(x,187,6,2,'#f3bd77')}
      return
    }
    g.grad(0,10,'#17162c','#252451');
    throughWindow(ctx,rebuildPier(pier));
    for(const x of [52,133,219])poly('#fff1ab19',[x,0,x+11,0,x-34,141,x-39,141]);
    for(const x of [-12,273]){
      box(x,0,28,210,'#241931');box(x+2,0,23,210,'#6f433c');box(x+4,0,2,210,'#c77e4e');
      for(let i=0;i<31;i++)box(x+3+(i*11)%18,(i*29)%203,1,3+i%17,i%2?'#814536':'#53323b')
    }
    box(15,0,3,168,'#291e3970');
    box(0,168,300,42,'#251c32');box(0,169,300,2,'#ca8250');
    box(0,186,300,2,'#8d4d41');box(0,188,300,6,'#5c3437');
    for(let i=0;i<24;i++)line((i*53)%294,195+i%11,(i*53)%294+12,195+i%11,'#503144');
    windowHardware(g)
  };

  function paperTexture(ctx,w,h,blot,ink) {
    // 复写纸纤维与浅浅的装订孔。复访时保持纹理一致。
    let seed=126;
    const noise=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
    ctx.fillStyle=blot;ctx.fillRect(0,0,w,h);
    ctx.fillStyle=ink;
    for(let i=0;i<w*h/90;i++){
      ctx.fillRect(Math.floor(noise()*w),Math.floor(noise()*h),Math.floor(noise()*4)+1,1)
    }
    for(let j=0;j<80;j++){
      ctx.fillStyle='rgba(112,80,49,'+noise()*.05+')';
      ctx.fillRect(0,Math.floor(noise()*h),w,1+noise()*2);
    }
    const edge=ctx.createLinearGradient(0,0,w,0);
    edge.addColorStop(0,'#4b32382b');edge.addColorStop(.06,'#ffffff10');edge.addColorStop(.45,'#fff8d919');
    edge.addColorStop(.95,'#ffffff02');edge.addColorStop(1,'#6f513425');
    ctx.fillStyle=edge;ctx.fillRect(0,0,w,h)
  }
  const pencil='KaiTi,STKaiti,"Microsoft YaHei",sans-serif';
  const printer='SimSun,"Songti SC",serif';
  function printBack(canvas) {
    const {ctx,box,line}=art(canvas,900,630);
    paperTexture(ctx,900,630,'#f1ead5','#886f5125');
    ctx.fillStyle='#bcae95';ctx.font='18px Georgia,serif';
    for(let x=15;x<900;x+=248)for(let y=46;y<630;y+=97){
      ctx.save();ctx.translate(x,y);ctx.rotate(-.17);ctx.fillText('•  Q I C H U A N  •',0,0);ctx.restore()
    }
    ctx.save();ctx.translate(56,54);ctx.rotate(-.02);
    ctx.strokeStyle='#506085';ctx.lineWidth=3;ctx.strokeRect(0,0,241,75);
    ctx.fillStyle='#414d73';ctx.font='bold 39px Consolas,monospace';ctx.fillText('L62',20,51);
    ctx.font='bold 30px '+printer;ctx.fillText('试 印',113,47);
    ctx.restore();
    ctx.fillStyle='#635c51';ctx.font='31px Consolas,monospace';ctx.fillText('2008.08.17',647,97);
    ctx.save();ctx.translate(79,251);ctx.rotate(-.035);
    ctx.fillStyle='#484653';ctx.font='bold 62px '+pencil;ctx.fillText('乙，候船室后窗',0,0);
    ctx.fillStyle='#62594d';ctx.font='36px '+pencil;ctx.fillText('逆光社   小半卷　十六日傍晚',8,85);
    line(5,108,710,106,'#68594791',2);
    ctx.font='34px '+pencil;ctx.fillText('五寸，原盘交还摄制组。',4,168);ctx.restore();
    ctx.fillStyle='#5d5246';ctx.font='28px '+printer;ctx.fillText('取片人',72,553);
    line(176,566,473,566,'#705c4d',2);box(192,517,143,43,'#37373d');box(188,522,150,32,'#33333c');
    ctx.fillStyle='#695d58';ctx.font='24px '+printer;ctx.fillText('（遮姓）',343,553);
    ctx.save();ctx.translate(718,498);ctx.rotate(-.13);ctx.strokeStyle='#b54e40b3';ctx.lineWidth=4;
    ctx.strokeRect(-120,-60,240,120);ctx.strokeRect(-114,-54,228,108);
    ctx.font='bold 38px '+printer;ctx.fillStyle='#ab4639ce';ctx.textAlign='center';ctx.fillText('照相丁',0,-9);
    ctx.font='25px '+printer;ctx.fillText('北 栈 冲 印',0,32);ctx.restore()
  }
  function carbon(canvas) {
    const {ctx,box,line,dot}=art(canvas,1080,620);
    paperTexture(ctx,1080,620,'#c7deec','#30507826');
    const type='#31567c',hand='#143b76',ruling='#49789c';
    for(let j=0;j<11;j++){
      dot(24,38+j*54,8,8,'#61798e');dot(25,40+j*54,7,7,'#e8eff2');
      box(49,26+j*54,1,42,'#52769884');
    }
    ctx.textAlign='center';ctx.fillStyle=type;ctx.font='bold 45px '+printer;
    ctx.fillText('北 栈 影 像 暂 存 单',551,69);
    line(304,82,818,82,type,2);line(304,87,818,87,type);
    ctx.textAlign='left';ctx.font='26px '+printer;
    ctx.fillText('冲印店留存联',88,136);ctx.fillText('填单日期　2009 年 08 月 16 日',638,136);
    ctx.font='bold 31px '+printer;ctx.fillStyle='#913f4f';ctx.fillText('蓝单 26',886,67);
    const tx=86,ty=157,tw=942;
    ctx.strokeStyle=type;ctx.lineWidth=3;ctx.strokeRect(tx,ty,tw,312);
    for(let y of [236,314,391])line(tx,y,tx+tw,y,ruling,2);
    for(let x of [252,553,719])line(x,ty,x,x===252?469:314,ruling,2);
    ctx.font='bold 30px '+printer;ctx.fillStyle=type;ctx.textAlign='center';
    for(let [x,y,str] of [[169,207,'存 放 人'],[635,207,'经 手 人'],[169,285,'来 源'],[635,285,'件 数'],[169,363,'封 套'],[169,438,'附 记']]){
      ctx.fillText(str,x,y)
    }
    // 碳纸的偏移复影只放在手写部分，印刷栏仍保持清晰。
    ctx.font='bold 40px '+pencil;ctx.textAlign='left';
    for(let [x,y,str,slope] of [[330,214,'小半卷',-.06],[807,216,'照相丁',-.04],[330,293,'逆光社',-.08],[816,287,'一卷',.035],[278,371,'北栈，乙，后窗　 08.08.16',-.02],[279,446,'带头两声船钟。',-.025]]){
      ctx.save();ctx.translate(x,y);ctx.rotate(slope);
      ctx.fillStyle='#1952ae32';ctx.fillText(str,2,2);ctx.fillStyle=hand;ctx.fillText(str,0,0);ctx.restore()
    }
    box(536,0,2,620,'#ffffff7c');box(539,0,4,620,'#4d638d18');
    ctx.fillStyle=type;ctx.font='26px '+printer;ctx.fillText('取件凭此联核对原袋。',89,541);
    ctx.save();ctx.translate(780,516);ctx.rotate(-.081);
    ctx.strokeStyle='#903a50b3';ctx.fillStyle='#92354bcf';ctx.lineWidth=4;
    ctx.strokeRect(-199,-60,398,120);ctx.strokeRect(-192,-53,384,106);
    ctx.textAlign='center';ctx.font='bold 40px '+printer;ctx.fillText('室 内 杂 声',0,-4);
    ctx.font='bold 27px Consolas,'+printer;ctx.fillText('2010.01.04  入柜',0,36);ctx.restore();
    // 旧留存联不写后来才有的数字档号。档号在联外的 2023 年编目条上。
  }

  const documents = {
    front:{
      draw:printFront, caption:'L62 · 正面　2008.08.16　逆光社试印',
      label:'渡轮靠岸。黄雨衣扶着一摞红凳，右边有木窗扣，凳脚下横过一道黑边。',
      details:[['木窗扣',.89,.45,'木窗上有两颗铜螺丝，扣柄挡住了雨衣一角。'],
        ['黑边',.51,.84,'黑边横过画面下沿，暗木板上还留着一道亮漆。'],
        ['凳脚',.68,.715,'凳脚从摞起的红坐面下伸出来。整摞都能搬走。'],
        ['渡轮',.46,.39,'船靠着岸，从栏杆边和屋里都能看见它。']]
    },
    back:{
      draw:printBack, caption:'L62 · 背签　2008.08.17　北栈冲印 · 照相丁',
      label:'背签写着「乙，候船室后窗」。逆光社，小半卷，十六日傍晚。五寸，原盘交还摄制组。取片人姓氏遮去。',
      details:[['铅笔字',.333,.352,'铅笔注记「乙，候船室后窗」。',497,98],['署名',.371,.493,'拍摄记作逆光社小半卷，时间是十六日傍晚。',548,82],['冲印章',.798,.79,'照相丁，北栈冲印。取片人姓氏已遮去。',289,185]]
    },
    blue:{
      draw:carbon, caption:'小半卷 · 2009.08.16',
      label:'蓝单 26，冲印店留存联。小半卷交照相丁一卷。封套写北栈、乙、后窗、08.08.16，附记带头两声船钟。入柜章是 2010.01.04 室内杂声。',
      details:[['交接号',.87,.09,'蓝色复写联，编号 26。',139,61],['封套',.506,.564,'旧封套上，乙和后窗挨着写，日期是 08.08.16。',586,92],['入柜章',.722,.832,'2010 年 1 月 4 日入柜，分类「室内杂声」。',437,183]]
    }
  };

  Q.opticalPrint=(canvas,face)=>documents[face].draw(canvas);
  Q.printDetails=documents.front.details;
  // 坐标落在真正的窗扣、挡雨板、凳脚及船身；文字按钮用同一组观察。
  const areas=[[238,69,293,119],[7,168,294,190],[183,74,219,168],[99,55,178,105]];
  Q.printTarget=(x,y)=>areas.findIndex(([left,top,right,bottom])=>
    x*300>=left&&x*300<=right&&y*210>=top&&y*210<bottom);
  Q.notePrint=n=>{
    if(S.guest||practice||here().id!=='l62')return;
    const f=lensFlags();
    if(n===0)f.fixedLatch=true;
    if(n===1)f.fixedBoard=true;
    if(owns(Q.printDetails,n))f.printDetail=n
  };
  function mapHTML(){
    const tokens=['B','A'].map((id,i)=>
      b('optRoll',i?'甲机短片':'乙机试印',id,'opt-camera','aria-pressed="'+(id===roll())+'"')).join('');
    const positions=Object.entries(spots).map(([id,p])=>
      b('optPlace',p.title,id,'opt-place','style="left:'+p.x+'%;top:'+p.y+'%"')).join('');
    return '<section class="opt-map" aria-label="北栈机位图">'+
      '<div class="opt-meta"><b>北栈取景图</b><small>逆光社 · 小半卷　2008.08.16</small></div>'+
      '<div class="opt-rolls">'+tokens+'<span>点选或拖放看样片</span></div>'+
      '<div class="opt-plan">'+
      '<div class="opt-floor"><canvas width="384" height="188" role="img" aria-label="上方临江，栏杆外有渡船。候船室的后窗正对着木长椅和红凳子，广播台在室内。"></canvas>'+
      positions+'<span class="opt-ghost" hidden aria-hidden="true"></span></div>'+
      '<div class="opt-inspect"><figure class="opt-finder" hidden><canvas role="img"></canvas><figcaption><span></span>'+
       b('optSwap','看试景','','opt-swap','hidden')+'</figcaption></figure>'+
      '<div class="opt-result" role="status"></div></div></div>'+
      '<div class="opt-ties"'+(positionOK()?'':' hidden')+'>'+a('l62',known('l62')?'重看 L62 背签':'对照 L62 背签')+a('register','查移交清册')+'</div></section>'
  }
  function imageHTML(id) {
    const blue=id==='blue';
    const call=blue?b('optCheck',known('catalog')?'重看已核封套':'拿封套和三盒带子比一比','','primary'):
      b('optFlip',here().optBack?'翻回正面':'翻看背签','','primary');
    return '<section class="opt-doc '+(blue?'opt-document':'opt-photo')+'" aria-label="'+(blue?'蓝单 26 扫描件':'L62 五寸印样')+'">'+
      '<div class="opt-toolbar">'+call+b('optLens','放大镜','','tool')+'</div>'+
      '<div class="opt-mat"><button type="button" class="opt-study" data-act="optLight" aria-describedby="opt-instructions">'+
      '<canvas class="opt-original" aria-hidden="true"></canvas><span class="opt-glass" hidden aria-hidden="true">'+
      '<canvas width="424" height="424"></canvas></span></button><div class="opt-caption"></div></div>'+
      '<div class="opt-hints" id="opt-instructions">'+Q.inputHint('点图放大，拖动镜片。','点图放大，可拖动镜片或按方向键。')+
      '也可直接选取细节。</div><div class="opt-details"></div>'+
      '<div class="opt-reading" role="status"></div>'+
      '<div class="opt-result" role="status"></div></section>'
  }
  function rollHint(){
    if(roll()==='B')return '乙机要把长椅和红凳都拍进去。架在哪儿？';
    if(roll()==='A')return '甲机要拍远处的船，避开岸边的长椅。';
    return '从哪儿能拍到长椅？点个位置试景。'
  }
  function mapText(){
    if(positionOK())return '乙机对着长椅。右边是窗扣，下沿是挡雨板。';
    return rollHint()
  }
  const views={
    window:'长椅在窗前。窗扣在右，挡雨板横过下沿。',
    rail:'朝外只有江面和船，长椅在身后。',
    desk:'这里有话筒和调音台，墙挡住了江面。'
  };
  // 单独看一个方向只见试景。机器落下才翻出样片，翻回去不会重做判断。
  function finder(el,spot,reel='',flipped=!!reel){
    const item=el.querySelector('.opt-finder');
    item.hidden=!spot;
    if(!spot)return;
    const sample=item.querySelector('canvas'),label=item.querySelector('figcaption span');
    const swap=item.querySelector('.opt-swap');
    label.hidden=!!reel;
    label.textContent=spots[spot].title;
    swap.hidden=!reel;
    if(reel){
      const name=reel==='B'?'乙机试印':'甲机短片';
      swap.dataset.val=spot;
      swap.dataset.reel=reel;
      swap.dataset.sample=String(flipped);
      swap.textContent=flipped?'看试景':'看样片';
      swap.setAttribute('aria-label',flipped?name+'，切到'+spots[spot].title+'试景':spots[spot].title+'试景，切到'+name)
    }
    if(flipped&&reel==='B'){
      printFront(sample);
      sample.setAttribute('aria-label','乙机试印。'+documents.front.label);
      return
    }
    if(flipped&&reel==='A'){
      Q.windowView(sample,'rail');
      // 甲机向上取景，栏杆留在画外。
      sample.getContext('2d').drawImage(sample,0,0,300,184,0,0,300,210);
      sample.setAttribute('aria-label','甲机短片。画面越过栏杆，只见船和江面。');
      return
    }
    if(spot==='desk'){
      const {ctx}=art(sample,300,210);
      ctx.drawImage(el.querySelector('.opt-floor canvas'),46,94,86,60,0,0,300,210)
    }else Q.windowView(sample,spot);
    sample.setAttribute('aria-label',views[spot])
  }
  function fitMap(el){
    if(!el.isConnected||!el.offsetWidth||!paper.contains(el))return;
    const rect=el.getBoundingClientRect(),view=paper.getBoundingClientRect();
    // 200% 下署名和日期会换行。先让可操作的机器、视野与回执一起入框。
    const top=rect.height>paper.clientHeight?el.querySelector('.opt-rolls').getBoundingClientRect().top:rect.top;
    if(top<view.top||rect.bottom>view.bottom)
      paper.scrollTop+=top-view.top-Math.max(0,(paper.clientHeight-rect.bottom+top)/2)
  }
  function drawMap(el,text,preview='',reel=''){
    const aim=preview||(positionOK()?'window':S.tasks.optA?'rail':'');
    station(el.querySelector('.opt-floor canvas'),aim);
    // 从背签或现场回看，已核的角度仍能翻样片。单看过试印也能拿原件比，不能据此认定机位。
    const seenPrint=aim==='window'&&positionOK()||preview&&hasRead('l62');
    const prior=aim==='rail'&&S.tasks.optA?'A':seenPrint?'B':'';
    finder(el,aim,reel||prior,!!reel);
    el.querySelectorAll('.opt-camera').forEach(btn=>{
      const active=btn.dataset.val===roll();
      btn.setAttribute('aria-pressed',String(active));
    });
    el.querySelectorAll('.opt-place').forEach(btn=>{
      const p=spots[btn.dataset.val];
      const assigned=btn.dataset.val==='window'&&positionOK()?'乙':btn.dataset.val==='rail'&&S.tasks.optA?'甲':'';
      btn.classList.toggle('opt-filled',!!assigned);
      btn.setAttribute('aria-pressed',String(btn.dataset.val===aim));
      btn.innerHTML=p.title+(assigned?'<span class="opt-at"> · '+assigned+'</span>':'');
    });
    el.querySelector('.opt-result').textContent=text||mapText();
    el.querySelector('.opt-ties').hidden=!positionOK();
    if(text||preview)fitMap(el)
  }
  function assign(el,spot){
    if(!owns(spots,spot))return;
    // 地点可先试景。只看过一个方向并不等于核实了哪台机器架在那里。
    if(!roll()){
      if(positionOK()){
        drawMap(el,spot==='window'?mapText():views[spot],spot);
        return
      }
      el.dataset.aim=spot;
      drawMap(el,views[spot]+(spot==='desk'?'换个地方试试。':'哪台拍得到？'),spot);
      return
    }
    delete el.dataset.aim;
    if(spot==='desk'||(roll()==='B'&&spot!=='window')||(roll()==='A'&&spot!=='rail')){
      const msg=spot==='desk'?'话筒在墙后。听得到船钟，拍不到江面。':
        spot==='rail'?'长椅在身后。乙机画面里的窗扣从哪儿来？':
        '挡雨板压在下沿。甲机拍的江面没有黑边。';
      drawMap(el,msg,spot,roll());
      // 本处已有随样片更新的实时回执，避免浮条继续遮住下一次落位。
      reject('optics-'+roll()+spot,'');
      return
    }
    if(roll()==='A'){
      S.tasks.optA=true;
      drawMap(el,'甲机在栏杆边。江面拍得干净，放映到第十秒就黑了。','rail','A')
    }else{
      Q.confirmLens('map');
      drawMap(el,mapText(),'window','B')
    }
    persist();badge()
  }
  function attachMap(el){
    drawMap(el);
    // 放映单在网页排版完成后才把机位图折入附页。
    requestAnimationFrame(()=>{
      if(!el.isConnected)return;
      const fold=el.closest('details');
      if(fold)fold.addEventListener('toggle',()=>{if(fold.open)fitMap(el)});
      if(!here().top&&(here().geometry||here().focusCamera))fitMap(el)
    });
    const floor=el.querySelector('.opt-floor'),ghost=el.querySelector('.opt-ghost');
    const targets=[...floor.querySelectorAll('.opt-place')];
    let active=null;
    function endDrag(){
      active=null;ghost.hidden=true;targets.forEach(t=>t.classList.remove('opt-over'))
    }
    function targetAt(event){
      const r=floor.getBoundingClientRect(),x=event.clientX-r.left,y=event.clientY-r.top;
      const outside=x<0||x>r.width||y<0||y>r.height;
      if(outside)return null;
      let hit=null,distance=Infinity;
      for(const zone of targets){
        const q=zone.getBoundingClientRect();
        const dx=Math.max(0,q.left-event.clientX,event.clientX-q.right);
        const dy=Math.max(0,q.top-event.clientY,event.clientY-q.bottom);
        const dist=Math.hypot(dx,dy);
        if(dist<distance&&dist<=Math.max(13,r.width*.064)){hit=zone;distance=dist}
      }
      return hit
    }
    for(const token of el.querySelectorAll('.opt-camera')){
      let handled=false;
      Q.dragSurface(token);
      token.onpointerdown=e=>{
        if(active||!e.isPrimary||e.button!==0)return;
        handled=false;
        token.setPointerCapture(e.pointerId);
        active={pid:e.pointerId,x:e.clientX,y:e.clientY};
      };
      token.onpointermove=e=>{
        if(!active||active.pid!==e.pointerId)return;
        if(!handled&&Math.hypot(e.clientX-active.x,e.clientY-active.y)<5)return;
        handled=true;
        ghost.hidden=false;ghost.textContent=token.textContent;
        const rect=floor.getBoundingClientRect();
        ghost.style.left=clamp(e.clientX-rect.left,ghost.offsetWidth/2+3,rect.width-ghost.offsetWidth/2-3)+'px';
        ghost.style.top=clamp(e.clientY-rect.top,-ghost.offsetHeight,rect.height)+'px';
        const target=targetAt(e);
        targets.forEach(t=>t.classList.toggle('opt-over',t===target));
      };
      token.onpointerup=e=>{
        if(!active||active.pid!==e.pointerId)return;
        const drop=handled?targetAt(e):null;
        endDrag();
        if(drop){
          here().optRoll=token.dataset.val;
          assign(el,drop.dataset.val)
        }else if(handled){
          el.querySelector('.opt-result').textContent='未落在机位上。可以再拖一次，也可以点机器、点地名。'
        }
      };
      token.onpointercancel=token.onlostpointercapture=e=>{
        if(active?.pid===e.pointerId)endDrag()
      };
      token.onclick=e=>{
        if(handled&&e.detail!==0){handled=false;e.stopPropagation();e.preventDefault()}
      };
    }
  }

  // 镜片只采样原面，照片本身的像素和来源都保留。位置按比例存回这一页的历史条目。
  function getLens(){
    const v=here().optLens;
    if(!v||v.face!==face()||!Number.isFinite(v.x)||!Number.isFinite(v.y))return null;
    return {face:v.face,x:clamp(v.x),y:clamp(v.y),detail:Number.isInteger(v.detail)?v.detail:-1}
  }
  function paintLens(el,moveOnly=false){
    const lens=getLens(),glass=el.querySelector('.opt-glass');
    const view=el.querySelector('.opt-study');
    const original=el.querySelector('.opt-original'),key=face();
    const doc=documents[key],description=el.querySelector('.opt-reading');
    const found=lens?doc.details[lens.detail]:null;
    if(!moveOnly){
      view.setAttribute('aria-pressed',String(!!lens));
      el.querySelector('[data-act=optLens]').setAttribute('aria-pressed',String(!!lens));
      el.querySelectorAll('[data-act=optDetail]').forEach(btn=>{
        btn.setAttribute('aria-pressed',String(lens?.detail===+btn.dataset.val))
      })
    }
    glass.hidden=!lens;
    if(!lens){description.textContent='';return}
    if(found){
      if(description.textContent!==found[3])description.textContent=found[3]
    }else if(!description.firstElementChild)
      description.innerHTML=Q.inputHint('拖动镜片，点「放大镜」收起。','镜片已打开。方向键移动，按 Esc 收起。');
    const {width,height}=original.getBoundingClientRect();
    if(!width||!height)return;
    // 手写的一整行在圆镜里会被切字。预设取整行，手动拖动回到圆镜。
    const row=!!found?.[4];
    glass.classList.toggle('opt-line',row);
    if(row){
      glass.style.width=Math.min(91,Math.max(38,found[4]*220/original.width))+'%';
      glass.style.aspectRatio=found[4]+' / '+found[5]
    }else{
      glass.style.width='';glass.style.aspectRatio=''
    }
    const half=glass.offsetWidth/2,hh=glass.offsetHeight/2;
    glass.style.left=clamp(lens.x*width,half,width-half)/width*100+'%';
    glass.style.top=clamp(lens.y*height,hh,height-hh)/height*100+'%';
    const canvas=glass.querySelector('canvas');
    const sw=row?found[4]:original.width*half*2/(2.65*width),sh=row?found[5]:sw;
    const cw=row?sw*2:424,ch=row?sh*2:424;
    if(cw!==canvas.width||ch!==canvas.height){canvas.width=cw;canvas.height=ch}
    const ctx=canvas.getContext('2d');
    ctx.fillStyle=key==='blue'?'#c8dfec':'#faf3df';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.imageSmoothingEnabled=key!=='front';
    ctx.drawImage(original,lens.x*original.width-sw/2,lens.y*original.height-sh/2,sw,sh,0,0,canvas.width,canvas.height);
  }
  function centerOn(el,n,observed=true){
    const d=documents[face()].details[n];
    if(!d)return;
    if(observed&&face()==='front'){
      Q.notePrint(n);
      if(n===0&&!practice&&!S.guest&&here().id==='l62')lensFlags().markedLatch=true
    }
    here().optLens={face:face(),x:d[1],y:d[2],detail:n};
    paintLens(el);
    if(observed&&!practice&&!S.guest&&here().id==='l62'){
      if(face()==='back')lensFlags().turned=true;
      QCWorld.detailCheck?.(el)
    }
    persist()
  }
  function evidence(el){
    const blue=face()==='blue';
    const result=el.querySelector('.opt-result');
    const label=blue?'2023.08.17 首次按号检索　蓝单 26 → 室内杂声 → 乙卷 B-02（后窗）':'背签记的是乙机，候船室的木窗扣也拍进去了。';
    result.textContent=known(blue?'catalog':'l62')?label:'';
  }
  function drawDoc(el){
    const key=face(),doc=documents[key];
    const canvas=el.querySelector('.opt-original'),view=el.querySelector('.opt-study');
    el.dataset.face=key;
    doc.draw(canvas);
    view.setAttribute('aria-label',doc.label+(key==='front'?' 点物件或选下方同名文字查看。':' 点击开关放大镜。'));
    el.querySelector('.opt-caption').textContent=doc.caption;
    el.querySelector('.opt-details').innerHTML=doc.details.map(([name],i)=>b('optDetail',name,i,'opt-detail')).join('');
    if(key!=='blue')el.querySelector('[data-act=optFlip]').textContent=key==='back'?'翻回正面':'翻看背签';
    paintLens(el);evidence(el);
    window.QCWorld?.traceButton?.(el,key)
  }
  function attachDoc(el){
    drawDoc(el);
    const view=el.querySelector('.opt-study');
    let active=null,moved=false;
    function pos(e){
      const {left,top,width,height}=view.getBoundingClientRect();
      return {x:clamp((e.clientX-left)/width),y:clamp((e.clientY-top)/height),face:face(),detail:-1}
    }
    Q.dragSurface(view);
    view.onpointerdown=e=>{
      if(e.button!==0||active||!e.isPrimary)return;
      moved=false;
      if(getLens()){
        active={pid:e.pointerId,x:e.clientX,y:e.clientY};
        view.setPointerCapture(e.pointerId)
      }
    };
    view.onpointermove=e=>{
      if(!active||e.pointerId!==active.pid)return;
      if(!moved&&Math.hypot(e.clientX-active.x,e.clientY-active.y)<3)return;
      const first=!moved;
      moved=true;here().optLens=pos(e);paintLens(el,!first)
    };
    view.onpointerup=view.onpointercancel=view.onlostpointercapture=e=>{
      if(e.pointerId!==active?.pid)return;
      active=null;if(moved)persist()
    };
    view.onclick=e=>{
      if(e.detail===0)return;
      e.stopPropagation();
      if(!moved){
        const point=pos(e);
        if(point.face==='front'){
          const n=Q.printTarget(point.x,point.y);
          if(n>=0){centerOn(el,n);return}
        }else if(point.face==='back'){
          const n=documents.back.details.findIndex(([,x,y,,w,h])=>Math.abs(point.x-x)*1800<=w&&Math.abs(point.y-y)*1260<=h);
          if(n>=0){centerOn(el,n);return}
        }
        here().optLens=getLens()?null:point;
        paintLens(el);persist()
      }
      moved=false
    };
    view.onkeydown=e=>{
      const shifts={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
      if(e.key==='Escape'&&getLens()){
        e.preventDefault();e.stopPropagation();here().optLens=null;paintLens(el);persist();return
      }
      if(!owns(shifts,e.key)||e.ctrlKey||e.altKey||e.metaKey)return;
      e.preventDefault();e.stopPropagation();
      const [dx,dy]=shifts[e.key],step=e.shiftKey ? .13 : .035;
      const v=getLens()||{x:.5,y:.5};
      here().optLens={face:face(),x:clamp(v.x+dx*step),y:clamp(v.y+dy*step),detail:-1};
      paintLens(el);persist()
    }
  }
  Q.modules.push({
    block(r){
      if(S.guest)return '';
      if(r.id==='show')return mapHTML();
      if(r.id==='l62'||r.id==='blue')return imageHTML(r.id);
      return ''
    },
    hydrate(root){
      root.querySelectorAll('.opt-map').forEach(attachMap);
      root.querySelectorAll('.opt-doc').forEach(attachDoc)
    },
    action(key,val,button){
      if(!key.startsWith('opt')||!button)return false;
      const el=button.closest('.opt-map,.opt-doc');
      if(!el)return false;
      switch(key){
        case 'optRoll':
          here().optRoll=val==='A'?'A':'B';
          if(el.dataset.aim){assign(el,el.dataset.aim);break}
          drawMap(el,rollHint());
          persist();break;
        case 'optPlace':assign(el,val);break;
        case 'optSwap':{
          const {reel,sample}=button.dataset;
          if(owns(spots,val)&&reel)finder(el,val,reel,sample!=='true');
          break
        }
        case 'optFlip':
          here().optBack=!here().optBack;here().optLens=null;
          if(!practice&&!S.guest)lensFlags().turned=true;
          drawDoc(el);persist();badge();break;
        case 'optCheck':
          if(here().id==='blue')QCWorld.act('catalog');
          break;
        case 'optDetail':centerOn(el,+val);el.querySelector('.opt-study').focus({preventScroll:true});break;
        case 'optLens':
        case 'optLight':
          if(getLens()){here().optLens=null;paintLens(el);persist()}
          else centerOn(el,0,false);
          if(key==='optLens')el.querySelector('.opt-study').focus({preventScroll:true});
          break;
        default:return false
      }
      return true
    }
  });
})();
