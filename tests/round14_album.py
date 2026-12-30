"""上架前后、等待提示消退后，照片下方的按钮都留在手指下面。"""
from play import Player,game,browser_pool
from dawn_beacons import active
import sys


def open_photo(p):
    t=Player(p)
    active(t,at='pxdBoard')
    t.key('canvas[data-pxd-board]','Space')
    t.cmd('pxdSave')
    t.cmd('pxdHang')
    t.cmd('denAlbum','pxd')
    return t


def check(p):
    t=open_photo(p)
    def keys():
        return p.evaluate("""[...document.querySelectorAll('#popup,.den-album button')].map(e=>{
          const box=e.getBoundingClientRect();return [box.x,box.y,box.width,box.height]
        })""")
    def stable():
        after=keys()
        assert len(start)==len(after)
        assert all(abs(a-b)<1 for x,y in zip(start,after) for a,b in zip(x,y)),(start,after)
    def contrast():
        button=p.locator('#popup [data-act=denHang]')
        rgb=button.evaluate("""e=>{
          const s=getComputedStyle(e)
          return [s.color,s.backgroundColor].map(x=>x.match(/[0-9.]+/g).map(Number))
        }""")
        def brightness(ch):
            x=ch/255
            return x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4
        low,high=sorted(sum(k*brightness(ch) for k,ch in zip((.2126,.7152,.0722),color)) for color in rgb)
        assert (high+.05)/(low+.05)>=4.5,rgb
    start=keys()
    contrast()
    t.cmd('denHang','pxd')
    assert p.evaluate('S.river.picks.includes("pxd")&&checkState(S)')
    stable()
    contrast()
    assert '第 1 格' in p.inner_text('.den-album') and '阁楼' in p.inner_text('.den-album')
    assert '小屋窗台' in p.inner_text('[data-act=denLocate]')
    if p.viewport_size['width']==390:
        p.wait_for_timeout(3500)
        stable()
    t.cmd('denHang','pxd')
    stable()
    assert not p.evaluate("S.river.picks.includes('pxd')")
    t.cmd('denLocate','pxd')
    t.route('den')
    assert p.evaluate("document.activeElement.dataset.act==='denPut'&&document.activeElement.dataset.val==='pxd'")


if __name__=='__main__':
    with browser_pool():
        for w in [int(x) for x in sys.argv[1:]] or [390,320,820,1366]:
            with game(w,844,story=True,has_touch=w<=820,is_mobile=w<500,reduced_motion='reduce') as p:
                check(p)
                print('PASS',w,flush=True)
