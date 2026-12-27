"""同一张投稿在各入口的源图、取景和屏幕颜色。全新离线浏览器，不写玩家档。"""
import base64
import sys
from play import game, browser_pool, Player
from refit_ticket import begin, snap, address


def visible_photo(p, selector, key, scroll=False):
    frame=p.locator(selector).first
    if scroll:
        frame.scroll_into_view_if_needed()
    shot=base64.b64encode(p.screenshot(scale='css')).decode('ascii')
    # 仅比较画布像素会漏掉 object-fit 裁切、便签遮挡。把票面或黄雨衣投影到实际截图。
    probe=frame.evaluate("""async (c,[key,shot])=>{
        const r=c.getBoundingClientRect(),s=getComputedStyle(c);
        const image=new Image();
        image.src='data:image/png;base64,'+shot;
        await image.decode();
        const check=document.createElement('canvas');
        check.width=image.width;check.height=image.height;
        const ctx=check.getContext('2d');
        ctx.drawImage(image,0,0);
        let sx=r.width/c.width,sy=r.height/c.height;
        if(s.objectFit==='contain')sx=sy=Math.min(sx,sy);
        if(s.objectFit==='cover')sx=sy=Math.max(sx,sy);
        const [u,v]=s.objectPosition.split(' ').map(x=>parseFloat(x)/100);
        const x=r.x+(r.width-c.width*sx)*u,y=r.y+(r.height-c.height*sy)*v;
        const old=key==='old';
        const [cx,cy,w,h]=old?[328,104,19,22]:[key==='R'?218:129,133,32,13];
        const data=ctx.getImageData(Math.round(x+cx*sx),Math.round(y+cy*sy),
            Math.max(1,Math.round(w*sx)),Math.max(1,Math.round(h*sy))).data;
        let seen=0;
        for(let i=0;i<data.length;i+=4){
            const [a,b,d]=[data[i],data[i+1],data[i+2]];
            if(old?a>230&&b>163&&b<221&&d<72:a>186&&b<78&&d<104)seen++;
        }
        return {same:c.toDataURL()===imgSets[key].toDataURL(),
            whole:x>=-1&&y>=-1&&x+c.width*sx<=image.width+1&&y+c.height*sy<=image.height+1,
            undistorted:Math.abs(sx-sy)<.015,colour:seen*4/data.length,
            box:[x,y,r.width,r.height].map(Math.round),fit:s.objectFit};
    }""",[key,shot])
    assert probe['same'] and probe['whole'] and probe['undistorted'], (selector,key,probe)
    assert probe['colour']>(.60 if key=='old' else .20), (selector,key,probe)


def choose_wall(p, key):
    t=Player(p)
    target='old' if key=='old' else 'now'
    if p.viewport_size['width']<600:
        p.locator(f'.ticketMedia [data-act=wall][data-val={target}]').tap()
        p.locator('#main [data-act=hide]:visible').first.tap()
    else:
        t.cmd('wall',target)
        t.cmd('hide',area='#main ')
    assert p.evaluate('S.hidden && S.wall')==target
    snap(p,'wall'+key+str(p.viewport_size['width']))
    visible_photo(p,'#sky',key)
    p.reload()
    assert p.evaluate('S.wall')==target
    visible_photo(p,'#sky',key)
    t.cmd('hide',area='#tray ')


def route(p,side):
    t=Player(p)
    begin(p,side)
    visible_photo(p,'#view canvas',side)
    t.link('pic')
    visible_photo(p,'.guide [data-go=now] canvas',side,scroll=True)
    t.link('now','.guide ');t.route('now')
    visible_photo(p,'#r-now .media canvas',side)
    snap(p,'preview'+side+str(p.viewport_size['width']))
    t.cmd('zoom','now','#r-now .ticketMedia > ')
    visible_photo(p,'#zoomImage canvas',side)
    t.cmd('close');t.link('photo');t.cmd('whole','photo')
    visible_photo(p,'#r-photo .media canvas',side,scroll=True)
    t.link('now','#r-photo ')
    visible_photo(p,'#r-now .media canvas',side)
    choose_wall(p,side)
    for name in ['old','offline']:
        address(t,name)
        visible_photo(p,'#r-'+name+' .media canvas','old',scroll=True)
        t.cmd('zoom','old',f'#r-{name} .ticketMedia > ')
        visible_photo(p,'#zoomImage canvas','old')
        t.cmd('close')
    choose_wall(p,'old')
    address(t,'now')
    assert p.evaluate('S.side')==side
    visible_photo(p,'#r-now .media canvas',side)
    t.cmd('wall','now')
    address(t,'gallery')
    t.cmd('galReset')
    assert p.evaluate("S.wall==='sky' && !document.querySelector('#sky[data-ticket-wall]') && !document.querySelector('#sky').style.getPropertyValue('--ticket-sky')")


def cuttings(p):
    t=Player(p)
    begin(p)
    for key,x,y in [('now',335,94),('old',337,89)]:
        if key=='old':
            t.cmd('close');t.link('quote')
        t.cmd('zoom');t.cmd('crop')
        img=p.locator('#zoomImage')
        r=img.bounding_box()
        img.click(position={'x':(x+.5)*r['width']/432,'y':(y+.5)*r['height']/182})
        assert p.is_visible('.scrap')
    snap(p,'cuttings')
    t.cmd('pin',1);t.cmd('pin',0)
    snap(p,'pairedCuts')
    for card in p.locator('.pin-stage .scrap').all():
        note=card.inner_text()
        assert '取样点' in note and '288 × 122' in note, note
        assert card.locator('canvas').evaluate("""el=>{
            const sample=document.createElement('canvas');
            sample.width=432;sample.height=182;
            const ctx=sample.getContext('2d');
            ctx.imageSmoothingEnabled=false;
            ctx.drawImage(imgSets[el.dataset.image==='1'?'old':'R'],144,50,288,122,0,0,432,182);
            return sample.toDataURL()===el.toDataURL()
        }""")
    assert p.locator('.pin-stage .scrap').count()==2
    assert p.locator('#inside').evaluate('el=>el.scrollWidth<=el.clientWidth+1')


if __name__=='__main__':
    with browser_pool():
        parts=[x for x in sys.argv[1:] if not x.startswith('--')]
        if not parts or 'cuttings' in parts:
            with game(1280,720,story=True,reduced_motion='reduce') as p:
                cuttings(p)
            print('TICKET PHOTOS PASS cuttings',flush=True)
        for name,w,h,side in [('wide',1280,720,'R'),('phone',390,844,'R'),
                              ('left',1280,720,'L'),('narrow',320,640,'L')]:
            if parts and name not in parts:
                continue
            with game(w,h,story=True,has_touch=w<600,is_mobile=w<600,
                      reduced_motion='reduce' if side=='L' else 'no-preference') as p:
                route(p,side)
            print('TICKET PHOTOS PASS',name,flush=True)
