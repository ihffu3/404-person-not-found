"""python -B tests/west.py [--debug]  西堤街口、夜校站、末班车和旱冰场。"""
import sys

from play import ROOT, sync_playwright

RIVER = ROOT / 'src' / 'river'
OUT = ROOT / 'work' / 'west'
SCENES = {
    'bus': ['bus', 'sign', 'route', 'bench', 'rider', 'exit'],
    'carriage': ['seat', 'rear', 'pole', 'driver', 'bell', 'exit'],
    'street': ['umb', 'pen', 'photo', 'cart', 'child', 'exit'],
    'rink': ['rsk', 'music', 'locker', 'light', 'coach', 'exit'],
}


WALK = """names => {
    const out={}
    for(const [name,ids] of Object.entries(names)){
        const art=QCWorld.scenery?.[name]
        if(!art?.layout || typeof art.paint!=='function') throw Error('场景缺失 '+name)
        const {spots,approach,spawn}=art.layout, floor=QCWorld.floor(art.layout)
        for(const table of [spots,approach]){
            if(Object.keys(table).sort().join()!==[...ids].sort().join()) throw Error(name+' 调查点不符')
            for(const id of ids){
                const [x,y]=table[id]
                if(table===spots && (x<35 || x>445 || y<45 || y>218)) throw Error(name+' 贴边 '+id)
                if(ids.some(other=>other!==id && QCWorld.dist(table[id],table[other])<43))
                    throw Error(name+' 过近 '+id)
            }
        }
        const points=[spawn,...Object.values(approach)]
        let paths=0,usable=0
        for(const a of points)for(const b of points){
            const path=floor.path(a,b)
            if(!floor.clear(a)||!path.length||QCWorld.dist(path.at(-1),b)||
               path.some((p,i)=>!floor.straight(i?path[i-1]:a,p)))
                throw Error(name+' 路径不通 '+a+' 到 '+b)
            paths++
        }
        for(let x=0;x<480;x++)for(let y=0;y<270;y++)if(floor.clear([x,y]))usable++
        out[name]={paths,usable}
    }
    return out
}"""


FRAMES = """names => {
    const c=QCWorld.paperCanvas(), g=c.getContext('2d')
    document.body.style.margin=0
    c.style.cssText='display:block;image-rendering:pixelated;width:960px;height:540px'
    document.body.append(c)
    window.paintWest=(name,options={})=>{
        const {layout,paint}=QCWorld.scenery[name]
        const env={name,t:2.2,phase:name==='street'?'dusk':'night',tasks:{},done:{},flags:{},...options}
        g.clearRect(0,0,480,270)
        g.fillStyle='#426e7f'
        g.imageSmoothingEnabled=true
        if(!env.onlyFront) paint(g,{...env,layer:'back'})
        if(env.hero){
            const [x,y]=layout.approach[env.hero]||layout.spawn
            QCWorld.actor(g,x,y,{...env,look:'hero',dir:'up'})
        }
        paint(g,{...env,layer:'front'})
        if(g.fillStyle!=='#426e7f'||g.globalAlpha!==1||!g.imageSmoothingEnabled)
            throw Error(name+' 图层污染')
    }
    function frame(name,env){
        paintWest(name,env)
        return new Uint32Array(g.getImageData(0,0,480,270).data.buffer)
    }
    function diff(a,b,x=0,y=0,w=480,h=270){
        let n=0
        for(let j=y;j<y+h;j++)for(let i=480*j+x;i<480*j+x+w;i++)if(a[i]!==b[i])n++
        return n
    }
    const clues={bus:['bus'],carriage:['bus'],rink:['rsk'],street:['umb','pen']}
    const out={}
    for(const [name,ids] of Object.entries(names)){
        const first=frame(name),done=Object.fromEntries(clues[name].map(k=>[k,true]))
        const flags=Object.fromEntries(ids.map(k=>[name+'_'+k,true]))
        const next=frame(name,{t:4.8}),revisited=frame(name,{done})
        const frozen=frame(name,{still:true,flags,done}),late=frame(name,{still:true,flags,done,t:98})
        const measurements=out[name]={
            opaque:[first,revisited,frozen].every(buf=>buf.every(v=>v>>>24===255)),
            front:frame(name,{onlyFront:true}).filter(v=>v>>>24>200).length,
            visibleHero:Math.min(...ids.map(hero=>diff(first,frame(name,{hero})))),
            people:diff(first,frame(name,{people:false})),
            motion:diff(first,next),still:diff(frozen,late),replay:diff(first,frame(name)),
            change:diff(first,revisited),seen:diff(first,frame(name,{flags})),
            clues:clues[name].map(k=>diff(first,frame(name,{done:{[k]:true}})))
        }
        // 靠近同伴时，头脸和递出的物件都不要被主角背影挡住。
        const meeting={
            street:['child',237,157,15,25],bus:['rider',50,148,28,23],
            rink:['coach',350,138,16,26],carriage:['driver',416,121,17,24]
        }
        const [hero,...bounds]=meeting[name]
        measurements.covered=diff(revisited,frame(name,{hero,done}),...bounds)
        if(name==='carriage'){
            const views=[0,1,2].map(busLeg=>frame(name,{still:true,flags:{busLeg}}))
            const windowDiff=(a,b)=>diff(a,b,62,52,300,60)
            measurements.views=views.map((v,k)=>windowDiff(v,views[(k+1)%3]))
            measurements.travel=views.map((v,busLeg)=>windowDiff(
                frame(name,{flags:{busLeg},t:1}),frame(name,{flags:{busLeg},t:2})))
            const missed=t=>frame(name,{flags:{busLeg:3},t})
            measurements.missed=diff(views[0],frame(name,{flags:{busLeg:3},still:true}))
            measurements.parked=windowDiff(missed(1),missed(2))
            // 保持同一站、同一时刻，只翻行车方向。牌要换，线路数字和窗外都不动。
            measurements.destinations=[0,1,2,3].map(busLeg=>{
                const direction=dir=>frame(name,{flags:{busLeg},tasks:{bus:{dir}},still:true})
                const outward=direction(0),inward=direction(1)
                const region=busLeg===3?[248,68,40,24]:[230,11,68,15]
                const n=diff(outward,inward,...region)
                if(diff(outward,inward)!==n || diff(outward,direction(0)))
                    throw Error('车牌翻转污染其它画面 '+busLeg)
                return n
            })
            // 晒纸街卷闸上的朱红马，只有经过店铺一侧才能看见。
            measurements.red=views.map(v=>{
                let n=0
                for(let x=62;x<362;x++) for(let y=66;y<110;y++){
                    const c=v[y*480+x],r=c&255,g=c>>8&255,b=c>>16&255
                    // 雨里同样很亮的橘灯通常是绿分量高于蓝分量。
                    if(r>145&&r>g+110&&r>b+50&&b>=g-10)n++
                }
                return n
            })
        }
        if(name==='street'){
            const change=tasks=>diff(revisited,frame(name,{done,tasks}))
            measurements.choices=[change({pen:{flag:1}}),change({pen:{flag:2}}),
                                  change({umb:{gifts:[2,1,0]}})]
        }
        if(name==='rink'){
            const win=won=>frame(name,{done,tasks:{rsk:{won}}})
            measurements.stamps=[diff(win([true,false,false]),win([true,true,false])),
                                  diff(win([true,true,false]),win([true,true,true]))]
        }
    }
    return out
}"""


