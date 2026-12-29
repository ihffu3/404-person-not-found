"""在临时离线 Edge 会话中复测存档、跨窗口及声音。个人备份只在会话内读回。"""
from play import *
import json

def backup(t):
    t.cmd('more')
    t.cmd('storage')
    with t.p.expect_download() as grab:
        t.cmd('export')
    blob=grab.value.path().read_bytes()
    t.cmd('close')
    return blob

def put(p,blob):
    p.set_input_files('#import',dict(name='check.json',mimeType='application/json',buffer=blob))

def conflict():
    with game() as p:
        t=Player(p)
        t.submit_photo()
        t.link('quote')
        other=p.context.new_page()
        other.set_default_timeout(2500)
        other.goto(FILE.as_uri())
        tt=Player(other)
        tt.url('u.wind/cabbage')
        tt.cmd('adopt')
        t.url('bbs.qc/lost/3716')
        assert p.evaluate('conflict&&!storageOK&&Q.audio.count===0')
        assert '暂停自动保存' in p.inner_text('#warning')
        assert p.evaluate("JSON.parse(localStorage.getItem(SLOT)).pet")
        data=json.loads(backup(t))
        assert data['desk']['tabs'][0]['stack'][-1]['id']=='seek' and not data['desk']['pet']
        t.cmd('storage',area='#warning ')
        t.cmd('freshCopy')
        t.cmd('freshOK')
        p.wait_for_load_state()
        p.locator('#paper[data-page=cabbage]').wait_for()
        assert p.evaluate('S.pet&&!conflict&&storageOK')
        other.close()
        p.reload()
        t.route('cabbage')
        assert p.evaluate('S.pet&&!conflict')
    print('Two windows passed',flush=True)

def storage():
    with game() as p:
        t=Player(p)
        t.cmd('moveTicket','R')
        t.submit_photo()
        t.link('quote')
        t.cmd('compare')
        t.keep_pair()
        t.cmd('close')
        t.cmd('star')
        t.cmd('settings',area='#tray ')
        t.cmd('size',1.25)
        t.cmd('mute')
        t.cmd('close')
        t.url('u.wind/cabbage')
        t.cmd('greet')
        p.fill('#greetingText','试留一枚蓝色脚印。')
        p.locator('#postForm .primary').click()
        assert '蓝色脚印' in p.inner_text('.postNote')
        t.cmd('adopt')
        t.cmd('more')
        t.cmd('newtab')
        t.url('dv.qc/show')
        t.cmd('closeTab',1)
        t.cmd('more')
        t.cmd('restore',0)
        t.route('show')
        p.evaluate('checkpoint()')
        blob=backup(t)
        t.url('fm.qc/weather')
        for test in [b'not a save',b'{"v":1}',b'{"__proto__":"invalid"}']:
            put(p,test)
            p.locator('#toast').filter(has_text='损坏').wait_for()
            t.route('weather')
        x=json.loads(blob)
        assert x['postbox'] and x['desk']['side']=='R'
        x['desk']['tasks']['lab']='无效进度'
        put(p,json.dumps(x).encode())
        t.route('weather')
        assert not p.is_visible('[data-act=loadOK]')
        put(p,blob)
        t.cmd('loadOK')
        t.route('show')
        p.reload()
        t.route('show')
        assert p.evaluate("S.sound.all&&S.size===1.25&&S.pet&&!!before&&S.clips.length===2&&S.stars.includes('quote')&&S.tabs.length===2")
        t.cmd('switch',0)
        assert '蓝色脚印' in p.inner_text('#paper')
        t.url('nav.qc/correction')
        t.cmd('guestSearch')
        t.url('u.wind/cabbage')
        assert '蓝色脚印' not in p.inner_text('#paper')
        t.url('bbs.qc/sub')
        assert '值班席' in p.inner_text('#paper')
        t.cmd('exitGuest')
        t.url('bbs.qc/lost/3716')
        p.add_init_script("""if(!sessionStorage.corrupt){localStorage.setItem('qichuan.desk.1','bad');sessionStorage.corrupt='1'}""")
        p.reload()
        assert '已恢复' in p.inner_text('#warning')
        assert p.evaluate('S.pet&&!!before&&storageOK&&checkState(S)')
    with game(init="Object.defineProperty(window,'localStorage',{get(){throw new Error('denied')}})") as p:
        t=Player(p)
        assert p.is_visible('#warning') and '无法自动存档' in p.inner_text('#warning')
        t.submit_photo()
        t.route('photo')
        assert json.loads(backup(t))['desk']['shot']
    print('Save, import, recovery and unavailable storage passed',flush=True)

