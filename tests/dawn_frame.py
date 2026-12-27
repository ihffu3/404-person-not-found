"""封存后私下逐格查看。python -B tests/dawn_frame.py [--shots] [用例名 ...]"""
import sys
from play import Player, game, browser_pool, OUT
from refit_tape import enter_page, all_clear, seam, assert_closed, heard, no_overflow
from river import scene, spot, tap


def view(p, name):
    return p.locator('[data-frame-view] [data-frame="' + name + '"]')


def snapshot(p, label):
    problems = p.evaluate("""()=>[...document.querySelectorAll(
        '[data-frame-view],[data-frame-view] div,[data-frame-view] button,#inside,#popup,#rvPanel,.rvBody,.rvTapeKeys'
    )].filter(el=>el.clientWidth && el.scrollWidth>el.clientWidth+2)
       .map(el=>[el.className||el.id,el.clientWidth,el.scrollWidth])""")
    assert not problems, (label, problems)
    if '--shots' in sys.argv:
        folder = OUT / 'dawn' / 'frame'
        folder.mkdir(exist_ok=True, parents=True)
        p.screenshot(path=folder / f'{label}-{p.viewport_size["width"]}-{p.evaluate("S.size")}.png')


def marks(p):
    assert p.evaluate('checkState(S)'), '动作后存档须可读取'
    return p.evaluate("""()=>['frameLatch','frameKnock','frameReply'].map(k=>QCWorld.flags()[k]===true)""")


def paperclips(p, count):
    clips = p.locator('[data-tape=segment] .tape-frame')
    assert clips.count() == count, (count, clips.count())
    if count:
        strip = p.locator('[data-tape=segment]').bounding_box()
        for i, delay in enumerate([5.8, 6.5][:count]):
            mark = clips.nth(i).bounding_box()
            assert mark and abs(mark['x']+mark['width']/2 - (strip['x']+delay/7*strip['width'])) < 2


def compare_pixels(p):
    """与照相丁试印原件比像素。人物应随倒带走回去，前景的窗扣不跟着走。"""
    assert p.evaluate("""()=>{
        const copy=document.createElement('canvas');
        Q.opticalPrint(copy,'front');
        const pixels=c=>c.getContext('2d').getImageData(0,0,300,210).data;
        const front=pixels(copy),print=pixels(document.querySelector('[data-frame=print]'));
        return front.every((v,i)=>v===print[i])
    }""")
    def subject():
        return view(p, 'picture').evaluate("""canvas=>{
            const c=canvas.getContext('2d');
            const pixels=(x,y,w,h)=>Array.from(c.getImageData(x,y,w,h).data);
            let xsum=0,total=0;
            const body=pixels(11,52,278,110);
            for(let i=0;i<body.length;i+=4){
                if(body[i]===255&&body[i+1]===197&&body[i+2]===45){
                    xsum+=i/4%278;total++
                }
            }
            return [xsum/total,pixels(249,93,29,6),pixels(104,148,21,19)]
        }""")
    initial = subject()
    view(p, 'position').press('End')
    later = subject()
    assert initial[0] - later[0] > 80 and initial[1] == later[1] and initial[2] != later[2]
    view(p, 'position').press('Home')
    assert subject() == initial
    assert marks(p) == [False]*3


def desk(t, modern=True, size=1):
    t.p.evaluate('S.river.flags.fullWeb=false')
    enter_page(t, clues=all_clear+' cut', track=seam, size=size, modern=modern)
    button = t.p.locator('[data-tape=done] [data-w=frameDesk]')
    assert button.is_visible(), '七秒剪辑单上应能直接逐格查看'
    return button


def aim(p):
    view(p, 'wipe').press('End')
    view(p, 'wipe').press('PageDown')
    assert 246 <= int(view(p, 'wipe').input_value()) <= 282
    view(p, 'check').press('Enter')
    assert marks(p) == [True, False, False]


