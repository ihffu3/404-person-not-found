"""剪贴簿的出处、交接簿选行和并排查看。在隔离的离线 Edge 中运行。"""
import sys
from play import Player,browser_pool,game
from scraps import compare
from ticket_touch import unbroken


def folder(t):
    t.cmd('folder',area='#status ')


def clips(p):
    assert p.evaluate('checkState(S)')
    return p.evaluate('S.clips')


def seventh(t):
    t.submit_photo()
    t.link('quote')
    compare(t)
    t.cmd('pair')
    assert t.p.evaluate("S.clips.length===2 && S.clips[0].via==='quote'")


def print_sample(t):
    t.cmd('whole','photo')
    t.link('imprRun')
    t.link('imprLight')
    for i in (0,1,1,3,3,5,4,5):
        t.cmd('imprPick',i)
    t.cmd('imprFlip')
    t.cmd('imprClip')


def independent(t):
    """从七楼取图，固定后再夹入丁师傅的六联试样。"""
    p=t.p
    seventh(t)
    t.cmd('pin',0)
    original=clips(p)
    t.cmd('close')
    print_sample(t)
    allclips=clips(p)
    assert len(allclips)==3 and allclips[1:]==original,'照相馆试样覆盖了七楼留底'
    assert allclips[0]['via']=='imprLight' and allclips[0]['key']!=original[0]['key']
    assert p.evaluate('S.pins')==[original[0]['key']]
    t.cmd('imprClip')
    assert clips(p)==allclips
    t.cmd('imprFlip')
    assert not p.is_visible('.imprTag')
    folder(t)
    assert '7 楼留底' in p.inner_text('#pinZone')
    t.enter('pin',0)
    stage=p.locator('.pin-stage[data-count="2"]')
    assert stage.locator('article').count()==2
    assert all(s in stage.inner_text() for s in ['7 楼','20:31','六联试样','20:23','/beizhan/today.jpg'])
    assert '同一' in p.inner_text('#pinZone') and '原件' not in p.inner_text('#pinZone')
    saved=p.evaluate('S.pins')
    for article,detail in zip(stage.locator('article').all(),['引用自 老贺','柜台试样']):
        article.locator('details.scrap-original summary').press('Enter')
        assert detail in article.inner_text()
    assert clips(p)==allclips
    t.cmd('close')
    p.reload()
    folder(t)
    assert p.evaluate('S.pins')==saved and clips(p)==allclips
    t.cmd('origin',1);t.route('quote')
    folder(t)
    t.cmd('origin',0);t.route('imprLight')
    assert p.is_visible('.imprTag'),'回到六联试样时没有翻到夹过的背印'
    assert '20:23' in p.inner_text('.imprTag')


def select_text(p,word,last=False):
    """只圈出登记行中间的几个字，走玩家使用的原生文本选区。"""
    p.locator('[data-expand=ledger] blockquote').evaluate("""(el,[text,last])=>{
      const root=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),points=[];
      while(root.nextNode()){
        const node=root.currentNode;
        for(let i=node.data.indexOf(text);i>=0;i=node.data.indexOf(text,i+text.length))points.push([node,i])
      }
      const [node,i]=points.at(last?-1:0);
      const s=getSelection();s.removeAllRanges();s.setBaseAndExtent(node,i,node,i+text.length)
    }""",[word,last])
    p.wait_for_timeout(70)
    assert p.evaluate('selectedText?.text')==word


