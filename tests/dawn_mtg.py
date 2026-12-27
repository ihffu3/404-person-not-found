"""沿着毕业册的第四张纸，去找夜校旧门。python -B tests/dawn_mtg.py"""
import sys

from exhibits import open_web
from play import Player, browser_pool, game
from refit_scene import size
from river import scene, spot, tap


def visit(t, dest):
    t.url(t.p.evaluate('id=>address(id)', dest))


def finish(t):
    p, c = t.p, t.cmd
    visit(t, 'inkbCards-8')
    t.link('mtgCorner', '#r-inkbCards-8 ')
    t.link('mtgHinge')
    t.link('mtgAsk')
    t.link('mtgDesk')
    t.route('mtgDesk')
    assert not p.evaluate('S.tasks.mtg || Q.mtgPrint()')
    c('mtgFix')
    assert '树' in p.inner_text('.mtg-line') and not p.evaluate("Q.hasEcho('inkbCards-8')")
    c('mtgRight')
    p.reload()
    t.route('mtgDesk')
    c('mtgRight')
    c('mtgRight')
    c('mtgFix')
    assert p.evaluate("Q.hasEcho('inkbCards-8')&&!Q.hasEcho('inkbClear-6')")
    c('mtgTurn')
    c('mtgFix')
    assert '反' in p.inner_text('.mtg-line')
    c('mtgFlip')
    c('mtgUp')
    c('mtgRight')
    c('mtgRight')
    c('mtgFix')
    assert p.evaluate("Q.hasEcho('inkbClear-6')&&!Q.mtgPrint()")
    assert p.is_visible('.mtg-top [data-go=mtgHinge]')
    c('mtgOpen')
    c('mtgClose')
    assert state(p)['gate']==0
    for _ in range(3):
        c('mtgOpen')
    assert p.is_visible('.mtg-top [data-go=mtgCorner]')
    c('mtgRight')
    c('mtgRight')
    c('mtgLeft')
    assert not p.locator('[data-act=mtgMeet]').count()
    c('mtgRight')
    c('mtgMeet', 1)
    assert p.evaluate("Q.hasEcho('mtgAsk-1')&&S.tasks.mtg.done&&checkState(S)")
    original = p.evaluate('Q.mtgPrint().toDataURL()')
    c('mtgDish')
    assert original != p.evaluate('Q.mtgPrint().toDataURL()')
    for rid in ('inkbCards-8', 'inkbClear-6', 'mtgAsk-1'):
        t.link(rid, '.mtg-post ')
        assert p.is_visible('#r-'+rid+' .mtg-letter')
        t.link('mtgDesk', '#r-'+rid+' .mtg-letter ')


def story():
    with game(pure=True, reduced_motion='reduce') as p:
        finish(Player(p))


def state(p):
    return p.evaluate('S.tasks.mtg')


def photo(p):
    return p.evaluate('Q.mtgPrint()?.toDataURL()')


def fits(p):
    bad = p.locator('.mtg,.mtg *,.mtg-letter,.mtg-letter *,.mtg-clue').evaluate_all("""elements=>elements
      .filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+2)
      .map(el=>[el.className,el.scrollWidth,el.clientWidth])""")
    assert not bad, bad
    assert p.evaluate('checkState(S)')


def visible_board(p):
    # 最小屏幕仍要能一边看画面一边拨动。历史来信可在下方翻阅。
    stats = p.evaluate("""async ()=>{
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      const clip=paper.getBoundingClientRect();
      const end=paper.querySelector('.qb-rail')?.getBoundingClientRect().bottom||clip.top;
      const canvas=paper.querySelector('.mtg-pic').getBoundingClientRect();
      const buttons=paper.querySelector('.mtg-controls').getBoundingClientRect();
      return [end,canvas.top,buttons.bottom,clip.bottom]
    }""")
    assert stats[1]>=stats[0]-1 and stats[2]<=stats[3]+1, stats


def scene_entry(t):
    p=t.p
    visit(t,'mtgAsk')
    tap(p, 'visit:mtg')
    scene(p, 'oldgate')
    spot(p, 'mtg')
    tap(p, 'game:mtg')
    assert p.locator('#web.qb-on[data-bench=mtg] .qb-mat').count()==1