def check(page, scenes):
    for name, paths in page.evaluate(WALK, scenes).items():
        print(name, paths)
        assert paths['paths'] == 49 and paths['usable'] > 20000, name
    for name, m in page.evaluate(FRAMES, scenes).items():
        print(name, m)
        assert m['opaque'] and m['front'] > 500 and m['visibleHero'] > 170, name
        assert m['covered'] == 0, name
        assert m['people'] > 200 and m['motion'] > 180, name
        assert m['still'] == m['replay'] == 0, name
        assert m['seen'] > 100 and m['change'] > 900 and min(m['clues']) > 300, name
        if name == 'carriage':
            assert min(m['views']) > 6500 and min(m['travel']) > 3600
            assert m['red'][1] > max(m['red'][0], m['red'][2]) + 320
            assert m['missed'] > 1500 and m['parked'] < 1800
            assert min(m['destinations']) > 20
        if name == 'street':
            assert min(m['choices']) > 80
        if name == 'rink':
            assert min(m['stamps']) > 100


def screenshots(page, scenes):
    OUT.mkdir(exist_ok=True, parents=True)
    for name, ids in scenes.items():
        done = dict(umb=True, pen=True, bus=True, rsk=True)
        flags = {name+'_'+k: True for k in ids}
        frames = {'first': dict(hero='spawn'), 'return': dict(done=done, flags=flags, still=True)}
        if name == 'street':
            frames['return']['tasks'] = {'pen': {'flag': 2}, 'umb': {'gifts': [1, 2, 0]}}
        if name == 'rink':
            frames['return']['tasks'] = {'rsk': {'won': [True, True, True]}}
        if name == 'carriage':
            frames.update(horse=dict(flags={'busLeg': 1}, hero='seat', still=True),
                          river=dict(flags={'busLeg': 2}, hero='bell', t=4.3),
                          missed=dict(flags={'busLeg': 3}, hero='exit', t=1))
        for label, opts in frames.items():
            page.evaluate('([name,opts])=>paintWest(name,opts)', [name, opts])
            page.screenshot(path=OUT / f'{name}-{label}.png')


def main():
    assert (RIVER / 'west.js').is_file(), '缺少西堤场景 west.js'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='msedge', headless=True)
        try:
            context = browser.new_context(viewport={'width': 960, 'height': 540}, offline=True)
            page = context.new_page()
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('request', lambda r: errors.append(r.url))
            page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
            for fn in ('walk.js', 'ink.js', 'room.js', 'west.js'):
                page.evaluate('()=>{'+(RIVER / fn).read_text(encoding='utf-8')+'\n}')
            scenes = {k: v for k, v in SCENES.items() if k in sys.argv} or SCENES
            try:
                check(page, scenes)
            finally:
                if '--debug' in sys.argv:
                    screenshots(page, scenes)
            assert not errors, errors
        finally:
            browser.close()


if __name__ == '__main__':
    main()
