"""在现场领取纪念照、翻开抽屉和阁楼陈列。只操作浏览器的隔离存档。"""
import sys
from play import browser_pool,game,Player


def open_web(t):
    t.cmd('start')
    t.click('#drawer [data-w=simplify]')
    assert t.p.evaluate('Q.compactReading() && S.river.flags.free && !QCWorld.classic()')


def visit(t,page):
    t.url(t.p.evaluate('id=>address(id)',page))
    t.route(page)


def photo(t):
    a=t.cmd
    visit(t,'rflFrame')
    for i in range(2):a('rflPan',1);a('rflTilt',-1)
    a('rflPose');a('rflShoot');a('rflPrint')


def fish(t):
    a=t.cmd
    visit(t,'drfDesk')
    a('drfTry',1);a('drfTry',0)
    for i in (0,1,1,2):a('drfSlide',i)
    a('drfSend')


def bike(t):
    a=t.cmd
    visit(t,'pedRide')
    for _ in range(3):a('pedMove',1)
    a('pedRing');a('pedSeal');a('pedMove',-1);a('pedRing')
    for _ in range(3):a('pedMove',1)
    a('pedRing');a('pedGift',0)


def check_gift(t,key):
    p=t.p
    assert '未完' not in p.inner_text('#jobList li:first-child'),p.inner_text('#jobList')
    assert p.locator('#giftKey:visible').get_attribute('data-val')==key
    t.key('#giftKey','Enter')
    assert p.locator('#inside [data-photo-key]').get_attribute('data-photo-key')==key
    assert p.evaluate("""()=>document.querySelector('.den-large canvas').toDataURL()===
        Q[{rfl:'mirrorPrint',ped:'pedalPrint',drf:'driftPrint'}[document.querySelector('[data-photo-key]').dataset.photoKey]]().toDataURL()""")
    p.keyboard.press('Escape')
    p.locator('#giftKey:focus').wait_for()



def loose_ends(t):
    rows=t.p.evaluate("""()=>{
        const keys=new Set('lab wnd umb tgm juk rsk dpl trn wth lkr sht fly inkb jog pcd'.split(' '));
        return Q.atlasEntries().filter(r=>keys.has(r.key)).map(r=>{
          // 蓝墙交背心会同时带回另外两封，这条线能单独走完的只有茶亭。
          const batches=r.key==='jog'?[r.remaining.slice(0,2)]:r.remaining.map(k=>[k]);
          const hints=batches.map(replies=>{
            const remaining=r.remaining.filter(q=>!replies.includes(q));
            return Q.replyProgress({...r,more:true,replies,remaining})
          });
          return [r.key,hints,Q.replyProgress(r),Q.replyProgress({...r,more:false,replies:r.remaining,remaining:[]})]
        })
    }""")
    assert len(rows)==15
    for key,hints,new,done in rows:
        assert not new and not done
        assert all(' · ' in h and 'undefined' not in h for h in hints),(key,hints)
    print('15 条分阶段回信的线索，未接和已完时都不显示',flush=True)


def journal(t):
    p=t.p
    for solve,key in [(photo,'rfl'),(fish,'drf'),(bike,'ped')]:
        solve(t)
        check_gift(t,key)
    before=p.evaluate('JSON.stringify([S.tasks.den?.row||["leaf","","mug","","fan"],S.tasks.echo,S.river.picks])')
    assert p.evaluate('Object.keys(S.tasks.echo).length')==6
    for w,h,n in [(320,675,2),(390,844,1),(1280,720,1.25),(1366,768,1)]:
        p.set_viewport_size(dict(width=w,height=h))
        t.cmd('settings',area='#tray ');t.cmd('size',n);t.cmd('close')
        assert p.is_visible('#giftKey')
        assert p.locator('#status').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        t.click('#giftKey')
        for step in ('ped','drf','rfl'):
            assert p.locator('[data-photo-key]').get_attribute('data-photo-key')==step
            assert p.locator('#inside,.den-album,.den-large').evaluate_all(
                'els=>els.every(e=>e.scrollWidth<=e.clientWidth+2)')
            t.cmd('denTurn',1)
        t.cmd('close')
    t.cmd('notebook')
    t.cmd('denAlbum','rfl')
    t.cmd('denLocate','rfl');t.route('den')
    assert p.evaluate("document.activeElement.matches('[data-act=denPut][data-val=rfl]')")
    assert before==p.evaluate('JSON.stringify([S.tasks.den?.row||["leaf","","mug","","fan"],S.tasks.echo,S.river.picks])')
    t.cmd('denAlbum','');t.cmd('denTurn',1);t.cmd('denLocate','drf')
    assert p.evaluate("document.activeElement.matches('[data-act=denPut][data-val=drf]')")
    visit(t,'correction');t.cmd('guestSearch');visit(t,'pedRide')
    assert not p.is_visible('#giftKey') and not p.is_visible('[data-act=denAlbum]')
    assert not p.locator('#giftKey').get_attribute('data-val')
    t.cmd('exitGuest')
    print('原地回信、相册成品、四尺寸、任务本、定位和游客隔离通过',flush=True)



