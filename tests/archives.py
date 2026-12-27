"""python -B tests/archives.py。用离线存档检查显影、取件凭证和十四秒回访。"""
from play import ROOT, game

SOURCE = ROOT / 'src' / 'river' / 'archives.js'

VERIFY = """() => {
    const W=QCWorld, names={darkroom:'bath clip lamp tin ding exit',archive:'case paper box wang tape exit'};
    const c=W.paperCanvas(), g=c.getContext('2d');
    const check=(ok,msg)=>{if(!ok)throw Error(msg)};
    const diff=(a,b,x=0,y=0,w=480,h=270)=>{
        let n=0;for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)n+=a[j*480+i]!==b[j*480+i];
        return n;
    };
    window.archiveFrame=(name,options={},actor=true)=>{
        const {layout,paint}=W.scenery[name],[x,y]=layout.spawn;
        const e={x,y,phase:name==='darkroom'?'night':'morning',dir:'up',t:2.3,flags:{},...options};
        g.clearRect(0,0,480,270);g.fillStyle='#543210';g.imageSmoothingEnabled=true;
        for(const layer of ['back','front']){
            paint(g,Object.freeze({...e,layer}));
            check(g.fillStyle==='#543210'&&g.imageSmoothingEnabled&&g.globalAlpha===1&&
                g.getTransform().isIdentity,name+' '+layer+' 画笔没有还原');
            if(layer==='back'&&actor&&!e.finale)W.actor(g,e.x,e.y,{...e,look:'hero'});
        }
        return c;
    };
    const frame=(name,opts={},actor=false)=>{
        archiveFrame(name,opts,actor);
        const im=new Uint32Array(g.getImageData(0,0,480,270).data.buffer);
        check(im.every(v=>v>>>24===255),name+' 有透明像素');
        return im;
    };
    const stats={};
    for(const name of Object.keys(names)){
        const {layout}=W.scenery[name],f=W.floor(layout),keys=names[name].split(' ').sort();
        for(const table of [layout.spots,layout.approach]){
            check(Object.keys(table).sort().join()===keys.join(),name+' 缺少交互点');
            for(const a of keys)for(const b of keys)if(a!==b)
                check(W.dist(table[a],table[b])>42,name+' '+a+' 离 '+b+' 太近');
        }
        let walk=0,routes=0,turns=0;
        for(let y=0;y<270;y++)for(let x=0;x<480;x++)walk+=f.clear([x,y]);
        const stops=[layout.spawn,...Object.values(layout.approach)];
        for(const a of stops)for(const b of stops)if(a!==b){
            const p=f.path(a,b);
            check(f.clear(a)&&p.length&&!W.dist(p.at(-1),b)&&
                p.every((v,i)=>f.straight(i?p[i-1]:a,v)),name+' 走不到 '+a+' → '+b);
            turns+=p.length>1;routes++;
        }
        check(walk>25000&&routes===42&&turns,name+' 可走区域 '+walk);
        const a=frame(name),b=frame(name,{t:5.2});
        const npc=diff(a,frame(name,{people:false}));
        check(npc>170,name+' 街坊 '+npc);
        const rects=name==='darkroom'?[[28,25,170,75],[146,146,164,61],[322,97,46,46]]:
            [[198,25,141,97],[195,112,47,44],[12,124,100,88]];
        const motion=rects.map(rect=>diff(a,b,...rect));
        check(Math.min(...motion)>8,name+' 动画 '+motion);
        for(const [id,[x,y]] of Object.entries(layout.approach)){
            const at={x,y,still:true};
            check(diff(frame(name,at),frame(name,at,true),x-12,y-32,24,32)>200,name+' '+id+' 人物被遮住');
        }
        check(!diff(frame(name,{still:true,t:0}),frame(name,{still:true,t:77})),name+' 低动态');
        check(!diff(a,frame(name)),name+' 重画时画面改变');
        stats[name]={walk,routes,turns,motion,npc};
    }
    const print=n=>frame('darkroom',{flags:{develop:n},still:true});
    const proof=[0,1,2,3].map(print);
    const steps=proof.slice(1).map((im,i)=>diff(proof[i],im,176,147,119,58));
    check(Math.min(...steps)>250,'相纸变化不足 '+steps);
    check(diff(proof[0],proof[3],36,31,164,72)>300,'两张相纸没有上晾架');
    for(const n of [-1,4,'2',true,null])check(!diff(proof[0],print(n)),'不应接受异常显影值 '+n);
    check(!diff(proof[0],print(0)),'重放改变初始显影');
    const ch={ending:'ch'}, before=frame('archive'),later=frame('archive',ch);
    const changed=[[15,30,104,110],[18,131,99,78],[243,141,101,72]].map(r=>diff(before,later,...r));
    check(Math.min(...changed)>120,'旧报、三号柜和凭证 '+changed);
    const end=(t,opts={})=>frame('archive',{...ch,finale:true,t,...opts});
    const door=diff(end(0),end(2.3),345,32,72,112);
    const dust=diff(end(6.1),end(7.2),36,81,99,76);
    const note=diff(end(10.7),end(14),138,16,211,108);
    check(door>700&&dust>80&&note>6000,'开门、掸灰、存取联 '+[door,dust,note]);
    const last=end(14);
    check(!diff(last,end(78))&&!diff(last,end(0,{still:true})), '低动态及末帧');
    check(!diff(end(0),end(-4)),'开场应钳制在第 0 秒');
    check(!diff(end(7.3),end(7.3,{x:0,y:0})), '独立演出受玩家位置影响');
    check(!diff(before,frame('archive')),'演出改变了普通回访');
    check(!diff(last,end(14)), '重演末帧不一致');
    return {...stats,steps,changed,door,dust,note};
}"""


def check(page):
    if not page.evaluate('!!window.QCWorld?.scenery?.archive'):
        page.evaluate(SOURCE.read_text(encoding='utf-8'))
    print(page.evaluate(VERIFY))


if __name__ == '__main__':
    assert SOURCE.is_file(), '缺少 src/river/archives.js'
    with game(1440, 810, story=True) as session:
        check(session)
