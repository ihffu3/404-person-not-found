"""第二轮盲玩回归。原件、剪报及附签在各自独立的离线 Edge 页签里核对。"""
import sys
from play import wait_read, browser_pool, game, Player


def visit(t, target):
    t.url(t.p.evaluate('k=>address(k)',target))
    t.route(target)


def fits(p,*selectors):
    for selector in selectors:
        el=p.locator(selector).first
        assert el.is_visible() and el.evaluate("e=>e.scrollWidth<=e.clientWidth+1"),selector
    assert p.evaluate("checkState(S) && checkState(unpack(JSON.stringify(S)))")


def open_title(t,k):
    p=t.p
    visit(t,k)
    assert '找拍黄雨衣的姑娘' not in p.inner_text('#paper')
    t.key(f'details[data-expand={k}]>summary','Enter')
    wait_read(p,'S.story.sawFullTitle===true')
    assert '找拍黄雨衣的姑娘' in p.inner_text(f'details[data-expand={k}]')
    assert not t.active(k)


def first_title(t,k):
    p=t.p
    name='订阅信' if k=='sub' else '节目单'
    visit(t,'proof')
    t.link(k,'.rvTitleSlip ')
    assert '找拍黄雨衣的姑娘' not in p.inner_text('#paper')
    t.cmd('back')
    assert '已读' not in p.inner_text('.rvTitleSlip')
    open_title(t,k)
    t.key(f'details[data-expand={k}]>summary','Space')
    t.cmd('back')
    t.route('proof')
    p.reload()
    text=p.inner_text('.rvTitleSlip')
    assert name in text and '原题已读' in text and '3716' in text and '原帖' in text,text
    assert '原件待核' not in text and not p.locator('.rvRoller').count()
    fits(p,'.rvTitleSlip','#paper')
    t.key('.rvTitleSlip [data-go=seek]','Enter')
    t.route('seek')
    assert not t.active(k) and '找拍黄雨衣的姑娘' not in p.inner_text('#r-seek')
    t.enter('carryTitle',k)
    assert p.is_visible(f'.inq[data-file={k}]') and not t.active(k)
    t.cmd('close');t.cmd('back')
    t.route('proof')
    assert p.is_visible(f'.rvTitleSlip [data-act=carryTitle][data-val={k}]')
    t.cmd('carryTitle',k)
    t.evidence('source','seek')
    assert not t.active(k)
    t.cmd('inqReset')
    t.evidence(k,'seek')
    assert t.active(k) and not t.active('proof')
    t.cmd('inqSkipTime')
    assert p.is_visible('.rvOverlay') and name in p.inner_text('.rvTitleSlip')
    visit(t,'seek')
    assert p.is_visible('#r-seek .proof-return [data-go=proof]')
    t.link('proof','.proof-return ')
    fits(p,'.rvTitleSlip','#paper')


def letter(t):
    first_title(t,'sub')


def programme(t):
    first_title(t,'print')


def select(p,selector,text):
    p.locator(selector).first.evaluate("""(el,word)=>{
      const it=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
      while(it.nextNode()){
        const n=it.currentNode,i=n.data.indexOf(word);
        if(i<0)continue;
        const range=getSelection();range.removeAllRanges();range.setBaseAndExtent(n,i,n,i+word.length);return
      }
      throw Error('找不到原句')
    }""",text)
    p.wait_for_function('word=>selectedText?.text===word',arg=text)


