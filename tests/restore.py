"""复原图可在 web 与阁楼内对照，原始时间、回退位置及未解锁内容保持不变。"""
from play import game,Player
from river import tap,spot,photos,scene
from projection import simple
from lastlight import picture
import sys


def first(p):
    t=Player(p)
    tap(p,'skip');photos(p)
    t.link('quote');t.cmd('compare')
    t.key('#wipe','Home');t.key('#wipe','End')
    t.cmd('pair');t.link('ledger')
    tap(p,'replacement');t.cmd('path',0)
    assert t.active('path') and not p.evaluate("received('image')")
    tap(p,'returnPhoto')
    assert p.evaluate("received('image') && S.river.flags.returnedPhoto")
    p.locator('#rvHarbour').click()
    assert p.is_visible('#rvPrior')
    assert p.evaluate('QCWorld.level()')==1
    t.key('#rvRestoreRange','Home')
    assert p.input_value('#rvRestoreRange')=='0'
    assert '2023' in p.inner_text('#rvChangeLine')
    t.key('#rvRestoreRange','End')
    assert '渡船' in p.inner_text('#rvChangeLine')
    assert picture(p,'#rvPrior')!=picture(p,'#rvPresent')
    assert not p.locator('#inside [data-w=listenDesk]').count()
    t.cmd('close');t.route('ledger')
    t.key('#rvHarbour','Enter')
    tap(p,'past');scene(p,'past')
    tap(p,'web');t.route('ledger')
    assert not p.is_visible('#popup')


def saved(p):
    simple(Player(p))
    t=Player(p);t.cmd('start');tap(p,'room')
    spot(p,'board')
    shots=set()
    previous=None
    for i in range(6):
        tap(p,'restoreView:'+str(i))
        assert p.locator('[data-w="restoreView:6"]').is_disabled()
        assert p.locator('.rvArchiveStrip [aria-pressed=true]').get_attribute('data-w')=='restoreView:'+str(i)
        pic=picture(p,'#rvPanel canvas')
        shots.add(pic)
        if i==0:
            previous=pic
            continue
        tap(p,'changes:'+str(i))
        assert picture(p,'#rvPresent')==pic
        assert picture(p,'#rvPrior')==previous
        previous=pic
        t.click('#rvPrevChange')
        assert p.input_value('#rvRestoreRange')=='0'
        t.click('#rvNextChange')
        assert p.input_value('#rvRestoreRange')=='100'
        p.keyboard.press('Escape')
        assert p.is_visible('#rvPanel')
        assert picture(p,'#rvPanel canvas')==pic
    assert len(shots)==6
    tap(p,'resume');scene(p,'room')


if __name__=='__main__':
    for name in sys.argv[1:] or ['first','saved']:
        with game(story=name=='first') as p:
            globals()[name](p)
            print(name,'PASS',flush=True)
