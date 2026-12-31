"""剪报原楼可直达。读圆剪报、十份索引、读整帖三种动作都不能代替贴纸判断。"""
import sys
from play import game,Player,browser_pool
from dawn_beacons import active
from dawn_chain import fit,visit,open_table


def paper(t):
    p=t.p
    turn=p.locator('#r-copies-4 details.qr-round')
    assert turn.is_visible()
    btn=turn.locator('summary')
    assert '阿芳' in p.inner_text('#r-copies-4') and '拿碗扣着剪' in p.inner_text('#r-copies-4')
    assert '港口快讯' not in turn.inner_text()
    front=turn.locator('canvas:visible').evaluate('c=>c.toDataURL()')
    btn.press('Enter')
    assert '修伞' in turn.inner_text() and '港口快讯' in turn.inner_text()
    assert turn.locator('canvas:visible').evaluate('c=>c.toDataURL()')!=front
    fit(p,'#paper')
    p.reload()
    assert '港口快讯' in turn.inner_text()
    btn=turn.locator('summary')
    btn.press('Space')
    assert '港口快讯' not in turn.inner_text()


def verify(t,which):
    p=t.p
    active(t,at='copies',size=2 if which=='small' else 1,full=which=='old')
    if which=='old':
        assert p.locator('.reply:visible').count()>=13 and not p.locator('.qr-round').count()
        return
    if which in ('legacy','round'):
        saved=['reading/roundCut'] if which=='round' else ['reading/copies-6','reading/copies-10']
        p.evaluate("keys=>{here().open=keys;refresh()}",saved)
        if which=='round':
            assert p.is_visible('#r-copies-4 .qr-round[open] .qr-back')
        assert p.is_visible('#r-copies-6') and p.is_visible('#r-copies-11')
        p.reload()
        assert p.is_visible('#r-copies-6') and p.is_visible('#r-copies-11')
        p.locator('.rvPaperPair > .rvBehind > summary').press('Enter')
        assert not p.is_visible('#r-copies-11')
        t.key('.proof-later > summary','Enter')
        t.link('copies-2','.proof-later ')
        t.cmd('back')
        assert not p.is_visible('#r-copies-6') and not p.is_visible('#r-copies-11')
        p.reload()
        assert not p.is_visible('#r-copies-6') and not p.is_visible('#r-copies-11')
        p.locator('.rvPaperPair > .rvBehind > summary').press('Enter')
        if which=='round':assert p.is_visible('#r-copies-4 .qr-round[open] .qr-back')
        assert p.evaluate('checkState(S)&&!S.clues.fold&&!S.clues.cite')
        return
    if which=='done':
        p.evaluate("S.clues.fold=true;refresh()")
        assert not p.locator('.proof-edges [data-go]:visible').count()
        assert not p.locator('.found [data-act=unfold]').count()
        assert p.is_visible('.proof-sorted [data-go=topic]')
        p.locator('.proof-edges summary').press('Enter')
        assert p.locator('.proof-edges [data-go]:visible').count()==10
        fit(p,'#paper')
        t.link('copies-7','.proof-edges ')
        assert p.is_visible('#r-copies-7') and not p.is_visible('#r-copies-7 mark')
        t.cmd('back')
        assert p.is_visible('.proof-edges [data-go=copies-7]')
        t.cmd('unfold')
        assert p.locator('.reply:visible').count()>=13
        return
    original=p.locator('.rvPaperPair > .rvBehind > summary')
    assert original.inner_text()=='原帖和 13 条回复'
    assert p.locator('.rvPaperPair .reply[id^="r-copies"]').count()==13
    assert not p.locator('.reply:visible').count()
    assert not p.locator('.proof-later [data-go]:visible').count()
    t.key('.proof-later > summary','Enter')
    for key in ('copies-1','copies-2','copies-5'):
        assert not p.is_visible('#r-'+key)
        t.link(key,'.proof-later ')
        assert p.is_visible('#r-'+key) and p.is_visible('#r-'+key+' [data-go]')
        assert p.locator('.qr-fold .reply[id^="r-copies"]').count()==9
        t.cmd('back')
    original.press('Enter')
    assert p.locator('.reply:visible').count()==13
    paper(t)
    original.press('Enter')
    assert not p.locator('.reply:visible').count()
    assert p.evaluate('checkState(S)&&!S.clues.fold&&!S.clues.cite')
    fit(p,'#paper')


def scraps(t):
    p=t.p
    open_table(t)
    hues=[]
    for i in range(3):
        t.enter('inqStrip',i)
        q=p.locator('.chain-cutting:visible .chain-quote')
        assert q.is_visible()
        hues.append(q.evaluate("n=>getComputedStyle(n).backgroundColor"))
        fit(p)
    assert len(set(hues))==3,hues
    assert not t.active('fold')


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['desk','small','done','old','legacy','round','strips']:
            with game(*((320,675) if k=='small' else (390,844) if k=='done' else (1366,768)),story=True,reduced_motion='reduce') as p:
                p.set_default_timeout(4100)
                t=Player(p)
                if k=='strips':
                    active(t,at='copies')
                    scraps(t)
                else:verify(t,k)
                print(k,'OK',flush=True)
