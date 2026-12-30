"""实测反馈的浏览器回归。在项目根目录执行 python -B tests/feedback.py，可附测试名。"""
import sys
from play import browser_pool,game,Player


def in_view(p,selector):
    limits=p.locator(selector).evaluate_all("""els=>{
        const r=document.getElementById('paper').getBoundingClientRect();
        return els.map(el=>{const b=el.getBoundingClientRect();
          return [b.top-r.top,b.left-r.left,r.bottom-b.bottom,r.right-b.right,b.height]})
    }""")
    assert limits and all(min(x[:4])>=-1 and x[4]>=20 for x in limits),(selector,limits)


def parcel_cover(p):
    in_view(p,'.parcel-ways .primary[data-go=seek]')
    assert p.evaluate('paper.scrollTop===0')
    assert p.locator('.parcel-card .parcel-digits[aria-hidden=true] i').count()==10
    assert not p.locator('#r-relay [data-act=relay],#r-relay [data-act=match]').count()
    assert not p.evaluate("canRelay()||received('request')")


def parcel_records(t):
    # 代转底单现在是独立的折页。把整张底单卷进窗口，七行要能同时看清。
    p=t.p
    t.key('.parcel-files summary','Enter')
    rows=p.locator('.parcel-files[open] [data-go]')
    assert rows.evaluate_all('els=>els.map(n=>n.dataset.go)')==[
        'seek','claim-1','seek','migrate','rules','sub','l62']
    p.locator('.parcel-files .relay-list').scroll_into_view_if_needed()
    in_view(p,'.parcel-files [data-go]')
    assert p.locator('.relay-list span').all_inner_texts()==['待查']*7


def relay(t):
    p=t.p
    t.url('archive.qc/relay')
    for w,h in [(1366,768),(1280,720)]:
        p.set_viewport_size({'width':w,'height':h})
        parcel_cover(p)
        in_view(p,'.parcel-files summary,.parcel-registry [data-act=wrongAvatar]')
        parcel_records(t)
        t.key('.parcel-files summary','Enter')
        p.locator('#paper').evaluate('n=>n.scrollTop=0')
    t.enter('wrongAvatar')
    assert p.locator('#inside .rvCats canvas').count()==2
    assert all(n in p.inner_text('#inside') for n in ['04502','04836'])
    assert not t.active('number') and not p.evaluate("received('request')")
    t.cmd('close')
    parcel_records(t)
    t.link('rules','.parcel-files ');t.route('rules');t.cmd('back')
    assert p.is_visible('.parcel-files[open] .filed')
    assert p.locator('.relay-list span').all_inner_texts()==['待查']*4+['已核']+['待查']*2
    assert not p.evaluate("canRelay()||received('request')") and not p.is_visible('#popup')


def ledger_cover(p):
    assert p.locator('.ticketPhotos figure').count()==1
    assert p.locator('.ticketEmpty [data-go]').evaluate_all(
        'els=>els.map(n=>n.dataset.go)')==['quote','photo-4','offline']
    in_view(p,'#r-ledger .ticketBook,.ticketEmpty [data-go],.ticketPhotos [data-act=zoom],#r-ledger>.rvBehind>summary')
    assert p.evaluate("paper.scrollTop===0 && !S.clues.path && !received('image')")
    assert not p.locator('#r-ledger [data-act=path],.ticketTask,[data-w=returnPhoto]').count()


def ledger_records(p):
    source='#r-ledger .rvBehind[open] details[data-expand=ledger][open] blockquote'
    assert p.is_visible(source)
    p.locator(source).scroll_into_view_if_needed()
    in_view(p,source)


def ledger(t):
    p=t.p
    t.url('img.xg/ledger')
    t.key('#r-ledger>.rvBehind>summary','Enter')
    for w,h in [(1366,768),(1280,720)]:
        p.set_viewport_size({'width':w,'height':h})
        ledger_cover(p)
        ledger_records(p)
        p.locator('#paper').evaluate('n=>n.scrollTop=0')
    t.link('offline','.ticketEmpty ');t.route('offline');t.cmd('back')
    ledger_records(p)
    assert p.locator('.ticketPhotos figure').count()==2
    t.world('matchPrint:now')
    note=p.inner_text('#ticketReply')
    assert not t.active('compared') and all(word in note for word in ('2023 年','你的票','七楼','凳子')),note
    assert not p.locator('[data-act=path]').count()
    t.world('matchPrint:old')
    assert t.active('compared') and p.is_visible('[data-w=replacement]:focus')
    t.world('replacement')
    assert p.locator('.ticketTask [data-act=path]').count()==3
    for w,h in [(1366,768),(1280,720)]:
        p.set_viewport_size({'width':w,'height':h})
        in_view(p,'.ticketRecord,.ticketTask [data-act=path]')
    for choice,reason in [(1,'7 楼'),(2,'慢四分钟')]:
        t.enter('path',choice)
        assert not t.active('path') and reason in p.inner_text('#ticketReply')
    t.enter('path',0)
    assert t.active('path') and not p.evaluate("received('image')")
    assert p.is_visible('#paper [data-w=returnPhoto]:focus')
    t.key('[data-w=returnPhoto]','Enter')
    assert p.evaluate("received('image')&&S.river.flags.returnedPhoto")
    assert '37□□' in p.inner_text('.ticketReview')
    assert p.is_visible('.ticketOffset .primary[data-go=topic]:focus')


def clippings(t):
    p=t.p
    t.url('bbs.qc/copies')
    cards=p.locator('.paperStack [data-go]')
    assert cards.evaluate_all('els=>els.map(n=>n.dataset.go)')==[
        'source','reprint','copies-1','copies-2','copies-5']
    assert [text[-1] for text in cards.all_text_contents()]==['↗','↗','↓','↓','↓']
    progress=p.locator('.proof-tray #proofMatch[role=status]')
    assert '点报头查原页' in progress.inner_text() and not t.active('fold')
    assert not progress.locator('button,input').count()
    for doc in ['copies-1','copies-2','copies-5','reprint']:
        t.link(doc,'.paperStack ')
        assert p.is_visible('#r-'+doc)
        t.cmd('back')
    assert '另一张报头还没翻过' in progress.inner_text()
    assert not p.locator('.proof-tray [data-act=fold]').count()
    t.link('source','.paperStack ');t.route('source');t.cmd('back')
    assert '可比对两份原文' in progress.inner_text()
    t.group_press()
    assert not progress.count() and t.active('fold')
    assert p.locator('.proof-sorted .proof-edges [data-go]').count()==10
    assert p.is_visible('.proof-folder aside [data-go=copies-slip]')
    assert '2023.08.17' in p.inner_text('.proof-sorted .proof-date')


def typecase(t):
    p=t.p
    t.url('paper.qc/proof')
    assert p.locator('.rvType .rvLetterStrip .rvSort').all_inner_texts()==list('找黄雨衣的姑娘')
    assert not p.locator('.rvLetterStrip button,[data-act=erase],.rvSlug').count()
    assert '找拍黄雨衣的姑娘' not in p.inner_text('#paper')
    t.link('print','.rvTitleSlip ');t.link('seek','.proof-attachment ');t.cmd('back')
    assert '找拍黄雨衣的姑娘' not in p.inner_text('#paper') and not p.evaluate('S.story.sawFullTitle')
    t.key('details[data-expand=print]>summary','Enter')
    p.wait_for_function('S.story.sawFullTitle===true')
    assert '找拍黄雨衣的姑娘' in p.inner_text('#paper')
    t.titles('print')
    t.route('proof')
    assert p.evaluate('Q.titleTimelineDone()')
    assert p.locator('.rvOverlay [data-act=erase]').all_inner_texts()==list('找拍黄雨衣的姑娘')
    t.enter('erase',4);t.key('[data-w=impress]','Enter')
    assert not t.active('proof') and '仍有出入' in p.inner_text('.rvImprint')
    t.enter('erase',1)
    assert not t.active('proof')
    t.key('[data-w=impress]','Enter')
    assert t.active('proof') and '镜头后面的人' in p.inner_text('.rvStamped')
    assert not p.locator('[data-act=erase],[data-act=intent]').count()


def reading_sizes(t):
    p=t.p
    for url in ['archive.qc/relay','img.xg/ledger','bbs.qc/copies','paper.qc/proof']:
        t.url(url)
        if url.endswith('ledger'):t.click('#r-ledger>.rvBehind>summary')
        for n in [1,1.25,1.5,2]:
            t.cmd('settings',area='#tray ');t.cmd('size',n);t.cmd('close')
            for w,h in [(1366,768),(760,480),(390,844),(320,675)]:
                p.set_viewport_size({'width':w,'height':h})
                assert p.evaluate('paper.scrollWidth<=paper.clientWidth+1'),(url,w,n)
                if url.endswith('proof'):
                    strip=p.locator('.rvType .rvLetterStrip')
                    assert strip.locator('.rvSort').all_inner_texts()==list('找黄雨衣的姑娘')
                    # 16em 以内印刷条分上下两排。每格只能有一字，不可断字或裁边。
                    cols,rows,fit,measure=strip.evaluate("""el=>{
                        const letters=[...el.children],rows={},column=el.parentElement;
                        for(const letter of letters)rows[letter.offsetTop]=(rows[letter.offsetTop]||0)+1;
                        return [getComputedStyle(el).gridTemplateColumns.split(' ').length,
                            Object.values(rows),[el,...letters].every(n=>n.scrollWidth<=n.clientWidth+1 &&
                              n.scrollHeight<=n.clientHeight+1),
                            column.getBoundingClientRect().width/parseFloat(getComputedStyle(column).fontSize)]
                    }""")
                    expected=(4,[4,3]) if measure<=16 else (8,[7])
                    assert fit and (cols,rows)==expected,(w,n,measure,cols,rows,fit)


def open_storage(t):
    t.cmd('more')
    t.cmd('storage')
    return t.p.locator('.ending-book')


