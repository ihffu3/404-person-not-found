"""盲玩走出的岔路。检查回到哪一张纸、当前能看到什么、操作是否有响应。"""
import sys

from play import game, Player, browser_pool
from dawn_reader import pair
from refit_parcel import view, visit
from refit_tape import enter_page, seam, assert_closed


def cross_reference(t, origin='sub'):
    p=t.p
    view(p, at='seek')
    visit(p, origin)
    t.cmd('original',origin)
    t.evidence(origin,'seek')
    t.cmd('titleTimeline')
    t.cmd('inqOrder',origin)
    t.click('.inq-reading summary')
    t.link('source','#inside ')
    t.link('reprint')
    t.link('copies')
    p.reload()
    t.group_press()
    t.link('topic')
    assert '七楼' in p.inner_text('.proof-incoming')
    assert '题名' in p.inner_text('#status [data-act=last]')
    p.reload()
    t.enter('last')
    assert p.locator('.inq[data-step=time]').get_attribute('data-file')==origin
    assert p.evaluate('k=>String(S.tasks.inquiry[k].line)===k', origin)
    for part in ('source','reprint','seek'):
        t.cmd('inqOrder',part)
    t.cmd('inqCheck')
    assert p.evaluate('Q.titleTimelineDone() && checkState(S)')
    assert '题名' not in p.inner_text('#status [data-act=last]')


def signatures(t):
    p=t.p
    view(p,at='relay')
    pair(t)
    assert '投信' not in p.inner_text('#inside') and '信箱' not in p.inner_text('#inside h2')
    assert p.is_visible('.rvRegistry [data-go=missing]')
    p.drag_and_drop('#rvRolling .rvPunch','.rvReader>.rvRegistry .rvPunch')
    assert t.active('number') and not t.active('only')
    t.route('relay')
    t.click('.parcel-open [data-go=seek]')
    t.route('seek')
    assert p.evaluate("here().only && S.clues.only")
    assert p.locator('.qr-years summary').count()==15
    t.link('missing','.rvYearsLead ')
    assert '此人不存在' in p.inner_text('#paper')
    t.cmd('back')
    assert p.evaluate("here().only && checkState(S)")


def editor_letter(t):
    p=t.p
    view(p,at='relay')
    pair(t,'errata')
    t.world('idPress')
    p.evaluate("""()=>{
        Object.assign(S.river.flags,{yearA:2016,yearB:2017,crossYears:true,renewed:true});
        Object.assign(S.clues,{only:true,sub:true});
        go('migrate');go('rules');go('proof')
    }""")
    assert 'L62' not in p.inner_text('#also')
    visit(p,'relay')
    assert '照相丁' in p.inner_text('.parcel-open')
    t.link('l62','.parcel-open ')
    t.cmd('optFlip')
    p.evaluate("""()=>{
        Object.assign(S.river.flags,{got_lens:true,turned:true});
        Q.confirmLens('frame');refresh()
    }""")
    assert '背签' in p.inner_text('#prompt')
    assert '窗扣呢' not in p.inner_text('#memo')
    t.world('comparePrint')
    assert p.locator('#inside [data-w=pressPrint]').is_enabled()
    assert p.evaluate('checkState(S) && !S.clues.l62')


def seam_button(t):
    p=t.p
    for clues,target in [('l62 consent sync','blue'),('sync','seek'),('l62 catalog consent sync','terms'),
                         ('catalog consent sync','l62')]:
        enter_page(t,clues=clues,modern=True,track=seam)
        assert_closed(t)
        assert '缺件' in p.inner_text('[data-act=reelEnd]')
        t.enter('reelEnd')
        t.route(target)
        assert not p.evaluate("S.track.tail || Q.mayRewind(S)")
        t.cmd('back')
        t.route('deck')
        assert_closed(t)


