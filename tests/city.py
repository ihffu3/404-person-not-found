"""在根目录执行 python -B tests/city.py --routes --doors --layout。
默认核对记录、链接、时间与检索，三个选项另查开局可达性、每户回话及五种屏幕四档字号。
"""
from play import *
import json, random, re

def census(p,verbose=True):
    data=p.evaluate("""()=>{
    const pages=Object.values(P),rows=Object.values(R),uniq=key=>new Set(rows.map(r=>r[key])).size;
    const count=(list,key)=>Object.fromEntries([...new Set(list.map(r=>r[key]))].sort().map(k=>[k,list.filter(r=>r[key]===k).length]));
    const years=rows.map(r=>({year:r.at.slice(0,4)}));
    const valid=k=>!!(R[k]||builtins[k]);
    const bad=[],dateErrors=[],repeats=[],links=[],seen=new Map(),roots=new Set();
    for(const r of rows){
      if(!r.text.trim()||!r.author||!r.at||!r.page||!P[r.page]||0 in r||!Array.isArray(r.links)||r.links.some(x=>!Array.isArray(x)||typeof x[1]!=='string'))bad.push(r.id);
      if(!/^\\d{4}-\\d\\d-\\d\\d \\d\\d:\\d\\d/.test(r.at)||!Number.isFinite(Date.parse(r.at))||r.at.slice(0,10)>r.publicAt.slice(0,10))dateErrors.push(r.id);
      const text=r.text.replace(/\\s/g,'');
      if(seen.has(text)&&!r.renew)repeats.push([r.id,seen.get(text)]);
      seen.set(text,r.id);roots.add(r.root);
      const dests=[...r.links,...(Q.more[r.id]||[])];
      for(const [id] of dests){
       if(!valid(id))bad.push(r.id+' → '+id);else if(R[id]&&R[id].site!==r.site)links.push(r.id+'-'+id)
      }
    }
    for(const id in Q.more)if(!valid(id))bad.push('缺少接入点 '+id);
    for(const p of pages){
      let d=p.at;
      for(const r of p.rows){if(r.at<d)dateErrors.push(r.id+'/' +d);d=r.at}
    }
    const ids=Object.values(Q.people).map(v=>v.id);
    for(const [who,person] of Object.entries(Q.people))if(P[person.id]?.author!==who)bad.push('主页作者 '+who+' → '+person.id);
    const regulars=pages.filter(p=>ids.includes(p.id)&&new Set([p,...p.rows].filter(r=>r.author===p.author).map(r=>r.at.slice(0,4))).size>=4);
    const empty=pages.filter(p=>!p.rows.length&&p.text.includes('？')).map(p=>p.id);
    const one=[...new Set(rows.map(r=>r.author))].filter(w=>new Set(rows.filter(r=>r.author===w).map(r=>r.page)).size===1);
    return {pages:pages.length,rows:rows.length,openPages:pages.filter(pageAllowed).length,openRows:rows.filter(pageAllowed).length,uniqueTexts:seen.size,roots:roots.size,repeated:repeats,authors:uniq('author'),houses:ids.length,regulars:regulars.length,renew:rows.filter(r=>r.renew).length,site:count(rows,'site'),years:count(years,'year'),cross:new Set(links).size,bad,dateErrors,one,empty}
    }""")
    if verbose:print(json.dumps(data,ensure_ascii=False))
    # 第七楼的留底与原楼必须逐字相同。只有附件说明另行署名。
    assert not data['bad'] and not data['dateErrors'] and data['renew']==15
    assert data['repeated']==[['quote','photo-6']]
    assert p.evaluate("R.quote.text===R['photo-6'].text&&R.quote.author===R['photo-6'].author")
    return data

