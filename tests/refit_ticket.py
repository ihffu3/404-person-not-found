"""第一幕。用独立的离线 Edge 从正式入口进入，没有档案注入和跳章。"""
import sys
from play import browser_pool, game, Player, OUT
from river import scene, tap, spot


def snap(p, name):
    if '--shots' in sys.argv:
        p.screenshot(path=OUT / ('ticket_'+name+'.png'))


def fits(p, selector):
    assert p.locator(selector).first.evaluate('e=>e.scrollWidth<=e.clientWidth+1'), selector


def begin(p, side='R', manual=False):
    scene(p, 'opening')
    if manual:
        for i in (1, 2):
            tap(p, 'nextBeat')
        assert '2023' in p.inner_text('#rvHeader')
        tap(p, 'nextBeat')
    else:
        tap(p, 'skip')
    scene(p, 'jetty')
    spot(p, 'bench')
    tap(p, 'side'+side)
    tap(p, 'shutter')
    assert p.is_visible('[data-w="nextDay"]'), '快门后应停留在收件条'
    assert '18:52' in p.inner_text('#rvPanel')
    snap(p, 'receipt'+side)
    tap(p, 'nextDay')
    scene(p, 'room')
    spot(p, 'pc')
    tap(p, 'link')
    Player(p).route('photo')
    assert p.evaluate('S.side') == side
    assert not p.is_visible('#rvOpening')
    assert '昨天的票' not in p.inner_text('body')
    assert '红票' not in p.evaluate("letters.hello.join('')")
    fits(p, '#paper')
    snap(p, 'front'+side)


def same_line(p):
    t=Player(p)
    original=p.inner_text('#line')
    t.link('quote')
    assert p.inner_text('#line')==original and '附件说明' in p.inner_text('#paper')
    assert p.evaluate("R['photo-6'].text===R.quote.text")


def compare(p, old):
    t=Player(p)
    t.cmd('compare')
    assert not t.active('compared')
    assert p.locator('.overpic canvas').first.get_attribute('data-image')=='1'
    assert old in p.inner_text('#inside')
    t.key('#wipe', 'ArrowLeft')
    assert t.active('compared')
    snap(p, 'overlay')
    t.cmd('pair')
    assert p.locator('.scrap canvas').first.get_attribute('data-image')=='1'
    t.link('ledger')
    t.route('ledger')


def ledger(p, drag=False):
    t=Player(p)
    assert not t.active('path') and not p.evaluate("received('image')")
    text=p.inner_text('.ledger-check')
    assert '2008' in text and '2023' in text and '19:55' in text and '08:16' in text
    assert '失踪' not in text
    fits(p, '#paper')
    snap(p, 'ledger')
    if p.is_visible('[data-act=compare]') and not t.active('compared'):
        t.cmd('compare')
        t.click('#rvThen')
        t.click('#rvNow')
        assert t.active('compared')
        t.cmd('close')
    tap(p, 'replacement')
    assert not t.active('path')
    t.cmd('path',1)
    assert not t.active('path')
    t.cmd('path',0)
    assert t.active('path') and not p.evaluate("received('image') || S.river.flags.returnedPhoto")
    assert '失踪' not in p.inner_text('.ledger-check')
    snap(p, 'checked')
    if drag:
        p.locator('[data-return-print]').drag_to(p.locator('[data-print-desk]'))
    else:
        tap(p, 'returnPhoto')
    assert p.evaluate("received('image') && S.river.flags.returnedPhoto")
    assert p.locator('[data-w=returnPhoto]').count()==0
    assert '37□□' in p.inner_text('#paper') and '失踪' in p.inner_text('#paper')
    assert p.locator('.ticketLayout canvas').evaluate("""el=>{
        const viewport=paper.getBoundingClientRect(),photo=el.getBoundingClientRect()
        return photo.top>=viewport.top-1 && photo.bottom<=viewport.bottom+1
    }""")
    fits(p, '#paper')
    snap(p, 'delivered')


