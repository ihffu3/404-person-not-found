"""北门针织厂。反向遍历每个可达局面，复核一步提示，再从天台徒步去戏台。"""
from play import Player,game
from river import tap,spot,scene
from desk import PROBE,backup,put
from waterfront import arrive


def all_states(p):
    stats=p.evaluate("""()=>{
        const q=QCWorld.rig,art=QCWorld.dumbwaiter;
        const check=(yes,why)=>{if(!yes)throw Error(why)};
        const id=s=>s.p+32*s.mask;
        const scores=[];
        for(const [j,l] of q.levels.entries()){
            const start=q.run(l,''),queue=[[start,'']],seen=new Map([[id(start),'']]);
            const rev=new Map(),ends=[];
            for(const [s,path] of queue){
                if(q.complete(l,s)){ends.push(id(s));continue}
                for(const ch of q.dirs){
                    const next=q.move(l,s,ch);
                    if(!next)continue;
                    const key=id(next);
                    if(!rev.has(key))rev.set(key,[]);
                    rev.get(key).push(id(s));
                    if(!seen.has(key)){seen.set(key,path+ch);queue.push([next,path+ch])}
                }
            }
            check(ends.length===1,'goal '+j);
            const todo=ends.slice(),dist=new Map([[ends[0],0]]);
            for(const key of todo){
                for(const n of rev.get(key)||[])if(!dist.has(n)){
                    todo.push(n);dist.set(n,dist.get(key)+1)
                }
            }
            check(seen.size===dist.size,'dead end '+j);
            let max=0;
            for(const [s,path] of queue){
                const hint=q.guide(l,s),len=dist.get(id(s));
                check(hint.length===len,'not shortest '+j+':'+path);
                const d={...q.blank(),j,got:j,best:q.levels.slice(0,j).map(k=>k.min)};
                for(const key of path+hint)check(q.play(d,key)&&q.validate(d),'invalid progress '+j+':'+path);
                check(d.got===j+1&&q.complete(l,q.run(l,d.path)),'bad end '+j+':'+path);
                check(!q.play(d,'L'),'end can move');
                max=Math.max(max,len);
                const a=art.where(l,s.p,0),b=art.where(l,s.p,1);
                const c=art.where(l,l.home,0),v=art.where(l,l.home,1);
                check(a[0]<240&&b[0]>240&&Math.abs(a[1]+b[1]-c[1]-v[1])<=1,'rope mismatch')
            }
            scores.push([seen.size,dist.get(id(start)),max])
        }
        const d=q.blank(),path='UD'.repeat(550)+'UURR';
        for(const key of path)check(q.play(d,key)&&q.validate(d),'long round');
        check(d.base>0&&d.best[0]===path.length,'loop erased a move');
        check(!q.validate({...d,path:d.path+'D'}),'post-win move');
        check(!q.validate({...d,path:'UD'.repeat(97)}),'size');
        return scores
    }""")
    assert [x[1] for x in stats]==[4,10,14,12,14,16],stats
    print(sum(x[0] for x in stats),'个局面，全可收齐，提示步数最短，1104 步折返后记录完整',stats,flush=True)


