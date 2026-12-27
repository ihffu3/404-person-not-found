"""从印样、头像、旧楼和棋摊进入支线。新存档只靠画面上的线索。"""
from pathlib import Path
import sys

from exhibits import open_web, visit
from play import Player, browser_pool, game
from refit_scene import size
from river import scene, spot, tap


def snap(p, name, scope):
    bad = p.locator(scope).evaluate_all("""els=>els.filter(e=>e.clientWidth &&
        e.scrollWidth>e.clientWidth+3).map(e=>[e.className,e.clientWidth,e.scrollWidth])""")
    assert not bad, (name, bad)
    if '--screens' in sys.argv:
        out = Path(__file__).resolve().parents[1] / 'work/checks/dawn/gamesB'
        out.mkdir(parents=True, exist_ok=True)
        p.locator('#toast').wait_for(state='hidden', timeout=6000)
        p.screenshot(path=out / (name + '.png'))


def hall():
    with game(390, 844, has_touch=True, reduced_motion='reduce') as p:
        t = Player(p)
        open_web(t)
        size(p, 2)
        visit(t, 'l62')
        t.cmd('optFlip')
        tap(p, 'comparePrint')
        tap(p, 'walk:hall')
        scene(p, 'hall')
        spot(p, 'steward')
        text = p.inner_text('#rvPanel')
        assert all(k in text for k in ('停航', '纪念章', '排', '芦花面馆', '东')), text
        assert '那天的排队图吗' not in text
        snap(p, 'hall390', '#rvPanel,.rvBody')
        tap(p, 'resume')
        labels = p.locator('[data-stop=lens],[data-spot=lens]').evaluate_all(
            """a=>a.map(n=>n.textContent+' '+n.title+' '+n.getAttribute('aria-label')).join(' ')""")
        assert '后窗取景框' in labels, labels
        spot(p, 'book')
        route = p.inner_text('#rvPanel [data-w="walk:noodle"]')
        assert '去芦花面馆' in route and '回面馆' not in route, route
        tap(p, 'walk:noodle')
        scene(p, 'noodle')
        spot(p, 'chair')
        assert '0/3' in p.inner_text('#rvPanel')
        for i, count in ((2, 1), (2, 1), (0, 2), (1, 3)):
            tap(p, 'lift:' + str(i))
            text = p.inner_text('#rvPanel')
            assert f'{count}/3' in text, text
            assert ('拓齐' in text) == (count == 3), text
            assert p.locator('.rvPairs [aria-pressed=true]').count() == count
        snap(p, 'chairs390', '#rvPanel,.rvTracings,.rvPairs')
        tap(p, 'resume')
        spot(p, 'window')
        tap(p, 'walk:hall')
        spot(p, 'book')
        assert '回芦花面馆' in p.inner_text('#rvPanel [data-w="walk:noodle"]')
        tap(p, 'resume')
        spot(p, 'clock')
        spot(p, 'steward')
        assert '刚才' in p.inner_text('#rvPanel')


def rubbings():
    with game(pure=True, reduced_motion='reduce') as p:
        t = Player(p)
        for page, n, count in (('stlSoup', 2, 1), ('stlTag', 0, 2), ('stlBus', 1, 3)):
            visit(t, page)
            if n == 1:
                t.link('stlMiddle')
            t.cmd('stlKeep', n)
            for selector in ('.stlTrade .stlGot', '#toast'):
                text = p.inner_text(selector)
                assert f'{count}/3' in text and ('拓齐' in text) == (count == 3), text
        p.reload()
        visit(t, 'stlSoup')
        assert '3/3' in p.inner_text('.stlTrade .stlGot')
        t.link('stlBook', '.stlTrade ')
        assert p.locator('.stlList .stlGot').count() == 3
        assert p.evaluate("!S.tasks.stl.done && S.tasks.stl.bits===7 && !S.tasks.stl.seen")


def door():
    with game(390, 844, has_touch=True, reduced_motion='reduce') as p:
        t = Player(p)
        open_web(t)
        size(p, 2)
        visit(t, 'ponyRoom')
        p.locator('details:has([data-act=profile]) > summary').first.click()
        t.cmd('profile')
        t.link('kpsSill', '.kpsShelf ')
        t.route('kpsSill')
        t.enter('kpsFlip')
        text = p.inner_text('.kpsCard')
        intro = text.partition('让小姨歇一会儿')[0]
        assert all(word in intro for word in ('小姨', '撑', '门', '搬', '凳')), text
        p.locator('.kpsAsk').evaluate("b=>b.scrollIntoView({block:'center'})")
        snap(p, 'door390', '.kpsCard,.kpsOptions')
        t.cmd('kpsPlace', 0)
        assert not p.evaluate('S.tasks.kps.kpsSill.kept')
        p.reload()
        t.cmd('kpsPlace', 1)
        assert p.evaluate('S.tasks.kps.kpsSill.kept')


