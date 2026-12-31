"""python -B tests/reading.py  在临时离线 Edge 中检查阅读、原楼和支线返回。
追加 --all 可检查每一页原有的正文操作与地址是否仍在。
追加 --shots 生成三对真实桌面对照图。--counts 统计两种模式下相同页面首屏可见的文字和动作。
"""
import sys
from play import ROOT, Player, browser_pool, game


def desk(p):
    """用玩家的排版开关进入精简阅读，保持现场和工具两项偏好。"""
    t = Player(p)
    prefs = p.evaluate("[QCWorld.classic(),S.river.flags.free]")
    if not p.evaluate("Q.compactReading()"):
        assert not p.locator('#paper .qr-read').count()
        t.cmd('start')
        t.click('#drawer [data-w=simplify]')
    assert p.evaluate("Q.compactReading()")
    assert p.evaluate("[QCWorld.classic(),S.river.flags.free]") == prefs
    return t


def reading(t):
    p = t.p
    t.url('bbs.qc/photo/2180')
    t.cmd('whole', 'photo')
    # 原帖与原图、7 楼与支线的入口全保留。未展开的闲聊也可通过搜全城命中。
    assert p.is_visible('#r-photo > .choices [data-go=now]')
    assert p.is_visible('#r-photo .added-links [data-go=quote]')
    assert p.evaluate("""()=>{
        const r=paper.querySelector('#r-photo [data-go=quote]').getBoundingClientRect();
        return r.bottom<=paper.getBoundingClientRect().bottom
    }"""), '看整帖后要能直接看到留底入口'
    assert p.is_visible('#r-photo-4 [data-go=imprRun]')
    assert p.is_visible('#r-photo-6 [data-go=quote]')
    assert p.is_visible('#r-photo-2') and p.locator('.qr-full').first.get_attribute('aria-pressed')=='true'
    t.key('.qr-full','Enter')
    assert not p.is_visible('#r-photo-2')
    t.key('#paper .qr-fold summary', 'Enter')
    assert p.is_visible('#r-photo-2')
    t.link('imprRun', '#r-photo-4 ')
    t.cmd('back')
    assert p.is_visible('#r-photo-2')
    t.key('#paper .qr-fold summary', 'Space')
    assert not p.is_visible('#r-photo-2')
    t.find('我小时候以为它是月亮')
    t.route('photo')
    assert p.is_visible('#r-photo-2.located mark')
    assert p.evaluate("""()=>{
        const r=$('r-photo-2').getBoundingClientRect(),v=paper.getBoundingClientRect();
        return r.top>=v.top-1&&r.bottom<=v.bottom+1
    }""")
    t.cmd('clip', 'photo-2')
    assert p.evaluate("S.clips[0].id==='photo-2'")
    t.url('bbs.qc')
    assert not p.is_visible('.g-row .g-title small')
    assert not p.is_visible('.g-row .g-recent')
    assert p.evaluate("""()=>paper.querySelector('.g-row .g-title').getBoundingClientRect().bottom
        <=paper.getBoundingClientRect().bottom"""), '论坛最近主题应在第一屏可见'
    t.click('.g-tabs button:has-text("显示摘要")')
    assert p.is_visible('.g-row .g-title small')
    assert p.is_visible('.g-row .g-recent')
    t.key('.qr-intro summary', 'Space')
    assert p.is_visible('#r-forum .quote-text')
    t.url('bbs.qc/stool')
    for key in ['show','quote','stlLost']:
        assert p.is_visible(f'#r-stool [data-go="{key}"]')
    t.click('.qr-full')
    assert p.is_visible('#r-stool-1 .signature')
    t.click('.qr-full')
    assert not p.is_visible('#r-stool-2')
    t.link('stlLost')
    assert p.locator('.qr-menu [data-act=atlasReturn]').count()==1
    t.key('.qr-menu > summary','Enter')
    t.cmd('atlasReturn')
    t.route('atlas')
    t.link('stlLost')
    t.cmd('atlasReturn')
    t.route('atlas')
    for url in ['paper.qc', 'u.wind', 'archive.qc', 'dv.qc', 'fm.qc']:
        t.url(url)
        assert not p.is_visible('.g-list .qr-excerpt')
        t.key('.g-tabs .qr-excerpts', 'Enter')
        assert p.is_visible('.g-list .qr-excerpt')


