(() => {

  'use strict';
  function sheet(id,site,title,author,date,text,options){
    Q.page(id,site,title,author,date,text,options);
    return (name,at,line,links=[])=>Q.reply(id,name||author,at,line,{links});
  }

  const post=sheet('arcNew','forum','网吧高分榜，开水怎么打到三百六的','三号机','2014-12-19 12:13',
    '夜校换鼠标，从讲台下面翻出一张雨棚网吧的高分榜。开水，360 分。借机房的电脑玩了三盘，每回牌都打光，停在 120。开水兄要是在，劳驾教教我，还有两屏藏在哪儿？',
    {board:'电脑互助',tags:'网吧高分榜 网吧排行榜 网吧旧高分榜 网巴高分榜 网吧高分帮 高分榜 高分版 高分帮 排行榜 连连看 开水 360分 三百六 夜校 机房 雨棚网吧 120分',
      links:[['arcPhoto','雨棚网吧 · 原来贴在玻璃下的榜'],['arcRule','鼠标课发过的那张纸'],['arcPlay','重开暖壶桌 · 试试身手'],['hut3-4','负责值日表的人']]});
  post('水塔下','2014-12-19 12:21','楼主试过走外圈没？我室友说多拐一次翻一倍。');
  post('','2014-12-19 12:29','照办了，两拐十分，直着走也十分。跟你室友说，我又吃了一碗凉面。');
  post('路由表','2014-12-19 13:02','下机以前你有没有往右边看？雨棚那家，柜子上摆着一只专门摁小票的东西。');
  post('空格帽','2014-12-19 18:03','有人找开水？我一听见这两个字就想站起来拿杯子。');
  post('图书角','2014-12-19 18:20','那期班借过我的圆印台。来还的人抱了三块湿漉漉的软木头，我怕他把借书卡蹭脏了。');
  post('方孔勺','2014-12-19 22:46','凉面报个桌号，明天我给你过热水。顺带问一句，那张榜上还有一圈咖啡色的印子么？');
  post('','2014-12-20 12:17','有，玻璃往上一抬，焦糖似的，粘掉我半页值日表。');
  post('白线手套','2015-08-17 20:14','今天拍了背面。找个亮堂的地方看，三块圆的都在。',[['arcLeaf','杯底朝上 · 补一张']]);
  post('空格帽','2015-08-18 16:20','不用再跑机房借电脑啦。把上课用的那盘搬到网页上了，白边也能走。别再把饭放凉。',[['arcPlay','上机 · 栖川图标连连看']]);
  post('','2021-10-10 13:05','今天真看见开水本人了。问他打几盘，三个人同时回头。',[['arcVisit','雨棚下面最后一班']]);

  const pic=sheet('arcPhoto','pic','雨棚网吧 · 小黑板刚写满','空格帽','2007-11-17 22:16',
    '门口蓝布棚又积水了。撤下黑板挪地方，趁数字还没蹭花，隔着收银台的玻璃照一张。开水那行我描了三遍，等粉笔干才敢挨着它写别的。',
    {board:'柜台随拍',tags:'网吧 高分榜 雨棚网吧 开水 360分 粉笔 小黑板 旧电脑 暖壶桌 网吧记分牌',
      links:[['arcKey','守柜台的笔筒'],['arcRule','机房鼠标课的规则']]});
  pic('方孔勺','2007-11-17 22:24','玻璃上头那两条白杠是我筷子的影子。你拍归拍，等我把最后一口咽下去。');
  pic('','2007-11-17 22:29','拍了三张，张张你都在吃最后一口。');
  pic('白线手套','2007-11-17 22:46','靠窗的人举着伞，看我手套晾在显示器旁边，说这台机器还认手印。');
  pic('三号机','2014-12-19 12:20','翻到最底下才找着你这张。方便看看黑板下面那一截吗？',[['arcNew','机房里有人问分数']]);
  pic('','2014-12-19 18:14','下面是欠我两块钱的名单，照相前就拿抹布盖住了。你要问分，得看那三只圆东西。');
  pic('方孔勺','2021-10-09 20:13','店里还认得出这块玻璃吗？我拿筷子一比，缺口刚好能搁住一双。');

  const rule=sheet('arcRule','room','夜校机房鼠标课 · 一次点一张','图书角','2007-11-05 16:04',
    '晚班练单击。先点一张，再点一张相同的。线沿着空处走，只拐直角，最多两次。四周白边也算路。老师把秒针藏起来了，先把手放松。',
    {board:'旧课件',tags:'机房夜校 夜校机房 鼠标课 电脑课 图标配对 两次转弯 练鼠标 单击 双击 连连看 暖壶桌',
      detail:'一张桌面六列四排，每样四枚。消去一对得十分。点错不扣，一桌共一百二十分。认错了再点原图可以放下。\n遇到死局，只挪没收起来的图，桌上的分照留。演示用的小灯不计次数，点亮一对会把走法也照出来。'});
  rule('白线手套','2007-11-05 21:11','双击老不成，单击也不成。刚把手悬空，两根指头就一块往下掉。');
  rule('方孔勺','2007-11-05 21:20','楼上先把手套拽下来啊！！');
  rule('空格帽','2007-11-06 09:47','得到同意了，挪一份到雨棚。夜里换班的人错过一堂，收工来补。暖壶边留台机子。');
  rule('图书角','2007-11-06 16:20','你记住下面那条白边。我拿裁纸刀时手快，第一沓纸都少印一条路。');
  rule('路由表','2015-08-17 19:56','拿这个教小孩看球路试试。有个小朋友把拍子贴墙走了一圈，说教练，有空。',[['labWind-3','夜校球桌下的新学员']]);
  rule('空格帽','2015-08-18 16:15','从旧盘里翻出来的就这一桌。软盘角上还刻着个放反的小锁。',[['arcPlay','自己点一桌看看']]);

  const play=sheet('arcPlay','room','栖川图标连连看 · 暖壶桌','空格帽','2015-08-18 16:08',
    '鼠标线顺着桌沿垂下来，先挑两张一样的。沿空位走，最多转两个直角，边框也能绕。上课铃响就去，回来认准自己的杯垫。',
    {board:'机房游艺',tags:'连连看 栖川连连看 图标连连看 连连坎 连连砍 连连侃 连连刊 联联看 连连看看 练练看 消消看 图标配对 连线消除 配对游戏 益智小游戏 夜校 网吧高分榜 暖壶桌',
      links:[['arcRule','原讲义 · 走线和计分'],['arcNew','谁能拿三百六'],['labWind-3','球桌边那几个人']]});
  play('三号机','2015-08-18 16:23','报个错，第一排第三张那盏灯老是自己松开。\n回来改帖。看见你那条线了，我来回点的是同一盏……');
  play('图书角','2015-08-18 16:44','两两挨着也能接。不用专为拐弯绕路，老师数分只数消了几对。');
  play('方孔勺','2015-08-18 20:54','最后两张隔了整张桌面，伸手想推近点，把桌上的椒盐瓶推倒了。');
  play('白线手套','2015-08-18 22:03','有一回我把四只壶拆成两边，越看越挤。换个座次就成，原先八十分还在。');
  play('','2015-08-19 10:12','给灯添了条亮线，绕到外沿也能看清。从最上排出去的，先别往下找。');
  play('路由表','2021-10-09 20:24','你们的杯垫我拿去垫球桌了。小个子那位说不许压坏上面的图，叫我翻过来垫。',[['arcLeaf','看一眼压着的那一面']]);

  const leaf=sheet('arcLeaf','pic','暖壶旁那三只杯垫，今天翻过来了','白线手套','2015-08-17 20:07',
    '旧柜台搬出来，开水瓶底下粘着三块软木板。拿湿布焐了一会儿才揭得开。底下各夹着一张上机小票，三张的右上角都写着一百二十。',
    {board:'柜台随拍',tags:'杯垫 开水 热水瓶 上机小票 网吧计分 120分 360分 高分榜',
      detail:'第一只红球拍，11 月 6 日，纸上有半个面碗的油圈。第二只台灯，11 月 12 日，纸边粘着棉纱。第三只软盘，11 月 17 日，背面写着收银台要换零钱。',
      links:[['arcPhoto','最早的黑板照片'],['arcNew','赶紧回帖告诉三号机'],['arcGlove','那副棉纱手套']]});
  leaf('三号机','2015-08-17 20:17','我按天数了三遍。开水兄这十一天里换过三样活儿？');
  leaf('方孔勺','2015-08-17 20:35','头一张归我。那晚店里煮了太多面，我拿了三副筷子上楼，自己坐在暖壶边。');
  leaf('','2015-08-17 20:42','带棉纱的给我留着，仓库夜班的车刚把我放门口，袖口还有一根。');
  leaf('空格帽','2015-08-17 21:12','最底下那张我的。黑板上有些写网名，有些写桌名。夜班的总赶不上机房开门，老师说可以分开补，三个人齐了给他报一声。开水是靠瓶子的那张桌，谁补完就往那一行添。');
  leaf('三号机','2015-08-17 21:23','当年我还给开水留过一封拜师信，夹到饮水机下面去了。你们倒有一个人回我呀。');
  leaf('方孔勺','2015-08-17 21:44','回了，写在面馆菜单最下面。你来只看第一行，要大碗。',[['arcSpoon','现在给你挪到上面']]);

  const visit=sheet('arcVisit','forum','雨棚网吧交钥匙，三把椅子还留着','方孔勺','2021-10-09 19:59',
    '雨棚换了好多回布，玻璃柜里还留着三道圆印子。明天房东来收钥匙。我把当年那张菜单带来，想回来上最后一节课的，自己带双筷子。',
    {board:'本地茶馆',tags:'网吧关门 老网吧 雨棚网吧 夜校 开水 师徒 暖壶桌',links:[['arcLeaf','柜子里那三张小票'],['arcPlay','机房那一桌还能开']]});
  visit('空格帽','2021-10-09 20:07','你们谁来得早，帮我按一下门。我两只手抱着主机，脚尖只够踢门底下那道铁皮。');
  visit('白线手套','2021-10-09 20:14','我在。门从外面拉，我刚站里面推半天，隔着玻璃看你一直冲我使眼色。');
  visit('路由表','2021-10-09 20:32','有张椅子矮一截。底下那块木头我先拿回来，球桌今天没它老往一边跑。');
  visit('三号机','2021-10-10 11:37','到了。墙角那只热水瓶还有人要吗？我昨天特地把拜师信重写了一份。');
  visit('','2021-10-10 12:12','瓶胆早碎了，塞信正好。你把人齐了再开饭改成坐齐了就开饭，我们仨都到了。');
  visit('空格帽','2021-10-10 12:26','三个人挤在一把椅子后头教他走外沿。教了两遍，他说师父们，你们谁把线从我椅子腿底下拽出来。');
  visit('三号机','2021-10-10 12:48','学会了。先替面馆把菜单翻过来，下回从末尾那行点。',[['arcNew','这件事我问了七年']]);

  Q.people['空格帽']={id:'arcKey',ico:'pc',sig:'键帽放好，回头还得扣上。',online:'晚班换零钱时',hobby:'把坏键帽攒成一小罐，给柜台写小程序',
    friends:['三号机','白线手套','方孔勺'],avatars:['2007 蓝布雨棚','2014 一枚回车键','2021 交回去的铜钥匙']};
  const cap=sheet('arcKey','home','柜台的笔筒里有一串空格键','空格帽','2007-10-21 14:06',
    '雨棚下第一天看店。把新键盘拆开洗了，才知道中间那根长键底下有钢丝。我拿自动铅笔去捅，结果笔芯也住下了。',
    {skin:'pixel',tags:'雨棚网吧 收银台 键帽 空格键 电脑 机房'});
  cap('方孔勺','2007-10-21 14:22','下来借双筷子吧，洗过的搁左边，右边那双叫我削成了两把小铲子。');
  cap('','2007-11-05 22:06','替夜校写的配对小游戏交卷。老师从我画的台灯下面看出只板凳，说画得很有生活。',[['arcRule','借去上鼠标课']]);
  cap('','2014-12-19 18:24','有人在论坛问我的小程序。翻了三个抽屉才想起来，备份塞在一只拆空的音箱里。',[['arcNew','来问分数的人']]);
  cap('','2015-08-18 16:49','喇叭罩拿下来了。软盘装进去时还贴了张纸，写着「这里没有盘」，我看了半天才敢翻。');
  cap('','2021-10-10 15:48','最后一把钥匙交了，留下一盒旧键帽。家里小孩拿去给一排玩具车装车牌，最长那辆叫空格。',[['arcVisit','交钥匙前那顿饭']]);

  Q.people['白线手套']={id:'arcGlove',ico:'star',sig:'右手留一根线头，好找。',online:'仓库夜班的车回来以后',hobby:'理货，给货架贴大字',
    friends:['方孔勺','空格帽','图书角'],avatars:['2007 一团棉纱','2015 手写收货单','2021 第一本上机证']};
  const glove=sheet('arcGlove','home','这双左手的又和谁换了','白线手套','2007-11-04 22:27',
    '下工从口袋里翻出两只左手套。明天头回去夜校上电脑课，我坐得靠左一点，看看能不能把右边那只认回来。',
    {skin:'star',tags:'仓库夜班 电脑课 手套 机房',links:[['arcSpoon','借我手套烫碗的人']]});
  glove('方孔勺','2007-11-04 22:43','帮你找着了。晾在汤锅边，明天你闻着味来就行。');
  glove('','2007-11-12 23:12','今晚上消到最后是两盏小台灯。屏幕暗下来，看见玻璃上我自己一脸油光，像灯还开着。');
  glove('','2014-12-20 22:25','现在每天往电脑里点两百六十来次，纸箱按花色分开，算下来我手底下真是进步了。');
  glove('','2015-08-17 20:10','翻柜子把压了好几年的软木板搬出来。印子全在玻璃上，湿布拧了四条。',[['arcLeaf','擦干才敢拍照']]);
  glove('','2021-10-10 14:05','今天的课我也能上去讲两句了。才把手一举起来，三号机叫我把手套先摘了。');

  Q.people['方孔勺']={id:'arcSpoon',ico:'cabbage',sig:'怕烫的先夹最上头那根。',online:'面馆最后一桌结完账',hobby:'在旧菜单背后记认得的图标',
    friends:['白线手套','空格帽','三号机'],avatars:['2007 漏勺边的小孔','2014 两双筷子','2021 菜单背面']};
  const ladle=sheet('arcSpoon','home','大碗那行底下，给你留了个座','方孔勺','2007-10-21 13:53',
    '店里添了台旧电脑，收钱的教我摁小图开账本。我想试一次，点开了隔壁新送的菜单，又多一张纸得抄。',
    {skin:'lemon',tags:'菜单 面馆 开水 网吧 晚班 下机'});
  ladle('空格帽','2007-10-21 14:28','账本今天没来开工。那张菜单是你自己早上叫我搁到中间的，桌上太乱，先从它认起。');
  ladle('','2007-11-06 22:01','今晚先赢了一桌。老板说练快了能把收钱那位换下来，我还得学怎么把围裙解得快点。');
  ladle('','2014-12-20 12:49','三号机来吃面，要大碗，菜单最后那行都被他拇指压住了。');
  ladle('','2015-08-17 21:53','最上头这几个字给三号机。想学开水的打法，先找两个人，把三把椅子靠紧些。',[['arcLeaf','桌上的杯垫也带着']]);
  ladle('三号机','2015-08-18 12:50','看到了。明天我先帮你刷三只碗，缺人的时候算我一个。');
  ladle('','2021-10-10 15:27','今天真让他把碗洗了。头两只擦干排一块，第三只搁碗柜外边。他说，凑不成对呀。');

  (Q.more['hut3-4']??=[]).push(['arcNew','值日表粘住了一张网吧高分榜']);
  (Q.more['labWind-3']??=[]).push(['arcPlay','教练拿来练球路的图标连连看']);
  for(const id of ['arcPhoto','arcLeaf'])Q.covers[id]=()=>Q.coverCanvas('data-arc="'+id+'"',312,130);

  const names=['红球拍','黄台灯','紫软盘','青暖壶','小电脑','渡船'];
  const first=[0,0,1,2,3,1, 4,5,4,2,3,5, 2,1,0,4,1,5, 2,3,0,4,5,3];
  const index=i=>Number.isInteger(i)&&i>=0&&i<24;
  const xy=i=>[i%6+1,Math.floor(i/6)+1];
  const at=i=>'第'+(Math.floor(i/6)+1)+'排第'+(i%6+1)+'列';
  const count=b=>b.filter(x=>x>=0).length;

  // 每条合法折线的中段都在某一行或某一列。把棋盘外沿的空行、空列也算上。
  function path(board,i,j){
    const p=xy(i),q=xy(j),[x,y]=p,[u,v]=q;
    const routes=[[p,q],[p,[u,y],q],[p,[x,v],q]];
    for(let a=0;a<=7;a++)if(a!==x&&a!==u)routes.push([p,[a,y],[a,v],q]);
    for(let a=0;a<=5;a++)if(a!==y&&a!==v)routes.push([p,[x,a],[u,a],q]);
    let result=null,cost=Infinity;
    outer:for(const route of routes){
      let length=0;
      for(let k=1;k<route.length;k++){
        let [a,b]=route[k-1];
        const [c,d]=route[k];
        if((a===c)===(b===d))continue outer;
        while(a!==c||b!==d){
          a+=Math.sign(c-a);b+=Math.sign(d-b);length++;
          if(k===route.length-1&&a===c&&b===d)break;
          if(a>0&&a<=6&&b>0&&b<=4&&board[(b-1)*6+a-1]>=0)continue outer;
        }
      }
      if(length<cost){cost=length;result=route;}
    }
    return result;
  }
  function legal(board){
    for(let i=0;i<24;i++)if(board[i]>=0){
      for(let j=i+1;j<24;j++)if(board[i]===board[j]&&path(board,i,j))return [i,j];
    }
    return null;
  }
  function take(list){return list.splice(Math.floor(Math.random()*list.length),1)[0];}
  function arrange(board){
    // 顶端的两张总能从上沿接通。按可消顺序配牌，一列剩牌的情形直接连相邻两张。
    const pairs=[],piles=Array.from({length:6},()=>[]);
    for(let n=0;n<6;n++){
      for(let t=board.filter(x=>x===n).length;t>0;t-=2)pairs.push(n);
    }
    board.forEach((n,i)=>{if(n>=0)piles[i%6].push(i);});
    const next=board.slice();
    while(pairs.length){
      const choices=piles.filter(x=>x.length);
      const firstPile=take(choices),i=firstPile.shift(),j=(choices.length?take(choices):firstPile).shift();
      next[i]=next[j]=take(pairs);
    }
    return next;
  }
  function valid(board){
    return Array.isArray(board)&&board.length===24&&board.every(n=>Number.isInteger(n)&&n>=-1&&n<6)&&
      names.every((_,k)=>[0,2,4].includes(board.filter(n=>n===k).length));
  }
  function read(){
    const raw=S.guest?{}:S.tasks.arc||{};
    const wins=Number.isSafeInteger(raw.wins)&&raw.wins>0?raw.wins:0;
    const board=valid(raw.board)&&(wins||count(raw.board))?raw.board.slice():first.slice();
    const sel=index(raw.sel)&&board[raw.sel]>=0?raw.sel:-1;
    const skin=wins&&Number.isInteger(raw.skin)&&names[raw.skin]?raw.skin:3;
    const okay=(pair,removed)=>Array.isArray(pair)&&pair.length===2&&pair.every(index)&&pair[0]!==pair[1]&&
      board[pair[0]]===board[pair[1]]&&(board[pair[0]]<0)===removed&&path(board,...pair);
    const hint=okay(raw.hint,false)?raw.hint:null;
    const last=okay(raw.last,true)?raw.last:null;
    return {board,sel,wins,skin,hint,last,msg:raw.msg};
  }

  const tiles=[];
  function motif(n){
    if(tiles[n])return tiles[n];
    if(n===4||n===5)return tiles[n]=jewel(n===4?'pc':'ship');
    const {c,box,dot,pt,line,poly}=art(null,24,24),dark='#352743';
    const square=(x,y,w,h,fill)=>{box(x,y,w,h,dark);box(x+1,y+1,w-2,h-2,fill);};
    if(n===0){
      line(4,17,14,7,dark,4);line(5,17,14,8,'#f8b058',2);
      dot(15,9,7,7,dark);dot(15,9,6,6,'#b93451');dot(15,8,6,5,'#ee504d');
      box(12,5,5,1,'#ffbb89');box(11,6,2,2,'#fff0aa');
      line(8,12,12,16,dark);line(8,13,11,16,'#f6df9a');
      dot(18,19,3,3,dark);dot(18,19,2,2,'#f4cc83');box(17,18,2,2,'#fff');
    }else if(n===1){
      line(10,18,5,11,dark,3);line(5,11,12,5,dark,3);
      line(11,19,6,12,'#f8bf38');line(6,12,13,6,'#ffe653');
      square(4,10,5,5,'#ff8d44');square(4,18,14,4,'#fea535');
      box(6,18,9,1,'#ffe85e');box(6,19,5,1,'#fff8d1');
      dot(15,10,4,4,dark);dot(15,10,3,3,'#fff68c');
      poly(dark,[9,10,12,3,17,3,21,11,9,11]);poly('#ffb833',[10,10,13,4,16,4,19,10]);
      box(12,8,7,2,'#ffe25c');box(13,5,1,4,'#fff693');box(10,10,11,1,dark);
      line(19,13,21,15,'#d48d21');box(14,15,1,2,'#d48d21');
    }else if(n===2){
      square(3,3,18,18,'#7656bf');box(4,4,1,14,'#cfaaff');box(19,5,1,14,'#533f8e');
      square(7,3,10,8,'#dbd5ee');box(12,4,3,6,dark);box(8,4,3,1,'#fff');
      square(6,12,12,9,'#fff6dd');box(7,13,10,2,'#f68479');box(8,16,6,1,'#856c9c');
      box(8,18,8,1,'#aa90b2');pt(4,19,dark);pt(19,19,'#fff');
    }else{
      square(13,7,8,11,'#d19958');box(15,9,4,7,dark);box(15,10,3,5,'#fff3da');
      square(7,2,8,6,'#ab5c3c');box(8,3,6,1,'#ffdd9c');square(6,5,10,4,'#efc36d');
      square(4,8,14,13,'#1d8279');box(5,9,9,11,'#43c5a8');box(6,9,1,10,'#a0ffdb');
      box(4,19,14,3,dark);box(5,20,12,1,'#f7c86e');box(5,10,12,1,'#278a78');
      dot(11,15,3,3,'#ffebae');box(10,14,3,3,'#e47854');pt(11,15,'#fff');
    }
    return tiles[n]=c;
  }
  function coaster(ctx,x,y,n){
    const g=art(null,72,72),{box,dot,pt}=g;
    dot(36,38,33,32,'#694033');dot(36,35,33,32,'#a76142');dot(36,35,32,31,'#ffe2a2');
    dot(36,35,30,29,'#dd9f64');dot(36,35,25,24,'#945242');dot(36,35,24,23,'#ffe8ae');
    for(let j=0;j<175;j++){
      const X=(j*31)%65-32,Y=((j*17+j*j)%63)-31;
      if(X*X+Y*Y<920)pt(X+36,Y+35,j%2?'#8d503838':'#fff2ca8a');
    }
    for(const a of [9,61]){box(a,33,2,4,'#fff4c5');box(34,a-1,5,1,'#fff4c5');}
    g.ctx.drawImage(motif(n),16,15,40,40);
    ctx.drawImage(g.c,x,y);
  }
  function cabinet(c,leaf){
    const {ctx,box,dot,grad,line,poly,star,pt,glow}=art(c,312,130);
    function caption(x,y,str,col,size=12){
      ctx.font='bold '+size+'px "Microsoft YaHei", sans-serif';ctx.fillStyle=col;ctx.fillText(str,x,y);
    }
    if(leaf){
      grad(0,130,'#af6245','#59383c');
      for(let k=0;k<10;k++){
        box(0,14*k,312,1,'#542f36');box(0,14*k+1,312,1,'#e78a59');
        for(let j=0;j<5;j++)box((67*j+13*k)%306,14*k+3+(j*3+k)%9,14+4*j,1,'#f7a26935');
      }
      for(let k=0;k<3;k++){
        const x=12+k*100;
        dot(x+42,67,41,30,'#43263877');coaster(ctx,x+8,4+(k%2)*6,k);
        box(x+5,73,80,51,'#41253488');box(x,70,82,50,'#fff0c6');box(x,70,82,2,'#fffae3');
        const code=['11.06','11.12','11.17'][k];
        caption(x+6,85,code,'#634046');caption(x+50,85,'120','#af3d30',14);
        for(let j=0;j<12;j++)box(x+6+6*j,90,3,1,'#b7856c');
        for(let j=0;j<3;j++)box(x+6,97+j*6,27+(k+j*2)%4*9,2,'#c39b7b');
        for(let j=0;j<17;j++)box(x+7+j*4,118,2,2,'#905147');
        if(k===0){
          dot(x+58,106,13,9,'#ba67205c');dot(x+58,105,11,8,'#ffedc9');
          box(x+56,95,11,7,'#fff0c6');
        }else if(k===1){
          for(let a=0;a<4;a++)line(x+53+a*3,111,x+71-a,91,'#b79c74');
          line(x+50,114,x+62,95,'#fff');
        }else caption(x+44,110,'零钱','#bd6759');
      }
      return;
    }
    grad(0,92,'#34345e','#6a6aa0','#b68db1');
    for(let j=0;j<23;j++){
      const x=j*15,y=24+(8*j)%36;
      box(x,y,14,85,'#433e60');
      for(let k=y+4;k<85;k+=8)box(x+3,k,5,3,k%3?'#6e70ac':'#f8aa66');
    }
    for(let j=0;j<70;j++){
      const x=(j*67)%316,y=(j*31)%80;
      line(x,y,x-2,y+5,'#aeccf778');
    }
    for(let j=0;j<14;j++){
      const x=j*24;
      box(x,0,24,12,j%2?'#32699d':'#4a84b7');dot(x+12,12,12,6,j%2?'#2f628d':'#4578a8');
      box(x,0,24,2,'#7d9bcc');box(x,10,24,1,'#b2d8ed');
      if(j%3===1)box(x+10,20,2,4,'#d1eff4');
    }
    box(0,85,312,45,'#8d5048');box(0,85,312,6,'#db8964');box(0,87,312,2,'#ffdf9f');
    for(let x of [29,215,301]){box(x,18,6,68,'#362c48');box(x+1,18,2,68,'#835566');}
    poly('#29233c',[225,58,247,39,263,34,280,37,301,56,225,58]);
    poly('#db6b64',[228,56,248,40,262,36,281,40,298,55,228,56]);
    poly('#ffa565',[247,55,262,36,273,56]);line(262,32,262,67,'#291b39',2);
    dot(271,64,8,8,'#271e37');dot(272,81,12,16,'#271e37');line(250,71,262,65,'#271e37',3);
    box(15,33,65,53,'#382841');box(17,34,61,50,'#dfb790');box(17,34,51,47,'#fbe2b4');
    box(22,38,42,34,'#624257');box(24,40,38,30,'#556ba0');box(24,40,38,7,'#bac9ec');
    for(let k=0;k<4;k++)box(27+k*7,50,5,5,['#e8877d','#ffe27b','#c7a4e9','#70c494'][k]);
    for(let k=0;k<5;k++)box(70+k*2,48,1,17,'#97654c');
    box(54,76,6,2,'#609c68');glow(42,59,42,'#dffcff35');box(25,85,46,3,'#593448');
    poly('#513344',[15,91,72,91,86,104,7,104]);poly('#f9cca1',[16,92,71,92,83,102,10,102]);
    for(let y=94;y<101;y+=3)for(let x=18;x<74;x+=5)box(x,y,4,2,'#986052');
    box(99,24,116,76,'#462433');box(100,25,113,73,'#cb8755');box(103,29,107,66,'#265555');
    box(105,31,103,62,'#244242');caption(118,49,'雨棚  ·  高分榜','#fff6cd',12);
    line(112,55,200,55,'#e0e6bf');caption(114,79,'开水','#ffdf8a',17);caption(164,80,'360','#ffdf8a',21);
    box(175,91,15,3,'#fff3d1');box(191,91,7,3,'#f8be98');
    box(200,95,91,15,'#e2b696');box(208,98,45,2,'#b17f75');box(219,103,69,4,'#fdd3b0');
    ctx.drawImage(motif(3),224,52,58,58);
    for(const j of [0,5])line(170+j,130,233+j,103,'#ffe9c179',2);
    for(let y of [110,113,121])box(0,y,312,1,'#e89d7f80');
    box(6,114,93,15,'#462439');caption(12,126,'07.11.17    22:10','#ffca70',11);
    star(87,106,'#fff5c5');star(291,82,'#fff5c5');pt(300,82,'#fff5c5');
  }
  function drawTrace(c,s){
    const {line,dot}=art(c,320,240);
    const pair=s.hint||s.last;
    if(!pair)return;
    const route=path(s.board,...pair).map(([x,y])=>[40*x+20,40*y+20]);
    for(const [color,width] of [['#483352',6],[s.hint?'#faab21':'#4befdc',3]]){
      const off=Math.floor(width/2);
      for(let j=1;j<route.length;j++){
        const [x,y]=route[j-1],[u,v]=route[j];
        line(x-off,y-off,u-off,v-off,color,width);
      }
      for(const [x,y] of route)dot(x,y,off+2,off+2,color);
    }
    for(const [x,y] of route)dot(x,y,2,2,'#fffede');
  }
  function lesson(c,inked){
    const {ctx,box,line,dot}=art(c,264,65);
    box(0,0,264,65,'#e5efe7');
    for(let x=0;x<264;x+=8)box(x,0,1,65,'#ceddd9');
    for(let y=0;y<65;y+=8)box(0,y,264,1,'#ceddd9');
    first.slice(0,6).forEach((n,i)=>{
      const x=14+i*40;
      box(x,23,36,36,'#61494a');box(x+1,24,34,34,'#fff4ce');
      ctx.drawImage(motif(n),x+2,25,32,32);
    });
    if(!inked)return;
    line(111,10,231,10,'#b52638',2);
    for(const x of [112,232]){
      line(x-1,10,x-1,36,'#b52638',2);dot(x,11,3,3,'#b52638');
      dot(x,37,4,4,'#b52638');dot(x,37,2,2,'#fff6a7');
    }
  }

  const keepsakes=[
    '球拍底下压着半行菜单。三号机问了半天，终于知道「加葱免钱」在背面。',
    '台灯照出来一小截棉纱。白线手套拿它给借书卡穿了个穗。',
    '软盘上那把小锁一直朝外。空格帽说，来不及画好，老师就要交卷。',
    '暖壶的塞子有点松，刚一挪开，里面掉出来一封拜师信。',
    '小电脑下面贴着两只脚垫。三号机把另外两只借给了球桌。',
    '渡船的窗户涂成三格，方孔勺在每一格里画了一碗面。'
  ];
  const tile=(n,mat=false)=>`<canvas data-arc="${mat?'mat':'tile'}" data-code="${n}" width="${mat?72:24}" height="${mat?72:24}" aria-hidden="true"></canvas>`;
  function mat(s,which){
    if(!s.wins)return '';
    const choice=which==='arcPlay';
    const after={
      'hut3-4':'三号机把值日表抬起一个角。你这只也垫在这儿，水印子别再洇到下个月去。',
      'labWind-3':'路由表低下头量了量。行，这回连球网架子也能垫平了。',
      arcVisit:'方孔勺又去捞了一只碗。人多一位，师父倒有三位，谁来盛汤？',
      arcNew:'三号机在本子边上添了一行。暖壶边又坐了一个人，一桌还是一百二。',
    };
    return `<aside class="arc-mat" aria-label="本机收藏的暖壶桌杯垫"><div class="arc-kept">${tile(s.skin,true)}
      <div><b>本机留念 · ${names[s.skin]}杯垫</b><div>${choice?keepsakes[s.skin]:after[which]}</div></div></div>
      ${choice?`<div class="arc-pick" role="group" aria-label="换杯垫花样">${names.map((name,i)=>`<button type="button" data-act="arcPin" data-val="${i}" aria-pressed="${i===s.skin}" aria-label="换成${name}杯垫" title="${name}">${tile(i)}</button>`).join('')}</div>
        <div class="arc-links">${a('hut3-4','到值日表下看看')}${a('labWind-3','拿去垫球桌')}${a('arcVisit','带到交钥匙那天')}</div>`:a('arcPlay','换杯垫花样 · 再开一桌')}</aside>`;
  }
  function gameText(s,left,stuck){
    if(S.guest)return '游客可以看样盘和走法。回到自己的档案就能上机。';
    if(!left)return '桌上收干净了！一次收齐就是 120 分。柜台让你挑只杯垫。';
    if(stuck)return '没路了。点「重排余牌」挪一挪，空位和分数都会留下。';
    if(s.msg==='different')return '两张图不一样。原样放回去了，再挑一对。';
    if(s.msg==='blocked')return '图对了，线绕不过去。试试别的一对，或点小灯看看。';
    if(s.msg==='mixed')return '空位都留着，图标换了座次。';
    if(s.msg==='put')return '放回去了。可以重新挑一张。';
    if(s.hint){
      const [i,j]=s.hint;
      if(s.hint.includes(s.sel))return '选好了'+names[s.board[i]]+'，再点'+at(i===s.sel?j:i)+'。';
      return '小灯照着'+names[s.board[i]]+'，'+at(i)+'和'+at(j)+'。';
    }
    if(s.sel>=0)return at(s.sel)+'的'+names[s.board[s.sel]]+'。再点一下原图就能放下。';
    if(s.last){
      const route=path(s.board,...s.last);
      return '收起一对，得 10 分。'+(route.some(([x,y])=>!x||x===7||!y||y===5)?'这次借了外沿。':(['直着连就行。','转了一个弯。','刚好两个弯。'][route.length-2]));
    }
    return '点两张相同的图。四周的浅色边也能走。';
  }
  function game(s){
    const left=count(s.board),stuck=left&&!legal(s.board),score=(24-left)*5;
    const tilesHTML=s.board.map((n,i)=>{
      if(n===-1)return '<span class="arc-gap"></span>';
      const title=at(i)+' · '+names[n];
      if(S.guest)return `<span class="arc-show" role="img" aria-label="${title}">${tile(n)}</span>`;
      return `<button type="button" data-act="arcCell" data-val="${i}" class="arc-cell${s.hint?.includes(i)?' arc-hint':''}" aria-pressed="${s.sel===i}" title="${title}" aria-label="${title}">${tile(n)}</button>`;
    }).join('');
    const panel=left||S.guest?`<div class="arc-surface"><div class="arc-tiles" role="group" aria-label="六列四排的暖壶桌">${tilesHTML}</div>
      <canvas width="320" height="240" data-arc="trace" aria-hidden="true"></canvas></div>`:
      `<div class="arc-bill"><strong>暖壶桌 · 上机小票</strong><span>12 对 × 10 分</span><b>120</b><span>本机打完了 ${s.wins} 桌</span>${a('arcLeaf','和当年的三张小票比一比')}</div>`;
    const controls=left?(stuck?'':b('arcHint','点小灯','','arc-key'))+b('arcMix',stuck?'死局 · 重排余牌':'重排余牌','','arc-key') :b('arcReplay','再开一桌','','arc-key');
    return `<div class="arc-bar"><strong>雨棚　暖壶桌</strong><span>余 ${left/2} 对</span><b>${score} 分</b></div>
      ${panel}
      <div class="arc-bottom">
        <div class="arc-status">${gameText(s,left,stuck)}</div>
        ${S.guest?'':`<div class="arc-tools">${controls}<span>${left?'不限时 · 每对 10 分':'这只杯垫归你了'}</span></div>`}
        ${left&&!S.guest?'<div class="arc-help">方向键移位，回车选图。小灯和重排都不扣分。</div>':''}
      </div>${mat(s,'arcPlay')}`;
  }
  function block(r){
    switch(r.id){
      case 'arcRule':return `<div class="arc-note">
        <details class="arc-demo"><summary>两盏台灯隔着东西，能不能连？<span>翻开老师的描图纸</span>
        <canvas data-arc="example" width="264" height="65" role="img" aria-label="第一排从左到右是两只球拍、台灯、软盘、暖壶和台灯。"></canvas></summary>
        <canvas data-arc="pencil" width="264" height="65" role="img" aria-label="从第三列向上出框，往右走到第六列，再向下回到另一盏灯。"></canvas>
        <div>往上，从白边绕。第一个弯往右拐，第二个弯下去，刚好到第六列。</div></details>
        ${a('arcPlay','上机试试这两盏灯')}</div>`;
      case 'arcPhoto':
      case 'arcLeaf':
        return `<figure class="arc-card"><canvas data-arc="${r.id}" role="img" width="312" height="130" aria-label="${r.id==='arcPhoto'?'雨棚下的电脑旁边，小黑板上写着开水 360。':'三只软木杯垫，球拍、台灯、软盘。三张小票都是 120 分，日期分别是 11 月 6 日、12 日、17 日。'}"></canvas>
          <figcaption>${r.id==='arcPhoto'?'2007 年 11 月 17 日 · 收银台里侧':'从左到右，球拍、台灯、软盘。小票按日子摆好了。'}</figcaption></figure>`;
      case 'arcPlay':return `<section class="arc-game" aria-label="栖川图标连连看"><div class="arc-playarea">${game(read())}</div>
        <div class="arc-say" role="status" aria-live="polite" aria-atomic="true"></div></section>`;
      case 'arcNew':return `<div class="arc-note"><div class="arc-chalk">雨棚小黑板　开水　<b>360</b></div>
        <details class="arc-stub"><summary>翻到值日表背面 · 三号机的午休记录</summary>
          <div><span>第一盘　直连</span><b>120</b><span>第二盘　绕白边</span><b>120</b><span>第三盘　全程开灯</span><b>120</b></div>
          <small>中午借机至 12 点，超了十分钟。欠图书角一次值日。</small>
        </details></div>`+mat(read(),r.id);
      case 'arcVisit':
      case 'hut3-4':
      case 'labWind-3':return mat(read(),r.id);
      default:return '';
    }
  }
  function arrow(e){
    if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||!e.target.matches('[data-act="arcCell"]'))return;
    const deltas={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
    const move=deltas[e.key];
    if(!move)return;
    e.preventDefault();e.stopPropagation();
    let [x,y]=xy(+e.target.dataset.val);
    for(let k=0;k<6;k++){
      x=(x-1+move[0]+6)%6+1;y=(y-1+move[1]+4)%4+1;
      const node=e.currentTarget.querySelector('[data-val="'+((y-1)*6+x-1)+'"]');
      if(node){node.focus();break;}
    }
  }
  function hydrate(el){
    for(const c of el.querySelectorAll('canvas[data-arc]')){
      const mode=c.dataset.arc,id=+c.dataset.code;
      if(mode==='trace')drawTrace(c,read());
      else if(mode==='example'||mode==='pencil')lesson(c,mode==='pencil');
      else if(mode==='mat')coaster(art(c,72,72).ctx,0,0,id);
      else if(mode==='tile')art(c,24,24).ctx.drawImage(motif(id),0,0);
      else cabinet(c,mode==='arcLeaf');
    }
    for(const grid of el.querySelectorAll('.arc-tiles'))grid.onkeydown=arrow;
  }
  function keepInView(grid,target,key,keyboard){
    target?.focus({preventScroll:true});
    const field=grid.querySelector('.arc-surface');
    // 选第一张时，玩家往往已经看准了第二张。不要为了露出桌下的说明挪动棋盘。
    if(field&&key==='arcCell'){
      if(keyboard)target?.scrollIntoView({block:'nearest',inline:'nearest'});
      return;
    }
    if(!field||key==='arcPin'||target?.dataset.act==='arcMix'){
      target?.scrollIntoView({block:'nearest'});return;
    }
    // 优先把整圈外沿和文字走法留在视野内，放大文字时仍能看清从哪儿转弯。
    const view=paper.getBoundingClientRect(),top=field.getBoundingClientRect(),size=paper.clientHeight-6;
    if(top.height>size){target?.scrollIntoView({block:'nearest'});return;}
    let y=top.top,end=top.bottom;
    const bar=grid.querySelector('.arc-bar').getBoundingClientRect();
    for(const selector of ['.arc-status','.arc-tools']){
      const bottom=grid.querySelector(selector).getBoundingClientRect().bottom;
      if(bottom-y<=size)end=bottom;
    }
    if(end-bar.top<=size)y=bar.top;
    if(y<view.top+3)paper.scrollTop+=y-view.top-3;
    else if(end>view.bottom-3)paper.scrollTop+=end-view.bottom+3;
  }
  function action(key,val,button){
    if(!/^arc[A-Z]/.test(key))return false;
    if(S.guest)return true;
    const s=read(),i=+val,grid=button?.closest('.arc-game');
    if(!grid)return true;
    const board=s.board;
    s.msg='';s.last=null;
    let focus='[data-act="arcCell"]';
    if(key==='arcPin'&&s.wins&&Number.isInteger(i)&&names[i]){
      s.skin=i;focus='[data-act="arcPin"][data-val="'+i+'"]';
    }else if(key==='arcReplay'&&!count(board)){
      s.board=arrange(first);s.sel=-1;s.hint=null;
    }else if(key==='arcMix'&&count(board)){
      s.board=arrange(board);s.hint=null;s.sel=-1;s.msg='mixed';
    }else if(key==='arcHint'&&count(board)){
      s.sel=-1;s.hint=legal(board);
      if(s.hint)focus+='[data-val="'+s.hint[0]+'"]';
    }else if(key==='arcCell'&&index(i)&&board[i]>=0){
      const j=s.sel;
      focus+='[data-val="'+i+'"]';
      s.sel=-1;
      if(j<0){
        s.sel=i;
        if(s.hint?.includes(i))focus='[data-act="arcCell"][data-val="'+s.hint.find(x=>x!==i)+'"]';
        else s.hint=null;
      }else{
        s.hint=null;
        if(i===j)s.msg='put';
        else if(board[i]!==board[j])s.msg='different';
        else if(!path(board,j,i))s.msg='blocked';
        else{
          board[i]=board[j]=-1;s.last=[j,i];
          if(!count(board)){
            s.wins++;
            focus='[data-act="arcReplay"]';
          }else if(!legal(board))focus='[data-act="arcMix"]';
          else{
            const next=board.findIndex((n,k)=>k>i&&n>=0);
            focus='[data-act="arcCell"]'+(next===-1?'':'[data-val="'+next+'"]');
          }
        }
      }
    }else return false;
    const keyboard=button.matches(':focus-visible');
    S.tasks.arc=s;
    grid.querySelector('.arc-playarea').innerHTML=game(s);hydrate(grid);
    grid.querySelector('.arc-say').textContent=grid.querySelector('.arc-status').textContent+' '+grid.querySelector('.arc-bar b').textContent;
    const target=grid.querySelector(focus);
    keepInView(grid,target,key,keyboard);
    persist();return true;
  }
  Q.modules.push({block,hydrate,action});
})();

