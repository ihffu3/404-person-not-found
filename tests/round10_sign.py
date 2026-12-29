"""先查暗房和蓝单，或先查机位和印样。只少掌机署名时在信旁核签。"""
import sys
from play import game,Player,browser_pool
from refit_parcel import visit,w
from round9_post import draft
from refit_ticket import fits


def paper(t):
    p=t.p
    visit(p,'show')
    if not p.is_visible('.opt-map'):p.locator('details:has(.opt-map)>summary').first.click()
    t.cmd('optRoll','B');t.cmd('optPlace','window')
    t.link('l62','.opt-ties ')
    assert p.evaluate("Q.lensEvidence()==='map'&&!Q.lensCheck().ready")
    t.cmd('optFlip');t.enter('optDetail',1)
    assert '小半卷' in p.inner_text('.opt-reading')
    assert not t.active('l62')


def blue(t):
    p=t.p
    visit(p,'blue');t.cmd('optCheck')
    for key in ('reel:1','index:0','fileTape'):w(p,key)
    assert not t.active('catalog') and not p.evaluate('Q.lensCheck().ready')
    w(p,'index:2');w(p,'fileTape')
    assert t.active('catalog') and p.evaluate('S.river.flags.take===1')
    t.cmd('close')
    visit(p,'relay')


def confirm(p,origin):
    t=draft(p,origin)
    paper(t)
    visit(p,'relay')
    w(p,'ask:prints')
    assert not p.is_visible('[data-w=letterCheck]')
    blue(t)
    assert p.evaluate('Q.lensCheck().ready&&!S.clues.l62&&!canRelay()')
    assert 'B-02' in p.inner_text('.parcel-wait')
    assert '窗扣' in p.inner_text('.parcel-wait') and '摄制' in p.inner_text('.parcel-wait')
    p.reload()
    assert p.is_visible('[data-w=letterCheck]')
    w(p,'letterCheck')
    assert p.is_visible('.rvBackSlip') and p.locator('.rvRecord').count()==2
    assert p.evaluate("here().id==='relay'&&!S.clues.l62Operator&&!S.clues.l62")
    assert '照相丁' in p.inner_text('[data-w=pressRail]')
    w(p,'pressRail')
    assert '冲印' in p.inner_text('.rvSlipTip') and not t.active('l62')
    t.cmd('close')
    assert p.is_visible('[data-w=letterCheck]') and not t.active('l62')
    w(p,'letterCheck','key')
    fits(p,'.rvRegisterPair')
    w(p,'pressPrint','key')
    assert p.is_visible('.parcel-enclosure')
    assert p.evaluate("here().id==='relay'&&S.clues.l62&&S.clues.l62Operator&&S.river.flags.l62Via==='map'&&!canRelay()")
    assert p.evaluate('S.story.parcel.question')=='prints'
    assert t.active('memberSlip')==origin and not p.evaluate("received('request')")
    p.reload()
    assert not p.is_visible('[data-w=letterCheck]') and p.is_visible('.parcel-enclosure')
    w(p,'attach:title');w(p,'attach:'+origin)
    assert p.evaluate('canRelay()&&checkState(S)')


def glass(p):
    t=draft(p)
    paper(t)
    visit(p,'l62')
    t.enter('optDetail',0)
    t.enter('optDetail',1)
    assert p.evaluate('Q.lensCheck().ready&&!S.clues.l62')
    assert p.locator('[data-w=comparePrint]').count()==1
    assert p.is_visible('.opt-result [data-w=comparePrint]')
    assert '摄制记录' in p.inner_text('.opt-result [data-w=comparePrint]')
    w(p,'comparePrint')
    w(p,'pressPrint')
    assert t.active('l62Operator') and not p.evaluate("received('request')")
    assert p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['card','slip','glass','tiny']:
            width,height={'card':(820,1180),'slip':(1366,768),'glass':(390,844),'tiny':(320,675)}[k]
            with game(width,height,story=True,reduced_motion='reduce',has_touch=width<=820,is_mobile=width<=820) as p:
                if k=='glass':glass(p)
                else:confirm(p,'claim-1' if k=='slip' else 'errata')
                print('OK',k,flush=True)