def homes(p):
    stats=p.evaluate("""()=>{
      const owners=Object.entries(Q.people),issues=[],artworks=new Map(),lines=[new Set(),new Set(),new Set()];
      let total=0;
      for(const [name,info] of owners){
        const id=info.id,root=document.createElement('section'),entry=Q.doorbell[id];
        if(info.friends.some(friend=>!Q.people[friend]))issues.push('没有住址的好友 '+id);
        if(!entry||entry.length!==5||entry.some(t=>typeof t!=='string'||!t.trim())||!pageAllowed(R[entry[3]])||R[entry[3]].page===id)issues.push('留言去向 '+id);
        else for(let j=0;j<3;j++){
          if(lines[j].has(entry[j]))issues.push('同句回话 '+id);
          lines[j].add(entry[j])
        }
        root.innerHTML=Q.portraitShelf(name);hydrate(root);
        const pics=root.querySelectorAll('.paw-card canvas');
        if(pics.length!==info.avatars.length)issues.push('只有文字的头像 '+id);
        for(const c of pics){
          const pixels=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
          if(new Set(new Uint32Array(pixels.buffer)).size<5)issues.push('空白头像 '+id);
          const key=c.toDataURL(),prev=artworks.get(key);
          if(prev&&!(prev==='折耳朵'&&name==='半片晴'))issues.push('同图 '+prev+' '+name);
          artworks.set(key,name);total++
        }
      }
      return [owners.length,lines[0].size*2,total,artworks.size,issues]
    }""")
    print('小屋、专属回话、头像、独立图、待查项',stats,flush=True)
    assert not stats[-1]

def sample(p,prefix):
    rows=p.evaluate("""prefix=>Object.values(R).filter(r=>r.id.startsWith(prefix)).map(r=>[r.id,r.author,r.at.slice(0,4),r.text])""",prefix)
    print(prefix,len(rows))
    for r in random.Random(len(rows)).sample(rows,min(10,len(rows))):print(' '.join(r))

def check_archive(p):
    # 逐项审读的查证路径。索引、信件和任务提示不当新材料，原图与引用、原刊与摘编按来源归在一组。
    groups={
        '图栏':'photo photo-4 photo-5 photo-6 quote old now offline ledger ledger-1 ledger-2 help imprRun imprLight',
        '原楼和传抄':'seek seek-3 seek-4 seek-11 seek-12 rules topic topic-2 topic-3 source reprint reprint-2 copies copies-note',
        '题签与原件':'rules-1 rules-3 sub print proof cnrOrders cnrSlip cnrDesk-3',
        '迁站与征询':'migrate migrate-2 migrate-3 seek-13 seek-22 seek-23 claim claim-1 claim-2 errata errata-1 errata-2 relay',
        '后窗':'stool-2 stool-4 stlPair stlBook l62 l62-1 huthalf show guest-2 guest-blue guest-5 guest-lost guest-7 guest-8 guest-9 register blue',
        '广播与交付':'retire retire-1 retire-2 retire-3 schedule deck terms release',
    }
    data=p.evaluate("""groups=>{
     const ids=Object.values(groups).flatMap(s=>s.split(' ')), items=ids.map(k=>R[k]), issue=[];
     for(const id of ids)if(!R[id]||!pageAllowed(R[id])||!R[R[id].root])issue.push(id);
     if(issue.length)return {issue};
     const same=(a,b,msg)=>{if(a!==b)issue.push([msg,a,b])};
     same(R.quote.root,'old','留底');same(R.reprint.root,'source','摘编');
     same(P.photo.rows[5].id,'photo-6','摄影楼号');
     same(R['photo-6'].at,'2008-08-16 20:31','引用时间');
     same(R.photo.at,'2008-08-16 20:08','贴图时间');
     same(R.now.at,'2023-08-16 18:52','收件时间');
     same(R.ledger.at,'2023-08-17 08:16','换图时间');
     same(R.seek.at,'2008-08-17 08:36','发帖时间');
     same(P.sub.visibility,'desk','版务信范围');
     same(P.seek.rows.filter(r=>r.renew&&r.text==='还找。').map(r=>r.at.slice(0,10)).join(','),
       Array.from({length:15},(_,i)=>2009+i+'-08-16').join(','),'续挂日期');
     same(P.copies.rows.filter(r=>r.root==='source').length,10,'摘抄归源');
     const path='/beizhan/today.jpg';
     for(const v of [P.old,P.offline,P.ledger,P.now,P.quote])if(!(v.detail+v.text).includes(path))issue.push(v.id);
     for(const v of ['sub','print'])if(!P[v].detail.includes('3716')||!P[v].detail.includes('找拍黄雨衣的姑娘'))issue.push(v);
     for(const r of Object.values(R))if(!R[r.root]&&!(r.renew&&r.root==='renew'))issue.push('缺少来源 '+r.id);
     return {issue,records:new Set(ids).size,roots:new Set(items.map(r=>r.root)).size,pages:new Set(items.map(r=>r.page)).size}
    }""",groups)
    print('核对材料',data)
    assert not data['issue']

