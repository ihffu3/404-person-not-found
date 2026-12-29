"""第一次封版前可以在公开两版之间翻看。同一版号改旧剪报，也能查回启事。"""
import sys
from play import game,Player,browser_pool
from refit_ending import old_copy,public_text


def compare(p,branch):
    first=branch[0]
    t=Player(p)
    old_copy(t,False)
    if branch=='phone':
        p.evaluate("S.size=2;refresh()")
        first='x'
    elif branch=='new':
        p.evaluate("S.mail.unshift('checked');stampMail('checked');refresh()")
        first='c'
    assert ('来电' if branch=='new' else '老贺') in p.inner_text('#strip-x')
    t.enter('public',first)
    if len(branch)==2:t.enter('envelope',branch[1])
    read=lambda:p.evaluate("""()=>JSON.stringify([S.story,S.ending,S.mail,S.read,S.visited,S.tasks,S.clues,before])""")
    original=read()
    t.enter('edSample')
    seen={}
    for n,k in enumerate([first,'x' if first=='c' else 'c',first]):
        if n:t.enter('edTrial',k)
        assert read()==original
        selection=p.locator('#inside .ed-turn [aria-pressed=true]')
        assert selection.count()==1 and selection.get_attribute('data-val')==k
        if n:assert selection.evaluate('n=>n===document.activeElement')
        assert p.locator('#inside .ed-private,#inside [data-act=seal]').count()==0
        public_text(p.inner_text('#inside'),k)
        seen[k]=p.inner_text('.publicSample')
        assert p.locator('#popup').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        if k=='c':
            assert not p.locator('[data-weather-column]').count()
            assert '3716' not in p.inner_text('#inside')
            t.key('.ed-lookup summary','Enter')
            assert p.evaluate("R.source.detail.split('来处　')[1]") in p.inner_text('.ed-lookup')
            assert '图注撤回' in p.inner_text('.ed-lookup') and p.locator('.ed-lookup canvas').is_visible()
            public_text(p.inner_text('#inside'),k)
            assert p.locator('#popup').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        else:
            assert not p.locator('.ed-lookup').count()
            assert not any(k in p.inner_text('#inside') for k in ('B4','北栈','3716'))
            if not p.locator('.weather-column').evaluate('n=>n.open'):t.key('.weather-column summary','Enter')
            t.key('.weather-column input[type=range]','ArrowRight')
            t.key('.weather-column input[type=checkbox]','Space')
            assert p.locator('.weather-column input[type=checkbox]').is_checked()
        assert read()==original
    t.enter('edTrial','x' if first=='c' else 'c')
    t.enter('close')
    assert read()==original
    assert p.locator('.rvStrip[data-act=public][aria-pressed=true]').get_attribute('data-val')==first
    if len(branch)==2:
        t.enter('preview')
        assert p.locator('.rvLastProof').get_attribute('data-draft')==branch
        assert seen[first] in p.inner_text('.publicSample')
        assert not p.locator('.ed-lookup,.ed-turn').count()
    else:assert p.locator('[data-act=preview]').is_disabled()
    assert p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['cs','xh','xs','ch','phone','new']:
            w,h={'phone':(320,675),'xh':(390,844),'ch':(820,1180)}.get(k,(1366,768))
            with game(w,h,reduced_motion='reduce',has_touch=w<1000,is_mobile=w<1000) as p:
                p.set_default_timeout(4700)
                compare(p,k)
                print(k,'OK')
