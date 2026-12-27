"""街坊的一天。离线核对画里的停靠点、重逢、支线回声及原档兼容。"""
import sys
from play import Player, browser_pool, game
from river import scene, spot, tap


HOURS = ('morning', 'dusk', 'night')
ROUTES = {
    'castTea': ('桂姨', 'rails', 'market', 'bank', '蓝绳', '红绳'),
    'castCart': ('苹苹', 'yard', 'tailor', 'store', '星星', '小鱼'),
    'castReed': ('金婆婆', 'marsh', 'bridge', 'street', '长须', '弯须'),
    'castPrint': ('阿添', 'street', 'press', 'booth', '兔子', '小鸭'),
}


def go(p, place):
    p.evaluate('id=>QCWorld.enter(id)', place)
    scene(p, place)


def clock(p, hour):
    tap(p, 'daylight')
    tap(p, 'streetHour:'+hour)
    assert p.evaluate('QCWorld.env().phase') == hour


def story(p):
    return p.evaluate("""()=>JSON.stringify([S.story,S.clues,S.tasks,S.mail,S.read,
        S.ending,S.river.flags.visit,S.river.flags.met,S.river.flags.carry,Q.playerDay()])""")


def words(p):
    p.locator('#rvPanel:visible').wait_for()
    return p.inner_text('#rvPanel')


def familiar(p, place, hour):
    return p.evaluate("([id,hr])=>QCWorld.streetCast.familiar?.(id,hr)", [place, hour])


def offers(p):
    return p.locator('#rvPanel [data-w^="neighbor:"]')


def portrait(p):
    return p.evaluate("""()=>{
        const W=QCWorld,c=W.paperCanvas();
        W.streetCast.paint(c.getContext('2d'),{...W.env(),still:true});
        return c.toDataURL()
    }""")


def timetable(p):
    # 一处街口分两班，各人只去当天该去的地方。最初的热点、主目标仍然可点。
    wanted = {(place, HOURS[i]): k for k, (_, *v) in ROUTES.items()
              for i, place in enumerate(v[:3])}
    assert len(wanted) == 12
    for place in sorted({k[0] for k in wanted}):
        go(p, place)
        for hour in HOURS:
            present = p.evaluate("""hour=>{
                const W=QCWorld,r=S.river;
                r.flags.streetHour=hour;W.hud();
                const map=W.current(),l=map.layout(),floor=W.floor(l);
                const items=map.spots(r).map(o=>({...o,at:o.at||l.spots[o.id]}));
                const cast=items.filter(o=>o.id.startsWith('cast'));
                if(new Set(items.map(o=>o.id)).size!==items.length)throw Error('duplicate spot');
                for(const item of items){
                    const hit=W.hitSpot(r.scene,l,items,item.at);
                    if(hit?.id!==item.id)throw Error(r.scene+' hit '+item.id+' -> '+hit?.id)
                }
                for(const n of cast){
                    if(n.main||n.story||!floor.clear(n.to)||!floor.path(l.spawn,n.to).length)
                        throw Error(r.scene+' inaccessible '+n.id);
                    if(!document.querySelector('#rvStops [data-stop='+n.id+']'))throw Error(n.id);
                    const [l1,t1,r1,b1]=n.bounds;
                    for(const o of items)if(o!==n){
                        const zone=W.hitBounds(r.scene,l,o);
                        if(zone && r1>=zone[0] && b1>=zone[1] && l1<=zone[2] && t1<=zone[3])
                            throw Error('overlapping '+n.id+' and '+o.id);
                    }
                }
                return cast.map(o=>o.id)
            }""", hour)
            resident = wanted.get((place, hour))
            assert present == ([resident] if resident else []), (place, hour, present, resident)
    assert p.evaluate("checkState(S)")
    print('11 streets × 3 hours, 12 reachable stops')


