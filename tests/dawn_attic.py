"""阁楼原图、摆位、回访和旧档。python -B tests/dawn_attic.py [--combined work/checks/longQA_combined.json]"""
import argparse
import json
from pathlib import Path

from desk import backup, put
from exhibits import fish, photo, visit
from play import Player, browser_pool, game
from refit_keepsakes import wedding
from river import scene, spot, tap


PLACES = ('Book', 'Pane', 'Table')
SIZES = [(1366, 768, 1), (390, 844, 1), (1280, 720, 2), (390, 844, 2), (320, 675, 2)]


def arrive(t):
    p = t.p
    if p.is_visible('#rvHome'):
        t.click('#rvHome')
    else:
        t.cmd('start', area='#tray ')
        t.click('#drawer [data-w=room]')
    scene(p, 'room')


def open_drawer(p):
    spot(p, 'drawer')
    p.locator('#rvPanel.rvCase').wait_for(timeout=6000)
    assert p.is_visible('#rvPanel [data-w=attic]'), p.inner_text('#rvPanel')
    assert '作品' in p.locator('[data-spot=drawer]').get_attribute('aria-label')


def layout(p):
    over = p.locator('#rvPanel, #rvPanel *').evaluate_all("""els=>els
      .filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2)
      .map(e=>[e.className,e.scrollWidth,e.clientWidth])""")
    assert not over, over


def crops(p):
    # 读取正在走动的那张屏幕，不把抽屉里的预览当成房间。最后两块是旧窗饰和五格托架。
    return p.evaluate("""async ()=>{
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      return [[23,40,56,35],[110,30,40,30],[377,206,38,26],[197,28,38,34],[314,98,76,17]]
        .map(([x,y,w,h])=>{
          const a=QCWorld.paperCanvas(w,h);
          a.getContext('2d').drawImage($('rvScene'),-x,-y);
          return a.toDataURL()
        })
    }""")


def verify_image(p, key):
    assert p.locator('#rvPanel [data-attic-original]').evaluate("""(c,k)=>{
      const orig=Q.albumWork(Q.albumItems().find(m=>m.key===k).r);
      return c.dataset.atticOriginal===k&&c.getAttribute('aria-label')&&c.toDataURL()===orig.toDataURL()
    }""", key), key
    layout(p)


def row(p):
    assert p.evaluate("checkState(S)")
    return p.evaluate("['Book','Pane','Table'].map(id=>S.river.flags['attic'+id]||'')")


def wedding_photo(t):
    visit(t, 'wedDesk')
    wedding(t, 0)


def first_drawing(t):
    p = t.p
    arrive(t)
    spot(p, 'drawer')
    assert p.is_visible('#rvPanel [data-w="page:pxdBoard"]')
    tap(p, 'page:pxdBoard')
    t.route('pxdBoard')
    t.key('canvas[data-pxd-board]', 'Space')
    t.cmd('pxdSave')
    t.cmd('pxdHang')
    arrive(t)
    open_drawer(p)
    tap(p, 'attic')
    verify_image(p, 'pxd')
    tap(p, 'atticPlace:Book')
    assert row(p) == ['pxd', '', '']
    cat = crops(p)
    tap(p, 'atticOrigin')
    t.route('pxdBoard')
    t.cmd('pxdSheet', 'frog')
    t.key('canvas[data-pxd-board]', 'Space')
    t.cmd('pxdSave')
    t.cmd('pxdYes')
    arrive(t)
    assert crops(p) == cat
    tap(p, 'web')
    t.cmd('pxdHang')
    arrive(t)
    assert crops(p)[0] != cat[0]
    tap(p, 'web')
    t.cmd('pxdUnhang')
    arrive(t)
    assert not p.locator('[data-spot^=attic]').count()


