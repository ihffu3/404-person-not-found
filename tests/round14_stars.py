"""图案沿线可逆。临时打开金圈从当前笔头带路，旧图、自由画和票根仍各自保留。"""
from play import Player,game,browser_pool
import sys

TAIL=[11,8,9,1,2,3,11,6,5,11]
HANDLE=[9,8,10,11,12,4,3,2,1]
SAIL=[1,10,2,3,10,12,7,9,1]


def new(t):
    t.url('dv.qc/shtRoof')
    t.route('shtRoof')
    p=t.p
    assert p.locator('[data-act=shtGuide]').get_attribute('aria-pressed')=='false'
    assert not p.locator('.sht-on,.sht-next').count()


def picture(p):
    t=Player(p)
    new(t)
    t.enter('shtNum',11)
    t.enter('shtNum',8)
    t.enter('shtNum',11)
    assert p.evaluate('S.tasks.sht.paths[0]')==[11,8]
    assert '下一颗是' not in p.inner_text('.sht-message')
    t.enter('shtGuide')
    assert p.locator('.sht-next').get_attribute('data-val')=='9'
    p.reload()
    assert p.locator('.sht-next').get_attribute('data-val')=='9'
    t.enter('shtGuide')
    t.enter('shtUndo')
    t.enter('shtUndo')
    for i,points in enumerate([TAIL,HANDLE,SAIL]):
        t.enter('shtPick',i)
        for n in points:t.enter('shtDot',n)
        assert p.evaluate('i=>S.tasks.sht.paths[i]',i)==points
        t.enter('shtRun')
        assert p.evaluate('i=>S.tasks.sht.lit[i]',i)
    p.reload()
    assert p.evaluate('S.tasks.sht.lit.every(Boolean)&&checkState(S)')
    t.enter('shtPick',0)
    assert p.evaluate('S.tasks.sht.paths[0]')==TAIL
    assert '再拉' in p.inner_text('[data-act=shtRun]')
    t.enter('shtPin')
    assert p.evaluate('S.wall==="sht"&&checkState(S)')


def old(p):
    t=Player(p)
    t.url('dv.qc/shtRoof')
    p.evaluate("""()=>{S.tasks.sht={i:0,paths:[[11,5,6],[1,12],[1,9],[]],guide:true,lit:[false,false,false]};persist()}""")
    p.reload()
    assert p.locator('.sht-next').get_attribute('data-val')=='11'
    t.enter('shtNum',11)
    assert p.evaluate('S.tasks.sht.paths.slice(0,3)')==[[11,5,6,11],[],[1,9]]
    for n in [3,2,1,9,8,11]:t.enter('shtNum',n)
    t.enter('shtRun')
    assert p.evaluate('S.tasks.sht.lit[0]&&checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for mode in sys.argv[1:] or ['picture','old']:
            for width in [390,1366]:
                with game(width,844,has_touch=width<=390,reduced_motion='reduce') as p:
                    globals()[mode](p)
                    print('PASS',mode,width,flush=True)
