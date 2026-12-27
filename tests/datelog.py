"""在一次性离线 Edge 里核对落款、翻书与拼票。项目根目录运行 python -B tests/datelog.py。"""
import json
import sys
from play import game, Player
from desk import backup, put


def load(t, saved):
    put(t.p, json.dumps(saved).encode())
    t.cmd('loadOK')


def write(t, text):
    t.cmd('greet')
    t.p.fill('#greetingText', text)
    t.click('#postForm .primary')


def give_book(t, page):
    t.cmd('bkfTurn', page)
    t.cmd('bkfTag')
    t.cmd('bkfGive')
    t.route('bkfSill')


def book_and_tickets(t):
    p = t.p
    t.url('paper.qc/bkfMarket')
    for w, h, size in [(390, 844, 1), (320, 675, 2), (1366, 768, 1)]:
        p.set_viewport_size(dict(width=w, height=h))
        t.cmd('settings', area='#tray ')
        t.cmd('size', size)
        t.cmd('close')
        top = []
        for _ in range(4):
            t.cmd('bkfNext')
            top.append(p.evaluate("document.activeElement.getBoundingClientRect().top"))
            assert p.evaluate("""paper.scrollWidth<=paper.clientWidth+1 &&
                paper.querySelectorAll('.bkfSpread[aria-hidden=false]').length===1 &&
                document.activeElement.dataset.act==='bkfNext'""")
        assert max(top) - min(top) < 2, (w, h, top)
        t.key('[data-act=bkfNext]', 'ArrowLeft')
        assert p.evaluate("S.tasks.bkf.opened[0]===0")
    t.url('archive.qc/mthGlass')
    assert '影印件' in p.inner_text('.mth')
    t.cmd('mthJoin')
    assert p.evaluate('S.tasks.mth.join && !S.tasks.mth.paper')
    t.link('mthHat', '.mth ')
    t.cmd('mthFlat')
    t.link('mthGlass', '.mth ')
    p.reload()
    assert '分开看' in p.inner_text('.mth')