def search_checks(p):
    js=(ROOT/'tests/search.cjs').read_text('utf8')
    log=[]
    def collect(m):
        if m.type=='log':log.append(m.text)
    p.on('console',collect)
    try:p.evaluate("() => {"+js+"}")
    finally:p.remove_listener('console',collect)
    print(log[-1] if log else '完成检索断言')

# 独立页面不要重新声明公共窗体元素，避免按钮回调把贴文函数当成 DOM。
# 用正式脚本的加载次序检查新操作会不会遮住已注册的入口，包括批量注册。
REGISTRY = """(()=>{
 const world=window.QCWorld ||= {};
 const log=window.sceneActions={conflicts:[],count:0};
 for(const channel of ['handlers','moves','maps']){
  let registry;
  Object.defineProperty(world,channel,{
   configurable:true,
   get:()=>registry,
   set(list){
    registry=new Proxy(list,{
     set(obj,name,value){
      if(Object.hasOwn(obj,name)&&obj[name]!==value)log.conflicts.push(channel+'.'+String(name));
      obj[name]=value;log.count++;return true
     }
    })
   }
  })
 }
})()"""


def check_bundle():
    """正式包必须独立于临时工作区。入口包含每个样式与脚本各一次。"""
    html=FILE.read_text(encoding='utf-8-sig')
    paths=re.findall(r'<(?:link|script)\b[^>]*(?:href|src)="([^"]+)"',html)
    sources={p.relative_to(ROOT).as_posix() for p in (ROOT/'src').rglob('*') if p.suffix in ('.css','.js')}
    assert len(paths)==len(set(paths)),[p for p in set(paths) if paths.count(p)>1]
    assert set(paths)==sources,(set(paths)-sources,sources-set(paths))
    print('离线脚本和样式',len(sources),'个，引用均唯一')


def check_actions(page):
    recorded=page.evaluate('sceneActions')
    assert recorded['count'] and not recorded['conflicts'],recorded
    print('场景和交互注册',recorded['count'],'处，无重名覆盖')


def check_bindings():
    shadow=re.compile(r'\b(?:const|function|let|var)\s+(main|paper|dlg|ins)\b')
    issues=[]
    for file in (ROOT/'src').rglob('*.js'):
        if file.name=='browser.js':continue
        for n,line in enumerate(file.read_text('utf8').splitlines(),1):
            m=shadow.search(line)
            if m:issues.append((file.name,n,m[1]))
    assert not issues,('遮蔽共享窗口元素',issues)

def check_mail(p):
 result=p.evaluate("""async()=>{
 S.sound.all=true;S.quiet=true;S.size=1.5;
 const errors=[],uniq=[new Set,new Set,new Set,new Set],topics=Object.keys(Q.doorbell);
 const check=(a,id,what)=>{if(!a)errors.push([id,what])};
 for(const id of topics){
  if(topics.indexOf(id)%5===0)await new Promise(ok=>requestAnimationFrame(()=>setTimeout(ok,8)));
  const talk=Q.doorbell[id],to=talk[3];for(let i=0;i<4;i++)uniq[i].add(talk[i]);
  check(talk.length===5&&talk.every(x=>x?.trim()),id,'fields');
  check(pageAllowed(R[to])&&R[to].page!==id,id,'dest');
  go(id);paper.querySelector('[data-act=greet]').click();
  ins.querySelector('[data-act=postPick][data-val="1"]').click();
  ins.querySelector('textarea').value='测试天气 雨<点>AB';
  ins.querySelector('#postForm button.primary').click();
  check(!dlg.open&&S.ink[id],id,'saved');
  check(paper.scrollWidth<=paper.clientWidth+1,id,'overflow1');
  paper.querySelector('[data-act=postCheck]').click();
  check(Q.doorUnread()===1,id,'read1');paper.querySelector('.postRow').click();
  check(here().id===id&&Q.doorUnread()===0,id,'receipt');
  paper.querySelector('[data-act=postAsk]').click();
  paper.querySelector('[data-act=postCheck]').click();paper.querySelector('.postRow').click();
  const note=paper.querySelector('.postNote');
  check(note.innerText.includes(talk[2])&&note.innerText.includes(talk[0]),id,'text');
  check(paper.scrollWidth<=paper.clientWidth+1,id,'overflow2');
  note.querySelector('.postGo').click();check(here().id===R[to].page&&document.getElementById('r-'+to),id,to)
 }
 const size=JSON.stringify(S).length; S.guest=true;
 go('mailbox');check(!paper.querySelector('.postRow'),'-','secret');
 for(const id of topics){
  if(topics.indexOf(id)%5===0)await new Promise(ok=>requestAnimationFrame(()=>setTimeout(ok,8)));
  go(id);
  check(!paper.querySelector('.postNote,[data-act=greet]')&&!paper.innerText.includes('雨<点>AB'),id,'visitor');
 }
 check(!Q.find('测试天气',{allowed:pageAllowed}).length,'-','index');
 return [topics.length,uniq.map(d=>d.size),size,errors]
}""")
 print('逐户两轮回访',result);assert not result[-1]