def visitors(t):
    p = t.p
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    t.url('bbs.qc/lost/3716')
    t.cmd('only')
    t.key('#r-renew-2016 summary', 'Enter')
    assert p.is_visible('#r-renew-2016 .signed')
    assert not p.locator('#paper [data-act=member],#paper [data-act=clip],#paper [data-go=relay]').count()
    assert p.evaluate('!S.clues.only&&!S.clips.length')
    t.link('missing', '#r-renew-2016 ')
    t.route('missing')
    t.cmd('back')
    assert p.is_visible('#r-renew-2016 .signed')
    assert p.evaluate('S.guest&&!S.clues.only')


def layers(t):
    p = t.p
    def visit(page):
        t.url(p.evaluate("id=>address(id)",page))
    visit('frqCut')
    assert p.is_visible('.qr-action [data-go=frqDial]')
    assert not p.is_visible('.lead [data-go=frqFruit]')
    t.key('.qr-more summary','Enter')
    t.link('frqFruit','.lead ')
    t.cmd('back')
    assert p.is_visible('.lead [data-go=frqFruit]')
    assert not p.is_visible('#r-frqCut-1')
    t.key('.qr-full','Space')
    assert p.is_visible('#r-frqCut-1')
    quote=p.inner_text('#r-frqCut-1 .quote-text')
    t.cmd('clip','frqCut-1')
    assert p.evaluate('S.clips.some(c=>c.id==="frqCut-1")')
    t.key('.qr-full','Enter')
    t.find(quote[:12])
    assert p.is_visible('#r-frqCut-1.located')
    t.key('.qr-menu summary','Enter')
    assert p.is_visible('.site-mast [data-go=dv]')
    visit('abcLesson')
    assert p.is_visible('#paper .abc-desk') and not p.is_visible('#r-abcLesson .quote-text')
    t.key('.qr-source summary','Space')
    assert p.is_visible('#r-abcLesson .quote-text')
    t.key('[data-w=benchOpen]','Enter')
    t.key('[data-w=benchClose]','Enter')
    assert p.is_visible('#r-abcLesson .quote-text')
    visit('forum')
    assert not p.is_visible('.sf-list .jump')
    t.key('.qr-picks summary','Enter')
    assert p.is_visible('.sf-list .jump')
    t.key('.qr-options summary','Space')
    t.cmd('guideMode',1)
    assert p.is_visible('.g-tabs [data-act=guideMode][aria-pressed=true]')
    assert p.is_visible('.g-list .g-row')


def accessible(t):
    p = t.p
    for w,h,size in [(1280,720,1.25),(390,844,1)]:
        p.set_viewport_size({'width':w,'height':h})
        p.evaluate("size=>{S.size=size;S.quiet=true;render()}",size)
        t.url(p.evaluate("address('frqCut')"))
        pane = p.locator('#paper')
        tree = pane.aria_snapshot()
        assert '接着读' in tree and '铜秤响' not in tree and '瓶子搁在窗框里' not in tree
        t.key('.qr-copy button','Enter')
        assert p.locator('.qr-copy button').get_attribute('aria-expanded') == 'true'
        assert '铜秤响' in pane.aria_snapshot()
        t.key('.qr-full','Enter')
        assert '瓶子搁在窗框里' in pane.aria_snapshot()
        p.reload()
        assert p.is_visible('.qr-talk[open] .reply') and p.is_visible('.qr-later')
        t.key('.qr-full','Space')
        t.key('.qr-copy button','Space')
        assert not p.is_visible('.qr-later')
        assert '瓶子搁在窗框里' not in pane.aria_snapshot()
        t.url(p.evaluate("address('pgrBook')"))
        assert '空当里有没有别的话' not in pane.aria_snapshot()
        t.key('.lead > details summary','Enter')
        assert '空当里有没有别的话' in pane.aria_snapshot()
        t.url(p.evaluate("address('hut3')"))
        t.key('.qr-menu > summary','Space')
        assert '头像沿革' in pane.aria_snapshot() and p.is_visible('.qr-home .jump')
        t.key('.qr-menu > summary','Enter')
        assert '头像沿革' not in pane.aria_snapshot()
        t.url(p.evaluate("address('press')"))
        t.key('.qr-options summary','Enter')
        p.select_option('.g-year',index=1)
        assert p.evaluate("here().binder===paper.querySelector('.g-year').value")
        assert p.is_visible('.qr-options[open] .g-year')
        t.key('.qr-picks summary','Enter')
        assert p.is_visible('.qr-picks[open] [data-go=offline]')
        assert p.evaluate('paper.scrollWidth<=paper.clientWidth+1')


