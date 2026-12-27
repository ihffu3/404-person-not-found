"""现场去原帖、工作台和新会话的精确回程。仅复制 play.game 独立上下文自己的存档。"""
import json
import sys
from places import start
from play import browser_pool, game, Player
from refit_scene import enter, pos, size
from river import scene, spot, tap


def save(p):
    key, data = p.evaluate("""()=>{persist();return [SLOT,localStorage.getItem(SLOT)]}""")
    assert p.evaluate("raw=>checkState(JSON.parse(raw))", data)
    return "if(!localStorage.getItem(%s))localStorage.setItem(%s,%s)" % (
        json.dumps(key), json.dumps(key), json.dumps(data))


def back(p, action, label):
    button=p.locator('#paper [data-w="'+action+'"]:visible')
    assert button.count()==1, (action,p.inner_text('#paper')[:240])
    assert label in button.inner_text(),button.inner_text()
    assert p.evaluate('checkState(S)')
    button.press('Enter')


def stamp(p):
    return p.evaluate('[S.river.scene,S.river.x,S.river.y,QCWorld.env().dir]')


def nested():
    with game(390,844,has_touch=True,is_mobile=True,reduced_motion='reduce') as p:
        enter(p,'street')
        door=p.evaluate('QCWorld.scenery.street.layout.approach.exit')
        p.locator('[data-stop=exit]').tap()
        scene(p,'bus')
        p.locator('[data-stop=rider]').tap()
        station=stamp(p)
        tap(p,'walk:classroom')
        scene(p,'classroom')
        p.locator('[data-stop=wall]').tap()
        wall=stamp(p)
        tap(p,'page:labPost')
        assert p.evaluate("here().fromScene==='classroom'&&here().fromPlace.spot==='wall'")
        assert p.evaluate("""()=>{
          const copy=()=>JSON.parse(JSON.stringify(S));
          const alter=fn=>{
            const s=copy(),page=s.tabs[s.active].stack[s.tabs[s.active].at];
            fn(page.fromPlace,page);return !checkState(s)
          };
          return alter(v=>v.at[0]=999)&&alter(v=>v.dir='north')&&alter(v=>v.entry.key='opening')&&
            alter(v=>v.entry.year=-1)&&alter(v=>v.route[0].meet='*')&&alter(v=>v.route.push(v.route[0]))&&
            alter((v,p)=>p.fromScene='bus')&&alter(v=>v.entry.key='constructor')&&
            alter(v=>v.route[0].at=null)&&alter(v=>v.spot={})&&alter(v=>v.entry.extra=true)
        }""")
        web=save(p)

    with game(1280,720,story=True,reduced_motion='reduce',init=web) as p:
        Player(p).route('labPost')
        back(p,'visit:lab','回夜校 · 2009 年')
        scene(p,'classroom')
        assert stamp(p)==wall
        assert '回 2022 夜校站' in p.inner_text('[data-w=returnPlace]')
        assert p.evaluate("""()=>{
          const x=JSON.parse(JSON.stringify(S));delete x.river.journey;
          if(!checkState(x))return false;
          x.river.journey={...S.river.journey,entry:{...S.river.journey.entry,key:'finale'}};
          return !checkState(x)
        }""")
        live=save(p)

    with game(1366,768,story=True,reduced_motion='reduce',init=live) as p:
        scene(p,'classroom')
        assert stamp(p)==wall
        p.keyboard.press('Escape')
        scene(p,'bus')
        assert stamp(p)==station and '回 2023 西堤街口' in p.inner_text('[data-w=returnPlace]')
        p.reload()
        scene(p,'bus')
        assert stamp(p)==station
        tap(p,'returnPlace')
        scene(p,'street')
        assert pos(p)==door and not p.is_visible('[data-w=returnPlace]')
        assert p.evaluate('checkState(S)')
    print('街口、夜校站、教室、原帖往返，保留两重年代、朝向、坐标，新会话和坏档校验通过',flush=True)


def court():
    with game(1280,720,reduced_motion='reduce') as p:
        enter(p,'street')
        spot(p,'child')
        street=stamp(p)
        tap(p,'walk:court');scene(p,'court')
        p.reload();scene(p,'court')
        assert not p.is_visible('[data-w=returnPlace]')
        spot(p,'power')
        assert p.evaluate('QCWorld.env().year')==2010
        routes=[]
        for _ in range(4):
            spot(p,'jzi')
            player=stamp(p)
            tap(p,'look:jzi')
            routes.append(p.evaluate('here().fromPlace'))
            back(p,'visit:jzi','回球场 · 2010 年')
            assert stamp(p)==player and '回 2023 西堤街口' in p.inner_text('[data-w=returnPlace]')
        assert routes==[routes[0]]*4
        for year in [2014,2023,2010]:
            p.reload();scene(p,'court')
            spot(p,'power')
            assert p.evaluate('QCWorld.env().year')==year
            assert p.is_visible('[data-w=returnPlace]')==(year!=2023)
        p.keyboard.press('Escape')
        assert stamp(p)==street
    print('球场开灯前后读档，四次往返原帖均不重复记录跨年来路',flush=True)


