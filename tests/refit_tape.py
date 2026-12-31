"""第五幕定向复测。python -B tests/refit_tape.py [用例名 ...]，独立离线 Edge 会话。"""
import sys
from play import browser_pool, game, Player


def enter_page(t, page='deck', clues='', modern=False, size=1, track=None):
    """从指定交接状态开始，每个路径仍用实际按钮、输入框和选带动作。"""
    t.p.evaluate("""({page, clues, modern, size, track})=>{
        if(QCWorld.live())QCWorld.stop();
        S.river.mode=modern?'story':'classic';
        S.river.scene=''; S.river.flags.pc=true;
        S.quiet=true; S.sound.all=true; S.size=size;
        S.clues=Object.fromEntries(clues.map(k=>[k,true]));
        S.mail=S.clues.consent?['return','hello']:['hello']; S.read=S.mail.slice();
        S.track=Object.assign(newState().track,track);
        go(page);
    }""",dict(page=page, clues=clues.split(), modern=modern, size=size, track=track or {}))
    t.route(page)


all_clear = 'catalog consent l62 terms sync'
seam = dict(offset=37, channel='B', markA=5, markB=42, head=10)


def mark(t, lane, at):
    t.p.locator('[data-tape=pos'+lane+']').evaluate("""(e,n)=>{
        e.value=n; e.dispatchEvent(new Event('input',{bubbles:true}));
        e.dispatchEvent(new Event('change',{bubbles:true}))
    }""",at)


def heard(t):
    return (t.p.inner_text('[data-tape=clock]'), t.p.inner_text('[data-tape=timeB]'),
            t.p.inner_text('[data-tape=caption]'))


def wait_preview(p,label='试听结束'):
    p.locator('[data-tape=audition]').filter(has_text=label).wait_for(state='visible',timeout=11000)


def visible_controls(t, first, *items):
    rects=t.p.evaluate("""selectors=>{
        const bounds=paper.getBoundingClientRect(), result=[];
        for (const selector of selectors) {
            const el=paper.querySelector(selector), rect=el?.getBoundingClientRect();
            if(!rect || rect.width < 1 || rect.top<bounds.top-1 || rect.left<bounds.left-1 ||
               rect.bottom>bounds.bottom+1 || rect.right>bounds.right+1)
                result.push([selector, rect?.toJSON(), bounds.toJSON()])
        }
        return result
    }""",[first,*items])
    assert not rects, rects


def no_overflow(t):
    bad=t.p.evaluate("""()=>[paper,...document.querySelectorAll(
        '.qc-deck,.tape-panel,.tape-strip,.tape-cut,.tape-row,.tape-caption,.tape-done,.tape-sources,.rvCarbon,.rvCarbon fieldset,.rvGear,.rvTapeArchive,.rvTapeFolder,.rvTapeHistory,.rvMandate,#inside,#popup'
    )].filter(e=>e.clientWidth && e.scrollWidth>e.clientWidth+2).map(e=>[e.className,e.scrollWidth,e.clientWidth])""")
    assert not bad,bad


def assert_closed(t):
    p=t.p
    assert p.locator('[data-tape=posB]').get_attribute('max')=='47'
    assert not p.is_visible('[data-tape=start]')
    assert not p.evaluate('Q.mayRewind(S) || Q.recoveredCues().length')
    assert not p.evaluate("""()=>['毛豆','看不见路了','哎。','00:49','00:55.5','00:56','51.8','54.8'].some(
        token=>paper.querySelector('.qc-deck').outerHTML.includes(token))""")
    assert not p.evaluate("""()=>['毛豆','你又看不见路了'].some(q=>Q.find(q,{allowed:pageAllowed}).length)""")


def missing_file(t):
    p=t.p
    for absent,go_to in [('terms','terms'),('consent','seek'),('l62','l62'),('catalog','blue'),('sync',None)]:
        enter_page(t,clues=all_clear.replace(absent,'')+' cut',
                   track=dict(seam,tail=True,head=12,saved=dict(start=49,end=56,offset=37)))
        assert_closed(t)
        if go_to:
            assert p.is_visible('.qc-deck [data-go='+go_to+']'),(absent,p.inner_text('.qc-deck'))
        mark(t,'B',56)
        t.enter('reelPeak',1)
        assert_closed(t)
        assert not p.evaluate("S.track.tail || Q.tapeClipAllowed({id:'deck',head:12,offset:37,channel:'B'})")
        assert p.evaluate("Q.tapeClipAllowed({id:'deck',head:5,offset:37,channel:'B'})")
    assert p.evaluate("checkState(S)")


