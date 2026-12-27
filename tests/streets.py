"""在隔离的校对席逐个打开街坊图中的玩法页，量首个可操作位置和点击落点。"""
from play import game, Player


def check(p,w,h,scale):
    p.set_viewport_size({'width':w,'height':h})
    data=p.evaluate("""size=>{
      S.size=size;S.quiet=S.sound.all=true;
      const result={bad:[],jumped:0,direct:0};
      const inside=el=>{
        const r=el.getBoundingClientRect(),v=paper.getBoundingClientRect();
        const target=document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2);
        return r.top>=v.top-1&&r.bottom<=v.bottom+1&&r.left>=v.left-1&&r.right<=v.right+1&&el.contains(target)
      };
      for(const row of Q.atlasEntries()){
        const id=row.play;S.tabs=[freshTab(id)];S.active=0;render();
        const lead=document.getElementById('r-'+id);
        const keys=[...lead.querySelectorAll('button,input,textarea,select,[tabindex="0"],[role=button]')].filter(el=>
          !el.disabled&&el.getClientRects().length&&!el.closest('.by,details:not([open]),.added-links')&&
          (!el.dataset.go||el.closest('.sewPaper,.wani,.win-studio'))&&el.dataset.act!=='atlasPlayHere');
        const link=paper.querySelector('[data-act=atlasPlayHere]');
        if(!keys.length){result.bad.push([id,'没有操作入口']);continue}
        const first=keys[0];
        if(inside(first))result.direct++;
        else if(link&&inside(link)){
          link.click();
          if(here().id!==id||!inside(document.activeElement)||!keys.includes(document.activeElement)){
            result.bad.push([id,'落点',document.activeElement.outerHTML.slice(0,54)]);continue
          }
          result.jumped++
        }else{
          const gap=Math.round(first.getBoundingClientRect().bottom-paper.getBoundingClientRect().bottom);
          result.bad.push([id,gap,link?'看不见跳转':'未提示'])
        }
      }
      return result
    }""",scale)
    print(w,h,scale,data,flush=True)
    return data


def focused(t):
    p=t.p
    for dest,keys in [('bbs.qc/tosStand','.tosFelt,[data-act=tosHold],.tosDials input'),
                      ('archive.qc/trnRide','.trn-look,.trn-range input,.trn-bar button')]:
        t.url(dest)
        for w,h in [(1366,768),(1280,720)]:
            p.set_viewport_size({'width':w,'height':h})
            for scale in [1,1.25]:
                t.cmd('settings',area='#tray ');t.cmd('size',scale);t.cmd('close')
                bad=p.locator(keys).evaluate_all("""els=>{
                  const v=paper.getBoundingClientRect();
                  return els.length?els.filter(el=>{
                    const q=el.getBoundingClientRect();
                    return q.bottom>v.bottom+1||q.top<v.top-1||el.clientWidth<20
                  }).map(el=>[el.className,Math.round(el.getBoundingClientRect().bottom-v.bottom)]):['无对应控件']
                }""")
                assert not bad and not p.evaluate('paper.scrollTop'),(dest,w,h,scale,bad)


def accessible(t):
    p=t.p
    t.url('archive.qc/trnRide')
    link='#paper [data-act=atlasPlayHere]'
    assert not p.locator(link).count()
    p.set_viewport_size({'width':320,'height':675})
    t.cmd('settings',area='#tray ');t.cmd('size',2);t.cmd('close')
    snapshot=p.evaluate('JSON.stringify(S.tasks.trn||null)')
    t.enter('atlasPlayHere')
    assert p.evaluate('document.activeElement.dataset.act')=='trnStep'
    assert p.evaluate('paper.scrollTop>0')
    assert snapshot==p.evaluate('JSON.stringify(S.tasks.trn||null)')
    t.route('trnRide')
    p.reload()
    p.locator(link).wait_for()
    assert p.locator(link).count()==1
    t.cmd('settings',area='#tray ');t.cmd('size',1);t.cmd('close')
    p.set_viewport_size({'width':1366,'height':768})
    p.wait_for_selector(link,state='detached')
    p.set_viewport_size({'width':320,'height':675})
    p.wait_for_selector(link)
    p.evaluate('S.guest=true;render()')
    assert not p.locator(link).count()
    print('键盘、存档、刷新、缩放与街坊阅览通过',flush=True)


if __name__=='__main__':
    with game() as p:
        rows=[check(p,*v) for v in [(1366,768,1),(1280,720,1.25),(1920,1080,1),(390,844,1),(320,675,2)]]
        assert not any(v['bad'] for v in rows)
        assert not rows[0]['jumped']
    with game() as p:focused(Player(p))
    with game() as p:accessible(Player(p))
