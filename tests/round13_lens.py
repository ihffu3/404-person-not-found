"""候船室和网页用同一只放大镜。压痕位置随底片，数目留给玩家。"""
import sys
from play import Player,game,browser_pool
from round12_flick import films
from refit_lens import start
from river import tap


def inspect(p,desk=False):
    root='#inside' if desk else '#rvPanel'
    card=p.locator(root+' .stlMeasure')
    handle=p.locator(root+' .stlLensBtn')
    assert handle.is_visible()
    before=p.evaluate('JSON.stringify(S.tasks.stl)')
    control=p.locator(root+' .stlRidgeKey')
    if desk:handle.press('Enter')
    else:handle.tap()
    assert handle.get_attribute('aria-pressed')=='true'
    control.click()
    assert card.locator('[data-press]').count()==8
    assert card.evaluate("""e=>{
      const v=e.parentElement.getBoundingClientRect(),a=e.getBoundingClientRect();
      const marks=[...e.querySelectorAll('[data-press]')];
      return a.height>1.5*v.height && a.height<2.2*v.height &&
       marks.every((m,i)=>{
        const b=m.getBoundingClientRect();
        return b.top>v.top && b.bottom<v.bottom && b.left>v.left && b.right<v.right &&
         (!i || marks[i-1].getBoundingClientRect().top>b.bottom+2)
       })&&getComputedStyle(marks[0]).backgroundColor!==getComputedStyle(marks[1]).backgroundColor
    }""")
    assert p.evaluate("JSON.stringify(S.tasks.stl)") == before
    handle.click()
    assert handle.inner_text()=='放大凳子' and card.locator('[data-press]').count()==8
    control.press('Enter')
    assert not card.locator('[data-press]').count()
    assert p.evaluate('checkState(S) && !S.tasks.stl.count')


def hall(p):
    films(p)
    inspect(p)
    tap(p,'film:out')
    inspect(p)
    tap(p,'film:in')
    assert p.is_visible('#rvPanel [data-w="walk:noodle"]')


def web(p):
    t=start(p,'stlPair',True)
    t.cmd('stlFlip','in')
    t.cmd('stlZoom','in')
    inspect(p,True)
    t.cmd('close')
    assert p.evaluate('S.tasks.stl.seen===3 && !S.tasks.stl.done')


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['hall','web']:
            for w in [393,320,1280]:
                with game(w,840,story=True,has_touch=True,reduced_motion='reduce') as p:
                    globals()[k](p)
                    print('PASS',k,w,flush=True)
