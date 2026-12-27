"""精简模式的证据链和非线性顺序。所有判定从可见控件提交。"""
import sys
from river import tap,scene,spot
from places import start
from play import game,Player

def paper(p,t):
    start(p)
    spot(p,'gate');tap(p,'bill');tap(p,'screening')
    t.route('show')
    assert p.is_visible('.gate-paper [data-go=seek]')
    assert '3716' in p.inner_text('.gate-paper')
    assert not p.is_visible('.map-caption')
    t.click('details.gate-notes summary')
    assert p.evaluate("S.clues.postNo")
    assert not p.is_visible('.map-caption')
    t.link('seek','.gate-paper ');t.cmd('only')
    assert p.locator('.qr-stamp').count()==15
    assert not p.evaluate("S.river.flags.renewed")
    assert not p.is_visible('[data-w=years]')
    t.link('missing','.archive-voice ');t.route('missing')
    assert '404' in p.inner_text('#paper')
    t.cmd('back');t.route('seek')
    assert p.is_visible('.archive-voice [data-go=copies]')
    t.link('relay','.archive-voice ');t.route('relay')
    assert p.is_visible('[data-w=years]')
def dates(p,t):
    tap(p,'years');tap(p,'year:2009');tap(p,'year:2016')
    assert not p.evaluate('S.river.flags.crossYears')
    tap(p,'year:2023')
    assert p.evaluate('S.river.flags.crossYears')
    t.cmd('close');p.reload()
    tap(p,'years')
    assert '2016' in p.inner_text('.rvDateStrip')
    assert '2023' in p.inner_text('.rvDateStrip')
    tap(p,'trail:migrate');t.route('migrate')
    tap(p,'trail:rules');t.route('rules')
    tap(p,'years');tap(p,'renew:auto')
    assert not p.evaluate("S.river.flags.renewed")
    tap(p,'renew:active')
    assert p.evaluate("S.river.flags.renewed")
    t.cmd('close');p.reload()
    assert p.evaluate("S.river.flags.renewed")
def annual(p):
    t=Player(p);paper(p,t);dates(p,t)
    t.cmd('back');t.route('migrate')
    t.cmd('back');t.route('relay')
    t.cmd('back');t.route('seek')
    t.link('copies','.archive-voice ');t.route('copies')
    assert p.evaluate("stage()")== 'spread'
    assert not t.active('fold')
def early(p):
    t=Player(p)
    start(p);tap(p,'web')
    t.find('转载','剪报排了一桌')
    t.link('reprint');t.link('source');t.link('copies')
    t.group_press()
    t.link('topic')
    assert not p.is_visible('[data-act=absence]')
    assert not t.active('cite')
    if not p.evaluate('S.clues.postNo'):
        tap(p,'torn')
        assert '37□□' in p.inner_text('#inside') and '北栈，十六号傍晚' in p.inner_text('#inside')
        assert not p.locator('[data-w="trail:seek"]:visible').count()
        assert not p.locator('#inside [data-go=seek]:visible').count()
        t.link('show');t.route('show')
        p.locator('details[data-expand=show] summary').first.click()
        t.link('seek','.gate-paper ')
    else:
        assert '原话' in p.inner_text('.proofbox')
        t.link('seek','.proofbox ')
    t.route('seek')
    t.cmd('only');t.link('missing','.archive-voice ');t.route('missing')
    t.cmd('back');t.link('relay','.archive-voice ')
    tap(p,'years');tap(p,'year:2014');tap(p,'year:2017')
    tap(p,'trail:migrate');tap(p,'trail:rules')
    tap(p,'years');tap(p,'renew:active');t.cmd('close')
    assert p.evaluate("S.river.flags.renewed")
    t.cmd('back');t.cmd('back');t.cmd('back');t.route('seek')
    t.link('topic','.archive-voice ')
    t.cmd('absence',2)
    assert t.active('cite')

def attic(p):
    tap(p,'skip');spot(p,'bench');tap(p,'shutter');tap(p,'nextDay')
    spot(p,'cat');tap(p,'stroke')
    assert p.evaluate("S.river.flags.purring")
    p.reload();scene(p,'room')
    spot(p,'pc');tap(p,'link')
    t=Player(p);t.route('photo')
    t.cmd('start');tap(p,'tools')
    t.url('img.xg/l62');t.route('l62')
    assert '乙，候船室后窗' not in p.inner_text('#paper')
    assert not t.active('l62')

if __name__=='__main__':
    for name in sys.argv[1:] or ['annual','early','attic']:
        with game(1366,768,story=True) as p:
            globals()[name](p)
            print(name,'PASS',flush=True)
