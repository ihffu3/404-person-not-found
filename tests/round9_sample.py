"""透光板带回的旧照细节对得上玩家实取的像素。单独圈红票仍保留选片。"""
import sys
from play import Player,game,browser_pool
from dawn_light import table,spot
from round7_filing import check
from round9_ticket import table as negatives
from river import tap

SUBJECTS={'Boat':(215,80,'渡船'),'Stools':(299,110,'红凳'),'Coat':(343,86,'黄雨衣'),'Ticket':(233,140,'红票')}


def sample(p,keys):
    t=table(p)
    kept=None
    for k in keys:
        x,y,name=SUBJECTS[k]
        spot(p,x,y)
        t.click('#lightNew' if k=='Ticket' else '#lightOld')
        if k!='Ticket':
            kept=(name,p.locator('#lightOld canvas').evaluate('c=>c.toDataURL()'))
    t.link('ledger')
    tap(p,'replacement');t.enter('path',0)
    return t,kept


def test(p,keys):
    t,kept=sample(p,keys)
    for _ in range(2):
        check(p,bool(kept))
        chip=p.locator('.ticketPick .ticketSample')
        assert not p.evaluate("QCWorld.pickedPhoto()")
        if kept:
            assert chip.is_visible() and kept[0] in chip.inner_text()
            assert chip.locator('canvas').evaluate('c=>c.toDataURL()')==kept[1]
            assert kept[0] in p.evaluate("taskNote('deliverPhoto').note")
            assert p.locator('.ticketPick [data-issue=old]').is_visible()
        else:
            assert not chip.count()
            tap(p,'checkReprint')
            assert '右端' in p.inner_text('#ticketReply')
        p.reload()
    tap(p,'returnPhoto')
    assert p.evaluate("received('image')&&S.river.flags.returnedPhoto&&checkState(S)")
    assert not p.locator('.ticketSample').count()


def choice(p):
    t=Player(p)
    negatives(t)
    assert p.locator('#r-ledger [data-act=compare]').count()==1
    tap(p,'matchPrint:old')
    link=p.locator('.ticketAddress [data-act=compare]')
    assert link.is_visible()
    assert p.locator('#r-ledger [data-act=compare]').count()==1
    link.click()
    assert p.is_visible('#lightGlass')
    t.cmd('close');tap(p,'replacement');t.enter('path',0)
    check(p,True)
    assert not p.locator('.ticketSample').count()


if __name__=='__main__':
    cases=dict(desk=['Boat'],coat=['Coat'],mobile=['Boat','Stools','Ticket'],new=['Ticket'],picked=[])
    with browser_pool():
        for name in sys.argv[1:] or cases:
            small=name in ('mobile','new')
            with game(390 if small else 1366,844 if small else 768,story=True,has_touch=small,is_mobile=small,reduced_motion='reduce') as p:
                p.set_default_timeout(5400)
                if cases[name]:test(p,cases[name])
                else:choice(p)
                print(name,'ok')