def caption(t, size=1):
    p=t.p
    view(p,size=size,at='topic')
    p.evaluate("""()=>{
        Object.assign(S.clues,{path:true,fold:true,cite:true});
        go('source');go('reprint');go('topic')
    }""")
    def button():
        return p.evaluate("""()=>document.querySelector('[data-act=checkCopy]').getBoundingClientRect().top+paper.scrollTop""")
    start=button()
    assert '北栈渡船停航' in p.inner_text('.proof-review')
    t.cmd('strike','place')
    assert abs(button()-start)<1
    t.cmd('checkCopy')
    assert '原刊' in p.inner_text('#pencilNote')
    t.cmd('strike','place')
    assert abs(button()-start)<1
    t.proofread()
    t.cmd('caption','edit')
    assert p.evaluate("S.story.caption==='edit' && checkState(S)")


def film(t):
    p=t.p
    view(p,at='grtDesk')
    for w,h in [(1366,768),(1280,720),(1440,900),(900,665),(390,844),(320,675)]:
        p.set_viewport_size({'width':w,'height':h})
        size=lambda: p.locator('.grt-screen').first.bounding_box()['width']
        before=size()
        t.world('benchOpen')
        after=size()
        assert after+1>=before,(w,before,after)
        if w>=1280:
            assert after>=before*1.12,(w,before,after)
        assert p.evaluate("paper.scrollWidth<=paper.clientWidth+1")
        t.world('benchClose')


def type_loan(t):
    from dawn_traces import inspect, picture
    from river import tap
    p=t.p
    view(p, at='proof')
    p.evaluate("""()=>{S.clues.proof=true;QCWorld.flags().got_leadType=true}""")
    assert '你借走' not in inspect(p,'press','type')
    tap(p,'resume')
    before=picture(p,'editor')
    p.evaluate("S.mail.push('checked')")
    assert '向晚' in inspect(p,'press','type')
    tap(p,'resume')
    assert picture(p,'editor')!=before
    assert '借条' in inspect(p,'editor','desk')
    tap(p,'lendType')
    assert p.evaluate("QCWorld.flags().lentType")
    assert '看看那枚' in inspect(p,'editor','desk')


def right_note(t, facts=False, small=False):
    p=t.p
    if small:p.set_viewport_size({'width':390,'height':844})
    view(p,at='ledger',size=2)
    p.evaluate("""q=>{
      S.story.questionsOnly=q;S.shot=true;S.side='R';S.river.flags.tools=true;S.river.flags.explore=true;
      Object.assign(S.clues,{compared:true,pair:true});
      for(const k of ['photo','quote','ledger']) if(!S.visited.includes(k))S.visited.push(k);
      go(q?'quote':'ledger');
      paper.scrollTop=0;
    }""",facts)
    def located(sel):
        assert p.locator(sel).evaluate("""el=>{
           const a=el.getBoundingClientRect(),b=paper.getBoundingClientRect();
           return document.activeElement===el&&el.classList.contains('task-located')&&
            a.bottom<=b.bottom+1&&a.top>=b.top-1
        }"""),sel
    if facts:
        assert '对照' in p.inner_text('#rvFact')
        depth=p.evaluate('tab().stack.length')
        t.click('#rvFact')
        t.route('quote')
        located('.ticketSources [data-act=compare]')
        assert p.evaluate('tab().stack.length')==depth
    else:
        p.evaluate("go('stool'); paper.scrollTop=117")
        t.click('#taskDock' if small else '#clip')
        t.route('ledger')
        located('[data-w=replacement]')
        t.cmd('back')
        t.route('stool')
        assert abs(p.evaluate('paper.scrollTop')-117)<2
        if not small:
            t.enter('notebook')
            t.click('.duty-current [data-go=ledger]')
            t.route('ledger')
            located('[data-w=replacement]')
    assert p.evaluate("checkState(S)&&!S.clues.path&&!S.river.flags.replacement")


if __name__=='__main__':
    cases={'title':cross_reference, 'bill':lambda t:cross_reference(t,'print'),
           'cards':signatures, 'letter':editor_letter, 'seam':seam_button,
           'caption':caption, 'big':lambda t:caption(t,2), 'film':film, 'loan':type_loan,
           'task':right_note,'task_phone':lambda t:right_note(t,small=True), 'fact':lambda t:right_note(t,facts=True)}
    with browser_pool():
        for key in sys.argv[1:] or cases:
            dims=(320,675) if key=='big' else (1366,768)
            with game(*dims, story=True,reduced_motion='reduce') as page:
                cases[key](Player(page))
                print(key,'PASS',flush=True)
