"""现场的可达性、焦点、入场年代和跨年回程。只使用 play.game 的独立离线上下文。"""
import sys
from play import game, browser_pool
from river import scene, spot, tap


def enter(p, name):
    p.evaluate("id=>QCWorld.enter(id)", name)
    scene(p, name)


def size(p, n):
    p.evaluate("n=>{S.size=n;document.documentElement.style.setProperty('--sz',n)}", n)


def point(p, x, y):
    # 同一件物体在两种缩放和手动移动镜头后仍然是同一块画布坐标。
    rect = p.locator('#rvPlane').bounding_box()
    return rect['x'] + x*rect['width']/480, rect['y'] + y*rect['height']/270


def pos(p):
    return p.evaluate('[S.river.x,S.river.y]')


def header(p):
    return p.inner_text('#rvHeader .rvPlace')


def panels():
    with game(1280, 720, story=True) as p:
        scene(p, 'opening')
        assert p.locator('#rvField').evaluate("b=>getComputedStyle(b).cursor!=='crosshair'")
        tap(p, 'skip')
        scene(p, 'jetty')
        p.keyboard.press('Tab')
        assert p.evaluate("document.activeElement.dataset.spot==='bench'")
        p.keyboard.press('Enter')
        p.wait_for_selector('#rvPanel [data-w=shutter]', timeout=5000)
        p.evaluate("""()=>{
          window.outerBox=rvPanel.firstElementChild;
          window.innerSheet=outerBox.querySelector('.rvBody');
          window.begins=0;
          rvPanel.addEventListener('animationstart',e=>{if(e.target===outerBox)begins++})
        }""")
        for key in ['sideR', 'sideL']*5:
            p.locator('#rvPanel [data-w='+key+']').press('Enter')
            assert p.evaluate("""key=>rvPanel.firstElementChild===outerBox&&
              innerSheet===outerBox.querySelector('.rvBody')&&getComputedStyle(outerBox).opacity==='1'&&
              document.activeElement.dataset.w===key&&document.activeElement.getAttribute('aria-pressed')==='true'
            """, key)
        assert p.evaluate("begins<=1&&getComputedStyle(outerBox).backgroundColor==='rgb(255, 249, 233)'")
        p.keyboard.press('Escape')
        assert p.evaluate("document.activeElement.dataset.spot==='bench'&&!rvField.inert")
        # 一次真实翻页后保留外框。此时原来聚焦的“翻到背面”已经不在纸上。
        # 这里只测翻散场单时的焦点。进北栈的图址前置另由 places.start 实走。
        p.evaluate("S.clues.path=true")
        enter(p, 'past')
        spot(p, 'gate')
        p.wait_for_selector('#rvPanel [data-w=bill]', timeout=5000)
        p.wait_for_function("()=>!rvPanel.firstElementChild.getAnimations().length")
        front = p.locator('.rvBox').bounding_box()
        p.evaluate('window.outerBox=rvPanel.firstElementChild')
        tap(p, 'bill')
        assert p.evaluate("outerBox===rvPanel.firstElementChild&&outerBox.contains(document.activeElement)")
        back = p.locator('.rvBox').bounding_box()
        assert all(abs(front[k]-back[k])<1 for k in front), (front, back)
        p.keyboard.press('Escape')
        assert p.evaluate("document.activeElement.dataset.spot==='gate'")
        enter(p,'archive')
        # 点三号柜左下抽屉，离标记超过 45 个画布像素。
        drawer=point(p,29,122)
        assert p.evaluate("([x,y])=>document.elementFromPoint(x,y)===rvScene",drawer)
        p.mouse.click(*drawer)
        p.wait_for_selector('#rvPanel .rvCabinet',timeout=5000)
        p.wait_for_function("()=>!rvPanel.firstElementChild.getAnimations().length")
        p.evaluate("window.outerBox=rvPanel.firstElementChild")
        drawer=p.locator('.rvCabinet').bounding_box()
        for key in ['paper','noise','docks','paper','noise']*2:
            tap(p,'bin:'+key)
            assert p.evaluate("""k=>rvPanel.firstElementChild===outerBox&&
              document.activeElement.dataset.w==='bin:'+k&&document.activeElement.getAttribute('aria-pressed')==='true'&&
              !outerBox.getAnimations().length&&getComputedStyle(outerBox).opacity==='1'
            """,key)
            assert abs(p.locator('.rvCabinet').bounding_box()['y']-drawer['y'])<1
        p.keyboard.press('Escape')
        assert p.evaluate("document.activeElement.dataset.spot==='case'")
        # 比例固定的长纸面用来单独核对滚动、刷新和 Tab 循环，不依赖任一故事有多少件藏品。
        p.evaluate("""()=>{
          const W=QCWorld;
          window.pageAt=i=>W.pop('纸页', '<p>'+i+'</p>'+
           '<p>正文</p>'.repeat(32)+W.main('resume','收起')+W.button('bag','挎包'),'rvPages');
          pageAt(1);
          const field=rvPanel.querySelector('.rvBody');
          field.lastElementChild.focus();field.scrollTop=field.scrollHeight;
          window.sheetTop=field.scrollTop;
          for(let i=2;i<=11;i++)pageAt(i)
        }""")
        assert p.evaluate("""sheetTop>0&&rvPanel.querySelector('.rvBody').scrollTop===sheetTop&&
            document.activeElement.dataset.w==='bag'&&rvGuide.inert&&rvField.inert""")
        p.keyboard.press('Tab')
        assert p.evaluate("document.activeElement.matches('.rvClose')")
        p.keyboard.press('Shift+Tab')
        assert p.evaluate("document.activeElement.dataset.w==='bag'")
        p.keyboard.press('Escape')
        print('相机换边、节目单翻面、三号柜换屉、滚动、焦点与键盘循环通过', flush=True)


