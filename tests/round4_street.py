"""值班中下楼再回电脑。用新开局的可见入口，不预置通行、续挂或支线进度。"""
import re
import sys
from play import Player, browser_pool, game
from refit_ticket import address, quote, web
from river import scene, spot, tap


INVITE = re.compile('可出门|下楼')
RETURN = re.compile('回电脑|回到校样')


def invitations(p):
    return p.locator('#rvHome:visible, #memo :is(button,a):visible, '
                     '#inside :is(button,a):visible').filter(has_text=INVITE)


def street_available(p, classic=False):
    (web if classic else quote)(p)
    t = Player(p)
    assert not p.evaluate('QCWorld.access().street')
    assert not invitations(p).count()
    t.link('show')
    t.link('seek')
    t.cmd('only')
    assert p.evaluate('QCWorld.access().street')
    assert not invitations(p).count(), '不要在还找与 404 之间插入邀请'
    return t


def close_receipt(t):
    p = t.p
    for page in ('missing', 'migrate', 'rules', 'relay'):
        address(t, page)
    assert not invitations(p).count()
    for action in ('years', 'year:2016', 'year:2018', 'renew:active'):
        tap(p, action)
    assert p.evaluate('S.river.flags.renewed && checkState(S)')
    tap(p, 'foldParcel')
    assert not p.is_visible('#popup')
    t.route('relay')


def first_invitation(p, narrow=False):
    if narrow:
        assert not p.is_visible('#rvHome')
        p.click('#logKey')
    offer = invitations(p)
    assert offer.count() == 1, ('合起底单或离开校样后应出现一次邀请', p.viewport_size,
                                p.inner_text('#inside' if narrow else '#tray'))
    if not narrow and not p.evaluate('QCWorld.classic()'):
        assert offer.get_attribute('id') == 'rvHome'
    return offer


def after_visit(t):
    p = t.p
    assert not invitations(p).count()
    p.reload()
    t.route('relay')
    assert p.evaluate('checkState(S)')
    assert not invitations(p).count(), '重新读档不应再次催人下楼'
    p.click('#logKey')
    assert not invitations(p).count()
    t.cmd('close')
    t.cmd('settings', area='#tray ')
    mode = 'story' if p.evaluate('QCWorld.classic()') else 'classic'
    p.check(f'#popup [name=pixelMode][value={mode}]')
    t.cmd('savePreferences')
    assert not invitations(p).count(), '切换像素模式不应再次邀请'


def one_invite(p):
    t = street_available(p, True)
    close_receipt(t)
    first_invitation(p)
    p.click('#logKey')
    assert invitations(p).count() == 1, '任务本展开时，背后的便签不应再来一次邀请'
    assert p.locator('#popup [data-w=stepOut]:visible').count() == 1
    t.cmd('close')
    assert invitations(p).count() == 1
    p.set_viewport_size(dict(width=390, height=844))
    first_invitation(p, narrow=True).click()
    t.route('atlas')
    assert p.evaluate("S.river.flags.doorShown && checkState(S)")
    assert not invitations(p).count()
    t.cmd('last', area='#status ')
    t.route('relay')
    after_visit(t)


def map_only(p):
    t = street_available(p)
    close_receipt(t)
    first_invitation(p, narrow=True).click()
    if p.is_visible('#river[data-scene=room]'):
        spot(p, 'door')
    scene(p, 'city')
    assert '江堤冰室' in p.inner_text('#river')
    assert not p.evaluate('Q.atlasEntries().some(Q.storyTracked)')
    tap(p, 'web')
    t.route('relay')
    after_visit(t)


