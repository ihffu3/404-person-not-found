"""发稿与屋主回话，检查两条反向路线、关掉窗口和旧存档，全部由临时浏览器隔离。"""
from play import game, Player, browser_pool
from refit_ending import old_copy


def handoff(t, tag, typed=False):
    p=t.p
    old_copy(t,False)
    t.url("u.wind/huthalf")
    t.route('huthalf')
    t.cmd('greet','huthalf')
    assert not p.locator('[data-act=postThanks]').count()
    t.cmd('close')
    t.url('archive.qc/release')
    t.enter('public',tag[0])
    t.enter('envelope',tag[1])
    t.enter('preview')
    t.enter('seal')
    t.world('leaveFilm')
    t.route('correction')
    t.enter('dawnRead')
    t.enter('close')
    call='.ed-reader [data-act=edCall]'
    assert '未读' in p.inner_text(call)
    assert p.locator(call).get_attribute('data-unread') == 'true'
    t.click(call)
    t.enter('close')
    assert '未读' in p.inner_text(call), '只读来电上半页不认作看过答复'
    t.click(call)
    t.enter('edAnswer')
    t.enter('close')
    assert '未读' not in p.inner_text(call)
    assert p.locator(call).get_attribute('data-unread') is None
    p.reload()
    t.route('correction')
    assert '未读' not in p.inner_text(call)
    t.url('u.wind/huthalf')
    t.cmd('greet','huthalf')
    if typed:
        p.fill('#greetingText','谢谢你。那天多拍的几秒，终于等到了想看它的人。')
    else:
        t.enter('postThanks')
        assert '谢谢' in p.input_value('#greetingText')
        assert not p.evaluate('S.ink.huthalf')
    t.click('#postForm [type=submit]')
    assert p.is_visible('.postNote .postWait')
    t.url('nav.qc')
    t.url('u.wind/huthalf')
    assert '关机' in p.inner_text('.postNote')
    assert '长尺' not in p.inner_text('.postNote')
    t.enter('postAsk','huthalf')
    t.url('nav.qc')
    t.url('u.wind/huthalf')
    assert '江面' in p.inner_text('.postNote')
    assert '毛豆' not in p.inner_text('.postNote') and '二两冰' not in p.inner_text('.postNote')
    assert p.is_visible('.postNote [data-go=guest-blue]')
    p.reload()
    t.route('huthalf')
    assert '江面' in p.inner_text('.postNote')
    assert p.evaluate('checkState(S)&&paper.scrollWidth<=paper.clientWidth+1')
    t.url('nav.qc/correction')
    t.enter('guestSearch')
    t.url('u.wind/huthalf')
    assert p.evaluate('S.guest') and not p.locator('.postNote,[data-act=postThanks]').count()
    t.enter('exitGuest')
    t.url('u.wind/huthalf')
    assert '江面' in p.inner_text('.postNote')
    t.enter('postErase','huthalf')
    t.enter('postConfirm','huthalf')
    assert p.evaluate('!S.ink.huthalf && !S.tasks.bell?.huthalf && checkState(S)')
    print('PASS',tag,'自己留言' if typed else '便签道谢',flush=True)


if __name__=='__main__':
    with browser_pool():
        for k,typed in [('cs',True),('ch',False)]:
            with game(1366,768,reduced_motion='reduce') as pg:
                pg.set_default_timeout(5800)
                handoff(Player(pg),k,typed)