def notice():
    with game(390, 844, has_touch=True, reduced_motion='reduce') as p:
        t = Player(p)
        open_web(t)
        size(p, 2)
        visit(t, 'busNotice')
        for side in ('正面', '背面'):
            text = p.inner_text('.bus-old')
            assert side in text and '背面' in text, text
            assert p.locator('.bus-old .bus-ring svg path').count(), text
            if side == '正面':
                # 站名中间不能换行，尤其是相邻的桥西和桥东。
                stops = p.locator('.bus-old .bus-route span')
                assert stops.all_text_contents() == p.evaluate('Q.lastBus.stations')
                assert stops.evaluate_all("""nodes=>nodes.every(n=>
                    n.getBoundingClientRect().height<=parseFloat(getComputedStyle(n).lineHeight)+1)""")
            p.locator('.bus-old').scroll_into_view_if_needed()
            paper = p.locator('.bus-old').bounding_box()
            ring = p.locator('.bus-old .bus-ring svg').bounding_box()
            assert ring['width'] >= 50 and ring['height'] >= 20, ring
            for axis, length in (('x', 'width'), ('y', 'height')):
                assert paper[axis] + paper[length] / 2 < ring[axis] + ring[length] / 2
                assert ring[axis] + ring[length] <= paper[axis] + paper[length] + 1
            snap(p, 'notice' + ('front' if side == '正面' else 'back'), '.bus-old')
            if side == '正面':
                t.cmd('busFlip')
        assert '桥西' in p.inner_text('.bus-old .bus-ring')
        t.cmd('busFlip')
        assert '2017' in p.inner_text('.bus-old')


def insert():
    with game(reduced_motion='reduce') as p:
        t = Player(p)
        visit(t, 'busRide')
        for back in (False, True):
            if back:
                t.cmd('busReturn')
            t.cmd('busBoard', 0)
            t.cmd('busNext')
            t.cmd('busWalk', 4)
            t.cmd('busNext')
            if back:
                t.cmd('busSide', 1)
            t.cmd('busNext')
        assert p.evaluate('S.tasks.bus.stamps===3')
        for page in ('busPass', 'hutcoin'):
            visit(t, page)
            card = p.inner_text('.bus-gift')
            assert all(k in card for k in ('本次夹入', '2022', '双程纪念票')), card
            if page == 'busPass':
                assert '2018' in p.inner_text('#paper')
                p.locator('.bus-gift').scroll_into_view_if_needed()
                snap(p, 'pass1366', '.bus-gift')
            t.cmd('busPose')
            assert '本次夹入' in p.inner_text('.bus-gift')
        p.reload()
        assert '本次夹入' in p.inner_text('.bus-gift')


def settled(p):
    p.evaluate("""()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))""")
    return p.locator('.pony-wood').bounding_box()


def board(width=1366, height=768, zoom=1, compact=False):
    touch = width < 500
    with game(width, height, has_touch=touch, reduced_motion='reduce') as p:
        t = Player(p)
        if compact:
            open_web(t)
        size(p, zoom)
        visit(t, 'ponyRoom' if not compact else 'ponyStall')
        t.link('ponyBoard')
        t.route('ponyBoard')
        for n in (11, 22):
            cell = p.locator(f'[data-act=ponyJump][data-val="{n}"]')
            if n == 22:
                # 人已经把纸面推到另一处，第二次落子也不能吸回页首。
                cell.evaluate("b=>b.scrollIntoView({block:'center'})")
            before = settled(p)
            box = cell.bounding_box()
            x, y = box['x'] + box['width']/2, box['y'] + box['height']/2
            assert p.evaluate("([x,y])=>document.elementFromPoint(x,y)?.dataset.val", [x,y]) == str(n)
            (p.touchscreen.tap if touch else p.mouse.click)(x, y)
            after = settled(p)
            assert p.evaluate('S.tasks.pony.steps.at(-1)') == n
            assert all(abs(before[k] - after[k]) <= 1 for k in ('x', 'y')), (n, before, after)
            if n == 11:
                snap(p, 'pony' + str(width), '.pony-table,.pony-wood')
        t.key('[data-act=ponyJump][data-val="22"]', 'ArrowUp')
        p.keyboard.press('ArrowRight')
        p.keyboard.press('ArrowRight')
        assert p.evaluate('document.activeElement.dataset.val') == '19'
        p.keyboard.press('Enter')
        assert p.evaluate('S.tasks.pony.steps.at(-1)===19 && document.activeElement.dataset.val==="19"')


def invite():
    with game(390, 844, has_touch=True, reduced_motion='reduce') as p:
        t = Player(p)
        open_web(t)
        size(p, 2)
        visit(t, 'ponyRoom')
        assert '去棋摊' in p.inner_text('.pony [data-go=ponyBoard]')
        t.link('ponyBoard', '.pony ')
        for n in (11, 22, 19, 8, 1):
            t.cmd('ponyJump', n)
        t.link('ponyRoster')
        t.cmd('ponyYear', 22)
        t.link('ponyBoard', '.pony ')
        text = p.inner_text('.pony-letter')
        assert all(k in text for k in ('复原', '2022', '早班')) and '现在' not in text, text
        snap(p, 'invite390', '.pony-letter')
        t.cmd('ponyMail', 2)
        assert not p.evaluate('S.tasks.pony.invited')
        t.cmd('ponyMail', 0)
        reply = p.inner_text('.pony-letter')
        assert '当年' in reply and '2022' in reply, reply
        visit(t, 'ponyRoom')
        assert '回棋摊' in p.inner_text('.pony [data-go=ponyBoard]')
        p.reload()
        assert p.evaluate('S.tasks.pony.invited')


if __name__ == '__main__':
    with browser_pool():
        for test in (hall, rubbings, door, notice, insert, board, invite):
            test()
            print('PASS', test.__name__, flush=True)
        board(390, 844, 2, True)
        print('PASS board 390px × 200%')
