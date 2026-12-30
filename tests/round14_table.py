"""留一张空凳。端面、夹面、起身都不替玩家还碗，也不添一封回信。"""
from play import game,browser_pool
from round14_edges import supper
from refit_plum import tap,spot,enter,scene,panel


def seat(p):
    supper(p)
    tap(p,'noodleSeat')
    dish=p.locator('#rvPanel .rvSupper')
    assert '空凳' in dish.get_attribute('aria-label')
    assert '等' in panel(p,'靠窗') and p.is_visible('[data-w=liftNoodles]')
    still=dish.evaluate('c=>c.toDataURL()')
    tap(p,'liftNoodles')
    assert '收摊' in panel(p,'靠窗')
    if not p.evaluate('QCWorld.still()'):p.wait_for_timeout(980)
    assert '筷子' in dish.get_attribute('aria-label') and dish.evaluate('c=>c.toDataURL()')!=still
    assert p.evaluate("""()=>{
        const c=rvPanel.querySelector('canvas'),box=c.getBoundingClientRect()
        return box.width>180&&box.left>=0&&box.right<=innerWidth+1&&box.height>90&&
          !S.river.flags.bowlHome&&QCWorld.inventory().includes('broth')&&checkState(S)
    }""")
    tap(p,'resume')
    assert not p.is_visible('#rvPanel .rvSupper')
    p.evaluate('QCWorld.handlers.liftNoodles()')
    assert not p.is_visible('#rvPanel .rvSupper')
    tap(p,'bag')
    tap(p,'walk:market')
    scene(p,'market')
    spot(p,'ndl')
    tap(p,'giveBowl')
    tap(p,'sipMint')
    assert '茶渍' in panel(p,'桂姨')
    tap(p,'resume')
    enter(p,'noodle')
    spot(p,'stl')
    tap(p,'eat')
    tap(p,'noodleSeat')
    assert '还给桂姨' not in panel(p,'靠窗')
    assert p.evaluate("S.river.flags.bowlHome&&!QCWorld.inventory().includes('broth')&&checkState(S)")
    tap(p,'liftNoodles')
    tap(p,'resume')


if __name__=='__main__':
    with browser_pool():
        for w,h,reduce in [(390,844,True),(1366,768,False),(320,675,True),(820,1180,False)]:
            with game(w,h,has_touch=w<900,reduced_motion='reduce' if reduce else 'no-preference') as p:
                seat(p)
                print('PASS',w,'still' if reduce else 'motion',flush=True)
