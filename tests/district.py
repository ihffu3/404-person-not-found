"""离线 Edge 街坊图与长抽屉回归。直接 python -B tests/district.py，合档只取试玩赢到的照片。"""
import json
from play import browser_pool, game, Player
from desk import backup, put
from town import collect, check_shelf_size
import walk


def search(p, word):
    p.fill('#at-term',word)
    p.press('#at-term','Enter')
    return p.locator('.at-stop').evaluate_all('a=>a.map(el=>el.dataset.stop)')


def layout(p, selectors):
    over=p.locator(selectors).evaluate_all("""els=>els.filter(el=>el.scrollWidth>el.clientWidth+2)
      .map(el=>[el.id||el.className,el.scrollWidth,el.clientWidth])""")
    assert not over,over[:8]


def resize(t,w,h,n):
    t.p.set_viewport_size({'width':w,'height':h})
    t.cmd('settings',area='#tray ');t.cmd('size',n);t.cmd('close')


def atlas(t):
    p=t.p
    t.url('nav.qc/atlas')
    rows=p.evaluate('Q.atlasEntries()')
    assert len(rows)==111 and not any(r['replies'] for r in rows)
    assert not p.evaluate("""()=>{const rows=Q.atlasEntries();return rows.flatMap(r=>
        [r.start,r.play].filter(id=>Q.streetAt(splitPlace(id),rows)!==r))}""")
    assert not p.evaluate("Q.streetAt({id:'photo',anchor:'waniWash-4'})")
    assert p.evaluate("Q.streetAt(splitPlace('trnDesk-8'))?.key!=='wth'")
    for kind in ['look','make','game','show','visit']:
        t.enter('atlasKind',kind)
        expected=[r['key'] for r in rows if r['kind']==kind]
        assert expected and p.locator('.at-stop').evaluate_all('a=>a.map(el=>el.dataset.stop)')==expected
    assert all(r['kind'] for r in rows)
    t.enter('atlasKind','pick')
    assert p.locator('.at-stop').count()==3
    t.link('glwDesk','.at-actions ');t.route('glwDesk')
    t.enter('atlasReturn','glw');t.route('atlas')
    assert p.locator('.at-stop').count()==3
    t.enter('atlasKind','all')
    for w,key in [('糖罐','wth'),('雪花球','wth'),('一小團藍 糖罐','wth'),('透明伞','umb'),
                  ('火车票','trn'),('纸电影','grt'),('栅格卡','grt'),('柵格卡','grt'),('横幅','glw'),
                  ('螢火蟲','fly'),('16路','bus'),('我想玩打算盘','abc'),('2016年 看弹幕','cmb')]:
        assert search(p,w)==[key],w
        assert not p.locator('.at-letter').count()
    assert 'mdm' in search(p,'拨号')
    for q in ['车站旁有一只糖罐','玻璃球里的晚自习','蓝手套上最后一点雪','短铅笔 弹幕']:
        assert not search(p,q),q
    assert search(p,'糖罐')==['wth']
    t.enter('atlasArea',3)
    assert not p.locator('.at-stop').count()
    t.enter('atlasFull');t.route('search')
    assert p.input_value('#filter [name=q]')=='糖罐'
    t.cmd('back');t.route('atlas')
    assert p.input_value('#at-term')=='糖罐'
    t.enter('atlasWiden')
    assert p.is_visible('[data-stop=wth]')
    t.enter('atlasKind','look');t.enter('atlasMode','new')
    p.reload();assert p.is_visible('[data-stop=wth]') and p.input_value('#at-term')=='糖罐'
    t.link('wthSky','.at-actions ');t.route('wthSky')
    assert p.evaluate("Q.streetAt().key==='wth'&&!Q.streetAt().new&&!Q.streetAt().more")
    t.enter('watchStory','wth')
    assert p.evaluate("Q.streetAt().more")
    t.cmd('notebook');t.enter('pauseStory','wth')
    assert not p.locator('.job-row[data-job=wth]').count()
    t.cmd('close');p.reload()
    assert p.evaluate("!Q.streetAt().more && !Q.streetAt().new")
    t.enter('watchStory','wth')
    assert p.evaluate("Q.streetAt().key==='wth'&&Q.streetAt().more")
    t.enter('atlasReturn','wth');t.enter('atlasMode','more')
    assert p.is_visible('[data-stop=wth] .at-again')
    for w,h,n in [(320,675,1),(320,675,2),(390,844,2),(1366,768,1)]:
        resize(t,w,h,n)
        assert search(p,'雪花球')==['wth']
        layout(p,'#paper,.at-stop,.at-kind,.at-tabs,.at-ask')
        q='<ui>   '+'x'*37
        assert not search(p,q)
        assert not p.locator('.at-blank ui').count()
        assert q in p.text_content('[data-act=atlasFull]')
        layout(p,'#paper,.at-blank,.at-blank button')
        t.enter('atlasFull');t.route('search')
        assert p.input_value('#filter [name=q]')==q
        t.cmd('back');t.route('atlas')
    t.url('u.wind/me')
    assert p.locator('.den-print').count()==3 and not p.locator('.den-scopes,#den-find').count()
    print('开局物件、玩法分类、回信隔离、原词搜索和窄屏往返通过',flush=True)


