"""调查首屏实测。--scan 从同一份新档逐张渲染当时开放的网页，同时检查横向溢出与原始楼层。"""
import sys
from play import game, browser_pool, Player


def ready(p, size=1):
    p.set_default_timeout(5500)
    p.evaluate("""size=>{
        QCWorld.web('photo')
        S.shot=true; S.side='R'; S.clues.path=true; S.size=size; S.quiet=true
        Object.assign(S.river.flags,{returnedPhoto:true,pc:true,free:true})
        render()
    }""",size)


def expect_fit(p):
    assert p.evaluate("paper.clientWidth>0&&paper.scrollWidth<=paper.clientWidth+1"),p.evaluate("here().id")


def search(p):
    for term in ['后窗','黄雨衣','北栈 十六号','失踪','凳子','北浅','散场']:
        p.evaluate("q=>searchFor(q)",term)
        summaries=p.locator('.hit > .hit-link > span').all_text_contents()
        assert summaries and all(0<len(s.strip())<=38 for s in summaries), (term,summaries)
        assert p.locator('.hit > .hit-link time[datetime]').count()==len(summaries)
        assert p.locator('.hit > .hit-link mark').count()>0,term
        assert not p.is_visible('#filter [name=author]')
        assert not p.evaluate('S.story.sawFullTitle')
        if term=='失踪':
            assert '疑似失踪' in summaries[0] and '姑娘失踪' in summaries[1]
            p.locator('.hit > .hit-link').first.press('Enter')
            Player(p).route('source')
            Player(p).cmd('back')
            assert p.evaluate("document.activeElement.dataset.findId==='source'")
        if term=='散场':
            assert p.is_visible('[data-find-query="散场 启事"]') or '启事' in p.evaluate("S.story.findWords||[]")
        expect_fit(p)
    p.locator('summary:has-text("筛选与合并")').press('Enter')
    p.select_option('#filter [name=site]','dv')
    p.click('#filter .primary')
    assert p.is_visible('#filter [name=site]') and p.input_value('#filter [name=site]')=='dv'
    expect_fit(p)


def dispatch(p):
    t=Player(p)
    p.evaluate("go('reprint')")
    assert p.is_visible('#r-reprint .proof-source [data-go=source].primary')
    t.link('source','.proof-source ')
    assert p.inner_text('#r-source .proof-source').count('图注')==1
    assert p.is_visible('#r-source .proof-source [data-go=copies].primary')
    t.cmd('back')
    assert p.is_visible('#r-reprint .proof-source [data-go=copies].primary')
    assert not p.is_visible('#r-reprint .proof-source [data-go=source].primary')
    assert p.is_visible('#r-reprint .proof-source [data-go=source]')
    expect_fit(p)


def first_post(p):
    t=Player(p)
    p.keyboard.press('Tab')
    p.evaluate("go('seek')")
    assert p.evaluate("""()=>{
        const head=document.activeElement,style=getComputedStyle(head);
        return head.matches('#r-seek h1:focus-visible')&&style.boxShadow!=='none'
          &&parseFloat(style.outlineWidth)===0
    }"""), '页面标题应保留键盘落点，用短边线与可按控件的四面焦点框区分'
    p.keyboard.press('Tab')
    assert p.evaluate("document.activeElement.matches('button:focus-visible')&&parseFloat(getComputedStyle(document.activeElement).outlineWidth)>0")
    assert '迁站旧档' in p.inner_text('#r-seek h1')
    assert '北栈，十六号傍晚，烦请本人联系。' in p.inner_text('#r-seek > .quote-text')
    assert p.is_visible('.archive-voice [data-act=only].primary')
    assert not p.is_visible('#r-seek-4')
    t.key('.qr-thread .qr-full','Enter')
    assert p.is_visible('#r-seek-4') and p.is_visible('#r-renew-2023')
    t.key('.qr-thread .qr-full','Space')
    assert not p.is_visible('#r-seek-4')
    t.cmd('only')
    assert p.locator('.qr-years summary').count()==15
    expect_fit(p)
    t.cmd('only')
    assert p.is_visible('#r-seek-4 [data-go=photo-6]')
    p.evaluate("go('seek-4',{anchor:'seek-4',all:true})")
    assert p.is_visible('#r-seek-4.located')
    expect_fit(p)


