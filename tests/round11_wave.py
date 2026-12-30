"""窗口里的手与点了两下的头，在两封私信里对得上。既有代转存根保留当时的原句。"""
from play import Player,game,browser_pool
from round6_letters import old_copy,again
import sys


def note(t,question):
    p=t.p
    old_copy(t,False)
    p.evaluate("""q=>{
       S.story.parcel={question:q,title:true,paper:'claim-1',origin:'sub',proof:'claim-1'};
       persist()
    }""",question)
    assert p.evaluate('checkState(S)')
    p.reload()
    receipt=p.evaluate("Q.parcelReceipt()")
    key={'wave':'打过招呼','lens':'想跟她说什么','prints':'那两张五寸'}[question]
    assert key in receipt,(key,receipt)
    t.enter('mail','return')
    t.key('#inside .ed-claim-fold summary','Enter')
    t.enter('edThanks')
    t.route('huthalf')
    assert '没关机' in p.input_value('#greetingText')
    assert p.evaluate("!Q.thanksDelivered()&&!S.ink.huthalf")
    t.click('#postForm [type=submit]')
    assert '点头' not in p.inner_text('.postNote')
    answer=again(t)
    assert '谢谢你捎话' in answer and '毛豆' not in answer and '二两冰' not in answer
    assert ('跟着点了' in answer)==(question=='wave'),answer
    p.reload()
    assert p.evaluate('checkState(S)') and (('跟着点了' in p.inner_text('.postNote'))==(question=='wave'))


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ['lens','wave','prints']:
            with game(390,844,reduced_motion='reduce') as p:
                note(Player(p),k)
                print('PASS',k,flush=True)