def motion():
    with game(1366, 768, story=True, has_touch=True) as p:
        enter(p, 'tailor')
        start = pos(p)
        p.keyboard.down('ArrowRight')
        p.wait_for_function("x=>S.river.x>x+20", arg=start[0])
        p.keyboard.up('ArrowRight')
        assert pos(p)[0] > start[0]+19
        p.evaluate("QCWorld.enter('tailor',{at:[442,229]})")
        x, y = point(p, 104, 97)
        assert p.evaluate("([x,y])=>document.elementFromPoint(x,y)===rvScene", [x, y])
        p.mouse.click(x, y)
        p.wait_for_function("()=>S.river.x<441")
        assert not p.is_visible('#rvPanel')
        p.mouse.click(x, y)
        p.wait_for_selector('#rvPanel [data-w=wveGo]', timeout=850)
        assert pos(p) == [140, 222]
        p.keyboard.press('Escape')
        assert p.evaluate("document.activeElement.dataset.spot==='wve'")
        p.set_viewport_size(dict(width=390,height=844))
        p.evaluate("QCWorld.enter('tailor',{at:[442,229]})")
        p.locator('[data-pan="-1"]').tap()
        x,y=point(p,104,97)
        p.touchscreen.tap(x,y)
        p.wait_for_function("()=>S.river.x<432")
        assert abs(point(p,104,97)[0]-x)<1
        p.touchscreen.tap(x,y)
        p.wait_for_selector('#rvPanel [data-w=wveGo]',timeout=850)
        assert pos(p)==[140,222]
        print('键盘移动、点击物件本体、鼠标和触摸双击直达及焦点通过', flush=True)


