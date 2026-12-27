"""最先知道的事应该能在现场用上。只在需要时出现新工具，保留越过教学的入口。"""
from play import game, Player
from river import full_web,photos,scene,spot,tap
def begin(p):
    t=Player(p);a=t.cmd
    tap(p,'skip');photos(p)
    assert not p.is_visible('#shortcuts')
    a('start')
    assert not p.is_visible('#drawer [data-w="places"]')
    assert p.is_visible('#drawer [data-w="tools"]')
    assert p.is_visible('#drawer [data-act=storage]')
    a('start');t.link('quote');a('compare')
    p.locator('#rvNow').click();p.locator('#rvThen').click()
    a('pair');t.link('ledger');tap(p,'replacement');a('path',0)
    assert not p.evaluate("received('image')")
    assert not p.is_visible('#shortcuts [data-go=start]')
    tap(p,'returnPhoto')
    t.link('topic');tap(p,'torn');a('close');a('back');t.route('ledger')
    assert p.is_visible('#rvHarbour canvas')
    assert p.is_visible('#shortcuts [data-go=start]')
    assert p.is_visible('#query')
    assert not p.is_visible('#r-ledger [data-go=stool]')
    assert p.is_visible('#r-ledger [data-w=openGate]')
    tap(p,'openGate');spot(p,'gate');tap(p,'bill');tap(p,'screening')
    t.route('show')
    assert '3716' in p.inner_text('.gate-paper') and p.is_visible('.gate-paper [data-go=seek]')
    assert not p.is_visible('.opt-map')
    a('start');assert p.is_visible('#drawer [data-w="places"]');tap(p,'places')
    scene(p,'city')
    tap(p,'room');scene(p,'room')
    assert not p.is_visible('[data-spot=drawer]')
    tap(p,'web');t.route('show')
    a('start');tap(p,'tools')
    assert p.is_visible('#shortcuts [data-go=start]')
    assert p.is_visible('#lookup')
    t.url('nav.qc/atlas');t.route('atlas')
    p.reload();t.route('atlas')

def old(p):
    full_web(p)
    t=Player(p)
    assert p.is_visible('#query')
    assert p.is_visible('#shortcuts [data-go=start]')
    t.cmd('start')
    assert not p.is_visible('#drawer [data-w=places]')
    tap(p,'simplify');p.reload()
    assert p.evaluate('QCWorld.classic() && Q.compactReading()')
    assert p.is_visible('#query') and p.is_visible('#memo')

if __name__=='__main__':
    for which in [begin,old]:
        with game(1366,768,story=True) as page:
            which(page)
            print('OK',which.__name__,flush=True)
