"""剪报花后，两张回条上的人和话要对得上。再剪的草稿不换走上次的信。"""
from play import game,Player,browser_pool
from dawn_beacons import active


def window(p):
    t=Player(p)
    active(t,at='nwsDesk')
    t.cmd('nwsBlank')
    t.cmd('nwsInk',1)
    t.cmd('nwsSnip',31)
    t.cmd('nwsHang')
    first=p.locator('.nws-saved [data-go="kpsSill-1"]')
    second=p.locator('.nws-saved [data-go="ponyRoom-1"]')
    assert '慢半手的回条' in first.inner_text() and '向晚的回条' in second.inner_text()
    t.cmd('nwsInk',2)
    t.cmd('notebook')
    t.enter('jobMode','echo')
    cards=p.locator('.job-row[data-job=nws] .job-letter')
    assert cards.count()==2,cards.count()
    for name,phrase in [('慢半手','小桌'),('向晚','蓝水')]:
        card=cards.filter(has_text=name)
        card.locator('summary').click()
        note=card.locator('p:visible').inner_text()
        assert phrase in note and ('小木马' if name=='向晚' else '板凳') in note
        assert '年的旧帖' in card.locator('[data-go]').inner_text()
    cards.filter(has_text='向晚').locator('[data-go]').click()
    t.route('ponyRoom')
    reply=p.locator('#r-ponyRoom-1 .nws-reply')
    assert '蓝水' in reply.inner_text() and '小木马' in reply.inner_text()
    reply.locator('[data-go="kpsSill-1"]').click()
    t.route('kpsSill')
    seat=p.locator('#r-kpsSill-1 .nws-reply')
    assert '慢半手' in seat.inner_text() and '小桌' in seat.inner_text()
    seat.locator('[data-go="nwsDesk"]').click()
    t.cmd('nwsHang')
    assert '真叶子' in p.evaluate("Q.echoInfo('ponyRoom-1').message")
    first.click()
    t.route('kpsSill')
    assert '小桌' in seat.inner_text()
    assert p.evaluate("""()=>{if(!checkState(S))return false;S.guest=true;
        return !Q.echoInfo('ponyRoom-1')&&!Q.echoInfo('kpsSill-1')}""")


if __name__=='__main__':
    with browser_pool():
        for w in [320,390,1366]:
            with game(w,844,has_touch=w<600,reduced_motion='reduce') as p:
                window(p)
                print('PASS 窗花回条、原楼、草稿与重贴',w,flush=True)