def one_dot(t):
    # 24×24 的画可以只有一针不同。最小的圆桌座框也要看得到那一针。
    p = t.p
    visit(t, 'pxdBoard')
    board = 'canvas[data-pxd-board]'
    t.key(board, 'Space')
    t.cmd('pxdSave')
    t.cmd('pxdHang')
    original = p.evaluate('S.tasks.pxd.sent')
    arrive(t)
    open_drawer(p)
    tap(p, 'attic')
    tap(p, 'atticPlace:Table')
    initial = crops(p)
    tap(p, 'atticOrigin')
    t.cmd('pxdColor', 1 if original[6*24+21] != '1' else 2)
    for key in ['ArrowRight', 'ArrowRight', 'ArrowRight', 'Space']:
        t.key(board, key)
    t.cmd('pxdSave')
    t.cmd('pxdYes')
    t.cmd('pxdHang')
    modified = p.evaluate('S.tasks.pxd.sent')
    assert sum(a != b for a, b in zip(original, modified)) == 1
    arrive(t)
    changed = crops(p)
    assert initial[2] != changed[2] and initial[:2] == changed[:2]


def arrange(t):
    p = t.p
    photo(t)
    fish(t)
    wedding_photo(t)
    tasks = p.evaluate("JSON.stringify(S.tasks)")
    arrive(t)
    open_drawer(p)
    tap(p, 'keep:wed')
    tap(p, 'keep:drf')
    before = crops(p)
    tap(p, 'attic')
    verify_image(p, 'wed')
    tap(p, 'atticZoom')
    verify_image(p, 'wed')
    tap(p, 'atticEdit')
    for i, name in enumerate(PLACES):
        t.key(f'[data-w="atticPlace:{name}"]', 'Enter')
        assert row(p) == ['wed' if j == i else '' for j in range(3)]
        seen = crops(p)
        assert [j for j, pair in enumerate(zip(seen, before)) if pair[0] != pair[1]] == [i], name
    tap(p, 'atticPick:drf')
    tap(p, 'atticPlace:Book')
    tap(p, 'atticPick:rfl')
    tap(p, 'atticPlace:Pane')
    assert row(p) == ['drf', 'rfl', 'wed']
    tap(p, 'atticPlace:Table')
    assert row(p) == ['drf', 'wed', 'rfl']
    assert '换' in p.inner_text('#rvPanel [role=status]')
    tap(p, 'atticUndo')
    assert row(p) == ['drf', 'rfl', 'wed']
    tap(p, 'atticPlace:Pane')
    assert row(p) == ['drf', '', 'wed']
    assert '收回' in p.inner_text('#rvPanel [role=status]')
    tap(p, 'atticUndo')
    tap(p, 'resume')
    saved = crops(p)
    p.reload()
    scene(p, 'room')
    assert row(p) == ['drf', 'rfl', 'wed'] and crops(p) == saved
    for place, key in zip(PLACES, row(p)):
        spot(p, 'attic' + place)
        p.locator('#rvPanel [data-w=atticEdit]').wait_for(timeout=6000)
        verify_image(p, key)
        p.keyboard.press('Escape')
    assert p.evaluate('S.river.picks') == ['wed', 'drf']
    assert p.evaluate('JSON.stringify(S.tasks)') == tasks
    # 三种天光下，只能改三处相框及它们的投影，不能改房间其余部分。
    assert p.evaluate("""()=>{
      const W=QCWorld,c=W.paperCanvas().getContext('2d');
      const read=(phase,flags)=>{
        for(const layer of ['back','front'])W.roomPaint(c,{...W.env(),layer,flags,phase,still:true});
        return new Uint32Array(c.getImageData(0,0,480,270).data.buffer)
      };
      const frames=[[18,33,86,81],[106,14,157,64],[372,205,419,244]];
      return ['morning','dusk','night'].every(phase=>{
        const shown=read(phase,S.river.flags),bare=read(phase,{}),diff=[0,0,0];
        for(let j=0;j<shown.length;j++)if(shown[j]!==bare[j]){
          const x=j%480,y=Math.floor(j/480);
          const i=frames.findIndex(([l,t,r,b])=>l<=x&&x<=r&&t<=y&&y<=b);
          if(i<0)return false;
          diff[i]++
        }
        return diff.every(n=>n>300)
      })
    }""")
    # 原来的家具仍能走到，换灯、换墙纸、抚猫不能挤掉三张照片。
    for key, action in [('shelf', 'paper:mint'), ('window', 'resume'), ('cat', 'stroke')]:
        spot(p, key)
        tap(p, action)
        if p.is_visible('#rvPanel'):
            tap(p, 'resume')
    lamp = p.evaluate('S.river.lamp')
    spot(p, 'lamp')
    p.wait_for_function('lamp=>S.river.lamp!==lamp', arg=lamp)
    assert row(p) == ['drf', 'rfl', 'wed']
    # 圆桌在前景。离桌最近的每一个可站像素都要让出人物。
    assert p.evaluate("""()=>{
      const W=QCWorld, c=W.paperCanvas().getContext('2d');
      W.roomPaint(c,{...W.env(),layer:'front'});
      const front=c.getImageData(0,0,480,270).data;
      for(let y=148;y<=248;y++)for(let x=25;x<=455;x++){
        if(W.roomLayout.blocks.some(([l,t,r,b])=>l<=x&&x<=r&&t<=y&&y<=b))continue;
        if(front[4*((y-10)*480+x)+3]>=220)return false
      }
      return true
    }""")


