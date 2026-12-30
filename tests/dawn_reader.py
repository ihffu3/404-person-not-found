"""两张签名卡、同名和同头像反例，以及跨年信箱的签收边界。"""
import sys
from play import game, browser_pool, Player
from refit_parcel import visit, view, w, shot


def pair(t, source='claim-1', first=True):
    p=t.p
    for i,card in enumerate(['seek',source] if first else [source,'seek']):
        visit(p,card)
        t.enter('member',card)
        if not i:
            t.cmd('close')
    t.cmd('match')
    assert [x.strip() for x in p.locator('#inside .rvPunch').all_text_contents()]==['05173','05173']
    assert p.locator('#inside .rvChecks button').count()==3
    assert not p.locator('#inside .rvChecks .primary').count()
    assert not t.active('number')
    shot(p,'check_'+source)


def examine(t, kind, key=False):
    p=t.p
    assert p.locator('.rvRuler button').count()==5
    assert not p.locator('#inside [data-w=idPress]').count()
    assert '借题' not in p.inner_text('#inside')
    if kind=='cats':
        assert p.locator('.rvCats b').all_text_contents()==['04502','04836']
        cats=p.locator('.rvCats canvas').evaluate_all('cs=>cs.map(c=>c.toDataURL())')
        assert len(cats)==2 and cats[0]==cats[1]
        choices=(1,2)
    else:
        assert p.locator('.rvNames b').all_text_contents()==['04836','08436']
        assert p.inner_text('.rvNames').count('一寸光')>=2
        choices=(4,1)
    def mark(index):
        el=p.locator('.rvRuler button').nth(index)
        if key:el.press('Space')
        else:el.click()
        assert el.get_attribute('aria-pressed')=='true'
    def checked():
        return p.evaluate("k=>QCWorld.witnessReceipt(k)",kind)
    mark(choices[0])
    assert not checked() and '重合' in p.inner_text('.rvPinNote')
    mark(choices[1])
    assert checked() and '错开' in p.inner_text('.rvPinNote')
    assert not t.active('number') and not t.active('consent')
    assert not p.evaluate("S.tasks.sgn?.done||S.river.flags.renewed")
    assert p.evaluate('checkState(S)')
    shot(p,'check_'+kind)
    t.cmd('match')
    assert p.locator('.rvChecks [data-checked]').count()>0


def counterexamples(p, size, classic=False):
    view(p,'classic' if classic else 'story',size,full=classic,at='seek')
    t=Player(p)
    pair(t,'errata',False)
    w(p,'idNames','key')
    examine(t,'names',True)
    w(p,'idCats')
    examine(t,'cats')
    assert p.locator('.rvChecks [data-checked]').count()==2
    t.cmd('close')
    p.reload()
    t.cmd('member','seek')
    t.cmd('match')
    assert p.locator('.rvChecks [data-checked]').count()==2
    assert not t.active('number')
    w(p,'idPress','key')
    t.route('relay')
    assert t.active('memberSlip')=='errata' and t.active('number')
    assert p.locator('.parcel-card strong').all_text_contents()==['同一账号']
    assert p.is_visible('.parcel-card .rvIdSeal')
    assert not p.evaluate('S.river.flags.renewed||S.clues.consent||received("request")')
    assert 'L62 取片留言' not in p.inner_text('.parcel-card:last-of-type')
    shot(p,'check_parcel')
    p.reload()
    assert t.active('number') and t.active('memberSlip')=='errata'
    assert p.evaluate('checkState(S)')


def move_card(p):
    view(p,at='relay')
    t=Player(p)
    pair(t)
    card='#rvRolling .rvPunch'
    p.drag_and_drop(card,'#inside h2')
    assert not t.active('number') and p.is_visible('#rvRolling')
    p.drag_and_drop(card,'[data-w=idCats]')
    assert p.is_visible('.rvCats') and not t.active('number')
    t.cmd('match')
    p.drag_and_drop(card,'[data-w=idPress]')
    t.route('relay')
    assert t.active('memberSlip')=='claim-1' and t.active('number')
    assert not t.active('l62') and not t.active('camera')
    assert p.evaluate("S.river.flags.checkedPrintClaim && checkState(S)")


