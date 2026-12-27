"""回访灯片。python -B tests/dawn_lightsheet.py --all [--shots]，只用本次离线 Edge 上下文。"""
from itertools import combinations
import sys

from play import OUT, Player, browser_pool, game
from river import scene, spot, tap
from dawn_attic import arrive
from lastlight import picture
from reels import remember
from refit_ending import old_copy, empty, identity, stored


ALL=('cs','xs','ch','xh')
ENTRY='[data-w=endSlides]'
PAGE='.rvReturnVisit '+ENTRY
SHELF='#rvPanel '+ENTRY
VIEW='#inside [data-ls-view]'
LINE='#inside [data-ls-line]'


def snap(p,name):
    if '--shots' not in sys.argv:return
    path=OUT/'dawn'/'sites5'
    path.mkdir(exist_ok=True,parents=True)
    p.locator('#popup').screenshot(path=path/(name+'.png'))


def opened(p,seen):
    assert p.is_visible(VIEW)
    labels=p.evaluate("endingNames")
    html=p.inner_html('#inside')
    for key in set(ALL)-set(seen):
        assert labels[key] not in html and ('data-sheet="'+key+'"') not in html
    assert not any(word in html for word in ('未见','取件','收件','到件','回信','信箱','证据','解锁','电话号码','3716','来信'))
    assert p.evaluate("""()=>ins.scrollWidth<=ins.clientWidth+1 && dlg.scrollWidth<=dlg.clientWidth+1
        && [...ins.querySelectorAll('button')].every(b=>b.clientWidth>0&&b.scrollWidth<=b.clientWidth+1)
        && !ins.querySelector('[data-go],[data-act],[data-w],a,audio,video')""")
    assert p.get_attribute(VIEW,'aria-label') and p.inner_text(LINE)


def in_frame(p):
    clipped=p.evaluate("""()=>{
        const view=dlg.getBoundingClientRect(), bar=dlg.querySelector('.title').getBoundingClientRect()
        return [...ins.querySelectorAll('button,.lsGate,.lsHint')].flatMap(el=>{
            const r=el.getBoundingClientRect()
            return r.left<view.left-1||r.right>view.right+1||r.top<bar.bottom-1||r.bottom>view.bottom+1?
                [[el.textContent.slice(0,12),r.top-bar.bottom,r.bottom-view.bottom]]:[]
        })
    }""")
    assert not clipped,clipped


def cmd(t,key):
    t.key('#inside [data-ls='+key+']','Enter')


def choose(t,key):
    t.key('#inside [data-sheet='+key+']','Space')


def selected(p):
    return p.locator('#inside [data-sheet][aria-pressed=true]').evaluate_all('els=>els.map(e=>e.dataset.sheet)')


def show(t,keys):
    p=t.p
    for key in keys:
        for old in selected(p):
            if old not in keys and len(selected(p))>1:choose(t,old)
        if key not in selected(p):choose(t,key)
    for key in selected(p):
        if key not in keys:choose(t,key)
    assert set(selected(p))==set(keys)


def announce(t,k,pure):
    p=t.p
    old_copy(t,pure)
    for key,value in [('public',k[0]),('envelope',k[1]),('preview',None),('seal',None)]:
        t.enter(key,value)
    if not pure:
        scene(p,'finale')
        for _ in range(3):tap(p,'stillFrame')
    t.route('correction')
    assert p.evaluate('S.ending')==k and p.evaluate('[...seenEndings]')==[k]


def single(t,pure):
    p=t.p
    assert not p.evaluate('Q.endSlides?.()')
    announce(t,'xs',pure)
    assert p.is_visible(PAGE),'回访页没有叠放灯片入口'
    origin=identity(p)
    t.key(PAGE,'Enter')
    opened(p,['xs'])
    in_frame(p)
    assert p.locator('[data-sheet]').count()<=1
    first=picture(p,VIEW)
    snap(p,'one' if p.viewport_size['width']==1366 else 'classic-320')
    cmd(t,'flip')
    other=picture(p,VIEW)
    cmd(t,'lamp')
    assert len({first,other,picture(p,VIEW)})==3
    if p.viewport_size['width']==1366:snap(p,'lit-back')
    cmd(t,'flip')
    cmd(t,'lamp')
    assert first==picture(p,VIEW)
    cmd(t,'put')
    assert identity(p)==origin
    assert p.is_visible(PAGE+':focus')
    tap(p,'seeFilm')
    assert p.is_visible('#rvCopy')
    t.key('#rvCopyDone','Enter')
    assert identity(p)==origin
    stored(t)
    t.enter('before')
    t.enter('beforeOK')
    p.reload()
    empty(p)
    assert p.evaluate("seenEndings.has('xs')&&!!Q.endSlides()")


def classic(t):single(t,True)


def story(t):single(t,False)


def shelf(t,seen):
    p=t.p
    remember(t,list(seen))
    arrive(t)
    spot(p,'shelf')
    p.locator('#rvPanel .rvSavedReel').first.wait_for(timeout=7500)
    assert p.locator('#rvPanel .rvSavedReel').count()==len(seen)
    assert p.is_visible(SHELF),'旧书架没有叠放灯片入口'
    t.key(SHELF,'Enter')
    opened(p,seen)


