// 北门的两条街。画面在 480 × 270 的整数网格上绘制，角色由现场共用的引擎绘制。
(() => {
  'use strict';
  const W=window.QCWorld ||= {};
  const scenery=W.scenery ||= {};
  const noodleLayout={
    spawn:[208,224],walk:[16,169,465,250],
    blocks:[[16,169,157,178],[85,169,145,196],[174,169,269,180],[282,169,352,177],
      [351,169,416,198],[16,227,47,250],[433,238,465,250]],
    spots:{stl:[101,165],plum:[319,134],window:[243,115],sign:[135,63],chair:[384,166],exit:[448,145]},
    approach:{stl:[151,205],plum:[316,185],window:[228,187],sign:[60,188],chair:[384,226],exit:[448,184]}
  };
  const railsLayout={
    spawn:[224,220],walk:[17,168,465,249],
    blocks:[[17,168,111,194],[274,168,289,174],[305,168,320,181],[341,168,416,196],[434,168,456,174],[17,232,42,249]],
    spots:{rod:[70,162],trn:[242,77],float:[165,143],clock:[327,116],bench:[379,164],exit:[446,136]},
    approach:{rod:[70,202],trn:[242,176],float:[153,178],clock:[312,189],bench:[379,202],exit:[446,181]}
  };
  const {sin,cos,round,floor,abs,min,max,sqrt,PI}=Math;
  const D='#221d40',M='#534060',paper='#ffedb9',gold='#ffc576';
  const light={
    dusk:{
      sky:['#3b4698','#9471c8','#ee86b4','#ffbc83','#ffe2a3'],
      bank:['#db8da1','#a36a96','#75578a','#493d74','#382e63'],
      cloud:['#ffd0a1','#ee99b0','#bc73b1','#9564a5'],
      water:['#feab8c','#bc7fa2','#7467a5','#434b8d'],
      flash:['#fff5b2','#ffc787','#ce93c1','#8983ce'],
      leaf:['#212047','#33315b','#484b68','#816078','#dd9577'],
      tiles:['#c5817e','#9d5d76','#764d71','#4d3d65','#362d54'],
      highlight:'#ffb77e',mask:'#4820520b'
    },
    night:{
      sky:['#111a45','#25337b','#554d98','#975d99','#f39894'],
      bank:['#965890','#714c88','#514177','#353568','#232355'],
      cloud:['#e395a2','#9161a1','#554787','#363371'],
      water:['#96678d','#5a518e','#354078','#232850'],
      flash:['#fff2c8','#e9bcbf','#ada3e0','#736eb3'],
      leaf:['#161838','#24254c','#2f345c','#554876','#896186'],
      tiles:['#7c577d','#564675','#403761','#2a274d','#181834'],
      highlight:'#e49988',mask:'#17174c40'
    },
    morning:{
      sky:['#498bc5','#6dc5d7','#a9e3e1','#ffebbb','#fff6d5'],
      bank:['#aeccbe','#7eb2b6','#5d8d9f','#466489','#34486b'],
      cloud:['#fffbe4','#f5f4da','#d5e8df','#a1c9db'],
      water:['#e6ebb9','#88c8c8','#4b93b0','#3c6391'],
      flash:['#fffbd8','#ffdf99','#c3e6e1','#91cad8'],
      leaf:['#1a3853','#294d64','#356f72','#68a274','#c0d879'],
      tiles:['#efc89c','#c99184','#997b8f','#705b83','#504677'],
      highlight:'#ffe0a3',mask:'#ffc07809'
    }
  };
  function canvas(w=480,h=270){
    const c=document.createElement('canvas');c.width=w;c.height=h;
    return c.getContext('2d');
  }
  function pen(c,seed=308){
    const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    const int=(lo,hi)=>lo+floor(rand()*(hi-lo+1)),pick=arr=>arr[int(0,arr.length-1)];
    const r=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(round(x),round(y),round(w),round(h))};
    const p=(x,y,color)=>r(x,y,1,1,color);
    function line(x,y,X,Y,color,w=1){
      const n=max(1,round(max(abs(x-X),abs(y-Y))));
      for(let i=0;i<=n;i++)r(x+(X-x)*i/n,y+(Y-y)*i/n,w,w,color);
    }
    function path(color,...xy){
      for(let i=2;i<xy.length;i+=2)line(xy[i-2],xy[i-1],xy[i],xy[i+1],color);
    }
    function oval(x,y,w,h,color){
      for(let i=-h;i<=h;i++){
        const dx=round(w*sqrt(1-i*i/((h+.15)**2)));
        r(x-dx,y+i,dx*2+1,1,color);
      }
    }
    function poly(color,...xy){
      const ys=xy.filter((_,i)=>i%2);
      for(let y=Math.ceil(min(...ys));y<max(...ys);y++){
        const cross=[];
        for(let i=0;i<xy.length;i+=2){
          const j=(i+2)%xy.length;
          if((xy[i+1]>y)!==(xy[j+1]>y))cross.push(round(xy[i]+(xy[j]-xy[i])*(y-xy[i+1])/(xy[j+1]-xy[i+1])));
        }
        cross.sort((a,b)=>a-b);
        for(let i=1;i<cross.length;i+=2)r(cross[i-1],y,cross[i]-cross[i-1]+1,1,color);
      }
    }
    function band(x,y,w,h,...colors){
      const grad=c.createLinearGradient(x,y,x,y+h);
      colors.forEach((col,i)=>grad.addColorStop(i/(colors.length-1),col));
      r(x,y,w,h,grad);
    }
    function glow(x,y,rad,color){
      const g=c.createRadialGradient(x,y,0,x,y,rad);
      g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
      r(x-rad,y-rad,rad*2,rad*2,g);
    }
    function wire(x,y,u,v,bend,color=D){
      for(let i=x;i<=u;i++){
        const f=(i-x)/(u-x);
        p(i,y+f*(v-y)+bend*4*f*(1-f),color);
      }
    }
    function plaque(x,y,w,h,inside,top,bottom){
      r(x,y,w,h,D);r(x+1,y+1,w-2,h-2,inside);
      r(x+1,y+1,w-2,1,top);r(x+1,y+h-2,w-2,1,bottom);
    }
    return {c,r,p,line,path,oval,poly,band,glow,wire,plaque,rand,int,pick};
  }

  // 木匾与纸牌共用的点阵字，牌匾缺口另外勾边，不会被系统字体挤到右侧。
  const type={
    芦:[
      '...#.....#...','...#.....#...','#############','...#.....#...',
      '......#......','.......#.....','..##########.','..#........#.',
      '..#........#.','..##########.','..#..........','.#...........','#............'
    ],
    花:[
      '...#.....#...','#############','...#.....#...','.............',
      '....#..#.....','...#...#...#.','..#....#..#..','.##....#.#...',
      '#.#....##....','..#....#.....','..#....#....#','..#....#....#','..#.....####.'
    ],
    面:[
      '#############','......#......','.....#.......','.###########.',
      '.#..#...#..#.','.#..#...#..#.','.#..#####..#.','.#..#...#..#.',
      '.#..#####..#.','.#..#...#..#.','.#..#...#..#.','.###########.','.#.........#.'
    ],
    馆:[
      '..#.....#....','..#......#...','..###.#######','.#..#.#.....#',
      '#..#...####..','..#....#..#..','..#....####..','..#....#.....',
      '..#....#####.','..#.#..#...#.','..##...#...#.','..#....#####.','.......#...#.'
    ],
    酸:[
      '######...#...','..#.#...#..#.','.#####.######','.#.#.#..#.#..',
      '.#.#.#.#...##','.#.#.##..#...','.#.#.#..####.','.##..#.#...#.',
      '.#...##.#.#..','.#####...#...','.#...#..#.#..','.#####.#...##','.#...##......'
    ],
    梅:[
      '..#....#.....','..#....######','..#...#......','#####..#####.',
      '..#....#.#.#.','.###...#..##.','.##.#.#######','#.#....##..#.',
      '..#...#..#.#.','..#...#....#.','..#...#######','..#........#.','..#......##..'
    ],
    汤:[
      '.#...#######.','..#.......#..','.........#...','#.......#....',
      '.#.....#.....','......#######','.......#.#..#','..#...#..#..#',
      '..#..#..#...#','.#..#...#...#','.#.....#....#','#.....#.....#','....##....##.'
    ],
    芳:['..#...#..','#########','..#...#..','....#....','#########','...#.....','...#####.','..#....#.','.#...##..'],
    乙:['.######..','.....#...','....#....','...#.....','..#......','.#.......','#.......#','#.......#','.#######.'],
    冰:['.....#...','.#...#..#','..#..#.#.','...###...','....###..','..#..#.#.','.#.#.#..#','#.#..#...','....##...'],
    鱼:['..#......','.######..','#....#...','.#######.','.#..#..#.','.#######.','.#..#..#.','.#######.','.........','#########'],
    3:['####.','....#','....#','.###.','....#','....#','####.'],
    8:['.###.','#...#','#...#','.###.','#...#','#...#','.###.'],
    1:['..#..','.##..','..#..','..#..','..#..','..#..','.###.']
  };
  function write(a,text,x,y,space,color){
    for(const ch of text){
      type[ch].forEach((row,j)=>{
        for(let i=0;i<row.length;i++)if(row[i]==='#')a.p(x+i,y+j,color);
      });
      x+=space;
    }
  }

  // 两个机位都能看见的山脊和江水。后窗看见沿江楼房，芦桥下是窑边林带。
  function air(a,s,x,y,limit,rad){
    const {r,p,oval,band,glow,int,pick}=a,{sky,cloud}=s.l;
    band(0,0,480,limit,...sky);
    if(!s.morning)for(let i=0;i<(s.night?127:39);i++){
      const u=int(0,479),v=int(0,limit*.6);
      p(u,v,pick(['#d1d4ff','#ffdfca','#ffc3db','#a18bdf']));
      if(i%18===0){r(u-1,v,3,1,paper);r(u,v-1,1,3,paper);}
    }
    for(const [u,v,w,h] of [[35,34,74,22],[447,38,81,21],[99,48,54,10],[285,26,47,7],[327,32,24,5]]){
      const lumps=[];
      for(let i=0;i<25;i++){
        const dz=int(-w,w),q=1-abs(dz)/w;
        const top=int(2,6)+round(h*q*.63);
        lumps.push([u+dz,v-top*.5,int(4,11)+round(q*w*.11),max(2,round(top*.68))]);
      }
      for(let j=0;j<4;j++)for(const [cx,cy,rx,ry] of lumps){
        if(j===3&&h<12)continue;
        oval(cx,cy-j,rx-j,ry,cloud[j]);
      }
      for(let j=0;j<19;j++)r(u+int(-w,w),v+int(-1,5),int(2,21),1,pick([cloud[1],cloud[0]+'80',cloud[2]+'57']));
    }
    glow(x,y,54,s.night?'#c69ffc68':'#ffde7fb8');glow(x,y,25,'#ffefb764');
    oval(x,y,rad,rad,'#fffad5');
    if(s.night){
      oval(x-4,y-3,rad-1,rad-1,'#61519c');
      r(x+rad+3,y-9,5,1,paper);r(x+rad+5,y-11,1,5,paper);
    }
    for(let i=0;i<38;i++){
      r(int(1,479),int(18,limit-2),int(3,27),1,pick([cloud[1]+'59',cloud[0]+'58']));
    }
  }

  function shrub(a,s,x,y,w,h,flower=0){
    const {r,p,oval,rand,int,pick}=a,colors=s.l.leaf;
    oval(x,y,round(w*.84),round(h*.83),colors[1]);
    for(let j=0;j<round(w*h*.36);j++){
      const q=sqrt(rand()),angle=rand()*2*PI;
      const dx=cos(angle)*q,dy=sin(angle)*q,u=round(x+dx*w),v=round(y+dy*h);
      const z=max(0,min(4,floor(1.12-dy*1.95+rand()*1.62)));
      const col=colors[z],d=int(2,5);
      r(u,v,d,2,col);r(u+1,v-1,d-1,1,col);
      if(rand()>.72)p(u+5,v+1,col);
      if(flower&&j%11===0){
        const c=flower===1?pick(['#ffca68','#f79740','#fce08a']):pick(['#e37678','#fc987e','#eb93ba','#fff6b7']);
        r(u+1,v-1,2,2,c);p(u+2,v-1,paper);p(u-1,v,c);
      }
    }
  }
  function planter(a,s,x,y,w){
    const {r,poly,line}=a;
    poly(D,x-w,y-13,x+w,y-13,x+w-3,y,x-w+3,y);
    poly('#a75659',x-w+2,y-11,x+w-2,y-11,x+w-4,y-2,x-w+4,y-2);
    r(x-w,y-13,w*2+1,3,D);r(x-w+1,y-13,w*2-1,2,'#ed875e');
    r(x-w+4,y-10,2,6,'#de7558');
    for(let i=-2;i<=2;i++)line(x,y-13,x+i*4,y-24+abs(i*2),s.l.leaf[1],2);
    shrub(a,s,x,y-22,w,8,2);
  }
  function ripple(a,s,t,x,y,w,h,n){
    const {r,int,pick}=a;
    for(let i=0;i<n;i++){
      const v=int(y,y+h),u=int(x,x+w),k=sin(t*1.9+i*2.32+v*.2);
      const c=pick(s.l.flash),len=int(1,9);
      if(k>-.45)r(u+k*3,v,len+2*k,1,c+(i%5?'a8':'f0'));
    }
  }
  function marketDistance(a,s){
    const {r,p,line,wire,band,glow,int,pick}=a;
    const {bank,water,flash}=s.l;
    air(a,s,235,s.closed?102:81,123,11);
    for(let j=0;j<3;j++)for(let x=0;x<480;x++){
      const y=round(93+j*6+sin(x*.07)*3+cos(x*.042+j)*2)+int(0,1);
      r(x,y,1,121-y,bank[j]);
    }
    for(let x=0;x<480;x+=int(7,12)){
      const y=int(90,107),w=int(9,14);
      r(x,y,w,116-y,pick([bank[2],bank[3]]));r(x+w-3,y,3,116-y,bank[1]);r(x,y,w,1,flash[1]);
      for(let i=0;i<3;i++)for(let j=y+3;j<115;j+=4)r(x+1+i*3,j,2,1,pick([bank[1],bank[2],bank[4],paper,gold]));
    }
    r(0,114,480,3,bank[4]);r(0,115,480,1,gold);
    band(0,117,480,48,...water);
    for(let j=0;j<67;j++)r(int(176,282),int(117,144),int(1,9),1,pick(flash)+'ab');
    glow(235,105,32,'#ffe37061');
    // 两边楼房的屋顶水箱、晾衣架与天线。
    for(const [x,y,w] of [[13,9,65],[91,18,35],[143,25,37],[179,36,21],[273,21,24],[294,9,47],[344,32,35]]){
      const c=bank[3];
      r(x,y,w,82-y,c);r(x+w-7,y,7,82-y,bank[2]);r(x-2,y,w+4,2,bank[4]);r(x-2,y,w+4,1,s.l.highlight);
      r(x+4,y-4,9,4,c);line(x+8,y-4,x+8,y-12,c);r(x+5,y-11,7,1,c);p(x+8,y-13,gold);
      for(let i=x+3;i<x+w-9;i+=7)for(let j=y+5;j<55;j+=8){
        r(i,j,5,5,bank[4]);r(i+1,j+1,3,3,pick([bank[2],bank[0],gold,paper]));p(i+2,j+2,c);
      }
    }
    wire(0,-29,307,6,39);wire(0,-20,307,13,38);
    wire(180,-6,440,21,40);wire(180,-13,440,19,39);
    r(301,1,4,50,D);r(292,7,23,2,D);r(292,12,23,2,D);
    for(let i=294;i<314;i+=5)r(i,3,2,5,D);
  }

  function paving(a,s){
    const {r,p,band,poly,line,oval,int,pick}=a;
    const {tiles,highlight}=s.l;
    band(0,163,480,107,...tiles);
    // 小方砖铺成半砖错缝。两道雨水沿着雨棚外缘汇到街心。
    const ys=[163,169,177,187,199,213,230,251,273];
    for(let j=0;j<ys.length-1;j++){
      const y=ys[j],v=ys[j+1],size=23+j*4;
      for(let i=-12;i<=12;i++){
        const u=228+(i+(j%2)*.5)*size,x=228+(i+(j%2)*.5)*(size+4);
        const col=pick(['#e8976c13','#ed8e6226','#3322500e','#24183b1c','#3b254325']);
        poly(col,u,y,u+size,y,x+size+4,v,x,v);
        line(u,y,x,v,D+'89');line(u+1,y+1,x+1,v-1,highlight+'42');
        if(i%3===1)r(u+2,y+2,size-5,1,highlight+'38');
      }
      r(0,y,480,1,D+'88');r(0,y+1,480,1,highlight+'59');
    }
    poly('#32204777',0,163,157,163,110,211,0,218);
    poly('#34225066',174,166,257,166,263,187,151,193);
    poly('#30224881',295,166,418,164,480,204,333,204);
    poly('#ffe99d28',184,166,265,166,332,270,108,270);
    poly('#44254c7a',413,176,427,176,480,206,480,222);
    for(let i=0;i<368;i++){
      const x=int(0,478),y=int(166,268);
      r(x,y,int(1,8),1,pick([highlight+'57','#843b534d','#37234b50','#ffdf9670']));
    }
    for(const [x,y,w] of [[56,206,28],[135,237,36],[263,203,14],[267,254,27],[374,212,23],[431,229,25]]){
      oval(x,y,w,4,'#4f386541');
      for(let j=0;j<26;j++){
        const dx=int(-w,w),dy=round(int(-4,4)*(1-.4*abs(dx)/w));
        r(x+dx,y+dy,int(1,10),1,pick([highlight+'88','#ffba6088','#fca17e99','#e9837499']));
      }
    }
    for(let i=0;i<50;i++){
      const x=int(30,460),y=int(177,267);
      if(x>320){p(x,y,gold);p(x+1,y-1,'#e99254');}
    }
    // 下水道篦子的暗面与反光。
    r(290,235,36,12,D);r(291,236,34,10,tiles[2]);r(290,247,36,1,highlight);
    for(let i=0;i<8;i++)r(293+i*4,237,2,8,D);
    r(291,241,34,1,tiles[2]);
  }

  function lamp(a,x,y,from){
    const {r,p,oval,glow}=a;
    r(x-1,from,2,y-from,D);r(x-5,y-2,11,5,D);
    oval(x,y+9,10,11,D);oval(x,y+9,9,10,'#bc3651');
    oval(x-1,y+8,7,10,'#f54c3f');oval(x-3,y+7,3,8,'#ff9a4e');
    for(let i=0;i<4;i++){
      const w=i===0||i===3?7:9;
      r(x-w,y+3+i*4,w*2+1,1,'#a83245');
    }
    r(x-5,y+19,11,3,D);r(x-3,y+19,7,1,gold);r(x-1,y+22,3,5,'#ea6042');
    r(x,y+22,1,7,gold);p(x-2,y+26,'#ff8742');
    glow(x,y+10,23,'#ff8c4766');
  }

  function bowl(a,x,y,k=0){
    const {r,line,oval,poly,p}=a;
    poly(D,x-11,y,x+11,y,x+5,y+9,x-6,y+9);
    poly('#ede1b1',x-9,y+1,x+9,y+1,x+4,y+8,x-5,y+8);
    r(x-8,y+3,17,2,'#606da1');r(x-5,y+8,11,2,D);r(x-4,y+8,9,1,'#cb9f8c');
    oval(x,y,11,3,D);oval(x,y,10,2,paper);oval(x,y,8,1,'#d48a47');
    for(let i=-3;i<4;i++){
      p(x+i*2,y+(i%2),i%2?'#668352':'#ffea7b');
    }
    if(k){
      line(x+3,y,x+8,y-11,D);line(x+4,y,x+12,y-10,'#824237');
    }
  }
  function flask(a,x,y,color){
    const {r,plaque}=a;
    plaque(x+4,y-6,11,15,'#e29977',paper,M);
    r(x+5,y-4,8,11,'#694159');
    plaque(x-3,y-9,13,21,color,gold,M);
    r(x-1,y-6,2,12,'#fff5ad79');r(x-2,y+8,11,2,M);r(x,y-14,7,5,D);
    r(x+1,y-14,5,4,'#c49372');r(x-1,y-10,9,3,paper);
    r(x+3,y,3,2,paper);r(x+4,y-1,1,4,paper);
  }
  function eave(a,x,y,w,h){
    const {r,p,line,poly,int,pick}=a;
    poly(D,x+9,y,x+w-12,y,x+w,y+h,x+w,y+h+6,x,y+h+6,x,y+h);
    poly('#5d4d78',x+10,y+2,x+w-13,y+2,x+w-1,y+h,x+1,y+h);
    for(let u=x+11;u<x+w-12;u+=6){
      const v=round(u+((u-x)/w-.5)*23);
      line(u,y+1,v,y+h,D,2);line(u+2,y+1,v+2,y+h,'#97748a');
      r(v,y+h,6,4,D);r(v+1,y+h,4,3,pick(['#745876','#54456a','#655475']));
      r(v+1,y+h,4,1,'#b7838b');p(v+2,y+h+2,'#bb7f7b');
      if(int(0,3)===0)r(v+1,y+h-4,4,1,'#423759');
    }
    r(x+6,y-2,w-14,4,D);r(x+7,y-2,w-16,1,'#e69f85');
    r(x+1,y+h+5,w-2,3,D);r(x+1,y+h+5,w-2,1,'#a15d6a');
  }

  function noodleSign(a,s){
    const {r,p,line,poly,glow}=a;
    // 右上是实缺口，露出后面的深色墙板及刮花的斜断面。
    poly(D,17,49,133,49,151,66,151,84,17,84);
    poly('#db794f',19,51,132,51,149,67,149,81,19,81);
    poly('#932f43',21,53,131,53,147,68,147,79,21,79);
    r(21,53,110,1,gold);r(22,77,124,1,'#c55342');r(21,78,124,1,'#5e2c49');
    line(132,51,148,67,paper,2);line(133,51,148,66,'#c17146');
    r(132,52,4,2,gold);p(141,61,'#be754a');r(137,55,4,1,'#ffbd74');
    for(const x of [25,142]){
      r(x,71,2,2,'#422543');p(x,71,'#d89750');
    }
    write(a,'芦花面馆',33,60,27,'#6b263e');
    write(a,'芦花面馆',33,59,27,'#fff1b7');
    r(67,59,3,3,'#932f43');r(70,59,2,2,'#cf5b45');p(71,61,'#ef975f');
    if(s.sign)glow(139,60,19,'#ffb45377');
  }

  function restaurant(a,s){
    const {r,p,line,oval,poly,band,glow,plaque,int,pick}=a;
    // 砖瓦店面与褪色木百叶。
    r(0,43,158,131,D);band(0,47,155,122,'#50334e','#9f5057','#7b3b50');
    for(let x=0;x<156;x+=7){
      r(x,52,2,114,'#512942');r(x+2,52,1,114,'#ac5b5e');
    }
    for(let x of [4,23,138,152]){
      plaque(x,53,6,119,'#71364d','#f39769',M);r(x+4,60,1,95,'#ce735d');
      r(x-1,161,8,10,D);r(x,162,6,3,M);
    }
    r(0,169,160,6,D);r(0,169,159,1,s.l.highlight);r(0,171,155,2,'#6b4b66');
    eave(a,-14,28,181,18);
    noodleSign(a,s);
    plaque(28,82,112,64,'#f08755','#bc4351','#98485a');
    band(30,84,108,53,'#a14049','#ee864c','#ffd176','#ffac50');
    r(31,108,106,2,'#c36047');r(31,116,106,1,'#da6f44');
    for(let x of [35,68,101,132])r(x,91,1,31,'#c76751');
    // 厨房搁板、汤锅、笊篱、油壶和借据。
    for(let i=0;i<5;i++){
      const x=37+i*6,h=int(5,11);
      r(x,117-h,4,h,pick([M,'#ad3547','#7c383d','#7a594d']));
      r(x+1,115-h,2,3,M);r(x,115-h,4,1,paper);r(x+1,113,2,3,'#ffd68b');
    }
    r(33,117,35,3,'#793948');r(33,117,34,1,paper);
    for(let i=0;i<3;i++){
      const x=78+i*9;
      r(x,100,1,10,D);oval(x,112,3,4,M);oval(x,112,2,3,'#f8b572');p(x,114,D);
    }
    plaque(105,108,22,18,'#ea9466',gold,'#984455');
    r(107,110,18,13,paper);r(110,112,11,2,'#cb544a');r(110,117,13,1,'#9b544c');r(110,119,8,1,'#9b544c');
    if(s.people&&!s.closed)W.actor?.(a.c,89,132,{look:'vendor',dir:'down',phase:s.phase});
    r(29,128,113,42,D);r(30,131,111,33,'#723548');
    for(let x=32;x<139;x+=8){
      r(x,132,6,32,'#884254');r(x,132,1,31,'#b35a56');
      r(x+2,int(135,153),1,9,'#63374c');
    }
    r(29,132,110,5,'#28193580');r(30,161,110,2,'#b56052');
    r(24,129,122,5,D);r(25,129,120,2,'#ffae64');
    plaque(34,121,22,9,'#978490',paper,'#583f5b');
    oval(45,121,12,2,D);oval(45,121,10,1,'#efaf58');
    r(36,123,3,5,'#ffdca0');r(53,123,7,2,D);r(31,123,4,2,D);
    bowl(a,73,120,1);
    for(let i=0;i<3;i++){
      const y=121+i*3;
      r(87,y,15,3,D);r(88,y,13,2,paper);r(89,y+1,11,1,'#6e7fb1');
    }
    r(104,126,23,4,paper);r(106,127,12,1,M);r(119,127,4,2,s.returned?'#e04446':'#ba845b');
    const oil=s.returned?131:117;
    plaque(oil-5,117,11,11,'#ab5540',gold,'#773e4a');
    r(oil-3,114,7,4,D);r(oil-2,114,5,2,'#e7c28e');r(oil-3,119,2,6,'#fda14d');
    line(oil+4,120,oil+8,116,D,2);
    // 门帘与檐口两盏灯。
    for(let i=0;i<6;i++){
      const x=27+i*19,len=i%2===0?18:16;
      r(x,83,19,len+1,D);r(x+1,83,17,len,i%2?'#ae3949':'#b83240');
      r(x+2,84,2,len-1,'#e0544b');r(x+13,85,3,len-2,'#8c2b41');r(x+1,82+len,17,1,'#ff9e62');
      if(i===2||i===3){
        poly('#ffce83',x+5,92,x+14,92,x+11,96,x+7,96);
        r(x+7,90,1,1,paper);r(x+9,88,1,3,paper);r(x+11,89,1,2,paper);
      }
    }
    if(s.closed){
      band(29,83,111,27,'#42314e','#705370','#956575');
      for(let y=84;y<108;y+=3){
        r(29,y,110,1,'#392c4a');r(30,y+1,108,1,'#b37b7a');
      }
      r(28,108,112,4,D);r(29,108,110,1,'#be827c');
      r(77,109,14,5,D);r(79,110,10,2,'#92607a');
      if(s.people)W.actor?.(a.c,68,176,{look:'vendor',dir:'right',phase:s.phase});
    }
    lamp(a,13,83,54);lamp(a,150,79,54);
    glow(78,124,36,'#ffa14643');
    plaque(7,119,14,31,'#ffd193',paper,gold);
    for(let j=0;j<5;j++){
      const y=123+j*5;
      r(9,y,5,1,'#6f3848');r(9,y+2,4,1,'#a6544d');r(16,y,3,2,'#be3c46');
    }
    planter(a,s,22,178,12);
    if(s.returned){
      // 归还回单后门边添了张小桌，吃完只留下蓝边碗和筷子。
      for(const x of [52,74])r(x,162,3,14,D);
      plaque(45,158,38,7,'#ba6550',gold,'#68324c');
      if(!s.ate)bowl(a,63,149,1);
      else{
        oval(63,156,10,3,D);oval(63,156,9,2,'#8ca6c3');oval(63,156,7,1,paper);
        line(55,152,72,157,D);line(55,150,72,155,'#e19255');
      }
    }
  }

  function stack(a,x,base,n,white){
    const {r,p,poly,oval,line}=a;
    const w=white&&n>1?13:9,top=base-16-(n-1)*5;
    oval(x,base,w+3,2,'#281837a0');
    for(let d of [-1,1]){
      const foot=x+d*(w-2);
      line(x+d*(w-4)-2,top+3,foot-2,base-3,D,4);
      line(x+d*(w-4)-1,top+3,foot-1,base-3,'#c03743',2);
      r(foot-2,base-2,5,2,D);
      if(white)r(foot-1,base-8,3,4,'#fff6c6');
    }
    r(x-w+2,base-5,w*2-3,2,D);r(x-w+3,base-5,w*2-5,1,'#d93a43');
    poly(D,x-w,top,x-w+4,top-4,x+w-3,top-4,x+w,top+1);
    poly('#fc674b',x-w+1,top,x-w+4,top-3,x+w-4,top-3,x+w-1,top+1);
    r(x-3,top-2,6,1,'#ab3044');
    for(let i=0;i<n;i++){
      const y=top+i*5;
      r(x-w,y,w*2+1,5,D);r(x-w+1,y+1,w*2-1,3,'#c02c41');
      r(x-w+1,y+1,w*2-1,1,'#ffaf73');
      r(x-w+2,y+2,w*2-7,2,'#ed493e');r(x-w+3,y+2,2,1,'#ff8863');
      if(white)r(x+w-4,y+2,2,2,paper);
    }
    if(!white){
      r(x-6,base-11,13,13,D);r(x-5,base-10,11,11,'#ffd476');write(a,'芳',x-4,base-9,0,'#92353e');
    }
  }
  function seats(a,s){
    const {r,p,oval,line}=a;
    if(s.returned){
      stack(a,116,190,6,true);stack(a,91,194,1,true);stack(a,141,194,1,true);
    }else if(s.after){
      stack(a,116,194,8,true);
    }else{
      // 湿地上的脚印和借凳前留下的白漆，不能在空地上数出完整八层。
      oval(115,184,28,6,'#5c396479');
      for(const x of [97,119,133])for(const y of [179,189]){
        r(x,y,6,2,'#4b304d');r(x+1,y+1,3,1,'#ffdd98');
      }
      line(93,186,137,182,'#ef946c');r(107,187,19,1,'#eca774');p(116,181,paper);
    }
    for(const x of [361,384,407])stack(a,x,x===384?196:192,2,false);
  }

  function rearWindow(a,s){
    const {r,p,line,poly,plaque,glow}=a;
    // 短挡雨板比两侧的檐浅，整架乙机正好塞进窗洞。
    for(const x of [163,274]){
      r(x,53,8,115,D);r(x+2,55,4,110,'#6d3d52');r(x+2,57,1,106,'#c87962');
      r(x-2,158,12,11,D);r(x-1,159,10,3,'#815265');
    }
    r(166,56,113,5,D);r(167,56,111,1,gold);
    poly(D,175,58,268,58,275,69,169,69);
    for(let i=0;i<13;i++){
      const x=175+i*7,u=171+i*8;
      poly(i%2?'#4d5686':'#384476',x,59,x+6,59,u+7,68,u,68);
      line(x,59,u,67,'#8581a2');
    }
    r(168,68,108,4,D);r(169,68,106,1,'#ea9773');
    for(const x of [178,263]){
      line(x,70,x+(x<220?-11:11),86,D,3);line(x,71,x+(x<220?-11:11),87,'#8e5360');
    }
    for(const x of [193,256]){r(x,72,4,64,D);r(x+1,72,1,64,'#985664');}
    r(170,85,104,2,D);r(170,87,104,1,'#d4937c');
    r(171,88,21,44,'#95a6d033');r(259,88,15,44,'#555e8660');
    line(174,111,190,93,'#ffe6ae7c');line(174,117,190,99,'#ffe6ae63');
    plaque(169,136,107,31,'#6d4256','#fcaf70','#382d51');
    for(let x=173;x<275;x+=8){
      r(x,138,2,25,'#583450');r(x+2,142,1,21,'#a66060');
    }
    r(164,132,118,6,D);r(165,132,116,1,'#ffcc83');r(166,133,114,2,'#bc6e60');
    plaque(175,142,23,16,'#f3b672',paper,'#a56555');write(a,'芳',182,146,0,M);
    // 大眼罩、朝东的镜头、提把和白纸机位签。
    for(const [x,y] of [[204,176],[231,174],[251,177]]){
      line(228,121,x,y-3,D,3);line(229,126,x+1,y-3,'#806483');r(x-1,y-2,6,3,D);
    }
    r(223,122,11,7,D);r(224,126,10,1,'#b28a93');line(228,125,205,139,D,2);
    r(210,103,32,21,D);r(212,105,28,11,'#47426b');r(212,105,26,2,'#a3859f');
    r(216,99,16,3,D);r(216,100,2,4,D);r(230,100,2,4,D);
    r(205,105,8,7,D);r(203,104,4,9,'#171631');r(204,105,2,2,'#946383');
    r(241,106,7,13,D);r(242,107,2,11,'#645075');r(247,104,4,17,'#171631');r(249,105,1,13,'#544a75');
    r(219,110,14,13,'#fff2bc');write(a,'乙',221,112,0,D);
    r(213,113,4,3,'#f85651');p(214,113,paper);r(236,110,3,2,'#d4a490');
    if(s.window){
      plaque(253,117,13,15,'#f7daa1',paper,'#e1907e');r(255,119,9,8,'#674579');
      poly('#fc9977',255,126,259,122,263,125,263,127,255,127);
      glow(215,114,7,'#ff564582');
    }
  }

  function plumBooth(a,s){
    const {r,p,line,oval,poly,band,plaque,glow,int,pick}=a;
    r(284,51,109,119,D);r(286,58,104,108,s.newShop?'#d4b274':'#487075');
    for(let x=285;x<391;x+=7){
      r(x,63,2,102,s.newShop?'#915655':'#27435b');r(x+2,65,1,97,s.newShop?'#f3d59a':'#65928b');
    }
    eave(a,274,34,126,16);
    plaque(292,57,85,25,'#24455d','#ffcb81','#784a58');
    r(295,60,79,19,s.newShop?'#9e3748':'#34666e');r(296,61,77,1,'#72988a');
    write(a,'酸梅汤',305,64,23,'#ffedb7');
    for(let x of [297,371]){r(x,69,2,2,gold);p(x,69,paper);}
    plaque(292,83,82,49,'#fcae67',paper,'#a56a66');
    band(294,86,78,43,'#a4554e','#e78943','#ffdf84');
    r(294,87,78,5,'#714052');r(307,88,52,2,paper);
    for(let x of [303,322,341,360])r(x,92,1,35,'#cb6750');
    r(298,93,12,18,'#9b4847');r(299,94,10,16,'#fce0a0');
    for(let y of [96,99,102,105])r(301,y,6,1,'#a14a4b');
    for(let i=0;i<6;i++){
      const x=317+i*9;
      r(x,92,1,5,D);r(x,96,6,7,D);r(x+1,97,4,5,i%3===0?'#a9d2bd':paper);
      r(x+4,97,3,3,D);r(x+5,98,1,1,paper);
    }
    r(314,107,50,2,'#a75443');r(314,107,50,1,paper);
    if(s.people)W.actor?.(a.c,336,132,{look:'aunt',dir:'down',phase:s.phase});
    // 汤坛，竹柄冰锤，凉水桶。
    oval(315,119,13,13,D);oval(315,119,11,12,'#653954');
    oval(311,117,4,8,'#a64d55');r(306,106,18,4,D);r(307,106,16,2,gold);
    r(309,104,12,2,'#ae5e4a');r(313,101,4,3,D);
    poly('#ffa954',309,119,315,113,321,119,315,125);r(314,117,3,4,'#ac2f45');
    plaque(340,116,27,16,'#3f7f95','#bdedf1','#29395a');
    r(342,118,4,11,'#8ed4d0');r(342,125,23,2,'#2c506d');
    for(let i=0;i<6;i++){
      const x=341+i*4,y=int(111,115);
      r(x,y,5,5,pick(['#bffff0','#c6eaf4','#8abbea']));r(x,y,4,1,'#fffcd0');
    }
    line(358,117,368,102,D,2);line(359,117,368,103,'#d99259');
    r(285,130,106,40,D);r(288,132,100,34,'#30566b');
    for(let x=290;x<386;x+=8){
      r(x,135,2,29,'#25405c');r(x+2,136,1,27,'#4d747a');
    }
    r(282,128,112,7,D);r(283,128,110,2,'#ffcb7d');r(284,130,108,2,'#ca7052');
    r(284,165,105,5,D);r(285,165,103,1,'#987675');
    // 折角菜单随铺子一起搬。摊证只在北门，门牌只在搬家后的照片上。
    plaque(292,139,23,21,'#ecbe8a',paper,'#97646d');
    for(let i=0;i<4;i++){
      r(296,142+i*4,8,1,M);r(307,142+i*4,4,1,'#9e5250');
    }
    poly('#a36a63',305,159,314,151,314,159);
    if(s.newShop){
      plaque(348,138,27,17,'#246194','#9ae8ee','#393454');write(a,'38',355,143,7,'#fffad2');
      p(350,147,paper);p(372,147,paper);
      if(s.next){flask(a,301,116,'#dc4b43');flask(a,355,116,'#458784')}
      glow(338,125,33,'#ffd56651');
    }else{
      plaque(321,140,19,13,'#c27d48',gold,'#654259');write(a,'18',324,143,7,D);
      if(s.served){
        // 后来寄来的照片，仍夹在旧景外面。翻开信封才看见另一条街。
        plaque(347,138,29,19,'#ffdc9c',paper,'#a85f58');
        poly('#b86352',348,140,375,140,362,150);
        poly(paper,348,139,375,139,362,148);
        oval(362,149,3,3,'#b53649');p(361,148,gold);
      }
    }
    if(s.newShop){
      // 后来那家挂了条条篷布。伞摊旁的搪瓷杯右上磕掉了一角。
      for(let i=0;i<11;i++){
        const x=292+i*8;
        r(x,82,8,10,D);r(x,82,8,8,i%2?'#f8e4b4':'#338478');
        r(x+1,84,6,1,i%2?paper:'#67b6a5');
      }
      plaque(273,63,23,23,'#fff1b7',paper,gold);
      r(278,69,11,12,'#3e5974');r(280,71,7,8,paper);
      r(288,72,5,7,'#3e5974');r(289,73,2,4,paper);
      r(287,68,3,3,'#fff1b7');r(281,74,5,2,'#bc4047');
    }else lamp(a,285,82,58);
    glow(330,95,36,'#ffcb5c47');
  }

  // 铁锚巷新铺有红伞和桂花树。刻意裁掉北门的摄影后窗。
  function plumPrint(next,people=true,old=false){
    const c=canvas(190,120),a=pen(c,328);
    const s={phase:'morning',l:light.morning,morning:true,newShop:!old,people,next};
    c.translate(-244,-51);
    if(old){
      const booth={...s,phase:'dusk',l:light.dusk,morning:false};
      marketDistance(pen(c,713),booth);paving(pen(c,145),booth);
      marketTree(pen(c,197),booth);rearWindow(pen(c,162),booth);
      plumBooth(a,booth);iceFlag(a,1.6);
      return c.canvas
    }
    a.r(244,51,190,120,'#88b6bf');
    a.r(244,98,190,73,'#577280');
    a.r(244,136,190,25,'#d9af85');
    a.r(244,51,48,119,'#583752');
    for(let x=245;x<290;x+=6){a.r(x,52,2,114,'#925154');a.r(x,53,1,108,'#d3865c')}
    a.r(245,95,38,3,gold);a.r(245,113,40,2,'#8a4e59');
    a.line(249,105,267,140,D,3);a.line(249,105,267,140,gold);
    a.poly(D,244,96,254,94,277,109,276,117,244,125);
    a.poly('#ca3747',244,97,254,96,275,109,274,115,244,122);
    a.line(252,96,262,118,'#fc9472',2);
    marketTree(a,s);
    plumBooth(a,s);iceFlag(a,1.6);
    return c.canvas
  }

  function formerBooth(a,s){
    const {r,p,line,poly,plaque,c}=a;
    r(284,49,109,121,D);r(286,51,105,115,'#583b53');
    for(let y=50;y<164;y+=8)for(let x=286;x<391;x+=17){
      const u=x+(y%16?0:-8);
      r(max(286,u),y,min(391,u+16)-max(286,u),7,a.pick(['#7e515e','#946064','#895969']));
      r(max(286,u),y,min(391,u+16)-max(286,u),1,'#b0786d');
    }
    eave(a,274,34,126,16);
    r(285,56,106,8,'#372d5077');r(286,164,104,2,'#ab7263');
    // 招牌拆走后，砖上只剩浅色方印和钉眼。
    r(291,65,93,84,'#efb37833');
    for(const x of [294,380]){r(x,68,2,3,D);p(x,68,paper)}
    const title=(text,y,color)=>{
      c.save();c.font='bold 12px "Microsoft YaHei", sans-serif';c.textAlign='center';
      c.fillStyle=color;c.fillText(text,338,y);c.restore()
    };
    if(!s.served){
      plaque(301,72,74,75,'#ffdc9d',paper,'#bb765a');
      r(305,76,66,67,'#fff1be');
      title('搬迁启事',94,'#943649');
      r(310,98,56,1,'#c75848');
      for(let i=0;i<3;i++)r(310,103+i*5,i===2?32:54,2,'#976051');
      // 菜单上那只右上有豁口的搪瓷杯。
      r(329,119,15,15,'#3c5873');r(331,122,11,10,paper);r(341,118,4,4,paper);
      r(343,123,6,8,'#3c5873');r(344,125,3,4,paper);
      r(332,125,7,2,'#c3463d');r(356,130,8,8,'#b6413a');p(359,133,paper);
      poly('#ad7354',361,145,373,133,373,145);
    }else{
      // 店照有独立的纸边、胶带和题签，不把异地的新铺画成面馆邻居。
      plaque(289,68,99,85,paper,'#fff6c7','#b78969');
      c.save();c.imageSmoothingEnabled=false;
      c.drawImage(plumPrint(s.next,s.people),293,73,91,58);c.restore();
      title('铁锚巷 · 新铺',146,'#5b3949');
    }
    for(let i=0;i<7;i++)line(324,66+i,350,63+i,'#ffd48cbd');
    r(306,156,48,1,'#5d3e52');
  }

  function marketTree(a,s){
    const {r,p,line,wire,poly,plaque,int}=a;
    // 江边小路透过两座铺子外的空隙可见。
    for(let x=402;x<480;x+=19){r(x,136,3,29,D);r(x+1,136,1,25,'#b37372');}
    r(401,136,79,3,D);r(401,136,79,1,gold);r(401,152,79,2,D);
    poly(D,403,166,413,121,405,78,381,50,386,44,410,64,416,33,424,30,422,82,
      452,53,456,58,425,97,423,137,431,169);
    line(415,125,407,164,'#76475c',3);line(419,107,422,145,'#533950',2);
    line(414,106,411,75,'#966058',2);line(410,76,392,56,'#915b5d');
    line(427,88,459,66,D,4);line(421,72,440,32,D,5);
    for(const [x,y,w,h] of [[378,27,40,23],[406,6,44,20],[402,52,25,23],[436,17,45,22],
      [455,49,40,29],[484,87,31,24],[449,78,15,12],[371,10,25,14]])shrub(a,s,x,y,w,h,1);
    for(let i=0;i<22;i++)p(int(399,472),int(76,116),gold);
    // 晒围裙的绳子与木夹。
    wire(409,89,480,85,12);
    poly('#49375d',443,98,464,96,469,126,441,128);
    poly('#829b9f',444,99,462,97,467,124,443,126);
    r(449,113,11,7,'#53748a');r(451,114,8,1,'#addac7');
    line(445,97,444,103,'#b56948',2);line(461,95,462,101,'#b56948',2);
    for(let x of [444,449,454,459])line(x,101,x+1,122,'#c9d9cb55');
    r(445,142,5,28,D);r(446,144,1,23,'#a96c6d');
    plaque(428,134,36,17,'#315484','#f6c786','#54406c');
    // 渡船剪影和向东的路标。
    poly(paper,432,143,445,143,442,147,435,147);
    r(435,139,7,3,paper);r(437,137,2,2,paper);r(449,141,10,2,paper);
    line(455,138,459,142,paper,2);line(459,142,455,146,paper,2);
    shrub(a,s,478,162,19,16);shrub(a,s,467,168,15,10,2);
  }

  function festoon(a,s){
    const {r,p,wire,glow}=a;
    wire(146,26,311,18,23);
    for(let i=1;i<12;i++){
      const f=i/12,x=round(146+165*f),y=round(26-8*f+92*f*(1-f));
      r(x-1,y,3,4,D);r(x-2,y+3,5,4,D);
      const col=i%4===0?'#fc8070':i%4===2?'#82e5cb':'#ffd881';
      r(x-1,y+4,3,3,col);p(x,y+5,paper);
      glow(x,y+5,s.night?12:8,col+'81');
    }
  }

  function steam(a,x,y,t){
    const {line}=a;
    for(let j=0;j<3;j++){
      let u=x+4*j,v=y;
      for(let i=1;i<=14;i++){
        const k=i*.47-t*2+j*.98;
        const dx=x+j*4+round(sin(k)*i*.23+i*.18),dy=round(y-i*1.32+(t*6)%1.32);
        line(u,v,dx,dy,i<5?'#fff9cdce':i<10?'#fffad694':'#fffad548');
        u=dx;v=dy;
      }
    }
  }
  function marketMotion(a,s,t){
    const {r,p,glow}=a;
    ripple(a,s,t,198,117,46,14,13);
    steam(a,41,120,t);
    if(!s.closed)steam(a,69,118,t+.7);
    if(s.returned&&!s.ate)steam(a,59,148,t);
    if(!s.returned)iceFlag(a,t);
    for(let i=0;i<10;i++){
      const f=(t*.133+i*.13)%1,u=445-i*6+sin(f*7+i)*10,v=54+f*144;
      r(u,v,2,1,'#ffce69');p(u+1,v+1,'#af6754');
    }
    if(s.window||sin(t*1.7)>.8){p(214,113,paper);glow(214,114,6,'#ff805260');}
  }
  function iceFlag(a,t){
    const {line,poly}=a;
    // 夹在竹竿上的小冰旗迎风，绳端绕着固定点摆动。
    const x=379+round(sin(t*2)*2),v=105+round(cos(t*3));
    line(372,81,401,81,D,2);line(373,81,400,81,gold);
    poly(D,377,82,398,82,x+21,v,x+10,v+5,x,v);
    poly('#e5ecc9',378,83,397,83,x+20,v-1,x+10,v+3,x+1,v-1);
    poly('#5496a9',x+1,v-4,x+20,v-4,x+20,v-1,x+10,v+3,x+1,v-1);
    write(a,'冰',x+5,89,0,'#c83e43');
  }
  function marketFront(a,s){
    const {r,p,poly,line,oval}=a;
    // 近景端到桌边的面碗，避开中间的步道。
    poly(D,0,228,37,228,62,269,0,270);
    poly('#a65850',0,230,35,230,57,269,0,270);
    for(let y of [231,238,247,259]){
      const w=35+(y-230)*.57;
      r(0,y,w,1,'#eaa16d');r(0,y+1,w,1,'#693948');
    }
    bowl(a,24,241,1);line(4,247,32,255,D,2);line(7,245,34,253,'#532538',2);
    r(5,222,10,16,D);r(6,223,8,12,'#ca5244');r(7,224,2,9,'#ff945c');r(7,220,5,3,D);
    shrub(a,s,478,251,36,26);shrub(a,s,456,262,32,17,1);shrub(a,s,424,270,21,9,1);
    oval(459,254,15,7,D);oval(459,254,14,6,'#be7253');
    for(let i=0;i<6;i++){
      const x=451+i%3*8,y=250+floor(i/3)*5;
      oval(x,y,4,4,D);oval(x,y,3,3,'#ff9552');p(x-1,y-1,paper);p(x,y-3,'#357558');
    }
    poly(D,442,255,475,255,470,268,447,268);poly('#b77157',444,256,473,256,468,266,448,266);
    r(445,258,27,1,'#ecaa65');r(446,261,25,1,'#66394a');
  }

  const clockState=(env,defaultPhase)=>{
    const phase=env.phase||defaultPhase;
    return {phase,l:light[phase]||light[defaultPhase],night:phase==='night',morning:phase==='morning'};
  };
  function marketPaint(c,env={}){
    const {done={},flags={}}=env;
    const returned=!!(env.tasks?.stl?.done||done.stl),served=!!(env.tasks?.plum?.done||done.plum);
    const s={...clockState(env,'dusk'),returned,served,next:!!env.tasks?.plum?.next,after:!!flags.noodleAfter,
      sign:!!flags.noodle_sign,window:!!flags.noodle_window,people:env.people!==false,ate:!!flags.ate,
      closed:!!flags.noodleAfter&&!returned};
    const key=[s.phase,s.returned,s.served,s.next,s.after,s.sign,s.window,s.people,s.ate].join('/');
    if(key!==marketCache?.key){
      const back=canvas(),front=canvas();
      marketDistance(pen(back,713),s);paving(pen(back,145),s);
      marketTree(pen(back,197),s);rearWindow(pen(back,162),s);
      restaurant(pen(back,213),s);
      if(s.returned)formerBooth(pen(back,328),s);else plumBooth(pen(back,328),s);
      festoon(pen(back),s);
      const a=pen(back);
      a.r(0,0,480,270,s.l.mask);
      seats(a,s);
      marketFront(pen(front,278),s);
      marketCache={key,back:back.canvas,front:front.canvas};
    }
    const t=env.still?1.6:env.t||0;
    c.save();c.imageSmoothingEnabled=false;
    if(env.layer==='front'){
      c.drawImage(marketCache.front,0,0);steam(pen(c),20,239,t+.9);
    }else{
      c.drawImage(marketCache.back,0,0);marketMotion(pen(c,151),s,t);
    }
    c.restore();
  }
  let marketCache;
  scenery.noodle={layout:noodleLayout,paint:marketPaint,plumPrint};

  // 芦桥。远处砖窑的白圈烟囱是乘客在同一侧车窗认出的地标。
  function hills(a,s){
    const {r,p,oval,poly,line,band,glow,int,pick}=a;
    const {bank,water,flash}=s.l;
    air(a,s,212,27,105,s.night?11:14);
    for(let k=0;k<4;k++){
      const c=bank[k];
      for(let x=0;x<480;x++){
        const mass=sin(x*.018+k*.91)*9+sin(x*.033+k)*4+sin(x*.063+k*.3)*3;
        const y=round(44+k*14+mass+14*max(0,1-abs(211-x)/120))+int(0,2);
        r(x,y,1,120-y,c);
        if(k>1&&x%3===0){
          const h=int(2,6);
          r(x,y-h,1,h,c);r(x-1,y-h+2,3,h,c);
        }
      }
      for(let i=0;i<18;i++)r(int(0,480),int(55+k*11,67+k*11),int(12,83),1,flash[2]+'22');
    }
    // 架在山脊的电塔。
    for(const [x,y] of [[26,29],[152,43],[336,28],[402,24]]){
      const c=bank[2];
      line(x,y,x-5,y+32,c);line(x,y,x+5,y+32,c);
      for(let d=0;d<3;d++){
        const u=y+5+d*7;
        r(x-6,u,13,1,c);line(x-5,u,x,u-4,c);line(x,u-4,x+5,u,c);
      }
      p(x,y-1,'#ff9c7e');
    }
    for(let i=0;i<2;i++){
      a.wire(21,34+i*7,147,48+i*7,10,bank[2]);
      a.wire(331,33+i*7,397,29+i*7,7,bank[2]);
      a.wire(407,29+i*7,480,41+i*7,6,bank[2]);
    }
    const wall=s.night?'#844966':'#c46555';
    poly(bank[4],89,78,95,26,105,26,110,78);
    poly(wall,91,78,96,26,104,26,108,78);
    poly(s.night?'#af6069':'#ee9a63',92,74,96,27,98,27,96,74);
    for(let y=32;y<77;y+=5){
      const w=4+floor((y-27)/11);
      r(100-w,y,w*2,1,'#612f5096');p(100+int(-3,3),y-1,'#f9b076');
    }
    r(93,24,14,6,bank[4]);r(94,25,12,3,'#fff3c3');r(94,28,12,1,'#c8ac9d');
    r(93,24,14,1,'#f3cf98');r(93,41,13,2,bank[4]);
    for(let j=0;j<3;j++){
      const x=46+j*34;
      poly(bank[4],x,78,x+17,65,x+35,78,x+35,95,x,95);
      poly(wall,x+2,78,x+17,67,x+33,78,x+33,94,x+2,94);
      line(x+17,65,x+34,77,'#eaa273');r(x+13,74,8,3,bank[4]);
      for(let i=0;i<4;i++){
        r(x+4+7*i,81,5,9,bank[4]);r(x+5+7*i,82,3,5,pick([paper,bank[2],flash[1]]));
      }
    }
    for(let i=0;i<14;i++){
      const x=int(0,160),y=int(86,96);
      shrub(a,s,x,y,int(6,12),int(4,7));
    }
    // 两岸夹着一排瓦房，砖窑前仍有旧厂窗。
    for(let x=-5;x<480;x+=int(9,22)){
      const y=int(94,109),w=int(13,27);
      r(x,y,w,119-y,bank[3]);r(x+2,y+1,w-6,117-y,bank[1]);
      poly(bank[4],x-3,y+1,x+4,y-4,x+w-4,y-4,x+w+1,y+1);
      r(x+1,y-1,w,1,bank[2]);
      for(let u=x+4;u<x+w-7;u+=5)r(u,y+3,3,4,pick([bank[4],bank[3],paper,gold]));
    }
    r(0,116,480,4,bank[4]);r(0,118,480,1,flash[1]);
    band(0,120,480,47,...water);
    for(let i=0;i<104;i++){
      const x=int(0,480);
      band(x,120,int(2,9),int(4,35),pick(bank)+'7d',bank[4]+'00');
    }
    glow(209,122,38,flash[0]+'7e');
    for(let i=0;i<173;i++){
      r(int(0,479),int(121,163),int(1,13),1,pick(flash)+'89');
    }
    for(let i=0;i<39;i++){
      const x=205+int(-23,23);
      r(x,int(120,162),int(3,13),1,pick([flash[1],flash[0]])+'cc');
    }
  }

  function viaduct(a,s){
    const {r,p,line,poly,band,int,pick}=a;
    const {bank,highlight}=s.l;
    // 旧拱桥的券石与湿痕。拱内保留透视到对岸的空隙。
    for(const x of [25,87,149]){
      const stone=s.night?'#544f73':'#958583';
      for(let i=-31;i<=31;i++){
        const k=round(27*sqrt(max(0,1-(i/28)**2)));
        const h=round(31*sqrt(max(0,1-(i/32)**2)));
        r(x+i,94,1,39-k,bank[4]);
        r(x+i,94,1,35-k,stone);
        r(x+i,94,1,35-h,bank[2]);
        r(x+i,129-h,1,1,highlight);
        if(i%4===0)p(x+i,128-k,'#755b74');
      }
      for(let j=0;j<14;j++){
        const u=j*PI/13;
        line(x+27*cos(u),129-26*sin(u),x+32*cos(u),129-31*sin(u),bank[4]);
      }
      for(const y of [111,118,125])r(x+28,y,6,1,bank[4]);
      r(x+25,129,13,5,bank[4]);r(x+26,129,11,1,highlight);
      for(let i=0;i<4;i++){
        r(x+24+int(-3,3),136+i*2,int(5,13),1,bank[3]+'ac');
      }
    }
    r(0,92,180,4,bank[4]);r(0,94,180,1,highlight);
    // 钢梁架在石墩上。水面下能看见两道支撑的倒影。
    for(const x of [180,306,437]){
      poly(bank[4],x-5,106,x+5,106,x+10,135,x-10,135);
      poly(bank[2],x-4,107,x+2,107,x+5,134,x-9,134);
      r(x-8,107,16,5,bank[4]);r(x-9,110,18,1,'#957783');
      for(let i=0;i<4;i++){
        r(x-5-i,115+i*5,10+i*2,1,bank[3]);r(x-5-i,116+i*5,1,4,highlight);
      }
      r(x-12,132,24,5,bank[4]);r(x-11,133,21,1,bank[2]);
      for(let i=0;i<9;i++){
        const u=x-9+int(-3,3);
        r(u,138+i*3,int(13,20),2,pick([bank[3],bank[4],bank[2]])+'98');
      }
    }
    r(173,93,307,5,D);r(173,94,307,1,'#a96a67');r(173,97,307,1,'#da926d');
    r(172,104,308,4,D);r(172,105,308,1,'#95616a');
    for(let x=173;x<481;x+=14){
      line(x,96,x+9,104,D,2);line(x+7,104,x+14,96,D,2);line(x,96,x+8,104,'#9b686a');
      r(x+6,103,3,5,D);p(x+7,104,highlight);
    }
    for(let x=0;x<480;x+=7){
      r(x,91,5,3,D);r(x+1,91,3,1,'#756077');
    }
    r(0,90,480,2,D);r(0,90,480,1,'#d1a48b');
  }

  // 车厢和深蓝小机车保持固定相对位置。回程时整列向后推，不翻转车厢。
  function carriage(s){
    const g=canvas(282,51);
    const a=pen(g,913),{r,p,line,poly,oval,band,plaque,pick,glow}=a;
    const body=s.night?'#205458':'#307b68',edge=s.night?'#408075':'#69ae86';
    const lamps=s.running||s.night;
    r(3,37,273,4,D);
    for(let x of [15,28,150,163,203,216,243,256]){
      oval(x,43,5,5,D);oval(x,43,3,3,'#645372');oval(x,43,1,1,'#d79068');
      r(x-5,38,11,3,'#342745');p(x-2,44,'#b89087');
    }
    r(12,42,22,2,D);r(147,42,22,2,D);
    plaque(5,9,174,32,body,'#9ad095','#1a4652');
    poly(D,3,12,6,6,175,6,180,12);
    poly('#596278',6,10,9,7,173,7,177,10);
    r(8,7,166,1,'#b5b8a0');r(5,10,172,1,'#34314f');
    for(const x of [17,47,77,107,137]){
      r(x,3,13,4,D);r(x+1,4,11,2,'#796e78');r(x+2,3,9,1,'#c7ad8e');
    }
    r(7,13,170,1,'#f8d473');r(7,28,170,2,'#f6d575');r(7,30,170,1,'#92664c');
    r(8,35,168,2,edge);r(7,37,170,1,'#20575b');
    for(let i=0;i<8;i++){
      const x=22+i*18;
      plaque(x,15,15,12,'#345172','#163952','#a3b592');
      const open=s.running?i%3!==0:i===2||i===6;
      band(x+2,17,11,8,...(lamps?['#ffb554','#ffe29a']:['#6594b8','#c0e4d9']));
      if(open){
        r(x+1,17,2,8,'#5895c3');r(x+12,17,2,8,'#5895c3');
        r(x+4,22,6,3,pick(['#ab5362','#3b4c6b','#b56146']));
        r(x+5,19,4,4,'#4d3754');r(x+6,20,3,3,'#e89559');r(x+6,19,2,1,D);
      }else{
        const glass=pick(['#4372a0','#305d89','#4170a1']);
        poly(glass,x+1,17,x+6,17,x+4,22,x+6,25,x+1,25);
        poly(glass,x+9,17,x+13,17,x+13,25,x+9,25,x+11,22);
        r(x+2,21,2,1,paper);r(x+11,21,2,1,paper);
      }
      if(i===5&&!s.running)r(x+3,17,8,7,'#4379a4');
      r(x+1,16,13,1,'#7bbabc');r(x+1,18,13,1,'#324969a9');
      r(x+15,15,1,13,edge);
      if(lamps&&i%3===0)glow(x+7,21,8,'#ffd0576f');
    }
    for(const x of [8,166]){
      plaque(x,14,10,24,'#255460',edge,D);r(x+2,17,6,8,lamps?'#ffd480':'#87bbcb');
      r(x+2,28,3,1,paper);r(x+1,36,8,1,'#d88f63');r(x-1,40,12,2,'#604965');
    }
    plaque(84,30,17,6,'#fff0bd','#f8d480','#da976e');r(87,32,10,1,'#536772');r(87,34,6,1,'#536772');
    r(2,12,3,26,D);r(0,27,4,5,D);r(0,28,3,3,s.running?'#ff373e':'#a64353');p(1,28,paper);
    if(s.running)glow(1,29,9,'#ff3e3987');
    // 车钩、驾驶室、风扇与百叶散热口。
    r(180,25,8,13,D);r(182,29,4,5,'#504462');
    poly(D,188,39,188,8,222,8,227,18,265,18,276,25,276,39);
    poly('#314d74',190,37,190,10,220,10,226,20,265,20,274,26,274,37);
    r(186,7,38,4,D);r(187,7,36,1,'#e1b07f');r(190,9,31,1,'#7392a7');
    plaque(192,13,11,23,'#3c6781','#779eb0',D);
    for(let x of [194,207,216]){
      r(x,13,8,10,D);r(x+1,14,6,8,lamps?'#ffbc67':'#8ec2ce');
      line(x+1,18,x+5,14,paper);
    }
    r(209,18,3,4,'#493954');r(194,26,3,1,gold);
    r(234,13,18,6,D);r(235,14,16,3,'#6a647b');r(239,10,8,4,D);
    r(255,8,8,11,D);r(254,6,10,3,D);r(255,6,8,1,'#847288');r(256,10,2,7,'#665775');
    for(let x=227;x<266;x+=9){
      plaque(x,22,8,8,'#203052','#7795a4',D);r(x+2,24,4,1,'#557792');r(x+2,27,4,1,'#557792');
    }
    r(189,31,85,2,'#e7b968');r(189,34,85,1,'#c64d4a');r(190,37,85,2,'#8f374c');
    r(271,26,5,4,D);r(273,27,3,2,lamps?'#fff8c5':'#eea870');
    r(274,34,6,3,D);r(277,32,2,6,'#9f4c54');
    if(lamps)glow(274,28,8,'#ffb74d99');
    return g.canvas;
  }

  function train(a,s,t,vehicle){
    const {c,r,p,line,oval}=a;
    const shift=s.running?round(62*sin(t*.414)):0,x=143+shift;
    for(let j=0;j<8;j++){
      const f=(j/8+t*.39)%1;
      const u=x+259-f*(s.running?53:27)+sin(j+t)*2,v=47-24*f+cos(f*7);
      const color=s.night?'#aaa1c9':'#fff6da';
      oval(u,v,round(2+f*7),round(2+f*3),color+(f>.8?'38':f>.55?'64':'aa'));
    }
    c.drawImage(vehicle,x,42);
    // 连杆跟着轮缘转，倒车时反向。
    const angle=shift/5;
    for(const u of [203,243]){
      r(x+u+2*cos(angle),85+2*sin(angle),14,2,'#9c6460');
      p(x+u+2*cos(angle),85+2*sin(angle),paper);p(x+u+13+2*cos(angle),85+2*sin(angle),paper);
    }
    const f=round((t*11)%175);
    if(f>=23&&f<164&&f%18>5&&f%18<13)line(x+f,63,x+f+4,59,'#fff5bcad');
    // 飞过桥顶的一小群鸽子。
    for(let i=0;i<5;i++){
      const u=round((225+t*8+i*10)%540)-20,v=23+(i%3)*3+round(sin(i+t*.75)*2);
      const wing=round(sin(t*5.2+i)*2.2),col=s.night?'#cfbfd7':'#405779';
      line(u-3,v-wing,u,v,col);line(u,v,u+2,v-wing-1,col);p(u,v+1,paper);
    }
  }

  function platform(a,s){
    const {r,p,line,poly,band,oval,int,pick}=a;
    const {tiles,highlight,leaf}=s.l;
    // 水边的木站台，靠外一股废线已经长草。
    band(0,163,480,107,...tiles);
    const widths=[5,6,7,8,10,12,14,16,18,22];
    let y=163;
    for(const h of widths){
      let x=-int(8,133);
      while(x<480){
        const w=int(88,155);
        r(x,y,w,h,pick(['#7e4d500f','#663e4016','#f9ba723c','#8a4f4424','#e59c6a25']));
        line(x,y,x-2,y+h-1,D+'b5');line(x+1,y,x-1,y+h-1,highlight+'78');
        for(let i=0;i<6;i++){
          r(x+int(1,w-27),y+int(1,h-1),int(3,28),1,pick([highlight+'65','#914c584d','#45345138']));
        }
        p(x+3,y+2,D);p(x+3,y+h-2,D);
        x+=w;
      }
      r(0,y,480,1,'#382743b5');r(0,y+1,480,1,highlight+'89');
      y+=h;
    }
    r(0,163,480,2,D);r(0,163,480,1,highlight);
    // 候车区和钓台由矮缆绳相隔，留一截能看清浮标的豁口。
    for(let x=191;x<480;x+=47){
      r(x-2,149,5,19,D);r(x-1,151,2,14,'#855768');
      r(x-3,147,7,4,D);r(x-2,147,5,1,highlight);
      r(x-4,165,9,4,D);r(x-3,165,7,1,'#996777');
      a.wire(x,151,x+47,151,6,D);a.wire(x,152,x+47,152,6,D);a.wire(x,151,x+47,151,6,'#ba795d');
      line(x,168,x+(x>210?9:-8),179,'#2e295b81',2);
    }
    // 栈桥遮阳篷与钟架的投影。
    oval(40,188,75,12,'#35244d72');
    poly('#2f295a5e',0,164,103,165,62,203,0,217);
    poly('#30284d5c',310,178,315,179,349,212,342,211);
    oval(345,211,15,5,'#37295266');
    poly('#2c235180',349,187,412,188,439,207,370,207);
    r(372,202,55,1,highlight+'69');
    poly('#3e2d5775',439,165,456,167,480,182,480,207);
    // 斜穿前景的废轨。枕木不与可行走木台相交。
    poly('#49394f',0,228,480,255,480,270,0,270);
    for(let i=0;i<750;i++){
      const x=int(0,479),v=int(231+round(.055*x),269);
      r(x,v,int(1,5),int(1,2),pick([D,M,'#93616a','#695175','#8e7180','#444562']));
    }
    for(let x=-13;x<489;x+=32){
      const v=round(229+x*.055);
      poly(D,x,v,x+18,v+1,x+12,v+40,x-9,v+39);
      poly('#855361',x+2,v+1,x+15,v+2,x+10,v+40,x-7,v+39);
      line(x+1,v+2,x-7,v+40,'#b7756b');
      line(x+9,v+4,x+3,v+40,'#694155');
      r(x+3,v+10,5,3,D);r(x+3,v+10,4,1,'#ae796d');
    }
    for(let y of [234,256]){
      for(let x=0;x<480;x++){
        const v=round(y+x*.055);
        r(x,v,1,7,D);r(x,v+1,1,4,'#875b66');r(x,v+1,1,1,highlight);
        r(x,v+3,1,1,'#413858');
      }
    }
    for(let i=0;i<38;i++){
      const x=int(4,478),v=round(x*.055)+int(242,255);
      for(let k=-1;k<=1;k++)line(x,v,x+k*3,v-int(1,5),leaf[2+k]);
      if(i%3===0)p(x+3,v-4,gold);
    }
  }

  function stationClock(a,s){
    const {r,p,line,oval,glow}=a;
    const x=312,y=105;
    r(309,116,7,62,D);r(310,122,2,51,'#55767b');r(313,118,1,55,'#825c6a');
    r(306,166,13,11,D);r(308,167,8,6,'#3f4569');r(305,175,15,5,D);r(306,175,13,1,'#b88c70');
    for(let i=0;i<3;i++){
      r(308,131+i*10,9,4,D);r(309,132+i*10,7,2,s.l.highlight);
    }
    r(309,83,7,6,D);r(307,88,11,2,gold);oval(312,82,3,3,D);p(311,81,paper);
    oval(x,y,18,18,D);oval(x,y,16,16,'#b66347');oval(x,y,15,15,'#fac476');
    oval(x,y,14,14,D);oval(x,y,13,13,s.night?'#ffcd75':'#fff4cd');
    if(s.night)glow(x,y,28,'#ffb44568');
    for(let i=0;i<12;i++){
      const f=i*PI/6,len=i%3===0?9:10;
      line(x+cos(f)*len,y+sin(f)*len,x+cos(f)*11,y+sin(f)*11,D);
    }
    // 磨盘台停留五分钟。发车后，时刻牌里多一枚蓝章。
    a.plaque(299,127,27,26,'#e9c695','#ffebab','#9b6765');
    r(301,129,23,4,'#3a5d75');
    for(let j=0;j<4;j++){
      const y=135+4*j;
      r(302,y,6,2,M);r(310,y,6,1,M);r(318,y,5,1,'#a2414d');
    }
    if(s.running){oval(319,146,4,4,'#286786');oval(319,146,2,2,paper);p(319,146,D);}
    const minutes=s.running?23:18;
    const m=minutes*PI/30,h=(9+minutes/60)*PI/6;
    line(x,y,x+sin(h)*6,y-cos(h)*6,D,2);
    line(x,y,x+sin(m)*10,y-cos(m)*10,D);
    r(x-1,y-1,3,3,'#ac393b');p(x,y,gold);
  }
  function stationSeat(a,s){
    const {r,p,line,poly,oval,plaque,int,pick}=a;
    const hi=s.l.highlight;
    oval(380,192,37,3,'#2d1d4278');
    for(let x of [351,405]){
      r(x,154,4,38,D);line(x,184,x-4,192,D,3);r(x-6,192,10,2,D);
      r(x+1,159,2,29,'#407072');r(x-1,154,6,3,D);r(x,154,3,1,hi);
    }
    for(let j=0;j<4;j++){
      const y=155+j*5;
      r(343,y,74,5,D);r(344,y,72,4,'#2e6262');r(344,y,72,1,'#92bf89');r(345,y+1,70,1,'#4d8e75');
      for(let i=0;i<7;i++)r(int(347,409),y+2,int(1,4),1,pick(['#72a876','#856954','#245966']));
      for(const x of [352,406])p(x,y+2,gold);
    }
    poly(D,344,174,415,174,420,181,420,185,339,185,339,181);
    poly('#d18457',345,175,414,175,418,181,341,181);
    r(341,181,78,1,hi);r(343,178,73,1,'#915155');r(341,182,77,1,'#8e5152');
    for(let x of [341,416]){
      r(x,169,3,14,D);r(x+(x>400?-6:0),168,9,3,D);r(x+(x>400?-6:0),168,8,1,hi);
    }
    // 长凳上的半张攻略。纸边压在旧箱子下，摊开时能看清橘猫的脚印。
    const left=s.bench?351:358;
    a.poly(D,left,174,388,174,390,183,left-4,183);
    a.poly(paper,left+1,174,387,174,389,182,left-2,182);
    for(const y of [175,178,180]){
      r(left+2,y,8,1,'#8d7167');r(373,y,7,1,'#a28d72');
    }
    r(368,175,1,6,'#bb9b81');r(382,178,3,2,'#84574b');
    p(381,177,'#84574b');p(383,176,'#84574b');p(385,177,'#84574b');r(376,179,2,1,'#fffde5');
    // 扁行李箱、皮扣、系在把手上的票夹。
    plaque(387,163,23,17,'#a44e41','#f79962','#713342');
    r(393,159,11,2,D);r(393,160,2,4,D);r(402,160,2,4,D);
    for(let x of [391,403]){
      r(x,164,2,15,D);r(x-1,171,4,3,gold);p(x,172,D);
    }
    r(388,167,20,1,'#723d49');
    if(s.running||s.bench){
      r(376,171,12,4,paper);r(377,172,6,1,'#ba5556');r(384,171,2,4,'#63a3b0');
      line(397,161,402,169,paper);r(400,167,6,7,'#f3df9a');r(401,169,4,2,'#6988a5');
    }
  }

  function stationEnd(a,s){
    const {r,p,oval,line,poly,plaque,glow,wire}=a;
    const color=s.running?'#5deda4':'#ff664b';
    for(let i=0;i<3;i++){
      wire(270,-34+6*i,450,21+i*7,16);wire(450,21+i*7,484,7+i*6,4);
    }
    r(447,16,6,154,D);r(447,17,1,150,'#976471');r(451,36,1,110,'#644d6c');
    for(let y of [22,36]){
      r(433,y,35,3,D);r(435,y,30,1,'#594869');
      for(let x=436;x<=464;x+=9)r(x,y-4,2,4,D);
    }
    r(444,158,11,15,D);r(441,169,16,5,D);r(442,169,14,1,s.l.highlight);
    r(430,67,20,4,D);r(430,93,20,3,D);line(433,95,448,106,D,2);
    oval(431,67,9,9,D);r(422,67,19,25,D);oval(431,92,9,9,D);
    r(424,66,15,26,'#424462');
    for(let i=0;i<2;i++){
      const y=73+i*14;
      oval(431,y,6,6,D);oval(431,y,4,4,i===Number(s.running)?color:'#523751');
      r(423,y-7,17,3,D);r(424,y-7,15,1,'#866174');
      if(i===Number(s.running)){p(430,y-2,paper);glow(431,y,10,color+'7e');}
    }
    plaque(429,126,36,21,'#385377','#c7daab','#233752');
    poly(paper,434,140,441,132,448,140,446,140,441,135,436,140);r(433,140,16,2,paper);
    r(451,135,10,2,paper);line(457,132,461,136,paper,2);line(461,136,457,140,paper,2);
    shrub(a,s,480,148,17,22);shrub(a,s,471,162,16,10,2);
  }

  function fishingStand(a,s){
    const {r,p,line,oval,poly,plaque,wire}=a;
    // 竹篓、搪瓷桶、分装瓜子的小纸盒。
    r(15,148,56,41,D);r(18,151,50,32,'#99634e');
    for(let x=20;x<66;x+=7){
      r(x,151,2,31,'#ac7657');r(x+2,152,1,30,'#83494e');
    }
    r(12,148,59,5,D);r(13,148,57,2,'#ffd785');
    plaque(24,158,29,19,'#f4ba6d',paper,'#ad6050');
    write(a,'鱼',34,163,0,'#814149');r(26,161,3,2,'#ae4142');p(50,174,D);
    oval(14,183,10,8,D);oval(14,182,8,7,'#bc7d56');
    for(let i=0;i<4;i++)r(7,178+i*3,15,1,'#674251');
    for(let i=0;i<4;i++)r(8+i*4,178,1,9,'#efae6c');
    oval(14,175,8,2,D);oval(14,175,6,1,'#986051');
    const bucket=s.fished?32:63;
    poly(D,bucket-10,173,bucket+10,173,bucket+7,192,bucket-7,192);
    poly('#36778d',bucket-9,174,bucket+9,174,bucket+6,190,bucket-6,190);
    r(bucket-6,177,3,11,'#86b8bd');r(bucket+3,177,3,12,'#234762');
    wire(bucket-9,179,bucket+8,179,7,'#dae4bc');
    oval(bucket,173,10,3,D);oval(bucket,173,9,2,'#bcd6c3');oval(bucket,173,7,1,'#324966');
    // 放回小鱼后空桶旁多了一页带格子的识字卡。
    if(s.fished){
      plaque(48,156,19,22,'#ffdea0',paper,'#b6766f');
      for(let x of [51,58,65])r(x,158,1,18,'#ca8268');
      for(let y of [159,168,175])r(50,y,16,1,'#ca8268');
      write(a,'鱼',53,161,0,'#60394d');p(64,174,'#be343a');
    }
    // 旧摊篷的藤把、条纹、四片遮阳布和一只小风铃。
    r(41,99,4,50,D);r(42,103,1,45,'#ec985c');r(40,98,6,4,D);
    for(const x of [8,80])line(42,141,x,126,D,2);
    if(s.people){
      a.c.save();a.c.beginPath();a.c.rect(10,120,64,28);a.c.clip();
      W.actor?.(a.c,54,157,{look:'coat',dir:'down',phase:s.phase});
      if(s.fished)W.actor?.(a.c,31,154,{look:'kid',dir:'right',phase:s.phase});
      a.c.restore();
    }
    r(12,140,13,8,D);r(13,141,11,6,paper);
    for(let i=0;i<4;i++)line(14+i*2,141,15+i*2,138,D);
    for(let j=0;j<3;j++){
      r(61,139+j*3,10,3,D);r(62,139+j*3,8,2,'#b66246');r(63,139+j*3,6,1,'#eba45e');
    }
    poly(D,-9,121,2,111,39,99,47,99,84,111,97,122,97,126,-9,126);
    const rays=[-9,9,26,43,60,77,96];
    for(let j=0;j<6;j++){
      const x=rays[j],u=rays[j+1];
      const bright=j%2?'#f7c354':'#ed7153',low=j%2?'#d38c43':'#b54546';
      const v=round(43+(x-43)*.72),w=round(43+(u-43)*.72);
      poly(bright,43,100,v,112,x+1,121,u,121,w,112);
      line(v,112,x+1,121,'#994658');line(43,100,v,112,'#ffd18a');
      r(x+1,121,u-x-1,5,low);r(x+1,121,u-x-1,1,paper);
      poly(D,x+1,126,u-1,126,u-4,130,x+4,130);
      poly(low,x+1,125,u-1,125,u-4,128,x+4,128);
    }
    r(40,96,6,5,D);r(41,96,4,2,gold);
    r(84,126,1,7,D);oval(84,135,3,3,D);oval(84,134,2,2,'#82e2c8');p(83,133,paper);
    r(84,136,1,6,D);r(82,140,5,6,'#fbf4c5');r(83,141,3,3,'#da5048');
  }
  function cat(a,t){
    const {r,p,oval,line,poly}=a;
    const fur='#f08b42',lightFur='#ffbd65',stripe='#b45338';
    oval(87,190,14,3,'#211d4388');
    // 先甩尾，尾尖越过木桶时保持身体在前。
    const dx=round(3*sin(t*2)),dy=round(3*cos(t*2));
    line(81,186,72+dx,181,D,4);line(72+dx,181,71+dx,173+dy,D,4);
    line(82,187,73+dx,182,fur,2);line(73+dx,182,72+dx,174+dy,fur,2);
    r(72+dx,174+dy,2,4,paper);r(73+dx,181,3,2,stripe);
    oval(85,181,9,9,D);oval(85,181,8,8,fur);oval(90,181,4,7,'#ffe1a2');
    for(let y of [178,182])r(78,y,5,2,stripe);
    r(80,188,16,3,D);r(81,188,5,2,paper);r(90,188,5,2,paper);
    const h=t%6>4.7?1:0;
    poly(D,81,173+h,81,161+h,87,165+h,92,165+h,98,161+h,98,175+h,95,178+h,84,178+h);
    poly(lightFur,82,172+h,82,163+h,87,167+h,93,167+h,97,163+h,97,174+h,94,177+h,85,177+h);
    r(85,166+h,2,4,stripe);r(88,166+h,2,3,stripe);
    r(89,173+h,9,3,paper);r(95,172+h,3,2,stripe);
    r(89,170+h,2,t%4<.18?1:3,D);r(95,170+h,1,2,D);p(89,170+h,paper);
    r(85,173+h,3,1,stripe);r(98,174+h,3,1,D);
  }

  function floatAndLine(a,s,t){
    const {r,p,line,path,oval,glow}=a;
    const lift=s.fished?5:0,y=round(146+sin(t*2.9)*1.3+max(0,cos(t*1.3))**14*3);
    const x=153+round(1.5*sin(t*1.5));
    // 竿身分段变细，线头和水中的浮漂连在一起。
    const tip=round(121-lift+sin(t*1.8));
    line(104,179,109,153,D,4);line(105,179,110,154,'#cc8350',2);
    line(109,153,113,135-lift,D,3);line(110,153,114,135-lift,'#ffc269');
    r(100,176,13,4,D);r(102,176,8,1,gold);r(104,180,4,6,D);
    line(113,135-lift,132,tip+4,D,2);line(114,135-lift,132,tip+4,'#c17250');
    path(D,132,tip+4,142,tip,151,tip+1);
    line(151,tip+1,x,y-8,'#fff4c4');
    for(let j=0;j<2;j++){
      const f=(t*.79+j*.5)%1,w=round(3+f*10);
      const color=f>.64?s.l.flash[2]+'bd':s.l.flash[0];
      r(x-w,y,round(w*.62),1,color);r(x+w*.35,y+1,round(w*.62),1,color);
      r(x-3,y+round(f*4),7,1,color);
    }
    r(x-1,y-8,3,9,D);r(x,y-8,1,3,gold);r(x-1,y-5,3,2,paper);
    oval(x,y-2,3,3,D);oval(x,y-2,2,2,'#ec4242');r(x-1,y-3,2,1,paper);
    r(x-1,y+2,3,1,'#f28067');p(x+2,y+3,paper);
    if(s.float)glow(x,y-2,8,'#ffee7688');
    if(s.fished){
      for(let i=0;i<4;i++){
        const u=round(132+27*sin(i+t*.53)+i*9),v=round(154+i*2+sin(i+t*2));
        r(u,v,6,2,'#ed7558');r(u-2,v-1,2,3,'#f8b566');p(u+4,v,paper);
      }
      const f=t%4.4;
      if(f<1.15){
        const u=round(119+f*37),v=round(155-23*sin(f*PI/1.15));
        oval(u,v,6,3,D);oval(u,v,5,2,'#f95747');r(u-3,v+1,7,1,paper);
        path('#e74641',u-5,v,u-9,v-3,u-9,v+3,u-5,v);p(u+3,v-1,D);
        p(u-13,v+3,paper);r(u-12,v+4,2,1,paper);p(u-5,v+7,paper);
      }
    }
  }

  function railPlanting(a,s){
    const {r,p,line}=a;
    for(let [x,y,w,h] of [[-5,0,47,42],[26,1,45,23],[60,-2,22,13],
      [0,53,24,30],[472,-2,50,21],[479,47,21,35],[479,94,14,26]])shrub(a,s,x,y,w,h);
    line(5,111,3,22,D,8);line(9,69,36,17,D,5);line(19,46,55,12,D,3);
    line(466,76,478,40,D,4);line(450,19,472,40,D,3);
    for(let [x,y,w,h] of [[12,19,29,17],[35,23,18,14],[68,10,13,8],[8,78,19,23],
      [481,58,17,23],[462,10,27,15],[473,107,15,23]])shrub(a,s,x,y,w,h);
    for(let x of [104,112,125,184,266,273,333,458])for(let i=0;i<9;i++){
      const u=x+a.int(-4,4),y=a.int(151,164);
      line(x,166,u,y,s.l.leaf[a.int(1,3)]);
      if(i%4===0){r(u,y-4,2,5,'#925652');p(u,y-4,gold);}
    }
  }
  function verge(a,s){
    const {r,p,line,int,pick}=a;
    for(let [x,y,w,h] of [[0,244,35,17],[33,262,33,12],[78,271,39,12],
      [405,273,48,15],[473,259,41,22]])shrub(a,s,x,y,w,h);
    for(let i=0;i<53;i++){
      const x=i<24?int(2,60):int(409,479),y=int(242+round(6*sin(x*.01)),265);
      const u=x+int(-7,7);
      line(x,270,u,y,pick(s.l.leaf));
      if(i%2===0)line(x,267,u-4,y+2,s.l.leaf[3],2);
      if(i%3===0){
        r(u-2,y-1,5,2,paper);r(u-1,y-2,2,4,'#ffe6a2');p(u,y,'#ff8325');
      }
    }
  }

  let railCache;
  function railPaint(c,env={}){
    const {done={},flags={}}=env;
    const s={...clockState(env,'morning'),fished:!!done.rod,running:!!done.trn,
      bench:!!flags.rails_bench,float:!!flags.rails_float,people:env.people!==false};
    const key=[s.phase,s.fished,s.running,s.bench,s.people].join('/');
    if(railCache?.key!==key){
      const back=canvas(),land=canvas(),front=canvas();
      hills(pen(back,757),s);viaduct(pen(back,612),s);
      platform(pen(land,319),s);stationEnd(pen(land,623),s);
      railPlanting(pen(land,718),s);stationClock(pen(land),s);stationSeat(pen(land,93),s);
      fishingStand(pen(land),s);verge(pen(front,176),s);
      railCache={key,back:back.canvas,land:land.canvas,front:front.canvas,vehicle:carriage(s)};
    }
    c.save();c.imageSmoothingEnabled=false;
    if(env.layer==='front')c.drawImage(railCache.front,0,0);
    else{
      const t=env.still?2.2:env.t||0;
      const a=pen(c,14);
      c.drawImage(railCache.back,0,0);
      train(a,s,t,railCache.vehicle);
      ripple(a,s,t,82,136,390,26,122);ripple(a,s,t,190,121,46,37,28);
      c.drawImage(railCache.land,0,0);
      floatAndLine(a,s,t);cat(a,t);
      if(s.people)W.actor?.(c,281,167,{look:'worker',dir:sin(t*.8)>.55?'left':'down',phase:s.phase,t});
      a.r(0,0,480,270,s.l.mask);
      if(!s.morning){
        a.glow(55,144,31,'#ffb14948');a.glow(312,105,26,'#ffb33b45');
        a.glow(431,s.running?87:73,20,s.running?'#69ffb150':'#ff794952');
      }
    }
    c.restore();
  }
  scenery.rails={layout:railsLayout,paint:railPaint};
})();
