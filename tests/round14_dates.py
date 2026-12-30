"""回看街景保留原日。跨过清晨或一年收到回信时，区分拼桌和收信时间。"""
from play import Player,game,browser_pool
from dawn_beacons import active
from dawn_hours import go
from refit_parcel import visit
import sys


def turn(p,branch):
    p.evaluate("""tag=>{
       S.ending=tag;S.tasks.dawn=tag;S.quiet=true;refresh()
    }""",branch)


def night(p,branch):
    t=Player(p)
    active(t)
    assert p.evaluate("QCWorld.hourTitle('coolbox',QCWorld.period('coolbox').date)").endswith('刨冰供应')
    turn(p,branch)
    go(p,'coolbox')
    stamp=p.inner_text('#rvHeader time')
    assert '回看黄昏' in stamp and '2023 / 08 / 17' in stamp and '旧景' in stamp,stamp
    assert p.evaluate("()=>{QCWorld.flags().streetHour='night';return QCWorld.hourTitle('coolbox',QCWorld.period('coolbox').date).includes('回看入夜')}")
    assert p.evaluate('Q.playerDay()')==('2024-08-16' if branch=='ch' else '2023-08-18')


def bill(p,branch):
    t=Player(p)
    active(t)
    turn(p,branch)
    visit(p,'ndlMarket')
    for key,val in [('Seat',1),('Base',0),('Top',1),('Seat',0),('Base',2),('Top',0),('Claim',1)]:
        t.cmd('ndl'+key,val)
    t.cmd('ndlServe')
    t.route('ndlShelf')
    day=p.evaluate("Q.playerDay()")
    note=p.inner_text('.ndlShelf .ndlBar')
    assert '8月17日' in note and '留单' in note and day.replace('-','.') in note,note
    t.link('hutmap-4')
    card=p.locator('#r-hutmap-4 [data-echo-for="hutmap-4"]')
    assert '向晚' in card.inner_text() and '那晚的桌单' in card.inner_text()
    assert '收件' in card.inner_text()
    stamp=card.locator('time').get_attribute('datetime')
    assert stamp.startswith(day)
    p.reload()
    assert card.locator('time').get_attribute('datetime')==stamp


if __name__=='__main__':
    with browser_pool():
        for mode in sys.argv[1:] or ['night','bill']:
            for branch,w in [('cs',390),('ch',1366)]:
                with game(w,844,has_touch=w<600,reduced_motion='reduce') as p:
                    globals()[mode](p,branch)
                    print('PASS',mode,branch,flush=True)
