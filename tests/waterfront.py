"""江面和西巷。走路、取物、反悔、回电脑。"""
from play import game,Player
from river import spot,tap,scene
from pictures import simple
import sys

def arrive(p,n,name):
    t=simple(p);t.cmd('start');tap(p,'places')
    spot(p,'d'+str(n));tap(p,'walk:'+name);scene(p,name)
    return t

def pier(p):
    t=arrive(p,4,'studio')
    spot(p,'tape');tap(p,'page:register');t.route('register')
    assert not t.active('catalog')
    t.cmd('category','noise');t.link('blue');t.cmd('optCheck')
    assert not t.active('catalog')
    tap(p,'reel:1');tap(p,'index:2');tap(p,'fileTape')
    assert t.active('catalog') and not t.active('terms')
    tap(p,'walk:studio');scene(p,'studio')
    spot(p,'tape');tap(p,'drawTape')
    assert p.evaluate('S.river.flags.onDesk')
    assert not t.active('consent') and p.evaluate('Q.recoveredCues().length===0')
    tap(p,'seek:deck');tap(p,'page:deck');t.route('deck')

def night(p):
    arrive(p,4,'bank')
    spot(p,'lamp');tap(p,'rollShade')
    assert p.evaluate("QCWorld.has('shade')")
    spot(p,'moon');tap(p,'screenMoon')
    assert p.evaluate("S.river.flags.moonShade")
    p.reload();scene(p,'bank')
    spot(p,'fly');tap(p,'resume')
    spot(p,'exit');scene(p,'bridge')
    spot(p,'wind');tap(p,'streamer')
    spot(p,'ktf');tap(p,'resume')
    spot(p,'post');tap(p,'work:pcd')
    Player(p).route('pcdPost')

def films(p):
    arrive(p,5,'screen')
    spot(p,'vendor');tap(p,'stub')
    spot(p,'mth');tap(p,'raiseStub')
    assert p.evaluate('S.river.flags.wings')
    tap(p,'resume');p.reload();scene(p,'screen')
    spot(p,'exit');scene(p,'booth')
    spot(p,'reel');tap(p,'thread:0')
    assert not p.evaluate("S.river.flags.leader")
    tap(p,'thread:1');assert p.evaluate("S.river.flags.leader")
    tap(p,'page:print');Player(p).route('print')
    assert not Player(p).active('print')

if __name__=='__main__':
    for name in sys.argv[1:] or ['pier','night','films']:
        with game(1366,768) as p:
            globals()[name](p)
            print(name,'PASS',flush=True)
