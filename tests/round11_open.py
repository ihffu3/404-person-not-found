"""展示页不指定楼层。便签分清帖号和楼层。交接簿由回帖辨图。"""
import sys
from play import Player,game,browser_pool,FILE
from dawn_beacons import active
from refit_parcel import visit
from refit_ticket import begin
from river import tap


def guide(p):
    p.goto((FILE.parent/'index.html').resolve().as_uri())
    start=p.locator('.notes details').first
    assert p.is_visible('#play') and start.is_visible()
    s=start.inner_text()
    assert '北栈' in s and '晚报' in s and '点击' in s,s
    assert not any(k in s for k in ('七楼','红船票','长椅','7 楼')),s
    assert '七楼' not in p.locator('[href="showcase/web.png"]').get_attribute('data-caption')
    assert p.evaluate('document.body.scrollWidth<=innerWidth+1')
    p.locator('#play').click()
    p.wait_for_selector('#river[data-scene=opening]',timeout=7000)


def heading(p,sz):
    t=Player(p)
    active(t,size=sz)
    visit(p,'ponyRoom')
    key=p.locator('#jobTitle [data-go=photo]')
    assert key.count()
    if not key.is_visible():
        t.click('#logKey')
        key=p.locator('#inside [data-go=photo]').first
    title=key.inner_text()
    assert '2180' in title and '帖' in title and '楼' not in title,title
    assert key.evaluate('e=>e.clientWidth+1>=e.scrollWidth')
    assert key.evaluate("""e=>{
       const text=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),bounds=[];
       let t;
       while(t=text.nextNode())for(let i=0;i<t.length;i++){
          if(!/\\S/.test(t.data[i]))continue;
          let r=document.createRange();r.setStart(t,i);r.setEnd(t,i+1);
          bounds.push([t.data[i],r.getBoundingClientRect().top])
       }
       let arrow=bounds.find(c=>c[0]==='↗');
       return !arrow||bounds.some(c=>c!==arrow&&Math.abs(c[1]-arrow[1])<=3)
    }"""),title
    key.click();t.route('photo')


def question(p):
    t=Player(p)
    begin(p,'R')
    t.cmd('whole','photo');t.link('now','#r-photo ')
    t.link('ledger');t.link('offline','.ticketEmpty ');t.cmd('back')
    s=p.inner_text('[data-match-slot] b')
    assert '看得见路' in s and '哪张' in s and '2008' not in s,s
    assert p.locator('.ticketPhotos time').evaluate_all('a=>a.map(e=>e.dateTime)')==['2008-08-16','2023-08-16']
    tap(p,'matchPrint:now')
    note=p.inner_text('#ticketReply')
    assert '2023' in note and '右' in note and '凳' in note,note
    assert not t.active('compared')
    tap(p,'matchPrint:old')
    assert '凳' in p.inner_text('.ticketTask') and t.active('compared')
    assert not t.active('path') and not p.evaluate("received('image')")
    assert p.evaluate('checkState(S)&&paper.scrollWidth<=paper.clientWidth+1')


if __name__=='__main__':
    with browser_pool():
        for k,fn,w,h,z in [('guide',guide,393,852,1),('heading',heading,1152,720,1),
                           ('wide',heading,1366,768,1.5),('large',heading,1440,900,2),
                           ('question',question,1366,768,1),('small',question,390,844,1)]:
            if len(sys.argv)>1 and k not in sys.argv:continue
            with game(w,h,story=True,has_touch=w<500,is_mobile=w<500,reduced_motion='reduce') as p:
                if fn==heading:fn(p,z)
                else:fn(p)
                print('PASS',k,w,z,flush=True)
