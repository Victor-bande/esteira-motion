// exemplos/marrecos/cena.js · v1 · 06/12/2026 · vídeo exemplo completo (~60 s): "Os 200 marrecos do Seu Tonho" (arroz com marreco).
// 8 blocos: gancho estranho com número → "Sabe por quê?" → cético → escalada → virada (céu escurece) → clímax → explicação → soco final.
export default async function (M) {
  const { mundo, fazenda: F, arroz: A, curva } = M;
  const h = (i, k) => { const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return s - Math.floor(s); };
  const ease = (u, n = 'easy_ease') => curva(n)(Math.min(1, Math.max(0, u)));
  // ---------- tempos (todos presos na fala) ----------
  const T = { solta: M.p('soltou') + 0.06, coco1: M.reacao('coco'), cidade: M.p('cidade'), placa: M.reacao('placa'), ceu: M.reacao('ceu'),
    al: M.reacao('levantaram'), ch: M.p('em', 3) + 0.06, sob: M.reacao('sobrou'), mato: M.reacao('mato', 2), bug: M.reacao('bichos'), coco2: M.reacao('coco', 2),
    adubo: M.reacao('adubo'), patas: M.p('patas'), fim: 52.82, ouro: 52.95, compra: M.reacao('comprou') };
  // ---------- mundo: arrozal alagado do Tonho (oeste), cerca, arrozal do Juca (leste), estrada com o povo (sul) ----------
  await mundo.ceu(M, 'kloofendal_48d_partly_cloudy_puresky', { solAz: 35, luzAmb: 0.6, sol: 2.8 });
  mundo.chao(M, 'grass_path_2', { cor: '#93ad5e', cor2: '#6f8f3c', relevo: { plano: 60, alt: 30 } });
  mundo.grama(M, { area: [-50, -45, 50, 45], dens: 42, larg: 0.028, alt: [0.18, 0.44], cores: ['#2d5418', '#4a7a24', '#7c9c34'],
    excluir: [[-14.4, -27, 13.4, 9.3], [14.7, -27, 37, 8.8], [-60, 9.9, 60, 13.1]], densFn: (x, z) => Math.max(0.12, 1 - Math.hypot(x - 5, z + 5) / 45) });
  mundo.arvoresLonge(M, { n: 120 });
  A.retalho(M, 'brown_mud_02', [-70, 10, 70, 13], { cor: '#c4ab86', tam: 2.5 });
  // Tonho: 2 quadros alagados (oeste e leste da taipa do meio), divididos ao meio
  A.agua(M, [-13.5, -26, -1.2, 7.8]); A.agua(M, [1.2, -26, 12.5, 7.8]);
  const TAIPAS = [[-1.2, -26.8, 1.2, 9.2], [-14.3, 7.8, 13.3, 9.2], [-14.3, -26.8, 13.3, -26], [-14.3, -26, -13.5, 7.8], [12.5, -26, 13.3, 7.8], [-13.5, -9.3, -1.2, -8.5], [1.2, -9.3, 12.5, -8.5],
    [14.8, -26.8, 15.6, 8.6], [14.8, 7.8, 36.8, 8.6], [14.8, -26.8, 36.8, -26], [36, -26, 36.8, 7.8]];
  TAIPAS.forEach((r, i) => A.taipa(M, r, { semente: 30 + i }));
  const heroi = [2.6, 2.1], foraHeroi = (x, z) => Math.hypot(x - heroi[0], z - heroi[1]) < 2.0, tHeroi = t => t >= 47.5 && t < 52.82;
  const cresceT = t => (t < T.ouro ? 0.32 : 0.95), ouroT = t => (t < T.ouro ? 0 : 1);
  for (const a of [[-13.25, -25.75, -1.45, -9.55], [-13.25, -8.25, -1.45, 7.55], [1.45, -25.75, 12.25, -9.55], [1.45, -8.25, 12.25, 7.55]])
    A.arrozal(M, { area: a, passo: [0.45, 0.36], cresce: cresceT, dourado: ouroT, fora: foraHeroi, semente: a[0] * 7 + a[1] });
  // o miolo da cena macro: some só durante a explicação (a lente entra no arrozal sem folha na cara)
  const miolo = A.arrozal(M, { area: [1.45, -8.25, 12.25, 7.55], passo: [0.45, 0.36], cresce: cresceT, dourado: ouroT, fora: (x, z) => !foraHeroi(x, z), semente: 5 });
  M.animados.push(t => { miolo.mesh.visible = !tHeroi(t); });
  // touceira que cresce com o adubo (explicação)
  A.arrozal(M, { pontos: [[3.45, 1.98], [3.64, 1.8], [3.4, 2.22]], cresce: t => (t >= T.ouro ? 0.95 : t < T.adubo ? 0.3 : M.anima(t, T.adubo, 0.45, 0.3, 0.62, 'passa_e_volta')), dourado: ouroT });
  // Juca: arrozal com veneno, que a nuvem come do centro para fora
  A.agua(M, [15.6, -26, 36, 7.8], { cor: '#5d5f40' });
  A.arrozal(M, { area: [15.85, -25.75, 35.75, 7.55], passo: [0.36, 0.32], cresce: 0.34, centro: [26, -9], comido: t => M.anima(t, M.p('desceu') + 0.4, 1.9, 0, 1.03, 'easy_ease'), semente: 99 });
  F.cerca(M, [13.9, -27], [13.9, 9.9]);
  // fundo
  for (const [x, z, s] of [[-20, 15, 1.1], [19, 17, 1.25], [-25, -9, 1.0], [43, -12, 1.2], [-9, -35, 1.15], [25, -33, 1.0], [-30, 22, 1.2]]) await mundo.poe(M, 'island_tree_02', [x, 0, z], { escala: s, giro: x * 7, sombra: false });
  await mundo.espalha(M, 'shrub_02', { area: [-40, 14.5, 40, 26], n: 10, escala: [1.2, 1.8], semente: 11 });
  await mundo.espalha(M, 'shrub_04', { area: [-35, -34, 40, -28], n: 8, escala: [1.2, 1.7], semente: 12 });
  await mundo.espalha(M, 'boulder_01', { area: [-30, 14, 30, 24], n: 4, escala: [0.5, 0.9], semente: 13 });
  await mundo.espalha(M, 'flower_gazania', { area: [-20, 13.3, 20, 14.6], n: 26, escala: [1.2, 1.8], semente: 15, sombra: false });
  await mundo.espalha(M, 'dandelion_01', { area: [-24, 13.5, 24, 22], n: 30, escala: [1, 1.5], semente: 16, sombra: false });
  // caixotes dos marrecos (Tonho na taipa · Juca no fim)
  const CX = [[0.5, 0.28, 2.7], [-0.35, 0.28, 2.35], [0.45, 0.28, 1.85]], CJ = [[15.2, 0.28, 4.95], [15.2, 0.28, 5.75]];
  for (const [k, c] of CX.entries()) await mundo.poe(M, 'wooden_crate_01', c, { giro: [12, -20, 35][k] });
  for (const c of CJ) await mundo.poe(M, 'wooden_crate_01', c, { giro: 90 });
  const mato = await mundo.poe(M, 'grass_medium_02', [2.66, 0.06, 1.08], { escala: 0.5, sombra: false });
  M.animados.push(t => mato.scale.setScalar(Math.max(0.0001, 0.5 * (1 - ease((t - T.mato - 0.2) / 0.25, 'ease_out')))));
  // placas
  await A.placa(M, [13.82, 0, 9.55], 'PATOLÂNDIA', { giro: -90, larg: 1.9, alt: 0.6, altura: 0.75, nasce: T.placa, tinta: '#2B7A3B' });
  await A.placa(M, [0.62, 0.28, 3.6], ['ARROZ COM', 'MARRECO'], { giro: -6, larg: 1.35, alt: 0.8, altura: 0.95, nasce: M.reacao('arroz', 3), tinta: ['#2B4A8C', '#B3261E'] });
  await A.placa(M, [2.95, 1.22, 10.66], 'ESGOTADO!', { larg: 1.25, alt: 0.4, altura: 0, postes: false, nasce: M.reacao('caro'), fundo: '#C62828', tinta: '#ffffff', contorno: '#5a0f0b' });
  for (const [k, p] of [[2.35, 0, 10.3], [2.95, 0, 10.2], [3.55, 0, 10.35], [2.65, 0.52, 10.28], [3.25, 0.52, 10.3], [2.95, 1.0, 10.25]].entries()) await A.saco(M, p, { giro: (k * 37) % 30 - 15, nasce: 52.85 + k * 0.03 });
  // ---------- os 200 marrecos do Tonho ----------
  const R = mundo.rng(77), NP = 200, CASA = [], SAI = [], DUR = [];
  for (let i = 0; i < NP; i++) { let x, z; do { x = R() < 0.5 ? 1.75 + R() * 10.3 : -1.75 - R() * 11.3; z = 7.3 - 32.8 * Math.pow(R(), 1.5); } while (Math.abs(z + 8.9) < 0.8 || Math.hypot(x - heroi[0], z - heroi[1]) < 2.6);
    CASA.push([x, z]); SAI.push(T.solta + i * 0.009); const c = CX[i % 3]; DUR.push(Math.min(4.5, 0.55 + Math.hypot(x - c[0], z - c[2]) / 5.5)); }
  const vag = (i, t) => [Math.sin(t * 0.3 * (0.7 + h(i, 1) * 0.6) + h(i, 3) * 6.28) * 0.9, Math.cos(t * 0.26 * (0.7 + h(i, 2) * 0.6) + h(i, 4) * 6.28) * 0.9];
  const piso = (x, z) => (Math.abs(x) < 1.2 || (x > 14.8 && x < 15.6) ? 0.28 : 0.06);
  const nadando = (i, t) => { const k = Math.floor(t / 1.6 + h(i, 8) * 5); if (h(i, k + 100) < 0.2 && ((t / 1.6 + h(i, 8) * 5) % 1) < 0.6) return 'mergulha'; return Math.floor(t * 2.5 + h(i, 9) * 2) % 2 ? 'nada1' : 'nada2'; };
  const corrida = (i, t, ts, dur, de, para) => { const u = (t - ts) / dur, e = 1 - Math.pow(1 - Math.min(1, u), 2.2), x = de[0] + (para[0] - de[0]) * e, z = de[2] + (para[1] - de[2]) * e, hop = Math.min(1, (t - ts) / 0.34);
    return { pos: [x, piso(x, z) + (hop < 1 ? Math.sin(Math.PI * hop) * 0.55 + (1 - hop) * 0.34 : 0), z], quadro: Math.floor(t * 7.5 + i) % 2 ? 'corre1' : 'corre2' }; };
  const zFila = t => -4 + 0.65 * (Math.min(t, 23.13) - 21.0);
  const ALVO = [-4, -6.5];
  function pato(i, t) {
    if (t < SAI[i]) return null;
    if (i < 18 && t >= 20.9 && t < 24.99) {   // a fila na taipa
      const pos = [i % 2 ? 0.14 : -0.14, 0.28, zFila(t) - i * 0.62]; let q = Math.floor(t * 7.5 + i * 0.5) % 2 ? 'anda1' : 'anda2';
      if (t >= 23.13) q = Math.floor(t * 5 + i) % 3 ? 'bica' : 'anda1'; if (t >= T.coco1 && t < 24.8 && i % 2 && i < 6) q = 'feliz';
      return { pos, quadro: q, rumo: [0, 1] }; }
    const tw = t >= T.al && t < 45.43 ? T.al : t, [wx, wz] = vag(i, tw), casa = [CASA[i][0] + wx, CASA[i][1] + wz];
    if (t < SAI[i] + DUR[i]) return corrida(i, t, SAI[i], DUR[i], [CX[i % 3][0], 0.62, CX[i % 3][2]], casa);
    if (t >= T.al && t < T.ch) return { pos: [casa[0], 0.06, casa[1]], quadro: 'alerta', rumo: [1, -0.2] };
    if (t >= T.ch && t < 45.43) { const alvo = [ALVO[0] + (h(i, 5) - 0.5) * 18, ALVO[1] + (h(i, 6) - 0.5) * 18], e = ease((t - T.ch) / 1.3) * 0.5;
      const x = casa[0] + (alvo[0] - casa[0]) * e, z = casa[1] + (alvo[1] - casa[1]) * e;
      if (t < T.sob + 0.2) return { pos: [x, piso(x, z) + Math.abs(Math.sin(Math.PI * (t * 3.2 + h(i, 7)))) * 0.3, z], quadro: Math.floor(t * 7.5 + i) % 2 ? 'corre1' : 'corre2' };
      return { pos: [x, piso(x, z), z], quadro: 'feliz' }; }
    return { pos: [casa[0], 0.06, casa[1]], quadro: nadando(i, t) };
  }
  new M.Bando(M, { n: NP, estado: pato, semente: 5, perto: 1.3 });
  // os 2 heróis da explicação (macro na água)
  new M.Bando(M, { n: 2, semente: 9, estado: (i, t) => {
    if (t < 47.5 || t >= T.fim) return null;
    if (t >= 50.58) { const x = [2.4, 2.0][i] + (t - 50.58) * 0.28, z = [1.6, 2.35][i]; return { pos: [x, 0.06, z], quadro: Math.floor(t * 5 + i) % 2 ? 'nada1' : 'nada2', rumo: [1, 0] }; }
    if (i === 0) { let q = Math.floor(t * 2.5) % 2 ? 'nada1' : 'nada2';
      if (t >= T.mato && t < T.mato + 0.5) q = Math.floor((t - T.mato) * 7.5) % 2 ? 'nada1' : 'bica';
      if (t >= T.bug - 0.05 && t < T.bug + 0.2) q = 'corre1'; if (t >= T.bug + 0.2 && t < T.bug + 0.8) q = 'feliz';
      return { pos: [2.3, 0.06, 1.2], quadro: q, olha: [2.7, 0.2, 1.05] }; }
    return { pos: [2.95, 0.06, 1.85], quadro: t >= T.coco2 - 0.1 && t < 50.5 ? 'feliz' : Math.floor(t * 2.5 + 1) % 2 ? 'nada1' : 'nada2', olha: [2.4, 0.2, 1.85] }; } });
  // os 200 do Juca (no fim)
  const RJ = mundo.rng(88), CJS = [];
  for (let i = 0; i < 60; i++) CJS.push([16.3 + RJ() * 13.7, 7.3 - RJ() * 17.3]);
  new M.Bando(M, { n: 60, semente: 13, estado: (i, t) => { const ts = T.compra + 0.05 + i * 0.018; if (t < ts) return null; const c = CJ[i % 2], [wx, wz] = vag(i + 300, t), casa = [CJS[i][0] + wx, CJS[i][1] + wz];
    const dur = Math.min(3.5, 0.55 + Math.hypot(casa[0] - c[0], casa[1] - c[2]) / 5.5); if (t < ts + dur) return corrida(i, t, ts, dur, [c[0], 0.62, c[2]], casa);
    return { pos: [casa[0], 0.06, casa[1]], quadro: nadando(i + 300, t) }; } });
  // ---------- a nuvem de insetos ----------
  const KE = [[31.4, [80, 28, -24], [24, 8, 18]], [33.53, [52, 18, -14], [22, 7, 16]], [35.54, [30, 7, -8], [14, 4, 12]], [36.3, [26, 2.5, -9], [12, 2.2, 13]], [38.5, [26, 2.4, -9], [12, 2.2, 13]],
    [39.3, [22, 4.5, -8], [11, 3, 11]], [40.4, [6, 5, -8], [12, 3.5, 12]], [41.2, [-3, 4.5, -8], [12, 3.5, 13]], [42.99, [-4, 4.2, -7], [12, 3.5, 13]], [43.6, [-4, 1.2, -6.5], [13, 1.2, 14]]];
  new M.Enxame(M, { n: 16000, tam: 0.12, estado: t => { if (t < KE[0][0] || t > 44.7) return null; let k = 0; while (k < KE.length - 1 && t >= KE[k + 1][0]) k++;
    const a = KE[k], b = KE[Math.min(k + 1, KE.length - 1)], u = b === a ? 0 : ease((t - a[0]) / (b[0] - a[0])), L = (p, q) => p.map((v, j) => v + (q[j] - v) * u);
    return { centro: L(a[1], b[1]), raio: L(a[2], b[2]), vivos: t < 43.3 ? 1 : Math.max(0, 1 - (t - 43.3) / 1.15), jit: 0.35 }; } });
  // ---------- bonecos ----------
  const tonho = new M.Boneco(M, M.ELENCO.tonho, [-0.45, 0.28, 4.2]);
  const juca = new M.Boneco(M, M.ELENCO.juca, [13.78, 0.45, 1.5]);
  tonho.em(0, { pos: [-0.45, 0.28, 4.2], pose: 'parado', expr: 'confiante', olhar: [10, 0] })
    .em(M.reacao('soltou'), { pose: 'comemora', expr: 'feliz', acao: 'pulinho' }).em(1.4, { acao: null })
    .em(3.88, { pose: 'cintura', expr: 'confiante', olhar: [0, 0] })
    .em(8.33, { pose: 'bracos_cruzados', expr: 'serio', olhar: [-12, 0] }).em(M.reacao('fazenda'), { expr: 'preocupado' })
    .em(18.98, { pose: 'cintura', expr: 'confiante', olhar: [0, 0] }).em(M.p('nem'), { acao: 'nega' }).em(20.9, { acao: null })
    .em(24.95, { pos: [-2.5, 0.28, 8.5], pose: 'comemora', expr: 'feliz', olhar: [0, 0] }).em(M.reacao('patos'), { acao: 'pulinho', expr: 'orgulho' }).em(28.0, { acao: null, pose: 'cintura' })
    .em(T.ceu, { pose: 'parado', expr: 'serio', olhar: [0, -40] })
    .em(37.9, { pos: [0.05, 0.28, -2.0], pose: 'cintura', expr: 'confiante', olhar: [16, -10] })
    .em(T.sob, { pose: 'comemora', expr: 'orgulho', acao: 'pulinho', olhar: [0, 0] })
    .em(45.4, { pos: [-0.45, 0.28, 4.2], pose: 'aponta', expr: 'confiante', acao: null, olhar: [10, 0] }).em(M.reacao('marreco'), { pose: 'cintura', expr: 'orgulho', olhar: [0, 0] })
    .em(T.fim, { pos: [1.55, 0, 10.6], pose: 'segura', prop: 'saco', expr: 'orgulho', olhar: [-12, 0] })
    .em(M.reacao('caro'), { pose: 'comemora', prop: null, expr: 'riso', acao: 'riso' });
  juca.em(0, { pos: [13.78, 0.45, 1.5], pose: 'encostado', expr: 'deboche', olhar: [-14, 0] })
    .em(M.reacao('juca'), { pose: 'riso', expr: 'riso', acao: 'riso' })
    .em(M.reacao('caiu'), { incl: -16, acao: 'treme', expr: 'surpreso' }).em(13.15, { incl: 0, acao: 'riso', expr: 'riso' })
    .em(14.0, { pose: 'aponta_e', expr: 'deboche', acao: null, olhar: [-16, 0] }).em(M.reacao('assado'), { pose: 'riso', expr: 'riso', acao: 'riso' })
    .em(15.85, { pos: [19.5, 0.06, 0.5], pose: 'segura', prop: 'veneno', expr: 'confiante', acao: null, olhar: [12, 4] })
    .em(24.9, { pos: [13.55, 0, 11.0], pose: 'parado', prop: null, expr: 'deboche', olhar: [-10, 0] })
    .em(T.placa, { pose: 'aponta_e', expr: 'orgulho' }).em(29.6, { expr: 'deboche' })
    .em(T.ceu, { pose: 'parado', expr: 'preocupado', olhar: [0, -40] })
    .em(33.5, { pos: [15.2, 0.28, 2.0], prop: 'veneno', pose: 'segura', expr: 'preocupado', olhar: [14, -20] })
    .em(M.reacao('desceu'), { expr: 'chocado' }).em(M.reacao('comeu'), { expr: 'chocado', acao: 'treme', prop: null, pose: 'ombros' })
    .em(37.9, { expr: 'surpreso', acao: null, pose: 'aponta_e', olhar: [-16, 0] })
    .em(56.3, { pos: [15.2, 0.28, 3.9], pose: 'parado', expr: 'preocupado', olhar: [0, 0], extras: ['suor'] })
    .em(T.compra, { pose: 'ombros', expr: 'feliz', extras: ['suor', 'rubor'] });
  // o povo da cidade (figurantes = cores apagadas, 9 clones com 2–3 peças trocadas)
  const CORES = ['#8A8F7A', '#9C7F6E', '#6F8499', '#A08F5E', '#7E6F8F', '#8C9A84', '#9A8577', '#6E8A86', '#A3906F'];
  const VAR = [{}, { chapeu: null, cabelo_tipo: 'topo', cabelo_tras: 'longo', cabelo: '#5a3a22', cilios: true }, { chapeu: 'palha', fita: '#6b6b6b', cabelo_tipo: 'lados', cabelo: '#8f8f8f' },
    { chapeu: null, cabelo_tipo: 'franja', cabelo: '#2B1D14' }, { boneCor: '#5f7a5a' }, { chapeu: null, cabelo_tipo: 'topo', cabelo_tras: 'coque', cabelo: '#3B2518', cilios: true, oculos: true },
    { chapeu: 'palha', fita: '#7a5a3a' }, { chapeu: null, cabelo_tipo: 'topo', cabelo_tras: 'longo', cabelo: '#2B1D14', cilios: true }, { bigode: 'grosso', boneCor: '#7a6a5a' }];
  const POVO = [[-6.4, 0, 11.0], [-4.9, 0, 11.7], [-3.6, 0, 10.9], [-2.0, 0, 11.6], [-0.6, 0, 11.0], [0.9, 0, 11.7], [2.4, 0, 11.0], [3.9, 0, 11.6], [5.4, 0, 11.1]];
  const FILA = [[0.55, 0, 11.15], [-0.45, 0, 11.45], [-1.45, 0, 11.2], [-2.5, 0, 11.5], [-3.5, 0, 11.25], [4.6, 0, 11.0], [5.6, 0, 11.4], [6.6, 0, 11.1], [-4.6, 0, 11.5]];
  POVO.forEach((p, k) => new M.Boneco(M, { ...M.ELENCO.figurante, nome: 'fig' + k, cor: CORES[k], ...VAR[k] }, p)
    .em(0, { visivel: false }).em(24.9, { visivel: true, pose: k % 3 === 0 ? 'aponta' : 'parado', expr: ['surpreso', 'feliz', 'riso'][k % 3], olhar: [k % 2 ? -8 : 8, -6] })
    .em(M.reacao('patos') + k * 0.03, { pose: k % 2 ? 'riso' : 'comemora', expr: 'riso', acao: k % 2 ? 'riso' : null })
    .em(M.reacao('patolandia') + k * 0.02, { pose: 'riso', expr: 'riso', acao: 'riso' })
    .em(T.ceu + k * 0.02, { pose: 'parado', expr: k % 2 ? 'preocupado' : 'surpreso', acao: null, olhar: [0, -40] }).em(M.reacao('insetos'), { expr: 'chocado' })
    .em(T.fim, { pos: FILA[k], pose: 'segura', prop: 'saco', expr: k % 2 ? 'feliz' : 'orgulho', olhar: [k < 5 ? 12 : -12, 0] })
    .em(M.reacao('caro') + k * 0.03, { pose: 'comemora', prop: null, expr: 'riso', acao: 'pulinho' }));
  // ---------- efeitos ----------
  for (let k = 0; k < 7; k++) { const t0 = M.p('veneno') + 0.05 + k * 0.32, p = [[20.1, 0.85, 0.8], [20.5, 0.55, 0.3], [20.9, 0.75, 0.95], [20.3, 0.45, 1.3], [20.7, 0.9, 0.2], [21.1, 0.5, 0.7], [20.4, 0.7, 0.6]][k];
    new M.Efeito(M, 'nevoa', { caminho: t => [p[0] + (t - t0) * 0.25, p[1] + (t - t0) * 0.15, p[2]], vida: [t0, t0 + 0.75], tam: 1.0 }); }
  for (const i of [1, 3, 5]) new M.Efeito(M, 'coco', { caminho: t => { const z = zFila(t) - i * 0.62; return [i % 2 ? 0.14 : -0.14, 0.4, z - 0.33]; }, vida: [T.coco1 + i * 0.04, 24.98], tam: 0.22 });
  for (let k = 0; k < 14; k++) { const t0 = 43.4 + k * 0.085, p = [ALVO[0] + (h(k, 20) - 0.5) * 12, 0.5 + h(k, 21) * 1.2, ALVO[1] + (h(k, 22) - 0.5) * 12];
    new M.Efeito(M, 'brilho', { caminho: () => p, vida: [t0, t0 + 0.27], tam: 0.8 }); }
  new M.Efeito(M, 'inseto', { caminho: M.voo([3.3, 0.95, 0.55], [2.46, 0.38, 1.2], 48.5, 0.48, 0.04), vida: [48.5, T.bug + 0.03], tam: 0.13 });
  new M.Efeito(M, 'brilho', { caminho: () => [2.46, 0.42, 1.2], vida: [T.bug + 0.03, T.bug + 0.3], tam: 0.3 });
  new M.Efeito(M, 'coco', { caminho: () => [3.22, 0.1, 1.92], vida: [T.coco2, T.fim], tam: 0.2 });
  new M.Efeito(M, 'brilho', { caminho: () => [3.5, 0.6, 2.0], vida: [T.adubo, T.adubo + 0.27], tam: 0.4 });
  for (let k = 0; k < 16; k++) { const i = k % 2, t0 = 50.6 + Math.floor(k / 2) * 0.28 + i * 0.13, x = [2.4, 2.0][i] + (t0 - 50.58) * 0.28 - 0.22, z = [1.6, 2.35][i];
    new M.Efeito(M, 'anel', { caminho: () => [x, 0.075, z], vida: [t0, t0 + 0.6], tam: 0.55, deitado: true }); }
  for (const [x, y, z, d] of [[2.2, 1.9, 10.7, 0], [3.7, 1.7, 10.6, 0.08], [2.9, 2.2, 10.5, 0.15]]) new M.Efeito(M, 'brilho', { caminho: () => [x, y, z], vida: [M.reacao('caro') + d, M.reacao('caro') + d + 0.27], tam: 0.5 });
  // ---------- look: o céu escurece na virada e volta no clímax ----------
  const ESC = { ceu: 0.5, sol: 0.22, amb: 0.7, sat: 0.86, balanco: '#c9d6f0', tinta: '#b0bad0', vinheta: 0.24, contraste: 1.06, preto: 0.09 };   // tempestade azulada e arejada (como a noite do S13), nunca preto chapado
  const vai = (t0, t1, volta = false) => Object.fromEntries(Object.entries(ESC).map(([k, v]) => [k, volta ? [t0, t1, v, M.look[k]] : [t0, t1, M.look[k], v]]));
  const tPato = M.p('pato');
  // ---------- planos (35 em 59,7 s ≈ 1 corte a cada 1,7 s, como medido) ----------
  return {
    duracao: 59.7,
    falas: { viz: 'juca' },
    planos: [
      // 1 · GANCHO: ele solta os marrecos (estalo + tremor no "soltou") e sobe para mostrar os 200
      { ini: 0, fov: 46, foco: 'tonho', abertura: 14, sombra: [0, 0, 2], tremor: [{ t: 0.62, dur: 0.35, amp: 0.035 }], chaves: [
        { t: 0, pos: [1.7, 1.1, 8.8], alvo: [-0.38, 1.05, 3.6] }, { t: 0.55, pos: [1.35, 1.1, 7.9], alvo: [-0.38, 1.05, 3.5], curva: 'ease_out' },
        { t: 1.4, pos: [1.25, 1.15, 7.6], alvo: [-0.3, 1.0, 3.4], curva: 'linear' } ] },
      { ini: 1.4, fov: 50, foco: 'alvo', abertura: 8, sombra: [0, 0, -4], chaves: [
        { t: 1.4, pos: [3.6, 1.1, 8.8], alvo: [0.6, 0.5, 2.6] }, { t: 3.75, pos: [7.5, 15, 17.5], alvo: [0, 0, -7], curva: 'freio_longo', fov: 52 } ] },
      { ini: 3.88, fov: 42, foco: 'tonho', abertura: 22, sombra: [0, 0, 3], chaves: [
        { t: 3.88, pos: [-0.05, 1.62, 6.6], alvo: [-0.42, 1.66, 4.2] }, { t: 4.5, pos: [-0.12, 1.64, 6.2], alvo: [-0.43, 1.67, 4.2], curva: 'ease_out' } ] },
      // 2 · "Sabe por quê?" + o que está em jogo
      { ini: 5.1, fov: 48, foco: 'alvo', abertura: 12, sombra: [4, 0, -6], chaves: [
        { t: 5.1, pos: [7.2, 0.75, 3.0], alvo: [4.5, 0.25, -6] }, { t: 6.3, pos: [6.6, 0.9, 0.6], alvo: [4.2, 0.25, -9], curva: 'ease_out' },
        { t: 8.33, pos: [6.0, 1.6, -3.0], alvo: [3.6, 0.2, -14], curva: 'easy_ease' } ] },
      { ini: 8.33, fov: 44, foco: 'tonho', abertura: 18, sombra: [0, 0, 3], look: { vinheta: 0.22, sat: 0.92 }, chaves: [
        { t: 8.33, pos: [1.5, 0.95, 7.9], alvo: [-0.42, 1.55, 4.2] }, { t: 10.75, pos: [0.75, 1.3, 6.4], alvo: [-0.42, 1.62, 4.2], curva: 'easy_ease' } ] },
      // 3 · o cético: Juca na cerca, quase cai, zomba (estalo no "pato")
      { ini: 10.78, fov: 44, foco: 'juca', abertura: 16, sombra: [14, 0, 1], chaves: [
        { t: 10.78, pos: [10.6, 1.25, 3.4], alvo: [13.8, 1.3, 1.5] }, { t: 11.5, pos: [11.3, 1.3, 2.95], alvo: [13.8, 1.35, 1.5], curva: 'ease_out' } ] },
      { ini: M.p('caiu') - 0.03, fov: 40, foco: 'juca', abertura: 16, sombra: [14, 0, 1], tremor: [{ t: 12.5, dur: 0.4, amp: 0.03 }], chaves: [
        { t: 12.4, pos: [11.0, 0.95, 3.0], alvo: [13.8, 1.4, 1.5] }, { t: 12.62, pos: [11.1, 0.95, 2.95], alvo: [13.8, 1.35, 1.5], curva: 'estalo', rol: -7 },
        { t: 13.6, pos: [11.2, 1.0, 2.9], alvo: [13.8, 1.4, 1.5], curva: 'easy_ease', rol: 0 } ] },
      { ini: 14.05, fov: 40, foco: 'juca', abertura: 20, sombra: [14, 0, 1], chaves: [
        { t: 14.05, pos: [11.75, 1.55, 2.9], alvo: [13.8, 1.6, 1.5] }, { t: tPato - 0.02, pos: [11.9, 1.55, 2.8], alvo: [13.8, 1.6, 1.5], curva: 'linear' },
        { t: tPato + 0.3, pos: [12.25, 1.68, 2.55], alvo: [13.8, 1.78, 1.5], curva: 'estalo', fov: 38 } ] },
      // 4 · escalada: veneno × nem uma gota · a fila · o povo · a placa
      { ini: 15.9, fov: 46, foco: 'juca', abertura: 12, sombra: [20, 0, 0], look: { balanco: '#f4ffe9', sat: 0.95 }, chaves: [
        { t: 15.9, pos: [17.7, 1.15, 3.3], alvo: [19.8, 1.0, 0.4] }, { t: 18.95, pos: [18.2, 1.2, 2.9], alvo: [20.1, 0.95, 0.3], curva: 'easy_ease' } ] },
      { ini: 18.98, fov: 44, foco: 'tonho', abertura: 20, sombra: [0, 0, 3], chaves: [
        { t: 18.98, pos: [0.5, 1.5, 6.9], alvo: [-0.42, 1.62, 4.2] }, { t: 19.7, pos: [0.3, 1.55, 6.4], alvo: [-0.42, 1.64, 4.2], curva: 'ease_out' } ] },
      { ini: 21.12, fov: 42, foco: 'alvo', abertura: 16, sombra: [0, 0, -6], chaves: [
        { t: 21.12, pos: [1.7, 1.0, -0.6], alvo: [0.0, 0.4, -6.0] }, { t: 22.7, pos: [1.5, 0.95, -1.1], alvo: [0.0, 0.4, -5.2], curva: 'ease_out' } ] },
      { ini: 22.72, fov: 40, foco: 'alvo', abertura: 18, sombra: [0, 0, -4], chaves: [
        { t: 22.72, pos: [2.1, 0.85, -2.7], alvo: [0.0, 0.42, -4.5] }, { t: 23.96, pos: [1.95, 0.82, -2.85], alvo: [0.0, 0.42, -4.6], curva: 'easy_ease' } ] },
      { ini: 23.96, fov: 38, foco: 'alvo', abertura: 22, sombra: [0, 0, -4], chaves: [
        { t: 23.96, pos: [1.9, 0.8, -3.9], alvo: [0.1, 0.42, -4.75] }, { t: 24.3, pos: [1.5, 0.72, -4.1], alvo: [0.1, 0.42, -4.75], curva: 'estalo' } ] },
      { ini: 24.97, fov: 46, foco: 'alvo', abertura: 10, sombra: [-2, 0, 8], chaves: [
        { t: 24.97, pos: [-1.9, 1.0, 5.4], alvo: [-2.3, 1.4, 10.0] }, { t: 27.88, pos: [-2.6, 2.1, 0.8], alvo: [-1.2, 1.1, 10.6], curva: 'freio_longo', fov: 50 } ] },
      { ini: 27.88, fov: 44, foco: 'juca', abertura: 14, sombra: [13, 0, 10], chaves: [
        { t: 27.88, pos: [9.4, 1.35, 13.4], alvo: [13.6, 1.25, 10.3] }, { t: 28.6, pos: [10.2, 1.35, 12.8], alvo: [13.6, 1.25, 10.3], curva: 'ease_out' } ] },
      { ini: 29.66, fov: 42, foco: 'alvo', abertura: 14, sombra: [13, 0, 10], tremor: [{ t: 29.7, dur: 0.3, amp: 0.02 }], chaves: [
        { t: 29.66, pos: [10.8, 1.4, 12.6], alvo: [13.65, 1.2, 10.45] }, { t: 29.95, pos: [11.3, 1.42, 12.2], alvo: [13.65, 1.2, 10.45], curva: 'estalo' } ] },
      { ini: 30.15, fov: 44, foco: 'alvo', abertura: 10, sombra: [0, 0, 10], chaves: [
        { t: 30.15, pos: [0.6, 1.3, 7.0], alvo: [0.2, 1.3, 11.3] }, { t: 30.58, pos: [0.6, 1.3, 7.3], alvo: [0.2, 1.3, 11.3], curva: 'ease_out' } ] },
      // 5 · VIRADA: tudo em paz… o céu escurece · a nuvem · come o arrozal do Juca
      { ini: 30.58, fov: 50, foco: 'alvo', abertura: 6, sombra: [0, 0, 0], chaves: [
        { t: 30.58, pos: [-15, 3.0, -6], alvo: [3, 0.6, 2] }, { t: 32.32, pos: [-14.2, 3.3, -5.2], alvo: [3, 0.6, 2], curva: 'easy_ease' } ] },
      { ini: 32.32, fov: 50, foco: 'alvo', abertura: 6, sombra: [-2, 0, 6], look: vai(T.ceu, T.ceu + 0.6), chaves: [
        { t: 32.32, pos: [-5.0, 0.75, 9.6], alvo: [-2.5, 1.6, 8.5] }, { t: 33.5, pos: [-5.1, 0.7, 9.7], alvo: [20, 10, -1.5], curva: 'easy_ease', fov: 55 } ] },
      { ini: 33.5, fov: 50, foco: 5, abertura: 12, sombra: [26, 0, -8], look: ESC, chaves: [
        { t: 33.5, pos: [33, 8.5, -1.5], alvo: [52, 18, -14] }, { t: 35.27, pos: [32, 8.0, -1.0], alvo: [36, 9.0, -9], curva: 'linear' } ] },
      { ini: 35.27, fov: 46, foco: 'juca', abertura: 8, sombra: [20, 0, -2], look: ESC, chaves: [
        { t: 35.27, pos: [12.4, 2.2, 5.6], alvo: [22, 2.6, -5] }, { t: 36.9, pos: [12.9, 1.9, 5.1], alvo: [22, 1.3, -5], curva: 'easy_ease' } ] },
      { ini: 36.9, fov: 42, foco: 'juca', abertura: 18, sombra: [16, 0, 1], look: ESC, tremor: [{ t: 37.05, dur: 0.5, amp: 0.025 }], chaves: [
        { t: 36.9, pos: [12.4, 1.3, 3.9], alvo: [15.2, 1.55, 2.0] }, { t: 37.2, pos: [12.9, 1.35, 3.5], alvo: [15.2, 1.6, 2.0], curva: 'estalo' } ] },
      // 6 · CLÍMAX: vira para o Tonho · 200 cabeças sobem juntas · em 10 minutos, nada
      { ini: 37.92, fov: 48, foco: 'alvo', abertura: 8, sombra: [2, 0, -4], look: ESC, chaves: [
        { t: 37.92, pos: [1.8, 0.9, 0.5], alvo: [16, 3.5, -8] }, { t: 39.9, pos: [1.2, 0.85, 0.9], alvo: [12, 4.5, -8], curva: 'easy_ease' } ] },
      { ini: 39.9, fov: 30, foco: 'alvo', abertura: 12, sombra: [-5, 0, -6], look: ESC, tremor: [{ t: T.al, dur: 0.3, amp: 0.012 }], chaves: [
        { t: 39.9, pos: [-1.5, 1.3, 1.8], alvo: [-6, 0.15, -6] }, { t: T.al - 0.06, pos: [-1.6, 1.28, 1.5], alvo: [-6, 0.15, -6], curva: 'linear' },
        { t: T.al + 0.24, pos: [-2.0, 1.15, 0.7], alvo: [-6, 0.25, -6], curva: 'estalo', fov: 28 } ] },
      { ini: 42.97, fov: 46, foco: 'alvo', abertura: 8, sombra: [-4, 0, -6], look: ESC, tremor: [{ t: 43.05, dur: 1.0, amp: 0.02 }], chaves: [
        { t: 42.97, pos: [-2.0, 0.95, -2.4], alvo: [-5, 0.8, -8] }, { t: 44.17, pos: [-8.5, 2.2, -3.0], alvo: [-5, 0.6, -8], curva: 'easy_ease', orbita: true } ] },
      { ini: 44.17, fov: 46, foco: 'tonho', abertura: 10, sombra: [0, 0, -3], look: vai(44.25, 45.0, true), chaves: [
        { t: 44.17, pos: [2.6, 3.6, 3.5], alvo: [0.0, 1.0, -2.0] }, { t: 45.4, pos: [1.6, 1.55, 1.3], alvo: [0.05, 1.35, -2.0], curva: 'freio_longo' } ] },
      // 7 · EXPLICAÇÃO: o nome · come o mato e os bichos · cocô vira adubo · patas mexem a água
      { ini: 45.41, fov: 50, foco: 'tonho', abertura: 12, sombra: [0, 0, 3], chaves: [
        { t: 45.41, pos: [0.4, 1.3, 9.0], alvo: [0.27, 1.25, 3.9] }, { t: 46.2, pos: [0.35, 1.3, 8.5], alvo: [0.27, 1.25, 3.9], curva: 'ease_out' },
        { t: M.p('arroz', 3) + 0.05, pos: [0.35, 1.3, 8.45], alvo: [0.27, 1.25, 3.9], curva: 'linear' }, { t: 46.75, pos: [0.33, 1.38, 8.0], alvo: [0.27, 1.35, 3.8], curva: 'estalo' } ] },
      { ini: 47.63, fov: 36, foco: 'alvo', abertura: 24, sombra: [2, 0, 1], chaves: [
        { t: 47.63, pos: [2.45, 0.5, 3.85], alvo: [2.45, 0.24, 1.15] }, { t: 49.5, pos: [2.5, 0.48, 3.65], alvo: [2.45, 0.24, 1.15], curva: 'easy_ease' } ] },
      { ini: 49.5, fov: 36, foco: 'alvo', abertura: 24, sombra: [2, 0, 2], chaves: [
        { t: 49.5, pos: [3.45, 0.47, 3.95], alvo: [3.2, 0.24, 1.95] }, { t: T.adubo - 0.08, pos: [3.43, 0.46, 3.85], alvo: [3.2, 0.24, 1.95], curva: 'linear' },
        { t: T.adubo + 0.22, pos: [3.4, 0.44, 3.45], alvo: [3.3, 0.3, 2.0], curva: 'estalo' } ] },
      { ini: 50.58, fov: 40, foco: 'alvo', abertura: 20, sombra: [3, 0, 0], chaves: [
        { t: 50.58, pos: [2.45, 0.36, 3.55], alvo: [2.45, 0.12, 1.9] }, { t: 52.8, pos: [2.8, 0.36, 3.45], alvo: [2.85, 0.12, 1.9], curva: 'easy_ease' } ] },
      // 8 · SOCO FINAL: arroz dourado, o mais caro · e o Juca comprou 200 marrecos
      { ini: T.fim, trans: 'branco', fov: 48, foco: 'alvo', abertura: 8, sombra: [2, 0, -4], chaves: [
        { t: T.fim, pos: [6.0, 1.3, 9.6], alvo: [3, 0.9, -5] }, { t: 54.16, pos: [8.5, 5.5, 13], alvo: [1, 0.2, -8], curva: 'freio_longo' } ] },
      { ini: 54.16, fov: 46, foco: 'tonho', abertura: 14, sombra: [2, 0, 10], chaves: [
        { t: 54.16, pos: [0.6, 1.35, 15.0], alvo: [1.4, 1.15, 10.8] }, { t: 54.9, pos: [0.8, 1.35, 14.3], alvo: [1.45, 1.15, 10.8], curva: 'ease_out' } ] },
      { ini: 55.22, fov: 46, foco: 'alvo', abertura: 14, sombra: [2, 0, 10], chaves: [
        { t: 55.22, pos: [2.4, 1.5, 15.7], alvo: [2.35, 1.3, 10.55] }, { t: 55.55, pos: [2.4, 1.48, 15.25], alvo: [2.35, 1.35, 10.55], curva: 'estalo' } ] },
      { ini: 56.32, fov: 42, foco: 'juca', abertura: 16, sombra: [16, 0, 3], chaves: [
        { t: 56.32, pos: [12.4, 1.55, 6.5], alvo: [15.2, 1.4, 3.95] }, { t: 57.25, pos: [12.7, 1.55, 6.2], alvo: [15.2, 1.42, 3.95], curva: 'ease_out' } ] },
      { ini: 57.26, fov: 46, foco: 'alvo', abertura: 8, sombra: [18, 0, 0], chaves: [
        { t: 57.26, pos: [13.0, 1.35, 6.9], alvo: [15.4, 1.2, 4.2] }, { t: 59.7, pos: [7.5, 16, 24], alvo: [13, 0, -6], curva: 'freio_longo', fov: 52 } ] },
    ],
  };
}
