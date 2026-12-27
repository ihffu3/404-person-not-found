"""python -B tests/dawn_crab.py [--shots]  独立离线档，按玩家动作检查小蟹和它带回的东西。"""
import sys
from play import OUT, Player, browser_pool, game
from pet import picture
from refit_keepsakes import corner, wedding
from river import scene, spot, tap


def snap(p, name, target=None):
    if '--shots' not in sys.argv:
        return
    folder = OUT / 'dawn' / 'crab'
    folder.mkdir(parents=True, exist_ok=True)
    (p.locator(target) if target else p).screenshot(path=folder / (name + '.png'))


def adopt(t):
    t.url('u.wind/cabbage')
    t.cmd('adopt')
    assert t.p.evaluate('S.pet && checkState(S)')


def item(p):
    return p.get_attribute('#pet','aria-label')


def fits(p):
    assert p.evaluate("""()=>['popup','inside','crabPlay'].every(id=>{
        const box=$(id); return box && box.scrollWidth<=box.clientWidth+1;
    })"""),p.viewport_size


def gestures(t):
    p=t.p
    adopt(t)
    plain=picture(p,'#pet canvas')
    home=item(p)
    assert not p.is_visible('#popup') and not p.inner_text('#pet').strip()
    t.cmd('star',area='#main ')
    assert '星' in item(p) and item(p)!=home, '收藏后小蟹向你举起星星'
    snap(p,'desk-star')
    t.cmd('clip','cabbage')
    assert '纸' in item(p) and '星' not in item(p), item(p)
    frozen=p.evaluate('JSON.stringify(S)')
    p.locator('#pet').focus()
    paws=set()
    for key in ['ArrowLeft','ArrowRight','ArrowUp']:
        p.keyboard.press(key)
        paws.add(p.locator('#pet').screenshot())
        assert p.evaluate('!dlg.open && document.activeElement===$("pet")')
    assert len(paws)==3 and plain==picture(p,'#pet canvas')
    assert p.evaluate('JSON.stringify(S)')==frozen
    t.key('#pet','Enter')
    fits(p)
    assert '纸' in p.inner_text('#crabPlay')
    t.cmd('remember')
    assert p.evaluate("S.tasks.crabHome==='cabbage'")
    t.cmd('close')
    t.url('fm.qc')
    assert '收音机' in item(p)
    t.key('#pet','Enter')
    t.link('cabbage')
    t.route('cabbage')
    assert p.evaluate('S.tasks.crabHome==="cabbage" && !S.clues.path && checkState(S)')


def footprint(t):
    p=t.p
    adopt(t)
    for w,h in [(1366,768),(1024,720),(921,655),(901,540),(868,664),(768,800),(680,880),(390,844),(320,675)]:
        p.set_viewport_size({'width':w,'height':h})
        for minimized in [False,True]:
            if minimized:
                t.cmd('hide',area='#main ')
            if minimized or w>=1024:
                assert p.is_visible('#pet'),(w,h,minimized)
            if w<=670 and not minimized:
                assert not p.is_visible('#pet')
            if p.is_visible('#pet'):
                overlap=p.evaluate("""()=>{
                    const a=$('pet').getBoundingClientRect();
                    return ['main','tray','shortcuts','memo'].filter(id=>{
                        const b=$(id).getBoundingClientRect();
                        return b.width>0 && b.height>0 && a.left<b.right && a.right>b.left &&
                            a.top<b.bottom-1 && a.bottom>b.top+1;
                    })
                }""")
                assert not overlap,(w,h,minimized,overlap)
            if minimized:
                t.click('#task')


