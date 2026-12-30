"""从广告一路拐到萤火虫，底栏保留本标签刚才查过的那一桌。"""
from play import game,Player,browser_pool
from dawn_beacons import active
from refit_parcel import visit


def leave(p):
    active(Player(p))
    visit(p,'proof')
    visit(p,'cnrOrders')
    assert not p.is_visible('#deskReturn')
    visit(p,'cnrDesk')
    visit(p,'cnrAsk')
    visit(p,'cnrThank')
    visit(p,'rskRink')
    visit(p,'rskRink-6')
    visit(p,'flyInvite')
    visit(p,'flyPond')


def inspect(p):
    assert p.is_visible('#status #deskReturn[data-go=proof]')
    assert '校样' in p.inner_text('#deskReturn')
    assert p.is_visible('#light') and p.is_visible('#logKey')
    assert p.evaluate("""()=>['deskReturn','status','tray'].every(id=>{
        const a=$(id),r=a.getBoundingClientRect();
        return a.scrollWidth<=a.clientWidth+2&&r.x>=-1&&r.right<=innerWidth+1
    })""")


def check(p,w):
    leave(p)
    t=Player(p)
    inspect(p)
    p.reload()
    t.route('flyPond')
    inspect(p)
    p.locator('#deskReturn').press('Enter')
    t.route('proof')
    assert not p.is_visible('#deskReturn')
    t.cmd('back')
    t.route('flyPond')
    inspect(p)
    visit(p,'seek')
    visit(p,'cnrAsk')
    visit(p,'rskRink')
    assert p.is_visible('#deskReturn[data-go=seek]')
    p.evaluate("S.guest=true;refresh()")
    assert not p.is_visible('#deskReturn')
    print('PASS 从支线回校样、更新停靠处、游客边界',w)


if __name__=='__main__':
    with browser_pool():
        for w in (768,320,393,1440):
            with game(w,850,story=True,reduced_motion='reduce') as p:
                check(p,w)
