"""午夜维修站。仅访问游戏内的双窗机，离线临时 Edge 浏览器。"""
import sys
from play import Player,game,browser_pool
from river import scene,spot,tap


PORTS=('blbBorrow-5','dkpMove-3','mdrAsk-1')


def route(t,key):
    t.url(t.p.evaluate('key=>address(key)',key))


def old_letter(t):
    p=t.p
    route(t,'blbBorrow-5')
    assert p.locator('#r-blbBorrow-5 [data-go=mdrLamp]').count()==1,'借台灯的旧楼还没有通往夜修铺的入口'
    t.link('mdrLamp','#r-blbBorrow-5 ')
    t.link('mdrGlass')
    t.link('mdrAsk')
    t.link('mdrDesk')
    t.route('mdrDesk')
    assert not p.evaluate('S.tasks.mdr||Q.mdrPrint()')
    assert not p.evaluate('ids=>ids.some(Q.hasEcho)',list(PORTS))
    assert p.is_visible('.mdr [data-act=mdrPick]')


def entry(t):
    p=t.p
    old_letter(t)
    t.enter('mdrPick',0)
    assert p.evaluate("S.tasks.mdr.pick===0&&Q.goodMdr(S.tasks.mdr)&&checkState(S)")
    p.reload()
    assert p.evaluate("S.tasks.mdr.pick===0&&checkState(unpack(JSON.stringify(S)))")


def check(t,step):
    p=t.p
    assert p.evaluate("S.tasks.mdr.step")==step
    assert p.evaluate('Q.goodMdr(S.tasks.mdr)&&checkState(S)&&checkState(unpack(JSON.stringify(S)))')
    assert p.evaluate('ids=>ids.filter(id=>Q.hasEcho(id))',list(PORTS))==list(PORTS[:max(step-1,0)])
    assert p.evaluate('!!Q.mdrPrint()')==(step==4)


def read_note(t,index,words):
    k=PORTS[index]
    t.link(k,'.mdr-links ')
    scope='#r-'+k+' .mdr-note'
    assert t.p.locator(scope).count()==1 and words in t.p.inner_text(scope)
    assert t.p.locator(scope+' canvas').count()==1
    t.link('mdrDesk',scope+' ')
    t.route('mdrDesk')


def insert(t):
    c=t.cmd
    # 中排的第 2、3 孔与灯片 1 一致。其余两块反过来，亮点和孔才能一一对齐。
    for chip,row,turn in [(0,1,False),(2,0,True),(1,2,True)]:
        c('mdrPick',chip)
        if turn:
            c('mdrTurn')
        c('mdrSlot',row)
    c('mdrPower')
    check(t,1)


def finish(t):
    p,c=t.p,t.cmd
    old_letter(t)
    c('mdrPick',0)
    c('mdrSlot',0)
    c('mdrPower')
    assert '没对齐' in p.inner_text('.mdr-msg')
    check(t,0)
    p.reload()
    assert p.evaluate('S.tasks.mdr.slots[0]===0')
    insert(t)
    c('mdrGive')
    assert '片尾' in p.inner_text('.mdr-msg')
    for i in range(3):
        c('mdrWind',1)
    c('mdrGive')
    assert '空格帽' in p.inner_text('.mdr-msg') and '红' in p.inner_text('.mdr-msg')
    check(t,1)
    c('mdrFile',1)
    c('mdrWind',1)
    p.reload()
    assert p.evaluate('S.tasks.mdr.reels.join()==="3,1"')
    c('mdrWind',1)
    c('mdrWind',1)
    c('mdrGive')
    check(t,2)
    read_note(t,0,'红')
    c('mdrGive')
    check(t,3)
    read_note(t,1,'白扣')
    c('mdrJoin')
    assert '错' in p.inner_text('.mdr-msg')
    c('mdrMove',1)
    p.reload()
    assert p.evaluate('S.tasks.mdr.shift===-1')
    c('mdrMove',1)
    c('mdrRun')
    assert '一站' in p.inner_text('.mdr-msg')
    check(t,3)
    c('mdrStop',0)
    c('mdrRun')
    check(t,4)
    thumb=lambda:p.evaluate('Q.mdrPrint().toDataURL()')
    first=thumb()
    c('mdrStop',2)
    c('mdrRun')
    p.reload()
    check(t,4)
    assert thumb()!=first and p.evaluate("Q.mdrPrint().dataset.caption.includes('夜校')")
    read_note(t,2,'筷子')
    assert p.evaluate('S.tasks.mdr.first===0&&S.tasks.mdr.stop===2')
    t.url('u.wind/me')
    c('denPut','mdr')
    assert p.evaluate('S.tasks.den.row.includes("mdr")')