def postcard_desk(t):
    """按街坊点数。在回片夹外也能找到未回信的人，玻璃袋的提示按需展开。"""
    p = t.p
    t.url('fm.qc/pcdPost')
    assert '0 / 3 人' in p.inner_text('.pcd-log')
    for k, (person, view, dest, got, left) in enumerate([
        (0, 0, 'abcLesson-8', '九号窗', '三块五、卷边地图'),
        (0, 1, 'abcLesson-8', '九号窗', '三块五、卷边地图'),
        (2, 1, 'hutmap-3', '九号窗、卷边地图', '三块五'),
        (1, 2, 'raceC6-3', '九号窗、三块五、卷边地图', ''),
    ]):
        if k:
            t.enter('pcdNew')
        t.enter('pcdView', view)
        t.enter('pcdTo', person)
        t.enter('pcdMark', 1)
        t.enter('pcdSend')
        if k != 1:
            assert '等' + ['九号窗', '三块五', '卷边地图'][person] + '回信' in p.inner_text('.pcd-log')
        t.link(dest, '.pcd-wait ')
        for place in ('.pcd-return', '.pcd-table'):
            if place == '.pcd-table':
                t.link('pcdPost', '.pcd-return ')
            log = p.inner_text(place + ' .pcd-log')
            assert f'{max(1, k)} / 3 人' in log and '已收　' + got in log, log
            assert ('还没寄给　' + left in log) if left else ('只差白鹭' in log), log
            assert p.evaluate('paper.scrollWidth <= paper.clientWidth + 1')
        if not k:
            t.enter('pcdWall')
            t.cmd('hide', area='#tray ')
            p.reload()
            for w, h in [(320, 675), (390, 844), (768, 1024), (900, 1100)]:
                p.set_viewport_size(dict(width=w, height=h))
                assert p.evaluate("""() => {
                    const sky = $('sky'), box = sky.getBoundingClientRect();
                    const top = box.bottom - box.width * sky.height / sky.width;
                    return sky.dataset.pcdWall === '0' && getComputedStyle(sky).objectFit === 'contain' &&
                        Math.abs(box.bottom - $('tray').getBoundingClientRect().top) < 1 &&
                        $('memo').getBoundingClientRect().bottom <= top;
                }"""), (w, h)
            p.set_viewport_size(dict(width=390, height=844))
            t.cmd('hide', area='#tray ')
            t.cmd('settings', area='#tray ')
            t.cmd('wall', 'sky')
            assert not p.locator('#sky[data-pcd-wall]').count()
            t.cmd('close')
    t.link('pcdPair', '.pcd-log ')
    sheet = p.locator('.pcd-align')
    assert '挪 2 格' not in sheet.aria_snapshot() and '白线' in p.inner_text('.pcd-message')
    t.key('.pcd-hint > summary', 'Enter')
    assert '比右片的低' in sheet.aria_snapshot() and '挪 2 格' not in sheet.aria_snapshot()
    t.key('.pcd-hint details summary', 'Space')
    assert '往上挪 2 格' in sheet.aria_snapshot()
    t.enter('pcdMove', -1)
    assert '往上挪 1 格' in sheet.aria_snapshot()
    assert p.evaluate("document.activeElement.dataset.act === 'pcdMove'")
    p.reload()
    assert not p.locator('.pcd-hint[open]').count()
    t.enter('pcdMove', -1)
    assert '江岸齐了' in p.inner_text('.pcd-message')
    t.enter('pcdSnap')
    assert '白鹭已拼好' in p.inner_text('.pcd-log')
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    for url in ('fm.qc/pcdPost', 'archive.qc/pcdPair', 'archive.qc/abcLesson'):
        t.url(url)
        assert not p.locator('.pcd-log,.pcd-hint,.pcd-return').count()
    t.cmd('exitGuest')
    p.set_viewport_size(dict(width=1366, height=768))
    print('postcard inbox, keyboard hints and portrait wallpaper passed', flush=True)


def first_day(t):
    p = t.p
    t.url('u.wind/cabbage')
    write(t, '鱼缸旁')
    t.url('fm.qc/pcdPost')
    t.cmd('pcdMark', 1)
    t.cmd('pcdSend')
    t.link('abcLesson-8', '.pcd-wait ')
    assert '2023.08.17' in p.inner_text('.pcd-pairname')
    t.link('pcdPost', '.pcd-return ')
    t.cmd('pcdNew')
    t.cmd('pcdView', 1)
    t.cmd('pcdMark', 2)  # 已盖戳，留到下次再寄。
    t.url('paper.qc/bkfMarket')
    for i, n in enumerate((2, 1, 2), 1):
        t.cmd('bkfTurn', n)
        t.cmd('bkfTag')
        t.cmd('bkfTrade', i)
    t.cmd('bkfOpen')
    t.cmd('bkfOpen')
    t.cmd('bkfClaim', 1)
    give_book(t, 1)
    assert '2023.08.17' in p.inner_text('.bkfTitle')
    return json.loads(backup(t))


