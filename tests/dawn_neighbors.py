"""十七处异地近况。默认从 walk 实玩取进度，--combined 复用 town 的全量测试导出。"""
import json
import sys

from desk import backup, put
from play import OUT, Player, browser_pool, game
from refit_ending import old_copy, switch_display
from river import scene, spot, tap
from town import collect
from walk import cases


# 每一条都另列实际收信楼、地点、说话的人和原玩法，防止错配时仍能从自身数据通过。
NEWS = {
    'abc': ('raceScraps-5', 'kiosk', '三块五', 'abacus'),
    'nct': ('nctClip', 'screen', '小半卷', 'studio'),
    'cnr': ('hutcoin-2', 'rink', '外八字', 'corner'),
    'kal': ('umbRound-9', 'archive', '值班员小汪', 'kaleidoscope'),
    'wve': ('wvePage', 'cabin', '卷线卡', 'handloom'),
    'pen': ('weather', 'stadium', '小满格', 'pennant'),
    'oac': ('raceScraps-1', 'roof', '水塔下', 'openair'),
    'paw': ('hutcoil-1', 'fair', '酸梅姐', 'papers'),
    'brf': ('brfCall-4', 'mill', '窗帘钩', 'breakfast'),
    'fin': ('cabbage-7', 'darkroom', '照相丁', 'fishframes'),
    'race': ('raceMeet', 'studio', '电波糖', 'race'),
    'typ': ('arcKey-5', 'editor', '向晚', 'typing'),
    'lgn': ('lgnAsk-1', 'store', '折耳朵', 'lgn'),
    'smm': ('smmAsk-1', 'market', '冰柜勺', 'smm'),
    'mdr': ('mdrAsk-1', 'court', '半行字', 'mdr'),
    'mtg': ('mtgAsk-1', 'yard', '三角尺', 'mtg'),
    'eht': ('ehtAsk-1', 'street', '半个钟', 'eht'),
}
FIRST_VISIT = {'nct','kal','wve','paw','lgn','eht'}
HOMES = {
    'abc':'hutcoin', 'nct':'huthalf', 'cnr':'rskRack', 'wve':'typThread',
    'pen':'reufull', 'oac':'huttower', 'paw':'hutplum', 'brf':'brfCurtain',
    'fin':'hutding', 'race':'hutwaves', 'typ':'hutdusk',
    'lgn':'hutears', 'smm':'bthIce', 'mdr':'typTeach', 'mtg':'inkbSet', 'eht':'wbkShift',
}


def page(p, dest):
    p.evaluate("id=>go(id,{toReply:true})", dest)


def enter(p, where):
    p.evaluate('id=>QCWorld.enter(id)', where)
    scene(p,where)


def item(key):
    return f'[data-spot="nn{key}"]'


def note(key):
    return f'#paper .nn-note[data-news="{key}"]'


def load(t, tasks, complete=False):
    if complete:
        # 第三阶段完整导出。保留它的来信顺序、旧版模式偏好、邮戳、页签和现场物品。
        blob=(OUT/'longQA_combined.json').read_bytes()
    else:
        data=json.loads(backup(t))
        data['desk']['tasks'].update(tasks)
        blob=json.dumps(data).encode()
    put(t.p,blob)
    t.cmd('loadOK')
    if not complete:
        t.p.evaluate('S.river.flags.fullWeb=false')
    t.p.evaluate("S.quiet=true;QCWorld.web('photo')")
    assert t.p.evaluate("checkState(S)")
    if complete:
        assert t.p.evaluate("Q.atlasEntries().length===111&&Q.atlasEntries().every(r=>r.echo&&!r.remaining.length)")


def original(p):
    return p.evaluate("""()=>[Object.keys(P).length,Object.keys(R).length,Q.atlasEntries().length,
       Q.atlasEntries().reduce((n,r)=>n+r.total,0)]""")


def investigation(p):
    return p.evaluate("""()=>[S.clues,S.ending,S.story.public,S.story.envelope,
       S.mail,S.tasks.edition,S.tasks.dawn,S.clips,S.tasks.echoStamp]""")


def fit(p, root):
    bad=p.locator(root).evaluate("""el=>[el,...el.querySelectorAll(
      'button,header,.nn-note,.nn-object,.rvBody'
    )].filter(n=>n.clientWidth&&n.scrollWidth>n.clientWidth+2).map(n=>[
      n.className,n.innerText.slice(0,18),n.clientWidth,n.scrollWidth])""")
    assert not bad,bad