def cut_and_visitor(t):
    p=t.p
    enter_page(t,clues=all_clear,track=seam)
    t.enter('reelEnd')
    assert heard(t)[:2]==('00:10.0','00:47.0')
    assert '毛豆' not in p.inner_text('#paper')
    mark(t,'B',53)
    assert 47<=float(heard(t)[1][3:])<49,heard(t)
    assert '毛豆' not in p.inner_text('#paper')
    for sec,original,line in [('12.0','49.0','毛豆，凳子分两摞。'),('14.8','51.8','你又看不见路了。'),
                              ('17.8','54.8','凳脚'),('18.5','55.5','哎。'),('19.0','56.0','旁人')]:
        t.enter('reelPeak',1)
        a,b,text=heard(t)
        assert (a,b)==('00:'+sec,'00:'+original) and line in text,(a,b,text)
        if original!='49.0': assert '毛豆' not in text
    assert p.is_visible('[data-tape=start]')
    assert p.locator('[data-tape=start]').input_value()==p.locator('[data-tape=end]').input_value()==''
    t.number('start',51.8);t.number('end',56);t.enter('reelSave')
    assert '这句前面' in p.inner_text('.qc-deck') and not t.active('cut')
    t.enter('reelEdge','start')
    assert p.locator('[data-tape=end]').input_value()=='56'
    t.number('start',49)
    t.number('end',54.8);t.enter('reelSave')
    assert '凳脚后面还有一点动静' in p.inner_text('.qc-deck') and not t.active('cut')
    t.enter('reelEdge','end')
    assert p.locator('[data-tape=start]').input_value()=='49'
    t.number('end',55.5);t.enter('reelSave')
    assert '再听半秒' in p.inner_text('.qc-deck') and not t.active('cut')
    t.number('end',56.1);t.enter('reelSave')
    assert '旁人' in p.inner_text('[data-tape=feedback]') and not t.active('cut')
    t.number('end',56);t.enter('reelSave')
    assert t.active('cut')
    assert p.evaluate("Q.mayRewind(S)&&Q.recoveredCues().map(c=>c[0]).join(',')==='49,51.8,54.8,55.5'")
    assert p.evaluate("S.track.saved.start===49 && S.track.saved.end===56 && S.track.saved.offset===37")
    assert '七楼' in p.inner_text('[data-tape=done]') and '凳脚印' not in p.inner_text('[data-tape=done]')
    # 纯网页只核过私人委托。先回昨天的投稿，核完照片与转载关系再落到晚报原文。
    assert p.evaluate("!S.shot&&!S.clues.path&&QCWorld.classic()")
    assert '看投稿' in p.inner_text('[data-tape=done] [data-go=camera]')
    assert not p.is_visible('[data-tape=done] [data-go=release]')
    t.link('camera','[data-tape=done] ');t.route('camera')
    assert not p.evaluate('S.story.public||S.story.envelope||S.ending')
    t.cmd('back');t.route('deck')
    p.evaluate("Object.assign(S.clues,{path:true,fold:true});S.river.flags.returnedPhoto=true;go('seek');go('deck')")
    assert p.evaluate("publicLead()==='assess'&&!correctionReady()&&checkState(S)")
    assert p.is_visible('[data-tape=done] [data-go=topic]') and not p.is_visible('[data-tape=done] [data-go=release]')
    t.link('topic','[data-tape=done] ');t.route('topic');t.cmd('back');t.route('deck')
    p.reload()
    assert p.is_visible('[data-tape=done]')
    p.evaluate("S.tasks.stl={seen:3,count:8};refresh()")
    assert p.locator('.tape-print i').count()==2 and '两组凳脚印' in p.inner_text('[data-tape=done]')
    t.url('nav.qc/correction');t.cmd('guestSearch');t.url('fm.qc/deck')
    assert_closed(t)
    assert not p.locator('[data-act=reelClip],[data-w=listenDesk]').count()
    assert not p.locator('.tape-print').count()


def check_cut_choice(p):
    assert p.inner_text('[data-act=reelSave]')=='确认选段'
    assert '交班时再定' in p.inner_text('.tape-actions')
    assert p.is_visible('#cutDelivery') and p.get_attribute('[data-act=reelSave]','aria-describedby')=='cutDelivery'
    assert p.evaluate('!S.story.envelope&&!S.ending&&!S.clues.cut')


def direct_range(t):
    """只推过黑场就输秒数，不能从错因或回执提前读到后半句。"""
    p=t.p
    enter_page(t,clues=all_clear,track=seam)
    t.key('[data-tape=posB]','ArrowRight')
    assert heard(t)[1]=='00:47.1'
    t.number('start',49)
    for end in (54.8,55.5,55.9,56.1):
        t.number('end',end);t.enter('reelSave')
        text=p.inner_text('.qc-deck')
        assert not any(word in text for word in ['毛豆','看不见路','凳脚','回应','哎。','近处的姑娘','女儿','旁人']),text
        if end<56:assert '一点动静' in text
        assert not t.active('cut') and p.evaluate("S.track.start===49")
    t.number('end',56);t.enter('reelSave')
    assert p.evaluate("!S.clues.cut && !S.track.saved && !Q.mayRewind(S) && !S.mail.includes('slice')")
    assert '毛豆' in heard(t)[2] and '试听' in p.inner_text('[data-tape=audition]')
    assert '哎。' not in p.inner_text('.qc-deck')
    t.enter('reelPeak',1)
    assert '看不见路' in heard(t)[2]
    p.reload()
    assert p.evaluate("S.track.start===49 && S.track.end===56 && !S.clues.cut")
    t.enter('reelPeak',1)
    assert '凳脚' in heard(t)[2]
    t.number('end',54.8);t.enter('reelSave')
    assert '凳脚后面还有一点动静' in p.inner_text('[data-tape=feedback]')
    assert '回应' not in p.inner_text('.qc-deck') and '哎。' not in p.inner_text('.qc-deck')
    t.number('end',56)
    t.enter('reelPeak',1)
    assert '哎。' in heard(t)[2] and not t.active('cut')
    check_cut_choice(p)
    t.enter('reelSave')
    assert p.evaluate("Q.mayRewind(S) && S.mail.includes('slice') && checkState(S)")
    assert p.evaluate('!S.story.envelope&&!S.ending')
    receipt=p.inner_text('[data-tape=done]')
    assert all(line in receipt for line in ('只交本人','原带留馆','母亲　「毛豆，凳子分两摞。你又看不见路了。」','近处的姑娘　「哎。」')),receipt


