"""代转登记、两种签名、迁站前后与私人来函。独立离线 Edge 会话。"""
from play import Player, game, OUT
import sys

def visit(p, name):
    p.evaluate("id=>go(id)", name)

def w(p, key, via='click'):
    host='#inside' if p.is_visible('#popup') else '#paper'
    item=p.locator(host+f' [data-w="{key}"]:visible').first
    if via=='key':
        item.press('Enter')
    else:
        item.click()

def view(p, mode='story', size=1, full=False, at='relay'):
    p.evaluate("""([mode,size,full,at])=>{
      S.river.mode=mode;S.river.flags.pc=true;S.river.flags.fullWeb=full;
      S.size=size;S.quiet=true;QCWorld.web(at)
    }""",[mode,size,full,at])

def shot(p, name):
    if '--shots' in sys.argv:
        p.screenshot(path=OUT/('parcel_'+name+'.png'))
    assert not p.evaluate("""[...document.querySelectorAll('#paper,#popup[open]')].some(
      el=>el.clientWidth>0&&el.scrollWidth>el.clientWidth+2)""")

def initial(p):
    view(p)
    assert '你想问哪件事' in p.inner_text('#paper'), '第一封信缺重楼的邀请'
    assert '3716' not in p.inner_text('#paper') and '3716' not in p.inner_text('#prompt')
    assert '北栈' in p.inner_text('.parcel-open') and not p.evaluate('!!S.clues.postNo')
    assert p.evaluate("Q.relayStep().label")=='翻北栈那张启事'
    assert p.evaluate("!document.querySelector('.parcel-open').innerText.includes(Q.relayStep().note)"), '代转单和便签复述同一句'
    visit(p,'seek')
    visit(p,'relay')
    assert '两处署名' in p.inner_text('.parcel-open')
    assert p.evaluate("!document.querySelector('.parcel-open').innerText.includes(Q.relayStep().note)")
    assert not p.evaluate("canRelay()")
    p.evaluate("storyAction('nextMail')")
    assert not p.evaluate("received('return')||S.clues.consent"), '未投信越权取回信'
    assert p.evaluate("Q.relayStep().target")=='seek'
    assert p.evaluate("""!Q.goodParcel({question:['lens']}) && !Q.goodParcel({paper:'phone'})
      && !Q.goodParcel({paper:'claim-1',proof:'errata'})""")
    t=Player(p)
    t.cmd('wrongAvatar')
    assert '04502' in p.inner_text('#inside') and '04836' in p.inner_text('#inside')
    assert p.locator('.rvCats canvas').count()==2
    assert not t.active('number')
    shot(p,'cats')

def years(p,size=1):
    view(p,'classic',size)
    t=Player(p)
    visit(p,'seek')
    t.cmd('only')
    visit(p,'missing')
    assert '此人不存在' in p.inner_text('#paper')
    assert '代转' not in p.inner_text('.lead')
    shot(p,'404')
    visit(p,'migrate')
    visit(p,'rules')
    visit(p,'relay')
    w(p,'years')
    w(p,'year:2018')
    w(p,'year:2023')
    assert not p.evaluate('S.river.flags.crossYears')
    assert '迁站后' in p.inner_text('#inside')
    shot(p,'wrong_'+str(size))
    w(p,'year:2016','key')
    assert p.evaluate('S.river.flags.crossYears')
    shot(p,'years_'+str(size))
    for bad in ['auto','word']:
        w(p,'renew:'+bad)
        assert not p.evaluate('S.river.flags.renewed')
    w(p,'renew:active','key')
    assert p.evaluate('S.river.flags.renewed')
    assert not p.locator('#inside [data-w^="renew:"]').count()
    shot(p,'renewed_'+str(size))

def bigyears(p):
    years(p,2)

