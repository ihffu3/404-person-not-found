"""街角小物。用一个离线 Edge 进程，按实际场景中的点、画布和返回键操作。"""
import sys
from play import browser_pool, game, Player
from river import scene, spot, tap


TOYS={'rails':'toyBoat','yard':'toyRain','market':'toyBulbs','bridge':'toyWheel','booth':'toyDisc'}
AREAS={'rails':1,'yard':6,'market':2,'bridge':4,'booth':5}


def enter(p,place):
    p.evaluate('key=>QCWorld.enter(key)',place)
    scene(p,place)


def visit(p,place):
    tap(p,'places')
    scene(p,'city')
    spot(p,'d'+str(AREAS[place]))
    tap(p,'walk:'+place)
    scene(p,place)


def open_toy(p,place):
    key=TOYS[place]
    assert p.locator(f'#rvSites [data-spot="{key}"]').count()==1, (place,'场景没有小物入口')
    spot(p,key)
    surface=p.locator(f'#rvPanel canvas[data-toy="{key}"]')
    surface.wait_for(state='visible',timeout=5000)
    assert surface.evaluate('el=>document.activeElement===el')
    assert not p.locator('#rvPanel .rvAccept').count()
    return surface


def floor(p,place):
    result=p.evaluate("""([place,key])=>{
      const W=QCWorld,map=W.current(),layout=map.layout(),floor=W.floor(layout);
      const spots=map.spots(S.river).map(o=>({...o,at:o.at||layout.spots[o.id]}));
      const toy=spots.find(o=>o.id===key);
      if(!toy)return '缺少 '+key;
      if(toy.main||toy.story||!toy.bounds||!floor.clear(toy.to)||!floor.path(layout.spawn,toy.to).length)
        return '入口占用主线或站位不通';
      if(W.hitSpot(place,layout,spots,toy.at)?.id!==key)return '画面上的物件点不到';
      if(spots.some(o=>o!==toy&&W.hitSpot(place,layout,spots,o.at)?.id===key))return '遮挡其他物件';
      return true
    }""",[place,TOYS[place]])
    assert result is True,(place,result)


def picture(p,place,phase='dusk'):
    """只取这一件小物对应的街景，时段、其他动效和人物位置固定。"""
    return p.evaluate("""([id,key,hour])=>{
      const W=QCWorld,still=W.stillFrame(id,undefined,hour);
      const [x,y,a,b]=W.streetToys.spots(id,S.river,{},hour).find(o=>o.id===key).bounds;
      const crop=W.paperCanvas(a-x,b-y);
      crop.getContext('2d').drawImage(still,-x,-y);
      return crop.toDataURL()
    }""",[place,TOYS[place],phase])


def story(p):
    return p.evaluate('[S.clues,S.tasks,S.story,S.mail,S.read,S.ending,S.river.picks]')


def routes(p):
    t=Player(p)
    t.cmd('start')
    for place,key in TOYS.items():
        visit(p,place)
        floor(p,place)
        before=story(p)
        old=picture(p,place)
        surface=open_toy(p,place)
        still=surface.evaluate('el=>el.toDataURL()')
        p.keyboard.press('Enter')
        assert p.evaluate('key=>Number.isInteger(S.river.flags[key])&&checkState(S)',key),place
        assert surface.evaluate('el=>el.toDataURL()')!=still,place
        p.keyboard.press('Escape')
        assert not p.is_visible('#rvPanel') and p.evaluate('document.activeElement.dataset.spot')==key
        assert story(p)==before,place
        new=picture(p,place)
        assert new!=old,(place,'街角没有留下画面变化')
        saved=p.evaluate('key=>S.river.flags[key]',key)
        p.reload()
        scene(p,place)
        assert picture(p,place)==new and p.evaluate('key=>S.river.flags[key]',key)==saved
        assert story(p)==before and p.evaluate('checkState(S)')
        open_toy(p,place)
        tap(p,'resume')
    tap(p,'web')
    assert not p.is_visible('#river')


