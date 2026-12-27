'use strict';
const crabPoses=[['高高举起',15,1],['抱在怀里',7,13],['当成帽子',6,4]];
function petLook(){
 const pose=!S.guest&&crabPoses[S.tasks.crab-1],claw=!S.guest&&Q.petClaw?.();
 return {pose,claw,label:[claw?.name,pose&&'北栈红票 · '+pose[0]].filter(Boolean).join(' · ')}
}
// 动作里票跟着钳子走，头像、纪念照和任务栏仍用接力画上的原位。
function petTicket(ctx,pose){
 if(!pose)return;
 const [,x,y]=pose;
 ctx.fillStyle='#612641';ctx.fillRect(x-1,y-1,10,6);
 ctx.fillStyle='#fc594e';ctx.fillRect(x,y,8,4);
 ctx.fillStyle='#ffefa1';ctx.fillRect(x+1,y+1,4,1);ctx.fillRect(x+6,y,1,1);ctx.fillRect(x+6,y+2,1,2)
}
// 第十四格、桌面、任务栏和小蟹自己的窗口都用同一张 24 × 24 的图。
function paintPet(can,look=petLook()){
 const {pose,claw,label}=look;
 if(can.dataset.pet===label)return;
 const ctx=can.getContext('2d');
 if(claw)claw.paint(can);
 else{ctx.clearRect(0,0,24,24);ctx.drawImage(jewel('crab'),0,0)}
 petTicket(ctx,pose);
 can.dataset.pet=label
}
function touchPet(){
 if(S.guest)return;
 const remembered=S.tasks.crabHome||S.lastSite,{pose,claw}=petLook();
 const greeting=claw?`<span>换上了</span><span>${claw.name}。</span>`:'左钳是<span>白菜帮画的。</span>';
 const ticket=pose?`它把<span>北栈的红票</span><span>${pose[0]}。</span>`:'三号机的头像接力还空着最后一格。';
 const visit=Q.crabVisit?.()||'';
 const home=`<div class="petHome">${icon('crab')}<div><b>咔哒，${greeting}</b><p>${ticket}</p></div></div>`;
 const ways=`<div class="choices">${b('remember','让小蟹记下这页')}${remembered?a(remembered,'带我回「'+pageTitle(remembered)+'」'):''}${a('relayPic','去机房画一笔')}${a('cabbage','找白菜帮')}</div>`;
 modal('寄居在桌面的第十四只',visit?visit+ways+home:home+ways,visit?'crabWindow':'');
}
function crabDrawing(){
 const all=['三号机','石头汤','纸飞机','小光圈','照相丁','桃核','卷边地图','蚊香卷','水塔下','九号窗','老贺','白菜帮','折耳朵','你'];
 return `<div class="crabbook"><div class="cells">${all.map((name,i)=>`<button data-act="cell" data-val="${i}" aria-label="第 ${i+1} 格，${name}"><canvas width="24" height="24" data-cell="${i}"></canvas><small>${i+1}</small></button>`).join('')}</div>
 <p id="pieceCaption">第 14 格　·　给小蟹添一笔，夹好这张票。</p>
 <div class="choices">${crabPoses.map(([t],i)=>b('drawCrab',t,i+1,'tool','aria-pressed="'+(S.tasks.crab===i+1)+'"')).join('')}</div>
 ${S.tasks.crab?'白菜帮　「这下它可以坐船了！」'+b('touch','看看桌上的小蟹'):''}</div>`
}
function crabFrame(can,n){
 if(n===13&&S.tasks.crab)return paintPet(can);
 const ctx=can.getContext('2d'),crab=jewel('crab');
 ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,24,24);
 if(n===13&&!S.tasks.crab){ctx.fillStyle='#145569';ctx.font='bold 16px monospace';ctx.fillText('?',8,18);return}
 const spots=[[8,13,8,5],[6,10,12,3],[8,8,4,5],[13,8,5,5],[4,12,2,4],[18,12,3,4],[7,17,4,3],[12,17,5,3],[3,16,5,3],[16,16,5,3],[7,10,11,6],[0,3,8,10],[16,3,8,10]];
 for(const [x,y,w,h]of spots.slice(0,n+1))ctx.drawImage(crab,x,y,w,h,x,y,w,h);
 if(n>11&&n<13)ctx.drawImage(crab,0,3,8,10,0,3,8,10);
}
Q.modules.push({
 before(p){
  const person=Q.people[p.author];
  if(!person||person.id!==p.id)return '';
  const friends=person.friends.map(name=>[who(name),name]).filter(([id])=>id);
  return `${p.id==='cabbage'?'<div id="pool" data-sea><div><h2>夏天别关窗</h2>﹡ 风铃响了，算我来过 ﹡</div></div>':''}
  <div class="home-strip">${icon(person.ico)}<div><b>${esc(p.author)}</b>　${esc(person.online)}<br><small>${esc(person.hobby)}</small></div>
  ${b('profile','头像沿革',p.author)}${S.guest?'':S.ink[p.id]&&Q.doorNote?b('postRead','看留言',p.id):b('greet',S.ink[p.id]?'改脚印':'留脚印',p.id)}</div>
  ${friends.length?'<div class="choices"><small>常去串门　</small>'+friends.map(([id,name])=>a(id,name)).join('')+'</div>':''}
  ${!S.guest&&S.ink[p.id]?(Q.doorNote?.(p.id)??`<div class="guestnote"><b>值班校对员　·　2023-08-17</b><p>${esc(S.ink[p.id])}</p></div>`):''}`
 },
 hydrate(el){
  for(const x of el.querySelectorAll('.petHome canvas'))paintPet(x);
  for(const x of el.querySelectorAll('[data-cell]'))crabFrame(x,Number(x.dataset.cell))
 },
 action(key,val){
  if(S.guest&&(key==='remember'||key==='drawCrab'))return true;
  switch(key){
   case 'remember':S.tasks.crabHome=here().id;persist();touchPet();notify('小蟹记下来了。');break;
   case 'cell':{
    const i=+val,words=['先勾个壳底。','肚皮要厚一点。','点左眼。','把黑豆眼摆正了。','两边都要鼓出来。','再添一边。','这里该有一只脚。','两边得站得稳。','又长出了一条腿。','现在可以横着走。','肚皮上添个笑脸。','白菜帮画的左钳。','右钳是反过来描的。','该轮到你了，下面选一个画法。'];
    $('pieceCaption').textContent=(i+1)+'　·　'+words[i];break;
   }
   case 'drawCrab':S.tasks.crab=+val;S.pet=true;refresh();notify('小蟹带着红票住上桌面啦。也能从「开始」叫它。');break;
   case 'profile':{
    const h=Q.people[val];
    modal(val+'　/　小屋名片',`<div class="diary">${icon(h.ico)}<div><b>${esc(h.sig)}</b><br>${esc(h.online)}　·　${esc(h.hobby)}</div></div>${Q.portraitShelf?Q.portraitShelf(val):h.avatars.map(t=>`<p>${esc(t)}</p>`).join('')}${b('author','查找公开发言',val)}`);break;
   }
   case 'greet':
    if(S.guest||!P[val]||Q.people[P[val].author]?.id!==val)return true;
    if(Q.doorWrite){Q.doorWrite(val);break}
    modal('风铃留言本',`<form id="greeting" data-page="${esc(val)}"><label for="greetingText">给 ${esc(P[val].author)} 留一句</label><textarea id="greetingText" rows="3" maxlength="120" required>${esc(S.ink[val]||'')}</textarea><div class="splitfoot"><small>只在这台电脑里保存</small><button class="primary">盖个脚印</button></div></form>`);break;
   default:return false
  }return true
 },
 submit(form){
  if(form.id==='greeting'&&!S.guest){
   const note=$('greetingText').value.trim().slice(0,120);if(!note)return notify('写点什么再盖章吧。');
   S.ink[form.dataset.page]=note;shut();refresh();notify('留言本上多了一枚脚印。')
  }
 }
});
