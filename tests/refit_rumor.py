"""从相机实玩到桃核来信，核对早帖、图像裁边、游客范围和翻回旧信的时间。"""
from play import game, Player, opening, relay, audio
from refit_ending import stored, switch_display
from refit_find import ask


EARLY = [('rumor-1', '07:55'), ('dawn18', '08:01'), ('dawn19', '08:02')]
LATE = [('dawn35', '08:06'), ('dawn20', '08:08'), ('dawn21', '08:09'),
        ('dawn22', '08:13'), ('dawn25', '08:28'), ('dawn26', '08:37')]


def pixels(p, kind):
    image = p.locator(f'[data-tea-shot={kind}]')
    assert image.count() == 1 and image.is_visible()
    assert image.get_attribute('role') == 'img'
    alt = image.get_attribute('aria-label')
    if kind != 'corner':
        assert all(piece in alt for piece in ('07:36', '红桃七', '404', '此人不存在'))
    w, h, rgba = image.evaluate("""c=>[c.width,c.height,
        Array.from(c.getContext('2d').getImageData(0,0,c.width,c.height).data)]""")
    assert len(set(rgba)) > 12
    return w, h, bytes(rgba)


def crop(image, x, y, w, h):
    stride, height, rgba = image
    assert stride >= x + w and height >= y + h
    return b''.join(rgba[4 * (i * stride + x):4 * (i * stride + x + w)] for i in range(y, y + h))


def fits(p, selector, view='#paper'):
    assert p.locator(selector).first.evaluate("""(el,scope)=>{
        const box=document.querySelector(scope), area=box.getBoundingClientRect(),r=el.getBoundingClientRect();
        return box.scrollWidth<=box.clientWidth+1 && r.width>0 && r.height>0 &&
               r.top>=area.top-1&&r.bottom<=area.bottom+1&&r.left>=area.left-1&&r.right<=area.right+1
    }""", view), (p.viewport_size, selector)


def timeline(p, late):
    rows = EARLY + LATE if late else EARLY
    stamp = '08:43' if late else '08:03'
    assert p.evaluate('Q.playerStamp()') == '2023-08-18 ' + stamp
    assert p.inner_text('#time') == stamp
    assert p.evaluate("""P.rumor.rows.filter(pageAllowed).map(r=>[r.id,r.at.slice(-5)])""") == [list(r) for r in rows]
    assert p.evaluate("""P.rumor.rows.filter(pageAllowed).every(r=>r.at<=Q.playerStamp())""")
    assert p.evaluate("""Object.values(R).filter(r=>r.afterMail&&pageAllowed(r)).length""") == (8 if late else 0)
    assert p.evaluate("""['七点三十六','表快六分钟'].every((q,i)=>
        Q.find(q,{allowed:pageAllowed}).some(h=>h.r.id===['dawn18','dawn19'][i]))""")
    assert p.evaluate("""Q.find('桶盖上头那颗白点',{allowed:pageAllowed}).some(h=>h.r.id==='dawn35')""") is late
    assert not p.evaluate("""Q.find('我只私下发给过一个人',{allowed:pageAllowed}).length""")
    assert p.evaluate("checkState(S)")


def guest(t, late):
    p = t.p
    t.url('nav.qc/correction')
    t.enter('guestSearch')
    assert p.evaluate('S.guest')
    ask(p, '红桃七')
    p.locator('[data-find-id=rumor]').press('Enter')
    t.route('rumor')
    timeline(p, late)
    assert p.is_visible('[data-tea-shot=post]')
    assert p.locator('[data-tea-shot=corner]').count() == int(late)
    assert not p.locator('[data-tea-shot=letter],[data-ed-art],[data-act=edOpen],[data-act=edWork]').count()
    assert all(s not in p.inner_html('#paper') for s in ['只私下发给', '私信整图', '未裁原图', '谁先转的，还不知道'])
    t.enter('exitGuest')
    assert not p.evaluate('S.guest')


def early(t):
    p = t.p
    t.enter('mail', 'xh')
    assert '2023-08-18 08:03' in p.inner_text('.mail-story .sent')
    assert '桃核往茶馆贴了张报错图' in p.inner_text('.mail-story')
    t.link('rumor')
    t.route('rumor')
    timeline(p, False)
    assert '07:42' in p.inner_text('#r-rumor .by time')
    assert p.is_visible('#r-dawn18') and p.is_visible('#r-dawn19')
    assert not p.locator('#r-dawn35,[data-tea-shot=letter],[data-tea-shot=corner],[data-act=edOpen]').count()
    post = pixels(p, 'post')
    assert post[:2] == (214, 144)
    t.url('bbs.qc/rumor#dawn35')
    t.route('dead')
    t.cmd('back')
    p.reload()
    timeline(p, False)
    assert pixels(p, 'post') == post
    guest(t, False)
    return post


