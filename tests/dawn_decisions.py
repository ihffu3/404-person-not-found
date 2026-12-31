"""发稿台上的理由、两封旧信、四种回访、访客边界。只看可操作的正式页。"""
from play import game, Player, browser_pool
from refit_ending import old_copy, public_text, BRANCHES
from pathlib import Path
import sys


def public_archive(p, tag):
    """四条线收齐晨信后，再查所有可以用游客身份打开的原帖及折叠层。"""
    ids=p.evaluate("""()=>{
        window.guestBaseline=JSON.stringify(S)
        return Object.values(P).filter(pageAllowed).map(r=>r.id)
    }""")
    assert p.evaluate("S.guest && S.tasks.dawn===S.ending") and len(ids)>1100
    issues=[]
    for i in range(0,len(ids),16):
        issues.extend(p.evaluate("""keys=>{
          const errors=[];
          const privateContent='.rvClipButton,.rvMemos,.rvComposing,.ed-line-card,.ed-claim,'+
              '.ed-receipt,.ed-private,.ed-claim-fold,.rvReturnVisit,[data-act=edCall],[data-w=endShelves]';
          const phrases=['七秒整','到件通知已送达','取件日　____','00:49–00:56','随信便条','原来我应了',
              '我一直记得我没理她','到手，想听再听','我的纸夹','只寄给我','我还想当面','先替我收着也行',
              '仅校对席能看见','试印的「穿」','取件联','七秒装袋'];
          for(const id of keys){
            if(dlg.open)shut();
            S=JSON.parse(window.guestBaseline);
            S.tabs=[freshTab(id)]; S.active=0;
            render(true);
            const all=paper.textContent+' '+[...paper.querySelectorAll('[aria-label],[alt],[title]')]
                 .map(t=>t.getAttribute('aria-label')||t.alt||t.title).join(' ');
            const errorsHere=phrases.filter(w=>all.includes(w));
            if(paper.scrollWidth>paper.clientWidth+1)errorsHere.push('横溢');
            if(!S.guest||paper.dataset.page!==id||!paper.innerText.trim()||
                !paper.querySelector('[data-record]'))errorsHere.push('无法打开');
            if(paper.querySelector(privateContent))errorsHere.push('私件');
            for(const el of paper.querySelectorAll('[data-go]')){
                const k=el.dataset.go;
                if(R[k]&&(!pageAllowed(R[k])||!pageAllowed(P[R[k].page]))&&
                    el.getClientRects().length&&!el.disabled)errorsHere.push('越界入口 '+k)
            }
            if(errorsHere.length)errors.push([id,errorsHere])
          }
          return errors
        }""",ids[i:i+16]))
    p.evaluate("()=>{S=JSON.parse(window.guestBaseline); delete window.guestBaseline;render(true)}")
    assert not issues,(tag,len(issues),issues[:12])
    print(tag,'游客检查',len(ids),flush=True)


