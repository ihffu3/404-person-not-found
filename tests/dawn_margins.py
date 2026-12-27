"""终校纸夹只读取做过的事。换夹片不会替人选结局，也不会把私件抄进游客版。"""
from play import OUT, game, Player, browser_pool
from projection import simple
from refit_ending import public_text
from refit_parcel import w
import json, sys


def fixture(p):
    t=Player(p)
    simple(t)
    assert p.locator('.rvComposing').is_visible()
    assert not p.locator('.rvClipButton').count()
    p.evaluate("""()=>{
     Object.assign(QCWorld.flags(),{lightBoat:78*432+214,lightTicket:140*432+234,
      lightCoat:104*432+341,lightLast:'lightTicket',lightStools:501,
      typeMethod:'lift',typeWear:true,chainWire:true,chainOriginal:true,chainScreen:true,
      chainBulletin:true,idNameHole:2,idCatHole:3,frameLatch:true,frameKnock:true,frameReply:true});
     refresh();
    }""")
    assert p.evaluate('checkState(S)')
    assert p.locator('.rvClipButton').count()==2
    assert p.locator('.rvStrip[aria-pressed=true]').count()==0
    return t


def inspect_clip(t, group, chosen, count):
    p=t.p
    w(p,'reviewNotes:'+group,'key')
    assert p.locator('.rvMemos').is_visible()
    assert p.locator('.rvMemos canvas').count()==1
    tabs=p.locator('.rvMemoTabs button')
    assert tabs.count()>=count
    assert not p.locator('[data-w="turnNote:lightStools"]').count()
    pics=set()
    for btn in tabs.all():
        value=btn.get_attribute('data-w')
        btn.press('Enter')
        assert p.locator('.rvMemoTabs [aria-pressed=true]').get_attribute('data-w')==value
        assert not p.evaluate('S.story.public||S.story.envelope||!!S.ending')
        pics.add(p.locator('.rvMemos canvas').evaluate('c=>c.toDataURL()'))
        assert p.evaluate("""()=>[dlg,...ins.querySelectorAll('.rvMemos,.rvMemoTabs,.rvMemos button')].every(el=>el.scrollWidth<=el.clientWidth+1)""")
    assert len(pics)>=count-1
    w(p,'turnNote:'+chosen)
    w(p,'useNote','key')
    assert p.locator('#popup').is_hidden()
    assert p.evaluate('document.activeElement.classList.contains("rvClipButton")')
    assert p.evaluate('checkState(S)')


def work(p):
    t=fixture(p)
    inspect_clip(t,'public','screen',5)
    inspect_clip(t,'envelope','frame',3)
    t.cmd('public','c')
    t.cmd('edSample')
    public_text(p.inner_text('#inside'),'cs')
    t.cmd('close')
    t.cmd('envelope','s')
    assert p.evaluate('QCWorld.flags().pressMargin==="screen" && QCWorld.flags().mailMargin==="frame"')
    t.cmd('preview')
    public_text(p.inner_text('.publicSample'),'cs')
    assert '售票屏' in p.inner_text('.rvSamples .ed-cost:first-of-type')
    assert '凳脚' in p.locator('.ed-cost').last.inner_text()
    assert '0.7' not in p.inner_text('.publicSample')
    t.cmd('close')
    p.reload()
    assert p.evaluate('S.story.public+S.story.envelope==="cs"')
    w(p,'reviewNotes:public')
    w(p,'turnNote:lightTicket')
    w(p,'useNote')
    assert p.evaluate('S.story.public+S.story.envelope==="cs"')
    t.cmd('public','x')
    t.cmd('envelope','h')
    t.cmd('preview')
    public_text(p.inner_text('.publicSample'),'xh')
    assert '红票' in p.locator('.ed-cost').first.inner_text()
    assert '凳脚' in p.locator('.ed-cost').last.inner_text()
    t.cmd('close')
    t.cmd('clearDraft')
    assert p.locator('.rvStrip[aria-pressed=true]').count()==0
    p.evaluate("""()=>{
      QCWorld.act('useNote');
      Object.assign(QCWorld.flags(),{pressMargin:'<img>',mailMargin:'screen',
        lightTicket:-1,frameLatch:false,idCatHole:2,idNameHole:4});
      refresh()
    }""")
    assert not p.locator('[data-w="reviewNotes:envelope"]').count()
    assert '<img>' not in p.inner_text('.rvComposing')
    w(p,'reviewNotes:public')
    assert not p.locator('[data-w="turnNote:lightTicket"]').count()
    t.cmd('close')
    assert not p.evaluate('S.story.public||S.story.envelope||!!S.ending')


