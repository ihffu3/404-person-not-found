"""从图址摘录新图、值班原簿和副本，再叠图。已夹的图文不占第二格。"""
from play import Player,game,browser_pool
from refit_ticket import begin
import sys


def pick(t,which):
    p=t.p
    begin(p,'R')
    t.link('now')
    if which!='one':t.cmd('clip','now')
    t.link('ledger')
    p.get_by_text('值班原簿、收件时间与原图',exact=True).click()
    t.cmd('clip','ledger')
    t.link('old')
    t.cmd('clip','old')
    if which=='extra':
        p.evaluate("clip('old','灯刚亮');clipImage('old',75,64)")
        t.cmd('close')
    t.cmd('compare');t.click('#rvThen');t.click('#rvNow')
    return p.inner_text('#ticketKeep [data-act=pair]')


def verify(t,which):
    p=t.p
    button=pick(t,which)
    assert not t.active('pair')
    before=p.evaluate("S.clips.map(c=>c.key)")
    t.cmd('pair')
    expected=5 if which=='extra' else 3
    assert p.locator('#inside .scrap').count()==expected,p.evaluate("S.clips.map(c=>[c.id,c.image])")
    assert button==('补夹新图' if which=='one' else '看已夹的两张'),button
    assert t.active('pair') and not t.active('path')
    assert p.evaluate("S.clips.filter(c=>c.image!=null&&c.x==null).every(c=>c.quote===R[c.id].text)")
    assert p.evaluate("S.clips.some(c=>c.id==='ledger'&&c.quote===R.ledger.detail)")
    assert p.evaluate("S.clips.map(c=>c.key)")[-len(before):]==before
    assert p.evaluate("checkState(S)&&S.clips.filter(c=>c.image!=null&&c.x==null).length===2")
    if which=='extra':
        assert p.evaluate("S.clips.some(c=>c.quote==='灯刚亮'&&c.image==null)&&S.clips.some(c=>c.x===75)")
    t.cmd('close')
    t.cmd('clip','old')
    p.reload();t.route('old')
    assert p.evaluate("S.clips.length")==expected
    t.cmd('compare')
    assert '看已夹的两张' in p.inner_text('#ticketKeep')
    t.cmd('pair')
    assert p.evaluate("S.clips.length")==expected


if __name__=='__main__':
    with browser_pool():
        for k,w in [('both',820),('one',390),('extra',1320)]:
            if len(sys.argv)>1 and k not in sys.argv[1:]:continue
            with game(w,1180 if w==820 else 844,story=True,is_mobile=w<850,has_touch=w<850,reduced_motion='reduce') as p:
                verify(Player(p),k);print('PASS',k,flush=True)