def new_web_night(t):
    """从玩家的重开入口回到相机。新一夜保留偏好和结局册，会重播片头。"""
    from river import scene,tap
    p=t.p
    open_storage(t);t.cmd('reset');t.cmd('resetOK')
    scene(p,'opening')
    assert not p.evaluate("S.shot||S.ending||S.tasks.dawn")
    classic=p.evaluate('QCWorld.classic()')
    tap(p,'skip')
    if not classic:
        scene(p,'jetty')
        p.keyboard.press('Escape')
        tap(p,'openSettings')
        p.locator('[name=pixelMode][value=classic]').check()
        t.cmd('savePreferences')
    t.route('camera')
    assert p.is_visible('[data-act=shoot]') and not p.is_visible('#river')


def stamps(t):
    from play import opening,relay as delivery,audio
    from desk import backup
    import json
    p=t.p
    book=open_storage(t)
    assert book.count()==1 and '0 / 4' in book.inner_text()
    assert all(x not in book.inner_text() for x in ['已解决','仅你可见','勘误','此人不存在'])
    t.cmd('close')
    opening(t);delivery(t);audio(t)
    assert t.active('terms') and t.active('cut')
    t.link('release')
    for i,(tag,name) in enumerate([('xs','仅你可见'),('cs','已解决'),('ch','勘误'),('xh','此人不存在')],1):
        t.cmd('public',tag[0]);t.cmd('envelope',tag[1]);t.cmd('preview')
        if i==1:
            t.cmd('close')
            assert '0 / 4' in open_storage(t).inner_text()
            t.cmd('close');t.cmd('preview')
        t.cmd('seal');t.route('correction')
        assert p.evaluate('S.ending')==tag
        assert not p.is_visible('#river') and p.evaluate('QCWorld.classic()')
        assert name in open_storage(t).inner_text()
        if i==1:assert '已解决' not in book.inner_text()
        t.cmd('before');t.cmd('beforeOK')
        p.reload();t.route('release')
        assert f'{i} / 4' in open_storage(t).inner_text()
        assert name in book.inner_text() and p.evaluate("!S.ending && !S.tasks.dawn")
        t.cmd('close')
    assert sorted(json.loads(backup(t))['endings'])==['ch','cs','xh','xs']
    new_web_night(t);p.reload();t.route('camera')
    assert '4 / 4' in open_storage(t).inner_text()


def mark_import(t):
    import json
    from desk import put,backup
    p=t.p
    old=json.loads(backup(t))
    old.pop('endings',None)
    old['desk']['ending']='cs'
    put(p,json.dumps(old).encode());t.cmd('loadOK')
    book=open_storage(t)
    assert book.count()==1 and '1 / 4' in book.inner_text() and '已解决' in book.inner_text()
    t.cmd('close')
    old['desk']['ending']=''
    old['endings']=['ch','ch','unknown',None,'constructor','<span>']
    put(p,json.dumps(old).encode())
    t.cmd('close');assert '1 / 4' in open_storage(t).inner_text();t.cmd('close')
    put(p,json.dumps(old).encode());t.cmd('loadOK');p.reload()
    assert set(json.loads(backup(t))['endings'])=={'cs','ch'}
    assert '2 / 4' in open_storage(t).inner_text() and not p.evaluate('S.ending')


def after_shift(t):
    import json
    from desk import put,backup
    p=t.p
    original=json.loads(backup(t))
    for tag in ['cs','xs','ch','xh']:
        original['desk']['ending']=tag
        original['desk']['mail']=[tag,'hello']
        put(p,json.dumps(original).encode());t.cmd('loadOK')
        t.url('nav.qc/correction')
        t.cmd('notebook')
        assert not p.locator('.off-duty').count()
        t.cmd('close');t.cmd('dawnRead')
        assert p.locator('#inside [data-act=notebook]').count()==1
        t.cmd('notebook')
        row=p.locator('.off-duty')
        count=p.evaluate('Q.atlasEntries().length')
        assert count>=74 and str(count) in row.inner_text()
        offered={'cs':'grtDesk','xs':'pcdPost','ch':'raceMeet','xh':'clkRun'}
        selected=row.locator('.off-letter [data-go]')
        assert selected.count()==1 and selected.get_attribute('data-go')==offered[tag]
        selected.press('Enter');t.route(offered[tag])
        assert p.evaluate("S.ending===S.tasks.dawn") and not p.is_visible('#popup')
        t.cmd('notebook')
        assert row.locator('.off-letter [data-go]').get_attribute('data-go')==offered[tag]
        t.link('atlas','#inside .off-duty ');t.route('atlas')
        assert p.locator('.at-stop').count()==count
        for extra in ['den','badges','almanac']:
            t.cmd('notebook')
            t.link(extra,'#inside .off-duty ');t.route(extra)
        p.reload();assert p.is_visible('#also')
        t.url('nav.qc/correction');t.cmd('guestSearch')
        assert not p.is_visible('#logKey') and not p.is_visible('#also')
        assert not p.locator('.off-duty,.ending-book').count()
        t.cmd('exitGuest')


def directions(t):
    p=t.p
    stops={
        'bbs.qc':['badges','photo','copies'],
        'u.wind':['den','roll','home'],
        'img.xg':['gallery','ledger','finDesk'],
        'dv.qc':['show','guest','capDesk'],
        'paper.qc':['almanac','offline','errata'],
        'fm.qc':['schedule','jukPlay','frqDial'],
        'archive.qc':['register','pcdPair','room']
    }
    for domain,targets in stops.items():
        t.url(domain+'/404/no-such-page');t.route('dead')
        assert p.locator('.lost-links').count()==1,domain
        for target in targets:
            t.link(target,'.lost-links ');t.route(target)
            t.cmd('back');t.route('dead')
        p.reload()
        assert p.locator('.lost-links button').count()>=3
    t.url('u.wind/05173');t.route('missing')
    assert '此人不存在' in p.inner_text('#paper') and not p.locator('.lost-links').count()
    t.url('no-such-site.example/lost')
    assert not p.locator('.lost-links').count()
    t.url('nav.qc/correction');t.cmd('guestSearch')
    for domain,private in [('bbs.qc','badges'),('u.wind','den'),('archive.qc','relay')]:
        t.url(domain+'/not-here')
        assert not p.locator(f'.lost-links [data-go={private}]').count()
        assert p.locator('.lost-links [data-go]').count()>=2


def shutter(t):
    p=t.p
    def watch(page):
        page.evaluate("""()=>{
          window.exposures=[];
          document.addEventListener('animationstart',e=>{
            if(e.target.id==='view')exposures.push([e.animationName,
              parseFloat(getComputedStyle(e.target,e.pseudoElement).animationDuration)])
          })
        }""")
    def events(page):
        page.wait_for_timeout(175)
        return page.evaluate('exposures')
    watch(p)
    assert not events(p)
    t.cmd('moveTicket','R')
    assert events(p)==[['aimTicket',.12]]
    t.cmd('moveTicket','R')
    assert len(events(p))==1
    t.key('#view','Enter')
    assert len(events(p))==2
    t.cmd('shoot');t.route('camera')
    assert events(p)[-1]==['exposePhoto',.12]
    assert p.is_visible('[data-w=webTomorrow]:focus') and p.evaluate('S.shot&&S.river.flags.webReceipt')
    assert p.locator('#view canvas').get_attribute('data-side')=='L'
    t.world('webTomorrow')
    assert '向晚' in p.inner_text('#paper') and p.is_visible('[data-w=openTicket]:focus')
    t.world('openTicket');t.route('photo')
    assert p.locator('#view canvas').get_attribute('data-side')=='L'
    t.cmd('back');t.route('camera')
    assert not p.locator('[data-act=skipShot],[data-act=shoot],[data-act=flip]').count()
    t.link('photo','.ticketShot ');t.route('photo')
    assert len(events(p))==3
    # 收件以后不能改拍。手动暂停动效后重开，再实际换边、拍摄。
    t.cmd('settings',area='#tray ');t.cmd('motion');t.cmd('close')
    new_web_night(t)
    assert p.evaluate('S.quiet')
    t.cmd('flip');t.cmd('shoot')
    assert p.is_visible('[data-w=webTomorrow]') and p.evaluate('S.shot')
    assert len(events(p))==3



def shutter_reduced(t):
    p=t.p
    p.evaluate("""()=>{
      window.exposures=[]
      document.addEventListener('animationstart',e=>{
        if(e.target.id==='view'||e.target.id==='receipt')exposures.push(e.animationName)
      })
    }""")
    t.cmd('moveTicket','R');p.wait_for_timeout(180)
    t.cmd('shoot');p.wait_for_timeout(180)
    assert p.locator('#view canvas').get_attribute('data-side')=='R'
    assert p.is_visible('[data-w=webTomorrow]') and p.evaluate('S.shot')
    t.world('webTomorrow');t.world('openTicket');t.route('photo')
    assert p.locator('#view canvas').get_attribute('data-side')=='R'
    assert not p.evaluate('exposures')

def mark_sizes(t):
    from desk import put,backup
    import json
    p=t.p
    data=json.loads(backup(t))
    data['endings']=['cs','ch','xs','xh']
    put(p,json.dumps(data).encode());t.cmd('loadOK')
    for width,height in [(1366,768),(675,810),(390,844),(320,675)]:
        p.set_viewport_size({'width':width,'height':height})
        for size in (1,1.25,1.5,2):
            t.cmd('settings',area='#tray ');t.cmd('size',size);t.cmd('close')
            book=open_storage(t)
            rects=book.locator('li').evaluate_all("""els=>els.map(n=>{
              const cs=getComputedStyle(n);
              return [n.offsetTop,n.scrollWidth-n.clientWidth,n.offsetHeight/parseFloat(cs.lineHeight)]
            })""")
            rows=[y for y,dx,lines in rects]
            assert len(rows)==4 and len({rows.count(y) for y in rows})==1,(width,size,rects)
            assert all(dx<=1 and lines<2 for _,dx,lines in rects),(width,size,rects)
            assert book.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
            t.cmd('close')