PROBE="""window.usedAudio=[];window.bellTimes=[];
const oldStart=AudioBufferSourceNode.prototype.start;
AudioBufferSourceNode.prototype.start=function(...args){bellTimes.push(args[0]*1000);return oldStart.apply(this,args)};
const oldAudio=Audio;
window.Audio=function(...args){const x=new oldAudio(...args);usedAudio.push(x);return x};"""

def broadcast():
    # 试播节目只有公开甲片。调节环境声时，已排入播放器的两个钟点也要受控。
    monitor=PROBE+"""window.mixed=[];
    const oldGain=AudioContext.prototype.createGain;
    AudioContext.prototype.createGain=function(...args){const g=oldGain.apply(this,args);mixed.push(g);return g};"""
    with game(init=monitor) as p:
        t=Player(p)
        t.cmd('shoot');t.url('fm.qc/spnMixer');t.cmd('spnSide',1)
        t.cmd('spnPlay')
        p.wait_for_timeout(550)
        assert p.evaluate("bellTimes.length===2 && Math.abs(bellTimes[1]-bellTimes[0]-800)<.01")
        t.cmd('settings',area='#tray ');t.key('#s-world','Home')
        p.wait_for_timeout(250)
        assert p.evaluate("mixed.length>=2&&mixed.slice(-2).every(g=>g.gain.value<.001)")
        t.key('#s-world','End');p.wait_for_timeout(180)
        assert p.evaluate("mixed.slice(-2).every(g=>Math.abs(g.gain.value-.69)<.001)")
        t.key('#s-world','Home');t.cmd('close');t.cmd('hide',area='#tray ')
        p.wait_for_timeout(440)
        assert p.evaluate('Q.audio.count===0')
        t.cmd('hide',area='#tray ');t.cmd('spnHead');t.cmd('spnPlay')
        for _ in range(58):
            if p.evaluate("S.tasks.spn.pos[1]===100"):break
            p.wait_for_timeout(210)
        assert p.evaluate("S.tasks.spn.pos[1]===100&&bellTimes.length===2")
        assert '甲片' in p.inner_text('[data-spn-words]')
        assert '后窗女声' not in p.inner_text('#paper')
        print('Public broadcast passed',flush=True)

