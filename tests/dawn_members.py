"""署名卡须从明确入口直达。两张号卡均可拖，普通读帖不代替查签。"""
import sys
from play import game, browser_pool, Player, OUT
from refit_parcel import w, view, visit
from dawn_reader import pair

TOP='.rvReader>.rvRegistry .rvPunch'
BOTTOM='#rvRolling .rvPunch'


def capture(p,key):
    if '--capture' in sys.argv:
        out=OUT/'dawn'/'sitesC'
        out.mkdir(parents=True,exist_ok=True)
        p.screenshot(path=out/(key+'.png'))


def check_text(p,source):
    check=p.evaluate("""k=>[...document.querySelectorAll('#inside .rvRegistry')].map(
       (el,i)=>el.textContent.includes(R[i?k:'seek'].text))""",source)
    assert check==[True,True],('两处署名要能对照原句',source,check)
    assert p.evaluate("""[dlg,ins,...ins.querySelectorAll('.rvRegistry,.rvPunch,.rvChecks')]
        .every(el=>el.scrollWidth<=el.clientWidth+2)""")
    assert p.evaluate("checkState(S)")


def direct(t,source='seek'):
    p=t.p
    view(p,at='relay')
    t.link('seek','.parcel-ways ')
    t.route('seek')
    assert not p.is_visible('#popup') and not t.active('memberSeek'), '翻帖子不能自动取卡'
    if source!='seek':
        t.enter('member','seek')
        t.cmd('close')
    visit(p,'relay')
    button='.parcel-ways [data-go="'+source+'"]'
    t.key(button,'Enter')
    t.route('claim' if source=='claim-1' else source)
    assert p.is_visible('#popup .rvRegistry'), ('明确要查署名时要打开卡',source)
    assert p.evaluate("k=>ins.textContent.includes(R[k].text)",source)
    assert not t.active('number')
    if source=='claim-1':
        assert p.evaluate("here().anchor==='claim-1'")
    if source!='seek':
        assert t.active('memberSlip')==source
        t.enter('match')
        check_text(p,source)
    else:
        assert t.active('memberSeek') and not t.active('memberSlip')
    t.cmd('close')
    assert p.evaluate("k=>document.activeElement.dataset.val===k",source)
    t.cmd('back')
    t.route('relay')
    assert not p.is_visible('#popup')
    p.reload()
    assert t.active('memberSeek') and p.evaluate("checkState(S)")


def drag(t,start,end,source):
    p=t.p
    view(p,at='relay')
    pair(t,source)
    p.drag_and_drop(start,end)
    assert not p.evaluate("getSelection().toString()"),'拖号卡不应选中文字'
    assert t.active('number') and t.active('memberSlip')==source
    t.route('relay')
    assert not p.is_visible('#popup')
    assert not p.evaluate("S.clues.consent||received('request')||S.river.flags.renewed")
    before=p.evaluate('tab().at')
    t.enter('viewMatch')
    check_text(p,source)
    assert not p.locator('#inside [data-w=idPress]').count()
    capture(p,'checked-'+source)
    t.world('foldParcel')
    assert p.evaluate("checkState(S)") and p.evaluate('tab().at')==before
    assert not p.is_visible('#popup')


def centre(p,selector):
    box=p.locator(selector).bounding_box()
    return (box['x']+box['width']/2,box['y']+box['height']/2)


def undo(t):
    p=t.p
    view(p,at='relay')
    pair(t,'errata')
    for source,target in [(TOP,BOTTOM),(BOTTOM,TOP)]:
        x,y=centre(p,source)
        for offset in (0,2):
            p.mouse.move(x,y)
            p.mouse.down()
            p.mouse.move(x+offset,y+offset)
            p.mouse.up()
            assert not t.active('number') and not p.locator('#inside .is-held').count()
        for end in [(x,y),(x+2,y+3),centre(p,'#inside h2')]:
            p.mouse.move(x,y)
            p.mouse.down()
            p.mouse.move(*centre(p,target),steps=4)
            assert p.is_visible(source+'.is-held')
            assert p.locator('.rvRegistry.is-under').count()==1
            p.mouse.move(*end,steps=3)
            p.mouse.up()
            assert p.is_visible('#rvRolling') and not t.active('number')
            assert not p.locator('#inside .is-held,#inside .is-under').count()
            assert not p.evaluate("getSelection().toString()")
    check_text(p,'errata')
    p.drag_and_drop(TOP,'[data-w=idNames]')
    assert p.is_visible('.rvNames') and not t.active('number')
    t.enter('match')
    t.world('idPress')
    assert t.active('number')


