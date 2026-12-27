"""发稿台在宽屏、大字及小尺寸上始终有预览，拖放和键盘写入同一份草稿。"""
from play import game,Player
from projection import simple
from lastlight import picture
from edition import empty_draft
from river import tap,scene


def papers(p):
    return {part:picture(p, f'[data-rv-print={part}]') for part in ('public','envelope')}


def check(p):
    t=Player(p);simple(t)
    empty_draft(t)
    original=papers(p)
    for key,value in [('envelope','h'),('public','x')]:
        other='public' if key=='envelope' else 'envelope'
        strip=p.locator(f'[data-act="{key}"][data-val="{value}"]')
        strip.drag_to(p.locator(f'[data-rv-print={other}]'))
        assert not p.evaluate(f'S.story.{key}') and papers(p)==original
        strip.drag_to(p.locator(f'[data-rv-print={key}]'))
        assert p.evaluate(f"S.story.{key}")==value
        changed=papers(p)
        assert changed[key]!=original[key] and changed[other]==original[other]
        assert strip.get_attribute('aria-pressed')=='true'
        original=changed
    assert p.is_visible('#paper [data-act=preview]:enabled')
    p.reload()
    assert papers(p)==original and p.evaluate("S.story.public+S.story.envelope")== 'xh'
    t.cmd('clearDraft')
    empty_draft(t)
    count=0
    for size in [1,1.25,1.5,2]:
        t.cmd('settings',area='#tray ');t.cmd('size',size);t.cmd('close')
        for w,h in [(1920,1080),(1366,768),(1280,720),(1050,720),(1024,768),(928,740),(880,710),(879,670),(768,960),(390,844),(320,675)]:
            p.set_viewport_size(dict(width=w,height=h))
            widths=p.evaluate("""()=>{
             const table=paper.querySelector('.rvComposing');
             const elements=[paper,table,...table.querySelectorAll('.rvLayoutChoices,.rvLeaf,.rvLeaf header,.rvLayoutActions,fieldset,button')];
             const canvas=[...table.querySelectorAll('canvas[data-rv-print]')];
             const options=[...table.querySelectorAll('button.rvStrip')];
             return [Math.max(...elements.map(x=>x.scrollWidth-x.clientWidth)),canvas.map(c=>c.offsetWidth),
                 Math.min(...options.map(x=>x.clientWidth/parseFloat(getComputedStyle(x).fontSize))),
                 Math.max(...options.map(x=>x.clientHeight)),options.length]
            }""")
            extra,preview,chars,height,n=widths
            # 原 220px 联图已拆成各自可放置的两半，每半至少 110px。
            assert extra<=1 and len(preview)==2 and min(preview)>=110 and n==4 and chars>=6 and height<=285,(size,w,widths)
            count+=1
    assert count==44
    print(count,'layouts PASS',flush=True)
    for tag in ['xs','ch','cs','xh']:
        if p.evaluate('S.story.public'):t.enter('clearDraft')
        empty_draft(t)
        t.enter('public',tag[0]);t.enter('envelope',tag[1]);t.enter('preview')
        assert p.locator('.ed-preview').get_attribute('data-draft')==tag
        assert not any(s in p.inner_text('.publicSample') for s in ['二两冰','毛豆','只寄给我','取件号'])
        assert p.evaluate('ins.scrollWidth<=ins.clientWidth+1')
        t.cmd('close')
    t.cmd('preview');t.cmd('seal');scene(p,'finale')
    for i in range(3):
        assert f'{i+1} / 3' in p.inner_text('#rvStory')
        assert p.locator('#rvGuide').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        tap(p,'stillFrame')
    assert p.evaluate("checkState(S)&&S.ending==='xh'")
    t.route('correction')
    p.set_viewport_size(dict(width=1366,height=768))
    t.cmd('start');tap(p,'room')
    p.locator('[data-spot=shelf]').click();tap(p,'archiveFilm:xh')
    assert p.is_visible('#rvCopy')
    t.key('#rvCopyDone','Enter')
    assert p.is_visible('#rvPanel [data-w="archiveFilm:xh"]') and p.evaluate("S.ending==='xh'")
    print('drag, preview, narrow seal and shelf PASS')


if __name__=='__main__':
    with game() as p:check(p)
