"""支线桌面。第一次读、先看另一人、选错、撤销与放大。"""
import sys
from play import game,browser_pool,Player
from reading_workbench import arrive,edge,visible_text


def book(p):
    t=Player(p)
    arrive(p,'bkfMarket')
    text=visible_text(p)
    assert '车圈儿' in text and '报袋' in text and '花盆' not in text and '叶脉' not in text,text
    assert not edge(p,'[data-act=bkfTurn][data-val="1"]')
    t.enter('bkfAsk',1)
    assert '花盆' in p.inner_text('.bkfMsg')
    t.enter('bkfAsk',0)
    t.enter('bkfTurn',1)
    t.enter('bkfTag')
    t.enter('bkfTrade',1)
    assert '顶针' in p.inner_text('.bkfMsg')
    t.enter('bkfTurn',2)
    t.enter('bkfTag')
    t.enter('bkfTrade',2)
    assert '我等的不是' in p.inner_text('.bkfMsg')
    t.enter('bkfTrade',1)
    assert '车圈儿' in p.inner_text('.bkfMsg') and '单车逛花市' in p.inner_text('.bkfTitle')
    t.enter('bkfUndo')
    assert p.is_visible('.bkfThread') and p.evaluate('S.tasks.bkf.tag[0]===2 && checkState(S)')


def loan(p):
    t=Player(p)
    arrive(p,'stlBook')
    text=visible_text(p)
    assert '阿芳没欠我们什么' in text and '归还' in text and '白杠' not in text,text
    assert not p.locator('.stlLine:visible').count()
    t.link('stlPair')
    t.cmd('stlFlip', 'in')
    t.link('stlTag')
    t.cmd('stlKeep', 0)
    t.link('stlMiddle')
    t.cmd('stlKeep', 1)
    t.link('stlSoup')
    t.cmd('stlKeep', 2)
    t.link('stlBook')
    t.route('stlBook')
    for i in [2,1]:
        t.enter('stlPlace',i)
        assert not p.locator('.stlLine:visible').count()
    p.reload()
    assert p.evaluate("S.tasks.stl.order==='21'")
    t.enter('stlPlace',0)
    assert p.is_visible('[data-act=stlCount]:focus') and p.is_visible('.stlMarks')
    assert not edge(p,'[data-act=stlCount]')
    if p.viewport_size['width']>=390:
        assert not edge(p,'[data-act=stlSign]')
    t.enter('stlCount',8)
    t.enter('stlOwner',2)
    t.enter('stlPeel',1)
    assert p.is_visible('[data-act=stlCount][aria-pressed=true]')
    t.enter('stlAgain')
    for i in [2,1,0]:t.enter('stlPlace',i)
    t.enter('stlSign')
    assert '八只' in p.inner_text('.stlThanks') and p.evaluate('checkState(S)')


def tools(p):
    t=Player(p)
    for k,cell,down,undo,zoom in [('nctEdit','nctPad',6,'nctUndo','nctZoom'),('nwsDesk','nwsSnip',9,'nwsUndo','nwsZoom')]:
        arrive(p,k)
        sel=f'[data-act={cell}]'
        assert p.locator(sel+'[tabindex="0"]').count()==1
        t.enter(zoom)
        key=p.locator(sel+'[tabindex="0"]')
        start=int(key.get_attribute('data-val'))
        size=key.bounding_box()
        assert size['width']>=43.9 and size['height']>=43.9,size
        key.press('ArrowDown')
        assert int(p.locator(sel+':focus').get_attribute('data-val'))==start+down
        assert p.locator(sel+'[tabindex="0"]').count()==1
        p.keyboard.press('Space')
        t.enter(undo)
        t.enter(zoom)
        assert p.evaluate('checkState(S) && paper.scrollWidth<=paper.clientWidth+1')


def props(p):
    """有数字可查的支线保留每个时间，先说眼前能做的事。"""
    t=Player(p)
    arrive(p,'cbxBox')
    assert len(visible_text(p))<=170 and '插卡' in visible_text(p)
    assert '不接' in p.inner_text('.cbx-top')
    t.key('.cbx-help summary','Space')
    assert 'C' in p.inner_text('.cbx-help') and 'H' in p.inner_text('.cbx-help')
    t.enter('cbxCard')
    assert '摘' in p.inner_text('.cbx-box')
    arrive(p,'votPoll')
    assert '47' in p.inner_text('.vot-summary') and p.locator('.vot-rack button').count()==3
    assert '三款都可选' not in p.inner_text('.vot-hint')
    t.enter('votPick',1)
    assert '「' in p.inner_text('.vot-speech') and '47' in p.inner_text('.vot-summary')
    t.enter('votVote')
    assert '48' in p.inner_text('.vot-summary') and '改票' in p.inner_text('.vot-hint')
    t.enter('votUndo')
    assert '47' in p.inner_text('.vot-summary')
    arrive(p,'pgrDesk')
    assert '18:16' in p.inner_text('.pgr-lcd')
    assert p.locator('.pgr-times button:visible').count()==10
    t.enter('pgrQuery','西门')
    assert '18:19' in p.inner_text('.pgr-lcd')
    arrive(p,'nctList')
    assert p.is_visible('.nctPaper [data-go=nctEdit].primary')
    assert not p.is_visible('#r-nctList .qr-next')
    assert '2014.09.06' in p.inner_text('.nctPaper')
    t.link('nctEdit','.nctPaper ')
    t.enter('back')
    assert p.is_visible('.nctPaper [data-go=nctEdit]')
    arrive(p,'capSign')
    assert '黑场' in p.inner_text('.cap-note') and '纸背' not in p.inner_text('.cap-note')
    assert p.is_visible('.cap-note [data-go=capDesk].primary')
    arrive(p,'winBell')
    assert p.locator('.win-meters .win-line').count()==5
    assert all(k in p.inner_text('.win-meters') for k in ('2019','18:49','19:20'))
    t.enter('winStep',-1)
    t.enter('winAlign')
    assert p.evaluate('S.tasks.win.timed && checkState(S)')


if __name__=='__main__':
    failed=[]
    with browser_pool():
        for name in sys.argv[1:] or ['book','loan','tools','props']:
            for w,h in [(390,844),(1366,768),(320,675)]:
                with game(w,h,story=True,reduced_motion='reduce',is_mobile=w<500,has_touch=w<500) as p:
                    try:
                        globals()[name](p)
                        print('ok',name,w,flush=True)
                    except Exception as e:
                        failed.append((name,w,str(e)[:180]))
                        print('fail',failed[-1],flush=True)
    assert not failed,failed
