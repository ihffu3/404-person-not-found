"""木织机的提线、翻面、回到街上、两处任务本和跨页续织。"""
from play import Player,game
from river import tap,spot,scene
from desk import PROBE,backup,put
from waterfront import arrive
import sys


PATTERNS=((1,2,1),(3,6,12,9),(24,12,6,3,6,12,24))


def model(p):
    stats=p.evaluate("""patterns=>{
        const m=Q.weaving,g=QCWorld.warp;
        const yes=(v,info)=>{if(!v)throw Error(info)},valid=Q.goodWeaving;
        let n=0,good=0;
        yes(valid(m.blank()),'blank');
        for(const [table,pattern] of patterns.entries()){
            const w=[2,4,6][table];
            for(let i=0;i<pattern.length;i++)for(let k=0;k<1<<w;k++){
                const d={...m.blank(),table,level:table,n:i,lift:k};
                const ok=k===pattern[i];
                yes(valid(d)&&m.ready(d)===ok,'step '+[table,i,k]);n++;
                const row=m.expand(table,k);
                let rev=g.face(row,true);
                yes(g.face(rev,true)===row,'flip twice');
                for(let j=0;j<12;j++){
                    yes((row>>j&1)===(k>>(j%w)&1),'treadle '+j);
                    yes((row>>j&1)!==(rev>>(11-j)&1),'flip '+j)
                }
                if(ok)good++
            }
        }
        const d={...m.blank(),level:4,table:-1,clip:true};
        for(const diff of [{level:false},{table:'0'},{n:1},{palette:6},{clip:'false'},{flip:2},
            {design:[1,2]},{design:[1,2,63]},{design:[1,2,0]},{design:Array(13).fill(2)},
            {table:3,level:2,clip:false},{rows:[7]},{lift:1},{table:2,n:7},{table:0,lift:4},
            {table:3,lift:64},{level:3},{level:9},{level:0,clip:false},{level:1,table:2,clip:false}]){
            yes(!valid({...d,...diff}),JSON.stringify(diff))
        }
        const free={...d,table:3};
        for(let i=0;i<64;i++){
            free.lift=i;
            yes(valid(free)&&m.ready(free)===(i>0&&i<63),'free '+i)
        }
        free.rows=Array(12).fill(42);free.lift=1;
        yes(valid(free)&&!m.ready(free),'row cap');
        const art=new Set();
        for(let i=0;i<6;i++)for(let f of [false,true]){
            d.palette=i;d.flip=f;
            art.add(g.photo(d).toDataURL())
        }
        yes(art.size===12,'colour / face');
        yes(!S.tasks.wve&&!Q.weavePrint()&&!Q.hasEcho('wvePage'),'preview leak');
        return [n,good,art.size]
    }""",PATTERNS)
    assert stats==[524,14,12],stats
    print('524 组踏板与 64 组自由织法，翻面、12 张书签图样与无效存档通过',flush=True)


