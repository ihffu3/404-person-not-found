"""纸角的旧留言仍归午后，本次借章的回话另落校对席时间。"""
import sys
from play import Player,game,browser_pool
from refit_keepsakes import corner


def run(p):
    t=Player(p)
    t.cmd('shoot')
    t.url('paper.qc/cnrDesk')
    assert not p.locator('.cnrNow').count()
    assert not p.evaluate('pageAllowed(R.cnrTeacher)||pageAllowed(R.cnrThank)')
    corner(t,0)
    for n,words in enumerate(['三块五','旧刊','鸡蛋']):
        if n:t.enter('cnrSeal',n)
        msg=p.locator('.cnrCard .cnrNow')
        assert msg.is_visible(),n
        assert words in msg.inner_text() and '九号窗' in msg.inner_text()
        assert '新留言' not in p.inner_text('.cnrCard')
        at=msg.locator('time').get_attribute('datetime').replace('T',' ')
        assert p.evaluate('v=>Q.goodReplyTime(v)&&S.tasks.cnr.stampedAt===v',at)
        assert at>'2023-08-17 13:32'
        assert msg.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        p.reload()
        assert at==p.locator('.cnrNow time').get_attribute('datetime').replace('T',' ')
        assert p.evaluate("checkState(S)")
    t.link('cnrThank','.cnrCard ')
    assert '13:04' in p.inner_text('#r-cnrThank')
    t.link('hutcoin-2','#r-cnrThank ')
    assert '鸡蛋' in p.inner_text('#r-hutcoin-2 .cnrReceipt')
    t.url('paper.qc/cnrDesk')
    p.evaluate("delete S.tasks.cnr.stampedAt; delete S.tasks.echoStamp?.['hutcoin-2'];persist()")
    p.reload()
    assert not p.locator('.cnrNow time').count() and '未留存' in p.inner_text('.cnrNow')
    p.evaluate("S.guest=true;refresh()")
    assert not p.locator('.cnrNow,.cnrReceipt').count()


if __name__=='__main__':
    with browser_pool():
        for w in sys.argv[1:] or ('1280','390','320'):
            with game(int(w),800,has_touch=int(w)<500) as p:
                p.set_default_timeout(4500)
                run(p)
                print(w,'PASS')
