// 北栈。480 × 270，远岸和岸上各留一层，水、船、人由同一只钟驱动。
(() => {
  'use strict';
  const world = window.QCWorld ||= {};
  world.pierLayout = {
    spawn:[271,221], walk:[19,176,461,249],
    blocks:[[19,176,119,194],[139,176,239,207],[304,176,350,203],[420,176,434,185]],
    spots:{bench:[189,190],gate:[272,167],boat:[231,111],window:[75,149],stools:[319,179],rail:[389,160]}
  };
  const W=480, H=270, horizon=103, rim=165;
  const {round, sin, cos, floor, abs, sqrt, max, min} = Math;
  const ink='#211e45', metal='#443966', cream='#fff0b7';
  const palettes={
    dusk:{
      sky:['#334994','#6a69c0','#bd80cc','#f895b0','#ffbe87','#ffe5a1'],
      cloud:['#ffdaa3','#ffafa3','#d881b1','#8464ad','#6057a3'],
      hills:['#f2929f','#c276a0','#a16794'],
      towers:['#986099','#75558b','#584982','#d57894','#ffb88a','#432f67'],
      river:['#ffae91','#c782b0','#856bb0','#575691','#35407a'],
      ripple:['#ffd2a1','#ff9a8b','#ea99bc','#aca1e3','#675893','#454783'],
      path:['#ffd08e','#fff0ab','#fffacb'], sun:'#fff8c4', halo:'#ffdf90ba',
      ground:['#d89092','#a16687','#715683','#474076','#302d59'],
      leaves:['#24204b','#302b5e','#464075','#785781','#d58982'],
      sunlit:'#ffc58b', shade:'#2920519c'
    },
    night:{
      sky:['#101739','#1e275b','#2f3d86','#5955a0','#895e9d','#d47d9b'],
      cloud:['#f9969f','#995f9e','#684790','#423c7e','#2e3270'],
      hills:['#ae6294','#88548d','#634583'],
      towers:['#504386','#3d376f','#2a2c61','#715184','#de8dac','#211f50'],
      river:['#91578c','#584886','#353e78','#28325e','#182345'],
      ripple:['#f1a193','#9d87bd','#879bec','#6165ac','#333b71','#17224d'],
      path:['#a5b3e0','#d3d4ed','#fff9de'], sun:'#fff8db', halo:'#cadfff6e',
      ground:['#78608d','#504879','#393661','#28274b','#181a3e'],
      leaves:['#161733','#1e2046','#2a305a','#434272','#855c81'],
      sunlit:'#db99a1', shade:'#100f317d'
    },
    morning:{
      sky:['#427db3','#64b4ca','#87cfdb','#b0e0d9','#ffe2b1','#fff0c8'],
      cloud:['#fff9de','#ffeabc','#d9e9e4','#afcddf','#83b3ce'],
      hills:['#c8d5c5','#95bdc0','#78a6b2'],
      towers:['#89abb4','#7594ab','#536d92','#c1c2be','#ffe2ac','#404d79'],
      river:['#fce3b7','#bfced5','#7eb0cb','#5e88ae','#456397'],
      ripple:['#ffebcb','#f2dac8','#c1e2ed','#8cbada','#6596bb','#476a97'],
      path:['#ffdfa5','#fff6ce','#fffce2'], sun:'#fffde3', halo:'#fff0b6a6',
      ground:['#ffd8a6','#c59698','#a07f99','#796a92','#564c7b'],
      leaves:['#203057','#26456a','#3d6878','#5e9379','#bed385'],
      sunlit:'#ffe0a0', shade:'#3231627d'
    }
  };

  // 独立种子，切换旧照不会动桌面、头像或小游戏的随机序列。
  function brush(ctx,seed=716){
    const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    const int=(a,b)=>a+floor(random()*(b-a+1)), pick=a=>a[int(0,a.length-1)];
    function box(x,y,w,h,c){
      ctx.fillStyle=c;
      ctx.fillRect(round(x),round(y),round(w),round(h));
    }
    const pt=(x,y,c)=>box(x,y,1,1,c);
    function line(x,y,u,v,c,width=1){
      const n=max(1,round(max(abs(u-x),abs(v-y))));
      for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,width,width,c);
    }
    function oval(x,y,rx,ry,c){
      for(let j=-ry;j<=ry;j++){
        const r=round(rx*sqrt(1-j*j/(ry*ry)));
        box(x-r,y+j,2*r+1,1,c);
      }
    }
    function poly(c,...p){
      const heights=p.filter((_,i)=>i%2);
      for(let y=Math.ceil(min(...heights));y<max(...heights);y++){
        const xs=[];
        for(let i=0;i<p.length;i+=2){
          const j=(i+2)%p.length;
          if((p[i+1]>y)!==(p[j+1]>y)) xs.push(round(p[i]+(p[j]-p[i])*(y-p[i+1])/(p[j+1]-p[i+1])));
        }
        xs.sort((a,b)=>a-b);
        for(let i=1;i<xs.length;i+=2)box(xs[i-1],y,xs[i]-xs[i-1]+1,1,c);
      }
    }
    function wire(x,y,u,v,sag,c=ink){
      for(let i=x;i<=u;i++){
        const f=(i-x)/(u-x);
        pt(i,y*(1-f)+v*f+4*sag*f*(1-f),c);
      }
    }
    function glow(x,y,r,c){
      const g=ctx.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');
      box(x-r,y-r,r*2,r*2,g);
    }
    function grad(y,h,cols,x=0,w=W){
      const g=ctx.createLinearGradient(0,y,0,y+h);
      cols.forEach((c,i)=>g.addColorStop(i/(cols.length-1),c));
      box(x,y,w,h,g);
    }
    function star(x,y,c,r=2){
      box(x-r,y,r*2+1,1,c);box(x,y-r,1,r*2+1,c);
    }
    return {ctx,box,pt,line,oval,poly,wire,glow,grad,star,int,pick,random};
  }

  // 晚霞沿云底透亮。所有小云瓣共用一条下缘，留出江面上方的空隙。
  function cloud(a,x,y,r,h,colors,depth){
    const {int,box,oval,pick}=a;
    const lobes=[];
    for(let i=0;i<28;i++){
      const dx=int(-r,r), k=1-abs(dx)/r;
      const dy=round(h*k*int(3,9)*.09), w=int(3,9)+round(k*r*.18);
      lobes.push([x+dx,y-dy,w,max(1,round((h-dy)*(.35+k*.55)))]);
    }
    for(let [dx,dy,w,f] of lobes)oval(dx,dy,w+1,f+1,colors[0]);
    for(let [dx,dy,w,f] of lobes)oval(dx,dy-1,w,f,colors[1]);
    for(let [dx,dy,w,f] of lobes)oval(dx-1,dy-2,w-1,f,colors[depth]);
    if(depth>2)for(let [dx,dy,w,f] of lobes)oval(dx-2,dy-4,w-2,f,colors[depth+1]);
    for(let i=0;i<36;i++){
      const dx=int(-r-10,r), dy=int(-3,6);
      box(x+dx,y+dy,int(2,20),1,pick([colors[1],colors[2],colors[0]+'9c']));
    }
  }
  function sky(a,s){
    const {box,pt,oval,grad,glow,star,int,pick}=a;
    const {p,night,morning,port,sx,sy}=s;
    grad(0,horizon,p.sky);
    if(!morning){
      for(let i=0;i<(night?125:33);i++){
        const x=int(1,W-1),y=int(1,night?85:38);
        pt(x,y,pick(['#ffc9cc','#eedff1','#8ea1ee','#ffd8a6']));
        if(i%17===0)star(x,y,p.sun,1);
      }
    }
    cloud(a,35,42,72,22,p.cloud,3);
    cloud(a,105,54,64,12,p.cloud,2);
    cloud(a,458,58,76,28,p.cloud,3);
    cloud(a,361,71,54,12,p.cloud,2);
    cloud(a,port?214:205,66,43,8,p.cloud,2);
    for(let i=0;i<66;i++){
      const y=int(25,89);
      box(int(0,479),y,int(1,27),1,pick([p.cloud[1]+'57',p.cloud[0]+'48',p.cloud[2]+'44']));
    }
    glow(sx,sy,65,p.halo);glow(sx,sy,32,p.halo);
    const r=night?12:morning?14:17;
    oval(sx,sy,r,r,p.sun);
    if(night){
      oval(sx-4,sy-4,11,11,'#444990');
      star(sx+17,sy-10,p.sun);
    }else{
      box(sx-27,sy+5,24,1,p.path[0]);
      box(sx+1,sy+9,26,1,p.path[0]);
      box(sx-14,sy+13,20,1,p.path[0]);
    }
    for(let n=0;n<3;n++)for(let x=0;x<W;x++){
      const y=round(85+n*5+sin((x+13*n)/31)*3+sin(x/9+n)*2+sin(x*.44+n)*.7)+int(0,1);
      box(x,y,1,horizon-y,p.hills[n]);
    }
  }

  function skyline(a,s){
    const {box,pt,line,poly,glow,grad,int,pick}=a;
    const {p,port,night,morning,sx}=s;
    const [haze,side,wall,reflection,rimlight,dark]=p.towers;
    function tower(x,y,w,c,kind=0){
      const lit=x<sx?x+w-4:x, face=x<sx?x+1:x+5;
      box(x,y,w,101-y,c);box(lit,y,4,101-y,reflection);box(x,y,w,1,rimlight);
      if(kind){
        const cap=x+floor(w*.4);
        box(cap-2,y-3,6,3,c);
        box(cap,y-8,1,6,c);pt(cap,y-9,'#ffc28c');
        if(kind===2)box(x+2,y+1,2,95-y,reflection);
      }
      for(let v=y+3;v<98;v+=4){
        if(kind===2)box(x+1,v,w-2,1,haze);
        for(let i=face;i<face+w-6;i+=3){
          const light=int(0,10) < (night?5:morning?1:3);
          box(i,v,kind?2:1,kind===1?2:1,light?pick([rimlight,p.sun,p.cloud[1]]):pick([side,wall,haze]));
        }
      }
    }
    for(let x=-3;x<W;x+=int(7,13))tower(x,int(84,95),int(7,15),pick([haze,side]));
    if(port||s.former){
      for(const [x,y,w] of [[14,62,20],[43,71,18],[86,64,12],[106,71,19],[139,79,16],
        [208,83,13],[350,78,21],[369,69,13],[379,56,15],[410,73,18],[443,63,21]])tower(x,y,w,side,1);
      // 旧岸的吊臂、砖烟囱和三角厂房。
      for(const [x,y,d] of [[156,69,1],[204,73,-1],[356,77,-1]]){
        box(x-1,y-7,3,98-y,wall);
        line(x-14*d,y+2,x+27*d,y-2,wall,2);
        line(x-13*d,y+1,x,y-7,side);line(x,y-7,x+27*d,y-2,side);
        line(x,y+11,x+16*d,y,wall);box(x+22*d,y,1,10,wall);box(x+22*d-1,y+10,3,2,wall);
        box(x-7*d,y+1,6,5,reflection);box(x-7*d+1,y+2,3,2,rimlight);pt(x,y-8,'#ffae81');
      }
      for(const x of [122,128,332]){
        const y=x===128?62:72;
        box(x,y,3,96-y,wall);box(x,y,1,95-y,reflection);
        box(x-1,y-1,5,2,wall);box(x,y+3,3,2,rimlight);
      }
      for(let x=116;x<235;x+=17)poly(wall,x,94,x+16,86,x+16,98,x,98);
    }else{
      for(const [x,y,w,k] of [[11,62,18,1],[35,48,19,1],[76,65,23,1],[109,61,24,2],
        [132,51,15,1],[152,43,15,1],[167,55,17,2],[188,70,20,1],[228,77,12,1],
        [328,67,15,1],[344,52,19,2],[366,63,18,1],[382,44,14,1],[407,55,21,2],[449,65,20,1]]){
        tower(x,y,w,wall,k);
      }
    }
    for(let x=-7;x<W;x+=int(7,18)){
      const y=int(91,99);
      box(x,y,int(8,20),101-y,pick([wall,dark]));box(x,y,10,1,reflection);
      if(x%3===0)box(x+2,y-4,2,4,wall);
      for(let i=0;i<3;i++)box(x+2+i*3,y+2,1,1,pick([reflection,rimlight,p.sun]));
    }
    box(0,100,W,3,dark);box(0,102,W,1,reflection);
    for(let x=0;x<W;x+=int(6,13)){
      box(x,99,1,2,wall);box(x,99,2,1,p.sun);
      if(!morning)glow(x+1,99,4,'#ffb7798a');
    }
    if(!night)glow(sx,92,43,'#ffd48670');
    grad(horizon,rim-horizon,p.river);
    // 远岸的楼和吊臂在水面伸成长短不同的色块。
    for(let i=0;i<90;i++){
      const x=int(0,W),w=int(3,17),h=int(5,42);
      grad(horizon,h,[pick([wall,side,reflection])+'88',dark+'00'],x,w);
    }
    glow(sx,118,46,p.path[0]+(night?'50':'78'));
    for(let i=0;i<210;i++){
      const x=int(0,W),y=int(horizon,rim-1);
      box(x,y,int(2,16),1,pick(p.ripple)+'58');
    }
  }
  function surface(w=W,h=H){
    const c=document.createElement('canvas');
    c.width=w;c.height=h;
    return c.getContext('2d');
  }

  function waves(a,s,t){
    const {box,star,int,random,pick}=a;
    const {p,sx}=s;
    for(let i=0;i<265;i++){
      const j=int(0,60),x=int(-8,479);
      const f=sin(t*(1+j*.017)+x*.4+j);
      // 背风的波纹即使暂时不可见，仍占原来的位置和长度。
      const color=pick(p.ripple),w=int(2,10);
      if(f>-.65)box(x+f*(2+j*.045),horizon+j,w+3*f,1,color+'af');
    }
    for(let i=0;i<135;i++){
      const j=int(0,60),dx=(random()-.5)*(38+j*.85),f=cos(t*2.4+j*.5+i);
      const x=sx+dx+4*f,y=horizon+j;
      const color=abs(dx)>14?p.path[0]:pick(p.path);
      if(f>-.6)box(x-5,y,6+7*f,1,color);
      if(f>.95&&i%4===0)star(x,y,p.sun,1);
    }
    // 碎开的窗灯倒影
    for(const x of [126,161,181,227,279,345,362,388,410]){
      for(let i=0;i<9;i++){
        const f=sin(i+x+t*2.3);
        if(f>-.3)box(x+2*f,104+i*2,2+3*f,1,p.path[0]+'ac');
      }
    }
  }

  function gulls({line,pt},s,t){
    const x=(178+t*7)%570-30,y=46+sin(t*.4)*4;
    for(const [dx,dy,k] of [[0,4,4],[11,-3,3],[22,0,3],[42,-7,2],[54,-4,2]]){
      const u=x+dx,v=y+dy+sin(t*.8+dx),w=round(k*.8*sin(t*4+dy));
      const c=s.night?'#b6a3d7':s.p.towers[5];
      line(u-k,v-w,u-1,v,c);line(u,v,u+k,v-w-1,c);pt(u+1,v+1,c);
    }
  }

  // 栖川渡轮的两层客舱。单独画到小画布，同一份像素也供倒影取样。
  function hull(s){
    const g=surface(146,68);
    g.translate(0,15);
    const {box,pt,line,poly,oval,glow,int,pick}=brush(g,940);
    const rust='#a34559',red='#eb6853',milk=s.night?'#c4b4b2':'#ffe6bb', trim='#e68c70';
    const glass=s.night?'#4d4176':'#674973';
    box(44,-4,11,13,ink);box(45,-2,9,8,red);box(45,1,9,2,milk);box(44,-4,12,2,ink);
    box(84,-11,2,20,ink);box(78,-5,14,1,ink);box(81,-8,8,1,ink);
    line(66,6,84,-8,metal);line(104,6,85,-8,metal);
    box(85,-12,1,2,cream);glow(85,-11,4,'#ff996e8b');
    // 上层驾驶台的斜窗、扶栏和信号灯。
    poly(ink,23,5,105,5,110,20,23,20);
    poly(milk,25,6,104,6,108,19,25,19);
    box(22,4,86,2,ink);box(22,4,85,1,cream);
    for(let i=0;i<9;i++){
      const x=27+i*8;
      box(x,8,6,6,ink);box(x+1,9,5,4,i===7?'#ffba77':glass);box(x+1,9,4,1,trim);
    }
    poly(ink,99,8,104,8,106,14,99,14);line(102,9,103,12,glass,2);
    box(26,16,81,1,red);
    for(const x of [20,109]){
      box(x,12,2,7,ink);box(x,11,2,2,x===20?'#ff6152':'#a0ffdd');
    }
    box(10,18,112,21,ink);box(11,19,110,18,milk);box(8,18,116,2,ink);
    box(8,18,115,1,cream);box(11,20,109,2,trim);
    for(let i=0;i<13;i++){
      const x=14+i*8;
      box(x,23,6,8,ink);
      const c=i===5||i===11?'#79628a':pick(['#ffbe7a','#ffe6a3','#fc9763',glass]);
      box(x+1,24,5,6,c);box(x+1,24,5,1,trim);
      if(s.people&&i%3!==0){
        const dx=x+int(1,3);
        box(dx,26,2,2,metal);box(dx-1,28,4,2,metal);
      }
      if(i===2||i===10)glow(x+3,27,7,'#ff8f4559');
    }
    box(11,32,110,3,red);box(11,35,110,1,cream);
    box(59,22,11,15,metal);box(60,23,9,14,ink);box(61,24,3,11,trim);
    for(const x of [4,9,118,124,130,136])box(x,30,1,8,ink);
    box(1,30,10,1,ink);box(118,30,21,1,ink);
    for(let i=0;i<4;i++)box(125+i*3,32,2,3,trim);
    // 船舷、吃水线、轮胎护舷和两只救生圈。
    poly(ink,0,36,103,36,143,33,139,40,129,47,121,50,12,50,5,46);
    poly(rust,3,39,110,39,139,36,132,43,121,47,12,47,7,44);
    poly(red,4,39,113,39,138,36,134,40,119,43,9,43);
    line(106,36,141,33,cream);box(2,36,105,1,cream);
    box(12,47,111,1,'#ff935f');box(32,40,10,1,milk);
    for(let x of [12,48,87,121]){
      oval(x,41,4,4,ink);oval(x,41,2,2,rust);
      line(x-2,38,x+1,38,'#92759a');box(x,36,1,2,ink);
    }
    for(let x of [24,105]){
      oval(x,34,4,4,rust);oval(x,34,3,3,'#ff7547');
      box(x,31,1,7,cream);box(x-3,34,7,1,cream);oval(x,34,1,1,ink);
    }
    for(const x of [10,62,120,137]){
      pt(x,35,cream);glow(x,35,6,'#ffb54f99');
    }
    return g.canvas;
  }
  function passengers(a,x,y,t){
    const {box,pt,line}=a;
    // 两端敞开的甲板。船头旅客挥手，身边的人扶着栏杆。
    for(const [i,h,coat,hat] of [[14,9,'#b95666',cream],[20,10,'#485276',ink],
      [111,10,'#497f86',ink],[118,8,'#b74d5d','#ffcc78']]){
      const u=x+i,v=y+18-h;
      box(u-2,v+3,5,h-3,ink);box(u-1,v+4,3,h-4,coat);
      box(u-2,v,5,4,ink);box(u-1,v+1,3,3,'#f29965');pt(u,v+1,cream);
      box(u-1,v-1,3,2,hat);box(u-2,v,5,1,hat);
      if(i===118){
        const hand=round(2*sin(t*5));
        line(u+1,v+5,u+4,v+3,coat,2);line(u+4,v+3,u+5+hand,v,'#a64757');
        box(u+4+hand,v-1,2,2,'#ffcf8d');
      }
    }
    for(const i of [10,108]){
      box(x+i,y+14,15,1,ink);
      for(let j=0;j<15;j+=7)box(x+i+j,y+14,1,4,ink);
    }
  }
  function ferry(a,s,t,travel,arrival){
    const {ctx,box,pt,line,oval,glow}=a;
    const x=162+round(333*travel-66*arrival),y=79+round(sin(t*2.3))-round(7*travel+6*arrival);
    if(x>W+20)return;
    // 尾浪和随船移动、被水波切开的倒影。
    for(let i=0;i<18;i++){
      const u=x-(i*7%41)*(1+travel*3)+sin(t*4+i)*5, v=y+49+i%7;
      box(u,v,8+6*travel,1,i%2?s.p.path[2]+'bb':'#9d9cdbb0');
    }
    const alpha=ctx.globalAlpha;
    ctx.save();
    for(let i=0;i<26;i++){
      const dx=round(2*sin(i*.74+t*3)+i*.18*cos(i*2+t*2));
      ctx.globalAlpha=alpha*(.64-i*.021)*(i%4===2?.5:1);
      ctx.drawImage(s.ship,0,63-i*2,146,1,x+dx,y+50+i,146,1);
    }
    ctx.restore();
    for(let i=0;i<7;i++){
      const age=((t*.47+i/7)%1);
      const u=x+49-age*(34+travel*30),v=y-8-16*age+sin(i+t);
      oval(u,v,2+round(age*5),2+round(age*2),age<.38?'#6b568a73':age<.69?'#97689b55':'#ac83ac29');
    }
    ctx.drawImage(s.ship,x,y-15);
    if(s.people)passengers(a,x,y,t);
    for(let i=0;i<12;i++){
      const dy=round(sin(t*4-i*.4)*1.3);
      box(x+84-i,y-10+dy,1,i<9?5:4,'#e74542');
      pt(x+84-i,y-10+dy,'#ffab61');
    }
    line(x+130,y+47,x+141,y+39,s.p.path[2]);
    glow(x+135,y+34,8,'#ffc96499');box(x+134,y+33,3,1,'#fff6c2');
  }
  function promenade(a,s){
    const {box,pt,line,poly,oval,grad,int,pick}=a;
    const {p,sx,lit,night}=s;
    const low=night?'#181b42':'#422e61', light=p.sunlit;
    grad(rim,H-rim,p.ground);
    // 石板向江边收束，斜光落在最后一场阵雨留下的水洼里。
    poly(night?'#e7728035':'#ffae7644',sx-21,166,sx+16,166,355,270,223,270);
    for(const y of [170,179,191,207,228,254]){
      box(0,y,W,1,low+'ad');box(0,y+1,W,1,light+'64');
    }
    for(let i=-10;i<=10;i++){
      const start=239+i*28;
      line(start,166,239+i*62,270,low+'9e');
      line(start+1,166,240+i*62,270,light+'52');
    }
    for(let i=0;i<255;i++){
      const x=int(0,W),y=int(rim,H);
      box(x,y,int(1,9),1,pick([p.ground[1]+'77',low+'70',light+'62']));
      if(i%7===0)pt(x+3,y-1,light+'88');
    }
    for(let [x,y,w] of [[278,191,17],[259,215,32],[307,237,43],[89,239,32],[199,252,23],[435,207,22]]){
      for(let i=0;i<21;i++){
        const v=int(-5,4),u=int(-w,w),hi=abs(u)<w*.55;
        const c=hi?pick([p.path[1]+'ba',p.path[0]+'92',p.sunlit+'81']):p.cloud[1]+'66';
        box(x+u,y+v*(hi?1:.55),int(2,13),1,c);
      }
    }
    // 灯柱、检票口、栏杆的投影。暗处也保留石缝。
    const shadow=p.shade;
    for(let x=-9;x<480;x+=32){
      if(x>248&&x<296)continue;
      const u=x+(x-sx)*.095;
      line(x,168,u,185,shadow,2);
    }
    box(0,184,243,2,shadow);box(296,184,184,2,shadow);
    poly(shadow,419,181,429,180,479,233,479,246);
    poly(shadow,30,170,106,171,115,193,71,224,0,224,0,194);
    poly(shadow,145,195,232,195,218,219,120,219);
    box(130,212,87,2,light+'4c');box(137,216,67,1,light+'62');
    if(lit){
      poly('#f3b88349',365,167,395,167,434,221,353,221);
      oval(391,212,42,7,'#dba28d35');
    }
    // 井盖，沿街排水篦和褪色的黄线。
    oval(376,235,22,8,light+'72');oval(376,234,22,8,low);
    oval(376,234,20,7,p.ground[3]);oval(376,234,16,5,low);
    for(let i=-3;i<=3;i++)box(365+abs(i)*2,234+i*2,22-abs(i)*4,1,p.ground[2]);
    for(let x of [361,391])box(x,233,2,2,ink);
    box(0,253,W,2,light+'81');box(0,256,W,2,ink+'ae');
    grad(258,12,[p.ground[2],p.ground[4],ink]);
    for(let x=-13;x<480;x+=39){
      box(x,258,1,7,ink);
      box(x+2,259,33,1,p.ground[1]);
      if(x===65||x===377)for(let i=0;i<8;i++)box(x+3+i*4,259,2,6,ink);
    }
    for(let i=0;i<23;i++){
      const x=int(0,477),y=int(195,268);
      const c=pick(['#b56a71','#c18177','#875778',light]);
      box(x-1,y+1,4,1,low);box(x,y,3,1,c);pt(x+3,y-1,c);
    }
  }

  function glyph({pt},x,y,c,rows){
    rows.forEach((row,j)=>{
      for(let i=0;i<row.length;i++)if(row[i]==='#')pt(x+i,y+j,c);
    });
  }
  function closure(a,former){
    const {box,pt}=a;
    if(former){
      // 旧日复原图在检票口还没亮起时，只能辨认出夹在铁链上的纸角。
      box(262,140,21,16,ink);box(263,141,19,14,'#d79974');
      box(264,141,17,13,'#ffdb98');box(270,140,5,3,metal);pt(272,141,cream);
      box(267,145,11,1,'#c55751');box(267,148,9,1,'#986173');box(267,150,7,1,'#986173');
      a.poly('#af615b',277,154,281,149,281,154);
      return;
    }
    // 停航牌，沿用旧闸口的固定螺孔。
    box(255,135,34,18,ink);box(256,136,32,15,'#ffda96');
    box(256,151,32,1,'#b36b6b');pt(257,137,metal);pt(286,149,metal);
    glyph(a,259,138,'#8e354b',[
      '..#....#...','..#.#######','.#.........','##...#####.',
      '.#...#...#.','.#...#####.','.#..#######','.#..#.....#',
      '.#...#####.','.#.....#...','.#....##...'
    ]);
    glyph(a,273,138,'#8e354b',[
      '...#....#..','..#...#####','.#####.....','.#.#.#.###.',
      '.#...#.#.#.','######.#.#.','.#...#.#.#.','.#.#.#.#.#.',
      '.#...#.#.#.','.#...#.#.##','#...###..##'
    ]);
  }
  function rail(a,s){
    const {box,pt,line,poly,oval,wire,glow}=a;
    const {p,lit}=s,edge=p.sunlit;
    if(lit){
      box(254,129,34,5,ink);box(255,129,32,1,edge);
      poly(ink,255,132,285,132,296,167,248,167);
      poly('#84557a',257,133,283,133,293,165,250,165);
      for(let i=0;i<=8;i++){
        const y=133+round(i*2.4+i*i*.18),x=round(257-i*.85);
        box(x,y,28+2*(257-x),1,edge);
        box(x,y+1,28+2*(257-x),1,metal);
      }
      for(const [x,u] of [[255,248],[285,295]]){
        line(x,122,x,133,ink,2);line(x,122,u,145,ink,2);
        line(x,122,u,145,edge);line(x,133,u,160,ink,2);
      }
    }
    for(const [left,right] of [[0,249],[295,480]]){
      for(let x=left+8;x<right;x+=16){
        box(x,148,1,18,metal);box(x+1,149,1,16,p.towers[1]);
      }
      for(let x=left+6;x<right;x+=32){
        box(x-1,145,4,23,ink);box(x,146,1,19,p.towers[3]);
        box(x-3,165,8,4,ink);box(x-3,165,8,1,p.towers[3]);
        box(x-2,144,6,3,ink);box(x-1,144,4,1,edge);
      }
      box(left,157,right-left,2,ink);box(left,157,right-left,1,metal);
      box(left,146,right-left,3,ink);box(left,146,right-left,1,edge);
    }
    box(0,165,W,1,edge);
    for(const x of [249,295]){
      box(x-4,138,8,32,ink);box(x-3,141,6,24,metal);box(x-2,141,1,22,p.towers[3]);
      box(x-5,136,10,4,ink);box(x-3,131,6,6,ink);
      box(x-2,132,4,4,lit?'#ff834b':'#915469');box(x-2,132,3,1,lit?cream:'#e48c81');
      if(lit)glow(x,134,10,'#ff86338a');
      box(x-5,165,10,6,ink);box(x-5,165,10,1,edge);
      for(let y of [142,152])box(x-3,y,6,3,lit?'#efa267':'#aa706f');
    }
    if(!lit){
      wire(251,146,293,146,11);wire(251,147,293,147,11);wire(251,146,293,146,11,p.towers[3]);
      box(252,155,40,7,ink);box(253,156,38,5,'#975069');
      for(let x=253;x<288;x+=8)line(x,160,x+4,156,'#fcd695',2);
      box(269,152,5,7,ink);box(270,154,3,4,edge);pt(271,155,ink);
      closure(a,s.former);
    }else{
      box(245,149,13,8,ink);box(246,150,11,4,'#7494a0');
      box(247,151,8,2,cream);box(249,152,6,1,metal);
      for(let x=252;x<293;x+=6)box(x,167,4,2,edge);
    }
    // 栏边的救生圈与麻绳。
    wire(372,147,402,147,12,'#694362');wire(373,147,402,147,12,edge);
    oval(388,155,10,10,ink);oval(388,155,9,9,'#c14851');oval(388,154,8,8,'#ff7953');
    box(386,146,5,18,cream);box(379,153,19,4,cream);
    oval(388,155,6,6,'#983f56');oval(388,155,5,5,ink);oval(388,155,4,4,p.river[4]);
    box(384,157,9,1,ink);
  }
  function bench(a,s){
    const {box,pt,line,poly,oval,int,pick}=a;
    const fresh=s.furniture,shine=s.p.sunlit;
    const wood=fresh?'#c06559':'#a5616b',grain=fresh?'#964554':'#784768';
    oval(185,203,49,3,'#211a4389');
    for(const x of [151,224]){
      box(x,164,4,37,ink);box(x+1,165,1,33,'#795476');
      line(x+1,191,x-4,202,ink,3);line(x+2,192,x+6,200,ink,2);
      box(x-5,203,9,2,ink);box(x-4,203,5,1,'#946074');
      box(x+2,199,8,2,ink);box(x-1,164,6,3,ink);box(x,164,4,1,shine);
    }
    for(let i=0;i<4;i++){
      const y=166+5*i;
      box(143,y,92,5,ink);box(144,y,90,3,wood);box(144,y,90,1,shine);
      for(let j=0;j<9;j++)box(int(147,224),y+int(1,2),int(2,8),1,pick([grain,'#e78b6d']));
      for(let x of [152,225]){box(x,y+1,2,2,metal);pt(x,y+1,'#eeb488');}
    }
    poly(ink,143,185,234,185,239,192,239,197,138,197,138,192);
    poly(fresh?'#f5a06a':'#dc866e',144,185,233,185,237,193,140,193);
    box(143,187,92,1,grain);box(142,190,94,1,grain);box(140,193,98,2,grain);
    box(140,192,97,1,shine);box(144,185,90,1,shine);
    if(!fresh){
      for(let [x,y,n] of [[171,166,5],[214,171,9],[148,181,4],[184,176,7],[194,191,8]]){
        box(x,y,n,1,'#6a4566');box(x+2,y+1,n-3,1,'#a0747d');
      }
    }
    for(let [x,u] of [[139,149],[236,227]]){
      box(x,178,3,16,ink);line(x,178,u,176,ink,2);line(x,178,u,176,shine);
      box(x+1,180,1,8,metal);box(u,176,2,4,ink);
    }
  }

  function ticket(a,side){
    if(side!=='L'&&side!=='R')return;
    const {box,pt,line,poly}=a,x=side==='L'?164:214;
    poly('#693452',x-10,189,x+6,186,x+11,192,x-5,195);
    poly('#ff2339',x-10,188,x+6,185,x+10,191,x-6,194);
    line(x-9,188,x+6,185,'#fff0a3');
    line(x+2,186,x+6,191,'#ffd47f');line(x-6,190,x,189,'#fff0b6');
    box(x-4,191,4,1,'#ffac83');pt(x+6,188,'#8d3050');
  }

  // 站名沿用蓝底搪瓷牌。手排点阵笔画，在不同系统字体下也保持原位。
  function sign(a,s){
    const {box,pt,line,glow}=a;
    const on=s.landing,c=on?'#fff7c9':'#e9cbb2';
    for(let x of [45,86]){
      box(x,67,4,35,ink);box(x+1,68,1,33,metal);
    }
    box(33,70,69,30,ink);box(34,71,67,27,on?'#eeb583':'#9c7387');
    box(35,72,65,25,ink);box(36,73,63,23,on?'#1a5481':'#315171');
    box(36,73,63,2,on?'#5b91a7':'#61798f');
    box(40,93,55,1,on?'#9bd3cd':'#8e98a0');
    for(let [x,y] of [[38,76],[96,76],[38,93],[96,93]])pt(x,y,c);
    // 北
    box(51,77,2,14,c);box(45,81,7,2,c);line(45,89,51,86,c,2);
    box(55,77,2,13,c);box(56,89,6,2,c);box(60,86,2,4,c);
    line(56,83,60,79,c,2);
    // 栈
    box(72,77,2,14,c);box(69,80,8,2,c);line(72,82,69,87,c,2);
    line(73,82,75,85,c,2);
    glyph(a,77,77,c,[
      '...##..#....','...##...#...','...##.......','...##..####.',
      '########....','...##.......','....##...###','##########..',
      '....##..##..','.....####...','.....###....','....#####..#',
      '..###...####','##.......##.'
    ]);
    if(on){
      box(39,69,56,2,ink);box(40,70,54,1,cream);glow(65,72,25,'#ffe68152');
    }else{
      for(const [x,y] of [[39,81],[42,93],[89,73],[93,74],[97,87]]){
        box(x,y,2,1,'#885869');pt(x,y+1,'#b07a76');
      }
    }
  }

  function clerk(a,lean){
    const {ctx,oval,box,pt,poly,line}=a;
    ctx.save();ctx.translate(round(lean*2),0);
    oval(74,144,6,6,ink);box(68,143,12,6,ink);
    box(71,143,8,7,'#ffb56e');box(71,142,4,2,ink);
    box(73,149,4,4,'#dc8260');pt(73+lean,145,ink);pt(77+lean,145,ink);
    poly(metal,65,157,67,152,73,150,75,153,77,150,83,152,85,157);
    line(70,151,74,155,cream);line(79,151,75,155,cream);
    ctx.restore();
  }
  function booth(a,s){
    const {box,pt,line,poly,grad,glow,oval,int,pick}=a;
    const {open,p,night}=s, edge=p.sunlit;
    const wall=open?'#996178':'#70547b', trim=open?'#da866e':'#95647c';
    // 侧墙和横向木板。
    box(17,109,94,81,ink);box(20,110,24,76,metal);box(43,111,65,75,wall);
    for(let y=121;y<186;y+=5){
      box(20,y,22,1,'#2d2854');box(44,y,64,1,'#563663');box(45,y+1,63,1,trim);
    }
    for(let x of [18,39,105]){
      box(x,111,5,77,ink);box(x+2,111,2,76,trim);box(x+4,111,1,76,edge);
    }
    box(17,185,95,5,ink);box(18,185,92,1,trim);box(42,187,64,1,metal);
    box(15,189,99,4,ink);box(16,189,97,1,edge);box(17,190,95,1,metal);
    // 侧窗的班次表、蓝白陶瓷牌和手写钉单。
    box(23,128,15,27,ink);box(24,129,13,25,open?'#f7bf88':'#b08a92');
    box(25,130,11,4,open?'#b14a56':'#695371');
    for(let i=0;i<5;i++){
      const y=136+i*3;
      box(25,y,4,1,metal);box(31,y,int(2,5),1,metal);
    }
    box(25,160,10,7,ink);box(26,161,8,5,'#516d96');
    for(let x of [27,29,32])box(x,162,1,3,cream);
    // 售票窗口。
    box(47,123,55,39,ink);box(48,124,53,35,trim);box(49,125,51,33,ink);
    if(open){
      grad(126,30,night?['#b04159','#ff9762','#ffd480']:['#bb625c','#ffac69','#ffdf91'],50,49);
      box(50,126,49,3,'#aa505c');box(54,128,41,2,cream);
      glow(74,133,28,'#ffde6485');
      box(51,138,14,2,'#8b4254');box(53,133,3,5,'#cc645b');box(57,134,6,4,'#86465a');
      box(55,143,7,10,metal);box(56,144,5,6,'#ad6673');
      box(85,133,12,13,'#fbe7a4');box(85,133,12,3,'#d96452');
      for(let x=87;x<96;x+=3)for(let y=138;y<145;y+=2)pt(x,y,'#a36564');
      if(s.people&&!s.opening)clerk(a,0);
      for(let x of [63,84]){
        box(x,128,2,29,metal);box(x+1,128,1,29,trim);
      }
      box(88,151,8,6,'#ab4c57');box(87,150,9,2,cream);box(90,152,2,4,'#f29a64');
      box(50,154,12,2,'#784567');box(52,153,9,1,cream);
    }else{
      grad(126,31,['#332e5b','#66567b','#835f79'],50,49);
      for(let y=128;y<155;y+=3){
        box(50,y,49,1,'#373459');box(50,y+1,49,1,'#987d94');
      }
      box(71,154,8,3,ink);box(72,154,6,1,trim);
      box(61,134,22,15,ink);box(61,133,21,15,'#e4bd9e');
      box(63,135,17,3,'#a8515a');box(63,140,12,1,'#825874');box(63,142,15,1,'#825874');
      box(73,145,6,1,'#825874');box(60,132,4,2,'#d2926a');box(79,132,4,2,'#d2926a');
      // 关窗后留在外侧玻璃里的红票票样。
      box(84,137,15,11,ink);box(85,138,13,9,'#f6c38c');box(86,139,11,7,'#d74347');
      box(87,143,6,1,cream);box(88,142,4,1,cream);pt(89,141,cream);
      box(94,140,1,5,'#ff9b72');pt(95,141,cream);pt(95,143,cream);
      line(85,143,90,138,'#fff8db75');
    }
    box(45,157,59,5,ink);box(46,157,57,1,edge);box(47,158,55,2,trim);
    box(51,162,3,5,metal);box(95,162,3,5,metal);
    for(let i=0;i<21;i++){
      const x=int(46,102),y=int(170,183);
      box(x,y,int(1,5),1,pick([metal,trim,wall]));
    }
    box(65,166,19,11,ink);box(66,167,17,9,'#62516f');
    for(let y of [168,171,174])box(68,y,13,1,ink);
    // 双坡瓦顶下的红白遮阳棚。停航后只剩折起的棚布。
    sign(a,s);
    poly(ink,10,111,24,97,104,97,119,111,119,117,10,117);
    poly('#504574',12,111,25,98,103,98,116,111);
    for(let x=26;x<104;x+=5){
      const u=x+round((x-65)*.36);
      line(x,99,u,110,'#312853',2);line(x+1,99,u+1,110,'#826282');
    }
    box(22,97,85,3,ink);box(23,97,84,1,edge);
    box(10,110,109,7,ink);box(11,110,107,1,edge);box(13,112,103,2,'#71547a');
    box(12,114,104,1,'#48345d');box(17,117,93,5,'#28214e9c');
    if(open){
      for(let i=0;i<8;i++){
        const x=42+i*8;
        const c=i%2?'#f38965':'#ffdc93';
        poly(c,x,116,x+7,116,x+9,122,x,122);
        box(x,122,8,3,ink);box(x+1,122,6,2,i%2?'#ae4359':'#e4996a');
      }
    }else{
      box(42,116,67,5,ink);box(43,117,65,2,p.towers[3]);
      for(let x=47;x<106;x+=8)box(x,116,2,5,metal);
    }
    // 电表、走线和门口暖灯。
    line(16,115,16,151,ink,2);box(12,143,8,11,ink);box(13,144,5,8,'#68567b');box(14,145,3,3,cream);
    box(110,116,2,8,ink);box(106,122,10,3,ink);
    box(107,125,8,10,ink);box(108,125,6,8,open?'#ffbc5e':'#8d677a');
    box(109,125,3,6,open?cream:'#ad7a7c');box(107,129,8,1,trim);
    if(open){
      glow(111,128,17,'#ffbb5088');glow(74,153,32,'#ffb45b56');
    }
  }
  // 售票亭背后伸出半间候船室。乙机的镜头朝向长椅，窗扣压在短挡雨板上方。
  function rearWindow(a,s){
    const {box,pt,line,poly,grad,glow,oval}=a;
    const edge=s.p.sunlit,timber='#794057',lintel='#ae645f';
    box(105,110,54,60,ink);box(106,112,51,56,timber);
    for(let y=114;y<167;y+=5){
      box(110,y,48,1,'#422c55');box(111,y+1,47,1,lintel)
    }
    // 屋顶向江边压低两道瓦。横梁在窗框的玻璃上投下阴影。
    poly(ink,105,98,151,98,161,107,161,112,106,112);
    poly('#71547c',106,100,150,100,159,108,106,108);
    for(let x=112;x<151;x+=6){
      line(x,100,x+5,107,ink,2);line(x+1,100,x+6,107,'#b07787')
    }
    box(105,97,48,3,ink);box(106,97,46,1,edge);
    box(110,107,52,5,ink);box(111,108,50,1,edge);
    box(114,112,43,4,'#43234d');box(114,116,42,1,edge);
    box(116,118,40,40,ink);box(117,119,38,38,'#ce755a');box(118,120,36,37,ink);
    grad(121,34,['#bc525d','#fa9455','#ffdc85'],119,34);
    box(119,121,34,3,'#8c4051');box(120,124,32,1,cream);
    glow(134,138,19,'#ffda6a65');
    for(let x of [121,149]){
      box(x,125,2,29,'#874456');box(x+1,125,1,28,'#e88a56')
    }
    line(130,126,121,140,'#fff1b77a');line(132,126,124,138,'#fff1b77a');
    // 取景器、肩扛式乙机、镜头遮光罩和架脚。
    for(const x of [125,134,144]){
      line(134,144,x,157,ink,2);line(135,145,x+1,155,metal)
    }
    box(131,143,9,3,ink);line(132,143,124,147,ink,2);
    box(124,132,18,11,ink);box(125,133,15,7,'#334168');
    box(126,130,2,3,ink);box(127,129,9,2,ink);box(134,129,2,5,ink);
    box(124,135,3,3,metal);box(122,133,3,4,ink);
    box(127,133,10,1,'#83abba');box(128,136,5,3,'#142445');
    box(136,136,2,2,'#ff5040');pt(137,136,'#ffeba7');
    box(141,134,5,7,ink);box(143,135,2,5,'#777697');
    poly(ink,145,134,151,131,151,144,145,141);
    oval(151,137,2,6,ink);oval(151,137,1,4,'#3ca9b5');
    box(151,134,1,3,'#ddfff1');pt(150,139,'#ffbe82');
    // 下沿的黑板和铜窗扣。
    box(115,155,44,5,ink);box(116,155,42,1,'#df8261');box(116,157,42,1,'#46293d');
    box(154,143,4,10,ink);box(155,144,2,8,'#d2844f');
    box(147,147,11,4,ink);box(148,147,9,2,'#dd945c');box(149,147,5,1,'#ffcf82');
    pt(155,145,cream);pt(155,151,cream);box(113,167,45,1,edge)
  }

  // 栈桥另一侧的小广播间。玻璃后是双盘机和交班的两支话筒。
  function radioRoom(a,s){
    const {box,pt,line,poly,oval,grad,glow,wire}=a,edge=s.p.sunlit;
    wire(381,94,419,76,8,metal);wire(381,95,419,77,12,ink);
    box(335,98,48,67,ink);box(337,102,44,61,'#4c5273');
    for(let y=144;y<163;y+=5){
      box(337,y,44,1,ink);box(337,y+1,44,1,'#836a82')
    }
    box(333,163,53,5,ink);box(334,163,51,1,'#c68675');
    poly(ink,331,99,338,91,379,91,387,99,387,103,331,103);
    poly('#694977',334,99,339,93,378,93,384,99);
    for(let x=340;x<379;x+=5)line(x,93,x+round((x-358)/5),98,ink,2);
    box(338,91,42,1,edge);box(332,99,54,1,edge);box(334,101,50,1,'#6e4a6b');
    box(337,104,44,41,ink);box(338,105,42,39,'#be6f5f');box(339,106,40,37,ink);
    grad(107,34,['#733452','#ee724d','#ffcb6f'],340,38);
    box(346,108,25,3,ink);box(347,110,23,2,cream);
    box(351,112,16,1,'#ffe182');glow(359,116,23,'#ffe177ad');
    // 窄桌右侧的两支话筒一高一低，开关弹回时桌沿的小红灯熄灭。
    for(const [x,y] of [[370,122],[375,118]]){
      box(x,125,1,14,ink);box(x-2,137,5,2,ink);
      box(x-1,y,3,10,ink);box(x-2,y+1,5,7,ink);
      for(let i=0;i<3;i++)box(x-1,y+2+i*2,3,1,'#978298');
      pt(x-1,y+1,'#fff0bc')
    }
    box(341,119,27,21,ink);box(342,120,25,18,'#62415b');
    box(343,121,23,13,'#2c2a52');box(343,134,23,1,'#be7762');
    box(344,136,7,2,'#ffc176');pt(347,136,ink);
    for(let x=354;x<=360;x+=3)box(x,136,2,2,'#ccb0a0');
    box(364,136,2,2,s.port?'#39283e':'#ff3e3b');
    box(370,134,7,3,ink);line(373,134,s.port?371:375,131,metal,2);
    box(336,140,48,5,ink);box(337,140,46,1,edge);box(337,141,46,2,'#a85c61');
    box(351,148,15,11,ink);box(352,149,13,9,'#6f5b77');
    for(let y=150;y<=156;y+=2)box(354,y,9,1,ink);
    if(!s.port)glow(365,137,5,'#ff4b3270');
    // 旧底片没有凳子时，最后一张只留下门外的引路灯。
    if(s.doorLight){
      box(326,105,11,3,ink);box(327,105,9,1,edge);line(330,107,335,112,ink,2);
      box(325,106,3,8,ink);box(326,107,1,5,metal);
      oval(327,119,5,7,ink);oval(327,119,4,6,'#ff8b46');oval(327,118,3,5,'#ffe987');
      box(326,116,2,6,'#ffffdb');box(323,118,9,1,'#a14b43');box(325,125,5,2,ink);
      poly(ink,320,114,325,110,329,110,334,114,334,116,320,116);
      box(321,114,12,1,'#d99268');glow(327,119,14,'#ffbb5caa')
    }
  }
  function spools(a,t){
    const {box,oval,pt}=a;
    for(const x of [349,360]){
      oval(x,127,5,5,ink);oval(x,127,4,4,'#ffe096');oval(x,127,3,3,'#d78863');
      for(let i=0;i<3;i++){
        const theta=t*2.2+i*Math.PI*2/3;
        box(x-1+round(2*cos(theta)),126+round(2*sin(theta)),2,2,'#563753')
      }
      pt(x,127,cream);pt(x-1,123,'#fff6cf')
    }
  }
  function pole(a,s){
    const {box,pt,line,poly,wire,oval,glow}=a;
    const edge=s.p.sunlit;
    for(let i=0;i<3;i++){
      wire(-12,-45+i*10,426,5+i*10,32+i*2);
      wire(426,5+i*10,485,-19+i*5,6);
    }
    wire(-2,18,130,-21,17);wire(-2,14,120,-26,13);
    box(423,-2,7,181,ink);box(423,0,1,181,'#8f6488');box(426,0,2,177,'#352851');
    box(420,164,13,17,ink);box(421,165,2,14,metal);box(418,180,17,4,ink);
    box(418,180,16,1,'#835879');
    for(let y of [6,17,27]){
      box(408,y,36,3,ink);box(409,y,34,1,metal);
      for(let x of [411,419,432,440]){
        box(x,y-4,2,4,ink);box(x-1,y-4,4,1,'#725079');
      }
    }
    for(let x of [413,430]){
      box(x,34,10,17,ink);box(x+1,36,8,12,metal);
      box(x+2,36,2,10,'#745782');box(x-1,34,12,2,ink);box(x-1,48,12,2,ink);
    }
    wire(416,49,433,49,12);wire(419,49,438,49,15);
    box(418,83,6,3,ink);box(419,90,8,2,ink);
    // 清场后才关的右上角路灯。
    line(425,80,392,55,ink,3);line(425,76,393,54,'#855579');
    box(376,53,50,3,ink);box(377,53,47,1,metal);
    poly(ink,358,60,367,53,386,53,395,60,395,62,358,62);
    box(367,54,18,2,'#584473');box(361,62,31,2,s.lit?'#ff934e':'#bf8986');
    box(363,63,27,2,s.lit?'#fffac1':'#efd29d');
    glow(376,64,s.lit?31:15,s.lit?'#ffb04395':'#ffb46359');
    if(s.lit){
      box(367,64,19,2,'#ffffd6');glow(376,65,15,'#fff5a687');
      poly('#ffe0a519',362,65,391,65,427,154,329,154);
    }
    if(s.port){
      // 向候船区伸出的喇叭。
      box(410,88,14,4,ink);box(410,91,2,6,ink);box(406,95,11,8,ink);
      poly(ink,395,92,409,96,409,101,395,107);
      poly('#9e7186',396,94,408,97,408,100,396,105);
      oval(395,99,3,8,ink);oval(395,99,2,6,metal);pt(394,98,edge);
      wire(414,100,424,108,10);
    }else{
      box(417,96,9,9,ink);box(419,98,5,5,metal);
      box(419,98,3,1,edge);
    }
    box(423,121,7,15,'#e3b592');box(423,123,7,2,'#ad5872');
    for(let y=127;y<134;y+=2)box(424,y,4,1,metal);
    box(423,144,7,8,'#8e627e');box(423,145,7,3,'#463458');
    box(423,157,7,3,edge);
  }

  function stall(a,s){
    const {box,pt,oval,line,poly,glow}=a;
    if(!s.open)return;
    for(let x of [440,476]){
      box(x,132,3,46,ink);box(x+1,133,1,40,'#865d71');
      oval(x+2,181,4,4,ink);oval(x+2,181,2,2,'#795776');
    }
    box(436,154,45,25,ink);box(438,157,41,18,'#328098');
    box(438,158,41,6,'#66b7b6');box(438,172,41,3,'#2f4d77');
    box(436,154,44,2,'#ffd698');box(445,161,25,11,ink);box(446,162,23,9,'#ffc37d');
    // 冰棍与汽水瓶
    for(const x of [449,456,463]){
      box(x,163,4,6,x===456?'#f77d57':'#fff6d4');box(x+1,169,1,2,'#9c4f52');
      pt(x+1,164,'#fff8d4');
    }
    for(const x of [446,451,456]){
      box(x+1,144,2,5,ink);box(x,147,4,7,ink);box(x+1,148,2,5,'#70c6ac');
      box(x,149,4,2,x===451?'#e46552':'#ffda81');
    }
    box(464,142,9,12,ink);box(465,143,7,10,'#d34c52');box(466,144,2,8,'#fc8053');
    box(464,141,9,3,'#ffe1a7');box(466,139,5,2,ink);
    poly(ink,431,134,444,121,473,121,486,134,486,137,431,137);
    for(let i=0;i<6;i++){
      const x=444+5*i,u=433+9*i;
      poly(i%2?'#f07856':'#ffcd85',x,122,x+4,122,u+8,134,u,134);
      box(u,134,8,4,i%2?'#b74c58':'#ea9161');box(u+1,138,6,1,ink);
    }
    box(457,116,3,6,ink);pt(458,116,cream);
    if(s.lit)glow(459,142,20,'#ffcf7656');
  }

  // 大簇轮廓之外单独点亮叶尖。
  function leaves(a,s,x,y,r,flowers=false){
    const {box,pt,oval,int,pick,random}=a,cols=s.p.leaves;
    oval(x,y,round(r*.83),max(1,round(r*.54)),cols[1]);
    for(let i=0;i<r*6;i++){
      const k=sqrt(random())*r,f=random()*6.28;
      const u=round(x+cos(f)*k),v=round(y+sin(f)*k*.68);
      const c=cols[max(0,min(4,floor(1.12+(y-v)*2.7/r+random()*1.55)))];
      const d=int(1,4);
      box(u,v,d,2,c);box(u+1,v-1,d,1,c);pt(u+4,v+2,c);
      if(flowers&&int(0,13)===0){
        const color=pick(['#ee796f','#f29792','#ffd485','#ae91de']);
        box(u,v,2,2,color);pt(u+1,v,cream);
      }
    }
  }
  function trees(a,s){
    const {line,box,pt}=a;
    for(let [x,y,r] of [[2,10,52],[48,1,36],[80,6,21],[23,44,29],[-9,80,22],[467,17,25],
      [482,57,31],[479,100,26],[465,111,16],[-1,144,27],[473,150,28]])leaves(a,s,x,y,r);
    line(3,175,14,67,ink,12);line(11,85,8,10,ink,8);
    line(14,73,42,29,ink,5);line(40,32,72,12,ink,3);line(51,27,57,11,ink,2);
    line(476,135,470,64,ink,7);line(472,82,452,47,ink,3);
    line(478,108,450,77,ink,3);
    for(let [x,y,r] of [[7,26,29],[36,7,30],[70,2,21],[100,-3,12],[39,40,17],
      [4,69,19],[453,6,19],[479,48,27],[473,91,16],[454,81,11]])leaves(a,s,x,y,r);
  }
  function bankPlants(a,s){
    const {line,box,pt}=a;
    if(!s.landing){
      for(let [x,y,r] of [[21,113,13],[19,123,8],[19,132,5],[96,113,7],[101,116,5]])leaves(a,s,x,y,r);
      line(19,124,24,142,s.p.leaves[2]);box(23,138,2,2,s.p.leaves[3]);pt(23,142,s.p.leaves[2]);
    }
    for(const [x,y,r] of [[-2,171,24],[6,182,18],[21,191,13],[32,189,9],
      [107,189,11],[117,185,9],[126,187,6],[466,187,10],[481,191,14]])leaves(a,s,x,y,r,true);
    if(!s.open)for(const [x,y,r] of [[453,171,18],[474,162,23],[448,181,11]])leaves(a,s,x,y,r);
    if(!s.lit){
      for(const [x,y,r] of [[243,169,6],[298,166,8],[301,171,4],[409,168,6]])leaves(a,s,x,y,r);
    }
  }

  function stools(a,x,y){
    const {box,line,pt}=a;
    for(let d of [-1,1]){
      line(x+6*d,y-34,x+8*d,y-2,ink,2);line(x+6*d,y-14,x+8*d,y-2,'#c94a4b');
      box(x+8*d,y-9,2,3,cream);
      box(x+8*d-1,y-2,4,2,ink);
    }
    line(x-7,y-6,x+8,y-6,ink,2);line(x-7,y-6,x+8,y-6,'#ed7156');
    for(let i=0;i<8;i++){
      const v=y-39+i*4;
      box(x-8,v,18,4,ink);box(x-7,v,16,3,'#ad374d');box(x-7,v,16,1,'#ff9270');
      box(x-6,v+1,2,2,'#f35d49');pt(x+6,v+1,'#ff7048');
    }
    box(x-6,y-40,14,1,ink);box(x-4,y-39,10,1,'#ffd08a');
  }
  function carrier(a,t,walking=false){
    const {box,pt,poly,oval,line,ctx}=a;
    // 顶起一摞塑料凳，再换手。脚跟和凳脚各有自己的支点。
    const f=(1-cos(t*2.4))*.5, lift=round(3*f), lean=round(f);
    oval(328,201,24,3,'#201538aa');
    if(walking){
      for(const d of [-1,1]){
        const x=333+d*round(6*cos(t*5.5)),y=198-round(3*max(0,d*sin(t*5.5)));
        line(333+3*d,185,x,y,ink,5);line(334+3*d,190,x+1,y,'#56456f');
        box(x-5,y,10,4,ink);box(x-4,y+1,6,1,'#bc7e84');
      }
    }else{
      box(331,185,6,14,ink);box(341,184,6,13,ink);
      box(326,198,11,4,ink);box(339,196,10,4,ink);
      box(327,199,6,1,'#bc7e84');box(340,197,6,1,'#ac737e');
      box(333,192,2,5,'#57456d');box(344,188,2,6,'#57456d');
    }
    ctx.save();ctx.translate(-lean,-lean);
    const yellow='#ffcf26',lit='#fff581',shade='#db7827';
    poly(ink,325,169,329,163,342,164,346,170,351,189,345,192,324,191,325,181,318,182,316,175);
    poly(shade,327,168,330,165,341,165,344,170,349,188,345,190,326,189,327,177,319,180,318,176);
    poly(yellow,326,171,332,166,340,168,343,173,344,181,347,188,328,188,329,176,320,179,319,175);
    line(328,185,347,186,'#fffce5',2);line(340,176,344,182,'#f99f2b',2);
    line(331,181,330,184,lit);line(344,174,345,178,lit);
    // 帽檐下只露出侧脸，保留旧图的朝向。
    poly(ink,326,153,331,149,340,149,344,153,346,162,343,168,334,170,325,165);
    poly(yellow,327,154,332,150,340,151,343,155,344,162,341,167,335,168,327,164);
    poly(lit,327,155,332,151,339,151,342,155,332,154,328,158);
    poly(shade,334,166,340,162,343,158,344,164,341,167,335,168);
    poly('#442740',326,156,334,159,332,166,326,163);
    box(326,159,4,4,'#e89157');box(326,159,3,3,'#ffbe78');pt(327,160,ink);
    line(329,156,337,158,'#ffec57');
    ctx.restore();
    stools(a,317-lean,198-lift);
    line(333-lean,171-lean,326-lean,179-lift,ink,5);
    line(333-lean,171-lean,326-lean,178-lift,yellow,4);
    line(331-lean,171-lean,326-lean,176-lift,lit,2);
    box(323-lean,177-lift,5,4,ink);box(323-lean,177-lift,4,3,'#ffb370');box(324-lean,177-lift,3,1,cream);
  }

  // 片头在窗口的近侧挂一面「票」字牌。先抬离挂钩，再把牌收入柜台下。
  function closeTicketWindow(a,t){
    const {ctx,box,line,pt}=a;
    const reach=min(1,max(0,(t-4.1)/1.1)),down=min(1,max(0,(t-5.5)/2));
    const lift=min(1,max(0,(t-5.1)/.4));
    const x=round(84+2*lift-14*down),y=round(134-3*lift+28*down);
    clerk(a,reach*(1-down));
    if(down===1)return;
    ctx.save();ctx.beginPath();ctx.rect(63,126,40,31);ctx.clip();
    line(x+2,y,x+8,y-5,ink);line(x+8,y-5,x+13,y,ink);
    box(x,y,16,16,ink);box(x+1,y+1,14,14,'#ffdc8e');box(x+2,y+2,12,12,'#ae3446');
    glyph(a,x+3,y+3,cream,[
      '##########','...#..#...','.########.','.#.#..#.#.','.########.',
      '..........','.########.','..........','##########','..#..#.#..','.#..##..#.'
    ]);
    if(reach>0){
      const u=round(77+(x-77)*reach),v=round(154+(y+7-154)*reach);
      line(79,151,u-2,v,metal,4);line(80,151,u-1,v,cream);
      box(u-1,v,4,4,ink);box(u,v,3,3,'#ffac65');pt(u,v,cream);
    }
    ctx.restore();
  }
  function commuter(a,x,y,t,coat,bag,walking,kid=false){
    const {ctx,box,oval,line,pt}=a;
    const step=walking?round(3*sin(t*6)):2;
    ctx.save();ctx.translate(round(x),round(y));
    oval(0,-1,7,1,'#231d427e');
    for(const d of [-1,1]){
      const foot=d*step;
      line(2*d,-7,foot,-2,ink,2);box(foot-2,-2,4,2,ink);
    }
    ctx.translate(0,(kid?3:0)-(walking&&abs(step)<2?1:0));
    box(-5,-16,10,10,ink);box(-4,-15,8,8,coat);box(-3,-14,1,6,'#ffd597');
    box(-6,-15,3,7,ink);box(-5,-14,2,5,coat);
    oval(-1,-20,5,5,ink);box(-6,-21,10,6,ink);box(-5,-20,5,4,'#f5a16d');
    if(!walking){
      box(-5,-20,6,4,ink);box(-5,-20,8,2,'#42335c');
      box(-4,-18,6,1,'#392951');pt(-6,-18,'#d78365');pt(3,-18,'#d78365');
      line(-4,-14,2,-9,'#714259');box(-3,-16,6,1,'#ffcf94');
    }else pt(-4,-19,ink);
    box(-4,-23,6,1,'#8a5880');box(-1,-25,3,1,'#dc8e79');
    if(kid){
      box(-6,-24,10,3,'#ec684a');box(-8,-22,10,1,cream);
      box(0,-14,6,6,ink);box(1,-13,4,4,bag);box(2,-12,2,1,cream);
      if(!walking&&t>9.7&&t<13.4){
        const u=8+round(2*sin(t*6));
        line(5,-13,u,-19,ink,3);line(5,-13,u,-19,coat,2);
        box(u,-21,3,3,'#ffc280');box(u+1,-23,1,2,cream);
      }
    }else{
      const swing=walking?round(1.5*cos(t*6)):0;
      line(3,-15,4+swing,-8,ink,2);box(4+swing,-10,2,2,'#fac286');
      box(1+swing,-8,9,6,ink);box(2+swing,-7,7,4,bag);box(4+swing,-7,1,4,cream);
    }
    ctx.restore();
  }
  function closingTime(a,s,t,{still,name}){
    if(!s.people)return;
    closeTicketWindow(a,t);
    // 挥过手之后，三个人先后沿栏杆向西走。
    for(const [delay,start,end,y,coat,bag,kid] of [
      [6.1,259,126,174,'#8ca6c1','#c87949',false],
      [6.7,274,145,177,'#de5a64','#4aa9aa',true],
      [7.3,290,165,175,'#4b9396','#c25348',false]
    ]){
      const u=max(0,t-delay),d=min(start-end,u*16);
      commuter(a,start-d,y,t+delay,coat,bag,u>0&&d<start-end,kid);
    }
    // 黄雨衣经过更靠江的一侧。先在原生像素格上画好手脚和凳子，再缩到岸边人物的远近比例。
    const g=s.walker,walking=!still&&t<14.5;
    g.clearRect(0,0,50,58);g.save();g.translate(-304,-147);
    carrier(brush(g),t,walking);
    g.restore();
    // 北栈片头在 10.3 秒按快门，搬凳子的人正走到路灯下。车窗录像沿用自己的节拍。
    const pace=name==='opening'?6.6:13.2;
    const x=still?328:round(441-min(14.5,t)*pace),y=round(187-min(14.5,t)*.4);
    a.ctx.drawImage(g.canvas,x-18,y-41,36,42);
  }

  // 缓存最近的两种岸景，供新旧照片叠印。时钟、票的位置和离岸进度均不进缓存。
  const cache=new Map();
  function scene({phase='dusk',level,year=2023,people=true,intro=false,evidence=null,fromWindow=false}){
    level=level??(year===2008?6:0);
    const has=i=>level>=i&&(!evidence||!!evidence[i]);
    const former=year===2008,opening=former&&intro&&has(6)&&has(2);
    const key=[phase,level,people,former,opening,fromWindow,evidence?evidence.map(Number).join(''):''].join('/');
    if(cache.has(key))return cache.get(key);
    const night=phase==='night',morning=phase==='morning';
    const s={
      p:palettes[phase]||palettes.dusk,level,night,morning,people,former,opening,
      landing:has(1),furniture:has(2),open:has(3),lit:has(4),port:has(5),carrier:people&&has(2)&&has(6),
      doorLight:has(6)&&!has(2),
      sx:301,sy:night?57:morning?54:71
    };
    const far=surface(),land=surface(),front=surface(W,32);
    sky(brush(far),s);skyline(brush(far,670),s);
    promenade(brush(land,841),s);
    if(s.lit)radioRoom(brush(land),s);
    rail(brush(land),s);trees(brush(land,29),s);pole(brush(land),s);
    if(s.open&&!fromWindow)rearWindow(brush(land),s);
    booth(brush(land,82),s);stall(brush(land),s);bankPlants(brush(land,37),s);
    if(opening&&people){
      const seat=surface(118,51);
      seat.translate(-130,-157);bench(brush(seat,68),s);
      s.seat=seat.canvas;s.walker=surface(50,58);
    }else bench(brush(land,68),s);
    if(s.furniture&&!s.carrier){
      const a=brush(land);
      a.oval(319,200,14,2,'#201538aa');stools(a,319,200);
    }
    const a=brush(front,997);
    for(const [x,y,r] of [[0,23,26],[35,33,21],[62,34,12],[412,33,11],[445,32,24],[479,22,26]]){
      leaves(a,s,x,y,r,true);
    }
    s.far=far.canvas;s.land=land.canvas;s.front=front.canvas;
    if(s.landing)s.ship=hull(s);
    if(cache.size===2)cache.delete(cache.keys().next().value);
    cache.set(key,s);
    return s;
  }
  world.pierPaint=function(ctx,env={}){
    if(env.name==='past'&&!env.evidence&&world.pierEvidence)env={...env,evidence:world.pierEvidence(env.level)};
    const s=scene(env),t=env.still?1.5:(env.t||0);
    ctx.save();
    ctx.imageSmoothingEnabled=false;
    if(env.layer==='front'){
      ctx.drawImage(s.front,0,H-32);
    }else{
      const a=brush(ctx,308);
      ctx.drawImage(s.far,0,0);
      gulls(a,s,t);waves(a,s,t);
      const travel=min(1,max(0,env.boat||0));
      const arrival=s.opening&&!env.still&&travel===0?max(0,1-t/3.2)**2:0;
      if(s.ship)ferry(a,s,t,travel,arrival);
      ctx.drawImage(s.land,0,0);
      if(s.lit)spools(a,t);
      if(s.opening&&s.people){
        closingTime(a,s,t,env);
        ctx.drawImage(s.seat,130,157);
      }
      ticket(a,env.side);
      if(s.carrier&&!s.opening)carrier(a,t);
    }
    ctx.restore();
  };
})();
