"""原件对号时把摘录状态留在剪贴簿，四张卡的印刷只取决于原文。"""
from play import Player,browser_pool,game
from dawn_inquiry import visit,open_title
import sys


def title(t,k):
    p=t.p
    p.evaluate('S.river.flags.fullWeb=true;S.quiet=true;refresh()')
    visit(t,'seek')
    t.cmd('clip','seek')
    open_title(t,k)
    t.cmd('clip',k)
    old=p.evaluate('S.clips')
    assert {c['id'] for c in old}=={k,'seek'}
    t.enter('original',k)
    assert p.is_visible('.inq-deck') and '已摘录' not in p.inner_text('.inq-deck')
    assert p.locator('.inq-deck .inq-card').count()==4
    assert not t.active(k) and p.evaluate('S.clips')==old
    t.evidence('source',k)
    assert not t.active(k)
    t.enter('inqReset')
    t.evidence('seek',k)
    assert t.active(k) and p.evaluate("checkState(S) && S.clips.some(c=>c.id==='seek')")


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['sub','print']:
            mobile=k=='print'
            with game(390 if mobile else 1366,844 if mobile else 768,has_touch=mobile,is_mobile=mobile,reduced_motion='reduce') as p:
                title(Player(p),k)
            print(k,'PASS',flush=True)
