"""离线 Edge 实点。第二下仍按第一下之前的屏幕坐标，不能让定位器替玩家追上按钮。"""
from play import game, Player


def center(el):
    r=el.bounding_box()
    return r['x']+r['width']/2,r['y']+r['height']/2


def steady(before,after):
    assert all(abs(a-b)<1 for a,b in zip(before,after)),(before,after)


def fits(p):
    bad=p.locator('#paper,.arc-game,.arc-surface,.rod-game,.rod-body,.rod-actions,.rod-key,.cnrCard,.cnrDock,.cnrDock button').evaluate_all(
        'els=>els.filter(x=>x.scrollWidth>x.clientWidth+2).map(x=>[x.className,x.scrollWidth,x.clientWidth])')
    assert not bad,bad


def locate(t,dest):
    # 新版只铺当页十二个故事，按帖名定位后照常从街坊图进入。
    p=t.p
    name=p.evaluate("name=>Q.atlasEntries().find(r=>r.play===name).title",dest)
    p.fill('#at-term',name)
    p.press('#at-term','Enter')
    t.link(dest,'.at-actions ')

def pairs(t,touch):
    p=t.p
    t.url('nav.qc/atlas');locate(t,'arcPlay');t.route('arcPlay')
    cell=lambda n:p.locator(f'.arc-cell[data-val="{n}"]')
    hit=p.touchscreen.tap if touch else p.mouse.click
    if p.is_visible('[data-act=atlasPlayHere]'):
        t.enter('atlasPlayHere')
    cell(0).scroll_into_view_if_needed()
    for i,j in [(0,1),(2,5)]:
        a,b=center(cell(i)),center(cell(j))
        board=center(p.locator('.arc-surface'))
        hit(*a)
        p.wait_for_timeout(100)
        assert p.evaluate('S.tasks.arc.sel')==i
        steady(board,center(p.locator('.arc-surface')))
        steady(b,center(cell(j)))
        hit(*b)
        assert p.evaluate('S.tasks.arc.last')==[i,j]
        steady(board,center(p.locator('.arc-surface')))
    assert '20 分' in p.inner_text('.arc-bar')
    cell(3).press('ArrowRight')
    assert p.evaluate('document.activeElement.dataset.val')=='4'
    t.enter('arcHint');p.keyboard.press('Enter');p.keyboard.press('Enter')
    assert '30 分' in p.inner_text('.arc-bar')
    fits(p)


def fish(t,touch=False,automatic=False):
    p=t.p
    t.url('u.wind/rodPond')
    main=p.locator('[data-act=rodAct]')
    keep=p.locator('[data-act=rodKeep]')
    slow=p.locator('[data-act=rodSlow]')
    is_step=slow.get_attribute('aria-pressed')=='true'
    if not automatic and not is_step:t.cmd('rodSlow')
    if automatic:assert not is_step
    t.cmd('rodSpot',1)
    t.cmd('rodAct')
    if automatic:
        a=center(main)
        p.wait_for_selector('.rod-game[data-phase=bite]',timeout=4500)
        steady(a,center(main))
    else:
        t.cmd('rodStep')
    assert main.inner_text()=='提竿'
    main.scroll_into_view_if_needed()
    point=center(main)
    if touch:
        p.touchscreen.tap(*point);p.touchscreen.tap(*point)
    else:
        p.mouse.dblclick(*point,delay=40)
    p.mouse.click(*point)
    assert p.evaluate("S.tasks.rod.landed==='caught'&&!S.tasks.rod.loose.length")
    assert '鲤鱼' in p.inner_text('.rod-landed') and main.inner_text()=='放回河里'
    fits(p)
    keep.scroll_into_view_if_needed()
    p.mouse.dblclick(*center(keep),delay=40)
    assert p.evaluate("S.tasks.rod.landed==='bucket'&&!S.tasks.rod.loose.length")
    assert keep.is_disabled() and '1 尾' in p.inner_text('[data-rod=bucket]')
    p.reload()
    assert keep.is_disabled() and '1 尾' in p.inner_text('[data-rod=bucket]')
    t.enter('rodAct')
    assert p.evaluate("S.tasks.rod.landed==='sent'&&!S.tasks.rod.cards.length&&S.tasks.rod.loose.join()==='1'")
    t.link('rodBook','.rod-access ');t.enter('rodJoin',1)
    assert p.evaluate("S.tasks.rod.cards.join()==='1'&&!S.tasks.rod.loose.length")


