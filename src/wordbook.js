(() => {
  'use strict';
  // 只在原索引未命中时辨认连写的条件、漏字的标题和常见听写错误。
  // 不建立第二份正文索引。改写过的词也要走原索引的可见性、原楼定位及同源计数。
  const find=Q.find;
  const reasons=new WeakMap();
  Q.inferredFilters=rows=>reasons.get(rows)?.typed;
  const pairs=new Map(('黃黄 兩两 凍冻 幫帮 賀贺 樓楼 號号 機机 檔档 圖图 聯联 紙纸 飛飞 調调 釣钓 魚鱼 乾干 棧栈 罈坛 論论 壇坛 線线 棲栖 題题 籤签 簽签 問问 學学 畢毕 業业 報报 錯错 對对 會会 員员 轉转 舊旧 頁页 電电 臺台 資资 風风 鈴铃 燈灯 寫写 還还 幾几 個个 這这 誰谁 張张 節节 單单 藍蓝 顧顾 訂订 閱阅 後后 頭头 聲声 鐘钟 樣样 檢检 體体 讀读 歸归 萬万 雜杂 頻频 雙双 斷断 鏈链 著着 時时 間间 錄录 記记 開开 點点 當当 誌志 綠绿 團团 續续 掛挂 讓让 連连 網网 馬马 場场 運运 預预 廣广 劇剧 賽赛 盤盘 門门 輪轮 來来 橋桥 裡里 裏里 車车 順顺 換换 餛馄 飩饨 擬拟 過过 檯台 說说 頂顶 細细 銀银 領领 鹽盐 廠厂 針针 摺折 陽阳 顆颗 牆墙 畫画 標标 夾夹 傘伞 霧雾 編编 軌轨 靜静 軟软 數数 隊队 計计 壓压 藝艺 覽览 '+
    '碼码 鐵铁 貨货 櫃柜 貓猫 丟丢 啟启 啓启 尋寻 欄栏 鐺铛 響响 廟庙 籠笼 書书 賣卖 購购 訣诀 課课 撥拨 隻只 優优 麵面 飯饭 鬧闹 錶表 條条 發发 練练 習习 鍵键 邊边 為为 麼么 沒没 們们 動动 鏡镜 視视 縫缝 繩绳 層层 輛辆 彈弹 遊游 戲戏 筆笔 撿捡 廳厅 嗎吗 兒儿 裝装 曬晒 歷历 颱台 買买 請请 談谈 聽听 齒齿 職职 轎轿 變变 試试 長长 與与 簾帘 製制 師师 總总 櫥橱 簡简 齊齐 閉闭 禮礼 戶户 務务 攤摊 滾滚').split(' ').map(s=>[...s]));
  const aliases=[
    '黄雨衣 黄雨逸 黄雨艺 黄雨意 黄雨医 黄雨姨 黄雨依 黄雨一 黄鱼衣 黄鱼依 黄雨伊 黄雨披 黄色雨衣 黄色的雨衣',
    '白菜帮 白采帮 白莱邦 白菜梆 白菜邦 白莱帮 白采邦', '二两冰 二辆冰 二两兵 二俩冰 2两冰',
    '逆光社 逆光设 逆光舍 逆光射 逆光摄 逆光摄影社', '放映单 放影单 放映旦 放映丹 放印单 放映笺 节目单',
    '交接簿 交接薄 交接本 交接部 交接册 交接记录 交接登记 交接日志', '北栈 北桟 北站', '论坛 论谈', '栖川在线 栖川论坛 西川在线 栖川在钱',
    '风铃小屋 风玲小屋 风铃小屋子 风铃小物', '小港图床 小港图窗 小岗图床', '江面电台 江面电抬 江面点台',
    '栖川晚报 栖川晚报网 栖川晚抱', '资料室 资料市', '迁站 迁战 迁占', '会员号 会员号码 会员编号 会员id 会员帐号 会员账号 用户编号',
    '签名图 签名图片 签明图 签名土 签名档 签名挡 签名党 签茗图', '友情链接 友情链结 友情连接 友情连结 友请链接 友谊链接',
    '钓鱼 调鱼 调余 钓余 吊鱼', '存档 存挡 存当', '小鱼干爸 小鱼干爸爸 小鱼干巴 小鱼干的爸爸 小鱼干的爸 小鱼干他爸',
    '酸梅汤 酸霉汤 酸梅烫 酸梅唐 酸梅汁', '三号机 3号机 三号鸡', '螃蟹 螃解 旁蟹 螃谢 螃泄', '头像 头象',
    '九秒 9秒 九妙', '黑屏 黑苹 黑平 黑频 黑凭 黑坪 黑萍', '点歌 点鸽 点播', '毕业照 毕业召 毕业昭 毕业照片 毕业合照',
    '十分钟 十分种 十份钟 十分中 10分种 10分钟', '纪念页 计念页 记念页 记念业 纪念业 记念墙 纪念墙',
    '第十七格 第17格', '周三 星期三 礼拜三', '镜头盖 镜头该 镜头帽', '名次 第几名', '昨日投稿 昨天投稿', '主页 主叶', '校样 校洋 佼样', '勘误 堪误 刊误 勘悟 更正', '印样 印洋', '旧图 老图 老照片 旧照片',
    '蓝单 篮单 兰单 蓝单子 蓝色单子', '声轨 音轨 声道', '双钟 两个钟声 两下钟声 两声钟响 双响 船钟两下 船钟两声 两下船钟 两声船钟 船钟响两下 船钟响了两下',
    '室内杂声 室内杂音 室内噪声', '塑料凳 塑料登 塑料蹬 塑料凳子 塑料板凳', '凳子 蹬子 登子 板凳',
    '七楼 第7楼 7楼 第七楼 7l', '一楼 第1楼 1楼 第一楼 1l', '续挂 续帖 续贴 续卦', '订阅 定阅',
    '红票 红船票 红色船票 红船漂 红船飘 红色船漂 红色的船票', '雨靴 水靴 胶靴', '奖状 奖壮',
    '姑娘 女生 姑凉 女孩子 女孩', '小蟹 小螃蟹 小螃谢 小旁蟹', '五寸 5寸 5吋 五吋',
    '照相馆 相馆 照像馆', '试色条 式色条 试色挑 试色调', '拼图 拼土 凭图 拚图', '花窗 花窻',
    '针线包 针线抱 针线宝 针线袋', '坐垫 座垫 座店', '银幕 荧幕 银暮', '飞蛾 飞鹅 飞娥', '蛾影 娥影',
    '运动会 运动汇 运功会 运动惠 运冻会 运动回', '西堤 西提 西缇', '冰棍车 冰棒车 冰棍儿车', '降落伞 降洛伞 降落散',
    '手帕伞 手帕散 手绢伞', '手帕降落伞 手绢降落伞 手绢做的降落伞 手帕做的降落伞 小手帕降落伞',
    '天气预报 天气预抱 天汽预报 天气予报 天气预告 天气预播 气象预报', '风向袋 风向代 风像袋',
    '雨鞋 雨协', '广告 广吿 广搞', '蓝黑联 蓝黑两联', '工单 工丹', '套准 套淮',
    '小窗看图 小窗看土 小窗看途 小窗口看图 小窗看囹 小窗看圄', '旧看图软件 老看图软件', '海盐汽水 海盐气水 海燕汽水 海燕气水 海岩汽水 海沿汽水',
    '黄夹子鱼 黄夹仔鱼', '丢帧 丢桢 丢贞', '练习片 练习篇', '排练 排演 彩排', '星星靠站 星星靠战 星星靠占 新星靠站 星星靠栈 星星靠沾', '第八颗星 第八颗星星 第8颗星星 第8颗星',
    '末班车 未班车 莫班车 末班公车', '末班公交 未班公交 莫班公交 最后一班公交', '公交 公车', '纸坊桥 纸房桥 纸纺桥 纸方桥',
    '16路 十六路', '28路 二十八路', '换乘 转乘', '时刻表 时刻标 时间表', '卷帘门 卷闸门 卷廉门', '晒纸街 晒纸接',
    '节目带 节目代', '磁带 磁代 磁带子', '翻面 翻个面 翻一面 翻到另一面', '小数点 小数典',
    '广播剧 广播据 广播居', '借一场雨 借一埸雨 借一厂雨 借场雨', '馄饨 馄炖 混饨 馄钝', '拟音 拟声 拟因',
    '象棋 像棋 象祺', '棋友 棋有', '棋摊 棋滩 棋谭', '马走日 马走曰 马走目', '蹩马腿 别马腿 绊马腿 蹩马脚',
    '网吧 网巴', '高分榜 高分帮 高分邦 高分板 高分版 高分磅', '连连看 联连看 连联看 联联看 练练看 链连看 连连堪 连连卡 连连刊 连连砍 连连侃 连连坎',
    '杯垫 杯店', '热水瓶 暖水瓶', '头像沿革 头像沿格', '脚印 脚映',
    '车铃 车玲 车零', '合唱团 合昌团 合唱圑', '合唱队 合昌队', '车铃合唱团 自行车铃合唱团 单车铃合唱团',
    '走马灯 走马登 走码灯 走马瞪 走马澄', '庙会 庙汇', '花灯 花登 花瞪', '元宵 元霄 元宵节', '灯笼 灯龙',
    '二手书 二首书', '二手书市 二手书市场 二首书市 二手书巿 二手书事', '旧书市 旧书市场 旧书巿 旧书事', '夹页 夹叶',
    '算盘 算盆 蒜盘 算磐', '珠算 朱算 珠蒜', '拨珠 拔珠', '拨算盘 拔算盘 打算盘', '口诀 口决',
    '手指上的小桥 手指上的小乔 指头上的小乔', '食指上的小桥 食指上的小乔 食指上的桥',
    '寻猫 寻描 找猫咪 猫咪走丢了 猫走丢了', '寻猫启事 寻猫启示 找猫启示 找猫启事 寻猫启市', '公告栏 公告拦 公告烂 公告蓝 公吿栏',
    '团购 团构 团够', '团购券 团购卷 团够券 团够卷 团构卷 团构券', '优惠券 优惠卷', '夜市 夜巿', '拼桌 拼卓 拼捉',
    '闹钟 闹中 闹种 闹鈡', '会走的闹钟 会自己走路的闹钟 自己会走的闹钟 会走路的闹钟 会自己走的闹钟 走路的闹钟',
    '打字游戏 打子游戏 大字游戏 打字游系', '打字练习 打子练习 大字练习 打字练西 练习打字', '打字软件 打字软体 打子软件 练打字软件',
    '空格键 空隔键 空格健', '键盘 健盘', '空格小车 空隔小车 空格小彻', '雨伞 雨散', '透明伞 透明散 透明雨伞 透明雨散', '修伞 修散',
    '露天电影 露天电映 露天电景 路天电影 露天影院', '露天放映 露天放影', '放映机 放影机', '两寸天 俩寸天',
    '搬家 般家 搬加', '搬家公司 般家公司 搬加公司', '行李箱 行里箱 行礼箱 行李厢 行李相 型李箱', '小货车',
    '玻璃弹珠 玻离弹珠 玻璃弹猪 玻璃谈珠 玻璃弹朱 玻璃蛋珠', '弹珠 弹猪 谈珠 弹朱 蛋珠', '打弹子 打蛋子 打波子', '弹珠游戏 弹珠游系',
    '洗衣店 洗衣点', '鞋盒盖 鞋盒盖子', '笔筒 笔桶'
  ];
  const corrections=new Map();
  for(const group of aliases){
    const [canon,...words]=group.split(' ');
    for(const key of words)if(key!==canon)corrections.set(key,canon);
  }
  const longest=(a,b)=>b.length-a.length;
  const rewritePattern=new RegExp([...corrections.keys()].sort(longest).join('|'),'gu');
  const simplify=s=>String(s??'').slice(0,180).normalize('NFKC').toLowerCase().replace(/[\u3400-\u9fff]/gu,c=>pairs.get(c)||c);
  const tidy=s=>simplify(s).replace(/[^\p{L}\p{N}]/gu,'');
  // 帖号和会员号按逐位读法转写，包括前导零。绝不近似匹配相邻的号码。
  const digit='零一二三四五六七八九';
  // 一些复合问法可拆成原文确有的词，仍需全部命中同一条记录。
  const rewrite=s=>s.replace(/(?<![〇零一二三四五六七八九])([〇零一二三四五六七八九]{4,5})(?![〇零一二三四五六七八九])/gu,
      value=>[...value].map(c=>c==='〇'?0:digit.indexOf(c)).join(''))
    .replace(/(?:帖子号|帖号)(\d{4})(?:号帖子?)?$/u,'$1').replace(/(\d{4})号帖子?$/u,'$1')
    .replace(rewritePattern,x=>corrections.get(x))
    .replace(/(?:自行车|单车)(?:上的?|的)?铃(?:铛|声)?/gu,'车铃')
    .replace(/网上(?:的|逛(?:一?下)?)?庙会/gu,'网上庙会')
    .replace(/(?:走丢|丢失|走失)(?:了)?的白猫/gu,'找白猫')
    .replace(/(?:带|装|长)(?:着|了)?轮子的?闹钟/gu,'轮子 闹钟')
    .replace(/(?:一个字也没打|一个字都没打|没打一个字|(?<!\d)0个字)/gu,'零个字')
    .replace(/练打字的(?:小游戏|游戏)/gu,'打字游戏')
    .replace(/(?:打|弹)?玻璃弹珠的(?:小游戏|游戏)/gu,'玻璃弹珠 弹珠游戏')
    .replace(/送货的?小车/gu,'送货小车')
    .replace(/转动?(?:一下)?透明伞/gu,'转伞 透明伞')
    .replace(/(?:先开(?:哪个|哪一只|哪个行李|哪只)箱子?|哪只箱子先开)/gu,'先开箱')
    .replace(/借(?:一只|一个|个)?行李箱/gu,'借箱 行李箱')
    .replace(/收拾行李箱/gu,'收拾行李 行李箱')
    .replace(/(?:自己)?会(?:自己)?(?:走路|跑步?|到处跑)的闹钟/gu,'会走的闹钟')
    .replace(/两扇窗户/gu,'两扇窗')
    .replace(/(?:用|弹)蓝(?:色的?)?珠子?撞橘(?:色的?)?珠子?/gu,'弹蓝 撞橘')
    .replace(/(?<!\d)(\d)(?=个人|碗面)/gu,(_,n)=>digit[n])
    .replace(/(?:南门口|南门)(?:卖|吃)面条/gu,'南门 面条')
    .replace(/先开(?:哪只|哪一个|哪个)行李箱/gu,'先开箱 行李箱')
    .replace(/算盘(?:上的?|的)?珠子/gu,'算盘 拨珠子')
    .replace(/珠算口诀表/gu,'珠算口诀')
    .replace(/网上元宵灯会/gu,'网上 元宵 灯会')
    .replace(/(?:敲|按)空格(?:键)?送货(?:的(?:小游戏|游戏))?/gu,'空格键 送货')
    .replace(/(?:打|玩)弹子的?(?:小游戏|游戏)/gu,'弹子游戏')
    .replace(/自行车打节拍/gu,'自行车 拍子')
    .replace(/五寸照片/gu,'五寸相片')
    .replace(/(末班车|末班公交|公交车?|16路|28路)(?:是)?(?:几点(?:发车|开车|走|开|到站|能坐)?|什么时候(?:发车|开车|走|开|到站))/gu,'$1 时刻表')
    .replace(/(16路|28路)(?:换|转|坐|换到|怎么转|怎么换)(?=(?:16路|28路))/gu,'$1 换乘 ')
    .replace(/公交车?改(?:了)?(?:路线|线路|线|道)/gu,'公交改道')
    .replace(/(?:我想|我要|怎么|哪里能|哪里可以)?(?:找人)?下(?:一?盘|一?局)?象棋/gu,'下象棋')
    .replace(/马(?:为什么|怎么|为啥)?(?:会)?被绊住了?/gu,'绊马腿')
    .replace(/银幕(?:上的?)?飞蛾的?影子/gu,'银幕蛾影')
    .replace(/抱着?窗(?:户)?上(?:公交车?|车)/gu,'抱 窗 公交车')
    .replace(/(?:蓝色|蓝布)(?=针线包)/gu,'蓝布包 ')
    .replace(/(?:旧看图软件|旧软件)(?=丢了一条鱼)/gu,'旧软件 ')
    .replace(/(?:丢了|少了?)一条鱼/gu,'少了一条鱼')
    .replace(/会跑的马/gu,'跑马')
    .replace(/半张电影票/gu,'半张 散场票')
    .replace(/六张(?:照片|相片|相纸)(?:是)?(?:怎么|如何|怎样)?拼(?:回去|起来|在一起)?/gu,'六格 拼图')
    .replace(/(报纸|广告|报上)上?的?(黄?鞋)子?(?:被谁|谁给|谁)?剪(?:掉|走)?了?/gu,'$1 $2 剪')
    .replace(/(黄鞋|雨鞋|广告)(?:怎么|为什么)?(?:少|缺|剪掉)了?一角/gu,'$1 缺角')
    .replace(/印刷工单/gu,'工单')
    .replace(/(?:车?窗外|公交车外)(?:那匹|有一匹|有匹|的)?(红马|跑马|马)/gu,'车窗外 $1')
    .replace(/江面(?:的)?水位播报/gu,'江面 报水位')
    .replace(/(?:身穿|穿着?)?(黄雨衣)(?:的那个|的|那个)(姑娘)/gu,'$1 $2');
  const sitePhrases={
    forum:'栖川在线 栖川论坛 论坛',pic:'小港图床 图床 小港',home:'风铃小屋 风铃 空间',press:'栖川晚报网 栖川晚报 晚报',
    dv:'逆光社 摄影社',radio:'江面电台 电台',room:'北栈资料室 资料室 档案室'
  };
  const sites=new Map(Object.entries(sitePhrases).flatMap(([id,names])=>names.split(' ').map(n=>[n,id])));
  const siteWords=[...sites.keys()].sort(longest);
  const primary={
    散场:['print','show'],散场启事:['print','show'],散场代读:['show','print'],
    主题号37:['seek','print','show','sub'],失物版37:['seek','print','show','sub'],帖号37:['seek','print','show'],
    北栈十六号傍晚:['seek','source','print','sub'],十六号傍晚:['seek','source','print','sub'],
    失踪:['source','reprint','copies'],北浅:['source','reprint','copies'],b4:['source','reprint','proof'],
    b4081607:['source','reprint','proof'],窗扣:['l62','show'],乙机:['show','l62','blue','deck'],
    室内杂声:['blue','register','guest-8'],蓝单26:['blue','register','guest-blue'],
    同一把椅子:['now','ledger'],同一把长椅:['now','ledger'],红票:['now','ledger'],
    旧图:['old','offline','ledger'],旧照:['old','offline'],换图:['ledger','quote'],图栏:['ledger','pic'],摄影版:['photo','quote'],
    会员号:['migrate','relay'],续挂:['seek-end','rules','seek','migrate'],机位:['show','l62'],印样:['l62','claim'],小样:['l62','claim'],
    二两冰:['seek','errata'],找人:['seek','rules'],寻人:['seek','rules'],失物版:['rules','seek'],一楼:['photo'],
    五寸:['claim','l62'],黄雨衣:['topic','seek','quote','source'],逆光社:['show','dv','guest'],
    同名文件:['dkpDesk','mdrName'],
    旧网址:['wbkDesk','ehtAsk'],死链:['wbkDesk','ehtAsk'],
    南门:['ndlMarket','mdrAsk','mdrDesk'],南门夜市:['ndlMarket'],南门夜修铺:['mdrDesk','mdrAsk'],
    头像接力:['relayPic'],螃蟹头像接力:['relayPic'],小蟹:['cabbage','relayPic']
  };
  function rank(rows,q,opts){
    if(rows.length<2)return rows;
    const name=tidy(q);
    const preferred=primary[rewrite(name)];
    // 只在输入完整昵称且本人小屋已经命中时提到前面，保留「@」发言顺序。
    const home=Array.isArray(preferred)||!Q.people?null:rows.find(({r})=>r.site==='home'&&Q.people[r.author]?.id===r.id&&tidy(r.author)===name);
    const map=home?[home.r.id]:preferred;
    if(!Array.isArray(map))return rows;
    // 只提已经命中的原件。输入了作者时保留原索引按时间排的发言次序。
    if(opts.author)return rows;
    const head=map.map(id=>rows.find(item=>item.r.id===id)).filter(Boolean);
    return head.length?head.concat(rows.filter(item=>!head.includes(item))):rows;
  }

  // 常见说法取自公开的站名、物件名及玩家会读到的版面用语。
  // 词与词之间不存关系，尤其不由物件猜人、不由人名补号码。
  const vocabulary=[...new Set([
    ...aliases.map(s=>s.split(' ')[0]),...siteWords,
    ...('北栈 黄雨衣 雨衣 雨披 失物版 寻人 找人 还找 版规 结帖 七楼 引用 截图 留底 小图 副本 旧照 旧闻 摄影版 失踪 末班船 停航 摄影帖 机位 长椅 渡船 末班 停航 原图 贴图 图栏 换图 '+
    '旧站 搬家 门牌 黄猫 签名 断链 友链 底板 灯笼 眼镜 猫头 头像 主页 小屋 机房 电脑 接力 地图 蟹钳 画板 旧游戏 存档 屏保 芦桥 攻略 鱼名 '+
    '校样 剪报 原稿 原题 稿件 标题 专题 更正 转载 晚报 网摘 来源 转帖 纸条 广告 比赛 名次 第一 第三 赛跑 雨靴 铜哨队 旧码头 招工 菜单 搬迁 '+
    '五寸 相片 冲印 白边 小样 认领 影印 后窗 放映 片头 留言板 留言 电影 胶片 声轨 时间线 双钟 船钟 校时 录音 收音 校时台 话筒 甲机 乙机 录像带 七格 候船室 凳子 塑料凳 白杠凳 脚套 二手 转卖 '+
    '纪念 近况 在线 十五年 周年 三格 毕业 同学 合照 亮灯 窗户 晚亮 排班 每年 周三 每周三 夜班 洗衣店 节目表 值机簿 点歌信 点歌本 老照片 失效 修复 资料 档案 影像 '+
    '夜校 末班公交 末班车 公交车 公交 站牌 时刻表 纸坊桥 晒纸街 红马 月牙里 车窗 换乘 灯光 星星靠站 练习片 招新 道具照 口琴 木头巴士 八颗星 排练时间 海盐汽水 小窗看图 旧软件 蓝鱼 压缩包 六格 花窗 试色条 拼图 雨鞋 广告 工单 蓝联 黑联 方角 复印件 过期广告 底纸 票根 针线包 大针 坐垫 拼布 银幕 蛾影 散场票 手帕伞 运动会 天气预报 风旗 '+
    '花窗 试印条 试色纸 六张 六格拼图 拼照片 针线包 蓝布包 拼布坐垫 纸蛾 手影 影子 散场票 票根 银幕蛾影 西堤 手帕降落伞 竹筐 冰棍车 天气预报 风向 '+
    '黄鞋 雨鞋 雨鞋广告 小广告 旧报纸 报纸 广告 缺角 套印 对版 旧软件 旧看图软件 看图软件 少了一条鱼 汽水 海盐汽水 黄夹子鱼 鱼缸 蓝鱼 丢帧 动图 星星 演星星 小剧场 '+
    '公交改道 公交车 站台 改道 改线 十六路 二十八路 公交时刻表 公交车时刻表 时刻表 车窗外 车窗 红马 跑马 卷帘门 晒纸街 夜校 月牙里 纸坊桥 夜景 '+
    '水位 水尺 小数点 播报 双面磁带 翻面 停电 糖纸 试播带 节目带 试播机 录音机 随身听 深夜 广播剧 深夜广播剧 借一场雨 配音 拟音台 馄饨摊 黄豆 竹筛 馄饨 夜宵摊 雨声 '+
    '周三棋摊 棋友 老棋友 找棋友 轮班棋局 下象棋 下棋 马走日 象走田 马怎么走 走格 跳马 网吧高分榜 高分榜 暖壶桌 小黑板 机房夜校 开水 360分 120分 三百六 电脑课 鼠标课 图标配对 图标连连看 '+
    '自行车 单车 车铃声 车铃合唱 车铃琴 合唱 合奏 铃铛 音乐游戏 拍子 自行车铃声 自行车合唱 过桥八拍 第四声部 招募 '+
    '庙会街 网上庙会 灯会 灯市 元宵灯会 逛摊 转灯 点灯 换灯片 灯片 糊灯笼 糖纸摊 西门 西门书市 旧书 旧书摊 旧书交换会 换书 书签 以书换书 换书会 书市 书摊 旧书夹页 夹页插画 '+
    '珠算班 珠算课 珠心算 拨珠子 上珠 下珠 进位 口诀图 手指图 右手图 食指 手指 小桥 旧街道图 暑期班 街道图 一米小路 橱顶 迷宫 '+
    '白猫 寻物启事 找猫 找白猫 公告栏 招领 爪印 四张纸 南门 夜市 面摊 面馆 面券 团购帖 拼单 凑单 吃面 面条 第四碗面 三人 三个人 四碗面 '+
    '修钟 修表 修钟摊 修表匠 修闹钟 轮子 催人 下台 走路的闹钟 闹钟背面 打字 练打字 打字练习 拼音 盲打 送货小车 送货 右边 同学 零个字 两张 xian 练习单 '+
    '伞骨 伞面 伞当镜头 转伞 街景 万花筒 两扇窗 八根伞骨 露天电影 露天放映 电影票 露天场 银幕 放映机 飞反了 飞机 爸爸 下午四点 折叠凳 '+
    '装箱 借箱 打包 收拾行李 收拾行李箱 先开箱 搬家游戏 装行李 箱签 搬家单 打弹珠 弹珠游戏 玻璃珠 玻璃球 打玻璃球 弹子盘 弹子游戏 弹球 南街 两颗 两粒 口袋 笔筒 鞋盒盖 雨天班 抽屉 弹蓝 撞橘 '+
    '码头 车站 轮船 车票 票根 手绘 相册 旧帖 电影 黑屏 窗帘 旧刊 昨日投稿 朋友 贴纸 值班 改名 迁移 签名图').split(' ')
  ])].sort(longest);
  const requests=/^(?:(?:请问|我想|我要|怎么|哪里能|想|去)(?:玩一下|玩|去玩|赶上|赶|搭|坐|去坐|试试|看一下|看看)|请问(?:一下)?|(?:我想|我要|怎么|哪里能|如何)?(?:领养|领取|领回|领)(?:一只)?(?=(?:小螃蟹|小蟹|螃蟹))|我想(?:找|查|搜)(?:一?下)?|我记得|有谁知道|有谁记得|谁还记得|谁记得|能不能找|帮我(?:找|查|搜)(?:一?下)?|找一下|查一下|搜一下|关于|记不清|哪一页是|有没有|是不是|能找到|有个|有篇|有谁)/u;
  const loose=/(?:怎么(?:玩|画|拼回去|拼|缝|坐|做|接|走)|从哪里|谁捡了|谁丢的?|那匹|那盏|借了?|一盘|一局|上那只|上那匹|各位|做的|旁边|边上|旁的|模拟|坐着|换到|哪里能|我想玩|我想|想玩|小游戏|给谁|怎么才能|能不能|身穿|穿着|穿|到底|换了|还有|有没有|有人|一条|那个|那张|那篇|那条|那只|哪个|哪张|哪篇|当年|之前|帖子|一篇|一个|的帖子|里面|有谁|什么|怎么|为什么|哪里|哪儿|在哪|在哪儿|去哪|搬去|搬哪|那里|时候|我记得|帮忙|一下|举着|拿了|给我|来着|给鱼|[拿登的是有这那了着啊呢谁还把被去到缺也嘛吗和跟给个呀请问])/gu;
  const intent=s=>s.replace(requests,'').replace(/(?:哪儿|在哪儿?|在哪里|来着|那个帖子|那篇帖子|那篇文章|的帖子|的帖|的那篇|的贴子|怎么领养|怎么领|怎么找|在哪找|搬去哪|去哪了|怎么搜|那一篇|怎么查|[吗呢啊呀])+$/u,'');
  // 这些说法只有在原句没找到、物件名已拆出时才剔除。数字与残留的陌生词继续限制查询。
  const filler=/(?:能不能|人记得|我想翻一翻|上那张|那个能|那段|那一场|小时候|我想帮|哪能玩|哪里能玩|想学|教我|学一下|我想听|我想逛|我想去|我想看|一起玩|怎么拨|怎么用|怎么换|怎么放|撕掉|还能|带我去|帮我找|找找|都叫|捡到|想玩|怎么玩|[敲听用看上能玩里打说找逛骑再])/gu;
  const unique=xs=>[...new Set(xs.filter(Boolean))];
  const visible=r=>r.visibility==='public';
  function authors(q,opts,near=false){
    if(!near&&q.length<2)return [];
    const allow=opts.allowed||visible;
    const found=new Set();
    for(const r of Q.searchRecords()){
      const n=r.author;
      if(found.has(n)||n.length<2||(!near&&!q.includes(n)))continue;
      const p=r.id===r.page?r:Q.pages[r.page];
      if(allow(r)&&p&&(r===p||allow(p)))found.add(n);
    }
    return [...found].sort(longest);
  }
  // 前缀、后缀和有空格的整词才有资格当站名和人名，正文里的“换论坛”仍是正文。
  function extract(raw,opts){
    const filters={...opts};
    const typed={};
    const put=(k,v)=>{
      const prior=filters[k];
      const a=k==='site'?sites.get(rewrite(tidy(prior)))||prior:k==='year'?String(prior||'').replace(/年$/,''):tidy(prior);
      if(prior&&a!==tidy(v))return false;
      if(!prior)typed[k]=filters[k]=v;
      return true;
    };
    let s=simplify(raw).trim();
    if(!s||s.length>110)return null;
    // 原查询已尝试过显式条件。长句改写时只认已知语法，条件本身不作昵称猜测。
    if(s.includes(':')){
      const rest=[];
      for(const bit of s.split(/[\s,、;]+/u)){
        if(!bit.includes(':')){rest.push(bit);continue;}
        const match=bit.match(/^([^:]+):([^:]+)$/u);
        if(!match)return null;
        const [,label,value]=match;
        if(/^(?:站点?|站名|网站|site)$/u.test(label)){
          const site=sites.get(tidy(value))||(Object.hasOwn(Q.sites,value)&&value);
          if(!site||!put('site',site))return null;
        }else if(/^(?:年份?|year)$/u.test(label)){
          const year=value.replace(/年$/u,'');
          if(!/^(?:19|20)\d{2}$/u.test(year)||!put('year',year))return null;
        }else if(/^(?:用户|作者|user|author)$/u.test(label)){
          if(!tidy(value)||!put('author',value))return null;
        }else return null;
      }
      s=rest.join(' ');
    }
    let stamp='';
    const date=s.match(/(?<!\d)((?:19|20)\d\d)[年./-](\d{1,2})[月./-](\d{1,2})日?(?!\d)/u);
    if(date){
      const [literal,y,m,d]=date;
      if(+m<1||+m>12||+d<1||+d>31||!put('year',y))return null;
      stamp=y+m.padStart(2,'0')+d.padStart(2,'0');
      s=s.replace(literal,' ');
    }
    if(s.includes('/'))return null;
    s=rewrite(s.replace(/[^\p{L}\p{N}@]+/gu,' ').trim());
    const year=s.match(/(?<!\d)(?:(?:19|20)\d\d(?!\d)年?|(?:0[7-9]|1\d|2[0-4])年)/u);
    if(year){
      const y=year[0].replace(/年$/,'');
      if(!put('year',y.length===2?'20'+y:y))return null;
      s=s.replace(year[0],' ').trim();
    }
    const unglue=v=>v.trim().replace(/^(?:发过的|发的|写的|里面的|里的|里面|站里|的|在)\s*/u,'').replace(/(?:在|里面的|里的|里面|的)$/u,'').trim();
    s=intent(s).replace(/^(?:我想|我要|帮我|想)在/u,'').trim();
    if(year||date)s=unglue(s);
    const names=authors(s,opts);
    function edge(token){
      if(s.startsWith(token))return 0;
      if(s.endsWith(token))return s.length-token.length;
      const i=s.indexOf(' '+token+' ');
      return i<0?-1:i+1;
    }
    function remove(i,len){s=unglue(s.slice(0,i)+' '+s.slice(i+len)).replace(/ +/g,' ');}
    const at=s.indexOf('@');
    if(at>=0){
      const n=names.find(name=>s.startsWith(name,at+1));
      if(!n||!put('author',n))return null;
      remove(at,1+n.length);
      if(s.includes('@'))return null;
    }
    // 允许“小半卷 2008 逆光社 放映单”等顺序。最多一个站、一个昵称。
    let siteDone=Object.hasOwn(typed,'site'),authorDone=at>=0||Object.hasOwn(typed,'author');
    for(let i=0;i<2;i++){
      const name=!authorDone&&names.find(n=>edge(n)>=0);
      if(name){
        if(!put('author',name))return null;
        authorDone=true;remove(edge(name),name.length);continue;
      }
      const site=!siteDone&&siteWords.find(n=>edge(n)>=0);
      if(site){
        if(!put('site',sites.get(site)))return null;
        siteDone=true;remove(edge(site),site.length);continue;
      }
      break;
    }
    s=intent(s.replace(/^的/u,'').trim());
    return {body:s,typed,filters,stamp,names};
  }


  // 将标题里仍记得的连续片段作为证据。数字、零散的单个字和未输入的余下标题不拿来补全。
  function cut(text,at){
    let pos=0,rest='',size=0;
    const pieces=[];
    while(pos<text.length){
      const term=at(text,pos);
      if(term){pieces.push(term);pos+=term.length;size+=term.length;}
      else rest+=text[pos++];
    }
    return {pieces:unique(pieces),rest,size};
  }
  // 只看首字相符的词。词表已经按长短排好，长名优先。
  const initials=new Map();
  for(const word of vocabulary){
    if(!initials.has(word[0]))initials.set(word[0],[]);
    initials.get(word[0]).push(word);
  }
  function words(text,names=[]){
    return cut(text,(source,i)=>{
      const word=initials.get(source[i])?.find(k=>source.startsWith(k,i));
      const name=names.find(k=>source.startsWith(k,i));
      return name&&(!word||name.length>word.length)?name:word;
    });
  }
  // 缓存只含原题名的字形转换。每次仍对当前页面逐一查权限，改题即失效。
  const normalizedTitles=new WeakMap();
  function titleParts(text,opts,fragments=false){
    const q=tidy(text);
    if(q.length<4||q.length>52||/[a-z]/.test(q))return [];
    const allow=opts.allowed||visible;
    const matches=[];
    for(const p of Object.values(Q.pages)){
      if(p.teaser||p.visibility!=='public'||!allow(p)||p.id==='topic'&&Q.visitorRecord(p)!==p)continue;
      let cached=normalizedTitles.get(p);
      if(!cached||cached.source!==p.title){cached={source:p.title,text:tidy(p.title)};normalizedTitles.set(p,cached);}
      const title=cached.text;
      const part=cut(q,(source,i)=>{
        if(!title.includes(source.slice(i,i+2))||i+1>=source.length)return '';
        let j=i+2;
        while(j<source.length&&title.includes(source.slice(i,j+1)))j++;
        return source.slice(i,j);
      });
      if(fragments?part.size<3:part.size<4||part.size<q.length*.4)continue;
      const rest=part.rest.replace(loose,'');
      if(!fragments&&/\d/.test(rest))continue;
      matches.push({...part,rest,score:part.size*3-rest.length*2-Math.max(0,title.length-part.size)*.25});
    }
    return matches.sort((a,b)=>b.score-a.score).slice(0,3);
  }
  function* guesses(s,opts,names){
    const parsed=words(s,names);
    const spare=tidy(parsed.rest).replace(filler,'').replace(loose,'');
    const variants=new Set();
    // 先试只去口头禅的整句，再用实词相交。不能丢失未识别的编号和约束。
    if(parsed.pieces.length&&(!spare||parsed.pieces.length>1&&/^(?:照片|报道|文章|图片|相片|新闻|接|做|里|从回|从|回)$/.test(spare))){
      const key=parsed.pieces.join(' ');
      variants.add(key);yield key;
    }
    for(const part of titleParts(s,opts)){
      const more=words(part.rest,names);
      const left=more.rest.replace(/^(?:照片|图片|相片)$/u,'');
      if(left&&(left.length>1||part.size<6||/\d/.test(left)))continue;
      const key=unique([...part.pieces,...more.pieces]).join(' ');
      if(!key||variants.has(key))continue;
      variants.add(key);yield key;
      if(variants.size===3)break;
    }
  }

  // 主页工具没有单独的文章。只在公开的住户页里找屋主，不把昵称当作他人身份。
  const visits=/(?:头像|头象|留言|留个言|脚印|脚映|踩踩|踩一踩|串门|主页|主叶|小屋|空间)/u;
  function navigation(raw){
    if(/[:：@＠]/u.test(raw))return '';
    const value=intent(tidy(raw)).replace(/^(?:我想|我要|怎么|在哪|哪里能)?(?:去|查看|打开|看一下|看看|回看|回去看|翻翻|找)?/u,'');
    if(/^(?:我想|我要|想)?(?:收|读|看)(?:一封)?(?:信|回信|来信)$/u.test(value))return 'mail';
    if(/^(?:(?:校对员?|值班|值班校对员|我的|自己的)?(?:信箱|邮箱|收件箱)|(?:我的|自己的)(?:信件|来信|回信))$/u.test(value))return 'mail';
    if(/^(?:我的|我留的|我写的|我自己的|自己的)(?:留言|脚印)$/u.test(value))return 'notes';
    return '';
  }
  // 把要去的房间和查帖分开。公开记录照常显示，只有校对席能接上私人的那一页。
  function deskQuery(raw){
    if(/[:：@＠]/u.test(raw))return '';
    const ask=tidy(raw).replace(/幹/gu,'干').replace(/該/gu,'该').replace(/線/gu,'线').replace(/麼/gu,'么')
      .replace(/^(?:请问|求助|帮帮我|请告诉我)/u,'').replace(/(?:呀|啊|呢|吗|哦|了)$/u,'');
    if(/^(?:我是谁|(?:这款|这个|这)?(?:游戏)?(?:新手|入门|新手引导|新手教程|新手指南|入门教程|玩法说明|怎么开始|如何开始|怎么玩|如何玩|怎么玩的|玩什么|如何通关|怎么通关)|(?:怎么|如何)?开始游戏|(?:我)?(?:卡住|迷路|卡关|没有头绪|没头绪|玩不明白|找不到方向|不知道怎么玩|不知道要干什么|完全不知道要干什么|不知道怎么开始)|(?:目前的|当前的?|我的)?(?:任务|目标|主线|主线任务|值班任务|值班记|任务本|任务便签|支线任务|便签)(?:是什么|在哪儿?|怎么办|怎么做|怎么走|怎么过|卡住|怎么玩)?|(?:我想|我要|怎么|如何)?(?:继续|回到|接着做|回去做)主线(?:任务)?|(?:过关|通关|新手)(?:指引|提示|攻略))$/u.test(ask))return 'duty';
    const next=ask.replace(/^(?:我)?(?:第一次玩?|初次玩?|刚来|刚进来|是新手)/u,'').replace(/^(?:我)?(?:不知道|不清楚)/u,'');
    if(/^(?:我)?(?:现在|第一步|下一步|接下来|然后|一开始|开局|进来|刚开始)?(?:我)?(?:应该|需要|该|要|得|先|可以)?(?:干什么|做什么|干啥|做啥|干嘛|干吗|去哪里|去哪儿?|从哪儿?开始|怎么做|怎么办|怎么走|怎么玩|怎么继续|点哪里|点哪儿|看什么|找什么|做点什么|做些什么)$/u.test(next)||/^(?:下一步|接下来|下一步是什么|然后呢?|先干什么|第一步是什么|第一步)$/u.test(ask))return 'duty';
    const value=tidy(raw).replace(/^((我)?想|我要|怎么|怎样)?(打开|看看|去|查看|回看|翻翻)?/u,'')
      .replace(/動/gu,'动').replace(/靜/gu,'静').replace(/(了没|了吗|来着|呢|啊|了|吗)$/u,'');
    if(/^(?:可追问|谁回了我|回我的人|新回话|读回话|查留言|查脚印|我的脚印|(?:我的)?(?:风铃|风玲)留言|我的留言|留言本)$/u.test(value))return 'notes';
    if(/^(?:旧帖有动静|旧贴有动静|回访旧帖|旧帖回信|回看旧帖|旧楼回信)$/u.test(value))return 'echo';
    if(/^(?:街坊来信|街坊回信|我的回信|找回信|找回音|回信在哪儿?)$/u.test(value))return 'letters';
    if(/^(?:(?:重玩|从头玩|重新玩|再玩一次|再玩一遍)(?:小游戏|故事|游戏)?|(?:我的|找|翻|重看)?纪念照(?:片)?|我的抽屉)$/u.test(value))return 'replay';
    if(/^(?:接着逛|继续逛|接着玩|最近逛过|续玩|继续游戏|继续上次|上次玩到哪儿?|昨天玩到哪儿?|我玩到哪儿?|上次逛到哪儿?)$/u.test(value))return 'again';
    return navigation(raw)
  }
  Q.deskQuery=deskQuery;
  function homeRoute(raw,opts,parsed){
    if(!visits.test(simplify(raw))||!Q.people||!Q.pages.home)return;
    const meta=parsed||extract(raw,opts);
    if(!meta||meta.stamp)return;
    const {filters}=meta;
    if(filters.site&&(sites.get(rewrite(tidy(filters.site)))||filters.site)!=='home')return;
    const text=tidy(meta.body)
      .replace(/^(?:我想|我要|怎么|哪里能|想|我)?(?:去看|去|来|看看|看一下|看|查看|打开|点开|翻翻)?(?:给|到|去|在)?/u,'')
      .replace(/(?:在哪儿?|怎么找|在哪里|怎么打开|怎么看|怎么留|在哪看|怎么点|怎么进|来着)$/u,'');
    const match=text.match(/^(.*?)(?:家里|家|那儿|那里|空间|小屋)?(?:的|里)?(?:怎么)?((?:以前的|历年|旧|老|历史|换过的)?头像(?:沿革|墙|历史)?|(?:留|盖)(?:一?个)?脚印|脚印|留言(?:本|板)?|留个言|踩一踩|踩踩(?:小屋)?|串门|个人主页|主页|小屋|空间)$/u);
    if(!match)return;
    const [,owner,action]=match;
    const requested=(/^(?:街坊|网友|别人|朋友)$/u.test(owner)&&!Q.people[owner]?'':owner)||filters.author;
    const wanted=tidy(requested);
    const author=wanted&&Object.keys(Q.people).find(name=>tidy(name)===wanted);
    if((requested&&!author)||(filters.author&&tidy(filters.author)!==tidy(author)))return;
    if(!author&&['留言板','小屋','空间','主页'].includes(action))return;
    const id=author?Q.people[author].id:'home';
    const page=Q.pages[id],allow=filters.allowed||visible;
    if(!page||page.site!=='home'||!allow(page)||author&&page.author!==author)return;
    const matches=find('',{...filters,site:'home',author,allowed:r=>r.page===id&&allow(r)});
    const start=matches.find(({r})=>r.id===id)||matches[0];
    if(!start)return;
    return {id,author,avatar:action.includes('头像'),notes:/留言|留个言|脚印|踩/.test(action),row:start};
  }

  // 完整问句只换成网页里可查的词。仍用原有筛选、署名和公开范围。
  const phrases=[
    [/^(?:第?[7七]楼(?:的)?(?:原图|照片|图片|旧图|留底)|叠图(?:对照)?|白菜帮(?:存下|保存)?的(?:照片|图|原图))$/u,'七楼'],
    [/^(?:十五|15)年前的(?:照片|图|原图)$/u,'旧图'],
    [/^(?:(?:照片|图片|图)怎么(?:变了|换了|不一样了?)|(?:是)?谁(?:换|改)(?:了|的)(?:照片|图|图片)|(?:查|查看)?换图记录|原帖图址)$/u,'换图'],
    [/^(?:(?:我|自己|昨天|昨日|我昨天|我自己)的?(?:投的稿|投稿|重拍照|收件照|照片|拍的照片)|(?:长椅|椅子)上的(?:红船票|船票|红票|票)|小港收件照|重拍收件|收件照)$/u,'昨日投稿'],
    [/^(?:北栈)?(?:最后一张(?:照片)?|失踪前的?最后一张(?:照片)?|黄雨衣姑娘失踪(?:前的?最后一张(?:照片)?)?)$/u,'失踪'],
    [/^(?:逆光社)?(?:散场(?:前)?(?:代读|读的)?(?:失物版)?启事|散场(?:代读|前读的))$/u,'散场 启事'],
    [/^(?:(?:失物与寻人|失物版)(?:主题号|帖号|原楼号)?|主题号|帖号|原楼号)37$/u,'失物版 37'],
    [/^(?:北栈)?(?:16号傍晚|十六日傍晚|16日傍晚)$/u,'十六号傍晚'],
    [/^(?:查|看)?(?:晚报)?b4(?:版|原刊|来信|版原刊|版号|原文)$/u,'B4'],
    [/^(?:乙机|摄制组|逆光社|拍摄)?(?:的)?(?:机位图|机位示意图)$/u,'机位'],
    [/^(?:半截)?(?:木)?窗扣$/u,'窗扣'],
    [/^(?:黄衣服的?(?:女孩|姑娘)|谁拍的黄雨衣)$/u,'黄雨衣'],
    [/^(?:(?:小港)?图床怎么用|怎么用图床|怎么贴图)$/u,'贴图'],
    [/^(?:领(?:养|回|取)?(?:一只)?(?:小)?(?:桌宠|螃蟹|蟹)|桌宠)$/u,'小蟹'],
    [/^机位图$/u,'机位'],[/^(?:最后一班船|末班船)$/u,'最后一班'],
    [/^钓鱼$/u,'钓鱼'],[/^(?:画画|画一幅画)$/u,'像素画'],
    [/^(?:听广播|听电台)$/u,'江面电台'],[/^兔子灯笼$/u,'兔子灯'],
    [/^(?:哪天|什么时候)有流星雨$/u,'流星雨'],[/^放风筝$/u,'放风筝']
  ];
  function spoken(raw){
    const text=tidy(raw).replace(/^(?:请问|我想要|我想|我要|哪里能|哪里可以|我可以在哪|想)?(?:去|找找|找一下)?/u,'').replace(/(?:在哪儿?|在哪里|吗|呢|呀)$/u,'');
    return phrases.find(([pattern])=>pattern.test(text))?.[1]||Q.playPhrase?.(text)
  }
  function query(raw='',opts={}){
    if(!opts.allowed&&typeof pageAllowed==='function')opts=publicOptions(opts);
    const source=String(raw??'').slice(0,180);
    if(source.trim()&&!tidy(source))return [];
    const syntax=source.replace(/(^|\s)(?:站名|网站|網站)[:：]/gu,'$1站点:');
    const rows=find(syntax,opts);
    if(rows.length){
      // 内联条件与下拉框相矛盾时，不让前者悄悄覆盖后者。
      if(/[:：@＠]/u.test(syntax)&&(opts.year||opts.site||opts.author)){
        const {r}=rows[0],site=sites.get(rewrite(tidy(opts.site)))||opts.site;
        if(opts.author&&tidy(opts.author)!==tidy(r.author)||
           opts.year&&!r.at.replaceAll('-','').startsWith(tidy(opts.year).replace(/年$/,''))||
           Object.hasOwn(Q.sites,site)&&r.site!==site)return [];
      }
      return rank(rows,raw,opts);
    }
    if(!source.trim())return rows;
    const clean=simplify(raw);
    const fixed=rewrite(clean);
    if(fixed!==clean&&!/[\s:@]/.test(fixed)){
      const corrected=find(fixed,opts);
      if(corrected.length){
        const result=rank(corrected,fixed,opts);
        reasons.set(result,{key:fixed,typed:{}});
        return result;
      }
    }
    const meta=extract(raw,opts);
    if(!meta)return rows;
    const {body,filters,typed,stamp}=meta;
    const home=homeRoute(source,opts,meta);
    if(home){
      const result=[home.row];
      reasons.set(result,{key:'',typed:{...typed,site:'home',author:home.author}});
      return result;
    }
    const attempts=new Set(),literal=source.normalize('NFKC').toLowerCase().trim();
    function retry(key){
      if(stamp)key=(key+' '+stamp).trim();
      if(attempts.has(key)||!key&&!Object.keys(typed).length)return;
      if(!Object.keys(typed).length&&literal===key)return;
      attempts.add(key);
      let result=find(key,filters);
      if(!result.length)return;
      if(key)result=rank(result,key,filters);
      else if(filters.author){
        const own=filters.site==='home'&&Q.people?.[filters.author]?.id;
        const order=({r})=>r.id===own?3:r.page===own?2:r.id===r.page?1:0;
        result.sort((a,b)=>order(b)-order(a));
      }
      reasons.set(result,{key,typed});
      return result;
    }
    const alias=spoken(source)||spoken(body);
    if(alias){
      const result=retry(alias);
      if(result)return result;
    }
    const first=retry(body);
    if(first)return first;
    if(!body||body.length>60)return rows;
    for(const key of guesses(body,filters,meta.names)){
      const result=retry(key);
      if(result)return result;
    }
    return rows;
  }
  Q.find=query;

  // 输入者没有写出的新词只能来自这些公开短语。不给残缺的标题接上后半句。
  // 只比较一处误写或颠倒。号码、日期和过短的片段不拿来互猜。
  function near(a,b){
    if(a===b||Math.max(a.length,b.length)<3||Math.abs(a.length-b.length)>1||/[\da-z]/i.test(a+b))return false;
    if(a.length>b.length)return near(b,a);
    let i=0;
    while(i<a.length&&a[i]===b[i])i++;
    if(a.length!==b.length)return a.slice(i)===b.slice(i+1);
    return a.slice(i+1)===b.slice(i+1)||
      a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2);
  }
  function publicOptions(opts){
    const policy=opts.allowed||(typeof pageAllowed==='function'?pageAllowed:null);
    return {...opts,allowed:r=>visible(r)&&(!policy||policy(r))};
  }
  const smaller={
    黄雨衣:'雨衣',印样:'小样',签名图:'签名',放映单:'放映',旧图:'旧照',交接簿:'交接',逆光社:'逆光',
    每周三:'周三',钓鱼存档:'钓鱼',螃蟹:'小蟹',七楼:'7楼',毕业照:'毕业',友情链接:'友链',
    红票:'船票',塑料凳:'凳子',酸梅汤:'梅汤',旧码头:'码头',纪念页:'纪念'
  };
  const starts=['摄影版','机房','点歌','旧码头','毕业照','站务','图床'];
  function suggest(raw='',options={}){
    if(navigation(raw))return [];
    const original=tidy(raw);
    const opts=publicOptions(options);
    const hints=[],tried=new Set([original]);
    function offer(term){
      if(!term||term.length>24||hints.length===4||tried.size>15)return;
      const value=tidy(term);
      if(value.length<2||tried.has(value)||/^\d+$/.test(value))return;
      tried.add(value);
      if(find(term,opts).length)hints.push(term);
    }
    if(!original){
      if(!String(raw||'').trim())starts.forEach(offer);
      return hints;
    }
    const q=rewrite(original);
    if(/^[@＠][^\s@＠]{2,12}$/u.test(String(raw))){
      const names=authors('',opts,true);
      const nearNames=names.filter(name=>q===name||near(original,name));
      if(nearNames.length===1)offer('@'+nearNames[0]);
      return hints;
    }
    const terms=words(q).pieces;
    if(q!==original)offer(q);
    if(terms.length>1&&terms.length<=5)offer(terms.join(' '));
    // 优先保留读者写下的完整名词，过宽的站名排在最后。
    for(const term of terms.filter(t=>!sites.has(t)))offer(term);
    if(q.length<=9){
      for(const candidate of vocabulary){
        if(near(q,candidate))offer(candidate);
      }
    }
    if(hints.length<3&&q.length>=4){
      for(const part of titleParts(q,opts,true)){
        for(const text of part.pieces.sort(longest))if(text.length>=3&&text.replace(loose,'').length>=2)offer(text);
      }
    }
    for(const term of terms)if(Object.hasOwn(smaller,term))offer(smaller[term]);
    for(const term of terms.filter(t=>sites.has(t)))offer(term);
    return hints;
  }
  Q.suggest=suggest;

  // 清掉筛选会同时丢掉其余条件。这里先试逐项放宽，按钮上显示同一可见范围的实际数量。
  // 调用者必须点选建议才会新开一次搜索，原查询仍在浏览历史里。
  const names={year:'年份',site:'网站',author:'作者'};
  function fields(source){
    return {site:source.site||'',year:source.year||'',author:source.author||'',fold:source.fold!==false};
  }
  function explain({key,typed}){
    return [key?`「${key}」`:'',typed.year&&typed.year+' 年',Q.sites[typed.site],typed.author&&'@'+typed.author].filter(Boolean).join(' · ');
  }
  function recover(q,opts,meta){
    const results=[];
    const used=new Set();
    function add(value,changed,label){
      const fieldsOnly=fields(changed);
      if(!value&&!fieldsOnly.year&&!fieldsOnly.author&&!fieldsOnly.site)return;
      const hash=JSON.stringify([value,fieldsOnly]);
      if(used.has(hash)||results.length>=4)return;
      used.add(hash);
      const count=query(value,{...fieldsOnly,allowed:opts.allowed}).length;
      if(count)results.push({value,options:fieldsOnly,label,count});
    }
    if(opts.author){
      const original=tidy(opts.author),candidate=rewrite(original);
      const pool=authors('',publicOptions(opts),true);
      const matches=pool.filter(n=>n===candidate||near(original,n));
      if(matches.length===1&&matches[0]!==opts.author){
        const author=matches[0];
        add(q,{...opts,author},'作者改为 @'+author);
      }
    }
    function omit(key){
      if(opts[key])add(q,{...opts,[key]:''},'不限'+names[key]);
      if(meta?.typed[key]){
        const keep=fields(meta.filters);
        keep[key]='';
        const value=meta.stamp&&key!=='year'?(meta.body+' '+meta.stamp).trim():meta.body;
        add(value,keep,'去掉词里的'+names[key]);
      }
    }
    for(const k of Object.keys(names))omit(k);
    if(!results.length){
      const active=Object.keys(names).filter(k=>opts[k]);
      if(active.length>1)for(const k of active){
        add(q,{fold:opts.fold,[k]:opts[k]},'筛选只留'+names[k]);
      }
    }
    return results;
  }
  function searchButton({label,count,value,options}){
    const button=document.createElement('button');
    button.type='button';button.className='tool';
    button.textContent=label+' · '+count+' 项';
    button.addEventListener('click',()=>searchFor(value,options));
    return button;
  }
  // 只收已经出现在阅读区里的这些字。收起的原件、屏外楼层和私人来信都不作联想。
  const seenWords=['启事','散场','北栈','十六号傍晚','失物版','黄雨衣','最后','失踪','北浅','B4','逆光社','摄影版','红票','凳子','长椅','代读','后窗','窗扣','蓝单','室内杂声','乙机','机位'];
  function collectWords(){
    if(S.guest||Q.practicing?.()||S.hidden||!paper||!paper.clientHeight)return;
    const prior=Array.isArray(S.story.findWords)?S.story.findWords:[];
    const list=new Set(prior.filter(w=>seenWords.includes(w)));
    if(list.size===seenWords.length)return;
    const scope=dlg.open?ins:paper;
    const box=scope.getBoundingClientRect();
    const selector=dlg.open?'.rvFragment':'h1,.quote-text,.hit-link span,.hit-link b,.rvNotice,.rvStub,.rvClip,blockquote,.pressSlip,.proofbox';
    for(const el of scope.querySelectorAll(selector)){
      if(el.closest('.private,.mailbox'))continue;
      const rect=el.getBoundingClientRect();
      if(!rect.width||rect.bottom<=box.top||rect.top>=box.bottom)continue;
      const text=el.innerText;
      for(const word of seenWords)if(text.includes(word)&&!list.has(word)){
        const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
        let node;
        while((node=walker.nextNode())){
          const at=node.data.indexOf(word);if(at<0)continue;
          const range=document.createRange();
          range.setStart(node,at);range.setEnd(node,at+word.length);
          const piece=range.getBoundingClientRect();
          if(piece.width&&piece.top>=box.top-1&&piece.bottom<=box.bottom+1){list.add(word);break}
        }
      }
    }
    if(list.size!==prior.length)S.story.findWords=[...list];
  }
  // 玩家从剪报点去另一页时，下一页也能用刚才抄到的词。普通重绘不收词。
  if(typeof paper!=='undefined')paper.addEventListener('click',e=>{
    if(e.target.closest('[data-go]')&&['photo','quote','topic','source','reprint','print','show','seek','sub','ledger','blue','l62'].includes(here().id))collectWords();
  },true);
  Q.noteSearch=(term,opt)=>{
    if(S.guest||Q.practicing?.())return;
    collectWords();
    if(Q.fullTitleQuery(term)&&query(term,{...fields(opt),allowed:pageAllowed}).some(h=>h.r.manualOpen))
      S.story.sawFullTitle=true;
  };
  function previous(v,queryOnly=false){
    const t=tab();
    for(let i=t.at-1;i>=0;i--){
      const p=t.stack[i];
      if(p.id==='search'){
        if(p.findGuest!==!!S.guest)break;
        if(queryOnly&&p.q&&p.q!==v.q)return {page:p,delta:i-t.at};
      }else if(!queryOnly&&p.id!=='dead'){
        if(S.guest&&(!R[p.id]||!pageAllowed(R[p.id])))return;
        return {page:p,delta:i-t.at};
      }
    }
  }
  const returnButton=(delta,label)=>`<button type="button" class="find-return" data-find-return="${delta}">${esc(label)}</button>`;
  Q.searchTrail=v=>{
    const prev=previous(v,true);
    return prev?returnButton(prev.delta,'上次查询 ↶'):'';
  };
  const reports=new Set(['topic','source','reprint','copies','ledger','proof']);
  const reportQuery=/^(?:黄雨衣|北栈|最后|失踪|北浅|b4|最后一张(?:照片)?|黄雨衣姑娘|北栈黄雨衣)$/u;
  Q.orderSearchPage=(v,res)=>{
    if(S.guest||v.author||v.site||v.year||!res.length)return;
    const origin=previous(v)?.page;
    if(!origin||!reports.has(origin.id)||!reportQuery.test(tidy(v.q)))return;
    const at=res.findIndex(h=>h.r.id===origin.id);
    if(at>=0&&at<10){
      const [current]=res.splice(at,1);
      current.origin=true;
      res.splice(Math.min(9,res.length),0,current);
    }
  };
  function sources(v,key,origin){
    if(S.guest||v.site||v.author||v.year||!origin)return '';
    const current=origin.page.id;
    const photo=/^(?:(?:昨天|昨日|自己|我|我自己|我昨天)的?)?(?:投稿|重拍照|收件照|红票|红船票|同一把椅子|同一把长椅|同一张长椅)$/u.test(key);
    if(!photo&&!(reports.has(current)&&reportQuery.test(key)))return '';
    const refs=photo?[['now','收件照'],['quote','七楼引用'],['ledger','图栏交接簿']]:
      [['seek','失物版原楼'],['photo','摄影帖'],['source','B4 原刊'],['reprint','港口快讯 · 网摘']];
    const items=refs.filter(([id])=>id!==current&&pageAllowed(R[id])).map(([id,name])=>a(id,name+' ↗')).join('');
    const label=photo?'同一图址':current==='topic'?'这份稿提到的出处':'相关原页';
    return `<nav class="find-sources"><div>当前页　${returnButton(origin.delta,pageTitle(current)+' ↶')}</div><div>${label}　${items}</div></nav>`;
  }
  const findButton=(value,label)=>`<button type="button" class="jump" data-find-query="${esc(value)}">${esc(label)}</button>`;
  function clipped(){
    if(S.guest||Q.practicing?.())return '';
    for(const card of S.clips){
      const r=R[card.id];
      if(!r||!pageAllowed(r)||r.visibility!=='public'||!card.quote||r.teaser)continue;
      const line=card.quote.trim().split(/[。！？\n]/u)[0].slice(0,30);
      if(line.length<2||!r.text.includes(line))continue;
      return findButton(line,'改查摘录「'+line+'」');
    }
    return '';
  }
  function refine(v,res){
    const q=v.q||'',key=tidy(q),buttons=[];
    if(!q||S.guest||Q.practicing?.())return '';
    const prev=previous(v,true)?.page;
    let note='';
    const smaller=q.replace(/[\s，,、；;]+[^\s，,、；;]+$/u,'').trim();
    if(smaller&&smaller!==q){
      if(prev?.q===smaller&&JSON.stringify(fields(prev))===JSON.stringify(fields(v))){
        const count=query(prev.q,{...fields(prev),allowed:pageAllowed}).length;
        if(count>res.length)note='刚才搜「'+esc(prev.q)+'」有 '+count+' 项，加上「'+esc(q.slice(smaller.length).replace(/^[\s，,、；;]+/u,''))+'」剩 '+res.length+' 项。';
      }
      buttons.push(findButton(smaller,'撤掉最后一词'));
    }
    if(!res.length)buttons.push(clipped());
    const known=Array.isArray(S.story.findWords)?S.story.findWords:[];
    if(res.length>3&&!/[\s:：@＠]/u.test(q)&&key.length>=2&&key.length<15){
      const candidates=key==='散场'?['启事','失物版','北栈']:key==='北栈'?['十六号傍晚','黄雨衣','最后','摄影版']:['北栈','黄雨衣','启事','散场','失物版','失踪','摄影版','逆光社','后窗','蓝单'];
      for(const word of candidates){
        if(!known.includes(word)||key.includes(tidy(word)))continue;
        const value=q+' '+word;
        const n=query(value,{...fields(v),allowed:pageAllowed}).length;
        if(n&&n<res.length)buttons.push(findButton(value,'＋ '+word+' · '+n+' 项'));
        if(buttons.length>=3)break;
      }
    }
    return note||buttons.some(Boolean)?`<div class="find-refine">${note||((res.length>3&&smaller===q)?'加一个见过的词　':'')}${buttons.join('')}</div>`:'';
  }
  Q.searchExtras=(v,res,n)=>{
    const q=v.q||'',key=tidy(q),origin=previous(v);
    if(n||!q)return '';
    const back=!res.length&&origin?returnButton(origin.delta,'回到刚才那页 ↶'):'';
    const sound=!S.guest&&res.some(({r})=>['blue','register','deck','show','l62'].includes(r.id))&&/蓝单|乙机|乙卷|室内杂|窗扣|船钟/.test(rewrite(key));
    const need=sound&&Q.tapeMissing?.();
    const tape=need?`<aside class="find-tape">${need.target==='deck'?'船钟可试听。':a('deck','试听船钟 ↗')} ${esc(need.note)}　${a(need.target,need.label+' ↗')}</aside>`:'';
    const exact=Q.fullTitleQuery(q)&&res.some(({r})=>r.manualOpen);
    return (exact?'<p class="find-verified">题名逐字相符。原件上的楼号和首发时间还可以对照。</p>':'')+
      sources(v,key,origin)+refine(v,res)+back+tape;
  };
  // 摘要以命中句为单位。背页和订阅信只可截取正文，不把上下两行的题名或会员号一起带出。
  Q.matchingLine=(r,hits)=>{
    if(r.teaser&&!r.manualOpen)return r.teaser;
    const words=hits.map(tidy).filter(Boolean);
    const body=String(r.text||'');
    let lines=[...body.split('\n'),...String(r.detail||'').split('\n')].filter(Boolean);
    if(r.manualOpen){
      lines=lines.filter(line=>!line.includes('05173')&&(!line.includes('找拍黄雨衣的姑娘')||words.includes('找拍黄雨衣的姑娘')));
    }
    const score=line=>words.filter(w=>tidy(line).includes(w)).length;
    lines.sort((a,b)=>score(b)-score(a));
    const line=lines[0]||r.teaser||body;
    if(line.length<=85)return line;
    const idx=Math.max(0,words.map(term=>line.toLowerCase().indexOf(term)).find(i=>i>=0)||0);
    const start=Math.max(0,idx-22);
    return (start?'…':'')+line.slice(start,start+85)+(start+85<line.length?'…':'');
  };
  // 先按原件的可见范围取句，再挑一小段。不能绕过题签、订阅信和访客的查阅限制。
  function briefLine(r,hits){
    const line=Q.matchingLine(r,hits);
    if(!Q.compactReading?.()||line.length<=32)return line;
    const terms=new Set(hits.map(tidy).filter(Boolean));
    if(r.id==='show'&&terms.has('散场'))terms.add('启事');
    const parts=line.split(/(?<=[。！？!?])(?=[^”’」』】）])/u).filter(x=>x.trim());
    const score=s=>{
      const key=tidy(s);
      return [...terms].filter(word=>key.includes(word)).length
    };
    const sentence=parts.sort((a,b)=>score(b)-score(a))[0]?.trim()||line;
    if(sentence.length<=36)return sentence;
    // 长句先按逗号、顿号分段。跨标点的检索词仍须保留在同一段内。
    const units=sentence.split(/(?<=[，、；])/u);
    let best='',weight=-1;
    for(let i=0;i<units.length;i++){
      let run='';
      for(let j=i;j<units.length;j++){
        run+=units[j];if(run.length>34)break;
        const value=score(run)*100+Math.min(24,run.length);
        if(value>weight){
          weight=value;
          best=(i?'…':'')+run.replace(/[，、；]$/u,'')+(j+1<units.length?'…':'')
        }
      }
    }
    if(best&&score(best)>=score(sentence))return best;
    const at=Math.max(0,...[...terms].map(term=>simplify(sentence).indexOf(term)));
    const left=Math.min(Math.max(0,at-12),sentence.length-34);
    return (left?'…':'')+sentence.slice(left,left+34)+(left+34<sentence.length?'…':'')
  }
  function searchExtract(r,hits){
    if(!Q.archivedPress(r.id))return briefLine(r,hits);
    const note='原启事寻找的是拍摄者。旧图注已撤回';
    if(!Q.lookingUpOldCopy(hits))return note+'，原件留存备查。';
    if(!S.guest)return '更正前原文　'+briefLine(r,hits);
    // 用原词查错字，命中的段落仍留在原件里。游客摘要先交代更正，不再拼出失实的整句话。
    const word=hits.map(term=>term.match(/北浅|失踪|疑似|身穿|知情者/)?.[0]).find(Boolean);
    return note+'。旧文含「'+word+'」。'
  }
  function hitRow({r,hits,origin},i,child){
    const kind=origin?'当前页':r.label||{seek:'原楼',quote:'引用',source:'B4 原刊',reprint:'网摘',print:'剪贴',sub:'订阅信',photo:'摄影帖',show:'节目单',ledger:'图栏记录',proof:'排字单',correction:'读者版'}[r.id]||'';
    const title=r.id==='correction'?r.title:pageTitle(r.page)+(r.id===r.page?'':'　· '+(r.floor||floorNumber(r))+' 楼');
    const action=child==null?`data-act="hit" data-val="${i}"`:`data-find-child="${i}/${child}"`;
    const compact=Q.compactReading?.(),at=String(r.at||'');
    const date=compact&&!kind&&!hits.some(t=>t&&at.slice(10).includes(t))?at.slice(0,10):at;
    const snippet=searchExtract(r,hits);
    return `<button type="button" class="hit-link" data-find-id="${esc(r.id)}" ${action}>
      <b>${Q.highlight(title,hits)}</b>
      <small>${kind?Q.highlight(kind,hits)+' · ':''}${esc(Q.sites[r.site])}　${Q.highlight(r.author,hits)}　<time datetime="${esc(at.replace(' ','T'))}" title="${esc(at)}">${Q.highlight(date,hits)}</time></small>
      <span>${Q.highlight(snippet,hits)}</span></button>`;
  }
  Q.searchRows=(v,res,n)=>res.slice(n*10,n*10+10).map((hit,i)=>{
    const index=n*10+i,label='find/'+hit.r.id;
    const grouped=hit.others?`<details data-expand="${esc(label)}" ${v.open?.includes(label)?'open':''}><summary>另有 ${hit.others.length} 条${hit.r.renew?'续挂':hit.r.root==='source'?'已核转载':'记录'}</summary>
      ${hit.others.map((other,j)=>hitRow(other,index,j)).join('')}</details>`:'';
    const known=!S.guest&&Array.isArray(S.story.findWords)&&S.story.findWords.includes('启事');
    const narrow=hit.r.id==='show'&&tidy(v.q)==='散场'&&!known&&Q.matchingLine(hit.r,hit.hits).includes('启事');
    const add=narrow?`<button type="button" class="find-within" data-find-query="散场 启事">用这句里的「启事」再筛一次</button>`:'';
    return `<div class="hit">${hitRow(hit,index)}${add}${grouped}</div>`;
  }).join('');
  Q.openSearchHit=(hit,e)=>{
    if(!hit||!pageAllowed(hit.r))return;
    const {r,hits}=hit,other=!!(e.ctrlKey||e.metaKey);
    if(r.endReply){
      const current=Q.endingReply(r.page);
      if(current?.endReply!==r.endReply||!pageAllowed(P[r.page]))return;
      return go(r.page,{anchor:r.id,all:true,hits},other);
    }
    go(r.id,{anchor:r.id,hits,full:r.page==='photo'},other);
  };
  function bindFind(v){
    // 排名会随读者版变化。返回时按原楼定位，不能拿上次的数组下标代替它。
    for(const link of paper.querySelectorAll('[data-find-id]')){
      link.addEventListener('click',()=>{v.findFocus=link.dataset.findId},true);
      if(v.findFocus===link.dataset.findId&&link.getClientRects().length&&!S.hidden&&!dlg.open)
        link.focus({preventScroll:true});
    }
    for(const button of paper.querySelectorAll('[data-find-return]'))button.addEventListener('click',()=>travel(+button.dataset.findReturn));
    for(const button of paper.querySelectorAll('[data-find-query]'))button.addEventListener('click',()=>searchFor(button.dataset.findQuery,fields(v)));
    for(const button of paper.querySelectorAll('[data-find-child]'))button.addEventListener('click',e=>{
      const [i,j]=button.dataset.findChild.split('/');
      Q.openSearchHit(cacheResults[i]?.others?.[j],e);
    });
  }
  function after(v){
    if(['sub','print'].includes(v.id)){
      for(const line of paper.querySelectorAll('.proof-attachment .rvStub :is(b,span,time)')){
        if(v.hits?.length&&!line.childElementCount)line.innerHTML=Q.highlight(line.textContent,v.hits);
      }
      const original=paper.querySelector('details[data-expand="'+v.id+'"]');
      original?.addEventListener('toggle',()=>{
        if(!original.open||!original.isConnected||here()!==v)return;
        const body=original.querySelector('[data-find-sealed]');
        if(!body)return;
        body.innerHTML=Q.highlight(R[v.id].detail,v.hits);
        body.removeAttribute('data-find-sealed');
        if(!S.guest&&!Q.practicing?.()){
          S.story.sawFullTitle=true;
          persist();
        }
      });
      return;
    }
    if(v.id==='dead'){
      const lead=paper.querySelector('.lead'),raw=editableAddress(v.typed);
      if(!lead)return;
      const previous=tab().stack[tab().at-1];
      const again=previous?returnButton(-1,'回到刚才那页 ↶'):'';
      const adjust=raw?`<code>${esc(raw)}</code><button type="button" class="jump" data-find-fix>改地址</button>`:'';
      lead.querySelector('h1')?.insertAdjacentHTML('afterend',`<div class="find-repair">${adjust}${again}</div>`);
      lead.querySelector('[data-find-fix]')?.addEventListener('click',()=>{$('address').focus();$('address').select()});
      bindFind(v);
      return;
    }
    if(v.id!=='search')return;
    if(S.guest&&!v.findGuest)v={id:'search',findGuest:true};
    bindFind(v);
    const form=paper.querySelector('#filter');
    if(!form)return;
    const area=form.parentElement,rack=area.querySelector('.rack[role=status]');
    if(!rack)return;
    const q=String(v.q||''),opts={...fields(v),allowed:pageAllowed};
    const filters=Object.keys(names).some(key=>opts[key]);
    const nav=!filters&&deskQuery(q);
    const home=homeRoute(q,opts);
    const shortcuts=[];
    if(nav&&!S.guest){
      if(nav==='replay'){
        if(Q.atlasEntries().some(row=>row.echo))shortcuts.push(b('denList','翻纪念照重玩','replay','jump'));
        else shortcuts.push(a('atlas','去街坊图选个故事'))
      }
      if(nav==='again'){
        const places=Q.atlasEntries();
        const resume=Q.resumeStreet(places);
        if(resume)shortcuts.push(resume);
        if(places.some(row=>row.more))shortcuts.push(b('atlasContinue','逛到一半的地方','','jump'));
        shortcuts.push(a('atlas','打开街坊图'))
      }
      if(nav==='mail'||nav==='letters')shortcuts.push(a('mailbox','打开值班信箱'));
      if(nav==='notes'||nav==='letters')shortcuts.push(b('postBox','回看我的留言',1,'jump'));
      if(nav==='echo'||nav==='letters')shortcuts.push(b('postBox','旧帖有动静',2,'jump'));
    }
    if(home){
      const name=home.author;
      const title=home.avatar?'家看头像':home.notes&&!S.guest?'家留脚印':'家串门';
      shortcuts.push(a(home.id,name?'去'+name+title:'去风铃小屋串门'));
    }else if(nav==='notes'&&pageAllowed(Q.pages.home))shortcuts.push(a('home','风铃小屋'));
    if(shortcuts.length)rack.insertAdjacentHTML('beforeend',shortcuts.join(''));
    if(area.querySelector('.hit')){
      const info=reasons.get(cacheResults);
      if(info){
        const note=document.createElement('small');
        note.textContent='按 '+explain(info)+' 匹配';
        rack.append(note);
      }
      return;
    }
    const choices=area.querySelector('.threadEnd')?.previousElementSibling;
    const help=choices?.previousElementSibling;
    if(!choices?.classList.contains('choices')||help?.tagName!=='P')return;
    const quick=!filters&&tidy(q);
    if(quick&&/^(?:怎么搜全城|怎么搜索|搜索用法|搜索帮助|搜全城怎么用)$/u.test(quick)){
      const caption=rack.querySelector('.byline');
      if(caption)caption.textContent='搜全城 · 试一试';
      help.textContent='输入两个词，用空格隔开。想找某人的原话，就在昵称前加 @。还能一起选年份和网站。';
      choices.innerHTML=['北栈 长椅','@老贺','2008年 摄影版'].map(s=>b('search',s,s,'jump')).join('');
      return;
    }
    if(quick&&/^(?:栖川)?(?:街坊图|地图|街防图)$/u.test(quick)&&area.querySelector('.at-suggest')){
      const caption=rack.querySelector('.byline');
      if(caption)caption.textContent='栖川街坊图 · 站内导航';
      choices.replaceChildren();
      help.textContent='打开上面的街坊图，按店名、玩法或发帖人的昵称找地方。';
      return;
    }
    if(nav){
      const caption=rack.querySelector('.byline');
      if(caption)caption.textContent=S.guest?'当前为游客模式':nav==='again'?'接着逛':nav==='replay'?'我的纪念照':nav==='notes'?'本机脚印':'本机来信';
      choices.replaceChildren();
      help.textContent=S.guest?'游客只能查阅公开网页。':nav==='replay'?'收到一段故事的第一封回信后，就能从我的风铃小屋翻出纪念照临时重玩。':nav==='again'?'逛到一半的网页会留在街坊图的「接着玩」里。':'信箱和自己留下的脚印只保存在本机。';
      return;
    }
    const meta=extract(q,opts);
    const changes=recover(q,opts,meta);
    // 换词时沿用句内的年份、站名与作者。放宽条件由上面的恢复按钮单独处理。
    const inline=meta&&Object.keys(meta.typed).length>0;
    const keep=inline?meta.filters:opts;
    const term=inline?meta.body:q;
    const invalid=!meta&&/[:：@＠]/u.test(q)&&!/^[@＠][^\s@＠:：]{2,12}$/u.test(q.trim());
    const proposed=invalid||!term?[]:filters||inline?suggest(term,keep):
      [...choices.querySelectorAll('[data-act=search]')].map(btn=>btn.dataset.val);
    const shorter=[];
    for(const word of proposed){
      if(shorter.length+changes.length>=6)break;
      const value=meta?.stamp?word+' '+meta.stamp:word;
      const count=query(value,keep).length;
      if(count)shorter.push({label:'查「'+word+'」',value,options:fields(keep),count});
    }
    choices.replaceChildren(...changes.map(searchButton));
    if(changes.length)help.textContent='点选一项重新查找，后退能回到这里。';
    if(shorter.length){
      const caption=inline?'保留'+explain({typed:meta.typed})+'，换个词':
        filters?'保留上面的筛选，换个词':'试试记得的几个字，或换个写法';
      if(changes.length){
        const more=document.createElement('p');
        more.textContent=caption;
        const list=document.createElement('div');list.className='choices';
        list.append(...shorter.map(searchButton));
        choices.after(more,list);
      }else{
        help.textContent=caption;
        choices.append(...shorter.map(searchButton));
      }
    }else if(!changes.length){
      help.textContent=invalid?'请把站名、四位年份或 @昵称和查找的词分开，检查各项后再试。':
        filters||inline?'这些条件一起查，公开记录里没有合适的词。试试先去掉一项筛选，或把长句拆成两个词。':
        '没找到相近的公开用词。记不清题名时，用空格隔开两个词，或在昵称前加 @ 查发言。';
    }
  }
  function arrive(v){
    // 站标里的站内检索用 go 直接进空表，不经过 searchFor。只标记空表，保留网站筛选。
    if(v.id==='search'&&!v.q&&!v.author&&v.findGuest==null)v.findGuest=!!S.guest;
    if(v.id==='show'&&v.hits?.some(word=>/^(?:乙机|甲机|机位|后窗|窗扣)$/u.test(word)))v.geometry=true;
  }
  if(Array.isArray(Q.modules))Q.modules.push({after,arrive});
})();