def align_and_pin(t):
    """实际封存后用鼠标拉印样，错一格再倒回。剪口、听过的字幕及其他证明不变。"""
    p = t.p
    p.evaluate('S.river.flags.fullWeb=false')
    enter_page(t, clues=all_clear+' path fold cite proof number', track=seam, modern=True)
    for _ in range(4):
        t.enter('reelPeak', 1)
    t.number('start', 49)
    t.number('end', 56)
    t.enter('reelSave')
    assert p.evaluate('Q.mayRewind(S) && S.track.saved.start===49')
    assert marks(p) == [False]*3
    paperclips(p, 0)
    assert p.is_visible('[data-tape=done] [data-w=frameDesk]'), '缺少封存后的逐格入口'
    before = p.evaluate('[S.track,S.clues,S.river.flags.tapeHeard,S.visited,S.mail]')
    original = heard(t)
    t.click('[data-tape=done] [data-w=frameDesk]')
    assert '复原' in p.inner_text('#popup') and 'L62' in p.inner_text('#popup')
    assert '毛豆' in view(p, 'caption').inner_text() and '哎。' not in p.inner_text('#inside')
    snapshot(p, 'start')
    compare_pixels(p)
    view(p, 'check').click()
    assert marks(p) == [False]*3 and '窗扣' in view(p, 'note').inner_text()
    wipe = view(p, 'wipe')
    box = wipe.bounding_box()
    x = box['x'] + box['width'] * int(wipe.input_value()) / int(wipe.get_attribute('max'))
    y = box['y'] + box['height'] * .47
    p.mouse.move(x, y)
    p.mouse.down()
    p.mouse.move(box['x'] + box['width'] * .875, y, steps=10)
    p.mouse.up()
    assert marks(p) == [False]*3
    view(p, 'check').click()
    assert marks(p) == [True, False, False]
    view(p, 'cue').click()
    assert '看不见路' in view(p, 'caption').inner_text()
    view(p, 'check').click()
    assert view(p, 'missed').is_visible() and not marks(p)[1]
    view(p, 'cue').click()
    assert '凳脚' in view(p, 'caption').inner_text()
    view(p, 'back').click()
    assert view(p, 'stamp').inner_text() == '00:54.7'
    view(p, 'check').click()
    assert '凳脚' in view(p, 'note').inner_text() and not marks(p)[1]
    assert view(p, 'target').is_visible()
    snapshot(p, 'missed')
    view(p, 'forward').click()
    view(p, 'check').click()
    assert marks(p) == [True, True, False]
    paperclips(p, 1)
    assert view(p, 'flag-knock').is_visible()
    view(p, 'check').click()
    assert '回应' in view(p, 'note').inner_text() and not marks(p)[2]
    view(p, 'cue').click()
    assert '哎。' in view(p, 'caption').inner_text()
    view(p, 'check').click()
    assert marks(p) == [True]*3 and view(p, 'pair').is_visible()
    assert '0.7 秒' in p.inner_text('[data-frame-view]')
    snapshot(p, 'pair')
    for place, stamp in [('knock', '00:54.8'), ('reply', '00:55.5')]:
        view(p, 'go-'+place).click()
        assert view(p, 'stamp').inner_text() == stamp
        view(p, 'check').click()
        assert view(p, 'pair').is_visible()
    p.keyboard.press('Escape')
    assert p.is_visible('[data-tape=done] [data-w=frameDesk]:focus')
    assert '0.7 秒' in p.inner_text('[data-tape=done]')
    paperclips(p, 2)
    snapshot(p, 'receipt')
    assert p.evaluate('[S.track,S.clues,S.river.flags.tapeHeard,S.visited,S.mail]') == before and heard(t) == original
    p.reload()
    assert marks(p) == [True]*3 and '0.7 秒' in p.inner_text('[data-tape=done]')
    paperclips(p, 2)
    t.click('[data-tape=done] [data-w=frameDesk]')
    assert view(p, 'pair').is_visible()
    assert view(p, 'stamp').inner_text() == '00:55.5' and '哎。' in view(p, 'caption').inner_text()
    p.keyboard.press('Escape')
    no_overflow(t)


