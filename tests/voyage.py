"""复原的渡轮与软木板。中断归来、无声、静态，船票的左右两端保留。"""
from play import game,Player
from river import tap,spot,scene
from places import start

def check(p):
    start(p);e=p.evaluate
    assert e('QCWorld.level()')==1
    spot(p,'stools');tap(p,'resume')
    assert e('QCWorld.level()')==1
    spot(p,'boat');tap(p,'walk:ferry');scene(p,'ferry')
    spot(p,'bell');tap(p,'seek:ticket')
    tap(p,'punchTicket')
    assert e('QCWorld.has("punched")')
    spot(p,'bell');tap(p,'castOff')
    assert e('S.river.flags.sailed')
    p.wait_for_timeout(1200);p.reload();scene(p,'ferry')
    assert e('QCWorld.env().crossing')>0
    spot(p,'bow');tap(p,'dockNow')
    assert e('QCWorld.env().crossing')==1
    spot(p,'pilot');tap(p,'resume')
    spot(p,'exit');tap(p,'walk:past');scene(p,'past')
    tap(p,'web');tap(p,'room');scene(p,'room')
    spot(p,'board');tap(p,'restoreView:0')
    assert '红票' in p.inner_text('#rvPanel')
    tap(p,'restoreView:1')
    assert '渡船' in p.inner_text('#rvPanel')
    assert not p.locator('[data-w="restoreView:6"]:enabled').count()
    tap(p,'past');scene(p,'past')
    assert e('S.side')=='L'

if __name__=='__main__':
    with game(story=True) as p:
        check(p);print('voyage PASS')
