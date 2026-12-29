"""吃过的一碗面和领走的花碗，回家还能在同一张纪念照里找到。"""
from play import game,Player,browser_pool
from desk import backup,put


def eat(t):
    t.url('u.wind/hutmap')
    t.link('ndlSign','#r-hutmap-4 ');t.link('ndlMarket')
    for key,val in [('Seat',1),('Base',0),('Top',1),('Seat',0),('Base',2),('Top',0),
                    ('Claim',1),('Rim',1),('Flower',2)]:
        t.cmd('ndl'+key,val)
    t.cmd('ndlServe');t.route('ndlShelf')


def art(p):
    return p.evaluate("""()=>{
       const c=Q.completedWork(Q.atlasEntries().find(r=>r.key==='ndl'));
       return c?[c.dataset.caption,c.toDataURL()]:null
    }""")


def picture(t):
    p=t.p
    eat(t)
    saved=art(p)
    assert saved and saved[0]=='竹青边竹叶碗 · 荞麦凉面配酱蛋',str(saved)[:45]
    assert p.evaluate('Q.giftName("ndl")')=='竹青边竹叶碗'
    t.cmd('ndlEdit');t.cmd('ndlFlower',0)
    assert art(p)==saved
    t.cmd('ndlServe')
    other=art(p)
    assert saved[1]!=other[1] and '红柿' in other[0]
    t.cmd('ndlRecall',1)
    assert art(p)==saved
    t.cmd('ndlEdit');t.cmd('ndlSeat',0);t.cmd('ndlBase',1)
    assert art(p)==saved
    t.cmd('ndlServe')
    changed=art(p)
    assert changed[1]!=saved[1] and '宽拌面' in changed[0]
    t.url('u.wind/me')
    if p.is_visible('#den-find'):p.fill('#den-find','竹叶碗')
    t.cmd('denPut','ndl')
    t.cmd('denAlbum','ndl')
    card=p.locator('.den-album[data-photo-key=ndl]')
    assert card.get_attribute('data-source')=='work'
    assert card.locator('canvas').evaluate('c=>c.toDataURL()')==changed[1]
    assert changed[0] in card.inner_text() and '向晚的回信' in card.inner_text()
    assert card.evaluate("e=>e.scrollWidth<=e.clientWidth+1")
    t.link('hutmap-4')
    assert '向晚　「今年的桌单' in p.inner_text('#r-hutmap-4')
    p.reload();assert art(p)==changed
    data=backup(t);put(p,data);t.cmd('loadOK')
    assert art(p)==changed and p.evaluate('checkState(S)')
    assert p.evaluate("""()=>{
        S.guest=true;
        const blocked=!Q.noodlePrint()&&!Q.albumItems().length&&Q.giftName('ndl')!=='竹青边竹叶碗';
        S.guest=false;return blocked
    }""")


if __name__=='__main__':
    with browser_pool():
        for w,h in [(1366,768),(390,844)]:
            with game(w,h,reduced_motion='reduce') as p:
                picture(Player(p))
                print('OK',w,flush=True)
