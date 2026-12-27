"""影院入口直达扫图台，试灯时拖纸翅、松手、取消和改用键盘。"""
import sys
from play import game, browser_pool, Player
from reading import desk
from refit_scene import enter, size
from river import spot, tap


def fits(p, selector):
    overflow = p.locator(selector).evaluate_all("""els=>els.filter(el=>el.scrollWidth>el.clientWidth+2)
        .map(el=>[el.className,el.innerText.slice(0,25),el.clientWidth,el.scrollWidth])""")
    assert not overflow, overflow


def cart():
    for w, h, z in [(1280, 720, 1), (390, 844, 2), (320, 675, 2), (740, 360, 1)]:
        with game(w, h, reduced_motion='reduce', has_touch=w < 800, is_mobile=w < 800) as p:
            t = desk(p) if w < 800 else Player(p)
            size(p, z)
            enter(p, 'screen')
            spot(p, 'cnd')
            p.locator('#rvPanel [data-w="game:cnd"]').wait_for(timeout=6000)
            order = p.evaluate('Q.cndRequest()')
            assert all(k in order for k in ('路由表', '糖箱全景', '取糖口'))
            assert order in p.inner_text('#rvPanel')
            tap(p, 'game:cnd')
            t.route('cndDesk')
            def check(hint):
                assert hint in p.inner_text('.cnd-request')
                fits(p, '#paper,.cnd,.cnd-meter,.cnd-stage,.cnd-panel,.cnd button')
            check(order)
            assert p.locator('.cnd-request').evaluate("""el=>{
                const r=el.getBoundingClientRect(), header=document.querySelector('.qb-rail');
                return r.top>=header.getBoundingClientRect().bottom-1&&
                    r.bottom<=paper.getBoundingClientRect().bottom+1
            }""")
            if w < 800:
                assert p.locator('.cnd button,#cnd-car').evaluate_all(
                    'els=>els.every(el=>el.getBoundingClientRect().height>=44)')
            assert p.evaluate('!S.tasks.cnd?.strip?.length')
            for _ in range(4):
                t.cmd('cndStep')
            check('接着扫')
            assert p.evaluate('S.tasks.cnd.strip.length') == 16
            p.reload()
            check('接着扫')
            for _ in range(4):
                t.enter('cndStep')
            check('挡住小窗')
            t.cmd('cndSubmit')
            assert not p.evaluate("Q.hasEcho('trnRide-8')")
            t.cmd('cndAgain')
            check(order)
            t.cmd('cndPark', 0)
            for n in range(8):
                if n == 4:
                    t.cmd('cndPark', 24)
                t.cmd('cndStep')
            check('寄到我票夹')
            assert '两节' in p.inner_text('.cnd-status')
            t.cmd('cndSubmit')
            check('收到')
            assert '两节' in p.inner_text('.cnd-receipt')
            assert p.evaluate("Q.hasEcho('trnRide-8')&&Q.hasEcho('trnBox-6')")
            p.reload()
            check('收到')
            assert '寄回去' not in p.inner_text('.cnd-status')
            t.cmd('cndAgain')
            check('那张还在')
            t.cmd('cndFetch')
            check('收到')
            tap(p, 'visit:cnd')
            spot(p, 'cnd')
            p.locator('#rvPanel [data-w="reply:cnd"]').wait_for(timeout=6000)
            assert '收到' in p.inner_text('#rvPanel')


def lamp(p):
    c = p.locator('canvas[data-mth-art=lamp]')
    c.evaluate('c=>c.scrollIntoView({block:"center"})')
    box = c.bounding_box()
    def coord(x, y=38):
        return box['x'] + x*box['width']/236, box['y'] + y*box['height']/92
    assert c.get_attribute('role') == 'slider' and c.get_attribute('tabindex') == '0'
    assert p.locator('[data-act=mthDepth]').evaluate_all(
        'buttons=>buttons.length===3 && buttons.every(b=>b.getBoundingClientRect().height>=44)')
    fits(p, '#paper,.mth,.mth-board,.mth .choices,.mth button')
    return c, coord


def preview(c):
    return c.evaluate("c=>new Promise(resolve=>requestAnimationFrame(()=>resolve(c.toDataURL())))")


def depth(p, n, misses):
    assert p.evaluate('[S.tasks.mth.depth,S.tasks.mth.misses||0]') == [n, misses]
    c = p.locator('[data-mth-art=lamp]')
    assert int(c.get_attribute('aria-valuenow')) == n
    choice = p.locator('[data-act=mthDepth][aria-pressed=true]')
    assert int(choice.get_attribute('data-val')) == n
    assert c.get_attribute('aria-valuetext') == choice.inner_text()


