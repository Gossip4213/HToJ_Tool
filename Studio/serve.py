"""Local pilot only. No external dependencies. Never bind the inbox to a public interface."""
import argparse
import json
import re
import sqlite3
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit
import bundle

BASE = Path(__file__).resolve().parent
FILES = {"/Studio/"+name: (BASE/name, mime) for name, mime in [
    ("index.html","text/html"), ("example.js","text/javascript"),
    ("style.css","text/css"), ("app.js","text/javascript"), ("core.js","text/javascript")
]}
for path in bundle.paths():
    FILES[path[2:]] = (BASE/path, "audio/mpeg" if path.endswith(".mp3") else "image/png")
for f in (BASE/"fx").glob("*.mp3"):
    FILES["/Studio/fx/"+f.name]=(f,"audio/mpeg")
for path in ["ethics.js","i18n.js","publish.js","feedback.js","stage.js","media.js","stage.css"]:
    FILES["/Studio/"+path] = (BASE/path,"text/css" if path.endswith(".css") else "text/javascript")
for f in (BASE/"fx").glob("*.webp"):
    FILES["/Studio/fx/"+f.name]=(f,"image/webp")
class Handler(BaseHTTPRequestHandler):
    def reply(self, status, body=b'', mime="application/json"):
        self.send_response(status)
        self.send_header("Content-Type", mime)
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def local(self):
        return self.headers.get("Host") == host and self.headers.get("Sec-Fetch-Site","none") in ("none","same-origin")

    def do_GET(self):
        if not self.local():
            return self.reply(403)
        path = unquote(urlsplit(self.path).path)
        if path in ("/", "/Studio", "/Studio/"):
            self.send_response(302)
            self.send_header("Location","/Studio/index.html" + ("?"+urlsplit(self.path).query if '?' in self.path else ""))
            self.end_headers()
        elif path == "/Studio/portable.html":
            self.reply(200,bundle.render().encode(),"text/html")
        elif path == "/Studio/ink.js":
            self.reply(200,bundle.runtime().encode(),"text/javascript")
        elif path in FILES:
            f, mime = FILES[path]
            self.reply(200,f.read_bytes(),mime)
        elif path == "/Studio/inbox" and args.collect:
            with sqlite3.connect(args.collect) as db:
                rows = [json.loads(row[0]) for row in db.execute("SELECT payload FROM sessions ORDER BY rowid")]
            self.reply(200,json.dumps(rows).encode())
        else:
            self.reply(404)

    def do_POST(self):
        if not args.collect or self.path != "/Studio/responses":
            return self.reply(404)
        if not self.local() or self.headers.get("Origin") != "http://"+host:
            return self.reply(403)
        if self.headers.get_content_type() != "application/json":
            return self.reply(415)
        try:
            length = int(self.headers.get('Content-Length',0))
            if not 0 < length <= 2_000_000:
                return self.reply(413)
            data = json.loads(self.rfile.read(length))
            session = data['current_session']
            sid = session['session_id']
            if not (re.fullmatch('[0-9a-f]{32}',sid) and data['schema_version']==2
                    and session['status']=='complete' and session['collection']=='server'
                    and session['consent_version']=='demo-1' and not session.get('simulated')
                    and isinstance(session['events'],list) and data['profile']['subject_id']):
                return self.reply(422)
            body = json.dumps(data,sort_keys=True,allow_nan=False)
        except (ValueError, KeyError, TypeError, RecursionError):
            return self.reply(400)
        with sqlite3.connect(args.collect) as db:
            db.execute("INSERT OR IGNORE INTO sessions VALUES (?,?)",(sid,body))
            if db.execute("SELECT payload FROM sessions WHERE sid=?",(sid,)).fetchone()[0]!=body:
                return self.reply(409)
        self.reply(200,json.dumps({"session_id":sid}).encode())


if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument('--collect',type=Path,help="Opt in to a local SQLite pilot inbox outside the repository")
    parser.add_argument('--port',type=int,default=8765)
    args=parser.parse_args()
    if args.collect:
        if BASE.parent in args.collect.resolve().parents:
            parser.error("Keep participant files outside the repository")
        with sqlite3.connect(args.collect) as db:
            db.execute("CREATE TABLE IF NOT EXISTS sessions(sid TEXT PRIMARY KEY, payload TEXT NOT NULL)")
    host=f"127.0.0.1:{args.port}"
    print("Studio: http://"+host+"/Studio/")
    print("Experiment: http://"+host+"/Studio/?run"+("&collect" if args.collect else ""))
    ThreadingHTTPServer(("127.0.0.1",args.port),Handler).serve_forever()
