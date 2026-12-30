"""雨季三段外拍。取景、选帧、借伞回话与自己收下的样片互不覆盖。"""
from play import Player,game,browser_pool
from dawn_press import visit
from desk import backup,put
import sys,json

pairs=[('气筒','车铃'),('剪刀','补丁'),('桂花','冰碗')]
filmed=['ndlColumn-5','sewshop-2','finTurn-6']


def take(t,i):
    t.enter('umbTrip',i)
    if i==0:t.enter('umbTurn',1)
    elif i==1:t.enter('umbLook',5);t.enter('umbTurn',2)
    else:t.enter('umbLook',2);t.enter('umbLook',6)
    t.enter('umbShoot')


def shot(p,scope,i):
    snap=p.locator(scope+' [data-umb-still]')
    assert snap.count()==1 and snap.is_visible(),(scope,i)
    assert all(x in snap.get_attribute('aria-label') for x in pairs[i])
    assert snap.evaluate("""e=>e.width>=220&&e.height>=110&&
        e.closest('[data-umb-slot]').scrollWidth<=e.closest('[data-umb-slot]').clientWidth+1&&
        paper.scrollWidth<=paper.clientWidth+1""")
    return snap.evaluate('e=>e.toDataURL()')


def flip(p):
    btn=p.locator('[data-act=umbFlip]')
    if p.viewport_size['width']<900:btn.tap()
    else:btn.press('Enter')
    assert btn.is_visible()


def suite(p):
    t=Player(p)
    visit(t,'umbWalk')
    t.enter('umbShoot')
    assert not p.locator('[data-umb-still]').count()
    pics=[]
    for i in [0,1,2]:
        take(t,i)
        assert p.locator('.umbFilm [data-umb-still]').count()==1,'成功后只剩伞面，缺实拍底片'
        assert p.locator('.umbFilm [data-umb-still]').evaluate("""e=>{
            const a=e.getBoundingClientRect(), b=paper.getBoundingClientRect()
            return Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>a.height*.48
        }""")
        start=shot(p,'.umbFilm',i)
        flip(p);mid=shot(p,'.umbFilm',i)
        flip(p);last=shot(p,'.umbFilm',i)
        pics.extend([start,mid,last])
        flip(p)
        assert shot(p,'.umbFilm',i)==start
        if i==0:
            t.enter('umbRetake')
            assert p.locator('.umbDisc').is_visible()
            t.enter('umbTurn',1);t.enter('umbShoot')
            assert not p.locator('[data-umb-still]').count()
            assert p.evaluate('S.tasks.umb.shots')==[0]
            t.enter('umbTrip',0)
            assert shot(p,'.umbFilm',0)==start
            t.link('umbLoan')
            assert p.locator('.umbMail').is_visible() and not p.locator('[data-act=umbGive]').count()
            t.link('umbWalk','.umbMail ')
    assert len(set(pics))==9
    flip(p)
    p.reload()
    assert shot(p,'.umbFilm',2)==pics[7]
    t.link('umbLoan','.umbFilm ')
    for i in range(3):
        t.enter('umbWho',i)
        t.enter('umbColor',i)
        chosen=shot(p,'.umbRack',i)
        assert chosen==pics[i*3+int(i==2)]
        t.enter('umbGive')
        t.route('umbLoan')
        thanks=p.locator('.umbThank')
        assert thanks.is_visible() and thanks.evaluate('e=>e===document.activeElement')
        assert thanks.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        t.link(filmed[i],'.umbTags ')
        assert shot(p,'#r-'+filmed[i]+' .umbMail',i)==chosen
        assert not p.locator('.umbMail [data-act=umbFlip]').count()
        t.link('umbLoan','.umbMail ')
        assert p.locator('[data-act=umbGive]').is_disabled()
    flip(p)
    assert shot(p,'.umbRack',2)==pics[8]
    assert p.locator('[data-act=umbGive]').is_enabled()
    t.link('finTurn-6','.umbTags ')
    assert shot(p,'.umbMail',2)==pics[7]
    t.link('umbLoan','.umbMail ')
    t.enter('umbGive');p.reload()
    t.route('umbLoan')
    assert '筷子' in p.inner_text('.umbThank')
    t.link('finTurn-6','.umbTags ')
    assert shot(p,'.umbMail',2)==pics[8]
    assert p.evaluate('S.tasks.umb.gifts.join("")==="012"&&checkState(S)')
    t.url('nav.qc/correction')
    t.enter('guestSearch')
    visit(t,'umbWalk')
    assert not p.locator('[data-umb-still],[data-act=umbGive],[data-act=umbFlip]').count()
    t.enter('exitGuest')
    t.enter('umbTrip',2)
    assert shot(p,'.umbFilm',2)==pics[8]


def legacy(p):
    t=Player(p)
    visit(t,'umbWalk')
    for i in range(3):take(t,i)
    t.link('umbLoan','.umbFilm ')
    t.enter('umbGive')
    obj=json.loads(backup(t))
    u=obj['desk']['tasks']['umb']
    for key in ('adjust','frames','prints'):u.pop(key,None)
    put(p,json.dumps(obj).encode());t.enter('loadOK')
    t.url('paper.qc/ndlColumn')
    original=shot(p,'.umbMail',0)
    t.link('umbLoan','.umbMail ')
    assert shot(p,'.umbRack',0)==original
    assert p.locator('[data-act=umbGive]').is_disabled() and p.evaluate('checkState(S)')


if __name__=='__main__':
    modes=dict(desk=(1366,768),mobile=(390,844),small=(320,675),tablet=(820,1180),old=(1200,880))
    with browser_pool():
        for key in sys.argv[1:] or modes:
            w,h=modes[key]
            with game(w,h,has_touch=w<900,is_mobile=w<900,reduced_motion='reduce') as p:
                p.set_default_timeout(6200)
                if key=='small':p.evaluate('S.size=2;refresh()')
                (legacy if key=='old' else suite)(p)
                print(key,'passed',flush=True)
