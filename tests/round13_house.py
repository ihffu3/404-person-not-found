"""从小屋引用回到那句留言。验证默认收拢、整帖、手机和刷新。"""
from play import browser_pool,game,Player
from refit_parcel import view


cases=[
    ('hutplane','早饭的照片差点没了','help-1','昨天是馄饨'),
    ('hutcoil','版上报过平安了','rules-2','白猫已经找着'),
]


def follow(p,c,full=False):
    door,hint,key,quote=c
    view(p,at=door,full=full)
    link=p.get_by_text(hint,exact=True).first
    link.press('Enter')
    t=Player(p)
    t.route(key.split('-')[0])
    for reload in [False,True]:
        if reload:
            p.reload()
            t.route(key.split('-')[0])
        assert p.evaluate("here().anchor")==key,(hint,p.evaluate("here()"))
        block=p.locator('#r-'+key)
        assert block.is_visible() and quote in block.inner_text(),(hint,p.inner_text('#paper')[-160:])
        p.wait_for_function("""key=>{
          const r=document.getElementById('r-'+key).getBoundingClientRect(), v=paper.getBoundingClientRect();
          return r.bottom>v.top+42 && r.top<v.bottom-42
        }""",arg=key,timeout=2600)
        assert p.evaluate("checkState(S)")


def fish(p):
    view(p,at='rodLetter')
    t=Player(p)
    assert not p.is_visible('[data-act="greet"][data-val="rodLetter"]')
    t.key('.qr-menu > summary','Enter')
    assert '留脚印' in p.inner_text('.qr-menu [data-act="greet"][data-val="rodLetter"]')
    t.cmd('greet','rodLetter')
    p.fill('#greetingText','看你们一起写鱼，我也想起我爸。')
    t.click('#postForm [type=submit]')
    for i in range(2):
        if i:t.enter('postAsk','rodLetter')
        t.enter('postCheck','rodLetter')
        t.route('mailbox')
        t.click('.postRow')
        t.route('rodLetter')
    t.click('.postNote .postGo')
    t.route('rodBook')


def father(p):
    fish(p)
    assert p.evaluate("here().anchor==='rodBook-1' && checkState(S)")
    assert '小鱼干爸' in p.inner_text('#r-rodBook-1')
    assert '你也越过' in p.inner_text('#r-rodBook-2')


if __name__=='__main__':
    with browser_pool():
        for w,h,full in [(1152,720,False),(393,852,False),(1024,768,True)]:
            with game(w,h,story=True,reduced_motion='reduce') as p:
                for c in cases:follow(p,c,full)
                father(p)
                print('PASS three replies',w,full,flush=True)