def prepared(p):
    """最后两张亲自夹的都是迁站后，不能擅自从更早的摘录里配出答案。"""
    view(p,at='seek')
    p.evaluate("clip('renew-2016');clip('renew-2017');clip('renew-2018')")
    visit(p,'relay')
    w(p,'years')
    assert '迁站后' in p.inner_text('#inside')
    assert not p.evaluate("S.river.flags.crossYears")
    w(p,'year:2016')
    assert p.evaluate("S.river.flags.crossYears && !S.river.flags.renewed")
    Player(p).cmd('close')
    p.reload()
    w(p,'years')
    assert p.evaluate("S.river.flags.yearA===2016 && S.river.flags.yearB===2018")

def clipped(p):
    view(p)
    visit(p,'seek')
    Player(p).cmd('only')
    p.evaluate("clip('renew-2016');clip('renew-2017')")
    visit(p,'relay')
    w(p,'years')
    assert p.evaluate("S.river.flags.yearA===2016&&S.river.flags.yearB===2017")
    assert not p.evaluate('S.river.flags.renewed')
    assert not p.locator('#inside [data-w^="renew:"]').count()
    Player(p).cmd('close')
    visit(p,'rules')
    visit(p,'migrate')
    visit(p,'relay')
    w(p,'years')
    assert not p.evaluate("hasRead('missing')")
    assert '小屋打不开' not in p.inner_text('#inside')
    assert '404' not in p.inner_text('#inside')
    w(p,'renew:active')
    assert p.evaluate('S.river.flags.renewed')

    assert '404' not in p.inner_text('#inside') and '退件' not in p.inner_text('#inside')
    Player(p).cmd('close')
    visit(p,'missing')
    visit(p,'relay')
    Player(p).click('.parcel-files > summary')
    w(p,'years')
    assert '404' in p.inner_text('#inside') and '退件' in p.inner_text('#inside')

def postmark(p):
    """从小样先认人。昵称能敲门，未读原楼时卡片、材料便签和错误页均不猜号。"""
    view(p,at='claim-1')
    t=Player(p)
    assert p.is_visible('#r-claim-1 .signed[data-go=missing]')
    assert p.is_visible('#r-claim-1 .rack [data-go=missing]')
    t.click('#r-claim-1 .signed')
    t.route('missing')
    assert '3716' not in p.inner_text('#paper')
    assert '回取片留言' in p.inner_text('#paper')
    t.click('.rvLostHome [data-act=back]')
    t.route('claim')
    assert p.evaluate("here().anchor==='claim-1'")
    assert '去她的小屋留言' not in p.inner_text('#r-claim-1')
    t.link('relay','#r-claim-1 ')
    assert '3716' not in p.inner_text('#paper')+p.inner_text('#memo')
    assert '3716' not in p.evaluate("QCWorld.material()?.[1]||''")
    t.link('seek','.parcel-open ')
    assert '3716' in p.inner_text('.rvSeekTag')
    assert '北栈' in p.inner_text('.rvSeekTag')
    p.reload()
    assert p.is_visible('.rvSeekTag')
    t.cmd('only')
    assert not p.is_visible('.rvSeekTag')
    assert p.locator('.qr-years summary').count()==15

def invitation(p):
    """代转先行仍然请玩家自己敲门，未访问小屋也能走公告和登记。"""
    view(p,at='relay')
    t=Player(p)
    assert '3716' not in p.inner_text('#paper')+p.inner_text('#memo')
    assert '3716' not in p.evaluate("QCWorld.material()?.[1]||''")
    t.link('seek','.parcel-open ')
    t.cmd('only')
    a=p.locator('.rvYearsLead button[data-go=missing]')
    assert a.is_visible() and 'primary' in a.get_attribute('class')
    assert p.is_visible('.rvYearsLead [data-go=relay]')
    t.link('relay','.rvYearsLead ')
    assert not p.evaluate('Q.knowsDoor()')
    t.link('missing','.parcel-letter ')
    t.route('missing')
    assert '回代转单' in p.inner_text('#paper')
    t.click('.rvLostHome [data-act=back]')
    t.route('relay')
    assert not p.is_visible('.parcel-letter [data-go=missing]')