def receipt():
    with game(1280,720,story=True,reduced_motion='reduce') as p:
        start(p)
        spot(p,'bench')
        bench=stamp(p)
        tap(p,'geometry')
        assert p.evaluate("here().fromScene==='past'&&here().geometry")
        back(p,'walk:past','回北栈长椅 · 2008 年')
        assert stamp(p)==bench
        spot(p,'gate');tap(p,'bill');tap(p,'screening')
        back(p,'walk:past','回北栈闸口 · 2008 年')
        spot(p,'stools');tap(p,'visit:stl')
        scene(p,'noodle')
        spot(p,'window');tap(p,'walk:hall')
        scene(p,'hall')
        label=lambda:p.locator('#rvSites [data-spot=lens]').get_attribute('aria-label')
        assert '乙机' not in label() and not p.evaluate('positionOK()')
        spot(p,'lens')
        lens=stamp(p)
        tap(p,'geometry')
        back(p,'walk:hall','回候船室取景框 · 2008 年')
        assert stamp(p)==lens
        spot(p,'book')
        book=stamp(p)
        tap(p,'receipt')
        assert p.evaluate("here().fromScene==='hall'&&here().fromPlace.spot==='book'")
        assert not p.locator('#paper [data-w="visit:stl"]').count()
        p.evaluate("go('start',{},true)")
        enter(p,'hall')
        spot(p,'steward')
        window=stamp(p)
        tap(p,'receipt')
        assert book!=window
        p.reload()
        back(p,'walk:hall','回候船室东窗口 · 2008 年')
        assert stamp(p)==window
        tap(p,'web');p.evaluate('switchTab(0)')
        back(p,'walk:hall','回候船室借物簿 · 2008 年')
        assert stamp(p)==book
        spot(p,'lens');tap(p,'frame')
        tap(p,'sight:window')
        tap(p,'overlayPrint')
        assert p.evaluate('positionOK()') and '乙机' in label()
        tap(p,'resume');spot(p,'lens')
        assert '重看' in p.inner_text('#rvPanel [data-w=frame]')
        assert '核对 L62 背签' in p.inner_text('#rvPanel [data-w="page:l62"]')
        tap(p,'frame')
        assert p.is_visible('#rvPanel canvas[aria-label*="木窗扣"]') and p.evaluate('positionOK()')
        tap(p,'resume')
    print('实取图址，闸口和长椅各回原位，同张借物簿的两个落点互不覆盖，机位核过才显示结果',flush=True)


def work():
    with game(1366,768,reduced_motion='reduce') as p:
        t=Player(p)
        for source in ['past','ferry']:
            p.evaluate("source=>go('show',{fromScene:source})",source)
            assert not p.locator('#paper [data-w="walk:'+source+'"]').count()
        enter(p,'hall');spot(p,'book')
        book=stamp(p)
        tap(p,'receipt')
        t.cmd('watchStory','stl')
        t.url('nav.qc');t.cmd('notebook');t.cmd('atlasResume','stl')
        t.route('stlBook')
        assert p.evaluate("here().fromScene==='hall'&&here().fromPlace.spot==='book'")
        back(p,'walk:hall','回候船室借物簿 · 2008 年')
        assert stamp(p)==book
        spot(p,'book')
        # 跨店打开已有固定地点的手作。不能用故事默认地点覆盖当前来处。
        p.evaluate("QCWorld.act('work:wve')")
        t.route('wveLoom')
        assert not p.is_visible('#paper [data-w="visit:wve"]')
        tap(p,'benchClose')
        assert p.is_visible('#paper [data-w="walk:hall"]')
        tap(p,'benchOpen')
        t.cmd('wveLift',0)
        assert p.evaluate('S.tasks.wve.lift===1')
        t.url('nav.qc');t.cmd('notebook');t.cmd('atlasResume','wve')
        assert p.evaluate("here().fromScene==='hall'&&here().fromPlace.spot==='book'&&S.tasks.wve.lift===1")
        p.reload()
        for mode in ['classic','story']:
            t.cmd('settings',area='#tray ')
            p.check('#popup input[name=pixelMode][value='+mode+']')
            t.cmd('savePreferences')
            if mode=='classic':
                assert p.evaluate('QCWorld.classic()')
                assert not p.locator('#paper [data-w^="walk:"],#paper [data-w^="visit:"],#web.qb-on').count()
                p.reload()
                assert not p.locator('#paper [data-w^="walk:"],#paper [data-w^="visit:"],#web.qb-on').count()
        back(p,'walk:hall','回候船室 · 2008 年')
        assert stamp(p)==book
        enter(p,'kiosk');spot(p,'typo')
        kiosk=stamp(p)
        tap(p,'work:nws')
        tap(p,'benchClose')
        back(p,'walk:kiosk','回报亭旧报架')
        assert stamp(p)==kiosk
        tap(p,'web')
        p.evaluate("go('typSlip',{fromScene:'tailor'})")
        assert p.locator('#paper [data-w="walk:tailor"]:visible').count()==1
        t.cmd('settings',area='#tray ')
        p.check('#popup input[name=pixelMode][value=classic]')
        t.cmd('savePreferences')
        assert not p.locator('#paper .rvGoOut,#paper [data-w^="walk:"],#paper [data-w^="visit:"]').count()
    print('跨店工作台、便签续读、报亭剪花、改衣铺回复与纯网页切换通过',flush=True)


