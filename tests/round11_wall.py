"""左岸作画时试铺桌面，手机和桌面使用对应画幅。预览不寄出、不换桌面、不丢撤销。"""
from play import game,browser_pool
from inks import arrive,spot,tap,canvas
import sys


def main(p):
    t=arrive(p,4,'bridge');spot(p,'post');tap(p,'work:pcd')
    t.route('pcdPost')
    tap(p,'ink')
    first=canvas(p,'#rvInk')
    tap(p,'pen:4');t.key('#rvInk','Space')
    mine=canvas(p,'#rvInk')
    assert first!=mine
    state="""()=>JSON.stringify([S.wall,S.tasks.pcd,S.hidden,S.wide,$('main').hidden,$('sky').getAttribute('data-pcd-wall')])"""
    before=p.evaluate(state)
    assert p.locator('[data-w=wallTry]').is_visible()
    tap(p,'wallTry')
    assert p.is_visible('#rvWallProof')
    assert not p.is_visible('#rvInk')
    assert p.evaluate("""()=>{
        const a=$('rvWallProof');
        return a.width===innerWidth&&a.height===innerHeight&&a.dataset.icons>0&&
            a.getBoundingClientRect().width<=innerWidth&&$('inside').scrollWidth<=$('inside').clientWidth+1
    }""")
    assert p.evaluate(state)==before
    p.keyboard.press('Escape')
    assert p.is_visible('#rvInk') and mine==canvas(p,'#rvInk')
    tap(p,'wallTry')
    cover=p.is_visible('[data-w=wallGuide]')
    if p.viewport_size['width']==390:
        assert not cover and '没有遮挡' in p.inner_text('.rvWallSheet')
    tap(p,'wallGuide' if cover else 'wallReturn')
    assert p.is_visible('#rvCoverMask')==cover and p.is_visible('#rvInk')
    assert p.evaluate("getComputedStyle($('rvCoverMask')).pointerEvents==='none'")
    assert p.evaluate(state)==before
    if p.viewport_size['width']==1152:
        assert p.evaluate("Array.from($('rvCoverMask').getContext('2d').getImageData(0,0,136,144).data).some(Boolean)")
        p.set_viewport_size({'width':390,'height':844})
        tap(p,'wallTry')
        assert not p.is_visible('#rvCoverMask')
        tap(p,'wallTry')
        assert p.evaluate("$('rvWallProof').height===844&&$('rvWallProof').width===390")
        tap(p,'wallReturn')
    assert p.evaluate(state)==before
    t.key('#rvInk','z')
    assert canvas(p,'#rvInk')==first
    tap(p,'dryInk')
    assert p.evaluate("checkState(S)&&!S.tasks.pcd.list.length&&S.wall!=='pcd'")


if __name__=='__main__':
    with browser_pool():
        for w in map(int,sys.argv[1:] or [1152,768,390,320]):
            with game(w,720 if w>900 else 844,reduced_motion='reduce') as p:
                main(p)
                print('PASS',w,flush=True)
