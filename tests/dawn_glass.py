"""报亭公示窗。临时离线浏览器，沿用正式封版、来信和夹页入口。"""
import json
import sys
import traceback
from play import Player, game, browser_pool
from desk import backup, put
from refit_ending import old_copy, point, sweep
from river import tap, spot, scene

VIEW = '#rvPanel .kgLook'
ART = VIEW+' canvas'
WORDS = '#rvPanel .kgWords'
PANEL = '#rvPanel'
SNAPSHOT = 'JSON.stringify([S.ending,S.mail,S.read,S.clues,S.story,S.tasks,S.river.flags,S.side,before])'


def release(p, branch, left=False):
    t=Player(p)
    old_copy(t, False)
    if left:
        copy=json.loads(backup(t))
        copy['desk']['side']='L'
        put(p,json.dumps(copy).encode())
        t.cmd('loadOK')
        t.route('release')
    t.enter('public',branch[0])
    t.enter('envelope',branch[1])
    t.enter('preview')
    t.enter('seal')
    scene(p,'finale')
    for _ in range(3):
        tap(p,'stillFrame')
    t.route('correction')
    assert p.evaluate('S.ending') == branch
    assert p.evaluate('checkState(S) && !S.tasks.dawn && !S.tasks.edition')
    return t


def dawn(t):
    t.enter('mail',t.p.evaluate('S.ending'))
    t.enter('close')
    t.enter('dawnRead')
    t.enter('edOpen')


def visit(t, branch):
    p=t.p
    if p.locator('[data-w="walk:kiosk"]:visible').count():
        tap(p,'walk:kiosk')
    else:
        p.evaluate("QCWorld.enter('kiosk')")
    scene(p,'kiosk')
    spot(p,'paper')
    p.locator('#rvPanel [data-w="page:correction"]').wait_for()
    for k in ('seek:vendor','walk:press'):
        assert p.locator('#rvPanel [data-w="'+k+'"]').is_visible(),k
    if branch.startswith('c'):
        assert p.is_visible(ART),'公示窗仍只是短说明，没有可翻动的报纸'
        assert '勘误' in p.inner_text(PANEL)
        assert p.get_attribute('#rvPanel .kgDate','datetime') == ('2023-08-18' if branch=='cs' else '2024-08-16')
        assert ('清晨' if branch=='cs' else '傍晚') in p.inner_text('#rvPanel .kgDate')
    assert p.evaluate("checkState(S) && !S.guest")
    return p.evaluate(SNAPSHOT)


def frame(p):
    return p.locator(ART).evaluate("c=>c.toDataURL()")


def patch(p,x,y,r=10):
    # 从副本采样，不让 Chromium 在重复读像素时更换正在画的画布的渲染模式。
    return p.locator(ART).evaluate("""(c,[x,y,r])=>{
        const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
        ctx.drawImage(c,x-r,y-r,2*r,2*r,0,0,2*r,2*r);
        return Array.from(ctx.getImageData(0,0,2*r,2*r).data)
    }""",[x,y,r])


def read_paper(p):
    text=p.locator(VIEW).evaluate("""e=>e.getAttribute('aria-describedby').split(' ')
        .map(k=>document.getElementById(k).textContent).join(' ')""")
    assert 'B4-0816-07' in text and '原启事寻找的是拍摄者' in text
    return text


def unchanged(p, snapshot):
    assert p.evaluate(SNAPSHOT)==snapshot
    assert p.evaluate('checkState(S)')


def fits(p):
    for key in (PANEL,'.rvBox','.rvBody',VIEW,ART,WORDS,'.rvButtons'):
        assert p.locator('#rvPanel '+key if key.startswith('.') else key).first.evaluate(
            "el=>el.clientWidth>0 && el.scrollWidth-el.clientWidth<2"),(p.viewport_size,key)


def step(p,n):
    assert p.get_attribute(VIEW,'data-step')==str(n)
    assert p.get_attribute(VIEW,'aria-label')
    assert p.locator(WORDS+'[role=status]').count()==1
    fits(p)
    return p.inner_text(WORDS)


def close(p):
    p.keyboard.press('Escape')
    assert not p.is_visible(PANEL)
    scene(p,'kiosk')


