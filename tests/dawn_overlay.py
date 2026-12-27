"""后窗、印样、拓片、按号检索。python -B tests/dawn_overlay.py [--phone --big] [用例名 ...]"""
import sys
from play import browser_pool, game
from refit_lens import start, spot
from river import tap, scene


def state(p, need, frame=False, signed=False):
    expect = {'frame': frame, 'ready': not need, 'signed': signed, 'need': need}
    actual = p.evaluate("typeof Q.lensCheck==='function' && Q.lensCheck()")
    assert actual == expect, (actual, expect)
    assert p.evaluate("checkState(S)")


def onscreen(p, selector):
    node = p.locator(selector).first
    assert node.is_visible() and node.evaluate("""el=>{
      const r=el.getBoundingClientRect(),x=r.left+r.width/2;
      return [r.top+3,r.bottom-3].every(y=>el.contains(document.elementFromPoint(x,y)))
    }"""), (selector, node.bounding_box(), p.viewport_size)


def fits(p, stage):
    over = p.evaluate("""()=>[...document.querySelectorAll(
       '#inside,#popup,.rvBody,.rvSignCut,.rvPrintEvidence,.rvPrintKeys,.rvRegion,.rvInspect,.rvFoot,'+
       '.rvPrintNotes,.rvLensSlip,.rvVerdict,.rvCarbon,.rvArchiveSlip,.rvTapeMatch,.rvTapeCompare,.rvReturnLink'
    )].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+3)
      .map(e=>[e.id||e.className,e.scrollWidth,e.clientWidth])""")
    assert not over, (stage, over)


def matches(p):
    """线缆、站牌、灯杆、长椅、木扣与板沿逐段对齐。外景与照片保留不同的光和人。"""
    start(p, 'l62')
    metrics = p.evaluate("""()=>{
      const image=draw=>{
        const c=document.createElement('canvas');draw(c);
        const d=c.getContext('2d').getImageData(0,0,300,210).data;
        return (x,y)=>{const i=(y*300+x)*4;return [d[i],d[i+1],d[i+2]]}
      };
      const photo=image(c=>Q.opticalPrint(c,'front')),scene=image(c=>Q.windowView(c,'window')),
            rail=image(c=>Q.windowView(c,'rail'));
      const dark=([r,g,b])=>r<75&&g<65&&b<99,blue=([r,g,b])=>r<63&&g>=62&&b>g+17,
            yellow=([r,g,b])=>r>225&&g>158&&b<106;
      const count=(x0,y0,x1,y1,test)=>{
        let hits=0;
        for(let y=y0;y<y1;++y)for(let x=x0;x<x1;++x)hits+=+test(x,y);
        return hits
      };
      const both=(x,y)=>dark(photo(x,y))&&dark(scene(x,y));
      // 取景加宽后，四条椅背暗缝、两只铸铁脚均落在相纸自己的坐标内。
      const seats=[110,116,123,129].map(y=>count(62,y,178,y+1,both));
      const masks=[[268,77,284,111],[21,168,268,186]];
      const identical=pic=>masks.map(a=>count(...a,(x,y)=>photo(x,y).join()===pic(x,y).join()));
      return {wire:count(57,12,214,44,both),
        sign:count(17,49,70,90,(x,y)=>blue(photo(x,y))&&blue(scene(x,y))),
        pole:count(261,17,272,69,both),seats,
        iron:[68,168].map(x=>count(x,145,x+6,155,both)),
        window:identical(scene),rail:identical(rail),
        figure:[photo,scene].map(pic=>count(226,73,262,138,(x,y)=>yellow(pic(x,y)))),
        common:count(65,45,206,100,(x,y)=>photo(x,y).join()===scene(x,y).join())}
    }""")
    print('anchors', metrics, flush=True)
    assert metrics['window'] == [16 * 34, 247 * 18] and sum(metrics['rail']) < 100
    assert metrics['figure'][0] > 575 and metrics['figure'][1] < 130 and metrics['common'] < 2000
    assert metrics['wire'] > 390 and metrics['sign'] > 385 and metrics['pole'] > 120, metrics
    assert min(metrics['seats']) > 105 and min(metrics['iron']) > 44, metrics


