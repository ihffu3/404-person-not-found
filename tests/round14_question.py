"""问题由玩家当时查到的材料决定。继续查到后窗也不会改写寄信人的原句。"""
from play import Player,game,browser_pool
from round9_post import draft
from refit_parcel import visit,w
import sys


def compare(p):
    t=draft(p)
    q=p.locator('[data-w="ask:lens"]')
    assert not p.evaluate('S.clues.l62||S.clues.camera')
    assert q.inner_text()=='你和拍照的人打过招呼吗？'
    w(p,'ask:lens')
    assert p.evaluate("S.story.parcel.question==='greet'&&checkState(S)")
    p.reload()
    assert '窗' not in q.inner_text() and q.get_attribute('aria-pressed')=='true'
    visit(p,'show')
    if not p.is_visible('.opt-map'):p.locator('details:has(.opt-map)>summary').first.click()
    t.cmd('optRoll','B')
    t.cmd('optPlace','window')
    t.link('l62','.opt-ties ')
    assert p.evaluate("Q.lensEvidence()==='map'")
    visit(p,'relay')
    assert '窗' not in q.inner_text() and q.get_attribute('aria-pressed')=='true'
    w(p,'ask:lens')
    assert q.inner_text().startswith('隔着窗') and q.get_attribute('aria-pressed')=='false'
    w(p,'ask:lens')
    assert p.evaluate("S.story.parcel.question==='wave'&&checkState(S)")
    p.reload()
    assert '窗' in q.inner_text() and q.get_attribute('aria-pressed')=='true'
    assert p.evaluate("!Q.goodParcel({question:'other'})&&!Q.goodParcel({question:'constructor'})")
    assert not p.evaluate("S.clues.l62||received('request')")


if __name__=='__main__':
    with browser_pool():
        for width in [390,1366]:
            with game(width,844,story=True,reduced_motion='reduce') as p:
                compare(p)
                print('PASS',width,flush=True)
