"""从 32、34 任一页起步，不能提前认出藏在中间的字。"""
from itertools import permutations
import sys
from play import Player,browser_pool,game
from round8_album import catch


def memory(t,order):
    p=t.p
    for i,k in enumerate(order):
        catch(t,k)
        front=p.inner_text('.rod-front')
        reply=p.inner_text('.rod-reply')
        known=1 in order[:i+1]
        assert str(32+k) in front
        assert ('鲤' in reply)==known,(order,front,reply)
        assert '三十三' in reply and '桶' in reply
        if not known:
            assert ('三十二' if k==0 else '三十四') in reply
        assert p.evaluate('checkState(S)')
        if i==0:
            p.reload()
            assert reply==p.inner_text('.rod-reply')
            assert p.locator('.rod-switches [data-act=rodWall]').is_visible()
    t.enter('rodTurn',order[0])
    assert '鲤' in p.inner_text('.rod-reply')
    assert p.evaluate('S.tasks.rod.cards')==list(order)
    assert '小鱼干爸' in p.inner_text('.rod-reply')


if __name__=='__main__':
    with browser_pool():
        for order in ([tuple(map(int,x)) for x in sys.argv[1:]] or permutations(range(3))):
            with game(*((390,844) if order[0]==2 else (1366,768)),reduced_motion='reduce') as p:
                memory(Player(p),order)
                print('OK',order,flush=True)
