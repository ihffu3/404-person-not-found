"""白鹭汀。逐格跟拍、两位客人、翻面洗印和实景回访。"""
from play import Player,game
from river import tap,spot,scene
from desk import PROBE,backup,put
from play import wait_read


def exposure(p):
    # 遍历真实轮廓，而不是只看取景算法给出的中心。
    metrics=p.evaluate("""()=>{
      const W=QCWorld,A=W.herons,canvas=W.paperCanvas(480,256),c=canvas.getContext('2d');
      const out={room:255,counts:[0,0,0,0,0,0],guests:0};
      for(let f=0;f<256;f++){
       const t=A.pose(f),[x,y]=t.aim;
       if(A.inside(f,x,y)!==t.slot)throw Error('跟丢 '+f);
       for(let i of [3,4]){
        if(A.inside(f,...A.locate(f,i))!==i)throw Error('小鸟 '+i+' '+f);
        out.guests++
       }
       out.counts[t.slot]++;
       c.clearRect(0,0,480,256);A.bird(W.ink(c),t);
       const a=c.getImageData(0,0,480,256).data;
       for(let j=0;j<256;j++)for(let k=0;k<480;k++)if(a[4*(j*480+k)+3]){
        out.room=Math.min(out.room,k-x+105,x+104-k,j-y+76,y+75-j)
       }
      }
      for(let i=0;i<6;i++){
       const shot=A.example(i),[f,x,y,n]=shot;
       if(A.inside(f,x,y)!==i)throw Error('样片 '+i);
       const neg=A.still(shot),crop=W.paperCanvas(210,152);
       crop.getContext('2d').drawImage(A.draw(canvas,f,n),105-x,76-y);
       if(crop.toDataURL()!==neg.toDataURL())throw Error('构图不符 '+i)
      }
      return out
    }""")
    assert metrics['room']>=3 and min(metrics['counts'][:3])>=40,metrics
    print('全卷 256 格，六类底片与实拍一致',metrics,flush=True)


def site(p):
    t=Player(p);e=p.evaluate;c=t.cmd
    c('start');tap(p,'simplify');c('start');tap(p,'places')
    spot(p,'d4');tap(p,'walk:bank');scene(p,'bank')
    spot(p,'tea');tap(p,'walk:marsh');scene(p,'marsh')
    def stamp():
        return e("""()=>{const a=QCWorld.stillFrame('marsh'),x=a.getContext('2d');
                return Array.from(x.getImageData(19,103,61,44).data)}""")
    def read():return e('S.tasks.egr')
    def printout():return e('Q.egretPrint().toDataURL()')
    def front():return p.locator('.egr-paper canvas').first.evaluate('el=>el.toDataURL()')
    spot(p,'boots');tap(p,'egrBoot');assert e('S.river.flags.egrMud')
    spot(p,'time');p.get_by_text('晚霞里的白鹭汀',exact=True).wait_for(timeout=6000)
    assert e('S.river.flags.marshTime===1')
    original=stamp()
    spot(p,'egr');tap(p,'egrGo')
    def frame():return int(p.locator('.egr input').input_value())
    f=frame();p.wait_for_timeout(970);assert frame()!=f
    c('egrPlay');start=frame();p.wait_for_timeout(180);assert start==frame()
    c('egrFind',0);c('egrTake');assert read()['roll'][0][-1]==1
    assert original!=stamp() and front()==printout()
    wait_read(p, "usedAudio.some(o=>o.tag==='shutter'&&o.currentTime>0)")
    tap(p,'resume');p.reload();scene(p,'marsh')
    spot(p,'egr');tap(p,'egrGo')
    c('egrFind',2);c('egrStep',-1);c('egrTake')
    c('egrFind',1);c('egrTake')
    saved=stamp()
    c('egrFlip',6);old=front();c('egrPin');assert printout()==old and saved!=stamp()
    c('egrFlip',7);now=front();c('egrPin');assert now!=old and printout()==now
    c('egrPhoto',0);c('egrBack');c('egrPlay');c('egrDay');c('egrTake')
    assert p.locator('.egr-pair canvas').count()==2
    c('egrKeep',1);assert read()['cover']==7 and printout()!=now
    final=stamp();copy=printout()
    assert not e("Q.goodEgret({...S.tasks.egr,roll:[null,...S.tasks.egr.roll.slice(1)]})")
    p.locator('.egr-mail [data-go="pcdPost-6"]').click()
    t.route('pcdPost');assert p.is_visible('#r-pcdPost-6 .egr-note')
    blob=backup(t);put(p,blob);c('loadOK')
    assert final==stamp() and copy==printout()
    tap(p,'visit:egr');scene(p,'marsh')
    spot(p,'exit');scene(p,'bank')
    assert not e('S.clues.path||S.ending||S.tasks.pcd')
    print('茶亭、红靴、拨钟、实时取景、快门声、跨读档、翻面、换片和导入通过',flush=True)


def touch(w,h,z):
    with game(w,h,is_mobile=True,has_touch=True,reduced_motion='reduce') as p:
        t=Player(p);e=p.evaluate;c=t.cmd
        c('start');tap(p,'simplify')
        if z!=1:
            c('settings',area='#tray ');c('size',z);c('close')
        t.url('fm.qc/egrLight');tap(p,'visit:egr');scene(p,'marsh')
        spot(p,'egr');tap(p,'game:egr');t.route('egrLight')
        assert not p.is_visible('.egr [data-act=egrPlay]')
        cam=p.locator('.egr canvas').first;d=p.context.new_cdp_session(p)
        def fits():
            over=p.locator('.egr,.egr-side,.egr button,.egr-keys,.egr-mail,.egr-paper,.egr-note,#paper').evaluate_all(
                'els=>els.filter(el=>el.scrollWidth>el.clientWidth+2).map(el=>el.className)')
            assert not over,(w,h,z,over)
        def press(key):
            p.locator('.egr [data-act=egr'+key+']').first.tap(timeout=3500)
        def slide(x,y):
            cam.scroll_into_view_if_needed();a=cam.bounding_box()
            def at(t):
                return dict(x=a['x']+a['width']*(.5+t*(x/480-.5)),y=a['y']+a['height']*(.5+t*(y/256-.5)))
            for kind,touches in [('touchStart',[at(0)]),('touchMove',[at(.4)]),('touchMove',[at(1)]),('touchEnd',[])]:
                d.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=touches))
        for i,x,y in [(3,424,85),(4,48,172),(5,368,174)]:
            fits();slide(x,y);press('Take');fits()
            assert e('i=>!!S.tasks.egr.roll[i]',i),e('S.tasks.egr')
            press('Back')
        for i in [1,0,2]:
            c('egrFind',i);press('Take');fits()
        assert e('S.tasks.egr.roll.every(Boolean)')
        c('egrFlip',6);fits();c('egrFlip',7);press('Pin');fits()
        p.reload();assert e('S.tasks.egr.cover===7');fits()
        t.link('dyrLens-4','.egr-mail ');fits();assert '橘子' in p.inner_text('#r-dyrLens-4 .egr-note')
        print(w,h,z,'触屏取景跟随、六格、静态翻面、额外回信通过',flush=True)


if __name__=='__main__':
    with game(init=PROBE) as p:
        exposure(p);site(p)
    touch(390,844,1)
    touch(320,675,2)
