"""钓过的每张鱼卡都能翻回去。缩略图也能画橡皮，但不能动正页上的尺。"""
from play import Player,browser_pool,game
from dawn_press import visit
import sys


def catch(t,k):
    visit(t,'rodPond')
    t.enter('rodSpot',k)
    for key in ('rodAct','rodStep','rodAct','rodAct'):t.enter(key)
    t.link('rodBook','.rod-access ')
    t.enter('rodJoin',k)


def album(p):
    t=Player(p)
    for k in (1,2,0):catch(t,k)
    assert p.locator('.rod-cards [data-act=rodTurn]').count()==3
    initial=p.evaluate("JSON.stringify([S.tasks.rod.cards,S.tasks.rod.loose,S.mail,S.wall])")
    for k,n,line in [(1,33,'吃饱了'),(2,34,'爸念完'),(0,32,'立即的即'),(1,33,'吃饱了')]:
        if p.viewport_size['width']<500:
            p.locator(f'.rod-cards [data-val="{k}"]').tap()
        else:t.enter('rodTurn',k)
        reply=p.locator('.rod-front')
        assert line in reply.inner_text() and str(n) in reply.inner_text()
        assert reply.evaluate('e=>e.scrollWidth<=e.clientWidth+1 && paper.scrollWidth<=paper.clientWidth+1')
        assert p.locator('.rod-cards [aria-pressed=true]').get_attribute('data-val')==str(k)
        assert p.evaluate("JSON.stringify([S.tasks.rod.cards,S.tasks.rod.loose,S.mail,S.wall])")==initial
    p.reload()
    assert '吃饱了' in p.inner_text('.rod-front') and p.evaluate('checkState(S)')


def index(p):
    # 站点目录和明信片把画面放进另一层容器，不能把按钮绑到这里。
    assert p.evaluate("""()=>{
      const root=document.createElement('div');root.innerHTML=Q.coverCanvas('data-rod-mat',296,94);
      hydrate(root);return root.querySelector('canvas').getContext('2d').getImageData(2,2,1,1).data[3]===255
    }""")


if __name__=='__main__':
    cases={'index':(1366,768,index),'desk':(1366,768,album),'phone':(390,844,album),'tiny':(320,690,album)}
    with browser_pool():
        for name in sys.argv[1:] or cases:
            w,h,fn=cases[name]
            with game(w,h,has_touch=w<600,is_mobile=w<600,reduced_motion='reduce') as p:
                if w==320:p.evaluate('S.size=2;refresh()')
                fn(p)
            print(name,'PASS',flush=True)
