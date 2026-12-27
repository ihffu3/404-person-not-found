"""python -X utf8 -B tests/ferry.py [--debug]  末班船及北栈的两个结尾。"""
import sys

from north import WALK
from play import ROOT, sync_playwright

RIVER = ROOT / 'src' / 'river'
OUT = ROOT / 'work' / 'pier'
SPOTS = ['exit', 'bench', 'ticket', 'bell', 'pilot', 'bow']

FRAMES = """()=>{
    const c=document.createElement('canvas')
    c.width=480;c.height=270
    c.style.cssText='display:block;width:960px;height:540px;image-rendering:pixelated'
    document.body.style.margin=0
    document.body.append(c)
    const g=c.getContext('2d'),W=QCWorld,ferry=W.scenery.ferry
    function draw(opts={}){
        const e={t:2.4,year:2008,phase:'dusk',flags:{},people:true,...opts},raw=JSON.stringify(e)
        g.clearRect(0,0,480,270);g.fillStyle='#334477';g.imageSmoothingEnabled=true
        if(e.ending){
            W.lastPier(g,e)
        }else if(e.control){
            for(const layer of ['back','front'])W.pierPaint(g,{year:2023,level:0,phase:e.phase,t:e.t,people:false,layer})
        }else{
            ferry.paint(g,{...e,layer:'back'})
            if(e.hero)W.actor(g,...(ferry.layout.approach[e.hero]||ferry.layout.spawn),{...e,look:'hero',dir:'up'})
            ferry.paint(g,{...e,layer:'front'})
        }
        if(raw!==JSON.stringify(e)||g.globalAlpha!==1||!g.imageSmoothingEnabled||g.fillStyle!=='#334477')
            throw Error('画面修改了存档或画笔')
    }
    window.showFerry=draw
    const frame=e=>{
        draw(e)
        const raw=new Uint32Array(g.getImageData(0,0,480,270).data.buffer)
        if(!raw.every(v=>(v>>>24)===255))throw Error('非全屏画面 '+JSON.stringify(e))
        return raw
    }
    const diff=(u,v,x=0,y=0,w=480,h=270)=>{
        let n=0
        for(let j=y;j<y+h;j++)for(let k=j*480+x;k<j*480+x+w;k++)if(u[k]!==v[k])n++
        return n
    }
    const trip=(crossing,opts={})=>frame({crossing,flags:{sailed:true},...opts})
    const open=frame(),mid=trip(.5),last=trip(1),moving=trip(.5,{t:6})
    const checks={
        people:diff(open,frame({people:false})),
        actor:Math.min(...Object.keys(ferry.layout.spots).map(hero=>diff(open,frame({hero})))),
        moved:diff(open,mid),arrived:diff(mid,last),
        water:diff(mid,moving,0,95,152,56),mast:diff(mid,moving,150,9,247,105),
        sky:diff(open,last,0,0,480,66),lamps:diff(open,last,150,64,236,109),
        pier:diff(open,trip(.32),0,60,143,87),
        repeat:diff(open,frame()),still:diff(trip(.56,{t:10,still:true}),trip(.56,{t:1,still:true}))
    }
    const wrap={}
    if(W.lastPier)for(const ending of ['xs','xh']){
        const f=(t,o)=>frame({t,ending,year:2023,...o})
        const first=f(0),middle=f(6),last=f(14)
        wrap[ending]={started:diff(first,middle),ending:diff(middle,last),stop:diff(last,f(.05,{still:true})),
            trim:diff(last,f(32)),repeat:diff(first,f(0))}
        if(ending==='xh'){
            const clean=frame({control:true,t:6})
            wrap.xh.reflection=diff(middle,clean,122,103,205,53)
            wrap.xh.aboveWater=diff(middle,clean,122,28,205,73)
            wrap.xh.finalWater=diff(last,frame({control:true,t:14}),122,104,205,52)
        }else{
            wrap.xs.bench=diff(last,frame({control:true,t:14}),142,139,96,72)
        }
    }
    return {checks,wrap}
}"""


def verify(page):
    world = page.evaluate(WALK, {'ferry': SPOTS})['ferry']
    print(world)
    assert world['paths'] == 49 and world['usable'] > 24000
    assert min(world['spots'],world['stand']) > 42
    stats = page.evaluate(FRAMES)
    print(stats)
    s = stats['checks']
    assert s['people'] > 500 and s['actor'] > 190
    assert min(s['moved'],s['arrived']) > 23500
    assert min(s['water'],s['mast']) > 90
    assert s['sky'] > 17000 and s['lamps'] > 2000 and s['pier'] > 3000
    assert s['repeat'] == s['still'] == 0
    ends = stats['wrap']
    assert set(ends) == {'xs','xh'}
    for seq in ends.values():
        assert min(seq['started'],seq['ending']) > 400
        assert seq['stop'] == seq['repeat'] == seq['trim'] == 0
    assert ends['xs']['bench'] > 370
    assert ends['xh']['reflection'] > 450
    assert ends['xh']['aboveWater'] == ends['xh']['finalWater'] == 0


def screenshots(page):
    OUT.mkdir(exist_ok=True,parents=True)
    frames = [
        ('moored',dict(hero='spawn')),('launch',dict(crossing=.15,t=3,flags={'sailed':True},hero='exit')),
        ('water',dict(crossing=.5,t=8,flags={'sailed':True},hero='pilot')),
        ('docking',dict(crossing=.81,t=13,flags={'sailed':True},hero='bow')),
        ('end',dict(crossing=1,t=16,flags={'sailed':True}))]
    if page.evaluate("()=>!!QCWorld.lastPier"):
        frames += [(f'{e}-{n}',dict(ending=e,t=n,year=2023)) for e in ['xs','xh'] for n in [0,6,11,14]]
    for name, options in frames:
        page.evaluate('env=>showFerry(env)',options)
        page.evaluate("()=>new Promise(q=>requestAnimationFrame(()=>requestAnimationFrame(()=>q(true))))")
        page.screenshot(path=OUT/f'ferry-{name}.png')


def main():
    assert (RIVER/'ferry.js').exists(), '尚无末班船画面'
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='msedge',headless=True)
        try:
            p=browser.new_context(offline=True,viewport={'width':960,'height':540}).new_page()
            errors=[]
            p.on('request',lambda r:errors.append(r.url))
            p.on('pageerror',lambda e:errors.append(str(e)))
            p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
            for module in ('walk','room','ink','pier','ferry'):
                p.evaluate('()=>{'+(RIVER/f'{module}.js').read_text(encoding='utf-8')+'\n}')
            verify(p)
            if '--debug' in sys.argv:
                screenshots(p)
            assert not errors,errors
        finally:
            browser.close()


if __name__=='__main__':
    main()
