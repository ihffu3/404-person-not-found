// 北栈末班船。船体和脚下的甲板固定，沿途景物、夜色和水迹由同一段航程驱动。
(()=>{
  'use strict';
  const W=window.QCWorld ||= {},scenery=W.scenery ||= {};
  const {sin,cos,round,abs,sqrt,floor,min,max,PI}=Math;
  const ink='#211e45',plum='#43335f',steel='#574c79',rust='#a34559',red='#eb6853';
  const trim='#e68c70',milk='#ffe6bb',cream='#fff0b7',glass='#674973',gold='#ffbc71';
  const layout={
    spawn:[198,221],walk:[18,154,461,249],
    blocks:[[18,154,59,172],[71,154,150,184],[154,154,246,178],
      [265,154,298,173],[302,154,406,179],[421,154,461,166],
      [18,231,72,249],[369,236,409,249],[410,229,461,249]],
    spots:{exit:[38,153],bench:[108,161],ticket:[194,136],bell:[285,100],pilot:[356,124],bow:[444,143]},
    approach:{exit:[40,189],bench:[118,200],ticket:[202,193],bell:[279,189],pilot:[354,192],bow:[440,179]}
  };
  const clamp=x=>min(1,max(0,x));
  const ease=(a,b,t)=>{
    const x=clamp((t-a)/(b-a));
    return x*x*(3-2*x);
  };
  function layer(w,h,draw,seed=711){
    const frame=W.paperCanvas(w,h);
    draw(W.ink(frame.getContext('2d'),seed));
    return frame;
  }
  function blend(c,picture,x,y,opacity){
    if(opacity<=0)return;
    c.save();c.globalAlpha*=min(1,opacity);
    c.drawImage(picture,round(x),round(y));c.restore();
  }
  function curve(a,x,y,u,v,sag,col=ink,w=1){
    let py=y;
    for(let i=x+1;i<=u;i++){
      const f=(i-x)/(u-x),ny=y+(v-y)*f+4*sag*f*(1-f);
      a.line(i-1,py,i,ny,col,w);py=ny;
    }
    return i=>y+(v-y)*(i-x)/(u-x)+4*sag*(i-x)*(u-i)/(u-x)**2;
  }
  function circle(a,x,y,rad,col,width=1){
    for(let j=0;j<rad*8;j++){
      const f=PI*j/(4*rad);
      a.r(x+rad*cos(f),y+rad*sin(f),width,width,col);
    }
  }
  function shine(a,x,y,n,c=cream){
    a.r(x-n,y,n*2+1,1,c);a.r(x,y-n,1,2*n+1,c);
  }
  function person(a,x,y,look,dir,t=0){
    W.actor(a.c,x,y,{look,dir,t,phase:'dusk'});
  }

  // 夜色和暮光采用相同的地平线。灯窗、路灯与星星单独铺一层。
  function sky(a,night){
    const {r,grad}=a;
    const colors=night?['#101739','#1e275b','#2f3d86','#5955a0','#895e9d','#d47d9b']:
      ['#334994','#6a69c0','#bd80cc','#f895b0','#ffbe87','#ffe5a1'];
    r(0,0,480,106,grad(0,106,...colors));
    const sea=night?['#91578c','#584886','#353e78','#28325e','#182345']:
      ['#ffae91','#c782b0','#856bb0','#575691','#35407a'];
    r(0,106,480,164,grad(106,74,...sea));
  }
  function clouds(a,night){
    const {r,oval,rand,pick}=a;
    const c=night?['#f9969f','#995f9e','#684790','#423c7e','#2e3270']:
      ['#ffdaa3','#ffafa3','#d881b1','#8464ad','#6057a3'];
    for(const [x,y,w,h] of [[28,28,86,23],[13,41,75,8],[243,56,48,7],[436,38,82,14],[497,22,61,22]]){
      const parts=[];
      for(let i=0;i<22;i++){
        const dx=rand(w*2)-w,g=round(h*(1-abs(dx)/w)*.75);
        parts.push([x+dx,y-round(g*.55),rand(18)+g+3,2+round(g*.7)]);
      }
      for(let j=0;j<(h>12?5:3);j++){
        for(const [u,v,b,d] of parts)oval(u,v-j,1+max(0,b-j),d,c[j]);
      }
      for(let i=0;i<24;i++)r(x+rand(w*2)-w,y+rand(6)-2,rand(23)+1,1,pick(c)+'75');
    }
    for(let i=0;i<72;i++)r(rand(560),32+rand(54),rand(27)+1,1,pick(c)+'9d');
  }
  function skyline(a,night){
    const {r,p,poly,line,oval,rand,pick}=a;
    const cols=night?['#ae6294','#88548d','#634583','#504386','#3d376f','#2a2c61','#211f50']:
      ['#f2929f','#c276a0','#a16794','#986099','#75558b','#584982','#432f67'];
    const rim=night?'#b990ad':'#ffb88a';
    for(let i=0;i<3;i++)for(let x=0;x<720;x++){
      const h=round(11+i*-2+sin(x*.02+i*2.1)*5+cos(x*.041+i*.6)*4+sin(x*.117+i));
      r(x,97-h,1,h+9,cols[i]);
    }
    // 逐渐远去的旧厂、水塔和沿岸楼群。
    for(let x=0;x<720;x+=rand(12)+8){
      const h=8+rand(18)+(x>140&&x<234||x>445&&x<523?rand(32):0),w=rand(16)+8,y=105-h;
      r(x,y,w,h,cols[4]);r(x,y,3,h,cols[3]);r(x,y,w,1,rim);
      if(h>17){
        r(x+3,y-3,5,3,cols[5]);r(x+4,y-7,1,5,cols[5]);p(x+4,y-7,'#f77c76');
      }
      for(let i=y+3;i<101;i+=4)for(let j=x+5;j<x+w-1;j+=4)
        r(j,i,2,2,pick([cols[5],cols[3],cols[4],night?cream:rim]));
    }
    for(let x of [48,273,531]){
      for(let i of [-1,1])line(x+i*4,70,x+i*8,105,cols[5],2);
      for(let i=0;i<3;i++){
        const y=75+i*9;
        r(x-6,y,14,1,cols[5]);line(x-5,y,x+6,y+9,cols[5]);
      }
      r(x-8,62,17,13,cols[5]);r(x-7,64,15,3,cols[3]);r(x-6,68,14,2,rim);
      poly(cols[6],x-10,63,x,57,x+11,63);p(x,56,'#ff6954');
    }
    for(let i=0;i<4;i++){
      const x=376+i*27;
      r(x,93,27,10,cols[5]);poly(cols[5],x,93,x+21,82,x+27,93);
      line(x,93,x+21,82,rim);
      for(let j=0;j<5;j++)r(x+3+j*5,95,3,4,j%2?cols[3]:rim);
    }
    for(let x of [295,424,629]){
      r(x,49,5,50,cols[6]);r(x,50,1,46,rim);r(x-1,48,7,2,cols[6]);
      for(let i=0;i<4;i++)r(x,54+i*6,5,2,cols[3]);
    }
    for(let x=2;x<720;x+=7)oval(x,102,7+rand(6),2+rand(5),cols[5]);
    r(0,103,720,3,cols[6]);r(0,105,720,1,rim);
    for(let i=0;i<170;i++){
      const x=rand(720),length=4+rand(24),col=pick(cols.slice(2));
      r(x,106,rand(8)+1,length,a.grad(106,length,col+'ba',col+'00'));
      if(i%3===0)r(x,103,2,1,night?cream:rim);
    }
  }
  function lights(a){
    const {r,p,rand,pick,glow}=a;
    for(let i=0;i<138;i++){
      const x=rand(720),y=rand(58);
      p(x,y,pick(['#ffefa0','#f5bfe9','#a8d4eb']));
      if(i%22===0)shine(a,x,y,1);
    }
    for(let x=8;x<719;x+=rand(10)+8){
      r(x,101,2,2,cream);glow(x,102,5,'#ff9c5379');
      for(let i=0;i<11;i++)r(x+rand(5)-2,106+i*2,rand(4)+1,1,i<4?'#ffcc8ad1':'#ffb08968');
    }
  }
  let land;
  function landscape(){
    if(land)return land;
    const pair=(w,h,fn)=>[false,true].map(n=>layer(w,h,a=>fn(a,n)));
    land={base:pair(480,270,sky),clouds:pair(548,90,clouds),far:pair(720,140,skyline),
      lights:layer(720,140,lights),wharf:layer(308,166,a=>quay(a,true)),arrival:layer(385,170,a=>quay(a,false))};
    return land;
  }

  function quay(a,old){
    const {r,p,line,path,poly,oval,panel,glow,label,rand,pick}=a;
    const stain=old?'#99506a':'#4d3e69',edge=old?'#feb477':'#af82a0';
    const board=old?306:382;
    // 旧站房在栈桥之后，出航时最后没入画外的是右端的白色木桩。
    const x=old?68:92;
    if(!old){
      for(let i=0;i<3;i++){
        const u=162+i*42;
        poly(plum,u,119,u,77,u+25,61,u+46,76,u+46,121);
        line(u,77,u+25,61,'#75678d');line(u+25,61,u+46,76,steel);
        r(u+2,77,42,3,'#806988');r(u+6,85,37,26,'#302c59');
        for(let j=0;j<4;j++){
          r(u+8+9*j,87,6,16,pick([gold,'#e99477','#6c5685']));
          r(u+8+9*j,93,6,2,ink);
        }
      }
      r(286,47,7,66,plum);r(287,43,6,6,cream);r(285,40,9,3,ink);glow(291,46,13,'#ffb76099');
    }
    r(x,78,62,43,ink);r(x+2,80,58,39,'#c28c76');
    r(x+5,84,52,24,plum);
    for(let i=0;i<5;i++){
      const u=x+7+i*10;
      r(u,86,8,20,i===1||i===4?'#6c5685':'#f7b569');r(u,90,8,1,ink);
      if(i===3){
        oval(u+4,96,2,2,plum);r(u+1,99,6,7,plum);
      }
    }
    for(let i=0;i<3;i++)r(x+3,110+i*3,56,1,stain);
    poly(ink,x-7,83,x+1,71,x+58,71,x+69,83);
    for(let i=0;i<12;i++)line(x-5+6*i,81,x+4+i*5,73,old?'#be5960':'#606a8d',3);
    r(x-5,80,72,3,ink);r(x-4,80,70,1,edge);
    panel(x+10,59,41,18,'#225886','#f5c17a','#382843');
    label(old?'北 栈':'客 运',x+30,68,11,cream);
    r(x+12,76,2,5,ink);r(x+46,76,2,5,ink);
    // 电杆、棚摊、白色木柱和悬下的轮胎。
    if(old){
      r(38,38,7,81,ink);r(39,40,2,75,'#91607b');r(26,46,32,3,ink);
      r(49,52,20,2,ink);r(64,53,3,6,ink);r(62,59,8,5,cream);glow(66,61,13,'#ffae56ad');
      for(let n=0;n<3;n++)curve(a,40,44+4*n,156,70+n*4,8,plum);
      line(133,75,166,41,ink,2);line(155,47,167,48,ink);
      line(155,49,159,59,ink);r(157,59,24,2,ink);r(174,60,9,3,cream);
      glow(178,63,12,'#ffb852ca');r(156,59,3,62,ink);
      r(12,96,43,26,ink);r(15,100,36,18,stain);
      for(let i=0;i<7;i++)r(11+i*7,88,7,12,i%2?'#ffc88b':'#c6545b');
    }
    for(let i=0;i<board;i+=18){
      r(i,116,18,10,plum);r(i,117,17,4,stain);r(i,117,17,1,edge);
      r(i,123,18,2,ink);
      if(i%36===0){
        r(i,99,7,39,ink);r(i+1,101,3,37,stain);
        r(i,98,7,8,milk);r(i+3,99,4,6,edge);
        curve(a,i+3,106,i+39,106,7,'#613e57');
        line(i+6,133,i+28,125,ink,2);
        oval(i+7,127,6,6,ink);oval(i+7,127,3,3,'#8b5771');
        for(let j=0;j<6;j++)r(i+rand(5),139+j*2,4+rand(5),1,stain+'ac');
      }
      if(i%90===0){
        r(i,85,2,31,plum);oval(i,84,3,4,ink);oval(i,84,2,3,cream);
        glow(i,84,11,'#ff984ab2');
      }
    }
    for(let j=0;j<32;j++){
      const u=rand(board);r(u,133+rand(7),rand(12)+2,1,pick([cream,plum,edge])+'99');
    }
  }

  function wake(a,t,progress,shade,sx){
    const {r,p,rand,pick}=a;
    const speed=sin(PI*progress),flow=progress*800;
    const lit=['#ffd2a1','#ff9a8b','#ea99bc','#aca1e3','#675893','#454783'];
    const dim=['#f1a193','#9d87bd','#879bec','#6165ac','#333b71','#17224d'];
    for(let i=0;i<310;i++){
      const j=rand(70),x=(rand(508)+2048-flow*(.08+j*.012))%508-10;
      const f=sin(t*(1.5+j*.011)+i*.36),y=106+j;
      const l=2+rand(13),col=pick(rand(100)<shade*100?dim:lit);
      if(f>-.4)r(x+4*f,y,l*(.5+.55*f),1,col+'d6');
    }
    for(let i=0;i<104;i++){
      const j=rand(57),v=sin(i+t*2.3),d=(rand(70)-35)*(.63+j*.013);
      const x=sx+d+v*4;
      if(v>-.55){
        const c=shade>.77?'#c598c9':abs(d)>20?'#ffd391':cream;
        r(x,106+j,6+8*v,1,c+'d2');
        if(v>.9&&i%7===0)shine(a,x,106+j,1);
      }
    }
    if(speed>0)for(let i=0;i<98;i++){
      const f=(i*.49+t*1.3)%1,x=(i*71-progress*1580+1800)%482;
      const y=144+rand(14)+i%3-speed*sin(PI*f)*9;
      if(speed>.1)r(x,y,1+speed*11*(1-f),1,f<.4?'#fff6cfdb':'#b6dff1b1');
    }
  }
  function along(a,t,p,shade){
    const {c,r,oval,line,path,glow}=a,L=landscape();
    function pair([day,night],x){
      c.drawImage(day,round(x),0);blend(c,night,x,0,shade);
    }
    const sx=round(121-65*p),sy=round(53+42*p);
    pair(L.base,0);pair(L.clouds,-44*p);
    // 太阳落到远岸后面。暮色最浓时能分辨出厂区的一排灯。
    c.save();c.globalAlpha*=1-.7*shade;
    glow(sx,sy,63,'#ffda8faa');glow(sx,sy,32,'#ffce7daa');oval(sx,sy,16,16,'#fff9bd');
    r(sx-22,sy+6,23,1,'#ffd48c');r(sx-6,sy+11,27,1,'#ffc689');c.restore();
    pair(L.far,-237*p);blend(c,L.lights,-237*p,0,shade);
    for(let i=0;i<4;i++){
      const x=round((t*5+i*13+844-p*168)%543)-34,y=35+round(sin(t*.51+i)*4)+i*2;
      const v=y+round(2*sin(t*4+i*.5));
      path(plum,x-4,v,x,y,x+4,v);
    }
    wake(a,t,p,shade,sx);
    // 从同一侧窗往后看，近岸木桩的位移大于远岸，栈桥同时退向地平线。
    if(p<.54){
      const f=ease(0,.5,p),w=round(308-140*f),h=round(166-72*f);
      c.drawImage(L.wharf,-65-round(f*185),round(f*42),w,h);
    }
    if(p>.5){
      const f=ease(.5,1,p),w=round(215+170*f),h=round(92+78*f);
      c.drawImage(L.arrival,480-round(f*476),round((1-f)*42),w,h);
    }
  }

  function lifeRing(a,x,y,size){
    const {r,p,line,oval}=a;
    // 橙漆救生圈，四道反光带不穿过圆心。
    for(let i=-size;i<=size;i++)for(let j=-size;j<=size;j++){
      const d=sqrt(i*i+j*j);
      if(d<size*.48||d>size+.5)continue;
      let color=abs(i)<size*.23||abs(j)<size*.23?milk:j>1?'#c33b42':'#ff714b';
      if(d<size*.55||d>size-.5)color=ink;
      p(x+i,y+j,color);
    }
    line(x-size+3,y-4,x-4,y-size+3,cream);
    for(const k of [-1,1]){
      r(x+k*size-1,y-2,2,5,plum);r(x-2,y+k*size-1,5,2,plum);
      p(x+k*size,y,gold);p(x,y+k*size,gold);
    }
  }
  function bollard(a,x,y){
    const {r,p,line,oval}=a;
    oval(x,y,11,3,ink);oval(x,y-1,10,2,'#68445f');
    r(x-6,y-12,13,11,ink);r(x-4,y-11,7,9,steel);r(x-3,y-11,2,9,'#b38285');
    oval(x,y-13,9,4,ink);oval(x,y-14,8,3,'#695576');r(x-5,y-16,10,1,cream);
    for(let u of [x-5,x+4])p(u,y-13,gold);
    for(let j=0;j<3;j++){
      const v=y-10+3*j;
      line(x-7,v,x+6,v+2,ink,2);line(x-7,v,x+6,v+2,'#d58a5e');
      r(x-5+j,v,5,1,'#ffcf84');
    }
  }
  function deck(a){
    const {r,p,line,path,poly,oval,grad,rand,pick}=a;
    // 甲板向船头收一点，船边露出铆钉和油漆下的木纹。
    const top=x=>round(168-x*.034);
    poly(grad(150,120,'#f8ad72','#bd6961','#855068','#53395a'),0,168,480,151,480,270,0,270);
    for(let i=-9;i<=9;i++){
      const x=230+i*32,u=249+i*55;
      const c=pick(['#fecf801c','#5f254a2d','#db935924','#30183c1e']);
      poly(c,x,top(x),x+32,top(x+32),u+55,270,u,270);
      line(x,top(x),u,270,'#653252');line(x+1,top(x),u+1,270,'#ffb4739e');
      for(let j=0;j<4;j++){
        const f=(j+.4+(i%3)*.25)/4,v=round(top(x)+(270-top(x))*f),k=round(x+(u-x)*f);
        r(k,v,round(32+23*f),1,'#6e3a56');r(k+2,v+1,2,1,'#e18868');
        r(k+3,v-2,2,1,plum);r(k+24+round(f*23),v+2,2,1,plum);
      }
    }
    for(let i=0;i<320;i++){
      const x=rand(480),y=165+rand(101),z=rand(8)+1;
      line(x,y,x+(x-190)*z*.003,y+z,pick(['#6b375139','#fec88038','#fcac702e']));
    }
    // 靠边的黄线、船头的引导箭头与检票台前磨白的排队线。
    line(0,223,480,203,'#ffda806e',2);line(0,227,480,207,'#652a4e7c');
    for(let i=0;i<11;i++){
      const x=11+i*46;
      line(x,229-x*.044,x+19,228-x*.044,'#ffe8a680',2);
    }
    for(let x of [172,230])for(let y of [177,189,201])r(x,y,2,7,'#ffda8882');
    poly('#ffe19487',397,196,418,195,418,190,432,196,419,204,419,199,398,200);
    // 舷边上亮下暗，护栏和灯柱的投影伸到脚边。
    for(let i=0;i<19;i++){
      const x=i*28+3;
      line(x,top(x),x+29,top(x)+23,'#3220476f',3);
    }
    poly('#33204981',72,180,147,179,176,199,101,198);
    poly('#33204981',158,172,246,168,276,195,194,195);
    poly('#3320497c',300,166,403,167,477,198,363,197);
    poly('#261e496b',266,172,287,169,341,214,328,217);
    for(let x of [44,287,383]){
      const y=round(242-x*.04);
      oval(x,y,19,6,'#ea926a');oval(x,y,18,5,plum);oval(x,y,15,4,'#7d5369');
      for(let j=-2;j<=2;j++)r(x-9+abs(j)*2,y+j*2,18-abs(j)*4,1,plum);
    }
    // 舷墙上保留船尾检票通道。
    for(let x=0;x<480;x++){
      if(x>13&&x<60)continue;
      const v=top(x);
      r(x,v-13,1,17,ink);r(x,v-12,1,13,trim);r(x,v-11,1,5,milk);
      r(x,v-8,1,6,red);p(x,v-1,rust);p(x,v+2,cream);
      r(x,v-32,1,4,ink);p(x,v-32,cream);p(x,v-31,trim);
      r(x,v-22,1,2,ink);p(x,v-22,milk);
      if(x%22===0||x===13||x===60){
        r(x-1,v-32,4,35,ink);r(x,v-30,2,32,'#ae7283');r(x,v-30,1,32,cream);
        r(x-2,v-34,6,3,ink);r(x-1,v-34,4,1,gold);
      }
    }
    // 船头曲面、导缆孔和舷灯。
    poly(ink,402,149,443,143,480,126,480,163,406,164);
    poly(milk,403,150,442,145,480,129,480,158,405,161);
    poly(red,404,153,444,150,480,136,480,149,445,155,404,158);
    line(408,120,452,113,ink,3);line(452,113,480,100,ink,3);
    line(408,120,452,113,cream);line(452,113,480,100,cream);
    for(let x of [413,432,452,470]){
      const v=x<=452?round(120-(x-408)*.16):round(113-(x-452)*.46);
      r(x,v,4,32,ink);r(x+1,v,2,30,trim);r(x+1,v,1,29,cream);
    }
    oval(463,144,7,4,ink);oval(463,144,4,2,steel);
    lifeRing(a,429,136,13);bollard(a,456,161);
    path(gold,456,155,467,156,479,146);
    for(let x of [11,61]){
      r(x-3,134,8,38,ink);r(x-2,135,5,35,red);r(x-2,135,1,35,cream);
      r(x-3,134,8,5,ink);r(x-2,134,6,3,milk);
    }
  }

  function gangway(a,open){
    const {r,p,poly,line,panel,oval}=a;
    if(open){
      poly(ink,14,126,48,126,60,168,13,168);
      poly('#84536b',16,127,47,127,57,168,15,168);
      for(let i=0;i<11;i++){
        const y=127+round(i*2.7+i*i*.12);
        r(15,y,31+i,1,milk);r(15,y+1,31+i,1,plum);
      }
      for(const [x,u] of [[15,12],[47,61]]){
        r(x,110,3,22,ink);line(x,110,u,137,ink,3);line(x,110,u,137,cream);
      }
    }else{
      r(15,163,44,5,ink);r(15,163,44,2,cream);
      curve(a,13,142,60,142,7,ink,2);curve(a,13,141,60,141,7,gold);
      curve(a,13,151,60,151,6,ink,2);curve(a,13,151,60,151,6,trim);
      panel(25,141,23,14,rust,gold,'#551c3f');r(27,143,19,10,red);
      r(30,147,13,2,cream);
    }
    r(11,168,54,4,ink);r(11,168,54,2,cream);
    for(let x=14;x<63;x+=8)line(x,168,x+3,171,plum,2);
  }

  // 船尾木座。坐下时小孩的小腿悬着，旅客一直拿着装点心的油纸包。
  function seats(a,people){
    const {r,p,poly,line,panel,oval}=a;
    for(let u of [74,138]){
      r(u,144,6,40,ink);r(u+1,145,3,37,steel);r(u+1,145,1,37,milk);
      line(u+2,173,u-2,184,ink,2);r(u-5,183,12,2,ink);
    }
    for(let j=0;j<4;j++){
      const v=143+5*j;
      panel(70,v,78,6,'#bc6156','#ffbf75','#782f4a');
      for(let x of [75,140]){p(x,v+2,plum);p(x,v+3,gold);}
    }
    poly(ink,70,163,147,163,151,169,151,174,68,174,68,169);
    poly('#de8656',71,164,146,164,150,171,69,171);
    for(let v of [165,168,171])r(70,v,79,1,v===171?rust:gold);
    r(70,146,3,24,ink);r(144,146,3,24,ink);
    if(people){
      person(a,91,174,'aunt','down');
      // 把脚朝前放，遮住站姿的小腿。
      r(85,165,13,8,ink);r(86,166,11,5,'#5d5386');
      for(let x of [85,93]){
        r(x,168,5,11,ink);r(x+1,168,3,8,'#64547f');r(x,177,6,3,ink);r(x+1,177,4,1,milk);
      }
      r(88,161,13,8,ink);r(89,162,11,6,gold);r(89,165,11,1,rust);
      line(94,162,96,167,cream);r(87,163,4,3,'#ffc198');r(98,162,4,3,'#ffc198');
      line(85,160,88,164,ink,2);line(86,160,89,163,'#fd8f8a',2);
      person(a,119,172,'kid','down');
      r(112,161,13,6,'#98506c');r(112,162,12,3,red);r(114,165,10,3,steel);
      r(112,147,13,3,'#ffbf61');r(114,145,9,2,milk);r(111,149,16,2,'#a64a46');
    }
    panel(132,153,12,16,'#477a7c','#c7dcad','#24415c');r(135,150,6,4,ink);r(136,151,4,2,plum);
    r(133,157,9,2,milk);r(138,160,1,8,gold);
  }

  function inspection(a,people){
    const {r,p,poly,line,oval,glow,panel,label,pick}=a;
    // 北栈全景里能辨认的红烟囱、白色围带和伸出来的窄檐。
    r(159,35,27,66,ink);r(162,38,21,58,rust);r(165,39,15,50,red);r(164,38,3,50,'#ff955e');
    r(162,52,21,10,milk);r(177,52,6,10,trim);
    for(const y of [37,69,76]){
      r(158,y,29,5,ink);r(161,y,23,1,trim);
    }
    oval(172,35,16,4,ink);oval(172,34,14,2,'#665173');oval(172,34,11,1,ink);
    r(160,42,2,35,glass);r(150,45,2,33,ink);
    for(let y=47;y<80;y+=6)r(150,y,10,2,ink);
    r(151,79,97,96,ink);r(153,80,91,92,trim);
    r(154,92,86,75,milk);r(154,92,85,7,'#c98473');
    for(let x of [156,177,201,220,237]){
      r(x,97,1,70,trim);
      for(let i=0;i<6;i++){p(x+2,99+i*12,rust);p(x+2,100+i*12,cream);}
    }
    r(153,154,92,12,rust);r(153,154,92,7,red);r(154,154,91,1,gold);
    r(153,167,92,4,'#965064');r(153,168,86,1,gold);
    panel(157,102,19,47,plum,rust,'#6d425d');
    panel(225,102,14,46,plum,rust,'#6d425d');
    for(let x of [158,225]){
      const w=x===158?14:10;
      r(x+2,105,w,39,'#845779');r(x+2,105,w,24,'#e08b71');
      r(x+2,108,w,6,'#ffb26d');r(x+2,117,w,2,plum);
      for(let y of [123,132,141])r(x+2,y,w,1,'#ad6c68');
    }
    // 拉开的小门，检票钳和在窗口还没撕下来的联票。
    panel(178,99,46,75,'#4f3549','#e99567','#7e485d');
    r(181,102,40,62,a.grad(102,62,'#493252','#49385b','#bd725c'));
    r(181,106,40,3,'#b77560');r(186,104,28,2,cream);glow(201,106,17,'#ff9c4e8c');
    r(183,111,12,20,'#ffcc81');r(185,113,7,3,red);
    for(let i=0;i<4;i++)r(185,118+i*3,6+i%3,1,plum);
    r(213,112,6,34,ink);r(214,112,2,34,'#816477');
    if(people){
      person(a,206,144,'worker','down');
      r(199,115,14,5,ink);r(200,115,12,3,milk);r(197,119,13,2,ink);p(206,117,gold);
      r(199,136,5,3,'#ffca90');
    }
    panel(179,139,46,29,'#863b47','#e09861','#55223c');
    for(let i=0;i<8;i++)r(183+i*5,143,3,22,i%2?'#d36650':'#993b43');
    panel(176,136,51,6,'#8c5659','#ffbf74','#52304a');
    r(184,132,13,4,red);r(184,134,13,2,cream);r(186,132,3,3,milk);
    line(209,136,214,132,ink,2);line(214,136,209,132,steel,2);p(212,134,cream);
    r(177,168,49,4,steel);r(177,168,49,1,cream);r(175,172,54,4,ink);r(175,172,54,1,trim);
    // 红边篷布和蓝底搪瓷牌。
    poly(ink,146,94,153,78,243,78,253,94,253,99,146,99);
    for(let i=0;i<13;i++){
      const x=155+i*6.6,u=148+i*7.9;
      poly(i%2?red:milk,x,80,x+7,80,u+8,94,u,94);
      r(u,94,8,3,i%2?rust:'#e6ac78');
    }
    r(149,94,102,1,gold);
    panel(180,76,45,19,'#234e7e',gold,'#14274d');
    label('检 票',202,86,12,cream);
    r(177,97,51,2,ink);r(183,98,38,2,milk);
    lifeRing(a,165,136,13);
  }

  function wheelhouse(a,people){
    const {r,p,poly,line,path,oval,panel,label,glow}=a;
    // 斜窗驾驶台与右舷信号灯。
    poly(ink,299,63,390,63,409,117,409,171,296,171,296,90);
    poly(trim,301,66,389,66,406,117,406,165,299,165,299,92);
    poly(milk,304,70,383,70,400,117,400,161,301,161,301,95);
    poly(ink,305,80,385,80,399,117,399,131,304,131);
    poly('#563f69',308,83,383,83,396,118,396,127,307,127);
    poly('#996481',308,83,383,83,389,101,308,101);
    r(307,84,77,3,'#ef976e');r(308,88,71,3,'#7b4769');
    r(308,104,84,1,'#de9477');r(307,121,88,6,ink);
    // 仪表架上的电台、海图、两台指针表。
    panel(311,104,20,18,'#214065','#8da0ba','#192544');
    r(313,107,15,7,'#428482');r(318,110,6,1,'#ccffbc');r(319,109,1,4,'#ccffbc');
    r(314,116,9,2,steel);p(325,117,'#5af6c7');
    r(313,92,11,8,milk);line(314,98,320,94,'#ae5864');r(316,93,6,1,'#7298b4');
    if(people){
      person(a,357,127,'coat','down');
      r(350,98,14,5,ink);r(351,97,12,4,cream);r(352,96,10,2,milk);
      r(350,101,14,3,ink);r(355,99,4,2,gold);
      r(352,112,10,8,milk);line(353,112,357,115,'#244667');line(361,112,357,115,'#244667');
    }
    for(let x of [381,390]){
      oval(x,119,5,5,ink);oval(x,119,4,4,'#ffda95');
      line(x,119,x-2,117,'#b73542');p(x,119,ink);
    }
    for(let x of [332,372]){
      r(x,80,5,52,ink);r(x+2,80,2,51,trim);r(x+2,80,1,51,cream);
    }
    line(308,96,319,85,'#fff6c343',3);line(343,99,355,85,'#fff6c334',2);
    line(376,104,386,94,'#fff6cc62',2);line(378,107,387,98,'#fff6cc6d');
    poly(ink,295,64,299,60,391,60,400,64,400,73,295,73);
    r(297,64,101,6,milk);r(297,65,101,4,red);r(302,61,89,2,cream);
    r(302,73,90,4,'#b26061');r(302,74,87,1,plum);
    for(let i=0;i<7;i++){r(304+i*12,49,2,13,ink);r(304+i*12,49,1,11,milk);}
    r(303,48,76,3,ink);r(304,48,74,1,cream);
    panel(328,43,35,16,'#29547b','#f6ce8a',steel);
    label('栖 川',346,51,10,milk);
    for(let x of [301,389]){
      r(x-2,52,6,10,ink);oval(x,52,4,4,ink);oval(x,52,3,3,x===301?'#ff684d':'#54ead2');
      p(x,51,milk);
    }
    panel(297,131,111,9,'#d97660','#ffecb4',rust);
    r(298,141,109,17,milk);r(298,151,110,12,rust);r(298,151,110,7,red);
    r(298,151,110,1,gold);r(298,163,110,2,trim);
    for(let x of [301,337,369,404]){
      r(x,141,1,23,'#be766c');p(x+1,143,rust);p(x+1,161,ink);
    }
    panel(313,141,20,9,'#83435a','#ffc581',plum);
    for(let j=0;j<4;j++)r(316+4*j,143,2,5,'#592f4a');
    panel(342,141,24,16,'#49325a',trim,plum);
    for(let j=0;j<5;j++){r(345,144+2*j,18,1,j%2?'#6e5370':ink);}
    lifeRing(a,388,152,14);
    panel(296,165,115,10,'#7f4d67','#d5886b','#49324b');
    for(let i=0;i<10;i++)r(302+i*11,168,2,2,'#d59576');
  }

  function rigging(a){
    const {r,p,line,poly,panel,oval}=a;
    // 信号旗升在驾驶台稍后。船钟的横臂从桅杆左侧探出去。
    r(264,18,8,147,ink);r(266,20,4,143,steel);r(266,20,1,142,milk);
    r(265,37,6,9,red);r(265,39,6,3,milk);r(266,24,1,10,gold);
    for(let [y,w] of [[33,27],[42,15],[72,8],[137,5],[158,8]]){
      r(268-w,y,2*w,4,ink);r(268-w,y,2*w,1,cream);
    }
    r(266,10,3,10,ink);oval(267,11,3,3,red);p(267,10,milk);
    line(211,76,244,35,plum,2);line(293,36,342,61,plum,2);
    line(283,36,398,61,plum);line(164,74,251,36,plum);
    curve(a,244,35,301,64,10,ink);
    r(265,76,32,6,ink);r(267,77,27,2,gold);
    line(270,95,283,80,ink,3);line(271,95,284,80,trim);
    panel(254,158,32,15,'#895063','#ecac76',plum);
    r(267,151,7,10,ink);r(250,171,39,4,ink);r(252,171,35,1,trim);
    for(let i=0;i<4;i++)r(257+i*7,161,3,7,plum);
    // 红白条航标旗，喇叭口朝向靠岸的人。
    poly(ink,245,53,259,59,264,59,264,65,258,65,245,71);
    poly('#d4b090',246,55,259,60,263,60,263,64,258,64,246,69);
    oval(245,62,4,9,ink);oval(245,62,3,7,steel);oval(245,62,2,4,ink);p(245,62,cream);
  }
  function signal(a,t,p){
    const {r,line,oval,poly,path}=a;
    const speed=sin(PI*p);
    for(let i=0;i<35;i++){
      const f=i/35,y=round(15+f*(2+2.1*sin(t*3-f*8)+2*speed*cos(t*2-f*7)));
      r(264-i,y,1,14,ink);r(264-i,y+1,1,12,i%15===0?rust:'#f04540');r(264-i,y+1,1,2,'#ff8353');
    }
    // 铜钟摆角由船的速度和开航、抵达时的两次余振决定。
    const kick=sin(PI*clamp(p*8))+sin(PI*clamp((1-p)*8));
    const d=round(sin(t*3.6)*(.7+speed*1.2+4*kick)),x=285+d,v=100;
    line(284,80,x,99,ink,3);line(285,80,x,99,gold);
    oval(x+2*d,112,3,4,ink);oval(x+2*d,112,2,3,gold);
    path('#fbe0a2',x+2*d,115,x+3*d,124,x+3*d,132,x+3*d-3,135,x+3*d-4,130,x+3*d-1,126);
    oval(x,v-1,9,11,ink);oval(x,v-1,7,9,'#c78243');
    poly(ink,x-9,v,x+9,v,x+d+14,112,x+d-14,112);
    poly('#b56641',x-7,98,x+7,98,x+d+11,109,x+d-10,109);
    poly('#ffa849',x-6,96,x+4,96,x+d+6,109,x+d-9,109);
    line(x-5,97,x+d-7,106,cream,2);r(x-4,93,7,3,'#ffb14b');
    r(x-4,93,5,1,cream);r(x+d-12,108,24,3,gold);r(x+d-11,109,22,1,cream);
  }
  function helm(a,t,p,people){
    const {line,oval,r,p:point}=a;
    const y=124,x=356,turn=sin(t*1.2)*.16+sin(p*PI*3)*.6;
    for(let j=0;j<8;j++){
      const v=turn+j*PI/4,u=x+13*cos(v),w=y+13*sin(v);
      line(x,y,u,w,ink,2);line(x,y,u,w,'#b7734b');
      oval(u,w,1,1,gold);
    }
    circle(a,x,y,10,ink,2);circle(a,x,y,9,'#d58449');circle(a,x,y,8,'#734251');
    oval(x,y,4,4,ink);oval(x,y,3,3,'#dc8e4b');point(x,y,cream);
    if(people)for(let n of [-1,1]){
      const f=turn*.6-n*.24;
      oval(x+n*9*cos(f),y+n*9*sin(f),2,2,'#fec397');
    }
  }
  function child(a,t){
    const {r,line,oval,p}=a;
    const swing=sin(t*3.1);
    for(let n of [-1,1]){
      const x=118+n*3,y=round(177+n*2*swing);
      line(x-2,166,x-2,y,ink,5);line(x-1,167,x-1,y,'#77649b',3);
      r(x-2,y+1,5,2,cream);r(x-3,y+3,7,2,ink);r(x-2,y+3,5,1,red);
    }
    const x=round(129+2*sin(t*3.7));
    line(124,158,129,154,ink,3);line(124,158,129,154,red,2);
    line(129,154,x,148,ink,3);line(129,154,x,148,'#ffc980',2);
    oval(x,148,2,2,'#ffd18c');p(x,146,milk);
  }
  function cabinLights(a){
    const {r,p,glow,poly,oval}=a;
    for(const [x,y,rad,color] of [[166,100,24,'#ffb26389'],[203,99,35,'#ffb55581'],[355,93,44,'#ffc26d41'],
      [301,52,14,'#ff614d87'],[389,52,14,'#60fff381'],[267,11,9,'#ffa27ab1']])glow(x,y,rad,color);
    for(let x of [10,60,305,388,451]){
      const y=x<80?134:x===451?113:52;
      r(x-1,y,4,3,cream);glow(x,y,11,x===388?'#66fff49d':'#ffb251ab');
    }
    r(184,98,37,2,'#ffffb3');r(342,74,34,2,'#ffffca');
    for(let x of [202,356]){
      poly('#ffb65325',x-14,100,x+17,100,x+39,197,x-45,197);
      oval(x-2,198,43,9,'#ffb25426');
      glow(x,189,57,'#ffb1584d');
    }
    for(let i=0;i<5;i++)p(316+i*2,116,i%2?gold:'#83f6df');
  }
  function foreground(a){
    const {r,p,poly,line,panel,oval,rand}=a;
    // 靠镜头的一侧留出一道船舷和浅色系缆绳。
    poly(ink,0,248,442,249,480,228,480,270,0,270);
    r(0,249,445,8,milk);r(0,254,445,14,rust);r(0,254,445,7,red);
    r(0,254,445,1,gold);r(0,265,445,1,ink);
    poly(milk,437,249,480,228,480,238,444,258);
    poly(red,445,254,480,235,480,251,445,267);
    line(446,261,480,243,rust,4);line(443,249,480,229,gold);
    for(let x=13;x<442;x+=29){r(x,251,2,2,steel);p(x,251,cream);r(x,260,2,2,plum);}
    for(let [x,v] of [[9,244],[428,248],[457,237]])bollard(a,x,v);
    for(let j=0;j<4;j++){
      const c=j%2?'#e9b36f':plum;
      curve(a,11,238+j,103,254+j,9,c,2);
      curve(a,376,254+j,426,242+j,6,c,2);
      curve(a,427,241+j,458,232+j,6,c,2);
      curve(a,458,231+j,480,211+j,5,c,2);
    }
    panel(23,229,50,34,'#3c727d','#a3ddbd','#27425c');
    panel(21,224,54,11,'#417e80','#b6e5be','#254565');
    r(27,242,42,7,'#284b63');r(31,243,34,4,'#418388');
    for(let x of [32,57]){r(x,224,5,39,plum);r(x+1,225,2,34,'#96716d');r(x,233,5,5,gold);}
    // 一卷回收好的粗麻绳。
    for(let j=0;j<5;j++){
      const x=390,y=252-j*2;
      oval(x,y,20,6,ink);oval(x,y-1,18,5,'#ad6b51');oval(x,y-2,16,4,'#f7ba6f');
      oval(x,y-2,10,3,'#6b4251');r(x-13,y,5,1,milk);
    }
    for(let i=0;i<6;i++){
      const x=374+i*6;
      line(x,248,x+2,256,'#643349',2);line(x+1,248,x+3,256,trim);
    }
    r(0,265,480,5,'#28152e7b');
  }

  let fixed;
  function cabin(people){
    if(fixed?.people===people)return fixed;
    fixed={
      people,
      back:layer(480,270,a=>{
        deck(a);rigging(a);inspection(a,people);wheelhouse(a,people);seats(a,people);
      }),
      lamps:layer(480,270,cabinLights),front:layer(480,270,foreground)
    };
    return fixed;
  }
  scenery.ferry={layout,paint(c,e={}){
    const people=e.people!==false,part=cabin(people),a=W.ink(c,231);
    const t=e.still?2.4:e.t||0,p=clamp(e.crossing??(e.flags?.sailed?1:0));
    const shade=ease(.13,.97,p);
    c.save();c.imageSmoothingEnabled=false;
    if(e.layer==='front'){
      c.drawImage(part.front,0,0);
      if(shade){
        c.save();c.globalAlpha*=shade;
        a.r(0,249,480,21,'#07134452');c.restore();
      }
    }else{
      along(a,t,p,shade);
      for(let i=0;i<7;i++){
        const f=(t*.36+i/7)%1,x=173-f*(28+28*sin(p*PI));
        const y=31-f*36+sin(i+t);
        a.oval(x,y,round(2+7*f),round(2+4*f),f<.25?'#553f7280':f<.65?'#62558161':'#87689149');
      }
      c.drawImage(part.back,0,0);
      gangway(a,p<.015||p>.986);signal(a,t,p);
      if(people)child(a,t);
      helm(a,t,p,people);
      if(shade){
        c.save();c.globalAlpha*=shade;
        a.r(0,0,480,270,'#07134452');c.drawImage(part.lamps,0,0);c.restore();
      }
    }
    c.restore();
  }};

  // 两个尾声沿用十五年后北栈的机位。画笔只负责画面，按键、字幕和时间由外层管理。
  function quietPier(c,phase,t){
    const env={year:2023,level:0,boat:0,phase,people:false,t};
    W.pierPaint(c,{...env,layer:'back'});W.pierPaint(c,{...env,layer:'front'});
  }

  function listener(a,t){
    const {r,p,poly,line,path,oval,panel,glow}=a;
    // 坐在长椅前沿，左手扶着耳机，右手找到随身听的播放键。
    const listen=ease(1.4,3,t)-ease(10.15,11.7,t);
    const press=ease(2.55,3.35,t)-ease(3.5,4.05,t);
    const bowed=round(2*listen+ease(4.8,5.4,t)-ease(5.6,6.25,t));
    const x=187+round(ease(9.8,11,t)),y=162+bowed;
    const collar='#dd8954',coat='#965054',skin='#ffc796',hair='#30223d';
    oval(188,207,18,3,'#231b4387');oval(190,191,22,3,'#4f284b86');
    // 旧船票压在前一天带来的布包下面，票角朝着江。
    panel(204,178,19,13,'#3f6c7a','#9abdb6','#29425d');
    path(ink,207,179,208,174,212,172,216,173,218,179);
    r(205,181,16,5,'#509491');r(211,184,5,3,milk);r(215,180,1,9,'#284661');
    poly('#762749',199,188,214,186,218,191,202,194);
    poly('#f33d41',199,187,214,185,218,190,202,193);
    line(202,188,210,187,cream);line(213,186,215,190,gold);
    // 两脚一前一后，听到尾声才把脚跟落下。
    for(let i of [-1,1]){
      const u=x+i*5,v=u+(i===1?3:-1),heel=i===1?round(2*listen):0;
      line(u-5,184,v-4,200-heel,ink,9);line(u-4,185,v-3,199-heel,'#3d4668',7);
      line(u-2,186,v-1,200-heel,'#636287',2);
      r(v-4,201-heel,10,6,ink);r(v-3,202-heel,8,3,'#8b5256');
      r(v-2,202-heel,4,1,'#dda06f');r(v-3,205-heel,9,1,milk);
    }
    poly(ink,x-8,170,x+8,170,x+13,191,x-13,191);
    poly(coat,x-7,172,x+7,172,x+10,189,x-11,189);
    poly(collar,x-7,171,x+7,171,x+9,185,x-9,185);
    poly('#236374',x-4,172,x+5,172,x+3,186,x-2,186);
    line(x-6,173,x-3,187,'#fcb454');line(x+6,173,x+4,185,'#d07747');
    r(x-8,180,3,1,cream);r(x+5,181,3,1,cream);
    r(x-3,168,7,7,'#d88263');r(x-5,171,11,2,'#eed1a0');
    // 头发和下颌。倾听时低头，眼睛闭合，结尾抬起一点。
    oval(x,y,10,11,ink);oval(x,y,9,10,hair);
    r(x-7,y-3,14,11,ink);r(x-5,y,12,7,skin);r(x-3,y+6,8,3,skin);
    r(x-4,y+7,2,1,'#e49976');r(x-7,y+1,2,4,'#e59870');
    poly('#55344e',x-9,y-3,x-6,y-8,x+3,y-9,x+7,y-4,x+2,y-5,x-2,y-1);
    r(x-6,y-7,6,1,'#955568');r(x-8,y-5,4,1,'#7d5064');
    path(hair,x-6,y+3,x-5,y-1,x+1,y-4,x-2,y+1,x+6,y-3,x+7,y+1);
    r(x-4,y-2,6,2,hair);r(x+2,y-3,4,3,hair);
    const blink=t>4.05&&t<8.8||t>11.9&&t<12.13;
    for(let u of [x-2,x+4]){
      if(blink)r(u-1,y+4,3,1,'#764559');else r(u,y+2,1,3,ink);
      p(u-1,y+5,'#d77b6b');
    }
    r(x,y+6,3,1,t>9.8?'#a35355':'#ce795e');
    if(t>9.8)p(x+3,y+5,'#a35355');
    // 头梁和两只包耳耳罩。
    path(ink,x-10,y+1,x-10,y-6,x-5,y-12,x+4,y-12,x+10,y-6,x+10,y+1);
    path('#cfada0',x-9,y,x-9,y-6,x-4,y-11,x+4,y-11,x+9,y-6,x+9,y);
    path(cream,x-8,y-7,x-4,y-11,x+1,y-11);
    for(let k of [-1,1]){
      const u=x+k*9;
      oval(u,y+2,4,6,ink);oval(u,y+2,3,4,'#914258');r(u-1,y-1,3,6,red);
      r(u-1,y-1,2,3,gold);p(u,y-1,cream);
    }
    path(ink,x-9,y+7,x-11,175,x-7,180,x-8,188,x-3,191,x+1,189);
    // 掌心的磁带机。按键弹起时，两个小轴停住。
    panel(x-3,181,16,12,'#3c7290','#bee1d4','#2d3559');
    r(x-1,183,11,6,ink);r(x,184,9,4,'#6a4b67');r(x-1,190,8,1,cream);
    const active=t>=3.32&&t<10.45;
    for(let u of [x+1,x+7]){
      oval(u,186,2,2,'#f2cca6');p(u,186,ink);
      p(u+(active?round(sin(4*t)):1),186+(active?round(cos(4*t)):0),plum);
    }
    r(x+9,180,3,2,active?'#eb5747':'#a76567');
    if(active){p(x+10,190,'#86ff9c');glow(x+10,190,4,'#82ff8d71');}
    function arm(sign,px,py,ex,ey){
      const sx=x+sign*8;
      for(const [d,w,col] of [[-3,7,ink],[-2,5,coat],[-1,3,collar]]){
        line(sx+d,174+d,ex+d,ey+d,col,w);line(ex+d,ey+d,px+d,py+d,col,w);
      }
      oval(px,py,3,3,ink);oval(px,py,2,2,skin);p(px-1,py-1,milk);
    }
    const leftX=round(x-6-4*listen),leftY=round(186-18*listen);
    arm(-1,leftX,leftY,round(x-12-2*listen),round(183-5*listen));
    arm(1,round(x+13-3*press),round(186-6*press),x+13,181);
  }

  let empty,oldShip;
  function reflectedShip(){
    if(oldShip)return oldShip;
    // 从旧景的船体内取样。逐行截掉天空、河面、烟与岸上的栏杆，保留同一艘船的轮廓。
    const old=W.paperCanvas(),c=old.getContext('2d');
    W.pierPaint(c,{year:2008,phase:'dusk',level:1,people:false,t:0,layer:'back'});
    const strip=W.paperCanvas(146,66),g=strip.getContext('2d');
    for(let row=0;row<66;row++){
      const z=50-row;
      let parts=[];
      if(z>=36){
        const n=max(0,z-39),b=round(142-n*n*.16);
        parts=[[round((z-36)*.83),b]];
      }else if(z>=33)parts=[[9,121],[121+round((35-z)*6),141]];
      else if(z>=18)parts=[[9,121]];
      else if(z>=4)parts=[[23,round(105+(z-4)*.32)]];
      else if(z>=-4)parts=[[44,55],[84,86]];
      else if(z>=-10)parts=[[74,86]];
      else if(z>=-12)parts=[[84,86]];
      for(const [l,h] of parts)g.drawImage(old,162+l,79+z,h-l,1,l,row,h-l,1);
    }
    oldShip=strip;return strip;
  }
  function onGlass(a,t){
    const alpha=ease(2.25,4.95,t)-ease(7.4,10.75,t);
    if(alpha<=0)return;
    const {c,r,p}=a,ship=reflectedShip(),x=round(106+12*t),y=106;
    c.save();
    // 水面把倒置的船影切成短带。最下方保持在停航牌和栏杆后面。
    for(let i=0;i<28;i++){
      const shift=round(sin(t*2.6+i*.88)*(1.2+.09*i)+cos(t*3.1+i)*1.25);
      const fade=i%7===5?.24:i%4===1?.62:.92;
      c.globalAlpha=alpha*fade;
      const row=round(i*2.2);
      c.drawImage(ship,0,row,146,2,x+shift,y+i,146,1);
      if(i%3===0){
        c.globalAlpha=alpha*.45;
        r(x+shift+((i*17)%94),y+i,16,1,i%2?milk:'#f1ab8f');
      }
    }
    c.globalAlpha=alpha*.6;
    for(let j=0;j<18;j++){
      const f=(t*.7+j*.37)%1;
      r(x-15+f*37,y+j%5,2+f*6,1,'#fff1ba');
    }
    c.restore();
  }
  W.lastPier=(c,e={})=>{
    const t=e.still?14:min(14,max(0,e.t||0)),phase=e.phase||'dusk';
    const privateCopy=e.ending==='xs';
    c.save();c.imageSmoothingEnabled=false;
    if(privateCopy){
      empty??=W.paperCanvas();
      const g=empty.getContext('2d');
      quietPier(g,phase,t);listener(W.ink(g,72),t);
      c.drawImage(empty,0,0);
      // 在按键弹回以前，留一段能看清手和小窗的近景。
      const close=ease(1.75,2.4,t)-ease(11.25,12.2,t);
      if(close>0){
        c.globalAlpha*=close;c.drawImage(empty,69,94,240,135,0,0,480,270);
      }
    }else{
      quietPier(c,phase,t);
      onGlass(W.ink(c,36),t);
    }
    c.restore();
  };
})();
