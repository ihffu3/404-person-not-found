"""离线浏览回归。在项目根目录执行 python tests/walk.py 或另带一个或多个用例名。"""
from play import *

def guide(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    def directory_item(target):
     for i in range(100):
      if p.locator(f'.guide [data-go="{target}"]').count():
       l(target,'.guide ');return
      step=p.locator('.guide [data-act=guidePage]').filter(has_text='下一页')
      if not step.count():break
      step.first.click()
     raise AssertionError('站点目录漏页 '+target)
    u('bbs.qc')
    p.select_option('.g-year','2008');assert p.locator('.g-row').count()>1
    c('guideMode',1);p.reload();assert p.input_value('.g-year')=='2008'
    k('.guide .g-recent[data-go="photo-6"]','Enter');r('photo')
    assert p.locator('#r-photo-6').is_visible()
    c('back');r('forum');assert p.input_value('.g-year')=='2008'
    c('guideNew');assert p.locator('.guide .g-title[data-go=photo]').count()==0
    c('guideNew');p.select_option('.g-year','');c('guideMode',2);assert p.locator('.g-board i').count()==4
    u('img.xg');c('guideMode',2);assert not p.locator('.g-proof').count()
    c('guideMode',0);assert p.locator('.g-proof').count()>=10
    c('guidePage',1);p.reload();assert e('here().list')==1
    c('guidePage',0);p.select_option('.g-year','2010');directory_item('plumwalk');r('plumwalk');c('back');r('pic')
    u('u.wind');c('guideMode',2);directory_item('rodPond');r('rodPond')
    c('back');c('guideMode',1);c('guideDoor')
    assert e("Object.values(Q.people).some(q=>q.id===here().id)")
    u('paper.qc');p.select_option('.g-year','2011');c('guideMode',1)
    directory_item('raceC6');r('raceC6');c('back');assert p.input_value('.g-year')=='2011'
    u('dv.qc');c('guideMode',1);directory_item('show');r('show')
    u('fm.qc');c('guideMode',2)
    # 时刻与节目原始发布日期分别展示；按播出时刻检查排序。
    times=p.locator('.g-tune > time').all_inner_texts()
    assert len(times)==p.locator('.g-tune').count()>1 and times==sorted(times),times
    assert p.locator('.g-tune time.g-origin[datetime]').count()==len(times)
    directory_item('schedule');r('schedule')
    u('archive.qc');c('guideMode',2);directory_item('blue');r('blue')

def reverse(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    t=Player(p);c=t.cmd;l=t.link
    t.submit_photo();l('quote');c('compare');k('#wipe','ArrowLeft');c('pair');l('ledger')
    t.world('replacement');c('path',0);t.world('returnPhoto')
    t.through_mail('旧照下的半张剪报');l('topic')
    # 还没读 3716 时清样不能摊开，读者剪报桌同样先给查稿源的入口。
    assert not t.active('cite') and not p.is_visible('[data-act=absence]')
    assert '37□□' in p.inner_text('.proof-next') and p.is_visible('.proof-next [data-go=show]')
    l('copies')
    assert not t.active('fold') and not p.is_visible('[data-act=fold]')
    assert p.is_visible('.proof-tray [data-go=source]') and '原页' in p.inner_text('#proofMatch')
    l('reprint');l('source');l('seek');l('rules');l('sub')
    t.titles('sub');verify_print(t)
    assert p.evaluate('stage()')=='spread'
    l('source');l('copies');t.group_press();l('topic');c('absence',2)
    t.proofread();c('caption','edit');assert p.evaluate("stage()==='renew' && !publicLead()")
    t.through_mail('贴回来');assert '贴回来' in p.inner_text('#inside');l('relay')
    assert p.evaluate("stage()==='relay' && !received('request')")
    c('back');r('correction')
    c('guestSearch');t.route('search');assert not p.evaluate("cacheResults.some(h=>h.r.page==='sub')")
    t.url('bbs.qc/sub');assert '值班席' in p.inner_text('#paper') and '05173' not in p.inner_text('#paper')
    c('exitGuest');t.find('订阅','版务订阅信');t.route('sub')

def sealed(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    title='找拍黄雨衣的姑娘'
    private=['里抱凳子的是我','洗了两张五寸的','那天抱凳子的人好好的']
    for q in ['黄雨衣','3716','二两冰','@二两冰','L62','五寸','北栈','05173','楼主','原题','订阅','找拍','拍黄雨衣','找拍黄雨衣的',title]:
     p.fill('#query',q);p.press('#query','Enter')
     for n in range(2):
      page=p.inner_text('#paper')
      assert not any(txt in page for txt in private),q
      if q==title:
       assert '逐字相符' in page and title in p.locator('.hit-link').first.inner_text()
       assert e("S.story.sawFullTitle && !oldTitle() && !S.clues.proof")
      else:
       assert title not in page and not e('S.story.sawFullTitle'),q
      if p.locator('[data-act=page]').filter(has_text='下一页').count():p.locator('[data-act=page]').filter(has_text='下一页').first.click()
    f('3716','版务订阅信')
    assert not p.locator('details[data-expand=sub]').get_attribute('open') and not p.is_visible('#r-sub blockquote')
    p.locator('details[data-expand=sub] summary').click()
    assert '找拍' in p.locator('#r-sub blockquote').inner_text()
    p.reload();assert p.is_visible('#r-sub blockquote')

def stools(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('bbs.qc');l('stool');l('stlLost');l('stlPair');c('stlFlip','in')
    l('stlTag');c('stlKeep',0);l('stlBus');l('stlMiddle');c('stlKeep',1);l('stlSoup');c('stlKeep',2);l('stlBook')
    for i in range(3):c('stlPlace',i)
    c('stlCount',6);c('stlOwner',1);c('stlSign');assert not e('S.tasks.stl.done')
    c('stlAgain');p.reload()
    for i in (2,1,0):c('stlPlace',i)
    c('stlCount',8);c('stlOwner',2);c('stlSign');assert e('S.tasks.stl.done&&S.clues.camera')
    c('stlZoom','hall');c('close');l('stlLost');assert '都回来了' in p.inner_text('#paper')

def crab(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    t=Player(p);a=t.cmd;l=t.link
    t.url('u.wind/hut3');l('labPost');l('labMap');a('labSeat',3)
    assert p.evaluate('S.tried.seat')
    for i in [7,8]:a('labSeat',i)
    p.reload();a('labSeat',14);l('labCard');a('labFold');l('labPress');l('relayPic');a('drawCrab',2);l('labPress')
    for n in [0,1,2]:
     a('labClaw',n);a('labTap')
     assert p.locator('#wtitle').inner_text().strip()
     a('close')
    p.reload();assert p.is_visible('#labTask')
    t.url('u.wind/cabbage');l('labPost');l('labSheet');a('labDetail',2);a('close')

def pond(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    t=Player(p);a=t.cmd;l=t.link
    t.url('u.wind/hutdad');l('rodPost');l('rodPond')
    a('rodSlow');t.enter('rodAct');t.enter('rodAct')
    t.enter('rodAct');t.enter('rodStep');t.enter('rodAct');a('rodKeep')
    p.reload()
    a('rodAct');l('rodBook')
    a('rodJoin',0);a('rodJoin',1)
    a('rodWall');assert p.evaluate('S.wall==="rod"')
    a('rodShow')
    p.keyboard.press('Escape');t.url('bbs.qc');l('rodPost');assert '今晚的新回复' in p.locator('#paper').inner_text()
    t.url('u.wind/hutwaves');l('waniLog');a('waniRow',1)
    t.url('fm.qc');l('waniBar');l('waniAlbum');a('waniPick');a('waniPhoto',1);a('waniPick')
    p.reload()
    t.url('fm.qc/schedule');l('waniDesk');a('waniTo',0);assert not p.evaluate('S.tasks.wani.sent')
    a('waniTo',2);a('waniSend')
    l('home');a('waniSkin',0);a('waniSkin',1);a('waniListen');a('waniStop');assert e('S.tasks.wani.sent')

def street(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('paper.qc');l('plumask');l('plumcard');c('plumsave');assert e('S.tasks.plum.error')
    c('back');r('plumask');l('plummenu');c('plumturn')
    l('plumhire');c('plumcolumn',0);c('plumcolumn',1)
    c('hide');p.reload();assert e('S.hidden&&S.tasks.plum.menu')
    c('hide',area='#tray ');r('plumhire');l('plumwalk');c('plumshop',0);c('plumshop',2)
    l('plumcard');c('plumroad',1);c('plumnumber',3);c('plumsave');assert e('S.tasks.plum.done')
    c('plumnext');r('plumask');assert '给补胎师傅' in p.inner_text('#paper')
    for i in range(3):c('plumtaste',i)
    p.reload();assert e('S.tasks.plum.taste')==2
    u('u.wind/hutplum');l('plummenu');r('plummenu')
    f('酸梅烫','酸梅汤搬哪去了')

def race(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('paper.qc');l('raceMeet');l('raceWire');c('raceSource');l('raceCert');c('raceOpen')
    l('raceProof');c('raceSubmit');assert e("S.tasks.race.notice==='missing'")
    l('raceClock');c('raceRound',0);c('raceLane',0);c('raceRound',1);c('raceLane',0)
    c('hide');p.reload();c('hide',area='#tray ');assert e('S.tasks.race.clock')
    l('raceProof');c('raceField',0);c('raceType',2);c('raceSubmit');assert e("S.tasks.race.notice==='heat'")
    c('raceType',0);c('raceField',1);c('raceType',2);c('raceSubmit');assert e('S.tasks.race.done')
    l('raceBox')
    for i in range(4):c('racePage',i)
    l('errata');r('errata')
    u('archive.qc');l('raceClock');l('raceProof');assert e('S.tasks.race.done')
    f('同哨队');r('raceMeet')

def screen(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('dv.qc');l('capNight');l('capDesk');k('#capStart','Home');c('capAlign');assert not e('S.tasks.cap.aligned')
    for _ in range(3):k('#capStart','ArrowRight')
    c('capAlign');assert e('S.tasks.cap.aligned');c('capAnswer',2);assert not e('S.tasks.cap.solved')
    c('capJump',8);k('#capHead','ArrowRight')
    c('hide');p.reload();c('hide',area='#tray ');c('capAnswer',0);assert not e('S.tasks.cap.solved')
    c('capAnswer',2);l('capCut');c('capJump',8);c('capCapture');r('capSign')
    c('capReverse');c('capCaption',1);c('capSave');assert e('!!S.tasks.cap.sig')
    p.reload();assert e('!!S.tasks.cap.sig')
    u('bbs.qc/stlBus');l('capSeat');l('capStrip');c('capPick',3);c('capUse');r('capDesk')
    f('九秒黑平');r('capNight')

def window(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('fm.qc');l('winCall');c('winChoice',1);c('winTell');assert e("S.tasks.win.error==='need'")
    l('winClass');c('winPane',0);c('winEra',1);c('winPane',1);assert e('S.tasks.win.photo')
    l('winCall');l('winBell');c('winAlign');assert e('S.tasks.win.dialError')
    l('winTap');c('winTap',1);l('winBell');c('winStep',-1);c('winAlign')
    c('hide');p.reload();c('hide',area='#tray ');assert e('S.tasks.win.timed')
    l('winKey');c('winTurn');l('winCall')
    c('winChoice',2);c('winTell');assert e("S.tasks.win.error==='mum'")
    c('winChoice',1);c('winTell');assert e('S.tasks.win.done');c('winView');assert e('S.hidden')
    c('hide',area='#tray ');l('winWave');c('winFrame',3);c('winEcho');assert e('S.tasks.win.echo')
    l('huteaves-5');r('huteaves');l('winBlue');r('winBlue')
    u('dv.qc');l('winClass');r('winClass')
    f('晚亮十份钟');r('winCall')

def banners(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('bbs.qc/migrate');l('sgnThread');l('sgnDoor');c('sgnFix');assert e('S.tasks.sgn.tried')
    c('sgnStub');l('sgnAlbum');c('sgnPhoto','S-16');l('sgnBook');c('sgnUid','04502');c('sgnFix')
    assert not e('S.tasks.sgn.done');c('hide');p.reload();c('hide',area='#tray ')
    l('sgnAlbum');c('sgnPhoto','S-17');l('sgnBook');c('sgnUid','08436');c('sgnFix');assert not e('S.tasks.sgn.done')
    c('sgnUid','04836');c('sgnFix');assert e('S.tasks.sgn.done')
    for dest in ['sgnLens','hutears','sgnLamp','sgnKeeper','hut3','hutplane']:
     l(dest,'.sgn-gallery ');r(dest);c('back');r('sgnBook')
    u('u.wind/hut3');l('sgnDoor');r('sgnDoor')
    f('签明图');r('sgnThread')

def cards(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('fm.qc');l('reuonline');l('reudesk','#r-reuonline-6 ')
    c('reurequest');assert '本人' in p.inner_text('#toast') or '主人' in p.inner_text('#toast')
    c('reupreview');assert '还空' in p.inner_text('#toast')
    for i in range(3):c('reupick',i)
    c('reuswap',0);c('reupreview');c('hide');p.reload();c('hide',area='#tray ')
    c('reupost');r('reuwall');assert e('S.tasks.reu.published')==[1,0,2]
    one=p.inner_text('.reuLetter')
    c('reuvisitor');assert '游客版' in p.inner_text('.reuWall')
    c('reureturn');l('reudesk');c('reudrop',0);c('reupick',4);c('reupreview');c('reupost')
    assert p.inner_text('.reuLetter')!=one
    l('reudesk');p.locator('.reuHistory summary').click();c('reuhistory',1);c('reupreview');c('reupost');assert p.inner_text('.reuLetter')==one
    u('nav.qc/mailbox');c('postBox',2);l('reuwall','.postRows ');r('reuwall')
    u('nav.qc/atlas');c('atlasMode','echo');l('reuwall','.at-actions ');r('reuwall')
    u('archive.qc/raceCert');l('reutable');l('reusignal')
    published=e('S.tasks.reu')
    f('三格记念页');r('reudesk');c('reuask');c('reutake');assert not e('S.tasks.reu.done')
    u('nav.qc/mailbox');c('postBox',2);assert not p.locator('.postRows [data-go=reuwall]').count()
    u('nav.qc/atlas');c('atlasMode','echo');assert not p.locator('.at-actions [data-go=reuwall]').count()
    return published

def portraits(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    for j,id in enumerate(['hutears','sgnLens','cabbage','capSeat','imprDesk','penBike','busPass','ponyRoom','arcSpoon','nctCab']):
     u('u.wind/'+id);c('profile')
     num=p.locator('.paw-card').count();assert num>=3
     t.enter('pawShow',0)
     assert p.is_visible('.paw-focus')
     p.keyboard.press('End')
     assert p.inner_text('.paw-read span')=='第 %s / %s 张'%(num,num)
     p.keyboard.press('ArrowLeft')
     if j<2:
      can=p.locator('.paw-big canvas')
      assert '2017' in can.get_attribute('data-paw-pic')
      if j==0:first=can.evaluate('c=>c.toDataURL()')
      else:assert first==can.evaluate('c=>c.toDataURL()')
     c('pawNext');p.keyboard.press('Escape')
     assert p.is_visible('#popup') and not p.is_visible('.paw-focus')
     p.keyboard.press('Escape')
     p.locator('#popup').wait_for(state='hidden')

def moth(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('dv.qc');l('guest');l('mthSlip','#r-guest-3 ');r('mthSlip')
    c('mthTurn');c('mthWing',2);assert not e('!!S.tasks.mth.paper')
    t.enter('mthWing',1);assert e('S.tasks.mth.paper')
    l('mthLens');c('mthDepth',0);t.enter('mthDepth',2);assert e('S.tasks.mth.focus')
    l('mthScene');c('mthOffer');assert not e('!!S.tasks.mth.gift')
    c('mthMove','l');k('[data-mth-art=working]','ArrowUp')
    c('mthTone',1);c('mthArm');c('mthKeep');c('mthPose',1);c('mthKeep');c('mthSize',2);c('mthKeep');assert e('S.tasks.mth.saved.length===3')
    c('mthMove','r');c('mthKeep');c('mthReplace',2)
    c('hide',area='#tray ');c('hide',area='#tray ');p.reload();c('mthRecall',0)
    c('mthOffer');assert e('S.tasks.mth.gift')
    l('guest-3');r('guest');assert p.locator('#r-guest-3 .mth-return').count()
    u('archive.qc');l('mthLens');l('mthGlass');c('mthJoin');l('mthHat');c('mthFlat');l('mthSlip');l('mthMend');c('mthMend')
    u('dv.qc');l('mthScene');c('mthGift');l('mthHands');l('mthMap');c('mthSeat',1)
    f('银幕娥影');r('mthScene');f('散场票');r('mthSlip')
    print('moth ok')

def sewing(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/hutnine');r('hutnine');l('sewair','#r-hutnine-4 ');r('sewair')
    c('sewturn',0);c('sewbag',0);assert not e("S.tasks.sew.pick")
    l('sewnews');c('sewclip');l('sewledger');t.enter('sewslip');l('sewair')
    c('sewbag',0);assert '红线' in p.locator('#paper').inner_text()
    c('sewturn',1);c('sewbag',1);assert not e("S.tasks.sew.pick")
    c('sewturn',2);c('sewbag',2);assert e("S.tasks.sew.pick")
    c('hide',area='#tray ');c('hide',area='#tray ');p.reload();assert e("S.tasks.sew.pick")
    l('sewbench');l('sewbox');c('sewtap',1);c('sewjar',1);assert not e("S.tasks.sew.jar")
    l('sewfair');c('sewloan',0);c('sewloan',2);c('sewloan',1);assert e("S.tasks.sew.loan")
    l('sewbench');l('sewbox');c('sewtap',2);c('sewjar',2);assert not e("S.tasks.sew.jar")
    c('sewtap',0);c('sewjar',1);assert e("S.tasks.sew.jar")
    l('winThread-6');l('sewbench','#r-winThread-6 ');r('sewbench')
    t.enter('sewmotif',2);t.enter('sewhue',1);c('sewink',2)
    k('[data-act=sewcell][data-val="0"]','ArrowDown');assert e("document.activeElement.dataset.val==='5'")
    c('sewcell',5);c('sewundo')
    c('sewfinish');r('winThread');assert e("S.tasks.sew.done && here().anchor==='winThread-6'")
    l('stlSoup-3','#r-winThread-6 ');r('stlSoup');l('sewshop-7');r('sewshop')
    l('winThread-6');l('sewbench');c('sewhue',0);c('sewfinish');l('sewbench');c('sewrestore',1);c('sewfinish')
    p.reload();assert e("S.tasks.sew.history.length>=2")
    l('sewbench');l('hutnine-4');r('hutnine');assert '那根针' in p.locator('#r-hutnine-4').inner_text()
    f('坐垫');r('sewbench');f('针线抱');r('sewbench')
    print('sew ok')

def pennant(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('fm.qc');l('schedule');l('weather');l('penWind');r('penWind');l('penCourt');r('penCourt')
    def drop(x):
     k('#penSlider','Home')
     for _ in range(x):k('#penSlider','ArrowRight')
     assert int(p.locator('#penSlider').input_value())==x
     t.enter('penDrop')
     if '看落点' in p.locator('[data-act=penDrop]').inner_text(): c('penDrop')
    c('penFold',0);drop(10);assert e('S.tasks.pen.caught===0')
    drop(5);assert e('S.tasks.pen.caught===1')
    c('penRound',1);c('penFold',1);drop(13);assert e('S.tasks.pen.caught===3')
    c('hide',area='#tray ');c('hide',area='#tray ');p.reload();r('penCourt')
    c('penRound',2);c('penFold',0);drop(7);assert e('S.tasks.pen.caught===7')
    for j in (1,0,2): c('penFlag',j);assert e("S.tasks.pen.flag")==j
    l('penStub');assert '换我守冰车' in p.locator('#paper').inner_text()
    l('penMeet');l('penPair');assert p.locator('.pen-photo').count()
    u('fm.qc');l('schedule');l('weather');assert '小黄鸭' in p.locator('.pen-photo').inner_text()
    u('paper.qc/raceC6');r('raceC6');l('penMeet');r('penMeet');l('penCourt');r('penCourt')
    f('2007年运动会');r('penMeet');f('天气预抱');r('penWind')
    print('pennant ok')

def impression(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    c('moveTicket','R');t.submit_photo()
    u('img.xg');l('help');l('imprLight');r('imprLight')
    c('imprPick',0);c('imprPick',2);assert not p.locator('[data-act=imprFlip]').count()
    c('imprAgain');c('imprMark');t.enter('imprPick',0);t.enter('imprPick',1)
    c('imprPick',1);c('hide',area='#tray ');c('hide',area='#tray ');p.reload();r('imprLight')
    assert e("S.tasks.impr.pick===1")
    for j in [3,3,5,4,5]: t.enter('imprPick',j)
    assert not t.active('past') and not t.active('path')
    t.enter('imprFlip');assert t.active('past') and not t.active('path')
    c('imprClip');c('imprClip');assert e("S.clips.length===1")
    c('imprTurn');assert '右端' in p.locator('.imprCard').inner_text()
    l('now');assert '右端' in p.locator('.imprCard').inner_text()
    c('imprTurn');l('imprLight');l('ledger')
    t.world('matchPrint:old');t.world('replacement')
    c('path',0);assert t.active('path')
    t.world('returnPhoto');assert e("received('image') && S.river.flags.returnedPhoto")
    u('paper.qc');l('offline');l('imprBag');r('imprBag');l('imprLight');l('offline-1');r('offline');assert e("here().anchor==='offline-1'")
    l('imprBag');l('imprRun');l('photo-4');r('photo');assert e("here().anchor==='photo-4'")
    l('imprRun');t.enter('imprInk',3);l('imprDesk');l('imprGame');l('imprPane');l('imprReturn');l('imprLight')
    f('试色挑');r('imprLight');f('六格拼图');r('imprLight')
    print('impression ok')

def verify_print(t):
    t.route('proof')
    assert not t.active('proof')
    if t.p.is_visible('[data-w=unsealTitle]'):t.world('unsealTitle')
    t.cmd('erase',1);t.world('impress')
    assert t.active('proof') and '镜头后面的人' in t.p.inner_text('.rvStamped')

def corner(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('paper.qc/raceBox');l('cnrDesk','#r-raceBox-3 ');r('cnrDesk')
    assert not e("pageAllowed(R.cnrTeacher)||pageAllowed(R.cnrThank)")
    assert not e("Q.find('老垫子',{allowed:pageAllowed}).some(h=>h.r.id==='cnrTeacher')")
    c('cnrSlip',0);assert '八月十五日' in p.inner_text('.cnrNote')
    c('cnrSlip',2);assert '图片从略' in p.inner_text('.cnrNote')
    t.enter('cnrSlip',1);c('cnrBack');c('cnrSlip',1);c('cnrShift',1)
    c('hide',area='#tray ');c('hide',area='#tray ');p.reload();assert e('S.tasks.cnr.x===-2')
    for n in [1,1,1,-1]:t.enter('cnrShift',n)
    c('cnrTime',2);c('cnrTime',0);assert not e("S.tasks.cnr.correct")
    c('cnrTime',1);assert not t.active('proof') and not e('pageAllowed(R.cnrTeacher)')
    for j in [1,2,0]:t.enter('cnrSeal',j);assert e("S.tasks.cnr.mark")==j
    assert e("Q.find('老垫子',{allowed:pageAllowed}).some(h=>h.r.id==='cnrTeacher')")
    l('cnrThank');r('cnrDesk');assert e("here().anchor==='cnrThank'")
    l('hutcoin-2','#r-cnrThank ');r('hutcoin');assert p.locator('#r-hutcoin-2 .cnrReceipt').count()==1
    l('cnrAsk','#r-hutcoin-2 ');l('cnrEdge');l('cnrSet');l('cnrOrders');l('cnrSlip');l('errata')
    l('cnrSlip');l('cnrDesk');l('sub')
    assert not p.is_visible('[data-act=original]') and not t.active('sub')
    l('seek','.proof-attachment ');r('seek');c('back');r('sub')
    # 合成的跨日档已经封版，查看留底不应打开一份新的校样。
    if e("S.ending"):
        assert not p.is_visible('[data-act=original]')
        l('proof','.proof-attachment ');r('proof')
        assert not p.locator('[data-w=impress],[data-w=unsealTitle]').count() and '旧档' in p.inner_text('#paper')
        assert not t.active('sub') and not t.active('proof') and not t.active('cite')
    else:
        t.titles('sub',True);verify_print(t);assert not t.active('cite')
    f('雨协广告');r('cnrDesk');f('谁剪了鞋');r('cnrAsk');f('复印件');r('cnrSlip')

def fishframes(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/cabbage')
    assert not p.locator('#seaart[data-fin-returned]').count()
    l('finDesk','#r-cabbage-7 ');r('finDesk')
    c('finBag',1);c('finKeep','roll');assert e("S.tasks.fin.hint==='flat'")
    c('finBag',0);c('finView',1);t.enter('finFrame',3);c('finKeep','roll');assert e("S.tasks.fin.hint==='young'")
    c('finKeep','still');c('finBag',2);c('finFrame',2);c('finKeep','roll');assert e("!S.tasks.fin.done")
    c('hide',area='#tray ');c('hide',area='#tray ');p.reload();r('finDesk');assert e('S.tasks.fin.frame===2 && S.tasks.fin.post.i===3')
    t.enter('finFrame',3);c('finKeep','roll');assert e('S.tasks.fin.done')
    l('cabbage-7');assert p.locator('#r-cabbage-7 .fin-return').count()==1
    assert p.locator('#seaart[data-fin-returned]').count();c('finSwim');c('finSwim')
    u('img.xg');l('help');l('finPeek');c('finFlip');l('finPocket');l('finDesk')
    l('finPrint');c('finPeel');l('finBox');c('finBag',1);l('finStamp');c('finShift')
    u('u.wind/hut3');l('finTurn','#r-hut3-6 ');t.enter('finNext');l('finPin');c('finPatch')
    f('黄夹仔鱼','借你一扇');r('finDesk');f('压缩包');r('finBox')

def bus(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/hutcoin');l('busNotice','#r-hutcoin-4 ');c('busFlip');l('busRide');r('busRide')
    c('busSheet');c('busFlip');c('busSheet')
    c('busBoard',1);c('busNext');c('busStay');assert '收车' in p.inner_text('#busAdvice')
    c('busWalk',4);assert '迟了' in p.inner_text('#busAdvice')
    c('busReset');c('busBoard',0);c('busNext');c('busWalk',9);c('busAgain');assert e("S.tasks.bus.stage===2")
    c('busWalk',4);t.enter('busNext');c('busSide',1);t.enter('busSide',0)
    c('hide',area='#tray ');c('hide',area='#tray ');p.reload();assert e("S.tasks.bus.stage===4")
    c('busNext');assert e('S.tasks.bus.stamps===1')
    c('busReturn');c('busBoard',0);c('busNext');c('busWalk',4);c('busNext');c('busSide',1);c('busNext')
    assert e("S.tasks.bus.stamps===3")
    c('busPose');c('busPlay');p.keyboard.press('Escape');l('busNight')
    assert '双程' in p.inner_text('#paper')
    l('busRoll');u('img.xg/imprPane');l('busGlass');l('busNight');l('busRide');r('busRide')
    p.reload();assert '双程' in p.inner_text('.bus-gift')
    f('未班车');r('busRide');f('公交时刻表');r('busRide')

def rehearse(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('dv.qc/capDesk');r('capDesk');l('rhsClass','#r-capDesk-5 ');l('rhsBoard');t.enter('rhsopen');l('rhsMark');l('rhsStage')
    c('rhskeep');c('rhsstop',0);c('rhslamp',2);c('rhsbeat',0);c('rhskeep');assert not e("S.tasks.rhs.done")
    l('rhsPaper');c('rhsfold');l('rhsStage');c('rhsstop',1);c('rhslamp',0)
    l('rhsSound');c('rhscount');c('rhscount');t.enter('rhscount');l('rhsStage')
    t.enter('rhsbeat',2);c('rhskeep');assert not e("S.tasks.rhs.done")
    c('rhsplay');c('hide',area='#tray ');c('hide',area='#tray ');p.reload()
    assert e("S.tasks.rhs.pick.join(',')==='1,0,2'")
    for n in range(3):
     c('rhsroute',n);c('rhscheck')
     k('.rhsScreen input','End')
     assert e("S.tasks.rhs.ready")
     c('rhskeep');r('rhsMark');assert e('S.tasks.rhs.seen.length')==n+1
     if n!=2:l('rhsStage')
    c('rhsswap',0);c('rhsprev');c('rhsnext');assert p.locator('.rhsScreen').count()==1
    c('rhsreset');k('.rhsScreen input','End')
    u('u.wind/capFoley');l('rhsLine','#r-capFoley-3 ');r('rhsLine')
    assert '最后一位' in p.locator('#paper').inner_text()
    l('rhsMark');assert e("S.tasks.rhs.seen.length===3")
    l('capDesk-5','.rhsLine ');r('capDesk');assert '他们全蹲桌底下学开车' in p.inner_text('#r-capDesk-5')
    l('rhsMark','#r-capDesk-5 ');r('rhsMark')
    f('星星靠战','今晚');r('rhsStage');f('木头巴士');r('rhsClass')

def addresses(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('dv.qc/capFoley');r('dead');assert '此人不存在' not in p.inner_text('#paper') and '05173' not in p.input_value('#address')
    assert p.locator('#star').is_disabled()
    u('https://else.invalid/abc');r('dead');assert 'else.invalid' not in e('JSON.stringify(S)')
    u('u.wind/05173');r('missing');assert '此人不存在' in p.inner_text('#paper')
    u('bbs.qc/photo/2180#7');r('photo');assert e("here().anchor==='photo-6'")
    addr=p.input_value('#address');assert addr.endswith('#photo-6')
    c('star');c('more');l('photo-6','#inside ');r('photo');assert e("here().anchor==='photo-6'")
    c('star');u('dv.qc/guest#guest-3');r('guest');assert e("here().anchor==='guest-3'")
    c('star');p.reload();assert e("S.stars.length===1 && S.stars[0]==='guest-3'")
    u('dv.qc/guest#photo-6');r('dead');u('dv.qc/guest/bad');r('dead')
    c('more');l('guest-3','#inside ');assert e("here().anchor==='guest-3'")
    assert p.locator('#r-guest-3.located').count()
    l('mthSlip');c('last');r('guest');assert e("here().anchor==='guest-3'")
    u('img.xg/beizhan/today.jpg');r('now');u(addr);r('photo')
    u('u.wind/hutcoin#dawn01');r('dead')

def waterline(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/hutwaves');l('spnMixer','#r-hutwaves-7 ');r('spnMixer')
    assert not e("pageAllowed(R.spnSail)")
    c('spnTag',0);assert e("S.tasks.spn.msg==='need'")
    c('spnSeal');c('spnStep',1);assert e("S.tasks.spn.pos[0]===14")
    p.locator('.spnTranscript summary').click();c('spnTag',1);assert e("S.tasks.spn.msg==='movie'")
    t.enter('spnTag',0);c('spnMeter',0);c('spnMeter',1);assert not e("S.tasks.spn.height")
    c('spnMeter',2);c('spnSide',1)
    for i in range(3): t.enter('spnStep',1)
    assert '第二下' in p.locator('[data-spn-words]').inner_text()
    c('spnClip');c('spnHead');c('spnSide',0);assert e("S.tasks.spn.pos[0]===14")
    c('folder');c('origin',0);assert e("S.tasks.spn.face===1 && S.tasks.spn.pos[1]===58")
    c('hide',area='#tray ');c('hide',area='#tray ');p.reload()
    c('spnTag',0);assert e("S.tasks.spn.msg==='mix'")
    c('spnTag',1);c('spnSeal');assert e("S.tasks.spn.done&&pageAllowed(R.spnOnAir)")
    for n in [1,0,2]:t.enter('spnPaper',n)
    l('spnOnAir');l('schedule','#r-spnOnAir ');r('schedule');assert '两种都要' in p.locator('.spnBoat').inner_text()
    l('spnSail');r('spnFold');c('spnPaper',1)
    u('archive.qc');l('register');l('spnParcel');r('spnParcel');l('spnMixer');l('deck');r('deck')
    assert not t.active('consent') and not t.active('align')
    f('节目代');r('spnMixer');f('翻面磁带');r('spnMixer')
    print('waterline ok')

def chess(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('bbs.qc/sgnBook');l('ponyStall','#r-sgnBook-5 ');l('ponyBoard');r('ponyBoard')
    c('ponyJump',12);assert e("S.tasks.pony.tip==='cup'")
    c('ponyJump',11);t.enter('ponyUndo');c('ponyHint');assert e('S.tasks.pony.hop===11')
    for n in [11,22,19]:t.enter('ponyJump',n)
    c('hide',area='#tray ');c('hide',area='#tray ');p.reload()
    assert e('S.tasks.pony.steps.length===3')
    for n in [8,1]:c('ponyJump',n)
    l('ponyRoster');c('ponyYear',22);l('ponyBoard')
    for n in [2,1]:c('ponyMail',n);assert not e('S.tasks.pony.invited')
    c('ponyMail',0);assert e('S.tasks.pony.invited');c('ponyMode',1)
    for _ in range(9):
     c('ponyHint');n=e('S.tasks.pony.hop');t.enter('ponyJump',n)
    assert e('S.tasks.pony.best===9')
    l('sgnBook-5');r('sgnBook');assert '五年才知道' in p.locator('#r-sgnBook-5').inner_text()
    u('u.wind/sgnKeeper');l('ponyInk','#r-sgnKeeper-7 ');l('ponyBoard');r('ponyBoard')
    l('ponyRule');c('ponyCup');assert e('S.tasks.pony.clear')
    u("u.wind/ponyRoom");c('ponyEar');assert e('S.tasks.pony.ear')
    u("bbs.qc/ponyStall");c('ponyDoor');assert e('S.tasks.pony.now')
    f('马走日');r('ponyInk');f('找棋有');r('ponyBoard')
    print('pony ok')

def studio(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('fm.qc/weather');l('nctWall','#r-weather-1 ');c('nctFlip');l('nctEdit')
    c('nctPad',6);c('nctSend');r('nctEdit');assert '雨来早了' in p.inner_text('#paper');c('nctUndo')
    for n in (0,7,14): t.enter('nctPad',n)
    c('nctCheck');c('nctPlay');p.wait_for_timeout(210);c('hide',area='#tray ');c('hide',area='#tray ');p.reload()
    assert e('S.tasks.nct.mix.join("")==="124000"')
    for i,n in enumerate([None,11,23,11]):
     if n:
      c('nctCopy');c('nctPad',n)
     c('nctSend');r('nctLetter')
     assert e('S.tasks.nct.saved.length')==i+1
    for i,title in enumerate(['歇一歇','檐下雨','勺碰碗','雨里一响']):
     t.enter('nctTake',i);assert title in p.inner_text('.nctMail')
    l('nctClip');assert '雨里一响' in p.inner_text('.nctFix')
    u('u.wind/hutsoup');l('nctShow','#r-hutsoup-3 ');l('nctEdit');r('nctEdit')
    f('广播据');r('nctEdit');f('深夜广播剧');r('nctEdit')
    print('nightcast ok')

def pairs(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/hut3');l('arcNew','#r-hut3-4 ');p.locator('.arc-stub summary').click();l('arcPlay');l('arcRule')
    p.locator('.arc-demo summary').click();assert '往上' in p.inner_text('.arc-demo');l('arcPlay');r('arcPlay')
    for n in [0,2,6,8]: t.enter('arcCell',n)
    assert '绕不过去' in p.inner_text('.arc-status')
    c('arcCell',2);c('arcCell',5);assert '外沿' in p.inner_text('.arc-status')
    c('arcMix');c('hide',area='#tray ');c('hide',area='#tray ');p.reload()
    assert '10 分' in p.inner_text('.arc-bar')
    for _ in range(11):
     if not p.locator('[data-act="arcHint"]').count(): c('arcMix')
     t.enter('arcHint');p.keyboard.press('Enter');p.keyboard.press('Enter')
    assert '120' in p.inner_text('.arc-bill') and e('S.tasks.arc.wins===1')
    for n in range(6):c('arcPin',n)
    l('arcLeaf');r('arcLeaf')
    u('u.wind/labWind');assert '渡船杯垫' in p.locator('#r-labWind-3').inner_text()
    l('arcPlay','#r-labWind-3 ');c('arcReplay');assert '12 对' in p.inner_text('.arc-bar')
    f('连连坎');r('arcPlay');f('网吧高分榜');r('arcNew')
    print('arcade ok')

def detour(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/hut3');assert e("stage()==='camera'") and '十五年' not in p.inner_text('#prompt') and '回到长椅' in p.inner_text('#clip')
    p.locator('#clip').click();r('camera');u('u.wind/hut3');l('finTurn','#r-hut3-6 ');r('finTurn')
    p.keyboard.press('Space');assert e('S.tasks.fin.turn===1')
    p.keyboard.press('Space');assert e('S.tasks.fin.turn===2')
    p.locator('#query').fill('水');p.keyboard.press('Space');assert e('S.tasks.fin.turn===2')
    u('u.wind/hut3');l('relayPic');c('drawCrab',3);assert p.is_visible('#pet')
    c('start',area='#tray ');c('touch',area='#drawer ');c('remember');c('close')
    c('start',area='#tray ');l('mailbox','#drawer ');r('mailbox');c('postBox',2);l('relayPic');r('relayPic')
    u('bbs.qc/photo/2180');assert e("stage()==='photo'") and '停航当天' in p.inner_text('#prompt')
    assert '七楼的小图' in p.inner_text('#clip')
    t.click('#clip');r('quote')
    print('first detour ok')

def bell(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('bbs.qc/photo/2180#7');l('cabbage','#r-photo-6 ');r('cabbage');c('greet')
    note='鱼缸左边的草\n<夏天>有一丛 & 是蓝的。'
    p.fill('#greetingText',note);c('postPick',1);p.locator('#postForm .primary').click()
    assert note in p.inner_text('.postNote') and e('S.tasks.bell.cabbage.stage===1')
    p.reload();assert e('S.tasks.bell.cabbage.stage===1')
    c('postCheck');r('mailbox');assert e("Q.doorUnread()===1")
    p.locator('#mailKey').click();assert '老贺' in p.inner_text('#wtitle');c('close')
    p.locator('#mailKey').click();r('mailbox');l('cabbage','.postRows ')
    assert e("Q.doorUnread()===0") and '扣眼' in p.inner_text('.postNote')
    t.enter('postAsk');assert e('S.tasks.bell.cabbage.stage===3')
    c('hide',area='#tray ');c('hide',area='#tray ');p.reload();assert e('S.tasks.bell.cabbage.stage===3')
    l('hut3');assert e('Q.doorUnread()===1');c('more');c('postBox',1);l('cabbage','.postRows ')
    l('finPin','.postNote ');r('finPin');c('back');r('cabbage')
    c('greet');p.fill('#greetingText','换一盆草');p.locator('#postForm .primary').click()
    assert e('S.tasks.bell.cabbage.stage===4 && Q.doorUnread()===0')
    u('u.wind/ponyRoom');c('greet');c('postPick',2);p.locator('#postForm .primary').click()
    assert '风铃' in p.inner_text('.postNote')
    c('postCheck');r('mailbox');l('ponyRoom','.postRows ');c('postAsk');c('postCheck');l('ponyRoom','.postRows ')
    p.locator('.postGo').click();assert e("here().id===R[Q.doorbell.ponyRoom[3]].page")
    u('u.wind/cabbage');c('postErase');c('close');c('postErase');c('postConfirm')
    assert not p.locator('.postNote').count() and not e('S.ink.cabbage')
    print('doorbell ok')

def pressSearch(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    f('转载','剪报排了一桌');l('reprint');l('source');l('copies');t.group_press()
    assert not p.locator('#r-copies-1').count()
    f('浮桥午讯');r('copies');assert e("here().anchor==='copies-1'&&here().all")
    assert p.locator('#r-copies-1.located mark').count()>0
    c('star');p.reload();assert p.is_visible('#r-copies-1')
    c('more');l('copies-1','#inside ');r('copies');assert e("here().anchor==='copies-1'")
    print('search after folding ok')

def notice(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    def ask(q):
     p.fill('#query',q);p.press('#query','Enter');r('search')
    ask('我的留言');c('postBox',1,area='#paper ');r('mailbox');assert e('here().postView===1')
    ask('校对信箱');l('mailbox');assert p.is_visible('[data-act=mail]')
    ask('三号机头像');l('hut3');r('hut3');c('profile');assert p.locator('.paw-card').count()>1
    c('close');f('西提气象预报');r('penWind')
    f('夜校连连看怎么玩');r('arcPlay');f('三七一六');r('seek')
    u('nav.qc/correction');c('guestSearch');assert e('S.guest')
    for q in ['我的留言','校对信箱']:
     ask(q);assert not p.locator('#paper [data-go=mailbox],#paper [data-act=postBox]').count()
    assert '公开网页' in p.inner_text('#paper')
    u('nav.qc/mailbox');assert not p.locator('#paper [data-act=mail]').count()
    print('added search tests ok')

def choir(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('dv.qc/show');l('choWait','#r-show-1 ');l('choRide');r('choRide')
    c('choPlay','example');p.wait_for_timeout(200);c('choPlay','example');assert '停在' in p.inner_text('.choWord')
    p.locator('#paper').focus()
    for n in '1232':p.keyboard.press(n)
    assert '退一拍' in p.inner_text('.choWord')
    p.keyboard.press('Backspace');p.keyboard.press('0')
    assert e("S.tasks.cho.line.join('')==='1230'")
    c('hide',area='#tray ');c('hide',area='#tray ');p.reload()
    c('choClear');assert e("!S.tasks.cho.line.length");c('choClear')
    for n in [3,2,1,0]:t.enter('choRing',n)
    assert e('S.tasks.cho.done')
    c('choSend');r('choAir');c('choPlay','gift');p.wait_for_timeout(185)
    l('huttower-5','.choReceipt ');r('huttower');assert '老师' in p.inner_text('#r-huttower-5') or '车筐里' in p.inner_text('#r-huttower-5')
    l('choRide','#r-huttower-5 ');c('choWrite')
    for n in [3,3,2,0,1]:c('choRing',n)
    c('choWrite');c('choWrite');assert e("S.tasks.cho.line.join('')==='33201'")
    c('choSlow');c('choSend');r('choAir');assert '不踩踏板' in p.inner_text('.choReceipt')
    l('show-1');assert '第一排坐了三分钟' in p.inner_text('#r-show-1')
    u('u.wind/finPin');l('choPin','#r-finPin-1 ');c('choPin');assert '蓝色居中' in p.inner_text('.choPhoto')
    l('choRide');r('choRide')
    f('合昌团');r('choRide');f('三只车铃');r('choRide');print('choir ok')

def lantern(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('bbs.qc/sgnThread');l('ltnBill','#r-sgnThread-10 ');l('ltnMarket')
    l('ltnCat');t.enter('ltnPick',0);l('ltnMint');c('ltnPick',2)
    c('hide',area='#tray ');c('hide',area='#tray ');p.reload();assert e('S.tasks.ltn.bags===3')
    l('ltnPeach');c('ltnPick',5);l('ltnWheel');c('ltnSend')
    assert e("S.tasks.ltn.hint==='cat'")
    c('ltnLift');c('ltnSend');assert e("S.tasks.ltn.hint==='missing'")
    c('ltnPick',1);c('ltnSend');assert e("S.tasks.ltn.hint==='dark'")
    c('ltnLight');t.enter('ltnTurn',1);c('ltnTurn',-1)
    c('ltnSend');assert e('S.tasks.ltn.done')
    for n in [1,0,2]:t.enter('ltnTone',n)
    for n,k0 in enumerate([0,3,4]):c('ltnFace',n);c('ltnPick',k0)
    c('ltnKeep');l('sgnLamp');r('sgnLamp');c('ltnPlay');p.wait_for_timeout(220)
    p.reload();assert e("S.tasks.ltn.saved.tone===2 && S.tasks.ltn.saved.pages.join('')==='034'")
    l('ltnMarket','#r-sgnLamp-6 ');l('ltnWheel');l('sgnThread-10');r('sgnThread')
    u('u.wind/sgnLens');l('ltnWheel','#r-sgnLens-5 ');r('ltnWheel')
    f('走马登');r('ltnWheel');f('灯笼');r('ltnBill')
    print('lantern ok')

def bookfair(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('dv.qc/mthSlip');l('bkfThin','#r-mthSlip-5 ');l('bkfMarket')
    c('bkfTurn',1);c('bkfTag');c('bkfTrade',1);assert '袋子只够' in p.inner_text('#paper')
    t.enter('bkfTurn',2);c('bkfTag');c('bkfTrade',2);assert '我等的不是' in p.inner_text('#paper')
    c('bkfTrade',1);c('bkfUndo');c('bkfTrade',1)
    c('bkfTurn',1);c('bkfTag')
    c('hide',area='#tray ');c('hide',area='#tray ');p.reload();assert e("S.tasks.bkf.step===1 && S.tasks.bkf.tag[1]===1")
    c('bkfTrade',2);c('bkfTurn',2);c('bkfTag');c('bkfTrade',3)
    c('bkfOpen');c('bkfOpen');c('bkfClaim',0);assert '二〇一〇' in p.inner_text('#paper')
    c('bkfClaim',1)
    for m in [1,2]:
     c('bkfTurn',m);c('bkfTag');c('bkfGive');r('bkfSill')
     if m==1:l('bkfMarket')
    assert e("S.tasks.bkf.planted.join('')==='21'")
    t.enter('bkfSwap',1);assert e('S.tasks.bkf.planted[0]===1')
    u('u.wind/winThread');l('bkfBag','#r-winThread-4 ');l('bkfMarket')
    f('二手书巿');r('bkfMarket');f('二手书');r('bkfMarket');print('bookfair ok')

def abacus(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('archive.qc/raceScraps');l('abcAsk','#r-raceScraps-5 ');l('abcMap');c('abcLayer',1);c('abcLayer',2);l('abcLesson')
    c('abcBead',1);c('abcCheck');assert e('S.tasks.abc.error')
    c('abcUndo');assert e('S.tasks.abc.value===0')
    for beads,value in [([10,12],7),([10,6],12),([6,1],102)]:
     for n in beads:t.enter('abcBead',n)
     assert e('S.tasks.abc.value')==value
     if value==7:
      c('hide',area='#tray ');c('hide',area='#tray ');p.reload()
     t.enter('abcCheck')
    assert e('S.tasks.abc.done')
    for m in [1,2,0]:c('abcPiece',m)
    for m in [1,36,60,102]:c('abcStop',m)
    t.key('[data-abc-walk]','Home');assert e('S.tasks.abc.pos===1')
    c('abcReplay');assert e('S.tasks.abc.done && S.tasks.abc.stage===0')
    u('u.wind/hutmap');l('abcMap','#r-hutmap-2 ');l('abcLesson')
    f('珠蒜班');r('abcLesson');f('食指上的小桥');r('abcAsk');print('abacus ok')

def papers(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/hutcoil');r('hutcoil');l('pawAsk','#r-hutcoil-1 ');l('pawLane');r('pawLane')
    c('pawPeek',1);assert '指头' in p.inner_text('.pawSays')
    c('pawPeek',4);assert '寻狗' in p.inner_text('.pawSays')
    t.enter('pawPeek',5);c('pawPeek',3);c('hide',area='#tray ');c('hide',area='#tray ');p.reload()
    assert e("S.tasks.paw.take.join('')==='53' || S.tasks.paw.take.join('')==='35'")
    l('pawSlip');r('pawSlip');assert '还差 2 张' in p.inner_text('.pawAfter')
    l('pawLane','.pawAfter ');r('pawLane');c('pawPeek',2);c('pawPeek',0)
    l('pawSlip','.pawCut ');t.enter('pawBind');c('pawPlay');p.wait_for_timeout(125);c('pawPlay')
    c('pawStep','-1');assert '第 5 格' in p.inner_text('.pawSays')
    l('pawCorners','.pawCut ');assert '第六格' in p.inner_text('.pawAfter');l('pawSlip','.pawAfter ');l('hutcoil-1','.pawCut ')
    assert '添级台阶' in p.inner_text('#r-hutcoil-1')
    l('pawSlip','.pawAfter ');l('pawLane');c('pawPaste');p.reload()
    assert e("S.tasks.paw.done&&S.tasks.paw.take.length===0")
    l('pawSlip','.pawCut ');assert '第 5 格' in p.inner_text('.pawSays')
    f('寻狗启示');r('pawTin');l('pawTag');l('ltnWheel-1');r('ltnWheel');l('pawTag-8','#r-ltnWheel-1 ');r('pawTag')
    f('寻物启事','四颗图钉');r('seek');l('pawLane','#r-seek-8 ');r('pawLane')
    f('寻猫启示','揭下来');r('pawLane')

def clockshop(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/rhsCab');l('clkWheel','#r-rhsCab-1 ');r('clkWheel');t.enter('clkPart',0);l('clkRun')
    c('clkTry');p.keyboard.press('Escape');assert '钉在原地' in p.inner_text('.clk-note')
    for name,j,tip in [('clkPart',1,'打滑'),('clkPart',2,'左帘'),('clkSock',2,'稿纸'),('clkSock',1,'低着头')]:
     c(name,j);c('clkTry');p.keyboard.press('Escape')
     assert tip in p.inner_text('.clk-note'),[tip,p.inner_text('.clk-note')]
    c('clkDial');k('.clk-knob','ArrowRight');assert '19:35' in p.inner_text('.clk-move')
    c('hide',area='#tray ');c('hide',area='#tray ');p.reload()
    assert e("S.tasks.clk.hand===7")
    c('clkTry');p.keyboard.press('Escape');t.enter('clkSeat')
    t.enter('clkPost');l('rhsCab-1');r('rhsCab')
    replies={p.inner_text('.clk-joke')}
    for n in (1,2):
     l('clkRun','.clk-letter ');c('clkFace',n);c('clkPost');l('rhsCab-1')
     replies.add(p.inner_text('.clk-joke'))
    assert len(replies)==3
    l('bkfSill-3','.clk-letter ');assert '两条眉毛' in p.inner_text('#r-bkfSill-3');l('clkPencil','#r-bkfSill-3 ');l('clkRun')
    f('闹种');r('clkRun');f('修钟');r('clkBench');f('闹钟');r('clkRun')

def noodle(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/hutmap');l('ndlSign','#r-hutmap-4 ');l('ndlMarket');r('ndlMarket')
    c('ndlServe');assert '热的' in p.inner_text('.ndlTip')
    c('ndlReset');t.enter('ndlSeat',1);c('ndlBase',0);c('hide',area='#tray ');c('hide',area='#tray ');p.reload()
    assert e('S.tasks.ndl.base[1]===0');c('ndlTop',1);c('ndlCheck')
    for choice,word in [(0,'收拢报纸'),(2,'过了当晚')]:
     c('ndlClaim',choice);c('ndlServe');assert word in p.inner_text('.ndlTip'),p.inner_text('.ndlTip')
    c('ndlFold');assert '空碗' in p.inner_text('.ndlFold')
    c('ndlClaim',1);c('ndlRim',1);k('[data-act=ndlFlower][data-val="0"]','ArrowRight')
    c('ndlServe');r('ndlShelf');assert e("S.tasks.ndl.cards[0].flower===1")
    c('ndlEdit');c('ndlRim',2);c('ndlFlower',2);c('ndlServe')
    c('ndlRecall',1);p.reload();assert e("S.tasks.ndl.cards.length===2&&S.tasks.ndl.cards[0].flower===1")
    l('hutmap-4');assert '夹在地图' in p.inner_text('#r-hutmap-4')
    u('bbs.qc/arcNew');assert '另加面' in p.inner_text('#r-arcNew-2');l('ndlColumn','#r-arcNew-2 ')
    assert '新碗' in p.inner_text('.ndlNote');l('ndlSnap');c('ndlPeek');c('ndlPeek');l('ndlMarket');l('ndlList');assert '黄瓜' in p.inner_text('.ndlSmall')
    u('paper.qc/cnrDesk');l('ndlBottom');assert '我认得' in p.inner_text('.ndlSmall');l('ndlMarket');r('ndlMarket')
    f('团构');r('ndlMarket');f('团购','团购面条');r('ndlGroup');f('南门');r('ndlMarket')

def typing(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('img.xg/finTurn');l('typAsk');r('typAsk');l('typSlip');t.enter('typLift');assert '两个都到' in p.inner_text('.typ-print');c('typLift');l('typDrive','.typ-links ');r('typDrive');l('typCopy');c('typCompare');assert 'XI AN' in p.inner_text('.typ-print')
    l('typDrive','.typ-links ');c('typLayout');c('typFocus');p.keyboard.press('q');assert '等你' in p.inner_text('.typ-prompt')
    p.keyboard.press('Enter');assert '再补' in p.inner_text('.typ-prompt');p.keyboard.press('x');p.keyboard.press('i')
    p.keyboard.press('Backspace');assert e('S.tasks.typ.pos===1');p.keyboard.type('ian');p.keyboard.press('Enter');assert e('S.tasks.typ.row===1')
    c('typKey','X');c('typKey','I');c('typKey','Space');c('hide',area='#tray ');c('hide',area='#tray ');p.reload()
    assert e('S.tasks.typ.pos===3&&S.tasks.typ.row===1')
    c('typKey','A');c('typKey','N');c('typKey','Enter');c('typFocus')
    for word in ['piao','pi ao','deng wo']:
     p.keyboard.type(word);p.keyboard.press('Enter')
    assert '两个都到' in p.inner_text('.typ-final')
    c('typSave')
    designs=set()
    for i in [None,0,1,0]:
     if i is not None:t.enter('typSplit',i);t.enter('typSave')
     designs.add(e("document.querySelector('canvas[data-typ=preview]').toDataURL()"))
    assert len(designs)==4
    l('arcKey-5','.typ-links ');r('arcKey');assert '横着放' in p.inner_text('#r-arcKey-5')
    l('typDrive','#r-arcKey-5 ');l('finTurn','.typ-links ');assert '车闸' in p.inner_text('#paper')
    l('typAsk');assert '两格空白' in p.inner_text('#paper')
    f('空格小车');r('typDrive');l('typRide');assert '老师上车了' in p.inner_text('#paper')
    f('打子游戏');r('typDrive');c('typReplay');assert e("S.tasks.typ.row===0&&S.tasks.typ.printed")
    f('打字游戏');r('typDrive')

def umbrella(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/sewshop');l('umbDrop','#r-sewshop-2 ');l('umbLetter');l('umbReel');l('umbWalk')
    c('umbShoot');c('umbShoot');t.enter('umbHint');assert '气筒' in p.inner_text('.umbHint')
    t.enter('umbTurn',1);c('umbShoot');assert e("S.tasks.umb.shots.join('')==='0'")
    l('umbLoan');assert '拿到 1 截' in p.inner_text('.umbMail');l('umbWalk','.umbMail ');t.enter('umbTrip',1);c('umbLook',5);c('umbShoot');assert '第一样看清了' in p.inner_text('.umbWords')
    c('hide',area='#tray ');c('hide',area='#tray ');p.reload();assert e("S.tasks.umb.gold===5&&S.tasks.umb.which===1")
    c('umbLook',5);assert '这一片' in p.inner_text('.umbWords');t.enter('umbTurn',2);c('umbShoot');assert e("S.tasks.umb.shots.join('')==='01'")
    c('umbTrip',2);c('umbLook',2);c('umbLook',6);t.enter('umbShoot');assert e("S.tasks.umb.shots.length===3")
    l('umbLoan','.umbFilm ');r('umbLoan')
    for i,(key,post) in enumerate([('ndlColumn','ndlColumn-5'),('sewshop','sewshop-2'),('finTurn','finTurn-6')]):
     c('umbColor',i);c('umbWho',i);t.enter('umbGive');r('umbLoan')
     assert p.locator('.umbThank').is_visible()
     l(post,'.umbTags ');r(key);assert '今日借伞' in p.inner_text('#r-'+post)
     l('umbLoan','.umbMail ');r('umbLoan')
    p.reload();assert e("S.tasks.umb.gifts.join('')==='012'")
    l('finTurn-6','.umbTags ');l('umbWalk','#r-finTurn-6 ');r('umbWalk')
    u('paper.qc/ndlColumn');l('umbLetter','#r-ndlColumn-5 ');r('umbLetter');l('umbCut');r('umbCut')
    u('img.xg/plumwalk');l('umbSketch-5','#r-plumwalk-6 ');l('umbWalk');r('umbWalk')
    f('修散');r('umbWalk');f('透明伞');r('umbWalk');f('转伞');r('umbWalk')

def marble(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/waniWash');l('mrbAsk');r('mrbAsk')
    l('mrbPhoto');c('mrbTurn','zoom');assert '木纹' in p.inner_text('#paper')
    c('back');l('mrbFind');t.enter('mrbTurn','open');l('mrbLine');c('mrbTurn','reverse');assert '蓝珠' in p.inner_text('#paper')
    l('mrbClass');l('mrbPlay');r('mrbPlay')
    c('mrbRules');c('mrbTrace');k('[data-mrb-range=power]','Home');c('mrbFire');p.wait_for_timeout(130);c('mrbAgain')
    assert e("S.tasks.mrb.won[0]===null")
    c('mrbLend');c('mrbFire');p.wait_for_timeout(90);c('mrbFire');c('mrbFire')
    c('hide',area='#tray ');c('hide',area='#tray ');p.reload()
    assert e("!!S.tasks.mrb.won[0]")
    c('settings',area='#tray ');c('motion');c('close')
    assert e('S.quiet')
    c('mrbDeck',1)
    for j in range(4):t.enter('mrbNudge','aim:1')
    t.enter('mrbFire');assert e('S.tasks.mrb.won[1]!==null')
    t.enter('mrbDeck',2);c('mrbLend');c('mrbFire');assert e('S.tasks.mrb.won[2]!==null')
    assert '三颗星缝齐了' in p.inner_text('.mrb-stitch')
    for n in range(3):
     c('mrbSelect',n);c('mrbStyle',n);c('mrbSave');assert e("S.tasks.mrb.band.idx") == n
    c('mrbWatch');l('waniWash-7','.mrb-stitch ');r('waniWash')
    assert p.locator('#r-waniWash-7 [data-mrb=gift]').count()
    l('mrbPlay','#r-waniWash-7 ');l('mrbCup');assert '一道弯' in p.inner_text('#paper')
    u('archive.qc/arcRule');l('mrbPlay','#r-arcRule-5 ');r('mrbPlay')
    f('玻离弹珠');r('mrbPlay');f('玻璃弹珠');r('mrbPlay');f('弹珠游戏');r('mrbPlay')

def moving(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('fm.qc/winCall');l('movKitchen','#r-winCall-3 ');l('movLid');c('movLid');assert e('S.tasks.mov.lid');l('movCase');r('movCase')
    c('movTag',1);c('movGo');assert '调羹' in p.inner_text('.movHint')
    t.enter('movTag',0);t.enter('movTag',3);c('movPick',5);c('movCell',5);c('movGo');assert '小圆镜' in p.inner_text('.movHint')
    c('movLift');c('movClear');c('movPick',0);c('movCell',11);assert e("S.tasks.mov.boxes[0]===null")
    c('movCell',0);c('movTurn');c('movCell',3);c('hide',area='#tray ');c('hide',area='#tray ');p.reload()
    assert e('S.tasks.mov.boxes[1][0]===3');c('movCell',8);c('movTurn');c('movCell',2);t.enter('movCell',10)
    c('movClear');c('movUndo');assert e('S.tasks.mov.boxes.filter(Boolean).length===5')
    c('movBow',1);c('movLoad',0);c('movGo');assert '卸完一车' in p.inner_text('.movHint')
    c('movLoad',1);c('movGo');r('movHouse');t.enter('movSide',1);assert e('S.tasks.mov.old');c('movBack');assert '发卡歪了' in p.inner_text('.movView');c('movBack')
    for n in [0,2]:
     c('movEdit');c('movBow',n);c('movGo')
    c('movRecall',2);p.reload();assert e('S.tasks.mov.saved.length===3')
    l('winCall-3','.movHouse ');assert p.locator('#r-winCall-3 .movAnswer').count()==1
    for url in ['bbs.qc/movSteps','u.wind/movTie','archive.qc/movTags']:
     u(url);assert p.locator('.movAnswer').count()
    f('搬家公司');r('movCase');l('movVan');assert p.locator('.movAnswer').count()
    f('行里箱');r('movCase');l('movHouse');l('ponyBoard-2','.movHouse ');l('movMug','#r-ponyBoard-2 ');l('movCase');r('movCase')

def openair(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('archive.qc/raceScraps');l('oacTicket','#r-raceScraps-1 ');t.enter('oacFlip');assert '西口' in p.inner_text('.oac-slip')
    c('oacGate',1);l('oacProject');r('oacProject')
    c('oacPlay');p.wait_for_timeout(300);p.keyboard.press('Escape')
    c('oacWhen',0);c('oacPost');assert e("S.tasks.oac.hint==='sun'")
    c('oacWhen',1);c('oacPost');assert e("S.tasks.oac.hint==='high'")
    c('oacDrop',1);c('oacDrop',1);c('oacPost');assert e("S.tasks.oac.hint==='low'")
    t.enter('oacDrop',-1);c('oacMark',96);c('oacPost');assert e("S.tasks.oac.hint==='wrong'")
    c('hide',area='#tray ');c('hide',area='#tray ');p.reload()
    assert e("S.tasks.oac.frame===96&&S.tasks.oac.height===3")
    t.enter('oacSide',1);c('oacPost');assert e("S.tasks.oac.hint==='east'")
    c('oacGate',0);c('oacStep',-1);c('oacMark',96);t.enter('oacPost');assert e("S.tasks.oac.done")
    l('raceScraps-1','.oac-kit ');r('raceScraps');assert '八只' in p.inner_text('.oac-gift')
    l('oacTicket','#r-raceScraps-1 ');l('oacProject');c('oacSide',0);c('oacStep',1);c('oacPost');assert e("S.tasks.oac.hint==='saved'&&S.tasks.oac.saved.side===0")
    l('hutplane-3','.oac-kit ');assert '小银幕' in p.inner_text('.oac-gift');l('oacWings','#r-hutplane-3 ');l('oacProject');r('oacProject')
    f('露天电映');r('oacProject');f('借我两寸天');r('oacProject');f('电影票');r('oacTicket')

def keepsakes(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    for id,page,fl,answer in [('rodLetter','kpsNib','rodLetter-3',1),('waniWash','kpsTag','waniWash-4',0),('ponyRoom','kpsSill','ponyRoom-2',1)]:
     u('u.wind/'+id);c('profile');l(page,'.kpsShelf ');r(page)
     assert not p.locator('.kpsKept').count()
     t.enter('kpsFlip');t.enter('kpsPlace',1-answer)
     assert not e("k=>!!S.tasks.kps[k].kept",page)
     c('hide',area='#tray ');c('hide',area='#tray ');p.reload()
     assert e("k=>S.tasks.kps[k].side",page)==3-answer
     c('kpsPlace',answer);assert e("k=>S.tasks.kps[k].kept",page)
     l(fl,'.kpsKept ');r(id)
     assert p.locator('#r-'+fl+' .kpsEcho').count()==1
     l(page,'#r-'+fl+' ');t.enter('kpsFlip')
     assert p.locator('.kpsKept').count()==1
     l(fl,'.kpsKept ');assert e("here().anchor")==fl
    u('nav.qc/atlas');c('atlasMode','echo')
    assert p.locator('.at-letter').count()==3
    l('waniWash-4','.at-list ');r('waniWash')
    f('铅笔套');r('kpsNib');f('取衣排');r('kpsTag');f('半块砖','两张小板凳');r('kpsSill')
    print('three keepsakes ok')

def show_stop(t,key):
    """按地图页码翻到目标卡，返回后优先沿用刚才的页码。"""
    p=t.p
    item=p.locator(f'.at-stop[data-stop="{key}"]')
    if item.is_visible():return
    pages=p.locator('.at-pages select').first
    for n in range(pages.locator('option').count()):
        pages.select_option(str(n))
        if item.is_visible():return
    raise AssertionError(('街坊图各页都没有这张卡',key))

def streetmap(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    c('start',area='#tray ');l('atlas','#drawer ');r('atlas')
    n=p.locator('.at-stop').count();assert n>=37
    c('atlasMode','more');assert p.locator('.at-blank').count()
    c('atlasMode','all');t.enter('atlasArea',4);assert e("here().atlasArea===4")
    show_stop(t,'clk');t.enter('atlasPin','clk');assert e("S.stars.includes('clkWheel')")
    c('atlasMode','star');assert p.locator('.at-stop').count()==1
    l('clkRun');r('clkRun');c('clkPart',2)
    p.locator('#paper').press('PageDown');p.wait_for_timeout(300)
    pos=e('paper.scrollTop');assert pos>100
    u('nav.qc');c('more');c('atlasContinue');r('atlas')
    assert p.locator('.at-stop').count()==1
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    c('atlasResume','clk');r('clkRun');assert abs(e("paper.scrollTop")-pos)<=3,(e('paper.scrollTop'),pos)
    c('atlasReturn','clk');r('atlas')
    c('atlasMode','new');assert p.locator('.at-stop').count()==n-1
    c('atlasArea',3);c('atlasDraw');assert e("here().id!=='atlas'")
    p.keyboard.press('Alt+ArrowLeft');r('atlas')
    assert e("here().atlasArea===3&&here().atlasMode==='new'")
    u('u.wind/hutmap');l('atlas');r('atlas')
    c('atlasMode','star');c('atlasPin','clk');assert not e("S.stars.includes('clkWheel')")
    c('atlasMode','all');show_stop(t,'kpsTag');l('kpsTag');t.enter('kpsFlip');t.enter('kpsPlace',0);c('atlasReturn','kpsTag')
    c('atlasMode','echo');l('waniWash-4','.at-actions ');r('waniWash')
    u('街防图');r('search');l('atlas');r('atlas')
    c('star');u('nav.qc/correction');c('guestSearch');u('nav.qc/atlas');r('atlas')
    assert p.locator('#star').is_disabled() and p.inner_text('#star')=='☆'
    c('more');assert not p.locator('#inside [data-act=history],#inside [data-act=restore],#inside [data-act=star],#inside .shelf').count();c('close')
    assert not p.locator('.at-letter,.at-tab,.at-book,.at-again').count()
    show_stop(t,'kpsTag');l('kpsTag');assert not p.locator('.kpsKept,.kpsOptions,[data-act=kpsFlip]').count()
    c('exitGuest');u('nav.qc/atlas');c('atlasMode','echo');assert p.locator('.at-letter').count()
    assert e('Object.keys(S.clues).length===0')
    print('street map filters, continue, return, guest and feedback ok')

def districts(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('nav.qc')
    l('atlas');r('atlas')
    expected=e('Q.atlasEntries().map(r=>r.key)')
    assert len(expected)==111
    seen=[]
    for i in range((len(expected)+11)//12):
     if i:c('atlasPage',i)
     rows=p.locator('.at-stop:visible').evaluate_all("""cards=>cards.map(card=>[card.dataset.stop,card.querySelector('.at-title').dataset.go,card.querySelector('.at-play').dataset.go])""")
     assert [key for key,_,_ in rows]==expected[i*12:i*12+12],(i,rows)
     for key,source,play in rows:
      seen.append(key)
      for id,cls in [(source,'title'),(play,'play')]:
       p.locator(f'.at-stop[data-stop="{key}"] .at-{cls}').click();r(e('id=>R[id].page',id))
       assert '值班席的页面' not in p.inner_text('#paper') and not p.locator('.error404').count()
       assert p.locator(f'.at-tail [data-val="{key}"]').count()==1,id
       if cls=='title':
        assert e('k=>Q.streetAt()?.key===k && !Q.streetAt().more && !Q.streetAt().echo',key),(key,id)
        t.enter('watchStory',key)
       assert e('k=>Q.streetAt()?.key===k && Q.streetAt().more',key),(key,id)
       c('atlasReturn',key);r('atlas')
       assert p.is_visible(f'.at-stop[data-stop="{key}"]') and p.locator('.at-pages select').first.input_value()==str(i)
       assert e('([key,id])=>S.tasks.atlas.book[0].key===key&&S.tasks.atlas.book[0].id===id',[key,id])
    assert seen==expected
    c('atlasMode','more');assert p.locator('.at-stop').count()==len(seen)
    print('both links and return passed, total',len(seen)*2)

def postcards(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('bbs.qc/copies');l('pcdQueue','#r-copies-11 ');r('pcdQueue')
    l('pcdPair');t.enter('pcdSnap');assert '太低' in p.inner_text('.pcd-message')
    for j in range(3):t.enter('pcdMove',-1)
    c('pcdSnap');assert '太高' in p.inner_text('.pcd-message')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ');assert e('S.tasks.pcd.offset===-1')
    t.enter('pcdMove',1);c('pcdSnap');assert e('S.tasks.pcd.pair')
    l('pcdQueue','.pcd-align ');assert '袜子' in p.inner_text('.pcd-joined')
    l('pcdPost','.pcd-joined ');r('pcdPost')
    c('pcdSend');assert '还差' in p.inner_text('.pcd-message')
    t.enter('pcdFlip',1);c('pcdSample')
    line='桥边的灯还亮着吗？ <纸船> & 玻璃'
    p.fill('#pcdWords',line);p.reload()
    assert p.input_value('#pcdWords')==line
    cards=[]
    for view in range(3):
     for dest,id in enumerate(['abcLesson-8','raceC6-3','hutmap-3']):
      c('pcdView',view);c('pcdTo',dest);c('pcdMark',3 if view==0 else dest)
      c('pcdSend');assert not e('S.tasks.pcd.list[0].back')
      if not dest:p.reload();assert not e('S.tasks.pcd.list[0].back')
      l(id,'.pcd-wait ');assert e('S.tasks.pcd.list[0].back')
      assert p.locator('#r-'+id+' .pcd-received').count()==1
      img=p.locator('.pcd-return .pcd-art canvas').first
      cards.append(img.evaluate('c=>c.toDataURL()'))
      if not dest and not view:assert line in p.inner_text('.pcd-user')
      c('pcdWall');assert e("S.wall==='pcd'&&$('sky').width===272")
      if not dest:p.reload();assert e("S.wall==='pcd'&&$('sky').width===272")
      l('pcdPost','.pcd-return ');r('pcdPost');c('pcdNew')
    assert len(set(cards))==9 and e('S.tasks.pcd.list.length===9')
    c('pcdRead',8);assert line in p.inner_text('.pcd-user')
    l('abcLesson-8','.pcd-table ');c('pcdRead',5);assert '柳岸' in p.inner_text('.pcd-received')
    c('settings',area='#tray ');c('wall','sky');assert e("S.wall==='sky'");c('close')
    u('archive.qc/abcLesson');l('pcdPair','#r-abcLesson-8 ');l('pcdPost');r('pcdPost')
    u('nav.qc/correction');c('guestSearch');u('fm.qc/pcdPost')
    assert not p.locator('.pcd-user,.pcd-file,.pcd-send,#pcdWords').count()
    u('archive.qc/abcLesson');assert not p.locator('.pcd-return').count()
    c('exitGuest');u('paper.qc/raceC6');l('pcdSix','#r-raceC6-3 ');l('pcdPost')
    f('明信遍','各画一岸 · 江边');r('pcdPost');f('邮局','明信片在江里');r('pcdQueue');f('花戳盒');r('pcdStamp')
    print('postcards passed, 9 pairings + 4 stamps')

def milk(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/movTie');l('mlkErr','#r-movTie-4 ');r('mlkErr');l('mlkRound');r('mlkRound')
    c('mlkCheck');assert '空瓶' in p.inner_text('.mlkHint')
    c('mlkPick',1);c('mlkBox',1);assert e("S.tasks.mlk.stock[1]==='00'")
    t.enter('mlkPick',0);c('mlkBox',0);c('mlkBox',1);c('mlkBox',1)
    c('mlkPick',2);c('mlkBox',2);c('mlkUndo')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ');assert e("S.tasks.mlk.stock.join('')===''")
    t.enter('mlkPick',1);c('mlkBox',0);c('mlkCheck');assert '白帆' in p.inner_text('.mlkHint')
    c('mlkUndo');c('mlkPick',1);c('mlkBox',1);c('mlkBox',2)
    c('mlkPick',2);c('mlkBox',1);c('mlkCheck');assert e('S.tasks.mlk.stage===1')
    for n in [0,1]:
     c('mlkPiece',n);t.enter('mlkJoin');assert e('S.tasks.mlk.stage===1')
    c('mlkPiece',2);c('mlkJoin');c('mlkBack');t.enter('mlkJoin')
    for n in (0,1,3):
     c('mlkKey',n);assert not e("S.tasks.mlk.done")
    c('mlkKey',2);assert e('S.tasks.mlk.done')
    for n in [1,0,2]:t.enter('mlkPin',n)
    c('mlkAgain');t.enter('mlkRecall');p.reload();assert e('S.tasks.mlk.stage===3&&S.tasks.mlk.pin===2')
    u('bbs.qc/movSteps');l('mlkRound','#r-movSteps-6 ');r('mlkRound');l('mlkErr');r('mlkErr')
    f('牛奶箱');r('mlkRound');f('送牛乃');r('mlkRound');f('送奶车');r('mlkRound')
    print('milk ok')

def booth(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('paper.qc/choPress');l('bthRoll','#r-choPress-2 ');r('bthRoll');l('bthBox');r('bthBox')
    c('bthTry');assert e('S.tasks.bth.hint==="lid"')
    c('bthLid')
    for j in [1,2]:
     c('bthWho',j);t.enter('bthTry');assert not e('S.tasks.bth.solved')
    c('bthWho',0);c('bthTry');assert e('S.tasks.bth.solved')
    c('bthSend');assert e("S.tasks.bth.hint==='short'")
    for i in range(4):
     t.enter('bthSky',i);c('bthSeat');c('bthSwap');c('bthMood');c('bthStamp',i+1);c('bthMove')
     if i==2:
      lens=p.locator('[data-bth=lens]');lens.scroll_into_view_if_needed();a=lens.bounding_box()
      p.mouse.move(a['x']+36,a['y']+24);p.mouse.down()
      p.mouse.move(a['x']+a['width']*.7,a['y']+a['height']*.25,steps=8);p.mouse.up()
      j=e("S.tasks.bth.draft.x");lens.press('Shift+ArrowLeft');assert e('S.tasks.bth.draft.x')<j
      c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
     t.enter('bthSnap')
    c('bthPick',1);c('bthStamp',6);c('bthSend');assert e('S.tasks.bth.hint==="edit"')
    c('bthSnap');t.enter('bthSend');assert e('S.tasks.bth.done')
    l('bthStrip','.bth-reward ');r('bthStrip')
    for i in range(4):
     c('bthBig',i);assert p.is_visible('#popup');p.keyboard.press('ArrowRight');p.keyboard.press('ArrowLeft');p.keyboard.press('Escape')
    l('bthBox');c('bthAgain');c('bthCopy');assert e('S.tasks.bth.shots[1].stamp===6')
    l('choPress-2','.bth-reward ');assert p.locator('#r-choPress-2 .bth').count()
    u('u.wind/choSeat');assert p.locator('#r-choSeat-7 .bth').count()
    l('bthCat','#r-choSeat-7 ');t.enter('bthSeam');l('bthRoll');r('bthRoll')
    f('汽水摊大头贴');r('bthBox');f('大头帖');r('bthBox');f('拍照亭');r('bthBox')
    print('booth ok')

def kite(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('fm.qc/penAir');l('ktfCast');l('ktfFly');r('ktfFly')
    c('ktfSnap');assert not e("S.tasks.ktf?.photo")
    t.enter('ktfOut');p.wait_for_timeout(120);c('hide',area='#tray ')
    stamp=e('JSON.stringify(S.tasks.ktf)');p.wait_for_timeout(180);assert e('JSON.stringify(S.tasks.ktf)')==stamp
    c('hide',area='#tray ');t.enter('ktfAgain')
    if not e("S.tasks.ktf.step||S.quiet"):c('ktfStep')
    c('ktfShape',1);t.enter('ktfSky')
    for _ in range(3):k('.ktf-field','ArrowUp')
    k('.ktf-field','Space');assert e('!!S.tasks.ktf.photo')
    p.reload();assert e("S.tasks.ktf.turn===3&&S.tasks.ktf.photo!==null")
    for _ in range(3):k('.ktf-field','ArrowDown')
    c('ktfSave');assert e('!!S.tasks.ktf.card')
    l('penAir','.ktf-link ');r('penAir')
    for id in ['penAir','abcMap-2','pawPin-9']:
     u(e("id=>address(id)",id));assert p.locator('[data-ktf=gift]').count(),id
     if id=='abcMap-2':l('ktfPrint','#r-abcMap-2 ');r('ktfPrint');c('ktfFlip')
     if id=='pawPin-9':l('ktfTail','#r-pawPin-9 ');r('ktfTail')
    f('三点过江');r('ktfFly');c('ktfAgain');c('ktfShape',0);assert e('!!S.tasks.ktf.card')
    f('放风争');r('ktfFly');f('风筝');r('ktfFly');print('kite ok')

def tangram(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('img.xg/capSign');l('tgmClub','#r-capSign-1 ');r('tgmClub');l('tgmFoil','#r-tgmClub-7 ')
    t.enter('tgmPeek');assert '粉色' in p.inner_text('.tgm-frame');c('tgmPeek')
    l('tgmPlay');r('tgmPlay')
    c('tgmNext');c('tgmDrop');assert '拼不满' in p.inner_text('.tgm-line')
    p.locator('.tgm-board').press('ArrowLeft');p.locator('.tgm-board').press('Enter');assert e("S.tasks.tgm.boards[0].slots[0]>=0")
    c('tgmPick',0);c('tgmUndo');c('tgmClear');c('tgmPick',4);c('tgmFlip');c('tgmTurn')
    p.locator('.tgm-board').click(position={'x':25,'y':70})
    c('tgmPick',0)
    for j in range(4):
     c('tgmMode',j)
     for i in range(7):
      c('tgmHelp');t.enter('tgmDrop')
      if j==1 and i==2:
       c('hide',area='#tray ');p.reload();c('hide',area='#tray ');r('tgmPlay');assert e("S.tasks.tgm.boards[1].slots[2]>=0")
     assert e("!!S.tasks.tgm.album["+str(j)+"]")
     c('tgmTint');t.enter('tgmWear');assert e("S.tasks.tgm.tag==="+str(j))
     if j==1:assert '方脸' in p.inner_text('.tgm-line') or '挂好了' in p.inner_text('.tgm-line')
     c('tgmLook');r('tgmClub');assert p.locator('.tgm-own canvas').count()==1
     c('tgmRemove');assert not p.locator('.tgm-own canvas').count()
     l('tgmPlay')
    c('tgmMode',1);c('tgmClear');c('tgmPick',3);c('tgmNext');c('tgmDrop')
    for i in range(6):
     c('tgmHelp');c('tgmDrop')
    assert e("S.tasks.tgm.printed[1].length===2")
    assert '前腿' in p.inner_text('.tgm-line')
    c('tgmLoad',0);assert '方脸' in p.inner_text('.tgm-line')
    c('tgmLoad',1);p.reload();l('tgmYard-3','.tgm-slip ');r('tgmYard')
    assert p.locator('.tgm-two canvas').count()==2
    l('tgmPlay','.tgm-mail ');c('tgmWear')
    u('u.wind/bthIce');l('tgmRule','#r-bthIce-2 ');l('tgmPlay');r('tgmPlay')
    f('七巧版');r('tgmPlay');f('图签铺');r('tgmPlay');f('七巧板');r('tgmPlay')
    print('tangram ok')

def pocket(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/arcKey');l('pktCase','#r-arcKey-4 ');c('pktLiner');l('pktPlay');r('pktPlay')
    for n in [0,1]:
     c('pktDisk',n);t.enter('pktRead');assert e('!S.tasks.pkt.stage')
    c('pktDisk',2);c('pktRead');c('pktBed');c('pktOpen');c('pktFold');t.enter('pktOpen');c('pktPat')
    c('pktCare',0);c('pktFeed',2);assert e("S.tasks.pkt.hint==='dish'")
    for i in [0,1]:
     if i:c('pktCare',0)
     t.enter('pktFeed',i)
    c('pktWear',0);c('pktHome');assert e("S.tasks.pkt.done&&S.tasks.pkt.home===0")
    c('pktCare',1);c('pktCatch');assert e("S.tasks.pkt.hint==='drop'")
    c('pktStep',-1);t.enter('pktCatch');c('hide',area='#tray ');p.reload();c('hide',area='#tray ');assert e('S.tasks.pkt.score[1]===1')
    c('pktCare',1);c('pktStep',1);c('pktStep',1);c('pktCatch')
    c('pktWear',1);c('pktHome');assert e('S.tasks.pkt.home===1')
    c('pktCare',2);c('pktSleep');assert e("S.tasks.pkt.hint==='dark'")
    c('pktLamp',0);c('pktLamp',2);c('pktSleep')
    c('pktCare',2);c('pktLamp',2);c('pktLamp',1);c('pktSleep')
    for i in [2,3]:
     c('pktWear',i);t.enter('pktHome');assert e('S.tasks.pkt.home==='+str(i))
    c('pktPause')
    l('pktTin','.pkt-gift ');r('pktTin');assert p.locator('[data-pkt-page=pktTin]').count()
    u('archive.qc/arcRule');l('pktList','#r-arcRule-6 ');r('pktList');l('pktPlay');r('pktPlay')
    f('软盘宠物');r('pktPlay');f('电子宠物雨兜');r('pktPlay');f('电子宠勿');r('pktPlay')
    print('pocket ok')

def salvage(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('fm.qc/mlkWake');l('slvSail','#r-mlkWake-3 ');l('slvGone');l('slvYard');l('slvPickup');l('slvBeam');r('slvBeam')
    c('slvTake');assert not e('S.tasks.slv.taken')
    slider=p.locator('[data-slv-slide]')
    slider.press('Home')
    for i in range(10):slider.press('ArrowRight')
    c('slvTake');assert '红线' in p.inner_text('.slvHint')
    c('slvRod',1);c('slvPack',1)
    for i in range(3):t.enter('slvMove',-1)
    c('slvTake');assert '左' in p.inner_text('.slvHint')
    c('slvPack',2);c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e("S.tasks.slv.pack===2&&S.tasks.slv.at===7")
    for i in range(3):slider.press('ArrowRight')
    t.enter('slvTake');assert e('S.tasks.slv.taken')
    for n in range(3):
     c('slvCover',n);c('slvIron',1);t.enter('slvIron',2);assert e('S.tasks.slv.done&&S.tasks.slv.saved==='+str(n))
    c('slvAgain');c('slvRecall');p.reload();assert e('S.tasks.slv.mask===3&&S.tasks.slv.saved===2')
    u('archive.qc/mrbPlay');l('slvBeam','#r-mrbPlay-1 ');r('slvBeam');l('mrbPlay-1');r('mrbPlay')
    f('挪秤砣');r('slvBeam');f('旧熨斗');r('slvBeam');f('称砣');r('slvBeam')
    print('salvage ok')

def callbox(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('paper.qc/abcNews');l('cbxNote','#r-abcNews-2 ');r('cbxNote');l('cbxBox');r('cbxBox')
    c('cbxHook');assert '插卡' in p.inner_text('.cbx-note')
    t.enter('cbxCard');c('cbxDigit',9);assert '摘机' in p.inner_text('.cbx-note')
    c('cbxHook');c('cbxDigit',9);c('cbxDigit',9);assert '空线' in p.inner_text('.cbx-say')
    c('cbxDigit','*');assert e("S.tasks.cbx.code==='9'")
    c('cbxDigit','#');assert e("!S.tasks.cbx.code")
    c('cbxDigit',3);c('cbxDigit',2);t.enter('cbxAnswer',0)
    c('cbxCard');assert '挂机' in p.inner_text('.cbx-note')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ');assert e("S.tasks.cbx.notes[0]===0")
    p.locator('.cbx-grid').press_sequentially('542761')
    c('cbxHook');c('cbxCard');assert e('S.tasks.cbx.saved.join("")==="010"')
    for i in range(8):
     choice=[(i>>j)&1 for j in range(3)]
     p.locator('.cbx-grid').press_sequentially('ch'+''.join(x+str(y+1) for x,y in zip(['32','54','76'],choice))+'hc')
     assert e('S.tasks.cbx.saved')==choice
    l('ktfWind-4','.cbx-box ');r('ktfWind');l('cbxWind','#r-ktfWind-4 ');r('cbxWind');l('cbxBox')
    l('cbxHole');c('cbxFlip','shine');l('cbxCard');c('cbxFlip','back');l('cbxRing');assert p.locator('[data-cbx=saved]').count()
    f('长脖子的晚饭');r('cbxBox');f('公共电话亭');r('cbxBox');f('电话停');r('cbxBox')
    print('callbox ok')

def tangramAlbum(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('bbs.qc/tgmPlay');r('tgmPlay')
    recipes=[[[0,1,2,0,0,0,0],[0,1,2,1,0,0,0],[0,1,3,0,0,0,0],[0,1,-2,0,0,0,0],[0,1,-2,1,0,0,0],[-1,2,-2,0,0,0,0],[-1,2,-2,1,0,0,0]],[[0,0,-1,0,0,0,0],[0,1,0,0,0,0,0]],[[2,0,1,0,0,0,0],[2,0,2,0,0,0,0]],[[0,1,-3,0,0,0,0],[0,1,-3,1,0,0,0],[0,-1,-2,0,0,0,0],[0,-1,-2,1,0,0,0],[-4,1,0,0,0,0,0],[-4,1,0,1,0,0,0],[-4,-1,3,0,0,0,0],[-4,-1,3,1,0,0,0]]]
    for m,paths in enumerate(recipes):
     c('tgmMode',m)
     for n,path in enumerate(paths):
      if n:c('tgmClear')
      e("""steps=>{
       const click=k=>paper.querySelector('.tgm [data-act=tgm'+k+']').click();
       for(const n of steps){
        for(let j=0;j<Math.abs(n);j++)click(n>0?'Next':'Prev');
        click('Drop')
       }
      }""",path)
      assert p.locator('.tgm-spread > button').count()==n+1,(m,n,path)
     p.reload()
     for n in range(len(paths)):
      t.enter('tgmLoad',n)
      assert e("S.tasks.tgm.album["+str(m)+"].join()===S.tasks.tgm.printed["+str(m)+"]["+str(n)+"].join()")
    assert e("S.tasks.tgm.printed.map(q=>q.length)")==[7,2,2,8]
    print('tangram album of 19 passed')

def jukebox(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/rodPond');l('jukMelon','#r-rodPond-5 ');l('jukPlay');r('jukPlay')
    c('jukSend');assert '空' in p.inner_text('.juk-response')
    t.enter('jukSelect',3);assert '信封' in p.inner_text('.juk-note')
    c('jukFlip');c('jukSelect',2);c('jukFlip');assert e('S.tasks.juk.four&&S.tasks.juk.cut===3')
    c('jukPlay');p.wait_for_timeout(450);assert e('S.tasks.juk.at>0')
    k('[data-juk=seek]','ArrowRight');p.wait_for_timeout(250)
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ');r('jukPlay')
    assert e('S.tasks.juk.at>1') and '继续' in p.inner_text('[data-act=jukPlay]')
    c('settings',area='#tray ');c('mute');c('close')
    c('jukRestart');p.wait_for_timeout(330);assert e('Q.audio.count===0&&S.tasks.juk.at>0');t.enter('jukPlay')
    c('jukAdd');c('jukAdd');assert '已经有' in p.inner_text('.juk-response')
    for i in [1,2,0]:
     t.enter('jukSelect',i);t.enter('jukAdd')
    assert '写满' in p.inner_text('.juk-response')
    c('jukRemove',1);c('jukAdd');c('jukUp',2);assert e("S.tasks.juk.order.join('')==='302'")
    c('jukList');p.wait_for_timeout(330);k('[data-juk=seek]','End');p.wait_for_timeout(450);assert e("S.tasks.juk.cut===0")
    c('jukNext');assert e('S.tasks.juk.cut===2')
    c('jukPlay')
    for n,id in enumerate(['rodPond-5','nctWall-1','ktfCast-10']):
     c('jukTo',n);c('jukSend');l(id,'.juk-check ');assert p.locator('.juk-stub canvas').count()==3
     c('jukRecall',n);r('jukPlay');c('jukUp',1)
    u('fm.qc/nctWall');l('jukPair','#r-nctWall-1 ');l('jukPlay');r('jukPlay')
    u('fm.qc/ktfCast');l('jukFlat','#r-ktfCast-10 ');l('jukMenu');c('jukPaper');c('jukFrom')
    assert e('S.tasks.juk.cut===2')
    c('jukFlip');assert e('S.tasks.juk.cut===3')
    f('点唱机');r('jukPlay');f('歌单');r('jukPlay');f('点倡机');r('jukPlay')
    print('jukebox ok')

def ballot(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('dv.qc/choWait');l('votDust','#r-choWait-3 ');l('votPoll');r('votPoll')
    c('votPick',2);assert not e("S.tasks.vot.done");t.enter('votVote')
    assert e("S.tasks.vot.done&&S.tasks.vot.vote===2")
    assert '十六' in p.inner_text('.vot-alert')
    c('votInner',0);c('votInner',1)
    l('radio','.vot-people ');c('votLift');assert e("S.tasks.vot.open")
    c('votSide');c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e("S.tasks.vot.inside&&!S.tasks.vot.open")
    c('back');r('votPoll')
    for i in [0,1]:
     c('votPick',i);c('votVote');assert e("S.tasks.vot.vote==="+str(i))
    c('votUndo');assert not e("S.tasks.vot.done||Q.hasEcho('rodSound-4')")
    u('fm.qc/rodSound');l('votSmall','#r-rodSound-4 ');l('votLining');c('votTurn','lining');c('back');l('votFoot');c('votTurn','run');c('back');l('votPoll');c('votPick',2);c('votVote')
    l('rodSound-4','.vot-people ');c('votTiny');assert e("S.tasks.vot.mouse")
    f('网页投票');r('votPoll');f('投瓢');r('votPoll');f('收音机穿哪件');r('votPoll')
    print('ballot ok')

def hometape(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('dv.qc/choStrip');l('vcrTail','#r-choStrip-7 ');l('vcrWatch');r('vcrWatch')
    for i in [0,1]:
     c('vcrChannel',i);c('vcrRun');p.wait_for_timeout(330);c('vcrRun');c('vcrKeep');assert not e('S.tasks.vcr.done')
    c('vcrChannel',2);c('vcrKeep');assert not e('S.tasks.vcr.picked')
    t.enter('vcrStep',-1);c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    c('vcrStep',-1);c('vcrKeep');assert e("S.tasks.vcr.picked")
    c('vcrAnswer',0);assert not e('S.tasks.vcr.done')
    t.enter('vcrAnswer',1);assert e("S.tasks.vcr.done")
    l('vcrPrint');r('vcrPrint')
    for i in [0,1,2]:t.enter('vcrTrim',i)
    l('vcrVest');assert p.locator('[data-vcr=award]').count()
    u('u.wind/ndlFan');l('vcrKnob','#r-ndlFan-4 ');l('vcrWatch');r('vcrWatch')
    for i in range(3):
     c('vcrChannel',i);c('vcrStep',1);c('vcrKeep');assert e("S.tasks.vcr.saved==="+str(i))
    u('u.wind/vcrPear');assert p.locator('[data-vcr=kept]').count()
    f('家用录像');r('vcrWatch');f('录象带');r('vcrWatch');f('遥控器');r('vcrKnob');l('vcrWatch')
    print('hometape ok')

def ringtoss(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('paper.qc/cbxRing');l('tosPlum','#r-cbxRing-7 ');l('tosPhoto');l('tosStand');r('tosStand')
    def toss():
     t.enter('tosThrow');p.locator('.tosFlying').wait_for(state='detached',timeout=3500)
    c('tosReset');toss();assert e('!S.tasks.tos.won.length')
    button=p.locator('[data-act=tosHold]');button.focus();p.keyboard.down('Space');p.wait_for_timeout(130);p.keyboard.press('Escape');p.keyboard.up('Space')
    for i in range(6):
     c('tosAim',i);c('tosSet',30 if i<3 else 75);toss()
     assert e('S.tasks.tos.won.includes('+str(i)+')')
     if i==2:
      c('hide',area='#tray ');p.reload();c('hide',area='#tray ');r('tosStand')
    for i in range(6):
     c('tosBag',i);assert e("S.tasks.tos.bag==="+str(i))
    c('tosReset');p.reload();assert e("S.tasks.tos.won.length===6")
    u('bbs.qc/ltnWheel');l('tosStand','#r-ltnWheel-8 ');l('cbxRing-7');r('cbxRing')
    f('庙会套圈');r('tosStand');f('套卷');r('tosStand');f('套圈');r('tosStand')
    print('ringtoss ok')

def den(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('nav.qc');l('den');r('den')
    assert e('S.tasks.den.visits===1') and p.locator('.den-print').count()==3
    for i in [1,3,0,2]:t.enter('denSky',i)
    c('denPick',2);k('[data-act="denPick"][data-val="2"]','ArrowRight')
    assert e('here().denPlace===3')
    c('denPut','leaf');c('denPick',4);c('denPut','mug')
    assert e("S.tasks.den.row.join(',')===',,fan,leaf,mug'")
    c('denAway');c('denPick',1);c('denPut','mug');c('denEdit')
    p.fill('#denGreeting','<s>留盏灯</s> & 给你');p.click('#denForm .primary');p.reload();r('den')
    assert '<s>留盏灯</s>' in p.inner_text('.den-note') and not p.locator('.den-note s').count()
    assert e('S.tasks.den.sky===2 && S.tasks.den.visits===1')
    c('denNext');l('jukPlay');c('jukAdd');c('jukSend');u('nav.qc');c('more');l('den');r('den')
    assert e('S.tasks.den.visits===2');c('denPick',0);c('denPut','juk')
    assert '薄荷柠檬水' in p.inner_text('.den-info')
    c('denFrame');c('denFrame')
    l('jukTea');r('jukTea');p.keyboard.press('Alt+ArrowLeft');r('den')
    l('rodPond-5','.den-info ');r('rodPond')
    assert e("here().anchor==='rodPond-5'")
    u('我的小乌');l('den');c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e("S.tasks.den.row[0]==='juk'&&S.tasks.den.frame===2&&S.tasks.den.visits===3")
    u('nav.qc/correction');c('guestSearch');u('u.wind/me')
    assert not p.locator('#denView').count() and '留盏灯' not in p.inner_text('#paper')
    u('我的小屋');assert not p.locator('#paper [data-go=den]').count()
    u('u.wind/roll');r('roll');c('exitGuest');u('我的主页');l('den');l('home')
    print('den room, memo, item moves, weather, keepsake, re-open, guest ok')

def roll(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('nav.qc');l('roll');r('roll')
    assert p.locator('.roll-card').count()==8
    c('rollNext');assert e('here().rollPage===2');c('rollPrev');p.select_option('#rollJump','3')
    assert e('here().rollPage===3')
    k('.roll-card button','ArrowLeft');assert e('here().rollPage===2')
    p.fill('#rollQuery','柠檬水');p.select_option('#rollField','avatar')
    p.select_option('#rollYear','2012');assert p.locator('[data-roll-id=jukTea]').count()==1
    p.select_option('#rollYear','2019');assert p.locator('.roll-empty').count()
    c('rollAnyYear');p.reload();r('roll');assert p.locator('.roll-chosen').get_attribute('title')=='2012 薄荷柠檬水'
    c('profile','小茶船');assert '小茶船' in p.inner_text('#popup');c('close')
    c('rollCircle','jukTea');assert e("here().rollWho==='jukTea'")
    c('rollSide');assert '列为好友' in p.inner_text('.roll-circle')
    c('rollBack');r('roll');l('jukTea');r('jukTea');p.keyboard.press('Alt+ArrowLeft');r('roll')
    assert p.input_value('#rollQuery')=='柠檬水'
    c('rollClear');p.fill('#rollQuery','公用 黄猫');p.press('#rollQuery','Enter')
    assert p.locator('.roll-card').count()>=2
    u('通迅录');l('roll');r('roll');u('@小茶船');c('rollFind');r('roll')
    assert p.input_value('#rollQuery')=='小茶船';c('author','小茶船');r('search');l('jukTea','.den-way ')
    u('nav.qc/correction');c('guestSearch');u('电子名片');l('roll');r('roll')
    assert not p.locator('#paper [data-go=den]').count()
    l('hut3');r('hut3')
    print('roll avatar year previous friend, shared image, public mode ok')

def posters(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    sites=e('Object.keys(Q.sites)')
    visible=0
    for site in sites:
     u('nav.qc');l(site);r(site)
     targets=e("Array.from(paper.querySelectorAll('.sf-card'),l=>l.dataset.go)")
     assert len(targets)==3,(site,targets)
     assert e("""()=>(Q.more[here().id]||[]).filter(([id])=>!R[id]||pageAllowed(R[id])).every(([id])=>Array.from(paper.querySelectorAll('[data-go]')).some(l=>l.dataset.go===id))"""),site
     for dst in targets:
      page,anc=e("x=>[R[x].page,x===R[x].page?'':x]",dst)
      l(dst,'.sf ');r(page);assert e('here().anchor')==anc;visible+=1
      p.keyboard.press('Alt+ArrowLeft');r(site)
    u('u.wind');l('den');r('den')
    u('u.wind');l('roll');r('roll')
    print('Seven sites,',visible,'posters with originals ok')

def skating(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('fm.qc/jukPair');l('rskHalf','#r-jukPair-7 ');l('rskRink');r('rskRink')
    c('rskGo',0);assert '鞋头' in p.inner_text('.rsk-hint')
    c('rskAuto');c('rskGo',1);p.wait_for_timeout(3300);assert e("S.tasks.rsk.at[0]===1")
    c('rskAuto');t.enter('rskGo',0)
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ');r('rskRink')
    assert e('S.tasks.rsk.at[0]===2&&S.tasks.rsk.run[0]===2')
    c('rskGo',1);p.wait_for_timeout(550)
    for n in [2,1]:k('[data-act=rskGo]',str(n+1))
    assert e("S.tasks.rsk.won[0]===true")
    l('jukPair-7','.rsk-win ');r('jukPair');assert '倒着滑' in p.inner_text('.rsk-stamp')
    l('rskRink','.rsk-stamp ');c('rskAgain');c('rskClass',1);c('rskGo',0)
    c('settings',area='#tray ');c('mute');c('motion');c('close')
    assert e('S.quiet&&S.sound.all')
    for n in [2,2,1,0,1,2]:t.enter('rskGo',n)
    assert e("S.tasks.rsk.won[1]")
    l('rskFloor-4','.rsk-win ');r('rskFloor')
    k('.rsk-pic input','Home');assert '1 秒' in p.inner_text('.rsk-pic')
    l('rskRail','.rsk-pic ');r('rskRail');l('rskRink')
    c('rskClass',2)
    for n in [2,0,1,0,0,2,1,2,0]:t.enter('rskGo',n)
    assert e('S.tasks.rsk.won.every(Boolean)&&S.tasks.rsk.best.join()==="5,7,9"')
    l('rskSlip','.rsk-win ');r('rskSlip')
    u('dv.qc/jukShoe');l('rskRail','#r-jukShoe-7 ');r('rskRail')
    u('dv.qc/vcrTail');l('rskFloor','#r-vcrTail-3 ');r('rskFloor')
    u('u.wind/me');c('denPut','rsk');assert '追着星光的鞋' in p.inner_text('.den-info')
    u('nav.qc/correction');c('guestSearch');u('bbs.qc/rskRink');r('rskRink')
    assert p.locator('.rsk canvas').count() and not p.locator('[data-act=rskGo]').count();c('exitGuest')
    f('旱冰场');r('rskRink');f('早冰场');r('rskRink');f('双排鞋');r('rskRink')
    print('roller all 3 courses, free, timed, reboot, skipped, echo and album ok')

def diploma(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('bbs.qc/vcrAir');l('dplAsk','#r-vcrAir-8 ');l('dplDesk');r('dplDesk')
    c('dplSave');assert '不能挂' in p.inner_text('.dplNote')
    canvas=p.locator('canvas[data-dpl=write]');canvas.scroll_into_view_if_needed()
    box=canvas.bounding_box()
    def move(x,y):
     p.mouse.move(box['x']+x*box['width']/760,box['y']+y*box['height']/344,steps=5)
    move(113,138);p.mouse.down()
    for x,y in [(121,141),(153,138),(192,134),(210,132),(222,136)]:move(x,y)
    p.mouse.up()
    assert e('S.tasks.dpl.drafts[0].steps[0].length>1')
    c('dplPen',2);c('dplRed');assert '剩下' in p.inner_text('.dplNote')
    for i in range(4):t.enter('dplStep')
    c('dplUndo');c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e('S.tasks.dpl.drafts[0].steps.length===4')
    for i in range(4):c('dplStep')
    c('dplSeal',1);c('dplPress',1);assert '蘸' in p.inner_text('.dplNote')
    c('dplRed');c('dplPress',1);c('dplUndo');c('dplRed');c('dplPress',0);c('dplSave')
    assert e("Q.hasEcho('vcrAir-8') && !Q.hasEcho('votPress-7')")
    u('paper.qc/votPress');l('dplHook','#r-votPress-7 ');l('dplDesk')
    c('dplPage',1);c('dplCopy');c('dplSeal',2);c('dplRed');c('dplPress',1);c('dplSave')
    assert e("Q.hasEcho('dplInk-5') && Q.hasEcho('votPress-7')")
    c('dplClean');u('bbs.qc/dplInk');assert p.locator('#r-dplInk-5 canvas[data-dpl^=paper]').count()==2
    u('nav.qc/correction');c('guestSearch');u('bbs.qc/dplDesk')
    assert not p.locator('[data-act=dplSave]').count();c('exitGuest')
    f('手写奖状');r('dplDesk');f('书法游戏');r('dplDesk');f('手写奖壮');r('dplDesk')
    print('diploma paper stroke seal and copy ok')

def paintpad(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/hutears');l('pxdAsk','#r-hutears-4 ');l('pxdBoard');r('pxdBoard')
    c('pxdSave');assert '试笔纸' in p.inner_text('.pxd-desk')
    brush='[data-pxd-board]';k(brush,'Space')
    raw=e('S.tasks.pxd.pic');c('pxdUndo');assert e('S.tasks.pxd.pic')!=raw
    c('pxdRedo');c('pxdSave');c('pxdHang');assert e('S.tasks.pxd.done&&S.tasks.pxd.sent')==raw
    c('pxdSheet','empty');c('pxdTool','bucket');c('pxdColor',9);k(brush,'Space')
    assert len(set(e('S.tasks.pxd.pic')))==1
    c('pxdColor',3);c('pxdTool','pen');c('pxdMirror')
    can=p.locator(brush);can.scroll_into_view_if_needed()
    box=can.bounding_box()
    p.mouse.move(box['x']+box['width']*.2,box['y']+box['height']*.25);p.mouse.down()
    p.mouse.move(box['x']+box['width']*.41,box['y']+box['height']*.6,steps=7);p.mouse.up()
    draft=e('S.tasks.pxd.pic');assert all(draft[i:i+24]==draft[i:i+24][::-1] for i in range(0,576,24)) and len(set(draft))==2
    c('pxdSave');c('pxdNo');assert e('S.tasks.pxd.slots[0]')==raw
    c('pxdSlot',1);c('pxdSave');c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e('S.tasks.pxd.pic')==draft and e('S.tasks.pxd.sent')==raw
    c('pxdGround');c('pxdGrid');c('pxdTool','pick');k(brush,'Space');c('pxdTool','rub');k(brush,'Space')
    c('pxdLoad');c('pxdHang');l('pxdTable','.pxd-hung ')
    assert '末尾是你挂的小画' in p.inner_text('#paper')
    l('hutears-4');assert p.locator('#r-hutears-4 .pxd-return').count()
    u('img.xg/finPeek');l('pxdRub','#r-finPeek-1 ');l('pxdBoard');r('pxdBoard')
    c('pxdUnhang');assert not e("Q.hasEcho('hutears-4')")
    c('pxdHang');l('pxdPins');c('pxdPaper',2);assert e("S.tasks.pxd.paper===2")
    u('nav.qc/correction');c('guestSearch');u('bbs.qc/pxdBoard');assert not p.locator(brush).count()
    u('u.wind/hutears');assert not p.locator('.pxd-return').count();c('exitGuest')
    f('点点画图板');r('pxdBoard');f('画图版');r('pxdBoard');f('像素画板');r('pxdBoard')
    print('paint, brush, mirror, fill, slots, undo, posting and privacy ok')

def cranegame(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/mrbWood');l('crnLock','#r-mrbWood-1 ');l('crnClaw');r('crnClaw')
    screen='[data-crn=screen]'
    c('crnCatch');c('crnCatch');assert not e("S.tasks.crn.mask")
    c('crnRow',1)
    for _ in range(6):k(screen,'ArrowLeft')
    k(screen,'Space');assert e("S.tasks.crn.mask===8")
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e("S.tasks.crn.mask===8&&S.tasks.crn.x===12")
    c('crnSay',1);c('crnPost');r('crnAsk')
    assert '葱花猫' in p.inner_text('#paper .crn')
    u('img.xg/cbxCard');l('crnBoard','#r-cbxCard-1 ');l('crnClaw');r('crnClaw')
    c('settings',area='#tray ');c('mute');c('motion');c('close')
    assert p.locator('[data-act=crnSweep]').is_disabled()
    for i,x in [(0,6),(1,21),(2,36),(5,42),(4,27)]:
     c('crnRow',int(i>=3));old=e('S.tasks.crn.x')
     for j in range(abs(x-old)):k(screen,'ArrowRight' if x>old else 'ArrowLeft')
     t.enter('crnCatch');assert e('i=>S.tasks.crn.mask&(1<<i)',i)
    assert e('S.tasks.crn.mask===63')
    for i in range(6):
     c('crnPick',i);c('crnSay',i%3);c('crnPost');assert e('i=>S.tasks.crn.posted===i && S.tasks.crn.said===i%3',i)
     l('crnClaw','.crn ')
    u('nav.qc/correction');c('guestSearch');u('bbs.qc/crnClaw')
    assert not p.locator('#paper [data-act=crnPost],#paper [data-act=crnCatch]').count()
    c('exitGuest')
    f('抓娃娃机');r('crnClaw');f('夹娃娃机');r('crnClaw');f('抓哇哇');r('crnClaw')
    print('claw 6 prizes posted, step, keyboard and motionless ok')

def rail(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('archive.qc/pcdPair');l('trnBag','#r-pcdPair-3 ');l('trnRide');r('trnRide')
    c('trnGive');assert '先在窗边' in p.inner_text('.trn-msg')
    c('trnPlay');p.wait_for_timeout(530);assert e('S.tasks.trn.t>0')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ');assert e('S.tasks.trn.t>0')
    c('trnStep',1);c('trnShot');c('trnGive')
    assert not e('S.tasks.trn.booked[0]')
    c('trnSkip',1);c('trnShot');c('trnGive');c('trnKeep');assert not e('S.tasks.trn.high')
    c('trnSkip',4);c('trnShot');c('trnKeep');c('trnAnswer',0);c('trnAnswer',2)
    assert not e('S.tasks.trn.done')
    l('trnPlan','.trn-compare ');r('trnPlan');l('trnRide')
    c('trnAnswer',1);l('trnAsk','.trn-compare ');assert '我们往回推' in p.inner_text('.trn-reply')
    u('paper.qc/ktfPress');l('trnBeam','#r-ktfPress-7 ');l('trnRide')
    c('trnTo',1);c('trnSide',1);c('trnSkip',2);c('trnShot');c('trnGive')
    assert not e('S.tasks.trn.booked[1]');c('trnSkip',3);c('trnShot');c('trnGive')
    u('u.wind/labPress');l('trnBox','#r-labPress-2 ');l('trnRide')
    c('settings',area='#tray ');c('mute');c('motion');c('close')
    c('trnTo',2);t.enter('trnPlay');k('.trn-range input','End')
    c('trnShot');c('trnGive');p.reload()
    assert e('S.tasks.trn.booked.every(Boolean)&&S.tasks.trn.done')
    u('bbs.qc/typRide');l('trnDesk','#r-typRide-1 ');l('trnRide');r('trnRide')
    u('nav.qc/correction');c('guestSearch');u('archive.qc/trnRide')
    assert not p.locator('[data-act=trnGive],.trn-folder').count();c('exitGuest')
    f('火车票');r('trnRide');f('绿皮车','车窗');r('trnRide');f('火车漂');r('trnRide')
    print('train ride timeline, double view, comparison and three photos ok')

def bottle(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('bbs.qc/dplCover');l('btlSleeve','#r-dplCover-1 ');l('btlRiver')
    u('bbs.qc/crnMenu');l('btlSpoon','#r-crnMenu-7 ');l('btlRiver')
    u('archive.qc/dplPouch');l('btlSleeve','#r-dplPouch-4 ');l('btlRiver');r('btlRiver')
    c('btlPick',0);c('btlZoom');c('btlZoom');c('btlSend')
    assert not e('S.tasks.btl.list[0].wait')
    c('btlChoose',1);c('btlSend');c('btlUndo');c('btlBack')
    for i,dest in enumerate(['btlFloatPic','btlTray','btlShore']):
     c('btlPick',i)
     for j in range(3):
      c('btlChoose',(i+j)%3);c('btlSend')
      if j<2:
       assert e('S.tasks.btl.list[S.tasks.btl.sel].wait')
       if i==1 and not j:c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
       l(dest);p.keyboard.press('Alt+ArrowLeft');r('btlRiver')
       assert not e('S.tasks.btl.list[S.tasks.btl.sel].wait')
     c('btlPage',0);c('btlPage',2);c('btlBack','sealed')
    assert e('S.tasks.btl.done&&S.tasks.btl.list.every(x=>x.ans.length===3)')
    u('nav.qc/correction');c('guestSearch');u('fm.qc/btlRiver');assert not p.locator('[data-act=btlPick]').count();c('exitGuest')
    f('漂流瓶');r('btlRiver');f('匿名笔友');r('btlRiver');f('漂留瓶');r('btlRiver')
    print('bottle all nine replies and three keepsakes')

def breakfast(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('bbs.qc/pxdRub');l('brfAsk','#r-pxdRub-8 ');l('brfThread');c('brfClose')
    for i,(filling,w,m) in enumerate([(0,1,0),(1,0,1),(2,1,2)]):
     c('brfEdit',i);c('brfFood',0 if i==1 else filling);c('brfWrap',w);c('brfMark',m);c('brfPost')
    c('brfClose');assert not e('S.tasks.brf.closed')
    c('brfFood',1);c('brfPost');c('brfClose')
    assert e('S.tasks.brf.closed')
    c('brfAnswer',0);c('brfGive',1);c('brfAnswer',2);c('brfGive',0);assert not e('S.tasks.brf.got')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    for n in [2,0,1]:c('brfAnswer',n);c('brfGive',n)
    assert e('S.tasks.brf.kept&&S.tasks.brf.got===3')
    u('img.xg/pxdCard');l('brfSign','#r-pxdCard-6 ');l('brfThread');r('brfThread')
    u('bbs.qc/crnBoard');l('brfSeed','#r-crnBoard-7 ');l('brfThread');r('brfThread')
    f('早餐拼单');r('brfThread');f('粢饭团');r('brfThread');f('早点团构');r('brfThread')
    print('breakfast draft, corrected order and delivery ok')

def pager(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('bbs.qc/ndlGroup');l('pgrFind','#r-ndlGroup-4 ');l('pgrDesk')
    k('.pgr-lcd','End');k('.pgr-lcd','Home');k('.pgr-lcd','ArrowRight');assert e('S.tasks.pgr.pos===1')
    p.fill('#pgrQuery','西门');p.press('#pgrQuery','Enter');c('pgrClock',4)
    assert '改走西门' in p.inner_text('.pgr-lcd')
    c('pgrClear');c('pgrAsk');c('pgrCancel');assert e('S.tasks.pgr.pending===null')
    for i in range(10):
     c('pgrClock',i);k('.pgr-lcd','Enter')
     if i==3:
      c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
     p.locator('[data-act=pgrReceive]').wait_for(state='visible',timeout=4100);c('pgrReceive')
    assert e('S.tasks.pgr.letters.length===10&&Q.hasEcho("ndlGroup-4")')
    u('u.wind/reuorange');l('pgrCups','#r-reuorange-2 ');l('pgrDesk');c('pgrMail',4)
    u('nav.qc/correction');c('guestSearch');u('archive.qc/pgrDesk')
    assert not p.locator('[data-act=pgrMail],#pgrQuery').count();c('exitGuest')
    f('寻呼台');r('pgrDesk');f('BP机');r('pgrDesk');f('寻呼鸡');r('pgrDesk')
    print('pager all ten messages queued, cancelled, resumed and received')

def weatherglobe(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('img.xg/pgrMarks');l('wthGauge','#r-pgrMarks-5 ');l('wthSky');r('wthSky')
    c('wthHour',0);c('wthMark',1);assert '放学铃响' in p.inner_text('.wth-tell')
    c('wthHour',1);c('wthMark',1);assert '黑卡' in p.inner_text('.wth-tell')
    t.enter('wthLift');c('wthMark',2);assert e('S.tasks.wth.mark[0]===-1')
    c('wthMark',1);c('wthMark',0);c('wthPause');c('wthPause');c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e('S.tasks.wth.mark[0]===1')
    u('bbs.qc/vcrKnob');l('wthSnow','#r-vcrKnob-4 ');l('wthSky');c('wthPlace',1);c('wthLift');c('wthMark',2)
    c('wthMark',0)
    u('u.wind/dplBox');l('wthFeet','#r-dplBox-4 ');l('wthSky');c('wthPlace',2);c('wthHour',2);c('wthHour',1);c('wthLift')
    c('wthMark',2);assert e('S.tasks.wth.done')
    c('wthJar',2);c('wthShake');c('wthJar',1);c('wthJar',0);c('wthReturn')
    u('dv.qc/trnDesk');l('wthGlass','#r-trnDesk-8 ');l('wthSky')
    c('settings',area='#tray ');c('mute');c('motion');c('close')
    c('wthJar',2);c('wthShake');assert e('S.tasks.wth.jar===0')
    u('nav.qc/correction');c('guestSearch');u('fm.qc/wthSky')
    assert not p.locator('[data-act=wthLift],[data-act=wthShake]').count();c('exitGuest')
    f('气象站');r('wthSky');f('初雪','气象站');r('wthSky');f('气像站');r('wthSky')
    print('snow, drizzle, confetti and three glass scenes ok')

def barber(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/trnFare');l('hctFare','#r-trnFare-3 ');l('hctShop');c('hctKeep')
    assert not e('S.tasks.hct.done')
    c('hctOpt',5);c('hctUndo');c('hctMode',2);c('hctOpt',2);c('hctReset')
    for i,(cut,bang) in enumerate([(2,2),(1,3),(0,0),(5,1)]):
     c('hctGuest',i);c('hctOpt',cut);c('hctMode',1);c('hctOpt',bang)
     if i==1:c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
     c('hctMode',3);c('hctOpt',2);k('[data-hct-wire]','Home');k('[data-hct-wire]','End');t.enter('hctKeep')
    assert e('S.tasks.hct.chairs.every(c=>c.photo)')
    l('hctReel');c('hctFrame',0);c('hctAnswer',0);c('hctFrame',2);c('hctFrame',1);c('hctAnswer',1)
    assert e('S.tasks.hct.proof===2')
    l('hctClose');l('hctShop')
    u('paper.qc/crnFair');l('hctPart','#r-crnFair-7 ');l('hctShop')
    u('nav.qc/correction');c('guestSearch');u('dv.qc/hctShop');assert not p.locator('[data-act=hctGuest]').count();c('exitGuest')
    f('街角理发店');r('hctShop');f('换发型');r('hctShop');f('里发店');r('hctShop')
    print('barbershop four customers, three frames and the braid ok')

def locker(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('archive.qc/mthMap');l('lkrArm','#r-mthMap-4 ');l('lkrDesk')
    c('lkrDoor',12);c('lkrSpread');c('lkrCount',2);c('lkrIssue')
    assert not e('S.tasks.lkr.saved.length')
    c('lkrDoor',7);c('lkrSpread');c('lkrLay');c('lkrShift',-1);c('lkrShift',-1);c('lkrCount',2);c('lkrIssue')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert not e('S.tasks.lkr.saved.length');c('lkrCount',3);c('lkrIssue')
    assert e('S.tasks.lkr.saved.length===1')
    u('u.wind/capSeat');l('lkrHalf','#r-capSeat-5 ');l('lkrDesk');c('lkrDoor',12);t.enter('lkrSpread');c('lkrLay');c('lkrShift',1);c('lkrShift',1)
    c('lkrCount',2);c('lkrIssue');assert e('S.tasks.lkr.saved.length===2')
    u('dv.qc/oacNoon');l('lkrPage','#r-oacNoon-4 ');l('lkrDesk');c('lkrAgain')
    assert e('S.tasks.lkr.saved.length===2')
    f('寄存柜');r('lkrDesk');f('失物招领');r('lkrDesk');f('寄存贵');r('lkrDesk')
    print('locker both fans verified, wrong claimant, repair, threads and reopen ok')

def lexicon(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('img.xg/busRoll');l('lexFlip','#r-busRoll-4 ');l('lexDesk')
    c('lexPick',0);c('lexPick',1);c('lexUndo');c('lexHint');c('lexSend')
    assert not e('S.tasks.lex.done')
    c('lexWord',0);k('.lex-stage','b');k('.lex-stage','a')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    k('.lex-stage','a');k('.lex-stage','b');k('.lex-stage','Enter')
    assert e('S.tasks.lex.done')
    c('lexPlay');p.wait_for_timeout(320);k('[data-lex-range]','End');c('lexStep',-1);c('lexStart')
    u('paper.qc/choPaper');l('lexAsk','#r-choPaper-1 ');l('lexDesk')
    u('nav.qc/correction');c('guestSearch');u('archive.qc/lexDesk');assert not p.locator('.lex-stage').count();c('exitGuest')
    f('电子词典');r('lexDesk');f('方言词典');r('lexDesk');f('电子词点');r('lexDesk')
    print('lexicon, four picture pairs and tadpole flipbook ok')

def gallery(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('img.xg');l('gallery','.site-mast ');r('gallery')
    ids=e("[...document.querySelectorAll('[data-act=galPick]')].map(b=>b.dataset.val)")
    print(ids);assert len(ids)>=16
    seen=set()
    for key in ids:
     c('galPick',key);c('galSet');assert e("S.wall==='gal'&&S.tasks.gal.id===here().galDesk.id")
     seen.add(e("document.getElementById('sky').toDataURL()"))
     l(key,'.gal ');r(key);c('back');r('gallery')
     c('galIndex')
    assert len(seen)==len(ids)
    c('galPick','ltnMarket');k('.gal-adjust','ArrowRight');c('galSet')
    c('hide',area='#tray ');p.reload();assert e("S.wall==='gal'&&S.tasks.gal.id==='ltnMarket'&&S.hidden")
    c('hide',area='#tray ');c('galPrev');c('galNext')
    u('nav.qc/correction');c('guestSearch');u('img.xg/gallery')
    assert not p.locator('[data-act=galSet],[data-act=galCurrent],[data-act=galReset]').count()
    c('exitGuest')
    c('settings',area='#tray ');l('gallery');c('galReset');assert e("S.wall==='sky'")
    for w in ['壁纸','桌布','壁紙','壁指']:
     p.fill('#query',w);p.press('#query','Enter');l('gallery','.station-links ');r('gallery')
    print('all paper selections, setting, original page, visitor and restore passed')

def calendar(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('paper.qc');l('almanac','.site-mast ');r('almanac')
    assert e("paper.querySelector('.alc-book').dataset.mode==='anniv'")
    p.locator('[data-act=alcNote]').filter(has_text='铅笔').first.click()
    c('alcOpen','2018-03-11');l('busPass-1','.alc-ledger ');r('busPass')
    l('almanac','#r-busPass-1 ');r('almanac')
    assert e("here().alcDate==='2018-03-11'&&here().alcRow==='busPass-1'") and p.locator('#alcRow-busPass-1').count()
    c('back');r('busPass');c('forward');r('almanac')
    for x in ['2007-1-1','2012年2月29日','2023/8/17']:
     p.fill('#query',x);p.press('#query','Enter');l('almanac','.station-links ');r('almanac')
     if x.startswith('2007'):
      assert p.locator('.alc-blank').count();c('alcNext');assert p.locator('.alc-entry').count()
     if x.startswith('2012'):
      k('#alcD29','ArrowRight');assert e("here().alcDate==='2012-03-01'")
      k('#alcD1','ArrowLeft');p.reload();assert e("here().alcDate==='2012-02-29'")
    c('alcMode','anniv');c('alcToday')
    for w in ['历史上的今天','日曆','日厉']:
     p.fill('#query',w);p.press('#query','Enter');l('almanac','.station-links ');r('almanac')
    u('nav.qc/correction');c('guestSearch');u('paper.qc/almanac')
    assert not e("['sub','photo','seek','topic','print','guest','proof','l62','relay'].some(x=>Q.inAlmanac(P[x]))")
    c('exitGuest')
    print('calendar, multiple years, original reply, empty days, leap day and privacy ok')

def badgecase(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('bbs.qc');l('badges','.site-mast ');r('badges')
    ids=e("[...document.querySelectorAll('.bdgCard')].map(x=>[x.dataset.bdgPin,x.querySelector('[data-go]').dataset.go])")
    assert len(ids)==12
    for k0,dest in ids:
     c('bdgTurn',k0);l(dest,'[data-bdg-pin="'+k0+'"] ');assert e('here().id===R["'+dest+'"].page')
     if k0=='star':c('star')
     c('back');r('badges')
    t.enter('bdgPin','star');l('den','.bdgHead ');r('den')
    assert '折角星' in p.inner_text('.bdgCharm')
    u('u.wind/cabbage');c('greet');p.fill('#greetingText','好大的蟹！');c('postPick',1);p.locator('#postForm .primary').click()
    u('bbs.qc/badges');c('bdgPin','print');p.reload();assert e("S.tasks.bdg.worn==='print'")
    l('den','.bdgHead ');l('badges','.bdgCharm ');c('bdgOff');l('den','.bdgHead ');assert not p.locator('.bdgCharm').count()
    u('nav.qc/correction');c('guestSearch');u('bbs.qc/badges')
    assert not p.locator('.bdgCard').count();c('exitGuest')
    for w in ['论坛勋章','徽章','勋张']:
     p.fill('#query',w);p.press('#query','Enter');l('badges','.station-links ');r('badges')
    print('badge case 12 old routes, two pins and visitor ok')

def oldplaces(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/sgnLens');c('profile');c('pawShow',0)
    assert '日历' in p.inner_text('.paw-history')
    near=p.locator('.paw-history [data-paw-near] [data-go]').first
    if near.count():
     dest=near.get_attribute('data-go')
     assert e("k=>R[k].author==='半片晴'&&!R[k].at.startsWith('2008')&&pageAllowed(R[k])",dest)
     assert e('k=>R[k].at.slice(0,10)',dest) in near.inner_text()
    c('pawNext');current=p.inner_text('.paw-history')
    if p.locator('.paw-turn').count():c('pawTurn');assert p.inner_text('.paw-history')!=current
    dest=p.locator('.paw-history [data-go]').first.get_attribute('data-go')
    l(dest,'.paw-history ')
    assert e("k=>here().id===R[k].page&&R[k].author==='半片晴'",dest)
    c('back');r('sgnLens')
    for src,dest in [('ponyMove','ponyPress'),('sgnLamp-2','ltnMint'),('mrbPlay-1','slvLesson'),('rskLight','rskOrder'),('rskKnee','rskBulb'),('rskClub','rskSlip'),('btlAsk-5','btlShore'),('lexClass','lexDraft'),('sodEast-6','sodDry'),('inkbAlbum-2','inkbSail'),('inkbAlbum-5','inkbHouse')]:
     u(e("id=>address(id)",src));l(dest,'#r-'+src+' ');r(dest);c('back');assert e('id=>here().id===R[id].page',src)
    print('eleven archive links and matching portraits ok')

def stargaze(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('archive.qc/rskBulb');l('shtLight','#r-rskBulb-2 ');l('shtRoof');r('shtRoof')
    c('shtRun');c('shtGuide');c('shtNum',1);c('shtGuide');assert not e('S.tasks.sht.paths[0].length')
    c('shtDot',11);c('shtDot',5);c('shtNum',6);c('shtUndo')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e('S.tasks.sht.paths[0].length===2')
    for n in [6,11,3,2,1,9,8,11]:c('shtDot',n)
    c('shtRun');assert e('S.tasks.sht.lit[0]');c('shtPin')
    c('hide',area='#tray ');p.reload();assert e("S.wall==='sht'&&document.getElementById('sky').width===340");c('hide',area='#tray ')
    c('shtClearWall')
    for i,(src,dest,path) in enumerate([('brfCurtain-5','shtHook',[1,2,3,4,12,11,10,8,9]),('wthSky-6','shtGlass',[1,9,7,12,10,3,2,10,1]),('lkrTurn-2','shtWind',[2,9,7,3,10,2])],1):
     u(e('id=>address(id)',src));l(dest,'#r-'+src+' ');l('shtRoof')
     c('shtPick',i)
     for n in path:t.enter('shtNum',n)
     c('shtRun');l(src,'.sht-print ');assert p.locator('#r-'+src+' .sht-print').count()
    u('dv.qc/shtRoof');assert e('S.tasks.sht.lit.every(Boolean)&&S.tasks.sht.saved.length===6')
    c('shtClear');c('shtNum',1);c('shtNum',1);c('shtRun')
    assert e('S.tasks.sht.saved.length===6')
    c('settings',area='#tray ');c('mute');c('motion');c('close');c('shtPick',2);c('shtRun')
    l('shtAsk','.sht-tail ');l('shtHoles-6','.sht-print ');r('shtHoles')
    u('nav.qc/correction');c('guestSearch');u('dv.qc/shtRoof');assert not p.locator('[data-act=shtRun]').count();c('exitGuest')
    f('流星雨','连一张星图');r('shtRoof');f('星图','连一张星图');r('shtRoof');f('流行雨');r('shtRoof')
    print('roof constellation, all four tickets, custom wallpaper and replay ok')

def diary(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('paper.qc/slvNews');l('dyrCall','#r-slvNews-4 ');l('dyrDesk');r('dyrDesk')
    c('dyrStand');c('dyrSlip',0);c('dyrOther');c('dyrSlip',2);c('dyrStand');assert not e('S.tasks.dyr.up')
    c('dyrSide',0);t.enter('dyrSlip',1);c('hide',area='#tray ');p.reload();c('hide',area='#tray ');c('dyrStand')
    for n in [1,2,0]:c('dyrTag',n);c('dyrPost');assert e('S.tasks.dyr.published')==n
    u('u.wind/trnLoop');l('dyrPlate','#r-trnLoop-8 ');l('dyrDesk');c('dyrAgain');assert e('S.tasks.dyr.done')
    u('nav.qc/correction');c('guestSearch');u('archive.qc/dyrDesk');assert not p.locator('[data-act=dyrSlip]').count();c('exitGuest')
    f('交换日记');r('dyrDesk');f('第四页');r('dyrDesk');f('交换日纪');r('dyrDesk')
    print('diary paired halves and all three charms, swapped desks, retained reply')

def flowerbeds(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/arcKey');l('blbBorrow','#r-arcKey-2 ');l('blbPlay');r('blbPlay')
    c('blbWater');c('blbTile',4);c('blbWater');c('blbHint');c('blbUndo');assert not e("S.tasks.blb.done")
    for i,seeds in enumerate([[0,8],[2,7,12,15],[1,2,6,7,15,23,24]]):
     c('blbBed',i)
     for n in seeds:
      t.enter('blbTile',n)
      if i==1 and n==7:c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
     c('blbWater')
     assert e('n=>S.tasks.blb.plots[n].wet',i)
    c('blbView')
    for i in range(3):c('blbFlower',i);c('blbMove')
    u('fm.qc/btlLamp');l('blbMoon','#r-btlLamp-7 ');l('blbPlay');assert e("S.tasks.blb.plots.every(p=>p.seen)")
    u('nav.qc/correction');c('guestSearch');u('archive.qc/blbPlay');assert not p.locator('[data-act=blbTile]').count();c('exitGuest')
    f('数花圃');r('blbPlay');f('夜校游戏');r('blbPlay');f('数花浦');r('blbPlay')
    print('flowerbeds all three grids solved, gift moved and recalled')

def lion(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('bbs.qc/ndlGroup');l('lioSole','#r-ndlGroup-3 ');l('lioStage');r('lioStage')
    c('lioMove',4);c('lioMove',0);c('lioUndo')
    for n in [0,1,2]:c('lioMove',n)
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ');assert e('S.tasks.lio.n===3')
    p.locator('#paper [data-act=lioMove]').first.focus()
    for n in [4,5,3]:p.keyboard.press(str(n))
    c('lioAnswer',1);c('lioAnswer',2);assert not e('S.tasks.lio.done')
    c('lioAnswer',3);c('lioCoat',1);c('lioRun');c('lioRest')
    c('settings',area='#tray ');c('mute');c('motion');c('close');c('lioCoat',2);c('lioFrame')
    u('dv.qc/rskRail');l('lioBack','#r-rskRail-8 ');l('lioStage');assert e('S.tasks.lio.done&&S.tasks.lio.coat===2')
    u('nav.qc/correction');c('guestSearch');u('dv.qc/lioStage');assert not p.locator('[data-act=lioMove]').count();c('exitGuest')
    f('南门舞狮');r('lioStage');f('醒狮小舞台');r('lioStage');f('南门舞师');r('lioStage')
    print('paired dance, changed shoes, synchronised two performances and stepped through frames')

def fireflies(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('u.wind/clkBench');l('flyGreen','#r-clkBench-1 ');l('flyPond');r('flyPond')
    c('flyGo');assert not e("S.tasks.fly?.won[0]")
    c('flyStep');c('flyRight',1);c('flyHint');c('flyReset');t.enter('flyLeft',1);c('flyGo')
    p.wait_for_timeout(820);assert p.locator('#paper .fly-now').count()==4
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ');assert e('S.tasks.fly.won[0]')
    u('img.xg/hctEar');l('flyBug','#r-hctEar-3 ');l('flyPond');c('flyPick',1);c('flyRight',1);c('flyRight',1);c('flyLeft',2)
    c('flyGo');p.wait_for_timeout(3850);assert e('S.tasks.fly.won[1]') and not p.locator('#paper .fly-now').count()
    u('dv.qc/vcrWatch');l('flyRepeat','#r-vcrWatch-5 ');l('flyPond');c('flyPick',2)
    c('settings',area='#tray ');c('mute');c('motion');c('close')
    for _ in range(3):c('flyLeft',1);c('flyRight',2)
    c('flyGo')
    for _ in range(7):t.enter('flyStep')
    assert '到岸' in p.locator('#paper .fly-result').inner_text() and e('S.tasks.fly.won.every(Boolean)')
    c('flyPick',3);c('flyDot',16);c('flyKeep');c('flyDot',8);p.reload();c('flyOpen');c('flyGo')
    assert e('S.tasks.fly.tune[0]===2&&S.tasks.fly.kept[0]===2')
    u('bbs.qc/rskRink');l('flyInvite','#r-rskRink-6 ');l('flyPond');r('flyPond')
    u('nav.qc/correction');c('guestSearch');u('fm.qc/flyPond');assert not p.locator('[data-act=flyGo]').count();c('exitGuest')
    f('萤火虫');r('flyPond');f('车铃谱');r('flyPond');f('莹火虫');r('flyPond')
    print('west pond: three scores, custom lamp track, mute singles, clip and all four routes')

def clinic(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u(e('address("lioBraid-6")'));l('clnFine','#r-lioBraid-6 ');l('clnDesk');r('clnDesk')
    c('clnMouth');c('clnBack');c('clnNeedle',0);c('clnNeedle',1)
    c('clnEye',0);c('clnEye',3);c('clnAgain')
    c('clnBack');c('clnNeedle',1)
    for n in range(6):
     t.enter('clnEye',n)
     if n==2:c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    c('clnColor',1);c('clnTest');assert e('S.tasks.cln.done&&S.tasks.cln.gift===1')
    for j in [2,0,1]:
     c('clnColor',j);c('clnTest');assert e('S.tasks.cln.gift')==j
    u(e('address("crnScarf-1")'));l('clnDog','#r-crnScarf-1 ');l('clnDesk');assert e('S.tasks.cln.done')
    u('nav.qc/correction');c('guestSearch');u('archive.qc/clnDesk');assert not p.locator('[data-act=clnTest]').count();c('exitGuest')
    f('玩具医院');r('clnDesk');f('修补布偶');r('clnDesk');f('玩具医园');r('clnDesk')
    print('rag dog mismatched stitches, fixed all three pairs and tried a ticket')

def soda(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u(e('address("brfCall-1")'));l('sodFoot','#r-brfCall-1 ');l('sodBoard');r('sodBoard')
    c('sodGo');c('sodEnd');assert not e('S.tasks.sod.done')
    c('settings',area='#tray ');c('mute');c('motion');c('close')
    c('sodPower',6);c('sodGo');c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    c('sodSide',1);c('sodPower',3);c('sodLean',1);t.enter('sodGo')
    c('sodTake',1);assert not e('S.tasks.sod.done')
    c('sodTake',2)
    for n in range(4):c('sodTag',n)
    assert e("S.tasks.sod.done&&S.tasks.sod.tag===3")
    u(e('address("shtFilm-4")'));l('sodBottle','#r-shtFilm-4 ');l('sodBoard');assert e("S.tasks.sod.done")
    u('nav.qc/correction');c('guestSearch');u('archive.qc/sodBoard');assert not p.locator('[data-act=sodGo]').count();c('exitGuest')
    f('汽水盖');r('sodBoard');f('瓶盖弹球');r('sodBoard');f('气水盖弹球');r('sodBoard')
    print('soda: both trajectories, east and west wins, four labels')

def ime(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u(e('address("votSmall-7")'));l('imeKeys','#r-votSmall-7 ');l('imeDesk');r('imeDesk')
    c('imePick',0);c('imeCheck');assert not e('S.tasks.ime.done');c('imeReset')
    c('imeNext');t.enter('imePick',1);c('imeCut');c('imeNext');c('imePick',0)
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ');c('imePick',0);c('imePick',2);c('imeCheck')
    assert e("S.tasks.ime.done")
    for i in range(3):
     for j in range(3):c('imeHead',i);c('imeEnd',j);c('imeKeep')
    c('imeUse',6);assert e("S.tasks.ime.saved.length===4&&S.tasks.ime.saved[0]===6")
    u(e('address("finPin-6")'));l('imeBird','#r-finPin-6 ');l('imeDesk');assert e("S.tasks.ime.done")
    u('nav.qc/correction');c('guestSearch');u('archive.qc/imeDesk');assert not p.locator('[data-act=imePick]').count();c('exitGuest')
    f('地方输入法');r('imeDesk');f('输入法');r('imeDesk');f('输人法');r('imeDesk')
    print('ime corrected homophones with nine combinations, four retained')

def classbook(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('archive.qc/imeClass');l('inkbNames','#r-imeClass-7 ');l('inkbAlbum');r('inkbAlbum')
    c('inkbFlip');c('inkbDot',1);c('inkbDot',4);c('inkbDot',2);c('inkbDot',1)
    assert e("S.tasks.inkb.paths[0].length===2")
    c('inkbReset')
    for i,word in enumerate(['12345631','12342651645','51234576586']):
     if i:
      part,dest=[('lexFlip-7','inkbTad'),('blbRadio-3','inkbClear')][i-1]
      u(e('id=>address(id)',part));l(dest,'#r-'+part+' ');l('inkbAlbum')
     c('inkbSeat',i)
     if i==1:
      c('inkbDot',3);c('inkbHint');assert e('S.tasks.inkb.paths[1].length===0')
      c('inkbHint');c('inkbUndo')
     for j,n in enumerate(word):
      if j==2:c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
      if j in [0,2]:t.enter('inkbDot',int(n))
      else:p.keyboard.press(n)
     c('inkbFlip',i)
     assert e('i=>S.tasks.inkb.open[i]',i)
     c('inkbEdit',i);p.locator('#inkbWords').fill('晚自习，同桌见 <img alt=q>');p.locator('#inkbForm button[type=submit]').click()
     assert e("!paper.querySelector('img[alt=q]')") and e('S.tasks.inkb.stamp')==i
    u('dv.qc/votFoot');l('inkbSeat','#r-votFoot-6 ');l('inkbAlbum');r('inkbAlbum')
    u('u.wind/me');p.reload();assert '同桌见 <img alt=q>' in p.inner_text('#paper') and not p.locator('#paper img[alt=q]').count()
    l('inkbAlbum','.inkb-pocket ');c('inkbRemove');assert e("S.tasks.inkb.note===''")
    u('nav.qc/correction');c('guestSearch');u('archive.qc/inkbAlbum');assert not p.locator('[data-act=inkbDot]').count();c('exitGuest')
    f('一笔画');r('inkbAlbum');f('同学录','三张桌子');r('inkbAlbum');f('一笔划');r('inkbAlbum')
    print('classbook alternate strokes, keyboard, reload and all three personal cards')

def wedding(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u(e('address("hutpit-4")'));l('wedHat','#r-hutpit-4 ');l('wedDesk');r('wedDesk')
    c('wedPick',3);c('wedGive');assert e("!S.tasks.wed.done&&!S.tasks.wed.sent")
    for i in range(4):
     if i:c('wedNext')
     t.enter('wedPick',i);c('wedGive')
     if i==1:c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    for i in [1,2,0]:c('wedTrim',i);c('wedSave');assert e("S.tasks.wed.gift") == i
    for src,dst in [('mthHat-1','wedInvite'),('vcrCopy-1','wedClip')]:
     u(e('k=>address(k)',src));l(dst,'#r-'+src+' ');l('wedDesk');assert e("S.tasks.wed.done")
    u('nav.qc/correction');c('guestSearch');u('bbs.qc/wedDesk');assert not p.locator('[data-act=wedPick]').count();c('exitGuest')
    f('论坛婚礼');r('wedDesk');f('发喜糖');r('wedDesk');f('论坛婚理');r('wedDesk')
    print('four sweets, three trimmings and old wedding footage')

def usedcamera(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u(e('address("tgmFilm-4")'));l('ocmWhite','#r-tgmFilm-4 ');l('ocmShop');r('ocmShop')
    c('ocmSnap');c('ocmCap',0);c('ocmSeal',1);c('ocmSnap')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ');c('ocmSeal',2);t.enter('ocmSnap')
    c('ocmJudge',1);assert not e('S.tasks.ocm.done')
    c('ocmJudge',3)
    for n in range(4):c('ocmTime',n%3);c('ocmStyle',n);c('ocmSnap')
    assert e('S.tasks.ocm.done&&!!S.tasks.ocm.kept')
    u(e('address("bthTen-4")'));l('ocmDrawer','#r-bthTen-4 ');l('ocmShop');assert e('!!S.tasks.ocm.kept')
    u('nav.qc/correction');c('guestSearch');u('dv.qc/ocmShop');assert not p.locator('[data-act=ocmSnap]').count();c('exitGuest')
    f('二手相机');r('ocmShop');f('相机验货');r('ocmShop');f('二手像机');r('ocmShop')
    print('used camera dark slide, reseal, three light options and four overlays')

def olddial(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u(e('address("btlButton-5")'));l('frqBack','#r-btlButton-5 ');l('frqDial');r('frqDial')
    c('frqPower');c('frqHold');assert not e("S.tasks.frq.done")
    for i in range(3):
     c('frqSlot',i)
     for _ in range(2):t.enter('frqStep',1)
     c('frqHold')
     if i==0:c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e("S.tasks.frq.done")
    c('frqFlip')
    for n in [-1,1,1]:c('frqRoll',n)
    u(e('address("pgrDial-6")'));l('frqBasket','#r-pgrDial-6 ');l('frqDial');assert e("S.tasks.frq.done")
    u('nav.qc/correction');c('guestSearch');u('fm.qc/frqDial');assert not p.locator('[data-act=frqPower]').count();c('exitGuest')
    f('旧收音机');r('frqDial');f('收音机调台');r('frqDial');f('收音鸡');r('frqDial')
    print('old radio dial, all three signals and hidden picture on the back')

def paperfilm(t):
    p=t.p;c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    route=lambda key:u(e("k=>address(k)",key))
    route('spnRead-3');l('grtTape','#r-spnRead-3 ');r('grtTape')
    c('back');r('spnRead');assert p.is_visible('#r-spnRead-3')
    l('grtTape','#r-spnRead-3 ');l('grtDesk');r('grtDesk')
    assert not e('S.tasks.grt?.done')
    c('grtPitch',5);c('grtStep',1)
    assert not p.is_visible('[data-act=grtGive]') and '偏' in p.inner_text('.grt-say')
    c('grtPitch',4);bar='.grt-desk input[type=range]';k(bar,'Home');k(bar,'ArrowRight')
    assert p.locator(bar).input_value()=='1'
    before=e('JSON.stringify(S.tasks.grt)')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e('JSON.stringify(S.tasks.grt)')==before
    k(bar,'ArrowRight');k(bar,'End')
    assert p.is_visible('[data-act=grtGive]')
    c('grtGive','fish')
    assert not e('S.tasks.grt.done') and not e('Q.hasEcho("spnRead-3")')
    t.enter('grtGive','key')
    assert e('S.tasks.grt.done && Q.hasEcho("spnRead-3") && Q.hasEcho("pcdPair-7")')
    assert p.is_visible('.grt-gift')
    l('pcdPair-7','.grt-gift ');r('pcdPair')
    assert p.is_visible('#r-pcdPair-7 .grt-answer')
    l('grtBag','#r-pcdPair-7 ');l('grtDesk');assert p.is_visible('.grt-gift')
    c('grtPitch',3);c('grtPitch',4)
    assert e('S.tasks.grt.done')
    route('spnRead-3');assert p.is_visible('#r-spnRead-3 .grt-answer')
    u('u.wind/me');c('denPut','grt');p.reload();assert e('S.tasks.den.row.includes("grt")')
    u('nav.qc/atlas');p.fill('#at-term','小尺卡');p.press('#at-term','Enter')
    assert p.locator('.at-stop').count()==1
    l('grtDesk');r('grtDesk')
    u('nav.qc/correction');c('guestSearch');route('grtDesk')
    assert not p.locator('.grt-gift,.grt-desk,.grt-answer').count()
    route('spnRead-3');assert not p.locator('.grt-answer').count()
    c('exitGuest')
    for q in ('小尺卡','纸电影','光删片'):
        f(q);r('grtDesk')
    assert not e('S.ending||S.shot||S.clues.path')
    print('paper film from both old threads, keyboard, anonymous view and keepsake passed')

def raincard(t):
    p=t.p;c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    route=lambda key:u(e('k=>address(k)',key))
    route('arcRule-3');l('wbkAsk','#r-arcRule-3 ');r('wbkAsk')
    l('wbkDesk');r('wbkDesk')
    assert not p.locator('.wbk-receipt').count()
    c('wbkOpen','o');r('dead')
    assert p.input_value('#address')=='u.wind/ypo'
    assert p.locator('.lost-links').count() and not p.locator('[data-go=wbkSeat]').count()
    p.reload();r('dead');l('wbkDesk','.lost-repair ');r('wbkDesk')
    t.enter('wbkTurn');t.enter('wbkLight')
    assert p.locator('[data-act=wbkLight]:focus').count()==1
    assert '斜' in p.inner_text('.wbk-hint')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert p.locator('[data-act=wbkLight]').get_attribute('aria-pressed')=='true'
    assert p.locator('[data-act=wbkTurn]').get_attribute('aria-pressed')=='true'
    c('wbkOpen','0');r('wbkSeat')
    assert p.input_value('#address')=='u.wind/yp0'
    c('wbkSave','study');assert e('Q.hasEcho("arcRule-3") && Q.hasEcho("pktPlay-8")')
    assert p.is_visible('.wbk-receipt')
    for code,dest in [('study','arcRule'),('car','typRide'),('rain','pktPlay')]:
        t.enter('wbkSave',code)
        assert p.locator('.wbk-receipt [data-go]').first.get_attribute('data-go')==dest
        l(dest,'.wbk-receipt ');r(dest);c('back');r('wbkSeat')
    p.reload();r('wbkSeat');assert e("S.tasks.wbk.saved==='rain' && !S.ending && !S.clues.path")
    route('pktPlay-8');assert p.is_visible('#r-pktPlay-8 .wbk-reply')
    l('wbkBox','#r-pktPlay-8 ');l('wbkDesk');assert '雨兜' in p.inner_text('.wbk-kept')
    u('u.wind/me');c('denPut','wbk')
    u('nav.qc/correction');c('guestSearch');u('u.wind/yp0');r('wbkSeat')
    assert not p.locator('[data-act=wbkSave],.wbk-receipt').count()
    u('u.wind/ypo');r('dead');l('wbkDesk','.lost-repair ');assert not p.locator('.wbk-kept').count()
    route('arcRule-3');assert not p.locator('.wbk-reply').count();c('exitGuest')
    u('u.wind/ypo');u('u.wind/05173');r('missing')
    assert not p.locator('.lost-repair').count()
    u('u.wind/ypo?bad-ink');r('dead');assert 'bad-ink' not in e('JSON.stringify(S)')
    for q in ['上网卡','旧网址','上往卡','死链']:f(q);r('wbkDesk')
    u('U.WIND/YP0');r('wbkSeat')
    print('faded address, guest, editing the last character, three bookmarks and two follow-ups passed')

def papercut(t):
    p=t.p;c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    route=lambda key:u(e('k=>address(k)',key))
    route('ponyRoom-1');l('nwsTree','#r-ponyRoom-1 ');l('nwsDesk');r('nwsDesk')
    shapes=lambda:e('S.tasks.nws?.pattern')
    pixels=lambda sel:p.locator(sel).first.evaluate("n=>n.toDataURL()")
    design='.nws-cut canvas'
    start=pixels(design)
    c('nwsBlank');c('nwsHang')
    assert not e('Q.hasEcho("ponyRoom-1")')
    c('nwsInk',1);c('nwsTool',2);c('nwsSnip',31)
    assert p.locator('.nws-cut [aria-pressed=true]').count()==4
    k('[data-act=nwsSnip][data-val="31"]','ArrowRight')
    assert p.locator('[data-act=nwsSnip]:focus').get_attribute('data-val')=='32'
    p.keyboard.press('Enter')
    assert p.locator('.nws-cut [aria-pressed=true]').count()==8
    c('nwsTool',3);c('nwsSnip',21)
    assert p.locator('.nws-cut [aria-pressed=true]').count()==16
    art=pixels(design);pattern=shapes()
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert art!=start and pixels(design)==art and shapes()==pattern
    c('nwsUndo');assert shapes()!=pattern
    c('nwsSnip',21);assert pixels(design)==art
    c('nwsHang')
    assert e("Q.hasEcho('kpsSill-1') && Q.hasEcho('ponyRoom-1')")
    assert e("S.wall==='sky'")
    c('nwsBlank');assert pixels(design)!=art and pixels('.nws-saved canvas')==art
    c('nwsRestore');assert pixels(design)==art
    sky=pixels('#sky');c('wall','nws');assert pixels('#sky')==sky
    charm=pixels('.nws-charm canvas')
    p.reload();assert e('S.wall==="nws"') and pixels('.nws-charm canvas')==charm
    l('kpsSill-1','.nws-saved ');r('kpsSill')
    assert pixels('#r-kpsSill-1 .nws-reply canvas')==art
    l('nwsWindow','#r-kpsSill-1 ');l('nwsDesk');assert pixels(design)==art
    route('ponyRoom-1')
    assert pixels('#r-ponyRoom-1 .nws-reply canvas')==art
    u('u.wind/me');c('denPut','nws');assert e('S.tasks.den.row.includes("nws")')
    u('nav.qc/correction');c('guestSearch');route('nwsDesk')
    assert not p.locator('.nws-cut,.nws-saved,.nws-reply,[data-act=nwsHang]').count()
    route('kpsSill-1');assert not p.locator('.nws-reply').count();c('exitGuest')
    for term in ['空信封','报花','剪窗花','减窗花']:
        f(term);r('nwsDesk')
    c('settings',area='#tray ');c('wall','sky');c('close')
    assert pixels('#sky')==sky and not e('S.ending||S.clues.path')
    print('paper flower symmetry, keyboard, undo, restore and stamped windows passed')

def mapfind(t):
    p=t.p
    c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    u('nav.qc/atlas');r('atlas')
    def choose(word):
     field=p.locator('#at-term')
     field.fill(word);field.press('Enter')
     return e("""()=>[...paper.querySelectorAll('.at-stop')].map(t=>t.dataset.stop)""")
    assert choose('螢火蟲')==['fly']
    l('flyPond');r('flyPond');c('atlasReturn','fly');r('atlas')
    p.reload();assert p.locator('#at-term').input_value()=='螢火蟲'
    assert 'inkb' in choose('三角尺 2021年') and 'inkb' in choose('同學錄')
    assert '三角尺' in p.inner_text('.at-writer')
    c('atlasArea',4);assert not p.locator('.at-stop').count()
    c('atlasWiden');assert p.locator('.at-stop[data-stop=inkb]').count()
    c('atlasPin','inkb');c('atlasMode','star');l('inkbAsk')
    assert not e('Q.streetAt().more')
    t.enter('watchStory','inkb');c('atlasReturn','inkb')
    c('atlasMode','more');assert p.locator('.at-stop[data-stop=inkb]').count()
    assert not choose('<img alt=q>');assert not p.locator('#paper img[alt=q]').count()
    c('atlasClear');c('atlasMode','all')
    assert 'ocm' in choose('二手相機') and 'lio' in choose('舞獅')
    assert not choose('从未存在的橙子012');c('atlasFull');assert p.locator('#filter [name=q]').input_value()=='从未存在的橙子012'
    u('nav.qc/correction');c('guestSearch');u('nav.qc/atlas')
    assert 'wed' in choose('論壇婚禮') and not p.locator('.at-book').count()
    c('atlasClear');assert p.locator('.at-stop').count()>30
    print('map name, action, author and year; mixed scripts, filter recovery, guest and back/restore')

def sugarbox(t):
    p=t.p;c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    route=lambda key:u(e('k=>address(k)',key))
    route('trnRide-8');l('cndRoll','#r-trnRide-8 ');l('cndDesk');r('cndDesk')
    photo=lambda sel='.cnd-pane canvas':p.locator(sel).first.evaluate('n=>n.toDataURL()')
    progress=lambda:e('S.tasks.cnd?.strip.length')
    c('cndSubmit');assert not e('Q.hasEcho("trnRide-8")')
    c('cndStep');assert progress()==4
    k('#cnd-car','End');assert e('S.tasks.cnd.car===24')
    c('cndGo');p.wait_for_timeout(515);c('cndGo')
    partial=progress();assert 4<partial<32,partial
    img=photo();c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert progress()==partial and photo()==img
    c('cndBack');assert progress()<partial
    c('cndAgain');assert progress()==0
    c('cndPark',12)
    for _ in range(8):t.enter('cndStep')
    assert progress()==32
    c('cndSubmit');assert not e('Q.hasEcho("trnRide-8")')
    assert '挡' in p.inner_text('.cnd-status')
    c('cndAgain');k('#cnd-car','Home')
    for n in range(8):
        if n==4:k('#cnd-car','End')
        t.enter('cndStep')
    art=photo();assert art!=img
    c('cndSubmit')
    assert e('Q.hasEcho("trnRide-8")&&Q.hasEcho("trnBox-6")')
    assert art==photo('.cnd-receipt canvas')
    c('cndAgain');c('cndPark',12);c('cndStep');assert photo()!=art
    l('trnBox-6','.cnd-receipt ');r('trnBox')
    assert photo('#r-trnBox-6 .cnd-return canvas')==art
    l('cndDesk','#r-trnBox-6 .cnd-return ');r('cndDesk');c('cndFetch')
    assert photo()==art
    route('pxdPins-3');l('cndLine','#r-pxdPins-3 ');l('cndDesk')
    l('trnRide-8','.cnd-receipt ');r('trnRide')
    assert photo('#r-trnRide-8 .cnd-return canvas')==art
    u('u.wind/me');c('denPut','cnd');assert e('S.tasks.den.row.includes("cnd")')
    for q in ['纸厂换糖','糖箱扫描','扫描仪','扫瞄仪']:
        f(q);r('cndDesk')
    u('nav.qc/correction');c('guestSearch');route('cndDesk')
    assert not p.locator('#cnd-car,.cnd-receipt,[data-act=cndSubmit]').count()
    route('trnBox-6');assert not p.locator('.cnd-return').count()
    c('exitGuest');route('cndDesk');assert photo()==art
    assert not e('S.ending||S.clues.path')
    print('moving scan, pause and reload, two exposures, return prints and guest passed')

def nightwalk(t):
    p=t.p;c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    route=lambda key:u(e('k=>address(k)',key))
    route('flyLater-8');l('jogVest','#r-flyLater-8 ');l('jogDesk');r('jogDesk')
    path=lambda:e('S.tasks.jog?.paths[S.tasks.jog.map]')
    pic=lambda sel='.jog-board canvas':p.locator(sel).first.evaluate('n=>n.toDataURL()')
    empty=pic()
    blocked=p.locator('[data-act=jogStep][data-val="2"]')
    assert blocked.get_attribute('aria-disabled')=='true'
    box=blocked.bounding_box();p.mouse.click(box['x']+box['width']/2,box['y']+box['height']/2)
    assert pic()==empty and not e("Q.hasEcho('flyLater-8')")
    c('jogStep',1);assert path()==[0,1]
    k('.jog-board','ArrowRight');assert path()==[0,1,2]
    c('jogDir','down');assert path()==[0,1,2,3]
    c('jogStep',0);assert '岔口' in p.inner_text('.jog-status')
    c('jogFork');assert path()==[0,1,2,3]
    t.enter('jogHint');assert path()==[0,1,2,3] and p.locator('.jog-hint').count()==1
    c('jogStep',4);half=pic()
    c('jogMap',1);c('jogStep',3);assert path()==[0,3]
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ');assert path()==[0,3]
    c('jogMap',0);assert pic()==half
    for j in [5,6,3,0]:c('jogStep',j)
    assert '茶亭' in p.inner_text('.jog-status')
    c('jogSend');assert e("Q.hasEcho('flyLater-8')&&Q.hasEcho('blbBrick-7')&&!Q.hasEcho('tgmChalk-8')")
    short=pic('.jog-sent canvas');assert short!=empty
    l('blbBrick-7','.jog-sent ');assert short==pic('#r-blbBrick-7 .jog-letter canvas')
    l('jogLamp','#r-blbBrick-7 ');l('jogDesk');c('jogMap',1);assert path()==[0,3]
    c('jogUndo');assert path()==[0]
    for step in ['up','right','down','right','up','right','down','left','down','left','up','left']:
        c('jogDir',step)
    assert path()==[0,1,2,3,4,7,8,9,4,5,6,3,0]
    c('jogSend');long=pic('.jog-sent canvas');assert long!=short
    l('tgmChalk-8','.jog-sent ');assert pic('#r-tgmChalk-8 .jog-letter canvas')==long
    l('jogDesk','.jog-letter ');c('jogReset');assert path()==[0] and pic('.jog-sent canvas')==long
    u('u.wind/me');c('denPut','jog')
    assert e('S.tasks.den.row.includes("jog")')
    for q in ['夜跑','听友会','夜泡','一笔跑完']:
        f(q);r('jogDesk')
    u('nav.qc/correction');c('guestSearch');route('jogDesk')
    assert not p.locator('[data-act=jogSend],.jog-sent,.jog-letter').count()
    route('flyLater-8');assert not p.locator('.jog-letter').count()
    c('exitGuest');route('jogDesk');assert pic('.jog-sent canvas')==long
    assert not e('S.ending||S.clues.path')
    print('evening routes, fork recovery, cross-map drafts, lantern prints and guest passed')

def classchat(t):
    p=t.p;c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    route=lambda key:u(e('k=>address(k)',key))
    u('u.wind/cabbage');c('greet');assert p.locator('.postPick').count()==3
    c('postPick',2);p.locator('#postForm .primary').click()
    route('typBook-7');l('chtFiles','#r-typBook-7 ');l('chtRoom');r('chtRoom')
    assert not p.locator('.cht-earned').count()
    c('chtFace',0);assert '游' in p.inner_text('.cht-log') and not e('S.tasks.cht.ok')
    c('chtAsk');l('inkbNames-3','.cht-log ');t.route('inkbNames');c('back')
    assert e('S.tasks.cht.asked&1')
    c('chtFace',2);assert e('S.tasks.cht.ok===1')
    c('chtNext');t.enter('chtFace',1);assert e('S.tasks.cht.ok===3')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e('S.tasks.cht.ok===3&&S.tasks.cht.tab===1')
    c('chtSeat',2);c('chtFace',0);c('chtNext')
    note='窗边多一把椅子 <收好> & 折好'
    p.fill('#cht-text',note);p.reload()
    assert p.input_value('#cht-text')==note and not e("Q.hasEcho('inkbNames-8')")
    c('chtBye',2);k('#cht-text','Enter')
    assert e("Q.hasEcho('inkbNames-8')&&Q.hasEcho('inkbSail-8')&&Q.hasEcho('typBook-7')")
    assert note in p.inner_text('.cht-log') and not p.locator('.cht-log 收好').count()
    l('inkbSail-8','.cht-earned ');r('inkbSail')
    assert note not in p.inner_text('#paper') and p.is_visible('#r-inkbSail-8 .cht-return')
    l('chtAir','#r-inkbSail-8 ');l('chtRoom');r('chtRoom')
    l('inkbNames-8','.cht-earned ');l('chtScreen','#r-inkbNames-8 ');l('chtRoom')
    l('inkbClear','.cht-earned ');c('greet');assert p.locator('.postPick').count()==6
    for i in (3,4,5):
        t.enter('postPick',i);assert '留空' in p.inner_text('#postExample')
    p.locator('#postForm .primary').click()
    assert '纸船' in p.inner_text('.postNote') and e('S.tasks.bell.inkbClear.stamp===5')
    pic=p.locator('.postNote canvas[data-post-stamp="5"]').evaluate('e=>e.toDataURL()')
    p.reload();c('postCheck');r('mailbox')
    assert p.locator('.postRows [data-go=inkbClear] canvas').evaluate('e=>e.toDataURL()')==pic
    l('cabbage','.postRows ');assert '风铃' in p.inner_text('.postNote')
    u('u.wind/me');c('denPut','cht');assert e('S.tasks.den.row.includes("cht")')
    for query in ['聊天室','群聊','表情包','聊夭室']:
        f(query);r('chtRoom')
    assert not e("Q.find('窗边多一把椅子',{allowed:pageAllowed}).length")
    u('nav.qc/correction');c('guestSearch');route('chtRoom')
    assert note not in p.inner_text('#paper') and not p.locator('.cht-earned,#cht-text,.cht-log,[data-act=chtFace]').count()
    route('inkbSail-8');assert not p.locator('.cht-return').count()
    c('exitGuest');route('chtRoom');assert note in p.inner_text('.cht-log')
    assert not e('S.ending||S.clues.path')
    print('seat chat, hints, local line, stamps, nameplates and guest privacy passed')

def webring(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    route('sgnAlbum-2');l('rblStrip','#r-sgnAlbum-2 ');l('rblDesk');r('rblDesk')
    assert not p.locator('[data-act=rblTest],.rbl-return,[data-act=rblFix]').count()
    c('rblHint');assert '第 1' in p.inner_text('.rbl-tip')
    c('rblRoll',0);assert e('S.tasks.rbl.height[0]===0')
    t.enter('rblRoll',1)
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e('S.tasks.rbl.height.join("")==="02211"')
    for i in (1,2,3,3,4,4):c('rblRoll',i)
    assert e('!S.tasks.rbl.done&&!S.tasks.rbl.tried')
    c('rblTest');assert '0030' in p.inner_text('.rbl-meter') and '两' in p.inner_text('.rbl-log')
    l('rblRolls','.rbl-log ');r('rblRolls');c('back')
    c('rblFix')
    assert e("Q.hasEcho('sgnAlbum-2')&&Q.hasEcho('sgnDoor-3')")
    assert '0029' in p.inner_text('.rbl-meter') and not e('S.tasks.sgn')
    assert not e('Q.goodRibbon({...S.tasks.rbl,height:[1,0,0,0,0]})')
    assert not e("Q.goodRibbon({...S.tasks.rbl,doors:['sgnLens','no-page']})")
    l('sgnDoor-3','.rbl-done ');r('sgnDoor');assert p.is_visible('#r-sgnDoor-3 .rbl-return')
    l('rblCut','#r-sgnDoor-3 ');l('rblDesk')
    l('sgnAlbum-2','.rbl-done ');assert p.is_visible('#r-sgnAlbum-2 .rbl-return')
    u('u.wind/me')
    assert p.locator('.rbl-pair [data-go]').count()==2
    l('sgnLens','.rbl-pair ');r('sgnLens');c('back')
    c('rblEdit');p.select_option('#rbl-left','hutears')
    p.locator('#rbl-links .primary').click()
    assert p.is_visible('#rbl-error')
    p.select_option('#rbl-right','chtKey');p.locator('#rbl-links .primary').click();p.reload()
    assert e('S.tasks.rbl.doors.join(" ")==="hutears chtKey"')
    l('chtKey','.rbl-pair ');r('chtKey');c('back')
    c('rblTake');assert not p.locator('.rbl-pair').count()
    c('rblHang');assert p.is_visible('.rbl-pair [data-go=chtKey]')
    c('denMode','replay');c('denRun','rbl');r('rblDesk')
    assert not p.locator('.rbl-done').count()
    c('denExit');assert p.is_visible('.rbl-pair [data-go=chtKey]')
    for term in ['个人网站','网页制作','访客计数器','网页制做']:
        f(term);r('rblDesk')
    u('nav.qc/correction');c('guestSearch');route('rblDesk')
    assert not p.locator('[data-act=rblRoll],.rbl-done').count()
    route('sgnAlbum-2');assert not p.locator('.rbl-return').count()
    u('u.wind/me');assert not p.locator('.rbl-pair,[data-act=rblEdit]').count()
    c('exitGuest');u('u.wind/me');assert p.is_visible('.rbl-pair [data-go=chtKey]')
    assert not e('S.ending||S.clues.path||S.tasks.sgn')
    print('page footer, one visitor counted twice, custom webring and private replay ok')

def dialup(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    route('finPocket-4');l('mdmWire','#r-finPocket-4 ');l('mdmDesk');r('mdmDesk')
    c('mdmSkip')
    assert '占线' in p.inner_text('.mdm-result') and not e("Q.hasEcho('finPocket-4')")
    c('mdmEdit')
    for i in [1,3,6]:c('mdmSlot',i)
    c('mdmSkip')
    assert '还差' in p.inner_text('.mdm-result') and not e("Q.hasEcho('pgrFind-8')")
    c('mdmEdit');c('mdmClear');c('mdmHelp')
    t.enter('mdmSlot',2);c('mdmSlot',4);c('mdmSlot',7)
    assert e('S.tasks.mdm.mask===148')
    c('mdmStep');c('mdmStep');c('mdmStep')
    assert e('S.tasks.mdm.at===3') and '请讲' in p.inner_text('.mdm-caption')
    assert p.locator('.mdm-progress').get_attribute('aria-valuenow')=='5'
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e('S.tasks.mdm.at===3&&S.tasks.mdm.mask===148')
    c('mdmStep');assert p.locator('.mdm-progress').get_attribute('aria-valuenow')=='7'
    c('mdmPlay')
    p.wait_for_selector('.mdm-done',timeout=6400)
    assert e("Q.hasEcho('finPocket-4')&&Q.hasEcho('pgrFind-8')") and not e('S.tasks.fin||S.tasks.pgr')
    assert p.locator('.mdm-log li').count()==3
    c('mdmFrame');assert p.locator('.mdm-display').get_attribute('data-frame')=='1'
    l('finPocket-4','.mdm-done ');r('finPocket')
    assert p.is_visible('#r-finPocket-4 .mdm-return')
    l('mdmWire','#r-finPocket-4 ');l('mdmDesk')
    l('pgrFind-8','.mdm-done ');r('pgrFind')
    assert p.is_visible('#r-pgrFind-8 .mdm-return')
    l('mdmPot','#r-pgrFind-8 ');l('mdmDesk')
    for q in ['拨号上网','拔号上网','断点续传','电话占线']:
        f(q);r('mdmDesk')
    assert not e("S.ending||S.clues.path")
    u('nav.qc/correction');c('guestSearch');route('mdmDesk')
    assert not p.locator('.mdm-done,[data-act=mdmSlot],.mdm-log').count()
    route('finPocket-4');assert not p.locator('.mdm-return').count()
    c('exitGuest');route('mdmDesk');assert p.is_visible('.mdm-done')
    u('u.wind/me');c('denMode','replay');c('denRun','mdm');r('mdmDesk')
    for i in [2,3,7]:c('mdmSlot',i)
    c('mdmSkip');assert p.is_visible('.mdm-done') and e('S.tasks.mdm.mask===140')
    c('denExit');assert e('S.tasks.mdm.mask===148')
    print('one phone line, callback slots, resume, both endings, guest and practice ok')

def subtitles(t):
    p=t.p;c,l,k,e,r,u,f=t.cmd,t.link,t.key,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    route('jogLamp-6');l('sbtTalk','#r-jogLamp-6 ');l('sbtDesk');r('sbtDesk')
    assert not p.locator('.sbt-gift,[data-act=sbtSend]').count()
    c('sbtMark')
    assert '早' in p.inner_text('.sbt-read') and e('S.tasks.sbt.times[0]===0')
    c('sbtNext');t.enter('sbtMark')
    assert e("S.tasks.sbt.pick===1&&S.tasks.sbt.times[0]===1")
    c('sbtGuide');l('sbtClock','.sbt-guide ');r('sbtClock');c('back')
    k('#sbt-seek','Home')
    for _ in range(6):k('#sbt-seek','ArrowRight')
    c('sbtMark');assert '桥' in p.inner_text('.sbt-read')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e("S.tasks.sbt.times.join()==='1,6,-1'&&S.tasks.sbt.at===6")
    c('sbtPrev');c('sbtPrev');c('sbtMark')
    assert e('S.tasks.sbt.times[1]===4&&S.tasks.sbt.pick===2')
    k('#sbt-seek','End');c('sbtMark')
    assert '晚' in p.inner_text('.sbt-read')
    c('sbtPrev');c('sbtPrev');c('sbtMark')
    assert not e("Q.hasEcho('flyRepeat-8')")
    c('sbtSend')
    assert e("Q.hasEcho('flyRepeat-8')&&Q.hasEcho('jogLamp-6')")
    assert not p.locator('.sbt-caption:visible').count() and '留白' in p.inner_text('.sbt-read')
    c('wall','sbt','.sbt-gift ')
    sky=lambda:e("$('sky').toDataURL()")
    wallpaper=sky();p.reload();assert e("S.wall==='sbt'") and sky()==wallpaper
    l('flyRepeat-8','.sbt-gift ');r('flyRepeat')
    assert p.is_visible('#r-flyRepeat-8 .sbt-return')
    l('sbtStill','#r-flyRepeat-8 ');l('sbtDesk')
    l('jogLamp-6','.sbt-gift ');assert p.is_visible('#r-jogLamp-6 .sbt-return')
    for term in ['字幕组','字幕祖','打轴','时间轴','字幕文件']:
        f(term);r('sbtDesk')
    u('nav.qc/correction');c('guestSearch');route('sbtDesk')
    assert not p.locator('.sbt-gift,.sbt-caption,[data-act=sbtMark]').count() and sky()!=wallpaper
    route('flyRepeat-8');assert not p.locator('.sbt-return').count()
    c('exitGuest');assert sky()==wallpaper
    route('sbtDesk');c('wall','sky','.sbt-gift ');assert e('S.wall==="sky"')
    assert not e('S.ending||S.clues.path||S.tasks.jog||S.tasks.fly')
    print('subtitle timing, blank bridge still, guest, wallpaper and both replies ok')

def dressup(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    route('hctSample-5');l('dlxCurl','#r-hctSample-5 ');l('dlxDesk');r('dlxDesk')
    assert not p.locator('[data-act=dlxFold],.dlx-gift').count()
    image=lambda:e("document.querySelector('.dlx-stage canvas').toDataURL()")
    prev=image()
    for n,i in enumerate([1,2,3,1]):
        t.enter('dlxPick',n*4+i)
        assert image()!=prev
        prev=image()
    assert not e("Q.hasEcho('hctSample-5')||Q.hasEcho('btlPaper-7')")
    t.enter('dlxTurn');assert '背面' in p.inner_text('.dlx-stage')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e('S.tasks.dlx.turn&&S.tasks.dlx.pick.join("")==="1231"')
    c('dlxTurn');assert image()==prev
    c('dlxTurn');t.enter('dlxFold')
    assert p.is_visible('.dlx-gift') and e("Q.hasEcho('hctSample-5')&&Q.hasEcho('btlPaper-7')")
    assert not e('S.tasks.btl||S.tasks.hct||S.ending||S.clues.path')
    assert not e('Q.goodDoll({...S.tasks.dlx,print:[0,4,0,0]})||Q.goodDoll({...S.tasks.dlx,print:null,wear:true})')
    c('dlxWear');r('den');p.reload();assert p.is_visible('.dlx-badge')
    assert '1231'==p.locator('.dlx-badge canvas').get_attribute('data-dlx')
    c('dlxTake');assert not p.locator('.dlx-badge').count()
    route('dlxDesk');c('dlxEdit');c('dlxPick',0);p.reload()
    assert e('S.tasks.dlx.print.join("")==="1231"&&S.tasks.dlx.pick.join("")==="0231"')
    c('dlxUndo');assert p.is_visible('.dlx-gift')
    l('btlPaper-7','.dlx-gift ');r('btlPaper');assert p.is_visible('#r-btlPaper-7 .dlx-reply')
    l('dlxEar','#r-btlPaper-7 ');l('dlxDesk');l('hctSample-5','.dlx-gift ');r('hctSample')
    assert p.is_visible('#r-hctSample-5 .dlx-reply')
    for q in ['头像装扮','头象装扮','纸娃娃换装','换装游戏']:
        f(q);r('dlxDesk')
    c('dlxWear');u('nav.qc/correction');c('guestSearch');route('dlxDesk')
    assert not p.locator('.dlx-badge,.dlx-gift,[data-act=dlxEdit],canvas[data-dlx="1231"]').count()
    route('btlPaper-7');assert not p.locator('.dlx-reply').count()
    c('exitGuest');u('u.wind/me');c('denMode','replay');c('denRun','dlx');r('dlxDesk')
    c('dlxMix');c('dlxTurn');c('dlxFold')
    assert p.is_visible('.dlx-gift') and not p.locator('[data-act=dlxWear]').count()
    c('denExit');assert e('S.tasks.dlx.print.join("")==="1231"&&S.tasks.dlx.wear')
    print('paper avatar, dress-up, reverse, fold, letters, wear, guest and replay ok')

def serial(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    route('btlQuiet-5');l('lftNew','#r-btlQuiet-5 ');l('lftDesk');r('lftDesk')
    assert not p.locator('.lft-end,[data-act=lftPickEnd]').count()
    t.enter('lftGo','1');c('lftGo','1')
    assert e("S.tasks.lft.path==='11'&&S.tasks.lft.shelf===0")
    c('lftBack');c('lftGo','0')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e("S.tasks.lft.path==='10'&&!Q.hasEcho('btlQuiet-5')")
    p.set_viewport_size({'width':390,'height':844})
    t.enter('lftText');assert p.locator('.lft-story li').count()==3
    assert e("""document.activeElement.matches('.lft-story')&&
        document.activeElement.getBoundingClientRect().bottom<=paper.getBoundingClientRect().bottom+1""")
    t.enter('lftText');assert not p.locator('.lft-story').count()
    p.set_viewport_size({'width':1366,'height':768})
    c('lftGo','1')
    assert e("S.tasks.lft.shelf===32&&Q.hasEcho('btlQuiet-5')&&Q.hasEcho('dyrWide-8')")
    assert not e("S.tasks.dyr||S.tasks.btl||S.ending||S.clues.path")
    assert p.is_visible('.lft-end') and p.locator('.lft-story li').count()==4
    assert not e("Q.goodSerial({...S.tasks.lft,shelf:2})||Q.goodSerial({...S.tasks.lft,path:'102'})||Q.goodSerial({...S.tasks.lft,bookmark:8})")
    l('dyrWide-8','.lft-end ');r('dyrWide');assert p.is_visible('#r-dyrWide-8 .lft-letter')
    l('lftRoof','#r-dyrWide-8 ');l('lftDesk')
    c('lftBack');assert e("S.tasks.lft.shelf===32&&S.tasks.lft.path==='10'&&Q.hasEcho('dyrWide-8')")
    c('lftGo','0');assert e('S.tasks.lft.shelf===48')
    c('lftPickEnd',5);assert e("S.tasks.lft.path==='101'")
    c('lftFirst')
    words=set();pics=set()
    for i in range(8):
        if i:c('lftFirst')
        for choice in format(i,'03b'):c('lftGo',choice)
        words.add(p.inner_text('.lft-end strong'))
        pics.add(e("document.querySelector('.lft-stage canvas').toDataURL()"))
    assert len(words)==len(pics)==8
    p.reload();assert e('S.tasks.lft.shelf===255')
    assert p.locator('[data-act=lftPickEnd]').count()==8
    c('lftPickEnd',3);l('btlQuiet-5','.lft-end ');assert p.is_visible('#r-btlQuiet-5 .lft-letter')
    for q in ['故事接龙','故事接笼','接龙小说','短篇连载','楼下继续']:
        f(q);r('lftDesk')
    assert e("S.tasks.lft.path==='011'")
    u('nav.qc/correction');c('guestSearch');route('lftDesk')
    assert not p.locator('.lft-end,[data-act=lftGo],[data-act=lftPickEnd]').count()
    route('dyrWide-8');assert not p.locator('.lft-letter').count()
    c('exitGuest');u('u.wind/me');c('denMode','replay');c('denRun','lft');r('lftDesk')
    for i in range(3):c('lftGo','0')
    assert e('S.tasks.lft.shelf===1')
    c('denExit');assert e('S.tasks.lft.shelf===255&&S.tasks.lft.bookmark===3')
    print('branching serial, 8 independent endings, partial read, backtrack, shelf, letters and private replay ok')

def photoalbum(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    route('imeTin-4');l('nphSleeve','#r-imeTin-4 ');l('nphDesk');r('nphDesk')
    assert p.locator('.nph-board button').count()==8
    c('nphTile',0);assert '空格' in p.inner_text('.nph-msg')
    assert not e("Q.hasEcho('imeTin-4')||S.tasks.nph?.steps")
    c('nphSample');assert p.is_visible('.nph-thumb')
    t.enter('nphTile',5);assert e("S.tasks.nph.board==='352140678'")
    c('nphUndo');assert e("S.tasks.nph.steps===0&&S.tasks.nph.board==='352148670'")
    c('nphTile',7);c('nphReset')
    assert not e("Q.goodAlbum({...S.tasks.nph,board:'532148670'})||Q.goodAlbum({...S.tasks.nph,board:'123456789'})||Q.goodAlbum({...S.tasks.nph,undo:'888'})")
    for i in [5,2,1,0]:c('nphTile',i)
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e('S.tasks.nph.steps===4&&S.tasks.nph.board[0]==="0"')
    for n in range(6):
        t.enter('nphHelp')
        hint=p.locator('.nph-board .nph-hint')
        assert hint.count()==1
        assert str(6-n) in p.inner_text('.nph-msg')
        hint.press('Enter')
    assert e("Q.hasEcho('imeTin-4')&&Q.hasEcho('penMeet-6')&&S.tasks.nph.steps===10")
    assert p.is_visible('.nph-gift') and not e('S.tasks.ime||S.tasks.pen||S.ending||S.clues.path')
    pics=set()
    for n in (1,2,0):
        c('nphLook',n)
        pics.add(e("Q.albumPrint().toDataURL()"))
    assert len(pics)==3
    p.reload();assert e('S.tasks.nph.crop===0')
    l('penMeet-6','.nph-gift ');r('penMeet');assert p.is_visible('#r-penMeet-6 .nph-return')
    l('nphFlag','#r-penMeet-6 ');l('nphDesk')
    l('imeTin-4','.nph-gift ');r('imeTin');assert p.is_visible('#r-imeTin-4 .nph-return')
    for q in ['网络相册','网络相侧','九宫格拼图','照片拼接','手帕相册']:
        f(q);r('nphDesk')
    u('nav.qc/correction');c('guestSearch');route('nphDesk')
    assert not p.locator('.nph-gift,.nph-board,[data-act=nphLook]').count()
    route('penMeet-6');assert not p.locator('.nph-return').count()
    c('exitGuest');u('u.wind/me');c('denMode','replay');c('denRun','nph');r('nphDesk')
    for n in '5210345214':c('nphTile',n)
    c('nphLook',2);assert e('S.tasks.nph.crop===2')
    c('denExit');assert e('S.tasks.nph.crop===0')
    print('sliding album, valid shuffle, hint path, zoomed prints, guest and independent replay ok')

def diskcopy(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    route('blbAir-8');l('dkpTray','#r-blbAir-8 ');l('dkpDesk');r('dkpDesk')
    c('dkpSeal');assert '还' in p.inner_text('.dkp-msg')
    t.enter('dkpFile',0);c('dkpFile',1)
    assert '同名' in p.inner_text('.dkp-msg') and e('S.tasks.dkp.loc.join("")==="100000"')
    c('dkpFile',2);c('dkpFile',3)
    assert '还差' in p.inner_text('.dkp-msg') and e('S.tasks.dkp.loc.join("")==="101000"')
    c('dkpFile',4);c('dkpSeal')
    assert not e("Q.hasEcho('blbAir-8')||Q.hasEcho('typCopy-1')")
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e("S.tasks.dkp.loc.join('')==='101010'")
    c('dkpDrive',2)
    p.locator('[data-act=dkpFile][data-val="1"]').drag_to(p.locator('[data-act=dkpDrive][data-val="2"]'))
    assert e('S.tasks.dkp.loc[1]===2')
    c('dkpFile',3);c('dkpFile',3);assert e('S.tasks.dkp.loc[3]===0')
    c('dkpFile',3);t.enter('dkpFile',5)
    assert not e("Q.goodDisks({...S.tasks.dkp,loc:[1,1,0,0,0,0]})||Q.goodDisks({...S.tasks.dkp,loc:[2,0,0,0,0,0],done:true})")
    c('dkpSeal');assert p.is_visible('.dkp-gift')
    assert e("Q.hasEcho('blbAir-8')&&Q.hasEcho('typCopy-1')&&!S.tasks.typ&&!S.tasks.blb")
    frames=set()
    for n in range(6):
        c('dkpView',n);frames.add(e("document.querySelector('.dkp-photo canvas').toDataURL()"))
    assert len(frames)==6
    p.reload();assert e('S.tasks.dkp.peek===5')
    l('typCopy-1','.dkp-gift ');r('typCopy');assert p.is_visible('#r-typCopy-1 .dkp-letter')
    l('dkpMove','#r-typCopy-1 ');l('dkpDesk')
    l('blbAir-8','.dkp-gift ');r('blbAir');assert p.is_visible('#r-blbAir-8 .dkp-letter')
    for q in ['软盘拷贝','软盘考贝','网络硬盘','同名文件','机房值日']:
        f(q);r('dkpDesk')
    assert not e("S.ending||S.clues.path")
    u('nav.qc/correction');c('guestSearch');route('dkpDesk')
    assert not p.locator('.dkp-gift,[data-act=dkpFile],[data-act=dkpView]').count()
    route('blbAir-8');assert not p.locator('.dkp-letter').count()
    c('exitGuest');u('u.wind/me');c('denMode','replay');c('denRun','dkp')
    c('dkpHint');assert p.is_visible('.dkp-hint')
    for n in [1,3,5]:c('dkpFile',n)
    c('dkpDrive',2)
    for n in [0,2,4]:c('dkpFile',n)
    c('dkpSeal');assert e('S.tasks.dkp.done&&S.tasks.dkp.loc[0]===2')
    c('denExit');assert e('S.tasks.dkp.loc[0]===1&&S.tasks.dkp.peek===5')
    print('diskette space, duplicate name, drag, keyboard, two packings, six files and both letters ok')

def garden(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    route('lkrHook-7');l('nbgBeans','#r-lkrHook-7 ');l('nbgDesk');r('nbgDesk')
    assert not p.locator('.nbg-gift').count()
    for i in range(3):
        c('nbgSeed',i);t.enter('nbgPot',i)
    assert e('S.tasks.nbg.pots.join("")==="147"')
    c('nbgVisit',0);r('sodSeed')
    assert p.is_visible('.nbg-visit');t.enter('nbgHelp',0);r('nbgDesk')
    assert e('S.tasks.nbg.pots.join("")==="258"')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e('S.tasks.nbg.helped===1')
    route('sodSeed');assert not p.locator('[data-act=nbgHelp]').count()
    l('nbgDesk','.nbg-visit ');c('nbgVisit',1);r('lkrLate');c('nbgHelp',1)
    assert e('S.tasks.nbg.pots.join("")==="369"&&!S.tasks.sod&&!S.tasks.lkr')
    c('nbgPot',0);c('nbgPot',2)
    assert not p.locator('[data-act=nbgSend]').count()
    c('nbgPot',1);c('nbgSend')
    assert all(e("n=>Q.hasEcho(n)",n) for n in ['lkrHook-7','dyrDesk-4','sodStraw-3'])
    assert e('S.tasks.nbg.sent&&S.tasks.nbg.book.join("")==="012"')
    assert not e("Q.goodGarden({...S.tasks.nbg,book:[]})||Q.goodGarden({...S.tasks.nbg,pots:[0,10,12]})||Q.goodGarden({...S.tasks.nbg,book:['xyz']})")
    for dest,start in [('sodStraw-3','nbgGate'),('lkrHook-7','nbgBeans'),('dyrDesk-4','nbgMenu')]:
        l(dest,'.nbg-gift ');assert p.is_visible('#r-'+dest+' .nbg-letter')
        l(start,'#r-'+dest+' ');l('nbgDesk');r('nbgDesk')
    c('nbgAgain');c('nbgSeed',2)
    for i in range(3):
        for _ in range(4):c('nbgPot',i)
    assert e("Q.hasEcho('sodStraw-3')&&S.tasks.nbg.pots.join()==='12,12,12'")
    c('nbgSend');c('nbgBook');assert p.locator('.nbg-book li').count()==2
    p.reload();assert e('S.tasks.nbg.book.join()==="222,012"')
    for q in ['网页农场','网页农厂','好友农场','偷菜','阳台菜园']:
        f(q);r('nbgDesk')
    u('nav.qc/correction');c('guestSearch');route('nbgDesk')
    assert not p.locator('.nbg-gift,.nbg-book,[data-act=nbgPot]').count()
    route('sodStraw-3');assert not p.locator('.nbg-letter').count()
    c('exitGuest');u('u.wind/me');c('denMode','replay');c('denRun','nbg')
    assert not p.locator('[data-act=nbgBook]').count()
    c('nbgPot',1);c('denExit');assert e('S.tasks.nbg.book.join()==="222,012"')
    assert not e('S.ending||S.clues.path||S.tasks.dyr')
    print('balcony sowing, two doors, 3 letters, solo crop, recipes, guest, save and practice ok')

def cloudcar(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    route('winBell-2');l('cmbBang','#r-winBell-2 ');l('cmbDesk');r('cmbDesk')
    assert not p.locator('.cmb-gift,[data-act=cmbLoose]').count()
    c('cmbStill');assert p.locator('.cmb').get_attribute('data-still')=='1'
    c('cmbCatch',1);assert '饭' in p.inner_text('.cmb-note') and e('!S.tasks.cmb?.mask')
    t.enter('cmbCatch',4);t.enter('cmbCatch',0)
    assert e('S.tasks.cmb.mask===5&&!Q.hasEcho("winBell-2")')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e('S.tasks.cmb.mask===5&&S.tasks.cmb.still&&!S.tasks.cmb.done')
    assert p.locator('[data-act=cmbCatch]:enabled').count()==4
    c('cmbCatch',2);c('cmbLoose')
    assert e('S.tasks.cmb.done&&Q.hasEcho("winBell-2")&&Q.hasEcho("trnDesk-7")')
    assert not e('Q.goodCloud({...S.tasks.cmb,mask:1})||Q.goodCloud({...S.tasks.cmb,line:21})')
    assert p.is_visible('.cmb-gift')
    c('cmbLine',2);assert '留个靠窗' in p.inner_text('.cmb-own')
    p.reload();assert e('S.tasks.cmb.line===2') and '留个靠窗' in p.inner_text('.cmb-own')
    c('cmbStill');assert e('!S.tasks.cmb.still')
    for dest,begin in [('trnDesk-7','cmbSleeve'),('winBell-2','cmbBang')]:
        l(dest,'.cmb-gift ');assert p.is_visible('#r-'+dest+' .cmb-return')
        l(begin,'#r-'+dest+' ');l('cmbDesk');r('cmbDesk')
    c('cmbLine',-1);assert not p.locator('.cmb-own').count()
    for q in ['弹幕','弹慕','弹幕墙','滚动评论','云上慢车']:
        f(q);r('cmbDesk')
    u('nav.qc/correction');c('guestSearch');route('cmbDesk')
    assert not p.locator('.cmb,.cmb-own,.cmb-gift').count()
    route('winBell-2');assert not p.locator('.cmb-return').count()
    c('exitGuest');u('u.wind/me');c('denMode','replay');c('denRun','cmb')
    assert p.locator('[data-act=cmbCatch]:enabled').count()==6
    c('denExit');assert e('S.tasks.cmb.done&&S.tasks.cmb.line===-1')
    assert not e('S.ending||S.clues.path||S.tasks.trn||S.tasks.win')
    print('cloud train, accessible stills, 6 comments, 2 returns, save, practice and guest ok')

def surf(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    route('inkbClear-7');l('srfMap','#r-inkbClear-7 ');l('srfDesk');r('srfDesk')
    assert not p.locator('.srf-gift,[data-act=srfAnswer]').count()
    c('srfStep');c('srfLane',1);t.enter('srfRow')
    assert e('!S.tasks.srf.bag&&S.tasks.srf.turn===1')
    def row():
        lane=int(p.locator('.srf').get_attribute('data-gate'))
        c('srfLane',lane);t.enter('srfRow')
    row();assert e('S.tasks.srf.bag===1')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert e('S.tasks.srf.bag===1&&S.tasks.srf.step&&S.tasks.srf.turn===2')
    row();row()
    assert e('S.tasks.srf.bag===3&&!Q.hasEcho("labMap-1")')
    assert '下雨吗' in p.inner_text('.srf')
    c('srfAnswer',0)
    assert e('Q.hasEcho("labMap-1")&&Q.hasEcho("inkbClear-7")')
    assert not e('Q.goodSurf({...S.tasks.srf,bag:2})||Q.goodSurf({...S.tasks.srf,lane:3})||Q.goodSurf({...S.tasks.srf,answer:4})')
    for i in [1,2]:
        c('srfAnswer',i);assert e('i=>S.tasks.srf.answer===i',i)
    p.reload();assert e('S.tasks.srf.answer===2') and p.is_visible('.srf-gift')
    for dest,start in [('labMap-1','srfCord'),('inkbClear-7','srfMap')]:
        l(dest,'.srf-gift ');assert p.is_visible('#r-'+dest+' .srf-return')
        l(start,'#r-'+dest+' ');l('srfDesk');r('srfDesk')
    for q in ['网上冲浪','网上冲浪游戏','鼠标练习','冲浪小游戏','纸船送信','网上冲琅']:
        f(q);r('srfDesk')
    u('nav.qc/correction');c('guestSearch');route('srfDesk')
    assert not p.locator('.srf,.srf-gift').count()
    route('inkbClear-7');assert not p.locator('.srf-return').count()
    c('exitGuest');u('u.wind/me');c('denMode','replay');c('denRun','srf')
    assert not p.locator('[data-act=srfAnswer]').count()
    c('srfStart');c('denExit');assert e('S.tasks.srf.answer===2')
    assert not e('S.ending||S.clues.path||S.tasks.lab||S.tasks.inkb')
    print('paper surf, miss, 3 pickups, 3 replies, 2 doors, guest, refresh and temporary replay ok')

def floors(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    route('clkColumn-6');l('flrCall','#r-clkColumn-6 ');l('flrDesk');r('flrDesk')
    assert p.locator('.flr-log li').count()==1
    c('flrPlay',1);c('flrPlay',1);c('flrPlay',1)
    assert p.locator('.flr-log li').count()==11 and p.is_visible('.flr-lost')
    assert not e('Q.hasEcho("clkColumn-6")||S.tasks.flr.claim')
    c('flrUndo');assert p.locator('.flr-log li').count()==7
    c('flrClear');c('flrHint')
    assert '四' in p.inner_text('.flr-hint')
    t.enter('flrPlay',2);assert e('S.tasks.flr.steps.join()==="2"')
    c('hide',area='#tray ');p.reload();c('hide',area='#tray ')
    assert p.locator('.flr-log li').count()==4 and not p.locator('.flr-hint').count()
    c('flrPlay',3);assert p.locator('.flr-log li').count()==9
    assert not p.is_enabled('[data-act=flrPlay][data-val="3"]')
    c('flrPlay',2);assert p.locator('.flr-log li').count()==11 and not e('Q.hasEcho("votDust-6")')
    assert not e("Q.goodFloor({...S.tasks.flr,steps:[2,3,3]})||Q.goodFloor({...S.tasks.flr,steps:[1,1,1],claim:1})||Q.goodFloor({...S.tasks.flr,steps:[2,3,2,1]})")
    for i in [2,1,3]:
        c('flrPrize',i);assert e('i=>S.tasks.flr.claim===i',i)
    assert e('Q.hasEcho("clkColumn-6")&&Q.hasEcho("votDust-6")')
    p.reload();assert e('S.tasks.flr.claim===3')
    for dest,start in [('votDust-6','flrLoop'),('clkColumn-6','flrCall')]:
        l(dest,'.flr-gift ');assert p.is_visible('#r-'+dest+' .flr-return')
        l(start,'#r-'+dest+' ');l('flrDesk');r('flrDesk')
    for q in ['抢楼','论坛盖楼','抢沙发','抢楼游戏','抢搂','有奖抢楼']:
        f(q);r('flrDesk')
    u('nav.qc/correction');c('guestSearch');route('flrDesk')
    assert not p.locator('.flr-gift,.flr-log,[data-act=flrPlay]').count()
    route('clkColumn-6');assert not p.locator('.flr-return').count()
    c('exitGuest');u('u.wind/me');c('denMode','replay');c('denRun','flr')
    assert p.locator('.flr-log li').count()==1
    c('flrPlay',2);c('denExit');assert e('S.tasks.flr.claim===3')
    assert not e('S.ending||S.clues.path||S.tasks.vot||S.tasks.clk')
    print('forum floor race, loss, rewind, play by keyboard, reload, three awards, two callbacks and guest ok')

def lighttype(t):
    import struct
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    u('u.wind/me');c('denEdit');p.fill('#denGreeting','旧签名，留给明天');p.click('#denForm .primary')
    route('tgmClub-9');l('glwYard','#r-tgmClub-9 ');l('glwDesk');r('glwDesk')
    assert not p.locator('.glw-gift,[data-act=glwExport]').count()
    c('glwIcon',2);c('glwInk',1);c('glwEdge',2)
    entry=p.locator('#glw-text')
    entry.fill('   ');assert not p.is_enabled('[data-act=glwSet]')
    mine='<雨>&"风"'
    entry.fill(mine);p.reload()
    assert entry.input_value()==mine and not e('Q.hasEcho("tgmClub-9")')
    t.enter('glwSet')
    assert e('Q.hasEcho("tgmClub-9")&&Q.hasEcho("finStamp-5")&&S.tasks.glw.on')
    assert not e('Q.goodLight({...S.tasks.glw,saved:null})||Q.goodLight({...S.tasks.glw,draft:{...S.tasks.glw.draft,icon:4}})')
    pixels=lambda cls:p.locator(cls).first.evaluate('c=>c.toDataURL()')
    saved=pixels('.glw-preview canvas')
    entry.fill('窗外换了一行')
    assert pixels('.glw-preview canvas')!=saved
    l('den','.glw-gift ');assert p.is_visible('.glw-hung')
    assert pixels('.glw-hung canvas')==saved and not p.locator('.glw-hung 雨').count()
    l('glwDesk','.glw-hung ');c('glwRestore');assert entry.input_value()==mine
    with p.expect_download() as dl:c('glwExport')
    file=dl.value
    try:
        data=file.path().read_bytes()
        assert data[:8]==bytes.fromhex('89504e470d0a1a0a') and struct.unpack('>II',data[16:24])==(720,162)
        assert '雨' not in file.suggested_filename
    finally:file.delete()
    for dest,start in [('finStamp-5','glwTail'),('tgmClub-9','glwYard')]:
        l(dest,'.glw-gift ');assert p.is_visible('#r-'+dest+' .glw-return')
        assert mine not in p.inner_text('#r-'+dest)
        l(start,'#r-'+dest+' ');l('glwDesk');r('glwDesk')
    c('glwToggle');l('den','.glw-gift ');assert not p.locator('.glw-hung').count()
    c('back');c('glwToggle');p.reload()
    assert e('S.tasks.glw.on&&S.tasks.den.note==="旧签名，留给明天"')
    for q in ['个性签名','签名闪字','闪字','闪自','网页闪字','签名制作']:
        f(q);r('glwDesk')
    u('nav.qc/correction');c('guestSearch');route('glwDesk')
    assert not p.locator('.glw-preview,.glw-gift,.glw-hung,#glw-text').count()
    assert mine not in p.inner_text('#paper')
    route('tgmClub-9');assert not p.locator('.glw-return').count()
    c('exitGuest');u('u.wind/me');c('denMode','replay');c('denRun','glw')
    assert entry.input_value()!=mine and not p.locator('.glw-gift').count()
    c('glwSet');c('denExit');assert pixels('.glw-hung canvas')==saved
    assert not e('S.ending||S.clues.path||S.tasks.tgm||S.tasks.fin')
    print('light sign, draft, actual PNG, two callbacks, withdraw, guest and protected replay passed')

def driftmail(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    route('hutnine-2');l('drfFrame','#r-hutnine-2 ');l('drfDesk');r('drfDesk')
    assert not p.locator('[data-act=drfSend],.drf-prize').count()
    t.enter('drfTry',1)
    assert '合照' in p.inner_text('.drf-trace') and not p.locator('[data-act=drfSlide]').count()
    p.reload()
    assert e('S.tasks.drf.seen===2')
    route('huthalf-3');l('drfDoor','#r-huthalf-3 ');l('drfDesk')
    c('drfTry',0)
    assert '新封面' in p.inner_text('.drf-trace')
    assert not p.is_enabled('[data-act=drfSend]')
    t.enter('drfSlide',0)
    assert p.is_visible('[data-act=drfSlide][data-val="0"]:focus')
    c('drfSlide',1);p.reload()
    assert e('S.tasks.drf.tiles.join("")==="110" && !Q.hasEcho("hutnine-2")')
    for col in (1,2):c('drfSlide',col)
    assert p.is_enabled('[data-act=drfSend]')
    assert not e('Q.goodDrift({...S.tasks.drf,tiles:[0,0,0],sent:true})')
    c('drfSend')
    assert e('Q.hasEcho("hutnine-2")&&Q.hasEcho("huthalf-3")')
    assert p.is_visible('.drf-prize')
    for dest,start in [('huthalf-3','drfDoor'),('hutnine-2','drfFrame')]:
        l(dest,'.drf-prize ');assert p.is_visible('#r-'+dest+' .drf-answer')
        l(start,'#r-'+dest+' ');l('drfDesk');r('drfDesk')
    u('u.wind/me');c('denPut','drf');assert e('S.tasks.den.row.includes("drf")')
    u('nav.qc/correction');c('guestSearch');route('drfDesk')
    assert not p.locator('.drf-prize,[data-act=drfTry],[data-act=drfSend]').count()
    route('huthalf-3');assert not p.locator('.drf-answer').count();c('exitGuest')
    u('u.wind/me');c('denMode','replay');c('denRun','drf')
    assert not p.locator('.drf-prize').count()
    c('drfTry',0);c('denExit')
    assert e('S.tasks.drf.sent')
    for q in ['试投小鱼','退信鱼','退信漁','给鱼接水路']:
        f(q);r('drfDesk')
    assert not e('S.clues.path || S.ending || S.tasks.mth || S.tasks.grt')
    print('fish in the returned letter, reverse dates, two doors, guest, replay and search passed')


def paperbike(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    before=e('S.tasks.bkf?.step')
    route('bkfWheel-6');l('pedBag','#r-bkfWheel-6 ');l('pedRide');r('pedRide')
    status=lambda:e('S.tasks.ped')
    c('pedMove',1);c('pedRing')
    assert status()['pos']==1 and not status()['given']
    assert '右' in p.inner_text('.ped-line')
    t.key('[data-act=pedRing]','ArrowRight');assert status()['pos']==2
    c('pedMove',1);t.enter('pedRing')
    assert status()['given']==1 and not status()['cover']
    c('pedMove',-1)
    assert status()['pos']==3 and '翻盖' in p.inner_text('.ped-line')
    t.enter('pedSeal');c('pedMove',-1);p.reload()
    assert status()['pos']==2 and status()['cover']
    c('pedRing')
    assert status()['given']==2
    route('bkfRain-2');l('pedBowl','#r-bkfRain-2 ');l('pedRide');r('pedRide')
    for _ in range(3):c('pedMove',1)
    assert status()['pos']==5
    c('pedRing')
    assert status()['given']==3 and not e('Q.hasEcho("bkfRain-2")')
    c('pedGift',1);p.reload()
    assert e('S.tasks.ped.gift===1&&Q.hasEcho("bkfRain-2")&&Q.hasEcho("bkfWheel-6")')
    assert not e('Q.goodPedal({...S.tasks.ped,cover:false})||Q.goodPedal({...S.tasks.ped,pos:6})')
    for dest,start in [('bkfRain-2','pedBowl'),('bkfWheel-6','pedBag')]:
        l(dest,'.ped-thanks ');assert p.is_visible('#r-'+dest+' .ped-reply')
        l(start,'#r-'+dest+' ');l('pedRide');r('pedRide')
    u('u.wind/me');c('denPut','ped');assert e('S.tasks.den.row.includes("ped")')
    u('nav.qc/correction');c('guestSearch');route('pedRide')
    assert not p.locator('.ped-thanks,[data-act=pedMove],.ped-reply').count()
    route('bkfRain-2');assert not p.locator('.ped-reply').count();c('exitGuest')
    u('u.wind/me');c('denMode','replay');c('denRun','ped')
    c('pedMove',1);assert status()['given']==0
    c('denExit');assert status()['gift']==1
    for q in ['骑车送报','自行车送报','送抱纸','送晚报']:
        f(q);r('pedRide')
    assert before==e('S.tasks.bkf?.step')
    assert not e('S.clues.path || S.ending')
    print('bicycle, wrong address, rain flap, reverse windows, decoration, guest, home and search passed')


def silverglass(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    st=lambda:e("S.tasks.rfl")
    image=lambda selector:p.locator(selector).first.evaluate("v=>v.toDataURL()")
    route('pgrSeat-6');l('rflBack','#r-pgrSeat-6 ');l('rflFrame');r('rflFrame')
    assert not p.locator('[data-act=rflPrint],.rfl-delivered').count()
    front=image('.rfl-live')
    c('rflShoot')
    assert not p.locator('[data-act=rflPrint]').count() and '相机' in p.inner_text('.rfl-hint')
    t.key('[data-act=rflPan][data-val="1"]','ArrowRight');t.enter('rflPan',1)
    assert image('.rfl-live')!=front
    c('rflTilt',-1);p.reload()
    assert st()['pan']==0 and st()['turn']==1
    route('movSteps-1');l('rflCord','#r-movSteps-1 ');l('rflFrame')
    c('rflShoot');assert not p.locator('[data-act=rflPrint]').count()
    assert '镜' in p.inner_text('.rfl-hint')
    c('rflTilt',-1)
    c('rflShoot');first=image('.rfl-card')
    assert not e('Q.hasEcho("pgrSeat-6")')
    c('rflAgain');c('rflPose');c('rflShoot')
    clap=image('.rfl-card');assert first!=clap
    c('rflAgain');c('rflPose');c('rflShoot')
    assert image('.rfl-card') not in (first,clap)
    c('rflChoose',1);assert image('.rfl-card')==clap
    p.reload();assert image('.rfl-card')==clap
    c('rflPrint');p.reload()
    assert st()['printed']==1 and e('Q.hasEcho("pgrSeat-6")&&Q.hasEcho("movSteps-1")')
    assert not e('Q.goodReflection({...S.tasks.rfl,shots:0})||Q.goodReflection({...S.tasks.rfl,turn:5})')
    with p.expect_download() as download:c('rflTake')
    file=download.value
    try:
        import struct
        data=file.path().read_bytes()
        assert data[:8]==bytes.fromhex('89504e470d0a1a0a') and struct.unpack('>II',data[16:24])==(1080,600)
    finally:file.delete()
    for dest,start in [('movSteps-1','rflCord'),('pgrSeat-6','rflBack')]:
        l(dest,'.rfl-delivered ');assert p.is_visible('#r-'+dest+' .rfl-reply')
        assert image('#r-'+dest+' .rfl-card')==clap
        l(start,'#r-'+dest+' ');l('rflFrame');r('rflFrame')
    u('u.wind/me');c('denPut','rfl');assert e('S.tasks.den.row.includes("rfl")')
    u('nav.qc/correction');c('guestSearch');route('rflFrame')
    assert not p.locator('.rfl-card,[data-act=rflShoot],[data-act=rflTake]').count()
    route('pgrSeat-6');assert not p.locator('.rfl-reply').count();c('exitGuest')
    u('u.wind/me');c('denMode','replay');c('denRun','rfl')
    c('rflPan',1);assert st()['pan']==-1
    c('denExit');assert st()['printed']==1
    for q in ['镜子合照','补拍合影','镜中父女','父女合映']:
        f(q);r('rflFrame')
    assert not e('S.clues.path||S.ending||S.tasks.pgr||S.tasks.mov')
    print('back of the class photo, three poses, local print, two callbacks, guest and practice passed')


def shopwindow(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    st=lambda:e('S.tasks.wnd')
    art=lambda:p.locator('.wnd-display canvas').evaluate('v=>v.toDataURL()')
    route('dyrDot-5');l('wndReceipt','#r-dyrDot-5 ');l('wndGame');r('wndGame')
    assert not p.locator('.wnd-saved').count() and not e('S.tasks.wnd')
    dark=art();t.enter('wndLight')
    assert st()['last']==3 and dark!=art() and e("Q.hasEcho('dyrDot-6')&&!Q.hasEcho('imeDesk-7')")
    assert '萝卜' in p.inner_text('.wnd-want')
    c('wndFront',0);p.reload()
    assert st()['front']==0 and st()['last']==3 and not e("Q.hasEcho('imeDesk-7')")
    route('imeDesk-7');l('wndCart','#r-imeDesk-7 ');l('wndGame')
    c('wndLight')
    assert '一寸' in p.locator('.wnd canvas').get_attribute('aria-label')
    l('imeDesk-7','.wnd-last ');assert '红戳' in p.inner_text('#r-imeDesk-7 .wnd-mail')
    route('spnRead-5');l('wndWater','#r-spnRead-5 ');l('wndGame')
    c('wndToy',1);c('wndFront',1);c('wndLight')
    assert e("Q.hasEcho('dyrDot-5')&&!Q.hasEcho('spnRead-5')")
    assert '糖纸船' in p.inner_text('.wnd-want')
    c('wndFront',2);c('wndToy',2);c('wndLight')
    assert e("Q.hasEcho('spnRead-5')") and st()['book']==281
    assert '都来过' in p.inner_text('.wnd-want')
    cups=art()
    t.key('.wnd-saved summary','Enter');c('wndReview',0);p.reload()
    assert st()['last']==0 and art()!=cups and st()['book']==281
    assert not e('Q.goodShop({...S.tasks.wnd,book:4096})||Q.goodShop({...S.tasks.wnd,last:6})')
    assert e("Q.shopPrint().toDataURL()") == art()
    u('u.wind/me');c('denPut','wnd');assert e('S.tasks.den.row.includes("wnd")')
    u('nav.qc/correction');c('guestSearch');route('wndGame')
    assert not p.locator('.wnd,[data-act=wndLight]').count() and not e('Q.shopPrint()')
    route('dyrDot-5');assert not p.locator('.wnd-mail').count();c('exitGuest')
    u('u.wind/me');c('denMode','replay');c('denRun','wnd');c('wndToy',2);c('wndLight')
    assert st()['book']==32
    c('denExit');assert st()['book']==281
    for q in ['摆橱窗','开家小店','百货橱窗','桥弯百店']:
        f(q);r('wndGame')
    assert not e('S.clues.path||S.ending||S.tasks.dyr||S.tasks.spn||S.tasks.ime')
    print('三间店、四封回信、橱窗换景、游客与旧档隔离通过',flush=True)

def shadowplay(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    st=lambda:e('S.tasks.elp')
    route('wthAsh-8');l('elpBox','#r-wthAsh-8 ');l('elpStage');r('elpStage')
    board='[data-elp=work]'
    def drag(x,y):
        can=p.locator(board);can.scroll_into_view_if_needed()
        box=can.bounding_box()
        xy=lambda a,b:(box['x']+box['width']*a/320,box['y']+box['height']*b/180)
        p.mouse.move(*xy(155,102));p.mouse.down()
        p.mouse.move(*xy(x,y),steps=6);p.mouse.up()
    drag(114,62)
    assert st()['phase']==0 and '再往' in p.inner_text('.elp-note')
    drag(165,124)
    assert st()['phase']==1 and not e("Q.hasEcho('wthAsh-8')")
    p.reload();assert st()['phase']==1
    route('shtLight-6');l('elpHook','#r-shtLight-6 ');l('elpStage')
    for _ in range(8):t.key(board,'ArrowRight')
    for _ in range(4):t.key(board,'ArrowUp')
    t.key(board,'Enter')
    assert st()['phase']==2
    route('wthFelt-1');l('elpSnow','#r-wthFelt-1 ');l('elpStage')
    t.enter('elpAim',2);t.enter('elpGrab')
    assert st()['last']==0 and st()['seen']==1 and e("Q.hasEcho('shtLight-6')")
    if p.is_visible('[data-act=elpPlay]'):c('elpPlay')
    c('elpStep',1);assert '伞' in p.inner_text('.elp-line')
    picture=e('Q.shadowPrint().toDataURL()')
    p.reload();l('wthAsh-8','.elp-letters ');assert '两半' in p.inner_text('#r-wthAsh-8 .elp-mail')
    l('elpStage','#r-wthAsh-8 .elp-mail ');c('elpAgain');assert st()['seen']==1 and st()['phase']==2
    assert e('Q.shadowPrint().toDataURL()')==picture
    c('settings',area='#tray ')
    if not e('S.quiet'):c('motion')
    c('close');drag(264,76)
    assert st()['last']==1 and st()['seen']==3
    assert not p.locator('[data-act=elpPlay]').count()
    assert e('Q.shadowPrint().toDataURL()')!=picture
    for _ in range(5):c('elpStep',1)
    assert '月亮' in p.inner_text('.elp-line')
    c('elpOther');assert e('Q.shadowPrint().toDataURL()')==picture
    c('elpOther');p.reload()
    assert st()['last']==1 and e('Q.goodShadow(S.tasks.elp)')
    assert not e('Q.goodShadow({...S.tasks.elp,last:-1})||Q.goodShadow({...S.tasks.elp,x:-80})')
    l('shtLight-6','.elp-letters ');assert '地瓜袋' in p.inner_text('#r-shtLight-6 .elp-mail')
    u('u.wind/me');c('denPut','elp');assert e('S.tasks.den.row.includes("elp")')
    u('nav.qc/correction');c('guestSearch');route('elpStage')
    assert not p.locator('.elp,[data-elp]').count() and not e('Q.shadowPrint()')
    route('wthFelt-1');assert not p.locator('.elp-mail').count();c('exitGuest')
    u('u.wind/me');c('denMode','replay');c('denRun','elp')
    c('elpAim',0);c('elpGrab');assert st()['phase']==1 and not st()['seen']
    c('denExit');assert st()['seen']==3 and st()['last']==1
    for q in ['皮影戏','小象借伞','小像借伞','送伞']:
        f(q);r('elpStage')
    assert not e('S.clues.path||S.ending||S.tasks.sht||S.tasks.wth')
    print('小象借伞、两场谢幕、象鼻拖放、方向键、低动态和重演通过',flush=True)


def paperbag(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    st=lambda:e('S.tasks.ses')
    photo=lambda:e('Q.seedPrint().toDataURL()')
    board='.ses canvas'
    route('slvNews-1');l('sesBread','#r-slvNews-1 ');l('sesFold');r('sesFold')
    c('sesTilt',0);assert '糊住' in p.inner_text('.ses-note')
    c('sesHint');assert '右' in p.inner_text('.ses-note')
    t.key(board,'ArrowRight');assert st()['path']==[0,4]
    p.reload();assert st()['path']==[0,4] and not e("Q.hasEcho('slvNews-1')")
    t.key(board,'Backspace');assert st()['path']==[0]
    route('busPass-2');l('sesJaw','#r-busPass-2 ');l('sesFold')
    for i in [1,3,1]:t.enter('sesTilt',i)
    assert st()['seen']==1 and e("Q.hasEcho('slvNews-1')&&!Q.hasEcho('busPass-2')")
    first=photo()
    l('slvNews-1','.ses-letters ');assert '竹叶' in p.inner_text('#r-slvNews-1 .ses-mail')
    l('sesFold','#r-slvNews-1 .ses-mail ');c('sesNext',1)
    c('sesTilt',0);c('sesUndo');assert st()['path']==[8]
    for i in [3,0,3,1,3,0]:c('sesTilt',i)
    assert st()['seen']==2 and e("Q.hasEcho('busPass-2')&&!Q.hasEcho('lexVoices-1')")
    second=photo();assert first!=second
    c('sesNext',2);c('sesTilt',3);p.reload()
    assert st()['page']==2 and len(st()['path'])==2
    route('lexVoices-1');l('sesRadio','#r-lexVoices-1 ');l('sesFold')
    for i in [1,2,1,2,0,3,1,3]:t.key(board,('ArrowLeft','ArrowRight','ArrowUp','ArrowDown')[i])
    assert st()['seen']==3 and e('Q.goodSeeds(S.tasks.ses)')
    assert not e('Q.goodSeeds({...S.tasks.ses,page:4})||Q.goodSeeds({...S.tasks.ses,path:[18,44]})')
    third=photo();assert len({first,second,third})==3
    c('sesNext',0);c('sesTilt',1);assert st()['seen']==3 and photo()==third
    l('lexVoices-1','.ses-letters ');assert '树干' in p.inner_text('#r-lexVoices-1 .ses-mail')
    u('u.wind/me');c('denPut','ses');assert e('S.tasks.den.row.includes("ses")')
    u('nav.qc/correction');c('guestSearch');route('sesFold')
    assert not p.locator('.ses').count() and not e('Q.seedPrint()')
    route('slvNews-1');assert not p.locator('.ses-mail').count();c('exitGuest')
    u('u.wind/me');c('denMode','replay');c('denRun','ses')
    c('sesTilt',1);assert st()['page']==0 and not st()['seen']
    c('denExit');assert st()['seen']==3 and photo()==third
    for q in ['纸袋迷宫','抖报纸','抖报止','收报纸']:
        f(q);r('sesFold')
    assert not e('S.clues.path||S.ending||S.tasks.slv||S.tasks.lex')
    print('三张纸街道、方向键、撤回、三次扩画与重演通过',flush=True)


def riverbook(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    st=lambda:e('S.tasks.skf')
    photo=lambda:e('Q.bookTripPrint().toDataURL()')
    board='.skf canvas'
    route('votStill-3');l('skfTowel','#r-votStill-3 ');l('skfDeck');r('skfDeck')
    t.key(board,'ArrowRight');fog=st()['fog'][0]
    assert any(fog) and not e('Q.bookTripPrint()')
    p.reload();assert st()['fog'][0]==fog
    t.key(board,'Space');t.enter('skfKeep')
    assert st()['covers']==[0,-1,-1] and st()['page']==1
    route('dplRoll-1');l('skfEdges','#r-dplRoll-1 ');l('skfDeck')
    c('skfSide');c('skfWipe');p.reload()
    assert st()['side']==1 and any(st()['fog'][3])
    c('skfWipe');c('skfKeep');assert st()['covers']==[0,3,-1]
    route('votWire-7');l('skfType','#r-votWire-7 ');l('skfDeck')
    c('skfWipe');c('skfWipe');c('skfKeep')
    assert not e("Q.hasEcho('votStill-3')||Q.bookTripPrint()")
    c('skfGift');c('skfFlip',1);assert '第2张' in p.inner_text('.skf-sign')
    assert e("Q.hasEcho('votStill-3')&&Q.hasEcho('dplRoll-1')&&Q.goodBookTrip(S.tasks.skf)")
    assert not e('Q.goodBookTrip({...S.tasks.skf,covers:[2,3,4]})||Q.goodBookTrip({...S.tasks.skf,fog:[]})')
    first=photo()
    c('skfShelf');c('skfPage',0);c('skfSide');c('skfWipe');c('skfWipe');c('skfKeep')
    assert st()['covers']==[1,3,4] and first!=photo()
    last=photo()
    l('votPoll-1','.skf-links ');assert '两副眼镜' in p.inner_text('#r-votPoll-1 .skf-note')
    l('skfDeck','#r-votPoll-1 .skf-note ');l('votStill-3','.skf-links ')
    assert '多站了一只' in p.inner_text('#r-votStill-3 .skf-note')
    l('skfTowel','#r-votStill-3 ');l('skfDeck')
    u('u.wind/me');c('denPut','skf');assert e('S.tasks.den.row.includes("skf")')
    u('nav.qc/correction');c('guestSearch');route('skfDeck')
    assert not p.locator('.skf').count() and not e('Q.bookTripPrint()')
    route('votPoll-1');assert not p.locator('.skf-note').count();c('exitGuest')
    u('u.wind/me');c('denMode','replay');c('denRun','skf')
    c('skfWipe');assert not st()['sent'] and st()['covers']==[-1,-1,-1]
    c('denExit');assert st()['sent'] and photo()==last
    for q in ['擦船窗','擦雾','小夜度','画书皮']:
        f(q);r('skfDeck')
    assert not e('S.clues.path||S.ending||S.tasks.vot||S.tasks.dpl')
    print('船窗、三册书、票背、旧文回信、重选与临时重演通过',flush=True)

def featherkick(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    st=lambda:e('S.tasks.jzi')
    photo=lambda:e('Q.kickPrint().toDataURL()')
    wait=lambda text:p.locator('.jzi-tell:visible').filter(has_text=text).wait_for(timeout=5200)
    board='.jzi canvas:visible'
    route('vcrCrop-7');l('jziTwo','#r-vcrCrop-7 ');l('jziCourt');r('jziCourt')
    c('jziServe');c('jziHit',1);wait('托住')
    assert not e('S.tasks.jzi||Q.kickPrint()')
    t.key(board,'ArrowLeft');wait('亮圈在右')
    assert st()['point']==1 and not e("Q.hasEcho('srfCord-3')")
    p.reload();assert st()['point']==1
    route('srfCord-3');l('jziYarn','#r-srfCord-3 ');l('jziCourt')
    c('jziServe');t.key(board,'ArrowRight');wait('亮圈在左')
    assert st()['point']==2
    route('vcrEdit-7');l('jziThumb','#r-vcrEdit-7 ');l('jziCourt')
    c('jziServe');t.enter('jziHit',0);wait('毽子还在')
    assert st()==dict(point=3,photo=3,best=0)
    assert e("Q.goodJian(S.tasks.jzi)&&Q.hasEcho('vcrVest-4')&&Q.hasEcho('vcrEdit-7')")
    assert not e("Q.goodJian({...S.tasks.jzi,point:0,best:4})||Q.goodJian({...S.tasks.jzi,photo:7})")
    photos=set()
    for i in [3,2,1,0]:
        t.enter('jziPhoto',i);photos.add(photo());assert st()['photo']==i
    assert len(photos)==4
    first=photo();p.reload();assert st()['photo']==0 and photo()==first
    l('vcrEdit-7','.jzi-letters ');assert '比了个一' in p.inner_text('#r-vcrEdit-7 .jzi-note')
    l('jziCourt','#r-vcrEdit-7 .jzi-note ');l('vcrVest-4','.jzi-letters ')
    assert '第二年春天' in p.inner_text('#r-vcrVest-4 .jzi-note')
    l('jziSeat','#r-vcrVest-4 ');l('jziCourt')
    u('u.wind/me');c('denPut','jzi');assert e('S.tasks.den.row.includes("jzi")')
    u('nav.qc/correction');c('guestSearch');route('jziCourt')
    assert not p.locator('.jzi').count() and not e('Q.kickPrint()')
    route('vcrVest-4');assert not p.locator('.jzi-note').count();c('exitGuest')
    u('u.wind/me');c('denMode','replay');c('denRun','jzi')
    c('jziServe');c('jziHit',0);wait('亮圈在右')
    assert st()['point']==1 and not e('Q.kickPrint()')
    c('denExit');assert st()['point']==3 and photo()==first
    for q in ['踢毽子','踢键子','鸡毛毽','水塔下踢毽子']:
        f(q);r('jziCourt')
    assert not e('S.clues.path||S.ending||S.tasks.vcr||S.tasks.srf')
    print('外婆接毽、三次回球、四张底片与纪念照、跨年读档通过',flush=True)

def broth(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    st=lambda:e('S.tasks.jug')
    photo=lambda:e('Q.soupPrint().toDataURL()')
    tap=lambda i:c('jugPick',int(i))
    def pour(pairs):
        for code in pairs.split():
            tap(code[0]);tap(code[1])
    def won(n):
        p.locator('.jug [data-act=jugTable]').first.wait_for(timeout=3500)
        assert st()['got']==n and e("Q.goodLadle(S.tasks.jug)")
    route('mlkRetire-2');l('jugThread','#r-mlkRetire-2 ');l('jugTray');r('jugTray')
    tap(1);assert '是空的' in p.inner_text('.jug-status')
    c('jugGuide');assert '锅 → 白缸' in p.inner_text('.jug-status')
    tap(2);assert st()['count']==1
    p.reload();assert st()['count']==1 and not e('Q.soupPrint()')
    c('jugUndo');assert st()['count']==0
    board='.jug canvas'
    for k in '133213':t.key(board,k)
    won(1);assert st()['best'][0]==3
    assert e("Q.hasEcho('mlkRetire-2')&&!Q.hasEcho('hutsoup-2')")
    first=photo()
    l('mlkRetire-2','.jug-letters ');assert '蓝壶' in p.inner_text('#r-mlkRetire-2 .jug-post')
    l('jugTray','#r-mlkRetire-2 .jug-post ');c('jugTable',1)
    pour('01 12');p.reload()
    assert st()['count']==2 and st()['round']==1
    c('jugGuide');assert '白缸 → 锅' in p.inner_text('.jug-status')
    route('hutsoup-2');l('jugMeter','#r-hutsoup-2 ');l('jugTray')
    pour('20 12 01 12 20');won(2)
    assert st()['best']==[3,7,0] and first!=photo()
    assert e("Q.hasEcho('nctLetter-1')&&Q.hasEcho('hutsoup-6')")
    second=photo();t.enter('jugTaste',0);assert second!=photo()
    l('nctLetter-1','.jug-letters ');assert '漏勺' in p.inner_text('#r-nctLetter-1 .jug-post')
    l('jugTwo','#r-nctLetter-1 ');l('jugTray')
    c('jugTable',2);pour('01 12 20');c('jugReset')
    assert st()['count']==0 and st()['got']==2
    pour('01 12 20 12 20 12 01 12 20');won(3)
    assert st()['best']==[3,7,9]
    c('jugTaste',1);third=photo();assert len({first,second,third})==3
    assert not e('Q.goodLadle({...S.tasks.jug,path:[0,4]})||Q.goodLadle({...S.tasks.jug,got:1})')
    c('jugTable',1);pour('02 21');c('jugAlbum');c('jugResume');p.reload()
    assert st()['count']==2 and st()['round']==1 and third==photo()
    u('u.wind/me');c('denPut','jug');assert e('S.tasks.den.row.includes("jug")')
    u('nav.qc/correction');c('guestSearch');route('jugTray')
    assert not p.locator('.jug').count() and not e('Q.soupPrint()')
    route('hutsoup-2');assert not p.locator('.jug-post').count();c('exitGuest')
    u('u.wind/me');c('denMode','replay');c('denRun','jug')
    pour('01');assert not st()['got'] and not e('Q.soupPrint()')
    c('denExit');assert st()['got']==3 and photo()==third
    for q in ['分汤','倒水游戏','到汤','平分一锅汤']:
        f(q);r('jugTray')
    assert not e('S.clues.path||S.ending||S.tasks.mlk||S.tasks.nct')
    print('分水、三次七次九次、键盘、提示、撤回、点碗、逆行和读档通过',flush=True)

def kaleidoscope(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    lens=lambda:e('S.tasks.kal.lens')
    photo=lambda:e('Q.prismPrint().toDataURL()')
    board='.kal canvas'
    def turn(n):
        for i in range(abs(n)):c('kalTurn',1 if n>0 else -1)
    def won(n):
        assert p.is_visible('.kal-done'),e('S.tasks.kal')
        assert e("S.tasks.kal.got")==n and e('Q.goodPrism(S.tasks.kal)')
    route('umbDrop-6');l('kalCut','#r-umbDrop-6 ');l('kalTube');r('kalTube')
    assert not e("Q.prismPrint()||S.tasks.kal")
    c('kalHint');assert '右转 2 格' in p.inner_text('.kal-status')
    t.key(board,'ArrowRight');assert lens()['angle']==0
    p.reload();assert lens()['angle']==0
    turn(1);won(1);first=photo()
    assert e("Q.hasEcho('umbDrop-6')&&!Q.hasEcho('pxdStool-4')")
    l('umbDrop-6','.kal-letters ');assert '蓝扣子' in p.inner_text('#r-umbDrop-6 .kal-note')
    l('kalTube','#r-umbDrop-6 .kal-note ');c('kalStart',1)
    c('kalHint');assert '茶黄' in p.inner_text('.kal-status')
    t.key(board,'1');assert lens()['pal']==1
    turn(-1);p.reload();assert lens()['angle']==6
    route('pxdStool-4');l('kalTint','#r-pxdStool-4 ');l('kalTube');r('kalTube')
    turn(-2);won(2);second=photo();assert second!=first
    assert e("Q.hasEcho('pxdStool-4')&&!Q.hasEcho('umbPane-8')")
    l('pxdStool-4','.kal-letters ');l('kalTube','#r-pxdStool-4 .kal-note ')
    c('kalStart',2);c('kalColor');c('kalHint')
    assert '小花' in p.inner_text('.kal-status')
    t.key(board,'2');assert lens()['scale']==2
    turn(5);won(3);third=photo()
    assert len({first,second,third})==3
    assert e("Q.hasEcho('umbPane-8')&&Q.hasEcho('umbRound-9')")
    c('kalStart',3);t.key(board,'Space');c('kalColor');c('kalZoom');turn(-3)
    before=lens()
    p.reload();assert lens()==before and third==photo()
    c('kalKeep');final=photo()
    assert final!=third
    assert not e("Q.goodPrism({...S.tasks.kal,got:2})||Q.goodPrism({...S.tasks.kal,lens:{...S.tasks.kal.lens,seed:8}})")
    l('umbRound-9','.kal-letters ');assert '晒衣竿' in p.inner_text('#r-umbRound-9 .kal-note')
    l('kalCall','#r-umbRound-9 ');l('kalTube')
    c('kalStart',0);turn(-1);assert photo()==final
    c('kalStart',3);assert lens()==before and photo()==final
    u('u.wind/me');c('denPut','kal');assert e('S.tasks.den.row.includes("kal")')
    u('nav.qc/correction');c('guestSearch');route('kalTube')
    assert not p.locator('.kal').count() and not e('Q.prismPrint()')
    route('umbPane-8');assert not p.locator('.kal-note').count();c('exitGuest')
    u('u.wind/me');c('denMode','replay');c('denRun','kal')
    turn(1);assert not e('S.tasks.kal.got||Q.prismPrint()')
    c('denExit');assert e('S.tasks.kal.got===3') and photo()==final
    for q in ['转万花筒','万花桶','镜筒拼花','自己做万花筒']:
        f(q);r('kalTube')
    assert not e('S.clues.path||S.ending||S.tasks.umb||S.tasks.pxd')
    print('万花筒三题、两处旧楼、留样、换片、四封信、游客与重玩通过',flush=True)


def birdwatch(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    st=lambda:e('S.tasks.egr')
    cover=lambda:e('Q.egretPrint().toDataURL()')
    route('pcdPaint-5');l('egrFirst','#r-pcdPaint-5 ');l('egrLight');r('egrLight')
    c('egrFind',2);c('egrDay');t.key('.egr canvas:visible','Shift+ArrowLeft')
    t.key('.egr canvas:visible','Space');image=cover()
    assert st()['roll'][2]==[191,282,78,1] and st()['cover']==2
    assert e("Q.hasEcho('dyrLens-4')&&!Q.hasEcho('pcdPaint-5')&&!Q.hasEcho('pcdPost-6')")
    p.reload();assert image==cover()
    route('pcdLeg-5');l('egrFirst','#r-pcdLeg-5 ');l('egrLight')
    c('egrFind',1);c('egrStep',1);c('egrTake');assert st()['roll'][1][0]==113
    c('egrFind',0);c('egrDay');c('egrDay');t.enter('egrTake')
    assert st()['roll'][0][3]==2 and image==cover()
    assert e("Q.goodEgret(S.tasks.egr)&&Q.hasEcho('pcdPost-6')&&Q.hasEcho('pcdPair-4')&&Q.hasEcho('pcdPaint-5')")
    for bad in ["roll:[null]","roll:S.tasks.egr.roll.toReversed()","cover:5","cover:-1"]:
        assert not e("Q.goodEgret({...S.tasks.egr,"+bad+"})")
    c('egrPin');print1=cover();assert print1!=image
    l('pcdPost-6','.egr-mail ');assert '换我抬' in p.inner_text('#r-pcdPost-6 .egr-note')
    l('egrLight','#r-pcdPost-6 .egr-note ');c('egrPhoto',2);c('egrBack')
    if p.is_visible('.egr [data-act=egrPlay]'): c('egrPlay')
    c('egrStep',1);c('egrTake');assert p.locator('.egr-pair canvas').count()==2
    c('egrKeep',0);assert st()['roll'][2]==[191,282,78,1]
    l('pcdPair-4','.egr-mail ');l('egrBag','#r-pcdPair-4 ');l('egrLight')
    u('u.wind/me');c('denPut','egr');assert e('S.tasks.den.row.includes("egr")')
    u('nav.qc/correction');c('guestSearch');route('egrLight')
    assert not p.locator('.egr').count() and not e('Q.egretPrint()')
    route('pcdPair-4');assert not p.locator('.egr-note').count();c('exitGuest')
    u('u.wind/me');c('denMode','replay');c('denRun','egr')
    c('egrFind',1);c('egrTake');assert st()['cover']==1 and cover()!=print1
    c('denExit');p.reload();assert cover()==print1 and st()['cover']==0
    for q in ['江滩观鸟','白路汀','望远境','拍翠鸟']:
        f(q);r('egrLight')
    assert not e('S.clues.path||S.ending||S.tasks.pcd||S.tasks.dyr')
    print('白鹭汀三动作乱序、原照重拍、跨站回信、封面与临时相册通过',flush=True)

def pulley(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    read=lambda:e('S.tasks.pul')
    cover=lambda:e('Q.pulleyPrint().toDataURL()')
    patterns=["UURR","RLUUUDRRUR","UUURDDRDRLUUUR","UURDRRDULUUR","URRDUUULLRRDRU","UUUDDRURRDDLRUUU"]
    def play(path):
        for ch in path:c('pulStep','UDLR'.index(ch))
    route('winTap-2');l('pulHole','#r-winTap-2 ');l('pulHall');r('pulHall')
    play('R');assert '黄篮碰到' in p.inner_text('.pul-talk') and not read()
    t.key('.pul canvas:visible','ArrowUp');play('R')
    assert '蓝篮那边' in p.inner_text('.pul-talk') and read()['path']=='U'
    c('pulUndo');c('pulHint');assert e('!S.tasks.pul.path&&!S.tasks.pul.got')
    play('UU');p.reload();assert read()['path']=='UU'
    route('winBell-4');l('pulHall','#r-winBell-4 ');play('RR')
    assert read()['best']==[4] and e("Q.hasEcho('winTap-2')&&!Q.hasEcho('brfDoor-7')")
    cover1=cover()
    c('pulRound',1);play('RL');c('pulReset');assert read()['path']==''
    play(patterns[1]);assert read()['best']==[4,10] and e("Q.hasEcho('brfDoor-7')&&!Q.hasEcho('winWave-3')")
    c('pulRound',2);play('U');assert '同一扇窗' in p.inner_text('.pul-talk')
    play(patterns[2][1:]);assert read()['got']==3 and read()['dish']==2
    assert e("Q.goodPulley(S.tasks.pul)&&Q.hasEcho('winWave-3')&&Q.hasEcho('cmbBang-1')")
    for bad in ["best:[4,10]","best:[3,10,14]","dish:3","got:9","path:'RR'","path:'UUDz'","j:4","base:-1","base:9"]:
        assert not e("Q.goodPulley({...S.tasks.pul,"+bad+"})"),bad
    l('winWave-3','.pul-mail ');assert '蝴蝶结' in p.inner_text('#r-winWave-3 .pul-note')
    l('pulHall','#r-winWave-3 .pul-note ')
    for i in range(3,6):
        c('pulRound',i);play(patterns[i]);assert read()['got']==i+1
    assert read()['best']==[4,10,14,12,14,16] and read()['dish']==3
    supper=cover();assert supper!=cover1
    c('pulAlbum');c('pulMenu',1);saved=cover();assert saved not in [cover1,supper]
    l('brfDoor-7','.pul-mail ');l('pulTwine','#r-brfDoor-7 ');l('pulRail');l('pulHall')
    u('u.wind/me');c('denPut','pul');assert e('S.tasks.den.row.includes("pul")')
    u('nav.qc/correction');c('guestSearch');route('pulHall')
    assert not p.locator('.pul').count() and not e('Q.pulleyPrint()')
    route('cmbBang-1');assert not p.locator('.pul-note').count();c('exitGuest')
    u('u.wind/me');c('denMode','replay');c('denRun','pul')
    play('UDUURR');assert read()['best']==[6] and cover()==cover1
    c('denExit');p.reload();assert cover()==saved and read()['dish']==1
    for q in ['热的走楼梯','摇双篮','吊蓝','传菜梯','针织厂']:
        f(q);r('pulHall')
    assert not e('S.clues.path||S.ending||S.tasks.win||S.tasks.brf||S.tasks.cmb')
    print('双篮六场、双向挡路、退步、加演、晚饭、重演与旧帖四封信通过',flush=True)

def popbook(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    d=lambda:e('S.tasks.bkp')
    poster=lambda:e('Q.popBookPrint().toDataURL()')
    cmd=lambda key:t.key('.bkp canvas:visible',key)
    def right(n):
        for i in range(n):c('bkpMove',1)
    route('pawProof-2');l('bkpBlue','#r-pawProof-2 ');l('bkpBook');r('bkpBook')
    c('bkpCheck');assert '对齐' in p.inner_text('.bkp-talk')
    cmd('End');assert d()['lift']==6
    c('bkpMove',-1);p.reload();assert d()['lift']==5
    route('pawChair-7');l('bkpAlone','#r-pawChair-7 ');l('bkpBook')
    cmd('ArrowLeft');cmd('Enter');assert d()['done']==1
    assert e("Q.hasEcho('pawChair-6')&&!Q.hasEcho('pawProof-2')")
    c('bkpGo',1);c('bkpMove',-1)
    assert d()['turn']==15
    right(5);c('bkpCheck');assert d()['done']==2
    c('bkpGo',2);c('bkpCheck');assert not d()['pair']
    right(5);c('bkpCheck');assert d()['pair']
    c('bkpCheck');assert '眉毛' in p.inner_text('.bkp-talk')
    cmd('Space');assert not d()['first']
    p.reload();assert d()['pair'] and not d()['first']
    c('bkpBack');cmd('Home');assert d()['look']==0
    cmd('End');c('bkpCheck');c('bkpCheck');assert d()['done']==3
    assert e("Q.hasEcho('pawChair-7')&&!Q.hasEcho('skfType-4')")
    c('bkpGo',3);right(2);c('bkpPaint',2);c('bkpCheck')
    assert d()['done']==4 and e("Q.goodBookFold(S.tasks.bkp)&&Q.hasEcho('skfType-4')")
    final=poster();c('bkpPaint',0);blue=poster();assert final!=blue
    c('bkpClose');assert d()['j']==0 and blue==poster()
    for bad in ['lift:7','look:-1','ink:2.1','first:1','pair:true','turn:16','done:5','lean:-1','j:4']:
        assert not e("Q.goodBookFold({...S.tasks.bkp,"+bad+"})"),bad
    l('pawChair-7','.bkp-mail ');assert '豆浆' in p.inner_text('#r-pawChair-7 .bkp-note')
    l('bkpBook','#r-pawChair-7 .bkp-note ');c('bkpGo',3)
    l('skfType-4','.bkp-mail ');l('bkpPane','#r-skfType-4 ');l('bkpShelf');l('bkpBook')
    u('u.wind/me');c('denPut','bkp');assert e('S.tasks.den.row.includes("bkp")')
    u('nav.qc/correction');c('guestSearch');route('bkpBook')
    assert not p.locator('.bkp').count() and not e('Q.popBookPrint()')
    route('pawChair-6');assert not p.locator('.bkp-note').count();c('exitGuest')
    u('u.wind/me');c('denMode','replay');c('denRun','bkp')
    right(4);c('bkpCheck');assert d()['done']==1 and not e('Q.popBookPrint()')
    c('denExit');p.reload();assert d()['done']==4 and blue==poster()
    for q in ['立体书','立体输','垫报纸','翻翻书','转花筒']:
        f(q);r('bkpBook')
    assert not e('S.clues.path||S.ending||S.tasks.paw||S.tasks.skf')
    print('立体书四页、两角度、来回照片、回读顺序、赠书与旧帖回信通过',flush=True)

def relayrun(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    d=lambda:e('S.tasks.rly')
    poster=lambda:e('Q.relayPrint().toDataURL()')
    def go(steps):
        for k in steps:c('rlyHit','UDH'.index(k))
    def album():p.locator('.rly [data-act=rlySet]:visible').first.wait_for()
    route('raceMeet-2');l('rlyLine','#r-raceMeet-2 ');l('rlyStart');r('rlyStart')
    go('DH');assert '再试' in p.inner_text('.rly-line') and not e('S.tasks.rly?.path')
    t.key('.rly canvas:visible','ArrowUp');go('UDU');p.reload()
    assert d()['path']=='UUDU' and d()['bits']==1 and not e("Q.hasEcho('raceClock-5')")
    t.key('.rly canvas:visible','ArrowRight')
    assert e("Q.hasEcho('raceClock-5')&&!Q.hasEcho('ndlPrint-6')")
    l('raceClock-5','.rly-links ');l('rlyFoot','#r-raceClock-5 ');l('rlyLine');l('rlyStart')
    t.key('.rly canvas:visible','ArrowDown');go('UUUH')
    assert e("Q.hasEcho('ndlPrint-6')&&!Q.hasEcho('raceMeet-2')")
    l('ndlPrint-6','.rly-links ');l('rlyStart','#r-ndlPrint-6 .rly-note ')
    go('UDUDH');album()
    assert d()['bits']==21 and d()['shelf']==0 and e("Q.goodRelayRun(S.tasks.rly)&&Q.hasEcho('raceMeet-2')&&Q.hasEcho('rlyBox-3')")
    first=poster()
    for j,leg in enumerate(['UUDDH','DUDUH','DDUDH']):
        c('rlyReplay',j);go(leg[:2]);p.reload()
        assert d()['extra']==dict(j=j,s=leg[:2])
        go(leg[2:]);album()
    assert d()['bits']==63 and d()['shelf']==7 and first!=poster()
    c('rlyLegs');c('rlyReplay',1);c('rlyQuit');album()
    assert d()['shelf']==7 and len(p.locator('.rly-cabinet button').all())==6
    for k in [0,2,4]:c('rlySet',k)
    final=poster()
    assert first!=final and d()['shelf']==0
    c('rlySet',1);assert final!=poster()
    c('rlySet',0);assert final==poster()
    l('raceMeet-2','.rly-links ');assert '手印' in p.inner_text('#r-raceMeet-2 .rly-note')
    l('rlyStart','#r-raceMeet-2 .rly-note ');l('rlyBox-3','.rly-links ')
    assert '脚都在地上' in p.inner_text('#r-rlyBox-3 .rly-note')
    u('u.wind/me');c('denPut','rly');assert e('S.tasks.den.row.includes("rly")')
    u('nav.qc/correction');c('guestSearch');route('rlyStart')
    assert not p.locator('.rly').count() and not e('Q.relayPrint()')
    route('raceMeet-2');assert not p.locator('.rly-note').count();c('exitGuest')
    u('u.wind/me');c('denMode','replay');c('denRun','rly');go('UUDD')
    assert d()['path']=='UUDD' and not e('Q.relayPrint()')
    c('denExit');p.reload();assert d()['bits']==63 and final==poster()
    for q in ['田经','跑酷','障碍赛','南堤体育站','接力棒','跨拦']:
        f(q);r('rlyStart')
    assert not e('S.clues.path||S.ending||S.tasks.race||S.tasks.ndl||S.tasks.rsk')
    print('南堤接力三棒、重跑、六件纪念物、来信、访客和原帖交叉检查通过',flush=True)

def handloom(t):
    p=t.p;c,l,e,r,u,f=t.cmd,t.link,p.evaluate,t.route,t.url,t.find
    route=lambda id:u(e('id=>address(id)',id))
    state=lambda:e('S.tasks.wve')
    photo=lambda:e("Q.weavePrint().toDataURL()")
    def set_lift(mask):
        dif=e("S.tasks.wve?.lift||0")^mask
        for i in range(6):
            if dif&(1<<i):c('wveLift',i)
    def send(*picks):
        for mask in picks:
            set_lift(mask);c('wveSend')
    route('typSlip-5');l('wveThumb','#r-typSlip-5 ')
    l('wveRain');l('wvePage');l('wveAsk');l('wveLoom');r('wveLoom')
    c('wveLift',1);c('wveSend')
    assert not state()['n'] and '2' in p.inner_text('.wve-line')
    set_lift(1);p.reload();assert state()['lift']==1
    send(1,2);c('wveUndo');assert state()['n']==1
    send(2,1);assert state()['level']==1 and not e('Q.weavePrint()')
    l('typSlip-5','.wve-links ');assert '桌子底下' in p.inner_text('#r-typSlip-5 .wve-note')
    route('pxdLost-7');l('wveLid','#r-pxdLost-7 ');l('wveAsk');l('wveLoom')
    c('wveNext');send(3,6,12,9)
    assert state()['level']==2 and e("Q.hasEcho('pxdLost-7')")
    c('wveNext');send(24,12,6,3);c('wveHint')
    assert '6' in p.inner_text('.wve-line') or '3' in p.inner_text('.wve-line')
    send(6,12,24);p.reload()
    assert state()['level']==3 and not e("Q.hasEcho('wvePage')||Q.weavePrint()")
    c('wveFlip');assert state()['level']==4 and state()['flip']
    assert e("Q.hasEcho('wvePage')&&Q.hasEcho('wveAsk-1')")
    first=photo();c('wveClip')
    assert p.locator('#memo canvas.wve-mark').count()==1
    c('wveFlip');front=photo();assert first!=front
    c('wveColor');color=photo();assert color!=front
    c('wveNew');send(1,7);p.reload()
    assert state()['rows']==[1,7] and photo()==color
    c('wveUndo');send(3,9);c('wveKeep')
    final=photo()
    assert state()['design']==[1,3,9] and final!=color
    c('wveStyle');assert photo()==color
    p.reload();assert state()['original']
    c('wveStyle');assert photo()==final
    c('wveNew');send(8);c('wveQuit')
    assert final==photo()
    l('wvePage','.wve-links ');assert '两个结尾' in p.inner_text('#r-wvePage .wve-note')
    l('wveLoom','#r-wvePage .wve-note ')
    l('wveAsk-1','.wve-links ');assert '你给我们织' in p.inner_text('#r-wveAsk-1 .wve-note')
    u('u.wind/me');c('denPut','wve');assert e('S.tasks.den.row.includes("wve")')
    u('nav.qc/correction');c('guestSearch');route('wveLoom')
    assert not p.locator('.wve,canvas.wve-mark').count() and not e('Q.weavePrint()')
    route('pxdLost-7');assert not p.locator('.wve-note').count();c('exitGuest')
    u('u.wind/me');c('denMode','replay');c('denRun','wve');send(1)
    assert state()['n']==1 and not e('Q.weavePrint()')
    c('denExit');p.reload();assert state()['clip'] and final==photo()
    for q in ['木织机','织布几','织书签','織布機','改衣铺','织带']:
        f(q);r('wveLoom')
    assert not e('S.clues.path||S.ending||S.tasks.typ||S.tasks.pxd||S.tasks.pul')

# 同一段实机操作供单独游玩、整档复访与场景入口验证共用。
def lgn(t):
    from dawn_lgn import finish
    finish(t)

def smm(t):
    from dawn_smm import finish
    finish(t)

def mdr(t):
    from dawn_mdr import finish
    finish(t)

def mtg(t):
    from dawn_mtg import finish
    finish(t)

def eht(t):
    from dawn_eht import finish
    finish(t)

cases=[guide,reverse,sealed,stools,crab,pond,street,race,screen,window,banners,cards,portraits,moth,sewing,pennant,impression,corner,fishframes,bus,rehearse,addresses,waterline,chess,studio,pairs,detour,bell,pressSearch,notice,choir,lantern,bookfair,abacus,papers,clockshop,noodle,typing,umbrella,marble,moving,openair,keepsakes,streetmap,districts,postcards,milk,booth,kite,tangram,pocket,salvage,callbox,tangramAlbum,jukebox,ballot,hometape,ringtoss,den,roll,posters,skating,diploma,paintpad,cranegame,rail,bottle,breakfast,pager,weatherglobe,barber,locker,lexicon,gallery,calendar,badgecase,oldplaces,stargaze,diary,flowerbeds,lion,fireflies,clinic,soda,ime,classbook,wedding,usedcamera,olddial,paperfilm,raincard,papercut,sugarbox,nightwalk,classchat,webring,dialup,subtitles,dressup,serial,photoalbum,diskcopy,garden,cloudcar,surf,floors,lighttype,driftmail,paperbike,silverglass,shopwindow,shadowplay,paperbag,riverbook,featherkick,broth,kaleidoscope,birdwatch,pulley,popbook,relayrun,handloom,lgn,smm,mdr,mtg,eht,mapfind]
revisits={"stools":"stool","crab":"relayPic labPress","pond":"rodPost-10 schedule","street":"plumask","race":"raceMeet","screen":"capStrip","window":"huteaves-5","banners":"sgnBook","moth":"guest-3","sewing":"hutnine-4","pennant":"weather","impression":"now","corner":"hutcoin-2","fishframes":"cabbage-7","bus":"busNight","rehearse":"capFoley-3","waterline":"spnSail","chess":"sgnBook-5","studio":"nctClip","pairs":"hut3-4","choir":"huttower-5","lantern":"sgnThread-10","bookfair":"mthSlip-5","abacus":"raceScraps-5","papers":"hutcoil-1","clockshop":"rhsCab-1","noodle":"hutmap-4","typing":"arcKey-5","umbrella":"ndlColumn-5 sewshop-2 finTurn-6","marble":"waniWash-7","moving":"winCall-3","openair":"raceScraps-1","keepsakes":"rodLetter-3 waniWash-4 ponyRoom-2","postcards":"abcLesson-8 raceC6-3 hutmap-3 pcdQueue","milk":"mlkWake-2 mlkStub-5 movTie-4 movSteps-6 mlkErr","booth":"choPress-2 choSeat-7 bthStrip","kite":"penAir","tangram":"capSign-1 bthIce-2 tgmMirror-4 tgmYard-3","pocket":"arcKey-4 arcRule-6 pktTin","salvage":"mlkWake-3 mrbPlay-1 slvPickup-4 slvBird-6","callbox":"ktfWind-4","jukebox":"jukJam-5 rodPond-5 nctWall-1 ktfCast-10","hometape":"vcrPear ndlFan-4 choStrip-7","ringtoss":"tosAsk-6 tosRush-1 tosPhoto-2 cbxRing-7 ltnWheel-8","ballot":"rodSound-4","skating":"jukPair-7 rskFloor-4 jukShoe-7","diploma":"vcrAir-8 votPress-7 dplRoll-3 dplTurn-4 dplInk-5","paintpad":"hutears-4 finPeek-1","cranegame":"crnAsk mrbWood-1 cbxCard-1","rail":"pcdPair-3 ktfPress-7 labPress-2 trnAsk","bottle":"btlAsk dplCover-1 crnMenu-7","breakfast":"pxdRub-8 pxdCard-6 crnBoard-7 brfMist-3 brfDoor-5 brfCall-4","pager":"ndlGroup-4 reuorange-2","weatherglobe":"pgrMarks-5 vcrKnob-4 dplBox-4 trnDesk-8 wthAsk","barber":"hctAsk trnFare-3 crnFair-7","locker":"mthMap-4 capSeat-5 oacNoon-4 lkrPress-3 lkrPair-2 lkrBench-4","lexicon":"choPaper-1 busRoll-4","stargaze":"rskBulb-2 brfCurtain-5 wthSky-6 lkrTurn-2 shtAsk","diary":"slvNews-4 trnLoop-8 dyrWide-5","flowerbeds":"arcKey-2 btlLamp-7","lion":"lioAsk ndlGroup-3 rskRail-8","fireflies":"clkBench-1 hctEar-3 vcrWatch-5 rskRink-6","clinic":"lioBraid-6 crnScarf-1 clnList-5","soda":"sodAsk brfCall-1 shtFilm-4","ime":"votSmall-7 finPin-6","classbook":"imeClass-7 lexFlip-7 blbRadio-3 votFoot-6","wedding":"hutpit-4 mthHat-1 vcrCopy-1","usedcamera":"ocmAsk tgmFilm-4 bthTen-4","olddial":"btlButton-5 pgrDial-6","paperfilm":"spnRead-3 pcdPair-7","raincard":"arcRule-3 pktPlay-8","papercut":"ponyRoom-1 kpsSill-1","sugarbox":"trnRide-8 trnBox-6","nightwalk":"flyLater-8 blbBrick-7 tgmChalk-8","classchat":"inkbNames-8 inkbSail-8 typBook-7","webring":"sgnDoor-3 sgnAlbum-2","dialup":"finPocket-4 pgrFind-8","subtitles":"flyRepeat-8 jogLamp-6","dressup":"hctSample-5 btlPaper-7","serial":"btlQuiet-5 dyrWide-8","photoalbum":"imeTin-4 penMeet-6","diskcopy":"blbAir-8 typCopy-1","garden":"lkrHook-7 dyrDesk-4 sodStraw-3","cloudcar":"trnDesk-7 winBell-2","surf":"labMap-1 inkbClear-7","floors":"clkColumn-6 votDust-6","lighttype":"tgmClub-9 finStamp-5","driftmail":"hutnine-2 huthalf-3","paperbike":"bkfRain-2 bkfWheel-6","silverglass":"pgrSeat-6 movSteps-1","shopwindow":"dyrDot-6 imeDesk-7 dyrDot-5 spnRead-5","shadowplay":"shtLight-6 wthAsh-8 wthFelt-1","paperbag":"slvNews-1 busPass-2 lexVoices-1","riverbook":"votStill-3 dplRoll-1 votWire-7 votPoll-1","featherkick":"vcrCrop-7 srfCord-3 vcrVest-4 vcrEdit-7","broth":"mlkRetire-2 hutsoup-2 nctLetter-1 hutsoup-6","kaleidoscope":"umbDrop-6 pxdStool-4 umbPane-8 umbRound-9","birdwatch":"pcdPaint-5 pcdPair-4 dyrLens-4 pcdPost-6","pulley":"winTap-2 brfDoor-7 cmbBang-1 winWave-3","popbook":"pawChair-6 pawProof-2 pawChair-7 skfType-4","relayrun":"raceClock-5 ndlPrint-6 raceMeet-2 rlyBox-3","handloom":"typSlip-5 pxdLost-7 wvePage wveAsk-1"}

revisits.update({
    'lgn':'rblStrip-3 sbtLine-3 lgnAsk-1',
    'smm':'pcdGreen-7 btlQuiet-6 smmAsk-1',
    'mdr':'blbBorrow-5 dkpMove-3 mdrAsk-1',
    'mtg':'inkbCards-8 inkbClear-6 mtgAsk-1',
    'eht':'wbkBox-5 wbkLamp-5 srfShoal-6 ehtAsk-1',
})

def visit_again(t, key):
    if key not in revisits: return
    t.url("nav.qc/mailbox")
    t.cmd("postBox",2)
    for dest in revisits[key].split():
        t.link(dest, ".postRows ")
        assert t.p.evaluate("dest=>here().id===R[dest].page && !!document.getElementById('r-'+dest)",dest),dest
        t.cmd("back")
    t.url("nav.qc/atlas")
    t.cmd("atlasMode","echo")
    for dest in revisits[key].split():
        t.link(dest, ".at-actions ")
        assert t.p.evaluate("dest=>here().id===R[dest].page && !!document.getElementById('r-'+dest)",dest), dest
        t.cmd("back")

if __name__=="__main__":
    names=[n for n in sys.argv[1:] if not n.startswith("--")]
    assert all(n in {fn.__name__ for fn in cases} for n in names),names
    with browser_pool():
        for fn in cases:
            if not names or fn.__name__ in names:
                # 九张明信片在纯网页直接寄送。现场封装与拼岸由 journeys.inkpad 逐人复测。
                with game(pure=fn is postcards) as p:
                    fn(Player(p))
                    visit_again(Player(p),fn.__name__)
                    print(fn.__name__, "passed",flush=True)
