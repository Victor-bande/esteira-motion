// fx.js · v1 · 06/12/2026 · efeitos 2D chapados no mundo 3D, animados "em dois" (troca a cada 2 quadros = 15 por s), como nos virais.
import * as THREE from 'three';
import { Chapado } from './chapado.js';
const PRETO = '#111111', emDois = t => Math.floor(t * 15) / 15;
const el = (c, x, y, rx, ry, r = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, r, 0, Math.PI * 2); };
export const DESENHOS = {
  nevoa: (c, k) => { const s = 0.45 + Math.min(k, 6) * 0.11, a = Math.max(0, 0.9 - k * 0.1); c.translate(64, 64); c.scale(s, s); c.globalAlpha = a; c.fillStyle = '#9BE36B'; c.strokeStyle = '#2E5E1A'; c.lineWidth = 6;
    for (const [x, y, r] of [[-18, 6, 26], [12, -10, 30], [20, 16, 22], [-6, -22, 18]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); } },
  coco: (c, k) => { c.fillStyle = '#6B4A2B'; c.strokeStyle = PRETO; c.lineWidth = 6; c.beginPath(); c.ellipse(64, 96, 30, 16, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(64, 80, 20, 12, 0, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = '#7A8F3A'; c.lineWidth = 5; const o = (k % 2) * 4; for (const x of [44, 64, 84]) { c.beginPath(); c.moveTo(x, 60 - o); c.quadraticCurveTo(x - 10, 45 - o, x, 32 - o); c.quadraticCurveTo(x + 10, 20 - o, x, 8 - o); c.stroke(); } },
  inseto: (c, k) => { c.lineWidth = 6; c.strokeStyle = PRETO; c.fillStyle = 'rgba(225,235,240,1)'; for (const sg of [-1, 1]) { el(c, 64 + sg * 20, k % 2 ? 40 : 52, 26, 13, sg * (k % 2 ? 0.9 : 0.3)); c.fill(); c.stroke(); }
    c.fillStyle = '#4b4a1f'; el(c, 64, 74, 16, 28); c.fill(); c.stroke(); c.fillStyle = PRETO; el(c, 64, 42, 12, 12); c.fill(); c.fillStyle = '#fff'; el(c, 60, 39, 4, 4); c.fill(); },
  anel: (c, k) => { const r = 14 + k * 7; c.globalAlpha = Math.max(0, 1 - k * 0.12); c.strokeStyle = '#EAF6FF'; c.lineWidth = 6; c.beginPath(); c.ellipse(64, 64, r, r, 0, 0, 7); c.stroke(); },

  abelha: (c, k) => { c.lineWidth = 6; c.strokeStyle = PRETO; c.lineJoin = 'round';
    const asa = k % 2 ? -0.9 : -0.25; c.fillStyle = 'rgba(235,248,255,.92)';
    el(c, 58, 40, 26, 16, asa); c.fill(); c.stroke(); el(c, 78, 38, 24, 15, -asa * 0.6 - 0.4); c.fill(); c.stroke();
    el(c, 64, 72, 40, 27); c.fillStyle = '#F7C531'; c.fill(); c.save(); el(c, 64, 72, 40, 27); c.clip(); c.fillStyle = PRETO;
    c.fillRect(48, 40, 12, 70); c.fillRect(72, 40, 12, 70); c.restore(); el(c, 64, 72, 40, 27); c.stroke();
    el(c, 108, 70, 16, 16); c.fillStyle = PRETO; c.fill(); c.fillStyle = '#fff'; el(c, 113, 66, 5, 5); c.fill();
    c.beginPath(); c.moveTo(22, 72); c.lineTo(10, 76); c.lineTo(22, 80); c.fillStyle = PRETO; c.fill(); },
  brilho: (c, k) => { const s = [0.55, 1, 0.8, 0.45][Math.min(k, 3)]; c.translate(64, 64); c.scale(s, s);
    c.fillStyle = '#FFE15A'; c.strokeStyle = PRETO; c.lineWidth = 6; c.beginPath();
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 18 : 56; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.stroke(); },
  coracao: (c, k) => { c.translate(64, 70 - k * 3); c.fillStyle = '#FF5470'; c.strokeStyle = PRETO; c.lineWidth = 6; c.beginPath();
    c.moveTo(0, 30); c.bezierCurveTo(-60, -10, -30, -50, 0, -20); c.bezierCurveTo(30, -50, 60, -10, 0, 30); c.fill(); c.stroke(); },
};
export class Efeito {
  // tipo: abelha | brilho | coracao · caminho(t) → [x,y,z] · vida: [t0, t1]
  constructor(M, tipo, { caminho, vida = [0, 1e9], tam = 0.2, quadros = 2, deitado = false }) {
    this.M = M; this.tipo = tipo; this.caminho = caminho; this.vida = vida; this.quadros = quadros;
    this.c = new Chapado(M, { larg: 128, alt: 128, pxm: 128 / tam, pe: 128, sombra: !deitado, girar: deitado ? 'deitado' : 'camera' }); this.c.mesh.geometry.translate(0, -tam / 2, 0);
    this.ult = null; M.efeitos.push(this);
  }
  atualiza(t, cam) {
    const v = t >= this.vida[0] && t <= this.vida[1]; this.c.mesh.visible = v; if (!v) return;
    const tq = emDois(t), p = this.caminho(tq), k = Math.floor((tq - this.vida[0]) * 15);
    this.c.mesh.position.set(...p);
    if (this.tipo === 'abelha' || this.tipo === 'inseto') { const q = this.caminho(tq + 0.1), a = new THREE.Vector3(...p).project(cam), b = new THREE.Vector3(...q).project(cam); this.c.mesh.scale.x = b.x < a.x ? -1 : 1; }
    const anima = ['brilho', 'coracao', 'nevoa', 'anel'].includes(this.tipo); this.c.redesenha(this.tipo + (anima ? k : k % this.quadros), c => DESENHOS[this.tipo](c, anima ? k : k % this.quadros));
  }
}
// caminho de voo: chega de longe (de → para) com a curva dada e depois zumbe em volta do ponto
export function voo(de, para, t0, dur, raio = 0.12, fase = 0) {
  return t => { const u = Math.min(1, Math.max(0, (t - t0) / dur)), p = 1 - Math.pow(1 - u, 2.2);
    const w = t * 6 + fase; return [de[0] + (para[0] - de[0]) * p + Math.cos(w) * raio * p, de[1] + (para[1] - de[1]) * p + Math.sin(w * 1.7) * raio * 0.5, de[2] + (para[2] - de[2]) * p + Math.sin(w) * raio * p]; };
}
