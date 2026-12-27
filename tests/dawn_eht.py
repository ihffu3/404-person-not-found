"""五分钟站。沿旧楼手动找回三条链接，拼街，开车。不读取解谜数据做选择。"""
import sys
from play import Player, browser_pool, game
from desk import backup, put

PLACES = ['wbkBox-5','wbkLamp-5','srfShoal-6']
ANSWERS = PLACES + ['ehtAsk-1']
TRACK = '#paper .eht-track'
ROOT = '#paper .eht-desk'


def go(t, id):
    t.url(t.p.evaluate('id=>address(id)',id))


def healthy(p):
    assert p.evaluate("checkState(S) && (!S.tasks.eht || Q.goodEht(S.tasks.eht))")
    assert p.evaluate("S.guest || !S.tasks.eht?.ticket?.length || Q.ehtPrint() instanceof HTMLCanvasElement")


def old(t):
    go(t,'wbkBox')
    t.route('wbkBox')
    t.link('ehtAsk')
    t.route('ehtAsk')
    t.link('ehtDesk')
    t.route('ehtDesk')
    p=t.p
    assert p.is_visible(TRACK)
    assert p.evaluate('!Q.ehtPrint() && !S.tasks.eht')
    t.cmd('ehtDial')
    healthy(p)
    assert p.evaluate("S.story.following.includes('eht')&&!S.tasks.eht.bits")
    assert not p.locator(ROOT+' [data-act=ehtTry]').count()


def addresses(t):
    p=t.p
    assert p.evaluate("""()=>['',null,{},'door/a','ringx','fold1','Door','ehtDesk'].every(s=>Q.ehtRoom.follow(s)===false)""")
    for i,path in enumerate(['door','ring','fold']):
        url='five.qc/'+path
        before=p.evaluate('S.tasks.eht?.bits||0')
        t.url(url)
        t.route(PLACES[i].split('-')[0])
        assert p.is_visible('#r-'+PLACES[i]+' .eht-trace')
        assert p.evaluate('S.tasks.eht?.bits||0')==before
        if i==2:
            t.enter('ehtTouch',2)
            t.url(url)
            assert p.evaluate('S.tasks.eht.bits')==before
            t.enter('ehtTouch',2)
        t.enter('ehtTouch',i)
        assert p.is_visible('.eht-path [data-go=ehtDesk]')
        t.url(url)
        t.route('ehtDesk')
        assert p.evaluate('S.tasks.eht.bits')==before | (1<<i)
        go(t,'ehtAsk')
        t.url(url)
        t.route('ehtDesk')
        assert p.evaluate('S.tasks.eht.bits')==before | (1<<i)
    assert p.evaluate("!S.tasks.eht.online && !Q.ehtPrint()")
    healthy(p)


def swipe(p, sel, x, y, u, v):
    canvas=p.locator(sel)
    canvas.scroll_into_view_if_needed()
    r=canvas.bounding_box()
    w,h=canvas.evaluate('c=>[c.width,c.height]')
    def at(xx,yy):return [r['x']+xx*r['width']/w,r['y']+yy*r['height']/h]
    if p.evaluate('navigator.maxTouchPoints'):
        client = p.context.new_cdp_session(p)
        for k in range(7):
            xx,yy=at(x+(u-x)*k/6,y+(v-y)*k/6)
            client.send('Input.dispatchTouchEvent',dict(type='touchMove' if k else 'touchStart',
                        touchPoints=[dict(x=xx,y=yy,id=1)]))
        client.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
        client.detach()
    else:
        p.mouse.move(*at(x,y))
        p.mouse.down()
        p.mouse.move(*at(u,v),steps=6)
        p.mouse.up()