def legacy(t):
    # 只在 game() 创建的临时、离线浏览器上下文里模拟旧版没有河岸字段的记录。
    p=t.p
    adopt(t)
    t.key('#pet','Enter')
    t.cmd('remember')
    t.cmd('close')
    t.url(p.evaluate("address('relayPic')"))
    t.cmd('drawCrab',3)
    original=picture(p,'#pet canvas')
    p.evaluate("""()=>{
        const copy=JSON.parse(localStorage.getItem(SLOT));
        delete copy.river;
        localStorage.setItem(SLOT,JSON.stringify(copy))
    }""")
    p.reload()
    t.route('relayPic')
    p.check('[name=pixelMode][value=classic]')
    t.cmd('savePreferences')
    assert p.evaluate("S.pet && S.tasks.crabHome==='cabbage' && S.tasks.crab===3 && QCWorld.classic()")
    assert '当成帽子' in item(p) and original==picture(p,'#pet canvas')
    t.cmd('start',area='#tray ')
    t.click('#petHome')
    assert p.is_visible('#crabPlay') and not p.locator('#crabPrint').count()
    t.link('cabbage')
    t.route('cabbage')
    t.cmd('greet')
    p.fill('#greetingText','蓝脚印只留在这里。')
    p.locator('#postForm .primary').click()
    assert '绿萝' in item(p) and p.evaluate('checkState(S)')
    t.key('#pet','Enter')
    assert '蓝脚印' not in p.inner_text('#crabPlay')


def casework(t):
    p=t.p
    adopt(t)
    t.url('img.xg/summer/0816')
    t.cmd('moveTicket','R')
    t.submit_photo()
    assert '照相机' in item(p),item(p)
    assert not any(s in item(p) for s in ['右','红票','换图','404','后窗','收音机','原楼'])
    t.link('quote')
    t.cmd('compare')
    t.keep_pair()
    t.link('ledger')
    t.world('replacement')
    t.cmd('path',1)
    assert not t.active('path') and '渡船' not in item(p)
    assert '杯' in item(p)
    t.cmd('path',0)
    assert t.active('path') and '渡船' in item(p) and not p.is_visible('#popup')
    snap(p,'desk-ferry')
    t.world('returnPhoto')
    assert '相片' in item(p) and not t.active('number')
    p.reload()
    assert '相片' in item(p) and p.evaluate('S.pet && checkState(S)')


def streets(t):
    p=t.p
    adopt(t)
    t.cmd('start',area='#tray ')
    tap(p,'places')
    spot(p,'d2')
    tap(p,'walk:market')
    scene(p,'market')
    assert not p.is_visible('#pet')
    p.reload()
    scene(p,'market')
    tap(p,'web')
    assert '碗' in item(p) and not p.is_visible('#popup')
    snap(p,'desk-soup')
    t.cmd('hide',area='#main ')
    assert '碗' in item(p)
    t.click('#pet')
    assert '蓝棚' in p.inner_text('#crabPlay')
    snap(p,'market','#popup')
    t.cmd('close')
    t.click('#task')
    t.cmd('start',area='#tray ')
    tap(p,'places')
    spot(p,'d3')
    tap(p,'walk:classroom')
    scene(p,'classroom')
    tap(p,'web')
    assert '软盘' in item(p)
    assert p.evaluate('!S.tasks.crab && !S.tasks.ndl?.done && !S.tasks.lab?.stamp && checkState(S)')


def lamps(t):
    p=t.p
    adopt(t)
    t.cmd('start',area='#tray ')
    tap(p,'places')
    spot(p,'d2')
    tap(p,'walk:market')
    scene(p,'market')
    assert p.evaluate("!Number.isInteger(S.river.flags.toyBulbs)")
    spot(p,'toyBulbs')
    p.locator('#rvPanel canvas[data-toy=toyBulbs]').wait_for(timeout=5000)
    for times in [1,2,3,4,0]:
        for _ in range(times): p.keyboard.press('Space')
        p.keyboard.press('ArrowRight')
    p.keyboard.press('Escape')
    p.reload()
    scene(p,'market')
    colors=p.evaluate("QCWorld.streetToys.bulbColors(S.river.flags.toyBulbs)")
    assert len(set(colors))==5,colors
    tap(p,'web')
    assert '灯串' in item(p) and not p.is_visible('#popup')
    snap(p,'desk-lamps')
    t.cmd('hide',area='#main ')
    t.key('#pet','Enter')
    snap(p,'lamps','#popup')
    # 确认靠左五颗灯芯的颜色和玩家亲手拨的一致，关掉的一颗也保留原状。
    shown=p.locator('.crabSill canvas').evaluate("""can=>{
        const ctx=can.getContext('2d');
        return [[3,7],[7,13],[12,8],[17,13],[21,7]].map(([x,y])=>{
            const pixel=ctx.getImageData(12+2*x,8+2*y,1,1).data;
            return '#'+Array.from(pixel.slice(0,3),v=>v.toString(16).padStart(2,'0')).join('');
        })
    }""")
    assert shown==colors,(shown,colors)
    assert p.evaluate('!S.tasks.ndl?.done && checkState(S)')


