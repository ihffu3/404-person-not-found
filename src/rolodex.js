'use strict';
// 风铃小屋的好友录。只取公开小屋自己填写的名片，串门也只沿名片上的链接走。
(() => {
 const size=8;
 const fields={name:'昵称',hobby:'爱好',avatar:'头像',sig:'签名',online:'上线时段'};
 const nickname=new Intl.Collator('zh-CN',{numeric:true});
 const clean=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/(\d{4})年/g,'$1').replace(/[\s\p{P}\p{Z}]/gu,'');
 const query=s=>typeof s==='string'?s.trim().slice(0,64):'';
 const pad=i=>String(i).padStart(3,'0');
 const yearOf=s=>s.slice(0,4);
 function roster(){
  const members=[];
  for(const [name,h] of Object.entries(Q.people)){
   const p=P[h.id];
   if(!p||p.site!=='home'||p.author!==name||p.hideList||p.visibility!=='public'||!pageAllowed(p))continue;
   members.push({name,id:h.id,hobby:h.hobby,sig:h.sig,online:h.online,photos:h.avatars.slice(),number:members.length+1})
  }
  const byName=new Map(members.map(m=>[m.name,m]));
  for(const m of members)m.friends=Q.people[m.name].friends.map(n=>byName.get(n)).filter(Boolean);
  return members
 }
 function find(v){
  const members=roster(),years=[...new Set(members.flatMap(m=>m.photos.map(yearOf)))].sort();
  const year=years.includes(v.year)?v.year:'',field=typeof v.field==='string'&&owns(fields,v.field)?v.field:'';
  const q=query(v.q),key=clean(q);
  const splitYears=(!field||field==='avatar')?q.normalize('NFKC').replace(/(20\d\d)\s*年?/g,' $1 '):q;
  const words=splitYears.split(/\s+/).map(clean).filter(Boolean);
  const host=members.find(m=>m.id===v.rollWho),back=!!host&&v.rollSide==='back',sorted=v.rollSort==='name';
  const pool=host?(back?members.filter(m=>m.friends.includes(host)):host.friends):v.rollWho?[]:members;
  const matches=[];
  for(const m of pool){
   const photos=m.photos.filter(s=>!year||yearOf(s)===year);
   if(!photos.length||q&&!words.length)continue;
   const data=['name','hobby','sig','online'].filter(k=>!field||field===k).map(k=>clean(m[k]));
   const needs=words.filter(word=>!data.some(t=>t.includes(word)));
   // 一次报出的年份、颜色和图案要落在同一张头像上。
   const pics=needs.length&&(!field||field==='avatar')?photos.filter(s=>needs.every(w=>clean(s).includes(w))):[];
   if(needs.length&&!pics.length)continue;
   const chosen=needs.length?pics.at(-1):photos.at(-1);
   matches.push({m,chosen,first:(!field||field==='name')&&key===clean(m.name)})
  }
  if(sorted||key)matches.sort((x,y)=>Number(y.first)-Number(x.first)||(sorted?nickname.compare(x.m.name,y.m.name):0));
  const pages=Math.max(1,Math.ceil(matches.length/size)),page=Math.max(1,Math.min(pages,Number.isInteger(v.rollPage)?v.rollPage:1));
  return {q,words,year,years,field,host,back,sorted,members,pool,matches,pages,page}
 }
 const option=(value,label,sel)=>`<option value="${esc(value)}"${value===sel?' selected':''}>${esc(label)}</option>`;
 function controls({q,field,years,year,sorted}){
  return `<form id="rollForm" autocomplete="off" role="search" aria-label="找风铃屋主">
   <div class="roll-line">
    <select id="rollField" name="field" aria-label="查哪一栏">${option('','全部资料',field)}${Object.entries(fields).map(([k,t])=>option(k,t,field)).join('')}</select>
    <input id="rollQuery" type="search" name="q" maxlength="64" aria-label="找昵称、爱好或头像等" placeholder="试试 空格键 或 左钳" value="${esc(q)}">
    <button class="roll-find" type="submit">查找</button>
    ${b('rollClear','重填','','roll-link')}
   </div>
   <div class="roll-options">
    <label>头像年份 <select id="rollYear" name="year">${option('','不限',year)}${years.map(y=>option(y,y,year)).join('')}</select></label>
    <select id="rollSort" name="sort" aria-label="名片顺序">${option('','原册顺序',sorted?'name':'')}${option('name','昵称拼音',sorted?'name':'')}</select>
    <small>线索间加空格，点头像看大图。</small>
   </div>
  </form>`
 }
 function marked(d,field,text){
  return !d.field||d.field===field?Q.highlight(text,d.words):esc(text)
 }
 function strip(m,chosen,d){
  const images=m.photos.map(s=>`<canvas width="32" height="32" data-paw-pic="${esc(s)}" title="${esc(s)}" aria-hidden="true"${s===chosen?' class="roll-chosen"':''}></canvas>`).join('');
  return `<button type="button" class="roll-pic" data-act="profile" data-val="${esc(m.name)}" aria-label="${esc(m.name)}的头像沿革，${esc(m.photos.join('，'))}">
   <span class="roll-strip">${images}</span>
   <span class="roll-cap"><b>${d.year?'该年头像':'头像簿'}</b> ${marked(d,'avatar',chosen)}</span>
  </button>`
 }
 function card({m,chosen},d){
  const name=esc(m.name),links=m.friends.map(f=>a(f.id,f.name,'roll-link')).join(' ');
  return `<article class="roll-card" data-roll-id="${esc(m.id)}" aria-label="${name}的小屋名片">
    <div class="roll-head"><h2>${a(m.id,m.name,'roll-link')}</h2><span class="roll-num">No. ${pad(m.number)}</span></div>
    ${strip(m,chosen,d)}
    <dl>${['hobby','sig','online'].map(k=>`<div><dt>${k==='online'?'上线':fields[k]}</dt><dd>${marked(d,k,m[k])}</dd></div>`).join('')}</dl>
    <div class="roll-friends"><span>好友</span> ${links||'还没挂链接'}</div>
    <div class="roll-buttons">${a(m.id,'进小屋','roll-key')}${b('author','查发言',m.name,'roll-key')}${m.friends.length?b('rollCircle','串门 · '+m.friends.length,m.id,'roll-key','aria-label="沿'+name+'的好友名单串门"'):''}</div>
  </article>`
 }
 function circle(d,v){
  if(!v.rollWho)return '';
  const t=tab();
  const previous=t.stack[t.at-1]?.id==='roll'?b('rollBack','退回上一本','','roll-link'):'';
  return `<div class="roll-circle">
   ${d.host?`<strong>${d.back?'把':'从'} ${a(d.host.id,d.host.name,'roll-link')} ${d.back?'列为好友的屋主':'的好友名单串门'}</strong>
   ${b('rollSide',d.back?'看这户的好友':'谁也挂了这户的链接？','','roll-key')}`:'这户没有公开名片。'}
   ${previous}${b('rollAll','翻回全册','','roll-link')}
  </div>`
 }
 function pager(d,bottom=false){
  const {page,pages,matches}=d;
  const jump=bottom?`<span>第 ${page} / ${pages} 页</span>`:
   `<select id="rollJump" aria-label="跳到第几页">${Array.from({length:pages},(_,i)=>option(i+1,`${i+1} / ${pages} · ${matches[i*size].m.name}`,page)).join('')}</select>`;
  return `<nav class="roll-pager" title="在名片上用左右方向键翻页" aria-label="${bottom?'页尾':'页首'}翻页">
   ${b('rollPrev','上页','','roll-key',page===1?'disabled':'')}
   ${jump}
   ${b('rollNext','下页','','roll-key',page===pages?'disabled':'')}
   ${bottom?b('rollTop','回到查找','','roll-link'):''}
  </nav>`
 }
 function results(d,v){
  if(!d.matches.length){
   const link=d.q&&(d.field||d.year||v.rollWho)?b('rollLoose','在全册找同样的词','','roll-key'):'';
   return `<div class="roll-empty" id="rollStatus" tabindex="-1" role="status"><strong>这几项没对上。</strong>
    <p>${!d.pool.length?'这里没有可翻的公开名片。':d.q&&!d.words.length?'只写标点找不到人。':d.year?'年份指换头像的年份。忘了哪一年的话，可以先去掉年份。':'只收小屋里公开的名片。试试昵称的一部分，或头像上的一件小东西。'}</p>
    ${d.year?b('rollAnyYear','不限年份','','roll-key'):''}${link}${b('rollAll','重翻全册','','roll-key')}
   </div>`
  }
  const from=(d.page-1)*size,rows=d.matches.slice(from,from+size);
  return `<div class="roll-count">
   <strong id="rollStatus" tabindex="-1" role="status">共 ${d.matches.length} 户${d.pages>1?`　${from+1}–${from+rows.length}`:''}</strong>
   ${d.pages>1?pager(d):b('rollTop','再找找','','roll-link')}
  </div>
  <div class="roll-grid">${rows.map(x=>card(x,d)).join('')}</div>
  ${d.pages>1?pager(d,true):''}`
 }
 Q.roll=function(v=here()){
  const d=find(v);
  return frame('home',`<section class="roll-book" aria-labelledby="rollTitle">
    <div class="roll-cover"><h1 id="rollTitle">街坊通讯录</h1><span>风铃小屋 · 全册 ${d.members.length} 户</span></div>
    ${circle(d,v)}${controls(d)}${results(d,v)}
   </section>`,'data-skin="sea"')
 };
 function focusRoll(id,placement){
  const el=$(id);
  if(!el||!paper.contains(el))return;
  el.focus({preventScroll:true});
  if(placement)el.scrollIntoView({block:placement,inline:'nearest',behavior:'instant'})
 }
 function change(fields,focus='rollStatus'){
  Object.assign(here(),{rollPage:1,rollFocus:''},fields);
  refresh();
  focusRoll(focus,focus==='rollStatus'?'start':'nearest');
  persist()
 }
 function applyForm(form,focus){
  const fd=new FormData(form);
  change({q:query(fd.get('q')),field:fd.get('field'),year:fd.get('year'),rollSort:fd.get('sort')},focus)
 }
 function turn(step){
  const jump=$('rollJump');
  if(!jump)return;
  const page=Number(jump.value)+step;
  if(page>=1&&page<=jump.options.length)change({rollPage:page})
 }
 Q.modules.push({
  hydrate(el){
   const book=el.querySelector('.roll-book');
   if(!book)return;
   for(const c of book.querySelectorAll('canvas[data-paw-pic]'))Q.paintPortrait(c,c.dataset.pawPic);
   const form=book.querySelector('#rollForm'),jump=book.querySelector('#rollJump');
   form.onchange=e=>{if(e.target.matches('select'))applyForm(form,e.target.id)};
   if(jump)jump.onchange=()=>turn(0);
   book.onkeydown=e=>{
    if(e.isComposing||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest('input,select,textarea')||!jump)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)}
   };
   // 返回通讯录时按本页的控件位置恢复焦点。名片内容和私人往来不进历史。
   book.querySelectorAll('button').forEach((btn,i)=>{btn.id='rollBtn'+i});
   book.onclick=e=>{
    const button=e.target.closest('button');
    if(button&&(button.dataset.go||['rollCircle','author','profile'].includes(button.dataset.act)))here().rollFocus=button.id
   }
  },
  after(v){
   if(v.id!=='roll'||S.hidden||dlg.open||!/^rollBtn\d{1,3}$/.test(v.rollFocus))return;
   focusRoll(v.rollFocus)
  },
  submit(form){
   if(form.id==='rollForm'&&here().id==='roll'&&!S.hidden&&!dlg.open)applyForm(form)
  },
  action(key,val){
   if(!key.startsWith('roll'))return false;
   if(S.hidden||dlg.open)return true;
   if(key==='rollFind'){go('roll',{q:query(val)});return true}
   const v=here();
   if(v.id!=='roll')return false;
   const clear={q:'',field:'',year:''};
   switch(key){
    case 'rollClear':change(clear,'rollQuery');break;
    case 'rollAll':change({...clear,rollWho:'',rollSide:''},'rollQuery');break;
    case 'rollLoose':change({field:'',year:'',rollWho:'',rollSide:''});break;
    case 'rollAnyYear':change({year:''});break;
    case 'rollTop':focusRoll('rollQuery','center');break;
    case 'rollPrev':turn(-1);break;
    case 'rollNext':turn(1);break;
    case 'rollBack':if(tab().stack[tab().at-1]?.id==='roll')travel(-1);break;
    case 'rollSide':change({...clear,rollSide:v.rollSide==='back'?'':'back'},'rollField');break;
    case 'rollCircle':
     if(roster().some(m=>m.id===val))go('roll',{rollWho:val});
     break;
    default:return false
   }
   return true
  }
 })
})();
