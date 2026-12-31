"""从试印预览、值班原簿或两份夹图进入同一次交班，只使用临时离线 Edge。"""
import sys
import traceback
from play import game,browser_pool,Player
from refit_ticket import begin,address,fits
from desk import backup, put

BOOK='#r-ledger > .rvBehind'
DOOR=BOOK+' > summary'
TASK='#r-ledger .ticketTask'
PHOTO='#r-ledger .ticketPhotos'
QUESTION=TASK+' [data-act=path]'
READY='checkState(S)&&!S.clues.path&&!QCWorld.photoReturned()&&!received("image")'


def first(p):
    begin(p)
    return Player(p)


def opened(t):
    p=t.p
    if not p.is_visible(BOOK+'[open]'):
        t.key(DOOR,'Enter')
    p.locator(BOOK+'[open] [data-expand=ledger] blockquote').wait_for()
    assert '08:16' in p.inner_text(BOOK)
    assert p.evaluate(READY)


def ask(t,inside):
    p=t.p
    where=(BOOK if inside else '#r-ledger .ticketBook')+' .ticketTask'
    assert p.locator(where+' [data-act=path]:visible').count()==3,'原簿与照片都看过，应就地判断'
    assert p.locator(QUESTION).count()==3
    assert p.locator('#ticketReply').count()==1
    assert p.is_visible('#r-ledger .ticketRecord')!=inside
    assert p.evaluate(READY+'&&S.clues.compared&&S.river.flags.replacement===true')
    fits(p,'#paper')
    fits(p,where)


def overlay(t):
    t.cmd('compare')
    t.key('#rvThen','Enter')
    t.key('#rvNow','Enter')
    assert t.active('compared') and t.p.is_visible('#ticketKeep')


def finish(t):
    p=t.p
    t.enter('path',1)
    assert '7 楼' in p.inner_text('#ticketReply') and p.evaluate(READY)
    t.enter('path',0)
    assert t.active('path') and not p.evaluate('QCWorld.photoReturned()')
    assert not p.locator(QUESTION).count()
    t.key('[data-issue=old]','Enter')
    review=p.inner_text('#r-ledger .ticketBook')
    if p.evaluate('Q.compactReading()'):
        assert '送审图说 · 未刊' in review and '旧照已核 · 同址换图' in review,review
    else:
        assert '编辑校样 · 尚未刊出' in review and '旧照已核回' in review,review
    assert p.evaluate("received('image')&&QCWorld.photoReturned()&&checkState(S)")


def source_first(p):
    t=first(p)
    address(t,'ledger')
    opened(t)
    assert not p.locator(QUESTION).count()
    assert not t.active('compared')
    assert p.evaluate('S.river.flags.ticketBookRead===true && !S.river.flags.replacement')
    t.link('offline','.ticketEmpty ')
    t.cmd('back')
    opened(t)
    t.world('matchPrint:now')
    assert '2023' in p.inner_text('#ticketReply') and not p.locator(QUESTION).count()
    t.world('matchPrint:old')
    ask(t,True)
    assert p.evaluate("S.river.flags.photoVia==='offline'")
    t.key(DOOR,'Enter')
    ask(t,False)
    finish(t)


def source_after(p):
    t=first(p)
    t.link('quote')
    overlay(t)
    t.link('ledger')
    assert not p.locator(QUESTION).count()
    assert p.is_visible('[data-w=replacement]')
    opened(t)
    ask(t,True)
    t.enter('path',2)
    assert '慢四分钟' in p.inner_text(BOOK)
    t.key(DOOR,'Enter')
    ask(t,False)
    assert '慢四分钟' in p.inner_text('#ticketReply')
    p.reload()
    t.route('ledger')
    ask(t,False)
    opened(t)
    ask(t,True)
    finish(t)


def returned(p):
    t=first(p)
    address(t,'ledger')
    opened(t)
    t.key(DOOR,'Enter')
    p.reload()
    t.route('ledger')
    t.cmd('settings',area='#tray ')
    p.locator('[name=toolMode][value=all]').check()
    p.locator('[name=webFormat][value=full]').check()
    t.cmd('savePreferences')
    copy=backup(t)
    put(p,copy)
    t.cmd('loadOK')
    t.route('ledger')
    assert p.evaluate("checkState(S)&&!S.clues.compared&&!S.river.flags.replacement")
    t.link('quote','.ticketEmpty ')
    overlay(t)
    t.link('ledger')
    ask(t,False)
    assert '7 楼' in p.inner_text(PHOTO)
    finish(t)