def cs(p):
    t=release(p,'cs')
    before=visit(t,'cs')
    assert '眼镜盒' in step(p,0)
    shut=frame(p)
    t.key(VIEW,'Enter')
    assert '拍' in step(p,1) and '折痕' in p.inner_text(WORDS)
    assert '找黄雨衣的姑娘' in read_paper(p)
    uncreased=frame(p)
    t.key(VIEW,'ArrowRight')
    assert '订书钉' in step(p,2)
    assert len({shut,uncreased,frame(p)})==3
    unchanged(p,before)
    t.key(VIEW,'ArrowLeft')
    assert frame(p)==uncreased
    t.key(VIEW,'Home')
    assert frame(p)==shut
    t.key(VIEW,'End')
    assert '订书钉' in step(p,2)
    close(p)
    spot(p,'paper')
    assert frame(p)==shut
    tap(p,'seek:vendor')
    tap(p,'seek:paper')
    assert frame(p)==shut
    tap(p,'page:correction')
    t.route('correction')
    tap(p,'walk:kiosk')
    scene(p,'kiosk')
    spot(p,'paper')
    tap(p,'walk:press')
    scene(p,'press')


def drawing(p, art, pin, left=False):
    t=release(p,'cs',left)
    dawn(t)
    t.enter('edWork',art)
    visit(t,'cs')
    t.key(VIEW,'End')
    assert '订书钉' in step(p,2),'只选了画，还没有钉在窗上'
    tap(p,'page:correction')
    t.enter('edWork',pin)
    before=visit(t,'cs')
    assert p.evaluate('S.tasks.edition')=={'branch':'cs','picture':art,'pin':pin}
    start=frame(p)
    y=25 if pin=='high' else 108
    tip=(365,y+30) if art=='tree' else (334 if left else 382,y+43)
    before_tip=patch(p,*tip)
    if art=='bench':
        # 红票画在指定那一端，投下的指影会抵达同一处。
        other_tip=patch(p,382 if left else 334,tip[1])
        red=lambda data: sum(data[i:i+3]==[250,62,39] for i in range(0,len(data),4))
        assert red(before_tip)>60 and red(other_tip)==0
    p.locator(VIEW).click()
    assert '拍' in step(p,1)
    p.locator(VIEW).click()
    text=step(p,2)
    assert ('树' in text and '红票' not in text) if art=='tree' else (('左' if left else '右') in text and '红票' in text),text
    assert ('凳' if pin=='high' else '蹲') in text,text
    assert '阿芳' not in p.inner_text(PANEL)
    end=frame(p)
    assert sum(a!=b for a,b in zip(before_tip,patch(p,*tip)))>130
    p.locator(VIEW).click()
    assert step(p,0) and frame(p)==start
    unchanged(p,before)
    p.reload()
    scene(p,'kiosk')
    spot(p,'paper')
    assert frame(p)==start
    t.key(VIEW,'End')
    assert frame(p)==end
    return end


def paper_bench(p):
    return drawing(p,'bench','low')


def paper_left(p):
    return drawing(p,'bench','high',True)


def paper_tree(p):
    return drawing(p,'tree','high')


def tree_low(p):
    return drawing(p,'tree','low')


def ch(p):
    t=release(p,'ch')
    before=visit(t,'ch')
    assert '2024' in p.inner_text(PANEL)
    assert '玻璃' in step(p,0)
    front=frame(p)
    a,b=point(p,ART,.88),point(p,ART,.18)
    p.mouse.move(*a)
    p.mouse.down()
    p.mouse.move(*point(p,ART,.55),steps=7)
    middle=frame(p)
    assert middle!=front
    p.mouse.move(*a,steps=7)
    p.mouse.up()
    assert frame(p)==front
    sweep(p,a,b)
    assert '2023' in step(p,1)
    assert '重印' in read_paper(p)
    assert len({front,middle,frame(p)})==3
    assert '阿芳' not in p.inner_text(PANEL) and '补条' not in p.inner_text(PANEL)
    unchanged(p,before)
    t.key(VIEW,'ArrowRight')
    assert frame(p)==front
    t.key(VIEW,'ArrowLeft')
    assert step(p,1)
    t.key(VIEW,'Space')
    assert frame(p)==front
    tap(p,'page:correction')
    dawn(t)
    for key in (0,1,2,3):
        t.enter('edWork',key)
    visit(t,'ch')
    t.key(VIEW,'Enter')
    later=p.locator('#rvPanel .kgLater')
    assert '20:41' in later.inner_text() and '阿芳' in later.inner_text()
    assert '窗框' in later.inner_text() and '原帖要找' not in later.inner_text()
    tap(p,'page:correction')
    t.enter('edWork','print')
    p.reload()
    t.route('correction')
    before=visit(t,'ch')
    assert frame(p)==front
    t.key(VIEW,'Enter')
    assert '原帖要找' in later.inner_text() and '拍照的人' in later.inner_text()
    assert p.evaluate("S.tasks.edition.printed && S.tasks.dawn==='ch'")
    unchanged(p,before)


