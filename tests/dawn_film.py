"""摄影帖、交接簿和放映单。正式入口、独立离线档，按页面行为复核。"""
import sys
from play import wait_read, Player, browser_pool, game
from refit_ticket import begin, address
from ticket_touch import unbroken


def fits(p):
    assert p.locator('#paper').evaluate('e=>e.scrollWidth<=e.clientWidth+1')


def front(p):
    t=Player(p)
    begin(p)
    for width in (1366,390,320):
        p.set_viewport_size({'width':width,'height':844})
        fits(p)
        text=p.inner_text('.ticketPost')
        assert all(s in text for s in ('2180','2008.08.16','2023.08.16','20:08','20:31')),text
        assert '红票' not in text and '失踪' not in text
    assert p.evaluate("!paper.innerText.includes(R.photo.text)")
    t.key('.ticketPost summary','Enter')
    assert p.evaluate("paper.innerText.includes(R.photo.text)")
    original=p.inner_text('#line')
    t.link('quote')
    assert original==p.inner_text('#line')==p.evaluate('R.quote.text')
    text=p.inner_text('.ticketPost')
    for field in ('白菜帮','20:31','7 楼','附件说明'):
        assert text.count(field)==1,(field,text)
    t.key('.ticketOriginal summary','Enter')
    assert '/beizhan/today.jpg' in p.inner_text('.ticketOriginal')
    t.link('old')
    t.cmd('back')
    assert p.is_visible('.ticketOriginal blockquote')
    depth=p.evaluate('tab().at')
    p.locator('.ticketSources').get_by_role('button',name='回 1 楼',exact=True).press('Enter')
    t.route('photo')
    assert p.evaluate('tab().at')==depth-1
    assert p.evaluate("paper.innerText.includes(R.photo.text)")


def compare(p):
    t=Player(p)
    begin(p)
    t.link('quote')
    p.locator('.rise').tap()
    assert p.inner_text('#inside').count('点日期')==1
    p.locator('#rvThen').tap()
    assert not t.active('compared')
    p.locator('#rvNow').tap()
    assert t.active('compared') and not t.active('path')
    t.cmd('close')
    p.reload()
    assert p.is_visible('.ticketPost .rise[data-go=ledger]')
    t.cmd('compare')
    assert p.is_visible('#ticketKeep')
    t.cmd('close')
    t.link('ledger')
    assert p.is_visible('[data-w=replacement]')


def ledger(p):
    t=Player(p)
    begin(p)
    address(t,'ledger')
    assert p.locator('.ticketEmpty .primary').count()==1 and not t.active('compared')
    assert not p.is_visible('#r-ledger-1')
    t.link('offline')
    t.cmd('back')
    assert p.locator('.ticketPhotos canvas').count()==2
    assert p.locator('#r-ledger [data-act=compare]').count()==1
    assert p.locator('.ticketPhotos [data-w]').evaluate_all(
        'buttons=>buttons.every(b=>b.getAttribute("aria-label")?.includes(b.closest("figure").querySelector("time").innerText.slice(0,4)))')
    t.world('matchPrint:old')
    t.world('replacement')
    text=p.inner_text('.ticketBook')
    for item in ('19:55','08:16','/beizhan/today.jpg','重拍组'):
        assert text.count(item)==1,(item,text)
    assert '失踪' not in text
    t.cmd('path',1)
    t.world('quoteSource')
    assert p.is_visible('details[data-expand=quoteSource][open]')
    depth=p.evaluate('tab().at')
    t.key('.ticketPost .rise','Enter')
    t.route('ledger')
    assert p.evaluate('tab().at')==depth-1,'回交接簿应回到刚才的登记，不重复开页'
    assert p.is_visible('.ticketRecord')
    t.cmd('path',0)
    assert not p.evaluate("received('image')") and '失踪' not in p.inner_text('.ticketBook')
    t.world('returnPhoto')
    assert p.locator('.ticketReview [data-go=topic]').count()==1
    assert p.locator('.ticketReview [data-go=show]').count()==1
    assert '送审图说' in p.inner_text('.ticketReview [data-go=topic]')
    assert '37□□' in p.inner_text('.ticketReview [data-w=torn]')
    assert '黄雨衣姑娘失踪前的最后一张照片' in p.inner_text('.ticketDraft')
    assert not p.locator('.ticketDraft em').count(), '不先替玩家圈词'
    t.key('.ticketReview [data-go=topic]','Enter')
    t.route('topic')
    t.cmd('back')
    t.link('show')
    t.cmd('back')
    assert p.is_visible('.ticketBrief [data-go=seek]') and '37□□' not in p.inner_text('.ticketBook')
    assert '3716' in p.inner_text('.ticketBook') and not p.evaluate("hasRead('seek')")


