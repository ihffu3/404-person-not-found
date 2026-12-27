"""重载、任务本往返、新开一夜。使用独立临时页，不把玩家存档读进测试。"""
from play import game, Player, browser_pool
from river import tap, scene

def branch(p):
    t=Player(p)
    p.evaluate("""()=>{Object.assign(S.clues,{path:true,only:true,fold:true,cite:true});
          S.river.flags.returnedPhoto=true; S.visited.push('seek','source','reprint');
          go('topic')}""")
    t.cmd('strike','time')
    p.locator('[data-act=strike][data-val=lost]').focus()
    assert p.evaluate("S.story.struck.includes('time')")
    p.reload()
    assert p.evaluate("document.activeElement?.dataset.val==='lost'"),p.evaluate('document.activeElement.outerHTML.slice(0,125)')
    t.url('bbs.qc/stool')
    assert not p.is_visible('#jobList .job-link')
    t.click('#clip')
    t.route('topic')
    assert p.evaluate("document.activeElement.dataset.val==='lost'")
    assert p.locator('[data-act=strike][data-val=time]').get_attribute('aria-pressed')=='true'
    t.url('dv.qc/show')
    p.locator('.gate-notes summary').first.click()
    assert not p.locator('.gate-notes').evaluate('d=>d.open')
    t.cmd('back')
    t.cmd('forward')
    assert not p.locator('.gate-notes').evaluate('d=>d.open')
    p.reload()
    assert not p.locator('.gate-notes').evaluate('d=>d.open')

def night(p):
    t=Player(p)
    t.cmd('moveTicket','R')
    t.submit_photo()
    t.cmd('start')
    tap(p,'simplify')
    assert p.evaluate('!QCWorld.classic()&&Q.compactReading()&&S.river.flags.free')
    t.cmd('start')
    tap(p,'tools')
    assert p.evaluate('!QCWorld.classic()&&Q.compactReading()&&!S.river.flags.free')
    t.cmd('start')
    t.cmd('reset')
    t.cmd('resetOK')
    scene(p,'opening')
    assert p.evaluate("!S.shot&&!S.ending&&Q.compactReading()&&!S.river.flags.free")
    tap(p,'skip')
    p.keyboard.press('Escape')
    tap(p,'openSettings')
    p.locator('[name=pixelMode][value=classic]').check()
    t.cmd('savePreferences')
    t.route('camera')
    t.cmd('start')
    t.cmd('storage')
    t.cmd('restoreNight');t.cmd('exchangeNight')
    t.route('photo')
    assert p.evaluate("!QCWorld.classic()&&S.shot&&S.side==='R'&&Q.compactReading()")
    p.reload()
    assert p.evaluate("S.shot&&S.side==='R'")

def migration(p):
    t=Player(p)
    p.evaluate("""()=>{const raw=newState();Object.assign(raw.river,{mode:'classic',flags:{pc:true},scene:''});
        raw.shot=true;raw.side='R';raw.tabs=[freshTab('seek',{only:true})];
        raw.visited=['photo','seek'];raw.clues.path=true;
        const s=JSON.stringify(raw);localStorage.setItem(SLOT,s);storedValue=s;lastStable=s}""")
    # 脱离写入旧档的页面，避免其 pagehide 把测试输入覆盖。
    saved=p.evaluate('localStorage.getItem(SLOT)')
    p.add_init_script("if(!sessionStorage.getItem('injected')){sessionStorage.setItem('injected','1');localStorage.setItem('qichuan.desk.1',"+repr(saved)+")}")
    p.reload()
    assert p.is_visible('.rvPrefs') and p.evaluate("S.river.flags.returnedPhoto")
    assert p.evaluate("JSON.parse(localStorage.getItem(LEGACY_COPY)).desk.side==='R'")
    p.locator('[name=pixelMode][value=story]').check()
    t.cmd('savePreferences')
    p.reload()
    assert not p.is_visible('.rvPrefs')
    assert p.evaluate("S.side==='R'&&!QCWorld.classic()&&!Q.compactReading()&&here().only")
    assert p.locator('.qr-roll .qr-stamp').count()==15
    t.cmd('start');tap(p,'replay')
    scene(p,'opening');p.reload()
    assert p.evaluate("S.shot&&S.side==='R'&&!S.river.scene&&here().only")

