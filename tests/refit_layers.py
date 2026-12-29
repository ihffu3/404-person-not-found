"""北栈的证据逐件控制陈列、画面、前后叠看和阁楼图钉。只访问独立离线页。"""
from base64 import b64decode
from play import game, browser_pool, Player, OUT
from river import tap, scene
import sys


BOOT = """()=>{
    const W=QCWorld;
    window.evidence=(clues={},stl=false,end='')=>{
      S.clues={...clues};S.ending=end;S.shot=true;S.side='R';S.quiet=true;
      delete S.story.parcel;
      if(stl)Q.stools.state().done=true;else delete S.tasks.stl;
      return W.restored().flatMap((v,i)=>v?[i]:[])
    };
    window.paint=(kind,extra={})=>{
      const c=document.createElement('canvas');c.width=480;c.height=270;
      const g=c.getContext('2d',{willReadFrequently:true});
      const opts={name:kind,level:W.level(),year:2008,phase:'dusk',still:true,people:true,
          side:'',lamp:false,t:1,boat:0,...extra};
      for(const layer of ['back','front']){
        const e={...opts,layer};
        if(kind==='pier')W.pierPaint(g,{evidence:W.pierEvidence(e.level),...e});
        else W.maps[kind].paint(g,e)
      }
      return c
    };
    window.crop=(c,x,y,w,h)=>new Uint32Array(c.getContext('2d').getImageData(x,y,w,h).data.buffer);
    window.changes=(a,b,...rect)=>{
      const u=crop(a,...rect),v=crop(b,...rect);
      return u.reduce((n,x,i)=>n+(x!==v[i]),0)
    }
}"""


def export(p, name, exp):
    if '--screens' in sys.argv:
        uri=p.evaluate('('+exp+').toDataURL()')
        OUT.mkdir(parents=True,exist_ok=True)
        (OUT/f'lens_layer_{name}.png').write_bytes(b64decode(uri.split(',')[1]))


def sources(p):
    cases=[
        ({},False,[0]),
        ({'path':1,'memberSlip':'errata'},False,[0,1]),
        ({'path':1,'memberSlip':'errata','number':1},False,[0,1]),
        ({'path':1,'number':1},False,[0,1]),
        ({'path':1,'memberSlip':'claim-1'},False,[0,1]),
        ({'memberSlip':'claim-1','number':1},False,[0]),
        ({'path':1,'memberSlip':'claim-1','number':1},False,[0,1,2]),
        ({'camera':1},False,[0,3]),({'l62':1},False,[0,2,3]),
        ({},True,[0,2,3]),
        ({'catalog':1},False,[0]),({'consent':1},False,[0]),
        ({'consent':1,'catalog':1},False,[0,4]),
        ({'consent':1,'catalog':1,'camera':1,'sync':1,'terms':1},False,[0,3,4]),
    ]
    for clues,receipt,yes in cases:
        actual=p.evaluate('args=>evidence(...args)',[clues,receipt])
        assert actual==yes,(clues,receipt,actual,yes)
        assert p.evaluate('QCWorld.level()')==yes[-1]
        assert p.evaluate("QCWorld.pierEvidence(6).map(Boolean).join()==QCWorld.restored().join()")
    p.evaluate("""()=>{evidence({path:true,memberSlip:'claim-1',number:true});
         S.story.parcel={proof:'errata'}}""")
    assert not p.evaluate('QCWorld.restored()[2]')


