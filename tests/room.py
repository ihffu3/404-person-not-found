"""python tests/room.py [--debug] [--story]。离线检查阁楼、四向人物及可选正式入口。"""
from collections import deque
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src" / "river" / "room.js"
OUT = ROOT / "work" / "room"


def reachable(layout):
    x0, y0, x1, y1 = layout["walk"]
    blocks = layout["blocks"]

    def free(x, y):
        return (x0 <= x <= x1 and y0 <= y <= y1 and
                not any(a <= x <= c and b <= y <= d for a, b, c, d in blocks))

    spawn = tuple(layout["spawn"])
    assert free(*spawn)
    queue = deque([spawn])
    seen = {spawn}
    while queue:
        x, y = queue.popleft()
        for pos in ((x-1, y), (x+1, y), (x, y-1), (x, y+1)):
            if pos not in seen and free(*pos):
                seen.add(pos)
                queue.append(pos)
    keys = {"pc", "window", "board", "shelf", "drawer", "radio", "door", "lamp", "cat"}
    assert keys == layout["spots"].keys() == layout["approach"].keys()
    for key, (x, y) in layout["spots"].items():
        assert 0 <= x < 480 and 0 <= y < 270
        assert tuple(layout["approach"][key]) in seen, key
    print(len(seen), "reachable pixels,", len(keys), "destinations")


