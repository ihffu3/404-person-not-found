'use strict';
(() => {
  /* 仅收录会改变眼前画面的操作。寄出、跳页、放大、领奖各自管理焦点。 */
  const film=['.cap-projector','.cap-display','capNudge capAlign capPlay capWalk capJump','.cap-caption'];
  const pages={
    rodPond:['.rod-game','.rod-water','rodAct rodSpot rodSlow rodStep rodKeep','.rod-say'],
    choRide:['.choDeck','[data-cho-scene=tray]','choPlay choRing choUndo choSlow choClear choWrite','.choKeys,.choTrack,.choWord'],
    spnMixer:['.spnRadio','.spnUnit','spnSide spnPlay spnHead spnStep spnTag spnMeter','.spnTime,.spnMsg'],
    rhsStage:['.rhsPlan','.rhsFrame','rhsplay rhsprev rhsnext rhsreset rhscheck','.rhsCaption'],
    capDesk:film,capCut:film,
    finDesk:['.fin-window','.fin-image','finBag finView finFrame','.fin-image + .fin-info,.fin-strip'],
    mthScene:['.mth-console','[data-mth-art=working]','mthMove mthLight mthArm mthTone mthPose mthSize'],
    ltnWheel:['.ltn-kit','.ltn-stage','ltnFace ltnTurn ltnPlay ltnLight ltnPick ltnLift ltnTone','.ltn-strip','.ltn-work'],
    clkRun:['.clk-kit','.clk-view','clkTry clkStep clkPart clkSock clkDial clkFace','.clk-note','.clk-grid'],
    // 落子时棋盘要留在手指下。键盘焦点和收局约帖由棋摊自己照看。
    ponyBoard:['.pony-table','.pony-wood','ponyUndo ponyHint ponyReset']
  };
  let frame;
  function follow(event){
    const visit=here(),spec=pages[visit.id];
    if(!spec||S.guest||S.hidden||dlg.open)return;
    const [box,picture,actions,feedback,work]=spec;
    const slider=event.type==='change';
    const source=event.target.closest(slider?'input[type=range]':'button[data-act]');
    if(!source||source.disabled||!source.closest(box))return;
    const {act,val}=source.dataset;
    if(!slider&&!actions.split(' ').includes(act))return;

    // 有的按钮会就地重画整页，等原模块选好下一枚按钮再量位置。
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{
      if(here()!==visit||S.guest||S.hidden||dlg.open||document.hidden)return;
      const panel=paper.querySelector(box),screen=panel?.querySelector(picture);
      if(!screen)return;
      const focus=document.activeElement;
      if(focus!==document.body&&focus!==paper&&!panel.contains(focus))return;
      const current=panel.contains(focus)?focus:
        slider?panel.querySelector('input[type=range]'):
        [...panel.querySelectorAll('button[data-act]')].find(n=>n.dataset.act===act&&n.dataset.val===val);
      if(!current||!current.getClientRects().length)return;

      const top=paper.getBoundingClientRect().top+paper.clientTop,height=paper.clientHeight;
      const art=screen.getBoundingClientRect(),key=current.getBoundingClientRect();
      let from=Math.min(art.top,key.top),to=Math.max(art.bottom,key.bottom);
      // 画面和焦点无法同屏时保留原位置，避免把键盘用户送离当前操作。
      if(to-from>height)return;
      function include(el){
        if(!el)return;
        const r=el.getBoundingClientRect();
        const start=Math.min(from,r.top),end=Math.max(to,r.bottom);
        if(r.height&&end-start<=height){from=start;to=end}
      }
      if(feedback)panel.querySelectorAll(feedback).forEach(include);
      if(from>=top&&to<=top+height)return;
      include(work?panel.querySelector(work):panel);
      const pad=Math.min(10,(height-(to-from))/2);
      paper.scrollTop+=from<top+pad?from-top-pad:to-top-height+pad;
    });
  }
  Q.modules.push({hydrate(el){
    if(el!==paper||S.guest||!Object.hasOwn(pages,here().id))return;
    const site=paper.querySelector('.web');
    site?.addEventListener('click',follow);
    site?.addEventListener('change',follow);
  }});
})();
