"""带纸船回家、候船室的队伍、借凳回单与次晨回访。python -B tests/dawn_onshore.py"""
import sys

from dawn_attic import arrive, crops, layout
from desk import backup, put
from edition import old_desk
from exhibits import photo, visit
from places import start
from play import Player, browser_pool, game
from projection import simple
from refit_plum import address
from refit_scene import header, point, size
from returning import delay
from river import scene, spot, tap


def panel(p):
    p.locator('#rvPanel:visible').wait_for(timeout=7000)
    layout(p)
    return p.inner_text('#rvPanel')


def pixels(p, rect):
    # 检查实际画布上的物件。按钮和文字即使出现，也不能代替画面里的变化。
    return p.evaluate("""async rect=>{
        await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
        const data=$('rvScene').getContext('2d').getImageData(...rect).data;
        return [...new Uint32Array(data.buffer)]
    }""", rect)


def changed(before, after):
    return sum(a != b for a, b in zip(before, after))


def notice(p, portrait=True):
    # 竖屏中现场、路标和下面的按钮都要留在原处。横屏仍用原来的底部提示。
    p.locator('#rvCaption:visible').wait_for(timeout=5000)
    result = p.evaluate("""async () => {
        await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
        const caption=$('rvCaption'),note=caption.getBoundingClientRect();
        const field=$('rvField').getBoundingClientRect(),guide=$('rvGuide').getBoundingClientRect();
        return {text:caption.textContent,top:note.top,bottom:note.bottom,field:field.top,guide:guide.top,
          fits:note.left>=-1&&note.right<=innerWidth+1&&note.top>=-1&&note.bottom<=innerHeight+1&&
            caption.scrollWidth<=caption.clientWidth+1&&caption.scrollHeight<=caption.clientHeight+1}
    }""")
    assert result['fits'], result
    if portrait:
        assert result['bottom'] <= min(result['field'], result['guide']) + 1, result
    else:
        assert result['bottom'] > p.viewport_size['height'] * .7, result


def on_board(p):
    spot(p, 'boat')
    tap(p, 'walk:ferry')
    scene(p, 'ferry')


def cross(p):
    start(p)
    on_board(p)
    spot(p, 'ticket')
    tap(p, 'punchTicket')
    spot(p, 'bench')
    tap(p, 'paperBoat')
    assert p.evaluate("QCWorld.inventory().includes('letterboat')&&S.river.flags.carry==='letterboat'")
    spot(p, 'bell')
    tap(p, 'castOff')
    if not p.evaluate('S.river.flags.docked'):
        spot(p, 'bow')
        tap(p, 'dockNow')
    spot(p, 'bow')
    tap(p, 'room')
    scene(p, 'room')


def parked(p):
    assert p.evaluate("""checkState(S)&&QCWorld.has('letterboat')&&
        !QCWorld.inventory().includes('letterboat')&&S.river.flags.carry!=='letterboat'""")
    assert p.locator('#rvSites [data-spot=sillBoat]').count() == 1


SILL = [130, 99, 21, 14]
BENCH = [128, 141, 20, 43]


def seated(p):
    assert p.evaluate("""QCWorld.env().noActor&&document.activeElement.dataset.w==='deckRise'&&
        !document.querySelector('#rvPanel:not([hidden])')"""), '还站在过道里'
    assert not p.locator('[data-stop]:visible,[data-spot]:visible').count()
    assert p.locator('.rvRise span').is_visible() and '起身' in p.inner_text('.rvRise')
    assert p.locator('#rvScene').evaluate("""el=>{
        const r=el.getBoundingClientRect();
        return r.left+r.width*85/480>=0&&r.left+r.width*151/480<=innerWidth&&
            r.top+r.height*135/270>=0&&r.top+r.height*185/270<=innerHeight
    }"""), '竖屏裁掉了同坐的乘客'


def standing(p):
    assert not p.locator('.rvRise').count()
    assert p.evaluate("""!QCWorld.env().noActor&&!$('rvPlane').style.marginLeft&&
        ['spot','stop'].some(k=>document.activeElement.dataset[k]==='bench')""")


