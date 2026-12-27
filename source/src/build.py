"""Build the page. Run: python3 -I build.py
Writes ../artifact.html (single file for the private claude.ai page) and ../app/ (installable phone app, for hosting)."""
import pathlib
from PIL import Image, ImageDraw
src = pathlib.Path(__file__).resolve().parent
out = src.parent
html = (src/"template.html").read_text().replace("__LAND__", (src/"land.txt").read_text()).replace("__CONTENT__", (src/"content.js").read_text())
(out/"artifact.html").write_text(html)
app = out/"app"; app.mkdir(exist_ok=True)

def icon(size, pad, name):
    s = 1024
    im = Image.new("RGB", (s, s), "#3a4fd8"); d = ImageDraw.Draw(im)
    a = int(s*pad); w = s-2*a
    b = a+int(w*.18); e = s-b
    for i in range(4):
        p = b+int((e-b)*(i+.5)/4); h = int(w*.035)
        d.rectangle([p-h, a, p+h, s-a], fill="#f5f7fb"); d.rectangle([a, p-h, s-a, p+h], fill="#f5f7fb")
    d.rounded_rectangle([b, b, e, e], radius=int(w*.06), fill="#f5f7fb")
    q = int((e-b)*.24)
    d.rounded_rectangle([b+q, b+q, e-q, e-q], radius=int(w*.03), fill="#a9561f")
    im.resize((size, size), Image.LANCZOS).save(app/name)
icon(192, .08, "icon-192.png"); icon(512, .08, "icon-512.png"); icon(512, .2, "icon-maskable.png"); icon(180, .08, "apple-touch-icon.png")

(app/"manifest.webmanifest").write_text('{"name":"Semiconductor history","short_name":"Chips","start_url":"./","scope":"./","display":"standalone","background_color":"#f5f7fb","theme_color":"#f5f7fb","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-maskable.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}')
(app/"sw.js").write_text('const C="chips-v1",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];\nself.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));\nself.addEventListener("activate",e=>e.waitUntil(clients.claim()));\nself.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});\n')
head = '<link rel="manifest" href="manifest.webmanifest" crossorigin="use-credentials">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">'
sw = '<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});</script>'
(app/"index.html").write_text(html.replace("<!--PWA-->", head).replace("<!--SW-->", sw))
print("built", len(html))
