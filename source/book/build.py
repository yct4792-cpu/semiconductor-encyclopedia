"""python3 -I build.py  ->  ../repo/ (GitHub Pages app) and ../Semiconductor-Encyclopedia.html (one downloadable file)."""
import pathlib, shutil
here = pathlib.Path(__file__).resolve().parent
base = here.parent
css = (here/"style.css").read_text()
land = (base/"src/land.txt").read_text()
js = "const LAND=\"%s\";\n" % land + (base/"src/content.js").read_text() + "".join((here/f).read_text().replace("'use strict';\n", "") for f in ["core.js","glossary.js","ch1.js","ch2.js","ch3.js","ch4.js","app.js"])
page = f'''<!DOCTYPE html>
<html lang="zh-Hans" data-lang="bi">
<head>
<meta charset="utf-8">
<title>Semiconductor Encyclopedia</title>
<meta name="claude:search" content="A bilingual English and Chinese interactive book about semiconductors, from physics and chip design to manufacturing, memory, AI chips, packaging, industry and future technology. It has diagrams, calculators, a timeline, search and a glossary. Also a chip textbook or silicon encyclopedia.">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0f2b5b">
<!--PWA-->
<style>
{css}</style>
</head>
<body>
<header class="top"><div class="wrap">
<div><h1>半导体百科全书</h1><p>Semiconductor Encyclopedia · 从物理到芯片到产业 · from physics to chips to industry</p></div>
<div class="hbtns"><div class="hbtns" role="group" aria-label="Language"><button type="button" data-l="zh">中</button><button type="button" data-l="bi">中+EN</button><button type="button" data-l="en">EN</button></div><button type="button" id="themeBtn" aria-pressed="false">深色</button></div>
</div></header>
<nav class="tabs" aria-label="Chapters"><div class="wrap" role="tablist" id="tabs"></div></nav>
<main class="wrap" id="main"></main>
<div id="modal" role="dialog" aria-modal="true" aria-labelledby="mttl"><div class="sheet"><div class="shead"><button type="button" id="mBack">‹</button><div class="ttl" id="mttl"></div><button type="button" id="mClose" aria-label="Close">✕</button></div><div class="sbody" id="mbody"></div></div></div>
<script>
'use strict';
{js}</script>
<!--SW-->
</body>
</html>
'''
(base/"Semiconductor-Encyclopedia.html").write_text(page)
repo = base/"repo"; repo.mkdir(exist_ok=True)
for f in ["icon-192.png","icon-512.png","icon-maskable.png","apple-touch-icon.png"]:
    shutil.copy(base/"app"/f, repo/f)
(repo/"manifest.webmanifest").write_text('{"name":"Semiconductor Encyclopedia 半导体百科","short_name":"半导体百科","lang":"zh-CN","start_url":"./","scope":"./","display":"standalone","background_color":"#ffffff","theme_color":"#0f2b5b","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-maskable.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}\n')
(repo/"sw.js").write_text('const C="semi-book-v1",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];\nself.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));\nself.addEventListener("activate",e=>e.waitUntil(clients.claim()));\nself.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});\n')
head = '<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<meta name="apple-mobile-web-app-capable" content="yes">'
sw = '<script>if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});</script>'
(repo/"index.html").write_text(page.replace("<!--PWA-->", head).replace("<!--SW-->", sw))
(repo/"README.md").write_text("# Semiconductor Encyclopedia 半导体百科全书\n\nA bilingual (English / 中文) interactive book: physics, IC design, manufacturing, process nodes, memory, AI chips, packaging, industry, history and future technologies.\n\n`index.html` is self-contained: download it and open it in any browser. Served from GitHub Pages it can also be installed as a phone app.\n\nPublic information only. The map outline is from Natural Earth (public domain).\n\nSources for the source files are in `source/` (run `python3 -I source/book/build.py`).\n")
for sub in ["book","src"]:
    d = repo/"source"/sub; d.mkdir(parents=True, exist_ok=True)
    for f in (base/sub).iterdir():
        if f.is_file() and f.suffix in (".js",".py",".css",".txt",".html"): shutil.copy(f, d/f.name)
    if sub == "book": pass
ap = repo/"source/app"; ap.mkdir(exist_ok=True)
for f in (base/"app").glob("*.png"): shutil.copy(f, ap/f.name)
print("built", len(page))