def pixel(surface,x,y):
    b=surface.bounding_box()
    return (b['x']+b['width']*x/256,b['y']+b['height']*y/144)


def street(p):
    """点实景里的船、落叶和边灯。键盘返回时，名字不要盖住摆好的物件。"""
    t=Player(p)
    def mode(which):
        t.cmd('settings',area='#tray ')
        p.check(f'#popup input[name=pixelMode][value={which}]')
        t.cmd('savePreferences')
        assert p.evaluate('S.river.mode')==which
    # 纯网页本来就收起像素现场。沿用显示设置，保留玩家的选择和物件的摆法。
    assert p.evaluate('QCWorld.classic()')
    mode('story')
    t.cmd('start')
    chosen={}
    for place,(x,y) in zip(TOYS,[(209,135),(284,230),(164,24),(211,126),(171,146)]):
        visit(p,place)
        key=TOYS[place]
        b=p.locator('#rvScene').bounding_box()
        p.mouse.click(b['x']+x*b['width']/480,b['y']+y*b['height']/270)
        surface=p.locator(f'#rvPanel [data-toy={key}]')
        surface.wait_for(state='visible',timeout=5000)
        p.keyboard.press('Enter')
        p.keyboard.press('Escape')
        chosen[key]=flag(p,key)
        assert chosen[key] is not None
        marker=p.locator(f'#rvSites [data-spot={key}]')
        assert marker.evaluate('el=>el===document.activeElement')
        label=marker.locator('span')
        label.wait_for(state='visible')
        top,bottom=p.evaluate("""id=>QCWorld.streetToys.spots(id)[0].bounds.filter((v,i)=>i%2)""",place)
        info=label.bounding_box()
        if place=='market':
            assert info['y']>=b['y']+bottom*b['height']/270,(place,'挡住了灯')
        else:
            assert info['y']+info['height']<=b['y']+top*b['height']/270,(place,'盖住了小物件')
    tap(p,'web')
    mode('classic')
    p.reload()
    assert p.evaluate('QCWorld.classic() && checkState(S)') and not p.is_visible('#river')
    t.cmd('start')
    assert not p.locator('#drawer [data-w=places]:visible').count()
    assert all(flag(p,k)==n for k,n in chosen.items())


def flag(p,key):
    return p.evaluate('key=>S.river.flags[key]',key)


def gesture(p,session,surface,points,cancel=False):
    for index,(x,y) in enumerate(points):
        a,b=pixel(surface,x,y)
        session.send('Input.dispatchTouchEvent',dict(type='touchMove' if index else 'touchStart',
                                                     touchPoints=[dict(x=a,y=b)]))
    session.send('Input.dispatchTouchEvent',dict(type='touchCancel' if cancel else 'touchEnd',touchPoints=[]))
    p.wait_for_timeout(80)


