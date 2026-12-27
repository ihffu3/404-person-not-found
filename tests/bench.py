"""python -B tests/bench.py  验证近景与原帖共用的操控、存档和返回路径。"""
from sys import argv
from play import browser_pool, game
from river import spot, tap, scene
from reading import desk


OBJECTS = """abc pony kpsTag kpsNib clk nct spn mov kpsSill sew cnr impr pcd bth tgm pkt
vcr dpl crn btl pgr hct lex dyr cln sod ocm frq grt mdm sbt dkp nbg nws rfl ses jug kal""".split()
PLACES = {
    'sunporch':'lgn', 'coolbox':'smm', 'worklight':'mdr', 'oldgate':'mtg', 'signalroom':'eht',
    'tailor':'wve','stadium':'rly','mill':'pul','marsh':'egr','court':'jzi','cabin':'skf bkp','noodle':'stl plum', 'rails':'rod trn', 'market':'ndl mrb', 'fair':'ltn tos lio',
    'classroom':'lab blb', 'arcade':'arc wbk', 'bridge':'cho ktf', 'bank':'fly jog',
    'studio':'cbx wth', 'screen':'oac mth cnd', 'booth':'cap rhs lkr elp', 'yard':'paw mlk slv',
    'roof':'win sht', 'store':'wnd', 'kiosk':'bkf wed ped', 'street':'umb pen', 'bus':'bus', 'rink':'rsk',
}
SCENES = {k: scene for scene, keys in PLACES.items() for k in keys.split()}


def controls(t):
    p = t.p
    t.url('archive.qc/abcLesson')
    assert p.is_visible('#paper [data-w=benchOpen]'), '算盘缺少近景入口'
    t.key('#paper [data-w=benchOpen]', 'Enter')
    assert p.is_visible('#web.qb-on .abc-desk')
    assert not p.is_visible('#r-abcLesson > .quote-text')
    t.enter('abcBead', 10)
    assert p.evaluate('S.tasks.abc.value') == 5
    t.key('#paper [data-w=benchClose]', 'Enter')
    assert p.is_visible('#r-abcLesson .qr-source[open] .quote-text')
    assert p.evaluate('S.tasks.abc.value') == 5
    t.click('#paper [data-w=benchOpen]')
    p.reload()
    assert p.is_visible('#web.qb-on .abc-desk') and p.evaluate('S.tasks.abc.value') == 5
    t.cmd('abcUndo')
    assert p.evaluate('!S.tasks.abc.value')
    t.cmd('back')
    assert not p.locator('#web.qb-on').count()
    t.cmd('forward')
    assert p.is_visible('#web.qb-on .abc-desk')
    for beads,value in [([10,12],7),([10,6],12),([6,1],102)]:
        for bead in beads:
            t.enter('abcBead', bead)
        assert p.evaluate('S.tasks.abc.value') == value
        t.enter('abcCheck')
    assert p.is_visible('#web.qb-earned .abc-prize') and p.evaluate('S.tasks.abc.done')
    for stop in [1,2,0]:
        t.cmd('abcPiece',stop)
    t.key('[data-abc-walk]','Home')
    assert p.evaluate('S.tasks.abc.pos===1')
    t.cmd('abcReplay')
    assert p.evaluate('S.tasks.abc.done && S.tasks.abc.stage===0')
    t.click('#paper [data-w=benchClose]')
    t.cmd('start')
    t.click('#drawer [data-w=simplify]')
    assert not p.evaluate('Q.compactReading()')
    assert p.is_visible('#paper [data-w=benchOpen]') and p.is_visible('#r-abcLesson > .quote-text')
    t.cmd('start')
    t.click('#drawer [data-w=simplify]')
    assert p.is_visible('#paper [data-w=benchOpen]') and p.evaluate('Q.compactReading()')
    for mode in ['classic','story']:
        t.cmd('settings',area='#tray ')
        p.check(f'#popup input[name=pixelMode][value={mode}]')
        t.cmd('savePreferences')
        assert p.evaluate('Q.compactReading()')
        assert p.evaluate('QCWorld.classic()')==(mode=='classic')
        assert p.is_visible('#paper [data-act=abcBead]')
        if mode=='classic':
            assert not p.locator('#web.qb-on,#paper [data-w=benchOpen]').count()
        else:
            assert p.is_visible('#paper [data-w=benchOpen]')
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    t.url('archive.qc/abcLesson')
    assert not p.locator('#web.qb-on,#paper [data-w=benchOpen],#paper [data-act=abcBead]').count()


