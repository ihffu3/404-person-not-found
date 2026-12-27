"""西巷晒相台。只用游戏里看得见的照片、按钮、绳子和回信走完整条路。"""
import sys
from play import game, browser_pool, OUT, Player
from river import tap, spot, scene


def shot(p,name):
    if '--capture' in sys.argv:
        base=OUT/'dawn'/'lgn6'
        base.mkdir(parents=True,exist_ok=True)
        p.screenshot(path=base/(name+'.png'))


def route(t,dest):
    t.url(t.p.evaluate("k=>address(k)",dest))


def state(p):
    return p.evaluate("S.tasks.lgn")


def stamp(p):
    return p.evaluate("Q.lgnPrint()?.toDataURL()")


def fits(p):
    assert p.evaluate("""[paper,...paper.querySelectorAll('.lgn,.lgn-tools,.lgn-row')]
        .every(el=>el.clientWidth>0&&el.scrollWidth<=el.clientWidth+2)""")
    assert p.evaluate("checkState(S)")


def pull(t,n):
    for _ in range(abs(n)):
        t.cmd('lgnPull',1 if n>0 else -1)

def slide(p,start,end,touch=False,cancel=False):
    target=p.locator('.lgn-board canvas')
    target.evaluate("el=>el.scrollIntoView({block:'center'})")
    box=target.bounding_box()
    def point(position):
        x,y=position
        return box['x']+x*box['width']/480, box['y']+y*box['height']/270
    a,b=point(start),point(end)
    assert 0<a[1]<p.viewport_size['height'] and 0<b[1]<p.viewport_size['height']
    if touch:
        cdp=p.context.new_cdp_session(p)
        for i in range(6):
            x,y=(u+i*(v-u)/5 for u,v in zip(a,b))
            cdp.send('Input.dispatchTouchEvent',dict(type='touchMove' if i else 'touchStart',
                     touchPoints=[dict(id=1,x=x,y=y)]))
        cdp.send('Input.dispatchTouchEvent',dict(type='touchCancel' if cancel else 'touchEnd',touchPoints=[]))
        cdp.detach()
    else:
        p.mouse.move(*a)
        p.mouse.down()
        p.mouse.move(*b,steps=5)
        p.mouse.up()


def letters(t,which):
    p=t.p
    for loc,author in which:
        t.link(loc,'.lgn-letters ')
        note=p.locator('#r-'+loc+' .lgn-letter')
        assert note.is_visible() and author in note.inner_text()
        assert note.locator('.post-received').count()==1
        if loc=='lgnAsk-1':
            assert '下一张，我来按快门' in note.inner_text() and '坐' in note.inner_text()
        t.cmd('back')
        t.route('lgnDesk')


