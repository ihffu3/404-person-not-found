"""资料室与双轨页面。python -B tests/dawn_studio.py [--shots] [用例名 ...]"""
import sys
import play
from play import Player, browser_pool, game
from refit_tape import all_clear, assert_closed, enter_page, heard, no_overflow, seam, visible_controls


def shot(t, name):
    if '--shots' not in sys.argv:
        return
    folder = play.OUT / 'dawn' / 'studio'
    folder.mkdir(exist_ok=True, parents=True)
    width = t.p.viewport_size['width']
    size = t.p.evaluate('S.size')
    t.p.screenshot(path=folder / f'{name}-{width}-{size}.png')


def cabinet(t):
    p = t.p
    enter_page(t, 'register', modern=True)
    shot(t, 'register')
    assert '丁师傅' in p.inner_text('#r-register')
    assert p.is_visible('#r-register [data-go=guest-blue]')
    assert not p.is_visible('#r-register [data-go=radio]'), '翻柜时先收起节目资料库'
    t.enter('category', 'noise')
    assert p.is_visible('.rvTapeShelf [data-go=blue]')
    assert '退信' not in p.inner_text('#r-register')
    t.click('#r-register .rvBehind > summary')
    assert p.is_visible('#r-register [data-go=spnParcel]') and p.is_visible('#r-register [data-go=radio]')
    t.link('blue', '.rvTapeShelf ')
    assert not t.active('catalog')
    assert not p.locator('[data-year-slide="2009"]').count()
    visible_controls(t, '.opt-original', '[data-act=optCheck]', '.opt-details', '.rvTapeBack')
    t.enter('optDetail', 1)
    assert '后窗' in p.inner_text('.opt-reading')
    t.enter('optCheck')
    for key in ('reel:1', 'index:2', 'fileTape'):
        t.world(key)
    t.enter('agree')
    assert t.active('catalog') and t.active('terms')
    t.cmd('close')
    shot(t, 'verified')
    visible_controls(t, '.opt-result', '.rvTapeBack .primary')
    t.link('deck', '.rvTapeBack ')
    assert_closed(t)


def originals(t):
    p = t.p
    for full in (False, True):
        p.evaluate('v=>S.river.flags.fullWeb=v', full)
        for page, keyword in (('blue', '开放检索'), ('terms', '原件未作人物标注')):
            enter_page(t, page, modern=True)
            shot(t, page + ('-full' if full else ''))
            source = p.locator('#r-' + page + ' > .rvBehind')
            if source.get_attribute('open') is None:
                source.locator(':scope > summary').click()
            assert keyword in source.inner_text(), '展开一次就应读到原件'
            assert source.locator('.by time').is_visible() and source.locator('[data-act=clip]').is_visible()
            assert not t.active('terms') and not t.active('catalog')
            p.reload()
            assert keyword in p.inner_text('#r-' + page)
            # 旧档可能展开了内层释文，又亲手收起外层纸袋。
            p.evaluate("""id=>{
                const title=paper.querySelector('.rvBehind > summary').textContent;
                Object.assign(here(),{open:[id],folds:['source/'+title]});
                refresh();
            }""", page)
            assert keyword not in p.inner_text('#r-' + page), '沿用手动合起的原件'
            source.locator(':scope > summary').click()
            assert keyword in source.inner_text()


def splice(t):
    p = t.p
    enter_page(t, clues=all_clear, track=seam, modern=True)
    shot(t, 'seam')
    assert heard(t)[:2] == ('00:10.0', '00:47.0')
    assert '毛豆' not in p.inner_text('#paper')
    assert p.inner_text('.qc-deck').count('甲片已结束') == 1, '断点只讲一次'
    assert p.is_visible('[data-tape=next].primary')
    assert '下一处' in p.inner_text('#reel-note') and '乙卷' in p.inner_text('#reel-note')
    assert '后段' in p.inner_text('[data-tape=play]')
    t.enter('reelPeak', 1)
    shot(t, 'cut')
    assert '毛豆' in heard(t)[2]
    assert not p.is_visible('[data-act=reelEdge]'), '尚未选边缘时不提供空的重听操作'
    fields = p.locator('.tape-point :is(input,[data-act=reelTake])')
    before = fields.evaluate_all('els=>els.map(el=>el.getBoundingClientRect().left)')
    t.enter('reelTake', 'start')
    assert p.is_visible('[data-act=reelEdge][data-val=start]')
    assert not p.is_visible('[data-act=reelEdge][data-val=end]')
    for _ in range(4):
        t.enter('reelPeak', 1)
    anchors='.tape-actions [data-act=reelSave],.tape-help summary,.tape-point [data-act=reelTake]'
    track=lambda:p.locator(anchors).evaluate_all('els=>els.map(el=>el.getBoundingClientRect().top)')
    pos=track()
    t.enter('reelTake', 'end')
    assert max(abs(a-b) for a,b in zip(track(),pos)) < 2,(pos,track())
    assert p.locator('[data-act=reelEdge]:visible').count() == 2
    assert fields.evaluate_all('els=>els.map(el=>el.getBoundingClientRect().left)') == before, '标边缘后输入框和标记键留在原位'
    visible_controls(t, '[data-tape=waveA]', '[data-tape=waveB]', '[data-tape=start]',
                     '[data-tape=end]', '[data-act=reelAudition]', '[data-act=reelSave]')
    shot(t, 'edges')
    t.enter('reelSave')
    assert t.active('cut') and not p.inner_text('[data-tape=audition]')
    assert p.is_visible('[data-tape=done] .primary:focus')


