"""读整帖见到末两年的续挂等价于翻到楼主回执，不能代做比对或提前显示 404。"""
import sys
from play import game,Player,browser_pool
from refit_parcel import view,visit


def turn(p,full=False):
    t=Player(p)
    view(p,'story',1,full,'seek')
    t.route('seek')
    if not full:
        assert not p.is_visible('#r-renew-2023')
        t.key('.qr-full','Enter')
    p.wait_for_timeout(610)
    assert p.evaluate("!S.clues.only&&!QCWorld.canOpenYears()")
    row=p.locator('#r-renew-2023')
    row.evaluate("e=>e.scrollIntoView({block:'center'})")
    p.wait_for_timeout(760)
    assert p.evaluate('S.clues.only===true')
    assert p.evaluate("!here().only&&QCWorld.canOpenYears()&&!Q.knowsDoor()&&!hasRead('rules')&&!S.river.flags.renewed")
    assert '昨天' in p.evaluate("taskNote('renew').note")
    assert '404' not in p.inner_text('#r-renew-2023')
    assert p.is_visible('#r-renew-2023 .signed[data-go=missing]')
    p.reload()
    assert p.evaluate("S.clues.only&&!here().only&&QCWorld.canOpenYears()&&checkState(S)")
    t.link('missing','#r-renew-2023 ')
    assert p.is_visible('.error404')
    t.cmd('back')
    assert p.is_visible('#r-renew-2023') and p.evaluate('!here().only')
    t.key('.rvLastStamp [data-w=renewStrip]','Enter')
    assert p.locator('.qr-years .qr-stamp').count()==15
    assert p.evaluate('S.clues.only&&here().only&&!S.river.flags.renewed&&checkState(S)')


def no_skip(p):
    t=Player(p)
    view(p,at='seek')
    t.key('.qr-full','Enter')
    p.locator('#r-renew-2023').evaluate("e=>e.scrollIntoView({block:'center'})")
    visit(p,'rules')
    p.wait_for_timeout(750)
    assert p.evaluate('!S.clues.only&&!QCWorld.canOpenYears()')
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    t.url('bbs.qc/lost/3716')
    if p.is_visible('.qr-full'):t.key('.qr-full','Enter')
    p.locator('#r-renew-2023').evaluate("e=>e.scrollIntoView({block:'center'})")
    p.wait_for_timeout(720)
    assert p.evaluate('S.guest&&!S.clues.only&&!QCWorld.canOpenYears()&&!S.river.flags.renewed&&checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['desk','classic','phone','guest']:
            w,h=(390,844) if k=='phone' else (1280,800)
            with game(w,h,story=True,reduced_motion='reduce') as p:
                if k=='guest':no_skip(p)
                else:turn(p,k=='classic')
                print('OK',k,flush=True)
