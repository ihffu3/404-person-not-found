"""首屏放大、剪贴簿旁路和先走私信再回公开稿的真实路线。"""
from play import game, Player
from river import tap, spot, photos
from places import start
from witness import verify
import sys


def in_view(p, css):
    p.wait_for_timeout(85)
    assert p.locator(css).first.evaluate("""el=>{
        const a=el.getBoundingClientRect(),b=paper.getBoundingClientRect();
        return a.top>=b.top-1&&a.bottom<=b.bottom+1&&a.height;
    }"""), css


def glass(p):
    tap(p,'skip');photos(p)
    t=Player(p)
    t.cmd('zoom')
    assert '2023.08.16' in p.inner_text('.rvMagnifier')
    assert p.evaluate("rvLoupe.scrollWidth<=rvLoupe.clientWidth+1")
    t.key('#rvLoupe','Enter')
    assert p.evaluate("rvLoupe.scrollWidth>rvLoupe.clientWidth*1.95")
    t.key('#rvLoupe','Enter')
    assert p.evaluate("rvLoupe.scrollWidth<=rvLoupe.clientWidth+1")
    t.click('#zoomImage')
    t.cmd('crop')
    rect=p.locator('#rvLoupe').bounding_box()
    x,y=rect['x']+rect['width']/2,rect['y']+rect['height']/2
    prior=p.evaluate('rvLoupe.scrollLeft')
    p.mouse.move(x,y);p.mouse.down();p.mouse.move(x-70,y,steps=6);p.mouse.up()
    assert p.evaluate("S.clips.length===0&&rvLoupe.scrollLeft")>prior+30
    p.mouse.click(x,y)
    assert p.evaluate("S.clips.length===1&&S.clips[0].x>216")
    t.cmd('close');t.link('quote');t.cmd('zoom');t.cmd('crop');t.cmd('cropAt')
    t.cmd('pin','0');t.cmd('pin','1')
    assert not t.active('pair')
    t.link('ledger');t.route('ledger')
    tap(p,'replacement');t.cmd('path',0);assert t.active('path')
    desk=p.locator('#paper .ticketPick')
    assert '哪张是停航那天拍的' in desk.inner_text() and '不会刊登' in desk.inner_text()
    assert desk.get_by_role('button',name='交给向晚').count()==2
    assert not p.evaluate("received('image')")
    tap(p,'checkReprint')
    assert '2023' in desk.inner_text() and '右端' in desk.locator('#ticketReply').inner_text()
    assert not p.evaluate("received('image')")
    tap(p,'returnPhoto')
    assert p.evaluate("received('image')&&S.river.flags.returnedPhoto&&checkState(S)")
    assert '旧照已核' in p.inner_text('.ticketReview') and '未刊' in p.inner_text('.ticketReview')
    t.link('topic');tap(p,'torn');t.cmd('close');t.cmd('back');t.route('ledger')
    assert '显示方向' in p.inner_text('#taskDock')
    t.click('#taskDock');t.route('ledger')
    assert '散场代读' in p.inner_text('#taskDock')
    t.click('#logKey');t.cmd('jobStyle','ask');t.cmd('close')
    tap(p,'openGate');tap(p,'discover')
    assert '方向键' not in p.inner_text('#rvPanel')
    assert p.locator('time .rvYearTag').count()
    print('放大、拖动、局部原坐标、双图对照、窄屏点按通过',flush=True)


