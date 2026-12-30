"""并排时能亲手圈两张签名或两份相同错字。单纯放上去没有进度。"""
from play import Player,game,browser_pool
from refit_parcel import view,visit
from dawn_press import fit
import sys


def pair(p,a,b,size=1):
    view(p,at=a,size=size)
    t=Player(p)
    for key in [a,b]:
        visit(p,key)
        p.evaluate("key=>clip(key)",key)
    p.evaluate('album()')
    t.cmd('pin',0)
    assert not p.locator('.pin-stage .pin-proof').count()
    t.cmd('pin',1)
    return t


def mark(p,field,i):
    options=p.locator('.pin-stage [data-act=inqCircle][data-val="'+field+'"]')
    assert options.count()==2,(field,options.count(),p.inner_text('#pinZone'))
    options.nth(i).press('Enter')


def signs(p,key,size):
    t=pair(p,key,'seek',size)
    assert not t.active('number') and not t.active('memberSeek')
    fit(p,'.pin-stage')
    assert p.is_visible('[data-act=inqAlbum]')
    mark(p,'member',1)
    assert not t.active('number')
    assert p.locator('.pin-stage [aria-pressed=true][data-act=inqCircle]').count()==1
    mark(p,'member',1)
    assert not t.active('number')
    mark(p,'member',0)
    t.cmd('clearPins')
    assert not t.active('number')
    t.cmd('pin',1);t.cmd('pin',0)
    mark(p,'member',0)
    assert not t.active('number')
    mark(p,'member',1)
    t.route('relay')
    assert t.active('number') and t.active('memberSlip')==key
    assert p.evaluate('checkState(S)&&S.pins.length===2')
    p.reload()
    assert t.active('number') and t.active('memberSlip')==key


def press(p,word,size):
    t=pair(p,'source','reprint',size)
    fit(p,'.pin-stage')
    mark(p,'number',0)
    mark(p,'typo',1)
    assert not p.locator('.inq').count()
    assert not t.active('fold')
    mark(p,word,0)
    if word=='number':mark(p,word,1)
    assert p.is_visible('.inq[data-file=press][data-step=sort]')
    assert p.evaluate("k=>S.tasks.inquiry.press.mark===k&&!S.tasks.inquiry.press.slid&&!S.clues.fold&&checkState(S)",word)
    t.cmd('close')
    assert p.evaluate('S.pins.length===2&&!S.clues.fold')


def unrelated(p):
    t=pair(p,'errata','claim-1')
    assert not p.locator('.pin-stage [data-act=inqCircle]').count()
    assert not t.active('number') and not t.active('memberSeek')


if __name__=='__main__':
    with browser_pool():
        for k,w,size in [('errata',390,1.5),('claim-1',1366,1),('typo',320,2),('number',1152,1),('other',768,1)]:
            if len(sys.argv)>1 and k not in sys.argv[1:]:continue
            with game(w,820,story=True,reduced_motion='reduce') as p:
                if k=='other':unrelated(p)
                elif k in ['typo','number']:press(p,k,size)
                else:signs(p,k,size)
                print('PASS',k,flush=True)
