"""江堤冰室。python -B tests/dawn_smm.py"""
import sys
from pathlib import Path
from play import browser_pool, game, Player

WORK = Path(__file__).resolve().parents[1]/'work/checks/dawn/smm6'


def shot(p, name, which='.smm'):
    bad = p.evaluate("""()=>[...document.querySelectorAll('.smm,.smm-side,.smm-row,.smm button,.smm-links,.smm-reply,.smm-archive,#rvPanel .rvBody')].
        filter(x=>x.clientWidth&&x.scrollWidth>x.clientWidth+2).map(x=>[x.className,x.scrollWidth,x.clientWidth])""")
    assert not bad, (name, bad)
    if '--shots' in sys.argv:
        WORK.mkdir(parents=True, exist_ok=True)
        p.locator(which).first.screenshot(path=WORK/f'{name}_{p.viewport_size["width"]}.png')


def desk(p, modern=False):
    p.evaluate("""([small,modern])=>{S.quiet=true;S.size=small?2:1;S.river.flags.pc=true;
        S.river.mode=modern?'story':'classic';
        QCWorld.web('smmDesk',modern?{bench:'smm',fromScene:'coolbox'}:{})}""", [p.viewport_size['width']<500,modern])
    return Player(p)


def swipe(p, start, end=None, cancel=False, which='.smm canvas'):
    c = p.locator(which).first
    c.evaluate("el=>el.scrollIntoView({block:'center'})")
    bounds = c.bounding_box()
    width,height=c.evaluate("el=>[el.width,el.height]")
    def xy(x, y):
        return [bounds['x']+bounds['width']*x/width, bounds['y']+bounds['height']*y/height]
    a, z = xy(*start), xy(*(end or start))
    if p.viewport_size['width']<500:
        connection = p.context.new_cdp_session(p)
        for step in range(9 if end else 1):
            pos = [s+(e-s)*step/8 for s,e in zip(a,z)]
            connection.send('Input.dispatchTouchEvent', dict(type='touchMove' if step else 'touchStart',
                touchPoints=[dict(x=pos[0],y=pos[1],id=0)]))
        connection.send('Input.dispatchTouchEvent', dict(type='touchCancel' if cancel else 'touchEnd',touchPoints=[]))
        connection.detach()
    else:
        p.mouse.move(*a)
        p.mouse.down()
        p.mouse.move(*z, steps=9)
        if cancel:
            c.evaluate("el=>el.dispatchEvent(new PointerEvent('pointercancel',{pointerId:1}))")
        p.mouse.up()
    assert not p.evaluate('getSelection().toString()')


def gesture(p):
    t = desk(p, True)
    assert p.is_visible('#web.qb-on .smm')
    shot(p,'front')
    swipe(p,(150,140))
    assert p.evaluate("S.tasks.smm?.back && !S.tasks.smm.rub")
    swipe(p,(76,119),(390,125),True)
    assert p.evaluate("!S.tasks.smm.rub && !Q.hasEcho('pcdGreen-7')")
    swipe(p,(76,119),(390,125))
    assert p.evaluate("Q.hasEcho('pcdGreen-7')")
    shot(p,'pencil')
    t.cmd('smmNext')
    visible_card(p)
    t.cmd('smmFlip')
    swipe(p,(408,132),(72,137))
    assert p.evaluate("Q.hasEcho('btlQuiet-6')")
    shot(p,'mirror')
    t.cmd('smmNext')
    swipe(p,(120,215),(359,97))
    swipe(p,(360,211),(121,95))
    assert p.evaluate("S.tasks.smm.hat===1 && S.tasks.smm.bean===0 && !Q.hasEcho('smmAsk-1')")
    shot(p,'match')
    t.cmd('smmMatch')
    visible_card(p)
    t.cmd('smmIce',0)
    t.cmd('smmStamp',2)
    assert not p.evaluate("Q.smmPrint()")
    before=p.evaluate("S.tasks.smm.bits")
    swipe(p,(90,128),(229,130))
    assert p.evaluate("S.tasks.smm.bits") != before
    t.cmd('smmKeep')
    visible_card(p)
    shot(p,'gift')
    saved=p.evaluate("Q.smmPrint().toDataURL()")
    t.cmd('smmAgain')
    swipe(p,(158,106))
    t.cmd('smmCancel')
    assert p.evaluate("Q.smmPrint().toDataURL()")==saved
    t.cmd('smmAgain')
    swipe(p,(158,106))
    t.cmd('smmKeep')
    assert p.evaluate("Q.smmPrint().toDataURL()")!=saved
    assert p.evaluate("checkState(S)")



