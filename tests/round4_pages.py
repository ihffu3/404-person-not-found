"""第四轮的页面回归。python -B tests/round4_pages.py [单项名称 ...]"""
import sys

from dawn_light import marked, spot as sample, table
from dawn_reader import pair
from play import Player, browser_pool, game
from refit_parcel import view
from refit_reading import visit
from refit_ticket import begin, compare, ledger, same_line
from river import scene, spot, tap


def desktop_folder(p):
    begin(p)
    same_line(p)
    compare(p, '7 楼')
    ledger(p)
    folder = p.locator('#shortcuts [data-act=folder]')
    folder.dblclick()
    assert p.is_visible('#popup'), '桌面图标双击时，落在窗口外的第二下立即关掉了剪贴簿'
    p.mouse.click(4, 4)
    assert not p.is_visible('#popup'), '独立的窗口外单击仍要关闭'
    folder.click()
    assert p.is_visible('#popup')
    p.keyboard.press('Escape')
    assert not p.is_visible('#popup')


def visitor_folder(p):
    t = Player(p)
    view(p, at='correction')
    t.cmd('guestSearch')
    before = p.evaluate('here().id')
    assert p.evaluate('S.guest') and before != 'correction'
    t.cmd('folder', area='#status ')
    assert '切回校对身份' in p.inner_text('#inside')
    t.cmd('exitGuest', '')
    assert not p.evaluate('S.guest')
    t.route(before)
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    t.cmd('folder', area='#status ')
    t.cmd('exitGuest', 'return')
    t.route('correction')
    assert p.evaluate('!S.guest && checkState(S)')


def register_pick(p):
    from dawn_filing import opened, overlay, ask
    t = Player(p)
    begin(p)
    t.link('quote')
    overlay(t)
    t.link('ledger')
    opened(t)
    ask(t, True)
    t.cmd('path', 0)
    # 从展开原簿的底端交班，也需要同时看到题干和可操作的照片。
    assert p.is_visible('.ticketPick [data-w=returnPhoto]:focus')
    assert p.locator('.ticketReturn').evaluate("""el=>{
        const s=document.getElementById('paper').getBoundingClientRect();
        const b=el.getBoundingClientRect();
        const img=document.querySelector('[data-w=returnPhoto]').getBoundingClientRect();
        return b.top>=s.top-1&&img.bottom<=s.bottom+1
    }"""), '选片时不知道替谁选图'
    t.world('returnPhoto')
    assert p.evaluate("received('image')")
    p.evaluate("openMail('image')")
    assert '拿清样' not in p.inner_text('#inside [data-w="walk:editor"]')
    tap(p, 'walk:editor')
    scene(p, 'editor')
    spot(p, 'desk')
    assert p.is_visible('#rvPanel [data-w="page:topic"]')
    t.world('page:topic')
    t.route('topic')
    p.evaluate("QCWorld.enter('kiosk')")
    scene(p, 'kiosk')
    assert '回看' in p.inner_text('.rvPlace time')


def settings(p):
    t = Player(p)
    scene(p, 'opening')
    tap(p, 'skip')
    scene(p, 'jetty')
    p.keyboard.press('Escape')
    tap(p, 'openSettings')
    assert p.locator('#inside [data-volume]').count() == 3
    for control in ('[data-act=motion]', '[data-act=size]', '[name=pixelMode][value=classic]'):
        assert p.is_visible('#inside ' + control), control
    # 配乐试听也叫「夏末机房」。这里只针对桌面主题按钮及两项站内跳转。
    desktop = '#inside [data-act=wall], #inside [data-go=gallery], #inside [data-go=pic], #inside [data-go=cabbage]'
    assert not p.locator(desktop).count(), '还没见到电脑，设置中已出现桌面主题/壁纸/小蟹'
    t.cmd('close')
    if p.is_visible('[data-w=resume]'):
        tap(p, 'resume')
    spot(p, 'bench')
    tap(p, 'shutter')
    tap(p, 'nextDay')
    spot(p, 'pc')
    tap(p, 'link')
    t.route('photo')
    same_line(p)
    compare(p, '7 楼')
    ledger(p)
    t.cmd('settings', area='#tray ')
    assert p.locator(desktop).count() == 3, '完成交图后桌面入口应恢复'
    t.cmd('close')
    # 旧档的调查进度存在，可能没有后来增加的首次入座标志。
    assert p.evaluate('delete S.river.flags.pc; persist(false); checkState(S)')
    p.reload()
    t.route('ledger')
    t.cmd('settings', area='#tray ')
    assert p.locator(desktop).count() == 3, '旧档缺 pc 标志不能导致设置丢失'


