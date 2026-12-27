"""python -B tests/pier.py [--debug]  用离线 Edge 独立检查北栈美术和行走范围。"""
import sys

from play import ROOT, sync_playwright

SCENE = ROOT / 'src' / 'river' / 'pier.js'
OUT = ROOT / 'work' / 'pier'


def check_walk(p):
    layout = p.evaluate('QCWorld.pierLayout')
    left, top, right, bottom = layout['walk']
    assert 0 <= left < right < 480 and 0 <= top < bottom < 270
    stands = dict(bench=(189, 213), gate=(273, 180), boat=(249, 179),
                  window=(75, 200), stools=(319, 209), rail=(389, 178))
    for name, stand in stands.items():
        x, y = layout['spots'][name]
        assert abs(stand[0] - x) <= 20 and y <= stand[1], name
    # 先独立载入画面，再接入正式寻路，检查从每个落脚点出发的所有路线。
    walk = (ROOT / 'src' / 'river' / 'walk.js').read_text(encoding='utf-8')
    p.evaluate("() => {" + walk + "\n}")
    assert p.evaluate("""stands=>{
        const {pierLayout, floor}=QCWorld, f=floor(pierLayout)
        const points=[pierLayout.spawn,...Object.values(stands)]
        return points.every(start=>f.clear(start)&&points.every(end=>{
            const route=f.path(start,end)
            return route.length && route.at(-1).every((n,i)=>n===end[i]) &&
                route.every((pt,i)=>f.straight(i?route[i-1]:start,pt))
        }))
    }""", stands)


CHECK = """() => {
    const c = document.createElement('canvas')
    c.width = 480
    c.height = 270
    c.style.cssText = 'width:960px;height:540px;image-rendering:pixelated;display:block'
    document.body.style.margin = '0'
    document.body.append(c)
    const g = c.getContext('2d')
    const show = (env = {}) => {
        const options = {t:1.5, year:2023, phase:'dusk', level:0, side:'L',
                         boat:0, intro:false, people:true, still:false, ...env}
        g.clearRect(0, 0, 480, 270)
        g.fillStyle = '#123456'
        g.imageSmoothingEnabled = true
        for (const layer of ['back', 'front']) QCWorld.pierPaint(g, {...options, layer})
        if (g.fillStyle !== '#123456' || !g.imageSmoothingEnabled || g.globalAlpha !== 1)
            throw Error('渲染改动了外层画笔状态')
    }
    window.showPier = show
    const frame = env => {
        show(env)
        const rgba = g.getImageData(0, 0, 480, 270).data
        return new Uint32Array(rgba.buffer)
    }
    const diff = (a, b, x=0, y=0, w=480, h=270) => {
        let n = 0
        for(let j=y; j<y+h; j++) for(let i=j*480+x; i<j*480+x+w; i++) if(a[i]!==b[i]) n++
        return n
    }
    const past = {year:2008, level:6, side:''}
    const old = frame(past), now = frame(), none = frame({side:''})
    const right = frame({side:'R'})
    const gone = frame({...past, boat:1})
    const between = frame({...past, boat:0.42})
    // 同一帧前后 5 毫秒。若每帧重抽水纹位置，水面会明显闪烁。
    const jitter = Math.max(...Array.from({length:10}, (_,i)=>{
        const t=i*.37
        return diff(frame({t}),frame({t:t+.005}),155,104,240,30)
    }))
    const stages = Array.from({length:7}, (_, level)=>frame({level}))
    const count = (data,x,y,w,h,predicate) => {
        let n=0
        for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){
            const c = data[j*480+i]
            if(predicate(c&255, c>>>8&255, c>>>16&255)) n++
        }
        return n
    }
    const changes = [[166,85,135,48],[302,152,31,51],[39,120,68,44],[247,136,56,36],
                     [111,39,270,61],[324,148,30,54]].map((r,i)=>diff(stages[i], stages[i+1], ...r))
    const opening=t=>frame({...past,t,intro:true,boat:Math.min(1,Math.max(0,(t-4)/13))})
    const arrival=opening(0),berth=opening(3.8),boarding=opening(5.4),photo=opening(8.5),end=opening(17)
    const yellow=(data,x)=>count(data,x,138,59,57,(r,g,b)=>r>245&&g>181&&b<74)
    const younger=frame({year:2008,level:1})
    return {
        opaque: [old,now,...stages].every(a=>a.every(p=>(p>>>24)===255)),
        ticket: [diff(now,none,149,181,30,20), diff(right,none,199,181,30,20),
                 diff(now,none,199,181,30,20), diff(right,none,149,181,30,20)],
        changes,
        departed: diff(old,gone,166,85,135,49),
        traveled: diff(between,gone,310,79,100,54),
        noBoat: diff(now,frame({boat:1})),
        coat: diff(old,frame({...past,people:false}),324,148,30,54),
        empty: diff(now,frame({people:false}),324,148,30,54),
        passengers: diff(old,frame({...past,people:false}),172,84,116,13),
        notice: count(now,258,136,28,16,(r,g,b)=>r>220&&g>180&&b<183),
        sample: count(now,84,136,16,15,(r,g,b)=>r>185&&g<100&&b<105),
        waves: diff(now,frame({t:3.25}),155,104,240,40),
        jitter,
        arrival:diff(arrival,frame({...past,t:0}),150,84,148,42),
        closing:diff(berth,photo,56,126,45,32),
        waiting:diff(boarding,frame({...past,t:5.4,boat:1.4/13}),235,138,68,46),
        moving:[yellow(arrival,409),yellow(photo,306),yellow(end,235),yellow(end,409)],
        noticeByYear:diff(younger,stages[1],256,135,34,18),
        unchanged:diff(stages[1],frame({level:1})),
        introStill:diff(frame({...past,intro:true,still:true}),frame({...past,intro:true,still:true,t:13})),
        still: diff(frame({...past,still:true}),frame({...past,still:true,t:37})),
        phases: ['night','morning'].map(phase=>diff(now,frame({phase}))),
        stable: diff(old,frame(past))
    }
}"""