def ledger(t):
    p=t.p
    t.submit_photo()
    t.url(p.evaluate("address('ledger')"))
    t.route('ledger')
    t.click('#r-ledger > .rvBehind > summary')
    rows=p.evaluate("R.ledger.detail.split('\\n')")
    t.cmd('clip','ledger')
    whole=clips(p)[0]['quote']
    assert all(row in whole for row in rows) and whole.count('/beizhan/today.jpg')==2,'只摘到了交接簿的开头'
    for i,value in [(0,'今日一图'),(2,'重拍组来稿'),(3,'今日一图')]:
        select_text(p,value,i==3)
        t.cmd('clip','ledger')
        item=clips(p)[0]
        assert rows[i] in item['quote'] and '/beizhan/today.jpg' in item['quote'],item
        assert all(row not in item['quote'] for j,row in enumerate(rows) if i!=j)
        assert item['at']==rows[i][:16]
    select_text(p,'选用「同一把长椅」')
    t.cmd('clip','ledger')
    assert len(clips(p))==4
    p.reload();folder(t)
    card=p.locator('[data-drag="0"]')
    card.locator('details.scrap-original summary').press('Enter')
    assert all(row in card.inner_text() for row in rows)
    assert rows[3] in card.locator('details.scrap-original mark').inner_text()
    t.cmd('origin',0);t.route('ledger')
    assert p.locator('[data-expand=ledger] blockquote').is_visible()


def crop(t):
    t.cmd('zoom')
    t.cmd('crop')
    t.cmd('cropAt','old:330:112')


def receipt(t):
    """从桌面翻出的收据圈字，不能错夹到原簿里同名的 2008 年登记。"""
    p=t.p
    seventh(t)
    t.link('ledger')
    t.click('[data-w=replacement]')
    assert p.is_visible('.ticketRecord'), '在收据和原簿之间切换前，收据需能真实选中'
    p.locator('.ticketRecord span').evaluate("""el=>{
      const s=getSelection(),n=el.firstChild;
      s.removeAllRanges();s.setBaseAndExtent(n,0,n,4)
    }""")
    p.wait_for_timeout(70)
    assert p.evaluate("selectedText?.text")=='今日一图'
    t.key('#r-ledger > .rvBehind > summary','Enter')
    assert p.is_visible('[data-expand=ledger] blockquote')
    t.cmd('clip','ledger')
    assert clips(p)[0]['quote']==p.evaluate("R.ledger.detail.split('\\n').at(-1)")
    select_text(p,'停更')
    t.cmd('clip','ledger')
    item=clips(p)[0]
    assert item['at']=='2008-08-17 06:00' and '/beizhan/today.jpg' in item['quote']
    assert p.evaluate('checkState(unpack(JSON.stringify(S)))')


def matching_crops(t):
    p=t.p
    t.submit_photo()
    t.link('quote')
    crop(t)
    original=clips(p)[0]
    t.cmd('pin',0);t.cmd('close')
    t.url('paper.qc/offline')
    crop(t)
    old=clips(p)
    assert len(old)==2 and old[1]==original and old[0]['via']=='offline' and old[0]['key']!=old[1]['key']
    t.cmd('close');crop(t)
    assert clips(p)==old
    t.cmd('pin',0)
    stage=p.locator('.pin-stage[data-count="2"]')
    assert all(s in stage.inner_text() for s in ['20:31','21:04','288 × 122','7 楼'])
    for card in stage.locator('article').all():
        card.locator('summary').press('Space')
        raw=card.locator('.scrap-original canvas')
        raw.wait_for(state='visible')
        assert raw.evaluate("""el=>{
          const a=el.getContext('2d').getImageData(0,0,432,182).data;
          const b=imgSets.old.getContext('2d').getImageData(0,0,432,182).data;
          return a.every((v,i)=>b[i]===v)
        }"""),'展开局部应看到原图'
        card.locator('summary').press('Space')
        assert not raw.is_visible()
    assert not t.active('compared') and clips(p)==old
    t.cmd('origin',1);t.route('quote')
    folder(t);t.cmd('origin',0);t.route('offline')


