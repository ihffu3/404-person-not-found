"""仅在隔离浏览器中标出悬停态，按实际渲染字号查操作、注释和正文与纯色底的对比度。
不把画布、影像、渐变和透明叠层当成纯色。跑 town.py 时也查齐集回信后的状态。
"""
import re,sys
from play import FILE, ROOT, game
from reading import desk


def check_text(p):
    e=p.evaluate
    styles=re.findall(r'href="(src/[^"]+\.css)"',FILE.read_text(encoding='utf8'))
    text=[(ROOT/name).read_text(encoding='utf8').replace(':hover',':is(:hover,.simulate-hover)') for name in styles]
    e("""list=>{
     const links=document.querySelectorAll('link[rel=stylesheet]');
     if(links.length!==list.length)throw Error(links.length);
     for(const [i,src] of list.entries()){
        const n=document.createElement('style');n.textContent=src;
        links[i].replaceWith(n)
     }
    }""",text)
    output=e(r"""async()=>{
     const out=new Map(),counts=[0,0,0,0];
     const color=str=>(str.match(/[0-9.]+/g)||[]).map(Number);
     const lum=a=>a.slice(0,3).map(v=>v/255).reduce((sum,v,i)=>sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)),.05);
     function shade(el){
      for(let x=el;x;x=x.parentElement){
       const s=getComputedStyle(x);
       if(s.backgroundImage!=='none')return;
       const c=color(s.backgroundColor);
       if(c.length===3||c[3]===1)return c;
       if(c[3])return
      }
     }
     const ids=Object.keys(P).filter(id=>pageAllowed(P[id]));
     S.quiet=S.sound.all=true;
     for(const [index,id] of ids.entries()){
      // 让状态栏和浏览器的布局回调在批次之间更新，避免长时间占用渲染线程。
      if(index && index%40===0)await new Promise(resolve=>requestAnimationFrame(resolve));
      S.tabs=[freshTab(id)];S.active=0;render();
      const textNodes=selector=>[...paper.querySelectorAll(selector)].filter(el=>
        Array.from(el.childNodes).some(n=>n.nodeType===3&&n.nodeValue.trim())&&el.getClientRects().length);
      const controls=textNodes('button:not([disabled]),summary,a,button:not([disabled]) :is(b,span,small,strong,em,i,time),summary :is(b,span,time)');
      const staticText=textNodes('small,p,time,blockquote,mark,figcaption,.guest-action,.lost-door,.mail-archive,.ed-pencil')
        .filter(el=>!el.closest('button,summary,a'));
      for(let hover=0;hover<=1;hover++){
       const choices=hover?controls:controls.concat(staticText);
       if(hover)for(const el of choices)el.closest("button,summary,a").classList.add('simulate-hover');
       for(const el of choices){
        if(el.matches('.front .content button>span')&&el.parentElement.querySelector('canvas'))continue;
        counts[hover*2]++;
        const s=getComputedStyle(el),bg=shade(el);
        if(!bg||!s.color)continue;
        counts[hover*2+1]++;
        const fg=color(s.color),rate=lum(fg)/lum(bg),ratio=Math.max(rate,1/rate);
        const f=parseFloat(s.fontSize),large=f>=24||f>=18.66&&+s.fontWeight>=700;
        if(ratio>=(large?3:4.5))continue;
        const cl=el.className.replace('simulate-hover','').trim()||el.tagName.toLowerCase(),pair=fg.join('.')+'/'+bg.join('.');
        let parent=el.parentElement,n=0;const ancestors=[];
        while(parent&&n++<4&&!parent.classList.contains("lead")&&!parent.classList.contains("reply")&&!parent.classList.contains("sheet")){
         if(parent.className)ancestors.push(parent.className.replace('simulate-hover','').trim());parent=parent.parentElement
        }
        const family=[hover,cl,pair,ancestors.join('>')].join(' ');
        if(!out.has(family))out.set(family,[+ratio.toFixed(2),family,0,[]]);
        const group=out.get(family);group[2]++;
        if(group[3].length<2&&!group[3].some(r=>r.startsWith(id+'|')))group[3].push(id+'|'+el.parentElement.className+'|'+el.innerText.slice(0,12))
       }
      }
     }
     return {counts,low:[...out.values()].sort((a,b)=>a[0]-b[0])}
    }""")
    print('纯色底正文与控件、控件悬停的总数和可测数',output['counts'],flush=True)
    if output['low']:
        print('对比度偏低',output['low'],flush=True)
    assert not output['low'],output['low'][:8]


if __name__=='__main__':
    with game(pure='--pure' in sys.argv) as p:
        if '--story' in sys.argv or '--compact' in sys.argv:
            desk(p)
        assert p.evaluate('QCWorld.classic()')==('--pure' in sys.argv)
        assert p.evaluate('QCWorld.modern()')==('--pure' not in sys.argv)
        check_text(p)
