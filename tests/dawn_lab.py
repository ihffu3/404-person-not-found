"""python -B tests/dawn_lab.py [--shots]，离线复测三号机图床、任务本续读和棋摊约帖。"""
import sys
from play import OUT, Player, browser_pool, game
from refit_reading import settings, visit


def snap(p,name):
    if '--shots' not in sys.argv: return
    path=OUT/'dawn'/'labfix'
    path.mkdir(parents=True,exist_ok=True)
    p.locator('#paper').screenshot(path=path/(name+'.png'))


def visible(p,selector,count=1):
    data=p.evaluate("""sel=>{
        const view=paper.getBoundingClientRect()
        return [...paper.querySelectorAll(sel)].filter(el=>el.checkVisibility()).map(el=>{
            const r=el.getBoundingClientRect()
            return [r.width,r.height,r.left-view.left,r.right-view.right,r.top-view.top,r.bottom-view.bottom]
        })
    }""",selector)
    assert len(data)==count,(selector,data)
    assert all(w>0 and h>0 and l>=-1 and r<=1 and a>=-1 and b<=1 for w,h,l,r,a,b in data),(selector,data)


def fits(p):
    assert p.evaluate("paper.scrollWidth<=paper.clientWidth+1 && checkState(S)"),p.viewport_size


def exact(p):
    # 原图右下角取 16 × 12 像素。整个放大图必须精确地来自框中每一格。
    data=p.evaluate("""()=>{
        const original=paper.querySelector('[data-lab-source]'), enlarged=paper.querySelector('[data-lab-crop]');
        if(!original||!enlarged)return '缺少原图或右下角放大图'
        const a=original.getBoundingClientRect(),b=paper.querySelector('.lab-corner').getBoundingClientRect();
        if(Math.max(Math.abs(a.right-b.right),Math.abs(a.bottom-b.bottom),
            Math.abs(a.width/2-b.width),Math.abs(a.height/2-b.height))>1)return '框没落在右下角'
        if(original.width!==32||original.height!==24||enlarged.width!==128||enlarged.height!==96)
            return '不是原尺寸八倍'
        const crop=original.getContext('2d').getImageData(16,12,16,12).data;
        const large=enlarged.getContext('2d').getImageData(0,0,128,96).data;
        for(let x=0;x<128;x++)for(let y=0;y<96;y++)for(let z=0;z<4;z++)
            if(large[4*(128*y+x)+z]!==crop[4*(16*(y>>3)+(x>>3))+z])return [x,y,z]
        const pixel=(x,y)=>[...crop.slice((y*16+x)*4,(y*16+x)*4+3)];
        const [r,g,b2]=pixel(3,2);
        if(!(r>g+55&&r>b2+35))return '右腮的红点看不清'
        let white=0;
        for(let y=1;y<7;y++)for(let x=9;x<15;x++)if(pixel(x,y).every(c=>c>245))white++;
        return {white}
    }""")
    assert isinstance(data,dict),data
    return data['white']


def photo(t):
    p=t.p
    visit(p,'labPost-9')
    t.key('#r-labPost-9 [data-go=labSheet]','Enter')
    t.route('labSheet')
    assert exact(p)>=30
    visible(p,'[data-lab-crop]')
    if p.viewport_size['width']<500:visible(p,'.lab-counter [data-go=labPress]')
    assert p.evaluate("""()=>{
        const bottom=paper.querySelector('[data-lab-crop]').getBoundingClientRect().bottom;
        return [...paper.querySelectorAll('[data-act=labDetail]')].every(b=>b.getBoundingClientRect().top>bottom);
    }""")
    if p.viewport_size['width']!=390:snap(p,'sheet-full' if p.evaluate('S.river.flags.fullWeb') else 'sheet-'+str(p.viewport_size['width']))
    fits(p)
    before=p.evaluate("JSON.stringify([S.tasks.lab,S.tasks.crab,S.pet,S.tasks.echo])")
    t.key('[data-act=labPen]','Enter')
    assert exact(p)<30
    assert p.evaluate("document.activeElement.dataset.act==='labPen'")
    if p.viewport_size['width']==390:snap(p,'pen-390')
    t.click('.lab-hint')
    assert exact(p)>=30
    for index in [0,2]:
        t.cmd('labDetail',index)
        assert p.is_visible('#popup [data-lab-claw]')
        t.cmd('close')
    assert before==p.evaluate("JSON.stringify([S.tasks.lab,S.tasks.crab,S.pet,S.tasks.echo])")
    t.cmd('back')
    assert p.evaluate("here().id==='labPost' && here().anchor==='labPost-9'")
    visible(p,'#r-labPost-9 [data-go=labSheet]')


