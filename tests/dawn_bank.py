"""撤下专题之后的北栈。python -B tests/dawn_bank.py [xs xh bookmark movement] [--phone --big --shots]"""
import sys

from play import Player, OUT, browser_pool, game
from refit_ending import BRANCHES, old_copy, identity
from river import tap, spot, scene


art = '#rvPanel.rvBank canvas'


def shot(p, name):
    if '--shots' not in sys.argv:
        return
    folder = OUT/'dawn'/'film5'
    folder.mkdir(exist_ok=True, parents=True)
    p.locator('#rvPanel .rvBox').screenshot(path=folder/f"{name}-{p.viewport_size['width']}.png")


def arrive(p, tag):
    t = Player(p)
    old_copy(t, False)
    p.evaluate('size=>{S.size=size;S.quiet=true;S.sound.all=true;Q.audio.update()}', 2 if '--big' in sys.argv else 1)
    for action, value in [('public','x'), ('envelope',tag[1]), ('preview',None), ('seal',None)]:
        t.enter(action, value)
    scene(p, 'finale')
    for _ in range(3):
        tap(p, 'stillFrame')
    t.route('correction')
    tap(p, 'walk:quietPier')
    scene(p, 'quietPier')
    assert '薄暮' in p.inner_text('#rvHeader') and '2023 / 08 / 18' in p.inner_text('#rvHeader')
    assert p.evaluate('Q.playerStamp()') == BRANCHES[tag][0]
    assert p.evaluate('checkState(S) && S.sound.all && QCWorld.still()')
    assert p.text_content('#soundKey') == '静音'
    return t


def layout(p):
    assert not p.locator('#rvPanel,.rvBank .rvBox,.rvBank .rvBody,.rvBank button').evaluate_all(
        'els=>els.filter(e=>e.clientWidth && e.scrollWidth>e.clientWidth+2).map(e=>e.className)')
    assert p.locator(art).evaluate("""c=>{
      const b=c.getBoundingClientRect(), x=b.left+b.width/2;
      return b.width>190 && [b.top+1,b.bottom-1].every(y=>document.elementFromPoint(x,y)===c)
    }"""), p.locator(art).bounding_box()