def scene(t,key):
    t.click(f'[data-w="{key}"]:visible')


def attic(t):
    p=t.p
    if p.evaluate("innerWidth<=850 && $('tray').classList.contains('mergedBar')"):
        assert not p.is_visible('#rvHome')
        t.cmd('start',area='#tray ')
        t.click('#drawer [data-w=room]')
    else:
        t.click('#rvHome')
    assert p.is_visible('#river[data-scene=room]')
    t.click('[data-spot="drawer"]:visible')
    p.locator('.rvCasePicks').wait_for()


def find_photo(t,key):
    t.cmd('denAlbum','')
    for i in range(8):
        if t.p.locator('[data-photo-key]').get_attribute('data-photo-key')==key:return
        t.cmd('denTurn',1)
    raise AssertionError(key)


def arrange(t):
    p=t.p
    visit(t,'rflFrame')
    t.click('#giftKey')
    t.cmd('denHang','rfl')
    assert p.evaluate('S.river.picks')==['rfl']
    t.cmd('close')
    attic(t)
    assert p.locator('.rvCasePicks canvas').count()==1
    scene(t,'keep:drf')
    assert p.evaluate('S.river.picks')==['rfl','drf']
    assert p.evaluate('document.activeElement.dataset.w')=='keep:drf'
    scene(t,'takeDown:0')
    assert p.evaluate('S.river.picks')==['drf']
    scene(t,'keep:ped');scene(t,'resume')
    p.reload()
    t.click('[data-spot="drawer"]:visible')
    p.locator('.rvCasePicks').wait_for()
    assert p.evaluate('S.river.picks')==['drf','ped']
    assert p.locator('.rvCasePicks canvas').count()==2
    assert p.locator('.rvCaseList button[aria-pressed=true]').count()==2
    scene(t,'wind')
    t.route('den')
    find_photo(t,'ped');t.cmd('denHang','ped');t.cmd('close')
    assert p.evaluate('S.river.picks')==['drf']
    print('相册和陈列架双向、键盘焦点、阁楼刷新通过',flush=True)


def full_shelf():
    """用八条独立支线的真实成品汇成一个档，五格全满后测试翻页和更换。"""
    from walk import cases
    from desk import backup,put
    from town import collect
    import json
    group={'paintpad','driftmail','paperbike','silverglass','classbook','lighttype','tangram','stargaze'}
    tasks={}
    for fn in cases:
        if fn.__name__ in group:tasks.update(collect(fn))
    with game() as p:
        t=Player(p)
        save=json.loads(backup(t))
        save['desk']['tasks'].update(tasks)
        put(p,json.dumps(save).encode());t.cmd('loadOK')
        open_web(t)
        for w,h,n in [(320,675,2),(390,844,1),(1280,720,1.25),(1366,768,1)]:
            p.set_viewport_size(dict(width=w,height=h))
            t.cmd('settings',area='#tray ');t.cmd('size',n);t.cmd('close')
            attic(t)
            box='#rvPanel,.rvBox,.rvBody,.rvCasePicks,.rvCaseList,.rvCasePage'
            assert p.locator(box).evaluate_all('els=>els.every(e=>e.scrollWidth<=e.clientWidth+2)'),(w,h)
            assert p.locator('.rvCaseList button').count()==6
            scene(t,'casePage:1')
            assert p.locator('.rvCaseList button').count()==2
            scene(t,'casePage:-1')
            p.fill('#rvCaseFind','墙上没有的虾米')
            assert p.locator('.rvCaseList button').count()==0
            p.fill('#rvCaseFind','橘子杯')
            assert p.locator('.rvCaseList button').count()==1
            p.press('#rvCaseFind','Enter')
            assert p.evaluate('document.activeElement.dataset.w')=='keep:rfl'
            assert p.evaluate('S.river.picks')==[]
            scene(t,'wind')
        attic(t)
        first=p.locator('.rvCaseList button').evaluate_all('els=>els.map(e=>e.dataset.w)')
        for k in first:scene(t,k)
        assert p.evaluate('S.river.picks')==[k[5:] for k in first[:5]]
        assert '满' in p.inner_text('#rvCaseNote')
        scene(t,'takeDown:2');scene(t,first[5])
        assert p.evaluate('S.river.picks')==[k[5:] for i,k in enumerate(first) if i!=2]
        scene(t,'wind')
        find_photo(t,first[2][5:])
        t.cmd('denHang',first[2][5:])
        assert '满' in p.inner_text('#insideToast') and len(p.evaluate('S.river.picks'))==5
        print('八件实物混档、极窄四尺寸、找橘子杯、满架不挤掉旧物通过',flush=True)


if __name__=='__main__':
    with browser_pool():
        with game() as p:
            t=Player(p);open_web(t);loose_ends(t);journal(t);arrange(t)
        if '--full' in sys.argv:full_shelf()