def receipts(t):
    p = t.p
    for tag, phrase in [('cs', '找着了。谢谢大家。'), ('ch', '还找。')]:
        p.evaluate("""ending=>{
            S.ending=ending;
            go('seek',{only:true,lastReply:true})
        }""", tag)
        assert p.inner_text('#r-seek-end p') == phrase
        assert p.evaluate("""()=>{
            const v=paper.getBoundingClientRect(),last=$('r-seek-end').getBoundingClientRect();
            const prev=$('r-renew-2023').getBoundingClientRect();
            return prev.top>=v.top-1&&prev.bottom<last.bottom&&last.bottom<=v.bottom+1
        }""")


def layouts(t):
    p = t.p
    for w,h,size in [(1280,720,1.25),(1280,720,1.5),(390,844,1),(320,675,1),(320,675,2)]:
        p.set_viewport_size({'width': w, 'height': h})
        p.evaluate('size=>{S.size=size;S.quiet=true;render()}', size)
        t.url('bbs.qc/lost/3716')
        t.cmd('only')
        visible = p.evaluate("""()=>{
            const v=paper.getBoundingClientRect();
            return [...paper.querySelectorAll('.reply .quote-text')].filter(el=>{
                const r=el.getBoundingClientRect();
                return r.top>=v.top&&r.bottom<=v.bottom
            }).length
        }""")
        assert visible >= (2 if size == 2 else 15), (w,h,size,visible)
        assert p.evaluate("paper.scrollWidth<=paper.clientWidth+1&&!paper.getAnimations({subtree:true}).some(a=>a.animationName==='qr-print')")
        t.cmd('only')
        assert p.is_visible('#r-seek-4 [data-go=photo-6]')
    t.url(p.evaluate("address('winClass')"))
    t.key('.lead > details summary','Enter')
    assert p.evaluate('paper.scrollWidth<=paper.clientWidth+1')


def invitation(p):
    t=desk(p);c=t.cmd;e=p.evaluate
    route=lambda id:t.url(e('id=>address(id)',id))
    route('raceMeet')
    assert '3 楼' in p.inner_text('.qr-attached')
    assert not p.locator('.qr-has-photo canvas').count()
    t.click('.qr-attached')
    tile=p.locator('#r-raceMeet-2 .qr-enclosed')
    tile.locator('canvas').wait_for()
    assert tile.evaluate('b=>document.activeElement===b')
    assert not e("S.tasks.rly||Q.hasEcho('raceMeet-2')")
    t.link('rlyLine','#r-raceMeet-2 ');t.route('rlyLine')
    assert p.is_visible('.qr-picture[data-go=rlyStart]')
    assert '继续' not in p.inner_text('.qr-picture')
    c('back')
    t.key('#r-raceMeet-2 .qr-enclosed','Enter')
    t.route('rlyStart')
    for ch in 'UUDUHDUUUHUDUDH':c('rlyHit','UDH'.index(ch))
    p.locator('[data-act=rlySet]').first.wait_for()
    c('back');t.route('raceMeet')
    assert tile.locator('canvas[data-original=rly]').is_visible()
    frame=tile.locator('canvas').evaluate('a=>a.toDataURL()')
    p.reload()
    assert frame==tile.locator('canvas').evaluate('a=>a.toDataURL()')
    route('raceMeet-8')
    assert '9 楼' in p.inner_text('.qr-attached')
    src='#r-raceMeet-8 .qr-illustrated'
    assert p.locator(src+' canvas').evaluate('a=>a.toDataURL()')==frame
    assert p.locator(src+' canvas').bounding_box()['width']<180
    t.key(src,'Enter');t.route('rlyStart');assert p.is_visible('[data-act=rlySet]')
    t.url('nav.qc/correction');c('guestSearch');route('raceMeet-2')
    assert not p.locator('.qr-postcard,.qr-attached,.qr-illustrated,[data-original=rly]').count()
    c('exitGuest')
    route('photo')
    assert not p.locator('.qr-postcard,.qr-attached').count()
    assert not e("S.clues.path||S.tasks.race||S.ending")
    print('旧回复、原文、相片与已完成合照、刷新、游客和主线隔离通过',flush=True)


