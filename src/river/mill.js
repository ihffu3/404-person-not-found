// 北门的小戏台。树荫下留了一桌，熄灯后还能回来换一碗。
(()=>{
 'use strict';
 const W=window.QCWorld,{prop,main,button:b,slip,row}=W;
 const layout={
  spawn:[240,237],walk:[21,191,462,252],
  blocks:[[21,191,80,207],[84,191,170,205],[179,191,380,206]],
  spots:{pul:[126,139],knock:[51,136],shade:[200,47],banner:[275,106],dish:[282,177],cook:[403,135],exit:[438,215]},
  approach:{pul:[127,215],knock:[48,218],shade:[174,211],banner:[223,213],dish:[278,221],cook:[399,197],exit:[443,231]},
  zones:{pul:[87,120,166,180],knock:[30,120,69,169],shade:[168,32,232,68],banner:[161,95,277,116],
   dish:[182,172,379,190],cook:[383,111,418,171],exit:[406,198,475,233]}
 };
 function paint(c,s){
  if(s.layer==='front')return;
  W.canteen.live(c,s);
  const {poly,label}=W.ink(c,101);
  poly('#301c3a',407,204,450,204,450,199,474,215,450,232,450,227,407,227);
  poly('#166063',410,206,452,206,452,203,470,215,452,228,452,224,410,224);
  label('天台',432,215,13,'#fff4c0')
 }
 const read=()=>Q.pulley.read();
 const rehearsal=()=>Q.playerDay()==='2023-08-17';
 const welcome=()=>rehearsal()?'明晚才正式唱呢，横幅倒是挂得早。来，今晚先帮我们试一场。':
  '今晚轮到孩子们正式开唱了。梆子响两下，你就把空碗摇上来。';
 function theatre(){
  const n=read().got;
  W.pop('木楼 · 双吊篮',slip(n>=6?'留了最后一碗小圆子。':n>=3?'空碗收齐，餐桌也摆好了。听说孩子们还想再演三场。':
   n?'孩子搭的小楼，借了两只篮子。你来收空碗和调羹，我去楼下等开饭。':welcome())+
   row(main('pulGo',n?'回小楼':'摇双篮'),n?b('pulMeal','看看餐桌'):'',b('game:pul','玩网页版'),b('look:pul','补好的网兜'),n>=3?b('reply:pul','读回信'):''))
 }
 W.handlers.pulGo=()=>Q.pulley.open();
 W.handlers.pulMeal=()=>Q.pulley.open(true);
 W.handlers.pulBlue=()=>{
  if(S.river.scene!=='mill')return;
  W.remember('pulBlue',!W.flags().pulBlue);W.dismiss();W.hud();
  W.note(W.flags().pulBlue?(rehearsal()?'三场试演，明晚还加三场。':'三场正戏，三场加演。'):'蓝布落下，挡住了西晒。')
 };
 W.scenery.mill={layout,paint};
 W.addPlace('mill',{
  title:'北门针织厂',area:6,phase:'dusk',keys:['pul'],
  heading:()=>rehearsal()?'北门针织厂 · 厂庆前夜试演':'北门针织厂 · 八一八纳凉夜',
  date:()=>rehearsal()?'2023 / 08 / 17　傍晚':'2023 / 08 / 18　纳凉夜',
  env:()=>({actorScale:2,phase:read().dish>=2?'night':'dusk'}),
  spots:[
   {id:'pul',label:'双吊篮',story:true,action:theatre},
   prop('knock','小梆子',()=>W.pop('响两下，准备开演',slip('小孩护着木梆子。缺的那颗钉子，昨天已经还回来了。')+
    row(main('pulGo',rehearsal()?'上台试演':'上台开演'),b('page:pulPin','这是花生？'),b('page:cmbBang','以前敲梆子的人')))),
   prop('shade','蓝窗帘',()=>W.pop('二楼的窗帘',slip(W.flags().pulBlue?'最后一场只印了把勺子，旁边画着小圆子。':'一张手绘的节目单，挂在蓝窗帘后头。')+
    row(main('pulBlue',W.flags().pulBlue?'放下蓝布':'拉开蓝布'),b('page:pulTwine','从前还系过什么'),W.road('tailor','去改衣铺织书签')))),
   prop('banner','八一八横幅',()=>W.pop('木楼下的红横幅',slip(welcome())+
    row(main('seek:pul','到双吊篮前'),b('look:pul','看小戏台的帖子')))),
   prop('dish','折叠桌',()=>W.pop('树下 · 折叠桌',slip(read().got?'桌布底下摸得着一个结。对面那人端起碗，跟你碰了碰。':'空座前头放了两双筷子，碗还在楼上。')+
    row(read().got?main('pulMeal','挑一碗'):main('pulGo','去送碗'),b('page:pulTable','谁先坐下来的')))),
   prop('cook','勺柄朝上',()=>W.pop('勺柄朝上 · 厨房门口',slip(read().got>=3?'脚有点酸。再上去一趟，给你端碗甜的。':'热的我来端。劳你看着点楼上的被子。')+
    row(main('pulGo','我去摇篮子'),b('page:pulHole','看他那条围裙'),W.road('screen','去看露天电影')))),
   W.walkTo('roof','回水塔天台')
  ],
  hint(){return read().got>=3?'树下那桌给你留了座。':welcome()}
 })
})();