def keepsakes(t):
    p = t.p
    for key,answer in [('kpsTag',0),('kpsNib',1),('kpsSill',1)]:
        t.url(p.evaluate('key=>address(key)',key))
        t.click('#paper [data-w=benchOpen]')
        digest = p.evaluate("paper.querySelector('.qb-mat').toDataURL()")
        t.enter('kpsFlip')
        t.enter('kpsPlace',1-answer)
        assert not p.is_visible('.kpsKept')
        t.cmd('kpsPlace',answer)
        assert p.is_visible('#web.qb-on .kpsKept')
        assert p.evaluate("paper.querySelector('.qb-mat').toDataURL()") != digest
        t.click('.kpsKept [data-go]')
        assert p.is_visible('#paper .kpsEcho')
        t.cmd('back')
        assert p.is_visible('#web.qb-on .kpsKept')


def letter(t):
    p = t.p
    p.evaluate("QCWorld.act('work:pcd')")
    assert p.is_visible('#web.qb-on .pcd-table')
    t.enter('pcdFlip',1)
    t.cmd('pcdSample')
    line='灯亮着。纸船在 <左岸> & 蓝铅笔'
    p.fill('#pcdWords',line)
    t.click('#paper [data-w=benchClose]')
    assert p.input_value('#pcdWords') == line
    t.click('#paper [data-w=benchOpen]')
    p.reload()
    assert p.input_value('#web.qb-on #pcdWords') == line


def bell(t):
    p = t.p
    p.evaluate("S.quiet=false;QCWorld.act('work:clk')")
    t.cmd('clkPart',2)
    t.cmd('clkSock',1)
    t.key('.clk-knob','ArrowRight')
    assert '19:35' in p.inner_text('.clk-move')
    p.evaluate("""() => {
        const frame=requestAnimationFrame, cancel=cancelAnimationFrame;
        window.ticks=new Set();
        window.requestAnimationFrame=cb=>{
            if(cb.name!=='tick')return frame(cb);
            const n=frame(t=>{ticks.delete(n);cb(t)});
            ticks.add(n);return n
        };
        window.cancelAnimationFrame=n=>{ticks.delete(n);cancel(n)};
    }""")
    t.cmd('clkTry')
    assert p.evaluate('ticks.size') > 0
    t.key('#paper [data-w=benchClose]','Enter')
    assert p.evaluate('!ticks.size')
    t.click('#paper [data-w=benchOpen]')
    t.cmd('clkTry')
    p.keyboard.press('Escape')
    t.enter('clkSeat')
    t.enter('clkPost')
    assert p.evaluate('S.tasks.clk.done') and p.is_visible('#web.qb-earned')
    t.link('rhsCab-1')
    t.route('rhsCab')


def scene_returns(t):
    p = t.p
    ready=p.evaluate("Object.keys(QCWorld.houses)")
    for scene in ['city',*p.evaluate('Object.keys(QCWorld.streets).slice(0,1)')]:
        p.evaluate("scene=>QCWorld.enter(scene)",scene)
        assert p.is_visible(f'#river[data-scene="{scene}"]')
        p.evaluate("QCWorld.act('work:abc')")
        t.key(f'#paper [data-w="walk:{scene}"]','Enter')
        assert p.is_visible(f'#river[data-scene="{scene}"]')
        p.evaluate('QCWorld.web()')
        t.click('#paper [data-w=benchClose]')
        t.click('#paper [data-w=benchOpen]')
        assert p.is_visible(f'#paper [data-w="walk:{scene}"]')
    p.evaluate("QCWorld.web('abcLesson',{bench:'abc',fromScene:'opening'})")
    assert not p.locator('#paper [data-w^="walk:"]').count()
    for key in ready:
        if key not in SCENES:
            continue
        scene=SCENES[key]
        p.evaluate("key=>QCWorld.act('visit:'+key)",key)
        assert p.is_visible(f'#river[data-scene="{scene}"]'),key
        p.evaluate("key=>QCWorld.act('game:'+key)",key)
        assert p.is_visible(f'#web.qb-on .qb-mat[data-scene="{scene}"]'),key
        t.click('#paper [data-w=benchClose]')
        assert p.is_visible('#paper [data-w=benchOpen]'),key
        assert p.is_visible(f'#paper .rvGoOut [data-w="visit:{key}"]'),key
        t.click('#paper [data-w=benchOpen]')
        t.click(f'#paper [data-w="visit:{key}"]')
        assert p.is_visible(f'#river[data-scene="{scene}"]'),key
        p.evaluate("QCWorld.web()")
        assert p.is_visible('#web.qb-on .qb-mat'),key
    print('已实测现场往返',len(set(ready).intersection(SCENES)),flush=True)