def mark_access(t):
    from desk import put,backup
    import json
    p=t.p
    data=json.loads(backup(t))
    data['desk']['ending']='xh'
    data['desk']['mail']=['xh','hello']
    put(p,json.dumps(data).encode());t.cmd('loadOK')
    t.url('nav.qc/correction');t.cmd('dawnRead');t.cmd('notebook')
    key='#inside .duty-help [data-act=storage]'
    assert p.is_visible(key)
    t.key(key,'Enter')
    assert '1 / 4' in p.inner_text('.ending-book') and '此人不存在' in p.inner_text('.ending-book')
    t.cmd('close');t.route('correction')
    p.reload();t.cmd('notebook');t.cmd('storage')
    assert '1 / 4' in p.inner_text('.ending-book')

def dawn_scenes(t):
    from desk import backup,put
    import json
    p=t.p
    pristine=json.loads(backup(t))
    palette=lambda:p.evaluate("Array.from(document.getElementById('sky').getContext('2d').getImageData(0,0,2,1).data)")
    night=palette()
    assert p.locator('#twinkle i').count() and p.evaluate("[...document.querySelectorAll('#twinkle i')].every(x=>parseFloat(x.style.left)>=13)")
    for path,hour,dest,title in [('cs','07:52','hutcoin','摊上今天贴了什么'),
                               ('xs','08:10','reprint','报亭还摆着什么'),
                               ('ch','20:41','reprint','一年后的剪报窗'),
                               ('xh','08:43','rumor','茶馆里那张截图')]:
        pristine['desk']['ending']=path
        pristine['desk']['mail']=[path,'hello']
        put(p,json.dumps(pristine).encode());t.cmd('loadOK')
        assert (palette()==night)==(path!='xh')
        first_icon='sun' if path=='xh' else 'moon'
        assert p.is_visible(f'#clock [data-sky-ico={first_icon}]')
        t.url('nav.qc/correction');t.cmd('dawnRead');t.cmd('close')
        for repeat in range(2):
            if repeat:p.reload()
            assert p.inner_text('#time')==hour
            icon='moon' if path=='ch' else 'sun'
            assert p.is_visible(f'#clock [data-sky-ico={icon}]')
            assert (palette()==night)==(path=='ch')
            assert bool(p.locator('#twinkle i').count())==(path=='ch')
            link=p.locator('.dawn-envelope [data-go]').first
            assert link.inner_text()==title
        row=link.get_attribute('data-go')
        link.click();t.route(dest)
        assert p.is_visible('#r-'+row) and p.evaluate('key=>R[key].afterMail',row)==path
    pristine['desk']['wall']='old'
    put(p,json.dumps(pristine).encode());t.cmd('loadOK')
    custom=palette()
    t.url('nav.qc/correction');t.cmd('dawnRead');t.cmd('close');p.reload()
    assert custom!=night and palette()==custom and p.is_visible('#clock [data-sky-ico=sun]')
    new_web_night(t)
    assert palette()==night and p.is_visible('#clock [data-sky-ico=moon]')


def pins_small(t):
    p=t.p
    t.submit_photo();t.link('quote');t.cmd('compare')
    assert not t.active('compared')
    t.key('#wipe','ArrowLeft');assert t.active('compared')
    t.cmd('pair')
    assert not p.locator('.pin-stage').count() and p.locator('.folder article').count()==2
    t.cmd('pin',0)
    assert p.locator('.pin-stage[data-count="1"] .pin-slot').count()==1
    t.cmd('pin',1)
    assert p.locator('.pin-stage .pin-tag').all_inner_texts()==['对照 A','对照 B']
    t.cmd('close');p.reload()
    for width,height in [(1366,768),(768,860),(550,700),(390,844),(320,675)]:
        p.set_viewport_size({'width':width,'height':height})
        for size in (1,1.25,1.5,2):
            t.cmd('settings',area='#tray ');t.cmd('size',size);t.cmd('close')
            t.cmd('folder',area='#status ')
            cards=p.locator('.pin-stage article').evaluate_all("""els=>els.map(x=>{
                const r=x.getBoundingClientRect()
                return [r.top,r.right,r.bottom,r.left,x.scrollWidth-x.clientWidth]
            })""")
            a,b=cards
            assert all(z[4]<=1 for z in cards),(width,size,cards)
            assert p.locator('#inside').evaluate('el=>el.scrollWidth<=el.clientWidth+1'),(width,size)
            assert (a[0]==b[0] and a[1]<b[3]) if width>520 else a[2]<b[0],(width,size,cards)
            t.cmd('close')
    t.cmd('folder',area='#status ');t.key('#inside [data-act=clearPins]','Enter')
    assert not p.locator('.pin-stage').count() and p.locator('.folder article').count()==2
    assert p.locator('.folder [data-act=pin]:focus').count()==1


def desk_small(t):
    p=t.p
    t.url('u.wind/cabbage');t.cmd('adopt');assert p.is_visible('#pet')
    for width,height in [(390,844),(320,675)]:
        p.set_viewport_size({'width':width,'height':height})
        t.cmd('settings',area='#tray ');t.cmd('size',2);t.cmd('close')
        assert not p.is_visible('#pet')
        t.cmd('hide',area='#main ');assert p.is_visible('#pet')
        t.click('#task');assert not p.is_visible('#pet')
        t.url('dv.qc/hctShop');t.route('hctShop')
        if not p.locator('.hct-count').count():
            assert p.locator('.hct-actions .primary').inner_text()=='留发样'
            t.cmd('hctOpt',2);t.cmd('hctMode',1);t.cmd('hctOpt',2);t.cmd('hctKeep')
        assert p.locator('.hct-count').inner_text()=='1 / 3'
        t.cmd('hctGuest',1)
        layout=p.locator('.hct-actions button,.hct-count').evaluate_all("""els=>els.map(n=>{
            const r=document.createRange();r.selectNodeContents(n)
            return [n.offsetTop,n.offsetWidth,r.getClientRects().length,n.scrollWidth-n.clientWidth]
        })""")
        assert len(layout)==4 and all(lines==1 and dx<=1 for y,w,lines,dx in layout),(width,layout)
        undo,reset,save,count=layout
        if width==390:assert undo[0]==reset[0]<save[0] and save[1]>undo[1]*1.8
        assert p.locator('#paper').evaluate("e=>e.scrollWidth<=e.clientWidth+1")

def film_fit(t):
    p=t.p
    t.url('dv.qc/grtDesk')
    for width,height in [(1366,768),(1280,720),(1920,1080)]:
        p.set_viewport_size({'width':width,'height':height})
        t.cmd('grtPitch',3)
        p.locator('#paper').evaluate('n=>n.scrollTop=0')
        in_view(p,'.grt-screen,.grt-lever button,.grt-options button,.grt-say')
        t.cmd('grtPitch',4);t.key('.grt-lever input','End')
        assert p.locator('.grt-ask').count()==1
        in_view(p,'.grt-screen,.grt-lever button,.grt-options button,.grt-ask button')
        assert p.locator('#paper').evaluate('n=>n.scrollTop')<=1
    for width,height in [(1366,768),(768,860),(390,844),(320,675)]:
        p.set_viewport_size({'width':width,'height':height})
        for size in (1,1.25,1.5,2):
            t.cmd('settings',area='#tray ');t.cmd('size',size);t.cmd('close')
            assert p.locator('#paper').evaluate('n=>n.scrollWidth<=n.clientWidth+1'),(width,size)
            assert p.locator('.grt-desk button').evaluate_all('els=>els.every(n=>n.scrollWidth<=n.clientWidth+1)'),(width,size)
            assert p.locator('.grt-lever input').bounding_box()['width']>=68,(width,size)
    t.cmd('grtGive','key')
    assert p.locator('.grt-gift button:focus').count()==1
    assert p.locator('.grt-gift').evaluate('n=>n.scrollWidth<=n.clientWidth+1')

def zoom_desk(t):
    p=t.p
    sizes=[(1366,768,1.25),(1280,720,1.25),(1920,1080,1.5)]
    for w,h,zoom in sizes:
        p.set_viewport_size({'width':w,'height':h})
        t.cmd('settings',area='#tray ');t.cmd('size',zoom);t.cmd('close')
        t.url('archive.qc/relay')
        parcel_cover(p)
        p.locator('.parcel-files summary').scroll_into_view_if_needed()
        in_view(p,'.parcel-files summary,.parcel-registry [data-act=wrongAvatar]')
        parcel_records(t)
        t.url('img.xg/ledger')
        ledger_cover(p)
        t.key('#r-ledger>.rvBehind>summary','Enter')
        ledger_records(p)
    # 旧照、换图记录与三个判断到齐后，再查一次放大的操作栏。
    t.link('offline','.ticketEmpty ');t.cmd('back')
    t.world('matchPrint:old');t.world('replacement')
    assert t.active('compared') and not t.active('path')
    for w,h,zoom in sizes:
        p.set_viewport_size({'width':w,'height':h})
        t.cmd('settings',area='#tray ');t.cmd('size',zoom);t.cmd('close')
        assert p.locator('.ticketTask [data-act=path]').count()==3
        p.locator('.ticketTask').scroll_into_view_if_needed()
        in_view(p,'.ticketRecord,.ticketTask [data-act=path]')
        assert p.evaluate('paper.scrollWidth<=paper.clientWidth+1')

def mark_safety(t):
    import json
    from desk import backup,put
    p=t.p
    p.evaluate("localStorage.setItem(ENDINGS,'{')")
    p.reload();t.route('camera')
    assert '0 / 4' in open_storage(t).inner_text()
    t.cmd('close')
    data=json.loads(backup(t))
    data['desk']['ending']='xs'
    data['desk']['mail']=['xs','hello']
    data['endings']=['xs']
    p.evaluate("""()=>{
      const orig=Storage.prototype.setItem;
      Storage.prototype.setItem=function(k,v){
        if(k===ENDINGS)throw new DOMException('full','QuotaExceededError');
        return orig.call(this,k,v)
      }
    }""")
    put(p,json.dumps(data).encode());t.cmd('loadOK')
    marks=open_storage(t).inner_text()
    assert '临时记录' in marks and '1 / 4' in marks
    assert p.evaluate('storageOK && JSON.parse(localStorage.getItem(SLOT)).ending==="xs"')
    t.cmd('close')
    assert json.loads(backup(t))['endings']==['xs']
    p.reload();assert '临时' not in open_storage(t).inner_text()
    t.cmd('close')
    other=p.context.new_page()
    try:
        other.goto(p.url)
        second=Player(other)
        data['desk']['ending']='cs'
        data['desk']['mail']=['cs','hello']
        data['endings']=['ch','cs']
        put(other,json.dumps(data).encode());second.cmd('loadOK')
        p.wait_for_function("conflict && seenEndings.size===3")
        assert p.evaluate("S.ending==='xs' && !S.mail.includes('cs')")
        assert set(json.loads(backup(t))['endings'])=={'xs','ch','cs'}
        assert json.loads(backup(t))['desk']['ending']=='xs'
        assert other.evaluate("S.ending==='cs' && !S.mail.includes('xs')")
    finally:other.close()