def visible_card(p):
    assert p.evaluate("""()=>{
      const box=document.querySelector('.smm canvas').getBoundingClientRect(), rail=document.querySelector('.qb-rail');
      const frame=paper.getBoundingClientRect();
      return box.top>=(rail?.getBoundingClientRect().bottom||frame.top)-1&&box.bottom<=frame.bottom+1
    }"""),p.evaluate("""()=>['.smm canvas','#paper','.qb-rail'].map(x=>document.querySelector(x)?.getBoundingClientRect())""")


def keyboard(p):
    t=desk(p,True)
    c=p.locator('.smm canvas').first
    for key in ('Space','2','1','Enter'):
        c.press(key)
    assert p.evaluate("S.tasks.smm.rub===7 && !S.tasks.smm.done")
    c.press('Enter')
    visible_card(p)
    c.press('Enter')
    c.press('1')
    assert '了嘛' in p.inner_text('.smm-line') and '帽檐' not in p.inner_text('.smm-line')
    for key in ('2','3','Enter','ArrowLeft','ArrowRight','Enter'):
        c.press(key)
    assert '缺口' in p.inner_text('.smm-line')
    c.press('ArrowRight')
    c.press('Space')
    visible_card(p)
    assert p.evaluate("S.tasks.smm.sheet===3")
    assert p.locator('[data-act=smmKeep]').first.is_disabled()
    t.enter('smmIce',1)
    bits=p.evaluate('S.tasks.smm.bits')
    c.press('ArrowUp')
    c.press('Space')
    assert bits^p.evaluate('S.tasks.smm.bits')==4
    t.enter('smmScatter')
    t.enter('smmStamp',2)
    t.enter('smmKeep')
    visible_card(p)
    saved=p.evaluate('JSON.stringify(S.tasks.smm)')
    t.enter('smmAlbum')
    assert '哪天歇' in p.inner_text('.smm-line')
    t.enter('smmView',1)
    assert '了嘛' in p.inner_text('.smm-line')
    t.key('[data-act=smmTurn]','Space')
    assert '竹筛' in p.inner_text('.smm-line')
    t.enter('smmReturn')
    assert p.evaluate("JSON.stringify(S.tasks.smm)") == saved


