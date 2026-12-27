"""《星星靠站》按实测坐标连点，检查试排、留片和错拍反馈。使用临时离线 Edge。"""
import sys
from play import game, browser_pool, Player, OUT


def stage(p, scale=1, full=False, quiet=True, dest='rhsStage'):
    p.evaluate("""([z,full,quiet,dest])=>{
      S.size=z;S.river.flags.fullWeb=full;S.quiet=quiet;QCWorld.web(dest)
    }""",[scale,full,quiet,dest])
    t=Player(p);t.route(dest)
    return t


def settle(p):
    # 让页面上的按钮跟随和滚动锚定都走完两帧，避免只测到刚刚触发点击的时刻。
    p.evaluate("()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))")


def save(p,label):
    if '--screens' in sys.argv:
        OUT.mkdir(exist_ok=True,parents=True)
        p.screenshot(path=OUT/f'lens_rhs_{p.viewport_size["width"]}_{label}.png')


def key(p,action,n=None):
    return p.locator(f'[data-act="rhs{action}"]'+('' if n is None else f'[data-val="{n}"]')).first


def tune(p):
    p.evaluate("""()=>{
       const v=paper.getBoundingClientRect(),last=paper.querySelector('[data-act=rhscheck]').getBoundingClientRect();
       paper.scrollTop+=last.bottom-v.bottom+22
    }""")
    settle(p)


def points(p,check_hit=True):
    return p.evaluate("""checkHit=>{
      const view=paper.getBoundingClientRect();
      return ['[data-act=rhsbeat][data-val="2"]','[data-act=rhsroute][data-val="1"]','[data-act=rhscheck]'].map(t=>{
        const key=paper.querySelector(t),r=key.getBoundingClientRect();
        const x=r.x+r.width/2,y=r.y+r.height/2;
        if(checkHit&&(y<view.top||y>view.bottom||!key.contains(document.elementFromPoint(x,y))))throw Error('无法点到'+t);
        return [x,y]
      })
    }""",check_hit)


def in_view(p,items):
    return p.evaluate("""selector=>{
      const v=paper.getBoundingClientRect(),nodes=[...paper.querySelectorAll(selector)];
      return nodes.length>0 && nodes.every(n=>{
        const r=n.getBoundingClientRect();return r.top>=v.top-1&&r.bottom<=v.bottom+1
      })
    }""",items)


def verify(p):
    assert p.evaluate("""()=>paper.scrollWidth<=paper.clientWidth+2&&
         [...paper.querySelectorAll('.rhsPlan,.rhsSettings,.rhsPick,.rhsGrade,.rhsRow button')].every(n=>
           n.scrollWidth<=n.clientWidth+2)""")


def fixed_taps(p,scale=1,full=False,live=False):
    t=stage(p,scale,full,not live)
    key(p,'stop',1).tap();key(p,'lamp',0).tap()
    tune(p)
    before=points(p)
    save(p,'tuned'+str(scale))
    for i,label in enumerate(['第三拍','摩天轮']):
        p.touchscreen.tap(*before[i]);settle(p)
        # 下一次点坐标来自第一次点按前，不能通过定位器重新寻找已经跳走的按钮。
        now=points(p,False)
        delta=[round(y[1]-x[1],1) for x,y in zip(before,now)]
        print('坐标变化',scale,label,delta,flush=True)
        assert all(abs(v-w)<=1.2 for x,y in zip(before,now) for v,w in zip(x,y)),(label,before,now)
        assert p.evaluate("S.tasks.rhs.pick.join()==='1,0,2' && !S.tasks.rhs.ready")
        assert key(p,'beat',2).get_attribute('aria-pressed')=='true'
        if i==0:assert '第三拍' in p.inner_text('.rhsCaption')
    assert p.evaluate('S.tasks.rhs.route===1')
    assert '摩天轮' in p.inner_text('.rhsTop')
    save(p,'wheels'+str(scale))
    p.touchscreen.tap(*before[2]);settle(p)
    if live:assert in_view(p,'.rhsFrame')
    for _ in range(260 if live else 30):
        if p.evaluate('S.tasks.rhs.ready'):break
        p.wait_for_timeout(100)
    assert p.evaluate('S.tasks.rhs.ready')
    settle(p)
    sentence='第八颗星到了摩天轮。这一场可以留给社里了。'
    assert p.inner_text('body').count(sentence)==1,'排演结果重复了'
    save(p,'finish'+str(scale))
    assert in_view(p,'.rhsGrade,[data-act=rhscheck]'),'试排后回执不可见'
    if scale==1:assert in_view(p,'.rhsFrame,.rhsCaption,.rhsSettings button'),'手机上舞台和反馈没有同屏'
    verify(p)
    p.reload();t.route('rhsStage')
    assert p.evaluate('S.tasks.rhs.ready && S.tasks.rhs.route===1 && checkState(S)')
    assert p.inner_text('.rhsPlan').count(sentence)==1
    key(p,'keep').tap();t.route('rhsMark')
    assert p.evaluate("S.tasks.rhs.seen.join()==='1'")