def early_address(p):
    view(p,at='claim-1')
    t=Player(p)
    t.cmd('member','claim-1')
    assert '3716' not in p.inner_text('#inside')
    assert '北栈' in p.inner_text('#inside')
    t.cmd('close')
    visit(p,'relay')
    assert '3716' not in p.inner_text('#paper') and '两处署名' not in p.inner_text('.parcel-open')
    t.link('seek','.parcel-open ')
    assert p.evaluate('S.clues.postNo')
    t.cmd('only')
    visit(p,'relay')
    w(p,'years')
    w(p,'year:2016')
    w(p,'year:2023')
    assert '打不开' not in p.evaluate("QCWorld.renewQuestion().note")
    w(p,'trail:migrate')
    assert '404' not in p.inner_text('#r-migrate .quote-text')
    main='#r-migrate'
    assert p.locator(main+' [data-go=rules]:visible, '+main+' [data-w="trail:rules"]:visible').count()==1
    assert not p.is_visible(main+' [data-go=claim]') and not p.is_visible(main+' [data-go=errata]')
    assert '会员号与旧帖标题' in p.inner_text(main)
    p.locator(main+' .rvBehind:has([data-go=claim]) > summary').click()
    t.link('claim',main+' ')
    t.route('claim')
    t.cmd('back')
    assert p.is_visible(main+' [data-go=claim]')
    w(p,'trail:rules')
    assert '结帖和代转' in p.inner_text('#r-rules')
    assert not p.is_visible('#r-rules [data-go=topic]')
    w(p,'years')
    assert '404' not in p.inner_text('#inside') and not p.evaluate("hasRead('missing')")
    w(p,'renew:active')
    assert p.evaluate('S.river.flags.renewed')
    t.cmd('close')
    visit(p,'missing')
    t.link('migrate')
    assert '404' in p.inner_text('#r-migrate')
    assert '借题' not in p.inner_text('#r-migrate')

def inquiry_first(p):
    """先翻楼再找站方。此时只查联系方式，还没有一封要寄走的信。"""
    view(p,at='seek')
    t=Player(p)
    t.cmd('only')
    visit(p,'migrate')
    t.link('rules')
    w(p,'years')
    w(p,'year:2009')
    w(p,'year:2018')
    assert not p.evaluate("hasRead('relay')||received('request')")
    assert '这封信' not in p.inner_text('#inside')
    assert '口信往哪儿递' in p.inner_text('.rvYears legend')
    assert '二两冰 收' in p.inner_text('.rvYears .rvAddressTag')
    w(p,'renew:active')
    assert '可联络' in p.inner_text('.rvPostalStamp') and '退件' not in p.inner_text('.rvPostalStamp')
    assert not p.evaluate("received('request')||received('return')")
    w(p,'trail:relay')
    t.route('relay')
    assert p.evaluate('S.river.flags.renewed')
    t.click('.parcel-files > summary')
    w(p,'years')
    assert '收件' in p.inner_text('.rvPostalStamp')

def door(p):
    view(p,at='seek')
    t=Player(p)
    t.cmd('only')
    assert p.locator('#r-seek :is(.archive-voice,.rvYearsLead) [data-go=missing]').count()==1
    assert p.is_visible('#r-seek .rvYearsLead [data-go=missing]')
    assert not p.is_visible('#r-seek .rvYearsLead [data-w=years]')
    shot(p,'door_first')
    t.link('missing')
    t.click('.rvLostHome [data-act=back]')
    assert p.is_visible('#r-seek .rvYearsLead [data-go=relay]')
    assert p.is_visible('#r-seek .rvYearsLead [data-go=copies]')
    assert not p.evaluate('S.river.flags.renewed || S.clues.number || S.clues.cite')
    shot(p,'door_after')

