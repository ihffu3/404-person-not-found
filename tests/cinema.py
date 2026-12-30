"""python -B tests/cinema.py。离线检查西巷外景、剪辑台和从旧帖带回来的物件。"""
from play import ROOT, game

SOURCE = ROOT / 'src' / 'river' / 'cinema.js'

VERIFY = """() => {
    const W=QCWorld,canvas=W.paperCanvas(),g=canvas.getContext('2d');
    const names={screen:'oac mth cnd screen vendor exit',booth:'cap rhs lkr elp reel projectionist window exit'};
    const zones={screen:{oac:[116,34,234,106],mth:[9,38,112,100],cnd:[341,142,126,75]},
                 booth:{elp:[330,164,130,71],cap:[209,75,105,70],rhs:[17,145,156,70],lkr:[14,36,106,115]}};
    const moving={
        screen:[[118,38,218,89],[14,136,100,75],[352,140,104,65]],
        booth:[[212,82,90,49],[315,60,78,72],[28,144,130,58]]
    };
    const examples={
        oac:{saved:{frame:47,side:0}},mth:{gift:{x:175,y:85,lit:true,hand:false,tone:2,pose:1,size:2}},
        cnd:{print:Array.from({length:32},(_,i)=>i<15?0:24)},
        cap:{sig:{source:'front',start:8,end:12,reverse:true,caption:1}},
        rhs:{seen:[1,2]},lkr:{saved:[7]},elp:{last:1}
    };
    const eq=(v,msg)=>{if(!v)throw Error(msg)};
    const diff=(a,b,x=0,y=0,w=480,h=270)=>{
        let n=0;for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(a[j*480+i]!==b[j*480+i])n++;
        return n;
    };
    function paths(name,layout){
        const f=W.floor(layout),keys=names[name].split(' ').sort();
        for(const what of ['spots','approach']){
            const table=layout[what];
            eq(Object.keys(table).sort().join()===keys.join(),name+' '+what);
            for(const a of keys)for(const b of keys)if(a!==b)
                eq(W.dist(table[a],table[b])>42,name+' '+a+' <-> '+b);
        }
        const stops=[layout.spawn,...Object.values(layout.approach)];
        let area=0,turns=0,routes=0;
        for(const a of stops)for(const b of stops){
            if(a===b)continue;
            const trail=f.path(a,b);
            eq(f.clear(a)&&trail.length&&!W.dist(trail.at(-1),b)&&
                trail.every((p,i)=>f.straight(i?trail[i-1]:a,p)),name+' '+a+' '+b);
            turns+=trail.length>1; routes++;
        }
        for(let j=0;j<270;j++)for(let i=0;i<480;i++)area+=f.clear([i,j]);
        eq(routes===(name==='booth'?72:42)&&area>25000&&turns,name+' 走道 '+area);
        return {area,turns,routes};
    }
    window.cinemaFrame=(name,opts={},main=true)=>{
        const {layout,paint}=W.scenery[name],[x,y]=layout.spawn;
        const e={x,y,t:2.2,phase:name==='screen'?'night':'dusk',dir:'up',done:{},flags:{},tasks:{},people:true,...opts};
        g.clearRect(0,0,480,270);g.fillStyle='#543210';g.imageSmoothingEnabled=true;
        for(const layer of ['back','front']){
            paint(g,{...e,layer});
            eq(g.fillStyle==='#543210'&&g.imageSmoothingEnabled&&g.globalAlpha===1&&
               g.getTransform().isIdentity,name+' '+layer+' leaked canvas state');
            if(layer==='back'&&main)W.actor(g,e.x,e.y,{...e,look:'hero'});
        }
        return canvas;
    };
    return Object.keys(names).map(name=>{
        const {layout}=W.scenery[name], floor=paths(name,layout);
        const frame=(opts,hero=false)=>{
            cinemaFrame(name,opts,hero);
            return new Uint32Array(g.getImageData(0,0,480,270).data.buffer);
        };
        const done=Object.fromEntries(Object.keys(zones[name]).map(k=>[k,true]));
        const a=frame(), b=frame({t:4.7}), saved=frame({done,still:true});
        eq([a,saved].every(im=>im.every(v=>v>>>24===255)),name+' 透明像素');
        eq(!diff(saved,frame({done,still:true,t:43})),name+' 低动态模式');
        eq(!diff(a,frame({tasks:examples})),name+' 未完成样片提前上架');
        const people=diff(a,frame({people:false}));
        eq(people>130,name+' 街坊 '+people);
        const progress={},variants={};
        for(const [key,area] of Object.entries(zones[name])){
            progress[key]=diff(a,frame({done:{[key]:true}}),...area);
            variants[key]=diff(saved,frame({done,still:true,tasks:{[key]:examples[key]}}),...area);
            eq(progress[key]>120,key+' 回访状态 '+progress[key]);
            eq(variants[key]>18,key+' 个性化状态 '+variants[key]);
        }
        const motion=moving[name].map(r=>diff(a,b,...r));
        eq(Math.min(...motion)>15,name+' 动画 '+motion);
        const revisit=tasks=>frame({done,still:true,tasks});
        if(name==='booth'){
            const one=revisit({lkr:{saved:[7]}}),two=revisit({lkr:{issued:[12]}});
            eq(diff(two,one,...zones.booth.lkr)>250,'两把折扇无法分别认领');
            eq(!diff(one,revisit({lkr:{issued:[7]}})),'再次验扇改变旧窗');
            eq(!diff(saved,revisit({lkr:{issued:[12],saved:[7]}})),'没有合并两次验扇');
            eq(diff(revisit({elp:{last:0}}),revisit({elp:{last:1}}),...zones.booth.elp)>240,'接伞人不同，戏台摆件也应跟着移动');
            const line=revisit({rhs:{seen:[2,1]}}),wheel=revisit({rhs:{seen:[1,2]}});
            eq(diff(line,wheel,...zones.booth.rhs)>100,'远景没有采用最近一场');
            const cut={...examples.cap.sig,source:'side'};
            const normal=revisit({cap:{sig:cut}});
            eq(diff(normal,revisit({cap:{sig:{...cut,reverse:false}}}),...zones.booth.cap)>10,
               '放映方向丢失');
            eq(!diff(saved,revisit({cap:{sig:{source:'front',start:8,end:8}},lkr:{saved:'7'},rhs:{seen:[]}})),
                '旧档里的空片段没有退回默认样片');
        }else{
            const ticket=revisit({oac:{saved:{frame:96,side:0}}});
            eq(diff(ticket,saved,...zones.screen.oac)>1000,'没有保留银幕正反面');
            eq(!diff(saved,revisit({cnd:{print:[2,3]}})),'未识别残缺的推车记录');
        }
        for(const [key,[x,y]] of Object.entries(layout.approach)){
            const at={x,y,still:true};
            eq(diff(frame(at),frame(at,true),x-12,y-32,24,32)>200,name+' '+key+' 角色被挡住');
        }
        eq(!diff(a,frame()),name+' 重绘不一致');
        return {name,floor,motion,progress,variants,people};
    });
}"""


def check(page):
    if not page.evaluate('!!window.QCWorld?.scenery?.screen'):
        page.evaluate(SOURCE.read_text(encoding='utf-8'))
    for stats in page.evaluate(VERIFY):
        print(stats)


if __name__ == '__main__':
    assert SOURCE.is_file(), '缺少 src/river/cinema.js'
    with game(1440, 810, story=True) as session:
        check(session)
