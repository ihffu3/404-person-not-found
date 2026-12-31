"""发稿台及四张回信夹页。python -B tests/edition.py，在离线临时 Edge 中运行。"""
import json
from play import game, Player
from desk import backup, put
from feedback import in_view
from river import tap, scene


def empty_draft(t):
    """重选时只保留前期调查和纪念册，不能替玩家做决定。"""
    p = t.p
    t.route('release')
    assert p.locator('.ed-choice[aria-pressed=false]').count() == 4
    # 空白发稿台可独立试读、试拆。只有选齐两件才可生成交班预览。
    for act in ('edSample', 'edPacket'):
        assert p.locator(f'.ed-desk [data-act={act}]').is_enabled(), act
    for act in ('clearDraft', 'preview'):
        assert p.locator(f'.ed-desk [data-act={act}]').is_disabled(), act
    assert not p.locator('[data-act=seal]').count()
    assert p.evaluate("""!S.ending && !S.story.public && !S.story.envelope &&
        !S.tasks.edition && !S.tasks.dawn && !S.river.flags.returnedBench &&
        !S.river.flags.reflection && !S.mail.some(id=>owns(endingNames,id)||id.startsWith('dawn'))""")


def old_desk(t, complete):
    # 使用旧版字段构造校对席备份。选择、预览、封口、回访均从正式界面操作。
    data = json.loads(backup(t))
    clues = 'path fold cite proof consent l62 number catalog sync'
    if complete:
        clues += ' cut terms'
    data['desk'].update(shot=True, side='R', quiet=True, story={'caption': 'wait'},
                        mail=['return', 'hello'], read=['return', 'hello'],
                        visited=['seek', 'rules', 'migrate', 'source', 'reprint'],
                        clues={k: True for k in clues.split()})
    assert 'edition' not in data['desk']['tasks']
    put(t.p, json.dumps(data).encode())
    t.cmd('loadOK')
    t.url('archive.qc/release')
    t.route('release')


def drafts(t):
    p = t.p
    t.url('archive.qc/release')
    assert not p.locator('.ed-desk').count()
    old_desk(t, False)
    # 缺委托或剪辑时两份草稿都不能写。逐项走界面，核实尚缺的材料。
    assert '应声' not in p.inner_text('#r-release')
    assert not p.locator('.ed-desk,[data-act=public],[data-act=envelope],[data-act=preview],[data-act=seal]').count()
    assert p.locator('.ed-wait [data-go]').evaluate_all("els=>els.map(x=>x.dataset.go)") == ['terms','deck']
    assert not p.evaluate('before || dlg.open || canSend() || S.story.public || S.story.envelope')
    t.link('terms', '.ed-wait ')
    t.route('terms')
    assert p.locator('.rvMandateLines p').all_inner_texts()==['十秒成片、两声船钟。','家人交谈须核本人回信，不夹带旁人。']
    assert '原带留馆' in p.inner_text('.rvMandateFoot')
    assert not p.locator('[data-act=public],[data-act=seal]').count()
    assert not t.active('terms')
    t.enter('agree')
    assert t.active('terms') and not p.is_visible('[data-act=agree]')
    t.cmd('back')
    t.route('release')
    assert p.locator('.ed-wait [data-go]').evaluate_all("els=>els.map(x=>x.dataset.go)") == ['deck']
    assert not p.locator('.ed-desk,[data-act=envelope],[data-act=preview],[data-act=seal]').count()
    assert not p.evaluate('before || dlg.open || canSend() || S.story.public || S.story.envelope')
    old_desk(t, True)
    empty_draft(t)
    for width, height in [(1280, 720), (1366, 768)]:
        p.set_viewport_size({'width': width, 'height': height})
        in_view(p, '.ed-desk button')
    choices = p.locator('.ed-choice[aria-pressed=false]')
    assert choices.count() == 4
    t.enter('edFiles')
    assert p.locator('.ed-report blockquote').count()==6
    assert '眼镜盒' in p.inner_text('.ed-report') and '一并撤下' in p.inner_text('.ed-report')
    t.key('.ed-report summary','Enter')
    assert '电话号码' in p.inner_text('.ed-report') and '十份' in p.inner_text('.ed-report')
    t.enter('close')
    assert choices.count()==4
    assert p.locator('.rvLayoutActions [data-act=preview]').is_disabled()
    assert p.locator('.ed-choice').evaluate_all("els=>els.map(x=>x.getAttribute('aria-label'))") == [
        '匿名更正','撤下专题','定向寄出','凭号自取']
    t.enter('mail', 'return')
    assert '只寄给我' in p.inner_text('#inside') and '别再登照片' in p.inner_text('#inside')
    t.enter('close')
    assert choices.count()==4 and not p.evaluate('before || S.ending')
    t.enter('public', 'c')
    p.keyboard.press('Tab')
    assert p.evaluate("document.activeElement.dataset.val==='x'")
    other = p.locator('.ed-choice[data-val=x]')
    other.hover()
    assert other.evaluate(r"""b=>{
      const on=document.querySelector('.ed-choice[aria-pressed=true]');
      const rgb=getComputedStyle(b).backgroundColor.match(/\d+/g).map(Number);
      return Math.min(...rgb)>200 && getComputedStyle(on).backgroundColor!==
        getComputedStyle(b).backgroundColor && getComputedStyle(on,'::before').content.includes('✓')
    }""")
    p.keyboard.press('Space')
    assert p.locator('.ed-desk [data-act=preview]').is_disabled()
    for act in ['edFiles','edSample','envelope']:
        p.keyboard.press('Tab')
        assert p.evaluate('document.activeElement.dataset.act') == act
    assert p.evaluate("document.activeElement.dataset.val==='s'")
    p.keyboard.press('Enter')
    assert p.evaluate("S.story.public==='x'&&S.story.envelope==='s'&&!S.ending")
    t.enter('preview')
    t.key('.ed-preview [data-act=close]', 'Enter')
    assert p.evaluate('!!before && !S.ending')
    t.enter('clearDraft')
    p.reload()
    empty_draft(t)
    print('Drafts, consent, hover and keyboard passed', flush=True)


