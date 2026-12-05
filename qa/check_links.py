"""Revisa que todos los enlaces, imágenes y anclas internas del sitio existan.
v5: además revisa las rutas y anclas citadas dentro de js/*.js y css/*.css (datos, NEXA, ruta de inducción).
Uso: python3 qa/check_links.py   (desde la carpeta del sitio; no necesita instalar nada)"""
import os, re, sys, glob
from html.parser import HTMLParser
from urllib.parse import urlparse, unquote
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class P(HTMLParser):
    def __init__(s): super().__init__(); s.ids=set(); s.refs=[]; s.imgs_sin_alt=[]
    def handle_starttag(s, tag, a):
        a = dict(a)
        if 'id' in a: s.ids.add(a['id'])
        for k in ('href', 'src', 'srcset'):
            if k in a: s.refs.append((tag, a[k]))
        if tag == 'img' and 'alt' not in a: s.imgs_sin_alt.append(a.get('src'))
pages = {}
for f in sorted(glob.glob(ROOT + '/*.html')):
    p = P(); p.feed(open(f, encoding='utf-8').read()); pages[os.path.basename(f)] = p
errores = 0
for name, p in pages.items():
    for tag, ref in p.refs:
        u = urlparse(ref)
        if u.scheme in ('http', 'https', 'mailto', 'tel'): continue
        target = unquote(u.path) or name
        if not os.path.exists(os.path.join(ROOT, target)):
            print(f'[ERROR] {name}: no existe {ref}'); errores += 1; continue
        if u.fragment and target.endswith('.html') and u.fragment not in pages[target].ids:
            print(f'[ERROR] {name}: el ancla #{u.fragment} no existe en {target}'); errores += 1
    for src in p.imgs_sin_alt: print(f'[ERROR] {name}: imagen sin texto alternativo {src}'); errores += 1
# --- v5: rutas y anclas citadas en JS y CSS ---
asset_re = re.compile(r'''['"(]((?:img|video|docs|fonts|css|js)/[^'")\s?]+\.(?:png|jpg|jpeg|mp4|pdf|woff2|css|js|svg))''')
page_re = re.compile(r'''['"]([a-z]+\.html)(?:#([A-Za-z0-9_-]+))?['"]''')
for f in sorted(glob.glob(ROOT + '/js/*.js') + glob.glob(ROOT + '/css/*.css')):
    txt = open(f, encoding='utf-8').read(); rel = os.path.relpath(f, ROOT)
    base = os.path.dirname(f)
    for m in asset_re.finditer(txt):
        ref = unquote(m.group(1))
        if not (os.path.exists(os.path.join(ROOT, ref)) or os.path.exists(os.path.join(base, ref))):
            print(f'[ERROR] {rel}: no existe {ref}'); errores += 1
    for m in re.finditer(r'url\(\.\./([^)\'"]+)\)', txt):
        if not os.path.exists(os.path.join(ROOT, unquote(m.group(1)))):
            print(f'[ERROR] {rel}: no existe {m.group(1)}'); errores += 1
    if f.endswith('.js'):
        for m in page_re.finditer(txt):
            pg, frag = m.group(1), m.group(2)
            if pg not in pages: print(f'[ERROR] {rel}: la página {pg} no existe'); errores += 1
            elif frag and frag not in pages[pg].ids: print(f'[ERROR] {rel}: el ancla {pg}#{frag} no existe'); errores += 1
if os.path.exists(os.path.join(ROOT,'styles.css')): print('[AVISO] hay un styles.css fuera de css/: el sitio carga css/styles.css, borra el sobrante')
print(f'{len(pages)} páginas revisadas. Errores: {errores}')
sys.exit(1 if errores else 0)
