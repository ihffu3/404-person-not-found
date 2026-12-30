"""网页是小鱼干的第四格。见到桥边的父亲，再回电脑，刚放生的鱼留的半个字还在。"""
from play import Player,game,browser_pool
from refit_parcel import visit
from dawn_beacons import active
from river import spot,tap,scene


def water(p):
    t=Player(p)
    active(t)
    visit(p,'rodPond')
    t.route('rodPond')
    return t


def bridge(p):
    p.locator('[data-w="visit:rod"]:visible').first.click()
    scene(p,'rails')
    if not p.is_visible('#rvPanel'):spot(p,'rod')


def check(p):
    t=water(p)
    link=p.locator('[data-w="visit:rod"]:visible').first
    assert '桥边' in link.inner_text() and '小鱼干爸' in link.inner_text(),link.inner_text()
    for selector in ['.rod-hud','.rvGoOut','#paper']:
        assert p.locator(selector).first.evaluate('e=>e.scrollWidth<=e.clientWidth+1'),selector
    assert '旧站存档' in p.inner_text('.rod-hud')
    t.cmd('rodSpot',1)
    for k in ('rodAct','rodStep','rodAct','rodAct'):
        t.enter(k)
    saved=p.evaluate("JSON.stringify(S.tasks.rod.loose)")
    assert saved=='[1]' and p.evaluate('!S.tasks.rod.cards.length')
    bridge(p)
    line=p.inner_text('#rvPanel')
    assert '橘猫' in line and '网页' in line and '长凳' in line and '攻略' in line,line
    tap(p,'game:rod')
    t.route('rodPond')
    assert '回桥边' in link.inner_text(),link.inner_text()
    p.reload()
    t.route('rodPond')
    assert p.evaluate('JSON.stringify(S.tasks.rod.loose)')==saved
    assert p.evaluate('checkState(S)')
    assert p.locator('.rod-hud').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
    assert link.evaluate('e=>e.scrollWidth<=e.clientWidth+1')


if __name__=='__main__':
    with browser_pool():
        for w in (820,320,1366):
            with game(w,845,story=True,reduced_motion='reduce',is_mobile=w<=820,has_touch=w<=820) as p:
                check(p)
                print('PASS 芦桥钓摊',w,flush=True)
