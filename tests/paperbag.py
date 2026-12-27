"""折报迷宫。只用划动解三张图，验证音效、静音和两倍字。"""
from play import Player,game
from desk import PROBE


def swipe(w,h,z=1,still=False):
    with game(w,h,has_touch=True,is_mobile=True,init=PROBE,reduced_motion='reduce' if still else 'no-preference') as p:
        t=Player(p);t.cmd('start');t.click('#drawer [data-w=simplify]')
        if z!=1:
            t.cmd('settings',area='#tray ');t.cmd('size',z);t.cmd('close')
        if still:
            t.cmd('settings',area='#tray ');t.cmd('mute');t.cmd('close')
        t.url(p.evaluate("address('sesFold')"))
        frame=p.locator('.ses canvas')
        session=p.context.new_cdp_session(p)
        def move(dx,dy):
            frame.scroll_into_view_if_needed()
            b=frame.bounding_box()
            x,y=b['x']+b['width']/2,b['y']+b['height']/2
            for kind,points in [('touchStart',[dict(x=x,y=y)]),('touchMove',[dict(x=x+dx,y=y+dy)]),('touchEnd',[])]:
                session.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=points))
        def fit():
            assert p.locator('.ses,.ses button,.ses p,.ses-box,.ses-letters,#paper').evaluate_all(
                'els=>els.every(e=>e.scrollWidth<=e.clientWidth+2)'),(w,h,z)
        def sound(name):
            if still:
                assert not p.evaluate("name=>usedAudio.some(a=>a.tag===name&&a.volume>0&&!a.paused)",name)
            else:
                for _ in range(25):
                    if p.evaluate("name=>usedAudio.some(a=>a.tag===name&&!a.error&&a.currentTime>0&&a.volume>0)",name):return
                    p.wait_for_timeout(40)
                raise AssertionError(name)
        axes={'L':(-32,0),'R':(32,0),'U':(0,-32),'D':(0,32)}
        for i,steps in enumerate(['RDR','DLDRDL','DRURULDRD']):
            if i:t.cmd('sesNext',i)
            fit();move(3,2)
            assert p.evaluate('(S.tasks.ses?.path.length??1)===1')
            for j,key in enumerate(steps):
                move(*axes[key])
                assert p.evaluate("S.tasks.ses.path.length")==j+2,(w,i,j,key)
                if not j:sound('grain')
            fit();sound('birds')
            assert p.evaluate("S.tasks.ses.seen")==i+1
            if still:
                first=frame.evaluate('c=>c.toDataURL()')
                p.wait_for_timeout(350)
                assert frame.evaluate('c=>c.toDataURL()')==first
        t.link('busPass-2','.ses-letters ')
        p.wait_for_timeout(140)
        assert p.evaluate("usedAudio.filter(a=>['birds','grain'].includes(a.tag)).every(a=>a.paused)")
        print(w,h,z,'折痕三条、静音' if still else '折痕三条、纸声和麻雀',flush=True)


if __name__=='__main__':
    swipe(390,844)
    swipe(320,675,2,True)
