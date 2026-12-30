"""夜里的编辑室能看清向晚。跨进印刷间前说清要翻到哪班。"""
from play import Player,browser_pool,game
from dawn_residents import go,clock
from river import spot,scene,tap
import sys


def desk(p):
    Player(p).cmd('shoot')
    go(p,'editor')


def image(p):
    desk(p)
    counts=p.evaluate("""()=>{
      const c=document.createElement('canvas');c.width=480;c.height=270;
      const ctx=c.getContext('2d'), env=QCWorld.env();
      function pixels(people,t,still=false){
        QCWorld.scenery.editor.paint(ctx,{...env,people,t,still});
        return new Uint32Array(ctx.getImageData(135,78,26,53).data.buffer)
      }
      const diff=(a,b)=>a.reduce((n,k,i)=>n+Number(b[i]!==k),0);
      const visible=pixels(true,0),empty=pixels(false,0);
      const still=pixels(true,0,true),later=pixels(true,7,true);
      return [diff(visible.slice(0,26*39),empty.slice(0,26*39)),diff(still,later),
        Math.max(...[.4,.8,1.2,2.2].map(t=>diff(visible,pixels(true,t))))];
    }""")
    assert counts[0]>315 and counts[1]==0 and counts[2]>20,counts
    mark=p.locator('[data-spot="desk"]').first
    assert mark.get_attribute('aria-label')=='向晚'
    assert p.evaluate("QCWorld.current().spots(S.river).find(o=>o.id==='desk').at[1]<82")
    if p.viewport_size['width']>800:
        a=p.locator('#rvScene').bounding_box()
        p.mouse.click(a['x']+a['width']*148/480,a['y']+a['height']*100/270)
        p.locator('#rvPanel [data-w="walk:press"]').wait_for()
    else:
        spot(p,'desk')
    assert '向晚' in p.inner_text('#rvPanel')
    assert p.evaluate('checkState(S)')


def journey(p):
    desk(p)
    for phase,hour in [('dusk','黄昏'),('morning','清晨'),('night','入夜')]:
        spot(p,'desk')
        button=p.locator('#rvPanel [data-w="walk:press"]')
        text=button.inner_text()
        assert '印刷间' in text and '翻看' in text and hour in text,text
        button.press('Enter')
        scene(p,'press')
        stamp=p.inner_text('.rvPlace time')
        assert hour in stamp and '回看' in stamp,stamp
        assert p.evaluate('QCWorld.env().phase')==phase
        if phase=='night':break
        clock(p,'morning' if phase=='dusk' else 'night')
        spot(p,'exit')
        scene(p,'editor')
        assert '夜班' in p.inner_text('.rvPlace time')
    assert p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['image','journey']:
            for w in [1366,390]:
                with game(w,840,reduced_motion='reduce') as p:
                    globals()[k](p)
                    print('PASS 编辑室',k,w,flush=True)
