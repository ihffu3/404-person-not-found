"""更正跟着原件走。错字、误传和整句仍可查，游客须先见勘误再查更正前的原句。"""
import sys
from play import game,Player,browser_pool
from refit_ending import old_copy
from refit_find import ask


def release(t,tag):
    old_copy(t)
    for k,v in [('public',tag[0]),('envelope',tag[1]),('preview',None),('seal',None)]:t.enter(k,v)
    t.route('correction')
    t.enter('guestSearch')


def check(p,tag):
    t=Player(p)
    release(t,tag)
    changed=tag.startswith('c')
    for word in ['北浅','失踪','北浅候船室外','疑似','身穿黄雨衣','北栈 黄雨衣']:
        ask(p,word)
        if word=='北浅':
            assert p.locator('.hit-link').filter(has_text='北浅牌鱼竿').count()
            p.reload()
        for key in ('source','reprint'):
            row=p.locator(f'[data-find-id={key}]')
            if not row.count() and key=='reprint' and word=='疑似':continue
            assert row.is_visible(),(word,key)
            line=row.locator('span').first.inner_text()
            if changed:
                assert '拍摄者' in line and '旧图注已撤回' in line,(key,line)
                assert not any(x in line for x in ('姑娘失踪','姑娘疑似失踪','毛豆','小名'))
                if word in ('北浅','疑似','失踪'):
                    assert word in row.locator('mark').all_inner_texts()
            else:assert '旧图注已撤回' not in line and '原刊已更正' not in row.inner_text()
            assert row.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        if changed and word=='北浅候船室外':
            p.locator('[data-find-id=reprint]').press('Enter')
            assert p.is_visible('.ed-crossref')
            assert '北浅候船室外' in p.inner_text('#r-reprint .quote-text mark')
            t.cmd('back')
            assert p.evaluate("document.activeElement.dataset.findId==='reprint'")
    assert p.evaluate("S.guest&&checkState(S)")


if __name__=='__main__':
    with browser_pool():
        for tag in sys.argv[1:] or ('cs','ch','xs','xh'):
            with game(*((1440,900) if tag.endswith('s') else (390,844)),pure=True) as p:
                p.set_default_timeout(6000)
                check(p,tag)
                print(tag,'PASS')