def arrive(t):
    p=t.p
    visit(p,'labMap')
    for seat in [7,8,14]: t.cmd('labSeat',seat)
    t.link('labCard')
    t.cmd('labFold')
    t.link('labPress')
    t.link('relayPic')
    t.enter('drawCrab',2)
    assert p.evaluate("S.pet && S.tasks.crab===2 && Q.hasEcho('relayPic') && !Q.hasEcho('labPress')")


def link(t):
    p=t.p
    arrive(t)
    dest='#r-relayPic [data-go=labPress]'
    visible(p,dest)
    assert '抱在怀里' in p.inner_text('#pieceCaption')
    assert not p.locator(dest).evaluate("el=>el.closest('details:not([open])')!==null")
    if p.viewport_size['width']==1366:snap(p,'relay')
    fits(p)
    t.key(dest,'Enter')
    t.route('labPress')
    assert p.locator('[data-act=labClaw]:visible').count()==3
    if p.viewport_size['width']>=1366:visible(p,'[data-act=labClaw]',3)
    else:visible(p,'[data-act=labClaw][data-val="0"]')
    t.enter('labClaw',1)
    assert p.evaluate("Q.hasEcho('labPress') && checkState(S)")


def resume(t):
    selector='[data-act=atlasResume][data-val=lab]'
    if t.p.is_visible('#memo '+selector):
        t.key('#memo '+selector,'Enter')
    else:
        t.key('#logKey','Enter')
        t.key('#jobPages '+selector,'Enter')


def task(t):
    p=t.p
    arrive(t)
    t.cmd('touch',area='#paper ')
    t.cmd('close')
    resume(t)
    t.route('labPress')
    if p.viewport_size['width']>=1366:visible(p,'[data-act=labClaw]',3)
    else:visible(p,'[data-act=labClaw][data-val="0"]')
    if p.viewport_size['width']==1366:snap(p,'counter')
    fits(p)
    assert not p.evaluate("Q.hasEcho('labPress')")
    count=p.evaluate("tab().stack.length")
    resume(t)
    assert p.evaluate("tab().stack.length")==count
    t.cmd('labClaw',0)
    assert p.evaluate("Q.hasEcho('labPress') && checkState(S)")
    t.cmd('back')
    t.route('relayPic')


def tray(t):
    p=t.p
    arrive(t)
    visit(p,'labPress')
    for i,word in enumerate(['信箱','剪贴簿','桌面']):
        t.cmd('labClaw',i)
        title=p.get_attribute('#labTask','title')
        assert '小蟹' in title and word in title and title==p.get_attribute('#labTask','aria-label'),title
        t.key('#labTask','Enter')
        if i==2:assert p.is_visible('#crabPlay')
        else:assert word in p.inner_text('#wtitle')
        t.cmd('close')
    assert p.evaluate("S.tasks.lab.claw===2 && checkState(S)")


def roster(t):
    p=t.p
    visit(p,'ponyBoard')
    for place in [11,22,19,8,1]: t.cmd('ponyJump',place)
    t.link('ponyRoster')
    t.cmd('ponyYear',22)
    assert p.evaluate('S.tasks.pony.found && S.tasks.pony.checked')


def deliver(t):
    p=t.p
    roster(t)
    steps=p.evaluate('JSON.stringify(S.tasks.pony)')
    t.key('.pony [data-go=ponyBoard]','Enter')
    t.route('ponyBoard')
    visible(p,'[data-act=ponyMail]',3)
    assert p.evaluate("!!document.activeElement.closest('.pony-letter')")
    assert steps==p.evaluate('JSON.stringify(S.tasks.pony)')
    fits(p)
    snap(p,'letter-'+str(p.viewport_size['width']))
    if p.viewport_size['width']==1366:
        p.reload()
        t.route('ponyBoard')
        visible(p,'[data-act=ponyMail]',3)
    t.cmd('back')
    t.route('ponyRoster')
    t.link('ponyBoard','.pony ')
    visible(p,'[data-act=ponyMail]',3)
    t.enter('ponyMail',2)
    assert not p.evaluate('S.tasks.pony.invited')
    t.cmd('ponyMail',0)
    assert p.evaluate('S.tasks.pony.invited && checkState(S)')


def legacy(t):
    # 独立离线上下文内模拟旧版纯网页。回到夹好票的老页面时应继续办未办的事。
    p=t.p
    arrive(t)
    p.evaluate("""()=>{
        const copy=JSON.parse(localStorage.getItem(SLOT))
        delete copy.river
        localStorage.setItem(SLOT,JSON.stringify(copy))
    }""")
    p.reload()
    t.route('relayPic')
    p.check('[name=pixelMode][value=classic]')
    t.cmd('savePreferences')
    assert p.evaluate("QCWorld.classic() && S.tasks.crab===2 && !Q.hasEcho('labPress')")
    visible(p,'.lab-next [data-go=labPress]')
    resume(t)
    t.route('labPress')
    t.cmd('labClaw',1)
    p.reload()
    assert p.evaluate("S.tasks.lab.claw===1 && Q.hasEcho('labPress') && checkState(S)")
    assert '剪贴簿' in p.get_attribute('#labTask','title')