def finish(t):
    """供 walk 及 journeys.Reader 共用。阅读旧楼后再决定去哪一处。"""
    p=t.p
    route(t,'rblStrip-3')
    t.link('lgnHome','#r-rblStrip-3 ')
    t.route('lgnHome')
    if not p.is_visible('#paper [data-go="lgnAsk"]'):
        t.click('#paper details:has([data-go="lgnAsk"]):not([open])>summary')
    t.link('lgnAsk')
    t.link('lgnDesk')
    t.route('lgnDesk')
    assert not state(p) and not stamp(p)
    shot(p,'first')
    t.cmd('lgnPin')
    assert '三个人' in p.inner_text('.lgn-note')
    assert not p.evaluate("Q.hasEcho('rblStrip-3')")
    pull(t,3)
    assert '两个月亮' not in p.inner_text('.lgn-label')
    t.cmd('lgnPin')
    assert '翻' in p.inner_text('.lgn-note')
    t.cmd('lgnFlip')
    assert '小鞋' in p.inner_text('.lgn-note')
    p.reload()
    t.route('lgnDesk')
    assert '小鞋' in p.inner_text('.lgn-note')
    t.cmd('lgnPin')
    assert state(p)['level']==1 and p.evaluate("Q.hasEcho('rblStrip-3')&&!Q.hasEcho('sbtLine-3')")
    pull(t,3)
    t.cmd('lgnFlip')
    assert '窗外' in p.inner_text('.lgn-note')
    t.cmd('lgnPin')
    assert state(p)['level']==2 and p.evaluate("Q.hasEcho('sbtLine-3')")
    pull(t,3)
    t.cmd('lgnFlip')
    assert '纸条' in p.inner_text('.lgn-note') and '阿公' not in p.inner_text('.lgn-note')
    t.cmd('lgnOpen')
    assert '阿公' in p.inner_text('.lgn-note')
    p.reload()
    assert '阿公' in p.inner_text('.lgn-note')
    t.cmd('lgnPin')
    assert not stamp(p) and not p.evaluate("Q.hasEcho('lgnAsk-1')")
    assert p.is_disabled('[data-act=lgnHang]')
    t.cmd('lgnSlot')
    t.cmd('lgnSlot')
    assert '已经' in p.inner_text('.lgn-note')
    assert len(state(p)['slots'])==1
    pull(t,1)
    t.cmd('lgnSlot')
    t.cmd('lgnFrame')
    p.reload()
    assert len(state(p)['slots'])==2 and p.is_disabled('[data-act=lgnHang]')
    pull(t,3)
    t.cmd('lgnSlot')
    shot(p,'arrange')
    t.cmd('lgnHang')
    assert state(p)['done'] and p.evaluate("Q.hasEcho('lgnAsk-1')")
    first=stamp(p)
    assert first and '窗台三联照' in p.evaluate("Q.lgnPrint().dataset.caption")
    fits(p)
    shot(p,'kept')
    front=p.locator('.lgn-board canvas')
    assert front.evaluate('el=>el.toDataURL()')==first
    saved=state(p)
    t.cmd('lgnReply')
    assert '照相的也来坐' in p.inner_text('.lgn-note')
    assert front.evaluate('el=>el.toDataURL()')!=first
    assert stamp(p)==first and state(p)==saved
    shot(p,'pencil')
    front.click()
    assert front.evaluate('el=>el.toDataURL()')==first
    letters(t,[('rblStrip-3','纸飞机'),('sbtLine-3','燕尾夹'),('lgnAsk-1','折耳朵')])
    t.cmd('lgnEdit')
    t.cmd('lgnUndo')
    pull(t,1)
    t.cmd('lgnSlot')
    assert stamp(p)==first
    t.cmd('lgnCancel')
    assert stamp(p)==first
    t.cmd('lgnEdit')
    t.cmd('lgnFrame')
    t.cmd('lgnHang')
    assert stamp(p)!=first
    p.reload()
    assert state(p)['done'] and stamp(p)!=first
    fits(p)


def strict(t):
    p=t.p
    route(t,'lgnDesk')
    assert not state(p)
    t.cmd('lgnPull',1)
    assert p.evaluate("""()=>{
      const d=S.tasks.lgn;
      const old={...d};delete old.slip;
      return Q.goodLgn(d)&&Q.goodLgn(old)&&[null,false,[],{},'x',{...d,free:true},{...d,back:1},
        {...d,done:true},{...d,index:7},{...d,index:'1'},{...d,index:-1},
        {...d,frame:5},{...d,trim:1},{...d,level:1.5},{...d,slots:[1]},{...d,slip:true},
        {...d,print:[1,2,3]},{...d,level:4,done:true,slots:[1,1,1],print:[1,1,1]},
        {...d,level:3,editing:true},{...d,level:3,slots:[0,undefined,1]},
        {...d,level:4,done:true,slots:[3,2,1],print:[1,2,3]}].every(x=>!Q.goodLgn(x))
    }""")
    assert p.evaluate("""()=>{
       const el=paper.querySelector('[data-act=lgnPull]');
       const before=JSON.stringify(S.tasks.lgn);
       go('lgnHome');el.click();
       return before===JSON.stringify(S.tasks.lgn)&&checkState(S)
    }""")


def with_settings(p,size=1,classic=False):
    p.evaluate("""([size,classic])=>{
      S.size=size;S.quiet=true;S.river.mode=classic?'classic':'story';
      Object.assign(S.river.flags,{free:true,pc:true,fullWeb:classic});
      QCWorld.web('camera')
    }""",[size,classic])


