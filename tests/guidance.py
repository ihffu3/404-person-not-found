"""复现五路试玩的回归。在根目录执行 python -B tests/guidance.py，可附测试名。"""
from play import Player, game
import sys

def seat(t):
    p=t.p
    assert '停航十五年' in p.inner_text('#paper') and '按快门' in p.inner_text('#paper')
    assert '红票' in p.inner_text('#paper') and '左端' in p.inner_text('#paper') and '右端' in p.inner_text('#paper')
    assert "刚才" not in p.inner_text('#status')
    assert "交接簿" not in p.inner_text('#paper')
    t.cmd('moveTicket','R');t.submit_photo()
    assert '核对停航当天的照片' in p.inner_text('#prompt') and '红票' not in p.inner_text('#prompt')
    t.click('#clip');assert not p.evaluate('S.story.questionsOnly')
    t.link('quote');t.cmd('compare');t.keep_pair()
    assert p.locator('#inside .scrap').count()==2
    if p.locator('#inside .scrap.selected').count()==2:
        t.cmd('pin',0);t.cmd('pin',1)
    t.cmd('pin',0);assert p.locator('#inside .scrap.selected').count()==1
    t.cmd('pin',1);assert p.locator('#inside .scrap.selected').count()==2
    assert "交接簿" in p.inner_text('#clip')
    t.cmd('close');t.click('[aria-label="风铃小屋"]:visible, #shortcuts [data-go="home"]')
    p.reload()
    assert "交接簿" in p.inner_text('#clip')
    t.click("#clip");t.route("ledger")
    t.world('replacement');t.cmd("path",0)
    assert '停航当天' in p.inner_text('#prompt') and '给向晚选照片' in p.inner_text('#clip')
    assert '失踪' not in p.inner_text('#prompt')+p.inner_text('#clip')
    t.world('returnPhoto')
    assert '失踪' in p.inner_text('#prompt') and '37□□' in p.inner_text('#paper')

def mail(t):
    p=t.p
    t.cmd('start');t.link('mailbox','#drawer ')
    t.cmd("mail","hello");p.keyboard.press("Escape")
    assert "已读" in p.inner_text("#paper") and "新信" not in p.inner_text("#paper")
    assert "值班信 (1)" not in p.inner_text("#paper")

def back(t):
    p=t.p
    t.submit_photo();t.find('北栈 红船票','交接簿')
    assert "搜索" in p.inner_text('#status [data-act=last]')
    t.cmd('last');t.route('search')
    assert "摄影" in p.inner_text('#status [data-act=last]')
    t.cmd('last');t.route('photo')
    t.link("cabbage")
    assert "7 楼" in p.inner_text('#status [data-act=last]')
    t.cmd('last');t.route('photo')

def book(t):
    p=t.p
    for w,h in [(760,480),(320,675),(1366,768)]:
        p.set_viewport_size({"width":w,"height":h})
        assert p.is_visible('#status [data-act=notebook]')
        t.cmd('notebook')
        assert "向晚的委托" in p.inner_text("#inside") and '快门' in p.inner_text("#inside")
        assert "换了图" not in p.inner_text("#inside")
        assert p.evaluate("document.querySelector('#status').scrollWidth<=document.querySelector('#status').clientWidth+1")
        t.cmd('close')

def neutral(t,left,right):
    def look(key):
        name,_,value=key.partition('/')
        selector=f'[data-act="{name}"]'+(f'[data-val="{value}"]' if value else '')
        return t.p.locator(selector+':visible').first.evaluate(
            "e=>{let s=getComputedStyle(e);return [s.backgroundImage,s.backgroundColor,s.color,s.fontWeight,s.borderColor]}")
    t.p.mouse.move(2,2)
    assert look(left)==look(right),(left,right,look(left),look(right))