def documents(p):
    t=Player(p)
    p.evaluate("go('claim')")
    assert 'L62 里抱凳子的是我' in p.inner_text('#r-claim-1 > .quote-text')
    assert p.is_visible('#r-claim-1 [data-act=member]')
    assert p.locator('#paper [data-go=l62]:visible').count()==1
    assert not p.is_visible('#r-claim > .quote-text')
    t.key('#r-claim .rvBehind summary','Enter')
    assert 'L59 到 L63' in p.inner_text('#r-claim')
    expect_fit(p)
    p.evaluate("go('errata')")
    assert p.is_visible('#r-errata [data-act=member]') and p.is_visible('#r-errata .rack [data-go=relay]')
    assert not p.is_visible('#r-errata [data-go=source]')
    t.key('#r-errata .rvBehind summary','Enter')
    assert p.is_visible('#r-errata [data-go=source]')
    expect_fit(p)
    p.evaluate("go('claim',{anchor:'claim',hits:['搁玻璃底下']})")
    assert p.is_visible('#r-claim mark')
    p.evaluate("S.river.flags.fullWeb=true;go('claim')")
    assert p.is_visible('#r-claim > .quote-text')
    assert p.locator('#paper [data-go=l62]:visible').count()==2
    expect_fit(p)


def suitcase(p):
    t=Player(p)
    p.evaluate("go('movCase')")
    assert p.evaluate("""()=>{
       const y=selector=>paper.querySelector(selector).getBoundingClientRect().top
       return y('.movPack')<y('.movLabels')&&y('.movHint')<y('.movPack')
    }""")
    assert '左上格' in p.inner_text('.movHint') and '小圆镜' not in p.inner_text('.movHint')
    assert '点一件行李' not in p.inner_text('.movWork')
    assert p.locator('.movSlip').count()==2
    t.enter('movPick',0)
    t.enter('movCell',0)
    assert p.evaluate('S.tasks.mov.boxes[0][0]===0')
    t.cmd('movGo')
    assert '调羹' in p.inner_text('.movHint')
    assert p.evaluate("document.activeElement.dataset.act==='movTag'")
    t.enter('movTag',0)
    t.enter('movTag',3)
    assert p.locator('.movSlip .movFiled').count()==2
    p.reload()
    t.route('movCase')
    assert p.locator('.movSlip .movFiled').count()==2
    assert '4 / 12' in p.inner_text('.movHead')
    expect_fit(p)


def album(p):
    t=Player(p)
    p.evaluate("go('reudesk')")
    assert p.locator('.reuDesk [data-act=reupreview]').count()==1
    assert not p.is_visible('[data-act=reupreview].primary')
    assert p.locator('.reuCard details').count()==5
    t.key('.reuCard details summary','Enter')
    assert '最小的那个' in p.inner_text('.reuCard details[open]')
    t.enter('reupick',0)
    assert '最小的那个' in p.inner_text('.reuCard details[open]')
    # 在浏览器送达原生 toggle 前取放卡片，不应折回或重新翻开上一张。
    for opened in (False, True):
        p.evaluate("""()=>{
            paper.querySelector('.reuCard details summary').click()
            paper.querySelector('[data-act="reupick"][data-val="1"]').click()
        }""")
        assert p.locator('.reuCard details').first.evaluate('el=>el.open') == opened
    t.enter('reupick',1)
    t.enter('reupick',2)
    assert p.is_visible('[data-act=reupreview].primary')
    t.cmd('reupreview')
    assert '最小的那个' in p.inner_text('.reuStrip')
    t.cmd('reupost')
    t.route('reuwall')
    t.link('reudesk')
    assert '上墙' in p.inner_text('.reuHeadline')
    expect_fit(p)


