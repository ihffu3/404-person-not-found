"""主动把旧图拖进摄影帖的空位，交给向晚时只需确认；从透光板来仍保留两张。"""
import sys
from play import game, browser_pool, Player
from river import tap
from refit_ticket import begin, same_line, compare, fits


def check(p,chosen):
    t=Player(p)
    assert t.active('path') and not p.evaluate("received('image')||S.river.flags.returnedPhoto")
    panel=p.locator('.ticketPick')
    assert panel.is_visible() and '不会刊登' in panel.inner_text()
    assert '失踪' not in p.inner_text('#paper')
    rows=panel.locator('[data-issue]').evaluate_all('els=>els.map(el=>el.dataset.issue)')
    assert rows==(['old'] if chosen else ['old','now']),('交班选片不符',rows)
    assert ('哪张' not in panel.inner_text())==chosen
    assert ('哪张' not in p.evaluate("taskNote('deliverPhoto').note"))==chosen
    assert ('选照片' not in p.evaluate("QCWorld.material()[1]"))==chosen
    assert p.evaluate('checkState(S)')
    fits(p,'.ticketPick')
    fits(p,'#paper')


def matched(p,drag=False):
    begin(p,'L')
    t=Player(p)
    t.cmd('whole','photo');t.link('now','#r-photo ')
    t.link('ledger');t.link('offline','.ticketEmpty ');t.cmd('back')
    tap(p,'matchPrint:now')
    assert not t.active('compared') and '2023' in p.inner_text('#ticketReply')
    if drag:p.locator('[data-match-print=old]').drag_to(p.locator('[data-match-slot]'))
    else:tap(p,'matchPrint:old')
    assert t.active('compared') and not t.active('path')
    tap(p,'replacement')
    t.enter('path',1)
    assert not t.active('path')
    t.enter('path',0)
    check(p,True)
    assert p.is_visible('[data-w=returnPhoto]:focus')
    assert '晚报图袋' in p.inner_text('.ticketPick')
    assert '选照片' not in p.inner_text('#clip')
    p.reload()
    check(p,True)
    if drag:p.locator('[data-return-print]').drag_to(p.locator('[data-print-desk]'))
    else:p.locator('[data-w=returnPhoto]').press('Enter')
    assert p.evaluate("received('image')&&S.river.flags.returnedPhoto&&checkState(S)")
    assert '37□□' in p.inner_text('.ticketReview') and '晚报图袋' in p.inner_text('.ticketReview')


def overlay(p):
    begin(p);same_line(p);compare(p,'7 楼')
    t=Player(p)
    tap(p,'replacement');t.enter('path',0)
    check(p,False)
    tap(p,'checkReprint')
    assert '右端' in p.inner_text('#ticketReply')
    check(p,False)
    tap(p,'returnPhoto')
    assert p.evaluate("received('image')&&S.river.flags.returnedPhoto&&checkState(S)")


if __name__=='__main__':
    cases={'desktop':(1366,768,True),'narrow':(390,844,False),'small':(320,642,False),'light':(1024,768,False)}
    with browser_pool():
        for key in sys.argv[1:] or cases:
            w,h,drag=cases[key]
            with game(w,h,story=True,has_touch=w<600,is_mobile=w<600,reduced_motion='reduce') as p:
                if key=='light':overlay(p)
                else:matched(p,drag)
            print(key,'PASS',flush=True)