def film_restore(t):
    from desk import backup,put
    import json
    p=t.p
    t.url('dv.qc/grtDesk')
    t.cmd('grtPitch',4);t.key('.grt-lever input','End')
    t.cmd('grtGive','key')
    original=backup(t)
    damaged=json.loads(original)
    damaged['desk']['tasks']['grt']='lost'
    put(p,json.dumps(damaged).encode())
    p.wait_for_function("document.getElementById('popup').open || document.getElementById('toast').textContent.includes('备份损坏')")
    assert not p.is_visible('#popup') and p.is_visible('.grt-gift')
    open_storage(t);t.cmd('reset');t.cmd('resetOK')
    put(p,original);t.cmd('loadOK');t.route('grtDesk')
    assert p.is_visible('.grt-gift')

def rain_fit(t):
    p=t.p
    t.url('archive.qc/wbkDesk')
    def panel(key):
        return p.locator(f'[data-act={key}]').first
    initial=[panel(k).inner_text() for k in ['wbkTurn','wbkLight']]
    t.enter('wbkTurn');t.enter('wbkLight')
    assert initial==[panel(k).inner_text() for k in ['wbkTurn','wbkLight']]
    for width,height in [(1366,768),(1280,720),(1920,1080)]:
        p.set_viewport_size({'width':width,'height':height})
        p.locator('#paper').evaluate('el=>el.scrollTop=0')
        in_view(p,'.wbk-desk button,.wbk-desk canvas')
    for name in ['archive.qc/wbkDesk','u.wind/ypo','u.wind/yp0']:
        t.url(name)
        if name.endswith('yp0'):t.cmd('wbkSave','rain')
        for w,h in [(1366,768),(390,844),(320,675)]:
            p.set_viewport_size({'width':w,'height':h})
            for size in (1,1.25,1.5,2):
                t.cmd('settings',area='#tray ');t.cmd('size',size);t.cmd('close')
                bad=p.locator('#paper,#paper button,.wbk-door samp,.wbk-list,.wbk-hint').evaluate_all("""els=>els.filter(n=>n.scrollWidth>n.clientWidth+2).map(n=>[n.className,n.textContent.slice(0,10),n.scrollWidth-n.clientWidth])""")
                assert not bad,(name,w,size,bad)
                if 'Desk' in name:
                    assert p.locator('.wbk-door samp').evaluate('el=>el.offsetHeight<parseFloat(getComputedStyle(el).lineHeight)*2'),(name,w,size)

def after_reply(t):
    from desk import backup,put
    import json
    p=t.p
    data=json.loads(backup(t))
    data['desk']['ending']='cs';data['desk']['mail']=['cs','hello']
    put(p,json.dumps(data).encode());t.cmd('loadOK')
    t.url('nav.qc/correction');t.cmd('dawnRead');t.cmd('close')
    t.url('u.wind/yp0');t.cmd('wbkSave','rain');t.cmd('notebook')
    assert '雨棚零号机' in p.inner_text('.off-echo')
    t.link('grtDesk','.off-letter ')
    t.cmd('grtPitch',4);t.key('.grt-lever input','End');t.cmd('grtGive','key')
    t.cmd('notebook')
    assert not p.locator('.off-letter [data-go=grtDesk]').count()
    assert p.locator('.off-letter [data-go=pcdPost]').count()==1
    assert '窗缝里的邮差' in p.inner_text('.off-echo')
    assert not p.locator('.duty-detour').count()
    link=p.locator('.off-echo [data-go]').first
    dest=link.get_attribute('data-go')
    assert dest in ['spnRead-3','pcdPair-7']
    link.press('Enter')
    assert p.is_visible('#r-'+dest+' .grt-answer')
    p.reload();t.cmd('notebook')
    t.link('pcdPost','.off-letter ');t.route('pcdPost')
    assert p.evaluate('S.ending=="cs"&&S.tasks.dawn=="cs"')
    # 路过不算未完。动手画一笔，才加入「接着玩」。
    assert not p.evaluate('Q.streetAt().more')
    t.enter('pcdView',1);t.enter('pcdMark',1)
    assert p.evaluate("Q.streetAt().key==='pcd'&&Q.streetAt().more")
    t.cmd('notebook');t.cmd('atlasContinue');t.route('atlas')
    assert p.locator('.at-stop[data-stop=pcd]').count()==1
    t.url('nav.qc/correction');t.cmd('guestSearch')
    assert not p.locator('.off-duty,.off-letter,.off-echo').count()

def flower_sizes(t):
    p=t.p
    t.url('paper.qc/nwsDesk')
    for w,h in [(1366,768),(1280,720),(1920,1080)]:
        p.set_viewport_size({'width':w,'height':h})
        in_view(p,'.nws-cut,.nws-tools button')
    t.cmd('nwsBlank');t.cmd('nwsTool',3);t.cmd('nwsSnip',40)
    assert p.locator('.nws-cell[aria-pressed=true]').count()==1
    t.cmd('nwsUndo');assert not p.locator('.nws-cell[aria-pressed=true]').count()
    t.cmd('nwsRestore');t.cmd('nwsHang')
    for w,h in [(1366,768),(390,844),(320,675)]:
        p.set_viewport_size({'width':w,'height':h})
        for size in (1,1.25,1.5,2):
            t.cmd('settings',area='#tray ');t.cmd('size',size);t.cmd('close')
            bad=p.locator('#paper,.nws-panel,.nws-desk button:not(.nws-cell)').evaluate_all("""els=>els.filter(n=>n.scrollWidth>n.clientWidth+2).map(n=>[n.className,n.textContent.slice(0,10),n.scrollWidth-n.clientWidth])""")
            assert not bad,(w,size,bad)
            assert p.locator('.nws-cut').evaluate('el=>el.clientWidth>=162'),(w,size)

def flower_art(t):
    p=t.p
    ink=lambda sel:p.locator(sel).first.evaluate("el=>el.toDataURL()")
    t.url('paper.qc/nwsDesk');t.cmd('nwsHang');t.cmd('wall','nws');t.cmd('hide',area='#tray ')
    art='#twinkle .nws-charm canvas'
    assert p.is_visible(art)
    pic=ink(art)
    for w,h in [(1366,768),(1024,768),(820,1180),(390,844),(320,675),(667,375)]:
        p.set_viewport_size({'width':w,'height':h})
        box=p.locator(art).bounding_box()
        x,y,d=box['x'],box['y'],box['width']
        assert x>0 and x+d<=w and y>0 and y+d<h-42 and d>=64 and abs(d-box['height'])<1,box
        for sel in ['#shortcuts','#memo']:
            r=p.locator(sel).bounding_box()
            if r:
                assert x>=r['x']+r['width'] or y>=r['y']+r['height'] or x+d<=r['x'] or y+d<=r['y'],(w,h,sel,box,r)
    p.set_viewport_size({'width':1366,'height':768});t.cmd('hide',area='#tray ')
    t.url('u.wind/me');t.cmd('denPut','nws')
    stamp=ink('canvas[data-den=nws]')
    t.url('paper.qc/nwsDesk');t.cmd('nwsInk',2)
    assert ink(art)==pic
    t.cmd('nwsHang');assert ink(art)!=pic
    p.reload()
    t.url('u.wind/me');assert ink('canvas[data-den=nws]')!=stamp
    t.url('nav.qc/correction');t.cmd('guestSearch')
    assert not p.locator(art).count()
    t.cmd('exitGuest');assert p.is_visible(art)
    t.cmd('settings',area='#tray ');t.cmd('wall','sky');t.cmd('close')
    assert not p.locator(art).count()

def letter_sort(t):
    p=t.p
    # 长档单独造 211 户状态，键盘打开、返回和改脚印走正式界面。
    p.evaluate("""()=>{
     const ids=Object.values(Q.people).map(o=>o.id).filter(id=>Q.doorbell[id])
     S.tasks.bell={};
     for(const [i,id] of ids.entries()){
     S.ink[id]='小记 · '+id;
     S.tasks.bell[id]={stage:i%3===1?2:4,seen:i%5!==0,stamp:i%3,order:i+1}
     }
    }""")
    t.url('nav.qc/mailbox');t.cmd('postBox',1,area='#paper ')
    count=lambda:p.locator('.postRow:visible').count()
    total=count()
    assert total>=211
    unread=p.evaluate('Q.doorUnread()')
    assert p.is_visible('#post-term')
    t.cmd('postKind','fresh')
    assert count()==unread
    p.fill('#post-term','杨樹梢 小记')
    assert count()==1
    p.press('#post-term','Enter')
    assert p.locator('.postRow:focus').get_attribute('data-go')=='nwsLeaf'
    p.keyboard.press('Enter');t.route('nwsLeaf')
    assert p.locator('.postNote .postLine:focus').count()==1
    assert p.evaluate('Q.doorUnread()')==unread-1
    t.cmd('back')
    assert p.input_value('#post-term')=='杨樹梢 小记' and count()==0
    assert p.is_visible('.post-miss')
    t.cmd('postKind','all');assert count()==1
    t.cmd('postClear');assert count()==total
    t.cmd('postKind','ask')
    assert 45<count()<total
    p.fill('#post-term','<b>只在风铃里找</b>')
    assert not count() and p.is_visible('.post-miss')
    assert not p.evaluate('JSON.stringify(S).includes("只在风铃里找")')
    p.press('#post-term','Escape');assert count()==total
    for w,h in [(1366,768),(390,844),(320,675)]:
        p.set_viewport_size({'width':w,'height':h})
        for n in (1,1.5,2):
            t.cmd('settings',area='#tray ');t.cmd('size',n);t.cmd('close')
            bad=p.locator('#paper,.post-sort,.post-sort button,.post-sort label').evaluate_all("""els=>els.filter(n=>{
                const css=getComputedStyle(n);
                if(n.matches('label')&&css.clipPath==='inset(50%)'){
                    // 窄屏的视觉隐藏标签仍需能被读屏识别，输入框另有可见的提示语。
                    const input=n.control;
                    return n.offsetWidth!==1||n.offsetHeight!==1||css.position!=='absolute'||
                        css.overflow!=='hidden'||!input||input.id!=='post-term'||
                        !input.getAttribute('aria-label')?.includes('留言')||!input.placeholder.includes('留言')
                }
                return n.scrollWidth>n.clientWidth+2
            }).map(n=>[n.className,n.textContent.slice(0,10),n.scrollWidth-n.clientWidth])""")
            assert not bad,(w,n,bad)
            assert p.is_visible('#post-term') and p.inner_text('.post-sort label[for=post-term]')=='找留言'
    p.fill('#post-term','杨樹梢 小记')
    p.reload();assert p.input_value('#post-term')=='' and count()==total

