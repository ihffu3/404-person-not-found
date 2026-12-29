"""在街上遇见桂姨，也可还碗。系绳、翻茶缸和还碗各算各的。"""
from round9_bowl import meal
from play import game,browser_pool,Player
from river import scene,spot,tap
from dawn_residents import clock,go
import sys


def meet(t,place,hour,helped=False):
    p=t.p
    meal(t)
    tap(p,'walk:market')
    scene(p,'market')
    if place!='market':go(p,place)
    if p.evaluate("QCWorld.env().phase")!=hour:clock(p,hour)
    spot(p,'castTea')
    if helped:tap(p,'neighbor:castTea:0')


def tea(p,place,hour):
    meet(Player(p),place,hour,place=='bank')
    assert p.is_visible('#rvPanel [data-w=giveBowl]')
    before=p.evaluate("[S.river.flags.castTea,S.story,S.tasks.ndl,S.river.flags.usedCoupon]")
    tap(p,'giveBowl')
    assert '桂姨' in p.inner_text('#rvTitle') and '薄荷' in p.inner_text('#rvPanel')
    assert p.is_visible('#rvPanel .rvSupper')
    if place!='market':
        assert '南门蓝棚' not in p.inner_text('#rvTitle')
        assert not p.locator('#rvPanel [data-w=cashSoup],#rvPanel [data-w="game:ndl"]').count()
    assert p.evaluate("S.river.flags.bowlHome&&!QCWorld.bowlDue()&&!QCWorld.inventory().includes('broth')&&checkState(S)")
    assert p.evaluate("[S.river.flags.castTea,S.story,S.tasks.ndl,S.river.flags.usedCoupon]")==before
    tap(p,'resume')
    p.reload()
    spot(p,'castTea')
    assert not p.is_visible('#rvPanel [data-w=giveBowl]')
    if place!='bank':
        tap(p,'neighbor:castTea:0')
        assert p.evaluate("S.river.flags.castTea>0&&S.river.flags.bowlHome&&checkState(S)")


if __name__=='__main__':
    with browser_pool():
        for place in sys.argv[1:] or ['market','rails','bank']:
            w,hour={'market':(390,'dusk'),'rails':(1366,'morning'),'bank':(820,'night')}[place]
            with game(w,844,has_touch=w<1000,is_mobile=w<1000,reduced_motion='reduce') as p:
                tea(p,place,hour)
                print(place,'OK',flush=True)
