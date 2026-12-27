// 首页折页。沿用浏览器筛过的原推荐，不另存顺序或阅读标记。
(() => {
  'use strict';
  const picks={
    forum:['rodPost','raceMeet','ndlList'],
    pic:['labSheet','finBox','bthBox'],
    home:['hut3-4','cabbage-7','hutplane-3'],
    press:['ponyRule','bkfMarket','ndlMarket'],
    dv:['mthScene','oacProject','vcrWatch'],
    radio:['jukPlay','nctEdit','clkRun'],
    room:['pktPlay','movCase','mlkRound']
  };
  const doors=[
    ['hut3-4','三号机','三号机桌上的值日表'],
    ['cabbage-7','小鱼缸','白菜帮的海盐汽水鱼缸'],
    ['hutplane-3','纸飞机','纸飞机在窗边看的机翼']
  ];
  const escape=Q.esc;
  function card([id,label,desc]){
    const name=String(label);
    const divided=name.match(/^(.+?)(\s*[·／，]\s*)(.+)$/);
    const caption=divided?'<small>'+escape(divided[1])+'<i>'+escape(divided[2])+'</i></small><b>'+escape(divided[3])+'</b>':'<b>'+escape(name)+'</b>';
    return '<button type="button" class="sf-card" data-go="'+escape(id)+'" aria-label="'+escape(name)+'" title="'+escape(desc||name)+'">'+
      '<canvas data-sf-art="'+escape(id)+'" width="68" height="36" aria-hidden="true"></canvas>'+
      '<span>'+caption+'</span></button>'
  }
  Q.shopfront=(r,later)=>{
    if(r.id!==r.site||!Object.hasOwn(picks,r.site))return '';
    const pairs=new Map(later.map(pair=>[pair[0],pair]));
    if(r.site==='home'){
      for(const pair of doors){
        const doc=Q.records[pair[0]];
        if(doc&&pageAllowed(doc)&&pageAllowed(Q.pages[doc.page])&&!pairs.has(doc.id))pairs.set(doc.id,pair)
      }
    }
    const selected=picks[r.site].map(id=>pairs.get(id)).filter(Boolean);
    if(!pairs.size)return '';
    const featured=selected.map(card).join('');
    selected.forEach(([id])=>pairs.delete(id));
    const rest=[...pairs.values()].map(([id,label])=>a(id,label)).join('');
    return '<aside class="added-links sf" aria-label="街坊推荐">'+
      (featured?'<div class="sf-stall"><strong>街坊推荐</strong><div class="sf-posters sf-count'+selected.length+'">'+featured+'</div></div>':'<span>街坊推荐</span>')+
      (rest?'<div class="sf-list choices">'+rest+'</div>':'')+'</aside>'
  };
  // 每块小招牌都是 68 × 36 的静帧。只画索引里的物件，解法留在原楼。
  const ink='#241d43',shadow='#393163',purple='#674a91',iris='#8c83cf',lilac='#b6b0f8',
    berry='#963e68',wine='#813342',red='#dc4249',salmon='#fc7963',rose='#ffb5be',
    cream='#fff3c8',white='#fffaf0',lemon='#ffda6e',orange='#ee923b',honey='#f6b764',
    brown='#693b3b',wood='#ae6247',tan='#e6a771',sage='#76a967',leaf='#c0df75',
    pine='#1b515b',teal='#147b81',sea='#49bcb0',mint='#9eedd2',aqua='#a9ecff',
    sky='#63bdef',blue='#326fbc',navy='#244578';
  function rect(g,x,y,w,h,c,b=ink){
    g.box(x,y,w,h,b);g.box(x+1,y+1,w-2,h-2,c)
  }
  function ring(g,x,y,w,h,c,b=ink){
    g.dot(x,y,w,h,b);g.dot(x,y,Math.max(1,w-1),Math.max(1,h-1),c)
  }
  function line(g,p,c=ink,k=1){
    for(let i=2;i<p.length;i+=2)g.line(p[i-2],p[i-1],p[i],p[i+1],c,k)
  }
  function shape(g,p,c,b=ink){
    g.poly(c,p);line(g,[...p,p[0],p[1]],b)
  }
  function bands(g,colors){
    colors.forEach((c,i)=>g.box(0,Math.floor(i*36/colors.length),68,Math.ceil(36/colors.length)+1,c))
  }
  function sparks(g,color=cream){
    for(let i=0;i<19;i++){
      const x=(i*23+7)%68,y=(i*7+2)%23;
      if(i%6===0)g.star(x,y,color,i%4===0?2:1);else g.pt(x,y,color)
    }
  }
  function buildings(g,y,c=shadow,light=lemon){
    for(let i=0;i<11;i++){
      const h=4+i*13%10,x=i*7-3;
      g.box(x,y-h,7,h,c);
      for(let j=0;j<h/4-1;j++)g.box(x+2,y-h+2+4*j,2,2,(i+j)%2?light:iris)
    }
  }
  function heart(g,x,y){
    shape(g,[x,y+3,x-4,y-1,x-3,y-3,x-1,y-3,x,y-2,x+1,y-3,x+3,y-3,x+4,y-1],red,wine);
    g.pt(x-2,y-2,white)
  }
  function bubble(g,x,y,r=2){
    g.dot(x,y,r,r,'#ccfbff9c');g.dot(x,y,r-1,r-1,'#2289b1');g.pt(x-1,y-1,white)
  }
  function lamp(g,x,y){
    g.box(x-3,y-7,7,3,ink);ring(g,x,y,6,6,red,wine);g.box(x-1,y-5,3,11,orange);
    g.box(x-5,y-1,10,3,lemon);g.box(x-3,y+5,7,2,ink);g.box(x,y+7,1,3,lemon)
  }
  function fish(g,x,y,c,tail,large=false){
    const w=large?13:8,h=large?8:5;
    shape(g,[x-w+1,y,x-w-7,y-h+1,x-w-5,y,x-w-7,y+h-1],tail,pine);
    shape(g,[x-5,y-h+1,x-2,y-h-3,x+3,y-h],tail,pine);
    ring(g,x,y,w,h,c,pine);g.box(x-4,y-h+2,5,1,cream);
    g.dot(x+w-4,y-1,2,2,white);g.box(x+w-4,y-1,2,2,ink);
    line(g,[x-2,y,x-5,y+2,x-2,y+3],tail);
    if(large){g.box(x+7,y+3,4,1,salmon);g.box(x+8,y-2,1,1,white)}
  }
  function screen(g,x,y,w,h){
    rect(g,x,y,w,h,cream);g.box(x+1,y+h-3,w-2,2,iris);
    rect(g,x+3,y+3,w-6,h-8,blue);g.box(x+w-7,y+h-4,3,1,teal)
  }
  const paints={
    rodPost(g){
      const {box,dot,star}=g;
      bands(g,[navy,blue,sky,aqua,teal,pine]);
      for(let i=0;i<26;i++)box(i*23%67,19+i*19%17,2+i%10,1,i%2?mint:sea);
      g.wire(0,1,44,2,5,white);line(g,[44,2,50,5,50,18],white);
      box(50,11,1,13,ink);ring(g,50,19,3,5,red);box(48,19,5,3,cream);
      for(let d of [-1,1])line(g,[50+d*5,24,50+d*12,23,50+d*6,22],mint);
      fish(g,23,18,lemon,orange,true);
      line(g,[11,27,8,24,5,23],cream,2);line(g,[25,30,32,26,36,26],white);
      for(let i=0;i<6;i++)dot(9+i*8,27+i*17%8,1,1,white);
      star(35,6,white,3);star(61,11,cream,2)
    },
    raceMeet(g){
      const {box}=g;
      bands(g,[aqua,mint,sage,wood,red,wood]);
      for(let j=0;j<3;j++)g.line(0,24+j*6,68,16+j*6,cream);
      for(let i=0;i<13;i++)box(i*5,8+i%3,4,3,[red,lemon,blue][i%3]);
      for(const [x,y,c,k] of [[7,7,orange,lemon],[27,5,sky,aqua]]){
        shape(g,[x,y,x+14,y,x+14,y+12,x+22,y+13,x+25,y+16,x+25,y+21,x+1,y+21],c);
        rect(g,x-1,y-1,17,5,k);box(x+3,y+4,2,10,cream);
        box(x+2,y+18,22,3,ink);box(x+4,y+18,18,1,k);
        for(let i=0;i<4;i++)box(x+5+i*5,y+20,2,1,cream);
        g.star(x+10,y+9,k,2)
      }
      box(54,4,2,23,ink);box(56,4,12,9,white);
      for(let i=0;i<4;i++)for(let j=0;j<3;j++)if((i+j)%2)box(56+3*i,4+3*j,3,3,ink);
      line(g,[51,32,54,30,57,31],aqua)
    },
    ndlList(g){
      const {box,dot}=g;
      bands(g,[wine,wood,tan,brown]);
      for(let i=0;i<15;i++)box(i*5,-1,3,15,i%2?red:cream);
      box(0,7,68,13,brown);lamp(g,8,12);
      dot(32,32,24,3,wine);
      shape(g,[13,19,55,19,50,27,41,32,25,32,17,27],white);
      line(g,[18,26,27,30,40,30,50,26],blue,2);
      ring(g,34,19,21,6,cream);dot(34,19,18,4,wood);
      for(let x=20;x<=41;x+=4)line(g,[x,18,x+2,17,x+3,19,x,20,x+1,22],lemon);
      for(const x of [26,32,39])box(x,18,3,2,leaf);
      dot(46,20,5,3,white);dot(46,20,2,2,orange);
      for(const x of [24,28,32])line(g,[x,8,x-1,13,x+1,16,x,19],lemon);
      for(let y of [8,11]){g.line(21,y,62,y-7,ink,2);g.line(21,y,61,y-7,tan)}
      line(g,[19,14,16,11,19,9],cream);line(g,[41,15,39,11,42,9],white)
    },
    labSheet(g){
      const {box,dot}=g;
      box(0,0,68,36,white);
      for(let i=0;i<14;i++)for(let j=0;j<8;j++)if((i+j)%2)box(i*5,j*5,5,5,'#bfd6ed');
      for(const d of [-1,1]){
        const x=28+d*15;
        line(g,[x,11,x,17,x-d*7,21],ink,3);
        rect(g,x-5,5,11,10,red);box(x-3,8,4,3,salmon);box(x-1,4,3,5,white);
        for(let j=0;j<3;j++)line(g,[28+d*7,20+3*j,x+2*d,19+j*4,x+3*d,22+j*4],ink,2)
      }
      rect(g,16,13,25,15,red);box(18,14,21,4,salmon);rect(g,20,23,17,6,orange);
      for(const x of [22,31]){
        rect(g,x,10,5,8,white);box(x+2,13,2,3,ink)
      }
      box(26,20,5,2,ink);box(24,19,2,2,ink);box(31,19,2,2,ink);
      shape(g,[49,12,63,24,57,24,62,32,57,34,53,25,49,29],white)
    },
    finBox(g){
      const {box}=g;
      bands(g,[aqua,sky,blue,navy]);
      for(let i=0;i<10;i++)box(2+i*7,6,4,1,white);
      for(const x of [4,57])line(g,[x,36,x+2,30,x-1,27,x+3,22],mint,2);
      fish(g,31,19,sky,lemon,true);
      for(let i=0;i<4;i++)box(29+i,15+i*2,2,2,blue);
      for(const [x,y] of [[9,12],[48,14],[51,8],[59,18],[42,31]])bubble(g,x,y);
      g.star(16,6,cream,2);g.star(61,10,white,3)
    },
    bthBox(g){
      const {box,dot}=g;
      box(0,0,68,36,'#e697bb');
      for(let i=0;i<60;i++)dot(i*17%66,i*13%36,1,1,rose);
      rect(g,8,2,51,32,white,berry);box(11,5,45,24,aqua);
      for(const x of [24,43]){
        dot(x,20,10,12,ink);dot(x,19,9,10,x===24?brown:shadow);dot(x,20,7,7,cream);
        for(const d of [-1,1]){
          if(x===24)box(x+3*d,18,1,3,ink);
          else line(g,[x+3*d-1,20,x+3*d,19,x+3*d+1,20],ink);
          box(x+4*d-1,22,3,1,salmon)
        }
        box(x-1,22,3,2,wine);box(x-6,13,12,2,x===24?brown:shadow);box(x-2,27,5,2,orange)
      }
      heart(g,35,9);g.star(10,25,lemon,3);
      for(const [x,y] of [[56,8],[60,5],[64,8]])dot(x,y,2,2,purple);
      dot(60,13,4,3,purple)
    },
    'hut3-4'(g){
      const {box}=g;
      bands(g,[navy,blue,sky,tan]);
      rect(g,5,2,58,25,aqua,teal);
      for(const x of [12,29,47])box(x,3,2,23,white);
      box(6,12,56,2,white);
      screen(g,13,2,35,26);box(17,6,27,15,teal);
      box(19,8,23,6,sea);box(19,8,8,1,white);
      line(g,[27,9,33,9,33,17,27,17],cream,2);box(29,13,5,1,cream);
      rect(g,49,10,9,19,white);box(51,13,5,2,shadow);box(53,23,2,2,red);
      shape(g,[14,28,44,28,49,34,10,34],cream);
      for(let j=0;j<2;j++)for(let i=0;i<11;i++)box(14+i*3-j,29+j*2,2,1,purple);
      box(22,32,14,1,iris);ring(g,55,32,4,2,cream)
    },
    'cabbage-7'(g){
      bands(g,[mint,sea,teal,pine]);rect(g,4,2,60,32,sky,pine);
      const {box,dot}=g;
      box(6,4,55,4,aqua);box(6,8,55,1,white);box(6,27,55,5,tan);
      for(let i=0;i<25;i++)dot(7+i*11%53,28+i%4,1,1,i%2?cream:wood);
      for(const x of [9,15,50,54])line(g,[x,28,x+2,23,x,18,x+2,15],pine,2);
      line(g,[11,27,14,25,13,20],leaf,2);line(g,[53,27,51,25,54,19],leaf,2);
      fish(g,31,21,orange,salmon);
      for(const [x,y] of [[43,17],[45,12],[24,11],[12,13]])bubble(g,x,y);
      box(6,5,1,23,white);g.star(58,7,white,2)
    },
    'hutplane-3'(g){
      const {box}=g;
      bands(g,[navy,purple,iris,rose,honey]);sparks(g);g.dot(12,12,7,7,lemon);g.dot(9,9,6,6,purple);
      buildings(g,39);
      for(let i=0;i<5;i++)box(2+5*i,30-2*i,3,1,white);
      shape(g,[12,17,60,4,37,31,31,21,24,26,25,20],white);
      shape(g,[25,20,60,4,32,22,24,26],lilac);
      shape(g,[24,26,31,21,35,25],purple);
      g.line(35,21,50,11,aqua,2);g.star(61,21,cream,3)
    },
    ponyRule(g){
      const {box,line:stroke}=g;
      bands(g,[tan,honey,tan]);rect(g,3,2,62,32,cream,brown);
      for(let x=6;x<=62;x+=8)box(x,4,1,28,wood);
      for(let y=5;y<=32;y+=8)box(6,y,57,1,wood);
      for(let i=0;i<2;i++)stroke(6,5+i*16,22,21-i*16,wood);
      ring(g,24,19,14,14,wood,brown);ring(g,24,16,13,13,lemon,brown);
      ring(g,24,16,11,11,cream,red);
      const glyph=['1111110','0000010','0100010','0111111','0000001','1111101','0000011'];
      glyph.forEach((s,j)=>[...s].forEach((bit,i)=>{if(+bit)box(17+2*i,9+2*j,2,2,wine)}));
      rect(g,53,13,10,12,white,pine);rect(g,54,15,7,8,tan,pine);
      rect(g,40,10,16,19,white,pine);ring(g,48,10,8,3,teal,pine);
      box(42,13,12,2,aqua);box(41,26,14,2,teal);heart(g,48,20)
    },
    bkfMarket(g){
      const {box}=g;
      box(0,0,68,36,brown);
      for(let x=0;x<68;x+=5)box(x,0,3,34,wood);
      for(const [x,y,w,c] of [[9,24,46,teal],[14,16,43,red],[6,8,45,navy]]){
        rect(g,x,y,w,9,c);rect(g,x+5,y+1,w-6,7,cream,brown);
        box(x+7,y+3,w-10,1,tan);box(x+17,y+5,w-23,1,tan);
        box(x+1,y+2,3,2,lemon)
      }
      shape(g,[21,12,28,12,28,28,25,24,21,28],orange);
      shape(g,[42,3,47,8,58,3,64,10,53,16,48,21,42,16,31,14,29,6],white,brown);
      line(g,[43,5,47,9,48,19],wood);line(g,[34,9,41,9,44,11],wood);
      line(g,[51,10,57,7],red);line(g,[51,13,59,9],wood);g.star(12,4,lemon,2)
    },
    ndlMarket(g){
      const {box}=g;
      bands(g,[wine,red,berry,shadow,brown]);
      for(let x=4;x<68;x+=5)box(x,6,2,24,wine);
      rect(g,11,7,46,23,tan,brown);
      for(let x=17;x<55;x+=6)box(x,9,1,20,brown);
      box(12,19,44,1,ink);box(12,20,44,2,wood);
      rect(g,3,2,62,8,wine);box(4,3,60,1,lemon);
      for(let i=0;i<10;i++)box(5+i*6,7,5,5,i%2?teal:cream);
      lamp(g,9,15);lamp(g,59,15);
      rect(g,17,25,35,4,tan,brown);box(21,29,3,7,ink);box(46,29,3,7,ink);
      for(const x of [24,35,46]){
        shape(g,[x-5,21,x+5,21,x+3,24,x-3,24],white);
        g.box(x-3,21,7,1,blue)
      }
      for(const x of [11,28,49]){rect(g,x,29,11,4,red);box(x+1,33,2,3,ink);box(x+8,33,2,3,ink)}
      line(g,[32,20,30,18,33,15],white);line(g,[38,20,36,17,38,15],white)
    },
    mthScene(g){
      const {box,dot}=g;
      bands(g,[ink,shadow,navy,purple]);
      shape(g,[0,5,45,11,45,25,0,31],iris,iris);
      rect(g,7,4,52,28,tan,purple);rect(g,8,5,50,26,lemon,white);
      box(9,6,48,23,cream);
      for(const d of [-1,1]){
        shape(g,[33,18,33+d*6,12,33+d*16,9,33+d*13,17,33+d*9,19,33+d*13,21,33+d*9,26,33+d*5,25],purple);
        shape(g,[33+d*3,17,33+d*12,12,33+d*10,16,33+d*4,20],iris,berry);
        dot(33+d*9,15,2,2,lemon);dot(33+d*8,22,1,1,rose);
        line(g,[33,16,33+d*3,11,33+d*6,10],ink)
      }
      dot(33,18,2,5,ink);dot(33,14,2,2,shadow);
      for(const x of [3,17,25,49,54,61])g.star(x,3+x%5,white,1);
      for(let x=0;x<68;x+=9)dot(x,36,4,x%3+4,ink)
    },
    oacProject(g){
      const {box,dot}=g;
      bands(g,[navy,purple,iris,rose,salmon]);sparks(g);buildings(g,36,ink,orange);
      dot(48,13,11,11,lemon);dot(48,13,9,9,cream);
      g.wire(-1,4,69,24,17,ink);box(12,4,2,32,ink);box(7,8,13,2,ink);
      for(const x of [8,11,16])box(x,6,1,3,ink);
      line(g,[0,23,7,22,17,17,22,17],cream);
      shape(g,[20,15,44,12,47,7,50,7,49,14,56,15,48,17,46,21,43,21,43,16,20,17],white);
      shape(g,[29,15,22,8,25,8,37,14,34,16,26,25,23,25,28,17],aqua);
      box(41,13,3,2,blue);box(21,15,4,2,red);g.star(60,9,white,2)
    },
    vcrWatch(g){
      const {box,dot}=g;
      bands(g,[wine,brown,wood,tan]);line(g,[13,0,22,6,30,0],cream);
      rect(g,5,4,53,30,lilac);rect(g,7,6,40,24,ink);rect(g,8,7,38,22,rose,purple);
      box(9,13,36,5,salmon);box(9,18,36,4,honey);box(9,22,36,5,blue);
      dot(19,15,4,4,cream);box(31,14,4,9,white);box(31,18,4,2,red);
      shape(g,[29,14,33,10,36,14],wine);box(12,24,13,1,mint);
      for(let y=8;y<28;y+=3)box(8,y,38,1,'#230b483d');
      for(const y of [11,19]){ring(g,52,y,3,3,shadow);g.line(51,y+1,53,y-1,cream)}
      rect(g,37,21,27,14,shadow);rect(g,39,23,23,8,ink);
      for(const x of [43,57])ring(g,x,27,3,3,iris,white);
      box(48,24,5,6,aqua);box(40,32,17,1,blue)
    },
    jukPlay(g){
      const {box,dot}=g;
      bands(g,[ink,shadow,purple,berry]);sparks(g,lemon);dot(34,30,29,5,ink);
      for(const [r,c] of [[18,ink],[16,red],[14,lemon],[12,mint],[10,wine],[8,ink]]){
        dot(33,18,r,r,c);box(33-r,18,r*2+1,14,c)
      }
      for(let i=-3;i<=3;i++)box(32+i*3,15-Math.abs(i%3),2,5,[red,lemon,mint][Math.abs(i)%3]);
      rect(g,18,18,31,7,wine);
      for(let j=0;j<9;j++)box(20+j*3,20,2,3,j%3?cream:rose);
      rect(g,21,25,25,9,brown);
      for(let x=23;x<45;x+=5)g.line(x,27,x+3,31,honey);
      for(const [x,y] of [[6,20],[51,12]]){
        box(x+4,y,1,9,cream);box(x+4,y,8,2,lemon);box(x+11,y,1,7,cream);
        dot(x+2,y+9,3,2,orange);dot(x+9,y+7,3,2,lemon)
      }
    },
    nctEdit(g){
      const {box,dot}=g;
      bands(g,[navy,blue,sky,navy]);buildings(g,36,shadow,honey);
      for(let i=0;i<35;i++)g.line(i*23%69,i*17%30,i*23%69-2,i*17%30+5,aqua);
      rect(g,6,2,4,34,ink);rect(g,56,1,5,35,ink);box(0,8,68,2,shadow);
      box(0,31,68,5,brown);
      rect(g,20,29,24,5,navy);rect(g,30,21,5,10,shadow);
      line(g,[20,14,20,20,26,25,38,25,44,20,44,14],ink,3);
      line(g,[21,14,21,20,27,25,38,25,44,20,44,14],cream);
      ring(g,33,13,9,11,cream);rect(g,24,7,19,12,aqua);
      for(let y=6;y<20;y+=3){box(26,y,6,2,shadow);box(34,y,6,2,shadow)}
      dot(33,21,1,1,red);box(3,28,9,2,orange);box(13,25,2,6,red);
      g.star(49,7,white,2)
    },
    clkRun(g){
      const {box,dot}=g;
      bands(g,[teal,sea,mint,teal]);box(0,31,68,5,pine);
      for(let i=0;i<7;i++)box(1+i*9,33,5,1,cream);
      for(const [x,r] of [[28,5],[46,5]]){
        ring(g,x,29,r,r,sky);dot(x,29,2,2,cream);box(x,28,1,3,ink)
      }
      for(const d of [-1,1]){ring(g,37+d*10,8,6,5,red);box(35+d*10,4,3,2,rose)}
      rect(g,34,1,7,5,lemon);ring(g,37,16,13,13,red);ring(g,37,16,10,10,cream);
      for(const d of [-1,1]){box(37+d*8,15,1,3,brown);box(36,16+d*8,3,1,wine)}
      line(g,[32,13,37,16,40,9],navy,2);dot(37,16,1,1,orange);
      for(let j=0;j<4;j++)box(17-j*3,12+j*4,6+j*2,1,lemon);
      line(g,[54,7,58,4,59,6,63,4],lemon,2);g.star(59,16,white,3)
    },
    pktPlay(g){
      const {box,dot}=g;
      bands(g,[shadow,purple,berry,rose]);sparks(g);buildings(g,35);
      box(0,0,68,5,pine);for(let x=1;x<68;x+=8)box(x,0,7,4,x%3?sea:teal);
      shape(g,[21,17,18,8,21,5,25,6,30,14],honey);
      shape(g,[38,12,45,6,51,8,52,15,48,18,44,14],lemon);
      line(g,[46,14,51,12],teal,2);line(g,[20,9,24,7],aqua,2);
      ring(g,34,32,12,9,orange);ring(g,34,21,15,12,lemon);
      for(const d of [-1,1]){
        dot(34+d*5,23,6,5,cream);dot(34+d*6,20,2,3,ink);g.pt(33+d*6,19,white);
        dot(34+d*11,24,2,1,salmon);ring(g,34+d*12,31,4,4,honey);
        box(33+d*4,11,2,4,orange)
      }
      box(33,11,2,5,orange);box(33,22,3,2,wine);
      line(g,[31,25,33,26,34,25,36,26,38,25],brown);
      rect(g,29,31,11,6,teal);box(33,33,3,2,lemon);
      heart(g,10,15);g.star(58,11,cream,3)
    },
    movCase(g){
      const {box}=g;
      bands(g,[mint,aqua,teal,pine]);box(0,29,68,8,wood);
      rect(g,24,2,19,10,tan,brown);rect(g,27,5,13,5,mint,brown);
      rect(g,9,8,50,25,brown);rect(g,11,9,46,22,wood);
      box(11,11,46,2,tan);box(10,16,48,2,brown);
      for(const x of [16,46]){
        rect(g,x,9,5,22,honey,brown);rect(g,x-1,14,7,6,lemon,brown);
        box(x+1,16,3,2,brown);box(x+2,22,1,7,brown)
      }
      shape(g,[24,18,38,15,41,23,27,27],cream);
      line(g,[27,21,32,20,34,23,39,19],teal,2);
      rect(g,48,21,13,8,sky);box(50,23,4,3,cream);
      g.star(7,5,white,2);g.star(62,12,lemon,2)
    },
    mlkRound(g){
      const {box}=g;
      bands(g,[sky,aqua,cream,leaf]);g.dot(12,10,7,7,lemon);
      for(let j=0;j<5;j++)g.dot(50+j*4,9+j%2,5,3,white);
      box(0,26,68,10,sage);
      for(const x of [18,48]){ring(g,x,29,6,6,iris);g.dot(x,29,3,3,cream);box(x-1,28,3,3,ink)}
      line(g,[2,9,7,9,13,25,52,25,62,16],ink,2);
      for(const [i,x] of [17,30,43].entries()){
        const c=[blue,red,teal][i];
        shape(g,[x,8,x+8,8,x+8,12,x+10,15,x+10,23,x-2,23,x-2,15,x,12],white,pine);
        rect(g,x-1,6,11,4,c);box(x+1,7,4,1,white);box(x-1,16,11,4,c);
        g.dot(x+4,18,2,2,lemon)
      }
      rect(g,12,20,45,7,wood,brown);
      for(let x=14;x<55;x+=10)box(x,21,4,5,tan);
      g.star(59,5,white,2)
    }
  };
  Q.modules.push({hydrate(el){
    for(const c of el.querySelectorAll('canvas[data-sf-art]')){
      const draw=paints[c.dataset.sfArt];
      if(draw)draw(art(c,68,36))
    }
  }})
})();