def fits(p, scope='#paper'):
    assert p.locator(scope).evaluate('el=>el.scrollWidth<=el.clientWidth+1'), scope


def preview(t, branch):
    p = t.p
    empty_draft(t)
    for key, value in zip(('public', 'envelope'), branch):
        t.enter(key, value)
        assert p.evaluate("document.activeElement.getAttribute('aria-pressed')==='true'")
        if key == 'public':
            assert p.locator('.ed-desk [data-act=preview]').is_disabled()
            before = p.evaluate('JSON.stringify(before)')
            t.enter('edSample')
            single = p.locator('.publicSample > :is(h2,p,small)').all_inner_texts()
            assert len(single)==3
            assert not p.locator('#inside .ed-private,#inside [data-act=seal]').count()
            assert not any(w in p.inner_text('#inside') for w in ['二两冰','七秒','取件号','原带','私信','应声','毛豆'])
            assert p.evaluate('JSON.stringify(before)') == before
            assert not p.evaluate('S.guest || S.ending || S.story.envelope')
            t.enter('close')
    if branch=='xh':
        t.enter('edFiles');fits(p, '#popup')
        assert p.locator('.ed-report [data-go="seek-13"]').count()==1
        t.enter('close')
        assert p.locator('.ed-choice[aria-pressed=true]').count()==2
    t.enter('preview')
    assert p.is_visible('.ed-preview')
    visible = p.inner_text('.publicSample')
    private = p.inner_text('.ed-private')
    assert '原图' in private and '七秒' in private and '00:49–00:56' in private
    assert ('二两冰本人' if branch[1] == 's' else '本人凭取件号') in private
    assert ('不寄录音' in private)==(branch[1]=='h')
    assert '取件号' not in visible
    assert ('匿名更正' if branch[0] == 'c' else '退出检索') in private
    assert not any(w in visible for w in ['二两冰', '七秒', '收件人', '母亲', '应声', '00:49'])
    assert not any(w in p.inner_text('.ed-preview') for w in ['已结帖', '续挂', '茶馆', '仅你可见', '找着了'])
    draft = p.locator('.publicSample > :is(h2,p,small)').all_inner_texts()
    assert draft == single
    assert draft == (['勘误 · 北栈旧闻','原启事寻找的是拍摄者。本报原图注所称“疑似失踪”缺乏依据，现撤回图注，向当事人致歉。','栖川晚报　·　原刊 2011.08.16　B4-0816-07\n勘误刊出　2023.08.18']
                     if branch[0]=='c' else
                     ['这页已经撤下','专题停止收录。旧网摘仍由原站保管。','栖川晚报　·　8 月 18 日读者版改登《江上天气》'])
    assert p.locator('.ed-cost').count()==2
    assert p.evaluate('before.story.public+before.story.envelope')==branch
    assert p.evaluate('!before.ending && !S.ending && !before.guest && checkState(before)')
    fits(p, '#popup')
    t.key('.ed-preview [data-act=seal]', 'Enter')
    if not p.evaluate('QCWorld.classic()'):
        scene(p, 'finale')
        tap(p, 'leaveFilm')
    else:
        assert p.locator('.rvPrintFrames[open] p:visible').count()==3
        assert p.is_visible('.rvReturnVisit [data-w=seeFilm]')
    assert not p.is_visible('#river')
    t.route('correction')
    assert p.evaluate('S.ending') == branch
    t.cmd('mail',branch,area='#paper ')
    assert p.locator('.ed-claim').count()==int(branch[1]=='h')
    if branch[1]=='h':
        assert '取件号' in p.inner_text('.ed-claim')
        fits(p, '#popup')
    t.enter('close')
    title = 'h1' if branch == 'ch' else 'h2'
    assert draft == p.locator(f'.ed-reader > :is({title},p,.ed-issue)').all_inner_texts()
    assert not p.locator('.ed-visit,.ed-private,[data-act=edOpen]').count()