def recover(t, which, through=False, scrub=False):
    p=t.p
    page,sub=PLACES[which],['ehtBack','ehtReel','ehtWide'][which]
    if through:
        t.link(sub,'.eht-ports ')
        t.route(sub)
        if p.evaluate("Q.compactReading()"):
            # 原楼不能藏在「另有链接」里，也不能让回现场的按钮抢掉主位。
            assert p.is_visible(f'.qr-action > .qr-next[data-go="{page}"]'),sub
        t.link(page)
    else:
        t.link(page,'.eht-edges ')
    t.route(page.split('-')[0])
    area='#r-'+page+' .eht-trace '
    path=area+'[data-go=ehtDesk]'
    assert not p.is_visible(path)
    before=p.evaluate("S.tasks.eht?.bits||0")
    for n in range(2 if which==2 else 1):
        if scrub:swipe(p,area+'canvas',53,28,132,28)
        else:t.enter('ehtTouch',which)
        if which==2 and not n:assert not p.is_visible(path)
    assert p.is_visible(path) and p.evaluate("S.tasks.eht?.bits||0")==before
    t.link('ehtDesk',area)
    t.route('ehtDesk')
    healthy(p)
    assert p.evaluate('S.tasks.eht.bits')==(before | (1 << which))
    assert p.evaluate("id=>Q.hasEcho(id)",page)
    assert not p.evaluate("Q.ehtPrint()||S.tasks.eht.online||Q.hasEcho('ehtAsk-1')")


def lights(t,route):
    p=t.p
    for i,j in enumerate(route):
        if i<5:
            assert p.is_disabled('[data-act=ehtSend]')
        t.enter('ehtLight',j)
        assert p.evaluate('S.tasks.eht.lamps')==route[:i+1]
    t.enter('ehtSend')
    healthy(p)
    assert p.evaluate('S.tasks.eht.ticket')==route
    assert p.evaluate("Q.ehtPrint().dataset.caption.includes('五分钟夜车票') && Q.hasEcho('ehtAsk-1')")


def join(t):
    p=t.p
    t.enter('ehtTry')
    assert '车' in p.inner_text('.eht-say')
    assert p.evaluate('!S.tasks.eht.online && !Q.ehtPrint()')
    # 银幕上的桥头有半边月亮。将最右的桥头放到左边，原先的两块顺着挪。
    t.enter('ehtSwap',1)
    t.enter('ehtSwap',0)
    t.enter('ehtTry')
    assert not p.evaluate('S.tasks.eht.online')
    # 门牌向下两格，胶圈向上两格，折纸向下一格。
    for act,i in [('Down',0),('Down',0),('Up',1),('Up',1),('Down',2)]:
        t.enter('eht'+act,i)
    t.enter('ehtTry')
    healthy(p)
    assert p.evaluate("S.tasks.eht.online && !Q.ehtPrint() && !Q.hasEcho('ehtAsk-1')")


def replies(t):
    p=t.p
    for id in ANSWERS:
        t.link(id,'.eht-letters ')
        t.route(id.split('-')[0])
        note='#r-'+id+' .eht-note'
        assert p.is_visible(note) and p.is_visible(note+' [data-go=ehtDesk]')
        assert p.evaluate("id=>Q.hasEcho(id)",id)
        t.cmd('back')
        t.route('ehtDesk')


def finish(t):
    old(t)
    recover(t,0,True)
    t.cmd('ehtDial')
    recover(t,1,True)
    t.p.reload()
    healthy(t.p)
    assert t.p.evaluate("S.tasks.eht.bits===3 && !Q.ehtPrint()")
    t.cmd('ehtDial')
    assert t.p.is_visible('.eht-ports [data-go=ehtWide]:focus')
    recover(t,2,True)
    join(t)
    t.cmd('ehtLight',0)
    t.cmd('ehtUndo')
    lights(t,[1,2,0,0,1])
    replies(t)
    t.p.reload()
    t.route('ehtDesk')
    healthy(t.p)