def steps(t):
    p=t.p
    visit(p,'relayPic')
    t.cmd('drawCrab',1)
    resume(t)
    t.route('labMap')
    assert not p.evaluate('S.tasks.lab.pass || S.tasks.lab.stamp')
    for n in (7,8,14): t.cmd('labSeat',n)
    visit(p,'relayPic')
    resume(t)
    t.route('labCard')
    assert not p.evaluate("S.tasks.lab.stamp || Q.hasEcho('labPress')")
    t.enter('labFold')
    resume(t)
    t.route('labPress')
    visible(p,'[data-act=labClaw]',3)
    assert p.evaluate("S.tasks.lab.stamp && !Q.hasEcho('labPress') && checkState(S)")


def guest(t):
    p=t.p
    arrive(t)
    visit(p,'labPress')
    t.cmd('labClaw',1)
    assert p.is_visible('#labTask')
    state=p.evaluate("JSON.stringify([S.tasks.lab,S.tasks.crab,S.pet])")
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    assert p.evaluate('S.guest')
    visit(p,'labPost-9')
    t.key('#r-labPost-9 [data-go=labSheet]','Enter')
    assert exact(p)>=30
    for name in ['labSheet','relayPic','labPress','ponyRoster','ponyBoard']:
        visit(p,name)
        assert not p.locator('#paper :is([data-act^=lab],[data-pony-invite],[data-act=ponyMail],[data-act=drawCrab])').count(),name
        assert not p.is_visible('#labTask')
    t.cmd('exitGuest')
    assert p.evaluate('!S.guest && checkState(S)')
    assert state==p.evaluate("JSON.stringify([S.tasks.lab,S.tasks.crab,S.pet])")


def tabs(t):
    p=t.p
    visit(p,'ponyRoster')
    assert not p.locator('[data-pony-invite]').count()
    roster(t)
    receipt='.pony [data-pony-invite]'
    page=p.evaluate('S.active')
    before=p.evaluate('S.tabs.length')
    p.locator(receipt).click(modifiers=['Control'])
    t.route('ponyBoard')
    visible(p,'[data-act=ponyMail]',3)
    assert p.evaluate('S.tabs.length')==before+1
    t.cmd('switch',page)
    t.route('ponyRoster')
    assert not p.evaluate("!!document.activeElement.closest('.pony-letter')")
    p.evaluate("""()=>{
        while(S.tabs.length<10)S.tabs.push(freshTab('start'))
        refresh()
    }""")
    for source,selector in [('ponyRoster',receipt),('labPost-9','#r-labPost-9 [data-go=labSheet]'),
                            ('labSheet','.lab-counter [data-go=labPress]')]:
        visit(p,source)
        old=p.evaluate('[S.active,here().id,here().anchor,tab().stack.length]')
        p.locator(selector).click(modifiers=['Control'])
        assert old==p.evaluate('[S.active,here().id,here().anchor,tab().stack.length]')
        assert p.evaluate("S.tabs.length===10 && !S.tasks.pony.invited && checkState(S)")
    visit(p,'ponyBoard-2')
    assert p.evaluate("here().anchor==='ponyBoard-2' && !document.activeElement.closest('.pony-letter')")
    visible(p,'#r-ponyBoard-2 .by')
    visit(p,'ponyBoard')
    assert p.evaluate("!document.activeElement.closest('.pony-letter') && paper.scrollTop===0")


if __name__=='__main__':
    wanted=set(key for key in sys.argv[1:] if not key.startswith('--'))
    cases=[photo,link,task,tray,deliver,legacy,steps,guest,tabs]
    assert wanted <= {fn.__name__ for fn in cases}
    with browser_pool():
        for fn in cases:
            if wanted and fn.__name__ not in wanted: continue
            sizes=[(1366,768,1,False)]
            if '--all' in sys.argv and fn in (photo,link,task,deliver):
                sizes.extend([(1366,768,1,True),(390,844,1,False),(320,675,2,False)])
            for w,h,z,full in sizes:
                with game(w,h,reduced_motion='reduce',is_mobile=w<500,has_touch=w<500) as page:
                    settings(page,full=full,size=z)
                    fn(Player(page))
                    print('PASS',fn.__name__,w,z,full,flush=True)
