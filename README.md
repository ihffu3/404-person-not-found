<p align="center">
  <a href="https://ihffu3.github.io/404-person-not-found/"><img src="showcase/cover.png" width="100%" alt="404：此人不存在。十五年前的寻人帖，今晚又被顶上来了。"></a>
</p>

<p align="center">
  <strong><a href="https://ihffu3.github.io/404-person-not-found/《404：此人不存在》.html">▶ 在线游玩</a></strong>
  　·　<a href="https://ihffu3.github.io/404-person-not-found/downloads/404-summer-night.zip">下载离线版（ZIP）</a>
  　·　<a href="https://ihffu3.github.io/404-person-not-found/">游戏展示页</a>
</p>

# 404：此人不存在

2008 年 8 月 16 日，最后一班渡船离开了栖川北栈。

十五年后，晚报征集旧地新照。你去北栈拍下了傍晚的长椅。第二天值夜班，编辑向晚托你核一张旧照。摄影版有位网友留了句话，怎么也和照片对不上。

**那位网友当时看见了什么？**

<p>
  <a href="showcase/room-play.png"><img src="showcase/room-play.png" width="49%" alt="值班阁楼，旧电脑收到向晚的消息"></a>
  <a href="showcase/web.png"><img src="showcase/web.png" width="49%" alt="栖川在线摄影版，回到停航那天的帖子"></a>
  <a href="showcase/market-play.png"><img src="showcase/market-play.png" width="49%" alt="傍晚的南门夜市"></a>
  <a href="showcase/roof-play.png"><img src="showcase/roof-play.png" width="49%" alt="夜里的天台，露天电影即将开场"></a>
</p>

## 今晚的栖川

- **翻旧网。** 在 7 个虚构网站之间追查原帖、图床、报纸和电台。网友十几年前留的链接，也许还能点开。
- **亲手核对。** 叠起两张底片，拼剪报，排活字，逐格听一段录像。封版前可以试读两份报样、拆看两封样件。报纸上写什么，录音什么时候交到她手里，都由你决定。共有 4 种结局。
- **下楼逛逛。** 街坊们有 111 条支线故事。替冰室拼两张明信片，给老电脑接上电，或在天台等电影开场。过几天翻回旧楼，也许有人给你回了信。

## 开始游戏

推荐在电脑上用 Edge 或 Chrome 打开。鼠标点击即可走动和调查，也可用方向键或 WASD 行走，按 <kbd>E</kbd> 互动、<kbd>Esc</kbd> 返回。

**读帖与回访**　默认「精简阅读」先展示眼前的材料。想看生活帖原话，可展开帖子下的原帖和回复，也可在「网页排版」中选「完整网页」。摘录保留原句。任务本收起后仍会记住你翻过的材料，回到剪报桌可以接着比对。

**离线游玩**　完整解压上方离线包，双击 `《404：此人不存在》.html`。保留同一目录下的 `src/` 文件夹。游戏无需安装或联网。

**带走存档**　进度保存在当前浏览器中。网页和离线版的存档各自独立。在「菜单」或「开始」中打开「存档与重玩」，先导出个人备份，再到另一边导入。多条路线需分别导出。

<details>
<summary>版本、源码与回归测试</summary>

当前在线版与[离线包](https://ihffu3.github.io/404-person-not-found/downloads/404-summer-night.zip)由同一份源码生成，可下载 [SHA-256 校验文件](https://ihffu3.github.io/404-person-not-found/downloads/404-summer-night.zip.sha256)。包内只有游戏入口与运行资源。升级前请先在游戏中导出个人备份。

游戏基线为 [baseline-20261227](https://github.com/ihffu3/404-person-not-found/tree/baseline-20261227)，对应 [03f3a82](https://github.com/ihffu3/404-person-not-found/commit/03f3a8265f03339d60d7a7655c6eded9c0f81fab)。可在[发行页](https://github.com/ihffu3/404-person-not-found/releases/tag/baseline-20261227)核对离线包校验值。

| 路径 | 内容 |
| --- | --- |
| `《404：此人不存在》.html`、`src/` | 游戏入口、站点、故事、像素场景与音效 |
| `index.html`、`showcase/` | 展示页、封面和实机截图 |
| `build_pages.py` | 将展示页和游戏打包到独立目录，供 GitHub Pages 发布 |
| `tests/` | 独立浏览器环境中的回归测试，内含剧情剧透 |

线上版从 `gh-pages` 分支发布。运行 `python -B build_pages.py` 可在 `work/pages/` 生成同样的站点。脚本按入口中的顺序合并样式和脚本，保留原有音频路径，并在 `downloads/` 中生成离线包及校验文件。输出目录需为空，源码和离线版可以直接打开。

测试使用 Python、Playwright 和 Microsoft Edge。在项目根目录运行以下命令，可分别检查开场、同档四结局、调查页首屏、全站文字与入口、固定样帖回访及窄屏操作。

```sh
python -m pip install playwright
python -B tests/refit_ticket.py baseline
python -B tests/dawn_run.py
python -B tests/reading_workbench.py
python -B tests/reading_city.py --scan
python -B tests/reading_routes.py
python -B tests/reading_sizes.py
```

</details>