def rounds(p):
    remembered = {'castTea': '翻过来', 'castCart': '线头', 'castReed': '拢住', 'castPrint': '你剪'}
    for index, (key, (who, a, b, c, one, two)) in enumerate(ROUTES.items()):
        mark = two if index % 2 else one
        for step, place in enumerate((a, b, c)):
            go(p, place)
            clock(p, HOURS[step])
            before = story(p)
            original = portrait(p)
            spot(p, key)
            first = words(p)
            assert who in first and (not step or mark in first), (place, first)
            if step == 2:
                assert remembered[key] in first, (key, first)
            assert not any(x in first for x in ('B-02', '七格', '换回照片', '乙卷', '九秒', '白背心'))
            assert offers(p).count() == (1 if step else 2)
            if not step:
                offers(p).filter(has_text=mark).click()
            else:
                offers(p).click()
            result = words(p)
            assert who in result and not offers(p).count() and result != first
            tap(p, 'resume')
            assert story(p) == before and p.evaluate('checkState(S)')
            changed = portrait(p)
            assert changed != original, (place, 'the gesture should leave a visible result')
            if step == 0:
                p.reload()
                scene(p, place)
                assert portrait(p) == changed
            p.keyboard.press('e')
            revisit = words(p)
            assert who in revisit and mark in revisit and revisit != first, (place, revisit)
            p.keyboard.press('Escape')
            assert story(p) == before
            clock(p, HOURS[(step+1) % 3])
            assert not p.locator(f'#rvSites [data-spot={key}]').count()
    p.reload()
    scene(p, 'booth')
    assert p.evaluate("checkState(S)")
    print('12 visits, chosen details cross scenes, stay after reload and leave with the shift')


def errands(p):
    # 可以先碰见晚班，或只聊几句。没有替人做过的事不能算帮过忙。
    go(p, 'store')
    clock(p, 'night')
    assert familiar(p, 'store', 'night') == ''
    spot(p, 'castCart')
    first = words(p)
    assert '苹苹' in first and '星星' not in first and '小鱼' not in first
    tap(p, 'resume')
    assert familiar(p, 'yard', 'morning') == '苹苹'
    assert familiar(p, 'tailor', 'dusk') == '苹苹'
    assert familiar(p, 'yard', 'night') == familiar(p, 'street', 'morning') == ''
    spot(p, 'castCart')
    assert words(p) != first and offers(p).count() == 1
    tap(p, 'resume')
    go(p, 'yard')
    clock(p, 'morning')
    spot(p, 'castCart')
    assert '手翻书' not in words(p) and offers(p).count() == 2
    tap(p, 'resume')
    # 揭下旧纸、装订，实际从网页返回同一个院子。
    for where, n in [('paw', 2), ('glass', 0), ('resident', 3), ('exit', 5)]:
        spot(p, where)
        if n == 0:
            tap(p, 'peel:1')
        tap(p, 'peel:'+str(n))
        tap(p, 'album' if n == 5 else 'resume')
    t = Player(p)
    t.route('pawSlip')
    t.cmd('pawBind')
    tap(p, 'visit:paw')
    scene(p, 'yard')
    spot(p, 'castCart')
    assert '手翻书' in words(p) and p.evaluate('S.tasks.paw.done && checkState(S)')
    print('late first meeting, brief conversation, completed cat book')


def photo(p):
    t = Player(p)
    t.cmd('moveTicket', 'R')
    t.submit_photo()
    go(p, 'rails')
    spot(p, 'castTea')
    assert '换回照片' not in words(p)
    tap(p, 'resume')
    tap(p, 'web')
    t.route('photo')
    t.link('quote')
    t.cmd('compare')
    p.locator('#wipe').press('End')
    p.locator('#wipe').press('Home')
    t.cmd('pair')
    t.link('ledger')
    tap(p, 'replacement')
    t.cmd('path', 0)
    assert not p.evaluate('S.river.flags.returnedPhoto')
    tap(p, 'returnPhoto')
    go(p, 'rails')
    before = story(p)
    spot(p, 'castTea')
    assert '换回照片' in words(p) and offers(p).count() == 2
    assert story(p) == before and p.evaluate('checkState(S)')
    print('the photo is only mentioned after the actual exchange')


