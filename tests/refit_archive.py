"""档案附页、旧档补记、馆藏去向。核查跨年顺序和读取边界。"""
from play import game, Player

def ticket():
    with game(story=True) as p:
        p.evaluate("QCWorld.web('show')")
        t=Player(p)
        assert p.is_visible('.gate-paper [data-go="seek"]')
        assert p.evaluate('!!S.clues.postNo')
        assert p.evaluate('S.story.postSource')=='show'
        assert "北栈，十六号傍晚，烦请本人联系。" in p.inner_text('.gate-paper')
        assert not p.evaluate('S.river.flags.gate')
        t.link('seek')
        assert p.inner_text('.archive-mark')=='迁站旧档'
        assert "借用" not in p.inner_text('#paper')
        t.click('.archive-mark')
        assert not p.evaluate('S.story.sawTransfer')
        p.reload()
        assert not p.evaluate('S.story.sawTransfer')
        t.click('.archive-supplement > summary')
        p.wait_for_function('S.story.sawTransfer')
        t.cmd('back')
        assert p.inner_text('.archive-mark')=='2017 迁站借题'
        t.cmd('only')
        assert p.locator('.qr-years summary').count()==15
        t.link('missing')
        assert p.is_visible('.error404')
        assert not p.is_visible('.lost-door')
        assert not p.is_visible('#memo #jobTitle')
        t.cmd('back')
        assert p.locator('.qr-years summary').count()==15

def boundaries():
    with game() as p:
        p.evaluate("go('migrate'); go('seek'); S.clues.sub=true; refresh()")
        assert p.inner_text('.archive-mark')=='题名有异'
        assert not p.evaluate('S.story.sawTransfer')
        p.evaluate("deliver('return'); openMail('return')")
        assert p.is_visible('.parcel-response') and not p.evaluate('S.story.returnNote')
        p.click('.mail-archive summary')
        p.wait_for_function('S.story.returnNote')
        p.reload()
        assert p.evaluate('S.story.returnNote')
        p.evaluate("S.clues.camera=true; S.clues.catalog=true; S.clues.sync=true")
        assert p.evaluate('Q.tapeMissing().target')=='terms'
        p.evaluate('S.clues.terms=true')
        assert p.evaluate("Q.tapeMissing()===null")
        p.evaluate("openMail('return')")
        assert p.is_visible('.mail-story [data-go="deck"]')

def printed_source():
    for source in ('source','sub','print'):
        with game(story=True) as p:
            p.evaluate("""id=>{
              S.clues.path=true;S.river.flags.returnedPhoto=true;S.story.questionsOnly=true;
              QCWorld.web(id)
            }""",source)
            t=Player(p)
            t.click('details[data-expand="'+source+'"] > summary')
            p.wait_for_function('S.clues.postNo===true')
            assert p.get_attribute('#rvFact','data-go')==source
            p.reload()
            assert p.get_attribute('#rvFact','data-go')==source and '3716' in p.inner_text('#rvFact')

def hidden_ticket():
    with game(story=True) as p:
        t=Player(p)
        p.evaluate("QCWorld.web('photo');go('show',{geometry:true,fromPier:true})")
        assert not p.is_visible('.gate-stub')
        assert not p.evaluate('!!S.clues.postNo')
        t.click('.gate-notes > summary')
        p.wait_for_function('here().open?.includes("show")')
        # 全文也写着楼号，确实看见原话才可给出楼号。
        assert p.evaluate('!!S.clues.postNo')
    with game(story=True) as p:
        p.evaluate("QCWorld.web('photo');go('show',{geometry:true})")
        assert not p.is_visible('.gate-stub')
        assert not p.evaluate('!!S.clues.postNo')
        Player(p).click('details:has(> .gate-paper) > summary')
        p.wait_for_function('!!S.clues.postNo')
        assert p.is_visible('.gate-stub')

def quote_text():
    with game(story=True) as p:
        p.evaluate("QCWorld.web('quote')")
        t=Player(p)
        assert not p.is_visible('.ticketOriginal blockquote')
        t.click('.ticketOriginal summary')
        assert '/beizhan/today.jpg' in p.inner_text('.ticketOriginal blockquote')
        t.cmd('whole','photo')
        assert p.locator('#r-photo-6 [data-go="seek"]').count()==1
        assert '2008.08.17' in p.locator('#r-photo-6 [data-go="seek"]').inner_text()
        p.evaluate("go('quote',{open:['quoteSource']})")
        assert p.is_visible('.ticketOriginal blockquote')