def incomplete_edges(t):
    p = t.p
    enter_page(t, clues=all_clear, track=seam, modern=True)
    t.enter('reelPeak', 1)
    t.number('start', 49)
    for moment in (49, 51.8, 54.8, 55.5):
        mark(t, 'B', moment)
    assert p.evaluate('(S.river.flags.tapeHeard & 15) === 15 && !S.track.end')
    assert '核对选段' in p.inner_text('[data-act=reelSave]'), '没落终点即提示封存'
    t.enter('reelSave')
    assert '还差终点' in p.inner_text('[data-tape=feedback]')
    for end in (54.8,55.5,56.1):
        t.number('end', end)
        assert p.inner_text('[data-act=reelSave]')=='核对选段', '剪口尚有缺失或越界时不能声称已能封存'
    t.number('end', 56)
    check_cut_choice(p)
    t.number('start', 57)
    assert '核对选段' in p.inner_text('[data-act=reelSave]')
    t.number('start', 49)
    t.enter('reelSave')
    assert p.evaluate('Q.mayRewind(S) && checkState(S)')


def skip_middle(t):
    """点到末尾只算听到那一声。试听能补足前面的字幕，结束后等本人确认。"""
    p=t.p
    enter_page(t,clues=all_clear,track=seam,modern=True)
    t.enter('reelPeak',1)
    mark(t,'B',55.5)
    assert '哎。' in heard(t)[2]
    t.number('start',49);t.number('end',56);t.enter('reelSave')
    assert not t.active('cut') and not p.is_visible('[data-tape=done]')
    wait_preview(p)
    assert '哎。' in heard(t)[2] and '旁人' not in p.inner_text('.qc-deck')
    check_cut_choice(p)
    assert not t.active('cut') and not p.evaluate("Q.recoveredCues().length")
    t.enter('reelSave')
    assert t.active('cut') and p.evaluate("Q.mayRewind(S)")


def archives(t):
    p=t.p
    for mode in (False,True):
        enter_page(t,'register',modern=mode)
        assert '退信' not in p.inner_text('#r-register')
        assert not p.locator('[data-year-slide="2010"]').count()
        assert '报刊' in p.locator('.rvTapeCabinet button').first.inner_text()
        t.enter('category','noise');t.link('blue')
        assert '2009' not in p.inner_text('.rvTapeHistory')
        assert '2010' in p.inner_text('.rvTapeHistory') and '2023' in p.inner_text('.rvTapeHistory')
        t.enter('optCheck')
        assert not t.active('catalog')
        for k in ('reel:1','index:0','fileTape'):
            t.key('#inside [data-w="'+k+'"]','Enter')
        assert '填单' in p.inner_text('.rvPictureMsg') and not t.active('catalog')
        assert p.is_visible('[data-w="reel:1"][aria-pressed=true]')
        for k in ('index:2','reel:2','fileTape'):
            t.key('#inside [data-w="'+k+'"]','Enter')
        assert '后窗' in p.inner_text('.rvPictureMsg') and not t.active('catalog')
        assert p.is_visible('[data-w="index:2"][aria-pressed=true]')
        t.cmd('close');p.reload();t.enter('optCheck')
        assert p.is_visible('[data-w="index:2"][aria-pressed=true]')
        t.key('#inside [data-w="reel:1"]','Enter');t.key('#inside [data-w=fileTape]','Enter')
        assert t.active('catalog') and not t.active('terms')
        t.cmd('close')
        p.evaluate("go('guest-lost',{all:true})")
        assert p.is_visible('#r-guest-lost') and p.evaluate("S.story.returnNote")
        p.evaluate("go('blue')")
        assert '退信' in p.inner_text('.rvTapeHistory')
        t.link('terms')
        assert '按此范围核听' in p.inner_text('#paper')
        t.enter('agree')
        assert t.active('terms') and not p.is_visible('[data-act=agree]')
        p.reload()
        assert t.active('terms') and not p.is_visible('[data-act=agree]')
        p.evaluate('S.story.returnNote=false;S.river.flags={};S.visited=[];S.clues={}')


