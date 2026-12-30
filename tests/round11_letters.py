"""一张相片有多封来信时可以逐封翻，按来信定位，沿原路退回。"""
from play import Player,game,browser_pool
from round10_sender import awards


def home(t):
    p=t.p
    awards(t)
    p.evaluate("""()=>{
        S.tasks.mlk={done:true};Q.latestEcho();persist();refresh()
    }""")
    return p.evaluate("""()=>Q.albumItems().find(x=>x.key==='mlk').r.replies.map(id=>{
       const {name,title}=Q.echoInfo(id);return [id,name,title];
    })""")


def checks(t,wide):
    p=t.p
    rows=home(t)
    assert len(rows)==5,rows
    t.cmd('denPut','mlk')
    t.cmd('denAlbum','mlk')
    pop=p.locator('#inside .den-album')
    assert pop.locator('[data-act=denLetters]').get_attribute('aria-label')=='翻看 5 封回信'
    assert '共 5 封' in pop.inner_text() and '绒布圈的回信' in pop.inner_text(),pop.inner_text()
    original=pop.locator('canvas').evaluate('c=>c.toDataURL()')
    task=p.evaluate('JSON.stringify(S.tasks.mlk)')
    t.enter('denLetters','mlk')
    back=pop.locator('.den-letters')
    assert back.is_visible() and not pop.locator('figure').is_visible()
    assert back.locator('[data-go]').count()==5
    assert p.evaluate("document.activeElement.dataset.act==='denAlbum'")
    for id,name,title in rows:
        link=back.locator('[data-go="'+id+'"]')
        assert link.is_visible() and name in link.inner_text() and title in link.inner_text()
    assert pop.evaluate('el=>[el,...el.querySelectorAll(".den-letters,button")].every(a=>a.scrollWidth<=a.clientWidth+2)')
    assert p.evaluate("document.querySelector('#inside').scrollWidth<=document.querySelector('#inside').clientWidth+1")
    t.enter('denAlbum','mlk')
    assert pop.locator('canvas').evaluate('c=>c.toDataURL()')==original
    assert p.evaluate("document.activeElement.dataset.act==='denLetters'")
    t.cmd('close')
    t.cmd('denLetters','mlk')
    assert back.is_visible()
    for id,name,title in (rows if wide else rows[-2:-1]):
        t.link(id,'#inside .den-letters ')
        assert not p.is_visible('#popup')
        assert p.evaluate('id=>here().toReply && here().id===R[id].page && !!document.getElementById("r-"+id)',id),id
        t.cmd('back');t.route('den')
        p.wait_for_selector('.den-letters:visible',timeout=2300)
        assert p.evaluate('document.activeElement.dataset.go')==id
    t.cmd('denTurn',1)
    assert pop.get_attribute('data-photo-key')!='mlk' and not back.count()
    t.cmd('close');p.reload()
    assert not p.is_visible('.den-album')
    assert p.evaluate('JSON.stringify(S.tasks.mlk)')==task
    t.cmd('denPut','kal');t.cmd('denAlbum','kal')
    assert '共 4 封' in pop.inner_text() and '伞骨头的回信' in pop.inner_text()
    t.link('umbDrop-6');t.cmd('back');t.route('den')
    t.cmd('denPut','rhs');t.cmd('denAlbum','rhs')
    assert not pop.locator('[data-act=denLetters]').count() and '水塔下的回信' in pop.inner_text()
    t.link('capFoley-3');t.cmd('back');t.route('den')
    assert not p.is_visible('.den-album') and p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for w,h,size in [(1366,768,1),(390,844,1.5),(320,675,2)]:
            with game(w,h,has_touch=w<500,is_mobile=w<500,reduced_motion='reduce') as p:
                p.evaluate("s=>{S.size=s;refresh()}",size)
                checks(Player(p),w>500)
                print('PASS album return and single letter',w,size)
