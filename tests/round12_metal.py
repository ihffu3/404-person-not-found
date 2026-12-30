"""先自己拿走一枚字，再压印核对。试排时不替读者点出缺了谁。"""
from play import browser_pool,game,Player,wait_read
from refit_proof import web,visit


def lay(t):
    p=t.p
    web(t)
    visit(t,'seek')
    visit(t,'print')
    t.key('details[data-expand=print] > summary','Enter')
    wait_read(p,'S.story.sawFullTitle===true')
    t.cmd('original','print')
    t.evidence('print','seek')
    t.cmd('inqSkipTime')
    t.route('proof')


def verify(t):
    p=t.p
    lay(t)
    original='找拍黄雨衣的姑娘'
    for i in [0,2,3,4,6,7,5]:
        t.cmd('erase',i)
        s=p.inner_text('#rvReading')
        assert original[:i]+original[i+1:] in s and '「拍」' not in s and '还在' not in s,s
        assert not p.locator('.rvWaste').count() and not t.active('proof')
    t.click('[data-w=impress]')
    assert not t.active('proof') and '仍有出入' in p.inner_text('.rvWaste')
    t.cmd('erase',1)
    assert '找黄雨衣的姑娘' in p.inner_text('#rvReading') and not t.active('proof')
    t.click('[data-w=impress]')
    assert t.active('proof') and '镜头后面的人' in p.inner_text('.rvType')
    assert p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for w,h in [(1280,720),(390,844)]:
            with game(w,h) as p:
                verify(Player(p))
                print('PASS',w,flush=True)
