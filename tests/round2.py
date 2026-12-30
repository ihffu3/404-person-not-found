"""第二轮真实入口回归，所有决定由界面控件完成。"""
from play import game, Player
import sys


def typo(t):
    p=t.p
    for typo,right,target in [('u.wind/den','u.wind/me','den'),('bbs.qc/phot0/2180','bbs.qc/photo/2180','photo'),
                              ('https://img.xg/ledGerZ','img.xg/ledger','ledger'),('bbs.qc/photo/2180#7q','bbs.qc/photo/2180#7','photo')]:
        t.url(typo);t.route('dead')
        raw=typo.split('://')[-1]
        assert p.input_value('#address')==raw
        p.reload()
        p.keyboard.press('F6')
        assert p.evaluate("document.activeElement===$('address') && $('address').selectionEnd===$('address').value.length")
        p.keyboard.insert_text(right);p.keyboard.press('Enter');t.route(target)
        t.cmd('back');t.route('dead');assert p.input_value('#address')==raw
    t.url('bbs.qc/'+'a'*115);assert len(p.input_value('#address'))==100
    for wrong in ['other.example/secret','u.wind/den?pw=secret','bbs.qc/a<script>secret','https://secret@u.wind/den']:
        t.url(wrong)
        assert 'secret' not in p.input_value('#address') and 'secret' not in p.evaluate('JSON.stringify(S.tabs)')


def hover(t):
    p=t.p
    t.url('bbs.qc/copies')
    # 报头用金色区分未读原页。按字色与实底的相对明度检验，RGB 通道相加会误判黄色。
    def luminance(color):
        assert color.startswith('rgb('),color
        channels=[int(n)/255 for n in color[4:-1].split(',')]
        r,g,b=(n/12.92 if n<=.04045 else ((n+.055)/1.055)**2.4 for n in channels)
        return .2126*r+.7152*g+.0722*b
    for selector in ['header [data-go=source]', 'header [data-go=reprint]', '[data-act=ringSource]', '[data-act=typo]']:
        btn=p.locator('.proof-scrap '+selector).first
        before=btn.evaluate('b=>getComputedStyle(b).backgroundColor')
        btn.hover()
        ink,paper=btn.evaluate('b=>[getComputedStyle(b).color,getComputedStyle(b).backgroundColor]')
        assert paper!=before and luminance(paper)>.6,(selector,before,paper)
        assert (luminance(paper)+.05)/(luminance(ink)+.05)>=4.5,(selector,ink,paper)


def journal(t):
    p=t.p
    assert p.is_visible('#memo') and '任务本' in p.inner_text('#memo')
    assert '主线' in p.inner_text('#memo') and not p.is_visible('#sideNotes')
    assert '快门' in p.inner_text('#clip') and '核对' in p.inner_text('#prompt')
    t.click('#clip')
    assert p.evaluate("document.activeElement.matches('[data-act=shoot]') && !S.shot")
    p.keyboard.press('Enter')
    t.world('webTomorrow');t.world('openTicket');t.route('photo')
    t.click('#clip')
    assert '七楼' in p.inner_text('#clip')
    t.click('#clip');t.route('quote')
    t.click('#clip');t.keep_pair();t.cmd('close')
    t.click('#clip');t.route('ledger');t.click('#clip')
    assert p.evaluate("document.activeElement.dataset.w==='replacement'")
    p.keyboard.press('Enter');t.click('#clip')
    assert p.evaluate("document.activeElement.matches('[data-act=path]') && !S.clues.path")
    t.cmd('path',0);t.world('returnPhoto');t.url('bbs.qc/stool');t.link('stlLost')
    assert not p.is_visible('#jobList .job-link')
    t.cmd('watchStory','stl')
    assert '收摊以后' in p.inner_text('#memo')
    t.url(p.evaluate("address('wthAsk')"));t.click('#watchStory');t.url('nav.qc');p.reload()
    assert '窗台气象站' in p.inner_text('#memo') and '主线' in p.inner_text('#memo')
    t.cmd('notebook');assert '收摊以后' in p.inner_text('#inside') and '窗台气象站' in p.inner_text('#inside')
    assert '街角理发' not in p.inner_text('#inside')
    t.cmd('close')
    for name in ('pcdPost','grtDesk','abcLesson','glwDesk'):
        t.url(p.evaluate("address('"+name+"')"));t.click('#watchStory')
    p.set_viewport_size(dict(width=1280,height=720));t.cmd('notebook')
    assert p.evaluate("""()=>{
        popup.scrollTop=147;
        const title=popup.querySelector('.title'),r=title.getBoundingClientRect();
        const lip=r.top-popup.getBoundingClientRect().top-popup.clientTop;
        // 缩放后边框的位置带小数，clientTop 是整数。
        const padding=parseFloat(getComputedStyle(popup).paddingTop);
        return popup.scrollTop>50 && lip<=padding+1 && getComputedStyle(title).boxShadow.includes('-'+padding+'px')
    }""")


