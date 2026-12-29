"""先剪声音，后核纸样。封存不等于已经寄出，剪辑单跟随尚未核完的版面。"""
from play import Player,game,browser_pool
from dawn_beacons import active
from refit_tape import seam


def sealed(t,full=False):
    p=t.p
    active(t,full=full)
    p.evaluate("""track=>{
       for(const k of 'path consent l62 number catalog sync terms sub cut'.split(' '))S.clues[k]=true;
       S.river.flags.returnedPhoto=true;S.track=Object.assign(newState().track,track);
       for(const k of ['seek','rules','migrate','deck'])go(k)
    }""",seam)
    assert p.evaluate("canSend() && !correctionReady() && stage()==='spread' && checkState(S)")
    pending=p.locator('.tape-slip')
    assert '还没寄' in pending.inner_text()
    assert '待交班' in p.inner_text('#also') and p.evaluate('QCWorld.material()[0]==="seek"')
    t.link('copies','.tape-listen ')
    t.route('copies')
    assert p.evaluate('!S.clues.fold&&!S.story.public&&!S.story.envelope')
    for cl,link in [('','reprint'),('fold','topic'),('cite','topic'),('caption','proof'),('proof','release')]:
        p.evaluate("""k=>{
            if(k==='caption')S.story.caption='wait';else if(k)S.clues[k]=true;
            go('deck')
        }""",cl)
        assert p.is_visible('.tape-listen [data-go='+link+']'),(link,p.inner_text('.tape-listen'))
        assert p.evaluate('!S.ending&&checkState(S)')
    assert '待交班' in p.inner_text('#rvFact')
    assert p.locator('#also[data-go=terms]').count()==1
    if p.viewport_size['width']>1000:
        assert p.is_visible('#also[data-go=terms]')
    else:
        t.click('#logKey')
        p.locator('#inside .duty-facts summary').click()
        assert p.is_visible('#inside .duty-facts [data-go=terms]')
        assert '待交班' in p.inner_text('#inside .duty-facts [data-go=deck]:last-child')


if __name__=='__main__':
    with browser_pool():
        for w,h in [(1366,768),(390,844)]:
            with game(w,h,story=True,reduced_motion='reduce') as p:
                sealed(Player(p),w<500)
                print('OK',w,flush=True)