def phone():
    with game(390, 844, story=True, is_mobile=True, has_touch=True, reduced_motion='reduce') as p:
        p.evaluate("Object.assign(S.river.flags,{pc:true,met:'wve'})")
        enter(p, 'city')
        assert p.evaluate("document.activeElement.matches('.rvPlace strong')&&document.activeElement.innerText==='街坊图'")
        p.locator('[data-spot=d6]').tap()
        p.locator('#rvPanel [data-w="walk:tailor"]').tap()
        scene(p, 'tailor')
        assert '合刊装订' in header(p)
        assert p.is_visible('[data-pan="1"]') and p.is_visible('[data-stop=book]')
        initial = pos(p)
        left = p.locator('#rvPlane').bounding_box()['x']
        client = p.context.new_cdp_session(p)
        x, y = point(p, 248, 107)
        for kind, delta in [('touchStart', 0), ('touchMove', 22), ('touchMove', 115),
                            ('touchMove', 210), ('touchMove', 256), ('touchEnd', None)]:
            touches = [] if delta is None else [dict(x=x-delta, y=y)]
            client.send('Input.dispatchTouchEvent', dict(type=kind, touchPoints=touches))
        p.wait_for_timeout(220)
        assert pos(p) == initial and not p.is_visible('#rvPanel')
        assert p.locator('#rvPlane').bounding_box()['x'] < left-130
        p.locator('[data-pan="-1"]').tap()
        p.wait_for_function("x=>rvPlane.getBoundingClientRect().x>=x-5", arg=left)
        assert pos(p) == initial
        p.locator('[data-pan="1"]').tap()
        p.wait_for_function("()=>rvPlane.getBoundingClientRect().x < -145")
        p.touchscreen.tap(*point(p, 355, 31))
        p.wait_for_selector('#rvPanel [data-w="seek:wve"]')
        tap(p, 'seek:wve')
        p.wait_for_selector('#rvPanel [data-w=wveGo]')
        assert pos(p) == [140, 222]
        assert p.evaluate("!rvPanel.firstElementChild.getAnimations().length")
        tap(p, 'wveGo')
        board = p.locator('#rvPanel .wve canvas')
        board.press('1')
        board.press('Space')
        assert p.evaluate('S.tasks.wve.n===1')
        p.keyboard.press('Escape')
        size(p, 2)
        p.locator('[data-stop=book]').tap()
        p.wait_for_selector('#rvTitle')
        assert '合刊' in p.inner_text('#rvTitle')
        p.keyboard.press('Escape')
        assert p.evaluate("document.activeElement.dataset.stop==='book'")
        p.locator('[data-stop=book]').tap()
        p.wait_for_selector('#rvTitle')
        p.set_viewport_size(dict(width=1280,height=720))
        p.keyboard.press('Escape')
        assert p.evaluate("document.activeElement.dataset.spot==='book'")
        p.set_viewport_size(dict(width=390,height=844))
        p.locator('[data-stop=exit]').tap()
        scene(p, 'mill')
        assert '厂庆前夜试演' in header(p) and '明晚才正式唱呢' in p.inner_text('#rvStory')
        p.locator('[data-stop=pul]').tap()
        p.wait_for_selector('#rvPanel [data-w=pulGo]')
        tap(p, 'pulGo')
        p.wait_for_selector('#rvPanel .pul')
        p.keyboard.press('Escape')
        p.locator('[data-stop=exit]').tap()
        scene(p, 'roof')
        assert p.evaluate('S.tasks.wve.n===1')
        print('390×844 真实触摸事件、横拖、方向键、招牌、实际织一梭、200% 合刊与试演回程通过', flush=True)


