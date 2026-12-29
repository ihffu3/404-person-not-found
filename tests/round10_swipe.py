"""校对页可整张放进屏幕时，从词心向下划也能试删。放大后允许纵向读纸。"""
import sys
from play import Player,game,browser_pool
from refit_proof import web,visit


def copies(t):
    web(t)
    for key in ['source','reprint','copies']:visit(t,key)
    t.cmd('fold')


def proof(t):
    p=t.p
    copies(t)
    session=p.context.new_cdp_session(p)
    def push(word,dx,dy,cancel=False):
        chip=p.locator('.proof-words button').filter(has_text=word)
        chip.scroll_into_view_if_needed()
        b=chip.bounding_box()
        x,y=b['x']+b['width']/2,b['y']+b['height']/2
        def pos(f):return [dict(x=x+dx*f,y=y+dy*f)]
        for kind,pts in [('touchStart',pos(0)),('touchMove',pos(.37)),('touchMove',pos(1)),('touchCancel' if cancel else 'touchEnd',[])]:
            session.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=pts))
        p.wait_for_timeout(80)
    dimensions=p.evaluate('[dlg.scrollHeight,dlg.clientHeight,dlg.scrollTop,ins.scrollHeight,ins.clientHeight]')
    print(p.viewport_size,dimensions,flush=True)
    push('疑似',0,76,True)
    assert p.is_visible('.proof-words') and not p.is_visible('.proof-pair.compared')
    push('疑似',2,86)
    assert p.is_visible('.proof-pair.slipped') and not t.active('fold')
    assert p.is_visible('[data-act=inqStrip][data-val="0"][aria-current=true]')
    t.enter('inqSlide')
    push('失踪',-3,57)
    assert p.is_visible('.proof-pair.compared') and '失踪' in p.inner_text('.proof-pair footer')
    assert not p.is_visible('[data-act=inqSort]') and not t.active('fold')
    assert not p.locator('.proof-word[style*="--proof-drag"]').count()
    p.locator('.proof-qualifier').tap()
    assert p.is_visible('.proof-pair.slipped')
    t.enter('inqSlide')
    assert p.evaluate("checkState(S)")


if __name__=='__main__':
    with browser_pool():
        for w in map(int,sys.argv[1:] or [820,1280,390]):
            with game(w,{820:1180,1280:800,390:844}[w],is_mobile=w<1000,has_touch=True,reduced_motion='reduce') as p:
                proof(Player(p))
                print('OK',w,flush=True)
