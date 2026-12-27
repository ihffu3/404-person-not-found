"""python tests/school.py [--story]。用离线 Edge 检查两景和可选的正式入口键鼠游走。"""
from contextlib import contextmanager
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
RIVER = ROOT / "src" / "river"


@contextmanager
def studio():
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="msedge", headless=True)
        try:
            page = browser.new_context(offline=True, viewport={"width":1440, "height":810}).new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda e: errors.append(e.text) if e.type == "error" else None)
            page.on("request", lambda req: errors.append(req.url) if req.url.startswith("http") else None)
            for name in ("walk.js", "room.js", "school.js"):
                if (RIVER / name).exists():
                    page.evaluate((RIVER / name).read_text(encoding="utf-8"))
            assert page.evaluate("""() => ['classroom','arcade'].every(id=>{
                const a=QCWorld.scenery?.[id];
                return a?.layout && typeof a.paint==='function';
            })"""), "missing classroom or arcade layout/paint"
            page.evaluate("""()=>{
                document.body.style='margin:0';
                document.body.innerHTML='<canvas width="480" height="270" style="width:1440px;image-rendering:pixelated"></canvas>';
                window.c=document.querySelector('canvas').getContext('2d',{willReadFrequently:true});
                window.draw=(name,opt={},player=true)=>{
                    const {layout,paint}=QCWorld.scenery[name];
                    const [x,y]=layout.spawn;
                    const env={x,y,name,t:0,still:true,dir:'up',walking:false,
                        phase:name==='classroom'?'dusk':'night',flags:{},done:{},people:true,...opt};
                    c.clearRect(0,0,480,270); c.fillStyle='#101020';
                    paint(c,{...env,layer:'back'});
                    if(player) QCWorld.actor(c,env.x,env.y,{...env,look:'hero'});
                    paint(c,{...env,layer:'front'});
                    if(c.fillStyle!=='#101020'||c.globalAlpha!==1||!c.getTransform().isIdentity)
                        throw Error('canvas state leaked');
                };
            }""")
            yield page
            assert not errors, errors
        finally:
            browser.close()


CHECK = """name=>{
    const {layout:l,paint}=QCWorld.scenery[name], floor=QCWorld.floor(l);
    const eq=(v,msg)=>{if(!v)throw Error(name+' '+msg)};
    const school=name==='classroom';
    const seats=Array.from({length:14},(_,i)=>i===2?'lab':'pc'+(i+1));
    const keys=school?[...seats,'blb','book','wall','exit']:['arc','wbk','host','disk','window','exit'];
    for(const k of keys){
        eq(l.approach[k]&&l.spots[k],'missing '+k);
        const [x,y]=l.spots[k];
        eq(x>=0&&x<480&&y>=0&&y<270,'outside '+k);
    }
    if(school){
        const xy=seats.map(k=>l.spots[k]);
        for(let i=0;i<7;i++){
            const a=xy[i],b=xy[13-i];
            eq(a[0]===b[0] && b[1]-a[1]>=60,'back-to-back '+i);
            eq(i===0||a[0]>xy[i-1][0]+25,'seat order '+i);
            eq(l.approach[seats[i]][1]>a[1] && l.approach[seats[13-i]][1]<b[1],'desk facing '+i);
        }
    }
    const stops=[l.spawn,...keys.map(k=>l.approach[k])];
    eq(new Set(stops.map(String)).size===stops.length,'shared destination');
    let count=0;
    for(const a of stops)for(const b of stops){
        const path=floor.path(a,b);
        eq(path.length&&String(path.at(-1))===String(b),'unreachable '+a+' -> '+b);
        count++;
    }
    const [x0,y0,x1,y1]=l.walk;
    let free=0;
    for(const [lo,hi] of school?[[y0,101],[102,y1]]:[[y0,y1]]){
        c.clearRect(0,0,480,270);
        paint(c,{name,x:240,y:lo,still:true,flags:{},done:{},layer:'front'});
        const img=c.getImageData(0,0,480,270).data;
        for(let y=lo;y<=hi;y++)for(let x=x0;x<=x1;x++){
            if(l.blocks.some(([a,b,d,e])=>a<=x&&x<=d&&b<=y&&y<=e))continue;
            eq(img[4*((y-10)*480+x)+3]<220,'foreground covers player '+[x,y]);
            free++;
        }
    }
    const snapshot=(opt={})=>{draw(name,opt,false);return c.canvas.toDataURL()};
    const baseline=snapshot();
    eq(c.getImageData(0,0,480,270).data.every((v,i)=>i%4!==3||v===255),'transparent gaps');
    eq(baseline===snapshot({t:9}),'motion in still mode');
    const sample=(x,y,w=22,h=17)=>Array.from(c.getImageData(x,y,w,h).data).join();
    const regions=school?[[80,6,80,28],[318,6,80,28]]:[[163,51,58,36],[225,98,40,35]];
    for(const rect of regions){
        const frames=[0,.22,.55,1.1,2.6].map(t=>{
            draw(name,{still:false,t},false);return sample(...rect);
        });
        eq(new Set(frames).size>=3,'motion missing '+rect);
    }
    const zone=k=>sample(l.spots[k][0]-14,l.spots[k][1]-12,28,25);
    draw(name,{},false);
    const before=Object.fromEntries(keys.map(k=>[k,zone(k)]));
    if(school) eq(new Set(seats.map(k=>before[k])).size===14,'duplicate machines');
    for(const id of school?['lab','blb']:['arc','wbk']){
        draw(name,{done:{[id]:true}},false);
        for(const k of id==='lab'?seats:[id])eq(before[k]!==zone(k),'no change for '+k);
    }
    for(const k of school?['book','pc14','wall']:['host','disk','window']){
        draw(name,{flags:{[name+'_'+k]:true}},false);
        eq(before[k]!==zone(k),'inspection ignored '+k);
    }
    eq(baseline===snapshot(),'stale room cache');
    return {scene:name,destinations:keys.length,paths:count,free};
}"""


