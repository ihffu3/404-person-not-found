"""离线从头交班，逐一核对四条分支在游客席与校对席的搜索、楼层和旧帖。"""
from play import Player, game, browser_pool, opening, relay, audio
from refit_find import ask
from refit_ending import public_text, stored, switch_display


def ids(p, query, **options):
    return p.evaluate("""([q,opt])=>Q.find(q,{allowed:pageAllowed,fold:false,...opt})
        .map(({r})=>r.id)""", [query, options])


def check_index(p, tag):
    assert p.evaluate('Object.values(R).filter(r=>r.renew).length') == 15
    assert ('seek-end' in ids(p, '找着了')) == (tag == 'cs')
    assert ('seek-end' in ids(p, '还找')) == (tag == 'ch')
    assert ('copies-end' in ids(p, '我爸拿尺子')) == (tag == 'ch')
    expected = ['seek-end'] if tag == 'ch' else []
    assert ids(p, '', year='2024', author='二两冰') == expected
    for q in ('二两冰 2024', '@二两冰 年:2024', '二两冰2024', '二两冰＋2024',
              '还找 2024-08-16', '2024年续挂', '北栈 二两冰 24年'):
        assert ids(p, q) == expected, (q, ids(p, q))
    assert ids(p, '还找', year='2016', author='二两冰') == ['renew-2016']
    assert p.evaluate("""!Q.find('二两冰 2024',{allowed:r=>r.id!=='seek'}).length""")
    public = 'topic' if p.evaluate('S.guest') else 'correction'
    assert ids(p, '原启事寻找的是拍摄者') == ([public] if tag.startswith('c') else [])
    assert ids(p, '勘误刊出') == ([public] if tag.startswith('c') else [])
    assert ids(p, '原刊 2011.08.16')[0] == 'source'
    assert not ids(p, '原启事寻找的是拍摄者 2023-08-16')
    assert ('rumor' in ids(p, '404')) == (tag == 'xh')
    for word in ('毛豆', '原来我应了', '我一直记得我没理她', '那年我二十一'):
        assert not ids(p, word), word


def located(p, key, text, day):
    assert p.evaluate('here().anchor') == key
    row = p.locator('#r-' + key + '.located')
    assert row.is_visible() and text in row.inner_text()
    assert row.locator('time').inner_text() == day
    assert p.input_value('#address').endswith('#' + key)
    assert row.evaluate("""el=>{
        const a=el.getBoundingClientRect(),b=paper.getBoundingClientRect();
        return a.top>=b.top-1&&a.top<=b.bottom-30&&paper.scrollWidth<=paper.clientWidth+1
    }""")
    if key == 'seek-end':
        assert '33 楼' in row.inner_text()
        assert p.locator('[data-record^=renew-]').count() == 15
        assert p.locator('#r-seek').is_visible()


def replies(t, tag, guest):
    p = t.p
    if tag == 'cs':
        ask(p, '找着了')
        assert p.evaluate("cacheResults[0].r.id==='seek-end'&&cacheResults.length>1")
        assert '已结帖' in p.locator('[data-find-id=seek-end]').inner_text()
        t.enter('hit', 0)
        located(p, 'seek-end', '找着了。谢谢大家。', '2023-08-17 22:21')
        assert '找着了' in p.inner_text('#r-seek-end mark')
    elif tag == 'ch':
        if guest:
            p.set_viewport_size(dict(width=390, height=844))
        ask(p, '北栈 二两冰 24年')
        assert not p.locator('.public-receipt').count()
        assert p.is_visible('[data-find-id=seek-end]')
        ask(p, '还找')
        group = p.locator('.hit details[data-expand="find/seek-end"]')
        group.locator('summary').press('Enter')
        assert group.locator('button').count() == 15
        group.locator('[data-find-id=renew-2016]').press('Enter')
        assert p.evaluate("here().anchor==='renew-2016'")
        t.cmd('back')
        assert group.evaluate('d=>d.open')
        assert p.evaluate("document.activeElement.dataset.findId==='renew-2016'")
        tabs = p.evaluate('S.tabs.length')
        p.click('[data-find-id=seek-end]', modifiers=['Control'])
        assert p.evaluate('S.tabs.length') == tabs + 1
        located(p, 'seek-end', '还找。', '2024-08-16 20:16')
        t.cmd('closeTab', p.evaluate('S.active'))
        t.route('search')
        if not p.is_visible('#filter [name=year]'):
            p.click('.find-filters summary')
        p.fill('#filter [name=q]', '')
        p.fill('#filter [name=author]', '二两冰')
        p.select_option('#filter [name=year]', '2024')
        p.click('#filter .primary')
        assert p.evaluate("cacheResults.length===1&&cacheResults[0].r.id==='seek-end'")
        assert p.is_visible('[data-find-id=seek-end]')
        t.enter('hit', 0)
        located(p, 'seek-end', '还找。', '2024-08-16 20:16')
        t.cmd('back')
        assert p.input_value('#filter [name=year]') == '2024'
        assert p.input_value('#filter [name=author]') == '二两冰'
        assert p.evaluate("document.activeElement.dataset.findId==='seek-end'")
        ask(p, '我爸拿尺子')
        t.enter('hit', 0)
        located(p, 'copies-end', '我爸拿尺子', '2023-08-18')
        assert '我爸拿尺子' in p.inner_text('#r-copies-end mark')
        if guest:
            p.set_viewport_size(dict(width=1366, height=768))
    else:
        t.url('bbs.qc/lost/3716#seek-end')
        t.route('dead')
        assert not p.locator('#r-seek-end').count()
        return
    for anchor in ('33', 'seek-end'):
        t.url('bbs.qc/lost/3716#' + anchor)
        t.route('seek')
        assert p.evaluate("here().anchor==='seek-end'")
        assert p.is_visible('#r-seek-end')


