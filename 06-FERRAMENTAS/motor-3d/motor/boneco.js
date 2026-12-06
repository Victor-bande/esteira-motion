// boneco.js · v1 · 06/12/2026 · o NOSSO bonequinho 2D (gramática dos virais, personagens próprios).
// Cabeça redonda branca com contorno preto grosso · corpo em gota = a roupa · braços e pernas de palito · mão bolinha preta.
// Expressão e pose trocam SECAS (1 quadro), 2–4 quadros depois da palavra (medido). Boca falando troca a cada 3–4 quadros.
import { Chapado } from './chapado.js';
const CX = 512, PE = 1500, CAB = [512, 520], R = 230, OMBRO = 850, QUADRIL = 1140, PRETO = '#111111';
export const EXPR = {
  calmo:      { olhos: 'ponto', sobr: [-6, -6], sobrY: [0, 0], boca: 'sorriso_leve' },
  confiante:  { olhos: 'meio', sobr: [-10, -10], sobrY: [6, 6], boca: 'sorriso_leve' },
  feliz:      { olhos: 'ponto', sobr: [6, 6], sobrY: [-12, -12], boca: 'sorriso' },
  orgulho:    { olhos: 'feliz', sobr: [0, 0], sobrY: [-16, -16], boca: 'sorrisao' },
  riso:       { olhos: 'feliz', sobr: [10, 10], sobrY: [-24, -24], boca: 'D' },
  deboche:    { olhos: 'meio', sobr: [-14, 12], sobrY: [10, -26], boca: 'deboche' },
  surpreso:   { olhos: 'circulo', sobr: [10, 10], sobrY: [-36, -36], boca: 'o' },
  chocado:    { olhos: 'circulo', sobr: [14, 14], sobrY: [-44, -44], boca: 'queixo', extras: ['suor'] },
  bravo:      { olhos: 'ponto', sobr: [-24, -24], sobrY: [12, 12], boca: 'dentes', extras: ['vermelho'] },
  furioso:    { olhos: 'vermelho', sobr: [-30, -30], sobrY: [14, 14], boca: 'dentes', extras: ['roxo'] },
  preocupado: { olhos: 'circulo', sobr: [22, 22], sobrY: [-8, -8], boca: 'triste', extras: ['suor'] },
  triste:     { olhos: 'ponto', sobr: [24, 24], sobrY: [0, 0], boca: 'triste' },
  serio:      { olhos: 'ponto', sobr: [-4, -4], sobrY: [4, 4], boca: 'reta' },
  dormindo:   { olhos: 'fechado', sobr: [0, 0], sobrY: [4, 4], boca: 'o' },
};
// mãos: [dx, dy, dobra] a partir do ombro (dobra > 0 = cotovelo para fora) · pés: [dx, dy] a partir do quadril
export const POSES = {
  parado:    { bE: [-50, 250, 22], bD: [50, 250, 22], pE: [-25, 360], pD: [25, 360] },
  cintura:   { bE: [-12, 175, 100], bD: [12, 175, 100], pE: [-40, 358], pD: [40, 358] },
  aponta:    { bE: [-50, 250, 22], bD: [300, -50, 10], pE: [-30, 360], pD: [30, 360] },
  aponta_e:  { bE: [-300, -50, 10], bD: [50, 250, 22], pE: [-30, 360], pD: [30, 360] },
  comemora:  { bE: [-170, -250, 30], bD: [170, -250, 30], pE: [-55, 355], pD: [55, 355] },
  planta:    { bE: [-70, 225, 30], bD: [170, 290, 20], pE: [-45, 358], pD: [35, 360], incl: 10, cab: 6 },
  segura:    { bE: [-50, 250, 22], bD: [130, 150, 45], pE: [-25, 360], pD: [25, 360] },
  riso:      { bE: [80, 200, 75], bD: [270, 10, 12], pE: [-45, 357], pD: [45, 357], incl: -4, cab: -8 },
  encostado: { bE: [40, 190, 60], bD: [-40, 190, 60], pE: [-30, 360], pD: [30, 360] },
  ombros:    { bE: [-150, 40, 70], bD: [150, 40, 70], pE: [-25, 360], pD: [25, 360] },
  bracos_cruzados: { bE: [190, 120, -30], bD: [-190, 120, -30], pE: [-30, 360], pD: [30, 360] },
};
const ruido = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function linha(c, pts, lw, cor = PRETO) { c.beginPath(); c.moveTo(...pts[0]); for (const p of pts.slice(1)) c.lineTo(...p); c.lineWidth = lw; c.strokeStyle = cor; c.stroke(); }
function elipse(c, x, y, rx, ry, rot = 0) { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); }
function membro(c, a, b, dobra, lw) {  // curva suave, sem cotovelo marcado
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
  let nx = -dy / L, ny = dx / L; if ((mx - CX) * nx < 0) { nx = -nx; ny = -ny; }
  c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(mx + nx * dobra, my + ny * dobra, ...b); c.lineWidth = lw; c.strokeStyle = PRETO; c.stroke();
}
function corpoPath(c, top, bot, wt, wb) {
  const h = bot - top, my = top + h * 0.55; c.beginPath(); c.moveTo(CX, top);
  c.bezierCurveTo(CX + wt * 0.62, top, CX + wb * 0.56, my - h * 0.28, CX + wb * 0.5, my);
  c.bezierCurveTo(CX + wb * 0.47, bot - h * 0.04, CX + wb * 0.26, bot, CX, bot);
  c.bezierCurveTo(CX - wb * 0.26, bot, CX - wb * 0.47, bot - h * 0.04, CX - wb * 0.5, my);
  c.bezierCurveTo(CX - wb * 0.56, my - h * 0.28, CX - wt * 0.62, top, CX, top); c.closePath();
}
// ---------- roupas, chapéus, cabelos, bigodes (o figurino é a identidade) ----------
export const ROUPAS = {
  jardineira: (c, f) => { c.fillStyle = f.camisa || '#F2C14E'; c.fillRect(0, 600, 1024, 700);
    c.fillStyle = f.cor || '#3E6DB5'; c.beginPath(); c.rect(CX - 78, 835, 156, 130); c.rect(CX - 220, 950, 440, 300); c.fill();
    linha(c, [[CX - 70, 840], [CX - 112, 780]], 22, f.cor || '#3E6DB5'); linha(c, [[CX + 70, 840], [CX + 112, 780]], 22, f.cor || '#3E6DB5');
    c.fillStyle = PRETO; elipse(c, CX - 56, 860, 11, 11); c.fill(); elipse(c, CX + 56, 860, 11, 11); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = 6; c.strokeRect(CX - 42, 885, 84, 56); },
  camisa: (c, f) => { c.fillStyle = f.cor || '#4F9D69'; c.fillRect(0, 600, 1024, 700);
    c.fillStyle = '#FFFFFF'; c.strokeStyle = PRETO; c.lineWidth = 7;
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(CX, 790); c.lineTo(CX + s * 95, 770); c.lineTo(CX + s * 30, 850); c.closePath(); c.fill(); c.stroke(); }
    linha(c, [[CX, 820], [CX, 1090]], 5, 'rgba(0,0,0,.35)'); c.fillStyle = PRETO;
    for (const y of [880, 950, 1020]) { elipse(c, CX + 14, y, 8, 8); c.fill(); }
    if (f.cinto) { c.fillStyle = f.cinto; c.fillRect(CX - 220, 1075, 440, 32); c.fillStyle = '#E8C04A'; c.fillRect(CX - 22, 1072, 44, 38); } },
  lisa: (c, f) => { c.fillStyle = f.cor || '#888'; c.fillRect(0, 600, 1024, 700); },
  jaleco: (c, f) => { c.fillStyle = f.camisa || '#5B8DD6'; c.fillRect(0, 600, 1024, 700); c.fillStyle = '#FFFFFF'; c.strokeStyle = PRETO; c.lineWidth = 7;
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(CX + s * 20, 760); c.lineTo(CX + s * 70, 900); c.lineTo(CX + s * 40, 1200); c.lineTo(CX + s * 260, 1200); c.lineTo(CX + s * 260, 700); c.closePath(); c.fill(); c.stroke(); }
    c.strokeRect(CX + 95, 905, 70, 60); linha(c, [[CX + 115, 910], [CX + 115, 870]], 8, '#2F6FD6'); },
  vestido: (c, f) => { c.fillStyle = f.cor || '#E86A5A'; c.fillRect(0, 600, 1024, 700); c.fillStyle = f.cor2 || 'rgba(255,255,255,.85)';
    for (let y = 820; y < 1200; y += 70) for (let x = 300 + ((y / 70) % 2) * 35; x < 740; x += 70) { elipse(c, x, y, 11, 11); c.fill(); }
    c.fillStyle = f.cinto || '#3A2A20'; c.fillRect(CX - 220, 960, 440, 26); },
  uniforme: (c, f) => { c.fillStyle = f.cor || '#1F8A4C'; c.fillRect(0, 600, 1024, 700); c.fillStyle = f.cor2 || '#FFFFFF';
    for (let x = 300; x < 760; x += 90) c.fillRect(x, 600, 40, 700); c.fillStyle = f.cor3 || '#F2C14E'; c.strokeStyle = PRETO; c.lineWidth = 8;
    c.font = '900 150px Arial Black, sans-serif'; c.textAlign = 'center'; c.strokeText(f.numero || '10', CX, 1030); c.fillText(f.numero || '10', CX, 1030); },
};
export const CHAPEUS = {
  palha: (c, f) => { const [x, y] = CAB;
    c.fillStyle = '#F0CF7A'; c.strokeStyle = PRETO; c.lineWidth = 12; elipse(c, x, y - 150, 315, 58); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(150,105,30,.45)'; c.lineWidth = 5; for (const k of [0.55, 0.78]) { elipse(c, x, y - 150, 315 * k, 58 * k); c.stroke(); }
    c.beginPath(); c.moveTo(x - 160, y - 152); c.bezierCurveTo(x - 165, y - 345, x + 165, y - 345, x + 160, y - 152);
    c.quadraticCurveTo(x, y - 128, x - 160, y - 152); c.closePath(); c.fillStyle = '#E8C26A'; c.fill(); c.strokeStyle = PRETO; c.lineWidth = 12; c.stroke();
    c.save(); c.clip(); c.fillStyle = f.fita || '#C0392B'; c.fillRect(x - 200, y - 205, 400, 42); c.restore();
    c.beginPath(); c.moveTo(x - 160, y - 152); c.bezierCurveTo(x - 165, y - 345, x + 165, y - 345, x + 160, y - 152); c.strokeStyle = PRETO; c.lineWidth = 12; c.stroke(); },
  bone: (c, f) => { const [x, y] = CAB;
    c.beginPath(); c.arc(x, y + 8, R + 8, Math.PI * 1.07, Math.PI * 1.93); c.quadraticCurveTo(x, y - 95, x - (R + 8) * Math.cos(Math.PI * 0.07), y + 8 - (R + 8) * Math.sin(Math.PI * 0.07));
    c.closePath(); c.fillStyle = f.boneCor || '#D9483B'; c.fill(); c.save(); c.clip(); c.strokeStyle = 'rgba(0,0,0,.22)'; c.lineWidth = 6;
    for (const k of [-90, 0, 90]) { c.beginPath(); c.moveTo(x + k * 0.4, y - 238); c.quadraticCurveTo(x + k * 1.1, y - 170, x + k * 1.5, y - 105); c.stroke(); }
    if (f.boneFrente) { c.fillStyle = f.boneFrente; elipse(c, x - 20, y - 150, 95, 55); c.fill(); } c.restore(); c.strokeStyle = PRETO; c.lineWidth = 12; c.stroke();
    c.beginPath(); c.moveTo(x + 110, y - 118); c.quadraticCurveTo(x + 300, y - 150, x + 345, y - 92); c.quadraticCurveTo(x + 230, y - 78, x + 120, y - 92); c.closePath();
    c.fillStyle = f.boneCor || '#D9483B'; c.fill(); c.stroke(); c.fillStyle = PRETO; elipse(c, x, y - 232, 16, 12); c.fill(); },
};
Object.assign(CHAPEUS, {
  capacete: (c, f) => { const [x, y] = CAB; c.beginPath(); c.arc(x, y - 20, R + 14, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); c.fillStyle = f.capaceteCor || '#F5C518'; c.fill(); c.strokeStyle = PRETO; c.lineWidth = 12; c.stroke();
    c.beginPath(); c.moveTo(x - R - 50, y - 25); c.lineTo(x + R + 50, y - 25); c.lineWidth = 26; c.strokeStyle = PRETO; c.stroke(); c.lineWidth = 14; c.strokeStyle = f.capaceteCor || '#F5C518'; c.stroke();
    linha(c, [[x, y - 255], [x, y - 40]], 10, 'rgba(0,0,0,.25)'); },
  faixa: (c, f) => { const [x, y] = CAB; c.save(); c.beginPath(); c.arc(x, y, R - 2, 0, Math.PI * 2); c.clip(); c.fillStyle = f.faixaCor || '#E63946'; c.fillRect(x - R, y - 175, R * 2, 52); c.restore();
    c.beginPath(); c.arc(x, y, R, Math.PI * 1.13, Math.PI * 1.87); c.strokeStyle = PRETO; c.lineWidth = 13; c.stroke(); },
});
export const CABELOS = {
  lados: (c, f) => { c.fillStyle = f.cabelo || '#9AA0A6'; elipse(c, CAB[0] - 222, CAB[1] - 70, 60, 105, 0.15); c.fill(); elipse(c, CAB[0] + 222, CAB[1] - 70, 60, 105, -0.15); c.fill(); },
  topo: (c, f) => { c.fillStyle = f.cabelo || '#5A3A22'; c.beginPath(); c.moveTo(CAB[0] - R - 10, CAB[1] - 10); c.bezierCurveTo(CAB[0] - R, CAB[1] - R - 40, CAB[0] + R, CAB[1] - R - 40, CAB[0] + R + 10, CAB[1] - 10);
    c.quadraticCurveTo(CAB[0] + 120, CAB[1] - 150, CAB[0] - 40, CAB[1] - 120); c.quadraticCurveTo(CAB[0] - 160, CAB[1] - 140, CAB[0] - R - 10, CAB[1] - 10); c.fill(); },
  franja: (c, f) => { c.fillStyle = f.cabelo || '#2B1D14'; elipse(c, CAB[0] - 222, CAB[1] - 95, 48, 85, 0.2); c.fill(); elipse(c, CAB[0] + 228, CAB[1] - 95, 40, 70, -0.2); c.fill();
    c.beginPath(); c.moveTo(CAB[0] - 215, CAB[1] - 125); c.quadraticCurveTo(CAB[0] - 90, CAB[1] - 150, CAB[0] - 10, CAB[1] - 118); c.lineTo(CAB[0] - 20, CAB[1] - 230); c.lineTo(CAB[0] - 230, CAB[1] - 200); c.fill(); },
};
// cabelo atrás da cabeça (desenhado antes dela): longo e coque
export const CABELOS_TRAS = {
  longo: (c, f) => { c.fillStyle = f.cabelo || '#5A3A22'; c.strokeStyle = PRETO; c.lineWidth = 11; c.beginPath(); c.moveTo(CAB[0] - 250, CAB[1] - 40);
    c.bezierCurveTo(CAB[0] - 290, CAB[1] - 330, CAB[0] + 290, CAB[1] - 330, CAB[0] + 250, CAB[1] - 40); c.lineTo(CAB[0] + 275, CAB[1] + 330);
    c.quadraticCurveTo(CAB[0] + 150, CAB[1] + 370, CAB[0] + 120, CAB[1] + 300); c.lineTo(CAB[0] - 120, CAB[1] + 300); c.quadraticCurveTo(CAB[0] - 150, CAB[1] + 370, CAB[0] - 275, CAB[1] + 330); c.closePath(); c.fill(); c.stroke(); },
  coque: (c, f) => { c.fillStyle = f.cabelo || '#3B2518'; c.strokeStyle = PRETO; c.lineWidth = 11; elipse(c, CAB[0], CAB[1] - 262, 92, 80); c.fill(); c.stroke(); },
};
export const BIGODES = {
  grosso: (c, ox) => { c.fillStyle = PRETO; elipse(c, CAB[0] + ox - 42, CAB[1] + 62, 58, 24, -0.22); c.fill(); elipse(c, CAB[0] + ox + 42, CAB[1] + 62, 58, 24, 0.22); c.fill(); },
};
// ---------- rosto ----------
function olho(c, tipo, x, y, ol) {
  c.fillStyle = PRETO; c.strokeStyle = PRETO; c.lineCap = 'round';
  if (tipo === 'ponto') { elipse(c, x + ol[0], y + ol[1], 19, 20); c.fill(); }
  else if (tipo === 'circulo') { c.fillStyle = '#fff'; elipse(c, x, y, 37, 40); c.fill(); c.lineWidth = 9; c.stroke(); c.fillStyle = PRETO; elipse(c, x + ol[0] * 0.7, y + ol[1] * 0.7, 13, 14); c.fill(); }
  else if (tipo === 'feliz') { c.beginPath(); c.arc(x, y + 14, 27, Math.PI * 1.12, Math.PI * 1.88); c.lineWidth = 13; c.stroke(); }
  else if (tipo === 'meio') { c.beginPath(); c.arc(x + ol[0], y + 2 + ol[1], 20, 0, Math.PI); c.fill(); linha(c, [[x - 30 + ol[0], y + 2], [x + 30 + ol[0], y + 2]], 11); }
  else if (tipo === 'fechado') { c.beginPath(); c.arc(x, y - 8, 26, Math.PI * 0.15, Math.PI * 0.85); c.lineWidth = 12; c.stroke(); }
  else if (tipo === 'vermelho') { c.save(); c.shadowColor = '#FF2A1A'; c.shadowBlur = 30; c.fillStyle = '#FF3B22'; elipse(c, x, y, 24, 26); c.fill(); c.restore(); c.lineWidth = 6; c.stroke(); }
}
function boca(c, tipo, x, y) {
  c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = PRETO; c.fillStyle = PRETO;
  const dentro = (path, dentes = 0, lingua = true, ly = 0) => { path(); c.fill(); c.save(); path(); c.clip();
    if (dentes) { c.fillStyle = '#fff'; c.fillRect(x - 120, y - 60, 240, 60 + dentes); }
    if (lingua) { c.fillStyle = '#E2707A'; elipse(c, x, y + ly, 52, 32); c.fill(); } c.restore(); path(); c.lineWidth = 9; c.stroke(); };
  switch (tipo) {
    case 'reta': linha(c, [[x - 45, y], [x + 45, y]], 13); break;
    case 'sorriso_leve': c.beginPath(); c.moveTo(x - 55, y - 6); c.quadraticCurveTo(x, y + 30, x + 55, y - 6); c.lineWidth = 13; c.stroke(); break;
    case 'sorriso': c.beginPath(); c.moveTo(x - 72, y - 16); c.quadraticCurveTo(x, y + 60, x + 72, y - 16); c.lineWidth = 13; c.stroke(); break;
    case 'triste': c.beginPath(); c.moveTo(x - 50, y + 22); c.quadraticCurveTo(x, y - 20, x + 50, y + 22); c.lineWidth = 13; c.stroke(); break;
    case 'deboche': c.beginPath(); c.moveTo(x - 55, y + 6); c.quadraticCurveTo(x + 12, y + 32, x + 62, y - 22); c.lineWidth = 13; c.stroke(); break;
    case 'sorrisao': dentro(() => { c.beginPath(); c.moveTo(x - 82, y - 20); c.quadraticCurveTo(x, y + 105, x + 82, y - 20); c.quadraticCurveTo(x, y + 2, x - 82, y - 20); c.closePath(); }, -28, true, 42); break;
    case 'D': dentro(() => { c.beginPath(); c.moveTo(x - 88, y - 26); c.lineTo(x + 88, y - 26); c.bezierCurveTo(x + 88, y + 80, x + 46, y + 128, x, y + 128); c.bezierCurveTo(x - 46, y + 128, x - 88, y + 80, x - 88, y - 26); c.closePath(); }, -28, true, 104); break;
    case 'fala_D': dentro(() => { c.beginPath(); c.moveTo(x - 62, y - 14); c.lineTo(x + 62, y - 14); c.bezierCurveTo(x + 62, y + 50, x + 32, y + 78, x, y + 78); c.bezierCurveTo(x - 32, y + 78, x - 62, y + 50, x - 62, y - 14); c.closePath(); }, -30, true, 64); break;
    case 'o': dentro(() => { elipse(c, x, y + 16, 27, 33); }, 0, true, 40); break;
    case 'fala_e': dentro(() => { elipse(c, x, y + 8, 55, 20); }, 0, false); break;
    case 'queixo': dentro(() => { elipse(c, x, y + 48, 40, 80); }, 0, true, 105); break;
    case 'dentes': c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x - 80, y - 26, 160, 58, 18); c.fill(); c.lineWidth = 10; c.stroke();
      linha(c, [[x - 78, y + 3], [x + 78, y + 3]], 6); for (const k of [-40, 0, 40]) linha(c, [[x + k, y - 24], [x + k, y + 30]], 6); break;
  }
}
const FALA = ['fala_D', 'o', 'fala_e', 'dentes', 'fala_D', 'o'];
// ---------- o desenho inteiro ----------
export function desenha(c, f, e) {
  const P = POSES[e.pose] || POSES.parado, X = { ...(EXPR[e.expr] || EXPR.calmo) }, ol = e.olhar || [0, 0];
  const extras = [...(X.extras || []), ...(e.extras || [])];
  c.lineCap = 'round'; c.lineJoin = 'round';
  const hipE = [CX - 48, QUADRIL], hipD = [CX + 48, QUADRIL];
  membro(c, hipE, [hipE[0] + P.pE[0], hipE[1] + P.pE[1]], 8, 15); membro(c, hipD, [hipD[0] + P.pD[0], hipD[1] + P.pD[1]], 8, 15);
  c.save(); c.translate(CX, QUADRIL); c.rotate(((P.incl || 0) + (e.incl || 0)) * Math.PI / 180); c.translate(-CX, -QUADRIL);
  // corpo (a roupa)
  corpoPath(c, 700, 1175, 250, 310); c.save(); c.clip(); (ROUPAS[f.roupa] || ROUPAS.lisa)(c, f); c.restore();
  corpoPath(c, 700, 1175, 250, 310); c.lineWidth = 12; c.strokeStyle = PRETO; c.stroke();
  // braços e mãos
  const omE = [CX - 118, OMBRO], omD = [CX + 118, OMBRO];
  for (const [om, b] of [[omE, P.bE], [omD, P.bD]]) { const m = [om[0] + b[0], om[1] + b[1]]; membro(c, om, m, b[2], 15); c.fillStyle = PRETO; elipse(c, m[0], m[1], 25, 25); c.fill(); }
  if (e.prop && PROPS[e.prop]) { const b = P.bD; PROPS[e.prop](c, omD[0] + b[0], omD[1] + b[1]); }
  // cabeça
  c.save(); c.translate(...CAB); c.rotate(((P.cab || 0) + (e.cab || 0)) * Math.PI / 180); c.translate(-CAB[0], -CAB[1]);
  if (f.cabelo_tras) CABELOS_TRAS[f.cabelo_tras](c, f);
  const g = c.createLinearGradient(0, CAB[1] - R, 0, CAB[1] + R); g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.62, '#FFFFFF'); g.addColorStop(1, '#DCE2EC');
  c.beginPath(); c.arc(CAB[0], CAB[1], R, 0, Math.PI * 2); c.fillStyle = g; c.fill();
  c.save(); c.beginPath(); c.arc(CAB[0], CAB[1], R, 0, Math.PI * 2); c.clip();
  if (f.cabelo_tipo) CABELOS[f.cabelo_tipo](c, f);
  if (extras.includes('vermelho') || extras.includes('roxo')) { const gg = c.createLinearGradient(0, CAB[1] + R, 0, CAB[1] - R * 0.3);
    const cor = extras.includes('roxo') ? '120,40,170' : '225,40,40'; gg.addColorStop(0, `rgba(${cor},.85)`); gg.addColorStop(1, `rgba(${cor},0)`); c.fillStyle = gg; c.fillRect(0, 0, 1024, 1536); }
  if (extras.includes('rubor')) { c.fillStyle = 'rgba(240,120,130,.45)'; elipse(c, CAB[0] - 125, CAB[1] + 55, 42, 24); c.fill(); elipse(c, CAB[0] + 125, CAB[1] + 55, 42, 24); c.fill(); }
  c.restore();
  c.beginPath(); c.arc(CAB[0], CAB[1], R, 0, Math.PI * 2); c.lineWidth = 13; c.strokeStyle = PRETO; c.stroke();
  const fx = CAB[0] + ol[0] * 0.6, fy = CAB[1] + ol[1] * 0.4;
  for (const [s, i] of [[-1, 0], [1, 1]]) {   // sobrancelha: ângulo > 0 = ponta de dentro sobe
    const ex = fx + s * 72, ey = fy - 82 + X.sobrY[i], a = -X.sobr[i] * Math.PI / 180, dx = Math.cos(a) * 44, dy = Math.sin(a) * 44;
    linha(c, [[ex - s * dx, ey + dy], [ex + s * dx, ey - dy]], 18);
    olho(c, e.olhos || X.olhos, fx + s * 72, fy - 4, ol);
    if (f.cilios && (e.olhos || X.olhos) !== 'feliz') for (const k of [0, 1]) linha(c, [[fx + s * (72 + 14 + k * 12), fy - 18 - k * 4], [fx + s * (72 + 30 + k * 14), fy - 34 - k * 6]], 7);
    if (f.oculos) { c.beginPath(); c.arc(fx + s * 72, fy - 4, 52, 0, Math.PI * 2); c.lineWidth = 9; c.strokeStyle = f.oculos === true ? PRETO : f.oculos; c.stroke(); }
  }
  if (f.oculos) linha(c, [[fx - 22, fy - 8], [fx + 22, fy - 8]], 9, f.oculos === true ? PRETO : f.oculos);
  const bigode = f.bigode && BIGODES[f.bigode];
  boca(c, e.boca || X.boca, fx, fy + (bigode ? 112 : 96));
  if (bigode) bigode(c, fx - CAB[0]);
  if (extras.includes('suor')) { c.fillStyle = '#8FD3F7'; c.strokeStyle = PRETO; c.lineWidth = 6; const x = CAB[0] + 175, y = CAB[1] - 120;
    c.beginPath(); c.moveTo(x, y - 40); c.quadraticCurveTo(x + 30, y + 5, x, y + 18); c.quadraticCurveTo(x - 30, y + 5, x, y - 40); c.fill(); c.stroke(); }
  if (f.chapeu) CHAPEUS[f.chapeu](c, f);
  c.restore(); c.restore();
}
export const PROPS = {
  saco: (c, x, y) => { c.strokeStyle = PRETO; c.lineWidth = 7; c.fillStyle = '#D9C38F'; c.beginPath(); c.moveTo(x - 60, y + 40); c.quadraticCurveTo(x - 70, y - 70, x - 30, y - 105); c.lineTo(x + 30, y - 105);
    c.quadraticCurveTo(x + 70, y - 70, x + 60, y + 40); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x - 30, y - 105); c.lineTo(x - 18, y - 130); c.lineTo(x + 18, y - 130); c.lineTo(x + 30, y - 105); c.fill(); c.stroke();
    c.fillStyle = '#B3261E'; c.font = '800 30px Montserrat'; c.textAlign = 'center'; c.fillText('ARROZ', x, y - 20); },
  veneno: (c, x, y) => { c.strokeStyle = PRETO; c.lineWidth = 7; c.fillStyle = '#5FB332'; c.beginPath(); c.roundRect(x - 34, y - 95, 68, 110, 14); c.fill(); c.stroke();
    c.fillStyle = '#2B2B2B'; c.fillRect(x - 14, y - 125, 28, 32); c.strokeRect(x - 14, y - 125, 28, 32); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y - 48, 20, 0, 7); c.fill();
    c.fillStyle = PRETO; c.beginPath(); c.arc(x - 7, y - 50, 5, 0, 7); c.arc(x + 7, y - 50, 5, 0, 7); c.fill(); c.fillRect(x - 8, y - 36, 16, 6); },
  muda: (c, x, y) => { linha(c, [[x, y], [x + 6, y - 120]], 10, '#3F8A2E'); c.strokeStyle = PRETO; c.lineWidth = 5;
    for (const [dx, rot] of [[-34, -0.6], [40, 0.6]]) { c.fillStyle = '#5DB34A'; elipse(c, x + 6 + dx, y - 85, 38, 17, rot); c.fill(); c.stroke(); }
    c.fillStyle = '#F6C21C'; elipse(c, x + 6, y - 128, 18, 18); c.fill(); c.stroke();
    c.fillStyle = '#6B4A2B'; elipse(c, x, y + 10, 40, 22); c.fill(); c.stroke(); },
};
// ---------- o boneco no mundo ----------
export class Boneco {
  constructor(M, ficha, pos = [0, 0, 0]) {
    this.M = M; this.f = ficha; this.c = new Chapado(M, { pxm: ficha.pxm || 700 }); this.c.mesh.position.set(...pos);
    this.base = [...pos]; this.tl = [{ t: -1, pose: 'parado', expr: 'calmo' }]; this.falas = []; M.bonecos[ficha.nome] = this;
  }
  em(t, m) { this.tl.push({ t, ...m }); this.tl.sort((a, b) => a.t - b.t); return this; }
  fala(ini, fim, palavras = []) { this.falas.push({ ini, fim, palavras }); return this; }
  atualiza(t) {
    const e = { pose: 'parado', expr: 'calmo', olhar: [0, 0], extras: [], escala: 1, visivel: true };
    for (const k of this.tl) if (k.t <= t) Object.assign(e, k);
    if (e.pos) this.base = e.pos; const q = Math.floor(t * 30 + 1e-6);
    // boca falando: muda a cada 3–4 quadros dentro de cada palavra; fecha nas pausas
    const fl = this.falas.find(x => t >= x.ini && t <= x.fim);
    if (fl) { const pal = fl.palavras.filter(p => p.inicio <= t).pop(); const prox = fl.palavras.find(p => p.inicio > t);
      const fimPal = prox ? prox.inicio - 0.06 : fl.fim; const k = Math.floor(q / (3 + (ruido(Math.floor(q / 3.5)) > 0.5 ? 1 : 0)));
      e.boca = pal && t < fimPal ? FALA[Math.floor(ruido(k + this.f.nome.length) * FALA.length)] : 'reta'; }
    let dy = 0; if (e.acao === 'riso') dy = Math.abs(Math.sin(Math.PI * q / 5)) * 0.045;   // ciclo de 5 quadros (medido 4–6)
    if (e.acao === 'pulinho') dy = Math.abs(Math.sin(Math.PI * q / 8)) * 0.09;
    if (e.acao === 'nega') e.cab = (Math.floor(q / 4) % 2 ? 9 : -9);
    if (e.acao === 'treme') { e.cab = (q % 2 ? 4 : -4); dy = (q % 2) * 0.01; }
    const m = this.c.mesh; m.position.set(this.base[0], this.base[1] + dy, this.base[2]); m.scale.setScalar(e.escala); m.visible = e.visivel;
    const chave = JSON.stringify([e.pose, e.expr, e.olhar, e.extras, e.boca, e.olhos, e.prop, e.cab, e.incl]);
    this.c.redesenha(chave, c => desenha(c, this.f, e));
  }
}