def rotate(p, name):
    if '--phone' not in sys.argv or '--big' not in sys.argv:
        return
    original = p.viewport_size
    for w,h in [(568,320),(844,390),(768,920),(2200,740)]:
        p.set_viewport_size({'width':w, 'height':h})
        p.evaluate('()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
        layout(p)
        assert p.locator('#rvPanel .rvBody').evaluate("b=>b.scrollHeight<=b.clientHeight+2"), (name,w,h)
        if w == 568:
            shot(p, name)
    p.set_viewport_size(original)


def open_bank(p, tag):
    spot(p, 'bench')
    p.locator('#rvPanel [data-w=sitDown]').wait_for()
    before = identity(p)
    here, other = ('liftGlint', 'drySeat') if tag == 'xs' else ('drySeat', 'liftGlint')
    assert p.is_visible(f'#rvPanel [data-w={here}]'), (tag, p.inner_text('#rvPanel'))
    assert not p.locator(f'#rvPanel [data-w={other}]').count()
    p.locator(f'#rvPanel [data-w={here}]').press('Enter')
    assert p.evaluate('document.activeElement===document.querySelector(".rvBank canvas")')
    assert identity(p) == before
    layout(p)
    return before


def image(p):
    return p.locator(art).evaluate('c=>c.toDataURL()')


def clear(p, tag, before):
    assert p.is_visible('[data-bank=again]')
    assert (tag == 'xs') == p.is_visible('[data-bank=letter]')
    assert identity(p) == before
    assert p.evaluate('S.sound.all && checkState(S)')
    text = p.inner_text('#rvPanel')
    assert not any(k in text for k in ('原来我应了', '取件', '小半卷', '拍照者', '七秒', '她来', '她听')), text
    if tag == 'xh':
        assert not any(k in text for k in ('耳机', '纸船', '书签', '寄出', '听见')), text
    else:
        assert '船' in text and not p.evaluate('S.tasks.dawn || S.tasks.edition')
    layout(p)


def stroke(p, a, b, y, cancel=False):
    box = p.locator(art).bounding_box()
    x0,x1 = (box['x']+box['width']*k/320 for k in (a,b))
    yy = box['y']+box['height']*y/180
    if p.evaluate('navigator.maxTouchPoints'):
        client = p.context.new_cdp_session(p)
        for i in range(7):
            client.send('Input.dispatchTouchEvent', dict(type='touchMove' if i else 'touchStart',
                        touchPoints=[dict(x=x0+(x1-x0)*i/6, y=yy, id=1)]))
        client.send('Input.dispatchTouchEvent', dict(type='touchCancel' if cancel else 'touchEnd', touchPoints=[]))
        client.detach()
    else:
        p.mouse.move(x0, yy)
        p.mouse.down()
        p.mouse.move(x1, yy, steps=7)
        p.mouse.up()


def keyboard(p, tag):
    arrive(p, tag)
    before = open_bank(p, tag)
    shot(p, tag+'-first')
    rotate(p, tag+'-first')
    first = image(p)
    crop = [194,207,34,8] if tag == 'xs' else [159,186,29,2]
    def pixels():
        return p.evaluate("""r=>Array.from(document.querySelector('#rvScene')
            .getContext('2d').getImageData(...r).data)""", crop)
    def tick():
        p.evaluate('()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
    tick()
    initial = pixels()
    p.wait_for_timeout(180)
    assert image(p) == first
    if tag == 'xs':
        p.keyboard.press('ArrowLeft')
        assert image(p) != first and not p.is_visible('[data-bank=letter]')
        for _ in range(5):
            p.keyboard.press('ArrowRight')
    else:
        p.keyboard.press('Space')
        assert image(p) != first and not p.is_visible('[data-bank=again]')
        p.keyboard.press('ArrowRight')
        p.keyboard.press('Enter')
    clear(p, tag, before)
    shot(p, tag+'-done')
    rotate(p, tag+'-done')
    result = image(p)
    assert result != first
    p.locator('[data-bank=again]').press('Enter')
    assert image(p) == first and not p.is_visible('[data-bank=again]')
    if tag == 'xs':
        if p.evaluate('navigator.maxTouchPoints'):
            stroke(p, 116, 180, 130, True)
            assert not p.is_visible('[data-bank=letter]')
        stroke(p, 116, 180, 130)
    else:
        if p.evaluate('navigator.maxTouchPoints'):
            stroke(p, 55, 125, 113, True)
            assert image(p) == first
        stroke(p, 55, 125, 113)
        assert image(p) != result and '左' in p.inner_text('#rvPanel')
    clear(p, tag, before)
    p.keyboard.press('Escape')
    assert p.evaluate("!QCWorld.env().noActor && !document.querySelector('.rvBank canvas')")
    assert p.evaluate("document.activeElement.dataset.spot==='bench'||document.activeElement.dataset.stop==='bench'")
    assert identity(p) == before
    tick()
    assert pixels() != initial, '大场景里没有保留刚才的光或擦干的位置'
    spot(p, 'bench')
    assert ('船影' if tag == 'xs' else '左边') in p.inner_text('#rvPanel'), p.inner_text('#rvPanel')
    tap(p, 'sitDown')
    assert p.locator('#river button:visible').count() == 1
    p.keyboard.press('Escape')
    assert p.evaluate('!QCWorld.env().noActor && S.river.flags.returnedBench')
    p.reload()
    scene(p, 'quietPier')
    open_bank(p, tag)
    assert image(p) == first, '重开长椅时只保留坐过的旧记录'
    tap(p, 'resume')
    tap(p, 'web')
    t = Player(p)
    t.cmd('guestSearch')
    assert not p.locator('.rvBank,[data-bank],.ed-visit').count()
    assert not p.evaluate('S.tasks.dawn || S.tasks.edition')


def rail(p):
    arrive(p, 'xh')
    spot(p, 'rail')
    assert p.is_visible('[data-w=seeWake]')
    tap(p, 'seek:bench')
    tap(p, 'drySeat')
    before = identity(p)
    # 隔开的位置不能组成一块干座。
    stroke(p, 55, 55, 108)
    stroke(p, 265, 265, 109)
    assert not p.is_visible('[data-bank=again]')
    stroke(p, 195, 195, 112)
    clear(p, 'xh', before)
    assert '右' in p.inner_text('.bankLine')
    p.locator('[data-bank=again]').click()
    stroke(p, 48, 278, 122)
    clear(p, 'xh', before)
    assert '整张' in p.inner_text('.bankLine')
    tap(p, 'resume')
    spot(p, 'bench')
    assert '整张' in p.inner_text('#rvPanel')
    tap(p, 'resume')
    spot(p, 'rail')
    tap(p, 'seeWake')
    assert p.evaluate('S.river.flags.reflection && checkState(S)')


def bookmark(p):
    t = arrive(p, 'xs')
    pictures = {}
    for stage in ('letter', 'top', 'bottom', 'tuck', 'tucked'):
        before = open_bank(p, 'xs')
        # 点一下线头也能移视线，不要求稳稳拖住。
        stroke(p, 180, 180, 101)
        assert identity(p) == before
        pictures[stage] = image(p)
        if stage == 'tucked':
            shot(p, 'xs-bookmark')
        label = p.inner_text('[data-bank=letter]')
        assert ('信' if stage == 'letter' else '纸船' if stage == 'tucked' else '书签') in label, label
        stamp = p.evaluate('Q.playerStamp()')
        p.locator('[data-bank=letter]').press('Enter')
        t.route('correction')
        assert p.evaluate('Q.playerStamp()') == stamp
        assert not p.locator('.rvBank,[data-bank]').count()
        if stage == 'letter':
            assert p.evaluate("!S.tasks.dawn && document.activeElement.dataset.act==='dawnRead'")
            p.keyboard.press('Enter')
            assert p.evaluate("S.tasks.dawn==='xs' && !S.tasks.edition")
            t.cmd('close')
        else:
            assert p.evaluate("document.activeElement.closest('.ed-visit')!==null")
            if stage != 'tucked':
                t.enter('edWork', stage)
            else:
                assert p.evaluate('S.tasks.edition.tucked && Q.goodEdition(S.tasks.edition)')
        if stage != 'tucked':
            tap(p, 'walk:quietPier')
    assert pictures['letter'] == pictures['top'], '没折书签前，水里的光不能预先变成信里的船'
    assert len(set(pictures.values())) == 4, '上沿、下沿和夹进书口应该各给倒影留一道不同的笔触'
    assert p.evaluate('checkState(S)')


def movement(p):
    arrive(p, 'xs')
    p.evaluate('S.quiet=false')
    before = open_bank(p, 'xs')
    stroke(p, 116, 180, 145)
    clear(p, 'xs', before)
    p.wait_for_function('src=>document.querySelector(".rvBank canvas").toDataURL()!==src', arg=image(p))
    assert identity(p) == before
    p.evaluate("QCWorld.enter('archive')")
    scene(p, 'archive')
    assert not p.locator('.rvBank,[data-bank]').count()
    assert p.evaluate("!QCWorld.env().noActor && !S.tasks.dawn && checkState(S)")
    spot(p, 'box')
    p.locator('#rvPanel:visible').wait_for()


if __name__ == '__main__':
    cases = [v for v in sys.argv[1:] if not v.startswith('--')] or ['xs','xh','bookmark','movement','rail']
    phone = '--phone' in sys.argv
    with browser_pool():
        for case in cases:
            with game(320 if phone else 1280, 568 if phone else 720, is_mobile=phone, has_touch=phone) as p:
                p.set_default_timeout(6000)
                if case in ('xs','xh'):
                    keyboard(p, case)
                else:
                    globals()[case](p)
            print('BANK',case, 'phone' if phone else 'desktop', 'PASS', flush=True)