def resume_views(t):
    """仅进入页面不追踪。亲手点追踪后，从便签返回用户已选的原帖或近景。"""
    result=t.p.evaluate("""async()=>{
     const W=QCWorld,problem=[],visited=new Set(),total=Q.atlasEntries().filter(r=>W.houses[r.key]||W.workshops.has(r.key));
     S.quiet=S.sound.all=true;
     const find=sel=>paper.querySelector(sel),open=()=>find('[data-w="benchOpen"]');
     for(const {key,play} of total){
      try{
       const resume=()=>{
        go('start');
        const link=Array.from(document.querySelectorAll('#jobList [data-act=atlasResume]')).find(x=>x.dataset.val===key);
        if(!link)throw Error('missing note');
        link.click();
        if(here().id!==play)throw Error('wrong page '+here().id)
       };
       const src=W.houses[key]||'city';
       W.web(play,{bench:key,fromScene:src});
       if(!find('#web.qb-on'))throw Error('missing closeup');
        const tracked=()=>Q.storyTracked(Q.atlasEntries().find(r=>r.key===key));
        if(tracked())throw Error('opening a bench tracked the story');
       paper.scrollTop=Math.min(paper.scrollHeight,68);
       const pos=paper.scrollTop;
       find('[data-w=benchClose]').click();
       if(!open())throw Error('no open');
        if(tracked())throw Error('reading the post tracked the story');
        const watch=document.querySelector('#watchStory');
        if(!watch?.getClientRects().length||watch.dataset.val!==key)throw Error('missing watch button');
        watch.click();
        if(!tracked())throw Error('manual watch failed');
       resume();
       if(!open()||find('#web.qb-on')||here().benchTop!==pos)throw Error('lost switch or position');
       open().click();
       if(!find('#web.qb-on')||here().fromScene!==src)throw Error('lost origin');
       resume();
       if(!find('#web.qb-on')||here().fromScene!==src)throw Error('lost closeup');
       visited.add(key);
      }catch(e){problem.push([key,String(e)])}
      if((visited.size+problem.length)%6===0)await new Promise(r=>requestAnimationFrame(r))
     }
     return [visited.size,total.length,problem]
    }""")
    assert result[0]==result[1] and not result[2],result
    print('原帖和近景分别从便签续读、保留现场开关和停留位置',result[0],flush=True)


def exercise(t):
    """每个近景实际点一次或按一次方向键，检查切回原文后能回到同一项。"""
    p = t.p
    p.evaluate("S.quiet=S.sound.all=true")
    pages=p.evaluate("Object.fromEntries(Q.atlasEntries().map(r=>[r.key,r.play]))")
    choices='.lead :is(button:not([data-go]),input,select,textarea,[tabindex="0"],.sewPaper [data-go],.win-studio [data-go])'
    choices+=':not(:disabled,[aria-disabled=true]):not(.by *,.added-links *,[data-w]):visible'
    for key in [*OBJECTS,*SCENES]:
        play=pages[key]
        p.evaluate("([k,id,scene])=>QCWorld.web(id,{bench:k,fromScene:scene})",[key,play,SCENES.get(key)])
        first=p.locator(choices).first
        if first.evaluate("el=>el.tagName==='BUTTON'"):
            first.click()
        else:
            first.press('ArrowRight')
        if key in ('sew','win'):
            assert p.evaluate("here().id")!=play
            t.cmd('back')
        assert p.evaluate("here().id")==play,key
        assert p.is_visible('#web.qb-on'),key
        assert p.evaluate("paper.scrollWidth-paper.clientWidth<=1"),key
    print('逐项键鼠操作',len(OBJECTS)+len(SCENES),flush=True)


def landmarks(p):
    t=desk(p)
    t.cmd('settings',area='#tray ');t.cmd('size',2);t.cmd('close')
    p.evaluate("QCWorld.web('bkfMarket',{bench:'bkf',fromScene:'kiosk'})")
    jump='[data-w=benchJump]:visible'
    top=lambda: p.evaluate("paper.scrollTop")
    def tabcheck():
        assert p.evaluate("""()=>{const b=document.activeElement.getBoundingClientRect();
          return b.top>=document.querySelector('.qb-rail').getBoundingClientRect().bottom-1&&
              b.bottom<=paper.getBoundingClientRect().bottom+1}""")
    start=top()
    assert start>100 and p.is_visible(jump)
    t.click(jump);assert top()<2
    t.key(jump,'Enter')
    assert abs(top()-start)<2 and p.evaluate("document.activeElement.dataset.act")=='bkfTurn'
    tabcheck()
    p.reload()
    assert abs(top()-start)<2
    def toggle(expected):
        t.click('[data-w=benchClose]:visible')
        assert p.is_visible('.qr-source[open]')
        t.click('[data-w=benchOpen]:visible')
        assert abs(top()-expected)<2,(top(),expected)
    toggle(start);t.click(jump);toggle(0)
    t.click(jump);tabcheck()
    p.mouse.move(150,420)
    p.mouse.wheel(0,155);p.wait_for_timeout(280)
    stage=top()
    assert stage>start
    toggle(stage)
    p.reload()
    assert abs(top()-stage)<2
    print('放大两倍，题图和操作键切换，题顶、书页、滚动位置原位保留',flush=True)


