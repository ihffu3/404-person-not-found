// 栖川在线 · 本机签名挂件。只读各站已有的成果；不往任何旧帖或住户留言里写入佩戴信息。
(() => {
  'use strict';
  // 一只别针，一句街坊话。最后一句刻在背面；翻面只动当前标签页。
  const pins=[
    ['star','折角星','重楼','哪天想起来，再把这一页掀开。','书页下头留一角，别折到人家画的小狗。','点星星收藏一篇旧帖或其中一层楼。','stool','跳蚤市场的旧帖',
      () => S.stars.some(id=>!!R[id]),'#20538a','#5eacf0'],
    ['print','梅花脚印','白菜帮','好小一朵。你穿的几码的鞋呀？','盖的时候底下垫本旧杂志，五个趾头才印得匀。','给任意一户街坊留个脚印。','cabbage','去白菜帮家串门',
      () => Object.keys(S.ink).some(id=>S.ink[id]&&Q.people[P[id]?.author]?.id===id),'#95415c','#fd938e'],
    ['paint','沾色的笔','桃红蜡笔','袖口那一小块，倒是我最爱的一种蓝。','调色碟洗过三回，蓝跟黄还挨在一起。拿指头一抹，春天来了。','在画图板上挂出一张画。','pxdBoard','点点画图板',
      t=>t.pxd?.done,'#236764','#54cec4'],
    ['ring','兜风竹圈','圈边红','这一圈飞出去，我的鸭子都抬头了。','新篾子扎手，我把红布绕紧了两道。拿这段，朝前甩。','在庙会套中一件礼物。','tosStand','拐角的竹圈摊',
      t=>Array.isArray(t.tos?.won)&&t.tos.won.some(n=>Number.isInteger(n)&&n>=0&&n<6),'#914029','#ff9463'],
    ['snap','橘子快门','冰柜勺','一说茄子，都笑得跟橘子瓣似的。','小镜子藏在镜头边，拍的人也能看见自己有没有笑。','寄出汽水摊的四格相条。','bthBox','汽水摊大头贴',
      t=>t.bth?.done,'#4b4589','#a299ea'],
    ['rain','耳朵借雨','七粒豆','窗户关着呢，你听，雨还是进来了。','耳机上缝了块蓝布。下回录到半夜，摸到这一边就知道是左耳。','在拟音台留一版广播剧。','nctEdit','《借一场雨》拟音台',
      t=>t.nct?.done,'#224879','#459eca'],
    ['book','西窗小字','页脚注','别把书立起来，字还在晒太阳呢。','夹页用的细绳，比书高一截。书一合，冒出个红辫子。','夹好一页，换出一本旧书。','bkfMarket','西门二手书市',
      t=>t.bkf?.done,'#8b485c','#e27b92'],
    ['bowl','蓝棚热气','筷子笼','椅子往里挪点，给这双筷子也腾个座。','碗沿画的是两尾鱼。汤刚满，看着像在里面游。','把拼好的一桌面端上来。','ndlMarket','南门夜市拼桌',
      t=>t.ndl?.done,'#155f8a','#35bfe3'],
    ['tape','倒带一格','四号电池','先别动。咱家那会儿的窗帘是这个色！','带盒上贴了三层标签，越往下揭，字写得越大。','从客厅录像里留一张画。','vcrWatch','客厅录像机',
      t=>t.vcr?.done,'#464074','#aa86dd'],
    ['kite','过江的鱼','绕线板','收线的时候轻一点，鱼还在半空摆尾巴。','这张鱼鳞纸本来要糊灯笼。见过天以后，哪一片都舍不得裁。','挂好两只风筝的合影。','ktfFly','电台放风筝',
      t=>t.ktf?.card,'#246173','#60cec4'],
    ['sew','四方花布','线疙瘩','背面也给你看，打结的地方像一行小蚂蚁。','边上多缝了两针。端着汤坐下去，两块布就各守各的位置。','给汤摊缝好一对坐垫。','sewbench','资料室拼布桌',
      t=>t.sew?.done,'#7c3964','#ee86ac'],
    ['fan','掌上小风','白铜钩','拿回去，扇两下，柜门也跟着凉快。','穿扇骨那根绳子短了半寸。还好，摊开刚够给一人扇风。','在西门寄存柜认回一把扇子。','lkrDesk','西门失物招领',
      t=>Array.isArray(t.lkr?.saved)&&t.lkr.saved.some(n=>n===7||n===12),'#315c56','#84c977']
  ].map(([id,title,who,quote,etch,hint,to,road,test,dark,light])=>({id,title,who,quote,etch,hint,to,road,test,dark,light}));
  const find=id=>pins.find(x=>x.id===id);
  function shelf(){
    const data=S.tasks.bdg||{};
    const kept=pins.filter(x=>(Array.isArray(data.kept)&&data.kept.includes(x.id))||x.test(S.tasks)).map(x=>x.id);
    return {kept,worn:kept.includes(data.worn)?data.worn:''};
  }
  // 翻开盒子才把已经有的别针收好。以后移走收藏、擦掉脚印也不用重做。
  function collect(v){
    if(v.id!=='badges'||S.guest)return;
    const s=shelf();
    if(s.kept.length||S.tasks.bdg)S.tasks.bdg=s;
  }
  const iconOf=(pin,back=false)=>'<canvas width="56" height="60" aria-hidden="true" data-bdg="'+pin.id+'"'+(back?' data-bdg-back=""':'')+'></canvas>';
  const label=(pin,worn)=>worn?'摘下'+pin.title:'佩戴'+pin.title;
  function wear(pin,worn,kind='bdgPin'){
    return b(kind,worn?'摘下':'佩戴',pin.id,'bdgButton','aria-label="'+label(pin,worn)+'"');
  }
  Q.wornBadge=()=>{
    if(S.guest)return '';
    const pin=find(shelf().worn);
    if(!pin)return '';
    return '<aside class="bdgCharm" aria-label="签名挂件">'+iconOf(pin)+'<div><b>'+pin.title+'</b>　'+pin.quote+'　——'+pin.who+'</div>'+
      a('badges','换枚勋章')+'</aside>';
  };
  function card(x,s,flip){
    const active=x.id===s.worn,got=s.kept.includes(x.id);
    const side=flip?'看正面':'读背字';
    return '<section class="bdgCard'+(active?' bdgWorn':got?' bdgKept':'')+'" data-bdg-pin="'+x.id+'">'+
      '<div class="bdgBody"><button class="bdgTurn" type="button" data-act="bdgTurn" data-val="'+x.id+'" aria-label="'+side+' · '+x.title+'">'+
      iconOf(x,flip)+'<span>'+side+'</span></button><div class="bdgText"><h3>'+x.title+'</h3>'+
      '<span class="bdgStamp">'+(active?'戴着呢':got?'已入盒':'样章')+'</span>'+
      (flip?'<p class="bdgEtch">'+x.etch+'</p>':'<p>'+x.quote+'</p>')+'<small>—— '+x.who+'</small></div></div>'+
      '<div class="bdgFoot"><span>'+x.hint+'</span><div>'+a(x.to,x.road)+(got?wear(x,active):'')+'</div></div></section>';
  }
  Q.badges=(v=here())=>{
    if(S.guest)return '';
    const s=shelf(),pin=find(s.worn);
    return '<section class="bdgCase" aria-labelledby="bdgTitle">'+
      '<div class="bdgHead"><h2 id="bdgTitle">论坛勋章盒</h2><span>栖川在线　·　签名档</span>'+a('den','看我的小屋')+'</div>'+
      '<div class="bdgRibbon" role="status">'+(pin?iconOf(pin)+'<div><b>'+pin.title+'</b>　已别在我的风铃小屋<br>'+pin.quote+'</div>'+wear(pin,true,'bdgOff'):
      '<div><b>别一枚在签名旁</b>　从旧站带回的勋章，打开盒子就收好了。</div>')+'</div>'+
      '<div class="bdgTip">点图案读背字，点蓝字回原站。样章随时能看，佩戴只在本机可见。</div>'+
      '<div class="bdgGrid">'+pins.map(x=>card(x,s,v.bdgFlip===x.id)).join('')+'</div>'+
      '<div class="bdgTip">翻到盒底还有一对，2009 年的。　'+a('capFoley-1','小光圈把什么看成了勋章？')+'</div></section>';
  };
  function action(key,id){
    if(!['bdgPin','bdgOff','bdgTurn'].includes(key))return false;
    const v=here(),pin=find(id);
    if(!pin||S.guest||v.id!=='badges'||S.hidden)return true;
    const s=shelf();
    if(key==='bdgTurn')v.bdgFlip=v.bdgFlip===id?'':id;
    else{
      if(!s.kept.includes(id)||(key==='bdgOff'&&id!==s.worn))return true;
      s.worn=s.worn===id?'':id;
      S.tasks.bdg=s;
    }
    refresh();
    const target=key==='bdgOff'?'.bdgHead [data-go="den"]':'[data-act="'+key+'"][data-val="'+id+'"]';
    const btn=document.querySelector('.bdgCase '+target);
    if(btn){
      btn.focus({preventScroll:true});
      btn.scrollIntoView({block:'nearest',inline:'nearest'});
    }
    if(key!=='bdgTurn')notify(s.worn?'「'+pin.title+'」别好了。':'摘下了，收回盒里。');
    return true;
  }

  function draw(c){
    const x=find(c.dataset.bdg);
    if(!x)return;
    const {box:b,line:l,dot:d,pt,star,poly:p,wire}=art(c,56,60);
    const ink='#282239',br='#774033',am='#c77433',au='#ffbf44',yl='#ffea87',wh='#fff9db',rd='#d23d46',pk='#ff8874',sg='#256854',gr='#7bca70',te='#49d0ca',bl='#235395',sky='#79c9ef',sl='#c0d2e0',vi='#795499',dk=x.dark,lt=x.light;
    const tile=(a,y,w,h,col,rim=ink)=>{
      b(a+1,y,w-2,h,rim);b(a,y+1,w,h-2,rim);b(a+1,y+1,w-2,h-2,col);
    };
    const gem=(a,y,r,col)=>{d(a,y,r+1,r+1,ink);d(a,y,r,r,col);pt(a-1,y-1,wh)};
    // 双折绶带，逐层冲出来的滚边和一圈小铜钉。
    for(const a of [13,29]){
      tile(a,2,14,21,dk);
      b(a+2,3,9,14,lt);b(a+5,3,3,13,dk);l(a+1,5,a+12,5,wh);
    }
    tile(11,1,34,5,am);b(13,2,30,1,yl);b(15,2,9,1,wh);
    d(28,35,24,24,ink);d(28,34,23,23,br);d(28,33,23,23,am);d(28,32,22,22,yl);
    d(28,33,21,21,au);d(28,33,20,20,ink);
    for(let k=0;k<24;k++){
      const t=k*Math.PI/12;pt(28+21*Math.cos(t),33+21*Math.sin(t),k<12?am:wh);
    }
    const back=c.hasAttribute('data-bdg-back');
    d(28,33,19,19,back?am:dk);d(28,33,18,18,back?au:lt);
    d(28,35,16,15,back?yl:dk);
    if(back){
      for(let a=14;a<=42;a+=4)l(a,34,a+3,31,am);
      tile(11,29,9,9,br);tile(36,29,9,9,br);
      tile(14,31,29,5,sl);b(16,32,24,1,wh);gem(16,33,2,au);
      b(38,29,3,8,am);b(39,29,1,6,yl);
      // 背面的凿记各有一个图样。每行五格，从左往右敲。
      const mark={
        star:[4,31,14,10,17],print:[10,17,4,14,27],paint:[1,2,4,12,24],
        ring:[14,17,17,17,14],snap:[10,31,21,17,31],rain:[4,4,14,31,14],
        book:[0,27,21,21,31],bowl:[10,0,31,14,4],tape:[31,17,27,17,31],
        kite:[4,14,4,10,17],sew:[21,10,21,10,21],fan:[14,31,14,4,4]
      }[x.id];
      for(const color of [wh,br])mark.forEach((row,j)=>{
        for(let i=0;i<5;i++)if(row&(16>>i))pt(26+i,20+j+(color===wh?1:0),color);
      });
      for(let i=-1;i<=1;i++)star(28+i*6,43,am,i?1:2);
    }else switch(x.id){
      case 'star':
        p(ink,[11,26,12,23,23,23,27,27,43,27,43,45,13,45]);b(13,25,10,12,au);
        b(14,28,27,11,wh);b(15,30,25,1,sl);
        p(am,[10,32,40,32,44,44,13,44]);p(yl,[11,33,39,33,42,42,14,42]);
        p(ink,[31,15,35,23,44,24,38,31,39,40,31,36,23,40,24,31,18,24,27,23]);
        p(au,[31,18,34,25,41,25,36,30,37,37,31,34,25,37,26,30,21,25,28,25]);
        p(wh,[31,18,31,29,22,25,28,25]);star(18,37,wh);break;
      case 'print':
        for(const [a,y] of [[16,31],[21,24],[29,21],[37,24],[41,31]]){
          d(a,y,4,5,ink);d(a,y,3,4,wh);d(a,y+1,2,2,pk);
        }
        for(const [co,z] of [[ink,8],[wh,7],[pk,5]])for(const [a,y] of [[23,40],[33,40],[28,35]])d(a,y,z,z,co);
        star(26,35,wh);pt(33,42,rd);break;
      case 'paint':
        d(26,34,16,13,ink);d(26,33,15,12,yl);d(26,32,14,11,wh);gem(19,38,2,dk);
        for(const [a,y,co] of [[16,30,rd],[22,25,au],[30,26,gr],[35,32,sky]])gem(a,y,2,co);
        l(21,42,41,17,ink,5);l(22,43,42,18,rd,3);l(22,43,42,18,pk);
        l(24,39,28,34,sl,4);l(24,39,28,34,wh);d(21,44,5,4,ink);d(21,44,4,3,bl);l(20,44,15,47,sky,2);break;
      case 'ring':
        d(28,33,17,16,ink);d(28,33,16,15,au);d(28,33,15,14,wh);d(28,33,14,13,dk);
        d(28,39,11,6,ink);d(28,39,10,5,au);d(33,29,7,7,ink);d(33,29,6,6,yl);
        tile(37,29,8,4,pk);d(34,27,1,1,ink);d(25,38,6,3,yl);b(21,37,6,1,wh);b(12,26,4,7,rd);b(12,27,4,1,pk);break;
      case 'snap':
        tile(17,21,10,8,sl);tile(31,23,8,5,rd);tile(11,25,34,20,au);b(12,26,32,6,wh);b(12,41,32,3,am);
        tile(14,27,6,4,bl);gem(30,35,9,sl);d(30,35,7,7,ink);d(30,35,5,5,bl);d(32,37,2,2,te);
        star(27,32,wh);star(39,21,yl,3);break;
      case 'rain':
        d(28,34,16,16,ink);d(28,34,15,15,wh);d(28,34,13,13,ink);d(28,34,12,12,dk);b(19,42,18,7,dk);
        for(const a of [11,37]){tile(a,32,9,12,au);b(a+2,34,2,7,wh);b(a+5,36,2,6,rd)}
        p(te,[28,23,35,35,34,40,29,43,23,40,21,35]);d(28,36,6,5,sky);star(26,35,wh);break;
      case 'book':
        tile(11,24,34,21,rd);
        for(const i of [-1,1]){
          const u=28+i*15;p(wh,[28,25,u,21,u,40,28,43]);
          for(let y=27;y<39;y+=4)l(28+i*3,y,u-i*3,y-2,am);
        }
        b(27,25,2,18,br);b(36,21,4,14,rd);b(37,21,1,13,pk);star(19,20,yl);break;
      case 'bowl':
        for(const a of [19,24]){l(a,24,a+2,21,wh);l(a+2,21,a,18,wh)}
        tile(21,43,14,5,wh);d(28,34,15,10,ink);d(28,34,14,9,wh);d(28,30,16,6,ink);d(28,30,15,5,yl);
        l(30,28,42,17,ink,3);l(30,28,42,17,yl);l(26,28,36,15,ink,3);l(26,28,36,15,yl);
        for(const a of [17,22,27,32])wire(a,29,a+6,29,3,am);
        d(34,28,5,3,wh);d(34,28,2,2,au);b(20,27,4,2,gr);b(23,31,3,2,sg);wire(15,36,41,36,4,bl);break;
      case 'tape':
        tile(11,21,34,24,ink);b(12,22,32,2,vi);tile(13,25,30,12,sl);b(20,27,16,8,br);b(23,28,10,6,ink);
        for(const a of [20,36]){gem(a,31,4,wh);d(a,31,2,2,ink)}
        b(16,38,24,5,wh);b(16,40,24,2,sky);b(22,40,9,1,ink);star(38,21,yl,2);break;
      case 'kite':
        wire(9,40,31,35,5,wh);p(ink,[17,28,14,18,28,25,31,35,19,44,20,33,11,34]);
        p(rd,[20,28,16,21,28,26,29,35,21,41,21,32,14,33]);d(33,30,11,9,ink);d(33,30,10,8,pk);
        d(32,32,8,6,yl);d(36,30,7,7,rd);gem(37,28,3,wh);d(38,28,1,1,ink);b(41,33,4,1,br);
        for(const y of [26,31,36])l(26,y,28,y+2,wh);star(16,38,yl);break;
      case 'sew':
        tile(14,19,28,28,rd);b(16,21,24,24,wh);
        for(let i=0;i<4;i++)for(let j=0;j<4;j++){
          const u=16+i*6,v=21+j*6;b(u,v,6,6,[pk,yl,te,bl][(i+j)%4]);p((i+j)%2?rd:wh,[u,v,u+5,v+6,u,v+6]);
        }
        for(let a=17;a<40;a+=3){pt(a,22,ink);pt(a,43,ink);pt(17,a+5,ink);pt(38,a+5,ink)}
        gem(28,33,3,au);pt(29,34,br);break;
      case 'fan':
        for(let i=0;i<8;i++){
          const t=(i-4)*.32,u=t+.32;
          const point=(k,r)=>[28+Math.round(r*Math.sin(k)),43-Math.round(r*Math.cos(k))];
          p(i%2?yl:wh,[28,43,...point(t,21),...point(u,21)]);
          l(...point(t,20),...point(u,20),rd);l(...point(t,17),...point(u,17),pk);
          l(28,43,...point(t,15),am);
        }
        l(28,43,47,37,am);l(28,43,33,49,rd,2);gem(28,43,2,yl);star(28,28,gr,2);break;
    }
    star(12,17,wh,3);star(45,47,yl,2);pt(43,45,wh);
  }
  Q.modules.push({arrive:collect,action,hydrate(el){
    for(const c of el.querySelectorAll('canvas[data-bdg]'))draw(c);
  }});
})();
