"""临时离线 Edge。封版前另存、跨路线回放、访客原文与触屏。"""
import json
from desk import backup, put
from play import Player, game
from river import scene, tap


BRANCHES = {
    'xh': ('2023-08-18 08:03', '2023-08-18 08:43', '红桃七', [-5, -1, 'merge']),
    'xs': ('2023-08-17 22:26', '2023-08-18 08:10', '原来我应了。', ['top', 'bottom', 'tuck']),
    'cs': ('2023-08-17 22:24', '2023-08-18 07:52', '找着了。谢谢大家。', ['bench', 'low']),
    'ch': ('2024-08-16 20:31', '2024-08-16 20:41', '还找。', [0, 1, 2, 3, 'print']),
}


def old_copy(t, pure=True):
    data = json.loads(backup(t))
    desk = data['desk']
    # 旧经典档没有三个独立偏好。保留旧版已经核过的件，不合成任何见过的片尾。
    desk['river'].update(mode='classic', flags={}, scene='')
    clues = 'path fold cite proof consent l62 number catalog sync cut terms sub inked'
    desk.update(shot=True, side='R', quiet=True, story=dict(caption='wait'),
                mail=['return', 'hello'], read=['return', 'hello'],
                visited=['seek', 'rules', 'migrate', 'source', 'reprint'],
                clues={x: True for x in clues.split()})
    put(t.p, json.dumps(data).encode())
    t.cmd('loadOK')
    assert t.p.locator('[name=pixelMode][value=classic]').is_checked()
    assert t.p.locator('[name=webFormat][value=full]').is_checked()
    if not pure:
        t.p.locator('[name=pixelMode][value=story]').check()
    t.cmd('savePreferences')
    t.url('archive.qc/release')
    t.route('release')
    empty(t.p)


def empty(p):
    assert p.locator('.rvStrip[aria-pressed=false]').count() == 4
    assert p.locator('[data-act=preview]').is_disabled()
    assert p.evaluate("""!S.ending && !S.story.public && !S.story.envelope &&
        !S.tasks.dawn && !S.tasks.edition && !S.river.flags.reflection &&
        !S.river.flags.returnedBench && S.mail.join(',')==='return,hello' && checkState(S)""")


def switch_display(t, pure):
    t.cmd('settings', area='#tray ')
    t.p.locator('[name=pixelMode][value=' + ('classic' if pure else 'story') + ']').check()
    t.p.locator('[name=webFormat][value=' + ('full' if pure else 'short') + ']').check()
    t.cmd('savePreferences')
    assert t.p.evaluate('QCWorld.classic()') is pure


def stored(t):
    t.cmd('more')
    t.cmd('storage')


def identity(p):
    return p.evaluate("""JSON.stringify([S.ending,S.mail,S.read,S.clues,S.story,S.tasks,
        S.river,S.ink,S.shot,S.side,S.visited,S.night,before,[...seenEndings]])""")


def watch_other(t, tag):
    p = t.p
    stored(t)
    snapshot = identity(p)
    p.locator(f'#inside [data-w="archiveFilm:{tag}"]').click()
    marks = []
    for i in range(3):
        mark = p.inner_text('#rvCopyMark')
        assert f'{i + 1} / 3' in mark
        marks.append(mark)
        if i < 2:
            t.click('#rvCopyNext')
    if tag == 'xh':
        assert all('2023 / 08 / 18' in v for v in marks) and '薄暮' in marks[-1]
    if tag == 'ch':
        assert '2023 / 08 / 18' in marks[0] and '2024 / 08 / 16' in marks[-1]
    t.click('#rvCopyBack')
    t.click('#rvCopyDone')
    assert identity(p) == snapshot
    t.cmd('close')


def public_text(value, tag):
    assert not any(w in value for w in ['二两冰', '录音', '七秒', '取件号', '会员号', '00:49',
                                         '签收', '自取', '夹页', '信封', '我一直记得', '勘误底联',
                                         '取件日', '到件通知', '原信箱'])
    if tag[0] == 'c':
        assert '原启事寻找的是拍摄者。本报原图注所称“疑似失踪”缺乏依据，现撤回图注，向当事人致歉。' in value
        assert 'B4-0816-07' in value
    else:
        assert '撤下' in value and '江上天气' in value and '旧网摘' in value


