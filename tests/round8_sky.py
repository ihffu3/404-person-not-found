"""竖屏保留玩家手画的猫脸、月牙和天台。换方向或换壁纸不借用旧画幅。"""
from play import Player, game

CAT = [1,2,10,11,5,6,8,9,1]


def pin(t):
    t.url('dv.qc/shtRoof')
    t.enter('shtPick',3)
    for n in CAT:
        t.enter('shtNum',n)
    t.enter('shtRun')
    t.enter('shtPin')
    t.cmd('hide',area='#main ')


def inspect(p):
    assert p.evaluate('S.hidden&&S.wall==="sht"&&S.tasks.sht.saved')==CAT
    state=p.evaluate("""()=>{
        const sky=$('sky'),style=getComputedStyle(sky),w=sky.width,h=sky.height;
        const b=sky.getBoundingClientRect(), tray=$('tray').getBoundingClientRect();
        const pixels=sky.getContext('2d').getImageData(0,0,w,h).data;
        const color=(x,y)=>{const offset=4*(y*w+x);return pixels[offset]*65536+pixels[offset+1]*256+pixels[offset+2]};
        const stars=[[50,58],[102,24],[163,58],[221,58],[273,14],[273,96],[163,105],[102,92]];
        const match=Array.from({length:h-108},(_,i)=>i).find(i=>stars.every(([x,y])=>color(x,y+i)===0xfffad6));
        const lit=color(239,h-32)===0xffef8b && color(244,h-32)===0xffef8b;
        return {w,h,bw:b.width,bh:b.height,fit:style.objectFit,match,lit,
            tray:tray.top,high:b.top,bottom:b.bottom,view:innerWidth,
            note:$('memo').getClientRects().length?$('memo').getBoundingClientRect().toJSON():null}
    }""")
    assert state['fit']!='cover' and state['bw']==state['view'],state
    assert state['bottom']<=state['tray']+1 and state['high']==0,state
    expected=max(172,round(340*state['bh']/state['bw']))
    assert state['w']==340 and abs(state['h']-expected)<=1,state
    assert state['lit'] and 'match' in state,state
    if state['bh']>state['bw']:
        center=(state['match']+58)/state['h']
        assert .23<center<.62,state
        if state['note'] and state['view']<=670:
            assert state['note']['top']>(state['match']+109)*state['bh']/state['h'],state
    print('full sky',state['view'],state['h'],state['match'])


def check():
    with game(390,844,has_touch=True,is_mobile=True,reduced_motion='reduce') as p:
        t=Player(p)
        pin(t)
        inspect(p)
        p.reload()
        inspect(p)
        for w,h in ((820,1180),(1180,820),(320,675),(844,390),(390,844)):
            p.set_viewport_size(dict(width=w,height=h))
            p.evaluate('()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true))))')
            inspect(p)
        t.cmd('hide',area='#tray ')
        t.enter('shtClearWall')
        assert p.evaluate("S.wall==='sky'&&!$('sky').hasAttribute('data-sht-wall')&&S.tasks.sht.saved")==CAT
        p.set_viewport_size(dict(width=844,height=390))
        assert p.evaluate("S.wall==='sky'&&getComputedStyle($('sky')).height===innerHeight+'px'")
        t.enter('shtPin')
        t.cmd('hide',area='#main ')
        inspect(p)


if __name__=='__main__':
    check()