def filing(t):
    p=t.p
    for mode in (False,True):
        enter_page(t,'blue',modern=mode)
        for query in ('蓝单 26','室内杂声','后窗'):
            assert p.evaluate("q=>Q.find(q,{allowed:pageAllowed}).some(h=>h.r.id==='blue')",query),query
        t.enter('optCheck')
        dialog=p.locator('#popup')
        top=dialog.bounding_box()['y']
        for k in ('index:2','reel:2','fileTape','reel:1','fileTape'):
            t.key('#inside [data-w="'+k+'"]','Enter')
            assert abs(dialog.bounding_box()['y']-top)<2,(k,top,dialog.bounding_box())
        assert p.is_visible('#inside [data-act=agree]') and not t.active('terms')
        t.enter('agree')
        assert abs(dialog.bounding_box()['y']-top)<2
        assert t.active('terms') and p.is_visible('#inside [data-go=deck]')
        t.link('deck')
        t.route('deck')
        assert t.active('catalog') and not t.active('sync')
        p.evaluate('S.river.flags={};S.visited=[];S.clues={}')


def timeline(t):
    p=t.p
    def records(*years):
        p.evaluate("go('guest-blue',{all:true})")
        shown=p.locator('#r-guest-blue [data-year-slide]').evaluate_all('els=>els.map(e=>Number(e.dataset.yearSlide))')
        assert shown==list(years),shown
        if 2009 not in years:assert '退信' not in p.inner_text('#r-guest-blue')
    records()
    p.evaluate("go('guest-9',{all:true})")
    records(2023)
    assert '数字化' not in p.inner_text('#r-guest-blue .rvTapeHistory')
    t.link('guest-lost','#r-guest-blue ')
    assert p.evaluate("S.story.returnNote")
    records(2009,2023)
    p.evaluate("go('guest-8',{all:true})")
    records(2009,2010,2023)
    assert not p.locator('#r-guest-blue .rvTapeHistory .qr-link-year').count()
    p.reload()
    assert '2010' in p.inner_text('#r-guest-blue .rvTapeHistory')
    t.link('blue','#r-guest-blue ')
    assert '数字化' in p.inner_text('.rvTapeHistory')
    assert not t.active('catalog')


def neutral_links(t):
    p=t.p
    for page in ('spnParcel','drfFrame','hutnine','huthalf'):
        enter_page(t,page)
        links=p.locator('#paper [data-go=guest-lost]')
        assert links.count(),page
        assert all('退回' not in s and '退信' not in s and '封面' not in s for s in links.all_text_contents()),page
        assert not p.evaluate('S.story.returnNote')
    enter_page(t,'guest')
    assert '退回' not in p.inner_text('#r-guest-lost [data-go=drfFrame]')
    assert not p.evaluate("Q.find('退回的留言',{allowed:pageAllowed}).some(h=>h.r.id==='drfFrame')")
    assert not p.evaluate('S.story.returnNote')
    enter_page(t,'spnParcel')
    t.link('guest-lost')
    assert p.evaluate('S.story.returnNote')
    t.url('archive.qc/blue')
    assert '一封退信' in p.inner_text('.rvTapeHistory')


def read_reply(t):
    p=t.p
    for modern,full,size in [(False,True,1),(True,False,1),(True,True,2),(False,False,2)]:
        p.evaluate('full=>{S.river.flags.fullWeb=full;S.story.returnNote=false}',full)
        enter_page(t,'guest',modern=modern,size=size)
        p.evaluate('paper.scrollTop=16')
        p.wait_for_timeout(100)
        assert not p.evaluate('S.story.returnNote')
        assert not p.locator('[data-year-slide="2009"]').count()
        if not full:
            t.key('.qr-talk>summary','Enter')
            assert not p.evaluate('S.story.returnNote')
        reply=p.locator('#r-guest-lost .quote-text')
        reply.evaluate("el=>el.scrollIntoView({block:'center'})")
        p.locator('#r-guest-blue [data-year-slide="2009"]').wait_for(state='attached')
        assert p.evaluate("S.story.returnNote")
        visible_controls(t,'#r-guest-lost .quote-text')
        p.reload()
        assert p.evaluate("S.story.returnNote")
    p.evaluate("S.story.returnNote=false;S.guest=true;go('guest',{all:true})")
    p.locator('#r-guest-lost .quote-text').evaluate("el=>el.scrollIntoView({block:'center'})")
    p.wait_for_timeout(100)
    assert not p.evaluate('S.story.returnNote')


def clip_reply(t):
    p=t.p
    enter_page(t,'guest')
    if p.locator('.qr-talk:not([open])').count():t.key('.qr-talk>summary','Enter')
    assert not p.evaluate('S.story.returnNote')
    # 摘录动作本身也算见过原文，即使还没有收到滚动事件。
    p.locator('#r-guest-lost [data-act=clip]').evaluate('button=>button.click()')
    assert p.evaluate("S.clips.some(c=>c.id==='guest-lost') && S.story.returnNote")
    p.evaluate("delete S.story.returnNote;go('register')")
    assert p.evaluate('S.story.returnNote') and '一封退信' in p.inner_text('.rvTapeHistory')
    p.evaluate("S.clips=[];delete S.story.returnNote;deliver('return');openMail('return')")
    assert not p.evaluate('S.story.returnNote')
    p.click('.mail-archive summary')
    t.cmd('close');t.url('archive.qc/blue')
    assert p.evaluate('S.story.returnNote') and '一封退信' in p.inner_text('.rvTapeHistory')


