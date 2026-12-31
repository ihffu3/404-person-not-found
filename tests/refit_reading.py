"""七站的两种排版，独立离线 Edge。--shots 留下对照截图，用 --all 检查所有已开放页面。"""
import sys
from play import OUT, Player, browser_pool, game


SITES = ('forum', 'pic', 'home', 'press', 'dv', 'radio', 'room')


def settings(p, mode='story', full=False, size=1):
    p.evaluate("""([mode,full,size])=>{
        const w=QCWorld.ensure();
        w.mode=mode;w.scene='';w.flags.pc=w.flags.free=true;w.flags.fullWeb=full;
        S.quiet=S.sound.all=true;S.size=size;S.hidden=false;QCWorld.web('start');
    }""", [mode,full,size])


def visit(p, name, opts=None):
    p.evaluate("([id,opts])=>go(id,opts)", [name,opts or {}])
    Player(p).route(p.evaluate('id=>R[id]?.page||id',name))


def shot(p, name):
    if '--shots' in sys.argv:
        OUT.mkdir(exist_ok=True,parents=True)
        p.screenshot(path=OUT/('reading_'+name+'.png'))
    assert p.evaluate('paper.clientWidth && paper.scrollWidth<=paper.clientWidth+1'),name


def origins(p):
    t=Player(p)
    settings(p)
    visit(p,'stool')
    assert '补链 · 2008原页' in p.inner_text('#r-stool'), '精简版把补链移到正文后丢了来源'
    for mode in ('story','classic'):
        for full in (False,True):
            settings(p,mode,full)
            visit(p,'stool')
            assert p.is_visible('.qr-menu') != full
            assert p.is_visible('#r-stool-1 .quote-text')==full
            original=p.locator('#r-stool [data-go=quote]')
            assert '后来补入' not in original.inner_text()
            later=p.locator('#r-stool [data-go=show]')
            assert later.is_visible()
            assert later.evaluate("""b=>{
                const box=b.closest('.added-links')||b;
                return /(?:后来补入|补链).*2008/s.test(box.innerText) &&
                    [box,b].some(el=>['Top','Left'].some(k=>getComputedStyle(el)['border'+k+'Style']==='dashed'))
            }""")
            t.key('#r-stool [data-go=show]','Enter')
            t.route('show')
            t.cmd('back')
            t.route('stool')
            visit(p,'photo',{'full':True})
            for sel in ('#r-photo-4 [data-go=imprRun]', '#r-photo-6 [data-go=quote]', '#r-photo [data-go=now]'):
                assert p.is_visible(sel),sel
            assert '后来补入' not in p.inner_text('#r-photo [data-go=now]')
            if not full:
                assert not p.is_visible('#r-photo-2')
                t.key('.qr-fold summary','Space')
                assert p.is_visible('#r-photo-2')
                t.key('.qr-fold summary','Enter')
                assert not p.is_visible('#r-photo-2')
                visit(p,'photo-2',{'full':True})
                assert p.is_visible('#r-photo-2.located')
            for name in ('old','now'):
                visit(p,name)
                assert p.evaluate("""()=>{
                    const r=paper.querySelector('.media canvas').getBoundingClientRect();
                    const box=paper.getBoundingClientRect();
                    return r.top>=box.top && r.bottom<=box.bottom+1 && r.width>box.width*.6 &&
                        Math.abs(r.height/r.width-182/432)<.01;
                }"""), (mode,full,name)
            visit(p,'missing')
            assert p.is_visible('.error404') and not p.is_visible('.site-mast nav button')
            assert '此人不存在' in p.inner_text('.lead')
            assert not p.is_visible('.lead .rvLead')
            shot(p,'door_'+mode+str(int(full)))
            visit(p,'dead',{'typed':'u.wind/unlisted'})
            assert '此人不存在' not in p.inner_text('.lead')
    print('PASS: reading modes, archive dates, original posts, photos, 404')


