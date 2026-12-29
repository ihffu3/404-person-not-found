"""给本机小画题名，夹内留样、挂画和游客看到的内容各自独立。"""
from play import game,browser_pool,Player
from desk import backup,put
import sys


def saved(t):
    t.url('u.wind/hutears')
    t.link('pxdAsk','#r-hutears-4 ');t.link('pxdBoard')
    t.key('[data-pxd-board]','Space')
    t.cmd('pxdSlot',1);t.cmd('pxdSave')


def name(t,title):
    field=t.p.locator('#pxdName')
    assert field.is_visible()
    field.fill(title);field.press('Enter')
    assert t.p.evaluate("paper.scrollWidth<=paper.clientWidth+1&&checkState(S)")


def caption(p):
    return p.evaluate('Q.pixelPrint()?.dataset.caption||""')


def pin(t):
    p=t.p
    saved(t)
    title='第八颗星坐船回家'
    name(t,title)
    assert title in p.inner_text('.pxd-preview') and not caption(p)
    t.cmd('pxdHang')
    assert caption(p)=='《'+title+'》'
    t.link('pxdTable','.pxd-hung ')
    assert '《'+title+'》' in p.inner_text('.pxd-print')
    t.url('u.wind/me');t.cmd('denPut','pxd');t.cmd('denAlbum','pxd')
    assert '《'+title+'》'==p.inner_text('.den-strip strong')
    assert '画笔缝的猫耳朵' in p.inner_text('.den-album figcaption')
    assert p.locator('.den-album').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
    t.cmd('close')
    t.url('u.wind/hutears')
    assert title in p.inner_text('.pxd-return')
    t.link('pxdBoard','.pxd-return ')
    t.cmd('pxdSlot',0)
    assert not p.is_visible('#pxdName')
    t.cmd('pxdSave');name(t,'星星的副本')
    assert caption(p)=='《'+title+'》'
    t.cmd('pxdSlot',1)
    hostile='<i id=x>白帆</i>'
    name(t,hostile)
    assert caption(p)=='《'+hostile+'》' and not p.locator('#x').count()
    t.link('pxdTable','.pxd-hung ')
    assert hostile in p.inner_text('.pxd-print') and not p.locator('#x').count()
    t.link('pxdBoard','.pxd-print ')
    name(t,'《'+title+'》')
    assert caption(p)=='《'+title+'》'
    t.cmd('pxdSheet','frog')
    t.key('[data-pxd-board]','Space');t.cmd('pxdSave');t.cmd('pxdYes')
    assert p.input_value('#pxdName')=='' and caption(p)=='《'+title+'》'
    name(t,'  青蛙  ')
    p.reload()
    assert p.input_value('#pxdName')=='青蛙' and caption(p)=='《'+title+'》'
    blob=backup(t)
    put(p,blob);t.cmd('loadOK')
    assert caption(p)=='《'+title+'》'
    assert p.evaluate("""()=>{
        S.guest=true;
        const hidden=!Q.pixelPrint()&&!Q.pixelName();
        S.guest=false;return hidden
    }""")
    assert p.evaluate("""()=>{
        const copy=JSON.parse(JSON.stringify(S)),pic=copy.tasks.pxd;
        const bad=[{titles:['','二']},{titles:[{},'','']},{sentTitle:42},{sentTitle:'a'.repeat(23)},
              {sentTitle:'x\\ny'},{sentSlot:6},{sentSlot:-3}];
        for(const change of bad){
           copy.tasks.pxd={...pic,...change};
           if(checkState(copy))return false
        }
        delete pic.titles;delete pic.sentSlot;delete pic.sentTitle;
        copy.tasks.pxd=pic;return checkState(copy)
    }""")
    t.cmd('pxdHang')
    assert caption(p)=='《青蛙》'
    t.cmd('pxdUnhang')
    assert not caption(p) and p.input_value('#pxdName')=='青蛙'
    t.cmd('pxdSlot',0)
    assert p.input_value('#pxdName')=='星星的副本'


if __name__=='__main__':
    with browser_pool():
        for w in map(int,sys.argv[1:] or [1366,390,320]):
            with game(w,768 if w>500 else 750,reduced_motion='reduce') as p:
                pin(Player(p))
                print('OK',w,flush=True)
