"""python -B tests/dawn_sites.py [--shots] [--all]  离线检查七站、原楼和支线读法。"""
import sys
from play import OUT, Player, browser_pool, game
from refit_reading import settings, visit, SITES


def evidence(page, name, size):
    if '--shots' in sys.argv:
        folder = OUT / 'dawn' / 'sites'
        folder.mkdir(parents=True, exist_ok=True)
        page.locator('#paper').screenshot(path=folder / f"{page.viewport_size['width']}-{size}-{name}.png")
    assert page.evaluate('paper.scrollWidth<=paper.clientWidth+1'), (name, size, page.viewport_size)


def original_type(page):
    short = page.evaluate("""()=>{
        const all=paper.querySelectorAll('.lead .quote-text,.lead .by time,.lead details blockquote');
        return [...all].filter(b=>b.checkVisibility()&&parseFloat(getComputedStyle(b).fontSize)<16.99*S.size)
            .map(b=>[here().id,b.tagName,b.className,getComputedStyle(b).fontSize]);
    }""")
    assert not short,short
    assert page.evaluate('paper.scrollWidth<=paper.clientWidth+1'), page.evaluate('here().id')


def front_pictures(page, site):
    # 门牌用屋主提过的实物，晚报版样取送报车和面摊的原景。图和标题共用一个入口。
    keys = {'home':{'nctBean':'nct','hutwaves':'frq','kpsSill':'kpsSill'},
            'press':{'pedRide':'ped','ndlMarket':'ndl'}}[site]
    pictures = page.evaluate("""()=>{
        const entries=paper.querySelectorAll('.guide > .g-list > button[data-go]');
        const found={};
        for(const entry of entries) {
            const photo=entry.querySelector('canvas[data-impression]');
            if (!photo || !photo.checkVisibility()) continue;
            const rect=photo.getBoundingClientRect(),box=entry.getBoundingClientRect();
            const pixels=photo.getContext('2d').getImageData(0,0,photo.width,photo.height);
            if(new Set(new Uint32Array(pixels.data.buffer)).size<12||rect.width<104||
                rect.width/rect.height<photo.width/photo.height-.06||
                rect.width/rect.height>photo.width/photo.height+.06||
                rect.left<box.left||rect.right>box.right||rect.bottom>box.bottom)continue;
            found[entry.dataset.go]=photo.dataset.impression;
        }
        return found;
    }""")
    assert pictures == keys,(site,pictures)
    t=Player(page)
    target=next(iter(keys))
    link=page.locator(f'.guide > .g-list > [data-go="{target}"]')
    link.locator('canvas[data-impression]').click()
    t.route(target)
    t.cmd('back')
    assert link.evaluate('el=>document.activeElement===el')


def portals(page, size):
    t = Player(page)
    for site in SITES:
        visit(page, site)
        evidence(page, site, size)
        # 目录前先列一个切题的入口，街坊海报随同栏目展开。
        before = page.evaluate(r"""()=>{
            const list=paper.querySelector('.g-list'), top=paper.getBoundingClientRect().top;
            const first=list.querySelector('[data-go]:not(.jump)');
            const header=[...paper.querySelectorAll('.site-mast,.lead,.g-tools,.g-tabs')]
                .filter(el=>!el.parentElement.closest('.g-tools'));
            const controls=header.flatMap(el=>[...el.querySelectorAll('button,summary,select')])
                .filter(b=>!b.closest('details:not([open]) > :not(summary)')&&b.getClientRects().length);
            return [Math.round(list.getBoundingClientRect().top-top),controls.length,
                header.reduce((sum,el)=>sum+el.innerText.replace(/\s/g,'').length,0),
                Math.round(first.getBoundingClientRect().top-top)];
        }""")
        print(site, page.viewport_size['width'], size, before, flush=True)
        assert not page.is_visible('.sf-card'), site
        assert not page.is_visible('.guide ~ .qr-end [data-act=top]'), site
        if site == 'pic':
            assert page.is_visible('.guide [data-go=now] canvas'), '图床首页直接看得到昨日投稿'
        items=page.locator('.g-list > :is(.g-row,button[data-go]):visible')
        assert 2 <= items.count() <= 4, (site, '首页先看置顶和近况',items.count())
        assert before[3] + 45 < page.evaluate('paper.clientHeight'), (site, before)
        if size == 1 and page.viewport_size['width'] >= 1280:
            assert before[0] < 270 and before[1] <= 8, (site, before)
            if site in ('home','press'):
                front_pictures(page,site)
        if size == 1 and site in ('home','press'):
            assert page.locator('.qr-rest > summary').evaluate(
                'el=>el.getBoundingClientRect().bottom<=paper.getBoundingClientRect().bottom'),site
        t.key('.qr-picks > summary', 'Enter')
        assert page.locator('.sf-card:visible').count() == 3, site
        evidence(page, site + '-open', size)
        t.key('.qr-picks > summary', 'Space')
        t.key('.guide .qr-rest > summary', 'Enter')
        assert items.count() >= 12, (site, '其余栏目应能一次展开')
        assert page.is_visible('.guide [data-act=guidePage]'), site
        assert page.evaluate('paper.scrollWidth<=paper.clientWidth+1')
        t.key('.guide .qr-rest > summary', 'Space')
        t.key('.qr-intro > summary', 'Enter')
        assert page.is_visible('.qr-intro .signed') and page.is_visible('.qr-intro time')
        assert page.inner_text('.qr-intro .quote-text') == page.evaluate('P[here().id].text')
        original_type(page)
    visit(page, 'forum')
    t.key('.qr-excerpts', 'Enter')
    owner = page.locator('.g-owner [data-go]').first
    owner_id = owner.get_attribute('data-go')
    owner.press('Enter')
    t.route(owner_id)
    t.cmd('back')
    assert owner.evaluate('el=>document.activeElement===el'), '返回原目录的署名'
    assert page.is_visible('.g-row .g-recent')
    t.key('.qr-rest > summary','Enter')
    item=page.locator('.qr-rest .g-title').first
    item.press('Enter')
    t.cmd('back')
    assert item.is_visible() and item.evaluate('el=>document.activeElement===el')
    t.key('.qr-options > summary','Enter')
    page.select_option('.g-year','2008')
    assert not page.is_visible('.qr-rest') and page.is_visible('.g-list .g-title')