def site(p):
    t=arrive(p,6,'roof')
    e=p.evaluate;c=t.cmd
    spot(p,'rope');tap(p,'walk:mill');scene(p,'mill')
    def stamp():
        return e("QCWorld.stillFrame('mill').toDataURL()")
    def poster():
        return e("Q.pulleyPrint().toDataURL()")
    def sound(tag):
        p.wait_for_timeout(110)
        assert e("tag=>usedAudio.some(o=>o.tag===tag&&o.currentTime>0)",tag),tag
    start=stamp()
    spot(p,'shade');tap(p,'pulBlue');raised=stamp()
    assert start!=raised and e('S.river.flags.pulBlue')
    spot(p,'pul');tap(p,'pulGo')
    p.keyboard.press('ArrowRight');sound('catchpin')
    assert not e('S.tasks.pul')
    p.keyboard.press('ArrowUp');sound('spoon')
    c('pulStep',0);sound('ratchet')
    assert e("S.tasks.pul.path==='UU'")
    p.keyboard.press('Escape');p.reload();scene(p,'mill')
    spot(p,'pul');tap(p,'pulGo')
    c('pulStep',3);c('pulStep',3);sound('lid')
    assert raised!=stamp() and e('S.tasks.pul.got===1')
    before=p.locator('.pul canvas').evaluate('c=>c.toDataURL()')
    p.wait_for_timeout(660)
    assert before!=p.locator('.pul canvas').evaluate('c=>c.toDataURL()')
    first=poster()
    c('pulRound',1);c('pulStep',3);tap(p,'resume')
    spot(p,'dish');tap(p,'pulMeal');c('pulReturn')
    assert e("S.tasks.pul.path==='R'")
    for ch in 'LUUUDRRUR':c('pulStep','UDLR'.index(ch))
    assert e('S.tasks.pul.got===2') and first!=poster()
    c('pulAlbum');c('pulMenu',0);supper=stamp();photo=poster()
    p.locator('.pul-mail [data-go="winTap-2"]').click()
    t.route('winTap');assert p.is_visible('#r-winTap-2 .pul-note')
    blob=backup(t);put(p,blob);c('loadOK')
    assert supper==stamp() and photo==poster()
    tap(p,'visit:pul');scene(p,'mill')
    spot(p,'exit');scene(p,'roof')
    assert not e('S.clues.path||S.ending||S.tasks.win')
    print('天台入口、拉帘、碰停、收碗、棘轮、开饭声、送餐动画、半途续玩与换桌导档通过',flush=True)


def touch(w,h,z):
    with game(w,h,is_mobile=True,has_touch=True,reduced_motion='reduce') as p:
        t=Player(p);e=p.evaluate;c=t.cmd
        c('start');tap(p,'simplify')
        if z!=1:
            c('settings',area='#tray ');c('size',z);c('close')
        t.url(e("address('pulHall')"))
        canvas=p.locator('.pul canvas').first;d=p.context.new_cdp_session(p)
        def fits():
            over=p.locator('.pul,.pul-info,.pul button,.pul-row,.pul-mail,.pul-note,#paper').evaluate_all(
                'els=>els.filter(el=>el.scrollWidth>el.clientWidth+2).map(el=>el.className)')
            assert not over,(w,h,z,over)
        def slide(x,y,dx,dy):
            canvas.scroll_into_view_if_needed();a=canvas.bounding_box()
            def at(t):
                return dict(x=a['x']+a['width']*(x+t*dx),y=a['y']+a['height']*(y+t*dy))
            for kind,touches in [('touchStart',[at(0)]),('touchMove',[at(.4)]),('touchMove',[at(1)]),('touchEnd',[])]:
                d.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=touches))
        fits();slide(.60,.25,0,.24)
        assert e("S.tasks.pul.path==='U'")
        p.locator('[data-act=pulUndo]:visible').tap();assert e("S.tasks.pul.path===''")
        slide(.12,.68,0,-.25);slide(.12,.55,0,-.24)
        slide(.60,.65,.2,0);slide(.72,.66,.19,0)
        assert e("S.tasks.pul.path==='UURR'&&S.tasks.pul.got===1")
        assert canvas.evaluate('a=>a.toDataURL()===Q.pulleyPrint().toDataURL()')
        fits();c('pulAlbum');fits();c('pulReturn')
        c('pulRound',1);c('pulHint');fits();p.reload();fits()
        t.url(e("address('winTap-2')"));fits()
        assert '没溅在围裙' in p.inner_text('#r-winTap-2 .pul-note')
        print(w,h,z,'触屏反向拉动、撤销、减动效、换关与读信无溢出',flush=True)


if __name__=='__main__':
    with game(init=PROBE) as p:
        all_states(p);site(p)
    touch(390,844,1)
    touch(320,675,2)
