"""从别处回到上次的判断，保留调查和隐私边界。"""
from play import Player, game, browser_pool
from refit_parcel import view, visit


def active(t, at='photo', size=1, full=False):
    p=t.p
    view(p, at=at, size=size, full=full)
    p.evaluate("""()=>{
      S.shot=true;S.side='R';S.story.questionsOnly=true;
      Object.assign(S.river.flags,{pc:true,free:true,explore:true,tools:true});
      refresh()
    }""")


def detour(t):
    p=t.p
    active(t)
    visit(p,'ponyRoom')
    assert p.is_visible('#jobTitle [data-go=photo]') and '2180' in p.inner_text('#jobTitle')
    t.click('#jobTitle button')
    t.route('photo')
    assert p.evaluate('S.story.questionsOnly&&!S.clues.pair')
    p.evaluate("""()=>{
      Object.assign(S.clues,{compared:true,pair:true});
      go('quote');go('ledger')
    }""")
    t.world('replacement')
    t.cmd('path',1)
    visit(p,'ponyRoom')
    assert '判断' in p.inner_text('#rvFact')
    t.click('#rvFact')
    t.route('ledger')
    assert p.evaluate("""document.activeElement.matches('[data-act=path]') &&
          !S.clues.path && S.story.questionsOnly && checkState(S)""")
    t.cmd('back')
    t.route('ponyRoom')
    assert p.evaluate('!S.clues.path')


def finish(t):
    p=t.p
    active(t)
    p.evaluate("""()=>{
       for(const k of 'path fold cite proof consent l62 number catalog sync cut terms sub inked'.split(' '))S.clues[k]=true;
       S.river.flags.returnedPhoto=true;S.story.caption='wait';
       for(const k of ['seek','rules','migrate','source','reprint','correction'])go(k);
       go('ponyRoom')
    }""")
    assert p.evaluate("stage()==='finish' && checkState(S)")
    assert p.is_visible('#jobTitle [data-go=release]')
    assert p.is_visible('#rvFact[data-go=deck]') and p.is_visible('#also[data-go=terms]')
    t.click('#jobTitle button')
    t.route('release')
    assert p.locator('.rvStrip[aria-pressed=false]').count()==4
    assert p.evaluate('S.story.questionsOnly&&!S.ending')


def sisters(t):
    p=t.p
    active(t,at='migrate')
    t.link('migrate-1') if p.is_visible('[data-go=migrate-1]') else visit(p,'migrate-1')
    assert p.is_visible('#r-migrate-1 .by [data-act=wrongAvatar]')
    t.click('#r-migrate-1 [data-act=wrongAvatar]')
    assert p.locator('.rvCats canvas').count()==2
    assert '04502' in p.inner_text('.rvCats') and '04836' in p.inner_text('.rvCats')
    t.world('idHole:2')
    assert '错开' in p.inner_text('.rvPinNote')
    assert not t.active('number')
    t.cmd('close')
    visit(p,'seek')
    assert p.is_visible('#r-seek>.by [data-go=missing]')
    t.link('missing','#r-seek>.by ')
    t.route('missing')
    assert '此人不存在' in p.inner_text('#paper')
    assert not t.active('number')
    assert p.evaluate('checkState(S)')


def handwritten(t):
    p=t.p
    active(t,at='ledger')
    p.evaluate("""()=>{
      S.clues.path=true; S.river.flags.returnedPhoto=true;
      deliver('image');openMail('image')
    }""")
    assert '网摘' in p.inner_text('.mail-story') and '3716' not in p.inner_text('.mail-story')
    assert p.is_visible('#inside [data-w="walk:editor"]')
    t.click('#inside [data-w=torn]')
    assert p.is_visible('.rvFragment') and '37□□' in p.inner_text('.rvFragment')
    assert not t.active('postNo')
    t.cmd('close')
    visit(p,'mailbox')
    t.cmd('mail','image')
    t.click('#inside [data-w="walk:editor"]')
    assert p.evaluate('S.river.scene')=='editor'
    from river import spot
    spot(p,'desk')
    assert p.is_visible('#rvPanel [data-w="page:topic"]')
    t.click('#rvPanel [data-w="page:topic"]')
    t.route('topic')
    assert not t.active('postNo') and p.evaluate('checkState(S)')
    p.evaluate("deliver('checked');openMail('checked')")
    assert '窗外' not in p.inner_text('#inside')
    assert p.is_visible('#inside [data-go=correction]')


