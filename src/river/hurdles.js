// 南堤体育站 · 2023 重聚赛。每 12 米一个标记，三棒 180 米。
// 距离用跑道像素表示。跳起的脚尖和俯身后的头都要完整穿过挡板，不能只卡中心那一帧。
(()=>{
 'use strict';
 const code='UDH',course='UUDFH'+'DUFUH'+'FDUDH',count=course.length,span=336;
 const names=['小满格','鞋底朝天','跑掉一只'];
 const pairs=[['铜哨','荷包蛋'],['小纸条','红鞋盒'],['蓝袜子','橘子汽水']];
 const labels=['跨过去','低头钻','递雨靴'];
 const {min,max,abs,floor,round}=Math;
 const limit=x=>max(0,min(1,x));
 const ideal=78;
 const station=i=>span*(i+1);
 const leg=i=>min(2,floor(i/5));
 const speed=i=>[185,218,248][leg(i)];
 const goal=i=>i===count-1;
 const pickup=(i,n)=>pairs[leg(i)][n];
 const lowSide=(s,j)=>(s>>j)&1;
 const vertical=x=>x<0||x>156?0:4*66*x*(156-x)/(156*156);
 const bend=x=>min(limit(x/42),limit((156-x)/42));
 const shape=(ch,x)=>({high:ch==='U'?vertical(x):0,dip:ch==='D'?bend(x):0,reach:ch==='H'?bend(x):0});
 const match=(i,ch)=>course[i]===ch||course[i]==='F'&&(ch==='U'||ch==='D');
 // 每个动作只存一个整数。0 代表错过，其他数字记下输入键和提前量。
 const encode=(ch,n)=>!Number.isFinite(n)||n<0||n>185||typeof ch!=='string'||ch.length!==1||!code.includes(ch)?0:1+code.indexOf(ch)*186+round(n);
 const decode=v=>v?{ch:code[floor((v-1)/186)],lead:(v-1)%186}:{ch:'',lead:0};
 function hit(i,v){
  const {ch,lead}=decode(v),type=course[i],delta=lead-ideal;
  const wrong=!match(i,ch),wide=type==='F'?5:ch==='U'?22:13;
  const high=ch==='U'?min(vertical(lead-wide),vertical(lead+wide)):0;
  const dip=ch==='D'?min(bend(lead-wide),bend(lead+wide)):0;
  const ok=!wrong&&(ch==='U'?high>=(type==='F'?47:30):ch==='D'?dip>=.76:abs(delta)<=38);
  const clean=ok&&abs(delta)<=12;
  return {i,ch,lead,ok,clean,prize:type==='F'&&ok?+(ch==='D'):-1,
   why:ok?clean?'正好':'接上了':!ch?'错过了':wrong?'换个动作':delta>0?'早了一点':'晚了一点'}
 }
 function score(track){
  let total=0,ok=0,gold=0,streak=0,peak=0;
  track.forEach((v,i)=>{
   const r=hit(i,v);
   if(!r.ok){streak=0;return}
   peak=max(peak,++streak);ok++;
   if(r.clean)gold++;
   total+=(r.clean?100:60)+min(5,streak-1)*5
  });
  return {ok,gold,peak,total}
 }
 const blank=()=>({path:'',shelf:0,bits:0,best:[],trial:null,extra:null});
 const inRange=(n,m)=>Number.isInteger(n)&&n>=0&&n<=m;
 const valid=(s,k,len)=>typeof s==='string'&&s.length<=len&&[...s].every((ch,i)=>match(k+i,ch));
 const trialOK=a=>Array.isArray(a)&&a.every(n=>inRange(n,558));
 const won=d=>d.path.length===count;
 function has(d,j,n){
  return !!(d.bits&(1<<(2*j+n)))
 }
 function validate(d){
  if(!d||!valid(d.path,0,count)||!inRange(d.shelf,7)||!inRange(d.bits,63)||!trialOK(d.best)||
   d.best.length!==0&&d.best.length!==count)return false;
  if(d.trial!==null&&(!trialOK(d.trial)||d.trial.length>=count||d.extra!==null))return false;
  if(d.extra!==null&&(!d.extra||!inRange(d.extra.j,2)||!valid(d.extra.s,d.extra.j*5,4)))return false;
  const full=won(d);
  if(!full&&(d.best.length||d.trial!==null||d.extra!==null))return false;
  for(let j=0;j<3;j++){
   const pos=course.indexOf('F',j*5),n=lowSide(d.shelf,j);
   const flags=d.bits>>(2*j)&3;
   if(d.path.length<=pos){if(n||flags)return false}
   else if(!(flags&(1<<n))||!has(d,j,+(d.path[pos]==='D'))||!full&&flags===3)return false
  }
  return true
 }
 function collect(d,j,n,wear=true){
  d.bits|=1<<(2*j+n);
  if(wear)d.shelf=d.shelf&~(1<<j)|n<<j
 }
 const index=d=>d.trial!==null?d.trial.length:d.extra?d.extra.j*5+d.extra.s.length:d.path.length;
 function step(d,ch){
  const i=index(d);
  if(i>=count||d.trial!==null||!match(i,ch))return false;
  if(course[i]==='F')collect(d,leg(i),+(ch==='D'));
  if(d.extra){
   d.extra.s+=ch;
   if(d.extra.s.length===5)d.extra=null
  }else d.path+=ch;
  return true
 }
 function log(d,v){
  if(!d.trial||!inRange(v,558))return false;
  const i=index(d),r=hit(i,v);
  if(r.prize>=0)collect(d,leg(i),r.prize,false);
  d.trial.push(v);
  if(d.trial.length===count){
   const times=d.trial;
   const improved=!d.best.length||score(times).total>score(d.best).total;
   if(improved)d.best=times.slice();
   d.trial=null;
   return {times,improved}
  }
  return true
 }
 window.QCWorld.relayCourse={code,course,count,span,names,pairs,labels,ideal,station,leg,speed,goal,pickup,lowSide,
  vertical,bend,shape,match,encode,decode,hit,score,blank,won,has,validate,collect,index,step,log}
})();
