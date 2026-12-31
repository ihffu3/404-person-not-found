"""在项目根目录用 python tests/play.py 运行。使用临时离线浏览器，不改动玩家资料。"""
from pathlib import Path
from contextlib import contextmanager
import sys
import time
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent.parent
FILE=ROOT/'《404：此人不存在》.html'
OUT=ROOT/'work'/'checks'
@contextmanager
def browser_slot():
    """并行回归时给离线浏览器留出渲染时间。进程退出后系统自动释放锁。"""
    if sys.platform!='win32':
        yield
        return
    import msvcrt, time
    OUT.mkdir(exist_ok=True,parents=True)
    with (OUT/'browser-slots.lock').open('a+b') as lock:
        while True:
            for slot in range(5):
                lock.seek(slot)
                try:
                    msvcrt.locking(lock.fileno(),msvcrt.LK_NBLCK,1)
                except OSError:
                    continue
                try:
                    yield
                finally:
                    lock.seek(slot)
                    msvcrt.locking(lock.fileno(),msvcrt.LK_UNLCK,1)
                return
            time.sleep(.15)

_browser=None
@contextmanager
def browser_pool():
    """批次可复用进程。game 每次照常建立独立的离线上下文，关掉全部页签。"""
    global _browser
    if _browser is not None:
        yield _browser
        return
    with browser_slot(),sync_playwright() as pw:
        _browser=pw.chromium.launch(channel="msedge",headless=True)
        try:
            yield _browser
        finally:
            browser,_browser=_browser,None
            browser.close()

@contextmanager
def game(w=1366,h=768,init=None,story=False,pure=False,**opts):
    errs=[]
    with browser_pool() as browser:
        context=browser.new_context(viewport={"width":w,"height":h},offline=True,**opts)
        page=context.new_page()
        page.set_default_timeout(2500)
        # 多个独立 Edge 同时冷启动时单独给载入留时间。页面上的操作照常限时。
        page.set_default_navigation_timeout(12000)
        page.on('pageerror',lambda err:errs.append(str(err)))
        page.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        page.on('request',lambda r:errs.append(r.url[:100]) if r.url.startswith('http') else None)
        if init: page.add_init_script(init)
        page.goto(FILE.as_uri())
        try:
            # 历史回归从完整桌面进入。新旅程的用例显式选择 story=True。
            if not story and page.evaluate("S.river?.scene==='opening'"):
                # 首屏只提供跳过片头。旧版网页用例从相机页直接开始，三项偏好分别设置。
                page.evaluate("""pure => {
                    S.river.mode=pure?'classic':'story';
                    Object.assign(S.river.flags,{pc:true,fullWeb:true,free:true});
                    QCWorld.web('camera')
                }""",pure)
            yield page
            assert not errs,errs
        except Exception:
            try:
                print('ERROR',errs,page.locator('body').inner_text(timeout=12000)[-760:])
            except Exception:
                print('ERROR',errs,'browser unavailable')
            if '--debug' in sys.argv:
                OUT.mkdir(exist_ok=True,parents=True)
                page.screenshot(path=OUT/'current.png')
            raise
        finally: context.close()

def wait_read(page,condition,timeout=2500):
    """等待真实页面的异步阅读标志。离线页面禁止字符串 eval，保持浏览器内容策略不变。"""
    deadline=time.monotonic()+timeout/1000
    while not page.evaluate(condition):
        if time.monotonic()>=deadline:
            raise AssertionError('等待阅读状态超时 '+condition)
        page.wait_for_timeout(25)


