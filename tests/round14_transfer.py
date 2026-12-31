"""上一版离线桌面的旧问句和没有连完的星图，转到本版网页、续画、再转回本版离线。"""
import json
from argparse import ArgumentParser
from pathlib import Path

from desk import backup,put
from play import FILE,Player,browser_pool
from refit_parcel import visit,w
from round4_transfer import fresh,local_site
from round9_post import draft


# 第十三轮的旧稿已写“隔着窗”。第十四轮起，没看过机位时只问候。
QUESTIONS={'wave':'隔着窗，你和拍照的人打过招呼吗？','greet':'你和拍照的人打过招呼吗？'}


def export_old(p):
    t=draft(p)
    line=p.locator('[data-w="ask:lens"]')
    text=line.inner_text().strip()
    assert text in QUESTIONS.values() and not p.evaluate('Q.lensEvidence()')
    w(p,'ask:lens')
    question=p.evaluate('S.story.parcel.question')
    assert line.get_attribute('aria-pressed')=='true' and QUESTIONS[question]==text
    t.url('dv.qc/shtRoof')
    for n in [11,5,6]:t.enter('shtNum',n)
    assert p.evaluate('S.tasks.sht.paths[0].join() === "11,5,6" && checkState(S)')
    data=backup(t)
    assert json.loads(data)['desk']['story']['parcel']['question']==question
    return data


def restore(p,data):
    t=Player(p)
    put(p,data)
    t.cmd('loadOK')
    assert p.evaluate('checkState(S) && !S.guest && !S.ending && !received("request")')
    return t


def continue_web(p,data):
    t=restore(p,data)
    t.route('shtRoof')
    for n in [11,3,2,1,9,8,11]:t.enter('shtNum',n)
    t.enter('shtRun')
    assert '那两根胡须' in p.inner_text('.sht-print')
    visit(p,'relay')
    line=p.locator('[data-w="ask:lens"]')
    question=json.loads(data)['desk']['story']['parcel']['question']
    assert p.evaluate('S.story.parcel.question')==question and not p.evaluate('Q.lensEvidence()')
    assert line.get_attribute('aria-pressed')=='true' and line.inner_text().strip()==QUESTIONS[question]
    w(p,'ask:lens')
    assert '窗' not in line.inner_text() and line.get_attribute('aria-pressed')=='false'
    w(p,'ask:lens')
    assert p.evaluate("S.story.parcel.question==='greet'")
    return backup(t)


def back_home(p,data):
    t=restore(p,data)
    p.reload()
    t.route('relay')
    assert p.evaluate("S.story.parcel.question==='greet' && S.tasks.sht.lit[0] && !S.clues.l62 && checkState(S)")
    line=p.locator('[data-w="ask:lens"]')
    assert '窗' not in line.inner_text() and line.get_attribute('aria-pressed')=='true'
    t.url('dv.qc/shtRoof')
    assert '那两根胡须' in p.inner_text('.sht-print')


def run(previous,site):
    with browser_pool() as b, local_site(site) as url:
        with fresh(b,(previous/FILE.name).resolve().as_uri()) as p:
            first=export_old(p)
        with fresh(b,url) as p:
            second=continue_web(p,first)
        with fresh(b,FILE.as_uri()) as p:
            back_home(p,second)
    print('PASS 上版离线草稿与半张星图 → 本版网页读回、续画和改信 → 本版离线再读回')


if __name__=='__main__':
    parser=ArgumentParser()
    parser.add_argument('--previous',required=True,type=Path)
    parser.add_argument('--site',required=True,type=Path)
    options=parser.parse_args()
    run(options.previous,options.site)
