"""先去两张会员卡的玩家不一定见过代转单。会员卡和凭据都按来路指引。"""
from play import Player,game,browser_pool
from refit_parcel import view,visit
import sys


def check(t,card):
    p=t.p
    view(p,at=card)
    t.cmd('member',card)
    t.link('seek','.rvReader ');t.cmd('member','seek')
    assert not p.evaluate("hasRead('relay')")
    assert p.is_visible('.rvReader [data-act=match]')
    link=p.locator('.rvReader [data-go=relay]')
    assert '回代转单' not in link.inner_text(),p.inner_text('.rvReader')
    t.cmd('close')
    visit(p,card)
    s=p.locator('#r-'+card+' [data-go=relay]:visible')
    if s.count():assert '回代转单' not in s.first.inner_text()
    t.cmd('member',card)
    t.link('relay','.rvReader ');t.route('relay')
    visit(p,card)
    t.cmd('member',card)
    assert '回代转单' in p.inner_text('.rvReader')
    assert p.evaluate("!S.clues.number&&checkState(S)")


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ('claim-1','errata'):
            with game(1366,768,story=True,reduced_motion='reduce') as p:
                check(Player(p),k);print('PASS',k,flush=True)
