"""公交与旧站共用行程，现场试过两次误车和双程票。"""
from play import game,Player
from river import tap,spot,scene
from waterfront import arrive
import sys

def road(p):
    t=arrive(p,8,'street')
    spot(p,'child');tap(p,'paperSail')
    assert p.evaluate('S.river.flags.sailingPaper')
    spot(p,'photo');tap(p,'walk:darkroom')
    scene(p,'darkroom')
    spot(p,'exit');tap(p,'walk:street')
    spot(p,'cart');tap(p,'walk:rink')
    scene(p,'rink')
    spot(p,'locker');tap(p,'skateShoes')
    spot(p,'rsk');tap(p,'game:rsk')
    t.route('rskRink')

def coach(p,t=None):
    if t is None:
        t=arrive(p,8,'bus')
    else:
        t.cmd('start');tap(p,'places');spot(p,'d8');tap(p,'walk:bus');scene(p,'bus')
    e=p.evaluate
    spot(p,'sign');tap(p,'seek:bus')
    tap(p,'busBoard:1');scene(p,'carriage')
    assert e('S.tasks.bus.stage')==1
    spot(p,'bell');tap(p,'busNext')
    tap(p,'busStay')
    assert '收车' in p.inner_text('#rvPanel')
    tap(p,'busWalk:4')
    assert e('S.river.flags.busLeg')==3
    assert '迟了' in p.inner_text('#rvPanel')
    tap(p,'busReset');scene(p,'bus')
    assert e('S.tasks.bus.stamps')==0
    spot(p,'bus');tap(p,'busBoard:0')
    spot(p,'driver');tap(p,'busNext');tap(p,'busWalk:9')
    tap(p,'busAgain')
    tap(p,'busWalk:4');tap(p,'busNext')
    assert e('S.tasks.bus.stage')==4
    spot(p,'seat');tap(p,'busSide:1')
    assert e('S.river.flags.busLeg')==2
    p.reload();scene(p,'carriage')
    spot(p,'seat');tap(p,'busSide:0')
    assert e('S.river.flags.busLeg')==1
    spot(p,'seat');tap(p,'catchHorse')
    assert e('S.river.flags.sawHorse')
    tap(p,'busNext')
    assert e('S.tasks.bus.stamps')==1
    tap(p,'busReturn');tap(p,'busBoard:0')
    spot(p,'seat');tap(p,'busSide:1')
    assert e('S.river.flags.busLeg')==1
    spot(p,'bell');tap(p,'busNext');tap(p,'busWalk:4');tap(p,'busNext')
    spot(p,'bell');tap(p,'busNext')
    assert e('S.tasks.bus.stamps')==3
    assert e('QCWorld.has("horsePass")')
    tap(p,'game:bus');t.route('busRide');p.reload()
    assert '双程' in p.inner_text('#paper')
    assert e("!!Q.atlasEntries().find(v=>v.key==='bus').echo")
    assert e("Q.hasEcho('busNight')")

if __name__=='__main__':
    for name in sys.argv[1:] or ['road','coach']:
        with game(1366,768) as p:
            globals()[name](p)
            print(name,'PASS',flush=True)
