"""B4 排字单。用隔离的离线 Edge 操作，错样只留在校对桌上。"""
import sys
from play import Player, browser_pool, game
from dawn_press import alignment, fit, visit


def board(t, source='print', open_title=False):
    t.p.evaluate("""([key,open])=>{
      S.clues[key]=true;
      if(open)S.story.sawFullTitle=true
    }""", [source, open_title])
    visit(t, 'proof')


def turn(t, key):
    t.key(f'[data-w="{key}"]', 'Enter')


def set_type(t):
    p=t.p
    visit(t, 'proof')
    assert not p.locator('.rvType :is(.rvSlug,.rvGap,.rvWaste,.rvSight,[data-w=impress])').count()
    board(t)
    assert '找拍黄雨衣的姑娘' not in p.text_content('.rvType')
    assert '镜头后' not in p.inner_text('.rvType')
    assert p.locator('.rvSort').all_inner_texts()==list('找黄雨衣的姑娘')
    turn(t,'slug:0')
    turn(t,'gap:1')
    alignment(p,1)
    assert p.is_visible('.rvSight[data-side=coat]') and '镜头里' in p.inner_text('.rvImprint')
    assert not p.evaluate('QCWorld.flags().typeWear || S.clues.proof || QCWorld.has("leadType")')
    turn(t,'impress')
    assert p.evaluate('QCWorld.flags().typeWear && checkState(S) && !S.story.sawFullTitle')
    wrong=p.locator('.rvWaste')
    assert '找穿黄雨衣的姑娘' in wrong.inner_text()
    assert wrong.locator('mark').all_inner_texts()==['穿']
    assert '找拍黄雨衣的姑娘' not in p.text_content('.rvType')
    turn(t,'slug:1')
    p.reload()
    assert '找穿黄雨衣的姑娘' in wrong.inner_text() and '镜头里' in wrong.inner_text()
    assert p.is_visible('.rvSight[data-side=camera]') and '镜头后' in p.inner_text('.rvImprint')
    assert not t.active('proof') and not p.evaluate('QCWorld.has("leadType")')
    turn(t,'gap:3')
    turn(t,'impress')
    assert '找黄雨拍衣的姑娘' in wrong.inner_text() and '找穿' not in wrong.inner_text()
    assert ''.join(wrong.locator('mark').all_inner_texts())=='黄雨拍'
    assert p.evaluate('!S.clues.proof && !Q.titleTimelineDone() && !S.story.sawTransfer')
    turn(t,'gap:1')
    turn(t,'impress')
    p.reload()
    assert p.evaluate('S.clues.proof && QCWorld.has("leadType") && checkState(S)')
    assert p.evaluate('QCWorld.flags().typeMethod==="set" && QCWorld.flags().typeWear')
    assert not p.locator('.rvWaste,.rvGap,.rvSlug,[data-w=impress]').count()
    assert '穿' not in p.inner_text('.rvType')
    assert p.is_visible('.rvSight[data-side=camera]') and '镜头后' in p.inner_text('.rvStamped')
    alignment(p,1)
    fit(p,'#paper')


def take_type(t):
    p=t.p
    board(t,'sub')
    turn(t,'unsealTitle')
    assert '08:37' in p.inner_text('.rvTitleSlip')
    assert p.locator('.rvOverlay [data-act=erase]').all_inner_texts()==list('找拍黄雨衣的姑娘')
    assert not p.locator('.rvSlug').count()
    t.enter('erase',4)
    assert p.is_visible('.rvTakeTray') and '衣' in p.inner_text('.rvTakeTray')
    turn(t,'impress')
    assert '仍有出入' in p.inner_text('.rvImprint') and not t.active('proof')
    assert '找拍黄雨的姑娘' in p.inner_text('.rvWaste')
    assert ''.join(p.locator('.rvWaste mark').all_inner_texts())=='拍黄雨'
    t.enter('erase',1)
    assert '找黄雨衣的姑娘' in p.inner_text('.rvImprint')
    assert p.is_visible('.rvSight[data-side=coat]')
    assert not t.active('proof') and not p.evaluate('QCWorld.flags().typeWear')
    t.key('[data-w=impress]', 'Space')
    assert p.evaluate('S.clues.proof && QCWorld.flags().typeMethod==="lift" && checkState(S)')
    assert p.is_visible('.rvSight[data-side=camera]') and not p.locator('.rvWaste').count()
    assert not p.evaluate('Q.titleTimelineDone() || S.story.sawTransfer')
    assert p.evaluate('document.activeElement.matches(".rvStamped")')
    alignment(p,1)