class Player:
    def __init__(self,page):
        self.p=page
    def snap(self,fn='current'):
        if '--debug' in sys.argv:
            OUT.mkdir(exist_ok=True,parents=True)
            self.p.screenshot(path=OUT/(fn+'.png'))
    def click(self,css):
        self.p.locator(css).first.click()
    def world(self,code):
        area='dialog[open] ' if self.p.is_visible('#popup') else '#rvPanel ' if self.p.is_visible('#rvPanel') else ''
        self.click(area+f'[data-w="{code}"]:visible')
    def submit_photo(self):
        self.cmd('shoot')
        assert self.p.evaluate('S.shot && S.river.flags.webReceipt')
        self.world('webTomorrow')
        assert '向晚' in self.p.inner_text('#paper')
        self.world('openTicket')
        self.route('photo')
    def cmd(self,key,v=None,area=None):
        area=area or ('#popup ' if self.p.is_visible('#popup') else '')
        self.click(area+f'[data-act="{key}"]'+(f'[data-val="{v}"]' if v is not None else '')+':visible')
    def link(self,dest,area=None):
        area=area or ('#inside ' if self.p.is_visible('#popup') else '#paper ')
        self.click(area+f'[data-go="{dest}"]:visible')
    def route(self,name):
        assert self.p.locator('#paper').get_attribute('data-page')==name,(name,self.p.locator('#paper').get_attribute('data-page'))
    def find(self,q,result=None):
        p=self.p
        p.fill('#query',q)
        p.press('#query','Enter')
        self.route('search')
        if result:
            p.locator('.hit-link').filter(has_text=result).first.click()
        else:
            self.cmd('hit',0)
    def url(self,url):
        self.p.fill('#address',url)
        self.p.press('#address','Enter')
    def key(self,sel,key):
        self.p.locator(sel).first.press(key)
    def enter(self,key,v=None):
        area='#popup ' if self.p.is_visible('#popup') else ''
        self.key(area+f'[data-act="{key}"]'+(f'[data-val="{v}"]' if v is not None else '')+':visible','Enter')
    def number(self,part,n):
        sel=f'[data-tape={part}]'
        loc=self.p.locator(sel)
        loc.press('Control+a')
        loc.press_sequentially(str(n))
        loc.press('Tab')
    def evidence(self,*ids):
        for id in ids:
            card=self.p.locator(f'#popup [data-act="inqCard"][data-val="{id}"]').first
            if card.get_attribute('aria-pressed')!='true':self.cmd('inqCard',id)
        self.cmd('inqCheck')
    def through_mail(self,goal):
        self.cmd('letter',area='#tray ')
        for _ in range(12):
            if goal in self.p.inner_text('#inside'):return
            self.cmd('letter')
        raise AssertionError(goal)
    def keep_pair(self):
        self.key('#wipe','ArrowLeft')
        assert self.active('compared')
        self.cmd('pair')
    def group_press(self):
        self.cmd('fold')
        assert not self.active('fold')
        assert self.p.is_visible('.proof-words') and not self.p.is_visible('.inq-deck')
        self.cmd('inqSlide')
        for item in ['0:reprint','1:unknown','2:other']:self.cmd('inqSort',item)
        self.cmd('inqCheck')
        assert self.active('fold')
    def proofread(self,miss=False):
        assert self.active('cite') and not self.active('inked')
        if miss:
            self.cmd('strike','place');self.cmd('checkCopy')
            assert '北栈' in self.p.inner_text('#pencilNote')
            self.cmd('strike','place')
            self.cmd('strike','lost');self.cmd('strike','last')
            self.cmd('checkCopy');assert '入栏' in self.p.inner_text('#pencilNote')
            self.p.reload()
            assert self.p.locator('.redline [aria-pressed=true]').count()==2
        else:
            self.cmd('strike','lost');self.cmd('strike','last')
        self.cmd('strike','time');self.cmd('checkCopy')
        assert self.active('inked') and self.p.is_visible('[data-act=caption]')
    def pair_title(self,id,miss=False):
        self.cmd('original',id)
        if miss:
            self.evidence('photo',id)
            assert '2180' in self.p.inner_text('#inqFeedback') and not self.active(id)
            self.cmd('inqCard','photo')
            self.evidence('seek')
        else:self.evidence(id,'seek')
        assert self.p.is_visible('.inq[data-step=paired]')
    def order_titles(self,id):
        self.cmd('titleTimeline')
        for key in [id,'source','reprint','seek']:self.cmd('inqOrder',key)
        self.cmd('inqCheck')
        assert self.active(id) and self.p.evaluate("Q.titleTimelineDone()")
    def titles(self,id,miss=False):
        self.pair_title(id,miss)
        self.order_titles(id)
    def impress_carried(self):
        self.route('proof')
        assert self.p.evaluate("Q.titleTimelineDone()&&!S.clues.proof")
        assert self.p.locator('.rvOverlay [data-act=erase]').all_inner_texts()==list('找拍黄雨衣的姑娘')
        self.enter('erase',1)
        self.world('impress')
        assert self.active('proof') and self.p.evaluate("QCWorld.flags().typeMethod==='lift'")
    def signatures(self,id='claim-1',miss=False):
        self.cmd('match')
        assert self.p.locator('#inside .rvRegistry').count()==2
        if miss:
            # 续挂证明账号仍在使用，不能当作另一处署名盖章。
            assert self.p.locator('#inside .rvRegistry').filter(has_text='还找。').count()==0
            assert not self.active('number')
        self.world('idPress')
        assert self.active('number')
        assert self.p.evaluate('id=>S.clues.memberSlip===id || S.story.parcel?.proof===id',id)
    def post_request(self):
        assert not self.p.evaluate("received('request')")
        self.route('relay')
        assert self.p.evaluate("Q.relayReady()")
        self.world('ask:lens')
        self.world('attach:title')
        self.world('attach:'+self.p.evaluate("S.story.parcel?.proof||S.clues.memberSlip"))
        assert self.p.evaluate("canRelay()")
        self.cmd('relay')
        assert self.p.evaluate("received('request')")
    def active(self,tag):
        return self.p.evaluate("k=>S.clues[k]",tag)