SCENE = """() => {
    const {roomPaint, roomLayout, actor} = window.QCWorld;
    const canvas = document.querySelector('canvas'), c = canvas.getContext('2d', {willReadFrequently:true});
    const eq = (ok, name) => {if(!ok) throw Error(name)};
    const defaults = {phase:'dusk', still:true, level:0, side:'', wall:'sky', t:0,
                      pet:false, prints:[], mail:false, lamp:true};
    window.draw = (opts={}, player=false) => {
        const env = {...defaults,...opts};
        c.clearRect(0,0,480,270);
        c.fillStyle = '#112233';
        roomPaint(c,{...env,layer:'back'});
        if(player) actor(c,...roomLayout.spawn,{...env,look:'hero',dir:'down'});
        roomPaint(c,{...env,layer:'front'});
        eq(c.fillStyle==='#112233' && c.globalAlpha===1 && c.getTransform().isIdentity, 'context leak');
        return canvas.toDataURL();
    };
    const start=draw();
    eq(c.getImageData(0,0,480,270).data.every((v,i)=> i%4!==3 || v===255), 'transparent holes');
    eq(start===draw({t:4.25}), 'still frame moved');
    eq(draw({still:false,t:.15})!==draw({still:false,t:1.53}), 'no animation');
    for(const [name,x,y,w,h] of [['river',134,82,41,15],['steam',260,105,8,11],
                              ['cat',53,209,37,23],['pet',148,99,24,12]]){
        const changes=[0,.34,.69,1.32,2.51].map(t=>{
            draw({still:false,phase:'night',pet:true,t});
            return Array.from(c.getImageData(x,y,w,h).data).join();
        });
        eq(new Set(changes).size>=3, 'no movement '+name);
    }
    for(const opts of [{lamp:false},{mail:true},{level:6},{pet:true},{side:'L'},{prints:['mug']}]){
        eq(draw(opts)!==start, JSON.stringify(opts));
    }
    eq(draw({side:'L'})!==draw({side:'R'}), 'choice');
    eq(new Set(['sky','mint','lilac','rose','old'].map(wall=>draw({wall}))).size===5,'wallpaper');
    eq(new Set(['dusk','morning','night'].map(phase=>draw({phase}))).size===3,'time of day');
    eq(start===draw(), 'redraw after state changes');
    c.clearRect(0,0,480,270);
    roomPaint(c,{...defaults,layer:'front'});
    const front=c.getImageData(0,0,480,270).data;
    const [x0,y0,x1,y1]=roomLayout.walk;
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
        if(roomLayout.blocks.some(([l,t,r,b])=>l<=x&&x<=r&&t<=y&&y<=b)) continue;
        eq(front[4*((y-10)*480+x)+3]<220, 'foreground hides player '+x+','+y);
    }
    const prizes=('cnd jog cht rbl mdm sbt dlx lft nph dkp nbg cmb srf flr glw drf ped rfl wnd elp ses skf jzi jug kal egr pul bkp rly wve nws wbk grt rsk crn '+
        'pxd dpl inkb wed ocm frq fly cln sod ime sht dyr blb lio wth hct lex lkr trn pgr brf btl stl '+
        'rod plum abc ndl ltn pony kpsTag mrb lab kpsNib arc typ fin sgn wani clk nct spn cho oac mth '+
        'cap rhs paw mov kpsSill win sew race cnr reu bkf umb impr pen bus pcd mlk ktf bth tgm pkt slv '+
        'cbx juk vcr tos vot').split(' ');
    const cards=new Map();
    for(let i=0;i<prizes.length;i+=5){
        const prints=prizes.slice(i,i+5);
        draw({prints,lamp:false});
        prints.forEach((key,j)=>{
            const face=Array.from(c.getImageData(318+15*j,101,9,8).data).join();
            eq(!cards.has(face),'same mementos '+cards.get(face)+' '+key);
            cards.set(face,key);
        });
    }

    const looks=['hero','coat','aunt','student','worker','vendor','kid'];
    const dirs=['down','right','up','left'];
    const pic=opts=>{
        c.clearRect(0,0,480,270);
        actor(c,24,38,opts);
        const im=c.getImageData(0,0,48,46).data;
        const rows=new Set();
        for(let i=3;i<im.length;i+=4) if(im[i]>0) rows.add(Math.floor(i/(4*48)));
        eq(rows.size>=22 && rows.size<=34 && Math.max(...rows)<=41, 'height '+JSON.stringify(opts));
        const foot=im.subarray(37*48*4,38*48*4);
        eq(foot.some((v,i)=>i%4===3 && v===255),'no planted foot '+JSON.stringify(opts));
        return canvas.toDataURL();
    };
    const unique = new Set();
    for(const look of looks) for(const dir of dirs){
        const opts={look,dir,walking:true,phase:'night'};
        const frames=Array.from({length:10},(_,i)=>pic({...opts,t:i*.078}));
        eq(new Set(frames).size>=4, 'walk '+look+' '+dir);
        const still=pic({...opts,still:true,t:.16});
        eq(still===pic({...opts,still:true,t:.52}), 'still '+look+' '+dir);
        unique.add(still);
    }
    eq(unique.size===28, 'duplicate characters or directions');
    window.atlas=()=>{
        c.fillStyle='#595273'; c.fillRect(0,0,480,270);
        looks.forEach((look,i)=>dirs.forEach((dir,j)=>{
            for(let k=0;k<4;k++) actor(c,14+119*j+k*29,36+i*38,
                {look,dir,t:k/6,walking:k>0,phase:'dusk'});
        }));
    };
    window.motion=()=>{
        const strip=document.createElement('canvas');
        strip.width=480; strip.height=270;
        const view=strip.getContext('2d');
        for(let i=0;i<8;i++){
            const t=i/12, x=60*i;
            draw({t,phase:'night',pet:true,still:false});
            actor(c,210,201,{look:'hero',dir:'right',t,walking:true});
            view.drawImage(canvas,180,161,60,48,x,0,60,48);
            view.drawImage(canvas,41,194,60,48,x,48,60,48);
            view.drawImage(canvas,124,70,60,48,x,96,60,48);
            view.drawImage(canvas,239,83,60,48,x,144,60,48);
            for(let j=0;j<2;j++){
                actor(view,x+15,228+36*j,{look:'hero',dir:j?'up':'down',t,walking:true});
                actor(view,x+45,228+36*j,{look:'aunt',dir:j?'right':'left',t,walking:true});
            }
        }
        c.fillStyle='#594765'; c.fillRect(0,0,480,270);
        c.drawImage(strip,0,0);
    };
}"""