def drawer(t,combined):
    p=t.p
    data=json.loads(backup(t))
    data['desk']['tasks'].update(combined)
    put(p,json.dumps(data).encode());t.cmd('loadOK')
    t.url('nav.qc/atlas');t.enter('atlasMode','echo')
    assert search(p,'一小團藍 糖罐')==['wth']
    t.link('trnDesk-8','.at-actions ')
    assert p.evaluate("Q.streetAt()?.key==='wth'")
    t.cmd('back')
    check_shelf_size(t)
    t.url('u.wind/me');t.enter('denJump')
    prints=p.locator('.den-print')
    keys=lambda:prints.evaluate_all('a=>a.map(el=>el.dataset.val)')
    field=p.locator('#den-find')
    t.enter('denPage',1);t.enter('denScope','shown')
    assert set(keys())=={'leaf','mug','fan'} and not p.locator('[data-act=denPage]').count()
    t.enter('denMode','replay')
    assert not keys() and p.is_visible('.den-empty')
    t.enter('denScope','away');field.fill('一小團藍 糖罐')
    assert keys()==['wth']
    field.press('Enter');p.keyboard.press('Enter');t.route('wthSky')
    t.enter('denExit');t.route('den')
    assert keys()==['wth'] and field.input_value()=='一小團藍 糖罐'
    assert p.evaluate("document.activeElement.dataset.val==='wth'&&here().denScope==='away'")
    t.enter('denMode','sill');t.enter('denPut','wth')
    assert not keys() and p.is_visible('.den-empty')
    t.enter('denScope','shown')
    assert keys()==['wth']
    field.press('Escape')
    assert set(keys())=={'leaf','mug','fan','wth'}
    t.enter('denAway')
    assert set(keys())=={'leaf','mug','fan'}
    t.enter('denScope','away')
    field.fill('栅格卡');assert keys()==['grt']
    t.link('roll');t.cmd('back')
    assert field.input_value()=='栅格卡' and keys()==['grt']
    p.reload();assert not field.input_value() and p.evaluate("here().denScope==='away'")
    t.enter('denScope','all')
    for w,h,n in [(320,675,1),(320,675,2),(390,844,2),(1366,768,1)]:
        resize(t,w,h,n);t.enter('denJump')
        for scope in ('shown','away','all'):
            t.enter('denScope',scope)
            layout(p,'#paper,.den-scopes,.den-look,.den-btn,.den-grid,.den-print')
            assert p.evaluate('document.activeElement.dataset.val')==scope
    t.url('nav.qc/correction');t.cmd('guestSearch');t.url('nav.qc/atlas')
    assert search(p,'糖罐')==['wth']
    assert not p.locator('.at-letter,.at-book,.at-again').count()
    assert not search(p,'车站旁有一只糖罐')
    assert p.evaluate("!Q.streetAt(splitPlace('trnDesk-8'))&&!Q.atlasEntries().length")
    t.url('u.wind/me')
    assert not p.locator('.den-print,.den-scopes,#den-find').count()
    print('旧信、合档、窗台摆放、抽屉筛选、键盘重玩、游客隔离通过',flush=True)


def main():
    with game() as page:
        atlas(Player(page))
    combined={}
    for case in (walk.weatherglobe,walk.paperfilm,walk.keepsakes,walk.stools,walk.pond,
                 walk.street,walk.race,walk.screen,walk.window,walk.banners,walk.moth,
                 walk.sewing,walk.pennant,walk.impression,walk.corner,walk.fishframes,
                 walk.bus,walk.rehearse,walk.waterline,walk.chess,walk.studio,walk.pairs):
        combined.update(collect(case))
    with game() as page:
        drawer(Player(page),combined)


if __name__=='__main__':
    with browser_pool():main()