def questions(t):
    """只改便签上的路标，完整任务本仍有明确下一步。刷新和窄屏都可以反悔。"""
    p=t.p;a=t.cmd
    a('notebook')
    assert p.locator('.job-style [aria-pressed=true]').inner_text()=='写下一步'
    a('close');t.submit_photo();a('notebook')
    assert p.locator('.job-style [aria-pressed=true]').inner_text()=='只留疑问'
    t.enter('jobStyle','route');t.enter('jobStyle','ask')
    assert p.locator('.job-style [aria-pressed=true]').inner_text()=='只留疑问'
    assert '七楼' in p.inner_text('.duty-item')
    a('close')
    assert '七楼' not in p.inner_text('#memo') and '核对停航' in p.inner_text('#prompt')
    p.reload()
    assert '显示方向' in p.inner_text('#clip')
    t.link('quote')
    assert '叠图对照' not in p.inner_text('#prompt') and '不一样' in p.inner_text('#prompt')
    p.set_viewport_size(dict(width=320,height=675))
    t.click('#taskDock')
    assert '叠图对照' in p.inner_text('#taskDock')
    t.route('quote')
    t.click('#taskDock')
    assert p.is_visible('#wipe') and not p.is_visible('#inside [data-act=pair]')
    t.key('#wipe','ArrowLeft')
    assert p.is_visible('#inside [data-act=pair]')
    t.cmd('close');p.reload()
    assert '交接簿' in p.inner_text('#taskDock')
    assert not p.evaluate('S.story.questionsOnly || S.clues.path')

