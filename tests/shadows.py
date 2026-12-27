"""小象借伞，实时间放映、移动端点按和低动态逐幕。"""
from play import Player,game


def ticket(w,h,z,touch=False,quiet=False):
    with game(w,h,has_touch=touch,is_mobile=touch,reduced_motion='reduce' if quiet else 'no-preference') as p:
        t=Player(p)
        t.cmd('start');t.click('#drawer [data-w=simplify]')
        if z!=1:
            t.cmd('settings',area='#tray ');t.cmd('size',z);t.cmd('close')
        t.url(p.evaluate('address("elpStage")'))
        t.route('elpStage')
        frame=p.locator('.elp canvas')
        def paint():
            return frame.evaluate('e=>e.toDataURL()')
        def tap(x,y):
            frame.scroll_into_view_if_needed()
            box=frame.bounding_box()
            point=(box['x']+box['width']*x/320,box['y']+box['height']*y/180)
            (p.touchscreen.tap if touch else p.mouse.click)(*point)
        def fit():
            assert p.locator('.elp,.elp-wing,.elp button,.elp-bar,.elp p,#paper').evaluate_all(
                'els=>els.every(e=>e.scrollWidth<=e.clientWidth+2)'),(w,h,z)
        for i,(x,y) in enumerate([(165,124),(247,88),(264,76)]):
            fit()
            tap(x,y)
            assert p.evaluate('S.tasks.elp.phase')==i+1,(i,w)
            if i==0:
                t.cmd('back');t.cmd('forward')
                assert p.evaluate('S.tasks.elp.phase')==1 and frame.is_visible()
        fit()
        still=paint()
        if quiet:
            assert not p.locator('[data-act=elpPlay]').count()
            p.wait_for_timeout(500)
            assert still==paint()
            images=[still]
            for _ in range(5):
                t.cmd('elpStep',1);fit();images.append(paint())
            assert len(set(images))==6
        else:
            p.locator('.elp-count').filter(has_text='2 / 6').wait_for(timeout=4500)
            t.cmd('elpPlay');paused=paint()
            p.wait_for_timeout(320)
            assert paused==paint() and still!=paused
            t.cmd('elpPlay')
            p.locator('.elp-line').filter(has_text='月亮').wait_for(timeout=17000)
            assert '重放' in p.inner_text('.elp-bar') and paint()!=paused
            t.cmd('elpPlay')
            assert '暂停' in p.inner_text('.elp-bar')
        assert p.evaluate('S.tasks.elp.seen')==2
        t.cmd('elpAgain');tap(181,85);fit()
        assert p.evaluate('S.tasks.elp.seen===3&&S.tasks.elp.last===0')
        t.link('shtLight-6','.elp-letters ')
        assert '睡着' in p.inner_text('#r-shtLight-6 .elp-mail')
        t.cmd('back')
        assert '睡着' in p.inner_text('.elp-line')
        assert '暂停' not in p.inner_text('.elp-bar')
        print('两段演出、暂停、回到幕前',w,h,z,'触控' if touch else '鼠标','逐幕' if quiet else '实时间',flush=True)


if __name__=='__main__':
    ticket(390,844,1,True,True)
    ticket(320,675,2,True,True)
    ticket(1366,768,1)
