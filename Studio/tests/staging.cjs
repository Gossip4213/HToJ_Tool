// Loopback only. Synthetic roles stand in for the external identity gateway.
const { Miniflare } = require('miniflare');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
async function main() {
  const root = path.resolve(process.argv[2], 'public');
  const { studyApi } = await import('../host/api.mjs');
  const mf = new Miniflare({
    modules: true,
    script: "export default { fetch(){return new Response('test')} }",
    compatibilityDate: '2026-04-01',
    d1Databases: ['DB'],
    r2Buckets: ['BUCKET'],
    host: '127.0.0.1',
  });
  const db = await mf.getD1Database('DB');
  const bucket = await mf.getR2Bucket('BUCKET');
  for (const statement of fs.readFileSync('host/initial.sql', 'utf8').split(';')) {
    const sql = statement.replace('--> statement-breakpoint', '').trim();
    if (sql) await db.prepare(sql).run();
  }
  const server = http.createServer(async (req, res) => {
    try {
      const host = '127.0.0.1:' + server.address().port;
      if (req.headers.host !== host) return res.writeHead(403).end();
      const url = new URL(req.url, 'http://' + host);
      if (url.pathname.startsWith('/api/htoj/')) {
        const request = new Request(url, {
          method: req.method,
          headers: req.headers,
          ...(req.method === 'POST' ? { body: req, duplex: 'half' } : {}),
        });
        const role = req.headers.cookie?.match(/(?:^|; )testRole=(alice|bob)(?:;|$)/)?.[1];
        const result = await studyApi(request, db, role, bucket);
        res.writeHead(result.status, Object.fromEntries(result.headers));
        return res.end(Buffer.from(await result.arrayBuffer()));
      }
      const file = path.resolve(root, '.' + decodeURIComponent(url.pathname));
      if (
        !file.startsWith(root + path.sep) ||
        !fs.statSync(file, { throwIfNoEntry: false })?.isFile()
      )
        return res.writeHead(404).end();
      res.setHeader(
        'Content-Type',
        {
          '.js': 'text/javascript',
          '.css': 'text/css',
          '.html': 'text/html; charset=utf-8',
          '.mp3': 'audio/mpeg',
          '.png': 'image/png',
          '.webp': 'image/webp',
        }[path.extname(file)] || 'application/octet-stream',
      );
      fs.createReadStream(file).pipe(res);
    } catch (e) {
      console.error(e);
      res.writeHead(500).end();
    }
  });
  server.listen(0, '127.0.0.1', () => console.log('http://127.0.0.1:' + server.address().port));
  process.on('SIGTERM', async () => {
    server.close();
    await mf.dispose();
    process.exit();
  });
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