def signatures(p):
    """只预置已对过图址。勘误、原楼和取片人各自从真正的署名打开。"""
    p.evaluate("evidence({path:true});QCWorld.web('errata')")
    t=Player(p)
    t.cmd('member','errata')
    assert t.active('memberSlip')=='errata' and not p.evaluate('QCWorld.restored()[2]')
    t.link('seek');t.cmd('member','seek');t.cmd('match');tap(p,'idPress')
    assert t.active('number') and not p.evaluate('QCWorld.restored()[2]')
    assert not p.evaluate('S.river.flags.checkedPrintClaim')
    p.evaluate("QCWorld.web('claim-1')")
    t.cmd('member','claim-1');t.cmd('match')
    assert p.evaluate("ins.querySelector('#rvRolling').textContent.includes(R['claim-1'].text)")
    assert t.active('memberSlip')=='errata' and '代转' in p.inner_text('.rvReadHint')
    assert not p.evaluate('QCWorld.restored()[2]')
    assert not p.evaluate('S.river.flags.checkedPrintClaim')
    tap(p,'idPress')
    assert t.active('memberSlip')=='claim-1' and not t.active('l62')
    assert p.evaluate('QCWorld.restored()[2] && !QCWorld.restored()[3]')
    p.reload()
    assert p.evaluate('QCWorld.level()===2 && QCWorld.restored()[2]')
    assert p.evaluate('S.river.flags.checkedPrintClaim'),'已核对取片留言，另选勘误后却会丢掉这份依据'
    # 旧档只有 number 和 memberSlip。换一张凭据不该把亲手做过的核对抹掉。
    p.evaluate("delete S.river.flags.checkedPrintClaim;persist()")
    p.reload()
    p.evaluate("QCWorld.web('errata')")
    t.cmd('member','errata');t.cmd('match')
    assert t.active('memberSlip')=='claim-1' and p.evaluate("ins.querySelector('#rvRolling').textContent.includes(R.errata.text)")
    tap(p,'idPress')
    assert t.active('memberSlip')=='errata' and '勘误' in p.evaluate('Q.relaySource()')
    assert p.evaluate('S.river.flags.checkedPrintClaim && QCWorld.restored()[2]')
    p.reload()
    assert p.evaluate('QCWorld.restored()[2] && !QCWorld.restored()[3]')


def pixels(p):
    p.evaluate("evidence({path:true,l62:true,catalog:true,consent:true,sync:true,terms:true,cut:true},false,'xs')")
    for i in (1,2,3,4,5,6):
        export(p,str(i),"paint('pier',{level:"+str(i)+"})")
    deltas=p.evaluate("""()=>{
      const shots=Array.from({length:7},(_,level)=>paint('pier',{level}));
      return [[166,82,132,46],[307,157,24,45],[119,111,35,44],[338,105,41,39],
         [391,88,27,20],[326,147,24,50]].map((r,i)=>changes(shots[i],shots[i+1],...r))
    }""")
    print('分区像素变化',deltas,flush=True)
    for n,(region,required) in enumerate([('渡船',2100),('矮凳',500),('后窗',930),
                                          ('广播间',1000),('收班',80),('搬凳人',500)]):
        assert deltas[n]>required,(region,deltas)
    detail=p.evaluate("""()=>{
      const film=config=>paint('pier',config);
      const shot=film({level:4}),end=film({level:5});
      const glass=film({level:4,fromWindow:true});
      const a=film({level:4,t:.5,still:false}),b=film({level:4,t:1.1,still:false});
      const roll=(x,y)=>changes(a,b,x,y,10,11);
      return [
        crop(shot,151,134,1,1)[0]===0xfff1ffdd,
        changes(shot,glass,117,121,38,35)>1000,
        changes(shot,glass,165,66,133,80)===0,
        roll(344,122)>4&&roll(355,122)>4,
        changes(shot,film({level:4,t:9}),342,120,35,20)===0,
        changes(shot,end,364,134,5,5)>10,
        changes(shot,end,370,130,7,6)>3,
        changes(shot,end,343,120,20,13)===0
      ]
    }""")
    assert all(detail),detail


def independent(p):
    result=p.evaluate("""()=>{
      const W=QCWorld;
      const charts=[
       [{camera:true},'0010'],[{catalog:true,consent:true},'0001'],
       [{path:true,number:true,memberSlip:'errata'},'1000'],
       [{path:true,number:true,memberSlip:'claim-1'},'1100'],
       [{l62:true},'0110'],[{path:true,l62:true,consent:true,catalog:true},'1111']
      ];
      // 选各件物证自身的像素。江上的原片、码头现场和手边的缩略图必须一致。
      const regions=[[193,90,21,20],[311,161,16,29],[122,123,29,32],[341,118,35,18]];
      const base=()=>paint('pier',{level:6,evidence:[true,false,false,false,false,false,false]});
      const no=base();
      const visible=c=>regions.map(r=>changes(no,c,...r)>120?'1':'0').join('');
      return charts.map(([clues,want])=>{
        evidence(clues);
        const real=paint('past'),mini=W.stillFrame('past',[]),still=paint('pier');
        const unmasked=paint('past',{level:6});
        return [want,visible(real),visible(mini),visible(still),visible(unmasked)]
      })
    }""")
    assert all(len(set(row))==1 for row in result),result


