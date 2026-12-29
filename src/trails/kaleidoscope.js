// 十二年前，修伞摊剩下一圈蓝边。十二年后，画窗的小工托人找一只瘪车铃。
(()=>{
 'use strict';
 const A='拄伞过街',B='伞骨头',C='灯泡梨',D='折耳朵',E='三角凳',F='半片晴';
 function postPages(){
  function post(id,site,by,when,title,text,board,tags,links){
   Q.page(id,site,title,by,when,text,{board,tags,links});
   return (who,date,body,refs=[])=>Q.reply(id,who,date,body,refs)
  }
  const pin=(id,to,txt)=>(Q.more[id]??=[]).push([to,txt]);
  pin('umbDrop-6','kalCut','小孩把卷尺放下了，接着呢');
  pin('umbDrop-9','kalCut','软的那片剪完还剩多少');
  pin('umbRound-1','kalStep','从楼梯口看，你那张桌子少了半边');
  pin('umbRound-9','kalCall','找到了！认得出车铃的来这儿');
  pin('umbPane-4','kalDog','还记得挤在玻璃上的梨吗');
  pin('umbPane-8','kalPupil','小工自己接了六扇窗');
  pin('hutears-5','kalTint','哪片能把阴天晒热');
  pin('pxdStool-4','kalTint','凳子放在第三格下面，往上看');
  pin('sgnLens-1','kalShow','你说进门看左边，我们进了两次');
  pin('sewfair-2','kalCut-6','量过玻璃的卷尺还在');
  pin('pxdTable-4','kalTube','把晚霞装进小纸筒');

  const step=post('kalStep','dv',C,'2007-12-15 16:20','六户合拍一张窗，谁家的占了两格',
   '楼梯转六道弯。每上一层我拍一扇窗，回家把六段接在一块儿放，二楼那张桌子先从画里出去，到了三楼又进来。',
   '西堤放映小组','楼道 窗子 转角 方桌 画窗',[['umbRound-1','桌面上留的印子'],['kalShow','十年后把这盘又翻了出来']]);
  step(E,'2007-12-15 16:37','你在二层半站了那么久，脚底下就是我家店。');
  step(C,'2007-12-15 16:54','没看见你家窗上画的凳子。');
  step(E,'2007-12-15 17:02','看见凳子上的人没？人一走你就看见凳子了。');
  step(C,'2007-12-15 17:15','现在回放。你往旁边挪一点。');
  step(E,'2007-12-15 17:16','你倒带我挪什么。');
  step(B,'2007-12-16 08:05','我看了好几回，三楼拿桌子当窗台，二楼拿窗台当桌子。桌上两个搪瓷盆都在接水。');
  step(C,'2007-12-16 08:21','盆还是一家的。我借了楼上的盛蓝颜料。');

  const cut=post('kalCut','pic',B,'2011-08-17 07:41','给送报的哥哥看一眼碎料筐',
   '这块蓝的挨着那块透明的。你伞上那块圆片，我爸已经缝严实了。旁边剪剩下的才给了楼梯口的小孩。她量过，说差一截。',
   '修伞摊','楼梯口 卷尺 软玻璃 碎料 万花筒 伞面',[['umbDrop-6','他昨晚还惦记着自己的玻璃'],['kalCut-6','差的一截有多长'],['kalTube','转一转，看那块蓝的']]);
  cut(A,'2011-08-17 07:55','伞撑开过了。关着一只眼也能看清八号桌要的字谜。');
  cut(C,'2011-08-17 08:10','她来要了三条银纸，亮面朝里对折。');
  cut(B,'2011-08-17 08:34','又在我爸摊上买了一根橡皮筋，拿两颗糖付的。');
  cut(A,'2011-08-17 10:02','糖是一早从我口袋里掏出去的。我的包裹呢？');
  cut(B,'2011-08-17 10:39','她说包裹太长，明天你把车铃按两下，伸手接。');

  cut(A,'2011-08-18 08:04','今天夹在门上的订报条，七号要体育，八号要字谜，九号要挂历中间那根筒，比车把短一寸。给挂历又不要。',[['umbRound','上回她只要圆的'],['sewfair-2','谁拿走了卷尺']]);
  cut(E,'2011-08-18 08:25','啊，我家挂历呢？');
  cut(A,'2011-08-18 08:31','纸给你留了，挨着牛奶。');
  cut(A,'2011-08-18 08:43','刚才按铃，楼上伸下来一根晒衣竿。竿头挑着半截筒。给你们报个信，下雨也能看见花了。',[['kalTube','从筒口看天']]);

  const dog=post('kalDog','room',C,'2013-06-27 18:51','一只眼冲我眨了六下',
   '画橱窗那天掉了一颗黑点，扫地的小姑娘拿去放进镜筒里。请她把那点还我。玻璃上那只小狗还闭着一只眼过马路呢。',
   '纸做的玩具','眼睛 玻璃 狗 梨 画窗 镜筒',[['umbPane-4','地上那只梨'],['kalTube','放进去看']]);
  dog(B,'2013-06-27 19:10','问她要，她捧着纸筒往我手里一磕。给了我一颗，我说剩下五颗呢？');
  dog(C,'2013-06-27 19:18','把头探进去。');
  dog(B,'2013-06-27 19:22','一颗都没了。');
  dog(A,'2013-06-28 07:33','怪不得早上我对着车铃看了一眼，有六个我赶着去上班。');

  const show=post('kalShow','dv',E,'2017-07-03 20:16','谁拿半张相纸来冲印，还指定只印左边',
   '银幕那边借来的旧片放完了。两位戴眼镜的姑娘拿来一卷新拍的花。每张都是圆的，给我一把裁刀，要我从当中切开。',
   '西堤放映小组','半幅相纸 试片 老楼 玻璃花',[['sgnLens-1','左和右，进眼镜店的时候就弄混了'],['kalStep','借来的片子'],['kalTint','半年后又来了一卷']]);
  show(F,'2017-07-03 20:30','先别动刀，妹妹刚才没把话说完。');
  show(D,'2017-07-03 20:33','我叫他印左边，右边留白。切开是你后来打电话加的。');
  show(E,'2017-07-03 20:34','那我到底切不切？');
  show(C,'2017-07-03 20:40','我下去。那孩子等着拿半张照片贴纸筒边上。贴满了还从哪儿往里看呀。');
  show(E,'2017-07-03 21:24','左边放照片，右边拿眼睛一凑，真能合成一朵？');
  show(D,'2017-07-04 12:50','我转出来了。好不容易对上，欢呼得早了，手抖了一下。',[['kalTube','你也来凑一朵']]);

  const tint=post('kalTint','pic',D,'2018-01-23 09:10','十六片晚霞，往回寄一片',
   '昨天关店之前，对着窗试了十六副墨镜。晚上那张茶色的洗出来，一屋人抢着拿。我姐把盒子递给我，叫我把这一片送到楼梯口去。',
   '眼镜行的窗','茶色镜片 三角凳 晚霞 换镜片',[['pxdStool-4','上面一格得垫脚'],['hutears-5','头一天值晚班'],['kalShow','上回裁纸闹了个笑话'],['kalTube','装进镜筒试一试']]);
  tint(F,'2018-01-23 09:20','废片别给她散着拿。扣在盖子上那片已经包过边了。');
  tint(D,'2018-01-23 09:48','她回给我一束花，好大一束。这一片刚够它变个天。');
  tint(C,'2018-01-23 10:11','你从里头瞧见什么？');
  tint(D,'2018-01-23 10:19','一屋子焦糖饼。你也站过来，尝一块。');

  const pupil=post('kalPupil','dv',C,'2022-08-07 15:23','今天给小工扛梯子',
   '在楼道里扛着梯子跑慢了，小工已经把六扇窗都摘了。问她量了没有，她从腰上抽下卷尺，啪一声弹回去，说进小学就量好了。',
   '玻璃上的片场','楼道 画窗 小工 踏步 窗花 量尺',[['umbPane-8','那条鱼是她的第一份活'],['kalCut','她头一回量过的东西'],['kalCall','还有一扇没交工']]);
  pupil(E,'2022-08-07 15:44','我说门口怎么少了半扇光。你们把窗扛到哪儿了？');
  pupil(C,'2022-08-07 16:00','在原处，摘下来的纱窗送去洗。玻璃还得你自己擦。');
  pupil(B,'2022-08-07 17:21','她量的是门把，进小学那会儿还得把卷尺竖起来才能钩住。');
  pupil(C,'2022-08-07 17:49','怪不得最大的那扇花贴在门把旁边。换我，恨不得贴到天上去。');

  const call=post('kalCall','press',B,'2023-08-15 10:08','借一声瘪车铃，西堤九号',
   '五扇窗都交了，第六扇等着按铃。送报师傅后来换了班，车上那只瘪铃还在谁家？小工要把最后的那朵花亲手还给他。',
   '读者找人','自行车 车铃 第六扇窗 楼梯口 还欠你半朵',[['umbRound-9','有人认得出铃盖'],['kalPupil','给师傅派活的小工'],['kalTube','先给她找回那半朵']]);
  call(A,'2023-08-15 11:38','拿胶泥填过的那一只？我在。');
  call(B,'2023-08-15 11:41','还有挂历筒子吗？');
  call(A,'2023-08-15 11:44','我自个儿有一根。上回没好意思说，拿回家一直转不出那朵蓝的。');

  const tube=post('kalTube','room',C,'2023-08-16 16:44','还欠你半朵',
   '楼梯口那个做万花筒的小姑娘，如今跟我画橱窗。转动镜筒，帮她给送报师傅接回右半朵花。',
   '掌心玩具','万花筒 转动万花筒 镜筒 转花镜 拼花 彩色玻璃 镜面 转动 花窗 还欠你半朵',[['kalCall','找车铃的启事'],['kalCut','筒里的蓝从哪来'],['kalDog','一颗变六颗'],['kalTint','那天见过的晚霞'],['pxdTable-4','柜台边的茶色镜片']]);
  tube(A,'2023-08-16 16:56','那朵蓝的边上一圈小孔。有一个特别大，是她拿我的圆珠笔戳的。');
  tube(C,'2023-08-16 17:10','这回我多做了一只卡扣，手松开，彩片就停住。');

 }
 postPages();
 const ports=['umbDrop-6','pxdStool-4','umbPane-8','umbRound-9'];
 const slips=[
  [B,1,'你的伞好好的','送报师傅来修伞，先问楼梯口的小姑娘转出蓝花没有。她摊开手，掌心只剩一颗歪歪扭扭的蓝扣子。'],
  [D,2,'茶色还你，晚霞借我','姐姐把眼镜店门口的「打烊」翻了过去。看晚霞的人说明儿还来。店里的日落要加一场了。'],
  [C,3,'我的小工不肯下梯子','举着最末一朵花跟她比，她一直摇头。快没力气了才听见她说，师傅，你站远点，挡住我看车铃了。'],
  [A,3,'我按了两下铃','我按了两下车铃。楼上伸来一根晒衣竿，还是那一根。这回挑着一扇小圆窗，正好挂在车把上。明早我想再骑一趟。']
 ];
 slips.forEach(([who,n,title],i)=>Q.echoPlace(who,t=>t.kal?.got>=n,ports[i],title));
 const art=()=>window.QCWorld.prism;
 const names=['小小的雨窗','茶色的晚霞','第六扇窗'];
 const tones=['雨蓝','茶黄','藤紫'],scales=['大花','中花','小花'];
 const poses=[{angle:11,pal:0,scale:0,seed:0},{angle:7,pal:0,scale:1,seed:1},{angle:2,pal:1,scale:1,seed:2}];
 const aim=i=>({angle:1+i*3,pal:i,scale:i,seed:i});
 const same=(x,y)=>!!x&&!!y&&x.angle===y.angle&&x.pal===y.pal&&x.scale===y.scale&&x.seed===y.seed;
 const fresh=()=>({round:0,got:0,lens:{...poses[0]},kept:null});
 const read=()=>S.tasks.kal||fresh();
 const save=s=>{S.tasks.kal=s;persist(false)};
 const joined=s=>s.round<3&&same(s.lens,aim(s.round));
 const ok=(v,end)=>Number.isInteger(v)&&v>=0&&v<end;
 const valid=t=>!!t&&ok(t.angle,12)&&ok(t.pal,3)&&ok(t.scale,3)&&ok(t.seed,8);
 const mod=(v,n)=>(v%n+n)%n;
 Q.goodPrism=s=>{
  if(!s||!ok(s.round,4)||!ok(s.got,4)||s.round>s.got||!valid(s.lens))return false;
  if(s.got===0?s.kept!==null:s.got<3?!same(s.kept,aim(s.got-1)):!valid(s.kept))return false;
  const n=s.round,t=s.lens;
  if(n===3)return true;
  return t.seed===n&&(n!==0||!t.pal)&&(n===2||t.scale===n)&&(!joined(s)||n<s.got)
 };
 Q.prismPrint=()=>!S.guest&&read().kept?art().print(read().kept):null;
 const label=t=>[tones[t.pal],scales[t.scale],'第 '+(t.angle+1)+' 格'].join(' · ');
 function gap(t,goal){
  const d=mod(goal.angle-t.angle,12);
  return d>6?d-12:d
 }
 function hint(s){
  const g=aim(s.round),t=s.lens;
  if(t.pal!==g.pal)return '换片到「'+tones[g.pal]+'」。';
  if(t.scale!==g.scale)return '调花距到「'+scales[g.scale]+'」。';
  const d=gap(t,g);
  return d?'向'+(d<0?'左':'右')+'转 '+Math.abs(d)+' 格。':'两边接上了。'
 }
 const line=(s)=>{
  if(s.round===3)return same(s.kept,s.lens)?'已收在相册。':'喜欢这一朵？可以替换相册里的留样。';
  if(joined(s))return names[s.round]+'接好了。';
  if(s.round>0&&s.lens.pal!==s.round)return '先换片，让两边颜色相同。';
  if(s.lens.scale!==s.round)return '调花距，让两边花瓣一样大。';
  return '转动右半朵，接上左边的花。'
 };
 const letters=(s)=>`<div class="kal-letters">${slips.map(([who,n,title],i)=>s.got>=n?a(ports[i],(i===3?'✉ ':'')+title):'').join('')} </div>`;
 const ribbon=s=>`<canvas width="368" height="264" ${joined(s)?'role="img"':'role="application" tabindex="0"'}></canvas>`;
 const goNext=n=>b('kalStart',['重新拼花','第二朵','第三朵','自己做一朵'][n],n,'kal-go');
 const hung=()=>S.river?.picks?.includes('kal');
 const hangButton=()=>window.QCWorld.modern?.()&&!Q.practicing?.()?
  b('kalHang',hung()?'取下挂饰':'挂到阁楼窗前','','','aria-pressed="'+!!hung()+'"'):'';
 function controls(s){
  const [author,,,story]=slips[s.round===2?3:s.round];
  if(joined(s))return ribbon(s)+`<div class="kal-side kal-done">
   <b>${['雨停了，天还留在伞上。','眼镜店的灯又亮了。','窗上有花，楼下有人按铃。'][s.round]}</b>
   <p class="kal-story" tabindex="-1"><strong>${author}</strong>　${story}</p>
   <div class="kal-keys">${goNext(s.round+1)+hangButton()}</div>${letters(s)}</div>`;
  const play=s.round===3;
  return ribbon(s)+`<div class="kal-side">
   <b>${play?'留一朵自己的花':names[s.round]+'　'+(s.round+1)+'/3'}</b>
   <div class="kal-status" role="status"></div>
   <div class="kal-keys kal-rotate">${b('kalTurn','◀ 左转',-1)+b('kalTurn','右转 ▶',1)}</div>
   <div class="kal-keys">${s.round?b('kalColor','换片'):''}${s.round>=2?b('kalZoom','调花距'):''}${play?b('kalShake','摇一摇'):b('kalHint','提示')+(s.got===3?b('kalStart','回自由拼花',3):'')}</div>
   ${play?`<div class="kal-keys">${b('kalKeep','留这一朵','','kal-go')+hangButton()+b('kalStart','再拼一次',0)}</div>${letters(s)}`:''}
   </div>`
 }
 function block(r){
  if(S.guest)return r.id==='kalTube'?'<p>万花筒搁在校对席。</p>':'';
  const s=read();
  if(r.id==='kalTube')return `<section class="kal">${controls(s)}</section>`;
  const i=ports.indexOf(r.id);
  if(i<0||s.got<slips[i][1])return '';
  const [who,,title,text]=slips[i];
  return `<aside class="kal-note" data-flower="${i}" data-echo-target>
   <canvas width="380" height="254" role="img" aria-label="${esc(title)}"></canvas>
   <div>${Q.replyMark(r.id)}<b>${who}${r.author&&r.author!==who?' 回 '+esc(r.author):''} · ${title}</b><p>${text}</p>${a('kalTube','再转一转')}</div></aside>`
 }

 let current;
 const free=s=>s.round===3;
 function stop(v){
  if(v.raf)cancelAnimationFrame(v.raf);
  v.raf=0
 }
 function leave(){
  if(!current)return;
  stop(current);current=null;Q.audio?.prismOff?.()
 }
 const quiet=()=>S.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const target=s=>joined(s)||free(s)?null:aim(s.round);
 function show(v,s,how='',angle=s.lens.angle,progress=0){
  const t=s.lens;
  art().scene(v.canvas,angle===t.angle?t:{...t,angle},target(s),progress);
  if(!how)return;
  const info=label(t);
  v.canvas.setAttribute('aria-label',joined(s)?'接好的镜花，'+info:
    '万花筒，'+info+'。左右拖动或按方向键转动。'+(s.round?'按 1 换片。':'')+(s.round>1?'按 2 调花距。':''));
  const area=v.root.querySelector('.kal-status');
  if(area){
   const dial=document.createElement('span');
   dial.textContent=s.round===0?'第 '+(t.angle+1)+' 格':info;
   area.replaceChildren(how,dial)
  }
  const keep=v.root.querySelector('[data-act=kalKeep]');
  if(keep){keep.disabled=same(t,s.kept);keep.textContent=keep.disabled?'已留样':'留这一朵'}
 }
 function play(v,s,motion){
  stop(v);
  const shine=motion==='win',spin=typeof motion==='number';
  if(quiet()||!shine&&!spin)return;
  const start=performance.now(),span=shine?580:165;
  const tick=time=>{
   if(v!==current||!v.root.isConnected)return;
   const f=quiet()||document.hidden||S.hidden||dlg.open?1:Math.min(1,Math.max(0,(time-start)/span));
   show(v,s,'',s.lens.angle-(spin?motion*(1-f)**3:0),shine?f:0);
   v.raf=f<1?requestAnimationFrame(tick):0
  };
  tick(start)
 }
 function refresh(v,s,shine=false){
  const root=v.root;
  stop(v);root.innerHTML=controls(s);
  mount(root);
  if(shine&&v.press){
   // 新回信下的按钮可能落在刚刚连点的旋钮位置。只拦原地的尾击。
   const {clientX:x,clientY:y}=v.press;
   const repeat=e=>{
    if(e.detail&&Math.hypot(e.clientX-x,e.clientY-y)<14){
     e.preventDefault();e.stopPropagation();root.querySelector('.kal-story')?.focus({preventScroll:true})
    }
   };
   root.addEventListener('click',repeat,true);
   setTimeout(()=>root.removeEventListener('click',repeat,true),400)
  }
  focusChoice(root.querySelector(shine?'.kal-story':'button:not(:disabled)'));
  if(root.offsetHeight<paper.clientHeight-6)root.scrollIntoView({block:'nearest'});
  if(shine)play(current,s,'win')
 }
 function interact(v,k,n,el){
  if(S.guest||here().id!=='kalTube'||v!==current||v.drag)return;
  const s=read(),t=s.lens;
  if(k==='kalStart'&&ok(n,4)&&n<=s.got){
   s.round=n;s.lens={...(free(s)?s.kept:poses[n])};save(s);refresh(v,s);return
  }
  if(k==='kalHang'&&s.got&&el&&!Q.practicing?.()){
   const result=Q.toggleGift('kal');
   el.textContent=hung()?'取下挂饰':'挂到阁楼窗前';el.setAttribute('aria-pressed',String(!!hung()));
   if(result)notify(hung()?'已挂在阁楼的窗前。':result);
   return
  }
  if(joined(s))return;
  if(k==='kalHint'&&!free(s)){stop(v);show(v,s,hint(s));return}
  if(k==='kalKeep'&&free(s)){
   s.kept={...t};save(s);stop(v);show(v,s,line(s));play(v,s,'win');
   Q.audio?.prism?.('save');notify(hung()?'窗上的花和相册一起换好了。':'新花样已留在相册。');
   v.canvas.focus({preventScroll:true});return
  }
  let roll;
  if(k==='kalTurn'&&Number.isInteger(n)&&n){
   t.angle=mod(t.angle+n,12);if(Math.abs(n)===1&&!el?.matches('canvas'))roll=n
  }else if(k==='kalColor'&&s.round>0)t.pal=(t.pal+1)%3;
  else if(k==='kalZoom'&&s.round>1)t.scale=(t.scale+1)%3;
  else if(k==='kalShake'&&free(s))t.seed=(t.seed+1)%8;
  else return;
  const win=joined(s);
  if(win&&s.got===s.round){s.got++;s.kept={...t}}
  save(s);
  if(win)refresh(v,s,true);
  else{show(v,s,line(s));play(v,s,roll)}
  Q.audio?.prism?.(win?'save':k==='kalShake'?'shake':'tick')
 }
 function mount(root){
  const s=read(),canvas=root.querySelector('canvas');
  const v=current={root,canvas,raf:0,drag:null};
  root.onkeydown=null;
  root.onpointerdown=joined(s)?null:e=>{v.press=e.target.closest('button')?e:null};
  root.setAttribute('aria-label',free(s)?'万花筒 · 自由拼花':'万花筒 · '+names[s.round]);
  show(v,s,line(s));
  if(joined(s))return;
  const position=e=>{
   const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*368/b.width-184,y=(e.clientY-b.top)*264/b.height-132;
   return {x,y,a:Math.atan2(y,x)}
  };
  Q.dragSurface(canvas);
  canvas.onpointerdown=e=>{
   if(v.drag||e.button!==0||!e.isPrimary||v!==current)return;
   stop(v);const pt=position(e);
   v.drag={id:e.pointerId,x:pt.x,y:pt.y,old:pt.a,travel:0,moved:false,ring:e.pointerType==='mouse'&&Math.abs(pt.x)<140&&Math.hypot(pt.x,pt.y)>82};
   canvas.setPointerCapture(e.pointerId);canvas.focus({preventScroll:true})
  };
  function update(e){
   const d=v.drag,pt=position(e);
   if(!d.moved&&Math.hypot(pt.x-d.x,pt.y-d.y)<5)return;
   d.moved=true;
   if(!d.ring)d.travel=(pt.x-d.x)/35;
   else{
    if(Math.hypot(pt.x,pt.y)>17)d.travel+=Math.atan2(Math.sin(pt.a-d.old),Math.cos(pt.a-d.old))*6/Math.PI;
    d.old=pt.a
   }
  }
  canvas.onpointermove=e=>{
   if(e.pointerId!==v.drag?.id)return;
   update(e);
   if(!v.drag.moved||v.raf)return;
   v.raf=requestAnimationFrame(()=>{
    v.raf=0;
    if(v!==current||!v.drag)return;
    const s=read(),n=mod(s.lens.angle+v.drag.travel,12);
    const snapped=quiet()?Math.round(n):n;
    show(v,s,'',snapped)
   })
  };
  const cancel=e=>{
   if(e.pointerId!==v.drag?.id)return;
   v.drag=null;stop(v);show(v,read())
  };
  canvas.onpointercancel=canvas.onlostpointercapture=cancel;
  canvas.onpointerup=e=>{
   if(e.pointerId!==v.drag?.id)return;
   update(e);
   const d=v.drag;v.drag=null;stop(v);
   const n=d.moved?Math.round(d.travel):d.x<0?-1:1;
   if(!n||n%12===0)show(v,read());
   else interact(v,'kalTurn',n,d.moved?canvas:null)
  };
  root.onkeydown=e=>{
   if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||v.drag)return;
   const turn=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
   const k=turn?'kalTurn':e.key==='1'&&s.round?'kalColor':e.key==='2'&&s.round>=2?'kalZoom':
    e.key==='?'&&s.round<3?'kalHint':e.target===canvas&&e.key===' '&&free(s)?'kalShake':'';
   if(k){e.preventDefault();e.stopPropagation();interact(v,k,turn)}
  }
 }
 function hydrate(el){
  if(S.guest)return;
  const root=el.querySelector('.kal');
  if(root)mount(root);
  for(const card of el.querySelectorAll('.kal-note')){
   const i=+card.dataset.flower;
   const t=i===3?read().kept:aim(i);
   card.querySelector('canvas').getContext('2d').drawImage(art().print(t),0,0)
  }
 }
 function action(k,val,btn){
  if(!k.startsWith('kal'))return false;
  if(current?.root.contains(btn))interact(current,k,+val,btn);
  return true
 }
 Q.modules.push({block,hydrate,action,leave})
})();
