"""竖屏街坊图、夜间环境音和后台静止。离线浏览器，不用玩家存档。"""
from play import game,Player
from river import tap,spot,scene
from desk import PROBE
import sys

def portrait(p):
    t=Player(p);t.cmd('start');tap(p,'simplify')
    t.cmd('start');tap(p,'places');scene(p,'city')
    assert p.evaluate("document.activeElement.matches('#rvHeader strong')&&document.activeElement.innerText==='街坊图'")
    for w,h in [(320,675),(360,720),(390,844),(430,932),(540,900),(768,1024)]:
        p.set_viewport_size({'width':w,'height':h})
        # 等这次 resize 的实际画布就位，避免断言读到上一种宽度的路牌位置。
        p.wait_for_function("w=>Math.abs(rvPlane.getBoundingClientRect().width-w)<1",arg=w)
        assert p.is_visible('.rvLocalStops')
        assert p.evaluate("""()=>[...document.querySelectorAll('#rvSites button,#rvStory button,#rvHeader button')].filter(b=>b.offsetWidth).every(b=>{
          const r=b.getBoundingClientRect();
          return r.left>=0&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight+1&&
            b.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))
        })"""),(w,h)
        assert p.locator('.rvLocalStops button:visible').count()==3
        assert p.locator('.rvLocalStops canvas:visible').count()==3
    tap(p,'mapSun')
    p.set_viewport_size({'width':390,'height':844})
    p.locator('.rvLocalStops button').first.click()
    assert p.evaluate('!!QCWorld.streets[S.river.scene]')
    tap(p,'places')
    for i in range(8):
        spot(p,'d'+str(i+1))
        assert p.locator('.rvStops button').count()>=2
        tap(p,'resume')
    t.click('#river [data-w=room]');scene(p,'room')

def beds(p):
    t=Player(p);t.cmd('start');tap(p,'places')
    for i,where,sound in [(1,'hall','water'),(2,'market','skillet'),(3,'classroom','fan'),(4,'studio','fan'),
                         (5,'booth','motor'),(6,'yard','insects'),(7,'press','printing'),(8,'bus','shower')]:
        spot(p,'d'+str(i));tap(p,'walk:'+where);scene(p,where)
        p.wait_for_function("tag=>usedAudio.some(x=>x.tag===tag&&!x.paused&&x.currentTime>0&&x.volume>0)",arg=sound)
        p.wait_for_timeout(480)
        assert p.evaluate('usedAudio.filter(x=>x.loop&&!x.paused).length<=2')
        if where=='bus':
            spot(p,'bus');tap(p,'busBoard:0');scene(p,'carriage')
            p.wait_for_function("usedAudio.some(x=>x.tag==='coach'&&!x.paused&&x.volume>0)")
            tap(p,'pause');tap(p,'openSettings')
            t.cmd('mute')
            assert p.evaluate('usedAudio.every(x=>x.paused)')
            t.cmd('mute');t.cmd('close');tap(p,'resume')
            p.wait_for_function("usedAudio.some(x=>x.tag==='coach'&&!x.paused&&x.volume>0)")
        tap(p,'places')
    tap(p,'web')
    p.wait_for_timeout(680)
    assert p.evaluate("""usedAudio.filter(a=>['shower','insects','printing','skillet','motor','coach'].includes(a.tag)).every(a=>a.paused)&&
             usedAudio.every(a=>!a.error)&&usedAudio.length===new Set(usedAudio.map(a=>a.src)).size""")

def rest(p):
    frame_count=lambda:p.evaluate('window.rvTicks||0')
    p.add_init_script("""(()=>{
      const frame=window.requestAnimationFrame;
      window.rvTicks=0;
      window.requestAnimationFrame=fn=>frame.call(window,t=>{
        if(fn.name==='tick')window.rvTicks++;
        fn(t)
      });
    })()""")
    p.reload()
    t=Player(p);t.cmd('start');tap(p,'places')
    spot(p,'d6');tap(p,'walk:yard');scene(p,'yard')
    tap(p,'pause')
    p.wait_for_timeout(190)
    start=frame_count()
    p.wait_for_timeout(380)
    assert start>0 and frame_count()==start,(start,frame_count())
    tap(p,'openSettings');t.cmd('motion');t.cmd('close');tap(p,'resume')
    p.wait_for_timeout(165);start=frame_count()
    p.wait_for_timeout(310)
    assert frame_count()==start
    pos=p.evaluate('S.river.x')
    p.keyboard.down('ArrowLeft');p.wait_for_timeout(130);p.keyboard.up('ArrowLeft')
    assert p.evaluate('S.river.x')<pos and frame_count()>start
    spot(p,'paw');tap(p,'peel:2');tap(p,'resume')
    assert p.evaluate('S.tasks.paw.take.join()')=='2'
    tap(p,'web')
    p.wait_for_timeout(210);start=frame_count()
    p.wait_for_timeout(320);assert start==frame_count()

if __name__=='__main__':
    for name in sys.argv[1:] or ['portrait','beds','rest']:
        with game(390 if name=='portrait' else 1366,844 if name=='portrait' else 768,init=PROBE) as p:
            globals()[name](p)
            print(name,'PASS',flush=True)