def sound():
    with game(init=PROBE) as p:
        t=Player(p)
        t.cmd('shoot')
        t.url('fm.qc/deck')
        p.wait_for_timeout(500)
        for _ in range(4):t.key('[data-tape=posA]','PageUp')
        t.cmd('reelPlay')
        p.wait_for_timeout(2000)
        assert p.evaluate('bellTimes.length===2&&Math.abs(bellTimes[1]-bellTimes[0]-800)<.01')
        t.cmd('hide',area='#tray ')
        p.wait_for_timeout(510)
        assert p.evaluate('Q.audio.count===0')
        for _ in range(6):
            t.cmd('hide',area='#tray ')
            t.cmd('hide',area='#tray ')
        assert p.evaluate('usedAudio.every(x=>!x.error)&&new Set(usedAudio.map(x=>x.src)).size===usedAudio.length')
        t.cmd('settings',area='#tray ')
        t.cmd('mute')
        t.cmd('close')
        assert p.evaluate('S.sound.all&&Q.audio.count===0')
        p.reload()
        assert p.evaluate('S.sound.all&&S.hidden')
    with game(init=PROBE) as p:
        t=Player(p)
        # 即使旧档停在凳脚响的前一秒，缺委托时也不能预放。甲片公共轴 17 秒即乙卷 54 秒。
        p.evaluate("""S.clues={consent:true,l62:true,catalog:true,sync:true};
            Object.assign(S.track,{tail:true,channel:'B',head:17,offset:37})""")
        t.url('fm.qc/deck')
        assert p.inner_text('[data-tape=timeB]')=='00:47.0' and not p.evaluate('S.track.tail')
        assert not p.evaluate("usedAudio.some(x=>x.src.endsWith('stool.wav')&&x.currentTime>0)")
        t.link('terms','.qc-deck ');t.enter('agree');t.link('deck')
        t.key('[data-tape=posB]','ArrowRight')
        t.key('[data-tape=posB]','PageUp')
        for _ in range(9):t.key('[data-tape=posB]','ArrowRight')
        assert p.inner_text('[data-tape=timeB]')=='00:54.0'
        t.cmd('reelPlay')
        p.wait_for_timeout(1400)
        assert p.evaluate("usedAudio.some(x=>x.src.endsWith('stool.wav')&&x.currentTime>0&&x.volume>0)")
        t.cmd('hide',area='#tray ')
        p.wait_for_timeout(650)
        assert p.evaluate('Q.audio.count===0')
    print('Clock, cue, asset reuse and silent restore passed',flush=True)

def wait_effect(page,name):
    """冷启动时先等音频时钟走动，解码完成或 play() 已返回都不能代替实际开声。"""
    began=time.monotonic()
    while True:
        sample=page.evaluate("""name=>usedAudio.filter(a=>a.tag===name).map(a=>({
            time:a.currentTime,volume:a.volume,playing:!a.paused,ready:a.readyState,error:a.error?.code
        }))""",name)
        elapsed=time.monotonic()-began
        if any(x['time']>0 and x['playing'] and x['volume']>0 and x['ready']>=2 and not x.get('error') for x in sample):
            print('音频时钟起动',name,round(elapsed*1000),'ms',flush=True)
            return
        if elapsed>=2.5 or any(x.get('error') for x in sample):
            raise AssertionError((name,elapsed,sample))
        page.wait_for_timeout(20)


def foley():
    with game(init=PROBE) as p:
        t=Player(p)
        def played(name,volume):
            data=p.evaluate("""name=>usedAudio.filter(x=>x.tag===name).map(x=>[x.volume,x.currentTime,x.paused,!!x.error])""",name)
            assert len(data)==1 and abs(data[0][0]-volume)<1e-5 and data[0][1]>0 and not data[0][2] and not data[0][3],(name,data)
        def started(name,volume):
            wait_effect(p,name)
            played(name,volume)
        t.url('fm.qc/nctEdit')
        t.cmd('nctPad',11)
        started('beans',.35*.69)
        t.cmd('nctPad',23)
        started('spoon',.35*.64)
        p.wait_for_timeout(300)
        t.cmd('nctSolo',5)
        started('beans',.35*.69)
        played('spoon',.35*.64)
        t.url('bbs.qc/ponyBoard')
        p.wait_for_timeout(155)
        assert p.evaluate("usedAudio.filter(x=>['spoon','beans'].includes(x.tag)).every(x=>x.paused)")
        t.cmd('ponyJump',12)
        assert not p.evaluate("usedAudio.some(x=>x.tag==='horse')")
        t.cmd('ponyJump',11)
        started('horse',.35*.56)
        t.url('u.wind/ponyRoom');t.cmd('ponyEar')
        started('snip',.35*.53)
        t.cmd('greet');p.locator('#postForm .primary').click();t.cmd('postCheck')
        started('chime',.35*.39)
        t.cmd('settings',area='#tray ');t.key('#s-keys','Home');t.key('#s-world','Home')
        t.cmd('close')
        p.wait_for_timeout(210)
        assert p.evaluate("usedAudio.filter(x=>['spoon','beans','horse','chime','snip'].includes(x.tag)&&!x.paused).every(x=>x.volume===0)")
        t.url('fm.qc/nctEdit');t.cmd('nctSolo',5)
        p.wait_for_timeout(170)
        assert p.evaluate("usedAudio.filter(x=>['spoon','beans'].includes(x.tag)).every(x=>x.paused)")
        t.cmd('hide',area='#tray ')
        p.wait_for_timeout(540)
        assert p.evaluate('Q.audio.count===0')
    print('Foley sources, overlap, leaving and separate controls passed',flush=True)

