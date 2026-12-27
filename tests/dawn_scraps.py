"""第三轮盲玩。旧照留在台上时，找回确切原句、替换和带去核题。"""
import sys
from play import game,Player,browser_pool
from dawn_inquiry import visit,open_title,select
from scraps import compare


def folder(t):
    t.cmd('folder',area='#status ')


def shown(p,selector):
    return p.locator(selector).first.evaluate("""el=>{
        const r=el.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2;
        return !!r.width && !!r.height && el.contains(document.elementFromPoint(x,y))
    }""")


def source_order(p):
    assert p.evaluate('checkState(S) && checkState(unpack(JSON.stringify(S)))')
    return p.evaluate('S.clips.map(c=>c.key)')


def selected(p):
    return p.evaluate('S.pins.map(k=>S.clips.find(c=>c.key===k).id)')


def pair(t,reverse=False):
    t.submit_photo();t.link('quote');compare(t);t.cmd('pair')
    t.cmd('pin',int(reverse));t.cmd('pin',int(not reverse))
    t.cmd('close')


def originals(t):
    p=t.p
    open_title(t,'sub')
    if not p.is_visible('[data-act=clip][data-val=sub]'):
        t.key('#r-sub>.rvBehind>summary','Enter')
    select(p,'details[data-expand=sub] blockquote','找拍黄雨衣的姑娘')
    t.cmd('clip','sub')
    visit(t,'migrate')
    t.key('[data-expand=transfer]>summary','Enter')
    for i in range(2):
        select(p,'[data-expand=transfer] .quote-text','暂借 2011 年晚报专题名')
        t.cmd('clip','migrate-3')
        if i==0:
            saved=source_order(p)
        else:
            assert source_order(p)==saved, '重复摘录不能挤占新格或改顺序'
    return saved


def change(t):
    """先选重拍再选旧照。台上先显示旧照 A，实际先换下重拍 B。"""
    p=t.p
    pair(t,True)
    saved=originals(t)
    assert selected(p)==['now','old']
    p.evaluate("""()=>{S.clips.push(...Array.from({length:22},(_,i)=>makeClip('photo','往日留言 '+i)));persist()}""")
    folder(t)
    assert p.locator('.pin-stage article').count()==2
    for i in [0,1]:
        pin=f'.folder [data-act=pin][data-val="{i}"]'
        assert shown(p,pin), '看完两张旧照仍要向下翻才能拿下一份'
        assert '换下 B' in p.inner_text(pin)
    t.cmd('pin',1)
    assert selected(p)==['old','sub']
    assert shown(p,'.folder [data-act=pin][data-val="0"]')
    t.enter('pin',0)
    assert selected(p)==['sub','migrate-3']
    assert source_order(p)[:4]==saved
    assert shown(p,'[data-act=inqAlbum]') and shown(p,'[data-act=clearPins]')
    assert all(shown(p,f'.pin-stage [data-drag="{i}"] blockquote') for i in [0,1])
    p.locator('.folder .scrap').last.scroll_into_view_if_needed()
    assert shown(p,'[data-act=inqAlbum]'), '翻其余摘录后核题入口离开视野'
    assert shown(p,'[data-act=clearPins]')
    assert '找拍黄雨衣的姑娘' in p.inner_text('#pinZone')
    t.enter('inqAlbum')
    assert all(x in p.inner_text('.inq-excerpts') for x in ('找拍黄雨衣的姑娘','暂借 2011 年晚报专题名'))
    assert not t.active('sub') and source_order(p)[:4]==saved


def index(t):
    p=t.p
    pair(t)
    p.evaluate("""()=>{
        S.clips.push(...Array.from({length:17},(_,i)=>makeClip('photo','往日留言 '+i)),
          makeClip('sub','收件人栏'),makeClip('sub','找拍黄雨衣的姑娘'),makeClip('print','找拍黄雨衣的姑娘'),
          makeClip('migrate-3','暂借 2011 年晚报专题名'));
        persist()
    }""")
    p.reload()
    saved=source_order(p)
    folder(t)
    assert p.is_visible('#scrapFind'), '长本里无法按摘录原句和出处查找'
    def find(value):
        p.fill('#scrapFind',value)
        return p.locator('.folder .scrap:visible').evaluate_all('rows=>rows.map(el=>+el.dataset.drag)')
    assert find('找拍黄雨衣')==[20,21]
    assert find('找拍 订阅信')==[20]
    assert find('2008-08-17 08:37')==[19,20]
    assert find('这里没有夹')==[] and selected(p)==['old','now']
    assert find('找拍 订阅信')==[20]
    p.press('#scrapFind','Enter')
    assert p.locator('.folder [data-act=pin][data-val="20"]:focus').count()==1
    p.keyboard.press('Space')
    assert selected(p)==['now','sub']
    assert find('暂借')==[22]
    p.locator('.folder [data-act=pin][data-val="22"]').click()
    assert selected(p)==['sub','migrate-3']
    t.enter('clearPins')
    assert selected(p)==[] and '暂借'==p.input_value('#scrapFind')
    assert shown(p,'.folder [data-act=pin]:focus')
    assert find('7 楼留底')==[0]
    assert find('红票')==[1]
    assert source_order(p)==saved
    p.press('#scrapFind','Escape')
    assert p.is_visible('#popup') and not p.input_value('#scrapFind')
    assert len(find(''))==len(saved)


