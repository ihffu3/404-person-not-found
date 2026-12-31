"""第三幕的纸面和校样。用 play.game 的隔离离线 Edge，不读取玩家的浏览器配置。"""
import sys
from play import Player, browser_pool, game


def visit(t, page):
    t.p.evaluate('key=>go(key)', page)
    t.route(page)


def fit(p, container):
    bad = p.locator(container).evaluate("""root=>[root,...root.querySelectorAll(
      'button, .proof-scrap, .proof-pair, .proof-folder, .rvLetterStrip, .rvSort, .rvPressed, .rvStub'
    )].filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+2).map(el=>[
      el.className,el.innerText.slice(0,20),el.clientWidth,el.scrollWidth])""")
    assert not bad, bad


def cuttings(t):
    p = t.p
    visit(t,'copies')
    for target in ('source','reprint'):
        assert p.locator(f'.proof-desk [data-go="{target}"]:visible').count()==1, '报头之外还在重复给出查原刊入口'
    assert not p.inner_text('#proofMatch')
    assert not p.locator('.scrap-word,.scrap-number').count()
    t.enter('readCutting','source')
    t.cmd('close')
    t.enter('typo','source')
    assert '北浅' in p.inner_text('#proofMatch')
    assert not t.active('fold') and not p.is_visible('[data-act=fold]')
    for key in ('source', 'reprint', 'copies'):
        visit(t, key)
        fit(p, '#paper')
    assert p.locator('.proof-spread [data-act=ringSource]').all_text_contents() == ['B4-0816-07']*2
    assert p.locator('.proof-scrap').count() == 3
    t.enter('fold')
    assert p.is_visible('.proof-words') and not p.is_visible('.inq-deck')
    fit(p, '#inside')
    pair = p.locator('.proof-pair')
    assert pair.locator('header time').all_inner_texts() == ['06:30','08:25']
    assert not pair.locator('footer').inner_text(), '同一操作重复提示'
    assert p.locator('.proof-push').count() == 1
    # 取两份实物上“姑娘”的字心。允许窄屏分行，但相同的句子不得错列。
    anchors = pair.locator(':scope > div').evaluate_all("""lines=>lines.map(line=>{
      const it=document.createTreeWalker(line,NodeFilter.SHOW_TEXT),r=new Range();
      let n;
      while(n=it.nextNode()){
        const i=n.data.indexOf('姑');
        if(i<0)continue;
        r.setStart(n,i);r.setEnd(n,i+1);
        const rect=r.getBoundingClientRect();
        return [rect.x,Math.round((rect.y-line.getBoundingClientRect().y)/parseFloat(getComputedStyle(line).lineHeight))]
      }
    })""")
    assert len(anchors)==2 and all(anchors) and all(abs(a-b)<1 for a,b in zip(*anchors)), anchors
    t.enter('inqSlide')
    fit(p, '#inside')
    assert '待归档' not in p.inner_text('.proof-tabs')
    for item in ['0:reprint','1:source','2:other']:
        t.enter('inqSort',item)
    t.enter('inqCheck')
    assert not t.active('fold') and '中间' in p.inner_text('#inqFeedback')
    assert p.is_visible('.inq-sort [data-go=source]')
    assert '按编号查原刊' in p.inner_text('.inq-sort [data-go=source]')
    t.enter('inqSort','1:unknown')
    t.enter('inqCheck')
    assert t.active('fold')
    assert '上一手不详' in p.inner_text('.proof-sorted')
    assert p.locator('.proof-edges [data-go]').count()==10
    assert p.is_visible('#r-copies > .quote-text')
    assert p.locator('.proof-sorted [data-go=topic]').bounding_box()['y'] < p.locator('.proof-edges').bounding_box()['y']
    fit(p, '#paper')
    index=p.locator('details.proof-edges:not([open]) > summary')
    if index.count():index.press('Enter')
    assert p.locator('.proof-edges [data-go]:visible').count()==10
    t.link('copies-2','.proof-edges ')
    assert p.is_visible('#r-copies-2')


def caption(t):
    p = t.p
    p.evaluate('Object.assign(S.clues,{path:true,fold:true});S.river.flags.returnedPhoto=true')
    for key in ('source', 'reprint', 'seek', 'topic'):
        visit(t, key)
    t.enter('absence')
    fit(p, '#paper')
    for key in ('seek','source','reprint','offline','ledger','photo'):
        assert p.locator(f'.redline [data-go="{key}"]').count()==1, '重复的凭据入口 '+key
    assert '19:55' in p.inner_text('.proof-review') and '入栏' in p.inner_text('.proof-review')
    assert p.locator('.redline [data-act=strike]').count()==6
    t.proofread(True)
    assert '尚未取得刊登许可' in p.inner_text('.proof-preview')
    assert not p.locator('.proof-copy [data-act=strike],.proof-copy [data-act=checkCopy]').count()
    t.enter('caption','edit')
    t.route('correction')
    assert all(s not in p.inner_text('#paper') for s in ['校对席旁注','一位穿黄雨衣','尚未取得刊登许可'])
    visit(t, 'topic')
    assert not p.is_visible('.proof-copy .pencil-line'), '已处理的清样应归入留底'
    assert p.is_visible('.proof-preview [data-act=revoke]')
    t.key('.proof-copy details:has(.pencil-line) > summary','Enter')
    assert p.locator('.pencil-line s:visible').count()==3
    assert p.is_visible('.proof-copy [data-go=seek]')
    fit(p, '#paper')
    t.link('source','.proof-copy ')
    t.enter('back')
    assert p.is_visible('.proof-copy .pencil-line'), '从原刊回来应继续看到刚才展开的留底'
    t.enter('revoke')
    t.enter('caption','wait')
    assert '暂缓' in p.inner_text('#paper')


