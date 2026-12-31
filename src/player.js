(() => {
  'use strict';
  // 以甲片开头为公共零点。head 存公共秒，markA/B 与 start、end 存原带秒。
  // 内部时钟只走 0.1 秒的整数格，循环计时以实际经过的毫秒计，切源不跳帧。
  const bells = {A:[5,5.8], B:[42,42.8]};
  const shift = bells.B[0]-bells.A[0], filmEnd=10, seam=filmEnd+shift, reelEnd=60;
  const lanes={A:'甲片',B:'乙卷'};
  const cues = {
    A:[
      [0,'码头水声，字幕片头。'],
      [1.7,'一声汽笛，江面起风。',10],
      [5,'船钟，第一下。',19],
      [5.8,'船钟，第二下。',17],
      [7,'风小了，水声渐远。'],
      [8.8,'一串脚步声，画面淡出。',9],
      [10,'画面黑了。甲片到这里就结束了。']
    ],
    B:[
      [0,'后窗收音，卷头留白。'],
      [8.7,'有人把架子放到窗台。',9],
      [17.3,'门帘一响。',6],
      [28.5,'推车经过。',10],
      [38.7,'远处传来汽笛。',8],
      [42,'船钟，第一下。',19],
      [42.8,'船钟，第二下。',17],
      [44,'广播开关弹回去。',7],
      [45.8,'地上拖过几双鞋。',8],
      [47,'窗边的带子还在转。']
    ]
  };
  // 电台公开试播只拿到成片；两处播放器共用甲片的钟点与字幕。
  Q.publicClip=Object.freeze({
    end:filmEnd,beats:Object.freeze(bells.A.slice()),
    caption(seconds){return cues.A.filter(([t])=>t<=seconds).at(-1)?.[1]||''}
  });
  // 未获得定向许可时，私段不进波形、定位表或文字记录。
  const tail = [
    [47,'甲片已结束，乙卷继续。无关谈话略去。',9],
    [49,'后窗女声　「毛豆，凳子分两摞。」',14],
    [51.8,'后窗女声　「你又看不见路了。」',15],
    [54.8,'塑料凳脚轻轻碰了一下。',7],
    [55.5,'近处的姑娘　「哎。」',11],
    [56,'旁人开口，内容略去。',8],
    [58.8,'门闩落下。',12],
    [60,'乙卷到头。']
  ];
  // 一处判定同时守住波形、字幕、摘录、纸回执和场景回放。目录与公开钟点可提前核。
  Q.tapeCleared=(x=S)=>{
    const c=x.clues;
    return !x.guest&&!!(c.terms&&c.sync&&c.catalog&&c.consent&&(c.l62||c.camera));
  };
  // 早期校对席只留有剪辑完成标记，若留存了起止点，须同时核对这两端。
  Q.mayRewind=(x=S)=>{
    const span=x.track?.saved;
    return !!x.clues.cut&&Q.tapeCleared(x)&&
      (span==null||span.start===49&&span.end===56&&span.offset===shift)
  };
  Q.recoveredCues=()=>Q.mayRewind(S)?tail.filter(c=>c[0]>=49&&c[0]<56):[];
  Q.tapeClipAllowed=(clip,x=S)=>{
    if(clip.id!=='deck')return true;
    if(x.guest)return false;
    if(Q.tapeCleared(x))return true;
    if(!Number.isFinite(clip.head))return !clip.quote||R.deck.text.includes(clip.quote);
    return clip.channel==='A'?clip.head<=filmEnd:
      clip.channel==='B'&&Number.isFinite(clip.offset)&&clip.head+clip.offset<=seam;
  };
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,Math.round((Number.isFinite(n)?n:min)*10)/10));
  const time=n=>`${n>=60?'01':'00'}:${(n%60).toFixed(1).padStart(4,'0')}`;
  const field=(key,name,max)=>`<input aria-label="${name}" data-tape="${key}" type="number" min="0" max="${max}" step="0.1" inputmode="decimal" placeholder="—">`;
  const cmd=(key,text,val='',cls='tool',props='')=>b('reel'+key,text,val,cls,props);
  let root=null, dom={}, t, run=null, raf=0, previewAt=null, reviewedEnd=0, lastKey='';
  const seconds=(lane=t.channel)=>clamp(t.head+(lane==='B'?t.offset:0),0,reelEnd);
  const synced=()=>!!(S.guest?t.sync:S.clues.sync)&&t.offset===shift&&t.markA===5&&t.markB===42;
  const permitted=()=>synced()&&Q.tapeCleared();
  const privateOpen=()=>permitted()&&t.tail===true;
  // 只记播放头实际显露过的字幕。前四格是选段，第五格只用于判断能否点明越界的是谁。
  const heardBits=new Map([[49,1],[51.8,2],[54.8,4],[55.5,8],[56,16]]);
  const heard=sec=>!!(S.river.flags.tapeHeard&heardBits.get(sec));
  const heardExcerpt=()=>(S.river.flags.tapeHeard&15)===15;
  function saveLabel(){
    dom['edge-end'].textContent=reviewedEnd&&t.end&&t.end!==reviewedEnd?'试听新剪口':'重听末尾';
    dom.keep.textContent=heardExcerpt()&&!cutProblem()?'确认选段':'核对选段';
  }
  const atSeam=()=>synced()&&seconds('B')===seam;
  const endOf=lane=>lane==='A'?filmEnd:privateOpen()?reelEnd:seam;
  const events=lane=>lane==='B'&&privateOpen()?cues.B.slice(0,-1).concat(tail):cues[lane];
  const lineAt=(lane,pos)=>lane==='B'&&pos===seam&&permitted()?tail[0]:
    events(lane).reduce((prev,cue)=>cue[0]<=pos?cue:prev);
  // 封条外不画未来的波形或刻度。对齐两轨时留足空间看清两个钟点。
  const span=()=>Math.max(filmEnd+5,(permitted()?reelEnd:seam)-t.offset);
  const exploring=()=>window.QCWorld?.modern?.()&&S.story.questionsOnly;
  function noteKey(){
    if(!root||!t||S.guest||Q.mayRewind(S))return '';
    if(!t.markA||!t.markB)return !t.markA?'A':'B';
    if(!synced())return 'shift';
    if(privateOpen())return 'excerpt';
    return atSeam()&&permitted()?'more':'seam';
  }
  Q.tapeGuide=noteKey;
  function updateNote(){
    const next=noteKey();
    if(lastKey===next)return;
    lastKey=next;
    if(next)setDutyNote();
  }
  function save(){if(!S.guest){updateNote();QCWorld.refreshFact?.();persist()}}
  function say(message,error='',warning=!!error,trackRow=null){
    // 标记时紧跟在该卷波形后。校钟与剪辑仍用表单下方的同一个状态栏。
    if(trackRow&&dom.manual)dom.tracks.after(dom.feedback);
    else if(trackRow)trackRow.after(dom.feedback);
    else if(dom.feedback.parentElement!==root)dom.afterFilm.before(dom.feedback);
    dom.feedback.classList.toggle('tape-warning',warning);
    dom.feedback.textContent=message;
    if(trackRow||error==='cut'||error==='sync')dom.feedback.scrollIntoView({block:'nearest'});
    if(error&&!S.guest){
      S.tried[error]=(Number(S.tried[error])||0)+1;
      S.loops+=2;
      badge();
    }
  }
  function trackRow(lane){
    const isA=lane==='A',name=lanes[lane];
    return `<div class="tape-row row-${lane}" data-tape="row${lane}">
      ${cmd('Lane',isA?'甲 · 成片':'乙 · 后窗',lane,'tool',`data-tape="lane${lane}" aria-label="选听${name}"`)}
      <div class="tape-wave" data-tape="wave${lane}">
        <canvas data-tape="canvas${lane}" width="960" height="42" aria-hidden="true"></canvas>
        <span data-tape="beyond${lane}" class="tape-hatch" aria-hidden="true"></span>
        ${isA?'':'<span class="tape-selection" data-tape="segment" aria-hidden="true" hidden></span>'}
        <span class="tape-scale" data-tape="scale${lane}" aria-hidden="true"></span>
        <i class="tape-pin" data-tape="pin${lane}" hidden></i><i class="tape-head"></i>
        <input type="range" min="0" step="0.1" max="${isA?filmEnd:seam}" data-tape="pos${lane}" aria-label="${name}原带播放头" aria-describedby="reel-note">
      </div>
      ${cmd('Mark','标第一声',lane,'tool tape-mark',`data-tape="mark${lane}" aria-label="${name}标第一声"`)}
      <span class="tape-bells" data-tape="bells${lane}" hidden>${bells[lane].map(n=>n.toFixed(1)).join(' / ')}</span>
    </div>`;
  }
  function gate(){
    if(S.guest)return '游客可听成片和船钟。后段仅限校对席。';
    const c=S.clues,need=Q.tapeMissing();
    const missing=[
      !c.consent&&a(need.target,'本人回信 · '+need.label+' ↗'),
      !c.catalog&&a('blue','蓝单 26 ↗'),
      !positionOK()&&a('l62','后窗机位 ↗'),
      !c.terms&&a('terms','封套背面 · 委托书 ↗')
    ].filter(Boolean);
    if(!missing.length)return '';
    if(!dom.manual)return '船钟可听，后段待核　'+missing.join('　');
    // 听公共段时随时能查完整清单。钟对上以后，把眼下要补的一件移到外面。
    const first=synced()?'后段待核　'+missing.shift():'';
    if(!missing.length)return first;
    const open=dom.access.querySelector('details')?.open??here().open?.includes('tape-access');
    return first+'<details data-expand="tape-access"'+(open?' open':'')+'><summary>'+
      (first?'其余凭据':'后段待核')+'</summary>'+missing.join('　')+'</details>';
  }
  function cutField(key,txt){
    return `<div class="tape-point"><label>${txt} ${field(key,'乙卷'+txt+'秒数',reelEnd)}</label>
      ${cmd('Take','标'+txt,key)}
      ${cmd('Edge',key==='start'?'重听开头':'重听末尾',key,'tool',`data-tape="edge-${key}" disabled`)}</div>`;
  }
  function block(r){
    if(r.id!=='deck')return '';
    const brief=Q.compactReading()&&!S.guest;
    return `<section class="qc-deck${brief?' tape-first':''}" aria-label="江面电台双轨核听">
      <div class="tape-done" data-tape="done" hidden></div>
      <div class="tape-panel">
        <div class="tape-screen">
          <span>公共轴 <time data-tape="clock"></time></span>
          <span class="tape-source" data-tape="status"></span>
          <span>乙卷原时 <time data-tape="timeB"></time></span>
        </div>
        <div class="tape-tracks" data-tape="tracks">${trackRow('A')}${trackRow('B')}</div>
        <div class="tape-caption">
          <span data-tape="source"></span><strong data-tape="caption" role="status"></strong>
          <span class="tape-audition" data-tape="audition" role="status"></span>
        </div>
        <div class="tape-strip tape-keys">
          ${cmd('Peak','上一处','-1')}
          ${cmd('Play','▶ 播放','','tool','data-tape="play"')}
          ${cmd('Peak','下一处','1','tool','data-tape="next"')}
          ${S.guest?'':cmd('Clip','摘录','','tool','data-tape="clip" aria-label="摘录此刻"')}
          ${cmd('End','到成片断点','','tool primary','data-tape="seam" hidden')}
        </div>
      </div>
      <p id="reel-note" data-tape="guide"></p>
      ${brief?'<details data-tape="manual" data-expand="tape-manual"'+(here().open?.includes('tape-manual')?' open':'')+'><summary>手动校时</summary>':''}
      <div class="tape-strip tape-tune" data-tape="tune">
        <label for="reel-shift">乙卷左移</label>
        <input id="reel-shift" type="range" min="0" max="45" step="0.1" data-tape="shift">
        <label>${field('offset','乙卷左移秒数',45)} 秒</label>
        ${cmd('Sync','校准双钟','','primary')}
      </div>
      ${brief?'</details>':''}
      <div class="tape-cut" data-tape="cut" hidden></div>
      <div class="tape-feedback" data-tape="feedback" role="status"></div>
      <div class="tape-access" data-tape="afterFilm" hidden></div>
      <div class="tape-access" data-tape="access"></div>
      <details class="tape-help"><summary>${brief?'按键与钟线':'校时原理与按键　·　展开看钟线　·　人声以字幕呈现'}</summary>
        <p>两台机器录下同一艘船。先各标第一声，用乙卷读数减去甲片读数，向左移乙卷。看第二声也重合了吗？</p>
        <p>点波形定位。按 ← → 微调 0.1 秒，也可以用上一处、下一处。切换甲乙时公共轴不动。船钟和物件声有音效，波形为示意。</p>
      </details>
    </section>`;
  }
  Q.arrangeDeck=lead=>{
    const desk=lead?.querySelector('.qc-deck');
    if(!desk||lead.querySelector('.tape-origin'))return;
    const notes=document.createElement('details');
    notes.className='tape-origin';notes.dataset.expand='tape-origin';
    notes.innerHTML='<summary>电波糖的录音说明</summary>';
    for(const el of lead.querySelectorAll(':scope>.by,:scope>.quote-text,:scope>.visitor-tip'))notes.append(el);
    notes.open=!!notes.querySelector('mark')||!!here().open?.includes('tape-origin');
    const links=lead.querySelector(':scope>.choices');
    if(!Q.compactReading()||!links){desk.after(notes);return}
    // 缺件列已经放着原件入口。精简阅读只把未重复的原帖链接留在录音说明旁边。
    const direct=new Set(Array.from(dom.access.querySelectorAll('[data-go]'),el=>el.dataset.go));
    for(const link of links.querySelectorAll('[data-go]'))if(direct.has(link.dataset.go))link.remove();
    dom.guestEntry=links.querySelector('[data-go=guest-blue]');
    if(dom.guestEntry)dom.guestEntry.hidden=!dom.afterFilm.hidden;
    const sources=document.createElement('div');
    sources.className='tape-sources';
    if(dom.manual){
      const title=lead.querySelector('h1');
      if(title&&!title.querySelector('mark')&&!synced()){
        const brief=document.createElement('h1');
        brief.textContent='江面十秒 · 公共段';
        title.before(brief);title.setAttribute('aria-level','2');
        notes.querySelector('summary').after(title)
      }
      // 来源和站外链接同在录音说明。黑场时把后排留言放回播放器下。
      notes.querySelector('summary').textContent='录音说明';
      notes.append(links);sources.append(notes)
    }else sources.append(notes,links);
    desk.after(sources);
  };
  function bind(section){
    for(const node of section.querySelectorAll('[data-tape]'))dom[node.dataset.tape]=node;
  }
  function controls(){
    const locked=synced(),open=privateOpen(),sealed=Q.mayRewind(S);
    if(dom.manual){
      // 只在未对钟时把问题放到波形之前，私段和重听仍紧跟播放键。
      if(!locked&&dom.guide.nextElementSibling!==dom.tracks)dom.tracks.before(dom.guide);
      if(locked&&dom.guide.parentElement!==root)dom.manual.before(dom.guide)
    }
    root.classList.toggle('tape-aligned',locked);
    dom.tune.hidden=locked;
    dom.seam.hidden=!locked;
    if(dom.manual){
      dom.manual.hidden=locked;
      // 只在进入双标记状态时自动展开，手动收合或拖动滑杆时不抢焦点。
      const both=!!(t.markA&&t.markB);
      if(!locked&&both&&!dom.bothMarked)dom.manual.open=true;
      dom.bothMarked=both
    }
    const needed=gate();
    if(needed!==dom.lastGate){dom.access.innerHTML=needed;dom.lastGate=needed}
    dom.access.hidden=!dom.access.textContent;
    dom.cut.hidden=!open||sealed;
    if(dom.cut.hidden){
      dom.cut.replaceChildren();
      for(const k of ['start','end','edge-start','edge-end','duration','keep','sides'])delete dom[k];
    }else if(!dom.start){
      dom.cut.innerHTML=`<div class="tape-strip tape-points">${cutField('start','起点')}${cutField('end','终点')}</div>
        <div class="tape-strip tape-actions">${cmd('Audition','试听选段')}<span data-tape="duration"></span>
          ${cmd('Save','核对选段','','primary','data-tape="keep" aria-describedby="cutDelivery"')}
          <small id="cutDelivery">只存选段，交班时再定转交方式。</small></div>
        <div class="tape-sides" data-tape="sides" role="status" hidden></div>`;
      bind(dom.cut);
      saveLabel();
      for(const key of ['start','end']){
        dom[key].oninput=()=>{stop();say('')};
        dom[key].onchange=()=>{setCutPoint(key,dom[key].valueAsNumber);save()};
      }
    }
    for(const lane of ['A','B']){
      dom['mark'+lane].hidden=locked;
      dom['bells'+lane].hidden=!locked;
    }
    dom.status.textContent=locked?'原带 · 2008　/　乙卷左移 37.0 秒':dom.manual?'':'原带回放 · 2008';
    receipt();
  }
  function receipt(){
    dom.done.hidden=!Q.mayRewind(S);
    if(dom.done.hidden){dom.done.replaceChildren();return}
    const stool=S.tasks.stl,marks=stool?.done||(stool?.seen===3&&stool?.count===8);
    const privacy='aria-describedby="tape-privacy"';
    const replay=window.QCWorld?.modern?.()?QCWorld.button('listenDesk','在后窗重听','primary',privacy):
      cmd('Replay','在后窗重听','','primary',privacy);
    const note=R['photo-6']?.text||'凳子摞那么高，还看得见路啊？';
    const next=publicLead();
    const onward=correctionReady()?a('release','去发稿台 ↗','tool'):
      next==='camera'&&!S.shot?a('camera','回长椅看投稿 ↗','tool'):
      next?taskButton(taskNote(next),'tool'):a('topic','回晚报核稿 ↗','tool');
    dom.done.innerHTML=`<div class="tape-strip tape-listen">
      ${replay}${QCWorld.button('frameDesk','逐格看','tool',privacy)}<span id="tape-privacy">仅限私人校对席</span>
      ${onward}
      ${a('mailbox',S.ending?'看回执 ↗':received('slice')?'信箱 · 装封单 ↗':'查看信箱 ↗')}</div>
      <div class="tape-slip"><div>
      <b>七秒剪辑单　·　乙卷 B-02</b>
      <small>原时 00:49.0 至 00:56.0　·　只交本人</small>
      <small>${S.ending?'已封存，原带留馆。':'原带留馆。信还没寄，交班时再定。'}</small>
      ${t.saved?'':'<small>此前已核，来源未留存。</small>'}
      <div data-frame-result hidden></div></div>
      <details class="tape-note-fold"${QCWorld.modern()?'':' open'}>
       <summary>对白与七楼原帖</summary>
       <p>母亲　「毛豆，凳子分两摞。你又看不见路了。」</p>
       <p>近处的姑娘　「哎。」</p>
      <aside>${a('photo-6','白菜帮 · 摄影版七楼 ↗')}<p>${esc(note)}</p>
      ${marks?'<span class="tape-print" aria-label="芦花面馆，白杠凳八只，两组凳脚印"><i></i><i></i>两组凳脚印</span>':''}</aside></details></div>`;
    // 确认键按久了也不能代替另一次主动重听。
    dom.done.querySelector('.primary').onkeydown=e=>{if(e.key==='Enter'&&e.repeat)e.preventDefault()};
  }
  function showGuide(){
    const both=t.markA&&t.markB,black=t.channel==='A'&&seconds()===filmEnd&&!synced();
    const source=black&&!S.guest;
    if(source===dom.afterFilm.hidden){
      dom.afterFilm.hidden=!source;
      if(dom.guestEntry)dom.guestEntry.hidden=source;
      dom.afterFilm.innerHTML=source?a('guest-blue','小半卷的后排留言 ↗')+a('retire','话筒交接簿 ↗'):'';
    }
    root.classList.toggle('tape-black',black);
    const msg=Q.mayRewind(S)?'':
      privateOpen()?'乙卷游标 '+time(seconds('B'))+'　含起点，不含终点。':
      atSeam()?(permitted()?'乙卷还在录。按「下一处」或向右推过黑场。':t.channel==='B'?'甲片已结束。':''):
      synced()?'两对钟点都合上了。银幕黑下去时，乙卷呢？':
      black?(S.clues.consent&&!S.guest?'十秒里没她的声音。后窗那台呢？':'两声船钟。后窗那台也录到了吗？'):
      both?(exploring()?'两声钟都能重合吗？':'第一声相差多久？左移乙卷，再看第二声。'):
      t.markA||t.markB?'在'+(t.markA?'乙卷':'甲片')+'找同一声。':
      dom.manual?'在两轨各标第一声船钟。':'两台机器，同一艘船。各标第一声船钟。';
    if(dom.guide.textContent!==msg)dom.guide.textContent=msg;
    dom.guide.hidden=!msg;
    const next=atSeam()&&permitted()&&!privateOpen();
    dom.next.classList.toggle('primary',next);
    dom.play.textContent=run?'Ⅱ 暂停':next?'定位后段':
      dom.manual&&!synced()?(t.channel==='A'?'播放甲片':'播放乙卷'):'▶ 播放';
    dom.next.textContent=next?'下一处 ›':'下一处';
    // 第一次只定位到成片的断点。再次按「查看缺件」才打开清单上的第一份原件。
    const pending=atSeam()&&!permitted()&&!S.guest&&dom.access.querySelector('button');
    dom.seam.title=pending?'去补 '+pending.textContent:'';
    const label=pending?'查看缺件':'到成片断点';
    if(dom.seam.textContent!==label)dom.seam.textContent=label;
    dom.seam.classList.toggle('primary',!atSeam()&&!privateOpen());
  }
  function drawTrack(lane){
    const isA=lane==='A',off=isA?0:t.offset,scale=span();
    const max=isA?filmEnd:permitted()?reelEnd:seam, end=endOf(lane);
    const slider=dom['pos'+lane],hatch=dom['beyond'+lane];
    slider.min=off;slider.max=max;
    slider.style.width=Math.min(100,(max-off)*100/scale)+'%';
    hatch.style.left=Math.min(100,(end-off)*100/scale)+'%';
    hatch.textContent=!synced()?'':isA?'黑场':privateOpen()?'':permitted()?'乙卷未完 ›':'后段封存';
    // 只标等距的原时秒数，不描出答案。移轴后按原带重新投影，重合后让位给两声实测钟点。
    const ruler=dom['scale'+lane];
    ruler.hidden=synced();
    if(!ruler.hidden&&ruler.dataset.range!==off+'-'+scale){
      ruler.dataset.range=off+'-'+scale;
      ruler.replaceChildren();
      for(let sec=Math.ceil(off/10)*10;sec<=end;sec+=10){
        const ratio=(sec-off)/scale;
        if(ratio<.06||ratio>.94)continue;
        const tick=document.createElement('span');
        tick.style.left=100*ratio+'%';
        tick.textContent=sec;ruler.append(tick);
      }
    }
    const mark=t['mark'+lane],pin=dom['pin'+lane];
    pin.hidden=!Number.isFinite(mark)||mark<off;
    if(!pin.hidden)pin.style.left=(mark-off)*100/scale+'%';
    const button=dom['mark'+lane];
    button.textContent=!mark?'标第一声':mark.toFixed(1)+' 秒 ×';
    button.title=mark?'清除本轨标记':'标记这一轨的第一声船钟';
    button.setAttribute('aria-label',lanes[lane]+(!mark?'标第一声船钟':'，已标 '+time(mark)+'，清除本轨标记'));
    const canvas=dom['canvas'+lane],ctx=canvas.getContext('2d');
    const samples=events(lane);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle=isA?'#b5c6ff':'#85edd2';
    for(let x=0;x<canvas.width;x+=3){
      const sec=off+scale*x/canvas.width;
      if(sec>end)break;
      const noise=Math.abs(Math.sin(sec*77.31)*Math.cos(sec*3.91));
      let h=1+noise*2;
      for(const [when,,peak] of samples){
        if(!peak)continue;
        const dt=sec-when;
        if(dt<-.08||dt>2.9)continue;
        const voiced=when>=49&&when<54;
        h=Math.max(h,peak*(voiced?(.25+.75*noise)*Math.min(1,(2.85-dt)*5):
          Math.exp(-Math.abs(dt)*(dt<0?7:3.5))));
      }
      const height=Math.round(h);
      ctx.fillRect(x,21-height,2,2*height);
    }
    // 第一次只给真实轮廓。标过这一轨、试错，或主动翻开校时说明，才描出两条钟线。
    if(!mark&&!dom['row'+lane].dataset.bellHint&&!root.querySelector('.tape-help').open)return;
    ctx.fillStyle='#ffdd93';
    for(const sec of bells[lane])if(sec>=off)ctx.fillRect(Math.round((sec-off)/scale*canvas.width),2,3,38);
  }
  function paint(){
    controls();
    drawTrack('A');drawTrack('B');
    dom.shift.value=t.offset;
    dom.shift.setAttribute('aria-valuetext','向左 '+t.offset.toFixed(1)+' 秒');
    dom.offset.value=t.offset;
    selection();cursor();
  }
  Q.refreshTapeHints=()=>{if(root?.isConnected&&t)paint()};
  function selection(){
    // 早期只存完成标记。回放沿用已核的七秒，不拿旧表单的预置值当剪口。
    const {start,end}=Q.mayRewind(S)?t.saved||{start:49,end:56}:t;
    const ok=!!(privateOpen()&&start&&end>start&&end>t.offset);
    dom.segment.hidden=!ok;
    if(ok){
      dom.segment.style.left=Math.max(0,start-t.offset)*100/span()+'%';
      dom.segment.style.width=Math.max(0,end-Math.max(start,t.offset))*100/span()+'%';
    }else dom.segment.removeAttribute('style');
    QCWorld.frameReceipt?.(root);
    if(dom.cut.hidden)return;
    for(const key of ['start','end']){
      if(document.activeElement!==dom[key])dom[key].value=t[key]||'';
      dom['edge-'+key].disabled=!t[key];
      const label=t[key]?'乙卷 '+time(t[key])+' ／ 公共轴 '+time(Math.max(0,t[key]-shift)):'';
      dom[key].title=label;
      if(label)dom[key].setAttribute('aria-valuetext',label);else dom[key].removeAttribute('aria-valuetext');
    }
    dom.duration.textContent=ok?(t.end-t.start).toFixed(1)+' 秒':'';
    saveLabel();
  }
  function captionTime(){return previewAt??Math.min(seconds(),endOf(t.channel))}
  function cursor(){
    const lane=t.channel,cue=lineAt(lane,captionTime());
    root.style.setProperty('--reel-head',Math.min(100,t.head*100/span())+'%');
    for(const current of ['A','B']){
      const sec=seconds(current),ended=current==='A'&&sec>filmEnd;
      const val=ended?'甲片已结束':sec>endOf(current)?'后段封存':time(sec);
      if(current==='B')dom.timeB.textContent=val;
      dom['pos'+current].value=Math.min(endOf(current),sec);
      dom['pos'+current].setAttribute('aria-valuetext',val);
      dom['lane'+current].setAttribute('aria-pressed',String(current===lane));
    }
    dom.clock.textContent=time(t.head);
    dom.source.textContent=lanes[lane]+'字幕 '+time(cue[0])+' 起';
    if(dom.caption.textContent!==cue[1])dom.caption.textContent=cue[1];
    if(lane==='B'&&privateOpen()&&!dom.cut.hidden&&heardBits.has(cue[0])&&!heard(cue[0])){
      S.river.flags.tapeHeard|=heardBits.get(cue[0]);
      saveLabel();
    }
    const state=previewAt!=null?'试听结束':run?.edge?'重听边缘':run?.replay?'私下重听':run?.preview?
      (seconds()>=t.end?'选段外 · 未剪入':'选段试听中'):'';
    if(dom.audition.textContent!==state)dom.audition.textContent=state;
    showGuide();
  }
  function stop(complete=false){
    if(!run&&previewAt==null)return;
    const old=run;
    if(run){
      cancelAnimationFrame(raf);
      Q.audio?.stopBells?.();
      Q.audio?.studioPause?.();
    }
    run=null;
    // 试听为半开区间。指针停在剪口，最后一格字幕和摘录均留在剪口内。
    previewAt=complete&&old?.preview?clamp(old.end-.1,old.start,reelEnd):null;
    if(root)cursor();
    if(complete&&!old?.replay&&(old?.preview||old?.edgeKey==='end')&&privateOpen()&&!dom.cut.hidden){
      reviewedEnd=t.end;
      saveLabel();
      if(old.edgeKey==='end')compareEnd()
    }
    if(complete&&old?.preview){
      const warning=old.replay?'':cutWarning();
      const margin=old.end>t.end?'选段外的余音未剪入。':'';
      const kept=heard(55.5)&&!old.replay&&t.end===56?'55.5 秒的回应已剪入。56.0 秒起未选入。':'终点这一刻未选入。';
      say(warning?warning+margin:kept,'',!!warning);
    }else if(old?.preview||old?.edge)say('');
  }
  // 首次越过黑场要亲手操作。远处的点击先停在断点跟前，不能直接掠过第一句。
  function setHead(lane,sec,reason=''){
    stop();
    t.channel=lane;
    let reveal=false;
    if(lane==='B'&&sec>seam&&!privateOpen()){
      if(!permitted()||!reason||!atSeam())sec=seam;
      else{
        t.tail=true;reveal=true;
        sec=reason==='next'?tail[1][0]:seam+.1;
      }
    }
    const off=lane==='B'?t.offset:0;
    t.head=clamp(sec-off,0,endOf(lane)-off);
    if(reveal)paint();else cursor();
  }
  function atOffset(n){
    if(synced())return;
    stop();say('');
    const old=seconds();
    t.offset=clamp(n,0,45);
    t.head=clamp(old-(t.channel==='B'?t.offset:0),0,Math.min(endOf(t.channel),endOf('B')-t.offset));
    paint();
  }
  function soundBetween(before,through){
    if(t.channel!=='B')return;
    if(before<44&&through>=44)Q.audio?.tapeSwitch?.();
    if(privateOpen()&&before<54.8&&through>=54.8)Q.audio?.stool?.();
  }
  function tick(stamp){
    if(!run)return;
    if(!root?.isConnected||document.hidden||S.hidden||document.querySelector('dialog[open]')||
      (run.end>seam&&!privateOpen())){
      stop();save();return;
    }
    const pos=Math.min(run.end,run.start+Math.floor(Math.max(0,stamp-run.stamp)/100)/10);
    const at=clamp(pos,0,reelEnd),prev=seconds(),finished=at>=run.end;
    if(at!==prev){
      soundBetween(prev,finished&&run.preview?at-.1:at);
      t.head=clamp(at-(t.channel==='B'?t.offset:0),0,reelEnd);
      if(!finished)cursor();
    }
    if(finished){stop(true);save();return}
    raf=requestAnimationFrame(tick);
  }
  function play(to=endOf(t.channel),options={}){
    const now=seconds();
    run={start:now,end:to,stamp:performance.now(),...options};
    soundBetween(now-.05,now);
    Q.audio?.scheduleBells?.(bells[t.channel].filter(beat=>beat>=now&&beat<to).map(beat=>beat-now));
    cursor();
    if(options.edge||options.preview)fitSubtitle(true);
    raf=requestAnimationFrame(tick);
  }
  function mark(lane){
    if(synced())return;
    if(t['mark'+lane]){
      delete t['mark'+lane];
      paint();say('已清除'+lanes[lane]+'标记。');return;
    }
    const pos=seconds(lane),[bell,second]=bells[lane],cue=lineAt(lane,pos)[0];
    // 仍允许在峰前 0.4 秒按下。听见第一声后，以字幕切到第二声为界。
    const early=pos<bell&&bell*10-Math.round(pos*10)<=4;
    if(cue!==bell&&!early){
      const msg=cue===second?'这是第二下。往前听一点。':'这里没有第一声船钟。找两根挨得很近的高峰。';
      dom['row'+lane].dataset.bellHint='1';drawTrack(lane);
      say(msg,'bell',true,dom['row'+lane]);
      return;
    }
    if(lane==='B'&&t.offset>bell)t.offset=bell;
    t['mark'+lane]=bell;
    setHead(lane,bell);paint();say('');
    // 只在亲手落下第二个标记时让出校时区。不改重访位置，也不抢走键盘焦点。
    if(dom.manual?.open&&dom.bothMarked){
      const spill=dom.tune.getBoundingClientRect().bottom-paper.getBoundingClientRect().bottom+16;
      if(spill>0)paper.scrollTop+=spill
    }
  }
  function sync(){
    if(synced())return;
    if(!t.markA||!t.markB)return say('两轨各标一次第一声。','sync');
    if(Math.abs(t.offset-shift)>.5){
      const delta=Math.abs(t.offset-shift).toFixed(1);
      return say('乙卷'+(t.offset>shift?'早了 ':'晚了 ')+delta+' 秒。两声钟都要重合。','sync');
    }
    t.offset=shift;
    if(S.guest)t.sync=true;else flag('sync');
    setHead('B',bells.B[0]);paint();say('');
    if(!S.guest)badge();
    focusChoice(dom.seam);
  }
  function rangeWarning(){
    if(!t.start||!t.end)return !t.start&&!t.end?'在乙卷标出起点和终点。':!t.start?'还差起点。':'还差终点。';
    if(t.start>=t.end)return '终点要晚于起点。';
    if(t.start<t.offset)return '起点在波形左侧。按乙卷原时标记。';
    return '';
  }
  function setCutPoint(key,value){
    if(!privateOpen()||dom.cut.hidden)return;
    stop();
    dom.sides.hidden=true;dom.sides.replaceChildren();
    t[key]=clamp(value,0,reelEnd);
    dom[key].value=t[key]||'';
    selection();
    const warning=t.end&&t.start&&rangeWarning();
    if(warning)return say(warning,'',true);
    // 两个钟面和剪口数字都在眼前，常规标点不另插一行，以免推走委托书。
    say('');
  }
  function cutWarning(){
    const before=t.start<49,after=t.end>56;
    if(before&&after)return '两端都多留了一点。重听开头和末尾。';
    if(before)return '开头多留了一点。起点往后听一点。';
    if(after)return heard(56)?'旁人已经开口了。收回终点，别把这句夹进去。':'末尾多留了一点。听听终点前后。';
    if(t.start>49)return heard(49)?'这句前面，她已经叫过一次了。':'开头漏了一截。再往前听一点。';
    if(t.end<54.8)return '声音断在半路了。再听听后面。';
    if(t.end<56&&!heard(55.5))return heard(54.8)?'凳脚后面还有一点动静。':'后面还有一点动静。重听末尾。';
    if(t.end===55.5)return '回应正好落在终点，没收进来。再听半秒。';
    if(t.end<55.5&&heard(54.8))return '凳脚后面还有一点动静。';
    if(t.end<56)return '回应还没收全。再往后听一点。';
    return '';
  }
  // 完整看过字幕和正确留下选段是两件事。按钮和实际保存必须作同一判断。
  function cutProblem(){return rangeWarning()||cutWarning()}
  function saveCut(){
    if(!privateOpen()||Q.mayRewind(S))return;
    const warning=cutProblem();
    if(warning)return say(warning,'cut');
    // 直接填秒数也能走进试听。等字幕逐句出现，再由玩家亲手确认。
    if(!heardExcerpt()){
      audition();
      say('先听选段。也可以按「下一处」逐句看。');
      return;
    }
    t.saved={start:t.start,end:t.end,offset:t.offset};
    flag('cut');deliver('slice');
    badge();say('');paint();
    // 不启动重听。能容下剪辑单时将两行话一起带进窗口，大字优先保留两种去向。
    focusChoice(dom.done.querySelector('.primary'));
    const card=dom.done.getBoundingClientRect(),view=paper.getBoundingClientRect();
    if(card.height>view.height-16)paper.scrollTop+=card.top-view.top-8;
    else if(card.bottom>view.bottom-8)paper.scrollTop+=card.bottom-view.bottom+8;
  }
  function audition(){
    if(!privateOpen()||dom.cut.hidden)return;
    const warning=rangeWarning();
    if(warning)return say(warning,'cut');
    const linger=t.end>=54.8&&t.end<56;
    setHead('B',t.start);
    say(linger?'末尾多听一小段，剪口留在原处。':'');
    play(linger?56:t.end,{preview:true});
  }
  // 只在玩家主动听完末尾后排出两侧实际起声的字幕，不把终点那格算进选段。
  function compareEnd(){
    const edge=t.end;
    if(rangeWarning()||edge<seam||S.guest)return;
    const column=(label,from,to)=>{
      const rows=tail.filter(([when])=>when>=from&&when<to);
      const body=rows.map(([when,line])=>'<p>'+esc(time(when))+'　'+esc(line)+'</p>').join('');
      return '<section><b>'+label+'</b>'+(body||'<p>没有新字幕</p>')+'</section>'
    };
    const start=Math.max(edge-1,t.start),end=Math.min(edge+1,reelEnd);
    dom.sides.innerHTML=column('剪入 · 末尾',start,edge)+column('未剪入 · 终点起',edge,end);
    dom.sides.hidden=false;
    dom.sides.scrollIntoView({block:'nearest'})
  }
  function listenEdge(key){
    if(!privateOpen()||dom.cut.hidden||!['start','end'].includes(key))return;
    const value=t[key];
    if(!value)return say(key==='start'?'请先标起点。':'请先标终点。','cut');
    if(value<shift)return say('按乙卷原时标记。','cut');
    const start=key==='start';
    dom.sides.hidden=true;dom.sides.replaceChildren();
    setHead('B',value-(start?3:1));
    say(start?'听听起点前后。':'听听终点前后。');
    play(Math.min(reelEnd,value+(start?.8:1)),{edge:true,edgeKey:key});
  }
  function nextPeak(forward,displayHead){
    // 试听的尾帧停在选段里。按下一处时从眼前字幕走，不能越过余音和下一句的分界。
    const lane=forward&&atSeam()&&permitted()?'B':t.channel;
    const pos=lane===t.channel?displayHead:seconds(lane),min=lane==='B'?t.offset:0;
    const list=events(lane).map(cue=>cue[0]).filter(n=>n>=min);
    if(lane==='B'&&permitted()&&!privateOpen()&&atSeam())list.push(tail[1][0]);
    const next=forward?list.find(n=>n>pos):list.reverse().find(n=>n<pos);
    setHead(lane,next??(forward?endOf(lane):min),'next');
    if(next!=null)soundBetween(next-.05,next);
  }
  // 大字时试听键和字幕可能隔了一整屏。需要回卷时把暂停键一起带回来。
  function fitSubtitle(listening=false){
    const caption=dom.caption.parentElement.getBoundingClientRect(),button=dom.next.getBoundingClientRect();
    const top=paper.getBoundingClientRect().top+8,bottom=top+paper.clientHeight-20;
    if(!listening){
      // 一步到对白。手指或键盘向后找一句时也看得到标起、止的位置，不让人反复上下找。
      if(!dom.cut.hidden&&dom.end){
        const edge=dom.end.closest('.tape-point').getBoundingClientRect().bottom;
        if(caption.top>=top&&edge>bottom&&edge-caption.top<=bottom-top){
          paper.scrollTop+=edge-bottom;return
        }
      }
      if(!window.matchMedia?.('(pointer:coarse)').matches)return;
    }
    // 剪辑单在机柜上方。大字重听时，字幕也可能落在屏幕下方。
    if(caption.top>=top&&(!listening||button.bottom<=bottom))return;
    if(!listening&&button.bottom-caption.top>=paper.clientHeight-20)return;
    paper.scrollTop+=caption.top-top;
    if(listening)dom.play.focus({preventScroll:true});
  }
  function action(key,val){
    if(!root||!key.startsWith('reel'))return false;
    const wasPlaying=!!run;
    const displayHead=captionTime();
    if(previewAt==null||!['reelSave','reelClip'].includes(key))stop();
    if(!['reelSave','reelClip'].includes(key))say('');
    switch(key){
      case 'reelLane':
        t.channel=val==='B'?'B':'A';
        cursor();
        if(wasPlaying&&seconds()<endOf(t.channel))play();
        break;
      case 'reelPlay':
        if(!wasPlaying){
          if(atSeam()&&!privateOpen()){
            if(permitted()){focusChoice(dom.next);fitSubtitle()}
            else{
              const first=dom.access.querySelector('button');
              if(first){say('先补一份材料。'+first.textContent);focusChoice(first)}
              else say('访客只能听公开成片。')
            }
            break;
          }
          if(seconds()>=endOf(t.channel))setHead(t.channel,t.channel==='B'?t.offset:0);
          play();
        }
        break;
      case 'reelMark':mark(val==='B'?'B':'A');break;
      case 'reelPeak':nextPeak(+val>0,displayHead);fitSubtitle();break;
      case 'reelEnd':
        if(atSeam()&&!permitted()&&!S.guest){
          const first=dom.access.querySelector('button');
          if(first){first.click();break}
        }
        if(synced()){
          setHead('B',seam);
          focusChoice(permitted()?dom.next:dom.access.querySelector('button')||dom.next);
          if(permitted())fitSubtitle();
        }
        break;
      case 'reelSync':sync();break;
      case 'reelTake':
        if(val==='start'||val==='end')setCutPoint(val,seconds('B'));
        break;
      case 'reelAudition':audition();break;
      case 'reelEdge':listenEdge(val);break;
      case 'reelSave':saveCut();break;
      case 'reelReplay':
        if(Q.mayRewind(S)){
          t.tail=true;setHead('B',49);paint();play(56,{preview:true,replay:true});
        }
        break;
      case 'reelClip':{
        if(S.guest)break;
        const {offset,channel}=t,sec=captionTime(),head=clamp(sec-(channel==='B'?offset:0),0,reelEnd);
        if(!Q.tapeClipAllowed({id:'deck',head,offset,channel}))break;
        clip('deck',lanes[channel]+' '+time(sec)+'　'+lineAt(channel,sec)[1],{head,offset,channel});
        break;
      }
      default:return false;
    }
    save();
    return true;
  }
  function wireTrack(lane){
    const slider=dom['pos'+lane];
    slider.oninput=()=>{
      const n=+slider.value;
      // 只有拖动和点击会吸附，按键永远能退回峰值旁边的 0.1 秒。
      const near=bells[lane].find(beat=>Math.abs(Math.round(n*10)-beat*10)<=1);
      setHead(lane,near??n,'drag');say('');
    };
    slider.onchange=save;
    slider.onkeydown=e=>{
      const jump=lane==='A'?1:6;
      const steps={ArrowLeft:-.1,ArrowDown:-.1,ArrowRight:.1,ArrowUp:.1,PageDown:-jump,PageUp:jump};
      if(e.ctrlKey||e.altKey||e.metaKey||!owns(steps,e.key))return;
      e.preventDefault();e.stopPropagation();
      setHead(lane,Number(slider.value)+steps[e.key],'key');say('');save();
    };
  }
  function hydrate(el){
    const box=el.querySelector('.qc-deck');
    if(!box)return;
    root=box;bind(root);
    box.querySelector('.tape-help').addEventListener('toggle',()=>{
      if(root===box&&box.isConnected){drawTrack('A');drawTrack('B')}
    });
    t=S.guest?{head:0,offset:0,start:0,end:0,channel:'A'}:S.track;
    if(t.channel!=='B')t.channel='A';
    const bookmark=!S.guest&&here().anchor==='deck'&&S.clips.some(c=>
      c.id==='deck'&&c.channel===t.channel&&c.head===t.head&&c.offset===t.offset&&Q.tapeClipAllowed(c));
    if(!S.guest&&S.clues.sync){
      const current=t.offset;
      // 旧摘录或早期存档可只有“已核”记录。换回原先的钟差，保留乙卷原时。
      if(t.channel==='B')t.head=t.head+current-shift;
      t.offset=shift;t.markA=5;t.markB=42;
    }
    for(const lane of ['A','B']){
      if(t['mark'+lane]!==bells[lane][0])delete t['mark'+lane];
      wireTrack(lane);
    }
    if(!permitted())t.tail=false;
    else if(Q.mayRewind(S)||bookmark&&t.channel==='B'&&seconds('B')>seam)t.tail=true;
    // 先校钟再补齐委托或来信时续在黑场。摘录定位和手动越过断点的位置另有来处。
    if(permitted()&&!t.tail&&!bookmark){
      t.channel='B';t.head=filmEnd;
    }
    t.offset=clamp(t.offset,0,45);
    t.head=clamp(t.head,0,endOf('B')-t.offset);
    // 第一版预置的 45 / 50 不是玩家的剪口。未标记的输入框保持空白。
    if(!t.tail&&t.start===45&&t.end===50)t.start=t.end=0;
    for(const key of ['start','end'])t[key]=clamp(t[key],0,reelEnd);
    dom.shift.oninput=()=>atOffset(+dom.shift.value);
    dom.shift.onchange=save;
    // 键入小数时先同步刻度，提交后再移动整条带，避免抢走光标或吞掉小数点。
    dom.offset.oninput=()=>{
      const n=dom.offset.valueAsNumber;
      if(!Number.isFinite(n)||synced())return;
      dom.shift.value=clamp(n,0,45);
      dom.shift.setAttribute('aria-valuetext','向左 '+Number(dom.shift.value).toFixed(1)+' 秒')
    };
    dom.offset.onchange=()=>{atOffset(dom.offset.valueAsNumber);save()};
    paint();lastKey='';updateNote();
    if(!window.QCWorld?.modern?.())Q.arrangeDeck(box.closest('.lead'));
  }
  function leave(){stop();root=null;dom={};t=null;lastKey='';previewAt=null;reviewedEnd=0}
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&run){stop();save()}});
  Q.modules.push({block,hydrate,leave,action});
})();