def narrow(p, branch):
    t=release(p,branch)
    t.cmd('settings',area='#tray ')
    t.cmd('size',2)
    t.cmd('close')
    p.set_viewport_size({'width':320,'height':640})
    before=visit(t,branch)
    tab=p.locator(VIEW)
    front=frame(p)
    cdp=p.context.new_cdp_session(p)
    a,b=(.18,.87) if branch=='cs' else (.87,.18)
    board=p.locator(ART)
    board.scroll_into_view_if_needed()
    sweep(p,point(p,ART,a),point(p,ART,b),touch=cdp,cancel=True)
    assert frame(p)==front
    sweep(p,point(p,ART,a),point(p,ART,b),touch=cdp)
    assert step(p,1)
    if branch=='cs':
        tab.tap()
        assert step(p,2)
    assert frame(p)!=front
    tab.tap()
    assert step(p,0) and frame(p)==front
    p.set_viewport_size({'width':667,'height':375})
    tab.tap()
    assert step(p,1)
    unchanged(p,before)
    p.locator('#rvPanel .rvClose').tap()
    scene(p,'kiosk')


def narrow_cs(p):
    narrow(p,'cs')


def narrow_ch(p):
    narrow(p,'ch')


def movement(p):
    t=release(p,'ch')
    assert p.evaluate('QCWorld.still()')
    t.cmd('settings',area='#tray ')
    t.cmd('motion')
    t.cmd('close')
    assert not p.evaluate('QCWorld.still()')
    before=visit(t,'ch')
    front=frame(p)
    t.key(VIEW,'Enter')
    p.wait_for_timeout(130)
    mid=frame(p)
    p.wait_for_timeout(410)
    assert len({front,mid,frame(p)})==3
    t.key(VIEW,'Enter')
    close(p)
    spot(p,'paper')
    p.wait_for_timeout(510)
    assert front==frame(p)
    unchanged(p,before)


def no_edition(p,branch):
    t=release(p,branch)
    visit(t,branch)
    text=p.inner_text(PANEL)
    assert '江上天气' in text and '旧网摘' in text and '过江' in text
    assert not p.locator(VIEW).count()
    assert all(word not in text for word in ('勘误','阿芳','签收','自取','红票','眼镜盒'))
    tap(p,'seek:vendor')
    assert '天气' in p.inner_text(PANEL) or '雨伞' in p.inner_text(PANEL) or '卖伞' in p.inner_text(PANEL)
    tap(p,'page:correction')
    t.route('correction')
    assert p.evaluate('checkState(S)')


def xs(p):
    no_edition(p,'xs')


def xh(p):
    no_edition(p,'xh')


if __name__=='__main__':
    failed=[]
    pictures=set()
    with browser_pool():
        for case in (cs,ch,paper_bench,paper_left,paper_tree,tree_low,narrow_cs,narrow_ch,movement,xs,xh):
            if len(sys.argv)>1 and case.__name__ not in sys.argv[1:]:
                continue
            phone=case in (narrow_cs,narrow_ch)
            try:
                motion='no-preference' if case==movement else 'reduce'
                with game(1366,768,has_touch=phone,is_mobile=phone,reduced_motion=motion) as page:
                    page.set_default_timeout(7500)
                    img=case(page)
                    if img:
                        assert img not in pictures
                        pictures.add(img)
                print('GLASS PASS',case.__name__,flush=True)
            except Exception:
                traceback.print_exc()
                failed.append(case.__name__)
    if failed:
        raise AssertionError(failed)
