"""旧楼主人、来信人和旧头像分开标记。"""
from play import Player,game,browser_pool
import sys


expected={
    "hutmap-4": "向晚",
    "capFoley-3": "水塔下",
    "nctClip": "向晚",
    "rodLetter-3": "小鱼干爸",
    "waniWash-4": "九号窗",
    "ponyRoom-2": "慢半手",
    "winCall-3": "雨檐",
    "movSteps-6": "花纸绳",
    "choPress-2": "半张谱",
    "arcKey-4": "空格帽",
    "arcRule-6": "图书角",
    "ndlFan-4": "风扇二档",
    "choStrip-7": "水塔下",
    "crnAsk": "小票背面",
    "mrbWood-1": "梧桐哨",
    "cbxCard-1": "话梅核",
    "trnFare-3": "一角五",
    "crnFair-7": "梧桐哨",
    "umbDrop-6": "伞骨头",
    "umbRound-9": "拄伞过街"
}


def markers(p):
    authors=p.evaluate("""ids=>{
        const temp=S.tasks;
        try{
            const t=S.tasks={};
            for(const k of 'ndl rhs nct mov mlk bth pkt vcr crn hct'.split(' '))t[k]={done:true};
            t.kps={kpsNib:{kept:true},kpsTag:{kept:true},kpsSill:{kept:true}};
            t.kal={got:3};
            return Object.fromEntries(ids.map(id=>[id,Q.echoInfo(id)?.name]));
        }finally{S.tasks=temp}
    }""",list(expected))
    wrong={k:(authors.get(k),n) for k,n in expected.items() if authors.get(k)!=n}
    assert not wrong,wrong


def awards(t):
    t.p.evaluate("""()=>{
      S.tasks.rhs={pick:[1,0,2],route:2,seen:[0,2,1],days:{0:'2023-08-17'},done:true,ready:true,opened:true,folded:true,count:3};
      S.tasks.kal={round:3,got:3,lens:{angle:4,pal:0,scale:0,seed:3},kept:{angle:4,pal:0,scale:0,seed:3}};
      Q.latestEcho();persist()
    }""")
    t.url('u.wind/me')


def album(t):
    p=t.p
    awards(t)
    for k,id,who in [('rhs','capFoley-3','水塔下'),('kal','umbDrop-6','伞骨头')]:
        t.cmd('denPut',k);t.cmd('denAlbum',k)
        image=p.locator('.den-album')
        assert who+'的回信' in image.inner_text(),image.inner_text()
        if k=='rhs':
            label=p.evaluate("Q.albumItems().find(m=>m.key==='rhs').face.label")
            assert label and label in p.inner_text('.den-info') and label in image.locator('figcaption span').inner_text()
            assert '旧头像' in image.locator('figcaption small').inner_text()
            assert ' 寄' not in image.locator('figcaption small').inner_text()
        t.link(id)
        line=p.locator('#r-'+id)
        assert who in line.inner_text()
        if k=='rhs':assert '水塔下　「灯还了' in line.inner_text()
        else:
            assert p.evaluate("R['umbDrop-6'].author==='拄伞过街'")
            assert '伞骨头 回 拄伞过街' in line.locator('.kal-note').inner_text()
        assert p.evaluate('paper.scrollWidth<=paper.clientWidth+1 && checkState(S)')
        t.cmd('back');t.route('den')


if __name__=='__main__':
    with browser_pool():
        for k in sys.argv[1:] or ('markers','desk','slim'):
            w,h=(390,844) if k=='slim' else (1366,768)
            with game(w,h,reduced_motion='reduce') as p:
                if k=='markers':markers(p)
                else:album(Player(p))
                print('OK',k,flush=True)
