"""校对席七秒、阁楼放映。只读真实存档，字幕用剪辑后获准的片段。"""
import sys
from play import game,Player
from river import tap,spot,scene
from edition import old_desk
from lastlight import endgame,picture


def simple(t):
    old_desk(t,True)
    t.cmd('start');tap(t.p,'simplify')
    assert t.p.evaluate('Q.compactReading() && !QCWorld.classic() && S.clues.cut && Q.mayRewind(S)')


def rewind(p):
    t=Player(p)
    simple(t)
    assert p.evaluate('!S.ending && S.quiet && S.clues.cut')
    t.url('fm.qc/deck')
    t.route('deck')
    t.key('[data-w=listenDesk]','Enter')
    scene(p,'windowTape')
    assert '毛豆' in p.inner_text('#rvStory')
    shots=set()
    for i,(stamp,line) in enumerate([('49.0','毛豆，凳子分两摞。'),('51.8','你又看不见路了。'),('54.8','凳脚'),('55.5','哎。')]):
        p.wait_for_timeout(110)
        assert '00:'+stamp in p.inner_text('.rvTapeKeys')
        assert line in p.inner_text('#rvSubtitle') and '旁人' not in p.inner_text('#rvStory')
        shots.add(picture(p))
        if i<3:tap(p,'tapeNext')
    assert len(shots)==4
    assert '哎' in p.inner_text('#rvStory')
    assert '旁人' not in p.inner_text('#rvStory')
    tap(p,'replayCut')
    assert '毛豆' in p.inner_text('#rvStory')
    p.reload();scene(p,'windowTape')
    assert p.evaluate("checkState(S)")
    p.keyboard.press('Escape');t.route('deck')
    assert not p.is_visible('#river')
    assert p.evaluate("document.activeElement.dataset.w==='listenDesk'")
    t.url('nav.qc/correction');t.cmd('guestSearch')
    assert p.evaluate("S.guest")
    t.url('fm.qc/deck')
    assert not any(s in p.inner_html('#paper') for s in ['毛豆','你又看不见路了','哎。','00:55.5'])
    assert not p.locator('[data-w=listenDesk],[data-act=reelReplay]').count()
    assert p.evaluate('!Q.mayRewind(S) && Q.recoveredCues().length===0')
    t.cmd('exitGuest')


def tape(p):
    t=endgame(p)
    assert p.evaluate('S.track.saved.start===49 && S.track.saved.end===56')
    t.cmd('start');tap(p,'room');scene(p,'room')
    spot(p,'radio');tap(p,'listenDesk')
    scene(p,'windowTape')
    assert '毛豆' in p.inner_text('#rvStory')
    tap(p,'pause')
    before=picture(p)
    p.wait_for_timeout(700)
    assert picture(p)==before
    tap(p,'resume')
    p.locator('[data-w="replayCut"]:visible').wait_for(timeout=12000)
    assert '哎' in p.inner_text('#rvStory')
    assert '旁人' not in p.inner_text('#rvStory') and '00:55.5' in p.inner_text('.rvTapeKeys')
    assert p.evaluate("checkState(S)&&!S.ending && !S.story.public && S.track.saved.end===56")
    tap(p,'closeTape');scene(p,'room')
    tap(p,'web');t.route('release')


def boundary(p):
    t=Player(p)
    simple(t)
    assert p.evaluate("""()=> {
     const data=JSON.parse(JSON.stringify(S));
     data.river.scene='windowTape';
     if(!checkState(data))return false;
     for(const k of ['cut','sync','consent','catalog','l62','terms']){
       const other=structuredClone(data);delete other.clues[k];
       if(checkState(other)||Q.mayRewind(other))return false
     }
     return true
    }""")


if __name__=='__main__':
    for name in sys.argv[1:] or ['rewind','boundary','tape']:
        with game(story=name=='tape') as p:
            globals()[name](p)
            print(name,'PASS',flush=True)