def keyboard(t):
    """纯网页、旧档与无声操作。时间轴不含 56 秒，下一声不会越过私人剪口。"""
    p = t.p
    desk(t, modern=False).press('Enter')
    assert '此前已核' in p.inner_text('[data-tape=done]')
    assert not p.is_visible('#river')
    assert view(p, 'position').get_attribute('max') == '69'
    aim(p)
    for key, stamp, words in [('End', '00:55.9', '哎。'), ('Home', '00:49.0', '毛豆'),
                              ('ArrowRight', '00:49.1', '毛豆'), ('ArrowLeft', '00:49.0', '毛豆')]:
        view(p, 'position').press(key)
        assert view(p, 'stamp').inner_text() == stamp and words in view(p, 'caption').inner_text()
        assert not any(s in p.inner_html('[data-frame-view]') for s in ('旁人', '门闩', '00:56', '00:58'))
    view(p, 'back').press('Enter')
    assert view(p, 'stamp').inner_text() == '00:49.0'
    for _ in range(2):
        view(p, 'cue').press('Enter')
    view(p, 'check').press('Enter')
    assert marks(p) == [True, True, False]
    p.keyboard.press('Escape')
    p.reload()
    assert marks(p) == [True, True, False] and '0.7 秒' not in p.inner_text('[data-tape=done]')
    t.key('[data-tape=done] [data-w=frameDesk]', 'Enter')
    assert view(p, 'flag-knock').is_visible()
    view(p, 'position').press('End')
    view(p, 'check').press('Enter')
    assert not marks(p)[2] and view(p, 'missed').is_visible()
    for _ in range(4):
        view(p, 'position').press('ArrowLeft')
    view(p, 'check').press('Enter')
    assert marks(p) == [True]*3 and not p.evaluate('S.track.saved || S.ending')
    p.keyboard.press('Escape')
    # 老剪辑页恢复时已按封存记录展开获准的七秒，两枚夹子在重听前后都应可见。
    assert p.evaluate('S.track.tail && Q.mayRewind(S)')
    paperclips(p, 2)
    t.enter('reelReplay')
    paperclips(p, 2)
    assert '毛豆' in heard(t)[2] and not p.is_visible('#river')
    t.enter('reelPlay')


def scene_return(t):
    p = t.p
    desk(t)
    t.key('[data-w=listenDesk]', 'Enter')
    scene(p, 'windowTape')
    t.key('#rvStory [data-w=tapeNext]', 'Enter')
    old = p.inner_text('#rvSubtitle')
    assert '看不见路' in old and p.is_visible('#rvStory [data-w=frameDesk]')
    t.key('#rvStory [data-w=frameDesk]', 'Enter')
    assert p.is_visible('#rvPanel [data-frame-view]') and view(p, 'stamp').inner_text() == '00:51.8'
    aim(p)
    view(p, 'cue').press('Enter')
    view(p, 'check').press('Enter')
    view(p, 'cue').press('Enter')
    view(p, 'check').press('Enter')
    assert marks(p) == [True]*3
    snapshot(p, 'window')
    p.keyboard.press('Escape')
    assert p.is_visible('#rvStory [data-w=frameDesk]:focus') and p.inner_text('#rvSubtitle') == old
    t.key('#rvStory [data-w=tapeNext]', 'Enter')
    assert '凳脚' in p.inner_text('#rvSubtitle') and '✓' in p.inner_text('.rvTapeKeys')
    p.keyboard.press('Escape')
    t.route('deck')
    assert p.is_visible('[data-w=listenDesk]:focus') and '0.7 秒' in p.inner_text('[data-tape=done]')
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    t.url('fm.qc/deck')
    assert p.evaluate('S.guest')
    assert_closed(t)
    paperclips(p, 0)
    assert not p.locator('[data-frame-view],[data-w=frameDesk],[data-frame-result]').count()
    for selector in ('#paper', '#rvStory', '#inside', '#rvPanel'):
        assert not any(word in p.inner_html(selector) for word in ('毛豆','凳脚轻轻','哎。','00:55.5','0.7 秒','逐格看'))
    p.reload()
    assert_closed(t)
    t.cmd('exitGuest')
    t.url('fm.qc/deck')
    assert marks(p) == [True]*3 and '0.7 秒' in p.inner_text('[data-tape=done]')