def tour(page, capture=None):
    """只开关调查面板，不替玩家提交接力答案。"""
    page.set_default_timeout(11000)
    page.goto((ROOT / "《404：此人不存在》.html").as_uri())
    page.locator('#river[data-scene=opening] [data-w=skip]').click()
    from river import photos
    photos(page)
    for control in ["#tray [data-act=start]", "#drawer [data-w=tools]",
                    "#tray [data-act=start]", "#drawer [data-w=places]", "[data-spot=d3]",
                    '[data-w="walk:classroom"]']:
        page.locator(control).first.click()

    def examine(key, keyboard=False):
        item = page.locator(f'[data-spot="{key}"]')
        if keyboard:
            item.press("Enter")
        else:
            item.click()
        page.wait_for_selector('#rvPanel:visible')
        assert page.evaluate("""key=>{
            const {name,x,y}=QCWorld.env(),goal=QCWorld.scenery[name].layout.approach[key];
            return Math.hypot(goal[0]-x,goal[1]-y)<10;
        }""", key), key

    def dismiss():
        page.keyboard.press("Escape")
        page.wait_for_selector("#rvPanel", state="hidden")

    examine("lab")
    page.locator('#rvPanel [data-w=seats]').click()
    assert page.locator("#rvSites [data-spot]").count()==18
    if capture:
        capture("classroom")
    for i in [2,1,4,5,6,7,8,9,10,11,12,13,14]:
        examine(f"pc{i}", i%2==0)
        assert page.locator(f'#rvPanel [data-w="seat:{i}"]').count(), i
        dismiss()
    for key in ["blb", "book", "wall"]:
        examine(key)
        dismiss()
    examine("exit", True)
    page.locator('#rvPanel [data-w="walk:arcade"]').click()
    page.wait_for_selector('[data-spot=arc]')
    if capture:
        capture("arcade")
    for i,key in enumerate(["arc","host","disk","window","wbk"]):
        examine(key, i%2==1)
        dismiss()
    page.locator('[data-spot=exit]').click()
    page.wait_for_selector('[data-spot=lab]')
    assert page.evaluate("QCWorld.env().name==='classroom'")
    print("Entrance, 14 stations, corridor and cafe mouse/keyboard inspection OK", flush=True)


if __name__ == "__main__":
    with studio() as page:
        for scene in ["classroom", "arcade"]:
            print(page.evaluate(CHECK, scene), flush=True)
        if "--story" in sys.argv:
            tour(page)
