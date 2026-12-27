"""离线 Edge 回归。根目录运行 python -B tests/scraps.py，可附测试名。"""
import sys
from play import game, Player

def compare(t):
    t.cmd('compare')
    t.key('#wipe','ArrowLeft')
    assert t.active('compared')


def source(t):
    p=t.p
    t.submit_photo();t.url('paper.qc/offline');t.cmd('clip','offline')
    t.cmd('zoom');t.cmd('crop');t.cmd('cropAt')
    assert p.locator('.scrap-type').all_inner_texts()==['局部','文字']
    t.cmd('origin',0);t.route('offline')
    compare(t)
    assert '晚报图袋' in p.inner_text('#inside')
    t.cmd('pair')
    assert p.locator('.scrap-type').all_inner_texts()==['整图','整图','局部','文字']
    card=p.locator('[data-drag="0"]')
    assert all(s in card.inner_text() for s in ['晚报资料组','21:04','paper.qc/offline','同图更早留底','20:31'])
    assert all('/beizhan/today.jpg' in el.inner_text() for el in p.locator('.scrap-source').all()[:2])
    assert '7 楼' not in card.locator('blockquote').inner_text()
    t.cmd('pin',0);t.cmd('close');p.reload();t.cmd('folder',area='#status ')
    assert '晚班图袋' in p.inner_text('#pinZone')
    t.cmd('origin',0);t.route('offline');t.cmd('compare');t.cmd('pair')
    assert p.locator('.scrap').count()==4
    t.link('quote','.scrap-earlier ');t.route('quote');t.cmd('compare');t.cmd('pair')
    assert p.evaluate("""S.clips.length===5 && S.clips[0].via==='quote' && S.clips[1].via==='offline' &&
        S.pins[0]===S.clips[1].key && S.clips[0].key!==S.clips[1].key""")
    assert '7 楼' in card.inner_text() and '晚报资料组' not in card.inner_text()
    assert '晚报资料组' in p.inner_text('.scrap.selected') and '晚班图袋' in p.inner_text('#pinZone')
    t.cmd('origin',0);t.route('quote')
    t.cmd('folder',area='#status ');t.cmd('origin',1);t.route('offline')


def stable(t):
    p=t.p
    t.submit_photo();t.link('quote');compare(t);t.cmd('pair')
    buttons=p.locator('.scrap [data-act=pin]')
    # 直接点击第二份的旧坐标，避免自动滚动和重新定位掩盖界面跳动。
    for first in (0,1):
        other=buttons.nth(1-first)
        before=other.bounding_box()
        t.cmd('pin',first)
        after=other.bounding_box()
        assert all(abs(before[k]-after[k])<1 for k in ('x','y')),(before,after)
        p.mouse.click(before['x']+before['width']/2,before['y']+before['height']/2)
        assert p.locator('.pin-stage article').count()==2
        assert p.locator('.pin-stage article').first.get_attribute('data-drag')=='0'
        assert p.locator('.pin-stage canvas').first.get_attribute('data-image')=='1'
        assert p.evaluate("i=>S.pins[0]===S.clips[i].key",first)
        t.cmd('clearPins')
    t.key('.folder [data-act=pin]','Enter')
    assert p.locator('.selected [data-act=pin]:focus').count()==1
    t.key('.folder [data-val="1"][data-act=pin]','Space')
    assert p.locator('.pin-stage [data-act=pin]:focus').count()==1
    t.key('[data-act=clearPins]','Enter')
    assert p.locator('.folder [data-act=pin]:focus').count()==1
    for i in (1,0):
        p.locator(f'.folder [data-drag="{i}"]').drag_to(p.locator('#pinZone'))
    assert p.locator('.pin-stage article').count()==2
    assert p.evaluate("S.pins[0]===S.clips[1].key && S.pins[1]===S.clips[0].key")
    t.cmd('close');p.set_viewport_size({'width':550,'height':700})
    t.cmd('settings',area='#tray ');t.cmd('size',2);t.cmd('close');t.cmd('folder',area='#status ')
    left,right=p.locator('.pin-stage canvas').all()
    assert abs(left.bounding_box()['y']-right.bounding_box()['y'])<1


