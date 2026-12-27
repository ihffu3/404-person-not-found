"""北栈初见，离线正式入口。票窗、1 楼图址、远景和四处可选留样。"""
import sys
import traceback
from play import Player, browser_pool, game
from refit_ticket import begin, address, fits
from river import scene, spot as visit, tap
from dawn_light import table, spot, marked, keep_visible, near
from ticket_touch import unbroken

PATH = '/beizhan/today.jpg'


def ticket(p):
    scene(p, 'opening')
    tap(p, 'skip')
    scene(p, 'jetty')
    visit(p, 'window')
    assert '再逛逛' in p.inner_text('#rvPanel .rvButtons [data-w=resume]')
    specimen = p.locator('#rvPanel .ticketSpecimen')
    assert specimen.is_visible() and '五角' in specimen.inner_text()
    fits(p, '#rvPanel')
    assert '手里' in p.inner_text('#rvPanel')
    p.keyboard.press('Escape')
    assert not p.is_visible('#rvPanel')
    visit(p, 'window')
    p.locator('#rvPanel .rvButtons [data-w=resume]').click()
    assert not p.is_visible('#rvPanel') and p.evaluate('!S.shot && !S.river.flags.aim')
    visit(p, 'window')
    tap(p, 'seek:bench')
    tap(p, 'sideL')
    tap(p, 'resume')
    visit(p, 'window')
    assert '长椅' in p.inner_text('#rvPanel') and '手里' not in p.inner_text('#rvPanel')
    tap(p, 'seek:bench')
    assert p.get_attribute('[data-w=sideL]', 'aria-pressed') == 'true'


def origin(p):
    Player(p).route('now')
    post = p.inner_text('#r-now')
    assert PATH in post and '2023-08-16 18:52' in post, post
    assert '长椅还在江边' in post and '换了照片' not in post
    assert not p.locator('#r-now details[data-expand=now]').evaluate('d=>d.open')
    assert p.locator('#r-now .ticketOrigin kbd').evaluate("""e=>{
        const r=e.getBoundingClientRect(), area=paper.getBoundingClientRect();
        const date=paper.querySelector('#r-now .by time').getBoundingClientRect();
        return e.innerText===R.now.url && r.top>=area.top && r.bottom<=area.bottom+1
            && r.left>=area.left-1 && r.right<=area.right+1 && date.top>=area.top && date.bottom<=area.bottom+1
    }"""), ('图址和日期应直接出现在首屏',p.viewport_size)
    link = p.locator('#r-now [data-go=photo]')
    assert link.count()==1 and all(s in link.inner_text() for s in ('摄影版','1 楼','引用'))
    # 点相片和图上的“放大”共用一个键盘停靠点，图像说明仍留给读屏。
    lens=p.locator('#r-now .ticketMedia [data-act=zoom]')
    assert lens.count()==1 and lens.locator('canvas[aria-label]').count()==1
    assert '放大' in lens.inner_text()
    for selector in ('#paper', '#r-now', '.ticketOrigin'):
        fits(p, selector)
    unbroken(p, '.ticketOrigin kbd', 'today.jpg')
    assert p.evaluate("checkState(S) && !S.clues.path && !S.clues.compared && !S.clips.length")


def post(p):
    begin(p, 'R', manual=True)
    t=Player(p)
    t.key('.ticketSources [data-go=now]', 'Enter')
    origin(p)
    t.key('#r-now [data-go=photo]', 'Enter')
    t.route('photo')
    link = p.locator('.ticketSources [data-go=now]')
    assert '1 楼' in link.inner_text() and PATH in link.inner_text()
    assert link.evaluate("e=>e.classList.contains('ticketRefBack')")
    t.cmd('whole', 'photo')
    t.link('now', '#r-photo ')
    origin(p)
    t.click('#r-now [data-expand=now] summary')
    assert PATH in p.inner_text('#r-now details[data-expand=now]') and '432 × 182' in p.inner_text('#r-now')
    t.link('quote')
    t.cmd('compare')
    t.click('#rvThen')
    t.click('#rvNow')
    marked(p)
    assert p.is_visible('#ticketKeep') and t.active('compared') and not t.active('path')


def mobile(p):
    begin(p, 'L')
    t=Player(p)
    p.locator('.ticketSources [data-go=now]').tap()
    origin(p)
    p.locator('#r-now [data-go=photo]').tap()
    t.route('photo')
    t.cmd('settings', area='#tray ')
    t.cmd('size', 2)
    t.cmd('close')
    p.set_viewport_size({'width':320,'height':640})
    fits(p,'.ticketSources')
    p.locator('.ticketSources [data-go=now]').tap()
    for w,h in ((320,568),(667,375),(844,390),(320,640)):
        p.set_viewport_size({'width':w,'height':h})
        origin(p)
    p.locator('#r-now [data-go=photo]').tap()
    p.locator('.ticketPost [data-go=quote]').tap()
    p.locator('.ticketPost [data-act=compare]').tap()
    spot(p,114,50,True)
    p.locator('#lightOld').tap()
    assert '吊机' in p.inner_text('#lightNote') and '方向键' not in p.inner_text('#inside')
    assert p.inner_text('#inside').count('点日期') == 1
    marked(p)
    for selector in ('#lightNote','#inside','#popup'):
        fits(p,selector)


