// nucleo.js · v2 · 07/12/2026 · o motor: render 3D + profundidade de campo + cor/tom/vinheta medidos nos virais + câmera nas curvas do dono.
// API da página: await window.iniciar() → { duracao } · await window.render(t) · window.legenda(t)
import * as THREE from 'three';
import { carregaCurvas, curva, anima } from './curvas.js';
import * as mundo from './mundo.js';
import { Boneco, EXPR, POSES } from './boneco.js';
import { Efeito, voo } from './fx.js';
import * as fazenda from './kits/fazenda.js';
import { ELENCO } from './elenco.js';
import { Bando, Enxame } from './bando.js';
import * as arroz from './kits/arroz.js';
const W = 1080, H = 1920, Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H, false); renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const gerente = new THREE.LoadingManager();
const M = window.M = { THREE, W, H, renderer, cena: new THREE.Scene(), texLoader: new THREE.TextureLoader(gerente), chapados: [], bonecos: {}, efeitos: [], animados: [], bandos: [],
  u: { expo: { value: 1.0 }, tinta: { value: new THREE.Color(1, 1, 1) }, tempo: { value: 0 }, ceu: { value: 1 } }, mundo, fazenda, Boneco, Efeito, voo, anima, curva, EXPR, POSES, ELENCO, Bando, Enxame, arroz };
M.solAlvo = p => { M.sol.target.position.set(...p); M.sol.position.copy(M.sol.target.position).addScaledVector(M.solDir, 90); M.sol.target.updateMatrixWorld(); };
const cam = new THREE.PerspectiveCamera(50, W / H, 0.05, 4000); M.cam = cam;
// ---------- alvos de render ----------
const rtCena = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
rtCena.depthTexture = new THREE.DepthTexture(W, H); rtCena.depthTexture.type = THREE.FloatType;
const rtMeia = new THREE.WebGLRenderTarget(W / 2, H / 2, { type: THREE.HalfFloatType });
const rtA = new THREE.WebGLRenderTarget(W, H), rtB = new THREE.WebGLRenderTarget(W, H);
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; const camQ = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), cenaQ = new THREE.Scene(); cenaQ.add(quad);
const VQ = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const PROF = `uniform float perto, longe, foco, abertura; float linz(float d){ return perto * longe / (longe - d * (longe - perto)); }
  float coc(float z){ return min(abertura * abs(1.0 - foco / z), abertura * 1.5); }`;
const U = { tCor: { value: rtCena.texture }, tProf: { value: rtCena.depthTexture }, tMeia: { value: rtMeia.texture }, perto: { value: cam.near }, longe: { value: cam.far },
  foco: { value: 10 }, abertura: { value: 14 }, px: { value: new THREE.Vector2(2 / W, 2 / H) }, expo: M.u.expo, sat: { value: 1.12 }, contraste: { value: 1.04 },
  vinheta: { value: 0.14 }, preto: { value: 0.06 }, grao: { value: 0.006 }, quadro: { value: 0 }, balanco: { value: new THREE.Color(1, 1, 1) }, branco: { value: 0 }, tA: { value: rtA.texture }, tB: { value: rtB.texture }, mist: { value: 0 } };
// profundidade de campo (meia resolução, "dispersão por coleta": o fundo não vaza no personagem em foco)
const matDOF = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VQ, fragmentShader: PROF + `
  uniform sampler2D tCor, tProf; uniform vec2 px; varying vec2 vUv;
  void main(){ float zc = linz(texture2D(tProf, vUv).r), cc = coc(zc) * 0.5, maxr = abertura * 0.75; vec3 cor = texture2D(tCor, vUv).rgb; float tot = 1.0, r = 0.5, ang = 0.0;
    for (int i = 0; i < 90; i++) { if (r >= maxr) break; vec2 tc = vUv + vec2(cos(ang), sin(ang)) * px * r;
      vec3 sc = texture2D(tCor, tc).rgb; float zs = linz(texture2D(tProf, tc).r), cs = coc(zs) * 0.5; if (zs > zc) cs = clamp(cs, 0.0, cc * 2.0);
      float m = smoothstep(r - 0.5, r + 0.5, cs); cor += mix(cor / tot, sc, m); tot += 1.0; ang += 2.39996; r += 0.75 / r; }
    gl_FragColor = vec4(cor / tot, 1.0); }` });
