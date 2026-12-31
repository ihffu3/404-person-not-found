"""精简阅读首访。python -B tests/reading_workbench.py [screen paper masthead radio targets]

屏幕检查一定在任何点击、键盘焦点或自动滚动之前完成。功能检查另开新档。
"""
import sys

from play import Player, browser_pool, game


LIMITS = {'ledger': 110, 'show': 75, 'copies': 145, 'deck': 125}


def arrive(p, page_id):
    """沿用 dawn_pages 的交图状态。每个来处重建一份，互不传递已读记录。"""
    p.set_default_timeout(5000)
    p.evaluate("""id=>{
      QCWorld.web('photo'); S.shot=true; S.side='R'; S.clues.path=true; S.quiet=true;
      Object.assign(S.river.flags,{pc:true,returnedPhoto:true});
      S.tabs=[freshTab(id)]; S.active=0; render(true)
    }""", page_id)
    p.wait_for_timeout(180)
    assert p.evaluate('Q.compactReading() && checkState(S)')
    Player(p).route(page_id)


def visible_text(p):
    """与 dawn_pages 一样，以字符中心是否在网页首屏内计，按钮和时间也计入。"""
    return p.locator('#paper').evaluate(r"""el=>{
      const view=el.getBoundingClientRect(),range=new Range();
      const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
      let node,result='';
      while(node=walk.nextNode()){
        const box=node.parentElement,txt=node.textContent;
        if(!txt.trim()||!box.checkVisibility({visibilityProperty:true})||
           box.closest('script,style,canvas,[aria-hidden=true],.sr-only,template,option')||
           box.closest('details:not([open]) > :not(summary)')||box.matches('details:not([open])')) continue;
        range.selectNodeContents(node);
        const r=range.getBoundingClientRect();
        if(!r.height||r.top>=view.bottom||r.bottom<=view.top)continue;
        for(let i=0;i<txt.length;i++){
          if(/\s/.test(txt[i])) continue;
          range.setStart(node,i);range.setEnd(node,i+1);
          const b=range.getBoundingClientRect(),x=b.x+b.width/2,y=b.y+b.height/2;
          if(b.width&&b.height&&view.left<=x&&x<view.right&&view.top<=y&&y<view.bottom)result+=txt[i]
        }
      }
      return result
    }""")


def edge(p, selector):
    """Playwright 的 visible 包括屏外和被挡的控件，这里还要检查可见边界和中心命中。"""
    return p.locator('#paper '+selector+':visible').evaluate_all("""nodes=>{
      const view=document.querySelector('#paper').getBoundingClientRect();
      if(!nodes.length)return '缺少可见入口';
      const gaps=nodes.map(el=>{
        const r=el.getBoundingClientRect(),center=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
        if(el.disabled||r.top<view.top||r.left<view.left||r.right>view.right)return '禁用或越界';
        const gap=view.bottom-r.bottom;
        if(gap<12)return '底边距 '+gap.toFixed(1)+' px';
        if(!el.contains(center))return '中心无法命中';
        return ''
      });
      return gaps.includes('')?'':gaps.join(' / ')
    }""")


def tray(p):
    return p.locator('#tray button').evaluate_all("""buttons=>buttons.filter(el=>{
      const r=el.getBoundingClientRect();
      return el.checkVisibility({opacityProperty:true,visibilityProperty:true}) && r.width && r.height &&
        el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
    }).map(el=>el.innerText.trim()).join(' ')""")


