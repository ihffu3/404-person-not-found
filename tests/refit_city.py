"""离线街坊图、来信、窗台和两件实物。python -B tests/refit_city.py"""
import sys
from play import Player, game, browser_pool


def open_page(p, target):
    p.evaluate("id=>go(id)", target)


def check_width(p, selectors):
    errors = p.locator('#paper,' + selectors).evaluate_all("""els=>els
      .filter(el=>el.clientWidth && el.scrollWidth > el.clientWidth+2)
      .map(el=>[el.id||el.className, el.scrollWidth, el.clientWidth])""")
    assert not errors, errors[:6]


def on_paper(p, *selectors):
    for selector in selectors:
        bounds = p.locator(selector).first.evaluate("""el=>{
          const r=el.getBoundingClientRect(),v=paper.getBoundingClientRect();
          return [r.top-v.top,r.bottom-v.bottom]
        }""")
        assert bounds[0] >= -1 and bounds[1] <= 1, (p.viewport_size, selector, bounds)


def one_line(p, selector):
    centers = p.locator(selector).first.evaluate("""el=>[...el.children].map(child=>{
      const r=child.getBoundingClientRect();return (r.top+r.bottom)/2
    })""")
    assert max(centers)-min(centers) < 2, (p.viewport_size, selector, centers)


def crowd(p):
    # 只给隔离窗口的列表制造足以翻页的已收信条件。遍历每项实际玩法另见 town.py。
    p.evaluate("""()=>{
      for(const k of 'abc vot hct bkf bth btl blb clk crn vcr ime ltn lex lio stl race sgn reu sew fin impr'.split(' '))
        S.tasks[k]={done:true};
      Object.assign(S.tasks,{nws:{ink:1,tool:2,pattern:'2203010002013',undo:[],hung:{ink:1,pattern:'2203010002013'}},
        wve:{...Q.weaving.blank(),level:4,table:-1},arc:{wins:1},pony:{invited:true},
        plum:{menu:true,back:true,ad:1,read:true,shop:2,road:1,n:3,done:true,next:true,taste:-1,error:''},
        wani:{sent:true},mth:{gift:true},cap:{solved:true},bus:{stamps:1}});
      if(!checkState(S))throw Error('invalid collection fixture');
    }""")