def transparent():
    with game(pure=True, reduced_motion='reduce') as p:
        t=Player(p)
        visit(t, 'mtgDesk')
        def colors(region):
            return p.locator('.mtg-pic').evaluate("""(el,region)=>{
              const data=el.getContext('2d').getImageData(...region).data;
              return new Set(new Uint32Array(data.buffer)).size;
            }""",region)
        # 透过膜仍能数出树冠的绿、树干的棕和背景的霞光。全色底板会把树盖掉。
        assert colors([55, 26, 54, 60]) > 12
        for _ in range(3):
            t.cmd('mtgRight')
        assert colors([262, 16, 38, 37]) > 10
        assert '压' in p.inner_text('.mtg-line')
        t.cmd('mtgFix')
        assert state(p)['level']==1 and not photo(p)


def drag(p, start, stop, touch=False):
    art=p.locator('.mtg-pic')
    art.scroll_into_view_if_needed()
    box=art.bounding_box()
    def point(x,y):
        return box['x']+box['width']*x/360, box['y']+box['height']*y/186
    x,y=point(*start)
    x2,y2=point(*stop)
    if touch:
        cdp=p.context.new_cdp_session(p)
        def finger(kind,a,b):
            cdp.send('Input.dispatchTouchEvent',{'type':kind,
                'touchPoints':[] if kind=='touchEnd' else [{'x': a,'y': b}]})
        finger('touchStart',x,y)
        for i in range(1,7):
            finger('touchMove',x+(x2-x)*i/6,y+(y2-y)*i/6)
        finger('touchEnd',x2,y2)
        cdp.detach()
    else:
        p.mouse.move(x,y)
        p.mouse.down()
        p.mouse.move(x2,y2,steps=6)
        p.mouse.up()


def paper(t,touch=False):
    p=t.p
    def press(act):
        el=p.locator('.mtg [data-act="mtg'+act+'"]').first
        el.tap() if touch else el.click()
    fits(p)
    visible_board(p)
    drag(p,(37,78),(79,78),touch)
    assert state(p) and state(p)['x']==0
    press('Fix')
    assert state(p)['level']==1
    fits(p)
    visible_board(p)
    press('Turn')
    press('Flip')
    p.reload()
    assert not state(p)['turn'] and not state(p)['flip']
    drag(p,(153,88),(181,76),touch)
    assert state(p)['x']==0 and state(p)['y']==0
    press('Fix')
    fits(p)
    assert state(p)['level']==2
    visible_board(p)
    drag(p,(180,127),(136,159),touch)
    assert state(p)['gate']==3
    assert not p.locator('[data-act=mtgMeet]:visible').count()
    drag(p,(63,156),(137,156),touch)
    assert state(p)['x']==0
    visible_board(p)
    press('Meet')
    assert state(p)['signal']==1 and photo(p)
    fits(p)


def touch():
    with game(320,568,has_touch=True,is_mobile=True,reduced_motion='reduce') as p:
        t=Player(p)
        open_web(t)
        size(p,2)
        scene_entry(t)
        assert not state(p)
        paper(t,True)
        p.set_viewport_size({'width':844,'height':390})
        fits(p)


def mouse():
    with game(reduced_motion='no-preference') as p:
        t=Player(p)
        open_web(t)
        scene_entry(t)
        paper(t)
        before=photo(p)
        t.cmd('mtgCloth')
        assert before!=photo(p)


def wide():
    # 横屏和大字并用时，门牌与翻面键必须同时留在纸上。
    for w,h in ((1366,768),(1024,600),(844,390),(568,320)):
        with game(w,h,has_touch=True,is_mobile=w<1000,reduced_motion='reduce') as p:
            t=Player(p)
            open_web(t)
            size(p,2)
            scene_entry(t)
            visible_board(p)
            for _ in range(3):
                t.cmd('mtgRight')
            t.cmd('mtgFix')
            visible_board(p)
            fits(p)
            t.cmd('mtgTurn')
            t.cmd('mtgFlip')
            drag(p,(153,88),(181,76),touch=True)
            t.cmd('mtgFix')
            assert state(p)['level']==2
            visible_board(p)


def keyboard_finish(t, signal):
    p=t.p
    visit(t,'mtgDesk')
    board=p.locator('.mtg-pic')
    assert board.get_attribute('tabindex')=='0'
    assert 'ArrowRight' in board.get_attribute('aria-keyshortcuts')
    board.focus()
    for key in ['ArrowRight']*3+['Space','r','f','ArrowRight','ArrowRight','ArrowUp','Enter']:
        p.keyboard.press(key)
    assert state(p)['level']==2
    for key in ['Enter']*3+['ArrowRight']*2:
        p.keyboard.press(key)
    t.enter('mtgMeet',signal)
    assert state(p)['signal']==signal and photo(p)