def finger(t,large=False):
    p=t.p
    source='errata' if large else 'claim-1'
    view(p,size=2 if large else 1,at='relay')
    pair(t,source)
    if large:
        p.locator(TOP).evaluate("el=>el.scrollIntoView({block:'center'})")
    capture(p,'touch-large' if large else 'touch')
    client=p.context.new_cdp_session(p)
    for cancel in (True,False):
        a,b=centre(p,TOP),centre(p,BOTTOM)
        if large:
            a,b=b,a
        assert all(0<y<p.viewport_size['height'] for x,y in (a,b)),(a,b)
        for i in range(6):
            at=[x+(y-x)*i/5 for x,y in zip(a,b)]
            client.send('Input.dispatchTouchEvent',dict(type='touchMove' if i else 'touchStart',
                        touchPoints=[dict(id=1,x=at[0],y=at[1])]))
        client.send('Input.dispatchTouchEvent',dict(type='touchCancel' if cancel else 'touchEnd',touchPoints=[]))
        if cancel:
            assert not t.active('number') and p.is_visible('#rvRolling')
            assert not p.locator('#inside .is-held,#inside .is-under').count()
    assert t.active('number') and t.active('memberSlip')==source
    t.route('relay')


def keyboard(t):
    p=t.p
    view(p,'classic',2,True,at='relay')
    pair(t,'claim-1')
    check_text(p,'claim-1')
    t.cmd('close')
    visit(p,'errata')
    t.enter('member','errata')
    t.enter('match')
    check_text(p,'errata')
    w(p,'idChoose:claim-1','key')
    check_text(p,'claim-1')
    assert p.evaluate("document.activeElement.matches('.rvReader h2')")
    capture(p,'large')
    p.keyboard.press('Enter')
    assert not t.active('number')
    w(p,'idPress','key')
    t.route('relay')
    assert t.active('memberSlip')=='claim-1' and t.active('number')
    p.reload()
    t.enter('viewMatch')
    check_text(p,'claim-1')
    w(p,'idChoose:errata','key')
    assert t.active('memberSlip')=='claim-1', '翻看不能替换已核凭据'
    check_text(p,'errata')
    w(p,'idPress','key')
    assert t.active('memberSlip')=='errata' and p.evaluate('checkState(S)')


def task(t):
    p=t.p
    view(p,at='seek')
    visit(p,'claim-1')
    assert p.evaluate("Q.relayStep().action==='member' && stage()==='renew'")
    t.click('#clip')
    t.route('seek')
    assert not p.is_visible('#popup') and not t.active('memberSeek')
    visit(p,'relay')
    t.key('#jobTitle button','Enter')
    t.route('seek')
    assert p.is_visible('#popup .rvRegistry') and t.active('memberSeek')
    t.cmd('close')
    t.click('#clip')
    t.route('claim')
    assert p.is_visible('#popup .rvRegistry') and t.active('memberSlip')=='claim-1'
    t.cmd('close')
    t.click('#clip')
    check_text(p,'claim-1')
    assert not t.active('number')


def onsite(t):
    p=t.p
    view(p,at='relay')
    visit(p,'seek')
    for key in ['seek','errata']:
        if key=='errata':
            visit(p,key)
        old=p.evaluate('tab().at')
        t.click('#clip')
        assert p.is_visible('#popup .rvRegistry') and p.evaluate('tab().at')==old
        assert p.evaluate("k=>ins.textContent.includes(R[k].text)",key)
        t.cmd('close')
    assert t.active('memberSlip')=='errata' and not t.active('number')


