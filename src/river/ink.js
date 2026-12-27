'use strict';
// 不同年代的素描共用同一把像素尺。小图标、平面图、晚报和车票按实际坐标绘制。
(()=>{
 const W=window.QCWorld, round=Math.round;
 W.paperCanvas=(width=480,height=270)=>{
  const el=document.createElement('canvas');el.width=width;el.height=height;
  el.getContext('2d').imageSmoothingEnabled=false;return el
 };
 W.ink=(c,seed=13)=>{
  const r=(x,y,w,h,s)=>{c.fillStyle=s;c.fillRect(round(x),round(y),round(w),round(h))};
  const p=(x,y,s)=>r(x,y,1,1,s);
  function line(x,y,a,b,s,n=1){
   const num=Math.max(Math.ceil(Math.abs(a-x)),Math.ceil(Math.abs(b-y)),1);
   c.fillStyle=s;
   for(let i=0;i<=num;i++)c.fillRect(round(x+(a-x)*i/num),round(y+(b-y)*i/num),n,n)
  }
  function path(s,...xy){for(let i=0;i<xy.length-2;i+=2)line(xy[i],xy[i+1],xy[i+2],xy[i+3],s)}
  function poly(s,...xy){
   let lo=Infinity,hi=-Infinity;const n=xy.length;
   for(let i=1;i<n;i+=2){lo=Math.min(lo,xy[i]);hi=Math.max(hi,xy[i])}
   c.fillStyle=s;
   for(let y=Math.ceil(lo);y<hi;y++){
    const a=[];
    for(let i=0;i<n;i+=2){
     const j=(i+2)%n,t=xy[i+1],b=xy[j+1];
     if(y>=Math.min(t,b)&&y<Math.max(t,b))a.push(xy[i]+(y-t)*(xy[j]-xy[i])/(b-t))
    }
    a.sort((x,y)=>x-y);
    for(let i=0;i<a.length;i+=2)c.fillRect(round(a[i]),y,round(a[i+1])-round(a[i]),1)
   }
  }
  function oval(x,y,w,h,s){
   if(!h)return r(x-w,y,2*w+1,1,s);
   for(let i=-h;i<=h;i++){
    const k=round(w*Math.sqrt(1-i*i/(h*h)));
    r(x-k,y+i,2*k+1,1,s)
   }
  }
  function glow(x,y,rad,s){
   const g=c.createRadialGradient(x,y,1,x,y,rad);g.addColorStop(0,s);g.addColorStop(1,s.slice(0,7)+'00');r(x-rad,y-rad,rad*2,rad*2,g)
  }
  function panel(x,y,w,h,bg,hi,lo,edge='#25203e'){
   r(x,y,w,h,edge);r(x+1,y+1,w-2,h-2,bg);
   r(x+1,y+1,w-3,1,hi);r(x+1,y+1,1,h-3,hi);
   r(x+w-2,y+2,1,h-3,lo);r(x+2,y+h-2,w-3,1,lo)
  }
  function label(s,x,y,f,col,align='center'){
   c.font='bold '+f+'px Microsoft YaHei, sans-serif';c.textBaseline='middle';c.textAlign=align;c.fillStyle=col;
   c.fillText(s,round(x),round(y))
  }
  const rand=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
  const pick=arr=>arr[rand(arr.length)];
  function grad(y,h,...col){
   const g=c.createLinearGradient(0,y,0,y+h);
   col.forEach((v,i)=>g.addColorStop(i/(col.length-1),v));return g
  }
  function windowBox(x,y,w,h,fn){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();fn();c.restore()}
  return {c,r,p,line,path,poly,oval,glow,panel,label,rand,pick,grad,windowBox}
 }
})();
