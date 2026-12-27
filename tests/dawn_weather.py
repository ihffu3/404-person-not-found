"""发稿台、读者版和游客各翻一份《江上天气》。只用离线隔离档。"""
from pathlib import Path
import sys

from edition import old_desk
from feedback import in_view
from play import game, browser_pool, Player
from projection import simple
from refit_ending import identity, public_text
from refit_scene import size
from river import scene, tap


COLUMN = '[data-weather-column]'


def snap(p, tag):
    if '--screens' in sys.argv:
        out = Path(__file__).resolve().parents[1] / 'work/checks/dawn/sky5'
        out.mkdir(exist_ok=True, parents=True)
        p.screenshot(path=out / f"{tag}-{p.viewport_size['width']}.png")


def no_column(p):
    assert not p.locator(COLUMN).count()
    assert p.evaluate("typeof Q.weatherColumn==='function' && Q.weatherColumn()===''")


def anonymous(p):
    # 两条路线应能只用公开决定印出完全一样的报栏。读信、信封、自取等字段即失败。
    assert p.evaluate("""()=>{
        const state=S,copy=Q.weatherColumn();
        try{
            S=new Proxy(state,{get(o,k){
                if(!['ending','guest'].includes(k))throw new Error('不属于公开报样的字段 '+k);
                return o[k]
            }});
            return copy!=='' && Q.weatherColumn()===copy
        }finally{S=state}
    }""")


def read(p, name, touch=False):
    col = p.locator(COLUMN)
    assert col.count() == 1 and col.is_visible(), name
    mark = identity(p)
    narrow = p.viewport_size['width'] <= 390
    assert col.evaluate("e=>e.open") != narrow, name
    h = col.bounding_box()['height']
    assert h <= (77 if narrow else 175), (name, h)
    assert '江上天气' in col.inner_text()
    if narrow:
        snap(p, name + '-folded')
        col.locator('summary').press('Enter')
        p.evaluate("()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))")
        area = p.locator('#popup' if name == 'proof' else '#paper').bounding_box()
        opened = col.bounding_box()
        assert area['y'] <= opened['y'] and opened['y']+opened['height'] <= area['y']+area['height']+1, (
            '展开后应能同时看见图、气象纸带和报亭边的回话', name, area, opened)
    forecast = col.locator('time[datetime="2023-08-18"]')
    assert forecast.is_visible() and '8月18日预报' in forecast.inner_text(), '跨到次日的纸带要标预报日期'
    bar = col.get_by_role('slider')
    umbrella = col.get_by_role('checkbox')
    picture = col.locator('canvas')
    assert '纸带' in bar.get_attribute('aria-label') and '伞' in umbrella.get_attribute('aria-label')
    assert not umbrella.is_checked()
    assert abs(bar.bounding_box()['y'] - umbrella.bounding_box()['y']) < 2, '纸带和试伞应排在同一行'
    snap(p, name)
    def frame(i):
        assert int(bar.input_value()) == i, (name, i)
        words = col.inner_text()
        assert ('清晨','午后','薄暮')[i] in bar.get_attribute('aria-valuetext')
        assert ('雾','雨','霞')[i] in words and '伞' in words, words
        label = picture.get_attribute('aria-label')
        assert label and ('雾','雨','霞')[i] in label, label
        html = col.inner_html()
        assert not any(word in html for word in ('原刊','旧闻','旧网摘','停航','黄雨衣','乘船','末班','勘误',
            '七秒','二两冰','取件','原信箱','录音','私信','交班','失踪','启事','母亲','七格','00:49','签收'))
        assert col.evaluate("""e=>[e,...e.querySelectorAll('*')].every(n=>
            !n.clientWidth||n.scrollWidth<=n.clientWidth+2)"""), (name, i, words)
        assert picture.evaluate("""c=>new Set(new Uint32Array(
            c.getContext('2d').getImageData(0,0,c.width,c.height).data.buffer)).size>30""")
        return (col.text_content(), label, picture.evaluate("e=>e.toDataURL()"))

    start = frame(0)
    initial = bar.bounding_box()
    if touch:
        box = bar.bounding_box()
        p.touchscreen.tap(box['x']+box['width']/2, box['y']+box['height']/2)
    else:
        bar.press('ArrowRight')
    middle = frame(1)
    if touch:
        umbrella.tap()
    else:
        umbrella.press('Space')
    assert umbrella.is_checked()
    dry = frame(1)
    assert middle[0] != dry[0] and middle[2] != dry[2]
    if name=='guest':
        snap(p, 'rain')
    bar.press('End')
    late = frame(2)
    assert len({start[2], dry[2], late[2]}) == 3
    assert abs(bar.bounding_box()['y'] - initial['y']) < 1, '时段切换不能挪动玩家手下的纸带'
    if name=='guest':
        snap(p, 'sunset')
    umbrella.press('Space')
    if touch:
        bar.press('Home')
    else:
        box = bar.bounding_box()
        y = box['y'] + box['height']/2
        p.mouse.move(box['x'] + box['width']*5/6, y)
        p.mouse.down()
        p.mouse.move(box['x'] + box['width']/6, y, steps=12)
        p.mouse.up()
    assert frame(0) == start
    if narrow:
        col.locator('summary').press('Space')
        assert not col.evaluate("e=>e.open")
    assert mark == identity(p), '读报不得改信件、游戏时间或剧情进度'
    return (start, middle, dry, late)


