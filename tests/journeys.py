"""python -B tests/journeys.py [objects|places|native|abc nct ...]

验证 38 件物件、51 个现场和 22 条网页玩法，末班车走实际换乘，三位收件人各寄一张画。
离线 Edge 每条路线用独立临时新档。重用 walk.py 的操作和断言，
只通过页面可见的按钮展开帖子、进入近景。重载后由信箱和街坊图各去原楼一次。
"""
import sys
import time
import traceback
from contextlib import contextmanager

import walk
import rain
from river import tap
from bench import OBJECTS, SCENES
from play import FILE, Player, browser_slot, sync_playwright


@contextmanager
def fresh(browser):
    errors = []
    context = browser.new_context(offline=True, viewport={"width": 1366, "height": 768})
    try:
        p = context.new_page()
        p.set_default_timeout(2500)
        p.set_default_navigation_timeout(12000)
        p.on('pageerror', lambda e: errors.append(str(e)))
        p.on('console', lambda e: errors.append(e.text) if e.type == 'error' else None)
        p.on('request', lambda r: errors.append(r.url[:100]) if r.url.startswith('http') else None)
        p.goto(FILE.as_uri())
        t = Player(p)
        # 片头只有“跳过片头”。从码头的显示设置切到网页相机，再打开现场。
        tap(p, 'skip')
        p.locator('#river[data-scene=jetty]:visible').wait_for()
        p.keyboard.press('Escape')
        tap(p, 'openSettings')
        t.click('#inside [name=pixelMode][value=classic]')
        t.click('#inside [name=toolMode][value=all]')
        t.cmd('savePreferences')
        t.route('camera')
        assert p.evaluate('QCWorld.classic() && S.river.flags.free')
        t.cmd('settings', area='#tray ')
        t.click('#inside [name=pixelMode][value=story]')
        t.cmd('savePreferences')
        assert p.evaluate('!S.guest && !QCWorld.classic() && Q.compactReading() && S.river.flags.free')
        assert p.evaluate('!S.shot && !Q.atlasEntries().some(r=>r.echo)')
        yield p
        assert not errors, errors
    except Exception:
        if errors:
            print('页面错误', list(dict.fromkeys(errors)))
        raise
    finally:
        context.close()