def quote(p):
    begin(p)
    same_line(p)
    compare(p, '7 楼')
    ledger(p)


def address(t, name):
    t.p.keyboard.press('F6')
    t.url(t.p.evaluate('id=>address(id)',name))
    t.route(name)


def attachment(p):
    quote(p)
    t=Player(p)
    t.key('.ticketReview [data-go=topic]','Enter');t.route('topic')
    t.cmd('back');t.route('ledger')
    assert not p.is_visible('.ticketBook [data-w=openGate]'), '仅进过送审页不能算翻过附件'
    assert not p.evaluate('S.river.flags.seenTorn')
    t.link('topic');tap(p,'torn')
    assert '37□□' in p.inner_text('#inside') and not t.active('postNo')
    t.cmd('close');t.cmd('back');t.route('ledger');p.reload()
    assert p.is_visible('.gate-slip [data-w=openGate]')
    assert p.evaluate('S.river.flags.seenTorn && !S.river.flags.gate')
    tap(p,'openGate');scene(p,'past');tap(p,'web');t.route('ledger')
    assert p.is_visible('.gate-slip [data-w=openGate]')
    assert not p.evaluate('S.river.flags.gate') and not t.active('postNo')
    tap(p,'openGate');spot(p,'gate');tap(p,'bill')
    p.keyboard.press('Escape');tap(p,'web');t.route('ledger')
    assert p.evaluate('S.river.flags.gate') and not t.active('postNo')
    assert p.is_visible('.ticketBook .primary[data-go=show]') and not p.is_visible('.gate-slip')
    fits(p,'#paper')


def review_quote(p):
    begin(p)
    same_line(p)
    compare(p,'7 楼')
    t=Player(p)
    assert p.locator('.ticketTag [data-act=zoom]').all_inner_texts()==['查看原尺寸']*2
    tap(p,'replacement')
    t.cmd('path',1)
    t.key('#ticketReply [data-w=quoteSource]','Enter')
    t.route('quote')
    assert p.is_visible('details[data-expand=quoteSource][open]')
    assert '/beizhan/today.jpg' in p.inner_text('details[data-expand=quoteSource]')
    assert not t.active('path') and not t.active('postNo')
    t.cmd('back');t.route('ledger')
    t.cmd('path',0)
    assert t.active('path') and not p.evaluate('QCWorld.photoReturned()')
    address(t,'topic')
    assert not p.locator('.proofbox .ticketPhotos').count()
    tap(p,'returnPhoto')
    assert p.locator('.proofbox .ticketPhotos canvas').count()==2
    assert p.is_visible('.proofbox .ticketBook:focus')
    assert p.locator('.proofbox .ticketPhotos figure').evaluate_all('([a,b])=>a.offsetTop===b.offsetTop')
    assert p.locator('.proofbox .proof-risk').count()==1
    assert t.active('path') and p.evaluate('QCWorld.photoReturned() && !S.river.flags.seenTorn')
    fits(p,'#paper')
    snap(p,'topic')
    t.cmd('settings',area='#tray ');t.cmd('size',2);t.cmd('close')
    for width in [390,320]:
        p.set_viewport_size({'width':width,'height':844})
        fits(p,'#paper')
        assert p.locator('.proofbox .ticketPhotos figure').evaluate_all(
            '([a,b])=>a.getBoundingClientRect().bottom<=b.getBoundingClientRect().top'
        ), '窄屏 200% 字号时两张照片应各占一行'
    t.key('.proof-torn [data-w=torn]','Enter')
    assert '37□□' in p.inner_text('#inside')