def read_as_guest(t, tag):
    p = t.p
    t.enter('guestSearch')
    t.route('search')
    result = p.inner_text('.public-receipt')
    assert ('勘误' in result) == (tag[0] == 'c')
    assert ('旧网摘' in result) == (tag[0] == 'x')
    assert ('2024' in result) == (tag == 'ch')
    assert ('原帖已结' in result) == (tag == 'cs')
    assert ('茶馆' in result) == (tag == 'xh')
    assert '我一直记得' not in p.inner_text('#paper')
    assert not p.evaluate("Q.claimNotice()") and '到件通知' not in p.inner_text('#paper')
    if tag[0] == 'c':
        t.link('correction', '.public-receipt ')
        assert p.evaluate("pageTitle(here().id)") == '游客读者版'
        public_text(p.inner_text('.ed-reader'), tag)
        t.link('topic')
        public_text(p.inner_text('#r-topic'), tag)
        assert p.locator('#r-topic .reply,#r-topic button').count() == 0
    else:
        assert not p.evaluate("pageAllowed(P.topic)")
        assert not p.locator('#paper [data-go=topic]').count()
        t.link('reprint', '.public-receipt ')
        assert '港口快讯' in p.inner_text('#paper')
    t.enter('exitGuest')


def seal(t, tag, pure):
    p = t.p
    early, later, detail, actions = BRANCHES[tag]
    assert '电话号码' in p.inner_text('[data-act=public][data-val=x]')
    assert '敢听' in p.inner_text('[data-act=envelope][data-val=h]')
    assert '拍' in p.inner_text('[data-act=public][data-val=c]')
    assert '只寄给我' in p.inner_text('[data-act=envelope][data-val=s]')
    t.enter('public', tag[0])
    t.enter('edSample')
    public_text(p.inner_text('#inside'), tag)
    assert not p.evaluate('S.story.envelope || S.ending')
    t.cmd('close')
    t.enter('envelope', tag[1])
    t.enter('preview')
    assert not p.evaluate('S.ending')
    public_text(p.inner_text('.publicSample'), tag)
    assert ('本人凭取件号' in p.inner_text('.ed-private')) == (tag[1] == 'h')
    cost=p.locator('.rvSamples .ed-cost').all_inner_texts()
    assert len(cost)==2
    expected=('剪报','顺着版号再去找她') if tag[0]=='c' else ('不再指向旧楼','原帖仍可搜到','旧剪报仍写着“失踪”')
    assert all(text in cost[0] for text in expected), cost
    assert '收回' in cost[1] if tag[1]=='s' else ('票背' in cost[1] and '不来' in cost[1])
    t.enter('seal')
    if pure:
        assert detail in p.inner_text('.rvPrintFrames')
        assert not p.is_visible('#river')
    else:
        scene(p, 'finale')
        for _ in range(3):
            tap(p, 'stillFrame')
    assert p.evaluate('Q.playerStamp()') == early
    assert p.evaluate('QCWorld.maps.archive.env(S.river,0).phase') == (
        'night' if tag in ('cs', 'xs') else 'morning')
    assert p.evaluate("pageTitle(here().id)") == '校对席 · 交班回执'
    assert early in p.inner_text('#paper')
    notice = '到件通知已送达原信箱。取件日　____'
    assert (notice in p.inner_text('.ed-receipt')) == (tag[1] == 'h')
    t.enter('mail', tag)
    assert early in p.inner_text('#inside')
    assert (notice in p.inner_text('#inside')) == (tag[1] == 'h')
    if tag[1] == 'h':
        claim = p.locator('#inside .ed-claim')
        assert '录音未寄' in claim.inner_text() and '已读' not in claim.inner_text()
        assert claim.get_by_role('img', name='取件日空白').count() == 1
    t.enter('close')
    t.enter('dawnRead')
    assert later in p.inner_text('#inside')
    t.enter('edOpen')
    for a in actions:
        t.enter('edWork', a)
    assert p.evaluate('Q.playerStamp()') == later
    assert p.evaluate('QCWorld.maps.archive.env(S.river,0).phase') == 'morning'
    assert p.evaluate('S.tasks.edition.branch') == tag
    assert p.evaluate('checkState(S)')
    return p.evaluate('S.tasks.edition')


