// gera_catalogo.js · v1 · 06/12/2026 · gera a BIBLIOTECA VISUAL em um HTML único (abre no celular, sem internet)
// uso: node gera_catalogo.js [saida.html]   (padrão: 01-BASE/STICKMAN/BIBLIOTECA-3D/BIBLIOTECA-VISUAL.html)
// Antes: as imagens catalogo/amostra.jpg e catalogo/cena-1..5.jpg (quadros do vídeo teste) precisam existir.
const { chromium } = require('playwright'); const http = require('http'); const fs = require('fs'); const path = require('path');
const RAIZ = path.resolve(__dirname, '..', '..'), TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2' };
(async () => {
  const out = path.resolve(process.argv[2] || path.join(RAIZ, '01-BASE/STICKMAN/BIBLIOTECA-3D/BIBLIOTECA-VISUAL.html'));
  const srv = http.createServer((q, r) => { const f = path.join(RAIZ, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(RAIZ) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0, '127.0.0.1');
  await new Promise(ok => srv.on('listening', ok));
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1100, height: 1400 } }); p.on('pageerror', e => console.log('[erro]', e.message));
  await p.goto(`http://127.0.0.1:${srv.address().port}/06-FERRAMENTAS/motor-3d/catalogo.html`); await p.waitForFunction(() => window.pronto === true, null, { timeout: 60000 });
  await p.evaluate(async () => {
    for (const c of document.querySelectorAll('canvas')) { const i = new Image(); i.src = c.toDataURL('image/png'); i.width = c.width; c.replaceWith(i); }
    const viraDado = async src => { const r = await fetch(src); const b = await r.blob(); return await new Promise(ok => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(b); }); };
    const cache = {}; for (const i of document.querySelectorAll('img')) { const s = i.getAttribute('src'); if (s.startsWith('data:')) continue; cache[s] = cache[s] || await viraDado(i.src); i.src = cache[s]; }
    const fonte = await viraDado('fontes/Montserrat-800.woff2'); const st = document.querySelector('style'); st.textContent = st.textContent.replace("url('fontes/Montserrat-800.woff2')", `url('${fonte}')`);
    document.querySelectorAll('script').forEach(s => s.remove());
  });
  // a amostra animada repete a mesma imagem: troca por uma classe CSS para não inflar o arquivo
  let html = '<!doctype html>\n' + await p.evaluate(() => document.documentElement.outerHTML);
  const am = html.match(/src="(data:image\/jpeg;base64,[^"]{2000,})"[^>]*style="animation-timing-function/); if (am) { const d = am[1]; html = html.split(`src="${d}"`).join('src="data:," data-a="1"').replace('</style>', `.janela img[data-a] { content: url(${d}); }</style>`); }
  fs.writeFileSync(out, html); console.log('ok', out, (fs.statSync(out).size / 1e6).toFixed(2), 'MB');
  await b.close(); srv.close();
})();