def revisit(t, branch, original):
    p = t.p
    saved = json.loads(original)
    saved['desk'].update(ending=branch, mail=[branch, 'hello'])
    load(t, saved)
    # 暂存的两个分支在首次交班回执就跳时，寄出的两个仍是当晚。
    expected = {'xh':'2023-08-18','ch':'2024-08-16'}.get(branch,'2023-08-17')
    assert p.inner_text('#clock span') == expected
    t.url('nav.qc/correction')
    t.cmd('dawnRead')
    t.cmd('close')
    p.reload()
    date = '2024-08-16' if branch == 'ch' else '2023-08-18'
    dotted = date.replace('-', '.')
    stamp = date[5:].replace('-', '·')
    label = f'{date[:4]} 年 8 月 {date[-2:]} 日'
    assert p.inner_text('#clock span') == date
    t.url('u.wind/cabbage')
    assert '8 月 17 日' in p.inner_text('.postMark')
    t.cmd('postAsk')
    t.cmd('postCheck')
    t.link('cabbage', '.postRows ')
    write(t, '鱼缸旁有一条船')
    assert '8 月 17 日' in p.inner_text('.postMark')
    assert p.inner_text('.postNote').count(label) == 3
    t.cmd('postErase')
    t.cmd('postConfirm')
    assert p.evaluate('!S.tasks.bell.cabbage && !S.ink.cabbage')
    write(t, '只给屋主看的新脚印')
    assert label in p.inner_text('.postMark')
    t.url('fm.qc/pcdPost')
    assert '08·17' in p.inner_text('.pcd-stamp')
    t.cmd('pcdSend')
    t.link('abcLesson-8', '.pcd-wait ')
    assert dotted in p.inner_text('.pcd-pairname')
    assert '2023.08.17' in p.inner_text('.pcd-rear')
    t.link('pcdPost', '.pcd-return ')
    t.cmd('pcdNew')
    t.cmd('pcdTo', 1)
    t.cmd('pcdMark', 0)
    assert stamp in p.inner_text('.pcd-stamp')
    t.cmd('pcdSend')
    t.link('raceC6-3', '.pcd-wait ')
    assert dotted in p.inner_text('.pcd-pairname')
    t.cmd('pcdWall')
    t.url('archive.qc/pcdPair')
    assert '2010.05.09' in p.inner_text('.pcd-years')
    for _ in range(2):
        t.cmd('pcdMove', -1)
    t.cmd('pcdSnap')
    t.link('pcdQueue', '.pcd-align ')
    assert dotted in p.inner_text('.pcd-joined')
    t.url('dv.qc/bkfSill')
    assert '2023.08.17' in p.inner_text('.bkfTitle')
    t.link('bkfMarket', '.bkfReward ')
    assert p.evaluate("""() => {
      const frame=paper.getBoundingClientRect(), book=paper.querySelector('.bkfRead').getBoundingClientRect();
      return book.top>=frame.top && book.bottom<=frame.bottom
    }""")
    give_book(t, 2)
    assert dotted in p.inner_text('.bkfTitle')
    t.enter('bkfSwap', 1)
    assert '2023.08.17' in p.inner_text('.bkfTitle')
    t.enter('bkfSwap', 2)
    t.link('bkfError', '.bkfBox ')
    assert '2023.08.17' in p.inner_text('.bkfMargin')
    t.url('dv.qc/mthSlip')
    assert '2008-08-20' in p.inner_text('#r-mthSlip')
    t.cmd('mthTurn')
    t.cmd('mthWing', 1)
    t.link('mthLens')
    t.cmd('mthDepth', 2)
    t.link('mthScene')
    t.cmd('mthMove', 'l')
    t.cmd('mthOffer')
    t.link('guest-3', '.mth ')
    assert dotted in p.inner_text('.mth-return')
    restored = json.loads(backup(t))
    load(t, restored)
    p.reload()
    assert dotted in p.inner_text('.mth-return')
    t.url('u.wind/cabbage')
    assert label in p.inner_text('.postMark')
    t.url('fm.qc/pcdPost')
    t.cmd('pcdRead', 2)
    assert '2023.08.17' in p.inner_text('.pcd-pairname')
    t.cmd('pcdRead', 0)
    assert dotted in p.inner_text('.pcd-pairname')
    assert p.evaluate('S.tasks.pcd.paper.day') == date
    t.url('dv.qc/bkfSill')
    assert dotted in p.inner_text('.bkfTitle')
    print(branch, date, 'dated and restored', flush=True)
    return restored


