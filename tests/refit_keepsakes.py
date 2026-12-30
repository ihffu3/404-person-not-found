"""离线核对借阅卡、成品和相册。python -B tests/refit_keepsakes.py"""
import argparse
import json
from pathlib import Path
from desk import backup, put
from play import Player, browser_pool, game
from river import scene, spot, tap


def check_card(p, where):
    fold = p.locator(where + ' .lab-fold')
    assert fold.count() == 1
    # 一张纸上的对折印迹，不能用另外摆在旁边的桌宠代替。
    assert not fold.locator('em,[data-lab-claw]').count(), fold.inner_html()
    c = fold.locator('canvas[role=img]')
    assert '折痕' in c.get_attribute('aria-label') and '还' in c.get_attribute('aria-label')
    assert c.evaluate("""c=>{
        const {width:w,height:h}=c, px=c.getContext('2d').getImageData(0,0,w,h).data;
        const red=(x,y)=>{const i=(y*w+x)*4;return px[i]>px[i+1]*1.45&&px[i]>px[i+2]*1.35&&px[i+3]>120};
        const count=(l,t,r,b)=>{
          let n=0;
          for(let y=Math.round(t*h);y<b*h;y++)for(let x=Math.round(l*w);x<r*w;x++)n+=red(x,y);
          return n/(w*h)
        };
        return w>=280&&h>=140&&count(.08,0,.38,.4)>.005&&count(.62,0,.92,.4)>.005&&
          count(.40,.35,.6,.77)>.01&&count(.60,.5,.84,.8)>.005;
    }""")
    return c.evaluate("c=>c.toDataURL()")


def original(t, key, source, *labels, origin='#giftKey'):
    p = t.p
    # 刚提交的作品会把回执滚到眼前。等街坊图记完当前页的位置，再比对相册前后的整份进度。
    p.wait_for_function("""()=>{
        const recent=S.tasks.atlas?.book?.[0];
        return !recent || recent.id!==here().id || S.hidden || paper.dataset.page!==here().id ||
            recent.top===paper.scrollTop
    }""")
    before = p.evaluate('JSON.stringify(S.tasks)')
    t.click(origin)
    album = p.locator('#inside .den-album')
    assert not p.locator('#inside,.den-album,.den-album figure,.den-large,.den-album figcaption').evaluate_all(
        "els=>els.some(el=>el.scrollWidth>el.clientWidth+2)")
    assert album.get_attribute('data-photo-key') == key
    caption = album.locator('figcaption span').first.inner_text()
    assert album.get_attribute('data-source') == 'work', (key, caption)
    assert all(word in caption for word in labels), (key, labels, caption)
    canvas = album.locator('.den-large canvas')
    assert canvas.get_attribute('aria-label') == caption
    image = canvas.evaluate("c=>c.toDataURL()")
    if source and key=='bth':
        # 相条的四张都必须是寄出的那一格，包含本局的贴纸位置和站位。
        assert canvas.evaluate("""(c,selector)=>{
            const originals=[...document.querySelectorAll(selector)];
            if(originals.length!==4)return false;
            return originals.every((item,i)=>{
                const {width:w,height:h}=item, dx=(c.width-2*w)/3,dy=(c.height-2*h)/3;
                const part=c.getContext('2d').getImageData(dx+i%2*(w+dx),dy+(i>>1)*(h+dy),w,h).data;
                const photo=item.getContext('2d').getImageData(0,0,w,h).data;
                return photo.every((value,n)=>part[n]===value)
            })
        }""",source)
    elif source:
        assert image == p.locator(source).first.evaluate("c=>c.toDataURL()"), key
    p.keyboard.press('Escape')
    assert before == p.evaluate('JSON.stringify(S.tasks)'), key
    return image