def screen(p, page_id):
    arrive(p, page_id)
    width=p.viewport_size['width']
    failures=[]
    shown=visible_text(p)
    if page_id in LIMITS and not 0<len(shown)<=LIMITS[page_id]:
        failures.append(f'{len(shown)} 字符，目标 ≤ {LIMITS[page_id]}')
    if width==390:
        bar=tray(p)
        if '任务本' not in bar or any(x in bar for x in ['送审','3716','散场代读','翻节目单','翻晚报','翻快讯']):
            failures.append('底栏重复入口、跨线或缺少任务本 '+bar)
    checks={
        'ledger': ['[data-go=show]','[data-go=topic]'],
        'show': ['[data-go=seek]'],
        'copies': ['[data-act=readCutting][data-val=source]','[data-act=readCutting][data-val=reprint]'],
        'deck': ['[data-tape=markA]','[data-tape=markB]','[data-tape=play]','[data-tape=next]'],
    }
    for selector in checks.get(page_id,[]):
        problem=edge(p,selector)
        if problem:
            failures.append(selector+' '+problem)
    if page_id=='ledger':
        for word in ['黄雨衣姑娘失踪前的最后一张照片','北栈，十六号傍晚','37□□','散场代读','同址换图']:
            if word not in shown:
                failures.append('缺少 '+word)
        if '3716' in shown:
            failures.append('核到号码之前透露了原帖')
    if page_id=='show':
        for word in ['北栈，十六号傍晚，烦请本人联系。','不要在台下报名字','机位','3716']:
            if word not in shown:
                failures.append('缺少 '+word)
    if page_id=='copies':
        if '算几家采访' not in shown or shown.count('北浅')!=2:
            failures.append('缺少三块五原问或两份图注')
        if any(word in shown for word in ['B4-0816-07','疑似','上一手不详']):
            failures.append('未翻纸先看到了编号、差异或结论')
    if page_id=='deck':
        if '船钟' not in shown or '第一声' not in shown or '手动校时' not in shown:
            failures.append('缺少对钟目的或手动校时入口')
        if '校准双钟' in shown or p.is_visible('[data-tape=offset]'):
            failures.append('两处未标就先摊开了校准区')
    assert p.evaluate('paper.scrollWidth<=paper.clientWidth+1')
    print(width,page_id,len(shown),' | '.join(failures) or 'PASS',flush=True)
    return failures


def captions(p):
    lines=p.locator('#paper .two-papers .paper-caption')
    expected=['北浅候船室外，身穿黄雨衣的姑娘疑似失踪。','北浅候船室外，身穿黄雨衣的姑娘失踪。']
    actual=[''.join(x.split()) for x in lines.all_inner_texts()]
    assert actual==expected,[x[:56] for x in actual]
    for n in [0,1]:
        row=lines.nth(n)
        assert row.locator('.paper-line .proof-end').count()==1
        assert row.locator('button button').count()==0
        assert row.evaluate("r=>r.scrollWidth<=r.clientWidth+1")
        assert expected[n] in row.locator('.paper-line').get_attribute('aria-label')
    assert p.evaluate('!S.clues.fold && checkState(S)')


def paper(p, first):
    """任意顺序先翻一张，合上刷新，桌上仍区分已读与未读。"""
    arrive(p,'copies')
    t=Player(p)
    other='reprint' if first=='source' else 'source'
    assert not p.evaluate("hasRead('source')||hasRead('reprint')")
    def original(i):
        return p.locator(f'#paper [data-act=readCutting][data-val="{i}"]:visible')
    assert original(first).count()==1, '应能从桌上首先翻开 '+first
    body=original(first).get_by_text('北浅')
    if not body.count():
        body=original(first).filter(has_text='北浅')
    assert body.count()==1, '点纸身就地翻阅 '+first
    if p.viewport_size['width']==390:
        body.tap()
    else:
        body.click()
    t.route('copies')
    assert p.evaluate('id=>R[id].text',first) in p.inner_text('#inside')
    assert 'B4-0816-07' in p.inner_text('#inside')
    assert p.evaluate('([a,b])=>hasRead(a)&&!hasRead(b)',[first,other])
    t.cmd('close')
    p.reload()
    t.route('copies')
    assert p.evaluate('([a,b])=>hasRead(a)&&!hasRead(b)&&!S.clues.fold',[first,other])
    assert 'B4-0816-07' in p.inner_text('#paper')
    original(other).press('Enter')
    t.route('copies')
    assert p.evaluate('id=>R[id].text',other) in p.inner_text('#inside')
    assert p.evaluate("hasRead('source')&&hasRead('reprint')&&!S.clues.fold")
    t.cmd('close')
    assert p.is_visible('#paper [data-act=fold]')
    captions(p)
    t.key('.two-papers .paper-line','Enter')
    assert p.is_visible('.proof-words')
    t.enter('close')
    captions(p)
    p.reload()
    t.route('copies')
    captions(p)