def note_in_place(t):
    p=t.p
    for page in ('blue','register','guest-blue'):
        p.evaluate("""id=>{
            S.story.returnNote=false;deliver('return');go(id,{all:true});openMail('return')
        }""",page)
        row=p.locator('#paper [data-year-slide="2009"]')
        assert not p.evaluate('S.story.returnNote') and not row.count()
        p.click('.mail-archive summary')
        t.cmd('close')
        row.wait_for(state='attached')
        assert row.count()==1 and '一封退信' in row.inner_text() and p.evaluate('S.story.returnNote')
        assert not p.locator('.rvTapeMemo .added-links [data-go=guest-lost]').count()
        assert p.locator('#paper [data-year-slide]').first.get_attribute('data-year-slide')=='2009'


def hall_reel(t):
    p=t.p
    enter_page(t,'blue')
    assert p.evaluate("R['guest-2'].text.includes('礼堂的没录')&&R['huttower-6'].at.startsWith('2021-08-21')")
    t.enter('optCheck')
    t.world('reel:2')
    text=p.inner_text('.rvPictureMsg')
    singer=p.evaluate("R['huttower-6'].author")
    assert all(part in text for part in ('2021.08.21','车铃合唱团','「'+singer+'」','2023.08.17','补')),text
    t.world('index:2');t.world('fileTape')
    text=p.inner_text('.rvPictureMsg')
    assert '后窗' in text and '2021' in text and not t.active('catalog'),text
    assert p.is_visible('[data-w="index:2"][aria-pressed=true]')
    t.world('reel:1');t.world('fileTape')
    assert t.active('catalog') and not t.active('terms')


def seam_path(t):
    p=t.p
    enter_page(t,clues='l62 terms catalog sync',track=dict(seam,head=5))
    p.evaluate("S.mail.unshift('return');refresh()")
    t.link('mailbox','.qc-deck ')
    t.cmd('mail','return')
    assert t.active('consent') and '回到成片断点' in p.inner_text('#inside')
    t.link('deck')
    assert heard(t)[:2]==('00:10.0','00:47.0'),heard(t)
    assert '乙卷继续' in heard(t)[2] and '毛豆' not in p.inner_text('#paper')
    t.enter('reelPlay')
    assert heard(t)[1]=='00:47.0' and p.evaluate("document.activeElement.dataset.tape==='next'")
    t.enter('reelLane','A')
    t.enter('reelPeak',1)
    before=heard(t)
    assert before[1]=='00:49.0' and '毛豆' in before[2],before
    t.enter('reelLane','A')
    assert heard(t)[:2]==before[:2] and '结束' in heard(t)[2]
    t.enter('reelClip')
    assert p.evaluate("S.clips[0].head===10 && S.clips[0].channel==='A'")
    t.enter('reelLane','B')
    assert heard(t)==before
    t.number('start',49);t.number('end',54.8)
    t.enter('reelAudition')
    wait_preview(p,'未剪入')
    wait_preview(p)
    assert '哎。' in heard(t)[2] and '凳脚后面还有一点动静' in p.inner_text('[data-tape=feedback]')
    assert p.evaluate("S.track.start===49 && S.track.end===54.8 && !S.clues.cut")


def public_reel(t):
    p=t.p
    enter_page(t)
    t.key('[data-tape=posA]','End')
    assert '结束' in heard(t)[2] and '广播' not in p.evaluate('Q.publicClip.caption(7)')
    for source in ['guest-blue','retire']:
        assert p.is_visible('.qc-deck [data-go='+source+']'),p.inner_text('.qc-deck')
    assert_closed(t)


def deck_links(t):
    p=t.p
    for mode in (False,True):
        for full in (False,True):
            p.evaluate("full=>S.river.flags.fullWeb=full",full)
            enter_page(t,modern=mode)
            def count(id):
                return p.locator('#r-deck [data-go="'+id+'"]:visible').count()
            if not full:
                assert not any(count(k) for k in ('blue','terms','show','guest-blue'))
                t.key('[data-tape=access] summary','Space')
                t.key('.tape-origin summary','Enter')
            for id in ('blue','terms'):
                assert count(id)==(2 if full else 1),(mode,full,id,count(id))
                assert p.is_visible('[data-tape=access] [data-go='+id+']')
            assert count('show')==count('guest-blue')==1
            t.key('[data-tape=posA]','End')
            assert count('guest-blue')==(2 if full else 1)
            t.key('[data-tape=posA]','Home')
            assert count('guest-blue')==1
            enter_page(t,modern=mode,clues=all_clear,track=seam)
            if not full:
                assert not p.is_visible('[data-tape=access]')
                t.key('.tape-origin summary','Enter')
            assert all(count(id)==1 for id in ('blue','terms','show','guest-blue'))


