"""窗花是我剪的那一朵。摆放、更换、挪动和读档后，现场说清作品与位置。"""
from play import Player,game,browser_pool
from dawn_beacons import active
from dawn_attic import tap,arrive,open_drawer,verify_image,layout,spot


def place(p,color=2):
    t=Player(p)
    active(t)
    t.url(p.evaluate("address('nwsDesk')"))
    t.route('nwsDesk')
    t.cmd('nwsInk',color)
    t.cmd('nwsHang')
    assert p.evaluate('S.tasks.nws.hung.ink')==color
    arrive(t)
    open_drawer(p)
    tap(p,'attic')
    verify_image(p,'nws')
    tap(p,'atticPlace:Pane')
    tap(p,'atticSee')


def check(p,color):
    place(p,color)
    name=('朱砂','靛青','松绿')[color]+'窗花'
    for key,where in [('Pane','窗前'),('Book','书架'),('Table','圆桌')]:
        mark=p.locator('[data-spot=attic'+key+']')
        assert mark.get_attribute('aria-label')==where+' · '+name,mark.get_attribute('aria-label')
        assert mark.get_attribute('title')==mark.get_attribute('aria-label')
        assert p.locator('#rvNearby .use').inner_text()==where+' · '+name
        spot(p,'attic'+key)
        verify_image(p,'nws')
        layout(p)
        if key=='Table':break
        tap(p,'atticEdit')
        tap(p,'atticPlace:'+('Book' if key=='Pane' else 'Table'))
        tap(p,'atticSee')
    assert p.evaluate("S.river.flags.atticTable==='nws'&&checkState(S)")
    p.reload()
    p.locator('[data-spot=atticTable]').wait_for(state='attached')
    assert p.get_attribute('[data-spot=atticTable]','aria-label')=='圆桌 · '+name


if __name__=='__main__':
    with browser_pool():
        for i,w in enumerate((1366,320,390)):
            with game(w,844,story=True,reduced_motion='reduce',is_mobile=w<=400,has_touch=w<=400) as p:
                check(p,i)
                print('PASS 三处窗花',i,w,flush=True)
