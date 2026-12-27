'use strict';
// 西堤一场雨。夜校站的十六路、车窗里接续的两岸、午后街角和河边的旱冰场。
(()=>{
 const W=window.QCWorld ||= {},scenes=W.scenery ||= {};
 const {sin,cos,round,abs,floor,min,max,PI,sqrt}=Math;
 const ink='#191833',deep='#26244b',cream='#fff1bc',gold='#ffbd64',mint='#a1f3e0',blue='#badeff';
 const stop={
  spawn:[183,211],walk:[19,169,462,248],
  blocks:[[19,169,80,179],[207,169,231,174],[249,169,395,175],[422,169,462,177],
   [19,223,68,248],[69,238,99,248],[403,237,462,248],[442,219,462,236]],
  spots:{bus:[128,124],sign:[219,117],route:[277,121],bench:[352,149],rider:[56,159],exit:[437,136]},
  approach:{bus:[128,175],sign:[219,185],route:[277,183],bench:[352,186],rider:[85,190],exit:[437,185]}
 };
 const cabin={
  spawn:[248,189],walk:[25,150,455,239],
  blocks:[[25,150,91,167],[98,150,182,166],[198,150,217,172],[227,150,279,166],
   [308,150,375,165],[383,150,455,176],[25,205,104,239],[127,211,194,239],
   [234,211,301,239],[394,205,455,239]],
  spots:{seat:[139,135],rear:[44,95],pole:[208,112],driver:[422,142],bell:[286,110],exit:[347,211]},
  approach:{seat:[139,170],rear:[47,173],pole:[208,177],driver:[418,181],bell:[286,169],exit:[347,212]}
 };
 const street={
  spawn:[268,224],walk:[18,168,462,247],
  blocks:[[18,168,117,181],[121,168,218,192],[228,168,256,186],[265,168,355,177],
   [356,168,415,192],[421,168,462,174],[18,207,58,247],[59,219,84,247],
   [85,233,105,247],[397,239,462,247],[433,226,462,239]],
  spots:{umb:[63,118],pen:[161,151],photo:[315,129],cart:[381,161],child:[244,167],exit:[438,128]},
  approach:{umb:[64,187],pen:[159,198],photo:[314,182],cart:[382,198],child:[220,194],exit:[438,181]}
 };
 const rink={
  spawn:[179,217],walk:[20,136,461,245],
  blocks:[[20,136,155,174],[339,136,378,169],[391,136,461,159],[20,175,48,188],
   [20,217,82,245],[83,229,137,245],[375,229,461,245],[411,213,461,228]],
  spots:{rsk:[225,168],music:[127,139],locker:[54,132],light:[270,58],coach:[358,156],exit:[429,139]},
  approach:{rsk:[225,185],music:[127,180],locker:[54,184],light:[270,147],coach:[336,178],exit:[429,170]}
 };
 // 每处只保留当前一版布景。角色、时钟、雨痕和车窗在缓存之外分层绘制。
 function panel(draw,seed=377,w=480,h=270){
  const image=W.paperCanvas(w,h);
  draw(W.ink(image.getContext('2d'),seed));
  return image
 }
 function scene(name,layout,keys,build,choices=()=>[]){
  const sites=Object.keys(layout.spots);
  let cache,stamp;
  function paint(c,env={}){
   const {done={},flags={},people=true,still=false}=env;
   const t=still?(name==='rink'?.65:2.2):env.t||0;
   const seen={};
   for(const id of sites)seen[id]=!!flags[name+'_'+id];
   const leg=name==='carriage'&&[1,2,3].includes(flags.busLeg)?flags.busLeg:0;
   const personal=choices(env.tasks||{});
   const key=[env.phase,leg,people,...keys.map(k=>!!done[k]),...Object.values(seen),...personal].join('/');
   if(stamp!==key){
    cache=build({phase:env.phase,done,seen,people,leg,personal});
    stamp=key
   }
   c.save();
   c.imageSmoothingEnabled=false;
   const a=W.ink(c,410);
   if(env.layer==='front'){
    c.drawImage(cache.front,0,0);
    cache.after?.(a,t)
   }else{
    if(cache.back)c.drawImage(cache.back,0,0);
    cache.move(a,t)
   }
   c.restore()
  }
  scenes[name]={layout,paint}
 }
 function person(a,x,y,look,dir='down',t=0,phase='night',walking=false){
  W.actor(a.c,x,y,{t,look,dir,walking,phase})
 }
 function star({r},x,y,col,w=2){
  r(x-w,y,w*2+1,1,col);r(x,y-w,1,2*w+1,col)
 }
 function cord({line},x,y,u,v,dip,col=ink){
  const at=n=>{const f=(n-x)/(u-x);return round(y+(v-y)*f+dip*4*f*(1-f))};
  for(let n=x;n<u;n++)line(n,at(n),n+1,at(n+1),col);
  return at
 }
 // 招牌按九点阵排布，夜校二字沿用机房粉笔字。
 const glyphs={
  夜:[16,511,72,158,418,214,140,140,179],
  校:[136,159,448,149,418,404,136,148,162],
  桥:[134,184,456,191,468,418,148,148,164],
  西:[511,40,40,511,297,297,335,257,511],
  东:[32,511,64,144,254,16,84,146,49],
  月:[126,66,66,126,66,126,66,66,134],
  牙:[255,4,132,132,511,20,100,388,12],
  里:[254,146,254,146,254,16,254,16,511]
 };
 // 店铺大招牌多留两格，复杂字的撇捺才不会挤在右半边。
 const bigGlyphs={
  修:[544,702,1220,1704,656,684,713,690,652,673,542],
  伞:[32,80,136,260,1707,112,32,2047,32,32,32],
  冰:[16,1040,530,20,472,84,660,658,1297,1040,112],
  棍:[318,290,1982,290,958,836,1317,310,292,301,307],
  照:[1983,1161,1169,1959,1214,1186,1982,0,586,1097,1025],
  相:[319,289,1953,319,929,1377,1343,289,289,319,289],
  馆:[520,639,929,1182,274,542,528,543,657,785,543],
  旧:[126,578,578,578,578,638,578,578,578,578,126],
  货:[274,540,1553,543,0,1022,514,546,546,216,1799],
  西:[2047,136,136,2047,1161,1161,1289,1551,1025,1025,2047],
  堤:[318,290,318,1954,318,256,319,264,814,1224,191],
  旱:[1022,514,1022,514,1022,0,1022,32,2047,32,32],
  场:[318,260,264,1936,319,277,293,329,401,1569,71]
 };
 function word(a,text,x,y,col=cream,gap=2,letters=glyphs){
  for(const ch of text){
   const rows=letters[ch],w=rows.length;
   rows.forEach((n,j)=>{for(let i=0;i<w;i++)if(n&(1<<(w-i-1)))a.p(x+i,y+j,col)});
   x+=w+gap
  }
 }
 function digits({r},text,x,y,col,s=1){
  const font=[[7,5,5,5,7],[2,6,2,2,7],[7,1,7,4,7],[7,1,7,1,7],[5,5,7,1,1],
   [7,4,7,1,7],[7,4,7,5,7],[7,1,2,2,2],[7,5,7,5,7],[7,5,7,1,7]];
  for(const n of text){
   for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(font[n][j]&(4>>i))r(x+i*s,y+j*s,s,s,col);
   x+=4*s
  }
 }
 const darkLeaves=['#171932','#232656','#293769','#3a5783','#617ea0'];
 const wetLeaves=['#213457','#275567','#317579','#61a27d','#cae589'];
 function leaves(a,x,y,w,h,colors=darkLeaves){
  const {oval,rand,pick,r,p}=a;
  oval(x,y,w,h,colors[0]);
  for(let n=0;n<w*h*.12;n++){
   const u=2*rand(w+1)-w,v=2*rand(h+1)-h;
   if(u*u*h*h+v*v*w*w>1.1*w*w*h*h)continue;
   const k=max(0,min(2,round(1-v/h+(rand(5)-2)*.5)));
   oval(x+u,y+v,2+rand(4),1+rand(4),colors[k]);
   r(x+u-1,y+v-2,2+rand(4),2,colors[k+1]);
   r(x+u+1,y+v-3,1+rand(3),1,colors[k+1]);
   p(x+u-2,y+v-2,pick([colors[k+2],colors[k]]))
  }
 }
 function towers(a,y,w=480){
  const {r,grad,rand,pick,p}=a;
  r(0,0,w,y,grad(0,y,'#20235c','#47498e','#8663a3','#d7869c','#f9a18e'));
  for(let j=0;j<3;j++){
   let x=-5;
   while(x<w){
    const width=9+rand(15)+j*5,v=y-(26+rand(38-j*6)+j*5);
    const tone=['#76609a','#4b477f','#333360'][j];
    const lit=['#fdb4a9','#f6c897','#ffe8ac'][j];
    r(x,v,width,y-v,tone);
    r(x+width-4,v,4,y-v,'#22224f38');
    if(rand(2))r(x+3,v-3,width-9,3,tone);
    if(!rand(3)){
     const high=v-4-rand(11);
     r(x+5,high,1,v-high,tone);p(x+5,high,'#ff6583');
     r(x+2,high+3,7,1,tone)
    }
    for(let b=v+5;b<y;b+=5)for(let i=x+2;i<x+width-4;i+=4){
     const light=pick([lit,'#f5b09a','#9a9bde','#75b6da']);
     if(!rand(3))r(i,b,2,2,light+(j?'ab':'73'));
     else if(rand(3))r(i,b,2,2,'#2527514d')
    }
    x+=width+rand(4)
   }
  }
 }
 function pavement(a,y,colors){
  const {r,line,pick,rand,grad}=a;
  r(0,y,480,270-y,grad(y,270-y,...colors));
  for(let x=-24;x<540;x+=35){
   const k=round((x-240)*.32);
   line(x,y,x+k,270,'#23214a9b');line(x+1,y,x+k+1,270,'#b8b4dd47')
  }
  for(let v=y+1,d=12;v<270;v+=d,d+=3){
   r(0,v,480,1,'#211c4289');r(0,v+1,480,1,'#cbd6fc3d')
  }
  for(let i=0;i<475;i++)r(rand(480),y+rand(270-y),1+rand(7),1,pick(['#959ed635','#1410334c','#ffffff24']))
 }
 // 从实景取反向的逐行倒影。水洼两头收窄，跳过的行让石板纹路露出来。
 function puddle(a,x,y,w,h,top,alpha=.48){
  const {c,rand,r}=a;
  const source=W.paperCanvas(w,h),u=source.getContext('2d');
  u.drawImage(c.canvas,x,top-h,w,h,0,0,w,h);
  c.save();
  for(let j=0;j<h;j++){
   const width=round(w*(.45+.55*sin((j+1)*PI/(h+1))))-rand(max(1,round(w*.19)));
   const start=floor((w-width)/2);
   if(!rand(8))continue;
   c.globalAlpha=alpha*(1-.46*j/h);
   c.drawImage(source,start,h-j-1,width,1,x+start+rand(5)-2,y+j,width,1);
   if(!rand(5))r(x+start+rand(width),y+j,rand(13)+1,1,'#d2dafa8d')
  }
  c.restore()
 }
 function rain(a,t,light=false){
  const {r,p,line,rand}=a;
  for(let i=0;i<(light?143:236);i++){
   const z=i%3,y=(rand(287)+t*(104+z*68))%287-11;
   const x=(rand(505)-y*.21+510)%505-8;
   line(x,y,x-1-z,y+3+3*z,light?'#edfaff50':z===2?'#dbf8ff62':'#a2ccf747')
  }
  for(let i=0;i<45;i++){
   const x=rand(480),y=173+rand(92),f=(rand(10)*.1+t*(1.2+i%3*.3))%1;
   if(f<.28){p(x,y-2,'#e7fdfb');p(x+2,y-1,'#caecffbd')}
   if(f<.79){
    const w=round(2+5*f),col=f<.5?'#cef6ffae':'#c7deff65';
    r(x-w,y,2,1,col);r(x+w-1,y,2,1,col);r(x-w*.5,y+1,w,1,col)
   }
  }
 }
 function parasol(a,x,y,w,base,shade,lit){
  const {r,line,poly,path,p}=a;
  const h=round(w*.5),outer=ink;
  r(x-1,y-h-3,3,4,outer);r(x,y-h-3,1,2,lit);
  const ends=[-w,round(-w*.59),0,round(w*.59),w];
  for(let i=0;i<4;i++){
   const l=x+ends[i],u=x+ends[i+1],peak=round((l+u)/2);
   const v1=y-round(1.5*sin(i*PI/4)),v2=y-round(1.5*sin((i+1)*PI/4));
   const q=i===0?lit:i===1?base:shade;
   const d1=round(x+ends[i]*.72),d2=round(x+ends[i+1]*.72);
   poly(q,x,y-h,d1,y-h*.67,l,v1,peak,y-3,u,v2,d2,y-h*.67);
   path(outer,l,v1,peak,y-3,u,v2);
   path(i===0?outer:base,l,v1-1,d1,y-h*.67,x,y-h);
   path(i===3?outer:lit,x,y-h,d2,y-h*.67,u,v2-1);p(l,v1,lit)
  }
  line(x-w*.48,y-h*.84,x+w*.48,y-h*.84,base);
  poly(base,x,y-h,x-w*.69,y-h*.68,x+w*.69,y-h*.68);
  path(ink,x-w*.72,y-h*.67,x-w*.38,y-h+1,x,y-h,x+w*.38,y-h+1,x+w*.72,y-h*.67);
  line(x-w*.64,y-h*.65,x-2,y-h+1,lit);r(x-3,y-h+1,5,1,lit)
 }

 function lampPost(a,x,y,dx){
  const {line,r,path,glow,oval,poly}=a;
  const h=y-106;
  r(x-4,y-10,9,12,ink);r(x-3,y-9,3,10,'#494676');
  line(x-1,y-10,x-1,h+4,ink,4);line(x,y-11,x,h+3,'#807a9b');
  line(x-1,h+8,x+dx*.4,h,ink,3);line(x+dx*.4,h,x+dx,h,ink,3);
  path('#c39295',x,h+7,x+dx*.4,h,x+dx,h);
  line(x+1,h+18,x+dx*.8,h+2,ink);
  oval(x+dx,h+2,10,4,ink);r(x+dx-8,h+2,17,2,'#ffa34a');
  r(x+dx-6,h+3,13,2,cream);r(x+dx-4,h+4,9,1,'#ffffff');
  poly('#ffb8780e',x+dx-7,h+5,x+dx+7,h+5,x+dx+51,y,x+dx-51,y);
  glow(x+dx,h+4,42,'#ffae5d80');glow(x+dx,h+5,15,'#fff29689')
 }
 function nightSchool(a){
  const {r,line,p,oval,glow,rand,pick,grad,poly}=a;
  towers(a,117);
  glow(275,70,101,'#e58dc548');
  for(let i=0;i<26;i++)r(126+rand(298),13+rand(42),rand(28)+1,1,pick(['#ffabab5b','#f7b3ee3b','#9aa6e539']));
  // 夜校的旧挂钟和最后两间亮灯的窗，压在车顶后面。
  r(0,34,146,86,'#242345');r(0,38,143,82,'#574672');
  r(0,36,144,2,'#b07887');r(0,40,144,1,'#322343');
  r(0,62,144,3,'#302144');
  for(let x=-2;x<144;x+=20){
   r(x,44,16,15,ink);r(x+1,45,14,13,x===78||x===98?'#ffba78':'#474674');
   r(x+2,46,12,3,x===78||x===98?'#ffe49e':'#525786');
   r(x+7,45,2,13,deep);r(x+1,49,14,1,deep);
   r(x,59,16,1,'#bb7587')
  }
  poly('#332342',87,36,116,19,145,36);
  r(99,32,34,33,'#553c5b');
  oval(116,43,13,13,'#37233f');oval(116,43,11,11,'#bb7977');
  oval(116,43,10,10,'#ffda9c');
  for(let n=0;n<12;n++)p(116+8*sin(n*PI/6),43+8*cos(n*PI/6),deep);
  line(116,43,111,43,deep);line(116,43,122,41,deep);p(116,43,'#b83e4e');
  glow(116,43,21,'#ff8e5049');
  r(0,108,480,45,grad(108,45,'#574f80','#805578','#514569'));
  for(let i=0;i<150;i++)r(rand(480),110+rand(36),1+rand(15),1,pick(['#ed99aa55','#b5cbfa42','#34336385']));
  for(let x=0;x<485;x+=74)r(x,139,45,2,'#dcaf87');
  for(let x=152;x<500;x+=30){
   r(x,95,2,17,deep);r(x,96,30,2,'#51426a');
   r(x+1,95,22,1,'#fd9b8e');
   r(x,102,30,2,deep)
  }
  for(let i=0;i<17;i++)leaves(a,315+(i*23)%165,85-rand(22),12+rand(18),10+rand(12),darkLeaves);
  for(const x of [155,410]){
   r(x,21,4,89,ink);r(x+2,20,1,89,'#685e8b');
   r(x-14,26,33,3,ink);
   for(const n of [-10,-6,5,12]){
    r(x+n,22,3,4,ink);r(x+n,22,3,1,'#8e82a5')
   }
   r(x-3,38,10,12,ink);r(x-1,40,7,8,'#52537a');
   line(x+2,50,x+10,61,ink);line(x+10,61,x+10,92,ink)
  }
  for(const [start,end,dip] of [[4,25,9],[12,27,12],[0,22,4]])cord(a,-8,start,157,end,dip,deep);
  for(let i=0;i<4;i++)cord(a,151+i*7,24+i,411,24+i*4,12+i*2,deep);
  cord(a,153,25,359,0,14);cord(a,412,24,495,5,5);cord(a,410,29,488,14,5);
  lampPost(a,238,147,-32);lampPost(a,450,146,-29);
  // 远岸商店一线檐灯。
  for(let i=0;i<35;i++){
   const x=166+i*6,y=101-rand(6);
   r(x,y,3,2,pick([gold,'#e29bd4',blue]));glow(x,y,7,'#fd9f7859')
  }
 }
 function tire(a,x,y,radius){
  const {oval,r,p}=a;
  oval(x-2,y,radius,radius+1,ink);oval(x,y,radius-1,radius,'#2b284b');
  oval(x,y,radius-2,radius-1,'#13152e');oval(x,y,radius-4,radius-4,'#77758b');
  oval(x,y,radius-5,radius-5,'#4c5276');
  for(let i=0;i<6;i++)r(x+(radius-6)*sin(i*PI/3),y+(radius-6)*cos(i*PI/3),2,2,ink);
  oval(x,y,2,2,'#96939d');r(x-1,y-2,2,1,cream);p(x-4,y-5,blue)
 }
 function sixteen(a,s){
  const {r,p,line,poly,path,oval,grad,glow,windowBox}=a;
  oval(96,147,116,6,'#130f34d9');
  tire(a,187,141,10);
  poly(ink,-2,69,146,62,187,63,195,67,198,76,204,113,204,142,198,146,154,147,-2,140);
  poly('#e0b496',-2,71,153,65,158,112,154,139,-2,134);
  poly('#fff0bd',-2,70,150,64,185,64,191,66,196,76,149,74,-2,79);
  poly('#286877',-2,116,155,116,155,142,-2,138);
  poly('#4babb0',-2,115,151,114,153,119,-2,121);
  poly('#28385a',-2,136,158,138,155,143,-2,140);
  line(0,75,151,70,'#b25858',2);line(0,79,146,74,ink,2);
  line(0,115,150,114,'#bc4555',3);line(0,115,150,114,'#ff9170');
  for(let i=0;i<5;i++){
   const x=3+i*21,y=81-floor(i*.75);
   r(x-1,y,21,30+i,ink);r(x,y+1,19,28+i,'#765773');
   r(x+1,y+2,17,26+i,grad(y,27,'#ffc780','#ef9772','#925570'));
   r(x+1,y+3,17,2,'#fff0b6');r(x,y+6,19,2,'#553854');
   r(x+6,y+2,1,6,'#433858');
   if(s.people&&i!==3){
    oval(x+10,99+(i%3),5,5,deep);oval(x+10,107,7,4,deep);
    r(x+10,98+i%3,4,4,'#cc8262');p(x+13,99+i%3,'#392844')
   }
   r(x+1,106,17,3,'#344364');
   poly('#a7f3ff52',x+2,y+2,x+7,y+2,x+14,109,x+9,109);
   r(x+2,y+2,1,25,'#fbebb981');r(x+1,110,17,1,'#f8c887')
  }
  r(47,120,26,11,ink);r(48,121,24,9,'#e9c897');digits(a,'16',56,123,'#393559');
  for(let x=3;x<149;x+=23){
   r(x,122,1,13,'#225671');p(x+2,123,'#75b3b4')
  }
  for(let n=0;n<4;n++)r(3,124+n*2,12,1,deep);
  if(s.done.bus){
   for(let x=5;x<=94;x+=17){
    r(x,115,1,6,'#742e55');poly(x%2?gold:'#ec5970',x-5,119,x+5,119,x,128)
   }
   r(17,88,81,1,'#cc6749');
   for(let x=16;x<102;x+=12)star(a,x,89,cream)
  }
  for(const x of [30,93]){
   const y=x===30?137:140;
   oval(x,y,14,14,ink);tire(a,x,y,12);
   path('#78d8ce',x-15,y-3,x-11,y-11,x-6,y-14,x+6,y-14,x+12,y-10,x+14,y-4)
  }
  // 开着的折门，脚踏板分别接住了车里和路面的两种光。
  r(110,76,36,67,ink);r(113,79,30,53,grad(79,53,'#ffc36b','#fa9858','#8c3d54'));
  r(116,80,24,3,cream);r(116,88,24,20,'#693851');
  for(const x of [117,137]){
   r(x,88,3,22,'#382847');r(x+1,88,1,21,gold)
  }
  r(120,91,17,13,'#de865f');r(120,105,17,3,'#d46f54');
  r(120,92,17,10,'#774167');r(121,93,15,8,'#494468');
  r(127,92,2,10,ink);r(121,93,15,2,'#d89476');
  r(121,94,1,6,'#f3bd8a');r(135,94,1,6,'#d79885');
  r(119,109,19,2,cream);r(117,111,22,16,'#743d53');
  r(118,110,17,10,'#ac5a58');r(118,110,18,1,'#e69368');
  r(130,105,7,17,'#47334d');r(131,105,6,2,'#946069');
  path('#633045',117,124,117,109,122,104,125,104,125,113);
  path('#ffdc88',118,124,118,109,122,105,124,105,124,113);
  for(let i=0;i<4;i++){
   r(117-i,123+6*i,22+2*i,4,'#e88e58');r(117-i,123+6*i,22+2*i,2,'#ffda83');
   r(117-i,127+6*i,22+2*i,2,'#62304b')
  }
  for(let i=0;i<2;i++){
   const u=i?141:111;
   r(u,79,5,59,deep);r(u+1,81,3,50,'#c17161');r(u+1,84,2,31,'#75455d');
   line(i?u-1:u+4,82,i?u-1:u+4,130,cream)
  }
  glow(127,107,28,'#ffb33152');glow(126,141,22,'#ffad3759');
  // 车头略微外倾，玻璃上保留两道雨刷扫过的弧。
  poly('#64b9ba',149,68,192,68,197,78,203,112,203,141,198,144,152,144,152,115);
  poly('#efe3b7',150,68,192,68,196,80,199,110,152,114);
  r(152,68,40,14,ink);r(153,69,38,12,'#433044');
  digits(a,'16',155,70,'#ffcb55',2);word(a,'桥西',171,71,cream,1);
  poly(ink,151,83,196,83,200,113,152,114);
  poly('#434b76',153,85,194,85,198,111,154,111);
  r(155,86,37,8,'#a36b70');r(157,86,34,2,'#ffc47d');
  windowBox(155,86,41,25,()=>{
   if(s.people)person(a,181,117,'worker','right');
   r(154,105,42,9,'#282442');
   poly('#c1eafa4e',158,84,171,84,159,111,146,111);
   poly('#d9fdff4f',180,84,184,84,172,111,168,111)
  });
  r(173,85,2,25,deep);
  path(ink,159,101,167,109,173,101);path(ink,183,108,191,99,195,95);
  line(168,108,173,99,'#7797ab');line(181,109,192,98,'#98b3cb');
  path(ink,153,84,147,84,147,91);r(145,88,5,9,ink);r(146,89,3,4,'#645580');
  path(ink,196,84,204,84,207,87,207,96);r(205,89,5,9,ink);r(206,90,3,5,'#69567c');
  r(153,114,50,4,'#f46153');r(153,114,50,1,'#ffcc77');
  r(153,119,49,16,grad(119,16,'#53b8b9','#246276'));
  for(let j=0;j<3;j++)r(167,123+j*3,22,2,'#243960');
  for(const x of [160,196]){
   oval(x,128,5,5,ink);oval(x,128,4,4,'#ed994e');oval(x,128,3,3,'#fff4a4');
   r(x-2,126,4,3,'#ffffff');r(x-3,119,6,2,'#ff9c4d')
  }
  r(151,136,53,7,ink);r(153,136,50,3,'#7a7791');r(154,136,48,1,'#cad9d7');
  r(170,135,16,7,'#342447');r(171,136,14,5,'#eeae50');
  for(let x=173;x<185;x+=2)r(x,137,1,3,'#7d464d');
  for(const x of [160,196]){
   glow(x,128,16,'#ffde7880');glow(x,128,32,'#ffba4542');
   poly('#fff3a211',x-3,129,x+4,129,x+64,172,x+22,171)
  }
  glow(177,71,24,'#fef79229')
 }
 function stationMap(a,s){
  const {r,p,line,oval,poly,grad,glow}=a;
  // 蓝色珐琅牌和装得略低的玻璃时刻箱。
  oval(219,168,14,3,'#211938a1');
  r(216,94,7,73,ink);r(217,100,4,65,'#78688f');r(219,103,1,59,'#bd9e9c');
  r(211,164,17,6,ink);r(212,164,15,2,'#7a729b');
  oval(219,88,15,15,ink);oval(219,88,13,13,'#f1edd0');oval(219,88,12,12,'#3277a1');
  digits(a,'16',212,83,cream,2);
  r(202,104,35,41,ink);r(204,105,31,38,'#6593b1');r(205,106,29,36,'#d8e3d8');
  r(205,106,29,13,'#2c5899');word(a,'夜校',209,108);
  r(208,125,23,1,'#335882');
  for(let x=209;x<234;x+=5)r(x-1,124,3,3,x===209?'#f35257':'#365474');
  for(let i=0;i<3;i++)r(208,130+i*3,20-i*3,1,i===0?'#d6705d':'#8e8995');
  if(s.seen.sign){r(206,128,26,6,'#fff9ae');digits(a,'2110',209,129,'#ae4647')}
  poly('#ffffff3e',207,107,211,107,227,142,223,142);
  glow(218,91,20,'#abe8ff40');
  // 透明雨棚。背景的栅栏能透过雨玻璃看见。
  r(243,96,149,64,'#4998b15b');
  for(let i=0;i<84;i++){
   const x=246+a.rand(145),y=99+a.rand(54);
   r(x,y,1,1+a.rand(4),a.pick(['#88c4eb75','#dae9ee62','#4a709368']))
  }
  for(const x of [246,307,389]){
   r(x-4,163,14,8,ink);r(x-3,164,12,4,'#536083');
   r(x,90,6,76,ink);r(x+1,92,3,73,'#537c99');r(x+1,98,1,64,'#96adb0')
  }
  // 黄纸上连接纸坊桥两端的换乘图。
  r(253,100,53,44,ink);r(255,102,49,40,'#94617a');
  r(256,103,47,38,grad(103,38,'#fff2ba','#fdcd7e','#ed9765'));
  r(259,107,19,2,'#9d5850');r(282,107,17,1,'#e08c50');
  r(260,112,38,1,'#a26757');
  line(283,114,273,137,'#6db5b9',4);line(286,114,276,137,'#8fe3d3');
  const lines=[[261,125,269,125,273,121,278,121],[285,124,288,124,295,117,299,117]];
  for(let j=0;j<2;j++){
   const d=lines[j],col=j?'#b9494d':'#364f87';
   a.path(col,...d);
   for(let i=0;i<8;i+=2){r(d[i]-1,d[i+1]-1,3,3,col);p(d[i],d[i+1],cream)}
  }
  digits(a,'16',261,116,'#35557e');digits(a,'28',291,128,'#b84e46');
  r(260,133,11,1,'#a26156');r(260,136,8,1,'#af7063');
  if(s.seen.route||s.done.bus){
   a.path('#d4463f',275,117,281,115,285,119,286,127,279,130,274,127,275,117);
   line(277,121,285,124,'#8d333b')
  }
  // 木条长椅与铁铸脚。
  oval(351,168,41,4,'#221633b8');
  for(const x of [320,376]){
   r(x,140,5,27,ink);r(x+1,140,2,25,'#565e80');
   r(x-2,165,9,3,ink);r(x-1,165,6,1,'#aa898d')
  }
  for(let j=0;j<3;j++){
   const y=135+j*6;
   r(317,y,67,6,ink);r(318,y,65,4,'#ab5c60');r(318,y,65,1,'#eda06e');
   r(318,y+3,65,1,'#793e54');
   for(const x of [321,378])p(x,y+2,'#ffdd93')
  }
  poly(ink,316,152,384,152,390,161,311,161);
  for(let j=0;j<2;j++){
   r(316-j*2,153+j*3,69+4*j,2,'#e57d5e');r(316-j*2,153+j*3,68+4*j,1,'#ffb16c')
  }
  for(const x of [313,382]){r(x,146,5,14,ink);r(x+1,146,3,11,'#696a8a');r(x+1,146,3,1,blue)}
  if(s.done.bus||s.seen.bench)ticket(a,336,151,s.done.bus);
  else{
   // 没拧干的湿报纸压在角落，水印洇到最后一张。
   r(364,152,14,5,ink);r(365,151,13,4,'#dec7a9');r(366,151,11,1,'#fff0bb');
   r(367,152,4,2,'#9b7482');r(372,152,4,1,'#78617c');r(372,154,5,1,'#8b6878')
  }
  // 带槽的塑料棚顶，下边的日光灯只剩一边亮。
  poly(ink,234,90,249,74,383,74,405,90,405,97,234,97);
  poly('#396994',236,90,250,76,382,76,402,90);
  for(let x=252;x<382;x+=8)line(x,76,x+(x-314)*.19,89,'#83bbd1',2);
  r(238,88,161,2,'#69b0d0');r(235,90,168,5,'#295080');
  r(236,90,167,1,'#a5cbe0');r(242,96,65,2,'#fffed3');r(324,96,65,2,'#9cb3ca');
  if(s.done.bus)r(324,96,65,2,'#fff2b5');
  for(let x=247;x<392;x+=6)p(x,92,blue);
  for(const x of [254,278,302])glow(x,98,32,'#fff6ae56');
  if(s.done.bus)for(const x of [329,350,376])glow(x,102,43,'#ffce697a')
 }
 function ticket(a,x,y,done){
  const {r,p}=a;
  r(x-1,y,22,8,ink);r(x,y-1,20,8,'#b2f5f2');r(x+1,y,18,6,'#589ac1');
  for(let k=0;k<3;k++)r(x+2,y+1+k*2,5+k,1,'#ecf6d4');
  r(x+10,y+2,5,3,'#e95541');r(x+14,y+1,3,2,'#ec5753');
  for(const h of done?[12,16]:[12]){p(x+h,y+1,cream);p(x+h,y+2,ink)}
 }
 function exitArrow(a,x,y,dir=1,day=false){
  const {r,path,poly}=a;
  const u=x-18*dir,v=x+12*dir,z=x+22*dir;
  r(x-3,y,6,32,ink);r(x-2,y,2,31,'#98545c');r(x-5,y+31,10,2,ink);
  poly(ink,u,y-10,v,y-10,z,y,v,y+11,u,y+11);
  poly(day?'#246276':'#275480',u+2*dir,y-8,v-dir,y-8,z-3*dir,y,v-dir,y+9,u+2*dir,y+9);
  path('#7bbabf',u+2*dir,y+8,u+2*dir,y-8,v-dir,y-8,z-3*dir,y);
  r(x-11,y-1,22,3,cream);
  for(let i=0;i<3;i++)path(cream,x+6*dir,y-6+i,x+12*dir,y-1+i,x+6*dir,y+4+i)
 }
 function nightStop(s){
  const back=panel(a=>{
   const {r,p,line,oval,glow,grad,rand,pick}=a;
   nightSchool(a);sixteen(a,s);
   pavement(a,157,['#60608c','#494874','#3e3962','#1f2350']);
   r(0,152,480,7,ink);r(0,153,480,3,'#9b8c9d');r(0,153,480,1,'#d9adb1');
   for(let x=8;x<480;x+=28)r(x,153,1,4,'#463955');
   // 站台边的防滑砖，车门口一段被来往的脚踩得发白。
   for(let x=0;x<480;x+=11){
    r(x,161,10,4,x>88&&x<153?'#e7b98a':'#b27a6b');
    for(let j=1;j<9;j+=3)r(x+j,161,1,3,'#f3bf7b')
   }
   stationMap(a,s);exitArrow(a,437,136);
   for(const [x,y,w,h,top] of [[94,170,101,76,148],[3,184,65,40,138],[250,174,113,58,144],
    [385,185,69,46,147],[250,237,56,20,106],[152,250,53,15,135],[345,235,68,22,144]])puddle(a,x,y,w,h,top,.47);
   glow(139,168,70,'#ff986241');glow(286,182,100,'#6ff1f629');
   for(let j=0;j<94;j++){
    const x=118+rand(65),y=164+rand(67);
    r(x,y,1+rand(10),1,pick(['#ffaf6396','#fff5be66','#f0bc773c']))
   }
   // 车门前两行旧黄漆，靠近路牙处已经磨掉。
   for(let x of [100,153]){
    line(x,166,x-12,204,'#e6b675a4',2);
    for(let y=177;y<200;y+=9)p(x-(y-167)*.3,y,'#634662')
   }
   for(let x of [8,483])leaves(a,x,142,20,14);
   if(s.people){
    if(s.done.bus)person(a,369,153,'kid','left');
    person(a,401,166,'aunt','left');
    r(405,152,2,12,cream);r(403,157,6,8,'#db7752')
   }
   r(0,242,480,28,grad(242,28,'#23163800','#171630bd'))
  });
  const front=panel(a=>{
   for(const [x,y,w,h] of [[-4,20,30,28],[32,7,27,15],[65,2,23,12],[430,2,33,10],[477,8,34,37],
    [470,68,18,28],[2,246,46,27],[33,258,38,15],[79,270,38,12],[427,267,27,16],[476,251,47,25]])leaves(a,x,y,w,h);
   for(const x of [16,455]){
    a.r(x,224,7,50,ink);a.r(x+1,225,2,40,'#544673');a.r(x,227,7,2,'#e8a578');
    a.line(x-44,236,x+61,262,ink,5);a.line(x-44,236,x+61,262,'#8f6e91')
   }
   cycle(a,414,259,'#5176a2','#a1d0d4')
  });
  return {back,front,move(a,t){
   const {r,p,poly,line,glow}=a;
   if(s.people){
    person(a,56,175,'student',s.seen.rider?'down':'right',t);
    r(62,140,1,26,'#d5b7a4');r(61,163,3,2,'#ffa685');
    if(s.seen.rider||s.done.bus)ticket(a,58,160,!!s.done.bus);
    parasol(a,56,144,19,...(s.done.bus?['#fb8265','#cc4058','#ffd483']:['#4f95d2','#374c93','#91d9ea']))
   }
   for(const x of [236,306,388,400]){
    const y=98+round((t*85+x*17)%84);
    if(y<164){r(x,y,1,4,'#e1f7ff9a');p(x,y+6,blue)}
   }
   if(s.seen.bus||s.done.bus)glow(128,117,33,'#ffe8933d');
   // 等红灯时雨刷停一拍，再来回扫过半面挡风玻璃。
   const arm=sin(max(0,t%3.1-1)*PI/2.1);
   line(159,110,171-13*arm,99-9*arm,ink);
   line(181,110,193-14*arm,98-9*arm,ink);
   for(const x of [158,196])glow(x,128,14+round(sin(t*1.35)*2),'#ffe69068');
   for(let j=0;j<14;j++){
    const v=177+j*4,u=137+round(sin(t*2.1+j*2)*5);
    r(u,v,5+j%5,1,'#ffcd7b96')
   }
   if(s.done.bus){
    const hue=sin(t*1.6)>0?'#ffd774':'#ff9e78';
    for(let i=0;i<7;i++){p(331+i*8,99,hue);glow(331+i*8,99,9,'#ffc56661')}
   }
  },after(a,t){rain(a,t)}}
 }
 function cycle(a,x,y,body,light){
  const {r,p,line,oval,path,c}=a;
  c.save();c.translate(x,y);
  for(const h of [10,55]){
   for(let i=0;i<12;i++){
    const u=round(h+12*cos(i*PI/6)),v=round(12*sin(i*PI/6));
    line(h,0,u,v,'#8fb6c36d')
   }
   for(let j=0;j<90;j++){
    const angle=j*PI/45;
    for(let k=12;k<=15;k++)p(h+k*cos(angle),k*sin(angle),k===12?'#73769c':ink);
    if(j<84&&j>49)p(h+16*cos(angle),16*sin(angle),light)
   }
   oval(h,0,2,2,ink);p(h,0,light)
  }
  for(const [u,v,h,k] of [[10,0,18,-23],[17,-16,37,-5],[16,-13,36,0],[36,0,55,0],
   [55,0,41,-14],[36,0,42,-19],[17,-21,23,-24]]){
   line(u-1,v-1,h-1,k-1,ink,4);line(u,v,h,k,body,2);line(u,v-1,h,k-1,light)
  }
  r(21,-24,7,3,ink);r(36,-21,14,4,ink);r(39,-21,10,1,light);
  r(48,-17,18,2,ink);r(49,-17,16,1,light);line(62,-16,55,-3,body);
  oval(36,0,5,5,ink);oval(36,0,4,4,body);oval(36,0,3,3,deep);
  path(light,32,-5,40,5,44,5);
  a.poly('#1a1a36be',-2,-23,15,-23,13,-12,2,-12);
  for(let i=0;i<4;i++)r(i-1,-23+3*i,16-2*i,1,'#54577a');
  for(let i=0;i<6;i++)line(i*3-1,-23,i*2+2,-12,'#8881a0');
  r(-2,-23,18,2,ink);r(0,-23,14,1,light);r(64,-15,3,2,'#ef6778');c.restore()
 }
 scene('bus',stop,['bus'],nightStop);

 // 晒纸街。每一扇门上画的是同一匹马的下一个步态，卷帘本身不动。
 function redHorse(a,x,y,k){
  const {c,r,p,line,poly,path,oval}=a;
  const red='#eb3c43',wine='#a52347',bright='#ff7951',shadow='#862344';
  const poses=[
   [[-20,-4],[-8,0],[17,-7],[9,0]],
   [[-13,0],[-3,-4],[20,-9],[15,-3]],
   [[-5,-4],[-2,-9],[21,-6],[12,-10]],
   [[-16,-7],[-6,-6],[16,-2],[9,-7]],
   [[-21,-8],[-13,-4],[10,0],[5,-3]],
   [[-21,-6],[-13,-3],[3,-2],[0,-3]]
  ];
  const bob=[0,0,-2,-3,-1,0][k];
  c.save();c.translate(x,y);
  for(const i of [0,2,1,3]){
   const rear=i<2,u=rear?-9:7,[v,h]=poses[k][i];
   const knee=round((u+v)*.5)+(rear?-3:3),high=round((h-11+bob)*.5);
   const col=i%2?red:wine;
   line(u-1,-12+bob,knee-1,high,col,3);line(knee,high,v,h,col,2);
   r(v,h+1,3,2,shadow)
  }
  c.translate(0,bob);
  const wave=k===1?-4:k===4?3:0;
  poly(wine,-8,-17,-15,-19,-21,-17+wave,-25,-19+wave,-23,-14+wave,-18,-13+wave,-14,-15,-10,-13);
  path(red,-11,-16,-17,-17,-20,-14+wave,-25,-15+wave);
  oval(-7,-14,6,5,red);oval(0,-13,10,4,red);oval(6,-14,5,5,red);
  poly(red,3,-15,7,-23,11,-26,16,-25,20,-20,19,-17,14,-18,12,-17,9,-11);
  poly(wine,14,-24,13,-29,11,-26,8,-25,4,-22,2,-18,-1,-16,6,-17,9,-23);
  path(wine,5,-19,0,-18,-2,-20);path(bright,13,-26,17,-23,19,-20);
  r(15,-23,2,2,ink);p(16,-23,cream);p(18,-19,wine);
  r(-7,-18,10,6,gold);r(-6,-17,8,4,'#22637a');r(-5,-16,2,1,mint);
  r(-10,-17,2,1,bright);p(9,-19,cream);
  c.restore()
 }
 function shutters(a){
  const {r,line,p,oval,poly,grad,glow}=a;
  const shades=['#356696','#3d766a','#5b508b','#a65058','#377497','#28615d'];
  const labels=['糖','鞋','纸','伞','茶','栗'];
  for(let i=0;i<6;i++){
   const x=i*92,col=shades[i],light=i===5;
   r(x,32,92,94,ink);r(x+2,35,88,76,col);
   r(x+6,37,80,16,deep);r(x+7,38,78,14,'#272343');
   for(let j=0;j<8;j++){
    const u=x+9+j*10;
    r(u,39,7,12,(i+j*2)%5>2?'#8d5876':'#3e4676');r(u,45,7,1,ink)
   }
   r(x+1,51,90,4,ink);r(x+1,51,90,1,'#ba767d');
   r(x+9,46,74,23,'#352442');r(x+10,47,72,21,col);
   for(const u of [x+14,x+59]){
    r(u,52,19,1,'#ffd885');r(u+3,56,13,1,'#f8ab69')
   }
   a.label(labels[i],x+46,54,12,cream);
   r(x+8,70,76,46,deep);r(x+10,72,72,42,grad(72,42,light?'#fff0ac':'#ffda97','#e69d82','#a87581'));
   redHorse(a,x+47,104,i);
   for(let j=0;j<14;j++){
    r(x+10,72+j*3,72,1,'#66396740');r(x+10,73+j*3,72,1,'#fff2d91b')
   }
   r(x+40,110,12,2,'#53405e');r(x+43,111,6,1,'#f8c086');
   for(const u of [x+5,x+84]){r(u,71,2,43,'#b97d75');r(u,74,1,36,'#7e5368')}
   r(x,69,92,2,'#432c4e');r(x+1,69,90,1,'#ffbc78');
   r(x+5,115,82,2,'#edaa75');r(x+6,117,83,2,'#643e63');
   const lamp=x+(i%2?78:14);
   r(lamp,69,1,7,ink);oval(lamp,77,4,5,'#e55e40');
   r(lamp-2,74,5,6,light?'#fff2a4':'#ffba62');r(lamp-1,81,3,3,'#b33751');
   glow(lamp,77,light?24:14,light?'#ffff6480':'#ffc85369');
   for(let j=0;j<3;j++)r(x+18+j*25,120,9,1,'#ea9585')
  }
  r(0,122,552,17,grad(122,17,'#8d6281','#47426d'));
  for(let j=0;j<170;j++)r(a.rand(552),122+a.rand(15),2+a.rand(12),1,a.pick(['#ffad6e80','#ab7e9c9e','#97336180']))
 }
 function riverNight(a){
  const {grad,r,pick,rand,glow}=a;
  towers(a,105,640);
  r(0,98,640,46,grad(98,46,'#6e629e','#4c518e','#323464','#171b4d'));
  for(let n=0;n<75;n++){
   const x=rand(637),col=pick(['#f79786','#ffbf68','#77cee2','#c496ee']);
   r(x,96,4,2,col);glow(x,97,6,col+'49');
   for(let j=0;j<8;j++){
    const y=100+j*3+rand(3);
    r(x-rand(5),y,rand(9)+1,1,col+(j<4?'83':'57'))
   }
  }
 }
 function coveredBridge(a){
  const {r,p,path,line,poly,glow,oval}=a;
  const w=705;
  a.c.save();a.c.translate(0,22);a.c.scale(.8,.8);
  // 沿河木廊由连接着的短廊段组成，天窗瓦反映车内的橘光。
  for(let x=0;x<w;x+=47){
   r(x,100,8,26,'#352344');r(x+1,104,3,16,'#874764');
   line(x+3,110,x+17,101,deep,3);line(x+3,110,x-6,101,deep,2);
   r(x,70,4,33,'#2c203f');r(x+1,71,1,27,'#e97758');
   r(x+24,72,3,30,'#442343');r(x+25,73,1,25,'#b35054');
   r(x+7,57,2,9,'#645991');r(x+8,58,1,7,'#c38897');
   for(const u of [x+12,x+36]){
    r(u,72,1,6,ink);oval(u,80,3,5,'#ff5347');r(u-2,76,4,7,'#ffa54c');r(u-1,77,2,6,cream);
    r(u,85,1,3,'#ff8d47');glow(u,81,14,'#ffa84575');
    for(let n=0;n<4;n++)r(u-2+n%2*3,108+n*4,6,1,'#ff9a595b')
   }
   for(let j=0;j<8;j++)r(x+4+j*5,95,2,7,deep)
  }
  poly('#302041',0,57,w,57,w,73,0,73);r(0,59,w,8,'#593b66');
  for(let x=0;x<w;x+=6)line(x,58,x-4,68,'#986187',2);
  r(0,60,w,2,'#a7d8d891');r(0,69,w,2,'#ed9d73');r(0,93,w,2,'#ee845d');
  r(0,100,w,6,ink);r(0,101,w,2,'#d36d58');
  for(const x of [95,415]){
   r(x-26,49,52,21,'#3b294d');r(x-22,52,44,15,'#fec478');
   for(let u=x-22;u<x+22;u+=5)r(u,52,2,15,'#974860');
   poly(ink,x-38,54,x-18,47,x,31,x+18,47,x+38,54);
   poly('#814360',x-30,51,x-12,44,x,34,x+13,44,x+30,51);
   path('#fb8e6e',x-40,49,x-30,52,x+30,52,x+40,49);r(x-2,27,4,10,ink);
   for(let j=0;j<9;j++)p(x-24+j*6,56,cream);
   glow(x,61,30,'#ffae5c68')
  }
  a.c.restore()
 }
 function sevenLights(a){
  const {r,p,poly,path,grad,glow,oval}=a;
  // 对岸灯船只有七扇窗，返程望错一边时仍能数出来。
  a.c.save();a.c.translate(139,42);a.c.scale(.6,.6);
  for(const x of [0,472]){
   poly('#192045',x-9,98,x+137,98,x+121,110,x+8,110);
   r(x-6,98,141,3,'#ce5a64');r(x-2,101,133,1,'#ffb061');
   r(x+9,79,108,19,ink);r(x+10,81,106,15,'#b36973');
   for(let i=0;i<7;i++){
    const u=x+12+i*15;
    r(u,82,13,13,'#574067');r(u+1,83,11,11,grad(83,11,'#fff9b6','#ffce79','#ef824c'));
    r(u+3,83,1,10,'#f8bc79');r(u+2,85,9,1,'#ffe697');
    glow(u+5,89,13,'#ffa3625c');
    for(let j=0;j<6;j++)r(u+a.rand(5),111+j*3,9-a.rand(6),1,'#fbb3768e')
   }
   r(x+5,77,116,3,'#222043');r(x+5,77,116,1,'#f3ae8f');
   r(x+70,66,33,10,'#c3797c');r(x+72,67,29,8,'#29284c');
   for(const u of [x+74,x+83,x+92])r(u,68,7,6,'#6a73a1');
   r(x+66,64,42,3,ink);r(x+66,64,42,1,'#e6907c');
   r(x+40,50,2,27,ink);r(x+34,59,14,1,ink);r(x+31,63,20,1,ink);
   path(ink,x+11,76,x+41,53,x+70,76);oval(x+41,51,2,2,'#ff7176');p(x+41,51,cream);
   glow(x+41,51,9,'#ff597254');r(x+112,72,2,8,deep);
   oval(x+113,72,2,2,'#78efd1');p(x+113,71,cream)
  }
  a.c.restore()
 }
 function cityPass(leg,returning){
  const sky=panel(riverNight,214,640,141);
  const water=leg===2,shop=leg===1,parked=leg===3;
  const shore=panel(shop?shutters:water?sevenLights:coveredBridge,77,shop?552:water?546:564,141);
  const rail=panel(a=>{
   const {r,glow,line}=a;
   for(let x=0;x<540;x+=36){
    r(x,110,4,28,ink);r(x+1,110,1,22,'#76688b');
    r(x+7,123,1,10,deep);r(x+14,123,1,10,deep);r(x+21,123,1,10,deep);r(x+28,123,1,10,deep)
   }
   r(0,113,540,4,ink);r(0,113,540,1,'#b2778d');
   if(!shop){
    for(let x=0;x<540;x+=270){
     r(x+6,39,5,110,ink);r(x+7,45,1,80,'#8d678a');
     r(x+9,54,23,2,deep);line(x+11,64,x+24,55,ink);
     r(x+27,55,9,4,ink);r(x+28,58,7,2,cream);glow(x+31,60,22,'#ffc44b8a');
     leaves(a,x+15,133,22,18)
    }
   }
  },69,540,141);
  return (a,t)=>{
   const {c,r,p,line,grad,glow}=a;
   const time=parked?2.2:t;
   function pass(image,speed){
    const x=-floor(time*speed%image.width);
    c.drawImage(image,x,0);c.drawImage(image,x+image.width,0)
   }
   pass(sky,10);pass(shore,shop?54:water?19:34);pass(rail,82);
   if(parked){
    r(0,0,480,140,'#14226359');
    r(266,72,5,60,ink);r(267,73,1,58,'#828099');
    r(246,65,45,30,ink);r(247,66,43,28,'#717c9c');r(249,68,39,24,'#2c3460');
    word(a,returning?'桥东':'桥西',259,74,'#8ca4c4');r(254,87,30,1,'#65749d')
   }
   r(0,34,480,105,grad(34,105,'#23365f65','#1c2c5508','#3a447724'));
   for(let i=0;i<142;i++){
    const x=(i*239+floor(i*.03)*47)%480,y=37+(i*37+t*(7+i%4*5))%86;
    p(x,y,'#eefcff73');p(x+1,y+1,'#20224260');
    if(i%4===1){r(x,y-5,1,5,'#c5f6ff36');r(x,y-1,1,2,'#baf0f693')}
   }
   if(!parked){
    const x=491-floor(t*126%671);
    line(x-7,64,x+21,97,'#defaff36',2);glow(x+16,87,52,'#fcf2cb2d')
   }
  }
 }

 function vinyl(a,x,y,w,color='blue'){
  const {r,p,line,poly,path,oval}=a;
  const [light,mid,dark,sink]=color==='red'?['#ffc185','#d05e55','#8c405b','#4f2b50']:
    ['#9cddcf','#367ea5','#2a5280','#302e5c'];
  oval(x+w*.5,y+44,w*.54,3,'#1a173ab0');
  for(const u of [x+3,x+w-9]){
   r(u,y+31,6,14,ink);r(u+1,y+31,3,12,'#585278');r(u+1,y+33,1,8,'#a598a3')
  }
  r(x+1,y-5,w-2,26,ink);r(x+4,y-7,w-8,4,ink);r(x+4,y-5,w-8,3,'#777e9c');
  r(x+5,y-6,w-11,1,'#bbbece');
  poly(ink,x,y+2,x+3,y,x+w-3,y,x+w,y+2,x+w-1,y+27,x+w+3,y+32,x+w+2,y+36,x-2,y+36,x-3,y+32,x+1,y+25);
  r(x+1,y+3,w-2,21,dark);r(x+3,y+2,w-6,17,mid);
  r(x+4,y+1,w-8,1,light);r(x+1,y+4,1,12,light);
  r(x+4,y+19,w-8,1,sink);r(x+3,y+20,w-6,1,dark);
  for(let u=x+8;u<x+w-5;u+=6){
   r(u,y+5,1,10,'#f0ffc834');r(u+1,y+5,1,10,'#1724483d');
   p(u,y+4,light);p(u+1,y+16,sink)
  }
  poly('#86c9ef35',x+3,y+3,x+w-5,y+3,x+w-13,y+8,x+3,y+15);
  r(x,y+23,w,4,sink);poly(mid,x+1,y+25,x+w-2,y+25,x+w+1,y+31,x-2,y+31);
  r(x+2,y+26,w-6,1,'#fff4ba4b');r(x-1,y+31,w+2,1,light);
  r(x-1,y+32,w+2,2,dark);r(x+3,y+34,w-6,1,sink);
  for(let u of [x,x+w-3]){
   r(u,y+14,3,17,ink);r(u+1,y+15,1,12,'#8b818d');r(u+1,y+15,2,3,'#b1b0b3');p(u+1,y+27,cream)
  }
 }
 function seated(a,x,y,look,dir,read=false){
  // 头肩仍使用街坊的角色。坐下时让膝盖探出椅沿，脚悬在踏板上方。
  const {windowBox,line,r,p,oval}=a;
  const side=dir==='left'?-1:1;
  oval(x,y+10,10,2,'#2215316d');
  windowBox(x-10,y-31,21,24,()=>person(a,x,y,look,dir));
  for(let n=0;n<2;n++){
   const u=x+side*(n===0?9:4);
   line(x-2,y-9,u-2,y-6,ink,5);line(u-2,y-5,u-2,y+1,ink,5);
   line(x-1,y-8,u-1,y-5,n?'#545783':'#3a3c67',3);r(u-1,y-4,3,6,'#474d78');
   r(u-3,y+2,6,4,ink);r(u-2,y+3,4,1,'#b68584');p(u-1,y-5,'#a69ccb')
  }
  if(read){
   r(x-17,y-14,15,8,'#b09699');r(x-17,y-15,7,7,'#e5d4b4');r(x-9,y-15,7,7,'#f3dab2');
   for(let j=0;j<3;j++){r(x-16,y-14+j*2,5,1,'#9a7f84');r(x-8,y-14+j*2,5,1,'#836377')}
   r(x-4,y-10,3,2,'#ffcd98')
  }
 }
 function ceiling(a,s){
  const {r,line,p,poly,path,grad,glow,rand}=a;
  r(0,0,480,43,grad(0,43,'#221831','#45324c','#a56067','#bf746b','#5c3a53'));
  for(let x=-28;x<530;x+=29){
   const dx=(x-240)*.38;
   line(x,30,x+dx,0,'#442846',2);line(x+1,30,x+dx+1,0,'#d38976')
  }
  for(const [v,col] of [[4,'#211932'],[5,'#79536b'],[26,'#70415a'],[28,'#ffcf81'],[30,'#7d4c63'],[32,'#2d1f3d'],[40,'#2e203c'],[42,'#865672']])r(0,v,480,1,col);
  for(let x=4;x<480;x+=12){
   r(x,34,7,2,ink);r(x,37,7,1,ink);p(x,36,'#ce807c')
  }
  for(let x of [46,320]){
   const v=s.leg===3?'#99877c':'#ffdb8e';
   poly(ink,x,20,x-5,11,x+103,11,x+99,21);
   r(x,13,98,6,v);r(x+2,14,94,3,s.leg===3?'#c39d88':'#fffbca');
   r(x+4,19,93,1,'#de8565');
   for(let u=x;u<x+98;u+=46){r(u,13,4,6,'#885465');r(u,14,4,1,'#ecaf85')}
   if(s.leg!==3)for(let u=x+10;u<x+98;u+=17)glow(u,16,36,'#ffaf4745')
  }
  path(ink,163,0,166,16,198,26,290,26,303,15,306,0);
  r(174,6,132,25,ink);r(175,7,130,22,'#704664');r(176,8,128,1,'#d39283');r(178,10,124,17,'#251d35');
  for(let x=179;x<301;x+=2)for(let y=11;y<27;y+=2)p(x,y,'#60304b');
  if(s.leg!==3){
   const route16=s.leg===0;
   const destination=route16?(s.returning?'夜校':'桥西'):(s.returning?'桥东':'月牙里');
   digits(a,route16?'16':'28',186,14,'#ffb549',2);
   for(let i=0;i<3;i++)path('#ff9155',207+i*6,15,210+i*6,19,207+i*6,23);
   word(a,destination,destination.length===2?249:243,14,'#ffd06d',4);
   for(const x of [196,264])glow(x,20,22,'#fb722431')
  }else{
   r(228,18,25,1,'#816170');p(301,11,'#ff7651')
  }
  r(10,34,371,6,ink);r(11,35,368,3,'#9b6276');r(12,35,368,1,'#ffd786');
  for(let u of [26,88,199,280,368]){r(u,26,8,15,ink);r(u+1,27,5,13,'#9e747f');r(u+1,28,1,12,'#e1b092');p(u+4,31,cream)}
  for(let i=0;i<22;i++)r(rand(480),rand(23),rand(7)+1,1,'#20204339')
 }
 function railGrip(a,x,y,ang,col){
  const {r,path,p,line,poly}=a;
  const u=x+round(ang*10),v=y+14-round(abs(ang)*2);
  r(x-3,y-3,7,7,ink);r(x-2,y-2,5,5,'#b48276');r(x-2,y-2,2,4,'#ffe598');
  line(x-2,y+3,u-2,v,ink,5);line(x-1,y+3,u-1,v,col,3);line(x-1,y+4,u-1,v,cream);
  for(let k of [-1,0,1]){
   path(ink,u-2+k,v,u-7+k,v+10,u+7+k,v+10,u+2+k,v);
   path(ink,u-2,v+k,u-7,v+10+k,u+7,v+10+k,u+2,v+k)
  }
  path(col,u-2,v,u-7,v+10,u+7,v+10,u+2,v);
  r(u-5,v+9,10,2,col);r(u-4,v+9,6,1,cream);p(u-5,v+6,cream)
 }
 function support(a,x,y,h,lit=false){
  const {r,oval,p}=a;
  oval(x,y+h-2,6,3,ink);oval(x,y+h-3,5,2,'#595372');
  r(x-3,y,7,h,ink);r(x-2,y,5,h-1,lit?'#c3514c':'#b27569');
  r(x-2,y+1,2,h-2,lit?'#ff9166':'#f7ba72');r(x-2,y+1,1,h-2,'#fff6a9');
  r(x+1,y+1,1,h-2,lit?'#922544':'#cb8852');
  for(const top of [y,y+29,y+h-16]){
   r(x-4,top,9,6,ink);r(x-3,top+1,7,4,'#82778f');r(x-2,top+1,2,4,'#c7c0bd');p(x,top+1,cream)
  }
 }
 function cabinWindows(a,s){
  const {r,p,line,path,poly,grad,glow,rand,windowBox}=a;
  // 玻璃边框和半推的小窗。各块玻璃下的远岸用同一坐标平移。
  r(0,37,480,5,ink);r(0,120,480,37,grad(120,37,'#99616b','#c18274','#65465d'));
  r(0,124,480,4,ink);r(0,129,480,2,'#e5ab80');r(0,145,480,4,deep);
  for(const [x,w] of [[0,78],[78,113],[191,93],[284,98],[382,98]]){
   r(x,40,7,84,ink);r(x+1,41,3,82,'#ae7069');r(x+1,44,1,75,'#f6b586');
   r(x,42,w,3,'#49314c');r(x,45,w,2,ink);r(x,117,w,6,ink);
   r(x+8,118,w-9,1,'#7295b4');r(x+10,122,w-12,1,'#bb8e9e');
   r(x+6,47,2,72,'#3370a178');r(x+w-2,47,2,71,'#34274e');
   r(x+6,61,w-8,3,'#2c2241');r(x+6,61,w-8,1,'#81688c');
   r(x+25,59,13,5,ink);r(x+26,60,10,1,'#b5a1aa');r(x+29,62,4,1,'#937585');
   windowBox(x+7,47,w-9,70,()=>{
    r(x+7,47,w,13,'#18142f33');
    poly('#9ff5ff18',x+18,48,x+41,48,x+6,117,x-16,117);
    poly('#c6faff18',x+50,48,x+55,48,x+21,117,x+16,117);
    r(x+w-7,48,3,66,'#77def622');
    for(let i=0;i<18;i++){
     const u=x+rand(w),v=65+rand(49);
     r(u,v,1,2,'#baf7ff80');p(u-1,v-1,'#ecfffd90')
    }
   });
   r(x,132,w,1,'#a85d56');r(x,134,w,2,'#7d4957')
  }
  // 后风窗内侧有两道除雾线和半张透明贴纸。
  r(0,46,7,80,'#69425d');r(8,48,67,67,'#21538435');
  for(let y=72;y<110;y+=8)r(11,y,62,1,'#edd4c330');
  r(13,97,17,15,'#233257af');r(14,98,15,13,'#6684ac');
  path(mint,17,102,25,102,25,108,17,108,17,102);r(19,99,4,2,cream);
  if(s.seen.rear){r(52,70,18,14,'#e8de9b');digits(a,'16',57,74,'#76465c')}
  // 凉风从可推开的半扇小窗进来，雨滴沿着槽口堆成一线。
  for(const x of [123,250,325]){
   r(x,48,3,12,'#191938');r(x,47,1,12,'#bcafba');
   for(let j=0;j<13;j++)p(x-34+rand(64),115+rand(2),'#caefffb5')
  }
  for(let u of [25,92,275,391])glow(u,130,43,'#f8bc7721')
 }
 function rubberFloor(a){
  const {r,p,line,poly,grad,pick,rand}=a;
  r(0,151,480,119,grad(151,119,'#373453','#67506c','#554869','#32294b'));
  for(let i=-1;i<33;i++){
   const x=i*16;
   line(x,152,x+(x-235)*.42,270,'#1c1a3967',2);line(x,152,x+(x-235)*.42,270,'#d9c0a42a')
  }
  for(const u of [10,90,162,239,319,384]){
   poly('#a1eaff17',u,151,u+38,151,u+42+(u-230)*.47,270,u+(u-230)*.44,270)
  }
  for(const v of [161,191,214,246]){
   r(0,v,480,2,'#211a36aa');r(0,v+2,480,1,'#d19a9c61');
   for(let x=0;x<480;x+=33)p(x,v,'#b299a8')
  }
  for(let i=0;i<370;i++){
   const x=rand(480),y=163+rand(105);
   r(x,y,1+rand(7),1,pick(['#ac96b534','#2d234353','#f3d1a720']))
  }
  // 雨水脚印从下客门折向过道，鞋尖和鞋跟分成两小块。
  for(const [x,y] of [[324,207],[335,197],[317,191],[303,185],[280,187],[266,179],[240,183]]){
   poly('#241c426e',x-4,y,x-3,y-3,x+1,y-4,x+4,y,x+3,y+2,x-4,y+3);
   r(x+5,y-2,3,3,'#22194273');r(x-3,y+2,4,1,'#d9bda460')
  }
 }
 function drivingDesk(a,s){
  const {r,p,path,line,poly,oval,glow}=a;
  // 铝合金隔扇，通往前风挡的斜窗。
  r(378,46,12,123,ink);r(380,47,7,120,'#865864');r(381,49,1,117,'#f4b78a');
  line(449,44,476,110,ink,6);line(451,44,476,110,'#e3856a',3);
  poly('#19203a61',455,44,480,44,480,110);
  poly(ink,391,124,402,119,481,119,481,178,399,178,392,174);
  r(393,126,87,50,'#54435e');r(394,127,81,20,'#835365');
  r(408,148,72,2,'#b86053');r(407,171,73,4,'#36203c');
  r(411,129,16,38,'#2e2040');r(413,130,5,25,'#485681');
  r(405,108,10,46,ink);r(407,109,6,39,'#39718c');r(407,110,2,36,'#9cdbce');
  r(414,145,20,8,'#31446c');r(414,146,21,2,'#639cae');
  r(416,154,13,14,ink);r(417,154,7,14,'#5f547a');
  if(s.people){
   seated(a,423,148,'coat',s.seen.driver?'down':'right');
   r(417,122,12,3,'#264b65');r(419,121,8,2,'#36778b');
   r(418,124,14,1,cream);r(423,125,10,1,ink);p(426,122,cream);
   line(425,135,436,138,ink,3);line(425,135,435,137,'#95bab3',2);
   line(421,132,425,139,'#493550')
  }
  line(452,146,437,134,ink,6);line(452,146,437,134,'#75748d',2);
  line(433,141,442,127,ink,3);line(433,141,442,127,'#a0959e');r(433,136,4,3,'#efae7b');
  poly(ink,441,152,451,119,480,115,480,174,450,174);
  poly('#5e4861',444,151,453,121,480,117,480,161,450,166);
  poly('#282745',448,138,454,123,480,119,480,138);
  for(const x of [456,469]){
   oval(x,129,5,4,ink);oval(x,129,4,3,'#6696a3');oval(x,129,3,2,'#294b67');
   line(x,130,x+2,128,gold)
  }
  for(let n=0;n<6;n++)r(451+n*4,137,2,2,n%3?mint:'#fe6452');
  glow(457,132,19,'#9cf9fc35');
  r(453,148,26,2,ink);r(454,151,26,1,'#bd7f7e');r(454,153,13,6,'#342546');
  for(let u=0;u<5;u++)r(455+u*2,154,1,4,'#785a74');
  // 车载刷卡机和硬币箱。
  r(384,126,23,48,ink);r(386,129,19,42,'#567489');
  r(386,128,18,3,'#9bdbcd');r(389,147,13,18,'#30466c');r(390,148,11,14,'#445979');
  r(392,136,8,1,ink);r(391,137,10,1,'#ffd488');
  r(388,110,4,20,ink);r(381,100,19,18,ink);r(382,101,17,16,'#b65357');
  r(384,102,13,6,'#30253e');r(385,103,10,3,mint);oval(390,112,4,3,'#f6b36d');oval(390,112,2,1,'#883c4e');
  // 长方形后视镜，镜中有几张后排椅背。
  r(412,64,3,14,ink);r(395,74,38,16,ink);r(397,76,34,12,'#667da1');
  r(398,77,32,5,'#2a4672');
  for(let x=399;x<428;x+=8){r(x,82,6,5,'#24325a');r(x,82,6,1,blue)}
  if(s.done.bus)ticket(a,401,94,true)
 }
 function bellButton(a,s){
  const {r,p,path,glow,oval}=a;
  support(a,286,31,127);
  r(277,94,19,24,ink);r(278,95,17,22,'#f0a85e');r(279,95,14,2,cream);
  r(279,99,15,5,deep);
  path(cream,284,101,286,99,288,101,288,102,284,102,284,101);
  oval(286,110,6,6,'#652949');oval(286,110,5,5,s.seen.bell?'#ffbd63':'#ef474a');
  r(283,107,5,1,cream);p(282,109,'#ffaf8c');
  if(s.seen.bell){glow(286,110,19,'#ffab3f8d');r(279,100,3,2,'#ff634e');r(290,100,3,2,'#ff634e')}
 }
 function frontSeats(a,x,w){
  const {r,p,line,poly,path,oval,grad}=a;
  // 近景椅背向左右倾开，过道中央留出完整的下车踏板。
  const off=round((x-240)*.055);
  poly(ink,x,237,x+w,237,x+w+off,271,x+off,271);
  for(let i=0;i<2;i++){
   const u=x+i*round(w/2),k=round(w/2)-1;
   r(u+3,212,k-6,13,ink);r(u+6,210,k-12,13,ink);
   r(u+5,213,k-10,10,'#6b6580');r(u+7,211,k-14,2,'#8e7387');r(u+7,215,k-14,8,'#211e3f');
   r(u+6,212,k-12,1,'#c1b3ae');
   poly(ink,u,227,u+4,221,u+k-4,221,u+k,225,u+k+off,270,u+off,270);
   poly(grad(226,45,'#33507e','#2e385c','#211f3f'),u+2,227,u+5,223,u+k-5,223,u+k-2,226,u+k+off-2,270,u+off+2,270);
   path('#7197ba',u+2,228,u+5,223,u+k-5,223,u+k-2,226);
   r(u+7,224,k-15,1,'#4d7198');
   line(u+4,232,u+off+4,265,'#425279');
   line(u+k-5,233,u+k+off-5,265,'#181833',2);
   r(u+7,239,k-15,3,'#191b3b');r(u+7,239,k-15,1,'#57577c');
   p(u+7,236,'#787097');p(u+k-8,236,'#787097')
  }
 }
 function nearDoor(a,s){
  const {r,line,poly,path,grad,glow,oval}=a;
  poly(ink,309,216,380,216,409,272,295,272);
  for(let j=0;j<4;j++){
   const x=311-j*3,y=218+j*13,w=69+j*7;
   r(x,y,w,12,'#3b314b');r(x,y,w,2,s.seen.exit?'#fff4a4':'#f2a35c');
   r(x,y+2,w,4,'#655167');r(x,y+6,w,2,'#29233f');
   for(let u=x+3;u<x+w-2;u+=4)r(u,y+2,1,4,'#373551')
  }
  if(s.seen.exit)glow(345,224,47,'#ffb33f5e');
  for(const x of [305,384]){
   const v=x>320?1:-1;
   line(x-6,197,x+v*19-6,271,ink,12);
   line(x-3,198,x+v*19-3,271,'#a35654',6);
   line(x-2,198,x+v*19-2,271,'#ffcd75',2);
   oval(x,198,6,5,ink);oval(x,198,5,4,'#eb9857');r(x-3,195,5,1,cream);
   for(let i=0;i<3;i++)r(x+i*4*v-4,207+i*15,9,4,'#312644')
  }
  frontSeats(a,-6,110);frontSeats(a,126,69);frontSeats(a,231,65);frontSeats(a,399,90);
  // 门边收起来的长柄伞、搭在前排椅背的提袋。
  path('#e09674',48,220,48,216,46,214,43,214,41,216,41,222,44,233);
  path('#fbd288',49,220,49,216,46,213,43,213,40,216,40,222,43,233);
  poly(ink,37,226,51,224,58,270,45,270);
  poly('#964459',39,227,50,226,56,269,46,269);
  poly('#db6459',39,227,42,226,51,270,47,270);
  line(41,237,52,235,'#632344',3);line(41,236,52,234,'#ff9775');
  for(const x of [158,175]){
   line(x,215,x,244,'#674059',3);line(x+1,216,x+1,244,'#dc9764')
  }
  r(152,239,33,33,ink);r(154,240,29,32,'#924e55');r(155,242,27,22,'#c77a59');
  r(156,242,25,1,'#f6b46c');r(157,246,23,12,'#6b4155');r(158,247,21,10,'#a15959');
  r(160,247,17,1,gold);r(167,245,3,6,'#ffbe74');
  r(0,223,480,47,grad(223,47,'#140e2a00','#17153996'));
  if(s.done.bus){
   // 两个透光孔并排挂在临窗扶手上。
   r(255,217,2,14,'#f2c586');ticket(a,245,228,true)
  }
 }
 function carriage(s){
  const [returning]=s.personal,pass=cityPass(s.leg,returning);
  const car=panel(a=>{
   const {r,p,poly,grad,glow,line,path,oval}=a;
   cabinWindows(a,s);ceiling(a,{...s,returning});rubberFloor(a);
   for(const [x,w,hue] of [[17,32],[52,32],[101,37],[141,37],[225,26,'red'],[253,26,'red'],[310,31],[344,31]]){
    vinyl(a,x,120,w,hue)
   }
   if(s.people){
    seated(a,64,150,'aunt','left',true);
    seated(a,358,149,'student','left');
    r(345,138,9,6,ink);r(346,138,7,5,'#c26f5e');r(348,139,5,1,gold)
   }
   if(s.seen.seat||s.done.bus)ticket(a,106,143,s.done.bus);
   if(s.done.bus){
    for(const x of [112,142,169,310,342]){
     r(x,66,1,9,gold);
     poly('#f29259',x-7,71,x,68,x+7,71,x+5,80,x,82,x-5,80);
     r(x-4,71,9,8,'#ffb94f');r(x-2,71,5,8,cream);r(x-2,81,5,2,'#b1314f');r(x,82,1,4,gold);
     glow(x,75,17,'#ffb74587')
    }
   }
   support(a,89,33,126);support(a,208,32,135,s.seen.pole);
   bellButton(a,s);drivingDesk(a,s);
   r(0,166,480,42,grad(166,42,'#190d3031','#342b4e00'));
   if(s.leg===3)r(0,0,480,270,'#14174059');
   for(let i=0;i<3;i++)path('#ffcf72ad',334,202+i,346,210+i,358,202+i);
   for(const x of [0,480])glow(x,111,100,'#25143c72')
  });
  const front=panel(a=>nearDoor(a,s));
  return {front,move(a,t){
   const {c,r,p,line,oval,glow}=a;
   pass(a,t);
   c.drawImage(car,0,0);
   const sway=s.leg===3?0:sin(t*1.9)*.27+cos(t*4)*.13;
   for(const x of [49,114,160,240,318,355])railGrip(a,x,37,sway+sin(x)*.11,s.seen.pole?'#e88361':'#edb867');
   // 驾驶台上的铁笼风扇。在终点熄火后停住。
   const x=443,y=46;
   r(x-2,19,5,34,ink);oval(x,y,16,16,ink);oval(x,y,14,14,'#333555');
   for(let i=0;i<3;i++){
    const k=i*(PI*2/3)+(s.leg===3?0:t*6.4);
    line(x-1,y-1,x+10*cos(k)-1,y+10*sin(k)-1,'#619797',4);
    line(x,y,x+12*cos(k),y+12*sin(k),'#92b7ac')
   }
   for(let i=0;i<12;i++){
    const k=i*PI/6;
    line(x,y,x+14*cos(k),y+14*sin(k),'#231e42')
   }
   for(let j=0;j<50;j++)p(x+14*cos(j*PI/25),y+14*sin(j*PI/25),'#8c8ea0');
   oval(x,y,4,4,ink);oval(x,y,3,3,'#bc8170');r(x-2,y-1,3,1,cream);
   if(s.leg!==3){
    const sun=499-floor(t*111%645);
    glow(sun,165,73,'#ffbf842e');
    r(386,103,3+round(sin(t*3)),2,'#d8ffdc')
   }
   if(s.seen.bell)glow(286,110,14+round(sin(t*2.6)*4),'#ffdb8b61')
  }}
 }
 scene('carriage',cabin,['bus'],carriage,tasks=>[tasks.bus?.dir===1]);

 // 西堤街口。雨脚从铁锚巷那头扫过来，巷底的太阳还照在水上。
 const cloths=[
  ['#d24455','#ff7866','#fff4be'],
  ['#2465a0','#5ac5db','#fff6da'],
  ['#d27b2f','#ffc247','#fff5a4']
 ];
 const loanColors=[
  ['#d63c58','#873459','#ff8069'],
  ['#2079b0','#274982','#79e4e8'],
  ['#348a78','#25536c','#a1d678']
 ];
 function sunShower(a,phase){
  const {r,p,line,poly,path,grad,glow,oval,rand,pick}=a;
  r(0,0,480,176,grad(0,128,'#4d65a5','#889ec0','#e5bec0','#ffbe88','#fff4ac'));
  // 斜阳与云缝。雨里屋顶的阴面仍然带着青色。
  for(let i=0;i<88;i++){
   const x=60+rand(294),y=4+rand(50);
   const h=rand(3)+1,w=rand(28)+4;
   if((x-186)**2+(y-42)**2>600)r(x,y,w,h,pick(['#ffd4af68','#7f71ab6d','#edb7c085','#f7cbad83']))
  }
  glow(196,45,87,'#ffcb769c');oval(196,45,12,12,'#fff7bc');glow(196,45,34,'#fff4929f');
  r(171,48,19,2,'#ffdeb597');r(193,54,36,1,'#fffcd6be');
  W.hourSky?.(a.c,'street',phase);
  for(let j=0;j<3;j++){
   const paint=['#ce8e95','#9a7797','#68648b'][j];
   for(let x=109;x<286;){
    const w=5+rand(11),y=58+j*11+rand(19);
    r(x,y,w,114-y,paint);r(x,y,2,109-y,'#fff1c742');
    if(!rand(3)){r(x+2,y-5,1,6,paint);r(x,y-4,6,1,paint)}
    for(let i=y+3;i<107;i+=4)for(let k=x+2;k<x+w-2;k+=4)
     if(rand(2))r(k,i,2,2,pick(['#ffe6af8a','#654d7b6b','#9eb0c276']));
    x+=w+rand(4)
   }
  }
  // 街口尽头露出来的一截江，一艘刚离岸的渡轮。
  r(109,99,197,32,grad(99,32,'#f8b28f','#f4ccb2','#98a2bb','#506687'));
  for(let i=0;i<100;i++)r(148+rand(132),100+rand(25),2+rand(13),1,pick(['#fff6bd','#ffe8a1','#b287a4','#fff3b794']));
  poly('#68485d',176,105,214,105,209,110,184,110);
  r(182,100,26,6,'#ffebb1');r(180,99,30,1,'#564c74');
  for(let u=184;u<208;u+=4)r(u,102,3,2,'#78516c');
  r(192,95,10,4,'#fff5c8');r(190,94,13,2,'#825667');r(196,90,1,5,'#7f4c68');
  for(let i=158;i<280;i+=15)r(i,112,2,15,'#66577b');
  r(156,114,117,2,'#604762');r(157,114,117,1,'#ffce92');
  // 沿坡道缩小的骑楼与行道树，保持中间到江边的视线。
  for(const [x,y,w,h,side] of [[151,76,33,46,-1],[130,58,34,80,-1],[117,28,26,121,-1],
   [218,75,33,52,1],[239,59,35,83,1],[250,45,38,107,1]]){
   const col=side>0?'#95727f':'#66688d',shade=side>0?'#e1a183':'#af8594';
   const l=side>0?x:x+w,u=l+w*side;
   poly(col,l,y+8,u,y,u,y+h,l,y+h-4);
   line(l,y+8,u,y,deep,2);line(l,y+9,u,y+1,shade);
   for(let i=0;i<3;i++){
    const dx=l+side*(5+i*9),v=y+13-i*2;
    r(dx,v,5,9,'#544569');r(dx+1,v,2,6,shade);
    if(h>52){r(dx,v+18,5,9,'#433c63');r(dx+1,v+18,2,6,shade)}
   }
   line(l,y+h-20,u,y+h-14,shade,3);line(l,y+h-18,u,y+h-12,deep);
   r(l,y+h-16,3,15,shade)
  }
  for(const [x,y,h] of [[170,122,26],[229,129,36],[141,144,38],[258,147,51]]){
   line(x,y,x+1,y-h,'#624657',3);line(x+1,y-8,x+10,y-24,'#63486b',2);
   leaves(a,x,y-h,round(h*.44),round(h*.58),['#49496f','#48657a','#649484','#b4bc82','#ffe39a'])
  }
  poly('#a18496',119,157,177,122,232,122,292,157);
  poly('#f6c694',161,155,187,123,215,123,246,155);
  for(let i=0;i<38;i++)r(174+rand(56),124+rand(27),2+rand(19),1,'#ffeda68f');
  glow(198,87,73,'#ffd98658');
  for(const x of [135,245]){
   r(x,35,3,115,deep);r(x+1,35,1,110,'#867585');
   r(x-8,39,18,3,deep);r(x-8,39,16,1,'#b49f8e');
   for(let i=-6;i<8;i+=4){r(x+i,36,2,4,deep);p(x+i,36,cream)}
  }
  for(const j of [0,3,9])cord(a,135,37+j,246,36+j,12+j/2,'#483956');
  cord(a,130,32,292,17,8,deep);cord(a,117,4,246,36,9,ink);
  cord(a,143,6,259,18,23,deep);
  for(const x of [140,242])path(ink,x-2,42,x-6,51,x+2,65,x+3,92)
 }
 function streetFloor(a){
  const {r,line,grad,poly,rand,pick}=a;
  r(0,155,480,115,grad(155,115,'#a090a3','#7e8eaa','#766f93','#4e4675','#262645'));
  poly('#f4bd877a',177,156,235,155,330,270,104,270);
  for(let x=-22;x<500;x+=34){
   const u=x+(x-205)*.57;
   line(x,156,u,270,'#413c6875');line(x+1,156,u+1,270,'#cabcc657')
  }
  for(let v=159,step=9;v<270;step+=3,v+=step){
   r(0,v,480,1,'#3f3d667d');r(0,v+1,480,1,'#ede2cf4c')
  }
  for(let i=0;i<520;i++){
   const x=rand(480),y=156+rand(114);
   r(x,y,rand(6)+1,1,pick(['#554b6661','#3e376360','#f4e6d854']))
  }
  for(let i=0;i<68;i++){
   const x=193+rand(32),v=158+rand(112);
   r(x+(rand(6)-3)*(v-155)*.18,v,2+rand(18),1,pick(['#fff2afaa','#ffb87097','#fff7ccd4']))
  }
  poly('#231e475c',0,157,127,174,116,201,61,214,0,211);
  poly('#33244d66',242,165,480,146,480,217,429,211,424,200,372,197,351,191,282,190)
 }
 function sill(a,x,y,w,h){
  const {r,p,line,poly,grad,rand}=a;
  r(x,y,w,h,'#492b49');r(x+1,y+1,w-2,h-1,'#915969');
  r(x+3,y+2,w-6,h-4,grad(y,h,'#413660','#4f6681','#6dafaf'));
  poly('#ffda9e42',x+4,y+3,x+w-6,y+3,x+3,y+h-3);
  for(let u=x+9;u<x+w-6;u+=9){
   r(u,y+2,2,h-4,deep);r(u+1,y+2,1,h-5,'#946475')
  }
  r(x+2,y+h-10,w-4,2,deep);r(x-2,y+h,w+4,4,deep);
  r(x-1,y+h,w+2,2,'#b87770');r(x,y+h,w-1,1,'#f0b47e');
  for(let n=0;n<6;n++)p(x+rand(w),y+rand(h),'#c3f4ef8b')
 }
 function pot(a,x,y,w){
  const {line,poly,r,p,oval,rand,pick}=a;
  oval(x,y,w+3,2,'#1816388f');
  poly(ink,x-w,y-w,x+w,y-w,x+w-2,y,x-w+2,y);
  poly('#99505b',x-w+1,y-w,x+w-2,y-w,x+w-3,y-1,x-w+3,y-1);
  r(x-w,y-w,w*2,2,'#ef9c68');r(x-w+2,y-w+2,2,w-4,'#d2785a');
  for(let i=0;i<13;i++){
   const dx=rand(w*4)-2*w,dy=rand(w*2)+4;
   const col=pick(['#26495c','#376c6b','#67966b','#a7c577']);
   line(x,y-w,x+dx,y-w-dy,col,2);
   oval(x+dx,y-w-dy,2,2,col);p(x+dx-1,y-w-dy-2,'#d1da89')
  }
 }
 function plaster(a){
  const {r,p,line,path,poly,grad,rand,pick}=a;
  // 左边修伞铺楼上的窗，晾着还来不及收的一串袜子。
  poly('#ca8b7a',0,0,124,0,124,148,0,164);
  poly('#784d68',124,0,138,19,138,140,124,150);
  r(0,0,121,69,grad(0,69,'#ad7277','#e6ac83','#9c6974'));
  r(0,48,121,4,'#643e56');r(0,47,121,2,'#fac287');
  for(let i=0;i<49;i++)r(rand(120),rand(60),2+rand(8),1,pick(['#ffcf9160','#6a475853','#fcb69451']));
  sill(a,14,2,42,35);sill(a,76,0,35,40);
  for(let i=0;i<4;i++)pot(a,18+i*11,37,5);
  r(115,0,6,104,'#492f4e');r(117,0,3,104,'#95707b');r(117,0,1,104,'#f1b387');
  for(let y=11;y<92;y+=32)r(114,y,8,3,deep);
  const yAt=cord(a,82,3,164,13,9);
  for(const [x,col] of [[96,'#ffc452'],[108,'#db6164'],[122,'#78c4b6'],[141,'#f8e9c1']]){
   const y=yAt(x);
   r(x-1,y,7,13,deep);r(x,y+1,5,11,col);r(x+1,y+2,1,7,'#fbfbd981');
   r(x-2,y+10,6,3,col);r(x+1,y-2,2,5,'#b45e51')
  }
  // 右边照相馆的阳台，左端山墙伸进巷子。
  poly('#864e67',251,33,275,0,407,0,425,152,252,161);
  poly('#bb796f',252,32,274,7,274,152,252,153);
  r(270,0,146,163,grad(0,163,'#b37779','#dca880','#754a60','#644159'));
  for(let i=0;i<110;i++){
   const x=273+rand(134),y=rand(62);
   r(x,y,3+rand(6),2,pick(['#7c42583e','#ffd79952','#995a5e49']))
  }
  for(const u of [282,338,379])sill(a,u,-8,34,41);
  r(271,32,148,10,deep);r(272,33,145,6,'#8b4a60');r(274,32,144,2,'#ffb776');
  for(let i=0;i<16;i++){
   const x=278+i*9;
   r(x,16,2,16,'#422a4c');r(x+1,17,1,13,'#775370')
  }
  r(276,14,142,3,deep);r(276,14,142,1,'#d5977d');
  for(const u of [275,284,348,358,385])pot(a,u,32,6);
  path(ink,412,7,423,26,423,117,451,143);
  for(let i=0;i<10;i++){
   const x=407+rand(70),y=12+rand(47);
   leaves(a,x,y,14+rand(19),12+rand(19),wetLeaves)
  }
  for(let i=0;i<6;i++)leaves(a,418+rand(70),101+rand(23),22,24,['#1d3058','#374f70','#466879','#648b81','#b6c677']);
  line(463,0,464,165,ink,10);line(467,0,469,164,'#74445a',3);
  line(466,65,442,24,deep,8);line(471,77,486,43,ink,8)
 }
 function octagon(a,x,y,radius,colors,holes=false){
  const {r,p,line,path,poly,oval,glow}=a;
  const corners=[];
  for(let i=0;i<=8;i++){
   const k=i*PI/4-PI/2;
   corners.push([x+round(radius*cos(k)),y+round(radius*.84*sin(k))])
  }
  for(let i=0;i<8;i++){
   const [u,v]=corners[i],[q,d]=corners[i+1];
   const m=round((u+q)*.5+(x-(u+q)*.5)*.08),n=round((v+d)*.5+(y-(v+d)*.5)*.08);
   poly(i<3||i===7?colors[i%2?0:2]:i%2?colors[1]:colors[0],x,y,u,v,m,n,q,d);
   line(x,y,u,v,colors[1]);path(ink,u,v,m,n,q,d);
   p(u,v,cream);p(m,n-1,colors[2])
  }
  if(holes){
   const u=x-round(radius*.43),v=y-round(radius*.2),q=x+round(radius*.36),d=y-round(radius*.39);
   oval(u,v,6,6,'#7b4248');oval(u,v,5,5,'#ffdc6b');oval(u,v,4,4,'#5f92b2');
   line(u-3,v+1,u+1,v-3,'#ccebed',2);p(u+1,v+2,cream);
   for(const [w,col] of [[6,ink],[5,'#54dbff'],[3,'#5978a3']])
    poly(col,q-w,d,q,d-w,q+w+1,d,q,d+w+1);
   line(q-2,d,q,d-2,'#d9fffe');glow(u,v,12,'#ffe8725f')
  }
  oval(x,y,3,3,ink);oval(x,y,2,2,gold);r(x-1,y-1,2,1,cream)
 }
 function umbrellaShop(a,s){
  const {r,p,line,poly,oval,path,grad,glow}=a;
  r(0,61,122,103,ink);r(0,69,118,93,grad(69,93,'#4a3456','#844854','#5a3a5c'));
  for(let x=2;x<116;x+=11){
   r(x,72,1,90,'#4b3251');r(x+1,72,1,79,'#a85d5e')
  }
  r(0,155,120,9,'#884b5a');r(0,155,120,2,'#ffc481');
  r(0,164,126,8,'#4e4058');r(0,166,125,2,'#a6797b');
  r(8,73,103,55,deep);r(10,74,99,51,'#544765');
  for(let x=11;x<107;x+=14){
   r(x,78,12,40,grad(78,42,'#a75859','#ffd27c','#c77459'));r(x,86,12,2,'#8b545d')
  }
  glow(52,98,60,'#ffb74185');
  for(const [x,j,col] of [[16,0,'#c54c65'],[22,4,'#4aa9b7'],[31,1,'#f6ae4a'],[95,1,'#db747a'],[104,6,'#7861a4']]){
   path(ink,x-3,84+j,x-3,81+j,x,80+j,x+1,81+j,x+1,95+j);
   path('#ffcb85',x-2,84+j,x-2,82+j,x,82+j,x,95+j);
   poly(ink,x-5,90+j,x+4,90+j,x,120,x-1,120);
   poly(col,x-4,91+j,x+3,91+j,x,117,x-1,117);r(x-3,97+j,6,2,cream)
  }
  // 遮雨的瓦檐，三角木托与修伞招牌。
  poly(ink,0,50,115,50,128,67,128,76,0,76);
  poly('#286578',0,52,114,52,124,68,0,68);
  for(let x=-4;x<116;x+=7){
   line(x,52,x+5,67,'#43908d',4);line(x,52,x+5,67,'#99c7af');
   r(x+4,67,6,3,'#193b58');r(x+4,67,6,1,'#a3dbbb');r(x+4,70,5,1,'#538598')
  }
  r(0,71,126,3,'#7d4259');r(1,71,125,1,'#fdc78c');
  r(29,49,62,22,ink);r(31,50,58,18,'#6b3045');r(32,51,56,16,'#bf7555');
  r(33,52,54,14,'#274c5a');
  word(a,'修伞',46,54,cream,6,bigGlyphs);
  for(const x of [38,81]){r(x,58,3,1,gold);p(x+1,57,gold);p(x+1,59,gold)}
  for(const x of [8,110]){
   r(x-3,74,7,89,ink);r(x-2,75,5,85,'#a04d4c');r(x+1,76,1,84,'#e2815b');
   r(x-4,78,10,4,'#f2a661');r(x-4,147,10,11,'#5b3553')
  }
  // 伞摊摊主往前探头，手边摆着线轴和剪刀。
  if(s.people)person(a,97,144,'vendor','left',0,'dusk');
  r(14,133,96,31,ink);r(16,134,92,28,'#854a4b');
  r(16,136,92,2,'#df8b5e');r(15,141,94,3,'#56314d');
  for(let x=19;x<106;x+=15){
   r(x,145,13,14,'#58354c');r(x+1,146,11,12,'#ae5c4f');r(x+3,148,6,1,'#eb915b')
  }
  r(10,129,103,7,ink);r(11,130,101,4,'#c67657');r(12,130,100,1,'#ffbe72');
  for(const [x,col] of [[18,cream],[26,'#f05d50'],[82,'#4bb4b1']]){
   r(x-1,120,7,10,ink);r(x,121,5,8,col);r(x-1,122,7,1,'#8c5958');r(x-1,127,7,1,'#775465')
  }
  for(let x of [95,100]){oval(x,127,3,3,ink);oval(x,127,2,2,'#e57860');p(x,127,ink)}
  line(95,126,102,117,blue);line(100,126,91,119,'#fddeaf');
  r(58,115,4,53,ink);r(59,125,2,41,gold);r(48,165,25,5,ink);r(49,165,22,2,'#c68f67');
  octagon(a,60,112,29,loanColors[0],true);
  if(s.seen.umb)glow(57,110,26,'#fff2a453');
  if(s.done.umb){
   for(let k=0;k<3;k++){
    const x=33+k*28,shade=loanColors[s.personal[k+1]];
    path('#ffd596',x-1,135,x-2,140,x+2,143,x+5,137);
    r(x-10,140,23,18,ink);r(x-9,141,21,16,'#fff0bc');r(x-8,142,19,14,shade[0]);
    r(x-7,144,17,1,shade[2]);r(x,139,2,4,ink);
    if(k===0){oval(x+1,150,4,3,gold);r(x-4,152,10,1,cream);p(x+1,147,cream)}
    if(k===1)poly(cream,x-4,150,x+1,146,x+6,150,x+1,155);
    if(k===2){for(const d of [-1,1]){oval(x+1+d*3,150,2,2,cream);oval(x+1,150+d*3,2,2,cream)}p(x+1,150,gold)}
   }
   for(const [x,k] of [[109,0],[21,1]]){
    r(x,154,2,22,ink);parasol(a,x,161,16,...loanColors[s.personal[k+1]])
   }
  }
  pot(a,9,174,8);pot(a,118,176,6)
 }

 function filmShop(a,s){
  const {r,p,line,poly,oval,path,grad,glow}=a;
  r(267,61,104,103,ink);r(269,73,101,89,grad(73,89,'#543151','#bd6253','#84526a'));
  r(258,72,11,89,deep);r(260,75,7,82,'#9f5254');r(261,77,2,76,'#e39b64');
  r(254,156,111,12,deep);r(254,156,108,3,'#ce8064');r(255,158,108,2,'#775364');
  r(257,165,110,3,'#ac7b78');r(289,168,53,6,deep);r(289,168,53,2,'#d4806a');
  // 左边的六扇小窗，每一张试色条留下不同的河水。
  r(270,82,33,59,ink);r(272,83,29,56,'#783c51');
  r(273,85,27,53,grad(85,53,'#704561','#ffb766','#844d6c'));
  for(let i=0;i<6;i++){
   const x=275+i%2*12,y=89+floor(i/2)*15;
   const col=['#83599e','#d6718b','#548da5','#4ba097','#d88158','#926eb1'][i];
   r(x-1,y-1,12,15,'#693950');r(x,y,11,13,'#fff1ca');
   r(x+1,y+1,9,9,col);r(x+1,y+1,9,3,'#ffbd74');r(x+2,y+6,7,2,'#332850');
   r(x+4,y+4,4,2,cream);p(x+7,y+2,cream);r(x+5,y-1,2,2,deep)
  }
  poly('#fefac034',273,84,283,84,301,127,301,138,296,138);
  r(274,138,25,2,'#eba474');
  // 磨砂门后亮着放大机的灯。访问后开一道门缝。
  r(303,82,36,77,ink);r(305,84,32,74,grad(84,74,'#ffaf61','#ffd685','#b55d51'));
  for(let x=306;x<336;x+=6)r(x,88,2,65,'#fff4cd44');
  r(305,112,32,7,'#75405c');r(306,112,30,1,cream);r(305,145,30,2,'#ffcf74');
  const width=s.seen.photo?19:28;
  r(306,87,width,70,'#542f4d');r(307,89,width-2,66,'#a84f4c');r(308,90,width-4,45,'#40284c');
  r(309,91,width-6,43,grad(91,43,'#723b53','#f29459','#7f5d74'));
  r(309,101,width-5,2,deep);r(309,131,width-6,1,'#eb8b5e');
  r(309,138,width-6,13,'#813d4a');r(310,139,width-8,1,'#ce6a50');
  r(302+width,121,3,10,'#3d263e');r(303+width,122,1,8,cream);
  poly('#fffec341',309,92,315,92,303+width,119,303+width,129);
  if(s.seen.photo){
   glow(330,122,22,'#ffd557ac');
   poly('#ffe58e54',324,158,336,158,349,176,318,176)
  }
  r(340,83,23,67,deep);r(342,85,19,62,grad(85,62,'#88465a','#fdaf68','#844758'));
  for(let y of [102,124,146])r(341,y,21,3,'#613351');
  for(let y of [95,117])for(let x of [345,354]){
   r(x-1,y-2,7,8,ink);r(x,y-1,5,6,'#e68746');r(x+1,y-1,2,5,gold)
  }
  r(338,108,2,47,'#58304c');
  // 胶片边孔和老相机形状的横匾。
  r(257,48,112,30,ink);r(259,49,108,27,'#96505f');r(260,51,106,23,'#4f304c');
  for(let x=262;x<363;x+=6){
   r(x,52,3,2,'#f4cc92');r(x,71,3,2,'#deb480')
  }
  word(a,'照相馆',297,57,cream,6,bigGlyphs);
  r(268,57,23,13,ink);r(269,58,21,10,'#e5b277');r(273,55,7,3,'#fff0ac');
  r(269,61,21,5,'#754557');r(284,59,4,2,cream);
  oval(278,63,6,6,ink);oval(278,63,5,5,'#f6ce82');oval(278,63,4,4,'#37677b');oval(278,63,2,2,ink);
  p(276,61,cream);
  for(const x of [350,354,358])r(x,58,3,10,x===350?'#f17754':x===354?'#ffd652':'#76b1ab');
  // 帆布折篷与夹在篷底的冲印样片。
  poly(ink,256,76,368,76,364,87,250,87);
  for(let x=257;x<368;x+=9){
   const j=(x-257)/9;
   poly(j%2?'#97465a':'#ffcc89',x,77,x+9,77,x+3,85,x-6,85);
   r(x-6,84,9,4,j%2?'#723350':'#e69268');r(x-4,88,5,1,j%2?'#652c4c':'#a85253')
  }
  if(s.seen.photo){
   const rope=cord(a,254,87,361,83,12);
   for(let x=266;x<=355;x+=16){
    const y=rope(x);
    r(x-4,y+1,10,12,ink);r(x-4,y,9,12,'#fee7b6');r(x-3,y+1,7,8,'#8b70a3');r(x-2,y+6,6,1,'#ed9f83');
    r(x,y-2,2,5,'#813f55')
   }
  }
  pot(a,265,165,7);pot(a,347,170,8);
  glow(319,123,51,'#ff94431e')
 }
 function fleaMarket(a,s){
  const {r,p,line,oval,poly,path,grad,glow}=a;
  r(371,44,44,105,'#365979');r(372,50,42,96,'#567280');
  for(let y=53;y<99;y+=4)r(373,y,40,1,'#2b4b70');
  r(372,75,41,64,deep);r(374,80,37,59,grad(80,59,'#483954','#90646f','#533957'));
  r(375,91,36,2,gold);r(374,114,37,3,'#312042');r(374,113,37,1,'#de8c61');
  for(let i=0;i<4;i++){
   const x=377+i*8;
   r(x,95,6,18,'#392544');r(x+1,96,4,15,['#9b5050','#dc9462','#54888d','#a9b174'][i]);r(x,99,5,2,cream)
  }
  leaves(a,396,36,27,13,wetLeaves);
  r(367,58,50,18,ink);r(368,60,48,14,'#267176');r(370,60,44,1,'#88bf91');
  word(a,'旧货',379,62,cream,5,bigGlyphs);
  for(let x of [369,414]){r(x,76,4,83,deep);r(x+1,76,1,74,'#f3b17e')}
  poly(ink,359,79,419,79,432,99,354,99);poly('#d58f54',361,81,417,81,429,97,356,97);
  for(let x=364;x<420;x+=7){
   line(x,81,x+(x-380)*.24,96,'#f4c871',3);
   line(x,81,x+(x-380)*.24,96,'#fbeeb0')
  }
  r(355,97,76,5,'#844451');r(355,97,76,1,'#ffdc7d');
  r(357,102,72,2,ink);
  if(s.people)person(a,394,132,'worker','left',0,'dusk');
  // 展台由一只旧木箱和装书的小车拼成。
  oval(380,187,44,6,'#201d398c');
  for(const x of [357,405]){oval(x,182,8,8,ink);oval(x,182,5,5,'#6c5671');oval(x,182,2,2,'#aea1a3')}
  r(347,150,70,32,ink);r(349,153,66,27,'#8f5156');
  for(let y=155;y<180;y+=7){r(350,y,63,6,'#af6d55');r(351,y,63,1,'#e9a26b')}
  r(345,147,74,8,ink);r(346,148,72,4,'#e8aa67');r(348,148,70,1,'#ffe791');
  for(const x of [351,390,411]){r(x,154,4,26,'#674150');r(x+1,154,2,24,'#b99a80')}
  // 蓝色的显像管、红色调台旋钮。
  r(351,122,35,26,ink);r(353,123,31,23,'#e1b496');r(354,124,30,1,cream);
  r(354,126,23,18,'#37274b');r(355,128,21,14,'#295067');
  r(357,127,17,16,'#46898b');r(356,129,19,12,s.seen.cart?'#7eddd3':'#337080');
  poly('#ccf1d69a',357,129,363,129,356,138);
  for(let y of [129,135]){oval(380,y,2,2,ink);p(380,y,'#ffae63')}
  r(379,140,4,1,'#6d434f');r(379,142,4,1,'#6d434f');
  path(ink,355,109,367,122,379,110);
  if(s.seen.cart){
   r(359,138,12,1,'#3f6779');oval(365,135,4,3,'#fff29d');r(361,135,10,1,'#ffb867');
   glow(364,135,22,'#81ffce8a')
  }
  r(394,127,3,21,deep);r(388,144,14,4,'#527c7c');
  oval(395,129,10,10,ink);oval(395,129,9,9,'#6e9b99');
  for(let j=0;j<8;j++)line(395,129,395+8*cos(j*PI/4),129+8*sin(j*PI/4),deep);
  for(let i=0;i<3;i++){
   const y=174-i*5;
   r(363+i*2,y,24,6,ink);r(364+i*2,y+1,22,4,['#db7257','#ffd88b','#51839b'][i]);
   r(367+i*2,y+2,18,1,cream)
  }
  r(394,161,14,16,deep);r(395,162,12,14,'#ffdeb2');digits(a,'5',399,166,'#8e4952');
  pot(a,454,171,8);pot(a,474,171,13);exitArrow(a,438,128,1,true)
 }
 function paddle(a,x,y,k){
  const {r,p,oval}=a;
  for(let j=0;j<3;j++){
   const v=k+j*PI*2/3;
   a.line(x,y,x+5*cos(v),y+5*sin(v),'#b2d4b7',2);
   oval(x+5*cos(v),y+5*sin(v),2,2,'#e0e0af')
  }
  oval(x,y,2,2,ink);p(x,y,gold)
 }
 function icyCart(a,s){
  const {r,p,line,poly,oval,path,glow}=a;
  const win=s.done.pen,k=s.personal[0],cloth=cloths[k];
  oval(164,187,51,6,'#24183c94');
  // 三轮车靠左是保温箱，车头小竹筐一直空着半格等手帕伞。
  for(const [x,y,n] of [[131,172,11],[149,176,13],[205,177,12]]){
   for(let i=0;i<12;i++)line(x,y,x+(n-1)*cos(i*PI/6),y+(n-1)*sin(i*PI/6),'#3b425c');
   for(let i=0;i<86;i++){
    const v=i*PI/43;
    for(let j=0;j<3;j++)p(x+(n-j)*cos(v),y+(n-j)*sin(v),j<2?ink:'#f4d9ab')
   }
   oval(x,y,3,3,ink);p(x,y,'#f6e4c8')
  }
  for(const [x,y,u,v] of [[148,176,178,175],[176,175,195,154],[196,149,205,177],[178,175,171,152],[171,155,195,154],[195,154,190,136]]){
   line(x-1,y-1,u-1,v-1,ink,4);line(x,y,u,v,'#549598',2);line(x,y,u,v,'#a6dec0')
  }
  oval(177,174,5,5,ink);oval(177,174,4,4,'#526b82');line(172,177,181,172,cream);
  r(178,171,6,2,'#272139');r(179,135,15,3,ink);r(181,135,9,1,'#fadde3');
  r(166,148,15,4,ink);r(166,148,14,1,'#be6b59');
  // 雪糕车棚是现成的蓝白条布，接齐三封信才换成玩家选中的那一块。
  for(let x of [129,169]){
   r(x,99,3,60,ink);r(x+1,99,1,53,'#ffe6a0');r(x,130,4,5,'#bb6248')
  }
  r(146,74,3,31,ink);r(147,73,1,30,cream);oval(147,73,2,2,'#923f54');p(147,72,cream);
  poly(ink,117,114,132,98,171,98,185,114,185,121,117,121);
  const colors=win?cloth:['#227493','#53c8c0','#fff3cd'];
  for(let i=0;i<8;i++){
   const x=119+i*8,v=132+i*5;
   const tone=i%2?colors[1]:colors[2];
   poly(tone,v,100,v+5,100,x+8,114,x,114);
   r(x,113,8,5,i%2?colors[0]:colors[2]);r(x+1,118,6,2,i%2?colors[0]:colors[1]);
   if(win&&k===0){
    r(x+1,107,8,2,'#e24a50');r(x,112,8,2,'#d7454c')
   }
  }
  line(132,99,171,99,cream);r(118,113,65,1,'#ffefa5');
  if(s.people){
   person(a,155,148,'vendor','right',0,'dusk');
   r(151,133,8,5,'#69a2c3');r(154,133,2,5,'#f1eac8');
   line(157,134,167,136,'#7b3b48',3);line(157,134,166,135,'#ffaf81',2)
  }
  r(120,139,55,28,ink);r(122,141,51,23,'#267581');
  r(124,143,47,20,'#c7eee0');r(125,144,44,17,'#fff1bc');
  r(120,137,55,6,ink);r(121,138,53,3,'#95d9cd');r(121,138,50,1,cream);
  word(a,'冰棍',135,147,'#b33a45',3,bigGlyphs);
  for(const x of [128,164]){
   r(x,153,2,6,'#d8874f');r(x-2,146,6,10,ink);r(x-1,147,4,8,x===128?'#85ae53':'#ec5d56');
   r(x-1,147,1,5,cream)
  }
  r(145,141,6,3,'#324466');r(145,141,5,1,blue);
  // 车铃和篾条。空隙里能看见折成方块的小票。
  oval(190,134,4,3,ink);oval(190,134,3,2,'#9cb3ac');p(189,133,cream);
  poly(ink,194,137,219,137,215,153,197,153);
  poly('#c18154',195,138,218,138,214,152,198,152);
  for(let y=140;y<152;y+=3)r(198,y,16,1,'#f8c577');
  for(let x=197;x<218;x+=4)line(x,139,x-(x-206)*.18,151,'#985148');
  r(195,136,23,4,ink);r(196,137,21,2,'#ffc975');
  if(win||s.seen.pen){
   for(const x of win?[197,204,211]:[204]){
    r(x,130,6,7,ink);r(x+1,130,5,6,cream);r(x+1,132,4,1,'#e77766')
   }
   glow(199,134,19,'#ffc95768')
  }
 }
 function windFlag(a,t,cloth,win){
  const {r,line,p,oval}=a;
  const colors=win?cloths[cloth]:['#9a404e','#ef6956','#fff1ba'];
  const w=win?30:20,h=win?14:9;
  for(let i=0;i<w;i++){
   const x=149+i,y=75+round(sin(t*4-i*.28)*i*.09);
   const height=win?h:max(1,round(h*(1-i/w)));
   r(x,y,1,height,colors[1]);p(x,y,colors[2]);p(x,y+height-1,colors[0]);
   if(win&&cloth===0){
    if(i%6<2)r(x,y+1,1,h-2,colors[0]);else{p(x,y+4,colors[2]);p(x,y+9,colors[2])}
   }
   if(win&&cloth===1)for(let k=0;k<2;k++)r(x,y+3+5*k,1,2,colors[2])
  }
  if(win&&cloth===2){
   const y=83+round(sin(t*4-4)*1.3);
   oval(162,y,5,3,'#fff9af');oval(165,y-3,3,3,'#fff9af');p(166,y-4,ink);r(167,y-3,3,1,'#e66735')
  }
 }
 function streetCorner(s){
  const back=panel(a=>{
   const {r,p,line,path,oval,glow,poly,grad,rand,pick}=a;
   sunShower(a,s.phase);streetFloor(a);plaster(a);umbrellaShop(a,s);filmShop(a,s);fleaMarket(a,s);
   icyCart(a,s);
   // 倒影断断续续穿过车轮的水痕。中间的暖光留给等雨的小孩。
   for(const [x,y,w,h,top] of [[22,181,85,54,155],[106,199,86,46,172],[274,184,77,58,156],
    [357,201,76,48,167],[180,231,67,32,108],[249,240,57,24,133],[406,178,41,24,158]])
    puddle(a,x,y,w,h,top,.52);
   glow(210,133,87,'#ffc65e48');
   poly('#ffe99e20',180,39,209,39,314,217,257,208);
   for(let j=0;j<24;j++)r(202+rand(68),192+rand(49),1+rand(13),1,pick(['#ffe7a4be','#e6f8fcad','#ffcd85bc']));
   cord(a,0,9,116,0,8,deep);cord(a,232,-13,413,17,17);cord(a,235,-8,446,3,25);
   for(const [x,y,w,h] of [[0,0,58,22],[11,39,22,23],[53,0,37,11],[84,-2,28,8],[468,5,37,17]])leaves(a,x,y,w,h,wetLeaves);
   r(0,226,480,44,grad(226,44,'#31244e00','#20183e6d'))
  });
  const front=panel(a=>{
   const {r,p,path,poly,line,glow,rand}=a;
   // 近景的伞檐压住路边的树影，雨滴从伞尖落进排水沟。
   poly(ink,0,210,27,214,60,225,89,244,114,270,0,270);
   poly('#4d3a73',0,212,24,215,58,226,86,244,111,270,0,270);
   poly('#345b82',10,214,57,227,85,245,108,270,72,270);
   poly('#477994',6,214,28,216,58,228,75,240);
   path('#99c0c8',0,211,26,215,59,225,88,245,109,268);
   path('#26214c',4,214,33,235,70,269);line(4,214,17,269,deep);
   for(let i=0;i<47;i++){
    const x=rand(94),y=218+rand(55);
    if(y>215+x*.45)r(x,y,rand(3)+1,1,'#a0c7ce70')
   }
   for(const [x,y,w,h] of [[388,268,36,10],[431,259,44,16],[474,248,38,22]])leaves(a,x,y,w,h,wetLeaves);
   line(371,269,479,234,ink,6);line(371,269,479,234,'#b97873',2);
   for(const x of [413,457]){
    const y=round(272-(x-371)*.32);
    r(x,y-5,7,33,ink);r(x+1,y-5,2,33,'#754569');r(x+1,y-5,4,1,'#c28e9c')
   }
   glow(482,268,82,'#12133685')
  });
  return {back,front,move(a,t){
   const {r,p,path,line,poly,oval,glow}=a;
   windFlag(a,t,s.personal[0],!!s.done.pen);paddle(a,395,129,s.seen.cart?t*6:t*.65);
   if(s.people){
    const x=244;
    oval(x,183,14,3,'#58395578');
    person(a,x,184,'kid',s.seen.child?'down':'left',t,'dusk');
    r(x+6,145,2,31,ink);r(x+6,148,1,26,'#fee4a1');r(x+5,174,3,2,'#ffb880');
    parasol(a,x,155,20,'#ffc958','#e78244','#fff5aa');
    if(s.done.pen){
     r(x-11,170,2,8,'#ca8b54');r(x-14,163,7,10,ink);r(x-13,164,5,8,'#9ac568');r(x-13,164,1,6,cream)
    }
   }
   if(s.seen.child){
    const x=250+round(sin(t*.5)*9),y=202+round(sin(t*2));
    poly('#64557b',x-10,y-6,x-7,y,x+6,y,x+11,y-6);
    poly('#fff0c4',x-9,y-6,x-5,y-1,x+5,y-1,x+9,y-6,x+3,y-4,x,y-10,x-3,y-4);
    r(x-6,y,12,1,mint);r(x-8,y+2,7,1,'#ffeab8')
   }
   if(s.done.umb||s.seen.umb){
    const x=sin(t*2.4)>0?47:70,y=x===47?106:101;
    star(a,x,y,cream);glow(x,y,15,'#f9e18c72')
   }
   for(const x of [11,34,103,225,286,352,417]){
    const y=(x<124?74:87)+(t*121+x*37)%74;
    if(y<133){r(x,y,1,3,'#e2fffcbd');p(x,y+5,'#b9e8fcab')}
   }
   for(let i=0;i<16;i++){
    const x=165+round((i*17+t*5)%57),y=197+i*4;
    r(x,y,3+round(sin(i+t*2)*2),1,'#ffedb4aa')
   }
  },after(a,t){rain(a,t,true)}}
 }
 const clothChoice=(n,fallback)=>Number.isInteger(n)&&n>=0&&n<=2?n:fallback;
 scene('street',street,['umb','pen'],streetCorner,tasks=>[
  clothChoice(tasks.pen?.flag,0),...[0,1,2].map(n=>clothChoice(tasks.umb?.gifts?.[n],n))
 ]);

 // 西堤旱冰场。傍着江的木地板，送馄饨的可以从右手那道拱门直接滑进来。
 const ruby='#fd648d',aqua='#77f4ef',violet='#ac88eb';
 function track({p,r},x,y,w,h,col,stroke=1,begin=0,end=PI*2){
  const count=Math.ceil((end-begin)*w*1.6);
  for(let i=0;i<count;i++){
   const t=begin+(end-begin)*i/count,u=x+w*cos(t),v=y+h*sin(t);
   if(stroke===1)p(u,v,col);else r(u,v,stroke,stroke,col)
  }
 }
 function skyDeck(a,phase){
  const {r,p,poly,line,oval,path,grad,glow,rand,pick}=a;
  towers(a,117);
  r(0,0,480,116,grad(0,116,'#201a54dd','#43217d6b','#bf62901f'));
  for(let i=0;i<62;i++){
   const u=rand(480),v=rand(54);
   if(i%14) p(u,v,'#c6dbff98');else star(a,u,v,'#ffedba',1)
  }
  oval(336,45,11,11,'#ffe6a2');oval(332,41,11,11,'#4b3483');
  glow(336,46,25,'#ffb55c66');star(a,315,37,cream);
  W.hourSky?.(a.c,'rink',phase);
  r(0,92,480,29,grad(92,29,'#5280a5','#423f8b','#352862'));
  for(let i=0;i<145;i++)r(90+rand(320),92+rand(24),1+rand(12),1,pick(['#eba67899','#f8b0ac70','#5997bdaf','#9886e09b']));
  for(const x of [145,323]){
   r(x,59,2,48,deep);r(x,59,1,44,'#a8688c');r(x-3,65,9,2,deep)
  }
  cord(a,112,57,323,61,7,deep);cord(a,142,59,389,44,11,deep);
  // 木扶手，靠近镜头的一段被磨得露出浅色底。
  for(let x=52;x<434;x+=25){
   r(x,91,4,32,ink);r(x+1,92,2,30,'#864766');
   r(x-1,119,6,4,ink);r(x,119,5,1,'#df7980')
  }
  r(49,92,384,6,ink);r(49,93,384,2,'#bb5e71');r(49,93,384,1,'#ffbf72');
  r(49,105,384,4,ink);r(49,105,384,1,'#9c6691');r(49,117,384,4,'#201d44');
  for(let x=96;x<395;x+=13){
   r(x,106,3,2,x%2?ruby:mint);
   glow(x,107,6,x%2?'#fc396c7b':'#47cfff6b')
  }
  for(let i=0;i<8;i++)leaves(a,20+rand(73),rand(76),20,16);
  for(let i=0;i<9;i++)leaves(a,419+rand(63),rand(96),22,15);
  // 看台的桁架从两边挑出，中间只悬一根钢缆。
  for(const flip of [false,true]){
   a.c.save();
   if(flip){a.c.translate(480,0);a.c.scale(-1,1)}
   poly('#181538',0,0,170,0,145,15,60,53,0,65);
   for(let j=0;j<7;j++){
    const x=12+j*21,y=50-j*7;
    line(x,y,x+16,y-6,'#6b4369',4);line(x+1,y,x+5,y-21,'#453365',4);
    line(x+3,y-2,x-12,y-12,'#89617d',2)
   }
   line(0,45,122,0,'#362143',4);line(0,47,122,2,'#be7579');
   line(0,64,162,5,'#393356',5);line(0,66,164,7,'#815b7c');
   for(let x=22;x<145;x+=12){
    const y=round(65-x*.36);
    oval(x,y,2,2,ink);r(x-1,y,3,1,gold);p(x,y+1,cream)
   }
   a.c.restore()
  }
  // 带着金属反光的灯线绕过灯球，穿向门口。
  const color=[ruby,aqua,gold,'#c198ef'];
  for(const [x,y,u,v,dip] of [[24,5,272,8,21],[272,9,470,-8,19],[55,24,258,31,20],[273,13,456,31,16]]){
   const wire=cord(a,x,y,u,v,dip,ink);
   for(let i=x+10;i<u-4;i+=15){
    const j=wire(i),tone=color[floor(i/13)%4];
    r(i-1,j,2,4,ink);oval(i,j+5,2,3,tone);r(i-1,j+4,2,3,cream);glow(i,j+5,9,tone+'83')
   }
  }
  path(ink,214,0,270,17,320,0);r(268,0,4,45,ink);r(269,2,1,42,'#806a93');
  r(265,31,10,9,ink);r(266,32,8,7,'#5b5b91');r(266,35,8,1,mint)
 }
 function woodTrack(a){
  const {r,p,line,oval,grad,rand,pick,poly,glow}=a;
  r(0,120,480,150,grad(120,150,'#583b6a','#875180','#674277','#402d67','#2d2153'));
  oval(246,179,211,63,'#472752');oval(246,178,210,62,'#aa5873');
  oval(246,178,208,61,'#75508b');oval(246,180,186,52,'#5a4487');
  oval(246,180,151,40,'#60467d');oval(246,180,123,32,'#714875');
  r(0,120,480,150,grad(120,150,'#221a4338','#ef999427','#2020475a'));
  for(let y=121,h=4;y<270;y+=h,h+=.48){
   const d=round(y);
   r(0,d,480,1,'#2519377a');r(0,d+1,480,1,'#d1afc944');
   for(let i=0;i<6;i++){
    const x=i*88-(d*43)%93;
    line(x,d,x+(x-240)*h/380,d+round(h),'#311f4390');
    r(x+rand(8),d+2,73+rand(7),max(1,h-2),pick(['#bd708414','#241c5214','#ffa2750d']))
   }
  }
  for(let i=0;i<430;i++){
   const u=rand(480),v=rand(140)+128;
   r(u,v,rand(13)+1,1,pick(['#281a482c','#ffcd9e46','#dc9cce39']))
  }
  for(let i=0;i<200;i++){
   const u=rand(480),v=rand(140)+123;
   p(u,v,'#fee0cf4d')
  }
  track(a,246,178,202,59,'#f5bf69c2',2);
  track(a,246,178,196,56,'#f9cf8aae');
  track(a,246,179,151,41,'#8bdad5a7');
  track(a,246,180,122,33,'#e19ca9a0');
  // 练习区的圆心和三道起滑标记。
  oval(234,175,47,15,'#85588065');
  track(a,234,175,47,15,'#f0b4b9');track(a,234,175,43,13,'#ffc897ae');
  poly('#f9ad7d',234,164,238,171,259,171,244,176,250,184,234,179,218,184,224,176,209,171,230,171);
  poly('#fff0ac',234,166,237,172,254,172,242,176,246,182,234,178,222,182,226,176,214,172,231,172);
  for(let x of [196,235,274]){
   for(let i=0;i<3;i++)a.path('#ffdd93ad',x-6,203+i*4,x,200+i*4,x+6,203+i*4)
  }
  for(const x of [173,210,298,335]){
   const u=x+(x-245)*.41;
   poly(x<230?'#7fffee24':'#ff419435',x-4,124,x+4,124,u+13,235,u-13,235);
   glow(x,146,49,x<230?'#497bef49':'#ff8d7049')
  }
  for(let i=0;i<120;i++){
   const u=158+rand(184),v=124+rand(21);
   r(u,v,rand(7)+1,1,pick(['#80effc75','#ffad67b0','#da5d8bb3','#7559b543']))
  }
 }
 function boot(a,x,y,hue,light,reverse=false){
  const {r,p,poly,c,oval}=a;
  c.save();c.translate(x,y);
  if(reverse)c.scale(-1,1);
  poly(ink,0,-14,9,-14,11,-9,18,-7,20,-4,20,-2,0,-2);
  poly(hue,1,-13,8,-13,10,-8,17,-6,18,-4,1,-4);
  r(1,-12,7,2,light);r(1,-10,1,6,'#fbe0b9');
  r(6,-10,4,1,cream);r(7,-8,5,1,cream);r(13,-6,4,1,light);
  r(1,-4,18,2,'#fff0cf');r(0,-2,20,1,ink);
  for(const u of [4,15]){oval(u,0,3,2,ink);oval(u,0,2,1,hue);p(u,0,light)}
  c.restore()
 }
 function skateRack(a,s){
  const {r,p,poly,path,line,oval,glow,grad}=a;
  oval(49,168,55,10,'#190f376e');
  r(0,54,102,114,ink);r(0,55,96,111,grad(55,111,'#25234e','#365078','#3d2a56'));
  r(6,62,85,101,'#29214b');r(8,60,82,2,'#8ee1d8');
  r(0,59,7,104,deep);r(2,61,2,99,'#83b1b1');
  r(93,57,4,106,'#498295');r(93,60,1,100,'#87d7c9');
  // 粉夹给初学者，蓝夹留给熟客。最下面一格腾给试鞋的小孩。
  for(let j=0;j<4;j++){
   const y=74+j*22;
   for(let i=0;i<3;i++){
    const x=9+27*i;
    r(x,y-1,26,21,ink);r(x+2,y,23,18,'#343365');
    r(x+2,y,23,3,'#423366');r(x+2,y+15,23,3,'#533959');
    r(x+24,y,1,18,'#447986');
    if(j===3&&i===1||j===1&&i===2&&!s.seen.locker){
     r(x+4,y+11,18,5,'#22203e');r(x+6,y+12,13,2,'#67537b');
     continue
    }
    const color=[['#d35164','#ffc389'],['#4288ac',mint],['#b469b0','#ffc4f5'],['#529c89','#cce684']][(j*2+i*3)%4];
    boot(a,x+(i%2?23:3),y+15,...color,i%2===1);
    r(x+5,y,2,4,j%2?ruby:blue);p(x+5,y,cream)
   }
   r(8,y+18,83,3,'#345884');r(8,y+18,83,1,'#87bcbc')
  }
  r(3,63,90,9,ink);r(5,64,85,7,'#2e4161');
  for(let i=0;i<3;i++)digits(a,['34','36','38'][i],18+i*27,65,cream);
  r(8,160,83,6,'#364974');r(8,161,83,1,'#a0d2d8');
  if(s.seen.locker){
   r(37,139,25,20,'#472041');r(38,141,23,16,'#241d42');
   boot(a,39,154,'#d59252','#fffaa7');glow(47,150,17,'#feb3445a')
  }
  // 蓝架子上的灯泡，还有一只一直亮着的双排鞋霓虹。
  r(26,42,5,20,ink);r(69,43,5,21,ink);
  r(5,45,86,14,ink);r(7,46,82,11,'#56325e');
  r(9,48,78,1,s.done.rsk?'#f99784':'#b06992');r(10,55,76,1,'#ad5a8a');
  for(const x of [12,84]){
   r(x-3,42,6,8,ink);oval(x,40,4,5,'#f3964a');oval(x,39,3,4,'#ffdf83');r(x-2,37,3,3,cream);
   glow(x,40,16,'#ffcb5677')
  }
  const shoe=[32,14,49,14,52,24,56,29,68,33,72,37,72,41,34,41,31,37,32,14];
  path('#922957',...shoe);path('#ff7b9b',...shoe.map((u,i)=>i%2?u+1:u));
  path('#ffe3ce',...shoe);path(ruby,35,17,45,17,47,22,38,26,35,26,35,17);
  path(aqua,36,34,45,34,54,30);path(mint,36,37,46,37,54,33);
  for(let i=0;i<3;i++)line(47+i*2,23+i*3,52+i*2,21+i*3,cream);
  for(const x of [40,64]){
   oval(x,48,6,6,ink);track(a,x,48,5,5,aqua);track(a,x,48,3,3,'#4f8cbd');
   oval(x,48,1,1,gold);glow(x,48,13,'#64deff78')
  }
  for(let i=0;i<3;i++)r(20+i*2,26+i*4,10-i*2,1,i%2?aqua:ruby);
  glow(48,31,36,'#ff648546');
  for(let x=10;x<88;x+=5)p(x,57,cream)
 }
 function musicBox(a,s){
  const {r,p,line,oval,poly,path,glow,grad}=a;
  // 点唱机用木壳和弯曲玻璃管。下半部是斜网布，唱片压在上部玻璃后面。
  oval(126,169,37,6,'#231332a3');
  const bands=[[30,ink],[28,'#93505c'],[26,'#f39758'],[24,'#ffdf78'],[22,'#ffeac2'],
   [20,'#9c4054'],[18,ink],[17,'#44879a'],[15,'#264568']];
  for(const [k,col] of bands){
   oval(126,113,k,k,col);r(126-k,113,k*2+1,51,col)
  }
  for(const [u,v] of [[102,110],[147,110],[117,93],[137,94]])glow(u,v,15,'#ffc3486b');
  oval(126,109,12,12,ink);track(a,126,109,10,10,'#4a496b');track(a,126,109,7,7,'#3c3764');
  oval(126,109,5,5,'#df4c63');oval(126,109,2,2,'#ffdc8e');
  line(136,102,129,111,'#ffc287',2);r(136,101,3,9,'#b6737a');
  poly('#bbf3f248',113,105,123,96,133,96,114,116);
  r(109,118,35,16,ink);r(110,119,33,14,'#984962');
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){
   r(112+i*7,121+j*4,6,3,(i+j)%2?cream:'#ee9c83');r(113+i*7,122+j*4,3,1,'#9d565f')
  }
  for(let i=0;i<10;i++){r(111+i*3,130,2,2,i===5?ruby:'#c3c5bd');p(111+i*3,130,cream)}
  r(111,134,31,27,'#512b4b');r(113,135,27,25,'#9c505e');
  a.windowBox(113,136,27,23,()=>{
   for(let x=91;x<165;x+=7){
    line(x,136,x+17,160,'#e7936a',2);line(x,136,x-17,160,'#6f3854')
   }
  });
  r(98,159,57,8,ink);r(99,160,55,4,'#80435e');r(100,160,53,1,'#f3946c');
  for(let x of [101,149]){
   r(x-3,119,6,16,ink);r(x-2,120,4,14,s.seen.music?aqua:ruby);
   r(x-1,120,1,12,cream);r(x-4,124,8,2,ink);r(x-4,129,8,2,ink)
  }
  r(123,136,7,18,ink);r(124,136,5,16,gold);r(125,137,2,14,cream);oval(126,139,6,5,'#433054');
  r(124,136,5,1,cream);r(124,138,5,1,aqua);r(124,140,5,1,ruby);
  glow(126,133,43,'#ff763122')
 }

 function streetDoor(a,s){
  const {r,p,poly,path,line,oval,grad,glow,rand}=a;
  // 门外还开着馄饨摊，锅盖的蒸汽和餐车上的黄醋壶都能望见。
  r(380,73,106,90,ink);r(391,79,82,77,grad(79,77,'#67354d','#e98561','#ffbd69','#88516a'));
  r(396,129,72,23,'#97586c');r(396,139,72,1,'#eb9075');
  for(let i=0;i<37;i++)r(397+rand(65),130+rand(23),1+rand(5),1,'#ffef875c');
  r(409,88,51,34,'#e38a58');r(411,91,48,28,'#ffc36e');
  r(413,97,40,2,cream);
  r(409,104,2,23,deep);r(456,104,2,23,deep);
  for(let i=0;i<8;i++){
   const x=407+7*i;
   r(x,91,7,10,i%2?'#a44a4c':'#ffeaaf');oval(x+3,101,3,2,i%2?'#d25452':cream)
  }
  r(405,119,57,10,deep);r(406,118,55,3,'#d67156');r(406,118,55,1,gold);
  r(409,122,48,6,'#9c5657');r(411,123,45,1,'#e9955f');
  for(const x of [411,419,427]){
   oval(x,115,4,2,'#82414f');r(x-4,114,8,3,'#ffdda2');r(x-5,114,10,1,cream)
  }
  r(437,110,6,8,'#c16e37');r(438,111,3,6,'#ffdb59');r(438,109,4,2,cream);r(442,112,3,2,gold);
  if(s.people){
   oval(447,110,4,4,ink);r(445,110,5,4,'#f2a575');r(444,114,8,4,'#386b7e');
   r(445,114,6,1,cream);r(443,109,9,1,'#9c4348');p(446,111,ink)
  }
  for(const x of [382,459]){
   r(x,63,17,94,ink);r(x+1,65,14,90,'#62305a');r(x+4,74,8,68,'#ac4e6a');
   r(x+5,75,6,64,'#f8837c');r(x+6,75,2,64,'#ffe390');
   r(x-4,144,24,13,ink);r(x-2,145,20,8,'#89576d');r(x-2,145,20,1,'#f79278');
   for(let y=84;y<144;y+=9)r(x+10,y,4,3,s.done.rsk?gold:'#7fc6c7')
  }
  r(401,150,55,8,ink);r(401,151,55,2,'#ef996a');r(401,154,55,1,'#8b5262');
  // 圆头木拱，留出通往夜市的亮缝。
  for(let i=0;i<19;i++){
   const tone=i<4?ink:i<7?'#bb4f77':i<11?'#ffcc70':i<16?'#aa3c66':deep;
   track(a,429,89,47-i,45-i,tone,2,PI,2*PI)
  }
  for(let j=0;j<12;j++){
   const x=429+42*cos(PI+j*PI/11),v=89+39*sin(PI+j*PI/11);
   oval(x,v,2,2,ink);oval(x,v,1,1,cream)
  }
  r(373,55,104,25,ink);r(375,56,100,22,'#7d4065');r(376,57,98,20,'#eda06b');
  r(377,59,96,16,'#43255b');word(a,'西堤旱冰场',390,62,cream,4,bigGlyphs);
  for(const x of [384,466])star(a,x,67,ruby,3);
  for(let x=379;x<474;x+=6){p(x,58,cream);p(x,76,cream)}
  path(cream,423,142,436,142,432,138);line(436,142,432,146,cream);
  glow(429,120,55,'#ff8f4e42');glow(428,151,44,'#ffc15971');
  // 场边喇叭、靠在围栏外的水壶。
  r(362,75,21,53,ink);r(363,76,19,51,'#4c3358');
  for(const y of [88,111]){
   oval(372,y,9,10,'#271c45');oval(372,y,7,8,'#594269');
   oval(372,y,5,6,'#30234c');oval(372,y,2,3,'#796c9b');p(370,y-3,blue)
  }
  r(338,149,47,7,ink);r(338,150,45,3,'#ba745e');r(338,150,45,1,'#ffbb79');
  for(const x of [341,378]){r(x,154,4,11,deep);r(x+1,154,1,10,'#ae6259')}
  r(371,138,8,11,ink);r(372,139,6,9,'#40939b');r(372,139,6,2,cream);r(373,136,4,3,gold)
 }
 function playGates(a,s){
  const {r,p,line,path,poly,oval,glow}=a;
  const colors=[aqua,gold,ruby];
  for(let i=0;i<3;i++){
   const x=194+i*53,y=98,col=colors[i],gained=s.personal[i];
   for(const d of [-1,1]){
    const u=x+d*20;
    for(const [w,k] of [[6,ink],[4,'#654372'],[2,col]]){
     line(u-w/2,y+30,u-w/2,y+6,k,w);
     line(u-w/2,y+6,x+d*11-w/2,y-3,k,w)
    }
    r(u-7,y+30,14,4,ink);r(u-6,y+30,12,1,col);r(u-4,y+28,8,2,'#ad6176');
    for(let j=0;j<3;j++)r(u-3,y+10+j*7,6,2,ink)
   }
   r(x-14,y-5,29,8,ink);r(x-12,y-4,25,6,'#54355a');r(x-12,y-4,25,1,col);
   for(let n=0;n<5;n++)r(x-10+n*5,y-1,2,2,col);
   if(gained){
    oval(x,y-2,8,8,ink);oval(x,y-2,7,7,col);
    poly('#963458',x,y-8,x+2,y-4,x+6,y-4,x+3,y-1,x+4,y+4,x,y+1,x-4,y+4,x-3,y-1,x-6,y-4,x-2,y-4);
    star(a,x,y-2,cream,2);glow(x,y-2,18,col+'89')
   }
  }
  for(const [x,y] of [[165,165],[174,182],[309,175],[318,159]]){
   oval(x,y+2,7,2,'#28174094');
   poly(ink,x-5,y+1,x-2,y-11,x+2,y-11,x+5,y+1);
   poly('#ef6558',x-4,y,x-1,y-10,x+1,y-10,x+4,y);
   r(x-2,y-5,5,2,'#fff5b4');r(x-6,y,13,2,'#632748');r(x-5,y,11,1,'#ffc16d')
  }
 }
 function mirrorBall(a,s,t){
  const {r,p,line,glow,oval}=a;
  const x=270,y=58,w=19,off=round(t*6);
  const tones=s.seen.light?
   ['#5e559a','#e14aa0','#f18ac7','#fcb467','#ffeca8','#fff8db']:
   ['#394677','#485a9d','#597ac0','#7bdfdb','#b5ffff','#fff9d5'];
  glow(x,y,48,s.seen.light?'#fa529a84':'#5af6ff6e');
  oval(x,y,w+2,w+2,ink);oval(x,y,w+1,w+1,'#7d739e');oval(x,y,w,w,'#352d64');
  // 每一圈按纬度缩短。镜片在球面上转动，高光钉在顶棚灯的方向。
  for(let v=-17;v<=16;v+=4){
   const width=round(sqrt(w*w-v*v)-1);
   for(let j=0;j<27;j++){
    const k=(j+off/6)%27*PI*2/27;
    if(cos(k)<.19)continue;
    const u=round(sin(k)*width),ww=max(1,round((width/4.5)*cos(k)));
    const heat=round(3.8-abs(u+6)/9-v/13+sin(k*4+j*9+v)*1.2);
    const col=tones[min(5,max(0,heat))];
    r(x+u-ww/2,y+v-1,ww,3,col);
    if((v+j+off)%7===0)p(x+u,y+v-1,cream)
   }
  }
  star(a,x-7,y-9,cream,sin(t*3)>.1?4:2);glow(x-7,y-9,13,'#fffdebb5');
  star(a,x+14,y+6,s.seen.light?gold:aqua,2);glow(x+14,y+6,7,'#ddffff84')
 }
 function danceLight(a,s,t){
  const {r,p,line,glow,poly,oval}=a;
  const palette=[aqua,gold,ruby],pulse=s.seen.music?3.75:1.7;
  const index=floor((t*pulse*.7)%3);
  for(let j=0;j<6;j++){
   const v=(j+t*.21)*PI/3,u=round(247+sin(v)*196),y=round(183+31*cos(v));
   const w=round(16+4*cos(v)),col=palette[j%3];
   poly(col+(s.done.rsk?'1d':'14'),264,60,276,60,u+w,y,u-w,y);
   oval(u,y,w,4,col+'30');glow(u,y,w+11,col+'39')
  }
  for(let j=0;j<3;j++){
   const x=194+j*53,color=palette[j];
   if(j===index||s.personal[j]){
    r(x-11,95,23,2,cream);glow(x,101,21,color+'a3');
    r(x-19,105,1,20,cream);r(x+21,105,1,20,cream)
   }
  }
  for(let n=0;n<45;n++){
   const angle=t*.38+n*1.72,dist=41+n*39%128;
   const x=round(241+cos(angle)*dist),y=round(177+sin(angle)*dist*.37);
   if(sin(n+t*pulse)>.1){
    const col=palette[n%3];
    r(x,y,2+n%3,1,col+'a8');p(x+1,y+1,col+'61');
    if(n%11===0)star(a,x,y,cream,1)
   }
  }
  for(let u of [101,149]){
   for(let j=0;j<6;j++){
    const on=sin(t*pulse*2+j*.9+u)>.1;
    r(u-2,132+4*j,4,3,on?'#ffd988':'#df7964');
    if(on&&j%2===0)glow(u,133+4*j,9,'#fea35883')
   }
  }
  if(s.seen.music){
   for(let n=0;n<3;n++){
    const k=(n/3+t*.64)%1,x=137+round(sin(k*5+n)*10),y=92-round(k*25);
    oval(x,y,2,1,cream);r(x+2,y-6,1,7,cream);r(x+3,y-6,3,2,gold)
   }
  }
 }
 function candy(a,x,y,shade){
  const {r,p,oval,poly}=a;
  poly(ink,x-8,y-4,x,y-1,x+8,y-4,x+8,y+4,x,y+1,x-8,y+4);
  poly(shade,x-7,y-3,x,y,x+7,y-3,x+7,y+3,x,y+1,x-7,y+3);
  oval(x,y,4,4,ink);oval(x,y,3,3,shade);r(x-1,y-2,2,4,cream);p(x+1,y-1,cream)
 }
 function hallRail(a,s){
  const {r,p,line,path,oval,poly,grad,glow}=a;
  // 两道扶手在镜头前分开，糖纸下面那块浅色木头磨出了一个小凹。
  for(const flip of [false,true]){
   a.c.save();
   if(flip){a.c.translate(480,0);a.c.scale(-1,1)}
   for(const x of [6,51,97,143]){
    const y=round(207+x*.36);
    r(x-3,y,10,58,ink);r(x-1,y,6,57,'#82405c');r(x-1,y,2,57,'#c6775e')
   }
   for(const [x,y,u,v] of [[-4,219,147,271],[-4,197,153,253]]){
    line(x,y,u,v,ink,10);line(x+1,y+2,u+1,v+2,'#934657',6);
    line(x+1,y+2,u+1,v+2,'#e48965',3);line(x+1,y+2,u+1,v+2,'#ffbb7f')
   }
   if(!flip){
    r(60,223,13,2,'#f5bf84');r(63,224,8,1,'#f4ab73');
    if(s.personal[1]||s.seen.rsk)candy(a,65,223,'#ff9b29')
   }
   a.c.restore()
  }
  // 换鞋的长凳和一双轮子差一盏灯的鞋。
  poly(ink,356,270,368,246,468,230,483,247,483,270);
  poly('#9e5662',359,269,370,247,468,232,483,247,483,270);
  for(let i=0;i<3;i++){
   line(371-i*4,247+i*8,476,232+i*8,'#53264e',2);line(371-i*4,247+i*8,476,232+i*8,'#df966a')
  }
  boot(a,430,248,'#b94e80','#ffbf87',true);
  boot(a,453,244,'#b571b1','#ffdfa4',true);
  glow(415,248,12,'#ffb844a4');
  if(s.personal[1]){glow(437,244,14,'#ffbb32a5');candy(a,455,252,'#fe843c')}
  // 音箱上的手风琴刚刚合上。左侧露出一排琴键和背带。
  poly(ink,-2,230,50,236,77,257,77,272,-2,272);
  poly('#793458',0,232,50,238,74,257,74,272,0,272);
  r(6,238,12,33,ink);r(7,239,10,31,'#f6c29c');
  for(let j=0;j<8;j++){
   r(7,240+j*4,10,1,'#6b415b');
   if(j%3!==1)r(7,241+j*4,6,2,deep)
  }
  for(let j=0;j<9;j++){
   line(19+j*4,238+j*.5,23+j*4,271,ink,3);
   line(19+j*4,238+j*.5,23+j*4,271,'#d46268')
  }
  for(let j=0;j<11;j++)r(61+j%3*4,251+floor(j/3)*5,2,2,gold);
  path(ink,13,237,25,228,44,231,65,247);
  r(0,229,480,41,grad(229,41,'#15102a00','#17122f7d'))
 }

 function skatingPair(a,s,t){
  const {c,r,p,oval,line,glow,path,windowBox}=a;
  // 闺女和妈妈的鞋在内、外两圈。每次相遇只有前一位先转过身。
  const pos=(j,time)=>{
   const v=time*.79+(j?1.22:0)+.25;
   return [round(245+cos(v)*(65+j*17)),round(142+sin(v)*(8+j*6)+sin(v*2)*2)]
  };
  const pair=[0,1].sort((j,k)=>pos(j,t)[1]-pos(k,t)[1]);
  for(const j of pair){
   const color=j?'#fff4dc':'#ffda4d';
   const count=s.done.rsk?71:13;
   const trail=time=>{
    let [x,y]=pos(j,time);
    for(let i=1;i<=count;i++){
     const [u,v]=pos(j,time-i*.083);
     line(x,y,u,v,color+(i<5?'e8':i<12?'a8':'56'));
     if(i%4===1)line(x,y+2,u,v+2,color+'65');
     x=u;y=v
    }
   };
   trail(t);
   const [x,y]=pos(j,t),pace=pos(j,t+.16)[0]-pos(j,t-.16)[0],face=pace<0?-1:1;
   const dir=abs(pace)>4?'right':pos(j,t+.32)[1]>pos(j,t-.32)[1]?'down':'up';
   c.save();c.translate(x,y);c.scale(face,1);
   const wave=sin(t*4.2+j*2),kick=round(wave*3),body=round(1.5*abs(wave))+(j?0:2);
   const shirt=j?'#58a5ac':'#ff9963',shade=j?'#2c5981':'#c24664';
   oval(0,1,14,2,'#21163daa');
   // 两脚交替推蹬，抬起的一侧才有后摆。黄白两道尾光从承重脚跟起。
   for(const d of [-1,1]){
    const up=d>0?0:abs(kick),u=d>0?3+kick:-5-abs(kick)*2,v=-4-up;
    const knee=d>0?3+round(wave*2):-3-abs(kick);
    line(-2,-14+body,knee-2,-10,ink,5);line(knee-1,-9,u-1,v,ink,4);
    line(-1,-13+body,knee-1,-9,'#5d5a90',3);line(knee,-8,u,v,'#eac6a1',2);
    r(knee-2,-9,4,3,shade);r(u-2,v,8,4,ink);r(u-1,v,6,2,shirt);r(u,v+2,6,1,cream);
    for(let w of [u,u+4]){r(w-1,v+3,3,2,ink);r(w,v+3,1,2,color)}
    if(!up){glow(u,0,8,j?'#fff7ed99':'#ffb635d1');p(u+1,1,cream)}
   }
   const y0=-20+body;
   r(-4,y0-1,10,9,ink);r(-3,y0,8,6,shirt);r(-3,y0+5,9,2,shade);r(-3,y0+5,8,1,cream);
   for(const d of [-1,1]){
    const u=d*10+1,v=y0+2+kick*d;
    line(d*3,y0,u,v,ink,4);line(1+d*3,y0+1,u+1,v+1,shirt,2);r(u+1,v+1,2,2,'#ffd4a1');
    if(!j&&s.personal[0]){r(u,v,2,3,gold);p(u,v,cream)}
   }
   windowBox(-10,y0-15,23,16,()=>person(a,abs(pace)>4?3:1,y0+(j?16:13),j?'aunt':'kid',dir,t));
   if(j){r(-4,y0-2,4,3,'#742b52');r(-6,y0-1,3,2,'#c05967')}
   else{r(-3,y0-2,7,2,color);r(-5,y0-1,3,2,'#f4744c')}
   c.restore()
  }
 }
 function handbill(a,s){
  const {r,p,line,path,oval,glow,poly}=a;
  // 每次跑完一圈，吧台沿上都会多一件留影里的东西。
  if(s.personal[0]){
   path('#ffa167',100,69,107,79,115,81,121,72,128,69);
   for(const x of [106,120]){
    r(x,75,1,6,cream);oval(x,84,5,6,ink);oval(x,84,4,5,'#e9994e');r(x-2,81,3,6,'#ffed66');
    r(x-3,85,7,1,'#854254');p(x,86,deep);glow(x,84,10,'#fd973954')
   }
  }
  if(s.personal[1]){
   for(const [x,y] of [[338,99],[352,103],[369,141]])candy(a,x,y,'#fe8736')
  }
  if(s.personal[2]){
   const clips=cord(a,115,39,207,48,16,'#231431');
   for(let i=0;i<3;i++){
    const x=132+i*23,y=clips(x);
    r(x-9,y,19,21,ink);r(x-8,y,17,20,'#ffeabb');r(x-7,y+2,15,14,'#5d5eac');
    r(x-6,y+10,13,5,'#ab6b8d');r(x-5,y+12,11,1,'#ffd77c');
    for(let n=0;n<2;n++){
     const u=x-4+n*7,v=y+7+(n?1:0);
     oval(u,v,3,3,ink);r(u-2,v,3,2,'#fca882');r(u-2,v+3,4,3,n?mint:ruby)
    }
    r(x-1,y-3,3,5,'#c66854');p(x,y-2,cream)
   }
  }
 }
 function rinkNight(s){
  const back=panel(a=>{
   const {r,p,line,oval,glow,grad}=a;
   skyDeck(a,s.phase);woodTrack(a);playGates(a,s);
   streetDoor(a,s);skateRack(a,s);musicBox(a,s);
   if(s.done.rsk){
    // 慢门照片里的双环。内侧黄、外侧白，在入场星标处交叉。
    for(let j=0;j<2;j++){
     const color=j?'#fffbe2':'#ffd341';
     let px,py;
     for(let n=0;n<=260;n++){
      const v=n*PI/130;
      const x=round(238+(94+j*21)*cos(v)),y=round(183+(24+j*13)*sin(v)+sin(2*v+j*1.5)*10);
      if(n){
       line(x,y,px,py,color+'d0');line(x,y+2,px,py+2,color+'64')
      }
      if(!(n%12))glow(x,y,9,color+'4d');
      px=x;py=y
     }
    }
   }
   handbill(a,s);
   r(0,202,480,68,grad(202,68,'#231c4400','#1c12386e'));
   glow(30,145,86,'#448dd446');glow(428,78,57,'#fb5b6346')
  });
  const front=panel(a=>hallRail(a,s));
  return {back,front,move(a,t){
   const {r,p,line,oval,glow,path}=a;
   danceLight(a,s,t);mirrorBall(a,s,t);
   if(s.people){
    skatingPair(a,s,t);
    const dir=s.seen.coach?'down':'left';
    person(a,358,165,'worker',dir,t);
    r(352,137,12,3,'#267d84');r(353,138,9,1,mint);r(350,140,13,2,'#3a7791');
    path(cream,355,150,358,154,361,150);r(357,154,3,2,'#ffab56');
    r(351,162,7,2,'#ff665e');r(359,162,6,2,cream);
    for(const x of [352,356,360,364]){p(x,165,aqua);p(x+1,165,ink)}
    if(s.seen.coach){
     const v=round(sin(t*3));
     line(351,154,346,146+v,ink,4);line(352,154,347,147+v,'#74afb2',2);
     r(347,146+v,3,3,'#ffb571');r(341,145+v,8,3,'#ff6c56');p(342,146+v,gold)
    }
   }
   for(let i=0;i<3;i++){
    const v=round(sin(t*1.4+i)*2);
    path('#fff9c880',413+i*7,113,414+i*7+v,110,413+i*7,107,414+i*7+v,105)
   }
   for(const u of [39,64]){
    const v=round(u+3*cos(t*2)),h=round(48+3*sin(t*2));
    p(v,h,cream);glow(v,h,6,'#98fff885')
   }
   if(s.done.rsk||s.seen.rsk){
    for(let j=0;j<2;j++){
     const v=t*(j?.64:.83)+j*1.9;
     const x=round(238+(94+j*21)*cos(v)),y=round(183+(24+j*13)*sin(v)+sin(2*v+j*1.5)*10);
     star(a,x,y,cream,3);glow(x,y,16,j?'#fffed891':'#ffb817ab')
    }
   }
  }}
 }
 scene('rink',rink,['rsk'],rinkNight,tasks=>[0,1,2].map(i=>tasks.rsk?.won?.[i]===true));
})();
