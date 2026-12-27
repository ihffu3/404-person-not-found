"""python -B tests/north.py [--debug]  面铺和芦桥独立场景，使用正式角色和寻路。"""
import sys

from play import ROOT, sync_playwright

RIVER = ROOT / 'src' / 'river'
OUT = ROOT / 'work' / 'pier'
SCENES = {
    'noodle': ['stl', 'plum', 'window', 'sign', 'chair', 'exit'],
    'rails': ['rod', 'trn', 'float', 'clock', 'bench', 'exit']
}


WALK = """names => {
    const results = {}
    for(const [name,ids] of Object.entries(names)){
        const {layout,paint}=QCWorld.scenery[name]
        const {spots,approach,spawn}=layout, floor=QCWorld.floor(layout)
        if(typeof paint!=='function')throw Error(name+' 无画面')
        const distance=([x,y],[u,v])=>Math.hypot(x-u,y-v)
        const minGap=group=>Math.min(...ids.flatMap((a,i)=>ids.slice(i+1).map(b=>distance(group[a],group[b]))))
        const points=[spawn,...ids.map(id=>approach[id])]
        const paths=[]
        for(const a of points)for(const b of points){
            if(!floor.clear(a))throw Error(name+' 不可站立 '+a)
            const path=floor.path(a,b)
            if(!path.length||distance(path.at(-1),b)>0||
                path.some((p,i)=>!floor.straight(i?path[i-1]:a,p)))throw Error(name+' 不可达 '+a+' 到 '+b)
            paths.push(path)
        }
        let usable=0
        for(let x=0;x<480;x++)for(let y=0;y<270;y++)if(floor.clear([x,y]))usable++
        results[name]={paths:paths.length,spots:minGap(spots),stand:minGap(approach),usable}
    }
    return results
}"""


FRAMES = """() => {
    const c=document.createElement('canvas')
    c.width=480;c.height=270
    c.style.cssText='display:block;image-rendering:pixelated;width:960px;height:540px'
    document.body.style.margin='0'
    document.body.append(c)
    const g=c.getContext('2d')
    window.paintNorth=(name,opts={})=>{
        const {layout,paint}=QCWorld.scenery[name]
        const env={t:name==='noodle'?1.6:2.2,done:{},flags:{},...opts}
        g.clearRect(0,0,480,270)
        g.fillStyle='#234567';g.imageSmoothingEnabled=true
        paint(g,{...env,layer:'back'})
        if(env.hero){
            const [x,y]=layout.approach[env.hero]||layout.spawn
            QCWorld.actor(g,x,y,{...env,look:'hero',dir:'up'})
        }
        paint(g,{...env,layer:'front'})
        if(g.fillStyle!=='#234567'||g.globalAlpha!==1||!g.imageSmoothingEnabled)throw Error('外层画笔被改变')
    }
    const frame=(name,env)=>{
        paintNorth(name,env)
        return new Uint32Array(g.getImageData(0,0,480,270).data.buffer)
    }
    const diff=(a,b,x=0,y=0,w=480,h=270)=>{
        let n=0
        for(let j=y;j<y+h;j++)for(let i=x+j*480;i<x+j*480+w;i++)if(a[i]!==b[i])n++
        return n
    }
    const result={}
    const done={stl:true,plum:true,rod:true,trn:true}
    for(const name of ['noodle','rails']){
        const first=frame(name),again=frame(name,{done})
        const next=frame(name,{t:4.1}),replay=frame(name,{t:4.1,done})
        const defaultPhase=name==='noodle'?'dusk':'morning'
        const echoes=name==='noodle'?
            [diff(first,frame(name,{done:{stl:true}}),75,133,72,69),
             diff(first,frame(name,{done:{plum:true}}),284,80,117,95)]:
            [diff(first,frame(name,{done:{rod:true}}),24,118,162,76),
             diff(first,frame(name,{done:{trn:true}}),177,43,250,66)]
        const later=frame(name,{phase:'night',done})
        if(name==='noodle'){
            const flags={noodleAfter:true}
            const stack=frame(name,{flags})
            // 数坐面那一条亮边。两边凳脚上的白漆不能多算作一层。
            const edges=(img,x)=>{
                let n=0
                for(let y=136;y<191;y++)if((img[480*y+x]&0xffffff)===0x73afff)n++
                return n
            }
            const count=[edges(first,116),edges(stack,116),edges(frame(name,{done,flags}),116),
                          ...[361,384,407].map(x=>edges(first,x))]
            if(count.join()!= '0,8,6,2,2,2')throw Error('面馆凳数 '+count)
            if(diff(first,stack,35,94,94,17)<700)throw Error('收摊后卷帘未落')
            if(diff(again,frame(name,{flags:{ate:true},done}),48,143,30,20)<100)
                throw Error('吃完未收碗')
        }
        result[name]={
            visible:[first,again,later].every(arr=>arr.every(p=>(p>>>24)===255)),
            phases:['dusk','night','morning'].map(phase=>diff(first,frame(name,{phase}))),
            actors:Object.keys(QCWorld.scenery[name].layout.approach).map(hero=>diff(first,frame(name,{hero}))),
            visitors:diff(first,frame(name,{people:false})),
            change:diff(first,again),motion:diff(first,next),echoes,
            animate:name==='noodle'?
                [diff(first,next,20,79,130,60),diff(first,next,290,65,133,100)]:
                [diff(first,next,110,117,109,48),diff(again,replay,163,45,290,61)],
            frozen:diff(frame(name,{still:true,done}),frame(name,{still:true,done,t:30})),
            stable:diff(first,frame(name,{phase:defaultPhase}))
        }
    }
    return result
}"""


