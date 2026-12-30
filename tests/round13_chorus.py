"""车铃合奏时能同时看到骑车人、亮起的格子与停止键。"""
from play import game,Player,browser_pool
from dawn_beacons import active
from refit_parcel import visit


def pond(t,wide=True):
    p=t.p
    active(t)
    if p.evaluate("S.wide")!=wide:t.click('#enlarge')
    visit(p,'flyPond')
    p.wait_for_timeout(320)


def rect(p):
    return p.evaluate("""()=>{
      const v=paper.getBoundingClientRect(),nodes=['[data-fly-field]','.fly-sheet','.fly-tools'].map(q=>paper.querySelector(q).getBoundingClientRect())
      return [v.top,v.bottom,...nodes.flatMap(r=>[r.top,r.bottom]), nodes[0].width/nodes[0].height]
    }""")


def fits(p):
    low,high,a,b,c,d,left,right,aspect=rect(p)
    assert a>=low-1 and right<=high+1 and b<=c and d<=left+1 and b-a>=80,rect(p)
    assert abs(aspect-296/91)<0.01


def ride(p,wide):
    t=Player(p)
    pond(t,wide)
    if p.viewport_size['width']==1440:fits(p)
    t.cmd('flyLeft',1)
    t.cmd('flyGo')
    p.wait_for_timeout(310)
    fits(p)
    assert p.locator('.fly-now').count()==4
    if not p.evaluate('S.quiet||reduce'):
        t.cmd('flyGo')
        assert not p.locator('.fly-now').count()
    t.cmd('flyStep')
    fits(p)
    assert p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for w,h,wide in [(1440,900,True),(1152,720,False),(1366,768,True),(390,844,True)]:
            with game(w,h,has_touch=w<500,story=True,reduced_motion='reduce' if w<500 else 'no-preference') as p:
                ride(p,wide)
                print('PASS',w,h,wide,flush=True)
