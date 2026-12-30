"""已排妥的四版、夹成一叠的剪报、对齐的底单，在下一桌各有去处。"""
from play import Player,game,browser_pool
from refit_proof import web,visit
from dawn_reader import pair
from refit_parcel import view,w
from round13_handover import fold
import sys


def chronology(t,k='sub'):
    web(t)
    p=t.p
    visit(t,'seek')
    visit(t,k)
    t.cmd('original',k)
    t.evidence(k,'seek')
    t.enter('titleTimeline')
    for name in (k,'source','reprint','seek'):t.enter('inqOrder',name)
    assert not p.evaluate('Q.titleTimelineDone()||S.story.sawFullTitle')
    t.enter('inqCheck')
    t.route('proof')


def board(p):
    t=Player(p)
    chronology(t)
    assert p.evaluate('Q.titleTimelineDone() && !S.clues.proof')
    assert p.locator('.rvOverlay [data-act=erase]').count()==8
    assert not p.locator('.rvRack').count()
    t.enter('erase',2)
    t.world('impress')
    assert not t.active('proof') and p.is_visible('.rvWaste')
    p.reload()
    t.route('proof')
    t.enter('erase',1)
    assert not t.active('proof')
    t.world('impress')
    assert t.active('proof') and p.evaluate("QCWorld.flags().typeMethod==='lift' && checkState(S)")


def caption(t):
    web(t)
    p=t.p
    p.evaluate("S.clues.path=true;S.river.flags.returnedPhoto=true")
    visit(t,'seek')
    fold(t)
    visit(t,'topic')
    t.enter('absence')


def sample(p):
    t=Player(p)
    caption(t)
    card=p.locator('.proof-review')
    assert '同源' in card.inner_text() and '疑似' in card.inner_text()
    assert card.locator('[data-go=copies]').is_visible()
    assert not t.active('inked')
    t.enter('strike','lost')
    card.locator('[data-go=copies]').click()
    t.route('copies')
    assert t.active('fold') and not t.active('inked')
    t.cmd('back')
    assert p.is_visible('[data-act=strike][data-val=lost][aria-pressed=true]')


def stamped(t):
    p=t.p
    view(p,at='relay')
    pair(t,'errata')
    w(p,'idPress')
    from refit_parcel import visit
    visit(p,'seek')
    t.cmd('only')
    for k in ['migrate','rules','relay']:visit(p,k)
    for key in ('years','year:2011','year:2018','renew:active'):w(p,key)


def lamp(p):
    t=Player(p)
    stamped(t)
    assert p.is_visible('.rvPostalStamp') and not p.is_visible('.rvYears [data-w=idDates]')
    assert p.is_visible('.rvYears .choices .primary')
    s=p.evaluate('JSON.stringify([S.clues,S.tasks.inquiry])')
    p.locator('.rvYears .rvInkReview summary').press('Enter')
    w(p,'idDates','key')
    p.locator('.rvInkStrip input').press('End')
    assert p.evaluate('QCWorld.sameMailbox()')
    w(p,'inkDone')
    assert p.evaluate('JSON.stringify([S.clues,S.tasks.inquiry])')==s
    assert p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['board','sample','lamp']:
            for width in [1366,390]:
                with game(width,840,story=True,reduced_motion='reduce') as p:
                    globals()[k](p)
                    print('PASS',k,width,flush=True)