def privacy(t):
    p=t.p
    finish(t)
    saved=stamp(p)
    route(t,'lgnAsk')
    tap(p,'visit:lgn')
    scene(p,'sunporch')
    shot(p,'returned')
    spot(p,'host')
    p.locator('#rvPanel [data-w="reply:lgn"]').wait_for()
    assert '窗边的座' in p.inner_text('#rvPanel')
    tap(p,'reply:lgn')
    p.locator('#r-lgnAsk-1 .lgn-letter:visible').wait_for()
    message=p.inner_text('#r-lgnAsk-1 .lgn-letter')
    assert '窗边的座' in message and '小凳' in message and '按快门' not in message
    assert stamp(p)==saved
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    route(t,'lgnDesk')
    assert not p.locator('.lgn,[data-act^=lgn]').count() and not stamp(p)
    route(t,'lgnAsk-1')
    assert not p.locator('.lgn-letter').count()
    t.cmd('exitGuest')
    assert stamp(p)==saved
    t.url('u.wind/me')
    t.cmd('denMode','replay')
    t.cmd('denRun','lgn')
    assert not stamp(p)
    t.cmd('lgnPull',1)
    t.cmd('denExit')
    assert stamp(p)==saved
    assert p.evaluate("checkState(S)")


def porch(t):
    p=t.p
    route(t,'lgnAsk')
    tap(p,'visit:lgn')
    scene(p,'sunporch')
    shot(p,'sunporch')
    spot(p,'host')
    tap(p,'page:lgnHome')
    t.route('lgnHome')
    assert not state(p)
    route(t,'lgnAsk')
    tap(p,'visit:lgn')
    scene(p,'sunporch')
    spot(p,'slats')
    tap(p,'lgnSlats')
    shot(p,'shutter')
    snap=lambda:p.evaluate("QCWorld.stillFrame('sunporch').toDataURL()")
    shade=snap()
    spot(p,'slats')
    tap(p,'lgnSlats')
    assert snap()!=shade
    before=snap()
    spot(p,'plane')
    tap(p,'lgnFly:near')
    assert snap()!=before
    near=snap()
    spot(p,'plane')
    tap(p,'lgnFly:far')
    assert snap()!=near
    assert not state(p)
    spot(p,'lgn')
    tap(p,'game:lgn')
    t.route('lgnDesk')
    assert p.is_visible('#web.qb-on[data-bench=lgn] .qb-mat') and not state(p)
    shot(p,'bench')
    t.cmd('lgnPull',1)
    assert state(p)['index']==1 and p.evaluate("S.story.following?.includes('lgn')")
    tap(p,'visit:lgn')
    scene(p,'sunporch')
    spot(p,'exit')
    scene(p,'screen')


