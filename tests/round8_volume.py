"""音频渲染线程停住时拨动环境音量，两声已排队的船钟仍需保持各自时点与最新音量。"""
from play import Player,game,wait_read
from desk import PROBE


def paused():
    monitor=PROBE+"""window.mixed=[];
    const makeGain=AudioContext.prototype.createGain;
    AudioContext.prototype.createGain=function(...args){const gain=makeGain.apply(this,args);mixed.push(gain);return gain};"""
    with game(init=monitor) as p:
        t=Player(p)
        t.cmd('shoot');t.url('fm.qc/spnMixer');t.cmd('spnSide',1);t.cmd('spnPlay')
        wait_read(p,"mixed.length===2&&mixed[0].context.currentTime>0",5500)
        t.cmd('settings',area='#tray ')
        p.evaluate('mixed[0].context.suspend()')
        before=p.evaluate('[mixed[0].context.currentTime,...bellTimes]')
        assert len(before)==3 and abs(before[2]-before[1]-800)<.01
        for key,volume in [('Home',0),('End',100),('Home',0)]:
            t.key('#s-world',key)
            assert p.evaluate("S.sound.world")==volume
            assert p.evaluate("mixed[0].context.state==='suspended'")
            assert p.evaluate("mixed.every(g=>Math.abs(g.gain.value-S.sound.world*.0069)<.001)"),p.evaluate('mixed.map(g=>g.gain.value)')
        assert p.evaluate('[mixed[0].context.currentTime,...bellTimes]')==before
        p.evaluate("mixed[0].context.resume()")
        wait_read(p,"mixed[0].context.currentTime>"+str(before[0]+.12),4000)
        assert p.evaluate('mixed.every(g=>g.gain.value<.001)')
        t.key('#s-world','End')
        wait_read(p,"mixed.every(g=>Math.abs(g.gain.value-.69)<.001)",1100)
        assert p.evaluate('bellTimes')==before[1:] and p.evaluate("checkState(S)")
        print('paused, resumed, timing PASS')


if __name__=='__main__':
    paused()