def return_to_bench(t):
    p=t.p
    t.cmd('letter',area='#tray ')
    t.cmd('close')
    t.click('[aria-label="栖川导航"]:visible')
    t.route('start')
    p.reload()
    assert p.inner_text('#clip').startswith('回到长椅')
    t.click('#clip')
    t.route('camera')
    assert not p.locator('[data-act=skipShot]').count()
    t.cmd('start')
    t.link('photo','#drawer ')
    assert not p.evaluate('S.shot')
    t.cmd('letter',area='#tray ')
    assert '旧帖里多了' not in p.inner_text('#inside')
    t.link('camera')
    t.cmd('moveTicket','L')
    t.cmd('settings',area='#tray ')
    if not p.evaluate('S.quiet'):t.cmd('motion')
    t.cmd('close')
    t.cmd('shoot')
    assert p.is_visible('[data-w=webTomorrow]') and p.evaluate('S.river.flags.webReceipt')
    p.reload()
    t.world('webTomorrow')
    assert '向晚' in p.inner_text('#paper')
    t.world('openTicket')
    p.reload()
    t.route('photo')
    assert p.evaluate('S.shot && S.side==="L"')
    t.cmd('letter',area='#tray ')
    assert not p.locator('#inside [data-go="camera"]').count()
    t.cmd('close')
    t.cmd('whole','photo')
    assert '/beizhan/today.jpg' in p.inner_text('#r-photo > .choices [data-go=now]')
    assert p.locator('#r-photo .added-links [data-go=quote]').count()==1
    t.link('now','#r-photo ')
    t.route('now')
    t.cmd('back')
    t.route('photo')

def opening(t):
    p=t.p;a=t.cmd;l=t.link
    t.route('camera')
    a('moveTicket','R');t.submit_photo()
    assert p.evaluate('S.side')=='R'
    l('cabbage');t.route('cabbage');a('adopt')
    assert p.is_visible('#pet')
    l('relayPic');a('cell',11);a('drawCrab',3);assert p.is_visible('#pet.ticket')
    a('last');t.route('photo')
    l('quote');a('compare')
    t.key('#wipe','End');t.key('#wipe','Home');a('pair')
    assert p.locator('.scrap').count()==2
    if p.locator('.scrap.selected').count()!=2:
        a('pin',0);a('pin',1)
    assert p.locator('.scrap.selected').count()==2
    l('ledger')
    t.world('replacement')
    a('path',2);assert not t.active('path')
    a('path',0);assert t.active('path') and not p.evaluate('QCWorld.photoReturned()')
    t.world('returnPhoto')
    assert p.evaluate('QCWorld.photoReturned()')
    t.find('黄雨衣','停航十五年');t.route('topic')
    assert p.locator('mark').count()>0
    assert not p.is_visible('[data-act=absence]') and not t.active('cite')
    a('holdDraft');assert not p.evaluate('S.story.caption') and p.evaluate('S.story.heldDraft')
    l('show');l('seek');a('only')
    assert p.locator('.qr-years .quote-text').all_inner_texts()==['还找。']*15
    l('missing');l('migrate');l('rules')
    t.find('逆光社','放映单');t.route('show');l('seek');t.route('seek')
    t.find('转载','剪报排了一桌');a('typo')
    assert not t.active('fold') and not p.is_visible('[data-act=fold]')
    l('reprint');l('source');l('copies');t.group_press()
    assert p.is_visible('#r-copies-note') and t.active('fold')
    l('topic')
    assert not t.active('cite') and p.locator('.proofbox .verdict').count()==0
    a('absence',2);t.proofread(True);a('caption','wait');t.route('correction')
    assert '暂缓' in p.locator('#paper').inner_text()
    p.reload();t.route('correction')
    assert p.evaluate('S.shot&&S.side==="R"&&S.pet&&S.clips.length===2')
    t.through_mail('七格');assert '七格' in p.locator('#inside').inner_text()
    l('proof');l('print');t.titles('print',True)
    assert p.evaluate("Q.titleTimelineDone()")
    if p.is_visible('[data-act=erase]'):
        a('erase',4);t.world('impress');assert not t.active('proof')
        a('erase',1)
    else:
        t.world('slug:0');t.world('gap:1');t.world('impress')
        assert not t.active('proof') and '穿' in p.inner_text('.rvType')
        t.world('slug:1');t.world('gap:1')
    t.world('impress');assert t.active('proof')
    assert '镜头后面的人' in p.inner_text('.rvType')
    print('OPENING passed',flush=True)

