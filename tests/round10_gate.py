"""触屏实际点击闸栏两侧立柱和公告板。中间走道仍可正常走人。"""
import sys
from play import game,browser_pool
from river import tap,scene,spot


def gate(p,width):
    scene(p,'opening')
    tap(p,'skip')
    scene(p,'jetty')
    p.wait_for_timeout(240)
    def aim(x,y):
        pt=p.locator('#rvScene').bounding_box()
        here=[round(pt['x']+pt['width']*x/480),round(pt['y']+pt['height']*y/270)]
        assert all(0<val<limit for val,limit in zip(here,p.viewport_size.values())),here
        if width>=1000:p.mouse.click(*here)
        else:p.touchscreen.tap(*here)
    for x,y in [(252,158),(248,133),(295,152),(272,143)]:
        aim(x,y)
        p.locator('#rvPanel:visible').wait_for(timeout=1800)
        assert '停航十五周年' in p.inner_text('#rvTitle')
        assert p.is_visible('#rvPanel [data-w="seek:bench"]')
        tap(p,'resume')
    if width>=1000:
        aim(390,158)
        assert '救生圈' in p.inner_text('#rvTitle')
        tap(p,'resume')
    aim(192,192)
    assert p.is_visible('#rvPanel [data-w=sideL]')
    assert p.evaluate('!S.shot&&checkState(S)')
    assert p.evaluate("""()=>{
        const W=QCWorld,L=W.jetty(),items=W.maps.jetty.spots().map(s=>({...s,at:L.spots[s.id]}));
        const at=p=>W.hitSpot('jetty',L,items,p)?.id;
        return !at([244,194])&&at([237,188])==='bench'&&at([391,160])==='rail'&&at([73,147])==='window'
    }""")


if __name__=='__main__':
    with browser_pool():
        for width in map(int,sys.argv[1:] or [390,1366,820]):
            with game(width,{390:844,1366:768,820:1180}[width],story=True,reduced_motion='reduce',has_touch=width<1000,is_mobile=width<1000) as p:
                gate(p,width)
                print('gate',width,'OK')