def receipt(p, classic=False):
    t = Player(p)
    scene(p, 'opening')
    if classic:
        p.keyboard.press('Escape')
        tap(p, 'openSettings')
        p.locator('[name=pixelMode][value=classic]').check()
        p.locator('[name=webFormat][value=full]').check()
        t.cmd('savePreferences')
        for _ in range(3):
            tap(p, 'nextBeat')
        t.route('camera')
        t.cmd('shoot')
    else:
        tap(p, 'skip')
        spot(p, 'bench')
        tap(p, 'shutter')
    header = p.locator('.ticketStub summary:visible')
    for expected, action in [('▶', 'key'), ('▼', 'click'), ('▶', None)]:
        content = header.evaluate("""e=>[e.innerText, ...['::marker','::before','::after']
            .map(q=>getComputedStyle(e,q).content)].join(' ')""")
        assert expected in content, ('收件联没有对应的显式箭头', classic, expected, content)
        assert p.is_visible('.ticketStub p') == (expected == '▼')
        if action == 'click':
            header.click()
        elif action == 'key':
            header.press('Enter')
    if classic:
        tap(p, 'webTomorrow')
        tap(p, 'openTicket')
        t.route('photo')
        t.cmd('settings', area='#tray ')
        assert p.is_visible('#inside [data-act=wall]') and p.is_visible('#inside [data-go=cabbage]')


def bag(p):
    p.evaluate("QCWorld.flags().returned=true; QCWorld.enter('room')")
    scene(p, 'room')
    bag_button = p.locator('[data-w=bag]:visible')
    assert '挎包' in bag_button.inner_text()
    p.evaluate("QCWorld.pickup('negative',true); QCWorld.pickup('spool')")
    for key, name in [('negative', '显出黑边的五寸样'), ('spool', '乙卷取带卡')]:
        for width, height in [(1280, 720), (390, 844)]:
            p.set_viewport_size({'width': width, 'height': height})
            label = bag_button.inner_text()
            names = bag_button.evaluate("b=>[b.innerText,b.getAttribute('aria-label'),b.title].join(' ')")
            assert '挎包' in names and name in names, (width, '挎包或完整装备名丢失', names)
            if width > 800:
                assert '挎包' in label and name in label
            assert bag_button.evaluate("""b=>{
                const r=b.getBoundingClientRect();
                return r.left>=0 && r.right<=innerWidth+1 && r.bottom<=innerHeight+1 &&
                    b.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))
            }"""), ('挎包受遮挡', width, key)
        bag_button.press('Enter')
        assert p.is_visible(f'[data-w="hold:{key}"][aria-pressed=true]')
        tap(p, 'hold:spool')
        tap(p, 'resume')
    assert not p.evaluate('QCWorld.flags().carry')


def signature(p):
    t = Player(p)
    view(p, at='relay')
    pair(t)
    home = p.locator('#inside .rvCardName [data-go=missing]')
    assert home.count() == 1 and home.is_visible()
    assert home.evaluate("el=>getComputedStyle(el,'::before').content!=='none'"), '会员卡缺小屋图标'
    assert '404' not in home.inner_text(), '不提前揭示小屋状态'
    hint = p.inner_text('#inside .rvReadHint')
    assert '下方' in hint and '穿孔' in hint and '拖到下栏' not in hint, hint
    t.key('#inside [data-w=idNames]', 'Enter')
    assert p.locator('.rvNames b').all_text_contents() == ['04836', '08436']
    t.cmd('match')
    t.key('#inside [data-w=idPress]', 'Enter')
    assert t.active('number') and p.evaluate('checkState(S)')


