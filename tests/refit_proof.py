"""第三幕。使用 play.game 的临时 Edge 会话，按玩家能操作的纸页验收。"""
import sys
from play import wait_read, game, browser_pool, Player


def visit(t, page):
    t.p.evaluate("page=>go(page)", page)
    t.route(page)


def web(t, full=False):
    p=t.p
    p.evaluate("""full=>{
        S.river.mode=full?'classic':'story';
        S.quiet=true; S.sound.all=true; QCWorld.web('photo')
    }""",full)


def first(t):
    p=t.p
    visit(t,'topic')
    assert not p.locator('.proof-risk').count()
    p.evaluate("flag('path');refresh()")
    assert not p.evaluate('QCWorld.numberTorn()')
    t.click('[data-w=returnPhoto]')
    assert p.locator('.proofbox .ticketPhotos canvas').evaluate_all("list=>list.map(e=>e.dataset.image)")==['1','0']
    assert '同一把长椅' in p.inner_text('.proofbox .ticketPhotos')
    assert p.locator('.proofbox .proof-risk').count()==1
    assert p.locator('#r-topic .proofbox mark').all_inner_texts()==['失踪']
    assert not p.locator('.proofbox .verdict').count()
    assert '北栈，十六号傍晚' in p.inner_text('.proof-torn button[data-w=torn]')
    t.key('.proof-torn button[data-w=torn]','Enter')
    assert '37□□' in p.inner_text('#inside')
    assert '烦请本人联系' not in p.inner_text('#inside')
    assert not p.evaluate('S.river.flags.gate')
    t.cmd('close')
    t.cmd('holdDraft')
    assert p.evaluate('S.story.heldDraft && !S.story.caption && !S.clues.cite && !correctionReady()')
    t.p.reload()
    assert p.evaluate('S.story.heldDraft && checkState(S)')


def corner(t):
    p=t.p
    visit(t,'topic')
    p.locator('#r-topic .rvBehind:has([data-expand=topic]) > summary').click()
    assert '3716' not in p.inner_text('#r-topic')
    assert not p.is_visible('#r-topic [data-go=seek]')
    assert p.is_visible('#r-topic .rvBehind [data-go=show]')
    p.evaluate("flag('path');refresh()")
    t.click('[data-w=returnPhoto]')
    assert p.is_visible('.proof-torn .rvClippingStaple')
    assert '37□□' in p.inner_text('.proof-torn')
    assert p.locator('.proof-torn .rvClippingStaple').evaluate("n=>getComputedStyle(n,'::before').content!='none'")
    t.key('.proof-torn button[data-w=torn]','Enter')
    assert p.is_visible('#inside .rvClippingStaple') and '3716' not in p.inner_text('#inside')
    t.link('show')
    assert p.is_visible('.gate-paper [data-go=seek]')
    assert p.evaluate("S.clues.postNo&&!hasRead('seek')")
    t.cmd('back')
    assert p.is_visible('.proofbox [data-go=seek]')
    assert '3716' in p.text_content('#r-topic') and not p.locator('.proof-torn').count()

def archive(t):
    p=t.p
    assert p.evaluate("""()=> {
        const r=R['copies-2'];
        return r.root==='source' && r.via==='unknown' && r.links.some(([id,t])=>id==='source' && t.includes('按编号查原刊'))
    }"""),'售票屏的编号只能确认同源，不能确认直接摘自 B4'
    p.evaluate("S.clues.fold=true")
    visit(t,'copies')
    assert p.is_visible('#r-copies > .quote-text')
    assert p.locator('.proof-edges [data-go]').count()==10
    for row,stamp in [('copies','12:54'),('copies-note','18:02'),('copies-slip','18:28')]:
        assert stamp in p.inner_text('#r-'+row+' .by')
    index=p.locator('details.proof-edges:not([open]) > summary')
    if index.count():index.press('Enter')
    assert p.locator('.proof-edges [data-go]:visible').count()==10
    t.link('copies-2','.proof-edges ')
    assert p.is_visible('#r-copies-2')
    t.link('source','#r-copies-2 ')
    t.route('source')