def work(p):
    t=arrive(p,6,'mill');c=t.cmd;e=p.evaluate
    spot(p,'shade');tap(p,'walk:tailor');scene(p,'tailor')
    still=lambda:e("QCWorld.stillFrame('tailor').toDataURL()")
    field=still()
    spot(p,'lamp');tap(p,'wveLight')
    assert still()!=field and e('S.river.flags.wveLight')
    field=still();spot(p,'wve');tap(p,'wveGo')
    assert not e("S.tasks.wve||Q.atlasEntries().find(r=>r.key==='wve').last")
    def sound(name):
        p.wait_for_function("n=>usedAudio.some(a=>a.tag===n&&a.currentTime>0&&!a.error)",arg=name)
    cv=p.locator('#rvPanel .wve canvas')
    cv.press('1');sound('treadle');cv.press('Space')
    sound('swisht');sound('weft')
    assert e("S.tasks.wve.n===1&&S.tasks.atlas.book[0].field")
    p.keyboard.press('Escape');p.reload();scene(p,'tailor')
    assert e('S.tasks.wve.n===1&&S.tasks.wve.lift===1')
    spot(p,'wve');tap(p,'wveGo')
    def step(mask):
        flip=e('S.tasks.wve.lift')^mask
        for i in range(6):
            if flip&(1<<i):cv.press(str(i+1))
        cv.press('Space')
    step(2);step(1)
    assert e("Q.hasEcho('typSlip-5')") and still()!=field
    for picks in PATTERNS[1:]:
        c('wveNext')
        for mask in picks:step(mask)
    assert not e("Q.weavePrint()")
    c('wveFlip');c('wveClip')
    assert e("S.tasks.wve.level===4&&S.tasks.wve.clip&&usedAudio.every(a=>!a.error)")
    p.keyboard.press('Escape');scene(p,'tailor')
    first=still();spot(p,'book');tap(p,'wveSide')
    assert still()!=first and e('!S.tasks.wve.flip')
    spot(p,'wve');tap(p,'wveGo');p.locator('.wve-links [data-go="wvePage"]').click()
    t.route('wvePage');assert p.is_visible('#r-wvePage .wve-note')
    photo=e("Q.weavePrint().toDataURL()")
    saved=backup(t);put(p,saved);c('loadOK')
    assert e("S.tasks.wve.clip") and photo==e("Q.weavePrint().toDataURL()")
    c('notebook',area='#status ');assert p.is_visible('#inside canvas.wve-mark');c('close')
    tap(p,'visit:wve');scene(p,'tailor')
    spot(p,'wve');tap(p,'game:wve')
    assert p.is_visible('#web.qb-on .wve')
    c('wveClip');assert not p.locator('#memo canvas.wve-mark').count()
    tap(p,'visit:wve');spot(p,'exit');scene(p,'mill')
    assert not e('S.tasks.pul||S.tasks.typ||S.ending||S.clues.path')
    print('厂房小路、台灯、键盘、三种音效、书页、回信、导入与任务本通过',flush=True)


def papers(p):
    t=arrive(p,6,'tailor')
    for part,link in [('box','typThread-2'),('owner','typSlip')]:
        spot(p,part);tap(p,'page:'+link)
        t.route(link.split('-')[0])
        back=p.locator('#r-'+link+' [data-w="walk:tailor"]')
        assert back.is_visible(),link
        p.reload()
        assert back.is_visible(),link
        back.click();scene(p,'tailor')
    tap(p,'web')
    for link in ['typThread-2','typSlip']:
        t.url(p.evaluate('id=>address(id)',link))
        t.route(link.split('-')[0])
        assert not p.locator('#paper [data-w="walk:tailor"]').count()
    assert not p.evaluate('S.tasks.wve||S.tasks.typ||S.clues.path||S.ending')
    print('从线卡箱和店主去打字课原楼，重载后能回改衣铺，正常读帖不加按钮',flush=True)