def dock(t):
    p=t.p
    view(p,at='errata')
    t.enter('member','errata')
    t.link('seek')
    assert not p.is_visible('#popup') and not t.active('memberSeek')
    visit(p,'relay')
    assert p.get_attribute('#taskDock','data-act')=='jobRoute'
    p.locator('#taskDock').tap()
    assert p.get_attribute('#taskDock','data-member-card')=='seek'
    p.locator('#taskDock').tap()
    t.route('seek')
    assert p.is_visible('#popup .rvRegistry') and t.active('memberSeek')
    t.enter('match')
    check_text(p,'errata')
    assert not p.evaluate("S.story.sawClaim || S.clues.number")
    t.world('idPress')
    assert t.active('memberSlip')=='errata' and t.active('number')
    t.route('relay')


def tabs(t):
    p=t.p
    view(p,at='seek')
    visit(p,'relay')
    n=p.evaluate('S.tabs.length')
    button=p.locator('.parcel-ways [data-go=seek]')
    button.click(modifiers=['Control'])
    assert p.is_visible('#popup .rvRegistry') and p.evaluate('S.tabs.length')==n+1
    t.cmd('close')
    p.evaluate("()=>{while(S.tabs.length<10)go('relay',{},true)}")
    button=p.locator('.parcel-ways [data-go=claim-1]')
    button.click(modifiers=['Control'])
    t.route('relay')
    assert not p.is_visible('#popup') and not t.active('memberSlip')
    button.click()
    t.route('claim')
    assert p.is_visible('#popup .rvRegistry') and t.active('memberSlip')=='claim-1'
    assert p.evaluate('checkState(S)')


def letters(t):
    p=t.p
    view(p,at='relay')
    pair(t,'errata')
    p.drag_and_drop(TOP,BOTTOM)
    t.route('relay')
    p.evaluate("""()=>{
      Object.assign(S.river.flags,{yearA:2016,yearB:2017,crossYears:true,renewed:true});
      Object.assign(S.clues,{only:true,sub:true,l62:true});
      go('migrate');go('rules');go('relay')
    }""")
    for key in ['ask:lens','attach:title','attach:errata']:
        w(p,key,'key')
    assert p.evaluate('canRelay()')
    t.enter('relay')
    assert p.evaluate("received('request')&&!received('return')")
    t.cmd('close')
    for letter in ['request','return']:
        p.reload()
        t.enter('viewMatch')
        check_text(p,'errata')
        assert not p.locator('#inside [data-w^="idChoose:"],#inside [data-w=idPress]').count()
        assert p.evaluate("S.story.parcel.proof==='errata'&&S.story.parcel.paper==='errata'")
        t.enter('mail',letter)
        if letter=='request':
            assert '勘误第 42 条附签' in p.inner_text('#inside')
            assert not p.evaluate("S.clues.consent||received('return')")
            t.cmd('nextMail')
            t.cmd('close')
        else:
            assert p.is_visible('.rvReturn') and t.active('consent')
    assert p.evaluate('checkState(S)')


CASES={
    'first':direct,
    'claim':lambda t:direct(t,'claim-1'),
    'errata':lambda t:direct(t,'errata'),
    'down':lambda t:drag(t,TOP,'#rvRolling .rvCardName','claim-1'),
    'up':lambda t:drag(t,BOTTOM,'.rvReader>.rvRegistry .rvCardName','errata'),
    'rail':lambda t:drag(t,TOP,'[data-w=idPress]','errata'),
    'undo':undo,'touch':finger,'touchbig':lambda t:finger(t,True),'keys':keyboard,
    'task':task,'onsite':onsite,'dock':dock,'tabs':tabs,'mail':letters,
}

if __name__=='__main__':
    with browser_pool():
        for key in [k for k in sys.argv[1:] if k!='--capture'] or CASES:
            width,height={'touch':(390,844),'dock':(390,844),'keys':(320,675),'touchbig':(320,675)}.get(key,(1366,768))
            with game(width,height,story=True,reduced_motion='reduce',is_mobile=width<500,has_touch=width<500) as page:
                page.set_default_timeout(5200)
                CASES[key](Player(page))
                print('members',key,'PASS',flush=True)