def swing(w,h,z):
    with game(w,h,is_mobile=True,has_touch=True,reduced_motion='reduce') as p:
        t=desk(p);e=p.evaluate;c=t.cmd
        if z!=1:
            c('settings',area='#tray ');c('size',z);c('close')
        t.url(e("address('pulHall')"))
        tap(p,'visit:pul');scene(p,'mill');spot(p,'pul');tap(p,'game:pul')
        canvas=p.locator('#web.qb-on .pul canvas:visible');d=p.context.new_cdp_session(p)
        def slide(x,y,dx,dy):
            a=canvas.bounding_box()
            def at(t):
                return dict(x=a['x']+a['width']*(x+t*dx),y=a['y']+a['height']*(y+t*dy))
            assert canvas.evaluate("""el=>{const r=el.getBoundingClientRect(),top=document.querySelector('.qb-rail').getBoundingClientRect().bottom;
              return r.top>top-1&&r.bottom<=paper.getBoundingClientRect().bottom+1}"""),(w,h,z,a)
            for kind,touches in [('touchStart',[at(0)]),('touchMove',[at(.4)]),('touchMove',[at(1)]),('touchEnd',[])]:
                d.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=touches))
        slide(.60,.25,0,.24);assert e("S.tasks.pul.path==='U'")
        p.locator('[data-act=pulUndo]:visible').tap();assert e("S.tasks.pul.path===''")
        slide(.12,.68,0,-.25);slide(.12,.55,0,-.24)
        slide(.60,.65,.2,0);slide(.72,.66,.19,0)
        assert e("S.tasks.pul.path==='UURR'&&S.tasks.pul.got===1")
        p.set_viewport_size({'width':h,'height':w})
        assert p.is_visible('#tools') and p.is_visible('#web.qb-on .pul')
        p.set_viewport_size({'width':w,'height':h})
        tap(p,'benchClose');assert p.is_visible('#tools') and p.is_visible('.qr-source[open]')
        tap(p,'benchOpen');tap(p,'visit:pul');scene(p,'mill')
        print('横屏近景反向拉篮、触屏撤销、转屏和返回',w,h,z,flush=True)