def transfer(t,k='sub',read=False):
    p=t.p
    if read:visit(t,'seek')
    open_title(t,k)
    lines=['找拍黄雨衣的姑娘','暂借 2011 年晚报专题名']
    if not p.is_visible(f'[data-act=clip][data-val={k}]'):
        t.key(f'#r-{k}>.rvBehind>summary','Enter')
    select(p,f'details[data-expand={k}] blockquote',lines[0])
    t.cmd('clip',k)
    visit(t,'migrate')
    t.key('[data-expand=transfer]>summary','Enter')
    select(p,'[data-expand=transfer] .quote-text',lines[1])
    t.cmd('clip','migrate-3')
    t.cmd('folder',area='#status ')
    t.enter('pin',int(read));t.enter('pin',int(not read))
    assert p.locator('.pin-stage article').count()==2
    assert '原题' in p.inner_text('#pinZone') and '并排查看' not in p.inner_text('#pinZone')
    assert '核原题' in p.inner_text('.scrap-tools')
    assert p.locator('[data-act=inqAlbum]').evaluate("""e=>{
      const r=e.getBoundingClientRect(),y=r.top+r.height/2;
      return e.contains(document.elementFromPoint(r.left+r.width/2,y))
    }"""),'第二份摘录夹好时，带去核原题被卷出了窗口'
    before=p.evaluate('[S.pins,S.clips]')
    t.enter('inqAlbum')
    assert p.is_visible(f'.inq[data-file={k}][data-step=original]')
    assert p.evaluate('k=>S.tasks.inquiry[k].cards',k)==[k]
    assert all(x in p.inner_text('.inq-excerpts') for x in lines)
    assert not t.active(k) and not p.evaluate('Q.titleTimelineDone()')
    fits(p,'.inq-excerpts','#inside')
    if not read:
        assert '3716' in p.inner_text('.inq-excerpts')
        t.evidence(k,'seek')
        assert not t.active(k) and '原楼' in p.inner_text('#inqFeedback')
        t.link('seek','.inq-excerpts ')
        t.route('seek')
        p.reload()
        t.cmd('carryTitle',k)
        assert all(x in p.inner_text('.inq-excerpts') for x in lines)
        t.cmd('inqCard','seek')
    t.evidence(k,'photo')
    assert not t.active(k)
    t.cmd('inqCard','photo')
    t.evidence(k,'seek')
    assert t.active(k) and not p.evaluate('Q.titleTimelineDone()')
    assert before==p.evaluate('[S.pins,S.clips]') and p.evaluate('checkState(S)')


def print_transfer(t):
    transfer(t,'print',True)


def reopened(t):
    p=t.p
    open_title(t,'sub')
    button=p.locator('#r-sub [data-act=clip][data-val=sub]')
    assert button.is_visible(),'翻开的信没有摘录口'
    button.click()
    assert p.evaluate("S.clips[0].quote===R.sub.detail")
    visit(t,'migrate')
    t.key('[data-expand=transfer]>summary','Enter')
    t.cmd('clip','migrate-3')
    p.reload()
    for i,part in [(0,'transfer'),(1,'sub')]:
        t.cmd('folder',area='#status ');t.cmd('origin',i)
        assert p.is_visible(f'details[data-expand={part}][open]')
    assert not t.active('sub') and p.evaluate('checkState(S)')


def archive(t):
    """旧档有已开的原页。另一封只看过封面，不把两种来源合并。"""
    p=t.p
    open_title(t,'print')
    visit(t,'sub')
    visit(t,'proof')
    assert p.evaluate("Q.titleCopies()")==['print']
    p.evaluate("()=>{delete QCWorld.flags().readPrintTitle;persist()}")
    p.reload()
    assert p.evaluate("Q.titleCopies()")==['print']
    assert '原题已读' in p.inner_text('.rvTitleSlip') and not t.active('print')
    t.link('sub','.rvTitleSlip ')
    t.key('[data-expand=sub]>summary','Enter')
    wait_read(p,'QCWorld.flags().readSubTitle===true')
    t.cmd('back')
    assert set(p.evaluate("Q.titleCopies()"))=={'sub','print'},'读新版订阅信时，旧档的节目单来处丢了'
    assert not t.active('sub') and not t.active('print')
    t.url('nav.qc/correction');t.cmd('guestSearch')
    visit(t,'seek')
    assert p.evaluate('S.guest && checkState(S)')
    assert not p.locator('.proof-return,[data-act=carryTitle]').count()


def clippings(t):
    p=t.p
    visit(t,'source');visit(t,'copies')
    tray=p.locator('.proof-tray')
    other=p.locator('.proof-missing')
    assert '08:25' in other.inner_text() and '快讯' in other.inner_text()
    assert not p.is_visible('.proof-tray [data-act=fold]')
    t.enter('ringSource','source')
    assert not p.is_visible('#popup') and '08:25' in other.inner_text()
    assert '记下了编号' in tray.inner_text() and '两个号' not in tray.inner_text()
    fits(p,'.proof-tray','.proof-desk','#paper')
    other.locator('.paper-turn').press('Enter')
    t.route('copies')
    assert p.evaluate('R.reprint.text') in p.inner_text('.press-original')
    assert not t.active('fold')
    t.key('.press-original [data-go=reprint]','Enter')
    t.route('reprint')
    t.key('.proof-source [data-go=copies]','Enter')
    t.route('copies')
    assert p.is_visible('.proof-spread.match-number')
    assert '并排看图注' in tray.inner_text() and '08:25' not in tray.inner_text()
    assert not t.active('fold')
    t.enter('fold')
    assert p.is_visible('.proof-words') and not t.active('fold')
    t.enter('inqPrevious')
    assert p.is_visible('.inq[data-step=press]') and not t.active('fold')
    assert p.locator('.inq-card[aria-pressed=true]').count()==2
    t.cmd('inqCheck')
    assert p.is_visible('.proof-pair') and not t.active('fold')
    fits(p,'#inside','.proof-pair')


