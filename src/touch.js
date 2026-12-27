// 只给游戏里可拖的物件用。浏览器处理完一次快速拨动后，可能把紧跟着的轻点当成刹车。
(()=>{
 'use strict';
 const fingers=new WeakMap();
 function start(e){
  const el=e.currentTarget;
  if(e.touches.length!==1){fingers.delete(el);return}
  // 放大镜和横竖取景框在同一个元素上切换模式，每次起手重新看方向。
  const mode=getComputedStyle(el).touchAction;
  if(mode==='auto'||mode==='manipulation'){fingers.delete(el);return}
  const touch=e.touches[0];
  fingers.set(el,{id:touch.identifier,x:touch.clientX,y:touch.clientY,mode})
 }
 function move(e){
  if(!e.cancelable||e.touches.length!==1)return;
  const held=fingers.get(e.currentTarget),finger=e.touches[0];
  if(!held||held.id!==finger.identifier)return;
  const x=Math.abs(finger.clientX-held.x),y=Math.abs(finger.clientY-held.y);
  if(Math.max(x,y)<4)return;
  if(held.mode.includes(y>=x?'pan-y':'pan-x'))return;
  e.preventDefault()
 }
 Q.dragSurface=el=>{
  // 监听器只挂在物件本身。相同节点重绘后再次接入也只有一份处理函数。
  el.addEventListener('touchstart',start,{passive:true});
  el.addEventListener('touchmove',move,{passive:false})
 }
})();