def compare(t, post):
    p = t.p
    t.url('nav.qc/correction')
    t.enter('dawnRead')
    assert '2023-08-18 08:43' in p.inner_text('.mail-story .sent')
    assert '早上我只私下发给过一个人' in p.inner_text('.mail-story')
    whole = pixels(p, 'letter')
    assert whole[:2] == (232, 144)
    assert crop(whole, 0, 0, *post[:2]) == post[2]
    assert len(set(crop(whole, 214, 93, 16, 36))) > 12
    assert p.locator('.mail-story [data-go]').evaluate_all('els=>els.map(b=>b.dataset.go)') == ['dawn35', 'dawn23', 'dawn26']
    t.link('dawn35')
    t.route('rumor')
    timeline(p, True)
    assert '08:06' in p.inner_text('#r-dawn35 .by time')
    assert pixels(p, 'post') == post
    corner = pixels(p, 'corner')
    assert corner[:2] == (40, 48)
    assert crop(post, 174, 84, *corner[:2]) == corner[2]
    assert not p.locator('#paper [data-tea-shot=letter]').count()
    t.enter('edOpen')
    t.route('correction')
    assert p.evaluate("document.activeElement.dataset.act==='edWork'")
    assert '07:36' in p.inner_text('.ed-clock')
    assert not p.locator('[data-val=merge]').count()
    t.enter('edWork', -5)
    assert '07:31' in p.inner_text('.ed-clock') and not p.locator('[data-val=merge]').count()
    p.reload()
    assert '07:31' in p.inner_text('.ed-clock')
    t.enter('edWork', -1)
    assert '07:30' in p.inner_text('.ed-clock')
    t.enter('edWork', 'merge')
    assert '谁先转的，还不知道' in p.inner_text('.ed-visit')
    p.locator('.ed-visit [data-go]').press('Enter')
    t.route('rumor')
    assert p.is_visible('#r-dawn35 .ed-inset')
    p.reload()
    assert p.evaluate('S.tasks.edition.merged&&S.tasks.edition.minute===30')
    t.url('nav.qc/correction')
    t.enter('mail', 'xh')
    assert '2023-08-18 08:03' in p.inner_text('.mail-story .sent')
    assert not p.locator('[data-tea-shot=letter]').count()
    t.link('rumor')
    timeline(p, True)
    guest(t, True)


def layout(t):
    p = t.p
    for w, h in [(390, 844), (320, 675), (844, 390)]:
        p.set_viewport_size(dict(width=w, height=h))
        t.url('bbs.qc/rumor')
        fits(p, '[data-tea-shot=post]')
        t.url('nav.qc/correction')
        t.enter('dawnRead')
        fits(p, '[data-tea-shot=letter]', '#popup')
        fits(p, '#popup [data-act=edOpen]', '#popup')
        t.enter('edOpen')
        fits(p, '.ed-visit canvas')
        fits(p, '.ed-visit [data-act=edWork]')
        assert p.evaluate("document.activeElement.dataset.act==='edWork'")
        t.url('bbs.qc/rumor#dawn35')
        fits(p, '[data-tea-shot=corner]')
    p.set_viewport_size(dict(width=1366, height=768))


def main():
    with game(pure=True) as p:
        p.set_default_timeout(8500)
        t = Player(p)
        opening(t)
        relay(t)
        audio(t)
        t.link('release')
        t.enter('public', 'x')
        t.enter('envelope', 'h')
        t.enter('preview')
        assert not p.evaluate('pageAllowed(P.rumor)')
        t.enter('seal')
        t.route('correction')
        post = early(t)
        print('08:03 旧信、首楼裁图、三层早帖和游客范围通过')
        switch_display(t, False)
        layout(t)
        print('横竖屏公开附件、私信、拨表焦点和放大图通过')
        compare(t, post)
        print('08:43 私信整图、08:06 公共局部、六分钟对表和翻旧信通过')
        switch_display(t, True)
        stored(t)
        t.enter('before')
        t.enter('beforeOK')
        p.reload()
        t.route('release')
        assert not p.evaluate("pageAllowed(P.rumor)||P.rumor.rows.some(pageAllowed)")
        assert not p.evaluate("Q.find('红桃七',{allowed:pageAllowed}).some(x=>x.r.page==='rumor')")
        print('封版前不见桃核截图和后续回复')


if __name__ == '__main__':
    main()