def point(p, selector, fraction=.5):
    r=p.locator(selector).bounding_box()
    return r['x']+fraction*r['width'],r['y']+.5*r['height']


def move_type(t):
    """拖起来时预览套位，松在格外或按 Escape，均不把预览写进进度。"""
    p=t.p
    board(t)
    start='[data-w="slug:1"]'
    hole='[data-w="gap:3"]'
    p.mouse.move(*point(p,start))
    p.mouse.down()
    p.mouse.move(*point(p,hole),steps=6)
    assert p.locator('.rvType .rvFloat').count()==1, '要看得见拣起来的铅字'
    assert p.locator('.rvType .rvFloat').inner_text()=='拍'
    assert p.is_visible('.rvTrial .aim') and not p.evaluate('Number.isInteger(QCWorld.flags().gap)')
    alignment(p,3)
    p.keyboard.press('Escape')
    p.mouse.up()
    assert not p.locator('.rvFloat,.rvType .aim,.rvType .rvSpace').count()
    assert not p.evaluate('Number.isInteger(QCWorld.flags().slug)')
    p.drag_and_drop(start,hole)
    alignment(p,3)
    p.drag_and_drop(hole,'[data-w="gap:0"]')
    assert p.evaluate('QCWorld.flags().gap===0')
    t.key('[data-w="gap:0"]','ArrowRight')
    assert p.evaluate('QCWorld.flags().gap===1 && document.activeElement.dataset.w==="gap:1"')
    alignment(p,1)
    press='[data-w=impress]'
    left=point(p,press,.1)
    p.mouse.move(*left)
    p.mouse.down()
    p.mouse.move(*point(p,press,.46),steps=6)
    assert 0<p.locator('.rvTrial .rvWet').count()<8
    assert not t.active('proof')
    p.mouse.up()
    assert not t.active('proof') and not p.locator('.rvWet').count()
    p.mouse.move(*left)
    p.mouse.down()
    p.mouse.move(*point(p,press,.94),steps=8)
    assert p.locator('.rvTrial .rvWet').count()==8 and not t.active('proof')
    p.mouse.up()
    assert t.active('proof') and p.evaluate('checkState(S)')


def touch(p):
    session=p.context.new_cdp_session(p)
    def move(src,dst,cancel=False):
        def finger(f):
            return [dict(x=src[0]+f*(dst[0]-src[0]), y=src[1]+f*(dst[1]-src[1]))]
        for kind,points in [('touchStart',finger(0)),('touchMove',finger(.5)),('touchMove',finger(1)),
                            ('touchCancel' if cancel else 'touchEnd',[])]:
            session.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=points))
        p.wait_for_timeout(60)
        assert not p.locator('.rvWet,.rvFloat,.rvType .aim').count()
    return move


def swipe(t):
    p=t.p
    board(t,'sub')
    drag=touch(p)
    def move(a,b,cancel=False):
        p.locator(a).scroll_into_view_if_needed()
        drag(point(p,a,.12 if a==b else .5),point(p,b,.92 if a==b else .5),cancel)
    slug,gap,roller='[data-w="slug:0"]','[data-w="gap:1"]','[data-w=impress]'
    move(slug,gap,True)
    assert not p.evaluate('Number.isInteger(QCWorld.flags().gap)')
    move(slug,gap)
    assert p.evaluate('QCWorld.flags().slug===0 && QCWorld.flags().gap===1')
    move(roller,roller,True)
    assert not p.evaluate('QCWorld.flags().typeWear || QCWorld.flags().trial')
    move(roller,roller)
    assert p.evaluate('QCWorld.flags().typeWear && !S.clues.proof')
    p.locator('[data-w=unsealTitle]').tap()
    move('[data-act=erase][data-val="1"]','.rvTakeTray')
    assert p.evaluate('S.story.erase===1 && !S.clues.proof')
    p.locator(roller).tap()
    assert p.evaluate('QCWorld.flags().typeMethod==="lift" && S.clues.proof && checkState(S)')