def check(p):
    paths = p.evaluate(WALK, SCENES)
    print(paths)
    for m in paths.values():
        assert m['paths'] == 49 and min(m['spots'], m['stand']) > 42 and m['usable'] > 25000
    frames = p.evaluate(FRAMES)
    print(frames)
    for m in frames.values():
        assert m['visible'] and m['frozen'] == m['stable'] == 0
        assert sorted(m['phases'])[0] == 0 and sorted(m['phases'])[1] > 39000
        assert min(m['actors']) > 160 and min(m['echoes']) > 180
        assert m['visitors'] > 230
        assert m['change'] > 1250 and m['motion'] > 130 and min(m['animate']) > 20


def screenshots(p):
    OUT.mkdir(exist_ok=True, parents=True)
    done = dict(stl=True, plum=True, rod=True, trn=True)
    for scene, ids in SCENES.items():
        flags = {scene+'_'+key: True for key in ids}
        for key, opts in [('first', dict(hero='spawn')), ('return', dict(done=done,flags=flags)),
                          ('night', dict(phase='night',hero='spawn',t=3.6,done=done)),
                          ('still', dict(phase='morning' if scene=='noodle' else 'dusk',still=True))]:
            p.evaluate('([name,env])=>paintNorth(name,env)', [scene,opts])
            p.screenshot(path=OUT / f'{scene}-{key}.png')
    p.evaluate("()=>paintNorth('noodle',{flags:{noodleAfter:true},hero:'stl'})")
    p.screenshot(path=OUT / 'noodle-stack.png')


def main():
    assert (RIVER / 'north.js').is_file(), '缺少北栈场景 north.js'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='msedge', headless=True)
        try:
            ctx = browser.new_context(viewport={'width':960,'height':540}, offline=True)
            p = ctx.new_page()
            issues = []
            p.on('pageerror', lambda e: issues.append(str(e)))
            p.on('request', lambda r: issues.append(r.url))
            p.on('console', lambda m: issues.append(m.text) if m.type=='error' else None)
            for fn in ('walk.js', 'room.js', 'north.js'):
                p.evaluate('()=>{'+(RIVER / fn).read_text(encoding='utf-8')+'\n}')
            check(p)
            if '--debug' in sys.argv:
                screenshots(p)
            assert not issues, issues
        finally:
            browser.close()


if __name__ == '__main__':
    main()
