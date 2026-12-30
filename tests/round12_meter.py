"""水位簿能直接读出涨幅，翻完场记或拨到相应刻度就更新，不替玩家校数。"""
from play import Player,game,browser_pool,wait_read
import sys


def radio(t):
    t.cmd('shoot')
    t.url('fm.qc/spnMixer')
    t.route('spnMixer')


def check(p,mode):
    t=Player(p);radio(t)
    line=p.locator('.spnGroup p')
    assert '2.01' in line.inner_text() and '3 厘米' not in line.inner_text()
    if mode=='read':
        t.cmd('spnSide',1);t.click('.spnTranscript summary')
        wait_read(p,'S.tasks.spn.heard===2')
        t.cmd('spnSide',0)
        assert '3 厘米' not in line.inner_text()
        t.click('.spnTranscript summary')
    else:
        slider=p.locator('[data-spn-range]')
        slider.press('End');slider.press('Home')
        assert slider.evaluate('e=>e===document.activeElement')
    wait_read(p,'!!(S.tasks.spn.heard&1)')
    assert '3 厘米' in line.inner_text() and '翻到' not in line.inner_text(),line.inner_text()
    assert not p.evaluate("S.tasks.spn.height")
    assert p.locator('.spnRadio').evaluate("n=>n.scrollWidth<=n.clientWidth+1")
    if mode=='read':
        assert '3 厘米' in p.inner_text('.spnTranscript ol')
        t.click('.spnTranscript summary')
    p.reload();t.route('spnMixer')
    assert '3 厘米' in line.inner_text()
    t.cmd('spnMeter',0);assert not p.evaluate("S.tasks.spn.height")
    t.cmd('spnMeter',2);assert p.evaluate("S.tasks.spn.height&&checkState(S)")


if __name__=='__main__':
    with browser_pool():
        for k,w in [('read',390),('seek',320)]:
            if len(sys.argv)>1 and k not in sys.argv[1:]:continue
            with game(w,844,is_mobile=True,has_touch=True,reduced_motion='reduce') as p:
                check(p,k);print('PASS',k,flush=True)
