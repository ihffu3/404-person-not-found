// 同一条记录只存一处。页面本身为首条记录，rows 存回帖。纯本地脚本，按入口顺序加载。
'use strict';
const Q = {
  sites:{forum:'栖川在线',pic:'小港图床',home:'风铃小屋',press:'栖川晚报网',dv:'逆光社',radio:'江面电台',room:'北栈资料室'},
  pages:Object.create(null), records:Object.create(null), people:Object.create(null),
  esc:v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x])),
  // opts 可用 links:[[页面id,显示文字],...], tags:'检索别称', detail:'长文', root:'同源id', version, publicAt, visibility, art, board。
  page(id,site,title,author,at,text,opts={}) {
    if(!this.sites[site] || this.records[id]) throw Error('页面重复或未知站点 '+id);
    const p={id,page:id,site,title,rows:[],author,at,text,links:[],tags:'',root:id,version:1,publicAt:at,visibility:'public',...opts};
    this.pages[id]=this.records[id]=p;
    return p;
  },
  reply(page,author,at,text,opts={}) {
    // 行尾可直接附一组发帖人当时就放进帖子的链接。
    if(Array.isArray(opts))opts={links:opts};
    const p=this.pages[page],id=opts.id||page+'-'+(p.rows.length+1);
    if(this.records[id])throw Error('回帖重复 '+id);
    const r={page,id,site:p.site,author,at,text,tags:'',root:id,links:[],version:1,publicAt:at,visibility:'public',...opts};
    p.rows.push(r);this.records[id]=r;
    return r;
  }
};
// 登录项外的所有正文按纯文本渲染。导航由 data-go="页面或记录id" 处理。
// 通用页面 DOM 约定 <section class="web SITE" id="web"> Q.mast(site) <div class="sheet">
// <article class="lead"><h1>标题</h1><div class="by">作者时间</div><p>正文</p><div class="choices">...</div></article>
// <article class="reply"><div class="by">...</div><p>...</p>...</article></div></section>
// 通用链接 button.jump，次操作 button.tool，主操作 button.primary。站点首页 ID 等于 site 值。
// 摄影 photo、quote，3716 seek、版规 rules、迁站 migrate，旧图 old、新图 now、交接 ledger、帮助 help，
// 专题 topic、转载 reprint、勘误 errata、七格 proof，放映单 show、留言 guest，影印 print、订阅 sub、认领 claim、印样 l62。