def voyage(p):
    go(p, 'street')
    clock(p, 'night')
    spot(p, 'castReed')
    assert '拢住' not in words(p)
    offers(p).first.click()
    tap(p, 'resume')
    ashore = portrait(p)
    spot(p, 'child')
    tap(p, 'paperSail')
    assert p.evaluate('S.river.flags.sailingPaper')
    assert portrait(p) != ashore
    assert p.evaluate("""()=>{
        const W=QCWorld,c=W.paperCanvas().getContext('2d');
        for(const t of [0,3,7,11]){
            c.clearRect(0,0,480,270);
            W.streetCast.paint(c,{...W.env(),t,still:false});
            const pixels=c.getImageData(254+12*t-6,212,13,20).data;
            if(!pixels.some((v,i)=>i%4===3&&v))return false
        }
        return checkState(S)
    }""")
    print('the reed passenger follows the child’s actual paper boat')


def pixels(p):
    # 在透明层量真正画出的头和落脚处。人在远端时，点人和点摊子都能用。
    for key, (_, a, b, c, *_) in ROUTES.items():
        for place, hour in zip((a, b, c), HOURS):
            go(p, place)
            initial = story(p)
            result = p.evaluate("""([key,hour])=>{
                const W=QCWorld,r=S.river;
                r.flags.streetHour=hour;W.hud();
                const env=W.env(),map=W.current(),l=map.layout(),floor=W.floor(l),z=env.actorScale||1;
                const items=map.spots(r).map(o=>({...o,at:o.at||l.spots[o.id]}));
                const stop=items.find(o=>o.id===key);
                if(!stop)return {missing:key};
                const sheet=W.paperCanvas(),ctx=sheet.getContext('2d');
                const draw=(t,still,people=true)=>{
                    ctx.clearRect(0,0,480,270);
                    W.streetCast.paint(ctx,{...env,t,still,people})
                };
                const image=(...args)=>{draw(...args);return sheet.toDataURL()};
                const blank=sheet.toDataURL();
                const visible=image(0,true);
                if(blank===visible||image(17,true)!==visible||image(3,false,false)!==blank)
                    return {bad:'static or empty'};
                const mask=W.paperCanvas().getContext('2d');
                function footprint(x,y,dir){
                    mask.clearRect(0,0,480,270);
                    W.actor(mask,x,y,{...env,dir,look:'hero',still:true});
                    const a=mask.getImageData(0,0,480,270).data,indices=[];
                    for(let i=3;i<a.length;i+=4)if(a[i]>220)indices.push(i);
                    return indices
                }
                const waiting=items.map(o=>{
                    const [x,y]=o.to||l.approach[o.id]||o.at;
                    return [o.id,footprint(x,y,o.face)]
                });
                const heads=[],feet=[],cart=[];
                for(let n=0;n<40;n++){
                    draw(n/4,false);
                    const q=ctx.getImageData(0,0,480,270).data;
                    let top=270,bottom=0,h=0,count=0;
                    for(let i=3;i<q.length;i+=4)if(q[i]){
                        const y=(i/1920)|0;top=Math.min(top,y);bottom=y
                    }
                    for(let y=top;y<=top+8*z;y++)for(let x=0;x<480;x++){
                        if(q[4*(y*480+x)+3]>180){h+=x;count++}
                    }
                    const x=Math.round(h/count);
                    const point=[x,top+8*z];
                    const hit=W.hitSpot(r.scene,l,items,point);
                    if(!count||!floor.clear([x,bottom-z])||hit?.id!==key)
                        return {bad:'head or feet',point,bottom,hit:hit?.id};
                    for(const [id,body] of waiting){
                        const covered=body.filter(i=>q[i]>220).length/body.length;
                        if(covered>.01)return {bad:'blocks another stop',id,covered}
                    }
                    heads.push(x);feet.push(bottom)
                    if(key==='castCart'){
                        let right=0;
                        for(let j=3;j<q.length;j+=4)if(q[j]>220)right=Math.max(right,(j>>2)%480);
                        cart.push(right)
                    }
                }
                if(cart.length&&Math.max(...cart)-Math.min(...cart)<2*z)return {bad:'cart not moving'};
                const [x,y]=[heads[5],feet[5]];
                ctx.clearRect(0,0,480,270);
                W.streetCast.paint(ctx,{...env,x,y,dir:'up',still:true});
                const maskPixels=ctx.getImageData(0,0,480,270).data;
                if(footprint(x,y,'up').some(i=>maskPixels[i]>220))return {bad:'hides player'};
                return {range:Math.max(...heads)-Math.min(...heads)}
            }""", [key, hour])
            assert result.get('range', 0) >= 9, (key, place, result)
            assert story(p) == initial
    print('480 moving poses, stationary previews, feet on paths and visible heads clickable')


