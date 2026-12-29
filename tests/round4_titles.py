"""两张原件、七格印样与自愿整理的四版题签。"""
import sys
from play import wait_read, Player, browser_pool, game
from refit_parcel import view,visit


def match(t,origin='sub',unfold=False,read=()):
    p=t.p
    view(p,at='seek')
    for item in read:
        visit(p,item)
    visit(p,origin)
    if unfold:
        t.key(f'details[data-expand={origin}] > summary','Enter')
        wait_read(p,'S.story.sawFullTitle===true')
    t.cmd('original',origin)
    t.evidence(origin,'seek')
    assert t.active(origin)
    assert '少了哪一个' in p.inner_text('#inside'), '核完原件应把问题交给七格校样'
    assert not p.locator('#inside .inq-line,#inside .inq-tags').count()
    assert all(s not in p.inner_text('#inside') for s in ['06:30','08:25','迁站借'])
    assert ('找拍黄雨衣的姑娘' in p.inner_text('#inside'))==unfold
    assert '题签' not in p.text_content('#memo .job-papers')
    assert len(p.locator('#inside .primary:visible').all())==1
    assert '带去七格校样' in p.inner_text('#inside .primary')
    assert p.evaluate('checkState(S) && !Q.titleTimelineDone()')


def print_and_read(t,origin='sub',read=()):
    p=t.p
    lift=origin=='print'
    match(t,origin,lift,read)
    t.enter('inqSkipTime')
    t.route('proof')
    if lift:t.cmd('erase',1)
    else:
        t.world('slug:1')
        t.world('gap:1')
    t.world('impress')
    assert p.is_visible('.rvStamped') and t.active('proof')
    assert not p.is_visible('#popup') and not p.evaluate('Q.titleTimelineDone()')
    for item in ['source','reprint']:
        if item in read:continue
        if p.evaluate('here().id')=='proof':
            assert not p.locator('.rvTypeFoot [data-act=titleTimeline]').count()
            t.link(item,'.rvTypeFoot ')
        else:t.link(item)
        t.route(item)
    assert p.is_visible('#paper [data-act=titleTimeline]')
    t.cmd('titleTimeline')
    assert p.is_visible('[data-step=time]')
    assert not p.locator('#memo .job-papers [data-act=titleTimeline]').count()
    t.cmd('inqOrder',origin)
    assert '1/4' in p.inner_text('#memo .job-papers')
    t.cmd('inqReset')
    assert not p.locator('#memo .job-papers [data-act=titleTimeline]').count()
    t.cmd('inqSkipTime')
    assert p.evaluate('!Q.titleTimelineDone() && checkState(S)')
    assert '四版题名怎么变的' in p.inner_text('.rvTypeFoot')
    t.cmd('titleTimeline')
    for item in (origin,'source','reprint','seek'):t.enter('inqOrder',item)
    t.enter('inqCheck')
    p.reload()
    assert p.evaluate('Q.titleTimelineDone() && checkState(S)')
    assert p.is_visible('.rvProofTrail summary') and not p.locator('.rvTypeFoot [data-act=titleTimeline]').count()


def early(t):
    p=t.p
    match(t)
    t.cmd('titleTimeline')
    assert p.is_visible('[data-step=time]')
    assert not p.evaluate("hasRead('source') || hasRead('reprint')")
    t.cmd('inqOrder','sub')
    t.cmd('close')
    p.reload()
    t.cmd('titleTimeline',area='#memo ')
    assert p.locator('[data-act=inqOrder][aria-pressed=true]').count()==1
    assert p.evaluate('checkState(S)')
    t.cmd('inqSkipTime')
    t.route('proof')
    assert not t.active('proof')
    assert p.is_visible('.rvTypeFoot [data-act=titleTimeline]')


def desk(t):
    p=t.p
    view(p,at='seek')
    p.evaluate('S.clues.path=true;S.river.flags.returnedPhoto=true;S.story.lastDesk="press"')
    visit(p,'sub')
    t.cmd('original','sub')
    t.evidence('sub','seek')
    t.cmd('close')
    assert p.evaluate("stage()==='proof'"),p.inner_text('#memo')
    t.link('proof')
    assert p.evaluate("stage()==='proof'")
    for k in ('slug:1','gap:1','impress'):t.world(k)
    assert p.evaluate("stage()==='spread' && taskNote('spread').target==='source'")
    visit(p,'source')
    assert p.evaluate("taskNote('spread').target==='reprint'")
    visit(p,'relay')
    assert p.evaluate("stage()===personalLead()")
    visit(p,'sub')
    assert p.evaluate("stage()===personalLead()")


def legacy(t):
    p=t.p
    view(p,at='seek')
    visit(p,'sub')
    p.evaluate("""()=>{
       S.clues.sub=true;
       S.tasks.inquiry={sub:{open:true,cards:['sub','seek'],points:[],help:0,
          paths:['','',''],line:['sub','source','reprint','seek']}};
       go('proof'); persist()
    }""")
    p.reload()
    assert p.evaluate('Q.titleTimelineDone() && checkState(S)')
    assert '已核对' in p.inner_text('.rvProofTrail')
    assert not p.locator('[data-act=titleTimeline]').count()


if __name__=='__main__':
    cases={'sub':lambda t:print_and_read(t),'print':lambda t:print_and_read(t,'print',('source',)),
           'reverse':lambda t:print_and_read(t,'sub',('reprint',)),
           'both':lambda t:print_and_read(t,'print',('reprint','source')),
           'early':early,'legacy':legacy,'desk':desk}
    with browser_pool():
        for name in sys.argv[1:] or cases:
            with game(story=True, reduced_motion='reduce') as p:
                cases[name](Player(p))
                print('titles',name,'OK')
