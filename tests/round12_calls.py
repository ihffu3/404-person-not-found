"""四个结局的晨信、来电和夹页可以顺路读。看过答复不代办夹页。"""
import sys
from play import Player,browser_pool,game
from refit_ending import old_copy,BRANCHES


def morning(t,k):
    old_copy(t,False)
    t.enter('public',k[0])
    t.enter('envelope',k[1]);t.enter('preview')
    t.enter('seal')
    t.world('leaveFilm')
    t.route('correction')
    assert not t.p.locator('[data-act=edLineSlip]').count()
    t.enter('dawnRead')


def visit(p,k):
    t=Player(p)
    morning(t,k)
    more=p.locator('#inside .ed-more')
    assert more.locator('[data-act=edOpen]').count()==1 and more.locator('[data-act=edLineSlip]').count()==1
    t.enter('edLineSlip')
    assert p.locator('.ed-line-card').get_attribute('data-ed-line')==k
    assert not p.evaluate("S.river.flags['readCall_'+S.ending]||S.tasks.edition")
    t.enter('edAnswer')
    assert p.is_visible('.ed-line-card blockquote') and p.is_visible('.ed-line-card [data-go]')
    assert p.evaluate("S.river.flags['readCall_'+S.ending]&&!S.tasks.edition")
    t.enter('edOpen')
    assert p.is_visible('.ed-visit') and not p.evaluate('dlg.open')
    for pick in BRANCHES[k][3]:t.enter('edWork',pick)
    assert p.evaluate('checkState(S)&&S.tasks.edition.branch===S.ending')
    before=p.evaluate('JSON.stringify(S.tasks.edition)')
    t.enter('edCall');t.enter('edAnswer');t.enter('edOpen')
    assert p.evaluate('JSON.stringify(S.tasks.edition)')==before
    assert ('两根手指' in p.inner_text('.ed-visit'))==(k=='cs')
    t.enter('guestSearch')
    assert p.evaluate('S.guest')
    t.url('nav.qc/correction')
    assert not p.locator('#paper [data-act=edLineSlip],#paper [data-act=edOpen],#paper [data-act=edPacket],#paper .ed-line-card').count()


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['cs','ch','xs','xh']:
            with game(390 if k[1]=='h' else 1280,844,reduced_motion='reduce') as p:
                visit(p,k)
                print('PASS',k,flush=True)
