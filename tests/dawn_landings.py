"""离线复测点点画板、北门六张纸和小游戏的按钮顺序，以及大字版的证据首屏。python -B tests/dawn_landings.py --all"""
import sys

from play import OUT, Player, browser_pool, game
from refit_reading import settings, visit


def snap(p, name):
    if '--shots' not in sys.argv: return
    path=OUT/'dawn'/'sitesB'
    path.mkdir(parents=True,exist_ok=True)
    p.locator('#paper').screenshot(path=path/(name+'.png'))


def visible(p, selector, count=1):
    boxes=p.evaluate("""selector=>{
        const v=paper.getBoundingClientRect()
        return [...paper.querySelectorAll(selector)].filter(el=>el.checkVisibility()).map(el=>{
            const r=el.getBoundingClientRect()
            return [r.width,r.height,r.left-v.left,r.right-v.right,r.top-v.top,r.bottom-v.bottom]
        })
    }""",selector)
    assert len(boxes)==count,(selector,boxes)
    assert all(w>0 and h>0 and l>=-1 and r<=1 and a>=-1 and b<=1 for w,h,l,r,a,b in boxes),(selector,boxes)


def fit(p):
    assert p.evaluate("paper.scrollWidth<=paper.clientWidth+1 && checkState(S)"),p.viewport_size


def art(p,selector):
    return p.locator(selector).first.evaluate("c=>c.toDataURL()")


def clips(t):
    p=t.p
    visit(p,'pxdBoard')
    t.key('[data-pxd-board]','Space')
    t.enter('pxdClips')
    assert p.is_visible('[data-act=pxdSave]:focus')
    snap(p,'clips-'+str(p.viewport_size['width']))
    visible(p,'[data-act=pxdSlot]',3)
    visible(p,'[data-act=pxdSave]')
    fit(p)
    t.enter('pxdSave')
    t.cmd('pxdClips')
    assert p.is_visible('[data-act=pxdHang]:focus')
    visible(p,'[data-act=pxdHang]')
    visible(p,'[data-pxd-preview]')
    visible(p,'[data-act=pxdSlot]',3)
    fit(p)


def preview(t):
    p=t.p
    visit(p,'pxdBoard')
    assert '衬纸仅供预览' in p.inner_text('.pxd-tools')
    board='[data-pxd-board]'
    t.key(board,'Space')
    t.cmd('pxdSlot',1)
    t.cmd('pxdSave')
    sample='[data-pxd-preview]'
    visible(p,sample)
    assert '乙夹' in p.inner_text('.pxd-preview')
    assert not p.evaluate("S.tasks.pxd.sent || S.tasks.pxd.done || Q.pixelPrint()")
    expected=art(p,sample)
    pad=art(p,board)
    t.cmd('pxdGround')
    assert pad!=art(p,board) and expected==art(p,sample)
    t.cmd('pxdClips')
    snap(p,'preview-'+str(p.viewport_size['width']))
    t.cmd('pxdSlot',0)
    assert not p.is_visible(sample)
    t.cmd('pxdClips')
    t.cmd('pxdSlot',1)
    assert expected==art(p,sample)
    visible(p,sample)
    t.cmd('pxdSheet','frog')
    t.key(board,'Space')
    t.cmd('pxdSlot',2)
    t.cmd('pxdSave')
    assert expected!=art(p,sample)
    t.cmd('pxdSlot',1)
    assert expected==art(p,sample)
    t.cmd('pxdHang')
    assert p.is_visible('.pxd-ask') and not p.evaluate("S.tasks.pxd.done")
    t.cmd('pxdYes')
    t.link('pxdTable','.pxd-hung ')
    assert expected==art(p,'[data-pxd-art=pxdTable]')
    notes=[]
    for floor in ['hutears-4','finPeek-1']:
        visit(p,floor)
        notes.append(p.inner_text('.pxd-return'))
    assert '折耳朵' in notes[0] and '白菜帮' in notes[1] and notes[0]!=notes[1]
    visit(p,'pxdBoard')
    assert p.evaluate("S.tasks.pxd.desk===1 && S.tasks.pxd.sent===S.tasks.pxd.slots[1]")
    fit(p)


