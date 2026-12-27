"""从精简阅读首访所有可玩页。--pure 同样检查关闭像素现场的情况。"""
from sys import argv
from play import browser_pool,game
from reading import desk


def check(p,scale):
    return p.evaluate("""scale=>{
        S.size=scale; S.quiet=true;
        const rows=Q.atlasEntries(),bad=[],partial=[],off=[],heights=[],labels=[],out=[];
        if(!Q.compactReading())throw Error('应在精简阅读中检查首屏操作');
        let ready=0, near=0;
        for(const row of rows){
            S.tabs=[freshTab(row.play)];S.active=0;render(true);
            const root=document.getElementById('r-'+row.play), vp=paper.getBoundingClientRect();
            const controls=[...root.querySelectorAll('button,input,textarea,select,[tabindex="0"],[role="button"]')]
              .filter(el=>!el.disabled&&el.getClientRects().length&&!el.closest('.by,details:not([open]),.added-links')&&
                 (!el.dataset.go||el.closest('.sewPaper,.wani,.win-studio'))&&!el.closest('[data-w="visit:'+row.key+'"],[data-w=benchOpen]'));
            const first=controls[0],box=first?.getBoundingClientRect();
            if(!box){bad.push([row.key,'无第一步']);continue}
            if(paper.scrollWidth-paper.clientWidth>1)out.push([row.key,paper.scrollWidth-paper.clientWidth]);
            const onscreen=el=>{const r=el.getBoundingClientRect();return r.top>=vp.top-1&&r.bottom<=vp.bottom+1&&r.left>=vp.left-1&&r.right<=vp.right+1&&el.contains(document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2))};
            const count=controls.filter(onscreen).length;
            const intro=root.querySelector('.qr-game-title>h1');
            if(!intro?.getClientRects().length)bad.push([row.key,'无标题']);
            if(intro&&!onscreen(intro))labels.push(row.key);
            if(!onscreen(first)){
                const jump=paper.querySelector('[data-act=atlasPlayHere]');
                off.push([row.key,Math.ceil(box.bottom-vp.bottom)]);
                if(jump&&onscreen(jump)){
                    jump.click();
                    if(!controls.includes(document.activeElement)||!onscreen(document.activeElement))
                        bad.push([row.key,'定位动作不正确',document.activeElement.outerHTML.slice(0,48)])
                }else bad.push([row.key,'无可见跳转'])
            }else{
                ready++;
                if(controls.slice(0,3).every(onscreen))near++;
                if(count!==controls.length)partial.push(row.key)
            }
            const start=root.querySelector('.qr-game-title')?.nextElementSibling;
            if(start)heights.push(Math.round(start.getBoundingClientRect().top-vp.top))
        }
        heights.sort((a,b)=>a-b);
        return {total:rows.length,ready,near,all:ready-partial.length,bad,out,labels,off,
                med:heights[Math.floor(heights.length/2)]}
    }""",scale)


def main():
    sizes=[(1366,768,1),(390,844,1),(1280,720,1.25),(320,675,2),(1024,768,1),(1920,1080,1),
           (1280,720,1),(390,844,2)]
    problems=[]
    for width,height,scale in sizes[:2] if '--quick' in argv else sizes:
        with game(width,height,pure='--pure' in argv) as p:
            desk(p)
            assert p.evaluate("QCWorld.classic()")==('--pure' in argv)
            data=check(p,scale)
            print(width,height,scale,data,flush=True)
            assert data['total']>=111
            if data['bad'] or data['out'] or data['off']:problems.append((width,data['bad'],data['out'],data['off']))
    if '--measure' not in argv:assert not problems,problems


if __name__=='__main__':
    with browser_pool():
        main()