def portals(p,w,size,full):
    settings(p,'story',full,size)
    suffix=f'{w}_{size}_{int(full)}'
    for site in SITES:
        visit(p,site)
        assert p.is_visible('.guide .g-list button')
        assert p.is_visible('.qr-menu') != full
        assert p.evaluate("""()=>{
            const b=paper.querySelector('.site-title span'),r=b.getBoundingClientRect();
            const title=paper.querySelector('.lead>h1');
            return r.width>20 && r.height>20 && getComputedStyle(b).clipPath==='none' &&
                parseFloat(getComputedStyle(title).fontSize)>=(matchMedia('(max-width:620px)').matches?20:22)*S.size
        }"""),(site,suffix)
        shot(p,suffix+'_'+site)
        if not full:
            for sel in ['.qr-menu','.qr-picks','.qr-options']:
                key=sel+' > summary'
                Player(p).key(key,'Enter')
                assert p.is_visible(sel+'[open]')
                assert p.evaluate('paper.scrollWidth<=paper.clientWidth+1'),(site,suffix,sel)
                Player(p).key(key,'Space')
            toggle=p.locator('.qr-excerpts')
            if toggle.count():
                toggle.press('Enter')
                assert p.is_visible('.qr-excerpt')
        if site=='forum':
            assert p.is_visible('.g-row .g-owner button'), '展开后仍能从署名进入发帖人主页'
            assert p.is_visible('.g-row .g-recent')
            assert p.evaluate('paper.scrollWidth<=paper.clientWidth+1')
        assert p.evaluate("""()=>[...paper.querySelectorAll('.guide time,.guide small,.g-title,.g-year')].every(el=>
            !el.offsetWidth || el.scrollWidth<=el.clientWidth+2)"""),(site,suffix)
    visit(p,'abcLesson')
    assert p.locator('.site-title span').bounding_box()['width']>20
    shot(p,suffix+'_game')
    if not full:
        visit(p,'frqCut')
        assert p.is_visible('.qr-picture[data-go=frqDial]')
        assert not p.locator('.qr-action .qr-next[data-go=frqDial]').count()
    visit(p,'claim')
    shot(p,suffix+'_claim')
    if not full:
        assert not p.is_visible('#r-claim .quote-text')
        p.locator('#r-claim .rvBehind summary').press('Enter')
    assert p.is_visible('#r-claim .quote-text') and p.is_visible('#r-claim .by time')
    # 正文与时分维持原下限，标题、证据句分别应用桌面与窄屏的字号范围。
    assert p.evaluate("""([size,small])=>{
        const px=selector=>parseFloat(getComputedStyle(paper.querySelector(selector)).fontSize)/size;
        return px('h1')>=(small?20:22) && px('h1')<=(small?22:26) &&
          px('#r-claim .by time')>=16.9 && px('#r-claim .quote-text')>=16.9 &&
          px('#r-claim-1 .quote-text')>=(small?18:20) && px('#r-claim-1 .quote-text')<=(small?20:22)
    }""",[size,w<600]),suffix
    shot(p,suffix+'_claim_open')
    print('PASS: seven portals, keyboard, labels',suffix,flush=True)


def years(p,w,size,full):
    t=Player(p)
    settings(p,'classic',full,size)
    visit(p,'seek')
    t.enter('only')
    assert p.locator('.qr-stamp summary').count()==15
    assert '2023.08.16' in p.inner_text('#r-renew-2023 summary')
    assert '昨天 18:09' in p.inner_text('#r-renew-2023 summary')
    assert '北栈，十六号傍晚' in p.inner_text('#r-seek .quote-text')
    cols=p.evaluate("getComputedStyle(paper.querySelector('.qr-years')).gridTemplateColumns.split(' ').length")
    assert cols==(5 if w>1000 and size==1 else 1 if size==2 else 3),(w,size,cols)
    if w>1000 and size==1:
        assert p.evaluate("""()=>[...paper.querySelectorAll('.qr-years summary')].every(el=>{
            const r=el.getBoundingClientRect(),v=paper.getBoundingClientRect();
            return r.top>=v.top-1&&r.bottom<=v.bottom+1;
        })""")
    assert p.evaluate("""()=>{const r=$('r-renew-2009').getBoundingClientRect(),box=paper.getBoundingClientRect();
        return r.top>=box.top-1&&r.bottom<=box.bottom+1}"""),'第一张回执应完整可见'
    shot(p,f'{w}_{size}_{int(full)}_years')
    t.key('#r-renew-2016 summary','Enter')
    assert not p.locator('#r-renew-2016 .qr-clipped').count()
    t.enter('clip','renew-2016')
    assert p.evaluate("S.clips.some(c=>c.id==='renew-2016'&&c.quote==='还找。')")
    assert '已摘' in p.inner_text('#r-renew-2016 summary')
    assert p.evaluate('paper.scrollWidth<=paper.clientWidth+1')
    t.cmd('folder')
    t.cmd('discard',0)
    t.cmd('close')
    assert not p.locator('#r-renew-2016 .qr-clipped').count()
    assert '已摘' not in p.inner_text('#r-renew-2016 [data-act=clip]')
    t.key('#r-renew-2016 summary','Space')
    assert not p.is_visible('#r-renew-2016 .by')
    p.evaluate("S.ending='ch';S.tasks.dawn='ch';render()")
    assert '昨天' not in p.inner_text('#r-renew-2023 summary')
    p.evaluate("S.ending='';delete S.tasks.dawn")


def pet_window(p):
    t=Player(p)
    settings(p,size=2)
    visit(p,'cabbage')
    t.cmd('adopt')
    assert p.evaluate("S.pet&&!$('main').hidden&&!$('pet').hidden")
    assert not p.is_visible('#pet'), '小屏主窗开启时不应让螃蟹挡住按钮'
    t.cmd('hide',area='#main ')
    assert p.is_visible('#pet') and not p.is_visible('#main')
    t.click('#task')
    assert p.is_visible('#main') and not p.is_visible('#pet')
    p.set_viewport_size({'width':1280,'height':720})
    assert p.is_visible('#main') and p.is_visible('#pet')
    print('PASS: adopted crab, mobile 200%, minimize, restore, desktop',flush=True)


def main():
    with game(1280,720) as page:
        origins(page)
    for width,height in [(1280,720),(390,844)]:
        with game(width,height,reduced_motion='reduce') as page:
            for factor in (1,2):
                for full_web in (False,True):
                    portals(page,width,factor,full_web)
                    years(page,width,factor,full_web)
            if width==390:
                pet_window(page)
    if '--all' in sys.argv:
        from reading import check_pages,coverage
        with game() as page:
            settings(page)
            check_pages(page)
            coverage(page)


if __name__=='__main__':
    with browser_pool():
        main()
