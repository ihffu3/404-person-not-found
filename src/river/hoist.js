// 两个篮子系在同一根绳上。一边升一格，另一边就落一格。横梁带着两边一起平移。
// 用黄篮坐标记路。# 和 X 分别是左窗、右窗晒的被子。o 是空碗，s 是蓝勺，* 同时拿到两件。
(()=>{
 'use strict';
 const dirs='UDLR',steps=[[0,-1],[0,1],[-1,0],[1,0]];
 const bit={o:1,s:2,'*':3};
 function level(lines){
  const w=lines[0].length,h=lines.length,grid=lines.join(''),loads=[],full=[0,0];
  let target=0;
  for(let i=0;i<grid.length;i++){
   const obj=bit[grid[i]]||0;
   if(!obj)continue;
   loads[i]=1<<(target++);
   for(let side of [0,1])if(obj&(1<<side))full[side]++
  }
  return {w,h,grid,full,loads,mask:(1<<target)-1,home:(h-1)*w,goal:w-1}
 }
 function cell(L,p,side=0){
  const y=Math.floor(p/L.w);
  return [p%L.w,side?L.h-1-y:y]
 }
 function adjacent(L,p,key){
  const delta=steps[dirs.indexOf(key)];if(!delta)return -1;
  const [x,y]=cell(L,p),a=x+delta[0],b=y+delta[1];
  if(a<0||a>=L.w||b<0||b>=L.h)return -1;
  return b*L.w+a
 }
 function complete(L,s){return s.mask===L.mask&&s.p===L.goal}
 function move(L,s,key){
  const p=adjacent(L,s.p,key);
  if(p<0||'#X'.includes(L.grid[p]))return null;
  return {p,mask:s.mask|L.loads[p]}
 }
 function run(L,path){
  let s={p:L.home,mask:0};
  for(let key of path){
   if(complete(L,s))return null;
   s=move(L,s,key);
   if(!s)return null
  }
  return s
 }
 function left(L,s){
  const miss=L.full.slice();
  L.loads.forEach((n,p)=>{
   if(s.mask&n)for(let i of [0,1])if(bit[L.grid[p]]&(1<<i))miss[i]--
  });
  return miss
 }
 // 限定在当前局面做最短路，提示只交出下一步。
 function guide(L,s){
  const queue=[[s,'']],seen=new Set([s.mask*32+s.p]);
  for(let [at,path] of queue){
   if(complete(L,at))return path;
   for(let key of dirs){
    const next=move(L,at,key);
    if(!next)continue;
    const id=next.mask*32+next.p;
    if(!seen.has(id)){seen.add(id);queue.push([next,path+key])}
   }
  }
  return null
 }
 const levels=[
  ['.s.','oX.','.#.'],
  ['s#..','..o.','.X..','.o..'],
  ['sos.','....','*o.#','.X.o'],
  ['#Xo.','.s.#','s...','..Xo'],
  ['so..','X#.*','o...','.#sX'],
  ['sX#.','s.s.','o*#.','.Xo.']
 ].map(level);
 for(const l of levels)l.min=guide(l,run(l,'')).length;
 const blank=()=>({got:0,j:0,path:'',base:0,best:[],dish:0});
 const ok=(n,l,r)=>Number.isInteger(n)&&n>=l&&n<=r;
 // 输入串既是进度，也是可以逐步撤销的记录。走得太久只删去没接到东西的原地折返。
 function shorten(L,path){
  if(path.length<=192)return path;
  let s=run(L,''),stack=[s],t='';
  for(let key of path){
   s=move(L,s,key);
   const last=stack.findIndex(q=>q.p===s.p&&q.mask===s.mask);
   if(last>=0){t=t.slice(0,last);stack.length=last+1}
   else{stack.push(s);t+=key}
  }
  return t
 }
 function validate(d){
  if(!d||!ok(d.got,0,levels.length)||!ok(d.j,0,Math.min(d.got,levels.length-1))||
   !ok(d.dish,0,d.got>=6?3:Math.min(2,Math.max(0,d.got-1)))||
   !Array.isArray(d.best)||d.best.length!==d.got||typeof d.path!=='string'||d.path.length>192||!ok(d.base,0,999999998)||d.base%2)return false;
  if(d.best.some((n,j)=>!ok(n,levels[j].min,1000000190)||(n-levels[j].min)%2!==0))return false;
  const l=levels[d.j],s=run(l,d.path);
  return !!s&&(!complete(l,s)||d.j<d.got&&d.path.length+d.base>=d.best[d.j])
 }
 function play(d,key){
  const l=levels[d.j],s=run(l,d.path);
  if(complete(l,s))return null;
  const q=move(l,s,key);
  if(!q)return null;
  const before=d.path.length+1;
  d.path=shorten(l,d.path+key);
  d.base=Math.min(999999998,d.base+before-d.path.length);
  if(complete(l,q)){
   d.best[d.j]=Math.min(d.path.length+d.base,d.best[d.j]||Infinity);
   if(d.j===d.got){
    d.got++;
    if(d.got<=3||d.got===6)d.dish=d.got===6?3:d.j
   }
  }
  return q
 }
 window.QCWorld.rig={dirs,steps,levels,bit,level,cell,adjacent,complete,move,run,left,guide,blank,validate,play}
})();

