"""多开标签时回剪辑留在原标签。写信换问句时附件留在手边。"""
from play import game,browser_pool,Player
from round9_post import draft
from refit_parcel import w
from projection import simple,scene,tap
import sys


def position(p):
    return p.locator('[data-w="attach:title"]').evaluate('e=>{let r=e.getBoundingClientRect();return [r.x,r.y,paper.scrollTop]}')


def attachments(p):
    draft(p)
    p.evaluate("S.clues.l62=true;render()")
    q=p.locator('[data-w="ask:prints"]')
    q.scroll_into_view_if_needed()
    if p.viewport_size['width']==1152:
        assert p.locator('#parcelOrder span').evaluate("""s=>{
           const r=document.createRange();r.selectNodeContents(s);return r.getClientRects().length===1
        }"""),p.inner_text('#parcelOrder')
    before=position(p)
    w(p,'ask:prints')
    after=position(p)
    assert all(abs(x-y)<2 for x,y in zip(before,after)),(before,after)
    w(p,'ask:lens')
    assert all(abs(x-y)<2 for x,y in zip(after,position(p)))
    w(p,'attach:title')
    assert p.locator('[data-w="attach:title"]').get_attribute('aria-pressed')=='true'
    w(p,'attach:rumor')
    assert '退回' in p.inner_text('.parcel-status')


def tabs(p):
    t=Player(p)
    simple(t)
    p.evaluate("""()=>{
        go('errata');here().streetSeat=true;QCWorld.flags().onWalk=true;
        go('deck',{},true)
    }""")
    t.route('deck')
    assert p.evaluate("QCWorld.streetSeat()?.v.id==='errata'")
    q=p.locator('[data-w=listenDesk]')
    q.scroll_into_view_if_needed()
    prev=p.evaluate('[S.active,paper.scrollTop]')
    tap(p,'listenDesk');scene(p,'windowTape')
    for _ in range(3):tap(p,'tapeNext')
    tap(p,'closeTape')
    assert p.evaluate("here().id==='deck'"),p.evaluate("here().id")
    assert p.evaluate("QCWorld.streetSeat()?.v.id==='errata'")
    cur=p.evaluate('[S.active,paper.scrollTop]')
    assert prev[0]==cur[0] and abs(prev[1]-cur[1])<=2,(prev,cur)
    assert p.is_visible('[data-w=listenDesk]:focus')
    p.evaluate('QCWorld.returnToSeat()')
    t.route('errata')
    assert p.evaluate('!QCWorld.streetSeat()&&checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for k,width,height in [('both',393,852),('ask',1152,720),('small',390,780),('flat',768,1024)]:
            if len(sys.argv)>1 and k not in sys.argv[1:]:continue
            with game(width,height,story=k!='both',reduced_motion='reduce') as p:
                (tabs if k=='both' else attachments)(p)
                print('PASS',k,flush=True)
