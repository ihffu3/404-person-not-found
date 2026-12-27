"""盲测复验。python -B tests/dawn_retake.py [--phone --big --shots] [用例名 ...]"""
from pathlib import Path
import sys

from play import browser_pool, game
from refit_lens import start, spot
from dawn_overlay import fits
from river import tap, scene


def shot(p, name):
    fits(p, name)
    bad = p.evaluate("""()=>Array.from(document.querySelectorAll(
      '.opt-map,.opt-photo,.opt-plan,.opt-camera,.opt-place,.opt-reading,.opt-inspect,.rvReelNote'
    )).filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+2).map(el=>el.className)""")
    assert not bad, (name, bad)
    if '--shots' in sys.argv:
        out = Path(__file__).resolve().parents[1]/'work/checks/dawn/filmC'
        out.mkdir(parents=True, exist_ok=True)
        p.screenshot(path=out/f'{p.viewport_size["width"]}_{name}.png')


def map_open(p):
    t = start(p, 'show')
    if not p.is_visible('.opt-map'):
        p.locator('details:has(.opt-map)>summary').first.press('Enter')
    return t


def placement(p):
    """不碰机器、只拿起机器、试放失败和核对通过，各有自己的信息。"""
    t = map_open(p)
    early = p.inner_text('.opt-map')
    assert all(s not in early for s in ('窗扣', '雨衣', '甲机 · 江面', '只有江面')), early
    assert '长椅' in p.get_attribute('.opt-floor canvas', 'aria-label')
    t.enter('optRoll', 'B')
    assert not p.is_visible('.opt-finder') and not t.active('camera')
    assert '窗扣' not in p.inner_text('.opt-map')
    shot(p, 'held')
    t.enter('optPlace', 'rail')
    assert '长椅' in p.inner_text('.opt-result') and not t.active('camera')
    sample = p.locator('.opt-finder canvas')
    same = """c=>{const ref=document.createElement('canvas');%s;return c.toDataURL()===ref.toDataURL()}"""
    assert sample.evaluate(same % "Q.opticalPrint(ref,'front')")
    assert '窗扣' in sample.get_attribute('aria-label')
    t.key('.opt-finder button', 'Enter')
    assert sample.evaluate(same % "Q.windowView(ref,'rail')")
    assert '长椅' in sample.get_attribute('aria-label') and not t.active('camera')
    t.key('.opt-finder button', 'Enter')
    assert sample.evaluate(same % "Q.opticalPrint(ref,'front')")
    t.enter('optPlace', 'window')
    assert t.active('camera') and not t.active('l62') and '窗扣' in p.inner_text('.opt-result')
    assert '长椅在身后' not in p.inner_text('#toast')
    assert p.locator('.opt-finder').evaluate("""el=>{
        const v=paper.getBoundingClientRect(), r=el.getBoundingClientRect();
        return r.top>=v.top && r.bottom<=v.bottom
    }"""), '样片或切换键落到视野外'
    shot(p, 'sample')
    t.link('l62', '.opt-ties ')
    assert '木窗扣' in p.get_attribute('.opt-study', 'aria-label')
    t.cmd('back')
    assert '窗扣' in p.inner_text('.opt-map') and t.active('camera')
    assert p.evaluate("Q.lensEvidence()==='map' && checkState(S)")
    assert p.is_visible('.opt-finder .opt-swap')


def other_camera(p):
    """先试景再选甲机。看过甲机仍可对照刚才的取景，不替乙机作答。"""
    t = map_open(p)
    for op, val in [('optPlace', 'window'), ('optRoll', 'A')]:
        control = p.locator(f'[data-act="{op}"][data-val="{val}"]')
        control.tap() if p.viewport_size['width']<500 else control.click()
    assert '黑边' in p.inner_text('.opt-result') and not t.active('camera')
    assert '甲机' in p.get_attribute('.opt-finder canvas', 'aria-label')
    t.key('.opt-swap', 'Space')
    assert '窗扣' in p.get_attribute('.opt-finder canvas', 'aria-label')
    t.enter('optPlace', 'rail')
    assert p.evaluate('S.tasks.optA && !positionOK() && checkState(S)')
    assert '十秒' in p.inner_text('.opt-result')


def detail(p):
    t = start(p, 'l62')
    t.enter('optFlip')
    control = '.opt-photo [data-w=comparePrint]'
    def offset():
        return p.locator(control).evaluate("el=>el.getBoundingClientRect().top+paper.scrollTop")
    rows = [offset()]
    for part, text in [(2, '照相丁'), (0, '铅笔'), (1, '小半卷'), (0, '铅笔')]:
        t.enter('optDetail', part)
        assert text in p.inner_text('.opt-reading')
        rows.append(offset())
    print('L62 button y', rows, flush=True)
    assert max(rows)-min(rows)<1, rows
    shot(p, 'detail')


