"""用蓝十字套印，抽手不落笔，和左右键用同一张凭单。"""
from play import Player,game,browser_pool
import sys


def start(p):
    t=Player(p)
    t.cmd('shoot')
    t.url('paper.qc/cnrDesk')
    t.cmd('cnrSlip',1)
    c=p.locator('[data-cnr=rig]')
    c.scroll_into_view_if_needed()
    return t,c


def move(p,c,touch=False,cancel=False,over=0):
    c.scroll_into_view_if_needed()
    box=c.bounding_box()
    dx=p.evaluate('S.tasks.cnr.x')*6
    x=box['x']+(58+dx)*box['width']/356
    y=box['y']+18*box['height']/166
    target=x-dx*box['width']/356+over
    if not touch:
        p.mouse.move(x,y)
        p.mouse.down()
        p.mouse.move(target,y,steps=8)
        p.mouse.up()
    else:
        session=p.context.new_cdp_session(p)
        for kind,z in [('touchStart',x),('touchMove',(x+target)/2),('touchMove',target),('touchCancel' if cancel else 'touchEnd',None)]:
            points=[dict(x=z,y=y)] if z is not None else []
            session.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=points))
        session.detach()
    p.wait_for_timeout(110)


def covered(p,c):
    msg=p.inner_text('.cnrRig')+c.get_attribute('aria-label')
    assert not any(w in msg for w in ['00:41','零时四十一','值班编辑']),msg
    assert not p.locator('[data-act=cnrTime]').count()


def match(p,c):
    assert p.evaluate('S.tasks.cnr.x===0 && !S.tasks.cnr.correct && checkState(S)')
    assert p.inner_text('.cnrDock b')=='十字线重合'
    assert '值班编辑' in c.get_attribute('aria-label')
    assert '00:41' in p.inner_text('.cnrRig')
    assert p.locator('[data-act=cnrTime]').count()==3


def pull(p,touch):
    t,c=start(p)
    if touch:
        move(p,c,True,True,over=33)
        assert p.evaluate('S.tasks.cnr.x===-3')
    move(p,c,touch,over=28 if touch else 0)
    match(p,c)
    t.cmd('cnrShift',1)
    covered(p,c)
    move(p,c,touch)
    match(p,c)
    p.reload()
    t.route('cnrDesk')
    match(p,c)
    t.enter('cnrTime',0)
    assert '题头' in p.inner_text('.cnrNote')
    t.enter('cnrTime',1)
    t.enter('cnrSeal',2)
    assert p.evaluate('S.tasks.cnr.correct && S.tasks.cnr.mark===2 && !S.clues.proof && checkState(S)')


def buttons(p):
    t,c=start(p)
    covered(p,c)
    for _ in range(3):t.enter('cnrShift',1)
    match(p,c)
    assert p.locator('.cnrCard').evaluate('e=>e.scrollWidth<=e.clientWidth+1')


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['buttons','mouse','finger','tablet']:
            w={'buttons':320,'mouse':1280,'finger':390,'tablet':768}[k]
            with game(w,880,has_touch=w<900,reduced_motion='reduce') as p:
                if k=='buttons':buttons(p)
                else:pull(p,w<900)
                print('PASS',k,w,flush=True)
