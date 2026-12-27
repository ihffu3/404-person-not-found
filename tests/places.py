"""从街坊图、网页和地图现场进入同一份故事。"""
from river import tap,spot,scene,photos
from play import game,Player
from sys import argv

def start(p):
    tap(p,'skip');photos(p,'L')
    t=Player(p)
    t.link('quote');t.cmd('compare')
    p.locator('#wipe').press('End');p.locator('#wipe').press('Home')
    t.cmd('pair');t.link('ledger');tap(p,'replacement');t.cmd('path',0)
    tap(p,'returnPhoto');t.link('topic');tap(p,'torn');t.cmd('close');t.cmd('back');t.route('ledger')
    tap(p,'openGate');scene(p,'past')

def gate(p):
    start(p)
    spot(p,'stools');tap(p,'visit:stl')
    scene(p,'noodle')
    spot(p,'stl');tap(p,'hour')
    assert p.evaluate("S.river.flags.noodleAfter")
    tap(p,'film')
    assert not p.evaluate('S.tasks.stl.done')
    tap(p,'resume')
    spot(p,'window');tap(p,'walk:hall')
    scene(p,'hall')
    p.reload();scene(p,'hall')
    tap(p,'web')
    Player(p).route('ledger')

def city(p):
    t=Player(p);t.cmd('start');tap(p,'places');scene(p,'city')
    assert p.locator('#rvSites button').count()==8
    spot(p,'d1');tap(p,'walk:noodle');scene(p,'noodle')
    tap(p,'places');spot(p,'d1');tap(p,'walk:rails')
    scene(p,'rails')
    spot(p,'rod');tap(p,'game:rod');t.route('rodPond')
    assert p.evaluate("here().bench==='rod'&&here().fromScene==='rails'")
    p.reload();tap(p,'visit:rod');scene(p,'rails')
    tap(p,'places');spot(p,'d6');tap(p,'walk:yard')
    scene(p,'yard');tap(p,'web');t.route('rodPond')
    t.cmd('start');tap(p,'simplify')
    assert p.locator('[data-w="visit:rod"]:visible').count()>0

def bowl(p):
    start(p)
    spot(p,'stools');tap(p,'visit:stl')
    scene(p,'noodle')
    spot(p,'stl');tap(p,'hour');tap(p,'film')
    tap(p,'film:out');tap(p,'film:in')
    tap(p,'resume')
    assert p.evaluate("S.tasks.stl.seen===3")
    spot(p,'chair');tap(p,'lift:0');tap(p,'lift:1');tap(p,'lift:2')
    tap(p,'resume')
    spot(p,'sign');tap(p,'stamp')
    tap(p,'resume')
    spot(p,'window');tap(p,'walk:hall');spot(p,'book');tap(p,'receipt')
    t=Player(p)
    for i in [0,1,2]:t.cmd('stlPlace',i)
    t.cmd('stlSign');assert not p.evaluate('S.tasks.stl.done')
    t.cmd('stlAgain')
    for i in [2,1,0]:t.cmd('stlPlace',i)
    t.cmd('stlCount',6);t.cmd('stlOwner',2);t.cmd('stlSign')
    assert not p.evaluate('S.tasks.stl.done')
    t.cmd('stlCount',8);t.cmd('stlSign')
    assert p.evaluate('S.tasks.stl.done&&S.clues.camera')
    tap(p,'visit:stl');scene(p,'noodle');spot(p,'stl');tap(p,'eat')
    tap(p,'resume');p.reload();scene(p,'noodle')
    assert p.evaluate('S.river.flags.ate')
    tap(p,'web');t.route('stlBook')

def cat(p):
    t=Player(p);t.cmd('start');tap(p,'simplify');t.cmd('start');tap(p,'places')
    spot(p,'d6');tap(p,'walk:yard');scene(p,'yard')
    spot(p,'paw');tap(p,'peel:2');tap(p,'resume')
    assert p.evaluate('S.tasks.paw.take.join()')=='2'
    spot(p,'glass');tap(p,'peel:1')
    assert p.evaluate('S.tasks.paw.take.join()')=='2'
    tap(p,'peel:0');tap(p,'resume')
    spot(p,'resident');tap(p,'peel:3');tap(p,'resume')
    p.reload();scene(p,'yard')
    assert p.evaluate('S.tasks.paw.take.length')==3
    spot(p,'exit');tap(p,'peel:5');tap(p,'album')
    t.route('pawSlip');t.cmd('pawBind')
    assert p.evaluate('S.tasks.paw.done')
    tap(p,'visit:paw');scene(p,'yard')
    spot(p,'cat');tap(p,'petCat')
    assert p.evaluate('S.river.flags.petCat')
    tap(p,'resume');spot(p,'exit');tap(p,'walk:roof')
    scene(p,'roof');spot(p,'sky');tap(p,'skyWish');tap(p,'resume')
    spot(p,'exit');scene(p,'yard')
    assert p.evaluate('S.river.flags.skyWish&&S.tasks.paw.done')

