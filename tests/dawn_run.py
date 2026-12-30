"""从拍照页经亲手取样、追报、排铅、查号、对声与纸夹，封四版并逐次读取刊后结果。"""
import play
from dawn_light import spot
from dawn_frame import view, aim, marks
from refit_ending import public_text


class Investigator(play.Player):
    def cmd(self, key, v=None, area=None):
        super().cmd(key, v, area)
        if key=='compare' and self.p.is_visible('#lightGlass'):
            for x,y,frame in [(195,75,'Old'),(345,114,'Old'),(292,102,'Old'),(234,140,'New')]:
                spot(self.p,x,y)
                self.click('#light'+frame)
            assert len(self.p.evaluate('QCWorld.lightMarks()'))==4
        elif key=='preview' and self.p.is_visible('.publicSample'):
            public_text(self.p.inner_text('.publicSample'),self.p.evaluate('S.story.public+S.story.envelope'))
            assert '红票' in self.p.locator('.ed-cost').first.inner_text()
            assert '凳脚' in self.p.locator('.ed-cost').last.inner_text()
        elif key=='guestSearch':
            assert not self.p.locator('.rvClipButton,.rvMemos,.rvInkStrip,.rvCostMemo').count()
            assert not self.p.evaluate("QCWorld.witnessReceipt('cats')||QCWorld.sameMailbox()")
    def group_press(self):
        super().group_press()
        for leaf,steps in [('noon',['wire','original']),('screen',['screen']),('bulletin',[])]:
            self.enter('chainRead',leaf)
            for step in steps:self.enter('chainTrace',step)
        self.enter('chainPin')
        assert self.p.evaluate("['chainOriginal','chainWire','chainScreen','chainBulletin'].every(k=>QCWorld.flags()[k])")
    def signatures(self,id='claim-1',miss=False):
        super().cmd('match')
        for key,pos in [('idCats',2),('idNames',1)]:
            self.world(key)
            self.world('idHole:'+str(pos))
            assert not self.active('number')
            super().cmd('match')
        self.world('idPress')
        assert self.active('number') and self.p.evaluate('Q.hasIdSamples()')
    def world(self,key):
        super().world(key)
        if key=='renew:active':
            self.key('.rvYears .rvInkReview summary','Enter')
            super().world('idDates')
            self.key('.rvInkStrip input','End')
            assert self.p.evaluate("QCWorld.sameMailbox()")
            super().world('inkDone')
    def fit(self):
        p=self.p
        self.key('[data-tape=done] [data-w=frameDesk]','Enter')
        aim(p)
        for i in [2,1]:
            for _ in range(i):view(p,'cue').press('Enter')
            view(p,'check').press('Enter')
        assert marks(p)==[True]*3
        p.keyboard.press('Escape')
        assert '0.7 秒' in p.inner_text('[data-tape=done]')
    def link(self,dest,area=None):
        super().link(dest,area)
        if dest=='release' and self.p.locator('.rvClipButton').count():
            for group,keys in [('public','type screen wire ledger lightBoat lightCoat lightStools lightTicket'),
                               ('envelope','letter cats names years frame')]:
                self.world('reviewNotes:'+group)
                for key in keys.split():
                    self.world('turnNote:'+key)
                    assert self.p.locator('.rvMemos').get_attribute('data-key')==key
                self.world('useNote')
            assert self.p.evaluate('checkState(S)&&!S.story.public&&!S.story.envelope')
            print('13 real items on the same desk PASS', flush=True)


if __name__=='__main__':
    with play.game(pure=True) as p:
        p.set_default_timeout(7500)
        t=Investigator(p)
        play.opening(t)
        play.relay(t)
        play.audio(t)
        t.fit()
        play.endings(t)
        assert p.evaluate('checkState(S)')
        print('same-save through all endings PASS')