def letter_echo(t):
    p=t.p
    t.url('nav.qc/mailbox');t.cmd('postBox',2)
    assert not p.locator('#post-term').count()
    t.url('u.wind/yp0');t.cmd('wbkSave','rain')
    t.url('paper.qc/nwsDesk');t.cmd('nwsHang')
    t.url('dv.qc/grtDesk');t.cmd('grtPitch',4);t.key('.grt-lever input','End');t.cmd('grtGive','key')
    t.url('nav.qc/mailbox');t.cmd('postBox',2)
    assert p.is_visible('#post-term')
    for query in ['空信封','窗缝里的邮差','雨棚零号机']:
        p.fill('#post-term',query)
        assert p.locator('.postRow:visible').count()==2,query
    p.fill('#post-term','空信封 向晚')
    assert p.locator('.postRow:visible').count()==1
    t.link('ponyRoom-1','.postRows ');t.route('ponyRoom')
    assert p.is_visible('#r-ponyRoom-1 .nws-reply')
    t.cmd('back')
    assert p.input_value('#post-term')=='空信封 向晚' and p.locator('.postRow:visible').count()==1
    t.cmd('postClear');assert p.locator('.postRow:visible').count()>=6
    t.url('nav.qc/correction');t.cmd('guestSearch')
    t.url('nav.qc/mailbox')
    assert not p.locator('#post-term,.postRows,.post-sort').count()

def return_search(t):
    p=t.p
    def ask(q):
        p.fill('#query',q);p.press('#query','Enter');t.route('search')
    for term,view in [('新回话',1),('查留言',1),('回我的人',1),('我的留言',1),('风铃留言',1),('风玲留言',1),('找回信',2),('旧帖有动静',2),('舊帖有動靜',2),('街坊来信',2)]:
        ask(term)
        assert p.locator(f'#paper [data-act=postBox][data-val="{view}"]').count()==1,term
        t.cmd('postBox',view,area='#paper ');t.route('mailbox')
        assert p.evaluate('here().postView')==view
    for term in ['昨天玩到哪','接着逛','继续游戏','续玩','上次玩到哪儿']:
        ask(term)
        assert not p.locator('#paper [data-act=atlasResume]').count()
        t.link('atlas');t.route('atlas')
    t.url('paper.qc/nwsDesk');t.cmd('nwsBlank')
    ask('上次玩到哪儿')
    t.cmd('atlasResume','nws');t.route('nwsDesk')
    assert p.evaluate('S.tasks.nws.pattern==="0000000000000"')
    t.url('nav.qc/correction');t.cmd('guestSearch')
    for term in ['风铃留言','找回信','旧帖有动静','昨天玩到哪','我的留言']:
        ask(term)
        assert not p.locator('#paper [data-act=postBox],#paper [data-go=mailbox],#paper [data-act=atlasResume],#paper [data-act=atlasContinue]').count()
        assert '公开网页' in p.inner_text('#paper') or p.locator('.hit').count()

def last_street(t):
    from desk import put,backup
    import json
    p=t.p
    data=json.loads(backup(t));data['desk']['ending']='cs'
    data['desk']['mail']=['cs','hello']
    put(p,json.dumps(data).encode());t.cmd('loadOK')
    t.url('nav.qc/correction');t.cmd('dawnRead');t.cmd('close')
    t.url('u.wind/yp0')
    assert not p.evaluate('Q.streetAt().more')
    t.enter('watchStory','wbk')
    assert p.evaluate('Q.streetAt().more')
    t.url('paper.qc/nwsDesk');t.cmd('nwsInk',1);t.cmd('nwsSnip',31)
    p.locator('#paper').press('PageDown');p.wait_for_timeout(300)
    pos=p.evaluate('paper.scrollTop');assert pos>100
    t.url('nav.qc');p.reload();t.cmd('notebook')
    assert '空信封' in p.inner_text('.off-duty [data-act=atlasResume]')
    t.enter('atlasResume','nws');t.route('nwsDesk')
    assert abs(p.evaluate('paper.scrollTop')-pos)<=3
    assert p.evaluate('S.tasks.nws.ink===1')
    t.cmd('nwsHang');t.cmd('notebook')
    assert '雨棚' in p.inner_text('.off-duty [data-act=atlasResume]')
    t.cmd('close')
    t.url('nav.qc/atlas');t.link('waniWash-4');t.route('waniWash')
    assert p.evaluate('paper.scrollTop')>100
    t.enter('watchStory','kpsTag')
    assert p.evaluate('Q.streetAt().more')
    p.locator('#paper').press('Home');p.wait_for_timeout(360)
    t.url('nav.qc');t.cmd('notebook');t.cmd('atlasResume','kpsTag')
    t.route('waniWash')
    assert p.evaluate('here().anchor')=='waniWash-4' and p.evaluate('paper.scrollTop')<4
    assert p.evaluate('S.ending==="cs"&&S.tasks.dawn==="cs"')

def scan_fit(t):
    p=t.p
    t.url('dv.qc/cndDesk')
    for w,h in [(1366,768),(1280,720),(1920,1080)]:
        p.set_viewport_size({'width':w,'height':h})
        in_view(p,'.cnd-stage button, .cnd-pane canvas, #cnd-car')
    t.cmd('cndPark',24)
    for n in range(8):
        if n==4:t.cmd('cndPark',0)
        t.cmd('cndStep')
    assert '没车' in p.inner_text('.cnd-status')
    t.cmd('cndSubmit')
    assert '没车' in p.inner_text('.cnd-receipt')
    for w,h in [(1366,768),(390,844),(320,675)]:
        p.set_viewport_size({'width':w,'height':h})
        for n in (1,1.25,1.5,2):
            t.cmd('settings',area='#tray ');t.cmd('size',n);t.cmd('close')
            bad=p.locator('#paper,.cnd,.cnd-stage,.cnd-panel,.cnd button,.cnd-return').evaluate_all("""els=>els.filter(node=>node.scrollWidth>node.clientWidth+2).map(node=>[node.className,node.textContent.slice(0,10),node.scrollWidth-node.clientWidth])""")
            assert not bad,(w,n,bad)

def scan_exit(t):
    p=t.p
    t.url('dv.qc/cndDesk')
    t.cmd('cndGo');p.wait_for_timeout(500)
    t.cmd('hide',area='#tray ')
    count=p.evaluate('S.tasks.cnd.strip.length')
    p.wait_for_timeout(560)
    t.cmd('hide',area='#tray ')
    assert 0<count==p.evaluate('S.tasks.cnd.strip.length')<8
    assert '接着扫' in p.inner_text('[data-act=cndGo]')
    t.cmd('cndGo');p.wait_for_timeout(350);t.link('cndRoll')
    after=p.evaluate('S.tasks.cnd.strip.length');p.wait_for_timeout(300)
    assert count<after==p.evaluate('S.tasks.cnd.strip.length')
    t.cmd('back');t.cmd('cndPark',0);t.cmd('cndAgain');t.cmd('cndGo')
    for _ in range(48):
        if p.evaluate('S.tasks.cnd.strip.length===32'):break
        p.wait_for_timeout(200)
    assert p.evaluate('S.tasks.cnd.strip.length===32')
    t.cmd('cndSubmit')
    assert p.evaluate('Q.hasEcho("trnBox-6")')
    assert p.evaluate("""()=>[{'strip':[99]},{'print':[]},{'car':1.2},{'strip':[null]},{'print':Array(32).fill(12)}].every(bad=>!checkState({...S,tasks:{cnd:{...S.tasks.cnd,...bad}}}))""")
    t.link('den','.cnd-receipt ');t.cmd('denPut','cnd');t.cmd('denReplay','cnd')
    t.cmd('cndGo');p.wait_for_timeout(390)
    t.cmd('denExit')
    assert p.evaluate('S.tasks.cnd.print.length===32&&S.tasks.cnd.strip.length===32&&!Q.practicing()')

def lamp_fit(t):
    p=t.p
    t.url('fm.qc/jogDesk')
    for key in [1,2,3,0]:t.cmd('jogStep',key)
    for w,h in [(1366,768),(1280,720),(1920,1080)]:
        p.set_viewport_size({'width':w,'height':h})
        in_view(p,'.jog-wrap button:visible,.jog-board')
    t.cmd('jogFork')
    for _ in range(9):
        if p.is_visible('[data-act=jogSend]'):break
        t.cmd('jogHint')
        next_lamp=p.locator('.jog-hint')
        assert next_lamp.count()==1
        next_lamp.click()
    t.cmd('jogSend')
    assert p.locator('[data-act=jogMap][data-val="0"]').inner_text().endswith('✓')
    for w,h in [(1366,768),(390,844),(320,675)]:
        p.set_viewport_size({'width':w,'height':h})
        for n in (1,1.25,1.5,2):
            t.cmd('settings',area='#tray ');t.cmd('size',n);t.cmd('close')
            issues=p.locator('#paper,.jog,.jog-wrap,.jog button:visible,.jog-sent').evaluate_all("""els=>els.filter(node=>node.scrollWidth>node.clientWidth+2).map(node=>[node.className,node.textContent.slice(0,10),node.scrollWidth-node.clientWidth])""")
            assert not issues,(w,n,issues)
            assert p.locator('.jog-light').first.evaluate('n=>Math.min(n.offsetWidth,n.offsetHeight)>=24')