def seat():
    with game(story=True, reduced_motion='reduce', has_touch=True) as p:
        start(p)
        on_board(p)
        spot(p, 'bench')
        tap(p, 'paperBoat')
        before = pixels(p, BENCH)
        postcard = p.evaluate("QCWorld.stillFrame('ferry').toDataURL()")
        for key in ['Escape', 'Enter', 'Space', 'ArrowRight', 'touch']:
            if key == 'touch':
                p.set_viewport_size({'width': 320, 'height': 675})
                size(p, 2)
            spot(p, 'bench')
            sit = p.get_by_role('button', name='挨着坐一会')
            sit.tap() if key == 'touch' else sit.press('Enter')
            seated(p)
            after = pixels(p, BENCH)
            assert changed(before, after) > 230
            if key == 'Escape':
                assert p.evaluate("QCWorld.stillFrame('ferry').toDataURL()") == postcard, '街坊图混入了坐姿'
            p.keyboard.press('b')
            p.keyboard.press('Tab')
            seated(p)
            assert after == pixels(p, BENCH)
            if key == 'touch':
                p.set_viewport_size({'width': 844, 'height': 390})
                seated(p)
                p.set_viewport_size({'width': 320, 'height': 675})
                seated(p)
                p.touchscreen.tap(100, 200)
            else:
                p.keyboard.press(key)
            standing(p)
            assert before == pixels(p, BENCH)


def sailing():
    with game(story=True, reduced_motion='no-preference') as p:
        start(p)
        on_board(p)
        spot(p, 'ticket')
        tap(p, 'punchTicket')
        spot(p, 'bench')
        tap(p, 'paperBoat')
        spot(p, 'bell')
        tap(p, 'castOff')
        spot(p, 'bench')
        p.get_by_role('button', name='挨着坐一会').click(timeout=7000)
        seated(p)
        water = [18, 66, 80, 66]
        before = pixels(p, water)
        progress = p.evaluate('S.river.flags.crossing')
        p.wait_for_function('n=>S.river.flags.crossing>n+20', arg=progress)
        assert changed(before, pixels(p, water)) > 90
        seated(p)
        p.reload()
        scene(p, 'ferry')
        assert p.evaluate("!QCWorld.env().noActor&&S.river.flags.sailed&&QCWorld.has('letterboat')")
        spot(p, 'bow')
        tap(p, 'dockNow')
        assert p.evaluate("S.river.flags.docked&&checkState(S)")


def boat():
    with game(story=True, reduced_motion='reduce') as p:
        start(p)
        spot(p, 'bench')
        assert '纸船' not in panel(p)
        tap(p, 'resume')
        on_board(p)
        spot(p, 'bench')
        tap(p, 'paperBoat')
        spot(p, 'bench')
        tap(p, 'deckSit')
        in_hand = pixels(p, BENCH)
        p.keyboard.press('Escape')
        spot(p, 'exit')
        tap(p, 'walk:past')
        scene(p, 'past')
        spot(p, 'bench')
        assert '纸船' in panel(p) and '阁楼' in panel(p)
        tap(p, 'room')
        scene(p, 'room')
        before = pixels(p, SILL)
        frames = crops(p)
        spot(p, 'window')
        assert '窗台' in panel(p) and '纸船' in panel(p)
        tap(p, 'setBoat')
        parked(p)
        plain = pixels(p, SILL)
        assert changed(before, plain) >= 60
        assert crops(p) == frames
        tap(p, 'bag')
        assert '窗台' in panel(p) and not p.locator('#rvPanel [data-w="hold:letterboat"]').count()
        tap(p, 'resume')
        spot(p, 'sillBoat')
        assert '七' in panel(p)
        tap(p, 'boatGlow')
        lit = pixels(p, SILL)
        assert changed(plain, lit) >= 7
        p.reload()
        scene(p, 'room')
        parked(p)
        assert pixels(p, SILL) == lit
        spot(p, 'window')
        tap(p, 'past')
        on_board(p)
        spot(p, 'bench')
        assert '七' in panel(p) and '灯' in panel(p)
        assert not p.locator('#rvPanel [data-w=paperBoat]').count()
        tap(p, 'deckSit')
        seated(p)
        # 船留在窗台后，回船坐在同一个位置，膝上的小船也要跟着消失。
        assert 18 < changed(in_hand, pixels(p, BENCH)) < 100
        p.keyboard.press('Escape')
        standing(p)
        spot(p, 'exit')
        tap(p, 'walk:past')
        spot(p, 'bench')
        tap(p, 'room')
        spot(p, 'window')
        tap(p, 'watchBoat')
        tap(p, 'packBoat')
        assert p.evaluate("QCWorld.inventory().includes('letterboat')&&S.river.flags.carry==='letterboat'")
        p.reload()
        scene(p, 'room')
        assert not p.locator('[data-spot=sillBoat]').count()
        assert pixels(p, SILL) == before


