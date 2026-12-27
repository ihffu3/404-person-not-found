"""分时街景不改值班日期，不改变旧年复原档案，也不改旅行路线。"""
from play import game, browser_pool, Player
from river import tap, scene, spot
from desk import PROBE
import sys


def go(p,key):
    p.evaluate("key=>QCWorld.enter(key)",key)
    scene(p,key)


def state(p):
    return p.evaluate("""()=>JSON.stringify([S.story,S.clues,S.mail,S.read,S.visited,S.tasks,S.ending,Q.playerDay(),S.river.x,S.river.y,S.river.scene,S.river.journey])""")


def render(p,key):
    return p.evaluate("k=>QCWorld.stillFrame(k).toDataURL()",key)


def choose(p,choice,via='click'):
    start=state(p)
    button=p.locator('#rvHeader [data-w=daylight]')
    if via=='keys':button.press('Enter')
    elif via=='touch':button.tap()
    else:button.click()
    assert p.locator('.rvHourCard canvas').count()==3
    assert p.locator('.rvHourCard[aria-pressed=true]').count()<=1
    assert p.evaluate("()=>[...document.querySelectorAll('.rvHours .rvBody,.rvHours button')].every(el=>el.scrollWidth<=el.clientWidth+2)")
    next=p.locator(f'#rvPanel [data-w="streetHour:{choice}"]')
    if via=='keys':next.press('Space')
    elif via=='touch':next.tap()
    else:next.click()
    assert p.is_hidden('#rvPanel')
    assert state(p)==start
    assert p.evaluate('checkState(S)')
    if via=='keys':assert button.evaluate('el=>el===document.activeElement')


def walk(p):
    go(p,'yard')
    stamp=state(p)
    orig=render(p,'yard')
    choose(p,'night','keys')
    assert p.evaluate("QCWorld.env().phase==='night'&&S.river.flags.streetHour==='night'")
    assert orig!=render(p,'yard')
    assert '入夜' in p.inner_text('#rvHeader')
    p.reload()
    scene(p,'yard')
    assert p.evaluate("QCWorld.env().phase==='night'") and state(p)==stamp
    go(p,'booth')
    assert p.evaluate("QCWorld.env().phase==='night'")
    choose(p,'morning')
    go(p,'market')
    assert p.evaluate("QCWorld.env().phase==='morning'")
    assert '灯刚亮' not in p.inner_text('#rvHeader')
    choose(p,'dusk')
    assert p.evaluate("QCWorld.env().phase==='dusk'")
    go(p,'yard')
    choose(p,'reset')
    assert p.evaluate("!S.river.flags.streetHour&&QCWorld.env().phase==='morning'")
    assert orig==render(p,'yard')
    print('walk and reload pass')


def keep(p):
    p.evaluate("S.clues.path=true")
    for key in ['hall','noodle','bus','arcade','classroom','archive','ferry','editor','darkroom']:
        go(p,key)
        assert not p.locator('#rvHeader [data-w=daylight]').count()
        before=p.inner_text('#rvHeader')
        p.evaluate("QCWorld.flags().streetHour='morning';QCWorld.hud()")
        a=render(p,key)
        p.evaluate("QCWorld.flags().streetHour='night';QCWorld.hud()")
        assert before==p.inner_text('#rvHeader') and render(p,key)==a,key
        assert p.evaluate("checkState(S)")
    go(p,'city')
    assert p.locator('#rvHeader [data-w=mapSun]').count()==1
    choose(p,'night')
    assert p.evaluate("QCWorld.env().phase==='night'")
    tap(p,'mapSun')
    assert p.evaluate("QCWorld.env().phase==='morning'")
    print('protected years and shifts pass')


def phases(p):
    ids=p.evaluate("Object.keys(QCWorld.streets).filter(id=>QCWorld.hourly(id))")
    assert len(ids)>=21
    for key in ids:
        go(p,key)
        saved=state(p)
        snapshots=[]
        for part in ['morning','dusk','night']:
            p.evaluate("v=>{QCWorld.flags().streetHour=v;QCWorld.hud()}",part)
            assert p.evaluate('QCWorld.env().phase')==part
            data=p.evaluate("""()=>{
                const spots=QCWorld.current().spots(S.river)
                return [spots.map(o=>o.id),document.querySelectorAll('#rvHeader [data-w=daylight]').length]
            }""")
            assert len(set(data[0]))==len(data[0]) and data[1]==1,(key,data)
            snapshots.append(render(p,key))
        assert len(set(snapshots))==3,key
        assert state(p)==saved,key
    print(len(ids),'locations, three settings pass')


def size(p):
    p.evaluate('S.size=2')
    for width,height in [(320,675),(390,844),(540,900),(768,960),(667,375),(1024,650)]:
        p.set_viewport_size(dict(width=width,height=height))
        for key in ('market','booth','studio','city'):
            go(p,key)
            step=p.locator('#rvHeader [data-w=daylight]')
            assert step.evaluate("""el=>{
             const b=el.getBoundingClientRect();
             return b.width>26&&b.left>=-1&&b.right<innerWidth+1&&b.bottom<innerHeight&&el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))
            }"""),(key,width)
            choose(p,'night' if key in ('market','city') else 'dusk','touch')
    print('24 touch screens pass')