def receipt_focus(t):
    """回执首键是自选的私人重听。到发稿台不用先播一遍。"""
    p=t.p
    for mode,width,height,size in [(True,1280,720,1),(False,1366,768,1),(False,390,844,2),(True,390,844,2)]:
        p.set_viewport_size(dict(width=width,height=height))
        p.evaluate("S.story.caption='wait';S.river.flags.fullWeb=false")
        enter_page(t,modern=mode,size=size,clues=all_clear+' path fold cite proof number',track=seam)
        for _ in range(4):t.enter('reelPeak',1)
        t.number('start',49);t.number('end',56)
        seal=p.locator('[data-act=reelSave]')
        if width>1000:
            # 按住封存的回车不能顺便触发刚取得焦点的私人重听。
            seal.focus()
            p.keyboard.down('Enter');p.keyboard.down('Enter');p.keyboard.up('Enter')
        else:seal.tap()
        replay='[data-w=listenDesk]' if mode else '[data-act=reelReplay]'
        assert t.active('cut') and p.evaluate("!QCWorld.live() && here().id==='deck' && !S.ending")
        assert p.locator('[data-tape=done] button').first.evaluate('el=>el===document.activeElement')
        assert p.is_visible('[data-tape=done] '+replay+'.primary:focus')
        assert '在后窗重听' in p.inner_text(replay) and '私人校对席' in p.inner_text('[data-tape=done]')
        visible_controls(t,replay,'[data-tape=done] [data-go=release]')
        if size==1:visible_controls(t,'.tape-slip')
        no_overflow(t)
        assert heard(t)[1]=='00:55.5' and not p.inner_text('[data-tape=audition]')
        if width>1000:
            p.keyboard.press('Enter')
            if mode:
                assert p.evaluate("S.river.scene==='windowTape'") and '毛豆' in p.inner_text('#rvStory')
                p.keyboard.press('Escape')
                t.route('deck')
            else:
                assert '毛豆' in heard(t)[2]
                t.enter('reelPlay')
        t.link('release','[data-tape=done] ')
        t.route('release')
        assert p.evaluate('Q.mayRewind(S) && !S.ending')


def concise_archive(t):
    p=t.p
    enter_page(t,'guest')
    p.evaluate("deliver('return');openMail('return')")
    p.click('.mail-archive summary')
    assert all(word in p.inner_text('.mail-archive') for word in ['九号窗','封面','私下联系'])
    t.cmd('close')
    for page in ('guest-blue','register','blue'):
        p.evaluate("id=>go(id,{all:true})",page)
        log=p.locator('#paper .rvTapeHistory').first
        assert '一封退信' in log.inner_text()
        assert '只剩封面' not in log.inner_text() and '两人后来' not in log.inner_text()
        assert log.locator('[data-year-slide="2009"] [data-go=guest-lost]').count()==1
        if page=='blue':
            assert '室内杂声' in log.inner_text() and '数字化' in log.inner_text()
            assert log.locator('[data-year-slide] [data-go]').count()==3
            visible_controls(t,'[data-act=optCheck]','.rvTapeBack [data-go=terms]')
    t.enter('optCheck')
    labels=p.locator('.rvTapeCompare [data-w^="reel:"]').all_inner_texts()
    assert len(labels)==3 and all('后窗' not in v for v in labels),labels
    assert '木窗扣' in labels[1] and '栏杆' in labels[0]
    assert '26' in p.inner_text('#popup')
    t.world('reel:1')
    assert '船钟' in p.inner_text('.rvPictureMsg')
    t.world('index:0');t.world('fileTape')
    assert '填单' in p.inner_text('.rvPictureMsg') and not t.active('catalog')
    t.world('index:2');t.world('fileTape')
    assert t.active('catalog') and '乙后窗' in p.inner_text('.rvTapeMatch')


def cabinet(t):
    from river import scene, spot, tap
    p=t.p
    p.evaluate('S.river.flags.fullWeb=false')
    enter_page(t,'register',modern=True)
    tap(p,'walk:archive');scene(p,'archive')
    spot(p,'case');tap(p,'bin:noise');tap(p,'bin:paper')
    tap(p,'page:register')
    assert '2010' in p.inner_text('.rvTapeHistory') and not t.active('catalog')
    # 单独从电台入口复查，刚才翻过又放下的存根仍可直接打开。
    p.evaluate("QCWorld.enter('studio')")
    scene(p,'studio');spot(p,'deck')
    tap(p,'page:blue');t.route('blue')
    t.cmd('optCheck')
    for key in ('reel:1','index:2','fileTape'):tap(p,key)
    t.enter('agree')
    tap(p,'walk:studio');scene(p,'studio')
    spot(p,'deck');tap(p,'page:deck');t.route('deck')
    assert t.active('catalog') and t.active('terms') and not t.active('consent')
    assert_closed(t)


def old_clip(t):
    p=t.p
    enter_page(t,clues=all_clear,track=seam)
    t.enter('reelPeak',1);t.enter('reelClip')
    assert p.evaluate("S.clips[0].quote.includes('毛豆')")
    p.evaluate('delete S.clues.terms;persist()')
    p.reload();assert_closed(t)
    t.cmd('folder',area='#status ')
    card=p.locator('.scrap').first
    assert '毛豆' not in card.inner_text() and '49.0' not in card.inner_text()
    assert not card.locator('[data-act=origin]').count()
    t.link('deck','.scrap ');assert_closed(t)
    t.link('terms','.qc-deck ');t.enter('agree')
    t.cmd('folder',area='#status ');t.cmd('origin',0)
    assert '毛豆' in heard(t)[2],heard(t)


