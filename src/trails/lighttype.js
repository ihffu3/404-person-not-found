// 逆光社灯箱。旧帖只挂公用样张，小屋保留上回挂出的字条，另存一份未完成的草稿。
(()=>{
 'use strict';
 const A='末排灯泡',B='鱼骨梳',C='纸飞机',D='老贺',E='油纸角',F='前排小字',G='小半卷',H='一寸粉笔';
 function page(id,site,title,author,at,text,board,tags,links,extra={}){
  Q.page(id,site,title,author,at,text,{board,tags,links,...extra});
  return (who,when,line,more=[])=>Q.reply(id,who,when,line,more)
 }
 const doors=[
  ['tgmClub-9',B,'glwYard','那把三角板最后搁在放映室了','鱼骨梳把借你的尺子送回来了'],
  ['finStamp-5',C,'glwTail','把鱼横着装，有地方搁尾巴了','纸飞机把最后一块白边补上了']
 ];
 for(const [id,name,to,title,mail] of doors){
  (Q.more[id]??=[]).push([to,title]);Q.echoPlace(name,t=>!!t.glw?.saved,id,mail)
 }
 const tail=page('glwTail','pic','图床里有整条鱼，拿回家却只能看个头',C,'2009-08-14 17:30',
  '它还在我相册里。有人叫我把头像改成横的，说他在纸上画了条窄窄的黑框，长边都拿来给鱼摆尾巴，短边刚好让它露出一点背鳍。',
  '横图试贴','飞出去的飞机 头像框 图床短边 留白',[['finStamp-5','最早鱼和飞机挤一块儿'],['glwLamp','黑框是这么来的'],['glwDesk','来挑一对图案']]);
 tail(A,'2009-08-14 17:36','你拿回家的这张竖着。先把它放倒。');
 tail(C,'2009-08-14 17:52','倒了。两百四十，飞机能来回跑一趟了。');
 tail(F,'2009-08-14 18:03','你要不把中间给我，我留一句散场往左走。');
 tail(C,'2009-08-14 18:14','有两个门，你叫后排也往左，整排都得踩着瓜子壳过来。');
 tail(G,'2009-08-14 18:18','放条鱼在右边，往哪边开门就叫它往哪边吐泡泡。');
 tail(A,'2010-04-06 18:12','谁把那把透明的尺搁在鱼缸盖子上了？顶上一串小短线，看半天还以为又多了几条。');

 const yard=page('glwYard','dv','放映室征门牌，先把两只耳朵留住',B,'2010-04-06 19:20',
  '找到三角板了。老贺在我旁边拉了一条长方框，说边线也算。油纸角的猫放最左边，耳朵离顶上还差一小截，刚好塞两个亮点。',
  '布告板','猫耳朵 签名长度 尺子 胶片 窗牌',[['tgmClub-9','中午找的那块三角板'],['glwTail-6','鱼缸盖上的小短线'],['glwDesk','看看猫耳朵留没留住']]);
 yard(E,'2010-04-06 19:24','我都准备给它戴顶大帽子了。多高的亮点啊？');
 yard(B,'2010-04-06 19:31','一个齿。我梳子一搁，刚刚够。');
 yard(D,'2010-04-06 19:46','亮点可以，底下那条别动。上回眼睛追着字看，开场五分钟没追完。');
 yard(A,'2010-04-06 20:01','边上给你跑一颗星，跑到头歇一会儿。正中间要贴哪句话？');
 yard(F,'2010-04-06 20:10','散场先别走。');
 yard(G,'2010-04-06 21:23','听了你的，留到最后，叫我把板凳搬回去。');
 yard(B,'2010-04-07 11:48','有半粒瓜子壳卡在我梳子里，认领一下。');

 const shop=page('glwLamp','room','请教机房师傅，如何让一串灯走得慢一点',A,'2010-04-03 09:05',
  '旧片盒上抠一排小方孔，后面衬一张黄纸，拿着手电挨个照，亮一下歇一下。借给学生练手，有人把底下那排也点起来了。',
  '放映桌','手电 纸灯箱 走边灯 旧片盒',[['glwTail','一张纸上先看两个头'],['glwYard','后排画完，前排搬家'],['glwDesk','借你一颗星']]);
 shop(H,'2010-04-03 10:56','我把孔画好了，等着你来抠。');
 shop(A,'2010-04-03 11:09','小一点的那把锥子在谁手上？');
 shop(C,'2010-04-03 11:25','左手。右手替你按住盒子了。');
 shop(H,'2010-04-03 11:37','底下那排我来关。放着不亮，看起来跟胶片似的。');
 shop(F,'2010-04-03 16:20','能留几个带齿的白边吗？明信片右上角被我剪下来一块，想补上。');
 shop(A,'2010-04-03 17:19','那得先练手画直线。你抠的那一排老往灯泡跟前挤。');

 const show=page('glwShow','dv','今晚加映一排小字，后排不用搬凳子',F,'2010-04-10 10:43',
  '上回放映结束，牌子一翻，有人把要留下的观众叫回来搬板凳。今天全摆妥了。灯亮起来的时候先看左边，再看右边。哪边缺一小块，跟我说。',
  '散场以后','门牌 小字 板凳 纸屑 放映室',[['glwYard-6','上一场的最后一名观众'],['glwLamp','牌子背后的师傅'],['glwDesk','拿一块给自己']]);
 show(G,'2010-04-10 10:54','要是能坐到散场，这次我负责把瓜子壳扫干净。');
 show(E,'2010-04-10 11:10','一边是我的猫，另一边还蹲着一只。你是不是给它留错方向了？');
 show(F,'2010-04-10 11:37','另一头我只留了一只脚印。');
 show(C,'2010-04-10 18:29','猫来了。它过来踩了一脚我停在上头的飞机。');
 show(G,'2010-04-10 21:09','今晚真没人喊我搬凳子。手上还留了把扫帚，谁接一下？');
 show(A,'2023-08-15 11:50','灯泡已经换过两次。后排那张从城另一头寄回来，还看得清。',[['glwDesk','看新灯箱']]);

 const desk=page('glwDesk','dv','签名闪字 · 末排灯箱',A,'2023-08-15 11:36',
  '写一小句，给它选图、颜色和边框。挂到小屋，原来的头像和签名都还在。',
  '门牌小作坊','闪字 闪自 签名闪字 个性签名 签名制作 闪字制作 网页闪字 彩字 签名档生成器 字体特效 流光字 发光字 横幅 字牌 电子灯箱',[['glwTail','两百四十有多长'],['glwYard','两只耳朵够不够高'],['glwShow','后排观众请留步']]);
 desk(B,'2023-08-15 12:17','上面有几颗灯泡？不信你凑近数，亮着的那颗跟猫耳朵齐平。');
 desk(C,'2023-08-15 12:23','两边空着都行，飞机留着。另一头给我盖个收件的章。');
 desk(F,'2023-08-15 12:29','我留了四个大字。末排留座。');
 desk(G,'2023-08-15 12:41','十二个字我只用了六个。扫帚放在门后。');
 desk(A,'2023-08-15 13:30','给你留的那份在抽屉里。门口挂的先别动，等想好了再换。');

 Q.people[A]={id:'glwHome',ico:'star',online:'末场散了还在',hobby:'拿片盒做窗牌，把别人挤到下一行的字接回来',sig:'请看完最后一个名字。',friends:[G,F,B,C],avatars:['2009 手电筒里的星','2010 两排小方孔','2023 黑框上的蓝尾巴']};
 Q.doorbell.glwHome=['灯灭了，先等等。','别急着走，最底下还有一排字。','这回看清啦？写的是扫帚放哪儿。','glwDesk-4','有位老观众留的六个字'];
 const home=page('glwHome','home','前排看得见的，末排会不会少一半',A,'2009-08-12 17:31',
  '我坐得远，第一次抬头看见一排白点，第二次抬头多了一颗。有人上去拿梯子扛在肩上，从这边走到那边，点点一颗颗地亮起来。',
  '放映室日记','放映社 灯牌 走廊最后一排 手电筒',[['glwLamp','把灯缩到桌面上'],['glwShow','扫帚交给谁'],['glwDesk','给自己的小屋点一盏']]);
 home(F,'2009-08-12 18:17','他在换门头那串灯。把脖子伸得那么长，你也不怕后面的人说你。');
 home(A,'2009-08-12 18:22','后面只有一面墙。');
 home(G,'2009-08-12 19:01','我就在墙边站着，背后趴着你们拿来贴画报的两只小吸盘。');
 home(A,'2010-04-10 18:53','刚留意到吸盘上方那团黑的。是两道眉毛。');
 home(A,'2017-06-07 11:26','小牌子收到没？明信片绕回到这里，有人把收件地址写在了左上角。');
 home(A,'2023-08-15 09:23','今天试开灯，最左边那盏还能亮。我拿纸记一记，当年哪几个字掉到下一行去了。');

 const dusk='#211735',cream='#fff3bf',pink='#ff8b9d',yellow='#ffce48',navy='#24345e',aqua='#78eed9';
 const inks=[
  ['薄暮','#261b49','#853d70','#fe956d','#fff4b0','#ffc781'],
  ['海盐','#172e5b','#146c90','#7ed7d5','#f4ffcf','#82eadb'],
  ['葡萄','#2a1745','#584797','#d78ba6','#ffe3fb','#f0a9ff'],
  ['橘灯','#36193c','#8a3736','#f8b755','#fff4d8','#ffd459']
 ];
 const icons=['猫爪','小鱼','纸飞机','花束'],edges=['灯泡','胶片','邮票'];
 function kitty(g,x,y,col){
  const {poly,box,dot,line,pt}=g;
  for(const d of [-1,1]){
   poly(dusk,[x+d*12,y-2,x+d*10,y-12,x+d*3,y-5]);
   poly(pink,[x+d*10,y-2,x+d*9,y-9,x+d*5,y-5])
  }
  dot(x,y+1,12,9,dusk);dot(x,y+1,11,8,col);
  for(const d of [-1,1]){
   box(x+d*5-1,y-1,2,4,dusk);box(x+d*7-1,y+3,3,1,pink);
   line(x+d*9,y+3,x+d*14,y+2,cream)
  }
  pt(x,y+1,dusk);pt(x-1,y+3,dusk);pt(x+1,y+3,dusk)
 }
 function paw({dot,box},x,y,col){
  dot(x,y+4,6,5,dusk);dot(x,y+3,5,4,col);
  for(let i=0;i<4;i++){
   dot(x-8+5*i,y-(i===0||i===3?1:5),2,3,dusk);
   dot(x-8+5*i,y-(i===0||i===3?2:6),2,2,col)
  }
 }
 function fish({poly,dot,pt,line},x,y,col){
  poly(pink,[x-6,y,x-13,y-8,x-13,y+8]);dot(x+1,y,10,7,dusk);dot(x+1,y,9,6,col);dot(x+5,y-2,2,2,dusk);pt(x+6,y-3,cream);
  for(let i=-1;i<2;i++)line(x-6+i*2,y-2,x-4+i*2,y+3,pink);
  dot(x+12,y-5,1,1,cream);pt(x+9,y+2,dusk)
 }
 function plane({poly,line},x,y,col){
  poly(dusk,[x-15,y-3,x+15,y-10,x,y+12,x-4,y+5,x-9,y+9,x-8,y+2]);
  poly(cream,[x-13,y-3,x+13,y-9,x-7,y+1]);poly(col,[x-6,y+2,x+13,y-9,x,y+10]);
  line(x-7,y+2,x-8,y+7,pink);line(x-5,y+2,x-8,y+7,pink)
 }
 function flower({dot},x,y,col,r){
  for(let j=0;j<5;j++){
   const phi=j*Math.PI*2/5;dot(x+Math.round(Math.cos(phi)*r*1.4),y+Math.round(Math.sin(phi)*r*1.4),r,r,col)
  }
  dot(x,y,r,r,dusk);dot(x,y,r-1,r-1,yellow)
 }
 function motif(g,n,other,x,y,col){
  const {dot,box,line,star}=g;
  if(n===0)(other?paw:kitty)(g,x,y,col);
  else if(n===1){
   if(other){
    for(const [u,v,r] of [[-6,3,5],[4,-5,4],[6,5,2]]){
     dot(x+u,y+v,r,r,col);dot(x+u,y+v,r-1,r-1,navy);box(x+u-1,y+v-2,2,1,cream)
    }
   }else fish(g,x,y,col)
  }else if(n===2){
   if(other){
    box(x-11,y-7,23,15,dusk);box(x-10,y-6,21,13,col);
    line(x-10,y-6,x,y+1,navy);line(x+10,y-6,x,y+1,navy);dot(x,y+1,2,2,pink);star(x+7,y-8,cream,2)
   }else plane(g,x,y,col)
  }else{
   line(x-4,y+9,x+4,y-8,aqua);dot(x+5,y+5,4,2,aqua);
   if(!other){flower(g,x-3,y,col,4);flower(g,x+5,y-5,pink,3)}
   else{flower(g,x-6,y+4,pink,3);flower(g,x+3,y-4,col,4)}
  }
 }
 function banner(c,s){
  const g=art(c,240,54),{ctx,box,dot,pt,line,grad,star}=g;
  const [,dark,mid,day,title,lit]=inks[s.ink];
  box(0,0,240,54,dark);grad(5,44,dark,mid,day);
  for(let i=0;i<18;i++){
   const x=i*14-3,h=5+(i*19+i*i)%11;
   box(x,47-h,13,h,dark);box(x+2,46-h,5,1,dark);
   for(let j=0;j<h-3;j+=4)for(let k=1;k<10;k+=4)if((k+j+i)%5>1)box(x+k,49-h+j,2,2,lit)
  }
  box(1,4,238,1,lit);box(1,49,238,1,lit);
  if(s.edge===0){
   for(let x=4;x<=236;x+=8)for(const y of [2,51]){dot(x,y,2,2,mid);box(x-1,y-1,3,3,x%3?lit:title);pt(x-1,y-1,cream)}
  }else if(s.edge===1){
   for(let x=4;x<236;x+=9)for(const y of [1,50])box(x,y,5,3,title);
   for(let x=0;x<240;x+=60)box(x,5,2,44,dark)
  }else{
   box(0,0,240,4,title);box(0,50,240,4,title);
   for(let x=3;x<240;x+=6){dot(x,0,2,2,dark);dot(x,53,2,2,dark)}
   for(let y=6;y<48;y+=6){box(0,y,2,4,title);box(238,y,2,4,title)}
  }
  for(const [x,y] of [[7,28],[37,16],[197,34],[180,9],[48,40],[81,11],[207,12],[154,41]])star(x,y,cream,2);
  box(39,12,162,29,mid);box(40,13,160,27,lit);box(41,14,158,25,dark);
  for(const x of [42,196]){box(x,15,2,2,lit);box(x,36,2,2,lit)}
  motif(g,s.icon,false,21,26,title);motif(g,s.icon,true,219,26,lit);
  ctx.font='bold 18px "Microsoft YaHei","Noto Sans SC",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle=mid;ctx.fillText(s.name,121,29,146);ctx.fillStyle=title;ctx.fillText(s.name,120,27,146)
 }
 Q.portrait('手电筒里的星',g=>{g.box(2,3,28,26,navy);g.dot(16,16,11,11,yellow);g.dot(16,16,9,9,dusk);g.star(16,16,cream,7)});
 Q.portrait('两排小方孔',g=>{g.box(1,4,30,24,dusk);for(const y of [6,22])for(let x=3;x<30;x+=5)g.box(x,y,3,3,yellow);plane(g,16,16,aqua)});
 Q.portrait('黑框上的蓝尾巴',g=>{g.box(1,5,30,22,dusk);fish(g,16,16,aqua)});

 const preset=(icon=0,ink=0,edge=0,name='散场先别走')=>({icon,ink,edge,name,spark:true});
 const initial=()=>({draft:preset(),saved:null,on:false});
 const clean=name=>Array.from(name.slice(0,12)).filter(x=>!/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(x)).join('');
 const words=name=>!!name.replace(/[\s\u200b-\u200f\u2060\ufeff]/gu,'');
 function valid(s){
  return !!s&&[0,1,2,3].includes(s.icon)&&[0,1,2,3].includes(s.ink)&&[0,1,2].includes(s.edge)&&
   typeof s.spark==='boolean'&&typeof s.name==='string'&&s.name.length<=12&&s.name===clean(s.name)
 }
 Q.goodLight=s=>!!s&&valid(s.draft)&&typeof s.on==='boolean'&&
  (s.saved===null?!s.on:valid(s.saved)&&words(s.saved.name));
 const state=()=>!S.guest&&Q.goodLight(S.tasks.glw)?S.tasks.glw:initial();
 const key=(name,label,val='',more='')=>`<button class="glw-key" type="button" data-act="glw${name}" data-val="${val}" ${more}>${label}</button>`;
 const preview=(type,s)=>`<span class="glw-sign${s.spark&&!S.quiet&&!reduce?' glw-lit':''}"><canvas data-glw="${type}" role="img" aria-label="${esc(s.name||'空白的灯箱')}"></canvas></span>`;
 const group=(k,name,opts,held)=>`<div class="glw-pick" role="group" aria-label="${name}"><strong>${name}</strong>${opts.map((v,i)=>key(k,v,i,'aria-pressed="'+(held===i)+'"')).join('')}</div>`;
 const same=s=>s.saved&&['icon','ink','edge','name','spark'].every(k=>s.saved[k]===s.draft[k]);
 const status=s=>!words(s.draft.name)?'给中间的空处留几个字吧。':!s.saved?'草稿留在本机。':!same(s)?'改动只留在草稿里。':s.on?'已挂在小屋。':'已从小屋摘下。';
 function panel(s){
  const d=s.draft,can=words(d.name),still=S.quiet||reduce;
  return `<div class="glw-work">
    <div class="glw-preview">${preview('draft',d)}</div>
    <div class="glw-caption"><label for="glw-text">写一小句</label><span id="glw-count">${d.name.length} / 12</span></div>
    <input id="glw-text" autocomplete="off" maxlength="12" placeholder="散场先别走" value="${esc(d.name)}" aria-describedby="glw-count glw-note">
    <div class="glw-row">${key('Set',s.saved?'换上这张':'挂到小屋','',can?'':'disabled')}${s.saved?key('Restore','还原草稿','','title="取回上次挂出的那一版"'):''}</div>
    <small id="glw-note" role="status">${status(s)}</small>
   </div><div class="glw-options">
    ${group('Icon','图案',icons,d.icon)}
    ${group('Ink','底色',inks.map(x=>x[0]),d.ink)}
    ${group('Edge','边框',edges,d.edge)}
    ${still?'<small>已按动效设置停住星光。</small>':key('Spark',d.spark?'让星停下':'让星走一圈','','aria-pressed="'+d.spark+'"')}
   </div>
   ${s.saved?`<div class="glw-gift">
    <span>${s.on?'小屋门口':'收好的图'}</span>${preview('saved',s.saved)}
    <div class="glw-row">${key('Toggle',s.on?'先摘下':'挂回去')+key('Export','存成小图','','title="保存这张静态 PNG，720 × 162"')}
    ${a('den','看我的小屋')+a('tgmClub-9','鱼骨梳回话')+a('finStamp-5','纸飞机回话')}</div></div>`:''}`
 }
 Q.lightBadge=()=>{
  const s=state();
  if(!s.on||S.guest||Q.practicing?.())return '';
  return `<div class="glw-hung"><button type="button" data-go="glwDesk" title="回末排灯箱" aria-label="${esc(s.saved.name)}，回末排灯箱">${preview('saved',s.saved)}</button></div>`
 };
 const samples={
  glwTail:preset(1,1,2,'往右看，鱼尾巴'),
  glwYard:preset(0,0,1,'末排留座'),
  glwLamp:preset(3,3,0,'借我一颗星'),
  glwShow:preset(2,2,1,'扫帚放在门后'),
  glwDesk:preset(2,0,0,'散场先别走')
 };
 function block(r){
  if(r.id==='glwDesk'&&!S.guest)return `<section class="glw" aria-label="末排灯箱">${panel(state())}</section>`;
  if(owns(samples,r.id)){
   return `<figure class="glw-example">${preview(r.id,samples[r.id])}<figcaption>${r.id==='glwDesk'?'回校对席可以做一张。':a('glwDesk','借我做一张')}</figcaption></figure>`
  }
  const i=doors.findIndex(([id])=>id===r.id);if(i<0||!state().saved)return '';
  const id=i?'glwTail':'glwYard';
  return `<aside class="glw-return">${preview(id,samples[id])}<p>${i?'翻过来看看，我特意让它露了一整条尾巴。这回长边短边，都不用你拿尺量。':'尺子搁鱼缸上面了。你看我把猫的耳朵留在里头，梳子也能放平。'}</p>${a('glwDesk','去末排灯箱')}</aside>`
 }

 function hydrate(el){
  const images=el.querySelectorAll('canvas[data-glw]');if(!images.length)return;
  const s=state();
  for(const c of images){
   const id=c.dataset.glw,item=id==='draft'?s.draft:id==='saved'?s.saved:samples[id];
   if(item)banner(c,item)
  }
  const root=el.matches?.('.glw')?el:el.querySelector('.glw');
  if(!root||S.guest)return;
  const field=root.querySelector('#glw-text'),c=root.querySelector('.glw-preview canvas');
  const write=()=>{
   if(S.guest||here().id!=='glwDesk'||!root.isConnected)return;
   const cur=state(),d=cur.draft;
   d.name=clean(field.value);if(d.name!==field.value)field.value=d.name;
   S.tasks.glw=cur;banner(c,d);c.setAttribute('aria-label',d.name||'空白的灯箱');
   root.querySelector('#glw-count').textContent=d.name.length+' / 12';
   root.querySelector('#glw-note').textContent=status(cur);
   root.querySelector('[data-act=glwSet]').disabled=!words(d.name);
   persist()
  };
  field.oninput=e=>{if(!e.isComposing)write()};
  field.oncompositionend=write;
  field.onkeydown=e=>{
   if(e.key==='Enter'&&!e.isComposing){
    e.preventDefault();e.stopPropagation();root.querySelector('[data-act=glwSet]').click()
   }
  }
 }
 function take(s){
  const c=document.createElement('canvas'),target=document.createElement('canvas');
  banner(c,s);target.width=720;target.height=162;
  const ctx=target.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.drawImage(c,0,0,720,162);
  const link=document.createElement('a');
  link.download='栖川末排灯箱.png';link.href=target.toDataURL('image/png');link.click()
 }
 function action(k,val,btn){
  if(!k.startsWith('glw'))return false;
  const root=btn.closest('.glw');if(!root||S.guest||here().id!=='glwDesk')return true;
  const i=+val,s=state(),d=s.draft;
  let focus='[data-act='+k+'][data-val="'+val+'"]';
  if(k==='glwIcon'&&icons[i])d.icon=i;
  else if(k==='glwInk'&&inks[i])d.ink=i;
  else if(k==='glwEdge'&&edges[i])d.edge=i;
  else if(k==='glwSpark')d.spark=!d.spark;
  else if(k==='glwSet'&&words(d.name)){
   s.saved={...d};s.on=true;focus='[data-act=glwToggle]'
  }else if(!s.saved)return true;
  else if(k==='glwToggle')s.on=!s.on;
  else if(k==='glwRestore'){s.draft={...s.saved};focus='#glw-text'}
  else if(k==='glwExport'){take(s.saved);return true}
  else return true;
  S.tasks.glw=s;root.innerHTML=panel(s);hydrate(root);
  focusChoice(root.querySelector(focus));
  if(root.offsetHeight+5<paper.clientHeight)root.scrollIntoView({block:'nearest'});
  persist();return true
 }
 Q.glowPrint=()=>{
  if(S.guest||!state().saved)return;
  const c=document.createElement('canvas');banner(c,state().saved);return c
 };
 Q.modules.push({block,hydrate,action})
})();
