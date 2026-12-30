"""画夹里已经有一张画，给手上改过的草稿题名，取消张贴后再确认覆盖。"""
from play import game,browser_pool,Player
from round10_name import saved,name,caption
from desk import backup,put
import sys


def revise(t):
    p=t.p
    saved(t)
    name(t,'猫咪旧照')
    t.cmd('pxdHang')
    t.cmd('pxdMirror')
    t.cmd('pxdColor',3)
    t.key('[data-pxd-board]','ArrowDown')
    t.key('[data-pxd-board]','Space')
    assert p.evaluate("S.tasks.pxd.pic!==S.tasks.pxd.slots[1]")
    title='小鱼干见面会，正装出席'
    name(t,title)
    t.cmd('pxdHang');t.cmd('pxdNo')
    assert caption(p)=='《猫咪旧照》',caption(p)
    assert p.input_value('#pxdName')==title
    assert p.evaluate("S.tasks.pxd.titles[1]==='猫咪旧照'")
    assert '草稿' in p.inner_text('.pxd-title')
    p.reload()
    assert p.input_value('#pxdName')==title
    t.cmd('pxdSlot',0);t.cmd('pxdSlot',1)
    t.cmd('pxdSave');t.cmd('pxdNo')
    assert p.input_value('#pxdName')==title
    t.cmd('pxdSave');t.cmd('pxdYes')
    assert p.input_value('#pxdName')==title
    assert caption(p)=='《猫咪旧照》'
    assert p.evaluate('checkState(S)&&!S.tasks.pxd.draftTitle')
    t.cmd('pxdHang')
    assert caption(p)=='《'+title+'》'
    put(p,backup(t));t.cmd('loadOK')
    assert caption(p)=='《'+title+'》'
    assert p.evaluate("""()=>{
        const copy=JSON.parse(JSON.stringify(S)),s=copy.tasks.pxd;
        for(const bad of [123,{},'a'.repeat(21),'aa\\nb']){
            s.draftTitle=bad;if(checkState(copy))return false
        }
        delete s.draftTitle;
        return checkState(copy)
    }""")
    t.cmd('pxdSheet','frog')
    t.key('[data-pxd-board]','Space')
    name(t,'青蛙')
    t.cmd('pxdSheet','bun')
    t.key('[data-pxd-board]','Space')
    assert not p.input_value('#pxdName')
    assert caption(p)=='《'+title+'》'


if __name__=='__main__':
    with browser_pool():
        for w in map(int,sys.argv[1:] or [768,1366,390,320]):
            with game(w,1024 if w==768 else 768,reduced_motion='reduce') as p:
                revise(Player(p))
                print('PASS',w,flush=True)