def lamp_paths(t):
    p=t.p
    t.url('fm.qc/jogDesk')
    result=p.evaluate("""()=>{
     const go=(k,v)=>paper.querySelector('[data-act=jog'+k+']'+(v!=null?'[data-val="'+v+'"]':'')).click();
     return [0,1].map(n=>{
      go('Map',n);let paths=0,stuck=0,ends=0;
      function walk(){
       const a=S.tasks.jog.paths[n],prior=a.join('-');
       if(a.length>14)throw Error(prior);
       const choices=[...paper.querySelectorAll('.jog-light[aria-disabled=false]')].map(b=>b.dataset.val);
       paths++;
       if(!paper.querySelector('[data-act=jogSend]').hidden){
        if(choices.length||a.at(-1)!==0||a.length!==9+4*n)throw Error('short '+prior);
        ends++;return
       }
       if(!paper.querySelector('[data-act=jogFork]').hidden){
        go('Fork');
        const prefix=S.tasks.jog.paths[n].slice();
        if(prefix.length>=a.length||!prior.startsWith(prefix.join('-')))throw Error('fork '+prior);
        go('Hint');
        if(!paper.querySelector('.jog-hint'))throw Error('no exit '+prior);
        for(const j of a.slice(prefix.length))go('Step',j);
        stuck++;return
       }
       if(!choices.length)throw Error('trapped '+prior);
       for(const j of choices){
        go('Step',j);walk();go('Undo');
        if(S.tasks.jog.paths[n].join('-')!==prior)throw Error('undo '+prior)
       }
      }
      walk();return {paths,stuck,ends}
     })
    }""")
    print('跑道前缀、可退岔口和终点',result)
    assert [i['ends'] for i in result]==[4,8] and all(i['stuck'] for i in result)
    assert p.evaluate("""()=>!Q.goodJog({map:0,paths:[[0,1,0],[0]],sent:[null,null]})&&!Q.goodJog({map:0,paths:[[0],[0]],sent:[[0,1],null]})""")

def chat_desk(t):
    p=t.p
    t.url('archive.qc/chtRoom')
    for w,h in [(1366,768),(1280,720),(1920,1080)]:
        p.set_viewport_size({'width':w,'height':h})
        in_view(p,'.cht-tray button,.cht-who,[data-act=chtAsk]')
    t.cmd('chtAsk');t.cmd('chtAsk')
    t.route('inkbNames');assert p.evaluate('here().anchor==="inkbNames-3"')
    t.cmd('back')
    for face in [2,1,0]:
        t.cmd('chtFace',face);t.cmd('chtNext')
    p.fill('#cht-text','老同桌来啦');t.key('#cht-text','Enter')
    t.cmd('chtChange');t.cmd('chtBye',2);p.fill('#cht-text','先改一下');p.reload()
    assert p.input_value('#cht-text')=='先改一下'
    t.cmd('chtCancel');assert '老同桌来啦' in p.inner_text('.cht-log') and '先改一下' not in p.inner_text('.cht-log')
    t.cmd('chtChange');t.cmd('chtBye',2);p.fill('#cht-text','');t.key('#cht-text','Enter')
    assert p.evaluate('S.tasks.cht.sent.face===2') and '窗边' in p.inner_text('.cht-log')
    for w,h in [(1366,768),(390,844),(320,675)]:
        p.set_viewport_size({'width':w,'height':h})
        for size in (1,1.25,1.5,2):
            t.cmd('settings',area='#tray ');t.cmd('size',size);t.cmd('close')
            for seat in [0,3]:
                t.cmd('chtSeat',seat)
                issues=p.locator('#paper,.cht,.cht button,.cht-main,.cht-log').evaluate_all("""els=>els.filter(n=>n.scrollWidth>n.clientWidth+2).map(n=>[n.className,n.textContent.slice(0,12),n.scrollWidth-n.clientWidth])""")
                assert not issues,(w,size,issues)
            t.link('inkbClear','.cht-earned ');t.cmd('greet')
            bad=p.locator('#inside,.postPicks,.postPick').evaluate_all("""els=>els.filter(n=>n.scrollWidth>n.clientWidth+2).map(n=>[n.className,n.scrollWidth-n.clientWidth])""")
            assert not bad,(w,size,bad)
            stamps=p.locator('.postPick').evaluate_all("""els=>els.map(n=>[n.offsetWidth,n.offsetHeight,n.querySelector('span').offsetHeight])""")
            assert len(stamps)==6 and len({x[1] for x in stamps})==1,(w,size,stamps)
            t.cmd('close');t.cmd('back')
    assert p.evaluate("""()=>[{ok:2},{tab:-1},{miss:[1]},{note:'x'.repeat(41)},{sent:{face:7,line:'a'}}].every(bad=>!checkState({...S,tasks:{cht:{...S.tasks.cht,...bad}}}))""")

def footer_art(t):
    p=t.p;t.url('archive.qc/rblDesk')
    c=p.locator('.rbl canvas')
    r=c.bounding_box()
    p.mouse.click(r['x']+r['width']*48/176,r['y']+r['height']/2)
    assert p.evaluate('S.tasks.rbl?.height[0]===0')
    t.cmd('rblReset')
    for i in [0,1,1,2,3,3,4,4]:t.cmd('rblRoll',i)
    t.cmd('rblTest');pic=c.evaluate('c=>c.toDataURL()')
    assert '两个' in c.get_attribute('aria-label')
    t.cmd('rblFix')
    assert pic!=c.evaluate('c=>c.toDataURL()') and '铃铛' in c.get_attribute('aria-label')
    t.cmd('rblGo');t.route('den')
    assert p.evaluate('document.activeElement.dataset.act==="rblEdit"')
    for w,h in [(1366,768),(390,844),(320,675)]:
        p.set_viewport_size({'width':w,'height':h})
        for size in (1,1.25,2):
            t.cmd('settings',area='#tray ');t.cmd('size',size);t.cmd('close');t.cmd('rblEdit')
            bad=p.locator('#paper,.rbl-footer,.rbl-door,#popup,#inside,#rbl-links,#rbl-links button').evaluate_all("""els=>els.filter(n=>n.scrollWidth>n.clientWidth+2).map(n=>[n.id,n.className,n.scrollWidth-n.clientWidth])""")
            assert not bad,(w,size,bad)
            p.select_option('#rbl-right','chtKey')
            t.cmd('rblOld')
            assert p.input_value('#rbl-right')=='hutears'
            p.locator('#rbl-links .primary').click()
    p.reload()
    assert p.locator('.rbl-pair [data-go]').count()==2
    assert p.evaluate("""()=>[{height:'11111'},{tried:0},{height:[1,1,1,1,1]},{doors:['sgnLens','sgnLens']},{doors:['sgnLens','topic']}].every(bad=>!checkState({...S,tasks:{rbl:{...S.tasks.rbl,...bad}}}))""")

def phone_fit(t):
    p=t.p
    for page,keys in [('fm.qc/mdmDesk','.mdm button'),('archive.qc/rblDesk','.rbl button')]:
        t.url(page)
        for w,h in [(1366,768),(1280,720),(1920,1080),(390,844),(320,675)]:
            p.set_viewport_size({'width':w,'height':h})
            for size in [1,1.25,2]:
                t.cmd('settings',area='#tray ');t.cmd('size',size);t.cmd('close')
                if w>=1280 and size<2:
                    in_view(p,keys)
                    covered=p.locator(keys).evaluate_all("""els=>els.filter(el=>{
                       const r=el.getBoundingClientRect();
                       return !el.contains(document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2))
                    }).map(el=>el.textContent)""")
                    assert not covered,(page,w,size,covered)
                    assert p.evaluate('paper.scrollTop')==0
                errs=p.locator('#paper,.mdm,.rbl,.rbl-row,.mdm-slots,.mdm-key,.mdm-line,.rbl-key').evaluate_all("""els=>els.filter(n=>n.scrollWidth>n.clientWidth+2).map(n=>[n.className,n.scrollWidth-n.clientWidth])""")
                assert not errs,(w,size,errs)
        p.set_viewport_size({'width':1366,'height':768})
        t.cmd('settings',area='#tray ');t.cmd('size',1);t.cmd('close')


def phone_stop(t):
    p=t.p;c=t.cmd
    t.url('fm.qc/mdmDesk')
    valid=p.evaluate("""()=>Array.from({length:256},(_,mask)=>mask).filter(mask=>Q.goodMdm({mask,at:8,done:true}))""")
    assert valid==[140,148],valid
    for i in [2,4,7]:c('mdmSlot',i)
    c('mdmPlay')
    c('mdmPause');n=p.evaluate('S.tasks.mdm.at')
    p.wait_for_timeout(715)
    assert p.evaluate('S.tasks.mdm.at')==n and 0<n<8
    c('mdmPlay');c('hide',area='#tray ');n=p.evaluate('S.tasks.mdm.at')
    p.wait_for_timeout(740)
    assert p.evaluate('S.tasks.mdm.at')==n
    c('hide',area='#tray ');c('mdmPlay')
    c('settings',area='#tray ');n=p.evaluate('S.tasks.mdm.at')
    p.wait_for_timeout(725)
    assert not p.is_visible('[data-act=mdmPause]') and p.evaluate('S.tasks.mdm.at')==n
    c('close');c('mdmPlay')
    t.link('mdmCard');n=p.evaluate('S.tasks.mdm.at')
    p.wait_for_timeout(745)
    assert p.evaluate('S.tasks.mdm.at')==n
    c('back');c('mdmSkip')
    assert p.locator('.mdm-log li').count()==3
    assert p.evaluate("""()=>[{done:false},{at:-1},{at:9},{mask:-1},{mask:0},{mask:260}].every(bad=>!checkState({...S,tasks:{mdm:{...S.tasks.mdm,...bad}}}))""")
    c('mdmFrame');c('mdmFrame');c('mdmFrame')
    assert p.locator('.mdm-display').get_attribute('data-frame')=='0'