def scroll(t):
    """大字模式下墨辊横贯整张校样，仍能从上面起手把纸向上推。"""
    p=t.p
    p.evaluate('S.size=2')
    board(t)
    drag=touch(p)
    p.locator('.rvGalley').evaluate('el=>el.scrollIntoView({block:"center"})')
    drag(point(p,'[data-w="slug:1"]'),point(p,'[data-w="gap:1"]'))
    assert p.evaluate('QCWorld.flags().slug===1 && QCWorld.flags().gap===1')
    p.locator('.rvRoller').evaluate('el=>el.scrollIntoView({block:"center"})')
    before=p.evaluate('paper.scrollTop')
    x,y=point(p,'.rvRoller')
    drag((x,y),(x+2,y-130))
    assert p.evaluate('paper.scrollTop')>before, '墨辊吃掉了竖向滚动'
    assert not t.active('proof') and p.evaluate('!QCWorld.flags().trial && checkState(S)')


def cancel(t):
    p=t.p
    board(t)
    turn(t,'slug:1')
    turn(t,'gap:1')
    p.mouse.move(*point(p,'[data-w=impress]'))
    p.mouse.down()
    p.keyboard.press('Escape')
    p.mouse.up()
    assert not t.active('proof'), '按住墨辊但尚未移动时，Escape 也应中止'
    p.mouse.move(*point(p,'[data-w="slug:0"]'))
    p.mouse.down()
    p.mouse.move(*point(p,'.rvTitleSlip'),steps=7)
    p.mouse.up()
    assert p.evaluate('QCWorld.flags().slug===1 && QCWorld.flags().gap===1 && !S.clues.proof')
    assert not p.locator('.rvFloat,.rvType .aim').count()
    t.click('[data-w=impress]')
    assert t.active('proof')


def edge(t):
    """最后一格刚着墨就松手，落印应和屏幕上的进度一致。"""
    p=t.p
    board(t)
    turn(t,'slug:1')
    turn(t,'gap:1')
    roller='[data-w=impress]'
    p.mouse.move(*point(p,roller,.1))
    p.mouse.down()
    p.mouse.move(*point(p,roller,.785),steps=6)
    assert p.locator('.rvTrial .rvWet').count()==8 and not t.active('proof')
    p.mouse.up()
    assert t.active('proof'), '八格全部着墨却未核印'
    assert p.evaluate('checkState(S)')


def large(t):
    p=t.p
    board(t)
    for width,height,size in [(1280,720,2),(390,844,2),(320,675,2),(390,844,1),(1366,768,1)]:
        p.set_viewport_size(dict(width=width,height=height))
        p.evaluate("""size=>{
          S.size=size;S.story={};S.clues={print:true};
          for(const key of ['typeTest','trial','slug','gap'])delete QCWorld.flags()[key];
          refresh()
        }""",size)
        turn(t,'slug:0')
        turn(t,'gap:1')
        turn(t,'impress')
        fit(p,'#paper')
        alignment(p,1)
        limits=p.locator('.rvReading .rvWaste').evaluate("""el=>{
          const r=el.getBoundingClientRect(),frame=paper.getBoundingClientRect();
          return [frame.top,r.top,r.bottom,frame.bottom]
        }""")
        assert limits[0]-1<=limits[1]<limits[2]<=limits[3]+1,(width,size,'错样不能被底栏遮住',limits)
        turn(t,'slug:1')
        alignment(p,1)
        fit(p,'#paper')
        turn(t,'unsealTitle')
        t.enter('erase',4)
        turn(t,'impress')
        fit(p,'#paper')
        assert p.locator('.rvTakeTray').evaluate("""el=>{
          const text=new Range();text.selectNodeContents(el.lastChild);
          return text.getClientRects().length===1
        }"""),(width,size,'取字槽标签断行')
        t.enter('erase',1)
        turn(t,'impress')
        assert t.active('proof') and p.evaluate('checkState(S)')
        fit(p,'#paper')