def old_issue(t, tag, guest):
    p = t.p
    assert p.input_value('#filter [name=q]') == '北栈 黄雨衣'
    p.locator('[data-find-id=source]').press('Enter')
    t.route('source')
    if guest:
        p.reload()
        t.route('source')
        assert p.evaluate('S.guest&&S.ending') == tag
    assert p.inner_text('#r-source > h1') == '找黄雨衣的姑娘'
    assert p.inner_text('#r-source > .by .signed') == '向晚'
    assert p.inner_text('#r-source > .by time') == '2011-08-16 06:30'
    archive = p.locator('#r-source details[data-expand=source]')
    if tag.startswith('c'):
        assert '旧图注已撤' in archive.locator('summary').inner_text()
        # 「疑似」只在现行勘误中逐字引用，原图注仍然收起。
        assert p.inner_text('#r-source').count('疑似失踪') == 1
        assert '“疑似失踪”缺乏依据' in p.inner_text('#r-source > .ed-amendment')
        assert '身穿黄雨衣的姑娘' not in p.inner_text('#r-source')
        assert not archive.locator('blockquote').is_visible()
        archive.locator('summary').press('Enter')
        assert archive.locator('blockquote').is_visible()
        assert '身穿黄雨衣的姑娘疑似失踪' in archive.locator('blockquote').inner_text()
        archive.locator('summary').press('Enter')
    else:
        assert '疑似失踪' in p.inner_text('#r-source .proof-source')
    note = p.locator('#r-source > .ed-amendment')
    if tag.startswith('c'):
        assert note.count() == 1 and note.is_visible()
        assert note.locator('time').get_attribute('datetime') == '2023-08-18'
        assert note.locator('time').inner_text() == '2023.08.18'
        assert '编辑部勘误' in note.locator('[data-go=correction]').inner_text()
        assert p.evaluate('Q.publicEdition()[1]') in note.inner_text()
        assert '港口快讯' not in note.inner_text()
        assert note.evaluate("""el=>el.getBoundingClientRect().top <
            document.querySelector('#r-source > .quote-text').getBoundingClientRect().top""")
        note.locator('[data-go=correction]').press('Enter')
        t.route('correction')
        assert p.evaluate('S.guest') is guest
        assert '原刊 2011.08.16' in p.inner_text('.ed-issue')
        assert '2023.08.18' in p.inner_text('.ed-issue')
        if guest:
            public_text(p.inner_text('.ed-reader'), tag)
        t.cmd('back')
        t.route('source')
        assert note.count() == 1
    else:
        assert not note.count() and not p.locator('#r-source [data-go=correction]').count()
    t.link('reprint', '#r-source .proof-source ')
    t.route('reprint')
    assert '姑娘失踪' in p.text_content('#r-reprint .quote-text')
    assert not p.locator('#r-reprint .ed-amendment').count()
    ref=p.locator('#r-reprint > .ed-crossref')
    if tag.startswith('c'):
        assert ref.is_visible() and ref.locator('time').inner_text()=='2023.08.18'
        assert bool(ref.locator('[data-go=dawn27]').count())==(tag=='ch' and p.evaluate("S.tasks.dawn==='ch'"))
        assert ref.locator('[data-go=correction]').is_visible()
        assert not p.is_visible('#r-reprint .quote-text')
        p.locator('#r-reprint .ed-archive > summary').press('Enter')
        assert '姑娘失踪' in p.inner_text('#r-reprint .quote-text')
        assert p.is_visible('#r-reprint .quote-text')
    else:
        assert not ref.count() and p.is_visible('#r-reprint .quote-text')
    t.cmd('back')
    t.cmd('back')
    t.route('search')
    assert p.input_value('#filter [name=q]') == '北栈 黄雨衣'
    if tag.startswith('c'):
        # 已核转载在检索结果中折叠。选中网摘以后，直接显示搜到的那句旧文。
        ask(p, '北浅候船室外')
        hit=p.locator('[data-find-id=reprint]').first
        if not hit.is_visible():
            p.locator('details:not([open])').filter(has=hit).last.locator('summary').first.press('Enter')
        hit.press('Enter')
        t.route('reprint')
        assert p.locator('#r-reprint .quote-text mark').first.is_visible()
        assert ref.is_visible() and p.evaluate('S.guest') is guest
        t.cmd('back')
        t.route('search')
        t.cmd('back')
        t.route('search')
        assert p.input_value('#filter [name=q]') == '北栈 黄雨衣'