def private(t):
    frame=lambda:t.p.evaluate("QCWorld.stillFrame('worklight',[],'night').toDataURL()")
    shop=frame()
    finish(t)
    p=t.p
    mine=p.evaluate('Q.mdrPrint().toDataURL()')
    assert shop!=frame()
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    route(t,'mdrDesk')
    assert not p.locator('.mdr,[data-act^=mdr]').count() and not p.evaluate('Q.mdrPrint()')
    assert frame()==shop
    for key in PORTS:
        route(t,key)
        assert not p.locator('.mdr-note').count()
    t.cmd('exitGuest')
    t.url('u.wind/me')
    t.cmd('denMode','replay')
    t.cmd('denRun','mdr')
    t.cmd('mdrPick',2)
    assert p.evaluate('S.tasks.mdr.pick===2&&!Q.mdrPrint()')
    t.cmd('denExit')
    p.reload()
    assert p.evaluate('Q.mdrPrint().toDataURL()')==mine


def strict(t):
    p=t.p
    for word in ['午夜维修站','修旧电脑','双窗机','南门夜修铺']:
        t.find(word)
        t.route('mdrDesk')
    assert not p.evaluate('S.tasks.mdr')
    t.cmd('mdrSlot',1)
    t.cmd('mdrTurn')
    t.cmd('mdrPower')
    assert not p.evaluate('S.tasks.mdr')
    t.cmd('mdrPick',2)
    t.cmd('mdrTurn')
    assert p.evaluate("""()=>{
      const d=S.tasks.mdr;
      return Q.goodMdr(d)&&[null,{},false,[],5,'1',{...d,pick:-1},{...d,extra:1},
        {...d,pick:'2'},{...d,step:1},{...d,first:0},{...d,lights:1},{...d,stop:0},
        {...d,flip:-1},{...d,flip:8},{...d,film:1},{...d,reels:[0,3]},
        {...d,slots:[0,1]},{...d,slots:[0,-1,0]},{...d,slots:[-1,1,3]},
        {...d,slots:Object.assign([-1,-1,-1],{bad:1})},{...d,slots:new Array(3)}]
       .every(x=>!Q.goodMdr(x))
    }""")
    assert p.evaluate("""()=>{
      const el=paper.querySelector('[data-act=mdrPick]'),before=JSON.stringify(S.tasks.mdr);
      go('mdrGlass');el.click();
      return JSON.stringify(S.tasks.mdr)===before&&checkState(S)
    }""")


def keyboard(t):
    p=t.p
    route(t,'dkpMove-3')
    t.link('mdrName','#r-dkpMove-3 ')
    t.link('mdrBench')
    t.link('mdrAsk')
    t.link('mdrDesk')
    assert '亮点' in p.locator('[data-act=mdrPick]').first.get_attribute('aria-label')
    k=p.keyboard.press
    p.locator('.mdr canvas').focus()
    for key in ['1','ArrowDown','Enter','3','Space','ArrowUp','Enter','2','Space','ArrowUp','Enter']:
        k(key)
    assert p.evaluate('S.tasks.mdr.slots.join()==="2,0,1"')
    k('Enter')
    check(t,1)
    k('2')
    for step in [2,3]:
        for i in range(3):
            k('ArrowRight')
        k('Enter')
        check(t,step)
    k('ArrowRight')
    k('ArrowRight')
    k('2')
    k('Enter')
    check(t,4)
    pic=p.evaluate('Q.mdrPrint().toDataURL()')
    view=lambda:p.evaluate("QCWorld.stillFrame('worklight').toDataURL()")
    glass=view()
    k('1')
    assert p.evaluate('Q.mdrPrint().toDataURL()')!=pic
    assert glass!=view(),'小车的灯没有映上修理铺的玻璃'
    k('1')
    assert p.evaluate('Q.mdrPrint().toDataURL()')==pic
    assert glass==view()
    assert p.evaluate("""()=>{
      const d=S.tasks.mdr;
      return [{...d,stop:-1},{...d,first:-1},{...d,lights:32},{...d,shift:2},{...d,reels:[2,3]},
         {...d,slots:[-1,0,1]},{...d,flip:0},{...d,step:3},{...d,film:1}]
       .every(x=>!Q.goodMdr(x)&&!checkState({...S,tasks:{...S.tasks,mdr:x}}))
    }""")


