"""做过一次调查，回到同一处时，自己的动作会在画里留下什么。"""
import sys
import play
from dawn_run import Investigator
from river import tap, spot, scene
from dawn_hours import go


def picture(p,place):
    return p.evaluate('key=>QCWorld.stillFrame(key).toDataURL()',place)


def inspect(p,place,item):
    go(p,place)
    spot(p,item)
    p.wait_for_selector('#rvPanel:visible')
    return p.inner_text('#rvPanel')


def before(p):
    for place,item,key in [('booth','window','showFerry'),('kiosk','typo','clipStub'),('editor','desk','lendType'),('studio','deck','studioLamps')]:
        inspect(p,place,item)
        assert not p.locator(f'#rvPanel [data-w="{key}"]').count()
        tap(p,'resume')
    # 只知道七格改过，不代表把手中那枚字借给向晚了。
    p.evaluate("S.clues.proof=true")
    assert '铅字压在' not in inspect(p,'editor','layout')
    print('no premature traces')


def after(p):
    t=Investigator(p)
    play.opening(t)
    play.relay(t)
    play.audio(t)
    t.fit()
    p.evaluate("S.river.mode='story';refresh()")
    def state():
        return p.evaluate('JSON.stringify([S.clues,S.story,S.mail,S.read,S.tasks,S.track,S.ending])')
    original=state()
    records={}
    for place,item,button,key,hint in [
        ('booth','window','showFerry','paperFerry','纸船'),
        ('kiosk','typo','clipStub','blankStub','空签'),
        ('editor','desk','lendType','lentType','铅字'),
        ('studio','deck','studioLamps','quietLamps','试灯')
    ]:
        print('check',place,flush=True)
        assert hint in inspect(p,place,item)
        before=picture(p,place)
        other=picture(p,'press')
        tap(p,button)
        assert p.is_hidden('#rvPanel')
        assert p.evaluate('k=>QCWorld.flags()[k]===true',key)
        after=picture(p,place)
        assert before!=after
        records[place]=after
        if place=='editor':
            assert other!=picture(p,'press')
            assert '铅字' in inspect(p,'press','type') and '向晚' in p.inner_text('#rvPanel')
            tap(p,'resume')
            assert '借去' in inspect(p,'editor','desk') or '看看那枚' in p.inner_text('#rvPanel')
            tap(p,'resume')
        else:
            inspect(p,place,item)
            tap(p,button)
            assert picture(p,place)==before
            inspect(p,place,item)
            tap(p,button)
            assert picture(p,place)==after
        assert state()==original
        assert p.evaluate('checkState(S)')
    p.reload()
    scene(p,'studio')
    for place,value in records.items():
        assert value==picture(p,place),place
    assert state()==original
    # 来函、取带和后段任一条件失效，静音灯也不应留在台上。
    p.evaluate("delete S.clues.consent")
    assert picture(p,'studio')!=records['studio']
    assert '试灯' not in inspect(p,'studio','deck')
    print('all four interactions and five sites verified on a single story')


if __name__=='__main__':
    with play.browser_pool():
        for action in sys.argv[1:] or ('before','after'):
            with play.game(pure=action=='after',reduced_motion='reduce') as p:
                p.set_default_timeout(6500)
                globals()[action](p)