def bells():
    with game(init=PROBE) as p:
        t=Player(p)
        t.url('dv.qc/choRide')
        # 在每拍起音时检验音量。休止符会在 55 毫秒内淡出，途中音量应当变化。
        p.evaluate("""()=>{
            window.starts=[];
            const play=HTMLMediaElement.prototype.play;
            HTMLMediaElement.prototype.play=function(...args){
                if(this.tag==='cycle')starts.push([this.playbackRate,this.preservesPitch,this.volume]);
                return play.apply(this,args);
            }
        }""")
        t.cmd('choPlay','example')
        sounded=set()
        for _ in range(80):
            sounded.update(p.evaluate("""()=>usedAudio.filter(a=>a.tag==='cycle'&&!a.paused&&a.currentTime>0&&!a.error).map(a=>a.playbackRate)"""))
            if len(sounded)==3:break
            p.wait_for_timeout(50)
        starts=p.evaluate('starts')
        assert {n for n,_,_ in starts}==sounded=={.70,.875,1.05},(starts,sounded)
        assert all(not preserve and abs(vol-.35*.46)<.001 for _,preserve,vol in starts),starts
        t.link('choPin')
        p.wait_for_timeout(190)
        assert p.evaluate("usedAudio.filter(a=>a.tag==='cycle').every(a=>a.paused)")
        t.cmd('settings',area='#tray ');t.cmd('mute');t.cmd('motion');t.cmd('close')
        t.link('choRide')
        t.cmd('choPlay','example')
        assert '第 1 拍' in p.inner_text('.choWord')
        p.wait_for_timeout(770)
        assert '第 1 拍' in p.inner_text('.choWord')
        for i in range(7):t.cmd('choPlay','example')
        assert '到家' in p.inner_text('.choWord')
        assert p.evaluate("Q.audio.count===0")
        print('Three bicycle bell notes, caption stepping and stop passed',flush=True)

def jukebox():
    with game(init=PROBE) as p:
     t=Player(p);c=t.cmd;e=p.evaluate
     t.url('fm.qc/jukPlay');c('jukSelect',2);c('jukFlip')
     for i in [0,1,3]:
      c('jukSelect',i);c('jukAdd')
     c('jukList')
     seen=[]
     for t1 in range(115):
      p.wait_for_timeout(500)
      k,n,state,title=e("""()=>[S.tasks.juk.cut,S.tasks.juk.at,usedAudio.filter(x=>['home','room','late','waltz'].includes(x.tag)&&x.volume>0&&!x.paused).map(x=>x.tag),paper.querySelector('.juk-note').textContent]""")
      assert len(state)<=1,(t1,state)
      if state and state[0] not in seen:
       seen+=state;print(t1,seen,k,n,flush=True)
      if '放完' in title:
       print('ended',title,k,n,flush=True);break
     assert seen==['room','late','waltz'] and '放完' in title
     c('jukSelect',2);c('jukPlay');p.wait_for_timeout(950)
     assert e("usedAudio.some(a=>a.tag==='home'&&!a.paused&&a.currentTime>0.1)")
     c('settings',area='#tray ');c('mute');p.wait_for_timeout(400)
     assert e("S.sound.all&&Q.audio.count===0")
     c('mute');p.wait_for_timeout(480)
     assert e("usedAudio.some(a=>a.tag==='home'&&a.currentTime>1&&!a.paused)")
     c('testSong','room');p.wait_for_timeout(300)
     assert e("usedAudio.filter(a=>['home','room','late','waltz'].includes(a.tag)&&!a.paused).length===1")
     c('testStop');c('close');c('hide',area='#tray ');p.wait_for_timeout(650)
     assert e("Q.audio.count===0&&usedAudio.every(a=>!a.error)")
     print('playlist, playback stop, mute resume, preview ok')

