"""「每次都一样」与十五张底单并列。先敲门和先查公告都行。"""
import sys
from play import game,browser_pool,Player
from refit_parcel import view,shot
from river import tap
from refit_find import ask


def through(t):
    p=t.p
    view(p,at='seek')
    t.cmd('only')
    assert p.locator('.qr-stamp').count()==15


def chance(t,mode):
    p=t.p
    through(t)
    row=p.locator('.rvYearsLead')
    assert row.locator('button:visible').first.get_attribute('data-go')=='missing'
    assert not p.locator('.qr-caption [data-go=rules]').count()
    t.link('rules','.rvYearsLead ')
    assert '论坛信箱' not in p.inner_text('#r-rules')
    assert p.is_visible('.rvYearsLead [data-go=missing].primary')
    if mode=='door':
        t.link('missing','.rvYearsLead ')
        assert p.evaluate('Q.knowsDoor()') and '404' in p.inner_text('.rvLostHome')
        t.link('migrate','.rvLostHome ')
        assert '关了小屋' in p.inner_text('#r-migrate')
        assert '看到的都是同一张 404' in p.inner_text('#r-migrate')
        return
    tap(p,'years');tap(p,'year:2015');tap(p,'year:2021')
    assert not p.evaluate('Q.knowsDoor()')
    shot(p,'choices')
    assert p.locator('.rvYears [data-w="trail:missing"].primary').is_visible()
    tap(p,'trail:migrate')
    if mode=='lookup':
        ask(p,'未迁移')
        p.locator('[data-find-id=migrate]').first.click()
        assert p.locator('#r-migrate [data-expand=oldAddresses] mark').first.is_visible()
        return
    assert '论坛会员号和信箱照旧' in p.inner_text('#r-migrate')
    assert '关了小屋' not in p.inner_text('#r-migrate')
    fold=p.locator('#r-migrate [data-expand=oldAddresses]')
    assert fold.is_visible()
    fold.locator('summary').first.press('Enter')
    assert '404' not in fold.inner_text() and '关了小屋' not in fold.inner_text()
    assert p.locator('#r-migrate [data-go=missing]:visible').count()==1
    p.evaluate("clip('migrate');album()")
    assert '404' not in p.inner_text('#inside')
    t.cmd('close')
    fold.locator('[data-expand=addressRules] summary').press('Enter')
    assert '关了小屋' in fold.inner_text() and '404' in fold.inner_text()
    tap(p,'years');tap(p,'renew:active')
    assert p.evaluate('!Q.knowsDoor()&&S.river.flags.renewed&&checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for mode in sys.argv[1:] or ('door','early','lookup'):
            with game(*( (1366,768) if mode=='early' else (390,844) ),story=True,reduced_motion='reduce') as p:
                p.set_default_timeout(5000)
                chance(Player(p),mode)
                print(mode,'OK')
