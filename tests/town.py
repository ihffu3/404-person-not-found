"""汇总分支试玩的有效进度，测试长档。与 walk 一样只在一次性浏览器中运行。
在项目根目录用 python -B tests/town.py。可加 walk 用例名做局部抽查。
--check-text 为局部抽查加上全站文字检查。--keep-combined 保留全量合档的游戏内导出。
"""
import json
import sys
from play import OUT, browser_pool, game, Player
from walk import cases, postcards, revisits, visit_again
from desk import backup, put
from legibility import check_text

# 独立于页面的清单，防止作品退回普通头像时只验证总数。
WORKS=set("""lgn smm mdr mtg eht wve rly bkp pul egr kal jug jzi skf ses elp wnd dlx nws nph nbg cmb flr
drf ped rfl glw pcd pxd tgm inkb sbt rbl sht wed cnr lab bth ocm hct mth cnd ndl""".split())


def collect(fn):
    with game(pure=fn is postcards) as p:
        t=Player(p)
        prior=fn(t)
        visit_again(t,fn.__name__)
        if fn.__name__=='cards':
            # 此用例会撤回纪念页。合档时取玩家点击撤回前那份。
            return {'reu':prior}
        if fn.__name__ not in revisits:
            return {}
        # 只取该用例刚刚回看过的支线。其它路过的摊位可能只留了一半草稿。
        return p.evaluate("""dest=>{
          const keys=new Set(Q.atlasEntries().filter(r=>r.replies.some(id=>dest.includes(id))).map(r=>r.key));
          if(keys.has('lab')){keys.add('crab');keys.add('crabHome')}
          if([...keys].some(k=>k.startsWith('kps')))keys.add('kps');
          return Object.fromEntries(Object.entries(S.tasks).filter(([k])=>keys.has(k)))
        }""",revisits[fn.__name__].split())


def check_shelf_size(t):
    p=t.p
    t.url('u.wind/me')
    t.cmd('settings',area='#tray ');t.cmd('size',2);t.cmd('close')
    for w,h in [(320,675),(390,844),(1280,720)]:
        p.set_viewport_size({'width':w,'height':h})
        t.cmd('denJump')
        for sel in ['[data-act=denMode][data-val=replay]','#den-find','.den-print']:
            assert p.evaluate("""s=>{
              const r=paper.querySelector(s).getBoundingClientRect(),v=paper.getBoundingClientRect();
              return r.top>=v.top-1&&r.bottom<=v.bottom+1&&paper.scrollWidth<=paper.clientWidth+1
            }""",sel),(w,h,sel)
    p.set_viewport_size({'width':1366,'height':768})
    t.cmd('settings',area='#tray ');t.cmd('size',1);t.cmd('close')
    t.url('nav.qc/atlas')

