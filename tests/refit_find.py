"""全城检索与题签边界。python -B tests/refit_find.py，全程隔离 Edge 并断网。"""
from play import game, Player


TITLE = '找拍黄雨衣的姑娘'


def ask(p, q):
    p.fill('#query', q)
    p.press('#query', 'Enter')
    assert p.locator('#paper').get_attribute('data-page') == 'search'
    assert p.input_value('#filter [name=q]') == q


def concealed(p):
    html = p.inner_html('#paper')
    assert TITLE not in p.text_content('#paper') and TITLE not in html
    assert not any(word in html for word in ('毛豆', '原来我应了', '那年我二十一', '下班以后叫我小名'))
    assert not p.evaluate('S.story.sawFullTitle')


def check_sources(p):
    t = Player(p)
    t.url('paper.qc/topic')
    for word in ['最后', '黄雨衣', '北栈']:
        ask(p, word)
        bar = p.locator('.find-sources')
        assert '当前页' in bar.inner_text() and '出处' in bar.inner_text()
        assert all(bar.locator(f'[data-go={target}]').count() for target in ['seek', 'photo', 'reprint'])
        if word == '最后':
            assert p.evaluate("cacheResults.some(h=>h.r.id==='vcrWatch')")
        concealed(p)
    p.click('.find-sources [data-find-return]')
    t.route('topic')
    for word in ['红票', '自己的投稿', '同一把椅子']:
        ask(p, word)
        assert p.evaluate("cacheResults[0].r.id === 'now'")
        assert p.is_visible('.find-sources [data-go=quote]')
        assert p.is_visible('.find-sources [data-go=ledger]')
    for word in ['失踪','北浅','B4','B4-0816-07']:
        ask(p, word)
        assert p.evaluate("cacheResults[0].r.id==='source'&&cacheResults[1].r.id==='reprint'")
        assert '同源' not in p.inner_text('#paper')
        if word == '北浅':
            assert p.locator('.hit-link').filter(has_text='北浅牌鱼竿').count(), '照回帖查不到蚊香卷看见的鱼竿广告'
        if word == '失踪':
            assert '疑似失踪' in p.locator('.hit-link').first.inner_text()
            assert '姑娘失踪' in p.locator('.hit-link').nth(1).inner_text()
    ask(p,'北浅 鱼竿')
    assert p.evaluate("cacheResults[0].r.id==='reedRod'")
    p.locator('.hit-link').first.click()
    t.route('reedRod')
    assert '四米五' in p.inner_text('#paper') and '2011-08-15' in p.inner_text('#paper')
    assert not p.evaluate("S.clues.fold||S.story.sawFullTitle")
    t.cmd('back')
    t.route('search')
    assert p.input_value('#filter [name=q]') == '北浅 鱼竿'
    for word in ['主题号 37','失物版 37□□','主题号３７','北栈，十六号傍晚…','北栈 十六号傍晚']:
        ask(p, word)
        assert p.evaluate("cacheResults[0].r.id==='seek'"), word
        concealed(p)
    p.locator('.hit-link').filter(has_text='放映单背页').first.click()
    t.route('print')
    assert not p.locator('details[data-expand=print]').evaluate('d=>d.open')
    concealed(p)
    p.locator('details[data-expand=print] summary').press('Enter')
    p.wait_for_function('S.story.sawFullTitle===true')
    assert TITLE in p.inner_text('#paper')
    assert not p.evaluate('S.clues.print||S.clues.proof')
    t.cmd('back')
    t.cmd('forward')
    assert TITLE in p.inner_text('#paper')
    print('宽词与全城、两刊分列、残号追楼、手动翻题签通过')


def check_return(p):
    t = Player(p)
    t.url('dv.qc/show')
    ask(p,'散场')
    count = p.evaluate('cacheResults.length')
    assert count>2
    p.locator('[data-find-query="散场 启事"]').first.press('Enter')
    assert p.input_value('#filter [name=q]')=='散场 启事'
    assert p.evaluate('cacheResults.length') == 2
    assert f'{count} 项' in p.inner_text('.find-refine')
    assert '剩 2 项' in p.inner_text('.find-refine')
    assert p.locator('.hit-link mark').count()>=3
    concealed(p)
    p.click('.find-refine [data-find-query]')
    assert p.input_value('#filter [name=q]')=='散场'
    p.select_option('#filter [name=site]', 'dv')
    p.click('#filter .primary')
    p.locator('.hit-link').last.focus()
    before=p.evaluate('paper.scrollTop')
    source=p.evaluate('document.activeElement.dataset.findId')
    p.locator('.hit-link').last.press('Enter')
    t.cmd('back')
    assert p.input_value('#filter [name=site]')=='dv'
    assert p.input_value('#filter [name=q]')=='散场'
    assert abs(p.evaluate('paper.scrollTop')-before)<3
    assert p.evaluate('document.activeElement.dataset.findId')==source
    ask(p, '还找')
    group=p.locator('.hit details[data-expand^="find/renew-"]').first
    group.locator('summary').press('Enter')
    assert group.locator('button').count()==14
    group.locator('button').first.press('Enter')
    assert p.evaluate("here().anchor.startsWith('renew-')")
    t.cmd('back')
    assert group.evaluate('d=>d.open')
    ask(p,'北栈 绝无此词9290')
    p.click('[data-find-query="北栈"]')
    assert p.input_value('#filter [name=q]')=='北栈'
    t.url('bbs.qc/lost/3716#xyz')
    t.route('dead')
    assert p.input_value('#address')=='bbs.qc/lost/3716#xyz'
    assert '此人不存在' not in p.inner_text('#paper')
    p.click('[data-find-fix]')
    assert p.evaluate("document.activeElement.id==='address'")
    p.click('.find-repair [data-find-return]')
    assert p.input_value('#filter [name=q]')=='北栈'
    t.url('bbs.qc/lost/3716')
    t.cmd('clip','seek')
    ask(p,'绝无此词9290')
    p.locator('.find-refine [data-find-query]').first.press('Enter')
    assert p.evaluate("cacheResults[0]?.r.id==='seek'")
    print('续挂折叠、筛选与返回、同词收窄计数、错址恢复通过')


