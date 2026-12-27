"""python -B tests/radio.py [--debug]  江面电台、桥面与西塘，离线验图及寻路。"""
import sys

from north import WALK
from play import ROOT, sync_playwright

RIVER = ROOT / 'src' / 'river'
OUT = ROOT / 'work' / 'pier'
SCENES = {
    'studio': ['wth', 'cbx', 'deck', 'speaker', 'tape', 'exit'],
    'bridge': ['cho', 'ktf', 'post', 'wind', 'boat', 'exit'],
    'bank': ['fly', 'jog', 'lamp', 'tea', 'moon', 'exit']
}
VISIT = {
    'level': 5, 't': 4.2,
    'done': {k: True for k in ['wth','cbx','cho','ktf','pcd','fly','jog']},
    'tasks': {'wth': {'mark':[1,0,2],'done':True,'jar':2}, 'cbx': {'saved':[1,2,0]},
              'fly': {'won':[True,True,True]}, 'jog': {'sent':[[0,1,2],[0,1]]},
              'cho': {'gift':[1,0,2,1,0,1,2,1]}, 'pcd': {'pair':True}},
}

CHECK = """([scenes,visit])=>{
    const c=document.createElement('canvas')
    c.width=480;c.height=270
    c.style.cssText='width:960px;height:540px;display:block;image-rendering:pixelated'
    const g=c.getContext('2d')
    document.body.style.margin='0'
    document.body.append(c)
    const draws={}
    const delta=(u,v,x=0,y=0,w=480,h=270)=>{
        let n=0
        for(let j=y;j<y+h;j++)for(let i=j*480+x;i<j*480+x+w;i++)if(u[i]!==v[i])n++
        return n
    }
    const changes={
        studio:{wth:[21,57,106,103],cbx:[378,51,81,106]},
        bridge:{cho:[16,103,108,95],ktf:[108,25,134,96],pcd:[300,94,56,82]},
        bank:{fly:[10,70,142,100],jog:[218,109,104,78]}
    }
    window.showRadio=(name,options)=>{
        const {paint,layout}=QCWorld.scenery[name]
        const env={t:1.5,level:0,people:true,done:{},tasks:{},flags:{},...options}
        const raw=JSON.stringify(env)
        g.clearRect(0,0,480,270);g.fillStyle='#112233';g.imageSmoothingEnabled=true
        paint(g,{...env,layer:'back'})
        if(env.hero)QCWorld.actor(g,...(layout.approach[env.hero]||layout.spawn),{...env,look:'hero',dir:'up'})
        paint(g,{...env,layer:'front'})
        if(JSON.stringify(env)!==raw||g.fillStyle!=='#112233'||!g.imageSmoothingEnabled||
           g.globalAlpha!==1)throw Error(name+' 修改了画笔或存档')
    }
    for(const [name,ids] of Object.entries(scenes)){
        const frame=(opts={})=>{
            showRadio(name,opts)
            return new Uint32Array(g.getImageData(0,0,480,270).data.buffer)
        }
        const first=frame(),second=frame(visit),moving=frame({t:3.8})
        const again=frame({...visit,t:7})
        const visible=[first,second].every(pic=>pic.every(p=>(p>>>24)===255))
        const echoes={}
        for(const [key,rect] of Object.entries(changes[name])){
            echoes[key]=delta(first,frame({done:{[key]:true}}),...rect)
        }
        const elapsed=frame({...visit,still:true,t:908})
        const stopped=frame({...visit,t:0,still:true})
        const animated={
            studio:[[118,94,110,83],[44,53,61,57]],
            bridge:[[119,24,92,92],[185,84,122,59],[366,39,65,74]],
            bank:[[26,81,94,88],[111,83,80,71]]
        }
        draws[name]={
            visible,echoes,repeat:delta(first,frame()),stopped:delta(stopped,elapsed),
            people:delta(first,frame({people:false})),
            hero:Math.min(...ids.map(hero=>delta(first,frame({hero})))),
            phases:['morning','dusk','night'].map(phase=>delta(first,frame({phase}))),
            animated:animated[name].map(area=>delta(first,moving,...area)),
            moving:delta(first,moving),second:delta(second,again)
        }
        if(name==='studio'){
            const at4=frame({level:4}),at5=frame({level:5}),at6=frame({level:6})
            const led=[190,124,54,58]
            draws[name].lamp=[delta(first,at4,...led),delta(at4,at5,...led),delta(at5,at6,...led)]
        }
    }
    return draws
}"""


def check(page):
    paths = page.evaluate(WALK, SCENES)
    print(paths)
    for m in paths.values():
        assert m['paths']==49 and min(m['spots'],m['stand'])>42 and m['usable']>24000, m
    frames = page.evaluate(CHECK, [SCENES,VISIT])
    print(frames)
    for name, m in frames.items():
        assert m['visible'] and m['repeat']==m['stopped']==0, name
        assert min(m['echoes'].values())>95 and m['people']>300 and m['hero']>175, name
        assert min(m['phases'])==0 and sorted(m['phases'])[1]>27000, name
        assert min(m['animated'])>12 and min(m['moving'],m['second'])>220, name
    before, sealed, after = frames['studio']['lamp']
    assert before==after==0 and sealed>36


def screenshots(page):
    OUT.mkdir(exist_ok=True,parents=True)
    for scene, ids in SCENES.items():
        flags={scene+'_'+key:True for key in ids}
        for key,opts in [('first',dict(hero='spawn')),('return',dict(**VISIT,flags=flags)),
                         ('morning',dict(phase='morning',still=True,hero=ids[0])),
                         ('alt',dict(phase='night' if scene=='bridge' else 'dusk',t=3.7))]:
            page.evaluate("([name,env])=>showRadio(name,env)",[scene,opts])
            page.evaluate("()=>new Promise(q=>requestAnimationFrame(()=>requestAnimationFrame(()=>q(true))))")
            page.screenshot(path=OUT/f'{scene}-{key}.png')


def main():
    assert (RIVER/'radio.js').is_file(), '缺少电台三景 radio.js'
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='msedge',headless=True)
        try:
            p=browser.new_context(offline=True,viewport={'width':960,'height':540}).new_page()
            issues=[]
            p.on('pageerror',lambda e:issues.append(str(e)))
            p.on('request',lambda r:issues.append(r.url))
            p.on('console',lambda m:issues.append(m.text) if m.type=='error' else None)
            for fn in ('walk.js','room.js','ink.js','radio.js'):
                p.evaluate('()=>{'+(RIVER/fn).read_text(encoding='utf-8')+'\n}')
            check(p)
            if '--debug' in sys.argv:
                screenshots(p)
            assert not issues,issues
        finally:
            browser.close()


if __name__=='__main__':
    main()