def replay(t):
    p=t.p
    for mode in (False,True):
        enter_page(t,clues='catalog consent camera sync cut',track=seam,modern=mode)
        assert p.evaluate("""()=>{
            const old=structuredClone(S);
            delete old.river.flags.preferences;
            old.river.scene='windowTape';
            const restored=unpack(JSON.stringify(old));
            return restored.clues.cut && !restored.clues.terms && !Q.mayRewind(restored) &&
                !restored.river.scene && restored.tabs[restored.active].stack[restored.tabs[restored.active].at].id==='deck';
        }""")
        assert_closed(t)
        t.link('terms','.qc-deck ');t.enter('agree');t.link('deck')
        assert p.evaluate("Q.mayRewind(S) && Q.recoveredCues().length===4")
        assert p.evaluate('!S.track.saved') and '此前已核' in p.inner_text('[data-tape=done]')
        assert p.locator('[data-tape=segment]').evaluate("""el=>
            Math.abs(parseFloat(el.style.left)-1200/23)<.01&&Math.abs(parseFloat(el.style.width)-700/23)<.01""")
        assert p.evaluate("""()=>{
            const data=structuredClone(S);
            for(const k of ['start','end','offset']){
                data.track.saved={start:49,end:56,offset:37};
                data.track.saved[k]+=.1;
                if(Q.mayRewind(data))return false
            }
            return true
        }""")
        if mode:
            t.key('[data-w=listenDesk]','Enter')
            assert '毛豆' in p.inner_text('#rvStory')
            for word in ('看不见路','凳脚','哎。'):
                t.key('#rvStory [data-w=tapeNext]','Enter')
                assert word in p.inner_text('#rvStory') and '旁人' not in p.inner_text('#rvStory')
            p.keyboard.press('Escape')
            t.route('deck')
        else:
            t.enter('reelReplay')
            assert '毛豆' in heard(t)[2]
            assert '选段外' not in p.inner_text('[data-tape=audition]')
            wait_preview(p)
            assert '哎。' in heard(t)[2] and '旁人' not in heard(t)[2]
        assert p.evaluate('checkState(S)')


def bell_window(t):
    """第一声的字幕还没过去时按标记，不能反说听到第二声。"""
    p=t.p
    p.set_viewport_size(dict(width=390,height=844))
    enter_page(t,modern=True)
    for lane,beat in [('A',5),('B',42)]:
        mark(t,lane,beat+.5)
        assert '第一下' in heard(t)[2]
        p.locator('[data-tape=mark'+lane+']').tap()
        assert p.evaluate('lane=>S.track["mark"+lane]',lane)==beat, (heard(t),p.inner_text('[data-tape=feedback]'))
        assert not p.inner_text('[data-tape=feedback]')
        # 逐格走到第二声前最后一格，鼠标吸附不应影响键盘微调。
        for _ in range(7):
            t.key('[data-tape=pos'+lane+']','ArrowRight')
        assert '第一下' in heard(t)[2]
        prior=p.evaluate('S.track.markA')
        t.enter('reelMark',lane)
        assert not p.evaluate('lane=>S.track["mark"+lane]',lane)
        if lane=='B':assert p.evaluate('S.track.markA')==prior
        t.enter('reelMark',lane)
        assert p.evaluate('S.track.head')==beat
    t.number('offset',37)
    t.enter('reelSync')
    assert t.active('sync') and p.evaluate('S.track.offset===37 && checkState(S)')
    assert_closed(t)


def bell_miss(t):
    p=t.p
    for w,h,size in [(390,844,1),(320,675,2),(1280,720,1)]:
        p.set_viewport_size(dict(width=w,height=h))
        enter_page(t,modern=True,size=size)
        for lane,beat in [('A',5),('B',42)]:
            marker='[data-tape=mark'+lane+']'
            mark(t,lane,beat+.8)
            assert '第二下' in heard(t)[2]
            p.locator(marker).evaluate("el=>el.scrollIntoView({block:'center'})")
            p.locator(marker).tap()
            assert not p.evaluate('lane=>S.track["mark"+lane]',lane)
            assert '第二下' in p.inner_text('[data-tape=feedback]')
            visible_controls(t,marker,'[data-tape=feedback]')
            no_overflow(t)
            mark(t,lane,beat-1)
            assert not p.inner_text('[data-tape=feedback]')
            t.enter('reelMark',lane)
            assert not p.evaluate('lane=>S.track["mark"+lane]',lane)
            assert '第二下' not in p.inner_text('[data-tape=feedback]')
            mark(t,lane,beat)
            t.enter('reelMark',lane)
        t.number('offset',36)
        t.enter('reelSync')
        assert '晚' in p.inner_text('.qc-deck > [data-tape=feedback]')
        assert not t.active('sync')