def investigation(t):
    p=t.p;a=t.cmd;l=t.link
    t.url('bbs.qc/copies')
    l('reprint');a('clip','reprint');l('source');a('clip','source');l('copies')
    a('fold')
    assert p.is_visible('.proof-words') and not t.active('fold')
    a('inqPrevious')
    assert not t.active('fold') and p.is_visible('#inside .inq-deck')
    a('inqCard','source');a('inqCard','reprint')
    a('inqCard','copies-slip');a('inqCard','source');a('inqCheck')
    assert '值班' in p.inner_text('#inqFeedback') and not t.active('fold')
    a('inqCard','copies-slip');a('close');p.reload()
    a('fold');assert p.locator('[data-val=source][aria-pressed=true]').count()==1
    a('close');a('folder');a('pin',0);a('pin',1);a('inqAlbum')
    assert p.locator('#inside .inq-card[aria-pressed=true]').count()==2 and not t.active('fold')
    a('inqCheck')
    assert not p.is_visible('[data-act=inqSort]')
    a('inqSlide');a('inqSort','0:other');a('inqSort','1:source');a('inqSort','2:other');a('inqCheck')
    assert not t.active('fold') and '浮桥' in p.inner_text('#inqFeedback')
    a('inqSort','0:reprint');a('inqCheck')
    assert not t.active('fold') and '中间' in p.inner_text('#inqFeedback')
    a('inqSort','1:unknown');a('inqCheck');assert t.active('fold')
    assert p.is_visible('#r-copies-slip') and not p.locator('#r-copies-1').count()
    t.url('bbs.qc/sub');assert not p.is_visible('[data-act=original]')
    l('seek');a('only');t.url('bbs.qc/sub')
    a('original','sub');a('inqCard','photo');a('inqCard','sub');a('inqCheck')
    assert '2180' in p.inner_text('#inqFeedback') and not t.active('sub')
    a('inqCard','photo');a('inqCard','seek');a('inqCheck')
    a('titleTimeline')
    for id in ['seek','sub','source','reprint']:a('inqOrder',id)
    a('inqCheck');assert '迁' in p.inner_text('#inqFeedback') and t.active('sub') and not p.evaluate('Q.titleTimelineDone()')
    a('inqReset')
    for id in ['sub','source','reprint','seek']:a('inqOrder',id)
    a('inqCheck');t.route('proof')
    t.impress_carried();assert t.active('proof')
    l('relay');l('seek')
    assert p.is_visible('#popup .rvRegistry') and t.active('memberSeek')
    assert '失物版 3716' in p.inner_text('#inside') and '北栈的黄雨衣姑娘' not in p.inner_text('#inside')
    assert '05173' in ''.join(p.inner_text('#inside').split())
    l('errata');a('member','errata');a('match')
    assert '42' in p.inner_text('#inside') and not t.active('number')
    assert all('还找。' not in x for x in p.locator('.rvRegistry').all_inner_texts())
    t.world('idPress');assert t.active('number')
    assert '42' in p.inner_text('.parcel-registry')
    assert not p.is_visible('[data-act=relay]')
    t.world('years');t.world('year:2016');t.world('year:2017')
    t.world('trail:migrate');t.world('trail:rules');t.world('years')
    t.world('renew:word');assert not p.evaluate("S.river.flags.renewed||received('request')")
    t.world('renew:active')
    if p.is_visible('#popup'):a('close')
    t.url('archive.qc/relay');l('l62');a('optFlip')
    t.world('comparePrint');t.world('trace:0');t.world('trace:1');t.world('pressPrint');t.world('trail:relay')
    p.reload();assert not p.evaluate("received('request')")
    t.post_request();a('nextMail');assert t.active('consent')
    a('close')
    for url in ['dv.qc/guest','archive.qc/spnParcel','archive.qc/blue']:
        t.url(url)
        assert '广播结束' in p.inner_text('#jobTitle'),(url,p.inner_text('#memo'))
    t.url('paper.qc/proof');assert t.active('proof') and not p.is_visible('[data-act=intent]')
    assert '署名和原楼主能对上吗' not in p.inner_text('#toast')

def visitor(t):
    p=t.p;a=t.cmd
    t.url('nav.qc/correction');a('guestSearch');t.url('img.xg/pawLane')
    assert p.is_visible('.pawStatic') and not p.locator('[data-act=pawPeek]').count()
    assert '揭纸' in p.inner_text('.guest-action')
    a('exitGuest',area='.guest-action ');t.route('pawLane')
    assert p.is_visible('[data-act=pawPeek]') and '红爪印' in p.inner_text('#paper')
    t.url('nav.qc/correction');a('guestSearch');t.url('img.xg/l62')
    assert not p.locator('[data-act=optFlip]').count() and '背签' in p.inner_text('.guest-action')
    a('exitGuest',area='.guest-action ');t.route('l62');a('optFlip');assert not t.active('l62')
    t.world('comparePrint');t.world('trace:0');t.world('trace:1');t.world('pressPrint')
    assert t.active('l62');a('close')
    t.url('nav.qc/correction');a('guestSearch');t.url('bbs.qc/lost/3716#renew-2016')
    assert not p.evaluate("hasRead('seek')")
    y=p.locator('#r-renew-2016').bounding_box()['y']
    a('exitGuest',area='#memo ')
    t.route('seek')
    assert p.evaluate("hasRead('seek')") and abs(p.locator('#r-renew-2016').bounding_box()['y']-y)<10
    assert p.is_visible('[data-go=missing]')
    a('only');assert '敲' in p.inner_text('#paper')
    t.link('missing');assert '404' in p.inner_text('#paper') and '此人不存在' in p.inner_text('#paper')