def pins(p):
    boards=p.evaluate("""()=>{
      const W=QCWorld;
      return [{camera:true},{camera:true,path:true},{path:true,l62:true},
              {consent:true,catalog:true},{camera:true}].map(c=>{
        const yes=evidence(c),board=paint('room');
        const nodes=[[345,59],[366,53],[375,65],[354,83],[327,85],[335,64]];
        const lit=nodes.flatMap(([x,y],i)=>crop(board,x,y-1,1,1)[0]===0xffb2f2ff?[i+1]:[]);
        return [yes.slice(1),lit]
      })
    }""")
    assert all(a==b for a,b in boards),boards


def last_light(p):
    """早期存档只记了机位判断。既要看得出天色变了，也不能凭空画出一摞凳子。"""
    result=p.evaluate("""()=>{
      evidence({path:true,camera:true,catalog:true,consent:true,terms:true,sync:true,cut:true},false,'xs');
      const before=paint('pier',{level:5}),after=paint('pier',{level:6});
      const diff=(...r)=>changes(before,after,...r);
      return [QCWorld.restored()[2],diff(302,156,47,45),diff(319,100,30,36)]
    }""")
    assert result[:2]==[False,0] and result[2]>180,result
    p.evaluate("QCWorld.enter('room');QCWorld.act('board')")
    assert '亮起' in p.inner_text('.rvPanorama') and '凳' not in p.inner_text('.rvPanorama')
    tap(p,'changes:6')
    Player(p).key('.rvPierDetail summary','Enter')
    assert p.evaluate("""()=>{
        const z=document.getElementById('rvDetail');
        const raw=crop(document.getElementById('rvPresent'),319,100,30,36);
        return z.width===30 && z.height===36 && crop(z,0,0,30,36).every((v,i)=>v===raw[i])
    }""")


def archive(p):
    p.evaluate("""()=>{
      evidence({path:true,number:true,memberSlip:'errata',camera:true});
      S.river.flags.lensVia='map';S.river.flags.lensMap=true;
      QCWorld.enter('room');QCWorld.act('board')
    }""")
    scene(p,'room')
    assert p.locator('[data-w="restoreView:2"]').is_disabled()
    assert '机位图' in p.inner_text('.rvPanorama')
    tap(p,'changes:3')
    assert '机位图' in p.inner_text('#rvChangeLine')
    Player(p).key('#rvRestoreRange','Home')
    assert '渡船' in p.inner_text('#rvChangeLine')
    Player(p).key('#rvRestoreRange','End')
    assert '后窗' in p.inner_text('#rvChangeLine')


def early(p):
    p.evaluate("""()=>{
      evidence({camera:true,past:true}); QCWorld.enter('room');QCWorld.act('board')
    }""")
    scene(p,'room')
    assert not p.is_visible('#rvPanel [data-w="walk:ferry"]')
    tap(p,'changes:3')
    assert not p.is_visible('#inside [data-w=past]'),'只看过图袋，叠看却可直接登船'
    assert p.is_visible('#inside [data-w="page:photo"]')
    tap(p,'page:photo');Player(p).route('photo')
    assert not p.evaluate('S.river.scene')
    p.evaluate("QCWorld.enter('room');QCWorld.act('depart')")
    assert not p.is_visible('#rvPanel [data-w="walk:ferry"]')
    assert p.is_visible('#rvPanel [data-w="page:photo"]')
    for loc in ['ferry','past']:
        p.evaluate("loc=>{QCWorld.enter('room');QCWorld.enter(loc)}",loc)
        Player(p).route('photo')
        assert not p.evaluate('S.river.scene')
    assert p.evaluate("QCWorld.canBoard({...S,ending:'xs'})")


