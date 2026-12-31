"""从失物帖钻回摄影版看引文，晚交照片不再从未知楼号开始。"""
import sys
from play import Player,game,browser_pool
from dawn_beacons import active
from refit_parcel import visit
from river import tap


def branches(t):
    p=t.p
    active(t)
    p.evaluate("""()=>{
      S.clues.path=true;S.river.flags.returnedPhoto=true;
      go('seek',{full:true,all:true})
    }""")
    assert p.evaluate("stage()==='renew'&&!S.clues.only"),p.evaluate('stage()')
    if not p.is_visible('[data-go="photo-6"]'):t.cmd('whole','seek')
    t.link('photo-6')
    t.route('photo')
    assert p.evaluate("stage()==='renew'&&!hasRead('copies')"),p.evaluate('[stage(),deskPrompt().note]')
    assert '楼主' in p.evaluate("deskPrompt().note")
    t.cmd('back');t.route('seek')
    assert p.evaluate("stage()==='renew'")
    visit(p,'topic')
    assert p.evaluate("stage()==='spread'&&!hasRead('copies')")
    q=p.evaluate('deskPrompt().note')
    assert '失踪' in q and '这几张' not in q and '几家' not in q,q
    visit(p,'copies')
    assert p.evaluate('deskPrompt().note')=='两家都去过现场吗？'
    assert not p.evaluate("hasRead('source')||hasRead('reprint')||S.clues.fold||S.clues.cite")
    visit(p,'seek');visit(p,'photo-6')
    assert p.evaluate("stage()==='spread'&&checkState(S)")


def submit(t,early):
    p=t.p
    active(t)
    p.evaluate("S.clues.path=true")
    if early:
        p.evaluate("go('seek');S.clues.proof=true;go('proof');go('ledger')")
    else:visit(p,'ledger')
    assert p.evaluate("!received('image') && !S.clues.consent")
    tap(p,'returnPhoto')
    assert p.evaluate("received('image')&&checkState(S)")
    body=p.evaluate('letters.image[2]')
    if early:
        assert '3716' in body and '37□□' not in body and '失踪' in body,body
        assert '37□□' not in p.inner_text('#paper')
        assert not p.evaluate("""()=>{const x=structuredClone(S);x.river.flags.numberAtHandover=2;return checkState(x)}""")
    else:
        assert '37□□' in body and '3716' not in body
        visit(p,'seek')
    t.url('nav.qc/mailbox');t.cmd('mail','image')
    assert ('37□□' not in p.inner_text('#inside'))==early
    t.cmd('close')
    p.reload()
    p.evaluate("S.mail.unshift('request','return');go('seek');go('topic')")
    assert p.evaluate('letters.image[2]')==body
    assert not p.evaluate('S.clues.consent||S.clues.cite||S.story.public')


if __name__=='__main__':
    with browser_pool():
        for key in ['early','fresh','detour','mobile']:
            if len(sys.argv)>1 and key not in sys.argv:continue
            w,h=(390,844) if key=='mobile' else (1152,720)
            with game(w,h,story=True,reduced_motion='reduce') as p:
                t=Player(p)
                if key=='detour':branches(t)
                else:submit(t,key!='fresh')
                print('PASS',key)
