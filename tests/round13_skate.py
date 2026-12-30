"""电波糖的回信点明扣子的主人，回到夜场还能从鞋的颜色追到本人。"""
from play import Player,game,browser_pool
from dawn_beacons import active
from refit_parcel import visit


def slide(p):
    t=Player(p)
    active(t)
    visit(p,'rskRink')
    for k in (1,0,1,2,1):
        t.enter('rskGo',k)
    t.link('jukPair-7','.rsk-win ')
    t.route('jukPair')
    return t


def check(p):
    t=slide(p)
    s=p.inner_text('.rsk-stamp')
    assert all(k in s for k in ('灯鞋','妈妈','倒着滑','电波糖')),s
    visit(p,'rskHalf-11')
    t.link('rskFloor')
    t.route('rskFloor')
    assert '黄鞋' in p.inner_text('#paper') and '我妈' in p.inner_text('#paper')
    assert '我妈' in p.locator('#paper [data-go=rskHalf-8]').first.inner_text()
    t.link('rskHalf-8')
    t.route('rskHalf')
    back=p.inner_text('#r-rskHalf-8')
    assert all(k in back for k in ('花护膝','灯鞋','把手')),back
    print('PASS 从两颗扣子认回母女俩')


if __name__=='__main__':
    with browser_pool(), game(768,1024,story=True,reduced_motion='reduce') as p:
        check(p)
