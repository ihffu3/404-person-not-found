"""第四幕的三份机位依据、L62 与借物簿。用 play.game 的离线临时 Edge 跑。"""
from play import browser_pool, game, Player, OUT
from river import tap, spot as marker, scene, photos
import sys


def start(p, dest, classic=False):
    p.evaluate("""([dest,classic,big,full])=>{
        S.quiet=true; S.river.mode=classic?'classic':'story';
        S.size=big?2:1; S.river.flags.fullWeb=full;
        S.river.flags.pc=true; QCWorld.web(dest)
    }""", [dest, classic,'--big' in sys.argv,'--full' in sys.argv])
    t=Player(p)
    t.route(dest)
    return t


def snap(p,name):
    bad=p.evaluate("""()=>[...document.querySelectorAll('.rvPrintEvidence,.rvWindowTrial,.rvPairs,.rvTracings,.stlBook,.opt-photo,.rvBody,#inside')].filter(
        x=>x.offsetWidth>0 && x.scrollWidth>x.clientWidth+4
    ).map(x=>[x.className||x.id,x.clientWidth,x.scrollWidth])""")
    assert not bad,(name,bad)
    if '--screens' in sys.argv:
        OUT.mkdir(parents=True,exist_ok=True)
        p.screenshot(path=OUT/f'lens_{p.viewport_size["width"]}_{name}.png')


def spot(p,key):
    btn=p.locator('#rvStops [data-stop="'+key+'"]')
    if btn.is_visible():
        btn.tap() if p.viewport_size['width']<500 else btn.click()
    else:
        marker(p,key)


def click_pixel(p,selector,x,y):
    p.locator(selector).first.evaluate("e=>e.scrollIntoView({block:'center'})")
    bb=p.locator(selector).first.bounding_box()
    p.mouse.click(bb['x']+bb['width']*x,bb['y']+bb['height']*y)


def early_window(p):
    """从闸口半张剪报绕进面馆。沿路没有原楼，更没有人告诉我楼主要找谁。"""
    p.evaluate("S.quiet=true")
    tap(p,'skip');photos(p)
    t=Player(p)
    t.link('quote');t.cmd('compare')
    t.key('#wipe','End');t.key('#wipe','Home')
    t.cmd('pair');t.link('ledger');tap(p,'replacement')
    t.cmd('path',0);tap(p,'returnPhoto')
    t.link('topic');tap(p,'torn');t.cmd('close');t.cmd('back')
    t.route('ledger');tap(p,'openGate')
    scene(p,'past');spot(p,'gate');tap(p,'bill')
    assert '37□□' in p.inner_text('#rvPanel') and not p.evaluate("Q.hasPostNumber()")
    tap(p,'walk:noodle');scene(p,'noodle')
    spot(p,'chair')
    chair=p.inner_text('#rvPanel')
    snap(p,'chairs')
    tap(p,'lift:0');tap(p,'resume');spot(p,'window');tap(p,'walk:hall')
    scene(p,'hall');spot(p,'book')
    book=p.inner_text('#rvPanel')
    snap(p,'hallBook')
    tap(p,'resume');spot(p,'lens');tap(p,'frame')
    window=p.inner_text('#rvPanel')
    snap(p,'firstWindow')
    assert not p.evaluate("hasRead('l62') || Q.hasPostNumber() || positionOK()")
    tap(p,'overlayPrint');tap(p,'page:l62')
    if p.evaluate('!here().optBack'):t.cmd('optFlip')
    tap(p,'comparePrint');tap(p,'trace:0');tap(p,'pressPrint')
    signed=p.inner_text('.rvPressResult')
    snap(p,'firstPrint')
    assert not p.evaluate("hasRead('seek') || Q.hasPostNumber()") and t.active('l62Operator')
    problems=[]
    for place,note in [('凳底',chair),('借物簿',book)]:
        if not all(v in note for v in ('芳','白杠','凳脚')) or '八只' in note:
            problems.append(place+'还分不出两批凳子')
    if not all(v in window for v in ('资料室','照相丁','次日','L62')):
        problems.append('框旁的印样来历不明')
    if '楼主' in signed or '找的是' in signed or '带子' in signed:
        problems.append(signed)
    assert not problems,problems
    assert all(v in signed for v in ('守后窗','小半卷拍摄','照相丁冲印'))
    assert p.evaluate("Q.lensSource()==='用带回的取景框比过'")


