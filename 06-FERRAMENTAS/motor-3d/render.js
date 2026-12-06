// render.js · v1 · 06/12/2026 · motor-3d · renderiza uma cena 2D-em-3D em MP4 9:16 (1080×1920, 30 fps)
// uso: node render.js <pasta-da-cena> <saida.mp4> [workers=2]           (a pasta tem cena.js + tempos.json + voz.wav)
//      node render.js <pasta-da-cena> <prefixo> --quadros 0.5,3.2,7      (quadros soltos em JPG para conferir)
const { chromium } = require('playwright'); const http = require('http'); const fs = require('fs'); const path = require('path'); const { execFileSync } = require('child_process');
const RAIZ = path.resolve(__dirname, '..', '..'), TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.hdr': 'application/octet-stream', '.gltf': 'model/gltf+json', '.bin': 'application/octet-stream', '.woff2': 'font/woff2' };
const servidor = () => new Promise(ok => { const s = http.createServer((q, r) => { const f = path.join(RAIZ, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(RAIZ) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0, '127.0.0.1', () => ok(s)); });
(async () => {
  const [dirArg, out, a3, lista] = process.argv.slice(2), dir = path.resolve(dirArg), quadros = a3 === '--quadros', W = quadros ? 1 : +(a3 || 2);
  const rel = p => path.relative(path.join(__dirname), p).split(path.sep).join('/');
  const srv = await servidor(), url = `http://127.0.0.1:${srv.address().port}/${path.relative(RAIZ, __dirname).split(path.sep).join('/')}/motor.html?cena=${rel(path.join(dir, 'cena.js'))}&tempos=${rel(path.join(dir, 'tempos.json'))}`;
  // 1 navegador por página: cada um tem o próprio processo de GPU (SwiftShader), senão as páginas disputam 1 núcleo só
  const navs = [], lanca = async () => { const n = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); navs.push(n); return n; };
  const abre = async () => { const b = await lanca(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
    p.on('console', m => { if (['error', 'warning'].includes(m.type())) console.log('[página]', m.text().slice(0, 300)); }); p.on('pageerror', e => console.log('[erro]', e.message));
    await p.goto(url); const info = await p.evaluate(() => window.iniciar()); return [p, info]; };
  const t0 = Date.now();
  if (quadros) { const [p, info] = await abre(); console.log(info, `${((Date.now() - t0) / 1000).toFixed(1)}s para carregar`);
    for (const t of lista.split(',')) { const a = Date.now(); await p.evaluate(x => window.render(x), +t); await p.screenshot({ path: `${out}-${t}.jpg`, type: 'jpeg', quality: 92 }); console.log(t, `${Date.now() - a} ms`); }
    for (const n of navs) await n.close(); srv.close(); return; }
  const tmp = path.join(dir, 'quadros'); fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
  const pags = await Promise.all(Array.from({ length: W }, abre)), n = Math.ceil(pags[0][1].duracao * 30); console.log(pags[0][1], n, 'quadros');
  await Promise.all(pags.map(async ([p], k) => { for (let i = k; i < n; i += W) { await p.evaluate(x => window.render(x), i / 30);
    await p.screenshot({ path: path.join(tmp, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 93 });
    if (k === 0 && i % 30 === 0) console.log(`${i}/${n} · ${((Date.now() - t0) / 1000).toFixed(0)}s`); } }));
  for (const n of navs) await n.close(); srv.close();
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '30', '-i', path.join(tmp, '%05d.jpg'), '-i', path.join(dir, 'voz.wav'), '-af', 'apad', '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
    '-preset', 'medium', '-crf', '19', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out]);
  console.log('ok', out, n, 'quadros', ((Date.now() - t0) / 1000).toFixed(0) + 's');
})();
