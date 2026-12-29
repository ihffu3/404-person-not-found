"""街坊图、全城搜索和晾片架都能找回暗房，不增添支线或重置证据。"""
import sys
from play import Player, game, browser_pool
from refit_ending import old_copy
from river import scene, spot, tap

link='[data-w="walk:darkroom"]'


def prepare(t,classic=False):
    old_copy(t,classic)
    t.enter('public','c')
    t.enter('envelope','s')
    t.enter('preview')
    t.enter('seal')
    if not classic:t.world('leaveFilm')
    t.route('correction')
    assert t.p.evaluate("S.ending==='cs' && S.clues.l62")


def choose(t,word):
    p=t.p
    p.fill('#at-term',word)
    p.press('#at-term','Enter')
    assert p.evaluate('paper.scrollWidth<=paper.clientWidth+1 && checkState(S)')


def visit(t,selector):
    p=t.p
    btn=p.locator(selector+link)
    assert btn.count()==1 and btn.is_visible(),(selector,p.inner_text('#paper')[:320])
    assert '暗房' in btn.inner_text() and '照相丁' in btn.inner_text()
    btn.press('Enter')
    scene(p,'darkroom')
    spot(p,'exit')
    tap(p,'web')
    assert p.evaluate("S.ending==='cs' && S.clues.l62 && checkState(S)")


def photo(t):
    prepare(t)
    t.url(t.p.evaluate("address('l62')"));t.route('l62')
    visit(t,'#paper ')
    t.route('l62')


def maps(t):
    p=t.p
    prepare(t)
    t.url('nav.qc/atlas')
    for word in ['暗房','照相丁','西堤照相馆','照相丁的暗房']:
        choose(t,word)
        assert p.is_visible('.at-list '+link)
        assert not p.is_visible('.at-blank') and '0 处' not in p.inner_text('#at-count')
    before=p.evaluate('Q.atlasEntries().length')
    visit(t,'.at-list ')
    t.route('atlas')
    assert p.input_value('#at-term')=='照相丁的暗房'
    assert p.evaluate('Q.atlasEntries().length')==before==111
    t.cmd('atlasClear')
    assert not p.locator('.at-list '+link).count()
    choose(t,'没有灯的暗房传说')
    assert p.is_visible('.at-blank') and not p.locator('.at-list '+link).count()


def query(t,text):
    t.p.fill('#query',text)
    t.p.press('#query','Enter')
    t.route('search')


def town(t):
    p=t.p
    prepare(t)
    query(t,'照相丁')
    assert p.is_visible('.rack '+link)
    t.cmd('hit',0);t.route('hutding')
    visit(t,'.home-strip ')
    t.route('hutding')
    for word in ['暗房','照相丁 暗房']:
        query(t,word)
        visit(t,'.rack ')
        t.route('search')
    query(t,'@照相丁')
    assert not p.locator('.rack '+link).count(), '作者筛选仍然只看帖子'
    t.url('nav.qc/correction')
    t.enter('guestSearch')
    query(t,'暗房')
    assert p.evaluate('S.guest') and not p.locator('#paper '+link).count()
    t.url('nav.qc/atlas')
    choose(t,'暗房')
    assert not p.locator('.at-list [data-w],.at-list [data-go=l62]').count()


def classic(t):
    p=t.p
    prepare(t,True)
    t.url('nav.qc/atlas')
    choose(t,'暗房')
    assert not p.locator('.at-list [data-w]').count()
    t.link('l62','.at-list ')
    t.route('l62')
    assert not p.locator('#paper '+link).count()
    query(t,'照相丁的暗房')
    assert p.is_visible('.rack [data-go=l62]') and not p.locator('.rack '+link).count()


if __name__=='__main__':
    cases=dict(photo=photo,maps=maps,town=town,classic=classic,narrow=maps)
    with browser_pool():
        for name in sys.argv[1:] or cases:
            options={'w':390,'h':844,'has_touch':True,'is_mobile':True} if name=='narrow' else {}
            with game(**options,reduced_motion='reduce') as p:
                cases[name](Player(p))
            print(name,'PASS',flush=True)
