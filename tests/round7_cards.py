"""代转单上可以把两处签名的号码叠在一起。签名只认账号，不代办收件和本人许可。"""
import sys
from play import Player, game, browser_pool
from refit_parcel import view, visit, w
from dawn_members import check_text


def prepare(t,source):
    p=t.p
    view(p)
    p.evaluate("S.story.questionsOnly=true")
    for key in ('seek',source):
        visit(p,key)
        t.enter('member',key)
        t.enter('close')
    visit(p,'relay')
    assert p.evaluate("Q.relayStep().action==='match' && !S.clues.number")
    assert [x.strip() for x in p.locator('.parcel-card .parcel-digits[role=img]').all_text_contents()]==['05173','05173']
    assert p.is_visible('.parcel-ways [data-act=match]')


def pair(p):
    p.locator('.parcel-registry').evaluate("el=>el.scrollIntoView({block:'center'})")
    return [el.bounding_box() for el in p.locator('.parcel-card .parcel-digits').all()]


def swipe(p,reverse=False,touch=False,cancel=False):
    boxes=pair(p)
    start,end=boxes[::-1] if reverse else boxes
    (x,y),(u,v)=[(b['x']+b['width']/2,b['y']+b['height']/2) for b in (start,end)]
    assert min(y,v)>0 and max(y,v)<p.viewport_size['height']
    if touch:
        session=p.context.new_cdp_session(p)
        try:
            for i in range(13):
                session.send('Input.dispatchTouchEvent',dict(type='touchMove' if i else 'touchStart',touchPoints=[
                    dict(id=1,x=x+(u-x)*i/12,y=y+(v-y)*i/12)]))
            session.send('Input.dispatchTouchEvent',dict(type='touchCancel' if cancel else 'touchEnd',touchPoints=[]))
        finally:session.detach()
    else:
        p.mouse.move(x,y);p.mouse.down()
        if cancel:p.mouse.move(x+15,y,steps=6)
        else:p.mouse.move(u,v,steps=10)
        p.mouse.up()


def match(t,source,touch,reverse):
    p=t.p
    prepare(t,source)
    swipe(p,reverse,touch,True)
    assert not t.active('number')
    assert not p.evaluate("!!getSelection().toString()"),'拖动号码不能选中文字'
    assert not p.locator('.parcel-registry .is-held,.parcel-registry .is-under').count()
    swipe(p,reverse,touch)
    assert t.active('number') and t.active('memberSlip')==source
    assert not p.evaluate("S.river.flags.renewed||S.clues.consent||received('request')||dlg.open")
    assert '同一账号' in p.inner_text('.parcel-registry')
    assert p.evaluate("checkState(S) && paper.scrollWidth<=paper.clientWidth+1")
    t.enter('viewMatch')
    check_text(p,source)
    t.world('foldParcel')
    p.reload()
    assert t.active('number') and t.active('memberSlip')==source
    assert not p.evaluate("S.river.flags.renewed||received('request')")
    assert not p.locator('.parcel-registry [data-card-grip]').count()


def ask(t):
    p=t.p
    prepare(t,'claim-1')
    t.enter('match')
    t.world('idPress')
    assert t.active('number')
    def link(ids,q):
        p.evaluate("S.story.questionsOnly=true;refresh()")
        key=p.evaluate('stage()')
        assert key=='relay',(key,p.evaluate("Q.relayStep()"))
        f=p.locator('#rvFact')
        assert f.get_attribute('data-go') in ids and q in f.inner_text(),(f.inner_text(),p.evaluate("Q.relayStep()"))
        assert 'L62 取片留言' not in f.inner_text()
    p.evaluate("S.clues.only=true")
    link(['relay'],'续挂')
    p.evaluate("Object.assign(S.river.flags,{yearA:2016,yearB:2017,crossYears:true})")
    link(['migrate'],'迁站')
    visit(p,'migrate')
    link(['rules'],'版规')
    visit(p,'rules')
    p.evaluate('S.river.flags.renewed=true')
    link(['sub'],'订阅')
    t.click('#rvFact');t.route('sub')
    assert not p.evaluate("oldTitle()||S.clues.l62||received('request')")


if __name__=='__main__':
    cases={'desk':('claim-1',1366,768,False),'reverse':('errata',1152,720,True),
           'mobile':('claim-1',390,844,True),'tablet':('errata',820,1180,False),
           'fact':('claim-1',1366,768,False)}
    with browser_pool():
        for key in sys.argv[1:] or cases:
            source,width,height,reverse=cases[key]
            touch=width<1000
            with game(width,height,is_mobile=touch,has_touch=touch,story=True,reduced_motion='reduce') as p:
                if key=='fact':ask(Player(p))
                else:match(Player(p),source,touch,reverse)
            print(key,'PASS',flush=True)
