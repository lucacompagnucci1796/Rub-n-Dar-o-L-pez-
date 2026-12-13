"""Guarda las imágenes provisionales en ./provisionales y apunta index.html a las copias locales."""
import re, html, pathlib, urllib.request
base = pathlib.Path(__file__).parent
page = base / "index.html"
text = page.read_text(encoding="utf-8")
(base / "provisionales").mkdir(exist_ok=True)
for key, src in re.findall(r'data-prov="(\w+)" src="(https://[^"]+)"', text):
    try:
        req = urllib.request.Request(html.unescape(src), headers={"User-Agent": "Mozilla/5.0 (maqueta vitrales)"})
        data = urllib.request.urlopen(req, timeout=60).read()
    except Exception as e:
        print("No se pudo descargar", key, e)
        continue
    (base / "provisionales" / f"{key}.jpg").write_bytes(data)
    text = text.replace(f'data-prov="{key}" src="{src}"', f'data-prov="{key}" src="provisionales/{key}.jpg"')
    print("OK", key)
page.write_text(text, encoding="utf-8")