def desk(p, classic=False):
    t = street_available(p, classic)
    close_receipt(t)
    offer = first_invitation(p)
    t.click('.parcel-files summary')
    top = p.locator('#paper').evaluate('el=>{el.scrollTop=120;return el.scrollTop}')
    assert top > 0, '回程需要检验非零滚动位置'
    before = p.evaluate('[S.active,tab().at,here().anchor]')
    offer.click()
    if classic:
        t.route('atlas')
        assert not p.is_visible('#river')
        p.locator('#paper :is(a,button):visible').filter(
            has_text=re.compile('江堤冰室|没有寄出的暑假')).first.click()
        t.route('smmAsk')
        t.link('smmDesk')
    else:
        scene(p, 'room')
        spot(p, 'door')
        scene(p, 'city')
        assert '两碗冰' in p.inner_text('#river')
        p.locator('#river button:visible').filter(has_text='江堤冰室').first.click()
        scene(p, 'coolbox')
        spot(p, 'smm')
        tap(p, 'game:smm')
    t.route('smmDesk')
    assert not p.evaluate('Q.storyTracked(Q.atlasEntries().find(r=>r.key==="smm"))')
    t.cmd('smmFlip')
    t.cmd('smmRub', 0)
    partial = 'S.tasks.smm.rub===1 && !S.tasks.smm.done && !Q.hasEcho("smmAsk-1")'
    assert p.evaluate(partial)
    p.locator('button:visible,a:visible').filter(has_text=RETURN).first.click()
    t.route('relay')
    assert p.evaluate('[S.active,tab().at,here().anchor]') == before
    assert p.is_visible('.parcel-files[open]')
    assert abs(p.evaluate('paper.scrollTop') - top) <= 2
    assert p.evaluate(partial)
    after_visit(t)
    assert p.evaluate(partial)


def old_pier(p):
    t = street_available(p)
    # 用实际旧景和物件，单独固定出发点，免把 2008 的委托当成值班夜已经下楼。
    p.evaluate("QCWorld.enter('noodle')")
    scene(p, 'noodle')
    spot(p, 'stl')
    tap(p, 'resume')
    assert '照片' in p.inner_text('#rvStory') and '白杠' in p.inner_text('#rvStory')
    tap(p, 'web')
    assert p.evaluate("S.river.flags.been_noodle && S.river.flags.met==='stl'")
    close_receipt(t)
    first_invitation(p)


def later(p, journal=False):
    t = street_available(p)
    close_receipt(t)
    first_invitation(p)
    address(t, 'source')
    assert not invitations(p).count()
    p.reload()
    t.route('source')
    assert not invitations(p).count()
    before = p.evaluate('[S.active,tab().at]')
    if journal:
        p.click('#logKey')
        t.link('atlas')
        t.route('atlas')
    else:
        p.click('#rvHome')
        scene(p, 'room')
        spot(p, 'door')
        scene(p, 'city')
        assert '两碗冰' in p.inner_text('#river')
        p.locator('#river button:visible').filter(has_text='江堤冰室').first.click()
        scene(p, 'coolbox')
        spot(p, 'smm')
        tap(p, 'game:smm')
        t.route('smmDesk')
        t.cmd('smmFlip')
        t.cmd('smmRub', 0)
    p.reload()
    assert p.evaluate('checkState(S)')
    back = p.locator('#status [data-act=last]')
    assert RETURN.search(back.inner_text()), '错过邀请后主动下楼，仍应可以从网页直接回原处'
    back.click()
    t.route('source')
    assert p.evaluate('[S.active,tab().at]') == before
    assert p.evaluate('!QCWorld.streetSeat() && checkState(S)')
    if not journal:
        assert p.evaluate('S.tasks.smm.rub===1 && !S.tasks.smm.done')
    assert not invitations(p).count()


