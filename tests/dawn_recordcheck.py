"""二轮复测。python -B tests/dawn_recordcheck.py [--phone --big --shots] [用例名 ...]"""
import sys

from dawn_overlay import fits, onscreen, state
from play import OUT, Player, browser_pool, game
from refit_lens import spot, start
from refit_tape import enter_page, mark
from river import tap


def shot(p, name):
    if '--shots' not in sys.argv:
        return
    folder = OUT/'dawn'/'filmB'
    folder.mkdir(parents=True, exist_ok=True)
    if name == 'bell':
        p.locator('#inside [data-w="trail:deck"]').scroll_into_view_if_needed()
    if name == 'proof':
        p.locator('#toast:empty').wait_for(state='attached', timeout=5500)
    p.screenshot(path=folder/f"{name}-{p.viewport_size['width']}.png")


def bell(p):
    t = Player(p)
    enter_page(t, modern=True, size=2 if '--big' in sys.argv else 1)
    for lane, at in [('A', 5), ('B', 42)]:
        mark(t, lane, at)
        t.enter('reelMark', lane)
    t.number('offset', 37)
    t.enter('reelSync')
    assert t.active('sync') and not t.active('terms')
    p.evaluate("go('blue')")
    t.enter('optCheck')
    for key in ('reel:1', 'index:2', 'fileTape'):
        tap(p, key)
    label = p.inner_text('#inside [data-w="trail:deck"]')
    assert '先校' not in label and '已校' in label, label
    assert t.active('catalog') and not t.active('terms') and not p.evaluate('Q.mayRewind(S)')
    shot(p, 'bell')
    t.cmd('close')
    p.reload()
    t.enter('optCheck')
    assert label == p.inner_text('#inside [data-w="trail:deck"]')
    t.enter('agree')
    assert t.active('terms') and p.is_visible('#inside [data-go=deck]')


def at_table(p):
    t = start(p, 'l62', True)
    t.cmd('optFlip')
    for key in ('comparePrint', 'trace:1', 'trace:0'):
        tap(p, key)
    state(p, 0)
    assert not t.active('l62')
    return t


def sign(p):
    t = at_table(p)
    rows = '.rvRegisterPair button'
    assert p.locator(rows).count() == 2, p.inner_text('.rvRegisterPair')
    for row, name in (('pressRail', '甲机'), ('pressPrint', '乙机')):
        el = f'#inside [data-w={row}]'
        onscreen(p, el)
        assert name in p.inner_text(el)
        assert not p.locator(el).evaluate('b=>b===document.activeElement')
    assert not p.locator('.rvPressResult').count()
    shot(p, 'sign')
    for row in ('pressRail', 'pressPrint'):
        b = p.locator(f'#inside [data-w={row}]')
        if p.viewport_size['width'] < 500:
            b.tap()
        else:
            p.keyboard.press('Tab')
            assert b.evaluate("el=>el===document.activeElement")
            p.keyboard.press('Enter')
        if row == 'pressRail':
            hint = p.inner_text('.rvPrintPress [role=status]')
            assert '栏杆' in hint and ('窗扣' in hint or '长椅' in hint), hint
            assert not t.active('l62') and not t.active('l62Operator')
            state(p, 0)
            onscreen(p, '#inside [data-w=pressPrint]')
            fits(p, 'wrong record')
            shot(p, 'rail')
    state(p, 0, signed=True)
    assert t.active('l62Operator') and '照相丁' in p.inner_text('.rvPressResult')
    assert not p.locator(rows).count()
    t.cmd('close')
    p.reload()
    tap(p, 'comparePrint')
    assert not p.locator(rows).count() and p.is_visible('.rvPressResult')


def drag(p):
    t = at_table(p)
    source = p.locator('.rvBackSlip')
    target = p.locator('.rvRegisterPair [data-w=pressPrint]')

    def center(el):
        box = el.bounding_box()
        return [box['x']+box['width']/2, box['y']+box['height']/2]

    def move(el=None, cancel=False):
        src = center(source)
        dst = center(el) if el else [src[0]-42, src[1]-11]
        path = [[a+(z-a)*n/6 for a,z in zip(src,dst)] for n in range(7)]
        if p.viewport_size['width'] < 500:
            cdp = p.context.new_cdp_session(p)
            for i,(x,y) in enumerate(path):
                cdp.send('Input.dispatchTouchEvent', dict(
                    type='touchMove' if i else 'touchStart', touchPoints=[dict(x=x, y=y, id=0)]))
            cdp.send('Input.dispatchTouchEvent', dict(type='touchCancel' if cancel else 'touchEnd', touchPoints=[]))
            cdp.detach()
        else:
            p.mouse.move(*src)
            p.mouse.down()
            for point in path[1:]:
                p.mouse.move(*point)
            if el:
                assert el.evaluate("b=>b.classList.contains('rvLanding')")
                assert not t.active('l62')
                if el is target:
                    shot(p, 'lift')
            p.mouse.up()
        assert not p.evaluate('getSelection().toString()'), '拖背签变成了蓝色文字选区'
        assert not p.locator('.rvMovingSlip,.rvLifted,.rvLanding').count()

    move()
    assert not t.active('l62')
    if p.viewport_size['width'] < 500:
        move(target, cancel=True)
        assert not t.active('l62')
    move(p.locator('[data-w=pressRail]'))
    assert not t.active('l62') and '栏杆' in p.inner_text('.rvPrintPress [role=status]')
    move(target)
    assert t.active('l62') and t.active('l62Operator'), '背签拖到正确记录未生效'
    assert p.evaluate("Q.lensEvidence()==='print' && checkState(S)")
    shot(p, 'signed')


