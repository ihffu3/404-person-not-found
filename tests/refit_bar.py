"""窄屏与最大化共用一条桌面栏。验证直接入口、焦点及切窗，不使用玩家存档。"""
from play import game,Player,browser_pool

def inspect_bar(p):
    return p.evaluate("""()=>{
        const tray=document.querySelector('#tray'),bar=document.querySelector('#status');
        const rect=tray.getBoundingClientRect(),nodes=[...tray.querySelectorAll('button')].filter(b=>b.getClientRects().length);
        const clock=tray.querySelector('#clock');
        const checked=clock.getClientRects().length?[...nodes,clock]:nodes;
        const bad=checked.filter(node=>{
            const r=node.getBoundingClientRect();
            const x=r.x+r.width/2,y=r.y+r.height/2;
            if(checked.some(other=>{
                if(other===node)return false;
                const b=other.getBoundingClientRect();
                return Math.min(r.right,b.right)-Math.max(r.left,b.left)>.5;
            }))return true;
            // 按钮盒子可以完全在屏内，里面的“开始”、日期等却折成两行。
            if(node.scrollHeight>node.clientHeight+1||node.scrollWidth>node.clientWidth+1)return true;
            if(node.id==='taskDock'){
                const next=node.lastElementChild,b=next.getBoundingClientRect();
                if(next.getClientRects().length&&(b.left<r.left||b.right>r.right))return true;
            }
            return r.width<24||r.height<24||r.left<0||r.right>innerWidth+.6||r.bottom>innerHeight+.6||
                !node.contains(document.elementFromPoint(x,y))||r.top<rect.top
        });
        return [tray.contains(bar),tray.scrollWidth-tray.clientWidth,
         bad.map(n=>[n.id||n.dataset.act,n.getBoundingClientRect().width]),nodes.map(n=>n.id||n.dataset.act)]
    }""")

def desktop(p):
    t=Player(p)
    def verify():
        inside,over,bad,ids=inspect_bar(p)
        assert inside and over<2 and not bad,(p.viewport_size,over,bad,ids)
        assert p.locator("#taskDock").bounding_box()["width"]>=56
        for key in ('start','taskDock','logKey','light','soundKey','folder'):
            assert key in ids,(key,ids)
    t.submit_photo()
    for w,h in [(390,844),(320,568),(375,670),(844,390),(600,730),(760,480),(875,650)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_timeout(120)
        assert not p.is_visible('#memo') and p.is_visible('#logKey')
        verify()
        t.cmd('notebook');t.cmd('close')
        t.cmd('settings',area='#tray ');t.cmd('close')
        t.cmd('folder',area='#status ');t.cmd('close')
        t.cmd('start');assert p.is_visible('#drawer');t.cmd('start',area='#tray ')
    p.set_viewport_size(dict(width=1366,height=768))
    p.wait_for_timeout(120)
    assert p.is_visible('#memo') and not p.is_visible('#taskDock')
    t.cmd('wide');verify()
    t.cmd('hide',area='#tray ')
    assert p.is_visible('#task') and not p.is_visible('#status')
    t.cmd('hide',area='#tray ');verify()
    t.cmd('wide');assert p.is_visible('#memo')
    t.cmd('settings',area='#tray ');t.cmd('size',2);t.cmd('close')
    p.set_viewport_size(dict(width=320,height=675))
    p.wait_for_timeout(120)
    verify()
    t.click('#taskDock');t.click('#taskDock');t.route('quote')
    t.cmd('notebook');t.cmd('foldNote')
    assert not p.is_visible('#taskDock')
    t.cmd('notebook');t.cmd('foldNote')
    verify()
    t.url('nav.qc/correction');t.cmd('guestSearch')
    assert not p.is_visible('#taskDock') and not p.is_visible('#logKey')
    t.cmd('exitGuest');verify()

def key_order(p):
    # 真实 Tab 路径应与底栏的视觉顺序一致，窄屏图标也需要焦点环。
    p.locator('#tray [data-act=start]').focus()
    shown=p.locator('#tray button:visible:enabled').count()
    previous=-1
    for i in range(shown):
        if i:p.keyboard.press('Tab')
        key,left,visible=p.evaluate("""()=>{
          const node=document.activeElement,r=node.getBoundingClientRect(),s=getComputedStyle(node);
          return [node.id||node.dataset.act,r.left,!!node.closest('#tray')&&node.matches(':focus-visible')
            &&s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>=2&&node.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))]
        }""")
        assert visible and left>previous,(p.viewport_size,i,key,left,previous)
        previous=left

def long_task(p):
    """只留疑问、白鹭入相册、未完数与静音同时出现。"""
    t=Player(p)
    t.submit_photo()
    t.cmd('notebook');t.cmd('jobStyle','ask');t.cmd('close')
    t.url('archive.qc/pcdPair')
    t.enter('pcdMove',-1);t.enter('pcdMove',-1);t.enter('pcdSnap')
    assert p.is_visible('#giftKey') and p.is_visible('#jobBadge')
    t.cmd('settings',area='#tray ');t.cmd('size',2)
    if not p.evaluate('S.sound.all'):t.cmd('mute')
    t.cmd('close')
    assert p.evaluate('S.size===2&&S.sound.all&&S.story.questionsOnly')
    assert not inspect_bar(p)[0] and not inspect_bar(p)[2]
    t.cmd('wide')
    def verify(w,h):
        p.set_viewport_size(dict(width=w,height=h))
        # Edge 在系统缩放下会将视口取整。等待媒体查询更新后读实际宽度。
        measured=p.evaluate('()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(innerWidth))))')
        assert abs(measured-w)<=1,(w,measured)
        inside,over,bad,ids=inspect_bar(p)
        assert inside and over<2 and not bad,(w,h,over,bad,ids)
        for key in ('start','taskDock','giftKey','folder','logKey','light','mailKey','soundKey'):
            assert key in ids,(w,key,ids)
        if w>850:assert 'rvHome' in ids and p.is_visible('#time')
        if w>1170:assert 'task' in ids and p.is_visible('#clock span')
        assert p.locator('#taskDock').bounding_box()['width']>=56
    verify(1280,720)
    assert '显示方向' in p.inner_text('#taskDock')
    for w in (1920,1440,1366,1171,1170,1024,901,900,851,850,760,706,671,670,621,620,581,580,401,400,390,375,365,341,340,320):
        verify(w,720 if w>670 else 675)
    for w,h in ((320,568),(390,844),(844,390),(1280,720)):
        verify(w,h)
        p.wait_for_timeout(120)
        p.keyboard.press('Tab')
        key_order(p)
    t.key('#giftKey','Enter')
    assert p.is_visible('#popup')
    t.cmd('close')
    t.key('#taskDock','Enter')
    assert not p.evaluate('S.story.questionsOnly')
    verify(1280,720)
    t.key('#task','Enter')
    assert p.is_visible('#task') and not p.is_visible('#status')
    t.key('#task','Enter')
    verify(1280,720)
    t.cmd('wide')
    assert not inspect_bar(p)[0] and not inspect_bar(p)[2]

if __name__=='__main__':
    with browser_pool():
        with game(1280,720,reduced_motion='reduce') as page:long_task(page)
        with game(has_touch=True,reduced_motion='reduce') as page:desktop(page)
    print('single tray and orientation changes PASS')
