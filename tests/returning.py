"""停航前后的时间、暂停和隔段时间回来的提醒。修改时间只针对浏览器临时档。"""
import sys
from play import game, Player
from river import tap, scene, spot, photos


def opening():
    with game(story=True) as p:
        scene(p, 'opening')
        p.locator('#rvSubtitle').filter(has_text="旅客").wait_for(timeout=11000)
        assert '2008' in p.inner_text('#rvHeader time')
        assert '旅客' in p.inner_text('#rvSubtitle')
        assert p.locator('#rvHeader button:visible').count()==1 and p.is_visible('[data-w=skip]')
        p.locator('#rvScene').click()
        p.locator('#rvStory [data-w=nextBeat]').wait_for()
        p.wait_for_timeout(180)
        stamp=p.evaluate('QCWorld.elapsed()')
        p.wait_for_timeout(700)
        assert p.evaluate('QCWorld.elapsed()')==stamp
        assert '继续播放' in p.inner_text('#rvStory')
        tap(p,'nextBeat')
        p.locator('#rvSubtitle').filter(has_text="咔嚓").wait_for(timeout=20000)
        assert '2008' in p.inner_text('#rvHeader time')
        p.locator('#rvHeader time').filter(has_text="2023").wait_for(timeout=8500)
        assert '十五年' in p.inner_text('#rvSubtitle')
        assert '2008' not in p.inner_text('#rvHeader time')
        scene(p,'jetty')
        assert '2023' in p.inner_text('#rvHeader time') and not p.evaluate('S.shot')
    with game(story=True, reduced_motion='reduce') as p:
        scene(p,'opening')
        assert p.evaluate('QCWorld.still()')
        for year,line in [('2008','旅客'),('2008','咔嚓'),('2023','十五年')]:
            scene(p,'opening')
            assert year in p.inner_text('#rvHeader time') and line in p.inner_text('#rvSubtitle')
            tap(p,'nextBeat')
        scene(p,'jetty')
    print('自然播放、停表、十五年变迁、静帧通过', flush=True)


def delay(p, minutes=45):
    p.evaluate("""mins=>{
      const s=JSON.parse(localStorage.getItem(SLOT));
      s.savedAt=Date.now()-mins*60*1000;
      localStorage.setItem(SLOT, JSON.stringify(s))
    }""",minutes)
    p.reload()


def recall():
    with game(390,844,story=True) as p:
        tap(p,'skip');photos(p)
        delay(p,5)
        assert '上次' not in p.inner_text('#toast')
        delay(p)
        assert '核对旧照' in p.inner_text('#toast')
        assert not p.evaluate('S.clues.path||S.clues.compared||false')
        t=Player(p)
        t.link('quote');t.cmd('compare')
        p.locator('#wipe').press('End');p.locator('#wipe').press('Home')
        t.cmd('pair');t.link('ledger');tap(p,'replacement');t.cmd('path',0)
        assert t.active('path') and not p.evaluate("received('image')")
        tap(p,'returnPhoto')
        assert p.evaluate("received('image') && S.river.flags.returnedPhoto")
        assert t.active('path') and p.is_visible('#taskDock')
        assert '原话' in p.inner_text('#prompt') and '启事' not in p.inner_text('#prompt')
        t.link('topic');t.route('topic')
        tap(p,'torn');t.cmd('close')
        t.cmd('back');t.route('ledger')
        assert '闸口' in p.inner_text('.gate-slip') and not p.evaluate('S.river.flags.gate')
        tap(p,'openGate')
        delay(p)
        scene(p,'past')
        assert '上次停在' in p.inner_text('#rvCaption')
        assert '旧照已交给向晚' in p.inner_text('#rvCaption')
        assert not p.evaluate('S.river.flags.gate')
        spot(p,'gate')
        tap(p,'bill')
        assert not p.inner_text('#rvCaption') and '烦请本人联系' in p.inner_text('#rvPanel')
        tap(p,'resume')
        tap(p,'web')
        delay(p)
        assert '旧照已交给向晚' in p.inner_text('#toast') and '纸角的后半句' in p.inner_text('#toast')
        assert p.evaluate('S.river.flags.gate') and '闸口' not in p.inner_text('#toast')
        assert not p.evaluate('S.guest||S.ending||S.clues.fold||S.story.caption')
        p.keyboard.press('Tab')
        assert not p.inner_text('#toast')
        assert p.evaluate('S.story.questionsOnly')
    with game(pure=True) as p:
        delay(p)
        assert not p.inner_text('#toast')
    print('30 分钟以上回桌、复原图、短刷新、完整桌面互不干扰', flush=True)


if __name__=='__main__':
    if '--recall' not in sys.argv:
        opening()
    if '--opening' not in sys.argv:
        recall()