def seam(p):
    t=arrive(p,6,'tailor');e=p.evaluate;c=t.cmd
    spot(p,'wve');tap(p,'wveGo')
    assert p.is_visible('.wve-pad .wve-hint[data-val="0"]')
    lamp=lambda:p.locator('.wve button.wve-ok:visible').count()
    assert lamp()==0
    c('wveLift',0)
    assert lamp()==1 and not e("Q.hasEcho('typSlip-5')")
    p.keyboard.press('Escape');tap(p,'web');p.reload()
    c('atlasResume','wve',area='#jobList ');t.route('wveLoom')
    assert p.is_visible('#web.qb-on .wve') and e('S.tasks.wve.lift===1&&!S.tasks.wve.n')
    cv=p.locator('.wve canvas')
    cv.press('Space')
    assert e('S.tasks.wve.n===1')
    # 送梭动画尚未演完就关闭工作台。重新打开不能漏织、重织。
    tap(p,'benchClose');t.cmd('back')
    c('atlasResume','wve',area='#jobList ');t.route('wveLoom')
    assert e("S.tasks.wve.n===1")
    assert not p.is_visible('#web.qb-on') and p.is_visible('#paper .qr-source[open] .quote-text')
    tap(p,'benchOpen');assert p.is_visible('#web.qb-on .wve')
    cv.press('Backspace')
    assert e("S.tasks.wve.n===0&&S.tasks.wve.lift===1")
    c('wveLift',1);c('wveHint')
    assert not lamp() and '2' in p.inner_text('.wve-line')
    c('wveLift',1);assert lamp()==1
    t.url('nav.qc/atlas')
    p.locator('#at-bag').select_option('more')
    t.click('[data-trip=wve]')
    assert p.is_visible('#web.qb-on .wve') and e("S.tasks.wve.lift===1")
    snapshot=e('JSON.stringify(S.tasks.wve)')
    c('notebook',area='#status ')
    assert p.is_visible('#inside [data-job=wve]') and not p.locator('canvas.wve-mark').count()
    c('close')
    assert snapshot==e('JSON.stringify(S.tasks.wve)') and not e("S.clues.path||S.ending")
    print('首梭前从便签续玩、过梭时离开、键盘拆线、街坊图和任务本通过',flush=True)


def touch(w,h,z):
    with game(w,h,is_mobile=True,has_touch=True,reduced_motion='reduce') as p:
        t=Player(p);c=t.cmd;e=p.evaluate
        c('start');tap(p,'simplify')
        if z!=1:
            c('settings',area='#tray ');c('size',z);c('close')
        t.url(e("address('wveLoom')"))
        art=p.locator('#paper .wve canvas:visible')
        def check():
            bad=p.locator('#paper,.wve,.wve button,.wve-side,.wve-keys,.wve-line,.wve-links,.wve-head').evaluate_all(
                'els=>els.filter(el=>el.scrollWidth>el.clientWidth+2).map(el=>[el.className||el.tagName,el.scrollWidth,el.clientWidth])')
            assert not bad,(w,h,z,bad)
        session=p.context.new_cdp_session(p)
        def slide(left,frac=1,cancel=False):
            art.scroll_into_view_if_needed()
            box=art.bounding_box()
            def at(n):return dict(x=box['x']+box['width']*(.095+.81*(1-frac*n if left else frac*n)),y=box['y']+box['height']*.41)
            for kind,points in [('touchStart',[at(0)]),('touchMove',[at(.4)]),('touchMove',[at(1)]),('touchCancel' if cancel else 'touchEnd',[])]:
                session.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=points))
        for j,picks in enumerate(PATTERNS):
            if j:c('wveNext')
            check()
            for i,n in enumerate(picks):
                dif=e('S.tasks.wve?.lift||0')^n
                for k in range(6):
                    if dif&(1<<k):c('wveLift',k)
                if j==0 and not i:
                    slide(True);slide(False,.2);slide(False,1,True)
                    assert e('S.tasks.wve.n===0')
                slide(bool(i%2))
                assert e('S.tasks.wve.n')==(i+1)%len(picks),(w,j,i,e('S.tasks.wve'))
            check()
        c('wveFlip');check();c('wveClip');check()
        assert e('S.tasks.wve.level===4&&S.tasks.wve.clip')
        c('wveNew');check();c('wveLift',0)
        for j in range(12):slide(bool(j%2))
        assert e("S.tasks.wve.rows.length===12")
        c('wveKeep');check();p.reload();check()
        assert e('S.tasks.wve.design.length===12')
        print('触屏、取消、横穿、翻面、十二梭收边',w,h,z,flush=True)


if __name__=='__main__':
    if '--touch' not in sys.argv:
        with game(init=PROBE) as p:
            model(p);work(p)
        with game() as p:seam(p)
        with game() as p:papers(p)
    if '--run' not in sys.argv:
        for size in [(390,844,1),(844,390,1),(360,640,1.25),(320,675,2)]:touch(*size)