def check_role(t, tag, guest):
    p = t.p
    if guest:
        t.url('nav.qc/correction')
        t.enter('guestSearch')
    else:
        ask(p, '北栈 黄雨衣')
    assert p.evaluate('!!S.guest') is guest
    check_index(p, tag)
    assert p.is_visible('.public-receipt')
    old_issue(t, tag, guest)
    if guest and tag.startswith('x'):
        assert 'topic' not in ids(p, '北栈')
        assert not p.locator('#paper [data-go=topic]').count()
        assert 'reprint' in ids(p, '北栈 黄雨衣')
    if tag.startswith('c'):
        record = 'topic' if guest else 'correction'
        assert p.is_visible('[data-find-id=' + record + ']')
        ask(p, '匿名更正')
        assert p.evaluate('cacheResults[0].r.id') == record
        assert p.inner_text('[data-find-id=' + record + '] time') == '2023-08-18'
        assert '栖川晚报' in p.inner_text('[data-find-id=' + record + ']')
        t.enter('hit', 0)
        t.route(record)
        assert p.inner_text('.ed-issue time') == '2023.08.18'
        assert '勘误刊出' in p.inner_text('.ed-issue')
        if guest:
            public_text(p.inner_text('#r-topic'), tag)
            assert 'topic' not in ids(p, '向晚', author='向晚', site='press', year='20230816')
    for q in ('站点:资料室 北栈', '作者:二两冰 3716', '年份:2009 北栈'):
        ask(p, q)
        assert not p.locator('.public-receipt').count()
    replies(t, tag, guest)
    if guest:
        t.enter('exitGuest')
    print(tag, '游客席' if guest else '校对席', '检索、跳楼、按年筛选、权限通过')


def main():
    with game(390, 844) as p:
        p.set_default_timeout(8500)
        t = Player(p)
        t.url('nav.qc/correction')
        t.enter('guestSearch')
        old_issue(t, '', True)
    with game(pure=True) as p:
        p.set_default_timeout(8500)
        t = Player(p)
        opening(t)
        relay(t)
        audio(t)
        t.link('release')
        for tag in ('cs', 'xs', 'ch', 'xh'):
            t.route('release')
            assert not p.evaluate('S.ending')
            check_index(p, '')
            t.cmd('public', tag[0])
            t.cmd('envelope', tag[1])
            t.url('paper.qc/source')
            t.route('source')
            assert not p.locator('#r-source .ed-amendment,#r-source [data-go=correction]').count()
            t.cmd('back')
            t.route('release')
            t.cmd('preview')
            check_index(p, '')
            t.cmd('seal')
            t.route('correction')
            check_role(t, tag, False)
            if tag == 'ch':
                t.url('nav.qc/correction')
                t.enter('dawnRead')
                t.enter('close')
                assert p.evaluate("S.tasks.dawn==='ch'&&Q.playerStamp().startsWith('2024-')")
                switch_display(t, False)
            check_role(t, tag, True)
            if tag == 'ch':
                switch_display(t, True)
            stored(t)
            t.cmd('before')
            t.cmd('beforeOK')
            p.reload()
        check_index(p, '')


if __name__ == '__main__':
    with browser_pool():
        main()