def live(p):
    go(p, 'rails')
    assert not p.evaluate('QCWorld.still()')
    hero = p.evaluate('[S.river.x,S.river.y]')
    # 直接点画里的肩膀，绕过名字按钮。玩家应自行走到交谈位置。
    x, y = p.evaluate("""()=>{
        const box=rvScene.getBoundingClientRect(),prop=QCWorld.current().spots(S.river).find(o=>o.id==='castTea');
        return [(prop.at[0]-22)*box.width/480+box.x,prop.at[1]*box.height/270+box.y]
    }""")
    p.mouse.click(x, y)
    assert '桂姨' in words(p)
    assert p.evaluate('[S.river.x,S.river.y]') != hero
    p.keyboard.press('Escape')
    p.locator('#rvSites [data-spot=castTea]').press('Enter')
    assert '桂姨' in words(p)
    offers(p).last.press('Space')
    assert '红绳' in words(p)
    p.keyboard.press('Escape')
    assert p.evaluate("document.activeElement.dataset.spot==='castTea'")
    go(p, 'market')
    p.locator('#rvSites [data-spot=castTea]').press('Enter')
    assert '红绳' in words(p)
    print('live walk, tap on resident, keyboard revisit, focus restoration')


def badge(p):
    return p.locator('#rvPanel header canvas').evaluate("""el=>{
        const box=el.getBoundingClientRect();
        if(box.x<0||box.right>innerWidth+1||box.height<48||box.bottom>innerHeight+1)
            throw Error('portrait off screen');
        return el.toDataURL()
    }""")


def touch(p):
    p.evaluate('S.size=2;refresh()')
    for w, h in [(320, 675), (390, 844), (667, 375)]:
        p.set_viewport_size(dict(width=w, height=h))
        for key, (who, a, b, c, *_) in ROUTES.items():
            i = [320, 390, 667].index(w)
            go(p, (a, b, c)[i])
            clock(p, HOURS[i])
            target = p.locator(f'#rvStops [data-stop={key}]')
            if not target.is_visible():
                target = p.locator(f'#rvSites [data-spot={key}]')
            target.tap()
            assert who in words(p)
            assert p.locator('#rvPanel header canvas').count() == 1
            old = badge(p)
            assert p.evaluate("""()=>{
                const els=rvPanel.querySelectorAll('button,h2,.rvBody,p');
                return [...els].every(el=>el.scrollWidth<=el.clientWidth+2)&&
                    rvPanel.getBoundingClientRect().right<=innerWidth+1
            }"""), (key, w)
            offers(p).first.tap()
            assert badge(p) != old
            assert not offers(p).count()
            p.locator('#rvPanel .rvClose').tap()
            assert p.is_hidden('#rvPanel') and p.evaluate('checkState(S)')
    print('12 touch visits with large text in portrait and landscape')


if __name__ == '__main__':
    with browser_pool():
        for name in sys.argv[1:] or ('timetable', 'pixels', 'rounds', 'errands', 'photo', 'voyage', 'live', 'touch'):
            with game(reduced_motion='no-preference' if name == 'live' else 'reduce',
                      is_mobile=name == 'touch', has_touch=name == 'touch') as page:
                page.set_default_timeout(4500)
                globals()[name](page)
