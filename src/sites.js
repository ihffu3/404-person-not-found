// 栖川的站标。每幅图占 24×24 格，路径直接画在整数网格上。
(() => {
  'use strict';
  const logos = {
    forum: [
      ['#214678','M2 12h3V8h4V4h3V2h2v2h3v4h3v4h3v3h-2v2h-2v2H5v-2H3v-2H2z'],
      ['#ff7559','M10 5h6v2h-6zm4-3h5v2h-5zM4 13h17v2H4z'],
      ['#fff9d5','M6 9h13v3H6zm-1 6h15v1H5z'],
      ['#3e66a2','M7 10h2v2H7zm3 0h2v2h-2zm3 0h2v2h-2zm3 0h2v2h-2z'],
      ['#1483c3','M0 19h4v-1h4v1h4v-1h4v1h4v-1h4v2h-4v1h-4v-1h-4v1H8v-1H4v1H0z'],
      ['#53c9e6','M2 22h6v1H2zm8 0h5v1h-5zm8 0h4v1h-4z']
    ],
    pic: [
      ['#193457','M1 3h18v16H1z'],
      ['#f8f9ff','M2 4h16v14H2z'],
      ['#72c1ef','M3 5h14v11H3z'],
      ['#ffe77a','M6 6h3v1h1v2H9v1H6V9H5V7h1z'],
      ['#286d84','M3 13h2v-2h3v2h2v-2h2V9h2V7h3v9H3z'],
      ['#64b593','M3 15h4v-1h3v1h3v1H3z'],
      ['#182e4e','M14 11h6v1h2v2h1v5h-1v2h-2v1h-6v-1h-2v-2h-1v-5h1v-2h2z'],
      ['#cceaff','M14 12h6v1h1v1h1v5h-1v1h-1v1h-6v-1h-1v-1h-1v-5h1v-1h1z'],
      ['#26518e','M15 14h4v1h1v3h-1v1h-4v-1h-1v-3h1z'],
      ['white','M15 14h2v2h-2z']
    ],
    home: [
      ['#265172','M11 1h2v4h3v1h2v2h1v4h1v2h-6v2h-1v3h-2v-3h-1v-2H4v-2h1V8h1V6h2V5h3z'],
      ['#5edcdf','M9 6h6v1h2v2h1v3H6V9h1V7h2z'],
      ['#fff9da','M8 7h3v1H9v2H7V8h1zm4 5h6v1h-6z'],
      ['#ff847c','M13 9h1V8h2v1h1v2h-2v1h-2zm-2 5h2v1h-2z'],
      ['#265172','M9 17h5v4h-2v2H7v-4h2z'],
      ['#ffb875','M10 18h3v2h-2v2H8v-2h2z'],
      ['#fffbea','M2 5h1V4h1v1h1v1H4v1H3V6H2zm17 11h1v-2h1v2h2v1h-2v2h-1v-2h-1z']
    ],
    press: [
      ['currentColor','M1 1h22v22H1z'],
      ['#fff7df','M2 2h20v20H2z'],
      ['currentColor','M3 3h18v18H3z'],
      ['#fff7df','M5 5h6v2H9v3h2v1H9v8H7v-6H5v-2h1V7H5zm7 0h7v2h-1v3h1v9h-8v-9h2V7h-1zm1 7v5h4v-5h-1v3h-2v-3zm2-5v3h1V7z']
    ],
    dv: [
      ['#81ffb1','M1 5h4V3h8v2h3v3h2V7h2V6h3v13h-3v-1h-2v-1h-2v3H1z'],
      ['#172035','M2 6h13v13H2zm14 4h2V9h2V8h2v9h-2v-1h-2v-1h-2z'],
      ['#73ecad','M5 8h2v1h2v1h2v1h2v2h-2v1H9v1H7v1H5z'],
      ['#fc7f94','M19 1h4v3h-4z']
    ],
    radio: [
      ['#ffd57f','M1 7h7V6h2V5h2V4h2V3h2V2h2V1h2v2h-2v1h-2v1h-2v1h-2v1h11v14H1z'],
      ['#d86b30','M2 8h20v12H2z'],
      ['#27324a','M5 10h6v1h1v1h1v5h-1v1h-1v1H5v-1H4v-1H3v-5h1v-1h1zm9 0h7v4h-7zm1 6h2v2h-2zm4 0h2v2h-2z'],
      ['#80afb6','M6 11h4v1H6zm-1 2h6v1H5zm0 2h6v1H5zm1 2h4v1H6z'],
      ['#ffebbb','M15 11h5v2h-5zm-1 4h2v2h-2zm4 0h2v2h-2z'],
      ['#f87046','M17 10h1v4h-1z']
    ],
    room: [
      ['#205647','M2 2h20v20H2z'],
      ['#ecf5e9','M5 5h14v6H5zm0 8h14v6H5z'],
      ['#296956','M9 6h6v2H9zm0 8h6v2H9z'],
      ['#dcb561','M10 6h4v1h-4zm0 8h4v1h-4z']
    ]
  };
  // 同一站的文章与目录共享去向，站名本身返回该站首页。
  const menus = {
    forum: [['photo','摄影版'],['rules','版规'],['migrate','迁站公告'],['home','去串门']],
    pic:   [['now','今日一图'],['ledger','交接簿'],['help','帮助'],['photo','摄影版']],
    home:  [['forum','逛论坛'],['pic','看相册'],['radio','听电台'],['search','找朋友']],
    press: [['topic','北栈专题'],['reprint','转载'],['errata','读者勘误'],['forum','市民论坛']],
    dv:    [['show','放映单'],['guest','留言板'],['pic','图床'],['room','资料室']],
    radio: [['home','风铃小屋'],['dv','影像社团'],['room','资料室'],['search','查节目']],
    room:  [['press','旧报刊'],['dv','影像'],['radio','声音'],['search','检索']],
  };
  const notes = {
    forum:'QI CHUAN · BBS', pic:'XG / ALBUM', home:'叮铃，来串门啦',
    press:'电子报 · 旧刊阅览', dv:'DV / SP  4:3', radio:'江面广播', room:'北栈渡口公共档案'
  };
  const marks = Object.fromEntries(Object.entries(logos).map(([site, paths]) => [
    site, '<svg class="site-mark" width="48" height="48" viewBox="0 0 24 24" aria-hidden="true" shape-rendering="crispEdges">' +
      paths.map(([fill, d]) => `<path fill="${fill}" d="${d}"/>`).join('') + '</svg>'
  ]));
  const meters = '<span class="site-vu" aria-hidden="true">' +
    [3,5,7,4,8,6,3,5,7,8,4,3,6,8,7,4,2,5,7,5,6,3,4,2].map(h => `<i style="height:${4*h}px"></i>`).join('') + '</span>';
  Q.mast = site => {
    const name = Q.sites[site];
    if (!menus[site] || !name) return '';
    const changed=site==='press'&&typeof S!=='undefined'&&S.ending?.startsWith('x');
    const links = menus[site].map(([id,label]) => {
      if(changed&&id==='topic')return '<button type="button" data-go="correction">江上天气</button>';
      return `<button type="button" data-go="${id}">${label}</button>`
    }).join('');
    return `<header class="site-mast">
      <button class="site-title" type="button" aria-label="${name}首页" data-go="${site}">
        ${marks[site]}<span>${name}<small>${notes[site]}</small></span>
      </button>
      ${site === 'radio' ? meters : ''}
      <nav aria-label="${name}导航">${links}${Q.columnTab?.(site)||''}</nav>
    </header>`;
  };
})();