def touch():
    with game(story=True, has_touch=True, reduced_motion='reduce') as p:
        cross(p)
        p.set_viewport_size({'width': 390, 'height': 844})
        size(p, 2)

        def press(name):
            p.locator('#rvPanel [data-w="'+name+'"]:visible').first.tap(timeout=6000)

        def choose(key):
            p.locator('[data-stop="'+key+'"]:visible').first.tap(timeout=6000)

        choose('drawer')
        assert '纸船' in panel(p)
        press('seek:window')
        assert '窗台' in panel(p)
        press('setBoat')
        parked(p)
        notice(p)
        p.reload()
        scene(p, 'room')
        size(p, 2)
        assert p.locator('[data-stop=sillBoat]').evaluate("""el=>{
           const parent=$('rvGuide').getBoundingClientRect(),r=el.getBoundingClientRect();
           return r.top>=parent.top&&r.bottom<=parent.bottom
        }"""), '放下小船后，位置入口还在画面外'
        p.set_viewport_size({'width': 320, 'height': 675})
        choose('sillBoat')
        panel(p)
        press('boatGlow')
        notice(p)
        choose('sillBoat')
        assert '七' in panel(p)
        press('boatGlow')
        choose('sillBoat')
        assert '点亮' in panel(p)
        press('packBoat')
        notice(p)
        assert p.evaluate("QCWorld.inventory().includes('letterboat')&&checkState(S)")


def old_save():
    # 从真正过江、尚未摆船的备份读入。旧的 got_letterboat 和 carry 已足够。
    with game(story=True, reduced_motion='reduce') as p:
        cross(p)
        tap(p, 'web')
        old = backup(Player(p))
    with game(reduced_motion='reduce') as p:
        t = Player(p)
        put(p, old)
        t.cmd('loadOK')
        assert p.evaluate("QCWorld.inventory().includes('letterboat')")
        photo(t)
        arrive(t)
        spot(p, 'drawer')
        tap(p, 'attic')
        tap(p, 'atticPlace:Pane')
        tap(p, 'resume')
        frames = crops(p)
        tap(p, 'bag')
        tap(p, 'hold:ticket')
        tap(p, 'resume')
        # 也能直接点在空窗台上，再点实物拿回，原来的窗前照片依然在。
        p.mouse.click(*point(p, 140, 106))
        assert '纸船' in panel(p)
        tap(p, 'setBoat')
        parked(p)
        assert p.evaluate("S.river.flags.carry==='ticket'&&S.river.flags.atticPane==='rfl'")
        assert frames == crops(p)
        tap(p, 'web')
        visit(t, 'correction')
        t.cmd('guestSearch')
        assert p.evaluate("""S.guest&&!QCWorld.atticSpots().length&&!QCWorld.boatSpot()&&
            !QCWorld.boatButton()&&$('river').hidden""")
        t.cmd('exitGuest')
        arrive(t)
        parked(p)
        assert frames == crops(p)
        p.mouse.click(*point(p, 140, 106))
        assert '纸船' in panel(p)
        tap(p, 'packBoat')
        assert frames == crops(p)


