"""从 2180 一楼拐进小屋，第一张相册礼物不能挤走原帖。"""
from refit_ticket import begin
from play import game,Player,browser_pool


def before(p):
    t=Player(p)
    begin(p)
    t.link('now','.ticketSources ')
    t.route('now')
    t.cmd('wall')
    t.cmd('hide',area='#main ')
    t.link('home','#shortcuts ')
    t.route('home')
    t.link('kpsSill')
    t.route('kpsSill')
    return t


def finish(p):
    for k in ('翻到纸背','抵住院子的绿木门','挪到凳上的纸门旁'):
        p.locator('button:visible').filter(has_text=k).first.click()
    p.wait_for_selector('#giftKey:visible')


def check(p,w):
    t=before(p)
    last=p.locator('#status [data-act=last]')
    assert not p.is_visible('#giftKey')
    finish(p)
    assert p.is_visible('#giftKey') and last.is_visible()
    assert not p.is_visible('#deskReturn')
    assert '摄影帖' in last.inner_text()
    assert last.evaluate("""e=>{
       const a=e.getBoundingClientRect(), b=$('giftKey').getBoundingClientRect();
       return Number.parseFloat(getComputedStyle(e).fontSize)>=12 && e.scrollWidth<=e.clientWidth+1
        && a.left>=0 && a.right<=b.left && $('tray').scrollWidth<=innerWidth+1;
    }""")
    for k in ('#light','#logKey'):
        assert p.is_visible(k)
    if w<400:last.tap()
    else:last.press('Enter')
    t.route('photo')
    assert p.evaluate("here().anchor==='photo' && checkState(S)")
    assert not p.is_visible('#deskReturn')
    print('PASS 回到摄影帖原楼',w)


if __name__=='__main__':
    with browser_pool():
        for w in [390,320,412,620,736,768,1440]:
            with game(w,844,story=True,reduced_motion='reduce',has_touch=True,is_mobile=w<=736) as p:
                check(p,w)