def variants(t):
    p = t.p
    wedding_photo(t)
    old = backup(t)
    arrive(t)
    open_drawer(p)
    tap(p, 'attic')
    tap(p, 'atticPlace:Book')
    tap(p, 'resume')
    initial = crops(p)
    tap(p, 'web')
    t.cmd('wedTrim', 2)
    arrive(t)
    assert crops(p) == initial  # 未保存的布置不能抢先替换成品
    tap(p, 'web')
    t.cmd('wedSave')
    arrive(t)
    changed = crops(p)
    assert changed[0] != initial[0] and changed[1:] == initial[1:]
    spot(p, 'atticBook')
    verify_image(p, 'wed')
    assert '双喜鹊' in p.inner_text('#rvPanel')
    tap(p, 'atticEdit')
    tap(p, 'atticPlace:Book')
    tap(p, 'resume')
    assert not p.locator('[data-spot^=attic]').count()
    assert row(p) == ['', '', ''] and crops(p)[0] != changed[0]
    open_drawer(p)
    tap(p, 'attic')
    tap(p, 'atticPlace:Book')
    tap(p, 'resume')
    tap(p, 'web')
    new = backup(t)
    for blob, expected in [(old, ''), (new, 'wed')]:
        put(p, blob)
        t.cmd('loadOK')
        arrive(t)
        assert row(p) == [expected, '', '']
        assert (crops(p) == changed) == bool(expected)
        tap(p, 'web')
    # 缺底片的旧档只保留纪念章。无效摆位不能把默认图案当作玩家的作品。
    missing = json.loads(new)
    missing['desk']['tasks']['wed'] = {'done': True}
    missing['desk']['tasks']['bth'] = {'done': True}
    missing['desk']['river']['picks'] = ['bth']
    missing['desk']['river']['flags'].update(atticPane='bth', atticTable='unknown')
    put(p, json.dumps(missing).encode())
    t.cmd('loadOK')
    arrive(t)
    assert not p.locator('[data-spot^=attic]').count()
    spot(p, 'drawer')
    p.locator('.rvCasePicks canvas').wait_for()
    assert not p.locator('#rvPanel [data-w=attic]').count()


