"""复核代转凭据、终审回看和期末三幅镜头的连续性。"""
from play import Player, game, browser_pool
from refit_parcel import view, signature, w
from edition import old_desk


def letter_choice():
    for source in ('claim-1','errata'):
        with game(story=True) as p:
            t=Player(p)
            view(p)
            signature(p,source,True)
            p.evaluate("""()=>{
              Object.assign(S.river.flags,{yearA:2016,yearB:2017,crossYears:true,renewed:true});
              Object.assign(S.clues,{only:true,sub:true,l62:true});
              S.story.questionsOnly=false;
              go('migrate');go('rules');go('relay')
            }""")
            w(p,'ask:prints','key')
            w(p,'attach:title','key')
            t.click('#clip' if p.is_visible('#clip') else '#taskDock')
            assert p.evaluate('document.activeElement.dataset.w')=='attach:'+source
            p.keyboard.press('Enter')
            assert p.evaluate('canRelay()')
            t.cmd('relay')
            t.cmd('close')
            t.cmd('notebook')
            t.click('.duty-facts summary')
            item=p.locator(f'.duty-facts [data-go="{source}"]')
            assert item.is_visible() and p.evaluate('Q.relaySource()') in item.inner_text()
            t.click(f'.duty-facts [data-go="{source}"]')
            assert p.is_visible('#r-'+source)
            assert p.evaluate('received("request")')


def source_files():
    with game() as p:
        t=Player(p)
        old_desk(t,True)
        t.enter('edFiles')
        assert p.is_visible('.ed-report [data-go=seek-11]')
        assert p.is_visible('.ed-report [data-go=errata]')
        assert '眼镜盒' in p.inner_text('.ed-report') and '一并撤下' in p.inner_text('.ed-report')
        t.link('seek-11','.ed-report ')
        assert p.is_visible('#r-seek-11') and p.evaluate('here().anchor==="seek-11"')
        t.cmd('back')
        assert p.locator('.ed-choice[aria-pressed=true]').count()==0


def revisits():
    with game(reduced_motion='reduce') as p:
        t=Player(p)
        p.evaluate("seenEndings.add('xh');QCWorld.moves.archiveFilm('xh')")
        assert '右上角是 07:36' in p.get_attribute('#rvCopy','aria-label')
        t.click('#rvCopyDone')
        p.evaluate("seenEndings.add('ch');QCWorld.moves.archiveFilm('ch')")
        t.click('#rvCopyNext')
        assert '20:16' in p.inner_text('#rvCopyMark')
        t.click('#rvCopyNext')
        assert '回看上午' in p.inner_text('#rvCopyMark')
        t.click('#rvCopyDone')
        assert '旧玻璃' in p.evaluate('letters.ch[2]')
        assert '另印' in p.evaluate('letters.dawnch[2]')


if __name__=='__main__':
    with browser_pool():
        for case in (letter_choice,source_files,revisits):
            case()
            print(case.__name__,'passed')
