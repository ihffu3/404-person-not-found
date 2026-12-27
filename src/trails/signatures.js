(() => {
  'use strict';
  // 迁站互助。会员号只用于这一份自愿登记的互链表，保留前导零。
  function sheet(id,site,title,author,date,text,options){
    Q.page(id,site,title,author,date,text,options);
    return (name,at,line,links=[])=>Q.reply(id,name||author,at,line,{links});
  }
  const thread=sheet('sgnThread','forum','换了论坛，我的签名图怎么跑别人家了','半片晴','2017-07-02 10:26',
    '我就去楼下剪了个刘海。一回来，十几页帖子底下全挂了红灯笼，点一下，进了个教人糊灯的院子。我那只眼镜戴歪的猫呢？',
    {board:'站务互助',tags:'签名图 签名档 签明图 签名土 签名图跑了 签名跑了 签名图片 签名图修复 修复签名图 失效签名图 老签名 旧签名 换了论坛 论坛搬家 迁站 迁站互助 迁战 友情链接 友链 黄猫 红灯笼 眼镜猫 88×31',links:[['sgnDoor','照旧收藏夹走一遍 · 友链第十七格'],['migrate','旧站搬家通知']]});
  thread('折耳朵','2017-07-02 10:31','姐，你在眼镜店那帖回了句「今晚半价」。刚刚有人问我，灯笼也算吗。');
  thread('一寸光','2017-07-02 10:34','破案了。昨晚一下子来了七十多个人，我妈要把竹篾都泡上了。');
  thread('三号机','2017-07-02 10:48','我存过你的地址。图和门牌有一截是一样的，都写着波浪线加你的旧昵称。');
  thread('','2017-07-02 11:09','那昵称是我改掉的。忘了当时谁教我的，改完把浏览器关掉重开两遍。开四遍也没用。');
  thread('重楼','2017-07-02 11:19','先别删。风铃还有一排老友链，断了的那格能翻背面，看当年是几号来换的图。',[['sgnDoor','翻翻第十七格']]);
  thread('小港值班员','2017-07-02 11:27','值班抽屉里有你们这一组。图名都叫招牌，右下角的钢印还能看。',[['sgnAlbum','小港 · 去年的换图底板']]);
  thread('一寸光','2017-07-02 11:41','新名字我挺舍不得的。我把原来的也写出来行吗？',[['sgnLamp','灯棚里那张纸']]);
  thread('重楼','2017-07-02 11:53','你们仨都点过头了，抄在这儿。图归图，进谁家请另看一眼。',[['sgnBook','三张搬家单 · 门牌登记']]);
  thread('','2017-07-02 19:16','放心用。我妹妹说灯笼比我新剪的头好看，我已经跟她绝交到明早八点。');
  thread('折耳朵','2018-02-27 18:13','灯笼还卖吗？去年问价那个小孩攒了半年零花钱，今天来给我看，拿袜子装的。');
  thread('一寸光','2018-02-27 19:47','让他把另一只袜子也带来。搁里头装沙子压住竹篾，小手就腾出来了。',[['sgnLamp','去灯棚给他留个座']]);

  const door=sheet('sgnDoor','home','友情链接第十七格，门牌摘了','重楼','2017-07-01 06:12',
    '这页是从旧首页拆下来的。原先鼠标在图上停一停就有字。我怕哪天连字也掉了，打印出来，在每张小图背后贴了一条。',
    {skin:'pixel',tags:'友链第十七格 友情链接 友情连接 友情链结 友连 友联 断链 失效友链 失效的友情链接 友情链接失效 门牌 签名图 88x31',links:[['sgnKeeper','第十六格 · 去小港找值班员'],['hut3','第十八格 · 保管机房副本的人']]});
  door('三号机','2017-07-01 08:08','第十八格上多了个尖括号。手一抖，给大家表演了半行代码。');
  door('','2017-07-01 08:19','帮你擦了。第十七格的地址里有个波浪，抄出来像根头发，差一点顺手也擦了。');
  door('折耳朵','2017-07-01 19:54','那会儿我们把两只猫挨着存，能让它们尾巴接上。友链上只挂了姐姐的。');
  door('小港值班员','2017-07-02 11:32','底板还在，先照着背签挑出那一张。图床收件夹里多塞了一张别人的。',[['sgnAlbum','找招牌原图']]);
  door('重楼','2017-07-02 12:03','牌子修好了记得点一下。有些人换了图就走，回头一看门把手还拧在邻居家。',[['sgnThread','迁站互助 · 串了门的猫']]);

  const book=sheet('sgnBook','forum','搬家单小抄 · 这三位自己填的','重楼','2017-07-02 11:50',
    '三人来信，都说可以贴。抄了七月一号零点以后的三条，按交单先后排。要带到风铃小屋去的，记得把号码开头那个零也带上。',
    {board:'站务互助',tags:'会员号 改名记录 改明 黄猫 签名档 迁站 迁占 04836 08436 04502',detail:'00:04　04836　一寸光 → 半片晴\n00:11　04502　折耳朵　名字照旧\n00:18　08436　等灯 → 一寸光',links:[['migrate-1','两只黄猫差了几个号'],['sgnThread','回楼主的求助帖']]});
  book('折耳朵','2017-07-02 12:02','中间那张只换了密保。你让我看头像我就得回去问我姐。');
  book('一寸光','2017-07-02 12:06','我填「等灯」老叫人念成等等。刚试了个新名就通过了，那天真巧。');
  book('半片晴','2017-07-02 12:17','我在前头十四分钟。这个名字用了九年，放下的时候倒是很快。');
  book('小港值班员','2017-07-02 12:24','去年的收据印着去年的名字，拿今天的名字去找，只能找到今天的灯笼。');
  book('','2017-07-02 12:38','值班员的号也沿用了好几年。上星期跟我下棋那位还在吗？');
  book('小港值班员','2017-07-02 19:01','你把棋盘留着，周三她才轮过来。我只会摆，马腿那块一直没学明白。',[['sgnKeeper','周三的交班条']]);

  const album=sheet('sgnAlbum','pic','换图底板 · 三张都叫招牌.gif','小港值班员','2016-10-02 14:05',
    '假期有人来换小图，原样收三张。每张宽八十八，高三十一。底板上的 S 字头是独立图号，在小港凭这个取图。改了昵称也一样。',
    {board:'个人网页素材',tags:'独立图号 眼镜猫 签名图 原图 88×31 gif 蓝布袋 灯笼 S16 S17 S71 S-16 S-17 S-71',links:[['help','图床那张贴图问答'],['sgnKeeper','前台的值班抽屉']]});
  album('折耳朵','2016-10-02 14:19','蓝色袋子是我后来照着灰的裁的。第一只扣子缝反了，猫在里头才能扣。');
  album('纸飞机','2016-10-02 14:28','你们两张并排贴，镜脚刚好能搁在袋口。借我做页脚用两天好吗？');
  album('折耳朵','2016-10-02 14:36','好，姐姐也说行。只有一条，别把猫的眼镜扶正，她说歪着才像真的。');
  album('','2016-10-02 16:50','还一张是等灯送的。信封上写「手别使劲」，拆完才看见里头有一圈细竹篾。');
  album('一寸光','2017-07-02 11:35','我是去年寄竹篾的！放信里给你比灯笼的腰有多大，原来这一圈你留到现在。');
  album('','2017-07-02 11:43','正好套在圆珠笔筒上。电脑换过两回，笔筒一直没挪地方。',[['sgnBook','去查七月一日的门牌']]);

  Q.people['小港值班员']={id:'sgnKeeper',ico:'ship',sig:'回形针请夹在左上角。',online:'三班倒，周三留棋盘',
    hobby:'给贴图回信，把寄来的东西装进抽屉',friends:['纸飞机','重楼','半片晴'],avatars:['2008 盛馄饨的白瓷碗','2016 笔筒上的一圈竹篾','2023 小港的条纹灯塔']};
  const keeper=sheet('sgnKeeper','home','值班抽屉第二层，筷子往右挪','小港值班员','2008-05-12 07:52',
    '早班记一笔。昨天，纸飞机贴的馄饨让一辆自行车挤走了，今天开摊头一碗给她补了图。独立图号写在筷子套上，谁上晚班，留神别扔。',
    {skin:'sea',tags:'小港值班员 交班 早饭 馄饨 筷子 贴图问答',links:[['help-1','昨天早饭怎么变成修车了'],['hutplane','去纸飞机家看看']]});
  keeper('纸飞机','2008-05-12 08:01','收到。师傅把蛋皮摆成车轮了，你们是不是聊过？');
  keeper('','2008-05-12 16:21','晚班说没聊过。早班睡觉去了，得等明天。');
  keeper('重楼','2012-01-04 21:10','问你个事，上次签收的年历有十二张吗？我墙上还粘着个三月。');
  keeper('','2012-01-05 07:44','找着了，夹进你的回邮袋里。我们三个人轮着上这个号，你下次找早班就写在信封上。');
  keeper('','2016-10-02 17:03','抽屉第二层往里推不动。有人把一叠招牌压在筷子下面，角都翘了。',[['sgnAlbum','压平以后扫的底板']]);
  keeper('三号机','2017-07-02 11:33','今年轮你们帮忙认门，重楼连个书签都没剩下。',[['sgnDoor','失效的第十七格']]);
  keeper('','2018-03-07 18:40','周三晚班报到。谁用蓝圆珠笔帮我在棋盘上标了「马走日」？擦了半天。');
  keeper('纸飞机','2023-08-16 08:45','筷子套归你们，馄饨归我。今年头回自己包，蛋皮横着切果然能卷出两个轮子。');

  Q.people['半片晴']={id:'sgnLens',ico:'star',sig:'歪一点，看见两个月亮。',online:'打烊前把招牌翻面',
    hobby:'收着给妹妹练手的旧镜架',friends:['折耳朵','一寸光','小港值班员'],avatars:['2008 斜在窗台上的一束光','2017 公用黄猫','2020 戴歪眼镜的黄猫']};
  const lens=sheet('sgnLens','home','借你半扇朝南的窗','半片晴','2017-07-01 00:08',
    '今天起叫半片晴。店里两扇玻璃，妹妹擦的那扇能照见云，剩下一扇留给我。她从来不说我擦得不好，每回都端个盆来，跟我换一边。',
    {skin:'lemon',tags:'半片晴 改名 04836 眼镜猫 黄猫 姐姐',links:[['hutears','负责擦另一扇的那位']]});
  lens('折耳朵','2017-07-01 00:24','两扇你都拿反了。进门看左边，出去看右边，那一片指印就是我按的。');
  lens('','2017-07-02 19:19','今晚我把旧图找回来了。明天把店里那只猫也画上去，画它趴着睡，眼镜架歪。',[['sgnThread','今天跑错门的那一排签名']]);
  lens('一寸光','2018-02-28 18:40','给你送个纸灯罩，贴在你这边窗子上。亮灯能从马路对面看见一只猫。');
  lens('','2020-06-01 21:37','妹妹带着新学徒修我小时候的镜架。左腿短一截，因为那年我们拿它当过画圆的规。');
  lens('折耳朵','2023-08-13 20:07','今天下雨，没擦窗。窗上的纸猫自己把背弓起来了。');

  Q.people['一寸光']={id:'sgnLamp',ico:'moon',sig:'灯穗剪齐了再出门。',online:'天黑以后试灯',
    hobby:'给旧纸灯补篾圈，收各家的糖纸',friends:['半片晴','折耳朵','小港值班员'],avatars:['2016 一截打弯的竹篾','2017 窗下两只小红灯','2021 弯着腰的半只兔子']};
  const lamp=sheet('sgnLamp','home','等灯的棚子 · 进来当心碰头','一寸光','2017-07-01 00:23',
    '刚把「等灯」换成「一寸光」。窗台上有一尺地方，给竹篾和糨糊让一让，刚好剩一寸。我妈说你那是拿胳膊量的吧。',
    {skin:'vinyl',tags:'一寸光 等灯 08436 红灯笼 竹篾',links:[['sgnAlbum','去年寄去小港的灯笼']]});
  lamp('纸飞机','2017-07-02 10:09','顺着眼镜店的帖子来的。请问小灯笼能不能换纸？我攒了一盒玻璃糖纸。');
  lamp('','2017-07-02 10:44','我明白你们怎么来的了！可以换，留一张绿的，我想贴在小兔子眼睛上。',[['sgnThread','走错门的从这儿回去']]);
  lamp('半片晴','2017-07-02 12:29','门口我贴张小纸条，上头两个箭头，一个配镜，一个配灯。');
  lamp('','2018-02-28 16:20','腾了张矮凳，小朋友刚在这里坐了半天。竹圈没弯圆，糊上纸倒像只桃子。');
  lamp('折耳朵','2018-03-02 21:17','小孩提着桃子绕了三条街，袜子里的沙子全从脚趾头那儿漏光了。');
  lamp('','2021-02-26 16:36','他回来帮我看棚了。嫌凳子矮，垫了两个饼干盒，还是撅着屁股。');
  lamp('纸飞机','2023-07-04 10:20','那盒糖纸最后是一红一绿。昨天巷口看兔子，右眼还是薄荷味的。');

  (Q.more['migrate-1']??=[]).push(['sgnThread','隔天，姐姐的签名图跑进别人家了']);
  (Q.more['hut3-5']??=[]).push(['sgnDoor','那一排断掉的友情链接']);


  const residents={
    lens:{to:'sgnLens',name:'半片晴',mark:'HALF SKY',view:'黄猫戴着歪眼镜'},
    ears:{to:'hutears',name:'折耳朵',mark:'EAR BAG',view:'黄猫枕着蓝眼镜袋'},
    lamp:{to:'sgnLamp',name:'一寸光',mark:'LANTERN',view:'夜色里亮着红灯笼'},
    port:{to:'sgnKeeper',name:'小港值班员',mark:'PORT 02',view:'小港的条纹灯塔'},
    pc:{to:'hut3',name:'三号机',mark:'PC  03',view:'三号机的绿色光标'},
    plane:{to:'hutplane',name:'纸飞机',mark:'AIR MAIL',view:'一架飞机穿过云层'}
  };
  const originals=[
    {n:'S-16',art:'ears',who:'折耳朵'},
    {n:'S-71',art:'lamp',who:'等灯'},
    {n:'S-17',art:'lens',who:'一寸光'}
  ];
  const roll=[
    {at:'00:04',uid:'04836',was:'一寸光',art:'lens'},
    {at:'00:11',uid:'04502',was:'折耳朵',art:'ears'},
    {at:'00:18',uid:'08436',was:'等灯',art:'lamp'}
  ];

  function draw(c){
    const k=c.dataset.sgn;
    const {ctx,box,line,pt,dot,poly,star,wire,grad,glow}=art(c,88,31);
    const night='#1e2045',milk='#fffad4';
    if(k==='ears'||k==='lens'){
      const bag=k==='ears',fur='#ffb947',dark='#61283c';
      grad(0,31,...(bag?['#298fbd','#96e8fb','#fff6eb']:['#f07654','#ffc459','#fff2a3']));
      for(let x=0;x<89;x+=6)box(x,27,3,4,bag?'#739de5':'#ff938a');
      const cat=(col,t)=>{
        poly(col,[5+t,17,6+t,3+t,14,8+t,21,8+t,28-t,2+t,29-t,18]);
        dot(17,17,13-t,9-t,col);
      };
      cat(dark,0);cat(fur,1);
      poly('#ff866e',[8,6,12,9,8,11]);poly('#ff866e',[26,5,22,9,26,11]);
      for(const x of [14,17,20])box(x,9,1,x===17?4:2,'#c26435');
      dot(17,21,7,3,milk);
      if(!bag){
        for(const [x,y]of [[11,16],[22,15]]){
          dot(x,y,5,4,night);dot(x,y,4,3,'#8fd7e7');box(x,y-1,2,4,dark);
          line(x-3,y+1,x-1,y-1,milk);pt(x,y-2,milk);
        }
        line(4,15,6,15,night);line(27,14,30,12,night);pt(16,16,night);
      }else{
        for(const x of [12,22]){
          line(x-2,16,x,15,dark);line(x,15,x+2,16,dark);box(x-2,17,3,1,'#f9967f');
        }
        box(5,21,25,7,night);box(4,22,27,5,night);box(5,22,25,5,'#366ec1');
        for(let x=6;x<30;x+=3)box(x,23,2,1,'#99e6fb');
        box(15,22,4,3,milk);pt(16,23,dark);
      }
      box(16,19,2,1,dark);pt(17,20,dark);
      for(const x of [1,29]){
        line(x,18,x+4,19,dark);line(x,21,x+4,20,dark);
      }
      star(32,6,milk,2);
    }else if(k==='lamp'){
      grad(0,31,'#191638','#5d3060','#dd5e55');
      wire(0,0,38,0,5,night);wire(52,0,88,1,4,night);
      for(let x=0;x<88;x+=7){
        const y=23+x%5;box(x,y,6,7,night);box(x+1,y+1,2,2,'#ffac4c');
      }
      function lantern(x,y,s){
        glow(x,y,2*s,'#ffbf4f');line(x,y-s-4,x,y+s+5,milk);
        box(x-3,y-s-1,7,2,night);dot(x,y,s+1,s,'#ad2c3d');dot(x,y,s,s-1,'#ff5c3c');
        dot(x,y,s-2,s-1,'#ff8b3e');dot(x,y,2,s-1,'#ffd665');
        for(let j of [-3,3])line(x+j,y-s+2,x+j,y+s-2,'#e94334');
        line(x-s+1,y,x+s-1,y,'#ffc258');box(x-3,y+s,7,2,night);
        box(x-1,y+s+3,3,3,'#f45341');pt(x+1,y+s+3,milk);
      }
      lantern(8,9,4);lantern(23,15,8);star(34,6,milk,1);
    }else if(k==='port'){
      grad(0,24,'#274586','#5d9cc4','#f5b7a3');grad(24,7,'#15738e','#163062');
      dot(8,8,4,4,milk);dot(10,7,3,3,'#355e97');
      for(let x=0;x<84;x+=5)box(x,24+x%6,3,1,'#82baca');
      poly(night,[4,28,10,25,18,23,24,22,33,27,37,28]);
      poly(milk,[16,25,18,11,24,11,26,25]);
      box(18,14,7,3,'#d84e4d');box(17,20,8,3,'#d84e4d');
      box(16,11,11,2,night);box(18,8,7,3,'#ffce71');box(21,7,1,5,night);
      poly(night,[16,8,21,3,26,8]);poly('#fff7ad99',[25,8,38,5,38,14,25,11]);
      glow(23,10,6,'#ffda5c');star(31,4,milk,1);
    }else if(k==='pc'){
      grad(0,31,'#193451','#277e7f','#142849');
      for(let y=2;y<31;y+=3)box(0,y,88,1,'#214d5b');
      box(3,4,28,22,night);box(4,4,26,20,'#fcdf9e');box(5,5,24,18,'#b8b9a0');
      box(7,6,20,14,'#132b3e');box(8,7,18,12,'#154254');
      line(10,10,13,13,'#8cffb7');line(13,13,10,16,'#8cffb7');box(15,16,6,1,'#8cffb7');
      box(25,21,2,1,'#57f499');box(7,21,9,1,'#807875');
      box(14,24,6,2,'#b1a084');box(10,26,15,1,'#f9e99f');
      wire(30,15,38,26,5,night);star(33,8,milk,2);
    }else{
      grad(0,31,'#3453a7','#87d6ff','#fffcea');
      for(const [x,y] of [[2,13],[8,26],[31,23],[75,29]]){
        dot(x,y,8,3,'#d4f4ff');dot(x+2,y-2,4,3,'#fff');box(x-9,y,18,2,'#fff');
      }
      poly(night,[3,14,34,4,24,25,15,20,11,24,11,18]);
      poly('#fff',[5,14,32,5,12,17]);poly('#bbc9fc',[12,17,32,5,14,19,12,22]);
      poly('#fff9e7',[15,18,32,6,24,23]);line(24,22,28,15,'#da655d');star(9,6,milk,2);
    }
    const x=39;
    box(x,7,46,17,'#1e2045db');box(x,7,46,1,milk);box(x,23,46,1,milk);
    ctx.fillStyle=milk;ctx.textAlign='center';ctx.font='bold 9px monospace';
    ctx.fillText(residents[k].mark,62,19,44);
    line(0,0,87,0,milk);line(0,0,0,30,milk);line(0,30,87,30,night);line(87,0,87,30,night);
  }


  // 背签、图号、门牌可以分头取证。只在本机叠印修复层，不动帖子和作者。
  function state(){
    const data=S.tasks.sgn;
    return !S.guest&&data&&typeof data==='object'&&!Array.isArray(data)?data:{};
  }
  const photo=s=>originals.find(o=>o.n===s.photo);
  const home=s=>roll.find(o=>o.uid===s.uid);
  const canvas=k=>`<canvas width="88" height="31" data-sgn="${k}" role="img" aria-label="${residents[k].view}"></canvas>`;
  function banner(k,caption=''){
    const {to,name,view}=residents[k];
    return `<button type="button" class="sgn-banner" data-go="${to}" aria-label="${caption}${name}的小屋 · ${view}">${canvas(k)}<span>${caption}${name} ↗</span></button>`;
  }
  function chest(head,content){
    return `<section class="sgn-board" aria-label="${head}"><header><b>${head}</b><span>88 × 31</span></header><div class="sgn-body">${content}</div></section>`;
  }
  function receipt(){
    return `<div class="sgn-slip" id="sgnSlip" tabindex="-1"><b>换链回执 · 第 17 格</b><span>2016.10.03　收自「一寸光」</span><span>会员号 <strong>04836</strong>　小港图号 <strong>S-17</strong></span><small>左边镜脚短，请照原样挂。背胶薄，手轻点。</small></div>`;
  }
  function gallery(){
    return chest('本机补页 · 六家连起来了',`<div class="sgn-proof" id="sgnSuccess" tabindex="-1">S-17 的眼镜猫回到 04836「半片晴」门前。点下面的小图串门，原帖照旧留着。</div>
    <div class="sgn-line sgn-gallery">${['lens','ears','lamp','port','pc','plane'].map(k=>banner(k)).join('')}</div>
    <div class="sgn-path">${a('migrate-1','回搬家公告看两只黄猫')}${a('help-1','找纸飞机那碗馄饨')}${a('hut3-5','看三号机的空白行')}${Q.records['rodPost-1']?a('rodPost-1','逛逛当年钓鱼的楼'):''}</div>`);
  }
  const messages={
    slip:'第十七格背后还有当年换图的回执。先把那一格翻过来。',
    image:'门牌和图分开贴。先去小港底板上取一张原图。',
    door:'还缺一张门牌。按回执上的五位数，去搬家单认领新地址。',
    bag:'蓝布袋那张也有黄猫。再核一次图号的末位，袋子这张比眼镜猫早收了一张。',
    lantern:'这盏灯是等灯去年寄来的。核一下底板角上的图号，有两个数字很容易看反。',
    sister:'门开在妹妹店里了。两只公用黄猫差了三百多号，照着回执再看一遍。',
    name:'又进灯棚了！两个年份都有人叫一寸光。看名字旁边的会员号，零也得留着。'
  };
  function issue(s){
    if(!s.stub)return 'slip';
    if(!photo(s))return 'image';
    if(!home(s))return 'door';
    if(s.photo==='S-16')return 'bag';
    if(s.photo==='S-71')return 'lantern';
    if(s.uid==='04502')return 'sister';
    if(s.uid==='08436')return 'name';
    return '';
  }
  function bench(id,s){
    if(S.guest)return '<div class="sgn-info">这是街坊看到的旧页。回校对席可在本机试挂签名。</div>';
    if(s.done&&id==='sgnDoor')return `<div class="sgn-info" id="sgnSuccess" tabindex="-1">第十七格又能点开了。 ${a('sgnThread','去互助帖看六家签名')}</div>`;
    if(s.done)return gallery();
    const im=photo(s),dest=home(s),hasSlip=s.stub;
    const jump=(key,label)=>id===key?`<span>${label}</span>`:a(key,label);
    const report=s.tried?messages[issue(s)]:'';
    const line=im&&dest?'试点小图能检查门牌。都认准了就按「补回签名」。':'翻背签、挑原图、认门牌。每样都能单独查看或重选。';
    const preview=im?(dest?`<button class="sgn-banner" type="button" data-go="${residents[dest.art].to}" aria-label="试点这张图 · 前往${residents[dest.art].name}的小屋">${canvas(im.art)}<span>试点 · ${residents[dest.art].name} ↗</span></button>`:`<div class="sgn-banner">${canvas(im.art)}<span>等着挂门牌</span></div>`):'';
    return `<div class="sgn-desk">
    <b>试挂夹　·　本机留底</b>
    ${hasSlip&&id!=='sgnDoor'?'<div class="sgn-proof">背签　2016 年 · 一寸光　04836　S-17</div>':''}
    <div class="sgn-path">${jump('sgnDoor',hasSlip?'✓ 看背签':'翻失效友链')}${jump('sgnAlbum',im?im.n+' · 换图':'去挑原图')}${jump('sgnBook',dest?dest.uid+' · 换门牌':'去认门牌')}</div>
    <div class="sgn-test">${preview}<div><div id="sgnReport" role="status" tabindex="-1" class="${report?'sgn-oops':''}">${report||line}</div>
    ${b('sgnFix','补回签名','','primary')}</div></div></div>`;
  }
  function directory(s){
    const flip=S.guest||s.stub;
    const gap=`<button type="button" class="sgn-faded" data-act="sgnStub" aria-expanded="${!!s.stub}"><span>×</span> 17 · 图已失效<br>翻看背签 ↺</button>`;
    const middle=s.done?banner('lens','17 · '):flip?'<div class="sgn-faded"><span>×</span> 17 · 旧图失效<br>~一寸光/招牌.gif</div>':gap;
    return chest(s.done?'本机补页 · 友情链接':'旧首页残页 · 友情链接',`<div class="sgn-line">${banner('port','16 · ')}${middle}${banner('pc','18 · ')}</div>${flip?receipt():'<div class="sgn-info">重楼用铅笔在中间那格写了「背面有字」。</div>'}`)+bench('sgnDoor',s);
  }
  function choice(key,val,selected,content){
    if(S.guest||state().done)return `<div class="sgn-tile">${content}</div>`;
    return `<button type="button" class="sgn-tile" data-act="${key}" data-val="${val}" aria-pressed="${selected}">${content}<span class="sgn-tick">${selected?'✓ 已夹好':'夹到试挂夹'}</span></button>`;
  }
  function albumBox(s){
    const tiles=originals.map(o=>choice('sgnPhoto',o.n,s.photo===o.n,
      `${canvas(o.art)}<b>${o.n} · ${o.who}</b><small>${residents[o.art].view}</small>`)).join('');
    return chest('小港收件夹 · 2016.10.02',`<div class="sgn-line">${tiles}</div>`)+bench('sgnAlbum',s);
  }
  function bookBox(s){
    const strip=uid=>!Q.hasIdSamples()?'':'<span class="sgn-notches" aria-hidden="true">'+[...uid].map(n=>'<i style="--slot:'+n+'"></i>').join('')+'</span>';
    const tiles=roll.map(o=>choice('sgnUid',o.uid,s.uid===o.uid,
      `<small>7 月 1 日　${o.at}</small><b>${o.uid}</b>${strip(o.uid)}<span>${o.was} → ${residents[o.art].name}</span>`)).join('');
    return chest('会员互链登记 · 2017',`<div class="sgn-line sgn-roll">${tiles}</div>`)+bench('sgnBook',s);
  }
  const patches={'migrate-1':'ears','help-1':'plane','help-2':'port','rodPost-1':'pc','rodPost-5':'plane','capSign-1':'pc','sgnThread-2':'lamp','sgnThread-9':'lens'};
  function block(r){
    const s=state();
    if(patches[r.id]&&s.done)return `<div class="sgn-added">${banner(patches[r.id])}<div>本机补页　·　${a('sgnThread','看全排签名')}</div></div>`;
    switch(r.id){
      case 'sgnThread':
        return (s.done?'':chest('迁进来的签名 · 2017',`<div class="sgn-test">${banner('lamp')}<div><b>图和门牌都写着旧昵称</b><div>~一寸光/招牌.gif<br>点图会到 ~一寸光</div></div></div>`))+bench(r.id,s);
      case 'sgnDoor':return directory(s);
      case 'sgnAlbum':return albumBox(s);
      case 'sgnBook':return bookBox(s);
      case 'sgnKeeper':return `<div class="sgn-added">${canvas('port')}<div><b>抽屉索引 · 2017 增补</b><div class="sgn-path">${a('sgnDoor','打印的断链页')}${a('sgnAlbum','小港换图底板')}</div></div></div>`;
      case 'hutears':
        if(!s.done&&s.uid==='04502'&&photo(s))return `<div class="sgn-info">试挂落点 · 04502　${a('sgnBook','回去认门牌')}</div>`;
        break;
      case 'sgnLens':
      case 'sgnLamp':{
        const lens=r.id==='sgnLens';
        return `<div class="sgn-added">${canvas(lens?'lens':'lamp')}<div><b>本户招牌　·　${lens?'04836':'08436'}</b><div class="sgn-path">${a('sgnThread','签名互助')}${a('sgnBook','核对新门牌')}${a('sgnDoor','旧友链')}</div></div></div>`;
      }
    }
    return '';
  }
  function action(key,val){
    if(!['sgnStub','sgnPhoto','sgnUid','sgnFix'].includes(key))return false;
    if(S.guest||state().done)return true;
    const s=S.tasks.sgn=state();
    s.tried=false;
    let target='';
    switch(key){
      case 'sgnStub':s.stub=true;target='#sgnSlip';break;
      case 'sgnPhoto':if(!originals.some(o=>o.n===val))return true;s.photo=val;break;
      case 'sgnUid':if(!roll.some(o=>o.uid===val))return true;s.uid=val;break;
      case 'sgnFix':
        if(issue(s)){s.tried=true;target='#sgnReport';}
        else{s.done=true;target='#sgnSuccess';}
    }
    refresh();
    const el=paper.querySelector(target||`[data-act="${key}"][aria-pressed=true]`);
    el?.focus({preventScroll:true});
    el?.scrollIntoView({block:'nearest'});
    if(s.done)notify('六张招牌都能点开了。旧帖下面也补了几张。');
    persist();
    return true;
  }
  Q.modules.push({block,action,hydrate(el){
    for(const c of el.querySelectorAll('canvas[data-sgn]'))draw(c);
  }});
})();