def title_order(p):
    t=start(p,'l62',True)
    t.cmd('optFlip');tap(p,'comparePrint')
    tap(p,'trace:0');tap(p,'trace:1');tap(p,'pressPrint');t.cmd('close')
    def result():
        p.evaluate("go('l62')");t.route('l62');tap(p,'comparePrint')
        text=p.inner_text('.rvPressResult');t.cmd('close')
        assert '小半卷拍摄，照相丁冲印' in text
        return text
    p.evaluate("go('seek')");t.route('seek')
    assert '楼主' not in result(),'只看了迁站旧档'
    p.evaluate("go('sub')");t.route('sub');t.cmd('original','sub');t.evidence('sub','seek')
    assert t.active('sub') and p.evaluate('Q.foldHead()')
    t.cmd('close')
    assert '楼主' not in result(),'楼号对过了，题签并未展开'
    p.evaluate("go('proof')");t.route('proof');tap(p,'unsealTitle')
    assert not p.evaluate('Q.foldHead()')
    assert '楼主要找的是这位摄制员吗' in result()
    p.reload()
    assert '楼主要找的是这位摄制员吗' in result()
    p.evaluate("S.story.sawFullTitle=false;flag('consent')")
    text=result()
    assert '交给了谁' in text and '楼主要找' not in text and '二两冰' in text,text
    p.evaluate("flag('catalog')")
    text=result()
    assert '交给了谁' not in text and '楼主要找' not in text and '蓝单 26' in text,text


def map_route(p):
    t=start(p,'show')
    if not p.is_visible('.opt-map'):
        p.locator('details:has(.opt-map)>summary').first.click()
    t.cmd('optRoll','B')
    t.cmd('optPlace','rail')
    assert not t.active('camera')
    # 平面图的两条长椅、四只凳子。对比乙机落位前后的像素，不能只据旁白判定取景。
    pixels="""c=>[[140,65],[140,75],[181,75],[194,65],[235,75],[259,64],[280,83]].map(
        ([x,y])=>c.getContext('2d').getImageData(x,y,1,1).data.toString())"""
    camera=p.locator('.opt-floor canvas')
    before=camera.evaluate(pixels)
    t.cmd('optPlace','window')
    assert t.active('camera')
    assert all(a!=b for a,b in zip(before,camera.evaluate(pixels))),'乙机取景区漏掉长椅或凳脚'
    start(p,'l62')
    t.cmd('optFlip')
    tap(p,'comparePrint')
    text=p.inner_text('#inside')
    snap(p,'map')
    assert '据机位图' in text and '拿来的取景框' not in text and '实地吻合' not in text,text
    assert p.is_visible('[data-w="trace:1"][aria-pressed=true]') and not p.evaluate("QCWorld.has('lens')")
    tap(p,'trace:0')
    complete(p,t,'据机位图')


def map_first(p):
    """先看后窗，也可先选机。甲、乙的试景和真正覆签各留自己的记录。"""
    t=start(p,'show')
    within="""()=>{
           const paper=document.getElementById('paper'),view=paper.getBoundingClientRect();
           const els=document.querySelectorAll('.opt-map :is(.opt-rolls,.opt-floor,.opt-finder,.opt-result,.opt-ties)');
           return [...els].every(el=>{
             const q=el.getBoundingClientRect();
             return !q.width||q.top>=view.top-1&&q.bottom<=view.bottom+1&&q.left>=view.left-1&&q.right<=view.right+1
           })
        }"""
    if not p.is_visible('.opt-map'):
        p.locator('details:has(.opt-map)>summary').first.click()
    p.wait_for_function(within)
    t.cmd('optPlace','window')
    assert not t.active('camera') and not t.active('l62') and not p.evaluate('Q.lensEvidence()'), '只试了后窗就记成机位依据'
    assert p.evaluate(within),'展开时，机位图、选项与反馈不在同一屏'
    assert '窗扣' in p.inner_text('.opt-map .opt-result')
    assert not p.is_visible('.opt-ties')
    preview=p.locator('.opt-finder canvas')
    assert preview.evaluate("""c=>{const ref=document.createElement('canvas');Q.windowView(ref,'window');
       return c.toDataURL()===ref.toDataURL()}""")
    snap(p,'inspect')
    t.cmd('optPlace','rail')
    assert '长椅' in p.inner_text('.opt-map .opt-result') and not t.active('camera')
    assert preview.evaluate("""c=>{const ref=document.createElement('canvas');Q.windowView(ref,'rail');
       return c.toDataURL()===ref.toDataURL()}""")
    t.enter('optRoll','A')
    assert p.evaluate("S.tasks.optA && !S.clues.camera")
    t.enter('optRoll','B');t.enter('optPlace','window')
    assert t.active('camera') and not t.active('l62') and not t.active('l62Operator')
    assert p.evaluate(within) and p.is_visible('.opt-ties')
    snap(p,'placed')
    t.link('l62','.opt-ties ')
    if p.evaluate('!here().optBack'):t.cmd('optFlip')
    tap(p,'comparePrint')
    assert not p.is_visible('[data-w="pressPrint"]')
    tap(p,'trace:0')
    complete(p,t,'据机位图')


