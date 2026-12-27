"""从完整网页切换成精简网页，公开操作印样与复写联，检验错误推断和恢复。"""
from play import game, Player
from river import tap,spot,scene
import sys

def simple(p):
    t=Player(p)
    if p.evaluate('S.river.flags.fullWeb'):
        t.cmd('start');tap(p,'simplify')
    return t

def printout(p):
    t=simple(p);t.url('img.xg/l62');t.route('l62')
    t.cmd('optFlip')
    assert not t.active('l62')
    tap(p,'comparePrint')
    tap(p,'trace:2')
    assert not t.active('l62') and '搬' in p.inner_text('#inside')
    tap(p,'trace:0')
    assert not t.active('l62')
    t.cmd('close');p.reload()
    tap(p,'comparePrint')
    assert p.is_visible('[data-w="trace:0"][aria-pressed=true]')
    tap(p,'trace:1')
    assert not t.active('l62') and '小半卷' in p.inner_text('.rvRegisterPair')
    tap(p,'pressPrint')
    assert t.active('l62') and t.active('l62Operator')
    assert '照相丁' in p.inner_text('.rvPressResult')
    assert '机位已核' in p.inner_text('.rvEvidenceStamp')
    image=p.locator('.rvMarked canvas').evaluate('el=>el.toDataURL()')
    t.cmd('close');p.reload()
    assert t.active('l62')
    assert p.is_visible('.opt-result')
    assert p.evaluate("QCWorld.has('contact')")
    tap(p,'walk:hall');scene(p,'hall')
    if p.is_visible('#rvStops [data-stop=lens]'):
        p.locator('#rvStops [data-stop=lens]').click()
    else:spot(p,'lens')
    tap(p,'frame')
    field=p.locator('#rvPanel .rvMarked canvas').first
    assert '下沿' in field.get_attribute('aria-label') and 'L62' not in field.get_attribute('aria-label')
    assert image!=field.evaluate('el=>el.toDataURL()')
    assert not p.evaluate("QCWorld.has('lens')")
    tap(p,'overlayPrint')
    assert image==p.locator('#rvPanel .rvPrintLayer').evaluate('el=>el.toDataURL()')
    assert p.evaluate("QCWorld.has('lens') && Q.lensSource()==='据 L62 背签与窗扣'")

def carbon(p):
    t=simple(p);t.url('archive.qc/blue');t.route('blue')
    t.cmd('optCheck')
    assert not t.active('catalog')
    tap(p,'fileTape')
    assert not t.active('catalog')
    tap(p,'reel:1');tap(p,'fileTape')
    assert not t.active('catalog') and '日期' in p.inner_text('#inside')
    tap(p,'index:0');tap(p,'fileTape')
    assert not t.active('catalog') and '填单' in p.inner_text('.rvPictureMsg')
    t.cmd('close');p.reload();t.cmd('optCheck')
    assert p.is_visible('[data-w="reel:1"][aria-pressed=true]')
    assert p.is_visible('[data-w="index:0"][aria-pressed=true]')
    tap(p,'index:2');tap(p,'fileTape')
    assert t.active('catalog')
    assert '准予调卷' in p.inner_text('.rvEvidenceStamp')
    assert p.is_visible('[data-act="agree"]') and not t.active('terms') and not t.active('consent')
    t.cmd('close');p.reload()
    assert t.active('catalog')

if __name__=='__main__':
    for arg in sys.argv[1:] or ['printout','carbon']:
        for width,height in [(1366,768),(390,844)]:
            with game(width,height) as p:
                globals()[arg](p)
                print(arg,width,'pass',flush=True)
