"""python tests/paper.py。用离线 Edge 检查报亭、印刷间、编辑室和清晨演出。"""
from contextlib import contextmanager
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
RIVER = ROOT / "src" / "river"
PLACES = {
    "kiosk": ["ped", "bkf", "wed", "paper", "vendor", "typo", "exit"],
    "press": ["type", "set", "copies", "source", "master", "exit"],
    "editor": ["layout", "mail", "desk", "phone", "window", "exit"],
}


@contextmanager
def studio(scale=3):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="msedge", headless=True)
        try:
            page = browser.new_context(offline=True, viewport={"width":480*scale, "height":270*scale}).new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda e: errors.append(e.text) if e.type == "error" else None)
            page.on("request", lambda req: errors.append(req.url) if req.url.startswith("http") else None)
            for name in ("walk.js", "ink.js", "room.js", "paper.js"):
                if (RIVER / name).exists():
                    page.evaluate((RIVER / name).read_text(encoding="utf-8"))
            page.evaluate("""()=>{
                document.body.style='margin:0';
                document.body.innerHTML='<canvas width="480" height="270" style="width:100vw;image-rendering:pixelated"></canvas>';
                window.c=document.querySelector('canvas').getContext('2d',{willReadFrequently:true});
                window.draw=(name,opt={},player=true)=>{
                    const {layout,paint}=QCWorld.scenery[name];
                    const [x,y]=layout.spawn;
                    const env={x,y,name,t:0,still:true,dir:'up',walking:false,level:0,ending:'',chapter:0,
                        phase:{kiosk:'morning',press:'dusk',editor:'night'}[name],flags:{},done:{},tasks:{},people:true,...opt};
                    c.clearRect(0,0,480,270); c.fillStyle='#101020';
                    paint(c,{...env,layer:'back'});
                    if(player&&!env.finale) QCWorld.actor(c,env.x,env.y,{...env,look:'hero'});
                    paint(c,{...env,layer:'front'});
                    if(c.fillStyle!=='#101020'||c.globalAlpha!==1||!c.getTransform().isIdentity)
                        throw Error('canvas state leaked');
                };
            }""")
            yield page
            assert not errors, errors
        finally:
            browser.close()


CHECK = """([name,keys])=>{
    const eq=(ok,msg)=>{if(!ok)throw Error(name+': '+msg)};
    const scene=QCWorld.scenery?.[name];
    eq(scene?.layout&&typeof scene.paint==='function','missing scene');
    const {layout:l,paint}=scene, floor=QCWorld.floor(l);
    for(const k of keys)eq(l.approach[k]&&l.spots[k],'missing '+k);
    const stops=[l.spawn,...keys.map(k=>l.approach[k])];
    eq(new Set(stops.map(String)).size===stops.length,'shared destination');
    let paths=0;
    for(const a of stops)for(const b of stops){
        const path=floor.path(a,b);
        eq(path.length&&String(path.at(-1))===String(b),'unreachable '+a+' -> '+b);
        paths++;
    }
    const [x0,y0,x1,y1]=l.walk;
    c.clearRect(0,0,480,270);
    paint(c,{name,x:240,y:180,still:true,flags:{},done:{},tasks:{},layer:'front'});
    const img=c.getImageData(0,0,480,270).data;
    let free=0;
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
        if(l.blocks.some(([a,b,d,e])=>a<=x&&x<=d&&b<=y&&y<=e))continue;
        eq(img[4*((y-10)*480+x)+3]<220,'foreground covers player '+[x,y]);
        free++;
    }
    const snap=(opts={})=>{draw(name,opts,false);return c.canvas.toDataURL()};
    const region=k=>{
        const [x,y]=l.spots[k];return Array.from(c.getImageData(x-20,y-15,40,30).data).join();
    };
    const baseline=snap();
    eq(c.getImageData(0,0,480,270).data.every((v,i)=>i%4!==3||v===255),'transparent gaps');
    const start=Object.fromEntries(keys.map(k=>[k,region(k)]));
    eq(baseline===snap({t:5.1}),'motion in still mode');
    eq(new Set([0,.27,.59,1.4].map(t=>snap({still:false,t}))).size>=3,'motion missing');
    if(name==='kiosk'){
        for(const k of ['bkf','wed']){
            const flags={['kiosk_'+k]:true};
            draw(name,{flags},false);
            const visited=region(k);eq(start[k]!==visited,'no inspection '+k);
            const gifts=k==='wed'?[{gift:0},{gift:1},{gift:2}]:[{planted:[1]},{planted:[2]}];
            const views=gifts.map(task=>{
                draw(name,{flags,done:{[k]:true},tasks:{[k]:task}},false);
                return region(k);
            });
            eq(new Set([visited,...views]).size===1+gifts.length,'reply artwork missing '+k);
        }
        draw(name,{flags:{kiosk_ped:true}},false);
        const covers=new Set([start.ped,region('ped')]);
        for(const gift of [0,1]){
            draw(name,{done:{ped:true},tasks:{ped:{gift}}},false);
            covers.add(region('ped'))
        }
        eq(covers.size===4,'pedal bag, paper flower and scallion');
        const board={};
        for(const ending of ['cs','ch','xs','xh']){
            draw(name,{ending},false);board[ending]=region('paper');
            eq(board[ending]!==start.paper,'unchanged public notice '+ending);
        }
        for(const corrected of ['cs','ch'])for(const withdrawn of ['xs','xh'])
            eq(board[corrected]!==board[withdrawn],'wrong visible outcome');
        const finale=(t,still=false)=>snap({ending:'cs',finale:true,t,still});
        const steps=Array.from({length:13},(_,i)=>finale(i));
        eq(new Set(steps).size>=11,'stalled delivery');
        eq(steps[12]===finale(15.5)&&steps[12]===finale(0,true),'incorrect still ending');
        eq(steps[12]===finale(5.5,true),'still finale moved');
        finale(0);const noNotice=region('paper');finale(12);
        eq(noNotice!==region('paper'),'correction never posted');
    }else{
        const key=name==='press'?'set':'layout';
        draw(name,{level:3},false);eq(region(key)!==start[key],'proof not marked');
        draw(name,{level:2},false);eq(region(key)===start[key],'marked proof too early');
        if(name==='editor'){
            const mail={};
            for(const ending of ['cs','xs','ch','xh']){
                draw(name,{ending},false);mail[ending]=region('mail');
            }
            eq(mail.cs===mail.xs&&mail.ch===mail.xh&&mail.cs!==mail.ch,'wrong private letter status');
        }
    }
    eq(baseline===snap(),'stale scene cache');
    return {name,paths,free};
}"""


if __name__ == "__main__":
    with studio() as page:
        for scene, keys in PLACES.items():
            print(page.evaluate(CHECK, [scene, keys]), flush=True)