// cor final: ACES (curva de tom) + saturação + contraste + vinheta + grão quase zero (medidos nos virais)
const matCor = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VQ, fragmentShader: PROF + `
  uniform sampler2D tCor, tProf, tMeia; uniform float expo, sat, contraste, vinheta, preto, grao, quadro, branco; uniform vec3 balanco; varying vec2 vUv;
  vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
  vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main(){ float cc = coc(linz(texture2D(tProf, vUv).r)); vec3 c = mix(texture2D(tCor, vUv).rgb, texture2D(tMeia, vUv).rgb, smoothstep(0.8, 3.0, cc));
    c = aces(c * expo * balanco); float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = max(mix(vec3(l), c, sat), 0.0);
    vec3 s = (srgb(c) - 0.5) * contraste + 0.5; vec2 q = (vUv - 0.5) * vec2(1.0, 1.0); float d = length(q) * 2.0;
    s *= 1.0 - vinheta * smoothstep(0.35, 1.45, d); s += preto * (1.0 - s) * (1.0 - s); s += (h(gl_FragCoord.xy + quadro * 7.13) - 0.5) * grao; s = mix(s, vec3(1.0), branco);
    gl_FragColor = vec4(clamp(s, 0.0, 1.0), 1.0); }` });
const matMist = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VQ, fragmentShader: `uniform sampler2D tA, tB; uniform float mist; varying vec2 vUv;
  void main(){ gl_FragColor = vec4(mix(texture2D(tA, vUv).rgb, texture2D(tB, vUv).rgb, mist), 1.0); }` });
const passa = (mat, alvo) => { quad.material = mat; renderer.setRenderTarget(alvo); renderer.render(cenaQ, camQ); };
// ---------- câmera: chaves com as curvas do dono ----------
const V = (a) => new THREE.Vector3(...a);
function avaliaCamera(pl, t) {
  const ks = pl.chaves; let i = 0; while (i < ks.length - 1 && t >= ks[i + 1].t) i++;
  const a = ks[i], b = ks[Math.min(i + 1, ks.length - 1)]; let p = 0;
  if (b !== a) p = curva(b.curva || 'linear')(Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t)))); else if (t > a.t && pl.deriva) p = 0;
  const alvo = V(a.alvo).lerp(V(b.alvo), p); let pos;
  if (b.orbita) { const da = V(a.pos).sub(V(a.alvo)), db = V(b.pos).sub(V(b.alvo)); let fa = Math.atan2(da.x, da.z), fb = Math.atan2(db.x, db.z);
    if (fb - fa > Math.PI) fb -= 2 * Math.PI; if (fa - fb > Math.PI) fb += 2 * Math.PI; const f = fa + (fb - fa) * p, ra = Math.hypot(da.x, da.z), rb = Math.hypot(db.x, db.z), r = ra + (rb - ra) * p;
    pos = alvo.clone().add(new THREE.Vector3(Math.sin(f) * r, da.y + (db.y - da.y) * p, Math.cos(f) * r)); }
  else pos = V(a.pos).lerp(V(b.pos), p);
  // deriva depois da última chave: o plano nunca fica morto (push lento ~5%/s, medido)
  if (i === ks.length - 1 && t > a.t && pl.deriva !== false) { const dir = alvo.clone().sub(pos).normalize(); pos.addScaledVector(dir, (t - a.t) * (pl.deriva || 0.05) * alvo.distanceTo(pos)); }
  const fov = (a.fov ?? pl.fov ?? 50) + ((b.fov ?? pl.fov ?? 50) - (a.fov ?? pl.fov ?? 50)) * p, rol = (a.rol ?? 0) + ((b.rol ?? 0) - (a.rol ?? 0)) * p;
  for (const tr of pl.tremor || []) { const u = (t - tr.t) / tr.dur; if (u < 0 || u > 1) continue; const k = tr.amp * (1 - u) * (1 - u), q = Math.floor(t * 30);
    const n = s => Math.sin(q * 12.9898 + s * 78.233) * 43758.5453 % 1; pos.x += n(1) * k; pos.y += n(2) * k; alvo.x += n(3) * k * 0.5; }
  return { pos, alvo, fov, rol };
}
function poeCamera(pl, t) { const c = avaliaCamera(pl, t); cam.position.copy(c.pos); cam.up.set(0, 1, 0); cam.lookAt(c.alvo);
  if (c.rol) cam.rotateZ(c.rol * Math.PI / 180); cam.fov = c.fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); return c; }
