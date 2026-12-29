"""第四轮现场适配、菱形命中与到达回归。python -B tests/round4_scene.py [--browser chrome]"""
import argparse
from collections import Counter
from contextlib import contextmanager

from playwright.sync_api import sync_playwright

from play import FILE, browser_slot
from refit_scene import enter, point, pos, size
from river import scene, tap


@contextmanager
def jetty(browser, width=1280, height=720, **options):
    """独立离线上下文，避免串用玩家存档或浏览器配置。"""
    errors = []
    with browser.new_context(viewport=dict(width=width, height=height), offline=True, **options) as ctx:
        p = ctx.new_page()
        p.set_default_timeout(5000)
        p.on('pageerror', lambda err: errors.append(str(err)))
        p.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
        p.on('requestfailed', lambda req: errors.append(req.url))
        p.goto(FILE.as_uri(), timeout=18000)
        tap(p, 'skip')
        scene(p, 'jetty')
        yield p
        assert not errors, errors


def settle(p):
    # CSS 断点切换后，须等镜头的 ResizeObserver 也完成重算。
    p.evaluate('()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))')


def measure(p):
    return p.evaluate("""()=>{
      const box=el=>el.getBoundingClientRect(), plane=box(rvPlane), field=box(rvField);
      const keys=[...rvStops.children].filter(el=>el.offsetWidth);
      const tools=box(document.querySelector('#rvHeader .rvTools'));
      const gap=keys.length?tools.top-Math.max(...keys.map(el=>box(el).bottom)):0;
      const bad=[];
      for(const el of [...keys,...document.querySelectorAll('#rvHeader .rvTools button')]){
        if(!el.offsetWidth)continue;
        const r=box(el);
        if(r.left < -1 || r.right>innerWidth+1 || el.scrollWidth>el.clientWidth+2)
          bad.push([el.innerText,'横向截断']);
      }
      for(const el of rvSites.children){
        const rect=box(el),x=rect.x+rect.width/2,y=rect.y+rect.height/2;
        if((x<1||x>innerWidth-1)&&plane.width>field.width+1)continue;
        if(!el.contains(document.elementFromPoint(x,y)))bad.push([el.dataset.spot,'菱形被遮挡']);
      }
      return {width:plane.width,height:plane.height,gap:Math.round(gap),
        rowHeight:keys.length?box(keys.at(-1)).height:0,rows:keys.map(el=>Math.round(box(el).top)),
        pan:!!document.querySelector('#rvField [data-pan]:not([hidden])'),
        bottom:tools.bottom,overflow:river.scrollWidth-innerWidth,bad}
    }""")


def layout(browser):
    sizes = [(1280,720),(1024,768),(1200,1000),(1201,1000),(1210,1010),
             (900,810),(901,810),(1024,1366),(390,844)]
    issues = []
    with jetty(browser) as p:
        # 冰室明信片归位后多出「冰碗底下」。完整拼桌过程由 dawn_smm.py 覆盖。
        p.evaluate("""()=>{S.tasks.smm={...Q.smm.blank(),sheet:4,rub:7,mirror:7,hat:1,
            bean:0,ice:0,stamp:0,kept:0,done:true}}""")
        assert p.evaluate('Q.goodSmm(S.tasks.smm)')
        for place in ('jetty', 'market'):
            enter(p, place)
            if place == 'market':
                assert p.locator('#rvSites [data-spot]').count() == 9
            for zoom in (1, 1.5, 2):
                size(p, zoom)
                for w,h in sizes:
                    p.set_viewport_size(dict(width=w, height=h))
                    settle(p)
                    m = measure(p)
                    rows = list(Counter(m['rows']).values())
                    label = (place,w,h,zoom)
                    if zoom == 1:
                        print(label, m['width'], m['height'], '空带', m['gap'], '行', rows, flush=True)
                    if m['gap']>m['rowHeight']+1 or m['bottom']>h+1 or m['overflow']>1 or m['bad']:
                        issues.append((label, m))
                    if abs(m['width']*9/16-m['height'])>1:
                        issues.append((label, '场景变形'))
                    if h>w and len(m['rows'])!=(4 if place=='jetty' else 9):
                        issues.append((label, '缺少快捷调查'))
                    if w==390 and zoom==1 and m['gap']<4:
                        issues.append((label, '末行快捷键不应被底栏截断',m['gap']))
                    if w==390 and place=='market':
                        last=p.locator('#rvStops button').last
                        last.focus()
                        settle(p)
                        if not last.evaluate("""el=>{
                            const r=el.getBoundingClientRect(),t=document.querySelector('#rvHeader .rvTools')
                            return r.top>=rvGuide.getBoundingClientRect().top-1&&
                              r.bottom<=t.getBoundingClientRect().top+1&&
                              el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
                        }"""):
                            issues.append((label, '最后一个摊位无法完整聚焦'))
                        p.evaluate('rvGuide.scrollTop=0')
                    if w==390 and not m['pan']:
                        issues.append((label, '窄屏无镜头平移'))
                    if zoom==1 and w>=900 and not .96*w<=m['width']<=w+1:
                        issues.append((label, '画面宽度', m['width']))
                    if place=='market' and w>=900 and rows and zoom==1 and rows not in ([5,4],[3,3,3]):
                        issues.append((label, '九个热点排布',rows))
                    if (w,h) in ((1201,1000),(901,810)) and abs(m['width']-previous)>3:
                        issues.append((label, '1px 窗宽变化，画面宽度跳变',previous,m['width']))
                    previous = m['width']
    assert not issues, (len(issues),issues[:6])