def light(p, side):
    t = table(p, side)
    note = ''.join(p.inner_text('#inside').split())
    assert '留样·可选' in note and '0/4' not in note and '0/3' not in note, note
    assert not p.is_visible('#lightMarks')
    marked(p)
    if side == 'L':
        t.keep_pair()
        t.link('ledger')
        t.route('ledger')
        marked(p)
        return
    names = []
    for mark, x, y in [('lightStools', 299, 110), ('lightCoat', 343, 86),
                       ('lightTicket', 233, 140), ('lightBoat', 215, 80)]:
        sample(p, x, y)
        t.click('#lightNew' if mark == 'lightTicket' else '#lightOld')
        names.append(mark)
        marked(p, *names)
        assert p.locator('#lightMarks > *:visible').count() == 4, '第一次主动留样才展开四格'
        assert p.locator('#lightMarks button:enabled').count() == len(names), '空格不能当实物回看'
        assert ('收齐' in p.inner_text('#lightNote')) == (len(names) == 4)
    t.link('ledger')
    t.cmd('compare')
    marked(p, *names)
    t.key('#lightMarks [data-mark=lightTicket]', 'Enter')
    assert p.is_visible('#lightMarks [data-mark=lightTicket][aria-pressed=true]')


def early(p, full):
    t = Player(p)
    if full:
        view(p, full=True, at='photo')
    else:
        begin(p)
    t.cmd('whole', 'photo')
    link = p.locator('#r-photo-6 [data-go=seek]')
    label = link.evaluate("b=>[b.innerText,b.getAttribute('aria-label'),b.title].join(' ')")
    assert '失物版' in label and '3716' not in label, ('七楼补链提前给出完整编号', label)
    link.press('Enter')
    t.route('seek')
    assert p.evaluate("hasRead('seek') && Q.hasPostNumber()")
    assert p.inner_text('.archive-mark') == '迁站旧档'
    t.cmd('back')
    t.route('photo')
    if full:
        return
    t.link('quote')
    compare(p, '7 楼')
    tap(p, 'replacement')
    t.cmd('path', 0)
    tap(p, 'returnPhoto')
    paper = ''.join(p.inner_text('#paper').split())
    assert '37□□' not in paper and '3716' in paper, ('已读过原楼就补全残号', paper)
    assert '北栈，十六号傍晚，烦请本人联系。' in p.inner_text('.ticketBrief .ticketFragment')
    assert p.inner_text('.ticketBrief [data-go=seek]')=='对照原帖'
    assert not p.is_visible('.ticketBrief [data-go=show]')
    assert not p.is_visible('.gate-slip [data-w=openGate]')
    visit(p,'mailbox')
    t.cmd('mail','image')
    note=p.inner_text('.mail-story')
    assert '3716' in note and '37□□' not in note and '失踪' in note,note
    assert '3716' in p.inner_text('#inside .choices') and p.is_visible('#inside [data-go=seek]')
    assert not p.is_visible('#inside [data-go=show]')
    t.link('seek','#inside ')
    t.route('seek')


def task(p):
    visit(p, 'correction')
    label = p.inner_text('#taskLabel').strip()
    assert label and not label.endswith('·'), ('任务栏截尾', label)
    full = p.evaluate("pageTitle('correction')")
    task_button = p.locator('#task')
    assert task_button.get_attribute('title') == full
    assert full in (task_button.get_attribute('aria-label') or ''), '读屏也应获得完整的标题'


def toast(p):
    visit(p, 'correction')
    for width, height, size in [(1280, 720, 1), (1024, 768, 1.5), (390, 844, 2)]:
        p.set_viewport_size({'width': width, 'height': height})
        p.evaluate("n=>{S.size=n;refresh()}", size)
        p.evaluate("notify('北栈码头，接着核对照片与原帖。剪贴簿里还有一张照相馆的底片。')")
        # 等待显示与停靠栏重排，避免在过渡开始时读到旧位置。
        p.evaluate('()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))')
        folder = p.locator('#status [data-act=folder]')
        rect, note = folder.bounding_box(), p.locator('#toast').bounding_box()
        assert note and rect and 0 <= note['y'] and note['y'] + note['height'] <= rect['y'] + 1, (
            '提示压住剪贴簿', width, size, rect, note)
        folder.click()
        assert p.is_visible('#popup')
        Player(p).cmd('close')