def loft(t):
    """网页最小化之后从阁楼进入，回放暂停在原处，逐格结束不跳回网页。"""
    p = t.p
    desk(t)
    t.cmd('hide')
    t.click('#rvHome')
    scene(p, 'room')
    spot(p, 'radio')
    tap(p, 'listenDesk')
    scene(p, 'windowTape')
    t.key('#rvStory [data-w=frameDesk]', 'Enter')
    assert p.is_visible('#rvPanel [data-frame-view]'), '最小化网页时仍应能从阁楼看私人录像'
    aim(p)
    p.keyboard.press('Escape')
    assert p.is_visible('#rvStory [data-w=frameDesk]:focus')
    p.keyboard.press('Escape')
    scene(p, 'room')
    assert marks(p) == [True, False, False]
    assert not p.locator('[data-frame-view]').count()
    spot(p, 'radio')
    tap(p, 'listenDesk')
    t.key('#rvStory [data-w=frameDesk]', 'Enter')
    assert '凳脚' in view(p, 'note').inner_text()
    p.keyboard.press('Escape')
    tap(p, 'closeTape')
    scene(p, 'room')


def moving(t):
    """动态回放跨字幕时不抢走键盘焦点，逐格时走带暂停。"""
    p = t.p
    desk(t)
    p.evaluate('S.quiet=false')
    t.key('[data-w=listenDesk]', 'Enter')
    scene(p, 'windowTape')
    p.locator('#rvStory [data-w=frameDesk]').focus()
    p.locator('#rvSubtitle').filter(has_text='看不见路').wait_for(timeout=7000)
    assert p.is_visible('#rvStory [data-w=frameDesk]:focus')
    p.keyboard.press('Enter')
    assert p.is_visible('#rvPanel [data-frame-view]')
    stamp = view(p, 'stamp').inner_text()
    p.wait_for_timeout(650)
    assert view(p, 'stamp').inner_text() == stamp
    view(p, 'position').press('End')
    p.keyboard.press('Escape')
    assert '看不见路' in p.inner_text('#rvSubtitle')
    assert marks(p) == [False]*3


def pocket(t):
    """在大字窄屏上，原带的最后一句、逐格入口和返回按钮应能同时看到。"""
    p = t.p
    for width, height in [(320, 675), (390, 844)]:
        p.set_viewport_size(dict(width=width, height=height))
        desk(t, size=2)
        tap(p, 'listenDesk')
        scene(p, 'windowTape')
        for _ in range(3):
            tap(p, 'tapeNext')
        snapshot(p, 'last')
        story = p.locator('#rvStory').bounding_box()
        for selector in ('#rvSubtitle', '[data-w=frameDesk]', '[data-w=closeTape]'):
            box = p.locator('#rvStory '+selector).bounding_box()
            assert story['y'] <= box['y'] and box['y']+box['height'] <= height, (selector, box, story)
        assert p.locator('#rvSubtitle').evaluate("""el=>{
            const range=document.createRange(),who=document.createTreeWalker(el, NodeFilter.SHOW_TEXT).nextNode();
            range.setStart(who,0);range.setEnd(who,'近处的姑娘'.length);
            return range.getClientRects().length===1
        }"""), '短短的“近处的姑娘”应留在同一行'
        tap(p, 'frameDesk')
        assert view(p, 'stamp').inner_text() == '00:55.5'
        snapshot(p, 'pocket')
        p.keyboard.press('Escape')
        assert '哎。' in p.inner_text('#rvSubtitle')
        p.keyboard.press('Escape')
        t.route('deck')


