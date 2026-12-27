"""南堤重聚接力的接靴、判定、实跑、现场和沿途来信。"""
from play import Player,game
from river import tap,spot,scene
from desk import PROBE,backup,put
from waterfront import arrive
import sys

HIGH='UUDUHDUUUHUDUDH'
LOW='UUDDHDUDUHDDUDH'


def sprint(p):
    t=Player(p);e=p.evaluate;c=t.cmd
    t.url(e("address('rlyStart')"))
    for key in HIGH:c('rlyHit','UDH'.index(key))
    c('rlyRace')
    def watch():
        e("""()=>{
            const a=QCWorld.embank,draw=a.draw;
            a.draw=(canvas,o)=>{if(o.challenge)window.cursor=o.p;return draw(canvas,o)}
        }""")
    def signal(i):
        return e("""i=>new Promise((resolve,reject)=>{
            const stop=performance.now()+6000;
            function tick(){
                const n=QCWorld.relayCourse.station(i)-window.cursor;
                if(n<=83)return resolve(n);
                if(performance.now()>stop)return reject(Error('missed: '+n));
                requestAnimationFrame(tick)
            }
            tick()
        })""",i)
    def hit(i):
        lead=signal(i)
        p.keyboard.press(dict(U='ArrowUp',D='ArrowDown',H='ArrowRight')[LOW[i]])
        return round(lead)
    def wait_until(n):
        p.wait_for_function('n=>S.tasks.rly.trial?.length===n',arg=n,timeout=5000)
    frame=lambda:e("document.querySelector('.rly canvas').toDataURL()")
    track=p.locator('.rly canvas:visible')
    watch()
    assert not p.is_visible('[data-act=rlyGhost]')
    track.press('Space');p.wait_for_timeout(230)
    e("window.dispatchEvent(new Event('blur'))")
    snap=frame();p.wait_for_timeout(430)
    assert snap==frame() and e('S.tasks.rly.trial.length===0')
    track.press('Space');start=hit(0)
    wait_until(1);c('rlyToggle')
    saved=e('S.tasks.rly.trial');p.reload()
    assert saved==e('S.tasks.rly.trial') and e("document.querySelector('[data-act=rlyHit]').disabled")
    watch();track.press('Space')
    leads=[start]+[hit(i) for i in range(1,15)]
    p.locator('.rly [data-act=rlyHome]').wait_for(timeout=4000)
    best=e('S.tasks.rly.best')
    result=e('QCWorld.relayCourse.score(S.tasks.rly.best)')
    assert result['ok']==15 and result['peak']==15 and e('S.tasks.rly.bits===63&&S.tasks.rly.shelf===0'),(leads,best,result)
    c('rlyHome');c('rlyRace')
    ghost=frame();c('rlyGhost');assert frame()!=ghost
    c('rlyGhost');assert frame()==ghost
    track.press('Space');wait_until(1);c('rlyToggle')
    assert e('S.tasks.rly.trial')==[0] and e('S.tasks.rly.best')==best
    c('rlyQuit')
    p.reload();assert e('S.tasks.rly.trial') is None and e('S.tasks.rly.best')==best
    print('连续跑实际按键、中途失焦、存档恢复、影子和保留纪录通过',result,flush=True)


def stadium(p):
    t=arrive(p,7,'kiosk');e=p.evaluate;c=t.cmd
    spot(p,'typo');tap(p,'walk:stadium');scene(p,'stadium')
    pic=lambda:e("QCWorld.stillFrame('stadium').toDataURL()")
    def sound(tag):
        p.wait_for_function("tag=>usedAudio.some(o=>o.tag===tag&&o.currentTime>0&&!o.error)",arg=tag)
    def act(k):c('rlyHit','UDH'.index(k))
    field=pic()
    spot(p,'peg');tap(p,'rlyPlug')
    assert e('S.river.flags.rlyLights') and field!=pic()
    spot(p,'rly');tap(p,'rlyGo')
    act('D');sound('catchpin')
    act('U');sound('heel')
    act('U');act('D');act('U');sound('gems')
    act('H');sound('passboot')
    p.keyboard.press('Escape');p.reload();scene(p,'stadium')
    assert e('S.tasks.rly.path')==HIGH[:5]
    morning=pic();spot(p,'rly');tap(p,'rlyGo')
    for ch in HIGH[5:]:act(ch)
    sound('ovation')
    assert pic()!=morning and e("usedAudio.every(a=>!a.error)")
    p.keyboard.press('Escape');scene(p,'stadium')
    sign=pic();spot(p,'mums');tap(p,'rlyFlip')
    palm=pic();assert sign!=palm and e('S.river.flags.rlyPalm')
    spot(p,'rly');tap(p,'rlyGo')
    p.locator('.rly-links [data-go="raceMeet-2"]').click()
    t.route('raceMeet');assert p.is_visible('#r-raceMeet-2 .rly-note')
    photo=e('Q.relayPrint().toDataURL()')
    blob=backup(t);put(p,blob);c('loadOK')
    assert pic()==palm and photo==e('Q.relayPrint().toDataURL()')
    tap(p,'visit:rly');scene(p,'stadium')
    spot(p,'rly');tap(p,'game:rly')
    assert p.is_visible('#web .rly') and p.is_visible('[data-act=rlySet]')
    tap(p,'visit:rly');scene(p,'stadium')
    spot(p,'exit');scene(p,'kiosk')
    assert not e("S.tasks.race||S.clues.path||S.tasks.ndl||S.ending")
    print('报亭、开灯、动作音效、刷新、终点掌声、翻牌、回信和读档通过',flush=True)


