"""蓝边碗从北栈到南门，面券和蓝棚桌单独立。翻牌与口味在街景、网帖共用。"""
import sys
from play import Player,game,browser_pool
from refit_plum import stools,enter,spot,tap,scene,panel


def meal(t):
    p=t.p
    stools(t)
    enter(p,'noodle')
    spot(p,'stl')
    tap(p,'eat')
    tap(p,'resume')
    tap(p,'bag')


def give(p,coupon=False):
    t=Player(p)
    meal(t)
    assert p.evaluate("QCWorld.inventory().includes('broth')&&S.river.flags.carry==='broth'")
    assert '南门蓝棚' in panel(p,'挎包') and '桂姨' in panel(p,'挎包')
    assert p.evaluate("""()=>['markedLatch','bowlHome'].every(k=>{
        const save=JSON.parse(JSON.stringify(S));save.river.flags[k]='false';
        return !checkState(save)
    })"""),'不能把文字 false 当作已经还碗或验过窗扣'
    tap(p,'walk:market');scene(p,'market')
    spot(p,'ndl')
    assert p.locator('[data-w=giveBowl]').is_visible()
    tap(p,'resume')
    if coupon:
        spot(p,'guest');tap(p,'takeSoup');tap(p,'resume')
        spot(p,'ndl')
        assert p.locator('[data-w=cashSoup]').is_visible()
    else:
        p.reload();scene(p,'market')
        spot(p,'ndl')
    tap(p,'giveBowl')
    assert '碗' in panel(p,'桂姨') and '蓝' in p.locator('.rvSupper').get_attribute('aria-label')
    assert p.evaluate("S.river.flags.bowlHome&&!QCWorld.inventory().includes('broth')&&!S.tasks.ndl?.done")
    assert p.evaluate("S.river.flags.carry")==('coupon' if coupon else '')
    tap(p,'resume')
    p.reload()
    spot(p,'ndl')
    assert not p.locator('[data-w=giveBowl]').count()
    if coupon:
        tap(p,'cashSoup')
        assert p.evaluate('S.river.flags.usedCoupon')
    tap(p,'game:ndl')
    t.route('ndlMarket')
    enter(p,'noodle')
    spot(p,'stl')
    tap(p,'eat')
    assert p.evaluate("!QCWorld.inventory().includes('broth')&&S.river.flags.carry!=='broth'&&checkState(S)")
    assert '端起蓝边碗' not in p.inner_text('#rvPanel')


def number(t):
    p=t.p
    t.url('paper.qc/plumask')
    t.link('plummenu');t.cmd('plumturn');t.link('plumhire');t.cmd('plumcolumn',1)
    t.link('plumwalk');t.cmd('plumshop',2);t.link('plumcard');t.cmd('plumroad',1)


def taste(p):
    t=Player(p);t.cmd('shoot')
    number(t)
    choices=p.locator('[data-act=plumnumber]')
    assert choices.count()==4
    assert [el.inner_text() for el in choices.all()]==['18','34','36','38']
    for i in (1,2):
        t.cmd('plumnumber',i);t.cmd('plumsave')
        assert not p.evaluate('S.tasks.plum.done') and p.inner_text('.plumError')
    t.enter('plumnumber',3)
    p.reload()
    assert p.inner_text('.plumPorcelain strong')=='38'
    assert p.evaluate("paper.scrollWidth<=paper.clientWidth+1")
    t.enter('plumsave');t.enter('plumnext')
    for i in (1,2,0):
        t.enter('plumtaste',i)
        tap(p,'visit:plum');scene(p,'noodle')
        spot(p,'plum')
        if p.is_visible('[data-w="plumView:new"]'):tap(p,'plumView:new')
        assert ('桂花多一勺','双份乌梅','多放碎冰')[i] in panel(p,'新铺留影')
        assert '双份冰' not in panel(p,'新铺留影')
        tap(p,'reply:plum')
        t.route('plumask')
    assert p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ('meal','coupon','taste','small'):
            w={'meal':1366,'coupon':390,'taste':393,'small':320}[k]
            with game(w,820,has_touch=w<500,is_mobile=w<500,reduced_motion='reduce') as p:
                p.set_default_timeout(5900)
                if k in ('meal','coupon'):give(p,k=='coupon')
                else:taste(p)
                print(k,'PASS')
