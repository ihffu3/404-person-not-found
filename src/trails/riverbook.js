// 芦桥的摆渡船。窗上留下擦过的手印，书封收在旧帖和阁楼里。
(()=>{
 'use strict';
 const A='半截天线',B='余一寸',C='海螺耳',D='小半卷',E='三块五',F='小鱼干爸';
 const post=(id,site,who,when,title,text,board,tags,links)=>{
  Q.page(id,site,title,who,when,text,{board,tags,links});
  return (who,date,body,refs=[])=>Q.reply(id,who,date,body,refs)
 };
 const pin=(id,dest,text)=>(Q.more[id]??=[]).push([dest,text]);
 pin('votStill-3','skfTowel','洗完布罩，船上多了盏灯');
 pin('dplRoll-1','skfEdges','背面的灯，铅笔下看得清');
 pin('votWire-7','skfType','一本印成三本，书脊怎么办');
 pin('votPoll-1','skfPier','眼镜在芦桥，带你去取');
 pin('votPlans-1','skfPage','那只扶灯的手，后来又动了一笔');
 const boat=post('skfTowel','radio',A,'2011-08-25 22:06','今晚借半小时水路，有没有坐在靠窗那一排的',
  '我爸终于肯把收音机那件布罩洗了。洗衣绳一满，夹子就不够用。日头还在江那边，他独自坐上芦桥的船，两只手压着一本书，手腕上各套一只夹子。',
  '夜渡点播室','半小时水路 坐船 乘船 芦桥 船窗 顶灯船 夹子',[['votStill-3','爸爸不敢洗的船'],['votPress','围兜怎么也洗进来了'],['skfFound','被夹走的半张票'],['skfDeck','到窗边坐']]);
 boat(C,'2011-08-25 22:16','一只夹书，一只夹手上那点布？');
 boat(A,'2011-08-25 22:24','两只都夹书。他要腾出手来，把发给大家那几张船票裁齐。');
 boat(F,'2011-08-26 05:18','我就坐在你爸边上。开船那会儿他抬起手来，灯底下有好几张小船。');
 boat(A,'2011-08-26 07:31','回来怪我，说一盏灯得打三回草稿，天都黑了。');
 boat(F,'2011-08-26 10:02','我有个小台钳给你带去。话说开到第二道闸口，他怎么倒把人家的眼镜借走了？');
 boat(A,'2011-08-26 11:11','我妈说别替他打听了，她去街上订好了一副，明天拿。');

 const found=post('skfFound','press',E,'2012-04-09 17:15','寻半张票，图上那盏灯只剩一根灯绳',
  '上个月有人跟我换过一包书皮。纸卷里还裹着十来张芦桥的旧票，一张叠着一张，右手边都剪成了台阶。顶上那一张，船舱里开出一扇门。',
  '纸角拾遗','船票画 书摊 桥下旧船 船上看书',[['skfTowel-2','剪票那双手'],['skfEdges','字帖背面的半幅图'],['skfDeck','小夜渡画册']]);
 found(A,'2012-04-09 18:05','灯绳朝上？把纸摊手掌上，从底下往上翻试试。');
 found(E,'2012-04-09 18:19','我怕拇指上的茧把它搓破了。小孩过来一弹，门开了，里面那个人伸个懒腰，手还把灯碰了一下。');
 found(D,'2012-04-09 20:53','借我拍两张。片头还能多留一个人打哈欠的地方。');
 found(A,'2012-04-10 07:24','您留最上头那一张给我，那背面有只小船找不到了。');
 found(E,'2012-04-10 08:04','顶上那张我用来夹字帖了。刚才卖出去两本，你等我去问。');

 const edges=post('skfEdges','pic',B,'2019-05-20 14:20','左下角露了灯脚，纸上还藏着多少条船',
  '照着妈妈说的又拍了一遍。裱奖状的木条下面有一截船票，票上那根灯绳往下垂，正好落在纸背一盏小灯上。我把两片搭齐了，连起来能看见个人。',
  '相框里外','船票画 背面 船灯 连环画 旧票根',[['dplRoll-1','那天有人来找船'],['skfFound-5','票跟哪本字帖走了'],['skfPage','灯底下看书的那个人'],['skfDeck','到江上看灯']]);
 edges(A,'2019-05-20 15:03','第三盏！第一盏挂在桅杆上，第二盏挂在窗外，乘船的人都让我给画得眯起眼。');
 edges(C,'2019-05-20 15:21','他俩胳膊有这么长吗？');
 edges(B,'2019-05-20 15:36','揭开来是一大一小两只手。我妈一眼认出来了，小的那只把所有手指都画成了一样长。');
 edges(A,'2019-05-20 16:42','原来我找错了地方。人家的格子里写字，我的船当年就停在纸背。');
 edges(E,'2019-05-20 17:08','七年了！我在黑板上写的寻物启事还在，顺便替我擦了。');
 edges(B,'2019-05-20 17:11','我来写个「找到了」，你让它在那儿再待一阵吧。');

 const type=post('skfType','room',E,'2021-11-23 18:48','重排大字本，空三张书皮等上色',
  '老先生的《河里的门牌》排好。起初说字翻一番，摊开一看，两页装不下一条街。分上、中、下三册，兜里正好装一本。他对了一下午，叫我把封面先空下。',
  '晒纸街排版桌','旧书翻印 水上阅览室 吹风看书 夜读 书皮 三本书',[['votWire-7','先在小屋里说的那本'],['skfEdges','给他补上这盏灯'],['skfPage','有张书皮画反了'],['skfDeck','试画三张书皮']]);
 type(C,'2021-11-23 19:03','前两本这么薄，后一本鼓一大块。少裁了一刀？');
 type(E,'2021-11-23 19:19','他把夹在书里的纸全塞回去了。');
 type(A,'2021-11-23 20:39','掏出来一看，我从小学起给他画的船票都在。有几张把字蹭黑了，难怪他翻到同一页要看半个钟头。');
 type(D,'2021-11-24 00:35','自个儿找盏灯，一面拍在纸上，拿船窗当另一面。');
 type(A,'2021-11-24 07:17','试过。玻璃上起了层雾，我爸顺手画了个歪头小人，说这就是你看书的样子。');
 type(F,'2021-11-24 07:26','他到底看书还是看你？');

 const page=post('skfPage','pic',D,'2022-06-19 16:20','看两岸的时候，窗户给我留一半',
  '我把小夜渡那张底稿翻过来。窗边的小人和他爸各占半个座，手里拿着一样的笔。他画外头的水塔，他爸把书横过来，看一眼他，往纸上点一下。',
  '电台画稿','挡风的手 灯下读书 窗户 擦雾 芦桥',[['votPlans-1','手怎么画得这么大'],['skfType-5','玻璃上画的是谁'],['skfPier','有人替他们留了雅座'],['skfDeck','翻到靠窗的那一页']]);
 page(C,'2022-06-19 16:29','画画哪有光点一下的？');
 page(D,'2022-06-19 16:41','亲眼所见。一上船就点，等他儿子朝这边看，他立刻翻一页。');
 page(B,'2022-06-19 17:20','常坐小孩对面的人都知道，眼睛最好先点上。过一会儿就闭起来了。');
 page(A,'2022-06-19 22:05','爸今天借走我一副眼镜。他自己那副就挂在脖子上。');
 page(C,'2022-06-19 22:18','你问他，他准说那副度数正好。');

 const pier=post('skfPier','radio',F,'2023-08-17 09:17','芦桥水上阅览室，两个靠窗的座',
  '夜校借了芦桥那条小摆渡，八月只开这一回。两副眼镜送上来了，镜腿一黑一红，系在一起。让捎话的说，到时候拿你的书来换。',
  '靠水的夜校','水上阅览室 芦桥 乘船 坐船夜游 擦船窗 借我半小时水路',[['votPoll-1','谁把眼镜落在电台了'],['skfPage-4','多借的一副'],['skfTowel','他爸当年的靠窗座'],['skfDeck','坐进夜渡的船舱']]);
 pier(A,'2023-08-17 09:39','带了三本。还是他老人家定的规矩，先看两岸，挑好了再上封面。');
 pier(E,'2023-08-17 10:24','书脊我都压好了，您别按错地方，票背上也有画。');
 pier(F,'2023-08-17 10:32','我家小的先擦开一扇窗，说看见一盏灯从水里跑上来了。');
 pier(A,'2023-08-17 10:48','您让她先挑。爸爸在最后一排睡着啦。小桌上摊着的那本归他画。');

 const deck=post('skfDeck','room',A,'2023-08-17 18:30','借我半小时水路',
  '玻璃上的白雾用手擦就行。给爸爸那三本书各挑一幅岸景，咱俩再翻过来看他画了什么。',
  '船上的图画本','坐船 乘船 水上阅览室 船窗 擦窗 擦船窗 擦雾 小夜度 夜读 小夜渡 补画书皮',[['skfPier','夜校留的两个座'],['skfType','装订铺的三张空白'],['skfEdges','第三回画好的灯'],['skfPage','票背上的小人']]);
 deck(C,'2023-08-17 18:45','路过河口的那段，我明明画了只鸟。风一吹，怎么站成了两只？');
 deck(B,'2023-08-17 18:53','塔顶上还有一只，愿意替你看着船。');
 deck(F,'2023-08-17 19:21','快靠岸时麻烦咳嗽一声。我家娃把眼睛按在窗上睡着了，脸还朝着天。');


 const ports=['votStill-3','dplRoll-1','votWire-7','votPoll-1'];
 const news=[
  [D,'布罩洗好，借了两只夹子','灯画在舱里才管用。我把那道白边裁下来，留了一指宽，正好写你的名字。'],
  [B,'我妈找到背面的船啦','刚才把三本书连起来靠在窗边。她伸手往旁边一推，给纸背那条船让出一个座。'],
  [E,'三张封面都烫平了','装订那会儿说好，做一本收一张船票。三张拿到手，背面一翻，我倒舍不得花了。'],
  [A,'老先生领回两副眼镜','镜子上起着一层雾。我说你把我画小了。他说你睡觉那张脸，跟第一回坐船一个样。']
 ];
 news.forEach(([name,title],i)=>Q.echoPlace(name,t=>!!t.skf?.sent,ports[i],title));
 const W=()=>window.QCWorld, art=()=>W().boatArt;
 const sheet=()=>W().paperCanvas(384,216);
 const empty=()=>Array(12).fill(0);
 const model=()=>({page:0,side:0,covers:[-1,-1,-1],fog:Array.from({length:6},empty),edit:false,sent:false});
 const read=()=>S.tasks.skf||model(),pane=s=>2*s.page+s.side;
 const valid=(v,n)=>Number.isInteger(v)&&v>=0&&v<n;
 const count=m=>{let n=0;for(let v of m)while(v){v&=v-1;n++}return n};
 const ready=(s,n=pane(s))=>count(s.fog[n])>=104;
 const finished=s=>s.covers.every(i=>i>=0);
 const list=(a,n,check)=>Array.isArray(a)&&a.length===n&&a.every(check);
 Q.goodBookTrip=s=>valid(s.page,3)&&valid(s.side,2)&&typeof s.edit==='boolean'&&typeof s.sent==='boolean'&&
  list(s.fog,6,m=>list(m,12,v=>valid(v,1<<22)))&&
  list(s.covers,3,(i,j)=>i===-1||valid(i,6)&&Math.floor(i/2)===j&&ready(s,i))&&(!s.sent||finished(s));
 function choose(s,i){
  if(!valid(i,6))return;
  s.page=Math.floor(i/2);s.side=i%2
 }
 function rub(s,x,y,rx=4,ry=2.9){
  const map=s.fog[pane(s)];
  for(let v=0;v<12;v++)for(let u=0;u<22;u++){
   if(((u-x)/rx)**2+((v-y)/ry)**2<=1)map[v]|=1<<u
  }
 }
 function sweep(s){
  const map=s.fog[pane(s)];
  const columns=[3,10.5,18].map(a=>{
   let score=0;
   for(let u=Math.ceil(a-3.5);u<=a+3.5;u++)for(let v=0;v<12;v++)if(!(map[v]&(1<<u)))score++;
   return {a,score}
  });
  const col=columns.sort((a,b)=>b.score-a.score||Math.abs(a.a-11)-Math.abs(b.a-11))[0].a;
  for(let v=0;v<12;v++)rub(s,col+Math.sin(v*.42)*.52,v,4,.85)
 }
 function save(s){
  if(S.guest)return;
  Q.saveAtStreet('skf',s)
 }
 function bind(s){
  const i=pane(s);
  if(!ready(s))return false;
  s.edit=false;s.covers[s.page]=i;
  const next=s.covers.indexOf(-1);
  if(next>=0)choose(s,next*2);
  save(s);return true
 }
 const picture=(s=read())=>art().books(s);
 Q.bookTripPrint=()=>!S.guest&&read().sent?picture():null;
 Q.skiff={read,choose,save,ready,sweep,bind,finished,pane};
 const reduced=()=>S.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const labels=['塔尖晾着一片日头。','小船开过，鸟又多站了一只。','每扇窗里都坐着一名读者。','这页纸有股葱油香。','有人把借来的伞还给了月亮。','船过了，灯还在水里游。'];
 const sequence=['他在看书，眼睛往窗外跑。','头一点一点，快把字压扁了。','风吹了一页。他没醒。','我给他挡一会儿。'];
 const cuts=[0,2.2,4.3,7.1];
 const where=t=>t>=6?3:t>=3.8?2:t>=1.45?1:0;
 const clamp=(v,a,b)=>max(a,min(v,b)),{max,min,round}=Math;
 let mistLayer;
 function frosted(mask,m,full){
  const c=mask.getContext('2d');
  c.clearRect(0,0,384,216);
  if(full)return;
  if(!mistLayer){
   mistLayer=sheet();const g=W().ink(mistLayer.getContext('2d'),211);
   const {r,oval,line,rand,grad}=g;
   r(0,0,384,216,grad(0,216,'#cee0ecca','#bac6ebdf','#a4c1e8e9','#8faccadc'));
   for(let i=0;i<4000;i++)r(rand(384),rand(216),1+rand(4),1,i%2?'#faffff36':'#6868902d');
   for(let i=0;i<190;i++){
    const x=rand(384),y=rand(216),n=rand(3);
    oval(x,y,n,n+1,'#42598270');oval(x-1,y-1,n,n,'#f4ffff9b');
    if(i%13===0)line(x,y-2,x+1,y-4-rand(17),'#ecffff99')
   }
  }
  c.drawImage(mistLayer,0,0);
  c.save();c.globalCompositeOperation='destination-out';
  const {oval,rand}=W().ink(c,672);
  for(let y=0;y<12;y++)for(let x=0;x<22;x++){
   if(m[y]&(1<<x))oval(24+x*16+rand(5)-2,20+y*16+rand(5)-2,13+rand(3),14,'#ffffff')
  }
  c.restore()
 }
 function windowView(v,s,t){
  const c=v.canvas.getContext('2d'),g=W().ink(c);
  art().passage(c,pane(s),t,Math.sin(t*.165));
  c.drawImage(v.mask,0,0);
  const {r,line,panel,oval}=g;
  for(let i=0;i<3;i++){
   const color=['#181d36','#503653','#bc7651'][i];
   r(i*3,i*3,384-i*6,3,color);r(i*3,213-i*3,384-i*6,3,color);
   r(i*3,i*3,3,216-i*6,color);r(381-i*3,i*3,3,216-i*6,color)
  }
  for(let x of [9,375])for(let y of [9,207]){
   oval(x,y,4,4,'#37263e');r(x-2,y-1,5,3,'#ebba76');line(x-1,y+1,x+1,y-1,'#92605e')
  }
  if(v.pointer==null&&!v.showCursor)return;
  const x=24+16*v.x,y=20+16*v.y;
  for(let i=0;i<2;i++){
   const col=i?'#fff8c9':'#292854';
   for(const a of [-1,1])for(const b of [-1,1]){
    r(x+17*a-(a>0?6:0),y+15*b,7,3-i,col);
    r(x+17*a,y+15*b-(b>0?6:0),3-i,7,col)
   }
  }
 }

 const title=()=>art().volumes[read().page]+'册';
 const stamp=(label,tab=false)=>`<canvas width="384" height="216" aria-label="${esc(label)}" ${tab?'tabindex="0" role="application"':'role="img"'}></canvas>`;
 const pages=()=>art().volumes.map((name,j)=>b('skfPage',name+'册',j,'skf-dial')).join('');
 const mail=()=>'<div class="skf-links">'+ports.map((id,i)=>a(id,['洗过的布罩','相框背面','装订铺','两副眼镜'][i])).join('')+'</div>';
 function single(s){
  const heading=title()+' · '+['日落','入暮','靠岸'][s.page]+'　'+['左舷','右舷'][s.side];
  return stamp('船窗。来回擦雾，或用方向键移动、空格擦。',true)+`<div class="skf-side">
    <b>${heading}</b>
    <div class="skf-sign" role="status"></div>
    <div class="skf-btns">${b('skfWipe','擦一把','','skf-hot')+b('skfSide','看对岸','','skf-key')}
    ${!reduced()?b('skfHold','停船','','skf-key'):''}</div>
    <div class="skf-btns">
    ${finished(s)?b('skfShelf','看三本书'):''}</div></div>`
 }
 function stacked(s){
  const acts=s.sent?b('skfGift','翻到票背','','skf-hot'):b('skfGift','给爸爸看','','skf-hot');
  return stamp('三本《河里的门牌》，依次画着'+s.covers.map(i=>art().names[i]).join('、'))+
   `<div class="skf-side"><b>河里的门牌 · 全三册</b><p>${s.sent?'票背上是他给你留的画。':'封面齐了。爸爸的笔也停了。'}</p>
   <div class="skf-btns">${acts}</div><div class="skf-btns"><span>重选</span>${pages()}</div>${s.sent?mail():''}</div>`
 }
 function film(){
  return stamp('父亲画在船票背面的四格小画')+`<div class="skf-side"><b>老先生的船票</b>
   <div class="skf-sign" role="status"></div>
   <div class="skf-btns">${b('skfFlip','上一张',-1,'skf-key')+b('skfFlip','下一张',1,'skf-key')}
    ${reduced()?'':b('skfPlay','重放','','skf-key')}</div>
   <div class="skf-btns">${b('skfShelf','看三本书','','skf-hot')}</div>${mail()}</div>`
 }
 const initial=s=>finished(s)&&!s.edit?'shelf':'window';
 const controls=(s,mode)=>mode==='film'?film():mode==='shelf'?stacked(s):single(s);
 function block(r){
  if(S.guest)return r.id==='skfDeck'?'<p>夜渡的船票留在校对席。</p>':'';
  const s=read();
  if(r.id==='skfDeck')return `<section class="skf" aria-label="芦桥夜渡">${controls(s,initial(s))}</section>`;
  if(!s.sent)return '';
  const i=ports.indexOf(r.id);if(i<0)return '';
  const [name,header,body]=news[i],note=i===3?body:labels[s.covers[i]]+body;
  return `<aside class="skf-note" data-skf="${i}">${stamp(header)}<div><b>${name} · ${header}</b>
   <p>${note}</p>${a('skfDeck','摊开三册书')}</div></aside>`
 }
 let active=null;
 function label(v,txt){
  const el=v.root.querySelector('.skf-sign');
  if(el&&el.textContent!==txt)el.textContent=txt
 }
 function caption(v,s){
  const done=ready(s),i=pane(s);
  const txt=done?art().names[i]+'。'+labels[i]:count(s.fog[i])?'再擦一把，快能看清了。':'擦开雾气，给这册书挑一幅画。';
  label(v,txt);
  const brush=v.root.querySelector('[data-act=skfWipe]');
  if(done&&brush){
   brush.dataset.act='skfKeep';brush.textContent='画进'+title();v.canvas.setAttribute('aria-label',txt)
  }
 }
 function draw(v){
  const g=v.canvas.getContext('2d');
  if(v.mode==='window')windowView(v,read(),v.t);
  if(v.mode==='film'){
   art().drawing(g,v.t);
   const j=where(v.t);label(v,'第'+(j+1)+'张　'+sequence[j])
  }
  if(v.mode==='shelf')g.drawImage(picture(),0,0)
 }
 function motion(v,on){
  if(v.frame)cancelAnimationFrame(v.frame);
  v.frame=0;
  const atSea=v.mode==='window';
  const play=v.root.querySelector(atSea?'[data-act=skfHold]':'[data-act=skfPlay]');
  on=on&&!reduced();
  if(play)play.textContent=atSea?(on?'停船':'开船'):(on?'暂停':v.t>=cuts[3]?'重放':'继续');
  if(!on)return;
  let start=performance.now();
  const frame=now=>{
   if(v!==active||!v.root.isConnected)return;
   if(document.hidden||dlg.open||S.hidden||reduced()){motion(v,false);return}
   if(now-start>=55){
    v.t+=min(.16,(now-start)/1000);start=now;
    const end=!atSea&&v.t>=cuts[3];
    if(end)v.t=cuts[3];
    draw(v);
    if(end){motion(v,false);return}
   }
   v.frame=requestAnimationFrame(frame)
  };
  v.frame=requestAnimationFrame(frame)
 }
 function leave(){
  if(!active)return;
  if(active.dirty)persist(false);
  if(active.frame)cancelAnimationFrame(active.frame);
  active=null
 }
 function resizeMask(v,d){
  frosted(v.mask,d.fog[pane(d)],ready(d));caption(v,d);draw(v)
 }
 function stroke(v,x,y,commit=false){
  if(v!==active||S.guest||ready(read()))return;
  const d=read(),dx=x-v.x,dy=y-v.y;
  const n=v.chain?max(1,Math.ceil(Math.hypot(dx,dy))):1;
  for(let j=1;j<=n;j++)rub(d,v.x+dx*j/n,v.y+dy*j/n);
  v.x=x;v.y=y;v.chain=true;Q.saveAtStreet('skf',d,false);
  v.dirty=!commit;
  resizeMask(v,d);
  if(ready(d)){Q.audio?.ping?.();v.dirty=false}
  if(!v.dirty)save(d)
 }

 function enter(root,mode,hold=false){
  const s=read(),c=root.querySelector('canvas'),v=active={root,mode,canvas:c,x:10,y:5,t:0,mask:null,frame:0,pointer:null};
  if(mode==='film'){
   draw(v);motion(v,true);return
  }
  if(mode==='shelf'){draw(v);return}
  v.mask=sheet();
  v.t=3;resizeMask(v,s);motion(v,!hold);
  function point(e){
   const b=c.getBoundingClientRect();
   stroke(v,clamp(((e.clientX-b.left)*384/b.width-24)/16,0,21),clamp(((e.clientY-b.top)*216/b.height-20)/16,0,11))
  }
  Q.dragSurface(c);
  c.onpointerdown=e=>{
   if(v.pointer!==null||e.button!==0||ready(read()))return;
   e.preventDefault();v.pointer=e.pointerId;v.chain=false;c.focus({preventScroll:true});
   c.setPointerCapture(e.pointerId);point(e)
  };
  c.onpointermove=e=>{if(v.pointer===e.pointerId)point(e)};
  const up=e=>{
   if(v.pointer!==e.pointerId)return;
   v.pointer=null;v.chain=false;
   if(v.dirty){v.dirty=false;persist(false)}
   draw(v)
  };
  c.onpointerup=c.onpointercancel=c.onlostpointercapture=up;
  c.onkeydown=e=>{
   if(e.ctrlKey||e.altKey||e.metaKey)return;
   const delta={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-2],ArrowDown:[0,2]};
   if(owns(delta,e.key)){
    e.preventDefault();const [dx,dy]=delta[e.key];
    if(ready(read()))return;
    v.showCursor=true;v.chain=false;
    stroke(v,clamp(v.x+dx,0,21),clamp(v.y+dy,0,11),true)
   }else if(e.key===' '||e.key==='Enter'){
    e.preventDefault();if(e.repeat)return;
    if(ready(read()))focusChoice(root.querySelector('[data-act=skfKeep]'));
    else wipe(v)
   }
  };
  c.onblur=()=>{v.showCursor=false;if(v===active)draw(v)}
 }
 function wipe(v){
  const d=read();sweep(d);save(d);
  if(ready(d))Q.audio?.ping?.();
  resizeMask(v,d)
 }
 function refresh(v,mode,hold=false,aim=''){
  const root=v.root;leave();root.innerHTML=controls(read(),mode);enter(root,mode,hold);
  const target=(aim&&root.querySelector('[data-act="'+aim+'"]'))||root.querySelector('button');
  focusChoice(target);
  if(W().panel.contains(root))root.closest('.rvBody').scrollTop=0;
  else if(root.offsetHeight<paper.clientHeight-8)root.scrollIntoView({block:'nearest'})
 }
 function action(k,val,b){
  if(!k.startsWith('skf'))return false;
  const v=active,s=read(),n=+val;
  if(!v||S.guest||!v.root.contains(b)||here().id!=='skfDeck'&&!W().panel.contains(v.root))return true;
  if(v.mode==='window'){
   const hold=!v.frame;
   if(k==='skfWipe')wipe(v);
   if(k==='skfHold')motion(v,hold);
   if(k==='skfSide'){
    s.side=1-s.side;save(s);refresh(v,'window',hold,'skfSide')
   }
   if(k==='skfKeep'&&bind(s)){
    Q.audio?.snip?.();refresh(v,initial(s),hold)
   }
  }
  if(v.mode==='shelf'){
   if(k==='skfPage'&&valid(n,3)){
    choose(s,s.covers[n]);s.edit=true;save(s);refresh(v,'window')
   }
   if(k==='skfGift'){
    s.sent=true;s.edit=false;save(s);Q.audio?.snip?.();
    if(W().panel.contains(v.root))W().refreshTown();
    refresh(v,'film',false,reduced()?'skfFlip':'skfPlay')
   }
  }
  if(k==='skfShelf'&&finished(s)){
   s.edit=false;save(s);refresh(v,'shelf')
  }
  if(v.mode==='film'){
   if(k==='skfFlip'&&Math.abs(n)===1){
    motion(v,false);v.t=cuts[(where(v.t)+n+4)%4];draw(v);motion(v,false)
   }
   if(k==='skfPlay'){
    if(!v.frame&&v.t>=cuts[3])v.t=0;
    motion(v,!v.frame)
   }
  }
  return true
 }
 function hydrate(el){
  if(S.guest)return;
  const root=el.querySelector('.skf');
  if(root)enter(root,initial(read()));
  for(const note of el.querySelectorAll('.skf-note')){
   const j=+note.dataset.skf,c=note.querySelector('canvas').getContext('2d');
   if(j===3)art().drawing(c,7.1);
   else c.drawImage(art().view(read().covers[j]),0,0)
  }
 }
 // 船舱和旧网页的手势、进度完全相同。弹窗收起时交回键盘和动画时钟。
 Q.skiff.open=()=>W().playAt('cabin','芦桥 · 借我半小时水路','rvSkiff',block({id:'skfDeck'}),'.skf',ports,{
  close:leave,key(e){if(e.target===active?.canvas)active.canvas.onkeydown?.(e)}
 },action,root=>{enter(root,initial(read()));focusChoice(root.querySelector('button'))});
 Q.modules.push({block,hydrate,action,leave})
})();