def keys(t):
    p=t.p
    t.url('u.wind/rodPond')
    assert p.is_disabled('[data-act=rodSlow]')
    t.key('[data-act=rodAct]','Space');t.enter('rodStep')
    p.keyboard.press('Space')
    for phase in ['caught','bucket']:
        assert p.evaluate('document.activeElement.dataset.rod')=='landed'
        p.keyboard.press('Enter');p.keyboard.press('Space')
        assert p.evaluate('S.tasks.rod.landed')==phase
        p.keyboard.press('Tab')
        assert p.evaluate('document.activeElement.dataset.act')==('rodKeep' if phase=='caught' else 'rodAct')
        p.keyboard.press('Enter')
    assert p.evaluate("S.tasks.rod.landed==='sent'&&S.tasks.rod.loose.join()==='1'")


def corner(t,touch=False):
    p=t.p
    t.url('nav.qc/atlas');locate(t,'cnrDesk');t.route('cnrDesk')
    if p.is_visible('[data-act=atlasPlayHere]'):t.enter('atlasPlayHere')
    t.cmd('cnrSlip',1)
    hit=p.touchscreen.tap if touch else p.mouse.click
    shift=lambda n:p.locator(f'[data-act=cnrShift][data-val="{n}"]')
    canvas=p.locator('[data-cnr=rig]')
    for direction,positions in [(1,[-2,-1,0,1,2]),(-1,[1,0,-1])]:
        button=shift(direction)
        button.scroll_into_view_if_needed()
        p.wait_for_timeout(80)
        point=center(button)
        picture=center(canvas)
        for x in positions:
            hit(*point)
            p.wait_for_timeout(80)
            assert p.evaluate('S.tasks.cnr.x')==x
            steady(point,center(button))
            steady(picture,center(canvas))
            assert p.locator('[data-act=cnrTime]').count()==(0 if x else 3)
            assert p.inner_text('.cnrDock b') in canvas.get_attribute('aria-label')
            fits(p)
    p.reload()
    assert p.evaluate('S.tasks.cnr.x')==-1
    t.enter('cnrShift',1)
    assert p.evaluate('S.tasks.cnr.x===0&&document.activeElement.dataset.act==="cnrShift"')
    p.keyboard.press('Tab')
    assert p.evaluate('document.activeElement.dataset.act')=='cnrTime'
    t.enter('cnrTime',1);t.enter('cnrSeal',0)
    assert p.evaluate('S.tasks.cnr.correct&&S.tasks.cnr.mark===0')


if __name__=='__main__':
    for w,h,n,touch in [(1366,768,1,False),(390,844,1,True),(390,844,2,True),(320,675,2,False)]:
        with game(w,h,has_touch=touch) as p:
            t=Player(p)
            if n>1:
                t.cmd('settings',area='#tray ');t.cmd('size',n);t.cmd('close')
            pairs(t,touch);fish(t,touch);corner(t,touch)
        print('原位配对、重复提竿和入桶、复印台连续对版',w,h,n,flush=True)
    for w,h,n in [(320,675,1),(1366,768,2)]:
        with game(w,h) as p:
            t=Player(p)
            if n>1:
                t.cmd('settings',area='#tray ');t.cmd('size',n);t.cmd('close')
            corner(t)
        print('复印台连续对版',w,h,n,flush=True)
    with game(reduced_motion='reduce') as p:
        keys(Player(p))
    with game() as p:
        fish(Player(p),automatic=True)
    print('系统减弱动画、纯键盘和实时咬钩通过',flush=True)
