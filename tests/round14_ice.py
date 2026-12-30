"""刨冰机停转后把冰端到窗前。起身不算占了朋友的座，也不盖支线章。"""
from play import game,browser_pool
from river import tap,spot,scene


def start(p):
    p.evaluate("""()=>{S.quiet=true;QCWorld.enter('coolbox')}""")
    scene(p,'coolbox')
    spot(p,'smmSnow')
    for i in range(3):tap(p,'smmSnow')
    assert p.evaluate('QCWorld.flags().smmIce===3')


def eat(p):
    start(p)
    tap(p,'smmSnow')
    bowl=p.locator('.smm-orange')
    assert bowl.count()==1 and '橘' in bowl.get_attribute('aria-label')
    assert not p.locator('.smm-shaver').count()
    assert p.evaluate('QCWorld.flags().smmIce===0&&!S.tasks.smm')
    seen=[bowl.evaluate('e=>e.toDataURL()')]
    for k in range(2):
        p.locator('[data-w="smmTaste"]').press('Enter')
        seen.append(bowl.evaluate('e=>e.toDataURL()'))
        assert p.evaluate('!S.tasks.smm&&checkState(S)')
    assert len(set(seen))==3
    assert '碗底' in bowl.get_attribute('aria-label')
    assert not p.locator('[data-w=smmTaste]').count()
    tap(p,'smmAgain')
    assert p.is_visible('.smm-shaver') and not p.evaluate('QCWorld.flags().smmIce')
    tap(p,'smmSnow')
    assert p.evaluate('QCWorld.flags().smmIce===1')
    tap(p,'resume')
    p.reload()
    scene(p,'coolbox')
    spot(p,'smmSnow')
    assert p.evaluate('QCWorld.flags().smmIce===1&&!S.tasks.smm&&checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for width in [390,1366,320]:
            with game(width,796,has_touch=width<=390,reduced_motion='reduce') as p:
                eat(p)
                print('PASS 一勺冰',width,flush=True)
