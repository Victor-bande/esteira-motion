// bando.js · v1 · 06/12/2026 · muitos bichos 2D chapados de uma vez (bando de marrecos) + enxame de insetos (nuvem de pontos).
// Bando: os quadros são desenhados 1 vez e compartilhados; cada bicho só troca de quadro e de lugar (barato com 200+).
import * as THREE from 'three';
import { materialChapado, ACES_INV } from './chapado.js';
const PRETO = '#111111', LW = 8, BW = 256, BH = 320, PE = 300;
// ---------- marreco (de lado, olhando para a direita) ----------
const LARANJA = '#F28C28';
function pernas(c, q) {
  const S = { anda1: [[-16, 0], [18, 0]], anda2: [[10, 0], [-6, 0]], corre1: [[-34, -6], [30, 0]], corre2: [[26, 0], [-30, -8]], bica: [[-8, 0], [14, 0]], alerta: [[-10, 0], [12, 0]], feliz: [[-14, 0], [14, 0]] }[q];
  if (!S) return; for (const [i, [dx, dy]] of S.entries()) { const hx = 112 + i * 22, hy = 248, px = hx + dx, py = PE + dy;
    c.lineCap = 'round'; c.lineWidth = 14; c.strokeStyle = PRETO; c.beginPath(); c.moveTo(hx, hy); c.lineTo(px, py - 4); c.stroke(); c.lineWidth = 7; c.strokeStyle = LARANJA; c.stroke();
    c.beginPath(); c.moveTo(px - 8, py - 6); c.lineTo(px + 24, py - 2); c.lineTo(px + 22, py + 2); c.lineTo(px - 10, py + 1); c.closePath(); c.fillStyle = LARANJA; c.lineWidth = 5; c.strokeStyle = PRETO; c.lineJoin = 'round'; c.stroke(); c.fill(); }
}
export function marreco(c, q) {
  const nada = q.startsWith('nada'), bob = q === 'nada2' ? 3 : 0;
  const F = { inc: 0, cab: [184, 128], corpoY: 212, olhos: 'ponto', asas: 0, bico: 0, exclama: false };
  if (nada) Object.assign(F, { corpoY: 262 + bob, cab: [182, 182 + bob], inc: -0.05 });
  if (q === 'anda2') Object.assign(F, { cab: [186, 132], inc: 0.03 });
  if (q === 'bica') Object.assign(F, { inc: 0.38, cab: [214, nada ? 270 : 262], bico: 0.9 });
  if (q === 'mergulha') Object.assign(F, { corpoY: 262, inc: 0.75, cab: [206, 300], bico: 1.1 });
  if (q === 'alerta') Object.assign(F, { inc: -0.35, cab: [174, 70], olhos: 'circulo', exclama: true });
  if (q === 'corre1' || q === 'corre2') Object.assign(F, { inc: 0.18, cab: [212, 150 + (q === 'corre2' ? 6 : 0)], asas: q === 'corre1' ? 1 : 0.6, bico: 0.2, olhos: 'circulo' });
  if (q === 'feliz') Object.assign(F, { cab: [182, 120], olhos: 'feliz', asas: 0.45 });
  if (q === 'mergulha') { F.corpoY = 270; }
  pernas(c, q);
  const cx = 120, cy = F.corpoY, cab = F.cab;
  const corpo = () => { c.beginPath(); c.ellipse(cx, cy, 70, 44, F.inc, 0, 7); };
  const rabo = () => { const a = F.inc, tx = cx - 78 * Math.cos(a) + 18 * Math.sin(a), ty = cy - 78 * Math.sin(a) - 20 - 18 * Math.cos(a); c.beginPath(); c.moveTo(cx - 40, cy - 22); c.quadraticCurveTo(tx + 6, ty + 10, tx, ty); c.quadraticCurveTo(tx + 18, ty + 30, cx - 36, cy + 18); c.closePath(); };
  const pesc = [cx + 44 * Math.cos(F.inc), cy - 10 + 44 * Math.sin(F.inc)];
  const pescoco = w => { c.beginPath(); c.moveTo(...pesc); c.quadraticCurveTo(pesc[0] + 12, (pesc[1] + cab[1]) / 2, cab[0], cab[1]); c.lineWidth = w; c.lineCap = 'round'; };
  const cabeca = () => { c.beginPath(); c.arc(cab[0], cab[1], 31, 0, 7); };
  const asa = (s) => { c.beginPath(); c.ellipse(cx - 6, cy - 22 - s * 40, 44, 20 + s * 10, F.inc - 0.35 - s * 0.9, 0, 7); };
  // passada 1: contorno preto grosso de tudo (une as peças sem risco por dentro) · passada 2: branco por cima
  c.fillStyle = PRETO; c.strokeStyle = PRETO; c.lineJoin = 'round';
  for (const f of [corpo, rabo, cabeca]) { f(); c.lineWidth = LW * 2; c.stroke(); }
  pescoco(36 + LW * 2); c.stroke(); if (F.asas) { asa(F.asas); c.lineWidth = LW * 2; c.stroke(); }
  c.fillStyle = '#FFFFFF'; c.strokeStyle = '#FFFFFF'; for (const f of [corpo, rabo, cabeca]) { f(); c.fill(); } pescoco(36); c.stroke();
  // sombrinha de volume embaixo do corpo
  c.save(); corpo(); c.clip(); c.fillStyle = 'rgba(190,200,220,.55)'; c.beginPath(); c.ellipse(cx + 6, cy + 34, 70, 22, F.inc, 0, 7); c.fill(); c.restore();
  if (F.asas) { asa(F.asas); c.fill(); } else { c.beginPath(); c.ellipse(cx - 8, cy - 4, 40, 18, F.inc - 0.25, 0.3, 3.0); c.lineWidth = 6; c.strokeStyle = PRETO; c.stroke(); }
  if (F.asas) { asa(F.asas); c.lineWidth = 5; c.strokeStyle = PRETO; c.stroke(); }
  // bico (laranja, chato) e olho
  c.save(); c.translate(cab[0] + 22, cab[1] + 6); c.rotate(F.bico); c.beginPath(); c.moveTo(-6, -11); c.quadraticCurveTo(30, -12, 44, -2); c.quadraticCurveTo(46, 8, 34, 10); c.lineTo(-6, 10); c.closePath();
  c.fillStyle = LARANJA; c.fill(); c.lineWidth = 6; c.strokeStyle = PRETO; c.stroke(); c.beginPath(); c.moveTo(2, 1); c.lineTo(36, 3); c.lineWidth = 4; c.stroke(); c.restore();
  const ex = cab[0] + 6, ey = cab[1] - 8;
  if (F.olhos === 'ponto') { c.fillStyle = PRETO; c.beginPath(); c.arc(ex, ey, 6.5, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(ex + 2, ey - 2.5, 2.2, 0, 7); c.fill(); }
  if (F.olhos === 'circulo') { c.fillStyle = '#fff'; c.beginPath(); c.arc(ex, ey - 2, 12, 0, 7); c.fill(); c.lineWidth = 5; c.strokeStyle = PRETO; c.stroke(); c.fillStyle = PRETO; c.beginPath(); c.arc(ex + 3, ey - 2, 5, 0, 7); c.fill(); }
  if (F.olhos === 'feliz') { c.beginPath(); c.arc(ex, ey + 2, 8, Math.PI * 1.1, Math.PI * 1.9); c.lineWidth = 6; c.strokeStyle = PRETO; c.stroke(); }
  if (F.exclama) { c.save(); c.translate(cab[0] - 48, cab[1] - 30); c.rotate(-0.15); c.lineJoin = 'round'; c.beginPath(); c.moveTo(-10, -50); c.lineTo(10, -50); c.lineTo(5, 0); c.lineTo(-5, 0); c.closePath();
    c.fillStyle = '#E63946'; c.lineWidth = 7; c.strokeStyle = PRETO; c.stroke(); c.fill(); c.beginPath(); c.arc(0, 15, 8, 0, 7); c.stroke(); c.fill(); c.restore(); }
}
export const QUADROS_MARRECO = ['anda1', 'anda2', 'bica', 'alerta', 'nada1', 'nada2', 'corre1', 'corre2', 'feliz', 'mergulha'];
// ---------- o bando ----------
// estado(i, t) → { pos:[x,y,z], quadro, vira?: ±1 | olha?: [x,y,z] | rumo?: [dx,dz], visivel?, escala? } · tam = largura em m do quadro (o bicho ocupa ~80%)
export class Bando {
  constructor(M, { n, estado, tam = 0.56, desenho = marreco, quadros = QUADROS_MARRECO, sombra = true, semente = 1, perto = 0 }) {
    const T = M.THREE; this.M = M; this.n = n; this.estado = estado; this.perto = perto; this.mats = {}; this.prof = {};   // perto: some quem fica a menos de X m da lente
    for (const q of quadros) { const cv = document.createElement('canvas'); cv.width = BW; cv.height = BH; const c = cv.getContext('2d'); c.lineCap = 'round'; c.lineJoin = 'round'; desenho(c, q);
      const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4; this.mats[q] = materialChapado(tex, M);
      this.prof[q] = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map: tex, alphaTest: 0.5 }); }
    const pxm = BW / tam, g = new T.PlaneGeometry(tam, BH / pxm); g.translate(0, BH / pxm / 2 - (BH - PE) / pxm, 0);
    let s = semente; const r = () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296;
    this.dir = []; this.bichos = [];
    for (let i = 0; i < n; i++) { const m = new T.Mesh(g, this.mats[quadros[0]]); m.castShadow = sombra; m.customDepthMaterial = this.prof[quadros[0]]; m.frustumCulled = false; M.cena.add(m); this.bichos.push(m); this.dir.push(r() > 0.5 ? 1 : -1); }
    this.a = new T.Vector3(); this.b = new T.Vector3(); M.bandos.push(this);
  }
  atualiza(t, cam) {
    for (let i = 0; i < this.n; i++) { const m = this.bichos[i], e = this.estado(i, t);
      if (!e || e.visivel === false || (this.perto && cam.position.distanceTo(this.a.set(...e.pos)) < this.perto)) { m.visible = false; continue; } m.visible = true; m.position.set(...e.pos);
      m.material = this.mats[e.quadro] || m.material; m.customDepthMaterial = this.prof[e.quadro] || m.customDepthMaterial;
      m.rotation.y = Math.atan2(cam.position.x - e.pos[0], cam.position.z - e.pos[2]);
      let f = e.vira; if (f == null && (e.olha || e.rumo)) { const o = e.olha || [e.pos[0] + e.rumo[0] * 0.3, e.pos[1], e.pos[2] + e.rumo[1] * 0.3];
        this.a.set(...e.pos).project(cam); this.b.set(...o).project(cam); const dx = this.b.x - this.a.x; f = Math.abs(dx) > 0.0005 ? Math.sign(dx) : this.dir[i]; }
      if (f == null) { const e2 = this.estado(i, t + 0.15); this.a.set(...e.pos).project(cam); this.b.set(...(e2 ? e2.pos : e.pos)).project(cam);
        const dx = this.b.x - this.a.x; f = Math.abs(dx) > 0.004 ? Math.sign(dx) : this.dir[i]; }
      const k = e.escala ?? 1; m.scale.set(f * k, k, 1); }
  }
}
// ---------- enxame de insetos (milhares de pontos com sprite de 2 quadros, asas "em dois") ----------
// estado(t) → { centro:[x,y,z], raio:[rx,ry,rz], vivos: 0..1, jit } ou null (some)
export class Enxame {
  constructor(M, { n = 12000, estado, tam = 0.09, semente = 9 }) {
    const T = M.THREE; this.M = M; this.estado = estado; let s = semente; const r = () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296;
    const pos = new Float32Array(n * 3), id = new Float32Array(n), fa = new Float32Array(n);
    for (let i = 0; i < n; i++) { let x, y, z; do { x = r() * 2 - 1; y = r() * 2 - 1; z = r() * 2 - 1; } while (x * x + y * y + z * z > 1); const k = 0.3 + 0.7 * r();
      pos.set([x * k, y * k, z * k], i * 3); id[i] = r(); fa[i] = r(); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('aId', new T.BufferAttribute(id, 1)); g.setAttribute('aFase', new T.BufferAttribute(fa, 1));
    const cv = document.createElement('canvas'); cv.width = 128; cv.height = 64; const c = cv.getContext('2d');
    for (const k of [0, 1]) { const ox = k * 64 + 32, oy = 34; c.lineWidth = 3.5; c.strokeStyle = PRETO; c.fillStyle = '#7d8587';
      for (const sgn of [-1, 1]) { c.beginPath(); c.ellipse(ox + sgn * 10, oy - (k ? 14 : 6), 13, 7, sgn * (k ? 0.9 : 0.3), 0, 7); c.fill(); c.stroke(); }
      c.fillStyle = '#2a2914'; c.beginPath(); c.ellipse(ox, oy + 4, 8, 15, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = PRETO; c.beginPath(); c.arc(ox, oy - 13, 6, 0, 7); c.fill(); }
    const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace;
    this.U = { uCentro: { value: new T.Vector3() }, uRaio: { value: new T.Vector3(1, 1, 1) }, uVivos: { value: 1 }, uJit: { value: 0.3 }, uTam: { value: tam }, uEscala: { value: 1000 },
      uTempo: M.u.tempo, uMapa: { value: tex }, uTinta: M.u.tinta, uExpo: M.u.expo };
    const mat = new T.ShaderMaterial({ uniforms: this.U, alphaToCoverage: true,
      vertexShader: `attribute float aId, aFase; uniform vec3 uCentro, uRaio; uniform float uVivos, uJit, uTam, uEscala, uTempo; varying float vVivo, vQ;
        void main(){ float tq = floor(uTempo * 15.0) / 15.0; vec3 p = uCentro + position * uRaio;
          p += vec3(sin(tq * 3.1 + aFase * 6.28), sin(tq * 4.3 + aFase * 9.0) * 0.6, cos(tq * 2.7 + aFase * 5.0)) * uJit;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; vVivo = step(aId, uVivos);
          gl_PointSize = vVivo * clamp(uTam * uEscala / -mv.z, 4.0, 110.0); vQ = mod(floor(tq * 15.0 + aFase * 10.0), 2.0); }`,
      fragmentShader: ACES_INV + `uniform sampler2D uMapa; uniform vec3 uTinta; uniform float uExpo; varying float vVivo, vQ;
        void main(){ if (vVivo < 0.5) discard; vec4 c = texture2D(uMapa, vec2((gl_PointCoord.x + vQ) * 0.5, 1.0 - gl_PointCoord.y)); if (c.a < 0.4) discard;
          gl_FragColor = vec4(acesInv(c.rgb * uTinta) / uExpo, c.a); }` });
    this.pts = new T.Points(g, mat); this.pts.frustumCulled = false; M.cena.add(this.pts); M.bandos.push(this);
  }
  atualiza(t, cam) { const e = this.estado(t); this.pts.visible = !!e; if (!e) return;
    this.U.uCentro.value.set(...e.centro); this.U.uRaio.value.set(...e.raio); this.U.uVivos.value = e.vivos ?? 1; this.U.uJit.value = e.jit ?? 0.3;
    this.U.uEscala.value = cam.projectionMatrix.elements[5] * this.M.H / 2; }
}