def captions():
    with game(story=True, has_touch=True, reduced_motion='reduce') as p:
        start(p)
        p.set_viewport_size({'width': 320, 'height': 675})
        size(p, 2)
        # 隔一会儿回来，长提示也要完整。点手边的第一个路标应直接翻到节目单。
        p.evaluate('persist(false)')
        delay(p)
        scene(p, 'past')
        size(p, 2)
        assert '上次停在' in p.inner_text('#rvCaption')
        notice(p)
        p.locator('[data-stop=gate]').first.tap()
        tap(p, 'bill')
        assert '烦请本人联系' in p.inner_text('#rvPanel')
        tap(p, 'resume')
        on_board(p)
        spot(p, 'ticket')
        tap(p, 'punchTicket')
        notice(p)
        spot(p, 'bench')
        tap(p, 'paperBoat')
        notice(p)
        p.set_viewport_size({'width': 844, 'height': 390})
        size(p, 1)
        spot(p, 'bell')
        tap(p, 'castOff')
        notice(p, False)
        spot(p, 'exit')
        tap(p, 'walk:past')
        spot(p, 'stools')
        tap(p, 'visit:stl')
        spot(p, 'stl')
        tap(p, 'hour')
        notice(p, False)
        p.set_viewport_size({'width': 390, 'height': 844})
        size(p, 2)
        spot(p, 'stl')
        tap(p, 'hour')
        notice(p)
        spot(p, 'window')
        tap(p, 'walk:hall')
        scene(p, 'hall')
        spot(p, 'clock')
        notice(p)
        field = p.locator('#rvField').bounding_box()
        p.locator('#rvCaption').wait_for(state='hidden', timeout=5500)
        assert '19:48' in header(p) and p.locator('#rvField').bounding_box() == field
        p.set_viewport_size({'width': 1366, 'height': 768})
        spot(p, 'clock')
        notice(p, False)


def hall():
    with game(story=True, reduced_motion='reduce') as p:
        start(p)
        spot(p, 'stools')
        tap(p, 'visit:stl')
        spot(p, 'window')
        tap(p, 'walk:hall')
        scene(p, 'hall')
        # 避开坐凳、站钟、江面、主角。队尾、队中和队首都应随收摊而散去。
        line = [[104, 122, 31, 36], [199, 122, 21, 36], [267, 122, 20, 36]]
        assert '19:11' in header(p)
        full = [pixels(p, rect) for rect in line]
        spot(p, 'clock')
        p.wait_for_function("S.river.flags.noodleAfter")
        assert '19:48' in header(p)
        empty = [pixels(p, rect) for rect in line]
        counts = [changed(a, b) for a, b in zip(full, empty)]
        assert min(counts) > 100, counts
        spot(p, 'clock')
        p.wait_for_function("!S.river.flags.noodleAfter")
        assert full == [pixels(p, rect) for rect in line]
        p.reload()
        scene(p, 'hall')
        assert full == [pixels(p, rect) for rect in line]
        for key in ['stack', 'lens', 'book', 'parcel', 'steward']:
            spot(p, key)
            panel(p)
            p.keyboard.press('Escape')


def origin():
    with game(story=True, reduced_motion='reduce') as p:
        start(p)
        spot(p, 'stools')
        note = panel(p)
        assert '面馆' in note and '白' in note and '船工' in note, note
        assert not p.evaluate("S.tasks.stl?.done||S.clues.camera")
        tap(p, 'visit:stl')
        scene(p, 'noodle')
        spot(p, 'stl')
        tap(p, 'film')
        tap(p, 'film:in')
        tap(p, 'resume')
        spot(p, 'chair')
        for i in range(3):
            tap(p, 'lift:'+str(i))
        tap(p, 'resume')
        spot(p, 'sign')
        tap(p, 'stamp')
        tap(p, 'walk:hall')
        spot(p, 'book')
        cover = p.inner_text('#rvPanel')
        assert '2023.08.17' in cover and '阿芳没欠我们什么' in cover and '两摞' not in cover
        tap(p, 'receipt')
        t = Player(p)
        note = p.inner_text('.stlBook')
        assert '老伴' in note and '阿芳没欠我们什么' in note and '芦花伯' in note
        assert '两摞' not in note
        t.link('stlLost-8', '.stlBook ')
        t.route('stlLost')
        assert '阿芳没欠我们什么' in p.inner_text('#r-stlLost-8')
        t.link('stlBook', '#r-stlLost-8 ')
        for i in [2, 1, 0]:
            t.cmd('stlPlace', i)
        t.cmd('stlCount', 8)
        t.cmd('stlOwner', 2)
        t.cmd('stlSign')
        assert p.evaluate("S.tasks.stl.done&&S.clues.camera&&!S.clues.l62")
        note = p.inner_text('.stlThanks').split('拿旧照去核对')[0]
        assert all(s in note for s in ['逆光社', 'L62', '五寸', '照相丁']), note
        t.link('l62', '.stlThanks ')
        t.route('l62')


