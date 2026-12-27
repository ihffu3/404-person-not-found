"""已见片尾可以重放，但绝不能覆盖现在这条时间线。"""
from play import game,Player
from river import tap
from desk import put,backup
from lastlight import picture,assert_frame
import json


def remember(t,tags):
    """旧版纪念册导入只带已见列表，当前进度仍是未拍照的首屏。"""
    data=json.loads(backup(t))
    assert not data['desk']['ending'] and not data['desk']['shot']
    data['endings']=tags
    put(t.p,json.dumps(data).encode())
    t.cmd('loadOK')
    assert t.p.evaluate('!S.ending && !S.shot && !S.tasks.edition && !S.tasks.dawn')
    assert set(t.p.evaluate('[...seenEndings]'))==set(tags)


def book(t):
    t.cmd('more');t.cmd('storage')


def gallery(p):
    t=Player(p)
    book(t)
    assert not p.locator('.ending-book button').count()
    t.cmd('close')
    remember(t,['xs'])
    book(t)
    assert p.locator('.ending-book button').count()==1
    assert '仅你可见' in p.inner_text('#inside')
    assert '勘误' not in p.inner_text('#inside')
    tap(p,'archiveFilm:xs')
    assert p.is_visible('#rvCopy')
    p.keyboard.press('Escape')
    t.route('camera')
    remember(t,['ch','cs','xs','xh'])
    book(t)
    snap='JSON.stringify([S.ending,S.mail,S.read,S.tasks,S.clues,S.story,S.river,before,[...seenEndings]])'
    original=p.evaluate(snap)
    pictures=set()
    for i,key in enumerate(['cs','xs','ch','xh']):
        if i==1:p.set_viewport_size(dict(width=320,height=675))
        t.key('[data-w="archiveFilm:'+key+'"]','Enter')
        assert p.is_visible('#rvCopy')
        for j in range(3):
            assert str(j+1)+' / 3' in p.inner_text('#inside')
            assert_frame(p,key,j,True)
            assert p.locator('#rvCopyBack').is_disabled()==(j==0)
            pictures.add(picture(p,'#rvCopy'))
            if j<2:t.key('#rvCopyNext','Space')
        assert p.evaluate('ins.scrollWidth<=ins.clientWidth+1')
        t.key('#rvCopyBack','Enter')
        assert '2 / 3' in p.inner_text('#inside')
        assert_frame(p,key,1,True)
        t.key('#rvCopyDone','Enter')
        assert p.evaluate(snap)==original
        assert p.evaluate('document.activeElement.dataset.w')=='archiveFilm:'+key
    assert len(pictures)>=10,len(pictures)
    t.cmd('close')
    p.set_viewport_size(dict(width=1366,height=768))
    t.url('nav.qc/correction');t.cmd('guestSearch')
    assert not p.locator('.ending-book').count()


def running(p):
    t=Player(p)
    remember(t,['cs'])
    book(t)
    tap(p,'archiveFilm:cs')
    t.click('#rvCopyPlay')
    assert p.inner_text('#rvCopyPlay')=='继续'
    assert_frame(p,'cs',0,True)
    before=picture(p,'#rvCopy')
    p.wait_for_timeout(380)
    assert before==picture(p,'#rvCopy')
    t.click('#rvCopyPlay')
    p.locator('#rvCopyMark').get_by_text('3 / 3',exact=False).wait_for(timeout=16000)
    assert_frame(p,'cs',2,True)
    assert not p.evaluate('S.ending')
    t.cmd('close')
    assert not p.is_visible('#rvCopy')
    t.route('camera')


if __name__=='__main__':
    for fn in [gallery,running]:
        with game(reduced_motion='reduce' if fn==gallery else 'no-preference') as p:
            fn(p)
            print(fn.__name__,'PASS',flush=True)