// ---------- uma vista = render 3D + profundidade + cor ----------
function vista(pl, t, destino) {
  const c = poeCamera(pl, t);
  for (const e of M.efeitos) e.atualiza(t, cam); for (const ch of M.chapados) ch.vira(cam);   // posição antes de virar para a lente
  const lk = pl.look || {}, fo = pl.foco, cor = new THREE.Color(), cor2 = new THREE.Color();
  // valor do look: número/cor fixos, ou [t0, t1, de, para] animado (easy_ease) dentro do plano
  const L = (k) => { const v = lk[k] ?? M.look[k]; if (!Array.isArray(v)) return v; const u = curva('easy_ease')(Math.min(1, Math.max(0, (t - v[0]) / (v[1] - v[0]))));
    return typeof v[2] === 'number' ? v[2] + (v[3] - v[2]) * u : '#' + cor.set(v[2]).lerp(cor2.set(v[3]), u).getHexString(); };
  U.foco.value = typeof fo === 'number' ? fo : typeof fo === 'string' && M.bonecos[fo] ? cam.position.distanceTo(M.bonecos[fo].c.mesh.position.clone().add(new THREE.Vector3(0, 1.1, 0))) : c.pos.distanceTo(c.alvo);
  U.abertura.value = pl.abertura ?? 14; U.sat.value = L('sat'); U.contraste.value = L('contraste'); U.vinheta.value = L('vinheta'); U.preto.value = L('preto');
  M.u.expo.value = L('expo'); U.balanco.value.set(L('balanco')); M.u.tinta.value.set(L('tinta')); M.u.ceu.value = L('ceu'); if (M.cena.fog && M.corHorizonte) M.cena.fog.color.copy(M.corHorizonte).multiplyScalar(L('ceu'));
  if (M.sol) M.sol.intensity = M.solBase * L('sol'); M.cena.environmentIntensity = M.ambBase * L('amb');
  for (const b of M.bandos) b.atualiza(t, cam);
  if (M.sol && pl.sombra) M.solAlvo(pl.sombra);
  renderer.setRenderTarget(rtCena); renderer.render(M.cena, cam); passa(matDOF, rtMeia); passa(matCor, destino);
}
// ---------- legenda: 1 palavra por vez, troca no início de cada palavra ----------
let LEG = [];
function montaLegenda(tempos) {
  const ps = tempos.flatMap(f => f.palavras.map((p, i) => ({ ...p, quem: f.quem, fimFrase: f.fim, ultima: i === f.palavras.length - 1 })));
  M.palavras = ps; const out = [];
  for (let i = 0; i < ps.length; i++) { let txt = ps[i].p.replace('...', '…'), ini = ps[i].inicio, j = i;
    while (j + 1 < ps.length && ps[j].p.replace(/[^\p{L}\p{N}]/gu, '').length <= 2 && !ps[j].ultima && ps[j + 1].inicio - ps[j].inicio < 0.3) { j++; txt += ' ' + ps[j].p; }
    out.push({ ini: Math.max(0, ini), txt, fimFrase: ps[j].fimFrase }); i = j; }
  for (let k = 0; k < out.length; k++) out[k].fim = Math.min(k + 1 < out.length ? out[k + 1].ini : 1e9, out[k].fimFrase + 0.35);
  LEG = out;
}
window.legenda = t => { const l = LEG.find(x => t >= x.ini && t < x.fim); const el = document.getElementById('leg'); const txt = l ? l.txt : ''; if (el.textContent !== txt) el.textContent = txt; };
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
M.p = (palavra, n = 1) => { const ws = M.palavras.filter(w => norm(w.p) === norm(palavra)); if (!ws[n - 1]) throw new Error('palavra não está na fala: ' + palavra); return ws[n - 1].inicio; };
M.reacao = (palavra, n = 1) => M.p(palavra, n) + 3 / 30;   // expressão cai 2–4 quadros depois da palavra (medido)
// ---------- iniciar e renderizar ----------
let R = null;
window.iniciar = async () => {
  await carregaCurvas('../../01-BASE/STICKMAN/BIBLIOTECA-3D/curvas.json');
  const tempos = await (await fetch(Q.get('tempos'))).json(); montaLegenda(tempos); M.tempos = tempos;
  M.look = { expo: 1.0, sat: 1.16, contraste: 1.08, vinheta: 0.14, preto: 0.06, balanco: '#ffffff', tinta: '#ffffff', ceu: 1, sol: 1, amb: 1 };   // calibrado: medição × virais · preto = sombra arejada (5º percentil 0,14) e sat/contraste compensam o que ela lava (07/12)
  const mod = await import('./../' + Q.get('cena')); R = await mod.default(M);
  R.planos.sort((a, b) => a.ini - b.ini); for (let i = 0; i < R.planos.length; i++) R.planos[i].fim = R.planos[i + 1] ? R.planos[i + 1].ini : R.duracao;
  for (const [quem, b] of Object.entries(R.falas || {})) for (const f of tempos.filter(x => x.quem === quem)) M.bonecos[b].fala(f.inicio, f.fim, f.palavras);
  await new Promise(ok => { const ve = () => (gerente.itemsLoaded === gerente.itemsTotal ? ok() : setTimeout(ve, 50)); ve(); });
  await document.fonts.ready; poeCamera(R.planos[0], 0); renderer.compile(M.cena, cam);
  let tri = 0; M.cena.traverse(o => { if (o.isMesh && o.geometry.index) tri += o.geometry.index.count / 3 * (o.isInstancedMesh ? o.count : 1); });
  return { duracao: R.duracao, planos: R.planos.length, triangulos: Math.round(tri) };
};
window.render = async t => {
  M.u.tempo.value = t; U.quadro.value = Math.round(t * 30);
  for (const f of M.animados) f(t); for (const b of Object.values(M.bonecos)) b.atualiza(t);
  const i = R.planos.findLastIndex(p => t >= p.ini), pl = R.planos[Math.max(0, i)], ant = R.planos[i - 1];
  const tr = pl.trans || 'corte', dur = pl.transDur ?? (tr === 'branco' ? 8 / 30 : 6 / 30), u = (t - pl.ini) / dur;
  U.branco.value = 0;
  if (ant && tr === 'dissolve' && u < 1) { vista(ant, t, rtA); vista(pl, t, rtB); U.mist.value = u; passa(matMist, null); }
  else if (ant && tr === 'branco' && u < 1) { if (u < 0.5) { U.branco.value = u * 2; vista(ant, t, null); } else { U.branco.value = (1 - u) * 2; vista(pl, t, null); } }
  else vista(pl, t, null);
  window.legenda(t);
};
