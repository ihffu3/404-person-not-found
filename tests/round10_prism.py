"""解出一朵以后，原地继续点旋钮不能盖过刚刚到的回信。"""
import sys
from play import game,browser_pool,Player
from dawn_press import visit
from refit_ticket import fits


def beat(p):
    t=Player(p)
    visit(t,'kalTube')
    t.cmd('kalTurn',1);t.cmd('kalTurn',1)
    first=p.inner_text('.kal-story')
    t.enter('kalStart',1);t.cmd('kalColor')
    for _ in range(2):t.enter('kalTurn',-1)
    left=p.locator('[data-act=kalTurn][data-val="-1"]')
    left.scroll_into_view_if_needed()
    r=left.bounding_box()
    x,y=r['x']+18,r['y']+r['height']*.6
    if p.viewport_size['width']==390:
        p.touchscreen.tap(x,y)
        p.touchscreen.tap(x,y)
    else:
        p.mouse.dblclick(x,y,delay=35)
    assert p.evaluate('S.tasks.kal.got===2&&S.tasks.kal.round===1'),p.evaluate('S.tasks.kal')
    assert p.locator('.kal-done').is_visible()
    assert '送报' in first and '蓝扣子' in first and '我爸' not in first
    assert '折耳朵' in p.inner_text('.kal-done')
    assert '眼镜店' in p.inner_text('.kal-story')
    fits(p,'.kal-done')
    p.wait_for_timeout(520)
    t.cmd('kalStart',2);t.enter('kalColor');t.enter('kalZoom')
    for _ in range(5):t.enter('kalTurn',1)
    assert p.evaluate("document.activeElement.matches('.kal-story')")
    p.keyboard.press('Enter')
    assert p.is_visible('.kal-done') and '晒衣竿' in p.inner_text('.kal-story')
    p.keyboard.press('Tab')
    assert p.evaluate("document.activeElement.dataset.act==='kalStart'")
    p.keyboard.press('Enter')
    assert p.evaluate('S.tasks.kal.round===3&&checkState(S)')
    t.enter('kalKeep')
    p.reload()
    assert p.is_visible('[data-act=kalShake]') and p.evaluate('S.tasks.kal.got===3')


if __name__=='__main__':
    with browser_pool():
        for w in map(int,sys.argv[1:] or [1366,390,820]):
            with game(w,{390:844,1366:768,820:1180}[w],has_touch=w<1000,is_mobile=w<1000,reduced_motion='reduce') as p:
                beat(p)
                print('OK',w,flush=True)
