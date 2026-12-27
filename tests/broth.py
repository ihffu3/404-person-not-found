"""三个容器的所有可达水位与提示。另用真实拖动和触摸验证。"""
from play import Player,game
from desk import PROBE
from river import tap,spot,scene


def explore(p):
    t=Player(p)
    t.url('archive.qc/jugTray');t.route('jugTray')
    result=p.evaluate("""()=>{
      S.quiet=true;
      const hit=(name,i='')=>paper.querySelector('.jug [data-act="jug'+name+'"][data-val="'+i+'"]').click();
      const button=i=>paper.querySelector('.jug [data-act=jugPick][data-val="'+i+'"]');
      const fill=()=>[0,1,2].map(i=>Number(button(i).getAttribute('aria-label').match(/[0-9]+/)[0]));
      const rounds=[
       [[8,5,3],[2,3,3]],[[8,5,3],[4,4,0]],[[10,7,3],[5,5,0]]];
      const out=[];
      for(const [idx,[cap,goal]] of rounds.entries()){
        const start=[cap[0],0,0], motions=new Map([[String(start),[]]]),states=[start],next=new Map();
        for(const s of states){
          if(String(s)===String(goal))continue;
          const list=[];
          for(let i=0;i<3;i++)for(let j=0;j<3;j++){
            const n=Math.min(s[i],cap[j]-s[j]);
            if(!n||i===j)continue;
            const x=s.slice();x[i]-=n;x[j]+=n;
            list.push([i,j,x]);
            if(motions.has(String(x)))continue;
            motions.set(String(x),[...motions.get(String(s)),[i,j]]);states.push(x)
          }
          next.set(String(s),list)
        }
        const levels=new Map([[String(goal),0]]);
        for(let n=1;n<=states.length;n++)for(const [u,edges] of next){
          if(!levels.has(u)&&edges.some(z=>levels.get(String(z[2]))===n-1))levels.set(u,n)
        }
        if(states.length!==levels.size)throw Error('不能复原');
        if(idx)hit('Table',idx);
        const play=(i,j)=>{hit('Pick',i);hit('Pick',j)};
        let tested=0;
        for(const s of states){
          if(String(s)===String(goal))continue;
          hit('Reset');
          for(const z of motions.get(String(s)))play(...z);
          if(String(fill())!==String(s)||!Q.goodLadle(S.tasks.jug))throw Error('水位 '+s);
          for(const [i,j,dest] of next.get(String(s))){
            if(String(dest)===String(goal))continue;
            play(i,j);tested++;
            if(String(fill())!==String(dest))throw Error('错倒 '+[s,i,j,dest]);
            hit('Undo');
            if(String(fill())!==String(s))throw Error('退步 '+s)
          }
          hit('Guide');
          const a=[0,1,2].find(i=>button(i).getAttribute('aria-pressed')==='true');
          const b=[0,1,2].find(i=>button(i).classList.contains('jug-aim'));
          const edge=next.get(String(s)).find(z=>z[0]===a&&z[1]===b);
          if(!edge||levels.get(String(edge[2]))!==levels.get(String(s))-1)throw Error('提示绕路 '+s);
        }
        hit('Reset');
        for(const z of motions.get(String(goal)))play(...z);
        if(!Q.goodLadle(S.tasks.jug)||S.tasks.jug.got!==idx+1)throw Error('结账');
        out.push([states.length,tested,levels.get(String(start))])
      }
      return out
    }""")
    assert [r[2] for r in result]==[3,7,9],result
    print('各关水位、回退路径、最短倒法',result,flush=True)


