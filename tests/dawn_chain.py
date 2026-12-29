"""剪报台上的稿源、缺环和别存的纸样。每例都在新的离线 Edge 上下文里执行。"""
import sys
from play import Player, browser_pool, game


def visit(t, name):
    t.p.evaluate('id=>go(id)', name)
    t.route(name)


def open_table(t):
    p = t.p
    visit(t, 'copies')
    assert not p.locator('.chain-map, [data-act=chainTrace], [data-act=chainRead]').count()
    t.link('source', '.proof-spread ')
    t.link('reprint', '.proof-source ')
    t.link('copies', '.proof-source ')
    t.enter('ringSource', 'reprint')
    assert not p.locator('[data-act=chainTrace],.chain-slot').count()
    t.enter('inqSlide')
    assert p.is_visible('.chain-slot'), '对印后应有可接住报签的空栏'


def fit(p, area='#inside'):
    bad = p.locator(area).evaluate("""root=>[root,...root.querySelectorAll(
      'button,fieldset,.chain-map,.chain-cutting,.chain-receipt,.chain-slot,.proof-tabs,.proof-pair'
    )].filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+2).map(el=>[
      el.className,el.innerText.slice(0,20),el.clientWidth,el.scrollWidth])""")
    assert not bad, bad
    assert p.evaluate('checkState(S)')


def saved(p):
    return p.evaluate('S.tasks.inquiry.press.paths')


def marks(p):
    return p.evaluate("Object.keys(S.river.flags).filter(x=>x.startsWith('chain')&&S.river.flags[x]).sort()")


def quote(p, key):
    assert p.locator('.chain-quote:visible').filter(has_text=p.evaluate('id=>R[id].text', key)).count() == 1


def single_line(p, selector, term):
    assert p.locator(selector).evaluate("""(el,term)=>{
        const node=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
        let text;
        while(text=node.nextNode()){
            const i=text.data.indexOf(term);
            if(i<0)continue;
            const range=document.createRange(); range.setStart(text,i); range.setEnd(text,i+term.length);
            return range.getClientRects().length===1
        }
    }""",term), '断行的词组 '+term


def trace(t):
    p = t.p
    open_table(t)
    assert not marks(p)
    quote(p, 'copies-1')
    assert not p.is_visible('[data-val=original][data-act=chainTrace]')
    t.enter('chainTrace', 'wire')
    assert marks(p) == ['chainWire']
    assert '08:25' in p.inner_text('.chain-receipt:visible')
    t.enter('chainTrace', 'original')
    receipt = p.inner_text('.chain-receipt:visible')
    assert all(x in receipt for x in ['向晚','值班编辑','06:30','B4-0816-07'])
    assert marks(p) == ['chainOriginal','chainWire']
    assert saved(p) == ['','','']
    t.enter('chainTrace', 'back')
    assert '08:25' in p.inner_text('.chain-receipt:visible')
    t.enter('inqSort', '0:reprint')
    quote(p, 'copies-2')
    t.enter('chainTrace', 'screen')
    assert marks(p) == ['chainOriginal','chainScreen','chainWire']
    assert '08:25' not in p.inner_text('.chain-receipt:visible')
    assert saved(p) == ['reprint','','']
    t.link('source', '.inq-sort ')
    t.route('source')
    visit(t, 'copies')
    p.reload()
    t.enter('fold')
    assert '06:30' in p.inner_text('.chain-receipt:visible')
    assert saved(p) == ['reprint','','']
    assert not p.evaluate("""()=>{
        const copy=structuredClone(S);
        copy.tasks.inquiry.press.trace='original';
        return checkState(copy)
    }"""), '售票屏不能恢复午讯的稿源链接'
    t.enter('inqSort', '1:unknown')
    quote(p, 'copies-slip')
    t.enter('inqSort', '2:other')
    t.enter('inqStrip', '1')
    t.enter('chainUndo')
    assert saved(p) == ['reprint','','other']
    t.enter('inqSort', '1:unknown')
    t.enter('inqReset')
    assert saved(p) == ['','',''] and not p.is_visible('.chain-receipt')
    assert p.evaluate('checkState(S)')


