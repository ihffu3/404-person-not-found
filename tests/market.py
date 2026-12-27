"""python -B tests/market.py  用临时离线 Edge 检查南门夜市、庙会街。"""
from play import ROOT, game

SOURCE = ROOT / 'src' / 'river' / 'market.js'

CHECK = """() => {
    const canvas=document.createElement('canvas');
    canvas.width=480;canvas.height=270;
    const c=canvas.getContext('2d',{willReadFrequently:true});
    const assert=(v,n)=>{if(!v)throw Error(n)};
    const names={market:'ndl mrb wash sew guest exit',fair:'ltn tos lio toy sugar exit'};
    const awards={
        market:{ndl:[306,104,118,111],sew:[18,150,141,68],mrb:[98,91,85,63],stl:[287,102,186,113]},
        fair:{ltn:[20,57,120,90],tos:[23,142,150,80],lio:[144,58,138,97]}
    };
    const motion={
        market:[[10,72,104,66],[295,70,177,66],[310,149,127,62]],
        fair:[[40,83,79,58],[156,87,112,64],[338,138,132,72]]
    };
    const example={
        sew:{history:[{p:2,m:'0000201112133110111200002'}]},
        ndl:{cards:[{rim:2,flower:2,base:[2,0,1],top:[0,1,2]}]},
        mrb:{band:{style:2}},tos:{bag:5,won:[1,5]},
        ltn:{saved:{tone:1,pages:[0,3,4],front:1}},lio:{coat:2}
    };
    const count=(a,b,x=0,y=0,w=480,h=270)=>{
        let d=0;
        for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(a[j*480+i]!==b[j*480+i])d++;
        return d;
    };
    function walk(name,layout){
        const f=QCWorld.floor(layout),namesHere=names[name].split(' ');
        for(const role of ['spots','approach']){
            assert(Object.keys(layout[role]).sort().join()===[...namesHere].sort().join(),name+' '+role);
            for(const a of namesHere) for(const b of namesHere) if(a!==b)
                assert(QCWorld.dist(layout[role][a],layout[role][b])>42,name+' '+role+' '+a+'/'+b);
        }
        let routes=0,turns=0,pixels=0;
        const positions=[layout.spawn,...Object.values(layout.approach)];
        for(const a of positions)for(const b of positions){
            if(a===b)continue;
            const path=f.path(a,b);
            assert(f.clear(a)&&path.length&&QCWorld.dist(path.at(-1),b)===0&&
                path.every((p,i)=>f.straight(i?path[i-1]:a,p)),name+' '+a+' 到 '+b);
            turns+=path.length>1?1:0;routes++;
        }
        for(let y=0;y<270;y++)for(let x=0;x<480;x++)if(f.clear([x,y]))pixels++;
        assert(routes===42&&turns>0&&pixels>25000,name+' 可走范围 '+pixels);
        return {routes,turns,pixels};
    }
    window.marketFrame=(name,options={},player=true)=>{
        const s=QCWorld.scenery[name], [x,y]=s.layout.spawn;
        const o={t:1.5,still:false,done:{},flags:{},tasks:{},x,y,people:true,dir:'up',
            phase:name==='market'?'dusk':'night',...options};
        c.clearRect(0,0,480,270);c.fillStyle='#abcdef';c.imageSmoothingEnabled=true;
        for(const layer of ['back','front']){
            s.paint(c,{...o,layer});
            assert(c.fillStyle==='#abcdef'&&c.globalAlpha===1&&c.getTransform().isIdentity&&
                c.imageSmoothingEnabled,name+' 画布状态改变');
            if(layer==='back'&&player)QCWorld.actor(c,o.x,o.y,{...o,look:'hero'});
        }
        return canvas;
    };
    return Object.keys(names).map(name=>{
        const s=QCWorld.scenery[name], paths=walk(name,s.layout);
        const capture=options=>{
            marketFrame(name,options,false);
            return new Uint32Array(c.getImageData(0,0,480,270).data.buffer);
        };
        const done=Object.fromEntries(Object.keys(awards[name]).map(k=>[k,true]));
        const base=capture(),saved=capture({done,still:true}),moving=capture({t:3.41});
        assert([base,saved].every(v=>v.every(x=>(x>>>24)===255)),name+' 有透明洞');
        assert(!count(saved,capture({done,still:true,t:22.75})),name+' 静态画面发生变化');
        assert(count(base,capture({people:false}))>160,name+' 缺少街坊');
        const changes={};
        for(const [id,area] of Object.entries(awards[name])){
            const a=capture({done:{[id]:true}});
            changes[id]=count(base,a,...area);
            assert(changes[id]>90,name+' '+id+' 的回访物件没画出来 '+changes[id]);
        }
        const styles={};
        for(const [id,task] of Object.entries(example)){
            if(!done[id])continue;
            const a=capture({done,still:true,tasks:{[id]:task}});
            styles[id]=count(a,saved,...awards[name][id]);
            assert(styles[id]>18,name+' '+id+' 存档款式没生效 '+styles[id]);
        }
        assert(!count(base,capture({tasks:example})),name+' 未完成的试样提前上街');
        const partial={tasks:{sew:{history:[{p:22,m:''}]},ndl:{cards:[{}]},mrb:{},
            lio:{coat:-3},ltn:{saved:{tone:40,pages:[]}},tos:{bag:99}},still:true,done};
        assert(!count(saved,capture(partial)),name+' 缺少款式时没有恢复默认');
        const movements=motion[name].map(area=>count(base,moving,...area));
        assert(Math.min(...movements)>12,name+' 动态区域 '+movements);
        assert(!count(base,capture()),name+' 切换状态后无法恢复');
        return {name,paths,changes,styles,movements};
    });
}"""


def check(page):
    if not page.evaluate('!!window.QCWorld?.scenery?.market'):
        page.evaluate(SOURCE.read_text(encoding='utf-8'))
    for stats in page.evaluate(CHECK):
        print(stats)


if __name__ == '__main__':
    assert SOURCE.is_file(), '缺少 src/river/market.js'
    with game(1440, 810, story=True) as p:
        check(p)