def classic(p):
    t=Player(p)
    t.submit_photo()
    address(t,'now')
    origin(p)
    address(t,'offline')
    t.cmd('compare')
    assert '晚报图袋' in p.inner_text('#rvThen')
    t.key('#wipe','ArrowLeft')
    assert p.is_visible('#ticketKeep') and t.active('compared')
    marked(p)
    t.cmd('pair')
    assert p.evaluate("S.clips[0].via==='offline' && checkState(S)")


def guest(p):
    t=Player(p)
    t.submit_photo()
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    t.url('img.xg'+PATH)
    origin(p)
    assert p.evaluate('S.guest')
    assert not p.locator('#r-now [data-act=clip],#r-now [data-act=wall],#r-now [data-act=compare]').count()
    t.link('photo','#r-now ')
    t.link('quote')
    assert not p.locator('#paper [data-act=compare]').count()
    assert p.evaluate('S.guest && !S.clips.length && !S.clues.compared && checkState(S)')


def focus(p):
    t=table(p)
    def hint(expected, forbidden):
        text=p.inner_text('#inside')
        assert text.count('方向键')==1 and expected in text and forbidden not in text, text
    hint('拨黄线','移白框')
    p.keyboard.press('Tab')
    hint('移白框','拨黄线')
    p.keyboard.press('ArrowRight')
    near(p,79,57)
    p.keyboard.press('Enter')
    assert p.evaluate("document.activeElement.id==='lightOld'")
    assert '方向键' not in p.inner_text('#inside')
    t.key('#wipe','ArrowLeft')
    hint('拨黄线','移白框')
    t.click('#rvThen')
    hint('拨黄线','移白框')
    p.keyboard.press('ArrowLeft')
    assert p.input_value('#wipe')=='99'
    t.key('#rvNow','Enter')
    assert p.evaluate("document.activeElement.id==='rvNow'") and p.input_value('#wipe')=='0'
    marked(p)


def skyline(p):
    t=table(p)
    for x,y,selector in ((114,50,'#lightOld'),(175,56,'#lightOld'),(331,49,'#lightOld'),
                         (331,62,'#lightOld'),(150,27,'#lightNew'),(326,35,'#lightNew')):
        spot(p,x,y)
        near(p,x,y)
        t.click(selector)
        text=p.inner_text('#lightNote')
        assert '对岸' in text and ('吊机' if selector=='#lightOld' else '楼') in text, text
        assert '远景' in p.inner_text(selector) and '留样' not in p.inner_text(selector)
        assert not t.active('compared')
        marked(p)
    spot(p,281,54)
    t.click('#lightOld')
    assert '落日' in p.inner_text('#lightNote')
    marked(p)
    spot(p,215,80)
    t.click('#lightOld')
    assert '已留' in p.inner_text('#lightOld')
    at=p.evaluate('S.river.flags.lightBoat')
    spot(p,175,56)
    assert '吊机' in p.inner_text('#lightNote')
    t.click('#lightOld')
    assert '看看江面' not in p.inner_text('#lightNote')
    assert p.evaluate('S.river.flags.lightBoat')==at
    marked(p,'lightBoat')
    keep_visible(p)
    # 原来的渡船留样区包含过吊臂。兼容已留在边缘的旧样，换档时不把它吞掉。
    assert p.evaluate("""()=>QCWorld.lightMarks({...S,river:{flags:{lightBoat:56*432+175}}})
        .includes('lightBoat')""")


def complete(p):
    t=table(p)
    assert '近处' in p.inner_text('#lightAsk') or '栈道' in p.inner_text('#lightAsk')
    marks=('lightBoat','lightCoat','lightStools','lightTicket')
    for x,y,which in ((215,80,'Old'),(343,86,'Old'),(299,110,'Old'),(233,140,'New')):
        assert '收齐' not in p.inner_text('#lightNote')
        spot(p,x,y)
        t.click('#light'+which)
    marked(p,*marks)
    def done():
        text=p.inner_text('#lightNote')
        assert '收齐' in text and all(s not in text for s in ('再找','另一格','哪样','再挪')), text
    done()
    keep_visible(p)
    for x,y in ((114,50),(70,58),(160,140),(215,80)):
        spot(p,x,y)
        done()
        t.click('#lightNew')
        done()
    marked(p,*marks)
    assert p.evaluate('!S.clues.path && !S.clips.length')
    p.reload()
    t.route('quote')
    t.cmd('compare')
    done()
    marked(p,*marks)
    t.key('[data-mark=lightTicket]','Enter')
    done()
    near(p,233,140)
    assert '右端红票' in p.inner_text('#lightAsk')


if __name__=='__main__':
    failed=[]
    with browser_pool():
        for case in (ticket, post, mobile, classic, guest, focus, skyline, complete):
            if len(sys.argv)>1 and case.__name__ not in sys.argv[1:]:
                continue
            phone=case==mobile
            try:
                web=case in (classic,guest)
                with game(390 if phone else 1366,844 if phone else 768,story=not web,
                          pure=web,has_touch=phone,is_mobile=phone,reduced_motion='reduce') as page:
                    page.set_default_timeout(5000)
                    case(page)
                print('FIRST PASS',case.__name__,flush=True)
            except Exception:
                traceback.print_exc()
                failed.append(case.__name__)
    if failed:
        raise AssertionError(failed)
