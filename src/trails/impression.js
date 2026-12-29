// 照相馆的六联试色样。六块都从同一张留底裁出，纪念条使用玩家自己的投稿。
// 试色背印能证明图栏当晚的内容，仍须另查交接簿才能核准换图。
(() => {
 'use strict';
 const page=(...v)=>Q.page(...v), say=(...v)=>Q.reply(...v);
 Q.people['斜口刀']={id:'imprDesk',ico:'image',online:'收柜以后，手洗干净了才开机',hobby:'配纸色，拼旧画，养一盆脾气极大的文竹',sig:'印一张送你，别在正面写字。',friends:['照相丁','老贺','纸飞机','小港值班员'],avatars:['2008 裁纸刀头','2010 文竹坐小船','2019 六张脸的窗户','2023 沾红墨的指头']};
 page('imprDesk','home','门外头那几张都是我的','斜口刀','2008-08-15 12:26',
  '丁叔嫌我裁相纸一边肥一边瘦，找了个手指头粗的废纸卷让我练。今天起，门外那架子我管。谁家小孩再来拿试色条玩，喊我一声。',{skin:'sea',tags:'照相馆 配色 裁纸 文竹',links:[['hutding','师傅的晒片架']]});
 say('imprDesk','照相丁','2008-08-15 13:00','没个准头！刚才一个来洗护照相的，人好好的，出去耳朵少半拉。');
 say('imprDesk','斜口刀','2008-08-15 13:32','耳朵是他自己往后一缩的。没拿走，重拍了。');
 say('imprDesk','纸飞机','2008-08-15 15:20','那让小孩来裁啊。分一人一把小剪子，一人一角，夜里你拼回去。');
 say('imprDesk','斜口刀','2008-08-17 16:53','这下好，来的是六个。我说只许拿同一张。隔壁老奶奶端了六只碗过来。',[['imprGame','他们怎么分']]);
 say('imprDesk','纸飞机','2010-01-09 12:16','文竹怎么种到汤碗里去了？');
 say('imprDesk','斜口刀','2010-01-10 17:19','昨天找东西垫窗框，大碗一撤，风呼啦一下，把盆吹碎了。现在长得好得很。');
 say('imprDesk','照相丁','2019-03-03 12:16','好得很。它拿我的门铃当架子，又有一截伸到外头去了。');

 page('imprRun','pic','散客试印 · 玻璃上的六个方窗','斜口刀','2008-08-16 20:25',
  '八点多刚学会一张纸试六种颜色。网上找了张能看见江面的，水面印紫了，师傅不让交。重出一张，谁敢说哪格的水最像今天的？',
  {tags:'照相馆 试印条 试色纸 对色 相纸 六格 试映条',detail:'柜台便笺　20:23 出样，桌灯下看一遍，拿到门外再看一遍。印的时候叫我别把背字压了。以后重印先认机器印在背面的那行小字。',links:[['imprDesk','柜台学徒'],['photo-4','师傅还想要大图']]});
 say('imprRun','小光圈','2008-08-16 20:36','江水本来就紫。你往站牌上看，字是白的，傍晚亮灯前，底子很蓝。');
 say('imprRun','斜口刀','2008-08-16 20:42','我上过一次船，牌子有这么蓝吗？师傅帮我挪了两个数，现在船顶没那么黄。');
 say('imprRun','照相丁','2008-08-16 21:12','小字留了吧。楼上的，往后坐小港那面过去看灯，跟站底下仰脖子看，真有点不一样。');
 say('imprRun','老贺','2008-08-16 22:03','明天有空你印一张整的给我看看。用盘上的。网上这点大洗出来像麻袋。',[['photo','我刚贴的']]);
 say('imprRun','斜口刀','2008-08-17 16:49','整的一早交丁叔了。昨天那张试的现在每格背后都有字，大得要命。',[['imprGame','看小孩写的']]);

 page('imprGame','home','从谁脑袋顶上开过去了','斜口刀','2008-08-17 16:38',
  '六个小孩，一个拿一格，转身给纸背上写了自己的姓。抓到船头的说船开在树上。拿了另半条船的咬定它开在人脑袋顶上。',
  {skin:'sea',tags:'拼图 六张 照相馆',links:[['imprRun','昨天试过色的那张']]});
 say('imprGame','纸飞机','2008-08-17 16:56','最右列那两块好分，一人看头，一人看脚。');
 say('imprGame','斜口刀','2008-08-17 17:10','拿着灯柱那位把纸翻了个个儿，说电线是路。把他外婆气得。');
 say('imprGame','老贺','2008-08-17 17:17','拿铅笔圈过没有？那张留给我，周二搭车带来。');
 say('imprGame','斜口刀','2008-08-17 17:21','晚了。给他们外婆拿去夹在花窗里了。');
 say('imprGame','斜口刀','2019-02-24 08:48','我去取了，花窗在新房里没用上，给我当了半天车窗。',[['imprPane','今天搬窗']]);

 page('imprBag','press','蓝格纸袋收到了，谢谢丁师傅','晚报资料组','2008-08-17 11:45',
  '今早落在柜台，刚取回来。两张回程票各剩一半，背面两截圆戳刚好拼得上。一截有圆眼，一截沾着卖甜糕的白粉。都给压平了。',
  {tags:'回程票 纸袋 折断 夹层 夜班',links:[['offline-1','找纸袋的那一楼'],['imprRun','店里的试色样']]});
 say('imprBag','照相丁','2008-08-17 12:06','跟我说什么谢，您走了小工问了好几遍，这半截票也能坐船？');
 say('imprBag','晚报资料组','2008-08-17 12:20','不能。可单拿一张回去只给报一趟钱，昨天明明跑了两趟。幸好售票的把两张搁一块盖了章。');
 say('imprBag','斜口刀','2008-08-17 12:38','白粉不是糖糕……丁叔找票找得一手汗，往指头上敲了两下滑石粉。');
 say('imprBag','晚报资料组','2008-08-17 12:53','那我就不惦记这家糕了。饭盒里的馒头一点没动。');
 say('imprBag','照相丁','2008-08-17 13:11','口袋里还有一截干净的小白边吧？想记图号的，免得你们明天取错。');
 say('imprBag','晚报资料组','2008-08-17 13:39','摸着了，夹层里还有个小夹层。写着“二十三分，六格”。');

 page('imprPane','pic','旧花窗被我抱上了公共汽车','斜口刀','2019-02-24 08:43',
  '搬家搬出十年前的窗，连框抱走。车上小朋友盯着看了一路，问我那六格里怎么有两家都姓郝。纸片夹在玻璃背后，顺序全乱了。',
  {tags:'搬家 公交车 车窗 花窗 拼图',links:[['imprGame','那一年他们在门口写姓']]});
 say('imprPane','纸飞机','2019-02-24 09:14','六格里两个郝。有个穿开裆裤的小不点写不来，他哥帮他写了。');
 say('imprPane','斜口刀','2019-02-24 09:47','你也在？');
 say('imprPane','纸飞机','2019-02-24 10:06','我跟他们外婆去借的碗，从店门口一个个收回来的。少一只白底小红鱼的。');
 say('imprPane','照相丁','2019-02-24 10:26','你把我徒弟那盆文竹翻过来看看。');
 say('imprPane','斜口刀','2019-02-24 10:43','我赔一只吧，这棵带土起不来。');
 say('imprPane','纸飞机','2019-02-24 11:17','开到头顶了？下回来你店里拍照，我就在它底下站着。');
 say('imprPane','小港值班员','2023-08-16 16:18','有空把六块拿到楼上来扫。旧字别抹，孩子的姓贴个白条就行。',[['imprReturn','收件处']]);

 page('imprReturn','room','照片收件处 · 不用揭下玻璃纸','小港值班员','2023-08-16 11:21',
  '原件可以带走，扫正反两面。隔着玻璃的，边沿撕不开就别撕。有孩子写过名字的，带几段干净的小白条来，我们备的快用光了。',
  {tags:'照片征集 扫描 老相片 六格',links:[['help','贴图和存图'],['terms','另收电影吗']]});
 say('imprReturn','斜口刀','2023-08-16 16:24','我这边是从反面能摸到纸。磨了几下还掉粉，要不一块块的来？',[['imprPane','公交车上的一扇窗']]);
 say('imprReturn','小港值班员','2023-08-16 16:36','成。我们有六个小袋，每拿出来一张就搁一个袋子。夹子千万别夹相片。');
 say('imprReturn','斜口刀','2023-08-16 17:25','扫好了。跟当年一样，一人一份。还有个当年没来的想要。');
 say('imprReturn','老贺','2023-08-16 18:04','到底给不给啊，问你要了十五年了。');
 say('imprReturn','斜口刀','2023-08-17 09:51','给！组了一张双面的小条子，都是那盏灯。',[['imprLight','把六格放上来']]);

 page('imprLight','pic','请把六格按回旧花窗','斜口刀','2023-08-17 09:43',
  '丁叔教过我，收错顺序的样片先搁灯箱上。电线要接起来，长椅也要。底下有一排小字，等拼齐了，翻过来看。',
  {tags:'试色条 试印条 试色纸 花窗 花窗拼图 拼图 六格 六格拼图 胶片 底印 背印 照相馆 拼照片 六个方窗 蓝格纸袋 式色条 试色挑',links:[['imprPane','谁带回来的'],['imprRun','当时的试印说明'],['imprBag','纸袋上记了几分']]});
 say('imprLight','照相丁','2023-08-17 09:53','你给我的纸条有红票。柜台上那张票都没一张，倒有条船，怎么回事？');
 say('imprLight','斜口刀','2023-08-17 09:55','给您的是夹层，背靠背贴的。先认机器印的小字。您不也这么教我？');
 say('imprLight','老贺','2023-08-17 10:12','小丁拿来的，里头就一张。另一张贴他车前面了。');
 say('imprLight','照相丁','2023-08-17 10:15','我也要看啊。十五年，徒弟总算把边子裁齐了一回。');

 for(const [id,to,name] of [
  ['offline-1','imprBag','纸袋领回去了吗'],['help','imprLight','旧图拆成六格怎么办'],
  ['now','imprLight','拼旧样 · 2008 年六格试印'],['hutding','imprDesk','隔壁柜台的小徒弟'],
  ['photo-4','imprRun','丁叔店里试过的那张'],['imprDesk','imprReturn','交旧相片的地方'],
  ['imprRun','imprLight','扫回来的六块相纸'],['imprBag','imprLight','去对试样背印']
 ])(Q.more[id]??=[]).push([to,name]);

 const first=[4,0,2,1,5,3], spots=['左上','中上','右上','左下','中下','右下'];
 const notes=['北栈牌和树梢','一行鸟、船舱和落日','亮着的路灯、黄雨衣的头顶','树根、牌柱和长椅左扶手','船底、长椅和右扶手','红凳、雨衣下摆和两只脚'];
 // 三份图床材料各有自己的缩略图，放大的旧窗沿用同一份画稿。
 const inks=['#cb414955','#2e879d44','#ed971558','#a55eaa55','#536cb84d','#fff5bd11'];
 const captions=['红墨深，路灯像印泥。','青墨重，天边一线橙快没了。','黄得连站牌的字也旧了一岁。','这水有点像碗酸梅汤。','江水正好，可惜长椅蓝了。','丁师傅留的那张，三色都收了收。'];
 for(const id of ['imprRun','imprPane','imprLight'])Q.covers[id]=()=>Q.coverCanvas('data-impression="'+id+'"',288,142);
 function draw(c){
  const id=c.dataset.impression,{ctx,box,pt,line,poly,dot,grad}=art(c,288,142);
  const ink='#332843',wood='#894d44',glint='#f7bd87',cream='#ffeecc',mint='#bfe5ca';
  if(id==='imprGame'){
   // 花窗是三列两排。只把说到的两块翻正，纸背上的姓和柜台试样一样遮好。
   box(0,0,288,142,ink);
   for(let i=0;i<6;i++){
    const col=i%3,row=Math.floor(i/3),x=6+col*93,y=7+row*65;
    box(x+2,y+3,89,60,wood);box(x,y,89,60,cream);
    if(col===2){
     ctx.drawImage(imgSets.old,288,row*91,144,91,x+2,y+2,85,56);
    }else{
     box(x+3,y+3,83,54,'#f5ddae');box(x+6,y+46,76,1,'#cd9d7a');
     for(let k=0;k<7;k++)box(x+8+10*k,y+51,k%3===0?6:3,1,'#c89b76');
     const pen=['#705772','#5b6894','#664e6b','#926358'][row*2+col];
     const left=x+17+row*10+col*11,top=y+13+col*4;
     line(left,top+8,left+18,top+1,pen,2);
     line(left+9,top+1,left+5+row*9,top+23,pen,2);
     line(left+4,top+16,left+18,top+11+col*5,pen,2);
     line(left+17,top+3,left+22,top+22,pen,2);
     line(left+21,top+21,left+30-col*4,top+17-row*5,pen,2);
     box(x+11,y+19,65,19,'#b49470');
     box(x+9,y+18,66,18,['#fff4cf','#dbede7','#e7dded','#fce3d1'][row*2+col]);
     box(x+28,y-3,34,8,'#f9df99bb')
    }
   }
   return
  }
  if(id==='imprRun'){
   box(0,0,288,142,ink);
   for(let i=0;i<6;i++){
    const x=i%3*94+5,y=i<3?5:73;
    box(x,y,90,64,cream);ctx.drawImage(imgSets.old,28,28,276,124,x+3,y+3,84,47);box(x+3,y+3,84,47,inks[i]);
    for(let j=0;j<=i;j++)box(x+6+j*6,y+54,4,5,wood);
    for(let j=0;j<4;j++)box(x+60+j*6,y+54,5,5,['#38a4ce','#e13580','#ffd325',ink][j])
   }
   return
  }
  // 扶手，站牌和树荫从旧窗两边露出来。
  grad(0,79,'#70a1d3','#f3cbb0','#ffe6aa');
  for(let n=0;n<14;n++){
   const x=n*22,y=33+n*7%38;
   box(x,y,20,99,'#a09cbd');box(x+14,y,7,88,'#817da1');
   for(let j=0;j<6;j++)box(x+2,y+4+j*8,8,4,j%3===0?'#efe5ce':'#635e8b')
  }
  box(0,83,288,29,'#5c7186');
  for(let n=0;n<13;n++){
   const x=n*29-7;
   box(x,59,4,45,wood);dot(x,59,19,16,'#467681');dot(x+3,50,13,13,'#71a67e');dot(x+9,48,8,8,'#a4c781')
  }
  box(0,0,288,14,ink);box(0,9,288,7,'#7c676b');box(0,12,288,2,glint);
  box(0,99,288,49,ink);box(0,101,288,5,'#b1afba');box(0,102,288,1,cream);
  box(29,0,8,106,ink);box(31,0,3,102,'#807989');box(241,0,11,142,ink);box(243,0,6,142,'#d9823c');box(244,0,2,142,'#ffcd69');
  for(const x of [13,264]){box(x-3,6,6,26,wood);line(x-7,42,x+7,42,ink,3);line(x-7,42,x,28,ink,3);line(x,28,x+7,42,ink,3)}
  const sheet=id==='imprLight',x0=sheet?4:47,y0=sheet?5:21,tw=sheet?94:61,th=sheet?66:48;
  box(x0-4,y0-5,tw*3+9,th*2+12,ink);box(x0-3,y0-4,tw*3+6,th*2+9,wood);
  box(x0-2,y0-4,tw*3+5,2,glint);box(x0-3,y0-1,tw*3+6,th*2+3,cream);
  first.forEach((t,i)=>{
   const x=x0+i%3*tw,y=y0+Math.floor(i/3)*th;
   ctx.drawImage(imgSets.old,t%3*144,Math.floor(t/3)*91,144,91,x+1,y+1,tw-2,th-2);
   box(x,y,tw,1,wood);box(x,y,1,th,wood);box(x+tw-1,y,1,th,ink);
   if(!sheet){box(x+1,y+1,tw-2,th-2,'#ecc66b31');poly('#fff5ce4d',[x+4,y+th-1,x+23,y+2,x+33,y+2,x+14,y+th-1])}
  });
  if(!sheet){
   for(const x of [48,206]){
    box(x-8,117,30,25,ink);box(x-6,120,26,22,'#6873a0');box(x-6,123,26,3,mint);
    for(let j=0;j<3;j++){const y=105-j%2*3;box(x+j*6,y,7,18,ink);box(x+1+j*6,y+1,5,15,'#eda381');box(x+2+j*6,y+2,3,4,cream)}
   }
   for(let j=0;j<5;j++)pt(72+j*5,120,glint);
  }
 }
 // 旧帖展示的是当年拍下来的试印。去灯箱只借出六张相纸，不碰现有的排列和背印。
 function preview(picture){
  const borrow=S.shot&&!S.guest&&!practice&&!here().viewOnly&&!here().missing&&pageAllowed(R.imprLight);
  const d=state(),started=d.pick>=0||d.grid.some((n,i)=>n!==first[i]);
  const label=d.done?'回灯箱看试样':started?'回灯箱接着拼':'借到灯箱拼';
  const bar=`<span class="imprEdge">2008 · 试印预览${borrow?'<strong>2023 · '+label+'　↗</strong>':''}</span>`;
  return borrow?`<button type="button" data-go="imprLight" class="imprPreview">${bar}${picture}</button>`:
   `<span class="imprPreview">${bar}${picture}</span>`
 }
 function sample(){
  const n=Number.isInteger(here().imprInk)&&inks[here().imprInk]?here().imprInk:5;
  return `<aside class="imprCard"><b>关灯试色　·　选一张看站牌</b><div class="imprSamples">${inks.map((_,i)=>`<button type="button" data-act="imprInk" data-val="${i}" aria-pressed="${i===n}" aria-label="试色纸 ${i+1}"><canvas data-impr-swatch="${i}" width="108" height="58" aria-hidden="true"></canvas>${i+1}</button>`).join('')}</div>
   ${preview(`<span class="imprLab">${pic(true)}<i style="background:${inks[n]}"></i></span>`)}
   <span role="status">${n+1} 号　${captions[n]}</span></aside>`
 }
 function state(){
  const s=S.tasks.impr||{}, valid=Array.isArray(s.grid)&&s.grid.length===6&&s.grid.every(n=>Number.isInteger(n)&&n>=0&&n<6)&&new Set(s.grid).size===6;
  return {grid:valid?s.grid.slice():first.slice(),pick:Number.isInteger(s.pick)&&s.pick>=0&&s.pick<6?s.pick:-1,
   marks:!!s.marks, done:!!s.done,flip:!!s.flip,recent:!!s.recent}
 }
 const straight=d=>d.grid.every((n,i)=>i===n);
 function doubles(d){
  const recent=d.recent, side=recent?(S.side==='L'?'左端':'右端')+'放着张红票':'有船，柜台第一次试印';
  return `<div class="imprCard"><b>小港照相　·　同一盏灯</b>
  ${pic(!recent)}<div class="imprStamp"><span>${recent?'2023.08.16':'2008.08.16'}　${side}</span>
  ${b('imprTurn',recent?'翻到 2008 年':'翻到 2023 年','', 'tool')}</div></div>`
 }
 function tray(d){
  const done=straight(d),total=d.grid.reduce((n,t,i)=>n+(t===i?1:0),0);
  if(d.flip&&d.done)return `<aside class="imprFrame">
  <div class="imprTag">小港照相馆　柜台试样 06<br><b>2008-08-16　20:23</b>
  <br>图栏　/beizhan/today.jpg<br>逆光社 · 北栈组　　　红 ↓ 2<br><small>原纸上的名字已遮。图像取自当时的图栏。</small></div>
  <div class="choices">${b('imprFlip','翻回正面') }${a('ledger','对一对图栏交接簿','primary')}${b('imprClip','夹起背印和整张图')}</div>
  <p>斜口刀把 2023.08.16 的重拍照，夹在这张旧试印背后。</p>${doubles(d)}
  <div class="choices">${a('now','看重拍组的投稿')}${a('offline-1','回蓝格纸袋那一楼')}</div></aside>`;
  const label=done?'电线接上了，椅子也是整的。':d.pick>=0?'拿起了'+spots[d.pick]+'那块。再选一格对调，点原处可以放下。':Q.inputHint('点两格换位置。','点两格换位置，或用 Tab 选格、回车交换。');
  return `<aside class="imprFrame">
   <div class="imprToday">2023.08.17　斜口刀的灯箱</div>
   <div class="imprStamp"><b>2008 · 柜台试印</b><span>${total} / 6　到位</span></div>
   <div class="imprTiles ${done?'whole':''}">${d.grid.map((t,i)=>`<button type="button" data-act="imprPick" data-val="${i}" aria-pressed="${d.pick===i}" aria-label="${spots[i]}，${notes[t]}${d.marks?'，应在'+spots[t]:''}"><canvas width="144" height="91" data-impr="${t}" aria-hidden="true"></canvas>${d.marks?`<span>${spots[t]}</span>`:''}</button>`).join('')}</div>
   <div role="status">${label}</div>
   <div class="choices">${done?b('imprFlip','翻看背印','','primary'):b('imprMark',d.marks?'收起纸角标记':'借丁叔的纸角标记')+b('imprAgain','照来时放好')}</div>
   </aside>`
 }
 Q.modules.push({
  visual(r){
   if(r.id==='imprGame')return '<figure class="imprChildren">'+preview('<canvas width="288" height="142" data-impression="imprGame" role="img" aria-label="三列两排相纸。左边四张背朝上，最右列两张接成搬凳子的人。"></canvas>')+'</figure>';
   if(r.id==='imprPane')return '<div class="imprCard">'+preview('<canvas width="288" height="142" data-impression="imprPane" role="img" aria-label="公交车上，两只手抱着装有六块相纸的老花窗。"></canvas>')+'</div>';
  },
  block(r){
   if(S.guest)return '';
   const id=r.id;
   const sheet=id==='imprRun'?sample():'';
   if(!['imprLight','now','offline-1','imprDesk','imprRun'].includes(id))return '';
   const d=state();
   if(id==='imprLight')return tray(d);
   if(!d.done)return sheet;
   if(id==='now')return doubles(d);
   const note=id==='offline-1'?'校对夹 · 夹层的“二十三分”对上了。有船的那一面已经拼好。':id==='imprDesk'?'柜台留言 · 又补了一份给丁叔。往后我给人印双面相，得拿回形针别住，省得他再拆。':'校对夹 · 六块相纸已归位。';
   return sheet+`<div class="rack">${note}${a('imprLight','看旧花窗')}</div>`;
  },
  hydrate(el){
   for(const c of el.querySelectorAll('[data-impression]'))draw(c);
   for(const c of el.querySelectorAll('[data-impr-swatch]')){
    const {ctx,box}=art(c,108,58);ctx.drawImage(imgSets.old,30,25,250,120,0,0,108,58);box(0,0,108,58,inks[+c.dataset.imprSwatch])
   }
   for(const c of el.querySelectorAll('[data-impr]')){
    const n=+c.dataset.impr;
    c.getContext('2d').drawImage(imgSets.old,n%3*144,Math.floor(n/3)*91,144,91,0,0,144,91)
   }
  },
  action(k,val){
   if(!k.startsWith('impr'))return false;
   if(S.guest)return true;
   const d=state();
   let focus=k;
   switch(k){
    case 'imprInk':here().imprInk=+val;break;
    case 'imprPick':{
     const j=+val;
     if(d.pick<0)d.pick=j;
     else{
      const i=d.pick;d.pick=-1;[d.grid[i],d.grid[j]]=[d.grid[j],d.grid[i]];
      if(straight(d)){d.marks=false;focus='imprFlip'}
     }
     break
    }
    case 'imprAgain':d.pick=-1;d.grid=first.slice();break;
    case 'imprMark':d.marks=!d.marks;break;
    case 'imprFlip':
     if(!straight(d))return true;
     d.done=true;d.flip=!d.flip;d.pick=-1;flag('past');break;
    case 'imprTurn':d.recent=!d.recent;break;
    case 'imprClip':
     if(d.done)clip('imprLight','小港照相馆六联试样 · 2008-08-16 20:23　/beizhan/today.jpg　逆光社 / 北栈组',{image:1});
     return true;
    default:return false;
   }
   S.tasks.impr=d;refresh();
   paper.querySelector(`[data-act="${focus}"]${focus==='imprPick'||focus==='imprInk'?'[data-val="'+val+'"]':''}`)?.focus({preventScroll:true});
   return true;
  }
 });
})();