def trust(p):
    t=Player(p)
    t.url(p.evaluate("address('btlQuiet-6')"))
    t.link('smmGlass','#r-btlQuiet-6 ')
    t.route('smmGlass')
    t.link('smmDesk','#r-smmGlass-2 ')
    t.route('smmDesk')
    assert not p.evaluate('S.tasks.smm || Q.hasEcho("btlQuiet-6")')
    for name in ('smmRide','smmGlass','smmTable'):
        t.url(p.evaluate("address('"+name+"')"))
        assert p.is_visible('.smm-archive canvas[aria-label]')
        shot(p,name,'.smm-archive')
    assert not p.evaluate('S.tasks.smm || Q.smmPrint()')
    t.url(p.evaluate("address('smmDesk')"))
    p.evaluate("window.stale=document.querySelector('[data-act=smmFlip]')")
    t.cmd('back')
    p.evaluate("clickGeneral('smmFlip','',window.stale)")
    assert not p.evaluate('S.tasks.smm || Q.smmPrint()')
    t.url(p.evaluate("address('smmDesk')"))
    t.cmd('smmFlip')
    for k in range(3):
        t.cmd('smmRub',k)
    t.cmd('smmNext')
    t.cmd('smmFlip')
    for k in range(3):
        t.cmd('smmMirror',k)
    t.cmd('smmNext')
    t.cmd('smmSeat',1)
    t.cmd('smmSeat',0)
    t.cmd('smmMatch')
    p.evaluate("clickGeneral('smmKeep','',document.querySelector('[data-act=smmKeep]'))")
    assert not p.evaluate("Q.smmPrint() || Q.hasEcho('smmAsk-1')")
    t.cmd('smmIce',0)
    t.cmd('smmStamp',2)
    t.cmd('smmKeep')
    old=p.evaluate('Q.smmPrint().toDataURL()')
    assert p.evaluate("""()=>{
     const d=S.tasks.smm, valid=Q.goodSmm, {bits,printBits,...old}=d, start=Q.smm.blank();
     return valid(start)&&valid(d)&&valid(old)&&[null, false, [], {x:true}, {...start,bits:1},
      {...start,mirror:1}, {...start,hat:1}, {...start,sheet:1}, {...old,bits}, {...old,printBits},
      ...[{sheet:8},{back:true},{printBits:-1},{stamp:3},{bits:0},{rub:6},{done:false},{kept:1},
      {hat:0},{bean:1},{ice:'0'},{trace:1},{mirror:0},{pick:1},{bits:65535}].map(x=>({...d,...x}))]
       .every(x=>!valid(x)&&!checkState({...S,tasks:{...S.tasks,smm:x}}))
    }""")
    t.url('u.wind/me')
    t.cmd('denPut','smm')
    assert p.evaluate("S.tasks.den.row.includes('smm')")
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    for name in ('smmDesk','smmAsk-1','pcdGreen-7','btlQuiet-6'):
        t.url(p.evaluate("address('"+name+"')"))
        t.route(name.split('-')[0])
        assert p.locator('#r-'+name).count()
        assert not p.locator('.smm,.smm-reply,[data-smm-print]').count()
        assert p.evaluate('S.guest && !Q.smmPrint() && !Q.smm.read().done')
    t.cmd('exitGuest')
    t.url('u.wind/me')
    t.cmd('denMode','replay')
    t.cmd('denRun','smm')
    assert not p.evaluate('S.tasks.smm || Q.smmPrint()')
    t.cmd('smmFlip')
    t.cmd('smmRub',2)
    assert p.evaluate('Q.practicing() && S.tasks.smm.rub===4 && !Q.smmPrint()')
    t.cmd('denExit')
    p.reload()
    assert p.evaluate('Q.smmPrint().toDataURL()')==old
    assert p.evaluate('checkState(S) && !S.clues.path && !S.ending')