def front_desk(p):
    t=Player(p)
    p.evaluate("go('release')")
    assert p.locator('.ed-wait button:visible').count()==1
    assert p.is_visible('.ed-wait [data-go=seek].primary')
    assert not p.is_visible('#r-release [data-go=terms]')
    assert not p.is_visible('#r-release [data-go=deck]')
    assert not p.locator('[data-act=seal]').count()
    t.key('#r-release .rvBehind summary','Enter')
    assert p.is_visible('#r-release [data-go=terms]') and p.is_visible('#r-release [data-go=deck]')
    expect_fit(p)
    t.link('seek','.ed-wait ')
    t.route('seek')
    t.cmd('back')
    assert p.is_visible('.ed-wait [data-go=copies].primary')
    t.link('copies','.ed-wait ')
    t.route('copies')
    assert not p.evaluate('S.clues.fold||S.story.caption||S.clues.cut')
    p.evaluate("S.river.flags.fullWeb=true;go('release')")
    assert p.locator('.ed-wait [data-go]:visible').count()>5


def sources(p):
    t=Player(p)
    p.evaluate("go('source')")
    assert p.is_visible('#r-source .proof-source [data-go=reprint].primary')
    assert p.is_visible('#r-source .proof-source [data-go=seek]')
    t.link('reprint','.proof-source ')
    assert p.is_visible('#r-reprint .proof-source [data-go=copies].primary')
    assert not p.is_visible('#r-reprint-1')
    t.key('#paper .qr-talk summary','Enter')
    assert p.is_visible('#r-reprint-1')
    p.evaluate("go('reprint-1')")
    assert p.is_visible('#r-reprint-1.located')
    p.evaluate("go('l62')")
    assert p.is_visible('.opt-photo .quote-text')
    assert '黑边' in p.inner_text('.opt-photo .quote-text')
    assert not p.is_visible('#r-l62 .by')
    if p.viewport_size['width']>=1280:
        assert p.evaluate("""()=>{
            const r=paper.querySelector('.opt-original').getBoundingClientRect(),v=paper.getBoundingClientRect();
            return r.top>=v.top&&r.bottom<=v.bottom+1&&r.width>=320;
        }""")
    t.cmd('optFlip')
    assert p.locator('.opt-doc').get_attribute('data-face')=='back'
    assert p.is_visible('.opt-photo .quote-text')
    t.key('#r-l62 .rvBehind summary','Enter')
    assert p.is_visible('#r-l62 .by')
    expect_fit(p)


def opening_position(p):
    for height in (640,675,680,719,768):
        p.set_viewport_size({'width':320,'height':height})
        p.evaluate("go('nctEdit')")
        p.wait_for_function("paper.querySelector('#r-nctEdit .nctDesk')")
        assert p.evaluate("""()=>{
            const view=paper.getBoundingClientRect(),r=paper.querySelector('.at-skip')?.getBoundingClientRect();
            const first=paper.querySelector('.nctDesk [data-act^=nct]').getBoundingClientRect();
            return (!r||r.top>=view.top-1||r.bottom<=view.top+1)&&first.bottom<=view.bottom+1&&first.top>=view.top-1;
        }"""),height
        expect_fit(p)


def samples():
    if '--case' not in sys.argv or 'opening_position' in sys.argv:
        with game(320,675,is_mobile=True,has_touch=True,story=True,reduced_motion='reduce') as p:
            ready(p,2)
            opening_position(p)
            print('320, 跳转条与拟音台首格 OK',flush=True)
    for w,h,size in [(1366,768,1),(390,844,2)]:
        for fn in [search,dispatch,first_post,documents,suitcase,album,front_desk,sources]:
            if '--case' in sys.argv and fn.__name__ not in sys.argv:
                continue
            with game(w,h,story=True,reduced_motion='reduce') as p:
                ready(p,size)
                fn(p)
                print(w, size, fn.__name__, 'OK',flush=True)


