// gera_pranchas.js · v1 · 07/12/2026 · BIBLIOTECA VISUAL PARA A IA: cada seção do catálogo vira prancha JPG com os códigos escritos.
// A IA abre só a prancha que a etapa pede (ver 01-BASE/STICKMAN/BIBLIOTECA-3D/VISUAL/INDICE.md), em vez de adivinhar.
// uso: node gera_pranchas.js   (rodar depois de mudar o catálogo; leva ~1 min)
const { chromium } = require('playwright'); const http = require('http'); const fs = require('fs'); const path = require('path');
const RAIZ = path.resolve(__dirname, '..', '..'), OUT = path.join(RAIZ, '01-BASE/STICKMAN/BIBLIOTECA-3D/VISUAL');
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2' };
const NOMES = { 's-elenco': '01-elenco', 's-expr': '02-expressoes', 's-boca': '03-boca', 's-pose': '04-poses', 's-fig': '05-figurino', 's-fx': '06-efeitos', 's-bando': '07-bando',
  's-curvas': '08-curvas', 's-receitas': '09-receitas-camera', 's-trans': '10-transicoes', 's-mundo': '11-mundo-assets', 's-kit': '12-kits', 's-look': '13-look' };
const ALTURA = 1500;   // prancha alta demais fica ilegível quando a IA lê; corta em partes
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(RAIZ, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(RAIZ) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0, '127.0.0.1');
  await new Promise(ok => srv.on('listening', ok));
  fs.mkdirSync(OUT, { recursive: true }); for (const f of fs.readdirSync(OUT)) if (/^\d\d-.*\.jpg$/.test(f) && !f.startsWith('20-')) fs.rmSync(path.join(OUT, f));
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1100, height: 1400 } }); p.on('pageerror', e => console.log('[erro]', e.message));
  await p.goto(`http://127.0.0.1:${srv.address().port}/06-FERRAMENTAS/motor-3d/catalogo.html`); await p.waitForFunction(() => window.pronto === true, null, { timeout: 120000 });
  await p.addStyleTag({ content: '*{animation:none!important} section{margin:0!important}' });
  const secs = await p.evaluate(() => [...document.querySelectorAll('section[id]')].map(s => { const r = s.getBoundingClientRect(); return { id: s.id, y: r.top + scrollY, h: r.height, w: r.width, x: r.left }; }));
  for (const s of secs) { const nome = NOMES[s.id] || s.id, partes = Math.ceil(s.h / ALTURA);
    for (let k = 0; k < partes; k++) { const y0 = s.y + k * ALTURA, h = Math.min(ALTURA, s.h - k * ALTURA); if (h < 40) continue;
      const arq = path.join(OUT, `${nome}${partes > 1 ? '-' + (k + 1) : ''}.jpg`);
      await p.screenshot({ path: arq, type: 'jpeg', quality: 82, clip: { x: Math.max(0, s.x - 8), y: y0, width: Math.min(1100, s.w + 16), height: h }, fullPage: true }); console.log(path.basename(arq)); } }
  await b.close(); srv.close();
})();
