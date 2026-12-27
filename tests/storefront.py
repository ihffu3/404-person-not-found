"""桥湾百店。走到门面铺选画，开灯、关灯、重读旧帖，在两处收齐三张老收据。"""
from play import Player,game


def tap(p,key):
    p.locator(f'[data-w="{key}"]:visible').first.click(timeout=5500)


def spot(p,key):
    p.locator(f'[data-spot="{key}"]:visible').first.click(timeout=5500)


def method(t,kind,i):
    p=t.p
    spot(p,'front' if kind=='front' else 'box')
    tap(p,'shopPick:'+kind+':'+str(i))
    assert p.evaluate('key=>S.tasks.wnd[key]',kind)==i


def lit(p,one):
    key='storeGlass' if one=='glass' else 'storePlate'
    return p.evaluate('key=>S.river.flags[key]',key)


def street(t):
    p=t.p
    t.cmd('start');tap(p,'simplify');t.cmd('start');tap(p,'places')
    spot(p,'d6');tap(p,'walk:store')
    p.locator('#river[data-scene=store]').wait_for()
    hashes=lambda:p.evaluate("QCWorld.stillFrame('store').toDataURL()")
    first=hashes()
    spot(p,'year');tap(p,'shopPlate')
    assert lit(p,'plate') and first!=hashes()
    spot(p,'year');tap(p,'shopPlate')
    assert not lit(p,'plate') and first==hashes()
    spot(p,'pull')
    p.locator('#rvCaption').filter(has_text='挖一勺云').wait_for()
    assert p.evaluate("S.tasks.wnd.last===3&&QCWorld.earned('wnd')&&Q.hasEcho('dyrDot-6')")
    light=hashes();spot(p,'pull')
    p.locator('#rvCaption').filter(has_text='豆花车').wait_for()
    assert lit(p,'glass') and light!=hashes()
    p.reload()
    assert p.evaluate('S.river.scene')=='store' and lit(p,'glass')
    spot(p,'pull');p.locator('#rvCaption').filter(has_text='橱窗亮了').wait_for()
    assert not lit(p,'glass') and light==hashes()
    method(t,'front',0)
    method(t,'toy',0)
    spot(p,'pull')
    # 从街左端推车走到右端，人物要走完整条街。
    p.locator('#rvCaption').filter(has_text='反面蓝').wait_for(timeout=6500)
    assert p.evaluate("Q.hasEcho('imeDesk-7')")
    spot(p,'wnd');tap(p,'game:wnd');t.route('wndGame')
    assert p.evaluate('S.tasks.wnd.book')==9
    pictures=set()
    for i in range(3):
        for j in range(3):
            t.cmd('wndFront',i);t.cmd('wndToy',j)
            if p.locator('[data-act=wndLight]').count():t.enter('wndLight')
            assert p.evaluate('S.tasks.wnd.last')==i*3+j
            img=p.locator('.wnd canvas').evaluate('v=>v.toDataURL()')
            pictures.add(img)
            assert p.evaluate('Q.shopPrint().toDataURL()')==img
    assert len(pictures)==9 and p.evaluate('S.tasks.wnd.book')==511
    assert len(p.evaluate("Q.atlasEntries().find(r=>r.key==='wnd').replies"))==4
    tap(p,'visit:wnd')
    assert p.evaluate("S.river.scene==='store'&&QCWorld.earned('wnd')")
    assert hashes()!=light
    spot(p,'wnd');tap(p,'reply:wnd')
    assert p.is_visible('.wnd-mail')
    print('红点招牌、橱窗反光、两处同步、九家小店四封信通过')


def size(t):
    p=t.p;t.cmd('start');tap(p,'simplify')
    t.url(p.evaluate("address('wndGame')"))
    for w,h,z in [(1366,768,1),(1280,720,1.25),(390,844,1),(320,675,2)]:
        p.set_viewport_size(dict(width=w,height=h))
        t.cmd('settings',area='#tray ');t.cmd('size',z);t.cmd('close')
        assert p.locator('.wnd,.wnd-card,.wnd-tab,.wnd-lit').evaluate_all('els=>els.every(e=>e.scrollWidth<=e.clientWidth+2)'),(w,h)
        if z==1:
            assert p.locator('.wnd-want').evaluate("e=>e.getBoundingClientRect().bottom<=paper.getBoundingClientRect().bottom+2"),(w,h)
    print('橱窗 4 种尺寸、第一封委托可见通过')


if __name__=='__main__':
    for test in (street,size):
        with game() as page:test(Player(page))
