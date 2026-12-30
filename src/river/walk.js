'use strict';
// 场景用脚下的一点占地。障碍与落点共用绘制坐标，鼠标、键盘与触屏走同一条路。
(()=>{
 const W=window.QCWorld ||= {};
 W.maps={};W.handlers={};W.moves={};
 W.classic=()=>S.river?.mode!=='story'||!!practice;
 // 离线画室可只载场景和绘制器，无需创建整套网页与存档。
 if(typeof Q!=='undefined')Q.compactReading=()=>!practice&&!S.river?.flags?.fullWeb;
 W.live=()=>!!S.river?.scene&&!S.guest&&!practice;
 W.still=()=>reduce||S.quiet;
 // 馆藏、机位、凳子各有依据。提前核过后窗，也不能替尚未换回的船靠岸。
 W.restored=()=>{
  if(S.guest||typeof practice!=='undefined'&&practice)return [true,false,false,false,false,false,false];
  const c=S.clues,receipt=S.tasks.stl?.done;
  // 取片留言要核过署名，再对原照。第 42 条只核账号，不能据它添凳子。
  const claim=c.path&&c.number&&(S.river?.flags?.checkedPrintClaim===true||
   (S.story?.parcel?.proof||c.memberSlip)==='claim-1');
  const seats=!!(receipt||c.l62||claim),rearWindow=!!(receipt||c.camera||c.l62);
  const studio=!!(c.consent&&c.catalog),record=!!Q.mayRewind?.(S);
  return [true,!!c.path,seats,rearWindow,studio,record,!!(S.ending&&record)]
 };
 W.level=()=>W.restored().lastIndexOf(true);
 W.pierEvidence=(n=6)=>W.restored().map((ok,i)=>ok&&i<=n);
 W.priorPhoto=n=>W.restored().slice(0,n).lastIndexOf(true);
 // 开场、第一次拍照和影片没有可供网页返回的落点。旧存档可以没有来路。
 W.sourcePlace=(id,state=S)=>{
  if(typeof id!=='string'||!owns(W.maps,id))return '';
  if((id==='past'||id==='ferry')&&!state.clues?.path&&!state.ending)return '';
  if(id==='quietPier')return ['xs','xh'].includes(state.ending)?id:'';
  return owns(W.streets||{},id)||['past','room','city'].includes(id)?id:''
 };
 const direction=d=>['up','down','left','right'].includes(d);
 const point=p=>Array.isArray(p)&&p.length===2&&p.every((n,i)=>Number.isFinite(n)&&n>=0&&n<=(i?270:480));
 const tag=k=>typeof k==='string'&&/^[a-zA-Z0-9_-]{0,64}$/.test(k);
 function validPath(path,id,state,web){
  if(path===undefined)return true;
  const shape=(v,keys)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).every(k=>keys.includes(k));
  const canStand=key=>W.sourcePlace(key,state)&&W.maps[key].layout;
  const standing=v=>point(v.at)&&tag(v.meet);
  const fields=['key','dir','route','entry'];
  if(web)fields.push('at','meet','spot');
  if(!shape(path,fields)||path.key!==id||!canStand(id)||!direction(path.dir)||
     web&&(!standing(path)||!tag(path.spot))||!Array.isArray(path.route)||path.route.length>Object.keys(W.maps).length)return false;
  const seen=new Set([id]);
  for(const leg of path.entry===null?path.route:[...path.route,path.entry]){
   if(!shape(leg,['key','dir','at','meet','year'])||!canStand(leg.key)||seen.has(leg.key)||
      !direction(leg.dir)||!standing(leg)||!Number.isInteger(leg.year)||leg.year<2000||leg.year>2099)return false;
   seen.add(leg.key)
  }
  return true
 }
 W.validate=(v,x)=>{
  if(!v||Array.isArray(v)||typeof v!=='object'||!['story','classic'].includes(v.mode)||
    !(v.scene===''||typeof v.scene==='string'&&owns(W.maps,v.scene))||v.scene&&x.guest||
    v.scene==='windowTape'&&!Q.mayRewind(x)||
    v.scene==='finale'&&!owns(endingNames,x.ending)||v.scene==='quietPier'&&!['xs','xh'].includes(x.ending)||
    !Number.isFinite(v.x)||!Number.isFinite(v.y)||v.x<0||v.x>480||v.y<0||v.y>270||
    typeof v.lamp!=='boolean'||!['sky','mint','lilac','rose','old'].includes(v.paper)||
    !Array.isArray(v.picks)||v.picks.length>5||v.picks.some(k=>typeof k!=='string'||!/^[a-zA-Z0-9_-]{1,50}$/.test(k))||
    !v.flags||Array.isArray(v.flags)||typeof v.flags!=='object')return false;
  if(!validPath(v.journey,v.scene,x,false))return false;
  const validVisit=page=>validPath(page.fromPlace,page.fromScene,x,true);
  if(x.lastFloor&&!validVisit(x.lastFloor)||[x.tabs,x.closed].some(tabs=>tabs?.some(t=>!t.stack.every(validVisit))))return false;
  const notes=x.tasks?.atlas?.book;
  if(Array.isArray(notes)&&notes.some(note=>!validPath(note?.fromPlace,note?.from,x,true)))return false;
  return Object.entries(v.flags).every(([k,y])=>/^[a-zA-Z0-9_-]{1,64}$/.test(k)&&
    (typeof y==='boolean'||Number.isSafeInteger(y)&&Math.abs(y)<=100000||typeof y==='string'&&/^[a-zA-Z0-9_-]{0,64}$/.test(y)));
 };
 W.ensure=()=>{
  if(!S.river)S.river={...newState().river,scene:'',mode:'classic'};
  return S.river;
 };
 W.dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const inside=([x,y],[l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b;
 // 菱形用来指路。点画里的椅面、灯罩或纸页也能触发同一个物件。
 const pier={bench:[139,164,239,202],gate:[253,134,293,178],window:[29,119,109,174],
  boat:[172,94,291,128],rail:[375,140,402,175],stools:[305,158,350,199]};
 // 老街景的画布与行走坐标均为 480 × 270。这里补齐只有点标记的物件，
 // 按左、上、右、下框住实物；动态场景仍以物件和布局自己提供的范围为先。
 const zones={
  jetty:pier,past:pier,quietPier:pier,
  room:{pc:[183,76,248,139],cat:[48,206,94,236],window:[124,35,179,96],board:[332,47,397,114],
   shelf:[22,47,84,138],drawer:[313,117,356,153],radio:[95,102,131,138],door:[405,43,454,157],lamp:[263,74,300,131]},
  rails:{rod:[8,99,107,191],trn:[148,52,440,96],float:[140,125,182,160],clock:[294,88,339,177],
   bench:[342,151,422,188],exit:[427,121,468,150]},
  yard:{paw:[110,77,169,129],glass:[40,80,89,134],box:[13,176,132,212],resident:[244,110,280,145],
   mlk:[290,80,354,136],slv:[337,148,448,198],exit:[384,72,455,140]},
  roof:{sht:[97,88,174,151],win:[251,70,357,113],sky:[146,15,285,67],rope:[28,158,122,200],
   shade:[345,145,443,205],neighbor:[250,105,291,146],exit:[403,77,467,142]},
  market:{ndl:[286,53,476,144],mrb:[112,119,176,149],wash:[5,36,112,133],sew:[13,154,105,203],
   guest:[322,151,427,206],exit:[180,81,262,137]},
  fair:{ltn:[44,73,118,142],tos:[26,161,145,209],lio:[165,84,238,146],toy:[331,65,473,149],
   sugar:[348,153,457,207],exit:[282,90,328,145]},
  studio:{wth:[18,28,126,112],deck:[108,85,229,183],speaker:[239,106,279,155],tape:[289,72,357,156],
   cbx:[381,42,454,144],exit:[438,151,478,187]},
  bank:{fly:[18,97,112,152],moon:[126,111,163,148],lamp:[180,54,245,130],jog:[254,131,315,177],
   tea:[319,65,411,171],exit:[421,126,468,156]},
  bridge:{cho:[13,137,124,189],ktf:[138,47,182,84],boat:[226,96,291,130],post:[301,133,351,182],
   wind:[376,54,442,92],exit:[425,129,475,161]},
  screen:{oac:[191,32,351,113],mth:[119,35,181,112],cnd:[340,145,449,204],screen:[14,43,105,141],
   vendor:[206,145,285,179],exit:[384,51,454,139]},
  booth:{cap:[226,73,303,136],rhs:[19,149,163,204],elp:[341,187,418,233],lkr:[14,31,112,139],
   reel:[322,52,389,134],projectionist:[303,125,321,156],window:[120,22,214,110],exit:[398,54,461,144]},
  kiosk:{ped:[11,186,104,261],bkf:[13,71,114,156],wed:[119,96,168,159],typo:[348,81,396,157],
   exit:[405,60,467,151]},
  press:{type:[15,93,104,152],set:[150,103,267,157],copies:[99,53,160,110],source:[344,50,404,151],
   master:[276,110,315,156],exit:[410,42,468,149]},
  editor:{exit:[404,43,462,142]},
  ferry:{ticket:[147,72,245,171],bench:[70,141,143,176],pilot:[306,72,402,170],bow:[416,118,472,160],
   bell:[267,80,302,125],exit:[11,93,63,166]},
  darkroom:{bath:[140,146,315,202],clip:[74,38,191,90],lamp:[232,18,269,74],tin:[14,145,101,205],
   ding:[323,103,363,147],exit:[385,39,467,134]},
  archive:{case:[13,29,98,137],paper:[13,152,105,203],tape:[105,32,185,136],exit:[350,31,419,139]},
  rink:{rsk:[192,128,275,187],music:[98,89,157,166],locker:[8,60,93,158],light:[246,30,290,79],
   coach:[336,134,373,169],exit:[393,69,459,148]},
  store:{wnd:[131,49,362,174],front:[39,33,95,123],box:[18,157,100,210],pull:[369,77,395,128],
   year:[400,49,444,117],exit:[384,203,434,238]},
  cabin:{skf:[169,20,303,132],bkp:[33,200,86,236],dad:[97,112,161,181],lamp:[9,69,55,109],
   shelf:[276,140,361,192],dial:[384,112,431,150],exit:[423,28,471,97]},
  marsh:{egr:[122,100,176,185],sign:[9,95,92,155],guest:[270,113,320,179],time:[343,57,387,101],
   boots:[271,222,319,255],exit:[418,105,470,147]},
  stadium:{rly:[100,112,176,178],mums:[188,68,317,177],box:[19,146,78,194],chrono:[347,107,397,157],
   peg:[96,226,133,255],exit:[405,100,469,142]}
 };
 W.hitBounds=(scene,layout,item)=>item.bounds||layout.zones?.[item.id]||zones[scene]?.[item.id];
 W.hitSpot=(scene,layout,items,p)=>{
  let hit=null,d=Infinity;
  for(const item of items){
   const bounds=W.hitBounds(scene,layout,item);
   const delta=W.dist(item.at,p);
   if(delta<d&&(delta<(item.hit||14)||bounds&&inside(p,bounds))){hit=item;d=delta}
  }
  return hit
 };
 const unit=3;
 W.floor=layout=>{
  const {walk,blocks=[]}=layout;
  const clear=p=>inside(p,walk)&&!blocks.some(b=>inside(p,b));
  const free=[];
  for(let j=walk[1];j<=walk[3];j+=unit)for(let i=walk[0];i<=walk[2];i+=unit)
   if(clear([i,j]))free.push([i,j]);
  function nearest(p){
   if(clear(p))return p;
   let min=Infinity,best;
   for(const q of free){
    const d=(p[0]-q[0])**2+(p[1]-q[1])**2;
    if(d<min){min=d;best=q}
   }
   return best||layout.spawn
  }
  function straight(a,b){
   const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy)));
   for(let i=1;i<=n;i++)if(!clear([a[0]+dx*i/n,a[1]+dy*i/n]))return false;
   return true
  }
  function path(a,b){
   b=nearest(b);
   if(straight(a,b))return [b];
   const nodes=new Map(free.map(p=>[p[1]*512+p[0],p]));
   const d=(p,q)=>Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1]);
   const start=free.filter(p=>d(p,a)<unit*3&&straight(a,p)).sort((p,q)=>d(p,a)-d(q,a))[0];
   if(!start)return [];
   const queue=[start],via=new Map([[start,null]]);
   let end=null;
   for(let i=0;i<queue.length;i++){
    const p=queue[i];
    if(d(p,b)<=unit*3&&straight(p,b)){end=p;break}
    const k=p[1]*512+p[0];
    for(const delta of [unit,-unit,unit*512,-unit*512]){
     const next=nodes.get(k+delta);
     if(!next||via.has(next)||!straight(p,next))continue;
     queue.push(next);via.set(next,p);
    }
   }
   if(!end)return [];
   const trail=[b];
   for(let p=end;p;p=via.get(p))if(!straight(via.get(p)||a,trail[0]))trail.unshift(p);
   return trail;
  }
  return {nearest,clear,straight,path}
 };
})();