def classroom(t):
    p = t.p
    t.cmd('start')
    tap(p,'places')
    spot(p,'d3')
    tap(p,'walk:classroom')
    scene(p,'classroom')
    spot(p,'lab')
    tap(p,'seats')
    for n in (7,8,14):
        spot(p,'pc'+str(n))
        tap(p,'seat:'+str(n))
        if n!=14: tap(p,'resume')
    tap(p,'blueNote')
    assert '楼下的生物课' in p.inner_text('#rvPanel')
    tap(p,'bend')
    card = check_card(p,'#rvPanel')
    tap(p,'showCrab')
    tap(p,'claw:2')
    p.locator('#paper[data-page="labPress"]:visible').wait_for(timeout=6000)
    t.cmd('labClaw',1)
    original(t,'lab','#labTask canvas','蓝尺钳','抱在怀里')
    t.url(p.evaluate("address('labCard')"))
    assert card == check_card(p,'#paper')


def handover(t):
    p=t.p
    t.url('bbs.qc/wedDesk')
    give=p.locator('[data-act=wedGive]')
    def bounds():
        return give.evaluate("""el=>{
            const b=el.getBoundingClientRect(),desk=el.closest('.wedDesk').getBoundingClientRect();
            return [b.left-desk.left,b.top-desk.top,b.width,b.height]
        }""")
    for n in range(4):
        if n: t.cmd('wedNext')
        p.locator('.wedTray').evaluate("el=>el.scrollIntoView({block:'center'})")
        before=bounds()
        old=give.bounding_box()
        t.cmd('wedPick',n)
        after=bounds()
        assert all(abs(a-b)<1 for a,b in zip(before,after)), (p.viewport_size,n,before,after)
        assert give.inner_text().startswith('递出')
        if p.viewport_size['width']>=1000:
            new=give.bounding_box()
            assert abs(old['y']-new['y'])<=1, (old,new)
        t.cmd('wedGive')
    assert p.evaluate('S.tasks.wed.sent===15')


def first_floor(t):
    p=t.p
    t.url('paper.qc/cnrDesk')
    corner(t)
    for source in ('.cnrCard','#r-cnrThank','#r-cnrTeacher','#r-hutcoin-2'):
        if source.startswith('#'):
            t.url(p.evaluate("k=>address(k)",source[3:]))
        key=p.locator(source+' [data-go=cnrAsk]')
        assert key.count()==1 and '首楼' in key.inner_text(), source
        key.click()
        t.route('cnrAsk')
        assert p.evaluate("!here().anchor||here().anchor==='cnrAsk'")
        assert '缺了块' in p.inner_text('#r-cnrAsk')
        assert '穿凳子腿上' in p.inner_text('#paper') and '擦黑板' in p.inner_text('#paper')


def wedding(t, variant=1):
    for n in range(4):
        if n: t.cmd('wedNext')
        t.cmd('wedPick',n)
        t.cmd('wedGive')
    t.cmd('wedTrim',variant)
    t.cmd('wedSave')


def corner(t, variant=1):
    t.cmd('cnrSlip',1)
    for _ in range(3): t.cmd('cnrShift',1)
    t.cmd('cnrTime',1)
    t.cmd('cnrSeal',variant)


def crab(t, variant=1):
    for n in (7,8,14): t.cmd('labSeat',n)
    t.link('labCard')
    t.cmd('labFold')
    t.link('labPress')
    t.link('relayPic')
    t.cmd('drawCrab',variant+1)
    t.link('labPress')
    t.cmd('labClaw',variant)


