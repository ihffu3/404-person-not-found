"""节目单前后同一处撕口。芦花伯先交代还碗，再把碗收入挎包。"""
from play import game,Player,browser_pool
from refit_plum import stools,enter,spot,tap,scene,panel
from dawn_beacons import active
import sys


def poster(p):
    t=Player(p)
    active(t)
    p.evaluate('S.clues.path=true')
    enter(p,'past')
    spot(p,'gate')
    p.wait_for_selector('#rvPanel [data-w=bill]')
    p.wait_for_function("()=>!rvPanel.firstElementChild.getAnimations().length")


def corner(p):
    poster(p)
    card=p.locator('.rvBill')
    cut="""el=>{
        const r=el.getBoundingClientRect()
        const has=(x,y)=>el.contains(document.elementFromPoint(x,y))
        return [has(r.left+3,r.top+3),has(r.right-3,r.top+3),
         has(r.left+r.width/2,r.top+8),el.scrollWidth<=el.clientWidth+1]
    }"""
    assert card.evaluate(cut)==[False,True,True,True]
    tap(p,'bill')
    assert card.evaluate(cut)==[True,False,True,True]
    assert '37□□' in card.inner_text() and '3716' not in card.inner_text()
    assert '半个订书钉孔' in card.inner_text()


def supper(p):
    stools(Player(p))
    enter(p,'noodle')
    spot(p,'stl')
    tap(p,'eat')


def bowl(p):
    supper(p)
    note=panel(p,'芦花伯')
    assert '阿芳' in note and '桂姨' in note and '酸梅姐' in note,note
    tap(p,'resume')
    tap(p,'bag')
    text=panel(p,'挎包')
    assert all(part in text for part in ['芦花伯','酸梅姐','南门蓝棚','桂姨'])
    tap(p,'walk:market')
    scene(p,'market')
    spot(p,'ndl')
    tap(p,'giveBowl')
    assert p.evaluate('S.river.flags.bowlHome&&checkState(S)')
    tap(p,'resume')
    enter(p,'noodle')
    spot(p,'stl')
    tap(p,'eat')
    assert '酸梅姐' not in panel(p,'芦花伯')
    assert p.evaluate("!QCWorld.inventory().includes('broth')&&checkState(S)")


if __name__=='__main__':
    with browser_pool():
        for task in sys.argv[1:] or ['corner','bowl']:
            for w in [390,1366,320]:
                with game(w,840,has_touch=w<500,reduced_motion='reduce') as p:
                    globals()[task](p)
                    print('PASS',task,w,flush=True)
