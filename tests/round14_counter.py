"""先自己找一找。续挂回执可以问路，船钟只给试过的轨道画金线。"""
from play import game,browser_pool,Player
from refit_parcel import view,visit
from refit_tape import enter_page,mark
import sys


def at_desk(t):
    p=t.p
    view(p,at='seek')
    t.enter('member','seek')
    t.cmd('close')
    assert t.active('memberSeek')
    visit(p,'migrate')
    visit(p,'rules')
    visit(p,'relay')
    p.evaluate("""()=>{
        S.clues.only=true;
        Object.assign(QCWorld.flags(),{yearA:2016,yearB:2017,crossYears:true,renewed:true});
        persist();refresh();QCWorld.handlers.years()
    }""")
    assert p.is_visible('.rvYears') and not t.active('memberSlip')


def route(t):
    p=t.p
    at_desk(t)
    assert '05173' in p.inner_text('.rvYears') and '08.17' in p.inner_text('.rvYears')
    assert not p.is_visible('.rvYears [data-go=claim-1]')
    t.link('claim','.rvYears ')
    t.route('claim')
    assert not t.active('memberSlip') and not p.is_visible('#popup')
    t.enter('member','claim-1')
    t.enter('match')
    t.world('idPress')
    assert t.active('memberSlip')=='claim-1' and t.active('number')
    assert p.evaluate('checkState(S)')


def ask(t):
    p=t.p
    at_desk(t)
    t.key('.rvFindPrint summary','Enter')
    t.link('claim-1','.rvFindPrint ')
    assert t.active('memberSlip')=='claim-1' and p.is_visible('#inside .rvRegistry')
    assert not t.active('number')


def gold(p):
    return p.evaluate("""['A','B'].map(k=>{
      const c=document.querySelector('[data-tape=canvas'+k+']');
      const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
      for(let i=0;i<a.length;i+=4)if(a[i]===255&&a[i+1]===221&&a[i+2]===147)return true;
      return false
    })""")


def bell(t):
    p=t.p
    enter_page(t,modern=True)
    assert gold(p)==[False,False]
    t.key('.tape-help summary','Enter')
    p.wait_for_timeout(120)
    assert gold(p)==[True,True] and not t.active('sync')
    t.key('.tape-help summary','Enter')
    p.wait_for_timeout(120)
    assert gold(p)==[False,False]
    mark(t,'B',42.8)
    t.enter('reelMark','B')
    assert gold(p)==[False,True]
    assert not p.evaluate('S.track.markB||S.track.markA||S.clues.sync')
    for k,beat in [('A',5),('B',42)]:
        mark(t,k,beat)
        t.enter('reelMark',k)
    assert gold(p)==[True,True]
    t.number('offset',37)
    t.enter('reelSync')
    assert t.active('sync') and p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for name in sys.argv[1:] or ['route','ask','bell']:
            for width in [390,1366]:
                with game(width,844,story=True,reduced_motion='reduce') as p:
                    globals()[name](Player(p))
                    print('PASS',name,width,flush=True)
