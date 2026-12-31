"""七站的固定样帖、精简预览和原帖。python -B tests/reading_city.py [--scan]"""
import sys
from play import game, browser_pool, Player
from reading_workbench import arrive, visible_text
from dawn_pages import measure_all

# 刻意固定在 a5aa1c2 每个站点选中的十篇。不要按新版字数更换文章。
SAMPLE = """
pktFirst pawTag trnAsk dplCover abcAsk lgnAsk dplInk lkrBench blbZero wbkAsk
btlFloatPic trnStamps pxdCard votPlans lioStill sbtStill kalCut bkpPane wbkLamp imeBird
guest choStrip jukShoe tosWindow cbxWing nwsWindow kalShow sodBottle oacChairs umbReel
clnErr clnNews lexFood lioSole ocmFair pedPie inkbTad shtDay dyrPlate lioAsk
hutpit typTongs plumuncle dplEdge hutmap waniWash glwHome dlxHut dyrDot jukKey
imeName pxdRoll movKitchen drfFlow tgmBox retire dplPouch sodEast wndCart slvLesson
wveThumb frqBasket hctTrim imeTin blbAir grtTape reusignal tosMic wedClip mlkTips
""".split()


def post(p):
    arrive(p, 'pktTin')
    t = Player(p)
    original = p.evaluate('R.pktTin.text')
    first = visible_text(p)
    assert len(first) <= 110, first
    assert '明天就带炒饭' in first and '能放什么？' in first and '电子宠物' in first
    assert '2015' in first and '2007' in first
    assert '近况与好友' not in first and '留脚印' not in first
    t.key('.qr-menu > summary', 'Enter')
    assert p.is_visible('.qr-menu [data-act=greet]') and p.is_visible('.qr-menu [data-act=profile]')
    t.key('.qr-menu > summary', 'Enter')
    t.key('.lead .by .qr-date > summary', 'Space')
    assert '17:21' in p.inner_text('.lead .by')
    assert p.is_visible('.lead .by-date[data-go=almanac]')
    t.key('.lead .by .qr-date > summary', 'Enter')
    t.key('.qr-talk > summary', 'Space')
    assert original in p.inner_text('#paper') and p.is_visible('.reply')
    t.key('.qr-talk > summary', 'Enter')
    t.cmd('clip', 'pktTin')
    assert original in p.inner_text('#paper')
    assert p.evaluate("S.clips.some(c=>c.id==='pktTin')") and p.evaluate('checkState(S)')
    t.find('他带两样炒的')
    assert p.is_visible('#r-pktTin mark') and original in p.inner_text('#r-pktTin')
    assert not p.is_visible('#r-pktTin .qr-preview')


def scan(p):
    rows = measure_all(p)
    assert len(rows) >= 1142 and len(set(SAMPLE)) == 70
    def stats(keys):
        values = sorted(rows[k]['total'] for k in keys)
        return (values[(len(values)-1)//2], values[int(.95*(len(values)-1))])
    median, high = stats(rows)
    sampled = stats(SAMPLE)[0]
    print(p.viewport_size['width'], len(rows), median, high, sampled, flush=True)
    assert median <= 115 and high <= 155 and sampled <= 115
    bad = [k for k, row in rows.items() if row['dx'] > 1 or len(row['pri']) > 1 or not row['total']]
    assert not bad, bad


if __name__ == '__main__':
    with browser_pool():
        for w,h in [(1366,768), (390,844)]:
            def fresh():
                return game(w,h,story=True,reduced_motion='reduce',is_mobile=w==390,has_touch=w==390)
            with fresh() as page:
                post(page)
            if '--scan' in sys.argv:
                with fresh() as page:
                    scan(page)
            print('POST PASS',w,flush=True)
