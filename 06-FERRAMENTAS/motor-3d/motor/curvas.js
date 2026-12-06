// curvas.js · v1 · 06/12/2026 · as curvas do Editor de Curvas do dono (01-BASE/STICKMAN/BIBLIOTECA-3D/curvas.json)
const P = { linear: x => x };
export function bezier(x1, y1, x2, y2) {
  const bx = t => 3 * (1 - t) * (1 - t) * t * x1 + 3 * (1 - t) * t * t * x2 + t * t * t;
  const by = t => 3 * (1 - t) * (1 - t) * t * y1 + 3 * (1 - t) * t * t * y2 + t * t * t;
  return x => { if (x <= 0) return 0; if (x >= 1) return 1; let a = 0, b = 1;
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (bx(m) < x) a = m; else b = m; } return by((a + b) / 2); };
}
export async function carregaCurvas(url) {
  const j = await (await fetch(url)).json();
  for (const [k, v] of Object.entries(j.presets)) P[k] = bezier(...v.bezier);
  P.linear = x => x; return j;
}
export const curva = nome => (typeof nome === 'function' ? nome : P[nome] || P.linear);
export const presets = () => Object.keys(P);
// anima(t, t0, dur, de, para, nome): valor no tempo t de uma animação que começa em t0
export function anima(t, t0, dur, de, para, nome = 'ease_out') {
  const u = Math.min(1, Math.max(0, (t - t0) / dur)); const p = curva(nome)(u);
  return Array.isArray(de) ? de.map((v, i) => v + (para[i] - v) * p) : de + (para - de) * p;
}