def keyboard(t):
    p=t.p
    enter_page(t,clues='l62 catalog consent',modern=True)
    mark(t,'A',4.9)
    assert '第一下' in heard(t)[2],heard(t)
    t.key('[data-tape=posA]','ArrowLeft')
    assert heard(t)[0]=='00:04.9',heard(t)
    t.enter('reelMark','A')
    t.enter('reelLane','B')
    for _ in range(8):
        if '第一下' in heard(t)[2]:break
        t.enter('reelPeak',1)
    t.enter('reelMark','B')
    for sec,word in [(36,'晚'),(38,'早')]:
        t.number('offset',sec);t.enter('reelSync')
        assert not t.active('sync') and word in p.inner_text('[data-tape=feedback]')
        assert p.locator('[data-tape=offset]').input_value()==str(sec)
    t.number('offset',36.5);t.enter('reelSync')
    assert t.active('sync') and p.evaluate("S.track.offset===37")
    assert p.evaluate("document.activeElement.dataset.act")== 'reelEnd'
    p.keyboard.press('Enter')
    assert heard(t)[:2]==('00:10.0','00:47.0')
    assert_closed(t)
    t.link('terms','.qc-deck ');t.enter('agree');t.link('deck')
    assert heard(t)[:2]==('00:10.0','00:47.0')
    t.key('[data-tape=posB]','ArrowRight')
    assert heard(t)[1]=='00:47.1'
    t.enter('reelPeak',1)
    assert '毛豆' in heard(t)[2]
    t.enter('reelTake','start')
    for _ in range(4):t.enter('reelPeak',1)
    t.enter('reelTake','end')
    p.reload()
    assert p.evaluate("S.track.start===49 && S.track.end===56 && !S.clues.cut")
    t.enter('reelAudition')
    wait_preview(p)
    assert '哎。' in heard(t)[2] and '旁人' not in heard(t)[2]
    assert '未选入' in p.inner_text('[data-tape=feedback]')
    t.enter('reelClip')
    assert '哎。' in p.evaluate("S.clips[0].quote")


def layout(t):
    p=t.p
    together=['[data-tape='+k+']' for k in ['waveA','waveB','clock','timeB','caption','play']]
    for mode,full in ((False,False),(False,True),(True,False),(True,True)):
        p.evaluate("full=>S.river.flags.fullWeb=full",full)
        for w,h in [(1280,720),(1366,768)]:
            p.set_viewport_size({'width':w,'height':h})
            enter_page(t,modern=mode)
            assert p.evaluate('[QCWorld.modern(),Q.compactReading()]')==[mode,not full]
            if not full:
                visible_controls(t,*together,'[data-tape=manual]>summary')
                assert not p.is_visible('[data-tape=offset]')
                t.key('[data-tape=manual]>summary','Enter')
            visible_controls(t,*together,'[data-tape=shift]','[data-tape=offset]','[data-act=reelSync]')
            enter_page(t,modern=mode,clues=all_clear,track=seam)
            t.enter('reelEnd')
            hatch=p.locator('[data-tape=beyondB]').bounding_box()
            p.mouse.click(hatch['x']+hatch['width']/2,hatch['y']+hatch['height']/2)
            assert heard(t)[1]=='00:47.1',heard(t)
            t.enter('reelPeak',1)
            visible_controls(t,*together,'[data-tape=start]','[data-tape=end]','[data-act=reelAudition]','[data-act=reelSave]')


def touch(t):
    p=t.p
    p.evaluate("go('guest-lost',{all:true})")
    assert p.evaluate('S.story.returnNote')
    for w,h,scale in [(1280,720,2),(390,844,1),(390,844,2)]:
        p.set_viewport_size(dict(width=w,height=h))
        for mode in (False,True):
            for page in ['register','blue','terms','deck']:
                enter_page(t,page,modern=mode,size=scale)
                no_overflow(t)
                if page=='blue':
                    t.p.locator('[data-act=optCheck]').tap()
                    for k in ('reel:2','reel:1','index:2','fileTape'):
                        p.locator('#inside [data-w="'+k+'"]').tap()
                        no_overflow(t)
                    assert t.active('catalog')
                    t.cmd('close')
            enter_page(t,modern=mode,clues=all_clear,track=seam,size=scale)
            p.locator('[data-act=reelEnd]').tap()
            for _ in range(5):
                p.locator('[data-act=reelPeak][data-val="1"]').tap()
                visible_controls(t,'[data-tape=caption]','[data-tape=next]')
                no_overflow(t)
            assert '旁人' in heard(t)[2],heard(t)
    # 窄屏大字时按钮和字幕放不下一屏，试听和重听边缘也应把播放中的那行带回来。
    for key in ('reelAudition','reelEdge','reelSave'):
        enter_page(t,clues=all_clear,track=seam,size=2,modern=True)
        t.key('[data-tape=posB]','ArrowRight')
        t.number('start',49);t.number('end',56)
        if key=='reelSave':
            p.evaluate("delete S.river.flags.tapeHeard;refresh()")
        p.locator('[data-act='+key+']').first.tap()
        visible_controls(t,'[data-tape=caption]','[data-tape=play]','[data-tape=next]')
        assert p.evaluate('S.track.start===49 && S.track.end===56 && !S.clues.cut')
        t.enter('reelPlay')


if __name__=='__main__':
    with browser_pool():
        for case in (missing_file,cut_and_visitor,direct_range,incomplete_edges,skip_middle,archives,filing,timeline,neutral_links,read_reply,clip_reply,note_in_place,hall_reel,
                     cabinet,public_reel,deck_links,receipt_focus,concise_archive,seam_path,old_clip,replay,bell_window,bell_miss,keyboard,layout,touch):
            if len(sys.argv)>1 and case.__name__ not in sys.argv:continue
            with game(1280,720,has_touch=case in (receipt_focus,bell_window,bell_miss,touch)) as page:
                case(Player(page))
            print(case.__name__,'ok',flush=True)