def fresh(t,key):
    p=t.p
    if key=='lab':
        t.url(p.evaluate("address('labMap')"))
        crab(t,0)
        def change(n):
            t.url(p.evaluate("address('relayPic')"))
            t.cmd('drawCrab',n+1)
            t.link('labPress')
            t.cmd('labClaw',n)
        source='#labTask canvas'
        names=[('红豆钳','高高举起'),('蓝尺钳','抱在怀里'),('金色大钳','当成帽子')]
    elif key=='cnr':
        t.url('paper.qc/cnrDesk')
        corner(t,0)
        def change(n): t.cmd('cnrSeal',n)
        source='.cnrCard [data-cnr=mark]'
        names=[('黄胶鞋','存样 · 停售'),('黄胶鞋','旧刊留底'),('黄胶鞋','此款过期')]
    else:
        t.url('bbs.qc/wedDesk')
        wedding(t,0)
        def change(n):
            t.cmd('wedTrim',n)
            t.cmd('wedSave')
        source='.wedGift [data-wed=gift]'
        names=[('第八桌','红灯笼'),('第八桌','纸拉花'),('第八桌','双喜鹊')]
    frames=set()
    for n in (0,2,1):
        if n: change(n)
        image=original(t,key,source,*names[n])
        assert image not in frames
        frames.add(image)
    if key=='wed':
        t.cmd('wedTrim',2)
        assert image==original(t,key,source,*names[1])
        t.cmd('wedAgain')
        assert image==original(t,key,source,*names[1])
    p.reload()
    assert image==original(t,key,source,*names[1])
    check_shelf(t,key,image,names[1])


def check_shelf(t,key,image,names):
    p=t.p
    t.url('u.wind/me')
    t.cmd('denPut',key)
    open_album=f'[data-act=denAlbum][data-val="{key}"]'
    assert image==original(t,key,None,*names,origin=open_album)
    t.cmd('denReplay',key)
    assert p.evaluate("Q.practicing()&&!S.tasks.echo")
    if key in EXHIBITS:
        create(t,key,2)
    else:
        {'wed':wedding,'lab':crab,'cnr':corner}[key](t,2)
    assert p.evaluate("!Q.albumItems().length")
    t.cmd('denExit')
    assert image==original(t,key,None,*names,origin=open_album)
    blob=backup(t)
    put(p,blob)
    t.cmd('loadOK')
    t.route('den')
    assert image==original(t,key,None,*names,origin=open_album)


EXHIBITS={
    'bth':('bthBox','bthStrip','.bth-pins [data-bth^="saved/"]',('四连张','纸花')),
    'ocm':('ocmShop','ocmAsk','[data-ocm=gift]',('清早','月牙')),
    'hct':('hctShop','hctAsk','.hct-reply [data-hct=photo]',('齐耳','中分')),
    'mth':('mthSlip','guest-3','[data-mth-art=gift]',('蓝夜弯月','合翅')),
    'cnd':('cndDesk','cndDesk','[data-cnd-photo]',('一节车变成了两节',)),
}


def create(t,key,variant):
    p=t.p
    page=EXHIBITS[key][0]
    t.url(p.evaluate('k=>address(k)',page))
    c=t.cmd
    if key=='bth':
        c('bthLid');c('bthWho',0);c('bthTry')
        for i in range(4):
            c('bthSky',i);c('bthSeat');c('bthStamp',i+1);c('bthMove');c('bthSnap')
        c('bthPick',variant);c('bthStamp',6);c('bthSwap');c('bthSnap');c('bthSend')
    elif key=='ocm':
        c('ocmSnap');c('ocmCap',0);c('ocmSeal',2);c('ocmSnap');c('ocmJudge',3)
        c('ocmTime',variant);c('ocmStyle',variant);c('ocmSnap')
    elif key=='hct':
        c('hctGuest',variant)
        c('hctOpt',1 if variant==1 else 0);c('hctMode',1)
        c('hctOpt',3 if variant==1 else 0);c('hctMode',3);c('hctOpt',2);c('hctKeep')
    elif key=='mth':
        c('mthTurn');c('mthWing',1)
        t.link('mthLens');c('mthDepth',2)
        t.link('mthScene');c('mthMove','l');c('mthTone',variant);c('mthPose',variant);c('mthOffer')
    elif key=='cnd':
        c('cndPark',0)
        for n in range(8):
            if variant==1 and n==4: c('cndPark',24)
            c('cndStep')
        c('cndSubmit')
    assert p.evaluate('k=>Q.atlasEntries().some(r=>r.key===k&&r.echo)',key), key


