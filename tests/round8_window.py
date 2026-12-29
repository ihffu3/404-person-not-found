"""三块五摊开的旧报与读者版要能同时读完。回访之前的结局仍放当晚那张纸。"""
import sys
from play import Player,game,browser_pool
from reels import remember,book
from refit_ending import identity
from dawn_glass import release,visit,VIEW

BODY='原启事寻找的是拍摄者。本报原图注所称“疑似失踪”缺乏依据，现撤回图注，向当事人致歉。'
TRACE="""()=>{
    const draw=CanvasRenderingContext2D.prototype.fillText;
    window.glassLines=[];
    CanvasRenderingContext2D.prototype.fillText=function(s,x,y,...rest){
        if(this.canvas.id==='rvCopy'||this.canvas.closest('.kgLook')){
            const w=this.measureText(s).width;
            if(s==='栖 川 晚 报')glassLines.length=0;
            glassLines.push([s,x-w/2,x+w/2,y,Number(this.font.match(/([0-9]+)px/)[1])]);
        }
        return draw.call(this,s,x,y,...rest)
    }
}"""


def check_paper(p):
    lines=p.evaluate('glassLines')
    words=[s[0] for s in lines]
    start=words.index('勘 误')
    end=words.index('B4-0816-07')
    assert ''.join(words[start+1:end])==BODY, words
    rows=lines[start:end+1]
    for a,b in zip(rows,rows[1:]):
        clearance=b[3]-a[3]-(a[4]+b[4])/2
        assert clearance>=3,(a,b,clearance)
    assert all(s[2]-s[1]<=149 for s in rows)
    title=lines[-7:]
    assert ''.join(s[0] for s in title)=='找黄雨衣的姑娘'
    assert min(s[1] for s in rows)-max(s[2] for s in title)>9, (rows,title)
    assert title[0][4]>=15


def replay(t):
    book(t)
    before=identity(t.p)
    t.key('[data-w="archiveFilm:cs"]','Enter')
    for _ in range(2):
        t.key('#rvCopyNext','Space')
    assert '3 / 3' in t.p.inner_text('#rvCopyMark')
    return before


def check(kind):
    with game(1200,880,reduced_motion='reduce') as p:
        p.set_default_timeout(7000)
        p.evaluate(TRACE)
        if kind=='import':
            t=Player(p)
            remember(t,['cs'])
        else:
            t=release(p,'cs')
            if kind=='withdraw':
                book(t)
                t.enter('before')
                t.enter('beforeOK')
                p.reload()
                t.enter('public','x')
                t.enter('envelope','h')
                t.enter('preview')
                t.enter('seal')
                t.world('leaveFilm')
                assert p.evaluate('S.ending')=='xh'
                p.evaluate(TRACE)
        before=replay(t)
        check_paper(p)
        t.key('#rvCopyDone','Enter')
        assert identity(p)==before
        t.cmd('close')
        if kind=='fresh':
            visit(t,'cs')
            t.key(VIEW,'Enter')
            check_paper(p)
        print(kind,'clipping, room to read, replay and saved route passed')


if __name__=='__main__':
    with browser_pool():
        for kind in sys.argv[1:] or ('fresh','import','withdraw'):
            check(kind)
