"""返回键指向的楼和便签上的回信进度要与眼前动作一致。"""
from play import game,browser_pool,Player
from refit_parcel import view
from edition import old_desk,preview
from refit_ending import BRANCHES
import sys


def book(t):
    p=t.p
    view(p,at='sgnBook')
    t.link('sgnThread','#r-sgnBook ')
    assert p.evaluate("S.lastFloor.id==='sgnBook'")
    assert '搬家单 1 楼' in p.inner_text('#status [data-act=last]')
    t.cmd('last')
    t.route('sgnBook')
    assert p.evaluate("here().anchor==='sgnBook'&&checkState(S)")


def filed(t,branch):
    p=t.p
    old_desk(t,True)
    preview(t,branch)
    t.enter('dawnRead');t.enter('edOpen')
    note=lambda:p.evaluate("taskNote('end')")
    assert note()['label']=='看回信夹页'
    for j,key in enumerate(BRANCHES[branch][-1]):
        t.enter('edWork',key)
        if not j:assert note()['label']=='接着做回信夹页'
    assert note()['label']=='重看回信夹页' and note()['target']=='@edition'
    assert {'cs':'玻璃','xs':'纸船','ch':'补条','xh':'截图'}[branch] in note()['note']
    assert p.evaluate('checkState(S)')
    p.reload()
    assert note()['label']=='重看回信夹页' and p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['book','ch','xs','cs','xh']:
            with game(pure=k!='book',story=k=='book',reduced_motion='reduce') as p:
                if k=='book':book(Player(p))
                else:filed(Player(p),k)
                print('OK',k,flush=True)
