"""用两份真实署名排除共用头像，显影后仍需核对机位。"""
from play import game,Player
from river import tap,scene,spot
from waterfront import arrive
from paperwork import trace
import sys

def archive(p):
    t=arrive(p,7,'archive')
    spot(p,'case');tap(p,'bin:paper')
    assert not t.active('catalog') and '报' in p.inner_text('#rvPanel')
    tap(p,'bin:noise');tap(p,'page:blue');t.route('blue')
    assert not t.active('catalog')
    t.cmd('optCheck');tap(p,'reel:1');tap(p,'index:2');tap(p,'fileTape')
    assert t.active('catalog')
    assert not t.active('consent') and not t.active('terms')
    tap(p,'walk:studio')
    scene(p,'studio')

def dark(p):
    t=arrive(p,8,'darkroom')
    assert '2023' in p.inner_text('#rvHeader')
    spot(p,'bath');tap(p,'bath:2')
    assert not p.evaluate("S.river.flags.develop")
    tap(p,'bath:1')
    assert p.evaluate("S.river.flags.develop")==1
    p.reload();scene(p,'darkroom')
    spot(p,'bath');tap(p,'bath:2');tap(p,'bath:3')
    assert p.evaluate('S.river.flags.develop')==3
    tap(p,'seek:clip');tap(p,'page:l62')
    t.route('l62');assert not t.active('l62')
    assert p.locator('.opt-doc').get_attribute('data-face')=='back'
    assert p.is_visible('.opt-result [data-w=comparePrint]')
    t.cmd('optFlip');tap(p,'comparePrint');tap(p,'trace:0');tap(p,'trace:1')
    assert not t.active('l62')
    tap(p,'pressPrint')
    assert t.active('l62') and t.active('l62Operator')
    t.cmd('close')
    tap(p,'trail:relay')
    t.route('relay')

def verify(t,id='claim-1'):
    p=t.p
    explicit=p.locator('#paper [data-go=seek]:visible').first.get_attribute('data-member-card')=='seek'
    t.link('seek')
    assert p.is_visible('#popup .rvRegistry')==explicit, '只有明说翻卡才自动打开署名'
    if not explicit:t.cmd('member','seek')
    t.link(id)
    t.cmd('member',id);t.cmd('match')
    numbers=p.locator('.rvReader .rvPunch')
    assert numbers.all_text_contents()==['05173','05173']
    assert not p.is_visible('[data-act=member][data-val^=renew-]')
    tap(p,'idCats')
    assert p.locator('.rvCats b').all_text_contents()==['04502','04836']
    cats=p.locator('.rvCats canvas').evaluate_all('els=>els.map(el=>el.toDataURL())')
    assert len(cats)==2 and cats[0]==cats[1]
    assert not p.is_visible('[data-w=idPress]')
    t.cmd('match')
    assert not t.active('number')
    t.cmd('close');p.reload();t.cmd('member',id);t.cmd('match')
    tap(p,'idPress')
    assert t.active('number') and p.evaluate('S.clues.memberSlip')==id
    t.route('relay')

def letter(p):
    trace(p);t=Player(p);a=t.cmd;l=t.link
    l('relay','.rvFollow ');verify(t);t.route('relay')
    l('l62','.parcel-ways ')
    if not p.evaluate('here().optBack'):a('optFlip')
    assert p.locator('.opt-doc').get_attribute('data-face')=='back'
    a('optDetail',1);tap(p,'comparePrint');tap(p,'trace:0');tap(p,'trace:1')
    tap(p,'pressPrint');tap(p,'trail:relay')
    assert p.evaluate("Q.relayReady() && Q.parcelMaterials().every(row=>row[0])")
    assert p.locator('.parcel-files .filed').count()==7
    t.post_request();a('nextMail');assert t.active('consent')

def other(p):
    t=arrive(p,3,'classroom')
    spot(p,'book');tap(p,'page:relay')
    verify(t,'errata')
    assert p.evaluate("S.clues.memberSlip")== 'errata'

if __name__=='__main__':
    for name in sys.argv[1:] or ['archive','dark','other','letter']:
        with game(story=name=='letter') as p:
            globals()[name](p)
            print(name,'PASS',flush=True)