def keys():
    with game(pure=True,reduced_motion='reduce') as p:
        t=Player(p)
        keyboard_finish(t,2)
        assert '窗' in p.inner_text('.mtg-line')
        assert '明天我先来' in p.get_attribute('.mtg-pic','aria-description')
        t.link('mtgAsk-1','.mtg-post ')
        assert '白帘' in p.inner_text('.mtg-letter')


def archive():
    with game(pure=True,reduced_motion='reduce') as p:
        t=Player(p)
        visit(t,'inkbClear-6')
        t.link('mtgTree','#r-inkbClear-6 ')
        views=[]
        for page in ['mtgTree','mtgCorner','mtgHinge']:
            if page!='mtgTree':
                t.link(page)
            t.route(page)
            canvas=p.locator('.mtg-clue canvas').first
            assert canvas.is_visible() and canvas.get_attribute('aria-label')
            if page=='mtgTree':
                # 拆门前，两根门柱之间仍挂着夜校的牌子。
                assert canvas.evaluate("""c=>{
                  const data=c.getContext('2d').getImageData(157,65,51,22).data;
                  let count=0;
                  for(let i=0;i<data.length;i+=4)if(data[i]>203&&data[i+1]>197&&data[i+2]>140)count++;
                  return count>45
                }""")
            views.append(canvas.evaluate('c=>c.toDataURL()'))
            assert not state(p)
        assert len(set(views))==3
        visit(t,'imeQuote')
        t.link('mtgAsk')
        t.link('mtgDesk')
        assert not state(p)
        t.cmd('mtgRight')
        t.link('mtgTree','.mtg-top ')
        t.route('mtgTree')
        t.cmd('back')
        assert state(p)['x']==-2 and not p.evaluate("Q.hasEcho('inkbCards-8')")


def choice():
    shots=[]
    for signal in [1,2]:
        with game(pure=True,reduced_motion='reduce') as p:
            t=Player(p)
            keyboard_finish(t,signal)
            shots.append(p.evaluate("""()=>{
              const c=Q.mtgPrint().getContext('2d').getImageData(303,70,57,69);
              return [...new Uint32Array(c.data.buffer)]
            }"""))
            t.link('mtgAsk-1','.mtg-post ')
            letter=p.inner_text('#r-mtgAsk-1 .mtg-letter')
            assert ('提着' if signal==1 else '白帘') in letter
    assert sum(a!=b for a,b in zip(*shots))>100, '留窗灯和提灯去接，饭窗还是一样亮'


def privacy():
    with game(pure=True,reduced_motion='reduce') as p:
        t=Player(p)
        keyboard_finish(t,1)
        original=photo(p)
        t.cmd('mtgDish');t.cmd('mtgCloth')
        edited=photo(p)
        assert original!=edited
        p.reload()
        assert edited==photo(p)
        t.click('#giftKey')
        assert p.locator('.den-album[data-source=work] .den-large canvas').evaluate('c=>c.toDataURL()')==edited
        t.cmd('close')
        visit(t,'correction')
        t.cmd('guestSearch')
        for page in ['mtgDesk','inkbCards-8','inkbClear-6','mtgAsk-1']:
            visit(t,page)
            assert p.evaluate("S.guest&&!Q.mtgPrint()&&!Q.mtg.read().done")
            assert not p.locator('.mtg,.mtg-letter,[data-act^=mtg]').count()
        t.cmd('exitGuest')
        assert photo(p)==edited
        visit(t,'den')
        t.cmd('denMode','replay')
        t.cmd('denRun','mtg')
        assert not state(p) and not photo(p)
        t.cmd('mtgRight')
        assert state(p)['x']==-2 and p.evaluate('Q.practicing()')
        t.cmd('denExit')
        assert photo(p)==edited and p.evaluate('checkState(S)')