def rejection(t):
    p = t.p
    open_table(t)
    for value in ['0:source','1:source','2:unknown']:
        t.cmd('inqSort', value)
    for field,reason,correct in [('copies-1','浮桥','0:reprint'),('copies-2','中间','1:reprint'),
                                 ('copies-2','中间','1:unknown'),('copies-slip','一件雨衣','2:other')]:
        t.cmd('inqCheck')
        assert not t.active('fold')
        quote(p,field)
        assert reason in p.inner_text('.inq-sort fieldset:not([hidden]) #inqFeedback')
        assert p.locator('.inq-sort fieldset:visible').evaluate(
            "el=>getComputedStyle(el).backgroundColor==='rgba(0, 0, 0, 0)'"), '错误的归档不能亮绿'
        assert p.locator('.inq-sort [aria-pressed=true]').count() == 3
        t.cmd('inqSort',correct)
    t.cmd('inqCheck')
    assert t.active('fold') and not marks(p)
    assert '同源，上一手不详' in p.inner_text('.chain-map')
    assert p.is_visible('.chain-map .chain-break')
    assert '北门值班簿' not in p.inner_text('.chain-map')
    assert p.locator('.proof-edges [data-go]').count() == 10
    assert not p.is_visible('[data-act=inqSort]')
    fit(p, '#paper')


def archive(t):
    p = t.p
    # 旧档可能没有 inquiry 状态，也没有追过稿源。不替玩家填上任何发现。
    p.evaluate('S.clues.fold=true')
    visit(t,'copies')
    assert not marks(p)
    t.enter('chainRead','noon')
    quote(p,'copies-1')
    t.enter('chainTrace','wire')
    t.enter('chainTrace','original')
    assert '向晚' in p.inner_text('.chain-receipt:visible')
    t.enter('chainRead','screen')
    quote(p,'copies-2')
    t.enter('chainTrace','screen')
    assert 'B4-0816-07' in p.inner_text('.chain-receipt:visible')
    t.enter('chainRead','bulletin')
    quote(p,'copies-5')
    t.enter('chainPin')
    p.reload()
    assert marks(p) == ['chainBulletin','chainOriginal','chainScreen','chainWire']
    assert not p.evaluate('!!S.tasks.inquiry?.press')
    assert '另夹' in p.inner_text('.chain-map')
    t.enter('chainRead','bulletin')
    t.enter('chainPin')
    assert 'chainBulletin' not in marks(p)
    index=p.locator('details.proof-edges:not([open]) > summary')
    if index.count():index.press('Enter')
    assert p.locator('.proof-edges [data-go]:visible').count()==10
    t.link('copies-5','.proof-edges ')
    assert p.is_visible('#r-copies-5')
    fit(p,'#paper')


def drag(t):
    p = t.p
    open_table(t)
    tag = p.locator('[data-act=inqSort][data-val="0:reprint"]')
    slot = p.locator('.chain-slot:visible')
    tag.drag_to(p.locator('.proof-pair'))
    assert saved(p) == ['','','']
    tag.drag_to(slot)
    assert saved(p) == ['reprint','','']
    t.cmd('inqStrip',0)
    assert '港口快讯' in slot.inner_text()
    assert '08:25' in p.inner_text('.proof-tabs [aria-current=true]')
    t.cmd('chainUndo')
    t.cmd('chainTrace','wire')
    p.locator('.chain-head:visible').drag_to(slot)
    assert saved(p) == ['reprint','','']
    t.cmd('chainTrace','screen')
    p.locator('.chain-head:visible').drag_to(slot)
    assert saved(p) == ['reprint','source','']
    t.cmd('inqSort','2:other')
    t.cmd('inqCheck')
    assert '中间' in p.inner_text('#inqFeedback') and not t.active('fold')
    t.cmd('chainRead','bulletin')
    quote(p,'copies-5')
    t.cmd('chainPin')
    assert marks(p) == ['chainBulletin','chainScreen','chainWire']
    t.cmd('inqSort','1:unknown')
    t.cmd('inqCheck')
    assert t.active('fold') and '另夹' in p.inner_text('.chain-map')


def touch(t):
    p = t.p
    open_table(t)
    client = p.context.new_cdp_session(p)

    def move(cancel):
        p.locator('.chain-slot:visible').evaluate("el=>el.scrollIntoView({block:'center'})")
        def middle(selector):
            rect = p.locator(selector).bounding_box()
            return [rect['x']+rect['width']/2,rect['y']+rect['height']/2]
        x,y = middle('[data-act=inqSort][data-val="0:reprint"]')
        u,v = middle('.chain-slot:visible')
        for action,f in [('touchStart',0),('touchMove',.25),('touchMove',1),
                         ('touchCancel' if cancel else 'touchEnd',None)]:
            pts = [] if f is None else [dict(x=x+(u-x)*f,y=y+(v-y)*f)]
            client.send('Input.dispatchTouchEvent',dict(type=action,touchPoints=pts))
        p.wait_for_timeout(75)

    move(True)
    assert saved(p) == ['','','']
    move(False)
    assert saved(p) == ['reprint','','']
    p.locator('[data-act=inqSort][data-val="1:unknown"]').tap()
    assert saved(p) == ['reprint','unknown','']
    fit(p)