def circle(t):
    p=t.p
    visit(t,'source')
    assert '疑似失踪' in p.inner_text('.proof-source p')
    assert not p.locator('.proof-source p :is(b,strong,mark)').count()
    t.link('reprint','.proof-source ')
    t.link('copies','.proof-source ')
    t.cmd('fold')
    assert p.is_visible('.proof-words') and not t.active('fold')
    t.enter('inqPrevious')
    assert '各自版本的整句图注' in p.inner_text('.inq-ask')
    t.evidence('reprint','source')
    line=p.locator('.proof-pair .proof-words')
    assert line.inner_text()=='北浅候船室外，身穿黄雨衣的姑娘疑似失踪。'
    words=line.locator('button')
    assert words.count()>=5 and '疑似' in words.all_text_contents()
    p.mouse.move(1,1)
    assert not p.evaluate("document.activeElement.dataset.act==='inqSlide'")
    def inks():
        return words.evaluate_all("""items=>items.map(el=>{
            const s=getComputedStyle(el);
            return [s.color,s.fontWeight,s.background,s.boxShadow,s.border,s.textDecoration,
                getComputedStyle(el,'::after').content].join('|')
        })""")
    assert len(set(inks()))==1
    words.filter(has_text='失踪').press('Enter')
    assert not p.is_visible('[data-act=inqSort]') and not t.active('fold')
    assert '失踪' in p.inner_text('.proof-pair footer')
    assert len(set(inks()))>1
    t.enter('inqSlide')
    t.cmd('inqSort','0:reprint')
    t.enter('inqSlide')
    assert p.is_visible('.proof-words') and not p.is_visible('[data-act=inqSort]')
    t.enter('inqSlide')
    assert p.locator('.inq-sort [aria-pressed=true]').count()==1
    assert p.evaluate("checkState(S)")


def swipe(t):
    """沿 390×844 盲玩的手指轨迹试删。新版题干挪过位置，按当下字心起推。"""
    p=t.p
    for name in ['source','reprint','copies']:visit(t,name)
    t.cmd('fold')
    assert p.is_visible('.proof-words') and not t.active('fold')
    session=p.context.new_cdp_session(p)

    def push(word,dx,dy,cancel=False):
        chip=p.locator('.proof-words button').filter(has_text=word)
        chip.scroll_into_view_if_needed()
        box=chip.bounding_box()
        x,y=box['x']+box['width']/2,box['y']+box['height']/2
        def at(f):
            return [dict(x=x+dx*f,y=y+dy*f)]
        for kind,points in [('touchStart',at(0)),('touchMove',at(.4)),('touchMove',at(1)),
                            ('touchCancel' if cancel else 'touchEnd',[])]:
            session.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=points))
        p.wait_for_timeout(75)

    push('疑似',55,-4,cancel=True)
    assert p.is_visible('.proof-words') and not p.is_visible('.proof-pair.compared')
    for dx,dy in [(55,-4),(-120,0),(28,-2),(15,0)]:
        push('疑似',dx,dy)
        assert p.is_visible('.proof-pair.slipped') and not t.active('fold'),(dx,dy)
        # 短推后浏览器有时还会补发一次轻点，不能穿透到下一张剪报。
        assert p.is_visible('[data-act=inqStrip][data-val="0"][aria-current=true]'),(dx,dy)
        t.enter('inqSlide')
    push('失踪',61,-3)
    assert p.is_visible('.proof-pair.compared') and '失踪' in p.inner_text('.proof-pair footer')
    assert not p.is_visible('[data-act=inqSort]')
    p.locator('.proof-qualifier').tap()
    assert p.is_visible('.proof-pair.slipped')
    t.enter('inqSlide');t.cmd('close')
    p.evaluate('S.size=2;refresh()')
    t.cmd('fold')
    before=p.evaluate('dlg.scrollTop')
    push('疑似',3,-130)
    assert p.evaluate('dlg.scrollTop')>before
    assert p.is_visible('.proof-words') and not p.is_visible('.proof-pair.compared')
    assert not p.is_visible('[data-act=inqSort]')
    assert not p.locator('.proof-word[style*="--proof-drag"]').count()