def guest_images():
    with game() as p:
        t=Player(p)
        t.submit_photo()
        t.link('quote')
        t.cmd('compare')
        t.keep_pair()
        t.cmd('close')
        before=p.evaluate('JSON.stringify([S.clips,S.clues,S.pins,S.wall])')
        t.url('nav.qc/correction')
        t.cmd('guestSearch')
        for id in ['photo','quote','old','now','offline']:
            t.url(p.evaluate("k=>address(k)",id))
            t.route(id)
            assert not p.locator('#paper [data-act=wall],#paper [data-act=compare]').count()
            t.cmd('zoom')
            assert p.locator('#zoomImage canvas').count()
            assert not p.locator('#inside [data-act=crop],#inside [data-act=compare],#inside .scrap').count()
            if id=='quote':
                t.link('quote');t.route('quote')
                t.link('old');t.route('old')
            elif id=='offline':
                t.link('offline');t.route('offline')
            else:t.link('now' if id in ['photo','now'] else 'old')
        p.evaluate("clipImage('now',68,55);clip('old','test')")
        assert p.evaluate('JSON.stringify([S.clips,S.clues,S.pins,S.wall])')==before
        # 只翻看公开物件，即使翻面或挪动标尺，也不把进度写回校对席。
        tasks=p.evaluate('JSON.stringify(S.tasks)')
        for page,command,value in [('stlPair','stlFlip','in'),('rodMat','rodMeasure',None),
                                   ('plummenu','plumturn',None),('plumhire','plumcolumn',1),('plumwalk','plumshop',2)]:
            t.url(p.evaluate("k=>address(k)",page))
            t.cmd(command,value)
            assert p.evaluate('JSON.stringify(S.tasks)')==tasks,page
        p.reload()
        assert p.evaluate('JSON.stringify(S.tasks)')==tasks
        t.cmd('exitGuest')
        t.url('img.xg/beizhan/today.jpg')
        t.cmd('zoom')
        t.cmd('crop')
        t.cmd('cropAt')
        assert p.locator('#inside .scrap').count()==3
        t.cmd('close')
        p.reload()
        assert p.evaluate('S.clips.length===3&&!S.guest')
        print('Public zoom stays separate from private clippings',flush=True)

