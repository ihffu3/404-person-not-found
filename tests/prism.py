"""万花筒的镜面拼合、实际输入、窗景与自由留样回归。"""
import math
from play import Player,game
from river import tap,spot,scene
from desk import PROBE,backup,put,wait_effect

def compare(p):
    rows=p.evaluate("""()=>{
     const W=QCWorld,q=W.prism,board=W.paperCanvas(91,91),c=board.getContext('2d'),stats=[];
     const low=t=>{c.clearRect(0,0,91,91);c.drawImage(q.bloom(t),0,0,91,91);return c.getImageData(0,0,91,91).data};
     for(let i=0;i<3;i++){
      const goal={angle:1+i*3,scale:i,pal:i,seed:i},ref=low(goal);
      let total=0,closest=1,seam=1;
      const large=q.bloom(goal).getContext('2d').getImageData(0,0,221,221).data;
      const data=new Uint32Array(large.buffer);
      for(let y=0;y<221;y++)for(let x=0;x<=110;x++){
       const value=data[221*y+x];
       if(value!==data[221*y+220-x]||!!value!==((x-110)**2+(y-110)**2<=110**2))throw Error('断镜 '+i)
      }
      for(let angle=0;angle<12;angle++)for(let pal=0;pal<(i?3:1);pal++)for(let size=0;size<(i===2?3:1);size++){
       const scale=i===2?size:i;
       if(angle===goal.angle&&pal===i&&scale===i)continue;
       const t={angle,pal,scale,seed:i},other=low(t);
       let changed=0,edge=0,n=0,h=0;
       for(let j=0;j<ref.length;j+=4){
        if(!ref[j+3])continue;
        const x=(j/4)%91;
        const diff=Math.abs(ref[j]-other[j])+Math.abs(ref[j+1]-other[j+1])+Math.abs(ref[j+2]-other[j+2]);
        changed+=diff>90;n++;
        if(x>45&&x<=51){edge+=diff>90;h++}
       }
       total++;closest=Math.min(closest,changed/n);seam=Math.min(seam,edge/h)
      }
      stats.push([total,closest,seam])
     }
     return stats
    }""")
    assert [o[0] for o in rows]==[11,35,107]
    assert all(a>.4 and b>.36 for _,a,b in rows)
    print('各关所有错误组合、最小全图与接缝差异',rows,flush=True)
    # 逐张比较个人样式，保证组合实际改变图案。
    count=p.evaluate("""()=>{
     const q=QCWorld.prism,c=QCWorld.paperCanvas(39,39).getContext('2d'),styles=new Set();
     for(let pal=0;pal<3;pal++)for(let scale=0;scale<3;scale++)for(let angle=0;angle<12;angle++)for(let seed=0;seed<8;seed++){
      const t={pal,scale,angle,seed};
      c.clearRect(0,0,39,39);c.drawImage(q.bloom(t),0,0,39,39);
      styles.add(c.canvas.toDataURL())
     }
     return styles.size
    }""")
    assert count==864,count
    print(count,'种个人花样缩到 39 像素仍各不相同',flush=True)


def site(p):
    t=Player(p);c,e=t.cmd,p.evaluate
    c('start');tap(p,'simplify');c('start');tap(p,'places')
    spot(p,'d8');tap(p,'walk:street');scene(p,'street')
    spot(p,'child');tap(p,'work:kal');t.route('kalTube')
    board=p.locator('#web.qb-on .kal canvas')
    board.scroll_into_view_if_needed()
    b=board.bounding_box()
    def radial(i):
        m=i*math.pi/6
        return b['x']+b['width']*(184+122*math.sin(m))/368,b['y']+b['height']*(132-122*math.cos(m))/264
    def wind(start,stop):
        p.mouse.move(*radial(start));p.mouse.down()
        for n in range(1,10):p.mouse.move(*radial(start+(stop-start)*n/9))
        p.mouse.up()
    def sound(key):
        wait_effect(p,key)
        assert e("key=>usedAudio.some(o=>o.tag===key&&o.volume>0&&o.currentTime>0)",key),key
    def stamp():
        return e("""()=>{
         const W=QCWorld,can=W.paperCanvas(),c=can.getContext('2d');
         W.roomPaint(c,{tasks:S.tasks,prints:S.river.picks,still:true,phase:'dusk'});
         return Array.from(c.getImageData(195,23,40,42).data)
        }""")
    unpinned=stamp()
    wind(11,12);sound('notch');assert e('S.tasks.kal.lens.angle===0')
    p.reload();board.scroll_into_view_if_needed();b=board.bounding_box()
    wind(12,13);sound('glass');assert e('S.tasks.kal.got===1')
    c('kalHang');old=stamp();assert old!=unpinned
    p.reload();assert old==stamp()
    c('kalStart',1);c('kalColor')
    for i in range(3):c('kalTurn',-1)
    c('kalStart',2);c('kalColor');c('kalZoom')
    for i in range(5):c('kalTurn',1)
    c('kalStart',3)
    card=stamp();assert old!=card
    c('kalShake');sound('gems')
    assert stamp()==card
    c('kalKeep');new=stamp();assert new!=card
    blob=backup(t);put(p,blob);c('loadOK');assert stamp()==new
    c('kalHang');assert stamp()==unpinned
    c('kalHang');assert stamp()==new
    tap(p,'walk:street');scene(p,'street')
    tap(p,'places');scene(p,'city');tap(p,'room');scene(p,'room')
    assert e("S.river.picks.includes('kal')&&!S.tasks.umb&&!S.clues.path")
    print('借伞亭至阁楼，左右跨零、卡扣和散珠、悬挂、换样、导出导入、取下通过',flush=True)

def small(w,h,z):
    with game(w,h,is_mobile=True,has_touch=True,reduced_motion='reduce') as p:
        t=Player(p);e=p.evaluate;c=t.cmd
        c('start');tap(p,'simplify')
        if z!=1:
            c('settings',area='#tray ');c('size',z);c('mute');c('close')
        t.url('archive.qc/kalTube');tap(p,'benchOpen')
        board=p.locator('.kal canvas')
        session=p.context.new_cdp_session(p)
        def swipe(d):
            board.scroll_into_view_if_needed();b=board.bounding_box()
            def point(n):
                return dict(x=b['x']+b['width']*(.5+(n-.5)*35*d/368),y=b['y']+b['height']*.5)
            for kind,touches in [('touchStart',[point(0)]),('touchMove',[point(.4)]),('touchMove',[point(1)]),('touchEnd',[])]:
                session.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=touches))
        def fits():
            over=p.locator('.kal,.kal-note,.kal-keys,.kal-side,.kal-status,.kal button,#paper').evaluate_all('els=>els.filter(el=>el.scrollWidth>el.clientWidth+2).map(el=>el.className)')
            assert not over,(w,h,z,over)
        def press(act):
            p.locator('.kal [data-act=kal'+act+']').first.tap(timeout=2500)
        fits();swipe(2);fits()
        assert e('S.tasks.kal.got===1')
        press('Start');press('Color');swipe(-3);fits()
        assert e('S.tasks.kal.got===2')
        press('Start');press('Color');press('Zoom');swipe(5);fits()
        assert e('S.tasks.kal.got===3')
        press('Start');press('Shake');press('Keep');fits()
        t.link('umbPane-8','.kal-letters ');fits()
        assert p.is_visible('#r-umbPane-8 .kal-note')
        print(w,h,z,'快速滑筒、轻点、留样和回楼通过',flush=True)


if __name__=='__main__':
    with game() as p:compare(p)
    with game(init=PROBE) as p:site(p)
    small(390,844,1)
    small(320,675,2)
