"""双击入口的真实存档流程。走屏幕可见控件，避免依赖开发跳章。"""
from play import game, Player
import sys

def tap(p,action):
    scope='dialog[open] ' if p.locator('dialog[open]').count() else '#rvPanel ' if p.is_visible('#rvPanel') else ''
    p.locator(scope+'[data-w="'+action+'"]:visible').first.click(timeout=6500)

def spot(p,key):
    # 竖屏镜头外的物件通过现场下方同名站点进入。
    stop=p.locator('[data-stop="'+key+'"]:visible').first
    target=stop if stop.is_visible() else p.locator('[data-spot="'+key+'"]:visible').first
    target.click(timeout=6500)

def scene(p,key):
    p.locator('#river[data-scene="'+key+'"]:visible').wait_for(timeout=4000)

def fresh(p):
    scene(p,'opening')
    assert not p.locator('#main').is_visible()
    assert '2008' in p.locator('#river').inner_text()
    assert p.locator('#river button:visible').count()<=6
    assert p.evaluate('S.shot===false')
    tap(p,'skip')
    scene(p,'jetty')
    assert '2023' in p.inner_text('#river')
    before=p.evaluate('S.river.x')
    p.keyboard.down('ArrowLeft');p.wait_for_timeout(300);p.keyboard.up('ArrowLeft')
    assert p.evaluate('S.river.x')<before
    p.reload();scene(p,'jetty')
    assert p.evaluate('S.river.x')<before
    p.keyboard.press('Escape')
    assert p.is_visible('#river [data-w="resume"]')
    p.keyboard.press('Escape')
    scene(p,'jetty')

def photos(p,side='R'):
    scene(p,'jetty')
    spot(p,'bench')
    p.locator('[data-w="shutter"]:visible').wait_for(timeout=4000)
    tap(p,'side'+side)
    tap(p,'shutter')
    scene(p,'jetty')
    assert '18:52' in p.inner_text('#rvPanel') and p.evaluate('S.river.flags.receiptPending')
    tap(p,'nextDay')
    scene(p,'room')
    assert p.evaluate("S.side")==side and p.evaluate("S.shot")
    p.reload();scene(p,'room')
    spot(p,'pc')
    p.locator('[data-w="link"]:visible').wait_for(timeout=4000)
    assert '向晚' in p.inner_text('#river')
    tap(p,'link')
    Player(p).route('photo')
    assert not p.is_visible('#river')
    assert p.evaluate("S.shot&&S.side")==side
    assert not p.is_visible('#memo')
    assert p.is_visible('[data-go="quote"]')
    assert not p.is_visible('#query')

def investigate(p):
    t=Player(p);a=t.cmd
    t.link('quote')
    a('compare')
    a('close')
    assert not t.active('compared')
    a('compare')
    p.locator('#wipe').press('End')
    p.locator('#wipe').press('Home')
    assert t.active('compared')
    a('pair');t.link('ledger')
    tap(p,'replacement')
    a('path',2)
    assert not t.active('path')
    a('path',0)
    assert t.active('path') and not p.evaluate("received('image')")
    tap(p,'returnPhoto')
    assert p.evaluate("received('image') && S.river.flags.returnedPhoto")
    assert p.is_visible('#memo')
    assert p.is_visible('#query')
    t.link('topic');tap(p,'torn');a('close')
    a('back'); t.route('ledger')
    tap(p,'openGate')
    scene(p,'past')
    assert p.evaluate('QCWorld.level()')>=1
    p.reload();scene(p,'past')
    tap(p,'web')
    t.route('ledger')
    assert not p.is_visible('#river')

def full_web(p):
    scene(p,'opening')
    p.keyboard.press('Escape')
    tap(p,'openSettings')
    for key,val in [('pixelMode','classic'),('webFormat','full'),('toolMode','all')]:
        p.locator(f'[name={key}][value={val}]').check()
    Player(p).cmd('savePreferences')
    tap(p,'skip')
    assert p.evaluate('QCWorld.classic() && !Q.compactReading()')

def legacy(p):
    full_web(p)
    t=Player(p);t.route('camera')
    assert p.is_visible('#query') and p.is_visible('#memo')
    t.cmd('moveTicket','R');t.submit_photo()
    p.evaluate("""()=>{const s=JSON.parse(localStorage.getItem(SLOT)); delete s.river; localStorage.setItem(SLOT,JSON.stringify(s))}""")
    p.reload();t.route('photo')
    assert p.evaluate('S.side==="R"&&S.shot')
    assert not p.is_visible('#river')
    assert '接着上次的进度' in p.inner_text('#popup')
    p.locator('[name=pixelMode][value=story]').check()
    t.cmd('savePreferences')
    assert p.evaluate("!QCWorld.classic() && S.shot && S.side==='R'")
    t.cmd('start')
    assert p.is_visible('#drawer [data-w="room"]')

def case(name):
    if name=='legacy':
        with game(story=True) as p:legacy(p)
        return
    w,h=(390,844) if name=='phone' else (1366,768)
    with game(w,h,story=True) as p:
        fresh(p);photos(p)
        if name=='line':investigate(p)

if __name__=='__main__':
    for n in sys.argv[1:] or ['line','phone','legacy']:
        case(n)
        print('river',n,'PASS',flush=True)
