"""在剪报桌展读原页，原文、引文号与站内页面一致。随时放下，不把下一份算成已读。"""
from play import Player,browser_pool,game
from dawn_beacons import active
from dawn_inquiry import visit,fits
import sys


def desk(p):
    t=Player(p)
    active(t,at='copies')
    return t


def verify(p,aside=False):
    t=desk(p)
    before=p.evaluate('tab().at')
    def direction(target):
        result=p.evaluate("""()=>{
          const step=taskNote('spread'),b=document.querySelector(step.selector)
          return [step.target,b?.dataset.act,b?.dataset.val]
        }""")
        assert result[:2]==['@locate','readCutting' if target else 'fold'],result
        if target:assert result[2]==target,result
    direction('source')
    assert '楼主' in p.evaluate("taskNote('renew').label")
    papers=p.locator('.proof-spread .proof-scrap')
    assert '疑似' not in papers.first.inner_text()
    assert 'B4-0816-07' not in p.inner_text('.proof-spread')
    assert not p.locator('.proof-spread .scrap-number').count()
    assert not p.evaluate('hasRead("source")||hasRead("reprint")')
    t.enter('readCutting','source')
    t.route('copies')
    sheet=p.locator('#inside .press-original')
    assert p.evaluate('hasRead("source")&&!hasRead("reprint")')
    direction('reprint')
    assert p.evaluate('R.source.text') in sheet.inner_text()
    assert '疑似失踪' in sheet.inner_text() and 'B4-0816-07' in sheet.inner_text()
    fits(p,'#inside','.press-original')
    if aside:
        t.cmd('close')
        p.reload()
        t.route('copies')
        assert p.evaluate("hasRead('source')&&!hasRead('reprint')&&!S.clues.fold")
        assert '疑似' in papers.first.inner_text() and '失踪' not in papers.nth(1).inner_text()
    t.cmd('readCutting','reprint')
    t.route('copies')
    assert '疑似' not in sheet.inner_text() and p.evaluate('R.reprint.text') in sheet.inner_text()
    assert 'B4-0816-07' in sheet.inner_text()
    assert p.evaluate("hasRead('source')&&hasRead('reprint')&&!S.clues.fold")
    fits(p,'#inside','.press-original')
    direction('')
    t.enter('fold')
    assert p.evaluate('tab().at')==before
    assert p.is_visible('.proof-words')
    t.cmd('inqCompareWord','姑娘')
    assert p.is_visible('.proof-words') and not t.active('fold')
    t.cmd('inqSlide')
    for pick in ['0:reprint','1:unknown','2:other']:t.cmd('inqSort',pick)
    t.cmd('inqCheck')
    assert t.active('fold') and p.evaluate('checkState(S)')


def quiet(p):
    t=desk(p)
    p.evaluate("""()=>{
     S.clues.path=true;S.river.flags.returnedPhoto=true;go('seek');go('copies')
    }""")
    assert p.evaluate("stage()==='spread'&&checkState(S)")
    markers=p.locator('.proof-spread .scrap-word,.proof-spread .scrap-number')
    lines="""els=>els.map(e=>{const s=getComputedStyle(e);
        return s.borderBottomStyle==='dotted'&&s.borderBottomColor!=='rgba(0, 0, 0, 0)'
    })"""
    assert markers.count()==0 and p.locator('.paper-turn').count()==2
    t.enter('hint')
    assert '两家都去过现场吗' in p.inner_text('#inside')
    t.cmd('close')
    assert not t.active('fold') and not p.evaluate("hasRead('source')||hasRead('reprint')")
    t.enter('readCutting','source')
    t.cmd('close')
    assert markers.count()==2 and not any(markers.evaluate_all(lines))
    t.enter('typo','source')
    assert p.is_visible('.proof-spread.match-typo')
    t.enter('ringSource','source')
    assert p.is_visible('.proof-spread.match-number')
    t.enter('readCutting','reprint')
    t.cmd('close')
    assert markers.count()==4 and not any(markers.evaluate_all(lines))
    t.enter('hint')
    t.enter('hint')
    assert '编号' in p.inner_text('#inside')
    t.cmd('close')
    assert all(markers.evaluate_all(lines))
    assert not t.active('fold')


def link(p):
    t=desk(p)
    t.link('reprint','.paperStack ')
    t.route('reprint')
    t.cmd('back')
    t.route('copies')
    t.cmd('readCutting','source')
    assert '疑似' in p.inner_text('.press-original')
    t.link('source','#inside ')
    t.route('source')
    assert not t.active('fold') and p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for task in sys.argv[1:] or ['verify','aside','link','quiet']:
            for w in [320,390,1366]:
                with game(w,812,has_touch=w<500,reduced_motion='reduce',story=True) as p:
                    if task=='aside':verify(p,True)
                    else:globals()[task](p)
                    print('PASS',task,w,flush=True)
