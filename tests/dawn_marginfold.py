"""发稿台的 2011 年纸夹。用原楼核字，试拉、收回和跳转均不改两项决定。"""
from play import game, Player, browser_pool
from edition import old_desk, empty_draft, fits


FOLD = '.ed-report details'
PULL = FOLD+' summary'
ART = PULL+' canvas'
ORIGINALS = ('seek-11', 'seek-12', 'seek-13', 'errata', 'errata-1', 'errata-2')


def draft(p):
    return p.evaluate('JSON.stringify([S.story,S.ending,S.tasks,S.river.flags,S.clues,before])')


def sheet(p, opened):
    """夹层只增加回条，外页的删楼与剪报始终能直接读。"""
    assert p.is_visible(ART), '2011 年剪贴缺少可拉开的像素实物'
    assert p.locator(FOLD).evaluate('e=>e.open') == opened
    desc=p.get_attribute(ART,'aria-label')
    words=('06:30','疑似失踪','08:25','十份') if opened else ('眼镜盒','疑似失踪','北栈，十六号傍晚','电话号码')
    assert desc and all(word in desc for word in words), '读屏也应读到像素图上的原话'
    nodes = p.locator('.ed-report blockquote')
    assert nodes.count() == 6
    assert sorted(nodes.evaluate_all("""items=>items.map(el=>{
        const id=el.querySelector('[data-go]').dataset.go,rec=R[id];
        return el.querySelector('p').textContent===rec.text && el.textContent.includes(rec.at) &&
            el.textContent.includes(rec.author) ? id : '';
    })""")) == sorted(ORIGINALS)
    for i, source in enumerate(ORIGINALS):
        link=p.locator(f'.ed-report [data-go="{source}"]')
        assert link.is_visible() == (i < 4 or opened), source
        assert '原' in (link.get_attribute('aria-label') or link.text_content()), '仅朗读作者名，无法知道链接去处'
    visible=p.inner_text('.ed-report')
    for word in ('眼镜盒','疑似','电话号码','一并撤下'):
        assert word in visible
    assert ('复了十份' in visible) == opened
    fits(p,'#popup')
    assert not p.locator('.ed-report [data-act]:not([data-act=close])').count()
    return p.locator(ART).evaluate("c=>c.toDataURL()")


def desk_keys(t):
    p=t.p
    old_desk(t, True)
    empty_draft(t)
    start=draft(p)
    t.enter('edFiles')
    cover=sheet(p,False)
    y=p.locator(PULL).bounding_box()['y']
    t.key(PULL,'Enter')
    inner=sheet(p,True)
    assert inner != cover
    assert p.locator('#popup').evaluate('el=>el.scrollHeight<=el.clientHeight+1'), '常规桌面应能看到放回按钮'
    assert abs(p.locator(PULL).bounding_box()['y']-y)<2, '抽页时上沿不能跳走'
    p.set_viewport_size(dict(width=1280,height=720))
    assert p.locator('#popup').evaluate('el=>el.scrollHeight<=el.clientHeight+1'), '720p 应能看到放回按钮'
    p.set_viewport_size(dict(width=1366,height=768))
    t.key(PULL,'Space')
    assert sheet(p,False) == cover
    t.key(PULL,'ArrowLeft')
    assert sheet(p,True) == inner
    t.key(PULL,'ArrowRight')
    assert sheet(p,False) == cover
    t.enter('close')
    assert draft(p)==start
    p.wait_for_function("document.activeElement.dataset.act==='edFiles'")
    empty_draft(t)
    for source in ORIGINALS:
        t.cmd('edFiles')
        if source.startswith('errata-'):
            t.click(PULL)
        t.link(source,'.ed-report ')
        assert not p.is_visible('#popup')
        assert p.is_visible('#r-'+source) and p.evaluate('id=>here().id===R[id].page',source)
        if source!='errata':
            assert p.evaluate('here().anchor')==source
        t.cmd('back')
        empty_draft(t)
    t.enter('public','x')
    t.enter('envelope','h')
    t.enter('preview')
    t.key('.ed-preview [data-act=close]','Enter')
    ready=draft(p)
    t.enter('edFiles')
    t.click(ART)
    assert sheet(p,True)==inner
    p.keyboard.press('Escape')
    assert not p.is_visible('#popup') and draft(p)==ready
    t.enter('clearDraft')
    empty_draft(t)
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    t.url('archive.qc/release')
    assert p.evaluate('S.guest') and not p.locator('[data-act=edFiles]').count()
    p.evaluate("QCWorld.readerFold()")
    assert not p.is_visible('#popup')


