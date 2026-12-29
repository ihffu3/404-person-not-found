"""寄出去的邮票和刚办完的事，能在回信里认出来。"""
import sys
from play import Player,browser_pool,game
from dawn_press import visit
from refit_plum import address


def leave(t,id,stamp,text=''):
    p=t.p
    visit(t,id)
    t.cmd('greet',id)
    t.cmd('postPick',stamp)
    p.fill('#greetingText',text)
    t.click('#postForm [type=submit]')
    assert p.is_visible('.postWait') or p.evaluate('id=>S.tasks.bell[id].stage>1',id)


def back(t,id):
    t.url('nav.qc')
    visit(t,id)
    assert t.p.evaluate("checkState(S) && paper.scrollWidth<=paper.clientWidth+1")
    return t.p.inner_text('.postNote')


def window(t):
    p=t.p
    leave(t,'sgnLens',2,'下次换边的时候，你们听。')
    text=back(t,'sgnLens')
    assert '风铃' in text and '妹妹' in text and '配镜' in text
    first=p.evaluate('S.tasks.bell.sgnLens.greeting')
    assert first and len(first)<120 and '换边的时候' not in first
    p.reload()
    assert first in p.inner_text('.postNote')
    leave(t,'sgnLens',1,'现在窗外有一只纸船。')
    assert first in back(t,'sgnLens'),'改脚印不改旧信'
    t.enter('postAsk','sgnLens')
    assert '灯笼' in back(t,'sgnLens')
    assert first in p.inner_text('.postNote')
    assert not p.evaluate("S.tasks.sgn?.done")


def ice(t):
    visit(t,'plumask')
    address(t)
    leave(t,'hutplum',1,'明早麻烦留两杯。')
    text=back(t,'hutplum')
    assert '芦花伯' in text and '明早' in text and '纸船' in text
    assert not t.p.evaluate('S.tasks.plum.next')
    t.enter('postAsk','hutplum')
    assert '叶子' in back(t,'hutplum')


def pond(t):
    p=t.p
    for k in (1,0,2):
        visit(t,'rodPond')
        t.cmd('rodSpot',k)
        t.enter('rodAct');t.enter('rodStep');t.enter('rodAct');t.enter('rodAct')
        t.link('rodBook','.rod-access ')
        t.enter('rodJoin',k)
    assert p.evaluate('S.tasks.rod.cards.length===3')
    leave(t,'rodLetter',0,'我把三张字卡全收齐啦。')
    text=back(t,'rodLetter')
    assert '橘猫' in text and '格子' in text and '鱼泡泡' in text
    t.enter('postAsk','rodLetter')
    assert '蹭到我手腕' in back(t,'rodLetter')


if __name__=='__main__':
    cases={'window':(390,844,window),'wide':(1366,768,window),'ice':(390,844,ice),'pond':(820,1180,pond)}
    with browser_pool():
        for name in sys.argv[1:] or cases:
            w,h,fn=cases[name]
            with game(w,h,has_touch=w<900,is_mobile=w<900,reduced_motion='reduce') as p:
                fn(Player(p))
            print(name,'PASS',flush=True)
