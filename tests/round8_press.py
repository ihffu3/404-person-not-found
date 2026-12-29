"""找到两份原文后直接核对图注，保留手选材料和先前的摆法。"""
import sys
from play import game, browser_pool, Player
from dawn_press import visit, fit


def pair(t,marked=False):
    p=t.p
    if marked:
        visit(t,'copies')
        t.enter('typo','reprint')
        assert not p.is_visible('[data-act=fold]') and not p.is_visible('#popup')
        t.link('source','.proof-scrap ')
    else:
        visit(t,'reprint')
        t.link('source','.proof-source ')
    if marked:
        t.link('copies','.proof-source ')
        assert not p.is_visible('[data-act=fold]')
        t.link('reprint','.proof-scrap ')
    t.link('copies','.proof-source ')
    assert not p.is_visible('#popup') and not t.active('fold')
    fit(p,'#paper')
    t.enter('fold')
    assert p.is_visible('.proof-words') and not p.is_visible('.inq-deck'),'应当直接核对两份找到的原文'
    assert not p.is_visible('.inq-sort') and not t.active('fold')
    assert p.evaluate("checkState(S)&&!S.tasks.inquiry.press.slid")
    assert '疑似' in p.inner_text('.proof-words')
    assert p.is_visible('[data-act=inqPrevious]')
    fit(p,'#inside')


def manual(t):
    p=t.p
    pair(t,True)
    t.enter('inqPrevious')
    assert p.is_visible('.inq-deck') and p.locator('.inq-card[aria-pressed=true]').count()==2
    t.enter('inqReset')
    t.enter('inqCard','copies-1')
    t.enter('close')
    p.reload()
    t.enter('fold')
    assert p.is_visible('.inq-deck')
    assert p.locator('.inq-card[aria-pressed=true]').get_attribute('data-val')=='copies-1'
    t.enter('inqCard','source')
    t.enter('inqCheck')
    assert '图注' in p.inner_text('#inqFeedback') and not t.active('fold')
    t.enter('inqCard','copies-1')
    t.enter('inqCard','reprint')
    t.enter('inqCheck')
    assert p.is_visible('.proof-words')
    assert p.evaluate('checkState(S)')


def resume(t):
    p=t.p
    pair(t)
    t.enter('inqSlide')
    t.enter('inqSort','0:reprint')
    t.enter('inqSort','1:source')
    t.enter('close')
    p.reload()
    t.enter('fold')
    assert p.evaluate("S.tasks.inquiry.press.paths.join(',')==='reprint,source,'")
    t.enter('inqSort','2:other')
    t.enter('inqCheck')
    assert not t.active('fold') and '中间' in p.inner_text('#inqFeedback')
    t.enter('inqSort','1:unknown')
    t.enter('inqCheck')
    assert t.active('fold') and p.evaluate('checkState(S)')


if __name__=='__main__':
    cases={'press':(1366,768,resume),'desk':(1024,768,manual),'tiny':(320,690,pair),'mobile':(390,844,manual)}
    with browser_pool():
        for name in sys.argv[1:] or cases:
            w,h,fn=cases[name]
            with game(w,h,reduced_motion='reduce',has_touch=w<500,is_mobile=w<500) as p:
                fn(Player(p))
            print(name,'PASS',flush=True)