def timeline():
    def label(key):
        return p.locator(f'[data-spot="{key}"]').get_attribute('aria-label')

    def ledger():
        return p.evaluate('[S.tasks,S.mail,S.read,S.clues,Q.playerDay()]')

    def year(n):
        assert str(n) in header(p) and p.evaluate('QCWorld.env().year')==n, header(p)

    with game(1280,720,story=True,reduced_motion='reduce') as p:
        enter(p,'street')
        # 候船室会读取借物簿的初始对象，先记下整份空簿；回看并不自动核过底片。
        assert p.evaluate("Q.stools.state().seen===0")
        today=ledger()
        assert '值班日' in header(p) and '2022' in label('exit')
        door=p.evaluate('QCWorld.scenery.street.layout.approach.exit')
        spot(p,'exit')
        scene(p,'bus')
        year(2022)
        assert '旧景' in header(p)
        spot(p,'rider')
        seat=pos(p)
        assert '2009' in p.inner_text('[data-w="walk:classroom"]')
        tap(p,'walk:classroom')
        scene(p,'classroom')
        year(2009)
        assert '2022' in p.inner_text('[data-w=returnPlace]')
        p.keyboard.press('Escape')
        scene(p,'bus')
        assert pos(p)==seat
        tap(p,'returnPlace')
        scene(p,'street')
        assert pos(p)==door and ledger()==today
        assert not p.is_visible('[data-w=returnPlace]')

        spot(p,'photo')
        tap(p,'walk:darkroom')
        scene(p,'darkroom')
        spot(p,'exit')
        darkroom=pos(p)
        assert '2008' in p.inner_text('[data-w="walk:hall"]')
        tap(p,'walk:hall')
        year(2008)
        assert '复原' in header(p)
        tap(p,'returnPlace')
        scene(p,'darkroom')
        assert pos(p)==darkroom and ledger()==today
        enter(p,'street')
        spot(p,'child')
        umbrella=pos(p)
        tap(p,'walk:court')
        scene(p,'court')
        assert not p.is_visible('[data-w=returnPlace]')
        for n in [2010,2014,2023]:
            assert str(n) in label('power')
            spot(p,'power')
            year(n)
            if n<2023:
                assert '旧景' in header(p)
                assert '2023' in p.inner_text('[data-w=returnPlace]')
        assert not p.is_visible('[data-w=returnPlace]')
        spot(p,'power')
        year(2010)
        spot(p,'exit')
        scene(p,'street')
        assert pos(p)==umbrella and not p.is_visible('[data-w=returnPlace]')
        assert ledger()==today
        # 不同日期用同一个临时档的交班状态模拟。进厂和回程都点可见控件。
        enter(p,'tailor')
        spot(p,'exit')
        scene(p,'mill')
        assert '试演' in header(p) and '17' in header(p)
        spot(p,'banner')
        assert '横幅' in p.inner_text('#rvPanel')
        p.keyboard.press('Escape')
        spot(p,'exit')
        scene(p,'roof')
        p.evaluate("S.ending='cs';S.tasks.dawn='cs'")
        enter(p,'mill')
        assert '纳凉夜' in header(p) and '18' in header(p) and '试演' not in header(p)
        spot(p,'pul')
        assert '正式开唱' in p.inner_text('#rvPanel') and '明晚' not in p.inner_text('#rvPanel')
        p.keyboard.press('Escape')
        p.evaluate("S.ending='ch';S.tasks.dawn='ch'")
        enter(p,'kiosk')
        year(2024)
        today=ledger()
        spot(p,'typo')
        rack=pos(p)
        assert '2023' in p.inner_text('[data-w="walk:stadium"]')
        tap(p,'walk:stadium')
        year(2023)
        assert '旧景' in header(p) and '2024' in label('exit')
        spot(p,'exit')
        scene(p,'kiosk')
        year(2024)
        assert pos(p)==rack and ledger()==today
        enter(p,'mill')
        assert '旧景' in header(p) and '纳凉夜' in header(p) and '2023' in header(p)
        p.set_viewport_size(dict(width=320,height=675))
        size(p,2)
        p.evaluate("S.river.flags.pc=true")
        enter(p,'room')
        year(2024)
        assert p.locator('#rvHeader time span').all_inner_texts()[:2]==['2024 / 08 / 16','20:41']
        assert p.evaluate("rvHeader.querySelector('time').scrollWidth<=innerWidth")
        print('夜校、雨夜、暗房、报亭跨年往返、球场和厂庆三次日期核对通过',flush=True)