def cashier(p):
    start(p,'show')
    p.evaluate("QCWorld.enter('hall')")
    scene(p,'hall')
    snap(p,'cashier')
    visible,below=p.evaluate("""()=>{
       const c=document.createElement('canvas');c.width=480;c.height=270;
       const g=c.getContext('2d'),W=QCWorld;
       const sheet=()=>{W.scenery.hall.paint(g,{layer:'back',phase:'dusk',still:true,level:1,done:{},flags:{},t:1});
          return new Uint32Array(g.getImageData(356,78,37,60).data.buffer)};
       const full=sheet(),actor=W.actor;
       let none;
       try{W.actor=()=>{};none=sheet()}finally{W.actor=actor}
       return [[78,116],[125,138]].map(([y,y1])=>{
         const top=(y-78)*37;
         return full.slice(top,(y1-78)*37).reduce((n,v,i)=>n+(v!==none[top+i]),0)
       })
    }""")
    assert visible>210 and below==0,('东窗应看见上身，鞋底和影子应遮住',visible,below)
    spot(p,'steward')
    assert '售票员' in p.inner_text('#rvPanel')


def camera_drag(p):
    """图上直接拖放仍是一次操作。误放不授予任何证据，放对只记机位。"""
    t=start(p,'l62')
    t.cmd('optFlip');tap(p,'comparePrint');tap(p,'printAngles')
    t.route('show')
    p.wait_for_function("""()=>{
        const m=document.querySelector('.opt-map').getBoundingClientRect();
        const v=document.querySelector('#paper').getBoundingClientRect();
        return m.top>=v.top-1&&m.bottom<=v.bottom+1
    }""")
    for spot in ('desk','window'):
        p.drag_and_drop('.opt-camera[data-val=B]',f'.opt-place[data-val={spot}]')
        assert not t.active('l62') and not t.active('l62Operator') and not p.is_visible('.opt-ghost')
        if spot=='desk':
            assert not t.active('camera') and '话筒' in p.inner_text('.opt-map .opt-result')
        else:
            assert t.active('camera') and '窗扣' in p.inner_text('.opt-map .opt-result')
    assert p.evaluate("Q.lensSource()==='据机位图' && !QCWorld.has('lens')")
    p.reload()
    assert p.evaluate("Q.lensSource()==='据机位图' && !S.clues.l62")


def web_only(p):
    t=start(p,'l62',True)
    t.cmd('optFlip')
    assert not t.active('l62'),'纯网页只翻一次背签就完成了对样'
    tap(p,'comparePrint')
    assert not p.locator('#inside [data-w="walk:hall"]').count()
    tap(p,'trace:2')
    assert not p.locator('#inside [data-w="pressPrint"]').count()
    tap(p,'trace:0')
    t.cmd('close')
    p.reload()
    tap(p,'comparePrint')
    assert p.is_visible('[data-w="trace:0"][aria-pressed=true]')
    tap(p,'trace:1')
    complete(p,t,'据 L62 背签与窗扣')


def complete(p,t,source):
    assert not t.active('l62') and '小半卷' in p.inner_text('#inside')
    tap(p,'pressPrint')
    text=p.inner_text('#inside')
    assert '我找到了守后窗的人' in text and '照相丁' in text and '小半卷' in text
    assert '收摊我一直没关机' not in text and '蓝单 26' not in text
    assert t.active('l62') and t.active('l62Operator') and p.evaluate("QCWorld.has('contact')")
    assert p.evaluate("Q.lensSource()")==source
    snap(p,'signed')
    t.cmd('close')
    p.reload()
    assert source in p.inner_text('.opt-photo') and p.evaluate("checkState(S)")
    tap(p,'comparePrint')
    tap(p,'trail:relay')
    t.route('relay')


