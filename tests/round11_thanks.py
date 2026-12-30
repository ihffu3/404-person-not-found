"""三种捎话结果与自取联。代谢、亲自道谢和领取磁带彼此独立。"""
from play import game,Player,browser_pool
from round6_letters import note,old_copy,write,again,home
import sys


def envelope(t,k):
    p=t.p
    if k=='direct':
        note(t)
        t.enter('postAsk','huthalf')
        assert '江面' in again(t)
    else:
        old_copy(t,False)
        if k=='extra':
            write(t,'前排给你留着。')
            assert '长尺' in again(t)
            t.url('archive.qc/release')
        t.enter('mail','return')
        t.key('#inside .ed-claim-fold summary','Enter')
        t.cmd('close')
    t.url('archive.qc/release')
    t.enter('public','c');t.enter('envelope','h');t.enter('preview');t.enter('seal')
    t.world('leaveFilm');t.route('correction')
    if k=='extra':
        t.url(home)
        t.enter('postPass','huthalf')
        assert '话捎到了' in again(t)
        t.url('nav.qc/correction')
    p.reload()
    t.cmd('mail','ch',area='#paper ')
    assert '取件日　____' in p.inner_text('.ed-claim')
    reached=k!='none'
    assert ('小半卷收到了' in p.inner_text('.ed-claim'))==reached
    t.key('.ed-claim-fold summary','Enter')
    text=p.inner_text('.ed-claim-fold')
    assert '我还想当面' in text
    assert ('口信已留，等她本人来问' in text)!=reached,text
    assert ('看小半卷的回话' in text)==reached,text
    if reached:
        assert '替她' in text and '来取了' not in text
    assert p.evaluate('checkState(S)')
    t.cmd('close');t.enter('guestSearch')
    assert p.evaluate('S.guest&&!Q.attachedThanks(true)&&!Q.thanksDelivered()')


if __name__=='__main__':
    with browser_pool():
        for k,width in [('direct',1440),('extra',390),('none',320)]:
            if len(sys.argv)>1 and k not in sys.argv[1:]:continue
            with game(width,850,reduced_motion='reduce') as p:
                envelope(Player(p),k)
                print('PASS',k,flush=True)