def roundtrip():
    with game(1280, 720) as p:
        p.set_default_timeout(8500)
        t = Player(p)
        old_copy(t)
        keep = {}
        for tag in BRANCHES:
            keep[tag] = seal(t, tag, pure=True)
            assert p.evaluate('seenEndings.size') == len(keep)
            if len(keep) > 1:
                watch_other(t, 'xh' if tag != 'ch' else 'xs')
            read_as_guest(t, tag)
            stored(t)
            t.enter('before')
            t.enter('beforeOK')
            p.reload()
            empty(p)
        switch_display(t, False)
        t.enter('envelope', 's')
        for tag in ['xh', 'xs', 'ch', 'cs', 'draft']:
            stored(t)
            t.enter('edResume', tag)
            t.enter('edRouteOK')
            p.reload()
            assert p.evaluate('!QCWorld.classic() && !S.river.flags.fullWeb && checkState(S)')
            if tag == 'draft':
                assert p.evaluate("S.story.envelope==='s'&&!S.story.public&&!S.ending")
                t.enter('clearDraft')
                empty(p)
                break
            assert p.evaluate('S.tasks.edition') == keep[tag]
            assert p.evaluate('S.mail') == ['dawn' + tag, tag, 'return', 'hello']
            assert p.evaluate('Q.playerStamp()') == BRANCHES[tag][1]
            watch_other(t, 'ch' if tag != 'ch' else 'xh')
            print('Restored', tag, flush=True)
        # 损坏的留档不得顶掉当前进度。取消和删除都不能擦掉片尾。
        p.evaluate("localStorage.setItem(SLOT+'.route.cs','{')")
        stored(t)
        saved = identity(p)
        t.cmd('edResume', 'cs')
        t.cmd('edRouteOK')
        assert identity(p) == saved
        assert '不完整' in p.inner_text('#toast')
        # 模拟浏览器空间不够，不能先换桌面再发现原路线没能留下。
        stored(t)
        t.cmd('edResume', 'xh')
        p.evaluate("""()=>{
          const write=Storage.prototype.setItem;
          Storage.prototype.setItem=function(key,value){
            if(key===SLOT+'.route.draft')throw new DOMException('test','QuotaExceededError');
            return write.call(this,key,value)
          }
        }""")
        t.cmd('edRouteOK')
        assert identity(p) == saved
        assert '存储空间' in p.inner_text('#toast')
        p.reload()
        empty(p)
        stored(t)
        t.cmd('edDelete', 'cs')
        t.cmd('close')
        stored(t)
        assert p.locator('.ed-route').count() == 5
        for name in [*BRANCHES, 'draft']:
            t.cmd('edDelete', name)
            t.cmd('edRouteOK')
        assert p.locator('.ed-route').count() == 0
        assert p.locator('.rvSavedReel').count() == 4
        t.cmd('close')
        empty(p)


def point(p, selector, fraction=.5):
    box = p.locator(selector).bounding_box()
    return (round(box['x'] + box['width'] * fraction), round(box['y'] + box['height'] / 2))


def sweep(p, origin, target, *, touch=None, cancel=False, retreat=False):
    if touch:
        for i in range(13):
            pos = {axis: round(a + (b - a) * i / 12)
                   for axis, a, b in zip(('x', 'y'), origin, target)}
            touch.send('Input.dispatchTouchEvent',
                       dict(type='touchMove' if i else 'touchStart', touchPoints=[pos]))
        touch.send('Input.dispatchTouchEvent',
                   dict(type='touchCancel' if cancel else 'touchEnd', touchPoints=[]))
    else:
        # 逐步按住、移动、松开。单用 drag_to 不足以重现纸条起拖时的指针取消。
        p.mouse.move(*origin)
        p.mouse.down()
        p.mouse.move(*target, steps=12)
        if retreat:
            p.mouse.move(*origin, steps=6)
        if cancel:
            p.keyboard.press('Escape')
        p.mouse.up()
    assert not p.locator('.rvFlying,.rvHover,.rvOver').count()
    return p.evaluate("(S.story.public||'')+(S.story.envelope||'')")