def objects(p):
    t=start(p,'l62')
    tags=['木窗扣','黑边','凳脚','渡轮']
    assert p.locator('.opt-photo .opt-detail').all_text_contents()==tags
    for i,x,y in [(0,271,94),(2,204,156),(1,155,177),(3,111,81)]:
        click_pixel(p,'.opt-original',x/300,y/210)
        words=p.inner_text('.opt-reading')
        snap(p,'lens'+str(i))
        t.cmd('optDetail',i)
        assert words and words==p.inner_text('.opt-reading'),(i,words,p.inner_text('.opt-reading'))
    assert not t.active('l62') and p.evaluate('S.river.flags.fixedLatch && S.river.flags.fixedBoard')
    t.cmd('optFlip')
    tap(p,'comparePrint')
    assert p.locator('.rvPrintKeys .rvRegion').all_text_contents()==tags
    assert p.evaluate("""()=>{
        const size=el=>parseFloat(getComputedStyle(el).fontSize);
        const text=size(document.querySelector('.rvPictureMsg'));
        return [...document.querySelectorAll('.rvRegion')].every(el=>
            size(el)>=text*.9 && el.getBoundingClientRect().height>=40
        )
    }"""),'物证标签未随大字模式重排，或触控目标太小'
    assert not p.locator('[data-w="pressPrint"]:enabled').count(),'只看过局部，不能替玩家挑两件证物'
    readings={}
    for i,x,y in [(0,271,94),(2,205,155),(1,153,178),(3,111,81)]:
        click_pixel(p,'.rvMarked canvas',x/300,y/210)
        readings[i]=p.inner_text('.rvPictureMsg')
        assert readings[i] and not p.locator('.rvRegion[aria-pressed=true]').count()
        assert not p.locator('[data-w="pressPrint"]:enabled').count()
    for i,why in [(2,'搬'),(3,'栏杆')]:
        tap(p,'trace:'+str(i))
        assert readings[i]==p.inner_text('.rvPictureMsg')
        assert why in p.inner_text('.rvVerdict') and not p.locator('[data-w="pressPrint"]:enabled').count()
    assert not t.active('l62')
    for i in (0,1):
        tap(p,'trace:'+str(i))
        assert readings[i]==p.inner_text('.rvPictureMsg')
    assert p.is_visible('[data-w="pressPrint"]') and not t.active('l62')
    assert p.evaluate("""()=>{const photo=document.querySelector('.rvMarked canvas').getBoundingClientRect();
        return [...document.querySelectorAll('.rvRegion')].every(e=>{
          const r=e.getBoundingClientRect();return r.bottom<=photo.top||r.top>=photo.bottom||r.left>=photo.right||r.right<=photo.left
        })}""")
    snap(p,'objects')
    tap(p,'pressPrint')
    assert t.active('l62Operator') and t.active('l62')


def independent(p):
    t=start(p,'l62')
    original=p.locator('.opt-original').evaluate('c=>c.toDataURL()')
    p.evaluate("QCWorld.enter('hall')")
    spot(p,'lens');tap(p,'frame')
    view=p.locator('#rvPanel .rvMarked canvas').first
    snap(p,'window')
    assert original!=view.evaluate('c=>c.toDataURL()'),'后窗用同一张带白边的 L62 代替了实景'
    assert '2008' in p.inner_text('#rvPanel') and '复原' in p.inner_text('#rvPanel')
    assert not t.active('camera') and not p.evaluate("QCWorld.has('lens')")
    tap(p,'sight:rail');tap(p,'overlayPrint')
    assert '长椅' in p.inner_text('#rvPanel') and not t.active('camera')
    tap(p,'sight:window');tap(p,'overlayPrint')
    assert p.is_visible('#rvPanel .rvPrintLayer')
    assert p.locator('#rvPanel .rvPrintLayer').evaluate("c=>c.toDataURL()")==original
    snap(p,'overlay')
    for key,alpha in [('Home','0'),('End','1')]:
        p.locator('.rvPhotoMix input').press(key)
        assert p.locator('.rvPrintLayer').evaluate("c=>c.style.opacity")==alpha
    tap(p,'overlayPrint')
    assert not p.locator('#rvPanel .rvPrintLayer').count()
    tap(p,'overlayPrint')
    assert t.active('camera') and p.evaluate("QCWorld.has('lens')")
    tap(p,'page:l62')
    if p.evaluate('!here().optBack'):t.cmd('optFlip')
    tap(p,'comparePrint')
    assert '用带回的取景框比过' in p.inner_text('#inside')
    tap(p,'trace:0')
    complete(p,t,'用带回的取景框比过')


