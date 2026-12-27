"""离线触屏。快速拖动后，下一次点按只应生效一次。带 --sizes 复查窄屏和横屏。"""
import sys
from play import game, Player

# 每个近景都从站内页进入，先滑动画面，再立刻点下一项。
scenes={
    'show':'.opt-camera','l62':'.opt-study','gallery':'.gal-print','abcLesson':'.abc-bead',
    'hctShop':'[data-hct=glass]','bthBox':'[data-bth=lens]','clkRun':'.clk-knob','frqDial':'.frq-knob',
    'dplDesk':'canvas[data-dpl]','lexDesk':'canvas[data-lex=leaf]','mthScene':'[data-mth-art=working]',
    'oacProject':'.oac-cord','pxdBoard':'canvas[data-pxd-board]','sesFold':'.ses canvas',
    'penCourt':'[data-pen=game]','pktPlay':'[data-pkt=window]','tosStand':'[data-act=tosHold]',
    'skfDeck':'.skf canvas','slvBeam':'[data-slv=weigh]','elpStage':'[data-elp=work]',
    'jugTray':'.jug canvas','kalTube':'.kal canvas','egrLight':'.egr canvas','pulHall':'.pul canvas','bkpBook':'.bkp canvas','rlyStart':'.rly canvas','wveLoom':'.wve canvas'
}


def open_stage(t,id):
    c=t.cmd
    if id=='gallery':
        t.url('img.xg');t.link('gallery','.site-mast ');c('galPick','ltnMarket')
    else:t.url(t.p.evaluate("id=>address(id)",id))
    t.route(id)
    if id=='show':t.click('#paper details:has(.opt-camera)>summary')
    if id=='l62':c('optLens')
    if id=='bthBox':c('bthLid');c('bthWho',0);c('bthTry')
    if id=='pktPlay':
        c('pktDisk',2);c('pktRead');c('pktBed');c('pktOpen');c('pktFold');c('pktOpen');c('pktPat');c('pktCare',0)
    if id=='lexDesk':
        c('lexWord',0)
        for key in ['b','a','a','b','Enter']:t.key('.lex-stage',key)


def quick(p,d,stage,first,last,btn):
    stage.scroll_into_view_if_needed()
    box=stage.bounding_box()
    point=lambda u:dict(x=box['x']+box['width']*(first[0]+(last[0]-first[0])*u),
                        y=box['y']+box['height']*(first[1]+(last[1]-first[1])*u))
    follow=btn.bounding_box()
    x,y=follow['x']+follow['width']*.5,follow['y']+follow['height']*.5
    p.evaluate("""()=>{window.seq=[];
      if(window.dragReady)return;
      window.dragReady=true;
      for(let k of ['pointerdown','pointerup','click','gotpointercapture','pointercancel'])document.addEventListener(k,e=>{
        const b=e.target.closest('button');
        seq.push([k,b?.dataset?.act||b?.dataset?.w||e.target.tagName])
      },true)
    }""")
    for kind,touches in [('touchStart',[point(0)]),('touchMove',[point(.4)]),('touchMove',[point(1)]),('touchEnd',[])]:
        d.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=touches))
    p.touchscreen.tap(x,y)
    return p.evaluate('window.seq')


def run(p):
    t=Player(p)
    session=p.context.new_cdp_session(p)
    menu=p.locator('#tray [data-act=start]')
    missing=[]
    for id,selector in scenes.items():
        open_stage(t,id)
        el=p.locator('#paper '+selector+':visible').first
        if id=='abcLesson':el=p.locator('.abc-bead:visible').nth(1)
        flags=el.evaluate("el=>getComputedStyle(el).touchAction")
        assert 'pinch-zoom' in flags,(id,flags)
        first,last=(.31,.5),(.78,.5)
        if 'pan-x' in flags or id in ['oacProject','abcLesson']:first,last=(.5,.3),(.5,1.3)
        if id in ['clkRun','frqDial']:first,last=(.3,.52),(.98,.23)
        if id=='pktPlay':first,last=(.23,.85),(.6,.39)
        trace=quick(p,session,el,first,last,menu)
        if trace.count(['click','start'])!=1 or not p.is_visible('#drawer') or len([k for k,_ in trace if k=='pointerup'])<2:
            missing.append((id,trace))
        if p.is_visible('#drawer'):t.cmd('start',area='#tray ')
    assert not missing,missing
    print(len(scenes),'处滑动与随手点按通过',flush=True)


