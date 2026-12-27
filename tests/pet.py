"""python -B tests/pet.py  在离线 Edge 核对小蟹票位、钳子与私人进度。"""
from play import Player, game


def picture(p, selector):
    return p.locator(selector).evaluate("c=>c.toDataURL()")


def check_pet(t, pose, model='', via='pet'):
    p = t.p
    if via=='task':
        t.cmd('labTap')
    elif via=='start':
        t.cmd('start', area='#tray ')
        t.click('#petHome')
    else:
        t.key('#pet', 'Enter')
    text = p.inner_text('.petHome')
    assert (model or '白菜帮') in text and (pose or '最后一格') in text, text
    image = picture(p, '#pet canvas')
    for selector in ['.petHome canvas', '#petHome canvas']:
        assert picture(p, selector)==image, selector
    if model:
        assert picture(p, '#labTask canvas')==image
        assert model in p.get_attribute('#labTask', 'aria-label')
    else:
        assert not p.locator('#labTask').count()
    if pose:
        assert p.locator('#pet.ticket').count()==1
        assert pose in p.get_attribute('#pet', 'aria-label')
        assert p.evaluate("getComputedStyle($('pet'),'::after').content==='none'")
    assert p.evaluate("['popup','inside'].every(id=>$(id).scrollWidth<=$(id).clientWidth+1)")
    t.cmd('close')
    return image


def wardrobe():
    with game(reduced_motion='reduce') as p:
        t = Player(p)
        t.url('u.wind/cabbage')
        t.cmd('adopt')
        plain = check_pet(t, '')
        t.link('labPost')
        t.link('labMap')
        for seat in [7,8,14]:
            t.cmd('labSeat',seat)
        t.link('labCard')
        t.cmd('labFold')
        t.link('labPress')
        t.link('relayPic')
        relay = p.evaluate("address('relayPic')")
        poses = ['高高举起','抱在怀里','当成帽子']
        models = ['红豆钳','蓝尺钳','金色大钳']
        printed = {}
        for n, pose in enumerate(poses, 1):
            t.cmd('drawCrab',n)
            printed[n, ''] = check_pet(t, pose)
            assert picture(p, '[data-cell="13"]')==printed[n, '']
            t.link('labPress')
            for k, model in enumerate(models):
                t.cmd('labClaw',k)
                printed[n, model] = check_pet(t, pose, model, 'task' if k==2 else 'pet')
            if n<3:
                t.cmd('labClear')
                assert check_pet(t, pose)==printed[n, '']
            t.url(relay)
        assert len(set(printed.values())|{plain})==13
        gold = printed[3, models[2]]
        assert picture(p, '[data-cell="13"]')==gold
        t.cmd('drawCrab',1)
        assert check_pet(t, poses[0], models[2])==printed[1, models[2]]
        t.cmd('drawCrab',3)
        t.cmd('labTap')
        t.cmd('remember')
        assert picture(p, '.petHome canvas')==gold
        t.cmd('close')
        p.reload()
        assert p.evaluate("S.tasks.crabHome==='relayPic'")
        assert check_pet(t, poses[2], models[2])==gold
        t.cmd('settings', area='#tray ')
        t.cmd('rest')
        t.cmd('close')
        assert not p.is_visible('#pet') and not p.locator('#labTask').count()
        t.url('u.wind/cabbage')
        t.cmd('adopt')
        assert check_pet(t, poses[2], models[2], 'start')==gold

        private = "JSON.stringify([S.pet,S.tasks.crab,S.tasks.lab,S.tasks.crabHome])"
        before = p.evaluate(private)
        t.url('nav.qc/correction')
        t.cmd('guestSearch')
        t.url(relay)
        assert not p.is_visible('#pet') and not p.is_visible('#petHome')
        assert not p.locator('#labTask,[data-act=drawCrab],.petHome').count()
        t.cmd('exitGuest')
        assert p.evaluate(private)==before and picture(p,'#pet canvas')==gold
        t.url('u.wind/me')
        t.cmd('denMode','replay')
        t.cmd('denRun','lab')
        assert p.evaluate("Q.practicing()&&!S.pet") and not p.locator('#labTask').count()
        t.url(relay)
        t.cmd('drawCrab',1)
        assert check_pet(t, poses[0])==printed[1, '']
        t.cmd('denExit')
        assert p.evaluate(private)==before and picture(p,'#pet canvas')==gold
        p.set_viewport_size({'width':390,'height':844})
        t.cmd('settings', area='#tray ')
        t.cmd('size',2)
        t.cmd('close')
        assert not p.is_visible('#pet')
        assert check_pet(t, poses[2], models[2], 'start')==gold
        t.cmd('hide', area='#main ')
        assert p.is_visible('#pet.ticket') and not p.is_visible('#main')
        assert check_pet(t, poses[2], models[2])==gold
        t.cmd('hide', area='#tray ')
        assert p.is_visible('#main') and not p.is_visible('#pet')
        assert check_pet(t, poses[2], models[2], 'start')==gold
    print('Pet: 13 images, modal, desk, menu, stamp, rest, reload, guest, replay and phone passed')


if __name__=='__main__':
    wardrobe()