def subtitle_sizes(t):
    p=t.p;t.url('dv.qc/sbtDesk')
    for w,h in [(1366,768),(1280,720),(390,844),(320,675)]:
        p.set_viewport_size({'width':w,'height':h})
        for scale in (1,1.25,1.5,2):
            t.cmd('settings',area='#tray ');t.cmd('size',scale);t.cmd('close')
            if w>=1280 and scale<=1.25:
                in_view(p,'.sbt button,.sbt-read,#sbt-seek')
            bad=p.locator('#paper,.sbt,.sbt-key,.sbt-cues,.sbt-bar,.sbt input').evaluate_all("""els=>els.filter(el=>el.clientWidth+2<el.scrollWidth).map(b=>[b.className,b.scrollWidth-b.clientWidth])""")
            assert not bad,(w,scale,bad)
            height=p.evaluate("""()=>{const strip=paper.querySelector('.sbt-framebox');return strip.offsetHeight-strip.querySelector('canvas').offsetHeight}""")
            assert height<9,('空白画幅',w,scale,height)
    for i in (0,1,2):
        t.cmd('sbtCue',i);t.key('#sbt-seek','Home');t.cmd('sbtMark')
    assert p.evaluate("""()=>{
        const cap=paper.querySelector('.sbt-caption').getBoundingClientRect();
        return cap.top>=paper.querySelector('.sbt-frame').getBoundingClientRect().bottom-1&&cap.bottom<=paper.querySelector('.sbt-bar').getBoundingClientRect().top+1&&paper.clientWidth>=paper.scrollWidth-2
    }""")


def subtitle_run(t):
    p=t.p;t.url('dv.qc/sbtDesk')
    t.cmd('sbtPlay')
    p.wait_for_selector('.sbt-time:not(:text-is("00:00"))',timeout=3600)
    t.cmd('sbtPlay')
    paused=p.evaluate('S.tasks.sbt.at')
    p.wait_for_timeout(1100);assert p.evaluate('S.tasks.sbt.at')==paused
    t.cmd('sbtPlay');t.link('sbtClock')
    n=p.evaluate('S.tasks.sbt.at');p.wait_for_timeout(1100)
    assert p.evaluate('S.tasks.sbt.at')==n
    t.cmd('back');t.key('#sbt-seek','Home')
    for i in range(3):t.cmd('sbtNext');t.cmd('sbtMark')
    t.cmd('sbtSend')
    seen=p.evaluate("""()=>{const read=paper.querySelector('.sbt-read');
      const seen=window.sbtLog={};
      new MutationObserver(()=>{const el=paper.querySelector('.sbt-caption');seen[S.tasks.sbt.at]=el.hidden?'':el.innerText}).observe(read,{childList:true});
      return Object.keys(seen).length
    }""");assert not seen
    t.cmd('sbtPlay')
    p.wait_for_selector('[data-act=sbtPlay]:text-is("放映")',timeout=16500)
    assert p.evaluate('S.tasks.sbt.at===11')
    log=p.evaluate('window.sbtLog')
    assert len(log)==12 and [i for i in range(12) if log[str(i)]]==[1,2,4,5,9,10],log
    assert p.evaluate("""()=>[{done:1},{at:12},{pick:-1},{times:[1,6,9]},{times:[1,4,9,0]}].every(bad=>!checkState({...S,tasks:{sbt:{...S.tasks.sbt,...bad}}}))""")
    t.cmd('sbtStill');assert p.input_value('#sbt-seek')=='6'

def harvest(t):
    """不请邻居时，用实际按钮试遍 27 种播种次序。每次开新菜篮，菜谱留下，旧菜重做只移到最前。"""
    t.url('u.wind/nbgDesk')
    ledger=t.p.evaluate("""()=>{
      const press=(k,n='')=>paper.querySelector('[data-act="nbg'+k+'"][data-val="'+n+'"]').click(),dishes={},errors=[];
      for(let n=0;n<27;n++){
        if(n)press('Again');
        const order=n.toString(3).padStart(3,'0'),key=[...order].sort().join('');
        for(const [i,c] of [...order].entries()){
          press('Seed',c);
          for(let j=0;j<4;j++)press('Pot',i)
        }
        press('Send');
        const name=paper.querySelector('.nbg-gift strong').textContent,s=S.tasks.nbg;
        if(dishes[key]&&name!==dishes[key])errors.push([order,name]);
        dishes[key]=name;
        if(!name||!Q.goodGarden(s)||s.book[0]!==key||s.helped||s.book.length!==Object.keys(dishes).length)errors.push([order,JSON.stringify(s)])
      }
      return {errors,count:new Set(Object.values(dishes)).size}
    }""")
    assert ledger=={'errors':[],'count':10},ledger
    t.p.reload();t.cmd('nbgBook');assert t.p.locator('.nbg-book li').count()==10
    print('27 balcony crops, 10 unique dishes, repeat and restore ok')

