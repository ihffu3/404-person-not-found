"""试听改过的终点，确认后让后窗先讲。到回应才接上七楼，游客不能借剪口读到私信。"""
from play import game,Player,browser_pool
from refit_tape import enter_page,seam,all_clear,mark,wait_preview,assert_closed,no_overflow
from river import tap,scene
import sys


def make(p):
    t=Player(p)
    enter_page(t,clues=all_clear,track=seam,modern=True)
    t.enter('reelPeak',1)
    t.number('start',49)
    return t


def edge(p):
    t=make(p)
    t.number('end',54.8)
    t.enter('reelAudition')
    wait_preview(p)
    assert not t.active('cut')
    t.number('end',56)
    assert '试听新剪口' in p.inner_text('[data-tape=edge-end]')
    assert not p.is_visible('.tape-sides')
    t.cmd('reelEdge','end')
    p.wait_for_selector('.tape-sides:not([hidden])',timeout=6500)
    before,after=p.locator('.tape-sides section').all_inner_texts()
    assert '哎。' in before and '旁人' not in before,before
    assert '旁人' in after and '哎。' not in after,after
    assert p.evaluate('S.track.end===56&&!S.clues.cut&&!S.story.envelope&&checkState(S)')
    no_overflow(t)
    t.number('end',55.5)
    assert not p.is_visible('.tape-sides')
    t.cmd('reelEdge','end')
    p.wait_for_selector('.tape-sides:not([hidden])',timeout=6500)
    left,right=p.locator('.tape-sides section').all_inner_texts()
    assert '凳脚' in left and '哎。' not in left and '哎。' in right
    t.number('end',56)
    assert not p.is_visible('.tape-sides')
    t.cmd('reelSave')
    assert t.active('cut') and not p.locator('.tape-sides').count()
    t.url('nav.qc/correction');t.cmd('guestSearch');t.url('fm.qc/deck')
    assert_closed(t)
    assert not p.locator('.tape-sides,.tape-note-fold').count()


def recorded(p):
    t=make(p)
    for n in [49,51.8,54.8,55.5]:mark(t,'B',n)
    t.number('end',56)
    return t


def sealed(p):
    t=recorded(p)
    t.cmd('reelSave')
    assert t.active('cut')
    return t


def listen(p):
    t=sealed(p)
    receipt=p.locator('[data-tape=done]')
    assert '哎。' not in receipt.inner_text() and '还看得见路' not in receipt.inner_text()
    assert '信还没寄' in receipt.inner_text()
    fold=receipt.locator('details.tape-note-fold')
    fold.locator('summary').click()
    assert '哎。' in receipt.inner_text() and '还看得见路' in receipt.inner_text()
    fold.locator('summary').click()
    tap(p,'listenDesk')
    scene(p,'windowTape')
    for _ in range(3):
        assert '七楼' not in p.inner_text('#rvStory')
        tap(p,'tapeNext')
    assert '哎。' in p.inner_text('#rvSubtitle')
    assert '七楼' in p.inner_text('#rvStory') and '还看得见路' in p.inner_text('#rvStory')
    tap(p,'replayCut')
    assert '七楼' not in p.inner_text('#rvStory')
    tap(p,'closeTape')
    assert p.evaluate('!S.story.envelope&&!S.ending&&checkState(S)')
    t.route('deck')


if __name__=='__main__':
    with browser_pool():
        for task in sys.argv[1:] or ['edge','listen']:
            for w in ([390,1366] if task=='edge' else [320,390,1366]):
                with game(w,822,has_touch=w<500,reduced_motion='reduce') as p:
                    globals()[task](p)
                    print('PASS',task,w,flush=True)