def bench(t):
    p=t.p
    for w,h,scale in [(1024,600,1),(1280,720,1.25),(1366,768,1),(320,675,2)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.evaluate("""scale=>{
          S.size=scale;S.tabs=[freshTab('lgnDesk')];S.active=0;render();
          QCWorld.web('lgnDesk',{bench:'lgn',fromScene:'sunporch'})
        }""",scale)
        def in_view():
            return p.evaluate("""()=>{
              const v=paper.getBoundingClientRect();
              return [...paper.querySelectorAll('.lgn-board canvas,.lgn-row button')].map(el=>{
                const b=el.getBoundingClientRect();
                return b.top>=v.top-1&&b.bottom<=v.bottom+1&&b.left>=v.left-1&&b.right<=v.right+1&&
                  el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))
              })
            }""")
        visible=in_view()
        assert len(visible)==5 and all(visible[:3 if w<500 else 5]),(w,h,visible)
        fits(p)
        if w>500:
            t.cmd('lgnFlip')
            assert all(in_view()),(w,h,in_view())
            t.cmd('lgnFlip')
        else:
            for turn in range(3):
                pull(t,3)
                t.cmd('lgnFlip')
                if turn==2:
                    t.cmd('lgnOpen')
                t.cmd('lgnPin')
                assert all(in_view()[:3]),(turn,in_view())
                assert p.evaluate("""paper.querySelector('.lgn h3').getBoundingClientRect().top>=
                     paper.querySelector('.qb-rail').getBoundingClientRect().bottom-1""")


def touch(t):
    p=t.p
    route(t,'lgnDesk')
    fits(p)
    shot(p,'mobile')
    def drag(a,b,cancel=False):
        slide(p,a,b,True,cancel)
    drag((320,90),(133,90),True)
    assert not state(p)
    for n in range(3):
        for _ in range(3):
            drag((325,103),(132,104))
        drag((232,105),(232,105))
        assert state(p)['back']
        if n==2:
            drag((55,82),(55,195))
            assert not state(p)['slip']
            drag((235,82),(234,195),True)
            assert not state(p)['slip']
            drag((235,82),(234,195))
            assert '阿公' in p.inner_text('.lgn-note')
            shot(p,'mobile-slip')
        p.locator('[data-act=lgnPin]').tap()
        assert state(p)['level']==n+1
    for x in (136,242,348):
        drag((240,122),(x,239))
        drag((324,110),(135,112))
    assert len(state(p)['slots'])==3
    before=state(p)['slots']
    drag((136,238),(346,238))
    assert state(p)['slots']==[before[2],before[1],before[0]]
    p.locator('[data-act=lgnHang]').tap()
    assert stamp(p)
    p.locator('.lgn-board canvas').tap()
    assert '鞋头' in p.inner_text('.lgn-note')
    fits(p)


def keyboard(t):
    p=t.p
    route(t,'lgnDesk')
    fits(p)
    shot(p,'big')
    board='.lgn-board canvas'
    for n in range(3):
        for _ in range(3):
            t.key(board,'ArrowRight')
        t.key(board,'Space')
        assert state(p)['back']
        if n==2:
            t.key(board,'ArrowDown')
            assert state(p)['slip']
        t.key(board,'Enter')
        assert state(p)['level']==n+1
        fits(p)
    for _ in range(3):
        t.key(board,'Space')
        t.key(board,'ArrowLeft')
    assert p.is_enabled('[data-act=lgnHang]')
    t.enter('lgnHang')
    assert stamp(p)
    t.key(board,'Space')
    assert '鞋头' in p.inner_text('.lgn-note')
    t.key(board,'Enter')
    assert '鞋头' not in p.inner_text('.lgn-note')
    fits(p)
    shot(p,'big-kept')


def album(t):
    p=t.p
    route(t,'sbtLine-3')
    t.link('lgnTimer','#r-sbtLine-3 ')
    t.route('lgnTimer')
    assert p.is_visible('.lgn-contact canvas')
    assert '四' in p.locator('.lgn-contact canvas').get_attribute('aria-label')
    route(t,'hutplane-6')
    t.link('lgnHome','#r-hutplane-6 ')
    t.route('lgnHome')
    assert p.is_visible('.lgn-contact canvas')
    assert '两个月亮' in p.locator('.lgn-contact canvas').get_attribute('aria-label')
    shot(p,'home')
    assert not state(p) and not stamp(p)
    route(t,'lgnDesk')
    old=p.locator('.lgn-board canvas').evaluate('el=>el.toDataURL()')
    slide(p,(325,108),(129,109))
    assert state(p)['index']==1
    for _ in range(6):
        slide(p,(325,108),(129,109))
    assert p.locator('.lgn-board canvas').evaluate('el=>el.toDataURL()')==old
    assert not stamp(p) and p.evaluate('checkState(S)')


CASES={'web':finish,'strict':strict,'privacy':privacy,'scene':porch,'touch':touch,'big':keyboard,'album':album,'bench':bench}

if __name__=='__main__':
    with browser_pool():
        for key in [k for k in sys.argv[1:] if not k.startswith('--')] or CASES:
            width,height,size={'big':(320,675,2),'touch':(390,844,1)}.get(key,(1366,768,1))
            with game(width,height,reduced_motion='reduce',is_mobile=width<600,has_touch=width<600) as page:
                page.set_default_timeout(6200)
                with_settings(page,size,key=='web')
                CASES[key](Player(page))
                print('lgn',key,'PASS',flush=True)
