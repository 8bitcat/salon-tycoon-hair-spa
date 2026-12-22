// node tools/foto.cjs <sida?query> <ut.png> [bredd] [höjd]  – fotar en sida i spel/ (ritark m.m.)
const http = require('http'), fs = require('fs'), path = require('path'); const { chromium } = require('D:/Qisy/QISYFrontend/QISYFrontend-1/node_modules/playwright');
const ROT = path.join(__dirname, '..', 'spel'), T = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf', '.json': 'application/json', '.png': 'image/png', '.m4a': 'audio/mp4' };
const s = http.createServer((q, r) => { const f = path.join(ROT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if(e){ r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
s.listen(0, async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +(process.argv[4] || 1200), height: +(process.argv[5] || 800) } });
  p.on('pageerror', e => console.log('FEL', String(e.stack).slice(0, 400))); p.on('console', m => m.type() !== 'log' && console.log(m.text().slice(0, 300)));
  for(const par of process.argv[2].split(',')){ const [u, ut] = par.split('>'); await p.goto(`http://127.0.0.1:${s.address().port}/${u}`); await p.waitForTimeout(500); await p.screenshot({ path: ut || process.argv[3], fullPage: true }); } await b.close(); process.exit(0); });