def readback(t):
    """先用游客席读原楼、404 和迁站说明，回校对席处理图注。只带回公开阅读经历。"""
    p=t.p;a=t.cmd;l=t.link
    t.submit_photo();l('quote');a('compare');t.keep_pair();a('close')
    t.url('img.xg/ledger');t.world('replacement');a('path',0);t.world('returnPhoto')
    t.url('nav.qc/correction');a('guestSearch')
    t.url('bbs.qc/lost/3716');l('missing');l('migrate')
    assert not p.evaluate("hasRead('seek') || hasRead('missing') || hasRead('migrate')")
    p.reload()
    t.url('paper.qc/topic');a('exitGuest',area='#memo ')
    assert p.evaluate("hasRead('seek') && hasRead('missing') && hasRead('migrate')")
    assert not p.evaluate("hasRead('rules') || S.clues.number || S.clues.only || S.clues.proof")
    assert not p.is_visible('[data-act=absence]') and p.is_visible('[data-act=holdDraft]')
    a('holdDraft');assert p.evaluate("S.story.heldDraft && !S.story.caption")
    p.reload()
    assert p.evaluate("hasRead('seek') && hasRead('migrate') && !S.clues.cite")

def meter_first(t):
    """先读数再贴签，或反过来，不能要求重做已勾选的步骤。"""
    p=t.p;a=t.cmd
    t.url(p.evaluate("address('spnMixer')"))
    t.click('.spnTranscript summary');a('spnMeter',2);a('spnTag',0)
    for sel in ['.spnMsg','#toast']:
        assert '月牙面' in p.inner_text(sel) and '再校对' not in p.inner_text(sel)
    p.reload()
    assert '月牙面' in p.inner_text('.spnMsg')
    a('spnSide',1);t.click('.spnTranscript summary');a('spnTag',1)
    assert '夹到节目表' in p.inner_text('.spnMsg')
    a('spnSeal')
    assert p.evaluate("S.tasks.spn.done")

def dispatch(t):
    from edition import old_desk, preview
    p=t.p
    old_desk(t,True)
    for tag in ['cs','ch','xs','xh']:
        if tag!='cs':
            t.cmd('more');t.cmd('storage');t.cmd('before');t.cmd('beforeOK')
        t.cmd('public',tag[0]);t.cmd('envelope',tag[1]);t.cmd('preview');t.cmd('seal')
        if p.is_visible('#river'):t.world('leaveFilm')
        stamp={'cs':'2023-08-17 22:24','xs':'2023-08-17 22:26',
               'ch':'2024-08-16 20:31','xh':'2023-08-18 08:03'}[tag]
        assert p.inner_text('#clock span')+' '+p.inner_text('#time')==stamp
        assert p.inner_text('#jobDate')==stamp[5:10].replace('-',' / ')
        assert p.is_visible('#clock [data-sky-ico=sun]')==(tag=='xh')
        t.click('#clip')
        assert p.is_visible('#inside time.sent')
        if tag[0]=='c':
            t.link('seek')
            assert p.evaluate("""()=>{
              const edge=paper.getBoundingClientRect(),last=document.querySelector('#r-seek-end').getBoundingClientRect();
              const prev=document.querySelector('#r-renew-2023').getBoundingClientRect();
              return prev.top>=edge.top-1&&last.bottom<=edge.bottom+1&&prev.bottom<last.bottom
            }""")
            assert '找拍黄雨衣的姑娘' in p.inner_text('#r-seek') and '迁站旧档' in p.inner_text('#r-seek')
        else:t.cmd('close')
        t.click('#clip');assert p.evaluate('S.tasks.dawn===S.ending')
        t.cmd('close')
        prompt=p.inner_text('#prompt')
        assert ('报纸出了' in prompt)==(tag[0]=='c')
        if tag=='xs':assert '信箱' in prompt
        if tag=='xh':assert '茶馆' in prompt
        t.click('#clip');assert p.is_visible('.ed-visit')
        t.cmd('guestSearch')
        assert not p.locator('[data-act=edWork]').count()
        assert '我们想在纪念版登' not in p.inner_text('#paper')
        t.url('paper.qc/topic')
        assert not p.locator('#paper [data-go=offline]').count()
        if tag[0]=='c':
            notice=p.inner_text('#paper')
            assert '勘误刊出' in notice and '“疑似失踪”缺乏依据' in notice and '向当事人致歉' in notice
            assert '看看旧图说' not in notice and '本报误称有人失踪' not in notice
        else:assert '停航十五年' not in p.inner_text('#paper')
        t.cmd('exitGuest')

