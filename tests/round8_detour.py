"""还没交回旧照就从摄影帖绕到代转单，原来的委托仍然可见。"""
import sys
from play import game, browser_pool, Player
from refit_ticket import begin, fits


def detour(p):
    t=Player(p)
    begin(p)
    assert not p.is_visible('#also')
    t.cmd('whole','photo')
    t.link('hutding','#r-photo-4 ')
    t.link('claim')
    t.link('l62')
    t.cmd('optFlip')
    for k in ('comparePrint','trace:0','trace:1','pressPrint','trail:relay'):t.world(k)
    t.route('relay')
    assert p.evaluate("!hasRead('seek')&&stage()==='relay'&&publicLead()==='photo'&&!QCWorld.photoReturned()")
    return t


def earlier(p):
    t=detour(p)
    def inspect():
        if p.is_visible('#memo'):
            back=p.locator('#also')
            assert back.is_visible() and '向晚' in back.inner_text() and '七楼' in back.inner_text()
            assert back.get_attribute('data-go')=='quote'
            assert back.evaluate("e=>e.getBoundingClientRect().bottom<=innerHeight")
            fits(p,'#memo')
        else:
            back=p.locator('#logKey')
            assert back.is_visible() and '向晚' in back.get_attribute('aria-label')
        assert not p.evaluate("S.clues.number||S.clues.postNo||received('request')||S.clues.path")
        return back
    inspect()
    p.reload()
    back=inspect()
    back.press('Enter')
    if p.is_visible('#inside'):
        assert '向晚的委托' in p.inner_text('#inside')
        t.link('quote')
    t.route('quote')
    assert p.evaluate("stage()==='same' && hasRead('relay') && !hasRead('seek') && checkState(S)")
    t.cmd('compare')
    assert p.is_visible('#lightGlass')


if __name__=='__main__':
    cases={'desk':(1366,768),'narrow':(390,844),'tiny':(320,690),'tablet':(820,1180)}
    with browser_pool():
        for name in sys.argv[1:] or cases:
            w,h=cases[name]
            with game(w,h,story=True,has_touch=w<900,is_mobile=w<900,reduced_motion='reduce') as p:
                earlier(p)
            print(name,'PASS',flush=True)
