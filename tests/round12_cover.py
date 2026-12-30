"""四份游客版仅给晚班图袋目录。独立的摄影版留底与校对席的原件照常可看。"""
import sys
from play import browser_pool, game, Player
from refit_ending import old_copy, seal


def check(t,tag):
    p=t.p
    old_copy(t)
    if tag:seal(t,tag,True)
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    assert p.evaluate('S.guest')
    t.url('paper.qc/offline')
    t.route('offline')
    assert not p.locator('#paper [data-act=zoom],#paper .ticketMedia,#paper [data-go=old],#paper [data-act=clip]').count(),tag
    content=p.locator('#paper').text_content()
    assert '公开页不附图' in content and '穿黄雨衣的人' not in content and '提供　逆光社' not in content,content[:190]
    assert p.evaluate("()=>{showZoom('old');return !dlg.open}")
    assert p.evaluate("""()=>{const rows=[...Q.searchRecords()].filter(r=>r.id==='offline')
        return rows.length===1&&rows[0].text.includes('公开页不附图')&&!rows[0].detail}""")
    p.evaluate("searchFor('晚班图袋')")
    hit=p.locator('#paper [data-find-id=offline]')
    assert hit.is_visible() and '公开页不附图' in hit.inner_text(),p.inner_text('#paper')[:330]
    hit.click()
    t.route('offline')
    assert '公开页不附图' in p.inner_text('#paper')
    assert p.evaluate("checkState(S)&&paper.scrollWidth<=paper.clientWidth+1")
    p.evaluate("go('quote')")
    t.route('quote')
    assert p.is_visible('#paper [data-act=zoom]')
    t.cmd('exitGuest')
    t.url('paper.qc/offline')
    assert p.is_visible('#r-offline [data-act=zoom]') and '两手扶着凳子' in p.inner_text('#paper')
    t.click('#r-offline [data-act=zoom]')
    assert p.is_visible('[data-photo-via=offline]') and p.evaluate('checkState(S)&&!S.guest')


if __name__=='__main__':
    with browser_pool():
        for tag in sys.argv[1:] or ['pre','cs','ch','xs','xh']:
            with game(390 if tag in ('ch','xh') else 1280,844) as p:
                check(Player(p),'' if tag=='pre' else tag)
                print('PASS',tag or 'pre',flush=True)
