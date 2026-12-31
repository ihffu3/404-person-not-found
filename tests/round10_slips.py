"""借物簿可以就地翻看已拓的纸和两张照片，不改正在拼的地图。"""
from play import game,Player,browser_pool
from round5_touch import borrow


def check(t):
    p=t.p
    borrow(t)
    t.cmd('stlPlace',2)
    if not p.is_visible('[data-act=stlCount]'):t.enter('stlPrepare')
    t.cmd('stlCount',8)
    state=lambda:p.evaluate("JSON.stringify(S.tasks.stl)")
    before=state()
    keys=p.locator('#paper .stlList [data-act=stlReview]')
    assert keys.count()==4,keys.count()
    box=p.locator('#paper .stlReview')
    for i,line in enumerate(['右边笔直','两边都是撕口','斜豁口']):
        t.enter('stlReview',i)
        assert line in box.inner_text() and box.locator('.stlSlice'+str(i)).is_visible()
        assert keys.evaluate_all("a=>a.filter(x=>x.getAttribute('aria-expanded')==='true').map(x=>x.dataset.val)")==[str(i)]
        assert state()==before and p.evaluate("paper.scrollWidth<=paper.clientWidth+1")
    t.cmd('stlReview',2)
    assert not box.is_visible()
    t.cmd('stlReview','film')
    assert box.locator('canvas:visible').count()==2
    assert box.locator('canvas').evaluate_all('a=>a.every(c=>c.getContext("2d").getImageData(40,40,1,1).data[3]>0)')
    t.cmd('stlZoom','in')
    t.cmd('stlRidges')
    p.keyboard.press('Escape')
    t.route('stlBook')
    assert state()==before and p.evaluate("checkState(S)")
    p.evaluate("S.tasks.stl.bits=5;refresh()")
    assert keys.count()==3 and not box.is_visible()
    assert p.locator('.stlList [data-go=stlMiddle]').is_visible()
    assert p.locator('.stlList [data-val="1"]').count()==0
    t.enter('stlReview',2)
    assert '两边都是撕口' not in box.inner_text()
    assert p.evaluate("S.tasks.stl.bits===5&&checkState(S)")


if __name__=='__main__':
    with browser_pool():
        for w,h in [(1366,768),(390,844),(320,675)]:
            with game(w,h,has_touch=w<500,is_mobile=w<500,reduced_motion='reduce') as p:
                check(Player(p))
                print('OK',w,flush=True)
