"""python -B tests/courtyard.py [--frames]  离线检查家属楼两景及回信后的陈设。"""
from itertools import combinations
from math import dist
import sys

from play import ROOT, game

SOURCE = ROOT / 'src' / 'river' / 'courtyard.js'
OUT = ROOT / 'work' / 'courtyard'
KEYS = {'yard': 'paw mlk slv box glass exit', 'roof': 'sht win sky rope shade exit'}


def walk(page, name):
    layout = page.evaluate('name => QCWorld.scenery[name].layout', name)
    keys = set(KEYS[name].split())
    assert keys == layout['spots'].keys() == layout['approach'].keys()
    for field in ('spots', 'approach'):
        for a, b in combinations(layout[field].values(), 2):
            assert dist(a, b) > 42, (name, a, b)
    for key, (x, y) in layout['spots'].items():
        u, v = layout['approach'][key]
        assert 10 <= x <= 470 and 32 < y < 232 and abs(u-x) <= 24 and v >= y
    report = page.evaluate("""layout => {
        const f=QCWorld.floor(layout), pts=[layout.spawn,...Object.values(layout.approach)];
        let routes=0, detours=0, area=0;
        for(const a of pts) for (const b of pts) {
            if(!f.clear(a) || !f.clear(b)) throw Error('落脚点不可达 '+a+' '+b);
            if(a===b) continue;
            const path=f.path(a,b);
            if(!path.length || QCWorld.dist(path.at(-1),b) ||
                !path.every((p,i)=>f.straight(i?path[i-1]:a,p))) throw Error('路径越界 '+a+' '+b);
            routes++; if(path.length>1) detours++;
        }
        for(let y=0;y<270;y++) for(let x=0;x<480;x++) if(f.clear([x,y])) area++;
        return {area,routes,detours};
    }""", layout)
    assert report['area'] >= 25000 and report['routes'] == 42 and report['detours']
    print(name, report)


def neighbors(page):
    assert page.evaluate("""() => {
        const {yard,roof} = QCWorld.scenery;
        const stands = [[186,160],[37,223],[195,160]];
        if(yard.cats.length!==stands.length)return false;
        for (const [s,pts] of [[yard,[...stands,[263,156]]],[roof,[[268,156]]]]){
            const f=QCWorld.floor(s.layout);
            for(const x of pts){
                if(!f.clear(x)||!f.path(s.layout.spawn,x).length)return false;
                for (const y of Object.values(s.layout.approach))
                    if(QCWorld.dist(x,y)<=42||!f.path(y,x).length)return false;
            }
        }
        return true;
    }""")


CHECK = """() => {
    const c=document.createElement('canvas');
    c.width=480; c.height=270;
    c.style='position:fixed;inset:0;width:100%;height:100%;image-rendering:pixelated;z-index:99999';
    document.body.append(c);
    const ctx=c.getContext('2d',{willReadFrequently:true});
    window.drawCourt=(name,opts={},actors=false)=>{
        const scene=QCWorld.scenery[name], [x,y]=scene.layout.spawn;
        const e={t:1.4,phase:name==='roof'?'night':'morning',x,y,flags:{},done:{},people:true,...opts};
        ctx.clearRect(0,0,480,270);
        ctx.fillStyle='#123456'; ctx.imageSmoothingEnabled=true;
        for(const layer of ['back','front']){
            scene.paint(ctx,{...e,layer});
            if(ctx.fillStyle!=='#123456'|| ctx.globalAlpha!==1 || !ctx.getTransform().isIdentity ||
                  !ctx.imageSmoothingEnabled) throw Error(name+' '+layer+' 画笔状态泄露');
            if(layer==='back'&&actors)QCWorld.actor(ctx,e.x,e.y,{...e,look:'hero',dir:'up'});
        }
    };
    function frame(name,opts){
        drawCourt(name,opts);
        return new Uint32Array(ctx.getImageData(0,0,480,270).data.buffer);
    }
    function diff(a,b,x=0,y=0,w=480,h=270){
        let d=0;
        for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(a[j*480+i]!==b[j*480+i])d++;
        return d;
    }
    const zones={
        yard:{paw:[103,65,79,75],mlk:[285,76,77,60],slv:[320,150,120,70]},
        roof:{sht:[335,140,105,70],win:[281,66,61,61]}
    };
    const motions={
        yard:[[8,73,84,66],[28,155,105,64],[340,135,114,60]],
        roof:[[125,9,170,65],[22,143,133,65],[284,72,63,54]]
    };
    return Object.keys(zones).map(name=>{
        const a=frame(name), done=Object.fromEntries(Object.keys(zones[name]).map(k=>[k,true]));
        const effects=Object.entries(zones[name]).map(([k,zone])=>{
            const b=frame(name,{done:{[k]:true}});
            return [k,diff(a,b,...zone),diff(a,b)];
        });
        const b=frame(name,{done,still:true}), moving=frame(name,{t:3.94});
        if(name==='yard'){
            const seats=QCWorld.scenery.yard.cats;
            const cats=seats.map((_,yardCat)=>frame(name,{done,still:true,flags:{yardCat}}));
            for(const [i,[x,y]] of seats.entries()){
                if(diff(cats[i],cats[(i+1)%seats.length],x-12,y-20,30,23)<120)
                    throw Error('切换白猫停留位置无效 '+i);
            }
        }
        return {name,effects,opaque:[a,b].every(im=>im.every(v=>(v>>>24)===255)),
            motion:motions[name].map(zone=>diff(a,moving,...zone)),
            still:diff(b,frame(name,{done,still:true,t:30})),
            stable:diff(a,frame(name)),people:diff(a,frame(name,{people:false}))};
    });
}"""


def main():
    assert SOURCE.is_file(), '缺少 src/river/courtyard.js'
    with game(1440, 810, story=True) as page:
        if not page.evaluate('!!window.QCWorld?.scenery?.yard'):
            page.evaluate(SOURCE.read_text(encoding='utf-8'))
        for name in KEYS:
            walk(page, name)
        neighbors(page)
        stats = page.evaluate(CHECK)
        if '--frames' in sys.argv:
            OUT.mkdir(parents=True, exist_ok=True)
            for name in KEYS:
                completed = dict.fromkeys(('paw', 'mlk', 'slv', 'sht', 'win'), True)
                for suffix, opts in [('first', {}), ('letters', dict(still=True, done=completed))]:
                    page.evaluate('([name,e])=>drawCourt(name,e,true)', [name, opts])
                    page.screenshot(path=OUT / f'{name}-{suffix}.png')
        for report in stats:
            print(report)
            assert report['opaque'] and report['stable'] == report['still'] == 0
            assert min(report['motion']) > 10 and report['people'] > 65
            for k, near, total in report['effects']:
                assert near > 75 and total > 140, k


if __name__ == '__main__':
    main()