def notes_in_order():
    with game(story=True) as p:
        p.evaluate("QCWorld.web('topic')")
        assert '失踪' not in p.evaluate("Q.visitorSummary()")
        p.evaluate("go('seek')")
        assert not p.is_visible('[data-act="layWord"]')
        p.evaluate("S.river.flags.returnedPhoto=true;refresh()")
        t=Player(p)
        t.cmd('layWord')
        assert '没有这个词' in p.inner_text('.archive-compare')
        assert p.is_visible('.archive-compare [data-go=source]')
        assert not p.evaluate('S.clues.cite||S.clues.fold')
        p.evaluate("S.clues.proof=true;S.clues.sub=true;S.story.sawTransfer=true;refresh()")
        assert '北栈的黄雨衣姑娘' in p.inner_text('#r-seek h1')
        assert '找拍黄雨衣的姑娘' not in p.inner_text('#r-seek h1')
        assert '找拍黄雨衣的姑娘' in p.inner_text('.archive-correction')
        assert p.is_visible('.archive-correction [data-go=sub]')
        assert p.inner_text('.archive-mark')=='2017 迁站借题'

def first_floor():
    for width,height in ((1366,768),(390,844)):
        with game(width,height,story=True) as p:
            p.evaluate("QCWorld.web('seek')")
            t=Player(p)
            assert p.is_visible('#r-seek [data-act=only]')
            assert p.is_visible('#r-seek .archive-mark')
            assert not p.is_visible('#r-seek .added-links [data-go=relay]')
            assert not p.is_visible('#r-seek > .choices [data-go=rules]')
            assert not p.is_visible('#r-seek [data-go=rules]')
            t.click('#r-seek > .rvBehind summary')
            assert p.is_visible('#r-seek [data-go=rules]')
            assert p.is_visible('#r-seek .added-links [data-go=relay]')
            t.link('rules','#r-seek ')
            t.cmd('back')
            assert p.is_visible('#r-seek [data-go=rules]')
            t.click('#r-seek > .rvBehind summary')
            t.cmd('only')
            t.link('missing','.archive-voice ')
            t.cmd('back')
            assert p.is_visible('#r-seek .archive-voice [data-go=relay]')
            assert p.is_visible('#r-seek .archive-voice [data-go=copies]')
    with game() as p:
        p.evaluate("go('seek')")
        assert p.is_visible('#r-seek > .choices [data-go=rules]')
        assert p.is_visible('#r-seek > .added-links [data-go=relay]')

def side_notes():
    """原楼只有一个首要入口，两只猫的留言不挡住补记。"""
    for width,height in ((1513,1125),(390,844)):
        with game(width,height,story=True) as p:
            t=Player(p)
            for source in ('sub','print'):
                p.evaluate("id=>QCWorld.web(id)",source)
                main='#r-'+source+' '
                assert p.locator(main+'[data-go=seek]:visible').count()==1
                t.click(main+'.rvBehind > summary')
                assert p.is_visible(main+'.rvBehind [data-go=seek]')
                t.click(main+'.rvBehind > summary')
            p.evaluate("go('migrate')")
            assert p.is_visible('.archive-supplement > summary')
            assert not p.is_visible('#r-migrate-1') and not p.is_visible('#r-migrate-2')
            assert not p.evaluate('S.story.sawTransfer')
            t.click('#paper .qr-fold > summary')
            assert p.is_visible('#r-migrate-1 [data-go=sgnThread]')
            assert p.is_visible('#r-migrate-2')
            t.link('sgnThread','#r-migrate-1 ')
            t.cmd('back')
            assert p.is_visible('#r-migrate-2')
            t.click('#paper .qr-fold > summary')
            p.evaluate("go('migrate-1')")
            assert p.is_visible('#r-migrate-1.located')
            assert not p.evaluate('S.story.sawTransfer')
    with game() as p:
        p.evaluate("go('migrate')")
        assert p.is_visible('#r-migrate-1') and p.is_visible('#r-migrate-2')

if __name__=='__main__':
    side_notes()
    first_floor()
    hidden_ticket()
    printed_source()
    quote_text()
    notes_in_order()
    ticket()
    boundaries()
    print('show + 3716 + 404 + letter archive passed')