def check_picture_focus(p):
 p.keyboard.press('Tab')
 stats=p.evaluate("""async()=>{
  const faults=[],types={},ids=['atlas',...new Set(Q.atlasEntries().flatMap(t=>[t.play,t.start]).filter(t=>P[t]))];
  S.sound.all=true;S.quiet=true;
  let n=0,v=0;
  for(const id of ids){
   S.tabs=[freshTab(id)];S.active=0;render();
   for(const el of [...paper.querySelectorAll('button,input,textarea')]){
    let before=getComputedStyle(el).position;
    if(!['absolute','fixed','sticky'].includes(before)||el.disabled||!el.getClientRects().length)continue;
    types[el.dataset.act]=(types[el.dataset.act]||0)+1;
    let b=el.getBoundingClientRect();el.focus({preventScroll:true});
    n++;if(el.matches(':focus-visible'))v++;
    const a=el.getBoundingClientRect(),now=getComputedStyle(el).position;
    if(before!==now||Math.abs(a.left-b.left)+Math.abs(a.top-b.top)>1)faults.push([id,el.dataset.act,before,now,Math.round(a.left-b.left),Math.round(a.top-b.top)]);
    el.blur()
   }
   if(ids.indexOf(id)%17===0)await new Promise(r=>setTimeout(r,1))
  }
  return [ids.length,n,v,types,faults.length,faults.slice(0,6)]}""")
 print("图上控件焦点",stats,flush=True)
 assert stats[1]>0 and stats[1]==stats[2] and not stats[4],stats

