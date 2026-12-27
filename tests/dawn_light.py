"""透光板。从正式入口进入隔离的离线档，使用真实指针、触屏、键盘和重载。"""
import sys
from play import Player, browser_pool, game
from refit_ticket import begin, address, fits
from river import scene, tap
from ticket_touch import unbroken


def table(p, side='R'):
    t=Player(p)
    begin(p,side)
    t.link('quote')
    t.cmd('compare')
    assert p.is_visible('#lightGlass'), '7 楼的对照应直接提供透光板'
    assert p.is_visible('#wipe') and not t.active('compared')
    assert not p.is_visible('#ticketKeep')
    assert all(s not in p.inner_text('#inside') for s in ('失踪','红票','换了照片','3716'))
    return t


def spot(p,x,y,touch=False):
    glass=p.locator('#lightGlass')
    r=glass.bounding_box()
    action=glass.tap if touch else glass.click
    action(position={'x':x*r['width']/432,'y':y*r['height']/182})


def frame(p):
    # 从屏上取景框的位置反算选区，逐像素对照引擎中实际的两张原片。
    return p.evaluate("""()=>{
        const glass=document.querySelector('#lightGlass').getBoundingClientRect();
        const r=document.querySelector('#lightFrame').getBoundingClientRect();
        const x=Math.round((r.x-glass.x)*432/glass.width);
        const y=Math.round((r.y-glass.y)*182/glass.height);
        const w=Math.round(r.width*432/glass.width), h=Math.round(r.height*182/glass.height);
        const pair=[...document.querySelectorAll('#lightOld canvas,#lightNew canvas')];
        if(pair.length!==2 || x<0 || y<0 || x+w>432 || y+h>182)throw Error('取景越界');
        pair.forEach((el,i)=>{
            if(el.width!==w||el.height!==h || el.getBoundingClientRect().width<=r.width)
                throw Error('局部尺寸与框不符，或没有放大');
            const source=imgSets[i?S.side:'old'].getContext('2d').getImageData(x,y,w,h).data;
            const cut=el.getContext('2d').getImageData(0,0,w,h).data;
            if(cut.some((n,j)=>n!==source[j]))throw Error('两处局部未对准同一原片坐标');
        });
        return [x+w/2,y+h/2]
    }""")


def near(p,x,y):
    u,v=frame(p)
    assert abs(x-u)<=2 and abs(y-v)<=2,(x,y,u,v)


def on_photo(p,old):
    assert p.evaluate("""old=>{
        const glass=lightGlass.getBoundingClientRect(), frame=lightFrame.getBoundingClientRect();
        const line=glass.left+glass.width*(+wipe.value/100);
        return old ? line>=frame.right-1 : line<=frame.left+1
    }""",old),'留样对应的实物不应被另一张曝光盖住'


def marked(p,*names):
    assert p.evaluate("checkState(S) && checkState(unpack(JSON.stringify(S)))")
    assert sorted(p.evaluate('QCWorld.lightMarks()'))==sorted(names)
    assert p.locator('#lightMarks [data-mark]').count()==len(names)


def keep_visible(p):
    assert p.locator('#ticketKeep .primary').evaluate("""b=>{
        const r=b.getBoundingClientRect(), dialog=popup.getBoundingClientRect();
        return r.bottom<=Math.min(innerHeight,dialog.bottom) && r.top>dialog.top
    }"""),'留样完成后应在常规首屏就能看见交接簿入口'


def paired_view(p):
    seen=p.locator('#lightGlass,#lightOld canvas,#lightNew canvas').evaluate_all("""items=>{
        const bar=popup.querySelector('.title').getBoundingClientRect().bottom;
        const edge=popup.getBoundingClientRect().bottom;
        return items.map(el=>{
            const r=el.getBoundingClientRect();
            return [Math.round(r.top),Math.round(r.bottom),r.top>=bar-1 && r.bottom<=edge]
        })
    }""")
    assert len(seen)==3 and all(ok for top,bottom,ok in seen),(p.viewport_size,seen)


