"""从校对席试拆两封样件。试拆不签收、不切换决定，也不把私人联印到游客页。"""
import sys
from play import Player,game,browser_pool
from refit_ending import old_copy
from round9_post import draft


def prepare(t,m='h'):
    old_copy(t)
    t.enter('public','c')
    t.enter('envelope',m)


def decision(p):
    return p.evaluate("""()=>JSON.stringify([S.story,S.ending,S.tasks.edition,S.tasks.dawn,S.clues,S.read,S.mail,S.ink])""")


def inspect(p):
    t=Player(p)
    old_copy(t)
    assert p.locator('[data-act=edPacket]').count()==1 and p.locator('[data-act=edPacket]').is_enabled()
    before=decision(p)
    t.enter('edPacket')
    t.enter('edSwap','h')
    t.enter('edSlip')
    assert '只有通知' in p.inner_text('#edUnfold')
    t.enter('close')
    assert decision(p)==before
    t.enter('envelope','h')
    assert p.locator('[data-act=preview]').is_disabled()
    saved=decision(p)
    t.enter('edPacket')
    for k in ['h','s','h']:
        tab=p.locator(f'[data-act=edSwap][data-val="{k}"]')
        if tab.get_attribute('aria-pressed')!='true':tab.press('Enter')
        assert tab.get_attribute('aria-pressed')=='true'
        assert p.is_visible('.ed-packet canvas') and not p.locator('#inside [data-act=seal]').count()
        assert not p.locator('.ed-packet [data-act=edSlip][aria-expanded=true]').count()
        t.enter('edSlip')
        s=p.inner_text('.ed-packet')
        assert '暂时打不开' not in p.locator('#insideToast').text_content()
        assert ('取件日' in s and '旧船票' in s)==(k=='h'),s
        assert ('七秒副本' in s)==(k=='s'),s
        assert p.evaluate("""()=>[dlg,ins,...ins.querySelectorAll('button,.ed-packet,.ed-packet p')].every(n=>n.scrollWidth<=n.clientWidth+2)""")
        assert decision(p)==saved and p.evaluate('checkState(S)')
        p.locator('.ed-packet [data-act=edSlip]').press('Space')
        assert p.locator('.ed-packet [aria-expanded=false]').count()==1
    t.enter('close')
    assert decision(p)==saved and p.locator('[data-act=preview]').is_disabled()
    t.enter('public','x')
    t.enter('edSample')
    assert not p.locator('.ed-packet,[data-act=edSlip]').count() and '旧船票' not in p.inner_text('#inside')
    t.enter('close')
    for k in ['h','s']:
        if p.evaluate('S.story.envelope')!=k:t.enter('envelope',k)
        t.enter('preview')
        assert p.locator('.ed-preview').get_attribute('data-draft')=='x'+k
        assert ('取件' in p.inner_text('.ed-private'))==(k=='h')
        assert '船票' not in p.inner_text('.publicSample')
        t.cmd('close')
    assert p.evaluate('!S.ending&&checkState(S)')


def request(p):
    draft(p)
    for key in ['lens','prints']:
        Player(p).world('ask:'+key)
        note=p.evaluate("Q.replyBody()")
        assert '先替我收着也行' not in note
        assert '两种' in note and '先替我收着' in note and '别再登照片' in note
        assert '等我敢听了，就带着票回北栈' in note and '只寄给我。我想随身带着。' in note


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['request','inspect']:
            for w,h in ([(1366,768)] if k=='request' else [(1366,768),(1152,720),(390,844),(320,676)]):
                with game(w,h,pure=k=='inspect',story=k=='request',reduced_motion='reduce') as p:
                    globals()[k](p)
                    print('PASS',k,w,flush=True)
