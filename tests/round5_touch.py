"""窄屏借物簿与风铃小屋。原位置连续轻点，不能意外重排或进入重玩。"""
from play import Player, browser_pool, game


def borrow(t):
    t.url('bbs.qc')
    t.link('stool')
    t.link('stlLost')
    t.link('stlPair')
    t.cmd('stlFlip', 'in')
    t.link('stlTag')
    t.cmd('stlKeep', 0)
    t.link('stlBus')
    t.link('stlMiddle')
    t.cmd('stlKeep', 1)
    t.link('stlSoup')
    t.cmd('stlKeep', 2)
    t.link('stlBook')
    t.route('stlBook')


def centers(p):
    return p.locator('.stlBook [data-act]').evaluate_all("""nodes=>Object.fromEntries(nodes
      .filter(b=>/^stl(Place|Count|Owner|Sign|Again)$/.test(b.dataset.act))
      .map(b=>{
        const r=b.getBoundingClientRect();
        return [b.dataset.act+b.dataset.val,[Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]]
      }))""")


def stable(p, positions):
    after=centers(p)
    for key,(x,y) in positions.items():
        if key not in after:
            continue
        u,v=after[key]
        assert abs(x-u)<=1 and abs(y-v)<=1, (key, (x,y), (u,v))
    assert positions.keys()==after.keys(), (positions,after)
    assert p.evaluate('paper.scrollWidth<=paper.clientWidth+1 && checkState(S)')


def receipt(p):
    t=Player(p)
    borrow(t)
    p.evaluate("delete S.river.flags.fullWeb; refresh()")
    assert p.evaluate('Q.compactReading()')
    t.enter('stlPrepare')
    t.cmd('stlCount',8)
    t.cmd('stlOwner',2)
    p.locator('.stlMap').evaluate("el=>el.scrollIntoView({block:'start'})")
    held=centers(p)
    for i in (2,1,0):
        x,y=held['stlPlace'+str(i)]
        assert p.evaluate("([x,y])=>document.elementFromPoint(x,y).closest('[data-act]')?.dataset.act",
                          [x,y])=='stlPlace'
        p.touchscreen.tap(x,y)
        stable(p,held)
        assert p.locator(f'[data-act=stlPlace][data-val="{i}"]').is_disabled()
        p.touchscreen.tap(x,y)
        assert p.evaluate('S.tasks.stl.order')=='210'[:3-i]
        assert p.evaluate('S.tasks.stl.count===8 && S.tasks.stl.owner===2')
    t.enter('stlPeel',1)
    assert p.evaluate('S.tasks.stl.order')=='20'
    assert p.evaluate('document.activeElement.dataset.val')=='1'
    t.enter('stlAgain')
    assert not p.evaluate('S.tasks.stl.order')
    assert p.locator('[data-act=stlAgain]').is_disabled()
    for i in (2,1,0):
        t.enter('stlPlace',i)
    assert p.evaluate('document.activeElement.dataset.act')=='stlCount'
    t.enter('stlSign')
    assert p.evaluate('S.tasks.stl.done && S.clues.camera && checkState(S)')


def sizes(p):
    t=Player(p)
    borrow(t)
    for w,h,size in ((1366,768,1),(320,675,1),(390,844,1.5),(320,675,2),(844,390,1)):
        p.set_viewport_size(dict(width=w,height=h))
        p.evaluate("size=>{S.size=size;refresh();paper.scrollTop=0}",size)
        held=centers(p)
        for i in (0,2,1):
            t.enter('stlPlace',i)
            p.evaluate('paper.scrollTop=0')
            stable(p,held)
        t.cmd('stlAgain')


def windowsill(p):
    t=Player(p)
    t.url(p.evaluate("address('jukPlay')"))
    t.cmd('jukAdd')
    t.cmd('jukSend')
    t.url('u.wind/me')
    t.route('den')
    p.evaluate("delete S.river.flags.fullWeb; refresh()")
    t.cmd('denPick',1)
    sky=p.locator('[data-act=denSky][data-val="1"]')
    r=sky.bounding_box()
    x,y=r['x']+r['width']/2,r['y']+r['height']/2
    assert 0<y<844
    t.cmd('denPut','juk')
    assert p.is_visible('.den-info [data-act=denReplay]')
    after=sky.bounding_box()
    assert abs(after['y']-r['y'])<=1,(r,after)
    p.touchscreen.tap(x,y)
    assert p.evaluate("!practice && S.tasks.den.sky===1 && S.tasks.den.row[1]==='juk' && checkState(S)")
    t.cmd('denReplay','juk')
    t.route('jukPlay')
    t.cmd('denExit')
    t.route('den')
    assert p.evaluate("!practice && S.tasks.den.sky===1 && S.tasks.den.row[1]==='juk' && checkState(S)")


if __name__=='__main__':
    with browser_pool():
        for case in (windowsill,receipt,sizes):
            with game(390,844,is_mobile=True,has_touch=True,reduced_motion='reduce') as page:
                case(page)
            print(case.__name__,'PASS')
