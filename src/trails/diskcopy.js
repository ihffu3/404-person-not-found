// 两个旧目录里各有一幅 XIAN。只操作游戏中的六张插画，保留两边文件名。
(()=>{
 'use strict';
 const A='双面胶',B='图书角',C='重楼',D='三号机',E='折角壶',F='半行字',G='空格帽',H='听花响';
 function post(id,site,title,author,at,text,board,tags,links,extra={}){
  Q.page(id,site,title,author,at,text,{board,tags,links,...extra});
  return (who,when,line,more=[])=>Q.reply(id,who,when,line,more)
 }
 (Q.more['blbAir-8']??=[]).push(['dkpTray','纸托让人从两边各照了一回']);
 (Q.more['typCopy-1']??=[]).push(['dkpMove','上回搬家，机房那两张图都留住了吗']);
 Q.echoPlace(B,t=>!!t.dkp?.done,'blbAir-8','图书角在左柜摆好了两件新展品');
 Q.echoPlace(C,t=>!!t.dkp?.done,'typCopy-1','重楼把两份同名文件分袋寄回来了');
 const clean=post('dkpClean','room','周三收拾最后一排 · 撤下来的小图要交给谁',A,'2010-03-03 20:14',
  '新桌布铺到最后一排，老师说明早发新图标。旧的我舍不得删，尤其那只罩着一把板凳的台灯，刚学电脑的时候每次都先点它。两位带盘来的同学到门口来一趟。',
  '夜校机房','机房值日 桌面图标 下课 整理旧机 软盘套',[['dkpRoom','门口那一摞空盘套'],['blbBorrow','原来有人借过那一只'],['dkpDesk','搬一趟图']]);
 clean(G,'2010-03-03 20:19','台灯先别动，右边那只拨一拨拉绳，灯罩里还有个红点。');
 clean(D,'2010-03-03 20:24','我从后门过来了，老师把盘也当饭票收了。');
 clean(A,'2010-03-03 20:27','那就从前门来。桌上两张里挑一张，把标签翻给我看。');
 clean(D,'2010-03-03 20:30','两张都写星期三。');
 clean(B,'2010-03-03 20:37','开学头一周就有两盘这么多？');
 clean(A,'2010-03-03 20:48','一早一晚。夜校分了两个班，我们扫一回地，他们再扫一回。水还是那一桶水。');

 const tray=post('dkpTray','pic','纸托的正反面都拍到了，缺了一小块',E,'2012-03-06 10:32',
  '我妈让给电台的大姐送个新的。我说人家要那张吃过的。她往里头添了个小面包，招呼我先吃。我一口咬到纸上，正好少一个角。',
  '电台送件','面包纸托 花灯 种子袋 软盘边上',[['blbAir-8','图书角想摆在软盘边上'],['dkpMove','后来和谁一起搬家'],['dkpDesk','点开那张纸托']]);
 tray(B,'2012-03-06 10:54','那我等你。对折可以，别把那片酥抖掉。');
 tray(H,'2012-03-06 11:28','我在电台门口，送进来我替你看着它。');
 tray(E,'2012-03-06 12:02','只给你看照片。');
 tray(A,'2012-03-06 12:11','片子拿来我缩一下，缺角朝左更好认。后面那层格子我也留着。');
 tray(B,'2012-03-06 13:39','正面给我，背后的格子让种子袋看一眼，说不定认得。',[['blbSeed','换过主人那只纸袋']]);
 tray(E,'2017-07-05 07:46','酥压平了。你们在网上保存的那张看起来还挺脆的。');

 const move=post('dkpMove','room','搬上网以后，一开抽屉为什么只剩五张图',D,'2017-07-04 15:44',
  '我刚在隔壁贴了两张练习图，回头一看，收件小窗又只剩一张。两张图本来在早班和晚班各自的文件夹里。到了网上，收件人那边只给开一层，问我要不要保留两个里头新的那个。',
  '机房迁移','网络硬盘 网盘 文件夹 同名图片 练习图',[['typCopy-1','重楼忙着收另一批'],['dkpBags','从晚班退回来的纸套'],['dkpDesk','替两班分开装']]);
 move(C,'2017-07-04 15:59','选“等一等”。交上来的那袋签名图我还没对完号。');
 move(D,'2017-07-04 16:11','我关掉了。原来的还在，我手心里出了一点汗。');
 move(F,'2017-07-04 17:14','名字改了，小车就找不到家。要不还是按上课的时间分开放？');
 move(A,'2017-07-04 17:39','拿我那对盘套试试，一早一晚，互相能看见，伸不进手。');
 move(B,'2017-07-04 17:50','有两张我带过来的，格子都是十二个。装了什么，用铅笔在纸上涂一格。');
 move(D,'2017-07-04 18:21','只算两张圈住的地方。盘里原来放的，谁都别动。');

 const bags=post('dkpBags','dv','桌面录像里，两张星期三往哪儿去了',A,'2017-07-05 08:20',
  '录图标搬家的时候，有人站在显示器右边取走两片纸。停在最后一格，门口那个背影是我，我又把纸带回来啦。给档案室的贴了月亮，另一张贴太阳。',
  '夜校投影','桌面录像 文件备份 盘套 太阳 月亮',[['dkpClean-4','七年前的一对星期三'],['dkpTray-4','有一张要把缺角留在左边'],['dkpDesk','照着旧盘分两袋']]);
 bags(D,'2017-07-05 08:42','你别告诉我给两盘各贴一张，里面的东西就会分成两份。');
 bags(A,'2017-07-05 08:48','早班说只负责拿盘到楼上，东西你拷。');
 bags(G,'2017-07-05 09:04','太阳和月亮，谁送那只台灯？我给它留了半张桌子。');
 bags(B,'2017-07-05 09:35','两袋谁先来都行。交齐了我再做标签。');
 bags(F,'2017-07-05 09:46','拿走柜台上一截铅笔。写着早晚的纸到时候给我。');

 const desk=post('dkpDesk','room','机房值日 · 拿两张软盘搬到网络硬盘',A,'2017-07-05 10:10',
  '挑一张盘，点文件装进去。两个同名的要分开装，每张盘能再装十二格。',
  '机房备份','软盘拷贝 软盘考贝 网络硬盘 网盘 机房值日 同名文件 复制文件 电脑搬家 老电脑 机房下课 备份练习',[['dkpMove','少的那一张'],['dkpClean','七年前机房门口'],['dkpTray','软盘边上的纸托']]);
 desk(A,'2017-07-05 10:20','也能直接把图标拖到有太阳和月亮的盘面上。贴错了再点一下拿回来。');
 desk(C,'2017-07-05 11:04','我在楼下签收。两张图要是都来了，一起拿回去。');
 desk(H,'2017-07-05 12:36','纸托上要是沾着小面包屑，替我留着。');
 desk(B,'2017-07-05 15:13','两张盘套都有胶在背面，当心别把它们贴到一块儿。');
 desk(A,'2017-07-06 08:06','墙上那张点名簿也有早晚两栏。昨天看谁把我的名字填了两回，我才擦掉一回。');
 Q.people[A]={id:'dkpRoom',ico:'pc',sig:'不着急，背纸还没揭。',online:'最后一排擦完桌子以后',hobby:'给软盘画两色标签，把夜校的图标贴到活页夹里',friends:[D,B,F,G],avatars:['2010 两张星期三','2012 缺角的面包纸托','2017 月亮盘面']};
 Q.doorbell.dkpRoom=['要给盘套留个记号吗？','把我画在星期三旁边。','好啦，画上一个小圆脑袋。早班和晚班都认得你。','dkpClean-4','那一桌两张星期三'];
 const room=post('dkpRoom','home','想多领几张空标签，最窄的那种',A,'2010-03-02 21:05',
  '明天轮到我们班值日。我负责教室最里面一排，台灯一照，软盘上支着十几片胶纸。窄一点就能把原来画过的小东西都留在旁边。',
  '最里面一排','软盘标签 清扫 夜校值日生',[['dkpClean','第二天的值日表'],['dkpBags','不写名字，改画记号'],['dkpDesk','那对新纸套']],{skin:'pixel'});
 room(G,'2010-03-02 21:19','拿我的。长短没剪，你来多早我就醒多早。');
 room(A,'2010-03-02 21:24','这还用说吗。四点半。');
 room(G,'2010-03-02 21:31','我塞门缝了。');
 room(A,'2012-03-06 20:42','今天捡到一小角带格子的纸。手里剩的几张正好贴进去。');
 room(A,'2017-07-05 17:26','笔放回来了。月亮涂到一半，太阳出来了。');

 const ink='#293051',navy='#1d426c',blue='#387fcd',mint='#5ac0bc',pale='#a7e3d7',red='#c43c56',pink='#ff846e',gold='#ffc447',wheat='#ffdd92',white='#fffde1',wood='#854837',leaf='#478e68';
 function disk({box,line,dot,poly},x,y,d){
  const col=d===1?pink:blue;
  box(x,y,26,26,ink);box(x+1,y+1,24,24,col);box(x+4,y+1,18,9,ink);box(x+5,y+1,16,8,'#bec9d5');
  box(x+15,y+2,4,6,navy);box(x+5,y+12,16,13,white);
  dot(x+13,y+18,5,5,d===1?gold:navy);
  if(d===2)dot(x+11,y+16,4,4,white);else for(let i of [-1,1])line(x+13+i*4,y+14,x+13+i*5,y+13,red);
  box(x+1,y+22,2,2,ink);box(x+23,y+22,2,2,ink);box(x+6,y+24,14,1,d===1?red:mint)
 }
 function drawTray({box,poly,line},x,y){
  poly(ink,[x-13,y-6,x+12,y-6,x+8,y+6,x-8,y+6,x-10,y+2,x-8,y-1,x-12,y-2]);
  poly(white,[x-12,y-5,x+10,y-5,x+7,y+5,x-7,y+5,x-9,y+2,x-7,y-1,x-11,y-2]);
  for(let i=-6;i<9;i+=3)line(x+i,y-4,x+Math.round(i*.66),y+4,gold,2);
  box(x+4,y-8,6,4,wood);box(x+5,y-8,4,3,gold)
 }
 Q.portrait('两张星期三',({box,line})=>{
  for(let i=0;i<2;i++){
   const x=2+i*9,y=2+i*6;
   box(x,y,20,22,ink);box(x+1,y+1,18,20,white);box(x+1,y+1,18,4,i?blue:red);
   for(let j=8;j<=16;j+=4)box(x+4,y+j,j===12?10:12,2,navy)
  }
 });
 Q.portrait('缺角的面包纸托',g=>{g.box(1,6,30,22,mint);drawTray(g,16,17)});
 Q.portrait('月亮盘面',g=>disk(g,3,3,2));
 const files=[
  ['XIAN.BMP','蓝圈',4,'早班拍的蓝线头，一端刚好落在车前灯上。'],
  ['XIAN.BMP','栏杆',6,'另一张里的栏杆之间刚好够一辆小车穿过去。'],
  ['CUP.BMP','纸托',5,'左边有个缺口。小面包起酥的那一片倒是保住了。'],
  ['LAMP.BMP','台灯',4,'柜台画的台灯，背面的小凳子刷了红漆。'],
  ['BAG.BMP','种子袋',3,'袋口的黑芝麻一直没抖干净，索性多画了两个。'],
  ['BUN.BMP','面包',2,'面包只剩两个格子大。值日生端了一桌。']
 ];

 function drawing(g,n){
  const {box,dot,star,line,poly,pt}=g;
  const bg=[pale,'#9dd8f1','#ffbda5','#525599','#7eb99f','#b3dfec'][n];
  box(0,0,96,60,bg);box(0,41,96,19,n===1?blue:n===3?wood:'#ce835e');
  if(n===1){
   dot(70,15,10,10,wheat);dot(70,15,8,8,white);
   for(let i=0;i<7;i++){box(2+i*14,27-i%2*6,13,14+i%2*6,navy);box(5+i*14,30-i%2*6,3,5,wheat)}
   for(let i=0;i<20;i++)box(i*23%96,43+i*3%15,8,1,mint);
   poly(ink,[4,59,28,36,69,36,94,59]);poly(wheat,[7,59,30,37,68,37,91,59]);
   for(let i=0;i<5;i++)box(27-5*i,39+4*i,40+i*10,1,wood);
   for(let i of [-1,1]){
    line(48+i*17,25,48+i*40,39,red,4);
    for(let j=0;j<3;j++){const x=48+i*(17+11*j);box(x-2,22+7*j,5,18+2*j,red);box(x-2,22+7*j,4,4,white)}
   }
  }else{
   for(let i=0;i<6;i++)box(0,43+i*4,96,1,wood);
   if(n===3){
    box(11,3,25,32,ink);box(13,5,21,28,navy);box(22,5,2,28,ink);
    for(let i=0;i<4;i++)star(14+(i*7)%18,8+(i*11)%22,wheat,1)
   }else for(let i=0;i<11;i++)star(5+i*23%89,4+i*13%34,white,1+i%2)
  }
  if(n===0){
   line(44,38,73,45,blue,2);box(24,45,52,6,ink);box(26,43,47,5,mint);box(59,32,14,14,ink);box(61,33,10,10,white);box(73,44,4,3,gold);
   for(const x of [34,65]){dot(x,52,5,5,ink);dot(x,52,2,2,white)}
   dot(37,27,19,18,ink);dot(37,27,17,16,blue);dot(37,27,13,12,mint);dot(37,27,10,9,navy);dot(37,27,8,7,pale);
   line(43,34,74,45,blue,2);line(23,18,30,13,white,2)
  }else if(n===2){
   g.ctx.save();g.ctx.translate(9,8);g.ctx.scale(2.6,2.6);drawTray(g,15,11);g.ctx.restore();
   for(let x of [17,25,74])dot(x,48+x%5,2,2,gold)
  }else if(n===3){
   poly('#ffb75570',[46,20,76,20,91,47,27,47]);line(39,46,50,13,ink,4);box(28,45,21,4,ink);
   dot(60,19,17,11,red);box(42,18,37,4,pink);box(43,22,36,2,white);dot(59,24,5,2,gold);line(76,21,76,35,ink);
   dot(76,36,2,2,red);box(55,37,17,4,wood);box(56,38,15,2,pink);
   for(const x of [56,68])box(x,41,3,9,red)
  }else if(n===4){
   box(23,8,51,43,ink);box(24,9,49,41,white);box(24,12,49,5,wheat);box(26,18,45,1,wood);
   line(49,45,48,29,leaf,3);dot(42,34,6,3,leaf);dot(56,30,7,4,leaf);
   dot(48,25,4,5,red);dot(48,26,2,3,gold);
   for(let x of [12,14,19,77,83])dot(x,43+x%9,2,1,ink)
  }else if(n===5){
   dot(49,41,39,14,ink);dot(49,40,38,13,white);dot(49,41,31,9,pale);
   for(let [x,y] of [[32,26],[65,26],[22,39],[50,37],[74,39]]){
    dot(x,y,13,10,wood);dot(x,y-1,12,9,gold);dot(x-3,y-5,7,3,wheat);box(x-6,y-6,2,1,white);
    line(x+2,y-8,x-1,y-2,wood);line(x+6,y-6,x+3,y-1,wood)
   }
  }
 }
 const blank=()=>({loc:[0,0,0,0,0,0],drive:1,peek:2,done:false});
 const used=(s,d)=>s.loc.reduce((sum,loc,i)=>sum+(loc===d?files[i][2]:0),0);
 Q.goodDisks=s=>!!s&&Array.isArray(s.loc)&&s.loc.length===6&&s.loc.every(p=>[0,1,2].includes(p))&&
  [1,2].includes(s.drive)&&Number.isInteger(s.peek)&&s.peek>=0&&s.peek<6&&typeof s.done==='boolean'&&
  (!s.loc[0]||s.loc[0]!==s.loc[1])&&used(s,1)<=12&&used(s,2)<=12&&(!s.done||s.loc.every(Boolean));
 const state=()=>!S.guest&&Q.goodDisks(S.tasks.dkp)?S.tasks.dkp:blank();
 const temp=new WeakMap();
 function panelInfo(){
  if(!temp.has(here()))temp.set(here(),{note:'',hint:false});
  return temp.get(here())
 }
 const names=['待拷','早班','晚班'];
 const icon=(n,drive=false)=>`<canvas aria-hidden="true" width="${drive?32:96}" height="${drive?32:60}" data-dkp="${drive?'d':''}${n}"></canvas>`;
 const key=(act,name,val='',attr='')=>b('dkp'+act,name,val,'dkp-btn',attr);
 function drive(s,d){
  const left=12-used(s,d);
  return `<button class="dkp-drive" data-act="dkpDrive" type="button" data-val="${d}" aria-pressed="${s.drive===d}">${icon(d,true)}
    <span><b>${names[d]}盘</b> <span class="dkp-left">余 ${left} 格</span><span class="dkp-meter" aria-hidden="true">${Array.from({length:12},(_,i)=>i<12-left?'<i></i>':'<i class="dkp-empty"></i>').join('')}</span></span></button>`
 }

 function panel(s){
  const v=panelInfo(),i=s.peek;
  const buttons=files.map(([name,desc,size],n)=>`<button class="dkp-file" data-act="dkp${s.done?'View':'File'}" data-val="${n}" data-place="${s.loc[n]}" type="button"
   ${!s.done?'draggable="true"':'aria-pressed="'+(i===n)+'"'}>${icon(n)}<b>${desc} ${size}格</b><code>${name}</code><small>${names[s.loc[n]]}</small></button>`).join('');
  const list=`<div class="dkp-files" role="group" aria-label="机房的六份图">${buttons}</div>`;
  if(s.done)return list+`<div class="dkp-gift">
   <strong>两盘已交 · 点文件翻看</strong><div class="dkp-photo">${icon(i)}<b>${names[s.loc[i]]}盘 · ${files[i][1]}</b></div>
   <p role="status">${files[i][3]}</p><div class="dkp-row">${a('typCopy-1','重楼的纸袋')+a('blbAir-8','看展柜')}</div></div>`;
  const count=s.loc.filter(Boolean).length,tip='同名图一边一张。把蓝圈和纸托放在一起，差几格就找多大的文件。';
  return list+`<div class="dkp-unit">
    ${drive(s,1)+drive(s,2)}
    <p class="dkp-msg" role="status">${esc(v.note||(count===6?'六张都装好了，点「交盘」。':'已选'+names[s.drive]+'盘。再点可取回。'))}</p>
    <div class="dkp-row">${key('Hint',v.hint?'收起提示':'怎么分','','aria-expanded="'+v.hint+'"')+key('Seal','交盘 '+count+'/6')}</div>
    ${v.hint?`<div class="dkp-hint">${tip}</div>`:''}
   </div>`
 }
 function block(r){
  if(r.id==='dkpDesk'&&!S.guest)return `<section class="dkp" aria-label="软盘拷贝">${panel(state())}</section>`;
  if(['dkpTray','dkpClean','dkpBags','dkpDesk'].includes(r.id)){
   const n={dkpTray:2,dkpClean:3,dkpBags:4,dkpDesk:4}[r.id];
   return `<figure class="dkp-sample">${icon(n)}<figcaption>${files[n][3]} ${r.id==='dkpDesk'?'回校对席可以试用两张盘。':a('dkpDesk','看看另外五张')}</figcaption></figure>`
  }
  if(!['blbAir-8','typCopy-1'].includes(r.id))return '';
  const s=state();if(!s.done)return '';
  const tray=r.id==='blbAir-8',d=s.loc[tray?2:0];
  return `<aside class="dkp-letter">${icon(d,true)}<div><b>${tray?'图书角':'重楼'}　·　${names[d]}盘</b>
    <p>${tray?'纸托和袋子一左一右搁好了。昨天有人贴着展柜闻了半天，隔壁早点铺在烤面包。':'写蓝圈的这一袋，压住口子寄回去。另一袋装栏杆。你瞧，这回两边都有图，我搬的签名也一张都没挨着。'}</p>${a('dkpDesk','翻六张小图')}</div></aside>`
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('canvas[data-dkp]')){
   const n=c.dataset.dkp;
   if(n[0]==='d')disk(art(c,32,32),3,3,+n[1]);
   else drawing(art(c,96,60),+n)
  }
  const root=el.matches?.('.dkp')?el:el.querySelector('.dkp');
  if(!root||!root.querySelector('[data-act=dkpFile]'))return;
  let held;
  for(const choice of root.querySelectorAll('.dkp-file')){
   choice.ondragstart=e=>{
    held=choice;e.dataTransfer.effectAllowed='copy';e.dataTransfer.setData('text/plain',files[+choice.dataset.val][0])
   };
   choice.ondragend=()=>{held=null;for(const d of root.querySelectorAll('.dkp-over'))d.classList.remove('dkp-over')}
  }
  for(const target of root.querySelectorAll('.dkp-drive')){
   target.ondragover=e=>{if(held){e.preventDefault();target.classList.add('dkp-over')}};
   target.ondragleave=()=>target.classList.remove('dkp-over');
   target.ondrop=e=>{
    if(!held)return;
    e.preventDefault();const file=held;held=null;
    action('dkpFile',file.dataset.val,file,+target.dataset.val)
   }
  }
 }
 function action(k,val,trigger,dropped=0){
  if(!k.startsWith('dkp'))return false;
  const root=trigger.closest('.dkp');
  if(!root||S.guest||here().id!=='dkpDesk')return true;
  const s=state(),v=panelInfo(),i=+val;
  let focus=`[data-act=${k}][data-val="${val}"]`;
  v.note='';
  if(s.done){
   if(k!=='dkpView'||!files[i])return true;s.peek=i
  }else if(k==='dkpDrive'&&[1,2].includes(i))s.drive=i;
  else if(k==='dkpFile'&&files[i]){
   const d=dropped||s.drive,remaining=12-used(s,d),[name,label,space]=files[i];
   if(s.loc[i]===d){
    if(dropped)v.note='已经放在'+names[d]+'盘上了。';
    else{s.loc[i]=0;v.note='取回了'+label+'，多出 '+space+' 格。'}
   }else if(files.some((f,j)=>s.loc[j]===d&&f[0]===name)){
    v.note='这张盘有同名的 '+name+'。原图保留，换一张盘试试。'
   }else if(remaining<space){
    v.note='还差 '+(space-remaining)+' 格。点同盘的文件能取回。'
   }else{
    s.loc[i]=d;s.drive=d;
    v.note=s.loc.every(Boolean)?'六张都装好了，点「交盘」。':label+'放进了'+names[d]+'盘，剩 '+(remaining-space)+' 格。'
   }
  }else if(k==='dkpHint')v.hint=!v.hint;
  else if(k==='dkpSeal'){
   const left=s.loc.filter(p=>!p).length;
   if(left)v.note='还剩 '+left+' 张没装。'+(left===6?names[s.drive]+'盘已经选中。':'找一张还放得下的盘。');
   else{s.done=true;focus='[data-act=dkpView][aria-pressed=true]'}
  }else return true;
  S.tasks.dkp=s;root.innerHTML=panel(s);hydrate(root);focusChoice(root.querySelector(focus));
  if(root.offsetHeight+6<paper.clientHeight)root.scrollIntoView({block:'nearest'});
  persist();return true
 }
 Q.modules.push({block,hydrate,action})
})();