def resume(t):
    p = t.p
    enter_page(t, clues='catalog consent l62 sync', track=seam, modern=True)
    assert_closed(t)
    assert not p.is_visible('[data-tape=seam].primary'), '已经在断点，无需重复定位'
    t.enter('reelPlay')
    assert p.is_visible('[data-tape=access] [data-go=terms]:focus')
    p.keyboard.press('Enter')
    t.route('terms')
    t.enter('agree')
    assert p.is_visible('.rvMandate [data-go=deck].primary:focus')
    assert not p.is_visible('#r-terms [data-go=relay]'), '已收回信，无需再次代转'
    t.click('#r-terms .rvBehind > summary')
    assert p.is_visible('#r-terms .rvBehind [data-go=relay]')
    t.link('deck', '.rvMandate ')
    assert heard(t)[:2] == ('00:10.0', '00:47.0')
    assert '毛豆' not in p.inner_text('#paper')
    assert not p.is_visible('#r-deck [data-go=blue]')
    t.key('.tape-origin > summary','Enter')
    t.link('blue', '#r-deck ')
    assert not p.is_visible('#r-blue [data-go=show]'), '已核机位，原页可在移交记录中重看'
    t.click('#r-blue .rvBehind > summary')
    assert p.is_visible('#r-blue .rvBehind [data-go=show]')
    assert p.is_visible('#r-blue .rvBehind [data-go=guest-blue]')


def receipt(t):
    p = t.p
    for w, h, size in ((390, 844, 1), (1280, 720, 1), (1280, 720, 2), (390, 844, 2)):
        p.set_viewport_size(dict(width=w, height=h))
        enter_page(t, clues=all_clear+' cut', track=seam, size=size)
        shot(t, 'slip')
        assert '此前已核' in p.inner_text('[data-tape=done]')
        assert p.locator('[data-tape=done]').bounding_box()['y'] < p.locator('.tape-panel').bounding_box()['y'], '回访先读到剪辑单'
        if size == 1:
            visible_controls(t, '.tape-slip', '[data-act=reelReplay]')
        no_overflow(t)
        assert not p.inner_text('[data-tape=audition]')
        t.enter('reelReplay')
        assert '毛豆' in heard(t)[2]
        visible_controls(t, '[data-tape=caption]', '[data-tape=play]')
        t.enter('reelPlay')
        no_overflow(t)


def sizes(t):
    p = t.p
    for w, h, size in ((1280, 720, 1), (1366, 768, 1), (390, 844, 1), (1280, 720, 2), (390, 844, 2)):
        p.set_viewport_size(dict(width=w, height=h))
        for page in ('register', 'blue', 'terms', 'deck'):
            enter_page(t, page, size=size, modern=True)
            if w == 390 or size == 2 or page == 'deck':
                shot(t, page)
            no_overflow(t)
        assert_closed(t)
        enter_page(t, clues=all_clear, track=seam, size=size)
        t.enter('reelPeak', 1)
        if size == 1:
            visible_controls(t, '[data-tape=caption]', '[data-tape=next]', '[data-tape=start]', '[data-tape=end]')
        t.enter('reelTake', 'start')
        t.number('end', 56)
        no_overflow(t)
        shot(t, 'points')
        t.number('end', 0)
        assert not p.is_visible('[data-act=reelEdge][data-val=end]'), '清空终点后不应留下重听末尾'


if __name__ == '__main__':
    names = [k for k in sys.argv[1:] if not k.startswith('--')]
    with browser_pool():
        for case in (cabinet, originals, splice, resume, receipt, sizes):
            if names and case.__name__ not in names:
                continue
            with game(1280, 720, has_touch=case in (receipt, sizes)) as page:
                page.evaluate('S.river.flags.fullWeb=false')
                case(Player(page))
            print(case.__name__, 'ok', flush=True)