def coach(t):
    """只靠桌边主线入口找下一页，另开一次支线、刷新，再回来。"""
    p=t.p;a=t.cmd
    def onward(dest=None,act=None):
        before=p.inner_text('#clip');prev=p.inner_text('#prompt')
        t.click('#clip' if p.is_visible('#clip') else '#taskDock')
        try:
            if dest:t.route(dest)
            if act:assert p.evaluate("document.activeElement.dataset.act")==act
        except AssertionError:
            print('miss',prev,before,p.evaluate('[here().id,document.activeElement.dataset.act]'))
            raise
    a('moveTicket','R');onward('camera','shoot');p.keyboard.press('Enter')
    assert p.evaluate('S.river.flags.webReceipt')
    onward('camera');p.keyboard.press('Enter')
    assert p.evaluate('S.river.flags.webMessage')
    onward('camera');p.keyboard.press('Enter')
    t.route('photo')
    onward('photo');assert not p.evaluate('S.story.questionsOnly')
    onward('quote');onward();t.keep_pair();a('close');onward('ledger')
    onward('ledger');p.keyboard.press('Enter')
    onward('ledger','path');a('path',0);onward('ledger');p.keyboard.press('Enter')
    assert p.evaluate('QCWorld.photoReturned()')
    t.url('bbs.qc/stool');t.link('stlLost');p.reload()
    onward('topic')
    assert '3716' not in p.inner_text('#memo')
    onward('show');assert '3716' in p.inner_text('.gate-paper')
    p.reload();assert '3716' in p.inner_text('#clip')
    onward('seek');onward('seek','only');a('only')
    onward('missing')
    assert not p.is_visible('#clip') and not p.is_visible('#taskDock')
    t.link('migrate');t.link('rules')
    assert '晚报把它写成了失踪' not in p.inner_text('#prompt')
    if p.is_visible('#also'):t.click('#also')
    else:
        a('notebook')
        t.click('#inside .duty-item [data-go=copies]')
    t.route('copies');onward('reprint')
    onward('source');onward('copies');onward('copies','fold');t.group_press()
    onward('topic');onward('topic','absence');a('absence',2);onward('topic','strike');t.proofread();onward('topic','caption');a('caption','edit')
    onward('proof');onward('sub');onward('sub','original');t.titles('sub')
    onward('proof');assert p.evaluate("document.activeElement.closest('.rvType')!==null")
    t.impress_carried()
    onward('seek')
    assert p.is_visible('#popup .rvRegistry') and t.active('memberSeek')
    a('close');onward('claim')
    assert p.is_visible('#popup .rvRegistry') and t.active('memberSlip')=='claim-1'
    a('close')
    onward();t.world('idPress')
    onward();t.world('year:2016');t.world('year:2017');t.world('renew:active')
    if p.is_visible('#popup'):a('close')
    onward('l62')
    if not p.is_visible('[data-w=comparePrint]'):
        onward('l62','optFlip');a('optFlip')
    onward('l62')
    assert p.evaluate("document.activeElement.dataset.w==='comparePrint'")
    p.keyboard.press('Enter')
    t.world('trace:0');t.world('trace:1');t.world('pressPrint')
    t.world('trail:relay')
    onward('relay');t.post_request()
    a('close');onward();a('nextMail');a('close')
    onward('register');onward('register','category');a('category','noise');onward('blue')
    assert '去馆藏目录' not in p.inner_text('#prompt')
    assert '蓝单 26' in p.inner_text('#paper')
    a('optDetail',1)
    assert '后窗' in p.inner_text('.opt-reading') and '08.08.16' in p.inner_text('.opt-reading')
    onward('blue','optCheck');a('optCheck')
    t.world('reel:1');t.world('index:2');t.world('fileTape');a('close')
    onward('terms');onward('terms','agree');a('agree');onward('deck')
    from play import audio
    audio(t);onward('release')
    onward('release','public');a('public','x');onward('release','envelope');a('envelope','h')
    onward('release','preview');a('preview');a('seal')
    if p.is_visible('#river'):t.world('leaveFilm')
    onward();assert '桃核' in p.inner_text('#inside') or '老贺' in p.inner_text('#popup')
    a('close');onward();a('close');onward('correction')
    assert p.is_visible('.ed-visit')

