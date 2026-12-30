"""从摄影版第五楼绕到灯箱、再从夜班去看印刷间。入口不假定到过。"""
import sys
from play import Player,game,browser_pool
from river import tap,scene,spot
from refit_ticket import begin
from dawn_residents import go,clock


def bench(t):
    p=t.p
    begin(p,'R')
    t.cmd('whole','photo')
    t.link('imprRun');t.link('imprLight')
    assert not p.evaluate("hasRead('offline-1')")
    if p.is_visible('[data-w=benchClose]'):tap(p,'benchClose')
    button=p.locator('[data-w=benchOpen]')
    assert '桌边' in button.inner_text(),button.inner_text()
    assert '桌边' in button.get_attribute('aria-label')
    tap(p,'benchOpen')
    assert p.is_visible('#web.qb-on')
    t.cmd('imprPick',0);t.cmd('imprPick',1)
    tap(p,'benchClose')
    for i in (1,3,3,5,4,5):t.cmd('imprPick',i)
    t.cmd('imprFlip')
    line=p.locator('.imprFrame [data-go="offline-1"]')
    assert '招领' in line.inner_text(),line.inner_text()
    line.click()
    assert '纸袋' in p.inner_text('#r-offline-1')
    assert p.evaluate("S.tasks.impr.done&&checkState(S)")


def press(t):
    p=t.p
    t.cmd('shoot')
    go(p,'editor')
    for phase,label in [('dusk','黄昏'),('morning','清晨'),('night','入夜')]:
        spot(p,'desk')
        route=p.locator('#rvPanel [data-w="walk:press"]')
        text=route.inner_text()
        assert not text.startswith('回') and label in text,text
        route.click();scene(p,'press')
        assert p.evaluate('QCWorld.env().phase')==phase
        assert label in p.inner_text('.rvPlace time')
        if phase=='night':break
        clock(p,'morning' if phase=='dusk' else 'night')
        spot(p,'exit');scene(p,'editor')
    assert p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for k in ('bench','press'):
            if len(sys.argv)>1 and k not in sys.argv[1:]:continue
            with game(1280,800,story=k=='bench',reduced_motion='reduce') as p:
                globals()[k](Player(p));print('PASS',k,flush=True)
