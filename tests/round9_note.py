"""次年换联只露出附言的一角，是否展开、给谁捎信仍由玩家决定。"""
import sys
from play import Player,game,browser_pool
from refit_ending import old_copy


def open_claim(t,tag):
    old_copy(t)
    for k,v in [('public',tag[0]),('envelope',tag[1]),('preview',None),('seal',None),('mail',tag)]:t.enter(k,v)


def test(p,tag):
    t=Player(p)
    open_claim(t,tag)
    fold=p.locator('.ed-claim-fold')
    if tag!='ch':
        assert not p.locator('.ed-hand,.ed-claim-fold').count()
        return
    assert fold.count()==1 and '取件日　____' in p.inner_text('.ed-claim')
    hand=fold.locator('summary .ed-hand')
    assert hand.is_visible() and '还想当面' in hand.inner_text()
    assert not p.evaluate("S.river.flags.sawThanks")
    assert '谢谢' not in fold.inner_text() and not fold.locator('blockquote').is_visible()
    assert fold.evaluate("e=>e.scrollWidth<=e.clientWidth+1")
    fold.locator('summary').press('Enter')
    assert fold.locator('blockquote').is_visible() and '谢谢' in fold.inner_text()
    assert not hand.is_visible()
    assert not any(s in fold.inner_text() for s in ('已领','因为','所以','已听'))
    assert p.evaluate('checkState(S)')
    t.enter('close')
    t.enter('guestSearch')
    assert p.evaluate('S.guest') and not p.locator('.ed-hand,.ed-claim-fold').count()
    assert '还想当面' not in p.inner_text('#paper')


if __name__=='__main__':
    with browser_pool():
        for tag in sys.argv[1:] or ('ch','cs','xh','xs','mobile'):
            with game(*((390,844) if tag=='mobile' else (1152,720)),pure=True) as p:
                p.set_default_timeout(6000)
                test(p,'ch' if tag=='mobile' else tag)
                print(tag,'PASS')