def relay(t):
    p=t.p;a=t.cmd;l=t.link
    l('relay');a('wrongAvatar')
    assert all(s in p.inner_text('#inside') for s in ['黄猫','04502','04836'])
    a('close')
    assert not t.active('consent') and not p.is_visible('#paper [data-act=relay]')
    assert p.is_visible('.parcel-ways [data-go=seek][data-member-card=seek]')
    l('seek')
    assert p.is_visible('#popup .rvRegistry') and t.active('memberSeek')
    l('claim-1');a('member','claim-1')
    t.signatures(miss=True);t.route('relay')
    t.world('years')
    t.world('year:2015');t.world('year:2016')
    assert not p.evaluate('S.river.flags.crossYears')
    t.world('year:2017');t.world('renew:active')
    assert p.evaluate('S.river.flags.renewed')
    if p.is_visible('#popup'):a('close')
    l('l62');a('optFlip');assert not t.active('l62')
    t.world('comparePrint');t.world('trace:0');t.world('trace:1');t.world('pressPrint')
    assert t.active('l62')
    t.world('trail:relay')
    t.post_request();a('nextMail');assert t.active('consent')
    assert '我拎着一袋豆子' in p.inner_text('.rvReturn')
    a('close')
    l('register');a('category','noise');l('blue');a('optCheck')
    t.world('reel:1');t.world('index:2');t.world('fileTape')
    assert t.active('catalog') and not t.active('terms')
    a('close');l('terms')
    assert '按此范围核听' in p.inner_text('#paper')
    a('agree')
    assert t.active('terms') and not p.is_visible('[data-act=agree]')
    l('deck');t.route('deck')
    print('RELAY passed',flush=True)
def audio(t, before_save=None):
    p=t.p
    t.route('deck')
    assert p.evaluate('S.clues.consent && S.clues.catalog && S.clues.terms && positionOK()')
    t.cmd('settings',area='#tray ')
    if not p.evaluate('S.sound.all'):t.cmd('mute')
    t.cmd('close')
    assert p.evaluate('S.sound.all')
    manual='[data-tape=manual]'
    collapsed=p.locator(manual+':not([open])').count()
    if collapsed:t.key(manual+'>summary','Enter')
    t.enter('reelSync');assert not t.active('sync')
    if collapsed:t.key(manual+'>summary','Enter')
    for lane,n in [('A',5),('B',42)]:
        loc=p.locator('[data-tape=pos'+lane+']')
        loc.press('Home')
        for _ in range(5 if lane=='A' else 7):loc.press('PageUp')
        assert float(loc.input_value())==n and '第一下' in p.inner_text('[data-tape=caption]')
        t.enter('reelMark',lane)
        assert p.evaluate('k=>S.track["mark"+k]',lane)==n
    t.number('offset',35);t.enter('reelSync');assert not t.active('sync')
    assert '晚了 2.0 秒' in p.inner_text('[data-tape=feedback]')
    t.number('offset',37);t.enter('reelSync');assert t.active('sync')
    t.enter('reelEnd')
    assert p.inner_text('[data-tape=clock]')=='00:10.0'
    assert p.inner_text('[data-tape=timeB]')=='00:47.0'
    assert not p.is_visible('[data-tape=start]') and '毛豆' not in p.inner_text('.qc-deck')
    t.key('[data-tape=posB]','ArrowRight')
    assert p.inner_text('[data-tape=timeB]')=='00:47.1'
    for sec,part in [('49.0','毛豆'),('51.8','你又看不见路了'),('54.8','凳脚'),('55.5','哎。')]:
        t.enter('reelPeak',1)
        assert p.inner_text('[data-tape=timeB]')=='00:'+sec and part in p.inner_text('[data-tape=caption]')
        if sec=='49.0':t.enter('reelTake','start')
    t.enter('reelTake','end');t.enter('reelSave')
    assert '再听半秒' in p.locator('#paper').inner_text() and not t.active('cut')
    assert p.locator('[data-tape=start]').input_value()=='49'
    t.number('end',56)
    if before_save:before_save(t)
    t.enter('reelSave')
    assert t.active('cut') and p.evaluate('Q.mayRewind(S)')
    assert p.evaluate('S.track.saved')=={'start':49,'end':56,'offset':37}
    assert '只交本人' in p.inner_text('[data-tape=done]')
    t.route('deck')
    print('KEYBOARD passed',flush=True)