def both(t):
    p=t.p
    visit(t,'copies')
    assert '06:30' in p.inner_text('.proof-tray') and 'B4' in p.inner_text('.proof-tray')
    t.link('reprint','.paperStack ')
    t.cmd('back')
    assert '06:30' in p.inner_text('.proof-tray') and '08:25' not in p.inner_text('.proof-tray')
    t.click('.proof-tray .primary')
    t.route('source')
    t.link('copies','.proof-source ')
    t.group_press()
    assert t.active('fold')


def narrow(t):
    p=t.p
    visit(t,'source');visit(t,'copies')
    assert p.evaluate('paper.scrollTop')<80,'第一次进剪报桌时应从三块五的帖子读起'
    p.locator('[data-act=typo][data-val=source]').tap()
    assert not p.evaluate("hasRead('reprint')")
    button=p.locator('.proof-spread .paper-turn')
    visible="""el=>{
       const r=el.getBoundingClientRect();
       return el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))
    }"""
    assert button.evaluate(visible),'圈过错字后，缺页入口在小屏上不可见'
    fits(p,'.proof-tray','.proof-spread .paper-turn','#paper')
    button.tap()
    t.route('copies')
    assert '08:25' in p.inner_text('#wtitle') and not t.active('fold')
    fits(p,'.press-original','#inside')
    p.locator('#inside [data-act=close]').tap()
    t.route('copies')
    button=p.locator('.proof-tray .primary')
    assert button.evaluate(visible) and '并排看图注' in button.inner_text()
    button.tap()
    assert p.is_visible('.proof-words') and not t.active('fold')


def signature(t):
    p=t.p
    p.evaluate("Object.assign(S.clues,{path:true,fold:true});S.river.flags.returnedPhoto=true")
    for page in ('seek','source','reprint','topic'):visit(t,page)
    t.enter('absence')
    t.proofread()
    assert '撤去照片' not in p.inner_text('.proof-editor')
    visit(t,'errata');visit(t,'topic')
    assert '第 42 条' in p.inner_text('.proof-editor')
    t.key('.proof-editor button','Enter')
    t.route('errata')
    assert '都没同意刊登' in p.inner_text('[data-expand=errata][open] blockquote')
    mark=p.locator('[data-expand=errata] mark')
    assert mark.count()==1 and '都没同意刊登' in mark.inner_text()
    assert mark.evaluate("""el=>{
       const r=el.getBoundingClientRect(),view=paper.getBoundingClientRect();
       return r.top>=view.top&&r.bottom<=view.bottom
    }"""),'第 42 条附签要直接落在撤照的原话上'
    fits(p,'[data-expand=errata]','#paper')
    t.key('#r-errata .proof-return [data-act=back]','Space')
    t.route('topic')
    assert t.active('inked') and not p.evaluate('S.story.caption')
    t.cmd('caption','edit')
    visit(t,'topic')
    t.click('.proof-editor button')
    t.cmd('back')
    t.route('topic')
    assert p.evaluate("S.story.caption==='edit' && checkState(S)")


if __name__=='__main__':
    with browser_pool():
        for name in sys.argv[1:] or ['letter','programme','transfer','print_transfer','reopened','archive','clippings','both','narrow','signature']:
            mobile=name in ('programme','print_transfer','both','narrow')
            full=mobile and name!='narrow'
            with game(320 if mobile else 1366,675 if mobile else 768,is_mobile=mobile,has_touch=mobile,
                      pure=full,reduced_motion='reduce') as p:
                p.set_default_timeout(4500)
                p.evaluate("([full,phone])=>{S.river.flags.fullWeb=full;S.size=phone?2:1;S.quiet=true;QCWorld.web('photo')}",[full,mobile])
                globals()[name](Player(p))
                print('INQUIRY PASS',name,flush=True)