def press(t):
    p=t.p
    for page in ['source','reprint','copies']:
        visit(t,page)
    t.cmd('fold')
    assert p.is_visible('.proof-words') and not t.active('fold')
    assert p.is_visible('[data-act=inqSlide]') and not p.is_visible('[data-act=inqSort]')
    t.enter('inqSlide')
    for item in ['0:reprint','1:source','2:other']:
        t.cmd('inqSort',item)
    t.cmd('inqCheck')
    assert not t.active('fold'),'直接摘自晚报不得通过'
    assert '中间' in p.inner_text('#inqFeedback')
    assert p.locator('[data-act=inqSort][aria-pressed=true]').count()==3
    t.cmd('inqSort','1:reprint')
    t.cmd('inqCheck')
    assert not t.active('fold'),'直接摘自快讯不得通过'
    t.cmd('inqSort','1:unknown')
    t.cmd('inqStrip','2')
    t.cmd('inqSort','2:source')
    t.cmd('inqCheck')
    assert '一件雨衣' in p.inner_text('#inqFeedback')
    t.cmd('inqSort','2:other')
    t.cmd('inqCheck')
    assert t.active('fold')
    assert '我的校对' in p.inner_text('#r-copies')
    assert p.is_visible('#r-copies > .quote-text')


def restore(t):
    p=t.p
    p.set_viewport_size({"width":390,"height":844})
    p.evaluate("S.size=2")
    visit(t,'copies')
    t.enter('typo','source')
    assert p.is_visible('.proof-spread.match-typo')
    assert not p.is_visible('#popup') and not t.active('fold')
    t.link('source','.proof-spread ')
    t.link('reprint','.proof-source ')
    t.link('copies','.proof-source ')
    assert p.is_visible('.proof-spread.match-typo')
    t.enter('ringSource','reprint')
    chip=p.locator('.proof-qualifier')
    chip.scroll_into_view_if_needed()
    box=chip.bounding_box()
    x,y=box['x']+box['width']/2,box['y']+box['height']/2
    p.mouse.move(x,y);p.mouse.down()
    p.mouse.move(x+66,y,steps=5);p.mouse.up()
    assert p.is_visible('.proof-pair.slipped')
    assert p.locator('.proof-tabs [aria-current=true]').evaluate("""el=>{
        const r=el.getBoundingClientRect();
        return r.top>0&&r.bottom<=dlg.getBoundingClientRect().bottom
    }""")
    t.enter('inqSort','0:reprint')
    t.cmd('close');p.reload()
    assert p.is_visible('.proof-spread.match-number')
    t.enter('fold')
    assert p.is_visible('.proof-pair.slipped')
    assert p.is_visible('[data-act=inqStrip][data-val="1"][aria-current=true]')
    assert p.locator('.inq-sort [aria-pressed=true]').count()==1
    t.enter('inqSort','1:unknown')
    t.enter('inqSort','2:other')
    t.enter('inqCheck')
    assert t.active('fold') and p.evaluate("checkState(S)")


