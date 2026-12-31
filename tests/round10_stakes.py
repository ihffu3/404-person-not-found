"""两种问法有不同的记忆。两种交付方式都有原信可对，两种报样都看得清代价。"""
import sys
from play import game,browser_pool,Player
from refit_ending import old_copy
from round9_post import draft
from refit_parcel import w


def ask(p):
    draft(p)
    q=p.locator('[data-w="ask:lens"]')
    assert not p.evaluate('positionOK()') and '隔着窗' not in q.inner_text() and '打过招呼' in q.inner_text()
    w(p,'ask:lens')
    assert p.evaluate("S.story.parcel.question==='greet'&&checkState(S)")
    first=p.evaluate("Q.replyBody()")
    assert '两只手' in first and '谢谢' in first and '留白边' not in first
    w(p,'ask:prints')
    second=p.evaluate("Q.replyBody()")
    assert '留白边' in second and '两只手' not in second
    for s in (first,second):
        assert '只寄给我。我想随身带着。' in s
        assert '等我敢听了，就带着票回北栈' in s and '别再登照片' in s
    assert not p.evaluate("S.clues.consent||received('request')||S.ending")


def desks(p):
    t=Player(p)
    old_copy(t)
    p.wait_for_timeout(600)
    for current in [False,True]:
        if current:p.evaluate("S.mail.unshift('checked');stampMail('checked');refresh()")
        for width,height in [(1366,768),(1280,720),(1200,720),(1180,740),(1152,720),(1050,720),(1024,768)]:
            p.set_viewport_size(dict(width=width,height=height))
            p.evaluate("paper.scrollTop=0")
            metrics=p.evaluate("""()=>{
              const root=paper.querySelector('.rvComposing');
              const visible=Array.from(root.querySelectorAll('button')).every(e=>{
                  const r=e.getBoundingClientRect(),v=paper.getBoundingClientRect();
                  return !r.width||r.bottom<=v.bottom+1&&r.top>=v.top-1
              });
              const separate=[...root.querySelectorAll('.rvStrip b')].every(k=>{
                  const title=k.closest('button').querySelector('strong'),range=document.createRange();
                  range.selectNodeContents(title);
                  const r=range.getBoundingClientRect(),a=k.getBoundingClientRect();
                  return r.right+4<=a.left||r.bottom<=a.top+1
              });
              return [visible,separate,Math.round(root.querySelector('[data-act=preview]').getBoundingClientRect().bottom-paper.getBoundingClientRect().bottom)]
            }""")
            assert all(metrics[:2]),(current,width,metrics)
    assert '随身带着' in p.inner_text('#strip-s') and '敢听' in p.inner_text('#strip-h')
    for k in ('xs','ch'):
        t.enter('public',k[0]);t.enter('envelope',k[1])
        line=p.inner_text('.rvLayoutActions [role=status]')
        assert ('新报不再引路，旧网摘仍在' if k=='xs' else '凭版号能翻回旧帖') in line
        assert ('今晚到手' if k=='xs' else '只发通知') in line
        t.enter('preview')
        costs=p.locator('.rvSamples .ed-cost').all_inner_texts()
        assert ('旧楼' if k=='xs' else '版号') in costs[0]
        if k=='xs':assert '原帖仍可搜到' in costs[0]
        assert ('收回' if k=='xs' else '不来') in costs[1]
        assert not any(s in p.inner_text('.publicSample') for s in ('随身','两只手','问路','敢听'))
        t.cmd('close')
    assert p.evaluate("!S.ending&&checkState(S)")


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ('asks','desks'):
            with game(pure=k=='desks',story=k=='asks',reduced_motion='reduce') as p:
                (ask if k=='asks' else desks)(p)
                print('OK',k,flush=True)
