"""Copy only participant/editor runtime files into a Sites Vinext project."""
import sys,shutil
from pathlib import Path
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root))
import bundle
site=Path(sys.argv[1]).resolve()
web=site/'public'/'Studio'
web.mkdir(parents=True,exist_ok=True)
for name in ['app.js','stage.js','media.js','i18n.js','publish.js','ethics.js','feedback.js','example.js','core.js','style.css','stage.css']:
    shutil.copyfile(root/name,web/name)
(web/'index.html').write_text(bundle.read('index.html').replace('<head>','<head><meta name="htoj-host" content="1">'),encoding='utf8')
(web/'ink.js').write_text(bundle.runtime(),encoding='utf8')
for path in bundle.paths():
    dest=(web/path).resolve()
    dest.parent.mkdir(parents=True,exist_ok=True)
    shutil.copyfile(root/path,dest)
shutil.copytree(root/'fx',web/'fx',dirs_exist_ok=True)
shutil.copyfile(root/'host'/'api.mjs',site/'lib'/'htoj.mjs')
shutil.copyfile(root/'host'/'schema.ts',site/'db'/'schema.ts')
for src,out in [('home.tsx','app/page.tsx'),('studio.tsx','app/studio/page.tsx'),('route.ts','app/api/htoj/[...path]/route.ts')]:
    dest=site/out
    dest.parent.mkdir(parents=True,exist_ok=True)
    shutil.copyfile(root/'host'/src,dest)