def home():
    with game(1366,768,reduced_motion='reduce') as p:
        t=Player(p)
        for key,page,action in [('pony','ponyRoom','ponyEar'),('win','winKey','winTurn')]:
            enter(p,'hall');spot(p,'book')
            before=stamp(p)
            p.evaluate("id=>QCWorld.web(id)",page)
            t.cmd(action)
            t.url('nav.qc');t.cmd('notebook');t.cmd('atlasResume',key)
            t.route(page)
            assert p.evaluate("here().fromScene==='hall'&&here().fromPlace.spot==='book'")
            back(p,'walk:hall','回候船室')
            assert stamp(p)==before
        print('串门时给棋马补耳朵、翻窗户，回到动作所在页与来时位置',flush=True)


def district():
    with game(1366,768,reduced_motion='reduce') as p:
        enter(p,'city')
        spot(p,'d6')
        p.locator('.rvArc:has([data-w="work:mov"])>summary').click()
        tap(p,'work:mov')
        assert p.evaluate("here().fromScene==='city'&&Q.streetAt(here()).area===6")
        back(p,'walk:city','回街坊图')
        for _ in range(2):
            scene(p,'city')
            assert p.locator('#rvSites .glowing').get_attribute('data-spot')=='d6'
            assert p.evaluate("document.activeElement===rvHeader.querySelector('strong')")
            p.reload()
        spot(p,'d4')
        tap(p,'route:4')
        back(p,'walk:city','回实景街坊图')
        assert p.locator('#rvSites .glowing').get_attribute('data-spot')=='d4'
        print('街坊图工作台、街区页与刷新均回到当时的区，键盘焦点在图名',flush=True)


def physical():
    # 七个实物在现场就能落笔，尚未去过其网页也要有可返回的站位。
    actions=[
        ('wve','wve','wveGo',[('wveLift',0)]),
        ('bkp','bkp','cabBook',[('bkpMove',1)]),
        ('skf','skf','cabinPaint',[('skfSide',)]),
        ('jzi','player','jziGo',[('jziServe',),('jziHit',0)]),
        ('pul','pul','pulGo',[('pulStep',0)]),
        ('egr','egr','egrGo',[('egrFind',0),('egrTake',)]),
        ('rly','rly','rlyGo',[('rlyHit',0)]),
    ]
    with game(1366,768,reduced_motion='reduce') as p:
        t=Player(p)
        lengths=[]
        for key,obj,play,turns in actions:
            target=p.evaluate("k=>QCWorld.houses[k]",key)
            enter(p,'bus');origin=stamp(p)
            enter(p,target);spot(p,obj);tap(p,play)
            before=stamp(p)
            for turn in turns:t.cmd(*turn)
            p.wait_for_function("key=>S.tasks.atlas?.book?.[0]?.key===key",arg=key)
            mark=p.evaluate("S.tasks.atlas.book[0]")
            assert mark['from']==target and mark['fromPlace']['at']==before[1:3], (key,mark,before)
            assert mark['fromPlace']['entry']['key']=='bus' and mark['fromPlace']['spot']==obj
            if key=='wve':
                for _ in range(8):t.cmd('wveLift',0)
                assert p.evaluate("S.tasks.atlas.book.filter(r=>r.key==='wve')")==[mark]
            assert p.evaluate("checkState(S)&&checkState(unpack(JSON.stringify(S)))")
            lengths.append(p.evaluate('JSON.stringify(S.tasks.atlas.book[0].fromPlace).length'))
            tap(p,'resume');tap(p,'web');p.reload()
            t.cmd('atlasResume',key,area='#jobList ')
            assert p.evaluate("here().fromPlace")==mark['fromPlace']
            tap(p,'visit:'+key)
            assert stamp(p)==before, (key,before,stamp(p))
            tap(p,'returnPlace')
            assert stamp(p)==origin
            tap(p,'web');t.url('nav.qc')
        print('7 个现场实物先动手再读档，便签回到原位和上个年代，重复落笔只保留单份快照，单条字符数',lengths,flush=True)