def visits(p):
    from river import tap, spot, scene
    small=p.viewport_size['width']<500
    p.evaluate("""small=>{S.quiet=true;S.size=small?2:1;refresh();QCWorld.enter('coolbox')}""",small)
    scene(p,'coolbox')
    frame="QCWorld.stillFrame('coolbox',undefined,'dusk').toDataURL()"
    initial=p.evaluate(frame)
    assert p.evaluate(frame)==initial
    for phase in ('night','morning'):
        assert initial!=p.evaluate(frame.replace('dusk',phase))
    p.evaluate('QCWorld.handlers.smmSnow()')
    assert not p.evaluate('QCWorld.flags().smmIce')
    spot(p,'smmSnow')
    p.wait_for_selector('.smm-shaver',timeout=3500)
    if small:assert p.locator('.smm-talk p').first.evaluate("e=>parseFloat(getComputedStyle(e).fontSize)>=27")
    swipe(p,(240,21),(291,72),True,'.smm-shaver')
    assert not p.evaluate('QCWorld.flags().smmIce')
    loop=[]
    for i in range(4):
        if i==3:shot(p,'shaver','#rvPanel .rvBox')
        loop.append(p.evaluate("document.querySelector('.smm-shaver').toDataURL()"))
        if i==0:swipe(p,(240,21),(291,72),False,'.smm-shaver')
        elif i==1:p.locator('.smm-shaver').press('Enter')
        else:tap(p,'smmSnow')
        assert p.evaluate("QCWorld.flags().smmIce")==(i+1)%4
    assert len(set(loop))==4
    tap(p,'resume')
    spot(p,'smmShade')
    tap(p,'smmBell')
    assert p.evaluate('QCWorld.flags().smmBell && checkState(S)')
    if p.is_visible('#rvPanel'):
        tap(p,'resume')
    assert not p.evaluate('S.tasks.smm || Q.smmPrint() || Q.hasEcho("pcdGreen-7")')
    spot(p,'smm')
    tap(p,'game:smm')
    t=Player(p)
    t.route('smmDesk')
    for move, end in [((108,118),None),((58,114),(388,123))]:swipe(p,move,end)
    t.cmd('smmNext')
    swipe(p,(128,120))
    swipe(p,(408,132),(72,137))
    t.cmd('smmNext')
    swipe(p,(120,215),(359,97))
    swipe(p,(360,211),(121,95))
    t.cmd('smmMatch')
    t.cmd('smmIce',1)
    t.cmd('smmStamp',2)
    t.cmd('smmKeep')
    saved=p.evaluate('Q.smmPrint().toDataURL()')
    p.locator('.qb-visit:visible').first.click()
    scene(p,'coolbox')
    assert initial!=p.evaluate(frame)
    assert p.evaluate("""()=>{
     const w=QCWorld, f=(t,still)=>{const c=w.paperCanvas();
      w.scenery.coolbox.paint(c.getContext('2d'),{tasks:S.tasks,flags:w.flags(),phase:'dusk',layer:'back',t,still});
      return c.toDataURL()};
     return f(1,true)===f(2,true)&&f(1,false)!==f(2,false)
    }""")
    spot(p,'smmPane')
    p.wait_for_selector('.smm-window-print',timeout=3500)
    assert p.evaluate("document.querySelector('.smm-window-print').toDataURL()")==saved
    shot(p,'pane','#rvPanel .rvBox')
    tap(p,'resume')
    spot(p,'smmKeeper')
    tap(p,'smmVisit')
    first=p.evaluate("document.querySelector('.smm-tableau').toDataURL()")
    before_rain=p.evaluate(frame)
    tap(p,'resume')
    spot(p,'smmKeeper')
    tap(p,'smmVisit')
    assert first==p.evaluate("document.querySelector('.smm-tableau').toDataURL()")
    moments=[]
    for i in range(3):
        if i>0:tap(p,'smmVisit')
        assert bool(p.evaluate("QCWorld.flags().smmRain"))==(i==2)
        moments.append(p.evaluate("document.querySelector('.smm-tableau').toDataURL()"))
        shot(p,'reunion'+str(i),'#rvPanel .rvBox')
    assert len(set(moments))==3 and '青梅' in p.inner_text('#rvPanel')
    assert '七粒豆' in p.inner_text('#rvPanel') and '绿帽檐' in p.inner_text('#rvPanel')
    assert '再坐一会儿' in p.inner_text('#rvPanel')
    before_sitting=p.evaluate("JSON.stringify([S.tasks.smm,S.mail])")
    tap(p,'smmVisit')
    assert '放假了嘛' not in p.inner_text('#rvPanel')
    assert '雨' in p.locator('.smm-tableau').get_attribute('aria-label')
    assert '重看相遇' in p.inner_text('#rvPanel')
    still=p.evaluate("document.querySelector('.smm-tableau').toDataURL()")
    p.wait_for_timeout(220)
    assert still==p.evaluate("document.querySelector('.smm-tableau').toDataURL()")
    assert p.evaluate('checkState(S) && S.tasks.smm.done')
    tap(p,'resume')
    p.reload()
    scene(p,'coolbox')
    assert p.evaluate("Q.smmPrint().toDataURL()")==saved
    assert p.evaluate("QCWorld.flags().smmRain") and before_rain!=p.evaluate(frame)
    spot(p,'smmKeeper')
    p.evaluate('S.quiet=false')
    tap(p,'smmVisit')
    assert '放假了嘛' not in p.inner_text('#rvPanel') and '重看相遇' in p.inner_text('#rvPanel')
    rain=p.locator('.smm-tableau').element_handle()
    if not p.evaluate('QCWorld.still()'):
        p.wait_for_function("image=>document.querySelector('.smm-tableau').toDataURL()!==image",
                            arg=rain.evaluate('c=>c.toDataURL()'))
    p.locator('#rvPanel button:has-text("重看相遇")').press('Enter')
    ended=rain.evaluate('c=>c.toDataURL()')
    p.wait_for_timeout(220)
    assert ended==rain.evaluate('c=>c.toDataURL()')
    assert '放假了嘛' in p.inner_text('#rvPanel')
    assert first==p.evaluate("document.querySelector('.smm-tableau').toDataURL()")
    assert p.evaluate("QCWorld.flags().smmRain && checkState(S)")
    assert p.evaluate("JSON.stringify([S.tasks.smm,S.mail])")==before_sitting


