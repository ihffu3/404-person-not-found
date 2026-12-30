"""信上托小半卷的口信先落到草稿。可取消、改写、选邮票，旧脚印不覆盖。"""
from play import game,Player,browser_pool
from refit_ending import old_copy
from round6_letters import write,again
from refit_parcel import visit
import sys


def offer(t):
    p=t.p
    visit(p,'mailbox')
    t.enter('mail','return')
    t.key('#inside .ed-claim-fold summary','Enter')
    p.locator('#inside .ed-claim-fold button:visible').last.press('Enter')
    t.route('huthalf')


def thanks(p):
    t=Player(p)
    old_copy(t,False)
    offer(t)
    assert p.is_visible('#postForm') and '没关机' in p.input_value('#greetingText')
    assert p.evaluate("!Q.thanksDelivered()&&!S.ink.huthalf&&document.activeElement===greetingText")
    t.enter('close')
    assert not p.evaluate("S.ink.huthalf||S.tasks.bell?.huthalf")
    offer(t)
    p.fill('#greetingText','那天你没有关机，她托我说声谢谢。')
    t.cmd('postPick',2)
    t.click('#postForm [type=submit]')
    assert p.evaluate("S.ink.huthalf==='那天你没有关机，她托我说声谢谢。' && !Q.thanksDelivered()")
    t.enter('postCheck','huthalf')
    t.click('.postRow[data-go=huthalf]')
    assert p.evaluate('Q.thanksDelivered() && S.tasks.bell.huthalf.stamp===2 && checkState(S)')
    offer(t)
    assert not p.is_visible('#postForm')
    assert p.is_visible('.postLine')


def written(p):
    t=Player(p)
    old_copy(t,False)
    line='船回港了。你还会拍冬天的北栈吗？'
    write(t,line)
    again(t)
    offer(t)
    assert not p.is_visible('#postForm')
    assert p.evaluate('S.ink.huthalf')==line and not p.evaluate('Q.thanksDelivered()')
    t.enter('postPass','huthalf')
    assert p.evaluate('S.ink.huthalf')==line and p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['thanks','written']:
            for w in [1366,390]:
                with game(w,844,reduced_motion='reduce') as p:
                    globals()[k](p)
                    print('PASS',k,w,flush=True)
