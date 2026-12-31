"""离开再续、能先试读、纸夹留痕、剪口与键盘。每条独立开档。"""
import sys
from play import game, browser_pool, Player
from round14_papers import desk
from round14_listen import make
from refit_tape import enter_page, wait_preview, visible_controls
from refit_ending import empty, old_copy
from dawn_inquiry import visit
from reading_workbench import edge,captions


def resume(p):
    t=desk(p)
    p.evaluate("S.clues.path=true;S.river.flags.returnedPhoto=true;go('seek');go('copies')")
    for key in ['source','reprint']:
        t.cmd('readCutting',key)
        t.cmd('close')
    t.key('.proof-scrap .paper-line','Enter')
    assert p.is_visible('.proof-words') and not t.active('fold')
    t.cmd('inqSlide')
    t.cmd('inqSort','0:reprint')
    t.cmd('close')
    for where in ('#paper','#prompt'):
        assert '1/3' in p.inner_text(where).replace(' ','') and '售票屏幕' in p.inner_text(where)
    assert '已夹两张' not in p.inner_text('.proof-desk')
    assert p.is_visible('.proof-tray .primary:focus')
    visit(t,'pktTin')
    visit(t,'trnAsk')
    t.key('#deskReturn','Enter')
    t.route('copies')
    assert p.is_visible('.proof-tray .primary:focus')
    assert not edge(p,'.proof-tray .primary')
    captions(p)
    t.cmd('fold')
    assert p.evaluate("S.tasks.inquiry.press.paths.join(',')==='reprint,,' && S.tasks.inquiry.press.strip===1")
    for n in ['1:source','2:other']:t.cmd('inqSort',n)
    t.cmd('inqCheck')
    assert '看不出中间' in p.inner_text('#inside') and not t.active('fold')
    assert p.evaluate("S.tasks.inquiry.press.paths[2]==='other' && checkState(S)")
    t.cmd('inqSort','1:unknown')
    t.cmd('inqCheck')
    assert t.active('fold')


def audition(p):
    t=Player(p)
    enter_page(t,modern=True)
    assert '20' in p.inner_text('.row-B .tape-scale')
    p.locator('[data-tape=manual]>summary').click()
    p.locator('[data-tape=offset]').fill('13.5')
    assert p.locator('[data-tape=shift]').input_value()=='13.5'
    assert not t.active('sync') and p.evaluate('checkState(S)')
    p.locator('[data-tape=offset]').press('Tab')
    assert p.evaluate('S.track.offset===13.5')
    t=make(p)
    assert not p.locator('.tape-scale:visible').count()
    visible_controls(t, '[data-tape=caption]', '[data-tape=next]', '[data-tape=end]')
    t.number('end',54.8)
    t.enter('reelAudition')
    wait_preview(p)
    assert '哎' in p.inner_text('[data-tape=caption]')
    t.cmd('reelPeak',1)
    assert '旁人' in p.inner_text('[data-tape=caption]') and p.evaluate('S.track.head+S.track.offset===56')
    t.cmd('reelTake','end')
    assert p.evaluate('S.track.end===56 && !S.clues.cut && !S.ending && checkState(S)')
    assert '字幕' in p.inner_text('[data-tape=source]') and '游标' in p.inner_text('[data-tape=guide]')
    t.enter('reelAudition')
    wait_preview(p)
    assert '55.5' in p.inner_text('[data-tape=feedback]') and '56.0' in p.inner_text('[data-tape=feedback]')
    t.number('end',55.5)
    t.enter('reelSave')
    assert '没收进来' in p.inner_text('[data-tape=feedback]')
    assert not edge(p,'[data-tape=feedback]')
    t.number('end',56)
    t.cmd('reelSave')
    assert t.active('cut') and not p.evaluate("S.ending")
    assert '装封' in p.inner_text('.tape-listen [data-go=mailbox]')
    assert '回执' not in p.inner_text('.tape-listen')


def samples(p):
    t=Player(p)
    old_copy(t,pure=False)
    p.evaluate("S.river.flags.fullWeb=false;S.river.flags.typeMethod='set';here().fromScene='editor';refresh()")
    empty(p)
    assert '2011' in p.inner_text('#strip-x') and '电话号码' in p.inner_text('#strip-x')
    t.enter('edSample')
    assert p.is_visible('#popup.ed-visitor') and '毛豆' not in p.inner_text('#inside')
    t.enter('edTrial','x')
    assert '天气' in p.inner_text('#inside') and '七秒副本' not in p.inner_text('#inside')
    t.cmd('close')
    empty(p)
    t.enter('edPacket')
    t.enter('edSwap','h')
    t.enter('edSlip')
    assert '只有通知' in p.inner_text('#edUnfold')
    t.cmd('close')
    empty(p)
    t.key('[data-w="reviewNotes:public"]','Enter')
    t.world('useNote')
    assert '已夹' in p.inner_text('[data-w="reviewNotes:public"]')
    p.reload()
    assert '已夹' in p.inner_text('[data-w="reviewNotes:public"]')
    empty(p)
    t.enter('public','x')
    t.enter('edPacket')
    t.cmd('close')
    assert p.evaluate("S.story.public==='x' && !S.story.envelope && !S.ending && checkState(S)")
    t.enter('envelope','h')
    if p.viewport_size['width']==1366:
        p.evaluate('paper.scrollTop=0')
        p.wait_for_timeout(180)
        assert not edge(p,'.rvLayoutActions [data-act=preview]'),edge(p,'.rvLayoutActions [data-act=preview]')
        assert p.locator('.rvLayoutChoices').evaluate("""n=>{
           const r=n.getBoundingClientRect(),sheet=n.closest('.sheet'),back=sheet.querySelector('.rvPaperBack');
           return !!back && r.width>=sheet.clientWidth*.9 && back.getBoundingClientRect().bottom<r.top
        }"""),'回编辑室的入口挤窄了整张桌'
    t.enter('edSample')
    t.enter('edTrial','c')
    t.cmd('close')
    assert p.evaluate("S.story.public==='x' && S.story.envelope==='h' && !S.ending && checkState(S)")
    t.enter('preview')
    assert '原帖仍可搜到' in p.locator('.ed-cost').first.inner_text()
    t.cmd('close')
    assert '重选报纸和信封' in p.inner_text('[data-act=clearDraft]')
    t.enter('clearDraft')
    empty(p)
    assert '已夹' in p.inner_text('[data-w="reviewNotes:public"]')


if __name__=='__main__':
    cases={'resume':resume,'audition':audition,'samples':samples}
    with browser_pool():
        for case in (sys.argv[1:] or cases):
            for width in [390,1366]:
                with game(width,844 if width==390 else 768,has_touch=width==390,is_mobile=width==390,
                          story=case!='samples',reduced_motion='reduce') as page:
                    page.set_default_timeout(4500)
                    cases[case](page)
                    print(case,width,'ok',flush=True)