def small(t):
    p=t.p
    pair(t)
    originals(t)
    t.cmd('settings',area='#tray ');t.cmd('size',2);t.cmd('close')
    folder(t)
    assert p.locator('#pinZone').bounding_box()['height']<675*.35
    for i,word in [(1,'找拍'),(0,'暂借')]:
        p.fill('#scrapFind',word)
        assert shown(p,f'.folder [data-act=pin][data-val="{i}"]'), '窄屏找出的原句仍藏在旧照后面'
        p.locator(f'.folder [data-act=pin][data-val="{i}"]').tap()
    assert p.locator('[data-act=inqAlbum]').evaluate('e=>e.clientHeight<2*parseFloat(getComputedStyle(e).lineHeight)'), '核题不能只剩一个字换行'
    for w,h in [(320,675),(568,320),(768,1024),(390,844)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_timeout(65)
        assert shown(p,'[data-act=inqAlbum]') and shown(p,'[data-act=clearPins]')
        assert p.evaluate("""()=>[...document.querySelectorAll('#inside,#pinZone,.pin-stage,.scrap,.rest-head')].every(el=>!el.clientWidth||el.scrollWidth<=el.clientWidth+1)"""),w
        assert p.locator('#pinZone').bounding_box()['height']<h*.48
    assert selected(p)==['sub','migrate-3']
    p.locator('[data-act=inqAlbum]').tap()
    assert p.is_visible('.inq-excerpts') and not t.active('sub')


def return_to_line(t):
    """再次摘同一句和回原处都能找回旧卡，不移动卡片。清空对照不丢正在翻的页。"""
    p=t.p
    pair(t)
    originals(t)
    p.evaluate("""()=>{S.clips.unshift(...Array.from({length:34},(_,i)=>makeClip('photo','往日留言 '+i)));persist()}""")
    saved=source_order(p)
    select(p,'[data-expand=transfer] .quote-text','暂借 2011 年晚报专题名')
    t.cmd('clip','migrate-3')
    folder(t)
    target='.folder [data-act=pin][data-val="34"]'
    assert shown(p,target),'重复摘录后没找到先前夹过的原句'
    assert source_order(p)==saved and selected(p)==['old','now']
    t.enter('origin',34)
    assert p.is_visible('[data-expand=transfer][open]')
    folder(t)
    assert shown(p,target),'核过原件回本后又要翻一遍'
    target='.folder [data-act=pin][data-val="20"]'
    p.locator(target).evaluate("el=>el.scrollIntoView({block:'center'})")
    t.enter('clearPins')
    assert shown(p,target),'清空对照后丢了原位置'
    assert source_order(p)==saved and not selected(p)


def first(t):
    t.submit_photo();t.link('quote');compare(t);t.enter('pair')
    assert t.p.locator('.scrap-tools [data-go=ledger]:focus').count()==1
    assert shown(t.p,'.scrap-tools [data-go=ledger]')
    t.p.keyboard.press('Enter')
    t.route('ledger')
    assert not t.active('path')


def last_card(t):
    """查找期间可一直取下到空本，旧词不留在空本里。"""
    p=t.p
    t.submit_photo()
    p.evaluate("S.clips=[0,1,2].map(i=>makeClip('photo','旧稿 '+i));persist()")
    folder(t)
    p.fill('#scrapFind','旧稿')
    for count in (2,1,0):
        t.cmd('discard',0)
        assert len(source_order(p))==count
    assert not p.is_visible('#scrapFind') and '还没有摘录' in p.inner_text('#inside')


if __name__=='__main__':
    with browser_pool():
        for name in sys.argv[1:] or ['change','index','small','return_to_line','first','last_card']:
            phone=name=='small'
            with game(320 if phone else 1366,675 if phone else 768,pure=name=='index',
                      is_mobile=phone,has_touch=phone,reduced_motion='reduce') as page:
                page.set_default_timeout(5000)
                globals()[name](Player(page))
                print('PASS',name,flush=True)
