"""第三份报纸找圆碗。雨里和雨后都应露出碗沿、匙柄，送到后菜心泡进水里。"""
import sys
from play import game,Player,browser_pool
from exhibits import visit


def ride(t):
    t.cmd('shoot')
    visit(t,'pedRide')
    for _ in range(3):t.cmd('pedMove',1)
    t.enter('pedRing');t.enter('pedSeal')
    t.cmd('pedMove',-1);t.enter('pedRing')
    for _ in range(3):t.cmd('pedMove',1)
    assert t.p.evaluate('S.tasks.ped.given===2&&S.tasks.ped.pos===5')


def crop(p):
    return p.locator('canvas[data-ped]').first.evaluate("""c=>{
        const data=c.getContext('2d').getImageData(155,84,41,28).data;
        let rim=0,porcelain=0,spoon=0,red=0,leaf=0;
        for(let n=0;n<data.length;n+=4){
            const x=n/4%41,y=Math.floor(n/4/41),r=data[n],g=data[n+1],b=data[n+2];
            if(y>=11&&y<=22&&b>121&&b-r>62&&b-g>24)rim++;
            if(y>=12&&y<=23&&r>177&&g>184&&b>150)porcelain++;
            if(x>25&&y<12&&r>198&&g>=159&&g<=196&&b<110)spoon++;
            if(r>177&&r<237&&g<88&&b<102)red++;
            if(g>114&&g-r>36&&g-b>22)leaf++;
        }
        return [rim,porcelain,spoon,red,leaf]
    }""")


def check(p):
    t=Player(p);ride(t)
    for delivered in [False,True]:
        if delivered:t.enter('pedRing')
        p.reload()
        rim,white,spoon,hat,leaves=crop(p)
        print(rim,white,spoon,hat,leaves,flush=True)
        assert rim>=35 and white>=60 and spoon>=8 and hat==0
        assert (leaves>=18)==delivered
    t.enter('pedGift',0)
    assert p.evaluate('S.tasks.ped.given===3&&checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for size in sys.argv[1:] or ('wide','phone'):
            with game(*((1366,768) if size=='wide' else (390,844)),reduced_motion='reduce') as p:
                check(p)
                print(size,'OK')