def isolation(t):
    p = t.p
    open_table(t)
    t.cmd('chainRead','bulletin')
    # 复用弹窗旧节点，模拟读档、练习或切换游客后迟到的事件。
    for mode in ['S.guest=true','practice={}','S.ending=Object.keys(endingNames)[0]']:
        p.evaluate(mode)
        for button in ['[data-act=chainTrace][data-val=wire]', '[data-act=chainPin]',
                       '[data-act=inqSort][data-val="0:reprint"]']:
            p.locator(button).evaluate('el=>el.click()')
        assert not marks(p) and saved(p) == ['','','']
        p.evaluate("S.guest=false;practice=null;S.ending=''")
    assert not t.active('fold')
    fit(p)


def classic(t):
    p = t.p
    p.evaluate("S.river.mode='classic';S.river.flags.fullWeb=true;QCWorld.web('photo')")
    open_table(t)
    t.enter('chainTrace','wire')
    t.enter('chainHead','reprint')
    t.enter('inqSort','1:unknown')
    t.enter('chainTrace','ledger')
    assert '2008.08.16' in p.inner_text('.chain-receipt:visible')
    t.enter('inqSort','2:other')
    t.enter('inqCheck')
    assert t.active('fold') and p.evaluate('QCWorld.classic()')
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    t.url('bbs.qc/copies')
    assert p.evaluate('S.guest')
    assert not p.locator('.chain-map,.chain-cutting,[data-act=chainRead]').count()
    t.cmd('exitGuest',area='.guest-action ')
    t.route('copies')
    assert p.is_visible('.chain-map')
    assert marks(p) == ['chainWire']
    fit(p, '#paper')


def layout(t):
    p = t.p
    p.evaluate("S.quiet=false")
    open_table(t)
    assert p.evaluate("matchMedia('(prefers-reduced-motion: reduce)').matches")
    assert p.locator('.chain-tag,.proof-pair .proof-qualifier').evaluate_all(
        "nodes=>nodes.every(n=>getComputedStyle(n).animationName==='none')")
    t.enter('chainTrace','wire')
    t.enter('chainTrace','original')
    fit(p)
    t.enter('inqSort','0:reprint')
    t.enter('chainTrace','screen')
    single_line(p, '[data-act=inqSort][data-val="1:unknown"]', '上一手不详')
    fit(p)
    t.enter('inqSort','1:unknown')
    t.enter('inqSort','2:other')
    t.enter('inqCheck')
    assert p.evaluate("""()=>{
        const edge=paper.getBoundingClientRect();
        const start=paper.querySelector('.chain-map>b').getBoundingClientRect();
        const next=paper.querySelector('.proof-sorted [data-go=topic]').getBoundingClientRect();
        const toast=document.querySelector('#toast');
        return start.bottom<=edge.bottom && start.top>=edge.top-1 &&
               (!toast.textContent||next.top>=edge.bottom||next.bottom<=toast.getBoundingClientRect().top)
    }"""), '归档后应先看见传播图，操作按钮不能被提示遮住'
    single_line(p, '.chain-map>b','B4-0816-07')
    single_line(p, '.chain-branch:has(.chain-break)','上一手不详')
    t.enter('chainRead','bulletin')
    fit(p, '#paper')
    assert p.locator('.chain-quote:visible').evaluate(
        'el=>el.clientWidth >= parseFloat(getComputedStyle(el).fontSize)*4'), '大字版每行不足四个字'
    assert p.locator('.chain-map *,.chain-cutting *').evaluate_all(
        "nodes=>nodes.every(n=>getComputedStyle(n).animationName==='none')")


if __name__ == '__main__':
    with browser_pool():
        for case in [trace,rejection,archive,drag,touch,isolation,classic,layout]:
            if len(sys.argv)>1 and case.__name__ not in sys.argv:
                continue
            sizes = [(390,844,1),(320,675,2)] if case==touch else [(1366,768,1)]
            if case==layout:
                sizes = [(1280,720,2),(390,844,1),(390,844,2),(320,675,2)]
            for w,h,scale in sizes:
                with game(w,h,is_mobile=w<500,has_touch=w<500,reduced_motion='reduce') as p:
                    p.evaluate("""size=>{
                        S.size=size;S.river.flags.fullWeb=false;S.quiet=true;QCWorld.web('photo')
                    }""",scale)
                    case(Player(p))
                    print('PASS',case.__name__,w,h,scale,flush=True)