def finish(t):
    p = t.p
    t.url(p.evaluate("address('pcdGreen-7')"))
    t.link('smmRide', '#r-pcdGreen-7 ')
    t.link('smmAsk')
    t.link('smmDesk')
    t.route('smmDesk')
    assert not p.evaluate("S.tasks.smm || Q.smmPrint() || Q.hasEcho('pcdGreen-7')")
    t.cmd('smmFlip')
    t.enter('smmRub', 1)
    p.reload()
    assert p.evaluate("S.tasks.smm.rub===2 && checkState(S)")
    t.cmd('smmRub', 0)
    t.enter('smmRub', 2)
    assert p.evaluate("Q.hasEcho('pcdGreen-7') && !Q.hasEcho('btlQuiet-6')")
    t.cmd('smmNext')
    t.cmd('smmFlip')
    t.cmd('smmMirror', 0)
    t.cmd('smmMirror', 2)
    assert not p.evaluate("Q.hasEcho('btlQuiet-6')")
    t.enter('smmMirror', 1)
    assert p.evaluate("Q.hasEcho('btlQuiet-6') && !Q.smmPrint()")
    t.cmd('smmNext')
    t.cmd('smmSeat', 0)
    t.cmd('smmSeat', 1)
    t.cmd('smmMatch')
    assert '缺口' in p.inner_text('.smm-line') and not p.evaluate("Q.smmPrint()")
    t.cmd('smmSeat', 1)
    t.cmd('smmMatch')
    t.cmd('smmIce', 1)
    t.cmd('smmStamp', 0)
    assert not p.evaluate("Q.hasEcho('smmAsk-1') || Q.smmPrint()")
    t.enter('smmKeep')
    assert p.evaluate("Q.smmPrint()?.dataset.caption && S.tasks.smm.done && checkState(S)")
    snap = p.evaluate("Q.smmPrint().toDataURL()")
    t.cmd('smmAgain')
    t.cmd('smmIce', 2)
    p.reload()
    assert p.evaluate("Q.smmPrint().toDataURL()") == snap
    t.cmd('smmKeep')
    assert p.evaluate("Q.smmPrint().toDataURL()") != snap
    for dest in ('pcdGreen-7', 'btlQuiet-6', 'smmAsk-1'):
        t.link(dest, '.smm-links ')
        assert p.is_visible('#r-'+dest+' .smm-reply')
        t.cmd('back')
        t.route('smmDesk')


if __name__ == '__main__':
    cases = [k for k in sys.argv[1:] if not k.startswith('--')] or ['finish','gesture','touch','keyboard','trust','visits','smallroom']
    with browser_pool():
        for name in cases:
            small=name in ('touch','keyboard','smallroom')
            with game(320 if small else 1366,690 if small else 768,has_touch=small,story=name not in ('finish','trust'),pure=True) as p:
                if name=='finish':finish(Player(p))
                elif name=='touch':gesture(p)
                elif name=='smallroom':visits(p)
                else:globals()[name](p)
            print('smm',name,'passed',flush=True)
