"""西堤小操场。真实走动、脚边接球、计分牌、暂停、连踢和照片。"""
from play import Player,game
from river import tap,spot,scene
from desk import PROBE


def court(t,z=1):
    p=t.p
    t.cmd('start');tap(p,'simplify')
    if z!=1:
        t.cmd('settings',area='#tray ');t.cmd('size',z);t.cmd('mute');t.cmd('close')
    t.cmd('start');tap(p,'places');spot(p,'d8');tap(p,'walk:court')
    scene(p,'court')


def panel(p,obj,go):
    spot(p,obj);tap(p,go)


def look(p,text):
    p.locator('#rvPanel .jzi-tell').filter(has_text=text).wait_for(timeout=5200)


def echo(p):
    t=Player(p);c=t.cmd;e=p.evaluate
    court(t)
    step=lambda key:spot(p,key)
    play=lambda obj,go:panel(p,obj,go)
    image=lambda:e("QCWorld.stillFrame('court').toDataURL()")
    state=lambda:e("S.tasks.jzi")
    first=image()
    for name in ['早自习之前','放学以后','晚场开灯']:
        step('power');p.locator('#rvCaption').filter(has_text=name).wait_for()
        assert (first==image())==(name=='晚场开灯')
    play('tail','jziCat');assert e("S.river.flags.courtCat") and image()!=first
    play('tail','jziCat');assert not e("S.river.flags.courtCat") and first==image()
    play('player','jziGo')
    c('jziServe');c('jziPause')
    board=p.locator('#rvPanel .jzi canvas')
    still=board.evaluate('c=>c.toDataURL()');p.wait_for_timeout(280)
    assert board.evaluate('c=>c.toDataURL()')==still
    c('jziPause');board.press('ArrowLeft');look(p,'亮圈在右')
    assert state()['point']==1
    for key in ['ankle','heel']:
        assert e("k=>usedAudio.some(x=>x.tag===k&&!x.error&&x.currentTime>0)",key),key
    p.keyboard.press('Escape');p.reload();scene(p,'court')
    play('jzi','game:jzi');t.route('jziCourt')
    c('jziServe');c('jziHit',1)
    p.locator('#paper .jzi-tell').filter(has_text='亮圈在左').wait_for(timeout=4800)
    assert state()['point']==2 and e("usedAudio.some(x=>x.tag==='feather'&&!x.error&&x.currentTime>0)")
    tap(p,'visit:jzi');scene(p,'court')
    play('kit','jziGo');c('jziServe');c('jziHit',0)
    look(p,'毽子还在');assert e("QCWorld.earned('jzi')&&Q.kickPrint()")
    c('jziPhoto',2);assert state()['photo']==2
    c('jziRace')
    for count in range(2):
        look(p,'落地前')
        board.press('ArrowLeft' if '接左' in p.inner_text('#rvPanel .jzi-tell') else 'ArrowRight')
        p.locator('#rvPanel .jzi-status').filter(has_text='连踢 '+str(count+1)+' 下').wait_for(timeout=4500)
        assert state()['best']==count+1
    p.locator('#rvPanel [data-act=jziRace]').filter(has_text='再试一次').wait_for(timeout=6100)
    assert state()['best']==2 and state()['photo']==2
    c('jziBook');c('jziAgain');c('jziBook')
    assert state()['point']==3 and state()['photo']==2
    tap(p,'resume');p.reload();scene(p,'court')
    assert e("QCWorld.validate(S.river,S)&&S.tasks.jzi.best===2")
    play('jzi','reply:jzi')
    assert e("here().anchor==='vcrEdit-7'") and p.is_visible('#r-vcrEdit-7 .jzi-note')
    t.link('jziCourt','#r-vcrEdit-7 .jzi-note ');tap(p,'visit:jzi')
    step('exit');scene(p,'street');play('child','walk:court');scene(p,'court')
    play('kit','jziGo');t.link('srfCord-3','#rvPanel .jzi-letters ')
    assert e("here().anchor==='srfCord-3'") and p.is_visible('#r-srfCord-3 .jzi-note')
    print('三次换灯、粉笔猫、键盘、暂停、鞋底音、转场、连踢两次、改夹照片再来',flush=True)


def touch(w,h,z=1,still=False):
    with game(w,h,init=PROBE,has_touch=True,is_mobile=True,reduced_motion='reduce' if still else 'no-preference') as p:
        t=Player(p);court(t,z)
        panel(p,'jzi','jziGo')
        def fits():
            assert p.locator('#rvPanel .rvBox,#rvPanel .rvBody,#rvPanel .jzi,#rvPanel .jzi-group,#rvPanel .jzi button').evaluate_all(
                'els=>els.every(el=>el.scrollWidth<=el.clientWidth+2)'),(w,h,z)
        def tapFoot(x):
            frame=p.locator('#rvPanel .jzi canvas')
            frame.scroll_into_view_if_needed();b=frame.bounding_box()
            p.touchscreen.tap(b['x']+b['width']*x/480,b['y']+b['height']*.76)
        fits();tapFoot(195)
        assert p.is_visible('#rvPanel [data-act=jziPause]')!=still
        fits();tapFoot(405);look(p,'托住')
        tapFoot(299);look(p,'亮圈在右');fits()
        tapFoot(405);look(p,'亮圈在左');fits()
        tapFoot(299);look(p,'毽子还在');fits()
        assert p.is_visible('#rvPanel [data-act=jziRace]')!=still
        if still:
            assert not p.evaluate("usedAudio.some(a=>['ankle','heel','feather'].includes(a.tag)&&a.volume>0&&!a.paused)")
        photos=set()
        for i in range(4):
            t.cmd('jziPhoto',i);fits()
            photos.add(p.evaluate('Q.kickPrint().toDataURL()'))
        assert len(photos)==4
        tap(p,'resume')
        assert p.evaluate("S.tasks.jzi.point===3&&S.tasks.jzi.photo===3&&QCWorld.earned('jzi')&&!S.clues.path")
        print(w,h,z,'触摸踢毽、照片、静音减动效' if still else '触摸踢毽、改选和照片',flush=True)


if __name__=='__main__':
    with game(init=PROBE) as p:echo(p)
    touch(390,844)
    touch(320,675,2,True)
