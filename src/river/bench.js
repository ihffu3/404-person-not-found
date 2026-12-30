// 近景使用原帖里已经装好的玩法。这里只画物件周围的环境，切回时仍由原模块保存和复原操作。
(() => {
  'use strict';
  const W = window.QCWorld;
  // 物件、桌面材质、背光、桌面暗面、亮面、点缀色、操作区的最大宽度。
  const objects = {
    abc:     ['竹木算盘','wood',  '304048','7c4435','c88951','ffcc63',530],
    pony:    ['棋摊的马','board', '243d44','804832','d1985e','f97955',684],
    kpsTag:  ['取衣牌','tile',    '19485d','397886','79c4be','ff8c77',410],
    kpsNib:  ['蓝铅笔','grid',    '385585','7297ac','f3deac','4299e2',408],
    clk:     ['双铃闹钟','metal', '242948','315268','619096','ffb950',716],
    nct:     ['拟音台','rain',    '171d4d','35295c','5f5690','7ce2ea',744],
    spn:     ['试播带','board',   '193744','25485b','3c6479','ff9d57',740],
    mov:     ['行李箱','cloth',   '46313c','904744','d58255','ffdb82',794],
    kpsSill: ['半块砖','tile',    '484063','8d635c','cc966b','a4db7f',408],
    sew:     ['借针桌','cloth',   '283650','315681','658abb','ffb296',634],
    cnr:     ['报角','grid',      '695049','ab8658','e4c890','e4653e',580],
    impr:    ['透光台','film',    '201e41','433963','665685','8cf1e6',629],
    pcd:     ['明信片','water',   '594784','ad608b','f69281','ffdf8b',692],
    bth:     ['照相亭','stripe',  '642944','ae4854','ec8791','ffde6d',748],
    tgm:     ['七巧板','grid',    '654b82','8564a3','c28eb7','99f2ea',650],
    pkt:     ['雨声盒','board',   '282249','3a4463','587b94','f4ad71',700],
    vcr:     ['录像机','film',    '1b2145','33264d','53456f','ffa595',746],
    dpl:     ['书写台','wood',    '50343d','8c533e','ca8a58','bd3929',692],
    crn:     ['娃娃机','stripe',  '39264d','9c4663','d6768a','ffc261',726],
    btl:     ['漂流瓶','water',   '16274d','1b4571','397b9a','9ceace',684],
    pgr:     ['寻呼机','wood',    '422f4e','754038','b07358','ffb449',690],
    hct:     ['理发镜','tile',    '22404b','528d95','a4cdbe','ea6a53',706],
    lex:     ['电子词典','grid',  '30315b','5e73a2','a2c5d2','f5c578',710],
    dyr:     ['交换日记','cloth', '523a68','a25e80','e0929b','ffcf87',684],
    cln:     ['缝补桌','cloth',   '27454b','457d7c','7bbaa1','f6b98d',682],
    sod:     ['弹球台','metal',   '182946','175785','388bab','ff783f',710],
    ocm:     ['银壳相机','film',  '302a39','614441','89675b','ffc46b',721],
    frq:     ['收音机','wood',    '282345','643635','ae6950','f8bd72',694],
    grt:     ['纸电影','film',    '252852','493669','7c507c','ffcf86',1056],
    mdm:     ['拨号机','board',   '1d3246','255664','3b8784','80e2be',695],
    sbt:     ['字幕台','film',    '161c43','343460','686998','8fddff',700],
    dkp:     ['软盘','board',     '312a55','594875','827398','ff9e83',690],
    nbg:     ['小菜园','tile',    '235653','55866b','9ac683','ef8864',660],
    kal:     ['万花筒','film',     '211442','623655','a45b6f','f7c960',682],
    jug:     ['搪瓷锅','tile',     '342234','733041','c37656','ffd66b',630],
    ses:     ['纸袋灯箱','wood',    '31213b','644058','ac6645','ffcf75',570],
    rfl:     ['取景器','film',    '242548','68495f','a37f77','ffd995',578],
    nws:     ['剪纸桌','grid',    '68363f','ae644d','e9b989','e15643',682]
  };
  // 街坊图只列这里真正安好工作台的物件。
  W.workshops = new Set(Object.keys(objects));
  const generic = ['街坊图','wood','252439','673e46','c18065','ffca73',680];
  // 这五处都能步行到达。打开近景时借用现场作桌面，单独保留各件物品的尺寸和灯色。
  const desks={
    lgn:['晒相绳','wood','193c44','763d32','af6752','ffcd83',742],
    smm:['留座片','water','133849','236277','4f8a90','ffb75e',732],
    mdr:['双窗机','metal','15203c','275265','488b91','ffb857',916],
    mtg:['叠街景','grid','203a51','456970','638581','ffc475',660],
    eht:['五分钟站','film','182547','2f4779','527089','98ffcf',754]
  };
  // 有的模块本身有固定的画面宽度。让桌面贴住画面边缘，保留源模块自己的缩放规则。
  const limits = {
    abc:'530px', tgm:'650px', mrb:'530px', arc:'476px', ktf:'528px', cbx:'646px',
    mlk:'39.25rem', slv:'39rem', pen:'636px', bus:'672px', stl:'calc(629px * var(--sz))'
  };
  let active;

  // 帖子里的小样和工作台共用同一件像素实物。没有现场或物件的原帖照旧用自己的配图。
  W.sample = (row,rows,photo=false) => {
    if(!row || S.guest || (W.classic()&&!photo))return;
    const scene=W.houses?.[row.key];
    if(scene)return W.stillFrame?.(scene,rows);
    const spec=objects[row.key];
    if(!spec)return;
    const g=art(null,104,70), done=!!row.echo;
    table(g,104,70,spec,done);
    g.glow(50,33,47,'#'+spec[5]+'95');
    g.ctx.drawImage(objectArt(row.key,done),20,3,64,64);
    return g.c;
  };

  function switchView(show) {
    const v = here(), row = Q.streetAt(v);
    if (!row || S.guest || W.classic() || row.play !== v.id) return;
    if (show) {
      v.pageTop = paper.scrollTop;
      v.bench = row.key;
      v.top = Number.isFinite(v.benchTop) ? v.benchTop : 0;
    } else {
      v.benchTop = paper.scrollTop;
      delete v.bench;
      // 明确选择了看原帖，就直接展开原文，免得回到玩法后还需要再点一次。
      v.open = [...new Set([...(v.open||[]),'reading/intro'])];
      v.top = Number.isFinite(v.pageTop) ? v.pageTop : 0;
    }
    render();
    if(show && !Number.isFinite(v.benchTop))Q.revealPlay?.(v);
    const el = paper.querySelector(show ? '.qb-close' : '.qb-open,.rvGoOut button');
    (el && !v.top ? el : paper).focus({preventScroll:true});
  }
  W.handlers.benchOpen = () => switchView(true);
  W.handlers.benchClose = () => switchView(false);

  // 近景把题面和头几项操作按可见高度分组。超出一屏时，一键移到下一组，最后回到题面。
  function labelJump() {
    if (!active || active.jump.hidden) return;
    const next = active.stops?.find(stop=>stop.y>paper.scrollTop+2);
    const cue = next ? '↓动手' : '↑题面';
    if (active.cue === cue) return;
    active.cue = cue;
    active.jump.textContent = cue;
    active.jump.title = next ? '定位到下方操作' : '回到题图和玩法';
  }
  function position(firstVisit=false) {
    if (!active || !active.web.isConnected || !paper.clientHeight) return;
    const {lead,web,rail,jump}=active;
    const group=[];
    for (const el of lead.querySelectorAll('button,input,textarea,select,[tabindex="0"],[role=button]')) {
      if(el.disabled||!el.getClientRects().length||el.closest('.by,details:not([open]),.added-links,[data-w]:not([data-w="ink"])')||
         el.dataset.go&&!el.closest('.sewPaper,.wani,.win-studio'))continue;
      group.push(el);
      if(group.length===3)break;
    }
    if(!group.length){jump.hidden=true;web.classList.remove('qb-split');active.stops=[];return}
    const v=paper.getBoundingClientRect(),base=paper.scrollTop-v.top;
    const top=rail.offsetHeight+5,bottom=paper.clientHeight-7;
    const margin=top+'px';
    if(web.style.getPropertyValue('--qb-head')!==margin)web.style.setProperty('--qb-head',margin);
    const rows=[];
    for(const el of group){
      const box=el.getBoundingClientRect(),low=box.top+base,high=box.bottom+base;
      const prev=rows.at(-1);
      if(prev&&Math.max(prev.high,high)-Math.min(prev.low,low)<=bottom-top-8){
        prev.low=Math.min(prev.low,low);prev.high=Math.max(prev.high,high)
      }else rows.push({el,low,high});
    }
    const limit=paper.scrollHeight-paper.clientHeight;
    const offset=({low,high})=>high>bottom?Math.min(limit,Math.floor(low-top),Math.ceil(high-bottom+5)):0;
    const first=offset(rows[0]);
    active.stops=rows.map(r=>({el:r.el,y:offset(r)})).filter(r=>r.y>2).sort((a,b)=>a.y-b.y);
    const needed=active.stops.length>0;
    if(jump.hidden===needed){
      jump.hidden=!needed;
      web.classList.toggle('qb-split',needed);
    }
    if(firstVisit&&first>paper.scrollTop)paper.scrollTop=first;
    labelJump();
  }
  Q.revealBench = () => position(true);
  W.handlers.benchJump = () => {
    if(!active)return;
    // 不沿用换页或变更字号之前量出的坐标和按钮。
    position();
    const next=active.stops.find(stop=>stop.y>paper.scrollTop+2);
    paper.scrollTop=next?.y||0;
    if(next)next.el.focus({preventScroll:true});
    labelJump();
  };

  function leave() {
    if(active)paper.removeEventListener('scroll',labelJump);
    active?.observer?.disconnect();
    active?.updates?.disconnect();
    active = null;
  }
  function changed() {
    if (!active || !active.web.isConnected || S.guest || W.classic()) return;
    const earned = active.letters.filter(id => Q.hasEcho(id)).length;
    if (earned !== active.earned) {
      active.earned = earned;
      const stamp = active.rail.querySelector('canvas');
      if(stamp) {
        const next=objectArt(active.key, !!earned);
        next.setAttribute('aria-hidden','true');
        stamp.replaceWith(next);
      }
      paint(active);
    }
  }
  // 原玩法有的整页刷新，有的在选中格内换图。没有额外的逐帧循环。
  Q.modules.push({leave, clock:changed, after(){changed();position()}});

  function entry(web, row, spec) {
    const mast = web.querySelector('.site-mast');
    if (!mast || mast.querySelector('.qb-open')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.w = 'benchOpen';
    button.className = 'qb-open';
    button.title = '到桌边 · ' + spec[0] + ' · ' + row.verb;
    button.setAttribute('aria-label', button.title);
    const pic = objectArt(objects[row.key] ? row.key : 'token', row.echo);
    pic.setAttribute('aria-hidden','true');
    button.append(pic, '到桌边');
    mast.querySelector('.site-title').after(button);
  }

  W.closeup = function (box, v, row) {
    if (S.guest || W.classic() || !row || row.play !== v.id) return;
    const web = box.querySelector(':scope > #web');
    const lead = web?.querySelector(':scope > .sheet > .lead');
    if (!lead || web.classList.contains('qb-on')) return;
    const key = row.key, spec = objects[key];
    const scene = W.houses?.[key];
    if (v.bench !== key) {
      if (spec || (v.fromScene && Number.isFinite(v.benchTop))) entry(web, row, spec || desks[key] || generic);
      return;
    }
    if (!spec && !scene && !v.fromScene) return;
    leave();
    const setup = spec || desks[key] || generic;
    web.dataset.bench = key;
    web.classList.add('qb-on');
    web.style.setProperty('--qb-width', limits[key] || `calc(${setup[6]}px * var(--sz))`);
    const mat = document.createElement('canvas');
    mat.className = 'qb-mat';
    mat.setAttribute('aria-hidden','true');
    const rail = document.createElement('nav');
    rail.className = 'qb-rail';
    rail.setAttribute('aria-label', row.title + ' · 近景');
    const back = W.returnButton(v,key,'qb-visit');
    rail.innerHTML = W.button('benchClose','看原帖','qb-close') +
      '<strong>' + esc(row.title) + '</strong>' + W.button('benchJump','↓动手','qb-jump','hidden') + back;
    rail.querySelector('.qb-close').innerHTML='<span class="qb-extra">看</span>原帖';
    const jump=rail.querySelector('.qb-jump');
    if (spec) {
      const stamp = objectArt(key, row.echo);
      stamp.setAttribute('aria-hidden','true');
      rail.querySelector('strong').before(stamp);
    }
    if (!back) {
      const atlas = web.querySelector('.at-tail [data-act=atlasReturn]');
      if (atlas) {
        atlas.textContent = '街坊图';
        rail.append(atlas);
      }
    }
    web.prepend(mat, rail);
    // 只给站页自带的题名、正文和链接行让位，玩法自身的提示、原生控件及领奖区保持原结构。
    for (const links of lead.querySelectorAll(':scope > .choices')) {
      if (!links.querySelector('[data-act],input,select,[data-w]')) links.classList.add('qb-source');
    }
    const state = {box, web, lead, rail, mat, key, jump, spec:setup, scene,
      letters:row.replies.concat(row.remaining), earned:row.replies.length};
    active = state;
    paper.addEventListener('scroll',labelJump,{passive:true});
    paint(state);
    // 修钟等玩法在原地换掉操作面板，不经过整页刷新或时钟。只在有回信的玩法观察这些替换。
    if (state.letters.length) {
      state.updates = new MutationObserver(changed);
      state.updates.observe(lead, {childList:true, subtree:true});
    }
    if (typeof ResizeObserver !== 'undefined') {
      state.observer = new ResizeObserver(() => {
        if(active!==state)return;
        if(state.w !== box.clientWidth || state.h !== box.clientHeight)paint(state);
        position();
      });
      state.observer.observe(box);
      state.observer.observe(lead);
      state.observer.observe(rail);
    }
  };

  function paint(s) {
    const w = s.w = s.box.clientWidth, h = s.h = s.box.clientHeight;
    if (!w || !h) return;
    const Wd = Math.min(690,Math.round(w / 2)), Ht = Math.round(h * Wd / w);
    const done = !!s.earned;
    s.web.style.setProperty('--qb-height', h + 'px');
    s.web.classList.toggle('qb-earned', done);
    const g = art(s.mat, Wd, Ht);
    const still = s.scene && W.stillFrame?.(s.scene);
    if (still) {
      s.mat.dataset.scene = s.scene;
      const k = Math.max(Wd / still.width, Ht / still.height);
      const dx = Math.round(still.width * k), dy = Math.round(still.height * k);
      g.ctx.drawImage(still, Math.round((Wd-dx)/2), Math.round((Ht-dy)/2), dx, dy);
      g.box(0,0,Wd,Ht,'#17193836');
    } else table(g, Wd, Ht, s.spec, done);
    g.grad(0, Math.min(48,Ht), '#14132d96', '#17183400');
    const rim = Math.max(0,(Wd - s.lead.getBoundingClientRect().width * Wd / w) * .5);
    if (objects[s.key]) arrange(g, Wd, Ht, s, rim, done);
    if (done) {
      g.glow(Wd-14, Ht-14, 43, '#ffe28f63');
      for(let j=0;j<s.earned;j++) g.star(Wd-10,Ht-13-10*j,'#fff0a6',j?3:4);
    }
  }

  // 桌上的小景以实际玩法的左右留白为界。中央再宽，落在桌面上的物件也不会盖住操作。
  function arrange(g, w, h, state, rim, done) {
    const {key,spec}=state;
    const {box:b,line:l,dot:d,wire,poly,ctx,star,glow}=g;
    const tint='#'+spec[5],shade='#1f1b3c69',paperEdge='#edbb7b';
    const margin=Math.max(8,Math.round(rim)),x=Math.round(margin*.48),y=w-x;
    const size=Math.max(24,Math.min(84,margin)),mini=Math.round(size*.75);
    const mid=Math.round(h*.54),top=Math.round(h*.31),end=Math.round(h*.8);
    const artAt=(id,cx,cy,n,finished=false)=>{
      ctx.drawImage(objectArt(id,finished),Math.round(cx-n/2),Math.round(cy-n/2),n,n);
    };
    const hero=(cx,cy)=>{
      glow(cx,cy,size*.85,tint+(done?'bc':'66'));
      artAt(key,cx,cy,size,done);
      if(done)star(cx-size*.35,cy-size*.23,light,3);
    };
    function sheet(cx,cy,n,colour=paperWhite) {
      const left=Math.round(cx-n/2),upper=Math.round(cy-n*.6);
      b(left+2,upper+3,n,n*1.16,shade);
      b(left,upper,n,n*1.16,paperEdge);b(left+1,upper+1,n-2,n*1.16-2,colour);
      b(left+n*.24,upper-2,n*.5,n*.14,'#ffffb8ad');
      b(left+n*.17,upper+n*.2,n*.5,2,ruby);
      for(let i=1;i<6;i++)b(left+n*.17,upper+n*(.2+i*.14),n*(.7-i%3*.09),1,navy+'9c');
    }
    function ruler(cx,cy,n) {
      b(cx-4,cy-n*.5+2,13,n,shade);
      b(cx-6,cy-n*.5,12,n,ink);b(cx-5,cy-n*.5+1,10,n-2,gold);
      b(cx+3,cy-n*.5+1,1,n-2,lemon);
      for(let i=0;i<n-7;i+=3)b(cx-5,cy-n*.5+i+4,i%15===0?6:3,1,brown);
    }
    function thread(cx,cy,col) {
      d(cx+1,cy+3,8,7,shade);d(cx,cy,8,8,ink);d(cx,cy,7,7,col);
      d(cx,cy,5,5,ink);d(cx,cy,4,4,col);
      for(const i of [-2,2])for(const j of [-2,2])b(cx+i,cy+j,2,2,ink);
    }
    function bend(cx,cy,endX,endY,sag,col) {
      for(let i=2;i>=0;i--)wire(cx,cy+i,endX,endY+i,sag,i===1?col:ink);
    }
    function strips(cx,cy,frames) {
      const n=Math.max(15,Math.min(34,mini-3)),left=Math.floor(cx-n/2);
      b(left+2,cy+2,n,frames*(n-6)+2,shade);b(left,cy,n,frames*(n-6)+2,ink);
      for(let i=0;i<frames;i++){
        const t=cy+2+i*(n-6);
        b(left+4,t,n-8,n-8,[ruby,navy,pine][i%3]);
        d(cx+1,t+(n-9)*.39,2,2,lemon);
        poly(violet,[left+4,t+n-9,cx-1,t+(n-8)*.46,left+n-5,t+n-9]);
        for(let j=0;j<n-10;j+=5){b(left+1,t+j,2,3,paperWhite);b(left+n-3,t+j,2,3,paperWhite)}
      }
    }
    function waves(cx,cy,colour) {
      for(let i=0;i<13;i++){
        const k=2+Math.round(Math.abs(Math.sin(i*.82))*(i%3+3));
        b(cx-k,cy+i*3,2*k,1,colour);
      }
    }
    // 小窗口仍保留站牌中的实物，窄幅下只在画面外缘露出桌上的近物。
    if(margin<14){
      artAt(key,2,end,38,done);
      return;
    }
    switch(key){
      case 'abc':
        sheet(x-4,end,mini);ruler(6,mid,Math.round(h*.47));artAt('pencil',x+6,end+3,mini);
        for(const [i,j] of [[-6,11],[6,6],[0,-4]])artAt('token',y+i,top+j,mini*.65);
        artAt('mug',y-3,end-4,mini+3);hero(x,top+2);
        break;
      case 'pony':
        for(const [i,j] of [[-4,-3],[5,8]])artAt('token',x+i,end+j,mini*.77);
        d(y-1,top+6,mini*.34,mini*.23,shade);
        artAt('mug',y,top,mini);hero(x,top+3);
        break;
      case 'kpsTag':
        bend(-2,top-24,w+3,top-37,29,oak);
        for(const [i,j,col] of [[-12,-5,rose],[w-43,-19,sky],[w-14,-30,lemon]]){
          b(i,top+j,32,42,shade);b(i-1,top+j-2,32,42,col);b(i,top+j+30,30,4,light);
          b(i+13,top+j-6,6,10,brown);b(i+14,top+j-6,4,8,gold);
        }
        d(y,end+5,mini*.48,mini*.34,shade);artAt('cln',y,end,mini);
        hero(x,mid+4);
        break;
      case 'kpsNib':
        ruler(7,end,size+18);sheet(y,mid,mini+6);artAt('pencil',y+9,mid+12,mini);
        for(const [a,z] of [[7,7],[27,11],[42,2]])d(a,top-30+z,14,8,light+'a8');
        hero(x,mid);
        break;
      case 'clk':
        artAt('gear',y,top,mini);artAt('gear',y-7,top+mini*.63,Math.round(mini*.5));
        artAt('gear',x,end,mini*.7);hero(x,top);
        break;
      case 'nct':
        bend(-4,end,margin+6,end+12,-10,sky);waves(x,end-13,mint);
        artAt('mug',y,end,mini);hero(x,top+8);
        break;
      case 'spn':
        bend(-3,end,margin+4,mid,32,orange);waves(y,top,mint);
        artAt('pkt',y,end,mini);hero(x,top);
        break;
      case 'mov':
        for(const i of [3,w-13]){
          b(i,0,10,h,ink);b(i+1,0,8,h,brown);b(i+2,0,1,h,gold);
          b(i-2,end-6,14,19,ink);b(i-1,end-5,12,17,lemon);b(i+1,end-3,8,13,brown);
        }
        artAt('kpsTag',y,top,mini);hero(x,mid);
        break;
      case 'kpsSill':
        for(let j=end;j<h;j+=14)for(let i=-((j-end)%28?18:0);i<w;i+=37){
          b(i,j,36,13,brown);b(i,j,35,2,oak);b(i+8,j+7,7,1,shadow);
        }
        artAt('nbg',x,end-mini*.39,mini);hero(y,end-size*.38);
        break;
      case 'sew':
        bend(-5,mid,margin+4,top,48,rose);bend(w-margin-9,mid,w+2,mid,21,mint);
        thread(y,top,gold);thread(y-4,top+21,mint);thread(x,end,lilac);
        artAt('cln',y,end,mini);hero(x,top);
        break;
      case 'cnr':
        sheet(x,mid-7,mini+5);artAt('pencil',x+3,mid+9,mini);
        ruler(w-7,end,mini+27);hero(y,top);
        break;
      case 'impr':
        for(const [i,j,col] of [[0,end,teal],[8,end-8,lilac],[w-mini,top,rose],[w-mini+7,top+6,lemon]]){
          b(i,j,mini,mini,light+'81');b(i+1,j+1,mini-2,mini-2,col+'b4');
          l(i+3,j+9,i+9,j+3,light,2);
        }
        hero(x+2,top);
        break;
      case 'pcd':
        for(const [i,col] of [[0,rose],[1,sky],[2,lemon]]){
          const j=x-8+i*6;
          b(j,end-3*i,5,39,ink);b(j+1,end-3*i+1,3,37,col);
          b(j+1,end-3*i+2,1,33,light);
        }
        artAt('post',y,top,mini);artAt('pencil',y-2,end,mini+7);
        hero(x,top+16);
        break;
      case 'bth':
        strips(y,top-15,4);strips(x-3,end-10,3);hero(x,top);
        break;
      case 'tgm':
        for(const [i,j,col] of [[y-8,top,teal],[y-3,top+19,lemon],[x-8,end,rose]]){
          poly(ink,[i,j,i+19,j,i,j+19]);poly(col,[i+1,j+1,i+16,j+1,i+1,j+16]);
        }
        artAt('nws',y,end,mini);hero(x,top);
        break;
      case 'pkt':
        bend(-8,top,margin+8,top,-19,mint);
        artAt('dkp',y,top,mini);artAt('dkp',y+3,top+12,mini);
        artAt('mug',y,end,mini);hero(x,mid);
        break;
      case 'vcr':
        strips(y,top,3);bend(-4,end,margin+1,end,13,navy);hero(x,top);
        break;
      case 'dpl':
        sheet(y,mid-4,mini);artAt('pencil',y+5,mid+9,mini);
        d(x,end,11,10,ink);d(x,end,9,8,ruby);d(x,end,6,5,rose);
        hero(x,top);
        break;
      case 'crn':
        b(x-1,0,4,top,ink);b(x,0,1,top,silver);hero(x,top);
        artAt('cln',y,end,mini);artAt('token',x-2,end,mini*.68);
        break;
      case 'btl':
        bend(w-margin-5,top,w+7,top,7,mint);artAt('post',y,end,mini+7);
        for(let i=0;i<8;i++)b(x-11+(i%4)*6,mid+20+i*7,4+i%4,1,sky);
        hero(x,mid-3);
        break;
      case 'pgr':
        bend(-8,top,margin,mid,8,orange);sheet(y,top,mini);
        artAt('mug',y-4,end,mini);hero(x,top+7);
        break;
      case 'hct':
        b(y-5,top,6,45,ruby);for(let i=0;i<40;i+=3)b(y,top+i+2,8,2,rose);
        for(const j of [top-12,end]){star(y+2,j,light,3);star(y-3,j+6,sky,2)}
        hero(x,mid);
        break;
      case 'lex':
        sheet(y,top+7,mini+6);artAt('pencil',y+5,top+15,mini);
        artAt('dkp',x,end,mini);hero(x,top+2);
        break;
      case 'dyr':
        for(let j=3;j<h;j+=10){b(3,j,6,6,ink);b(0,j+2,7,2,gold)}
        sheet(y,top,mini);artAt('pencil',y-4,end,mini);hero(x+2,mid);
        break;
      case 'cln':
        b(0,end,mini,mini,blue);
        for(let i=0;i<mini;i+=5){b(i,end+3,3,1,light);b(mini-3,end+i,1,3,light)}
        thread(y,top,rose);thread(y-2,top+20,gold);artAt('sew',y,end,mini);hero(x,top+10);
        break;
      case 'sod':
        for(let i=0;i<6;i++){
          const j=i%2?y-1:x+2,t=end-3*(i%3);
          d(j,t,8,4,ink);d(j,t-1,7,3,i%2?rose:lemon);d(j,t-2,4,2,light);
        }
        hero(y,top);
        break;
      case 'ocm':
        strips(x,end-17,4);strips(y,top,5);hero(x,top);
        break;
      case 'frq':
        l(x+1,mid,x-8,top-20,ink,3);l(x+2,mid,x-7,top-20,silver);
        d(x-6,top-19,3,3,rose);waves(y,top,lemon);artAt('spn',y,end,mini);hero(x,mid);
        break;
      case 'grt':
        strips(x,top,4);artAt('post',x,end,mini);hero(y,mid);
        break;
      case 'mdm':
        bend(-4,top,margin+4,mid,-14,sky);bend(w-margin-5,mid,w+4,top,23,orange);
        waves(y,end-8,mint);hero(x,mid-4);
        break;
      case 'sbt':
        strips(x,top-14,4);sheet(y,end,mini);artAt('pencil',y+6,end+4,mini);hero(y,top+4);
        break;
      case 'dkp':
        sheet(x,end,mini);artAt('pencil',x+8,end+5,mini);
        artAt('dkp',y,top+7,mini,true);hero(x,top-4);
        break;
      case 'nbg':
        for(let i=0;i<h;i+=13){l(4,i,4,i+14,pine,2);d(10,i,6,3,mint);d(1,i+6,5,3,pine)}
        b(0,end+10,w,9,brown);b(0,end+10,w,2,gold);
        artAt('mug',x,end-mini*.24,mini);hero(y,end-size*.24);
        break;
      case 'kal':
        artAt('post',x,top+14,mini);artAt('pencil',y,top,mini);
        hero(x,end-size*.35);artAt('token',y,end-mini*.3,mini);break;
      case 'jug':
        artAt('mug',x,top+4,mini);artAt('token',y,top,mini);
        b(0,end+7,w,8,brown);b(0,end+7,w,2,oak);hero(y,end-size*.29);
        artAt('mug',x,end-mini*.35,mini);break;
      case 'ses':
        sheet(x,end,mini);artAt('pencil',x+6,end,mini);
        artAt('token',y,top,mini);artAt('post',y,end,mini);hero(x,top+5);
        break;
      case 'rfl':
        hero(x,mid);sheet(y,top,mini);artAt('mug',y,end,mini);
        break;
      case 'nws':
        sheet(x,top,mini+6);artAt('post',x+4,top+9,mini);artAt('hct',x,end,mini);
        for(let j=2;j<h;j+=16){d(w-3,j,5,5,rose);d(w-3,j,2,2,lemon)}
        hero(y,mid);
        break;
    }
  }

  // 桌面纹理用局部的数列，切换视图不消耗任何玩法的随机数。
  function table(g, w, h, spec, done) {
    const [,kind,a,b,c,d] = spec;
    const dark='#'+a, low='#'+b, high='#'+c, key='#'+d;
    let value = parseInt(b,16);
    const rnd = n => ((value = Math.imul(value,1664525) + 1013904223 >>> 0) % n);
    const {box, pt, line, dot, wire, star} = g;
    const cut = Math.round(h*.23);
    g.grad(0, h, dark, low, high, low);
    if (kind === 'wood' || kind === 'board') {
      for (let y=-8; y<h; y+=29) {
        box(0,y,w,1,'#160e264d');
        box(0,y+1,w,1,'#fff1bb4b');
        for (let i=0;i<w*.22;i++) {
          const x=rnd(w), yy=y+3+rnd(25);
          box(x,yy,4+rnd(33),1,i%3?'#1808171f':'#fff1bf18');
        }
        if (kind==='wood') {
          const x=rnd(w);
          dot(x,y+15,11,3,'#230f2536');
          dot(x,y+15,9,2,low);
          dot(x,y+15,5,1,'#2715284a');
        }
      }
      if (kind==='board') {
        for (let x=-10;x<w;x+=22) for(let y=-8;y<h;y+=22) {
          if ((x+y+18)%44) box(x,y,22,22,'#17133632');
          box(x,y,1,1,'#e3f1ea70');
        }
      }
    } else if (kind === 'cloth' || kind === 'tile' || kind === 'grid') {
      const n = kind==='cloth' ? 17 : kind==='tile' ? 24 : 9;
      for (let x=0;x<w;x+=n) {
        if(kind==='cloth')box(x,0,8,h,'#180c3042');
        box(x,0,1,h,kind==='tile'?'#0e123058':'#fff4df3b');
        if(kind==='tile')box(x+1,0,1,h,'#fffde54d');
      }
      for (let y=0;y<h;y+=n) {
        if(kind==='cloth')box(0,y,w,8,'#190d3740');
        box(0,y,w,1,kind==='tile'?'#0e123058':'#ffeed336');
        if(kind==='tile')box(0,y+1,w,1,'#fffde54d');
      }
      if (kind==='grid') box(9,0,1,h,'#992a385c');
      if (kind==='cloth') for(let y=0;y<h;y+=3) box(0,y,w,1,'#ffd79610');
    } else if (kind==='film' || kind==='metal' || kind==='stripe') {
      for (let x=-h;x<w;x+=kind==='stripe'?17:7) line(x,0,x+h,h,kind==='stripe'?'#f6bea820':'#37426024',kind==='stripe'?6:2);
      for (const x of [0,w-10]) {
        box(x,0,10,h,'#1c1a39a3');
        box(x+1,0,1,h,'#e4e8fd36');
        for(let y=5;y<h;y+=kind==='film'?11:24) {
          if (kind==='film')box(x+2,y,5,6,'#dacfd962');
          else if(kind==='stripe')dot(x+5,y,2,2,y%3||done?key:low);
          else {dot(x+5,y,3,3,'#20314b');dot(x+5,y,2,2,'#90a8b0');line(x+4,y+1,x+6,y-1,'#384861')}
        }
      }
      if(kind==='stripe') {
        wire(-6,5,w+4,5,12,'#281b48');
        for(let x=5;x<w;x+=12)dot(x,Math.round(5+48*x/w*(1-x/w)),2,2,x%8===5?'#f7e4a5':key);
      }
    } else {
      g.grad(0,cut,dark,low,high);
      g.grad(cut,h-cut,low,dark,low);
      for(let x=0;x<w;x+=6) {
        const bh=3+rnd(16);
        box(x,cut-bh,7,bh,dark);
        for(let i=1;i<bh-2;i+=4) if (rnd(4)) box(x+1+rnd(2)*3,cut-i-2,2,2,key);
      }
      for(let i=0;i<w*2;i++)box(rnd(w),cut+rnd(h-cut),1+rnd(13),1,i%4?high+'73':key+'78');
      for(let i=0;i<w/4;i++)pt(rnd(w),rnd(cut),'#fff3cf95');
      if(kind==='rain')for(let i=0;i<w*.55;i++) {
        const x=rnd(w),y=rnd(h);
        line(x,y,x-3,y+9,'#9ee4ee60');
      }
    }
    g.glow(35,cut,Math.max(64,h*.8),key+'57');
    g.grad(0, h, '#1d112643','#15112900','#19112c41');
    for(let i=0;i<w/10;i++)pt(rnd(w),rnd(h),'#fffbdb65');
    if(done)for(let i=0;i<23;i++)star(rnd(w),rnd(h),'#fff1b8',i%3+1);
  }

  const ink='#251c3c', shadow='#513456', paperWhite='#fff2cb', light='#fffdf2', lemon='#ffe275';
  const orange='#e68942', rose='#f55d68', ruby='#af355c', blue='#4388cb', navy='#364c8b';
  const mint='#87e5bc', pine='#21656a', teal='#2ca4a1', sky='#97e1f3', brown='#9e5641';
  const oak='#dd9654', gold='#f5bf69', silver='#c2c6e0', violet='#8a68c1', lilac='#c6baf7';

  // 每件物品按 48 格绘制一次，既能别在站牌边，也能摊在桌上。
  function objectArt(id, done) {
    const {c,box:b,line:l,dot:d,star,poly,wire}=art(null,48,48);
    const dark=done?lemon:ink;
    function path(pts,color=ink,width=1) {
      for(let i=2;i<pts.length;i+=2)l(pts[i-2],pts[i-1],pts[i],pts[i+1],color,width);
    }
    function shape(col,pts) {
      poly(col,pts);path([...pts,pts[0],pts[1]]);
    }
    function rect(x,y,w,h,fill,lit,shade) {
      b(x,y,w,h,ink);b(x+1,y+1,w-2,h-2,fill);
      if(lit){b(x+1,y+1,w-2,1,lit);b(x+1,y+2,1,h-3,lit)}
      if(shade){b(x+2,y+h-2,w-3,1,shade);b(x+w-2,y+2,1,h-3,shade)}
    }
    function disk(x,y,r,col,glint) {
      d(x,y,r,r,ink);d(x,y,r-1,r-1,col);
      if(glint)b(x-Math.floor(r*.48),y-Math.floor(r*.55),Math.max(1,Math.floor(r*.6)),1,glint);
    }
    function bead(x,y,col) {
      d(x,y,4,2,ink); d(x,y,3,1,col);b(x-1,y-1,3,1,lemon);
    }
    function reel(x,y,r,base) {
      disk(x,y,r,base,light);disk(x,y,3,silver);
      for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]])d(x+dx*(r-3),y+dy*(r-3),1,1,ink);
    }
    function envelope(x,y,w,h,color) {
      rect(x,y,w,h,color,light,oak);
      path([x,y,x+(w>>1),y+(h>>1)+1,x+w-1,y],brown);
      b(x+(w>>1)-1,y+(h>>1),3,3,rose);
    }
    function plant(x,y,bloom) {
      l(x,y,x,y-11,pine,2);
      d(x-3,y-7,4,2,pine);d(x+4,y-10,4,3,pine);
      d(x-3,y-8,3,1,mint);d(x+4,y-11,3,1,mint);
      if(bloom)disk(x,y-14,4,rose,light);
    }
    function face(x,y) {
      b(x-4,y,2,3,ink);b(x+3,y,2,3,ink);
      b(x-1,y+3,3,1,ink);b(x-7,y+3,3,1,rose);b(x+5,y+3,3,1,rose);
    }
    function screen(x,y,w,h,base) {
      rect(x,y,w,h,base,light,shadow);
      rect(x+3,y+3,w-6,h-6,ink,shadow,navy);
      b(x+5,y+5,w-10,h-10,done?mint:sky);
    }
    function starSeal(x,y,col) {
      shape(col,[x,y-7,x+2,y-3,x+7,y-2,x+4,y+1,x+4,y+6,x,y+4,x-5,y+6,x-4,y+1,x-7,y-2,x-2,y-3]);
    }
    d(24,41,19,3,'#1b133850');
    switch (id) {
      case 'abc':
        rect(3,5,42,36,brown,gold,shadow);
        rect(6,8,36,30,shadow,ink,brown);
        for(let i=0;i<4;i++) {
          const x=10+9*i;
          b(x,9,2,28,lemon);b(x+1,9,1,28,orange);
          bead(x,done&&i===3?14:11,rose);
          const rise=[1,0,2,1][i];
          for(let j=0;j<3;j++)bead(x,j<rise?21+5*j:26+5*j,done?mint:oak);
        }
        rect(4,16,40,4,orange,gold);
        for(const x of [4,42])for(const y of [6,38])b(x,y,2,2,paperWhite);
        break;
      case 'pony':
        shape(oak,[11,35,14,31,21,26,19,21,12,25,6,23,6,17,15,8,15,3,21,7,27,6,34,10,36,16,39,32,34,36]);
        path([18,9,7,19,8,21],lemon,2);
        shape(brown,[24,6,33,7,39,16,36,17,41,23,36,23,39,30,34,30,30,16]);
        b(17,12,3,4,ink);b(18,12,1,1,light);b(9,20,2,1,ink);
        path([30,32,21,30,24,23,23,19],brown,2);
        rect(9,32,30,5,rose,lemon,ruby);rect(6,37,36,6,brown,gold,shadow);
        if(done)star(24,21,lemon,3);
        break;
      case 'kpsTag':
        path([20,10,20,6,22,3,28,3,30,6,30,10,24,14,24,18,3,27,45,27,24,18],ink,2);
        path([21,8,21,6,23,4,28,4,30,8,26,12],light);
        shape(paperWhite,[17,14,29,14,34,20,34,42,12,42,12,20]);
        disk(23,19,3,brown);b(22,14,2,6,rose);
        path([15,28,30,24,31,32,17,36,15,28],ruby,2);
        path([18,30,28,27],rose);
        if(done)shape(pine,[27,39,31,35,34,39]);
        break;
      case 'kpsNib':
        rect(5,6,34,34,paperWhite,light,oak);
        for(let i=10;i<39;i+=5){b(i,8,1,30,sky);b(7,i,30,1,sky)}
        b(10,7,1,32,rose);
        for(const y of [12,22,32])rect(3,y,6,3,silver);
        shape(blue,[11,34,30,15,36,21,17,40,9,42]);
        l(15,35,31,19,sky,2);
        shape(gold,[11,34,17,40,9,42]);
        shape(rose,[30,15,36,9,42,15,36,21]);
        path([29,17,34,22],light,2);b(9,40,3,3,ink);
        if(done){d(19,17,7,2,blue);d(19,15,4,3,blue)}
        break;
      case 'clk':
        rect(22,3,5,9,gold);rect(18,2,13,4,silver,light);
        for(const x of [10,37]) {
          disk(x,11,8,rose,lemon);
          l(24,26,x,42,ink,3);l(24,26,x,42,gold);
        }
        disk(24,25,17,ruby);disk(24,25,14,paperWhite);
        for(const [x,y] of [[24,13],[36,25],[24,37],[12,25]])b(x-1,y-1,2,2,brown);
        path([16,20,24,25,done?32:26,done?20:14],navy,2);disk(24,25,2,rose);
        break;
      case 'nct':
        path([5,28,5,18,9,12,16,7,31,7,38,12,42,19,42,29],ink,4);
        path([7,24,7,17,14,10,32,10,41,19,41,25],violet,2);
        rect(3,22,10,15,rose,lemon,ruby);rect(36,22,10,15,rose,lemon,ruby);
        for(const x of [10,34])rect(x,20,5,20,navy,silver);
        shape(done?mint:sky,[24,14,31,29,30,34,27,37,21,37,17,33,17,29]);
        l(24,21,20,30,light,2);b(23,34,4,1,blue);
        break;
      case 'spn':
        rect(2,9,44,30,silver,light,navy);
        rect(5,12,38,18,ruby,rose,shadow);
        b(6,14,36,3,gold);b(6,18,36,1,lemon);
        reel(13,22,6,paperWhite);reel(35,22,6,paperWhite);
        rect(20,19,9,7,shadow);b(21,20,done?6:3,5,mint);
        shape(navy,[10,38,12,31,36,31,38,38]);b(18,34,12,2,brown);
        for(const x of [5,41]) b(x,34,2,2,ink);
        break;
      case 'mov':
        rect(15,5,18,12,brown,gold,shadow);rect(18,8,12,7,ink);
        rect(3,12,42,29,brown,oak,shadow);
        for(let x=5;x<42;x+=4)b(x,37,2,1,orange);
        b(4,21,40,2,ink);
        for(const x of [9,34]) {
          rect(x,12,5,29,oak,gold,brown);rect(x-1,20,7,6,gold,lemon,brown);
        }
        shape(done?mint:paperWhite,[19,25,20,18,29,20,28,31,17,29]);
        path([23,15,23,21],ruby);b(21,25,5,1,rose);
        break;
      case 'kpsSill':
        rect(5,14,38,19,pine,mint,ink);rect(8,17,32,12,sky);
        plant(20,26,done);
        b(6,23,35,4,pine);b(10,16,4,17,teal);
        shape(brown,[6,31,17,25,41,25,41,36,33,42,7,42]);
        shape(orange,[6,31,17,25,41,25,32,31]);
        b(8,32,24,2,gold);l(32,33,32,41,shadow);
        for(const x of [16,24,32])d(x,28,2,1,brown);
        break;
      case 'sew':
        rect(9,9,21,30,blue,sky,navy);
        for(let y=12;y<38;y+=4)l(10,y,28,y-3,sky);
        for(const y of [5,36])rect(5,y,29,6,brown,oak,shadow);
        wire(19,32,42,8,21,done?lemon:mint);
        l(24,40,41,7,ink,3);l(25,40,42,8,light,1);
        disk(35,35,7,rose,light);for(const x of [32,36])for(const y of [33,37])b(x,y,2,2,ruby);
        break;
      case 'cnr':
        rect(6,4,32,38,paperWhite,light,oak);
        b(9,8,26,3,ruby);b(9,12,25,1,shadow);
        for(let y=15;y<37;y+=3){b(9,y,10,1,brown);b(21,y,14,1,brown)}
        shape(done?orange:lemon,[13,18,23,18,24,22,27,24,32,25,33,30,12,30]);
        b(13,28,19,2,light);
        path([18,21,20,24,23,21],rose);
        l(32,28,42,40,ink,4);l(33,29,42,40,brown,2);
        d(23,23,12,12,navy+'5e');d(23,23,10,10,'#bbf7ff4a');l(15,20,20,15,light,2);
        break;
      case 'impr':
        rect(0,9,48,30,shadow,oak,ink);
        for(let i=0;i<6;i++){
          const col=i%3,row=Math.floor(i/3),x=2+col*15,y=13+row*12;
          b(x,y,14,10,paperWhite);
          if(col===2){
            c.getContext('2d').drawImage(imgSets.old,288,row*91,144,91,x+1,y+1,12,8);
          }else{
            const pen=[violet,blue,navy,brown][row*2+col];
            b(x+1,y+1,12,8,'#f5ddae');b(x+2,y+7,10,1,oak);
            l(x+3,y+3,x+8,y+2,pen);l(x+5+row,y+2,x+4+col,y+5,pen);
          }
        }
        break;
      case 'pcd':
        rect(3,11,41,29,paperWhite,light,oak);rect(6,14,35,19,violet);
        b(7,22,33,10,rose);d(24,23,5,5,lemon);b(7,26,33,6,navy);
        for(let i=0;i<4;i++)b(20+i,26+2*i,8-i*2,1,gold);
        for(const x of [8,11,14,31,34,37])b(x,21+x%4,3,4-x%4,shadow);
        rect(32,6,12,15,light,lemon,oak);b(34,8,8,10,done?mint:sky);b(36,12,5,4,ruby);
        b(7,35,20,1,brown);b(7,37,11,1,brown);
        if(done)star(22,15,light,3);
        break;
      case 'bth':
        rect(4,3,26,39,paperWhite,light,brown);
        for(const [i,col] of [sky,rose].entries()) {
          const y=6+i*17;
          rect(7,y,20,15,col);disk(17,y+8,6,gold);face(17,y+6);
        }
        disk(35,30,9,orange,lemon);d(38,23,4,2,pine);d(33,21,3,2,mint);
        b(31,26,3,3,light);if(done)star(36,13,lemon,4);
        break;
      case 'tgm':
        shape(rose,[8,4,18,14,8,14]);shape(orange,[18,14,29,4,29,14]);
        shape(lemon,[8,14,29,14,19,25]);
        shape(mint,[19,25,29,15,29,35]);shape(blue,[9,35,19,25,29,35]);
        shape(violet,[9,35,29,35,34,41,14,41]);shape(done?rose:teal,[29,35,41,22,41,33,34,41]);
        b(14,16,2,2,ink);b(22,16,2,2,ink);
        break;
      case 'pkt':
        disk(24,7,5,silver);disk(24,7,3,shadow);
        d(24,26,18,18,ink);d(24,26,17,17,orange);d(24,25,16,15,gold);
        screen(12,14,25,20,rose);face(24,22);
        for(const x of [17,24,31])disk(x,x===24?39:37,2,ruby);
        if(done)star(36,12,light,3);
        break;
      case 'vcr':
        rect(2,9,44,30,shadow,navy,ink);rect(4,12,40,21,ink);
        for(const x of [13,35])reel(x,22,8,silver);
        rect(18,13,12,19,paperWhite,light,oak);b(20,15,8,4,rose);
        for(let y=21;y<29;y+=3)b(20,y,7,1,navy);
        b(5,35,37,1,silver);b(37,35,5,1,done?mint:rose);
        break;
      case 'dpl':
        rect(5,6,32,36,paperWhite,light,oak);
        for(const x of [9,21,33])b(x,10,1,27,rose);
        for(const y of [10,23,36])b(9,y,25,1,rose);
        path([13,15,18,15,16,13,14,19,19,20],ink,2);
        path([24,17,30,13,28,21,25,19],ink,2);
        disk(34,26,7,ruby,rose);rect(30,30,9,7,brown,orange);rect(26,35,17,7,ruby,rose,brown);
        if(done){b(11,25,9,9,rose);b(13,27,5,4,paperWhite)}
        break;
      case 'crn':
        b(23,2,3,12,silver);rect(19,10,11,6,navy,sky);
        path([20,14,9,23,10,31,15,35],ink,3);path([28,14,39,23,38,31,33,35],ink,3);
        path([21,15,10,23,11,31],sky);path([29,15,40,23,39,31],sky);
        shape(gold,[14,23,14,17,21,22,27,22,33,17,33,26,36,32,31,41,17,41,12,34]);
        face(24,29);b(20,38,8,3,rose);
        if(done)star(36,9,lemon,3);
        break;
      case 'btl':
        shape(teal,[19,9,29,9,29,16,37,22,37,40,33,43,15,43,11,40,11,22,19,15]);
        rect(19,3,10,9,oak,gold,brown);rect(16,10,16,5,mint,light,pine);
        b(14,23,2,14,light);b(16,20,3,2,mint);envelope(18,25,16,11,done?lemon:paperWhite);
        b(19,14,10,2,rose);path([29,15,36,12,37,17,29,15,35,21],rose,2);
        break;
      case 'pgr':
        rect(5,10,38,29,navy,silver,ink);rect(8,14,32,15,pine);b(10,16,28,11,done?lemon:mint);
        for(let i=0;i<6;i++){const x=12+4*i;b(x,18,2,6,pine);b(x,20,1,2,mint)}
        rect(8,32,8,4,rose);rect(21,32,7,4,sky);rect(30,32,7,4,sky);
        for(const x of [17,25])b(x,6,6,4,shadow);
        break;
      case 'hct':
        for(const [x,y] of [[12,35],[34,35]]){disk(x,y,7,ruby);disk(x,y,4,sky)}
        shape(silver,[15,29,33,5,34,14,18,34]);
        shape(light,[32,29,12,4,13,13,28,34]);
        disk(23,22,3,gold);
        for(const y of [7,11,15,19,23,27])b(37,y,6,2,rose);
        b(42,6,3,22,ruby);if(done)star(8,9,lemon,3);
        break;
      case 'lex':
        screen(6,4,36,21,navy);
        b(14,12,9,1,pine);b(14,16,18,1,pine);b(26,12,7,1,pine);
        shape(blue,[6,24,41,24,45,40,42,43,4,43,2,41]);
        for(let y=28;y<40;y+=4)for(let x=8;x<40;x+=5) b(x,y,4,3,x>35?rose:paperWhite);
        break;
      case 'dyr':
        rect(6,5,36,39,rose,paperWhite,ruby);rect(10,7,29,34,paperWhite,light,oak);
        for(let y=9;y<40;y+=6)rect(3,y,10,3,silver);
        b(16,12,18,10,sky);d(30,16,3,3,lemon);
        shape(done?teal:blue,[16,20,22,15,26,19,29,16,34,21,16,21]);
        for(let y=26;y<38;y+=4)b(17,y,y===34?10:18,1,navy);
        b(32,3,5,9,ruby);
        break;
      case 'cln':
        disk(24,33,11,gold);disk(24,19,14,gold,light);
        for(const x of [10,38]){disk(x,14,7,brown);disk(x,35,6,orange)}
        for(const x of [17,31])disk(x,18,2,ink,light);
        d(24,24,6,4,paperWhite);d(24,22,3,2,ink);
        b(20,33,8,7,done?mint:rose);path([21,34,26,38],light);path([26,34,21,38],light);
        break;
      case 'sod':
        disk(24,25,18,navy);
        for(let i=0;i<16;i++) {
          const a=i*Math.PI/8;
          disk(Math.round(24+Math.cos(a)*17),Math.round(25+Math.sin(a)*17),3,blue,sky);
        }
        disk(24,24,15,paperWhite);disk(24,24,12,rose);starSeal(24,24,done?mint:lemon);
        break;
      case 'ocm':
        rect(6,9,10,8,shadow,silver);rect(17,6,17,12,silver,light,navy);
        rect(3,13,42,25,silver,light,navy);b(4,20,40,14,ink);
        disk(24,26,13,shadow);disk(24,26,11,silver);disk(24,26,9,ink);disk(24,26,6,navy,sky);
        b(27,29,2,2,blue);rect(35,15,7,4,done?lemon:sky);b(6,23,4,3,rose);
        break;
      case 'frq':
        l(11,18,37,3,ink,2);l(12,18,38,3,silver);disk(38,3,2,gold);
        rect(3,14,42,27,brown,gold,shadow);rect(6,17,36,7,paperWhite);
        for(let x=8;x<41;x+=3)b(x,18,1,x%2?4:2,navy);
        b(done?32:17,17,2,7,rose);rect(7,26,22,12,ink);
        for(let y=27;y<38;y+=2)b(8,y,20,1,oak);
        disk(36,32,5,silver);l(36,32,38,29,ink);
        break;
      case 'grt':
        rect(3,10,42,28,lemon,paperWhite,orange);b(6,13,36,21,navy);
        d(23,22,8,8,gold);path([6,18,16,24,30,24,42,18],ink);
        b(6,29,36,5,shadow);
        for(let x=8;x<43;x+=4)b(x,13,2,21,ink+'a2');
        envelope(done?25:10,20,13,8,paperWhite);b(17,38,13,3,oak);
        break;
      case 'mdm':
        path([9,25,3,24,3,16,10,9,37,9,44,16,44,24,36,25],ink,2);
        shape(rose,[5,22,5,15,14,7,34,7,43,15,43,23,34,23,31,15,17,15,14,22]);
        b(16,9,16,2,lemon);
        shape(ruby,[14,18,32,18,41,36,39,41,9,41,6,36]);
        disk(24,30,10,paperWhite);disk(24,30,4,done?mint:rose);
        for(let i=0;i<8;i++)d(Math.round(24+7*Math.cos(i*.785)),Math.round(30+7*Math.sin(i*.785)),1,1,ink);
        break;
      case 'sbt':
        rect(5,16,38,25,navy,silver,ink);
        shape(ink,[5,16,4,10,39,3,40,9]);b(5,17,38,6,ink);
        for(const x of [8,17,26,35]){l(x,18,x+3,21,paperWhite,2);l(x,14-Math.floor(x/5),x+2,10-Math.floor(x/5),paperWhite,2)}
        b(10,28,27,2,sky);b(10,33,done?27:18,2,paperWhite);
        break;
      case 'dkp':
        shape(done?teal:blue,[6,5,36,5,42,11,42,42,6,42]);
        rect(14,5,20,13,silver,light,navy);b(26,7,5,9,ink);
        rect(12,22,24,20,paperWhite,light,oak);b(13,23,22,4,rose);
        for(const y of [30,34,38])b(15,y,18,1,blue);
        b(8,37,3,3,ink);b(38,37,3,3,ink);
        break;
      case 'nbg':
        plant(17,26,done);plant(29,20,done);plant(24,25,true);
        shape(orange,[10,24,37,24,33,41,14,41]);rect(7,22,34,6,brown,gold,shadow);
        b(15,29,3,10,gold);rect(22,30,8,8,paperWhite);d(26,34,2,2,rose);
        break;
      case 'nws':
        rect(5,5,38,38,paperWhite,light,oak);
        for(let i=0;i<8;i++) {
          const x=Math.round(24+Math.cos(i*Math.PI/4)*11),y=Math.round(24+Math.sin(i*Math.PI/4)*11);
          d(x,y,5,5,ruby);d(x,y,4,4,rose);d(x,y,2,2,paperWhite);
        }
        disk(24,24,8,ruby);starSeal(24,24,done?lemon:paperWhite);
        break;
      case 'kal':
        rect(8,15,35,17,violet,lilac,navy);rect(37,16,7,15,oak,lemon,brown);
        for(const i of [24,28,32])b(i,16,2,15,gold);
        disk(15,23,14,brown,lemon);disk(15,23,12,lemon);disk(15,23,10,navy);
        for(let i=0;i<6;i++){
          const v=i*Math.PI/3;
          d(15+Math.sin(v)*6,23+Math.cos(v)*6,2,2,i%2?mint:done?lemon:rose)
        }
        disk(15,23,3,done?ruby:sky);break;
      case 'jug':
        rect(1,21,45,9,brown,oak,shadow);rect(6,21,35,20,ruby,orange,shadow);
        rect(8,22,31,16,paperWhite,light,lemon);b(9,27,29,2,teal);b(10,34,27,2,navy);
        rect(3,17,41,6,ruby,rose,shadow);rect(8,13,31,6,rose,orange,ruby);
        rect(19,8,9,7,brown,oak,ink);
        for(const i of [10,33])path([i,10,i-3,7,i+1,2],paperWhite,2);
        if(done){b(18,24,11,10,lemon);b(21,26,4,6,orange);b(19,28,8,2,ruby)}
        break;
      case 'ses':
        path([15,15,15,4,33,4,33,14],gold,3);
        shape(oak,[6,11,38,11,42,41,7,41]);rect(6,12,31,31,paperWhite,lemon,brown);
        path([10,17,23,17,23,28,32,28,32,36],pine,4);path([10,35,19,35,19,25,11,25],brown,2);
        disk(31,36,4,ruby);disk(31,36,2,lemon);
        if(done){disk(15,21,8,brown);disk(19,18,5,orange);d(20,18,2,2,ink);d(24,20,4,2,ruby)}
        else {d(9,16,2,3,ink);d(12,14,2,2,ink);d(13,18,3,2,ink)}
        break;
      case 'rfl':
        path([11,14,24,3,38,14],gold,2);
        rect(7,11,34,32,brown,orange,oak);rect(10,14,28,26,navy,silver,blue);
        b(13,17,22,20,mint);path([14,26,22,18],light,2);path([19,26,26,19],paperWhite,1);
        if(done){disk(28,27,5,orange);d(28,34,6,3,ruby);starSeal(16,33,lemon)}
        break;
      case 'pencil':
        shape(oak,[7,33,33,7,41,15,15,41,4,44]);
        shape(rose,[7,33,33,7,41,15,15,41]);
        path([10,34,34,10],lemon,2);path([28,12,36,20],silver,3);b(5,40,4,4,ink);
        break;
      case 'mug':
        disk(36,24,9,paperWhite);disk(36,24,5,blue);rect(7,11,26,28,paperWhite,light,oak);
        d(20,11,13,5,navy);d(20,11,11,4,brown);d(20,12,8,2,shadow);starSeal(20,26,rose);
        break;
      case 'token':
        disk(24,25,17,orange,light);disk(24,23,16,gold,light);disk(24,23,12,orange,light);
        starSeal(24,22,lemon);
        break;
      case 'post':
        envelope(4,11,40,28,paperWhite);rect(31,9,12,13,light,lemon,orange);b(33,11,8,9,teal);star(37,15,lemon,2);
        break;
      case 'gear':
        for(let i=0;i<8;i++) {
          const x=Math.round(24+14*Math.cos(i*Math.PI/4)),y=Math.round(24+14*Math.sin(i*Math.PI/4));
          rect(x-3,y-3,7,7,gold);
        }
        disk(24,24,15,oak,light);disk(24,24,10,brown);disk(24,24,6,lemon);
        rect(22,22,5,5,ink);
        break;
    }
    if(done)star(38,6,dark,3);
    return c;
  }
})();