def cold(t, keys):
    p=t.p
    p.evaluate("S.quiet=true;S.river.flags.fullWeb=false;QCWorld.web('photo')")
    before=original(p)
    assert before[2:]==[111,266],before
    for key in keys:
        link,place,_,_=NEWS[key]
        p.evaluate("""([key,where])=>{
            S.river.flags[where+'_nn'+key]=true;
            QCWorld.act('newsRead:'+key);QCWorld.act('newsTurn:'+key)
        }""",[key,place])
        page(p,link)
        assert not p.locator(note(key)).count()
        if key in HOMES:
            page(p,HOMES[key])
            assert not p.locator(note(key)).count()
        enter(p,place)
        assert not p.locator(item(key)).count()
        assert not p.evaluate('id=>Q.hasEcho(id)',link)
        assert pixels(p,place)==p.evaluate('QCWorld.paperCanvas().toDataURL()'), key
        p.evaluate("QCWorld.web()")
    assert before==original(p)


def pixels(p, where):
    return p.evaluate("""where=>{
      const w=QCWorld,canvas=w.paperCanvas(),c=canvas.getContext('2d');
      w.streetNews.paint(c,{...w.env(),name:where,still:true,layer:'front'});
      return canvas.toDataURL()
    }""",where)


def coords(p, key, where):
    info=p.evaluate("""([key,place])=>{
      const w=QCWorld,layout=w.maps[place].layout(),spots=w.maps[place].spots(S.river);
      const h=spots.find(s=>s.id==='nn'+key),floor=w.floor(layout);
      const all=spots.map(s=>({...s,at:s.at||layout.spots[s.id]}));
      const nearby=all.filter(s=>s.id!==h.id&&w.dist(h.at,s.at)<30);
      return [w.hitSpot(place,layout,all,h.at)?.id,nearby.map(s=>s.id),
        !!floor.path(layout.spawn,h.to).length,floor.nearest(h.to),h.to]
    }""",[key,where])
    assert info[0]=='nn'+key and not info[1] and info[2] and info[3]==info[4], (key,info)


def read(p, key):
    link,place,name,_=NEWS[key]
    slip=p.locator(note(key))
    assert slip.count()==1 and slip.is_visible(),(key,'网页近况')
    assert not slip.evaluate("n=>!!n.closest('[data-record],[data-echo-target],[data-echo-for]')"),key
    assert name in slip.inner_text() and '近况' in slip.inner_text()
    assert slip.locator('time').evaluate("n=>n.dateTime===Q.playerDay()&&n.innerText.includes('查阅')")
    assert p.evaluate('id=>Q.hasEcho(id)',link)
    assert slip.locator(f'[data-act=nnVisit][data-val="{key}"]').is_visible()
    fit(p,note(key))


def hidden_actions(p,key):
    assert p.evaluate("""key=>{
       const before=JSON.stringify([here(),S.river.scene,S.river.flags,S.tasks]);
       QCWorld.act('newsTurn:'+key);QCWorld.act('newsRead:'+key);
       return before===JSON.stringify([here(),S.river.scene,S.river.flags,S.tasks])
    }""",key),key


def visit(t, key, old=False):
    p=t.p
    link,where,who,_=NEWS[key]
    page(p,link)
    hidden_actions(p,key)
    if key in FIRST_VISIT:
        assert not p.locator(note(key)).count()
        enter(p,where)
    else:
        read(p,key)
        t.cmd('nnVisit',key)
        scene(p,where)
    assert p.locator(item(key)).count()==1,(key,'完成后在异地找不到实物')
    hidden_actions(p,key)
    coords(p,key,where)
    before=pixels(p,where)
    assert before!=p.evaluate('QCWorld.paperCanvas().toDataURL()'),key
    spot(p,'nn'+key)
    assert p.is_visible('#rvPanel .nn-object'),key
    hidden_actions(p,'abc' if key!='abc' else 'cnr')
    fit(p,'#rvPanel')
    tap(p,'newsTurn:'+key)
    assert pixels(p,where)!=before, (key,'细看后现场没有变化')
    tap(p,'newsTurn:'+key)
    assert pixels(p,where)==before, (key,'翻回去以后变了样')
    tap(p,'newsRead:'+key)
    read(p,key)
    assert p.evaluate("""([id,key,place])=>(here().anchor||here().id)===id &&
        here().fromScene===place && here().fromPlace.spot==='nn'+key &&
        (Q.streetAt(here())?.key===key) && checkState(S)""",[link,key,where]), key
    if old:
        p.reload()
        read(p,key)
    if key in HOMES:
        t.link(HOMES[key],area=note(key)+' ')
        read(p,key)
        assert p.evaluate("who=>P[here().id].author===who",who)
        t.link(link,area=note(key)+' ')
        read(p,key)
        assert p.evaluate('id=>(here().anchor||here().id)===id',link)
    t.enter('nnVisit',key)
    scene(p,where)
    assert p.locator(item(key)).count()==1
    assert p.evaluate("checkState(S)")
    p.evaluate("QCWorld.web()")
    print('PASS',key,where,who,flush=True)