def stub(p):
    quote(p)
    t=Player(p)
    t.link('show');t.route('show')
    assert p.is_visible('.gate-paper [data-go=seek]')
    assert not p.is_visible('.gate-notes[open]')
    t.cmd('back');t.route('ledger')
    assert '37□□' not in p.inner_text('.ticketBook'), '已看票根仍被指回残号'
    assert t.active('postNo') and not p.is_visible('.gate-slip')
    assert p.is_visible('.ticketBook .primary[data-go=seek]')
    assert p.locator('.ticketBook [data-go=seek]').count()==1, '只留一个原楼入口'
    assert not p.evaluate("hasRead('seek')")
    t.link('seek');t.route('seek')


def resume_work(p):
    quote(p)
    t=Player(p)
    address(t,'seek');t.cmd('only')
    t.link('missing','.archive-voice ');t.cmd('back')
    t.link('copies','.archive-voice ')
    t.link('reprint');t.link('source');t.link('copies');t.group_press()
    address(t,'ledger')
    assert p.is_visible('.ticketBook .primary[data-go=topic]')
    address(t,'relay');address(t,'ledger')
    assert p.is_visible('.ticketBook .primary[data-go=relay]'), '最近在代转，不应只回向晚的图说'
    assert not t.active('number') and not t.active('cite')
    address(t,'sub');t.pair_title('sub');t.cmd('inqSkipTime');t.route('proof')
    tap(p,'slug:2');tap(p,'gap:3')
    t.order_titles('sub')
    t.route('proof')
    assert p.is_visible('[data-w="gap:3"][aria-pressed=true]')
    address(t,'ledger');p.reload()
    assert p.is_visible('.ticketBook .primary[data-go=proof]'), '排到一半的题签应保留'
    assert not t.active('proof') and '37□□' not in p.inner_text('.ticketBook')
    t.link('proof')
    assert p.is_visible('[data-w="gap:3"][aria-pressed=true]')
    assert p.is_visible('[data-w="slug:2"][aria-pressed=true]')
    tap(p,'slug:1');tap(p,'gap:1');tap(p,'impress')
    assert t.active('proof')
    address(t,'ledger')
    assert p.is_visible('.ticketBook .primary[data-go=topic]')
    assert not p.is_visible('.ticketBook [data-go=proof]')
    address(t,'deck')
    t.key('[data-tape=posA]','Home')
    for _ in range(5):
        t.key('[data-tape=posA]','PageUp')
    t.enter('reelMark','A')
    address(t,'ledger')
    assert p.is_visible('.ticketFiled .primary[data-go=deck]')
    t.link('deck','.ticketFiled ')
    assert p.evaluate('S.track.markA===5 && !S.track.markB && !S.clues.sync')


def filed(p):
    from detours import backward
    backward(p)
    t=Player(p)
    if p.is_visible('#popup'):
        t.cmd('close')
    address(t,'ledger')
    assert p.evaluate("!publicLead() && !personalLead() && !S.ending")
    assert p.locator('.ticketBook .ticketPhotos canvas').count()==2
    assert not p.locator('.ticketBook .primary,.ticketFiled,.ticketReview,.gate-slip').count()
    assert not p.is_visible('#r-ledger [data-w=restoreScene]')
    t.key('#r-ledger > .rvBehind > summary','Enter')
    assert p.is_visible('#r-ledger .rvBehind [data-go=quote]')
    t.key('#r-ledger .rvBehind [data-w=restoreScene]','Enter')
    assert p.is_visible('#rvRestoreRange')
    t.cmd('close');t.route('ledger')


def receipt(p):
    scene(p,'opening')
    assert p.locator('#river button:visible').count()==1
    tap(p,'skip');scene(p,'jetty')
    p.keyboard.press('Enter')
    tap(p,'sideR');tap(p,'shutter')
    p.reload();scene(p,'jetty')
    assert '红票在右' in p.inner_text('#rvPanel')
    p.locator('.ticketStub summary:visible').press('Enter')
    assert '来稿已收到' in p.inner_text('#rvPanel')
    tap(p,'nextDay');scene(p,'room')


