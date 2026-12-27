"""街坊图的八区、三张相片、换组和两个方向的进出。"""
from play import Player,browser_pool,game
from river import tap,spot,scene
from walk import show_stop
import sys


def start(p):
    t=Player(p);t.cmd('start');tap(p,'simplify')
    assert p.evaluate('Q.compactReading() && S.river.flags.free && !QCWorld.classic()')
    return t


def regions(p):
    t=start(p);e=p.evaluate
    t.cmd('start');tap(p,'places');scene(p,'city')
    info=e("""()=>Q.atlasEntries().map(r=>[r.area,r.key,QCWorld.houses[r.key],QCWorld.workshops.has(r.key),r.start,r.play])""")
    goods={key for _,key,_,work,*_ in info if work}
    assert not {'jug','ses','rfl'}-goods,goods
    found=set()
    for district in range(1,9):
        spot(p,'d'+str(district))
        controls=p.locator('#rvPanel [data-w]').evaluate_all('els=>els.map(x=>x.dataset.w)')
        for area,key,house,work,_,_ in info:
            cmd='walk:'+house if house else ('work:' if work else 'look:')+key
            assert controls.count(cmd)==int(area==district),(key,district,cmd)
            if area==district:found.add(key)
        tap(p,'resume')
    assert len(found)==len(info)
    print('八区入口无重复遗漏',len(found),len(goods),'件实物',flush=True)
    for area,key,house,work,source,play in info:
        if key not in ('jug','rfl','ses','glw'):continue
        spot(p,'d'+str(area))
        cmd=('work:' if work else 'look:')+key
        p.locator(f'.rvArc:has([data-w="{cmd}"])>summary').click()
        tap(p,cmd)
        t.route(play if work else source)
        if work:
            assert e('here().bench')==key and p.is_visible('#web.qb-on')
            assert e("here().fromScene==='city'")
            tap(p,'walk:city')
        else:t.cmd('start');tap(p,'places')
        scene(p,'city')
    print('从三件实物、一个网页回到街上',flush=True)


def check(p):
    over=p.locator('#paper,.at-page,.at-trip,.at-rides,.at-return,.at-list,.at-stop,.at-icon,.at-trip span,.at-page button,#at-bag').evaluate_all("""els=>els.filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+2).map(x=>[x.className,x.innerText.slice(0,20),x.scrollWidth-x.clientWidth])""")
    assert not over,over[:5]


def debut(p):
    t=start(p);e=p.evaluate
    t.url('nav.qc/atlas')
    assert p.locator('.at-trip').count()==3
    assert p.locator('.at-trip canvas').count()==3
    assert not e("Q.atlasEntries().some(m=>!m.new)")
    check(p)
    signs=e("""()=>{const labels=[...document.querySelectorAll('.at-sketch .at-place')];
       return labels.map(b=>{const r=b.getBoundingClientRect();return [+b.dataset.val,r.x+r.width/2,r.y+r.height/2]})}""")
    city=e("""()=>QCWorld.maps.city.spots().map(s=>[+s.id.slice(1),...s.at])""")
    def banks(nodes):
        by_y=sorted(nodes,key=lambda n:n[2])
        return [[label for label,_,_ in sorted(by_y[i:i+4],key=lambda n:n[1])] for i in [0,4]]
    assert banks(signs)==banks(city),(banks(signs),banks(city))
    for key,dest in [('skf','cabin'),('jzi','court')]:
        tap(p,'visit:'+key);scene(p,dest)
        assert e('S.river.flags.visit')==key
        tap(p,'web');t.route('atlas')
    tap(p,'work:jug');t.route('jugTray')
    assert p.is_visible('#web.qb-on .jug')
    t.cmd('back');t.route('atlas')
    assert not e('S.clues.path||S.ending')
    print('开船、踢毽、分汤后原路返回',flush=True)


def shuffle(p):
    t=start(p);e=p.evaluate;t.url('nav.qc/atlas')
    rows=e('Q.atlasEntries().map(r=>r.key)')
    diary=e('JSON.stringify([S.clues,S.tasks,S.river.flags,S.ending,S.stars])')
    seen=set();prev=[]
    for i in range(0,len(rows),3):
        now=p.locator('.at-trip').evaluate_all("els=>els.map(el=>el.dataset.trip)")
        assert len(set(now))==3 and not set(now)&set(prev),(prev,now)
        assert all(key in rows for key in now)
        if i+3<=len(rows):assert not set(now)&seen,(i,now)
        seen.update(now);prev=now
        assert p.locator('.at-trip canvas').count()==3
        if i==3:
            p.reload();t.route('atlas')
            assert p.locator('.at-trip').evaluate_all("els=>els.map(el=>el.dataset.trip)")==now
        check(p)
        t.enter('atlasDeal')
    assert seen==set(rows),set(rows)-seen
    assert e('JSON.stringify([S.clues,S.tasks,S.river.flags,S.ending,S.stars])')==diary
    assert not e("Q.atlasEntries().some(m=>!m.new)")
    assert e("document.activeElement.dataset.act==='atlasDeal'")
    for what in [('atlasArea',8),('atlasKind','game'),('atlasMode','echo')]:
        t.cmd(*what);assert not p.locator('.at-trip').count()
    print('换组、焦点、刷新留组、每条故事均可上相片且不算访问',len(seen),flush=True)


