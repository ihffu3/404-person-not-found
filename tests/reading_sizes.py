"""窄屏与大字。检验实际布局，允许纵向滚动。两倍像素密度和半宽视口模拟缩放。"""
import sys
from play import game,browser_pool,Player
from refit_ending import old_copy
from dawn_pages import ready

SIZES=[(320,568,1),(375,595,1),(844,390,1),(768,1024,1),(1024,768,1),
       (1366,768,2),(390,844,2),(683,384,1),(320,568,2)]
PAGES='photo quote ledger show seek copies source reprint topic proof relay l62 terms deck register release pktTin bkfMarket stlBook nctEdit nwsDesk'.split()
KEYS={'copies':'.paper-turn','ledger':'.ticketBrief [data-go=show]','show':'[data-go=seek]',
      'deck':'[data-tape=play]','bkfMarket':'[data-act=bkfTurn][data-val="1"]','pktTin':'.qr-date>summary'}


def audit(p,w,h,size):
    ready(p,size)
    failures=[]
    for key in PAGES:
        result=p.evaluate("""async([key,sel])=>{
           if(dlg.open)shut();
           S.tabs=[freshTab(key)]; S.active=0; render(true);
           await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
           const issues=[];
           if(here().id!==key||!P[key])issues.push('路由 '+here().id);
           if(paper.scrollWidth>paper.clientWidth+1)issues.push('溢出 '+(paper.scrollWidth-paper.clientWidth));
           const view=paper.getBoundingClientRect();
           if(view.width<220||view.height<100)issues.push('阅读区 '+view.width+'×'+view.height);
           if(key==='ledger'){
             const date=paper.querySelector('.ticketBrief time');
             if(!date||date.offsetWidth<date.offsetHeight*2.8)issues.push('日期分行')
           }
           const front=n=>{
             const r=n.getBoundingClientRect();
             return n.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
           };
           const trayButtons=[],min=matchMedia('(pointer:coarse)').matches?44:40;
           for(const n of document.querySelectorAll('#tray button:not([disabled])')){
             if(!n.checkVisibility({opacityProperty:true,visibilityProperty:true})||!n.offsetWidth||!n.offsetHeight)continue;
             const rect=n.getBoundingClientRect();
             if(!front(n)||rect.left<0||rect.right>innerWidth)issues.push('底栏 '+(n.id||n.dataset.act));
             if(n.id==='taskDock'&&n.classList.contains('page-tool')&&Math.min(rect.width,rect.height)<min-.1)
               issues.push('定位键过小 '+rect.width+'×'+rect.height);
             if(trayButtons.some(b=>rect.left<b.right&&rect.right>b.left&&rect.top<b.bottom&&rect.bottom>b.top))
               issues.push('底栏重叠 '+(n.id||n.dataset.act));
             trayButtons.push(rect)
           }
           if(trayButtons.length&&view.bottom>Math.min(...trayButtons.map(b=>b.top))+.1)
             issues.push('底栏遮住网页')
           const btn=sel&&[...paper.querySelectorAll(sel)].find(n=>n.offsetWidth&&!n.disabled);
           if(sel&&!btn)issues.push('缺 '+sel);
           if(btn){
             btn.focus({focusVisible:true});
             await new Promise(resolve=>requestAnimationFrame(resolve));
             if(!front(btn)||document.activeElement!==btn)issues.push('焦点被遮 '+sel);
             const r=btn.getBoundingClientRect();
             if(Math.min(r.width,r.height)<min-.1)issues.push('目标小 '+Math.min(r.width,r.height).toFixed(1))
           }
           return issues
        }""",[key,KEYS.get(key)])
        if result:
            failures.append((key,result))
    # 交班回执是动态页面，只在实际交班后检验。
    t=Player(p)
    old_copy(t,False)
    p.evaluate("size=>{S.size=size;refresh()}",size)
    t.enter('public','x');t.enter('envelope','h')
    t.enter('preview');t.enter('seal')
    t.world('leaveFilm')
    t.route('correction')
    if not p.evaluate("paper.scrollWidth<=paper.clientWidth+1 && checkState(S)"):
        failures.append(('correction','交班后'))
    print(w,h,size,'ok' if not failures else failures,flush=True)
    return failures


if __name__=='__main__':
    bad=[]
    with browser_pool():
        for w,h,size in SIZES:
            if len(sys.argv)>1 and str(w) not in sys.argv[1:]:continue
            touch=w!=1366 and w!=683
            with game(w,h,story=True,reduced_motion='reduce',is_mobile=touch,has_touch=touch,
                      device_scale_factor=2 if w==683 else 1) as p:
                bad+=audit(p,w,h,size)
    assert not bad,bad[:7]
