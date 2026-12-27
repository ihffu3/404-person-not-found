"""小游戏首屏、键鼠操作、反馈和重访。python -B tests/dawn_games.py [用例名 ...]"""
import sys

from play import Player, browser_pool, game


def visit(t, page):
    t.p.evaluate('page=>go(page)', page)
    t.route(page)
    fit(t.p)


def fit(p):
    over = p.evaluate("""()=>[paper,...paper.querySelectorAll(
      '.lead section,.lead section button,.lead section summary,.lead section input'
    )].filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+2)
      .map(el=>[el.className,el.textContent.slice(0,15),el.scrollWidth-el.clientWidth])""")
    assert not over, over


def visible(p, *selectors):
    for sel in selectors:
        box = p.locator(sel).first.evaluate("""el=>{
          const v=paper.getBoundingClientRect(),r=el.getBoundingClientRect();
          return [r.top-v.top,v.bottom-r.bottom,r.width,r.height]
        }""")
        assert min(box[:2]) >= -1 and min(box[2:]) > 0, (sel,box)


def paper(t):
    p = t.p
    visit(t, 'nwsDesk')
    visible(p, '.nws-status', '[data-act=nwsSnip][data-val="40"]')
    assert p.locator('.nws-cell').count() == 69
    t.cmd('nwsBlank')
    center = p.locator('[data-act=nwsSnip][data-val="40"]')
    center.evaluate("el=>el.scrollIntoView({block:'center'})")
    center.hover()
    assert p.locator('.nws-preview').count() == 1
    cell = '[data-act=nwsSnip][data-val="31"]'
    center.press('ArrowUp')
    # 光标留在原地。大字下视口会滚动，鼠标下经过的新格不能抢走键盘预览。
    center.evaluate("""async el=>{
      paper.scrollTop+=2*el.getBoundingClientRect().height;
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
    }""")
    assert p.locator(cell).evaluate('el=>el===document.activeElement')
    assert p.locator('.nws-cell[tabindex="0"]').get_attribute('data-val') == '31'
    # 键盘预览先显示同一叠上的四处，移动焦点不会真的剪纸。
    group = p.locator('.nws-hit .nws-preview').evaluate_all('cells=>cells.map(c=>c.dataset.val)')
    assert sorted(group) == ['31','39','41','49'], group
    assert '4 处' in p.locator(cell).aria_snapshot()
    assert not p.locator('.nws-cell[aria-pressed=true]').count()
    p.keyboard.press('Enter')
    assert p.locator('.nws-cell[aria-pressed=true]').count() == 4
    assert '4' in p.inner_text('.nws-status')
    visible(p, '.nws-status', cell)
    t.cmd('nwsInk', 1)
    t.cmd('nwsHang')
    assert '靛青' in p.inner_text('.nws-saved')
    t.link('ponyRoom-1', '.nws-saved ')
    visit(t, 'nwsDesk')
    assert '靛青' in p.inner_text('.nws-status')
    assert p.locator('.nws-saved [data-go]').count() == 3
    t.cmd('nwsBlank')
    t.cmd('nwsRestore')
    assert p.locator('.nws-cell[aria-pressed=true]').count() == 4
    fit(p)


def studio(t):
    p = t.p
    visit(t, 'nctEdit')
    first = '[data-act=nctPad][data-val="0"]'
    visible(p, '.nctTip', first)
    assert '挂筒' in p.inner_text('.nctTip')
    assert p.locator('button.nctPad').count() == 24
    for dest in ('nctList','nctClip','nctLetter'):
        assert p.locator(f'#r-nctEdit [data-go={dest}]:visible').count() == 1, dest
    assert '每种片尾' not in p.inner_text('.nctDesk')
    t.key('.nctDesk details summary', 'Enter')
    assert '每种片尾' in p.inner_text('.nctDesk')
    t.key('.nctDesk details summary', 'Space')
    scene = p.locator('.nctDesk canvas')
    pixels = lambda: scene.evaluate('c=>c.toDataURL()')
    dry = pixels()
    t.enter('nctPad', 0)
    assert '黄豆' in p.inner_text('.nctTip')
    p.keyboard.press('ArrowDown')
    p.keyboard.press('ArrowRight')
    p.keyboard.press('Enter')
    assert '雨点' in p.inner_text('.nctOutput') and pixels() != dry
    t.cmd('nctSolo', 0)
    assert pixels() == dry
    t.cmd('nctSolo', 1)
    assert pixels() != dry
    t.cmd('nctPad', 14)
    t.cmd('nctCheck')
    visible(p, '.nctTip')
    assert '歇一歇' in p.inner_text('.nctTip')
    t.cmd('nctSend')
    t.route('nctLetter')
    assert '半勺醋' in p.inner_text('.nctMail')
    t.cmd('nctCopy')
    assert '歇一歇' in p.inner_text('.nctTip')
    assert p.locator('.nctPad[aria-pressed=true]').count() == 3
    fit(p)