def choose(p):
    t=start(p);e=p.evaluate;c=t.cmd
    t.url('nav.qc/atlas')
    sel=p.locator('#at-bag')
    peek=lambda:p.locator('.at-trip').evaluate_all('els=>els.map(el=>el.dataset.trip)')
    rows=e('Q.atlasEntries().map(r=>[r.key,r.kind])')
    before=e('JSON.stringify([S.clues,S.tasks,S.river.flags,S.ending,S.stars])')
    assert sel.is_visible() and not sel.locator('option[value=more]').count()
    for genre in ['game','show','look','make','visit']:
        sel.select_option(genre)
        work={k for k,v in rows if v==genre};seen=set()
        for i in range(0,len(work),3):
            group=peek()
            assert len(group)==3 and set(group)<=work,(genre,group)
            if i+3<=len(work):assert not seen&set(group)
            seen.update(group)
            check(p);t.enter('atlasDeal')
        assert seen==work
    assert e('JSON.stringify([S.clues,S.tasks,S.river.flags,S.ending,S.stars])')==before
    sel.select_option('game');assert 'rly' in peek()
    shown=peek();p.reload()
    assert sel.input_value()=='game' and peek()==shown
    tap(p,'visit:rly');scene(p,'stadium')
    spot(p,'rly');tap(p,'rlyGo');c('rlyHit',0)
    p.keyboard.press('Escape');tap(p,'web')
    t.route('atlas')
    assert e("S.tasks.rly.path==='U'")
    assert sel.input_value()=='game'
    sel.select_option('more')
    assert peek()==['rly'] and not p.is_visible('[data-act=atlasDeal]')
    p.reload();assert peek()==['rly'] and sel.input_value()=='more'
    t.click('[data-trip=rly]');t.route('rlyStart')
    assert p.is_visible('#web.qb-on .rly') and e("S.tasks.rly.path==='U'")
    for code in 'UDUHDUUUHUDUDH':c('rlyHit','UDH'.index(code))
    p.locator('[data-act=rlySet]').first.wait_for()
    c('back');t.route('atlas')
    assert sel.input_value()=='all' and 'skf' in peek()
    sel.select_option('game')
    assert p.is_visible('[data-trip=rly] canvas[data-original=rly]')
    assert not e("S.ending||S.clues.path||S.tasks.race")
    print('按玩法换组、只看未完、刷新、收齐后合照和返回通过',flush=True)


def workshop(p):
    t=start(p);e=p.evaluate
    t.url('nav.qc/atlas')
    tap(p,'work:jug')
    t.cmd('jugPick',0);t.cmd('jugPick',2)
    assert e('S.tasks.jug.count===1')
    t.cmd('back')
    p.locator('#at-bag').select_option('more')
    p.reload()
    t.click('[data-trip=jug]');t.route('jugTray')
    assert p.is_visible('#web.qb-on .jug') and e('S.tasks.jug.count===1')
    tap(p,'benchClose');t.cmd('back');t.route('atlas')
    t.click('[data-trip=jug]');t.route('jugTray')
    assert not p.is_visible('#web.qb-on') and e('S.tasks.jug.count===1')
    tap(p,'benchOpen');t.cmd('back');t.route('atlas')
    t.click('[data-trip=jug]');t.route('jugTray')
    assert p.is_visible('#web.qb-on .jug')
    print('续实物、明确选原帖、重新切近景后都按原样返回',flush=True)


def sizes(p):
    t=start(p);t.url('nav.qc/atlas')
    for w,h,z in [(1366,768,1),(1024,600,1),(844,390,1),(390,844,1),(360,640,1.25),(320,675,2)]:
        p.set_viewport_size({'width':w,'height':h})
        if z!=1:t.cmd('settings',area='#tray ');t.cmd('size',z);t.cmd('close')
        p.locator('.at-trip canvas').first.wait_for()
        check(p)
        n=p.locator('.at-trip').evaluate_all("""els=>els.filter(el=>{const b=el.getBoundingClientRect(),box=paper.getBoundingClientRect();return b.top>=box.top-1&&b.bottom<=box.bottom+1}).length""")
        print(w,h,z,n,'张在首屏',flush=True)
        assert n>=(1 if z>1 else 3),(w,h,z,n)



def recall(p):
    t=start(p);e=p.evaluate;t.url('nav.qc/atlas')
    p.locator('.at-icon>canvas[width="112"]').first.wait_for(state='attached',timeout=3000)
    # 翻过的页会留着已经画好的小图，先查首次打开是否按需绘制。
    assert p.locator('.at-icon>canvas[width="112"]').count()<20
    show_stop(t,'impr')
    height=e('paper.scrollHeight')
    mid=p.locator('.at-stop[data-stop=impr]')
    mid.scroll_into_view_if_needed()
    mid.locator('canvas[width="112"]').wait_for(timeout=3000)
    assert abs(e('paper.scrollHeight')-height)<=1
    y=mid.bounding_box()['y']
    mid.locator('.at-icon').click();t.cmd('back')
    mid.locator('canvas[width="112"]').wait_for(timeout=3000)
    assert abs(mid.bounding_box()['y']-y)<3
    t.cmd('top');t.cmd('atlasLocate')
    assert e("document.activeElement.id==='at-term'")
    p.fill('#at-term','桥湾百店')
    p.press('#at-term','Enter')
    assert p.locator('.at-stop').count()==1
    t.cmd('atlasClear');t.cmd('atlasArea',4)
    tap(p,'places');scene(p,'city')
    assert p.inner_text('#rvTitle')=='江面电台'
    tap(p,'walk:bridge');scene(p,'bridge')
    tap(p,'web');t.route('atlas')
    assert e("here().atlasArea===4")
    print('延迟绘制不跳行，原位返回，保留所选街区上街',flush=True)


if __name__=='__main__':
    with browser_pool():
        for test in (regions,debut,shuffle,choose,workshop,sizes,recall):
            if len(sys.argv)==1 or test.__name__ in sys.argv[1:]:
                with game() as p:test(p)