def friends(p):
    go(p,'rails')
    choose(p,'morning')
    tap(p,'daylight')
    assert not p.locator('.rvHourName').count()
    tap(p,'resume')
    spot(p,'castTea')
    p.wait_for_selector('#rvPanel [data-w^="neighbor:"]')
    tap(p,'resume')
    go(p,'market')
    tap(p,'daylight')
    stamp=p.locator('.rvHourName')
    assert stamp.all_inner_texts()==['桂姨'],stamp.all_inner_texts()
    assert p.locator('[data-w="streetHour:dusk"] .rvHourName').count()==1
    tap(p,'resume')
    go(p,'city')
    start=state(p)
    assert p.locator('#rvHeader [data-w=neighbors]').count()==1
    assert not p.locator('#rvHeader [data-w=mapSun]').count()
    tap(p,'neighbors')
    assert p.locator('.rvMeetHere').count()==3
    assert p.locator('.rvHourFriends button').evaluate('el=>el===document.activeElement')
    tap(p,'resume')
    tap(p,'daylight')
    find=p.locator('.rvHourFriends button')
    assert find.all_inner_texts()==['桂姨']
    find.press('Enter')
    assert p.locator('.rvMeetHere').count()==3
    assert state(p)==start
    assert find.get_attribute('aria-pressed')=='true'
    find.press('Space')
    assert not p.locator('.rvMeetHere').count()
    find.click()
    tap(p,'streetHour:night')
    scene(p,'bank')
    assert p.evaluate("QCWorld.env().phase==='night'&&!S.river.flags.castTea&&!S.river.flags.bank_castTea")
    spot(p,'castTea')
    p.wait_for_selector('#rvPanel [data-w^="neighbor:"]')
    tap(p,'resume')
    for place,who in [('yard','castCart'),('marsh','castReed'),('street','castPrint')]:
        go(p,place)
        choose(p,'morning')
        spot(p,who)
        p.wait_for_selector('#rvPanel [data-w^="neighbor:"]')
        tap(p,'resume')
    go(p,'city')
    p.evaluate('S.size=2;QCWorld.hud()')
    tap(p,'daylight')
    assert set(find.all_inner_texts())=={'桂姨','苹苹','阿添','金婆婆'}
    for w,h in [(320,675),(390,844),(667,375),(1366,768)]:
        p.set_viewport_size(dict(width=w,height=h))
        for i in range(4):
            find.nth(i).click()
            assert p.locator('.rvMeetHere').count()==3
            assert p.evaluate("()=>[...document.querySelectorAll('.rvHours .rvBody,.rvHours button')].every(el=>el.scrollWidth<=el.clientWidth+2)"),(w,i)
    tap(p,'streetHour:reset')
    assert p.evaluate("S.river.scene==='city'&&!S.river.flags.streetHour&&checkState(S)")
    print('meet once, revisit at the right hour, four neighbors and sizes pass')


def ambient(p):
    def settled(check,arg=None):
        for _ in range(42):
            if p.evaluate(check,arg):return
            p.wait_for_timeout(100)
        raise AssertionError((check,arg,p.evaluate('usedAudio.map(a=>[a.tag,a.goal,a.paused])')))
    def level(key):
        settled("k=>usedAudio.some(a=>a.tag===k&&!a.paused&&a.goal>0)",arg=key)
        return p.evaluate("k=>usedAudio.find(a=>a.tag===k).goal",key)
    t=Player(p)
    t.cmd('start',area='#tray ')
    tap(p,'places')
    choose(p,'night')
    assert level('insects')>0
    choose(p,'morning')
    settled("usedAudio.filter(a=>a.tag==='insects').every(a=>a.paused)")
    for place,sound,high,low in [('yard','insects','night','morning'),('press','printing','dusk','night'),
                                  ('market','skillet','night','morning'),('booth','motor','night','morning')]:
        go(p,place)
        choose(p,high)
        loud=level(sound)
        choose(p,low)
        soft=level(sound)
        assert 0<soft<loud,(place,sound,soft,loud)
        choose(p,high)
        assert level(sound)==loud
    go(p,'rails')
    assert level('insects')>0
    choose(p,'dusk')
    settled("usedAudio.filter(a=>a.tag==='insects').every(a=>a.paused)")
    go(p,'studio')
    choose(p,'night')
    assert level('fan')>0
    p.wait_for_timeout(540)
    assert p.evaluate("usedAudio.filter(a=>a.loop&&!a.paused).every(a=>a.tag==='fan')&&usedAudio.every(a=>!a.error)")
    tap(p,'pause')
    tap(p,'openSettings')
    t.cmd('mute')
    assert p.evaluate('usedAudio.every(a=>a.paused)')
    t.cmd('close')
    tap(p,'resume')
    go(p,'city')
    choose(p,'night')
    assert p.evaluate('usedAudio.every(a=>a.paused)')
    print('clock changes the local ambience, honors quiet studio and mute')


if __name__=='__main__':
    with browser_pool():
        for action in sys.argv[1:] or ['walk','keep','phases','size','friends','ambient']:
            with game(init=PROBE if action=='ambient' else None,reduced_motion='reduce',is_mobile=action=='size',has_touch=action=='size') as p:
                p.set_default_timeout(4200)
                globals()[action](p)
