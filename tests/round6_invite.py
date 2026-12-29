"""闲时只留一张可略过的邀帖。窄屏不用先猜任务本的门形图标。"""
import sys
from play import browser_pool,game
from refit_ticket import address
from round4_street import street_available,close_receipt,after_visit
from river import scene,spot,tap

all_offers='[data-w=stepOut]:visible'


def one(p,covered=False):
    offer=p.locator(all_offers)
    if covered:
        offer=p.locator('#inside '+all_offers)
    assert offer.count()==1, (p.viewport_size,offer.all_inner_texts())
    assert '下楼' in offer.inner_text() and '回来' in offer.inner_text()
    assert offer.evaluate("""b=>{
        const r=b.getBoundingClientRect();
        return r.left>=-1 && r.right<=innerWidth+1 && r.top>=-1 && r.bottom<=innerHeight+1
            && b.scrollWidth<=b.clientWidth+1 && b.scrollHeight<=b.clientHeight+1
    }"""), (p.viewport_size,offer.bounding_box())
    return offer


def sizes(p,classic=False):
    t=street_available(p,classic)
    assert not p.locator(all_offers).count()
    close_receipt(t)
    assert t.p.evaluate("here().id==='relay' && !dlg.open && !S.river.flags.onWalk")
    for w,h in [(1366,768),(1024,768),(912,680),(720,600),(390,844),(320,675),(1366,768)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_timeout(160)
        btn=one(p)
        assert '冰室' in btn.inner_text() and '明信片' in btn.inner_text()
        assert p.evaluate("""[paper,$('tray')].every(e=>e.scrollWidth<=e.clientWidth+1)
        &&checkState(S)&&!S.river.flags.onWalk&&!Q.atlasEntries().some(Q.storyTracked)"""), (w,h)
    address(t,'source')
    p.reload()
    assert not p.locator(all_offers).count() and not p.evaluate('QCWorld.streetSeat()')


def pocket(p):
    t=street_available(p)
    close_receipt(t)
    btn=one(p)
    assert btn.get_attribute('id')=='rvPocketInvite'
    assert p.locator('[data-w=stepOut]:focus').count()==0
    p.locator('#logKey').tap()
    assert p.is_visible('#popup [data-w=stepOut]')
    assert not p.is_visible('#rvPocketInvite')
    t.cmd('close')
    one(p).tap()
    scene(p,'room')
    assert '明信片' in p.inner_text('#river') and not p.is_visible('#rvPocketInvite')
    spot(p,'door')
    scene(p,'city')
    assert '冰室' in p.inner_text('#river')
    tap(p,'web');t.route('relay')
    after_visit(t)
    assert not p.locator(all_offers).count()


def known(p):
    t=street_available(p)
    p.evaluate("S.visited.push('smmAsk')")
    close_receipt(t)
    assert '冰室' not in one(p).inner_text()
    one(p).press('Enter')
    scene(p,'room')
    assert '明信片' not in p.inner_text('#river')
    assert not p.evaluate('QCWorld.showIceShop()')
    spot(p,'pc')
    t.route('relay')
    assert not p.locator(all_offers).count()


if __name__=='__main__':
    cases=dict(sizes=sizes,classic=lambda p:sizes(p,True),pocket=pocket,known=known)
    with browser_pool():
        for case in sys.argv[1:] or cases:
            opts=dict(w=390,h=844,is_mobile=True,has_touch=True) if case=='pocket' else {}
            with game(**opts,story=True,reduced_motion='reduce') as p:
                cases[case](p)
            print(case,'PASS',flush=True)