def legacy(p):
    t=start(p,'l62')
    p.evaluate("flag('camera');Object.assign(S.river.flags,{lensVia:'frame',lensCompared:true});persist()")
    t.cmd('optFlip');tap(p,'comparePrint')
    text=p.inner_text('#inside')
    assert '此前已核，来源未留存' in text and all(k not in text for k in ['据机位图','据旧照','拿来的取景框']),text
    t.cmd('close')
    p.evaluate("flag('l62');persist()")
    p.reload()
    assert t.active('l62') and '此前已核，来源未留存' in p.inner_text('.opt-photo')
    assert not p.evaluate('S.clues.l62Operator || QCWorld.has("lens")')
    tap(p,'comparePrint')
    assert p.is_visible('#inside [data-w="trail:relay"]')
    assert p.is_visible('#inside [data-w="pressPrint"]'),'旧档没有重新叠签的入口'
    tap(p,'pressPrint')
    assert t.active('l62Operator') and '我找到了守后窗的人' in p.inner_text('.rvPressResult')
    assert p.evaluate("Q.lensSource()")== '此前已核，来源未留存'
    assert p.locator('.rvEvidenceStamp').count()==1
    snap(p,'legacy')
    t.cmd('close');p.reload()
    assert p.evaluate("S.clues.l62Operator && Q.lensSource()==='此前已核，来源未留存'")


def angles(p):
    t=start(p,'l62',True)
    t.cmd('optFlip');tap(p,'comparePrint');tap(p,'trace:0')
    tap(p,'printAngles')
    t.route('show')
    assert p.is_visible('.opt-map') and not t.active('camera')
    t.cmd('optRoll','B')
    t.cmd('optPlace','window')
    t.link('l62','.opt-ties ')
    tap(p,'comparePrint')
    assert p.is_visible('[data-w="trace:0"][aria-pressed=true]')
    complete(p,t,'据机位图')


def noodle(p):
    t=start(p,'l62')
    assert p.evaluate("""()=>{
      delete S.tasks.stl;
      const dates=['hall','noodle'].map(id=>QCWorld.period(id));
      return !S.tasks.stl && dates.every(d=>d.year===2008 && d.old)
    }"""),'仅预览面馆与候船室的日期就初始化任务'
    p.evaluate("QCWorld.enter('noodle',{meet:'stl'})")
    spot(p,'sign')
    title=p.inner_text('#rvPanel')
    assert '右端' in title and '「花」字' not in title,title
    tap(p,'resume')
    spot(p,'chair');tap(p,'lift:0');tap(p,'lift:1');tap(p,'lift:2')
    snap(p,'traces')
    assert '后来补件' in p.inner_text('#rvPanel') and p.is_visible('#rvPanel [data-w="seek:sign"]')
    tap(p,'seek:sign');tap(p,'stamp')
    tap(p,'resume');spot(p,'stl');tap(p,'film')
    tap(p,'film:out');tap(p,'film:in')
    assert p.evaluate('S.tasks.stl.seen===3')
    tap(p,'resume');spot(p,'window');tap(p,'walk:hall')
    scene(p,'hall');spot(p,'book');tap(p,'receipt')
    t.route('stlBook')
    for i in [2,1,0]:t.cmd('stlPlace',i)
    t.cmd('stlCount',6);t.cmd('stlOwner',2);t.cmd('stlSign')
    assert not t.active('camera') and '芳' in p.inner_text('.stlError')
    p.reload()
    assert p.evaluate('S.tasks.stl.order==="210" && S.tasks.stl.count===6')
    t.cmd('stlCount',8);t.cmd('stlSign')
    assert t.active('camera')
    t.link('l62','.stlThanks ')
    if p.evaluate('!here().optBack'):t.cmd('optFlip')
    tap(p,'comparePrint')
    assert '据旧照' in p.inner_text('#inside') and not p.evaluate("QCWorld.has('lens')")
    tap(p,'trace:0')
    complete(p,t,'据旧照')