def oldgate():
    with game(390,844,has_touch=True,reduced_motion='reduce') as p:
        t=Player(p)
        open_web(t)
        visit(t,'mtgAsk')
        tap(p,'visit:mtg')
        scene(p,'oldgate')
        def frame(region):
            return p.evaluate("""async r=>{
              await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
              const ctx=$('rvScene').getContext('2d');
              return [...new Uint32Array(ctx.getImageData(...r).data.buffer)]
            }""",region)
        def different(first,second):
            return sum(a!=b for a,b in zip(first,second))
        blind=[336,86,110,49]
        table=[320,139,127,60]
        shut=frame(blind)
        # 街景夹上对准的塔尖在门的右边。没走到帘子跟前，不能先把它卷起来。
        assert p.evaluate("""()=>{
          const ctx=$('rvScene').getContext('2d');
          const top=ctx.getImageData(308,12,1,1).data[0];
          const pole=ctx.getImageData(308,17,1,1).data[0];
          return top>pole+80
        }""")
        assert p.evaluate("""()=>{
          QCWorld.moves.mtgBlind('2');
          return !S.river.flags.mtgBlind
        }""")
        for level in (1,2):
            spot(p,'blind')
            tap(p,'mtgBlind:'+str(level))
            assert p.evaluate('S.river.flags.mtgBlind')==level
            assert different(shut,frame(blind))>1200
        lifted=frame(blind)
        p.reload()
        scene(p,'oldgate')
        assert frame(blind)==lifted
        spot(p,'blind')
        tap(p,'mtgBlind:0')
        assert frame(blind)==shut and not state(p)
        before=frame(table)
        spot(p,'mtg')
        tap(p,'game:mtg')
        paper(t,True)
        tap(p,'visit:mtg')
        scene(p,'oldgate')
        after=frame(table)
        assert different(before,after)>1700
        spot(p,'table')
        assert '留' in p.inner_text('#rvPanel') or '桌签' in p.inner_text('#rvPanel')
        assert '窗下' in p.inner_text('#rvPanel')
        original=photo(p)
        assert p.is_visible('#rvPanel [data-w=mtgSit]')
        tap(p,'mtgSit')
        assert p.is_visible('#river.rvSitting [data-w=mtgRise]') and not p.is_visible('#rvSites')
        # 坐在桌边时三位同学都在，竖屏能看见桌子两头。
        assert different(after,frame(table))>700
        box=p.locator('#rvScene').bounding_box()
        assert box['x']+box['width']*315/480>=-1 and box['x']+box['width']*445/480<=391
        p.keyboard.press('Escape')
        assert not p.locator('#river.rvSitting').count() and photo(p)==original
        spot(p,'table')
        tap(p,'mtgSit')
        p.locator('[data-w=mtgRise]:visible').tap()
        assert not p.locator('#river.rvSitting').count()
        spot(p,'table')
        tap(p,'game:mtg')
        t.cmd('mtgCloth')
        tap(p,'visit:mtg')
        scene(p,'oldgate')
        assert different(after,frame(table))>300
        spot(p,'table')
        tap(p,'mtgSit')
        p.reload()
        scene(p,'oldgate')
        assert not p.locator('#river.rvSitting').count() and state(p)['cloth']==1
        assert p.evaluate('checkState(S)')


def strict():
    with game(pure=True,reduced_motion='reduce') as p:
        t=Player(p)
        visit(t,'mtgDesk')
        assert not state(p)
        assert p.evaluate("""()=>{
          const fake=paper.querySelector('[data-act=mtgRight]').cloneNode(true);
          fake.dataset.act='mtgMeet';fake.dataset.val='2';
          paper.querySelector('.mtg-controls').append(fake);
          fake.click(); fake.remove();return !S.tasks.mtg
        }""")
        t.cmd('mtgLeft')
        assert state(p)['x']==-4
        assert p.evaluate("""()=>{
          const d=S.tasks.mtg, done={...d,x:0,level:3,done:true,gate:3,signal:1};
          const bad=[null,false,[],{},'x',17,{...d,more:1},{...d,x:-5},{...d,x:'0'},
           {...d,y:1},{...d,signal:2},{...d,dish:1},{...d,cloth:1},{...d,turn:2},
           {...d,gate:1},{...d,flip:'true'},{...d,level:4},{...d,level:1.5},{...d,done:true},
           {...d,level:1,y:3},{...d,level:1,turn:4},{...d,level:2,x:0,gate:2},
           {...done,gate:2},{...done,x:2},{...done,signal:0},{...done,flip:true},
           {...done,dish:3},{...done,cloth:4},{...done,turn:2}];
          return Q.goodMtg(d)&&Q.goodMtg(done)&&bad.every(x=>!Q.goodMtg(x))
        }""")
        assert p.evaluate("""()=>{
          const el=paper.querySelector('[data-act=mtgRight]'),before=JSON.stringify(S.tasks.mtg);
          go('mtgTree');el.click();return before===JSON.stringify(S.tasks.mtg)&&checkState(S)
        }""")


if __name__ == '__main__':
    cases = {test.__name__:test for test in (story,transparent,strict,touch,wide,mouse,keys,archive,choice,privacy,oldgate)}
    with browser_pool():
        for name in sys.argv[1:] or cases:
            cases[name]()
            print('PASS', name, flush=True)