def cuttings(t):
    p=t.p
    active(t,at='copies')
    original=p.locator('.rvPaperPair > .rvBehind > summary')
    assert original.inner_text()=='原帖和 13 条回复'
    assert p.locator('.rvPaperPair .reply[id^="r-copies"]').count()==13
    assert p.locator('.reply:visible').count()==0
    original.press('Enter')
    for id0 in ('copies-3','copies-4','copies-note','copies-slip'):
        assert p.is_visible('#r-'+id0),id0
    original.press('Space')
    assert not p.is_visible('.proof-later [data-go="copies-1"]')
    t.key('.proof-later > summary','Enter')
    for id0 in ('copies-1','copies-2','copies-5'):
        assert not p.is_visible('#r-'+id0)
        t.link(id0,'.proof-later ')
        assert p.is_visible('#r-'+id0),id0
        if id0=='copies-2':assert '上一手' not in p.inner_text('#r-copies-2')
        t.cmd('back')
    visit(p,'copies-7')
    assert p.is_visible('#r-copies-7')
    t.cmd('back')
    assert not p.is_visible('#r-copies-7')
    original.press('Enter')
    assert p.locator('.reply:visible').count()==13
    assert p.is_visible('#r-copies-7') and p.is_visible('#r-copies-11')
    assert not t.active('fold') and p.evaluate('checkState(S)')


def keepsake(t):
    from dawn_attic import row, verify_image
    p=t.p
    active(t,at='pxdBoard')
    t.key('canvas[data-pxd-board]', 'Space')
    t.cmd('pxdSave')
    t.cmd('pxdHang')
    assert all(person in p.inner_text('#jobList') for person in ('折耳朵','白菜帮'))
    assert p.locator('#jobList .job-finished [data-go]').count()==2
    t.cmd('denAlbum','pxd')
    assert '陈列架' in p.inner_text('.den-album')
    t.cmd('denHang','pxd')
    assert p.evaluate('S.river.picks.includes("pxd")')
    assert row(p)==['','','']
    t.click('.den-album [data-w="hangOwn:pxd"]')
    verify_image(p,'pxd')
    t.world('atticPlace:Pane')
    assert row(p)==['','pxd',''] and p.evaluate('S.river.picks.includes("pxd")')

def guestproof(t):
    p=t.p
    active(t)
    for word in ('edit','wait',''):
        p.evaluate("w=>{S.story.caption=w;go('correction');refresh()}",word)
        assert p.is_visible('.ed-sample-proof')
        assert p.is_visible('.site-mast .qr-menu summary') and not p.is_visible('.site-mast nav')
        assert p.evaluate("""()=>{
          const proof=paper.querySelector('.ed-sample-proof');
          return Q.publicEdition().every(k=>proof.innerText.includes(k)) &&
            proof.scrollWidth<=proof.clientWidth+1 && !!proof.querySelector('h2');
        }""")
        assert '七秒' not in p.inner_text('.ed-sample-proof')
        p.evaluate("S.guest=true;refresh()")
        assert not p.locator('.ed-sample-proof').count() and '试样' not in p.inner_text('.ed-reader')
        p.evaluate("S.guest=false;refresh()")


def letters(t):
    p=t.p
    active(t,at='umbWalk')
    t.cmd('umbTurn',1)
    t.cmd('umbShoot')
    t.cmd('umbTrip',1)
    t.cmd('umbLook',5)
    t.cmd('umbTurn',2)
    t.cmd('umbShoot')
    t.cmd('umbTrip',2)
    t.cmd('umbLook',2)
    t.cmd('umbLook',6)
    t.cmd('umbShoot')
    t.link('umbLoan','.umbFilm ')
    for i in range(3):
        t.cmd('umbColor',i)
        t.cmd('umbWho',i)
        t.enter('umbGive')
        t.route('umbLoan')
        assert p.locator('.umbThank').is_visible()
        t.link(['ndlColumn-5','sewshop-2','finTurn-6'][i],'.umbTags ')
        t.link('umbLoan','.umbMail ')
    t.click('#jobList .job-finished button')
    assert p.locator('#inside [data-go]').count()==3
    slip=p.locator('#inside .job-letter:has([data-go=finTurn-6])')
    if not slip.locator('[data-go=finTurn-6]').is_visible():slip.locator('summary').click()
    assert '筷子' in slip.inner_text()
    assert p.is_visible('#inside [data-go=finTurn-6]')
    t.click('#inside [data-go=finTurn-6]')
    assert p.is_visible('#r-finTurn-6 .umbMail') and p.evaluate('checkState(S)')


def run(cases):
    with browser_pool():
        for check in cases:
            with game(story=True,reduced_motion='reduce') as p:
                p.set_default_timeout(5500)
                check(Player(p))
            print(check.__name__,flush=True)


if __name__=='__main__':
    run([detour,finish,sisters,handwritten,cuttings,keepsake,guestproof,letters])