def preview(t,id):
    p=t.p
    address(t,id)
    link='#r-'+id+' .imprPreview[data-go=imprLight]'
    assert p.is_visible(link),'静止六联试样要标明预览，并能借到灯箱'
    text=p.inner_text(link)
    assert '试印预览' in text and '灯箱' in text
    fits(p,link)
    if id=='imprRun':
        assert p.locator(link+' .imprEdge').evaluate("e=>e.getBoundingClientRect().bottom<=paper.getBoundingClientRect().bottom")
        t.enter('imprInk',2)
        assert '借到灯箱拼' in p.inner_text(link)
    if id=='imprGame':
        t.key(link,'Enter')
    else:
        p.locator(link+' canvas').first.click()
    t.route('imprLight')
    assert p.locator('.imprTiles [data-act=imprPick]').count()==6
    assert not t.active('past') and not t.active('compared') and not p.evaluate('S.tasks.impr?.done')


def preview_places(p):
    t=first(p)
    for id in ('imprGame','imprPane','imprRun'):
        preview(t,id)
        t.cmd('back')
        t.route(id)
    preview(t,'imprGame')
    t.enter('imprPick',0)
    t.enter('imprPick',1)
    before=p.evaluate('S.tasks.impr.grid')
    preview(t,'imprPane')
    assert p.evaluate('S.tasks.impr.grid')==before
    address(t,'correction')
    t.cmd('guestSearch')
    for id in ('imprGame','imprPane'):
        address(t,id)
        assert p.locator('#r-'+id+' [data-impression]').count()
        assert not p.locator('.imprPreview[data-go=imprLight]').count()
    assert p.evaluate('S.guest && !S.tasks.impr?.done && !S.clues.path')


def strip(p):
    t=first(p)
    address(t,'ledger')
    opened(t)
    preview(t,'imprPane')
    for i in (0,1,1,3,3,5,4,5):
        t.enter('imprPick',i)
    assert not t.active('past')
    t.enter('imprFlip')
    assert t.active('past')
    t.link('ledger','.imprFrame ')
    overlay(t)
    t.click('#ticketKeep [data-act=close]')
    ask(t,False)
    assert p.evaluate("S.river.flags.photoVia==='imprLight' && !S.visited.includes('quote')")
    finish(t)


def after_pair(p,source='offline'):
    t=first(p)
    address(t,source)
    overlay(t)
    t.cmd('pair')
    assert p.is_visible('#inside .scrap-tools [data-go=ledger]')
    t.cmd('close')
    t.route(source)
    link=p.locator('#paper [data-go=ledger]:focus')
    link.wait_for(timeout=1800)
    if source=='offline':
        assert '查图栏交接簿' in (link.get_attribute('aria-label') or link.inner_text())
    assert link.evaluate("""e=>{const a=e.getBoundingClientRect(),b=paper.getBoundingClientRect();
      return a.top>=b.top-1&&a.bottom<=b.bottom+1}""")
    assert p.evaluate(READY+"&&S.clips.length===2&&S.clues.pair")
    p.keyboard.press('Enter')
    t.route('ledger')
    assert not p.locator(QUESTION).count()
    t.world('replacement')
    ask(t,False)
    t.enter('path',0)
    address(t,'topic')
    t.key('[data-issue=old]','Enter')
    assert '编辑校样' in p.inner_text('.proofbox .ticketBook')
    assert p.evaluate('QCWorld.photoReturned()&&checkState(S)')


def quote_pair(p):
    after_pair(p,'quote')


def phone(p):
    t=first(p)
    t.cmd('settings',area='#tray ')
    t.cmd('size',2)
    t.cmd('close')
    p.set_viewport_size({'width':320,'height':675})
    preview(t,'imprGame')
    t.cmd('back')
    address(t,'imprPane')
    p.locator('.imprPreview canvas').tap()
    t.route('imprLight')
    address(t,'offline')
    overlay(t)
    t.link('ledger')
    p.locator(DOOR).tap()
    ask(t,True)
    p.locator(QUESTION).last.tap()
    assert '慢四分钟' in p.inner_text('#ticketReply')
    p.locator(DOOR).tap()
    ask(t,False)
    finish(t)


if __name__=='__main__':
    failed=[]
    with browser_pool():
        for case in (source_first,source_after,returned,preview_places,strip,after_pair,quote_pair,phone):
            if len(sys.argv)>1 and case.__name__ not in sys.argv[1:]:
                continue
            touch=case==phone
            try:
                with game(story=True,has_touch=touch,is_mobile=touch,reduced_motion='reduce') as page:
                    page.set_default_timeout(5500)
                    case(page)
                print('FILING PASS',case.__name__,flush=True)
            except Exception:
                traceback.print_exc()
                failed.append(case.__name__)
    if failed:
        raise AssertionError(failed)