def desk(p):
    t=table(p)
    paired_view(p)
    spot(p,68,57)
    near(p,68,57)
    t.click('#lightOld')
    assert '北栈' in p.inner_text('#lightNote')
    marked(p)
    assert not t.active('compared')
    start=p.locator('#lightFrame').bounding_box()
    r=p.locator('#lightGlass').bounding_box()
    p.mouse.move(start['x']+start['width']/2,start['y']+start['height']/2)
    p.mouse.down()
    p.mouse.move(r['x']+r['width']*215/432,r['y']+r['height']*80/182,steps=10)
    p.mouse.up()
    near(p,215,80)
    assert p.input_value('#wipe')=='50', '移取景框不拨动分界'
    t.click('#lightNew')
    assert '江面' in p.inner_text('#lightNote') and not t.active('compared')
    t.click('#lightOld')
    assert '渡船' in p.inner_text('#lightNote')
    assert t.active('compared') and not t.active('path')
    assert '/beizhan/today.jpg' in p.inner_text('#inside')
    marked(p,'lightBoat')
    keep_visible(p)
    assert p.evaluate('!S.clips.length && !received("image")')
    t.link('ledger')
    assert p.locator('#r-ledger [data-act=compare]').count()==1
    assert p.is_visible('.ticketAddress [data-act=compare]')
    assert p.is_visible('[data-w=replacement]') and not p.is_visible('.ticketRecord')
    t.cmd('compare')
    near(p,215,80)
    t.cmd('close')
    t.world('replacement')
    t.cmd('path',0)
    t.world('returnPhoto')
    assert p.evaluate("received('image') && checkState(S)")


def revisit(p):
    t=table(p)
    points={'lightStools':(299,110),'lightCoat':(343,86),'lightTicket':(233,140)}
    for mark,(x,y) in points.items():
        spot(p,x,y)
        near(p,x,y)
        chosen='#lightNew' if mark=='lightTicket' else '#lightOld'
        t.click(chosen)
        assert '已留' in p.inner_text(chosen)
        if mark=='lightStools':
            assert '七楼' in p.inner_text('#lightNote') and '还看得见路啊？' in p.inner_text('#lightNote')
        assert p.is_visible('[data-mark='+mark+'] canvas')
    assert '右' in p.inner_text('#lightNote')
    marked(p,*points)
    keep_visible(p)
    assert p.evaluate("!QCWorld.lightMarks({...S,side:'L'}).includes('lightTicket')")
    order=p.locator('#lightMarks button').evaluate_all("a=>a.map(b=>b.dataset.mark)")
    p.reload()
    t.route('quote')
    t.cmd('compare')
    near(p,233,140)
    on_photo(p,False)
    assert order==p.locator('#lightMarks button').evaluate_all("a=>a.map(b=>b.dataset.mark)")
    for mark,(x,y) in points.items():
        t.key('[data-mark='+mark+']','Enter')
        near(p,x,y)
        assert p.get_attribute('[data-mark='+mark+']','aria-pressed')=='true'
        on_photo(p,mark!='lightTicket')
    t.click('#lightNew')
    marked(p,*points)
    t.cmd('pair')
    assert p.evaluate("S.clips.length===2 && S.clips[0].via==='quote' && checkState(S)")
    t.link('ledger')
    assert not t.active('path')