def check_night_shift(t):
    p = t.p
    # 还没翻过蓝单。以 55 个先前的页面把移交清册的到访时刻设在 19:38。
    p.evaluate("""()=>{
        S.night=0;
        S.visited=Object.keys(P).filter(k=>!['register','blue','guest-blue','archive','deck'].includes(k)).slice(0,55);
        S.river.flags.fullWeb=false;S.quiet=true;S.shot=true;go('register')
    }""")
    t.route('register')
    assert p.inner_text('#time') == '19:38'
    door = p.locator('.rvWalkCard[data-w="walk:archive"]')
    assert '去资料室翻 3 号柜' in door.inner_text()
    door.click()
    scene(p, 'archive')
    for reload in (False, True):
        if reload:
            p.reload()
            scene(p, 'archive')
        title = p.inner_text('#rvHeader')
        assert '2023 / 08 / 17' in title and '19:38' in title and '夜班' in title
        assert '上午' not in title and p.evaluate("QCWorld.env().phase==='night'")
    tap(p, 'web')
    t.route('register')
    assert p.inner_text('#time') == '19:38'


def check_canal(p):
    # 1536×864 下的 (980,260) 对应画布 (306,81)。船要从盆栽、两道窗框和拉绳后经过。
    before = identity(p)
    result = p.evaluate("""()=>{
        const W=QCWorld,c=W.paperCanvas(),g=c.getContext('2d');
        function frame(k,t,still=false){
            const ending=k==='night'?'':k,phase=k==='night'?'night':'morning';
            for(const layer of ['back','front'])
                W.scenery.archive.paint(g,{ending,phase,layer,t,still,people:false});
            return new Uint32Array(g.getImageData(0,0,480,270).data.buffer)
        }
        const diff=(a,b,x,y,w,h)=>{
            let count=0;
            for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)count+=a[j*480+i]!==b[j*480+i];
            return count
        };
        const details=[];
        for(const k of ['ch','night','xh','ch']){
            // 从右窗到左窗，在船经过每样物件的那几秒核对颜色。
            // 室内浮尘另有自己的动画，船已驶远时不能把它算作船身。
            const base=frame(k,0),points=[[324,83,3],[308,85,6],[289,83,9],[240,83,17]];
            if(k==='ch')points.push([306,81,6]);
            for(const [x,y,start] of points)for(let sec=start;sec<start+4;sec++){
                const image=frame(k,sec);
                if(diff(base,image,x,y,1,1))throw Error('窗台被盖住 '+[k,sec,x,y])
            }
            if(diff(base,frame(k,14),248,74,36,14)<120)throw Error('窗外小船消失');
            if(diff(frame(k,0,true),frame(k,8,true),199,73,132,16))throw Error('减动效画面漂移');
            details.push(base[81*480+306]);
        }
        const night=frame('night',0),day=frame('xh',0);
        if(diff(night,day,244,45,42,44)<1600||diff(night,day,225,14,80,4)<250)
            throw Error('夜班缺少夜江或日光管');
        return details
    }""")
    assert result[0] == result[-1] and before == identity(p)


def mouse_drag():
    with game(1536, 864) as p:
        p.set_default_timeout(8500)
        t = Player(p)
        check_night_shift(t)
        old_copy(t, False)
        switch_display(t, False)
        for start, end in [((304, 398), (578, 309)), ((627, 397), (587, 309))]:
            assert p.evaluate("a=>document.elementFromPoint(...a)?.closest('.rvStrip')?.dataset.val", start) == 'c'
            assert sweep(p, start, end) == 'c'
            assert sweep(p, start, end) == 'c'
            t.cmd('clearDraft')
        for wide in (False, True):
            if wide:
                t.cmd('wide')
            assert p.evaluate('S.wide') is wide
            paper = point(p, '[data-rv-print=public]')
            seal = point(p, '[data-rv-print=envelope]')
            c = point(p, '.rvStrip[data-val=c] strong', .1)
            h = point(p, '.rvStrip[data-val=h] strong', .98)
            x = point(p, '#strip-x')
            assert sweep(p, c, seal) == ''
            assert sweep(p, h, paper) == ''
            assert sweep(p, h, seal) == 'h'
            assert sweep(p, x, paper) == 'xh'
            assert sweep(p, c, seal) == 'xh'
            assert sweep(p, c, paper, cancel=True) == 'xh'
            assert sweep(p, c, paper, retreat=True) == 'xh'
            assert sweep(p, c, paper) == 'ch'
            p.mouse.click(*c)
            assert p.evaluate('!S.story.public && S.story.envelope==="h"')
            t.enter('public', 'c')
            p.keyboard.press('Tab')
            assert p.evaluate("document.activeElement.dataset.val==='x'")
            p.keyboard.press('Space')
            assert p.evaluate('S.story.public+S.story.envelope') == 'xh'
            t.enter('public', 'c')
            t.enter('edFiles')
            assert p.is_visible('.ed-report [data-go=errata]')
            t.key('.ed-report summary', 'Enter')
            t.link('seek-13')
            t.route('seek')
            assert p.is_visible('#r-seek-13')
            t.cmd('back')
            t.route('release')
            assert p.evaluate('S.story.public+S.story.envelope') == 'ch'
            if not wide:
                t.cmd('clearDraft')
        t.cmd('preview')
        assert p.locator('.ed-preview').get_attribute('data-draft') == 'ch'
        t.cmd('seal')
        scene(p, 'finale')
        for _ in range(3):
            tap(p, 'stillFrame')
        tap(p, 'walk:archive')
        scene(p, 'archive')
        assert '2024 / 08 / 16' in p.inner_text('#rvHeader')
        assert '回看上午换联' in p.inner_text('#rvHeader')
        assert p.evaluate("QCWorld.env().phase==='morning'")
        check_canal(p)
        print('Mouse drag, both window sizes, cancel, keyboard and archive window passed', flush=True)