def answers(t):
    a,l=t.cmd,t.link
    t.find("转载","剪报排了一桌")
    neutral(t,'ringSource/source','ringSource/reprint')
    l('reprint');l('source');l('copies');a('fold')
    assert t.p.is_visible('.proof-words') and not t.active('fold')
    a('inqSlide');neutral(t,'inqSort/0:other','inqSort/0:reprint')
    a('close');t.url('bbs.qc/lost/3716');t.url('bbs.qc/sub')
    a('original','sub');neutral(t,'inqCard/photo','inqCard/seek')
    a('close');t.titles('sub')
    t.world('slug:1');t.world('gap:1');t.world('impress')
    l('relay')
    assert t.p.is_visible('.parcel-ways [data-go=seek][data-member-card=seek]')
    l('seek')
    assert t.p.is_visible('#popup .rvRegistry') and t.active('memberSeek')
    a('close');a('only');l('missing');l('migrate');l('rules')
    t.url('archive.qc/relay');t.world('years')
    t.world('year:2016');t.world('year:2017')
    def surface(code):
        return t.p.locator('#inside [data-w="renew:'+code+'"]').evaluate(
            'el=>{const s=getComputedStyle(el);return [s.background,s.color,s.fontWeight,s.border]}')
    t.p.mouse.move(2,2)
    assert surface('auto')==surface('active')==surface('word')
    assert not t.p.evaluate('S.river.flags.renewed')

def ledger_first(t):
    p=t.p
    t.find("北栈 红船票","交接簿")
    assert '留底' in p.inner_text('#clip')
    t.link('offline');t.route('offline')
    t.click('#clip');t.keep_pair()
    assert '交接簿' in p.inner_text('#clip')
    t.link('ledger');t.world('replacement');t.cmd('path',0)
    assert t.active('path')

def relay_first(t):
    p=t.p;a=t.cmd;l=t.link
    t.find("3716","版务订阅信");t.route('sub')
    assert not p.is_visible('[data-act=original]') and not t.active('sub')
    l('seek');a('only');l('missing');l('migrate');l('rules')
    t.url('bbs.qc/sub');t.titles('sub')
    t.world('slug:1');t.world('gap:1');t.world('impress')
    l('relay');t.click('#clip');t.route('seek');assert p.is_visible('#popup .rvRegistry');a('close')
    assert '取片留言' in p.inner_text('#clip')
    t.click('#clip');t.route('claim');assert p.is_visible('#popup .rvRegistry');a('close')
    t.click('#clip');t.world('idPress')
    assert t.active('number') and not p.evaluate("canRelay()")
    t.click('#clip');t.world('year:2016');t.world('year:2017');t.world('renew:active')
    if p.is_visible('#popup'):a('close')
    assert 'L62' in p.inner_text('#clip')
    a('hint');a('hint');a('hint');l('l62')
    a('optFlip');t.world('comparePrint');t.world('trace:0');t.world('trace:1');t.world('pressPrint')
    t.world('trail:relay');t.post_request();a('nextMail');a('close');a('notebook')
    t.click('.duty-facts summary')
    assert '楼主已回信' in p.inner_text('#inside') and '馆藏' in p.inner_text('#inside')
    assert not p.evaluate('S.story.caption')

def papertrail(t):
    p=t.p;a=t.cmd;l=t.link
    t.submit_photo();l('quote');a('compare');t.keep_pair();l('ledger');t.world('replacement');a('path',0)
    t.world('returnPhoto')
    t.through_mail('旧照下的半张剪报');l('topic');a('holdDraft');l('show');l('seek')
    t.url('bbs.qc/sub');t.titles('sub')
    t.world('slug:1');t.world('gap:1');t.world('impress')
    t.url('bbs.qc/copies');l('reprint');l('source');l('copies');t.group_press()
    assert '原话' in p.inner_text('#prompt') and p.is_visible('[data-go=topic]')
    a('hint');a('hint');a('hint');l('topic')
    a('absence',2);neutral(t,'strike/time','strike/place');t.proofread();a('caption','edit')
    p.set_viewport_size({"width":760,"height":480})
    t.url('archive.qc/relay')
    p.wait_for_timeout(150)
    assert p.evaluate("paper.contains(document.activeElement)")
    p.keyboard.press("PageDown")
    p.wait_for_timeout(400)
    assert p.evaluate("paper.scrollTop>0")
    a("notebook")
    assert '图说' in p.inner_text('#inside') and '代转' in p.inner_text('#inside')

