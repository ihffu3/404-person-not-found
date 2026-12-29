"""竖屏透光板不能把交接簿入口挤出视野。"""
from play import game, Player
from dawn_light import table, spot, keep_visible, marked, paired_view
import sys


def measure(p):
    return p.evaluate("""()=>{
        const rect=e=>document.querySelector(e).getBoundingClientRect();
        return [popup.clientWidth,popup.scrollWidth,Math.round(rect('#popup').top),popup.clientHeight,popup.scrollHeight,popup.scrollTop,
                Math.round(rect('#ticketKeep .primary').bottom),Math.round(rect('#popup').bottom)]
    }""")


def portrait(p):
    t=table(p)
    for x,y,kind in [(334,98,'Old'),(300,110,'Old'),(220,77,'Old'),(234,140,'New')]:
        spot(p,x,y,True)
        p.locator('#light'+kind).tap()
    marked(p,'lightBoat','lightCoat','lightStools','lightTicket')
    for w,h in ((820,1180),(768,1024),(912,1368),(800,1280),(720,960),(600,900),(540,820),(480,800),(390,844)):
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_timeout(90)
        print(w,h,measure(p),flush=True)
        if '--measure' in sys.argv:continue
        assert p.evaluate('popup.scrollWidth<=popup.clientWidth+1 && popup.scrollTop<1')
        paired_view(p)
        keep_visible(p)
    p.set_viewport_size(dict(width=820,height=1180))
    p.locator('#ticketKeep .primary').tap()
    t.route('ledger')
    assert t.active('compared') and not t.active('path')


if __name__=='__main__':
    with game(820,1180,is_mobile=True,has_touch=True,story=True,reduced_motion='reduce') as p:
        portrait(p)
