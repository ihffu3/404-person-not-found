"""404 不抢话。底栏的提示仍在，只有本人伸手才打开。"""
from play import Player,game,browser_pool
from round9_rack import through


def door(t):
    through(t)
    t.link('missing','.rvYearsLead ')
    t.route('missing')
    assert t.p.is_visible('.rvLostHome')


def quiet(p):
    t=Player(p);door(t)
    p.wait_for_timeout(340)
    assert not p.is_visible('#memo') and not p.is_visible('#taskDock') and not p.is_visible('#popup')
    assert p.is_visible('#light') and p.is_visible('#logKey')
    assert p.locator('#light').inner_text()=='提示' and not p.is_visible('#light.lit')
    assert p.locator('#status').evaluate('el=>el.scrollWidth<=el.clientWidth+1')
    assert p.evaluate("!S.river.flags.renewed&&!S.clues.number")
    t.click('#light')
    assert p.is_visible('.duty-hint') and p.evaluate('S.hint===1')
    t.cmd('close')
    assert p.is_visible('.rvLostHome')
    t.cmd('back')
    t.route('seek')
    assert p.locator('.qr-stamp').count()==15
    assert p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for w in (390,320,1366):
            with game(w,844 if w<500 else 768,story=True,is_mobile=w<500,has_touch=w<500,reduced_motion='reduce') as p:
                quiet(p);print('PASS',w,flush=True)