def narrow(t):
    p = t.p
    photo(t)
    wedding_photo(t)
    for w, h, size in SIZES:
        p.set_viewport_size(dict(width=w, height=h))
        p.evaluate('size=>{S.size=size;refresh()}', size)
        arrive(t)
        open_drawer(p)
        layout(p)
        p.locator('#rvPanel [data-w=attic]').tap()
        verify_image(p, 'wed')
        place = p.locator('[data-w="atticPlace:Book"]')
        assert place.evaluate("""e=>{
          const r=e.getBoundingClientRect(), body=e.closest('.rvBody').getBoundingClientRect();
          return r.top>=body.top&&r.bottom<=body.bottom+1&&r.width>=42&&r.height>=42
        }"""), (w, h, size)
        place.tap()
        assert row(p) == ['wed', '', '']
        p.locator('[data-w="atticPick:rfl"]').tap()
        verify_image(p, 'rfl')
        place.tap()
        assert row(p) == ['rfl', '', '']
        tap(p, 'atticUndo')
        assert row(p) == ['wed', '', '']
        tap(p, 'resume')
        spot(p, 'atticBook')
        verify_image(p, 'wed')
        tap(p, 'atticEdit')
        place.tap()
        assert row(p) == ['', '', '']
        tap(p, 'resume')
        tap(p, 'web')


def magnify(t):
    p = t.p
    photo(t)
    wedding_photo(t)
    arrive(t)
    open_drawer(p)
    tap(p, 'attic')
    for width, height, size in SIZES:
        p.set_viewport_size(dict(width=width, height=height))
        p.evaluate("s=>document.body.style.setProperty('--sz',s)", size)

        def visible_scale():
            return p.locator('[data-attic-original]').evaluate("""c=>{
              const css=getComputedStyle(c);
              return Math.min((c.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight))/c.width,
                (c.clientHeight-parseFloat(css.paddingTop)-parseFloat(css.paddingBottom))/c.height)
            }""")

        before = visible_scale()
        tap(p, 'atticZoom')
        fit = visible_scale()
        assert fit > before * 1.13, (width, height, size, before, fit)
        tap(p, 'atticScale')
        assert visible_scale() >= fit * 1.85
        frame = p.locator('[data-attic-original]').locator('..')
        frame.focus()
        prior = frame.evaluate('e=>[e.scrollLeft,e.scrollTop]')
        box = frame.bounding_box()
        x, y = box['x'] + box['width']/2, box['y'] + box['height']/2
        p.mouse.move(x, y)
        p.mouse.down()
        p.mouse.move(x+36, y+28, steps=4)
        p.mouse.up()
        assert frame.evaluate('e=>e.scrollLeft+e.scrollTop') < sum(prior)
        p.keyboard.press('ArrowLeft')
        p.keyboard.press('ArrowUp')
        tap(p, 'atticScale')
        verify_image(p, 'wed')
        tap(p, 'atticEdit')


def approaches(t):
    p = t.p
    photo(t)
    fish(t)
    wedding_photo(t)
    arrive(t)
    open_drawer(p)
    tap(p, 'attic')
    for dest, source in zip(PLACES, ['wed', 'drf', 'rfl']):
        tap(p, 'atticPick:' + source)
        tap(p, 'atticPlace:' + dest)
    tap(p, 'resume')
    # 竖屏下也必须能直接点中旧家具。检查当前镜头里真正落在按钮中心的物件。
    for w, h, size in SIZES+[(568, 320, 1), (844, 390, 2)]:
        p.set_viewport_size(dict(width=w, height=h))
        p.evaluate("s=>document.body.style.setProperty('--sz',s)", size)
        p.mouse.move(1, h-1)
        miss = p.evaluate("""async ()=>{
          await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
          const f=$('rvField').getBoundingClientRect();
          return [...$('rvSites').children].flatMap(el=>{
            const {left,top,width,height}=el.getBoundingClientRect(),x=left+width/2,y=top+height/2;
            if(x<f.left||x>=f.right||y<f.top||y>=f.bottom)return [];
            const hit=document.elementFromPoint(x,y)?.closest('button');
            return el!==hit?[[el.dataset.spot,hit?.dataset.spot]]:[]
          })
        }""")
        assert not miss, (w, h, size, miss)
    p.set_viewport_size(dict(width=390, height=844))
    for dest, source in zip(PLACES, ['wed', 'drf', 'rfl']):
        open_drawer(p)
        tap(p, 'attic')
        tap(p, 'atticPick:' + source)
        tap(p, 'atticSee')
        assert not p.is_visible('#rvPanel')
        assert p.locator('[data-spot=attic' + dest + ']').evaluate("""el=>{
          const f=$('rvField').getBoundingClientRect(),r=el.getBoundingClientRect();
          return r.left>=f.left&&r.right<=f.right
        }""")
        t.click('[data-spot=attic' + dest + ']')
        verify_image(p, source)
        p.keyboard.press('Escape')