def snapshots(t):
    p=t.p
    adopt(t)
    for place in ['court','store','marsh','mill','tailor','stadium','cabin','bus','carriage','street','rink',
                  'sunporch', 'coolbox', 'worklight', 'oldgate', 'signalroom']:
        p.evaluate('key=>QCWorld.enter(key)',place)
        scene(p,place)
        label=p.evaluate('key=>QCWorld.placeName(key)',place)
        tap(p,'web')
        assert label in item(p),(place,item(p))
        progress=p.evaluate('[S.clues,S.tasks.echo,S.mail]')
        t.key('#pet','Enter')
        assert picture(p,'#crabPrint')==p.evaluate('key=>QCWorld.stillFrame(key).toDataURL()',place),place
        if place in ['marsh','bus','tailor']:
            snap(p,'view-'+place,'#popup')
        t.cmd('close')
        assert p.evaluate('[S.clues,S.tasks.echo,S.mail]')==progress
        assert p.evaluate('checkState(S)')


def work(t):
    p=t.p
    adopt(t)
    t.url('paper.qc/cnrDesk')
    t.key('#pet','Enter')
    assert not p.locator('#crabPrint').count() and '黄胶鞋' not in p.inner_text('#crabPlay')
    t.cmd('close')
    corner(t,1)
    versions=set()
    for n in [1,2]:
        if n==2:
            t.cmd('cnrSeal',2)
            p.reload()
        t.cmd('hide',area='#main ')
        assert '黄胶鞋' in item(p)
        assert not p.is_visible('#popup')
        snap(p,'print-desk-'+str(n))
        t.click('#pet')
        source=picture(p,'.cnrCard [data-cnr=mark]')
        assert source==picture(p,'#crabPrint')
        versions.add(source)
        fits(p)
        snap(p,'print-'+str(n),'#popup')
        t.cmd('close')
        t.click('#task')
    assert len(versions)==2
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    assert p.evaluate("S.guest && !$('pet').querySelector('.crabFilm') && !$('crabPrint')")
    assert '黄胶鞋' not in item(p)
    t.cmd('exitGuest')
    assert p.evaluate('!S.guest && S.pet && S.tasks.cnr.mark===2 && checkState(S)')
    t.cmd('settings',area='#tray ')
    t.cmd('rest')
    t.cmd('close')
    assert not p.is_visible('#pet') and not p.locator('#pet .crabFilm').count()


def high_five(t):
    p=t.p
    adopt(t)
    t.cmd('settings',area='#tray ')
    t.cmd('size',2)
    t.cmd('close')
    t.cmd('hide',area='#main ')
    frozen=p.evaluate('JSON.stringify(S)')
    small=p.viewport_size['width']<=390
    if small:
        p.locator('#pet').tap()
    else:
        t.key('#pet','Enter')
    fits(p)
    snap(p,'touch-'+str(p.viewport_size['width']),'#popup')
    assert p.evaluate("""()=>['[data-act=remember]','[data-go=cabbage]'].every(selector=>{
        const key=ins.querySelector('.choices '+selector).getBoundingClientRect();
        return key.top>=0&&key.bottom<=dlg.getBoundingClientRect().bottom;
    })"""),'打开小蟹时先看到记页和带路，再往下看接力画说明'
    t.key('#crabPlay [data-clap=start]','Enter')
    choices={'左边':'ArrowLeft','两边':'ArrowUp','右边':'ArrowRight'}
    seen=set()
    tried=False
    for step in range(3):
        cue=p.inner_text('#crabPlay [role=status]')
        name=next(s for s in choices if s in cue)
        seen.add(name)
        if not tried and name!='两边':
            other=next(s for s in choices if s!=name)
            p.keyboard.press(choices[other])
            assert name in p.inner_text('#crabPlay [role=status]')
            assert '扑空' in p.inner_text('#crabPlay [role=status]')
            tried=True
        fits(p)
        snap(p,'clap-'+str(p.viewport_size['width'])+'-'+str(step),'#popup')
        if small:
            p.get_by_role('button',name=name,exact=True).tap()
        elif step==1:
            p.get_by_role('button',name=name,exact=True).click()
        else:
            p.keyboard.press(choices[name])
    assert len(seen)==3 and '贝壳' in p.inner_text('#crabPlay [role=status]')
    fits(p)
    snap(p,'bells-'+str(p.viewport_size['width']),'#popup')
    p.keyboard.press('Escape')
    assert not p.is_visible('#popup') and '贝壳' in item(p)
    assert frozen==p.evaluate('JSON.stringify(S)') and p.evaluate('checkState(S)')
    snap(p,'bells-desk-'+str(p.viewport_size['width']))


