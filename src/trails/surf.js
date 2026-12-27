// 练鼠标的纸船，开在两个隔着过道的班之间。水流可停，拎到手的信不退回。
(()=>{
 'use strict';
 const A='跑掉一只',B='纸飞机',C='透明书皮',D='半行字',E='小格本',F='电波糖',G='路由表',H='倒扣秒表';
 function page(id,site,title,author,at,text,board,tags,links,extra={}){
  Q.page(id,site,title,author,at,text,{board,tags,links,...extra});
  return (who,when,line,more=[])=>Q.reply(id,who,when,line,more)
 }
 const letters=[
  ['labMap-1',B,'srfCord','那两台后来只插好了一只鼠标','纸飞机在过道那边挥手'],
  ['inkbClear-7',C,'srfMap','小半张图翻过来，还有一条蓝河','透明书皮抄全了桌角的问候']
 ];
 for(const [id,who,to,name,mail] of letters){
  (Q.more[id]??=[]).push([to,name]);Q.echoPlace(who,t=>t.srf?.answer>=0,id,mail)
 }
 const cord=page('srfCord','room','过道左边那只鼠标，线头直往回缩',B,'2008-08-16 09:20',
  '我插好后头的，再绕回前头。刚拖到桌面右边就扯住了。爬下去一看，两根线下面各吊着一只布鞋。十三号，过来领鞋。',
  '夜校值日','鼠标线 过道 机房 布鞋 课程表',[['labMap-1','昨晚答应要来'],['srfShoe','十三号本人的解释'],['srfDesk','坐左排试一趟']]);
 cord(A,'2008-08-16 09:31','鞋底湿，我去交作业这会儿，谁有耐心帮我系到那儿的？');
 cord(G,'2008-08-16 10:10','你脱的时候摞在一起的。线从鞋眼里穿过去，提起来底下就能通风。');
 cord(A,'2008-08-16 10:13','那我这只呢？隔着过道，只有一根带子。');
 cord(B,'2008-08-16 10:14','在我手上。晾着呢，给你折了个新的。');
 cord(D,'2008-08-16 10:35','歇会儿再追他。我有个活给你俩。以后来的人坐在这里，试试鼠标好不好使。');
 cord(G,'2008-08-17 09:41','过道算不算一条河？昨天那阵雨过来，窗户底下接了三个脸盆。',[['srfCast','广播说的三只盆']]);

 const cast=page('srfCast','radio','朝东的窗台有人问，脸盆能不能上船',F,'2008-08-17 12:30',
  '今早替大家问了渡口，两只手提得动就可以。对方又打进来，说他们的盆圆，船尖，船是要放进盆里的。',
  '午间应答','夜校来电 过道 江面 打湿作业 纸折的鞋',[['srfCord-6','来电的屋子'],['srfDesk','一张旧作业折的船'],['srfShoe','鞋带能借我一根吗']]);
 cast(A,'2008-08-17 13:11','我问的是，你们那儿有几条船。老师让画参照，照片也行。');
 cast(F,'2008-08-17 13:23','我给你寄三张，拍的都是一条。朝街上那张有窗子，朝江上能看见我们刚挂上去的床单。');
 cast(D,'2008-08-17 14:04','留白。我画多大，上面要跟着放一个箭头标位置。');
 cast(B,'2008-08-17 14:39','我那只船折得比鼠标还小，推着走它老翻过来。');
 cast(E,'2008-08-17 16:06','往里塞一枚回形针呀。');
 cast(A,'2008-08-17 17:42','沉底了。回形针还你，船展开给我，拿回去阴干。');

 const desk=page('srfDesk','room','网上冲浪 · 过道上的纸船',D,'2008-08-18 08:45',
  '点水面或按 ↑ ↓ 换排，接三封黄信。想慢慢划，选「一步一停」。',
  '鼠标课','网上冲浪 网上冲琅 网上冲浪游戏 网页冲浪 鼠标练习 练鼠标 冲浪小游戏 纸船送信 放纸船 上网冲浪 纸船游戏 网吧小游戏',[['srfCord','先看哪根线打了结'],['srfCast','三个脸盆够用吗'],['srfMap','水道原图在谁桌上']]);
 desk(A,'2008-08-18 08:51','我接到第二封，老师叫我去拖地，回来第一封还在。');
 desk(D,'2008-08-18 09:12','过道那头坐着收信的人。过来问我，为什么自己只能看着你划。');
 desk(B,'2008-08-18 09:17','另一只刚装上。两边一道开，别再踢脚底那堆线。');
 desk(G,'2008-08-18 11:45','我不服。说练鼠标，拿键盘也到了。');
 desk(D,'2008-08-18 11:54','这不你上回说的，课上教了半天的上下键，总得让你们用用。');
 desk(E,'2014-09-06 19:48','重开来看。最后那条河一路从第一张桌子通到后门，天一阴，水面亮得晃眼。',[['inkbClear-5','捞出来还剩一面帆']]);
 desk(C,'2018-05-16 13:19','你们开到头了告诉我一声，我这儿抄了前五个字。',[['inkbClear-7','前半句话在这里']]);

 const map=page('srfMap','pic','一块被鞋底磨亮的地方，背过来看是条河',C,'2018-05-16 12:35',
  '把昨晚那张小图搁窗上描了一圈。三道浅蓝，间隔正好一样。最下一行原来写在纸船的肚子里，下面那道黑线是鞋底蹭上的。',
  '重新扫描','透明书皮 课桌 老机房 河道 小半张图',[['inkbClear-7','剩下的半句'],['srfDesk','到另一头收齐三封信'],['srfShoal','看放大了一倍的纸纹']]);
 map(E,'2018-05-16 12:48','横着看还有一双鞋。一只藏起来了。我没记错吧？');
 map(A,'2018-05-16 13:07','那只鞋是我的。那年上课都穿的布的，一踩进去就知道哪块地刚拖过。');
 map(B,'2018-05-16 14:11','鞋确实借过。我给你折了一条船垫脚，旧带子拿来比过道宽。');
 map(C,'2018-05-16 16:39','朝门外比？我靠后窗，你们那儿离我挺远的。');
 map(B,'2018-05-16 18:16','隔着两台电脑，二尺四。当年只好在网上打招呼。');
 map(A,'2021-06-04 19:26','幅面往右还可以拼一块，拿我的那半边试试。',[['inkbClear-8','两根虚线的长度']]);
 const shoal=page('srfShoal','dv','隔过道放映，前排借我两只空椅子',E,'2021-06-05 17:43',
  '拿一台投影机，从前面照两张课桌。让那条浅蓝的河横穿过去，左边一只鞋，右边一只鞋。借鞋的跟还鞋的说当年根本没约过，课间往教室外走，一开门就认出了对方。',
  '短片放映','夜校 前排 小格本 纸面 地图',[['srfMap','当年那条蓝线'],['srfShoe','一只留给折纸的人'],['srfDesk','试一次过道上的船']]);
 shoal(A,'2021-06-05 17:52','从门口出来的是两个穿布鞋的小子。再抬头一看，楼下也站了两位。');
 shoal(B,'2021-06-05 18:33','我出来拿晾好的那只，手上攥的另一只，是纸的。');
 shoal(G,'2021-06-05 18:50','两个靠窗的小子都换座了。我负责帮他们把桌上的东西挪过去。');
 shoal(H,'2021-06-05 19:05','有一个后来跟我跑过接力。手没从裤兜里掏出来就往前冲，他说兜里有东西，怕弄皱。',[['raceClock-1','他差点在跑道上回头']]);
 shoal(A,'2021-06-05 19:20','这都哪年的事啦。我还想把它抚平给你们看看。');
 shoal(E,'2021-06-05 19:39','拿过来，放大看看折痕。');

 Q.people[A]={id:'srfShoe',ico:'fish',sig:'先把鞋带打成两个结。',hobby:'给同学当接力的最后一棒，用作业本边角折一脚蹬',online:'收好自己的布鞋再回家',friends:[E,B,G,C],avatars:['2007 靠墙晾的一只鞋','2011 穿了鞋带的号码布','2021 两边高高翘起的折纸船']};
 Q.doorbell.srfShoe=['你在门外等一下。刚拖过。','我给你垫张过期的课程表。','走着走着怎么只剩半张了？刚才谁站在旁边折船？','srfCast-4','拿回形针之前'];
 const shoe=page('srfShoe','home','谁要没写完的习题本，后半截一点泥没沾',A,'2007-10-02 17:10',
  '进校门丢了一只鞋，光脚不让上楼。我就撕了半本纸抱着脚走，老师见了我问，算账那本还在吧。',
  '桌肚清货','旧作业 折鞋 过道 接力 布鞋',[['srfCord','第二回差点也少一只'],['srfDesk','折成一只船'],['srfShoal-4','听听咱们的裁判怎么说']]);
 shoe(B,'2007-10-02 17:28','要。后半本我折完给你留一双。要多大的？');
 shoe(A,'2007-10-02 17:36','二十六。先带一只来试。');
 shoe(A,'2008-08-17 18:21','我回头找他要第二只，他翻了半天，让我自己动手加一角，做成只船。');
 shoe(A,'2011-08-14 19:29','今天最后一棒，没折好那只塞在兜里。讲究点，还差半根鞋带。',[['raceCert-4','回去还得配个相框']]);
 shoe(H,'2011-08-14 20:16','怪不得过来让我给表带剪下一截。');
 shoe(A,'2021-06-05 19:31','看到了。上面有一笔歪歪扭扭的四，鞋底当年算的是找零钱。');

 const dusk='#242c57',blue='#244e8c',water='#216aac',aqua='#37b7c5',sea='#5dd9cf',wash='#a5f2d6',ivory='#fff2cd',white='#fffdf0',paperEdge='#b6ced5',gold='#ffd352',sun='#fa9844',rust='#a94a39',red='#e24750',pink='#ff8772',ink='#302343';
 function boat({box,poly,pt,line},x,y,flag=0){
  const trim=[red,blue,aqua][flag];
  poly(ink,[x-16,y-5,x+16,y-6,x+9,y+4,x-8,y+4]);
  poly(paperEdge,[x-14,y-4,x+14,y-5,x+8,y+3,x-8,y+3]);
  poly(white,[x-14,y-4,x,y+1,x+14,y-5]);poly(ivory,[x-1,y,x,y-15,x+11,y-5]);
  poly(paperEdge,[x-10,y-5,x-1,y-16,x-1,y]);line(x-9,y-5,x-1,y-15,white);
  line(x-1,y-18,x-1,y-3,dusk);box(x-9,y-17,8,4,trim);box(x-6,y-17,3,4,gold);
  line(x-8,y+1,x+9,y+1,trim);pt(x-5,y-1,ink);pt(x+6,y-2,ink)
 }
 function letter({box,poly,line,pt},x,y){
  box(x-10,y-7,21,15,ink);box(x-9,y-6,19,13,sun);box(x-8,y-5,17,11,gold);
  poly(rust,[x-9,y-5,x,y+3,x+9,y-5]);poly(ivory,[x-9,y-6,x,y+1,x+9,y-6]);
  box(x-1,y-1,3,3,red);line(x+5,y+3,x+7,y+5,sun);line(x-5,y+3,x-7,y+5,sun);pt(x,y,white)
 }
 function upper(g,weather){
  const {box,dot,pt,line,poly,grad}=g,wet=weather===1;
  grad(0,50,...[wet?blue:'#669fd5',wet?'#adafc4':'#ffbd8b',ivory]);
  dot(183,16,11,11,wet?paperEdge:gold);dot(183,16,9,9,ivory);
  for(let j=0;j<6;j++){
   const x=15+41*j,y=9+j*11%14,c=wet?'#7779a2':ivory;
   dot(x,y,14,3,c);dot(x-3,y-3,5,4,c);dot(x+4,y-1,6,4,c)
  }
  poly('#777fac',[0,26,23,17,47,27,75,21,98,25,107,19,124,22,156,13,177,27,200,25,224,26,224,43,0,43]);
  for(let i=0;i<17;i++){
   const x=i*14-4,h=10+(13*i*i+3*i)%14,y=41-h;
   box(x,y,13,h,dusk);box(x+1,y+1,9,h-1,[blue,'#995979','#b77463','#615492'][i%4]);
   if(i%3!==2){line(x+3,y-1,x+3,y-6,dusk);box(x+1,y-5,6,1,dusk)}
   for(let a=0;a<2;a++)for(let b=y+3;b<39;b+=5)box(x+2+a*4,b,2,3,(a*i+b)%3?ivory:pink)
  }
  for(let x=0;x<224;x+=14){dot(x,40,6,6,'#295072');dot(x+3,38,5,5,'#276f73')}
  box(0,41,224,3,dusk);box(0,41,224,1,ivory);
  for(let i=0;i<3;i++){
   const y=44+i*28;
   box(0,y,224,28,[water,'#20659c','#1b5890'][i]);
   box(0,y,224,2,blue);
   for(let x=0;x<224;x+=8)box(x,y,4,1,sea)
  }
  box(0,128,224,5,dusk);box(0,129,224,2,sea)
 }
 const banks=[];
 function surface(g,s,t,y,stopped=false){
  const {ctx,box,dot,pt,line,star}=g,f=s.answer+1;
  if(!banks[f]){const c=document.createElement('canvas');upper(art(c,224,132),f);banks[f]=c}
  ctx.drawImage(banks[f],0,0);
  for(let j=0;j<71;j++){
   const x=(((j*47-Math.floor(t*(9+(j%5)*4)))%239)+239)%239-8,h=47+(j*19+j*j)%79;
   box(x,h,2+j%7,1,[aqua,sea,water,blue][j%4]);
   if(j%6===1)box(x+2,h+2,3,1,ivory)
  }
  const by=y+Math.round(Math.sin(t*5)),phase=Math.floor(t*16);
  for(let j=0;j<11;j++){
   const x=36-(j*13+phase)%38,k=by+3+(j%2?1:-1)*Math.round((39-x)*.16+j%3);
   box(x,k,5,1,j%3?sea:ivory)
  }
  if(s.bag<3){
   const i=gate(s),x=202-Math.round(s.travel*.158),ty=center(i)+Math.round(Math.cos(t*3));
   box(0,center(i)-13,224,27,'#5ee6ce24');
   for(let q=51;q<x-12;q+=12){box(q,center(i)+1,4,1,wash)}
   if(x>56){
    line(x-4,ty-12,x,ty-9,gold,2);line(x,ty-9,x+4,ty-12,gold,2)
   }
   dot(x,ty+8,13,2,dusk);letter(g,x,ty);
   star(x+12,ty-6,ivory,2);star(x-12,ty+(phase%6)-6,gold,1)
  }
  if(f===1){
   for(let j=0;j<69;j++){
    const x=(j*43+21)%224,y=(j*31+Math.floor(t*52))%138;
    line(x,y,x-1,y+3,'#c2e5fb99')
   }
  }else if(f===2){
   for(let j=0;j<3;j++){const x=(128+j*24+phase)%251;boat(g,x,60+j*28,1)}
  }else if(f===3){
   for(let j=0;j<8;j++)star(167+(j*17+phase)%39,47+j*10,ivory,1+j%2)
  }
  boat(g,43,by+3);
  if(stopped)for(let i=0;i<3;i++)line(0,center(i)+12,224,center(i)+12,'#b7f7ec55')
 }

 Q.portrait('靠墙晾的一只鞋',({dot,box,line})=>{
  box(3,3,26,2,dusk);line(9,4,10,14,blue);box(7,13,10,11,blue);dot(18,21,9,6,blue);box(7,24,20,3,ivory);
  for(let i=0;i<3;i++)line(12+i*2,14+i*2,17+i*2,15+i*2,white)
 });
 Q.portrait('穿了鞋带的号码布',({box,pt,line})=>{
  box(2,5,28,22,red);box(4,7,24,18,ivory);box(10,11,2,10,blue);line(8,13,10,11,blue);
  box(15,11,8,2,blue);line(21,12,17,20,blue,2);pt(6,8,ink);pt(25,8,ink);line(5,7,22,2,dusk);line(24,7,13,2,dusk)
 });
 Q.portrait('两边高高翘起的折纸船',g=>{g.box(1,7,30,22,aqua);boat(g,16,23)});
 const route=[0,2,1,2,0,1,0,1,2];
 const lanes=['上','中','下'],center=i=>57+28*i,gate=s=>route[s.turn];
 const choices=[
  ['也下雨了','纸飞机把船推到门槛边。过道尽头，一滴水正好把句末的圆点洇大了一圈。'],
  ['我去接你','两边都有人往外走。第二趟船上，坐了两个把鞋拎在手里的人。'],
  ['这边放晴了','电波糖补报一条天气。夜校前排已经放晴，靠窗的三位同学请往前坐。']
 ];
 const blank=()=>({lane:1,bag:0,turn:0,travel:0,step:false,answer:-1});
 Q.goodSurf=s=>!!s&&[0,1,2].includes(s.lane)&&[0,1,2,3].includes(s.bag)&&Number.isInteger(s.turn)&&s.turn>=0&&s.turn<route.length&&
  Number.isInteger(s.travel)&&s.travel>=0&&s.travel<1000&&typeof s.step==='boolean'&&
  [-1,0,1,2].includes(s.answer)&&(s.bag===3?s.travel===0:s.answer===-1);
 const state=()=>!S.guest&&Q.goodSurf(S.tasks.srf)?S.tasks.srf:blank();
 const forced=()=>reduce||S.quiet,step=s=>forced()||s.step;
 const message=s=>'你们那边也'+'下雨吗'.slice(0,s.bag)+'□'.repeat(3-s.bag)+'？';
 const caption=s=>s.bag<3?'第 '+(s.bag+1)+' 封在'+lanes[gate(s)]+'排，船在'+lanes[s.lane]+'排。':s.answer<0?'都接到了。过道那头正在等你回话。':choices[s.answer][1];
 const key=(name,txt,val='',attr='')=>`<button type="button" class="srf-key" data-act="srf${name}" data-val="${val}" ${attr}>${txt}</button>`;
 function panel(s,note){
  const ready=s.bag===3;
  const links=letters.map(([id,who])=>a(id,'看'+who+'回话')).join('');
  const gateKeys=lanes.map((name,i)=>key('Lane',name+'排',i,'aria-pressed="'+(i===s.lane)+'"')).join('');
  const answers=choices.map(([txt],i)=>key('Answer',txt,i,'aria-pressed="'+(s.answer===i)+'"')).join('');
  const mode=step(s)?key('Row','划一段'):key('Start',s.travel?'继续开船':'开船');
  return `<div class="srf-stage"><canvas class="srf-water" ${ready?'role="img"':'role="group" tabindex="0"'} aria-label="${ready?'纸船送到对岸':caption(s)+'按上、下方向键选水道，空格键开船或暂停。'}"></canvas>
   <strong class="srf-frag">${message(s)}</strong></div>
   <div class="srf-boat">
    <strong>${!ready?'过道练习　'+s.bag+'/3':'过道对面的来信'}</strong>
    ${ready?'':`<div class="srf-row" role="group" aria-label="把纸船划到哪一排">${gateKeys}</div>`}
    <p class="srf-signal" role="status">${note||caption(s)}</p>
    ${ready?`<div class="srf-row">${answers}</div>
     ${s.answer>=0?`<div class="srf-gift">${links}</div>`:''}`:
     `<div class="srf-row">${mode}${forced()?'':key('Step',step(s)?'换回连划':'一步一停','','aria-pressed="'+step(s)+'"')}</div>
     <small>${step(s)?'选好水道，再划一段。漏掉的信会漂回来。':'开船后也能换排。离开这里会自动停船。'}</small>`}
   </div>`
 }
 function block(r){
  const s=state();
  if(r.id==='srfDesk'&&!S.guest)return `<section class="srf" data-gate="${gate(s)}" aria-label="纸船送信">${panel(s)}</section>`;
  if(['srfCord','srfCast','srfMap','srfShoal','srfDesk'].includes(r.id)){
   const i=['srfMap','srfCast'].includes(r.id)?1:2;
   return `<figure class="srf-still"><canvas data-boat="${i}" role="img" aria-label="纸面上的三行水路"></canvas><figcaption>${r.id==='srfDesk'?'回校对席能开这只小船。':a('srfDesk','过道这边缺个撑船的')}</figcaption></figure>`
  }
  if(s.answer<0||!letters.some(([id])=>id===r.id))return '';
  const first=r.id===letters[0][0],note=first?['借你一只撑过两场雨的大伞。我站在门口，看准船头那点红。','不用接到门口。我系好鞋，走到过道一半等你。','那把伞先收起来吧。我打开窗户，正好晒一只鞋。'][s.answer]:'小纸船塞回透明底下了。我拿一根蓝铅笔把最后三个字抄到右下角。笔尖有点钝，问号的尾巴比原来短。';
  return `<aside class="srf-return"><canvas data-weather="${s.answer}" role="img" aria-label="回到过道那边的船"></canvas>
   <div><strong>${first?choices[s.answer][0]:message(s)}</strong><p>${note}</p>${a('srfDesk','回去给另一桌捎句话')}</div></aside>`
 }

 let voyage=null;
 function stop(){
  if(voyage)cancelAnimationFrame(voyage.next);
  voyage=null
 }
 const picture=root=>art(root.querySelector('.srf-water'),224,132);
 function paint(root,s){
  root.dataset.gate=gate(s);
  surface(picture(root),s,0,center(s.lane),step(s))
 }
 function hydrate(el){
  for(const c of el.querySelectorAll('.srf-still canvas,.srf-return canvas')){
   const s=blank();
   if(c.hasAttribute('data-weather')){s.bag=3;s.answer=+c.dataset.weather}
   else{s.turn=+c.dataset.boat;s.travel=230+s.turn*136}
   surface(art(c,224,132),s,0,center(s.lane))
  }
  const root=el.querySelector('.srf');if(!root||S.guest)return;
  paint(root,state());
  root.onpointerdown=e=>{
   if(!e.target.matches('.srf-water')||e.button!==0||state().bag===3)return;
   const r=e.target.getBoundingClientRect(),y=(e.clientY-r.top)*132/r.height;
   const i=Math.max(0,Math.min(2,Math.round((y-57)/28)));
   choose(root,state(),i)
  };
  root.onkeydown=e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||S.guest||state().bag===3)return;
   const s=state(),arrow={ArrowUp:-1,ArrowDown:1}[e.key];
   if(arrow){
    e.preventDefault();e.stopPropagation();
    const n=Math.min(2,Math.max(0,s.lane+arrow));choose(root,s,n);
    if(e.target.dataset.act==='srfLane')focusChoice(root.querySelector('[data-act=srfLane][data-val="'+n+'"]'))
   }else if(e.target.matches('.srf-water')&&['Enter',' '].includes(e.key)){
    e.preventDefault();e.stopPropagation();if(e.repeat)return;
    const b=root.querySelector('[data-act=srfRow],[data-act=srfStart]');
    if(b)action(b.dataset.act,'',b)
   }
  }
 }
 function update(root,s,note){
  root.dataset.gate=gate(s);
  for(const b of root.querySelectorAll('[data-act=srfLane]'))b.setAttribute('aria-pressed',String(+b.dataset.val===s.lane));
  root.querySelector('.srf-signal').textContent=note||caption(s);
  root.querySelector('.srf-boat strong').textContent='过道练习　'+s.bag+'/3';
  root.querySelector('.srf-frag').textContent=message(s);
  root.querySelector('.srf-water').setAttribute('aria-label',caption(s)+(step(s)?'按方向键选排，空格键划一段。':'按方向键选排，空格键开船或暂停。'))
 }
 function choose(root,s,i){
  if(S.guest||here().id!=='srfDesk'||s.bag===3||![0,1,2].includes(i))return;
  S.tasks.srf=s;s.lane=i;update(root,s);
  if(!voyage)paint(root,s);
  persist()
 }
 function refresh(root,s,focus,note){
  stop();
  root.innerHTML=panel(s,note);paint(root,s);
  if(focus)focusChoice(root.querySelector(focus));
  if(root.offsetHeight+6<paper.clientHeight)root.scrollIntoView({block:'nearest'});
  persist()
 }
 function arrive(root,s){
  const caught=s.lane===gate(s);
  s.travel=0;s.turn=(s.turn+1)%route.length;
  if(caught)s.bag++;
  if(s.bag===3){
   refresh(root,s,root.contains(document.activeElement)?'[data-act=srfAnswer]':null);return true
  }
  const signal=caught?'接到了！':'差一点，信又漂回来了。';
  update(root,s,signal+'下一封在'+lanes[gate(s)]+'排。');
  persist();return false
 }
 function cruise(root,s){
  const g=picture(root);
  let t=0,last=performance.now(),y=center(s.lane);
  const trip={next:0},key=root.querySelector('[data-act=srfStart]');voyage=trip;
  key.textContent='停一停';update(root,s);
  function tick(now){
   if(trip!==voyage)return;
   if(!root.isConnected||!key.isConnected||S.tasks.srf!==s||here().id!=='srfDesk'||S.guest){stop();return}
   if(document.hidden||S.hidden||dlg.open||forced()){
    stop();key.textContent='继续开船';persist();return
   }
   if(now-last>=40){
    const dt=Math.min(90,now-last);last=now;t+=dt/1000;
    y+=(center(s.lane)-y)*(1-Math.exp(-dt/80));
    s.travel+=Math.round(dt/3.5);
    if(s.travel>=1000&&arrive(root,s))return;
    surface(g,s,t,y)
   }
   trip.next=requestAnimationFrame(tick)
  }
  trip.next=requestAnimationFrame(tick)
 }
 function action(k,val,btn){
  if(!k.startsWith('srf'))return false;
  const root=btn.closest('.srf');
  if(!root||S.guest||here().id!=='srfDesk')return true;
  const i=Number(val),s=state();S.tasks.srf=s;
  if(s.bag===3){
   if(k==='srfAnswer'&&choices[i]){
    s.answer=i;refresh(root,s,'[data-act=srfAnswer][aria-pressed=true]')
   }
  }else if(k==='srfLane')choose(root,s,i);
  else if(k==='srfRow'&&step(s)){
   if(!arrive(root,s))paint(root,s)
  }else if(k==='srfStart'&&!step(s)){
   if(voyage){stop();btn.textContent='继续开船'}else cruise(root,s);
   persist()
  }else if(k==='srfStep'&&!forced()){
   stop();s.step=!s.step;
   refresh(root,s,step(s)?'[data-act=srfRow]':'[data-act=srfStart]')
  }
  return true
 }
 Q.modules.push({block,hydrate,action,leave:stop})
})();