def coverage(p):
    t=desk(p)
    result=p.evaluate("""()=>{
      const rows=Q.atlasEntries(),target=new Set(),origins=new Set();
      const ids=Object.keys(P).filter(id=>pageAllowed(P[id])&&Q.streetPage(id));
      const keys=new Set(rows.map(r=>r.play));
      const check={places:0,photos:0,enclosed:0,asLink:0,labels:0,broken:[],wide:[]};
      S.sound.all=S.quiet=true;
      for(const id of ids){
        S.tabs=[freshTab(id,{full:true,qrFull:true})];S.active=0;render();
        const stamp=paper.querySelector('.qr-attached'),cards=paper.querySelectorAll('.qr-postcard,.qr-illustrated');
        if(!cards.length&&!stamp)continue;
        if(stamp){
          check.labels++;
          const reply=paper.querySelector('.reply .qr-has-photo');
          if(!reply||!stamp.innerText.includes(reply.closest('.reply').querySelector('.by>span')?.innerText))check.broken.push([id,'floor']);
        }
        for(const b of cards){
          if(!keys.has(b.dataset.go)||!b.querySelector('canvas[aria-hidden]')?.width||!b.offsetWidth)check.broken.push([id,b.outerHTML.slice(0,80)]);
          if(b.matches('.qr-picture'))check.photos++;
          if(b.matches('.qr-illustrated'))check.asLink++;
          if(b.matches('.qr-enclosed'))check.enclosed++;
          if(b.scrollWidth>b.clientWidth+2||b.closest('.qr-has-photo')?.scrollWidth>paper.clientWidth+1)check.wide.push([id,b.dataset.go]);
          target.add(b.dataset.go);origins.add(id)
        }
      }
      return {...check,places:target.size,origins:origins.size}
    }""")
    print('旧帖相片',str(result)[:670],flush=True)
    assert not result['broken'] and not result['wide']
    assert result['labels']==result['asLink']+result['enclosed']
    assert result['places']>=90 and result['origins']>=400


def check_pages(p):
    result = p.evaluate("""()=>{
        S.quiet=S.sound.all=true;
        const audit={pages:0,tools:0,groups:0,streets:0,missing:[],merged:[]};
        const original=QCWorld.readPage;
        const controls='button,a,input,select,summary,textarea,[role=button],[tabindex="0"]';
        const street=new Set(Q.atlasEntries().map(r=>r.play));
        QCWorld.readPage=(box,v)=>{
            const before=[...box.querySelectorAll(controls)].filter(el=>
                !el.closest('details:not([open]) > :not(summary)')&&el.getClientRects().length);
            // 只认同一首帖内两个完全相同的原生去向。补链、楼层参数和其他工具不可替代。
            const plain=before.filter(el=>el.matches('button[data-go]:enabled')&&
                el.closest('.lead')&&!el.closest('.added-links,.by')&&Object.keys(el.dataset).length===1);
            const references=plain.filter(el=>el.matches('.lead > .choices .jump'));
            const merged=new Set();
            original(box,v);
            for(const el of references){
                if(box.contains(el))continue;
                const pair=plain.filter(btn=>btn.dataset.go===el.dataset.go);
                const kept=pair.find(btn=>btn!==el);
                if(pair.length===2&&kept?.matches(':enabled')&&box.contains(kept)&&kept.getClientRects().length){
                    merged.add(el);
                    audit.merged.push([v.id,el.dataset.go]);
                }
            }
            const extra=box.querySelector('.guide.qr-brief .qr-excerpts');
            if(extra)extra.click();
            // 从外往内逐层展开，确认每一层都有玩家能直接用的开关。
            for(const shelf of box.querySelectorAll('details[data-expand^="reading/"]')){
                const opener=shelf.querySelector(':scope > summary');
                if(!opener?.getClientRects().length)
                    audit.missing.push([v.id,'无展开入口',shelf.className]);
                shelf.open=true;
            }
            for(const el of before){
                audit.tools++;
                if(merged.has(el))continue;
                if(!box.contains(el)||!el.getClientRects().length)
                    audit.missing.push([v.id,el.outerHTML.slice(0,90)])
            }
        };
        try {
            for (const id in P) {
                if(!pageAllowed(P[id]))continue;
                S.tabs=[freshTab(id,{full:true})]; S.active=0;
                render();
                audit.pages++;
                audit.groups+=paper.querySelectorAll('.qr-fold').length;
                if(street.has(id)) {
                    audit.streets++;
                    if(!paper.querySelector('[data-act=atlasReturn]')?.getClientRects().length)
                        audit.missing.push([id,'返回街坊图'])
                }
            }
        } finally { QCWorld.readPage=original }
        return audit
    }""")
    print(result, flush=True)
    assert not result['missing'] and result['streets'] >= 91 and result['groups'] > 0
    # 物件上已有同一条路的十二处。保留唯一可操作的原入口，并检验真正到达的页面。
    destinations = {
        'stlBook':'stlPair', 'rodBook':'rodPond', 'capCut':'capDesk', 'sgnThread':'sgnDoor',
        'sewledger':'sewair', 'sewnews':'sewair', 'sewbox':'sewfair', 'mthGlass':'mthHat',
        'bkfFold':'bkfRain', 'pawSlip':'pawLane', 'umbLoan':'umbWalk', 'ktfTail':'ktfFly',
    }
    assert sorted(tuple(r) for r in result['merged']) == sorted(destinations.items())
    t = Player(p)
    for source, target in destinations.items():
        p.evaluate('id=>{S.tabs=[freshTab(id,{full:true})]; S.active=0; render()}', source)
        control = p.locator(f'#paper .lead [data-go="{target}"]')
        assert control.count() == 1 and control.is_visible() and control.is_enabled(), (source, target)
        control.click()
        t.route(target)
    print('同帖合并的十二个重复入口逐个点击并核对落点通过')


