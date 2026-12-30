"""旧照后交。向晚按收件那一刻接过同源剪报，后来再读同一封信不变。"""
from play import Player,game,browser_pool
from dawn_beacons import active
from river import tap
from refit_parcel import visit


def fold(t):
    for k in ['source','reprint','copies']:visit(t.p,k)
    t.cmd('fold')
    t.enter('inqSlide')
    for item in ['0:reprint','1:unknown','2:other']:
        t.cmd('inqSort',item)
    t.cmd('inqCheck')
    assert t.active('fold')


def submit(t,early=True,seek=True):
    p=t.p
    active(t)
    p.evaluate("S.clues.path=true")
    if seek:visit(p,'seek')
    if early:fold(t)
    visit(p,'ledger')
    assert not p.evaluate("received('image')")
    assert ('剪报一并交给向晚' in p.inner_text('.ticketReturn'))==early
    assert '不会刊登' in p.inner_text('.ticketReturn')
    tap(p,'returnPhoto')
    if early and seek:assert '向晚已收下旧照和剪报' in p.inner_text('#paper')
    visit(p,'mailbox')
    t.cmd('mail','image')
    return p.inner_text('.mail-story')


def verify(p,early,seek):
    t=Player(p)
    first=submit(t,early,seek)
    original=p.evaluate("letters.image.slice(0,3)")
    if early:
        assert '剪报' in first and '同一' in first and '疑似' in first and '哪儿来的' not in first,first
        assert '哪儿来的' not in first and p.is_visible('.mail-story [data-go=copies]')
        assert not p.evaluate('S.clues.cite || S.story.caption')
        assert not p.evaluate("""()=>{const x=structuredClone(S);x.river.flags.copiesAtHandover=1;return checkState(x)}""")
        if not seek:assert '3716' not in first
    else:
        assert '疑似' not in first
    t.cmd('close')
    if not early:fold(t)
    visit(p,'mailbox')
    p.reload()
    t.route('mailbox')
    t.cmd('mail','image')
    assert original==p.evaluate("letters.image.slice(0,3)")
    assert p.evaluate("checkState(S)")


if __name__=='__main__':
    with browser_pool():
        for early,seek,w in [(True,True,1152),(True,False,390),(False,True,390),(False,False,1366)]:
            with game(w,810,story=True,reduced_motion='reduce') as p:
                verify(p,early,seek)
                print('PASS',early,seek,w,flush=True)
