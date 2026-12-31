// 只排已经通过访问检查的网页。保留原楼、原链接和监听器，复用浏览器的展开记录。
(() => {
  'use strict';
  const world = window.QCWorld ||= {};
  function node(tag, cls, text) {
    const el = document.createElement(tag);
    el.className = cls;
    if (text) el.textContent = text;
    return el;
  }
  function fold(v, key, cls, label, visible = false) {
    const el = node('details', cls);
    el.dataset.expand = 'reading/' + key;
    el.open = visible || !!v.open?.includes(el.dataset.expand);
    el.append(node('summary', '', label));
    return el;
  }

  // 先在原页标来源，再排版。补链没有登记添加时刻，年份只代表所指材料的年代。
  function edition(link) {
    const r=R[link.dataset.go];
    if(!r) return '站内入口';
    const year=r.at.slice(0,4);
    const published=[r.publicAt,P[r.page]?.publicAt].filter(Boolean).sort().at(-1)?.slice(0,4);
    return published && published>year ? published+' 年公开' : year+' 年原页';
  }
  function archiveNotes(sheet) {
    for(const aside of sheet.querySelectorAll('.added-links:not(.sf)')) {
      const links=[...aside.querySelectorAll('.jump[data-go]')];
      if(!links.length) continue;
      const label=aside.querySelector(':scope > span');
      const shared=new Set(links.map(edition)).size===1;
      const title='后来补入'+(shared?' · '+edition(links[0]):'');
      if(label) label.textContent=title;
      aside.setAttribute('aria-label',title);
      for(const link of links) {
        const date=edition(link);
        link.setAttribute('aria-label',(link.getAttribute('aria-label')||link.textContent)+'，后来补入，'+date);
        if(!shared) link.append(node('span','qr-link-year',date));
      }
    }
  }

  function featurePhoto(lead,id) {
    const media=lead.querySelector(':scope > .media');
    if(!media) return;
    lead.querySelector(':scope > .by')?.after(media);
    if(id!=='photo') {
      lead.classList.add('qr-album');
      return;
    }
    const link=lead.querySelector(':scope > .choices [data-go=now]');
    const cut=link?.textContent.indexOf('/');
    if(!link || link.childElementCount || cut<=0) return;
    const address=link.firstChild.splitText(cut);
    const path=node('span','qr-image-path');
    link.append(path);
    path.append(address);
  }

  // 标记取自剪贴簿，摘下、移除、读档、切换访客后都重新核对。
  function clipMarks() {
    const copies=document.querySelectorAll('#paper .by [data-act=clip]');
    if(!copies.length) return;
    const pinned=new Set(S.guest?[]:S.clips.map(item=>item.id));
    for(const button of copies) {
      const saved=pinned.has(button.dataset.val);
      if(button.classList.contains('clipped')!==saved) {
        button.classList.toggle('clipped',saved);
        button.textContent=saved?'已摘录 ＋':'＋ 摘录';
      }
      const row=button.closest('.qr-years .reply');
      if(!row) continue;
      const mark=row.querySelector('.qr-clipped');
      if(saved) {
        if(!mark) row.querySelector('summary').append(node('span','qr-clipped','已摘'));
      } else mark?.remove();
    }
  }
  Q.modules.push({clock:clipMarks});

  // 一张回执就是一层楼。年号取自当前楼层，点开后仍可读原始时间、查号和摘录。
  const turning = new WeakSet();
  function renewals(sheet, lead, v) {
    const only = lead.querySelector('[data-act=only]');
    if (!only) return;
    const viewport = sheet.closest('#paper');
    only.addEventListener('click', () => {
      if (!v.only) turning.add(v);
      viewport.scrollTop = 0;
    });
    if (!v.only) return;
    const opening = turning.delete(v);
    const rack = sheet.querySelector(':scope > .rack');
    const rows = [...sheet.querySelectorAll(':scope > .reply[data-record^="renew-"]')];
    if (!rack || !rows.length) return;
    const roll = node('section', 'qr-roll');
    const years = node('div', 'qr-years');
    const title = rack.querySelector('b');
    title.textContent = (rows.length===15?'十五年':'历年')+' · 只看楼主';
    roll.setAttribute('aria-label', '只看楼主 · 续挂记录');
    rack.classList.add('qr-caption');
    only.classList.replace('primary','jump');
    title.after(only);
    roll.append(rack, years);
    const receipt = sheet.querySelector('#r-seek-end');
    if (receipt) roll.append(receipt);
    for (const [i, row] of rows.entries()) {
      const by = row.querySelector('.by'), text = row.querySelector('.quote-text');
      const at=R[row.dataset.record].at;
      const year = at.slice(0,4);
      const entry = fold(v, row.dataset.record, 'qr-stamp', '', !opening && row.classList.contains('located'));
      const summary = entry.querySelector('summary');
      const phrase = node('span', 'quote-text');
      phrase.append(...text.childNodes);
      text.remove();
      const stamp=node('time','',at.slice(0,10).replaceAll('-','.'));
      stamp.dateTime=at.replace(' ','T');
      summary.append(stamp, phrase);
      if(i===rows.length-1) {
        const yesterday=Q.playerDay()==='2023-08-17'&&at.startsWith('2023-08-16');
        summary.append(node('span','qr-recent',(yesterday?'昨天 ':'')+at.slice(-5)));
      }
      summary.title = '查看 ' + year + ' 年的原楼';
      row.style.setProperty('--qr-index', i);
      entry.append(by);
      row.append(entry);
      years.append(row);
    }
    (lead.querySelector(':scope > .quote-text')||lead.querySelector('h1')).after(roll);
    lead.classList.add('qr-letter');
    clipMarks();
    if (!opening) return;
    if (!S.quiet) years.classList.add('qr-arrive');
    // 窄屏只滚过挡住年份的页眉。历史返回、搜索定位及结帖仍由浏览器恢复。
    const view = viewport.getBoundingClientRect(), grid = years.getBoundingClientRect();
    v.top = Math.max(0, Math.min(grid.bottom - view.bottom + 10, grid.top - view.top - 12));
    // 避免初次展开时将站牌、标题或半行原帖留在视窗上沿。
    if(v.top>0) {
      const edge=view.top+v.top;
      for(const block of [sheet.previousElementSibling,...lead.children]) {
        const rect=block?.getBoundingClientRect();
        if(rect && rect.top<edge && rect.bottom>edge && rect.bottom<=grid.top)
          v.top=Math.min(grid.top-view.top-12,rect.bottom-view.top);
      }
    }
    if (only.getBoundingClientRect().top - view.top < v.top)
      years.querySelector('summary').focus({preventScroll:true});
  }

  // 碗口扣出的两面纸。反面那家修伞摊，正是九号窗和阿芳在楼里聊的那一家。
  function roundCut(sheet,v) {
    const line=sheet.querySelector('#r-copies-4 .quote-text');
    if(!line)return;
    function print(back){
      const canvas=world.paperCanvas(132,84);
      canvas.setAttribute('aria-hidden','true');
      const {r,oval,line:l,poly,label,p,rand}=world.ink(canvas.getContext('2d'),78);
      const plum='#483048',ink='#25344e',white='#ffefc6',red='#b63a3f';
      r(0,0,132,84,'#8b4d40');
      for(let j=1;j<84;j+=14){
        r(0,j,132,2,'#613b39');
        for(let i=0;i<18;i++)r(rand(132),j+2+rand(11),3+rand(20),1,i%3?'#9a5943':'#bd7952')
      }
      for(const j of [0,1]){
        const y=19+j*35;
        oval(11,y,7,6,plum);oval(11,y,5,4,red);oval(11,y,3,2,'#d38d5b');
        l(15,y,32,38,plum,3);l(15,y,32,38,'#c8d7e0')
      }
      poly(ink,29,39,45,23,33,41,45,53);
      l(31,39,43,27,'#c3d9dc');l(31,39,42,50,'#c3d9dc');
      oval(30,39,2,2,'#e9a44d');
      oval(79,44,38,39,'#614038');oval(77,41,38,38,'#dbc99e');oval(77,40,37,37,white);
      if(back){
        label('港口快讯',77,17,11,ink);
        r(48,24,58,1,ink);r(49,26,56,1,ink);
        oval(68,60,4,4,plum);oval(68,59,3,3,white);r(64,55,5,5,white);
        l(72,60,72,30,ink,2);
        oval(72,46,21,15,red);r(50,46,44,15,white);
        poly('#f06e41',61,46,72,30,72,46);
        poly('#982640',72,30,91,42,93,46,84,46);
        l(52,46,92,46,ink);r(72,47,2,14,ink);
        oval(94,56,5,5,'#b97b28');oval(94,56,2,2,white);
        l(91,58,82,65,'#b97b28',3);r(86,63,3,4,'#b97b28')
      }else{
        // 原画只用长椅和江上的摆渡船，圆边以外不画人。
        for(let i=0;i<5;i++)r(54,15+i*3,39+rand(7),1,'#a08c79');
        r(46,30,62,27,'#ecaa84');r(46,42,62,15,'#626985');
        oval(91,37,5,5,'#fff8be');
        for(let i=0;i<24;i++)r(47+rand(52),43+rand(12),3+rand(5),1,i%2?'#eca67d':'#9584a3');
        r(61,39,17,4,plum);r(58,43,23,2,'#373950');r(63,37,13,3,white);
        for(let i=0;i<3;i++)r(64+i*4,38,2,2,ink);
        for(let i=0;i<3;i++)r(69,48+i*3,31,2,'#ffcb7d');
        for(const x of [71,95])r(x,48,2,12,plum);
        r(65,63,24,2,red);r(68,67,18,1,plum)
      }
      for(let i=0;i<92;i++)p(52+rand(49),18+rand(44),'#875d352a');
      return canvas
    }
    const clip=fold(v,'roundCut','qr-round','');
    const turn=clip.querySelector('summary');
    const front=node('span','qr-front','翻到背面'), back=node('span','qr-back','港口快讯 · 修伞配钥匙');
    front.prepend(print(false));back.prepend(print(true));
    turn.append(front,back);
    line.after(clip)
  }

  // 连续闲聊可折叠。直达原楼、搜索命中和收到新回信时仍在原位展开。
  function replies(sheet, v) {
    const rows = [...sheet.querySelectorAll(':scope > .reply[data-record]')];
    if (!rows.length) return;
    const groups = [];
    let run = [];
    function finish(caption) {
      // 长串的开头留一句引子；整页都没有链接时，末尾那位也照常露面。
      if (run.length === rows.length) run.pop();
      if (run.length >= 4 && run[0] === rows[0]) run.shift();
      if (run.length >= 2) {
        const start = run[0].querySelector('.by > span').textContent;
        const end = run.at(-1).querySelector('.by > span').textContent;
        const subject = caption||(v.id==='migrate'?'两只黄猫的留言':run.length + ' 条回复');
        const label = start.replace(' 楼', '') + '–' + end + ' · ' + subject;
        const hit = run.some(el => v.open?.includes('reading/'+el.dataset.record) || el.classList.contains('located') || el.querySelector('mark,[data-echo-target]') ||
          (!S.guest && Q.hasEcho?.(el.dataset.record)));
        const group = fold(v, run[0].dataset.record, 'qr-fold', label, hit || v.qrFull === true);
        run[0].before(group);
        group.append(...run);
        groups.push(group);
      }
      run = [];
    }
    if (v.id === 'migrate') {
      // 两姐妹的头像故事另成一组。老贺补记始终能直接翻到，是否读过依旧由内页决定。
      run = rows.filter(el=>['migrate-1','migrate-2'].includes(el.dataset.record));
      if (run.length===2 && run[0].nextElementSibling===run[1]) finish();
    } else if(v.id==='copies'){
      // 桌上已有残纸、屏号和简报。按原楼层收起重复的摘抄，保留对话和版务回条。
      roundCut(sheet,v);
      const bundle=()=>{
        const block=run[0]?.dataset.record;
        finish(block==='copies-1'?'浮桥午讯和售票屏':'航运简报、墙报和街头剪存')
      };
      for(const row of rows) {
        const id=row.dataset.record;
        if(run.length&&run.at(-1).nextElementSibling!==row)bundle();
        if(R[id]?.root==='source'&&id!=='copies-3'&&row.querySelector('.by > span'))run.push(row);
        else bundle()
      }
      bundle()
    } else if (rows.length >= 5) {
      for (const row of rows) {
        if (run.length && run.at(-1).nextElementSibling !== row) finish();
        if (row.querySelector(':scope > :not(.by,.quote-text,.signature), [data-act=member]') ||
            !row.querySelector('.by > span')) finish();
        else run.push(row);
      }
      finish();
    }
    if (!groups.length && !sheet.querySelector('.reply .signature')) return;
    const bar = node('div', 'qr-thread');
    const toggle = node('button', 'qr-full');
    toggle.type = 'button';
    toggle.title = '切换全部回复与论坛签名';
    function sync() {
      const full = v.qrFull === true;
      sheet.classList.toggle('qr-uncut', full);
      toggle.setAttribute('aria-pressed', full);
      toggle.textContent = full ? (groups.length?'收起闲聊与签名':'收起签名') : groups.length ? '读整帖' : '显示签名';
    }
    toggle.addEventListener('click', () => {
      v.qrFull = !v.qrFull;
      for (const group of groups) group.open = v.qrFull || !!group.querySelector('.located');
      sync();
      persist();
    });
    sync();
    bar.append(node('b', '', rows.length + ' 条回复'), toggle);
    (rows[0].closest('.qr-fold') || rows[0]).before(bar);
  }

  // 首页先给版面和栏目留位置，仍可翻看站务留言和目录的原摘要。
  function portal(sheet, lead, v) {
    lead.classList.add('qr-portal');
    const by = lead.querySelector('.by'), note = lead.querySelector('.quote-text');
    if (by && note && !lead.querySelector('mark') && !v.anchor) {
      const intro = fold(v, 'intro', 'qr-intro', '留言');
      intro.querySelector('summary').setAttribute('aria-label','站内留言');
      by.before(intro);
      intro.append(by, note);
    }
    const guide = sheet.querySelector('.guide');
    const snippets = guide.querySelectorAll(
      '.g-title small,.g-door small,.g-paper > span,.g-file small,.g-tune small,.g-tape > span > span'
    );
    if (!snippets.length) return;
    for (const excerpt of snippets) excerpt.classList.add('qr-excerpt');
    const toggle = node('button', 'g-tab qr-excerpts');
    toggle.type = 'button';
    const list = guide.querySelector('.g-list');
    list.id='qr-catalogue';
    toggle.setAttribute('aria-controls',list.id);
    function sync() {
      guide.classList.toggle('qr-brief', v.qrExcerpts !== true);
      toggle.setAttribute('aria-pressed', v.qrExcerpts === true);
      toggle.setAttribute('aria-expanded', v.qrExcerpts === true);
      toggle.textContent = v.qrExcerpts === true ? '收起摘要' : '显示摘要';
      if (v.id==='forum') toggle.setAttribute('aria-label',toggle.textContent+'与楼层');
      const heading=guide.querySelector('.g-header span');
      if (v.id==='room' && heading) heading.textContent=v.qrExcerpts?'题名与摘要':'题名';
    }
    toggle.addEventListener('click', () => {
      v.qrExcerpts = !v.qrExcerpts;
      sync();
      persist();
    });
    sync();
    guide.querySelector('.g-tabs').append(toggle);
  }

  // 只标出本来就在正文里的玩法入口，街坊图和谜题的跳转规则仍由原模块处理。
  let plays, starts;
  function markGame(lead,v) {
    if (!S.guest && Q.atlasEntries && !plays) {
      const list = Q.atlasEntries();
      plays = new Set(list.map(x => x.play));
      starts = new Set(list.map(x => x.start));
    }
    if (!S.guest && plays?.has(v.id)) lead.classList.add('qr-desk');
  }
  function routes(sheet,v) {
    const primary = (!S.guest && Q.pages[v.id]?.traceTo) || {
      photo:'quote', quote:'old', reprint:'source', source:'copies', stool:'stlLost'
    }[v.id];
    const links = [...sheet.querySelectorAll('article > .choices > .jump, article > .added-links:not(.sf) .jump')];
    let next = primary && links.find(b => b.dataset.go === primary);
    if (!next && !S.guest && Q.streetPage?.(v.id) && !plays?.has(v.id)) {
      const story = Q.streetAt(v);
      if (story) {
        next = links.find(b => b.dataset.go === story.play)
          || links.find(b => b.dataset.go.startsWith(story.key))
          || links.find(b => starts?.has(b.dataset.go));
      }
    }
    if (next) next.classList.add('qr-next');
  }

  // 核对原件和主线的页面保留原来的逐楼布局，避免改变题面或证词的出现顺序。
  const originals = new Set(('ledger show seek rules migrate missing topic source reprint copies sub print proof '+
    'claim relay register blue l62 deck terms release correction photo quote').split(' '));

  // 原站标始终可以回首页。版规、贴图帮助和近景入口单独留在站标边。
  function masthead(page, sheet, v) {
    const mast = page.querySelector(':scope > .site-mast'), nav = mast?.querySelector('nav');
    if (!nav) return;
    const menu = fold(v, 'menu', 'qr-menu', '导航');
    menu.querySelector('summary').setAttribute('aria-label',nav.getAttribute('aria-label')||'站内导航');
    const help = nav.querySelector('[data-go=rules],[data-go=help]');
    if (help && v.id==='ledger') {
      help.classList.add('qr-help');
      mast.append(help);
    }
    mast.append(menu);
    menu.append(nav);
    const end = sheet.querySelector(':scope > .threadEnd:last-child');
    if (end) {
      // 长页的回页首键随回复留在页尾，查本站和重复的首页入口并到站内导航。
      for (const button of [...end.children]) {
        if (button.dataset.act!=='top') nav.append(button);
      }
      end.classList.add('qr-end');
    }
  }

  // 门里是屋主写过的物件，不取玩家做完支线才有的成品。版样从同一街景印出门面和近景。
  function frontPictures(entries) {
    if (S.guest || Q.practicing?.() || !world.sample) return;
    const objects={nctBean:'nct',hutwaves:'frq',kpsSill:'kpsSill'};
    const prints={
      pedRide:   ['ped',[149,10,208,156],[0,180,120,90]],
      ndlMarket: ['ndl',[267,0,208,156],[317,136,132,99]]
    };
    const rows=Q.atlasEntries();
    for (const link of entries) {
      const id=link.dataset.go, edition=prints[id], key=objects[id]||edition?.[0];
      const row=key && rows.find(r=>r.key===key);
      if(!row || (edition && row.play!==id)) continue;
      const scene=world.sample(row,rows,true);
      if (!scene) continue;
      let picture=scene;
      if (edition) {
        picture=node('canvas','');
        picture.width=419;
        picture.height=156;
        const ctx=picture.getContext('2d');
        ctx.imageSmoothingEnabled=false;
        ctx.drawImage(scene,...edition[1],0,0,208,156);
        ctx.drawImage(scene,...edition[2],211,0,208,156);
      }
      picture.dataset.impression=key;
      picture.setAttribute('aria-hidden','true');
      link.prepend(picture);
    }
  }

  function catalogue(sheet, lead, v) {
    const guide = sheet.querySelector('.guide');
    const source = lead.querySelector(':scope > .choices');
    const posters = lead.querySelector('.sf');
    const sticky = {
      forum:'seek', pic:'ledger', home:'cabbage', press:'topic',
      dv:'show', radio:'schedule', room:'register'
    }[v.id];
    const routes = node('div','qr-sections');
    const direct = source?.querySelector('[data-go="'+sticky+'"]');
    if (direct) routes.append(direct);
    if (source || posters) {
      const list = fold(v,'picks','qr-picks',posters?'栏目与推荐':'全部栏目');
      // 三张小招牌在折口上拼成一条。原来的海报、楼号和标题仍在同一个折页里。
      if (posters) {
        const strip=node('span','qr-film');
        strip.setAttribute('aria-hidden','true');
        for (const cover of posters.querySelectorAll('.sf-card canvas')) {
          const image=document.createElement('canvas');
          image.width=cover.width;
          image.height=cover.height;
          image.getContext('2d').drawImage(cover,0,0);
          strip.append(image);
        }
        if (strip.childElementCount) list.querySelector('summary').append(strip);
      }
      for(const item of lead.querySelectorAll(':scope > .den-way,:scope > [data-race=press]')) list.append(item);
      const time=guide.querySelector('.g-clock');
      if (time) {
        // 节目表已在折口外。列表直接标发稿时间，关于播出时刻的原说明仍在栏目里。
        guide.querySelector('.g-tools strong').textContent='旧稿 · 发稿时间';
        list.append(time);
      }
      if (source) list.append(source);
      if (posters) list.append(posters);
      routes.append(list);
    }
    lead.append(routes);
    const tabs = guide.querySelector('.g-tabs');
    if (!tabs) return;
    const filters = fold(v,'options','qr-options','筛选',!!(v.binder||v.guide||v.unread));
    const controls = node('div','qr-filters');
    for (const el of [...tabs.children]) if (!el.matches('.qr-excerpts')) controls.append(el);
    const tools=guide.querySelector('.g-tools');
    const search=tools?.querySelector('[data-act=siteSearch]');
    if(search) controls.append(search);
    filters.append(controls);
    tabs.prepend(filters);
    tools?.append(tabs);
    // 有意筛选、翻页后按原目录完整列出。首页只先摆一排底片、一期报纸或置顶主题。
    if (v.binder || v.guide || v.unread || v.list) return;
    const list=guide.querySelector('.g-list');
    // 小港外链每天只挂一张。复用昨天投稿的原底片，按年份筛选时不跨页取图。
    const featured=v.id==='pic'&&list.querySelector('.g-photo[data-go=now]');
    if (featured) {
      featured.querySelector('b').prepend(node('span','qr-pinned','置顶'));
      list.prepend(featured);
    }
    const rows=[...list.querySelectorAll(':scope > :is(.g-row,button[data-go])')];
    const first=v.id==='forum'?Math.max(3,rows.filter(el=>el.querySelector('.g-board i')).length):
      v.id==='press'?2:3;
    if (v.id==='home' || v.id==='press') frontPictures(rows.slice(0,first));
    if (rows.length<=first+1) return;
    const n=rows.length-first;
    const caption={
      forum:'另有 '+n+' 个主题',pic:'接着翻 '+n+' 张底片',home:'再逛 '+n+' 扇门',
      press:'本版另有 '+n+' 篇',dv:'带架还有 '+n+' 盒',radio:'另有 '+n+' 篇旧稿',room:'另有 '+n+' 份原件'
    }[v.id];
    const rest=fold(v,'catalogue','qr-rest',caption);
    const remaining=node('div',list.className);
    remaining.append(...rows.slice(first));
    rest.append(remaining);
    const next=guide.querySelector(':scope > .threadEnd');
    if (next) rest.append(next);
    const end=sheet.querySelector(':scope > .qr-end');
    if (end) rest.append(end);
    list.after(rest);
    if(list.id) {
      remaining.id='qr-other-entries';
      tabs.querySelector('.qr-excerpts')?.setAttribute('aria-controls',list.id+' '+remaining.id);
    }
  }

  // 个人名片上的头像和脚印留在屋檐下，好友、头像沿革和爱好归到同一处。
  function homeStrip(sheet, v) {
    const strip=sheet.querySelector(':scope > .home-strip');
    const friends=sheet.querySelector(':scope > .home-strip + .choices');
    const menu=sheet.parentElement.querySelector('.qr-menu');
    if (!strip || !menu) return;
    // 小屋的署名和站名旁的导航都能打开屋主名片。不要先展开导航、再展开一次好友。
    const panel=node('div','qr-home');
    const avatar=strip.querySelector('.ico');
    const profile=strip.querySelector('[data-act=profile]');
    for(const part of [avatar,strip.querySelector(':scope > div'),profile,friends])if(part)panel.append(part);
    strip.prepend(panel);
    menu.querySelector('summary').after(strip);
    const sign=sheet.querySelector(':scope>.lead>.by .signed');
    if (sign?.dataset.go===v.id) {
      sign.setAttribute('aria-label',sign.textContent+'，近况与好友');
      sign.title='近况与好友 · 留脚印';
      sign.addEventListener('click',e=>{
        if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
        e.stopPropagation();
        menu.open=true;
        const focus=profile||menu.querySelector('summary');
        focus.scrollIntoView({block:'nearest'});focus.focus({preventScroll:true})
      })
    }
    if(v.open?.includes('reading/house')||strip.querySelector('mark'))menu.open=true;
    // 留过脚印后，回话与之前的留言仍直接摆在正文上方。
    const thread=strip.querySelector('[data-act=postRead],[data-act=greet]');
    if(thread&&S.ink?.[v.id])sheet.prepend(thread);
  }

  // 有明确的时分证据、原楼或搜索命中时，按原样保留时间和楼号。
  function compactLine(lead,v) {
    const rec=R[v.id],by=lead.querySelector(':scope > .by'),time=by?.querySelector('time');
    if(!by||!rec||v.anchor||v.all||v.toReply||lead.matches('.located')||lead.querySelector('mark,[data-echo-target]'))return;
    const clip=by.querySelector('[data-act=clip]:not(.clipped)');
    if(clip)clip.textContent='摘录';
    if(!time||!/^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(rec.at)||rec.member||
       /\d{1,2}[:：]\d{2}|发帖时间|校时|收件|对钟|时间戳|时差/.test(rec.text+' '+rec.title))return;
    const day=fold(v,'date','qr-date',rec.at.slice(0,10).replaceAll('-','.'));
    const label=day.querySelector('summary');
    label.title=rec.at+' · 查看时分';label.setAttribute('aria-label',rec.at+'，时间与当日记录');
    const link=time.querySelector('.by-date');
    time.before(day);
    time.dateTime=rec.at.replace(' ','T');
    time.textContent=rec.at.slice(11);
    day.append(time);
    if(link){link.textContent='看这一天';day.append(link)}
  }

  // 预览和原句都跟随发帖人。展开原帖或摘录即恢复原句；搜索与引用不经过预览。
  function preview(lead,v){
    const text=world.postPreviews?.[v.id];
    const original=lead.querySelector(':scope > .quote-text');
    if(!text||!original||original.childElementCount||v.anchor||v.toReply||v.all||v.full||v.qrLong||v.qrFull||
       v.hits?.length||lead.matches('.located')||lead.querySelector('mark,[data-echo-target]')||
       !lead.parentElement.querySelector(':scope > .reply'))return false;
    const front=node('p','qr-preview',text);
    original.before(front);
    lead.classList.add('qr-brief');
    if(v.id==='pktTin'){
      const link=lead.querySelector('[data-go=pktPlay]');
      if(link){
        const label='领只电子宠物，跟我挤一层';
        const original=link.textContent;
        link.title=original;link.textContent=label;
        link.setAttribute('aria-label',(link.getAttribute('aria-label')||original).replace(original,label))
      }
    }
    return true;
  }
  world.restoreQuote=id=>{
    const lead=document.getElementById('r-'+id);
    if(!lead?.classList.contains('qr-brief')||!lead.querySelector('.qr-preview')?.getClientRects().length)return false;
    here().qrLong=true;
    lead.querySelector('.qr-preview').remove();
    lead.classList.remove('qr-brief');
    const summary=lead.closest('.sheet').querySelector('.qr-talk>summary b');
    if(summary)summary.textContent=summary.textContent.replace(/^原帖和 /,'');
    return true
  };

  // 长留言只在完整句之后收起。末尾发问、选中原楼和检索命中一律不截短。
  function excerpt(lead, v) {
    const p=lead.querySelector(':scope > .quote-text');
    if (!p || p.childElementCount || v.anchor || lead.matches('.located') || lead.querySelector('mark')) return;
    const line=p.textContent, title=lead.querySelector('h1')?.textContent || '';
    if (line.length+title.length<=68) return;
    const stops=[...line.matchAll(/[。！？](?:[」』”）])?/gu)].map(m=>m.index+m[0].length)
      .filter(n=>n>=24 && n+title.length>=41 && n<=54 && line.length-n>=15 && !/[？?]/.test(line.slice(n)));
    if (!stops.length) return;
    const cut=stops.reduce((a,b)=>Math.abs(38-a)<Math.abs(38-b)?a:b);
    const rest=line.slice(cut);
    const details=lead.querySelector(':scope > details[data-expand]');
    // 单独为最后一句开个按钮，比读完这一句还费事。
    if(!details&&(rest.length<30||!/[。！？][」』”）]?\s*[^」』”）\s]/u.test(rest)))return;
    const tail=node('span','qr-later',rest);
    p.textContent=line.slice(0,cut);
    p.append(tail);
    if (details) {
      p.classList.add('qr-continued');
      const summary=details.querySelector('summary');
      if(summary)summary.textContent='续读与'+summary.textContent;
      return;
    }
    const button=node('button','qr-readon');
    button.type='button';
    tail.id='qr-after';
    button.setAttribute('aria-controls',tail.id);
    const linebox=node('div','qr-copy');
    p.before(linebox);
    linebox.append(p,button);
    function sync() {
      const long=!!v.qrLong;
      tail.hidden=!long;
      button.setAttribute('aria-expanded',long);
      button.textContent=long?'收起后文':'接着读';
    }
    button.addEventListener('click',()=>{v.qrLong=!v.qrLong;sync();persist()});
    sync();
  }

  // 每串楼只晒一张相片。原帖、来信和全部补链仍按原先地址打开。
  function cardButton(row,cls) {
    const key=node('button','qr-postcard '+cls);
    key.type='button';
    key.dataset.go=row.play;
    const title=row.verb+(row.more&&row.replies.length?' · 继续':'');
    key.setAttribute('aria-label',title+'，'+row.title);
    key.append(node('span','',title+' ›'));
    return key;
  }
  function enclosure(sheet,v,rows,roll) {
    if(S.guest||Q.practicing?.()||!world.tripPicture||!sheet.closest('.qr-focus'))return;
    const pins=rows.flatMap(el=>[...el.querySelectorAll(':scope > .added-links:not(.sf) .jump[data-go]')]);
    if(!pins.length)return;
    const places=Q.atlasEntries(),own=Q.streetAt({id:v.id},places);
    // 主线核对页不带图。只从原本能看见的跨帖链接选，不读隐藏的访客页。
    if(!own)return;
    let best;
    for(const link of pins){
      const floor=link.closest('.reply'),id=link.dataset.go;
      const page=R[id]?.page;
      if(!page||page===v.id||originals.has(page)||!Q.streetPage(page))continue;
      const row=Q.streetAt({id:page},places);
      if(!row||row.key===own.key)continue;
      const score=(floor.dataset.record===v.anchor?50:0)+(row.start===id?6:row.play===id?4:0);
      if(!best||score>best.score)best={link,floor,row,score};
    }
    if(!best)return;
    const {link,floor,row}=best;
    const aside=link.closest('.added-links'),direct=link.dataset.go===row.play;
    const number=floor.querySelector('.by > span')?.textContent.match(/\d+\s*楼/)?.[0];
    const badge=node('span','qr-attached',(number?number+' · ':'附 ')+row.verb);
    const tile=direct?link:cardButton(row,'qr-enclosed');
    if(direct){
      tile.classList.add('qr-illustrated');
      const words=node('span','qr-old-title');
      words.append(...tile.childNodes);tile.append(words);
    }else aside.prepend(tile);
    aside.classList.add('qr-has-photo');
    const paint=()=>{
      if(!roll.open||tile.querySelector('canvas')||S.guest)return;
      tile.prepend(world.tripPicture(row,places));
    };
    // 先占好相纸的位置。点楼层名可以直达那一楼，点回复数仍从头读起。
    if(roll.open)paint();
    else roll.addEventListener('toggle',paint);
    badge.addEventListener('click',()=>{
      if(roll.open)return;
      requestAnimationFrame(()=>{
        if(roll.open&&floor.isConnected){
          paint();floor.scrollIntoView({block:'start',behavior:'instant'});
          tile.scrollIntoView({block:'nearest',behavior:'instant'});
          tile.focus({preventScroll:true})
        }
      })
    });
    return badge;
  }

  function conversation(sheet,v) {
    const rows=[...sheet.querySelectorAll(':scope > .reply[data-record]')];
    if (!rows.length) return;
    const links=rows.filter(el=>el.querySelector(':scope > .choices,:scope > .added-links')).length;
    const found=rows.some(el=>el.matches('.located')||el.querySelector('mark,[data-echo-target]')||
      (!S.guest && Q.hasEcho?.(el.dataset.record)));
    const roll=fold(v,'talk','qr-talk','',found || v.qrFull===true);
    const title=roll.querySelector('summary');
    title.className='qr-full';
    const faces=node('span','qr-faces');
    faces.setAttribute('aria-hidden','true');
    const names=new Set();
    for (const row of rows) {
      const signed=row.querySelector('.by .signed'), ico=signed?.querySelector('.ico');
      if (!ico || names.has(signed.textContent)) continue;
      names.add(signed.textContent);
      const face=ico.cloneNode(true);
      if (ico.tagName==='CANVAS') face.getContext('2d').drawImage(ico,0,0);
      faces.append(face);
      if (names.size>=3) break;
    }
    const front=sheet.querySelector(':scope>.lead.qr-brief');
    title.append(faces,node('b','',(front?'原帖和 ':'')+rows.length+' 条回复'));
    const badge=enclosure(sheet,v,rows,roll);
    if (badge) title.append(badge);
    else if (links) {
      const pin=node('span','qr-references');
      pin.title=links+' 条回复带链接';
      pin.setAttribute('aria-label',pin.title);pin.setAttribute('role','img');title.append(pin);
    }
    // 第一位街坊只留了一句话时，原句就露在信封边上，不从长留言中间截字。
    const first=rows[0].querySelector(':scope > .quote-text')?.textContent.trim();
    if (!badge && !front && sheet.closest('.forum') && !sheet.closest('.qr-case') && first && first.length<=19 && !rows[0].querySelector('mark,[data-echo-target]'))
      title.append(node('span','qr-voice','「'+first+'」'));
    rows[0].before(roll);
    roll.append(...rows);
    const end=sheet.querySelector(':scope > .qr-end');
    const atlas=sheet.querySelector(':scope > .at-tail');
    if (end && !sheet.querySelector('.qr-desk')) roll.append(end);
    if (atlas) {
      const map=atlas.querySelector('[data-act=atlasReturn]');
      if (map?.textContent.startsWith('街坊图 · ') && sheet.closest('.qr-focus')) {
        map.title=map.textContent;
        map.setAttribute('aria-label',map.textContent);
        map.textContent='街坊图';
        const menu=sheet.parentElement.querySelector('.qr-menu');
        if(menu&&!v.anchor&&!sheet.querySelector('.qr-desk,.qr-inset')&&!S.guest){
          menu.append(atlas);
          return
        }
      }
      const tray=node('div','qr-foot');
      roll.before(tray);
      tray.append(roll,atlas);
    }
  }

  function gamePage(lead,v,compact) {
    if (lead.matches('.located') || v.anchor || lead.querySelector('mark')) return;
    const page=lead.closest('.web'),mast=page?.querySelector('.site-mast');
    const out=page?.querySelector('.sheet>.rvGoOut');
    if(page&&mast){
      page.classList.add(compact?'qr-play':'qr-work');
      if(out){
        const nav=mast.querySelector('.qr-menu');
        if(nav)mast.insertBefore(out,nav);
        else mast.append(out);
      }
    }
    if(!compact) return;
    const source=fold(v,'intro','qr-source','原帖与说明');
    for (const el of lead.querySelectorAll(':scope > .by,:scope > .quote-text,:scope > details[data-expand]'))
      source.append(el);
    // 点开原帖就能读完作者写的说明。题目中需另行查阅的原件仍沿用各自的开关。
    const note=source.querySelector(':scope > details[data-expand]');
    if (note && note.dataset.expand===v.id && !P[v.id]?.manualOpen) {
      source.querySelector('summary').addEventListener('click',()=>{
        if (!source.open) note.open=true;
      });
    }
    const h=lead.querySelector(':scope > h1');
    if (lead.classList.contains('qr-inset')) {
      h.after(source);
      return;
    }
    const cap=node('div','qr-game-title');
    lead.prepend(cap);
    if (h) cap.append(h);
    cap.append(source);
  }

  function mainAction(sheet,lead,v) {
    const chunks=[...lead.querySelectorAll(':scope > .choices,:scope > .added-links:not(.sf)')]
      .filter(el=>el.querySelector('.jump[data-go]')&&!el.querySelector('[data-act],[data-w],input,textarea,select'));
    const jumps=chunks.flatMap(el=>[...el.querySelectorAll('.jump[data-go]')]);
    const street=!S.guest && (v.id==='stool'||Q.streetPage?.(v.id)) ? Q.streetAt(v) : null;
    const scene=sheet.querySelector(':scope > .rvGoOut');
    const next=jumps.find(el=>el.classList.contains('qr-next')) || jumps[0];
    if (!next && !scene) return;
    const action=node('div','qr-action');
    let pictured;
    const native=lead.querySelector(':scope > :not(h1,.by,.quote-text,details,.choices,.added-links,.qr-copy,.qr-preview)');
    if (street && !native && !v.anchor && !lead.querySelector('mark')) {
      const rows=Q.atlasEntries();
      const direct=!Q.practicing?.()&&jumps.find(b=>b.dataset.go===street.play);
      const preview=direct?world.tripPicture?.(street,rows):world.sample?.(street,rows);
      const before=lead.querySelector(':scope > :is(.quote-text,.qr-copy)');
      if (preview && before) {
        // 相片和原帖里的链接是同一个去处。沿用原按钮，保留旧标题、补链时间和回楼位置。
        if(direct) {
          const frame=node('div','qr-action qr-shot');
          const caption=node('span','qr-caption-link');
          direct.querySelector('.qr-link-year')?.remove();
          caption.append(...direct.childNodes);
          if (street.more&&street.replies.length) caption.prepend('继续 · ');
          caption.append(' ›');
          direct.title=street.verb+' · '+street.title;
          direct.classList.add('qr-postcard','qr-picture');
          direct.append(preview,caption);
          put(direct,false,frame);
          before.after(frame);
          pictured=direct;
        }
        else{
          preview.className='qr-picture';
          preview.setAttribute('aria-hidden','true');
          before.after(preview);
        }
      }
    }
    // 桌上的实物已有可操作入口，帖内的参考链接只作出处。
    const inUse=!!lead.querySelector(':scope > :not(.choices,.added-links) .primary[data-go]');
    // 有明确的原楼可追时，先让读者去找那件东西。回现场仍保留在旁边。
    const trace=next && !S.guest && next.dataset.go===Q.pages[v.id]?.traceTo;
    if (scene && !trace) action.append(scene);
    function put(link,hot,to=action) {
      if (link.closest('.added-links')) {
        link.querySelector('.qr-link-year')?.remove();
        link.append(node('span','qr-link-year','补链 · '+edition(link).replace(' 年','')));
        link.classList.add('qr-recovered');
      }
      link.classList.toggle('qr-next',hot);
      to.append(link);
    }
    const duplicate=next && (scene||lead.classList.contains('qr-inset')) && [...lead.querySelectorAll('[data-go]')].some(el=>
      !jumps.includes(el) && !el.closest('.by') && el.dataset.go===next.dataset.go);
    // 有可点的实物时，保留原帖里的文字出处，不再用第二块底色催去同一处。
    if (next && !duplicate && next!==pictured) put(next,!inUse && (!scene || trace) && !pictured && !lead.matches('.qr-inset'));
    if (scene && trace) {
      scene.classList.add('qr-return');
      action.append(scene);
    }
    if (duplicate) next.classList.remove('qr-next');
    // 别把路标藏进普通补链。只有一条附链时，直接写出那条链接的名字。
    const other=[];
    for (const link of jumps) {
      if (link===pictured || link.parentElement===action) continue;
      if (duplicate&&link===next&&!link.closest('.added-links')){link.remove();continue}
      if (originals.has(link.dataset.go.split('-')[0])) put(link,false);
      else other.push(link);
    }
    if (other.length===1) put(other[0],false);
    if (other.length>1) {
      const more=fold(v,'links','qr-more','相关链接 '+other.length);
      for (const el of chunks) {
        if (el.querySelector('button')) more.append(el);
        else el.remove();
      }
      action.append(more);
    } else for (const el of chunks) if (!el.querySelector('button')) el.remove();
    // 同年的补链共用一行落款。各按钮的读屏名称仍逐条写明出处，原帖自带的地址另排。
    const dates=new Map();
    for(const link of action.querySelectorAll(':scope > .qr-recovered')) {
      const date=edition(link);
      if (!dates.has(date)) dates.set(date,[]);
      dates.get(date).push(link);
    }
    for(const [date,links] of dates) {
      if(links.length<2) continue;
      const group=node('aside','added-links qr-links');
      const title='后来补入 · '+date;
      group.setAttribute('aria-label',title);
      group.append(node('span','','补链 · '+date.replace(' 年','')));
      const items=node('div','choices');
      for(const link of links) {
        link.querySelector('.qr-link-year')?.remove();
        link.classList.remove('qr-recovered');
        items.append(link);
      }
      group.append(items);
      action.append(group);
    }
    if (action.childElementCount) lead.append(action);
  }

  // 用原楼及目标记住读到的链接。回退只恢复屏内焦点，不重开折页，不覆盖搜索或来信定位。
  const readingLink='.signed,.guide [data-go],.guide [data-act=author],.qr-action [data-go],.qr-picks [data-go],.qr-talk [data-go],.qr-home [data-go]';
  function place(link) {
    const row=link.closest('[data-record]')?.dataset.record||
      link.closest('.g-row')?.querySelector('.g-title')?.dataset.go||'';
    const section=link.closest('[data-expand]')?.dataset.expand||'';
    return ['read',row,section,link.className,link.dataset.go||link.dataset.val].join('|');
  }
  function rememberLink(page,v) {
    page.addEventListener('focusin',event=>{
      if (S.guest||Q.practicing?.()) return;
      const link=event.target;
      if (link.matches(readingLink)) v.deskFocus=place(link);
      else if (v.deskFocus?.startsWith('read|')) delete v.deskFocus;
    });
  }
  Q.modules.push({
    after(v) {
      if (S.guest||S.hidden||Q.practicing?.()||!v.deskFocus?.startsWith('read|')||
          !document.activeElement?.matches('body,#paper,[data-act=back],[data-act=forward]')) return;
      const page=paper.querySelector(':scope > .qr-focus');
      if (!page) return;
      const link=[...page.querySelectorAll(readingLink)].find(b=>place(b)===v.deskFocus);
      if (!link||link.disabled||link.closest('details:not([open])')) return;
      const box=link.getBoundingClientRect(),view=paper.getBoundingClientRect();
      if(box.height&&box.bottom>view.top&&box.top<view.bottom) link.focus({preventScroll:true});
    }
  });

  world.readPage = function (paper, v) {
    if (paper.id !== 'paper') return;
    const page = paper.querySelector(':scope > :is(.web,.front,.local)');
    if (!page || page.matches('.qr-read,.qr-complete,.qb-on')) return;
    const compact=Q.compactReading();
    page.classList.add(compact?'qr-read':'qr-complete');
    page.classList.toggle('qr-big-print',S.size>=2);
    const sheet = page.querySelector(':scope > .sheet');
    if(!sheet) return;
    if(v.id==='missing'&&!v.missing) {
      page.classList.add('qr-door');
      masthead(page,sheet,v);
      return;
    }
    if(compact&&v.id==='correction'&&sheet.querySelector('.ed-reader')){
      page.classList.add('qr-case');
      masthead(page,sheet,v);
      return;
    }
    archiveNotes(sheet);
    const lead = sheet.querySelector(':scope > .lead[data-record]');
    if (!lead) return;
    const guide=sheet.querySelector('.guide');
    if(guide) {
      const title=lead.querySelector('h1');
      const prefix=Q.sites[v.id]+' · ';
      if(title&&!title.childElementCount&&title.textContent.startsWith(prefix))
        title.textContent=title.textContent.slice(prefix.length);
    }
    if(['old','now','offline','photo'].includes(v.id)) featurePhoto(lead,v.id);
    markGame(lead,v);
    if(!compact) {
      if(v.id==='seek') renewals(sheet,lead,v);
      if(lead.classList.contains('qr-desk')) gamePage(lead,v,false);
      return;
    }
    if (guide) portal(sheet, lead, v);
    routes(sheet,v);
    if (originals.has(v.id)) {
      page.classList.add('qr-case');
      masthead(page,sheet,v);
      // 等导航定好高度再量可见范围，否则大字会滚过第一年。
      if(v.id==='seek') renewals(sheet,lead,v);
      // 这些页的案卷在首帖，楼下是街坊闲谈。命中某条留言或有新回话时主动展开。
      if (['ledger','show','rules','relay','deck','terms','release','print','reprint','sub','register','blue','l62'].includes(v.id))
        conversation(sheet,v);
      else replies(sheet,v);
      return;
    }
    page.classList.add('qr-focus');
    rememberLink(page,v);
    masthead(page,sheet,v);
    homeStrip(sheet,v);
    if (guide) {
      catalogue(sheet,lead,v);
      return;
    }
    // 有些支线在普通帖子里就摆出了能动手的物件，和独立玩法一样让物件先露面。
    // 原楼、搜索命中和来信定位仍从作者的原话读起。
    if (!S.guest && !v.anchor && !v.toReply && !lead.matches('.qr-desk,.located') &&
        !lead.querySelector('mark,[data-echo-target]') && Q.streetPage?.(v.id) &&
        lead.querySelector(':scope > .stlBook,:scope > :not(.by,.quote-text,.choices,.added-links,details,h1) [data-act]')) {
      lead.classList.add('qr-inset');
    }
    if (lead.matches('.qr-desk,.qr-inset')) {
      gamePage(lead,v,true);
      if (lead.classList.contains('qr-inset')) mainAction(sheet,lead,v);
    }
    else if (!lead.classList.contains('qr-album')) {
      compactLine(lead,v);
      if(!preview(lead,v))excerpt(lead,v);
      mainAction(sheet,lead,v);
    }
    conversation(sheet,v);
  };
})();
