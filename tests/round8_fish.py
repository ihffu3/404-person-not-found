"""小鱼干爸的橡皮和识字卡，触摸、鼠标和按键可混用。"""
import sys
from play import Player, game, browser_pool
from dawn_press import visit
from refit_ticket import fits


def center(el,x=.5,y=.5):
    b=el.bounding_box()
    return b['x']+x*b['width'],b['y']+y*b['height']


def drag(p,start,end,cancel=False,during=None):
    touch=p.viewport_size['width']<600
    session=p.context.new_cdp_session(p) if touch else None
    try:
        for i in range(12):
            x,y=[a+(b-a)*i/11 for a,b in zip(start,end)]
            assert 0<=x<p.viewport_size['width'] and 0<=y<p.viewport_size['height']
            if touch:
                session.send('Input.dispatchTouchEvent',dict(type='touchMove' if i else 'touchStart',touchPoints=[dict(id=1,x=x,y=y)]))
            else:
                p.mouse.move(x,y)
                if i==0:p.mouse.down()
            if during and i==10:during()
        if touch:session.send('Input.dispatchTouchEvent',dict(type='touchCancel' if cancel else 'touchEnd',touchPoints=[]))
        else:p.mouse.up()
    finally:
        if session:session.detach()


def mat(t):
    p=t.p
    visit(t,'rodMat')
    canvas=p.locator('[data-rod-mat]')
    canvas.evaluate('el=>el.scrollIntoView({block:"center"})')
    position=lambda x,y:center(canvas,x/296,y/94)
    before=canvas.evaluate('c=>c.toDataURL()')
    start=position(199,38)
    end=position(133,68)
    def check():
        assert not p.evaluate('S.tasks.rod.measured')
        assert canvas.evaluate('c=>c.toDataURL()')!=before,'橡皮要跟手'
    if p.viewport_size['width']<600:
        drag(p,start,end,True,during=check)
        assert not p.evaluate('S.tasks.rod.measured') and before==canvas.evaluate('c=>c.toDataURL()')
    drag(p,start,position(251,76))
    assert not p.evaluate('S.tasks.rod.measured'),'不靠近黑线就松手，应当放回原处'
    drag(p,start,end,during=check)
    assert p.evaluate('S.tasks.rod.measured && checkState(S)')
    assert '两头刚刚好' in p.inner_text('.rod-mat')
    p.reload()
    assert p.evaluate('S.tasks.rod.measured')
    t.enter('rodMeasure')
    assert before==canvas.evaluate('c=>c.toDataURL()')
    fits(p,'#paper')


def cards(t):
    p=t.p
    visit(t,'rodPond')
    t.cmd('rodSpot',1)
    t.enter('rodAct');t.enter('rodStep');t.enter('rodAct');t.enter('rodAct')
    t.link('rodBook','.rod-access ')
    slot=p.locator('.rod-quiz .rod-grid').last
    el=lambda i:p.locator('[data-act=rodJoin][data-val="'+str(i)+'"]')
    slot.evaluate('el=>el.scrollIntoView({block:"center"})')
    def same():
        assert p.evaluate("checkState(S)&&!S.tasks.rod.cards.length && S.tasks.rod.loose.join()==='1'")
    same()
    dst=center(slot)
    row=[el(k).bounding_box() for k in range(3)]
    assert max(box['y'] for box in row)-min(box['y'] for box in row)<2
    assert all(box['height']>=42 and box['width']>=42 for box in row)
    if p.viewport_size['width']<600:
        drag(p,center(el(1)),dst,True)
        same()
    drag(p,center(el(1)),center(slot,-.55,.5))
    same()
    drag(p,center(el(0)),dst)
    same()
    assert '换一张' in p.inner_text('#rodHint')
    slot.evaluate('el=>el.scrollIntoView({block:"center"})')
    def check():
        same()
        assert slot.evaluate("e=>e.classList.contains('rod-over')")
    drag(p,center(el(1)),center(slot),during=check)
    assert p.evaluate("S.tasks.rod.cards.join()==='1'&&!S.tasks.rod.loose.length&&checkState(S)")
    assert '鲤鱼' in p.inner_text('.rod-cards')
    p.reload()
    assert p.evaluate("S.tasks.rod.cards.join()==='1'&&!S.tasks.rod.loose.length")
    fits(p,'#paper')


if __name__=='__main__':
    cases={'desk':(1366,768,mat),'phone':(390,844,mat),'tiny':(320,675,mat),
           'word':(1366,768,cards),'finger':(390,844,cards),'big':(320,675,cards)}
    with browser_pool():
        for name in sys.argv[1:] or cases:
            w,h,fn=cases[name]
            with game(w,h,has_touch=w<600,is_mobile=w<600,reduced_motion='reduce') as p:
                if w==320:p.evaluate('S.size=2;refresh()')
                fn(Player(p))
            print(name,'PASS',flush=True)