def reply(p):
    t=stage(p)
    t.cmd('rhscheck');settle(p)
    message=p.inner_text('.rhsGrade')
    assert message and p.inner_text('body').count(message)==1,('未填完',message,p.inner_text('body').count(message))
    for k,n in [('stop',1),('lamp',0),('beat',0)]:t.cmd('rhs'+k,n)
    t.cmd('rhscheck');settle(p)
    msg=p.inner_text('.rhsGrade')
    assert '口琴' in msg and p.inner_text('body').count(msg)==1,'错拍建议与字幕重复'
    t.cmd('rhskeep');settle(p)
    assert p.inner_text('body').count(msg)==1 and not p.evaluate('S.tasks.rhs.done')
    t.cmd('rhsbeat',2);t.cmd('rhsroute',1)
    t.cmd('rhscheck');settle(p)
    msg=p.inner_text('.rhsGrade')
    assert '第八颗星到了摩天轮' in msg and p.inner_text('body').count(msg)==1
    t.cmd('rhsroute',2)
    assert not p.evaluate('S.tasks.rhs.ready') and msg not in p.inner_text('.rhsPlan')
    t.cmd('rhskeep')
    assert not p.evaluate('S.tasks.rhs.done')


def keyboard(p,scale=1):
    t=stage(p,scale,True)
    for k,n in [('stop',1),('lamp',0),('beat',1),('beat',2),('route',1)]:
        button=key(p,k,n)
        button.evaluate("e=>e.scrollIntoView({block:'center'})")
        button.focus();settle(p)
        y=button.bounding_box()['y']
        button.press('Space' if n==1 else 'Enter');settle(p)
        assert abs(y-button.bounding_box()['y'])<=1.2
        assert button.evaluate("b=>b===document.activeElement && b.getAttribute('aria-pressed')==='true'")
    verify(p)
    t.enter('rhscheck');settle(p)
    assert p.evaluate('S.tasks.rhs.ready')
    assert p.evaluate("""()=>{const v=paper.getBoundingClientRect(),b=document.activeElement.getBoundingClientRect();
       return b.width>0&&b.top>=v.top-1&&b.bottom<=v.bottom+1}"""),'试排后焦点落在屏外'
    if scale==1:
        assert in_view(p,'.rhsFrame,.rhsCaption,.rhsGrade,.rhsSettings button'),'桌面上舞台和反馈没有同屏'
    t.key('.rhsSlider input','Home');t.key('.rhsSlider input','End')
    assert p.inner_text('.rhsPlan').count('第八颗星到了摩天轮')==1
    t.enter('rhskeep');t.route('rhsMark')


def touch(p):fixed_taps(p,live=True)
def large(p):fixed_taps(p,scale=2,full=True)
def quiet(p):fixed_taps(p)
def keys_big(p):keyboard(p,2)


if __name__=='__main__':
    cases=[s for s in sys.argv[1:] if not s.startswith('--')] or ['touch','large','quiet','reply','keyboard','keys_big']
    failed=[]
    with browser_pool():
        for name in cases:
            phone=name in ('touch','large','quiet')
            try:
                with game(*((390,844) if phone else (1280,720)),has_touch=phone) as page:
                    globals()[name](page)
                print('REHEARSAL',name,'PASS',flush=True)
            except AssertionError as e:
                print('REHEARSAL',name,'FAIL',e,flush=True)
                failed.append(name)
    assert not failed,failed