def detour():
    with game(390,844,story=True,is_mobile=True,has_touch=True,reduced_motion='reduce') as p:
        p.evaluate("Object.assign(S.river.flags,{pc:true,free:true})")
        enter(p,'street')
        door=p.evaluate('QCWorld.scenery.street.layout.approach.exit')
        p.locator('[data-stop=exit]').tap()
        scene(p,'bus')
        station=pos(p)
        assert '2023' in p.inner_text('[data-w=returnPlace]')
        tap(p,'pause')
        tap(p,'replay')
        scene(p,'opening')
        for key in ['b','n','m']:
            p.keyboard.press(key)
            assert not p.is_visible('#rvPanel')
        tap(p,'skip')
        scene(p,'bus')
        assert pos(p)==station and '2023' in p.inner_text('[data-w=returnPlace]')
        p.locator('[data-stop=rider]').tap()
        p.wait_for_selector('[data-w="look:bus"]')
        rider=pos(p)
        tap(p,'look:bus')
        assert p.evaluate("here().id==='busNight'&&here().fromScene==='bus'")
        tap(p,'visit:bus')
        scene(p,'bus')
        assert pos(p)==rider and '2023' in p.inner_text('[data-w=returnPlace]')
        p.keyboard.press('Escape')
        scene(p,'street')
        assert pos(p)==door
        print('回看雨夜中途重播片头、去网页看原帖，回到交谈位置再回街口通过',flush=True)


def matrix():
    with game(390,844,story=True,has_touch=True,is_mobile=True,reduced_motion='reduce') as p:
        # 全场景布局检查包含需先核图址的北栈及渡轮。
        p.evaluate("S.clues.path=true;Object.assign(S.river.flags,{pc:true,met:'stl',seatMode:true})")
        for w,h in [(390,844),(320,675),(1280,720),(1366,768),(844,390)]:
            p.set_viewport_size({'width':w,'height':h})
            for zoom in (1,2):
                size(p,zoom)
                count,failures=p.evaluate("""()=>{
                  const W=QCWorld,errors=[],ids=['jetty','room','past','city',...Object.keys(W.streets)];
                  for(const id of ids){
                    W.enter(id);
                    if(S.river.scene!==id)errors.push([id,'未进入指定现场']);
                    const field=rvField.getBoundingClientRect(),portrait=rvStops.offsetWidth>0;
                    if(portrait&&(rvGuide.clientHeight<92||rvStops.childElementCount!==rvSites.childElementCount))
                      errors.push([id,'可达列表']);
                    if(rvGuide.scrollWidth>rvGuide.clientWidth+2||river.scrollWidth>innerWidth+1)
                      errors.push([id,'横向溢出']);
                    for(const el of document.querySelectorAll('#rvSites button,#rvHeader button,#rvHeader time span,#rvStops button')){
                      if(!el.offsetWidth)continue;
                      const r=el.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
                      if(el.dataset.spot){
                        if(x<2||x>innerWidth-2||y<field.top||y>field.bottom){
                          if(!portrait)errors.push([id,el.dataset.spot,'画外']);
                          continue
                        }
                      }else if(r.left< -1||r.right>innerWidth+1||el.scrollWidth>el.clientWidth+2){
                        errors.push([id,el.textContent,'文字溢出'])
                      }
                      if(!el.dataset.stop&&el.tagName==='BUTTON'&&!el.contains(document.elementFromPoint(x,y)))
                        errors.push([id,el.dataset.spot||el.dataset.w,'遮挡'])
                    }
                  }
                  return [ids.length,errors]
                }""")
                assert count>=35 and not failures,(w,h,zoom,count,failures)
                print(f'{w}×{h} {zoom*100}% 各 {count} 处画面、路牌、可达物件和按键通过',flush=True)


if __name__=='__main__':
    with browser_pool():
        for name in sys.argv[1:] or ['panels','motion','phone','timeline','detour','matrix']:
            globals()[name]()