def inspect(p, w, h, scale):
    p.set_viewport_size({'width':w,'height':h})
    report = p.evaluate("""([objects,places,scale])=>{
        const W=QCWorld;
        S.quiet=S.sound.all=true; S.size=scale;
        const rows=Q.atlasEntries();
        const report={objects:0,places:0,bad:[],first:0,near:0,below:[],off:[],rail:[]};
        const signatures=new Set();
        for (const row of rows){
            const {key,play}=row, direct=objects.includes(key), scene=places[key];
            if(!direct&&!scene)continue;
            S.tabs=[freshTab(play)];S.active=0;render();
            const controls=()=>[...paper.querySelectorAll('.lead button,.lead input,.lead select,.lead textarea,.lead [tabindex="0"]')]
                .filter(el=>!el.disabled&&el.getClientRects().length&&!el.closest('.by,.added-links,[data-w]:not([data-w="ink"]),details:not([open])')&&
                    (!el.dataset.go||el.closest('.sewPaper,.wani,.win-studio')));
            const inventory=()=>controls().map(x=>[x.tagName,x.dataset.act||x.dataset.go,x.dataset.val].join('/')).join('|');
            const before=inventory();
            if(direct){
                const open=paper.querySelector('[data-w=benchOpen]');
                if(!open?.getClientRects().length){report.bad.push([key,'无物件入口']);continue}
                open.click();
                report.objects++;
            }else{
                W.web(play,{bench:key,fromScene:scene});
                report.places++;
            }
            const canvas=paper.querySelector('canvas.qb-mat');
            if(!canvas?.getClientRects().length){report.bad.push([key,'未见物件']);continue}
            if(!controls().length||before!==inventory())report.bad.push([key,'原操作不一致',before.slice(0,35),inventory().slice(0,35)]);
            const first=controls()[0],v=paper.getBoundingClientRect(),r=first?.getBoundingClientRect();
            const visible=el=>{
                if(!el)return false;
                const b=el.getBoundingClientRect();
                return b.width>0&&b.height>0&&b.top>=v.top-1&&b.bottom<=v.bottom+1&&b.left>=v.left-1&&b.right<=v.right+1&&
                    el.contains(document.elementFromPoint((b.left+b.right)/2,(b.top+b.bottom)/2))
            };
            if(!visible(paper.querySelector('.qb-close'))||!visible(paper.querySelector('.qb-rail button:last-child')))report.rail.push(key);
            if(controls().slice(0,3).every(visible))report.near++;
            else report.below.push([key,controls().slice(0,3).filter(el=>!visible(el)).map(el=>
                [el.dataset.act||el.tagName,Math.round(el.getBoundingClientRect().bottom-v.bottom)])]);
            if(visible(first))report.first++;
            else {
                report.off.push([key,r&&Math.round(r.bottom-v.bottom)]);
                const jump=paper.querySelector('[data-act=atlasPlayHere]');
                if(!jump?.getClientRects().length)report.bad.push([key,'首操作不可达']);
                else {
                    jump.click();
                    const box=document.activeElement.getBoundingClientRect();
                    if(key==='pcd'&&document.activeElement.dataset.w!=='ink')report.bad.push([key,'没有定位到亲手画']);
                    if(!controls().includes(document.activeElement)||box.top<v.top-1||box.bottom>v.bottom+1)
                        report.bad.push([key,'首操作定位错误']);
                }
            }
            const front=controls().slice(0,3),needs=front.filter(x=>!visible(x));
            if(needs.length){
                const keyBtn=paper.querySelector('[data-w=benchJump]');
                if(!keyBtn?.getClientRects().length)report.bad.push(key+':none');
                else {
                    const seen=front.filter(visible);
                    for(let i=0;i<3;i++){
                        if(keyBtn.textContent.includes('↑'))break;
                        keyBtn.click();seen.push(...front.filter(visible));
                        if(!visible(document.activeElement)||!front.includes(document.activeElement))report.bad.push(key+':focus')
                    }
                    if(!front.every(x=>seen.includes(x))||!keyBtn.textContent.includes('↑'))report.bad.push(key+':target');
                    keyBtn.click();
                    if(paper.scrollTop>2)report.bad.push(key+':top')
                }
            }
            const size=paper.scrollWidth-paper.clientWidth;
            if(size>1)report.bad.push([key,'横向溢出',size]);
            if(direct)signatures.add(canvas.toDataURL());
            if(scene&&W.houses[key]&&!paper.querySelector('[data-w="visit:'+key+'"]'))report.bad.push([key,'无返程']);
            if(!paper.querySelector('[data-w=benchClose]')?.getClientRects().length)report.bad.push([key,'无原帖']);
        }
        report.distinct=signatures.size;
        return report
    }""", [OBJECTS, SCENES, scale])
    print(w,h,scale,report,flush=True)
    if '--measure' not in argv:assert not report['off'] and not report['rail'],report
    if (w,h,scale) in [(1280,720,1.25),(1024,600,1),(1366,768,1)]:
        assert report['near']==report['first'],report
    assert not report['bad']
    assert report['objects'] == report['distinct'] == len(OBJECTS)
    assert report['places'] == len(SCENES)


def main():
    if '--fit' not in argv:
        with game(320,675) as page:
            landmarks(page)
        if '--landmarks' in argv:raise SystemExit(0)
        for size in [(844,390,1),(740,360,1),(812,375,1.25),(667,375,1)]:swing(*size)
        with game() as page:
            controls(desk(page))
        with game() as page:
            keepsakes(desk(page))
            letter(desk(page))
            bell(desk(page))
        with game() as page:
            scene_returns(desk(page))
            exercise(desk(page))
        with game() as page:
            resume_views(desk(page))
    with game() as page:
        desk(page)
        for size in [(320,675,2),(360,640,1.25),(390,844,1),(1024,600,1),(1280,720,1.25),(1366,768,1),(1024,768,1),(844,390,1),(740,360,1),(812,375,1.25),(1536,864,2),(1920,1080,1)]:
            inspect(page,*size)
    # 双倍字横屏下，画布、拨盘和电话键盘要能在返回栏下看全。另测触屏按钮的实际高度。
    with game(has_touch=True,is_mobile=True,reduced_motion='reduce') as page:
        desk(page)
        for size in [(568,320,2),(812,375,2),(360,640,2)]:
            inspect(page,*size)


if __name__ == '__main__':
    with browser_pool():
        main()