def desk_context(p):
    from returning import delay
    t=Player(p)
    p.evaluate("""()=>{
      Object.assign(S.clues,{consent:true,number:true,sub:true,l62:true,catalog:true,path:true,fold:true,cite:true,proof:true,terms:true});
      Object.assign(S.story,{caption:'edit',questionsOnly:true});
      S.visited.push('seek');
      go('deck')
    }""")
    for lane,n in [('A',5),('B',42)]:
        loc=p.locator('[data-tape=pos'+lane+']')
        loc.press('Home')
        for _ in range(5 if lane=='A' else 7):loc.press('PageUp')
        t.enter('reelMark',lane)
    t.number('offset',36.5)
    assert '36.5 秒' in p.inner_text('#rvFact')
    t.url('bbs.qc/stool')
    delay(p,45)
    assert '36.5 秒' in p.inner_text('#toast')
    t.click('#rvFact')
    t.route('deck')
    assert float(p.input_value('[data-tape=offset]'))==36.5 and not t.active('sync')
    t.number('offset',37)
    t.enter('reelSync')
    assert t.active('sync')
    t.enter('reelEnd')
    t.key('[data-tape=posB]','ArrowRight')
    t.number('start',49)
    assert '49.0' in p.inner_text('#rvFact')
    delay(p,45)
    assert '49.0' in p.inner_text('#toast') and not t.active('cut')
    t.url('bbs.qc/seek')
    t.link('missing')
    delay(p,45)
    assert p.is_visible('.error404') and not p.inner_text('#toast')

def bookmark(p):
    t=Player(p)
    t.url('bbs.qc/stool')
    t.cmd('star')
    assert p.is_visible('#saveOption [data-act=watchStory]')
    assert not p.evaluate('S.story.following?.includes("stl")')
    p.keyboard.press('Escape')
    assert not p.is_visible('#saveOption') and p.evaluate("S.stars.includes('stool')")
    t.cmd('star')
    t.cmd('more')
    t.cmd('star')
    assert p.is_visible('#inside [data-act=watchStory][data-val=stl]')
    t.cmd('watchStory','stl')
    assert p.evaluate("S.story.following.includes('stl')")
    t.cmd('close')
    assert p.is_visible('#jobList .job-link')
    t.cmd('star')
    assert p.is_visible('#jobList .job-link') and not p.is_visible('#saveOption')

def visitor_upgrade(p):
    import json
    t=Player(p)
    old=p.evaluate("""()=>{
        const old=newState();
        Object.assign(old.river,{mode:'classic',flags:{pc:true},scene:''});
        old.guest=true;old.side='L';old.shot=true;old.clues.path=true;
        old.tabs=[freshTab('seek',{only:true})];old.visited=['photo','seek'];
        return JSON.stringify(old)
    }""")
    p.add_init_script("if(!sessionStorage.getItem('v1')){sessionStorage.setItem('v1','1');localStorage.setItem('qichuan.desk.1',"+json.dumps(old)+")}")
    p.reload()
    assert not p.is_visible('.rvPrefs') and p.is_visible('.visitor')
    t.cmd('exitGuest')
    assert p.is_visible('.rvPrefs')
    p.check('[name=pixelMode][value=story]')
    p.check('[name=toolMode][value=auto]')
    p.check('[name=webFormat][value=short]')
    p.check('[name=watchIntro]')
    t.cmd('savePreferences')
    scene(p,'opening')
    tap(p,'skip')
    assert p.evaluate("S.side==='L'&&here().only&&!S.guest&&!S.river.flags.free&&Q.compactReading()&&!QCWorld.classic()")
    p.reload()
    assert not p.is_visible('.rvPrefs')
    assert p.evaluate('JSON.parse(localStorage.getItem(LEGACY_COPY)).desk')==json.loads(old)
    t.cmd('start');t.cmd('storage')
    with p.expect_download() as item:
        t.cmd('originalFile')
    file=item.value
    assert json.loads(file.path().read_text('utf8'))['desk']==json.loads(old)
    file.delete()

if __name__=='__main__':
    import sys
    with browser_pool():
        for key in sys.argv[1:] or ['branch','night','migration','visitor_upgrade','desk_context','bookmark']:
            with game() as p:globals()[key](p)
            print(key,'PASS',flush=True)