def magnify(p):
    p.evaluate("""()=>{
      evidence({path:true,l62:true,catalog:true,consent:true,sync:true,terms:true,cut:true},false,'xs');
      QCWorld.enter('room');QCWorld.act('board')
    }""")
    t=Player(p)
    for i,(x,y) in enumerate([(224,109),(319,185),(142,139),(359,127),(395,99),(337,169)],1):
        tap(p,'restoreView:'+str(i))
        tap(p,'changes:'+str(i))
        assert p.is_visible('.rvPierDetail summary')
        assert not p.is_visible('#rvDetail')
        assert p.evaluate("""([x,y])=>{
          const s=document.querySelector('.rvNewView i').style;
          const pos=(n,r)=>parseFloat(n)*r/100;
          return x>pos(s.left,480)&&x<pos(s.left,480)+pos(s.width,480)
              &&y>pos(s.top,270)&&y<pos(s.top,270)+pos(s.height,270)
        }""",[x,y]),i
        t.key('.rvPierDetail summary','Enter')
        assert p.is_visible('#rvDetail')
        for key,src in [('Home','rvPrior'),('End','rvPresent')]:
            t.key('#rvRestoreRange',key)
            assert p.evaluate("""id=>{
              const z=document.getElementById('rvDetail'),m=document.querySelector('.rvNewView i').style;
              const x=Math.round(parseFloat(m.left)*4.8),y=Math.round(parseFloat(m.top)*2.7);
              const expected=crop(document.getElementById(id),x,y,z.width,z.height);
              return crop(z,0,0,z.width,z.height).every((v,i)=>v===expected[i])
            }""",src),(i,src)
        assert p.evaluate("""()=>{
            const inside=document.getElementById('inside');
            return inside.scrollWidth<=inside.clientWidth+3
        }""")
        assert p.evaluate("""()=>{
            const popup=document.getElementById('popup').getBoundingClientRect();
            return ['#rvDetail','#rvNextChange','#rvPrevChange'].every(sel=>{
              const r=document.querySelector(sel).getBoundingClientRect();
              return r.top>=popup.top && r.bottom<=popup.bottom
            })
        }"""),'展开的局部与叠看手柄无法同时看到'
        if i==4 and '--screens' in sys.argv:
            p.screenshot(path=OUT/f'lens_layer_detail_{p.viewport_size["width"]}.png')
        t.key('.rvPierDetail summary','Space')
        assert not p.is_visible('#rvDetail')
        p.keyboard.press('Escape')
        p.wait_for_function("i=>document.activeElement.dataset.w==='changes:'+i",arg=i)


def provenance(p):
    p.evaluate("QCWorld.enter('room')")
    cases=[
        ({'path':1,'memberSlip':'claim-1','number':1},False,'取片留言',['面馆回单','L62 印样']),
        ({'path':1,'number':1,'memberSlip':'errata','l62':1},False,'L62 印样',['取片留言','面馆回单']),
        ({},True,'面馆回单',['取片留言','L62 印样'])
    ]
    for clues,receipt,source,wrong in cases:
        p.evaluate("args=>{evidence(...args);QCWorld.act('board')}",[clues,receipt])
        tap(p,'restoreView:2')
        data=p.locator('.rvPanorama').inner_text()
        assert source in data and all(word not in data for word in wrong),data
        refs=p.locator('#rvPanel .rvPoints').text_content()
        assert source in refs and all(word not in refs for word in wrong),refs


def privacy(p):
    p.evaluate("""()=>{
      evidence({path:true,l62:true,catalog:true,consent:true,sync:true,terms:true,cut:true},false,'xs');
      QCWorld.enter('room');QCWorld.act('board')
    }""")
    assert p.locator('[data-w="restoreView:6"]').is_enabled()
    assert all(s not in p.locator('#rvPanel').inner_html() for s in ('毛豆','七秒','私信','来信','listenDesk'))
    for idx in (6,5):
        tap(p,'restoreView:'+str(idx));tap(p,'changes:'+str(idx))
        content=p.locator('#inside').inner_html()
        assert all(s not in content for s in ('毛豆','私信','七秒','listenDesk','windowTape','reelReplay')),content[-450:]
        Player(p).cmd('close')
    assert p.evaluate("""()=>{
      S.track.saved={start:48,end:56,offset:37};
      const lost=QCWorld.restored();
      S.track.saved=null;S.guest=true;
      const guest=QCWorld.restored();S.guest=false;
      return !lost[5]&&!lost[6]&&guest.slice(1).every(x=>!x)
    }""")


if __name__=='__main__':
    cases=[k for k in sys.argv[1:] if not k.startswith('--')] or ['sources','signatures','pixels','independent','pins','archive','early','provenance','privacy','magnify','last_light']
    bad=[]
    with browser_pool():
        for test in cases:
            try:
                with game(*((390,844) if '--phone' in sys.argv else (1280,720)),has_touch='--phone' in sys.argv) as page:
                    page.evaluate(BOOT)
                    globals()[test](page)
                print('LAYERS',test,'PASS',flush=True)
            except AssertionError as err:
                print('LAYERS',test,'FAIL',err,flush=True)
                bad.append(test)
    assert not bad,bad