def read_only(t):
    """交接簿和一张旧图放在一起只供查阅，不等同于对照了两年照片。"""
    p=t.p
    t.submit_photo();t.link('quote')
    crop(t)
    t.cmd('pin',0);t.cmd('close')
    t.url(p.evaluate("address('ledger')"))
    t.click('#r-ledger > .rvBehind > summary')
    select_text(p,'收到「同一把长椅」')
    t.cmd('clip','ledger')
    folder(t)
    old=p.evaluate('[S.clues,S.tasks,S.story,S.mail,S.clips]')
    t.cmd('pin',0)
    assert '并排查看' in p.inner_text('#pinZone')
    assert not t.active('compared') and not t.active('path')
    t.key('.pin-stage article[data-drag="0"] summary','Enter')
    assert '2023-08-16 18:52' in p.inner_text('.pin-stage mark')
    assert old==p.evaluate('[S.clues,S.tasks,S.story,S.mail,S.clips]')
    assert p.locator('.scrap-tools [data-go=ledger]').count()==1,'对照台上缺少回原簿核对的入口'
    t.link('ledger','.scrap-tools ');t.route('ledger')
    assert not t.active('compared') and not t.active('path')


def previous_key(t):
    """带 via 但仍使用原来键名的旧卡，即便没有 pagePos，也能沿出处回去。"""
    p=t.p
    t.submit_photo()
    t.url('paper.qc/offline')
    p.evaluate("""()=>{
      const old={id:'old',image:1,quote:R.offline.text,key:'old#'+R.old.text+'#image',
        via:'offline',at:R.offline.at,source:'offline',author:R.offline.author};
      S.clips=[old];S.pins=[old.key];persist()
    }""")
    legacy=clips(p)[0]
    p.reload()
    compare(t);t.cmd('pair')
    assert len(clips(p))==2 and clips(p)[1]==legacy
    assert p.evaluate('S.pins')==[legacy['key']]
    t.cmd('origin',1);t.route('offline')
    t.url(p.evaluate("address('quote')"));t.cmd('compare');t.cmd('pair')
    assert len(clips(p))==3 and clips(p)[2]==legacy and clips(p)[0]['via']=='quote'
    t.cmd('compare')
    assert '晚报图袋' in p.inner_text('#rvThen'),'从固定卡叠图应保留该卡的出处'
    t.cmd('pair')
    assert len(clips(p))==3 and clips(p)[2]==legacy and p.evaluate('S.pins')==[legacy['key']]


def single(t):
    """不先作答、不必夹重拍照，也能把四份存件分别放进本子。"""
    p=t.p
    t.submit_photo();t.link('quote')
    for i,via in enumerate(['quote','old','offline']):
        if i:t.url(p.evaluate('v=>address(v)',via))
        t.cmd('zoom')
        assert p.is_visible('#rvClipWhole'),'看原件时没有直接夹这一张的入口'
        t.key('#rvClipWhole','Enter')
        cards=clips(p)
        assert len(cards)==i+1 and cards[0]['via']==via and cards[0].get('x') is None
        assert not t.active('compared') and not t.active('pair')
        if i==0:t.cmd('pin',0)
        t.cmd('close')
    t.url(p.evaluate("address('quote')"));print_sample(t)
    t.link('ledger')
    t.cmd('zoom','old')
    assert '20:23' in p.inner_text('#inside')
    p.locator('#rvClipWhole').click()
    saved=clips(p)
    assert [c['via'] for c in saved]==['imprLight','offline','old','quote']
    assert len({c['key'] for c in saved})==4 and p.evaluate('S.pins')==[saved[-1]['key']]
    assert not t.active('compared') and not t.active('pair')
    t.cmd('close');p.reload()
    for i,c in enumerate(saved):
        folder(t);t.cmd('origin',i);t.route(c['via'])
        if c['via']!='imprLight':
            section='quoteSource' if c['via']=='quote' else c['via']
            assert p.is_visible(f'[data-expand={section}] blockquote'),section
        assert clips(p)==saved


