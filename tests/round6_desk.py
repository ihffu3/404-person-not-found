"""封版前后的两种证据、送达范围和补读顺序。"""
import sys
from play import game,Player,browser_pool
from refit_ending import old_copy


def witness(t):
    p=t.p
    old_copy(t,False)
    quote='.rvStrip[data-val=x]'
    assert '电话号码' in p.inner_text(quote)
    assert '见着她' not in p.inner_text('#paper')
    p.evaluate("S.mail.unshift('checked');stampMail('checked');refresh()")
    assert '在哪儿能见着她' in p.inner_text(quote)
    assert not p.evaluate("S.read.includes('checked')||S.story.public||S.story.envelope")
    t.enter('mail','checked')
    assert '今年在哪儿能见着她' in p.inner_text('.mail-story')
    t.enter('close')
    t.enter('public','x')
    t.enter('envelope','h')
    t.enter('preview')
    assert '发到原信箱' in p.inner_text('.ed-private')
    assert '本人凭取件号' in p.inner_text('.ed-private')
    assert '已送达' not in p.inner_text('.ed-private')
    assert '原信箱' not in p.inner_text('.publicSample')
    t.enter('close')
    t.enter('envelope','s')
    t.enter('preview')
    assert '发到原信箱' not in p.inner_text('.ed-private')
    assert p.evaluate('!S.ending&&checkState(S)')


def stack(t,mail=False):
    p=t.p
    old_copy(t,False)
    p.evaluate("S.mail.unshift('checked');stampMail('checked');refresh()")
    t.enter('public','c');t.enter('envelope','h')
    t.enter('preview');t.enter('seal');t.world('leaveFilm')
    t.route('correction')
    assert p.evaluate("!S.read.includes('checked')&&!S.read.includes('ch')")
    if mail:
        t.cmd('letter',area='#tray ')
        assert p.evaluate("S.read.includes('ch')&&!S.read.includes('checked')")
        assert '到件通知' in p.inner_text('.ed-claim')
        assert '补读较早' in p.inner_text('#inside .splitfoot')
        t.cmd('letter',area='#inside ')
        assert p.evaluate("S.read.includes('checked')&&checkState(S)")
        return
    t.cmd('mail','ch',area='#paper ')
    t.cmd('close')
    t.cmd('dawnRead')
    t.cmd('close')
    assert p.evaluate("S.read.includes('dawnch')&&!S.read.includes('checked')")
    t.cmd('letter',area='#tray ')
    t.route('mailbox')
    assert not p.is_visible('#popup')
    assert '新信' in p.inner_text('.shelf [data-val=checked]')
    assert not p.evaluate("S.read.includes('checked')")
    write='等你下回再放一场。'
    t.url('u.wind/huthalf')
    t.cmd('greet','huthalf')
    p.fill('#greetingText',write)
    t.click('#postForm [type=submit]')
    t.cmd('letter',area='#tray ')
    t.route('mailbox')
    assert p.is_visible('.postRow[data-go=huthalf]')
    assert not p.is_visible('#popup') and not p.evaluate("S.read.includes('checked')")
    t.cmd('postBox',0)
    t.cmd('mail','checked')
    assert '排字工' in p.inner_text('.mail-story') and p.evaluate("S.read.includes('checked')&&checkState(S)")


if __name__=='__main__':
    cases=dict(witness=witness,first=lambda t:stack(t,True),later=stack)
    with browser_pool():
        for k in sys.argv[1:] or cases:
            with game(1280,720,reduced_motion='reduce') as p:
                cases[k](Player(p))
            print(k,'PASS',flush=True)