def fingers(p):
    """手指在物件间直接划过。抬手生效，取消则还原近景和街角。"""
    Player(p).cmd('start')
    session=p.context.new_cdp_session(p)
    assert p.evaluate('QCWorld.still()&&!S.quiet')
    boat=[(87,108),(43,94),(138,110),(207,94)]
    drops=[(32,106),(120,70),(190,97)]
    lights=[(32,61),(128,76),(224,62)]
    wheel=[(167,64),(128,24),(86,64),(128,104)]
    strip=[(190,80),(130,80),(90,80)]
    for place,points in zip(TOYS,[boat,drops,lights,wheel,strip]):
        enter(p,place)
        key=TOYS[place]
        before=story(p)
        marker=p.locator(f'#rvStops [data-stop="{key}"]:visible')
        if not marker.count():
            marker=p.locator(f'#rvSites [data-spot="{key}"]')
        marker.tap(timeout=5500)
        surface=p.locator(f'#rvPanel [data-toy="{key}"]')
        surface.wait_for(state='visible',timeout=5500)
        original=surface.evaluate('el=>el.toDataURL()')
        gesture(p,session,surface,points,cancel=True)
        assert flag(p,key) is None and (place!='rails' or flag(p,'toyShoal') is None)
        assert surface.evaluate('el=>el.toDataURL()')==original,(place,'取消后预览未还原')
        gesture(p,session,surface,points)
        n=flag(p,key)
        if place=='rails':
            assert flag(p,'toyShoal')==7 and abs(n%256-207)<2
        elif place=='yard':
            assert abs(n%256-190)<2 and abs(n//256-97)<2
        elif place=='market':
            assert n==781 and '灯蛾' in p.inner_text('#toyState'),n
        elif place=='bridge':
            assert 32<=n<64 and '右边' in p.inner_text('#toyState')
        else:
            assert n==10,n
        restored=surface.evaluate('el=>el.toDataURL()')
        assert restored!=original and p.evaluate('checkState(S)')
        p.wait_for_timeout(250)
        assert surface.evaluate('el=>el.toDataURL()')==restored,(place,'低动效仍在播放')
        p.touchscreen.tap(*pixel(surface,128,75))
        assert flag(p,key)!=n,(place,'划过后紧接着的轻点丢了')
        p.locator('#rvPanel [data-w=resume]').tap()
        assert not p.is_visible('#rvPanel') and story(p)==before


def echoes(p):
    """两处小彩蛋只改画面。验证不同光线下，离开再回来仍能看到。"""
    Player(p).cmd('start')
    hours=['morning','dusk','night']
    for source,dest,count in [('rails','bridge',3),('market','booth',1)]:
        enter(p,dest)
        old=[picture(p,dest,h) for h in hours]
        first=open_toy(p,dest).evaluate('el=>el.toDataURL()')
        p.keyboard.press('Escape')
        enter(p,source)
        before=story(p)
        open_toy(p,source)
        for _ in range(count):
            p.keyboard.press('Space')
        p.keyboard.press('Escape')
        p.reload()
        scene(p,source)
        enter(p,dest)
        assert all(picture(p,dest,h)!=v for h,v in zip(hours,old)),dest
        assert story(p)==before and p.evaluate('checkState(S)')
        assert open_toy(p,dest).evaluate('el=>el.toDataURL()')!=first
        p.keyboard.press('Escape')


def lamplight(p):
    """用实景换出的花样，供街坊的后续小彩蛋取色。读取不改变未拨过的灯。"""
    Player(p).cmd('start')
    enter(p,'market')
    assert p.evaluate("typeof QCWorld.streetToys.bulbColors==='function'"),'缺少灯串取色接口'
    get=lambda: p.evaluate('QCWorld.streetToys.bulbColors(S.river.flags.toyBulbs)')
    assert get()==['#ffad42']*5 and flag(p,'toyBulbs') is None
    surface=open_toy(p,'market')
    for i in range(5):
        for _ in range(i):
            p.mouse.click(*pixel(surface,32+i*48,65))
    assert get()==['#ffad42','#ff7392','#5ae0aa','#b99aff','#76637b']
    p.keyboard.press('Escape')
    p.reload()
    scene(p,'market')
    assert get()[-1]=='#76637b' and p.evaluate('checkState(S)')


def skim(p):
    """低采样率的触控板上，船身也应碰得到两帧之间的泡泡。"""
    Player(p).cmd('start')
    enter(p,'rails')
    surface=open_toy(p,'rails')
    p.mouse.move(*pixel(surface,43,94))
    p.mouse.down()
    p.mouse.move(*pixel(surface,207,94))
    p.mouse.up()
    assert flag(p,'toyShoal')==7,('一划掠过的鱼没跟上',flag(p,'toyShoal'))
    p.keyboard.press('Escape')


def park(p):
    """转过四分之一圈，手指在纸上停住再抬起，就能让红角停在右方。"""
    Player(p).cmd('start')
    enter(p,'bridge')
    surface=open_toy(p,'bridge')
    p.mouse.move(*pixel(surface,173,64))
    p.mouse.down()
    p.mouse.move(*pixel(surface,128,109),steps=8)
    assert flag(p,'toyWheel') is None
    p.wait_for_timeout(450)
    p.mouse.up()
    assert flag(p,'toyWheel')==8,('按停的风车又滑走了',flag(p,'toyWheel'))
    p.keyboard.press('Escape')


def crank(p):
    """画带可横拖，右边的摇柄也能直接拿住。整圈十二格，反摇可倒放。"""
    Player(p).cmd('start')
    enter(p,'booth')
    surface=open_toy(p,'booth')
    for sign,expected in [(1,12),(-1,0)]:
        p.mouse.move(*pixel(surface,247,78))
        p.mouse.down()
        for dx,dy in [(0,11),(-11,0),(0,-11),(11,0)]:
            p.mouse.move(*pixel(surface,236+dx,78+dy*sign),steps=4)
        p.mouse.up()
        assert flag(p,'toyDisc')==expected,('摇柄转了一整圈',flag(p,'toyDisc'))
    p.keyboard.press('Escape')
    assert p.evaluate('checkState(S)')


def keys(p):
    Player(p).cmd('start')
    for place,key in TOYS.items():
        enter(p,place)
        marker=p.locator(f'#rvSites [data-spot="{key}"]')
        marker.focus()
        p.keyboard.press('Enter')
        surface=p.locator(f'#rvPanel [data-toy="{key}"]')
        surface.wait_for(state='visible',timeout=5500)
        assert surface.evaluate('el=>el===document.activeElement&&el.getAttribute("aria-describedby")')
        p.keyboard.press('Tab')
        assert p.evaluate('document.activeElement.dataset.w')=='resume'
        p.keyboard.press('Tab')
        assert surface.evaluate('el=>el===document.activeElement')
        p.keyboard.press('ArrowLeft')
        if place in ['market','yard']:
            assert flag(p,key) is None
            p.keyboard.press('Space')
        n=flag(p,key)
        if place=='rails': assert n%256==78
        if place=='yard': assert n%256==121
        if place=='market': assert n==5
        if place=='bridge': assert n>=32
        if place=='booth': assert n==23
        p.mouse.move(*pixel(surface,25,76))
        p.mouse.down()
        p.mouse.move(*pixel(surface,220,86),steps=5)
        p.keyboard.press('Escape')
        p.mouse.up()
        assert flag(p,key)==n and p.evaluate('checkState(S)'),(place,'中途返回改了摆法')
        assert marker.evaluate('el=>el===document.activeElement')


def large(p):
    Player(p).cmd('start')
    p.evaluate('S.size=2;refresh()')
    for place in TOYS:
        enter(p,place)
        surface=open_toy(p,place)
        for width,height in [(320,675),(720,320),(390,844),(1366,768)]:
            p.set_viewport_size(dict(width=width,height=height))
            p.wait_for_timeout(100)
            sizes=surface.evaluate("""el=>{
              const body=el.closest('.rvBody'),panel=body.parentElement;
              const b=body.getBoundingClientRect(),a=el.getBoundingClientRect();
              const close=panel.querySelector('[data-w=resume]').getBoundingClientRect();
              return [body.scrollWidth-body.clientWidth,panel.scrollWidth-panel.clientWidth,
                      a.width,a.bottom-b.bottom,close.right-innerWidth,close.top,a.top-b.top]
            }""")
            excess,spill,w,bottom,right,top,gap=sizes
            assert max(excess,spill,right,bottom)<=1 and w>=224 and min(top,gap)>=0,(place,width,sizes)
            if width==720:
                assert surface.evaluate("""el=>{
                  const b=el.closest('.rvBody');
                  return b.scrollHeight<=b.clientHeight+1
                }"""),(place,'横屏裁掉了操作提示')
            p.keyboard.press('Space')
            assert p.evaluate('checkState(S)')
        p.keyboard.press('Escape')


def motion(p):
    Player(p).cmd('start')
    assert p.evaluate('!QCWorld.still()')
    for place in TOYS:
        enter(p,place)
        surface=open_toy(p,place)
        p.mouse.click(*pixel(surface,174,70))
        a=surface.evaluate('el=>el.toDataURL()')
        p.wait_for_timeout(175)
        assert surface.evaluate('el=>el.toDataURL()')!=a,(place,'无触发反馈')
        if place=='booth':
            assert '摘星' in p.inner_text('#toyState')
            p.locator('#toyState',has_text='摘星').wait_for(state='hidden',timeout=4300)
            assert flag(p,TOYS[place])==23 and '星星' in p.inner_text('#toyState'),'自动放完应该带着星星回家'
            p.keyboard.press('Space')
            p.wait_for_timeout(260)
        p.keyboard.press('Escape')
        key=TOYS[place]
        n=flag(p,key)
        if place=='booth':
            assert 0<n<23,'中途离开没有保留看到的那一格'
        p.wait_for_timeout(210)
        assert n is not None and flag(p,key)==n and p.evaluate('checkState(S)')


def afterplay(p):
    """回到现场的短暂回应。固定河风和水光，静帧与低动效应直接显示停稳的结果。"""
    Player(p).cmd('start')
    def layers():
        return p.evaluate("""()=>{
          const W=QCWorld,e={...W.env(),t:0};
          return [false,true].map(still=>{
            const el=W.paperCanvas();W.streetToys.paint(el.getContext('2d'),{...e,still});
            return el.toDataURL()
          })
        }""")
    for place in TOYS:
        enter(p,place)
        open_toy(p,place)
        p.keyboard.press('ArrowRight' if place=='booth' else 'Enter')
        p.keyboard.press('Escape')
        live,still=layers()
        assert live!=still,(place,'回到街上看不到刚才拨动的反馈')
        p.wait_for_timeout(1050)
        assert layers()==[still,still],(place,'动效没有停回所选的状态')


def passing(p):
    """在合法站位上走过小物件，水纹、栏杆和放映框不会画到人物身上。"""
    Player(p).cmd('start')
    for place,x,y in [('booth',188,154),('yard',302,238),('bridge',210,162),('rails',211,168)]:
        enter(p,place)
        open_toy(p,place)
        p.keyboard.press('Enter')
        p.keyboard.press('Escape')
        overlap=p.evaluate("""([x,y])=>{
          const W=QCWorld,e={...W.env(),x,y,dir:'down',walking:false,still:true};
          if(!W.floor(W.current().layout()).clear([x,y]))return '站位不合法';
          const ink=W.paperCanvas().getContext('2d'),hero=W.paperCanvas().getContext('2d');
          W.actor(hero,x,y,{...e,look:'hero'});
          W.streetToys.paint(ink,e);
          const arg=[x-12,y-32,24,35];
          const a=ink.getImageData(...arg).data,b=hero.getImageData(...arg).data;
          let count=0;
          for(let i=3;i<a.length;i+=4)if(b[i]===255&&a[i])count++;
          return count
        }""",[x,y])
        assert overlap==0,(place,'遮住了人物',overlap)


if __name__=='__main__':
    with browser_pool():
        for name in sys.argv[1:] or ['routes','street','fingers','echoes','lamplight','skim','park','crank','keys','large','motion','afterplay','passing']:
            touch=name=='fingers'
            width,height=(390,844) if touch else (1366,768)
            with game(width,height,is_mobile=touch,has_touch=touch,pure=name=='street',
                      reduced_motion='reduce' if touch else 'no-preference') as page:
                page.evaluate('quiet=>S.quiet=quiet',name not in ['motion','fingers','afterplay'])
                globals()[name](page)
                print('PASS',name,flush=True)
