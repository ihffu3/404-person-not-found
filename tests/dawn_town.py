"""同一份长档里同时出现的街坊、玩具、回访物和旧入口不得争用位置。"""
import argparse
from pathlib import Path
from play import game, Player
from desk import put
from dawn_neighbors import NEWS
from dawn_toys import TOYS
from dawn_residents import ROUTES, HOURS


def matrix(p,complete):
    baseline=p.evaluate("JSON.stringify([S.ending,S.clues,S.mail,S.read,S.tasks,S.story,S.pet])")
    data=p.evaluate("""()=>{
        const W=QCWorld,ids=Object.keys(W.streets).filter(k=>W.hourly(k));
        return {ids}
    }""")
    ids=data['ids']
    assert len(ids)>=21
    scanned=set(ids)|{info[1] for info in NEWS.values()}
    assert {'sunporch','coolbox','worklight','oldgate','signalroom'}<=set(ids)
    errors=[]
    total=0
    settings=0
    for place in sorted(scanned):
        for i,hour in enumerate(HOURS if place in ids else HOURS[:1]):
            current=p.evaluate("""([key,part])=>{
              const W=QCWorld;
              W.flags().streetHour=part;
              W.enter(key);
              const map=W.current(),layout=map.layout(),floor=W.floor(layout);
              const rows=map.spots(S.river).map(s=>({...s,at:s.at||layout.spots[s.id]}));
              const sites=Array.from(document.querySelectorAll('#rvSites [data-spot]'),el=>el.dataset.spot);
              const names=rows.map(s=>s.id),bad=[];
              for(const obj of rows){
                const hit=W.hitSpot(key,layout,rows,obj.at);
                if(hit!==obj)bad.push([obj.id,'不能命中',hit?.id]);
                const to=obj.to||layout.approach?.[obj.id]||obj.at;
                const goal=floor.nearest(to);
                if(!floor.path(layout.spawn,goal).length)bad.push([obj.id,'无路可走']);
                if(!obj.label)bad.push([obj.id,'没有名称'])
              }
              return {names,sites,bad,ok:checkState(S)}
            }""",[place,hour])
            names=current['names']
            assert current['ok'] and len(names)==len(set(names)) and names==current['sites'],(place,hour,current)
            if place in TOYS:assert TOYS[place] in names
            for who,route in ROUTES.items():
                assert (who in names)==(route[1+i]==place),(place,hour,who)
            for key,values in NEWS.items():
                assert ('nn'+key in names)==(values[1]==place and complete),(place,hour,key)
            total+=len(names)
            settings+=1
            if current['bad']:errors.append((place,hour,current['bad']))
    assert not errors,errors
    assert p.evaluate("JSON.stringify([S.ending,S.clues,S.mail,S.read,S.tasks,S.story,S.pet])")==baseline
    print('full' if complete else 'new',len(scanned),'places',settings,'times',total,'hits',flush=True)


def oneday(t):
    # 从开始菜单出门，把灯色带回桌面，再带着同一个档找人、探店、看近况和挂作品。
    from dawn_crab import adopt, item
    from dawn_attic import arrive, open_drawer, row
    from river import scene, tap, spot
    p=t.p
    jobs=p.evaluate("JSON.stringify(S.tasks)")
    adopt(t)
    t.cmd('start',area='#tray ')
    tap(p,'places')
    spot(p,'d2')
    tap(p,'walk:market')
    spot(p,'toyBulbs')
    p.wait_for_selector('#rvPanel canvas[data-toy=toyBulbs]')
    for turns in (1,2,3,4,0):
        for _ in range(turns):p.keyboard.press('Space')
        p.keyboard.press('ArrowRight')
    p.keyboard.press('Escape')
    tap(p,'web')
    assert '灯串' in item(p)
    t.cmd('hide',area='#main ')
    t.key('#pet','Enter')
    t.cmd('close')
    t.cmd('start',area='#tray ')
    tap(p,'places')
    spot(p,'d1')
    tap(p,'walk:rails')
    tap(p,'daylight')
    tap(p,'streetHour:morning')
    for n,(phase,where) in enumerate([('morning','rails'),('dusk','market'),('night','bank')]):
        if n:
            tap(p,'places')
            scene(p,'city')
            tap(p,'neighbors')
            friend=p.locator('.rvHourFriends button',has_text='桂姨')
            assert friend.get_attribute('aria-pressed')=='true'
            tap(p,'streetHour:'+phase)
        scene(p,where)
        assert p.evaluate('QCWorld.env().phase')==phase
        spot(p,'castTea')
        tap(p,'neighbor:castTea:'+('1' if not n else '0'))
        assert '红绳' in p.inner_text('#rvPanel')
        tap(p,'resume')
        if n==1:
            p.reload()
            scene(p,where)
    spot(p,'castTea')
    assert '白背心' in p.inner_text('#rvPanel')
    tap(p,'resume')
    tap(p,'places')
    spot(p,'d7')
    tap(p,'walk:editor')
    spot(p,'nntyp')
    tap(p,'newsTurn:typ')
    tap(p,'newsRead:typ')
    assert '向晚' in p.locator('.nn-note[data-news=typ]').inner_text()
    arrive(t)
    open_drawer(p)
    tap(p,'attic')
    for key in ('Book','Pane','Table'):
        tap(p,'atticPlace:'+key)
        p.keyboard.press('ArrowRight')
    pinned=row(p)
    assert len(set(pinned))==3 and all(pinned)
    p.keyboard.press('Escape')
    if p.is_visible('#rvPanel'):tap(p,'resume')
    p.reload()
    scene(p,'room')
    assert row(p)==pinned
    assert p.evaluate('checkState(S)&&S.pet&&S.river.flags.castTea===14')
    assert p.evaluate("JSON.stringify(S.tasks)")==jobs
    print('same merged save on a day out passed',pinned,flush=True)


def check(p,path=None):
    if path:
        put(p,path.read_bytes())
        Player(p).cmd('loadOK')
        assert p.evaluate("Q.atlasEntries().every(row=>row.echo&&!row.remaining.length)")
        p.evaluate("QCWorld.web('photo')")
    matrix(p,bool(path))


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--combined',type=Path)
    args=parser.parse_args()
    with game(reduced_motion='reduce') as p:
        check(p)
    if args.combined:
        with game(reduced_motion='reduce') as p:
            check(p,args.combined)
        with game(reduced_motion='reduce') as p:
            p.set_default_timeout(6500)
            t=Player(p)
            put(p,args.combined.read_bytes())
            t.cmd('loadOK')
            oneday(t)