def narrow(page):
    # 320 像素时不把“目录”、“旧刊”、“在水一方”拆到下一行。
    for size in (1,2):
        settings(page,size=size)
        for site,words in [('press',['旧刊','在水一方']),('room',['开放','目录'])]:
            visit(page,site)
            evidence(page,site,size)
            assert page.locator('.qr-portal h1').evaluate("""(h,words)=>{
                const r=document.createRange(),text=h.firstChild;
                return words.every(word=>{
                    const i=text.data.indexOf(word);
                    if(i<0)return false;
                    r.setStart(text,i);
                    r.setEnd(text,i+word.length);
                    return r.getClientRects().length===1;
                });
            }""",words),(site,size)


def sources(page, size):
    t = Player(page)
    for name in ['stool', 'frqCut', 'pgrBook', 'ponyPress', 'rlyLine', 'hut3', 'abcLesson']:
        visit(page, name)
        evidence(page, name, size)
        if name == 'stool':
            assert page.inner_text('.lead').count('后来补入 · 2008 年原页') == 1
            for dest in ('show', 'stlLost'):
                assert '后来补入' in page.locator(f'.lead [data-go="{dest}"]').get_attribute('aria-label')
            assert not page.locator('.lead [data-go="quote"]').get_attribute('aria-label')
        if name == 'abcLesson':
            t.key('.qr-source > summary', 'Enter')
            assert page.is_visible('.qr-source .quote-text') and page.is_visible('.qr-source blockquote')
            assert page.is_visible('.qr-source .signed') and page.is_visible('.qr-source time')
            assert page.is_visible('.lead [data-go=abcWood]')
            original_type(page)
            continue
        assert page.locator('.lead .quote-text').evaluate('el=>parseFloat(getComputedStyle(el).fontSize)>=17*S.size')
        if name == 'hut3':
            t.key('.qr-house > summary', 'Enter')
            assert page.is_visible('.qr-home .jump') and page.is_visible('.qr-home [data-act=profile]')
            continue
        if name == 'stool':
            continue
        tile = page.locator('.lead .qr-picture[data-go]')
        target = tile.get_attribute('data-go')
        assert page.locator(f'.lead [data-go="{target}"]').count() == 1, (name, target)
        assert tile.locator('canvas').is_visible()
        if name == 'frqCut':
            assert '重放完整的三回' in tile.inner_text() and '后来补入 · 2021 年原页' in tile.inner_text()
            t.key('.qr-readon', 'Enter')
            assert page.inner_text('.lead .quote-text') == page.evaluate('P.frqCut.text')
            t.key('.qr-more > summary', 'Space')
            t.key('.lead [data-go=frqFruit]', 'Enter')
            t.cmd('back')
            assert page.is_visible('.qr-later') and page.is_visible('.qr-more[open]')
            assert page.locator('.lead [data-go=frqFruit]').evaluate('el=>document.activeElement===el')
        tile.press('Enter')
        t.route(target)
        t.cmd('back')
        assert tile.evaluate('el=>document.activeElement===el'), (name, '返回图片')
    assert page.evaluate('checkState(S)&&!S.clues.path&&!S.clues.only&&!S.ending')