def backward(p):
    t=Player(p);a=t.cmd
    def u(k):
        if not p.is_visible('#address'):
            p.keyboard.press('F6')
        t.url(p.evaluate('k=>address(k)',k))
        t.route(k)
    start(p);tap(p,'web')
    p.keyboard.press('F6')
    assert p.evaluate("document.activeElement.id==='address'")
    a('letter',area='#tray ');t.link('topic')
    assert '3716' not in p.inner_text('#paper')
    assert not p.is_visible('[data-act=absence]')
    tap(p,'torn')
    assert p.is_visible('.rvFragment') and not p.is_visible('.rvTorn [data-w="trail:seek"]')
    t.link('show')
    p.locator('details[data-expand=show] summary').first.click()
    t.link('seek','.gate-paper ');a('only')
    t.link('missing','.archive-voice ');t.route('missing')
    a('back');t.link('relay','.archive-voice ');tap(p,'years')
    tap(p,'year:2016');tap(p,'year:2017')
    tap(p,'trail:migrate');tap(p,'trail:rules')
    assert not p.evaluate('S.river.flags.renewed')
    tap(p,'years');tap(p,'renew:active');a('close')
    assert p.evaluate('S.river.flags.renewed')
    u('sub')
    assert '找拍黄雨衣' not in p.inner_text('#paper')
    a('original','sub')
    assert '找拍黄雨衣' not in p.inner_text('#inside')
    t.evidence('sub','seek')
    t.cmd('titleTimeline')
    for key in ('sub','source','reprint','seek'):
        a('inqOrder',key)
        assert '找拍黄雨衣' not in p.inner_text('#inside')
    a('inqCheck');t.impress_carried()
    assert t.active('proof') and not t.active('fold')
    t.link('relay','.rvFollow ');verify(t);t.link('l62','.parcel-ways ')
    if not p.evaluate("here().optBack"):a('optFlip')
    assert p.locator('.opt-doc').get_attribute('data-face')=='back'
    a('optDetail',1);tap(p,'comparePrint');tap(p,'trace:0');tap(p,'trace:1')
    assert not t.active('l62')
    tap(p,'pressPrint');tap(p,'trail:relay')
    u('deck')
    for lane in ('A','B'):
        loc=p.locator('[data-tape=pos'+lane+']');loc.press('Home')
        for _ in range(5 if lane=='A' else 7):loc.press('PageUp')
        t.enter('reelMark',lane)
        assert p.evaluate('k=>S.track[k]', 'mark'+lane)==(5 if lane=='A' else 42)
    assert '减去甲片' not in p.inner_text('.qc-deck')
    t.number('offset',37);t.enter('reelSync');assert t.active('sync')
    assert p.is_visible('.qc-deck [data-tape=access]')
    assert '本人回信' in p.inner_text('[data-tape=access]') and '蓝单 26' not in p.inner_text('[data-tape=access]')
    t.key('[data-tape=access] summary','Space')
    assert '蓝单 26' in p.inner_text('[data-tape=access]')
    assert p.locator('[data-tape=posB]').get_attribute('max')=='47'
    assert not t.active('catalog') and not t.active('consent')
    u('relay');t.post_request();a('nextMail');a('close')
    u('deck')
    assert t.active('sync') and t.active('consent')
    assert not p.evaluate('Q.mayRewind(S)')
    t.link('blue','[data-tape=access] ');t.route('blue')
    a('optCheck');tap(p,'reel:1');tap(p,'index:2');tap(p,'fileTape')
    assert not t.active('terms')
    a('agree');t.link('deck');t.route('deck')
    assert p.evaluate('Q.tapeCleared(S) && !Q.mayRewind(S)')
    in_view(p,'[data-act=reelEnd]')
    t.enter('reelEnd');t.key('[data-tape=posB]','ArrowRight')
    t.number('start',49);t.number('end',56);t.enter('reelSave')
    assert not t.active('cut') and '毛豆' in p.inner_text('[data-tape=caption]')
    for word in ('看不见路','凳脚','哎。'):
        t.enter('reelPeak',1)
        assert word in p.inner_text('[data-tape=caption]') and not t.active('cut')
    t.enter('reelSave')
    assert t.active('cut') and p.evaluate("Q.mayRewind(S) && personalLead()==='' && publicLead()==='spread'")
    assert p.is_visible('#also')
    t.click('#clip');t.click('#clip');t.route('copies')
    t.link('reprint');t.link('source');t.link('copies');t.group_press()
    t.link('topic');a('absence',2);t.proofread();a('caption','edit');t.route('correction')
    assert p.is_visible('#paper [data-go=release]')
    a('letter',area='#tray ')
    assert '发稿台' in p.inner_text('#inside')
    t.link('release');t.route('release')
    u('relay');t.link('release')
    a('public','x');a('envelope','h');in_view(p,'[data-act=preview]')
    a('preview')
    assert p.evaluate("!S.ending&&!!before&&checkState(S)")
    print('早到乙卷、先回信后勘误、最后三条路进发稿台通过',flush=True)


if __name__=='__main__':
    if '--story' not in sys.argv:
        with game(390,844,story=True) as p:glass(p)
    if '--glass' not in sys.argv:
        with game(1024,768,story=True) as p:backward(p)