def isolation(t):
    p = t.p
    snapshot = 'JSON.stringify([S.tasks.bkf,S.tasks.pcd,S.tasks.bell,S.tasks.mth,S.ink,S.wall,S.tasks.dawn])'
    before = p.evaluate(snapshot)
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    for url, selector in [('u.wind/cabbage', '.postNote'), ('fm.qc/pcdPost', '.pcd-file'),
                          ('dv.qc/bkfSill', '[data-act=bkfSwap]'), ('dv.qc/guest', '.mth-return')]:
        t.url(url)
        assert not p.locator(selector).count()
    t.cmd('exitGuest')
    t.url('u.wind/me')
    t.cmd('denMode', 'replay')
    t.cmd('denRun', 'pcd')
    t.cmd('pcdMark', 1)
    assert '08·17' in p.inner_text('.pcd-stamp')
    t.cmd('pcdSend')
    t.cmd('denAgain')
    assert not p.locator('.pcd-file').count()
    t.cmd('denExit')
    assert before == p.evaluate(snapshot)
    t.cmd('more')
    t.cmd('storage')
    t.cmd('reset')
    t.cmd('resetOK')
    p.reload()
    assert p.evaluate('!S.tasks.bkf && !S.tasks.pcd && !S.tasks.bell && !S.tasks.mth && !S.ink.cabbage')
    # 新开一夜从 2008 序幕开始，不能把片头年份当作存档值班日。
    from river import scene, tap
    scene(p,'opening')
    assert p.evaluate("Q.playerDay()==='2023-08-17' && !S.shot")
    tap(p,'skip')
    assert p.evaluate('QCWorld.classic()&&S.river.flags.free'), '新开一夜应保留原先的纯网页和桌面偏好'
    t.route('camera')
    assert p.inner_text('#clock span') == '2023-08-17'


def old_desk(t, saved):
    p = t.p
    tasks = saved['desk']['tasks']
    for item in [tasks['mth'], tasks['bkf'], tasks['bell']['cabbage'], tasks['pcd'],
                 tasks['pcd']['paper'], *tasks['pcd']['list']]:
        for key in list(item):
            if key in ('day', 'days') or key.endswith('Day'):
                del item[key]
    load(t, saved)
    assert p.inner_text('#clock span') == '2024-08-16'
    t.url('u.wind/cabbage')
    assert '8 月 17 日' in p.inner_text('.postMark')
    for url, selector in [('dv.qc/bkfSill', '.bkfTitle'), ('fm.qc/pcdPost', '.pcd-pairname'),
                          ('dv.qc/guest', '.mth-return'), ('bbs.qc/pcdQueue', '.pcd-joined')]:
        t.url(url)
        assert '2023.08.17' in p.inner_text(selector)
    print('undated backup, guest, replay and clean start passed', flush=True)


# --town 可接 walk 的用例名。用同一条玩家路线比对当晚、次日及次年的落款。
returns = {
    'pond': ('hutdad', '[data-wani=hutdad] > b'),
    'race': ('raceMeet', '.race-reunion b'),
    'window': ('huteaves-5', '.win-return b'),
    'keepsakes': ('waniWash-4', '.kpsEcho b'),
    'breakfast': ('pxdRub-8', '.brfEcho b'),
    'clinic': ('lioBraid-6', '.clnEcho b'),
    'corner': ('hutcoin-2', '.cnrReceipt b'),
    'diary': ('slvNews-4', '.dyrEcho b'),
    'wedding': ('hutpit-4', '.wedEcho b'),
    'diploma': ('vcrAir-8', '.dplEcho b'),
    'milk': ('movTie-4', '.mlkEcho b'),
    'salvage': ('mlkWake-3', '.slvEcho b'),
    'sewing': ('hutnine-4', '.sewReceipt b'),
    'moving': ('winCall-3', '.movAnswer small'),
    'noodle': ('hutmap-4', '.ndlSmall small'),
    'rehearse': ('rhsMark', '.rhsLine b'),
    'studio': ('nctClip', '.nctFix b'),
    'locker': ('mthMap-4', '.lkrEcho b'),
    'ringtoss': ('tosAsk-6', '.tosEcho b'),
    'jukebox': ('nctWall-1', '.juk-stub b:first-child'),
    'tangram': ('tgmYard-3', '.tgm-mail b'),
    'choir': ('huttower-5', '.choReceipt b'),
}