def exhibit(t,key):
    p=t.p
    _,item,source,names=EXHIBITS[key]
    create(t,key,1)
    image=original(t,key,None,*names)
    # 先改底稿再回看。没按快门或寄出前，抽屉不能换成未完成的新图。
    control={'bth':('bthAgain',),'ocm':('ocmTime',2),'hct':('hctReset',),
             'mth':('mthTone',2),'cnd':('cndAgain',)}
    t.cmd(*control[key])
    assert image==original(t,key,None,*names)
    p.reload()
    t.url(p.evaluate('k=>address(k)',item))
    assert image==original(t,key,source,*names)
    check_shelf(t,key,image,names)


def restored(t,path):
    p=t.p
    put(p,path.read_bytes())
    t.cmd('loadOK')
    tasks=p.evaluate('S.tasks')
    totals=p.evaluate("""()=>{
        const rows=Q.atlasEntries(),before=JSON.stringify(S.tasks);
        return [rows.length,rows.reduce((n,r)=>n+r.replies.length,0),rows.filter(Q.completedWork).length,
            JSON.stringify(S.tasks)===before]
    }""")
    assert totals==[111,266,43,True], totals
    # 全城合档只合并支线。桌宠可能被收起，实际的装束仍保留在桌面蟹图层。
    samples=[('lab','labPress','#pet canvas'),('cnr','cnrDesk','[data-cnr=mark]'),
             ('wed','wedDesk','[data-wed=gift]')]
    samples.extend((k,item,src) for k,(_,item,src,_) in EXHIBITS.items())
    for w,h,size in [(1366,768,1),(390,844,2),(320,675,2)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.evaluate("size=>{S.size=size;refresh()}",size)
        for key,step,source in samples:
            t.url(p.evaluate("k=>address(k)",step))
            original(t,key,source)
    for key in ['crab']+[k for k,_,_ in samples]:
        assert tasks[key]==p.evaluate("k=>S.tasks[k]",key), key


def missing(t):
    # 早期版本只剩收到回信的标志。没有留存原画时，不从草稿或默认值推测。
    p=t.p
    data=json.loads(backup(t))
    data['desk']['tasks'].update(bth={'done':True},ocm={'done':True},hct={'done':True},
                                 mth={'gift':True},lab={'claw':1},wed={'done':True},cnr={'correct':True})
    put(p,json.dumps(data).encode())
    t.cmd('loadOK')
    t.url('u.wind/me')
    assert not p.locator('[data-act=denPut]:is([data-val=wed],[data-val=cnr],[data-val=cnd])').count()
    for key in ('bth','ocm','hct','mth','lab'):
        t.cmd('denPut',key)
        t.cmd('denAlbum',key)
        album=p.locator('#inside .den-album')
        assert album.get_attribute('data-source')=='stamp'
        assert '原图未留存' in album.locator('figcaption').inner_text()
        t.cmd('close')


if __name__=='__main__':
    arg=argparse.ArgumentParser()
    arg.add_argument('cases',nargs='*')
    arg.add_argument('--combined',type=Path)
    opts=arg.parse_args()
    with browser_pool():
        for key in opts.cases or ['classroom','handover','first_floor','wed','cnr','lab',*EXHIBITS,'missing']:
            if key=='handover':
                for w,h,z,pure in [(1366,768,1,True),(1920,1080,1,False),(320,675,1,True),
                                   (390,844,1.5,False),(390,844,2,True),(320,675,2,False)]:
                    with game(w,h,pure=pure) as p:
                        p.evaluate("z=>{S.size=z;refresh()}",z)
                        handover(Player(p))
                print('PASS handover × 6',flush=True)
                continue
            with game(pure=key!='classroom') as p:
                if key=='classroom': classroom(Player(p))
                elif key=='first_floor': first_floor(Player(p))
                elif key=='missing': missing(Player(p))
                elif key in EXHIBITS: exhibit(Player(p),key)
                else: fresh(Player(p),key)
                print('PASS',key,flush=True)
        if opts.combined:
            with game(pure=True) as p:
                restored(Player(p),opts.combined)
                print('PASS 全城旧档',flush=True)