class Reader(Player):
    """所有动作仍交给 Playwright 检查遮挡、禁用及可点击性。"""

    def __init__(self, page, row):
        super().__init__(page)
        self.row = row
        self.opened = []
        self.bench = False
        self.scene = None
        self.visited = set()

    def reveal(self, css):
        p = self.p
        visible = p.locator(css).first
        raw = p.locator(css.removesuffix(':visible')).first
        for _ in range(5):
            if visible.is_visible():
                return
            if not raw.count():
                return
            key = raw.evaluate("""el=>{
                let outer='';
                for(let n=el.parentElement;n;n=n.parentElement)
                    if(n.tagName==='DETAILS'&&!n.open&&
                       (n.dataset.expand==='show'||n.dataset.expand?.startsWith('reading/')||
                        n.dataset.expand?.startsWith('source/')))
                        outer=n.dataset.expand;
                if(outer) return outer;
                if(el.closest('#web.qb-on')) return 'original';
                if(el.closest('.guide.qr-brief')) return 'excerpts';
                return '';
            }""")
            if not key:
                return
            control = {
                'original': '#paper [data-w=benchClose]',
                'excerpts': '#paper .qr-excerpts',
            }.get(key, f'#paper details[data-expand="{key}"]:not([open]) > summary')
            self.opened.append(key)
            super().click(control)

    def visit_scene(self):
        p, key = self.p, self.row['key']
        assert p.evaluate('k=>!Q.atlasEntries().find(r=>r.key===k).echo', key)
        self.scene = SCENES[key]
        super().click(f'#paper .rvGoOut [data-w="visit:{key}"]')
        assert p.is_visible(f'#river[data-scene="{self.scene}"]')
        p.locator(f'#river [data-spot="{key}"]:visible').first.click(timeout=6500)
        if key == 'stl':
            p.locator('#rvPanel [data-w="film"]').click(timeout=6500)
            super().click('#rvPanel [data-w="page:stlPair"]')
        else:
            p.locator(f'#rvPanel [data-w="game:{key}"]').click(timeout=6500)
            assert p.is_visible(f'#web.qb-on [data-w="visit:{key}"]')
            assert p.is_visible(f'#web.qb-on[data-bench="{key}"] .qb-mat')
            self.bench = True
        self.route(self.row['play'])
        self.visited.add(self.row['play'])

    def arrived(self):
        p, key = self.p, self.row['key']
        here = p.locator('#paper').get_attribute('data-page')
        self.visited.add(here)
        if here != self.row['play'] or self.bench or self.scene:
            return
        if key in OBJECTS:
            assert p.evaluate('k=>!Q.atlasEntries().find(r=>r.key===k).echo', key)
            super().click('#paper [data-w=benchOpen]')
            assert p.is_visible(f'#web.qb-on[data-bench="{key}"] .qb-mat')
            self.bench = True
        elif key in SCENES:
            self.visit_scene()

    def link(self, dest, area=None):
        # 帖子上可以直接走进现场时，从这里进。先点玩法再走现场会多留一条浏览历史。
        key = self.row['key']
        if (not self.scene and key in SCENES and dest == self.row['play'] and not area
                and self.p.is_visible(f'#paper .rvGoOut [data-w="visit:{key}"]')):
            self.visit_scene()
        else:
            super().link(dest, area)

    def click(self, css):
        self.reveal(css)
        super().click(css)
        if '[data-go=' in css:
            self.arrived()

    def key(self, sel, key):
        self.reveal(sel)
        super().key(sel, key)

    def url(self, url):
        super().url(url)
        self.arrived()
        # 有些旧用例先读取旁人的跟帖，再点其中的链接。按读者的顺序展开再读。
        side_reply = {
            ('ndl', 'bbs.qc/arcNew'): 'arcNew-2',
            ('arc', 'u.wind/labWind'): 'labWind-3',
        }.get((self.row['key'], url))
        if side_reply:
            self.reveal('#r-' + side_reply)

    def find(self, q, result=None):
        super().find(q, result)
        self.arrived()

    def revisit(self):
        p = self.p
        key = self.row['key']
        assert self.row['play'] in self.visited, (key, '没从页面入口进入玩法', self.visited)
        if key in OBJECTS:
            assert self.bench, (key, '没有进入近景')
        if key in SCENES:
            assert self.scene == SCENES[key], (key, '没有进入现场')
        assert self.row['remaining'] and self.row['new']
        p.reload()
        assert p.evaluate('!S.guest && !QCWorld.classic()')
        earned = p.evaluate('k=>Q.atlasEntries().find(r=>r.key===k)', key)
        assert not earned['remaining'] and set(earned['replies']) == set(self.row['remaining']), earned
        for dest, action, value, area in [
            ('mailbox', 'postBox', 2, '.postRows '),
            ('atlas', 'atlasMode', 'echo', '.at-actions '),
        ]:
            self.url('nav.qc/' + dest)
            self.cmd(action, value)
            for reply in earned['replies']:
                self.link(reply, area)
                assert p.evaluate('id=>here().id===R[id].page && Q.hasEcho(id)', reply), reply
                current=p.evaluate('[Q.streetAt()?.key,Q.sideStory()]')
                assert current==[key,earned['title']], (dest,reply,current,key,earned['title'])
                assert p.locator('#giftKey').get_attribute('data-val')==key, (dest,reply,'纪念照与回信不一致')
                assert p.is_visible('#r-' + reply), (dest, reply, '回信所在的楼层被折叠')
                assert p.locator('#r-' + reply).evaluate("""el=>{
                    const view=paper.getBoundingClientRect(), row=el.getBoundingClientRect();
                    return row.bottom>view.top && row.top<view.bottom;
                }"""), (dest, reply, '回信所在的楼层还在窗口以外')
                self.cmd('back')
                self.route(dest)