// 八一八厂庆舞台。老窗框做成两栋可移动的木楼，窗格、棉被和绳子都以整格为准。
(()=>{
 'use strict';
 const W=window.QCWorld,Qr=W.rig;
 const {cos,sin,round,abs,min,max,floor,PI}=Math;
 const ink='#181932',deep='#2f2038',bark='#593347',wall='#8c4242',fire='#dc6947',brick='#b94a3c',tile='#3a6270',
       apricot='#ff9954',orange='#ef7527',gold='#ffc751',sand='#ffe780',sun='#fff5ab',paper='#fffee2',
       pine='#164458',teal='#1c7880',jade='#35b3a1',aqua='#82ecda',frost='#c9fff1',blue='#44bded',plum='#9d2f4f',scarlet='#ea4432';
 const sky=[
  ['#4269a2','#fba254','#ffcd65','#804643','#c26643','#e08252','#4a3649','#563246'],
  ['#7a3869','#f06a56','#fb9766','#703645','#a04548','#cd634e','#46223e','#4e2e49'],
  ['#1d2144','#3e4992','#aa6186','#443258','#66395a','#984760','#281f42','#353353']
 ];
 const abscissa=(i,w,side)=>18+234*side+(i+.5)*210/w;
 function where(l,p,side=0){
  const [x,y]=Qr.cell(l,p,side);
  return [abscissa(x,l.w,side),49+(y+.5)*212/l.h]
 }
 const palettes=[[pine,teal,jade,aqua],[plum,brick,fire,apricot],[bark,'#976339',orange,gold]];
 function dish(g,x,y,k=0,hot=false){
  const {r,p,poly,line,oval}=g;
  if(!k){
   poly(ink,x-17,y-9,x+17,y-9,x+14,y+2,x+8,y+8,x-8,y+8,x-14,y+2);
   poly(paper,x-15,y-8,x+15,y-8,x+12,y+2,x+7,y+6,x-7,y+6,x-12,y+2);
   r(x-9,y+6,18,4,ink);r(x-7,y+6,14,2,aqua);
   r(x-13,y-3,26,2,blue);
   for(let i of [-6,0,6]){r(x+i-1,y-1,3,4,teal);r(x+i-2,y,5,2,blue)}
   oval(x,y-8,16,4,ink);oval(x,y-8,14,3,paper);oval(x,y-8,11,2,hot?'#f48c39':'#aec4d3');
   if(hot){
    for(let i=0;i<7;i++)r(x-9+i*3,y-9+(i%2),3,3,[paper,gold,teal][i%3]);
    for(let j of [8,11])line(x+j-6,y-9,x+j-1,y-21,bark,2)
   }else r(x-7,y-9,7,2,paper)
  }else{
   line(x-5,y+2,x+8,y-15,ink,7);line(x-4,y+2,x+10,y-13,frost,4);
   line(x-4,y+2,x+8,y-13,blue,2);oval(x+11,y-12,2,2,teal);p(x+10,y-13,paper);
   oval(x-6,y+7,10,8,ink);oval(x-6,y+6,9,7,frost);oval(x-6,y+5,7,5,blue);
   oval(x-7,y+4,5,3,'#2e6cb1');r(x-9,y+5,5,2,aqua);
   line(x-6,y+12,x-2,y+10,aqua,2)
  }
 }
 function peep(g,x,y,n,t=0,wave=false){
  const {p,r,line,oval}=g;
  const [lo,mid,hi,light]=palettes[n%3],skin=n%4===0?'#f39d63':'#ffc288';
  const left=n%2?1:-1,arm=y-11-(wave?8+3*sin(t*10):0);
  oval(x,y,12,2,ink+'86');
  for(const d of [-1,1]){
   r(x+d*4-2,y-5,4,6,ink);
   const ty=d===left?arm:y-10;
   line(x+4*d-2,y-11,x+10*d-2,ty,lo,5);line(x+4*d-1,y-10,x+10*d-1,ty+1,hi,3);
   r(x+10*d-1,ty,3,4,skin)
  }
  r(x-7,y-13,14,10,ink);r(x-6,y-13,12,9,mid);r(x-6,y-13,9,9,hi);
  r(x-1,y-12,2,8,light);r(x-6,y-8,5,3,lo);p(x-4,y-8,paper);
  r(x-7,y-25,14,13,ink);r(x-9,y-23,18,9,ink);
  r(x-6,y-22,13,9,skin);r(x-7,y-23,11,3,ink);r(x-6,y-25,6,1,bark);
  r(x-7,y-20,2,3,bark);
  for(let dx of [-3,3])r(x+dx,y-19,2,2,ink);
  r(x,y-15,3,1,n%2?plum:brick);
  if(n%4===1){r(x-8,y-25,17,4,light);r(x-11,y-23,16,2,hi);p(x-1,y-24,ink)}
  if(n%4===2){oval(x-7,y-25,4,4,ink);r(x-7,y-24,8,1,fire);p(x-7,y-25,apricot)}
  if(n%4===3){r(x-7,y-24,14,3,'#718197');r(x-8,y-22,4,3,'#afb5bc');r(x+3,y-23,4,3,paper)}
 }
 function lit(g,x,y,k){
  const {glow,oval,line,r}=g;
  const edge=k?aqua:gold;
  glow(x,y,29,edge+'a8');oval(x,y,20,20,k?'#0c4c6f':'#ac4a28');
  oval(x,y,19,19,edge);oval(x,y,17,17,k?teal:orange);
  for(let i=0;i<4;i++){
   const dx=x+(i<2?-16:16),dy=y+(i%2?-15:15);
   r(dx-2,dy,5,1,sun);r(dx,dy-2,1,5,sun)
  }
  dish(g,x,y+1,k)
 }
 function linen(g,x,y,w){
  const {r,p,line}=g;
  const d=round(min(19,w*.45-4));
  r(x-d-1,y-17,2*d+3,36,ink);r(x-d,y-17,2*d,34,plum);
  r(x-d+1,y-16,2*d-2,29,brick);
  for(let i=-d+4;i<d-1;i+=7)r(x+i,y-14,2,30,'#f0775660');
  r(x-d,y-17,2*d,4,fire);r(x-d,y+13,2*d,2,fire);
  for(let t of [-1,1]){
   line(x-8,y+8*t,x+6,y-6*t,ink,4);line(x-8,y+8*t-1,x+7,y-7*t-1,paper,3);
   r(x+t*(d-4)-2,y-21,4,9,ink);r(x+t*(d-4)-1,y-20,2,7,gold)
  }
  for(let i=-d+1;i<d-2;i+=4){r(x+i,y+17,2,3,fire);p(x+i,y+19,apricot)}
 }
 function home(g,x,y,side){
  const {r,oval,poly,panel,glow,p}=g;
  const col=side?aqua:gold;
  glow(x,y,32,col+'91');
  panel(x-21,y-22,43,44,col,paper,side?teal:orange);
  r(x-17,y-18,35,36,side?pine:'#843724');
  g.label(side?'桌':'灶',x,y+2,22,paper);
  for(const i of [-1,1])for(const j of [-1,1])r(x+i*14-1,y+j*15-1,3,3,col)
 }
 const faces=[];
 function facade(j){
  if(faces[j])return faces[j];
  const l=Qr.levels[j],w=210/l.w,h=212/l.h,colors=sky[j%3];
  const [high,edge,heat,recess,brick1,brick2,cold,shadow]=colors;
  const a=W.paperCanvas(480,302),g=W.ink(a.getContext('2d'),31+j);
  const {p,r,oval,grad,line,poly,glow,panel,pick,rand}=g;
  r(0,0,480,302,grad(0,242,high,edge,heat,cold));
  for(let i=0;i<90;i++)r(rand(480),rand(46),j%3===2?1:rand(31),1,sand+'84');
  glow(64,32,46,heat+'98');
  oval(62,30,18,18,sun);
  // 穿过厂房中间的楼梯间，楼道的窗子一格一格往下落。
  r(214,40,51,226,ink);
  for(let i=0;i<l.h;i++){
   const y=46+i*h;
   r(226,y,28,h,shadow);
   for(let k=0;k<7;k++){
    const x=225+(i%2?6-k:k)*4;
    r(x,y+k*(h/7),9,3,apricot);
    r(x,y+k*(h/7)-9,1,9,bark)
   }
   line(229,y+(i%2?h-9:-9),255,y+(i%2?-9:h-9),gold,2)
  }
  for(let side of [0,1]){
   const base=18+234*side;
   r(base-9,44,228,221,ink);r(base-7,46,224,217,recess);
   for(let i=0;i<800;i++){
    const x=base-5+rand(211),y=47+rand(212);
    r(x,y,1+rand(11),1+rand(3),pick([brick1,brick2,cold]))
   }
   for(let col=0;col<l.w;col++){
    for(let row=0;row<l.h;row++){
     const x=round(abscissa(col,l.w,side)),y=round(49+(row+.5)*h);
     const width=round(w*.85),u=x-floor(width/2),v=y-floor(h/2)+4;
     panel(u,v,width,h-8,cold,brick2,ink);
     r(u+3,v+3,width-6,h-14,grad(v,h,deep,shadow,brick1));
     r(x-1,v+1,2,h-12,ink+'8f');r(u+3,y-5,width-6,2,ink+'89');
     line(u+5,v+12,u+11,v+5,apricot+'50',2);line(u+5,v+18,u+11,v+11,apricot+'40');
     for(let k=0;k<3;k++){
      const w=4+rand(5),xx=u+3+rand(width-15),h1=5+rand(12);
      r(xx,v+h-h1-10,w,h1,pick([ink,cold,bark]))
     }
     panel(u-2,v+h-10,width+4,5,brick1,brick2,ink);
     if((col+row)%3===1){
      r(u+4,v+h-15,7,5,wall);r(u+5,v+h-20,5,5,teal);p(u+6,v+h-20,jade)
     }
    }
   }
   panel(base-11,32,232,17,brick1,apricot,deep);
   r(base-13,31,236,4,ink);r(base-10,31,231,1,apricot);
   for(let x=base-8;x<base+215;x+=10){
    r(x,37,8,6,cold);r(x,37,8,1,brick2)
   }
   r(base-11,259,232,7,ink);r(base-11,260,232,3,brick1);
   for(let y of [47,102,161,216])for(let u of [base-7,base+211]){
    r(u,y,5,45,shadow);r(u+2,y+6,1,26,brick2)
   }
  }
  r(0,265,480,37,grad(265,38,brick1,cold,deep));
  for(let i=0;i<77;i++)r(rand(470),268+rand(34),rand(19),1,pick([bark,brick1,brick2]));
  for(let x of [9,222,252,466]){
   r(x+2,260,4,22,ink);oval(x+4,260,8,10,brick);r(x+2,254,4,12,orange);r(x+3,256,2,8,sun)
  }
  for(let x=0;x<480;x+=22){
   const c=pick([gold,fire,teal,paper]);
   poly(c,x,2,x+14,2,x+7,12);r(x,2,6,1,paper)
  }
  r(0,1,480,2,ink);
  for(let j=0;j<3;j++){
   panel(158+j*55,266,47,11,ochreColor,sun,bark);
   r(162+j*55,276,4,17,deep);r(196+j*55,276,4,17,deep)
  }
  faces[j]=a;return a
 }
 const ochreColor='#bc6b42';
 function basket(g,x,y,side,count,ready,t,rope=false){
  const {r,line,poly,oval,panel,glow}=g;
  const trim=side?aqua:sand,edge=side?blue:gold,mid=side?teal:orange;
  const dark=side?pine:'#8a431a';
  if(rope){
   glow(x,y,31,edge+'77');
   oval(x,27,13,13,ink);oval(x,27,11,11,edge);oval(x,27,9,9,dark);oval(x,27,4,4,trim);
   for(let k=0;k<4;k++){
    const angle=PI*k/2+t;
    line(x+4*cos(angle),27+4*sin(angle),x+9*cos(angle),27+9*sin(angle),edge,2)
   }
   // 绳的两股在挂钩处收拢。小号食具留在筐沿上方。
   for(let d of [-1,1]){
    const u=x+d*9;
    line(u,32,u, y-29,ink,3);line(u+1,29,u+1,y-29,trim);
    line(u,y-29,x,y-18,ink,3);line(u+1,y-29,x+1,y-18,edge);
    line(x,y-18,x+d*18,y+1,ink,4);line(x+1,y-18,x+1+d*18,y+1,edge,2)
   }
   return
  }
  oval(x+1,y-18,4,4,ink);oval(x+1,y-19,2,2,paper);
  if(count){
   if(side){
    for(let i=0;i<count;i++){
     const u=x-(count-1)*3+6*i;
     line(u-1,y+2,u-3,y-11,ink,5);line(u,y+1,u-2,y-10,paper,3);
     oval(u-2,y-9,3,3,blue);oval(u-2,y-10,2,2,paper)
    }
   }else for(let i=0;i<count;i++){
    const v=y+2-i*4;poly(paper,x-11,v-3,x+11,v-3,x+7,v+4,x-7,v+4);r(x-10,v-1,20,1,teal)
   }
  }
  poly(ink,x-23,y-1,x+23,y-1,x+18,y+21,x-18,y+21);
  poly(mid,x-21,y,x+21,y,x+16,y+19,x-16,y+19);
  for(let j of [-1,1])for(let k of [7,14]){
   line(x+k*j,y,x+(k-3)*j,y+18,dark,3);line(x+k*j+1,y,x+(k-3)*j+1,y+18,trim,2)
  }
  for(let h of [6,11,16])r(x-15,y+h,31,2,edge);
  panel(x-23,y-3,47,7,mid,trim,dark);
  oval(x,y+10,9,9,ink);oval(x,y+10,7,7,trim);
  if(side){line(x-1,y+13,x+2,y+5,ink,2);oval(x-1,y+11,3,2,ink)}
  else{poly(ink,x-5,y+9,x+6,y+9,x+3,y+14,x-2,y+14);r(x-4,y+7,9,1,ink)}
  if(ready)for(let d of [-1,1])r(x+21*d,y-14,3,12,paper)
 }
 function arrow(g,x,y,i,hot){
  const {c,r,poly,line}=g;
  c.save();c.translate(round(x),round(y));c.rotate([0,PI,-PI/2,PI/2][i]);
  poly(ink,-10,3,0,-9,11,3,11,8,0,0,-10,8);
  poly(hot?sun:'#80c8c4',-8,3,0,-6,9,3,9,5,0,-1,-8,5);
  c.restore()
 }
 function board(canvas,j,state,d={}){
  const c=canvas.getContext('2d'),g=W.ink(c,133);
  const {r,line,panel,label,oval,glow,p}=g;
  const l=Qr.levels[j],frac=d.u??1,t=frac<.5?2*frac*frac:1-2*(1-frac)*(1-frac);
  const done=Qr.complete(l,state),rest=Qr.left(l,state),took=state.mask^(d.from?.mask??state.mask);
  const pos=[],block=d.block;
  c.drawImage(facade(j),0,0);
  for(let side of [0,1]){
   const [x1,y1]=where(l,d.from?.p??state.p,side),[x2,y2]=where(l,state.p,side);
   const x=round(x1*(1-t)+x2*t+(d.shake||0)),y=round(y1*(1-t)+y2*t);
   pos.push({x,y});
   basket(g,x,y,side,0,false,(y*.04+x*.035)*(side?-1:1),true);
   for(let u=0;u<l.grid.length;u++){
    const glyph=l.grid[u],[x,y]=where(l,u,side);
    const here=side?'X':'#',acol=side?aqua:sand;
    if(u===l.goal){home(g,x,y,side);continue}
    if(glyph===here){
     linen(g,x,y,210/l.w,212/l.h);
     if(block===u){
      for(let a of [-1,1]){
       r(x-22,y+a*21,45,3,sun);r(x+a*21,y-21,3,44,sun)
      }
     }
    }else if((Qr.bit[glyph]||0)&(1<<side)){
     const received=(state.mask&l.loads[u])&&(!(took&l.loads[u])||t>.67);
     if(received){
      const lit=side?'#4ab5be':'#e8964b';
      panel(x-19,y-19,39,37,lit,acol,bark);
      r(x-16,y-15,33,24,side?teal:'#e48344');r(x-15,y-16,31,5,acol);
      peep(g,x+1,y+15,u+side,t+.8,true);
      r(x-15,y+14,30,3,ink)
     }else lit(g,x,y,side)
    }else if(glyph==='#'||glyph==='X'){
     for(let h=-11;h<=11;h+=6){
      r(x+h,y+h,3,3,'#d7978685');r(x+h,y-h,3,3,'#d7978685')
     }
    }
   }
  }
  const a=pos[0],b=pos[1];
  r(a.x,14,b.x-a.x,4,ink);r(a.x,15,b.x-a.x,2,paper);
  for(let side of [0,1]){
   const {x,y}=pos[side];
   const have=l.full[side]-rest[side];
   basket(g,x,y,side,have,rest[side]===0,(y*.04+x*.035)*(side?-1:1));
   if(frac===1&&d.tip!=null){
    const i=side&&d.tip<2?1-d.tip:d.tip;
    const [dx,dy]=Qr.steps[i];
    glow(x+dx*30,y+dy*29,19,'#fff5adbf');
    arrow(g,x+dx*30,y+dy*29,i,true)
   }
   if(took&&t>.65&&t<1&&(Qr.bit[l.grid[state.p]]&(1<<side))){
    const k=(t-.65)/.35;
    for(let i=0;i<10;i++){
     const u=x+(14+k*20)*sin(i*PI/5),v=y+(12+k*23)*cos(i*PI/5);
     r(u-2,v,5,1,sun);r(u,v-2,1,5,paper)
    }
   }
   const off=side?379:61,color=side?aqua:gold;
   panel(off-42,270,123,25,deep,color,ink);
   label((side?'勺':'碗')+' '+have+'/'+l.full[side],off-9,283,15,paper);
   for(let i=0;i<l.full[side];i++){
    const x=off+32+i*12;oval(x,283,5,5,color);oval(x,283,4,4,i<have?color:ink)
   }
  }
  for(let j=0;j<3;j++){
   const x=181+j*55;
   if(done||l.mask===state.mask)dish(g,x,278,0,true);
   else{r(x-10,268,20,4,apricot);r(x-5,266,12,2,paper)}
  }
 }
 W.dumbwaiter={board,where,dish,peep,facade}
})();