def proof(p, hold):
    t = Player(p)
    p.evaluate('Object.assign(S.clues,{path:true,fold:true});S.river.flags.returnedPhoto=true')
    for key in ('source', 'reprint', 'seek', 'topic'):
        visit(p, key)
    t.enter('absence')
    if hold:
        pending = p.locator('.proof-copy [data-act=holdDraft]')
        assert '压稿' in pending.inner_text() and '稍后' in pending.inner_text(), pending.inner_text()
        pending.click()
        p.reload()
        assert p.evaluate("S.story.heldDraft && !S.story.caption && checkState(S)")
        t.link('correction', '.proof-copy ')
        assert '暂未刊登' in p.inner_text('#paper')
        t.cmd('back')
        t.route('topic')
    else:
        words = p.locator('.pencil-line [data-act=strike]')
        assert words.count() == 6 and not words.filter(has_text='一位').count()
        p.mouse.move(0, 0)
        styles = words.evaluate_all("""els=>els.map(e=>{
            const s=getComputedStyle(e);
            return [s.backgroundColor,s.borderBottomStyle,s.textDecorationLine,s.color].join('|')
        })""")
        assert len(set(styles)) == 1, ('待核的六处不能暗示答案', styles)
        assert words.first.evaluate("""e=>{
            const s=getComputedStyle(e);
            return s.borderBottomStyle==='solid' || s.textDecorationLine.includes('underline') ||
                s.backgroundColor!=='rgba(0, 0, 0, 0)'
        }"""), ('可划字句只靠浅色虚线', styles[0])
        word = p.locator('.pencil-line [data-val=coat]')
        frame = """e=>{
            const s=getComputedStyle(e);
            return [s.backgroundColor,s.outline,s.boxShadow,s.borderBottom].join('|')
        }"""
        plain = word.evaluate(frame)
        word.hover()
        assert word.evaluate(frame) != plain, '鼠标指向词块时缺少反馈'
        p.mouse.move(0, 0)
        word.press('Tab')
        p.keyboard.press('Shift+Tab')
        assert word.evaluate("e=>document.activeElement===e") and word.evaluate(frame) != plain, '键盘焦点不可见'
        word.press('Enter')
        assert word.get_attribute('aria-pressed') == 'true'
        assert word.evaluate("b=>getComputedStyle(b).textDecorationLine.includes('line-through')")
        word.click()
        assert word.get_attribute('aria-pressed') == 'false'
    t.proofread()
    # 校讫的回话就在纸边。刚出现时两项都要能看全，不能让浮条挡住第二项。
    assert p.locator('.proof-preview [data-act=caption]').evaluate_all("""items=>{
        const toast=document.querySelector('#toast').getBoundingClientRect();
        const paper=document.querySelector('#paper').getBoundingClientRect();
        return items.length===2&&items.every(el=>{
            const r=el.getBoundingClientRect();
            return r.top>=paper.top-1&&r.bottom<=paper.bottom+1&&
              (r.bottom<=toast.top||r.top>=toast.bottom||r.right<=toast.left||r.left>=toast.right)
        })
    }"""), '游客版的两个决定有一项被遮住了'
    for reloaded in (False, True):
        if reloaded:
            p.reload()
        assert not p.is_visible('.proof-copy [data-act=holdDraft]'), '已核后仍有重复压稿操作'
        assert p.locator('.proof-preview [data-act=caption]').all_inner_texts() == ['只留地点，暂不配图', '整栏暂缓']
        assert '尚未取得刊登许可' in p.inner_text('.proof-preview')
        assert '发稿时再定' in p.inner_text('.proof-preview')
        assert p.locator('.proof-preview [data-act=caption][aria-describedby~=captionScope]').count() == 2
    t.enter('caption', 'edit')
    t.route('correction')
    visit(p, 'topic')
    t.enter('revoke')
    assert not p.is_visible('.proof-copy [data-act=holdDraft]')
    t.enter('caption', 'wait')
    t.route('correction')
    assert '暂缓' in p.inner_text('#paper') and p.evaluate("S.story.caption==='wait' && checkState(S)")


CASES = {
    'desktop_folder': desktop_folder, 'register_pick': register_pick, 'visitor_folder': visitor_folder,
    'settings': settings, 'receipt': receipt, 'web_receipt': lambda p: receipt(p, True),
    'bag': bag, 'signature': signature, 'zero': lambda p: light(p, 'L'),
    'four': lambda p: light(p, 'R'), 'early': lambda p: early(p, False),
    'full': lambda p: early(p, True), 'task': task, 'toast': toast,
    'hold': lambda p: proof(p, True), 'proof': lambda p: proof(p, False),
}


if __name__ == '__main__':
    with browser_pool():
        for name in sys.argv[1:] or CASES:
            story = name not in ('bag', 'task', 'toast', 'hold', 'proof')
            with game(1280, 720, story=story, reduced_motion='reduce') as page:
                CASES[name](page)
            print(name, '通过', flush=True)