def inspect_sizes(p,sizes):
    faults=[]
    for w,h in sizes:
        p.set_viewport_size(dict(width=w,height=h))
        data=p.evaluate("""async()=>{
        const faults=[],ids=[...new Set(Object.keys(P).concat(Object.keys(builtins)))];
        const stats={pages:0,opened:0,revealed:0};
        const controls=()=>[...paper.querySelectorAll('button,input,textarea,select')];
        const painted=el=>el.getClientRects().length&&el.checkVisibility({visibilityProperty:true});
        const labelled=el=>el.innerText.trim()||el.getAttribute('aria-label')?.trim()||el.title.trim()
          ||[...(el.labels||[])].some(label=>label.innerText.trim())
          ||[...el.querySelectorAll('[aria-label]')].some(child=>child.getAttribute('aria-label').trim());
        S.sound.all=true;S.quiet=true;S.pet=true;
        for(const size of [1,1.25,1.5,2]){
          S.size=size;
          for(const id of ids){
            if(++stats.pages%48===0)await new Promise(ok=>setTimeout(ok,1));
            S.tabs=[freshTab(id)];S.active=0;
            try{render();}catch(e){faults.push([id,size,'ERR',String(e)]);continue}
            function check(phase){
              const x=paper.scrollWidth-paper.clientWidth,y=main.getBoundingClientRect().bottom-innerHeight+42;
              if(x>2||y>2)faults.push([id,size,phase,x,Math.round(y)]);
            }
            const problem=(reason,el)=>faults.push([id,size,reason,el.outerHTML.slice(0,120)]);
            // Edge 在 details 合起时仍会为部分子节点报告矩形，innerText 此时为空。
            // 保留这些原节点，打开折页后逐项核对，不能把收起的操作从测试中删掉。
            const waiting=[];
            check('首屏');
            for(const el of controls()){
              if(!el.getClientRects().length)continue;
              if(!painted(el)&&el.closest('details:not([open])'))waiting.push(el);
              else if(!labelled(el))problem('缺标签',el);
            }
            const shelves=paper.querySelectorAll('details:not([open])');
            if(!shelves.length)continue;
            // 使用页面自己的开关，按文档顺序先开外层，再开内层。
            for(const shelf of shelves){
              if(!painted(shelf))continue;
              const key=shelf.querySelector(':scope > summary');
              if(!key||!painted(key)||!labelled(key)||key.tabIndex<0){
                problem('缺可用开关',shelf);continue;
              }
              key.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
              const b=key.getBoundingClientRect();
              if(!key.contains(document.elementFromPoint((b.left+b.right)/2,(b.top+b.bottom)/2))){
                problem('开关被遮挡',key);continue;
              }
              key.click();
              if(!shelf.open){problem('无法展开',shelf);continue}
              stats.opened++;
              check('展开 '+key.innerText.slice(0,24));
            }
            for(const el of waiting){
              if(!paper.contains(el)||!painted(el))problem('展开后操作不可见',el);
              else stats.revealed++;
            }
            for(const el of controls()){
              if(painted(el)&&!labelled(el))problem('展开后缺标签',el);
            }
          }
        }
        return {faults,stats}
        }""")
        bad=data['faults']
        if bad:faults.append((w,h,bad))
        print('layout',w,h,len(bad),bad[:6],data['stats'],flush=True)
        assert data['stats']['opened']>0
    return faults

def check_routes(p):
    """按初次访问能点的站内链接逐层走，不借助搜索、存档或猜地址。"""
    result=p.evaluate("""async()=>{
      S.sound.all=S.quiet=true;
      const ids=Object.values(P).filter(pageAllowed).map(r=>r.id), edges=new Map(), bad=[];
      for(const id of [...ids,'atlas']){
        S.tabs=[freshTab(id)]; S.active=0; render();
        if(paper.dataset.page!==id)bad.push([id,'未打开']);
        const links=new Set();
        for(const b of paper.querySelectorAll('[data-go]')){
          if(b.disabled||!b.getClientRects().length||b.closest('details:not([open])'))continue;
          const dest=b.dataset.go,r=R[dest];
          if(r&&pageAllowed(r)&&pageAllowed(P[r.page]))links.add(r.page);
          else if(!builtins[dest])bad.push([id,dest]);
        }
        edges.set(id,links);
        if(edges.size%40===0)await new Promise(resolve=>setTimeout(resolve,1));
      }
      function from(roots){
        const seen=new Map(roots.map(id=>[id,0]));
        for(const [id,d] of seen)for(const dest of edges.get(id)||[]){
          if(!seen.has(dest))seen.set(dest,d+1);
        }
        return {miss:ids.filter(id=>!seen.has(id)),depth:Math.max(...seen.values())}
      }
      return {pages:ids.length,sites:from(Object.keys(Q.sites)),atlas:from(['atlas']),bad}
    }""")
    print('开局直达性',result,flush=True)
    assert not (result['bad'] or result['sites']['miss'] or result['atlas']['miss'])

if __name__=='__main__':
    check_bindings()
    check_bundle()
    if '--routes' in sys.argv:
        with game() as p:check_routes(p)
    if '--doors' in sys.argv:
        with game(390,844) as p:check_mail(p)
    with game(init=REGISTRY) as p:
        check_actions(p)
        census(p)
        check_archive(p)
        homes(p)
        search_checks(p)
        for flag in sys.argv:
            if flag.startswith('--sample='):sample(p,flag.split('=',1)[1])
        if '--layout' in sys.argv:
            check_picture_focus(p)
            problems=inspect_sizes(p,[(1366,768),(1920,1080),(1280,720),(390,844),(320,675)])
            assert not problems,'布局或控件标签待核'