def signature(p, source, first):
    t=Player(p)
    for i,card in enumerate(['seek',source] if first else [source,'seek']):
        visit(p,card)
        t.cmd('member',card)
        if i==0:
            assert not t.active('number')
            assert p.evaluate("Q.relayStep().target")==('claim-1' if first else 'seek')
            t.cmd('close')
    t.cmd('match')
    assert not t.active('number')
    assert p.locator('#inside .rvRegistry').count()==2
    shot(p,'pair_'+source+str(p.viewport_size['width']))
    w(p,'idPress','key')
    assert t.active('number') and t.active('memberSlip')==source
    t.route('relay')

def album(p, source='errata', read_cards=True):
    """剪贴簿直接核对所夹的两处署名，不再走旧问答。"""
    view(p,at='seek')
    t=Player(p)
    for card in ['seek',source]:
        visit(p,card)
        if read_cards:
            t.cmd('member',card)
            t.cmd('close')
        p.evaluate("id=>clip(id)",card)
    if read_cards:
        # 另翻一张卡后，夹回早先的附签，读卡器应尊重所夹的原件。
        visit(p,'claim-1')
        t.cmd('member','claim-1')
        t.cmd('close')
    p.evaluate('album()')
    t.cmd('pin',0)
    t.cmd('pin',1)
    assert p.is_visible('#inside [data-act=inqAlbum]'), '没有通往读卡器的入口'
    t.cmd('inqAlbum')
    assert not p.locator('#inside .inq').count(),p.inner_text('#inside')
    assert p.locator('#inside .rvRegistry').count()==2
    assert ('勘误第 42 条附签' in p.inner_text('#rvRolling'))==(source=='errata')
    assert not t.active('number')
    w(p,'idPress','key')
    t.route('relay')
    assert t.active('number') and t.active('memberSlip')==source
    assert not p.evaluate('S.tasks.inquiry?.member')
    p.reload()
    assert t.active('memberSlip')==source and p.evaluate('checkState(S)')
    p.evaluate("Q.openInquiry('member')")
    assert p.is_visible('#inside .rvReader')
    assert '两个地方，都是这个号' in p.inner_text('#inside')

def album_claim(p):
    album(p,'claim-1',False)
    assert not p.evaluate("S.story.sawErrata")

def clean_copy(p):
    view(p,at='errata')
    evidence=p.evaluate("R.errata.detail")
    assert '05173' in evidence and '照片' in evidence
    assert '人物描述' in evidence and '没同意' in evidence
    assert not any(s in evidence for s in ['认过','取片','洗了','五寸','L62','我的照片']),evidence
    assert not p.evaluate('S.story.sawClaim||S.clues.number||S.tasks.stl?.done||S.clues.l62')
    p.evaluate("""()=>{
      const old={cards:['seek','errata'],line:[],points:[],help:1,open:false,paths:['','','']};
      S.tasks.inquiry={member:old,contact:{...old,cards:[],points:['renew','box']}};
      persist()
    }""")
    p.reload()
    assert p.evaluate("S.tasks.inquiry.member.cards[1]==='errata'&&checkState(S)")
    assert p.evaluate("""[['claim-1','errata'],['seek','claim-2'],['seek','renew-2023'],['errata','errata']].every(
      ids=>!Q.inquiryLink(ids.map(id=>({id}))))""")
    p.evaluate("QCWorld.checkSignature(['seek','errata'])")
    assert not p.evaluate('S.clues.memberSeek||S.clues.memberSlip')
    p.evaluate("Q.openInquiry('member')")
    assert p.is_visible('.rvReader') and not p.locator('#rvRolling').count()
    assert not p.evaluate('S.story.sawClaim||S.clues.number||S.tasks.stl?.done||S.clues.l62')

