"""收拢的扇面、复印台的准线，先看得见接缝，再给方向。"""
import sys
from play import Player, browser_pool, game


def open_page(p, name):
    t = Player(p)
    p.evaluate("name=>go(name)", name)
    t.route(name)
    return t


def fans(p):
    t = open_page(p, 'lkrDesk')
    q = p.locator('.lkrNote')
    touch = p.viewport_size['width'] < 600
    def step(key, n=None):
        if touch:
            attr = f'[data-val="{n}"]' if n is not None else ''
            p.locator(f'[data-act=lkr{key}]'+attr).first.tap()
        else:
            t.enter('lkr'+key, n)
    for door, direction, mark, line in [(7,-1,'红星',3),(12,1,'白花',2)]:
        step('Door',door)
        step('Spread')
        step('Lay')
        assert mark in q.inner_text()
        assert all(s not in q.inner_text() for s in ('格','左移','右移'))
        p.reload()
        assert mark in q.inner_text() and '格' not in q.inner_text()
        step('Shift',-direction)
        assert '远' in q.inner_text()
        step('Issue')
        assert '3 格' in q.inner_text()
        assert ('左移' if direction<0 else '右移') in q.inner_text()
        for _ in range(3):
            step('Shift',direction)
        assert '线' in q.inner_text() and '格' not in q.inner_text()
        step('Count',line)
        step('Issue')
        assert p.evaluate('n=>S.tasks.lkr.issued.includes(n)',door)
    p.reload()
    assert p.evaluate('S.tasks.lkr.saved.length===2')
    step('Again')
    assert p.evaluate('!S.tasks.lkr.issued.length&&S.tasks.lkr.saved.length===2')


def register(p):
    t = open_page(p, 'cnrDesk')
    t.cmd('cnrSlip',1)
    pos = p.locator('.cnrDock b')
    assert '十字' in p.inner_text('.cnrNote') and '格' not in pos.inner_text()
    assert '3 格' not in p.locator('[data-cnr=rig]').get_attribute('aria-label')
    t.cmd('cnrShift',1)
    assert '格' not in pos.inner_text()
    t.cmd('cnrShift',-1)
    assert '偏左' in pos.inner_text() and '3 格' in pos.inner_text()
    p.reload()
    assert '3 格' in pos.inner_text()
    for _ in range(3):
        t.enter('cnrShift',1)
    assert pos.inner_text()=='十字线重合'
    t.cmd('cnrShift',1)
    assert '偏右' in pos.inner_text()
    t.cmd('cnrShift',-1)
    t.cmd('cnrTime',1)
    t.cmd('cnrSeal',2)
    assert p.evaluate('S.tasks.cnr.mark===2 && !S.clues.proof')


def letter(p):
    # 模拟旧档的回信，访问与正常寄信一致的阅读器。
    p.evaluate("""()=>{
        Object.assign(S.clues,{number:true,consent:true})
        deliver('request');deliver('return');openMail('return')
    }""")
    first=p.locator('.rvReturn p').first
    size, line, gap=first.evaluate("""e=>{
        const s=getComputedStyle(e)
        return [s.fontSize,s.lineHeight,s.marginBottom].map(x=>parseFloat(x))
    }""")
    assert size>=17 and line>=1.78*size and gap>=.65*size, (size,line,gap)
    assert '豆子' in p.inner_text('.rvReturn') and '十秒' in first.inner_text()
    p.locator('.rvReturn p').last.scroll_into_view_if_needed()
    assert p.evaluate("document.querySelector('#popup').scrollWidth<=document.querySelector('#popup').clientWidth+1")


if __name__=='__main__':
    with browser_pool():
        for name in sys.argv[1:] or ['fans','register','letter']:
            for width in ([390,320,430] if name=='letter' else [1280,390]):
                with game(width,844,has_touch=width<600) as p:
                    globals()[name](p)
                    print(name,width,'OK',flush=True)
