"""场景中的随手记、次年续挂的私人附言、旧景上后来补的印章。"""
import sys
from play import game,Player,browser_pool
from round9_post import draft
from refit_plum import enter,spot,tap,scene,panel
from refit_ending import old_copy
from refit_keepsakes import corner
from refit_parcel import visit,w


def lead(p):
    t=draft(p)
    p.evaluate("""()=>{
        Object.assign(S.clues,{l62:true,catalog:true,terms:true,sync:true,path:true,fold:true,proof:true,cite:true,inked:true});
        S.story.caption='wait'; S.river.flags.returnedPhoto=true;S.river.flags.met=true;
        S.shot=true;S.side='R';S.track.markA=5;S.track.markB=42;S.track.offset=37;
        go('seek');go('blue');go('deck')
    }""")
    assert p.evaluate('checkState(S)&&stage()==="relay"')
    enter(p,'noodle')
    tap(p,'bag')
    tap(p,'pins')
    return t


def bag(p):
    t=lead(p)
    text=panel(p,'随手记')
    assert '给二两冰写信' in text and '两声船钟已对齐' in text
    tap(p,'page:relay')
    t.route('relay')
    assert not t.active('consent') and not p.evaluate("received('request')")
    w(p,'ask:lens')
    kept=p.evaluate('S.story.parcel.question')
    p.reload()
    enter(p,'noodle')
    tap(p,'bag')
    tap(p,'pins')
    assert '附上已核原题' in panel(p,'随手记')
    tap(p,'page:relay')
    t.route('relay')
    assert p.evaluate("q=>S.story.parcel.question===q&&!received('request')&&checkState(S)",kept)


def autumn(p):
    t=Player(p)
    old_copy(t,False)
    t.enter('public','c');t.enter('envelope','h');t.enter('preview');t.enter('seal')
    t.world('leaveFilm')
    t.route('correction')
    p.evaluate("""()=>{S.tasks.dawn='ch';S.river.flags.fullWeb=false;refresh()}""")
    assert p.evaluate('checkState(S)&&Q.playerDay()==="2024-08-16"')
    return t


def last(p):
    t=autumn(p)
    p.evaluate("go('seek',{only:true,lastReply:true})")
    t.route('seek')
    return t


def note(p):
    t=last(p)
    assert '还找。' in p.inner_text('#r-seek-end')
    assert '翻去年那张附言' in p.inner_text('#paper')
    assert '当面跟她' not in p.text_content('#paper')
    raw=p.evaluate("JSON.stringify(Q.endingReply('seek'))")
    assert '附言' not in raw and '当面' not in raw
    t.enter('edPastThanks')
    assert p.is_visible('#inside .ed-last-year[open]')
    assert '当面跟她说声谢谢' in p.inner_text('#inside')
    assert p.evaluate("S.story.envelope==='h'&&S.ending==='ch'&&checkState(S)")
    t.cmd('close')
    t.route('seek')
    p.reload()
    assert p.evaluate("S.river.flags.sawThanks===true")
    t.url('nav.qc/correction');t.cmd('guestSearch')
    p.evaluate("go('seek',{only:true,lastReply:true})")
    assert p.evaluate("S.guest&&checkState(S)")
    assert p.is_visible('#r-seek-end') and not p.locator('[data-act=edPastThanks]').count()
    assert '附言' not in p.inner_text('#r-seek-end') and '当面跟她' not in p.text_content('#paper')


def shoes(p):
    t=autumn(p)
    visit(p,'cnrDesk')
    corner(t,1)
    stamp=p.evaluate('S.tasks.cnr.stampedAt')
    assert stamp.startswith('2024-08-16')
    visit(p,'hutcoin-2')
    return t,stamp


def seal(p):
    t,stamp=shoes(p)
    assert '2023' in p.inner_text('.cnrReceipt [data-go=cnrTeacher]')
    t.cmd('nnVisit','cnr')
    scene(p,'rink')
    spot(p,'nncnr')
    for n in range(3):
        card=p.locator('.nn-object[data-news=cnr]')
        if n!=1:assert '旧刊留底' in card.inner_text()
        assert '补盖' in card.inner_text() and stamp in card.inner_text()
        if n!=2:tap(p,'newsTurn:cnr')
    tap(p,'newsRead:cnr')
    t.link('cnrTeacher','.cnrReceipt ')
    t.route('cnrAsk')
    assert '2023-08-17' in p.inner_text('#r-cnrTeacher')
    assert p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for task in sys.argv[1:] or ['bag','note','seal']:
            for width in [390,768,1366]:
                with game(width,844,has_touch=width<900,reduced_motion='reduce') as p:
                    globals()[task](p)
                    print('PASS',task,width,flush=True)