def stamp(p):
    """封版后按当时的底单看戳，任何重选操作都不改原件。"""
    view(p)
    t=Player(p)
    p.evaluate("""()=>{
      Object.assign(S.clues,{memberSeek:true,memberSlip:'errata',number:true,consent:true,sub:true,l62:true});
      Object.assign(S.river.flags,{yearA:2015,yearB:2019,crossYears:true,renewed:true});
      S.story.parcel={question:'prints',origin:'sub',title:true,paper:'errata',proof:'errata'};
      deliver('request');deliver('return');S.ending='ch';S.tasks.dawn='ch';refresh()
    }""")
    p.click('.parcel-files summary')
    w(p,'years')
    assert p.is_visible('#inside .rvPostalStamp'),'封版后看收件戳没有反应'
    assert p.locator('.rvDateTicket time').all_text_contents()==['2015.08.16','2019.08.16']
    assert not p.locator('.rvYears [data-w^="year:"],.rvYears [data-w^="renew:"],.rvYears [data-act=mail]').count()
    p.evaluate("QCWorld.moves.year(2014);QCWorld.moves.renew('auto')")
    assert p.evaluate('S.river.flags.yearA===2015&&S.river.flags.yearB===2019&&!S.river.flags.wrongYear')
    shot(p,'sealed')
    w(p,'foldParcel')
    assert not p.is_visible('#popup')
    p.evaluate("delete S.story.parcel;delete S.river.flags.yearA;delete S.river.flags.yearB;refresh()")
    w(p,'years')
    assert '来源未留存' in p.inner_text('#inside') and not p.locator('.rvDateTicket').count()

def darkroom(p):
    from river import scene,spot,tap
    p.evaluate("S.quiet=true;S.river.mode='story';QCWorld.enter('darkroom')")
    scene(p,'darkroom')
    spot(p,'ding')
    p.locator('#rvPanel [data-w=slipDing]').wait_for()
    note=p.inner_text('#rvPanel')
    assert all(s in note for s in ['二两冰','相纸','白边','小半卷','挡雨板','黑边']),note
    tap(p,'slipDing')
    note=p.inner_text('#rvPanel')
    assert all(s in note for s in ['十七号','摄影版','签收']),note
    assert '签收' in p.evaluate("QCWorld.pack.printSlip[1]")
    assert not p.evaluate("S.story.sawClaim||S.clues.number||S.clues.l62")
    tap(p,'page:claim-1')
    assert '麻烦洗两张五寸' in p.inner_text('#r-claim-1')