def roundtrip(t, tasks, keys):
    p=t.p
    before=original(p)
    load(t,tasks,complete='--combined' in sys.argv)
    saved=p.evaluate('keys=>keys.map(k=>S.tasks[k])',keys)
    main=investigation(p)
    actual=p.evaluate("""()=>Object.fromEntries(Q.atlasEntries().map(r=>[r.key,
      [r.echo,r.area,QCWorld.houses[r.key],QCWorld.workshops.has(r.key)]]))""")
    for key in keys:
        done,area,home,work=actual[key]
        where=NEWS[key][1]
        assert done and home!=where and area!=p.evaluate('k=>QCWorld.streets[k].area',where), key
        assert (work, bool(home)) == (key in ['abc','nct','cnr','kal'],key in ['wve','pen','oac','paw','lgn','smm','mdr','mtg','eht']), key
        visit(t,key,old=True)
    assert p.evaluate('keys=>keys.map(k=>S.tasks[k])',keys)==saved
    assert investigation(p)==main
    assert original(p)==before
    # 同一页不同楼、屋主和访客的回信同时齐备，点名去其中一层时不夹带另一人的近况。
    for address,expect in [('raceScraps',{'abc','oac'}),('hutcoin',{'abc','cnr'})]:
        if not expect.issubset(keys):continue
        page(p,address)
        ids=p.locator('#paper .nn-note:visible').evaluate_all('els=>els.map(x=>x.dataset.news)')
        assert len(ids)==2 and set(ids)==expect,(address,ids)
        for key in expect:
            link=NEWS[key][0]
            if p.evaluate('id=>R[id].page',link)!=address:continue
            page(p,link)
            read(p,key)
            assert p.locator('#paper .nn-note').count()==1


def early_letters(t):
    """万花筒一朵、织带一段，原游戏已有回信，但没有做完。"""
    p=t.p
    page(p,'kalTube')
    for _ in range(2):t.cmd('kalTurn',1)
    page(p,'wveLoom')
    for mask in (1,2,1):
        diff=mask ^ p.evaluate('S.tasks.wve?.lift||0')
        for i in range(2):
            if diff & 1<<i:t.cmd('wveLift',i)
        t.cmd('wveSend')
    for key,first in [('kal','umbDrop-6'),('wve','typSlip-5')]:
        link,where,_,_=NEWS[key]
        assert p.evaluate("([key,id])=>Q.hasEcho(id)&&Q.atlasEntries().find(r=>r.key===key).echo",[key,first])
        page(p,link)
        assert not p.locator(note(key)).count()
        enter(p,where)
        assert not p.locator(item(key)).count()
        hidden_actions(p,key)
        p.evaluate("QCWorld.web('photo')")
    print('PASS early letters', flush=True)


def private_modes(t,keys):
    p=t.p
    t.url('nav.qc/correction')
    t.cmd('guestSearch')
    for key in keys:
        link,where,_,_=NEWS[key]
        page(p,link)
        assert p.evaluate('S.guest') and not p.locator('.nn-note,[data-act=nnVisit]').count()
        if key in HOMES:
            page(p,HOMES[key])
            assert not p.locator('.nn-note').count()
        assert p.evaluate("""([key,where])=>{
          QCWorld.enter(where);return !QCWorld.live()&&
          !QCWorld.streetNews.spots(where,S.river,{[key]:true}).length
        }""",[key,where])
        hidden_actions(p,key)
    t.url('nav.qc/atlas');t.cmd('exitGuest')
    if 'kal' in keys:
        t.url('u.wind/me')
        if p.locator('[data-act=denMode]').count():
            t.cmd('denMode','replay')
            if p.locator('#den-find').count():p.locator('#den-find').fill('转万花筒')
            t.cmd('denRun','kal')
        else:
            t.cmd('denPut','kal')
            t.cmd('denReplay','kal')
        page(p,'umbRound-9')
        assert p.evaluate('Q.practicing()') and not p.locator('.nn-note,[data-act=nnVisit]').count()
        hidden_actions(p,'kal')
        t.cmd('denExit')
        page(p,'umbRound-9');read(p,'kal')
    print('PASS guest and practice',flush=True)


def keepsakes(t, keys):
    """换过原来的留念，外地的仿制品也应对得上。不靠独立的进度表。"""
    p=t.p
    for key,desk,control,arg,word in [
        ('abc','abcLesson','abcPiece',2,'三角板'),
        ('cnr','cnrDesk','cnrSeal',2,'此款过期'),
        ('pen','penCourt','penFlag',1,'蓝条纹'),
        ('wve','wveLoom','wveColor',None,'松针和蜜橘'),
    ]:
        if key not in keys:continue
        where=NEWS[key][1]
        enter(p,where)
        before=pixels(p,where)
        p.evaluate("id=>QCWorld.web(id)",desk)
        t.cmd(control,arg)
        enter(p,where)
        spot(p,'nn'+key)
        assert word in p.inner_text('.nn-object'), (key,word)
        assert pixels(p,where)!=before,key
        tap(p,'newsRead:'+key)
        read(p,key)
    print('PASS personal keepsakes',flush=True)


