"""雨兜在同一回合切换键鼠、触控及缩放后仍能准确接球与喂食。"""
from play import game,Player


def ready(t):
    t.url(t.p.evaluate("address('pktPlay')"))
    for name,index in [('Disk',2),('Read',None),('Open',None)]:
        t.cmd('pkt'+name,index)


def playball(t):
    ready(t)
    p=t.p
    t.cmd('pktCare',1)
    p.keyboard.press('ArrowLeft')
    assert p.evaluate('S.tasks.pkt.pos===0')
    p.keyboard.press('Space')
    assert p.evaluate('S.tasks.pkt.score[1]===1'),p.evaluate("document.activeElement.outerHTML.slice(0,120)")
    t.cmd('pktCare',1)
    t.cmd('pktStep',1)
    p.keyboard.press('ArrowRight')
    t.click('.pkt-pad small')
    before=p.evaluate('paper.scrollTop')
    p.keyboard.press('Space')
    assert p.evaluate('S.tasks.pkt.score[1]===2'),before
    assert p.evaluate("document.activeElement.dataset.act==='pktCare'")
    t.enter('pktCare',2)
    assert p.evaluate('S.tasks.pkt.mode===2')


def meals(t,touch=False):
    ready(t)
    p=t.p
    def xy(x,y):
        cv=p.locator('[data-pkt=window]')
        cv.scroll_into_view_if_needed()
        box=cv.bounding_box()
        return box['x']+box['width']*x/304,box['y']+box['height']*y/168
    def drag(x,y):
        p.mouse.move(*xy(x,140))
        p.mouse.down()
        p.mouse.move(*xy(*y),steps=6)
        assert p.locator('.pkt-morsel').count()==1
        p.mouse.up()
        assert not p.locator('.pkt-morsel').count()
    t.cmd('pktCare',0)
    drag(89,(32,42))
    assert p.evaluate("S.tasks.pkt.score[0]===0 && S.tasks.pkt.hint!== 'dish'")
    drag(89,(152,86))
    assert p.evaluate("S.tasks.pkt.score[0]===1")
    t.cmd('pktCare',0)
    point=p.touchscreen.tap if touch else p.mouse.click
    point(*xy(152,92))
    assert p.evaluate("S.tasks.pkt.score[0]===1 && S.tasks.pkt.mode===0")
    point(*xy(215,140))
    assert p.evaluate("S.tasks.pkt.hint==='dish'")
    point(*xy(152,140))
    assert p.evaluate("S.tasks.pkt.score[0]===2")
    p.reload()
    assert p.evaluate("S.tasks.pkt.score[0]===2")


if __name__=='__main__':
    for mobile in (False,True):
        for check in (playball,meals):
            with game(390 if mobile else 1366,844 if mobile else 768,has_touch=mobile) as p:
                if check==meals:meals(Player(p),mobile)
                else:check(Player(p))
            print(check.__name__,mobile,'ok',flush=True)