def parcel(p, source='errata', mode='story', question='prints', size=1, paper=None):
    view(p,mode,size)
    t=Player(p)
    src='勘误第 42 条附签' if source=='errata' else 'L62 取片留言'
    other='L62 取片留言' if source=='errata' else '勘误第 42 条附签'
    signature(p,source,source!='errata')
    assert not p.evaluate('canRelay()')
    p.evaluate("""()=>{
      Object.assign(S.river.flags,{yearA:2016,yearB:2017,crossYears:true,renewed:true});
      Object.assign(S.clues,{only:true,sub:true,l62:true});
      go('migrate');go('rules');go('relay')
    }""")
    assert p.evaluate('Q.relayReady()&&!canRelay()&&!S.clues.proof&&!S.story.caption')
    assert src in p.inner_text('.relay-slip') and other not in p.inner_text('.relay-slip')
    slip=p.inner_text('.parcel-asks #parcelOrder')
    assert all(word in slip for word in ('五寸取片条','L62','留白边','二两冰')),slip
    assert p.is_visible('.parcel-asks [data-go="claim-1"]')
    assert not p.evaluate("S.story.sawFullTitle")
    w(p,'ask:'+question,'key')
    w(p,'attach:title')
    assert '找拍黄雨衣的姑娘' in p.inner_text('.parcel-preview')
    assert p.evaluate("S.story.sawFullTitle&&!S.clues.proof")
    w(p,'attach:'+(paper or source))
    assert p.evaluate('canRelay()')
    for bad in ['phone','rumor','whole']:
        w(p,'attach:'+bad)
        assert '重楼' in p.inner_text('.parcel-status')
        assert p.evaluate('canRelay()&&!received("request")')
    shot(p,'address_'+source+'_'+str(size))
    p.reload()
    assert p.evaluate("canRelay()")
    t.enter('relay')
    assert p.evaluate("received('request')&&!received('return')&&!S.clues.consent")
    assert p.inner_text('#inside').count('转到原楼主信箱')==1
    assert src in p.inner_text('#inside') and other not in p.inner_text('#inside')
    assert '找拍黄雨衣的姑娘' in p.inner_text('#inside')
    assert ('遮挡' in p.inner_text('#inside'))==(paper=='mask')
    shot(p,'receipt_'+source+'_'+str(size))
    t.cmd('nextMail')
    assert t.active('consent')
    text=p.inner_text('#inside')
    for val in ['十秒','船钟','菜场','豆子','下班以后','只寄给我','别再登照片','旧船票','长椅','按','先替我收着']:
        assert val in text, val
    assert ('两张五寸' in text)==(question=='prints')
    assert '补一份退休礼物' in text and '赶在' not in text
    assert not any(s in text for s in ['拿到了','领到了','取到了','洗了两张'])
    assert not p.locator('.rvReturn details').count()
    assert p.locator('.rvReturn p').count()>=6
    if size==1:
        assert p.evaluate("""document.querySelector('.rvReturn p:last-child').getBoundingClientRect().bottom <
            document.querySelector('#popup').getBoundingClientRect().bottom""")
    shot(p,'letter_'+source+'_'+str(size))
    t.cmd('close')
    assert p.is_visible('.parcel-sent [data-act=mail][data-val=return]')
    assert p.locator('.parcel-sent .parcel-files').count()==1
    assert src in p.text_content('.parcel-sent .parcel-files')
    visit(p,'claim-1' if source=='errata' else 'errata')
    t.cmd('member','claim-1' if source=='errata' else 'errata')
    t.cmd('close')
    p.reload()
    assert p.evaluate("Q.relaySource()")==src
    # 带完整寄件记录的旧档，浏览收件箱时没有看到原题，打开回执后才算。
    p.evaluate("delete S.story.sawFullTitle;go('mailbox')")
    assert not p.evaluate("S.story.sawFullTitle")
    p.evaluate("openMail('request')")
    assert p.evaluate("S.story.sawFullTitle&&!S.clues.proof")
    assert src in p.inner_text('#inside') and other not in p.inner_text('#inside')

def classic(p):
    parcel(p,'claim-1','classic','lens')

def small(p):
    parcel(p,'errata','classic','lens',2,'mask')