def keepsake(t):
    key = t.row['key']
    home, answer = {
        'kpsTag': ('waniWash', 0),
        'kpsNib': ('rodLetter', 1),
        'kpsSill': ('ponyRoom', 1),
    }[key]
    reply, = t.row['remaining']
    t.url('u.wind/' + home)
    t.cmd('profile')
    t.link(key, '.kpsShelf ')
    t.route(key)
    t.enter('kpsFlip')
    t.enter('kpsPlace', 1-answer)
    assert not t.p.evaluate('k=>!!S.tasks.kps[k].kept', key)
    t.p.reload()
    assert t.p.evaluate('k=>S.tasks.kps[k].side', key) == 3-answer
    t.cmd('kpsPlace', answer)
    assert t.p.evaluate('k=>S.tasks.kps[k].kept', key)
    t.link(reply, '.kpsKept ')
    t.route(home)
    assert t.p.is_visible('#r-' + reply + ' .kpsEcho')
    t.link(key, '#r-' + reply + ' ')
    t.enter('kpsFlip')
    assert t.p.is_visible('.kpsKept')


def cards(t):
    t.url('fm.qc')
    t.link('reuonline')
    t.link('reudesk', '#r-reuonline-6 ')
    t.cmd('reupreview')
    assert '还空' in t.p.inner_text('#toast')
    for i in range(3):
        t.cmd('reupick', i)
    t.cmd('reuswap', 0)
    t.cmd('reupreview')
    t.p.reload()
    t.cmd('reupost')
    t.route('reuwall')
    assert t.p.evaluate('S.tasks.reu.published') == [1, 0, 2]
    assert t.p.is_visible('.reuLetter')


def rod(t):
    t.url('u.wind/hutdad')
    t.link('rodPost')
    t.link('rodPond')
    t.cmd('rodSlow')
    for name in ['rodAct', 'rodAct', 'rodAct', 'rodStep', 'rodAct']:
        t.enter(name)
    t.cmd('rodKeep')
    t.p.reload()
    t.cmd('rodAct')
    t.link('rodBook')
    t.cmd('rodJoin', 0)
    t.cmd('rodJoin', 1)
    t.cmd('rodWall')
    assert t.p.evaluate('S.wall==="rod"')
    t.cmd('rodShow')
    t.p.keyboard.press('Escape')
    t.url('bbs.qc')
    t.link('rodPost')
    assert '今晚的新回复' in t.p.inner_text('#paper')


def wani(t):
    t.url('u.wind/hutwaves')
    t.link('waniLog')
    t.cmd('waniRow', 1)
    t.url('fm.qc')
    t.link('waniBar')
    t.link('waniAlbum')
    t.cmd('waniPick')
    t.cmd('waniPhoto', 1)
    t.cmd('waniPick')
    t.p.reload()
    t.url('fm.qc/schedule')
    t.link('waniDesk')
    t.cmd('waniTo', 0)
    assert not t.p.evaluate('S.tasks.wani.sent')
    t.cmd('waniTo', 2)
    t.cmd('waniSend')
    t.link('home')
    t.cmd('waniSkin', 0)
    t.cmd('waniSkin', 1)
    t.cmd('waniListen')
    t.cmd('waniStop')
    assert t.p.evaluate('S.tasks.wani.sent')


def crab(t):
    t.url('u.wind/hut3')
    t.link('labPost')
    t.link('labMap')
    t.cmd('labSeat', 3)
    assert t.p.evaluate('S.tried.seat')
    for i in [7, 8]:
        t.cmd('labSeat', i)
    t.p.reload()
    t.cmd('labSeat', 14)
    t.link('labCard')
    t.cmd('labFold')
    t.link('labPress')
    t.link('relayPic')
    t.cmd('drawCrab', 2)
    t.link('labPress')
    for n in [0, 1, 2]:
        t.cmd('labClaw', n)
        t.cmd('labTap')
        assert t.p.inner_text('#wtitle').strip()
        t.cmd('close')
    t.p.reload()
    assert t.p.is_visible('#labTask')


