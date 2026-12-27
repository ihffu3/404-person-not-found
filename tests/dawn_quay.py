"""五个新街口。测老场景徒步往返、未动手的边界、旧档与全量导出。"""
import argparse
from importlib import import_module
from pathlib import Path
from play import Player, browser_pool, game
from river import spot, tap, scene
from desk import backup, put

# 旧景、路牌、新景、接上原街的动静、回信数
STOPS = {
    'lgn': ('screen', 'vendor', 'sunporch', '你挂的三联照', 3),
    'smm': ('rails', 'bench', 'coolbox', '两把冰勺', 3),
    'mdr': ('market', 'wash', 'worklight', '隔壁又在放灯片', 3),
    'mtg': ('classroom', 'exit', 'oldgate', '回去吃下课饭', 3),
    'eht': ('studio', 'speaker', 'signalroom', '隔壁的夜车又亮了', 4)
}


def streets(p, completed=False):
    saved = p.evaluate("JSON.stringify([S.ending,S.tasks,S.clues,S.story.following,S.mail])")
    for key,(before,sign,after,reply,_) in STOPS.items():
        p.evaluate('id=>QCWorld.enter(id)', before)
        scene(p,before)
        spot(p,sign)
        link = p.locator(f'#rvPanel [data-w="walk:{after}"]')
        link.wait_for(state='visible',timeout=7000)
        assert (reply in p.inner_text('#rvPanel')) == completed, (key, p.inner_text('#rvPanel'))
        if key == 'mtg': assert '2023' in link.inner_text()
        assert link.evaluate('e=>e.scrollWidth<=e.clientWidth+2'), (key,p.viewport_size)
        tap(p,'walk:'+after)
        scene(p,after)
        assert p.evaluate('k=>QCWorld.houses[k]',key)==after
        assert p.evaluate('id=>QCWorld.hourly(id)',after)
        spot(p,'exit')
        scene(p,before)
        assert p.evaluate("JSON.stringify([S.ending,S.tasks,S.clues,S.story.following,S.mail])")==saved, key
        assert p.evaluate("checkState(S)")
    print('five walks and returns', p.viewport_size['width'], 'after' if completed else 'before',flush=True)


def links(t):
    p=t.p
    assert p.evaluate("Object.keys(Q.sites).length===7")
    for address in ('five.qc','https://www.FIVE.qc/','u.wind/ehtDesk'):
        t.url(address)
        t.route('ehtDesk')
        assert p.input_value('#address').lower()=='five.qc'
        assert not p.evaluate("S.tasks.eht || Q.ehtPrint() || S.story.following?.includes('eht')")
    for k in STOPS:
        t.url(p.evaluate('k=>address(k+"Ask")',k))
        t.route(k+'Ask')
        t.link(k+'Desk')
        t.route(k+'Desk')
        assert p.evaluate('''k=> !S.tasks[k]&&!S.story.following?.includes(k)&&
            !Q[k+'Print']()&&!Q.atlasEntries().find(r=>r.key===k).echo''', k)
        assert not p.evaluate('''k=>[[],{},false,null,0,{done:true}].some(task=>{
            const x=structuredClone(S); x.tasks[k]=task; return checkState(x)
        })''',k)
    print('five.qc, old domains, no free letters or shortcuts',flush=True)


def exported(t,path,complete):
    p=t.p
    def compare():
        p.evaluate("QCWorld.web('photo')")
        rows=p.evaluate("""()=>{
          if(!checkState(S))throw Error('导入后的存档无效');
          return Object.fromEntries(Q.atlasEntries().map(r=>[r.key,
            [r.replies.length, r.remaining.length, !!S.tasks[r.key], !!Q[r.key+'Print']?.()]]))
        }""")
        assert len(rows)==111
        for key,(letters,remaining,started,printable) in rows.items():
            if key not in STOPS:
                assert remaining==0 and letters, (key,letters,remaining)
            else:
                expected=STOPS[key][-1]
                assert (letters,remaining,started,printable)==((expected,0,True,True) if complete
                       else (0,expected,False,False)), (key,rows[key])
        assert sum(x[0] for x in rows.values())==(266 if complete else 250)
    put(p,path.read_bytes())
    t.cmd('loadOK')
    compare()
    blob=backup(t)
    put(p,blob)
    t.cmd('loadOK')
    compare()
    print('import / export / re-import', '111' if complete else '106', flush=True)
    streets(p,complete)
    if complete:
        return
    # 同一份旧档继续五条。每做完一条走游戏内导出再导入，防止只有最后一次重载才发现覆盖。
    p.evaluate("QCWorld.web('photo')")
    expected=250
    story="JSON.stringify([S.clues,S.story.parcel,S.mail,S.ending])"
    baseline=p.evaluate(story)
    for n,key in enumerate(STOPS,start=1):
        import_module('dawn_'+key).finish(t)
        assert p.evaluate(story)==baseline
        expected+=STOPS[key][-1]
        put(p,backup(t))
        t.cmd('loadOK')
        p.evaluate("QCWorld.web('photo')")
        counts=p.evaluate("""()=>[checkState(S),Q.atlasEntries().filter(r=>!r.remaining.length).length,
                   Q.atlasEntries().reduce((sum,r)=>sum+r.replies.length,0)]""")
        assert counts==[True,106+n,expected], (key,counts)
        print('upgraded',key,counts,flush=True)
    complete=True
    compare()
    streets(p,True)