def read_mail(t,rows):
    """按实际可点的分页读信，页码、所属故事和卡面署名都应一致。"""
    p=t.p
    owners={k:r['title'] for r in rows for k in r['replies']}
    assert len(owners)==sum(len(r['replies']) for r in rows)
    n=len(owners)
    letters=[]
    for i in range((n+11)//12):
        if i:t.cmd('postPage',i,area='.post-sort ')
        visible=p.locator('.postRows .postRow:visible')
        batch=visible.evaluate_all("""els=>els.map(b=>[
            b.dataset.go,b.querySelector('b').firstChild.textContent,b.querySelector('.post-story').innerText,
            b.closest('.post-story-group').getAttribute('aria-label')])""")
        assert len(batch)==min(n-12*i,12),(i,batch)
        for key,name,story,group in batch:
            assert owners[key]==story==group and name.strip(),(key,story,group,owners[key])
            letters.append((key,name))
        if n>12:
            assert p.locator('.post-pages select').evaluate_all('nodes=>nodes.map(x=>+x.value)')==[i,i]
            if i==1:
                p.reload()
                assert visible.evaluate_all('els=>els.map(b=>b.dataset.go)')==[k for k,*_ in batch]
    if n:
        groups=p.locator('.post-story-group').evaluate_all('els=>els.map(e=>e.getAttribute("aria-label"))')
        assert len(groups)==len([r for r in rows if r['echo']])
        assert set(groups)==set(owners.values())
        if n>12:p.locator('.post-pages select').first.select_option('0')
    print('信箱逐页核对',len(letters),'封回信，',(n+11)//12,'页',flush=True)
    return letters

def check_mail_terms(t,rows):
    """搜索结果跨页时也要找到本故事全部原楼。"""
    p=t.p
    terms=p.evaluate('rows=>rows.filter(r=>r.echo).map(r=>[r.key,r.replies,[r.title,...Q.playTerms.get(r.play)]])',rows)
    field=p.locator('#post-term')
    for key,replies,keywords in terms:
        for word in dict.fromkeys(keywords):
            field.fill(word)
            seen=set()
            for i in range(1,1+len(rows)):
                current=p.locator('.postRow:visible').evaluate_all('els=>els.map(b=>b.dataset.go)')
                assert len(current)<=12 and not seen.intersection(current),(key,word,current)
                seen.update(current)
                if seen.issuperset(replies):break
                more=p.locator(f'.post-sort [data-act=postPage][data-val="{i}"]:enabled')
                assert more.is_visible(),(key,word,set(replies)-seen)
                more.click()
            assert seen.issuperset(replies),(key,word,set(replies)-seen)
    t.cmd('postClear')

def read_atlas(t,won):
    p=t.p
    labels=[]
    seen=set()
    owners={r['key']:set(r['replies']) for r in p.evaluate('Q.atlasEntries()') if r['echo']}
    for i in range((len(won)+11)//12):
        if i:t.cmd('atlasPage',i)
        visible=p.locator('.at-stop:visible')
        batch=visible.evaluate_all("""cards=>cards.map(card=>[card.dataset.stop,
          [...card.querySelectorAll('.at-letter')].map(b=>[b.dataset.go,b.innerText])])""")
        assert len(batch)==min(len(won)-12*i,12)
        for key,replies in batch:
            assert key in won and key not in seen and replies,(i,key,replies)
            assert {dest for dest,_ in replies}==owners[key],(key,replies,owners[key])
            assert len(replies)==len(set(label for _,label in replies)),(key,replies)
            labels.extend(replies)
            seen.add(key)
        if i==1:
            p.reload()
            assert visible.evaluate_all('els=>els.map(e=>e.dataset.stop)')==[k for k,_ in batch]
    assert seen==set(won)
    if len(won)>12:p.locator('.at-pages select').first.select_option('0')
    return labels

def check_photo_filters(t,rows):
    p=t.p
    t.url('u.wind/me')
    t.cmd('denJump')
    all_keys={r['key'] for r in rows}
    assert len(all_keys)==111 and len(WORKS)==43 and len(all_keys-WORKS)==68
    def inspect(expected):
        seen=set()
        for i in range((len(expected)+7)//8):
            if i:t.cmd('denPage',i)
            batch=p.locator('.den-print:visible').evaluate_all('els=>els.map(b=>b.dataset.val)')
            assert len(batch)==min(8,len(expected)-8*i)
            assert not seen.intersection(batch)
            seen.update(batch)
        assert seen==expected,(expected-seen,seen-expected)
    for area in range(1,9):
        p.select_option('#den-area',str(area))
        inspect({r['key'] for r in rows if r['area']==area})
    p.select_option('#den-area','0')
    for kind,keys in [('stamp',all_keys-WORKS),('work',WORKS)]:
        p.select_option('#den-kind',kind)
        inspect(keys)
        last=p.locator('.den-print:visible').evaluate_all('els=>els.map(b=>b.dataset.val)')
        t.link('roll');t.cmd('back');t.route('den')
        for refresh in (False,True):
            if refresh:p.reload()
            assert p.input_value('#den-kind')==kind
            assert p.locator('.den-print:visible').evaluate_all('els=>els.map(b=>b.dataset.val)')==last
    p.select_option('#den-kind','all')
    print('八区、',len(WORKS),'件作品、',len(all_keys-WORKS),'件普通纪念物及返回和刷新后筛选页码通过',flush=True)

def check_drawer(t):
    p=t.p
    t.url('u.wind/me')
    assert p.is_visible('#den-find')
    t.cmd('denJump')
    assert p.evaluate("paper.querySelector('.den-print').getBoundingClientRect().bottom<=paper.getBoundingClientRect().bottom")
    before=p.evaluate('[S.tasks.den,S.clips,S.stars,S.ending]')
    t.cmd('denMode','replay')
    t.cmd('denPage',1)
    box=p.locator('#den-find')
    box.fill('纸厂 扫全景')
    icons=p.locator('.den-grid button')
    assert icons.count()==1 and icons.first.get_attribute('data-val')=='cnd'
    for q,key in [('看弹幕','cmb'),('做字幕','sbt'),('好友浇水','nbg'),('短铅笔 弹幕','cmb'),('风来迟 种菜','nbg')]:
        box.fill(q);assert icons.count()==1 and icons.first.get_attribute('data-val')==key,q
    box.fill('晚课纸船')
    assert icons.count()==1 and icons.first.get_attribute('data-val')=='cht'
    box.fill('没有这张<ui>')
    assert p.is_visible('.den-empty') and not icons.count() and not p.locator('ui').count()
    box.press('Escape')
    assert not box.input_value() and icons.count()==8
    box.fill('给同桌 回图')
    box.press('Enter')
    assert p.evaluate('document.activeElement.dataset.val==="cht"')
    p.keyboard.press('Enter');t.route('chtRoom')
    t.cmd('denAgain');t.route('chtRoom')
    t.cmd('denExit');t.route('den')
    assert p.evaluate('document.activeElement.dataset.act==="denRun"&&document.activeElement.dataset.val==="cht"')
    assert box.input_value()=='给同桌 回图' and icons.count()==1
    assert before==p.evaluate('[S.tasks.den,S.clips,S.stars,S.ending]')
    t.cmd('denClear')
    assert not box.input_value()
    t.cmd('denMode','sill')
    box.fill('纸风车')
    assert p.is_visible('[data-act=denPut][data-val=fan]')
    t.cmd('denMode','replay')
    assert not icons.count()
    p.fill('#query','再玩一次');p.press('#query','Enter')
    t.cmd('denList','replay');t.route('den')
    assert p.evaluate('document.activeElement.id==="den-find"')
    assert p.is_visible('[data-act=denRun]')
    assert p.evaluate("paper.querySelector('.den-print').getBoundingClientRect().bottom<=paper.getBoundingClientRect().bottom")
    box.fill('纸厂')
    t.link('roll');t.cmd('back')
    assert box.input_value()=='纸厂'
    p.reload()
    assert not box.input_value() and p.evaluate('S.tasks.den.row')==before[0]['row']
    t.url('nav.qc/atlas')

def check_journal(t, names):
    """按玩家所见逐页翻完，核实同人回信能分辨、各封和信箱原楼一致。"""
    p=t.p
    t.cmd('notebook')
    t.enter('jobMode','more')
    assert p.is_visible('.job-empty')
    t.enter('jobMode','echo')
    seen={}
    owners={r['key']:set(r['replies']) for r in p.evaluate('Q.atlasEntries()') if r['echo']}
    stories=set()
    while True:
        groups=p.locator('.job-row:visible').evaluate_all("""rows=>rows.map(row=>[row.dataset.job,
          [...row.querySelectorAll('.job-reply')].map(b=>{
            const letter=b.closest('.job-letter')
            if(!letter)return [b.dataset.go,b.innerText]
            // 信封上印署名。展开才出现旧帖链接，逐封核对回复原文和去向。
            const id=b.dataset.go,summary=letter.querySelector('summary')
            if(!summary.getClientRects().length || letter.querySelector('p').textContent!==Q.echoInfo(id).message)
              throw Error('回赠署名或正文缺失 '+id)
            letter.open=true
            if(!b.getClientRects().length || !b.innerText.includes(R[id].at.slice(0,4)))
              throw Error('找不到原楼 '+id)
            letter.open=false
            return [id,summary.innerText]
          })])""")
        for story,group in groups:
            assert story not in stories and {dest for dest,_ in group}==owners[story],(story,group)
            stories.add(story)
            assert group and len(set(label for _,label in group))==len(group),group
            for key,label in group:
                assert key not in seen and names[key] in label,(key,label)
                seen[key]=label
        if not p.is_enabled('[data-act=jobPage][data-val="1"]'):break
        t.enter('jobPage',1)
    assert stories==set(owners) and set(seen)==set(names)
    for key,word in [('trnDesk-8','糖罐'),('wthAsk','北窗')]:
        assert word in seen[key]
        p.fill('#jobQuery','一小團藍 '+word)
        assert p.locator('.job-row').count()==1
        t.click('.job-reply[data-go="'+key+'"]')
        assert p.is_visible('#r-'+key)
        t.cmd('back')
        t.cmd('notebook')
    t.cmd('close')
    print('任务本逐页核对',len(seen),'处回信及同人两封信落点通过',flush=True)

def check_reply_search(t):
    p=t.p
    t.url('nav.qc/mailbox');t.cmd('postBox',2)
    for q,target in [('我想做字幕 莲子芯','flyRepeat-8'),('一小團藍 糖罐','trnDesk-8'),
                     ('一小团蓝 北窗','wthAsk'),('路由表 票夾','trnRide-8'),
                     ('一角五 小豁口','trnBox-6'),('向晚 空信封','ponyRoom-1')]:
        p.fill('#post-term',q)
        got=p.locator('.postRow:visible').evaluate_all('els=>els.map(b=>b.dataset.go)')
        assert got==[target],(q,got)
        p.press('#post-term','Enter');p.keyboard.press('Enter')
        t.route(p.evaluate('id=>R[id].page',target))
        assert p.is_visible('#r-'+target)
        t.cmd('back')
        assert p.input_value('#post-term')==q
    t.url('nav.qc/atlas');t.cmd('atlasMode','echo')
    for w,h,n in [(320,675,2),(390,844,2),(1280,720,1.25),(1366,768,1)]:
        p.set_viewport_size({'width':w,'height':h})
        t.cmd('settings',area='#tray ');t.cmd('size',n);t.cmd('close')
        over=p.locator('#paper,.at-stop,.at-letter').evaluate_all("""els=>els.filter(el=>
            el.scrollWidth>el.clientWidth+2).map(el=>[el.className,el.dataset.go,el.scrollWidth-el.clientWidth])""")
        assert not over,(w,h,n,over[:5])
    for q,target in [('一小團藍 糖罐','trnDesk-8'),('一小团蓝 北窗','wthAsk'),('路由表 票夹','trnRide-8')]:
        p.fill('#at-term',q);p.press('#at-term','Enter')
        assert p.locator('.at-letter.at-hit').evaluate_all('els=>els.map(b=>b.dataset.go)')==[target],q
        t.link(target,'.at-actions ')
        assert p.is_visible('#r-'+target)
        t.cmd('back')
        assert p.input_value('#at-term')==q
    print('回信人、旧物件、叫法、同人两封信、窄屏和返回通过',flush=True)


def check_album(t,won):
    if not won:return
    p=t.p
    before=p.evaluate('JSON.stringify(S.tasks.den)')
    t.enter('denAlbum','')
    seen={}
    saved=p.locator('#inside [data-photo-key]')
    for _ in won:
        photo=saved.evaluate("""el=>{
            const c=el.querySelector('canvas'), px=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
            return [el.dataset.photoKey,c.width,c.height,el.dataset.source,new Set(new Uint32Array(px.buffer)).size]
        }""")
        key,w,h,source,colors=photo
        assert key in won and key not in seen and min(w,h)>10,photo
        if key=='pxd':
            assert (w,h)==(24,24)
            palette='00000000 fffdf3ff 31284bff 915442ff ed5968ff ffab3fff ffe284ff e994afff a07ed6ff 4865b4ff 6dc9f4ff a2ecd8ff 398c77ff 96c951ff 916c63ff a2a9c5ff'.split()
            sent=p.evaluate('S.tasks.pxd.sent')
            actual=saved.locator('canvas').evaluate("""el=>Array.from(el.getContext('2d').getImageData(0,0,24,24).data,
                v=>v.toString(16).padStart(2,'0')).join('')""")
            assert actual==''.join(palette[int(i,16)] for i in sent)
        else:
            assert colors>3,photo
        assert source==('work' if key in WORKS else 'stamp'),photo
        seen[key]=(w,h)
        if len(won)>1:t.cmd('denTurn',1)
    assert set(won)==set(seen)
    assert saved.get_attribute('data-photo-key')==next(iter(seen))
    if len(won)>1:
        t.key('#inside [data-act=denTurn][data-val="1"]','ArrowLeft')
        assert saved.get_attribute('data-photo-key')==list(seen)[-1]
        t.key('#inside [data-act=denTurn][data-val="-1"]','Home')
        assert saved.get_attribute('data-photo-key')==next(iter(seen))
    p.keyboard.press('Escape')
    p.locator('#popup[open]').wait_for(state='detached')
    assert before==p.evaluate('JSON.stringify(S.tasks.den)')
    assert t.p.is_visible('[data-act=denAlbum][data-val=""]')
    print('翻全本相册、成品与头像、方向键和关窗',len(won),flush=True)


def saved_photos(t,completed):
    p=t.p
    t.cmd('start',area='#tray ')
    t.click('#drawer [data-w=simplify]')
    t.url('nav.qc/atlas')
    result=p.evaluate("""()=>{
        const old=JSON.stringify(S.tasks),rows=Q.atlasEntries(),done=rows.filter(r=>r.echo);
        const works=[],problems=[];
        for(const row of done){
            const c=QCWorld.tripPicture(row,rows);
            if(!c.width||!c.height)problems.push(row.key);
            if(c.dataset.original){
                if(row.more||row.key!==c.dataset.original)problems.push(row.key);
                works.push(row.key)
            }
        }
        return [done.length,works,problems,JSON.stringify(S.tasks)===old]
    }""")
    n,works,bad,unchanged=result
    assert completed==n and unchanged and not bad,result
    expected=WORKS.intersection(p.evaluate("Q.atlasEntries().filter(r=>r.echo).map(r=>r.key)"))
    assert len(works)==len(expected) and set(works)==expected,(result,expected)
    if n==111:assert set(works)==WORKS,result
    print('旧帖和街坊图已收信的图样',n,'其中重绘本人作品',len(works),flush=True)
    t.cmd('start',area='#tray ');t.click('#drawer [data-w=simplify]')


def verify(combined,full=True):
    # 各路线使用独立浏览器上下文。此处在新的隔离档内通过游戏自己的导入按钮汇总，
    # 再从信箱、街坊图和窗台三个方向交叉核对。
    with game() as p:
        t=Player(p)
        data=json.loads(backup(t));data['desk']['tasks'].update(combined)
        put(p,json.dumps(data).encode());t.cmd('loadOK')
        t.url('nav.qc/mailbox');t.cmd('postBox',2)
        p.reload()
        rows=p.evaluate('Q.atlasEntries()')
        echo={v for r in rows for v in r['replies']}
        if full:
            missing=[r['key'] for r in rows if r['more'] or not r['echo']]
            assert not missing,('缺回话的地方',missing)
            assert len(rows)==111 and len(echo)==266,(len(rows),len(echo))
            if '--keep-combined' in sys.argv:
                export=backup(t)
                restored=json.loads(export)['desk']['tasks']
                assert all(restored.get(k)==v for k,v in combined.items())
                (OUT/'longQA_combined.json').write_bytes(export)
        letters=read_mail(t,rows)
        mailbox=[k for k,_ in letters]
        assert echo==set(mailbox) and len(mailbox)==len(echo),set(mailbox)^echo
        if p.is_visible('#post-term'):
            check_mail_terms(t,rows)
        t.url('nav.qc/atlas');t.cmd('atlasMode','echo')
        won={r['key']:r['play'] for r in rows if r['echo']}
        assert p.locator('.at-stop').count()==len(won)
        labels=read_atlas(t,won)
        names=dict(letters)
        assert {k for k,_ in labels}==echo and len(labels)==len(echo)
        assert all(names[k] in label for k,label in labels),[(k,names[k],label) for k,label in labels if names[k] not in label][:5]
        if full:
            check_journal(t,names)
            check_reply_search(t)
            p.fill('#at-term','短铅笔 弹幕');p.press('#at-term','Enter')
            assert p.is_visible('[data-stop=cmb] [data-go=winBell-2]')
            check_drawer(t);check_shelf_size(t);check_photo_filters(t,rows)
        t.url('u.wind/me')
        check_album(t,won)
        checked=set()
        for i in range((len(won)+10)//8):
            if i:t.cmd('denPage',i)
            photos=p.locator('[data-act=denPut]').evaluate_all('els=>els.map(b=>b.dataset.val)')
            for key in photos:
                if key not in won:continue
                assert key not in checked,key
                checked.add(key)
                t.cmd('denPut',key)
                t.cmd('denAlbum',key)
                assert p.is_visible(f'#inside [data-photo-key="{key}"]')
                t.cmd('close');t.cmd('denReplay',key);t.route(won[key])
                assert p.evaluate('Q.practicing()&&!S.tasks.echo')
                t.cmd('denExit');t.route('den')
                assert p.evaluate('k=>!Q.practicing()&&S.tasks.den.row.includes(k)',key)
        assert checked==set(won),set(won)^checked
        snapshot=json.loads(backup(t))
        assert all(snapshot['desk']['tasks'].get(k)==v for k,v in combined.items())
        saved_photos(t,len(won))
        t.url('nav.qc/correction');t.cmd('guestSearch');t.url('nav.qc/mailbox')
        assert not p.locator('.postRow,.post-sort').count()
        assert p.evaluate('ids=>ids.every(id=>!Q.echoInfo(id)&&!Q.echoWords(id).length)',mailbox)
        t.url('u.wind/me');assert not p.locator('[data-act=denReplay],.den-print,[data-act=denRun],[data-act=denAlbum],[data-photo-key],#den-find').count()
        if full or '--check-text' in sys.argv:
            t.cmd('exitGuest')
            check_text(p)
        print('合档回访通过',len(won),'份纪念照',len(echo),'处回话',len(checked),'处临时重玩',flush=True)


if __name__=='__main__':
    requested=set(sys.argv[1:]) - {'--check-text','--keep-combined'}
    assert requested<={fn.__name__ for fn in cases}
    tasks={}
    with browser_pool():
        for fn in cases:
            if requested and fn.__name__ not in requested:continue
            tasks.update(collect(fn))
            print(fn.__name__,'passed',flush=True)
        verify(tasks,full=not requested)
