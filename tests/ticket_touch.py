"""小屏短语与触摸、键盘、鼠标交错。只使用临时离线档。"""
import sys
from play import Player, browser_pool, game
from river import tap, scene
from refit_ticket import begin, address, snap
from refit_ending import old_copy


def unbroken(p, selector, phrase):
    rows=p.locator(selector).first.evaluate("""(el,text)=>{
        const nodes=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
        const range=new Range();
        for(let n=nodes.nextNode();n;n=nodes.nextNode()){
            const i=n.data.indexOf(text);
            if(i<0)continue;
            range.setStart(n,i);range.setEnd(n,i+text.length);
            return [...range.getClientRects()].map(r=>Math.round(r.top))
        }
        return []
    }""",phrase)
    assert len(set(rows))==1,(p.viewport_size,phrase,rows)


def sizes(p, receipt=False):
    t=Player(p)
    screens=(320,360,375,390,412,430)
    for size in (1,1.25,1.5,2):
        if size!=1:
            t.cmd('settings',area='#tray ');t.cmd('size',size);t.cmd('close')
        if not receipt:
            p.locator('.ticketTask [data-act=compare]').tap()
        for width in screens:
            p.set_viewport_size({'width':width,'height':844})
            if receipt:
                unbroken(p,'[data-mail-first]','交班回执')
                group='#paper,[data-mail-first]'
            else:
                unbroken(p,'#rvThen','六联试样')
                unbroken(p,'#rvThen','2008.08.16')
                unbroken(p,'#rvNow','2023.08.16')
                group='#inside,#rvThen,#rvNow,.rvCurtain'
            assert p.locator(group).evaluate_all('list=>list.every(el=>el.scrollWidth<=el.clientWidth+1)'),(width,size,group)
            if width in (320,390) and size in (1,2):
                if receipt:p.locator('[data-mail-first]').scroll_into_view_if_needed()
                snap(p,('p3mail' if receipt else 'p3test')+str(width)+str(size))
        p.set_viewport_size({'width':390,'height':844})
        if not receipt:
            t.cmd('close')
            assert not p.is_visible('#popup'), '触摸打开后用鼠标关闭，按钮不能在松开前跳位'


def paper(p):
    t=Player(p)
    old_copy(t,False)
    t.enter('public','c');t.enter('envelope','s');t.enter('preview');t.enter('seal')
    for _ in range(3):
        tap(p,'stillFrame')
    sizes(p,True)
    p.locator('[data-mail-first] [data-act=mail]').tap()
    assert '22:24' in p.inner_text('#inside')


def puzzle(p):
    begin(p)
    t=Player(p)
    t.cmd('whole','photo');t.link('imprRun');t.link('imprLight')
    assert 'Tab' in p.inner_text('.imprFrame')
    for _ in range(2):p.locator('[data-act=imprPick]').first.tap()
    finger(p,'.imprFrame')
    for i in (0,1,1,3,3,5,4,5):
        p.locator(f'[data-act=imprPick][data-val="{i}"]').tap()
    t.cmd('imprFlip');t.cmd('imprClip');t.link('ledger')
    unbroken(p,'.ticketTag','六联试样')
    sizes(p)
    p.set_viewport_size({'width':320,'height':640})
    t.cmd('folder',area='#status ')
    unbroken(p,'.scrap blockquote','六联试样')


def finger(p, selector):
    note=p.inner_text(selector)
    assert note and all(k not in note for k in ('方向键','Esc','Tab','空格','回车','WASD')), (selector,note)


def switch(p):
    scene(p,'opening')
    p.locator('[data-w=skip]').tap()
    p.locator('[data-w=pause]:visible').first.tap()
    finger(p,'#rvPanel')
    p.keyboard.press('Tab')
    assert '方向键' in p.inner_text('#rvPanel')
    p.keyboard.press('Escape')
    assert not p.is_visible('#rvPanel')
    p.locator('[data-w="seek:bench"]:visible').first.tap()
    for code in ('shutter','nextDay'):
        p.locator(f'#rvPanel [data-w={code}]').tap()
    p.locator('#rvStops [data-stop=pc]:visible,[data-spot=pc]:visible').first.tap()
    p.locator('#rvPanel [data-w=link]').tap()
    p.locator('#view').tap(position={'x':16,'y':16})
    p.locator('#rvMagnify').tap()
    finger(p,'#rvPan')
    p.locator('#rvLoupe').press('ArrowLeft')
    assert '方向键' in p.inner_text('#rvPan')
    p.locator('#rvMagnify').tap()
    p.locator('#rvMagnify').tap()
    finger(p,'#rvPan')
    t=Player(p)
    t.cmd('close');t.link('quote')
    p.locator('[data-act=compare]:visible').first.tap()
    finger(p,'#rvEvidence')
    assert '点日期换图' in p.inner_text('#rvEvidence')
    p.locator('#rvThen').click()
    assert '方向键' in p.inner_text('#rvEvidence')
    p.locator('#rvThen').tap()
    finger(p,'#rvEvidence')
    p.locator('#wipe').press('ArrowLeft')
    assert t.active('compared')
    t.cmd('close')
    address(t,'l62')
    p.locator('.opt-study').tap(position={'x':20,'y':20})
    finger(p,'.opt-hints');finger(p,'.opt-reading')
    p.locator('.opt-study').press('ArrowRight')
    assert '方向键' in p.inner_text('.opt-hints') and 'Esc' in p.inner_text('.opt-reading')
    p.locator('.opt-study').press('Escape')
    assert not p.is_visible('.opt-glass')
    p.locator('.opt-study').tap(position={'x':20,'y':20})
    finger(p,'.opt-reading')
    p.locator('[data-act=optLens]').tap()
    assert not p.is_visible('.opt-glass')
    if p.viewport_size['width']>900:
        address(t,'gallery')
        p.locator('[data-act=galPick]').first.tap()
        finger(p,'.gal-side small')
        p.locator('[data-act=galNext]').click()
        assert 'Esc' in p.inner_text('.gal-side small')
        p.locator('[data-act=galPrev]').tap()
        finger(p,'.gal-side small')
    assert p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for name,case in [('paper',paper),('puzzle',puzzle),('switch',switch),('hybrid',switch)]:
            parts=[s for s in sys.argv[1:] if not s.startswith('--')]
            if parts and name not in parts: continue
            hybrid=name=='hybrid'
            with game(1280 if hybrid else 390,844,story=name!='paper',has_touch=True,is_mobile=not hybrid,reduced_motion='reduce') as page:
                page.set_default_timeout(5000)
                case(page)
            print('TICKET TOUCH PASS',name,flush=True)