def palms(t):
    p=t.p
    adopt(t)
    t.cmd('hide',area='#main ')
    t.click('#pet')
    t.click('[data-clap=start]')
    def touch(side):
        key=p.get_by_role('button',name='碰'+side+'钳',exact=True)
        assert key.is_visible(),side
        rect=key.bounding_box()
        assert min(rect['width'],rect['height'])>=44,rect
        if p.viewport_size['width']<500:key.tap()
        else:key.click()
    for _ in range(3):
        cue=p.inner_text('#crabPlay [role=status]')
        if '两边' in cue:
            touch('左')
            assert '还差右边' in p.inner_text('#crabPlay [role=status]')
            snap(p,'half-'+str(p.viewport_size['width']),'#popup')
            touch('右')
        else:
            touch('左' if '左边' in cue else '右')
    assert '贝壳' in p.inner_text('#crabPlay [role=status]')
    assert p.evaluate("S.pet && !S.tasks.crab && checkState(S)")


def landscape(t):
    p=t.p
    adopt(t)
    t.cmd('settings',area='#tray ')
    t.cmd('size',2)
    t.cmd('close')
    t.cmd('hide',area='#main ')
    p.locator('#pet').tap()
    p.set_viewport_size({'width':675,'height':320})
    t.key('[data-clap=start]','Enter')
    for i in range(3):
        fits(p)
        snap(p,'landscape-'+str(i))
        assert p.evaluate("""()=>[...ins.querySelectorAll('.crabSill,.crabHands button,[role=status]')].every(node=>{
            const r=node.getBoundingClientRect()
            return r.top>=dlg.querySelector('.title').getBoundingClientRect().bottom-1 &&
                r.bottom<=dlg.getBoundingClientRect().bottom
        })"""),'横屏击掌时，钳子、提示和三个按键都要看得到'
        cue=p.inner_text('#crabPlay [role=status]')
        which=next(n for n in ('左边','右边','两边') if n in cue)
        p.get_by_role('button',name=which,exact=True).tap()
    assert '贝壳' in p.inner_text('#crabPlay')


def motion(t):
    p=t.p
    adopt(t)
    animations="""()=>document.querySelector('#pet .crabFilm').getAnimations()
        .filter(a=>a.playState==='running').length"""
    assert p.evaluate(animations)>0
    pet=p.locator('#pet')
    bounds=pet.bounding_box()
    for x,paw in [(.61,'left'),(.74,'both'),(.90,'right')]:
        p.mouse.move(bounds['x']+bounds['width']*x,bounds['y']+bounds['height']*.54)
        assert pet.get_attribute('data-paw')==paw
        assert p.evaluate(animations)==0
    p.mouse.move(10,10)
    assert p.evaluate(animations)>0
    p.emulate_media(reduced_motion='reduce')
    assert p.evaluate(animations)==0
    p.emulate_media(reduced_motion='no-preference')
    p.evaluate("""()=>{
        Object.defineProperty(document,'hidden',{value:true,configurable:true})
        document.dispatchEvent(new Event('visibilitychange'))
    }""")
    assert p.evaluate(animations)==0
    p.evaluate("""()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))}""")
    assert p.evaluate(animations)>0
    for _ in range(3):
        p.evaluate("dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}))")
        assert p.evaluate(animations)==0
        p.evaluate("dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}))")
        assert 1<=p.evaluate(animations)<=2
    t.cmd('settings',area='#tray ')
    if not p.evaluate('S.quiet'): t.cmd('motion')
    if not p.evaluate('S.sound.all'): t.cmd('mute')
    t.cmd('close')
    assert p.evaluate(animations)==0 and p.evaluate('S.quiet && S.sound.all')
    p.evaluate('()=>{window.crabClicks=0;Q.audio.snip=()=>++window.crabClicks}')
    for _ in range(3):
        t.key('#pet','Enter')
        t.key('#crabPlay [data-clap=start]','Enter')
        for step in range(3):
            cue=p.inner_text('#crabPlay [role=status]')
            assert '碰' in cue
            directions={'左边':'ArrowLeft','两边':'ArrowUp','右边':'ArrowRight'}
            p.keyboard.press(next(key for name,key in directions.items() if name in cue))
        assert '贝壳' in p.inner_text('#crabPlay [role=status]')
        p.keyboard.press('Escape')
    assert p.evaluate('!window.crabClicks && checkState(S)')