def masthead(p, dest):
    arrive(p,'copies')
    t=Player(p)
    t.link(dest)
    t.route(dest)
    assert p.evaluate('id=>R[id].text',dest) in p.inner_text('#paper')
    t.cmd('back')
    t.route('copies')
    assert p.evaluate("id=>hasRead(id)&&!hasRead(id==='source'?'reprint':'source')",dest)


def radio(p):
    arrive(p,'deck')
    t=Player(p)
    assert not p.is_visible('[data-tape=offset]'), '初访应先听船钟，手动校时可主动展开'
    for lane,steps in [('A',5),('B',7)]:
        head=p.locator('[data-tape=pos'+lane+']')
        head.press('Home')
        for _ in range(steps):
            head.press('PageUp')
        assert '第一下' in p.inner_text('[data-tape=caption]')
        t.enter('reelMark',lane)
        assert p.is_visible('[data-tape=offset]')==(lane=='B'), '标完两轨才自动出现校准区'
    # 不能只把折页状态设为 open。第二个标记落下时，校时键应该能直接点到。
    p.wait_for_timeout(110)
    assert not edge(p,'[data-act=reelSync]'),edge(p,'[data-act=reelSync]')
    t.number('offset',36.1)
    t.enter('reelSync')
    assert '晚了 0.9 秒' in p.inner_text('[data-tape=feedback]') and not t.active('sync')
    assert not edge(p,'[data-tape=feedback]'),edge(p,'[data-tape=feedback]')
    assert not edge(p,'[data-act=reelSync]'), '提示不能把校准键滚出屏幕'
    t.number('offset',37)
    t.enter('reelSync')
    assert t.active('sync') and not p.is_visible('[data-tape=start]')
    assert all(word not in p.inner_text('#paper') for word in ('毛豆，凳子','你又看不见路了','哎。'))


def targets(p):
    # 不能只看 min-height 的声明。站点皮肤和窄屏规则会覆盖按钮、折页的实际热区。
    groups={
        'photo':['.ticketPost .rise','.ticketPost .ticketOriginal summary'],
        'ledger':['.ticketBrief [data-go=topic]','.ticketBrief [data-w=torn]','.ticketBrief [data-go=show]'],
        'show':['.gate-stub','#r-show>.rvBehind>summary'],
        'seek':['.archive-mark','#r-seek [data-act=only]'],
        'copies':['.proof-spread .paper-turn'],
        'deck':['[data-tape=markA]','[data-tape=markB]','[data-tape=play]','[data-tape=next]','[data-tape=manual]>summary']
    }
    errors=[]
    for key,selectors in groups.items():
        arrive(p,key)
        for sel in selectors:
            sizes=p.locator('#paper '+sel+':visible').evaluate_all("""els=>els.map(x=>{
                const r=x.getBoundingClientRect()
                return [Math.round(r.width),Math.round(r.height)]
            })""")
            minimum=44 if p.viewport_size['width']==390 else 40
            if not sizes or any(min(r)<minimum for r in sizes):
                errors.append((key,sel,sizes))
    assert not errors,errors


def run(tasks):
    failures=[]
    for w,h in [(1366,768),(390,844)]:
        def fresh():
            return game(w,h,story=True,is_mobile=w==390,has_touch=w==390,reduced_motion='reduce')
        for name in tasks:
            if name=='screen':
                for key in [*LIMITS,'pktTin']:
                    with fresh() as p:
                        if screen(p,key):
                            failures.append((w,key))
            else:
                test={'paper':paper,'masthead':masthead,'radio':radio,'targets':targets}[name]
                for args in ([()] if name in ('radio','targets') else [('source',),('reprint',)]):
                    with fresh() as p:
                        test(p,*args)
                    print('PASS',w,name,*args,flush=True)
    assert not failures, failures


if __name__=='__main__':
    with browser_pool():
        run(sys.argv[1:] or ['screen','paper','masthead','radio','targets'])
