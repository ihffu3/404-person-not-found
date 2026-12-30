"""在封版前捎话、补给老留言一张回条。每个用例从独立存档开始。"""
import sys
from play import game,Player,browser_pool
from refit_ending import old_copy

home='u.wind/huthalf'
typed='谢谢你那天没有急着关掉机器。有人想当面跟你说声谢谢，方便时去重楼那儿看看吧。'
hand='当年守在后窗的你，谢谢你一直没停机。'


def write(t,line):
    t.url(home)
    t.cmd('greet','huthalf')
    t.p.fill('#greetingText',line)
    t.click('#postForm [type=submit]')
    assert t.p.evaluate('S.ink.huthalf')==line
    assert t.p.is_visible('.postWait')


def again(t):
    t.url('nav.qc')
    t.url(home)
    assert t.p.evaluate('checkState(S) && paper.scrollWidth<=paper.clientWidth+1')
    return t.p.inner_text('.postNote')


def early(t,line=typed):
    p=t.p
    old_copy(t,False)
    # 乙和丁写完才去找入柜条，此时还没读委托书。
    p.evaluate("for(const k of ['terms','catalog','sync','cut'])delete S.clues[k]")
    write(t,line)
    actual=again(t)
    assert '谢谢你捎话' in actual and '长尺' not in actual,actual
    assert not p.evaluate("S.ending || S.story.public || S.story.envelope")
    assert not p.locator('[data-act=postPass]').count()
    t.enter('postAsk','huthalf')
    assert '江面' in again(t)
    assert p.is_visible('.postNote [data-go=guest-blue]')
    assert p.is_visible('.postNote [data-go=rhsMark-1]'), '保留小半卷的社团支线'
    p.reload()
    assert p.inner_text('.postNote').count('谢谢你捎话')==1
    p.evaluate("for(const k of ['terms','catalog','sync','cut'])S.clues[k]=true")
    t.url('archive.qc/release')
    t.enter('public','x')
    t.enter('envelope','h')
    t.enter('preview')
    t.enter('seal')
    t.world('leaveFilm')
    t.url(home)
    assert '谢谢你捎话' in p.inner_text('.postNote')
    assert not p.locator('[data-act=postPass]').count()


def note(t):
    p=t.p
    old_copy(t,False)
    t.enter('mail','return')
    t.key('#inside .ed-claim-fold summary','Enter')
    assert p.is_visible('.ed-claim-fold [data-act=edThanks]')
    t.enter('edThanks')
    t.route('huthalf')
    assert p.is_visible('#postForm')
    assert '有人托我说声谢谢' in p.input_value('#greetingText')
    t.enter('postThanks')
    assert p.input_value('#greetingText').count('有人托我说声谢谢')==1
    assert '谢谢' in p.input_value('#greetingText') and not p.evaluate('S.ink.huthalf')
    t.click('#postForm [type=submit]')
    assert '谢谢你捎话' in again(t)


def older(t,finish=False):
    p=t.p
    old_copy(t,False)
    write(t,'给你留一个前排座位。')
    assert '长尺' in again(t)
    if finish:
        t.enter('postAsk','huthalf')
        assert '司机' in again(t)
    # 旧版在封版前只发普通回话，纸船上可能已经写着感谢。
    p.evaluate('line=>{S.ink.huthalf=line;persist()}',typed)
    p.reload()
    t.url('archive.qc/release')
    t.enter('public','c');t.enter('envelope','h');t.enter('preview');t.enter('seal')
    t.world('leaveFilm')
    t.route('correction')
    t.url(home)
    assert p.is_visible('[data-act=postPass]')
    t.enter('postPass','huthalf')
    assert p.is_visible('.postWait') and not p.locator('[data-act=postPass]').count()
    assert p.evaluate('S.ink.huthalf')==typed
    t.enter('postCheck','huthalf')
    row=p.locator('.postRow[data-go=huthalf]')
    assert '新回话' in row.inner_text() and '重楼' in row.inner_text()
    row.click()
    page=p.inner_text('.postNote')
    assert '长尺' in page and '重楼' in page and '捎到' in page,page
    assert '毛豆' not in page and '二两冰' not in page
    assert not p.locator('[data-act=postPass]').count()
    if not finish:
        t.enter('postAsk','huthalf')
        again(t)
    p.reload()
    words=p.inner_text('.postNote')
    assert words.count('捎到')==1 and words.count('司机的饭碗')==1
    assert ('司机' in words.split('捎到')[0])==finish,words
    assert p.is_visible('.postNote [data-go=rhsMark-1]')
    t.url('nav.qc/correction')
    t.enter('guestSearch')
    t.url(home)
    assert p.evaluate('S.guest') and not p.locator('.postNote,[data-act=postPass]').count()
    assert '捎到' not in p.inner_text('#paper')
    t.enter('exitGuest')
    t.url(home)
    t.enter('postErase','huthalf')
    t.enter('postConfirm','huthalf')
    assert p.evaluate('!S.ink.huthalf&&!S.tasks.bell.huthalf&&checkState(S)')


def neutral(t):
    p=t.p
    write(t,'谢谢你那天带我看放映。')
    assert '长尺' in again(t)
    assert not p.locator('[data-act=postPass]').count()
    assert p.evaluate('!S.clues.consent && !S.ending && checkState(S)')


if __name__=='__main__':
    cases=dict(early=early,hand=lambda t:early(t,hand),note=note,old=older,late=lambda t:older(t,True),neutral=neutral)
    with browser_pool():
        for k in sys.argv[1:] or cases:
            opts={'w':390,'h':844,'is_mobile':True,'has_touch':True} if k in ('hand','note','old') else {}
            with game(**opts,reduced_motion='reduce') as p:
                cases[k](Player(p))
            print(k,'PASS',flush=True)