def model(p):
    stats=p.evaluate("""()=>{
        const n=QCWorld.relayCourse,a=QCWorld.embank,r=QCWorld.runner;
        const set=new Set(),canvas=QCWorld.paperCanvas(),g=QCWorld.ink(canvas.getContext('2d'),83);
        function check(cond,what){if(!cond)throw Error(what)}
        let count=0,poses=0;
        for(let i=0;i<15;i++){
            const event=n.course[i];
            for(const ch of 'UDH'){
                const w={U:35,D:33,H:38,F:ch==='D'?41:36}[event];
                const correct=ch===event||event==='F'&&ch!=='H';
                for(let k=0;k<186;k++){
                    const v=n.encode(ch,k),hit=n.hit(i,v);
                    check(hit.ok===(correct&&Math.abs(k-78)<=w),'hit '+[i,ch,k]);
                    check(hit.clean===(correct&&Math.abs(k-78)<=12),'clean');
                    check(n.decode(v).lead===k&&n.decode(v).ch===ch,'trace');count++
                }
            }
            if(i===4||i===9){
                for(let d=-28;d<=28;d++){
                    const [u,v]=r.pass(g,150,215,n.station(i)+d,n.leg(i),d,true);
                    check(Math.hypot(u[0]-v[0],u[1]-v[1])<.01,'pass '+[d,u,v]);poses++
                }
            }
        }
        for(let s=0;s<8;s++){
            const d=n.blank(),ideal=[];
            for(let i=0;i<15;i++){
                const take=(s>>n.leg(i))&1;
                const key=n.course[i]==='F'?'UD'[take]:n.course[i];
                const bad=key==='H'?'D':'H';
                const snap=JSON.stringify(d);
                check(!n.step(d,bad)&&JSON.stringify(d)===snap,'wrong input');
                check(n.step(d,key)&&n.validate(d),'guide '+i);
                ideal.push(n.encode(key,78));
            }
            set.add(a.photo(d).toDataURL());
            check(d.shelf===s&&n.won(d),'shelf');
            d.trial=[];
            for(const v of ideal){n.log(d,v);check(n.validate(d),'best')}
            check(n.score(d.best).total===1800,'points');
            d.trial=[];for(let t=0;t<15;t++)n.log(d,0);
            check(n.score(d.best).total===1800&&!d.trial,'missed');
            for(const bad of [{path:'X'},{path:d.path+'U'},{bits:0},{shelf:8},{best:[1]},
                    {best:Array(15).fill(559)},{trial:ideal},{trial:[-1]},{trial:[.1]},
                    {extra:{j:3,s:''}},{extra:{j:1,s:'H'}},{extra:{j:1,s:'D'},trial:[]}]){
                check(!n.validate({...d,...bad}),'invalid '+JSON.stringify(bad))
            }
        }
        return [count,poses,set.size]
    }""")
    assert stats==[8370,114,8],stats
    print('8370 个输入时机、114 个交接姿态、全部 8 张合照和存档校验通过',flush=True)


def touch(w,h,z):
    with game(w,h,is_mobile=True,has_touch=True,reduced_motion='reduce') as p:
        t=Player(p);c=t.cmd;e=p.evaluate
        c('start');tap(p,'simplify')
        if z!=1:
            c('settings',area='#tray ');c('size',z);c('close')
        t.url(e("address('rlyStart')"))
        art=p.locator('#paper .rly canvas:visible')
        s=p.context.new_cdp_session(p)
        def check():
            bad=p.locator('#paper,.rly,.rly button,.rly-side,.rly-head,.rly-keys,.rly-cabinet,.rly-line,.rly-links').evaluate_all(
                'els=>els.filter(el=>el.scrollWidth>el.clientWidth+2).map(el=>el.className||el.tagName)')
            assert not bad,(w,h,z,bad)
        def slide(dx,dy):
            art.scroll_into_view_if_needed()
            box=art.bounding_box()
            def at(n):return dict(x=box['x']+box['width']*(.5+dx*n),y=box['y']+box['height']*(.5+dy*n))
            for kind,touches in [('touchStart',[at(0)]),('touchMove',[at(.4)]),('touchMove',[at(1)]),('touchEnd',[])]:
                s.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=touches))
        for i,k in enumerate(LOW):
            check();slide(*{'U':(0,-.3),'D':(0,.3),'H':(.29,0)}[k])
            assert e('S.tasks.rly.path')==LOW[:i+1],(w,i,k)
        assert e('S.tasks.rly.bits===42&&S.tasks.rly.shelf===7') and not p.is_visible('[data-act=rlyRace]')
        check();c('rlyLegs');check();c('rlyReplay',2);check();c('rlyQuit')
        assert not e('S.tasks.rly.extra')
        print('减动效、滑动跑三棒、挑棒和合照',w,h,z,flush=True)


if __name__=='__main__':
    if '--touch' not in sys.argv:
        with game(init=PROBE) as p:
            model(p);stadium(p)
        with game() as p:sprint(p)
    if '--run' not in sys.argv:
        for size in [(390,844,1),(844,390,1),(360,640,1.25),(320,675,2)]:touch(*size)