def caption(t):
    p=t.p
    p.evaluate("Object.assign(S.clues,{path:true,fold:true});S.river.flags.returnedPhoto=true")
    for page in ['seek','source','reprint','topic']:
        visit(t,page)
    assert not p.locator('#r-topic .verdict').count(),'不能重复判断失踪'
    t.enter('absence')
    assert t.active('cite') and not p.evaluate('hasRead("migrate")||hasRead("rules")')
    for word in ['lost','last']:
        t.enter('strike',word)
    t.cmd('checkCopy')
    assert '入栏' in p.inner_text('#pencilNote')
    p.reload()
    assert p.locator('.redline [aria-pressed=true]').count()==2
    t.enter('strike','time')
    t.enter('checkCopy')
    assert t.active('inked')
    assert '尚未取得刊登许可，暂隐人物与照片。' in p.inner_text('#r-topic')
    visit(t,'errata')
    visit(t,'topic')
    assert '当事人曾要求撤去照片。' in p.inner_text('#r-topic')
    p.evaluate("flag('consent');refresh()")
    assert '依本人意愿，不再刊登照片与人物描述。' in p.inner_text('#r-topic')
    t.cmd('caption','edit')
    t.route('correction')
    assert p.evaluate("S.story.caption==='edit' && !S.story.heldDraft")
    assert '本人意愿' not in p.inner_text('#paper') and '一位穿黄雨衣' not in p.inner_text('#paper')
    visit(t,'topic')
    t.cmd('revoke')
    assert p.evaluate("S.story.heldDraft && S.clues.inked")
    t.cmd('caption','wait')
    assert p.evaluate("S.story.caption==='wait' && !S.story.heldDraft")


def original(t):
    p=t.p
    assert p.evaluate("typeof Q.titleTimelineDone==='function' && !Q.titleTimelineDone()")
    visit(t,'seek')
    visit(t,'sub')
    t.cmd('original','sub')
    t.evidence('sub','seek')
    assert t.active('sub') and not p.evaluate('Q.titleTimelineDone()')
    t.cmd('inqSkipTime')
    t.route('proof')
    p.drag_and_drop('[data-w="slug:0"]','[data-w="gap:1"]')
    assert '找穿黄雨衣的姑娘' in p.inner_text('.rvType')
    t.cmd('titleTimeline')
    for id in ['sub','source','reprint','seek']:
        t.cmd('inqOrder',id)
    assert not p.evaluate('Q.titleTimelineDone()')
    t.cmd('inqCheck')
    assert p.evaluate('Q.titleTimelineDone()')
    t.route('proof')
    assert '找穿黄雨衣的姑娘' in p.inner_text('.rvType')
    t.click('[data-w="impress"]')
    assert not t.active('proof')
    t.click('[data-w="slug:1"]')
    t.click('[data-w="gap:3"]')
    t.click('[data-w="impress"]')
    assert not t.active('proof')
    t.click('[data-w="gap:1"]')
    p.reload()
    assert '找拍黄雨衣的姑娘' in p.inner_text('.rvType')
    t.click('[data-w="impress"]')
    assert t.active('proof')
    assert '镜头后面的人' in p.inner_text('.rvType')
    assert '找穿黄雨衣的姑娘' not in p.inner_text('.rvType')


def known(t):
    p=t.p
    visit(t,'seek')
    visit(t,'print')
    assert not p.evaluate("S.story.sawFullTitle")
    assert '找拍黄雨衣的姑娘' not in p.inner_text('#paper')
    t.key('details[data-expand=print] > summary','Enter')
    wait_read(p,'S.story.sawFullTitle===true')
    assert '找拍黄雨衣的姑娘' in p.inner_text('#paper')
    t.cmd('original','print')
    assert '找拍黄雨衣的姑娘' in p.inner_text('#inside')
    t.evidence('print','seek')
    t.cmd('inqSkipTime')
    t.route('proof')
    assert not p.evaluate('Q.titleTimelineDone()') and t.active('print')
    assert '找拍黄雨衣的姑娘' in p.inner_text('#paper')
    t.cmd('erase',4)
    t.click('[data-w=impress]')
    assert not t.active('proof')
    t.cmd('erase',1)
    t.click('[data-w=impress]')
    assert t.active('proof')
    assert not p.locator('[data-act=intent]').count()