def partial(t):
    p = t.p
    visit(t, 'kalTube')
    t.cmd('kalTurn', 1)
    t.cmd('kalTurn', 1)
    t.cmd('kalHang')
    assert p.evaluate("""()=>{
      const r=Q.albumItems().find(m=>m.key==='kal').r;
      return !!r.remaining.length&&!Q.completedWork(r)&&!!Q.albumWork?.(r)
    }""")
    arrive(t)
    open_drawer(p)
    before = crops(p)
    tap(p, 'attic')
    verify_image(p, 'kal')
    tap(p, 'atticPlace:Pane')
    tap(p, 'resume')
    after = crops(p)
    assert before[1] != after[1] and before[3:] == after[3:]
    assert p.evaluate('S.river.picks') == ['kal']


def drag(t):
    p = t.p
    photo(t)
    wedding_photo(t)
    arrive(t)
    open_drawer(p)
    tap(p, 'attic')
    left = p.locator('[data-w="atticPlace:Book"]')
    right = p.locator('[data-w="atticPlace:Table"]')
    p.locator('[data-w="atticPick:rfl"]').drag_to(right)
    assert row(p) == ['', '', 'rfl']
    p.keyboard.press('ArrowLeft')
    verify_image(p, 'wed')
    p.locator('[data-w=atticZoom]').drag_to(left)
    assert row(p) == ['wed', '', 'rfl']
    right.drag_to(left)
    assert row(p) == ['rfl', '', 'wed']
    # 先把相框提起来再放回去。drag_to 同一坐标只会发出一次收回用的短按。
    box = left.bounding_box()
    x, y = box['x'] + box['width']/2, box['y'] + box['height']/2
    p.mouse.move(x, y)
    p.mouse.down()
    p.mouse.move(x+40, y+14, steps=5)
    p.mouse.move(x, y, steps=5)
    p.mouse.up()
    assert row(p) == ['rfl', '', 'wed']
    tap(p, 'atticUndo')
    tap(p, 'atticPick:wed')
    tap(p, 'atticOrigin')
    t.route('wedDesk')
    assert row(p) == ['wed', '', 'rfl']


def privacy(t):
    p = t.p
    wedding_photo(t)
    arrive(t)
    open_drawer(p)
    tap(p, 'attic')
    tap(p, 'atticPlace:Table')
    tap(p, 'resume')
    tap(p, 'web')
    visit(t, 'correction')
    t.cmd('guestSearch')
    assert p.evaluate("""()=>{
      const W=QCWorld;
      W.act('attic');
      return S.guest&&!W.atticSpots().length&&!Q.albumWork({echo:true,key:'wed'})&&
        !$('rvPanel').querySelector('canvas')&&$('river').hidden
    }""")
    t.cmd('exitGuest')
    visit(t, 'den')
    t.cmd('denPut', 'wed')
    t.cmd('denReplay', 'wed')
    assert p.evaluate("Q.practicing()&&!QCWorld.atticSpots().length&&!Q.albumWork({echo:true,key:'wed'})")
    t.cmd('denExit')
    arrive(t)
    assert row(p) == ['', '', 'wed']


def classic(t):
    p = t.p
    wedding_photo(t)
    t.click('#giftKey')
    assert p.locator('.den-album[data-source=work] .den-large canvas').is_visible()
    assert not p.is_visible('[data-act=denHang]') and not p.is_visible('#rvHome')
    assert p.evaluate('QCWorld.classic() && !QCWorld.atticSpots().length')