def renewals(t):
    p = t.p
    t.url('bbs.qc/lost/3716')
    t.enter('only')
    rows = p.locator('#paper [data-record^="renew-"] .quote-text')
    assert rows.all_inner_texts() == ['还找。'] * 15
    visible = rows.evaluate_all("""els=>{
        const v=paper.getBoundingClientRect();
        return els.filter(el=>{
            const r=el.getBoundingClientRect();
            return r.height&&r.top>=v.top&&r.bottom<=v.bottom&&r.left>=v.left&&r.right<=v.right
        }).length
    }""")
    assert visible == 15, ('首屏续挂', visible)
    assert t.active('only')
    assert p.locator('#paper [data-record^="renew-"] [data-act=member]').count() == 15
    t.key('#r-renew-2016 summary', 'Enter')
    assert '2016-08-16 23:58' in p.inner_text('#r-renew-2016')
    t.cmd('clip', 'renew-2016')
    assert p.evaluate("S.clips.some(c=>c.id==='renew-2016'&&c.quote==='还找。')")
    t.cmd('only')
    assert p.is_visible('#r-seek-4 [data-go=photo-6]')
    t.link('photo-6', '#r-seek-4 ')
    t.route('photo')
    t.cmd('last')
    t.route('seek')
    assert p.is_visible('#r-seek-4.located')