def fit(t):
    p=t.p
    sizes=[(1366,768),(1280,720),(1280,570),(1024,560),(900,560),(760,480),(667,375),(667,600),(510,556),
           (509,600),(430,620),(390,844),(375,603),(360,700),(320,675),(320,568)]
    for name in ['camera','photo','quote']:
        t.route(name)
        for w,h in sizes:
            p.set_viewport_size({"width":w,"height":h})
            if h>=568:
                assert p.is_visible('#clip') or p.is_visible('#taskDock'),(name,w,h)
            assert p.evaluate("""()=>{const bounds=q=>document.querySelector(q).getBoundingClientRect();
              const button=bounds('.front .rise'),paper=bounds('#paper');
              return button.bottom<=paper.bottom+1 && button.top>=paper.top && button.right<=paper.right+1}"""),(name,w,h)
        if name=='camera':t.submit_photo()
        if name=='photo':t.link('quote')

def side_trip(t):
    p=t.p
    t.submit_photo();t.link('quote');t.cmd('compare');t.keep_pair()
    t.link('ledger');t.world('replacement');t.enter('path',0)
    assert p.locator('#paper [data-w=returnPhoto]:focus').count()==1
    t.world('returnPhoto')
    t.url('bbs.qc/stool');t.link("stlLost")
    assert not p.is_visible('#jobList .job-link')
    t.cmd("watchStory","stl")
    assert '街坊' in p.inner_text('#where')
    t.cmd("notebook")
    assert "收摊以后" in p.inner_text("#inside") and "失踪" in p.inner_text("#inside")
    t.cmd("close")

def originals(t):
    p=t.p
    t.submit_photo();t.click('#view');t.cmd('crop');t.click('#inside [data-act=cropAt]');t.cmd('close')
    t.link('quote');t.cmd('compare');t.keep_pair()
    assert p.evaluate("S.clips.filter(c=>c.image!=null&&c.x==null).length===2 && S.clips.some(c=>c.x!=null)")
    t.cmd('close');t.cmd('compare');t.keep_pair()
    assert p.locator('#inside .scrap').count()==3

def full_album(t):
    p=t.p
    t.submit_photo();t.link('quote');t.cmd('compare')
    # 留一格，把两张原图作为一组保存。不能只存一张却说两张都已收好。
    p.evaluate("""()=>{S.clips=Array.from({length:199},(_,i)=>({id:'photo',key:'photo#'+i,quote:String(i)}))}""")
    t.keep_pair()
    assert p.evaluate("S.clips.length===199 && !S.clues.pair")
    assert '空位' in p.inner_text('#insideToast') and '已收好' not in p.inner_text('#inside')