def compact(t):
    from reading import desk
    p=t.p
    desk(p)
    assert p.evaluate("Q.compactReading()")
    t.url('five.qc')
    t.route('ehtDesk')
    for i in range(3):
        t.cmd('ehtDial')
        recover(t,i,True)
    assert p.evaluate('S.tasks.eht.bits===7 && !Q.ehtPrint()')


def shape(t):
    p=t.p
    t.url('five.qc')
    t.route('ehtDesk')
    assert p.evaluate("!S.tasks.eht && !Q.ehtPrint() && Object.keys(Q.sites).length===7")
    t.key('[data-act=ehtDial]','Space')
    healthy(p)
    assert p.evaluate("""()=>{
      const d=S.tasks.eht, ok=Q.goodEht, altered=[
        {bits:1},{order:[2]},{bits:3,order:[0,0]},{bits:8},{order:'0'},{order:[null]},
        {freq:4},{freq:false},{freq:-1},{bits:1,order:[0],height:[2,1,4]},
        {height:[0,3,2.5]},{height:new Array(3)},{height:[4,3,2]},{online:true},
        {lamps:[2]},{ticket:[1]},{online:1},{other:false}
      ];
      return [null,0,'',false,[],{},...altered.map(a=>({...d,...a}))].every(x=>!ok(x))
    }""")
    before=p.evaluate("JSON.stringify(S.tasks.eht)")
    # 非工作台动作、伪造载入地址和重读不能接通。
    go(t,'wbkBox-5')
    t.enter('ehtTouch',0)
    t.enter('ehtTouch',0)
    assert not p.is_visible('.eht-path [data-go]')
    p.locator('.eht-path [data-go]').evaluate("n=>n.click()")
    t.route('wbkBox')
    t.url('five.qc')
    assert p.evaluate("JSON.stringify(S.tasks.eht)")==before
    assert not p.is_visible('[data-act=ehtTry]')
    assert p.evaluate("!Q.hasEcho('wbkBox-5') && !Q.ehtPrint()")
    healthy(p)


def via_old(t):
    p=t.p
    go(t,'srfShoal-6')
    t.enter('ehtTouch',2)
    t.enter('ehtTouch',2)
    t.link('ehtDesk','.eht-trace ')
    assert p.evaluate("S.tasks.eht.bits===4 && Q.hasEcho('srfShoal-6') && !Q.hasEcho('wbkBox-5')")
    recover(t,0)
    copy=backup(t)
    recover(t,1)
    put(p,copy)
    t.cmd('loadOK')
    t.route('ehtDesk')
    healthy(p)
    assert p.evaluate("S.tasks.eht.bits===5 && !Q.hasEcho('wbkLamp-5')&&!Q.ehtPrint()")
    recover(t,1)
    assert p.evaluate('S.tasks.eht.order')==[2,0,1]
    for act,id in [('Down',2),('Up',1),('Down',0),('Up',1),('Down',0)]:
        t.cmd('eht'+act,id)
    t.cmd('ehtTry')
    lights(t,[2,1,2,1,0])
    snap=lambda:p.evaluate('Q.ehtPrint().toDataURL()')
    original=snap()
    replies_before=p.evaluate("JSON.stringify(S.tasks.echo)")
    t.cmd('ehtAgain')
    t.cmd('ehtLight',2)
    p.reload()
    healthy(p)
    assert snap()==original
    t.cmd('ehtCancel')
    assert snap()==original
    t.cmd('ehtAgain')
    lights(t,[0,0,1,1,2])
    assert original!=snap()
    t.enter('ehtTicket')
    assert '夜车票' in p.locator(TRACK).get_attribute('aria-label')
    t.enter('ehtTicket')
    t.enter('ehtRun')
    assert p.evaluate("JSON.stringify(S.tasks.echo)")==replies_before
    assert p.evaluate("""()=>{
      const d=S.tasks.eht;
      const overrides=[{order:[0,0,1]},{order:[2,1,0]},{height:[2,1,5]},
        {height:[0,0,0]},{bits:5},{ticket:[0]},{ticket:[1,1,0,0,5]},
        {ticket:[0,0,0,0,0,0]},{lamps:new Array(2)},{online:false}];
      return overrides.every(v=>!Q.goodEht({...d,...v}))
    }""")


