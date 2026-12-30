"""直接从冰室翻明信片也能知道留座的约定，不必先读网页来信。"""
import sys
from play import game,browser_pool,Player
from round4_street import street_available,close_receipt,first_invitation,scene,spot,tap
from dawn_smm import desk


def shop(p):
    t=street_available(p)
    close_receipt(t)
    first_invitation(p,narrow=True).click()
    scene(p,'room');spot(p,'door');scene(p,'city')
    p.locator('#river button:visible').filter(has_text='江堤冰室').first.click()
    scene(p,'coolbox');spot(p,'smm')
    line=p.inner_text('#rvPanel')
    assert '老位子' in line and '吃冰' in line,line
    tap(p,'game:smm');t.route('smmDesk')
    return t


def play(t):
    p=t.p
    line=p.inner_text('.smm-line')
    assert '老位子' in line and '吃冰' in line and '车篓' in line,line
    assert not p.evaluate("hasRead('smmAsk')||Q.hasEcho('smmAsk-1')")
    assert not any(word in line for word in ['七粒豆先','靠窗','缺一瓣','放假谁喊','多带'])
    assert p.evaluate("paper.scrollWidth<=paper.clientWidth+1")
    assert p.locator('[data-act=smmFlip]').is_visible()
    t.enter('smmFlip')
    assert '铅笔' in p.inner_text('.smm-line')
    t.enter('smmRub',0)
    p.reload()
    assert '老位子' not in p.inner_text('.smm-line')
    assert p.evaluate("S.tasks.smm.rub===1&&!Q.hasEcho('smmAsk-1')&&checkState(S)")


if __name__=='__main__':
    with browser_pool():
        for k,w,h in [('alley',393,852),('web',1366,768)]:
            if len(sys.argv)>1 and k not in sys.argv:continue
            with game(w,h,story=True,is_mobile=w<500,has_touch=w<500,reduced_motion='reduce') as p:
                t=shop(p) if k=='alley' else desk(p,True)
                play(t)
                print('PASS',k)