def album(t):
    p=t.p
    t.submit_photo();t.key('#view','Enter');t.key('#inside [data-act=crop]','Enter')
    assert p.locator('#inside [data-act=cropAt]:focus').count()==1
    t.cmd("close");t.link('cabbage');t.cmd('adopt');t.link('relayPic');t.cmd('drawCrab',3)
    t.url('u.wind/cabbage');t.cmd('greet');t.cmd('postPick',1);t.click('#postForm .primary')
    t.url('u.wind/hut3');t.url('nav.qc/mailbox');t.cmd('postBox',1)
    t.link("cabbage",".postRows ")
    assert '船票帽' in p.inner_text('.postNote')
    t.cmd('postAsk');t.cmd('postCheck');t.link('cabbage','.postRows ')
    assert "笔袋" in p.locator('.postNote .postLine:focus').inner_text()
    assert p.locator('.postNote .postGo').first.evaluate("""e=>e.getBoundingClientRect().bottom<=document.querySelector('#paper').getBoundingClientRect().bottom""")
    t.url('u.wind/hutplane')
    def luminance(rgb):
        red,green,blue=(float(n)/255 for n in rgb[4:-1].split(','))
        def linear(n):
            return n/12.92 if n<=0.04045 else ((n+0.055)/1.055)**2.4
        return 0.2126*linear(red)+0.7152*linear(green)+0.0722*linear(blue)
    background=luminance(p.locator('.home-strip').first.evaluate("e=>getComputedStyle(e).backgroundColor"))
    for target in ['.home-strip','.home-strip b','.home-strip small']:
        fg=luminance(p.locator(target).first.evaluate("e=>getComputedStyle(e).color"))
        assert (max(fg,background)+.05)/(min(fg,background)+.05)>=4.5,target

def audition(t):
    from play import opening,relay,audio
    p=t.p
    def preview(t):
        assert not t.active('cut')
        t.enter('reelAudition')
        p.locator('[data-tape=audition]').filter(has_text='试听结束').wait_for(state='visible',timeout=15000)
        assert '哎' in p.inner_text('[data-tape=caption]') and '未选入' in p.inner_text('#paper')
        assert '旁人' not in p.inner_text('[data-tape=caption]')
        assert p.inner_text('[data-tape=timeB]')=='00:56.0' and not t.active('cut')
    opening(t);relay(t);audio(t,before_save=preview)
    assert t.active('cut') and '哎' in p.inner_text('[data-tape=caption]')

def soda_variant(t):
    p=t.p
    t.find('汽水盖弹球');t.route('sodBoard')
    t.cmd('settings',area='#tray ')
    if not p.evaluate('S.quiet'):t.cmd('motion')
    t.cmd('close')
    t.cmd('sodPower',5);t.cmd('sodGo')
    assert p.evaluate('S.tasks.sod.east')
    t.cmd('sodSide',1);t.cmd('sodGo')
    assert not p.evaluate('S.tasks.sod.west')
    t.cmd('sodPower',3);t.cmd('sodLean',1);t.cmd('sodGo')
    assert p.evaluate('S.tasks.sod.west')

def replay(t):
    from walk import crab,fishframes
    p=t.p
    crab(t);fishframes(t)
    t.url('u.wind/me')
    for key,game_page in [('lab','labMap'),('fin','finDesk')]:
        t.cmd('denPut',key)
        t.cmd('denReplay',key);t.route(game_page)
        assert not p.is_visible('#logKey') and p.is_visible('#denPractice')
        if key=='lab':
            t.cmd('labSeat',7);t.cmd('denAgain')
            assert not p.evaluate("S.tasks.lab?.done")
        else:
            t.cmd('finBag',2);t.cmd('finView',1);t.cmd('finFrame',3);t.cmd('finKeep','roll')
            assert p.evaluate("S.tasks.fin.done")
        t.cmd('denExit');t.route('den')
        assert p.is_visible('#logKey') and p.is_visible('.den-info [data-act=denReplay]')
        t.cmd('denReplay',key);p.reload();t.route('den')
        assert p.evaluate("S.tasks.fin.done && S.tasks.crab===2")

if __name__=='__main__':
    failures=[]
    for test in [seat,mail,back,book,answers,ledger_first,relay_first,papertrail,fit,side_trip,originals,full_album,album,replay,soda_variant,audition]:
        if len(sys.argv)>1 and test.__name__ not in sys.argv:continue
        with game() as page:
            try:test(Player(page))
            except AssertionError as err:
                print("FAIL",test.__name__,err,flush=True)
                failures.append(test.__name__)
            else:print("PASS",test.__name__,flush=True)
    assert not failures,failures
