"""渡口取景框内的船票，拖动、轻触与键盘走同一份交班照片。"""
import sys
from play import game, browser_pool, Player
from river import scene, spot, tap


def ready(p):
    scene(p,'opening')
    tap(p,'skip')
    scene(p,'jetty')
    spot(p,'bench')
    p.locator('.rvShutter button').first.wait_for()
    assert not p.evaluate('S.shot')


def frame(p):
    return p.locator('#rvPanel .rvPhoto canvas')


def point(p,x,y):
    box=frame(p).bounding_box()
    return (box['x']+x*box['width']/432,box['y']+y*box['height']/182)


def side(p,k):
    assert frame(p).get_attribute('data-side')==k,'红票应在 '+k
    assert p.get_attribute('.rvShutter [aria-pressed=true]','data-w')=='side'+k
    assert p.evaluate('k=>!S.shot && !S.river.flags.receiptPending && checkState(S) && (S.river.flags.aim||S.side)===k',k)
    assert frame(p).evaluate("c=>c.toDataURL()===imgSets[c.dataset.side].toDataURL()"),'松手还留下拖影'


def drag(p,start,end,touch,cancel=False,live=False):
    a,b=point(p,*start),point(p,*end)
    assert 0<a[1]<p.viewport_size['height'] and 0<b[1]<p.viewport_size['height'],(a,b)
    before=frame(p).evaluate('c=>c.toDataURL()')
    session=p.context.new_cdp_session(p) if touch else None
    try:
        for i in range(11):
            x,y=(u+i*(v-u)/10 for u,v in zip(a,b))
            if touch:
                session.send('Input.dispatchTouchEvent',dict(type='touchMove' if i else 'touchStart',touchPoints=[dict(id=1,x=x,y=y)]))
            else:
                p.mouse.move(x,y)
                if not i:p.mouse.down()
            if i==5 and live:
                assert before!=frame(p).evaluate('c=>c.toDataURL()'),'票要跟手移动'
                assert not p.evaluate('S.shot')
        if touch:
            session.send('Input.dispatchTouchEvent',dict(type='touchCancel' if cancel else 'touchEnd',touchPoints=[]))
        else:
            p.mouse.up()
    finally:
        if session:session.detach()


def shoot(p,touch):
    ready(p)
    if frame(p).get_attribute('data-side')!='L':tap(p,'sideL')
    side(p,'L')
    drag(p,(145,140),(234,141),touch)
    side(p,'R')
    drag(p,(235,140),(144,135),touch,live=True)
    side(p,'L')
    if touch:
        drag(p,(145,139),(231,140),touch,cancel=True,live=True)
        side(p,'L')
    drag(p,(145,139),(436,139),touch)
    side(p,'L')
    drag(p,(144,138),(234,46),touch)
    side(p,'L')
    press=p.touchscreen.tap if touch else p.mouse.click
    press(*point(p,236,138))
    side(p,'R')
    p.locator('[data-w=sideL]').press('Enter')
    side(p,'L')
    drag(p,(141,137),(239,136),touch)
    side(p,'R')
    tap(p,'resume')
    p.reload()
    scene(p,'jetty');spot(p,'bench')
    p.locator('.rvShutter button').first.wait_for()
    side(p,'R')
    tap(p,'shutter')
    assert p.evaluate("S.shot&&S.side==='R'&&!S.river.flags.aim")
    assert '红票在右' in p.inner_text('#rvPanel')
    press(*point(p,140,140))
    tap(p,'nextDay');scene(p,'room');spot(p,'pc')
    tap(p,'link')
    Player(p).route('photo')
    assert p.evaluate("S.side==='R'&&checkState(S)")
    assert p.is_visible('#paper canvas[data-side=R][data-image="0"]')


if __name__=='__main__':
    cases={'tablet':(820,1180,True),'phone':(390,844,True),'small':(320,642,True),'mouse':(1366,768,False)}
    with browser_pool():
        for key in sys.argv[1:] or cases:
            w,h,touch=cases[key]
            with game(w,h,story=True,reduced_motion='reduce',is_mobile=touch,has_touch=touch) as p:
                shoot(p,touch)
            print(key,'PASS',flush=True)
