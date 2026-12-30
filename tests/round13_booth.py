"""亲自去放映员跟前。只让放映过的那颗星留在他的台词里。"""
from play import game,browser_pool
from dawn_residents import go,words
from river import tap
from refit_rehearsal import stage,settle


def seat(p,n,keep=True):
    t=stage(p)
    for k,m in [('stop',1),('lamp',0),('beat',2),('route',n)]:
        t.cmd('rhs'+k,m)
    t.cmd('rhscheck')
    settle(p)
    assert p.evaluate("S.tasks.rhs.ready")
    if keep:
        t.cmd('rhskeep')
        t.route('rhsMark')


def talk(p,how='click'):
    go(p,'booth')
    assert p.locator('#rvStops [data-stop=projectionist]').count()==1
    assert p.evaluate("""()=>{
      const w=QCWorld,m=w.current(),r=S.river,l=m.layout(r),
       stops=m.spots(r).map(o=>({...o,at:o.at||l.spots[o.id]}));
      return [['projectionist',313,133],['projectionist',313,152],['cap',292,121],
              ['reel',332,119],['reel',352,100]].every(([id,x,y])=>w.hitSpot('booth',l,stops,[x,y])?.id===id)
    }""")
    before=p.evaluate("JSON.stringify([S.tasks.rhs,S.story,S.clues,S.river.flags.leader])")
    if how=='key':
        target=p.locator('#rvStops [data-stop=projectionist]')
        if not target.is_visible():target=p.locator('#rvSites [data-spot=projectionist]')
        assert target.is_visible()
        target.press('Enter')
    else:
        x,y=p.evaluate("""()=>{
          const b=rvScene.getBoundingClientRect()
          return [b.x+313*b.width/480,b.y+141*b.height/270]
        }""")
        if how=='tap':
            p.touchscreen.tap(x,y)
        else:
            p.mouse.click(x,y)
    line=words(p)
    assert '放映员' in line and p.locator('#rvPanel [data-w="seek:reel"]').is_visible() and p.evaluate('checkState(S)'),line
    assert p.evaluate("JSON.stringify([S.tasks.rhs,S.story,S.clues,S.river.flags.leader])")==before
    return line


def start(p):
    assert '第八颗' in talk(p)
    tap(p,'seek:reel')
    assert '穿片' in words(p)
    tap(p,'resume')
    seat(p,2,False)
    assert '晾衣绳' not in talk(p,'key')
    tap(p,'seek:rhs')
    assert '课桌底下' in words(p)


def comeback(p,n,how):
    seat(p,n)
    label=['水塔顶','摩天轮','晾衣绳'][n]
    assert label in talk(p,how)
    tap(p,'page:rhsMark')
    p.locator('.rhsShow:visible').first.wait_for()
    assert p.evaluate("here().id==='rhsMark' && S.tasks.rhs.seen[0]==="+str(n))


if __name__=='__main__':
    with browser_pool():
        with game(1152,720,story=True) as p:
            start(p)
            print('PASS before keeping',flush=True)
        for i,(w,h,mode) in enumerate([(1366,768,'click'),(393,852,'key'),(768,1024,'tap')]):
            with game(w,h,story=True,has_touch=mode!='click',reduced_motion='reduce') as p:
                comeback(p,i,mode)
                print('PASS saved',i,mode,flush=True)