def small(p):
    t=fixture(p)
    p.evaluate('S.size=2;refresh()')
    for group in ('public','envelope'):
        w(p,'reviewNotes:'+group)
        assert p.evaluate("()=>dlg.scrollWidth-dlg.clientWidth<=1")
        t.cmd('close')
    assert p.evaluate("()=>[paper,...paper.querySelectorAll('.rvLeaf,.rvLeaf header,.rvComposing button')].every(b=>b.scrollWidth<=b.clientWidth+1)")
    t.cmd('public','x')
    t.cmd('envelope','h')
    t.cmd('preview')
    assert p.evaluate("()=>dlg.scrollWidth<=dlg.clientWidth+1")
    public_text(p.inner_text('.publicSample'),'xh')
    t.cmd('close')
    assert p.evaluate('checkState(S)')


def from_town(p):
    t=Player(p)
    simple(t)
    tasks=json.loads((OUT/'longQA_combined.json').read_bytes())['desk']['tasks']
    pairs={'public':['stl','race','impr'],'envelope':['drf','pony']}
    assert p.locator('.rvClipButton').count()==0
    p.evaluate("""t=>{Object.assign(S.tasks,t); refresh()}""",
               {k:tasks[k] for keys in pairs.values() for k in keys})
    assert p.evaluate('checkState(S)')
    assert p.locator('.rvClipButton').count()==2
    pics=set()
    for group,keys in pairs.items():
        w(p,'reviewNotes:'+group)
        for key in keys:
            w(p,'turnNote:'+key,'key')
            assert p.locator('.rvMemos').get_attribute('data-key')==key
            pics.add(p.locator('.rvMemos canvas').evaluate('c=>c.toDataURL()'))
        w(p,'useNote')
    assert len(pics)==5
    p.reload()
    assert p.evaluate("QCWorld.flags().pressMargin==='impr' && QCWorld.flags().mailMargin==='pony'")
    assert not p.evaluate('S.story.public||S.story.envelope||!!S.ending')
    for code in ['cs','xh']:
        t.cmd('public',code[0])
        t.cmd('envelope',code[1])
        t.cmd('preview')
        public_text(p.inner_text('.publicSample'),code)
        assert '花窗' in p.locator('.ed-cost').first.inner_text()
        assert '棋' in p.locator('.ed-cost').last.inner_text()
        assert all(s not in p.inner_text('.publicSample') for s in ['花窗','棋局','慢半手'])
        t.cmd('close')
        t.cmd('clearDraft')
    p.evaluate("S.tasks.impr={}; S.tasks.pony={}; refresh()")
    for group,key in [('public','impr'),('envelope','pony')]:
        w(p,'reviewNotes:'+group)
        assert not p.locator('[data-w="turnNote:'+key+'"]').count()
        t.cmd('close')


if __name__=='__main__':
    with browser_pool():
        for case in sys.argv[1:] or ['desk','phone','big']:
            width,height={'--combined':(390,844),'desk':(1366,768),'phone':(390,844),'big':(320,675)}[case]
            with game(width,height,has_touch=width<600,is_mobile=width<600,reduced_motion='reduce') as p:
                p.set_default_timeout(6500)
                (from_town if case=='--combined' else small if case=='big' else work)(p)
                print('margins',case,'PASS',flush=True)