def screen_fits(p,selector):
    assert p.evaluate("""selector=>{
      const table=[paper,...paper.querySelectorAll(selector)];
      return table.length>1&&table.every(n=>n.scrollWidth<=n.clientWidth+2)
    }""",selector),selector


def mobile(t):
    p=t.p
    t.cmd('settings',area='#tray ')
    t.cmd('size',2)
    t.cmd('close')
    p.set_viewport_size({'width':320,'height':675})
    t.url('five.qc')
    tap=lambda sel:p.locator(sel).first.tap()
    tap('[data-act=ehtDial]')
    def fits():
        screen_fits(p,'.eht-desk,.eht-rails,.eht-edges,.eht-ports,.eht-line,.eht-letters')
    fits()
    for i,id in enumerate(PLACES):
        tap('.eht-edges [data-go="'+id+'"]')
        screen_fits(p,'.eht-trace')
        tap('[data-act=ehtTouch]')
        if i==2:tap('[data-act=ehtTouch]')
        screen_fits(p,'.eht-trace')
        tap('.eht-path [data-go=ehtDesk]')
        fits()
    join(t)
    fits()
    for i in [2,1,2,0,1]:tap('[data-act=ehtLight][data-val="'+str(i)+'"]')
    tap('[data-act=ehtSend]')
    tap('[data-act=ehtTicket]')
    fits()
    healthy(p)
    assert p.evaluate("Q.ehtPrint().dataset.caption.includes('屋顶、窗口、屋顶、店门、窗口')")


def drag(t):
    p=t.p
    old(t)
    for i in (1,0,2):recover(t,i,scrub=True)
    swipe(p,TRACK,90,90,380,90)
    swipe(p,TRACK,90,76,90,89)
    swipe(p,TRACK,224,60,224,86)
    swipe(p,TRACK,358,94,358,68)
    t.cmd('ehtTry')
    healthy(p)
    assert p.evaluate("S.tasks.eht.online && !Q.ehtPrint()")
    p.locator(TRACK).click(position={'x':2,'y':2})
    assert p.evaluate('!S.tasks.eht.lamps.length')
    for x,y in [(55,103),(140,60),(225,36),(310,103),(395,89)]:
        r=p.locator(TRACK).bounding_box()
        p.mouse.click(r['x']+x*r['width']/450,r['y']+y*r['height']/168)
    t.cmd('ehtSend')
    assert p.evaluate('S.tasks.eht.ticket')==[0,1,2,0,0]
    t.cmd('ehtRun')
    t.link('ehtAsk-1','.eht-letters ')
    assert p.is_visible('#r-ehtAsk-1 .eht-note')


def guest(t):
    p=t.p
    street="QCWorld.stillFrame('signalroom',undefined,'night').toDataURL()"
    initial=p.evaluate(street)
    finish(t)
    assert initial!=p.evaluate(street)
    before=p.evaluate('JSON.stringify(S.tasks.eht)')
    go(t,'correction')
    t.cmd('guestSearch')
    for id in ['ehtDesk',*ANSWERS]:
        go(t,id)
        assert not p.locator('.eht-desk,.eht-note,.eht-path,.eht-trace,[data-act^=eht]').count()
        assert p.evaluate('S.guest && !Q.ehtPrint()')
    assert p.evaluate('JSON.stringify(S.tasks.eht)')==before
    assert p.evaluate(street)==initial
    assert p.evaluate("['door','ring','fold'].every(s=>Q.ehtRoom.follow(s)===false)")


def touch_drag(t):
    t.p.set_viewport_size({'width':390,'height':780})
    drag(t)


