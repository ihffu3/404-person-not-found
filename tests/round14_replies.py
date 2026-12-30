"""翻回赠先读署名和新话。选择追溯时才进旧楼，游客看不到私人的票背。"""
from play import game,Player,browser_pool
from dawn_beacons import active
from round14_stars import TAIL
import sys


def fireflies(p):
    t=Player(p)
    active(t,at='flyPond')
    p.evaluate("""()=>{
      S.tasks.fly={won:[true,true,true],i:2,loc:[[0,0],[0,0],[0,0]],tune:[0,1,2,1,2,0,0,2],kept:null};
      S.story.noteFolded=false;refresh()
    }""")
    assert p.evaluate('checkState(S)')
    return t


def mail(p):
    t=fireflies(p)
    if not p.locator('#jobList [data-act=jobLetters]:visible').count():
        t.cmd('notebook')
    else:
        t.cmd('jobLetters','fly')
    cards=p.locator('dialog .job-letter')
    assert cards.count()==4
    target=cards.filter(has_text='莲子芯')
    if not target.locator('p:visible').count():target.locator('summary').click()
    assert '我们三个来车站接她' in target.inner_text()
    t.route('flyPond')
    target.locator('[data-go="rskRink-6"]').click()
    p.wait_for_selector('.fly-card[data-echo-for="rskRink-6"]')
    assert '我们三个来车站接她' in p.inner_text('.fly-card[data-echo-for]')
    assert p.evaluate("()=>{S.guest=true;return !Q.echoInfo('rskRink-6')}")


def rack(p):
    t=Player(p)
    active(t,at='umbLoan')
    p.evaluate('S.tasks.umb={shots:[0,1,2],dye:1,recipient:0};refresh()')
    t.cmd('umbGive')
    t.route('umbLoan')
    assert '车铃' in p.inner_text('.umbThank') and p.evaluate("Q.hasEcho('ndlColumn-5')&&checkState(S)")
    t.link('ndlColumn-5','.umbTags ')
    assert '车铃' in p.inner_text('.umbMail[data-echo-for="ndlColumn-5"]')


def ticket(p):
    t=Player(p)
    active(t,at='shtRoof')
    assert '你把那两根胡须' not in p.inner_text('#paper')
    for n in TAIL:t.enter('shtNum',n)
    t.enter('shtRun')
    assert '你把那两根胡须' in p.inner_text('.sht-print')
    t.click('.sht-print [data-go="rskBulb-2"]')
    p.wait_for_selector('.sht-print[data-echo-for="rskBulb-2"]')


if __name__=='__main__':
    with browser_pool():
        for task in sys.argv[1:] or ['mail','ticket','rack']:
            for w in [1366,390]:
                with game(w,844,has_touch=w<600,reduced_motion='reduce') as p:
                    globals()[task](p)
                    print('PASS',task,w,flush=True)