def invitation(p):
    scene(p,'opening');tap(p,'skip');scene(p,'jetty')
    snap(p,'invite')
    spot(p,'rail')
    assert '救生圈' in p.inner_text('#rvTitle'), '先回应栏杆上的救生圈，再往对岸看'
    assert '对岸' in p.inner_text('#rvPanel') and '长椅' in p.inner_text('#rvPanel')
    p.locator('#rvPanel [data-w=resume]').filter(has_text='回渡口').click()
    assert not p.is_visible('#rvPanel') and not p.evaluate('S.shot')
    assert '征' in p.inner_text('.rvMission') and '停航十五年' in p.inner_text('.rvMission')
    spot(p,'window')
    assert '手里' in p.inner_text('#rvPanel')
    tap(p,'resume');spot(p,'bench')
    assert '入镜' in p.inner_text('#rvPanel')
    tap(p,'sideR');tap(p,'resume')
    assert '手里' not in p.inner_text('.rvMission') and '右' in p.inner_text('.rvMission')
    p.reload();scene(p,'jetty')
    assert '手里' not in p.inner_text('.rvMission') and '右' in p.inner_text('.rvMission')
    spot(p,'window')
    assert '手里' not in p.inner_text('#rvPanel') and '长椅' in p.inner_text('#rvPanel')
    tap(p,'seek:bench')
    assert p.locator('[data-w=sideR]').get_attribute('aria-pressed')=='true'
    tap(p,'shutter');tap(p,'resume')
    spot(p,'window')
    assert '手里' not in p.inner_text('#rvPanel') and '长椅' in p.inner_text('#rvPanel')
    tap(p,'seek:bench')
    assert p.is_visible('[data-w=nextDay]') and '红票在右' in p.inner_text('#rvPanel')


def print_sample(p):
    """从昨晚的图址借一套旧试样。看见年代不等于已拿到当晚的背印。"""
    begin(p, 'L')
    t=Player(p)
    t.link('now','.ticketSources ')
    link=p.locator('#paper [data-go=imprLight]:visible').first
    label=link.inner_text()
    assert '2008' in label and '六格' in label and '试印' in label, label
    link.click()
    t.route('imprLight')
    assert '2008' in p.inner_text('.imprStamp') and '20:23' not in p.inner_text('.imprFrame')
    assert not p.is_visible('.imprTag')
    for k in (0,1,1,3,3,5,4,5):
        t.enter('imprPick', k)
    assert not t.active('past') and not t.active('path')
    t.cmd('imprFlip')
    assert '2008-08-16' in p.inner_text('.imprTag') and '20:23' in p.inner_text('.imprTag')
    assert t.active('past') and not t.active('path')
    assert '2008.08.16' in p.inner_text('.imprFrame .imprCard')
    t.cmd('imprClip')
    assert p.evaluate("S.clips.length===1 && S.clips[0].via==='imprLight'")
    t.cmd('imprTurn')
    assert '2023.08.16' in p.inner_text('.imprFrame .imprCard') and '左端' in p.inner_text('.imprFrame .imprCard')
    t.link('ledger','.imprFrame ')
    t.route('ledger')
    assert not t.active('path') and p.evaluate('checkState(S)')
    t.cmd('compare')
    t.key('#wipe','End')
    t.cmd('pair')
    assert p.locator('.scrap canvas').evaluate_all('els=>els.map(e=>e.dataset.image)')==['1','0']
    assert p.evaluate("S.clips.length===2 && S.clips[0].via==='imprLight' && checkState(S)")
    t.link('ledger')
    assert '2008' in p.inner_text('.ticketTask') and not t.active('path')
    tap(p, 'replacement')
    t.cmd('path',0)
    assert '只供核对' in p.inner_text('.ticketPick') and '不会刊登' in p.inner_text('.ticketPick')
    assert p.get_by_role('button',name='交给向晚').count()==2
    tap(p,'checkReprint')
    assert '2023' in p.inner_text('.ticketPick #ticketReply') and not p.evaluate("received('image')")
    tap(p,'returnPhoto')
    assert p.evaluate("received('image') && checkState(S)")


