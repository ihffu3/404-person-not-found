"""北栈再访。检查竖屏字幕、两条长椅的实际像素、停留与离开现场。"""
from play import game, Player
from river import tap, spot, scene
from refit_ending import BRANCHES, empty, identity, old_copy, stored, watch_other


SIZES = [(390, 844), (320, 568), (768, 920), (568, 320), (860, 390), (960, 540), (2200, 740)]


def frame_sizes(p, tag, index):
    assert f'{index} / 3' in p.inner_text('.rvReel .rvDate')
    for width, height in SIZES:
        p.set_viewport_size(dict(width=width, height=height))
        p.evaluate("()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))")
        result = p.evaluate("""()=>{
          const rect=s=>document.querySelector(s).getBoundingClientRect();
          const img=rect('#rvScene'),g=document.querySelector('#rvGuide');
          const [stamp,words,next]=['.rvReel .rvDate','#rvSubtitle','#rvStory button'].map(rect);
          const outside=r=>r.bottom<=img.top+1||r.top>=img.bottom-1||r.left>=img.right-1;
          const visible=r=>r.height>0&&r.width>0&&r.top>=-1&&r.bottom<=innerHeight+1
              &&r.left>=-1&&r.right<=innerWidth+1;
          return [visible(img),[stamp,words,next].every(outside),[stamp,words,next].every(visible),
            stamp.bottom<=words.top&&words.bottom<=next.top,g.scrollWidth<=g.clientWidth+1,
            Math.abs(img.width/img.height-16/9)<.02, innerHeight>innerWidth?stamp.top>=img.bottom-1:stamp.left>=img.right-1]
        }""")
        assert all(result), (tag, index, width, height, result)


def enter_bench(p):
    spot(p, 'bench')
    button = p.locator('[data-w=sitDown]')
    button.wait_for()
    button.press('Enter')
    assert p.evaluate("QCWorld.env().noActor && document.activeElement.dataset.w==='standUp'")
    assert p.get_by_role('button', name='起身，回到长椅边').count() == 1
    assert p.locator('#river button:visible').count() == 1
    assert not p.locator('#rvHeader:visible,#rvStops:visible,#rvSites:visible,#rvNearby:visible').count()
    assert p.evaluate('checkState(S) && S.river.flags.returnedBench')


def seated_pixels(p, tag):
    # 与同一时刻的空椅对照。不能靠隐藏站立的人、把耳机和水痕全抹掉来通过。
    p.evaluate("()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))")
    left, right, standing, wire, stains = p.evaluate("""()=>{
        const W=QCWorld, c=W.paperCanvas().getContext('2d');
        const e=W.env();
        for(const layer of ['back','front']) W.pier(c,{...e,side:'',layer});
        const pixels=context=>new Uint32Array(context.getImageData(0,0,480,270).data.buffer);
        const base=pixels(c),scene=pixels(document.querySelector('#rvScene').getContext('2d'));
        function count(x,y,w,h){
            let n=0;
            for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)n+=base[480*j+i]!==scene[480*j+i];
            return n
        }
        // 后脚投影在 y=205 截止，站立时的鞋底在 y=207 至 214。
        return [count(155,167,29,38),count(209,167,27,38),count(181,207,17,8),
                count(201,197,9,11),count(178,186,13,2)]
    }""")
    assert not standing, (tag, standing)
    if tag == 'xs':
        assert left > 240 and right < 80 and wire and not stains, (left, right, wire, stains)
    else:
        assert right > 240 and left < 80 and not wire and stains, (left, right, wire, stains)


def keyboard(p, tag):
    for key in ('Escape', 'Enter', 'Space', 'e'):
        enter_bench(p)
        start = identity(p)
        for hotkey in ('Tab', 'Shift+Tab', 'b', 'm', 'n'):
            p.keyboard.press(hotkey)
            assert p.evaluate("document.activeElement.dataset.w==='standUp'")
        seated_pixels(p, tag)
        p.keyboard.press(key)
        assert p.is_visible('#rvSites') and not p.is_visible('#rvPanel')
        assert p.evaluate("!QCWorld.env().noActor && document.activeElement.dataset.spot==='bench'")
        assert identity(p) == start


def wait_by_water(p, tag):
    enter_bench(p)
    assert not p.evaluate('QCWorld.still()')
    seated_pixels(p, tag)
    start = identity(p)
    frame = """()=>document.querySelector('#rvScene').toDataURL()"""
    first = p.evaluate(frame)
    p.wait_for_function("()=>getComputedStyle(document.querySelector('.rvRise>span')).opacity==='0'",
                        timeout=8500)
    assert first != p.evaluate(frame) and identity(p) == start
    assert p.evaluate('Q.playerStamp()') == BRANCHES[tag][0]
    p.keyboard.press('Tab')
    p.wait_for_function("()=>getComputedStyle(document.querySelector('.rvRise>span')).opacity==='1'")
    p.mouse.click(1510, 829)
    assert p.evaluate("!QCWorld.env().noActor && document.activeElement.dataset.spot==='bench'")
    assert identity(p) == start


def revisit():
    with game(1536, 864) as p:
        p.set_default_timeout(8500)
        t = Player(p)
        old_copy(t, False)
        for tag, size in [('xs', 1), ('xh', 2)]:
            t.cmd('settings', area='#tray ')
            t.cmd('size', str(size))
            t.cmd('close')
            t.enter('public', tag[0])
            t.enter('envelope', tag[1])
            t.enter('preview')
            t.enter('seal')
            scene(p, 'finale')
            for i in range(3):
                frame_sizes(p, tag, i + 1)
                tap(p, 'stillFrame')
            p.set_viewport_size(dict(width=1536, height=864))
            t.route('correction')
            tap(p, 'walk:quietPier')
            keyboard(p, tag)
            enter_bench(p)
            original = p.evaluate('Q.playerStamp()')
            p.reload()
            scene(p, 'quietPier')
            assert p.evaluate("S.river.flags.returnedBench && !QCWorld.env().noActor")
            assert not p.locator('.rvRise,.rvSitting').count()
            assert p.evaluate('Q.playerStamp()') == original
            tap(p, 'web')
            t.cmd('settings', area='#tray ')
            t.cmd('motion')
            t.cmd('close')
            tap(p, 'walk:quietPier')
            wait_by_water(p, tag)
            # 非按钮转场也须释放临时坐姿和按键，不能污染存档、另一条片尾或电脑。
            enter_bench(p)
            p.evaluate("QCWorld.enter('archive')")
            scene(p, 'archive')
            assert not p.locator('.rvRise,.rvSitting').count()
            assert not p.evaluate('!!QCWorld.env().noActor')
            spot(p, 'box')
            p.locator('#rvPanel:visible').wait_for()
            assert ('到件通知已送达原信箱。取件日　____' in p.inner_text('#rvPanel')) == (tag == 'xh')
            tap(p, 'resume')
            p.locator('#rvHeader [data-w=web]').click(modifiers=['Control'])
            t.route('correction')
            assert p.evaluate('Q.playerStamp()') == original
            if tag == 'xh':
                watch_other(t, 'xs')
                assert p.evaluate("S.ending==='xh' && !S.river.scene && checkState(S)")
            stored(t)
            t.enter('before')
            t.enter('beforeOK')
            empty(p)
            assert not p.evaluate("S.quiet")
            t.cmd('settings', area='#tray ')
            t.cmd('motion')
            t.cmd('close')
            print(tag, 'captions, posture, idle, rise, reload and replay PASS', flush=True)


if __name__ == '__main__':
    revisit()
