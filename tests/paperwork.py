"""晚报街的原刊、复排和署名。入口从最早能到的现场走，读档后保留操作。"""
from play import game,Player
from river import spot,tap,scene
from investigate import annual
from waterfront import arrive
import sys

def trace(p):
    t=Player(p)
    annual(p)
    t.link('reprint');t.link('source');t.link('copies')
    t.group_press()
    t.link('topic');t.cmd('absence',2)
    t.proofread();t.cmd('caption','edit');t.route('correction')
    assert p.is_visible('[data-w="walk:press"]')
    tap(p,'walk:press');scene(p,'press')
    spot(p,'set');tap(p,'page:proof')
    t.link('print')
    assert '找拍黄雨衣的姑娘' not in p.inner_text('#paper')
    t.pair_title('print')
    t.cmd('inqSkipTime')
    t.route('proof');assert not t.active('proof')
    assert '找拍黄雨衣的姑娘' not in p.inner_text('#paper')
    tap(p,'slug:2');tap(p,'gap:3');tap(p,'impress')
    assert not t.active('proof') and not p.is_visible('[data-act=intent]')
    tap(p,'slug:0');tap(p,'gap:1');tap(p,'impress')
    assert not t.active('proof') and '穿' in p.inner_text('.rvType')
    assert not p.is_visible('[data-act=intent]') and not p.evaluate("QCWorld.has('leadType')")
    t.order_titles('print')
    t.route('proof')
    assert '找穿黄雨衣的姑娘' in p.inner_text('.rvType')
    tap(p,'slug:1');tap(p,'gap:1')
    p.reload();t.route('proof')
    assert p.is_visible('[data-w="gap:1"][aria-pressed=true]')
    tap(p,'impress')
    assert t.active('proof')
    assert not p.is_visible('[data-act=intent]')
    assert '镜头后面的人' in p.inner_text('.rvStamped')
    t.click('.rvProofTrail summary')
    assert '找拍黄雨衣的姑娘' in p.inner_text('.rvHeadlineTrail')
    assert p.locator('.rvHeadlineTrail li').count()==4
    assert p.evaluate("QCWorld.has('leadType')")
    assert p.is_visible('.rvFollow [data-go=relay]')

def doorway(p):
    t=arrive(p,7,'kiosk')
    spot(p,'vendor');tap(p,'pickNews')
    assert p.evaluate("QCWorld.has('newsCut')")
    spot(p,'exit');scene(p,'press')
    spot(p,'source');tap(p,'fileNews')
    assert p.evaluate('S.river.flags.shelfB4')
    tap(p,'page:source');t.route('source')
    assert not t.active('fold')
    tap(p,'walk:press')
    spot(p,'exit');scene(p,'editor')
    spot(p,'phone');tap(p,'page:relay')
    t.route('relay')
    assert not t.active('number') and not t.active('consent')

if __name__=='__main__':
    for name in sys.argv[1:] or ['doorway','trace']:
        with game(1366,768,story=name!='doorway') as p:
            globals()[name](p)
            print(name,'PASS',flush=True)