def full_book(t):
    p=t.p
    seventh(t)
    t.cmd('pin',0);t.cmd('pin',1);t.cmd('close')
    p.evaluate("""()=>{
      S.clips.push(...Array.from({length:197},(_,i)=>makeClip('photo','保留 '+i)));
      persist()
    }""")
    initial=clips(p)
    protected=p.evaluate('S.pins')
    t.url('paper.qc/offline');t.cmd('compare');t.cmd('pair')
    stored=clips(p)
    assert len(stored)==200 and stored[0]['via']=='offline' and stored[1:]==initial
    t.cmd('close');p.reload();t.cmd('compare');t.cmd('pair')
    assert clips(p)==stored and p.evaluate('S.pins')==protected
    t.cmd('close')
    t.url(p.evaluate("address('old')"));t.cmd('compare');t.cmd('pair')
    assert '空位' in p.inner_text('#insideToast') and clips(p)==stored
    t.cmd('close');t.cmd('zoom');t.cmd('crop');t.cmd('cropAt','old:330:112')
    assert '已满' in p.inner_text('#insideToast') and clips(p)==stored and p.evaluate('S.pins')==protected


def touch(t):
    p=t.p
    seventh(t)
    p.locator('[data-act=pin][data-val="0"]').tap()
    t.cmd('close')
    print_sample(t)
    t.cmd('settings',area='#tray ');t.cmd('size',2);t.cmd('close')
    folder(t)
    p.locator('[data-act=pin][data-val="0"]').tap()
    for w,h in [(390,844),(320,675),(568,320),(768,1024)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_timeout(120)
        assert p.locator('.pin-stage[data-count="2"] article').count()==2
        unbroken(p,'.pin-stage [data-drag="0"] .scrap-top b','六联试样')
        unbroken(p,'.pin-stage [data-drag="0"] blockquote','六联试样')
        for card in p.locator('.pin-stage article').all():
            details=card.locator('details.scrap-original')
            details.locator('summary').tap()
            assert details.evaluate('el=>el.open')
            excess=p.evaluate("""()=>[...document.querySelectorAll('#inside,#pinZone,.pin-stage,.scrap,.scrap-original,.scrap-original>div')].filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+1).map(el=>[el.className,el.scrollWidth,el.clientWidth])""")
            assert not excess,(w,excess)
            details.locator('summary').tap()
            assert not details.evaluate('el=>el.open')
        assert p.evaluate('S.pins.length===2 && checkState(S)')
    saved=p.evaluate('[S.pins,S.clips]')
    t.cmd('close')
    p.set_viewport_size(dict(width=320,height=675))
    t.url(p.evaluate("address('quote')"))
    p.locator('#view').tap()
    assert p.locator('#inside').evaluate('el=>el.scrollWidth<=el.clientWidth+1')
    p.locator('#rvClipWhole').tap()
    assert p.is_visible('.pin-stage') and p.evaluate('[S.pins,S.clips]')==saved


def visitor(t):
    p=t.p
    seventh(t)
    t.cmd('pin',0);t.cmd('close')
    saved=p.evaluate('[S.pins,S.clips]')
    t.url('nav.qc/correction');t.cmd('guestSearch')
    assert p.evaluate('S.guest')
    t.url(p.evaluate("address('quote')"))
    t.cmd('zoom')
    assert not p.locator('#rvClipWhole,#inside [data-act=crop],#inside [data-act=pair]').count()
    t.cmd('close')
    p.evaluate("album()")
    assert not p.locator('.scrap,[data-act=origin],.scrap-original').count()
    assert saved==p.evaluate('[S.pins,S.clips]') and p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for case in sys.argv[1:] or ['independent','ledger','receipt','matching_crops','read_only','previous_key','single','full_book','touch','visitor']:
            mobile=case=='touch'
            with game(390 if mobile else 1366,844 if mobile else 768,has_touch=mobile,is_mobile=mobile,
                      pure=case in ('read_only','touch','visitor')) as page:
                page.set_default_timeout(5000)
                page.evaluate('S.quiet=true')
                globals()[case](Player(page))
                print('PASS',case,flush=True)
