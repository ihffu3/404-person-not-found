"""今早回的字卡，晚上翻出来的旧信。收到的时刻只记一次。"""
from play import game,Player,browser_pool
from round12_calls import morning
from refit_parcel import visit


def read(p,when):
    p.evaluate("S.tasks.rod={cards:[1]}")
    visit(p,'rodPost-10')
    block=p.locator('#r-rodPost-10 .rod-follow')
    assert block.is_visible() and when in block.inner_text(),block.inner_text()
    at=p.evaluate("Q.echoReceived('rodPost-10')")
    assert block.locator('time').get_attribute('datetime')==at.replace(' ','T')
    assert p.locator('#r-rodPost-10 [data-echo-for="rodPost-10"]').count()==1
    assert '爸，你把第三十三页' in block.inner_text() and p.evaluate('checkState(S)')
    p.reload()
    Player(p).route('rodPost')
    assert when in block.inner_text() and p.evaluate("Q.echoReceived('rodPost-10')")==at

    assert '本次来信' in block.inner_text()
    if not p.evaluate('S.ending'):
        p.evaluate("delete S.tasks.echoStamp['rodPost-10'];persist()")
        p.reload()
        Player(p).route('rodPost')
        assert '收件时间未留存' in block.inner_text() and not block.locator('time').count()
        assert not p.evaluate("Q.echoReceived('rodPost-10')")
        p.evaluate('S.guest=true;refresh()')
        assert not block.count()


if __name__=='__main__':
    with browser_pool():
        for branch,when in [('cs','今早'),('ch','今晚'),('','今晚')]:
            with game(768,1024,reduced_motion='reduce') as p:
                t=Player(p)
                if branch:
                    morning(t,branch)
                    t.enter('close')
                else:t.cmd('shoot')
                read(p,when)
                print('PASS',branch,when,flush=True)
