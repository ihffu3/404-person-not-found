"""便签只跟随玩家已取得的材料，两个委托并行，不替玩家交卷。"""
from play import game, Player

def notebook():
    with game() as p:
        t=Player(p)
        t.cmd('moveTicket','R')
        t.submit_photo()
        body=p.inner_text('#memo')
        assert '核对停航当天的照片' in body and '十五年前' not in body,body
        assert '红票' not in p.inner_text('#memo') and not p.get_attribute('#stamp','title')
        p.evaluate("S.clues.path=true;go('ledger')")
        assert p.evaluate('publicLead()')=='deliverPhoto'
        t.world('returnPhoto')
        assert p.evaluate('publicLead()')=='find'
        p.evaluate("go('seek')")
        assert p.evaluate('publicLead()')=='spread'
        assert p.evaluate('personalLead()')=='renew'
        assert p.is_visible('#also')
        t.cmd('only')
        t.link('missing')
        assert not p.is_visible('#memo')
        t.cmd('back')
        assert p.evaluate('here().only')
        assert p.evaluate("personalLead()==='relay'&&publicLead()==='spread'")
        p.evaluate("go('relay')")
        assert '原楼' in p.evaluate("taskNote(stage()).label")
        p.evaluate("Object.assign(S.clues,{consent:true,l62:true,catalog:true,sync:true});go('deck')")
        assert p.evaluate("stage()==='terms' && publicLead()==='spread'")
        assert '七秒' not in p.inner_text('#memo')
        p.evaluate("S.clues.terms=true; refresh()")
        assert p.evaluate("stage()==='cut'")
        p.evaluate("S.track.offset=37;S.track.head=52;S.track.saved={start:49,end:56,offset:37};S.clues.cut=true;refresh()")
        assert p.evaluate("stage()==='spread'")
        assert p.is_visible('#also')
        t.cmd('foldNote')
        assert not p.is_visible('#memo')
        p.reload()
        assert not p.is_visible('#memo')
        t.cmd('foldNote')
        assert p.is_visible('#memo')

def side():
    with game() as p:
        t=Player(p)
        p.evaluate("go('stool')")
        assert not p.is_visible('#jobList .job-link')
        t.cmd('watchStory','stl')
        assert p.is_visible('#jobList .job-link')
        t.cmd('notebook')
        t.cmd('pauseStory','stl')
        t.cmd('close')
        assert not p.is_visible('#jobList .job-link')
        p.reload()
        assert not p.is_visible('#jobList .job-link')
        t.cmd('watchStory','stl')
        assert p.is_visible('#jobList .job-link')

def context_clues():
    with game() as p:
        t=Player(p)
        t.cmd('notebook')
        t.cmd('jobStyle','route')
        t.cmd('close')
        t.submit_photo()
        assert not p.evaluate("S.story.questionsOnly"),'收件后覆盖了用户主动选择的提示方式'
        t.cmd('jobStyle','ask')
        p.evaluate("S.clues.path=true;go('ledger')")
        t.world('returnPhoto')
        assert '还找' not in p.inner_text('#memo') and '失踪' in p.inner_text('#memo')
        assert p.is_visible('#rvFact')
        t.click('#clip')
        assert not p.is_visible('#rvFact')
        t.cmd('jobStyle','ask')
        assert p.is_visible('#rvFact')
        t.url('dv.qc/show')
        assert '还找' not in p.inner_text('#memo')
        t.link('seek')
        assert '还找' not in p.inner_text('#memo')
        t.cmd('only')
        assert '还找' in p.inner_text('#memo')
        t.url('bbs.qc/copies')
        assert '少一个字' not in p.inner_text('#memo')
        t.cmd('foldNote')
        p.set_viewport_size(dict(width=390,height=844))
        assert not p.is_visible('#memo') and not p.is_visible('#taskDock')
        t.cmd('notebook')
        t.cmd('foldNote')
        assert not p.is_visible('#popup') and p.is_visible('#taskDock')
        t.url('bbs.qc/stool');t.cmd('star')
        assert not p.is_visible('#jobList .job-link')
        t.cmd('notebook');t.cmd('watchStory','stl')
        assert '收摊以后' in p.inner_text('#inside')

if __name__=='__main__':
    notebook()
    side()
    context_clues()
    print('notebook + optional story tracking PASS')