def phone_gift(p):
    t = street_available(p)
    close_receipt(t)
    first_invitation(p, narrow=True).click()
    scene(p, 'room')
    spot(p, 'door')
    scene(p, 'city')
    p.locator('#river button:visible').filter(has_text='江堤冰室').first.click()
    scene(p, 'coolbox')
    spot(p, 'smm')
    tap(p, 'game:smm')
    t.route('smmDesk')
    for action in ('smmRub', 'smmMirror'):
        t.cmd('smmFlip')
        for k in range(3):
            t.cmd(action, k)
        t.cmd('smmNext')
    t.cmd('smmSeat', 1)
    t.cmd('smmSeat', 0)
    t.cmd('smmMatch')
    t.cmd('smmIce', 0)
    t.cmd('smmStamp', 2)
    t.cmd('smmKeep')
    assert p.evaluate('S.tasks.smm.done && Q.hasEcho("smmAsk-1") && checkState(S)')
    back = p.locator('#status [data-act=last].rvSeat')
    assert RETURN.search(back.inner_text())
    for width in (412, 401, 400, 390, 375, 374, 366, 365, 361, 360, 359, 341, 340, 320):
        p.set_viewport_size(dict(width=width, height=844))
        for ctrl in (p.locator('#giftKey'), back, p.locator('#logKey'), p.locator('#taskDock'),
                     p.locator('#tray [data-act=start]')):
            assert ctrl.is_visible(), (width, ctrl)
            assert ctrl.evaluate("""el=>{
                const r=el.getBoundingClientRect()
                return r.width>15&&r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&
                    el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
            }"""), (width, ctrl, ctrl.bounding_box())
        assert p.evaluate("""()=>{
           const boxes=[...tray.querySelectorAll('button')].filter(b=>b.offsetWidth)
              .map(el=>el.getBoundingClientRect()).sort((a,b)=>a.left-b.left)
           return boxes.every((r,i)=>r.x>=0&&r.right<=innerWidth&&(!i||r.left>=boxes[i-1].right))
        }"""), ('底栏按键相互覆盖', width)
    back.click()
    t.route('relay')
    assert p.evaluate('S.tasks.smm.done && !QCWorld.streetSeat() && checkState(S)')


def proof_return(p):
    t = street_available(p)
    close_receipt(t)
    address(t, 'topic')
    p.evaluate("Object.assign(S.clues,{fold:true,cite:true});refresh()")
    t.proofread()
    t.click('.proof-file summary')
    assert p.is_visible('.proof-file[open]')
    top = p.locator('#paper').evaluate('el=>{el.scrollTop=127;return el.scrollTop}')
    assert top > 0
    p.click('#logKey')
    t.link('atlas')
    t.route('atlas')
    p.reload()
    t.cmd('last', area='#memo .job-papers ')
    t.route('topic')
    assert p.is_visible('.proof-file[open]'), '回到清样时应保留翻开的材料'
    assert abs(p.evaluate('paper.scrollTop') - top) <= 2
    assert p.evaluate("S.clues.inked && !S.story.caption && checkState(S)")
    assert p.locator('.proof-preview [data-act=caption]').count() == 2


def proof_first(p):
    t = street_available(p)
    address(t, 'sub')
    t.cmd('original', 'sub')
    t.evidence('sub', 'seek')
    t.cmd('inqSkipTime')
    t.route('proof')
    if p.is_visible('[data-w=unsealTitle]'):
        tap(p, 'unsealTitle')
    t.cmd('erase', 1)
    tap(p, 'impress')
    assert p.evaluate('S.clues.proof && !S.river.flags.renewed')
    assert not invitations(p).count(), '校讫时先读懂少一个字的意义'
    address(t, 'source')
    first_invitation(p)
    assert p.evaluate('checkState(S)')


if __name__ == '__main__':
    cases = {'desktop': desk, 'phone': map_only, 'phone_gift': phone_gift,
             'web': lambda p: desk(p, True), 'one_invite': one_invite,
             'proof': proof_first, 'old_pier': old_pier, 'later': later,
             'journal': lambda p: later(p, True), 'proof_return': proof_return}
    with browser_pool():
        for name in sys.argv[1:] or cases:
            size = (390, 844) if name.startswith('phone') else (1366, 768)
            with game(*size, story=True, reduced_motion='reduce') as page:
                cases[name](page)
            print('street', name, 'PASS')