def check_private(p):
    for q, expected in [('窗扣','l62'),('乙机','show'),('室内杂声','blue'),('蓝单26','blue')]:
        ask(p,q)
        assert p.evaluate("cacheResults[0].r.id") == expected
        assert p.is_visible('.find-tape [data-go=deck]') and p.is_visible('.find-tape [data-go=seek]')
        concealed(p)
    for set_true, target in [('consent','l62'),('camera','register'),('catalog','terms'),('terms','deck')]:
        p.evaluate('key=>{S.clues[key]=true}',set_true)
        ask(p,'蓝单26')
        assert p.is_visible('.find-tape [data-go='+target+']')
    p.evaluate('S.clues.sync=true')
    ask(p,'蓝单26')
    assert not p.locator('.find-tape').count()
    assert p.evaluate("['毛豆','原来我应了','我一直记得我没理她'].every(q=>Q.find(q,{allowed:pageAllowed}).length===0)")
    assert p.evaluate("['找拍','拍黄雨衣','找拍黄雨衣的'].every(q=>Q.find(q,{allowed:pageAllowed}).every(x=>!x.r.manualOpen))")
    ask(p,'北栈 十六号傍晚')
    p.locator('.hit-link').filter(has_text='订阅信').first.click()
    concealed(p)
    assert not p.locator('details[data-expand=sub]').evaluate('d=>d.open')
    ask(p,TITLE)
    assert p.evaluate('S.story.sawFullTitle&&!S.clues.proof&&!S.clues.print&&!S.clues.sub')
    assert TITLE in p.locator('.hit-link').first.inner_text()
    assert '逐字相符' in p.inner_text('#paper')
    print('词语定位、私人段不入索引、订阅信、完整题名未代核证通过')


def check_guest(p):
    ask(p,'订阅信')
    p.evaluate("S.guest=true;S.story.heldDraft=true")
    for q in ['北栈 黄雨衣','两张剪报','纪念版登一幅']:
        ask(p,q)
        assert not p.evaluate("cacheResults.some(h=>h.r.page==='topic'||h.r.page==='sub')")
        concealed(p)
    p.evaluate('travel(-3)')
    assert not p.input_value('#query') and not p.input_value('#filter [name=q]')
    assert '订阅信' not in p.inner_text('#paper')
    p.evaluate('travel(3)')
    ask(p,TITLE)
    assert p.evaluate("cacheResults.length===1&&cacheResults[0].r.id==='print'&&!S.story.sawFullTitle")
    p.locator('.hit-link').first.click()
    p.locator('details[data-expand=print] summary').press('Enter')
    p.wait_for_function("paper.innerText.includes('找拍黄雨衣的姑娘')")
    assert not p.evaluate('S.story.sawFullTitle')
    for kind in ['cs','xs','ch','xh']:
        p.evaluate("kind=>{S.ending=kind}",kind)
        ask(p,'北栈 黄雨衣')
        text=p.inner_text('#paper')
        assert ('勘误 · 北栈旧闻' in text)==kind.startswith('c')
        assert ('专题已撤下' in text)==kind.startswith('x')
        assert '港口快讯' in text and '毛豆' not in text
        assert not p.evaluate("cacheResults.some(h=>h.r.page==='sub'||h.r.page==='topic'&&h.r.id!=='topic')")
    print('游客与校对席隔离、四种结局搜索快照通过')


def check_layout(p):
    for mode in ['story','classic']:
        for full in [False, True]:
            p.evaluate("""([mode,full])=>{
              S.river.mode=mode;
              Object.assign(S.river.flags,{pc:true,free:true,fullWeb:full});
              S.size=2;
              QCWorld.web('topic')
            }""",[mode,full])
            for q in ['黄雨衣','失踪','散场 启事','蓝单26','北栈 十六号傍晚']:
                p.evaluate('q=>searchFor(q)',q)
                concealed(p)
                assert p.evaluate("""()=>[paper,...paper.querySelectorAll('.find-page :not(input)')]
                     .every(el=>!el.clientWidth||el.scrollWidth-el.clientWidth<=2)"""),(mode,full,q)
            for title in ['放映单背页','订阅信']:
                p.locator('.hit-link').filter(has_text=title).first.press('Enter')
                concealed(p)
                assert p.locator('.rvStub mark').count()
                Player(p).cmd('back')
    print('手机视口 200% 字号，现场与排版四种组合通过')


if __name__=='__main__':
    for check in (check_sources,check_return,check_private,check_guest):
        with game() as p:
            check(p)
    with game(390,844,reduced_motion='reduce') as p:
        check_layout(p)
