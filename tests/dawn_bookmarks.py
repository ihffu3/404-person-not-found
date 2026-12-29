"""中断后能从便签或任务本续上，已填写的内容原样保留。"""
import sys
from play import Player, browser_pool, game
from refit_parcel import view, visit, signature


def titles(t,small=False):
    p=t.p
    view(p,size=2 if small else 1,at='seek')
    assert not p.locator('.job-papers button').count()
    visit(p,'sub')
    t.cmd('original','sub')
    t.evidence('sub','seek')
    assert not p.locator('.job-papers [data-act=titleTimeline]').count()
    t.cmd('titleTimeline')
    t.cmd('inqOrder','sub')
    t.cmd('inqOrder','source')
    assert '题签 2/4' in p.inner_text('#memo .job-papers')
    t.click('.inq-reading summary')
    t.link('source','#inside ')
    visit(p,'ledger')
    visit(p,'stool')
    p.reload()
    t.route('stool')
    if small:
        t.click('#logKey')
        note='#inside .job-papers'
    else:note='#memo .job-papers'
    assert '题签 2/4' in p.inner_text(note)
    t.key(note+' [data-act=titleTimeline]','Enter')
    assert p.evaluate("S.tasks.inquiry.sub.line.join()==='sub,source'")
    assert p.is_visible('.inq[data-step=time]')
    t.enter('inqOrder','reprint')
    t.enter('inqOrder','seek')
    t.enter('inqCheck')
    if p.is_visible('#popup'):t.enter('close')
    visit(p,'stool')
    assert p.evaluate('Q.titleTimelineDone() && checkState(S)')
    assert not p.locator('.job-papers [data-act=titleTimeline]').count()


def envelope(t):
    p=t.p
    view(p)
    signature(p,'errata',False)
    p.evaluate("""()=>{
      Object.assign(S.river.flags,{yearA:2016,yearB:2017,crossYears:true,renewed:true});
      Object.assign(S.clues,{only:true,sub:true,l62:true});
      go('migrate');go('rules');go('relay')
    }""")
    t.world('ask:prints')
    t.world('attach:title')
    visit(p,'photo')
    p.reload()
    assert '未寄' in p.inner_text('#memo .job-papers')
    t.link('relay','#memo .job-papers ')
    assert p.evaluate("S.story.parcel.question==='prints' && S.story.parcel.title && !canRelay()")
    t.world('attach:errata')
    assert p.evaluate("canRelay()")
    t.cmd('relay')
    assert p.evaluate('received("request") && checkState(S)')
    assert not p.locator('.job-papers [data-go=relay]').count()


def copy(t):
    p=t.p
    view(p,at='topic')
    p.evaluate("""()=>{
       Object.assign(S.clues,{path:true,fold:true,cite:true});
       go('source');go('reprint');go('topic')
    }""")
    for word in ('place','last'):t.cmd('strike',word)
    visit(p,'stool')
    assert '已划 2 处' in p.inner_text('#memo .job-papers')
    t.link('topic','#memo .job-papers ')
    assert p.locator('.pencil-line [aria-pressed=true]').count()==2
    assert p.evaluate("S.story.struck.join()==='place,last' && checkState(S)")
    for word in ('place','last'):t.cmd('strike',word)
    t.proofread()
    t.cmd('caption','edit')
    assert not p.locator('.job-papers [data-go=topic]').count()


def order(t):
    p=t.p
    view(p,at='topic')
    assert '三块五的剪报桌' in p.inner_text('.proof-copy')
    p.evaluate("S.mail=['image','hello'];refresh()")
    assert '37□□' in p.evaluate('letters.image[2]')
    p.evaluate("S.mail.unshift('request','return','slice')")
    assert '37□□' in p.evaluate('letters.image[2]'), '不能改写当时收到的信'
    p.evaluate("S.mail=['image','slice','return','request','hello'];refresh()")
    assert '37□□' not in p.evaluate('letters.image[2]')
    assert '早班' in p.evaluate('letters.image[2]')
    assert '三块五的剪报桌' in p.evaluate("loosePage('image')")


def nearby(t):
    from walk import crab
    p=t.p
    assert not p.is_visible('.job-nearby')
    crab(t)
    assert p.is_visible('.job-nearby') and not p.evaluate("hasRead('atlas')")
    t.key('.job-nearby','Enter')
    t.route('atlas')
    t.cmd('back')
    assert not p.locator('.job-nearby').count()
    assert p.evaluate('checkState(S)')


def mini(t):titles(t,True)


if __name__=='__main__':
    with browser_pool():
        for name in sys.argv[1:] or ('order','titles','envelope','copy','mini','nearby'):
            with game(390 if name=='mini' else 1366,805,reduced_motion='reduce') as p:
                globals()[name](Player(p))
            print('PASS',name,flush=True)