def register(p):
    begin(p)
    same_line(p);compare(p,'7 楼')
    tap(p,'replacement')
    snap(p,'register')
    for text in [p.inner_text('.ticketRecord'),p.evaluate('R.ledger.detail')]:
        assert '08:16' in text and '重拍组' in text
        assert all(k not in text for k in ['覆盖旧图','图址不变','图床换了照片','换了图'])
    assert p.evaluate('R.ledger.detail').count('/beizhan/today.jpg')==2
    t=Player(p)
    t.cmd('path',0)
    assert '图栏换了图' in p.inner_text('.ticketReturn')


def puzzle(p):
    begin(p,'L')
    t=Player(p)
    t.cmd('whole','photo')
    t.link('imprRun')
    t.link('imprLight')
    for i in (0,1,1,3,3,5,4,5):
        t.cmd('imprPick',i)
    assert not t.active('past')
    t.cmd('imprFlip')
    assert t.active('past')
    t.cmd('imprClip')
    p.reload()
    assert p.evaluate("S.clips[0].via==='imprLight' && checkState(S)")
    t.link('ledger')
    assert '试样' in p.inner_text('.ledger-check')
    assert not p.is_visible('#r-ledger-1')
    t.click('#r-ledger > .rvBehind > summary')
    assert '慢了四分钟' in p.inner_text('#r-ledger-1')
    assert p.inner_text('#paper').count('慢了四分钟')==1
    t.click('#r-ledger > .rvBehind > summary')
    tap(p,'matchPrint:now')
    assert '2023' in p.inner_text('#ticketReply') and not t.active('compared')
    p.locator('[data-match-print=old]').drag_to(p.locator('[data-match-slot]'))
    assert t.active('compared') and not t.active('path')
    ledger(p, drag=True)


def offline(p):
    begin(p,'L',True)
    t=Player(p)
    t.cmd('whole','photo')
    t.link('now','#r-photo ')
    t.link('ledger')
    assert not p.locator('.ledger-check canvas[data-image="1"]').count()
    assert not p.is_visible('[data-act=path]')
    t.link('offline')
    compare(p,'晚报')
    ledger(p)


def web(p, full=False, large=False):
    t=Player(p)
    scene(p,'opening')
    p.keyboard.press('Escape')
    tap(p,'openSettings')
    if large:
        t.cmd('size',2)
    if full:
        p.locator('[name=webFormat][value=full]').check()
        p.locator('[name=toolMode][value=all]').check()
    p.locator('[name=pixelMode][value=classic]').check()
    t.cmd('savePreferences')
    scene(p,'opening')
    assert p.evaluate('QCWorld.classic()')
    assert p.evaluate('Q.compactReading()')!=full
    for _ in range(3):
        tap(p,'nextBeat')
    t.route('camera')
    assert not p.is_visible('#river')
    assert '征' in p.inner_text('.ticketShot') and '入镜' in p.inner_text('.ticketShot')
    t.cmd('moveTicket','R')
    t.cmd('shoot')
    assert p.evaluate("S.side==='R' && S.shot && S.river.flags.webReceipt")
    fits(p,'#paper')
    snap(p,'webReceipt')
    tap(p,'webTomorrow')
    assert '向晚' in p.inner_text('#paper')
    fits(p,'#paper')
    tap(p,'openTicket')
    t.route('photo')
    fits(p,'#paper')
    snap(p,'webPost')
    same_line(p)
    fits(p,'#paper')
    t.cmd('compare')
    t.click('#rvNow')
    assert not t.active('compared')
    t.click('#rvThen')
    assert t.active('compared')
    fits(p,'#inside')
    t.link('ledger')
    t.route('ledger')
    ledger(p)