def practice(t):
    p=t.p
    for word in ['第八个网站','五分钟站','修复旧站']:
        t.find(word)
        assert p.evaluate("['ehtAsk','ehtDesk'].includes(here().id) && !S.tasks.eht")
    finish(t)
    keep=p.evaluate("Q.ehtPrint().toDataURL()")
    t.url('u.wind/me')
    t.cmd('denMode','replay')
    t.cmd('denRun','eht')
    t.route('ehtDesk')
    assert p.evaluate("Q.practicing() && !S.tasks.eht && !Q.ehtPrint() && !Q.ehtRoom.follow('door')")
    t.cmd('ehtDial')
    for i in [0,1,2]:recover(t,i)
    join(t)
    lights(t,[0,1,2,0,2])
    assert keep!=p.evaluate("Q.ehtPrint().toDataURL()")
    t.cmd('denExit')
    t.route('den')
    assert keep==p.evaluate("Q.ehtPrint().toDataURL()")
    p.reload()
    assert keep==p.evaluate("Q.ehtPrint().toDataURL()")
    healthy(p)


def ride(t):
    from river import scene,spot,tap
    p=t.p
    finish(t)
    before=p.evaluate("JSON.stringify(S.tasks.eht)")
    t.enter('ehtRun')
    for i,name in enumerate(['食堂','修车摊','雨棚','夜校','坡顶']):
        assert name in p.inner_text('.eht-say')
        if i<4:t.enter('ehtNext')
    t.key('[data-act=ehtPrev]','Space')
    assert '夜校' in p.inner_text('.eht-say')
    t.enter('ehtOff')
    assert p.evaluate("JSON.stringify(S.tasks.eht)")==before
    go(t,'ehtAsk')
    tap(p,'visit:eht')
    scene(p,'signalroom')
    spot(p,'wall')
    assert p.locator('#rvPanel .eht-slip canvas').evaluate('c=>c.toDataURL()===Q.ehtPrint().toDataURL()')
    tap(p,'reply:eht')
    assert p.is_visible('#r-ehtAsk-1 .eht-note')
    healthy(p)


def room(t):
    from river import scene,spot,tap
    p=t.p
    go(t,'ehtAsk')
    tap(p,'visit:eht');scene(p,'signalroom')
    p.keyboard.press('e')
    p.locator('#rvPanel [data-w="game:eht"]').wait_for()
    p.keyboard.press('Escape')
    scene(p,'signalroom')
    palette=lambda:p.evaluate("QCWorld.stillFrame('signalroom').toDataURL()")
    images=[palette()]
    for i in [1,2,0]:
        spot(p,'lens')
        tap(p,'ehtLens')
        assert p.evaluate("QCWorld.flags().ehtLens")==i
        images.append(palette())
    assert len(set(images))==3 and images[0]==images[3]
    assert p.evaluate("!Q.ehtPrint() && !S.tasks.eht")
    spot(p,'eht');tap(p,'game:eht')
    assert p.is_visible('#web.qb-on[data-bench=eht] .qb-mat')
    t.cmd('ehtDial')
    recover(t,0)
    assert p.is_visible('#web.qb-on[data-bench=eht] .qb-mat')
    t.world('visit:eht')
    scene(p,'signalroom')
    spot(p,'exit');scene(p,'studio')
    healthy(p)


if __name__=='__main__':
    with browser_pool():
        for name in sys.argv[1:] or ['finish','compact','shape','via_old','mobile','drag','touch_drag','guest','room','addresses','ride','practice']:
            touch=name in ('mobile','touch_drag')
            with game(pure=name in ['shape','via_old','mobile','guest'],has_touch=touch,is_mobile=touch,
                      reduced_motion='no-preference' if name=='drag' else 'reduce') as p:
                p.set_default_timeout(5500)
                globals()[name](Player(p))
                print('EHT PASS',name,flush=True)
