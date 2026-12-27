"""立体书。核对所有纸景和伞，实际从渡船及原帖翻阅。"""
from play import Player,game
from river import tap,spot,scene
from desk import PROBE,backup,put
from waterfront import arrive


def views(p):
    rows=p.evaluate("""()=>{
        const a=QCWorld.foldBook,read=Q.popupBook.read();
        const d={...read},frames=[];
        for(const j of [0,1,2,3]){
            d.j=d.done=j;
            if(j===3)d.first=0;
            const pics=new Set();
            for(let h=0;h<=(j===3?2:0);h++){
                if(j===3)d.ink=h;
                for(let i=0;i<=a.limits[j];i++){
                    d[a.names[j]]=i;
                    if(!Q.goodBookFold(d))throw Error(JSON.stringify(d));
                    pics.add(a.print(d).toDataURL())
                }
            }
            frames.push(pics.size)
        }
        const pages=new Set();
        for(let i=0;i<=10;i++){
            const c=QCWorld.paperCanvas(480,308);
            a.render(c,d,{open:i/10});pages.add(c.toDataURL())
        }
        const b={...read,j:2,done:2,pair:true,look:5,first:1};
        const c=a.print(b,{pair:true}),k=c.getContext('2d');
        const swatch=(x,y)=>Array.from(k.getImageData(x,y,1,1).data);
        if(swatch(40,70)[1]<=swatch(260,70)[1])throw Error('wrong order');
        return [...frames,pages.size]
    }""")
    assert rows==[7,16,7,21,11],rows
    print('全部 51 种构图各不相同，11 档开合及照片次序通过',flush=True)


def ship(p):
    t=arrive(p,1,'cabin');e=p.evaluate;c=t.cmd
    def frame():
        return e("""()=>{const x=QCWorld.stillFrame('cabin').getContext('2d');
          return Array.from(x.getImageData(23,193,68,49).data)}""")
    book=p.locator('.bkp canvas:visible')
    def photo():return e('Q.popBookPrint().toDataURL()')
    def on_paper():return book.evaluate('c=>c.toDataURL()')
    def sound(tag):
        p.wait_for_timeout(115)
        assert e("tag=>usedAudio.some(o=>o.tag===tag&&o.currentTime>0)",tag),tag
    def step(n):
        for i in range(n):c('bkpMove',1)
    initial=frame()
    spot(p,'bkp');tap(p,'cabBook')
    sound('popbook');a=on_paper();p.wait_for_timeout(525);assert a!=on_paper()
    assert p.is_visible('.bkp-guide[data-val="1"]')
    step(4);sound('notch')
    assert p.is_visible('.bkp-ready [data-act=bkpCheck]')
    c('bkpCheck');sound('snip')
    c('bkpGo',1);book.press('ArrowRight');book.press('ArrowRight')
    p.keyboard.press('Escape');p.reload();scene(p,'cabin')
    spot(p,'bkp');tap(p,'cabBook')
    assert e('S.tasks.bkp.turn===2')
    step(2);c('bkpCheck');sound('chime');c('bkpGo',2)
    step(4);c('bkpCheck');book.press('Space')
    assert e('S.tasks.bkp.first===0&&S.tasks.bkp.pair')
    c('bkpCheck');c('bkpGo',3)
    c('bkpPaint',2);book.press('End');c('bkpCheck');assert initial!=frame()
    green=photo();op=frame()
    c('bkpPaint',0);assert green!=photo() and op!=frame()
    final=photo();stamp=frame()
    p.locator('.bkp-mail [data-go="skfType-4"]').click()
    t.route('skfType');assert p.is_visible('#r-skfType-4 .bkp-note')
    blob=backup(t);put(p,blob);c('loadOK')
    assert photo()==final and stamp==frame()
    tap(p,'visit:bkp');scene(p,'cabin')
    spot(p,'bkp');tap(p,'game:bkp')
    assert p.is_visible('#web .bkp') and photo()==final
    tap(p,'visit:bkp');scene(p,'cabin')
    spot(p,'exit');scene(p,'rails')
    assert not e("S.tasks.skf||S.tasks.paw||S.clues.path")
    print('船舱长凳、升降、接手翻页、声音、关闭恢复、换伞、来信、导入和网页版通过',flush=True)


def touch(w,h,z):
    with game(w,h,is_mobile=True,has_touch=True,reduced_motion='reduce') as p:
        t=Player(p);e=p.evaluate;c=t.cmd
        c('start');tap(p,'simplify')
        if z!=1:
            c('settings',area='#tray ');c('size',z);c('close')
        t.url(e("address('bkpBook')"))
        art=p.locator('.bkp canvas').first;session=p.context.new_cdp_session(p)
        def fits():
            over=p.locator('.bkp,.bkp-info,.bkp button,.bkp-row,.bkp-mail,.bkp-note,.bkp-talk,#paper').evaluate_all(
                'els=>els.filter(el=>el.scrollWidth>el.clientWidth+2).map(el=>el.className)')
            assert not over,(w,h,z,over)
        def slide(x,u,y=282):
            art.scroll_into_view_if_needed();b=art.bounding_box()
            def at(t):
                return dict(x=b['x']+b['width']*(x+(u-x)*t)/480,y=b['y']+b['height']*y/308)
            for kind,touches in [('touchStart',[at(0)]),('touchMove',[at(.4)]),('touchMove',[at(1)]),('touchEnd',[])]:
                session.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=touches))
        def next_page():
            p.locator('.bkp-action [data-act=bkpGo]').tap()
        def check():p.locator('.bkp [data-act=bkpCheck]').tap()
        fits();slide(51,303);assert e('S.tasks.bkp.lift===4')
        check();next_page();fits();slide(51,152)
        assert e("S.tasks.bkp.turn===4")
        check();next_page();fits()
        slide(45,311,172);assert e('S.tasks.bkp.look>=5')
        check();fits();slide(96,381,132)
        assert e('S.tasks.bkp.first===0')
        check();fits();next_page();fits()
        c('bkpPaint',0);slide(240,429);check();fits()
        assert e('S.tasks.bkp.done===4&&S.tasks.bkp.lean===6')
        p.reload();fits()
        assert art.evaluate('el=>{let t=QCWorld.paperCanvas(480,308);QCWorld.foldBook.render(t,S.tasks.bkp);return el.toDataURL()===t.toDataURL()}')
        t.link('skfType-4','.bkp-mail ');fits()
        assert p.locator('.bkp-note canvas').evaluate('a=>a.toDataURL()===Q.popBookPrint().toDataURL()')
        print(w,h,z,'触摸拉片、相片换位、快速连点、减动效读回一致',flush=True)


if __name__=='__main__':
    with game(init=PROBE) as p:
        views(p);ship(p)
    touch(390,844,1)
    touch(320,675,2)