def mobile(t):
    """200% 大字时仍能靠常驻入口走到交班。"""
    p=t.p
    t.cmd('settings',area='#tray ');t.cmd('size',2);t.cmd('close')
    for width,height in [(320,675),(375,812),(390,844)]:
        p.set_viewport_size(dict(width=width,height=height))
        assert p.is_visible('#clip') or p.is_visible('#taskDock')
        assert p.evaluate("paper.scrollWidth<=paper.clientWidth+1")
    coach(t)

def four_full(t):
    """不用合成旧进度。从开场拍摄到四次发稿、回访互动、新闻落点和读档。"""
    from play import opening, relay, audio
    from edition import branches
    p=t.p
    opening(t);relay(t);audio(t)
    t.link('release','[data-tape=done] ')
    assert p.evaluate("correctionReady() && canSend() && !S.ending && !S.story.public && !S.story.envelope")
    branches(t,False)

def cross_reply(t):
    """一条回音落在别人家楼下。读信不能把那家的续玩入口也带到楼下。"""
    from walk import stools
    p=t.p;a=t.cmd;l=t.link
    stools(t)
    a('notebook')
    l('stool','.job-row[data-job=stl] ');t.route('stool')
    assert p.locator('[data-echo-target]').evaluate("""v=>{
        let a=v.getBoundingClientRect(),b=paper.getBoundingClientRect();
        return a.top>=b.top-1&&a.bottom<=b.bottom+1
    }""")
    t.url('bbs.qc/copies');l('pcdQueue','#r-copies-11 ');l('pcdPair')
    a('pcdMove',-1);a('pcdMove',-1);a('pcdSnap')
    l('pcdQueue','.pcd-align ');l('pcdPost','.pcd-joined ')
    t.enter('pcdFlip',1);a('pcdSample');a('pcdView',0);a('pcdTo',0);a('pcdMark',1)
    a('pcdSend')
    if p.is_visible('[data-w=foldCard]'):t.world('foldCard');t.world('dropCard')
    l('abcLesson-8','.pcd-wait ')
    assert p.is_visible('.pcd-received')
    t.url('nav.qc');p.reload()
    a('notebook')
    desc=p.inner_text('.job-row[data-job=pcd]')
    assert '回信 2 / 4' in desc and '还差三块五、卷边地图' in desc,desc
    assert not p.locator('.job-row[data-job=abc]').count(), '路过回信不应接下算盘故事'
    a('close')
    t.url(p.evaluate("address('abcLesson')"))
    a('watchStory','abc');t.url('nav.qc')
    a('notebook');a('atlasResume','abc')
    t.route('abcLesson')
    assert p.evaluate('paper.scrollTop')<5
    a('notebook');a('jobPin','pcd');a('close')
    t.url('nav.qc');p.reload()
    assert '各画一岸' in p.inner_text('#jobList li:first-child')
    t.click('#jobList li:first-child button');t.route('pcdPost')