def boundaries(t):
    p = t.p
    p.evaluate('Object.assign(S.river.flags,{frameLatch:true,frameKnock:true,frameReply:true})')
    for missing in ('cut', 'sync', 'l62', 'consent', 'terms', 'catalog', 'saved'):
        clues = (all_clear+' cut').replace(missing, '')
        old = dict(seam, tail=True, head=18.5)
        if missing == 'saved':
            old['saved'] = dict(start=49, end=56.1, offset=37)
        enter_page(t, clues=clues, modern=True, track=old)
        assert not p.evaluate('Q.mayRewind(S)')
        p.evaluate("QCWorld.act('frameDesk');QCWorld.enter('windowTape')")
        assert not p.locator('[data-frame-view],[data-w=frameDesk],[data-frame-result]').count()
        paperclips(p, 0)
        assert '0.7 秒' not in p.inner_text('#paper') and not p.is_visible('#river')
        if missing not in ('cut', 'saved'):
            assert_closed(t)
    for url in ('archive.qc/blue', 'archive.qc/terms'):
        t.url(url)
        assert not p.locator('[data-frame-view],[data-w=frameDesk],[data-frame-result]').count()
    # 城里另有逐格看的水塔。检查核听台本身和两句私话。
    assert not p.evaluate("""()=>Q.find('逐格看',{allowed:pageAllowed}).some(h=>h.r.id==='deck') ||
        ['毛豆','你又看不见路了'].some(q=>Q.find(q,{allowed:pageAllowed}).length)""")


def touch(t):
    p = t.p
    for width, height, size in [(390, 844, 1), (390, 844, 2), (320, 675, 1), (320, 675, 2), (1280, 720, 2)]:
        p.set_viewport_size({'width':width, 'height':height})
        p.evaluate('for(const k of ["frameLatch","frameKnock","frameReply"])delete S.river.flags[k]')
        desk(t, size=size).tap()
        snapshot(p, 'touch')
        wipe = view(p, 'wipe')
        wipe.scroll_into_view_if_needed()
        rect = wipe.bounding_box()
        p.touchscreen.tap(rect['x'] + rect['width'] * .87, rect['y'] + rect['height'] * .55)
        view(p, 'check').tap()
        assert marks(p) == [True, False, False]
        for _ in range(2):
            view(p, 'cue').tap()
        view(p, 'check').tap()
        view(p, 'cue').tap()
        view(p, 'check').tap()
        assert marks(p) == [True]*3
        snapshot(p, 'pinned')
        pair = view(p, 'pair').bounding_box()
        assert pair['y'] >= 0 and pair['y']+pair['height'] <= height, (width, size, pair)
        assert '0.7 秒' in view(p, 'by').inner_text()
        title = p.locator('#popup .title').bounding_box()
        left, right = [view(p, key).bounding_box() for key in ('go-knock', 'go-reply')]
        assert left['y'] >= title['y'] + title['height'] and right['y']+right['height'] <= pair['y']+pair['height']
        assert left['x']+left['width'] < right['x'] or left['y']+left['height'] < right['y'], (left, right)
        view(p, 'go-knock').tap()
        assert view(p, 'stamp').inner_text() == '00:54.8'
        t.cmd('close')
        no_overflow(t)


if __name__ == '__main__':
    names = [a for a in sys.argv[1:] if not a.startswith('--')]
    with browser_pool():
        for fn in (align_and_pin, keyboard, scene_return, loft, moving, pocket, boundaries, touch):
            if names and fn.__name__ not in names:
                continue
            with game(1280, 720, has_touch=fn in (touch, pocket)) as page:
                fn(Player(page))
            print(fn.__name__, 'ok', flush=True)