def linked(p,mode='story',full=False):
    """从无进度的 3716 到本人的回信。只在开头置页面环境。"""
    view(p,mode,1,full,'seek')
    t=Player(p)
    t.cmd('only')
    for year in (2016,2017):
        row=p.locator('#r-renew-'+str(year))
        row.locator('summary').click()
        t.cmd('clip','renew-'+str(year))
        row.locator('summary').click()
    shot(p,'only_'+mode)
    t.link('missing')
    t.click('.rvLostHome [data-act=back]')
    t.route('seek')
    assert p.evaluate('here().only')
    t.link('relay')
    w(p,'years')
    assert p.evaluate("S.river.flags.yearA===2016&&S.river.flags.yearB===2017")
    w(p,'trail:migrate')
    w(p,'trail:rules')
    w(p,'years')
    w(p,'renew:active')
    assert p.is_visible('#inside [data-go=seek][data-member-card=seek]')
    t.link('seek')
    assert p.is_visible('#popup .rvRegistry') and t.active('memberSeek')
    t.link('errata')
    t.cmd('member','errata')
    t.cmd('match')
    w(p,'idPress')
    assert p.evaluate('Q.relayStep().target')=='sub'
    t.link('sub','.parcel-ways ')
    t.cmd('original','sub')
    t.evidence('sub','seek')
    t.link('relay')
    assert p.evaluate("!S.story.caption&&!S.clues.proof&&!S.clues.l62")
    t.link('l62','.parcel-ways ')
    t.cmd('optFlip')
    w(p,'comparePrint')
    for i in [0,1]:
        w(p,'trace:'+str(i))
    w(p,'pressPrint')
    w(p,'trail:relay')
    assert p.evaluate("Q.relayReady()&&!canRelay()")
    shot(p,'empty_'+mode)
    w(p,'ask:lens')
    w(p,'attach:title')
    def in_paper(selector):
        return p.locator(selector).evaluate("""e=>{
          const view=paper.getBoundingClientRect(),box=e.getBoundingClientRect();
          return box.top>=view.top-1&&box.bottom<=view.bottom+1
        }""")
    for name in ['errata','phone']:
        tag=f'[data-w="attach:{name}"]'
        assert in_paper(tag) and in_paper('.parcel-preview'),(mode,name)
        p.locator(tag).drag_to(p.locator('.parcel-preview'))
        assert p.evaluate("S.story.parcel.paper==='errata'") and '附签' in p.inner_text('.parcel-preview')
        assert in_paper('.parcel-bottom [data-act=relay]'),(mode,name)
    assert p.evaluate("canRelay()") and '旁人的电话' in p.inner_text('.parcel-status')
    w(p,'ask:prints')
    assert '那两张五寸' in p.inner_text('.parcel-preview')
    assert '附签' in p.inner_text('.parcel-preview')
    t.cmd('relay')
    t.link('topic')
    assert not p.evaluate('S.clues.consent || received("return")')
    p.reload()
    visit(p,'relay')
    t.cmd('mail','request')
    t.cmd('nextMail')
    assert t.active('consent')
    assert p.evaluate('checkState(S)&&!S.clues.proof&&!S.clues.cite&&!S.story.caption&&!S.story.sawClaim')
    assert '我记得那两张五寸' in p.inner_text('#inside')
    shot(p,'actual_'+mode)
    t.cmd('close')
    visit(p,'proof')
    assert p.is_visible('#paper [data-act=erase]') and not p.locator('#paper [data-w^="slug:"]').count()
    assert p.evaluate('S.story.sawFullTitle&&!S.clues.proof')

def complete(p):
    linked(p,'classic',True)

def change(p):
    view(p)
    t=Player(p)
    signature(p,'claim-1',True)
    visit(p,'errata')
    t.cmd('member','errata')
    t.cmd('match')
    assert t.active('memberSlip')=='claim-1'
    assert p.evaluate("ins.querySelector('#rvRolling').textContent.includes(R.errata.text)")
    w(p,'idChoose:claim-1')
    assert p.evaluate("ins.querySelector('#rvRolling').textContent.includes(R['claim-1'].text)")
    w(p,'idChoose:errata')
    t.cmd('close')
    p.reload()
    assert t.active('memberSlip')=='claim-1' and '取片留言' in p.evaluate('Q.relaySource()')
    t.enter('member','errata');t.enter('match')
    assert t.active('memberSlip')=='claim-1'
    w(p,'idPress')
    assert t.active('memberSlip')=='errata'
    assert p.evaluate("Q.relaySource()")=='勘误第 42 条附签'
    p.reload()
    assert p.evaluate("Q.relaySource()")=='勘误第 42 条附签'

def legacy(p):
    view(p)
    p.evaluate("""()=>{
        Object.assign(S.clues,{number:true,consent:true});
        deliver('request');deliver('return');persist()
    }""")
    p.reload()
    p.evaluate("openMail('request')")
    assert '此前已核，来源未留存' in p.inner_text('#inside')
    assert 'L62' not in p.inner_text('#inside')
    Player(p).cmd('close')
    p.evaluate("openMail('return')")
    assert '我找的是拍我的姑娘' in p.inner_text('#inside')
    assert '两张五寸' not in p.inner_text('#inside')

if __name__=='__main__':
    for case in [v for v in sys.argv[1:] if v!='--shots'] or ['initial','postmark','invitation','early_address','inquiry_first','door','years','bigyears','clipped','prepared','clean_copy','album','album_claim','stamp','darkroom','parcel','classic','small','change','legacy','linked','complete']:
        phone=case in ['small','bigyears']
        with game(*((390,844) if phone else (1280,720)),story=True,has_touch=phone) as p:
            globals()[case](p)
            print('parcel',case,'PASS',flush=True)
