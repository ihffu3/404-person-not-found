"""从候船室的底片直接走向面馆。小屏题词不因换口味上移。"""
import sys
from play import browser_pool, Player, game
from dawn_smm import desk
from dawn_residents import go
from river import tap, scene
from refit_lens import spot


def films(p):
    go(p,'hall')
    spot(p,'stack')
    tap(p,'film')
    tap(p,'film:out')
    tap(p,'film:in')
    assert p.evaluate('S.tasks.stl.seen===3')


def hall(p):
    films(p)
    step=p.locator('#rvPanel [data-w="walk:noodle"]')
    assert step.is_visible() and '芦花面馆' in step.inner_text(),p.inner_text('#rvPanel')
    assert p.is_visible('#rvPanel [data-w="page:stlPair"]')
    assert not p.evaluate("S.tasks.stl.done||S.tasks.stl.bits||QCWorld.has('paper')")
    tap(p,'walk:noodle')
    scene(p,'noodle')
    assert p.evaluate("QCWorld.flags().noodleAfter&&checkState(S)")
    spot(p,'chair')
    for i in range(3):tap(p,'lift:'+str(i))
    tap(p,'resume')
    spot(p,'sign')
    tap(p,'stamp');tap(p,'resume')
    spot(p,'window');tap(p,'walk:hall')
    scene(p,'hall')
    spot(p,'stack');tap(p,'film')
    assert p.is_visible('#rvPanel [data-w="seek:book"]')
    tap(p,'seek:book')
    assert p.is_visible('#rvPanel [data-w=receipt]')
    assert not p.evaluate('S.tasks.stl.done')


def flavors(p):
    t=desk(p,True)
    for action,v in [('Flip',None),('Rub',1),('Rub',0),('Rub',2),('Next',None),
                     ('Flip',None),('Mirror',0),('Mirror',2),('Mirror',1),('Next',None),
                     ('Seat',0),('Seat',1),('Match',None),('Seat',1),('Match',None)]:
        if v is None:t.cmd('smm'+action)
        else:t.cmd('smm'+action,v)
    assert p.evaluate('S.tasks.smm.sheet===3')
    if p.viewport_size['width']==390:p.evaluate("S.size=1;refresh()")
    return t


def flavor(p):
    t=flavors(p)
    p.locator('.smm-keys').evaluate('e=>e.scrollIntoView({block:"start"})')
    def coords():
        return p.locator('[data-act=smmStamp]').evaluate_all("""a=>a.map(n=>Math.round(
            n.getBoundingClientRect().top+(innerWidth<350?paper.scrollTop:0)))""")
    old=coords()
    assert len(old)==3
    for cmd,n in [('smmIce',2),('smmStamp',0),('smmIce',1),('smmStamp',2)]:
        t.cmd(cmd,n)
        p.wait_for_timeout(120)
        assert all(abs(a-b)<=1 for a,b in zip(coords(),old)),(cmd,old,coords(),p.inner_text('.smm-line'))
    t.cmd('smmKeep')
    assert p.evaluate('S.tasks.smm.done&&checkState(S)')


def drawer(p):
    p.evaluate("""()=>{S.quiet=true;S.river.flags.pc=true;S.river.mode='story';QCWorld.web('register')}""")
    assert '翻 3 号柜' in p.inner_text('[data-w="walk:archive"]')
    tap(p,'walk:archive');scene(p,'archive')
    spot(p,'case')
    assert '3 号柜' in p.inner_text('#rvPanel')
    assert not p.evaluate('S.clues.catalog')


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['hall','drawer','flavor']:
            for w,h in [(390,844),(1280,720),(320,676)]:
                with game(w,h,is_mobile=w<500,has_touch=w<500,reduced_motion='reduce') as p:
                    globals()[k](p)
                    print('PASS',k,w,flush=True)