def reply_dates(t, tag, order):
    """封版前做两件，再到次日或次年做三件。十六封回信都要保留第一次收到的时间。"""
    from refit_ending import old_copy, BRANCHES
    p=t.p
    old_copy(t)
    seen={}

    def check():
        assert p.evaluate('checkState(S)')
        assert p.evaluate('ids=>ids.map(Q.echoReceived)',list(seen))==list(seen.values()),tag

    for i,key in enumerate(order):
        if i==2:
            t.url('archive.qc/release')
            t.cmd('public',tag[0])
            t.cmd('envelope',tag[1])
            t.cmd('preview')
            t.cmd('seal')
            if p.is_visible('#river'):
                t.world('leaveFilm')
            check()
        day='2023-08-17' if i<2 else BRANCHES[tag][0][:10]
        assert p.evaluate('Q.playerDay()')==day
        import_module('dawn_'+key).finish(t)
        stamps=p.evaluate("k=>Q.atlasEntries().find(r=>r.key===k).replies.map(id=>[id,Q.echoReceived(id)])",key)
        assert len(stamps)==STOPS[key][-1] and all(at.startswith(day+' ') for _,at in stamps), (tag,key,stamps)
        seen.update(stamps)
        check()
    assert len(seen)==16
    p.reload()
    check()
    put(p,backup(t))
    t.cmd('loadOK')
    check()
    for dest,at in seen.items():
        p.evaluate('id=>go(id,{toReply:true,all:id!==R[id].page})',dest)
        assert p.locator(f'[data-echo-for="{dest}"] time').get_attribute('datetime')==at.replace(' ','T'), dest
    print(tag,'16 replies across dates, reload, import and return to posts',flush=True)


def readable(p):
    p.evaluate('''()=>{S.size=2;S.river.flags.pc=true;S.river.flags.free=true;QCWorld.web('photo')}''')
    for key in STOPS:
        p.evaluate("k=>QCWorld.web(k+'Ask')",key)
        meta,lines,links,overflow=p.evaluate("""()=>{
           const lead=document.querySelector('.qr-focus .lead');
           const by=lead.querySelector(':scope > .by'),text=lead.querySelector(':scope > :is(.quote-text,.qr-copy)');
           const gap=paper.getBoundingClientRect().bottom-text.getBoundingClientRect().top;
           return [by.offsetHeight,gap/parseFloat(getComputedStyle(text).lineHeight),
             ['.signed','.by-date','[data-act=clip]'].every(s=>by.querySelector(s)?.offsetHeight>=40),
             paper.scrollWidth-paper.clientWidth]
        }""")
        assert meta<=116 and lines>=2 and links and overflow<2, (key,meta,lines,links,overflow)
    print('double size, both metadata lines, opening sentence and three actions',flush=True)


def progress(p):
    # 顺序关卡看下一封，三枚残链允许任意次序。这里单测文字，再由 old_paths 走实际入口。
    for key,words in [('lgn',['合影','留言']),('smm',['镜子','水印']),
                      ('mdr',['另一','描片']),('mtg',['门牌','留位'])]:
        for n,word in enumerate(words,start=1):
            text=p.evaluate("""([key,n])=>{
                const row=Q.atlasEntries().find(r=>r.key===key);
                const ids=row.remaining;
                return Q.replyProgress({...row,more:true,replies:ids.slice(0,n),remaining:ids.slice(n)})
            }""",[key,n])
            assert word in text,(key,n,text)


def old_paths(t):
    p=t.p
    progress(p)
    for miss in ('five.qc/ring/next','five.qc/fold#1','five.qc/d00r','five.qc/door?x'):
        t.url(miss)
        t.route('dead')
    mask=0
    for part,source,n,turns in [('fold','srfShoal-6',2,2),('door','wbkBox-5',0,1),('ring','wbkLamp-5',1,1)]:
        path='five.qc/'+part
        t.url('https://www.'+path.upper()+'/')
        t.route(source.split('-')[0])
        assert p.evaluate("here().anchor")==source
        assert p.evaluate("S.tasks.eht?.bits||0")==mask
        for _ in range(turns):
            t.enter('ehtTouch',n)
        assert p.evaluate("S.tasks.eht?.bits||0")==mask
        t.url(path)
        t.route('ehtDesk')
        mask|=1<<n
        assert p.evaluate("S.tasks.eht.bits")==mask
        t.url(path)
        t.route('ehtDesk')
        assert p.evaluate("v=>S.tasks.eht.bits===v && !Q.ehtPrint()",mask)
        hint=p.evaluate("Q.replyProgress(Q.atlasEntries().find(x=>x.key==='eht'))")
        assert ('亮线' in hint)==(mask==7) and ('回信 ' in hint), (mask,hint)
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    t.url('five.qc/fold')
    t.route('dead')
    assert p.evaluate('S.guest && checkState(S)')
    print('typed links, first discovery, return and guest',flush=True)


if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('--legacy',type=Path)
    cli.add_argument('--combined',type=Path)
    args=cli.parse_args()
    with browser_pool():
        with game(320,675,story=True,is_mobile=True,has_touch=True,reduced_motion="reduce") as p:
            readable(p)
        with game(reduced_motion="reduce") as p:
            old_paths(Player(p))
        for width,height in ((1366,768),(320,568)):
            with game(width,height,reduced_motion='reduce') as p:
                streets(p)
                p.evaluate("QCWorld.web('photo')")
                links(Player(p))
        if not (args.legacy or args.combined):
            for tag,order in [('ch',['smm','mdr','eht','lgn','mtg']),('xh',['mtg','lgn','smm','mdr','eht'])]:
                with game(reduced_motion='reduce') as p:
                    reply_dates(Player(p),tag,order)
        for path,complete in ((args.legacy,False),(args.combined,True)):
            if path:
                with game(reduced_motion='reduce') as p:
                    exported(Player(p),path,complete)
