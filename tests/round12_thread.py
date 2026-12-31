"""追问后回小屋，记得摊开的回复。短帖不给末句单开一个按钮。"""
import sys
from play import Player,game,browser_pool
from refit_parcel import view,visit
from round11_routes import arrive
from dawn_retake import dispatch


def letters(t):
    p=t.p
    view(p,at='huthalf')
    t.key('.qr-menu > summary','Enter')
    t.cmd('greet','huthalf')
    p.fill('#greetingText','门口捡到一颗星。')
    t.click('#postForm [type=submit]')
    assert p.is_visible('.qr-talk:not([open])')
    t.key('.qr-talk > summary','Enter')
    assert p.is_visible('.qr-talk[open] .reply')
    t.enter('postCheck','huthalf')
    t.route('mailbox')
    t.click('[data-post-door][data-go=huthalf]')
    t.route('huthalf')


def house(p):
    t=Player(p)
    letters(t)
    assert p.is_visible('.qr-talk[open] .reply') and p.is_visible('.postNote')
    assert p.evaluate("checkState(S)&&here().open.includes('reading/talk')")
    t.key('.qr-talk > summary','Enter')
    t.enter('postAsk','huthalf')
    t.enter('postCheck','huthalf')
    t.click('[data-post-door][data-go=huthalf]')
    assert not p.is_visible('.qr-talk[open] .reply')
    assert p.evaluate('S.tasks.bell.huthalf.stage===4&&checkState(S)')


def short(p):
    view(p,at='jziSeat')
    for k in ['jziSeat','retire','frqCut']:
        visit(p,k)
        if k=='frqCut':
            p.locator('.qr-readon').press('Enter')
            assert p.is_visible('.qr-later')
        else:
            assert not p.locator('.qr-readon').count(),k
        assert p.inner_text('.lead .quote-text')==p.evaluate('k=>P[k].text',k)
        assert p.evaluate('paper.scrollWidth<=paper.clientWidth+1')


def notice(p):
    t=Player(p)
    arrive(t)
    t.link('missing','.rvYearsLead ')
    step=p.locator('.rvLostHome [data-go=migrate]')
    assert '查收信办法' in step.inner_text(),step.inner_text()
    assert not p.evaluate('S.river.flags.renewed')
    step.press('Enter')
    assert p.is_visible('.rvYearsLead [data-w=years]')
    assert not p.evaluate('S.river.flags.renewed')


def box(p):
    dispatch(p)
    words=p.inner_text('#inside .rvReelNote')
    assert '长椅' in words and '2008' in words and '2009' in words
    assert '2010' in p.inner_text('#inside .rvCarbon')


if __name__=='__main__':
    with browser_pool():
        for case in sys.argv[1:] or ['short','house','notice','box']:
            for w,h in [(1366,768),(390,844)]:
                with game(w,h,story=True,reduced_motion='reduce') as p:
                    globals()[case](p)
                    print('PASS',case,w,flush=True)
