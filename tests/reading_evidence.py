"""入口含义、跨楼续做、游客退出与证据来源。"""
import sys
from play import game,Player,browser_pool
from reading_workbench import arrive,edge
from dawn_inquiry import visit
from round14_papers import desk


def slip(p):
    t=Player(p)
    arrive(p,'ledger')
    assert '37□□' in p.inner_text('.ticketBrief')
    assert p.locator('.ticketBrief [data-w=torn]').count()==1
    assert '送审图说' in p.inner_text('.ticketBrief [data-go=topic]')
    t.key('.ticketBrief [data-go=topic]','Enter')
    t.route('topic')
    t.enter('back')
    assert not p.evaluate('S.river.flags.seenTorn')
    count=p.evaluate("tab().at")
    t.key('.ticketBrief [data-w=torn]','Enter')
    assert '37□□' in p.inner_text('#inside')
    assert p.evaluate("S.river.flags.seenTorn && !S.clues.postNo && !hasRead('seek')")
    assert p.is_visible('#inside [data-w=openGate]')
    assert p.evaluate("tab().at")==count
    t.enter('close')
    t.route('ledger')
    t.link('show','.ticketBrief ')
    t.enter('back')
    assert not p.locator('.ticketBrief [data-w=torn]').count()
    assert p.is_visible('.ticketBrief [data-go=seek]')
    assert p.evaluate("Q.hasPostNumber() && !hasRead('seek') && checkState(S)")


def typeset(p):
    t=desk(p)
    by=p.locator('#r-copies > .by')
    assert by.evaluate("e=>e.offsetHeight<=60"),by.bounding_box()
    for k in ['source','reprint']:
        t.enter('readCutting',k)
        t.enter('close')
    for q in ['.paper-line','.scrap-word','.scrap-number']:
        assert p.locator('.two-papers '+q).first.evaluate("""e=>{
           const r=e.getBoundingClientRect(),min=matchMedia('(pointer:coarse)').matches?44:40;
           return r.width>=min-.1&&r.height>=min-.1
        }"""),q
    t.key('.two-papers .scrap-word','Enter')
    assert p.is_visible('.proof-words')
    other='.proof-reprint [data-act=inqCompareWord][data-val="失踪"]'
    assert p.is_visible(other), '点快讯里的词也要能查对'
    t.key(other,'Enter')
    assert '两句都有「失踪」' in p.inner_text('.proof-pair footer')
    assert '疑似' not in p.inner_text('.proof-pair footer')
    assert p.locator('.proof-pair .proof-word.paired').all_inner_texts()==['失踪','失踪']
    assert p.is_visible('.proof-words') and not t.active('fold')
    t.enter('close')
    assert p.evaluate("checkState(S)") and p.is_visible('.match-typo')


def rule(p):
    t=Player(p)
    arrive(p,'seek')
    phrase='原账号点续挂，论坛才代贴'
    assert '迁站旧档' in p.inner_text('.archive-mark')
    t.enter('only')
    assert p.locator('.qr-stamp').count()==15
    assert phrase not in p.inner_text('#r-seek')
    assert '续挂版规' in p.inner_text('.rvYearsLead [data-go=rules]')
    t.link('rules','.rvYearsLead ')
    t.enter('back')
    assert p.inner_text('#r-seek').count(phrase)==1
    assert '2017 迁站借题' not in p.inner_text('#r-seek')
    assert p.evaluate('!S.clues.proof && checkState(S)')


def visitor(p):
    arrive(p,'seek')
    t=Player(p)
    p.evaluate("S.guest=true;searchFor('北栈 黄雨衣')")
    t.url('bbs.qc/lost/3716')
    t.enter('only')
    p.evaluate('paper.scrollTop=paper.scrollHeight')
    assert p.is_visible('#guestSeat')
    assert '回校对席' in p.inner_text('#guestSeat')
    assert p.locator('#guestSeat').evaluate("""b=>{const r=b.getBoundingClientRect();
      return r.width>50&&r.right<=innerWidth&&r.bottom<=innerHeight+1&&b.contains(document.elementFromPoint(r.x+6,r.y+5))}""")
    t.key('#guestSeat','Enter')
    t.route('seek')
    assert p.evaluate('!S.guest&&checkState(S)') and not p.is_visible('#guestSeat')


def camera(p):
    arrive(p,'seek')
    t=Player(p)
    p.evaluate("S.guest=true;go('show')")
    t.route('show')
    assert not p.locator('.opt-map').count()
    action='.guest-action [data-act=exitGuest][data-val=here]'
    assert '摆机位' in p.inner_text(action)
    t.key(action,'Enter')
    t.route('show')
    p.wait_for_timeout(125)
    assert p.is_visible('.opt-map [data-act=optRoll]:focus'), '游客主动摆机位，应落到能摆的相机'
    assert not edge(p,'.opt-map [data-act=optRoll]:focus')
    assert p.evaluate("!S.guest&&!S.clues.camera&&checkState(S)")
    t.enter('back')
    t.route('seek')