def gesture(p,touch=False):
    machine=p.locator('.mdr canvas')
    session=p.context.new_cdp_session(p) if touch else None
    def move(x,y,u=None,v=None,cancel=False):
        machine.scroll_into_view_if_needed()
        rect=machine.bounding_box()
        def pos(a,b):
            return rect['x']+a*rect['width']/480,rect['y']+b*rect['height']/270
        X,Y=pos(x,y)
        if u is None:
            if touch:
                p.touchscreen.tap(X,Y)
            else:
                p.mouse.click(X,Y)
            return
        U,V=pos(u,v)
        if not touch:
            p.mouse.move(X,Y)
            p.mouse.down()
            p.mouse.move(U,V,steps=7)
            p.mouse.up()
        else:
            for i in range(8):
                session.send('Input.dispatchTouchEvent',dict(type='touchMove' if i else 'touchStart',
                  touchPoints=[dict(x=X+(U-X)*i/7,y=Y+(V-Y)*i/7,id=1)]))
            session.send('Input.dispatchTouchEvent',dict(type='touchCancel' if cancel else 'touchEnd',touchPoints=[]))
    return move


def fit(p):
    assert p.evaluate("""()=>[paper,document.querySelector('.mdr'),...document.querySelectorAll('.mdr-row')].every(el=>el.scrollWidth<=el.clientWidth+1)""")


def physical(t,touch=False):
    p=t.p
    route(t,'mdrDesk')
    fit(p)
    drag=gesture(p,touch)
    if touch:
        assert p.evaluate("""()=>[...document.querySelectorAll('.mdr-row')].every(el=>
            new Set([...el.children].map(btn=>btn.offsetTop)).size===1)"""),'灯片需要排在同一行'
        drag(82,64,320,130,True)
        assert not p.evaluate('S.tasks.mdr')
    drag(83,64,315,130)
    assert p.evaluate('S.tasks.mdr?.slots[1]===0'),'把第一块拖进中排'
    drag(83,130,320,196)
    assert '翻' in p.inner_text('.mdr-msg')
    drag(319,196)
    drag(83,196,340,64)
    drag(316,64)
    assert '开机' in p.inner_text('.mdr-msg')
    drag(396,244)
    check(t,1)
    fit(p)
    drag(244,30)
    drag(64,235,281,235)
    assert p.evaluate('S.tasks.mdr.reels[1]===3')
    drag(92,156,411,159)
    check(t,2)
    drag(282,235)
    drag(413,166)
    check(t,3)
    fit(p)
    drag(135,163,221,163)
    assert p.evaluate('!S.tasks.mdr.shift')
    t.cmd('mdrStop',2)
    t.cmd('mdrRun')
    check(t,4)
    fit(p)
    if not touch:
        # 发车时切进设置，返回仍应看得到到站的车。
        t.cmd('mdrRun')
        t.cmd('settings',area='#tray ')
        p.evaluate('()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))')
        t.cmd('close')
        assert p.evaluate("Q.mdrPrint().toDataURL()===document.querySelector('.mdr canvas').toDataURL()")
    stamp=p.evaluate('Q.mdrPrint().toDataURL()')
    drag(238,32)
    personal=p.evaluate('Q.mdrPrint().toDataURL()')
    assert stamp!=personal
    p.reload()
    assert p.evaluate('Q.mdrPrint().toDataURL()')==personal


def small(t):
    t.p.evaluate("S.size=2;S.quiet=true;refresh()")
    physical(t,True)