def site(p):
    t=Player(p);c=t.cmd;e=p.evaluate
    c('start');tap(p,'simplify');c('start');tap(p,'places')
    spot(p,'d1');tap(p,'walk:noodle');scene(p,'noodle')
    stools=e('S.tasks.stl')
    assert not stools['done'] and not stools['seen'] and not stools['bits']
    spot(p,'exit');tap(p,'game:jug');t.route('jugTray')
    assert p.is_visible('#web.qb-on .jug')
    frame=p.locator('.jug canvas')
    def drag(i,j):
        frame.scroll_into_view_if_needed()
        b=frame.bounding_box()
        def pos(n):return b['x']+b['width']*(n+.5)/3,b['y']+b['height']*.72
        p.mouse.move(*pos(i));p.mouse.down()
        p.mouse.move(*pos(j),steps=8);p.mouse.up()
    drag(0,1);p.wait_for_timeout(440)
    assert e("usedAudio.some(a=>a.tag==='pour'&&a.volume>0&&a.currentTime>0)")
    assert e('S.tasks.jug.count')==1;p.reload();t.route('jugTray')
    c('jugUndo');drag(0,2);drag(2,1);drag(0,2)
    p.locator('[data-act=jugTable]').first.wait_for()
    p.wait_for_timeout(220)
    assert e("usedAudio.some(a=>a.tag==='lid'&&a.volume>0&&a.currentTime>0)")
    c('jugTable',1)
    for i,j in [(0,1),(1,2),(0,1)]:drag(i,j)
    p.wait_for_timeout(450)
    # 偏离七步最短路径，沿当前水位求助，仍可完成。
    for _ in range(20):
        if e('S.tasks.jug.got===2'):break
        c('jugGuide')
        p.locator('.jug .jug-aim').click()
        p.wait_for_timeout(660)
    assert e('S.tasks.jug.got===2')
    assert e("usedAudio.some(a=>a.tag==='sip'&&a.volume>0&&a.currentTime>0)")
    p.locator('[data-act=jugTaste]').first.wait_for()
    assert e('S.tasks.jug.best[1]')>7
    photo=e('Q.soupPrint().toDataURL()')
    frame.click(position={'x':33,'y':74})
    assert e('Q.soupPrint().toDataURL()')!=photo
    tap(p,'walk:noodle');scene(p,'noodle')
    assert not e('S.clues.path||S.ending')
    assert e('S.tasks.stl')==stools and e("Q.atlasEntries().find(r=>r.key==='stl').new")
    print('从芦花面馆来回、鼠标拖动、中途刷新、三种声音、绕路求解',flush=True)


def finger(w,h,z):
    with game(w,h,has_touch=True,is_mobile=True,reduced_motion='reduce') as p:
        t=Player(p);c=t.cmd;e=p.evaluate
        c('start');tap(p,'simplify')
        if z!=1:
            c('settings',area='#tray ');c('size',z);c('mute');c('close')
        t.url('archive.qc/jugTray');tap(p,'benchOpen')
        session=p.context.new_cdp_session(p)
        frame=p.locator('.jug canvas')
        def gesture(i,j):
            frame.scroll_into_view_if_needed();b=frame.bounding_box()
            def point(n):return dict(x=b['x']+b['width']*(n+.5)/3,y=b['y']+b['height']*.69)
            for kind,pts in [('touchStart',[point(i)]),('touchMove',[point(j)]),('touchEnd',[])]:
                session.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=pts))
        def fits():
            assert p.locator('.jug,.jug-post,.jug-pots,.jug-side,.jug button,.jug-keys,#paper').evaluate_all(
                'els=>els.every(el=>el.scrollWidth<=el.clientWidth+2)'),(w,h,z)
        fits();gesture(0,2);gesture(2,1);gesture(0,2);fits()
        assert e('S.tasks.jug.got===1')
        # 甩壶后直接用同一触屏开第二桌，第一下手指不应被浏览器吞掉。
        p.locator('[data-act=jugTable][data-val="1"]').tap()
        for i in range(7):
            p.locator('[data-act=jugGuide]').tap(timeout=1800);fits()
            p.locator('.jug-aim').tap()
            if i<6:p.locator('.jug-status').filter(has_text=f'共 {i+1} 次。').wait_for(timeout=2000)
            else:p.locator('[data-act=jugTaste]').first.wait_for(timeout=2000)
        assert e("S.tasks.jug.got===2&&S.tasks.jug.best[1]===7")
        fits();t.link('hutsoup-6','.jug-letters ');fits()
        assert p.is_visible('#r-hutsoup-6 .jug-post')
        print(w,h,z,'手势、逐倒提示、原楼回访',flush=True)


if __name__=='__main__':
    with game() as p:explore(p)
    with game(init=PROBE) as p:site(p)
    finger(390,844,1)
    finger(320,675,2)
