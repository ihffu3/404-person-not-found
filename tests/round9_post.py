"""代转问题要能回查留言。机位证据和亲手放大的窗扣会被认出，仍需核签。"""
import sys
from play import game,Player,browser_pool
from refit_parcel import view,visit,signature,shot,w


def draft(p,origin='errata',size=1):
    t=Player(p)
    view(p,size=size)
    signature(p,origin,False)
    p.evaluate("""()=>{
        Object.assign(S.river.flags,{yearA:2016,yearB:2017,crossYears:true,renewed:true});
        Object.assign(S.clues,{only:true,sub:true});
        go('migrate');go('rules');go('relay')
    }""")
    return t


def order(p,origin,size):
    t=draft(p,origin,size)
    assert not t.active('l62')
    assert bool(p.evaluate('S.story.sawClaim'))==(origin=='claim-1')
    note=p.locator('#parcelOrder')
    assert note.locator('[data-go="claim-1"]').is_visible()
    assert note.evaluate("""n=>n.getBoundingClientRect().bottom<=document.querySelector('[data-w="ask:prints"]').getBoundingClientRect().top+1""")
    shot(p,'post')
    w(p,'ask:lens')
    t.link('claim-1','#parcelOrder ')
    assert '两张五寸' in p.inner_text('#r-claim-1')
    t.cmd('back')
    assert t.active('memberSlip')==origin and '勘误' not in p.inner_text('#parcelOrder')
    assert p.locator('[data-w="ask:lens"]').get_attribute('aria-pressed')=='true'
    assert bool(p.evaluate('S.story.sawClaim'))==(origin=='claim-1')
    w(p,'ask:prints')
    p.reload()
    assert p.locator('[data-w="ask:prints"]').get_attribute('aria-pressed')=='true'
    assert not p.evaluate("received('request')||canRelay()")
    shot(p,'postChosen')


def window(p):
    t=draft(p)
    visit(p,'show')
    if not p.is_visible('.opt-map'):p.locator('details:has(.opt-map)>summary').first.click()
    t.cmd('optRoll','B');t.cmd('optPlace','window')
    t.link('l62','.opt-ties ')
    assert p.evaluate("Q.lensEvidence()==='map'&&Q.lensCheck().need===1")
    t.cmd('optDetail',2)
    assert p.evaluate("Q.lensCheck().need===1")
    visit(p,'relay')
    assert '挡雨板' in p.inner_text('.parcel-wait')
    visit(p,'l62')
    t.enter('optDetail',0)
    p.reload()
    assert p.evaluate("Q.lensCheck().ready&&!S.clues.l62&&!S.clues.l62Operator")
    visit(p,'relay')
    msg=p.inner_text('.parcel-wait')
    assert '窗扣' in msg and '摄制' in msg and '现场凭据待核' not in msg
    assert not p.evaluate('canRelay()')
    visit(p,'l62')
    t.cmd('optFlip')
    w(p,'comparePrint')
    assert p.locator('.rvRecord').count()==2 and not t.active('l62')
    w(p,'pressPrint')
    assert t.active('l62') and t.active('l62Operator') and p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['slip','window','big','claim']:
            with game(*((320,675) if k=='big' else (390,844) if k=='claim' else (1366,768)),story=True,reduced_motion='reduce') as p:
                p.set_default_timeout(5800)
                if k=='window':window(p)
                else:order(p,'claim-1' if k=='claim' else 'errata',2 if k=='big' else 1)
                print(k,'OK')
