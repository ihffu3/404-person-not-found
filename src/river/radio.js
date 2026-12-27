// 江面电台、江堤大桥、西塘。静物按时段和回信状态缓存，场景本身不启动计时器。
(() => {
  'use strict';
  const W=window.QCWorld ||= {},maps=W.scenery ||= {};
  const {round,sin,cos,floor,max,min,abs,sqrt,PI}=Math;
  const ink='#201c3c',slate='#403758',rose='#d36769',paper='#fff3c4',amber='#ffbd69';
  const studio={
    spawn:[229,224],walk:[18,149,462,249],
    blocks:[[18,149,125,174],[100,149,241,197],[236,149,286,175],[292,149,355,160],
      [357,149,369,196],[375,149,452,156],[18,227,72,249],[305,226,354,249]],
    spots:{wth:[77,109],deck:[174,155],speaker:[263,127],tape:[333,86],cbx:[421,91],exit:[456,169]},
    approach:{wth:[74,186],deck:[173,215],speaker:[264,192],tape:[333,178],cbx:[397,167],exit:[453,193]}
  };
  const bridge={
    spawn:[234,220],walk:[18,162,462,249],
    blocks:[[18,162,119,194],[132,162,188,172],[308,162,347,184],[380,162,399,172],[441,162,460,174]],
    spots:{cho:[76,157],ktf:[161,70],boat:[257,117],post:[325,153],wind:[397,79],exit:[451,143]},
    approach:{cho:[76,202],ktf:[158,185],boat:[254,175],post:[325,197],wind:[390,183],exit:[451,190]}
  };
  const bank={
    spawn:[237,222],walk:[17,166,463,248],
    blocks:[[17,166,52,182],[17,224,98,248],[99,237,161,248],[205,166,230,178],
      [247,166,310,189],[316,166,411,182],[433,166,456,176],[426,231,463,248]],
    spots:{fly:[69,133],moon:[145,127],lamp:[219,79],jog:[282,153],tea:[364,131],exit:[447,140]},
    approach:{fly:[74,181],moon:[145,178],lamp:[219,189],jog:[282,201],tea:[364,195],exit:[447,188]}
  };
  const colors={
    night:{
      sky:['#0e1948','#192972','#364294','#7357a4','#db7e9c'],
      cloud:['#c77fab','#775397','#42367a','#30316b'],
      city:['#775390','#46417d','#2f326d','#21254f','#181d46'],
      water:['#785c93','#3e5289','#24366d','#151f4b'],
      shine:['#ffdd96','#afc3ff','#738ad0','#a487b2'],
      ground:['#75658b','#4f4876','#38375f','#292349','#151738'],
      foliage:['#0d1b38','#162a4b','#1c3c56','#2f636b','#529887'],
      rim:'#eeb396',sun:'#fff3c9',glaze:'#0c16451a'
    },
    dusk:{
      sky:['#384394','#7666bd','#d077bd','#ff9f84','#ffdd8e'],
      cloud:['#ffdc9e','#ff9f8c','#c56baa','#795798'],
      city:['#e68a8b','#b3688c','#815289','#5a4282','#3e386f'],
      water:['#ffa781','#de7095','#9062a6','#4d4f8c'],
      shine:['#fff4aa','#ffbe77','#ffad8a','#ce92c6'],
      ground:['#eda078','#b66876','#87507b','#584272','#342e59'],
      foliage:['#211d44','#272859','#46446a','#805778','#cf806e'],
      rim:'#ffc070',sun:'#fff3ae',glaze:'#ee7a6008'
    },
    morning:{
      sky:['#397ac6','#66b8d8','#99d8d9','#fee1ac','#fff8d4'],
      cloud:['#fff9db','#ffeec5','#c8dfea','#9bcad9'],
      city:['#adcbbe','#82abb5','#5e879d','#40668d','#2c486e'],
      water:['#f5e2b2','#9ec5c9','#68a0bd','#456b9c'],
      shine:['#fff5bf','#ffda94','#bde7eb','#85baca'],
      ground:['#e9bf8f','#c89786','#ac7f8b','#806891','#5c5781'],
      foliage:['#27375a','#31576a','#347075','#57aa7d','#b5d576'],
      rim:'#ffe0a2',sun:'#fffdda',glaze:'#ffda990b'
    }
  };

  function make(draw,s,seed=82,w=480,h=270){
    const frame=W.paperCanvas(w,h);
    draw(W.ink(frame.getContext('2d'),seed),s);
    return frame;
  }
  // 只抓画面使用的少数状态。离屏像素层在状态改变时替换，不保留历史帧。
  function register(id,layout,initial,read,background,animate,foreground,prepare){
    let cached;
    maps[id]={layout,paint(c,env={}){
      const phase=env.phase||initial;
      const state=read(env.done||{},env.tasks||{},env.flags||{},env.level||0);
      const key=[phase,env.people!==false,...Object.values(state)].join('/');
      if(cached?.key!==key){
        const s={...state,phase,people:env.people!==false,l:colors[phase]||colors[initial],
          night:phase==='night',morning:phase==='morning'};
        prepare?.(s);
        cached={key,s,back:make(background,s),front:make(foreground,s,205)};
      }
      const {s,back,front}=cached,t=env.still?1.5:env.t||0;
      c.save();c.imageSmoothingEnabled=false;
      if(env.layer==='front')c.drawImage(front,0,0);
      else{
        c.drawImage(back,0,0);animate(W.ink(c,144),s,t);
      }
      c.restore();
    }};
  }
  function resident(a,s,x,y,look,dir,t=0,walking=false){
    if(s.people)W.actor(a.c,round(x),round(y),{look,dir,t,walking,phase:s.phase});
  }
  function thread(a,x,y,u,v,sag,col=ink){
    let prev=y;
    for(let i=x+1;i<=u;i++){
      const f=(i-x)/(u-x),next=y+(v-y)*f+4*sag*f*(1-f);
      a.line(i-1,prev,i,next,col);prev=next;
    }
  }
  function ring(a,x,y,r,col,w=1){
    for(let j=0;j<r*8;j++){
      const f=j*PI/(r*4);
      a.r(x+r*cos(f),y+r*sin(f),w,w,col);
    }
  }
  function glint(a,x,y,col,r=2){
    a.r(x-r,y,r*2+1,1,col);a.r(x,y-r,1,2*r+1,col);
  }
  function leaves(a,s,x,y,w,h,flowers=0){
    const {oval,r,p,pick,rand}=a,leaf=s.l.foliage;
    oval(x,y,round(w*.83),round(h*.81),leaf[1]);
    for(let k=0;k<w*h*.32;k++){
      const f=rand(627)/100,d=sqrt(rand(100)/100),dy=d*sin(f);
      const u=round(x+w*d*cos(f)),v=round(y+h*dy);
      const z=max(0,min(4,1+round(rand(12)*.1-2*dy)));
      const c=leaf[z];
      r(u,v,2+rand(4),2,c);r(u+1,v-1,2,3,c);p(u+4,v+2,c);
      if(flowers&&k%11===0){
        const petal=pick(flowers===1?['#ffe18d','#fc935e','#e45672']:['#90abfd','#ffb3c7','#cc75a4']);
        r(u,v,2,2,petal);p(u+1,v,paper);
      }
    }
  }
  function steam(a,x,y,t){
    for(let i=0;i<3;i++){
      let u=x+i*3,v=y;
      for(let j=0;j<13;j++){
        const f=j*.58+i*1.04-t*2.4;
        const X=x+i*3+sin(f)*(j*.22+1),Y=y-j*1.3+sin(t*2+j*.5);
        a.line(u,v,X,Y,j<5?'#ffefb8cc':j<9?'#ffe9be94':'#ffe9be57');
        u=X;v=Y;
      }
    }
  }
  function skies(a,s,h,x,y,radius){
    const {r,p,grad,glow,oval,rand,pick}=a,{sky,cloud,sun}=s.l;
    r(0,0,480,h,grad(0,h,...sky));
    for(let i=0;i<(s.night?172:32);i++){
      const u=rand(480),v=rand(h*.74);
      p(u,v,pick(['#ffe4d2','#a6e5ff','#cbb5ed','#ffcc9b']));
      if(i%29===0)glint(a,u,v,sun,1);
    }
    for(const [cx,cy,w,b] of [[-3,38,78,19],[70,54,61,11],[435,40,85,23],[367,72,77,12],[191,65,39,6]]){
      const parts=[];
      for(let j=0;j<19;j++){
        const dx=rand(2*w)-w,d=1-abs(dx)/w,k=round(d*b*.7);
        parts.push([cx+dx,cy-round(k*.73),5+rand(13)+round(k*.6),2+round(k*.76)]);
      }
      for(let j=0;j<(b>13?4:3);j++)for(const [u,v,rx,ry] of parts)oval(u,v-j,rx-j,ry,cloud[j]);
      for(let j=0;j<25;j++)r(cx+rand(2*w)-w,cy+rand(6)-2,rand(19)+2,1,pick(cloud)+'77');
    }
    for(let j=0;j<64;j++)r(rand(480),rand(h-24)+24,rand(30)+1,1,cloud[rand(3)]+'4c');
    glow(x,y,radius*4,s.night?'#a6dcff80':'#ffda89c9');
    glow(x,y,radius*2,s.night?'#fff7ce91':'#fff6acc7');
    oval(x,y,radius,radius,sun);
    if(s.night){
      oval(x-3,y-3,3,2,'#ffe7ac');oval(x+5,y+3,2,2,'#ffe7ac');p(x+3,y-5,'#efd593');
    }else{
      r(x-radius-9,y+radius*.4,radius+9,1,s.l.shine[1]);
      r(x-6,y+radius*.75,radius+13,1,s.l.shine[1]);
    }
  }
  function towers(a,s,base){
    const {r,p,rand,pick,glow}=a,{city,rim}=s.l;
    for(let k=0;k<2;k++)for(let x=-5;x<480;x+=8+rand(13)){
      const h=9+(1-k)*11+rand(k?21:32),w=9+rand(15),y=base-h;
      const facade=city[2+k],side=city[k+1];
      r(x,y,w,h,facade);r(x+w-4,y,4,h,side);r(x,y,w,1,rim);
      r(x+1,y-4,6,4,facade);r(x+3,y-7,1,5,side);p(x+3,y-8,'#ff726d');
      for(let i=y+3;i<base-2;i+=4)for(let u=x+2;u<x+w-5;u+=4){
        const c=rand(10)<(s.night?5:2)?pick([paper,'#ffb371','#ffaa89']):pick([city[4],side,facade]);
        r(u,i,2,2,c);
        if(s.night&&c===paper)glow(u,i,4,'#ffb55157');
      }
    }
    r(0,base-3,480,4,city[4]);r(0,base,480,1,rim);
  }
  function water(a,s,y,h,x){
    const {r,rand,pick,grad,glow}=a,{water,city,shine}=s.l;
    r(0,y,480,h,grad(y,h,...water));
    for(let j=0;j<145;j++){
      const z=4+rand(h*.74),c=pick(city);
      r(rand(480),y,3+rand(9),z,grad(y,z,c+'91',c+'00'));
    }
    for(let i=0;i<210;i++)r(rand(480),y+rand(h),1+rand(14),1,pick(shine)+'60');
    glow(x,y+7,h*.68,shine[1]+'61');
    for(let i=0;i<51;i++){
      const j=rand(h),u=x+round((rand(80)-40)*(.39+j/h*.54));
      r(u,y+j,1+rand(15),1,shine[abs(u-x)>18?1:0]+'bb');
    }
  }
  function ripple(a,s,t,x,y,w,h,n){
    const {r,rand,pick}=a;
    for(let i=0;i<n;i++){
      const u=x+rand(w),v=y+rand(h),len=2+rand(9),c=pick(s.l.shine);
      const f=cos(t*(1.7+i%3*.54)+v*.55+i);
      if(f>-.27)r(u+f*3,v,len*(f+.62),1,c+'af');
    }
  }

  // 直播室与门外的蓝顶电话亭。窗玻璃和门洞共用街对岸的夜景。
  function controlRoom(a,s){
    const {r,p,poly,line,windowBox,panel,label,grad,glow,oval,rand,pick}=a;
    skies(a,s,129,333,37,10);towers(a,s,128);
    r(0,129,480,141,grad(129,141,...s.l.ground));
    for(let y of [135,146,161,179,204,234,268]){
      r(368,y,112,1,'#312447');r(368,y+1,112,1,s.l.rim+'75');
    }
    for(let i=-2;i<=3;i++)line(423+i*17,129,423+i*42,270,ink+'85');
    poly('#ffbf8036',372,181,448,160,480,213,378,247);
    // 拼花木地板和设备区隔音毯。
    r(0,0,370,270,'#363457');
    r(0,137,370,133,grad(137,133,'#aa6a67','#835168','#563b5f','#342947'));
    for(let i=-12;i<=12;i++){
      const x=183+i*16,u=183+i*33;
      const fill=pick(['#6130502c','#240f3727','#ed8e7520','#f4ac7b1b']);
      poly(fill,x,138,x+16,138,u+33,270,u,270);
      line(x,138,u,270,'#342449ab');line(x+1,138,u+1,270,'#ffb66d48');
      const y=150+rand(96),v=x+(u-x)*(y-138)/132;
      r(v,y,16+round((y-138)*17/132),1,'#461d3e9e');
    }
    windowBox(0,138,370,132,()=>{
      for(let i=0;i<155;i++){
        const y=rand(110)+150,x=rand(369);
        line(x,y,x+(x-182)*.017,y+rand(7),'#febf7940');
      }
    });
    poly('#402342',72,158,277,158,310,245,43,245);
    poly('#ad5e62',73,159,276,159,308,243,45,243);
    poly('#513954',76,162,274,162,303,240,49,240);
    poly('#693954',80,166,271,166,298,237,53,237);
    for(let y of [165,236])r(80,y,191,1,'#f4ac78');
    for(let i=0;i<15;i++){
      const x=66+i*16;
      a.path('#c37b6b',x-4,233,x,230,x+4,233,x,235,x-4,233);
      p(x,233,amber);
    }
    for(let i=0;i<117;i++)r(rand(180)+90,169+rand(64),rand(6)+2,1,'#ac575e60');
    // 穿孔吸音板，深紫墙裙，上方的楔形吊顶。
    r(0,0,370,142,'#453358');
    for(let y=4;y<135;y+=15)for(let x=3;x<370;x+=17){
      r(x,y,16,14,(x+y)%2?'#5f4666':'#584365');
      r(x,y,16,1,'#876075');r(x,y,1,12,'#714e6b');
      for(let i=0;i<4;i++)for(let j=0;j<3;j++)p(x+2+i*4,y+3+j*4,'#322443');
    }
    r(0,107,370,35,'#40273d');r(0,107,370,2,'#ac686a');
    for(let x=1;x<361;x+=8){r(x,109,6,29,'#623653');r(x+1,109,1,27,'#85506a');}
    r(0,139,368,6,ink);r(0,140,365,1,'#af6a5e');
    poly('#201c3e',0,0,370,0,343,21,18,21);
    for(let i=0;i<13;i++){
      const x=i*30;
      line(x,0,22+x*.85,20,'#564260',2);line(x+2,0,24+x*.85,20,'#382d51');
    }
    r(0,17,364,6,ink);r(0,17,364,1,'#825474');
    r(36,20,91,2,'#ffd28f');r(295,20,44,2,'#ffc77c');
    glow(85,23,43,'#ffb7624c');
    // 玻璃上的反光和窗外的三道天线。
    panel(12,30,117,89,'#514068','#93748b','#291d47');
    windowBox(17,35,107,77,()=>{
      skies(a,s,108,84,57,9);towers(a,s,108);
      r(17,106,107,7,'#3a3877');
      line(17,85,56,44,'#ffedaf29',5);line(25,89,63,48,'#ffda9740');
      for(let i=0;i<3;i++)thread(a,12,50+i*6,130,34+i*4,15,'#372856');
    });
    for(const x of [16,50,95,122]){r(x,34,3,80,ink);r(x+1,35,1,75,'#795378');}
    r(16,68,109,3,ink);r(16,69,109,1,'#8d5a7c');
    panel(9,111,124,9,'#b46662','#ffd28c','#592e4d');
    // 布帘、导播的节目小条与木框墙钟。
    for(let i=0;i<3;i++){
      const x=9+i*5;
      poly(i%2?'#36517d':'#243862',x,30,x+7,30,x+2,94,x+5,114,x-1,114,x-4,94);
    }
    r(7,89,15,3,amber);r(8,89,13,1,paper);
    panel(139,26,135,26,'#21315c','#9c7190','#311d40');
    r(142,29,129,20,'#363870');r(143,30,127,1,'#946591');
    label('江 面 电 台',205,39,15,'#fff0b7');
    for(const x of [154,254]){
      for(let j=-2;j<=2;j++){
        const z=3-abs(j);
        r(x+j*3,39-z*2,2,z*4,j===0?'#67f0e8':'#e07a79');
      }
    }
    panel(175,55,56,16,'#933349','#ff795f','#622040');
    label('直  播',203,63,10,'#fff6bc');glow(203,64,25,'#ff583b57');
    for(const x of [149,251]){
      r(x,56,12,17,paper);r(x+2,58,7,3,'#e3786c');
      for(let i=0;i<3;i++)r(x+2,63+i*3,8-i,1,slate);
    }
    oval(302,45,18,18,ink);oval(302,45,16,16,'#bf7454');oval(302,45,14,14,'#2e2644');
    oval(302,45,13,13,'#fbe2ac');
    for(let j=0;j<12;j++)p(302+11*cos(j*PI/6),45+11*sin(j*PI/6),ink);
    line(302,45,307,40,ink,2);line(302,45,293,47,ink);p(302,45,rose);
    r(359,0,12,197,ink);r(360,0,3,194,'#65516c');r(366,0,2,197,'#e19471');
    r(360,158,8,8,'#ce7a54');r(360,159,4,2,'#ffe190');
    r(360,0,120,16,ink);r(367,15,113,3,'#844d68');
    r(359,196,11,4,'#89586a');
    for(let y of [202,207])r(359,y,12,2,'#deb692');
    poly('#20193497',318,167,359,163,360,203,281,215);
    // 不能穿过的隔墙以上收住暗光，门口留出向下的路口。
    r(0,0,370,270,s.night?'#19114b20':s.morning?'#ffc4682a':'#ff968813');
  }

  function receiver(a,x,y,col){
    const {r,oval,line}=a;
    oval(x,y,5,5,ink);oval(x,y+19,5,5,ink);r(x-4,y,5,20,ink);
    r(x-3,y,3,19,col);
    for(let v of [y,y+19]){
      oval(x,v,4,3,col);r(x-3,v-2,5,1,paper);r(x+1,v,2,2,'#562e56');
    }
    for(let i=0;i<11;i++)line(x-2+i,y+23+sin(i*.3)*5,x-1+i,y+23+sin((i+1)*.3)*5,ink,2);
  }
  function phoneBox(a,s){
    const {r,p,line,poly,oval,glow,grad,panel,label}=a;
    // 户外台阶、墙上的投影和蓝色玻璃门。
    poly('#28224492',376,149,461,149,480,172,403,172);
    panel(383,144,73,11,'#586389','#bb9eac','#363c6d');
    r(386,55,66,91,ink);r(390,60,58,84,grad(60,84,'#2c3e77','#528cb1','#82c5c5'));
    r(391,64,55,4,'#fff6a8');glow(419,68,31,'#fdeb8b65');
    // 红听筒借给露天场，青听筒仍留在原来的公话机上。
    panel(397,77,43,40,'#375883','#d3eae9','#243969');
    r(407,80,22,8,ink);r(408,81,20,6,'#80d2b2');r(410,83,13,1,'#436f85');
    for(let i=0;i<3;i++)for(let j=0;j<4;j++){
      r(411+i*5,91+j*5,4,4,ink);r(411+i*5,91+j*5,3,3,j===3?amber:'#aad0d6');
    }
    r(410,112,17,2,ink);
    receiver(a,403,86,'#fa3a37');receiver(a,434,86,'#22c697');
    for(let x of [386,445]){
      r(x,58,6,89,ink);r(x+1,61,3,82,'#5092c2');r(x+2,61,1,83,'#b3dad6');
    }
    r(388,136,60,9,'#3c72a2');r(388,137,60,2,'#8dbdd7');
    poly(ink,377,55,387,43,449,43,460,55,460,64,377,64);
    poly('#2878cb',379,55,388,45,448,45,457,55,457,61,379,61);
    r(388,45,60,2,'#85c4eb');r(380,54,77,2,'#62b5fb');r(378,60,81,2,'#223d7f');
    panel(399,48,39,13,'#30558e','#489cd6','#29426a');
    label('请 接',418,55,10,'#ffefaf');
    // 亭边的小卡。收过回话后，两幅卡面和一颗被咬掉一角的月亮留下来。
    if(s.call){
      r(393,120,49,15,'#293966');r(394,121,47,12,'#edac68');
      for(let x of [396,412,428]){
        r(x,122,12,10,'#5962a9');oval(x+6,126,3,3,paper);oval(x+4,125,2,2,'#5962a9');
      }
      r(416,113,7,9,paper);r(417,114,5,4,rose);
      glow(404,91,12,'#ff664483');
    }else{
      r(394,120,17,12,'#eed192');r(396,122,12,2,rose);
      r(396,126,8,1,slate);r(396,128,13,1,slate);
    }
    line(393,91,409,69,'#e2fff762',2);line(433,131,444,115,'#fff2c662');
    thread(a,451,35,480,25,9);thread(a,453,41,480,30,10);
    for(let x of [380,464])leaves(a,s,x,149,10,8,1);
    resident(a,s,449,155,'coat','left');
    // 通往江堤的蓝色搪瓷箭头。
    panel(442,163,35,15,'#315785','#ecb886','#1b3259');
    r(450,170,20,2,paper);line(465,166,470,170,paper,2);line(470,170,465,174,paper,2);
    r(452,178,3,5,ink);r(467,178,3,5,ink);
    if(!s.morning)glow(416,153,35,'#ffb36d33');
  }

  function weatherStation(a,s){
    const {r,p,line,path,oval,panel,glow,pick,rand}=a;
    panel(7,117,122,47,'#603752','#c27a64','#402340');
    for(let x=12;x<120;x+=39){
      panel(x,121,37,38,'#8d505b','#db8f6c','#50314e');
      r(x+13,124,11,3,ink);r(x+13,124,11,1,amber);
      for(let i=0;i<12;i++)r(x+3+rand(17),130+rand(26),rand(12)+1,1,'#f29b691f');
    }
    panel(6,160,122,5,'#733f53','#a96060','#411d43');
    // 玻璃量筒、温度计和三杯风速表。
    r(29,84,13,27,'#2b365e');r(30,85,11,24,'#6fa3c9');
    r(31,96,9,13,'#2e7aae');r(31,96,9,1,'#99e8e7');
    r(32,85,1,22,'#c8e6e1');r(28,83,15,2,paper);
    for(let i=0;i<5;i++)r(36,89+4*i,i%2?2:4,1,'#e3ebde');
    panel(47,74,11,37,'#ffe6ad',paper,'#b97b6b');r(51,77,2,26,'#90546b');
    r(51,88,2,15,'#f74744');oval(52,104,3,3,rose);
    for(let i=0;i<6;i++)r(54,78+i*4,2,1,slate);
    panel(64,105,22,6,'#425987','#b9def5','#252344');
    r(72,76,5,30,ink);r(73,76,2,29,'#8498c5');r(73,79,1,26,'#ffdd9f');
    // 透明糖罐里是三格台阶、邮差的红屋顶，一扇招雪的窗。
    const x=106,y=94;
    oval(x,y,15,15,ink);oval(x,y,14,14,s.weather?'#6098cb':'#464375');
    oval(x,y,12,12,s.weather?'#3c619f':'#383666');
    if(s.weather){
      oval(x,y+8,10,4,paper);
      r(x-2,y-1,9,8,'#f6ad74');r(x,y+1,3,5,ink);p(x+5,y+2,paper);
      path('#fb8260',x-4,y-1,x+1,y-6,x+7,y-1,x-4,y-1);
      line(x-4,y-2,x+1,y-7,paper);line(x+2,y-7,x+7,y-2,paper);
      for(let i=0;i<3;i++)r(x-8+i*2,y+8-i*2,3,2,'#769ebf');
      glint(a,x-7,y-4,paper,1);
      glow(x,y,21,'#9fdfff58');
    }else{
      oval(x,y+8,9,3,'#708ab3');
      for(let i=0;i<6;i++)p(x-6+i*2,y+7-(i%3),paper);
    }
    path('#e9ffff',95,89,95,87,101,82,104,82);r(94,91,1,5,'#97e1f9');
    panel(94,105,25,6,'#ac5e4a','#ffc66c','#632e49');
    for(let j=0;j<3;j++){
      const u=50+16*j,c=s.weather?['#69ced2','#ffa260','#ddeaff'][j]:pick(['#c7bbcc','#ffcb95']);
      r(u,130,14,16,ink);r(u+1,131,12,14,s.marks[j]==='1'||s.weather?c:'#b59f9b');
      r(u+4,129,6,3,rose);
      if(s.weather||s.marks[j]==='1'){
        if(j===0)for(let z=0;z<3;z++)line(u+4+3*z,138,u+3+3*z,141,ink);
        if(j===1){
          oval(u+5,139,3,2,paper);oval(u+8,137,2,2,paper);oval(u+9,139,2,2,paper);
          r(u+3,141,8,1,slate);
        }
        if(j===2)glint(a,u+6,138,'#37619f',3);
      }else{r(u+3,137,8,1,slate);r(u+3,140,6,1,slate);}
    }
    resident(a,s,31,171,'student','right');
  }

  function tapes(a,s){
    const {r,p,line,panel,label,pick,rand,oval}=a;
    panel(291,67,65,91,'#795060','#ce7d67','#2e203f');
    r(293,68,58,86,ink);r(352,70,2,84,'#ad6a63');
    panel(300,61,45,15,'#3d4774','#ffd097','#311e3b');
    label('取 带',323,69,10,paper);
    for(let j=0;j<4;j++){
      const y=79+j*17;
      r(294,y,56,14,'#402e47');r(294,y+13,56,3,'#a25e60');
      r(294,y+13,56,1,'#f2ac77');r(294,y+16,56,1,ink);
      for(let i=0;i<9;i++){
        const x=297+i*6;
        if(i===6&&j===0)continue;
        const c=pick(['#f47167','#72ada5','#6277ad','#ffc369','#b75678','#fee2a9']);
        r(x,y+1,5,12,ink);r(x,y+1,4,11,c);r(x,y+2,4,4,'#f0d9b1');
        p(x+2,y+3,ink);r(x,y+7+rand(2),4,1,ink);
      }
    }
    panel(295,147,53,8,'#9e5c5c','#d38863','#603047');
    for(let i=0;i<3;i++)r(301+16*i,149,7,2,ink);
    if(s.taped){
      r(332,77,5,15,paper);r(333,78,4,6,'#df594e');
      panel(308,105,34,22,'#307976','#5fd8b6','#245467');
      r(311,108,28,14,paper);r(312,109,26,4,rose);r(314,114,21,7,ink);
      for(let x of [318,331]){oval(x,117,2,2,paper);p(x,117,ink);}
      line(335,125,343,139,paper);
    }
  }

  function wheelDeck(a,s){
    const {r,p,poly,path,line,oval,panel,label,glow}=a;
    // 值班员在台后，耳机线接到话筒架的绿色灯旁。
    oval(251,163,42,10,'#27173396');
    panel(244,105,34,44,'#593451','#ac5b5a','#391e3f');
    r(260,139,5,26,ink);r(246,164,31,3,ink);
    resident(a,s,262,136,'aunt','down');
    if(s.people){
      path('#f6bb6e',255,113,255,109,258,106,265,106,269,110,269,115);
      for(let x of [254,267]){r(x,112,4,8,ink);r(x,114,3,4,'#6694a3');}
      path(ink,270,117,273,124,273,133,262,143);
      r(257,128,11,5,paper);r(258,129,8,1,rose);
    }
    // 伸缩话筒架绕开编辑台，斜角上有独立的机械关节。
    for(let n of [0,4]){
      line(286+n,138,274+n,82,ink,2);line(274+n,82,240+n,93,ink,2);
    }
    line(286,136,274,83,'#c0bee5');line(274,82,240,93,amber);
    for(const [x,y] of [[276,82],[242,92],[288,138]]){
      oval(x,y,4,4,ink);oval(x,y,2,2,'#a4b5c6');p(x,y,ink);
    }
    panel(235,95,14,22,'#9e87a7','#fff2c3','#554270');
    for(let i=0;i<5;i++)r(237,98+i*3,10,1,'#3b345e');
    path(amber,233,106,233,114,237,118,246,118,250,114,250,106);
    r(241,119,3,7,ink);
    oval(173,191,84,12,'#21153396');
    // 厚木台身和偏斜的台面。右边独立放着值班员的杯子。
    poly(ink,104,142,269,128,287,142,286,170,233,195,105,195);
    poly('#633752',107,145,282,144,282,167,232,191,107,191);
    poly('#432948',231,163,282,141,282,167,231,191);
    r(111,172,117,12,'#372340');
    for(let i=0;i<18;i++){r(115+i*6,174,3,8,'#694563');r(115+i*6,174,3,2,'#ab6e6c');}
    r(108,189,123,2,'#9c5454');line(232,189,281,166,'#ac5c5f',2);
    poly('#c77d57',103,147,130,124,268,124,286,142,230,169,103,168);
    poly('#f3ae6d',103,147,130,124,268,124,286,142,230,166,103,165);
    poly('#6b4560',106,148,132,128,267,128,282,142,229,163,106,163);
    line(231,166,284,141,'#ffd493');
    // 两个大盘、穿带轮和贴着剪辑记号的磁头。
    panel(111,83,118,62,'#83617a','#edbc8a','#52355c');
    panel(116,87,108,52,'#324364','#9ca6ba','#2c2448');
    r(119,90,102,44,'#273353');
    for(let x of [145,193]){
      oval(x,111,21,21,'#15182e');oval(x,111,19,19,'#a2abbd');
      oval(x,111,18,18,'#413856');oval(x,111,16,16,'#6f4959');
      oval(x,111,13,13,'#3a2439');oval(x,111,10,10,'#4f3545');
      oval(x,111,4,4,'#988ca7');oval(x,111,2,2,paper);
      path('#ffde99',x-17,103,x-14,98,x-9,95,x-6,94);
    }
    path('#cc8a68',129,120,135,133,149,137,191,137,204,134,208,121);
    panel(155,130,28,11,'#65607c','#a5a0bd','#3d3358');
    r(159,133,20,3,ink);r(165,133,6,1,paper);
    for(let x of [136,148,190,202]){
      oval(x,134,3,3,ink);oval(x,134,2,2,'#bbb9bf');p(x,134,ink);
    }
    for(let x of [113,224]){p(x,87,ink);p(x,140,ink);}
    // 两块 VU 表和五只推子。
    for(let x of [110,136]){
      panel(x,146,25,15,'#99776d','#ffe6a1','#764854');
      r(x+2,148,21,10,'#ffe39d');r(x+18,149,4,3,'#f08156');
      for(let n=0;n<6;n++)r(x+4+n*3,149,1,n%2+2,ink);
      r(x+10,157,5,2,ink);
    }
    for(let i=0;i<5;i++){
      const x=164+i*6,y=149+i*2%8;
      r(x+2,147,2,14,ink);r(x,y,5,4,ink);r(x,y,5,2,'#cadae6');p(x+2,y,rose);
    }
    panel(196,145,34,17,'#263152','#c28979','#362841');
    r(199,150,7,7,s.sealed?'#60ffd1':'#4f4760');
    r(200,151,4,2,s.sealed?paper:'#846c71');
    label('封存',217,154,9,s.sealed?'#adfcd9':'#b299a2');
    if(s.sealed)glow(202,153,13,'#3dfcb17d');
    // 指示灯条与录音控制键。
    for(let i=0;i<5;i++){
      const x=234+i*6,y=145-i*2;
      r(x,y,5,5,ink);r(x,y,4,3,i===0?'#ff6253':paper);
    }
    oval(273,141,6,2,'#422747');r(276,135,4,5,ink);r(277,136,2,3,paper);
    r(269,134,8,7,'#97c9c7');r(270,134,2,6,'#d0ede1');r(269,137,8,1,rose);
    oval(273,134,4,2,'#effcd2');oval(273,134,3,1,'#7c423c');
    glow(169,132,69,'#e4945a18');
  }

  function broadcasting(a,s,t){
    const {r,p,line,oval,path,glow}=a;
    // 三杯相差 120 度，远侧的风杯先画。
    const cups=[];
    for(let i=0;i<3;i++){
      const f=t*2.1+i*PI*2/3;
      cups.push([74+14*cos(f),77+4*sin(f),sin(f)]);
    }
    cups.sort((u,v)=>u[2]-v[2]);
    for(const [x,y,d] of cups){
      line(74,77,x,y,ink,2);line(74,77,x,y,'#d1d3e2');
      oval(x,y,4,3,ink);oval(x,y,3,2,d<0?'#c66651':'#f9914a');r(x-2,y-1,4,1,paper);
    }
    oval(74,77,2,2,paper);
    if(s.weather)for(let j=0;j<12;j++){
      const x=105+sin(t+j*1.91)*9,y=85+(j*4+t*4)%15;
      if((x-106)**2+(y-94)**2<118)p(x,y,paper);
    }
    for(let i=0;i<2;i++){
      const x=i?193:145,angle=t*(i?1.1:1.3);
      for(let j=0;j<3;j++){
        const f=angle+j*PI*2/3,u=cos(f),v=sin(f);
        line(x+5*u-1,110+5*v,x+16*u-1,110+16*v,'#9789a3',3);
        line(x+5*u,111+5*v,x+16*u,111+16*v,j===0?amber:'#e2d7cc');
        oval(x+12*cos(f+.58),111+12*sin(f+.58),2,2,'#251f3d');
      }
      p(x+cos(angle)*2,111+sin(angle)*2,ink);
      const m=sin(t*4.5+i)+sin(t*2.75+i*.95);
      line(122+i*26,157,122+i*26+3.3*m,151+abs(m)*.5,'#9b2e42');
    }
    for(let i=0;i<7;i++){
      const h=floor(3+1.1*sin(i+t*3)+sin(i*.2+t*5));
      for(let j=0;j<h;j++)r(236+i*4,141-i*1.3-j*2,3,1,j>3?'#ff6260':j>1?amber:'#77ead0');
    }
    steam(a,270,131,t);
    for(let i=0;i<10;i++){
      const x=376+i*10,y=196+((i*19)%63);
      r(x,y,2+3*(1+sin(t*1.8+i)),1,i%3?'#94cfee53':'#ffbb754e');
    }
    const active=cos(t*1.4)>.3;
    r(425,83,2,2,active?'#e1ffb7':'#68aa8f');
    if(s.call&&active)glow(425,83,6,'#56ffbabe');
    if(s.people){
      // 通话记录小本子翻过一页。
      const x=260+round(sin(t*2.7)*2);
      path('#462c46',x,129,x+2,127,x+3,125);
    }
  }

  function studioFront(a,s){
    const {r,poly,panel,oval,line,pick}=a;
    // 近处一箱母带、编目纸和软线耳机。
    poly(ink,-1,231,17,216,69,216,78,232,71,270,-1,270);
    poly('#824459',0,231,17,218,67,218,75,232,71,270,0,270);
    for(let j=0;j<7;j++){
      const x=6+j*9,y=220+j*9%7;
      panel(x,y,9,23,pick(['#c45e61','#39577a','#928195','#578988']),paper,slate);
      r(x+1,y+3,7,10,'#eadcae');r(x+4,y+5,1,6,ink);
    }
    panel(-2,235,77,38,'#824257','#d68261','#3d253f');
    r(21,241,31,7,ink);r(21,247,31,1,'#d28465');
    r(9,253,55,19,paper);r(12,257,33,3,'#603452');r(12,263,49,1,'#945470');
    // 弧背转椅停在隔墙旁。
    oval(329,256,34,10,'#2719347a');
    r(326,235,7,22,ink);line(329,252,310,258,ink,3);line(329,252,349,258,ink,3);
    for(let x of [309,328,348])oval(x,260,4,4,ink);
    oval(329,236,27,11,ink);oval(329,235,25,9,'#725477');
    panel(305,210,49,27,'#4a345c','#af7279','#342446');
    r(308,214,43,2,'#855270');r(325,217,8,21,ink);r(327,219,3,17,'#654b68');
    for(let i=0;i<2;i++){
      ring(a,339,217,13+i,ink);
      oval(326+26*i,217,4,7,ink);r(324+26*i,214,3,6,'#ba6870');
    }
    thread(a,350,223,392,263,17,ink);
    r(0,264,480,6,'#150d2f63');
  }
  register('studio',studio,'night',(d,t,f,level)=>({
    weather:!!d.wth,marks:[1,0,2].map((v,i)=>Number(v===t.wth?.mark?.[i])).join(''),
    call:!!d.cbx,sealed:level>=5,taped:!!f.studio_tape
  }),(a,s)=>{
    controlRoom(a,s);weatherStation(a,s);tapes(a,s);wheelDeck(a,s);phoneBox(a,s);
  },broadcasting,studioFront);

  // 大桥从上游斜穿江面。远端的桥塔窄一些，桥洞和路面共同向右收束。
  function span(a,s){
    const {r,p,line,poly,glow,grad,rand,pick}=a,{city,rim,shine}=s.l;
    skies(a,s,102,267,55,18);
    for(let i=0;i<2;i++)for(let x=0;x<480;x++){
      const y=75+sin(x*.05+1.4*i)*4+sin(x*.022+i)*7+sin(x*.091+i)*2+9*i;
      r(x,y,1,102-round(y),city[i]);
    }
    for(let x=-1;x<480;x+=7+rand(12)){
      const h=7+rand(11)+(x<83||x>360?rand(24):0),w=7+rand(15);
      r(x,100-h,w,h,city[2]);r(x+w-4,100-h,4,h,city[1]);
      r(x,100-h,w,1,rim);r(x+2,98-h,4,2,city[2]);
      for(let y=103-h;y<98;y+=4)for(let u=x+2;u<x+w-5;u+=4)
        r(u,y,2,2,pick([city[1],city[3],s.night?paper:city[3]]));
    }
    r(0,98,480,4,city[4]);r(0,99,480,1,shine[1]);
    water(a,s,102,80,267);
    // 悬索主缆、细吊杆和隔江亮起的路灯。
    const deck=x=>round(94-x*.022);
    const wire=(x1,y1,x2,y2,sag)=>{
      for(let i=x1;i<=x2;i++){
        const f=(i-x1)/(x2-x1),y=round(y1+(y2-y1)*f+4*sag*f*(1-f));
        if((i-x1)%10===0)r(i,y,1,max(0,deck(i)-y),city[3]);
        r(i,y,1,3,city[4]);r(i,y-1,1,1,rim);p(i,y+4,city[3]);
      }
    };
    wire(-80,44,95,26,32);wire(95,26,352,39,40);wire(352,39,510,57,27);
    for(let x=9;x<480;x+=44){
      const y=deck(x);
      r(x,y-7,1,8,city[4]);r(x-2,y-7,5,1,city[4]);r(x-2,y-6,2,1,paper);
      if(!s.morning)glow(x,y-6,5,'#ffb16e6f');
    }
    for(const [x,y,w,h] of [[-13,85,10,31],[95,22,11,89],[352,36,8,72],[444,85,5,22]]){
      const end=y+h;
      poly(city[4],x-w,y,x+w,y,x+w+3,end,x-w-3,end);
      poly(city[2],x-w,y,x-w+4,y,x-w+4,end,x-w-3,end);
      r(x+w-2,y,3,h,city[3]);r(x-w,y,2,h,rim);
      if(h>35){
        r(x-w+5,y+6,2*w-9,deck(x)-y-11,city[1]);
        for(let j=0;j<3;j++){
          const v=y+round((deck(x)-y)*j/3);
          r(x-w-1,v,2*w+3,5,city[4]);r(x-w-1,v,2*w+3,1,rim);
          r(x-w,v+2,2*w,1,city[2]);
        }
        for(let u of [x-w+1,x+w-1]){
          r(u,y-4,1,4,ink);r(u-1,y-5,3,2,'#ff5d49');p(u,y-5,paper);
          glow(u,y-5,5,'#ff944876');
        }
      }
      r(x-w-6,end-6,w*2+13,7,city[4]);r(x-w-6,end-6,w*2+13,1,rim);
      for(let i=0;i<8;i++)r(x-w-7+rand(11),end+2+i*2,rand(13)+w+3,1,city[3]+'a3');
    }
    for(let x=0;x<480;x++){
      const y=deck(x);
      r(x,y,1,7,city[4]);p(x,y,rim);p(x,y+2,city[2]);
      if(x%6===0)r(x,y-2,1,2,city[4]);
      p(x,y-2,city[4]);p(x,y+3+abs(x%6-3),city[2]);
    }
    glow(267,64,56,s.night?'#c8dbf43c':'#ffe78469');
    r(0,94,480,12,grad(94,12,'#ffba7f00','#f3a1792e','#f3a17900'));
    r(0,180,480,90,city[4]);
  }

  // 远处同一班轮渡，白色船舱上有一只红烟囱和两根晾旗绳。
  function crossing(a,s,t){
    const {r,p,path,line,poly,oval,glow}=a;
    const x=round(256+sin(t*.28)*14),y=round(126+sin(t*1.7)*1.35);
    for(let i=0;i<12;i++){
      r(x-29+cos(i*5+t*3)*4,y+3+i,58-i*3,1,i%3===0?'#f5b08772':'#3a295987');
      r(x-56+cos(i+t*2)*6,y+i*.6,9-i*.5,1,'#f4ecbda1');
    }
    poly('#252445',x-36,y-8,x+21,y-8,x+37,y-12,x+32,y-2,x+25,y+2,x-29,y+2);
    poly('#cc4c4c',x-33,y-3,x+32,y-4,x+25,y+1,x-29,y+1);
    r(x-30,y-17,53,10,'#eed799');r(x-28,y-16,47,8,'#39406a');
    for(let i=0;i<9;i++){
      r(x-27+i*5,y-15,4,5,i%4===0?'#fb9a69':'#fce7a4');
      if(i%3===0)r(x-26+i*5,y-13,2,3,slate);
    }
    r(x-33,y-19,59,3,'#2b3052');r(x-32,y-19,57,1,paper);
    r(x-10,y-24,25,5,paper);r(x-12,y-25,29,2,'#4e4363');
    for(let i=0;i<4;i++)r(x-9+6*i,y-23,4,4,'#5a5792');
    r(x-20,y-28,5,9,'#2a2845');r(x-20,y-25,5,4,rose);r(x-21,y-28,7,2,'#362645');
    line(x+5,y-32,x+5,y-25,ink);line(x+5,y-32,x+22,y-19,'#693653');
    poly('#f6463d',x+5,y-32,x-4,y-32+cos(3*t),x-4,y-28+sin(3*t),x+5,y-29);
    path(s.l.sun,x-36,y-9,x+22,y-9,x+36,y-12);r(x+23,y-14,1,5,paper);
    oval(x-19,y-7,3,3,'#f4cf85');oval(x-19,y-7,2,2,ink);p(x-19,y-7,rose);
    r(x-34,y,64,1,paper);glow(x+22,y-12,8,'#ffb35778');
    for(let i=0;i<15;i++){
      const f=(t*1.9+i*.64)%3;
      r(x+35-f*8,y+2-sin(PI*f/3)*(i%4),2,1,paper);
    }
    for(let i=0;i<4;i++){
      const f=(t*.95+i*.75)%3;
      oval(x-18-5*f,y-31-f*3,round(1+f),round(1+f*.5),'#ffd1af73');
    }
  }

  function promenade(a,s){
    const {r,p,line,path,poly,rand,pick,grad,glow}=a,{ground,rim}=s.l;
    const h=x=>round(168-x*.041);
    poly(grad(147,123,...ground),0,168,480,148,480,270,0,270);
    // 岸边的花岗石砖转向排水沟，保留两条褪色的车道线。
    for(let i=-9;i<=11;i++){
      const x=227+i*39;
      line(x,h(x),x+i*31-80,270,ground[4]+'aa');
      line(x+1,h(x)+1,x+i*31-79,270,rim+'73');
    }
    for(let y of [183,202,228,261]){
      line(0,y,480,y-24,ground[4]);line(0,y+1,480,y-23,rim+'7b');
    }
    for(let i=0;i<355;i++){
      const x=rand(480),y=h(x)+rand(105),w=rand(8)+1;
      r(x,y,w,1,pick([ground[2]+'70',ground[3]+'5b',rim+'6a']));
    }
    for(let i=0;i<8;i++){
      const x=i*69;
      line(x,239-x*.055,x+37,237-x*.055,'#ffdc9a97',3);
      line(x,247-x*.055,x+37,245-x*.055,'#ffdc9a5c');
    }
    for(let x of [197,217])ring(a,x,241-(x-197)*.05,6,'#ffdb96cb');
    path('#ffdb96dd',197,241,202,234,212,234,206,241,197,241,202,234,204,231,200,231);
    line(217,240,211,230,'#ffdb96cc');r(210,230,5,1,'#ffdb96dc');
    // 护栏及被夕阳拉长的影子。
    for(let x=0;x<480;x++){
      const y=h(x);
      r(x,y-5,1,6,ink);p(x,y-5,rim);p(x,y-3,ground[2]);
      r(x,y-21,1,4,ink);p(x,y-21,rim);p(x,y-20,ground[0]);
      r(x,y-12,1,2,ink);p(x,y-12,ground[0]);
    }
    for(let x=3;x<480;x+=24){
      const y=h(x);
      poly('#2316386b',x-2,y,x+4,y,x-5+(x-269)*.13,y+20,x-12+(x-269)*.13,y+20);
      r(x-2,y-21,5,22,ink);r(x-1,y-20,2,19,ground[0]);r(x-2,y-20,1,19,rim);
      r(x-3,y-22,7,2,ink);r(x-3,y-22,7,1,rim);
      if(x%72===3){
        r(x-4,y-23,9,4,ink);r(x-3,y-23,7,2,paper);glow(x,y-23,9,'#ffb9636c');
      }
    }
    // 修车摊后的梧桐和几道高空线。
    thread(a,-2,23,97,40,11);thread(a,-2,27,97,42,12);
    thread(a,351,19,480,6,14);thread(a,351,25,480,11,13);
    poly(ink,-4,159,13,112,18,52,2,25,25,47,30,71,71,43,32,85,29,129,21,160);
    path('#c67b69',21,155,27,126,30,83,65,48);line(18,97,2,78,ink,5);
    for(const [x,y,w,k] of [[3,18,49,38],[38,23,39,24],[75,7,32,18],[9,65,29,26],[461,-2,63,23],[476,26,29,29]]){
      leaves(a,s,x,y,w,k);
    }
  }

  const bikePaint=['#ff5246','#56bafa','#ffc852'];
  function bike(a,x,y,col,bow=false,cat=false){
    const {r,p,line,path,poly,oval}=a;
    oval(x,y+9,20,3,'#241b3c83');
    for(let u of [x-10,x+10]){
      for(let i=0;i<8;i++){
        const f=i*PI*.25;
        line(u,y,u+7*cos(f),y+7*sin(f),'#d3b2b59c');
      }
      ring(a,u,y,8,ink);ring(a,u,y,7,'#46415e');
      path('#ffdba1',u-7,y-4,u-4,y-7,u+3,y-7,u+7,y-4);
      oval(u,y,2,2,ink);p(u,y,'#e4e4be');
    }
    const frame=(c,w)=>{
      line(x-10,y,x-3,y-12,c,w);line(x-3,y-12,x+1,y+1,c,w);
      line(x-10,y,x+1,y+1,c,w);line(x+1,y+1,x+8,y-11,c,w);
      line(x-3,y-11,x+8,y-11,c,w);line(x+10,y,x+7,y-16,c,w);
    };
    frame(ink,3);frame(col,2);r(x-2,y-11,9,1,paper);
    oval(x+1,y,3,3,ink);oval(x+1,y,2,2,'#a67b82');p(x+1,y,paper);
    line(x+1,y,x+3,y+3,ink);r(x+2,y+3,4,1,ink);
    r(x-9,y-16,10,4,ink);r(x-8,y-16,7,1,'#faac78');
    r(x-17,y-11,11,2,ink);r(x-17,y-11,11,1,amber);
    line(x+7,y-13,x+5,y-21,ink,2);r(x+3,y-21,8,2,ink);
    oval(x+8,y-22,4,3,ink);oval(x+8,y-22,3,2,col);
    r(x+6,y-23,3,1,paper);r(x+6,y-20,6,1,ink);
    if(cat){
      poly(ink,x+10,y-17,x+10,y-24,x+13,y-21,x+17,y-24,x+18,y-17);
      oval(x+14,y-18,4,3,'#ffe2a0');p(x+12,y-19,ink);p(x+15,y-19,ink);
      r(x+9,y-16,10,6,'#956351');r(x+9,y-16,10,2,'#d89661');
      for(let i=0;i<3;i++)r(x+10+3*i,y-14,1,3,'#593a4b');
    }
    if(bow){
      poly(ink,x+2,y-18,x+8,y-15,x+14,y-18,x+14,y-11,x+8,y-13,x+2,y-11);
      poly(col,x+3,y-17,x+8,y-15,x+13,y-17,x+13,y-12,x+8,y-14,x+3,y-12);
      r(x+7,y-15,3,3,paper);
      r(x+9,y-12,4,5,paper);r(x+10,y-11,2,1,ink);
    }
  }
  function chorus(a,s){
    const {r,p,path,line,oval,panel,label,poly}=a;
    // 车棚的边角就是临时换场的后台。
    poly(ink,0,108,6,95,65,95,77,108,76,118,0,118);
    for(let i=0;i<7;i++){
      const x=3+i*10;
      poly(i%2?'#eb6454':'#ffe4a4',x+2,97,x+10,97,x+12,109,x-2,109);
      r(x-2,109,10,6,i%2?'#aa4052':'#ecb87f');r(x-2,109,10,1,paper);
    }
    r(2,117,4,63,ink);r(4,117,1,61,amber);
    r(70,116,4,57,ink);r(70,116,1,55,'#f2a873');
    r(0,142,73,30,ink);r(0,144,71,26,'#874e56');r(0,143,71,2,'#f2bb7c');
    for(let j=0;j<5;j++)r(0,148+4*j,71,1,'#542e48');
    panel(11,81,45,17,'#733858','#ffcd75','#582a4a');
    label('修 车',34,90,11,paper);
    for(let i=0;i<3;i++){
      const x=10+10*i;
      r(x,117,1,6,ink);oval(x,126,4,4,ink);oval(x,126,2,2,bikePaint[i]);
      r(x-1,129,3,8,ink);r(x-1,130,2,7,'#9ba7b5');
    }
    resident(a,s,54,150,'worker','down');
    resident(a,s,97,158,'student','left');
    // 三辆车分别系着低、中、高音的彩色领结。
    for(let i=0;i<3;i++)bike(a,21+39*i,181-3*i,bikePaint[i],true,s.choir&&i===2);
    if(s.choir){
      panel(30,136,49,16,'#402443','#d59f75','#583651');
      for(let j=0;j<8;j++){
        const k=+s.notes[j],x=34+j*5;
        r(x,139,4,10,'#643c4a');
        if(k<3){r(x,144-k*2,4,3,bikePaint[k]);p(x+1,144-k*2,paper);}
        else r(x+1,144,2,1,'#f4c1ab');
      }
      for(let i=0;i<3;i++){
        const x=30+i*39,y=153-i*3;
        path(paper,x-5,y,x-8,y-3);line(x,y-2,x,y-6,paper);line(x+5,y,x+8,y-3,paper);
      }
    }
  }
  function heron(a,x,y){
    const {r,p,oval,path,line}=a;
    r(x-17,y-10,35,22,ink);r(x-16,y-9,33,20,paper);
    r(x-15,y-8,31,16,'#7da7be');r(x-15,y+2,31,6,'#4381a0');
    oval(x+2,y,8,4,paper);
    path(paper,x-4,y,x-7,y-2,x-8,y-5,x-6,y-6,x-4,y);
    line(x-6,y-1,x-7,y-5,paper,2);
    oval(x-8,y-5,3,2,paper);p(x-9,y-6,ink);r(x-14,y-5,4,1,amber);
    line(x,y-1,x+6,y,'#bb9db0');line(x+2,y,x+6,y+1,'#bb9db0');
    for(let u of [x-1,x+4]){r(u,y+3,2,4,'#cf3944');r(u-2,y+6,4,2,'#ff5343');}
    for(let j=0;j<8;j++)p(x+1,y-8+2*j,'#6b6189');
    ring(a,x+10,y-4,3,'#335786');
  }
  function letterBox(a,s){
    const {r,p,poly,oval,line,panel,label}=a;
    oval(329,178,24,5,'#21143786');
    panel(307,168,36,10,'#35608c','#639fcd','#243853');
    r(309,129,32,41,ink);r(311,131,28,38,'#266db1');r(311,131,5,38,'#468dce');
    r(315,131,2,38,'#8ac2da');r(334,131,5,38,'#244a90');
    oval(325,129,18,7,ink);oval(325,129,16,5,'#2177bc');
    r(306,129,38,5,ink);r(307,129,36,2,'#89d7eb');
    panel(312,135,26,7,'#201d42','#9bb0d7','#4c71a5');
    r(315,137,20,2,'#110f2d');r(320,138,12,7,'#ffe9b8');
    line(320,144,326,140,rose);line(326,140,331,144,rose);
    label('邮',325,158,11,paper);r(317,165,17,1,'#66d6db');
    oval(325,121,4,3,ink);oval(325,120,3,2,'#618eba');p(324,119,paper);
    if(s.post){
      r(325,103,2,18,ink);heron(a,324,106);
    }
    resident(a,s,351,173,'vendor','left');
    if(s.people){
      r(345,152,13,3,'#20594f');r(343,154,10,1,'#afdb84');
      line(355,159,346,166,'#f1ac62',2);r(351,163,8,6,'#385d5d');r(351,163,8,1,amber);
    }
  }
  function direct(a,x,y,txt){
    const {r,poly,label}=a;
    r(x-2,y-4,5,30,ink);r(x-1,y-4,2,29,'#b47d73');
    poly(ink,x-20,y-11,x+13,y-11,x+24,y,x+13,y+11,x-20,y+11);
    poly('#305888',x-18,y-9,x+12,y-9,x+21,y,x+12,y+9,x-18,y+9);
    r(x-17,y-9,30,1,'#88c9d1');label(txt,x-5,y,11,paper);
    a.path('#ffbc6b',x+11,y-4,x+15,y,x+11,y+4);
  }

  function goldfish(a,x,y,t,small=false){
    const {r,p,poly,line,oval}=a;
    const wave=small?0:round(3*sin(t*2.6));
    poly(ink,x-7,y+4,x-18+wave,y+21,x-9+wave,y+19,x-6+wave,y+24,x-1,y+8);
    poly('#58e2ca',x-7,y+7,x-15+wave,y+19,x-9+wave,y+17,x-6+wave,y+21,x-3,y+7);
    line(x-6,y+8,x-10+wave,y+17,'#29628b');
    poly(ink,x-11,y-1,x-22,y-6,x-17,y+5,x-7,y+8,x+8,y+3,x+11,y+11,x+15,y+2,x+8,y-9);
    poly('#ff7351',x-10,y,x-19,y-4,x-16,y+4,x-7,y+6,x+9,y+2,x+11,y+8,x+13,y+2,x+8,y-6);
    oval(x,y,12,11,ink);oval(x,y-1,10,9,'#ff954e');oval(x,y-2,9,8,'#ffdc65');
    line(x-8,y+7,x+8,y-10,'#e48a4b');line(x-9,y-5,x+8,y+5,'#eda94c');
    oval(x+5,y-7,4,4,ink);oval(x+5,y-7,3,3,paper);oval(x+6,y-8,1,1,ink);
    r(x+8,y-4,5,2,'#f15a45');r(x-6,y-9,6,1,paper);
    for(let [u,v] of [[-5,-4],[1,0],[-4,4]])oval(x+u,y+v,2,2,'#dc3543');
    p(x-4,y-5,'#ffdc65');
  }
  function swallow(a,x,y,t){
    const {poly,line,p,oval}=a,w=round(2*sin(t*2.2));
    poly(ink,x-21,y-8+w,x-4,y-4,x,y-10,x+5,y-4,x+21,y-10-w,x+11,y+3,
      x+5,y+4,x+10,y+18,x,y+12,x-9,y+19,x-5,y+4,x-13,y+2);
    poly('#4488b4',x-18,y-6+w,x-4,y-2,x,y-8,x+4,y-2,x+18,y-8-w,x+10,y+1,
      x+3,y+3,x+7,y+15,x,y+10,x-7,y+15,x-3,y+3,x-12,y+1);
    poly('#ffdf73',x-14,y-3+w,x-2,y-2,x,y-5,x+4,y-1,x+15,y-5-w,x+7,y+1,
      x+1,y+2,x,y+10,x-2,y+3,x-10,y+1);
    line(x,y-5,x,y+9,'#f7c04f');p(x-1,y-4,ink);p(x+1,y-4,ink);
    for(let [u,v] of [[-6,0],[6,0],[0,4]])oval(x+u,y+v,2,2,'#dd3843');
    p(x+7,y-1,'#ffdf73');
  }
  function kites(a,s,t){
    const {r,p,line,poly,oval}=a;
    const x=round(153+7*sin(t*.89)),y=round(55+5*cos(t*.95));
    const u=round(204+9*sin(t*.88+.76)),v=round(36+7*cos(t*.81));
    const cord=(cx,cy,hand,bend)=>{
      for(let j=0;j<145-cy;j++){
        const f=j/(145-cy),z=round(cx+(hand-cx)*f+bend*sin(PI*f));
        p(z,cy+j,'#3b2854da');
        if(j===35||j===24){
          const w=round(cos(t*4+j)*3);
          poly('#e94954',z-6,cy+j-2+w,z,cy+j,z+5,cy+j-3-w,z+4,cy+j+3,z,cy+j+1,z-5,cy+j+3);
          r(z-1,cy+j,3,2,paper);
        }
      }
    };
    cord(x,y+6,158,7+4*cos(t*1.7));
    if(s.kite){
      cord(u,v+8,179,-10+3*sin(t*1.4));swallow(a,u,v,t);
      resident(a,s,180,168,'student','left');
    }
    goldfish(a,x,y,t);
    resident(a,s,152,169,'kid','right');
    if(s.people){
      line(155,157,158,148,'#ffac76',2);r(157,145,4,6,'#71425c');
      r(157,147,4,2,paper);p(158,146,rose);
    }
    if(s.kite&&s.people){line(176,157,178,144,amber,2);oval(178,145,2,2,paper);}
  }
  function windPole(a,s){
    const {r,p,line,oval,panel,poly}=a;
    r(383,55,7,105,ink);r(384,56,3,101,'#8f697e');r(384,57,1,99,paper);
    oval(386,55,5,5,ink);oval(386,54,3,3,amber);p(385,53,paper);
    for(let i=0;i<5;i++)r(384,86+16*i,4,6,'#b93b4b');
    panel(377,151,20,13,'#715473','#cb9575','#372347');
    r(375,163,24,4,ink);r(376,163,22,1,paper);
    poly(ink,375,58,368,54,366,62,376,60,394,60,394,63,404,59,394,54,394,57);
    r(369,58,28,1,paper);line(395,56,400,58,amber);line(395,61,400,58,amber);
    if(s.kite){
      panel(374,100,28,25,'#f4dec0',paper,'#ba7f78');r(377,103,22,16,'#7db9d7');
      oval(383,111,4,4,'#ffc544');line(380,113,378,117,'#367596',2);
      poly(ink,388,107,393,109,398,107,393,115);p(393,111,amber);
      r(386,98,4,5,'#ea4f46');
    }
    resident(a,s,407,158,'coat','left');
  }
  function windsock(a,t){
    const {r,oval,line}=a;
    const y0=73+round(3*sin(t*2));
    line(387,64,397,y0-8,ink);line(387,64,397,y0+8,ink);
    for(let i=0;i<51;i++){
      const f=i/51,x=398+i,y=y0+round(f*(3+sin(t*3-8*f)*4)),size=8-round(f*5);
      const c=i%18<10;
      r(x,y-size-1,1,3+2*size,ink);r(x,y-size,1,2*size+1,c?'#e6484a':paper);
      r(x,y+size-2,1,3,c?'#a13351':'#de9e89');r(x,y-size,1,2,c?'#ff9863':'#fffee0');
    }
    oval(398,y0,4,9,ink);oval(398,y0,3,8,paper);oval(398,y0,2,7,'#7d324e');
  }
  function bridgeFront(a,s){
    const {r,p,line,panel,poly,rand,pick}=a;
    poly(ink,0,263,480,239,480,270,0,270);
    line(0,262,480,238,s.l.rim,2);line(0,264,480,240,s.l.ground[1],3);
    line(0,268,480,244,s.l.ground[3],2);
    for(let x of [6,369,432]){
      const y=round(265-x*.05);
      r(x,y,49,16,'#282043');r(x,y,50,2,'#b16b6b');
      for(let i=0;i<8;i++){r(x+i*6,y+2,3,12,'#51426b');r(x+i*6,y+2,1,10,'#836376');}
    }
    for(let j=0;j<44;j++){
      const x=rand(480),y=266-x*.057+rand(9);
      r(x,y,3+rand(7),2,pick([s.l.ground[2],s.l.ground[3],s.l.rim]));
    }
    for(const x of [6,475]){
      leaves(a,s,x,265,34,15,1);leaves(a,s,x,269,17,12);
    }
  }
  function bridgeLive(a,s,t){
    const {r,p,line,path,glow}=a;
    ripple(a,s,t,0,103,480,58,144);
    for(let i=0;i<7;i++){
      const x=round((t*(18+i*1.07)+i*121)%520)-18,y=round(94-x*.022);
      r(x,y-5,10,4,ink);r(x+1,y-6,6,3,i%3===0?rose:s.l.city[3]);p(x+9,y-4,paper);
    }
    for(let j=0;j<4;j++){
      const x=235+sin(t*.52+j*.7)*24+j*6,y=25+cos(t+j*1.1)*5+j;
      const v=round(y+sin(t*4.8+j)*2);
      path(s.l.city[4],x-3,v,x,y,x+3,v);
    }
    crossing(a,s,t);
    a.c.drawImage(s.pier,0,0);
    kites(a,s,t);windsock(a,t);
    if(s.choir){
      const n=floor(t*2)%8,code=+s.notes[n];
      r(34+n*5,149,4,1,paper);
      if(code<3)glow(29+code*39,159-3*code,9,'#fff99992');
    }
    for(let j=0;j<10;j++){
      const f=(t*.12+j*.8)%1,x=round((j*87+60*f+sin(f*6)*12)%476);
      const y=round(151+101*f);r(x,y,3,1,s.l.rim);p(x+2,y-1,rose);
    }
  }
  register('bridge',bridge,'dusk',(d,t)=>({
    choir:!!d.cho,kite:!!d.ktf,post:!!(d.pcd||t.pcd?.pair),
    notes:Array.from({length:8},(_,i)=>'x012'[t.cho?.gift?.[i]]||'x').join('')
  }),span,bridgeLive,bridgeFront,s=>{
    s.pier=make((a,s)=>{
      promenade(a,s);chorus(a,s);letterBox(a,s);windPole(a,s);direct(a,444,143,'电台');
    },s,19);
  });

  // 西塘。水塔、拱桥与低矮的粉墙沿着远岸排列，倒影只从各自的岸脚开始。
  function house(a,s,x,y,w,h,lit){
    const {r,p,poly,line,glow,pick}=a,{city,rim}=s.l;
    const top=y-h;
    r(x,top,w,h,city[2]);r(x+1,top+2,w-5,h-2,s.night?'#797baa':'#f9d5ac');
    r(x+2,y-3,w-6,3,city[3]);r(x+4,top-8,5,11,city[3]);
    poly(city[4],x-4,top+1,x+4,top-7,x+w-5,top-7,x+w+5,top+1);
    r(x-3,top,3+w,2,city[4]);r(x+3,top-7,w-7,1,city[0]);
    for(let i=0;i<w-7;i+=4)line(x+3+i,top-6,x+i,top-2,city[2]);
    for(let u=x+3;u<x+w-9;u+=10){
      r(u,top+4,7,9,city[4]);
      for(let v of [u+1,u+4]){
        const fill=lit?pick([paper,rim,'#ffb478']):city[2];
        r(v,top+5,2,7,fill);p(v,top+7,city[4]);
      }
      if(lit&&s.night)glow(u+3,top+8,10,'#ffbf7859');
    }
    if(lit){
      r(x+4,y+1,5,11,'#ffca754c');
      for(let i=0;i<7;i++)r(x+4+i%3,y+2+i*2,2+i%5,1,rim+'89');
    }
  }
  function moonBridge(a,s){
    const {r,p,line,oval,glow,rand,poly}=a,{city,rim}=s.l;
    // 水塔脚下接过去的三排灯笼。
    poly(city[4],281,91,287,48,304,48,311,91,306,91,301,56,290,56,285,91);
    for(let y of [54,65,76]){
      r(284,y,24,2,city[4]);
      line(284,y+1,307,y+11,city[4]);line(284,y+11,307,y+1,city[4]);
    }
    r(281,35,29,19,city[4]);r(283,35,25,17,city[2]);r(284,39,24,5,city[3]);
    poly(city[4],277,37,295,27,314,37);r(282,36,27,1,rim);
    r(295,23,1,5,ink);r(294,21,3,2,'#ff7764');glow(295,22,6,'#ff7a5d7e');
    for(let x=283;x<309;x+=5){r(x,37,2,14,city[4]);r(x+2,41,3,3,rim);}
    // 桥孔和水中倒映的半圆。两个半圆有轻微错位。
    const top=x=>92-32*max(0,1-((x-245)/73)**2);
    for(let x=176;x<317;x++){
      const y=round(top(x)),d=(x-245)/39;
      const z=abs(d)<1?round(104-32*sqrt(1-d*d)):104;
      r(x,y,1,z-y,city[3]);p(x,y,city[0]);p(x,y+1,rim);
      r(x,y+3,1,4,city[2]);p(x,z-1,city[4]);p(x,z-2,city[0]);
      p(x,y-4,city[4]);p(x,y-5,city[2]);
      if(x%5===0)r(x,y-6,1,7,city[4]);
      if(x%11===0){r(x-1,y-7,3,2,paper);glow(x,y-6,6,'#ffa1639f');}
      r(x,104+104-z,1,z-y,city[3]+'70');
      if(rand(3)===1)p(x,104+104-z,rim+'99');
    }
    for(let i=0;i<17;i++){
      const f=(i+.5)*PI/17;
      line(245+40*cos(f),104-33*sin(f),245+43*cos(f),104-38*sin(f),city[4]);
    }
    for(let x of [188,302]){
      r(x-2,66,5,24,city[4]);r(x-3,60,7,11,ink);r(x-2,61,5,9,amber);
      r(x-1,62,2,6,paper);glow(x,65,12,'#ffd2738f');
    }
    for(let i=0;i<125;i++)
      r(177+rand(126),105+rand(30),rand(7)+1,1,s.l.shine[2]+'69');
    // 一条停在涵洞里的乌篷船。
    poly(ink,234,105,256,105,261,102,257,109,238,109);
    oval(247,104,7,5,city[4]);oval(247,104,4,3,amber);r(247,100,1,5,ink);
    r(237,106,21,1,rim);r(242,111,14,1,amber+'cc');
    line(254,102,263,111,city[4]);
  }
  function pond(a,s){
    const {r,p,path,poly,line,oval,grad,rand,pick,glow}=a,{city,foliage}=s.l;
    skies(a,s,100,145,36,16);
    for(let j=0;j<3;j++)for(let x=0;x<480;x++){
      const y=round(65+9*j+7*sin(x*.037+3*j)+4*cos(x*.099+2*j)+sin(x*.17+2.2*j));
      r(x,y,1,102-y,city[j]);
    }
    for(let x=-6;x<475;x+=13+rand(17)){
      const y=90+rand(7),w=9+rand(18),h=4+rand(10);
      oval(x,y,w,h,foliage[1]);oval(x,y-1,w-2,h-2,foliage[2]);
      if(x%2===0){
        r(x,y-15,2,22,city[4]);oval(x,y-19,5,13,foliage[1]);
      }
    }
    r(0,94,480,5,city[4]);r(0,97,480,1,s.l.rim);
    water(a,s,99,77,145);
    r(0,100,480,74,grad(100,74,'#10376800','#12606d3d','#0b525f8b'));
    for(let i=0;i<340;i++){
      const x=rand(480),y=102+rand(72),c=pick(['#a1e6cc','#53d3c1','#4776ad','#626db5']);
      r(x,y,rand(7)+1,1,c+'76');
    }
    for(let i=0;i<73;i++){
      const y=99+rand(58);
      r(137+rand(16)+5*sin(y*.44),y,rand(8)+1,1,pick([s.l.sun,'#e5d3b5','#ffd97d']));
    }
    for(const [x,y,w,h,lit] of [[13,97,35,22,true],[43,99,32,19,false],[70,98,30,21,true],
      [100,97,18,15,false],[166,98,21,20,true],[307,99,35,27,false],[340,97,40,23,true],
      [384,97,22,18,false],[415,98,40,23,true],[457,99,30,19,false]])house(a,s,x,y,w,h,lit);
    moonBridge(a,s);
    for(let x of [116,177]){
      line(x,73,x,98,city[4]);oval(x,73,4,4,city[4]);oval(x,73,3,3,'#ff8a53');
      r(x-1,71,2,5,paper);glow(x,73,10,'#ffb56e72');
    }
    // 柳枝伸入池塘，近处留出一条扇形水面。
    poly(ink,-1,26,13,24,27,43,62,28,69,32,32,52,21,93,30,161,-3,166);
    path('#4b4267',7,148,12,99,14,74,28,48,63,31);
    path('#39707a',27,160,17,103,20,78,33,52,59,38);
    for(let i=0;i<35;i++){
      const x=rand(95),h=32+rand(57)-round(x*.22);
      for(let y=4;y<h;y+=2){
        const z=round(x+7*sin(y*.04+x)+y*.05);
        r(z,y,1,3,foliage[1]);
        if(y%6===0)line(z,y,z+(x%2?2:-2),y+4,pick(foliage.slice(1)),2);
      }
    }
    for(const [x,y,w,h] of [[3,54,35,27],[16,16,47,26],[55,8,41,25],[92,0,26,13],
      [476,16,45,32],[428,4,39,22],[461,58,25,25]])leaves(a,s,x,y,w,h);
    r(0,175,480,95,foliage[0]);
  }

  function lotus(a,s,x,y,large,petals){
    const {r,p,line,oval,poly}=a,{foliage}=s.l;
    const w=large?12:7,h=large?4:3;
    oval(x,y+2,w+2,h,foliage[0]);oval(x,y,w,h,foliage[2]);
    oval(x+1,y-1,w-1,h-1,foliage[3]);r(x-w+3,y-h,w,1,'#72cba4');
    line(x,y,x+w,y-2,foliage[1]);line(x,y,x-3,y+h-2,foliage[4]);
    r(x+1,y-2,2,1,'#a4f7d2');p(x+4,y,'#86b2c2');
    if(!petals)return;
    const v=y-(large?6:3);
    r(x,v,1,y-v,foliage[4]);
    poly('#aa5283',x-7,v-5,x-3,v-4,x,v-11,x+2,v-4,x+7,v-6,x+4,v+1,x-4,v+1);
    poly('#ed8497',x-6,v-5,x-2,v-3,x,v-10,x+2,v-3,x+6,v-5,x+3,v,x-3,v);
    poly('#ffdac3',x-5,v-3,x,v-1,x+5,v-3,x+3,v,x-3,v);
    line(x-1,v-6,x,v-9,paper);line(x+2,v-3,x+5,v-5,'#ffeacc');
    r(x-2,v-1,5,1,'#ffd989');
    if(!s.morning)a.glow(x,v-2,10,'#ff7b9d39');
  }
  function edgePond(a,s){
    const {r,p,poly,path,line,oval,grad,pick,rand}=a,{ground,foliage,rim}=s.l;
    const top=x=>round(162+5*cos((x+4)*.016));
    // 临水的矮岸由三列独立石块砌成。茶亭前供听友集合。
    for(let x=0;x<480;x++){
      const y=top(x);
      r(x,y,1,270-y,ground[2]);r(x,y,1,9,ground[3]);r(x,y,1,3,ground[0]);
      p(x,y,rim);p(x,y+8,ground[1]);p(x,y+9,ground[4]);
      if(x%17===0)r(x,y,1,8,ground[4]);
    }
    r(0,177,480,93,grad(177,93,ground[2],ground[1],ground[2],ground[3]));
    for(let j=0;j<5;j++){
      const y=178+j*18+j*j*.6;
      for(let x=0;x<480;x++){
        const h=round(y+5*cos((x+4)*.016));
        p(x,h,ground[3]);p(x,h+1,ground[0]);
        if((x+j*13)%41===0)line(x,h,x-5+j,h+19+j,ground[3]);
      }
    }
    for(let i=0;i<230;i++){
      const x=rand(480),y=177+rand(90),c=pick([ground[0],ground[1],ground[4],rim]);
      r(x,y,2+rand(6),1,c+'5d');
    }
    // 木桩间的麻绳，在调头处向外退一个身位。
    for(let x=9;x<475;x+=45){
      const y=top(x);
      r(x-3,y-20,7,25,ink);r(x-2,y-18,4,21,'#714764');r(x-1,y-17,1,18,'#be7d78');
      oval(x,y-20,3,1,'#d3a080');r(x-4,y-16,9,3,'#e7a877');
      thread(a,x,y-14,x+45,top(x+45)-14,6,ink);
      thread(a,x,y-15,x+45,top(x+45)-15,6,'#c29583');
    }
    for(const [x,y,w,h] of [[6,156,21,20],[30,149,22,12],[180,151,16,8],[235,151,24,12],[307,153,11,8],[466,153,22,19]])
      leaves(a,s,x,y,w,h);
    for(const [x,y,k,f] of [[52,119,0,0],[39,133,1,1],[65,125,1,0],[84,120,0,1],[102,129,1,0],
      [118,121,0,0],[95,141,0,1],[40,143,1,0],[57,141,0,0],[162,137,0,0],[176,127,1,1],
      [191,132,1,0],[283,126,0,1],[304,115,0,0],[292,133,1,0],[311,124,1,1]])lotus(a,s,x,y,k,f);
    // 故事里的三辆车按蓝、绿、红停在岸边，镜面亮片只跟着车。
    if(s.fire){
      for(let i=0;i<3;i++){
        const x=25+39*i,y=164-i*3,c=['#58beff','#6fdeb1','#ff5a69'][i];
        bike(a,x,y,c);
        r(x+7,y-19,4,4,c);r(x+8,y-19,1,4,paper);glint(a,x+8,y-19,paper,2);
        a.glow(x+8,y-19,9,c+'a1');
      }
    }else{
      resident(a,s,34,172,'kid','right');
      if(s.people){
        path(amber,37,159,42,157,45,157);r(41,158,6,7,'#b1ddc7');r(43,159,2,5,paper);
        r(41,158,6,1,rose);r(41,165,6,1,ink);
      }
    }
    // 岸边的芦苇。
    for(let i=0;i<17;i++){
      const x=rand(28),y=174-rand(28);
      line(13+i,177,x,y,pick(foliage.slice(1)),2);
      if(i%4===0)r(x,y-5,2,6,'#d0a581');
    }
    // 右方台阶通向桥头。
    poly(ink,405,164,480,70,480,176);
    for(let i=0;i<11;i++){
      const x=467-6*i,y=86+8*i;
      r(x,y,480-x,9,ground[3]);r(x,y,480-x,4,ground[1]);r(x,y,480-x,1,rim);
    }
    line(418,143,479,63,ink,4);line(418,143,479,63,rim);
    for(let x=423;x<480;x+=18){
      const y=round(139-(x-423)*1.33);
      r(x,y,4,22,ink);r(x,y,1,22,rim);
    }
    direct(a,440,140,'上桥');
  }
  function streetlight(a,s){
    const {r,p,line,path,poly,oval,glow,panel}=a;
    poly('#2517376f',207,171,225,169,240,206,230,204);
    // 灯头向两侧打开，投在石地上的光有两重。
    for(const x of [198,240]){
      poly('#ffb56413',x-4,88,x+4,88,x+33,183,x-41,183);
      oval(x,183,37,10,'#fbc47918');
      if(!s.morning)glow(x,181,49,'#ffc6613b');
    }
    r(215,61,9,110,ink);r(217,62,3,102,'#586580');r(216,62,1,100,paper);
    oval(219,59,5,5,ink);oval(219,58,3,3,'#ffba71');p(218,57,paper);
    for(let j=0;j<2;j++){
      const k=j?1:-1,x=219+20*k;
      for(let v of [0,4]){
        line(219,72+v,x-k*7,58+v,ink,2);line(x-k*7,58+v,x,66+v,ink,2);
      }
      line(219,72,x-k*7,58,'#d29a78');line(x-k*7,58,x,66,'#dc9c77');
      r(x-1,65,3,6,ink);
      poly(ink,x-12,75,x,66,x+12,75,x+8,75,x+5,91,x-5,91,x-8,75);
      poly('#f7a551',x-6,75,x+6,75,x+4,89,x-4,89);
      r(x-3,76,7,11,paper);r(x-3,79,7,6,'#fffedd');r(x-6,87,13,1,'#b47565');
      r(x-6,90,13,2,ink);r(x-2,92,5,3,ink);
      if(!s.morning){
        glow(x,80,27,'#ffab547e');glow(x,81,12,'#fff6a482');
      }
    }
    panel(210,157,19,16,'#3a4265','#f6a468','#241d40');
    r(206,171,27,6,ink);r(208,172,23,2,'#876b84');
    for(let j=0;j<3;j++){r(212+j*6,161,3,8,ink);r(212+j*6,162,1,6,'#bc7c77');}
    for(let y of [76,119,144,155]){
      r(213,y,13,4,ink);r(214,y,10,1,'#ca886f');
    }
    if(s.jog||s.lamp){
      r(213,120,12,19,'#6bc4b5');r(213,122,12,3,paper);r(213,133,12,3,paper);
      path('#1a575d',215,126,219,132,223,126);
      glow(219,127,14,'#7dffc373');
    }
  }

  function teaHouse(a,s){
    const {r,p,poly,path,line,oval,glow,panel,grad,rand,pick,label}=a;
    // 茶亭，瓦檐在两侧抬起，檐下挂着两盏红纱灯。
    const layer=(cx,y,half,h)=>{
      const edge=f=>round(y+h*(1-(1-f)**2)-8*f**6);
      for(let i=-half;i<=half;i++){
        const f=abs(i)/half,top=edge(f),end=y+h+6-round(10*f**5);
        r(cx+i,top,1,end-top+4,ink);
        r(cx+i,top+2,1,end-top-1,i%5===0?'#3c5980':'#25436e');
        p(cx+i,top,'#81c3c2');p(cx+i,top+2,'#477ead');
        r(cx+i,end,1,2,'#8e4952');
        if(i%4===0){
          r(cx+i-1,end-4,3,4,ink);r(cx+i-1,end-4,3,2,'#5796a1');p(cx+i,end-4,paper);
        }
      }
      for(const sign of [-1,1]){
        const x=cx+half*sign,v=edge(1);
        path(ink,x-3*sign,v,x+3*sign,v-3,x+6*sign,v-10,x+6*sign,v+1,x,v+6);
        line(x,v+1,x+5*sign,v-5,'#6ca6b1',2);
        line(x-3*sign,v+2,x+3*sign,v-1,amber);
        r(x+4*sign,v-6,3,3,ink);p(x+4*sign,v-7,amber);
      }
    };
    oval(366,176,53,11,'#201738a6');
    panel(317,87,93,86,'#813848','#d9795c','#4d2139');
    r(325,100,78,56,grad(104,54,'#802f39','#e5894f','#bc493e'));
    for(let x=327;x<400;x+=8){
      r(x,105,5,29,pick(['#ffaa54','#f28548','#f4c172']));r(x,121,5,2,'#903746');
      r(x,107,1,25,'#e97d4b');r(x,110,5,2,'#8a3b42');
    }
    r(325,131,79,6,ink);r(325,131,79,1,'#ffdca2');
    for(let i=0;i<5;i++){
      const x=i*6+367,y=129-rand(8);
      r(x,y,5,131-y,'#2b3c50');r(x+1,y+1,3,4,paper);r(x+1,y-2,2,2,'#a8503d');
    }
    panel(316,164,96,14,'#784357','#ec965f','#342344');
    for(let x of [316,398]){
      panel(x,92,12,82,'#a0393a','#f79954','#631f3e');
      for(let y of [101,144,152,166]){
        r(x-1,y,14,5,ink);r(x,y+1,12,2,'#ee9656');
      }
    }
    // 红柱间的汤碗和盖着竹盖的莲子锅。
    resident(a,s,350,151,'vendor','down');
    if(s.people){
      r(343,126,12,4,'#fce8bb');r(345,125,7,2,'#ffe9bd');
      path('#fcbb71',353,140,359,141,363,138);
    }
    panel(326,145,73,26,'#8f4740','#e6935e','#602c41');
    panel(322,144,83,8,'#a45041','#ffca7b','#652440');
    for(let x=329;x<396;x+=8){
      r(x,152,5,16,'#b65643');r(x,152,1,16,'#e68850');r(x,159,5,1,'#814044');
    }
    for(let x of [334,345,356,391]){
      const y=143;
      poly('#25415d',x-5,y-4,x+6,y-4,x+3,y+2,x-3,y+2);
      poly('#c5ecde',x-4,y-3,x+5,y-3,x+2,y+1,x-2,y+1);
      r(x-4,y-5,9,2,paper);r(x-2,y-3,4,1,'#15799b');p(x,y-1,'#226b9d');
      if(s.tea||s.fire)oval(x,y-5,3,1,'#ee9a4c');
    }
    oval(374,142,12,3,'#723441');r(364,131,20,11,ink);
    r(365,131,18,10,'#587a8f');r(366,132,3,9,'#9db69f');r(366,137,16,2,'#405676');
    r(361,132,4,3,ink);r(383,132,4,3,ink);
    oval(374,131,10,3,ink);oval(374,130,9,2,s.tea?'#ffda83':'#c58458');
    if(!s.tea){
      for(let i=0;i<4;i++)r(368+i*4,128,1,4,paper);
      r(372,126,5,3,ink);
    }else for(let i=0;i<6;i++)p(368+rand(13),129+rand(3),paper);
    line(380,130,388,116,ink,3);line(380,130,388,116,'#f2b16b');
    panel(345,152,38,16,'#662a43','#c47454','#58213b');
    label('莲子汤',364,160,10,paper);
    // 有两个翘角的重檐。
    r(345,60,38,32,'#9c3d39');
    for(let x=348;x<=382;x+=5)r(x,62,2,23,'#fed17e');
    layer(364,59,60,31);layer(364,36,32,20);
    oval(364,34,4,4,ink);oval(364,33,3,3,amber);r(363,25,3,8,ink);r(364,25,1,6,paper);
    for(let x of [325,402]){
      r(x-1,94,3,13,ink);
      oval(x,113,10,13,ink);oval(x,113,9,12,'#b22c43');oval(x,113,6,12,'#f54a3d');
      oval(x,113,3,12,'#ff9048');r(x-1,106,2,15,'#ffd060');
      for(let y of [100,124]){r(x-6,y,13,3,ink);r(x-5,y,10,1,amber);}
      r(x-1,127,3,6,'#ec543d');p(x,133,paper);
      glow(x,113,24,'#ff7c466e');
    }
    panel(350,78,29,32,'#633646','#ffb35d','#311f3c');
    r(353,81,23,26,'#28536a');r(354,82,21,24,'#203952');
    label('茶',364,94,18,'#ffe79f');
    if(!s.morning)glow(364,123,67,'#ffb6551a');
    leaves(a,s,412,170,10,9,2);
  }
  function joggers(a,s){
    const {r,p,oval,poly,line,path,glow,panel}=a;
    panel(253,94,55,41,'#164975','#76afcf','#242451');
    r(254,135,3,36,ink);r(303,135,3,36,ink);
    r(255,113,51,1,'#236289');r(277,96,1,37,'#236289');
    // 蓝墙边留着圈数图，原图画完以后，一条条虚线接起来。
    const points=[[259,115],[259,101],[273,101],[273,115],[287,115],
      [287,127],[273,127],[287,101],[301,101],[301,115]];
    const edges=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3],[3,0],[4,7],[7,8],[8,9],[9,4]];
    for(let i=0;i<edges.length;i++){
      const [u,v]=edges[i],col=[amber,'#f98e81','#92f399'][i%3];
      const [x,y]=points[u],[X,Y]=points[v];
      if(s.jog&&i<(s.loops===1?8:12))line(x,y,X,Y,col,2);
      else for(let j=0;j<7;j++)p(x+(X-x)*j/7,y+(Y-y)*j/7,'#80b7c0');
    }
    for(const [x,y] of points){
      oval(x,y,3,3,ink);oval(x,y,2,2,s.jog?paper:'#78adae');p(x,y,amber);
    }
    poly('#ff755c',259,115,259,105,269,108,259,111);
    if(s.jog){
      // 雨后刚勾好的两色粉笔线，同一盏灯连回茶亭。
      path('#ffd783b3',223,180,200,195,268,207,294,190,350,201,373,188);
      path('#9ee3cb95',218,180,196,196,268,210,297,193,350,204,376,189);
      for(const x of [198,267,294,350]){
        const y=x<200?195:x<280?208:x<300?192:202;
        oval(x,y,3,2,paper);p(x,y,'#78436a');
      }
    }
    if(!s.people)return;
    for(const [x,y,look,dir] of [[258,160,'student','right'],[279,163,'coat','down'],[302,164,'aunt','left'],
      [266,181,'kid','right'],[289,183,'worker','left'],[306,183,'kid','left']]){
      const kid=look==='kid',v=y-(kid?25:28),h=y-(kid?11:13);
      resident(a,s,x,y,look,dir);
      // 六顶蓝帽子，一人一条反光背心。
      oval(x,v+2,6,3,'#19244a');oval(x,v+1,5,2,'#3985d4');r(x-4,v,6,1,'#b4e4f6');
      r(x-(dir==='left'?9:6),v+3,dir==='down'?12:15,2,'#124077');
      r(x-3,v+2,8,1,'#609fea');p(x,v,amber);
      if(s.jog){
        r(x-4,h-2,8,6,'#72d4ae');r(x-4,h-1,8,2,paper);r(x-4,h+3,8,1,paper);
        r(x-1,h-3,2,4,'#235972');glow(x,h,8,'#a3feb951');
      }else r(x-3,h+1,7,1,'#f0db9f');
    }
  }

  function fireflies(a,s,t){
    const {p,r,glow,line}=a;
    // 停好三辆车以后，有两点离开水面。其余小虫一直沿着树荫活动。
    for(let j=0;j<10+(s.fire?2:0);j++){
      const f=t*(.7+j*.028)+j*2.2,far=j<10;
      const x=far?18+(j*37)%106+10*sin(f)+5*cos(1.8*f):105+17*(j-10)+15*sin(f);
      const y=far?72+j*17%69+8*cos(1.4*f):121+13*cos(f*1.35)+5*sin(f*.77);
      const lit=sin(t*1.55+j*.4)>.3,size=far?6:11;
      if(!far){
        for(let i=1;i<7;i++){
          const g=f-i*.07;
          p(105+17*(j-10)+15*sin(g),121+13*cos(g*1.35)+5*sin(g*.77),'#a8ffe087');
        }
      }
      glow(round(x),round(y),size,far?'#c8ff669c':'#9fff70cb');
      r(x-1,y-1,2,2,lit||!far?'#ecffc8':'#c4ff80');
      if(!far||lit)glint(a,x,y,'#f3ffaf',far?1:2);
      if(!far)r(x-3,147+cos(f),5,1,'#a6ff9991');
    }
  }
  function riverNight(a,s,t){
    const {r,p,oval,line,glow}=a;
    ripple(a,s,t,2,99,398,58,143);
    for(let j=0;j<20;j++){
      const x=round(146+sin(j*2.38+t*.95)*(8+j*.37)),y=100+j*2.55;
      r(x-3,y,3+sin(j+t*2)*3,1,s.l.sun+'c7');
    }
    if(s.moon){
      // 涟漪从月影里散开。
      for(let j=0;j<3;j++){
        const f=(t*.4+j/3)%1;
        for(let i=0;i<52;i++){
          const u=i*PI/26;
          p(144+27*f*cos(u),127+9*f*sin(u),s.l.sun+(f>.62?'5a':'b3'));
        }
      }
    }
    a.c.drawImage(s.shore,0,0);
    fireflies(a,s,t);
    steam(a,371,123,t);
    for(let j=0;j<3;j++){
      const f=t*1.8+j*2.77,x=round(207+12*sin(f)+10*j),y=round(80+12*cos(f*.66));
      r(x,y,2,1,paper);p(x-1,y-1,amber);
      if(s.night&&j===0)glow(x,y,4,'#ffa46487');
    }
    // 荷叶上的小青蛙会鼓起腮帮。
    const h=sin(t*4)>.4?2:1;
    oval(99,126,5,3,ink);oval(99,126,4,2,'#60a06f');
    for(let x of [97,101]){
      oval(x,124,2,2,ink);oval(x,124,1,1,'#e5f1a7');p(x,124,ink);
    }
    oval(99,128,3,h,'#d9e989');r(97,126,4,1,ink);
  }
  function pondFront(a,s){
    const {r,p,line,poly,pick,rand,grad}=a,{ground,foliage,rim}=s.l;
    // 近处留一个弯下去的缺口，露出塘边的小荷与缆绳。
    for(let x=0;x<480;x++){
      const h=round(263-(x<163?42*((163-x)/163)**1.2:x>408?30*((x-408)/72)**1.3:0));
      r(x,h,1,10,ground[4]);r(x,h,1,4,ground[1]);p(x,h,rim);
      if(x%18===0)r(x,h,1,8,ground[4]);
      r(x,h+10,1,max(0,270-h-10),foliage[0]);
    }
    for(let i=0;i<82;i++)r(rand(115),248+rand(21),rand(10)+1,1,pick(foliage.slice(1,3)));
    for(let [x,y,p] of [[10,255,0],[50,260,1],[71,268,0],[95,264,1],[123,268,0]])
      lotus(a,s,x,y,true,p);
    leaves(a,s,8,242,30,17,2);leaves(a,s,466,253,28,17,1);
    for(let i=0;i<19;i++){
      const x=452+rand(35),v=235+rand(16);
      line(x,270,x+rand(12)-6,v,pick(foliage.slice(1)),2);
      if(i%5===0)r(x,v-8,3,10,'#ae7584');
    }
  }
  register('bank',bank,'night',(d,t,f)=>({
    fire:!!d.fly,jog:!!d.jog,loops:t.jog?.sent?.filter(Boolean).length||0,
    lamp:!!f.bank_lamp,tea:!!f.bank_tea,moon:!!f.bank_moon
  }),pond,riverNight,pondFront,s=>{
    s.shore=make((a,s)=>{
      edgePond(a,s);streetlight(a,s);teaHouse(a,s);joggers(a,s);
    },s,421);
  });
})();