def try_window(p):
    """旧照只说明机位，现场第一次开框和已经对准应有不同的后续动作。"""
    t = start(p, 'l62')
    p.evaluate("Q.stools.state().done=true;Q.confirmLens('photo');QCWorld.enter('hall')")
    scene(p, 'hall')
    spot(p, 'lens')
    first = p.inner_text('#rvPanel')
    assert '再试' not in first and '再比' not in first and '旧照' in first, first
    state(p, 1)
    tap(p, 'frame')
    tap(p, 'sight:rail')
    tap(p, 'overlayPrint')
    assert '长椅' in p.inner_text('#rvPanel')
    state(p, 1)
    tap(p, 'resume')
    spot(p, 'lens')
    assert '再' in p.inner_text('[data-w=frame]')
    tap(p, 'frame')
    tap(p, 'sight:window')
    tap(p, 'overlayPrint')
    state(p, 0, True)
    assert '背签与摄制记录' in p.inner_text('#rvPanel')
    tap(p, 'resume')
    spot(p, 'lens')
    assert '背签与摄制记录' in p.inner_text('#rvPanel')
    tap(p, 'page:l62')
    t.route('l62')
    if not p.evaluate('here().optBack'):t.cmd('optFlip')
    assert '摄制记录' in p.inner_text('[data-w=comparePrint]')
    onscreen(p, '[data-w=comparePrint]')
    tap(p, 'comparePrint')
    assert '背签与摄制记录' in p.inner_text('.rvPrintQuestion')
    assert '据旧照' in p.inner_text('#inside')
    onscreen(p, '#inside [data-w=pressPrint]')
    fits(p, 'window')
    state(p, 0, True)
    assert not t.active('l62')
    tap(p, 'pressPrint')
    t.cmd('close')
    p.reload()
    state(p, 0, True, True)
    assert p.evaluate("Q.lensSource()==='据旧照'")


def choose(p):
    """旧观察记录、重开、键盘、触摸。看图无论几次都不足以代替选择。"""
    t = start(p, 'l62', True)
    p.evaluate("Object.assign(QCWorld.flags(),{fixedLatch:true,fixedBoard:true,turned:true});persist()")
    p.reload()
    tap(p, 'comparePrint')
    state(p, 2)
    assert not p.locator('.rvRegion[aria-pressed=true]').count()
    assert '临江' in p.inner_text('.rvPrintEvidence')
    assert not p.locator('[data-w=pressPrint]:enabled').count()
    p.evaluate('QCWorld.handlers.pressPrint()')
    assert not t.active('l62')
    key = p.locator('.rvInspect')
    messages = set()
    for _ in range(4):
        key.press('Enter')
        messages.add(p.inner_text('.rvPictureMsg'))
    assert len(messages) == 4 and not p.locator('.rvRegion[aria-pressed=true]').count()
    state(p, 2)
    photo = p.locator('.rvPrintBoard .rvMarked canvas')
    for x,y in [(273,94),(112,176)]:
        photo.evaluate("el=>el.scrollIntoView({block:'center'})")
        box=photo.bounding_box()
        point={'x':box['width']*x/300,'y':box['height']*y/210}
        if p.viewport_size['width'] < 500:photo.tap(position=point)
        else:photo.click(position=point)
        state(p, 2)
    def select(i):
        btn = p.locator(f'.rvRegion[data-w="trace:{i}"]')
        if p.viewport_size['width'] < 500:btn.tap()
        else:btn.press('Space')
    select(2)
    assert '搬' in p.inner_text('.rvVerdict')
    select(3)
    assert '栏杆' in p.inner_text('.rvVerdict')
    fits(p, 'wrong')
    select(1)
    state(p, 1)
    assert not p.locator('[data-w=pressPrint]:enabled').count()
    t.cmd('close')
    p.reload()
    tap(p, 'comparePrint')
    state(p, 1)
    select(0)
    state(p, 0)
    assert '选两处' not in p.inner_text('.rvPickLabel')
    onscreen(p, '#inside [data-w=pressPrint]')
    fits(p, 'decide')
    p.locator('[data-w=pressPrint]').press('Enter')
    assert t.active('l62Operator') and p.evaluate("Q.lensEvidence()==='print'")
    state(p, 0, signed=True)