def two(t):
    p=t.p
    shelf(t,['ch','xh'])
    start=identity(p)
    first=picture(p,VIEW)
    assert selected(p)==['ch']
    choose(t,'xh')
    opened(p,['ch','xh'])
    duo=picture(p,VIEW)
    assert len(selected(p))==2
    choose(t,'ch')
    assert selected(p)==['xh'] and len({duo,first,picture(p,VIEW)})==3
    choose(t,'ch')
    assert picture(p,VIEW)==duo
    cmd(t,'lamp')
    p.keyboard.press('Escape')
    assert p.is_visible(SHELF+':focus') and identity(p)==start
    t.key(SHELF,'Enter')
    assert first==picture(p,VIEW) and selected(p)==['ch']
    cmd(t,'put')
    assert p.is_visible(SHELF+':focus')
    tap(p,'archiveFilm:ch')
    assert p.is_visible('#rvCopy')
    t.key('#rvCopyDone','Enter')
    assert identity(p)==start


def pairs(t):
    p=t.p
    shelf(t,ALL)
    origin=identity(p)
    pictures=set()
    words=set()
    for group in [(k,) for k in ALL]+list(combinations(ALL,2)):
        show(t,group)
        opened(p,ALL)
        in_frame(p)
        row=p.inner_text(LINE)
        picture_now=picture(p,VIEW)
        assert row not in words and picture_now not in pictures,group
        pictures.add(picture_now)
        words.add(row)
        if p.viewport_size['width']==1366:snap(p,'-'.join(group))
        if len(group)==2:
            # 两面都能抽出来，交换底片次序时不能丢了画中的小东西。
            bottom=p.get_attribute('[data-ls-box]','data-layers').split()[0]
            choose(t,bottom)
            choose(t,bottom)
            assert picture(p,VIEW)==picture_now
            assert p.inner_text(LINE)==row
        cmd(t,'lamp')
        assert picture(p,VIEW)!=picture_now
        cmd(t,'flip')
        in_frame(p)
        cmd(t,'flip')
        cmd(t,'lamp')
        assert picture(p,VIEW)==picture_now
    if p.viewport_size['width']<500:
        snap(p,'thin-'+str(p.viewport_size['width']))
        p.locator('[data-sheet=ch]').tap()
        assert selected(p)==['xh']
        p.locator('[data-sheet=cs]').tap()
        assert set(selected(p))=={'cs','xh'}
    assert identity(p)==origin
    p.reload()
    assert not p.is_visible(VIEW)
    assert p.evaluate('seenEndings.size===4&&!S.ending&&checkState(S)')
    if not p.is_visible('#river'):arrive(t)
    spot(p,'shelf')
    p.locator(SHELF).wait_for(timeout=7500)
    t.key(SHELF,'Enter')
    assert selected(p)==['cs']
    cmd(t,'put')


def hidden(t):
    p=t.p
    shelf(t,['cs','xs'])
    before=identity(p)
    visual=picture(p,VIEW)
    p.evaluate("""()=>{
        Object.defineProperty(document,'hidden',{value:true,configurable:true})
        document.dispatchEvent(new Event('visibilitychange'))
        for(const el of ins.querySelectorAll('[data-ls=lamp],[data-ls=flip],[data-sheet]'))el.click()
        delete document.hidden
        document.dispatchEvent(new Event('visibilitychange'))
    }""")
    assert picture(p,VIEW)==visual and selected(p)==['cs']
    cmd(t,'put')
    p.locator(VIEW).wait_for(state='detached')
    assert identity(p)==before


def private(t):
    p=t.p
    remember(t,list(ALL))
    assert p.evaluate('!!Q.endSlides()')
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    assert p.evaluate('S.guest&&!Q.endSlides()')
    p.evaluate("QCWorld.act('endSlides')")
    assert not p.is_visible(VIEW) and not p.is_visible(ENTRY)
    t.cmd('exitGuest')
    t.url('u.wind/me')
    p.evaluate("playPractice({title:'试画',play:'pxdBoard',echo:true})")
    assert p.evaluate('Q.practicing()&&!Q.endSlides()')
    p.evaluate("QCWorld.act('endSlides')")
    assert not p.is_visible(VIEW)
    p.evaluate("Q.exitPractice()")
    assert p.evaluate('!Q.practicing()&&!!Q.endSlides()&&checkState(S)')


if __name__=='__main__':
    cases=[classic,story,two,pairs,hidden,private]
    requested=set(x for x in sys.argv[1:] if not x.startswith('--'))
    assert requested<={fn.__name__ for fn in cases}
    with browser_pool():
        for fn in cases:
            if requested and fn.__name__ not in requested:continue
            sizes=[(1366,768,1)]
            if '--all' in sys.argv:
                if fn is pairs:sizes.extend([(390,844,1),(320,675,2)])
                if fn is classic:sizes.append((320,675,2))
            for w,h,z in sizes:
                with game(w,h,reduced_motion='reduce',is_mobile=w<500,has_touch=w<500) as page:
                    page.set_default_timeout(7000)
                    if z>1:page.evaluate('z=>{S.size=z;refresh()}',z)
                    fn(Player(page))
                    print('PASS',fn.__name__,w,z,flush=True)
