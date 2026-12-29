"""先当面借字，或先收到向晚的来电记录。旧信不随玩家后续动作改写。"""
from play import Player, game, browser_pool
from refit_parcel import view
from dawn_traces import inspect
from river import tap


def checked(t):
    p=t.p
    p.evaluate("QCWorld.web('topic')")
    t.route('topic')
    p.evaluate("deliver('checked');go('mailbox')")
    t.route('mailbox')
    t.enter('mail','checked')
    text=p.inner_text('.mail-story')
    assert '今年在哪儿能见着她' in text
    t.enter('close')
    return text


def test(t,first):
    p=t.p
    view(p,at='proof')
    p.evaluate("S.clues.proof=true;QCWorld.flags().got_leadType=true")
    if not first:
        original=checked(t)
        assert '老排字工' in original and '借条' not in original
    panel=inspect(p,'editor','desk')
    assert ('把铅字借给她' if first else '收下她的借条') in panel
    tap(p,'lendType')
    assert p.evaluate('QCWorld.flags().lentType')
    text=checked(t)
    if first:
        assert '借条' in text and '大样' in text
        assert '老排字工' not in text and '摸出一枚' not in text
    else:assert text==original,'先前收到的信不能因后来收借条改变'
    p.reload()
    t.enter('mail','checked')
    assert text==p.inner_text('.mail-story')
    assert p.evaluate("checkState(S) && S.mail.filter(k=>k==='checked').length===1")


if __name__=='__main__':
    with browser_pool():
        for before in (True,False):
            with game(story=True,reduced_motion='reduce') as p:test(Player(p),before)
            print('lent before letter',before,'PASS',flush=True)