def endings(t):
    p=t.p;a=t.cmd;l=t.link
    assert p.evaluate("canSend() && correctionReady()") and not p.is_visible('[data-act=denyPublic]')
    l('release');a('public','c');a('envelope','s');a('preview');a('close')
    assert p.evaluate('!!before')
    for public in 'cx':
        for envelope in 'sh':
            tag=public+envelope
            a('more')
            a('storage');a('before');a('beforeOK')
            t.route('release')
            a('public',public);a('envelope',envelope);a('preview');a('seal')
            t.route('correction')
            if p.is_visible('#river'):t.world('leaveFilm')
            assert p.evaluate('S.ending')==tag
            a('guestSearch');t.route('search')
            text=p.locator('#paper').inner_text()
            expected={'cs':'失物版 · 原帖已结','ch':'失物版 · 2024 年续挂','xs':'港口快讯 · 旧网摘','xh':'茶馆 · 404 是怎么回事？'}
            assert expected[tag] in text and ('专题已撤下。' in text)==(public=='x')
            assert ('勘误 · 北栈旧闻' in text)==(public=='c')
            if public=='x':assert not p.evaluate("cacheResults.some(h=>h.r.page==='topic')")
            a('exitGuest');t.through_mail({'cs':'失物版 3716 有新回复','xs':'原来我应了','ch':'寄给一年后的你','xh':'又有人问起一张旧页面'}[tag])
            if tag=='xs':assert '原来我应了' in p.locator('#inside').inner_text()
            if tag in ['cs','ch']:
                l('seek');assert ('找着了' if tag=='cs' else '2024-08-16') in p.locator('#paper').inner_text()
            elif tag=='xh':l('rumor')
            else:a('close')
            p.reload();assert p.evaluate('S.ending')==tag
            if p.evaluate("typeof letters.dawncs!=='undefined'"):
                t.url('nav.qc/correction')
                assert not p.evaluate("Object.values(R).some(r=>r.afterMail&&pageAllowed(r))")
                a('dawnRead')
                assert p.is_visible('[data-envelope='+tag+']')
                assert p.evaluate('S.tasks.dawn')==tag
                live=p.evaluate("Object.values(R).filter(r=>r.afterMail&&pageAllowed(r)).map(r=>[r.id,r.afterMail,r.page])")
                assert len(live)>=8 and all(path==tag for _,path,_ in live)
                first,last=live[0],live[-1]
                l(first[0]);t.route(first[2]);assert p.is_visible('#r-'+first[0])
                p.reload();assert p.evaluate('S.tasks.dawn')==tag
                t.url('nav.qc/correction');a('guestSearch')
                assert not p.locator('[data-act=dawnRead]').count()
                assert p.evaluate("Object.values(R).filter(r=>r.afterMail&&pageAllowed(r)).every(r=>r.afterMail===S.ending)")
                assert not p.evaluate("['毛豆','定向寄给我','原来我应了'].some(q=>Q.find(q,{allowed:pageAllowed}).length)")
                a('exitGuest');t.url('nav.qc/correction')
                a('dawnRead');l(last[0]);t.route(last[2]);assert p.is_visible('#r-'+last[0])
            print('ENDING',tag,'passed',flush=True)
if __name__=='__main__':
    with game(pure=True) as page:
        return_to_bench(Player(page))
    with game(pure=True) as page:
        t=Player(page)
        opening(t);relay(t);audio(t);endings(t)