def touch_gallery():
    """在取景框快速拖动后立即轻点，不能吞掉点击或跳过两张。"""
    with game(390,844,has_touch=True,is_mobile=True) as p:
        t=Player(p)
        t.url('img.xg/gallery')
        t.cmd('galPick','ltnMarket')
        session=p.context.new_cdp_session(p)
        def point(query,x=.5,y=.5):
            box=p.locator(query).first.bounding_box()
            return round(box['x']+box['width']*x),round(box['y']+box['height']*y)
        def slide(start,end):
            x,y=start
            def touch(kind,points):
                session.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=points))
            touch('touchStart',[dict(x=x,y=y)])
            for i in range(1,5):
                touch('touchMove',[dict(x=round(x+(end[0]-x)*i/4),y=round(y+(end[1]-y)*i/4))])
            touch('touchEnd',[])
        pic='.gal-print'
        slide(point(pic,.2),point(pic,.8))
        p.touchscreen.tap(*point('[data-act=galSet]'))
        assert p.evaluate("S.wall==='gal'&&S.tasks.gal.focus>90")
        slide(point(pic,.8),point(pic,.2))
        p.touchscreen.tap(*point('[data-act=galNext]'))
        assert p.evaluate("here().galDesk.id==='pawLane'")
        # 常规 844 高度在新底栏下已能放下整张图。缩短可用高度后验证真滚动。
        p.set_viewport_size(dict(width=390,height=680))
        p.wait_for_function('paper.scrollHeight-paper.clientHeight>10')
        p.evaluate('paper.scrollTop=0')
        before=p.input_value('.gal-adjust')
        slide(point(pic,.5,.88),point(pic,.5,.12))
        p.wait_for_timeout(250)
        assert p.evaluate('paper.scrollTop>10') and p.input_value('.gal-adjust')==before
        session.detach()
        print('Quick drag, single tap and page scroll passed',flush=True)

def reprise():
    # 让现有音轨自然结束，模拟长间隔，真实切站触发回奏。单独推进日期时钟不改变动画和音频时钟。
    with game(init=PROBE+"""
    const realNow=Date.now;
    window.gap=0;Date.now=()=>realNow()+gap;
    """) as p:
        t=Player(p)
        t.submit_photo()
        p.wait_for_function("()=>usedAudio.some(a=>a.tag==='room'&&a.duration>0&&!a.paused)")
        p.evaluate("window.trackNode=usedAudio.find(a=>a.tag==='room')")
        def finish_song():
            p.evaluate("trackNode.currentTime=trackNode.duration-.09")
            p.wait_for_function("()=>trackNode.ended")
        finish_song()
        t.url('paper.qc')
        assert p.evaluate('trackNode.paused')
        p.evaluate("gap+=310000")
        t.url('paper.qc/proof')
        assert p.evaluate('trackNode.paused')
        t.url('fm.qc')
        assert p.evaluate('trackNode.paused')
        t.url('img.xg/ledger')
        p.wait_for_timeout(1100)
        assert p.evaluate("!trackNode.paused && trackNode.currentTime>0 && trackNode.volume>0"),'没有在久别切站时回奏'
        assert p.evaluate("trackNode.volume < S.sound.music/100*.49 && !trackNode.loop")
        finish_song()
        p.evaluate("gap+=310000")
        t.url('bbs.qc');t.url('u.wind')
        assert p.evaluate("trackNode.paused&&usedAudio.filter(x=>x.tag==='room').length===1")
    print('Music reprise, site transition and quiet radio passed',flush=True)

def water_entry():
    with game(init=PROBE) as p:
        t=Player(p)
        t.route('camera')
        t.url('bbs.qc/lost/3716');t.route('seek')
        p.wait_for_timeout(350)
        early=p.evaluate("usedAudio.some(x=>x.src.endsWith('/water.wav'))")
        assert not early, 'water.wav loaded during quick departure from camera'
        for mute in [False,True]:
            t.url('bbs.qc/photo/2180');t.route('photo')
            p.wait_for_timeout(600)
            assert p.evaluate("usedAudio.some(x=>x.tag==='water'&&!x.paused&&x.currentTime>0&&x.volume>0)")
            if mute:t.cmd('settings',area='#tray ');t.cmd('mute')
            else:t.url('bbs.qc/lost/3716')
            p.wait_for_timeout(500)
            assert p.evaluate("usedAudio.every(x=>x.tag!=='water'||x.paused)")
    print('Water entry, departure and mute passed',flush=True)

if __name__=='__main__':
    for fn in [conflict,storage,guest_images,touch_gallery,sound,broadcast,foley,bells,jukebox,water_entry,reprise]:
        if not any(not k.startswith('--') for k in sys.argv[1:]) or fn.__name__ in sys.argv:
            fn()