def titles(t):
    p = t.p
    for key, stamp in [('print','15:40'),('sub','08:37')]:
        visit(t, key)
        dates = p.locator('.rvStub time').all_inner_texts()
        assert len(dates)==2 and '08:36' in dates[0] and stamp in dates[1], dates
        assert '找拍黄雨衣的姑娘' not in p.inner_text('#paper')
        fit(p, '#paper')
    t.link('seek','.proof-attachment ')
    t.enter('back')
    t.enter('original','sub')
    assert '寄出' in p.inner_text('.inq-card[data-val=sub]')
    assert '首发' in p.inner_text('.inq-card[data-val=seek]')
    assert '找拍黄雨衣的姑娘' not in p.inner_text('#inside')
    t.evidence('sub','seek')
    assert t.active('sub') and not p.evaluate('Q.titleTimelineDone()')
    fit(p, '#inside')
    t.enter('inqSkipTime')
    assert not p.evaluate('Q.titleTimelineDone()')
    t.route('proof')
    visit(t,'migrate')
    visit(t,'seek')
    assert p.inner_text('.archive-mark')=='题名有异' and not p.evaluate('S.story.sawTransfer')
    assert not p.locator('.archive-correction').count()
    visit(t,'proof')
    t.enter('titleTimeline')
    for key in ('sub','source','reprint','seek'):
        t.enter('inqOrder',key)
    t.enter('inqCheck')
    assert p.evaluate('Q.titleTimelineDone() && !S.clues.proof')
    t.route('proof')
    visit(t,'seek')
    assert p.inner_text('.archive-mark')=='2017 迁站借题'
    assert '找拍黄雨衣的姑娘' not in p.inner_text('#r-seek')


def alignment(p, index):
    rows = p.locator('.rvLetterStrip').evaluate_all("""els=>els.map(row=>
      [...row.children].filter(c=>c.textContent.trim()).map(c=>{
        const r=c.getBoundingClientRect();
        return [c.textContent,Math.round(r.x+r.width/2),Math.round(r.y-row.getBoundingClientRect().y)]
      }))""")
    before, after = rows
    assert len(before)==7 and len(after)==8, rows
    assert before==after[:index]+after[index+1:], ('上下排同一个字应在同一列', rows)


def lead(t):
    p = t.p
    p.evaluate('S.clues.print=true')
    visit(t,'proof')
    assert '找拍黄雨衣的姑娘' not in p.inner_text('#paper')
    assert all(s in p.inner_text('.rvType') for s in ['00:12','向晚','00:41','值班编辑'])
    t.key('[data-w="slug:0"]','Enter')
    for index in (0,3,7,1):
        t.key(f'[data-w="gap:{index}"]','Enter')
        alignment(p,index)
        fit(p,'#paper')
    assert '找穿黄雨衣的姑娘' in p.inner_text('.rvImprint')
    t.key('[data-w=impress]','Enter')
    assert not t.active('proof') and not p.evaluate("QCWorld.has('leadType')")
    t.key('[data-w="slug:1"]','Enter')
    p.reload()
    t.key('[data-w=impress]','Enter')
    assert t.active('proof')
    alignment(p,1)
    assert '镜头后面的人' in p.inner_text('.rvStamped')
    assert not p.locator('.rvType :is(.rvSlug,.rvGap,[data-w=impress])').count()
    assert '穿' not in p.inner_text('.rvType')
    assert p.is_visible('.rvType [data-go=print]') and p.is_visible('.rvType [data-go=source]')
    fit(p,'#paper')
    t.link('print','.rvType ')
    assert not p.locator('.proof-attachment .primary[data-go=proof]').count()
    assert p.is_visible('.proof-attachment [data-go=proof]')
    assert p.evaluate('checkState(S)')


if __name__=='__main__':
    cases = [cuttings,caption,titles,lead]
    with browser_pool():
        for case in cases:
            if len(sys.argv)>1 and case.__name__ not in sys.argv:continue
            for w,h,size in [(1366,768,1),(1280,720,2),(390,844,1),(390,844,2),(320,675,2)]:
                with game(w,h,has_touch=w<500,is_mobile=w<500) as p:
                    p.evaluate("""scale=>{
                      S.river.flags.fullWeb=false;S.quiet=true;S.size=scale;
                      QCWorld.web('photo')
                    }""",size)
                    case(Player(p))
                    print('PASS',case.__name__,w,h,size,flush=True)