def one_more(p):
    """看过旧照只抵挡雨板。错误的补充不能压签，改对后有明确去处。"""
    t=start(p,'l62')
    p.evaluate("Q.stools.state().done=true;Q.confirmLens('photo');refresh()")
    t.cmd('optFlip')
    tap(p, 'comparePrint')
    state(p, 1)
    assert p.is_visible('[data-w="trace:1"][aria-pressed=true]')
    tap(p, 'trace:3')
    state(p, 1)
    assert '栏杆' in p.inner_text('.rvVerdict') and not p.locator('[data-w=pressPrint]:enabled').count()
    tap(p, 'trace:0')
    state(p, 0)
    assert '再选' not in p.inner_text('.rvPickLabel')
    onscreen(p, '[data-w=pressPrint]')
    t.cmd('close')
    assert '摄制记录' in p.inner_text('[data-w=comparePrint]')
    p.reload()
    tap(p,'comparePrint')
    onscreen(p, '[data-w=pressPrint]')
    tap(p,'pressPrint')
    assert p.evaluate("Q.lensEvidence()==='photo'")
    # 网上已经压签，第一次走到这扇窗仍是首次取景。
    assert '回访' not in p.inner_text('#inside [data-w="walk:hall"]')
    tap(p,'walk:hall')
    scene(p,'hall')
    spot(p,'lens')
    assert '重看' not in p.inner_text('#rvPanel [data-w=frame]')
    state(p, 0, signed=True)


def receipt(p):
    """没读过退信和明确读过各走一遍。错误卷号、日期和正确检索分开。"""
    t = start(p, 'blue')
    t.cmd('optCheck')
    for key in ('reel:0','index:2','fileTape','reel:1','index:0','fileTape'):
        tap(p,key)
        assert '首次按号检索' not in p.inner_text('#inside') and not t.active('catalog')
    tap(p,'index:2')
    tap(p,'fileTape')
    result = p.inner_text('.rvCarbon')
    assert all(v in result for v in ('2023.08.17','首次按号检索','蓝单 26','室内杂声','B-02','后窗','数字化')), result
    assert '退信' not in result and '私下' not in result and not t.active('terms')
    fits(p,'receipt')
    t.cmd('close')
    p.reload()
    assert '首次按号检索' in p.inner_text('.opt-document .opt-result')
    p.evaluate("go('guest-lost',{all:true})")
    p.locator('#r-guest-lost .quote-text').evaluate("e=>e.scrollIntoView({block:'center'})")
    p.wait_for_function("S.story.returnNote===true")
    p.evaluate("go('blue')")
    t.cmd('optCheck')
    result = p.inner_text('.rvCarbon')
    assert all(v in result for v in ('2009','退信','私下','没留下记录','2023.08.17')), result
    assert not t.active('terms')
    fits(p,'reply')


def sign(p):
    start(p, 'l62')
    p.evaluate("QCWorld.enter('noodle')")
    spot(p,'sign')
    before = p.inner_text('#rvPanel')
    assert '右端' in before and '凳底' in before and '摊位图' in before, before
    outline = '#rvPanel .rvSignCut [data-outline]'
    shape = p.locator(outline).first.get_attribute('d')
    assert shape and not p.evaluate("QCWorld.has('paper')")
    tap(p,'stamp')
    assert p.evaluate("QCWorld.has('paper') && !Q.stools.state().bits")
    assert p.locator(outline).first.get_attribute('d') == shape
    assert not p.locator('#rvPanel .stlSlice2').count()
    tap(p,'seek:chair')
    tap(p,'lift:2')
    tap(p,'resume')
    spot(p,'sign')
    tap(p,'stamp')
    assert p.is_visible('#rvPanel .stlSlice2') and '酸梅姐' in p.inner_text('#rvPanel')
    assert p.evaluate("Q.stools.state().bits===4 && checkState(S)")
    fits(p,'sign')


if __name__ == '__main__':
    names=[k for k in sys.argv[1:] if not k.startswith('--')] or ['matches','try_window','choose','one_more','receipt','sign']
    w,h=(320,690) if '--phone' in sys.argv else (1280,720)
    with browser_pool():
        for name in names:
            with game(w,h,story=True,has_touch=w<500) as page:
                globals()[name](page)
            print('OVERLAY',name,w,'passed',flush=True)