def scroll(t):
    p=t.p
    t.submit_photo()
    p.evaluate("""()=>{S.clips=Array.from({length:55},(_,i)=>makeClip('photo','文字 '+i))}""")
    for w,h,size in [(1366,768,1),(550,700,2),(320,675,2)]:
        p.set_viewport_size({'width':w,'height':h})
        t.cmd('settings',area='#tray ');t.cmd('size',size);t.cmd('close')
        t.cmd('folder',area='#status ')
        pin=p.locator('.folder [data-act=pin][data-val="40"]')
        pin.evaluate("el=>el.scrollIntoView({block:'center'})")
        y=pin.bounding_box()['y']
        pin.press('Enter')
        now=pin.bounding_box()
        assert abs(now['y']-y)<1 and pin.get_attribute('aria-pressed')=='true',(w,y,now)
        assert pin.evaluate('el=>el.scrollWidth<=el.clientWidth+1 && el.clientHeight<parseFloat(getComputedStyle(el).lineHeight)*2')
        assert p.locator('#inside').evaluate('el=>el.scrollWidth<=el.clientWidth+1')
        zone=p.locator('#pinZone').bounding_box()
        assert zone['y']<100 and zone['y']+zone['height']<now['y'],(w,zone,now)
        t.cmd('clearPins');t.cmd('close')


def legacy(t):
    p=t.p
    t.cmd('moveTicket','R');t.submit_photo()
    # 旧档的整图未记录 via。不能借它的格子存图袋，尤其不能改动已经固定的摘录。
    p.evaluate("""()=>{const old={id:'old',image:1,key:'old#'+R.old.text+'#image',quote:R.old.text,source:'old'};
      S.clips=[old,...Array.from({length:198},(_,i)=>makeClip('photo','文字 '+i))];
      S.pins=[old.key];persist()}""")
    p.reload();t.cmd('folder',area='#status ')
    assert '图床副本' in p.locator('.selected').inner_text()
    before=p.evaluate('JSON.stringify([S.clips,S.pins])')
    t.cmd('close');t.url('paper.qc/offline');compare(t);t.cmd('pair')
    assert '空位' in p.inner_text('#insideToast') and before==p.evaluate('JSON.stringify([S.clips,S.pins])')
    t.cmd('close');t.cmd('folder',area='#status ');t.cmd('discard',1)
    t.cmd('close');t.cmd('compare');t.cmd('pair')
    assert p.evaluate("""S.clips.length===200 && S.clips[0].via==='offline' && S.clips[1].id==='now' &&
       S.pins[0]===S.clips[2].key && !S.clips[2].via && S.clips[2].key==='old#'+R.old.text+'#image'""")
    t.cmd('close');t.cmd('compare');t.cmd('pair')
    assert p.evaluate('S.clips.length===200')
    # 旧版可以重拍，剪贴簿里只留着左侧红票。新版已收稿的照片不能再改。
    t.cmd('close')
    p.evaluate("""()=>{const prior=S.clips[1];prior.side='L';prior.key=prior.key.replace(/#R$/,'#L');persist()}""")
    t.url('img.xg/summer/0816');t.route('camera')
    assert not p.is_visible('[data-act=moveTicket]') and p.evaluate("S.side==='R'")
    t.url(p.evaluate("address('quote')"));t.route('quote');t.cmd('compare')
    before=p.evaluate('JSON.stringify([S.clips,S.pins])')
    t.cmd('pair')
    assert '空位' in p.inner_text('#insideToast') and before==p.evaluate('JSON.stringify([S.clips,S.pins])')
    t.cmd('close');t.cmd('folder',area='#status ');t.cmd('discard',3)
    t.cmd('close');t.cmd('compare');t.cmd('pair')
    assert '空位' in p.inner_text('#insideToast') and p.evaluate('S.clips.length===199')
    t.cmd('close');t.cmd('folder',area='#status ');t.cmd('discard',3)
    t.cmd('close');t.cmd('compare');t.cmd('pair')
    assert p.evaluate("""S.clips.length===200 && S.clips[0].via==='quote' && S.clips[1].side==='R' &&
       S.clips[2].via==='offline' && S.clips[3].side==='L' && !S.clips[4].via && S.pins[0]===S.clips[4].key && checkState(S)""")
    assert '红票在右' in p.locator('[data-drag="1"]').inner_text()
    assert '红票在左' in p.locator('[data-drag="3"]').inner_text()


def timepiece(t):
    p=t.p
    t.url('fm.qc/deck');t.route('deck');t.key('[data-tape=posA]','PageUp')
    t.cmd('reelClip');t.key('[data-tape=posA]','Home')
    t.url('fm.qc/spnMixer');t.cmd('spnStep',1);t.cmd('spnClip')
    t.cmd('folder',area='#status ')
    assert p.locator('.scrap-type').all_inner_texts()==['时间片','时间片']
    t.cmd('origin',1);t.route('deck')
    assert p.evaluate("S.track.head===S.clips[1].head && S.track.head>0")


if __name__=='__main__':
    for check in [source,stable,scroll,legacy,timepiece]:
        if len(sys.argv)>1 and check.__name__ not in sys.argv:continue
        with game() as page:check(Player(page))
        print('PASS',check.__name__,flush=True)