def sorting(p):
    t=desk(p)
    for k in ('source','reprint'):
        t.enter('readCutting',k)
        t.enter('close')
    t.enter('fold')
    t.enter('inqSlide')
    def sheet_in_view():
        assert p.evaluate("""()=>{
            const active=ins.querySelector('.proof-tabs [aria-current=true]').getBoundingClientRect();
            const tags=ins.querySelector('fieldset:not([hidden]) .chain-tags').getBoundingClientRect();
            const frame=dlg.getBoundingClientRect();
            return active.top>=dlg.querySelector('.title').getBoundingClientRect().bottom && tags.bottom<=frame.bottom-12
        }"""), '摆签时需看见在分哪一张，以及最后一排选项'
    sheet_in_view()
    def stamp():
        return p.evaluate('S.tasks.inquiry.press.paths')
    tag=p.locator('[data-act=inqSort][data-val="0:reprint"]')
    # 非当前材料不能被拖放误贴。窄屏保留原有点按路径。
    if p.viewport_size['width']>900:
        tag.drag_to(p.locator('.proof-tabs [data-val="1"]'))
        assert stamp()==['','','']
        tag.drag_to(p.locator('.proof-tabs [aria-current=true]'))
        assert stamp()==['reprint','',''], '纸签应能直接贴在当前剪报页签'
    else:
        tag.tap()
    sheet_in_view()
    t.enter('close')
    status=p.inner_text('#proofMatch')
    assert '1/3' in status and '在看售票屏幕' in status,status
    t.enter('fold')
    sheet_in_view()
    if p.viewport_size['width']>900:
        p.locator('[data-act=inqSort][data-val="1:unknown"]').drag_to(p.locator('.inq-sort .chain-cutting:visible'))
        assert stamp()==['reprint','unknown','']
    assert p.evaluate('checkState(S)&&!S.clues.fold')
    t.enter('chainRead','bulletin')
    assert '不计数' in p.inner_text('[data-act=chainPin]')
    saved=stamp()
    t.enter('chainPin')
    assert stamp()==saved
    t.enter('chainPin')
    assert '不计数' in p.inner_text('[data-act=chainPin]') and stamp()==saved


def unheld(p):
    # 直接读进这条消息，不代表已经看过会员号。
    t=Player(p)
    arrive(p,'relay')
    for key in ('claim-1','errata'):
        p.evaluate("k=>{if(!hasRead('relay'))S.visited.push('relay');go(k)}",key)
        t.route('claim' if key=='claim-1' else key)
        link='#r-'+key+' .rack [data-go=relay]'
        assert p.is_visible(link) and not p.evaluate('!!S.clues.memberSlip')
        assert p.inner_text(link).strip()=='回代转单 ↗',p.inner_text(link)
        t.key(link,'Enter')
        t.route('relay')
        assert p.evaluate('!S.clues.memberSlip&&!S.clues.number&&checkState(S)')


def fragment(p):
    t=desk(p)
    p.evaluate("S.clues.path=true;S.river.flags.returnedPhoto=true;go('seek');go('copies')")
    t.enter('readCutting','source')
    t.enter('close')
    # 曾在 13 楼跳站，之后回首楼继续翻纸。两个来处都有意义。
    p.evaluate("""()=>{here().all=true;refresh();saveLastFloor(document.getElementById('r-copies-note'))}""")
    assert p.evaluate("S.lastFloor.anchor==='copies-note' && checkState(S)")
    visit(t,'pktTin')
    visit(t,'trnAsk')
    assert '13 楼' in p.get_attribute('#status [data-act=last]','title')
    assert p.is_visible('#deskReturn')
    t.key('#deskReturn','Enter')
    t.route('copies')
    assert p.is_visible('.paper-turn[data-val=reprint]:focus')
    assert not edge(p,'.paper-turn[data-val=reprint]')
    assert p.evaluate("hasRead('source')&&!hasRead('reprint')&&!S.clues.fold")
    t.enter('last')
    assert p.is_visible('#r-copies-note')
    assert p.evaluate("here().anchor==='copies-note'&&checkState(S)")


def view(p):
    t=Player(p)
    arrive(p,'l62')
    p.evaluate("""()=>{S.clues.camera=true;S.river.flags.lensVia='photo';
      S.tasks.stl={frame:'in',seen:3,bits:7,order:'210',count:8,owner:2,error:'',done:true};refresh()}""")
    t.cmd('optFlip')
    p.locator('[data-w=comparePrint]').click()
    assert '旧照' in p.inner_text('.rvPickLabel')
    assert p.evaluate("Q.printPicks().held==='1'&&!S.clues.l62&&checkState(S)")
    t.enter('close')
    p.evaluate("S.river.flags.lensVia='prior';refresh()")
    p.locator('[data-w=comparePrint]').click()
    assert '旧照' not in p.inner_text('.rvPickLabel')


if __name__=='__main__':
    failed=[]
    with browser_pool():
        for name in (sys.argv[1:] or ['rule','visitor','fragment','view','slip','typeset','camera','sorting','unheld']):
            sizes=[(390,844),(1366,768)]
            if name=='sorting':sizes.append((320,675))
            for w,h in sizes:
                with game(w,h,story=True,reduced_motion='reduce',is_mobile=w<500,has_touch=w<500) as p:
                    p.set_default_timeout(4200)
                    try:
                        globals()[name](p)
                        print('ok',name,w,flush=True)
                    except Exception as e:
                        import traceback
                        traceback.print_exc()
                        failed.append((name,w,str(e)[:112]))
                        print('failed',failed[-1],flush=True)
    assert not failed,failed