def touch_drag():
    with game(390, 844, has_touch=True) as p:
        p.set_default_timeout(8500)
        t = Player(p)
        old_copy(t, False)
        p.evaluate("QCWorld.enter('kiosk')")
        scene(p, 'kiosk')
        p.locator('#rvStops button').filter(has_text='公示窗').tap()
        p.locator('[data-w="page:correction"]').wait_for()
        assert '纪念图栏还空着' in p.inner_text('#rvPanel')
        tap(p, 'page:correction')
        assert p.evaluate("pageTitle(here().id)") == '校对席 · 游客版试样'
        assert '回报亭玻璃窗' in p.inner_text('#paper')
        tap(p, 'walk:kiosk')
        scene(p, 'kiosk')
        tap(p, 'web')
        t.link('release')
        cdp = p.context.new_cdp_session(p)
        p.set_viewport_size(dict(width=1536, height=864))
        paper = point(p, '[data-rv-print=public]')
        envelope = point(p, '[data-rv-print=envelope]')
        grip = point(p, '.rvStrip[data-val=c] strong', .985)
        assert sweep(p, grip, envelope, touch=cdp) == ''
        assert sweep(p, grip, paper, touch=cdp, cancel=True) == ''
        assert sweep(p, grip, paper, touch=cdp) == 'c'
        p.touchscreen.tap(*grip)
        empty(p)
        p.set_viewport_size(dict(width=390, height=844))
        for part, value in [('envelope', 'h'), ('public', 'x')]:
            handle = f'.rvStrip[data-val={value}] strong'
            p.locator(handle).evaluate("el=>el.closest('.rvLeaf').scrollIntoView({block:'center'})")
            sweep(p, point(p, handle, .15), point(p, f'[data-rv-print={part}]'), touch=cdp)
            assert p.evaluate('S.story.' + part) == value
        p.locator('[data-act=preview]').tap()
        p.locator('[data-act=seal]').tap()
        scene(p, 'finale')
        for i in range(3):
            assert '2023 / 08 / 18' in p.inner_text('#rvHeader')
            tap(p, 'stillFrame')
        tap(p, 'walk:quietPier')
        scene(p, 'quietPier')
        p.locator('#rvStops button').filter(has_text='长椅').tap()
        p.locator('[data-w=sitDown]').wait_for()
        assert '水痕' in p.inner_text('#rvPanel') and '纸' not in p.inner_text('#rvPanel')
        tap(p, 'sitDown')
        assert p.evaluate('S.river.flags.returnedBench')
        assert p.evaluate("QCWorld.env().noActor && document.activeElement.dataset.w==='standUp'")
        assert not p.is_visible('#rvHeader') and not p.is_visible('#rvStops')
        p.touchscreen.tap(11, 17)
        assert p.evaluate("!QCWorld.env().noActor && document.activeElement.dataset.stop==='bench'")
        assert p.is_visible('#rvStops') and not p.is_visible('#rvPanel')
        tap(p, 'web')
        stored(t)
        t.cmd('before')
        t.cmd('beforeOK')
        empty(p)


if __name__ == '__main__':
    mouse_drag()
    roundtrip()
    touch_drag()
    print('Saved routes, old settings, guest isolation, touch and branch replay passed')