def cloud_motion(t):
    p=t.p;e=p.evaluate
    t.url('dv.qc/cmbDesk')
    x,y,i=e("""()=>{const area=paper.querySelector('.cmb-theatre').getBoundingClientRect();
        const b=[...paper.querySelectorAll('.cmb-fly b')].map(k=>k.parentNode).find(k=>{
          const r=k.getBoundingClientRect();return r.x>area.x+2&&r.right<area.right-2
        });
        const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,+b.dataset.val]
    }""")
    p.mouse.move(x,y)
    p.wait_for_function("""()=>[...paper.querySelectorAll('.cmb-fly')].every(el=>getComputedStyle(el).animationPlayState==='paused')""")
    p.mouse.click(x,y)
    assert e('S.tasks.cmb.mask')==1<<(i//2)
    p.mouse.move(4,4)
    p.keyboard.press('Tab')
    p.locator('.cmb-fly:enabled').first.focus()
    assert e("""()=>{const c=paper.querySelector('.cmb-theatre').getBoundingClientRect();return [...paper.querySelectorAll('.cmb-fly')].every(el=>{
        const r=el.getBoundingClientRect();return r.x>=c.x&&r.right<=c.right&&getComputedStyle(el).animationName==='none'
    })}""")
    frame="paper.querySelector('.cmb-film').toDataURL()"
    before=e(frame);p.wait_for_timeout(320);assert e(frame)!=before
    t.cmd('cmbStill');frozen=e(frame);p.wait_for_timeout(240);assert e(frame)==frozen
    t.cmd('cmbStill')
    e('window.departed=paper.querySelector(".cmb-film")')
    t.link('cmbSleeve')
    before=e("departed.toDataURL()");p.wait_for_timeout(250)
    assert e('!departed.isConnected') and e('departed.toDataURL()')==before
    print('抓移动弹幕、悬停、键盘、定住、离开即停通过')

def cloud_reduced(t):
    p=t.p;e=p.evaluate
    t.url('dv.qc/cmbDesk')
    assert e("reduce&&document.querySelector('.cmb').dataset.still==='1'")
    assert e("[...document.querySelectorAll('.cmb-fly')].every(b=>getComputedStyle(b).animationName==='none')")
    snap=lambda:e("paper.querySelector('.cmb-film').toDataURL()")
    first=snap();p.wait_for_timeout(215);assert snap()==first
    t.enter('cmbStill');assert snap()!=first
    for i in [0,4,2]:t.enter('cmbCatch',i)
    t.enter('cmbLoose');t.enter('cmbLine',0)
    assert e("getComputedStyle(document.querySelector('.cmb-own')).animationName==='none'")
    t.cmd('settings',area='#tray ');t.cmd('size',2);t.cmd('close')
    for w,h in [(390,844),(320,675),(1280,720)]:
        p.set_viewport_size({'width':w,'height':h})
        assert e("paper.scrollWidth<=paper.clientWidth+1")
    print('减弱动态时逐格放映、回信、大字通过')

def play_words(t):
    p=t.p;e=p.evaluate
    capture=[('abc','打算盘'),('dlx','纸娃娃换装'),('nbg','阳台种菜'),('nbg','好友浇水'),('cmb','看弹幕'),('sbt','做字幕'),('ocm','试相机'),('dkp','装软盘'),('jog','一笔走完'),('bth','贴纸相机'),('crn','抓公仔'),('grt','纸动画'),('mdm','拨号上网'),('rbl','挂友链'),('pxd','画像素头像'),('lft','接龙小说'),('ckt','从来没有这个游戏')]
    missing=e("""pairs=>pairs.filter(([k,w])=>{
        const rows=Q.atlasEntries(),item=rows.find(row=>row.key===k);
        const local=rows.filter(r=>Q.streetMatch(r,Q.matchText(w)));
        if(!item)return local.length||Q.find(w).length;
        return !local.includes(item)||!Q.find(w).slice(0,10).some(v=>v.r.id===item.play)
    })""",capture)
    assert not missing,missing
    result=e("""()=>{
      const bad=[],front=[],rows=Q.atlasEntries();
      for(const row of rows)for(const word of Q.playTerms.get(row.play)){
        const first=Q.find(word).findIndex(x=>x.r.id===row.play);
        front.push(first);
        if(first!==0||!Q.streetMatch(row,word)||
           !Q.find(word,{year:R[row.play].at.slice(0,4)}).some(x=>x.r.id===row.play))bad.push([row.key,word,first])
      }
      return [rows.length,front.length,front.filter(n=>!n).length,bad]
    }""")
    assert not result[3],result
    print('所有玩法、叫法、全城首位、遗漏',result)
    assert e("!Q.streetMatch(Q.atlasEntries().find(r=>r.key==='cmb'),'短铅笔')")
    for q,id in [('哪里可以阳台种菜','nbgDesk'),('我想玩装软盘','dkpDesk'),('做字幕','sbtDesk'),('逆光社看弹幕','cmbDesk'),('好友浇水','nbgDesk')]:
        t.find(q);t.route(id)
    assert e("""()=>!Q.find('站点:江面电台 看弹幕').length&&!Q.find('看弹幕',{year:'2020'}).length&&
      !Q.find('我想玩看弹幕',{allowed:r=>r.id!=='cmbDesk'}).length&&!Q.find('看弹幕9290').length&&
      Q.find('年份:2016 看弹幕',{site:'dv'})[0]?.r.id==='cmbDesk'""")
    t.url(e("address('atlas')"))
    for q,id in [('我想玩打算盘','abc'),('2016年 看弹幕','cmb'),('阳台 种菜','nbg')]:
        p.fill('#at-term',q);p.press('#at-term','Enter')
        assert p.is_visible('[data-stop="'+id+'"]'),q
    t.link('nbgDesk','[data-stop=nbg] ');t.route('nbgDesk')
    print('玩法口语、年份和站名、隐藏结果、街坊图实点通过')

def ask_duty(t):
    p=t.p;e=p.evaluate
    def ask(q):
        p.fill('#query',q);p.press('#query','Enter');t.route('search')
    ask('我第一次玩，不知道该做什么？')
    assert p.is_visible('.duty-answer') and '按快门' in p.inner_text('.duty-answer')
    assert '没有找到' not in p.inner_text('#paper') and not e('S.shot||S.clues.path||S.ending')
    for q in ['怎么玩','我该干嘛','新手教程','开始游戏','怎么开始','下一步','我要做什么','我卡住了','主线任务','如何通关','我是谁','第一次怎么玩','我要幹什麼']:
        ask(q);assert p.is_visible('.duty-answer [data-go=camera]'),q
    t.link('camera','.duty-answer ');t.route('camera');t.cmd('shoot')
    for flag,word,action in [('webReceipt','收件','webTomorrow'),('webMessage','向晚','openTicket')]:
        assert e('key=>S.shot&&S.river.flags[key]',flag)
        ask('怎么继续主线')
        reply=p.inner_text('.duty-answer')
        assert '按快门' not in reply and word in reply,reply
        t.link('camera','.duty-answer ');t.route('camera')
        assert not p.locator('[data-act=shoot]').count()
        t.world(action)
    t.route('photo')
    ask('怎么继续主线');assert '按快门' not in p.inner_text('.duty-answer')
    t.cmd('hint',area='.duty-answer ');assert e('S.hint===1');t.cmd('close')
    t.link('photo','.duty-answer ');t.link('quote')
    ask('接下来去哪');t.cmd('dutyAction','@compare','.duty-answer ')
    assert p.is_visible('#popup') and not t.active('compared')
    t.key('#wipe','ArrowLeft');assert t.active('compared')
    t.cmd('pair');t.cmd('close')
    ask('现在该干什么');t.link('ledger','.duty-answer ');t.route('ledger')
    for q in ['怎么开始2022','@新手教程','网站:栖川在线 主线','开始写作业','什么时候开始下雨','没找到这个页']:
        ask(q);assert not p.locator('.duty-answer').count(),q
    ask('怎么开始');p.select_option('#filter [name=site]','forum');p.click('#filter .primary')
    assert not p.locator('.duty-answer').count()
    t.url('nav.qc/correction');t.cmd('guestSearch')
    ask('我不知道下一步做什么')
    assert not p.locator('.duty-answer [data-go=ledger],.duty-answer [data-act=hint]').count()
    t.cmd('exitGuest',area='.duty-answer ');assert not e('S.guest')
    assert not e('S.ending||S.clues.path')
    print('问路只认完整问句，随进度更新，筛选、游客、提示与原帖均能返回')

def surf_run(t):
    p=t.p;e=p.evaluate
    t.url('archive.qc/srfDesk')
    def full():
        return e("""()=>paper.querySelector('.srf').getBoundingClientRect().bottom<=paper.getBoundingClientRect().bottom+1""")
    assert full()
    b=p.locator('.srf-water').bounding_box()
    t.cmd('srfStart')
    p.mouse.click(b['x']+b['width']*.65,b['y']+b['height']*.44)
    assert e('S.tasks.srf.lane===0')
    p.wait_for_function('()=>S.tasks.srf.travel>100')
    t.cmd('srfStart')
    before=e('S.tasks.srf.travel')
    p.wait_for_timeout(250);assert e('S.tasks.srf.travel')==before
    p.reload();assert e('S.tasks.srf.travel')==before
    t.enter('srfStart')
    p.wait_for_function('()=>S.tasks.srf.bag===1',timeout=6500)
    p.keyboard.press('ArrowDown');p.keyboard.press('ArrowDown')
    assert e('S.tasks.srf.lane===2')
    p.wait_for_function('()=>S.tasks.srf.bag===2',timeout=6500)
    p.keyboard.press('ArrowUp')
    assert e('S.tasks.srf.lane===1')
    p.wait_for_function('()=>S.tasks.srf.bag===3',timeout=6500)
    assert '下雨吗' in p.inner_text('.srf-frag')
    t.enter('srfAnswer',1)
    assert p.is_visible('.srf-gift')
    t.cmd('settings',area='#tray ');t.cmd('size',1.25);t.cmd('close');p.set_viewport_size({'width':1280,'height':720})
    p.wait_for_timeout(150);assert full()
    print('连划三封、指针和方向键、暂停位置、整段续划与放大画面通过')

def floor_tree(t):
    p=t.p;t.url('fm.qc/flrDesk')
    counts=p.evaluate("""()=>{
        const todo=[[]],seen=[],won=[],lost=[],bad=[];
        while(todo.length){
          const steps=todo.pop();
          S.tasks.flr={steps:[...steps],claim:0};render();
          const list=()=>[...paper.querySelectorAll('.flr-log li')];
          const posts=list(),left=11-posts.length,panel=paper.querySelector('.flr');
          if(!Q.goodFloor(S.tasks.flr)||posts.some(li=>li.textContent.includes('undefined'))||!posts[0].querySelector('b').textContent.startsWith(posts.length+' 楼'))bad.push(steps);
          seen.push(steps);
          if(left===0){
            if(paper.querySelector('.flr-lost')){
              lost.push(steps);
              if(!paper.querySelector('[data-act=flrUndo]'))bad.push(steps)
            }else{
              won.push(steps);
              if(paper.querySelectorAll('[data-act=flrPrize]').length!==3)bad.push(steps)
            }
          }else{
            const values=[...panel.querySelectorAll('[data-act=flrPlay]:enabled')].map(el=>Number(el.dataset.val));
            if(values.length!==Math.min(left,3))bad.push(steps);
            for(const i of values)todo.push([...steps,i])
          }
        }
        return [seen.length,won,lost.length,bad]
    }""")
    print('所有叫号前缀、可赢走法、输法、异常',counts)
    assert counts==[30,[[2,3,2]],19,[]],counts
    p.evaluate('delete S.tasks.flr;render()');t.cmd('flrPlay',2);t.cmd('flrPlay',3);t.cmd('flrPlay',2)
    t.cmd('flrPrize',3);p.set_viewport_size({'width':390,'height':844})
    assert p.evaluate("""()=>{const log=paper.querySelector('.flr-log');return log.scrollTop===0&&log.querySelector('b').textContent.startsWith('11 楼')}""")
    print('窗口收窄后十一楼可见')

def sign_grid(t):
    p=t.p;e=p.evaluate;t.url('dv.qc/glwDesk')
    result=e("""()=>{
      const artset=new Set(),bad=[];
      const press=(k,i)=>paper.querySelector('[data-act="glw'+k+'"][data-val="'+i+'"]').click();
      for(let sign=0;sign<4;sign++){
       press("Icon",sign);
       for(let tone=0;tone<4;tone++){
        press('Ink',tone);
        for(let edge=0;edge<3;edge++){
         press('Edge',edge);
         const c=paper.querySelector('.glw-preview canvas');
         artset.add(c.toDataURL());
         if(!Q.goodLight(S.tasks.glw)||c.width!==240||c.height!==54)bad.push([sign,tone,edge])
        }
       }
      }
      return [artset.size,bad]
    }""")
    assert result==[48,[]],result
    box=p.locator('#glw-text')
    box.fill('   ');box.press('Enter');assert not p.locator('.glw-gift').count()
    box.fill('散场再见！<灯>');box.press('Enter')
    assert p.is_visible('.glw-gift') and not p.locator('.glw 灯').count()
    t.cmd('glwSpark');assert not p.locator('.glw-preview .glw-lit').count()
    assert p.locator('.glw-gift .glw-lit').count()
    t.cmd('glwSet')
    t.cmd('settings',area='#tray ');t.cmd('size',2);t.cmd('close')
    for width,height in [(320,675),(390,844),(1280,720)]:
        p.set_viewport_size({'width':width,'height':height})
        assert e("paper.scrollWidth<=paper.clientWidth+1")
    t.link('den','.glw-gift ');assert not p.locator('.glw-hung .glw-lit').count()
    assert e("paper.scrollWidth<=paper.clientWidth+1")
    print('48 张灯牌画面互异、空白和尖括号、关灯、挂回小屋和 200% 字号通过')

if __name__=='__main__':
    cases=[relay,ledger,clippings,typecase,reading_sizes,stamps,mark_import,after_shift,directions,shutter,shutter_reduced,mark_sizes,mark_access,dawn_scenes,pins_small,desk_small,film_fit,zoom_desk,mark_safety,film_restore,rain_fit,after_reply,flower_sizes,flower_art,letter_sort,letter_echo,return_search,last_street,scan_fit,scan_exit,lamp_fit,lamp_paths,chat_desk,footer_art,phone_fit,phone_stop,subtitle_sizes,subtitle_run,harvest,cloud_motion,cloud_reduced,play_words,ask_duty,surf_run,floor_tree,sign_grid]
    wanted=set(sys.argv[1:])
    assert wanted<={t.__name__ for t in cases},wanted
    # 共用一个 Edge 进程，每项仍有各自的离线环境、空存档和浏览记录。
    with browser_pool():
        for test in cases:
            if wanted and test.__name__ not in wanted:continue
            options={'reduced_motion':'reduce'} if test in (shutter_reduced,cloud_reduced) else {}
            if test is stamps:options['pure']=True
            with game(**options) as p:test(Player(p))
            print('PASS',test.__name__,flush=True)
