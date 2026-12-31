// 六只「芳」字凳与八只白杠凳。旧帖不回写，补单与回访跟随本机存档。
(() => {
  'use strict';
  const page=(...args)=>Q.page(...args);
  const reply=(...args)=>Q.reply(...args);
  const related=(id,other,label)=>(Q.more[id]??=[]).push([other,label]);
  related('stool','stlLost','画白杠的那摞是谁家的？');
  related('hutfang','stlPair','收摊前后 · 翻阿芳的两张小照');
  related('hutpunch','stlTag','六只矮凳，翻过来看');
  related('stool-5','stlTag','翻到凳底的纸条');

  page('stlLost','forum','谁把我们店的塑料凳全抱走了','芦花伯','2008-08-16 19:11',
    '出去送两碗面，回来八只全空了。红塑料，腿上刷了一道白杠。来吃饭的船工这会儿蹲了一溜，远看以为在系鞋带。',{
      board:'北门茶摊',tags:'白杠凳 白杆凳 白杠 塑料登 塑料凳 塑料凳子 借凳 凳子 芦花面馆 红凳 北栈 旧货'});
  reply('stlLost','三块五','2008-08-16 19:14','要不让他们先靠报亭坐一会儿？我这儿有整捆的报纸。');
  reply('stlLost','纸飞机','2008-08-16 19:17','领章的人排到水龙头那儿了，队尾人人都有凳子，轮到谁就拎着往前挪。');
  reply('stlLost','咸水阿芳','2008-08-16 19:20','伯，跟您家婶婶借过了！借条压油壶底下，说好收摊就送回去。');
  reply('stlLost','芦花伯','2008-08-16 19:25','嚯，真有张纸。油透了，数字只看清个“八”，我还当是今天八碗没收钱。');
  reply('stlLost','小光圈','2008-08-16 19:52','路过拍了两张，面摊外头已经有位置了。您数数，别漏了最下面那只。',{links:[['stlPair','两张连号小照']]});
  reply('stlLost','芦花伯','2008-08-16 20:06','数到一半来了桌客人，只好先给他们拿走坐。油纸我收着，天亮再对账。');
  reply('stlLost','船票打个洞','2008-08-17 20:10','下午我收的那批全有“芳”字，一道白的都没有。您要是还有碗热面，我过来让您看看。',{links:[['stool','今天的转手帖']]});
  const oldNote='我家老伴还在念叨，说阿芳没欠我们什么。';
  const oilNote='借字清楚，还字没了。'+oldNote;
  const foundSlip=reply('stlLost','芦花伯','2023-08-17 10:35','十五年啦，柜子拆了才捡到那张油纸。'+oilNote,{links:[['stlBook','帮我在资料室补个回单']]});

  page('stlPair','pic','北门收摊 · 卷尾的两张','小光圈','2008-08-16 19:48',
    '前一张我靠在队尾拍，后一张跑到面铺门口。两张都洗给芦花伯，凳子挪得比我快。',{
      tags:'收摊图 白杠凳 还凳 归还单 芦花面馆 队尾 旧照片 北栈 塑料凳',links:[['stlLost','面馆在找什么？']]});
  reply('stlPair','白菜帮','2008-08-16 20:57','我贴到七楼那张也有这么高一摞。你拍的这个角度看得见白线。',{links:[['quote','扶着一摞凳子的那张']]});
  reply('stlPair','照相丁','2008-08-17 07:22','白线留住了。要把门头也洗进去，得把白边收窄。');
  reply('stlPair','小光圈','2008-08-17 07:51','留门头吧，招牌右端少了一角，整条街只有这一块磕成这样。');
  reply('stlPair','蚊香卷','2010-05-29 20:40','我坐过！一道白是刷在腿上的，早先我以为是袜子。');
  reply('stlPair','咸水阿芳','2023-08-17 10:18','我卖掉那六只，底下贴的纸刚好能拼出以前的摊位。看招牌跟哪块纸对得上。',{links:[['stlTag','从第一位买家那儿翻起']]});

  page('stlTag','pic','一分钱没多花，买回半条街','船票打个洞','2008-08-17 21:52',
    '阿芳卖给我六只红凳，俩俩套好。第一对翻过来，坐面底下贴着裁开的摊位图。外沿齐整，里头一道狗啃似的口子。',{
      tags:'旧货 凳子 矮凳 二手 摊位图 阿芳 塑料登 转手 脚套 票窗',
      links:[['stool-5','我的收货回帖'],['hutpunch','凳脚垫的票也记下来了']]});
  reply('stlTag','咸水阿芳','2008-08-17 22:11','每对的头一只各贴了一片，万一借散了好认。原来是办摊证发的图，面朝江拿，东在右手边。');
  reply('stlTag','卷边地图','2008-08-17 22:24','票口边上有个红圈。我等我妹下班，那个月天天在圈里站。');
  reply('stlTag','船票打个洞','2008-08-17 22:51','剩下的卡得紧紧的，等冬天塑料缩了再拔。');
  reply('stlTag','石头汤','2012-09-01 06:56','四个冬天没拔开，今早我拎回来了。第二对里面一股葱油味。',{links:[['stlBus','车棚交货，带一片新发现']]});

  page('stlBus','forum','出六只套凳，自提请带力气','船票打个洞','2012-08-31 07:15',
    '车队腾棚，六只一套八块。字都是阿芳写的，缺一个脚套，多一根捆行李的绳。接手的人只消答应我一件事，拔开了来讲讲里头是啥。',{
      board:'跳蚤市场',tags:'矮凳 二手 转卖 换三次 转了三手 换过几家 转手三次 旧货 套凳 塑料凳 车棚 摊位图',
      links:[['stlTag','当年我买回来那天']]});
  reply('stlBus','石头汤','2012-08-31 07:33','八块我要。明早给你带一保温瓶热水，灌外头那只的底。');
  reply('stlBus','船票打个洞','2012-08-31 07:49','你跟冬天想的是两个方向。成，天亮见。');
  reply('stlBus','石头汤','2012-09-01 06:45','付过钱啦，拔开一对！里边那块纸，画着挡雨板，左右都缺一块。上头一个乙，旁边像架扛肩上的机器。',{id:'stlMiddle'});
  reply('stlBus','阿卷的同桌','2012-09-01 10:18','那是我们找地方拍片时画的记号。阿芳站在窗台上扶板子，留出的空刚好够镜头伸出去。');
  reply('stlBus','石头汤','2018-11-19 06:01','六只凳子都在我摊上了。还有俩死活分不开，一起坐正好给小孩够桌面。');
  reply('stlBus','酸梅姐','2023-07-19 16:25','我来交个接棒照。最后那对分开了，摊位图还真给我们凑全了。',{links:[['stlSoup','第三回转手 · 拔开最后一对']]});

  page('stlSoup','home','我拿半坛汤换了六只凳子','酸梅姐','2023-07-19 16:16',
    '石头汤换成高脚桌，我拿新煮的半坛过去，把矮凳全接了。最后一对卡着半只橡皮脚套，怪不得这么些年拔不动。取出来，正好补在第一只脚上。',{
      skin:'lotus',tags:'转手 二手 脚套 旧货 红凳 芦花面馆 摊位图 白杠凳 塑料凳 酸梅汤',
      links:[['stlBus','上家在车棚收的'],['hutplum','在桂花树下歇个脚']]});
  reply('stlSoup','船票打个洞','2023-07-19 16:31','脚套终于找到了，那半张船票不用还了吧？');
  reply('stlSoup','咸水阿芳','2023-07-19 16:45','给你留着。二十年前我拿它垫凳子，今天它倒给我认了个门。');
  reply('stlSoup','雨檐','2023-07-20 16:33','门口树下放了两只。我坐的那只屁股朝上有个斜口，跟以前面铺那块招牌一个样。');
  reply('stlSoup','酸梅姐','2023-07-20 16:41','对，三块纸里头，就这块带了芦花两个字。招牌上那个豁口还是伯伯送面的时候拿扁担撞的。',{links:[['stlPair','翻到第二张看那道口']]});
  reply('stlSoup','卷边地图','2023-08-17 10:46','图纸最左头那道竖线就是街口的墙根，右头挨着卖票的。照原样拼回去试试。',{links:[['stlBook','借用登记册 · 夹页']]});

  page('stlBook','room','八月十六日借物簿 · 沾油的回单','九号窗','2023-08-17 10:31',
    '芦花伯送来的借据。排队领章的人借了坐凳，归还栏被油泡花了。把老照片和旧摊位图对上，再给伯伯补一张收条。',{
      tags:'借凳 凳子借的 借凳子 还凳子 归还单 补单 回执 借物 旧摊位图 白杠凳 凳子 芦花面馆 候船室',
      links:[['stlLost','当年的寻物帖'],['stlPair','收摊底片']]});
  reply('stlBook','九号窗','2023-08-17 10:33','最初的图面朝江，从西头排到东头。两边撕口的那张夹在当中，留着直边的贴墙放。');
  reply('stlBook','小光圈','2023-08-17 11:02','凳子要数坐面，别数腿。阿芳后来卖的那几只还是留给她们自己算。');
  reply('stlBook','照相丁','2023-08-17 11:20','我这里还有一张候船室全景，摄影社借过那扇窗。等回单补好，咱们对着照片认摊位。');


  // 三张 300×128 的图都在像素格上直接画。馆藏照窗外借用原版北栈的江面。
  function paint(c,frame){
    const {ctx,box,line,dot,grad,glow,poly,wire}=art(c,300,128);
    const ink='#302040',lilac='#65436a',light='#ffe59d',cream='#fff1c3';
    function words(text,x,y,px,color){
      ctx.textAlign='center';ctx.font='bold '+px+'px "Microsoft YaHei",sans-serif';
      ctx.fillStyle=color;ctx.fillText(text,x,y);
    }
    function sign(x,y,w,text,bite=false){
      box(x-2,y-2,w+4,23,ink);box(x,y,w,19,'#bc604c');box(x,y,w,1,'#fea85f');
      box(x+2,y+2,w-4,15,'#97424a');words(text,x+w/2,y+14,12,cream);
      if(bite){
        poly(ink,[x+w-11,y-2,x+w+2,y-2,x+w+2,y+10]);
        line(x+w-10,y-1,x+w-1,y+8,'#ffbd79');
      }
    }
    function tiles(y){
      grad(y,128-y,'#df8c71','#945372','#573557');
      for(let x=-180;x<180;x+=23)line(x+150,y,x*2+150,128,'#6d4366');
      for(const h of [y+4,y+13,y+26,124]){
        box(0,h,300,1,'#54344f');box(0,h+1,300,1,'#f9ab706b');
      }
    }
    function lamp(x,y,top=0){
      box(x,top,2,y-top,ink);box(x-5,y-2,12,3,ink);
      dot(x,y+8,9,11,ink);dot(x,y+8,8,10,'#ea5444');dot(x-2,y+8,3,9,'#ff9a4b');
      for(let i=2;i<18;i+=5)box(x-7,y+i,15,1,'#b13038');
      box(x-4,y+17,10,2,ink);box(x-1,y+19,4,6,'#ff8553');
      glow(x,y+6,31,'#ffad3f7d');
    }
    function stack(x,y){
      // 八个坐面都保留一条高光。白漆刷在最外侧的腿上。
      poly('#352442b3',[x-8,y-1,x+39,y-2,x+62,y+8,x+12,y+9]);
      for(const d of [3,32]){
        const off=d===3?-4:4;
        line(x+d,y-67,x+d+off,y-4,ink,5);
        line(x+d+1,y-67,x+d+off+1,y-4,'#be3343',3);
        box(x+d+off+1,y-13,3,6,cream);
        box(x+d+off,y-3,5,3,ink);
      }
      for(let i=0;i<8;i++){
        const top=y-23-i*7;
        box(x-1,top,42,7,ink);box(x,top+1,40,5,'#ab283f');
        box(x,top+1,40,1,'#ff9e69');box(x+1,top+2,31,3,'#eb4640');
        box(x+3,top+2,4,2,'#ff8354');box(x+31,top+2,4,2,cream);
      }
      poly(ink,[x-1,y-72,x+6,y-78,x+34,y-78,x+41,y-72]);
      poly('#fa7053',[x+1,y-72,x+6,y-77,x+34,y-77,x+38,y-72]);
      box(x+6,y-76,29,1,'#ffc579');box(x+16,y-75,8,2,'#a62a45');
    }
    function river(){
      ctx.drawImage(imgSets.old,105,7,179,109,0,0,300,101);
    }
    if(frame==='hall'){
      // 从大厅里朝江看。中央后窗下沿的短板会压进取景框。
      river();tiles(92);
      box(0,0,300,17,ink);box(0,4,300,5,'#704467');
      for(let x of [0,87,199,289]){box(x,0,11,96,ink);box(x+1,15,2,78,'#9d5964')}
      box(0,15,87,83,'#70405c');box(210,15,79,83,'#6d4765');
      for(let x=8;x<86;x+=8)box(x,13,1,84,'#9e5860');
      sign(5,18,76,'芦花面馆',true);
      box(9,41,72,48,ink);box(12,42,66,46,'#dc7553');
      for(let i=0;i<5;i++)box(13+i*13,42,11,18,'#82344e');
      lamp(47,42,37);box(5,77,79,5,ink);box(5,77,79,1,'#ffc77a');
      box(213,18,73,19,cream);words('东窗售票',249,32,12,'#214566');
      box(216,41,67,36,ink);box(218,43,63,31,'#ab94a1');
      for(let x=222;x<282;x+=10)box(x,44,2,31,'#5a3953');
      box(210,75,79,7,ink);box(211,75,77,2,'#efae70');
      box(95,16,105,12,ink);box(95,25,105,2,'#9c5566');
      box(94,68,109,6,ink);box(95,68,106,2,light);box(98,74,101,20,'#ac6268');
      for(const x of [143,185])box(x,25,3,45,ink);
      box(105,75,28,14,'#f0b76e');words('芳',119,86,11,ink);
      for(const end of [128,157,180])line(154,61,end,111,ink,3);
      box(135,48,31,15,ink);box(138,50,23,3,'#86638b');box(164,50,8,11,'#232041');
      box(169,48,5,15,'#121530');box(131,50,6,6,ink);box(138,56,4,3,'#ff6348');
      box(148,55,12,10,cream);words('乙',154,63,8,ink);
      box(146,44,14,2,ink);box(146,46,2,3,ink);box(158,46,2,3,ink);
      for(const x of [0,198]){
        box(x,94,101,28,ink);
        for(let i=0;i<4;i++){box(x+1,95+i*6,97,4,'#8b464f');box(x+2,95+i*6,97,1,'#f7a269')}
        box(x,119,104,4,'#c77760');
      }
      box(204,90,90,2,'#ffbb6a');box(6,89,69,2,'#f29e68');
      glow(133,52,70,'#ffca642b');
    }else if(frame==='out'){
      river();tiles(91);
      for(let x=7;x<298;x+=24)box(x,79,2,15,ink);
      box(0,78,300,2,ink);box(0,78,300,1,light);
      box(4,32,11,74,ink);box(118,18,7,76,ink);
      poly(ink,[0,5,112,5,143,24,0,24]);poly('#44518a',[0,7,109,7,137,21,0,21]);
      for(let j=0;j<12;j++){box(j*12,22,12,8,j%2?'#c75b61':cream);box(j*12,29,12,2,ink)}
      sign(23,35,84,'领 章 处');
      box(3,70,123,30,'#463460');box(0,69,129,4,ink);box(1,68,126,2,light);
      box(61,62,33,5,cream);box(93,60,9,8,'#c23149');dot(97,60,3,3,ink);
      for(let i=0;i<5;i++)box(7+i*7,58+i%2*2,6,10,'#f9a263');
      box(265,32,3,71,ink);box(246,29,41,24,ink);box(248,31,37,20,'#21537a');
      words('北栈',266,46,13,cream);
      wire(110,-1,298,8,26,ink);stack(181,111);
      for(const x of [95,241,285]){box(x,86,4,34,ink);dot(x+2,85,4,4,light);box(x-4,118,12,4,ink)}
      wire(96,90,242,90,12,'#822940');wire(98,91,242,91,12,'#f38f64');
    }else{
      grad(0,100,'#402943','#a65753','#ff9d55');tiles(94);
      for(let i=0;i<37;i++)box(i*9,4,1,90,'#522641');
      box(76,23,129,71,ink);box(80,27,121,64,'#b74e43');box(82,31,117,56,'#ffb652');
      for(let i=0;i<5;i++){box(79+25*i,29,23,23,'#822e46');box(79+25*i,29,23,2,'#f78b59')}
      box(48,1,183,30,ink);sign(55,6,171,'芦  花  面  馆',true);
      for(let x of [91,117,166,185]){
        box(x,65,10,6,ink);box(x-2,63,14,3,cream);box(x+6,56,1,7,ink);
      }
      box(46,71,164,24,'#61334b');box(46,71,164,2,light);
      for(let x=52;x<201;x+=8)box(x,76,2,19,'#783744');
      lamp(26,26);lamp(250,12);
      stack(122,115);
      box(250,95,25,19,ink);box(252,96,22,16,'#98404c');box(248,94,28,4,'#ff9160');
      for(const [x,y] of [[250,82],[268,69],[275,77],[258,87],[243,68]]){
        line(263,96,x,y,'#333149',2);dot(x,y,7,4,'#365653');box(x-4,y-3,7,1,'#77a86a');
      }
      for(let i=0;i<6;i++)box(15+i%3*3,97+4*i,21-i*2,1,'#ffc66278');
      glow(101,57,61,'#ffd18536');
    }
    box(0,0,300,2,'#201938');box(0,125,300,3,'#211934');
  }

  const shots={
    out:['18:03 · 领章处','队尾的牌子下有八只红矮凳。坐面一道一道，凳脚各刷一笔白漆。'],
    in:['19:31 · 面铺','缺了右上角的“芦花面馆”招牌下，同样的白杠凳摞成八层。'],
    hall:['北栈候船室 · 照相丁留底','面向江，西头是芦花面馆，中间是阿芳摊位和后窗。标着乙的摄像机紧贴下沿的短挡雨板，东边是售票口。']
  };
  const scraps=[
    {id:'stlTag',name:'东窗售票',who:'船票打个洞',hint:'右边笔直，左边有一道锯齿。红圈圈出等人处。',year:'2008'},
    {id:'stlMiddle',name:'阿芳 · 后窗',who:'石头汤',hint:'两边都是撕口。窗檐下面，用笔尖圈了一个「乙」。',year:'2012'},
    {id:'stlSoup',name:'芦花面馆',who:'酸梅姐',hint:'左边挨着街口的墙根。旧招牌右上有个斜豁口。',year:'2023'}
  ];
  function st(){
    const store=activityView('stl'),old=store.stl;
    if(!old||typeof old.order!=='string'||!/^[012]{0,3}$/.test(old.order)||new Set(old.order).size!==old.order.length){
      store.stl={frame:'out',seen:0,bits:0,order:'',count:0,owner:-1,error:'',done:false};
    }
    return store.stl;
  }
  const pressed=(yes)=>'aria-pressed="'+!!yes+'"';
  const frame=(which)=>`<button type="button" class="stlShot" data-act="stlZoom" data-val="${which}" aria-label="放大${shots[which][0]}">
    ${canvas(which)}<span>＋</span></button>`;
  function canvas(which){
    return `<canvas data-stl="${which}" width="300" height="128" role="img" aria-label="${shots[which][1]}"></canvas>`;
  }
  // 划线在坐面旁边。只照亮凳子上的压痕，回单上的归还数量仍由玩家填写。
  function viewer(key,art){
    if(key==='hall')return art;
    // 把片孔边框留在外层。描线和底片在同一层缩放，侧边始终对着实际坐面。
    return `<div class="stlWindow"><div class="stlMeasure${key==='out'?' stlBefore':''}">${art}</div>
      <button type="button" class="stlLensBtn" aria-pressed="false">放大凳子</button></div>`
  }
  document.addEventListener('click',e=>{
    const key=e.target.closest('.stlWindow .stlLensBtn');
    if(!key)return;
    const on=key.parentElement.querySelector('.stlMeasure').classList.toggle('stlMagnified');
    key.setAttribute('aria-pressed',String(on));
    key.textContent=on?'看整张':'放大凳子'
  });
  function ridges(root){
    const picture=root.querySelector('.stlMeasure'),control=root.querySelector('.stlRidgeKey');
    if(!picture||!control)return;
    const film=picture.querySelector('canvas')?.dataset.stl;
    if(film!=='in'&&film!=='out')return;
    const old=picture.querySelector('.stlRidges');
    if(old)old.remove();
    else{
      const after=film==='in',left=(after?122:181)+43,bottom=(after?115:111)-22;
      const ticks=Array.from({length:8},(_,i)=>
       `<i data-press style="top:${(bottom-7*i)*100/128}%"></i>`).join('');
      picture.insertAdjacentHTML('beforeend',`<div class="stlRidges" role="img" aria-label="白杠凳侧面有八道压痕" style="left:${left/3}%">${ticks}</div>`)
    }
    control.setAttribute('aria-pressed',String(!old));
    control.textContent=old?'沿坐面描出压痕':'收起描线'
  }
  // 资料室夹在两叠照片间的认物图。只标记号，数量留给玩家去数。
  function marks(){
    const icon=(tag)=>`<svg aria-hidden="true" viewBox="0 0 32 26" width="48" height="39" shape-rendering="crispEdges">
      <path fill="#49233d" d="M4 3H28V6H31V12H28L30 25H23L21 13H11L9 25H2L4 12H1V6H4Z"/>
      <path fill="#ce3845" d="M5 10H27L28 23H24L22 12H10L8 23H4Z"/>
      <path fill="#f25c42" d="M5 4H27V7H30V10H2V7H5Z"/>
      <path fill="#ffaf69" d="M3 7H29V8H3Z"/>
      ${tag?'<path fill="#ffd782" stroke="#722e3f" d="M9 8H23V22H9Z"/><text x="16" y="19" fill="#85303a" font-size="11" font-weight="bold" text-anchor="middle">芳</text>':
       '<path fill="#fffbe5" d="M4 16H10V20H4ZM22 16H28V20H22Z"/>'}
    </svg>`;
    return `<div class="stlMarks">
      <div>${icon(true)}<span><b>凳底写「芳」</b>阿芳转手的</span></div>
      <div>${icon(false)}<span><b>凳脚刷白杠</b>排队借来的</span></div>
    </div>`
  }
  function progress(s){
    const n=scraps.filter((_,i)=>s.bits&(1<<i)).length;
    return (n===scraps.length?'拓齐了':'已拓')+'　'+n+'/'+scraps.length+' 片';
  }
  // 借物簿和街上的三对凳子共享一份拓片；没有查看的底片不算进度。
  Q.stools={
    state:st,
    film(key){
      if(!['out','in','hall'].includes(key))return '';
      if(!S.guest&&key!=='hall'){
        const s=st();s.frame=key;s.seen|=key==='out'?1:2
      }
      return canvas(key)
    },
    trace(i){
      if(!S.guest&&Number.isInteger(i)&&i>=0&&i<3)st().bits|=1<<i
    },
    sheets:scraps,slip,viewer,ridges,marks,progress,oldNote
  };
  function contact(s){
    const key=s.frame==='in'?'in':'out';
    // 仅路过或恢复页面不计调查。主动翻一次，可以看见换片前后两张。
    const pick=(k,caption)=>b('stlFlip',caption,k,'tool',pressed(key===k));
    return `<div class="stlFilm">
      <div class="stlTools">${pick('out','16A · 收摊前')}${pick('in','17A · 收摊后')}<small>${shots[key][0]}</small></div>
      ${frame(key)}
      <div class="stlFrameNote"><span>${key==='in'?'留意门头右上角，凳子上的白杠还在。':'白漆刷在脚上，数坐面的一道道亮边。'}</span></div>
    </div>
    <div class="choices">${s.seen===3?a('stlTag','对上两张底片了 · 看凳底第一片纸'):b('stlFlip','换一张看',key==='out'?'in':'out')}${a('stlBook',s.done?'重看候船室旧照':'拿去对回单')}</div>`;
  }
  function slip(n,map=false){
    const name=map?scraps[n].name.replace(' · ',''):scraps[n].name;
    return `<span class="stlSlip stlSlice${n}"><small>${['售　 票','乙　 ▼','芦　 花'][n]}</small><strong>${name}</strong></span>`;
  }
  function transfer(s,i){
    const found=!!(s.bits&(1<<i)),next=scraps[i+1];
    return `<div class="stlTrade">
      ${slip(i)}<div><b>${scraps[i].year}　·　${scraps[i].who} 收下六只</b>
      <div class="stlTorn">${scraps[i].hint}</div>
      <div class="choices">
        ${S.guest?'':found?'<strong class="stlGot">✓ '+progress(s)+'</strong>':b('stlKeep','拓下这片纸',i,'primary')}
        ${next?a(next.id,i===0?'去车棚看第二次转手':'看谁换走了整套凳子'):a('stlPair','对照两张照片')}
        ${a('stlBook',s.done?'看回单和全景照':'回摊位图夹页')}
      </div></div>
    </div>`;
  }
  function check(s){
    if(s.seen!==3)return '两张连号照片还没对完。收摊前后，凳脚都能看见。';
    if(s.bits!==7)return '摊位图没有拼全。先去表上空着的那一家翻凳子。';
    if(s.order.length<3)return '摊位图还有空位。点下方没用过的纸片，按西到东贴上去。';
    if(s.order[1]!=='1')return '两边都有撕口的图要夹在中间，直边贴街口。点一张已贴的纸就能揭下。';
    if(s.order!=='210')return '拿反了，卖票的在东，带豁口的招牌在街的另一头。';
    if(!s.count)return '几只凳子？数收摊图上摞起来的坐面。';
    if(s.count!==8)return '六只底下有个「芳」字，后来跟人走了。回单只算照片里腿上刷白杠那一摞。';
    if(s.owner<0)return '还要填收回凳子的店。收摊后的照片拍到了门头。';
    if(s.owner!==2)return '收摊后的照片里，招牌右上角少了一块。对一下哪家店有这个豁口。';
    return '';
  }
  function rewardPage(){
    return `<section class="stlThanks" tabindex="-1">
      <div class="stlSeal">补录<br>已收</div><b>芦花面馆　收回白杠矮凳八只</b>
      <p>芦花伯　「磕了招牌赔两碗面。凳子这笔，可算不用赔了。」</p>
      ${frame('hall')}
      <small>后来补件　·　2023.08.17　照相丁寄来的候船室旧照</small>
      <div>照相丁　「看，乙机架在阿芳摊后的窗边。逆光社送来的那卷，我隔天试印了一张五寸的，晾片架上编了号，叫 L62。印样下沿的黑边，像不像这块短挡雨板？」</div>
      <div class="choices">${a('l62',S.clues.l62?'去原页重看 L62 ↗':'拿旧照去核对 L62 ↗')}${a('stlLost','看芦花伯的新回帖')}${a('stlPair','再看收摊图')}${a('guest-blue','去逆光社看后窗那卷')}</div>
    </section>`;
  }
  // 先拼归还联。旧档上已经填过的数字、摊位或主动翻开的联不能被藏起来。
  const filling=s=>!Q.compactReading()||!!(s.count||s.owner>=0||s.order.length===3||here().stlPrepare);
  function book(s){
    if(s.done)return rewardPage();
    if(S.guest)return '<p>回到校对席，能在这册借物簿里补回单。</p>';
    const compact=Q.compactReading();
    const review=(id,name)=>b('stlReview','✓ '+name,id,'jump stlGot','aria-expanded="false"');
    const missing=scraps.map((v,i)=>s.bits&(1<<i)?review(i,v.year+' · '+v.who):a(v.id,v.year+' · 找'+v.who));
    const position=(pos)=>{
      const value=s.order[pos];
      if(value===undefined)return '<span class="stlEmpty">'+['西头','中间','东头'][pos]+'</span>';
      return `<button type="button" data-act="stlPeel" data-val="${pos}" aria-label="从${['西头','中间','东头'][pos]}揭下${scraps[+value].name}">${slip(+value,true)}</button>`;
    };
    // 贴过的纸片原位留印，连点也不会落到重排或收条上。
    const loose=scraps.map((v,i)=>{
      if(!(s.bits&(1<<i)))return '';
      const placed=s.order.includes(String(i));
      return b('stlPlace',v.name,i,'tool',placed?'disabled aria-label="'+esc(v.name)+'，已贴"':'')
    }).join('');
    return `<section class="stlBook">
      <div class="stlTop"><b>北栈 · 领用归还联</b><span>2008.08.16　№ 031</span></div>
      <div class="stlHint">${compact?'2023.08.17 补记　芦花伯「老伴说，阿芳没欠我们什么。」':'2023.08.17　芦花伯「'+oilNote+'」'} ${a(foundSlip.id,'读寻物原帖')}</div>
      ${compact?'':marks()}
      <div class="stlHint">${compact?'归还联沾了油。先拼摊位图':'补录　·　三次转手的摊位图'}　${progress(s)}</div>
      <div class="stlList">
        ${s.seen===3?review('film','两张底片'):a('stlPair','看收摊前后两张照',compact?'primary':'jump')}
        ${missing.join('')}
      </div>
      <div class="stlReview" role="region" aria-label="夹页留底" hidden></div>
      ${compact&&!s.bits?'':'<div class="stlHint">'+(compact?'面朝江水，从西往东贴。'+(s.order.length?'点纸可揭。':''):'面朝江水，左西右东。点纸片依次贴到空格，点已贴的可以揭下。')+'</div>'}
      ${compact&&!s.bits?'':'<div class="stlMap">'+position(0)+position(1)+position(2)+'</div>'}
      <div class="choices stlLoose">${loose}${loose?b('stlAgain','重排纸片','','jump',s.order.length?'':'disabled'):''}</div>
      ${filling(s)?`<section class="stlReceipt" aria-label="补录数量与去向">
      ${compact?marks():''}
      <div class="stlLine"><b>收回几只</b>${[6,8].map(n=>b('stlCount',n+' 只',n,'tool',pressed(s.count===n))).join('')}</div>
      <div class="stlLine"><b>归还到</b>${scraps.map((v,i)=>b('stlOwner',v.name,i,'tool',pressed(s.owner===i))).join('')}</div>
      <div class="stlLine">${b('stlSign','补好收条，盖章','','primary')}${a('stlPair','再数一遍')}</div>
      </section>`:s.bits===7?b('stlPrepare','先填回单','','jump'):''}
      <div class="stlError" role="status">${esc(s.error)}</div>
    </section>`;
  }
  Q.modules.push({
    block(r){
      switch(r.id){
        case 'stlPair':return contact(st());
        case 'stlBook':return book(st());
        case 'stlBus':return '<div class="choices">'+a('stlMiddle','看成交时翻出的纸片')+'</div>';
        case 'stlLost':return (Q.hasEcho('stool')?'<div class="stlVisit" data-echo-target data-echo-for="stool">'+Q.replyMark('stool')+'<div><small>芦花伯　·　收到回单以后</small></div><div>八只白杠的都回来了。哪天再排长队，拿去坐。油壶这回我挪开。</div></div>':'')+
          '<div class="choices">'+a('stlPair','翻两张收摊图')+a('stlBook',S.tasks.stl?.done?'已补回单 · 看旧照':'帮芦花伯补回单')+'</div>';
        case 'stlTag':case 'stlMiddle':case 'stlSoup':
          return transfer(st(),scraps.findIndex(v=>v.id===r.id));
      }
    },
    tail(p){
      if((p.id==='stool'||p.id==='hutfang')&&Q.hasEcho('stool')){
        const note=p.id==='hutfang'?'咸水阿芳　「伯伯再去我家吃饭，不会先钻到桌子底下看凳脚了。」':'芦花伯　「白杠的早收到了。芳字那六只，怎么转了几回手还是在卖吃的呀？」';
        return '<div class="stlVisit" data-echo-target data-echo-for="stool" tabindex="-1">'+Q.replyMark('stool')+'<div>'+note+'</div>'+a('stlBook','看芦花面馆的收条和旧照')+'</div>';
      }
    },
    hydrate(el){for(const c of el.querySelectorAll('canvas[data-stl]'))paint(c,c.dataset.stl)},
    action(key,val,btn){
      if(!key.startsWith('stl'))return false;
      const s=st(),i=+val;
      if(key==='stlZoom'&&['out','in','hall'].includes(val)){
        if(val!=='hall'&&!S.guest){s.seen|=val==='out'?1:2;persist()}
        const tool=val==='hall'?'':b('stlRidges','沿坐面描出压痕','','tool stlRidgeKey',pressed(false));
        const line=val==='out'?'领章处，牌子右边。坐面上沿有一道亮漆。':
          val==='in'?'面馆右端的招牌缺了一角，凳脚下的白漆还在。':shots[val][1];
        modal(shots[val][0],'<div class="stlFull">'+viewer(val,canvas(val))+'<p>'+line+'</p>'+tool+'</div>','big');
        return true;
      }
      if(key==='stlRidges'){ridges(ins);return true}
      if(key==='stlFlip'&&['out','in'].includes(val)){
        if(!S.guest)s.seen|=s.frame===val?(val==='out'?1:2):3;
        s.frame=val;refresh();
        paper.querySelector('.stlTools [aria-pressed=true]')?.focus({preventScroll:true});
        return true
      }
      if(S.guest||s.done)return true;
      const ok=Number.isInteger(i)&&i>=0&&i<3;
      if(key==='stlReview'){
        const book=btn.closest('.stlBook'),box=book?.querySelector('.stlReview'),film=val==='film';
        if(!box||(film?s.seen!==3:!ok||!(s.bits&(1<<i))))return true;
        const open=btn.getAttribute('aria-expanded')!=='true';
        for(const tab of book.querySelectorAll('[data-act=stlReview]'))tab.setAttribute('aria-expanded',open&&tab===btn);
        box.hidden=!open;
        if(!open){box.replaceChildren();return true}
        box.innerHTML=film?'<div class="stlProofs">'+['out','in'].map(k=>'<div>'+frame(k)+shots[k][0]+'</div>').join('')+'</div>':
          '<div class="stlTrade">'+slip(i)+'<div><b>'+scraps[i].who+' · '+scraps[i].year+'</b><div class="stlTorn">'+scraps[i].hint+'</div></div></div>';
        for(const c of box.querySelectorAll('canvas[data-stl]'))paint(c,c.dataset.stl);
        box.scrollIntoView({block:'nearest'});
        return true
      }
      const ready=filling(s);
      s.error='';
      switch(key){
        case 'stlPrepare':here().stlPrepare=true;break;
        case 'stlKeep':
          if(!ok)break;
          Q.stools.trace(i);
          notify('「'+scraps[i].name+'」夹进借物簿。'+progress(s)+'。');break;
        case 'stlPlace':
          if(ok&&(s.bits&(1<<i))&&!s.order.includes(val))s.order+=val;break;
        case 'stlPeel':
          if(ok)s.order=s.order.slice(0,i)+s.order.slice(i+1);break;
        case 'stlAgain':s.order='';break;
        case 'stlCount':if(i===6||i===8)s.count=i;break;
        case 'stlOwner':if(ok)s.owner=i;break;
        case 'stlSign':
          s.error=check(s);
          if(s.error){s.tries=(s.tries||0)+1;notify(s.error)}
          else {s.done=true;Q.confirmLens('photo');notify('回单补上了。照相丁捎来一张旧照。')}
          break;
        default:return false;
      }
      refresh();
      if(s.done){
        const receipt=paper.querySelector('.stlThanks');
        receipt?.focus({preventScroll:true});receipt?.scrollIntoView({block:'start'});persist();
      }else if(key==='stlSign'){
        paper.querySelector('.stlError')?.scrollIntoView({block:'nearest'});
      }else if(key==='stlKeep'){
        paper.querySelector('.stlTrade [data-go]')?.focus({preventScroll:true});
      }else if(!ready&&filling(s)){
        const target=paper.querySelector('[data-act=stlCount]'),form=target?.closest('.stlReceipt');
        target?.focus({preventScroll:true});
        if(form&&form.offsetHeight<=paper.clientHeight-36)form.scrollIntoView({block:'nearest'});
        else target?.scrollIntoView({block:'center'});
        persist();
      }else if(key==='stlCount'||key==='stlOwner'){
        paper.querySelector('[data-act="'+key+'"][aria-pressed=true]')?.focus({preventScroll:true});
      }else if(key==='stlPlace'||key==='stlPeel'||key==='stlAgain'){
        const next=paper.querySelector('[data-act=stlPlace]:enabled')||paper.querySelector('[data-act=stlCount]');
        next?.focus({preventScroll:true});
      }
      return true;
    }
  });
})();
