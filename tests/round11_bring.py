"""带回家的纸船，和暂时还在金婆婆手里的草蚂蚱。"""
import sys
from play import game,browser_pool
from dawn_onshore import start,on_board,spot,tap,panel,scene
from dawn_residents import go,clock,offers,words


def straw(p):
    go(p,'marsh');clock(p,'morning')
    spot(p,'castReed')
    offers(p).first.click();tap(p,'resume')
    go(p,'bridge');clock(p,'dusk')
    spot(p,'castReed');offers(p).first.click()
    for i in range(2):
        reply=words(p)
        assert '西堤街口' in reply and '我' in reply and '入夜' in reply,reply
        tap(p,'resume')
        if not i:
            p.reload();scene(p,'bridge')
            spot(p,'castReed')
    go(p,'street');clock(p,'night')
    spot(p,'castReed');offers(p).first.click()
    assert '坐稳' in words(p) and p.evaluate('checkState(S)')


def boat(p):
    start(p)
    on_board(p)
    spot(p,'bench')
    tap(p,'paperBoat')
    cue=p.inner_text('#rvCaption')
    assert '阁楼' in cue and '窗台' in cue,cue
    p.reload();scene(p,'ferry')
    spot(p,'bench')
    line=panel(p)
    assert '阁楼' in line and '窗台' in line and '等你把船折完' not in line,line
    assert p.evaluate("QCWorld.has('letterboat')&&!QCWorld.boatParked()&&checkState(S)")


if __name__=='__main__':
    with browser_pool():
        for k,w in [('straw',390),('boat',1366)]:
            if len(sys.argv)>1 and k not in sys.argv[1:]:continue
            with game(w,826,story=k=='boat',pure=False,reduced_motion='reduce') as p:
                globals()[k](p)
                print('PASS',k,flush=True)