def atlas(p):
    t = Player(p)
    open_page(p, 'atlas')
    entries = p.evaluate('Q.atlasEntries()')
    assert len(entries) == 111
    targets = [id for row in entries for id in row['remaining']]
    assert len(targets) == len(set(targets)) == 266
    assert p.locator('.at-trip:visible canvas').count() == 3, '完整网页也要有三张相片'
    assert p.locator('[data-act=atlasMap]').count() == 1
    if p.is_visible('.at-view'):
        t.cmd('atlasMap')
    assert not p.is_visible('.at-view')
    assert p.locator('.at-place:visible').count() == 8
    if p.evaluate('QCWorld.classic()'):
        assert p.locator('.at-trip[data-w]').count() == 0
        assert p.locator('.at-trip[data-go]').count() == 3
    keys = lambda: p.locator('.at-stop:visible').evaluate_all("els=>els.map(e=>e.dataset.stop)")
    assert len(keys()) == 12
    expected = [r['key'] for r in entries]
    visited = []
    for i in range(0, len(entries), 12):
        if i:
            t.enter('atlasPage', i//12)
        visited.extend(keys())
    assert visited == expected
    t.click('.at-stop:visible .at-title')
    t.cmd('back')
    last_page = expected[(len(expected)-1)//12*12:]
    assert keys() == last_page and not p.is_visible('.at-view')
    assert p.evaluate("document.activeElement.closest('.at-stop')?.dataset.stop") == last_page[0]
    for word, key in [('一小團藍 糖罐', 'wth'), ('织书签', 'wve')]:
        p.fill('#at-term', word)
        p.press('#at-term', 'Enter')
        assert keys() == [key]
    t.cmd('atlasClear')
    assert keys() == expected[:12]
    t.cmd('atlasMap')
    assert p.is_visible('.at-view')
    for w,h in [(1280,720),(390,844),(320,675)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.evaluate('S.size=2;refresh()')
        assert p.locator('#at-bag').evaluate("el=>getComputedStyle(el).whiteSpace==='nowrap'")
        check_width(p, '.at-page,.at-by,#at-bag,.at-trip,.at-page button,.at-pages')
        one_line(p,'.at-pages')


def photos(p):
    # 网页密度、能否进现场是独立偏好，四种组合都能翻同一套街坊相片。
    photos = []
    for mode in ('classic','story'):
        for full in (False,True):
            p.evaluate("""([mode,full])=>{
              S.river.mode=mode;S.river.flags.fullWeb=full;go('atlas')
            }""", [mode,full])
            assert p.evaluate('Q.compactReading()') != full
            assert p.is_visible('.at-page.at-full') == full
            assert p.locator('.at-trip:visible canvas').count() == 3
            assert p.is_visible('.at-by [data-w=places]') == (mode=='story')
            heights = p.locator('.at-place').evaluate_all("els=>els.map(el=>el.offsetHeight)")
            assert len(set(heights)) == 1, heights
            photos.append(p.locator('.at-trip canvas').evaluate_all("els=>els.map(el=>el.toDataURL())"))
    assert all(photos[0] == snap for snap in photos), '纯网页相片缺少实物'
    available, changed = p.evaluate("""()=>{
      S.river.mode='classic';go('atlas');
      const n=Q.atlasEntries().length,before=JSON.stringify([S.tasks,S.story,S.river.flags]);
      const keys=new Set();
      for(let i=0;i<n;i+=3){
        for(const button of paper.querySelectorAll('.at-trip')){
          if(!button.dataset.go)throw Error('纯网页相片去向错误');
          keys.add(button.dataset.trip)
        }
        QCWorld.dealTrips()
      }
      S.river.mode='story';
      return [keys.size,before!==JSON.stringify([S.tasks,S.story,S.river.flags])]
    }""")
    assert available==111 and not changed
    p.set_viewport_size(dict(width=390,height=844))
    p.evaluate("S.size=2;S.river.flags.courtHour=0;go('atlas')")
    assert '2010' in p.inner_text('.at-trip[data-trip=jzi]'), '相片也应在跨年代前提示年份'
    on_paper(p, '.at-trip:last-child')
    p.evaluate("S.quiet=true;go('rlyStart')")
    Player(p).cmd('rlyHit',0)
    p.evaluate("go('atlas',{fromScene:'tailor'})")
    choices = p.locator('.at-trip').evaluate_all('els=>els.map(e=>e.dataset.trip)')
    assert len(set(choices)) == 3 and choices[1]=='rly', choices
    assert p.evaluate("id=>Q.atlasEntries().find(r=>r.key===id).area",choices[0]) == 6
    heading = p.evaluate("Q.atlasEntries().find(r=>r.key==='rly').title")
    assert p.get_by_role('button', name='接着玩，'+heading, exact=True).is_visible()


def tracking(p):
    # 逛过的帖子仍能查到。只有实际动手或主动选择接着玩才在未完列表留位置。
    t = Player(p)
    open_page(p,'rlyLine')
    assert p.evaluate("!Q.streetAt().new&&!Q.streetAt().more")
    t.link('rlyStart')
    assert p.evaluate("!Q.streetAt().more")
    open_page(p,'atlas')
    assert not p.locator('#at-bag option[value=more]').count()
    t.cmd('back')
    t.cmd('rlyHit',0)
    assert p.evaluate("Q.streetAt().more")
    open_page(p,'atlas')
    p.select_option('#at-bag','more')
    assert p.locator('.at-trip').count()==1
    t.click('.at-trip')
    t.route('rlyStart')
    assert p.evaluate("Q.streetAt().more&&S.tasks.rly.path==='U'")
    t.cmd('notebook')
    t.cmd('pauseStory','rly')
    t.cmd('close')
    t.cmd('rlyHit',0)
    assert p.evaluate("!Q.streetAt().more&&S.tasks.rly.path==='UU'")
    t.cmd('watchStory','rly')
    assert p.evaluate("Q.streetAt().more&&S.tasks.rly.path==='UU'")


def resume(p):
    t = Player(p)
    p.evaluate("S.river.mode='story';go('clkRun')")
    t.cmd('clkPart',2)
    pos = p.evaluate("paper.scrollTop=731;paper.scrollTop")
    assert pos > 400
    p.evaluate("go('atlas',{atlasMode:'more'})")
    before = p.evaluate("S.tasks.atlas.book.find(row=>row.key==='clk').top")
    t.cmd('atlasResume','clk')
    after, skip = p.evaluate("[paper.scrollTop,paper.querySelector('.at-skip')?.getBoundingClientRect().height]")
    assert abs(before-pos)<2 and abs(after-before)<2, (pos,before,after,skip)


def echoes(p):
    crowd(p)
    t = Player(p)
    open_page(p, 'mailbox')
    assert p.is_visible('.shelf [data-act=mail]') and not p.is_visible('.postRow')
    t.cmd('postBox', 2)
    expected = p.evaluate("Object.fromEntries(Q.atlasEntries().flatMap(r=>r.replies.map(id=>[id,r.title])))")
    cards = p.locator('.postRow:visible')
    assert cards.count() == 12, ('回信每页 12 条', cards.count())
    seen = []
    for offset in range(0,len(expected),12):
        if offset:
            t.enter('postPage', offset//12)
        visible = cards.evaluate_all("""els=>els.map(e=>[e.dataset.go,e.querySelector('.post-story')?.textContent])""")
        assert len(visible) == min(12,len(expected)-offset)
        assert all(expected[i] == name for i,name in visible), visible
        spoken = p.locator('.postRows').get_by_role('group').evaluate_all(
            "els=>els.map(el=>el.getAttribute('aria-label'))")
        assert spoken == list(dict.fromkeys(name for _,name in visible)), spoken
        seen.extend(visible)
    assert len(seen) == len(expected) and dict(seen) == expected
    runs = [name for j,(_,name) in enumerate(seen) if not j or seen[j-1][1] != name]
    assert len(set(runs)) == len(runs)
    t.link('den')
    t.cmd('back')
    assert cards.first.get_attribute('data-go') == seen[-(len(expected)%12 or 12)][0]
    p.fill('#post-term','向晚 空信封')
    assert cards.count() == 1 and cards.first.get_attribute('data-go') == 'ponyRoom-1'
    assert p.locator('.postRows').get_by_role('group').count() == 1
    p.press('#post-term','Enter')
    p.keyboard.press('Enter')
    assert p.is_visible('#r-ponyRoom-1 .nws-reply')
    t.cmd('back')
    assert p.input_value('#post-term') == '向晚 空信封' and cards.count() == 1
    assert p.evaluate("document.activeElement.dataset.go==='ponyRoom-1'")
    t.cmd('postClear')
    assert cards.count() == 12
    p.reload()
    assert cards.first.get_attribute('data-go') == seen[0][0], '清除后不应跳回历史页码'
    for w,h in [(390,844),(320,675),(1280,720)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.evaluate("S.size=2;go('mailbox',{postView:2})")
        # 即使放下收齐全城回信时的最长页码，也不要把“下页”挤到另一行。
        p.evaluate("""for(const sel of paper.querySelectorAll('.post-pages select'))
          sel.options[sel.selectedIndex].text='21/21'""")
        one_line(p,'.post-pages')
        check_width(p, '.postRows,.postRow,.post-pages,.post-sort,.post-story')
        on_paper(p, '.postTabs', '#post-term')
    # 原帖和回信有时共用一个地址，退回后应落到刚读过的信。
    p.evaluate("go('atlas',{atlasFind:'酸梅汤搬家'})")
    source = '.at-stop[data-stop=plum] .at-letter'
    t.click(source)
    t.route('plumask')
    t.cmd('back')
    assert p.locator(source).evaluate("e=>e===document.activeElement")


def drawer(p):
    crowd(p)
    t = Player(p)
    open_page(p,'den')
    t.cmd('denJump')
    assert p.locator('#den-area option').count() == 9, '八个街坊加全城'
    assert p.locator('#den-kind option').count() == 3
    keys = lambda: p.locator('.den-grid button').evaluate_all("els=>els.map(e=>e.dataset.val)")
    p.select_option('#den-kind','work')
    assert set(keys()) == {'wve','nws'}, keys()
    p.select_option('#den-area','7')
    assert keys() == ['nws']
    p.fill('#den-find','剪窗花')
    t.cmd('denMode','replay')
    t.cmd('denRun','nws')
    t.cmd('denExit')
    assert p.input_value('#den-area') == '7' and p.input_value('#den-kind') == 'work'
    assert p.input_value('#den-find') == '剪窗花' and keys() == ['nws']
    t.cmd('denClear')
    t.cmd('denMode','sill')
    p.select_option('#den-area','0')
    p.select_option('#den-kind','stamp')
    assert 'nws' not in keys() and 'wve' not in keys()
    field = p.locator('#den-find').element_handle()
    t.cmd('denPage',1)
    assert field.evaluate("el=>el===document.querySelector('#den-find')"), '只翻照片，查找栏留在原处'
    old = keys()
    t.link('roll')
    t.cmd('back')
    assert keys() == old and p.input_value('#den-kind') == 'stamp'
    p.reload()
    assert keys() == old and p.input_value('#den-kind') == 'stamp'
    for w,h in [(1280,720),(390,844),(320,675)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.evaluate('S.size=2;refresh()')
        t.cmd('denJump')
        check_width(p, '.den-shelf,.den-btn,.den-look,.den-grid,.den-print,#den-area,#den-kind')
        on_paper(p, '[data-act=denMode][data-val=replay]', '#den-find', '.den-print')
    p.evaluate("S.tasks.echo['ponyRoom-1']=1000;go('den')")
    t.cmd('denJump')
    assert keys()[0]=='nws'
    on_paper(p, '[data-act=denMode][data-val=replay]', '#den-find', '.den-print')


def flowers(p):
    t = Player(p)
    open_page(p,'ponyRoom-1')
    original = p.locator('#r-ponyRoom-1 > .quote-text').inner_text()
    assert '下次给你剪马鬃' in original and not p.locator('.nws-reply').count()
    open_page(p,'nwsDesk')
    t.cmd('nwsInk',1)
    expected = p.evaluate("Q.playerDay()+' '+gameTime()")
    t.cmd('nwsHang')
    t.link('ponyRoom-1','.nws-saved ')
    assert p.locator('#r-ponyRoom-1 > .quote-text').inner_text() == original
    reply = p.locator('#r-ponyRoom-1 .nws-reply')
    assert '本次来信' in reply.inner_text() and '向晚' in reply.inner_text(), reply.inner_text()
    assert reply.locator('time').get_attribute('datetime') == expected.replace(' ','T')
    p.reload()
    assert reply.locator('time').get_attribute('datetime') == expected.replace(' ','T')
    p.evaluate("go('mailbox',{postView:2})")
    assert p.locator('.postRow[data-go=ponyRoom-1] time').get_attribute('datetime') == expected.replace(' ','T')
    assert p.evaluate('checkState(S)')
    open_page(p,'nwsDesk')
    t.cmd('nwsInk',2)
    replaced = p.evaluate("Q.replyNow()")
    t.cmd('nwsHang')
    assert replaced != expected and p.evaluate("Q.echoReceived('ponyRoom-1')") == replaced
    assert p.evaluate("Q.echoReceived('kpsSill-1')") == replaced
    assert not p.evaluate("Q.goodFlower({...S.tasks.nws,hungAt:'2019-06-13 00:13'})")
    p.evaluate("delete S.tasks.nws.hungAt;delete S.tasks.echoStamp;go('ponyRoom-1')")
    assert not reply.locator('time').count() and '未留' in reply.inner_text()
    p.evaluate("S.guest=true;refresh()")
    assert not p.locator('.nws-reply').count()


def weave(p):
    t = Player(p)
    for w,h in [(1280,720),(390,844)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.evaluate("""S.tasks.wve={...Q.weaving.blank(),level:4,table:3,lift:1,rows:[1,1]};
         S.size=2;go('wveLoom')""")
        cols = p.locator('.wve').evaluate("el=>getComputedStyle(el).gridTemplateColumns.split(' ').length")
        assert cols == 1, (w,cols)
        rows = p.locator('.wve-pad button').evaluate_all("els=>els.map(e=>e.getBoundingClientRect().top)")
        assert rows[0] == rows[2] < rows[3] == rows[5], rows
        t.cmd('wveSend')
        t.enter('wveKeep')
        assert p.evaluate("S.tasks.wve.design.length===3")
        check_width(p, '.wve,.wve-side,.wve-keys,.wve button')
    open_page(p,'typSlip-5')
    assert '本次来信' in p.inner_text('.wve-note')


def loom_scene(p):
    t = Player(p)
    for w,h in [(1280,720),(390,844),(320,675)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.evaluate("""QCWorld.web();S.river.mode='story';S.size=2;
          S.tasks.wve={...Q.weaving.blank(),level:4,table:3,lift:1,rows:[1,1]};
          refresh();QCWorld.enter('tailor');Q.weaving.open()""")
        scope = '#rvPanel '
        pad = p.locator(scope+'.wve-pad button')
        rows = pad.evaluate_all("els=>els.map(e=>e.getBoundingClientRect().top)")
        assert rows[0] == rows[2] < rows[3] == rows[5], rows
        assert p.locator(scope+'.wve').evaluate("el=>el.offsetWidth >= .95 * el.parentElement.clientWidth")
        t.cmd('wveSend',area=scope)
        assert p.locator(scope+'[data-act=wveKeep]').evaluate("""el=>{
          const b=el.getBoundingClientRect(),area=el.closest('.rvBody').getBoundingClientRect();
          return b.top>=area.top && b.bottom<=area.bottom+1 && b.bottom<=innerHeight
        }""")
        t.cmd('wveKeep',area=scope)
        assert p.evaluate("S.tasks.wve.design.length===3")
        p.keyboard.press('Escape')


def relay(p):
    open_page(p, 'rlyStart')
    got = p.evaluate("""()=>{
      const hit=paper.querySelector('[data-act=rlyHit][data-val="0"]');
      hit.click();hit.click();hit.click();
      return [S.tasks.rly.path,paper.querySelector('.rly-line').innerText]
    }""")
    assert got[0] == 'U' and '再试一次' not in got[1], got
    p.wait_for_function("()=>!paper.querySelector('[data-act=rlyHit]').disabled")
    t = Player(p)
    t.cmd('rlyHit',1)
    assert '再试一次' in p.inner_text('.rly-line') and p.evaluate("S.tasks.rly.path==='U'")
    p.evaluate("S.quiet=true")
    for ch in 'UDUHDUUUHUDUDH':
        t.cmd('rlyHit','UDH'.index(ch))
    assert p.is_visible('[data-act=rlySet]')
    received = p.evaluate("Q.echoReceived('raceClock-5')")
    assert received
    t.link('raceClock-5','.rly-links ')
    assert p.locator('.rly-note time').get_attribute('datetime') == received.replace(' ','T')


def relay_scene(p):
    t = Player(p)
    p.evaluate("S.quiet=true;S.river.mode='story';QCWorld.enter('stadium');Q.rainRelay.open()")
    for ch in 'UUDUH':
        t.cmd('rlyHit','UDH'.index(ch),area='#rvPanel ')
    expected = p.evaluate("Q.replyNow()")
    assert p.evaluate("Q.echoReceived('raceClock-5')") == expected
    t.link('raceClock-5','#rvPanel ')
    assert p.locator('.rly-note time').get_attribute('datetime') == expected.replace(' ','T')


def touch(p):
    p.set_viewport_size(dict(width=390,height=844))
    p.evaluate("S.size=2;go('atlas')")
    p.tap('[data-act=atlasMap]')
    assert not p.is_visible('.at-view')
    p.tap('[data-act=atlasDeal]')
    p.tap('[data-act=atlasArea][data-val="6"]')
    check_width(p, '.at-page,.at-stop,.at-tab,.at-ask')
    p.evaluate("""S.tasks.wve={...Q.weaving.blank(),level:4,table:3,lift:1,rows:[1,1]};
      go('wveLoom')""")
    p.tap('[data-act=wveSend]')
    on_paper(p,'[data-act=wveKeep]')
    p.tap('[data-act=wveKeep]')
    assert p.evaluate("S.tasks.wve.design.length===3")
    # 从万花筒上上下滑页面，浏览器接管滚动，不能算转过镜筒。
    open_page(p,'kalTube')
    canvas=p.locator('.kal canvas')
    canvas.scroll_into_view_if_needed()
    box=canvas.bounding_box()
    pos=p.evaluate("paper.scrollTop")
    touch=p.context.new_cdp_session(p)
    for i in range(7):
        touch.send('Input.dispatchTouchEvent',dict(type='touchStart' if not i else 'touchMove',
            touchPoints=[dict(id=1,x=box['x']+box['width']*.5,y=box['y']+box['height']*(.74-i*.08))]))
    touch.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
    p.wait_for_function("pos=>paper.scrollTop>pos+15",arg=pos)
    assert not on_list(p,'kal')


def on_list(p, key):
    return p.evaluate("""k=>Q.storyTracked(Q.atlasEntries().find(r=>r.key===k))""", key)


def browse_only(p):
    t = Player(p)
    open_page(p,'atlas')
    t.click('.at-stop[data-stop=plum] .at-title')
    t.route('plumask')
    assert not on_list(p,'plum')
    t.cmd('atlasReturn','plum')
    t.route('atlas')
    assert not on_list(p,'plum'), '返回地图不应等于接门牌任务'
    open_page(p,'kalTube')
    t.cmd('kalHint')
    assert not on_list(p,'kal'), '查看提示不算转过万花筒'
    t.key('.kal canvas','Tab')
    assert not on_list(p,'kal')
    p.evaluate("S.river.mode='story';S.river.flags.fullWeb=true;go('kalTube')")
    t.world('benchOpen')
    assert not on_list(p,'kal')
    t.world('benchClose')
    assert not on_list(p,'kal')
    t.cmd('kalHint')
    t.key('[data-act=kalHint]','ArrowRight')
    assert p.evaluate("S.tasks.kal.lens.angle===0")
    assert on_list(p,'kal'), '在提示上按方向键，转动万花筒也算实玩'


def key_play(p):
    t=Player(p)
    open_page(p,'kalTube')
    t.key('.kal canvas','ArrowRight')
    assert p.evaluate('S.tasks.kal.lens.angle===0&&!S.tasks.kal.got')
    assert on_list(p,'kal'), '方向键已转动一格，尚未收到第一封回信'
    t.cmd('atlasReturn','kal')
    t.route('atlas')
    assert p.evaluate("Q.atlasEntries().find(r=>r.key==='kal').more")
    p.reload()
    assert on_list(p,'kal')
    open_page(p,'kalTube')
    t.cmd('notebook')
    t.cmd('pauseStory','kal')
    t.cmd('close')
    t.key('.kal canvas','ArrowLeft')
    assert not on_list(p,'kal') and p.evaluate('S.tasks.kal.lens.angle===11')


def drag_play(p):
    open_page(p,'elpStage')
    canvas=p.locator('[data-elp=work]')
    canvas.scroll_into_view_if_needed()
    box=canvas.bounding_box()
    xy=lambda x,y:(box['x']+box['width']*x/320,box['y']+box['height']*y/180)
    p.mouse.move(*xy(155,102))
    assert not on_list(p,'elp')
    p.mouse.down()
    p.mouse.move(*xy(114,62),steps=6)
    p.mouse.up()
    assert p.evaluate("S.tasks.elp.phase===0&&!Q.hasEcho('wthAsh-8')")
    assert on_list(p,'elp'), '拖过象鼻但没接到伞也算玩过'
    p.reload()
    assert on_list(p,'elp') and p.evaluate('S.tasks.elp.x===114')
    open_page(p,'egrLight')
    t=Player(p)
    t.key('.egr canvas:visible','Shift+ArrowLeft')
    assert on_list(p,'egr'), '手动对焦也算动过观鸟镜'


def mid_drag(p):
    # 按住鼠标画一笔，松手前用键盘回街坊图。画板会在离开时保存这笔草稿。
    t=Player(p)
    open_page(p,'pxdBoard')
    board=p.locator('canvas[data-pxd-board]')
    board.scroll_into_view_if_needed()
    box=board.bounding_box()
    xy=lambda u,v:(box['x']+box['width']*u,box['y']+box['height']*v)
    p.mouse.move(*xy(.2,.2))
    p.mouse.down()
    p.mouse.move(*xy(.65,.2),steps=7)
    t.enter('atlasReturn','pxd')
    p.mouse.up()
    t.route('atlas')
    assert p.evaluate("S.tasks.pxd?.undo?.length===1")
    assert on_list(p,'pxd'), '离开时已保存画笔，也该能从任务本续画'
    p.reload()
    assert on_list(p,'pxd')


def visit_homes(p):
    t=Player(p)
    for owner,dest,act in [('pony','ponyRoom','ponyEar'),('win','winKey','winTurn')]:
        open_page(p,dest)
        assert not on_list(p,owner)
        t.cmd(act)
        state=p.evaluate("key=>Q.atlasEntries().find(r=>r.key===key)",owner)
        assert state['more'] and state['last']['id']==dest,(owner,state)
        assert not on_list(p,'kpsSill')
        p.evaluate("go('atlas',{atlasMode:'more'})")
        p.reload()
        t.cmd('atlasResume',owner)
        t.route(dest)
        open_page(p,state['play'])
        open_page(p,dest)
        saved=lambda:p.evaluate("k=>Q.atlasEntries().find(r=>r.key===k).last.id",owner)
        assert saved()==state['play'], '只是串门要保留棋盘或窗台的进度'
        t.cmd(act)
        assert saved()==dest, '动过屋里的物件后应能接着看'


def pen_and_disk(p):
    open_page(p,'dplDesk')
    surface=p.locator('canvas[data-dpl=write]')
    surface.scroll_into_view_if_needed()
    box=surface.bounding_box()
    xy=lambda x,y:(box['x']+box['width']*x/760,box['y']+box['height']*y/344)
    p.mouse.move(*xy(113,138))
    p.mouse.down()
    for x,y in [(121,141),(153,138),(192,134),(210,132),(222,136)]:
        p.mouse.move(*xy(x,y),steps=5)
    p.mouse.up()
    assert p.evaluate("S.tasks.dpl.drafts[0].steps.length===1") and on_list(p,'dpl')
    open_page(p,'dkpDesk')
    assert not on_list(p,'dkp')
    p.locator('[data-act=dkpFile][data-val="1"]').drag_to(p.locator('[data-act=dkpDrive][data-val="2"]'))
    assert p.evaluate("S.tasks.dkp.loc[1]===2") and on_list(p,'dkp')


def reply_at(p, dest, selector):
    stamp=p.evaluate("id=>Q.echoReceived(id)",dest)
    assert stamp, dest
    open_page(p,dest)
    target=p.locator(selector)
    assert target.count()==1 and target.get_attribute('data-echo-target') is not None, (dest,selector)
    assert target.locator('time').count()==1, dest
    assert target.locator('time').get_attribute('datetime')==stamp.replace(' ','T'), dest
    assert '本次来信' in target.inner_text(),dest
    assert not p.locator('.quote-text [data-echo-target]').count()
    assert target.locator('small.post-received').evaluate(
        "el=>getComputedStyle(el).color===getComputedStyle(el.parentElement).color"),dest
    size=p.viewport_size
    p.evaluate("S.size=2;refresh()")
    for w,h in ((1280,720),(980,720),(390,844),(320,675)):
        p.set_viewport_size(dict(width=w,height=h))
        check_width(p,selector+',.post-received,[data-echo-target]')
    p.set_viewport_size(size)
    p.evaluate("S.size=1;refresh()")


def letter_dates(p):
    t=Player(p)
    open_page(p,'umbDrop-6')
    original=p.locator('#r-umbDrop-6 > .quote-text').inner_text()
    assert not p.locator('#r-umbDrop-6 [data-echo-target]').count()
    open_page(p,'kalTube')
    t.key('.kal canvas','ArrowRight')
    t.key('.kal canvas','ArrowRight')
    reply_at(p,'umbDrop-6','#r-umbDrop-6 .kal-note')
    assert original==p.locator('#r-umbDrop-6 > .quote-text').inner_text()
    open_page(p,'egrLight')
    t.cmd('egrFind',2)
    t.cmd('egrDay')
    t.key('.egr canvas:visible','Shift+ArrowLeft')
    t.key('.egr canvas:visible','Space')
    reply_at(p,'dyrLens-4','#r-dyrLens-4 .egr-note')
    open_page(p,'bkpBook')
    for _ in range(4):
        t.cmd('bkpMove',1)
    t.cmd('bkpCheck')
    reply_at(p,'pawChair-6','#r-pawChair-6 .bkp-note')
    open_page(p,'elpStage')
    frame=p.locator('.elp canvas')
    for x,y in [(165,124),(247,88),(264,76)]:
        frame.scroll_into_view_if_needed()
        box=frame.bounding_box()
        p.mouse.click(box['x']+box['width']*x/320, box['y']+box['height']*y/180)
    reply_at(p,'wthAsh-8','#r-wthAsh-8 .elp-mail')
    p.evaluate("delete S.tasks.echoStamp;refresh()")
    assert '未留存' in p.inner_text('#r-wthAsh-8 .elp-mail')
    p.evaluate("S.guest=true;refresh()")
    assert not p.locator('[data-echo-target]').count()


def stool_dates(p):
    t=Player(p)
    open_page(p,'stlPair')
    t.cmd('stlFlip','in')
    for i,dest in enumerate(['stlTag','stlMiddle','stlSoup']):
        open_page(p,dest)
        t.cmd('stlKeep',i)
    open_page(p,'stlBook')
    for n in [2,1,0]:
        t.cmd('stlPlace',n)
    t.cmd('stlCount',8)
    t.cmd('stlOwner',2)
    t.cmd('stlSign')
    assert p.evaluate("S.tasks.stl.done")
    reply_at(p,'stool','.stlVisit')
    stamp=p.evaluate("Q.echoReceived('stool')")
    for dest in ['stlLost','hutfang']:
        open_page(p,dest)
        assert p.locator('.stlVisit[data-echo-target] time').get_attribute('datetime')==stamp.replace(' ','T')
    p.evaluate("S.guest=true;refresh()")
    assert not p.locator('.stlVisit').count()


def stamp_index(p):
    crowd(p)
    open_page(p,'mailbox')
    for dest in ('schedule','plumask','ponyRoom-1','kpsSill-1','raceScraps-5','choPaper-1'):
        open_page(p,dest)
        assert p.evaluate('id=>Q.hasEcho(id)',dest),dest
        mark=p.locator(f'[data-echo-for="{dest}"]')
        assert mark.count()==1, (dest,mark.count())
        assert '本次来信' in mark.inner_text() and mark.get_attribute('data-echo-target') is not None
        assert not p.locator('.quote-text [data-echo-target]').count()
        p.evaluate("refresh()")
        assert mark.count()==1
        if mark.evaluate("el=>el.matches('.post-received')"):
            colors=mark.evaluate("el=>[el,el.closest('article')].map(e=>getComputedStyle(e).color)")
            assert colors[0]==colors[1],(dest,colors)
    p.set_viewport_size(dict(width=320,height=675))
    p.evaluate("S.size=2;refresh()")
    check_width(p,'[data-echo-target],.post-received')


def mail_landing(p):
    crowd(p)
    t=Player(p)
    p.set_viewport_size(dict(width=320,height=675))
    p.evaluate("S.size=2;go('mailbox',{postView:2})")
    p.fill('#post-term','向晚 空信封')
    t.click('.postRow[data-go=ponyRoom-1]')
    assert p.evaluate("here().anchor==='ponyRoom-1'&&here().toReply")
    on_paper(p,'#r-ponyRoom-1 .nws-letter')
    assert p.evaluate("document.activeElement===paper||paper.contains(document.activeElement)")
    saved=p.evaluate("paper.scrollTop=120;paper.scrollTop")
    open_page(p,'atlas')
    t.cmd('back')
    assert abs(saved-p.evaluate("paper.scrollTop"))<2
    t.url(p.evaluate("address('ponyRoom-1')"))
    assert not p.evaluate("!!here().toReply")
    assert p.locator('#r-ponyRoom-1').evaluate("""el=>Math.abs(
       el.getBoundingClientRect().top-paper.getBoundingClientRect().top-12)<2""")


def first_moves(p):
    """逐个试进门和第一步。正关完整解法仍由 walk 和 town 覆盖。"""
    t=Player(p)
    rows=p.evaluate("S.quiet=true;Q.atlasEntries().map(r=>[r.key,r.play])")
    assert len(rows)==111
    for key,dest in rows:
        if p.is_visible('#popup'):
            p.keyboard.press('Escape')
        open_page(p,dest)
        assert not on_list(p,key), ('只打开玩法',key)
        if key=='sew':
            t.link('sewnews')
        prefix='kps' if key.startswith('kps') else key
        choices=p.locator(f'#paper button[data-act^="{prefix}"]:visible:enabled:not([aria-disabled=true])')
        actions=choices.evaluate_all('els=>els.map(e=>e.dataset.act)')
        skip=('Hint','Help','Rules','Restart','Reset','Cancel','Close','Clear','Undo')
        index=next((i for i,a in enumerate(actions) if not a.endswith(skip)),None)
        assert index is not None,(key,actions)
        choices.nth(index).click()
        assert on_list(p,key), ('第一步',key,actions[index])
    assert set(p.evaluate("S.story.following")) == {key for key,_ in rows}


def combined(path):
    """python -B tests/refit_city.py --combined work/checks/longQA_combined.json"""
    import json
    from pathlib import Path
    from desk import put
    blob=Path(path).read_bytes()
    source=json.loads(blob)['desk']['tasks']
    def verify(p,kind,at=None):
        ids=p.evaluate("S.size=2;S.quiet=true;Q.atlasEntries().flatMap(r=>r.replies)")
        assert len(ids)==len(set(ids))==266
        dates={k:at or source.get('echoStamp',{}).get(k,'') for k in ids}
        for k in ('ponyRoom-1','kpsSill-1'):
            dates[k]=source['nws'].get('hungAt','')
        assert p.evaluate("ids=>ids.map(Q.echoReceived)",ids)==[dates[k] for k in ids]
        errors=[]
        for i in range(0,len(ids),20):
            errors.extend(p.evaluate("""ids=>{
              const errors=[];
              for(const id of ids){
                go(id,{toReply:true,all:id!==R[id].page});
                const stamp=Q.echoReceived(id),cards=paper.querySelectorAll('[data-echo-for="'+id+'"]');
                const card=cards[0],dates=card?.querySelectorAll('time')||[];
                if(!Q.hasEcho(id)||cards.length!==1||!card.hasAttribute('data-echo-target')||
                   !card.innerText.includes('本次来信')||!card.getClientRects().length||
                   card.closest('.quote-text,.by'))errors.push([id,'落点']);
                if(stamp?(dates.length!==1||dates[0].dateTime!==stamp.replace(' ','T')):
                  (dates.length||!card?.textContent.includes('未留存')))errors.push([id,'收件时间']);
                if(card){
                  const line=(card.querySelector('.post-received,.nws-letter')||card).getBoundingClientRect();
                  const box=paper.getBoundingClientRect();
                  if(line.top<box.top-1||line.bottom>box.bottom+1)errors.push([id,'落在首屏外'])
                }
                if(card&&card.clientWidth&&card.scrollWidth>card.clientWidth+2)errors.push([id,'横向溢出'])
              }
              return errors
            }""",ids[i:i+20]))
        assert not errors,errors
        print(kind,len(ids),'封回信落点与邮戳 OK',flush=True)
    with game(390,844,pure=True) as p:
        t=Player(p)
        put(p,blob)
        t.cmd('loadOK')
        t.url('nav.qc/mailbox')
        t.cmd('postBox',2)
        verify(p,'原档')
    # 第二个窗口只取已经实玩过的成品，模拟它们此刻第一次被收件员看见。
    # 这份实验不回填原档缺失的时间，报花保留玩家最后亲手贴上去的时刻。
    with game(320,675,pure=True) as p:
        results={k:v for k,v in source.items() if k not in ('echo','echoStamp','atlas')}
        at=p.evaluate("""results=>{
          go('mailbox');Q.latestEcho();
          const at=Q.replyNow();
          Object.assign(S.tasks,results);
          Q.latestEcho();persist(false);return at
        }""",results)
        assert p.evaluate("checkState(S)&&Object.keys(S.tasks.echoStamp).length===264")
        p.reload()
        verify(p,'新收件模拟',at)


def run():
    if len(sys.argv)==3 and sys.argv[1]=='--combined':
        return combined(sys.argv[2])
    failed = []
    for fn in (atlas,photos,tracking,resume,echoes,drawer,flowers,weave,loom_scene,relay,relay_scene,touch,
               browse_only,key_play,drag_play,mid_drag,visit_homes,pen_and_disk,letter_dates,
               stool_dates,stamp_index,mail_landing,first_moves):
        if len(sys.argv)>1 and fn.__name__ not in sys.argv[1:]:
            continue
        try:
            with game(pure=True,has_touch=fn is touch) as page:
                fn(page)
            print(fn.__name__, 'OK', flush=True)
        except Exception as exc:
            failed.append(fn.__name__)
            print(fn.__name__, type(exc).__name__, str(exc)[:600], flush=True)
    assert not failed, failed


if __name__ == '__main__':
    with browser_pool():
        run()