def replay(p):
    t=Player(p)
    begin(p,'R')
    t.link('quote')
    t.cmd('hide',area='#tray ')
    t.cmd('start',area='#tray ')
    tap(p,'replay');tap(p,'skip')
    assert p.evaluate("S.hidden && here().id==='quote'")
    t.cmd('hide',area='#tray ')
    for _ in range(2):
        t.cmd('start',area='#tray ')
        tap(p,'replay')
        scene(p,'opening')
        assert p.evaluate('!JSON.parse(localStorage.getItem(SLOT)).river.scene')
        if _:
            p.reload()
        else:
            tap(p,'skip')
        t.route('quote')
        assert not p.is_visible('#river')
        assert p.evaluate("S.shot && S.side==='R' && !S.river.flags.replay")


def zoom(p):
    begin(p,'L')
    t=Player(p)
    def detail(x,y):
        thumb=p.locator('#view canvas')
        r=thumb.bounding_box()
        thumb.click(position={'x':r['width']*x/432,'y':r['height']*y/182})
        assert p.locator('#rvLoupe').evaluate("e=>e.scrollWidth>e.clientWidth")
        t.cmd('close')
    detail(145,140)
    t.cmd('zoom')
    assert p.locator('#rvLoupe').evaluate("e=>e.scrollHeight<=e.clientHeight+1")
    t.cmd('crop')
    t.cmd('cropAt','now:145:140')
    fits(p,'#inside')
    t.link('quote')
    detail(330,112)
    t.cmd('zoom')
    t.click('#rvMagnify')
    assert p.locator('#rvLoupe').evaluate("e=>e.scrollWidth>e.clientWidth")
    t.click('#rvMagnify')
    t.cmd('crop')
    t.cmd('cropAt','old:330:112')
    snap(p,'clipped')
    t.cmd('pin',1)
    t.cmd('pin',0)
    assert t.active('compared')
    assert p.locator('.pin-stage canvas').first.get_attribute('data-image')=='1'
    snap(p,'paired')
    t.link('ledger')
    ledger(p)


def baseline(p):
    scene(p, 'opening')
    tap(p, 'skip')
    spot(p, 'bench')
    tap(p, 'sideR')
    tap(p, 'shutter')
    held=p.is_visible('[data-w=nextDay]')
    if held:
        tap(p, 'nextDay')
    spot(p, 'pc')
    tap(p, 'link')
    same=p.evaluate("R['photo-6'].text===R.quote.text")
    reveal=p.is_visible('#rvOpening') or '昨天的票' in p.inner_text('body')
    print('receipt', held, 'quote matches', same, 'spoiler', reveal)
    assert held and same and not reveal


def run():
    for name, fn, opts in [('baseline',baseline,{}),('receipt',receipt,{}),('quote',quote,{}),
                           ('invitation',invitation,{'w':390,'h':844,'reduced_motion':'reduce'}),
                           ('print_sample',print_sample,{'w':390,'h':844,'reduced_motion':'reduce'}),
                           ('register',register,{'w':1280,'h':720,'reduced_motion':'reduce'}),
                           ('attachment',attachment,{'reduced_motion':'reduce'}),
                           ('review_quote',review_quote,{'reduced_motion':'reduce'}),
                           ('stub',stub,{'reduced_motion':'reduce'}),
                           ('resume_work',resume_work,{'reduced_motion':'reduce'}),
                           ('filed',filed,{'w':1024,'h':768,'reduced_motion':'reduce'}),
                           ('puzzle',puzzle,{'w':1280,'h':720}),
                           ('web',web,{}),
                           ('large',lambda p:web(p,True,True),{'w':390,'h':844}),
                           ('replay',replay,{'reduced_motion':'reduce'}),
                           ('zoom',zoom,{}),
                           ('offline',offline,{'w':390,'h':844,'reduced_motion':'reduce'})]:
        requests=[s for s in sys.argv[1:] if not s.startswith('--')]
        if requests and name not in requests:
            continue
        with game(story=True,**opts) as p:
            fn(p)
        print('TICKET PASS',name,flush=True)


if __name__=='__main__':
    with browser_pool():
        run()
