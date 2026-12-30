"""第一份比对到图栏、原楼和代转，自然输入、可逆的阅读层次。"""
from play import game,Player
from river import tap,spot,photos,scene,full_web
import sys


def open_scraps(p):
    key=p.locator('button[data-act=folder]:has(#count):visible')
    assert key.count()==1 and key.evaluate("""key=>{
        const r=key.getBoundingClientRect()
        return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight&&
            key.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
    }"""), '当前剪贴簿按钮应在视口内且可直接操作'
    key.click()


def early(p,side='L'):
    t=Player(p)
    tap(p,'skip')
    photos(p,side)
    t.link('quote');t.cmd('compare')
    t.key('#wipe','Home');t.key('#wipe','End');t.cmd('pair')
    assert p.locator('#inside .rvSnap').count()==2
    assert not p.is_visible('#inside [data-go=correction]')
    assert not p.is_visible('#inside .scrap-source')
    assert p.is_visible('#inside [data-go=ledger]')
    t.click('#inside .rvSnap summary')
    assert p.is_visible('#inside .scrap-source')
    t.cmd('close');p.reload();open_scraps(p)
    assert not p.is_visible('#inside [data-go=correction]')
    assert p.is_visible('#inside [data-act=pin]')
    t.link('ledger')
    assert p.locator('.ticketPhotos canvas:visible').count()==2
    assert '图址换了内容' not in p.inner_text('#paper')
    assert not p.is_visible('#paper .site-mast [data-go=now]')
    assert not p.is_visible('#paper [data-w=openGate]')
    tap(p,'replacement')
    t.cmd('path',1);assert not t.active('path')
    t.cmd('path',2);assert not t.active('path')
    t.cmd('path',0)
    assert t.active('path') and not p.is_visible('#paper [data-w=openGate]')
    tap(p,'returnPhoto')
    assert '37□□' in p.inner_text('.ticketReview')
    t.link('topic');tap(p,'torn');t.cmd('close');t.cmd('back');t.route('ledger')
    assert p.is_visible('#paper [data-w=openGate]')
    p.reload()
    assert p.is_visible('#paper [data-w=openGate]')
    open_scraps(p)
    assert not p.is_visible('#inside [data-go=correction]')
    t.cmd('close')
    tap(p,'openGate');spot(p,'gate');tap(p,'bill');tap(p,'screening')
    assert '3716' in p.inner_text('#r-show') and p.is_visible('.gate-paper [data-go=seek]')
    t.link('seek');t.cmd('only')
    assert p.locator('.qr-stamp').count()==15
    assert p.is_visible('.rvYearsLead [data-go=missing]')
    assert not p.is_visible('[data-w=years]')
    t.cmd('start');tap(p,'tools');open_scraps(p)
    assert p.is_visible('#inside [data-go=correction]')
    t.cmd('close')
    assert p.evaluate('paper.scrollWidth<=paper.clientWidth+1')


def reset(p):
    t=Player(p)
    tap(p,'skip');photos(p)
    t.cmd('start');t.cmd('storage');t.cmd('reset');t.cmd('resetOK')
    p.reload();scene(p,'opening')
    full_web(p);t.cmd('more');t.cmd('storage');t.cmd('reset');t.cmd('resetOK')
    p.reload();scene(p,'opening')
    assert p.evaluate("QCWorld.classic() && !S.shot")
    assert p.is_visible('[data-w=nextBeat]')
    tap(p,'skip');t.route('camera')
    assert not p.is_visible('#river') and p.is_visible('#tools [data-act=more]')


def relay(p):
    from witness import letter
    letter(p)
    t=Player(p)
    assert p.is_visible('#inside .rvReturn')
    assert '只寄给我' in p.inner_text('#inside')
    assert '菜场' in p.inner_text('#inside .rvReturn')
    assert not p.locator('#inside .rvReturn details').count()
    reasons=('没了署名和原话','只好退回去','今晚你对上了会员号','我这里没记载')
    assert not any(text in p.inner_text('#inside') for text in reasons)
    t.key('#inside .mail-archive summary','Enter')
    note=p.inner_text('#inside .mail-archive')
    assert all(text in note for text in reasons),note
    t.cmd('close');t.link('register','.parcel-sent ')
    t.route('register')


if __name__=='__main__':
    for name in sys.argv[1:] or ['desk','phone','reset','relay']:
        w,h=(390,844) if name=='phone' else (1366,768)
        with game(w,h,story=True) as p:
            if name in ['desk','phone']:early(p,'R' if name=='phone' else 'L')
            else:globals()[name](p)
            print(name,'PASS',flush=True)
