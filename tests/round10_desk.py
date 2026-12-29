"""主动点了「读整帖」就能读；灯箱上的两层纸标明各自的年份；送照不等于公开。"""
import sys
from play import Player,game,browser_pool
from refit_ticket import begin,fits
from round9_sample import sample
from river import tap


def photo(p,mode):
    begin(p,'L')
    t=Player(p)
    t.cmd('whole','photo')
    if mode=='post':
        assert p.locator('#r-photo-2').is_visible()
        assert not p.locator('.qr-fold:not([open]) .reply').count()
        count=p.locator('.reply').count()
        assert p.locator('.reply:visible').count()==count>=6
        assert p.locator('.qr-full').get_attribute('aria-pressed')=='true'
        t.key('.qr-full','Space')
        assert not p.is_visible('#r-photo-2') and p.is_visible('#r-photo-4')
        t.cmd('back')
        assert p.is_visible('[data-act=whole]')
        t.cmd('whole','photo')
        assert p.locator('.reply:visible').count()==count
        return
    t.link('imprRun','#r-photo-4 ')
    assert '2023' in p.inner_text('.imprPreview')
    t.link('imprLight','.imprPreview')
    assert '2023.08.17' in p.inner_text('.imprFrame') and '2008' in p.inner_text('.imprStamp')
    assert not t.active('compared')
    for i in (0,1,1,3,3,5,4,5):
        t.cmd('imprPick',i)
    t.cmd('imprFlip')
    frame=p.inner_text('.imprFrame')
    assert '2008-08-16' in frame and '2023.08.16' in frame and '斜口刀' in frame
    assert '昨晚' not in frame and not t.active('path')
    t.enter('imprTurn')
    assert '2023.08.16' in p.inner_text('.imprStamp') and '左端' in p.inner_text('.imprStamp')
    fits(p,'.imprFrame')
    p.reload()
    assert '2023.08.16' in p.inner_text('.imprFrame') and p.evaluate("checkState(S)")


def send(p,single):
    t,_=sample(p,['Stools'] if single else ['Ticket'])
    choice=p.locator('.ticketPick')
    assert '桌样' not in p.inner_text('#paper') and '桌样' not in p.evaluate("JSON.stringify(taskNote('deliverPhoto'))")
    assert choice.get_by_role('button',name='交给向晚').count()==(1 if single else 2)
    assert '不会刊登' in choice.inner_text() and '只供核对' in choice.inner_text()
    tap(p,'returnPhoto')
    assert p.evaluate("received('image')&&S.river.flags.returnedPhoto")
    assert '桌样' not in p.inner_text('#paper')
    t.through_mail('旧照下的半张剪报')
    assert '剪报' in p.inner_text('#inside') and '桌样' not in p.inner_text('#inside')
    assert not p.evaluate("S.story.caption||S.clues.proof||S.ending")


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ('post','lights','two','single','small'):
            with game(*((320,675) if k=='small' else (820,1180) if k=='lights' else (1366,768)),story=True,reduced_motion='reduce') as p:
                p.set_default_timeout(4900)
                if k in ('single','two'):send(p,k=='single')
                else:photo(p,k)
                print(k,'OK',flush=True)
