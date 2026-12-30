"""面券可以先交也可以先点面。送的是花碗，旧券交给老板核对，不再回到挎包。"""
import sys
from play import game,Player,browser_pool
from dawn_residents import go,spot,tap
from river import scene


def market(t):
    t.cmd('shoot')
    go(t.p,'market')
    spot(t.p,'guest')


def hand(t):
    p=t.p
    tap(p,'takeSoup')
    assert '留给第四个人' in p.inner_text('#rvPanel')
    tap(p,'resume')
    tap(p,'bag')
    assert '留给第四个人' in p.inner_text('#rvPanel')
    tap(p,'resume')
    spot(p,'ndl')


def sit(t,way):
    p=t.p
    market(t)
    if way=='name':
        assert '四个字' not in p.inner_text('#rvPanel')
        hand(t);return
    tap(p,'takeSoup');tap(p,'resume')
    spot(p,'ndl')
    if way=='cash':
        tap(p,'cashSoup')
        assert p.evaluate("!QCWorld.inventory().includes('coupon')&&S.river.flags.usedCoupon")
    tap(p,'game:ndl');t.route('ndlMarket')
    if way=='other':p.evaluate("S.river.flags.carry='ticket'")
    for key,val in [('Seat',1),('Base',0),('Top',1),('Seat',0),('Base',2),('Top',0),
                    ('Claim',1),('Rim',1),('Flower',2)]:
        t.cmd('ndl'+key,val)
    assert p.evaluate("!S.tasks.ndl.done")
    if way!='cash':assert p.evaluate("!S.river.flags.usedCoupon")
    t.cmd('ndlServe');t.route('ndlShelf')
    assert p.evaluate("S.river.flags.usedCoupon&&S.tasks.ndl.done")
    assert p.evaluate("S.river.flags.carry")==('ticket' if way=='other' else '')
    if way=='old':
        p.evaluate("delete S.river.flags.usedCoupon;S.river.flags.carry='coupon';persist()")
    p.reload()
    go(p,'market')
    assert not p.evaluate("QCWorld.inventory().includes('coupon')")
    assert '面券' not in p.inner_text('.rvBag')
    tap(p,'bag')
    assert not p.is_visible('[data-w="hold:coupon"]')
    tap(p,'resume');spot(p,'guest')
    assert not p.is_visible('[data-w=takeSoup]')
    assert '花碗' in p.inner_text('#rvPanel') and p.evaluate("checkState(S)")
    tap(p,'resume');spot(p,'ndl')
    assert not p.is_visible('[data-w=cashSoup]')


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ('name','cash','menu','old','other'):
            with game(820,1180,has_touch=True,is_mobile=True,reduced_motion='reduce') as p:
                sit(Player(p),k);print('PASS',k,flush=True)