def midpoint(marker):
    r = marker.bounding_box()
    return r['x']+r['width']/2, r['y']+r['height']/2


def count_titles(p):
    # 观察实际显示的标题变化，双击不得重复打开同一张纸或点穿到下一个动作。
    p.evaluate("""()=>{
      window.openedTitles=[];
      new MutationObserver(changes=>{
        for(const c of changes)if(c.target.id==='rvTitle')openedTitles.push(c.target.textContent);
      }).observe(rvPanel,{childList:true,subtree:true});
    }""")


def opened(p, name='停售的红票'):
    p.wait_for_selector('#rvTitle')
    settle(p)
    titles = p.evaluate('openedTitles.splice(0)')
    assert titles == [name] and p.inner_text('#rvTitle')==name, titles
    p.keyboard.press('Escape')
    assert not p.is_visible('#rvPanel')


def click(browser):
    with jetty(browser) as p:
        count_titles(p)
        marker = p.locator('#rvSites [data-spot=window]')
        for w,h in [(1280,720),(1210,1010),(1024,768)]:
            p.set_viewport_size(dict(width=w,height=h))
            for part in ('菱形中心','菱形边缘','标签'):
                enter(p,'jetty')
                settle(p)
                marker.hover()
                target = marker.locator('span' if part=='标签' else 'i')
                x,y = midpoint(target)
                if part=='菱形边缘':
                    x += target.bounding_box()['width']/2-1
                p.mouse.move(x,y,steps=6)
                assert target.is_visible(), (w,h,part)
                p.mouse.click(x,y)
                opened(p)
                assert pos(p)==[75,200]
                p.keyboard.press('e')
                opened(p)

        enter(p,'jetty')
        p.mouse.dblclick(*midpoint(marker))
        assert p.is_visible('#rvPanel'), '双击未直达'
        opened(p)
        enter(p,'jetty')
        marker.click()
        p.locator('[data-spot=rail]').click()
        opened(p,'江边的救生圈')
        enter(p,'jetty')
        marker.click()
        x,y = point(p,330,221)
        p.mouse.click(x,y)
        p.wait_for_function('()=>S.river.x>327 && !QCWorld.env().walking')
        assert p.evaluate('rvPanel.hidden && !openedTitles.length'), '改点空地应取消旧调查'
        enter(p,'jetty')
        marker.press('Enter')
        p.set_viewport_size(dict(width=1200,height=1000))
        settle(p)
        p.set_viewport_size(dict(width=1201,height=1000))
        opened(p)
        assert p.evaluate("document.activeElement.dataset.spot==='window'")


def feedback(browser):
    with jetty(browser) as p:
        count_titles(p)
        marker = p.locator('#rvSites [data-spot=window]')
        # 鼠标移开之后、角色尚未抵达时，玩家仍能认出刚选中的物件。
        paint = """el=>[el,...el.children].flatMap(node=>{
          const s=getComputedStyle(node);
          return [s.backgroundColor,s.color,s.border,s.outline,s.boxShadow,s.width,s.display,s.opacity]
        })"""
        p.mouse.move(2,2)
        idle = marker.evaluate(paint)
        marker.click()
        p.mouse.move(2,2)
        p.wait_for_function('()=>S.river.x<264')
        assert not p.is_visible('#rvPanel') and marker.evaluate(paint)!=idle, '离开鼠标后未显示选中目标'
        opened(p)
        p.mouse.move(2,2)
        p.locator('[data-spot=rail]').click()
        p.mouse.move(2,2)
        p.wait_for_function('()=>S.river.x>124')
        assert marker.evaluate(paint)==idle, '旧目标仍亮着'
        opened(p,'江边的救生圈')


def touch(browser):
    with jetty(browser,390,844,is_mobile=True,has_touch=True) as p:
        count_titles(p)
        p.locator('[data-pan="-1"]').tap()
        marker = p.locator('#rvSites [data-spot=window]')
        x,y = midpoint(marker)
        assert 15<x<375
        client = p.context.new_cdp_session(p)
        for name, touches in [('touchStart',[dict(x=x,y=y)]),
                              ('touchMove',[dict(x=x+3,y=y+2)]),('touchEnd',[])]:
            client.send('Input.dispatchTouchEvent', dict(type=name,touchPoints=touches))
        client.detach()
        opened(p)
        p.locator('[data-stop=rail]').tap()
        assert p.is_visible('#rvPanel'), '快捷按钮未直达'
        opened(p,'江边的救生圈')
    with jetty(browser,1024,1366,has_touch=True,reduced_motion='reduce') as p:
        count_titles(p)
        p.locator('#rvSites [data-spot=window]').tap()
        assert p.is_visible('#rvPanel') and pos(p)==[75,200], '减少动态时仍需等待'
        opened(p)


if __name__=='__main__':
    cases = {f.__name__:f for f in (layout,click,feedback,touch)}
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--browser',choices=['msedge','chrome','both'],default='both')
    args.add_argument('cases',nargs='*',help=' '.join(cases))
    opts = args.parse_args()
    failures = []
    with browser_slot(), sync_playwright() as pw:
        for channel in (['msedge','chrome'] if opts.browser=='both' else [opts.browser]):
            with pw.chromium.launch(channel=channel,headless=True) as browser:
                for name in opts.cases or cases:
                    try:
                        cases[name](browser)
                    except AssertionError as err:
                        failures.append((channel, name, str(err)))
                        print(channel, name, 'FAIL', err, flush=True)
                    else:
                        print(channel, name, 'OK', flush=True)
    assert not failures, failures
