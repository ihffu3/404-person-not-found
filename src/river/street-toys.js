'use strict';
// 街上能玩的小东西。街景和近景读同一份摆法，试着拨动时先不落盘。
(()=>{
 const W=window.QCWorld, D='#241f40', gold='#ffe49a', tau=2*Math.PI;
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,n)),wrap=(n,m)=>(n%m+m)%m;
 const {round,cos,sin,atan2,hypot}=Math;
 const now=()=>performance.now()/1000;
 const arc=(from,to)=>wrap(to-from+Math.PI,tau)-Math.PI;
 const toys={
  rails:{id:'toyBoat',label:'系绳小船',at:[211,135],to:[209,187],bounds:[192,116,230,151],
   hint:'拖船追水泡。方向键掌舵，空格转弯。',make:boat,paint:boatOnRiver},
  yard:{id:'toyRain',label:'水洼里的天',at:[301,227],to:[258,233],bounds:[276,215,327,240],face:'right',
   hint:'点水面，或划一道雨。方向键挪落点，空格滴雨。',make:rain,paint:rainInYard},
  market:{id:'toyBulbs',label:'五彩灯串',at:[203,30],to:[230,181],bounds:[155,15,252,45],
   hint:'点灯换色，横划染一串。左右选灯，空格换色。',make:bulbs,paint:bulbsOverRoof},
  bridge:{id:'toyWheel',label:'栏杆风车',at:[210,129],to:[219,184],bounds:[196,112,224,151],
   hint:'绕钉子转，停住再松手。轻点或左右键吹风。',make:wheel,paint:wheelOnRail},
  booth:{id:'toyDisc',label:'手摇画片',at:[188,133],to:[199,174],bounds:[170,114,207,152],
   hint:'摇柄、横拖或左右键逐格看。轻点或空格翻动。',make:disc,paint:discInBooth}
 };
 // 回街上的一点余波借用现场原有的绘制循环。相册、低动效和存档都只看停稳的摆法。
 let response;
 W.streetToys={
  bulbColors(code){
   const n=Number.isInteger(code)&&code>=0?code:0;
   return lamps.map(k=>glass[colour(n,k)][2])
  },
  spots(id){
   if(!owns(toys,id))return [];
   const {label,id:key,at,to,bounds,face}=toys[id];
   return [W.prop(key,label,()=>open(toys[id]),{at,to,bounds,face,radius:14})]
  },
  paint(c,e){
   if(!owns(toys,e.name))return;
   const age=e.still||response?.place!==e.name?1:Math.min(1,(now()-response.at)/.8);
   const spec=toys[e.name],[left,top,right,bottom]=spec.bounds,z=e.actorScale||1;
   const draw=out=>spec.paint(W.ink(out),e.flags,e.still?0:e.t,e.phase,age);
   // 街角小物是前景层。人走到跟前时，借同一帧人物剪出轮廓，保留现场光影。
   if(!W.actor||e.noActor||!(e.x+12*z>=left&&e.x-12*z<=right&&e.y>=top&&e.y-32*z<=bottom)){
    draw(c);return
   }
   const plate=spec.plate??=W.paperCanvas(right-left+32,bottom-top+32);
   const layer=plate.getContext('2d');
   layer.clearRect(0,0,plate.width,plate.height);
   layer.save();layer.translate(16-left,16-top);draw(layer);
   layer.globalCompositeOperation='destination-out';
   W.actor(layer,round(e.x),round(e.y),{...e,look:'hero'});
   layer.restore();c.drawImage(plate,left-16,top-16)
  }
 };
 function street(e){
  // 直接取现场的天空、屋顶和倒影，不截玩家、路人或交互标记。
  const raw=W.paperCanvas(),c=raw.getContext('2d'),art=W.scenery[e.name];
  art.paint(c,{...e,layer:'back'});art.paint(c,{...e,layer:'front'});
  W.streetLight?.(c,e);
  return raw
 }
 function toyBackdrop(paint){
  const image=W.paperCanvas(256,144);
  paint(W.ink(image.getContext('2d')));
  return image
 }
 function value(flags,key,def=0){
  const v=flags[key];return Number.isInteger(v)&&v>=0?v:def
 }
 function open(spec){
  let held,raf=0,last=0,closed=false,toy,raw,played=false;
  const {id,label,hint}=spec,env={...W.env(),still:true,people:false},flags=W.flags(),still=W.still();
  function key(e){
   if(document.activeElement!==canvas||held||!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Enter',' '].includes(e.key))return;
   e.preventDefault();
   const dx=Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft');
   const dy=Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp');
   if(!e.repeat||dx||dy){toy.key(dx,dy);draw()}
  }
  W.pop(label,'<canvas width="256" height="144" data-toy="'+id+'" role="application" tabindex="0" aria-label="'+label+'" aria-describedby="toyHint toyState"></canvas>'+
    '<div id="toyState" role="status"></div><div id="toyHint">'+hint+'</div>','rvStreetToy',{
   key,close(){
    closed=true;held=null;cancelAnimationFrame(raf);toy?.close?.();
    response=played&&!still?{place:env.name,at:now()}:null
   }
  });
  const canvas=W.panel.querySelector('canvas'),status=W.panel.querySelector('#toyState');
  const game={ink:W.ink(canvas.getContext('2d')),env,still,flags,get raw(){return raw??=street(env)},
   saved:value(flags,id),say(text){if(text!==status.textContent)status.textContent=text},
   save(n,extra){
    if(S.guest||practice)return;
    if(extra)Object.assign(flags,extra);
    played=true;W.remember(id,n)
   }
  };
  function tick(){
   raf=0;
   if(now()-last<1/30)raf=requestAnimationFrame(tick);else draw()
  }
  function draw(){
   if(closed)return;
   last=now();
   if(toy.draw(last)&&!still&&!raf)raf=requestAnimationFrame(tick)
  }
  function handle(e,phase){
   const b=canvas.getBoundingClientRect();
   const x=clamp(round((e.clientX-b.left)*256/b.width),0,255);
   const y=clamp(round((e.clientY-b.top)*144/b.height),0,143);
   if(phase==='down'){
    if(held||!e.isPrimary||e.button!==0)return;
    canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);
    held={id:e.pointerId,x,y,moved:false}
   }
   if(e.pointerId!==held?.id)return;
   if(hypot(x-held.x,y-held.y)>3)held.moved=true;
   toy.point(x,y,phase,held);
   if(phase==='up')held=null;
   draw()
  }
  function cancel(e){
   if(held?.id!==e.pointerId)return;
   held=null;game.saved=value(flags,id);toy=spec.make(game);draw()
  }
  toy=spec.make(game);draw();
  Q.dragSurface(canvas);
  canvas.onpointerdown=e=>handle(e,'down');
  canvas.onpointermove=e=>{if(held)handle(e,'move')};
  canvas.onpointerup=e=>handle(e,'up');
  canvas.onpointercancel=canvas.onlostpointercapture=cancel;
  canvas.onclick=e=>{if(e.detail===0&&!held){toy.key(0,0);draw()}};
  canvas.focus({preventScroll:true})
 }

 // 浮在铁道桥下的木船。每一串泡泡底下都藏着一条鱼。
 const shoals=[[43,94],[138,110],[207,94]],scales=['#ff9f65','#fff0a6','#83e9ce'];
 function position(n,x,y){
  return n&&n<256*144?[n%256,Math.floor(n/256)]:[x,y]
 }
 function littleFish({p,r,path,poly},x,y,dir,tone){
  const tail=x-dir*6;
  poly(D,tail-2*dir,y-3,tail+3*dir,y,tail-2*dir,y+4);
  r(x-4,y-1,9,3,D);r(x-2,y-2,5,5,D);
  r(x-3,y-1,7,2,tone);r(x-2,y+1,5,1,tone);
  path(tone,tail-dir,y-1,tail+dir,y,tail-dir,y+1);p(x+2*dir,y,D);r(x-1,y-1,2,1,'#fffce5')
 }
 function boatOnRiver(i,f,t,phase,age){
  const {r,p,path,line}=i,[a,b]=position(value(f,'toyBoat'),87,108);
  const x=clamp(211+round((a-128)/13),202,219),y=clamp(134+round((b-96)/4+sin(t*2)),126,142);
  const school=value(f,'toyShoal');
  path('#533350',215,151,x+6,y+6,x+5,y);
  line(215,151,x+6,y+5,'#fbd594');
  r(x-8,y+2,16,1,'#85ebdb');r(x-6,y+3,10,1,'#344368');
  if(age<1)for(const side of [-1,1]){
   const a=x+side*round(7+age*5);
   r(a-2,y+3,5,1,'#fffbce');r(a-1,y+5,3,1,'#a3e5de');p(a,y-round((1-age)*4),gold)
  }
  r(x-7,y-2,15,3,D);r(x-6,y,13,2,D);r(x-5,y+1,10,2,D);
  r(x-6,y-1,13,1,gold);r(x-5,y,11,1,'#f36543');r(x-4,y+1,9,1,'#b92f41');
  r(x-3,y-7,8,6,D);r(x-2,y-6,6,4,'#fff6d4');r(x,y-5,3,2,phase==='night'?gold:'#39759a');
  if(phase==='night')i.glow(x+1,y-4,9,'#ffad4e62');
  r(x-4,y-8,10,2,D);r(x-3,y-7,8,1,'#ff8c51');
  r(x-2,y-11,3,4,D);p(x-1,y-10,gold);
  for(let k=0;k<3;k++)if(school&(1<<k))r(x+(x<210?1:-1)*(9+k*3),y+k*2+round(cos(t*3+k)),2,1,scales[k])
 }
 function boat({ink:i,env,raw,flags,saved,still,save,say}){
  const {c,r,p,path,poly,oval,line,panel}=i;
  const night=env.phase==='night',day=env.phase==='morning';
  const sky=toyBackdrop(({c,r,grad,rand,pick})=>{
   c.drawImage(raw,37,36,256,85,0,0,256,85);
   // 近景绕到伞外，左端补上同一座桥的相邻一孔。
   c.drawImage(raw,99,98,62,23,0,62,62,23);
   const sea=night?['#4c4970','#292d54','#212042']:day?['#8accc7','#408297','#354665']:['#edb392','#987693','#4a4267'];
   r(0,85,256,59,grad(85,59,...sea));
   for(let h=0;h<245;h++){
    const x=rand(256),y=85+rand(59);
    r(x,y,2+rand(12),1,pick(x>109&&x<148?['#fffab898','#fff8d169','#ffe39e56']:['#fff4cc3f','#30204138','#b6e8ed60']))
   }
  });
  let [x,y]=position(saved,87,108),mask=value(flags,'toyShoal')&7,when=-10,dir=1;
  let metFish=false,trail=[];
  function steer(a,b,end,drag=false){
   const xx=clamp(a,21,234),yy=clamp(b,89,128);
   if(Math.abs(xx-x)>2)dir=Math.sign(xx-x);
   if(!still&&hypot(x-xx,y-yy)>3)trail=trail.slice(-8).concat([[x,y,now()]]);
   // 一次甩过整条河也要沿着航线找鱼。单击只检查所指的水面。
   const dx=x-xx,dy=y-yy,span=dx*dx+dy*dy;
   shoals.forEach(([u,v],k)=>{
    const t=drag&&span?clamp(((u-xx)*dx+(v-yy)*dy)/span,0,1):0;
    if(!(mask&(1<<k))&&hypot(u-xx-dx*t,v-yy-dy*t)<18){
     mask|=1<<k;metFish=true;Q.audio?.marble('glass')
    }
   });
   x=xx;y=yy;when=now();
   if(end){save(x+256*y,{toyShoal:mask});if(!metFish)Q.audio?.marble('pin');metFish=false}
  }
  return {
   point(a,b,phase){steer(a,b,phase==='up',phase!=='down')},
   key(dx,dy){
    if(dx||dy)steer(x+dx*9,y+dy*6,true);
    else steer(...(shoals.find(([a])=>a>x+6)||shoals[0]),true)
   },
   draw(t){
    const age=still?10:t-when,v=Math.min(1,age/1.5),drift=sin(v*tau*2)*(1-v);
    c.drawImage(sky,0,0);
    for(const [a,b,s] of trail){
     const d=(t-s)*10;
     if(d<7){r(a-4-d,b+2+d,4,1,'#f2f9dd9a');r(a+d,b+3+d,3,1,'#75e9d7')}
    }
    for(let k=0;k<3;k++){
     const [a,b]=shoals[k];
     if(mask&(1<<k)){
      const face=x>128?1:-1;
      littleFish(i,x-face*(27+k*13)-round(drift*4),y+(x<128?[-4,1,-6]:[5,-1,6])[k]+round(drift*(k+2)),face,scales[k])
     }else{
      oval(a,b,8,2,'#36527180');r(a-5,b-2,8,1,'#fff3d3');r(a+2,b+2,8,1,'#d2f3eb');
      for(let j=0;j<3;j++){
       const u=a+(j===1?4:-j),z=b-2-j*4-round(drift*2);
       oval(u,z,j===1?2:1,j===1?2:1,'#deffff');p(u,z,'#679da9')
      }
      r(a-2,b,5,1,scales[k])
     }
    }
    const h=y+round(2*drift);
    oval(x,h+3,21,3,'#29254191');
    r(x-15,h+5,20,1,'#ff9973bf');r(x-10,h+7,14,1,'#fff8bc94');r(x+4,h+8,8,1,'#e98971a3');
    r(x-23,h+2,12,1,'#ffe5ae');r(x+8,h+3,12,1,'#f3e8cc');
    // 船尾牵着麻线，拽到远处，线就绷直。
    const slack=clamp(round((228-x)*.055),1,10);
    for(let k=0;k<=8;k++){
     const a=(x+14)*(8-k)/8+232*k/8,b=h+(135-h)*k/8+slack*sin(k*Math.PI/8);
     if(k)line((x+14)*(9-k)/8+232*(k-1)/8,h+(135-h)*(k-1)/8+slack*sin((k-1)*Math.PI/8),a,b,'#ffe2a2')
    }
    r(x-7,h-27,2,17,D);poly(D,x-7,h-28,x+7,h-26,x+3,h-23,x+7,h-20,x-7,h-21);
    poly('#ff6542',x-6,h-27,x+5,h-26,x+1,h-23,x+4,h-21,x-6,h-22);
    panel(x+6,h-24,6,14,'#bb5347','#f8b278','#682f47');r(x+5,h-25,8,3,D);r(x+6,h-24,6,1,'#e98d67');
    panel(x-10,h-18,17,12,'#ffeaa7','#fffbd6','#d38e60');
    panel(x-12,h-20,21,4,'#e9654f','#ffae61','#943957');
    for(const a of [-8,-2]){
     panel(x+a,h-15,5,6,night?'#ffb04b':'#4a7093',night?gold:'#76dcdc','#314368');p(x+a+2,h-12,'#fff2bd')
    }
    if(night){i.glow(x-3,h-12,15,'#ff9b4f79');r(x-10,h+9,8,1,gold);r(x-3,h+11,10,1,'#f6aa5e')}
    poly(D,x-20,h-9,x+17,h-9,x+15,h+1,x-13,h+2);
    poly('#c84149',x-18,h-8,x+16,h-8,x+14,h,x-12,h+1);
    r(x-17,h-7,33,2,'#fff2bf');r(x-11,h-1,22,1,'#ff8a51');
    oval(x+8,h-6,4,4,D);oval(x+8,h-6,3,3,'#fff2d2');oval(x+8,h-6,2,2,'#9b424c');
    r(x+7,h-9,3,2,'#ef6754');r(x+7,h-4,3,2,'#ef6754');
    if(v<1)for(let k=0;k<3;k++)oval(x+8-dir*(v*13+k*3),h-28-v*13-k*3,k+1,k+1,'#f9f5e699');
    panel(220,136,42,11,'#925951','#ffc07d','#6e3d51');
    panel(229,130,7,10,'#6d5260','#ffc289','#3b2f47');panel(226,128,13,5,'#836260','#ffca80','#4f3c53');
    say(['水底咕噜噜。','船尾多了条小鱼。','两条鱼抢一朵浪花。','三条鱼要去桥下。'][[1,2,4].filter(n=>n&mask).length]);
    return v<1
   }
  }
 }

 // 雨后。把院子原画倒过来铺进砖缝，涟漪仅推开水里的像素。
 function rainInYard({r,p,path},f,t,phase,age){
  const n=value(f,'toyRain'),[a,b]=position(n,125,63);
  const x=round(302+(a-128)*.16),y=round(228+(b-70)*.064);
  const d=n?6+round(sin(t*3)):4;
  r(x-d,y,3,1,gold);r(x+d-3,y,4,1,'#ffeff1');r(x-3,y+1,6,1,'#bcffff');r(x-3,y-2,7,1,'#d8fdff');
  path('#945046',283,232,287,231,289,229);r(284,230,4,1,'#ffc775');p(286,229,'#fff8ac');
  if(!n)return;
  if(age<1)for(const side of [-1,1]){
   const a=x+side*round(7+age*8);
   r(a-2,y,4,1,'#fff8c4');r(a-3*side,y+2,3,1,'#a8f4ff');p(a-2*side,y-1,'#edffff')
  }
  r(x-4,y-3,9,4,D);r(x-3,y-4,7,4,'#59934d');r(x-2,y-2,5,2,'#e8e378');
  for(const a of [-3,1]){r(x+a,y-6,3,3,D);r(x+a,y-6,2,1,'#bdeb63');p(x+a,y-5,'#fff4bf')}
 }
 function frog({r,p,oval},x,y,air,blink){
  oval(x,y-6,10,6,D);oval(x,y-6,9,5,'#729b4e');oval(x,y-6,7,5,'#acdf5e');
  oval(x,y-4,6,3,'#ffec94');r(x-2,y-6,5,1,D);
  for(const s of [-1,1]){
   const a=x+s*5;
   oval(a,y-11,4,4,D);oval(a,y-11,3,3,'#c4ed6a');
   if(blink)r(a-2,y-11,5,1,D);
   else {oval(a,y-11,2,2,'#fff9d7');r(a-1,y-12,3,3,D);p(a-1,y-12,'#fff')}
   r(a-1,y-7,3,1,'#ff9672');
   oval(x+s*9,y-3+air,3,3,D);oval(x+s*9,y-3+air,2,2,'#85b054');
   r(x+s*6-2,y-2+air,4,2,'#c9ed6e');p(x+s*5,y+air,'#f6f2a1')
  }
 }
 function rain({ink:i,env,raw,saved,still,save,say}){
  const {c,r,p,path,oval}=i;
  const day=env.phase==='morning',night=env.phase==='night';
  const mirror=toyBackdrop(({c,r})=>{
   c.translate(0,144);c.scale(1,-1);c.drawImage(raw,-109,0);
   r(0,0,256,144,night?'#3984b839':day?'#b1fff13a':'#ffa6803c')
  });
  const edges=[],ground=toyBackdrop(({c,r,p,rand,grad,path,poly})=>{
   r(0,0,256,144,grad(0,144,...(night?['#504466','#2c2749']:['#b57566','#754e5c'])));
   for(let y=1;y<144;y+=22)for(let x=-(y%5)*20;x<256;x+=85){
    r(x,y,84,21,'#301d3759');r(x+1,y+1,81,18,'#ffe2a824');
    r(x+2,y,81,1,'#ffe29d9c');r(x,y,1,18,'#ffffdda8')
   }
   for(let k=0;k<620;k++)r(rand(256),rand(144),1+rand(3),1,k%2?'#30204040':'#fee2ab44');
   for(let y=8;y<137;y++){
    const radius=round(115*Math.sqrt(1-((y-72)/64)**2));
    const x=128-radius+round(sin(y*.2)*4+sin(y*.42)*3);
    const right=128+radius+round(cos(y*.14)*5+cos(y*.43)*2);
    if(x>=right)continue;
    edges.push([x,right,y]);
    r(x-5,y,right-x+10,1,'#3525446b');r(x-2,y,right-x+4,1,y<70?'#54334c':'#fee2a1');
    c.drawImage(mirror,x,y,right-x,1,x,y,right-x,1)
   }
   for(let k=0;k<48;k++){
    const [a,b,y]=edges[rand(edges.length)];r(a+rand(b-a),y,2+rand(8),1,'#ffffdf88')
   }
   for(const [x,y] of [[25,111],[39,117],[226,24]]){
    poly('#633c4c',x-10,y+2,x-2,y-6,x+9,y-6,x+4,y+1,x-4,y+4);
    poly('#ffb349',x-9,y+1,x-2,y-6,x+8,y-6,x+2,y,x-6,y+3);
    path('#ffeb86',x-13,y+5,x+2,y-3,x+6,y-4);r(x-4,y-3,6,1,'#ed773b');p(x,y-4,'#fffadb')
   }
  });
  let [x,y]=position(saved,130,83),ax=x,ay=y,from=[33,107],drops=[],when=-10,found=!!saved;
  function target(a,b){
   const d=Math.max(1,hypot((a-128)/103,(b-72)/54));
   ax=128+round((a-128)/d);ay=72+round((b-72)/d)
  }
  function drop(end){
   const t=now(),last=drops.at(-1);
   if(end||!last||hypot(ax-last[0],ay-last[1])>=9){
    drops=(still?[]:drops.slice(-5)).concat([[ax,ay,t]]);
   }
   if(end){
    if(found)from=[x,y];
    found=true;x=ax;y=ay;when=t;save(x+256*y);Q.audio?.marble('glass')
   }
  }
  return {
   point(a,b,phase){target(a,b);drop(phase==='up')},
   key(dx,dy){if(dx||dy)target(ax+dx*9,ay+dy*8);else drop(true)},
   draw(t){
    const age=still?3:t-when;
    c.drawImage(ground,0,0);
    drops=drops.filter(d=>!still&&t-d[2]<1.1);
    for(const [u,v,s] of drops){
     const radius=round((t-s)*43);
     for(let offset=0;offset<2;offset++){
      const rr=radius-offset*9;
      if(rr<2)continue;
      for(const [a,b,h] of edges){
       const dy=(h-v)*2;
       if(Math.abs(dy)>rr)continue;
       const d=round(Math.sqrt(rr*rr-dy*dy));
       for(const x of [u-d,u+d]){
        if(x<a||x>=b)continue;
        const width=Math.min(5,b-x);
        c.drawImage(ground,x,h-2,width,1,x,h,width,1);
        r(x,h,Math.min(width,2),1,rr<33?'#fff9d7dc':'#d4fcff75')
       }
      }
     }
    }
    const v=Math.min(age/.34,1);
    if(found){
     const a=round(from[0]+(x-from[0])*v),b=round(from[1]+(y-from[1])*v),arc=sin(v*Math.PI);
     oval(a,b,12,3,'#171b485e');
     frog(i,a,Math.max(15,b-round(arc*24)),round(arc*4),age>.38&&age<.5)
    }
    for(const s of [-1,1]){
     const a=ax+s*15;r(a-3,ay-1,7,1,D);r(a-3,ay,7,1,'#fffbd1');r(a-1,ay+1,4,1,'#b7edff')
    }
    if(ax!==x||ay!==y||!found){
     oval(ax,ay-4,4,4,D);i.poly(D,ax,ay-13,ax+4,ay-4,ax-4,ay-4);
     oval(ax,ay-4,3,3,'#62cbd6');i.poly('#9dece4',ax,ay-10,ax+3,ay-4,ax-3,ay-4);
     r(ax-1,ay-6,1,3,'#fffde2');p(ax,ay-6,'#fffde2');r(ax-5,ay+2,10,1,'#fffcdf')
    }
    say(!found?'屋檐上的雨还没滴完。':ax!==x||ay!==y?'它也在等下一滴。':y>90?'青蛙踩在一小块天上。':x<85?'一蹬腿，跳进了理发店。':x>170?'一蹬腿，跳上了阳台。':'雨停了，青蛙还在。');
    return drops.length>0||age<.52
   }
  }
 }

 // 五颗老灯泡。每一位是从左往右一只灯座，画片架也接在这串灯上。
 const glass=[
  ['杏黄','#c05039','#ffad42','#fff3a3'],['桃红','#b83760','#ff7392','#ffe2bc'],
  ['薄荷绿','#21806c','#5ae0aa','#d6ffd0'],['丁香紫','#704caa','#b99aff','#ffedf9'],
  ['熄灭','#483756','#76637b','#c1b7bd']
 ];
 const colour=(code,k)=>Math.floor(code/5**k)%5;
 const lamps=[0,1,2,3,4];
 function bulb(i,x,y,k,night){
  const [,low,mid,hi]=glass[k],{r,p,glow}=i;
  if(k!==4)glow(x,y,night?13:8,mid+'88');
  else if(night)glow(x,y,10,'#211e3685');
  r(x-2,y-4,5,8,D);r(x-3,y-1,7,4,D);
  r(x-1,y-2,3,5,low);r(x-2,y,5,2,mid);r(x-1,y-1,3,3,mid);
  r(x-1,y-1,2,2,hi);p(x+1,y+2,hi);r(x-1,y-4,3,1,'#eca961')
 }
 function bulbsOverRoof(i,f,t,phase,age){
  const n=value(f,'toyBulbs');
  for(const k of lamps){
   const x=164+k*20,y=[24,28,30,31,30][k],tone=colour(n,k);
   bulb(i,x,y,tone,phase!=='morning');
   if(age<1&&Math.abs(age*5-k)<.85){
    i.glow(x,y,12,glass[tone][2]+'88');i.p(x+2,y-1,'#fffbe7')
   }
  }
  if(n&&n%781===0&&n<3124){
   const x=211+sin(t*2)*7,y=40+cos(t*3)*2;
   i.r(x-2,y-1,2,2,gold);i.r(x+1,y-1,2,2,gold);i.r(x,y,1,2,D)
  }
 }
 function bulbGlass(i,x,y,n,pull,selected){
  const {r,p,oval,path,poly,glow,panel}=i,[,low,mid,hi]=glass[n];
  const shade=x<128?-1:1;
  if(n!==4){glow(x,y,49,mid+'68');glow(x,y,30,hi+'78')}
  panel(x-8,y-30,17,13,'#9c6958','#f4bc70','#45324b');
  for(let k=0;k<3;k++)r(x-6,y-27+k*3,13,1,'#613747');
  r(x-10,y-19,21,5,D);r(x-9,y-18,19,2,'#d58455');r(x-6,y-18,5,1,gold);
  oval(x,y+2,16,17,D);oval(x,y+2,15,16,low);oval(x,y,14,14,mid);
  if(n!==4){oval(x,y+2,10,11,hi);glow(x,y,14,hi+'ee')}
  path('#633753aa',x-4,y-14,x-3,y-3,x,y+3,x+3,y-3,x+4,y-14);
  if(n===0){oval(x,y+1,5,5,mid);oval(x,y+1,3,3,hi)}
  if(n===1){
   oval(x-3,y-1,4,4,mid);oval(x+3,y-1,4,4,mid);
   poly(mid,x-7,y-1,x+7,y-1,x,y+8)
  }
  if(n===2){poly(mid,x-6,y+5,x-4,y-3,x+6,y-6,x+5,y+3,x-2,y+6);path(hi,x-6,y+6,x+3,y-3)}
  if(n===3){oval(x,y+1,6,6,mid);oval(x+3,y-1,5,5,hi)}
  if(n===4)path(hi,x-6,y,x-2,y+4,x+2,y-1,x+5,y+4);
  r(x-11,y-4,2,6,hi);r(x-9,y-7,2,4,hi);r(x+7,y+11,3,1,hi);p(x+11,y+8,hi);
  // 每一盏有自己的拉绳。
  const a=x+shade*18,b=y+23+(selected?pull:0);
  path(D,x+shade*8,y-23,a,y-23,a,b);r(a-1,y-22,1,b-y+22,'#fcd18a');
  oval(a,b,3,4,D);oval(a,b,2,3,'#df8352');r(a-1,b-2,2,2,gold);
  if(selected){
   poly(D,x-6,y+31,x,y+23,x+7,y+31);poly('#fff4bf',x-4,y+30,x,y+25,x+5,y+30);
   r(x-4,y+31,9,1,'#f2b24e')
  }
 }
 function bulbs({ink:i,raw,saved,still,save,say}){
  const {c,oval,r,path}=i,x=k=>32+k*48,y=k=>78-4*(k-2)**2;
  const bg=toyBackdrop(({c,r,grad,line,path})=>{
   c.drawImage(raw,-82,-36);r(0,0,256,144,grad(0,144,'#20234591','#3920448e','#241e3bd1'));
   for(let a=-1;a<257;a++){
    const b=round(33-((a-128)/22)**2);
    r(a,b,1,4,D);r(a,b,1,1,'#ba7861')
   }
   for(const k of lamps){
    const a=x(k),b=y(k);
    line(a-1,b-45,a-1,b-26,D,3);line(a-1,b-43,a-1,b-30,'#c88058');
    path(D,a-5,b-45,a-3,b-48,a+2,b-48,a+5,b-44)
   }
  });
  let code=saved%3125,sel=2,paint=0,when=-3;
  function set(k,colourIndex){
   sel=k;when=now();code+=(colourIndex-colour(code,k))*5**k;Q.audio?.marble('pin')
  }
  function next(k){return (colour(code,k)+1)%5}
  return {
   point(a,b,phase){
    const k=clamp(round((a-32)/48),0,4);
    if(phase==='down'){paint=next(k);set(k,paint)}
    else while(sel!==k)set(sel+Math.sign(k-sel),paint);
    if(phase==='up')save(code)
   },
   key(dx,dy){
    if(dx)sel=wrap(sel+dx,5);
    else {set(sel,dy<0?wrap(colour(code,sel)-1,5):next(sel));save(code)}
   },
   draw(t){
    const v=still?1:Math.min(1,(t-when)/.6);
    c.drawImage(bg,0,0);
    for(const k of lamps){
     const n=colour(code,k);
     if(n!==4){
      const a=x(k),h=124+3*k;
      i.glow(a,h,18,glass[n][2]+'17');r(a-8,h,10,1,glass[n][2]+'57');r(a-2,h+2,5,1,glass[n][2]+'70')
     }
     bulbGlass(i,x(k),y(k),n,round(sin(v*Math.PI)*7),sel===k)
    }
    const moth=code&&code%781===0&&code<3124;
    if(moth){
     const a=170+round(53*(v-1)),b=112+round(sin(v*tau*2)*6);
     for(const s of [-1,1]){
      oval(a+s*4,b-2,4,5,D);oval(a+s*4,b-3,3,4,'#fff8be');oval(a+s*3,b+2,2,2,'#fc9748');
      path(gold,a,b-4,a+s*2,b-6,a+s*4,b-6)
     }
     r(a-1,b-4,3,8,D)
    }
    say('第'+(sel+1)+'盏 · '+glass[colour(code,sel)][0]+(moth?'　飞来了一只小灯蛾。':''));
    return v<1
   }
  }
 }

 // 纸风车。指尖离开时按末段的角速度续转，停住的方位和风向都留在栏杆上。
 const blades=[
  ['朱红','#a53452','#f7654e','#ffb66b'],['浅绿','#306074','#52beaa','#c1ffb9'],
  ['金黄','#b35336','#f7a740','#fff5a6'],['青蓝','#41448a','#6c8cda','#b4ecff']
 ];
 const step=tau/32;
 function pinwheel({poly,path,oval,p},x,y,angle,small){
  for(let k=0;k<4;k++){
   const [,dark,mid,light]=blades[k],a=angle+k*tau/4,scale=small?.19:1;
   const pt=(u,v)=>[x+round((u*cos(a)-v*sin(a))*scale),y+round((u*sin(a)+v*cos(a))*scale)];
   const root=pt(0,0),a1=pt(-11,-39),tip=pt(20,-50),corner=pt(44,-20),fold=pt(28,-11);
   poly(mid,...root,...a1,...tip,...corner,...fold);
   poly(dark,...root,...a1,...tip);
   poly(light,...root,...tip,...pt(18,-29));
   if(!small){
    poly(dark,...root,...corner,...fold);
    path(light,...tip,...pt(42,-21),...pt(35,-19));
    path(light,...pt(-7,-37),...pt(6,-42));
    path(D,...root,...tip);path(D,...fold,...tip);
    for(let z=0;z<4;z++)p(...pt(23+4*z,-37+5*z),light)
   }
   path(D,...root,...a1,...tip,...corner,...fold,...root)
  }
  oval(x,y,small?2:7,small?2:7,D);
  oval(x,y,small?1:6,small?1:6,'#cf7940');
  if(!small){oval(x-1,y-1,4,4,gold);oval(x-1,y-1,2,2,'#774052')}
  p(x-1,y-1,'#fff9c6')
 }
 function wheelOnRail(i,f,t,phase,age){
  const n=value(f,'toyWheel'),dir=n&32?-1:1,{r,path}=i;
  const y=round(sin(t*3)+(1-age)*(3+4*sin(age*tau*2)));
  r(209,128,3,20,D);r(210,128,1,19,'#f7b165');
  path('#633051',210,133,210+dir*6,137,210+dir*13,136+y);
  path('#ff865d',210,132,210+dir*6,136,210+dir*13,135+y);
  for(let k=0;k<3;k++)if(value(f,'toyShoal')&1<<k)r(197+round(sin(t*2+k)*2),120+k*5,4,1,scales[k]);
  pinwheel(i,210,126,(n%32)*step,true);
  if(age<1){
   const x=210+dir*round(7+age*5);
   i.r(x-2,120,4,1,gold);i.p(x+dir,121,'#ffb755');i.glow(210,126,8,'#ffbf4954')
  }
  r(208,143,5,2,'#69334e');r(208,144,5,1,gold)
 }
 function wheel({ink:i,flags,raw,saved,still,save,say}){
  const {c,r,p,path,panel,poly}=i,school=value(flags,'toyShoal');
  let angle=(saved%32)*step,dir=saved&32?-1:1,start=angle,end=angle,when=-4,duration=1;
  function spin(sign,n){
   dir=sign;start=angle;when=now();
   const clicks=clamp(round(n),0,90);
   end=(round(start/step)+sign*clicks)*step;
   duration=.56+clicks*.014;
   if(!clicks)when=-4;
   save(wrap(round(end/step),32)+(sign<0?32:0));Q.audio?.snip()
  }
  return {
   key(dx,dy){spin(dx||dy||1,53)},
   point(x,y,phase,h){
    const a=atan2(y-64,x-128),t=now();
    if(phase==='down'){
     start=end=angle;when=-4;
     h.a=a;h.time=t;h.turn=0;h.speed=0
    }else if(hypot(x-128,y-64)>8){
     const d=arc(h.a,a);
     h.a=a;angle+=d;h.turn+=d;
     if(Math.abs(d)>.01){
      h.speed=.6*d/Math.max(.024,t-h.time)+.4*h.speed;h.time=t
     }
     end=start=angle
    }
    if(phase==='up'){
     if(!h.moved||Math.abs(h.turn)<.08)spin(x<128?-1:1,43);
     else{
      const speed=t-h.time>.23?0:h.speed*Math.exp(-5*(t-h.time));
      spin(Math.sign(Math.abs(speed)>.4?speed:h.turn),Math.abs(speed)*3)
     }
    }
   },
   draw(t){
    const progress=still?1:Math.min(1,(t-when)/duration),wind=(1-progress)**2;
    angle=end-(end-start)*(1-progress)**3;
    c.drawImage(raw,-102,0);
    for(let k=0;k<3;k++)if(school&1<<k){
     const x=30+22*k+round(sin(progress*tau+k)*5),y=118+5*k;
     littleFish(i,x,y,1,scales[k]);r(x-10,y+3,8,1,gold)
    }
    // 竹签和打结的两条纸尾。
    panel(124,61,9,94,'#df9255','#ffe69b','#93504a');
    r(125,119,7,3,'#9f5742');r(125,120,7,1,gold);
    for(let k=0;k<2;k++){
     const a=128+dir*(39+round(wind*19)-13*k),y=110+11*k-round(wind*24);
     const b=128+dir*20,h=103-round(wind*14);
     poly(D,128,86,b,h-5,a,y-7,a-dir*4,y,a,y+5,b,h+2,128,96);
     poly(k?'#fdc452':'#ee644b',128,88,b,h-4,a-dir*2,y-5,a-dir*6,y,a-dir*2,y+4,b,h+1,128,94);
     path('#fff7a1',128,88,b,h-4,a-dir*2,y-5)
    }
    for(let j=0;j<8&&wind>.025;j++){
     const x=wrap(round(progress*460)+j*57,304)-40,y=13+(31*j)%95;
     r(dir>0?x:256-x,y,10+round(31*wind),1,'#fff2cca1');p(dir>0?x-4:260-x,y,gold)
    }
    pinwheel(i,128,64,angle,false);
    const highest=wrap(round(-(angle+.38)/step/8),4);
    say(progress<1?'呼——':(dir<0?'风从右边来，':'风从左边来，')+blades[highest][0]+'的角朝天。');
    return progress<1
   }
  }
 }

 // 旧画片《摘星》。画带左右都能摇，放到哪一格，橱窗就停在哪一格。
 const frames=24;
 function pose(n){
  const jump=clamp((n-3)/10,0,1),back=clamp((n-16)/7,0,1);
  return {x:70+round((jump-back)*116),y:86-round(50*sin(jump*Math.PI)+5*Math.abs(sin(back*3*Math.PI))),
   face:n>=16?-1:1,air:jump>0&&jump<1,back}
 }
 function discInBooth(i,f,t,phase,age){
  const {r,p,panel,oval,glow}=i,num=value(f,'toyDisc')%frames,colors=value(f,'toyBulbs');
  const a=pose(num),x=179+round((a.x-70)/6),y=137-round((86-a.y)/6);
  oval(189,150,19,2,'#19152a80');
  for(const a of [173,200]){r(a,147,4,5,D);r(a+1,149,2,2,'#c07452')}
  panel(171,117,35,30,'#98514b','#ffa76a','#572b46');
  panel(173,121,31,21,'#363759','#d68959','#6b344c');
  r(175,123,27,17,'#172040');glow(188,131,12,'#f8ab6947');
  oval(190,129,4,4,gold);oval(192,128,3,3,'#343050');
  r(176,138,25,2,'#a64444');r(176,138,25,1,'#eb8c56');
  r(x-2,y-2,5,3,'#ffac51');r(x+a.face*2-1,y-4,3,3,gold);
  p(x+3*a.face,y-4,D);r(x-3*a.face,y-4,1,4,'#ec7045');
  for(const k of lamps){
   const [,low,mid,hi]=glass[colour(colors,k)],u=176+6*k;
   r(u-1,118,3,3,low);r(u-1,119,3,1,mid);p(u,118,hi)
  }
  r(169,146,39,3,D);r(170,146,37,1,'#ef9a60');
  const u=176+num;r(u,143,2,1,gold);p(180,128+round(sin(t*2)),gold);
  glow(188,119,17,'#ffb24124');
  if(age<1){
   const a=176+round(age*23);
   glow(a,131,10,'#fff19a55');r(a,124,1,13,'#fffcdf42');p(a,126,gold)
  }
 }
 function amberCat({r,p,path,oval,poly},n){
  const {x,y,air,face:d}=pose(n),a=x+6*d,b=y-(n<3?6:10);
  const fur='#f49740',peach='#ffce6c',cream='#fff5b3',auburn='#bd512f';
  const tail=n<3?4:air?round(4*sin(n*1.1)):10+round(3*sin(n));
  for(const [tone,h] of [[D,2],[fur,1]]){
   const tx=x-16*d;
   for(let k=-h;k<=h;k++)path(tone,x-5*d,y-4+k,tx+d,y-tail+k,tx-4*d,y-tail-1+k,tx-6*d,y-tail-4+k);
  }
  for(const s of [-1,1]){
   const x0=x+s*(air?10:5),h=y+(air?1:0);
   r(x0-3,h-5,6,6,D);r(x0-2,h-4,4,4,fur);r(x0-1,h-2,3,2,cream)
  }
  oval(x,y-6,11,6,D);oval(x,y-6,10,5,fur);
  r(x-6*d-1,y-9,3,3,auburn);r(x-2*d-1,y-10,3,3,auburn);
  oval(x+2*d,y-4,6,2,peach);
  for(const s of [-1,1]){
   const q=a+s*5;
   poly(D,q-4,b-2,q+s*2,b-10,q+4,b-2);
   poly(fur,q-3,b-2,q+s*2,b-8,q+3,b-2)
  }
  oval(a,b,9,7,D);oval(a,b,8,6,peach);oval(a+d,b+3,5,3,cream);
  for(const q of [-2,0,2])r(a+q-1,b-6,2,2,auburn);
  for(const q of [a-3+2*d,a+3+2*d]){
   if(n===0||n===23)r(q-1,b,3,1,D);
   else {r(q-1,b-2,3,4,D);p(q,b-2,'#fffdf4')}
  }
  r(a+2*d-1,b+2,3,1,auburn);p(a+2*d,b+3,D)
 }
 function theatre({r,p,path,panel,oval,glow,grad,rand,pick},code){
  r(0,0,256,144,grad(0,144,'#733446','#4b273b','#241d39'));
  panel(24,10,208,99,'#b46b4d','#f8bd6c','#6a3646');
  r(30,15,196,88,grad(15,88,'#181b42','#2f3871','#bc7791'));
  for(let k=0;k<94;k++)p(34+rand(188),18+rand(60),pick([gold,'#f6abcd','#8ae9ec','#b49ccf']));
  glow(132,55,45,'#f3964748');
  oval(132,55,21,21,'#efac68');oval(132,54,20,20,gold);oval(139,49,17,17,'#343a6d');
  for(let x=30;x<222;x+=8){
   const top=69+rand(13);
   r(x,top,8,29,'#403657');r(x+2,top+3,2,2,'#dda074');r(x+5,top+3,1,2,'#c77873')
  }
  panel(32,87,192,16,'#7a3948','#ffb660','#3d2648');
  for(let x=36;x<222;x+=10){r(x,89,9,3,'#df6f51');r(x-4,94,9,3,'#ca5a51')}
  for(const s of [-1,1]){
   const a=x=>s===-1?x:256-x;
   for(let k=0;k<5;k++){
    const w=60-8*k;
    path('#efa361',a(w),11,a(w-7),33,a(w-15),45);
    for(let y=11;y<103;y++){
     const width=round(w-17*sin((y-11)/92*Math.PI));
     r(s<0?1:256-width,y,width,1,k%2?'#8b3046':'#ba4247');
     r(a(width-3),y,2,1,k%2?'#5f2942':'#ef6a51')
    }
   }
   panel(s<0?1:210,55,45,8,'#d6844c',gold,'#8c434c');
   for(let y=68;y<100;y+=6)r(a(7),y,1,3,'#ffbe68')
  }
  panel(1,0,254,17,'#764250','#edab65','#412440');
  for(const k of lamps){
   const x=56+36*k;
   oval(x,9,6,6,D);oval(x,9,5,5,'#ad6550');
   bulb({r,p,glow},x,9,colour(code,k),true)
  }
  panel(0,102,256,42,'#422638','#ffb36d','#251d39');
  r(4,108,248,31,'#181931')
 }
 function disc({ink:i,flags,saved,still,save,say}){
  const {c,r,p,path,panel,oval,line,glow}=i;
  const bg=toyBackdrop(g=>theatre(g,value(flags,'toyBulbs')));
  let frame=saved%frames,from=frame,when=-10,playing=false;
  function park(n){
   playing=false;frame=wrap(n,frames);save(frame);Q.audio?.book('shift')
  }
  function turn(){
   if(playing||still){park(frame+(playing?0:1));return}
   playing=true;when=now();from=frame===frames-1?0:frame;Q.audio?.tapeSwitch()
  }
  return {
   close(){if(playing)save(frame)},
   point(x,y,phase,h){
    const radius=hypot(x-236,y-78),a=atan2(y-78,x-236);
    if(phase==='down'){
     h.frame=frame;h.stopped=playing;playing=false;
     h.crank=radius<23;h.a=a;h.turn=0
    }
    if(h.moved){
     if(h.crank){
      if(radius>3){h.turn+=arc(h.a,a);h.a=a}
      frame=wrap(h.frame+round(h.turn*12/tau),frames)
     }else frame=wrap(h.frame+round((h.x-x)/10),frames)
    }
    if(phase==='up'){
     if(h.moved||h.stopped)park(frame);
     else if(y>105)park(frame+round((x-128)/24));
     else turn()
    }
   },
   key(dx,dy){if(dx||dy)park(frame+(dx||dy));else turn()},
   draw(t){
    if(playing){
     const elapsed=Math.floor((t-when)*12);
     frame=Math.min(frames-1,from+elapsed);
     if(frame===frames-1)park(frame)
    }
    c.drawImage(bg,0,0);
    const {x,y,face}=pose(frame);
    amberCat(i,frame);
    const sx=frame<13?90+round(frame*8.5):x+(frame<=16?18*face:16*face);
    const sy=frame<13?54-round(34*sin(frame/13*Math.PI)):y-9;
    glow(sx,sy,12,'#ffc43a91');oval(sx,sy,3,3,gold);
    r(sx-5,sy,11,1,gold);r(sx,sy-5,1,11,gold);r(sx-1,sy-1,3,3,'#fffefa');
    // 画带上的缩影和摇柄都跟着放映口走。
    for(let k=-5;k<=5;k++){
     const x=128+k*24,q=pose(wrap(frame+k,frames)),a=x-5+round((q.x-70)*.09),b=129-round((86-q.y)*.16);
     r(x-11,114,22,18,k?'#5e4966':'#775784');r(x-11,129,22,2,'#b36d55');
     for(let a=-10;a<11;a+=5){r(x+a,110,3,2,'#c78461');r(x+a,134,3,2,'#c78461')}
     oval(x,120,3,3,'#ffc477');oval(x+2,119,2,2,'#5e4966');
     r(a-2,b-3,5,3,D);r(a-2,b-3,4,2,'#ffab50');r(a+q.face*2-1,b-5,3,3,gold);p(a+q.face*2,b-4,D);
     r(a-q.face*3,b-5,1,3,'#ffab50');p(a+q.face*2-1,b-6,'#ffab50')
     if(!k)path(gold,x-12,109,x+12,109,x+12,137,x-12,137,x-12,109)
    }
    const a=frame*tau/12;
    oval(236,78,15,15,D);oval(236,78,14,14,'#af6554');oval(236,78,12,12,'#663c50');
    for(let k=0;k<5;k++)oval(236+8*cos(a+k*tau/5),78+8*sin(a+k*tau/5),3,3,D);
    const u=round(236+11*cos(a)),v=round(78+11*sin(a));
    line(235,77,u-1,v-1,D,4);line(235,77,u-1,v-1,gold,2);
    panel(u-3,v-3,8,8,'#e76346',gold,'#8e3f4e');
    say(playing?'《摘星》　咔哒，咔哒……':'第'+(frame+1)+'格 · '+(!frame?'橘猫打盹。':frame<3?'橘猫醒了。':frame<13?'一跃，翻过月牙。':frame<16?'够着了！':'把星星叼回家。'));
    return playing
   }
  }
 }
})();
