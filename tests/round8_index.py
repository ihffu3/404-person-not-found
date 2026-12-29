"""交班前后从论坛索引读回每个公开楼层，不能跨路线借楼。"""
from play import Player, game, browser_pool
from refit_ending import old_copy


def forum(t, tag, guest=False):
    p=t.p
    t.url('bbs.qc')
    t.route('forum')
    assert p.evaluate('!!S.guest') is guest
    for key in ('seek', 'copies'):
        row=p.locator(f'.g-row:has(.g-title[data-go={key}])')
        if key=='copies' and not row.count():
            p.select_option('.g-year','2011')
        extra=(tag in ('cs','ch') if key=='seek' else tag=='ch')
        data=p.evaluate('k=>P[k].rows.filter(pageAllowed).map(r=>r.id)',key)
        assert key+'-end' not in data
        count=len(data)+int(extra)
        shown=row.locator('.g-number').text_content()
        assert str(count)==shown, (tag,key,guest,shown,count)
        assert row.locator('.g-number').get_attribute('aria-label')==f'{count} 条回帖'
        recent=row.locator('.g-recent')
        if not extra:
            assert recent.get_attribute('data-go')==data[-1]
            continue
        day,author,phrase=(('2023-08-18','三块五','我爸拿尺子') if key=='copies' else
            ('2023-08-17 22:21','二两冰','找着了。谢谢大家。') if tag=='cs' else
            ('2024-08-16 20:16','二两冰','还找。'))
        assert day in recent.get_attribute('aria-label')
        assert recent.locator('time').inner_text()==day[:10] and author in recent.inner_text()
        recent.press('Enter')
        t.route(key)
        for _ in range(2):
            reply=p.locator(f'#r-{key}-end.located')
            assert p.evaluate('here().anchor')==key+'-end'
            assert reply.is_visible() and phrase in reply.inner_text()
            assert f'{count+1} 楼' in reply.inner_text()
            p.wait_for_function("""id=>{
                const a=document.getElementById(id).getBoundingClientRect(),b=paper.getBoundingClientRect()
                return a.bottom<=b.bottom+1 && a.top>=b.top-1
            }""",arg='r-'+key+'-end')
            p.reload()
        t.cmd('back')
        t.route('forum')
        assert row.locator('.g-number').text_content()==shown
        assert p.evaluate('k=>P[k].rows.filter(pageAllowed).map(r=>r.id)',key)==data


def check(tag):
    with game(*( (390,844) if tag in ('ch','xs') else (1366,768) ),pure=True) as p:
        p.set_default_timeout(6500)
        t=Player(p)
        old_copy(t)
        forum(t,'')
        t.cmd('back')
        t.route('release')
        t.enter('public',tag[0])
        t.enter('envelope',tag[1])
        t.enter('preview')
        t.enter('seal')
        t.route('correction')
        forum(t,tag)
        t.url('nav.qc/correction')
        t.enter('guestSearch')
        forum(t,tag,True)
        print('forum',tag,'index, latest post, archive, guest passed')


if __name__=='__main__':
    import sys
    with browser_pool():
        for tag in sys.argv[1:] or ('cs','ch','xs','xh'):
            check(tag)