def drawing(t):
    p=t.p
    adopt(t)
    t.url(p.evaluate("address('pxdBoard')"))
    t.key('[data-pxd-board]','Space')
    def clips():
        if not p.is_visible('[data-act=pxdSave]'):
            t.cmd('pxdClips')
    clips()
    t.cmd('pxdSave')
    t.key('#pet','Enter')
    assert not p.locator('#crabPrint').count(), '存进画夹的草图不该被拿走'
    t.cmd('close')
    clips()
    t.cmd('pxdHang')
    hanging=p.evaluate('Q.pixelPrint().toDataURL()')
    t.key('#pet','Enter')
    assert picture(p,'#crabPrint')==hanging
    snap(p,'drawing','#popup')
    t.cmd('close')
    t.cmd('pxdSheet','frog')
    t.key('[data-pxd-board]','Space')
    assert p.evaluate('S.tasks.pxd.pic!==S.tasks.pxd.sent')
    t.key('#pet','Enter')
    assert picture(p,'#crabPrint')==hanging
    t.cmd('close')
    clips()
    t.cmd('pxdUnhang')
    assert p.evaluate("!Q.pixelPrint()&&!Q.hasEcho('hutears-4')&&checkState(S)")
    t.key('#pet','Enter')
    assert not p.locator('#crabPrint').count(), '取下挂画，窗台上的小样也要收回'


def walk_home(t):
    # 回到刚做过手工的原页，最近走过的小摊要优先，缩回桌面也不该丢。
    p=t.p
    adopt(t)
    t.url('bbs.qc/wedDesk')
    wedding(t,2)
    assert '双喜鹊' in item(p)
    t.key('#pet','Enter')
    assert picture(p,'.wedGift [data-wed=gift]')==picture(p,'#crabPrint')
    snap(p,'magpies','#popup')
    t.cmd('close')
    t.cmd('start',area='#tray ')
    tap(p,'places')
    spot(p,'d2')
    tap(p,'walk:market')
    scene(p,'market')
    tap(p,'web')
    assert '碗' in item(p)
    t.cmd('hide',area='#main ')
    assert '碗' in item(p)
    t.click('#pet')
    assert '蓝棚' in p.inner_text('#crabPlay') and not p.locator('#crabPrint').count()
    t.cmd('close')
    t.click('#task')
    t.route('wedDesk')
    t.cmd('wedTrim',1)
    t.cmd('wedSave')
    assert '纸拉花' in item(p) and p.evaluate('checkState(S)')


if __name__=='__main__':
    wanted=set(s for s in sys.argv[1:] if not s.startswith('--'))
    cases=[gestures,footprint,legacy,casework,streets,lamps,snapshots,work,high_five,palms,landscape,motion,drawing,walk_home]
    assert wanted <= {fn.__name__ for fn in cases}
    with browser_pool():
        for fn in cases:
            if wanted and fn.__name__ not in wanted:
                continue
            sizes=[(1366,768),(390,844),(320,675)] if fn in (high_five,palms) else [(1366,768)]
            for w,h in ([(320,675)] if fn==landscape else sizes):
                mode='no-preference' if fn==motion else 'reduce'
                with game(w,h,reduced_motion=mode,pure=fn in (work,high_five,drawing),is_mobile=w<500,has_touch=w<500) as p:
                    fn(Player(p))
                    print('PASS',fn.__name__,w,flush=True)
