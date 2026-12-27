"""从第一次拍摄走到终章。只使用玩家可见操作，四条分支从游戏自己的发布前存档进入。"""
import sys
from time import monotonic
from play import game,Player,audio
from river import tap,spot,scene
from witness import letter
from edition import empty_draft

steps={
    'cs':('kiosk','paper',['bench','low'],'copies'),
    'xs':('quietPier','bench',['top','bottom','tuck'],'terms'),
    'ch':('archive','box',[0,1,2,3,'print'],'reprint'),
    'xh':('quietPier','rail',[-5,-1,'merge'],'rumor')
}
film_marks={
    'cs': [('2023 / 08 / 17','22:21','还找'),('2023 / 08 / 18','清晨','勘误'),('2023 / 08 / 18','清晨','拍照的人')],
    'xs': [('2023 / 08 / 17','22:26','信箱'),('2023 / 08 / 18','薄暮','江上天气'),('2023 / 08 / 18','薄暮','耳机线')],
    'ch': [('2023 / 08 / 18','清晨','旧报'),('2024 / 08 / 16','20:16','八月十六'),('2024 / 08 / 16','回看上午','取件日')],
    'xh': [('2023 / 08 / 18','07:42','404'),('2023 / 08 / 18','早上','登记簿'),('2023 / 08 / 18','薄暮','水痕')]
}

def assert_frame(p,tag,i,copy=False):
    day,when,line=film_marks[tag][i]
    mark=p.inner_text('#rvCopyMark' if copy else '#rvHeader')
    assert day in mark and when in mark,(tag,i,mark)
    assert f'{i+1} / 3' in (mark if copy else p.inner_text('#rvStory'))
    words=p.inner_text('#rvCopyWords' if copy else '#rvSubtitle')
    assert line in words,(tag,i,words)
    if i==(1 if tag=='ch' else 0):
        written={'cs':'找着了。谢谢大家。','xs':'原来我应了。','ch':'还找。','xh':'红桃七'}[tag]
        assert written in p.get_attribute('#rvCopy' if copy else '#rvSubtitle','aria-label')


def endgame(p):
    letter(p)
    t=Player(p);a=t.cmd;l=t.link
    assert t.active('consent') and '只寄给我' in p.inner_text('#inside')
    a('close');t.route('relay')
    l('register','.parcel-sent ');t.route('register')
    a('category','noise');l('blue','.rvTapeShelf ');a('optCheck')
    tap(p,'reel:1');tap(p,'index:2');tap(p,'fileTape')
    assert t.active('catalog') and not t.active('terms')
    assert '不夹带旁人' in p.inner_text('#inside .rvMandate')
    a('agree')
    assert t.active('terms') and '范围已核' in p.inner_text('#inside .rvMandate')
    tap(p,'walk:studio');spot(p,'tape');tap(p,'drawTape')
    tap(p,'seek:deck');tap(p,'page:deck');t.route('deck')
    audio(t)
    l('release','[data-tape=done] ');l('terms','.rvRefs ')
    assert '范围已核' in p.inner_text('.rvMandate') and not p.is_visible('[data-act=agree]')
    tap(p,'walk:editor')
    spot(p,'layout');tap(p,'page:release')
    t.route('release')
    assert p.evaluate('canSend()&&!!correctionReady()&&!S.story.public&&!S.story.envelope')
    empty_draft(t)
    print('photo to release PASS',flush=True)
    return t

def picture(p,sel='#rvScene'):
    return p.locator(sel).first.evaluate("x=>x.toDataURL()")

def proof_images(p):
    return tuple(picture(p,'[data-rv-print='+part+']') for part in ('public','envelope'))


