"""生成仅含展示页和游戏的 GitHub Pages 目录。离线入口保持原样。"""
import argparse
import base64
import hashlib
from pathlib import Path
import re
import shutil
from zipfile import ZIP_DEFLATED, ZipFile


ROOT = Path(__file__).resolve().parent
ENTRY = ROOT / '《404：此人不存在》.html'
CSS = re.compile(r'<link rel="stylesheet" href="(src/[\w/.-]+\.css)">\s*')
JS = re.compile(r'<script src="(src/[\w/.-]+\.js)"></script>\s*')

# 在下载游戏时就能显示渡船。网络中断时仍可返回或重试。
LOADING = """
<style>
#crossing{position:fixed;inset:0;z-index:2147483647;overflow:auto;display:grid;
 place-items:center;background:#181832;color:#fff0d0;text-align:center;
 font:600 18px/1.6 "Microsoft YaHei",sans-serif;letter-spacing:.05em}
#crossing img{display:block;margin:auto}
#crossing p{margin:12px 0}
#crossing a{display:inline-block;padding:9px 13px;color:#b5d7ff;font-size:15px}
#crossing a:focus-visible{outline:2px solid #ff9969}
#crossing~*{visibility:hidden}
@media(prefers-reduced-motion:no-preference){
 #crossing img{animation:ferry-rock 1.7s ease-in-out infinite alternate}
 @keyframes ferry-rock{to{transform:translateY(-5px) rotate(-3deg)}}
}
</style>
</head><body>
<div id="crossing"><div>
 <img src="{ferry}" width="72" height="60" alt="">
 <p role="status">正在连接栖川在线…</p>
 <noscript>请开启 JavaScript 后重试。<br></noscript>
 <a href="./">返回首页</a><a href="">重新加载</a>
</div></div>
"""


def bundle(html, pattern, folder, suffix):
    # 只合并原入口连续引用的文件，避免把插入其中的页面逻辑挪到别处。
    tags = list(pattern.finditer(html))
    names = [m[1] for m in tags]
    if not tags or len(set(names)) != len(names) or any(
        a.end() != b.start() for a, b in zip(tags, tags[1:])
    ):
        raise ValueError(f'请检查 {suffix} 引用是否完整、连续且不重复')
    if set(names) != {p.relative_to(ROOT).as_posix() for p in (ROOT / 'src').rglob('*.' + suffix)}:
        raise ValueError(f'{suffix} 入口与 src 目录不一致')
    sep = b'\n;\n' if suffix == 'js' else b'\n'
    data = sep.join((ROOT / name).read_bytes() for name in names)
    if suffix == 'js':
        data += b'\n;if(document.getElementById("game-style").sheet)document.getElementById("crossing").remove();\n'
    digest = hashlib.sha256(data).hexdigest()[:12]
    name = f'src/game.{digest}.{suffix}'
    (folder / name).write_bytes(data)
    print(f'{len(tags)} {suffix} -> {name} ({len(data):,} bytes)')
    return name


def offline_package(folder):
    # 只打包游戏入口和运行资源。保留原目录，file: 与在线版可互相导入个人备份。
    target = 'downloads/404-summer-night.zip'
    dest = folder / target
    dest.parent.mkdir()
    files = sorted(p for p in (ROOT / 'src').rglob('*') if p.suffix in {'.css', '.js', '.wav'})
    with ZipFile(dest, 'x', compression=ZIP_DEFLATED, compresslevel=8) as archive:
        for p in [ENTRY, *files]:
            if not p.resolve().is_relative_to(ROOT) or p.is_symlink():
                raise ValueError(f'离线资源路径异常 {p}')
            archive.write(p, p.relative_to(ROOT).as_posix())
    digest = hashlib.sha256(dest.read_bytes()).hexdigest()
    (folder / (target + '.sha256')).write_bytes(f'{digest}  {dest.name}\n'.encode('ascii'))

    index = (ROOT / 'index.html').read_text(encoding='utf-8')
    url = 'https://ihffu3.github.io/404-person-not-found/' + target
    if index.count(url) != 2:
        raise ValueError('请同步检查封面与离线说明中的两个下载入口')
    index = index.replace(url, target + '?v=' + digest[:12])
    (folder / 'index.html').write_bytes(index.encode('utf-8'))
    print(f'{len(files)+1} files -> {target} ({dest.stat().st_size:,} bytes)')


def build(folder):
    folder.mkdir(parents=True, exist_ok=True)
    if any(folder.iterdir()):
        raise FileExistsError(f'输出目录须为空，请用 --dest 指定新目录。{folder}')
    (folder / 'src' / 'sound').mkdir(parents=True)
    html = ENTRY.read_text(encoding='utf-8')
    css = bundle(html, CSS, folder, 'css')
    js = bundle(html, JS, folder, 'js')
    if html.count('</head><body>') != 1:
        raise ValueError('请检查游戏入口结构')
    ferry_svg = (ROOT / 'showcase' / 'ferry.svg').read_bytes()
    ferry = 'data:image/svg+xml;base64,' + base64.b64encode(ferry_svg).decode('ascii')
    html = CSS.sub('', html).replace('</head><body>', f"""
<link rel="icon" href="{ferry}" type="image/svg+xml">
<link rel="preload" href="{js}" as="script">
<link rel="preload" href="{css}" as="style">
{LOADING.replace('{ferry}', ferry)}
<link rel="stylesheet" id="game-style" href="{css}">""")
    html = JS.sub('', html).replace('</body>', f'<script src="{js}"></script>\n</body>')
    (folder / ENTRY.name).write_bytes(html.encode('utf-8'))

    # 声音相对于执行脚本的位置寻址，保留 src/sound/，需要播放时再加载。
    for wav in (ROOT / 'src' / 'sound').glob('*.wav'):
        shutil.copyfile(wav, folder / 'src' / 'sound' / wav.name)
    (folder / 'showcase').mkdir()
    for item in (ROOT / 'showcase').iterdir():
        if item.suffix in {'.svg', '.png', '.js', '.css'} and item.is_file():
            shutil.copyfile(item, folder / 'showcase' / item.name)
    shutil.copyfile(ROOT / '.nojekyll', folder / '.nojekyll')
    offline_package(folder)
    print(folder)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--dest', type=Path, default=ROOT / 'work' / 'pages', help='空的发布目录')
    build(parser.parse_args().dest.resolve())
