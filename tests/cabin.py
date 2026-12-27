"""船舱和网页画册。走路、停船、擦窗、触摸、减动效、四封回信和投票串门。"""
from play import Player,game
from river import tap,spot,scene


def board(t,z=1):
    p=t.p
    t.cmd('start');tap(p,'simplify')
    if z!=1:
        t.cmd('settings',area='#tray ');t.cmd('size',z);t.cmd('close')
    t.cmd('start');tap(p,'places');spot(p,'d1')
    tap(p,'walk:cabin');scene(p,'cabin')


def choose(p,spot_id):
    spot(p,spot_id)
    p.locator('#rvPanel:visible').wait_for(timeout=6500)


def cabin(p):
    t=Player(p);c=t.cmd;e=p.evaluate
    board(t)
    st=lambda:e('S.tasks.skf')
    img=lambda:e("QCWorld.stillFrame('cabin').toDataURL()")
    pick=lambda which:choose(p,which)
    button=lambda which:tap(p,which)
    pick('skf');button('cabStop')
    assert e('S.river.flags.cabinStop')
    start=e('S.river.flags.cabinStart')
    seen=set()
    for j in range(6):
        seen.add(img());pick('skf');button('cabStep:1')
    assert len(seen)==6 and e('S.river.flags.cabinStart')==start
    pick('skf');button('cabStep:-1')
    assert e('S.river.flags.cabinStart')==(start+5)%6
    first=img();spot(p,'lamp')
    p.locator('#rvCaption').filter(has_text='灯灭了').wait_for(timeout=6000)
    assert first!=img() and not e('S.river.flags.cabinLamp')
    pick('dad');button('cabOld:votWire-7');t.route('votWire')
    assert e("here().anchor==='votWire-7'")
    t.url(e("address('skfDeck')"));button('visit:skf')
    scene(p,'cabin');pick('dial');button('game:vot');t.route('votPoll')
    c('votPick',2);c('votVote');button('walk:cabin');scene(p,'cabin')
    pick('dial');assert '汽水蛙' in p.inner_text('#rvPanel')
    radio=img();button('cabRadio')
    assert e('S.river.flags.cabinUnmask') and img()!=radio
    pick('skf');button('cabinPaint')
    p.locator('#rvPanel .skf [data-act=skfWipe]').wait_for()
    p.keyboard.press('Shift+Tab')
    assert e('document.activeElement.matches(".skf canvas")')
    p.keyboard.press('ArrowRight');fog=st()['fog'][0]
    assert any(fog)
    p.keyboard.press('Escape');p.reload();scene(p,'cabin')
    pick('shelf');assert st()['fog'][0]==fog
    t.key('#rvPanel .skf canvas','Space');t.enter('skfKeep')
    assert st()['covers']==[0,-1,-1]
    p.keyboard.press('Escape');pick('skf');button('game:skf')
    c('skfSide');c('skfWipe');c('skfWipe');c('skfKeep');button('visit:skf')
    scene(p,'cabin');pick('dad');button('cabinPaint')
    c('skfWipe');c('skfWipe');c('skfKeep')
    assert st()['covers']==[0,3,4] and not e("QCWorld.earned('skf')")
    c('skfGift');assert e("QCWorld.earned('skf')&&Q.bookTripPrint()!==null")
    c('skfPlay');c('skfFlip',1)
    assert '第2张' in p.inner_text('#rvPanel .skf-sign')
    t.link('dplRoll-1','#rvPanel .skf-links ');t.route('dplRoll')
    assert p.is_visible('#r-dplRoll-1 .skf-note')
    t.link('skfDeck','#r-dplRoll-1 .skf-note ');button('visit:skf')
    scene(p,'cabin');pick('skf');button('reply:skf')
    assert e("here().anchor==='votPoll-1'") and p.is_visible('#r-votPoll-1 .skf-note')
    t.link('skfDeck','#r-votPoll-1 .skf-note ');button('visit:skf');scene(p,'cabin')
    spot(p,'exit');scene(p,'rails');pick('clock');button('walk:cabin');scene(p,'cabin')
    assert st()['sent'] and not e("S.clues.path||S.ending")
    print('芦桥夜渡六段、拉灯、换布罩、键盘、旧书与投票、折返站回来',flush=True)


def touch(w,h,z,still):
    with game(w,h,has_touch=True,is_mobile=True,reduced_motion='reduce' if still else 'no-preference') as p:
        t=Player(p);c=t.cmd
        board(t,z);choose(p,'skf')
        assert p.is_visible('[data-w=cabStop]')!=still
        tap(p,'cabinPaint');session=p.context.new_cdp_session(p)
        frame=p.locator('#rvPanel .skf canvas')
        def fits():
            assert p.locator('#rvPanel .rvBox,#rvPanel .rvBody,#rvPanel .skf,#rvPanel .skf-side,#rvPanel .skf button').evaluate_all(
                'els=>els.every(el=>el.scrollWidth<=el.clientWidth+2)'),(w,h,z)
        def wipe():
            fits();frame.scroll_into_view_if_needed()
            b=frame.bounding_box()
            for i,xy in enumerate([(.15,.25),(.8,.32),(.15,.75),(.86,.85),None]):
                points=[] if not xy else [dict(x=b['x']+b['width']*xy[0],y=b['y']+b['height']*xy[1])]
                session.send('Input.dispatchTouchEvent',dict(type=('touchStart' if i==0 else 'touchMove') if xy else 'touchEnd',touchPoints=points))
            p.locator('#rvPanel [data-act=skfKeep]').wait_for(timeout=3000)
            fits();c('skfKeep')
        assert p.is_visible('[data-act=skfHold]')!=still
        for j in range(3):
            c('skfSide')
            if j==1 and not still:
                c('skfHold')
                assert '开船' in p.inner_text('#rvPanel .skf-side')
            wipe()
        fits()
        assert p.evaluate("S.tasks.skf.covers.join('')==='135'")
        c('skfGift')
        if not still:c('skfPlay')
        fits();film=set()
        for j in range(4):
            film.add(frame.evaluate('v=>v.toDataURL()'))
            c('skfFlip',1)
        assert len(film)==4
        assert p.is_visible('[data-act=skfPlay]')!=still
        if still:
            first=frame.evaluate('v=>v.toDataURL()');p.wait_for_timeout(450)
            assert frame.evaluate('v=>v.toDataURL()')==first
        tap(p,'resume');p.reload();scene(p,'cabin');choose(p,'shelf')
        assert p.evaluate("S.tasks.skf.sent&&QCWorld.earned('skf')&&QCWorld.validate(S.river,S)")
        print(w,h,z,'触屏画三册、手翻四张票、减动效' if still else '触屏画三册、换岸、停船、重登',flush=True)


if __name__=='__main__':
    with game() as p:cabin(p)
    touch(390,844,1,False)
    touch(320,675,2,True)
