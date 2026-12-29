"""在 3716 的续挂楼层点会员号，能直接翻原楼卡，回执本身不能代替它。"""
from play import Player,browser_pool,game
from refit_parcel import visit, view
from dawn_members import check_text
import sys


def card(p,year):
    t=Player(p)
    view(p,full=True,at='seek')
    t.enter('member','renew-'+year)
    note=p.inner_text('#inside')
    assert '续挂回执' in note and '首帖' in note and '还找。' in note,note
    assert p.locator('#inside .rvPunch').inner_text().replace('\n','')=='05173'
    assert year in note and not t.active('memberSeek') and not t.active('number')
    assert not p.evaluate('S.river.flags.renewed || S.clues.only || S.clues.consent')
    assert not p.is_visible('#inside [data-go="claim-1"]')
    assert p.evaluate('ins.scrollWidth<=ins.clientWidth+1')
    t.key('#inside [data-go="seek"][data-member-card="seek"]','Enter')
    assert t.active('memberSeek') and not t.active('number')
    assert p.evaluate("ins.innerText.includes(R.seek.text)")
    assert p.is_visible('#inside [data-go=missing]')
    t.enter('close')
    assert p.evaluate("document.activeElement.dataset.val==='seek'")
    t.enter('member','renew-'+year)
    assert not p.is_visible('#inside [data-go=seek]')
    assert '续挂回执' in p.inner_text('#inside')
    t.link('errata')
    t.enter('member','errata')
    t.enter('match')
    check_text(p,'errata')
    t.world('idPress')
    assert t.active('number') and not p.evaluate('S.river.flags.renewed || received("request")')
    visit(p,'seek')
    t.enter('member','renew-'+year)
    assert '已核' in p.inner_text('#inside') and not p.is_visible('#inside [data-member-card=seek]')
    assert p.evaluate("checkState(S)")


if __name__=='__main__':
    cases={'desk':(1200,880,'2023'),'tiny':(320,675,'2013'),'tablet':(820,1180,'2009')}
    with browser_pool():
        for name in sys.argv[1:] or cases:
            w,h,year=cases[name]
            with game(w,h,story=True,reduced_motion='reduce',has_touch=w<900,is_mobile=w<900) as p:
                card(p,year)
            print(name,year,'PASS',flush=True)