def photos(p):
    t=Player(p);d=p.context.new_cdp_session(p);e=p.evaluate
    from river import tap
    t.submit_photo();t.cmd('start');tap(p,'simplify');t.cmd('zoom')
    crop=p.locator('#rvLoupe')
    assert e('rvLoupe.scrollWidth<=rvLoupe.clientWidth+1')
    t.click('#rvMagnify')
    assert e('rvLoupe.scrollWidth>rvLoupe.clientWidth*1.95')
    a=e('rvLoupe.scrollLeft')
    trace=quick(p,d,crop,(.68,.54),(.34,.54),p.locator('#popup [data-act=crop]'))
    assert trace.count(['click','crop'])==1 and e('rvLoupe.scrollLeft')>a+10,trace
    assert not e('S.clips.length')
    trace=quick(p,d,crop,(.36,.5),(.73,.5),p.locator('#rvMagnify'))
    assert p.inner_text('#rvMagnify')=='放大两倍' and not e('S.clips.length'),trace
    t.cmd('close')
    print('照片拖动后摘录、收回全图，未多摘录',flush=True)


def inks(p):
    from river import tap
    t=Player(p);e=p.evaluate;d=p.context.new_cdp_session(p)
    t.cmd('start');tap(p,'simplify');t.url('fm.qc/pcdPost');tap(p,'ink')
    stroke=p.locator('#rvInk');ink=lambda:stroke.evaluate('el=>el.toDataURL()')
    blank=ink()
    press=lambda name:p.locator('#inside [data-w="'+name+'"]')
    trace=quick(p,d,stroke,(.22,.43),(.73,.68),press('inkUndo'))
    assert blank==ink() and ['click','inkUndo'] in trace,trace
    trace=quick(p,d,stroke,(.33,.45),(.68,.62),press('dryInk'))
    assert ['click','dryInk'] in trace and e('S.tasks.pcd.ink.length'),trace
    t.cmd('pcdMark',1);p.fill('#pcdWords','两幅画中间留一个空。')
    t.cmd('pcdSend');tap(p,'foldCard');tap(p,'dropCard');t.link('abcLesson-8','.pcd-wait ');tap(p,'putBanks:0')
    trace=quick(p,d,p.locator('#rvBoth'),(.73,.24),(.73,.75),press('nudge:-1'))
    assert ['click','nudge:-1'] in trace and p.input_value('#rvSeam')=='3',trace
    print('手写半张、快速撤销和收笔、拼图后精调通过',flush=True)


def travel(p):
    t=Player(p);e=p.evaluate;d=p.context.new_cdp_session(p)
    open_stage(t,'kalTube')
    canvas=p.locator('.kal canvas')
    canvas.scroll_into_view_if_needed()
    box=canvas.bounding_box()
    y0=e('paper.scrollTop')
    goal=e('S.tasks.kal?.lens?.angle')
    send=lambda kind,points:d.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=points))
    def pt(x,y,i=1):return dict(x=box['x']+x*box['width'],y=box['y']+y*box['height'],id=i)
    send('touchStart',[pt(.5,.68)])
    for i in range(1,7):send('touchMove',[pt(.5,.68-i*.08)])
    send('touchEnd',[]);p.wait_for_timeout(350)
    assert e('paper.scrollTop')>y0+20 and e('S.tasks.kal?.lens?.angle')==goal
    open_stage(t,'egrLight')
    stage=p.locator('.egr canvas');stage.scroll_into_view_if_needed();box=stage.bounding_box()
    start=e('visualViewport.scale')
    send('touchStart',[pt(.4,.5),pt(.6,.5,2)])
    for i in range(1,8):send('touchMove',[pt(.4-.035*i,.5),pt(.6+.035*i,.5,2)])
    send('touchEnd',[]);p.wait_for_timeout(220)
    assert e('visualViewport.scale')>start*1.15 and not e('S.tasks.egr'),e('visualViewport.scale')
    print('滚页保留镜筒角度，双指缩放未误拍',round(e('visualViewport.scale'),2),flush=True)


if __name__=='__main__':
    for check in (run,photos,inks,travel):
        with game(390,844,is_mobile=True,has_touch=True,reduced_motion='reduce') as p:
            check(p)
    if '--sizes' in sys.argv:
        for w,h,z in [(320,675,2),(844,390,1),(360,640,1.25)]:
            with game(w,h,is_mobile=True,has_touch=True,reduced_motion='reduce') as p:
                if z!=1:
                    c=Player(p).cmd
                    c('settings',area='#tray ');c('size',z);c('close')
                print(w,h,z,flush=True)
                run(p)