def mouse():
    with game(1366, 768) as p:
        t = Player(p)
        t.url('dv.qc')
        t.link('guest')
        t.link('mthSlip', '#r-guest-3 ')
        t.cmd('mthTurn')
        t.cmd('mthWing', 1)
        t.link('mthLens')
        c, xy = lamp(p)
        initial = preview(c)
        p.mouse.move(*xy(82))
        p.mouse.down()
        p.mouse.move(*xy(49), steps=6)
        assert preview(c) != initial
        assert p.evaluate('S.tasks.mth.paper&&S.tasks.mth.depth===undefined')
        p.keyboard.press('Escape')
        p.mouse.up()
        assert preview(c) == initial
        assert p.evaluate('S.tasks.mth.depth===undefined')
        p.mouse.down()
        p.mouse.move(*xy(121), steps=10)
        p.mouse.up()
        depth(p, 2, 0)
        assert c.evaluate('c=>c===document.activeElement')
        assert p.evaluate('S.tasks.mth.focus')
        assert '四粒亮点' in p.inner_text('.mth-note')
        for key, n, misses in [('Home', 0, 1), ('ArrowRight', 1, 2), ('End', 2, 2), ('ArrowLeft', 1, 3)]:
            p.keyboard.press(key)
            depth(p, n, misses)
            assert c.evaluate('c=>c===document.activeElement')
        t.enter('mthDepth', 2)
        depth(p, 2, 3)
        p.reload()
        depth(p, 2, 3)
        t.link('mthScene')
        t.cmd('mthMove', 'l')
        t.cmd('mthOffer')
        assert p.evaluate('!!S.tasks.mth.gift')


def touch():
    for w, h, z in [(390, 844, 1), (390, 844, 2), (320, 675, 2), (740, 360, 1)]:
        with game(w, h, has_touch=True, is_mobile=True, reduced_motion='reduce') as p:
            t = desk(p)
            size(p, z)
            t.url('archive.qc/mthLens')
            c, xy = lamp(p)
            client = p.context.new_cdp_session(p)
            def finger(kind, x=82, y=38):
                u, v = xy(x, y)
                points = [dict(x=u, y=v)] if kind in ('Start','Move') else []
                client.send('Input.dispatchTouchEvent', dict(type='touch'+kind, touchPoints=points))
            def swipe_up():
                finger('Start')
                for step in range(1, 7):
                    finger('Move', 82, 38-8*step)
                finger('End')

            # 精简阅读下这一页可能恰好一屏。先确认竖滑不会误拨纸翅，再读原帖以制造真实滚动距离。
            if p.evaluate('paper.scrollHeight<=paper.clientHeight'):
                y=c.bounding_box()['y']
                previous=preview(c)
                swipe_up()
                p.wait_for_timeout(260)
                assert abs(c.bounding_box()['y']-y)<=1 and preview(c)==previous
                assert p.evaluate("!S.tasks.mth&&!S.story.following?.includes('mth')")
                p.locator('#paper details:not([open]) > summary').filter(has_text='原帖与说明').first.tap()
                c,xy=lamp(p)
            assert p.evaluate('paper.scrollHeight-paper.clientHeight-paper.scrollTop>5')
            initial=preview(c)
            y0=c.bounding_box()['y']
            swipe_up()
            p.wait_for_function("""y=>document.querySelector('[data-mth-art=lamp]')
                .getBoundingClientRect().top < y-5""", arg=y0)
            assert p.evaluate("!S.tasks.mth&&!S.story.following?.includes('mth')")
            c, xy = lamp(p)
            finger('Start')
            for step in range(1, 7):
                finger('Move', 82+6*step)
            assert preview(c) != initial and not p.evaluate('!!S.tasks.mth')
            finger('Cancel')
            assert preview(c) == initial and not p.evaluate('!!S.tasks.mth')
            finger('Start')
            for step in range(1, 9):
                finger('Move', 82+5*step)
            finger('End')
            depth(p, 2, 0)
            assert p.evaluate('S.tasks.mth.focus')
            assert '四粒亮点' in p.inner_text('.mth-note')
            t.cmd('mthDepth', 0)
            depth(p, 0, 1)
            c, xy = lamp(p)
            finger('Start', 49, 84)
            for step in range(1, 10):
                finger('Move', 49+step*8, 84)
            finger('End')
            depth(p, 2, 1)
            assert not p.evaluate('!!S.tasks.mth.gift')


if __name__ == '__main__':
    cases = {f.__name__: f for f in (cart, mouse, touch)}
    with browser_pool():
        for name in sys.argv[1:] or cases:
            cases[name]()
            print('PASS', name, flush=True)