def crab(p):
    t=Player(p);t.cmd('start');tap(p,'simplify');t.cmd('start');tap(p,'places')
    spot(p,'d3');tap(p,'walk:classroom');scene(p,'classroom')
    spot(p,'lab');tap(p,'seats')
    for n in [2,7,8,14]:
        spot(p,'pc'+str(n));tap(p,'seat:'+str(n))
        if n==2:assert not p.evaluate('S.tasks.lab?.pass')
        if n==8:
            p.reload();scene(p,'classroom')
        elif n!=14:
            tap(p,'resume')
    assert p.evaluate('S.tasks.lab.pass===3')
    tap(p,'blueNote');tap(p,'bend');tap(p,'showCrab');tap(p,'claw:2')
    p.locator('#paper[data-page="labPress"]:visible').wait_for(timeout=5000)
    assert p.evaluate('S.tasks.lab.stamp&&S.tasks.crab===2&&S.pet===true')
    t.cmd('labClaw',1)
    tap(p,'visit:lab');scene(p,'classroom')
    assert p.evaluate('QCWorld.earned("lab")')
    tap(p,'web');t.route('labPress')
    assert p.evaluate('S.tasks.lab.claw===1')
    p.reload()
    assert p.evaluate('S.tasks.crab===2&&S.tasks.lab.stamp&&S.tasks.lab.pass===3')

def market(p):
    t=Player(p);t.cmd('start');tap(p,'simplify');t.cmd('start');tap(p,'places')
    spot(p,'d2');tap(p,'walk:market')
    spot(p,'guest');tap(p,'takeSoup');tap(p,'resume')
    assert p.evaluate('S.river.flags.carry==="coupon"')
    spot(p,'ndl');tap(p,'cashSoup')
    tap(p,'game:ndl');t.route('ndlMarket')
    tap(p,'visit:ndl');scene(p,'market')
    spot(p,'exit');scene(p,'fair')
    spot(p,'sugar');tap(p,'sugarStar');tap(p,'resume')
    spot(p,'ltn');tap(p,'hangSugar');tap(p,'resume')
    p.reload();scene(p,'fair')
    assert p.evaluate('S.river.flags.hungSugar&&S.river.flags.usedCoupon')
    spot(p,'exit');scene(p,'market')

def page_links(p):
    # 场景按钮既能打开整张网页，也能引用某层回帖，或跳去街坊图。
    t=Player(p);t.cmd('start');tap(p,'simplify')
    for area,place,part,link in [(6,'tailor','box','typThread-2'),
                                 (7,'archive','tape','guest-blue'),
                                 (8,'darkroom','ding','claim-1')]:
        t.cmd('start');tap(p,'places');spot(p,'d'+str(area))
        tap(p,'walk:'+place);scene(p,place);spot(p,part)
        if place=='darkroom':tap(p,'slipDing')
        tap(p,'page:'+link)
        assert not p.is_visible('#river'),link
        t.route(p.evaluate('id=>R[id].page',link))
        assert p.evaluate('id=>here().anchor===id',link)
        post=p.locator('#r-'+link)
        assert post.is_visible() and post.evaluate("""r=>{
            const rect=r.getBoundingClientRect(),box=paper.getBoundingClientRect();
            return rect.bottom>box.top&&rect.top<box.bottom
        }"""),link
    t.cmd('start');tap(p,'places')
    p.evaluate("QCWorld.act('curios')")
    tap(p,'page:atlas');t.route('atlas')
    assert not p.is_visible('#river') and not t.active('number')

def walks(p):
    t=Player(p);t.cmd('start');tap(p,'simplify')
    t.cmd('start');tap(p,'places')
    keys=p.evaluate("Object.keys(QCWorld.houses)")
    assert len(keys)==51,keys
    for key in keys:
        p.evaluate("k=>QCWorld.act('visit:'+k)",key)
        assert p.evaluate("k=>QCWorld.houses[k]===S.river.scene",key)
        assert p.is_visible(f'#rvSites [data-spot="{key}"]'),key
        spot(p,key)
        p.locator('#rvPanel:visible').wait_for(timeout=5500)
        assert len(p.inner_text('#rvTitle'))>0
        assert p.evaluate('QCWorld.validate(S.river,S)')
        tap(p,'resume')
    print('现场入口',len(keys))

if __name__=='__main__':
    for case in argv[1:] or ['gate','bowl','city','cat','crab','market','page_links','walks']:
        with game(1366,768,story=case in ('gate','bowl')) as p:
            globals()[case](p)
            print('OK',case,flush=True)
