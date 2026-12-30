"""冰室的邀约错过一次，仍收在任务本，去过或读过信后不重发。"""
from play import game,browser_pool
from round4_street import street_available,close_receipt,invitations,scene,spot,tap
from refit_ticket import address


def postpone(p,classic=False):
    t=street_available(p,classic)
    close_receipt(t)
    assert p.evaluate('S.river.flags.doorShown')
    address(t,'proof')
    assert not invitations(p).count()
    p.reload()
    t.route('proof')
    p.click('#logKey')
    assert not invitations(p).count()
    return t


def check(p,classic):
    t=postpone(p,classic)
    saved='#inside [data-w=keptIce]'
    assert p.is_visible(saved) and '冰室' in p.inner_text(saved)
    assert not p.evaluate("hasRead('smmAsk')||!!S.tasks.smm")
    t.cmd('close')
    p.click('#logKey')
    p.locator(saved).press('Enter')
    if not classic:
        scene(p,'coolbox')
        spot(p,'smm')
        tap(p,'game:smm')
        t.route('smmDesk')
    else:
        t.route('smmAsk')
    p.click('#logKey')
    assert not p.is_visible(saved)
    t.cmd('close')
    t.cmd('last')
    t.route('proof')
    assert p.evaluate('checkState(S)')
    p.reload()
    t.route('proof')
    p.click('#logKey')
    assert not p.is_visible(saved)
    print('PASS 暂存邀约和保留座位',p.viewport_size,classic)


if __name__=='__main__':
    with browser_pool():
        for w,c in ((393,False),(1440,False),(768,True)):
            with game(w,850,story=True,reduced_motion='reduce') as p:
                check(p,c)