def town(t, names):
    import walk
    p = t.p
    original = json.loads(backup(t))
    def visit(dest):
        t.url(p.evaluate("id=>address(id)", dest))

    for name in names or returns:
        page, selector = returns[name]

        def verify(day, dest=page, target=selector):
            visit(dest)
            text = p.locator(target).first.inner_text()
            assert day in text, (name, dest, text, day)

        for tag, day in [('', '2023.08.17'), ('cs', '2023.08.18'), ('ch', '2024.08.16')]:
            original['desk'].update(ending=tag, mail=[tag, 'hello'] if tag else ['hello'])
            load(t, original)
            if tag:
                t.url('nav.qc/correction')
                t.cmd('dawnRead')
                t.cmd('close')
            getattr(walk, name)(t)
            p.reload()
            verify(day)
            saved = json.loads(backup(t))
            if not tag:
                saved['desk'].update(ending='xs', mail=['xs', 'hello'])
                load(t, saved)
                t.url('nav.qc/correction')
                t.cmd('dawnRead')
                t.cmd('close')
                verify(day)
                # 同一存档里再做一件。新回信不能改写另一件的原始落款。
                if name == 'milk':
                    visit('mlkRound')
                    t.cmd('mlkPin', 0)
                    verify('2023.08.18')
                    verify(day, 'mlkErr')
                elif name == 'sewing':
                    visit('sewbench')
                    t.cmd('sewhue', 2)
                    t.cmd('sewfinish')
                    verify('2023.08.18', 'winThread-6', '#r-winThread-6 .sewTitle small')
                    verify(day)
                elif name == 'noodle':
                    visit('ndlShelf')
                    t.cmd('ndlEdit')
                    t.cmd('ndlRim', 0)
                    t.cmd('ndlServe')
                    assert '2023.08.18' in p.inner_text('.ndlShelf .ndlBar')
                    t.cmd('ndlRecall', 1)
                    verify(day)
                    verify(day, 'ndlColumn', '.ndlNote b')
                elif name == 'studio':
                    visit('nctLetter')
                    t.cmd('nctTake', 0)
                    t.cmd('nctCopy')
                    t.cmd('nctSend')
                    assert '2023.08.18' in p.inner_text('.nctMail .nctHd')
                    t.cmd('nctTake', 1)
                    verify(day)
                elif name == 'jukebox':
                    t.cmd('jukRecall', 1)
                    t.cmd('jukSend')
                    verify('2023.08.18')
                    verify(day, 'rodPond-5')
                    verify(day, 'jukJam-5', '.juk-found b')
            elif tag == 'ch':
                # 老桌面没有落款字段。导入时须保留画面，不能用读档时的日期补齐。
                def no_dates(record):
                    return {k: v for k, v in record.items()
                            if k not in ('day', 'days') and not k.endswith(('Day', 'Days'))}
                saved['desk']['tasks'] = json.loads(json.dumps(saved['desk']['tasks']), object_hook=no_dates)
                load(t, saved)
                verify('2023.08.17')
            print(name, day, 'passed', flush=True)


if __name__ == '__main__' and '--postcards' in sys.argv:
    # 旧明信片由蓝筒直接投递。启用像素现场时的封套和拼岸另由 inks 覆盖。
    with game(pure=True) as page:
        postcard_desk(Player(page))
elif __name__ == '__main__' and '--town' in sys.argv:
    with game() as page:
        town(Player(page), sys.argv[sys.argv.index('--town') + 1:])
elif __name__ == '__main__':
    with game(pure=True) as page:
        player = Player(page)
        book_and_tickets(player)
        original = json.dumps(first_day(player))
        for tag in ('cs', 'xs', 'xh', 'ch'):
            last = revisit(player, tag, original)
        isolation(player)
        postcard_desk(player)
        old_desk(player, last)