def picture(p):
    return p.locator('[data-ed-art]').first.evaluate('c=>c.toDataURL()')


def visit(t, branch, moves, dest, narrow=False):
    p = t.p
    t.enter('dawnRead')
    assert p.is_visible('[data-envelope='+branch+']')
    t.enter('edOpen')
    assert p.is_visible('.ed-visit')
    assert not p.locator('.ed-revisit').count()
    assert p.evaluate("!S.tasks.edition && document.activeElement.dataset.act==='edWork'")
    if not narrow and branch == 'cs':
        t.cmd('hide')
        assert p.evaluate('S.hidden')
        t.click('#clip')
        assert p.is_visible('.ed-visit') and not p.evaluate('S.hidden')
    start = picture(p)
    fits(p)
    if branch == 'ch':
        for v in [2, 1, 0, 3]:
            t.enter('edWork', v)
        assert not p.locator('[data-val=print][data-act=edWork]').count()
        for _ in range(4):
            t.enter('edWork', 'back')
    for i, move in enumerate(moves):
        t.enter('edWork', move)
        assert p.evaluate("checkState(S) && Q.goodEdition(S.tasks.edition)")
        assert p.evaluate("document.activeElement.closest('.ed-visit')!==null")
        fits(p)
        if i == 0:
            interim = picture(p)
            assert interim != start
            p.reload()
            assert picture(p) == interim
    done = picture(p)
    assert done != interim and done != start
    # 现在四条都允许另存回访。集齐后仍有入口，不展示未看的分支。
    assert p.is_visible('.ed-revisit')
    assert p.locator('.ed-revisit button').evaluate_all("els=>els.map(x=>x.dataset.act)")==['before','storage']
    assert '另存这条路线' in p.inner_text('.ed-revisit')
    assert not p.locator('.ed-revisit span,.ed-revisit [data-w^="archiveFilm:"]').count()
    if not narrow and branch=='cs':
        t.enter('before')
        assert '当前整份进度会存入本机' in p.inner_text('#inside')
        assert '报纸和信封重新选' in p.inner_text('#inside')
        t.cmd('close')
        assert p.evaluate('S.ending')==branch and picture(p)==done
    assert not p.locator('[data-act=edWork]').count()
    t.key('.ed-visit [data-go]', 'Enter')
    t.route(dest)
    assert picture(p) == done and p.locator('.ed-inset').count() == 1
    if branch in ('cs','ch'):
        inset=p.locator('.ed-inset')
        stamp=p.evaluate('Q.playerStamp()')
        assert inset.locator('time').inner_text()==stamp
        assert not inset.locator('xpath=ancestor::article').count()
        if branch=='ch':
            assert '旧' in p.inner_text('#r-dawn29 .quote-text')
            assert p.locator('#r-dawn30').evaluate("e=>!!(e.compareDocumentPosition(document.querySelector('.ed-inset'))&4)")
            assert p.locator('.ed-crossref [data-go=dawn27]').is_visible()
            assert '5 楼' in p.inner_text('.ed-crossref')
    fits(p)
    p.reload()
    assert picture(p) == done
    back = p.evaluate('address(here().id)')
    t.enter('edOpen')
    t.route('correction')
    assert picture(p) == done
    t.cmd('guestSearch')
    t.url(back)
    assert not p.locator('[data-act=edOpen],[data-act=edWork]').count()
    assert bool(p.locator('.ed-inset').count()) == (branch in ('cs', 'ch'))
    if branch in ('cs', 'ch'):
        assert picture(p) == done
    t.url('nav.qc/correction')
    assert not p.locator('.ed-visit,[data-act=dawnRead]').count()
    assert not p.locator('.ed-reader [data-act=search]').count()
    assert '黄雨衣' not in p.inner_text('.ed-reader')
    t.url('archive.qc/release')
    assert not p.locator('.ed-desk,.ed-preview').count()
    t.cmd('exitGuest')
    assert picture(p) == done
    if not narrow:
        saved = json.loads(backup(t))
        assert p.evaluate("""() => {
         const tr=S.tasks.edition;
         return !Q.goodEdition(tr,'',S.ending) && !Q.goodEdition(tr,S.ending,'') &&
             !Q.goodEdition({...tr,extra:true}) && !Q.goodEdition(null)
        }""")
        broken = json.loads(json.dumps(saved))
        broken['desk']['tasks']['edition']['branch'] = 'invalid'
        put(p, json.dumps(broken).encode())
        p.locator('#toast').filter(has_text='损坏').wait_for()
        assert picture(p) == done
        put(p, json.dumps(saved).encode())
        t.cmd('loadOK')
        assert picture(p) == done
    t.cmd('more')
    t.cmd('storage')
    t.cmd('before')
    t.cmd('beforeOK')
    t.route('release')
    assert p.evaluate('!S.tasks.edition && !S.ending && !S.tasks.dawn')
    empty_draft(t)
    print(branch, 'narrow' if narrow else 'desktop', 'passed', flush=True)


def branches(t, narrow):
    p = t.p
    seen=set(p.evaluate('[...seenEndings]'))
    if narrow:
        t.cmd('settings', area='#tray ')
        t.cmd('size', 2)
        t.cmd('close')
    for branch, moves, page in [
        ('cs', ['tree', 'high'] if narrow else ['bench', 'low'], 'copies'),
        ('xs', ['top', 'top', 'bottom', 'top', 'tuck'], 'terms'),
        ('ch', [0, 1, 2, 3, 'print'], 'reprint'),
        ('xh', [1, -1, -5, -1, 'merge'], 'rumor'),
    ]:
        if narrow:
            w, h = (320, 675) if branch[1] == 'h' else (390, 844)
            p.set_viewport_size({'width': w, 'height': h})
        fits(p)
        preview(t, branch)
        seen.add(branch)
        assert set(p.evaluate('[...seenEndings]'))==seen
        visit(t, branch, moves, page, narrow)
        assert set(p.evaluate('[...seenEndings]'))==seen
    assert p.evaluate('seenEndings.size===4')


if __name__ == '__main__':
    with game(pure=True) as page:
        player = Player(page)
        drafts(player)
        branches(player, False)
        branches(player, True)
