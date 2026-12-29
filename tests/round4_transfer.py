"""旧版题签进度读回、真实备份往返、离线和本机 Pages 入口。
可选 --previous 旧版离线游戏目录 --site build_pages.py 构建的目录。
"""
from argparse import ArgumentParser
from contextlib import contextmanager
from functools import partial
from hashlib import sha256
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from zipfile import ZipFile

from desk import backup, put
from play import FILE, Player, browser_slot, sync_playwright
from refit_ticket import begin, compare, ledger, same_line, address
from river import scene


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


@contextmanager
def local_site(folder):
    if not folder:
        yield None
        return
    assert (folder / 'index.html').is_file() and (folder / FILE.name).is_file()
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Quiet, directory=str(folder))) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield 'http://127.0.0.1:' + str(server.server_port) + '/'
        finally:
            server.shutdown()
            thread.join()


@contextmanager
def fresh(browser, url):
    errors = []
    site = url.startswith('http://127.0.0.1:')
    with browser.new_context(offline=not site, reduced_motion='reduce',
                             viewport={'width': 1366, 'height': 768}) as ctx:
        p = ctx.new_page()
        p.set_default_timeout(5000)
        p.set_default_navigation_timeout(20000)
        p.on('pageerror', lambda err: errors.append(str(err)))
        p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        p.on('requestfailed', lambda req: errors.append((req.url, req.failure)))
        p.on('response', lambda r: errors.append((r.url, r.status)) if r.status >= 400 else None)
        p.goto(url)
        if site:
            p.click('#play')
            p.wait_for_load_state()
            assert p.locator('link#game-style').count() == 1
        scene(p, 'opening')
        yield p
        assert not errors, errors


def offline_copy(folder):
    target = 'downloads/404-summer-night.zip'
    page = (folder / 'index.html').read_text(encoding='utf-8')
    assert (folder / target).is_file(), '展示页缺少与当前在线版配套的离线包'
    digest = sha256((folder / target).read_bytes()).hexdigest()
    assert page.count(f'href="{target}?v={digest[:12]}"') == 2
    assert (folder / (target + '.sha256')).read_text().split() == [digest, Path(target).name]
    root = FILE.parent
    files = [FILE] + [p for p in (root / 'src').rglob('*') if p.suffix in ('.js', '.css', '.wav')]
    with ZipFile(folder / target) as z:
        assert sorted(z.namelist()) == sorted(p.relative_to(root).as_posix() for p in files)
        for original in files:
            assert z.read(original.relative_to(root).as_posix()) == original.read_bytes(), original
    return digest


def download(browser, site, digest):
    with browser.new_context(accept_downloads=True) as ctx:
        p = ctx.new_page()
        p.goto(site, timeout=20000)
        with p.expect_download(timeout=20000) as file:
            p.click('a.download')
        assert sha256(file.value.path().read_bytes()).hexdigest() == digest
        print('展示页两处离线入口、下载校验值及解包内容通过', flush=True)


def samples(browser, url):
    with fresh(browser, url) as p:
        t = Player(p)
        begin(p, 'R', manual=True)
        same_line(p)
        compare(p, '7 楼')
        ledger(p)
        t.link('show')
        t.link('seek')
        t.cmd('only')
        address(t, 'sub')
        t.cmd('original', 'sub')
        t.evidence('sub', 'seek')
        if p.is_visible('.inq-paired'):
            t.cmd('titleTimeline')
        assert p.is_visible('[data-step=time]')
        out = {}
        for length, additions in [(0, []), (2, ['sub', 'source']), (4, ['reprint', 'seek'])]:
            if length:
                t.cmd('titleTimeline')
            for item in additions:
                t.cmd('inqOrder', item)
            if length == 4:
                t.cmd('inqCheck')
            if p.is_visible('#popup'):
                t.cmd('close')
            assert p.evaluate('checkState(S)')
            out[length] = backup(t)
        return out


def verify(p, data, length):
    t = Player(p)
    put(p, data)
    t.cmd('loadOK')
    assert p.evaluate("S.side==='R' && S.clues.sub && S.clues.path && checkState(S)")
    assert p.evaluate('S.tasks.inquiry.sub.line.length') == length
    assert p.evaluate('!!Q.titleTimelineDone()') == (length == 4)
    assert '0/4' not in p.text_content('#memo .job-papers')
    if length == 2:
        assert '2/4' in p.inner_text('#memo .job-papers')
        t.cmd('titleTimeline', area='#memo ')
        assert p.locator('[data-act=inqOrder][aria-pressed=true]').count() == 2
        t.cmd('close')
    else:
        assert not p.locator('#memo .job-papers [data-act=titleTimeline]').count()
    p.reload()
    assert p.evaluate('S.tasks.inquiry.sub.line.length') == length
    assert p.evaluate('checkState(S)')
    return backup(t)


def run(old, folder):
    digest = offline_copy(folder) if folder else None
    current = FILE.as_uri()
    prior = (old / FILE.name).resolve().as_uri() if old else current
    with browser_slot(), sync_playwright() as pw, local_site(folder) as site:
        edge = pw.chromium.launch(channel='msedge', headless=True)
        try:
            saves = samples(edge, prior)
            for length, payload in saves.items():
                with fresh(edge, current) as p:
                    payload = verify(p, payload, length)
                with fresh(edge, site or current) as p:
                    payload = verify(p, payload, length)
                with fresh(edge, current) as p:
                    verify(p, payload, length)
                print('题签', length, '导入、重载和两次重新导出读回通过', flush=True)
            if site:
                download(edge, site, digest)
                with fresh(edge, site) as p:
                    begin(p, 'L', manual=True)
                print('Edge 展示页启动通过', flush=True)
        finally:
            edge.close()
        chrome = pw.chromium.launch(channel='chrome', headless=True)
        try:
            for url in [current] + ([site] if site else []):
                with fresh(chrome, url) as p:
                    begin(p, 'R', manual=True)
                    same_line(p)
                    compare(p, '7 楼')
                    ledger(p)
                print('Chrome', '展示页' if url == site else '离线', '新档至交接簿通过', flush=True)
        finally:
            chrome.close()


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--previous', type=Path)
    parser.add_argument('--site', type=Path)
    args = parser.parse_args()
    run(args.previous, args.site)