def marble(t):
    t.url('u.wind/waniWash')
    t.link('mrbAsk')
    t.link('mrbPhoto')
    t.cmd('mrbTurn', 'zoom')
    assert '木纹' in t.p.inner_text('#paper')
    t.cmd('back')
    t.link('mrbFind')
    t.enter('mrbTurn', 'open')
    t.link('mrbLine')
    t.cmd('mrbTurn', 'reverse')
    t.link('mrbClass')
    t.link('mrbPlay')
    t.cmd('mrbRules')
    t.cmd('mrbTrace')
    t.cmd('settings', area='#tray ')
    t.cmd('motion')
    t.cmd('close')
    assert t.p.evaluate('S.quiet')
    t.key('[data-mrb-range=power]', 'Home')
    t.cmd('mrbFire')
    t.cmd('mrbAgain')
    assert t.p.evaluate('S.tasks.mrb.won[0]===null')
    t.cmd('mrbLend')
    t.cmd('mrbFire')
    t.p.reload()
    assert t.p.evaluate('!!S.tasks.mrb.won[0]')
    t.cmd('mrbDeck', 1)
    for _ in range(4):
        t.enter('mrbNudge', 'aim:1')
    t.enter('mrbFire')
    assert t.p.evaluate('S.tasks.mrb.won[1]!==null')
    t.enter('mrbDeck', 2)
    t.cmd('mrbLend')
    t.cmd('mrbFire')
    assert t.p.evaluate('S.tasks.mrb.won[2]!==null')
    assert '三颗星缝齐了' in t.p.inner_text('.mrb-stitch')
    for n in range(3):
        t.cmd('mrbSelect', n)
        t.cmd('mrbStyle', n)
        t.cmd('mrbSave')
        assert t.p.evaluate('S.tasks.mrb.band.idx') == n
    t.cmd('mrbWatch')
    t.link('waniWash-7', '.mrb-stitch ')
    t.route('waniWash')
    assert t.p.is_visible('#r-waniWash-7 [data-mrb=gift]')


def corner(t):
    # 旧版 corner 接着进入主线校对。这里先验印收据，独立检查晚报支线的回信。
    p = t.p
    t.url('paper.qc/raceBox')
    t.link('cnrDesk', '#r-raceBox-3 ')
    t.route('cnrDesk')
    assert not p.evaluate('pageAllowed(R.cnrTeacher)||pageAllowed(R.cnrThank)')
    assert not p.evaluate("Q.find('老垫子',{allowed:pageAllowed}).some(h=>h.r.id==='cnrTeacher')")
    t.cmd('cnrSlip', 0)
    assert '八月十五日' in p.inner_text('.cnrNote')
    t.cmd('cnrSlip', 2)
    assert '图片从略' in p.inner_text('.cnrNote')
    t.enter('cnrSlip', 1)
    t.cmd('cnrBack')
    t.cmd('cnrSlip', 1)
    t.cmd('cnrShift', 1)
    p.reload()
    assert p.evaluate('S.tasks.cnr.x===-2')
    for n in [1, 1, 1, -1]:
        t.enter('cnrShift', n)
    t.cmd('cnrTime', 2)
    t.cmd('cnrTime', 0)
    assert not p.evaluate('S.tasks.cnr.correct')
    t.cmd('cnrTime', 1)
    assert not t.active('proof') and not p.evaluate('pageAllowed(R.cnrTeacher)')
    for n in [1, 2, 0]:
        t.enter('cnrSeal', n)
        assert p.evaluate('S.tasks.cnr.mark') == n
    assert p.evaluate("Q.find('老垫子',{allowed:pageAllowed}).some(h=>h.r.id==='cnrTeacher')")
    t.link('cnrThank')
    t.route('cnrDesk')
    assert p.evaluate("here().anchor==='cnrThank'")
    t.link('hutcoin-2', '#r-cnrThank ')
    t.route('hutcoin')
    assert p.is_visible('#r-hutcoin-2 .cnrReceipt')
    t.link('cnrAsk', '#r-hutcoin-2 ')
    t.route('cnrAsk')


def inkpad(t):
    p = t.p
    t.url('fm.qc/pcdPost')
    t.link('pcdPair')
    t.enter('pcdMove',-1)
    t.enter('pcdMove',-1)
    t.enter('pcdSnap')
    assert p.evaluate('S.tasks.pcd.pair')
    t.link('pcdPost','.pcd-align ')
    for ix,dest in enumerate(['abcLesson-8','raceC6-3','hutmap-3']):
        if ix:t.cmd('pcdNew')
        t.cmd('pcdTo',ix);t.cmd('pcdView',ix)
        tap(p,'ink');tap(p,'inkStamp:'+['star','bird','lamp'][ix])
        t.key('#rvInk','Space');tap(p,'dryInk')
        t.cmd('pcdMark',ix+1);t.cmd('pcdSend')
        tap(p,'foldCard');tap(p,'dropCard')
        t.link(dest,'.pcd-wait ')
        tap(p,'putBanks:0')
        for _ in range(2):tap(p,'nudge:-1')
        tap(p,'stitch');tap(p,'keepWall')
        assert p.evaluate('S.tasks.pcd.paper.ink && S.tasks.pcd.paper.joined')
        t.link('pcdPost','.pcd-return ')


