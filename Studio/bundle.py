"""Build a portable, offline Studio from the checked-in Web client and art."""
from pathlib import Path
import base64
import sys

base = Path(__file__).parent
html = (base/'index.html').read_text(encoding='utf-8')
html = html.replace('<link rel="stylesheet" href="style.css">','<style>'+(base/'style.css').read_text(encoding='utf-8')+'</style>')
for file in ('core','example','app'):
    js = (base/(file+'.js')).read_text(encoding='utf-8')
    if file=='app':
        for asset in ['Characters/Sera/Sera_test.png','Pic/Trolley.png','Pic/Drug.png','Pic/robin_hood.png']:
            name = '../Assets/Main/Art/'+asset
            js = js.replace(name, 'data:image/png;base64,'+base64.b64encode((base/name).read_bytes()).decode())
    assert '</script' not in js.lower()
    html = html.replace(f'<script src="{file}.js"></script>',f'<script id="portable-{file}">'+js+'</script>')
Path(sys.argv[1]).write_text(html, encoding='utf-8')
