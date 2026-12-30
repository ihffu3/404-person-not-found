// 栖川本地索引。只索引记录原文和公开的检索词，不读取按钮、档案编号或谜题状态。
(() => {
  'use strict';

  // 只处理本站会遇到的异体字。保留原稿，归一化仅供查询和标记命中位置。
  const variants = new Map((
    '黃黄 棧栈 橋桥 碼码 頭头 號号 燈灯 樓楼 臺台 颱台 兩两 貳贰 賀贺 幫帮 尋寻 蹤踪 還还 舊旧 '+
    '郵邮 訂订 閱阅 轉转 載载 報报 聞闻 發发 記记 錄录 認认 領领 錯错 舉举 攝摄 圖图 庫库 藍蓝 '+
    '單单 紅红 綠绿 貼贴 簽签 屬属 備备 檔档 聲声 雜杂 機机 對对 齊齐 鐘钟 鍾钟 電电 風风 鈴铃 '+
    '歡欢 廣广 觸触 換换 結结 權权 遷迁 帳帐 賬账 隱隐 閉闭 鎖锁 誤误 證证 組组 話话 說说 聯联 '+
    '題题 標标 樣样 遊游 頁页 網网 線线 釣钓 魚鱼 蘭兰 籃篮 揚扬 長长 門门 眾众 處处 節节 動动 '+
    '開开 歷历 輯辑 們们 點点 驛驿 讀读 紀纪 資资 員员 虛虚 應应 蹟迹 衛卫 據据 請请 誌志 獎奖 '+
    '樂乐 邊边 學学 後后 調调 臨临 時时 寫写 願愿 繼继 續续 掛挂 個个 與与 關关 張张 體体 驗验 '+
    '類类 編编 預预 棲栖 賣卖 買买 禮礼 館馆 遺遗 數数 夾夹 刪删 訪访 稱称 乾干 飛飞 產产 獨独 '+
    '賽赛 傳传 訊讯 視视 選选 屆届 變变 畫画 爭争 盃杯 義义 購购 錢钱 設设 導导 膠胶 興兴 帶带 '+
    '誰谁 讓让 這这 來来 晝昼 櫃柜 萬万 億亿 馬马 馮冯 藥药 運运 隊队 練练 計计 劃划 連连 淚泪 '+
    '樹树 牆墙 髮发 書书 親亲 錶表 裏里 裡里 過过 蒐搜 複复 錦锦 務务 論论 壇坛 撿捡 廠厂 國国 '+
    '餘余 軟软 營营 兌兑 隻只 鹽盐 鏡镜 則则 眞真 遠远 顧顾 優优 檢检 廳厅 壞坏 狀状 態态 謝谢 '+
    '曬晒 質质 鄰邻 價价 簡简 劇剧 歸归 徵征 鋪铺 週周 傷伤 畢毕 專专 團团 區区 車车 會会 鐵铁 '+
    '縮缩 際际 貓猫 倉仓 製制 藝艺 師师 裝装 費费 鷗鸥 觀观 歲岁 遞递 間间 輛辆 滿满 錨锚 條条 '+
    '準准 責责 識识 聽听 虧亏 見见 壽寿 談谈 摺折 頻频 總总 寶宝 現现 藉借 業业 許许 當当 實实 '+
    '側侧 覺觉 執执 訴诉 暫暂 經经 賓宾 濱滨 涼凉 霧雾 龍龙 澗涧 簾帘 雙双 盞盏 篩筛 傘伞 項项 '+
    '晩晚 湯汤 壯壮 損损 鄉乡 廢废 靚靓 僅仅 確确 牽牵 揮挥 針针 織织 鑰钥 櫥橱 從从 瓊琼 啟启 臉脸 懷怀 靈灵 隨随 職职 冊册 雲云 靜静 試试 參参 確确 鏈链 攤摊 斷断 腦脑 煩烦 辦办 復复 進进 種种 螢萤 蟲虫 彈弹 獅狮 瀏浏 覽览 筆笔'
  ).split(' ').map(pair=>[...pair]));
  const word = /[\p{L}\p{N}]/u;
  function norm(value) {
    let out = '';
    for (const c of String(value ?? '').normalize('NFKC').toLowerCase()) {
      if (word.test(c)) out += variants.get(c) || c;
    }
    return out;
  }

  Q.matchText = norm;
  // 一组词只表达同一件物品或常见听写误差。不要用人物关系或推断结果扩充同义词。
  const groups = [
    '北栈 北站 北桟', '黄雨衣 黄色雨衣 黄雨披 黄雨依 黄鱼衣 黄雨伊',
    '红票 红船票 红色船票', '长椅 长凳', '同一把长椅 同一把椅子 同一张长椅', '凳子 板凳 塑料凳 蹬子 登子 塑料蹬',
    '逆光社 逆光摄影社 逆光射 逆光舍', '白菜帮 白菜邦 白菜梆 白莱帮 白萊帮',
    '二两冰 2两冰 二两兵 二俩冰', '七楼 7楼 7L 第七楼 第7楼', '一楼 1楼 1L 第一楼 第1楼',
    '放映单 节目单 放映表', '交接簿 交接薄 交接本 换图记录', '旧图 老照片 老图',
    '续挂 续贴 续帖', '寻人 找人', '转载 转帖 转贴', '勘误 刊误 更正 堪误',
    '订阅 订阅信', '原题 原标题', '会员号 会员编号 UID', '印样 样片 小样',
    '蓝单 兰单 篮单 蓝色单据 蓝色单子', '26 二十六 廿六 26号 二十六号', 'L62 L六二 L六十二',
    '室内杂声 室内杂音 室内噪声', '乙机 B机 乙卷', '甲机 A机 甲片', '双钟 双响 俩钟',
    '螃蟹 小蟹 旁蟹 螃谢', '头像 头象', '钓鱼 调鱼', '点歌 点播', '签名图 签名档 签名图片 签明图',
    '旧签名图 旧签名 老签名 失效签名图', '档案 旧档案 老档案', '友情链接 友链 友情连接', '迁站 搬站 迁战', '纪念页 记念页 纪念业 纪念墙', '酸梅汤 酸梅烫 酸梅汁',
    '三格 三格照', '窗户 窗子', '毕业照 毕业合照 毕业照片', '十分钟 十分种 10分钟', '排班 值班表 轮班',
    '镜头盖 镜头帽 镜头该', '九秒 9秒', '黑屏 黑平 黑频', '雨靴 水靴 胶靴', '奖状 奖壮',
    '栖川在线 栖川论坛', '栖川晚报 栖川晚报网', '风铃小屋 风玲小屋'
  ].map(row=>[...new Set(row.split(' ').map(norm))]);
  const related = new Map();
  for (const group of groups) for (const key of group) related.set(key,group);
  const siteKeys = new Map(Object.entries({
    forum:'论坛 栖川论坛 栖川在线',pic:'图床 小港图床',home:'空间 风铃 风铃小屋 风玲小屋',
    press:'晚报 栖川晚报 栖川晚报网',dv:'逆光 逆光社 摄影社',radio:'电台 江面电台',room:'资料室 北栈资料室 档案室'
  }).flatMap(([site,names])=>names.split(' ').map(name=>[name,site])));
  const simpleWords = [
    ...related.keys(), '3716','404','老贺','渡口','码头','停航','末班','雨衣',
    '图床','图栏','图说','晚报','女孩','姑娘','论坛','摄影','校样','失踪','版规','迁站','散场','失物版','代读','十六号傍晚','烦请本人联系',
    '机位','电台','资料室','签名','晚亮','同一扇窗','电影','跑了','修复','启事','比赛','名次','机房','旧站','回城','接力','周三','毕业','在线','近况','换图','小半卷','认领','冲印','相册','剪贴簿','收音','后窗'
  ].sort((a,b)=>b.length-a.length);

  // “北栈黄雨衣”与“北栈 黄雨衣”都能用。未知人名和原句保留完整，避免拆成无关单字。
  function splitKnown(str) {
    if (related.has(str)) return [str];
    const parts = [];
    let rest = str;
    while (rest) {
      const part = simpleWords.find(s=>rest.startsWith(s)) || rest.match(/^(?:19|20)\d{2}/)?.[0];
      if (!part) return [str];
      parts.push(part);
      rest = rest.slice(part.length);
    }
    return parts;
  }
  function parse(query,opts) {
    let year = norm(opts.year).replace(/年$/,''), site = norm(opts.site), author = norm(opts.author);
    const raw = String(query??'').normalize('NFKC').trim().slice(0,180);
    const terms = new Set();
    for (let part of raw.replace(/(主题号|主題號|帖号|帖號|原楼号|失物版)\s*[#第:№]?\s*(\d{2,4})(?:[□口?*]{1,2})?(?:号)?(?=$|\s)/gu,'$1 $2').split(/[\s,、;，；]+/)) {
      if (/^(年份?|year):./i.test(part)) { year = norm(part.split(':')[1]).replace(/年$/,''); continue; }
      if (/^(站点?|站名|网站|網站|site):./i.test(part)) { site = norm(part.split(':')[1]); continue; }
      if (/^(?:@|(?:用户|作者|user|author):)./i.test(part)) { author = norm(part.replace(/^@|^[^:]+:/,'')); continue; }
      part = part.replace(/^(\d{4})[年./-](\d{1,2})(?:[月./-](\d{1,2})日?)?月?$/,
        (_,y,m,d)=>y+m.padStart(2,'0')+(d?d.padStart(2,'0'):''));
      const token = norm(part).replace(/^((?:19|20)\d\d)年$/,'$1');
      if (token) for (const piece of splitKnown(token)) terms.add(piece);
    }
    if ([...terms].join('')===title) { terms.clear(); terms.add(title); }
    const keys = [...terms].map(term=>[term,...(related.get(term)||[]).filter(s=>s!==term)]);
    return {keys,site:siteKeys.get(site)||site,author,year,invalid:!!raw&&!keys.length&&!author&&!site&&!year};
  }

  // 原题只能整题查。在副本里搜正文、姓名或一句中的几个字，不让题栏替正文命中。
  const title='找拍黄雨衣的姑娘';
  Q.fullTitleQuery=q=>parse(q,{}).keys.some(([word])=>word===title);
  const descriptions={
    seek:'失物版 主题号 帖号 原楼号 3716 启事',
    show:'散场 代读 启事 失物版 主题号 3716',
    print:'散场 启事 失物版 主题号 3716',
    source:'B4 原刊 图说 版号',reprint:'港口快讯 网摘'
  };
  const corrected=()=>typeof S!=='undefined'&&S.ending?.[0]==='c';
  function issueRecord(topic,id){
    const issued=corrected();
    return {id,page:id,root:id,site:topic.site,visibility:'public',
      at:issued?Q.issueDay:topic.at,title:Q.visitorTitle?.()||'北栈旧闻',author:'栖川晚报',
      text:Q.visitorSummary?.()||'读者版',tags:issued?'黄雨衣 匿名更正 勘误刊出':''};
  }
  // 到访客席后，原专题的题名、作者、原始稿件和检索别名一并换下。
  Q.visitorRecord=function(r){
    if(typeof S==='undefined'||!S.guest)return r;
    if(r.id==='offline'){
      const {id,page,root,site,visibility,at,title,author}=r;
      return {id,page,root,site,visibility,at,title,author,
        text:'存目　北栈末班渡船。原片由资料组保管，公开页不附图。',tags:'晚报 旧图 留底 图袋'};
    }
    return r.id==='topic'?issueRecord(r,'topic'):r;
  };
  // 结帖、次年续挂与剪报窗的回话不写回旧站。校对席的匿名更正另有读者版入口。
  function currentRecords(){
    if(typeof S==='undefined')return [];
    const rows=[];
    if(corrected()){
      for(const page of ['seek','copies']){
        const row=Q.endingReply?.(page);
        if(row)rows.push(row);
      }
      if(!S.guest&&Q.pages.topic)rows.push(issueRecord(Q.pages.topic,'correction'));
    }
    // 撤稿后只为替版的天气栏建立索引。读者搜旧专题的人名、版号或地名时不会撞上这条。
    if(S.ending?.[0]==='x')rows.push({id:'correction',page:'correction',root:'correction',site:'press',
      visibility:'public',at:Q.issueDay,title:'江上天气',author:'栖川晚报',
      text:'八月十八日　清晨江雾，午后急雨，薄暮放晴。',tags:'天气预报'});
    if(S.guest&&Q.pages.topic&&S.ending?.[0]!=='x')rows.push(Q.visitorRecord(Q.pages.topic));
    if(S.guest&&Q.pages.offline)rows.push(Q.visitorRecord(Q.pages.offline));
    return rows;
  }
  // 昵称和年份的候选按搜索时的身份取。已换成游客版的稿件不再提供旧署名。
  // 原稿与图袋各有一份公开目录。它们不走校对席的全文索引。
  const privateEdition=r=>r.page==='topic'||r.page==='offline';
  Q.searchRecords=function*(){
    const visitor=typeof S!=='undefined'&&S.guest;
    for(const r of Object.values(Q.records)){
      if(!visitor||!privateEdition(r))yield r;
    }
    yield* currentRecords();
  };
  Q.searchYears=allowed=>{
    const years=new Set();
    for(const r of Q.searchRecords())if(allowed(r))years.add(r.at.slice(0,4));
    return [...years].sort().reverse();
  };
  Q.searchNotices=(q,opts,results)=>{
    if(!results.length||!S.ending)return '';
    const {site,year,author,keys}=parse(q,{...opts,...Q.inferredFilters?.(results)});
    if(year||author||keys.some(([key])=>/^(?:19|20)\d\d(?:\d\d){0,2}$/.test(key)))return '';
    return searchConsequences(q,{...opts,site});
  };
  function indexed(r,page,siteName){
    const text=s=>norm(r.manualOpen?String(s??'').replaceAll(title,''):s);
    return [norm(r.title),norm(r.author),text(r.text),text(r.detail),
      [text(r.tags),norm(r.url),...(Q.playTerms?.get(r.id)||[]),descriptions[r.id]||''].join(' ').toLowerCase(),
      norm(r.board||page?.board),norm(r.at).slice(0,8),siteName,r.id===r.page?'':norm(page?.title)];
  }

  // 以字为键倒排。查询时先挑最少见的一组候选，再按字段做整词校验，避免单字误匹配。
  let docs, postings;
  Q.reindex = function() {
    docs = [];
    postings = new Map();
    const siteNames = Object.fromEntries(Object.entries(Q.sites).map(([k,v])=>[k,norm(v)]));
    for (const r of Object.values(Q.records)) {
      const page = Q.pages[r.page];
      const fields = indexed(r,page,siteNames[r.site]||'');
      const doc = {r,fields,page};
      docs.push(doc);
      for (const ch of new Set(fields.join('')+(r.manualOpen?title:''))) {
        if (!postings.has(ch)) postings.set(ch,[]);
        postings.get(ch).push(doc);
      }
    }
    return docs.length;
  };
  function candidates(keys) {
    let best, shortest = docs.length;
    for (const alternatives of keys) {
      const lists = new Set();
      for (const term of alternatives) {
        let rare;
        for (const ch of term) {
          const hits = postings.get(ch);
          if (!hits) { rare = null; break; }
          if (!rare || hits.length<rare.length) rare = hits;
        }
        if (rare) lists.add(rare);
      }
      if (!lists.size) return [];
      let size = 0;
      for (const list of lists) size += list.length;
      if (size<shortest) { best = lists; shortest = size; }
    }
    if (!best) return docs;
    return best.size===1 ? best.values().next().value : new Set([...best].flat());
  }

  // 常用词优先给出站内精选的原页面，前提是该文确实命中且对当前访客可见。
  const features = {
    黄雨衣:['topic','seek','quote','source'], 逆光社:['show','dv','guest'], 凳子:['stool','quote'],
    北栈:['photo','topic','seek'], '3716':['seek','show'], 交接簿:['ledger'], 迁站:['migrate'],
    版规:['rules'], 放映单:['show'], 七楼:['quote'], 红票:['now','photo'], 转载:['copies','reprint'],
    找着了:['seek-end'],已结帖:['seek-end'],结帖:['seek-end'],续挂:['seek-end'],匿名更正:['correction','topic'],原刊:['source'],
    勘误:['errata'], 订阅:['sub'], 校样:['proof'], l62:['l62','claim'], 还找:['seek'], '404':['migrate'],
    白菜帮:['quote'], 蓝单:['room','guest'], 机位:['dv'], 双钟:['radio'],
    压缩包:['finBox'], 套圈:['tosStand'], 火车票:['trnRide'], 透明伞:['umbWalk']
  };
  const weights = [72,56,44,37,34,26,22,21,9];
  const exactBonus=15;
  // 玩法词排在标签栏。完整名称与求助帖同名时，入口要比标题全等多一分。
  const playBonus=weights[0]+exactBonus+1-weights[4];
  function scoreDoc(doc,keys) {
    const {r,fields} = doc;
    const hits = [];
    let score = 0, own = false, inherited = false;
    for (const list of keys) {
      let max = 0, found = '', where = -1;
      for (const term of list) {
        for (let i=0;i<fields.length;i++) {
          const value = fields[i];
          if (i===6 ? !/^(?:19|20)\d\d(?:\d\d){0,2}$/.test(term)||!value.startsWith(term) : !value.includes(term)) continue;
          const points = weights[i] + (term===list[0]?6:0) + (value===term?exactBonus:0);
          if (points>max) { max=points; found=term; where=i; }
        }
      }
      if (!found) return null;
      // 不让一个帖子标题把其下所有无关楼层带进结果。
      if (where<5) own = true;
      if (where===8) inherited = true;
      const selected = features[related.get(list[0])?.[0]||list[0]];
      const rank = Array.isArray(selected)?selected.indexOf(r.id):-1;
      if (rank>=0) score+=60-rank*6;
      // 单独查完整的玩法名称时，能直接动手的页面排在顺带提过这几个字的帖子前。
      // 既不扩大候选集，也不改变多词查证时的证据排序。
      if(keys.length===1&&Q.playTerms?.get(r.id)?.includes(list[0]))score+=playBonus;
      score += max;
      hits.push(found);
    }
    return inherited && !own ? null : {r,hits,score:score+(keys.length&&r.id===r.page?6:0)};
  }
  // 原刊和快讯先分开读。校对前，十则摘录是否有关也留给读者判断。
  function groupKey(r){
    if(r.root==='source'&&(typeof S==='undefined'||S.guest||!S.clues.fold))return r.id;
    return r.root;
  }
  Q.find = function(query='',opts={}) {
    if (!docs) Q.reindex();
    const {keys,site,author,year,invalid} = parse(query,opts);
    if (invalid) return [];
    const allowed = opts.allowed || (r=>r.visibility==='public');
    const matches = [], groups = new Map();
    const exact=keys.some(([word])=>word===title);
    const pool=candidates(keys);
    const visitor=typeof S!=='undefined'&&S.guest;
    function collect(doc){
      const {r,page,fields} = doc;
      if (site && site!==r.site && !fields[7].includes(site)) return;
      if (year && !fields[6].startsWith(year)) return;
      if (author && fields[1]!==author) return;
      if (!allowed(r) || (r!==page && page && !allowed(page))) return;
      if (exact && r.manualOpen && r.detail?.includes(title)) {
        doc={...doc,fields:[...fields]};doc.fields[3]+=' '+title;
      }
      const match = scoreDoc(doc,keys);
      if (!match) return;
      matches.push(match);
    }
    for(const doc of pool)if(!visitor||!privateEdition(doc.r))collect(doc);
    for(const r of currentRecords()){
      const page=r.id===r.page?r:Q.pages[r.page];
      collect({r,page,fields:indexed(r,page,norm(Q.sites[r.site]))});
    }
    matches.sort((a,b)=>b.score-a.score || (a.r.at>b.r.at?-1:a.r.at<b.r.at?1:0));
    const result = [];
    for (const {r,hits} of matches) {
      const key=groupKey(r);
      if(!groups.has(key))groups.set(key,[]);
      const family=groups.get(key);
      const entry={r,hits,count:1};
      if(!family.length||opts.fold===false)result.push(entry);
      family.push(entry);
    }
    for(const family of groups.values()){
      if(family.length===1)continue;
      if(opts.fold!==false){
        // 校对后的纸夹以实际命中的原刊为封面。选站、作者和年份仍以本次筛选为准。
        const source=family.findIndex(hit=>hit.r.id==='source');
        if(source>0){
          const first=family[0];
          [first.r,family[source].r]=[family[source].r,first.r];
          [first.hits,family[source].hits]=[family[source].hits,first.hits];
        }
        family[0].others=family.slice(1);
      }
      for(const hit of family)hit.count=family.length;
    }
    return result;
  };

  // 将规范化索引映回未经改动的原文位置。只在渲染当前页时进行，所有原文先转义。
  Q.highlight = function(text,hits=[]) {
    const input = String(text??'');
    if (!input || !Array.isArray(hits) || !hits.length) return Q.esc(input);
    let key = '', at = 0;
    const starts = [], ends = [], ranges = [];
    for (const c of input) {
      const folded = norm(c);
      key += folded;
      for (let i=0;i<folded.length;i++) { starts.push(at); ends.push(at+c.length); }
      at += c.length;
    }
    for (const part of new Set(hits.map(norm))) {
      if (!part) continue;
      for (let i=key.indexOf(part);i>=0;i=key.indexOf(part,i+part.length)) {
        ranges.push([starts[i],ends[i+part.length-1]]);
      }
    }
    let output = '', end = 0;
    for (const [left,right] of ranges.sort((a,b)=>a[0]-b[0] || b[1]-a[1])) {
      if (right<=end) continue;
      output += Q.esc(input.slice(end,left))+'<mark>'+Q.esc(input.slice(Math.max(end,left),right))+'</mark>';
      end = right;
    }
    return output+Q.esc(input.slice(end));
  };

  // 建议不扫隐藏稿件，也不给出通过关键词推导的答案。
  const common = ['北栈','黄雨衣','逆光社','凳子','红船票','摄影版','图床','风铃小屋','值班','放映单','晚报'];
  const shortForms = {黄雨衣:'雨衣',逆光社:'逆光',红票:'船票',七楼:'引用',放映单:'放映',交接簿:'图栏',
    凳子:'凳',旧图:'小图',图床:'贴图',迁站:'搬家',栖川晚报:'晚报',螃蟹:'小蟹',风铃小屋:'小屋'};
  Q.suggest = function(query='') {
    const terms = parse(query,{}).keys;
    const candidates = new Set();
    // 先建议拿掉一个条件。误拼仅供识别，不能反过来教玩家错字。
    for (const [term] of terms) {
      const canonical = related.get(term)?.[0];
      if (canonical && (term!==canonical || terms.length>1)) candidates.add(canonical);
      else if (terms.length>1 && common.includes(term)) candidates.add(term);
    }
    for (const [term] of terms) {
      if (Object.hasOwn(shortForms,term)) candidates.add(shortForms[term]);
      for (const hint of common) {
        const key = norm(hint);
        if (key!==term && (term.includes(key)||key.includes(term)||
          (term.length>1 && [...key].filter(c=>term.includes(c)).length>=Math.max(1,key.length-1)))) candidates.add(hint);
      }
    }
    for (const hint of common) if (!terms.some(t=>t[0]===norm(hint))) candidates.add(hint);
    return [...candidates].slice(0,4);
  };
})();