def busride(t):
    rain.coach(t.p,t)
    t.scene = SCENES['bus']
    t.arrived()


# 原用例合并了多个故事、会再撤回投稿或在中途写入减动效设置。
# 拆分成各自的新档，设置也从托盘点入，每一封回信都留在原楼。
SEPARATE = {
    'cnr': corner, 'pcd': inkpad, 'bus': busride,
    'rod': rod, 'wani': wani, 'lab': crab, 'reu': cards, 'mrb': marble,
    'kpsTag': keepsake, 'kpsNib': keepsake, 'kpsSill': keepsake,
}


def check(t):
    key = t.row['key']
    if key in SEPARATE:
        SEPARATE[key](t)
    else:
        matches = [name for name, targets in walk.revisits.items()
                   if set(targets.split()).intersection(t.row['remaining'])]
        assert len(matches) == 1, (key, matches)
        getattr(walk, matches[0])(t)
    t.revisit()


def main():
    bad = []
    scenes = objects = 0
    count = replies = folds = 0
    started = time.monotonic()
    with browser_slot(), sync_playwright() as pw:
        browser = pw.chromium.launch(channel='msedge', headless=True)
        try:
            with fresh(browser) as p:
                rows = {r['key']: r for r in p.evaluate('Q.atlasEntries()')}
            groups = {
                'objects': list(OBJECTS),
                'places': list(SCENES),
                'native': [k for k in rows if k not in OBJECTS and k not in SCENES],
            }
            all_keys = sum(groups.values(), [])
            assert len(all_keys) == 111 and set(all_keys) == set(rows)
            assert tuple(map(len, groups.values())) == (38, 51, 22)
            targets = [reply for row in rows.values() for reply in row['remaining']]
            assert len(targets) == len(set(targets)) == 266
            names = [x for x in sys.argv[1:] if not x.startswith('--')]
            selected = list(dict.fromkeys(k for name in names for k in groups.get(name, [name]))) or all_keys
            assert set(selected).issubset(all_keys), set(selected).difference(all_keys)
            for key in selected:
                print(f'[{count+1}/{len(selected)}] {key} {rows[key]["title"]}', flush=True)
                count += 1
                began = time.monotonic()
                try:
                    with fresh(browser) as p:
                        t = Reader(p, rows[key])
                        try:
                            check(t)
                        except Exception:
                            # 取证也可能超时。始终向上报告最先失败的操作。
                            try:
                                at = p.locator('#paper').get_attribute('data-page',timeout=1200)
                            except Exception as diagnostic:
                                at = '未能读取页名（'+type(diagnostic).__name__+'）'
                            print('页面、展开记录', at, t.opened, flush=True)
                            raise
                    replies += len(rows[key]['remaining'])
                    folds += len(t.opened)
                    scenes += bool(t.scene)
                    objects += key in OBJECTS
                    print(f'  OK {time.monotonic()-began:.1f}s',
                          t.scene or ('bench' if t.bench else 'web'), t.opened, flush=True)
                except Exception:
                    bad.append(key)
                    traceback.print_exc(limit=7)
                    if '--stop' in sys.argv:
                        break
        finally:
            browser.close()
    passed = count-len(bad)
    print(f'{passed}/{count} 条（物件 {objects}，现场 {scenes}，网页 {passed-objects-scenes}）'
          f'，{replies} 封回信各回访两次，展开 {folds} 次，用时 {time.monotonic()-started:.1f}s')
    assert not bad, bad
    if len(selected) == len(all_keys):
        assert (passed,objects,scenes,passed-objects-scenes,replies) == (111,38,51,22,266)


if __name__ == '__main__':
    main()
