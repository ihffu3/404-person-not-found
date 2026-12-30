"""客人递来的旧面券，和芦花伯托还的蓝边碗。"""
from play import Player,game,browser_pool
from round12_coupon import market
from round9_bowl import meal
from river import scene,spot,tap
import sys


def food(p):
    market(Player(p))
    tap(p,'takeSoup')
    here=p.evaluate('[S.river.x,S.river.y]')
    button=p.get_by_text('拿好，去面摊',exact=True).first
    assert button.get_attribute('data-w')=='seek:ndl'
    button.click()
    p.locator('#rvPanel [data-w=cashSoup]').wait_for(timeout=4300)
    assert p.evaluate('[S.river.x,S.river.y]')!=here
    assert p.evaluate("QCWorld.inventory().includes('coupon')&&!S.river.flags.usedCoupon")
    tap(p,'cashSoup')
    assert p.evaluate('S.river.flags.usedCoupon&&checkState(S)')


def sip(p):
    meal(Player(p))
    tap(p,'walk:market')
    scene(p,'market')
    spot(p,'ndl')
    tap(p,'giveBowl')
    cup=p.locator('#rvPanel .rvSupper')
    first=cup.evaluate('c=>c.toDataURL()')
    before=p.evaluate("JSON.stringify([S.tasks.ndl,S.river.flags.carry,S.story,QCWorld.inventory()])")
    p.get_by_text('坐下喝口茶',exact=True).first.click()
    assert cup.is_visible() and '喝' in cup.get_attribute('aria-label')
    assert cup.evaluate('c=>c.toDataURL()')!=first
    assert p.evaluate("JSON.stringify([S.tasks.ndl,S.river.flags.carry,S.story,QCWorld.inventory()])")==before
    tap(p,'resume')
    assert p.evaluate("S.river.flags.bowlHome&&checkState(S)")


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['food','sip']:
            for w in [1152,390]:
                with game(w,810,has_touch=w<500,reduced_motion='reduce' if w<500 else 'no-preference') as p:
                    globals()[k](p)
                    print('PASS',k,w,flush=True)