def original_floor(page):
    t = Player(page)
    visit(page, 'reprint')
    assert not page.is_visible('#r-reprint-1'), '网摘下的闲聊默认收起'
    t.key('.qr-full', 'Enter')
    assert page.is_visible('#r-reprint-1')
    t.find(page.inner_text('#r-reprint-1 .quote-text')[:12])
    assert page.locator('#r-reprint-1.located mark').is_visible()
    visit(page, 'photo', {'full':True})
    t.link('imprRun', '#r-photo-4 ')
    t.link('imprLight')
    t.route('imprLight')
    assert page.is_visible('.imprFrame') and not t.active('past')
    visit(page, 'frqCut')
    t.key('.qr-full', 'Enter')
    query = page.inner_text('#r-frqCut-1 .quote-text')[:12]
    t.find(query)
    row = page.locator('#r-frqCut-1.located')
    assert row.locator('mark').is_visible()
    author = row.locator('.signed')
    author.press('Enter')
    t.cmd('back')
    assert row.locator('mark').is_visible() and author.evaluate('el=>document.activeElement===el')
    page.reload()
    assert row.locator('mark').is_visible() and page.evaluate('checkState(S)')


def embedded(page, size):
    for name, panel in [('stlBook','.stlBook'), ('stlSoup','.stlTrade'),
                        ('movTags','.movLabels'), ('sgnBook','.sgn-board')]:
        visit(page, name)
        assert page.is_visible(panel) and page.is_visible(panel+' button')
        assert not page.is_visible('.lead > .qr-action > .qr-next'), name
        assert not page.is_visible('.lead > .quote-text'), name
        evidence(page, name, size)
        Player(page).key('.qr-source > summary','Space')
        assert page.inner_text('.qr-source .quote-text') == page.evaluate('P[here().id].text')
        assert page.is_visible('.qr-source .signed') and page.is_visible('.qr-source time')
        original_type(page)
        assert page.is_visible(panel) and page.evaluate('checkState(S)')


def census(page):
    counts = page.evaluate("""()=>{
        const issues=[],counts={pages:0,photos:0,duplicates:0,originals:0};
        for(const [id,p] of Object.entries(P)){
            if(!pageAllowed(p))continue;
            S.tabs=[freshTab(id,{full:true})];S.active=0;render();
            const lead=paper.querySelector('.qr-focus .lead');
            if(!lead)continue;
            counts.pages++;
            for(const picture of lead.querySelectorAll('.qr-picture[data-go]')){
                counts.photos++;
                const dest=picture.dataset.go;
                const links=[...lead.querySelectorAll('[data-go]')].filter(el=>el.dataset.go===dest);
                if(links.length>1)counts.duplicates++;
                if(!picture.querySelector('canvas')||!picture.getClientRects().length||
                    picture.scrollWidth>picture.clientWidth+2)issues.push([id,dest]);
            }
            const origin=lead.querySelector('.qr-source,.qr-intro');
            if (origin) {
                origin.querySelector('summary').click();
                counts.originals++;
                for (const el of origin.querySelectorAll('.quote-text,.by time,blockquote')) {
                    if(el.checkVisibility() && parseFloat(getComputedStyle(el).fontSize)<16.99*S.size)
                        issues.push([id,'字号',el.tagName,getComputedStyle(el).fontSize]);
                }
                if (origin.scrollWidth>origin.clientWidth+2 || paper.scrollWidth>paper.clientWidth+1)
                    issues.push([id,'展开后横溢',origin.clientWidth,origin.scrollWidth]);
            }
        }
        return {counts,issues};
    }""")
    print(counts, flush=True)
    assert counts['counts']['photos'] > 250 and not counts['counts']['duplicates'] and not counts['issues']


if __name__ == '__main__':
    with browser_pool():
        for width, height in [(1280,720),(390,844)]:
            with game(width, height, is_mobile=width<500, has_touch=width<500, reduced_motion='reduce') as p:
                for size in [1,2]:
                    settings(p, size=size)
                    portals(p, size)
                    sources(p, size)
                    embedded(p, size)
                original_floor(p)
        with game(320,675,is_mobile=True,has_touch=True) as p:
            narrow(p)
        if '--all' in sys.argv:
            with game() as p:
                settings(p)
                census(p)
        print('七站目录、署名、补链、原楼与支线入口通过')