def touch(p):
    t=table(p,'L')
    spot(p,234,140,True)
    assert '方向键' not in p.inner_text('#lightNote')
    p.locator('#lightNew').tap()
    assert '椅' in p.inner_text('#lightNote') and not t.active('compared')
    marked(p)
    g=p.locator('#lightGlass').bounding_box()
    d=p.context.new_cdp_session(p)
    for i in range(9):
        finger={'id':1,'x':g['x']+g['width']*(234-i*89/8)/432,'y':g['y']+g['height']*140/182}
        d.send('Input.dispatchTouchEvent',dict(type='touchMove' if i else 'touchStart',touchPoints=[finger]))
    d.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
    d.detach()
    near(p,145,140)
    assert p.input_value('#wipe')=='50'
    p.locator('#lightOld').tap()
    assert not t.active('compared')
    p.locator('#lightNew').tap()
    assert '左' in p.inner_text('#lightNote')
    marked(p,'lightTicket')
    on_photo(p,False)
    keep_visible(p)
    t.cmd('close')
    assert p.locator('.ticketPost .rise[data-go=ledger]').evaluate("b=>b===document.activeElement")


def keyboard(p):
    t=table(p)
    assert p.evaluate("document.activeElement.id==='wipe'")
    p.keyboard.press('Tab')
    assert p.evaluate("document.activeElement.id==='lightGlass'")
    x,y=frame(p)
    for key,goal,i in [('ArrowRight',214,0),('ArrowDown',78,1)]:
        for _ in range(30):
            if frame(p)[i]>=goal: break
            p.keyboard.press(key)
    assert frame(p)[0]>x and frame(p)[1]>y and not t.active('compared')
    p.keyboard.press('Enter')
    assert p.evaluate("document.activeElement.id==='lightOld'")
    p.keyboard.press('Enter')
    marked(p,'lightBoat')
    p.keyboard.press('Escape')
    t.enter('compare')
    t.key('#wipe','End')
    assert p.get_attribute('#rvThen','aria-pressed')=='true'
    t.key('#wipe','Home')
    assert p.get_attribute('#rvNow','aria-pressed')=='true'
    marked(p,'lightBoat')


def classic(p):
    t=Player(p)
    scene(p,'opening')
    p.keyboard.press('Escape')
    tap(p,'openSettings')
    p.locator('[name=webFormat][value=full]').check()
    p.locator('[name=pixelMode][value=classic]').check()
    t.cmd('savePreferences')
    tap(p,'skip')
    t.submit_photo()
    address(t,'offline')
    t.cmd('compare')
    assert '晚报图袋' in p.inner_text('#rvThen') and p.is_visible('#lightGlass')
    t.key('#wipe','ArrowLeft')
    assert t.active('compared')
    marked(p)
    p.reload()
    t.cmd('compare')
    marked(p)
    spot(p,341,94)
    t.click('#lightOld')
    marked(p,'lightCoat')
    assert '七楼' not in p.inner_text('#lightNote')
    t.cmd('pair')
    assert p.evaluate("S.clips[0].via==='offline' && S.clips[0].author===R.offline.author")


def edge(p):
    t=table(p)
    board=p.locator('#lightGlass').bounding_box()
    x=board['x']+board['width']/2
    p.mouse.move(x,board['y']+board['height']*.3)
    p.mouse.down()
    p.mouse.move(x,board['y']+board['height']*.7,steps=6)
    p.mouse.up()
    near(p,216,127)
    assert not t.active('compared') and p.input_value('#wipe')=='50'
    spot(p,2,3)
    frame(p)
    t.key('#lightGlass','ArrowLeft')
    t.key('#lightGlass','ArrowUp')
    left=frame(p)
    spot(p,431,181)
    t.key('#lightGlass','ArrowRight')
    t.key('#lightGlass','ArrowDown')
    right=frame(p)
    assert left[0]+right[0]==432 and left[1]+right[1]==182
    assert not t.active('compared')
    p.mouse.move(board['x']+board['width']/2,board['y']+board['height']/2)
    p.mouse.down()
    p.mouse.move(board['x']+board['width']*.73,board['y']+board['height']/2,steps=7)
    p.mouse.up()
    assert t.active('compared') and 71<=int(p.input_value('#wipe'))<=75
    assert frame(p)==right
    marked(p)
    for i in range(10):
        t.click('#rvNow' if i%2 else '#rvThen')
        assert frame(p)==right
        assert p.locator('.overpic').evaluate("""e=>{
            const handle=getComputedStyle(e,'::after');
            const x=parseFloat(handle.left),y=parseFloat(handle.height);
            return y>0 && y<=wipe.offsetHeight && x>=20 && x<=wipe.offsetWidth-20
        }"""),'黄线两端的拖柄应完整留在标尺里'
    t.cmd('close')
    p.reload()
    t.cmd('compare')
    assert p.is_visible('#ticketKeep')
    marked(p)