def check(page):
    page.evaluate("""() => {
        document.body.style='margin:0';
        document.body.innerHTML='<canvas width="480" height="270" style="width:1440px;image-rendering:pixelated"></canvas>';
    }""")
    if SOURCE.exists():
        page.evaluate(SOURCE.read_text(encoding="utf-8"))
    assert page.evaluate("""() => ['roomPaint', 'actor'].every(k=>typeof window.QCWorld?.[k]==='function')
        && !!window.QCWorld?.roomLayout"""), "Missing roomPaint, actor or roomLayout"
    reachable(page.evaluate("window.QCWorld.roomLayout"))
    page.evaluate(SCENE)
    if "--debug" in sys.argv:
        OUT.mkdir(exist_ok=True, parents=True)
        for i, phase in enumerate(["dusk", "night", "morning"]):
            opts = dict(phase=phase, t=.2+i, still=i==0, level=i*3, mail=i!=2,
                        lamp=i!=2, side=["","L","R"][i], wall=["sky","lilac","mint"][i],
                        prints=["stl","rod","plum","glw","rbl"] if i else [], pet=i>0)
            page.evaluate("opts=>{draw(opts,true)}", opts)
            page.screenshot(path=OUT / f"{phase}.png")
        page.evaluate("atlas()")
        page.screenshot(path=OUT / "actors.png")
        page.evaluate("motion()")
        page.screenshot(path=OUT / "motion.png")
    print("Three phases, five wallpapers, 106 mementos, foreground, 28 character directions and still mode OK")


def story(page):
    page.set_default_timeout(12000)
    page.goto((ROOT / "《404：此人不存在》.html").as_uri())
    for key in ["[data-w=skip]", "[data-spot=bench]", "[data-w=shutter]", "#rvPanel [data-w=nextDay]",
                "[data-spot=pc]", "[data-w=link]", "#tray [data-act=start]", "#drawer [data-w=tools]", "#rvHome"]:
        page.locator(key).first.click()
    page.wait_for_selector("[data-spot=window]")
    assert page.evaluate("""() => {
        const {floor,roomLayout:l,env}=QCWorld;
        const f=floor(l);
        return env().name==='room' && Object.values(l.approach).every(to=>
            Object.values(l.approach).every(from=>{
                const path=f.path(from,to);
                return path.length && path.at(-1)[0]===to[0] && path.at(-1)[1]===to[1];
            }));
    }"""), "engine path did not end at furniture"
    page.locator("[data-spot=cat]").first.click()
    page.wait_for_selector("#rvPanel [data-w=stroke]")
    assert page.evaluate("""() => {
        const {x,y,dir}=QCWorld.env(), [a,b]=QCWorld.roomLayout.approach.cat;
        return Math.hypot(a-x,b-y)<10 && dir==='down';
    }"""), "did not face the cat from the bed edge"
    page.locator("#rvPanel [data-w=stroke]").click()
    page.wait_for_function("QCWorld.env().flags.purring===true")
    initial = page.evaluate("QCWorld.env().lamp")
    page.locator("[data-spot=lamp]").first.click()
    page.wait_for_function("start => QCWorld.env().lamp!==start", arg=initial)
    page.locator("[data-spot=lamp]").first.click()
    page.wait_for_function("start => QCWorld.env().lamp===start", arg=initial)
    page.locator("[data-spot=shelf]").first.click()
    page.locator('[data-w="paper:mint"]').click()
    assert page.evaluate("QCWorld.env().wall==='mint'")
    page.locator('#rvPanel [data-w=resume]').first.click()
    if "--debug" in sys.argv:
        for width, height in [(1366, 768), (1920, 1080), (390, 844)]:
            page.set_viewport_size({"width":width, "height":height})
            page.wait_for_timeout(180)
            page.screenshot(path=OUT / f"story-{width}.png")
    print("Story, desktop round trip, all 81 paths, cat, lamp and shelf OK")


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="msedge", headless=True)
        context = browser.new_context(viewport={"width":1440,"height":810}, offline=True)
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda e: errors.append(e.text) if e.type=="error" else None)
        page.on("request", lambda r: errors.append(r.url) if r.url.startswith("http") else None)
        check(page)
        if "--story" in sys.argv:
            story(page)
        assert not errors, errors
        browser.close()