def passage(t,tag,watch=False):
    p=t.p;a=t.cmd;e=p.evaluate
    area,key,actions,target=steps[tag]
    assert p.is_visible('.rvComposing')
    empty_draft(t)
    start=proof_images(p)
    t.enter('public',tag[0])
    first=proof_images(p)
    assert start[0]!=first[0] and start[1]==first[1]
    assert not p.is_visible('[data-act=preview]:enabled')
    p.reload();assert e('S.story.public')==tag[0]
    assert proof_images(p)==first
    t.enter('envelope',tag[1])
    second=proof_images(p)
    assert second[0]==first[0] and second[1]!=first[1]
    t.enter('preview')
    assert e('!!before&&!S.ending')
    assert not any(m in p.inner_text('.publicSample') for m in ['二两冰','取件','七秒','已结帖','续挂','原来我应了'])
    a('close')
    assert proof_images(p)==second
    a('preview');a('seal')
    scene(p,'finale')
    assert e('S.ending')==tag
    assert e('checkState(S) && before.ending===""')
    p.reload();scene(p,'finale')
    assert_frame(p,tag,0)
    shot=picture(p)
    p.keyboard.press('Escape');p.wait_for_timeout(80)
    still=picture(p)
    p.wait_for_timeout(330);assert picture(p)==still
    p.keyboard.press('Escape')
    if watch:
        # 首镜显示器的灯每秒循环。只在第 3.3 秒截一帧可能正巧又亮回原色。
        assert not e('QCWorld.still()')
        deadline=monotonic()+23.3
        p.wait_for_function("img=>document.querySelector('#rvScene').toDataURL()!==img",arg=still,timeout=3300)
        live={shot}
        for i in [1,2]:
            p.locator('#rvStory .rvDate').filter(has_text=f'{i+1} / 3').wait_for(timeout=10000)
            assert_frame(p,tag,i)
            live.add(picture(p))
        assert len(live)==3
        remaining=int((deadline-monotonic())*1000)
        assert remaining>0
        p.locator('#river').wait_for(state='hidden',timeout=remaining)
    else:
        # 首映中切换减动效，停在第三幕再用跳转键收回执。
        p.keyboard.press('Escape')
        tap(p,'openSettings');a('motion');a('close')
        tap(p,'resume')
        assert e('QCWorld.still()')
        p.locator('[data-w=stillFrame]:visible').wait_for()
        held=set()
        for i in range(3):
            assert_frame(p,tag,i)
            p.wait_for_timeout(110)
            held.add(picture(p))
            if i<2:tap(p,'stillFrame')
        assert len(held)==3
        tap(p,'leaveFilm')
    t.route('correction')
    assert not p.is_visible('#river')
    # 回执上的重播改用只读副本。减动效下逐镜核对，不推进现有世界。
    if watch:
        a('settings',area='#tray ');a('motion');a('close')
    assert e('QCWorld.still()')
    snapshot='JSON.stringify([S.ending,S.mail,S.read,S.tasks,S.clues,S.story,S.river,before,[...seenEndings]])'
    original=e(snapshot)
    tap(p,'seeFilm')
    assert p.is_visible('#rvCopy') and not p.is_visible('#river')
    frames=set()
    for i in range(3):
        assert_frame(p,tag,i,True)
        frames.add(picture(p,'#rvCopy'))
        if i<2:t.key('#rvCopyNext','Space')
    assert len(frames)==3
    t.key('#rvCopyDone','Enter')
    assert e(snapshot)==original and e('document.activeElement.dataset.w')=='seeFilm'
    t.route('correction')
    assert not p.is_visible('#river')
    tap(p,'walk:'+area);scene(p,area)
    spot(p,key);p.locator('#rvPanel:visible').wait_for()
    if area=='kiosk':
        assert '勘误' in p.inner_text('#rvPanel')
        tap(p,'page:correction')
        assert not p.is_visible('#river')
        tap(p,'walk:kiosk');spot(p,'vendor');tap(p,'page:correction')
        assert not p.is_visible('#river')
    elif area=='archive':
        assert '2024 / 08 / 16' in p.inner_text('#rvHeader') and '回看上午换联' in p.inner_text('#rvHeader')
        assert '取件日空着' in p.inner_text('#rvPanel')
        assert '到件通知已送达原信箱。取件日　____' in p.inner_text('#rvPanel')
        tap(p,'seek:wang')
        assert '旧取件号' in p.inner_text('#rvPanel')
        tap(p,'page:correction')
    else:
        assert '2023 / 08 / 18' in p.inner_text('#rvHeader') and '薄暮' in p.inner_text('#rvHeader')
        if tag=='xh':
            tap(p,'seeWake')
            assert e('S.river.flags.reflection')
            spot(p,'bench')
            p.locator('#rvPanel:visible').wait_for()
            assert '水痕' in p.inner_text('#rvPanel') and '折报' not in p.inner_text('#rvPanel')
        else:
            assert '耳机线' in p.inner_text('#rvPanel')
            assert ('左端' if e('S.side')=='L' else '右端') in p.inner_text('#rvPanel')
        tap(p,'sitDown')
        assert e('S.river.flags.returnedBench')
        assert e('QCWorld.env().noActor') and not p.is_visible('#rvSites')
        assert p.is_visible('[data-w=standUp]') and not p.is_visible('#rvHeader')
        if tag=='xs':p.keyboard.press('Escape')
        else:tap(p,'standUp')
        assert not e('QCWorld.env().noActor') and p.is_visible('#rvSites')
        assert e("document.activeElement.dataset.spot==='bench'||document.activeElement.dataset.stop==='bench'")
        tap(p,'web')
    t.route('correction')
    a('guestSearch');t.route('search')
    assert not p.locator('[data-w=seeFilm]').count()
    a('exitGuest')
    t.url('nav.qc/correction')
    a('mail',tag,area='#paper ');a('close')
    a('dawnRead')
    assert p.is_visible('[data-envelope='+tag+']')
    a('edOpen')
    for word in actions:t.enter('edWork',word)
    assert e('checkState(S) && Q.goodEdition(S.tasks.edition)')
    t.key('.ed-visit [data-go]','Enter');t.route(target)
    assert p.is_visible('.ed-inset')
    a('settings',area='#tray ');a('motion');a('close')
    a('more');a('storage');a('before');a('beforeOK')
    t.route('release')
    assert e("!S.ending&&!S.tasks.edition&&!S.tasks.dawn&&S.river.mode==='story'")
    empty_draft(t)
    print(tag,'PASS',flush=True)
    return shot

if __name__=='__main__':
    with game(story=True) as p:
        t=endgame(p)
        shots=set()
        for tag in steps:
            shots.add(passage(t,tag,'--watch' in sys.argv))
        assert len(shots)==4 and p.evaluate('seenEndings.size===4')
