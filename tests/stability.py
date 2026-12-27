"""第一次选中后，原坐标仍落在下一枚按钮上。五位独立试玩者出现过的桌面和竖屏尺寸。"""
import sys
from play import game,Player
from river import tap,spot

def box(p,css):
    return p.locator(css+':visible').first.bounding_box()

def same(p,css,action,tag,strict=True):
    loc=p.locator(css+':visible').first
    before=box(p,css)
    action()
    p.wait_for_timeout(100)
    after=box(p,css)
    diff=[round(after[k]-before[k],2) for k in ('x','y','width','height')]
    print(tag,p.viewport_size['width'],diff,flush=True)
    if strict:
        assert all(abs(x)<=1 for x in diff), (tag,css,before,after)
    return before

def check(p,strict):
    t=Player(p)
    t.cmd('start')
    tap(p,'simplify')
    t.url('bbs.qc/lost/3716')
    t.route('seek')
    t.cmd('only')
    t.link('rules')
    t.route('rules')
    tap(p,'years')
    year='[data-w="year:2017"]'
    p.locator(year).scroll_into_view_if_needed()
    old=same(p,year,lambda:tap(p,'year:2016'),'跨站',strict)
    if strict:
        p.mouse.click(old['x']+old['width']/2,old['y']+old['height']/2)
        assert p.evaluate("S.river.flags.yearA===2016&&S.river.flags.yearB===2017")
        assert abs(box(p,year)['y']-old['y'])<=1
    t.cmd('close')
    t.url('fm.qc/ktfFly')
    t.route('ktfFly')
    if p.viewport_size['width'] in (390,1024):
        tap(p,'visit:ktf');spot(p,'ktf');tap(p,'game:ktf')
    if not p.evaluate('S.tasks.ktf?.step||S.quiet'):
        t.cmd('ktfStep')
    for _ in range(3):t.cmd('ktfOut')
    same(p,'[data-act=ktfIn]',lambda:t.cmd('ktfSnap'),'拍照',strict)
    assert p.evaluate('!!S.tasks.ktf.photo')
    for _ in range(3):t.cmd('ktfIn')
    t.cmd('ktfSave')
    t.link('penAir','.ktf-link ')
    assert p.evaluate("Q.streetAt()?.key==='ktf' && Q.sideStory()==='三点过江'")
    assert p.evaluate("Q.atlasEntries().find(r=>r.key==='pen').new")
    p.reload()
    assert p.evaluate("Q.atlasEntries().find(r=>r.key==='pen').new")
    t.url(p.evaluate("address('penMeet')"))
    assert p.evaluate("!Q.atlasEntries().find(r=>r.key==='pen').new")
    t.url('fm.qc/penAir')
    assert p.evaluate("Q.atlasEntries().find(r=>r.key==='pen').last.id==='penMeet'")
    t.url('bbs.qc/wedDesk')
    t.route('wedDesk')
    if p.viewport_size['width'] in (390,1024):
        tap(p,'visit:wed');spot(p,'wed');tap(p,'game:wed')
    for i in range(4):
        if i:t.cmd('wedNext')
        t.cmd('wedPick',i)
        t.cmd('wedGive')
    same(p,'[data-act=wedSave]',lambda:t.cmd('wedTrim',2),'喜鹊',strict)
    t.cmd('wedSave')
    assert p.evaluate('S.tasks.wed.gift===2')

if __name__=='__main__':
    for width,height in [(390,844),(1024,768),(1280,720),(1366,768),(1440,900),(320,675)]:
        with game(width,height) as p:
            check(p, '--measure' not in sys.argv)
        if '--quick' in sys.argv and width==1024:break
