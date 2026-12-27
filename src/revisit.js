// 旧站补链用阅读当日的题签，避免改写当年原楼。保留原来的游戏捷径。
(()=>{
 'use strict';
 const jumps=[
  ['ponyMove','ponyPress','交班簿上，三个人怎么共用一个名字'],
  ['sgnLamp-2','ltnMint','找齐兔子眼睛的两张糖纸'],
  ['mrbPlay-1','slvLesson','橘色弹珠滚出来的那堂课'],
  ['rskLight','rskOrder','这双鞋，左脚和右脚分两家买的'],
  ['rskKnee','rskBulb','蓝架子上那半张演出证'],
  ['rskClub','rskSlip','十年后再照一张毕业相'],
  ['btlAsk-5','btlShore','等过第一夜的人，上过夜话节目'],
  ['lexClass','lexDraft','有位同学给字典装了一份热早饭']
 ];
 for(const [from,to,label] of jumps)if(R[from]&&P[to]){
  const list=Q.more[from]??=[];
  if(![...R[from].links,...list].some(x=>x[0]===to))list.push([to,label])
 }
 // 图片与发言只按署名和年份并置。每次打开重新按当前访客身份判断能否阅读。
 let signed;
 function postings(name,year){
  if(!signed){
   signed=new Map;
   for(const r of Object.values(R)){
    if(!Q.people[r.author]||r.manualOpen||r.teaser||r.renew||r.visibility!=='public')continue;
    const k=r.author+'|'+r.at.slice(0,4);
    if(!signed.has(k))signed.set(k,[]);
    signed.get(k).push(r)
   }
  }
  const me=Q.people[name]?.id;
  return (signed.get(name+'|'+year)||[])
   .filter(r=>Q.inAlmanac?.(r)&&pageAllowed(P[r.page])&&pageAllowed(r))
   .sort((r,s)=>Number(me===r.page)-Number(me===s.page)||r.at.localeCompare(s.at))
 }
 function drawArchive(el,name,year,n){
  const rows=postings(name,year);
  if(!rows.length){
   // 保留这一年的空白。旁边的跳转注明实际日期，不能把旧头像当作身份证明。
   const years=[...signed.keys()].filter(key=>key.startsWith(name+'|')).map(key=>key.slice(-4));
   years.sort((a,b)=>Math.abs(a-year)-Math.abs(b-year)||a-b);
   let nearby;
   for(const other of years)if(other!==year&&(nearby=postings(name,other)[0]))break;
   el.innerHTML=`<small>${year} · 这年没有收进日历的同名发言</small>`+
    (nearby?'<div class="paw-jumps" data-paw-near>'+a(nearby.id,'看看 '+nearby.at.slice(0,10)+' 的同名发言 · '+Q.sites[nearby.site])+'</div>':'');
   return
  }
  const index=(n+rows.length)%rows.length,r=rows[index];
  const quote=r.text.length>42?r.text.slice(0,41)+'…':r.text;
  el.dataset.step=index;
  el.innerHTML=`<small>同年同名　${r.at.slice(5,10)} · ${esc(Q.sites[r.site])}</small>
   <div>${esc(quote)}</div>
   <div class="paw-jumps">${a(r.id,r===P[r.page]?'读这篇原帖':'到第 '+floorNumber(r)+' 楼')}
   ${rows.length>1?b('pawTurn','换一条　'+(index+1)+'/'+rows.length,'','paw-turn'):''}</div>`
 }
 Q.pawHistory=(panel,name,year)=>{
  const el=document.createElement('div');el.className='paw-history';
  el.setAttribute('aria-live','polite');el.dataset.year=year;
  panel.querySelector('.paw-history')?.remove();
  panel.append(el);drawArchive(el,name,year,0)
 };
 Q.modules.push({action(key,v,btn){
  if(key!=='pawTurn')return false;
  const el=btn.closest('.paw-history'),root=el?.closest('.paw-shelf');
  if(!root)return true;
  drawArchive(el,root.dataset.pawName,el.dataset.year,Number(el.dataset.step)+1);
  el.querySelector('.paw-turn')?.focus({preventScroll:true});
  el.scrollIntoView({block:'nearest'});return true
 }})
})();