def matrix():
    # 包含默认地点不同的原帖、工作台和没有街坊编号的档案页。旧档只有 fromScene 也可往返。
    sites={
        'city':'atlas', 'room':'den radio', 'past':'show',
        'court':'jziChalk jziHome jziThumb', 'noodle':'show stlBook stlLost stlPair',
        'hall':'deck l62 retire show stlBook', 'rails':'rodBook',
        'marsh':'egrBag egrHide pcdLeg pcdPair pcdPost',
        'mill':'cmbBang pulHole pulPin pulTable pulTwine',
        'kiosk':'copies correction', 'press':'proof reprint source sub',
        'editor':'relay reprint terms release migrate seek',
        'classroom':'labCard labPost labPress labSheet migrate relay relayPic',
        'bus':'busGlass busNight busNotice busRoll', 'studio':'blue deck', 'store':'wndLeft',
        'stadium':'reuorange rlyBox rlyFoot rlySign',
        'tailor':'typSlip typThread-2 wveAsk wvePage wveRain wveSpool wveTin',
        'sunporch':'lgnAsk rblStrip-3 sbtLine-3',
        'coolbox':'smmAsk pcdGreen-7 btlQuiet-6',
        'worklight':'mdrAsk blbBorrow-5 dkpMove-3',
        'oldgate':'mtgAsk inkbCards-8 inkbClear-6',
        'signalroom':'ehtAsk wbkBox-5 wbkLamp-5 srfShoal-6',
        'yard':'pawProof pawSlip photo', 'roof':'shtFilm', 'ferry':'show',
        'screen':'mthHat show', 'booth':'l62 print show',
        'darkroom':'claim-1 guest-blue l62', 'archive':'correction register source',
        'cabin':'votStill-3 votWire-7',
    }
    with game(390,844,has_touch=True,is_mobile=True,reduced_motion='reduce') as p:
        size(p,2)
        stats=p.evaluate("""async sites=>{
          const W=QCWorld,problems=[],rows=Q.atlasEntries();
          let original=0,work=0,files=0;
          S.quiet=true;S.clues.path=true;S.river.flags.fullWeb=false;
          const check=(fromScene,id,bench)=>{
            W.web(id,{fromScene,bench});
            const root=paper.querySelector('#web.qb-on');
            const got=[...paper.querySelectorAll('[data-w]')].filter(b=>{
              const [cmd,k]=b.dataset.w.split(':');
              return b.offsetWidth>0&&(cmd==='walk'&&k===fromScene||cmd==='visit'&&W.houses[k]===fromScene)
            });
            if(here().fromScene!==fromScene||!got.length||bench&&!root)
              problems.push([fromScene,id,bench,'无回程',got.map(n=>n.innerText)]);
            if(got.length>1)problems.push([fromScene,id,'重复',got.map(n=>n.innerText)]);
            if(got.some(b=>b.getBoundingClientRect().right>paper.getBoundingClientRect().right+2))
              problems.push([fromScene,id,'按钮超出页面']);
          };
          for(const row of rows){
            check('hall',row.start);original++;
            if(W.houses[row.key]||W.workshops.has(row.key)){
              check('hall',row.play,row.key);work++
            }
            if(original%12===0)await new Promise(r=>requestAnimationFrame(r))
          }
          for(const [source,ids] of Object.entries(sites)){
            for(const id of ids.split(' ')){check(source,id);files++}
            await new Promise(r=>requestAnimationFrame(r))
          }
          for(const invalid of ['opening','jetty','finale','windowTape','quietPier','__proto__','constructor',{},['hall']]){
            W.web('abcLesson',{fromScene:invalid,bench:'abc'});
            if(here().fromScene||paper.querySelector('.qb-visit'))problems.push([invalid,'无效来处'])
          }
          return [original,work,files,problems,checkState(S)]
        }""",sites)
        posts,desks,archives,errors,valid=stats
        assert (posts,desks)==(111,89) and archives==sum(len(ids.split()) for ids in sites.values())
        assert valid and not errors, (valid,len(errors),errors[:20])
        print('390×844 两倍字号',posts,'处原帖、',desks,'个工作台和',archives,'处现场档案入口通过',flush=True)


if __name__=='__main__':
    with browser_pool():
        for name in sys.argv[1:] or ['nested','court','receipt','work','home','district','physical','matrix']:
            globals()[name]()