def go(p, tag, *, classic=False, width=1366, size=1, proof=False, output=None, archive=False):
    t=Player(p)
    p.set_default_timeout(6200)
    old_copy(t,classic)
    p.evaluate("size=>{S.size=size;refresh()}",size)
    def snap(key):
        area='#popup' if p.is_visible('#popup') else '#paper'
        assert p.eval_on_selector(area,'el=>el.scrollWidth<=el.clientWidth+1'),(tag,key)
        if output:
            p.screenshot(path=Path(output)/f'{tag}-{key}-{width}.png')
    assert p.locator('.rvStrip[aria-pressed=false]').count()==4
    if width<=390 and size==2:
        assert p.eval_on_selector('.rvLeaf .rvStrip strong', """el=>{
            const port=paper.getBoundingClientRect()
            return el.getBoundingClientRect().bottom<=port.bottom
        }"""), '双倍字第一屏要看得见第一张纸条标题'
    assert not p.locator('.ed-claim-fold,[data-act=edCall]').count()
    assert p.evaluate("""['spread','assess','caption','proof'].every(key=>{
        const task=Q.directTask({key,note:''})
        return task.chapter==='核对旧稿'&&!/公开更正|勘误还缺/.test(task.note)
    })"""),'核稿任务不预设结局'
    # 没有向晚这封信的旧档不能凭空生成。正常收信后，从报纸一侧可以查来电。
    call='.rvLeaf:first-child [data-act=mail][data-val=checked]'
    assert not p.locator(call).count()
    p.evaluate("S.mail.unshift('checked');stampMail('checked');refresh()")
    assert p.is_visible(call) and '未读' in p.inner_text(call)
    t.key(call,'Enter')
    assert '在哪儿能见着她' in p.inner_text('#inside')
    t.enter('close')
    assert p.is_visible(call) and '未读' not in p.inner_text(call)
    assert p.evaluate("S.read.includes('checked')&&checkState(S)")
    t.enter('mail','return')
    t.key('#inside .ed-claim-fold summary','Enter')
    prior=p.inner_text('#inside .ed-claim-fold blockquote')
    assert '拍长椅' in prior and '当面' in prior and '谢谢' in prior
    assert '2024' not in p.inner_text('#inside') and '续挂' not in prior
    t.enter('close')
    assert not p.evaluate('S.story.public||S.story.envelope')
    t.enter('public',tag[0]);t.enter('envelope',tag[1])
    assert ('版号' if tag[0]=='c' else '新报不再引路，旧网摘仍在') in p.inner_text('.rvLayoutActions')
    assert ('到手' if tag[1]=='s' else '通知') in p.inner_text('.rvLayoutActions')
    snap('desk')
    t.enter('edSample');public_text(p.inner_text('#inside'),tag);snap('sample')
    t.enter('close');t.enter('preview')
    assert p.locator('.ed-cost').count()==2
    if tag[0]=='x':
        assert '急雨' in p.locator('.ed-cost').first.inner_text() and '旧剪报' in p.locator('.ed-cost').first.inner_text()
        assert 'B4-' not in p.inner_text('.publicSample') and '北栈' not in p.inner_text('.publicSample')
    assert prior not in p.inner_text('#inside')
    public_text(p.inner_text('.publicSample'),tag)
    snap('seal')
    if proof:return
    t.enter('seal')
    if not classic:t.world('leaveFilm')
    t.route('correction')
    snap('receipt')
    assert p.eval_on_selector('.dawn-envelope [data-act=mail]',"""el=>{
        const r=el.getBoundingClientRect(),port=paper.getBoundingClientRect()
        return r.top>=port.top-1&&r.bottom<=port.bottom+1
    }"""),'片尾后拆回执按钮应该直接可见'
    assert ('拆阅' in p.inner_text('.ed-receipt'))==(tag[1]=='h')
    if tag[1]=='s':assert '回看交班当晚' in p.inner_text('.dawn-envelope')
    assert not p.locator('[data-act=edCall]').count()
    t.cmd('mail',tag,area='#paper ')
    if tag[1]=='h':
        assert '取件日　____' in p.inner_text('.ed-claim')
        assert '拆阅' in p.inner_text('.ed-claim')
        if tag=='ch':
            t.key('.ed-claim-fold summary','Enter')
            assert p.inner_text('.ed-claim-fold blockquote')==prior
            assert '2023' in p.inner_text('.ed-claim-fold')
            assert '口信已留' in p.inner_text('.ed-claim-fold')
            assert '已领' not in p.inner_text('.ed-claim-fold')
            assert p.is_visible('.ed-claim-fold [data-go=seek]')
            snap('note')
            t.click('.ed-claim-fold [data-go=seek]')
            assert '还找' in p.inner_text('#r-seek-end') and p.evaluate('here().lastReply')
            assert p.eval_on_selector('#r-seek-end','el=>el.getBoundingClientRect().bottom<=paper.getBoundingClientRect().bottom+1')
            t.cmd('back');t.route('correction')
        else:t.enter('close')
    else:
        assert not p.locator('#inside .ed-claim-fold').count()
        t.enter('close')
    t.enter('dawnRead')
    t.enter('edOpen')
    for a in BRANCHES[tag][3]:t.enter('edWork',a)
    before=p.evaluate('JSON.stringify(S.tasks.edition)')
    t.click('.ed-reader [data-act=edCall]')
    assert p.locator('.ed-line-card').get_attribute('data-ed-line')==tag
    assert p.is_visible('.ed-line-card canvas')
    assert not p.is_visible('.ed-line-card [data-go]')
    snap('call')
    t.enter('edAnswer')
    assert p.is_visible('.ed-line-card [data-go]')
    assert '毛豆' not in p.inner_text('#inside') and '七秒' not in p.inner_text('#inside')
    assert ('版号' if tag[0]=='c' else '专题') in p.inner_text('.ed-line-card')
    snap('answer')
    t.enter('close')
    assert p.evaluate('JSON.stringify(S.tasks.edition)')==before
    assert p.evaluate('checkState(S)')
    t.enter('guestSearch')
    if archive:public_archive(p,tag)
    t.url('nav.qc/correction')
    public_text(p.inner_text('.ed-reader'),tag)
    assert not p.locator('.ed-claim-fold,.ed-line-card,[data-act=edCall],[data-w=endShelves]').count()
    assert not p.evaluate("Q.find('当面跟她',{allowed:pageAllowed}).length")
    snap('guest')
    if tag[0]=='c':
        t.url('bbs.qc/lost/3716')
        t.route('seek')
        end='.archive-correction [data-go=seek]'
        assert ('已结帖' if tag=='cs' else '2024 续挂') in p.inner_text(end)
        t.key(end,'Enter')
        assert p.is_visible('#r-seek-end') and p.evaluate('S.guest&&here().lastReply')
        assert p.eval_on_selector('#r-seek-end','el=>el.getBoundingClientRect().bottom<=paper.getBoundingClientRect().bottom+1')
        assert ('谢谢大家' in p.inner_text('#r-seek-end'))==(tag=='cs')
    if tag[0]=='x':
        t.find('江上天气')
        t.route('correction')
        assert p.is_visible('.weather-column')
        t.link('press','.ed-reader ')
        assert not p.locator('#paper [data-go=topic]').count()
        menu=p.locator('.site-mast .qr-menu')
        if menu.count() and not menu.evaluate('el=>el.open'):
            menu.locator('summary').press('Enter')
        t.link('correction','.site-mast ')
        assert p.is_visible('.weather-column') and p.evaluate('S.guest')
    t.enter('exitGuest')
    t.url('nav.qc/correction')
    assert p.is_visible('.ed-reader [data-act=edCall]')
    if not classic:
        assert p.is_visible('.rvReturnVisit [data-w=endShelves]')
        t.world('endShelves')
        assert p.evaluate("S.river.scene==='room'&&checkState(S)")
        assert p.is_visible('#rvPanel') and '五格陈列架' in p.inner_text('#rvPanel')
    print('PASS',tag,width,size,classic,flush=True)


def run(cases,archive=False):
    with browser_pool():
        for tag,w,h,s,c in cases:
            with game(w,h,reduced_motion='reduce') as p:
                go(p,tag,classic=c,width=w,size=s,archive=archive)


if __name__=='__main__':
    if '--guest-all' in sys.argv:
        run([('cs',390,844,1,False),('ch',1280,720,2,False),
             ('xs',1366,768,1,False),('xh',320,675,2,False)],archive=True)
    else:
        run([(k,1366,768,1,False) for k in BRANCHES]+[('ch',320,675,2,False),('xs',390,844,2,True)])