def seal(p, source='errata', touch=False):
    view(p,at='relay')
    t=Player(p)
    pair(t,source)
    w(p,'idPress')
    assert not p.locator('[data-w=idDates]').count()
    visit(p,'seek')
    t.cmd('only')
    for loc in ['migrate','rules','relay']:
        visit(p,loc)
    w(p,'years')
    w(p,'year:2011')
    w(p,'year:2018')
    assert not p.locator('[data-w=idDates]').count()
    w(p,'renew:active')
    assert not t.active('consent')
    assert not p.is_visible('.rvYears [data-w=idDates]')
    p.locator('.rvYears .rvInkReview summary').press('Enter')
    w(p,'idDates','key')
    assert '2011.08.16' in p.inner_text('.rvLaminate') and '2018.08.16' in p.inner_text('.rvLaminate')
    assert '2023.08.16' not in p.inner_text('.rvLaminate')
    slider=p.locator('.rvInkStrip input')
    slider.press('ArrowRight')
    assert p.locator('.rvInkStrip .is-lit').count()==1
    assert not p.evaluate("QCWorld.sameMailbox()||S.clues.consent")
    shot(p,'inkcheck')
    t.cmd('close')
    p.locator('.parcel-files summary').click()
    w(p,'idDates')
    if touch:
        box=slider.bounding_box()
        p.touchscreen.tap(box['x']+box['width']-3,box['y']+box['height']/2)
    else:
        slider.press('End')
    assert p.locator('.rvInkStrip .is-lit').count()==5
    assert p.evaluate('QCWorld.sameMailbox()&&checkState(S)')
    assert not t.active('consent')
    assert not p.evaluate("received('request')")
    assert '同一信箱' in p.inner_text('.rvInkSeal')
    shot(p,'inkseal')
    w(p,'inkDone')
    assert not p.is_visible('#popup')
    p.reload()
    assert p.evaluate('QCWorld.sameMailbox()&&checkState(S)')
    assert '2011 · 2018' in p.inner_text('.parcel-registry')
    p.evaluate("S.river.flags.yearA=2012")
    assert not p.evaluate('QCWorld.sameMailbox()')
    p.evaluate("other=>{S.river.flags.yearA=2011;S.clues.memberSlip=other}",'claim-1' if source=='errata' else 'errata')
    assert not p.evaluate('QCWorld.sameMailbox()')


def bridge(p):
    view(p,at='relay')
    t=Player(p)
    pair(t)
    for case,value in [('idNames','idHole:1'),('idCats','idHole:2')]:
        w(p,case)
        w(p,value)
        t.cmd('match')
    w(p,'idPress')
    t.route('relay')
    p.locator('.parcel-files summary').click()
    assert p.is_visible('.parcel-files [data-go=sgnDoor]')
    assert not p.evaluate('S.tasks.sgn')
    t.link('sgnDoor','.parcel-files ')
    assert not p.evaluate('S.tasks.sgn?.stub||S.tasks.sgn?.done')
    t.cmd('sgnStub')
    t.link('sgnBook','.sgn-path ')
    assert p.locator('.sgn-roll .sgn-notches').count()==3
    assert not p.locator('.sgn-roll [aria-pressed=true]').count()
    assert p.evaluate('S.clues.number&&!S.clues.consent&&checkState(S)')
    t.cmd('sgnUid','04502')
    assert not p.evaluate('S.tasks.sgn.done')
    p.evaluate("S.river.flags.idCatHole=2;refresh()")
    assert not p.locator('.sgn-notches').count()
    assert p.evaluate('S.tasks.sgn.uid==="04502"&&!S.tasks.sgn.done')


def separate(p):
    t=Player(p)
    view(p,at='relay')
    t.cmd('wrongAvatar')
    w(p,'idHole:2')
    assert p.evaluate("QCWorld.witnessReceipt('cats')&&!QCWorld.witnessReceipt('names')")
    t.cmd('close')
    p.evaluate("""()=>{
       QCWorld.act('idHole:1')
       QCWorld.act('idPress')
       S.river.flags.idNameHole=5
    }""")
    assert not p.evaluate("QCWorld.witnessReceipt('names')||S.clues.memberSlip||S.clues.number")
    pair(t)
    w(p,'idNames')
    assert not p.locator('.rvRuler [aria-pressed=true]').count()
    t.cmd('close')
    assert not t.active('number')
    p.evaluate("QCWorld.act('idPress')")
    assert not t.active('number')


if __name__=='__main__':
    with browser_pool():
        for key in sys.argv[1:] or ['desktop','keyboard','phone','big','move','false','ink','thumb','bridge']:
            width,height,size,classic={
                'desktop':(1366,768,1,False),'keyboard':(1280,720,1.25,True),
                'phone':(390,844,1,False),'big':(320,675,2,False),
                'move':(1366,768,1,False),'false':(1366,768,1,False),
                'ink':(1366,768,1,False),'thumb':(360,800,1,False),'bridge':(390,844,1,False)
            }[key]
            with game(width,height,story=True,reduced_motion='reduce',is_mobile=width<600,has_touch=width<600) as p:
                p.set_default_timeout(5500)
                if key=='move':move_card(p)
                elif key in ('ink','thumb'):seal(p,'errata' if key=='ink' else 'claim-1',key=='thumb')
                elif key=='false':separate(p)
                elif key=='bridge':bridge(p)
                else:counterexamples(p,size,classic)
                print('reader',key,'PASS',flush=True)