def window(p):
    """实景相合后不重复挑固定物，末步错签、重开仍能沿用原来的取景框。"""
    t = start(p, 'l62')
    p.evaluate("QCWorld.enter('hall')")
    spot(p, 'lens')
    for key in ('frame', 'sight:window', 'overlayPrint', 'page:l62'):
        tap(p, key)
    if not p.evaluate('here().optBack'):
        t.cmd('optFlip')
    tap(p, 'comparePrint')
    state(p, 0, True)
    tap(p, 'pressRail')
    assert not t.active('l62') and not p.evaluate("QCWorld.has('contact')")
    t.cmd('close')
    p.reload()
    tap(p, 'comparePrint')
    state(p, 0, True)
    tap(p, 'pressPrint')
    state(p, 0, True, True)
    assert p.evaluate("Q.lensEvidence()==='frame' && QCWorld.has('contact')")


def relay(p):
    t = start(p, 'rlyLine', True)
    t.link('rlyStart')
    t.route('rlyStart')
    assert not p.evaluate('S.tasks.rly?.path')
    p.keyboard.press('ArrowUp')
    assert p.evaluate("S.tasks.rly?.path==='U'"), p.evaluate('document.activeElement.outerHTML.slice(0,145)')
    shot(p, 'start')
    p.locator('#query').focus()
    p.keyboard.press('ArrowUp')
    assert p.evaluate("S.tasks.rly.path==='U' && document.activeElement.id==='query'")
    t.url(p.evaluate("address('rlyStart')"))
    p.keyboard.press('ArrowUp')
    assert p.evaluate("S.tasks.rly.path==='UU' && checkState(S)")


def sheets(p):
    t = start(p, 'raceCert', True)
    t.cmd('raceOpen')
    t.link('raceClock')
    t.cmd('raceRound', 1)
    t.cmd('raceLane', 0)
    t.link('raceProof')
    assert p.evaluate('S.tasks.race.cert && S.tasks.race.clock')
    return t


def proof(p):
    t = sheets(p)
    assert not p.locator('.race-line [aria-pressed=true],.race-types [aria-pressed=true]').count(), '校样已圈出答案'
    assert p.locator('.race-line button span').all_text_contents() == ['一', '一']
    for i in (0, 1):
        onscreen(p, f'.race-line button[data-val="{i}"]')
    shot(p, 'proof')
    t.cmd('raceSubmit')
    assert not p.evaluate('S.tasks.race.done') and '圈' in p.inner_text('.race-message')
    t.enter('raceField', 0)
    t.enter('raceType', 2)
    t.enter('raceSubmit')
    assert p.evaluate("S.tasks.race.notice==='heat' && !S.tasks.race.done")
    assert '43.88' in p.inner_text('.race-message')
    onscreen(p, '[data-act=raceReview]')
    shot(p, 'heat')
    t.enter('raceReview', 0)
    t.route('raceClock')
    assert '43.88' in p.inner_text('.race-track')
    t.link('raceProof')
    assert p.locator('.race-line [aria-pressed=true] span').inner_text() == '三'
    t.cmd('raceType', 0)
    t.cmd('raceField', 1)
    t.cmd('raceType', 1)
    t.cmd('raceSubmit')
    assert p.evaluate("S.tasks.race.notice==='final' && !S.tasks.race.done")
    t.cmd('raceReview', 1)
    assert '45.03' in p.inner_text('.race-track')
    t.link('raceProof')
    t.enter('raceType', 2)
    t.enter('raceSubmit')
    assert p.evaluate("S.tasks.race.done && checkState(S)")
    p.reload()
    assert '总决赛第三' in p.inner_text('.race-message')


def inverse(p):
    t = sheets(p)
    t.cmd('raceType', 2)
    assert not p.evaluate('S.tasks.race.final || S.tasks.race.heat'), '先取铅字时自动替换了校样'
    assert p.evaluate('checkState(S)')
    p.reload()
    assert '圈' in p.inner_text('.race-types') and '三' in p.inner_text('.race-types>span')
    t.cmd('raceField', 1)
    t.cmd('raceSubmit')
    assert p.evaluate('S.tasks.race.done && checkState(S)')


def prior(p):
    t = start(p, 'raceProof', True)
    p.evaluate('S.tasks.race={cert:true,clock:true,final:2};persist()')
    p.reload()
    assert p.locator('.race-line button span').all_text_contents() == ['一', '三']
    t.cmd('raceSubmit')
    assert p.evaluate('S.tasks.race.done && checkState(S)')


if __name__ == '__main__':
    names = [key for key in sys.argv[1:] if not key.startswith('--')]
    phone = '--phone' in sys.argv
    with browser_pool():
        for fn in [bell, sign, drag, window, relay, proof, inverse, prior]:
            if names and fn.__name__ not in names:
                continue
            with game(320 if phone else 1280, 690 if phone else 720,
                      story=True, has_touch=phone) as p:
                fn(p)
                print('PASS', fn.__name__, p.viewport_size, flush=True)