def archive(t):
    """留底能复看两个所指，不把推测落成正式的七格字样。"""
    p=t.p
    board(t)
    turn(t,'slug:1')
    turn(t,'gap:1')
    turn(t,'impress')
    for replay in (False,True):
        if replay:
            visit(t,'source')
            visit(t,'proof')
        assert p.locator('.rvStamped .rvSight').evaluate_all(
            'items=>items.map(img=>img.dataset.side)')==['coat','camera']
        assert p.locator('.rvSort').all_inner_texts()==list('找黄雨衣的姑娘')+list('找黄雨衣的姑娘')
        assert p.locator('.rvPressed').inner_text()=='拍'
        assert '穿' not in p.inner_text('.rvType')
        assert not p.evaluate('S.story.sawTransfer || Q.titleTimelineDone() || QCWorld.flags().typeWear')
        assert p.evaluate('checkState(S)')


def older(t):
    """兼容尚无错样编号的试排档，不替旧校对记录补造来源，也不替访客落纸。"""
    p=t.p
    board(t)
    p.evaluate('Object.assign(QCWorld.flags(),{slug:0,gap:1,trial:true});refresh()')
    assert p.locator('.rvWaste mark').inner_text()=='穿'
    assert not p.evaluate('QCWorld.flags().typeWear || S.clues.proof')
    p.evaluate("""()=>{
      S.guest=true;refresh();
      QCWorld.moves.slug(1);QCWorld.moves.gap(1);
      QCWorld.handlers.unsealTitle();QCWorld.handlers.impress()
    }""")
    assert not p.locator('.rvType .rvSlug,.rvType [data-w=impress]').count()
    assert p.evaluate('!S.clues.proof && !S.story.sawFullTitle && QCWorld.flags().slug===0 && checkState(S)')
    p.evaluate('S.guest=false;S.clues={proof:true};go("proof")')
    assert '此前已核，来源未留存' in p.inner_text('.rvTitleSlip')
    assert not p.locator('.rvWaste,.rvType .rvSlug,.rvTitleSlip [data-go]').count()
    assert p.evaluate('!QCWorld.flags().typeMethod && checkState(S)')


def compare(t):
    """真实网页路径。换字后上一道错样留在眼前，字架不随之上下跳。"""
    p=t.p
    t.url('paper.qc/proof')
    t.link('print','.rvTitleSlip ')
    t.link('seek','.proof-attachment ')
    t.cmd('back')
    t.cmd('original','print')
    t.evidence('print','seek')
    t.cmd('inqSkipTime')
    t.route('proof')
    for key in ('slug:0','gap:1','impress'):
        turn(t,key)
    before=point(p,'[data-w="slug:1"]')
    t.click('[data-w="slug:1"]')
    assert before==point(p,'[data-w="slug:1"]')
    rect=p.locator('.rvWaste').evaluate("""el=>{
      const frame=paper.getBoundingClientRect();
      return [frame.top,el.getBoundingClientRect().bottom,frame.bottom]
    }""")
    assert rect[0]<rect[1]<=rect[2]+1,('上一张错样被底栏裁掉',rect)
    assert '镜头里' in p.inner_text('.rvWaste') and '镜头后' in p.inner_text('.rvReading')
    turn(t,'impress')
    assert p.evaluate('S.clues.proof && !Q.titleTimelineDone() && checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for name in sys.argv[1:] or ['set_type','take_type','move_type','swipe','scroll','cancel','edge','large','archive','older','compare']:
            mobile=name in ('swipe','scroll')
            width,height={'swipe':(390,844),'scroll':(320,675)}.get(name,(1366,768))
            with game(width,height,pure=name in ('take_type','compare'),
                      has_touch=mobile,is_mobile=mobile) as p:
                p.evaluate('full=>{S.quiet=true;S.river.flags.fullWeb=full;QCWorld.web("photo")}',name=='compare')
                globals()[name](Player(p))
                print('PASS',name,flush=True)