def counts(p):
    """按首屏内字符与有效控件的中心点计数。画布、隐藏段落、空白、伪元素和桌面外框不计。
    较显眼取字号至少 15 px、热区至少 25×24 px。辅助项按导航、署名、补链与个人名片归类。
    """
    from statistics import mean
    data=p.evaluate(r"""async()=>{
     const controls='button,a[href],summary,input,select,textarea,[role=button],[tabindex="0"]';
     const w=QCWorld,stats=[],rows=Q.atlasEntries(),games=new Set(rows.map(r=>r.play)),starts=new Set(rows.map(r=>r.start));
     const ids=Object.keys(P).filter(id=>pageAllowed(P[id]));
     S.size=1;S.quiet=S.sound.all=true;
     const capture=()=>{
      const view=paper.getBoundingClientRect();
      const inside=r=>r.width>0&&r.height>0&&(r.top+r.bottom)/2>=view.top&&(r.top+r.bottom)/2<view.bottom&&(r.left+r.right)/2>=view.left&&(r.left+r.right)/2<view.right;
      const plain=s=>s.replace(/\s/g,'').length;
      const range=new Range(),nodes=document.createTreeWalker(paper,NodeFilter.SHOW_TEXT);
      let node,chars=0,acts=0,big=0,actionText=0,secondary=0;
      while(node=nodes.nextNode()){
        const el=node.parentElement,txt=node.textContent;
        if(!txt.trim()||el.closest('script,style,canvas,[aria-hidden=true],.sr-only'))continue;
        if(el.closest('details:not([open]) > :not(summary),option,template')||el.matches('details:not([open])'))continue;
        range.selectNodeContents(node);
        const r=range.getBoundingClientRect();
        if(!r.height||!r.width||r.bottom<=view.top||r.top>=view.bottom||r.left>=view.right||r.right<=view.left)continue;
        const css=getComputedStyle(el);
        if(css.visibility!=='visible'||+css.opacity===0||parseFloat(css.fontSize)<8)continue;
        let count=0;
        if(r.top>=view.top&&r.bottom<=view.bottom&&r.left>=view.left&&r.right<=view.right)count=plain(txt);
        else for(let i=0;i<txt.length;i++){
          if(!txt[i].trim())continue;
          range.setStart(node,i);range.setEnd(node,i+1);
          if(inside(range.getBoundingClientRect()))count++
        }
        if(el.closest(controls))actionText+=count;
        else chars+=count;
      }
      for(const el of paper.querySelectorAll(controls)){
        const r=el.getBoundingClientRect();
        if(el.disabled||!inside(r))continue;
        const center=document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2);
        if(!el.contains(center))continue;
        const css=getComputedStyle(el);
        if(parseFloat(css.fontSize)>=15&&r.height>=24&&r.width>=25)big++;
        if(el.closest('.by,.site-mast,.threadEnd,.home-strip,.home-strip+.choices,.added-links,.qr-more,.at-tail'))secondary++;
        acts++;
      }
      return [chars,actionText,acts,big,secondary]
     };
     for(const [i,id] of ids.entries()){
       if(i && i%32===0)await new Promise(resolve=>requestAnimationFrame(resolve));
       const entry={id,site:P[id]?.site||'_',type:games.has(id)?'play':starts.has(id)?'start':'post'};
       const pristine=JSON.stringify(S);
       for(const m of ['full','compact']){
         if(m!=='full')S=JSON.parse(pristine);
         w.ensure().flags.fullWeb=m==='full';
         S.tabs=[freshTab(id,{full:true})];S.active=0;render();
         if(Q.compactReading()!==(m==='compact')||!w.modern())throw Error('mode');
         if(m==='full'){
           if(paper.querySelector('.front'))entry.type='front';
           else if(paper.querySelector('.guide'))entry.type='portal';
           else if(!paper.querySelector('.lead'))entry.type='other';
         }
         entry[m]=capture();
       }
       stats.push(entry)
     }
     return stats
    }""")
    for group in ['post','start','play','portal']:
        pages=[x for x in data if x['type']==group]
        if not pages:
            continue
        def values(mode):
            a=[row[mode] for row in pages]
            digits=[mean(line[i] for line in a) for i in range(5)]
            return [round(x,1) for x in [digits[0],sum(digits[:2]),*digits[2:]]]
        print(group,len(pages),'非控件字、总字、可点、较显眼、辅助',values('full'),'→',values('compact'),
              '文字40到100页数',sum(40<=x['compact'][0]<=100 for x in pages),
              '较显眼3到6页数',sum(3<=x['compact'][3]<=6 for x in pages),flush=True)


def compare():
    out=ROOT/'work'/'reading-comparison'
    out.mkdir(parents=True,exist_ok=True)
    for page in ['stool','frqCut','ponyPress']:
        with game() as p:
            t=Player(p)
            t.url(p.evaluate('id=>address(id)',page))
            for mode in ['full','compact']:
                if mode=='compact':
                    desk(p)
                t.route(page)
                assert p.evaluate('Q.compactReading()')==(mode=='compact')
                p.mouse.move(0,0)
                p.locator('#toast:empty').wait_for(state='attached',timeout=8000)
                p.screenshot(path=out/f'{page}-{mode}.png')


def main():
    if '--shots' in sys.argv:
        compare()
        if '--all' not in sys.argv and '--counts' not in sys.argv:
            sys.exit()
    if '--counts' in sys.argv:
        with game() as page:
            desk(page)
            counts(page)
        if '--all' not in sys.argv:
            sys.exit()
    with game() as page:
        t = desk(page)
        renewals(t)
        reading(t)
        receipts(t)
    with game() as page:
        visitors(desk(page))
    with game() as page:
        layers(desk(page))
    with game() as page:
        accessible(desk(page))
    with game() as page:
        layouts(desk(page))
    with game() as page:invitation(page)
    with game(320,675,is_mobile=True,has_touch=True,reduced_motion='reduce') as page:invitation(page)
    if '--all' in sys.argv:
        with game() as page:coverage(page)
        with game() as page:
            desk(page)
            check_pages(page)
    print('摄影、论坛、回楼、续挂、访客和小屏通过')


if __name__ == '__main__':
    with browser_pool():
        main()
