"""两岸拼画。每个动作都在离线网页上完成，验证手绘像素、回信、动效、隐私和缩放。"""
from play import Player,game
from river import tap,spot
from waterfront import arrive
import sys

def canvas(p,sel):
    return p.locator(sel).first.evaluate("c=>c.toDataURL()")

def post(p,short=False):
    t=arrive(p,4,'bridge');spot(p,'post');tap(p,'work:pcd')
    e=p.evaluate
    t.route('pcdPost')
    original=canvas(p,'.pcd-art canvas')
    tap(p,'ink')
    def image():
        return canvas(p,'#rvInk')
    first=image();tap(p,'pen:4')
    t.key('#rvInk','ArrowRight');t.key('#rvInk','Space')
    assert first!=image()
    tap(p,'inkUndo')
    assert image()==first
    tap(p,'inkSize:4')
    box=p.locator('#rvInk').bounding_box()
    x,y=box['x']+box['width']/2,box['y']+box['height']/3
    p.mouse.move(x,y);p.mouse.down()
    p.mouse.move(x+.25*box['width'],y-24,steps=7);p.mouse.up()
    tap(p,'inkStamp:star');t.key('#rvInk','Space')
    assert image()!=first
    tap(p,'dryInk')
    mine=canvas(p,'.pcd-art canvas')
    assert mine!=original
    p.reload()
    assert mine==canvas(p,'.pcd-art canvas')
    t.cmd('pcdMark',1)
    note='给对岸添了盏灯 <夜> & <img>'
    p.fill('#pcdWords',note)
    t.cmd('pcdSend')
    assert not e('S.tasks.pcd.list.length')
    tap(p,'foldCard');tap(p,'dropCard')
    assert e('S.tasks.pcd.list.length===1&&!S.tasks.pcd.list[0].back')
    assert mine==canvas(p,'.pcd-art canvas')
    t.link('abcLesson-8','.pcd-wait ')
    assert e('S.tasks.pcd.list[0].back')
    tap(p,'putBanks:0')
    tap(p,'stitch')
    assert not e('S.tasks.pcd.list[0].joined')
    t.key('#rvSeam','Home')
    tap(p,'stitch')
    assert not e('S.tasks.pcd.list[0].joined')
    for _ in range(4):tap(p,'nudge:1')
    tap(p,'stitch')
    assert e('S.tasks.pcd.list[0].joined')
    assert note in p.inner_text('#paper')
    tap(p,'keepWall')
    assert e('S.wall==="pcd"&&S.tasks.pcd.paper.ink.length>0')
    # 窄屏合并了底栏，从标题栏收窗，恢复时再按任务栏图标。
    t.cmd('hide',area='#main ' if short else '#tray ')
    assert not p.is_visible('#main') and p.is_visible('#tray #task')
    sky=canvas(p,'#sky')
    p.wait_for_timeout(750)
    assert (sky==canvas(p,'#sky'))==short
    p.reload()
    assert e('S.wall==="pcd"&&S.tasks.pcd.paper.ink===S.tasks.pcd.list[0].ink')
    t.cmd('hide',area='#tray ')
    assert p.is_visible('#main') and p.is_visible('#r-abcLesson-8') and not e('S.hidden')
    if short:return
    t.url('nav.qc/correction');t.cmd('guestSearch')
    assert e("S.guest&&!$('sky').hasAttribute('data-pcd-wall')")
    t.url('fm.qc/pcdPost')
    assert not p.locator('#rvInk,[data-w=ink],.pcd-user').count()
    t.cmd('exitGuest')
    assert e("!S.guest&&$('sky').hasAttribute('data-pcd-wall')")
    t.cmd('settings',area='#tray ');t.cmd('motion');t.cmd('close')
    still=canvas(p,'#sky')
    p.wait_for_timeout(530)
    assert still==canvas(p,'#sky')

if __name__=='__main__':
    for name in sys.argv[1:] or ['desk','quiet']:
        quiet=name=='quiet'
        with game(390 if quiet else 1366,844 if quiet else 768,reduced_motion='reduce' if quiet else 'no-preference') as p:
            post(p,quiet)
            print(name,'PASS',flush=True)
