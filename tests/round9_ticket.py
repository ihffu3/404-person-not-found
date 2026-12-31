"""按玩家的平板落点重放。两处拖片都可取消，轻触仍可放大或夹进桌样。"""
import sys
from play import Player,game,browser_pool
from river import tap
from refit_ticket import begin,same_line,compare
from round7_filing import check
from round8_fish import center

OLD='[data-match-print=old] canvas'
NOW='[data-match-print=now] canvas'
SLOT='[data-match-slot]'
INBOX='[data-print-desk]'


def table(t):
    p=t.p
    begin(p,'L')
    t.cmd('whole','photo')
    t.link('imprRun')
    t.link('imprLight')
    for i in (0,1,1,3,3,5,4,5):t.cmd('imprPick',i)
    t.cmd('imprFlip')
    t.cmd('imprClip')
    t.link('ledger')
    assert '试样' in p.inner_text('.ledger-check')


def touch(p,a,b,cancel=False,during=None):
    c=p.context.new_cdp_session(p)
    try:
        for i in range(13):
            x,y=[u+(v-u)*i/12 for u,v in zip(a,b)]
            c.send('Input.dispatchTouchEvent',dict(type='touchMove' if i else 'touchStart',
                touchPoints=[dict(x=x,y=y,id=1)]))
        if during:during()
        c.send('Input.dispatchTouchEvent',dict(type='touchCancel' if cancel else 'touchEnd',touchPoints=[]))
    finally:c.detach()


def verify(p,slot):
    assert p.locator(slot+'.taking').is_visible()
    assert p.locator('.ticketLift').count()==1


def slide(p,from_,to_,**kw):
    # 在可滚动的网页内对准两张实物的中点，避免最窄屏把拖片起点藏到工具栏下。
    p.evaluate("""([start,end])=>{
      const mid=r=>(r.top+r.bottom)/2;
      const [a,b]=[start,end].map(sel=>mid(document.querySelector(sel).getBoundingClientRect()));
      const pane=document.getElementById('paper');
      pane.scrollTop+=(a+b)/2-mid(pane.getBoundingClientRect());
    }""",[from_,to_])
    a,b=[center(p.locator(k)) for k in (from_,to_)]
    assert min(a[1],b[1])>0 and max(a[1],b[1])<p.viewport_size['height']
    for selector,(x,y) in [(from_,a),(to_,b)]:
        assert p.evaluate("""([s,x,y])=>!!document.elementFromPoint(x,y)?.closest(s)""",[selector,x,y]),(selector,x,y)
    touch(p,a,b,**kw)
    assert not p.is_visible('#popup') and not p.locator('.ticketLift,.taking').count()


def play(p,mode):
    t=Player(p)
    if mode=='overlay':
        begin(p);same_line(p);compare(p,'7 楼')
    else:
        table(t)
        if mode=='tablet':
            origin=(259,298)
            end=(355,490)
            print('tablet',p.evaluate("""pts=>pts.map(([x,y])=>document.elementFromPoint(x,y).outerHTML.slice(0,95))""",[origin,end]))
            assert p.evaluate("""()=>document.elementFromPoint(259,298).matches('[data-match-print=old] canvas')&&
                !!document.elementFromPoint(355,490).closest('[data-match-slot]')""")
            touch(p,origin,end)
        else:
            p.locator(OLD).tap()
            assert p.is_visible('#popup')
            p.keyboard.press('Escape')
            slide(p,OLD,SLOT,cancel=True,during=lambda:verify(p,SLOT))
            assert not t.active('compared')
            a=center(p.locator(OLD))
            touch(p,a,(a[0],a[1]+18))
            assert not t.active('compared') and not p.is_visible('#popup')
            slide(p,NOW,SLOT)
            assert not t.active('compared') and '2023' in p.inner_text('#ticketReply')
            slide(p,OLD,SLOT,during=lambda:verify(p,SLOT))
        assert t.active('compared') and not t.active('path') and not p.is_visible('#popup')
    tap(p,'replacement');t.enter('path',0)
    check(p,mode!='overlay')
    if mode=='overlay':
        slide(p,'[data-reprint] canvas',INBOX)
        assert '右端' in p.inner_text('#ticketReply')
    slide(p,'[data-return-print] canvas',INBOX,cancel=True,during=lambda:verify(p,INBOX))
    assert not p.evaluate("received('image')")
    p.reload()
    slide(p,'[data-return-print] canvas',INBOX,during=lambda:verify(p,INBOX))
    assert p.evaluate("S.river.flags.returnedPhoto&&received('image')&&checkState(S)")


if __name__=='__main__':
    sizes=dict(tablet=(768,1024),phone=(390,844),small=(320,675),overlay=(820,1180))
    with browser_pool():
        for mode in sys.argv[1:] or sizes:
            with game(*sizes[mode],story=True,has_touch=True,is_mobile=True,reduced_motion='reduce') as p:
                p.set_default_timeout(6500)
                play(p,mode)
                print(mode,'ok',flush=True)