def steady(t):
    """盲玩回归。原件核对成功后点第一张题签，第二张仍在鼠标记住的位置。"""
    p=t.p
    p.evaluate("S.clues.consent=true;S.river.flags.fullWeb=false")
    visit(t,'seek')
    visit(t,'print')
    t.cmd('original','print')
    t.evidence('print','seek')
    t.cmd('titleTimeline')
    cards=p.locator('.inq-tags button')
    def bounds():
        return cards.evaluate_all("""items=>items.map(el=>{
            const r=el.getBoundingClientRect();return [r.x,r.y,r.width,r.height]
        }).flat()""")
    def pick(key):
        button=p.locator(f'[data-act=inqOrder][data-val="{key}"]')
        button.scroll_into_view_if_needed()
        before=bounds()
        t.cmd('inqOrder',key)
        after=bounds()
        assert len(before)==len(after)==16
        assert max(abs(a-b) for a,b in zip(before,after))<1,(key,before,after)
        assert '找拍黄雨衣的姑娘' not in p.inner_text('#inside')
    for width,height,size in [(1536,864,1),(1280,720,1),(390,844,1),(320,700,1),
                              (390,844,2),(320,700,2),(1536,864,2)]:
        p.set_viewport_size({'width':width,'height':height})
        if p.evaluate("S.size")!=size:
            t.cmd('close')
            p.evaluate("size=>{S.size=size;refresh()}",size)
            t.link('proof')
            t.cmd('titleTimeline')
        pick('print')
        assert p.is_visible('[data-val=print][data-act=inqOrder][aria-pressed=true]')
        t.cmd('inqCheck')
        assert '四个时间' in p.inner_text('#inqFeedback')
        pick('source')
        for id in ['reprint','seek','seek','reprint','source','print']:pick(id)
        assert not p.evaluate('Q.titleTimelineDone()')
        assert p.evaluate("ins.scrollWidth<=ins.clientWidth+1")


def pure(t):
    p=t.p
    assert p.evaluate("QCWorld.classic()")
    visit(t,'seek')
    visit(t,'sub')
    t.enter('original','sub')
    for id in ['seek','sub']:t.enter('inqCard',id)
    t.enter('inqCheck')
    assert t.active('sub') and not p.evaluate('Q.titleTimelineDone()')
    t.enter('titleTimeline')
    for id in ['sub','source','seek','reprint']:t.enter('inqOrder',id)
    t.enter('inqCheck')
    assert not p.evaluate('Q.titleTimelineDone()')
    assert p.locator('.inq-reading [data-go]').count()==4
    t.key('.inq-reading summary','Enter')
    assert p.is_visible('.inq-reading [data-go=migrate-3]')
    for id in ['reprint','seek','reprint','seek']:t.enter('inqOrder',id)
    t.enter('inqCheck')
    t.route('proof')
    assert p.evaluate('Q.titleTimelineDone()')
    assert not p.locator('#paper [data-w^="walk:"]').count()
    t.enter('erase',1)
    t.key('[data-w=impress]','Enter')
    assert p.evaluate("QCWorld.flags().typeMethod==='lift'")
    assert t.active('proof')
    assert p.is_visible('.rvFollow [data-go=relay]')
    assert not p.evaluate("hasRead('copies')")
    assert '剪报桌' in p.inner_text('.rvFollow [data-go=copies]') and '回' not in p.inner_text('.rvFollow [data-go=copies]')
    t.link('copies','.rvFollow ')
    t.cmd('back')
    t.route('proof')
    assert '回' in p.inner_text('.rvFollow [data-go=copies]')
    p.reload()
    assert p.evaluate("Q.titleTimelineDone()&&QCWorld.has('leadType')&&QCWorld.classic()")


if __name__=='__main__':
    with browser_pool():
        for name in sys.argv[1:] or ['first','corner','archive','circle','swipe','press','restore','caption','original','known','pure','steady']:
            touch=name=='swipe'
            with game(390 if touch else 1280,844 if touch else 720,has_touch=touch,is_mobile=touch) as page:
                t=Player(page)
                web(t,full=name=='pure')
                globals()[name](t)
                print('PASS',name,flush=True)
