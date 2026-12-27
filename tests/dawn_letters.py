"""第二组玩家的逆序来信、旧楼更正与便签回程。"""
from play import Player, game, browser_pool
from refit_parcel import visit, view, w, shot
from dawn_reader import pair


def early_letter(t,source,mode='story',size=1):
    p=t.p
    view(p,mode,size,at='seek')
    pair(t,source)
    t.world('idPress')
    p.evaluate("""()=>{
        Object.assign(S.river.flags,{yearA:2016,yearB:2017,crossYears:true,renewed:true});
        Object.assign(S.clues,{only:true});
        go('migrate');go('rules');go('relay')
    }""")
    assert '订阅信' in p.inner_text('.parcel-ways')
    assert '题名' not in p.inner_text('.parcel-ways')
    assert not p.is_visible('[data-w="ask:prints"]')
    t.link('sub','.parcel-ways ')
    t.cmd('original','sub')
    t.evidence('sub','seek')
    t.link('relay')
    assert p.is_visible('.parcel-open [data-go=l62]') and not t.active('l62')
    assert p.is_visible('[data-w="ask:prints"]')
    w(p,'ask:prints','key')
    assert p.evaluate('S.story.parcel.question==="prints" && !canRelay()')
    assert not p.is_visible('[data-act=relay]')
    assert not p.is_visible('[data-w="attach:mask"]')
    p.reload()
    assert p.is_visible('[data-w="ask:prints"][aria-pressed=true]')
    t.link('l62','.parcel-ways ')
    t.cmd('optFlip')
    w(p,'comparePrint')
    for i in (0,1):
        w(p,'trace:'+str(i))
    w(p,'pressPrint')
    w(p,'trail:relay')
    assert p.evaluate('Q.relayReady() && !canRelay()')
    assert p.is_visible('[data-w="ask:prints"][aria-pressed=true]')
    assert '五寸' in p.inner_text('.parcel-preview')
    assert '选一' in p.inner_text('.parcel-letter')
    w(p,'attach:title')
    w(p,'attach:mask')
    assert p.evaluate('canRelay()')
    w(p,'attach:'+source)
    assert p.evaluate("k=>canRelay()&&S.story.parcel.paper===k&&checkState(S)",source)
    assert p.locator('.parcel-enclosure [aria-pressed=true]').count()==2
    assert '遮挡' not in p.inner_text('.parcel-preview')
    if size==1 and mode=='story':
        assert p.evaluate("""()=>{
          const frame=paper.getBoundingClientRect(),sender=paper.querySelector('[data-act=relay]').getBoundingClientRect();
          return sender.bottom<=frame.bottom&&document.activeElement.getBoundingClientRect().top>=frame.top
        }"""),'凭据换好后要看得见寄件按钮，也保留换件按钮的焦点'
    shot(p,'early_'+source)
    t.enter('relay')
    assert not p.evaluate('S.clues.consent || received("return")')
    t.cmd('nextMail')
    assert t.active('consent')
    assert '取没取，我记不清了' in p.inner_text('#inside') and '白边' in p.inner_text('#inside')
    assert p.evaluate('checkState(S)')

if __name__=='__main__':
    with browser_pool():
        for width,height,mode,size,source in [(1366,768,'story',1,'errata'),(390,844,'story',2,'claim-1'),(1024,720,'classic',1,'claim-1')]:
            with game(width,height,story=True,reduced_motion='reduce') as p:
                p.set_default_timeout(7000)
                early_letter(Player(p),source,mode,size)
                print('信纸带回与凭据替换',width,mode,source,flush=True)