def quiet(t):
    """片尾能独立拨弄。减动效下仍有明确反馈，不替玩家递出文件。"""
    p=t.p
    route(t,'mdrDesk')
    assert p.evaluate('QCWorld.still()')
    insert(t)
    move=gesture(p)
    move(282,235)
    before=p.evaluate('S.tasks.mdr')
    move(188,154)
    assert '粉笔' in p.inner_text('.mdr-msg')
    assert before==p.evaluate('S.tasks.mdr')
    t.cmd('mdrFile',1)
    move(282,235)
    before=p.evaluate('S.tasks.mdr')
    t.enter('mdrWind',1)
    assert '绳' in p.inner_text('.mdr-msg')
    assert before==p.evaluate('S.tasks.mdr')
    check(t,1)
    t.cmd('mdrGive')
    t.cmd('mdrGive')
    t.cmd('mdrMove',1)
    t.cmd('mdrMove',1)
    snapshots=[]
    for station in range(3):
        t.cmd('mdrStop',station)
        t.cmd('mdrRun')
        check(t,4)
        snapshots.append(p.evaluate("""()=>{
          const c=QCWorld.paperCanvas(480,213);
          c.getContext('2d').drawImage(Q.mdrPrint(),0,0);
          return c.toDataURL()
        }"""))
        assert p.evaluate("Q.mdrPrint().toDataURL()===document.querySelector('.mdr canvas').toDataURL()")
        t.cmd('mdrRun')
        assert ['筷子','门','黑板'][station] in p.inner_text('.mdr-msg')
    assert len(set(snapshots))==3


def counter(t):
    p=t.p
    route(t,'mdrAsk')
    tap(p,'visit:mdr')
    scene(p,'worklight')
    frame=lambda:p.evaluate("QCWorld.stillFrame('worklight').toDataURL()")
    for key,act in [('toy','mdrSlide'),('shade','mdrLight')]:
        before=frame()
        spot(p,key)
        tap(p,act)
        assert before!=frame() and not p.evaluate('S.tasks.mdr')
    spot(p,'mdr')
    tap(p,'game:mdr')
    tap(p,'visit:mdr')
    scene(p,'worklight')
    assert p.evaluate("""()=>{
      const image=still=>{
        const c=QCWorld.paperCanvas().getContext('2d');
        QCWorld.scenery.worklight.paint(c,{...QCWorld.env(),still,t:0,elapsed:0,layer:'back'});
        return c.getImageData(305,118,87,40).data.join()
      };
      return image(false)===image(true)
    }"""),'回店时小车应留在上次推到的位置'
    p.reload()
    scene(p,'worklight')
    assert p.evaluate('S.river.flags.mdrCart===1&&S.river.flags.mdrDim&&checkState(S)')
    spot(p,'mdr')
    tap(p,'game:mdr')
    t.route('mdrDesk')
    assert p.is_visible('#web.qb-on .mdr') and not p.evaluate('S.tasks.mdr')
    t.enter('mdrPick',1)
    assert p.evaluate("S.tasks.mdr.pick===1&&S.story.following?.includes('mdr')")
    tap(p,'visit:mdr')
    scene(p,'worklight')
    spot(p,'exit')
    scene(p,'market')


def compact(t):
    p=t.p
    p.evaluate('S.size=2;S.quiet=true;refresh()')
    route(t,'mdrAsk')
    tap(p,'visit:mdr')
    scene(p,'worklight')
    spot(p,'mdr')
    tap(p,'game:mdr')
    t.route('mdrDesk')
    fit(p)
    assert p.evaluate("""()=>{
      const base=paper.getBoundingClientRect();
      return [...paper.querySelectorAll('.mdr canvas,.mdr [data-act]')].every(item=>{
        const r=item.getBoundingClientRect();
        return r.top>=base.top-1&&r.bottom<=base.bottom+1
      })
    }"""),'一进柜台，大字的翻面和开机也要看得全'
    t.key('.mdr [data-act=mdrPick][data-val="1"]','Space')
    assert p.evaluate('S.tasks.mdr.pick===1')


if __name__=='__main__':
    with browser_pool():
        for part in sys.argv[1:] or ['entry','private','strict','keyboard','physical','small','quiet','counter','compact']:
            phone=part in ('small','compact')
            with game(320 if phone else 1366,700 if phone else 768,pure=part not in ('counter','compact'),
                      is_mobile=phone,has_touch=phone,reduced_motion='reduce' if phone or part=='quiet' else 'no-preference') as page:
                page.set_default_timeout(5500)
                globals()[part](Player(page))
                print('PASS',part,flush=True)