def paws(t):
    p=t.p
    visit(p,'pawLane')
    snap(p,'paw-'+str(p.viewport_size['width']))
    visible(p,'.pawTitle')
    visible(p,'[data-paw-lot="0"]')
    if p.viewport_size['width']==1280:
        top=p.evaluate("paper.querySelector('.pawTitle').getBoundingClientRect().top-paper.getBoundingClientRect().top")
        assert 1<=top<=5,top
        visible(p,'[data-paw-lot]',6)
        visible(p,'.pawStrip>*',4)
    assert '点图揭纸' in p.inner_text('.pawTitle')
    assert p.locator('[data-act=pawPeek]').count()==6
    fit(p)
    t.enter('pawPeek',5)
    assert p.evaluate("S.tasks.paw.take.includes(5)")
    p.evaluate('()=>{paper.scrollTop=165;persist()}')
    top=p.evaluate('paper.scrollTop')
    visit(p,'start')
    t.cmd('back')
    assert abs(top-p.evaluate('paper.scrollTop'))<2
    visit(p,'pawLane-2')
    assert p.evaluate("here().anchor==='pawLane-2'")
    visible(p,'#r-pawLane-2 .by')


def primary(p,expected,*others):
    shown=p.evaluate("""()=>{
        const root=$('r-'+here().id)
        return [...root.querySelectorAll('button.primary')].filter(b=>b.checkVisibility()).map(b=>b.dataset.act||b.dataset.go)
    }""")
    assert shown==[expected],(expected,shown)
    for name in others:
        button=p.locator('#paper [data-act='+name+']:visible').first
        assert button.is_enabled() and 'primary' not in button.get_attribute('class').split(),name


def moth(t):
    p=t.p
    visit(p,'mthScene')
    primary(p,'mthOffer','mthLight')
    t.enter('mthLight')
    primary(p,'mthLight','mthOffer')
    t.cmd('mthOffer')
    assert not p.evaluate('S.tasks.mth.gift')
    t.cmd('mthLight')
    primary(p,'mthOffer','mthLight')


def stage(t):
    p=t.p
    visit(p,'rhsStage')
    primary(p,'rhsplay','rhscheck')
    for key,n in [('stop',1),('lamp',0),('beat',0)]:t.cmd('rhs'+key,n)
    primary(p,'rhscheck','rhsplay')
    t.enter('rhscheck')
    assert not p.evaluate('S.tasks.rhs.ready')
    t.cmd('rhsbeat',2)
    t.enter('rhscheck')
    primary(p,'rhskeep','rhsplay','rhscheck')
    t.cmd('rhsroute',1)
    primary(p,'rhscheck','rhsplay')


def movie(t):
    p=t.p
    visit(p,'oacProject')
    primary(p,'oacPlay','oacPost')
    t.cmd('oacMark',96)
    t.cmd('oacGate',1)
    primary(p,'oacPost','oacPlay')
    t.enter('oacPost')
    assert not p.evaluate('S.tasks.oac.done')
    t.cmd('oacWhen',1)
    t.cmd('oacDrop',1)
    t.cmd('oacSide',1)
    t.cmd('oacGate',0)
    t.cmd('oacMark',96)
    primary(p,'oacPost','oacPlay')
    t.enter('oacPost')
    assert p.evaluate('S.tasks.oac.done')
    primary(p,'oacPost','oacPlay')


def jukebox(t):
    p=t.p
    visit(p,'jukPlay')
    primary(p,'jukPlay','jukSend')
    t.enter('jukSend')
    assert '空的' in p.inner_text('.juk-response')
    t.cmd('jukAdd')
    primary(p,'jukSend','jukPlay')
    t.cmd('jukRemove',0)
    primary(p,'jukPlay','jukSend')