def physical(p):
    start(p,'l62')
    p.evaluate("QCWorld.enter('noodle')")
    for x,y,what in [(409,183,'lift:2'),(143,58,'stamp'),(216,115,'walk:hall')]:
        click_pixel(p,'#rvScene',x/480,y/270)
        p.locator('#rvPanel [data-w="'+what+'"]:visible').first.wait_for(timeout=4500)
        tap(p,what if what=='walk:hall' else 'resume')
    scene(p,'hall')
    click_pixel(p,'#rvScene',232/480,117/270)
    tap(p,'frame')
    assert p.is_visible('.rvWindowTrial')


def stool_web(p):
    t=start(p,'stlPair',True)
    assert not p.evaluate('S.tasks.stl.seen'),'仅到达底片页就记成已经调查'
    t.cmd('stlFlip','in')
    assert p.evaluate('S.tasks.stl.seen===3')
    t.cmd('stlZoom','in')
    p.locator('[data-act="stlRidges"]').press('Enter')
    assert p.locator('.stlRidges [data-press]').count()==8
    assert not p.evaluate('S.tasks.stl.count')
    t.cmd('close')
    t.link('stlTag')
    t.cmd('stlKeep',0);t.link('stlMiddle','.stlTrade ')
    t.cmd('stlKeep',1);t.link('stlSoup','.stlTrade ');t.cmd('stlKeep',2);t.link('stlBook','.stlTrade ')
    assert not p.locator('.stlBook .stlMarks').count()
    for i in [2,1,0]:t.cmd('stlPlace',i)
    assert p.locator('.stlBook .stlMarks svg').count()==2
    assert '凳脚刷白杠' in p.inner_text('.stlBook') and '凳底写「芳」' in p.inner_text('.stlBook')
    snap(p,'book')
    t.cmd('stlCount',8);t.cmd('stlOwner',2);t.cmd('stlSign')
    assert t.active('camera') and p.evaluate("!QCWorld.has('paper') && !QCWorld.has('lens')")
    t.link('l62','.stlThanks ')
    t.enter('optFlip')
    p.locator('[data-w=comparePrint]').first.press('Enter')
    p.locator('[data-w="trace:0"]').press('Space')
    p.locator('[data-w=pressPrint]').press('Enter')
    assert t.active('l62') and p.evaluate('Q.lensSource()')=='据旧照'
    snap(p,'keyboard')


def revisit(p):
    t=start(p,'l62')
    p.evaluate("QCWorld.pickup('lens');persist()")
    t.cmd('optFlip');tap(p,'comparePrint')
    assert not t.active('camera') and not p.is_visible('[data-w="trace:1"][aria-pressed=true]')
    t.cmd('close')
    p.evaluate("Q.stools.state().done=true;Q.confirmLens('photo');refresh()")
    tap(p,'comparePrint')
    assert '2023' in p.inner_text('[data-w="walk:hall"]')
    tap(p,'walk:hall')
    assert '2023' in p.inner_text('#rvHeader')
    spot(p,'lens');tap(p,'frame')
    assert '2008' in p.inner_text('#rvPanel') and '复原' in p.inner_text('#rvPanel')
    tap(p,'overlayPrint')
    assert p.evaluate('Q.lensSource()')=='据旧照'
    tap(p,'page:l62');tap(p,'comparePrint')
    tap(p,'trace:0');tap(p,'pressPrint')
    assert not p.locator('#inside [data-go="guest-blue"]').count()
    t.cmd('close')
    p.evaluate("flag('consent');refresh()")
    tap(p,'comparePrint')
    assert '交给了谁' in p.inner_text('#inside')
    t.link('guest-blue')
    t.route('guest')
    assert p.evaluate("here().anchor==='guest-blue'")


if __name__=='__main__':
    names=[k for k in sys.argv[1:] if not k.startswith('--')] or ['map_route','map_first','cashier','web_only','objects','independent','legacy','angles','noodle','stool_web','revisit','early_window','title_order']+([] if '--phone' in sys.argv else ['physical','camera_drag'])
    w,h=(390,844) if '--phone' in sys.argv else (1280,720)
    with browser_pool():
        for name in names:
            with game(w,h,story=True,has_touch=w<500) as p:
                globals()[name](p)
            print('LENS',name,w,'passed',flush=True)