def draw(t, touch):
    p=t.p
    old_desk(t,True)
    if touch:
        p.evaluate('S.size=2')
        t.url('archive.qc/release')
    start=draft(p)
    t.cmd('edFiles')
    cover=sheet(p,False)
    box=p.locator(ART).bounding_box()
    y=box['y']+box['height']/2
    def pos(f):
        return box['x']+box['width']*f
    if touch:
        assert box['height']>=box['width']*.85, '窄屏图里两份物证应叠放，避免把报上小字缩得太小'
        assert p.locator('.rf-tab span:visible').first.evaluate('el=>el.offsetHeight<parseFloat(getComputedStyle(el).lineHeight)*1.6')
        edge=p.context.new_cdp_session(p)
        def finger(name, at=None,dy=0):
            pts=[] if at is None else [dict(x=pos(at),y=y+dy)]
            edge.send('Input.dispatchTouchEvent',dict(type='touch'+name,touchPoints=pts))
        for action in ('Cancel','End'):
            finger('Start',.86)
            finger('Move',.56)
            finger('Move',.18)
            finger(action)
            p.wait_for_timeout(75)
            if action=='Cancel':
                assert sheet(p,False)==cover
        assert sheet(p,True)!=cover
        p.locator(PULL).tap()
        assert sheet(p,False)==cover
        finger('Start',.48,85)
        finger('Move',.49,10)
        finger('Move',.48,-70)
        finger('End')
        p.wait_for_function('dlg.scrollTop>0')
        assert sheet(p,False)==cover, '纸夹上能纵向推纸，不误抽'
    else:
        p.mouse.move(pos(.8),y)
        p.mouse.down()
        p.mouse.move(pos(.2),y,steps=4)
        p.mouse.move(pos(.8),y,steps=4)
        p.mouse.up()
        assert sheet(p,False)==cover
        p.mouse.move(pos(.83),y)
        p.mouse.down()
        p.mouse.move(pos(.4),y,steps=3)
        partial=sheet(p,False)
        assert partial!=cover
        p.mouse.move(pos(.13),y)
        p.mouse.up()
        assert sheet(p,True) not in (cover,partial)
        p.mouse.down()
        p.mouse.move(pos(.82),y,steps=4)
        p.mouse.up()
        assert sheet(p,False)==cover
    t.click('.ed-report [data-act=close]')
    assert start==draft(p)
    empty_draft(t)


def turn_while_open(t):
    """普通动效、窗口宽度改变、快速收回和退出时清理。"""
    p=t.p
    old_desk(t,True)
    p.evaluate('S.quiet=false')
    assert not p.evaluate('QCWorld.still()')
    empty=draft(p)
    t.enter('edFiles')
    cover=sheet(p,False)
    t.click(ART)
    p.wait_for_timeout(320)
    reverse=sheet(p,True)
    assert cover!=reverse
    p.set_viewport_size(dict(width=390,height=844))
    p.wait_for_function('document.querySelector(".ed-report canvas").height>150')
    assert sheet(p,True)!=reverse
    p.set_viewport_size(dict(width=1366,height=768))
    p.wait_for_function('document.querySelector(".ed-report canvas").height<150')
    assert sheet(p,True)==reverse
    t.key(PULL,'ArrowRight')
    t.key(PULL,'ArrowLeft')
    t.key(PULL,'ArrowRight')
    p.wait_for_timeout(320)
    assert sheet(p,False)==cover
    t.key(PULL,'Enter')
    p.keyboard.press('Escape')
    assert not p.is_visible('#popup') and draft(p)==empty
    empty_draft(t)


if __name__=='__main__':
    with browser_pool():
        with game(pure=True) as p:
            desk_keys(Player(p))
        with game() as p:
            draw(Player(p),False)
        with game(320,675,is_mobile=True,has_touch=True,reduced_motion='reduce') as p:
            draw(Player(p),True)
        with game(reduced_motion='no-preference') as p:
            turn_while_open(Player(p))
    print('2011 年纸夹、六处原件、空版和预览、访客、键鼠与触屏大字通过。')