def audio_keys(t):
    """字幕最长处连续按鼠标。断点前后便签必须指向当前可用的键。"""
    from edition import old_desk
    old_desk(t,False);p=t.p
    # 沿用旧归档结果，把校钟这一步留给键盘。委托在私段之前确认。
    p.evaluate('delete S.clues.sync;S.track=newState().track;persist()')
    assert not t.active('terms')
    t.url('archive.qc/terms');t.enter('agree')
    assert t.active('terms') and not t.active('sync')
    t.url('fm.qc/deck')
    for lane,n in [('A',5),('B',7)]:
        t.click('#clip')
        assert p.evaluate("document.activeElement.dataset.tape")=='pos'+lane
        p.keyboard.press('Home')
        for _ in range(n):p.keyboard.press('PageUp')
        t.enter('reelMark',lane)
    t.click('#clip');assert p.evaluate("document.activeElement.dataset.tape")=='offset'
    t.number('offset',37);t.enter('reelSync')
    assert '未完' in p.inner_text('[data-tape=beyondB]')
    t.click('#clip');assert p.evaluate("document.activeElement.dataset.act")=='reelEnd'
    p.keyboard.press('Enter');t.click('#clip')
    assert p.evaluate("document.activeElement.dataset.act")=='reelPeak'
    next_button=p.locator('[data-act=reelPeak][data-val="1"]').first
    for w,h,scale in [(390,844,1),(320,675,1),(390,844,2),(320,675,2),(1366,768,1)]:
        p.set_viewport_size(dict(width=w,height=h))
        t.cmd('settings',area='#tray ');t.cmd('size',scale);t.cmd('close')
        t.enter('reelEnd')
        next_button.evaluate("b=>b.scrollIntoView({block:'center'})")
        box=next_button.bounding_box()
        x,y=box['x']+box['width']/2,box['y']+box['height']/2
        for sec,line in [('49.0','毛豆'),('51.8','看不见路'),('54.8','凳脚'),('55.5','哎。'),('56.0','旁人')]:
            p.mouse.click(x,y)
            now=next_button.bounding_box()
            assert abs(now['y']-box['y'])<1,(w,h,scale,box,now)
            assert p.inner_text('[data-tape=timeB]')=='00:'+sec,(w,h,scale,sec)
            assert line in p.inner_text('[data-tape=caption]'),(w,h,scale,p.inner_text('[data-tape=caption]'))
        assert not p.inner_text('[data-tape=beyondB]')
        t.click('#clip' if p.is_visible('#clip') else '#taskDock')
        assert p.evaluate("document.activeElement.dataset.tape")=='start'
    t.url('nav.qc/correction');t.cmd('guestSearch');t.url('fm.qc/deck')
    assert '哎' not in p.inner_text('#paper') and '未完' not in p.inner_text('[data-tape=beyondB]')

cases=(typo,hover,journal,questions,investigation,visitor,readback,meter_first,dispatch,coach,mobile,four_full,cross_reply,audio_keys)
if __name__=='__main__':
    for case in cases:
        if len(sys.argv)>1 and case.__name__ not in sys.argv:continue
        with game(has_touch=case is mobile) as p:case(Player(p))
        print(case.__name__,'ok',flush=True)