def combined(t, path):
    p = t.p
    put(p, path.read_bytes())
    t.cmd('loadOK')
    p.evaluate("""()=>{
      Object.assign(S.river,{mode:'story',scene:''});
      Object.assign(S.river.flags,{pc:true,free:true});S.quiet=true;QCWorld.resume();refresh()
    }""")
    keys = p.evaluate('Q.albumItems().filter(m=>Q.completedWork(m.r)).map(m=>m.key)')
    assert len(keys) == 43 and "ndl" in keys
    tasks = p.evaluate("JSON.stringify(S.tasks)")
    arrive(t)
    open_drawer(p)
    p.fill('#rvCaseFind', '橘子杯')
    tap(p, 'attic')
    verify_image(p, 'rfl')
    tap(p, 'curios')
    assert p.input_value('#rvCaseFind') == '橘子杯'
    assert p.is_visible('#rvPanel [data-w=attic]:focus')
    p.fill('#rvCaseFind', '')
    tap(p, 'attic')
    art, labels = set(), set()
    for key in keys:
        verify_image(p, key)
        tap(p, 'atticPlace:Book')
        assert row(p)[0] == key
        label = p.get_attribute('[data-spot=atticBook]', 'aria-label')
        assert label.startswith('书架 · ') and len(label) <= 12 and label not in labels, (key, label)
        assert '作品' not in label
        labels.add(label)
        art.add(crops(p)[0])
        p.keyboard.press('ArrowRight')
    assert len(art) == len(keys)
    verify_image(p, keys[0])
    # 连按同一处逐张往回翻，跨过首页时箭头也应保持原位。
    p.set_viewport_size(dict(width=390, height=844))
    prev = p.locator('[data-w="atticTurn:-1"]')
    prev.hover()
    first = prev.bounding_box()
    for key in reversed(keys[-3:]):
        p.mouse.click(first['x'] + first['width']/2, first['y'] + first['height']/2)
        verify_image(p, key)
        assert abs(prev.bounding_box()['y'] - first['y']) <= 3
    p.keyboard.press('Home')
    # 多页作品在窄屏下也能翻到首尾，没有横向溢出或遮住三个实景缩略图。
    p.set_viewport_size(dict(width=320, height=675))
    p.evaluate("document.body.style.setProperty('--sz',2)")
    # 翻页停在这一页的第一张。六张一页，43 件时末页只剩一张。
    pages = [keys[i:i+6] for i in range(0,len(keys),6)]
    thumbs = p.locator('#atticRoll [data-work]')
    for batch in pages:
        assert thumbs.evaluate_all('els=>els.map(e=>e.dataset.work)') == batch
        verify_image(p, batch[0])
        tap(p, 'atticPage:1')
    verify_image(p, keys[0])
    tap(p, 'atticPage:-1')
    verify_image(p, pages[-1][0])
    tap(p, 'atticPick:'+keys[-1])
    verify_image(p, keys[-1])
    tap(p, 'atticZoom')
    verify_image(p, keys[-1])
    assert p.locator('[data-w=atticEdit]').evaluate("""el=>
      el.getBoundingClientRect().bottom<=el.closest('.rvBody').getBoundingClientRect().bottom+1
    """)
    tap(p, 'atticEdit')
    tap(p, 'atticPage:1')
    verify_image(p, keys[0])
    assert tasks == p.evaluate('JSON.stringify(S.tasks)')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('cases', nargs='*')
    parser.add_argument('--combined', type=Path)
    args = parser.parse_args()
    cases = [first_drawing, one_dot, arrange, variants, narrow, magnify, approaches, partial, drag, privacy, classic]
    unknown = set(args.cases) - {test.__name__ for test in cases}
    if args.combined:
        unknown.discard('combined')
    if unknown:
        parser.error('未知用例，或缺少全量档路径 ' + ', '.join(sorted(unknown)))
    with browser_pool():
        for test in cases:
            if args.cases and test.__name__ not in args.cases:
                continue
            with game(has_touch=test == narrow, pure=test == classic) as p:
                p.evaluate('S.quiet=true')
                test(Player(p))
            print('PASS', test.__name__, flush=True)
        if args.combined:
            with game() as p:
                combined(Player(p), args.combined)
            print('PASS 43 works', flush=True)
