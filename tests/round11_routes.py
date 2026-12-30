"""续挂回执放回地址簿。试地址可以拖，也可按键。查门牌、读原始公告都可先行。"""
import sys
from play import game,browser_pool,Player
from round9_rack import through
from round9_ticket import touch
from round8_fish import center
from river import tap


def arrive(t):
    p=t.p
    through(t)
    if p.viewport_size["width"]==320:p.evaluate("S.size=2;refresh()")
    t.link('rules','.rvYearsLead ')
    tap(p,'years');tap(p,'year:2016');tap(p,'year:2023');tap(p,'trail:migrate')
    t.route('migrate')
    assert not p.evaluate('Q.knowsDoor()')
    assert not p.locator('#r-migrate details[data-expand=oldAddresses]').get_attribute('open')


def desk(t):
    arrive(t)
    p=t.p
    tap(p,'years')
    panel=p.locator('.rvYears')
    assert panel.locator('.rvAddressTag').is_visible()
    assert panel.locator('[data-w^="renew:"]').count()==3
    assert len(panel.locator('fieldset').inner_text().replace(' ','').strip())<=81
    assert not panel.locator('details.rvPostProof').evaluate('e=>e.open')
    assert not any(s in panel.inner_text() for s in ['论坛信箱单独保留','会员号和信箱照旧','原账号点过续挂'])
    assert p.evaluate("""()=>[...document.querySelectorAll('#inside,.rvYears,.rvAddressTag,.rvYears fieldset,.rvYears fieldset button')].every(el=>el.clientWidth+2>=el.scrollWidth)""")
    panel.locator('details.rvPostProof summary').press('Enter')
    assert '版规' in panel.inner_text() and '论坛会员号' in panel.inner_text()
    panel.locator('details.rvPostProof summary').press('Enter')
    return panel


def route(t,mode):
    p=t.p
    if mode=='door':
        arrive(t)
        key=p.locator('#r-migrate .rvYearsLead [data-go=missing]')
        assert key.is_visible()
        key.press('Enter')
        assert '404' in p.inner_text('.rvLostHome') and p.evaluate('Q.knowsDoor()')
        t.cmd('back')
        assert '同一张 404' in p.inner_text('#r-migrate')
        assert p.evaluate("!S.river.flags.renewed&&QCWorld.canOpenYears()")
        return
    panel=desk(t)
    def choose(k):
        p.locator('.rvYears fieldset').evaluate('e=>e.scrollIntoView({block:"center"})')
        return [center(p.locator(s)) for s in ('.rvAddressTag','[data-w="renew:'+k+'"]')]
    if mode=='mouse':
        p.locator('.rvAddressTag').drag_to(p.locator('[data-w="renew:auto"]'))
        assert '续挂' in p.inner_text('.rvYearNote')
    elif mode=='touch':
        touch(p,*choose('active'),cancel=True)
        assert not p.locator('.rvAddressLift,.rvYears .taking').count()
    else:
        p.locator('[data-w="renew:auto"]').press('Enter')
    assert not p.evaluate('S.river.flags.renewed||received("request")')
    if mode=='doorway':
        tap(p,'renew:word');tap(p,'trail:missing')
        assert '404' in p.inner_text('.rvLostHome')
        assert p.evaluate('!S.river.flags.renewed&&QCWorld.canOpenYears()')
        return
    tap(p,'renew:word')
    assert '留言' in p.inner_text('.rvYearNote')
    if mode=='mouse':p.locator('.rvAddressTag').drag_to(p.locator('[data-w="renew:active"]'))
    elif mode=='touch':
        def over():
            assert p.is_visible('.rvAddressLift') and p.is_visible('[data-w="renew:active"].taking')
        touch(p,*choose('active'),during=over)
    else:p.locator('[data-w="renew:active"]').press('Enter')
    assert p.evaluate('S.river.flags.renewed && !received("request") && !Q.knowsDoor() && checkState(S)')
    assert '原楼主信箱' in p.inner_text('.rvPostalStamp')
    assert '原账号' in panel.inner_text()
    assert not p.locator('.rvAddressTag,.rvAddressLift,.rvYears .taking').count()
    t.cmd('close');p.reload()
    assert p.evaluate('S.river.flags.renewed&&!S.clues.consent&&checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for name,w,h,z in [('mouse',1366,768,1),('touch',768,1024,1),('touch',390,844,1),('key',320,675,2),('door',1152,720,1),('doorway',390,844,1)]:
            if len(sys.argv)>1 and name not in sys.argv:continue
            with game(w,h,story=True,has_touch=w<1000,is_mobile=w<600,reduced_motion='reduce') as p:
                route(Player(p),name)
                print('PASS',name,w,z)