def programme(p):
    t=Player(p)
    begin(p)
    address(t,'dv')
    t.link('show')
    assert p.is_visible('.gate-stub') and not p.is_visible('.opt-map')
    assert p.inner_text('.gate-paper blockquote')==p.evaluate('R.seek.text')
    assert p.locator('#r-show [data-go=seek]').count()==1
    assert p.evaluate("S.story.postSource==='show' && !S.river.flags.gate")
    assert '16:10' not in p.inner_text('#r-show')
    t.key('.gate-notes > summary','Enter')
    assert '2008-08-18 16:10' in p.inner_text('.gate-notes')
    assert p.evaluate("paper.innerText.includes(R.show.text) && paper.innerText.includes(R.show.detail)")
    t.link('l62','.gate-notes ')
    t.cmd('back')
    assert p.is_visible('.gate-notes[open]')
    t.link('seek','.gate-paper ')
    t.cmd('back')
    assert p.is_visible('.gate-stub') and not p.is_visible('.opt-map')
    p.reload()
    assert p.is_visible('.gate-stub') and p.is_visible('.gate-notes[open]')


def direction(p,source='stool'):
    t=Player(p)
    begin(p)
    address(t,source)
    t.link('show','#r-'+source+' ')
    t.route('show')
    assert p.is_visible('.opt-map') and not p.is_visible('.gate-stub')
    assert not t.active('postNo')
    t.cmd('optPlace','window')
    assert not t.active('camera') and not t.active('postNo')
    t.key('details:has(> .gate-paper) > summary','Enter')
    wait_read(p,'S.clues.postNo')
    t.link('seek','.gate-paper ')
    t.cmd('back')
    assert p.is_visible('.gate-stub') and p.is_visible('.opt-map')
    address(t,'show')
    assert p.is_visible('.gate-stub') and not p.is_visible('.opt-map')


def blue(p):
    direction(p,'blue')


def search(p):
    t=Player(p)
    begin(p)
    address(t,'dv')
    t.find('乙机','逆光社放映单')
    t.route('show')
    assert p.is_visible('.opt-map') and not t.active('postNo')
    t.find('3716','逆光社放映单')
    t.route('show')
    assert p.is_visible('.gate-stub mark') and t.active('postNo')
    assert not p.is_visible('.gate-notes[open]')
    t.find('礼堂西门','逆光社放映单')
    assert p.is_visible('.gate-notes mark')


def original(p):
    t=Player(p)
    begin(p)
    t.link('quote')
    address(t,'ledger')
    # 点图和同一图签上的“查看原尺寸”共用一个键盘停靠点，点实物仍可直达局部。
    assert p.locator('.ticketPhotos [data-act=zoom]').count()==2
    for old in (True,False):
        frame=p.locator('.ticketPhotos canvas').nth(int(not old))
        frame.click(position={'x':8,'y':8})
        assert p.get_attribute('#zoomImage canvas','data-image')==('1' if old else '0')
        assert not p.is_visible('#rvLoupe.magnified')
        t.cmd('close')
        rect=frame.bounding_box()
        x,y=(330,112) if old else (234,140)
        frame.click(position={'x':rect['width']*x/432,'y':rect['height']*y/182})
        assert p.is_visible('#rvLoupe.magnified')
        t.cmd('close')
    assert not t.active('compared') and not t.active('path')


def large(p):
    t=Player(p)
    begin(p,'L')
    t.cmd('settings',area='#tray ')
    t.cmd('size',2)
    t.cmd('close')
    for page in ('photo','quote','ledger','show'):
        if page!='photo':
            address(t,page)
        for width in (390,320):
            p.set_viewport_size({'width':width,'height':844})
            fits(p)
            if page in ('photo','quote'):
                assert '2180' in p.inner_text('#paper')
                assert p.locator('#stamp').evaluate('e=>parseFloat(getComputedStyle(e).fontSize)>=14')
            if page=='show':
                assert p.locator('.gate-stub').evaluate('b=>b.scrollWidth<=b.clientWidth+1')
                for text in ('失物版','3716'):
                    unbroken(p,'.gate-stub',text)
    t.link('seek','.gate-paper ')
    t.route('seek')
    t.cmd('back')
    assert p.is_visible('.gate-stub')


if __name__=='__main__':
    with browser_pool():
        for case in (front,compare,ledger,programme,direction,blue,search,original,large):
            if len(sys.argv)>1 and case.__name__ not in sys.argv[1:]:
                continue
            width=390 if case in (compare,large) else 1366
            with game(width,844,story=True,has_touch=width==390,is_mobile=width==390,
                      reduced_motion='reduce') as page:
                page.set_default_timeout(5000)
                case(page)
            print('FILM PASS',case.__name__,flush=True)
