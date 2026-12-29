"""街口的蓝瓷牌、树下的围裙和不跨夜的回信夹页。"""
import sys
from play import game, Player, browser_pool
from dawn_press import visit
from refit_plum import address
from refit_ticket import fits


def street(t):
    p=t.p
    visit(t,'plumwalk')
    t.cmd('plumzoom')
    c=p.locator('.plumZoom canvas')
    assert p.is_visible('.plumZoom [data-act=plumshop]'),'在放大的底片上也应能点中店面'
    def spot(n):
        c.scroll_into_view_if_needed()
        box=c.bounding_box()
        x,y=box['x']+(n+.5)*box['width']/3,box['y']+box['height']*.47
        (p.touchscreen.tap if p.viewport_size['width']<600 else p.mouse.click)(x,y)
        for el in ('#paper','#inside'):
            assert p.locator(el+' .plumStores [aria-pressed=true]').get_attribute('data-val')==str(n)
            fits(p,el+' .plumStrip')
        assert p.evaluate('n=>S.tasks.plum.shop===n&&checkState(S)',n)
    spot(0)
    assert '34' in p.inner_text('.plumZoom .plumCaption')
    t.enter('plumshop',1)
    assert '红伞' in p.inner_text('.plumZoom .plumCaption')
    spot(2)
    assert '围裙' in p.inner_text('.plumZoom .plumCaption') and '右沿' in p.inner_text('.plumZoom .plumCaption')
    # 开口朝左的 3 与 8 可辨。右侧浅围裙有确实画在树前的蓝口袋。
    pixels=c.evaluate("""c=>{
      const g=c.getContext('2d'),at=(x,y)=>Array.from(g.getImageData(x,y,1,1).data.slice(0,3));
      return [[86,49],[91,49],[86,47],[86,53],[91,53],[280,50]].map(([x,y])=>at(x,y))
    }""")
    white=[255,241,191]
    blue=[25,91,152]
    assert pixels==[blue,white,white,blue,white,[48,99,141]],pixels
    fits(p,'#inside')
    t.enter('close')
    p.reload()
    assert p.evaluate("S.tasks.plum.shop===2&&!S.tasks.plum.done&&checkState(S)")
    assert p.is_visible('#paper .plumStores [data-val="2"][aria-pressed=true]')


def reply(t):
    p=t.p
    visit(t,'plumask')
    before=p.evaluate('[Q.playerDay(),S.ending,publicLead()]')
    address(t)
    lab=p.inner_text('.plumChanged [data-act=plumnext]')
    assert '次晨' in lab and '18' in lab and '夹页' in lab and '不会交班' in lab,lab
    fits(p,'.plumChanged')
    t.cmd('plumnext')
    assert p.is_visible('#r-plumreply .plumVisit')
    assert p.evaluate('[Q.playerDay(),S.ending,publicLead()]')==before
    assert p.evaluate('checkState(S)')


if __name__=='__main__':
    cases={'desk':(1366,768,street),'mobile':(390,844,street),'small':(320,690,street),
           'reply':(1024,768,reply),'narrow':(320,690,reply)}
    with browser_pool():
        for name in sys.argv[1:] or cases:
            w,h,fn=cases[name]
            with game(w,h,has_touch=w<600,is_mobile=w<600,reduced_motion='reduce') as p:
                if w==320:p.evaluate('S.size=2;refresh()')
                fn(Player(p))
            print(name,'PASS',flush=True)