def trial(p):
    # 五楼六联试样取证后，从交接簿进入不应补写七楼来源。
    t=Player(p)
    begin(p,'L')
    t.cmd('whole','photo')
    t.link('imprRun')
    t.link('imprLight')
    for i in (0,1,1,3,3,5,4,5):
        t.cmd('imprPick',i)
    t.cmd('imprFlip')
    t.cmd('imprClip')
    t.link('ledger')
    t.cmd('compare')
    assert '六联试样' in p.inner_text('#rvThen')
    spot(p,299,114)
    t.click('#lightOld')
    marked(p,'lightStools')
    assert '七楼' not in p.inner_text('#lightNote')
    t.click('#ticketKeep [data-act=close]')
    assert p.evaluate("S.river.flags.photoVia==='imprLight' && !S.visited.includes('quote')")
    t.world('replacement')
    t.click('.ticketAddress [data-act=compare]')
    spot(p,339,114)
    t.click('#lightOld')
    marked(p,'lightStools','lightCoat')
    t.key('[data-mark=lightStools]','Enter')
    t.cmd('close')
    p.locator('.ticketAddress [data-act=compare]:focus').wait_for(state='visible')
    assert p.is_visible('.ticketRecord') and not t.active('path')
    p.reload()
    t.click('.ticketAddress [data-act=compare]')
    near(p,299,114)
    t.cmd('pair')
    assert p.evaluate("S.clips.length===2 && S.clips.some(c=>c.via==='imprLight') && checkState(S)")


def portrait(p):
    t=table(p)
    p.set_viewport_size({'width':320,'height':640})
    p.locator('#rvThen').tap()
    spot(p,299,114,True)
    p.locator('#lightOld').tap()
    marked(p,'lightStools')
    keep_visible(p)
    assert not t.active('path')
    p.locator('#ticketKeep .primary').tap()
    t.route('ledger')


def compact(p):
    t=table(p)
    t.cmd('close')
    t.cmd('settings',area='#tray ')
    t.cmd('size',2)
    t.cmd('close')
    t.cmd('compare')
    for name,x,y in [('Old',217,82),('Old',299,107),('Old',340,99),('New',234,139)]:
        spot(p,x,y,True)
        p.locator('#light'+name).tap()
    marked(p,'lightBoat','lightCoat','lightStools','lightTicket')
    for w,h in [(390,844),(320,640),(768,1024),(667,375),(1366,768)]:
        t.cmd('close')
        p.set_viewport_size({'width':w,'height':h})
        t.cmd('compare')
        for selector in ('#popup','#inside','#lightOld','#lightNew','#lightMarks','#ticketKeep'):
            fits(p,selector)
        paired_view(p)
        unbroken(p,'#lightAsk','右端红票')
        frame(p)
        assert not p.locator('#inside').evaluate('e=>e.getAnimations({subtree:true}).length')
    t.link('ledger')
    fits(p,'.ticketAddress')


if __name__=='__main__':
    with browser_pool():
        for case in (desk,revisit,touch,keyboard,classic,edge,trial,portrait,compact):
            if len(sys.argv)>1 and case.__name__ not in sys.argv[1:]: continue
            phone=case in (touch,portrait,compact)
            with game(390 if phone else 1366,844 if phone else 768,story=True,
                      has_touch=phone,is_mobile=phone,reduced_motion='reduce') as page:
                page.set_default_timeout(5000)
                case(page)
            print('LIGHT PASS',case.__name__,flush=True)