def mobile(t,tasks,keys):
    p=t.p
    load(t,tasks)
    for w,h,size in [(390,844,1),(320,675,2)]:
        p.set_viewport_size({'width':w,'height':h})
        t.cmd('settings',area='#tray ');t.cmd('size',size);t.cmd('close')
        for key in keys:
            link,where,who,_=NEWS[key]
            enter(p,where)
            p.locator(f'[data-stop="nn{key}"]').tap()
            fit(p,'#rvPanel')
            p.locator(f'[data-w="newsTurn:{key}"]').tap()
            expected=pixels(p,where)
            p.locator(f'[data-w="newsRead:{key}"]').tap()
            read(p,key)
            assert p.locator(note(key)).evaluate("""el=>{
              const view=paper.getBoundingClientRect(),rect=el.getBoundingClientRect();
              return rect.top>=view.top-1&&rect.top<view.bottom&&el===document.activeElement
            }"""),(w,key,'近况从中间开始')
            p.locator(note(key)+' [data-act=nnVisit]').tap()
            scene(p,where)
            assert expected==pixels(p,where)
            p.evaluate("QCWorld.web('photo')")
        print('PASS touch',w,h,size,flush=True)


def old_web(t,tasks,keys):
    """旧版校对席没有任何街景记录。先按经典模式读取，再从正式发稿页走到次年。"""
    p=t.p
    load(t,tasks)
    old_copy(t,pure=True)
    assert p.evaluate('QCWorld.classic()')
    links=[NEWS[k][0] for k in keys]
    def letters():
        return p.evaluate("""ids=>ids.map(i=>[R[i].text,R[i].at,R[i].author,Q.echoReceived(i)])""",links)
    old=letters()
    for key in keys:
        link,where,_,_=NEWS[key]
        page(p,link)
        assert p.locator(note(key)).count()==(0 if key in FIRST_VISIT else 1)
        assert not p.locator('[data-act=nnVisit]').count()
        assert not p.evaluate("""([key,w])=>QCWorld.streetNews.spots(w,S.river,{[key]:true}).length""",[key,where])
    t.url('archive.qc/release')
    t.enter('public','c');t.enter('envelope','h');t.enter('preview');t.enter('seal')
    assert p.evaluate("S.ending==='ch'&&Q.playerDay()==='2024-08-16'")
    switch_display(t,False)
    for key in keys:
        link,where,who,_=NEWS[key]
        if key in FIRST_VISIT:
            enter(p,where)
            spot(p,'nn'+key)
            tap(p,'newsRead:'+key)
        else:
            page(p,link)
        read(p,key)
        assert p.locator(note(key)+' time').inner_text()=='2024.08.16 查阅'
        jump=p.locator(note(key)+' [data-act=nnVisit]')
        label=jump.inner_text()
        assert ('2023' in label)==(p.evaluate('id=>QCWorld.period(id).year',where)==2023)
        jump.press('Enter')
        scene(p,where)
        assert p.evaluate("k=>document.activeElement.dataset.spot==='nn'+k",key)
        p.keyboard.press('Enter')
        assert p.is_visible('#rvPanel .nn-object')
        assert p.locator('#rvTitle').inner_text() in label
        tap(p,'newsRead:'+key)
        read(p,key)
        p.reload()
    readback=letters()
    assert old==readback, [(i,a,b) for i,a,b in zip(links,old,readback) if a!=b]
    print('PASS old classic desk, 2024 and keyboard',flush=True)


def saved_tasks(keys):
    if '--combined' in sys.argv:
        return json.loads((OUT/'longQA_combined.json').read_bytes())['desk']['tasks']
    task={}
    by_name={case.__name__:case for case in cases}
    for key in keys:
        task.update(collect(by_name[NEWS[key][3]]))
    return task


if __name__=='__main__':
    keys=[k for k in NEWS if k in sys.argv] or list(NEWS)
    with browser_pool():
        with game() as p:
            cold(Player(p),keys)
            print('PASS cold',len(keys),flush=True)
        with game() as p:
            early_letters(Player(p))
        tasks=saved_tasks(keys)
        with game() as p:
            roundtrip(Player(p),tasks,keys)
            private_modes(Player(p),keys)
            keepsakes(Player(p),keys)
        with game(390,844,is_mobile=True,has_touch=True,reduced_motion='reduce') as p:
            mobile(Player(p),tasks,keys)
        with game() as p:
            old_web(Player(p),tasks,keys)