def pager(t):
    p = t.p
    visit(t, 'pgrDesk')
    visible(p, '.pgr-bodytext', '[data-act=pgrAsk]')
    assert p.locator('.pgr-times button').count() == 10
    assert '不接外线' not in p.inner_text('.pgr-cabinet')
    t.key('.pgr-cabinet details summary', 'Enter')
    assert '不接外线' in p.inner_text('.pgr-cabinet')
    t.key('.pgr-cabinet details summary', 'Space')
    t.cmd('pgrAsk')
    t.cmd('pgrCancel')
    t.cmd('pgrQuery', '西门')
    assert '18:19' in p.inner_text('.pgr-lcd')
    t.key('.pgr-lcd', 'Enter')
    p.locator('[data-act=pgrReceive]').wait_for(state='visible',timeout=5100)
    visible(p, '[data-act=pgrReceive]')
    t.cmd('pgrReceive')
    assert '门开了' in p.inner_text('.pgr-bodytext')
    t.cmd('pgrOld')
    t.cmd('pgrClear')
    visit(t, 'pgrBook')
    visit(t, 'pgrDesk')
    assert p.locator('.pgr-times button').count() == 10
    hit = p.locator('.pgr-times [data-val="4"]')
    assert '已收' in hit.aria_snapshot(), hit.aria_snapshot()
    assert '已收' not in p.locator('.pgr-times [data-val="3"]').aria_snapshot()
    t.cmd('pgrMail', 4)
    assert '门开了' in p.inner_text('.pgr-bodytext')
    fit(p)


def paint(t):
    p = t.p
    visit(t, 'pxdBoard')
    board = 'canvas[data-pxd-board]'
    visible(p, '.pxd-bar strong')
    assert '猫耳' in p.inner_text('.pxd-bar')
    assert all(k in p.inner_text('#pxdGuide') for k in ('方向键','空格'))
    assert p.locator('.pxd-colors button').count() == 15
    t.key(board, 'Space')
    visible(p, '.pxd-bar [data-act=pxdClips]')
    t.enter('pxdClips')
    assert p.is_visible('[data-act=pxdSave]:focus')
    t.enter('pxdSave')
    assert '已存进甲夹' in p.inner_text('.pxd-note')
    p.reload()
    t.cmd('pxdClips')
    assert p.is_visible('[data-act=pxdHang]:focus')
    t.enter('pxdHang')
    visible(p, '.pxd-hung [data-go=pxdTable]')
    t.link('pxdTable', '.pxd-hung ')
    visit(t, 'pxdBoard')
    assert '旧帖' in p.inner_text('.pxd-bar')
    t.cmd('pxdClips')
    assert p.is_visible('.pxd-hung [data-go=pxdTable]:focus')
    t.cmd('pxdSheet', 'frog')
    visit(t, 'pxdTable')
    visit(t, 'pxdBoard')
    assert '猫耳' not in p.inner_text('.pxd-desk')
    assert p.locator('.pxd-clips button').count() == 3
    fit(p)