def seal(t, branch):
    t.enter('envelope', branch[1])
    t.enter('preview')
    assert not t.p.locator('#inside '+COLUMN).count(), '双联终校只留摘要'
    t.enter('seal')
    if not t.p.evaluate('QCWorld.classic()'):
        scene(t.p, 'finale')
        tap(t.p, 'leaveFilm')
    t.route('correction')
    assert t.p.evaluate('S.ending') == branch


def route(branch, phone=False):
    width, height = (320,675) if phone else (1366,768)
    with game(width, height, pure=not phone, reduced_motion='reduce', has_touch=phone,
              is_mobile=phone) as p:
        t = Player(p)
        if phone:
            simple(t)
        else:
            old_desk(t, True)
        size(p, 2 if phone else 1)
        no_column(p)
        t.enter('public', 'x')
        assert not p.locator(COLUMN).count()
        t.enter('edSample')
        single = read(p, 'proof', phone)
        public_text(p.inner_text('#inside'), branch)
        assert not p.evaluate('S.story.envelope || S.ending || S.guest')
        t.key('#inside .splitfoot [data-act=close]', 'Enter')
        t.enter('public', 'c')
        t.enter('edSample')
        no_column(p)
        t.cmd('close')
        t.enter('public', 'x')
        seal(t, branch)
        anonymous(p)
        if not phone:
            in_view(p, '.dawn-envelope [data-act=mail]')
        assert read(p, 'issued', phone) == single
        t.enter('guestSearch')
        t.url('nav.qc/correction')
        assert p.evaluate('S.guest')
        anonymous(p)
        public_text(p.inner_text('.ed-reader'), branch)
        assert read(p, 'guest', phone) == single
        assert not p.locator('.ed-reader .ed-receipt,.ed-reader .dawn-envelope,.ed-reader .rvReturnVisit').count()
        if not phone:
            in_view(p, '.ed-reader [data-go=press]')
        t.enter('exitGuest')
        t.route('correction')
        # 留在薄暮，伞撑着。换页、读信和读档都不该把这个临时姿势带出去。
        col = p.locator(COLUMN)
        if phone:
            col.locator('summary').press('Enter')
        col.get_by_role('slider').press('End')
        col.get_by_role('checkbox').press('Space')
        assert col.get_by_role('checkbox').is_checked()
        t.cmd('mail', branch, area='#paper ')
        assert p.evaluate('S.read.includes(S.ending)')
        t.cmd('close')
        p.reload()
        t.route('correction')
        assert not p.locator(COLUMN+' input[type=checkbox]').is_checked()
        assert p.locator(COLUMN+' input[type=range]').input_value() == '0'
        assert p.evaluate("checkState(S)")
        if phone:
            p.set_viewport_size({'width':812, 'height':390})
            size(p, 2)
            col.locator('summary').tap()
            p.evaluate("()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))")
            in_view(p, COLUMN)
            assert col.get_by_role('slider').is_visible()
            snap(p, 'landscape')
        print('PASS', branch, width, 'proof, reader, guest, reload', flush=True)
        return single


def other():
    with game(pure=True, reduced_motion='reduce') as p:
        t = Player(p)
        old_desk(t, True)
        t.enter('public', 'x')
        t.url('nav.qc/correction')
        no_column(p)
        t.enter('guestSearch')
        t.url('nav.qc/correction')
        no_column(p)
        t.enter('exitGuest')
        t.url('archive.qc/release')
        t.enter('public', 'c')
        seal(t, 'ch')
        no_column(p)
        print('PASS unsigned, guest and correction exclusions', flush=True)


if __name__ == '__main__':
    with browser_pool():
        xs = route('xs')
        xh = route('xh', True)
        assert xs == xh, '两条路线提供的公开文字和图片必须完全相同'
        other()
