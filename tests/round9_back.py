"""机位先自行实测，背签改验摄制人。没有别的机位证据时仍需分辨两台机器。"""
from play import Player,game,browser_pool
from refit_lens import start,spot
from river import tap
from dawn_overlay import fits
import sys


def light(p,kind):
    if kind=='map':
        t=start(p,'show')
        if not p.is_visible('.opt-map'):p.locator('details:has(.opt-map)>summary').first.click()
        t.cmd('optRoll','B');t.cmd('optPlace','window')
        assert t.active('camera')
        t.link('l62','.opt-ties ')
    else:
        t=start(p,'l62')
    if kind=='hall':
        p.evaluate("QCWorld.enter('hall')")
        spot(p,'lens')
        for key in ('frame','sight:window','overlayPrint','page:l62'):tap(p,key)
    if not p.evaluate('here().optBack'):t.cmd('optFlip')
    tap(p,'comparePrint')
    if kind!='hall':
        assert not p.locator('.rvRecord').count()
        if kind=='paper':tap(p,'trace:1')
        tap(p,'trace:0')
    return t


def inspect(p,kind):
    t=light(p,kind)
    prior=kind!='paper'
    def pending():
        assert not t.active('l62') and not t.active('l62Operator')
        assert p.locator('.rvRecord').count()==2
        wrong=p.locator('[data-w=pressRail]')
        right=p.locator('[data-w=pressPrint]')
        if prior:
            assert '照相丁' in wrong.inner_text() and '小半卷' in right.inner_text()
            assert '摄制人' in p.inner_text('.rvRegisterPair')
            assert '机位' not in p.inner_text('.rvSlipTip')
        else:
            assert '甲机' in wrong.inner_text() and '乙机' in right.inner_text()
        assert not p.evaluate("QCWorld.has('contact')")
        fits(p,kind)
    pending()
    tap(p,'pressRail')
    hint=p.inner_text('.rvSlipTip')
    assert ('冲印' if prior else '栏杆') in hint,hint
    pending()
    t.cmd('close')
    p.reload()
    tap(p,'comparePrint')
    pending()
    p.locator('[data-w=pressPrint]').press('Enter')
    assert '小半卷拍摄，照相丁冲印' in p.inner_text('.rvPressResult')
    assert t.active('l62Operator') and t.active('l62')
    assert p.evaluate("QCWorld.has('contact')&&checkState(S)")
    assert p.evaluate('Q.lensEvidence()')=={'hall':'frame','map':'map','paper':'print'}[kind]
    print(kind,'ok')


if __name__=='__main__':
    with browser_pool():
        for kind in sys.argv[1:] or ['map','hall','paper']:
            touch=kind!='paper'
            with game(390 if touch else 1366,844 if touch else 768,story=True,has_touch=touch,is_mobile=touch,reduced_motion='reduce') as p:
                p.set_default_timeout(5000)
                inspect(p,kind)
