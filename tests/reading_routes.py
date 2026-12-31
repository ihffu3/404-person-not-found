"""七站定样，逐帖走一次来源、原件、主入口与后退。python -B tests/reading_routes.py"""
import sys
from collections import Counter
from play import game, browser_pool, Player
from reading_city import SAMPLE
from reading_workbench import arrive


def audit(p, keys):
    t=Player(p)
    arrive(p,'pktTin')
    errors=[]
    tally=Counter()
    for k in keys:
        try:
            # 依次从地址栏直达。只换当前页面，不注入阅读、收件或完成标记。
            t.url(p.evaluate("k=>address(k)",k))
            t.route(k)
            p.wait_for_timeout(48)
            item=p.evaluate("""k=>{
              const a=paper.querySelector('.lead'),r=R[k];
              const buttons=[...a.querySelectorAll('[data-go]:not(.signed,.by-date)')].filter(n=>
                n.offsetWidth&&!n.closest('.by,details:not([open])'));
              const link=buttons.find(b=>b.matches('.qr-next,.qr-postcard'))||buttons[0];
              const extra=a.querySelector(':scope>details[data-expand] summary');
              return {who:a.querySelector('.signed')?.innerText,author:r.author,day:r.at.slice(0,10),
                date:a.querySelector('.by')?.innerText,at:r.at,txt:r.text,site:r.site,full:r.detail,
                extra:extra?.innerText, dest:link?.dataset.go, label:link?.innerText,
                preview:!!a.querySelector('.qr-preview'), stamp:!!a.querySelector('.qr-date')};
            }""",k)
            assert item['author'] in item['who'],('author',item['who'])
            assert item['day'] in item['date'].replace('.','-'),('date',item['date'])
            if item['stamp']:
                t.key('.lead .qr-date > summary','Enter')
                assert item['at'][11:16] in p.inner_text('.lead .by'),item['at']
                t.key('.lead .qr-date > summary','Space')
            if item['extra']:
                assert item['extra'] not in ('展开全文','查看详细参数'),item['extra']
                t.key('.lead > details[data-expand] > summary','Enter')
                assert item['full'].strip() in p.inner_text('.lead')
            if item['preview']:
                assert p.is_visible('.qr-talk>summary')
                t.key('.qr-talk > summary','Enter')
                assert not p.is_visible('.lead .qr-preview')
            if p.is_visible('.lead .qr-readon[aria-expanded=false]'):
                t.key('.lead .qr-readon','Enter')
            assert item['txt'].strip() in p.inner_text('.lead'),('quote',p.inner_text('.lead')[:65])
            dest=item.get('dest')
            if k in ('hutpit','plumuncle','typTongs'):
                # 三篇小屋随笔的入口是屋主自己。点名片去看第一位好友，再原路退回。
                t.key('.lead .by .signed','Enter')
                assert p.is_visible('.qr-menu[open] [data-act=profile]:focus')
                dest=p.locator('.qr-home [data-go]').first.get_attribute('data-go')
                selector=f'.qr-home [data-go="{dest}"]:visible'
            else:
                assert dest,('missing',p.inner_text('.lead')[-58:])
                selector=f'.lead [data-go="{dest}"]:visible'
            t.key(selector,'Enter')
            assert p.evaluate("([k,d])=>here().id!==k||here().anchor===d||!!document.querySelector('#popup')?.offsetWidth",[k,dest]),dest
            if p.is_visible('#popup'):
                t.enter('close')
            if p.evaluate("k=>here().id!==k||here().anchor!=null",k):
                t.enter('back')
            t.route(k)
            p.wait_for_timeout(86)
            assert p.is_visible(selector),dest
            if item['preview']:
                assert p.is_visible('.qr-talk[open]') and item['txt'].strip() in p.inner_text('.lead')
            assert p.evaluate('checkState(S) && paper.scrollWidth<=paper.clientWidth+1')
            tally[item['site']]+=1
        except Exception as e:
            errors.append((k,str(e)[:106]))
            if p.is_visible('#popup'):t.cmd('close')
    print(p.viewport_size['width'],sum(tally.values()),dict(tally),errors,flush=True)
    return errors


if __name__=='__main__':
    failed=[]
    with browser_pool():
        for w,h in ((1366,768),(390,844)):
            with game(w,h,story=True,reduced_motion='reduce',is_mobile=w==390,has_touch=w==390) as p:
                failed.extend(audit(p,sys.argv[1:] or SAMPLE))
    assert not failed,failed