def measure_all(p):
    p.evaluate("""()=>{QCWorld.web('photo');S.shot=true;S.side='R';S.clues.path=true;S.river.flags.returnedPhoto=true;S.quiet=true;S.river.flags.pc=true;window.ref=JSON.stringify(S)}""")
    ids=p.evaluate("Object.values(P).filter(pageAllowed).map(x=>x.id)")
    data={}
    for offset in range(0,len(ids),18):
        data.update(p.evaluate(r'''async ids=>{
 let rows={};
 const inspect=()=>{
 const actions='button,a[href],summary,input,select,textarea,[role="button"],[tabindex="0"]';
 const view=paper.getBoundingClientRect();
 const visible=r=>r.width>0&&r.height>0&&(r.top+r.bottom)/2>=view.top&&(r.top+r.bottom)/2<view.bottom&&(r.left+r.right)/2>=view.left&&(r.left+r.right)/2<view.right;
 const plain=s=>s.replace(/\s/g,'').length;
 const range=new Range(),nodes=document.createTreeWalker(paper,NodeFilter.SHOW_TEXT);
 let node,chars=0,acts=0,words=0,pri=[],sec=0;
 while(node=nodes.nextNode()){
   const el=node.parentElement,txt=node.textContent;
   if(!txt.trim()||el.closest('script,style,canvas,[aria-hidden=true],.sr-only,template,option')||el.closest('details:not([open]) > :not(summary)')||el.matches('details:not([open])')||!el.checkVisibility({visibilityProperty:true}))continue;
   range.selectNodeContents(node);
   const rects=[...range.getClientRects()],r=range.getBoundingClientRect();
   if(!r.height || r.top>view.bottom || r.bottom<view.top)continue;
   let count=plain(txt);
   if(!rects.every(visible)){
    count=0;
    for(let i=0; i<txt.length; i++){
     if(!txt[i].trim())continue;
     range.setStart(node,i);range.setEnd(node,i+1);
     if(visible(range.getBoundingClientRect()))count++;
    }
   }
   if(!count)continue;
   if(el.closest(actions))words+=count;
   else chars+=count;
 }
 for (const el of paper.querySelectorAll(actions)){
   const r=el.getBoundingClientRect();if(el.disabled||!visible(r))continue;
   const center=document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2);
   if(!el.contains(center))continue;
   const label=(el.getAttribute('aria-label')||el.innerText||el.title||el.name||'').trim();
   if(el.closest('.by,.site-mast,.threadEnd,.home-strip,.added-links,.qr-more,.at-tail'))sec++;
   if(el.matches('.primary,.rise'))pri.push(label);
   acts++;
 }
 return {chars,words,total:chars+words,acts,sec,pri,dx:paper.scrollWidth-paper.clientWidth,height:paper.scrollHeight}
};
 for(const id of ids){
   if(dlg.open)shut(); S=JSON.parse(window.ref);
   S.tabs=[freshTab(id)]; S.active=0;
   render(true);
   const {total,words,chars,acts,dx,height,pri}=inspect();
   rows[id]={total,words,chars,acts,dx,height,pri,site:P[id].site,title:P[id].title,n:paper.querySelectorAll('[data-record]').length};
 }
 return rows
}''',ids[offset:offset+18]))
    return data

if __name__=='__main__':
    with browser_pool():
        samples()
        if '--scan' in sys.argv:
            with game(story=True,reduced_motion='reduce') as page:
                report=measure_all(page)
                bad=[key for key,x in report.items() if len(x['pri'])>1 or x['dx']>1 or not x['n'] or not x['total']]
                assert not bad and len(report)>=1142,(len(report),bad)
                for field in ['total','acts']:
                    values=sorted(row[field] for row in report.values())
                    print(len(values),field,'P50/P95/max',values[len(values)//2],values[int(.95*(len(values)-1))],values[-1])