def check_frames(p):
    metrics = p.evaluate(CHECK)
    print(metrics)
    assert metrics['opaque'] and metrics['stable'] == metrics['still'] == 0
    left, right, ghost_r, ghost_l = metrics['ticket']
    assert min(left, right) > 45 and ghost_r == ghost_l == 0
    assert min(metrics['changes']) > 65, metrics['changes']
    assert min(metrics['departed'], metrics['traveled']) > 800 and metrics['noBoat'] == 0
    assert metrics['coat'] > 220 and metrics['empty'] == 0
    assert metrics['passengers'] > 70 and metrics['notice'] > 100 and metrics['sample'] > 20
    assert metrics['waves'] > 200 and min(metrics['phases']) > 60000
    assert metrics['jitter'] < 180
    assert metrics['arrival'] > 2500 and metrics['closing'] > 180 and metrics['waiting'] > 340
    assert min(metrics['moving'][:3]) > 48 and metrics['moving'][3] < 10
    assert metrics['noticeByYear'] > 100 and metrics['unchanged'] == metrics['introStill'] == 0


def main():
    assert SCENE.is_file(), '缺少 src/river/pier.js'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='msedge', headless=True)
        try:
            ctx = browser.new_context(viewport={'width':960, 'height':540}, offline=True)
            p = ctx.new_page()
            errors = []
            p.on('pageerror', lambda err: errors.append(str(err)))
            p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
            p.on('request', lambda r: errors.append(r.url))
            p.evaluate("() => {" + SCENE.read_text(encoding='utf-8') + "\n}")
            check_walk(p)
            check_frames(p)
            if '--debug' in sys.argv:
                OUT.mkdir(parents=True, exist_ok=True)
                past = dict(year=2008, level=6, side='')
                for name, env in [('old', past), ('now', dict(t=8, boat=1)),
                                  ('castoff', dict(**past, t=3.25, boat=.42)),
                                  ('night', dict(phase='night', side='R')),
                                  ('morning', dict(phase='morning', level=6, still=True))]:
                    p.evaluate('env=>showPier(env)', env)
                    p.screenshot(path=OUT / (name + '.png'))
                for index, t in enumerate([0,3.8,5.4,8.5,17]):
                    env = dict(**past, t=t, intro=True, boat=max(0,min(1,(t-4)/13)))
                    p.evaluate('env=>showPier(env)', env)
                    p.screenshot(path=OUT / f'opening-{index}.png')
                p.evaluate('()=>showPier({year:2008,level:1,side:""})')
                p.screenshot(path=OUT / 'restoration.png')
            assert not errors, errors
        finally:
            browser.close()


if __name__ == '__main__':
    main()
