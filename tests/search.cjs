/*
 * 在项目根目录执行 python -B tests/city.py，隔离的离线浏览器按入口顺序载入全城数据并运行这里的检查。
 * 依赖当前游戏 Q，直接执行本文件不会加载站点内容。
 */
(() => {
  'use strict';
  if (typeof Q==='undefined') throw new Error('请按 tests/search.cjs 开头的命令加载游戏数据。');
  const fails = [];
  let checks = 0;
  function check(ok,note) { checks++; if (!ok) fails.push(note); }
  const cases = [
    ['黄雨衣','topic'], ['黃魚衣','topic'], ['北棧 黃雨衣','seek'], ['北栈黄雨衣','seek'],
    ['３７１６','seek'], ['逆光社','show'], ['逆光射','show'], ['放映单','show'],
    ['塑料凳','stool'], ['蹬子','stool'], ['第七楼','quote'], ['红船票','now'],
    ['交接薄','ledger'], ['/beizhan/today.jpg','ledger'], ['还找','seek'], ['續掛','rules'],
    ['会员号','migrate'], ['404','migrate'], ['迁站','migrate'], ['原题','print'],
    ['订阅','sub'], ['找拍黄雨衣的姑娘','sub'], ['二兩冰','seek'], ['Ｌ６２','l62'],
    ['五寸','claim'], ['05173','claim'], ['藍單 ２６','guest'], ['篮单二十六','guest'],
    ['室内杂音','guest'], ['机位','show'], ['晚报 勘误','errata'], ['校样','proof'],
    ['转载','copies'], ['2008年8月16日 七楼','quote'], ['@白菜帮 七楼','quote'],
    ['站点:逆光社 年份:2008 放映单','show'], ['凳子','photo',{author:'白菜帮',year:'2008',site:'forum'}]
  ];
  const streets=[
    ['白杠凳','stlPair'],['换三次','stlBus'],['三号机','labPost'],['螃谢','labPost'],
    ['钓鱼存档','rodPost'],['每周三','waniBar'],['九秒黑平','capNight'],['借一阵风','capDesk'],
    ['铜哨队','raceMeet'],['奖壮','raceCert'],['酸梅烫','plumask'],['招工启事','plumhire'],
    ['旧签名图修复','sgnThread'],['簽名檔','sgnThread'],['三格记念页','reudesk'],['当年那群人','reuonline'],
    ['晚亮十分钟','winCall'],['畢業照','winClass'],['舊檔案','room']
  ];
  for(const item of streets)if(Q.pages[item[1]])cases.push(item);
  if(typeof Q.portraitShelf==='function'){
    cases.push(['穿黄色雨衣的女生','topic'],['红船漂','now'],['三七一六','seek'],['船钟两下','deck'],
      ['五寸相片','claim'],['会员ID','migrate'],['小港交接记录','ledger'],['小鱼干的爸爸','rodPost'],
      ['我想领一只小螃蟹','cabbage'],['2010年晚报酸梅烫','plumask'],['摄影版七楼','quote']);
  }

  const trails=Boolean(Q.pages.arcPlay&&Q.pages.nctEdit&&Q.pages.ponyBoard&&typeof Q.portraitShelf==='function');
  if(trails){
    cases.push(
      ['试色纸怎么拼','imprLight'],['小港图床2023斜口刀试色条','imprLight'],['抱窗上车','imprPane'],
      ['蓝色针线包','sewair'],['拼布座垫怎么缝','sewbench'],['借大针缝坐垫','sewbench'],
      ['散场票上的飞娥','mthSlip'],['荧幕蛾影怎么画','mthScene'],['银幕上那只飞蛾','mthScene'],
      ['2007年栖川晚报晚报体育组运动会','penMeet'],['西堤的运功会','penMeet'],['2007年运动惠冰棒车','penMeet'],
      ['江面电台07年风向袋天气预抱','penWind'],['西提气象预报','penWind'],['手绢做的降落伞','penCourt'],
      ['雨靴广告怎么对版','cnrDesk'],['晚报旧铅字2011年蓝黑两联工单','cnrOrders'],['报纸上那只黄鞋','cnrAsk'],
      ['图床三号机2021海燕气水','finDesk'],['小窗看土','finPeek'],['汽水里少了一条鱼','finDesk'],
      ['逆光社星号笔23年新星靠站','rhsStage'],['第8颗星星','rhsStage'],['电台2021修琴佬口琴','rhsSound'],
      ['末班车几点发车','busRide'],['纸房桥怎么换乘','busRide'],['十六路换二十八路','busRide'],
      ['资料室2022卷边地图末班车换乘','busRide'],['纸纺桥改线','busNotice'],['车窗外那匹会跑的马','busNight'],
      ['节目带翻面','spnMixer'],['电台2023电波糖节目代翻面','spnMixer'],['电台2007年黑水尺报水位','spnRead'],
      ['广播剧怎么配音','nctEdit'],['黄豆做雨声','nctEdit'],['借一厂雨','nctEdit'],['电台电波糖14年深夜广播剧','nctShow'],
      ['我想下一盘象棋','ponyBoard'],['周三棋滩','ponyBoard'],['栖川论坛2022重楼周三棋摊','ponyBoard'],['象棋的马怎么走','ponyRule'],
      ['夜校连连看怎么玩','arcPlay'],['网吧高分板','arcNew'],['开水为什么有360分','arcNew'],['2015资料室空格帽联连看','arcPlay'],
      ['暖水瓶旁的杯垫','arcLeaf'],['怎么踩一踩','home'],['历年头像在哪','home'],['我想给白菜帮留言','cabbage'],
      ['空格帽的旧头像','arcKey'],['去白菜帮家踩一踩','cabbage'],['天蓝票根的头像','busPass'],['给小鱼干爸留个言','hutdad'],
      ['2015年风铃小屋白线手套的头像','arcGlove'],['逆光社留言板','guest']
    );
  }
  // 每条路线留两个自然入口和一种常见误写，随已加载的资料一起核验。
  for(const [target,...queries] of [
    ['choRide','车铃','合唱团','车玲'],
    ['ltnWheel','走马灯','转灯','走马登'],['ltnMarket','逛庙会'],
    ['bkfMarket','二手书','旧书市','二手书巿'],
    ['abcLesson','珠算','算盘','珠蒜'],
    ['pawLane','寻猫','公告栏','寻猫启示'],
    ['ndlMarket','南门','拼桌','团构'],
    ['clkRun','闹钟','修钟','闹中'],
    ['typDrive','打字游戏','空格小车','打子游戏'],
    ['umbWalk','转伞','透明伞','修散'],
    ['oacProject','露天电影','借我两寸天','露天电映'],
    ['movCase','搬家公司','行李箱','行里箱'],
    ['mrbPlay','弹珠游戏','玻璃弹珠','玻离弹珠'],
    ['kpsNib','蓝铅笔','蓝铅比'],
    ['kpsTag','取衣牌','取衣排'],
    ['kpsSill','半块砖','板登'],
    ['pcdPost','明信片','明信遍','蓝邮筒'],
    ['pcdPair','两枚邮戳'],
    ['mlkRound','送奶车','退瓶','送牛乃'],
    ['bthBox','汽水摊大头贴','拍照亭','大头帖'],
    ['ktfFly','放风筝','三点过江','放风争'],
    ['tgmPlay','七巧板','七巧版','图签铺','拼板'],
    ['slvBeam','挪秤砣','旧熨斗','称砣'],
    ['cbxBox','公共电话亭','电话停','长脖子的晚饭'],
    ['pktPlay','软盘宠物','电子宠物雨兜','电子宠勿','雨兜'],
    ['jukPlay','点唱机','点倡机','歌单'],
    ['vcrWatch','家用录像','家用录像机','录象机','录象带'],
    ['vcrKnob','遥控器'],
    ['tosStand','套圈','庙会套圈','套卷'],
    ['votPoll','投瓢','网页投票','收音机穿哪件'],
    ['rskRink','旱冰场','双排鞋','早冰场'],
    ['dplDesk','手写奖状','书法游戏','手写奖壮'],
    ['pxdBoard','点点画图板','像素画板','画图版'],
    ['crnClaw','抓娃娃机','夹娃娃机','抓哇哇'],
    ['trnRide','火车票','绿皮车窗','火车漂'],
    ['btlRiver','漂流瓶','匿名笔友','漂留瓶'],
    ['brfThread','粢饭团','早餐拼单','早点团构'],
    ['pgrDesk','寻呼台','BP机','寻呼鸡'],
    ['wthSky','气象站','天气预报','气像站'],
    ['hctShop','街角理发店','换发型','里发店'],
    ['lkrDesk','失物招领','寄存柜','寄存贵'],
    ['lexDesk','电子词典','方言词典','电子词点'],
    ['shtRoof','流星雨','许愿墙','流行雨'],
    ['dyrDesk','交换日记','第四页','交换日纪'],
    ['blbPlay','数花圃','夜校游戏','数花浦'],
    ['lioStage','南门舞狮','醒狮小舞台','南门舞师'],
    ['flyPond','萤火虫','车铃谱','莹火虫'],
    ['clnDesk','玩具医院','修补布偶','玩具医园'],
    ['sodBoard','汽水盖','瓶盖弹球','气水盖弹球'],
    ['imeDesk','输入法','地方输入法','输人法'],
    ['inkbAlbum','一笔画','同学录','一笔划'],
    ['wedDesk','论坛婚礼','发喜糖','论坛婚理'],
    ['ocmShop','二手相机','相机验货','二手像机'],
    ['frqDial','旧收音机','收音机调台','收音鸡','舊收音機'],
    ['grtDesk','小尺卡','纸电影','光栅片','光删片','紙電影'],
    ['wbkDesk','上网卡','旧网址','死链','上往卡','网吧卡','舊網址'],
    ['inkbAlbum','同學錄','留言墙','一筆畫'],
    ['flyPond','螢火蟲','萤火虫小夜曲'],
    ['lioStage','南門舞獅'],
    ['ocmShop','二手相機','二手相几'],
    ['wedDesk','論壇婚禮','第八桌','喜糖'],
    ['cndDesk','纸厂换糖','糖箱扫描','扫描仪','扫瞄仪','糖盒全景','换糖机'],
    ['jogDesk','夜跑','夜泡','听友会','一笔跑完','反光夜跑','跑步地图'],
    ['chtRoom','聊天室','群聊','表情包','聊夭室','同桌聊天室','机房聊天'],
    ['rblDesk','个人网站','网页制作','网页制做','访客计数器','网页计数器','交换链接','猫尾圈'],
    ['mdmDesk','拨号上网','拔号上网','断点续传','电话占线','网速','调制解调器'],
    ['sbtDesk','字幕组','字幕祖','打轴','时间轴','字幕文件','滚动字幕'],
    ['dlxDesk','头像装扮','头象装扮','纸娃娃换装','换装游戏'],
    ['lftDesk','故事接龙','故事接笼','接龙小说','短篇连载','楼下继续'],
    ['nphDesk','网络相册','网络相侧','九宫格拼图','照片拼接','手帕相册'],
    ['dkpDesk','软盘拷贝','软盘考贝','网络硬盘','同名文件','机房值日'],
    ['nbgDesk','网页农场','网页农厂','好友农场','偷菜','阳台菜园'],
    ['cmbDesk','弹幕','弹慕','弹幕墙','滚动评论','云上慢车'],
    ['srfDesk','网上冲浪','网上冲浪游戏','鼠标练习','冲浪小游戏','纸船送信','网上冲琅'],
    ['flrDesk','抢楼','论坛盖楼','抢沙发','抢楼游戏','抢搂','有奖抢楼'],
    ['glwDesk','个性签名','签名闪字','闪字','闪自','网页闪字','签名制作'],
    ['nwsDesk','空信封','报花','剪窗花','减窗花','折剪','剪紙窗花'],
  // 支线检索项到底
  ])if(Q.pages[target])for(const term of queries)cases.push([term,target]);
  if(Q.pages.kpsTag){
    for(const [who,home] of [['蓝夹子','waniWash'],['慢半手','ponyRoom'],['小鱼干','rodLetter']]){
      check(Q.find(who)[0]?.r.id===home&&Q.find(who,{allowed:r=>r.page!==home}).every(v=>v.r.page!==home),'同名手记不排在本人主页前 '+who);
    }
  }
  // 机房、街市与街坊手艺。长句须在前三项内见到相应帖子，站点和作者另验。
  if(trails)for(const [target,...queries] of [
    ['choRide','我想听自行车铃的合唱','自行车的铃铛怎么合奏','逆光社20年不踩踏板車玲合唱圑','哪能玩那个敲车铃的音乐游戏'],
    ['ltnStreet','元宵节网上逛庙会','我想逛一下网上的庙会'],
    ['ltnWheel','走马灯怎么换灯片','2022年栖川论坛一寸光走码灯'],
    ['bkfMarket','西门的旧书摊还能换书吗','二手书市场在哪儿','晚报23年页脚注二手书事'],
    ['abcLesson','算盘的上珠和下珠怎么拨','我想试试能拨珠子的算盘','北棧資料室2020竹尺頭珠算口訣'],
    ['abcAsk','2013论坛橡皮屑手指上的小乔'],
    ['pawLane','公告栏上那张寻猫启示','貓咪走丟了找貓啟事','2023小港图床半瓶浆糊公告烂'],
    ['pawAsk','栖川论坛蚊香卷2008走丢的白猫'],
    ['ndlMarket','南门夜市团购券怎么拼桌','我想去南门拼桌吃面','晚报2023筷子笼团够卷'],
    ['ndlColumn','南门3个人4碗面'],
    ['clkRun','会自己走路的闹钟','电台那个带轮子的闹钟','发条司机2023江面电台会走路的闹中'],
    ['clkRumor','站点:论坛 年份:2017 电台闹钟为什么催人下台'],
    ['typDrive','我想玩小时候那个练打字的游戏','用空格键送货的小车','资料室2021半行字夜校打子练习'],
    ['typAsk','為什麼右邊的同學一個字也沒打'],
    ['typCopy','两张都叫XIAN的图片'],
    ['umbWalk','转动透明雨伞看街景','逆光社2023小半卷透明雨散'],
    ['umbReel','我想看用伞当镜头的那段'],
    ['oacProject','逆光社2023年雙線縫露天電映'],
    ['oacWings','纸飞机爸爸说飞机飞反了'],
    ['movCase','我想帮花纸绳收拾行李箱','北栈资料室2023半层台搬家行里箱'],
    ['movRule','搬家公司能不能借个行李箱'],
    ['movVan','2009年栖川论坛花纸绳找小货车'],
    ['mrbPlay','我想玩小时候打玻璃弹珠的游戏','站点:北栈资料室 作者:梧桐哨 年份:2022 玻璃弹朱'],
    ['mrbAsk','洗衣店里捡到的两颗玻璃珠'],
    ['mrbSheet','用鞋盒盖子打弹子'],
    ['waniWash','蓝夹子口袋里的两粒弹珠']
  ])if(Q.pages[target])for(const term of queries)cases.push([term,target,{},3]);
  if(Q.pages.trnRide)cases.push(['火車票','trnRide',{},1]);
  if(Q.pages.umbWalk)cases.push(['透明傘','umbWalk',{},1]);
  if(Q.pages.lftPool)cases.push(['透明伞那句','lftPool',{},1],['火车票大小的纸','lftPrint',{},1]);
  if(trails)cases.push(['压缩包','finBox',{},1],['套圈','tosStand',{},1],['寻物启事','seek',{},3]);
  if(trails&&Q.pages.shtRoof)for(const [term,id] of [
    ['第7楼照片','quote'],['白菜帮的照片','quote'],['7楼原图','quote'],
    ['十五年前的照片','old'],['照片怎么变了','ledger'],['是谁换的照片','ledger'],
    ['昨天的投稿','now'],['长椅上的票','now'],['黄衣服女孩','topic'],
    ['原帖图址','ledger'],['查换图记录','ledger'],['叠图','quote'],
    ['图床怎么用','help'],['领桌宠','cabbage'],['我要领养螃蟹','cabbage'],
    ['谁拍的黄雨衣','topic'],['哪里能钓鱼','rodPost'],['我要画画','pxdBoard'],
    ['最后一班船','photo'],['机位图在哪','show'],['谁改了照片','ledger'],
    ['想听广播','radio'],['给网友留言','home'],['兔子灯笼','ltnMint'],
    ['哪天有流星雨','shtRoof'],['我想去放风筝','ktfFly'],['站点:图床 照片怎么变了','ledger'],
    ['2008年7楼原图','quote'],['站点:小港图床 昨天的投稿','now'],['@白菜帮 七楼原图','quote']
  ])cases.push([term,id,{},1]);
  console.log('收录记录',Q.reindex());
  for (const [term,target,options,limit=16] of cases) {
    const result = Q.find(term,{allowed:typeof pageAllowed==='function'?pageAllowed:r=>['public','desk'].includes(r.visibility),...options});
    const rank = result.findIndex(hit=>hit.r.page===target)+1;
    const first = result.slice(0,3).map(hit=>hit.r.id).join(',');
    console.log(term,target,rank||'未命中',first);
    check(rank>0&&rank<=limit,term+' → '+target+' 的排名为 '+rank);
  }
  check(!Q.find('版务订阅信').some(hit=>hit.r.page==='sub'),'版务原信不能由公开索引泄露');
  const all = Q.find('还找',{fold:false}).filter(x=>x.r.renew);
  const folded = Q.find('还找').filter(x=>x.r.renew);
  check(all.length===15 && folded.length===1 && folded[0].count===15,'续挂 15 层同源显示');
  check(Q.find('还找',{year:'2012'}).some(x=>x.r.renew&&x.count===1),'过滤在折叠之前执行');
  {
    const member = Q.find('',{author:'二兩冰',site:'论坛',year:'2008'});
    check(member.length>0&&member.every(({r})=>r.site==='forum'&&r.author==='二两冰'&&r.at.startsWith('2008')),'空词多条件筛选');
  }
  check(Q.find('不存在的检索词甲乙039X').length===0,'空结果');
  check(Q.find('???').length===0,'纯符号不能展开全站');
  check(Q.suggest('黄雨逸').includes('黄雨衣'),'相近关键词');
  check(Q.highlight('🌙<img> Ｌ－６２ 黃雨衣&',['L62','黄雨衣'])===
    '🌙&lt;img&gt; <mark>Ｌ－６２</mark> <mark>黃雨衣</mark>&amp;', '转义、高亮及 Unicode 偏移');
  check(Q.highlight('含有"引号"与\'尖括号\'<>',[''])==='含有&quot;引号&quot;与&#39;尖括号&#39;&lt;&gt;','空词转义');


  if(trails){
    check(!Q.find('？！？',{site:'press'}).length,'只有符号不能退化成整站查询');
    const phrase='2015资料室空格帽联连看';
    const matches=Q.find(phrase);
    check(matches.length===1&&matches[0].r.id==='arcPlay'&&matches[0].hits.includes('连连看'),'站名、作者、年份连写仍保留原文高亮');
    for(const option of [{site:'forum'},{author:'图书角'},{year:'2014'}]){
      check(!Q.find(phrase,option).length,'不能覆盖另选的筛选条件 '+JSON.stringify(option));
    }
    const cross=Q.find('2015年白线手套的头像');
    check(cross[0]?.r.page==='arcGlove'&&cross.every(x=>x.r.at.startsWith('2015')&&x.r.author==='白线手套'),'年份只命中屋主当年留下的楼层');
    const nil=Q.find('',{site:'home',year:'2021',author:'空格帽'});
    check(nil.length>0&&nil.every(x=>x.r.author==='空格帽'&&x.r.site==='home'&&x.r.at.startsWith('2021')),'空词跨年回访按作者筛选');
    check(!Q.find('空格冒的头像').length&&!Q.find('@空格冒').length&&Q.suggest('@空格冒').includes('@空格帽'),'误写昵称只能建议，不替人认领主页');
    check(!Q.find('给不存在的网友留言').length,'未知住户不能套用任一主页');
    check(!Q.find('给白菜帮留个脚印',{site:'radio'}).length,'主页不能绕过站点限制');
    check(!Q.find('2015年白线手套的头像',{allowed:r=>r.id!=='arcGlove'}).length,'未开放屋主页的介绍和回帖一起排除');
    check(!Q.find('机房连连看777').length&&!Q.find('第9颗星').length&&!Q.find('05174').length,'不能丢失额外数字或近似猜号');
    check(!Q.find('校对信箱').length&&!Q.suggest('校对信箱').length,'内置信箱入口不使用信件正文或私人收件人');
    const guest=r=>r.visibility==='public'&&r.page!=='relay'&&r.id!=='arcPlay';
    check(!Q.find(phrase,{allowed:guest}).length&&!Q.find('版务订阅信',{allowed:guest}).length,'词表改写不能绕过游客可见范围');
    check(!Q.suggest('@空格冒',{allowed:r=>r.author!=='空格帽'}).length,'昵称纠正不透出被隐藏的作者');
    check(Q.find('网吧开水360分')[0]?.r.id==='arcPhoto'&&Q.find('逆光社留言板')[0]?.r.id==='guest','保留原文直接命中的照片和留言板');
    check(Q.find('给空格帽留言')[0]?.r.id==='arcKey','上一次的可见范围和筛选不影响新查询');
  }

  if(trails&&Q.pages.mrbPlay&&Q.pages.typDrive&&Q.pages.pawLane){
    const phrase='站点:北栈资料室 作者:梧桐哨 年份:2022 玻璃弹朱';
    const rows=Q.find(phrase);
    check(rows[0]?.r.id==='mrbPlay'&&rows.every(({r,hits})=>r.author==='梧桐哨'&&r.site==='room'&&
      r.at.startsWith('2022')&&hits.includes('玻璃弹珠')),'连用三个条件纠错后仍保留准确原文');
    check([{year:'2018'},{site:'forum'},{author:'布老虎'}].every(opts=>!Q.find(phrase,opts).length),
      '不能用词内条件顶掉先前的筛选');
    const cat=Q.find('公告栏上那张寻猫启示',{year:'2008',site:'forum',author:'蚊香卷'});
    check(cat[0]?.r.page==='pawAsk'&&cat.every(({r})=>r.author==='蚊香卷'&&r.at.startsWith('2008')&&r.site==='forum'),
      '筛选应在同词的老帖和晚近图床之间生效');
    const guest=r=>r.visibility==='public'&&r.id!=='mrbPlay'&&r.page!=='relay';
    check(!Q.find(phrase,{allowed:guest}).length&&!Q.suggest('玻璃弹洙',{allowed:()=>false}).length,
      '游客不可从纠错、回帖或建议得到被隐藏的档案');
    check(!Q.find('@梧桐捎').length&&Q.suggest('@梧桐捎').includes('@梧桐哨')&&
      !Q.suggest('@梧桐捎',{allowed:r=>r.author!=='梧桐哨'}).length,'错写的署名只可提示可见昵称');
    check(['玻璃弹珠3017','2023年公告拦998','打字练习X901','南门13个人14碗面'].every(q=>!Q.find(q).length),
      '保留额外的编号和人数，不用相近数字硬配');
    check(['站点:不存在 练打字','年份:来年 玻璃弹朱','作者:梧桐捎 弹珠','乱填:论坛 寻猫启示'].every(q=>!Q.find(q).length),
      '不认识的显式条件不能退回全站');
    check(['不在这里的材料003X','没有这一页401Y','奇怪的问法099Z'].every(q=>!Q.find(q).length)&&
      Q.find(phrase)[0]?.r.id==='mrbPlay','连续空查或换可见范围不影响下一次检索');
    check(['mrbAsk','typAsk','pawLane'].every(id=>Q.find(Q.pages[id].title)[0]?.r.id===id)&&
      Q.find('蓝夹子')[0]?.r.id==='waniWash','题名和本人原帖优先，不被长句拆词替换');
  }

  if(trails&&Q.pages.shtRoof){
    const old=Q.find('七楼原图',{year:'2008',site:'forum',author:'白菜帮'});
    check(old[0]?.r.id==='quote'&&old.every(h=>h.r.author==='白菜帮'&&h.r.site==='forum'&&h.r.at.startsWith('2008')),'问句不能覆盖下拉筛选');
    check(!Q.find('7楼原图',{site:'press'}).length&&!Q.find('领桌宠',{site:'radio'}).length,'问句不能丢掉站点');
    check(!Q.find('叠图',{allowed:()=>false}).length&&!Q.find('昨天的投稿',{allowed:()=>false}).length,'问句不得越过公开范围');
    check(!Q.find('站点:不存在 照片怎么变了').length&&!Q.find('第777楼原图').length,'无效条件和其他楼层不可硬配');
  }

  // 隔离测试稿。临时替换仅发生在当前 Node 进程，结束恢复原索引。
  const records=Q.records, pages=Q.pages;
  try {
    Q.records=Object.create(null);
    Q.pages=Object.create(null);
    Q.page('a','press','三角旗','白帆','2008-08-15','楼顶挂着三角旗。');
    Q.page('b','forum','转载','潮水','2008-08-16','楼顶挂着三角旗。',{root:'a'});
    Q.page('c','room','三角旗','小港','2011-01-16','暂存正文',{root:'a',visibility:'private'});
    Q.reply('c','小港','2011-01-17','未公开附言');
    Q.reindex();
    const publicRows=Q.find('三角旗');
    check(publicRows.length===1&&publicRows[0].r.id==='a'&&publicRows[0].count===2,'公开结果不可统计未公开转载');
    check(Q.find('楼顶',{allowed:r=>r.id==='b'})[0]?.count===1,'限制可见性后的同源数');
    check(Q.find('未公开附言').length===0,'未公开父页的回帖不得泄露');
    check(Q.find('暂存正文').length===0&&Q.find('暂存正文',{allowed:r=>r.id==='c'}).length===1,'显式许可只影响当次查询');
    Q.pages.b.text='旗子已经收了。';
    Q.reindex();
    check(Q.find('旗子已经收了')[0]?.r.id==='b'&&Q.find('楼顶')[0]?.count===1,'重建索引保留新稿，排除旧稿');
  } finally {
    Q.records=records;
    Q.pages=pages;
    Q.reindex();
  }
  if (fails.length) throw new Error(fails.length+' 项失败\n'+fails.join('\n'));
  console.log(cases.length+' 组关键词及 '+(checks-cases.length)+' 项边界全部通过');
})();