def scan(t):
    p=t.p
    visit(p,'cndDesk')
    primary(p,'cndGo','cndSubmit')
    t.cmd('cndPark',12)
    for _ in range(8):t.enter('cndStep')
    primary(p,'cndSubmit','cndGo')
    t.cmd('cndSubmit')
    assert not p.evaluate('S.tasks.cnd.print?.length')
    t.cmd('cndBack')
    primary(p,'cndGo','cndSubmit')
    t.cmd('cndAgain')
    t.key('#cnd-car','Home')
    for _ in range(8):t.cmd('cndStep')
    primary(p,'cndSubmit','cndGo')
    t.enter('cndSubmit')
    primary(p,'cndGo','cndSubmit')
    assert p.evaluate('S.tasks.cnd.print.length===32')


def old_archive(t):
    """查到橙色定位的资料室页，竖线不盖字。昨日投稿在电脑小窗也能读完首句。"""
    p=t.p
    p.evaluate("S.shot=true;S.side='R';searchFor('蓝单 26')")
    t.key('[data-find-id=register]','Enter')
    t.route('register')
    assert p.locator('#r-register.located').evaluate("""el=>{
        const text=el.querySelector('.quote-text')
        return text.getBoundingClientRect().left-el.getBoundingClientRect().left>=8
    }""")
    fit(p)
    visit(p,'now')
    visible(p,'#r-now .ticketMedia canvas:not(.ico)')
    visible(p,'#r-now .ticketOrigin kbd')
    if p.viewport_size['width']>=1100:
        visible(p,'#r-now .quote-text')
        fit(p)


def large_print(t):
    """屏幕窄、字号大时，图、拍摄年和同一行的对照片都应在初始视口里。"""
    p=t.p
    p.evaluate("""()=>{
        S.shot=true;S.side='R';S.clues.past=true;S.clues.now=true;
        S.clues.path=true;S.clues.postNo=true;S.river.flags.returnedPhoto=true
    }""")
    visit(p,'ledger')
    for filing in [False,True]:
        if filing:
            p.evaluate('S.river.flags.returnedPhoto=false;refresh();paper.scrollTop=0')
            assert p.is_visible('[data-w=returnPhoto]')
            visible(p,'.ticketPhotos [data-issue]',2)
        visible(p,'.ticketPhotos figure canvas',2)
        visible(p,'.ticketPhotos time[datetime]',2)
        assert p.locator('.ticketPhotos figure canvas').evaluate_all(
            '([a,b])=>Math.abs(a.getBoundingClientRect().top-b.getBoundingClientRect().top)<2')
        assert p.locator('.ticketPhotos time[datetime]').evaluate_all(
            "nodes=>nodes.map(n=>n.dateTime)") == ['2008-08-16','2023-08-16']
        fit(p)
        if not filing:
            for stamp in ('old','now'):
                t.enter('zoom',stamp)
                assert p.is_visible('#rvLoupe')
                t.cmd('close')
    visit(p,'show')
    visible(p,'.gate-stub')
    assert '3716' in p.inner_text('.gate-paper')
    fit(p)


if __name__=='__main__':
    cases=[clips,preview,paws,moth,stage,movie,jukebox,scan,large_print,old_archive]
    wanted={v for v in sys.argv[1:] if not v.startswith('--')}
    assert wanted<={fn.__name__ for fn in cases}
    with browser_pool():
        for fn in cases:
            if wanted and fn.__name__ not in wanted: continue
            sizes=[(1280,720,2)] if fn==paws else [(1366,768,1)]
            if fn==large_print:sizes+=[(320,675,2),(390,844,2)]
            if fn==old_archive:sizes+=[(1200,750,1),(320,675,2)]
            if '--all' in sys.argv and fn in [clips,paws,preview]:
                sizes+=[(390,844,1),(320,675,2)]
                if fn==paws:sizes+=[(1366,768,1),(667,375,1),(667,375,2),(720,360,2),(844,390,2),(1024,768,2)]
                if fn==clips:sizes+=[(1280,720,2)]
            for w,h,z in sizes:
                with game(w,h,reduced_motion='reduce',is_mobile=w<900,has_touch=w<900) as p:
                    settings(p,size=z)
                    fn(Player(p))
                    print('PASS',fn.__name__,w,h,z,flush=True)
