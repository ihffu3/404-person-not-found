"""两种完成顺序都走过旧铺、门牌和芦花伯的来信，不预填通关数据。"""
import sys
from play import game, Player, browser_pool
from refit_scene import enter, header, point, size
from river import spot, tap, scene
from walk import stools


def panel(p, name):
    p.locator('#rvPanel:visible').wait_for(timeout=6500)
    assert name in p.inner_text('#rvTitle')
    assert p.locator('#rvPanel .rvBody').evaluate('el=>el.scrollWidth<=el.clientWidth+1')
    return p.inner_text('#rvPanel')


def print_at(p, when):
    old, next_day = when == '2008.08.16', when == '2023.08.18'
    text = panel(p, '北门梅汤摊' if old else '铁锚巷')
    assert when in text
    photo = p.locator('#rvPanel [data-plum-print]')
    label = photo.get_attribute('aria-label')
    assert ('十八号铜摊证' in label) == old
    assert ('三十八号蓝瓷门牌' in label) == (not old)
    assert ('两只暖瓶' in label) == next_day
    # 直接查两块牌和两只暖瓶所在位置的颜色。避免题签改好了，图里却还在同挂两号。
    colors = photo.evaluate("""c=>{
        const g=c.getContext('2d');
        function count(x,y,w,h,ok){
            const a=g.getImageData(x-244,y-51,w,h).data;
            let n=0;
            for(let i=0;i<a.length;i+=4)if(ok(a[i],a[i+1],a[i+2]))n++;
            return n
        }
        return [
            count(321,140,19,13,(r,g,b)=>r>g+45&&g>b+25&&g>100),
            count(348,138,27,17,(r,g,b)=>b>130&&b>g+30&&r<100),
            count(298,107,13,21,(r,g,b)=>r>185&&r>g+70&&b<120),
            count(352,107,13,21,(r,g,b)=>g>105&&g>r+20&&g>b+4)
        ]
    }""")
    assert (colors[0] > 60) == old, colors
    assert (colors[1] > 90) == (not old), colors
    assert (colors[2] > 70) == next_day and (colors[3] > 70) == next_day, colors
    if next_day:
        assert '次晨来信附照' in text and '双份冰' in text
    elif not old:
        assert '店铺目录附照' in text and '明早' in text and '读回信' not in text
    return photo.evaluate('c=>c.toDataURL()')


def address(t):
    p = t.p
    t.route('plumask')
    t.link('plummenu')
    t.cmd('plumturn')
    t.link('plumhire')
    t.cmd('plumcolumn', 1)
    t.link('plumwalk')
    t.cmd('plumshop', 2)
    t.link('plumcard')
    t.cmd('plumroad', 1)
    t.cmd('plumsave')
    assert p.evaluate('!S.tasks.plum.done&&!!S.tasks.plum.error')
    t.cmd('plumnumber', 3)
    t.cmd('plumsave')
    assert p.evaluate('S.tasks.plum.done&&!S.tasks.plum.next')


def meal_first():
    with game(1366, 768, reduced_motion='reduce') as p:
        t = Player(p)
        stools(t)
        enter(p, 'noodle')
        spot(p, 'stl')
        tap(p, 'eat')
        tap(p, 'resume')
        assert '2023' in header(p) and p.evaluate('S.river.flags.ate')
        assert p.get_attribute('[data-spot=plum]', 'aria-label') == '搬迁启事'
        p.mouse.click(*point(p, 338, 89))
        notice = panel(p, '搬迁启事')
        assert '邮差' in notice and '桂花树' in notice
        assert '铁锚巷' not in notice and '38' not in notice
        assert not p.locator('#rvPanel canvas').count()
        tap(p, 'plumView:old')
        old = print_at(p, '2008.08.16')
        assert not p.locator('[data-w="plumView:new"]').count()
        tap(p, 'plumView:notice')
        tap(p, 'look:plum')
        address(t)
        tap(p, 'visit:plum')
        scene(p, 'noodle')
        p.reload()
        scene(p, 'noodle')
        assert p.get_attribute('[data-spot=plum]', 'aria-label') == '新铺留影'
        p.mouse.click(*point(p, 337, 100))
        first = print_at(p, '2023.08.17')
        tap(p, 'plumView:old')
        assert old == print_at(p, '2008.08.16')
        tap(p, 'plumView:new')
        assert first == print_at(p, '2023.08.17')
        tap(p, 'game:plum')
        t.route('plumcard')
        t.cmd('plumnext')
        t.route('plumask')
        assert '给补胎师傅' in p.inner_text('#paper')
        tap(p, 'visit:plum')
        scene(p, 'noodle')
        spot(p, 'plum')
        assert first != print_at(p, '2023.08.18')
        tap(p, 'reply:plum')
        t.route('plumask')
        assert p.evaluate('S.tasks.plum.next&&S.river.flags.ate')


def shop_first():
    with game(390, 844, has_touch=True, is_mobile=True, reduced_motion='reduce') as p:
        t = Player(p)
        size(p, 2)
        enter(p, 'noodle')
        assert '2008' in header(p)
        p.locator('[data-stop=plum]:visible').tap()
        old = print_at(p, '2008.08.16')
        tap(p, 'look:plum')
        address(t)
        t.cmd('plumnext')
        tap(p, 'visit:plum')
        scene(p, 'noodle')
        assert '2008' in header(p)
        assert p.get_attribute('[data-spot=plum]', 'aria-label') == '北门梅汤摊'
        spot(p, 'plum')
        assert old == print_at(p, '2008.08.16')
        tap(p, 'plumView:new')
        print_at(p, '2023.08.18')
        tap(p, 'plumView:old')
        assert old == print_at(p, '2008.08.16')
        p.keyboard.press('Escape')
        assert '2008' in header(p) and not p.evaluate('S.tasks.stl?.done')
        spot(p, 'chair')
        panel(p, '阿芳的六只套凳')


if __name__ == '__main__':
    cases = {f.__name__: f for f in (meal_first, shop_first)}
    with browser_pool():
        for name in sys.argv[1:] or cases:
            cases[name]()
            print('PASS', name, flush=True)