def books(t):
    p = t.p
    visit(t, 'bkfMarket')
    visible(p, '.bkfMsg', '[data-act=bkfTurn][data-val="1"]')
    assert '车圈儿' in p.inner_text('.bkfMsg')
    assert p.inner_text('.bkfBox').count('单车逛花市') == 1
    t.key('.bkfBox details summary', 'Enter')
    assert p.is_visible('.bkfStrip') and '一扇窗的菜地' in p.inner_text('.bkfStrip')
    t.key('.bkfBox details summary', 'Space')
    t.cmd('bkfTurn', 2)
    assert '夹在这页' in p.inner_text('.bkfMsg')
    t.cmd('bkfTag')
    assert '18' in p.inner_text('.bkfLabel')
    assert p.locator('.bkfSpread[aria-hidden=false] .bkfThread').is_visible()
    t.cmd('bkfTrade', 1)
    assert '单车逛花市' in p.inner_text('.bkfTitle')
    t.cmd('bkfUndo')
    assert '一尺花布' in p.inner_text('.bkfTitle')
    t.cmd('bkfTrade', 1)
    visit(t, 'bkfFair')
    visit(t, 'bkfMarket')
    assert '单车逛花市' in p.inner_text('.bkfTitle')
    assert '车筐' in p.inner_text('.bkfMsg')
    for i, page in [(2,1),(3,2)]:
        t.cmd('bkfTurn', page)
        t.cmd('bkfTag')
        t.cmd('bkfTrade', i)
    assert '一扇窗的菜地' in p.inner_text('.bkfTitle')
    t.cmd('bkfOpen')
    t.cmd('bkfOpen')
    assert '铅笔记' in p.inner_text('.bkfInsert')
    fit(p)


def closeups(t):
    p = t.p
    for key,page in [('nws','nwsDesk'),('pgr','pgrDesk'),('nct','nctEdit')]:
        p.evaluate('args=>QCWorld.web(args[0],{bench:args[1]})', [page,key])
        assert p.is_visible('#web.qb-on')
        fit(p)
    for dest in ('nctList','nctClip'):
        assert p.locator(f'#r-nctEdit [data-go={dest}]:visible').count() == 1, dest
    t.link('nctList')
    assert '黄豆上筛' in p.inner_text('.nctSlip')
    p.evaluate("QCWorld.web('bkfMarket',{bench:'bkf',fromScene:'kiosk'})")
    shelf = p.locator('.bkfShelf')
    assert shelf.locator('canvas').count() == 4
    held = shelf.locator('[aria-current=true]')
    assert '红格' in held.aria_snapshot()
    t.cmd('bkfTurn', 2)
    t.cmd('bkfTag')
    t.cmd('bkfTrade', 1)
    assert '湖蓝' in held.aria_snapshot()
    t.cmd('bkfUndo')
    assert '红格' in held.aria_snapshot()
    fit(p)


def repeat_taps(t):
    # 连点同一格应该开、关、再开。按真实屏幕坐标，不让自动定位掩盖提示换行造成的移位。
    p = t.p
    tap = p.touchscreen.tap if p.viewport_size['width'] < 500 else p.mouse.click
    for page,key,num in [('nctEdit','nctPad',0),('nwsDesk','nwsSnip',32)]:
        visit(t, page)
        btn = p.locator(f'[data-act={key}][data-val="{num}"]')
        box = btn.bounding_box()
        before = btn.get_attribute('aria-pressed')
        for count in range(1,4):
            tap(box['x']+box['width']/2,box['y']+box['height']/2)
            after = btn.bounding_box()
            assert abs(after['y']-box['y']) < 2, (key,count,box,after)
            assert (btn.get_attribute('aria-pressed') == before) == (count%2 == 0)


if __name__ == '__main__':
    cases = (paper,studio,pager,paint,books,closeups,repeat_taps)
    names = [s for s in sys.argv[1:] if not s.startswith('--')]
    assert set(names) <= {case.__name__ for case in cases}, names
    sizes = [(1366,768,1),(390,844,1),(1280,720,2),(390,844,2),(320,675,2)]
    with browser_pool():
        for case in cases:
            if names and case.__name__ not in names:
                continue
            for w,h,size in sizes:
                with game(w,h,has_touch=w<500,is_mobile=w<500) as p:
                    p.evaluate("""scale=>{
                      S.size=scale;S.quiet=true;S.river.flags.fullWeb=false;QCWorld.web('photo')
                    }""",size)
                    case(Player(p))
                    assert p.evaluate('checkState(S)')
                    print('PASS',case.__name__,w,h,size,flush=True)
