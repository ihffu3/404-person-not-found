// 只往旧页的结尾续写。回执前已发出的帖子跟原楼走，后续的回复随晨信开放。
(() => {
 'use strict';
 const dates={cs:'2023-08-18',xs:'2023-08-18',xh:'2023-08-18',ch:'2024-08-16'};
 const heads={
  cs:['三块五','报亭换玻璃，给你留了个角',
   '刚才有个小孩在我摊子上趴了半天，拿手指一路点过去。我还以为他在数船，凑近一听，数的是订书钉。\n\n你们的更正我就钉在中间。空出来那一角，送你贴点别的。','摊上今天贴了什么','玻璃上的订书钉'],
  xs:['值班员小汪','寄件底联',
   '昨晚替你封的信，回执已经夹进册子。桌上剩下一个空信封，我给它画了两道水纹，当个书签吧。\n\n报亭今早照旧开门。那边的人不知道信的事，你也用不着解释。','报亭还摆着什么','水纹书签'],
  ch:['向晚','今年的报夹还缺一角',
   '小齐另印了一份勘误，夹在新报夹上。隔着玻璃跟去年的一比，才知道旧报纸晒得有多黄。\n\n她给我留了一个空角。明早我去贴。','一年后的剪报窗','新旧两层报纸'],
  xh:['桃核','你那边也打不开吗',
   '贴到茶馆一楼时，我裁掉了半个垃圾桶。没裁的整张，早上我只私下发给过一个人。\n\n刚有人转回来一张，桶是整个的。原图附上了。我的表快六分钟，帮我对对？','茶馆里那张截图','桃核的私信附件 · 未裁原图']
 };
 const routes={cs:[],xs:[],ch:[],xh:[]};
 const notes=[];
 // 每条都有唯一楼层，按实际发帖日期入楼。不同分支互不可见。
 function post(path,page,author,time,text,links=[]){
  const id='dawn'+String(notes.length+1).padStart(2,'0');
  notes.push({id,path,page,author,at:dates[path]+' '+time,text,links});
  return id;
 }
 post('cs','hutcoin','三块五','06:26','新玻璃装好了。小铺窄，师傅说得把上头那条木头再往里推两寸。谁替我看一眼，外面读报的人还够得着不？');
 post('cs','hutcoin','老贺','06:38','够。我帮你贴报纸的时候还低了下头，把帽檐上的水全倒在自己鞋里了。');
 post('cs','hutcoin','小满杯','06:51','报亭右边够得着。左边让看报的大爷挡住了。他带了把尺子来，一条一条从头划。');
 post('cs','copies','三块五','07:01','重打了一张北栈勘误。旧纸上的「失踪」二字一层盖一层，这次我在最外面钉了块透明板。过来翻，别用指甲抠。',[['correction','透明板下面的新更正']]);
 post('cs','copies','卷边地图','07:09','我用尺子量的是英文那栏。那一层连地名也抄错了，得告诉做导览的人。');
 post('cs','copies','小满杯','07:14','原来是你。我刚才叫你大爷，你也没纠正我。');
 post('cs','copies','卷边地图','07:16','嘴里咬着四颗钉子。');
 post('cs','old','白菜帮','07:28','这张还夹在旧帖里。我把自己的相册封面换成树梢了，刚才重看，这才发现她身后那棵树还没有报亭高。');
 post('cs','old','老贺','07:43','下回就按这个角度拍树。你站在昨天那条长椅旁，我给你带把伞。',[['seek','那栋楼昨晚结了帖']]);
 post('xs','reprint','纸飞机','06:34','看这份旧新闻时，下面的「继续阅读」点不进去了。早市摊上夹着一张，一沾油，背面透过来四个字，修理雨伞。');
 post('xs','reprint','港口快讯','06:56','原站撤下了专题。这条摘报还收在本地旧刊里。今天轮我整理链接，在边上写个日子。');
 post('xs','reprint','纸飞机','07:02','谢谢。隔壁修伞摊一早才搬走，我差点又白跑一趟。');
 post('xs','ledger','小港值班员','07:15','图栏翻日子了。昨天的图另存一张，下面留个空格写它原来挂在哪儿。以后这格得留宽点。',[['now','昨天的长椅']]);
 post('xs','ledger','白菜帮','07:18','我那份还是以前的文件名。你留一格写是哪天保存的吧。');
 post('xs','ledger','小港值班员','07:27','行，分两行，挂上去一行，取下来一行。');
 post('xs','retire','九号窗','07:44','库房要拿走话筒架。孩子在底盘缝里抠出一片透明的东西，夹在借书证里带回去了。');
 post('xs','retire','照相丁','07:47','透明胶片头。留着当书签吧，书碰了水也不会洇。');
 post('xh','rumor','水塔下','08:01','我看到两个人都发了这张图，连右上角的钟都指在七点三十六。约好了一起按快门吗？');
 post('xh','rumor','桃核','08:02','我那台表快六分钟。早上照着它往楼下跑，刚好赶上车。谁也调成这样？');
 post('xh','rumor','三号机','08:08','桶盖上头那颗白点，是我修显示器时碰掉的一小块漆？');
 post('xh','rumor','水塔下','08:09','你拿指甲抠一下。屏幕上的漆能跟着我转过来？');
 post('xh','rumor','桃核','08:13','我贴到一楼之前，把右边裁掉了一截。刚才转到我这儿的那张，垃圾桶怎么是整个的？');
 post('xh','migrate','重楼','08:17','早上收到三封问旧主页的信。三封里附的图，连开着的纸牌局都一样，红桃七还没收上去。',[['rumor','茶馆里也在问']]);
 post('xh','migrate','三号机','08:19','楼下把标题换了，说那天停船以后，全城电脑上的表都快了六分钟。');
 post('xh','rumor','桃核','08:28','等等，「全城」是谁添的？我这儿就一台。');
 post('xh','rumor','蚊香卷','08:37','刚从上游码头过来，茶店门口已经有人在对表了。');
 post('ch','reprint','港口快讯','17:42','补记。原刊已经更正，我们在摘报下也补上出处。报纸边上窄，麻烦把订书针往上挪一点。',[['correction','北栈勘误']]);
 post('ch','reprint','咸水阿芳','17:53','挪了。今天头一锅面起得早，我让等面的人帮忙扶了一下梯子。');
 post('ch','reprint','卷边地图','17:56','你家那张旧补条短了一截，最下面那个「更」字正好掉在窗框上了。');
 post('ch','reprint','咸水阿芳','17:59','那我把价目表再往旁边挪。');
 post('ch','hutcoin','三块五','18:10','新报亭装两层玻璃，后面那层留给去年的纸。老贺，你带相机来，我往上抬的时候没手拍。');
 post('ch','hutcoin','老贺','18:14','这就来。别擦玻璃，树影也拍一张。');
 post('ch','errata','向晚','20:25','第 42 条在新报夹里装了两次。一次按登报日，一次按读者来信日。两张角上都写了同一个号。',[['copies','旧报亭的剪报窗']]);
 post('ch','errata','三块五','20:33','看见了。我把那句话改过来了，楼主今天也回来了一趟。',[['seek','回原帖']]);
 // 新楼接在旧编号之后，再按发帖时间插回茶馆。老书签仍能按原楼号打开。
 const corner=post('xh','rumor','水塔下','08:06','我把一楼右下角放大了。桶盖上头那颗白点，你们看得见吗？');
 for(const n of [...notes].sort((a,b)=>a.at.localeCompare(b.at))){
  const {page,author,at,text,id,path,links}=n;
  const early=page==='rumor'&&at<=fixedTimes.xh;
  if(!early)routes[path].push(id);
  Q.reply(page,author,at,text,{id,links,...(early?{}:{afterMail:path})});
 }
 for(const [path,details] of Object.entries(heads)){
  const [from,subject,body,start]=details;
  const ids=routes[path];
  const title={cs:'玻璃板下那一排钉子',xs:'图栏的两行新日期',ch:'三块五的新报夹',xh:'站务收到的三封信'}[path];
  const last={cs:'图床上老贺的回帖',xs:'照相丁的水纹书签',ch:'三块五在勘误栏的回帖',xh:'蚊香卷的茶馆回帖'}[path];
  letters['dawn'+path]=[from,subject,body,[[ids[0],start],[ids[path==='xh'||path==='ch'?4:3],title],[ids.at(-1),last]]];
 }
 const branch=()=>owns(heads,S.ending)?S.ending:'';
 const opened=()=>!!branch()&&S.tasks.dawn===branch();
 // 暂存的两张交班回执已经跨日。后续信只负责解锁夹页，不能让时钟等到第二封信才翻日历。
 Q.playerStamp=()=>branch()?fixedTimes[(opened()?'dawn':'')+branch()]:'';
 Q.playerDay=()=>Q.playerStamp().slice(0,10)||'2023-08-17';
 Q.nextLetterTime=e=>e==='ch'?'十分钟后':e==='xh'?'四十分钟后':'隔天早上';
 Q.recordedDay=value=>value===dates.cs||value===dates.ch?value:'2023-08-17';
 const morning=()=>Q.playerDay()===dates.cs;
 Q.morningSky=morning;
 function next(e){
  if(!e||S.guest)return '';
  const seen=opened(),when=seen?fixedTimes['dawn'+e]:Q.nextLetterTime(e);
  if(!seen&&!S.read.includes(e)&&received(e))return `<div class="dawn-envelope" data-mail-first>
   <span><b>${esc(letters[e][0])}</b> <time>${letterTime(e)}</time> ${e[1]==='s'?'<span>回看交班当晚</span>':''}<span>交班回执</span></span>
   ${b('mail','拆开回执',e,'primary')}${b('dawnRead','跳至'+when+'的信','','jump')}</div>`;
  return `<div class="dawn-envelope"><span><b>${when}</b>　${seen?esc(heads[e][1]):letterTime('dawn'+e)+'　新信'}</span>${b('dawnRead',seen?'重读来信':'读下一封信','',seen?'jump':'primary')}${seen?a(routes[e][0],heads[e][3]):''}</div>`
 }
 Q.refreshDawn=()=>{
  const el=paper.querySelector('[data-mail-first]');
  if(el&&branch())el.outerHTML=next(branch())
 };
 function envelope(c,e){
  const {box,line,dot,poly,pt}=art(c,190,66);
  const ink='#4f4058',sugar='#ffefc5',red='#a84444';
  box(0,0,190,66,'#9e6875');
  for(let i=0;i<67;i+=8){box(0,i,190,1,'#5f384f');line(11*i%167,i+2,40+i*13%167,i+3,'#bc7c77')}
  box(11,10,162,53,ink);box(8,7,162,53,sugar);
  for(let x=8;x<162;x+=13)for(const y of [7,57])poly(x%2?red:'#5e81ad',[x,y+3,x+3,y,x+10,y,x+7,y+3]);
  for(let x=16;x<75;x+=10){box(x,15,8,9,red);box(x+1,16,6,7,sugar)}
  for(let i=0;i<2;i++){box(23,33+i*13,74,1,'#cb9472');box(24,29+i*13,19+i*22,2,'#766270');box(45+i*22,29+i*13,7+i*15,2,'#766270')}
  if(e==='xs'){
   box(106,4,42,60,'#3d426a');box(108,3,39,60,'#bcf0e4');
   for(const y of [23,30,49,56])for(let j=0;j<4;j++){
    const x=109+j*9;
    line(x,y,x+4,y-2,'#3c77a0',2);line(x+4,y-2,x+8,y,'#3c77a0',2)
   }
   poly('#bc593f',[111,37,144,37,138,43,116,43]);box(117,31,16,5,sugar);box(124,26,3,6,ink);
   dot(127,9,3,3,'#386377');line(127,9,148,2,red,2);line(127,9,150,14,red,2)
  }else{
   for(const [dx,dy,col] of [[106,13,'#b98669'],[110,8,'#d9b47d'],[115,5,e==='cs'?'#d6f4ef':'#fff9d7']]){
    box(dx,dy,59,49,ink);box(dx+1,dy+1,57,47,col);
   }
   box(119,9,50,3,red);box(119,14,50,1,red);box(120,19,19,15,'#78adbe');
   dot(134,23,2,2,'#ffe6ad');poly('#3f6973',[120,34,120,28,125,24,137,33]);
   for(let i=0;i<5;i++)box(142,19+3*i,i===4?17:25,1,ink);
   for(let i=0;i<4;i++)box(120,37+3*i,i===3?28:46,1,ink);
   if(e==='cs'){
    for(let x=114;x<168;x+=12){box(x,5,7,3,ink);box(x+1,5,5,1,'white');pt(x+5,6,'#b5d3eb')}
    line(109,10,141,50,'#fff9',3);line(116,10,148,50,'#fff9')
   }else{box(151,31,26,25,'#c65049');box(153,33,22,21,'#ffe9c4');box(156,37,16,2,red);box(156,42,17,2,red);box(156,47,8,2,red)}
  }
 }
 Q.modules.push({
  allowed:r=>!r.afterMail||opened()&&r.afterMail===branch(),
  block(r){
   if(branch()!=='xh')return '';
   if(r.id==='rumor')return `<figure class="tea-post">
    <canvas data-tea-shot="post" width="214" height="144" role="img" aria-label="一楼公开裁图。404 此人不存在，右上角是 07:36，纸牌露出红桃七，右边只剩半个垃圾桶。"></canvas>
    <figcaption>茶馆附件 · 404 裁图</figcaption></figure>`;
   if(r.id===corner&&opened())return `<figure class="tea-post tea-corner">
    <canvas data-tea-shot="corner" width="40" height="48" role="img" aria-label="一楼裁图的右下角。半个桶盖上头有颗白点。"></canvas>
    <figcaption>一楼右下角　·　局部放大</figcaption></figure>`;
   return ''
  },
  visit(){return next(branch())},
  letter(id){
   const e=branch();
   if(id===e)return next(e);
   if(!S.guest&&e==='xh'&&opened()&&id==='dawnxh')return `<div class="dawn-after tea-letter">
    <canvas data-envelope="xh" data-tea-shot="letter" width="232" height="144" role="img" aria-label="桃核附在私信里的整图。404 此人不存在，右上角是 07:36，纸牌露出红桃七，右边的垃圾桶完整。"></canvas>
    <span>${heads.xh[4]}<br>${b('notebook','交班后去哪儿 ↗','','jump')}</span></div>`;
   if(!S.guest&&opened()&&id==='dawn'+e)return '<div class="dawn-after"><canvas data-envelope="'+e+'" width="190" height="66" role="img" aria-label="'+heads[e][4]+'"></canvas><span>'+dates[e]+'<br>'+heads[e][4]+'<br>'+b('notebook','交班后去哪儿 ↗','','jump')+'</span></div>';
   return ''
  },
  hydrate(el){
   for(const c of el.querySelectorAll('[data-envelope]:not([data-tea-shot])'))envelope(c,c.dataset.envelope);
   for(const c of el.querySelectorAll('[data-tea-shot]'))Q.drawTeaImage(c,c.dataset.teaShot)
  },
  tail(p){
   const e=branch();
   if(!opened()||S.guest)return '';
   const here=routes[e].filter(id=>R[id].page===p.id);
   if(!here.length)return '';
   const nextId=routes[e][routes[e].indexOf(here.at(-1))+1];
   return `<div class="dawn-envelope"><span>${dates[e]}　回信夹页</span>${nextId?a(nextId,'接着看「'+P[R[nextId].page].title+'」'):a('correction','回周年页') }${b('mail','翻出信封','dawn'+e)}</div>`
  },
  action(key){
   if(key!=='dawnRead')return false;
   const e=branch();if(!e||S.guest)return true;
   S.tasks.dawn=e;deliver('dawn'+e);wallpaper();refresh();openMail('dawn'+e);return true
  },
  clock(){
   const el=$('clock').querySelector('span');
   if(el)el.textContent=Q.playerDay();
   const want=morning()?'sun':'moon',ico=$('clock').querySelector('.ico,[data-ico]');
   if(ico&&ico.dataset.skyIco!==want){
    const next=jewel(want);next.dataset.skyIco=want;ico.replaceWith(next)
   }
  }
 });
})();
