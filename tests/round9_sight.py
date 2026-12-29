"""实测俯视图。先按轮船油漆、椅面和凳面找物，再比对两个机位真正照亮的像素。"""
from play import browser_pool, game
from dawn_retake import map_open,shot
import sys


def view(p):
    return p.locator('.opt-floor canvas').evaluate("""c=>{
      const a=c.getContext('2d').getImageData(0,0,c.width,90).data, out={};
      for (const [key,rgb] of Object.entries({船:0xfc9264,长椅:0xc9755a,红凳:0xc45248})){
        let count=0;
        for(let i=0;i<a.length;i+=4)if(((a[i]<<16)|(a[i+1]<<8)|a[i+2])===rgb)count++;
        out[key]=count
      }
      return out
    }""")


def coverage(p):
    t=map_open(p)
    original=view(p)
    assert min(original.values())>70,original
    t.enter('optPlace','rail')
    a=view(p)
    assert a['船']<original['船']*.14 and all(a[k]==original[k] for k in ('长椅','红凳')),(original,a)
    assert not t.active('camera')
    t.enter('optRoll','A')
    assert p.evaluate("S.tasks.optA&&!positionOK()") and a==view(p)
    shot(p,'rail')
    t.enter('optRoll','B')
    t.enter('optPlace','window')
    b=view(p)
    assert all(b[k]<original[k]*.14 for k in b),(original,b)
    assert t.active('camera') and not t.active('l62')
    shot(p,'window')
    t.enter('optPlace','rail')
    assert a==view(p),'再看临江栏杆不应叠加后窗机位的范围'
    assert p.evaluate('checkState(S)')


if __name__=='__main__':
    with browser_pool():
        for w in sys.argv[1:] or ['1366','393','320']:
            w=int(w)
            with game(w,768 if w>500 else 852,story=True,is_mobile=w<500,has_touch=w<500,reduced_motion='reduce') as p:
                p.set_default_timeout(5000)
                coverage(p)
                print(w,'ok')
