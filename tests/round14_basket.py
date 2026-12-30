"""七秒和一袋豆子。两种信封各有一个去处，片尾重看与报纸分开。"""
from play import Player,game,browser_pool
from round12_packet import prepare,decision
from lastlight import assert_frame
import sys


def copy(p,k='cs'):
    p.evaluate("""tag=>{S.quiet=true;seenEndings.add(tag);QCWorld.moves.archiveFilm(tag)}""",k)
    assert_frame(p,k,0,copy=True)
    p.click('#rvCopyNext')
    assert_frame(p,k,1,copy=True)


def projector(p):
    before=decision(p)
    for k in ['xs','xh','ch','cs']:
        copy(p,k)
        art=p.locator('#rvCopy')
        story=p.inner_text('#rvCopyWords')
        line=art.get_attribute('aria-label')
        assert ('菜篮' in story)==(k=='cs')
        assert ('00:00 / 00:07' in line)==(k=='cs')
        if k=='xh':assert '她自己来' in story
        if k=='cs':
            assert '勘误' in story and '清晨' in line
            # 左边报亭和右边的私人镜头应同时出现。
            colors=art.evaluate("""canvas=>{
              const c=canvas.getContext('2d')
              return [0,210].map(x=>{
                const v=new Uint32Array(c.getImageData(x,0,210,270).data.buffer)
                return new Set(v).size
              })
            }""")
            assert min(colors)>50
        still=art.evaluate('el=>el.toDataURL()')
        p.click('#rvCopyNext')
        assert_frame(p,k,2,copy=True)
        if k=='ch':assert '她自己写' in p.inner_text('#rvCopyWords')
        p.click('#rvCopyBack')
        assert still==art.evaluate('el=>el.toDataURL()')
        p.click('#rvCopyDone')
        assert decision(p)==before


def premiere(p,pure):
    from refit_ending import old_copy
    from river import scene,tap
    t=Player(p)
    old_copy(t,pure)
    t.enter('public','c')
    t.enter('envelope','s')
    t.enter('preview')
    assert '菜篮' not in p.inner_text('.publicSample')
    t.enter('seal')
    if pure:
        frame=p.locator('.rvPrintFrames p').nth(1)
        assert '菜篮' in frame.inner_text() and '00:00 / 00:07' in frame.inner_text()
    else:
        scene(p,'finale')
        assert_frame(p,'cs',0)
        tap(p,'stillFrame')
        assert_frame(p,'cs',1)
        assert '00:00 / 00:07' in p.get_attribute('#rvSubtitle','aria-label')
        assert '菜篮' in p.inner_text('#rvSubtitle')
        tap(p,'leaveFilm')
    t.route('correction')
    t.cmd('guestSearch')
    t.url('nav.qc/correction')
    assert not p.locator('.rvPrintFrames,.rvReturnVisit,#rvCopy').count()
    assert '菜篮' not in p.inner_text('#paper')
    p.evaluate("QCWorld.moves.archiveFilm('cs')")
    assert not p.locator('#rvCopy').count()


def mobile(p):
    premiere(p,False)


def classic(p):
    premiere(p,True)


def parcels(p):
    t=Player(p)
    prepare(t)
    state=decision(p)
    t.cmd('edPacket')
    for k,word in [('h','长椅'),('s','菜场')]:
        if k=='s':t.cmd('edSwap',k)
        t.cmd('edSlip')
        line=p.inner_text('#edUnfold')
        assert word in line and ('七秒副本' in line)==(k=='s')
        assert decision(p)==state
    t.cmd('close')
    for tag in ['cs','xh','xs','ch']:
        t.enter('clearDraft')
        t.enter('public',tag[0])
        t.enter('envelope',tag[1])
        t.enter('preview')
        assert p.locator('.ed-preview').get_attribute('data-draft')==tag
        costs=p.locator('.ed-cost').all_inner_texts()
        assert ('旧楼' if tag[0]=='x' else '版号') in costs[0]
        assert ('不来' if tag[1]=='h' else '收回') in costs[1]
        assert not any(w in p.inner_text('.publicSample') for w in ['菜篮','菜场','长椅','七秒','取件','号码'])
        assert p.locator('.rvLastProof').evaluate('el=>el.scrollWidth<=el.clientWidth+1')
        t.cmd('close')


if __name__=='__main__':
    with browser_pool():
        for fn in sys.argv[1:] or ['projector','parcels','mobile','classic']:
            for w in [1366,390]:
                with game(w,844,reduced_motion='reduce',has_touch=w<600) as p:
                    globals()[fn](p)
                    print('PASS',fn,w,flush=True)
