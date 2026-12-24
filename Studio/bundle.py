"""Assemble a file:// Studio with original Unity assets and a pinned Ink runtime."""
from pathlib import Path
import base64
import re
import sys

base = Path(__file__).resolve().parent
def read(path):
    return (base/path).read_text(encoding='utf-8')
def runtime():
    license = read('node_modules/inkjs/LICENSE.md')
    js = read('node_modules/inkjs/dist/ink-full.js').split('//# sourceMappingURL')[0]
    return '/*\n'+license+'\n*/\n'+js
def paths():
    return sorted(set(re.findall(r"\.\./Assets/Main/Art/[^'\"]+?\.(?:png|mp3)", read('media.js')+read('app.js'))))
def render(online='__STUDIO_ADDRESS__'):
    html = read('index.html')
    for name in ['style','stage']:
        html=html.replace(f'<link rel="stylesheet" href="{name}.css">','<style>'+read(name+'.css')+'</style>')
    for name in ('ink','core','example','media','stage','i18n','publish','feedback','ethics','app'):
        js=runtime() if name=='ink' else read(name+'.js')
        if name=='publish':js=js.replace('__STUDIO_ADDRESS__',online)
        if name=='media':
            for f in (base/'fx').glob('*.webp'):
                js=js.replace('fx/'+f.name,'data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode())
            for f in (base/'fx').glob('*.mp3'):
                js=js.replace('fx/'+f.name,'data:audio/mpeg;base64,'+base64.b64encode(f.read_bytes()).decode())
        if name in ('media','app'):
            for path in paths():
                if path not in js: continue
                mime='audio/mpeg' if path.endswith('.mp3') else 'image/png'
                js=js.replace(path,'data:'+mime+';base64,'+base64.b64encode((base/path).read_bytes()).decode())
        assert '</script' not in js.lower()
        html=html.replace(f'<script src="{name}.js"></script>',f'<script id="portable-{name}">'+js+'</script>')
    return html

if __name__=='__main__':
    Path(sys.argv[1]).write_text(render(*sys.argv[2:]), encoding='utf-8')
