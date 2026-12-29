"""python -B tests/ambience.py  验证离线切页、慢速水声和漫游回奏。"""
import sys
import time
from contextlib import contextmanager
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from desk import PROBE
from play import FILE, ROOT, Player, game, sync_playwright


class LocalGame(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def log_message(self, *args):
        pass

    def send_head(self):
        if self.path == '/favicon.ico':
            self.send_response(204)
            self.end_headers()
            return
        path = Path(self.translate_path(self.path)).resolve()
        if path != FILE and not (path.is_relative_to(ROOT/'src') and path.is_file()):
            self.send_error(404)
            return
        return super().send_head()

    def copyfile(self, source, output):
        if not self.path.endswith('/water.wav'):
            return super().copyfile(source, output)
        # 仅延迟江水，保证玩家切走时连第一帧都没有；保留真实的浏览器媒体管线。
        time.sleep(.55)
        while block := source.read(32768):
            output.write(block)
            time.sleep(.5 if source.tell()==327680 else .05)


@contextmanager
def slow_game():
    with ThreadingHTTPServer(('127.0.0.1', 0), LocalGame) as server, sync_playwright() as pw:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            browser = pw.chromium.launch(channel='msedge', headless=True)
            try:
                yield browser, f'http://127.0.0.1:{server.server_port}/{FILE.name}'
            finally:
                browser.close()
        finally:
            server.shutdown()
            thread.join()


WATER = PROBE + """
window.stops=[];window.starts=[];
window.river=()=>usedAudio.find(a=>a.src.endsWith('/water.wav'));
window.full=a=>a.readyState>=2&&a.buffered.length&&a.buffered.end(a.buffered.length-1)>=a.duration-.01;
const playMedia=HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play=function(){
    if(this===river())this.addEventListener('playing',()=>starts.push(this.volume),{once:true});
    return playMedia.call(this)
};
const pauseMedia=HTMLMediaElement.prototype.pause;
HTMLMediaElement.prototype.pause=function(){
    if(this===river())stops.push([this.readyState,!!full(this),this.volume]);
    return pauseMedia.call(this)
};
"""


def water_trip(p, delay, action, slow=False):
    finished, failed = [], []
    p.on('requestfinished', lambda r: finished.append(r.url) if r.url.endswith('/water.wav') else None)
    p.on('requestfailed', lambda r: failed.append((r.url, r.failure)))
    Player(p).url('bbs.qc/lost/3716')
    p.evaluate("""([delay,action])=>{
        go('photo');
        const leave=()=>{
            window.departed=river()?.readyState;
            if(action==='mute'){S.sound.all=true;Q.audio.update()}
            else if(action==='slider'){S.sound.world=0;Q.audio.update()}
            else go('seek');
        };
        if(action==='slider') {
            const check=()=>river()?.volume>0?leave():requestAnimationFrame(check);
            check()
        }else setTimeout(leave,delay)
    }""", [delay, action])
    p.wait_for_function("()=>window.departed!==undefined")
    if action == 'slider':
        assert p.evaluate("departed>=2 && !full(river()) && !stops.length")
    elif slow:
        assert p.evaluate("departed===0 && !river().volume && !stops.length"), p.evaluate("stops")
    if action == 'return':
        p.evaluate("go('show')")
    else:
        p.wait_for_function("()=>river().paused && full(river())")
        assert p.evaluate("!river().volume && stops.length===1 && stops[0][1] && !stops[0][2]"), p.evaluate('stops')
        if action == 'mute':
            assert p.evaluate('S.sound.all && !Q.audio.count')
            p.evaluate("S.sound.all=false;Q.audio.update()")
        elif action == 'slider':
            p.evaluate("S.sound.world=35;Q.audio.update()")
        else:
            p.evaluate("go('quote')")
    p.wait_for_function("()=>full(river()) && !river().paused && river().currentTime>0 && river().volume>0")
    assert p.evaluate("usedAudio.filter(a=>a.tag==='water').length===1 && !river().error")
    if slow:
        assert p.evaluate("starts[0]===0"), p.evaluate("starts")
    if action == 'return':
        assert not p.evaluate('stops')
    p.evaluate("S.sound.all=true;Q.audio.update()")
    assert p.evaluate('!Q.audio.count && river().paused && !river().volume')
    assert len(finished)==1 and not failed, (finished, failed)


def water():
    cases = [(230, 'leave'), (280, 'mute'), (390, 'return')]
    for delay, action in cases:
        with game(init=WATER) as p:
            water_trip(p, delay, action)
    with slow_game() as (browser, url):
        for delay, action in cases + [(0, 'slider')]:
            errors = []
            p = browser.new_page()
            p.set_default_timeout(5000)
            p.on('pageerror', lambda err: errors.append(str(err)))
            p.on('console', lambda msg: errors.append(msg.text) if msg.type=='error' else None)
            p.add_init_script(WATER)
            p.goto(url, timeout=20000)
            if p.is_visible('#river[data-scene=opening]'):
                p.evaluate("""()=>{
                    Object.assign(S.river.flags,{pc:true,fullWeb:true,free:true});
                    QCWorld.web('camera')
                }""")
            water_trip(p, delay, action, slow=True)
            assert not errors, errors
            p.close()
    print('Water: file and slow HTTP, leave/mute/return/slider, one complete request each', flush=True)


CLOCK = PROBE + """
window.now=Date.now();Date.now=()=>now;
window.song=k=>usedAudio.find(a=>a.tag===k);
window.sounding=()=>usedAudio.filter(a=>['room','late','home','waltz'].includes(a.tag)&&!a.paused);
"""


def finish(p, key='room', soft=False):
    p.wait_for_function("k=>song(k)?.currentTime>0 && !song(k).paused && song(k).volume>0", arg=key)
    assert p.evaluate("k=>!song(k).loop && sounding().length===1", key)
    if soft:
        assert p.evaluate("k=>Math.abs(song(k).goal - S.sound.music/100*.68*({room:.49,late:.63,home:.58})[k])<.0001", key)
    p.evaluate("k=>song(k).currentTime=song(k).duration-.09", key)
    p.wait_for_function("k=>song(k).ended", arg=key)


def roaming():
    with game(init=CLOCK) as p:
        t = Player(p)
        t.submit_photo()
        finish(p)
        p.evaluate("now+=240000;go('cabbage')")
        finish(p, soft=True)
        p.evaluate("now+=599999;go('den')")
        assert p.evaluate("!sounding().length")
        p.evaluate("now++;refresh()")
        assert p.evaluate("!sounding().length")
        t.url('u.wind/cabbage')
        t.url('u.wind/me')
        finish(p, soft=True)
        p.evaluate("now+=600000;go('relayPic')")
        assert p.evaluate("!sounding().length")
        t.cmd('drawCrab', 1)
        assert p.evaluate("S.tasks.echo.relayPic>0")
        finish(p, soft=True)
        p.evaluate("now+=600000")
        t.cmd('drawCrab', 2)
        assert p.evaluate("!sounding().length")
        p.evaluate("S.sound.all=true;Q.audio.update();go('den');S.sound.all=false;Q.audio.update()")
        assert p.evaluate("!sounding().length")
        p.evaluate("go('cabbage');S.sound.music=0;go('den');S.sound.music=23;Q.audio.update()")
        assert p.evaluate("!sounding().length")
        p.evaluate("go('cabbage');S.guest=true;go('den');S.guest=false;refresh()")
        assert p.evaluate("!sounding().length")
        p.evaluate("playPractice(Q.atlasEntries().find(r=>r.replies.includes('relayPic')))")
        assert p.evaluate("Q.practicing()&&!sounding().length")
        p.evaluate("Q.exitPractice()")
        assert p.evaluate("!Q.practicing()&&!sounding().length")
        p.evaluate("go('deck');S.tasks.lab={claw:1};refresh()")
        assert p.evaluate("S.tasks.echo.labPress && !sounding().length")
        t.url('u.wind/me')
        finish(p, soft=True)
        assert p.evaluate("usedAudio.filter(a=>a.tag==='room').length===1")
    print('Music: 4 min station, 10 min return/new reply, same-page, mute, guest, practice, deck', flush=True)


def chapters():
    with game(init=CLOCK) as p:
        t = Player(p)
        p.evaluate("S.clues.path=true")
        t.url('u.wind/cabbage')
        p.wait_for_function("()=>song('late')?.currentTime>.4")
        t.cmd('settings', area='#tray ')
        t.cmd('testSong', 'room')
        assert p.evaluate("song('late').paused && !song('room').paused && sounding().length===1")
        held = p.evaluate("song('late').currentTime")
        p.wait_for_function("()=>song('room').currentTime>.1")
        t.cmd('close')
        p.wait_for_function("()=>!song('late').paused")
        assert p.evaluate("at=>song('room').paused && song('late').currentTime>=at", held)
        finish(p, 'late')
        p.evaluate("now+=600000;go('den')")
        finish(p, 'late', soft=True)
        p.evaluate("S.ending='cs';go('cabbage')")
        finish(p, 'home')
        p.evaluate("now+=600000;go('den')")
        finish(p, 'home', soft=True)
        # 听过点唱和设置里的试听，回屋时都要从实际发声重新算十分钟。
        p.evaluate("now+=600000;go('jukPlay')")
        t.cmd('jukSelect', 1)
        t.cmd('jukPlay')
        p.wait_for_function("()=>sounding().length===1 && !song('late').paused && song('late').currentTime>.1")
        t.url('u.wind/me')
        assert p.evaluate("!sounding().length")
        p.evaluate("now+=600000;go('cabbage')")
        t.cmd('settings', area='#tray ')
        t.cmd('testSong', 'room')
        p.wait_for_function("()=>sounding().length===1 && song('room')?.currentTime>.1")
        t.cmd('testStop')
        t.cmd('close')
        p.wait_for_function("()=>!sounding().length")
        t.url('u.wind/me')
        assert p.evaluate("!sounding().length")
        # 只模拟可见性信号，不切换系统窗口焦点。回前台时没有积压的回奏。
        p.evaluate("""()=>{
            now+=600000;go('cabbage');
            Object.defineProperty(document,'hidden',{value:true,configurable:true});
            document.dispatchEvent(new Event('visibilitychange'));
            go('den');delete document.hidden;
            document.dispatchEvent(new Event('visibilitychange'));
        }""")
        assert p.evaluate("!sounding().length")
        p.evaluate("go('cabbage');go('den')")
        finish(p, 'home', soft=True)
    print('Music: late and home, jukebox and preview cooldown, visibility', flush=True)


if __name__ == '__main__':
    for case in [water, roaming, chapters]:
        if len(sys.argv)==1 or case.__name__ in sys.argv[1:]:
            case()
