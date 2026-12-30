"""四版的确认留在首屏。比对会员时，键盘和触摸都要自己判断。"""
from play import Player,game,browser_pool
from round13_carry import chronology
from dawn_reader import pair
from refit_parcel import view,visit,w
import sys


def proof(p):
    t=Player(p)
    chronology(t)
    assert not t.active('proof')
    mark=p.locator('.rvType .rvTimelineSeal')
    assert mark.count()==1 and mark.inner_text()=='四版已核'
    assert mark.evaluate('e=>{let r=e.getBoundingClientRect();return r.top>=0&&r.bottom<innerHeight&&r.right<=innerWidth}')
    assert not p.locator('.rvType .rvSeal').count()
    p.reload()
    t.route('proof')
    assert mark.is_visible()
    t.enter('erase',1)
    t.world('impress')
    assert t.active('proof') and p.is_visible('.rvType .rvSeal')
    assert not mark.count() and '隔着那扇窗' not in p.inner_text('.rvType')
    assert p.evaluate('checkState(S)')


def finished(p):
    from round12_metal import lay
    t=Player(p)
    lay(t)
    t.cmd('erase',1)
    t.world('impress')
    assert t.active('proof') and not p.locator('.rvTimelineSeal').count()
    from refit_proof import visit
    for k in ('source','reprint','proof'):visit(t,k)
    t.enter('titleTimeline','print')
    for name in ('print','source','reprint','seek'):t.enter('inqOrder',name)
    t.enter('inqCheck')
    t.route('proof')
    assert t.active('proof') and p.evaluate('Q.titleTimelineDone()&&checkState(S)')
    summary=p.locator('.rvProofTrail[open] summary')
    assert summary.count()==1 and '已核对' in summary.inner_text()
    assert summary.evaluate('e=>e===document.activeElement&&e.getBoundingClientRect().bottom<=innerHeight')
    assert p.is_visible('.rvFollow')


def equal(p):
    t=Player(p)
    view(p)
    pair(t,'errata')
    rail=p.locator('.rvChecks button')
    assert rail.count()==3 and '号码' not in p.inner_text('.rvReadHint')
    sizes=rail.evaluate_all('a=>a.map(e=>e.getBoundingClientRect().width)')
    assert max(sizes)-min(sizes)<=1,sizes
    rail.nth(1).hover()
    assert len(set(rail.evaluate_all('a=>a.map(e=>getComputedStyle(e).backgroundColor)')))==1
    t.cmd('close')
    visit(p,'claim-1')
    t.enter('member','claim-1')
    t.enter('match')
    w(p,'idChoose:errata','key')
    assert p.evaluate("document.activeElement.matches('.rvReader h2')") and not t.active('number')
    p.keyboard.press('Enter')
    assert not t.active('number')
    w(p,'idPress','key')
    assert t.active('number') and t.active('memberSlip')=='errata'
    assert p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['proof','equal','finished']:
            for width in [390,820,1366]:
                with game(width,844,story=True,has_touch=width<=820,reduced_motion='reduce') as p:
                    globals()[k](p)
                    print('PASS',k,width,flush=True)