def print_jump(p):
    """号已知也不能把启事当作看过。纸面和弹窗两个出口一起核。"""
    t = start(p, 'l62')
    t.enter('optFlip')
    for op in ('comparePrint', 'trace:0', 'trace:1', 'pressPrint'):
        tap(p, op)
    for knows in [False, True]:
        if knows:
            t.cmd('close')
            p.evaluate("flag('postNo'); go('relay'); go('l62')")
            tap(p, 'comparePrint')
        assert not p.evaluate("hasRead('seek')") and p.evaluate("Q.hasPostNumber()") == knows
        for selector in ['.rvPrintEvidence .rvFoot', '.opt-photo .opt-result']:
            note = p.inner_text(selector)
            assert '代转' not in note and '取片' in note, note
        extra = p.locator('#r-l62 .added-links [data-go=relay]').first
        assert '代转' not in extra.inner_text() + (extra.get_attribute('aria-label') or '')
        assert not p.evaluate("hasRead('claim')")
    p.locator('.rvPrintEvidence .rvFoot').scroll_into_view_if_needed()
    shot(p, 'jump')
    t.key('.rvPrintEvidence .rvFoot [data-go="claim-1"]', 'Enter')
    t.route('claim')
    assert p.is_visible('#r-claim-1') and not p.evaluate("hasRead('seek')")
    p.evaluate("go('seek');go('l62')")
    tap(p, 'comparePrint')
    assert '代转' in p.inner_text('.rvPrintEvidence .rvFoot')
    assert p.locator('.opt-photo .primary[data-w="trail:relay"]').count()==1
    assert p.locator('.rvPrintEvidence .rvAccept[data-w="trail:relay"]').count()==1
    tap(p, 'trail:relay')
    t.route('relay')


def scene_time(p):
    start(p, 'l62')
    p.evaluate("QCWorld.flags().noodleAfter=true; QCWorld.enter('hall')")
    scene(p, 'hall')
    spot(p, 'lens')
    tap(p, 'frame')
    for op in ['', 'sight:rail', 'overlayPrint', 'sight:window', 'overlayPrint']:
        if op:
            tap(p, op)
        text = p.inner_text('#rvPanel')
        assert all(v in text for v in ('2008', '复原', '船', '收摊前', 'L62')), text
        assert p.evaluate("QCWorld.flags().noodleAfter && !hasRead('seek')")
    p.locator('.rvFrameTime').scroll_into_view_if_needed()
    shot(p, 'time')


def dispatch(p):
    """核完卷号，才能看到交带人自己的说明。退信留在读到原件以后。"""
    t = start(p, 'seek')
    p.evaluate("go('guest-blue',{all:true})")
    assert not p.locator('.rvReelNote').count()
    p.evaluate("go('blue')")
    t.enter('optCheck')
    top = p.locator('#popup').bounding_box()['y']
    assert not p.locator('.rvReelNote').count()
    for k in ('reel:1', 'index:2', 'fileTape'):
        t.key('#inside [data-w="'+k+'"]', 'Enter')
    first = p.inner_text('.rvCarbon')
    if p.viewport_size['width']>1000:
        assert abs(p.locator('#popup').bounding_box()['y']-top)<2
    assert '退信' not in first and '私下' not in first and '合照' not in first
    assert p.is_visible('#inside .rvReelNote'), first
    assert p.locator('#inside .rvReelNote b').evaluate("""el=>{
        const r=el.getBoundingClientRect(),v=document.querySelector('#popup').getBoundingClientRect();
        return r.top>=document.querySelector('#popup .title').getBoundingClientRect().bottom-1 && r.bottom<=v.bottom
    }"""), '核卷后看不到交带人留言'
    for word in ('小半卷', '3716', '信箱', '室内杂声', '北栈'):
        assert word in p.inner_text('#inside .rvReelNote'), word
    t.link('guest-lost')
    t.route('guest')
    p.locator('#r-guest-lost .quote-text').evaluate("e=>e.scrollIntoView({block:'center'})")
    p.wait_for_function("S.story.returnNote===true")
    p.evaluate("go('blue')")
    t.enter('optCheck')
    note = p.inner_text('#inside .rvReelNote')
    assert all(v in note for v in ('九号窗', '退信', '2009', '信箱', '封面', '3716', '合照', '后来')), note
    assert '后来是否私下联系，没留下记录' in p.inner_text('.rvCarbon')
    assert not t.active('terms') and p.evaluate('checkState(S)')
    p.locator('#inside .rvReelNote').scroll_into_view_if_needed()
    shot(p, 'note')


if __name__ == '__main__':
    cases = [v for v in sys.argv[1:] if not v.startswith('--')] or [
        'placement', 'other_camera', 'detail', 'print_jump', 'scene_time', 'dispatch']
    phone = '--phone' in sys.argv
    width, height = (320, 690) if phone else (1366, 768)
    with browser_pool():
        for name in cases:
            with game(width, height, story=True, has_touch=phone) as page:
                globals()[name](page)
            print('RETAKE', name, width, 'passed', flush=True)