def oil():
    with game(pure=True) as p:
        visit(Player(p), 'stlLost')
        replies = p.inner_text('#paper')
        assert '数字' in replies and '借字清楚' in replies


def late_address(branch, mobile=False):
    with game(320 if mobile else 1366, 675 if mobile else 768, pure=not mobile,
              is_mobile=mobile, has_touch=mobile, reduced_motion='reduce') as p:
        t = Player(p)
        if mobile:
            simple(t)
        else:
            old_desk(t, True)
        t.enter('public', branch[0])
        t.enter('envelope', branch[1])
        t.enter('preview')
        t.enter('seal')
        if mobile:
            scene(p, 'finale')
            tap(p, 'leaveFilm')
        t.route('correction')
        t.cmd('mail', branch, area='#paper ')
        t.enter('close')
        t.enter('dawnRead')
        t.enter('close')
        when = p.evaluate('Q.playerStamp()')
        assert when == ('2024-08-16 20:41' if branch == 'ch' else '2023-08-18 07:52'), when
        if mobile:
            size(p, 2)
        visit(t, 'plumask')
        assert '回看 2023.08.17' in p.inner_text('#paper')
        t.link('plumcard')
        assert '回看 2023.08.17' in p.inner_text('.plumCard')
        # 窄屏的原帖会收起旁支链接，照实际首选路线从补录单往前找三份材料。
        t.link('plummenu')
        t.cmd('plumturn')
        t.link('plumhire')
        t.cmd('plumcolumn', 1)
        t.link('plumwalk')
        t.cmd('plumshop', 2)
        t.link('plumcard')
        t.cmd('plumroad', 1)
        t.cmd('plumnumber', 3)
        assert '2023.08.17' in p.inner_text('.plumCard [data-act=plumsave]')
        t.cmd('plumsave')
        assert '2023.08.17' in p.inner_text('.plumChanged')
        t.enter('plumnext')
        t.route('plumask')
        reply = p.inner_text('#r-plumreply')
        assert '2023-08-18' in reply and '07:16' in reply and '昨天' not in reply
        assert '明早' not in reply and '明早' not in p.inner_text('#toast')
        assert p.evaluate('Q.playerStamp()') == when


def letter(mobile=False):
    with game(390 if mobile else 1366, 844 if mobile else 768,
              pure=not mobile, has_touch=mobile, reduced_motion='reduce') as p:
        t = Player(p)
        visit(t, 'plumask')
        assert not p.locator('#r-plumreply').count()
        address(t)
        if mobile:
            size(p, 2)
            visit(t, 'plumask')
        when = p.evaluate("Q.playerDay()")
        assert when == '2023-08-17'
        turn = p.locator('#paper [data-act=plumnext]:visible').first
        assert '次晨' in turn.inner_text() and '18' in turn.inner_text()
        turn.tap() if mobile else turn.click()
        t.route('plumask')
        p.wait_for_function("""()=>{
            const banner=document.querySelector('#r-plumreply .plumVisit');
            if(!banner)return false;
            const r=banner.getBoundingClientRect(),clip=$('paper').getBoundingClientRect();
            return r.top>=clip.top-1&&r.top+24<=Math.min(clip.bottom,innerHeight)
        }""")
        for _ in range(2):
            reply = p.locator('#r-plumreply')
            text = reply.inner_text()
            assert 0 <= text.find('次晨回访') < text.find('给补胎师傅'), text
            assert '2023-08-18' in text and '07:16' in text
            assert p.evaluate("Q.playerDay()") == when
            assert reply.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
            p.reload()
        back = p.locator('#r-plumreply [data-go=plumcard]').first
        assert '17' in back.inner_text()
        back.click()
        t.route('plumcard')
        assert p.evaluate("S.tasks.plum.next&&Q.playerDay()==='2023-08-17'")


if __name__ == '__main__':
    cases = {f.__name__: f for f in (seat, sailing, boat, touch, old_save, captions, hall, origin, oil, letter)}
    cases['late'] = lambda: late_address('cs')
    cases['late_touch'] = lambda: late_address('cs', True)
    cases['year'] = lambda: late_address('ch')
    cases['letter_touch'] = lambda: letter(True)
    with browser_pool():
        for key in sys.argv[1:] or cases:
            cases[key]()
            print('PASS', key, flush=True)
